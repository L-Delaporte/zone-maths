// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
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
        const a = this.randInt(1, 6);
        const b = this.randInt(1, 6);
        const c = this.randInt(1, 6);
        const d = this.randNonZero(-6, 6);
        return this.makeMcq(
          'L1-EV1', 1, "Caractérisation d'un SEV : Plan affine ne passant pas par l'origine",
          "Tester l'appartenance du vecteur nul $0_E$",
          `L'ensemble $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${this.poly([[a, 'x'], [-b, 'y'], [c, 'z']])} = ${d}\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^3$ ?`,
          "Non, car le vecteur nul $(0, 0, 0) \\notin F$",
          [
            "Oui, car l'équation est de degré 1",
            "Oui, car c'est un plan de dimension 2",
            "Non, car il contient une infinité de points"
          ],
          "La première condition nécessaire pour qu'une partie soit un sous-espace vectoriel est de contenir le vecteur nul $0_E$.",
          `Teste avec $(0, 0, 0)$ : $${a} \\times 0 - ${b} \\times 0 + ${c} \\times 0 = 0 \\neq ${d}$.`,
          `Pour $x=y=z=0$, le premier membre vaut $0$, alors que le second membre vaut $${d} \\neq 0$. Ainsi, $(0, 0, 0) \\notin F$. La condition nécessaire $0_E \\in F$ n'étant pas satisfaite, $F$ n'est PAS un sous-espace vectoriel.`
        );
      } else if (p1Variant === 'hyperplan_sev') {
        const a = this.randInt(1, 6);
        const b = this.randInt(1, 6);
        const c = this.randInt(1, 6);
        return this.makeMcq(
          'L1-EV1', 1, "Caractérisation d'un SEV : Hyperplan vectoriel",
          "Démontrer qu'une équation linéaire homogène définit un sous-espace vectoriel",
          `L'ensemble $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${this.poly([[a, 'x'], [-b, 'y'], [c, 'z']])} = 0\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^3$ ?`,
          "Oui, car c'est le noyau d'une forme linéaire non nulle (hyperplan vectoriel)",
          [
            "Non, car il ne contient que des vecteurs à composantes entières",
            "Non, car il est de dimension 2 et non 3",
            "Oui, mais uniquement pour des scalaires positifs"
          ],
          "Vérifie les 3 conditions : $0_E \\in F$, stabilité par addition et par multiplication par un scalaire.",
          `Remarque que $F = \\text{Ker}(\\phi)$ où $\\phi(x, y, z) = ${this.poly([[a, 'x'], [-b, 'y'], [c, 'z']])}$ est une forme linéaire.`,
          `1. Pour $(0,0,0)$ : $${a} \\times 0 - ${b} \\times 0 + ${c} \\times 0 = 0$, donc $0_{\\mathbb{R}^3} \\in F$.\n2. Pour tous $u, v \\in F$ et $\\lambda, \\mu \\in \\mathbb{R}$, par linéarité de l'équation, $\\lambda u + \\mu v \\in F$.\n$F$ est le noyau de la forme linéaire non nulle $\\phi : (x,y,z) \\mapsto ${this.poly([[a, 'x'], [-b, 'y'], [c, 'z']])}$. C'est donc un sous-espace vectoriel (hyperplan de dimension 2) de $\\mathbb{R}^3$.`
        );
      } else if (p1Variant === 'cone_quadratique') {
        return this.makeMcq(
          'L1-EV1', 1, "Caractérisation d'un SEV : Condition quadratique",
          "Tester la stabilité par addition sur un cône ou une réunion de droites",
          "L'ensemble $F = \\{(x, y) \\in \\mathbb{R}^2 \\mid x^2 - y^2 = 0\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^2$ ?",
          "Non, car $F$ n'est pas stable par addition (bien qu'il contienne $(0, 0)$)",
          [
            "Oui, car $(0, 0) \\in F$",
            "Oui, car $x^2 - y^2 = (x - y)(x + y)$ est un produit de facteurs linéaires",
            "Non, car $(0, 0) \\notin F$"
          ],
          "Vérifie si la somme de deux éléments de $F$ reste toujours dans $F$.",
          "Prends $u = (1, 1) \\in F$ et $v = (1, -1) \\in F$. Calcule $u + v$.",
          "$F$ est la réunion des deux droites $y = x$ et $y = -x$. On a $(0, 0) \\in F$. Cependant, pour $u = (1, 1) \\in F$ et $v = (1, -1) \\in F$, la somme $u + v = (2, 0)$ ne vérifie pas $2^2 - 0^2 = 0$ ($4 \\neq 0$). $F$ n'est pas stable par addition, ce n'est donc PAS un sous-espace vectoriel."
        );
      } else if (p1Variant === 'quadrant_positif') {
        return this.makeMcq(
          'L1-EV1', 1, "Caractérisation d'un SEV : Inégalités et scalaires négatifs",
          "Tester la stabilité par multiplication par un scalaire réel quelconque",
          "L'ensemble $F = \\{(x, y) \\in \\mathbb{R}^2 \\mid x \\ge 0 \\text{ et } y \\ge 0\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^2$ ?",
          "Non, car $F$ n'est pas stable par multiplication par un scalaire négatif",
          [
            "Oui, car il contient l'origine $(0, 0)$ et est stable par addition",
            "Non, car $(0, 0) \\notin F$",
            "Oui, c'est un sous-espace vectoriel fermé"
          ],
          "Un sous-espace vectoriel sur $\\mathbb{R}$ doit être stable par produit par TOUT scalaire $\\lambda \\in \\mathbb{R}$, positif ou négatif.",
          "Prends $u = (1, 1) \\in F$ et multiplie par $\\lambda = -1$.",
          "Bien que $(0, 0) \\in F$ et que $F$ soit stable par addition, pour $u = (1, 1) \\in F$ et le scalaire $\\lambda = -1 \\in \\mathbb{R}$, le vecteur $(-1) \\cdot u = (-1, -1) \\notin F$. $F$ n'est pas stable par multiplication externe, ce n'est donc PAS un SEV."
        );
      } else if (p1Variant === 'systeme_homogene') {
        return this.makeMcq(
          'L1-EV1', 1, "Caractérisation d'un SEV : Intersection de deux hyperplans",
          "Reconnaître l'ensemble des solutions d'un système linéaire homogène",
          "L'ensemble $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x - 2y = 0 \\text{ et } y + 3z = 0\\}$ est-il un sous-espace vectoriel de $\\mathbb{R}^3$ ?",
          "Oui, car c'est l'intersection de deux sous-espaces vectoriels (droite vectorielle)",
          [
            "Non, car il y a deux équations pour trois inconnues",
            "Non, car une droite n'est jamais un sous-espace vectoriel",
            "Oui, mais uniquement si on ajoute la condition $x + y + z = 0$"
          ],
          "L'intersection de deux sous-espaces vectoriels est TOUJOURS un sous-espace vectoriel.",
          "Chaque équation linéaire sans second membre définit un SEV de dimension 2 (plan vectoriel).",
          "Chaque équation $x - 2y = 0$ et $y + 3z = 0$ définit un plan vectoriel passant par l'origine. L'ensemble des solutions communes est l'intersection de ces deux sous-espaces vectoriels, c'est donc un sous-espace vectoriel (une droite vectorielle de dimension 1 dans $\\mathbb{R}^3$)."
        );
      } else {
        return this.makeMcq(
          'L1-EV1', 1, "Caractérisation d'un SEV : Espace de fonctions dérivables",
          "Vérifier qu'une condition d'annulation de dérivée définit un SEV",
          "Soit $E = \\mathcal{C}^1(\\mathbb{R}, \\mathbb{R})$ l'espace vectoriel des fonctions de classe $\\mathcal{C}^1$. L'ensemble $F = \\{f \\in E \\mid f'(0) = 0\\}$ est-il un sous-espace vectoriel de $E$ ?",
          "Oui, car la fonction nulle vérifie $0'(0) = 0$ et la dérivation est linéaire",
          [
            "Non, car une fonction dérivable n'est pas un vecteur",
            "Non, car il manque la condition $f(0) = 0$",
            "Oui, mais seulement pour les fonctions polynomiales"
          ],
          "Vérifie si la fonction nulle est dans $F$, puis si $(\\lambda f + \\mu g)'(0) = 0$.",
          "La linéarité de l'opération de dérivation garantit la stabilité par combinaison linéaire.",
          "La fonction nulle vérifie bien $0'(0) = 0$. De plus, pour toutes fonctions $f, g \\in F$ et scalaires $\\lambda, \\mu \\in \\mathbb{R}$ : $(\\lambda f + \\mu g)'(0) = \\lambda f'(0) + \\mu g'(0) = \\lambda(0) + \\mu(0) = 0$. Donc $\\lambda f + \\mu g \\in F$. $F$ est le noyau de la forme linéaire $f \\mapsto f'(0)$, c'est donc un SEV de $E$."
        );
      }
    } else if (tier === 2) {
      const p2Variant = this.randChoice(['famille_r3_sans_zero_liee', 'famille_r3_sans_zero_libre', 'famille_4_vecteurs_r3', 'famille_r2_sans_zero', 'rang_matrice_sans_zero']);
      if (p2Variant === 'famille_r3_sans_zero_liee') {
        let uu; let vv; let ww;
        do {
          uu = [0, 1, 2].map(() => this.randNonZero(-3, 4));
          vv = [0, 1, 2].map(() => this.randNonZero(-3, 4));
          ww = uu.map((x, k) => x + vv[k]);
        } while (ww.includes(0) || uu.every((x, k) => x * vv[0] === vv[k] * uu[0]));
        const tripletsLies = [{ u: `(${uu.join(', ')})`, v: `(${vv.join(', ')})`, w: `(${ww.join(', ')})`, rel: 'w = u + v' }];
        const choice = this.randChoice(tripletsLies);
        return this.makeMcq(
          'L1-EV1', 2, "Liberté d'une famille de vecteurs sans composante nulle dans $\\mathbb{R}^3$",
          "Détecter une dépendance linéaire sans composante nulle",
          `Dans $\\mathbb{R}^3$, la famille $\\mathcal{F} = \\{u = ${choice.u}, v = ${choice.v}, w = ${choice.w}\\}$ est-elle libre ou liée ?`,
          `Liée, car $${choice.rel}$ (combinaison linéaire non triviale)`,
          [
            "Libre, car aucun des vecteurs ne contient de coordonnée nulle",
            "Libre, car le déterminant de la famille vaut 1",
            "Génératrice de $\\mathbb{R}^3$ car elle comporte 3 vecteurs"
          ],
          "Vérifie si l'un des vecteurs est somme ou combinaison linéaire des deux autres.",
          `Additionne les composantes de $u$ et $v$ : $${choice.u} + ${choice.v}$.`,
          `On constate directement que pour chaque coordonnée, $u + v = ${choice.w} = w$. Comme $u + v - w = 0_{\\mathbb{R}^3}$ avec des coefficients non tous nuls $(1, 1, -1)$, les vecteurs sont linéairement dépendants : la famille $\\mathcal{F}$ est donc liée (et son déterminant est nul).`
        );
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
          `Dans $\\mathbb{R}^3$, la famille $\\mathcal{F} = \\{u = ${choice.u}, v = ${choice.v}, w = ${choice.w}\\}$ forme-t-elle une base de $\\mathbb{R}^3$ ?`,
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
        const rv = () => `(${[0, 1, 2].map(() => this.randNonZero(-4, 4)).join(', ')})`;
        const u1 = rv();
        const u2 = rv();
        const u3 = rv();
        const u4 = rv();
        return this.makeMcq(
          'L1-EV1', 2, "Théorème du cardinal : Famille de 4 vecteurs dans $\\mathbb{R}^3$",
          "Appliquer le théorème stipulant que toute famille de plus de $n$ vecteurs dans $\\mathbb{R}^n$ est liée",
          `Soit la famille de 4 vecteurs $\\mathcal{F} = \\{${u1}, ${u2}, ${u3}, ${u4}\\}$ dans $\\mathbb{R}^3$. Sans aucun calcul, que peut-on affirmer sur la liberté de $\\mathcal{F}$ ?`,
          "Elle est obligatoirement liée, car $\\text{Card}(\\mathcal{F}) = 4 > \\dim(\\mathbb{R}^3) = 3$",
          [
            "Elle est libre car tous les vecteurs sont non nuls et distincts",
            "Elle peut être libre ou liée selon les coefficients",
            "C'est une base de $\\mathbb{R}^3$"
          ],
          "Compare le nombre de vecteurs dans la famille au cardinal maximal d'une famille libre dans $\\mathbb{R}^3$.",
          "Dans un espace vectoriel de dimension finie $n$, toute famille contenant strictement plus de $n$ vecteurs est liée.",
          "La dimension de $\\mathbb{R}^3$ est 3. Le nombre de vecteurs dans une famille libre ne peut jamais dépasser la dimension de l'espace. Comme $\\text{Card}(\\mathcal{F}) = 4 > 3$, la famille $\\mathcal{F}$ est nécessairement liée."
        );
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
          `Dans $\\mathbb{R}^2$, la famille $\\mathcal{F} = \\{u = ${u}, v = ${v}\\}$ est-elle libre ou liée ?`,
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
            "$\\dim(D) = 2$, engendrée par deux plans",
            "$\\dim(D) = 1$, dirigée par $(1, 1, 1)$",
            "$\\dim(D) = 0$, réduite au singleton $\\{(0, 0, 0)\\}$"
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
      [M(this.frac(e, k)), M(this.frac(-k, e)), M(String(-e)), M('0')],
      'Un sous-espace vectoriel contient toujours le vecteur nul.',
      'Remplace $(x, y, z)$ par $(0, 0, 0)$ dans l\'équation.',
      `Si $F_m$ est un sous-espace, $(0, 0, 0) \\in F_m$, d'où $${rhs} = 0$, soit $m = ${ans}$. Réciproquement, pour cette valeur, $F_m$ est le noyau de la forme linéaire non nulle $(x, y, z) \\mapsto ${lin}$ : c'est bien un sous-espace (un plan vectoriel).`
    ), this._L1in([-e, k]), 'Saisir la valeur de m (fraction acceptée).');
  },
