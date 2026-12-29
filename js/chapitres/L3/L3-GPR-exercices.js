// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL3.js, js/complementsL3b.js, js/complementsL3c.js, js/complementsL3d.js : ne pas modifier.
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
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const melange = (list) => G.shuffle(list);
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
const par = (n) => (n < 0 ? `(${n})` : `${n}`);
const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const lin = (c, v) => {
let s = '';
c.forEach((k, i) => {
if (!k) return;
const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
});
return s || '0';
};
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ff = (n, d = 1) => G.formatFraction(n, d);
const qa = (n, d = 1) => G.fracAnswer(n, d);
const pf = (n, d = 1) => (n * d < 0 ? r`\left(${ff(n, d)}\right)` : ff(n, d));
const rep = (l) => `(${l.join(';')})`;
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
const propo = (t, v, p) => ({ t, v, p });
const juger = (o) => {
const k = rnd(1, 3);
return G._multiQuestion({
titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
});
};
const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir: retenir[0].toUpperCase() + retenir.slice(1), indice, competence: 'Organiser une démonstration' });
const REEL = '*Entier, décimal ou fraction irréductible.*';
const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
const R2 = (v) => Math.round(v * 100) / 100;
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
const plan = (xmin, xmax, ymin, ymax, u, v = u, bord = 0) => {
const gx = 24, gy = 18, X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * v;
let body = '';
for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 }) + (x ? T(X(x), Y(0) + 14, x, { s: 11, w: 500 }) : '');
for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 }) + (y ? T(X(bord) - 5, Y(y) + 4, y, { s: 11, w: 500, a: 'end' }) : '');
return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * v, body };
};
const points = (l) => l.map((p) => `(${p.join(', ')})`).join(', ');
const cx = (a, b) => (b ? (a ? `${a} ${b < 0 ? '-' : '+'} ` : b < 0 ? '-' : '') + (Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`) : `${a}`);
const pt = (p) => `[${p.join(' : ')}]`;
const GPR_P = r`On utilise les coordonnées homogènes $[x_0 : x_1 : x_2]$ de $\mathbb{P}^2(\mathbb{R})$. Le point du plan de coordonnées $(x, y)$ correspond à $[1 : x : y]$, et la droite à l'infini a pour équation $x_0 = 0$.`;
const gprInfini = () => {
const A = [rnd(-5, 5), rnd(-5, 5)], u = rnd(-5, 5, [0]), v = rnd(-6, 6, [0]), t = rnd(1, 4), B = [A[0] + u, A[1] + v];
return exo({
title: 'Point à l\'infini d\'une droite', skill: 'Passer du plan affine au plan projectif',
statement: r`${GPR_P}

La droite qui passe par $A(${A[0]}, ${A[1]})$ et $B(${B[0]}, ${B[1]})$ a un seul point à l'infini. Il s'écrit $[0 : ${t} : m]$. **Donner $m$.**

${REEL}`,
answer: qa(t * v, u), placeholder: 'Ex. : -3/2',
hint1: r`Le point à l'infini d'une droite indique une direction. Quel vecteur dirige $(AB)$ ?`, hint2: r`Si $(u, v)$ dirige la droite, son point à l'infini est $[0 : u : v]$, à un facteur non nul près.`,
solution: r`Le vecteur $\overrightarrow{AB} = (${u}, ${v})$ dirige la droite. Ses points s'écrivent $[1 : ${lin([A[0], u], ['', 's'])} : ${lin([A[1], v], ['', 's'])}]$. On divise par $s$, puis on fait tendre $s$ vers l'infini : on obtient $[0 : ${u} : ${v}]$.

On veut $${t}$ en deuxième position. On multiplie tout par $${ff(t, u)}$ : $m = ${v} \times ${pf(t, u)} = ${ff(t * v, u)}$.

Toutes les droites parallèles à $(AB)$ passent par ce même point : c'est là qu'elles se coupent.`
});
};
const gprRapport = () => {
const cev = Math.random() < 0.5, prod = cev ? -1 : 1, q = () => { let a, b; do { a = rnd(-5, 5, [0]); b = rnd(1, 5); } while (pgcd(a, b) > 1 || a === b); return [a, b]; };
const a = q(), b = q(), n = prod * a[1] * b[1], d = a[0] * b[0];
if (n === d) return gprRapport();
return exo({
title: cev ? 'Théorème de Ceva : rapport manquant' : 'Théorème de Ménélaüs : rapport manquant', skill: cev ? 'Traduire un concours de droites par un produit' : 'Traduire un alignement par un produit',
statement: r`$ABC$ est un triangle. Les points $P \in (BC)$, $Q \in (CA)$ et $R \in (AB)$ sont définis par
$$\overrightarrow{PB} = ${ff(...a)}\,\overrightarrow{PC}, \qquad \overrightarrow{QC} = ${ff(...b)}\,\overrightarrow{QA}, \qquad \overrightarrow{RA} = \gamma\,\overrightarrow{RB}.$$

**Pour quelle valeur de $\gamma$ ${cev ? r`les droites $(AP)$, $(BQ)$ et $(CR)$ sont-elles concourantes ou parallèles` : r`les points $P$, $Q$ et $R$ sont-ils alignés`} ?**

${REEL}`,
answer: qa(n, d), placeholder: 'Ex. : -3/4',
hint1: r`Quel théorème relie ces trois rapports ? Ne confonds pas le cas de trois points alignés avec celui de trois droites concourantes.`, hint2: cev ? r`Théorème de Ceva : le produit des trois rapports vaut $-1$. Pense aux médianes, pour lesquelles chaque rapport vaut $-1$.` : r`Théorème de Ménélaüs : le produit des trois rapports vaut $1$.`,
solution: r`D'après le théorème de ${cev ? 'Ceva' : 'Ménélaüs'}, la condition est
$$${ff(...a)} \times ${pf(...b)} \times \gamma = ${prod}.$$

Le produit des deux premiers rapports est $${ff(a[0] * b[0], a[1] * b[1])}$, donc $\gamma = ${prod === 1 ? r`` : '-'}\dfrac{1}{${ff(a[0] * b[0], a[1] * b[1])}} = ${ff(n, d)}$.

${cev ? r`**Pour retenir le signe.** Les médianes donnent trois milieux, donc trois rapports égaux à $-1$, dont le produit est bien $-1$.` : r`**Pour retenir le signe.** Une droite qui ne passe par aucun sommet coupe deux côtés ou aucun : il y a un nombre pair de rapports négatifs, donc le produit est positif.`}`.replace(/\\gamma = (-?)\\dfrac\{1\}\{(-?\d+)\} = /, (m, s, x) => `\\gamma = ${s}\\dfrac{1}{${x}} = `)
});
};
const gprDistance = () => {
let a, b, c; do { a = rnd(2, 9); b = rnd(2, 9); c = rnd(2, 12); } while (c >= a + b || c <= Math.abs(a - b));
const k = rnd(2, 20);
return exo({
title: 'Distance entre deux images par inversion', skill: 'Utiliser les triangles semblables de l\'inversion',
statement: r`$O$, $M$ et $N$ sont trois points non alignés tels que $OM = ${a}$, $ON = ${b}$ et $MN = ${c}$. On note $M'$ et $N'$ leurs images par l'inversion de centre $O$ et de puissance $${k}$.

**Calculer la distance $M'N'$.**

${REEL}`,
answer: qa(k * c, a * b), placeholder: 'Ex. : 5/3',
hint1: r`Compare les triangles $OMN$ et $ON'M'$ : ils ont l'angle en $O$ en commun.`, hint2: r`De $OM \times OM' = ON \times ON'$ on tire $\dfrac{OM'}{ON} = \dfrac{ON'}{OM}$ : les deux triangles sont semblables.`,
solution: r`Par définition, $OM' = ${ff(k, a)}$ et $ON' = ${ff(k, b)}$.

Donc $\dfrac{OM'}{ON} = \dfrac{ON'}{OM} = \dfrac{${k}}{${a} \times ${b}} = ${ff(k, a * b)}$. Avec l'angle commun en $O$, les triangles $OMN$ et $ON'M'$ sont semblables, et ce nombre est leur rapport.

$$M'N' = \dfrac{k \times MN}{OM \times ON} = ${ff(k, a * b)} \times ${c} = ${ff(k * c, a * b)}.$$

L'inversion ne conserve pas les distances, et elle ne les multiplie pas toutes par le même nombre.`
});
};
const gprConique = () => {
const type = rnd(0, 2), f = -rnd(1, 9); let a, b, c, d, e, D;
do { d = rnd(-5, 5); e = rnd(-5, 5); a = rnd(1, 5); b = rnd(-6, 6); c = rnd(-4, 5); if (type === 2) { const p = rnd(1, 3), q = rnd(-3, 3, [0]); a = p * p; b = 2 * p * q; c = q * q; } D = b * b - 4 * a * c; } while (Math.sign(D) !== [-1, 1, 0][type] || Math.abs(D) === 0 && type !== 2 || 4 * a * c * f + b * d * e - a * e * e - c * d * d - f * b * b === 0);
const noms = [r`Une ellipse`, r`Une hyperbole`, r`Une parabole`], q = lin([a, b, c], ['x_1^2', 'x_{1}x_2', 'x_2^2']);
return qcm({
title: 'Nature d\'une conique par ses points à l\'infini', skill: 'Compter les points à l\'infini d\'une conique',
statement: r`${GPR_P}

Une conique non dégénérée, qui a des points réels, a pour équation homogène
$$${lin([a, b, c, d, e, f], ['x_1^2', 'x_{1}x_2', 'x_2^2', 'x_0x_1', 'x_0x_2', 'x_0^2'])} = 0.$$

**Quelle est la nature de sa trace dans le plan affine ?**`,
options: [noms[type], ...noms.filter((_, i) => i !== type), r`Une droite`],
explanations: ['', ...[r`Une ellipse n'a aucun point réel à l'infini. Avec $x_0 = 0$, il faudrait un discriminant strictement négatif, et il vaut $${D}$.`, r`Une hyperbole a deux points à l'infini. Avec $x_0 = 0$, il faudrait un discriminant strictement positif, et il vaut $${D}$.`, r`Une parabole a un seul point à l'infini. Avec $x_0 = 0$, il faudrait un discriminant nul, et il vaut $${D}$.`].filter((_, i) => i !== type), r`L'énoncé dit que la conique n'est pas dégénérée : son équation ne se factorise pas, et elle ne contient aucune droite.`],
hint1: r`Cherche les points de la conique qui sont sur la droite à l'infini : que devient l'équation ?`, hint2: r`Avec $x_0 = 0$, il reste une équation du second degré en $t = \dfrac{x_1}{x_2}$. Son discriminant donne le nombre de points à l'infini.`,
solution: r`On coupe avec la droite à l'infini, en posant $x_0 = 0$ : il reste $${q} = 0$. Le discriminant de cette forme est $${b < 0 ? `(${b})` : b}^2 - 4 \times ${a} \times ${par(c)} = ${D}$.

${['Il est strictement négatif : aucun point réel à l\'infini. La courbe reste bornée : c\'est une **ellipse**.', 'Il est strictement positif : deux points réels à l\'infini, qui sont les directions des deux asymptotes. C\'est une **hyperbole**.', 'Il est nul : un seul point à l\'infini, où la conique est tangente à la droite à l\'infini. C\'est une **parabole**.'][type]}

Les termes qui contiennent $x_0$ ne jouent aucun rôle dans ce comptage. La conique n'est pas dégénérée : ce n'est donc pas une droite.`
});
};
const gprCercleFigure = () => {
let a, b; do { a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); } while (Math.abs(a * b) === 9);
const k = rnd(2, 12), P = plan(-7, 7, -7, 7, 23), R = Math.sqrt(a * a + b * b) * 23;
const fig = svg(P.w, P.h, `Repère orthonormé d'origine O, quadrillage d'unité 1. Cercle bleu de centre (${a}, ${b}) qui passe par O et recoupe l'axe des abscisses au point (${2 * a}, 0) et l'axe des ordonnées au point (0, ${2 * b}).`,
P.body + `<circle cx="${R2(P.X(a))}" cy="${R2(P.Y(b))}" r="${R2(R)}" fill="none" stroke="${BLUE}" stroke-width="2.6"/>` + dot(P.X(a), P.Y(b), BLUE, 3.5) + dot(P.X(0), P.Y(0), RED, 4.5) + T(P.X(0) + 12, P.Y(0) - 7, 'O', { c: RED }));
return exo({
title: 'Image d\'un cercle passant par le centre d\'inversion', skill: 'Reconnaître la droite image d\'un cercle',
statement: r`Le cercle bleu passe par $O$. Son image par l'inversion de centre $O$ et de puissance $${k}$ est une droite, qui coupe l'axe des abscisses en $(u, 0)$ et l'axe des ordonnées en $(0, v)$.${fig}**Donner le couple $(u ; v)$.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep([qa(k, 2 * a), qa(k, 2 * b)]), placeholder: '(3/2 ; -3)',
hint1: r`Un point et son image sont alignés avec $O$. Quels points du cercle ont leur image sur les axes ?`, hint2: r`Lis les deux points où le cercle recoupe les axes, puis prends leur image : si $M = (x, 0)$, alors $M' = \left(\frac{k}{x}, 0\right)$.`,
solution: r`Le cercle passe par $O$ : son image est une droite. Deux points suffisent pour la connaître.

• Le cercle recoupe l'axe des abscisses en $(${2 * a}, 0)$. Son image $(u, 0)$ vérifie $${2 * a} \times u = ${k}$, donc $u = ${ff(k, 2 * a)}$.

• Il recoupe l'axe des ordonnées en $(0, ${2 * b})$. Son image $(0, v)$ vérifie $${2 * b} \times v = ${k}$, donc $v = ${ff(k, 2 * b)}$.

**Contrôle.** Le centre du cercle est $(${a}, ${b})$. La droite trouvée est perpendiculaire à la droite qui joint $O$ à ce centre, comme prévu.`
});
};
const gprAligner = () => {
let A, B, C, i, cof, u, v; const inf = Math.random() < 0.6;
do {
A = [1, rnd(-4, 4), rnd(-4, 4)]; B = [inf ? 0 : 1, rnd(-4, 4), rnd(-4, 4)]; u = rnd(1, 2); v = rnd(-2, 3, [0]); C = A.map((x, j) => u * x + v * B[j]); i = rnd(1, 2);
cof = A[0] * B[3 - i] - A[3 - i] * B[0];
} while (!cof || !C[0] || Math.max(...C.map(Math.abs)) > 12 || (!B[1] && !B[2]));
const M = C.map((x, j) => (j === i ? 'm' : x)), k = cof * (i === 1 ? -1 : 1), cst = -k * C[i];
return exo({
title: 'Aligner trois points projectifs', skill: 'Tester un alignement par un déterminant',
statement: r`Dans $\mathbb{P}^2(\mathbb{R})$, on considère les points $A = ${pt(A)}$, $B = ${pt(B)}$ et $C = ${pt(M)}$.

**Pour quelle valeur de $m$ ces trois points sont-ils alignés ?**`,
answer: String(C[i]), placeholder: 'Un entier',
hint1: r`Un point projectif est une droite vectorielle de $\mathbb{R}^3$. Que signifie « alignés » pour les trois vecteurs ?`, hint2: r`Les points sont alignés si et seulement si le déterminant $3 \times 3$ de leurs coordonnées homogènes est nul.`,
solution: r`Les trois points sont alignés si et seulement si les trois vecteurs sont dans un même plan vectoriel, donc si
$$\det${mat([0, 1, 2].map((j) => [A[j], B[j], M[j]]))} = 0.$$

On développe : le déterminant vaut $${lin([k, cst], ['m', ''])}$. Il est nul pour $m = ${C[i]}$.

**Contrôle.** $(${C.join(', ')}) = ${u === 1 ? '' : u}(${A.join(', ')}) ${v < 0 ? '-' : '+'} ${Math.abs(v) === 1 ? '' : Math.abs(v)}(${B.join(', ')})$.${inf ? r` Le point $B$ est à l'infini : l'alignement signifie que la droite $(AC)$ a pour direction $(${B[1]}, ${B[2]})$.` : ''}`
});
};
const gprTroisPoints = () => {
let p, a, b, l, x1, x2, t; const h = (x) => (a * x + b) / (x - p);
do { p = rnd(-4, 4); a = rnd(-5, 5); b = rnd(-9, 9); l = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].filter((x) => x !== p && Number.isInteger(h(x))); t = rnd(-6, 6, [p]); l = melange(l.filter((x) => x !== t)); [x1, x2] = l; } while (a * p + b === 0 || l.length < 2 || !a);
const y1 = h(x1), y2 = h(x2), D = `x ${pm(-p)}`.replace('x + 0', 'x').replace('x - 0', 'x');
return exo({
title: 'Homographie donnée par trois images', skill: 'Déterminer une homographie de la droite projective',
statement: r`$h$ est l'homographie de $\mathbb{P}^{\,1}(\mathbb{R}) = \mathbb{R} \cup \{\infty\}$ telle que $h(${p}) = \infty$, $h(${x1}) = ${y1}$ et $h(${x2}) = ${y2}$.

**Calculer $h(${t})$.**

${REEL}`,
answer: qa(a * t + b, t - p), placeholder: 'Ex. : 7/2',
hint1: r`Où s'annule le dénominateur de $h$ ? Cela donne déjà sa forme.`, hint2: r`$h(x) = \dfrac{ax + b}{${D}}$. Les deux autres conditions donnent un système en $a$ et $b$.`,
solution: r`Comme $h(${p}) = \infty$, le dénominateur s'annule en $${p}$ : à un facteur près, $h(x) = \dfrac{ax + b}{${D}}$.

• $h(${x1}) = ${y1}$ donne $${lin([x1, 1], ['a', 'b'])} = ${y1} \times ${par(x1 - p)} = ${y1 * (x1 - p)}$.

• $h(${x2}) = ${y2}$ donne $${lin([x2, 1], ['a', 'b'])} = ${y2} \times ${par(x2 - p)} = ${y2 * (x2 - p)}$.

Par différence, $a = ${a}$, puis $b = ${b}$. Donc $h(x) = \dfrac{${lin([a, b], ['x', ''])}}{${D}}$, et
$$h(${t}) = \dfrac{${a * t + b}}{${t - p}}${t - p < 2 || pgcd(Math.abs(a * t + b), t - p) > 1 ? ` = ${ff(a * t + b, t - p)}` : ''}.$$

Trois images suffisent toujours : une homographie de $\mathbb{P}^{\,1}$ est déterminée par les images de trois points distincts.`
});
};
const gprParabole = () => {
let a, b, d, e, f, sur; do { a = rnd(1, 6); b = rnd(-8, 8, [0]); d = rnd(-5, 5, [0]); e = rnd(-5, 5); f = rnd(-6, 6); sur = Math.random() < 0.5; } while (2 * a * e === b * d);
return exo({
title: 'Paramètre pour obtenir une parabole', skill: 'Utiliser la tangence à la droite à l\'infini',
statement: r`Pour $m \in \mathbb{R}$, on considère la conique d'équation
$$${lin([a, b], [sur ? 'y^2' : 'x^2', 'xy'])} + m\,${sur ? 'x' : 'y'}^2${lin([1, d, e, f], ['', sur ? 'y' : 'x', sur ? 'x' : 'y', '']).slice(1)} = 0.$$

**Pour quelle valeur de $m$ est-elle tangente à la droite à l'infini, donc de type parabolique ?**

${REEL}`,
answer: qa(b * b, 4 * a), placeholder: 'Ex. : 9/4',
hint1: r`Écris l'équation en coordonnées homogènes, puis cherche ses points sur la droite à l'infini.`, hint2: r`Seuls les termes de degré $2$ restent. Il faut une racine double.`,
solution: r`On pose $x = \dfrac{x_1}{x_0}$ et $y = \dfrac{x_2}{x_0}$, on multiplie par $x_0^2$, puis on prend $x_0 = 0$. Il ne reste que les termes de degré $2$ :
$$${lin([a, b], [sur ? 'x_2^2' : 'x_1^2', 'x_{1}x_2'])} + m\,${sur ? 'x_1' : 'x_2'}^2 = 0.$$

La conique est tangente à la droite à l'infini si cette équation a une solution double, donc si son discriminant est nul :
$$${par(b)}^2 - 4 \times ${a} \times m = 0, \quad \text{d'où } m = ${ff(b * b, 4 * a)}.$$

Pour $m$ plus grand, il n'y a aucun point réel à l'infini (type ellipse). Pour $m$ plus petit, il y en a deux (type hyperbole).`
});
};
const gprCercle = () => {
let a, b, s, p, k; do { a = rnd(-5, 5); b = rnd(-5, 5); s = rnd(1, 6); p = a * a + b * b - s * s; k = rnd(2, 24); } while (!p || Math.abs(p) > 24 || !a && !b || Math.abs(p) / pgcd(k, p) > 6);
const eq = lin([1, 1, -2 * a, -2 * b, p], ['x^2', 'y^2', 'x', 'y', '']);
return exo({
title: 'Image d\'un cercle qui évite le centre d\'inversion', skill: 'Calculer le centre et le rayon d\'un cercle image',
statement: r`Dans un repère orthonormé d'origine $O$, $\mathcal{C}$ est le cercle de centre $\Omega(${a}, ${b})$ et de rayon $${s}$. Il ne passe pas par $O$ : son image par l'inversion de centre $O$ et de puissance $${k}$ est un cercle de centre $(u, v)$ et de rayon $\rho$.

**Donner le triplet $(u ; v ; \rho)$.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep([qa(k * a, p), qa(k * b, p), qa(k * s, Math.abs(p))]), placeholder: '(1/2 ; -3 ; 5/4)',
hint1: r`Écris l'équation de $\mathcal{C}$ sous forme développée, puis remplace $(x, y)$ par les coordonnées de l'image réciproque.`, hint2: r`Si $M'(x', y')$ est l'image de $M(x, y)$, alors $x = \dfrac{${k}x'}{x'^2 + y'^2}$ et $y = \dfrac{${k}y'}{x'^2 + y'^2}$, car l'inversion est sa propre réciproque.`,
solution: r`**Équation de $\mathcal{C}$** : $${eq} = 0$. Le nombre $p = ${p}$ est la puissance de $O$ par rapport à $\mathcal{C}$.

On remplace $x$ et $y$, puis on multiplie par $x'^2 + y'^2$ :
$$${p === 1 ? '' : p === -1 ? '-' : p}\left(x'^2 + y'^2\right)${lin([1, -2 * a * k, -2 * b * k], ['', "x'", "y'"]).slice(1)} + ${k * k} = 0.$$

On divise par $${p}$ : c'est un cercle, de centre $\left(\dfrac{${k} \times ${par(a)}}{${p}}, \dfrac{${k} \times ${par(b)}}{${p}}\right) = \left(${ff(k * a, p)}, ${ff(k * b, p)}\right)$.

Le cercle image est aussi l'image de $\mathcal{C}$ par l'homothétie de centre $O$ et de rapport $\dfrac{${k}}{${p}}$. Son rayon est donc $\rho = \dfrac{${k}}{${Math.abs(p)}} \times ${s} = ${ff(k * s, Math.abs(p))}$.

**Attention.** Ce centre n'est pas l'image de $\Omega$ par l'inversion.`
});
};
const gprJuger = () => juger({
titre: 'Plan projectif et inversion : juger des affirmations', competence: 'Distinguer ce qu\'une transformation conserve',
sujet: r`On travaille dans le plan projectif réel $\mathbb{P}^2(\mathbb{R})$, ou dans le plan euclidien pour l'inversion.`,
indice: r`Pour chaque affirmation, demande-toi ce qui se passe à l'infini, ou au centre de l'inversion.`,
vrai: [
propo(r`Deux droites distinctes de $\mathbb{P}^2(\mathbb{R})$ se coupent toujours en un seul point.`, 1, r`Ce sont deux plans vectoriels distincts de $\mathbb{R}^3$ : leur intersection est une droite vectorielle, donc un point projectif.`),
propo(r`Une homographie de $\mathbb{P}^{\,1}(\mathbb{R})$ qui fixe trois points distincts est l'identité.`, 1, r`Une homographie de $\mathbb{P}^{\,1}$ est déterminée par les images de trois points distincts.`),
propo(r`Une projection centrale d'une droite sur une autre conserve le birapport de quatre points.`, 1, r`C'est une homographie entre deux droites projectives, et le birapport est l'invariant des homographies.`),
propo(r`$[2 : -4 : 6]$ et $[-1 : 2 : -3]$ sont le même point.`, 1, r`Le second vecteur est le premier multiplié par $-\frac{1}{2}$.`),
propo(r`L'inversion de centre $O$ transforme un cercle passant par $O$, privé de $O$, en une droite.`, 1, r`Son équation développée n'a pas de terme constant : l'équation de l'image n'a donc pas de terme du second degré.`),
propo(r`Une conique non dégénérée tangente à la droite à l'infini est une parabole dans le plan affine.`, 1, r`Elle a un seul point à l'infini : c'est la caractérisation projective de la parabole.`)
],
faux: [
propo(r`Une homographie du plan projectif conserve les milieux.`, 0, r`Elle peut envoyer à l'infini un point du plan. Le milieu suppose de fixer la droite à l'infini : c'est une notion affine.`),
propo(r`$[0 : 0 : 0]$ est l'origine du plan affine.`, 0, r`Le vecteur nul ne définit aucun point projectif. L'origine est $[1 : 0 : 0]$.`),
propo(r`L'inversion transforme toute droite en une droite.`, 0, r`Une droite qui ne passe pas par le centre $O$ de l'inversion devient un cercle passant par $O$, privé de ce point.`),
propo(r`L'image du centre d'un cercle par une inversion est le centre du cercle image.`, 0, r`L'inversion ne conserve pas les milieux : le centre du cercle image est un autre point en général.`),
propo(r`Étant donné quatre points distincts de $\mathbb{P}^2(\mathbb{R})$, une homographie peut les envoyer sur quatre points distincts quelconques.`, 0, r`Une homographie conserve l'alignement : il faut que trois points parmi quatre ne soient jamais alignés, des deux côtés.`),
propo(r`La composée de deux homothéties est toujours une homothétie.`, 0, r`Si le produit des rapports vaut $1$, c'est une translation.`)
]
});
const gprOrdre = () => pick([
() => preuve('une homographie conserve le birapport', r`$h(x) = \dfrac{ax + b}{cx + d}$ avec $\Delta = ad - bc \neq 0$, et $x_1, x_2, x_3, x_4$ sont quatre réels distincts où $h$ est définie. On veut montrer que $\dfrac{(x_3 - x_1)(x_4 - x_2)}{(x_3 - x_2)(x_4 - x_1)}$ ne change pas quand on remplace chaque $x_i$ par $y_i = h(x_i)$.`, [
r`Pour deux indices $i$ et $j$, on réduit au même dénominateur : $y_i - y_j = \dfrac{\Delta\,(x_i - x_j)}{(cx_i + d)(cx_j + d)}$.`,
r`On remplace, avec cette formule, chacune des quatre différences dans le birapport des $y_i$.`,
r`Dans le quotient obtenu, $\Delta$ figure deux fois en haut et deux fois en bas. Comme $\Delta \neq 0$, il se simplifie.`,
r`Les facteurs $cx_i + d$ qui restent se simplifient aussi : chaque indice apparaît une fois en haut et une fois en bas.`,
r`Après ces deux simplifications, il ne reste que le birapport des $x_i$.`
], r`une seule formule, celle d'une différence $y_i - y_j$, contient toute la preuve.`),
() => preuve('image d\'une droite par une inversion', r`$\mathcal{D}$ est une droite qui ne passe pas par $O$. On veut montrer que l'image de tout point de $\mathcal{D}$ par l'inversion de centre $O$ et de puissance $k > 0$ est sur un même cercle passant par $O$.`, [
r`Soit $H$ le projeté orthogonal de $O$ sur $\mathcal{D}$, et $H'$ son image : $OH \times OH' = k$.`,
r`Soit $M$ un autre point de $\mathcal{D}$, et $M'$ son image. On a alors $OM \times OM' = OH \times OH'$.`,
r`Cette égalité s'écrit $\dfrac{OM'}{OH} = \dfrac{OH'}{OM}$. Comme l'angle en $O$ est commun, les triangles $OM'H'$ et $OHM$ sont semblables.`,
r`Les angles correspondants de ces triangles sont égaux : $\widehat{OM'H'} = \widehat{OHM} = 90°$.`,
r`Le point $M'$ voit donc $[OH']$ sous un angle droit : il est sur le cercle de diamètre $[OH']$, qui passe par $O$ et ne dépend pas de $M$. Le point $H'$ est lui aussi sur ce cercle.`
], r`le projeté orthogonal du centre d'inversion donne le diamètre du cercle image.`),
() => preuve('trois points fixes imposent l\'identité', r`$h(x) = \dfrac{ax + b}{cx + d}$, avec $ad - bc \neq 0$, fixe trois réels distincts. On veut montrer que $h$ est l'identité.`, [
r`Si $x$ est un réel fixe, alors $ax + b = x(cx + d)$, c'est-à-dire $cx^2 + (d - a)x - b = 0$.`,
r`Le polynôme de cette équation, de degré au plus $2$, a donc trois racines distinctes d'après l'hypothèse.`,
r`Un tel polynôme est nul : $c = 0$, $d = a$ et $b = 0$.`,
r`On remplace ces valeurs dans $h$ : $h(x) = \dfrac{ax}{a} = x$, où $a \neq 0$ car $ad - bc \neq 0$.`
], r`compter les racines d'un polynôme suffit. Cela prouve aussi qu'une homographie est déterminée par trois images.`),
() => preuve('point fixe unique d\'une application affine', r`$f$ est une application affine du plan, de partie linéaire $L$, et $1$ n'est pas valeur propre de $L$. On veut montrer que $f$ a un point fixe et un seul.`, [
r`On fixe une origine $O$. Pour tout point $M$, $\overrightarrow{Of(M)} = \overrightarrow{Of(O)} + L(\overrightarrow{OM})$.`,
r`D'après cette formule, $f(M) = M$ équivaut à $(\text{id} - L)(\overrightarrow{OM}) = \overrightarrow{Of(O)}$.`,
r`L'application $\text{id} - L$ qui vient d'apparaître est injective, car $1$ n'est pas valeur propre de $L$.`,
r`Cette application est donc bijective, puisqu'on est en dimension finie.`,
r`Par bijectivité, l'équation en $\overrightarrow{OM}$ a une seule solution : elle donne l'unique point fixe.`
], r`chercher un point fixe revient à résoudre une équation linéaire.`)
])();
const gprFuite = () => {
const m = rnd(-4, 4, [0]), a = rnd(-6, 6), b = rnd(1, 8); let p; do { p = rnd(-6, 6); } while (m * a + p === b || p === b);
return exo({
title: 'Projection centrale : points de fuite', skill: 'Suivre les points à l\'infini dans une projection',
statement: r`$\pi$ est la projection de centre $S(${a}, ${b})$ de l'axe des abscisses sur la droite $\mathcal{D}$ d'équation $y = ${lin([m, p], ['x', ''])}$ : l'image de $M$ est l'intersection de $(SM)$ et de $\mathcal{D}$.

• Un seul point $U(u, 0)$ de l'axe n'a pas d'image dans le plan affine : son image est à l'infini.

• Un seul point $V$ de $\mathcal{D}$, d'abscisse $v$, est l'image du point à l'infini de l'axe.

**Donner le couple $(u ; v)$.**

*Écrire les nombres non entiers en fraction.*`,
answer: rep([qa(a * m - b, m), qa(b - p, m)]), placeholder: '(5/2 ; -1)',
hint1: r`Quand la droite $(SM)$ ne coupe-t-elle pas $\mathcal{D}$ ? Et quelle droite passant par $S$ va vers le point à l'infini de l'axe ?`, hint2: r`$(SU)$ est parallèle à $\mathcal{D}$, et $(SV)$ est parallèle à l'axe des abscisses.`,
solution: r`**Point $U$.** Son image est à l'infini : $(SU)$ est parallèle à $\mathcal{D}$, donc de pente $${m}$. D'où $\dfrac{${b} - 0}{${a} - u} = ${m}$, soit $u = ${a} - ${pf(b, m)} = ${ff(a * m - b, m)}$.

**Point $V$.** Le point à l'infini de l'axe est la direction horizontale. La droite horizontale passant par $S$ a pour équation $y = ${b}$. Elle coupe $\mathcal{D}$ quand $${lin([m, p], ['x', ''])} = ${b}$, soit $v = ${ff(b - p, m)}$.

Donc $(u ; v) = \left(${ff(a * m - b, m)} ; ${ff(b - p, m)}\right)$. Entre droites projectives, $\pi$ est une bijection : aucun point n'est oublié.`
});
};
const gprSuite = () => {
let p, q, n, s, A, B, C, D, g, u0; do {
p = rnd(-4, 5); q = rnd(-4, 5, [p]); s = rnd(2, 5); n = rnd(-s + 1, s - 1, [0]);
A = p * s - q * n; B = p * q * (n - s); C = s - n; D = p * n - q * s; g = pgcd(pgcd(A, B), pgcd(C, D)); u0 = rnd(-5, 6, [p, q]);
} while (pgcd(n, s) > 1 || !A || !D);
[A, B, C, D] = [A, B, C, D].map((x) => x / g);
{ let u = u0; for (let i = 0; i < 40; i++) { const d = C * u + D; if (Math.abs(d) < 1e-9) return gprSuite(); u = (A * u + B) / d; } }
return exo({
title: 'Suite homographique : limite et vitesse', skill: 'Linéariser une homographie avec ses points fixes',
statement: r`On admet que la suite définie par $u_0 = ${u0}$ et $u_{n+1} = h(u_n)$, avec $h(x) = \dfrac{${lin([A, B], ['x', ''])}}{${lin([C, D], ['x', ''])}}$, existe pour tout $n$. L'homographie $h$ a deux points fixes $\alpha$ et $\beta$. Il existe $k$, avec $|k| < 1$, tel que
$$\dfrac{u_{n+1} - \alpha}{u_{n+1} - \beta} = k\,\dfrac{u_n - \alpha}{u_n - \beta}.$$

**Donner le couple $(\alpha ; k)$.** Ce nombre $\alpha$ est la limite de la suite.

*Écrire les nombres non entiers en fraction.*`,
answer: rep([p, qa(n, s)]), placeholder: '(2 ; -1/3)',
hint1: r`Résous $h(x) = x$. Laquelle des deux solutions attire la suite ?`, hint2: r`$h(x) - \alpha = h(x) - h(\alpha)$. En réduisant au même dénominateur, on trouve $k = \dfrac{c\beta + d}{c\alpha + d}$, où $cx + d$ est le dénominateur de $h$.`,
solution: r`**Points fixes.** $h(x) = x$ équivaut à $${lin([C, D - A, -B], ['x^2', 'x', ''])} = 0$, soit $${C === 1 ? '' : C}(x ${pm(-p)})(x ${pm(-q)}) = 0$ : les points fixes sont $${p}$ et $${q}$.

**Rapport.** Pour un point fixe $\gamma$, $h(x) - \gamma = h(x) - h(\gamma) = \dfrac{\Delta\,(x - \gamma)}{(cx + d)(c\gamma + d)}$, avec $cx + d = ${lin([C, D], ['x', ''])}$. En divisant les deux égalités, $\Delta$ et $cx + d$ disparaissent :
$$k = \dfrac{c\beta + d}{c\alpha + d}.$$

En $${p}$, le dénominateur vaut $${C * p + D}$. En $${q}$, il vaut $${C * q + D}$. Pour avoir $|k| < 1$, il faut $\alpha = ${p}$ et $\beta = ${q}$ : $k = ${ff(n, s)}$.

Le quotient $\dfrac{u_n - \alpha}{u_n - \beta}$ est donc une suite géométrique de raison $k$, qui tend vers $0$ : $u_n \to ${p}$. C'est un changement de repère projectif qui envoie $\alpha$ en $0$ et $\beta$ à l'infini.`.replace(/\(x [+-] 0\)/g, 'x')
});
};
const gprPoids = () => {
const f = () => { let a, b; do { b = rnd(2, 7); a = rnd(1, b - 1); } while (pgcd(a, b) > 1); return [a, b]; };
const [p, q] = f(), [s, t] = f(), wA = s * p, wB = (q - p) * (t - s), wC = p * (t - s), g = pgcd(pgcd(wA, wB), wC), [a, b, c] = [wA / g, wB / g, wC / g];
return exo({
title: 'Point de concours et poids', skill: 'Résoudre un problème de concours avec un barycentre',
statement: r`$ABC$ est un triangle. $P$ et $Q$ sont définis par $\overrightarrow{BP} = ${ff(p, q)}\,\overrightarrow{BC}$ et $\overrightarrow{CQ} = ${ff(s, t)}\,\overrightarrow{CA}$. Les droites $(AP)$ et $(BQ)$ se coupent en $G$, et la droite $(CG)$ coupe $(AB)$ en $R$.

**Quel est le réel $k$ tel que $\overrightarrow{AR} = k\,\overrightarrow{AB}$ ?**

${REEL}`,
answer: qa(b, a + b), placeholder: 'Ex. : 3/5',
hint1: r`Écris $P$ comme barycentre de $B$ et $C$, puis $Q$ comme barycentre de $C$ et $A$. Peux-tu choisir le même poids pour $C$ ?`, hint2: r`Si $G$ est le barycentre de $(A, a)$, $(B, b)$, $(C, c)$, alors $R$ est celui de $(A, a)$ et $(B, b)$, d'où $\overrightarrow{AR} = \dfrac{b}{a + b}\overrightarrow{AB}$.`,
solution: r`**Poids.** $P$ est le barycentre de $(B, ${q - p})$ et $(C, ${p})$. $Q$ est le barycentre de $(C, ${t - s})$ et $(A, ${s})$.

On multiplie chaque couple de poids par un nombre pour donner le même poids à $C$ : on obtient $(A, ${a})$, $(B, ${b})$, $(C, ${c})$.

**Point $G$.** Par associativité, le barycentre de ces trois points pondérés est sur $(AP)$ et sur $(BQ)$ : c'est $G$. Il est aussi sur la droite qui joint $C$ au barycentre de $(A, ${a})$ et $(B, ${b})$. Ce dernier est donc $R$.

$$\overrightarrow{AR} = \dfrac{${b}}{${a} + ${b}}\,\overrightarrow{AB}, \quad \text{soit } k = ${ff(b, a + b)}.$$

**Contrôle avec le théorème de Ceva.** $\dfrac{BP}{PC} \times \dfrac{CQ}{QA} \times \dfrac{AR}{RB} = ${ff(p, q - p)} \times ${ff(s, t - s)} \times ${ff(b, a)} = 1$.`
});
};
const AR = (x) => +x.toFixed(8);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L3-GPR'(tier) {
return tire(tier, {
1: [gprInfini, gprRapport, gprDistance],
2: [gprConique, gprCercleFigure, gprAligner],
3: [gprTroisPoints, gprParabole, gprCercle, gprJuger, gprOrdre],
4: [gprFuite, gprSuite, gprPoids, gprOrdre]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L3-GPR"] = "5b0c22";
