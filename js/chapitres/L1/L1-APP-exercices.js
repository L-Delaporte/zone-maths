// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
            `$p(${x}, ${y}) = (0, ${y})$ et $p \\circ p = 0$`,
            `$p(${x}, ${y}) = (${x}, 0)$ et $p \\circ p = \\text{Id}$`,
            `$p(${x}, ${y}) = (${x}, ${y})$ et $p$ est bijective`
          ],
          "La projection sur l'axe des abscisses annule la coordonnée $y$ et conserve $x$.",
          "Calculer $p(p(x, y)) = p(x, 0) = (x, 0) = p(x, y)$ prouve l'idempotence $p^2 = p$.",
          `$p(${x}, ${y}) = (${x}, 0)$. De plus, en réappliquant $p$, $p(p(x, y)) = p(x, 0) = (x, 0) = p(x, y)$, d'où $p \\circ p = p$ : $p$ est bien un projecteur vectoriel.`
        );
      } else if (p1Variant === 'test_non_linearite_concret') {
        return this.makeMcq(
          'L1-APP', 1, "Détection concrète de non-linéarité",
          "Repérer les pièges de non-linéarité (termes constants, produits de variables)",
          "Parmi les applications suivantes de $\\mathbb{R}^2$ dans $\\mathbb{R}$, laquelle n'est PAS linéaire ?",
          "$f(x, y) = 2x - 3y + 1$ (car $f(0, 0) = 1 \\neq 0$)",
          [
            "$g(x, y) = 3x - 5y$",
            "$h(x, y) = -x + 4y$",
            "$k(x, y) = 7x$"
          ],
          "Pour toute application linéaire, l'image du vecteur nul DOIT être le vecteur nul ($f(0_E) = 0_F$).",
          "Calcule $f(0, 0)$ pour chaque fonction.",
          "Pour que $f$ soit linéaire, il est indispensable que $f(0, 0) = 0$. Or ici, $f(0, 0) = 2(0) - 3(0) + 1 = 1 \\neq 0$. $f$ est une fonction affine mais PAS linéaire."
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
            `Taille $${deg} \\times ${deg}$, inversible`,
            `Taille $${dimPoly} \\times ${dimPoly}$, diagonale`,
            `Taille $${deg} \\times ${dimPoly}$, triangulaire inférieure`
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
            "$\\text{Mat}_{\\mathcal{B}}(g \\circ f) = A \\times B$",
            "$\\text{Mat}_{\\mathcal{B}}(g \\circ f) = A + B$",
            "$\\text{Mat}_{\\mathcal{B}}(g \\circ f) = {}^t A \\times B$"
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
          "Identifier une symétrie par la relation $s^2 = \\text{Id}$ et ses espaces propres",
          "Soit $s \\in \\mathcal{L}(E)$. Quelle relation algébrique caractérise une symétrie vectorielle, et quelle est la décomposition associée de $E$ ?",
          "$s^2 = \\text{Id}_E$ et $E = \\text{Ker}(s - \\text{Id}) \\oplus \\text{Ker}(s + \\text{Id})$",
          [
            "$s^2 = -\\text{Id}_E$ et $E = \\text{Ker}(s) \\oplus \\text{Im}(s)$",
            "$s^2 = s$ et $E = \\text{Ker}(s) \\oplus \\text{Im}(s)$",
            "$s = -s$ et $\\text{Ker}(s) = E$"
          ],
          "Une symétrie est une involution : $s \\circ s = \\text{Id}_E$.",
          "Décompose $x = \\frac{x + s(x)}{2} + \\frac{x - s(x)}{2}$.",
          "Une symétrie vérifie $s^2 = \\text{Id}_E$. Les valeurs propres possibles sont $+1$ et $-1$. Pour tout $x \\in E$, $x = \\frac{x + s(x)}{2} + \\frac{x - s(x)}{2}$ avec le premier terme invariant par $s$ (espace des points fixes $\\text{Ker}(s - \\text{Id})$) et le second inversé par $s$ ($\\text{Ker}(s + \\text{Id})$). La somme est directe."
        );
      } else if (p4Variant === 'equivalence_dim_finie') {
        return this.makeMcq(
          'L1-APP', 4, "Équivalences fondamentales en dimension finie",
          "Maîtriser le théorème reliant injectivité, surjectivité et bijectivité",
          "Soit $E$ un espace vectoriel de dimension FINIE $n$, et $f \\in \\mathcal{L}(E)$ un endomorphisme. Laquelle des équivalences est TOUJOURS vraie ?",
          "$f \\text{ est injectif} \\iff f \\text{ est surjectif} \\iff f \\text{ est bijectif}$",
          [
            "$f \\text{ injectif} \\implies f = \\text{Id}_E$",
            "L'équivalence entre injectivité et surjectivité reste vraie même en dimension infinie",
            "$f \\text{ surjectif} \\implies \\text{Ker}(f) = E$"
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
        sing ? [iso, K(wrongKer), K(norm([a, b])), `$\\text{Ker}(f) = \\text{Vect}(${vec(ker)})$ : $f$ est surjective mais pas injective`]
          : [K(ker), K(norm([a, b])), '$\\text{Ker}(f) = \\{(0, 0)\\}$ : $f$ est injective mais pas surjective'],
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
        [K(ker, "$f$ est injective mais pas surjective"), K(alt, good), '$\\text{Ker}(f) = \\{(0, 0, 0)\\}$ : $f$ est injective', K(alt, "$f$ n'est ni injective ni surjective (rang 1)")],
        'Résous le système de deux équations à trois inconnues.',
        'Par le théorème du rang, $\\text{rg}(f) = 3 - \\dim \\text{Ker}(f)$.',
        `Les deux lignes ne sont pas proportionnelles : le système est de rang 2 et ses solutions forment une droite. On vérifie que $${vec(ker)}$ est solution : $${r1.map((c, i) => [c, ker[i]]).filter(([c, k]) => c && k).map(([c, k]) => `${this.paren(c)} \\times ${this.paren(k)}`).join(' + ') || '0'} = 0$ et $${r2.map((c, i) => [c, ker[i]]).filter(([c, k]) => c && k).map(([c, k]) => `${this.paren(c)} \\times ${this.paren(k)}`).join(' + ') || '0'} = 0$. Donc $\\text{Ker}(f) = \\text{Vect}(${vec(ker)})$, $f$ n'est pas injective, et $\\text{rg}(f) = 3 - 1 = 2 = \\dim \\mathbb{R}^2$ : $f$ est surjective.`
      );
    }
    const inj = this.randInt(0, 2) > 0;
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
    return this.makeMcq(
      'L1-APP', 2, 'Noyau et injectivité : $\\mathbb{R}^2 \\to \\mathbb{R}^3$',
      'Calculer le noyau et comparer le rang à la dimension d\'arrivée',
      `Soit $g : \\mathbb{R}^2 \\to \\mathbb{R}^3$ définie par $${g}$. Que peut-on dire de $\\text{Ker}(g)$ et de $g$ ?`,
      inj ? A1 : A2,
      [inj ? A2 : A1, '$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est bijective', `$\\text{Ker}(g) = \\text{Vect}(${vec(ker)})$ : $g$ est surjective`, `$\\text{Ker}(g) = \\text{Vect}(${vec(norm([nz[0], nz[1]]))})$ : $g$ n'est ni injective ni surjective (rang 1)`],
      'Une application de $\\mathbb{R}^2$ dans $\\mathbb{R}^3$ a un rang au plus 2 : elle n\'est jamais surjective.',
      'Cherche si deux composantes non proportionnelles existent.',
      inj
        ? `Deux composantes ne sont pas proportionnelles, donc $g(x, y) = 0$ impose $x = y = 0$ : $g$ est injective, de rang 2 < 3, donc non surjective.`
        : `Toutes les composantes sont proportionnelles à $${comp(nz, V2)}$ : $g(x, y) = 0 \\iff ${comp(nz, V2)} = 0$, d'où $\\text{Ker}(g) = \\text{Vect}(${vec(ker)})$ et $\\text{rg}(g) = 1$.`
    );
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
        `$\\dim \\text{Ker}(f) = ${m - r === n - r ? n - r + 1 : m - r}$ ; $f$ ${injective ? 'est injective' : "n'est pas injective"} et ${surjective ? 'est surjective' : "n'est pas surjective"}`,
        `$\\dim \\text{Ker}(f) = ${n - r}$ ; $f$ ${injective ? "n'est pas injective" : 'est injective'} et ${surjective ? 'est surjective' : "n'est pas surjective"}`,
        `$\\dim \\text{Ker}(f) = ${n - r}$ ; $f$ ${injective ? 'est injective' : "n'est pas injective"} et ${surjective ? "n'est pas surjective" : 'est surjective'}`,
        `$\\dim \\text{Ker}(f) = ${r}$ ; $f$ est bijective`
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
(window.MathsChapitres = window.MathsChapitres || {})["L1-APP"] = "b74c2e";