_L1EV1_dim() {
    const fam = this.randChoice(['vect', 'vect', 'syst', 'poly']);
    const D = (v) => `$\\dim = ${v}$`;
    if (fam === 'vect') {
      const target = this.randChoice([1, 2, 2, 3]);
      const rv = () => [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
      let u; let v; let w; let r; let al; let be;
      do {
        u = rv(); v = rv();
        al = this.randNonZero(-2, 2); be = this.randNonZero(-2, 2);
        if (target === 1) { v = u.map((x) => al * x); w = u.map((x) => be * x); }
        else if (target === 2) w = u.map((x, i) => al * x + be * v[i]);
        else w = rv();
        r = this._L1rank([u, v, w]);
      } while (r !== target || u.every((x) => x === 0));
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
      let r1; let r2; let rk;
      do {
        r1 = [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
        const prop = this.randInt(0, 2) === 0;
        const k = this.randNonZero(-2, 2);
        r2 = prop ? r1.map((x) => k * x) : [this.randInt(-3, 3), this.randInt(-3, 3), this.randInt(-3, 3)];
        rk = this._L1rank([r1, r2]);
      } while (r1.every((x) => x === 0) || r2.every((x) => x === 0));
      const eq = (r) => `${this.poly([[r[0], 'x'], [r[1], 'y'], [r[2], 'z']])} = 0`;
      return this.makeMcq(
        'L1-EV1', 3, "Dimension de l'ensemble des solutions d'un système homogène",
        'Utiliser $\\dim \\text{Ker} = n - \\text{rg}$',
        `Quelle est la dimension du sous-espace $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${eq(r1)} \\text{ et } ${eq(r2)}\\}$ ?`,
        D(3 - rk), [0, 1, 2, 3].filter((x) => x !== 3 - rk).map(D),
        '$F$ est le noyau de l\'application linéaire $(x, y, z) \\mapsto (\\ell_1, \\ell_2)$ définie par les deux équations.',
        'Les deux équations sont-elles proportionnelles ?',
        `Le système est de rang $${rk}$ (${rk === 1 ? 'les deux équations sont proportionnelles' : 'les deux équations ne sont pas proportionnelles'}), donc $\\dim F = 3 - ${rk} = ${3 - rk}$ ${rk === 1 ? '(un plan)' : '(une droite)'}.`
      );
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
(window.MathsChapitres = window.MathsChapitres || {})["L1-EV1"] = "b74c2e";
