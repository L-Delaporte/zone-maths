// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/complementsL1.js, js/complementsL1b.js, js/complementsL1c.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_APP(tier) {
return this._L1tag(this._PSA_more('L1APP', tier) || this._L1APP_gen(tier));
},
_L1APP_gen(tier) {
if (tier === 2 && Math.random() < 0.45) return this._L1APP_dims();
if (tier === 2) return this._L1APP_ker();
if (tier === 4 && Math.random() < 0.8) return this._L1APP_struct();
return this._L1APP_legacy(tier);
},
_L2_pm(M) {
return '\\begin{pmatrix} ' + M.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{pmatrix}';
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
_L1APP_psa(tier) {
return tier === 2 ? { p: 0.3, f: [this._PSA_appNonInj, this._PSA_appCompo] } : null;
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
const pm = (n) => (n < 0 ? `- ${nb(-n)}` : `+ ${nb(n)}`);
const red = (a, b) => { const g = pgcd(a, b) * (b < 0 ? -1 : 1); return [a / g, b / g]; };
const fr = (a, b) => { const [p, q] = red(a, b); return q === 1 ? nb(p) : r`${p < 0 ? '-' : ''}\frac{${nb(Math.abs(p))}}{${nb(q)}}`; };
const ft = (a, b) => { const [p, q] = red(a, b); return q === 1 ? String(p) : `${p}/${q}`; };
const lin = (T) => {
let s = '';
for (const [c, v] of T) { if (!c) continue; const a = Math.abs(c), t = v ? (a === 1 ? v : nb(a) + v) : nb(a); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }
return s || '0';
};
const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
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
const sysMAT = (L) => r`\begin{cases} ${L.map(([g, d]) => `${g} = ${d}`).join(r` \\ `)} \end{cases}`;
const vec = (v) => `(${v.join(', ')})`;
const vsEV1 = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const vaEV1 = (n, a, b) => Array.from({ length: n }, () => rnd(a, b));
const cbEV1 = (a, u, b, v) => u.map((x, i) => a * x + b * v[i]);
const basesAPP = [[[1, 1], [1, 2]], [[2, 1], [1, 1]], [[1, 1], [0, 1]], [[1, 0], [1, 1]], [[1, 2], [1, 1]], [[1, -1], [0, 1]], [[2, 1], [3, 2]], [[1, -1], [-1, 2]], [[3, 1], [2, 1]], [[1, 2], [0, 1]]];
const cb2APP = (a, u, b, v) => [a * u[0] + b * v[0], a * u[1] + b * v[1]];
const imgAPP = () => {
const [e, f] = pick(basesAPP), U = vaEV1(2, -4, 5), W = vaEV1(2, -4, 5), a = rnd(-4, 4, [0]), b = rnd(-4, 4, [0]), x = cb2APP(a, e, b, f), y = cb2APP(a, U, b, W), direct = rnd(0, 1);
if (Math.max(...x.map(Math.abs)) > 15) return imgAPP();
return exo({
title: 'Image d\'un vecteur à partir de deux images', skill: 'Utiliser la linéarité', statement: r`$u : \mathbb{R}^2 \to \mathbb{R}^2$ est linéaire, avec $u(${e.join(', ')}) = ${vec(U)}$ et $u(${f.join(', ')}) = ${vec(W)}$.

**Calculer $u(${x.join(', ')})$.**${direct ? r` On donne $${vec(x)} = ${lin([[a, vec(e)], [b, vec(f)]])}$.` : ''}

*Écrire $(x ; y)$.*`,
answer: `(${y.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Écris $${vec(x)}$ comme une combinaison linéaire des deux vecteurs dont on connaît l'image.`, hint2: r`Si $x = ae + bf$, alors $u(x) = au(e) + bu(f)$.`,
solution: r`$${vec(x)} = ${lin([[a, vec(e)], [b, vec(f)]])}$.

Par linéarité, $u(${x.join(', ')}) = ${lin([[a, vec(U)], [b, vec(W)]])} = ${vec(y)}$.

On n'a pas eu besoin de la matrice de $u$ : une application linéaire est déterminée par les images d'une base.`
});
};
const LIN_BANQUE = [
[r`$f(x, y) = (2x - y,\ x + 3y)$`, true, r`Chaque coordonnée est une expression du premier degré sans terme constant.`], [r`$f(x, y) = (y,\ x)$`, true, r`C'est l'application de matrice $${mat([[0, 1], [1, 0]])}$.`], [r`$f(x, y) = (0,\ x + y)$`, true, r`Une coordonnée nulle est permise : la matrice est $${mat([[0, 0], [1, 1]])}$.`], [r`$f(x, y) = \big((x + y)^2 - (x - y)^2 - 4xy,\ x\big)$`, true, r`La première coordonnée est nulle après simplification : $f(x, y) = (0, x)$.`], [r`$f(x, y) = (\sqrt{2}\,x,\ -y)$`, true, r`Les coefficients peuvent être des réels quelconques.`],
[r`$f(x, y) = (x + 1,\ y)$`, false, r`$f(0, 0) = (1, 0) \neq (0, 0)$.`], [r`$f(x, y) = (xy,\ y)$`, false, r`$f(2, 2) = (4, 2)$, mais $2f(1, 1) = (2, 2)$.`], [r`$f(x, y) = (|x|,\ y)$`, false, r`$f(-1, 0) = (1, 0)$, mais $-f(1, 0) = (-1, 0)$.`], [r`$f(x, y) = (x^2,\ y^2)$`, false, r`$f(2, 0) = (4, 0)$, mais $2f(1, 0) = (2, 0)$.`], [r`$f(x, y) = (\sin x,\ y)$`, false, r`$f(\pi, 0) = (0, 0)$, mais $2f\left(\frac{\pi}{2}, 0\right) = (2, 0)$.`]
];
const linAPP = () => juger({ titre: 'Reconnaître une application linéaire', competence: 'Vérifier la linéarité', sujet: r`Une proposition est juste si l'application $f : \mathbb{R}^2 \to \mathbb{R}^2$ est **linéaire**.`, indice: r`Commence par calculer $f(0, 0)$, puis compare $f(2x, 2y)$ et $2f(x, y)$.`, indice2: r`$f$ est linéaire si et seulement si chaque coordonnée peut s'écrire $ax + by$. Simplifie avant de conclure.` }, LIN_BANQUE);
const figAPP = () => {
const [a, b] = pick([[[1, 0], [1, 1]], [[1, 1], [-1, 1]], [[2, 1], [0, 1]], [[1, 1], [0, 1]], [[1, 0], [-1, 1]], [[2, 1], [-1, 1]], [[1, 2], [1, 0]], [[1, -1], [1, 0]], [[0, 1], [2, 1]]]), p = rnd(-2, 3, [0]), q = rnd(-2, 2, [0]), M = cb2APP(p, a, q, b), sym = rnd(0, 1), P = [p * a[0], p * a[1]], R = sym ? [2 * P[0] - M[0], 2 * P[1] - M[1]] : P, sg = (n) => String(n).replace('-', '−');
if (Math.max(...M.map(Math.abs), ...R.map(Math.abs)) > 4) return figAPP();
const bout = (v) => { const t = 4 / Math.max(Math.abs(v[0]), Math.abs(v[1])); return [v[0] * t, v[1] * t]; };
const fig = repere({
x: [-4, 4], y: [-4, 4], ux: 32, uy: 32, titre: `Deux droites passant par l'origine : D, qui passe par le point (${sg(a[0])} ; ${sg(a[1])}), et D', qui passe par le point (${sg(b[0])} ; ${sg(b[1])}). Le point M a pour coordonnées (${sg(M[0])} ; ${sg(M[1])}).`,
corps: (X, Y) => [[a, BLEU, 'D'], [b, VERT, 'D\'']].map(([v, c, n]) => { const t = bout(v), L = Math.hypot(...t), s = t[0] ? 14 / L : -14 / L; return `<line x1="${X(-t[0])}" y1="${Y(-t[1])}" x2="${X(t[0])}" y2="${Y(t[1])}" stroke="${c}" stroke-width="2.2"/><text x="${(X(t[0] * 0.86) - s * t[1]).toFixed(1)}" y="${(Y(t[1] * 0.86) - s * t[0] + 5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${c}">${n}</text>`; }).join('') + point(X, Y, ...M) + `<text x="${X(M[0]) + (M[0] > 3 ? -21 : 7)}" y="${Y(M[1]) - 7}" font-size="15" font-weight="700" fill="${ROUGE}">M</text>`
});
return exo({
title: 'Projection et symétrie sur un dessin', skill: 'Construire l\'image d\'un point par une projection ou une symétrie', statement: `Les droites $D$ (bleue) et $D'$ (verte) sont supplémentaires dans $\\mathbb{R}^2$.\n\n${fig}\n\n**Quelles sont les coordonnées de l'image de $M$ par la ${sym ? 'symétrie par rapport à $D$, parallèlement à $D\'$' : 'projection sur $D$, parallèlement à $D\'$'} ?**\n\n*Écrire $(x ; y)$.*`,
answer: `(${R.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Trace par $M$ la parallèle à $D'$ : où coupe-t-elle $D$ ?`, hint2: sym ? r`Si $M = f + g$ avec $f \in D$ et $g \in D'$, le symétrique est $f - g$ : on dépasse $D$ d'autant.` : r`Écris $M = f + g$ avec $f \in D$ et $g \in D'$. L'image est $f$.`,
solution: r`$D = \text{Vect}\big(${vec(a)}\big)$ et $D' = \text{Vect}\big(${vec(b)}\big)$. On décompose $M = ${vec(M)} = ${lin([[p, vec(a)], [q, vec(b)]])}$.

${sym ? r`La symétrie garde la partie dans $D$ et change le signe de la partie dans $D'$ : l'image est $${vec(P)} - ${vec([q * b[0], q * b[1]])} = ${vec(R)}$.` : r`La projection garde la partie dans $D$ : l'image est $${p === 1 ? '' : `${lin([[p, vec(a)]])} = `}${vec(R)}$.`} La projection n'est pas forcément orthogonale : la direction $D'$ compte.`
});
};
const noyAPP = () => {
const k = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), 1], L = () => { const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]); return [a, b, -a * k[0] - b * k[1]]; }, l1 = L(), l2 = L(), s = rnd(-2, 2, [0]), l3 = l1.map((x, i) => x + s * l2[i]), M = [l1, l2, l3];
if (!vsEV1(l1, l2).some(Boolean) || Math.max(...M.flat().map(Math.abs)) > 12) return noyAPP();
return exo({
title: 'Vecteur directeur d\'un noyau', skill: 'Calculer un noyau', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^3$ de matrice $A = ${mat(M)}$ dans la base canonique. Son noyau est la droite engendrée par un vecteur $(a, b, 1)$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${k[0]} ; ${k[1]})`, placeholder: '(a ; b)', hint1: r`Le noyau est l'ensemble des solutions de $AX = 0$.`, hint2: r`Remplace $X$ par la colonne de coefficients $a$, $b$, $1$ et résous avec deux des trois équations.`,
solution: r`On résout $AX = 0$ avec $X$ de coefficients $a$, $b$, $1$. Les deux premières lignes donnent $${sysMAT([l1, l2].map((l) => [lin([[l[0], 'a'], [l[1], 'b']]), -l[2]]))}$

On trouve $a = ${k[0]}$ et $b = ${k[1]}$. La troisième équation est une conséquence des deux premières, car $L_3 = ${lin([[1, 'L_1'], [s, 'L_2']])}$.

$\text{Ker}(u) = \text{Vect}\big(${vec(k)}\big)$ est de dimension $1$, donc $\text{rg}(u) = 3 - 1 = 2$ : $u$ n'est ni injectif, ni surjectif.`
});
};
const imeqAPP = () => {
const a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), C = () => { const x = rnd(-3, 3), y = rnd(-3, 3); return [x, y, -a * x - b * y]; }, c1 = C(), c2 = C(), s = pick([1, -1]), t = pick([1, -1, 2]), c3 = cbEV1(s, c1, t, c2), M = [0, 1, 2].map((i) => [c1[i], c2[i], c3[i]]);
if (!vsEV1(c1, c2).some(Boolean) || Math.max(...M.flat().map(Math.abs)) > 14) return imeqAPP();
return exo({
title: 'Équation d\'une image', skill: 'Trouver une équation de l\'image d\'un endomorphisme', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^3$ de matrice $A = ${mat(M)}$ dans la base canonique. Son image est un plan d'équation $ax + by + z = 0$.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`L'image est engendrée par les colonnes de $A$.`, hint2: r`Deux colonnes non colinéaires vérifient l'équation : cela donne deux équations d'inconnues $a$ et $b$.`,
solution: r`$\text{Im}(u)$ est engendrée par les trois colonnes, et $C_3 = ${lin([[s, 'C_1'], [t, 'C_2']])}$ : les deux premières suffisent.

Elles vérifient l'équation : $${sysMAT([c1, c2].map((c) => [lin([[c[0], 'a'], [c[1], 'b']]), -c[2]]))}$ On trouve $a = ${a}$ et $b = ${b}$.

$\text{Im}(u)$ est donc le plan d'équation $${lin([[a, 'x'], [b, 'y'], [1, 'z']])} = 0$.`
});
};
const matprojAPP = () => {
const [a, b] = pick(basesAPP), d = a[0] * b[1] - a[1] * b[0], sym = rnd(0, 1), P = [[a[0] * b[1] / d, -a[0] * b[0] / d], [a[1] * b[1] / d, -a[1] * b[0] / d]].map((l) => l.map((x) => x + 0)), S = P.map((l, i) => l.map((x, j) => 2 * x - (i === j ? 1 : 0))), M = sym ? S : P, j = rnd(0, 1), c1 = b[1] / d, c2 = -a[1] / d, e = j ? [-b[0] / d, a[0] / d] : [c1, c2], ej = j ? [0, 1] : [1, 0];
return exo({
title: `Colonne de la matrice d'une projection ou d'une symétrie`, skill: 'Écrire la matrice d\'une projection ou d\'une symétrie', statement: r`Dans $\mathbb{R}^2$, $D = \text{Vect}\big(${vec(a)}\big)$ et $D' = \text{Vect}\big(${vec(b)}\big)$. $M$ est la matrice, dans la base canonique, de la ${sym ? 'symétrie par rapport à' : 'projection sur'} $D$, parallèlement à $D'$.

**Donner la ${j ? 'seconde' : 'première'} colonne de $M$, de haut en bas.**

*Écrire un couple $(x ; y)$.*`,
answer: `(${M[0][j] + 0} ; ${M[1][j] + 0})`, placeholder: '(x ; y)', hint1: r`Cette colonne contient les coordonnées de l'image de $${vec(ej)}$.`, hint2: r`Décompose $${vec(ej)}$ sur $${vec(a)}$ et $${vec(b)}$, puis applique la définition de la ${sym ? 'symétrie : $f + g \\mapsto f - g$' : 'projection : $f + g \\mapsto f$'}.`,
solution: r`On décompose : $${vec(ej)} = ${lin([[e[0], vec(a)], [e[1], vec(b)]])}$.

L'image est $${sym ? lin([[e[0], vec(a)], [-e[1], vec(b)]]) : e[0] ? lin([[e[0], vec(a)]]) : '(0, 0)'}${Math.abs(e[0]) === 1 && !sym && e[0] > 0 ? '' : e[0] || sym ? ` = ${vec([M[0][j] + 0, M[1][j] + 0])}` : ''}$ : ce sont les coefficients de la colonne.

**Contrôle.** ${sym ? r`On doit avoir $M^2 = I_2$ et $\text{tr}(M) = 1 - 1 = 0$` : r`On doit avoir $M^2 = M$ et $\text{tr}(M) = 1$, la dimension de $D$`}. Ici, $M = ${mat(M)}$.`
});
};
const diagAPP = () => {
const [e, f] = pick(basesAPP), d = e[0] * f[1] - e[1] * f[0], l = rnd(-3, 4), m = rnd(-3, 4, [l]), A = [[(l * e[0] * f[1] - m * f[0] * e[1]) / d, (m - l) * e[0] * f[0] / d], [(l - m) * e[1] * f[1] / d, (m * e[0] * f[1] - l * f[0] * e[1]) / d]].map((x) => x.map((y) => y + 0));
return { e, f, l, m, A };
};
const changeAPP = () => {
const { e, f, l, m, A } = diagAPP();
return exo({
title: 'Matrice diagonale dans une base bien choisie', skill: 'Calculer la matrice d\'un endomorphisme dans une nouvelle base', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^2$ de matrice $A = ${mat(A)}$ dans la base canonique. On pose $e'_1 = ${vec(e)}$ et $e'_2 = ${vec(f)}$. Dans la base $(e'_1, e'_2)$, la matrice de $u$ est $${mat([['\\lambda', 0], [0, '\\mu']])}$.

**Donner le couple $(\lambda, \mu)$.**

*Écrire $(\lambda ; \mu)$, sans les lettres.*`,
answer: `(${l} ; ${m})`, placeholder: 'Ex. : (3 ; -2)', hint1: r`On n'a pas besoin de calculer $P^{-1}AP$ : lis ce que veut dire la première colonne.`, hint2: r`$u(e'_1) = \lambda e'_1$ et $u(e'_2) = \mu e'_2$. Calcule $A$ fois la colonne de $e'_1$.`,
solution: r`Les colonnes donnent les images des vecteurs de la base : $u(e'_1) = \lambda e'_1$ et $u(e'_2) = \mu e'_2$.

• $u(${e.join(', ')}) = ${vec([l * e[0], l * e[1]])}$${l === 1 ? '' : r`, c'est-à-dire $${l === 0 ? r`0 \times ` : lin([[l, '']]) === '-1' ? '-' : l}${vec(e)}$`}, donc $\lambda = ${l}$.
• $u(${f.join(', ')}) = ${vec([m * f[0], m * f[1]])}$${m === 1 ? '' : r`, c'est-à-dire $${m === 0 ? r`0 \times ` : m === -1 ? '-' : m}${vec(f)}$`}, donc $\mu = ${m}$.

**Contrôle.** La trace ne dépend pas de la base : $${A[0][0]} ${pm(A[1][1])} = ${l} ${pm(m)}$.`.replace(/ [-+] 0(?= =|\$)/g, '')
});
};
const iterAPP = () => {
const { e, f, l, m, A } = diagAPP(), n = rnd(3, 6), a = rnd(-3, 3, [0]), b = rnd(-3, 3, [0]), x = cb2APP(a, e, b, f), y = cb2APP(a * l ** n, e, b * m ** n, f);
if (l * m === 0 || Math.max(...y.map(Math.abs)) > 5000 || Math.max(Math.abs(l), Math.abs(m)) < 2) return iterAPP();
return exo({
title: 'Itérer un endomorphisme dans une base adaptée', skill: 'Calculer une puissance d\'endomorphisme', statement: r`$u$ est l'endomorphisme de $\mathbb{R}^2$ de matrice $A = ${mat(A)}$ dans la base canonique. On donne $u(${e.join(', ')}) = ${vec([l * e[0], l * e[1]])}$ et $u(${f.join(', ')}) = ${vec([m * f[0], m * f[1]])}$.

**Calculer $u^${n}(${x.join(', ')})$**, où $u^${n} = u \circ u \circ \dots \circ u$ ($${n}$ fois).

*Écrire $(x ; y)$.*`,
answer: `(${y.join(' ; ')})`, placeholder: '(x ; y)', hint1: r`Compare chaque vecteur donné et son image : ils sont colinéaires.`, hint2: r`$u^${n}(${e.join(', ')}) = ${par(l)}^${n}${vec(e)}$ et $u^${n}(${f.join(', ')}) = ${par(m)}^${n}${vec(f)}$. Décompose $${vec(x)}$ sur ces deux vecteurs.`,
solution: r`On pose $e = ${vec(e)}$ et $f = ${vec(f)}$ : $u(e) = ${lin([[l, 'e']])}$ et $u(f) = ${lin([[m, 'f']])}$. Donc $u^${n}(e) = ${lin([[l ** n, 'e']])}$ et $u^${n}(f) = ${lin([[m ** n, 'f']])}$.

$${vec(x)} = ${lin([[a, 'e'], [b, 'f']])}$, donc $u^${n}(${x.join(', ')}) = ${lin([[a * l ** n, 'e'], [b * m ** n, 'f']])} = ${vec(y)}$.

On évite ainsi de calculer $A^${n}$.`
});
};
const invAPP = () => {
const a = rnd(-4, 5, [0]), b = rnd(-6, 6, [0]);
return exo({
title: 'Inverse d\'un endomorphisme par une relation', skill: 'Inverser un endomorphisme avec un polynôme annulateur', statement: r`$u$ est un endomorphisme de $E$ tel que $${lin([[1, 'u^2'], [-a, 'u'], [-b, r`\mathrm{id}`]])} = 0$ (avec $u^2 = u \circ u$). Alors $u$ est bijectif et $u^{-1} = \alpha u + \beta\,\mathrm{id}$.

**Donner le couple $(\alpha, \beta)$.**

*Écrire $(\alpha ; \beta)$, sans les lettres, avec des entiers ou des fractions.*`,
answer: `(${ft(1, b)} ; ${ft(-a, b)})`, placeholder: 'Ex. : (1/3 ; -2/3)', hint1: r`Isole le terme en $\mathrm{id}$, puis mets $u$ en facteur de l'autre côté.`, hint2: r`$u \circ (${lin([[1, 'u'], [-a, r`\mathrm{id}`]])}) = ${lin([[b, r`\mathrm{id}`]])}$. Il reste à diviser.`,
solution: r`La relation s'écrit $u \circ (${lin([[1, 'u'], [-a, r`\mathrm{id}`]])}) = ${lin([[b, r`\mathrm{id}`]])}$. On divise par $${b}$ : $u \circ \left[${fr(1, b)}(${lin([[1, 'u'], [-a, r`\mathrm{id}`]])})\right] = \mathrm{id}$. L'égalité est aussi vraie dans l'autre sens, car $u$ commute avec $u$ et avec $\mathrm{id}$.

Donc $u$ est bijectif et $u^{-1} = ${fr(1, b)}(${lin([[1, 'u'], [-a, r`\mathrm{id}`]])})$ : $\alpha = ${fr(1, b)}$ et $\beta = ${fr(-a, b)}$.`
});
};
const nilAPP = () => {
const c = pick([[3, 2], [4, 1], [2, 2, 1], [3, 1, 1], [4, 2], [3, 3], [3, 2, 1], [2, 2, 2], [5, 1]]), n = c.reduce((a, b) => a + b, 0), E = G.shuffle(Array.from({ length: n }, (_, i) => i + 1)), im = {}; let i = 0; const ch = [];
for (const L of c) { const z = E.slice(i, i + L); z.forEach((x, j) => { im[x] = j ? z[j - 1] : 0; }); ch.push(z); i += L; }
const k = rnd(1, Math.max(1, c[0] - 1)), quoi = rnd(0, 2), dim = c.reduce((s, L) => s + Math.min(L, k), 0), idx = c[0], up = k === 1 ? 'u' : `u^${k}`;
return exo({
title: 'Endomorphisme nilpotent donné sur une base', skill: 'Étudier les noyaux des puissances d\'un endomorphisme', statement: r`$(e_1, \dots, e_${n})$ est une base de $E$. L'endomorphisme $u$ vérifie ${Object.entries(im).map(([x, y]) => `$u(e_${x}) = ${y ? `e_${y}` : 0}$`).join(', ').replace(/, ([^,]*)$/, ' et $1')}.

**${quoi ? r`Quelle est la dimension de $\text{Ker}(${up})$ ?` : r`Quel est le plus petit entier $p \ge 1$ tel que $u^p = 0$ ?`}**`,
answer: String(quoi ? dim : idx), placeholder: 'Un entier', hint1: r`Applique $u$ plusieurs fois à chaque vecteur de la base : on obtient des chaînes qui finissent par $0$.`, hint2: quoi ? r`Compte les vecteurs de la base qui sont envoyés sur $0$ après ${k === 1 ? 'une application' : `$${k}$ applications`} de $u$.` : r`$u^p = 0$ si et seulement si $u^p$ annule tous les vecteurs de la base.`,
solution: r`Les chaînes sont : ${ch.map((z) => `$${z.slice().reverse().map((x) => `e_${x}`).join(r` \mapsto `)} \\mapsto 0$`).join(' ; ')}.

${quoi ? r`$${up}$ envoie chaque vecteur ${k === 1 ? 'sur le suivant de sa chaîne' : `$${k}$ crans plus loin dans sa chaîne`}. Les vecteurs de la base envoyés sur $0$ sont les ${k === 1 ? 'derniers' : `$${k}$ derniers`} de chaque chaîne (ou toute la chaîne si elle est plus courte) : il y en a $${dim}$. Les autres ont pour images des vecteurs distincts de la base, donc une famille libre.

Donc $\text{rg}(${up}) = ${n - dim}$ et $\dim\text{Ker}(${up}) = ${n} - ${n - dim} = ${dim}$.` : r`La plus longue chaîne contient $${idx}$ vecteurs : il faut appliquer $${idx}$ fois $u$ pour annuler son premier vecteur. Donc $u^${idx} = 0$, mais $u^${idx - 1} \neq 0$ : $p = ${idx}$.`}`
});
};
const formeAPP = () => {
const a = rnd(-4, 5, [0]), b = rnd(-4, 5, [0]), c = rnd(-4, 5, [0]), T = pick([[[1, 1, 0], [0, 1, 1], [1, 0, 1]], [[1, 1, 1], [1, 1, 0], [1, 0, 0]], [[1, 0, 1], [0, 1, 1], [0, 0, 1]], [[1, 1, 1], [0, 1, 2], [0, 0, 1]], [[1, -1, 0], [0, 1, -1], [1, 1, 1]]]), V3 = T.map((v) => a * v[0] + b * v[1] + c * v[2]);
return exo({
title: 'Retrouver une forme linéaire', skill: 'Déterminer une forme linéaire par ses valeurs sur une base', statement: r`$\varphi : \mathbb{R}^3 \to \mathbb{R}$ est une forme linéaire, donc $\varphi(x, y, z) = ax + by + cz$. On donne ${T.map((v, i) => `$\\varphi(${v.join(', ')}) = ${V3[i]}$`).join(', ').replace(/, ([^,]*,[^,]*,[^,]*)$/, ' et $1')}.

**Donner le couple $(a, b)$.**

*Écrire $(a ; b)$.*`,
answer: `(${a} ; ${b})`, placeholder: '(a ; b)', hint1: r`Chaque valeur donne une équation d'inconnues $a$, $b$ et $c$.`, hint2: r`Combine les équations (somme ou différence) pour isoler un coefficient à la fois.`,
solution: r`Les trois valeurs donnent $${sysMAT(T.map((v, i) => [lin([[v[0], 'a'], [v[1], 'b'], [v[2], 'c']]), V3[i]]))}$

La résolution donne $a = ${a}$, $b = ${b}$ et $c = ${c}$.

Comme les trois vecteurs forment une base de $\mathbb{R}^3$, $\varphi$ est entièrement déterminée. Son noyau est le plan d'équation $${lin([[a, 'x'], [b, 'y'], [c, 'z']])} = 0$ : un hyperplan de $\mathbb{R}^3$.`
});
};
const APP_BANQUE = [
[r`Si $u$ est injective et $(v_1, \dots, v_p)$ est libre, alors $(u(v_1), \dots, u(v_p))$ est libre.`, true, r`Si $\sum \lambda_iu(v_i) = 0$, alors $\sum \lambda_iv_i \in \text{Ker}(u) = \{0\}$, donc les $\lambda_i$ sont nuls.`], [r`Si $\dim E > \dim F$, alors $u : E \to F$ n'est pas injective.`, true, r`$\text{rg}(u) \le \dim F < \dim E$, donc le noyau n'est pas réduit à $\{0\}$.`], [r`Un endomorphisme injectif de $E$ est bijectif.`, true, r`$E$ est de dimension finie : le théorème du rang donne $\text{Im}(u) = E$.`], [r`Si $p$ est un projecteur, alors $E = \text{Ker}(p) \oplus \text{Im}(p)$.`, true, r`Tout $x$ s'écrit $x = p(x) + (x - p(x))$, et l'intersection est réduite à $\{0\}$.`],
[r`$\text{Ker}(u) \subset \text{Ker}(v \circ u)$ pour $v$ linéaire de $F$ dans $F$.`, true, r`Si $u(x) = 0$, alors $v(u(x)) = v(0) = 0$.`], [r`Deux matrices semblables ont la même trace.`, true, r`$\text{tr}(P^{-1}AP) = \text{tr}(APP^{-1}) = \text{tr}(A)$.`], [r`Pour un endomorphisme $u$ de $E$, on a toujours $E = \text{Ker}(u) \oplus \text{Im}(u)$.`, false, r`Pour $u(x, y) = (y, 0)$, le noyau et l'image sont égaux.`],
[r`Si $u \circ u = 0$, alors $u = 0$.`, false, r`$u(x, y) = (y, 0)$ vérifie $u \circ u = 0$ et n'est pas nul.`], [r`Si $u$ est linéaire et $(v_1, \dots, v_p)$ est libre, alors $(u(v_1), \dots, u(v_p))$ est libre.`, false, r`C'est faux pour $u = 0$. Il faut que $u$ soit injective.`], [r`Deux matrices de même trace et de même déterminant sont semblables.`, false, r`$I_2$ et $${mat([[1, 1], [0, 1]])}$ ont la même trace et le même déterminant, mais $P^{-1}I_2P = I_2$ pour toute matrice $P$.`],
[r`Si $\dim E < \dim F$, alors $u : E \to F$ est injective.`, false, r`L'application nulle n'est pas injective. On sait seulement que $u$ n'est pas surjective.`], [r`Si $\text{rg}(u) = \text{rg}(v)$, alors $\text{Im}(u) = \text{Im}(v)$.`, false, r`$u(x, y) = (x, 0)$ et $v(x, y) = (0, y)$ ont le même rang, mais des images différentes.`]
];
const jugerAPP = () => juger({ titre: 'Noyau, image et rang : juger des affirmations', competence: 'Connaître les théorèmes sur les applications linéaires', sujet: r`$E$ et $F$ sont des espaces vectoriels non nuls de dimension finie. Sauf autre indication, $u$ et $v$ sont des applications linéaires de $E$ dans $F$. Une proposition est juste si elle est toujours vraie.`, indice: r`Teste avec l'application nulle et avec $u(x, y) = (y, 0)$.`, indice2: r`Écris le théorème du rang : $\dim E = \dim\text{Ker}(u) + \text{rg}(u)$.` }, APP_BANQUE);
const erreurAPP = () => fautive(Object.assign({ titre: 'Trouver l\'erreur : applications linéaires', competence: 'Repérer un raisonnement incorrect sur les applications linéaires', amorce: true }, pick([
() => {
const p = rnd(2, 5), n = p + rnd(1, 3);
return {
intro: r`Soit $u : \mathbb{R}^{${n}} \to \mathbb{R}^{${p}}$ une application linéaire quelconque.`, lignes: [r`$\text{Im}(u) \subset \mathbb{R}^{${p}}$, donc $\text{rg}(u) \le ${p}$.`, r`D'après le théorème du rang, $\dim \text{Ker}(u) = ${n} - \text{rg}(u)$.`, r`Donc $\dim \text{Ker}(u) \ge ${n - p}$ : $u$ n'est pas injective.`, r`L'espace de départ est plus grand que l'espace d'arrivée, donc $u$ est surjective.`, r`Finalement, $\text{rg}(u) = ${p}$ et $\dim \text{Ker}(u) = ${n - p}$.`], fausse: 4,
indice: r`Teste chaque ligne avec l'application nulle.`, indice2: r`Que donnent les dimensions : l'impossibilité d'être injective, ou l'obligation d'être surjective ?`, pourquoi: r`L'application nulle va aussi de $\mathbb{R}^{${n}}$ dans $\mathbb{R}^{${p}}$, et elle n'est pas surjective.`, correction: r`Quand $\dim E > \dim F$, on sait seulement que $u$ n'est **pas injective**. Elle est surjective si et seulement si $\text{rg}(u) = ${p}$, ce qui dépend de $u$.`
};
},
() => {
const k = rnd(2, 6), b = rnd(1, 4);
return {
intro: r`Soit $f(x, y) = (x + ${k}y,\ ${b === 1 ? '' : b}xy)$. On étudie $f : \mathbb{R}^2 \to \mathbb{R}^2$.`, lignes: [r`On calcule $f(0, 0) = (0, 0)$.`, r`L'image du vecteur nul est le vecteur nul, donc $f$ est linéaire.`, r`$f(1, 0) = (1, 0)$ et $f(0, 1) = (${k}, 0)$ : la matrice de $f$ est $${mat([[1, k], [0, 0]])}$.`, r`Cette matrice est de rang $1$ : le noyau de $f$ est une droite.`], fausse: 2,
indice: r`Compare $f(1, 1)$ et $f(1, 0) + f(0, 1)$.`, indice2: r`« $f(0) = 0$ » est une condition nécessaire pour être linéaire. Est-elle suffisante ?`, pourquoi: r`$f(1, 1) = (${1 + k}, ${b})$, alors que $f(1, 0) + f(0, 1) = (${1 + k}, 0)$ : $f$ n'est pas linéaire.`, correction: r`Il faut vérifier $f(\lambda X + \mu Y) = \lambda f(X) + \mu f(Y)$ pour tous les vecteurs. Le terme $${b === 1 ? '' : b}xy$ l'empêche : $f$ n'a ni matrice, ni rang.`
};
},
() => {
const k = rnd(2, 6);
return {
intro: r`Soit $u : \mathbb{R}[X] \to \mathbb{R}[X]$ définie par $u(P) = ${k}P'$.`, lignes: [r`$u$ est linéaire, et tout polynôme $Q$ a une primitive $R$ : $Q = u\left(\frac{1}{${k}}R\right)$. Donc $u$ est surjective.`, r`$u$ est un endomorphisme surjectif, donc, d'après le théorème du rang, $u$ est injective.`, r`On conclut que $\text{Ker}(u) = \{0\}$.`], fausse: 2,
indice: r`Que vaut $u(1)$ ?`, indice2: r`Quelle hypothèse sur l'espace de départ faut-il dans le théorème du rang ?`, pourquoi: r`Le théorème du rang demande un espace de dimension **finie**. $\mathbb{R}[X]$ est de dimension infinie.`, correction: r`$u(1) = 0$ : le noyau est l'ensemble des polynômes constants. En dimension infinie, un endomorphisme peut être surjectif sans être injectif.`
};
},
() => {
const a = rnd(2, 5), b = rnd(1, 5);
return {
intro: r`Soit $u(x, y) = (x + y,\ ${a}x + ${a}y)$ et $v = (${b}, -${b})$. On veut montrer que $u$ est injectif.`, lignes: [r`$u$ est linéaire, donc $u(0, 0) = (0, 0)$.`, r`Donc $(0, 0)$ est dans $\text{Ker}(u)$.`, r`Ainsi $\text{Ker}(u) = \{(0, 0)\}$, et $u$ est injectif.`, r`D'après le théorème du rang, $\text{rg}(u) = 2$.`], fausse: 3,
indice: r`Calcule $u(${b}, -${b})$.`, indice2: r`Le vecteur nul est dans le noyau de **toute** application linéaire.`, pourquoi: r`On a montré $\{0\} \subset \text{Ker}(u)$, ce qui est toujours vrai. Il fallait prouver l'autre inclusion, et elle est fausse : $u(${b}, -${b}) = (0, 0)$.`, correction: r`$\text{Ker}(u) = \text{Vect}\big((1, -1)\big)$ : $u$ n'est pas injectif.`
};
},
() => {
const l = rnd(2, 5);
return {
intro: r`Soit $u$ un endomorphisme de $\mathbb{R}^2$ tel que $u^2 = ${l}u$, avec $u^2 = u \circ u$.`, lignes: [r`$u^2 - ${l}u = 0$, donc $u \circ (u - ${l}\,\mathrm{id}) = 0$.`, r`Donc, pour tout $x$, $u(x) - ${l}x$ est dans $\text{Ker}(u)$.`, r`Un produit nul a un facteur nul : $u = 0$ ou $u = ${l}\,\mathrm{id}$.`, r`Dans les deux cas, $u$ multiplie tous les vecteurs par un même nombre.`], fausse: 3,
indice: r`Teste avec $u(x, y) = (${l}x, 0)$.`, indice2: r`$u \circ v = 0$ signifie seulement $\text{Im}(v) \subset \text{Ker}(u)$.`, pourquoi: r`$u(x, y) = (${l}x, 0)$ vérifie $u^2 = ${l}u$, mais n'est ni nul ni égal à $${l}\,\mathrm{id}$.`, correction: r`On obtient $\text{Im}(u - ${l}\,\mathrm{id}) \subset \text{Ker}(u)$. Ici, $\frac{1}{${l}}u$ est un projecteur : il peut projeter sur n'importe quel sous-espace.`
};
},
() => {
const [e, f] = pick(basesAPP.slice(0, 2)), n = [f, e][0] && [[f[1], -f[0]], [-e[1], e[0]]];
return {
intro: r`$A$ est la matrice de $u$ dans la base canonique. La base $\mathcal{B}'$ est formée de $e'_1 = ${vec(e)}$ et $e'_2 = ${vec(f)}$. On cherche la matrice $A'$ de $u$ dans $\mathcal{B}'$.`, lignes: [r`La matrice de passage de la base canonique à $\mathcal{B}'$ est $P = ${mat([[e[0], f[0]], [e[1], f[1]]])}$.`, r`$\det(P) = ${e[0] * f[1] - e[1] * f[0]}$, donc $P$ est inversible et $P^{-1} = ${mat([[f[1], -f[0]], [-e[1], e[0]]])}$.`, r`La formule de changement de base donne $A' = PAP^{-1}$.`, r`On calcule donc $PA$, puis on multiplie le résultat à droite par $P^{-1}$.`], fausse: 3,
indice: r`Teste la formule : dans $A'$, la première colonne doit contenir les coordonnées de $u(e'_1)$ dans $\mathcal{B}'$.`, indice2: r`Lis le produit de droite à gauche : on part des coordonnées dans $\mathcal{B}'$. Quelle matrice donne les anciennes coordonnées ?`, pourquoi: r`$X = PX'$ donne les anciennes coordonnées en fonction des nouvelles : c'est $P$ qui agit en premier, donc à droite.`, correction: r`$Y = AX$ s'écrit $PY' = APX'$, donc $Y' = P^{-1}APX'$ et $A' = P^{-1}AP$.`
};
}
])()));
const ordreAPP = () => pick([
() => G._orderQuestion({
titre: 'Ordonner une preuve : injectivité et noyau', sujet: r`Soit $u : E \to F$ linéaire. On suppose $\text{Ker}(u) = \{0\}$ et on veut démontrer que $u$ est injective.`,
etapes: [r`Soient $x$ et $x'$ dans $E$ tels que $u(x) = u(x')$.`, r`On soustrait : $u(x) - u(x') = 0$.`, r`Par linéarité, cette différence est $u(x - x')$. Donc $u(x - x') = 0$.`, r`Le vecteur $x - x'$ est ainsi dans $\text{Ker}(u)$, qui ne contient que $0$.`, r`On obtient $x - x' = 0$, c'est-à-dire $x = x'$ : $u$ est injective.`],
retenir: r`La linéarité ramène l'égalité de deux images à une équation $u(y) = 0$.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : noyau et image d\'un projecteur', sujet: r`Soit $p$ un endomorphisme de $E$ tel que $p \circ p = p$. On veut démontrer que $E = \text{Ker}(p) \oplus \text{Im}(p)$, en commençant par la somme.`,
etapes: [r`**Somme.** Soit $x \in E$. On écrit $x = \big(x - p(x)\big) + p(x)$.`, r`Le second terme de cette écriture est dans $\text{Im}(p)$. Le premier est dans $\text{Ker}(p)$, car $p\big(x - p(x)\big) = p(x) - p(p(x)) = 0$. Donc $E = \text{Ker}(p) + \text{Im}(p)$.`, r`**Intersection.** Il reste à montrer que la somme est directe. Soit $y \in \text{Ker}(p) \cap \text{Im}(p)$.`, r`Comme $y$ est dans l'image, il existe $z \in E$ tel que $y = p(z)$.`, r`On applique $p$ à $y = p(z)$ : $p(y) = p(p(z)) = p(z) = y$.`, r`Or $p(y) = 0$, car $y$ est aussi dans le noyau. Donc $y = 0$ et la somme est directe.`],
retenir: r`L'écriture $x = (x - p(x)) + p(x)$ est à connaître.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : image d\'une famille libre', sujet: r`Soit $u : E \to F$ une application linéaire **injective** et $(v_1, \dots, v_p)$ une famille libre de $E$. On veut démontrer que $(u(v_1), \dots, u(v_p))$ est libre.`,
etapes: [r`On suppose $\lambda_1u(v_1) + \dots + \lambda_pu(v_p) = 0$.`, r`Par linéarité, cette égalité s'écrit $u(\lambda_1v_1 + \dots + \lambda_pv_p) = 0$.`, r`Le vecteur $\lambda_1v_1 + \dots + \lambda_pv_p$ est donc dans $\text{Ker}(u)$. Comme $u$ est injective, il est nul.`, r`Cette combinaison nulle des $v_i$ a tous ses coefficients nuls, car $(v_1, \dots, v_p)$ est libre.`, r`On a donc $\lambda_1 = \dots = \lambda_p = 0$ : la famille des images est libre.`],
retenir: r`Chaque hypothèse sert une fois : linéarité, puis injectivité, puis liberté.`
}),
() => G._orderQuestion({
titre: 'Ordonner une preuve : famille d\'un endomorphisme nilpotent', sujet: r`Soit $u$ un endomorphisme de $E$ et $x \in E$ tels que $u^3 = 0$ et $u^2(x) \neq 0$. On veut démontrer que $(x, u(x), u^2(x))$ est libre.`,
etapes: [r`On suppose $ax + bu(x) + cu^2(x) = 0$.`, r`On applique $u^2$ à cette égalité. Comme $u^3 = 0$ et $u^4 = 0$, il reste $au^2(x) = 0$.`, r`Or $u^2(x) \neq 0$, donc $a = 0$, et l'égalité de départ devient $bu(x) + cu^2(x) = 0$.`, r`On applique $u$ à cette nouvelle égalité : il reste $bu^2(x) = 0$, donc $b = 0$.`, r`Il ne reste que $cu^2(x) = 0$, donc $c = 0$. Les trois coefficients sont nuls : la famille est libre.`],
retenir: r`On applique la plus grande puissance de $u$ qui ne fait pas tout disparaître : elle isole le premier coefficient.`
})
])();
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_L1-APP'(tier) {
return tire(tier, {
1: [imgAPP, linAPP, figAPP],
2: [noyAPP, imeqAPP, figAPP, matprojAPP, linAPP],
3: [changeAPP, matprojAPP, formeAPP, jugerAPP, erreurAPP, ordreAPP],
4: [iterAPP, invAPP, nilAPP, jugerAPP, ordreAPP]
});
}
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["L1-APP"] = "93d97c";
