// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js : ne pas modifier.
window.MathsAdvancedGenerators = Object.assign(window.MathsAdvancedGenerators || {}, {
generateL1_LOG(tier) {
    return this._L1tag(this._PSA_more('L1LOG', tier) || this._L1LOG_gen(tier));
  },
_L1LOG_gen(tier) {
    if (Math.random() < 0.3) {
      if (tier === 1) return this._L1LOG_ensembles();
      if (tier === 2) return this._L1LOG_denombre(2);
      if (tier === 3) return this._L1LOG_ordres(3);
      if (tier === 4) return Math.random() < 0.5 ? this._L1LOG_denombre(4) : this._L1LOG_ordres(4);
    }
    if (tier === 2 && Math.random() < 0.3) return this._L1LOG_homog();
    if (tier === 1 && Math.random() < 0.75) return this._L1LOG_neg();
    if (tier === 3 && Math.random() < 0.8) return this._L1LOG_equiv();
    if (tier === 4 && Math.random() < 0.8) return this._L1LOG_images();
    return this._L1LOG_legacy(tier);
  },
_L1LOG_legacy(tier) {
    if (tier === 1) {
      const variants = [
        {
          stmt: "$\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y > 0$",
          ans: "$\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$",
          dists: [
            "$\\forall x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$",
            "$\\exists x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y \\le 0$",
            "$\\exists y \\in \\mathbb{R}, \\forall x \\in \\mathbb{R}, x + y \\le 0$"
          ],
          exp: "La négation échange $\\forall$ et $\\exists$ et inverse l'inégalité stricte en inégalité large."
        },
        {
          stmt: "$\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x \\le y^2$",
          ans: "$\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x > y^2$",
          dists: [
            "$\\exists x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x > y^2$",
            "$\\forall x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x > y^2$",
            "$\\forall y \\in \\mathbb{R}, \\exists x \\in \\mathbb{R}, x \\ge y^2$"
          ],
          exp: "$\\neg(\\exists x, \\forall y, P(x, y)) \\iff \\forall x, \\exists y, \\neg P(x, y)$ avec $\\neg(x \\le y^2) \\iff x > y^2$."
        },
        {
          stmt: "$\\forall \\varepsilon > 0, \\exists \\eta > 0, |x - x_0| < \\eta \\implies |f(x) - f(x_0)| < \\varepsilon$",
          ans: "$\\exists \\varepsilon > 0, \\forall \\eta > 0, |x - x_0| < \\eta \\text{ et } |f(x) - f(x_0)| \\ge \\varepsilon$",
          dists: [
            "$\\exists \\varepsilon > 0, \\exists \\eta > 0, |x - x_0| \\ge \\eta \\implies |f(x) - f(x_0)| \\ge \\varepsilon$",
            "$\\forall \\varepsilon > 0, \\forall \\eta > 0, |x - x_0| < \\eta \\text{ et } |f(x) - f(x_0)| \\ge \\varepsilon$",
            "$\\exists \\varepsilon > 0, \\forall \\eta > 0, |x - x_0| \\ge \\eta \\text{ ou } |f(x) - f(x_0)| < \\varepsilon$"
          ],
          exp: "La négation de $P \\implies Q$ est $P \\text{ et } \\neg Q$."
        },
        {
          stmt: "$\\forall n \\in \\mathbb{N}, \\exists p \\ge n, p \\text{ est premier}$",
          ans: "$\\exists n \\in \\mathbb{N}, \\forall p \\ge n, p \\text{ n'est pas premier}$",
          dists: [
            "$\\exists n \\in \\mathbb{N}, \\exists p \\ge n, p \\text{ n'est pas premier}$",
            "$\\forall n \\in \\mathbb{N}, \\forall p \\ge n, p \\text{ n'est pas premier}$",
            "$\\exists p \\in \\mathbb{N}, \\forall n \\ge p, p \\text{ est premier}$"
          ],
          exp: "Échange des quantificateurs et négation de la proposition finale."
        },
        {
          stmt: "$\\exists M > 0, \\forall x \\in E, \\|f(x)\\| \\le M \\|x\\|$",
          ans: "$\\forall M > 0, \\exists x \\in E, \\|f(x)\\| > M \\|x\\|$",
          dists: [
            "$\\forall M > 0, \\forall x \\in E, \\|f(x)\\| > M \\|x\\|$",
            "$\\exists M > 0, \\exists x \\in E, \\|f(x)\\| > M \\|x\\|$",
            "$\\forall M \\le 0, \\exists x \\in E, \\|f(x)\\| > M \\|x\\|$"
          ],
          exp: "Négation standard d'une assertion bornée $\\exists M, \\forall x$."
        }
      ];
      const pick = this.randChoice(variants);
      return this.makeMcq(
        'L1-LOG', 1, "Négation d'une assertion quantifiée",
        "Manipuler les quantificateurs universel et existentiel",
        `Quelle est la négation logique exacte de l'assertion : « ${pick.stmt} » ?`,
        pick.ans, pick.dists,
        "La négation inverse les quantificateurs et la condition terminale.",
        "$\\neg(\\forall x, P(x)) \\iff \\exists x, \\neg P(x)$.",
        `La négation est : ${pick.ans}. ${pick.exp}`
      );
    } else if (tier === 2) {
      const problemKind = this.randChoice([
        'inj_false_quad',
        'inj_false_poly',
        'inj_false_abs',
        'inj_true_affine',
        'inj_true_quad_pos',
        'inj_true_exp',
        'inj_true_homo',
        'surj_false_quad',
        'surj_false_exp',
        'surj_false_homo',
        'surj_false_trig',
        'surj_true_affine',
        'surj_true_exp_pos',
        'surj_true_cube',
        'bij_affine',
        'bij_false_quad'
      ]);
      if (problemKind === 'inj_false_quad') {
        const a = this.randChoice([2, 3, 4, 5]);
        const a2 = a * a;
        return this.makeMcq(
          'L1-LOG', 2, "Injectivité d'un polynôme du second degré",
          "Démontrer la non-injectivité à l'aide d'un contre-exemple",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2 - ${a2}$. L'application $f$ est-elle injective ?`,
          `Non, car $f(-${a}) = f(${a}) = 0$ avec $-${a} \\neq ${a}$`,
          [
            `Oui, car $\\forall x \\in \\mathbb{R}, f(x) \\ge -${a2}$`,
            `Non, car la fonction ne s'annule pas sur $\\mathbb{R}$`,
            `Oui, car tout réel admet au moins un antécédent`
          ],
          "Rappel : $f$ est injective si $\\forall x, x' \\in \\mathbb{R}, f(x) = f(x') \\implies x = x'$.",
          `Calcule les images de $${a}$ et de $-${a}$ par $f$.`,
          `Pour prouver qu'une application n'est pas injective, il suffit d'exhiber deux antécédents distincts ayant la même image (contre-exemple). Ici, $f(-${a}) = (-${a})^2 - ${a2} = 0$ et $f(${a}) = ${a}^2 - ${a2} = 0$. Comme $-${a} \\neq ${a}$ et $f(-${a}) = f(${a})$, l'application $f$ n'est pas injective.`
        );
      } else if (problemKind === 'inj_false_poly') {
        const k = this.randChoice([1, 2, 3]);
        const twoK = 2 * k;
        return this.makeMcq(
          'L1-LOG', 2, "Injectivité d'une fonction polynomiale",
          "Rechercher deux antécédents distincts pour une même image",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2 - ${twoK}x$. L'application $f$ est-elle injective ?`,
          `Non, car $f(0) = f(${twoK}) = 0$ avec $0 \\neq ${twoK}$`,
          [
            `Oui, car pour tout $x \\neq x'$, $f(x) \\neq f(x')$`,
            `Oui, car le discriminant $\\Delta > 0$`,
            `Non, car la dérivée ne s'annule jamais`
          ],
          "Résous l'équation $f(x) = 0$ pour chercher plusieurs antécédents de $0$.",
          `Factorise par $x$ : $x(x - ${twoK}) = 0$.`,
          `On a $f(x) = x(x - ${twoK})$. Les réels $0$ et $${twoK}$ sont deux antécédents distincts de $0$ ($f(0) = f(${twoK}) = 0$). Comme $0 \\neq ${twoK}$, l'application n'est pas injective.`
        );
      } else if (problemKind === 'inj_false_abs') {
        const c = this.randChoice([1, 2, 3, 4]);
        const x1 = c - 1;
        const x2 = c + 1;
        return this.makeMcq(
          'L1-LOG', 2, "Injectivité et valeur absolue",
          "Tester l'injectivité d'une fonction avec valeur absolue",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = |x - ${c}|$. L'application $f$ est-elle injective ?`,
          `Non, car $f(${x1}) = f(${x2}) = 1$ avec $${x1} \\neq ${x2}$`,
          [
            `Oui, car une valeur absolue est toujours positive ou nulle`,
            `Oui, car $f(x) = 0 \\implies x = ${c}$`,
            `Non, car $f$ n'est pas dérivable en $x = ${c}$`
          ],
          `Évalue la fonction $f$ pour deux réels situés symétriquement par rapport à ${c}.`,
          `Compare les valeurs de $f(${x1})$ et $f(${x2})$.`,
          `On a $f(${x1}) = |${x1} - ${c}| = |-1| = 1$ et $f(${x2}) = |${x2} - ${c}| = |1| = 1$. Deux éléments distincts (${x1} et ${x2}) ont la même image $1$ : l'application n'est donc pas injective.`
        );
      } else if (problemKind === 'inj_true_affine') {
        const a = this.randChoice([2, 3, 4, 5]);
        const b = this.randChoice([-5, -3, 1, 3, 7]);
        const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        return this.makeMcq(
          'L1-LOG', 2, "Injectivité d'une fonction affine",
          "Appliquer la définition formelle de l'injectivité",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${a}x ${sign}$. L'application $f$ est-elle injective ?`,
          `Oui, car $\\forall x, x' \\in \\mathbb{R}, f(x) = f(x') \\implies ${a}x = ${a}x' \\implies x = x'$`,
          [
            `Non, car $f(0) = ${b}$`,
            `Non, car sa droite représentative coupe les axes de coordonnées`,
            `Oui, car elle ne prend que des valeurs positives`
          ],
          "Pars de l'égalité $f(x) = f(x')$ et résous en isolant $x$ et $x'$.",
          `Simplifie la constante des deux côtés, puis divise par le coefficient directeur $${a} \\neq 0$.`,
          `Soient $x, x' \\in \\mathbb{R}$ tels que $f(x) = f(x')$. Alors $${a}x ${sign} = ${a}x' ${sign} \\iff ${a}x = ${a}x'$. Comme $${a} \\neq 0$, on obtient directement $x = x'$. L'application est donc injective.`
        );
      } else if (problemKind === 'inj_true_quad_pos') {
        const c = this.randChoice([1, 2, 4]);
        return this.makeMcq(
          'L1-LOG', 2, "Injectivité sur un domaine restreint",
          "Vérifier l'injectivité en tenant compte de l'ensemble de départ",
          `Soit l'application $f : [0 ; +\\infty[ \\to \\mathbb{R}$ définie par $f(x) = x^2 + ${c}$. L'application $f$ est-elle injective ?`,
          `Oui, car sur $[0 ; +\\infty[$, $x^2 + ${c} = x'^2 + ${c} \\implies x^2 = x'^2 \\implies x = x'$`,
          [
            `Non, car $f(-1) = f(1)$`,
            `Non, car $f(x) \\ge ${c}$ pour tout $x$`,
            `Non, car la dérivée s'annule en $x = 0$`
          ],
          "Attention à l'ensemble de départ : les antécédents doivent appartenir à $[0 ; +\\infty[$ !",
          "Sur $\\mathbb{R}_+$, deux réels qui ont le même carré sont nécessairement égaux.",
          `Soient $x, x' \\in [0 ; +\\infty[$ tels que $f(x) = f(x')$. Alors $x^2 + ${c} = x'^2 + ${c} \\iff x^2 = x'^2$. Comme $x \\ge 0$ et $x' \\ge 0$, la seule solution est $x = x'$ (la solution négative $-x'$ n'appartient pas au domaine $[0 ; +\\infty[$). L'application est donc injective sur son domaine de définition.`
        );
      } else if (problemKind === 'inj_true_exp') {
        const k = this.randChoice([2, 3]);
        return this.makeMcq(
          'L1-LOG', 2, "Injectivité de la fonction exponentielle",
          "Exploiter la stricte monotonie pour établir l'injectivité",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = e^{${k}x + 1}$. L'application $f$ est-elle injective ?`,
          `Oui, car $e^{${k}x+1} = e^{${k}x'+1} \\implies ${k}x+1 = ${k}x'+1 \\implies x = x'$`,
          [
            `Non, car $e^x > 0$ pour tout réel $x$`,
            `Non, car $f(0) = e \\neq 0$`,
            `Oui, car l'image réciproque de $\\mathbb{R}$ est vide`
          ],
          "Applique la fonction logarithme népérien $\\ln$ de part et d'autre de l'égalité $f(x) = f(x')$.",
          "La fonction exponentielle est strictement croissante sur $\\mathbb{R}$.",
          `Soient $x, x' \\in \\mathbb{R}$ tels que $f(x) = f(x')$. Alors $e^{${k}x+1} = e^{${k}x'+1}$. En appliquant $\\ln$ (strictement croissante sur $\\mathbb{R}_+^*$) : $${k}x+1 = ${k}x'+1 \\iff ${k}x = ${k}x' \\iff x = x'$. L'application est donc injective.`
        );
      } else if (problemKind === 'inj_true_homo') {
        const a = this.randChoice([2, 3, 5]);
        const b = this.randChoice([1, 2, 4]);
        const d = this.randChoice([1, 2, 3]);
        const expr = `f(x) = \\frac{${a}x + ${b}}{x - ${d}}`;
        return this.makeMcq(
          'L1-LOG', 2, "Injectivité d'une fonction rationnelle",
          "Démontrer l'injectivité par produit en croix",
          `Soit l'application $f : \\mathbb{R} \\setminus \\{${d}\\} \\to \\mathbb{R}$ définie par $${expr}$. L'application $f$ est-elle injective ?`,
          `Oui, car $f(x) = f(x') \\implies (${a}x + ${b})(x' - ${d}) = (${a}x' + ${b})(x - ${d}) \\implies x = x'$`,
          [
            `Non, car le dénominateur s'annule en $x = ${d}$`,
            `Non, car $f(0) = ${this.frac(-b, d)}$`,
            `Oui, car la fonction est bornée sur son domaine`
          ],
          "Pars de l'égalité $f(x) = f(x')$ et effectue le produit en croix.",
          "Développe et simplifie les termes de plus haut degré $xx'$.",
          `En posant $f(x) = f(x')$, le produit en croix donne $(${a}x + ${b})(x' - ${d}) = (${a}x' + ${b})(x - ${d})$. En développant : $${a}xx' - ${a*d}x + ${b === 1 ? '' : b}x' - ${b*d} = ${a}xx' - ${a*d}x' + ${b === 1 ? '' : b}x - ${b*d}$. Les termes $${a}xx'$ et $-${b*d}$ s'annulent : $(${a*d + b})x' = (${a*d + b})x$. Comme $${a*d + b} \\neq 0$, on obtient $x = x'$. L'application est donc injective.`
        );
      } else if (problemKind === 'surj_false_quad') {
        const c = this.randChoice([0, 1, 2]);
        const y0 = c - 1;
        const expr = c === 0 ? 'x^2' : `x^2 + ${c}`;
        return this.makeMcq(
          'L1-LOG', 2, "Surjectivité d'un polynôme du second degré",
          "Identifier un élément de l'ensemble d'arrivée sans antécédent",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${expr}$. L'application $f$ est-elle surjective ?`,
          `Non, car le réel $${y0}$ n'admet aucun antécédent par $f$ dans $\\mathbb{R}$`,
          [
            `Oui, car $f(0) = ${c}$`,
            `Oui, car l'ensemble de départ est $\\mathbb{R}$ tout entier`,
            `Non, car la fonction n'est pas continue`
          ],
          "Rappel : $f : E \\to F$ est surjective si $\\forall y \\in F, \\exists x \\in E, y = f(x)$.",
          `Regarde les valeurs possibles de $x^2$ : un carré dans $\\mathbb{R}$ est toujours positif ou nul.`,
          `Pour tout $x \\in \\mathbb{R}$, $x^2 \\ge 0$, donc $f(x) \\ge ${c}$. L'équation $f(x) = ${y0}$ équivaut à $x^2 = ${y0 - c} < 0$, ce qui n'admet aucune solution réelle. Le réel $${y0} \\in \\mathbb{R}$ n'a donc aucun antécédent par $f$. L'application n'est pas surjective.`
        );
      } else if (problemKind === 'surj_false_exp') {
        return this.makeMcq(
          'L1-LOG', 2, "Surjectivité de la fonction exponentielle",
          "Comparer l'image de la fonction à l'ensemble d'arrivée",
          "Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = e^x$. L'application $f$ est-elle surjective ?",
          "Non, car aucun réel négatif ou nul (par exemple $-1$) n'a d'antécédent dans $\\mathbb{R}$",
          [
            "Oui, car pour tout réel $y > 0$, $\\ln(y)$ est un antécédent",
            "Oui, car la fonction exponentielle est strictement croissante",
            "Non, car $f(0) = 1 \\neq 0$"
          ],
          "Vérifie si tous les éléments de l'ensemble d'arrivée $\\mathbb{R}$ peuvent être atteints par $e^x$.",
          "Quel est le signe de $e^x$ pour n'importe quel réel $x$ ?",
          "L'ensemble d'arrivée spécifié est $\\mathbb{R}$. Or pour tout $x \\in \\mathbb{R}$, $e^x > 0$. Les réels $y \\le 0$ (comme $y = -1$) ne possèdent aucun antécédent dans $\\mathbb{R}$ car l'équation $e^x = -1$ n'a pas de solution. L'ensemble image est $f(\\mathbb{R}) = ]0 ; +\\infty[ \\neq \\mathbb{R}$, donc $f$ n'est pas surjective."
        );
      } else if (problemKind === 'surj_false_homo') {
        const a = this.randChoice([2, 3, 4]);
        const b = this.randChoice([1, 3, 5]);
        return this.makeMcq(
          'L1-LOG', 2, "Surjectivité d'une fonction homographique",
          "Trouver la valeur interdite de l'ensemble image",
          `Soit l'application $f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R}$ définie par $f(x) = \\frac{${a}x + ${b}}{x - 1}$. L'application $f$ est-elle surjective ?`,
          `Non, car le réel $${a}$ n'admet aucun antécédent par $f$ dans $\\mathbb{R} \\setminus \\{1\\}$`,
          [
            "Oui, car la fonction est injective",
            "Oui, car le numérateur ne s'annule pas en $1$",
            "Non, car $1$ n'appartient pas à l'ensemble de départ"
          ],
          `Tente de résoudre l'équation $f(x) = ${a}$ pour trouver un antécédent éventuel.`,
          `Que devient l'égalité en multipliant par $(x - 1)$ ?`,
          `Pour tout $x \\neq 1$, $f(x) = ${a} \\iff \\frac{${a}x + ${b}}{x - 1} = ${a} \\iff ${a}x + ${b} = ${a}x - ${a} \\iff ${b} = -${a}$. Comme $${b} \\neq -${a}$, cette équation n'a aucune solution. Ainsi le réel $${a} \\in \\mathbb{R}$ n'admet aucun antécédent par $f$. L'image de $f$ est $\\mathbb{R} \\setminus \\{${a}\\}$, donc $f$ n'est pas surjective de $\\mathbb{R} \\setminus \\{1\\}$ dans $\\mathbb{R}$.`
        );
      } else if (problemKind === 'surj_false_trig') {
        return this.makeMcq(
          'L1-LOG', 2, "Surjectivité d'une fonction trigonométrique",
          "Déterminer si l'ensemble image recouvre le codomaine",
          "Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = \\cos(x)$. L'application $f$ est-elle surjective ?",
          "Non, car tout réel strictement supérieur à $1$ (par exemple $2$) n'a aucun antécédent",
          [
            "Oui, car la fonction cosinus est périodique de période $2\\pi$",
            "Oui, car $\\cos(0) = 1$",
            "Non, car la fonction cosinus est paire"
          ],
          "Quelles sont les bornes de la fonction cosinus sur $\\mathbb{R}$ ?",
          "L'image de $\\mathbb{R}$ par la fonction cosinus est le segment $[-1 ; 1]$.",
          "Pour tout $x \\in \\mathbb{R}$, on a $-1 \\le \\cos(x) \\le 1$. L'ensemble d'arrivée est $\\mathbb{R}$. Un élément tel que $y = 2$ n'a aucun antécédent réel car l'équation $\\cos(x) = 2$ n'admet aucune solution dans $\\mathbb{R}$. L'application n'est donc pas surjective."
        );
      } else if (problemKind === 'surj_true_affine') {
        const a = this.randChoice([2, 3, 4, 5]);
        const b = this.randChoice([-4, -2, 3, 5]);
        const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        const invSign = b >= 0 ? `- ${b}` : `+ ${Math.abs(b)}`;
        return this.makeMcq(
          'L1-LOG', 2, "Surjectivité d'une application affine",
          "Résoudre formellement l'équation $y = f(x)$",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${a}x ${sign}$. L'application $f$ est-elle surjective ?`,
          `Oui, car pour tout $y \\in \\mathbb{R}$, $x = \\frac{y ${invSign}}{${a}} \\in \\mathbb{R}$ est un antécédent de $y$`,
          [
            "Non, car la fonction n'est pas bornée",
            "Oui, mais uniquement pour les réels $y > 0$",
            `Non, car $f(0) = ${b} \\neq 0$`
          ],
          "Soit $y \\in \\mathbb{R}$. Résous l'équation $y = f(x)$ d'inconnue $x$.",
          `Isole $x$ : $${a}x = y ${invSign}$.`,
          `Soit $y \\in \\mathbb{R}$ quelconque. On résout $y = ${a}x ${sign} \\iff ${a}x = y ${invSign} \\iff x = \\frac{y ${invSign}}{${a}}$. Comme $${a} \\neq 0$, ce réel $x$ existe toujours et appartient bien à l'ensemble de départ $\\mathbb{R}$. Tout réel de l'ensemble d'arrivée admet donc au moins un antécédent : $f$ est surjective.`
        );
      } else if (problemKind === 'surj_true_exp_pos') {
        return this.makeMcq(
          'L1-LOG', 2, "Surjectivité sur un codomaine restreint",
          "Calculer un antécédent explicite selon le codomaine",
          "Soit l'application $f : \\mathbb{R} \\to ]0 ; +\\infty[$ définie par $f(x) = e^x$. L'application $f$ est-elle surjective ?",
          "Oui, car tout réel $y \\in ]0 ; +\\infty[$ admet pour antécédent $x = \\ln(y) \\in \\mathbb{R}$",
          [
            "Non, car $-1$ n'a pas d'antécédent",
            "Non, car la fonction exponentielle ne s'annule jamais",
            "Oui, uniquement pour $y \\ge 1$"
          ],
          "Prends garde à l'ensemble d'arrivée : il s'agit ici de $]0 ; +\\infty[$, et non de $\\mathbb{R}$ !",
          "Pour tout $y > 0$, quelle fonction permet de résoudre $e^x = y$ ?",
          "L'ensemble d'arrivée est $]0 ; +\\infty[$. Pour tout $y \\in ]0 ; +\\infty[$, l'équation $e^x = y$ admet pour unique solution $x = \\ln(y)$. Comme la fonction $\\ln$ est définie sur tout $]0 ; +\\infty[$, tout élément de l'ensemble d'arrivée possède un antécédent bien défini dans $\\mathbb{R}$. L'application est donc surjective."
        );
      } else if (problemKind === 'surj_true_cube') {
        const c = this.randChoice([1, 2, 7]);
        return this.makeMcq(
          'L1-LOG', 2, "Surjectivité de la fonction cube",
          "Justifier l'existence d'antécédents sur $\\mathbb{R}$ tout entier",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^3 - ${c}$. L'application $f$ est-elle surjective ?`,
          `Oui, car tout réel $y \\in \\mathbb{R}$ admet pour antécédent $x = \\sqrt[3]{y + ${c}} \\in \\mathbb{R}$`,
          [
            "Non, car un cube ne peut pas être strictement négatif",
            "Non, car la dérivée de $f$ s'annule en $0$",
            `Oui, uniquement pour les réels $y \\ge ${c}$`
          ],
          `Soit $y \\in \\mathbb{R}$. Résous l'équation $y = x^3 - ${c}$ d'inconnue $x$.`,
          "La fonction racine cubique est définie sur $\\mathbb{R}$ tout entier (y compris pour les réels négatifs).",
          `Soit $y \\in \\mathbb{R}$. L'équation $x^3 - ${c} = y$ équivaut à $x^3 = y + ${c}$. Tout réel admet une unique racine cubique dans $\\mathbb{R}$ : $x = \\sqrt[3]{y + ${c}}$. Ce réel $x$ existe toujours dans $\\mathbb{R}$. Tout élément de l'ensemble d'arrivée admet donc au moins un antécédent : $f$ est surjective.`
        );
      } else if (problemKind === 'bij_affine') {
        const a = this.randChoice([2, 3, 5]);
        const b = this.randChoice([-3, 1, 4]);
        const sign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
        const invSign = b >= 0 ? `- ${b}` : `+ ${Math.abs(b)}`;
        return this.makeMcq(
          'L1-LOG', 2, "Bijectivité d'une application",
          "Vérifier conjointement l'injectivité et la surjectivité",
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${a}x ${sign}$. L'application $f$ est-elle bijective ?`,
          "Oui, car elle est à la fois injective et surjective (chaque réel admet un unique antécédent)",
          [
            "Non, car elle est injective mais non surjective",
            "Non, car elle est surjective mais non injective",
            `Non, car $f(0) = ${b} \\neq 0$`
          ],
          "Une application est bijective si et seulement si tout élément du codomaine admet exactement un antécédent.",
          "Vérifie si l'équation $f(x) = y$ possède une unique solution pour tout $y \\in \\mathbb{R}$.",
          `Pour tout $y \\in \\mathbb{R}$, l'équation $${a}x ${sign} = y$ admet pour unique solution $x = \\frac{y ${invSign}}{${a}} \\in \\mathbb{R}$. Comme tout élément de l'ensemble d'arrivée admet un unique antécédent dans l'ensemble de départ, l'application $f$ est bijective.`
        );
      } else {
        return this.makeMcq(
          'L1-LOG', 2, "Bijectivité et contre-exemples",
          "Tester les conditions d'injectivité et de surjectivité",
          "Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2$. L'application $f$ est-elle bijective ?",
          "Non, car elle n'est ni injective (ex: $f(-1) = f(1)$) ni surjective ($-1$ n'a pas d'antécédent)",
          [
            "Oui, car $\\forall x \\in \\mathbb{R}, f(x) \\ge 0$",
            "Elle est injective mais non surjective",
            "Elle est surjective mais non injective"
          ],
          "Vérifie l'injectivité avec $1$ et $-1$, et vérifie la surjectivité avec $-1$.",
          "Pour être bijective, l'application doit satisfaire les deux propriétés simultanément.",
          "D'une part, $f(-1) = 1$ et $f(1) = 1$ avec $-1 \\neq 1$, donc $f$ n'est pas injective. D'autre part, pour $y = -1$, l'équation $x^2 = -1$ n'a aucune solution réelle, donc $f$ n'est pas surjective. Comme elle n'est ni injective ni surjective, elle n'est pas bijective."
        );
      }
    } else if (tier === 3) {
      const n = this.randChoice([3, 4, 5, 6, 7, 8, 9, 11]);
      return this.makeMcq(
        'L1-LOG', 3, "Relation d'équivalence et ensemble quotient",
        "Calculer le cardinal d'un ensemble quotient fini",
        `Sur $\\mathbb{Z}$, la relation $x \\mathcal{R} y \\iff x \\equiv y \\pmod{${n}}$ est une relation d'équivalence. Combien y a-t-il d'éléments dans le quotient $\\mathbb{Z}/${n}\\mathbb{Z}$ ?`,
        `$${n}$`,
        [`$${n - 1}$`, "Une infinité", "$1$"],
        `Le reste de la division euclidienne par ${n} ne prend qu'un nombre fini de valeurs.`,
        `Les classes sont $\\bar{0}, \\bar{1}, \\dots, \\overline{${n-1}}$.`,
        `Tout entier admet un unique reste $r \\in \\{0, 1, \\dots, ${n-1}\\}$ modulo ${n}. Il y a donc exactement ${n} classes d'équivalence disjointes, d'où $|\\mathbb{Z}/${n}\\mathbb{Z}| = ${n}$.`
      );
    } else {
      const variant = this.randChoice([
        {
          q: "Que vaut l'image réciproque de l'intersection : $f^{-1}(A \\cap B)$ ?",
          ans: "$f^{-1}(A) \\cap f^{-1}(B)$",
          dists: ["$f^{-1}(A) \\cup f^{-1}(B)$", "$f^{-1}(A) \\setminus f^{-1}(B)$", "$\\emptyset$"],
          exp: "$x \\in f^{-1}(A \\cap B) \\iff f(x) \\in A \\text{ et } f(x) \\in B \\iff x \\in f^{-1}(A) \\cap f^{-1}(B)$."
        },
        {
          q: "Que vaut l'image réciproque de la réunion : $f^{-1}(A \\cup B)$ ?",
          ans: "$f^{-1}(A) \\cup f^{-1}(B)$",
          dists: ["$f^{-1}(A) \\cap f^{-1}(B)$", "$f(A) \\cup f(B)$", "$A \\cup B$"],
          exp: "$x \\in f^{-1}(A \\cup B) \\iff f(x) \\in A \\text{ ou } f(x) \\in B \\iff x \\in f^{-1}(A) \\cup f^{-1}(B)$."
        },
        {
          q: "Que vaut l'image réciproque du complémentaire : $f^{-1}(F \\setminus B)$ pour $B \\subset F$ ?",
          ans: "$E \\setminus f^{-1}(B)$",
          dists: ["$f^{-1}(F) \\setminus B$", "$E \\cap f(B)$", "$\\emptyset$"],
          exp: "$x \\in f^{-1}(F \\setminus B) \\iff f(x) \\notin B \\iff x \\notin f^{-1}(B) \\iff x \\in E \\setminus f^{-1}(B)$."
        }
      ]);
      return this.makeMcq(
        'L1-LOG', 4, "Image réciproque et opérations ensemblistes",
        "Démontrer des identités ensemblistes formelles",
        `Soit $f : E \\to F$ une application, et $A, B \\subset F$. ${variant.q}`,
        variant.ans, variant.dists,
        "Reviens à la définition formelle de l'image réciproque $x \\in f^{-1}(S) \\iff f(x) \\in S$.",
        "Applique les connecteurs logiques « et » / « ou » sur les appartenances.",
        variant.exp
      );
    }
  },
_L1LOG_ensembles() {
    const fam = this.randChoice(['ops', 'ops', 'morgan', 'card']);
    if (fam === 'card') {
      const i = this.randInt(2, 12);
      const a = i + this.randInt(3, 20);
      const b = i + this.randInt(3, 20);
      const u = a + b - i;
      const C = (v) => `$${v}$`;
      if (this.randInt(0, 1) === 0) {
        return this._L1x(this.makeMcq(
          'L1-LOG', 1, "Cardinal d'une réunion",
          'Utiliser $|A \\cup B| = |A| + |B| - |A \\cap B|$',
          `Soient $A$ et $B$ deux ensembles finis tels que $|A| = ${a}$, $|B| = ${b}$ et $|A \\cap B| = ${i}$. Combien $A \\cup B$ contient-il d'éléments ?`,
          C(u),
          [C(a + b), C(a + b + i), C(a + b - 2 * i), C(Math.max(a, b))],
          'Les éléments de $A \\cap B$ sont comptés deux fois dans $|A| + |B|$.',
          `Calcule $|A| + |B| = ${a + b}$, puis corrige le double comptage.`,
          `$|A \\cup B| = |A| + |B| - |A \\cap B| = ${a} + ${b} - ${i} = ${u}$.`
        ), String(u), 'Saisir le nombre demandé (nombre entier).');
      }
      const N = u + this.randInt(2, 15);
      const r = N - u;
      return this._L1x(this.makeMcq(
        'L1-LOG', 1, "Cardinal du complémentaire d'une réunion",
        'Combiner cardinal d\'une réunion et complémentaire',
        `Soit $E$ un ensemble fini à $${N}$ éléments, et $A$, $B$ deux parties de $E$ telles que $|A| = ${a}$, $|B| = ${b}$ et $|A \\cap B| = ${i}$. Combien le complémentaire de $A \\cup B$ dans $E$ contient-il d'éléments ?`,
        C(r),
        [C(u), C(N - i), C(N - a), C(N - b), C(r + 2 * i)].filter((s) => +s.slice(1, -1) >= 0),
        'Calcule d\'abord $|A \\cup B|$, puis retranche ce cardinal de celui de $E$.',
        `$|A \\cup B| = ${a} + ${b} - ${i}$ ; il reste à le soustraire à $${N}$.`,
        `$|A \\cup B| = ${a} + ${b} - ${i} = ${u}$, donc le complémentaire contient $${N} - ${u} = ${r}$ éléments.`
      ), String(r), 'Saisir le nombre demandé (nombre entier).');
    }
    const n = this.randInt(6, 9);
    const E = Array.from({ length: n }, (_, k) => k + 1);
    const part = () => this.pickDistinct(E, this.randInt(3, n - 2)).sort((x, y) => x - y);
    const A = part();
    let B = part();
    for (let guard = 0; guard < 30 && A.join() === B.join(); guard++) B = part();
    const inter = (X, Y) => X.filter((x) => Y.includes(x));
    const minus = (X, Y) => X.filter((x) => !Y.includes(x));
    const union = (X, Y) => E.filter((x) => X.includes(x) || Y.includes(x));
    const compl = (X) => minus(E, X);
    const tex = (X) => (X.length ? `\\{${X.join(', ')}\\}` : '\\varnothing');
    const S = (X) => `$${tex(X)}$`;
    const setup = `Dans $E = \\{1, 2, \\dots, ${n}\\}$, on considère $A = ${tex(A)}$ et $B = ${tex(B)}$.`;
    const UAB = union(A, B);
    const IAB = inter(A, B);
    const CA = compl(A);
    const CB = compl(B);
    if (fam === 'morgan') {
      const isUnion = this.randInt(0, 1) === 0;
      const target = isUnion ? '\\overline{A \\cup B}' : '\\overline{A \\cap B}';
      const ans = compl(isUnion ? UAB : IAB);
      const wrong = isUnion ? union(CA, CB) : inter(CA, CB);
      return this.makeMcq(
        'L1-LOG', 1, 'Lois de De Morgan sur un exemple',
        'Appliquer les lois de De Morgan',
        `${setup} On note $\\overline{X}$ le complémentaire de $X$ dans $E$. Déterminer $${target}$.`,
        S(ans),
        [wrong, UAB, IAB, CA, CB, E, []].map(S),
        isUnion ? 'Applique la loi de De Morgan : $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$.' : 'Applique la loi de De Morgan : $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$.',
        `On a $\\overline{A} = ${tex(CA)}$ ; détermine $\\overline{B}$ de la même façon.`,
        `$\\overline{A} = ${tex(CA)}$ et $\\overline{B} = ${tex(CB)}$. Par la loi de De Morgan, $${target} = ${isUnion ? '\\overline{A} \\cap \\overline{B}' : '\\overline{A} \\cup \\overline{B}'} = ${tex(ans)}$.`
      );
    }
    const op = this.randChoice([
      { t: 'A \\cup B', v: UAB, d: 'les éléments appartenant à $A$ ou à $B$' },
      { t: 'A \\cap B', v: IAB, d: 'les éléments appartenant à la fois à $A$ et à $B$' },
      { t: 'A \\setminus B', v: minus(A, B), d: 'les éléments de $A$ qui ne sont pas dans $B$' },
      { t: 'B \\setminus A', v: minus(B, A), d: 'les éléments de $B$ qui ne sont pas dans $A$' }
    ]);
    return this.makeMcq(
      'L1-LOG', 1, 'Opérations ensemblistes sur un ensemble fini',
      'Calculer réunion, intersection et différence',
      `${setup} Déterminer $${op.t}$.`,
      S(op.v),
      [UAB, IAB, minus(A, B), minus(B, A), CA, CB, E].map(S),
      `Reviens à la définition de $${op.t}$ avec les connecteurs « et », « ou », « non ».`,
      `Passe en revue les éléments de $E$ : on cherche ${op.d}.`,
      `Par définition, $${op.t}$ est formé par ${op.d}, donc $${op.t} = ${tex(op.v)}$.`
    );
  },
_L1LOG_denombre(tier) {
    const V = (v) => `$${v}$`;
    const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
    const arr = (n, p) => { let r = 1; for (let j = 0; j < p; j++) r *= n - j; return r; };
    const comb = (n, p) => (p < 0 || p > n ? 0 : Math.round(arr(n, p) / fact(p)));
    const prod = (n, p) => Array.from({ length: p }, (_, j) => n - j).join(' \\times ');
    const done = (q, v) => this._L1x(q, String(v), 'Saisir le nombre demandé (nombre entier).');
    if (tier === 2) {
      const fam = this.randChoice(['apps', 'codes', 'inj', 'mots', 'parties_p', 'comite', 'parties']);
      if (fam === 'apps' || fam === 'codes') {
        const n = this.randInt(2, 6);
        const p = this.randInt(2, 4);
        const isApps = fam === 'apps';
        const v = n ** p;
        return done(this.makeMcq(
          'L1-LOG', 2, isApps ? "Nombre d'applications entre ensembles finis" : 'Nombre de listes avec répétitions',
          isApps ? 'Utiliser $|F^E| = |F|^{|E|}$' : 'Reconnaître une liste avec répétitions',
          isApps
            ? `Soient $E$ et $F$ deux ensembles finis avec $|E| = ${p}$ et $|F| = ${n}$. Combien existe-t-il d'applications de $E$ dans $F$ ?`
            : `On forme des codes de $${p}$ symboles, chacun choisi parmi $${n}$ symboles, les répétitions étant autorisées. Combien de codes peut-on former ?`,
          V(v),
          [V(p ** n), V(n * p), V(n + p), V(fact(n)), V(comb(n + p, p))],
          isApps ? 'Pour définir une application, on choisit indépendamment l\'image de chaque élément de $E$.' : 'Chaque position du code est remplie indépendamment des autres.',
          isApps ? `Chacun des $${p}$ éléments de $E$ a $${n}$ images possibles.` : `Chacune des $${p}$ positions admet $${n}$ choix.`,
          `Par le principe multiplicatif, il y a $${n}^{${p}} = ${v}$ ${isApps ? 'applications' : 'codes'}.`
        ), v);
      }
      if (fam === 'inj' || fam === 'mots') {
        const n = this.randInt(4, 8);
        const p = this.randInt(2, Math.min(4, n));
        const v = arr(n, p);
        const isInj = fam === 'inj';
        return done(this.makeMcq(
          'L1-LOG', 2, isInj ? 'Nombre d\'injections entre ensembles finis' : 'Listes sans répétition (arrangements)',
          isInj ? 'Dénombrer les injections de $E$ dans $F$' : 'Reconnaître un arrangement',
          isInj
            ? `Soient $E$ et $F$ deux ensembles finis avec $|E| = ${p}$ et $|F| = ${n}$. Combien existe-t-il d'applications injectives de $E$ dans $F$ ?`
            : `On forme des mots de $${p}$ lettres distinctes à partir d'un alphabet de $${n}$ lettres. Combien de mots peut-on former ?`,
          V(v),
          [V(n ** p), V(comb(n, p)), V(fact(n)), V(fact(p)), V(n * p)],
          isInj ? 'Choisis successivement l\'image de chaque élément de $E$ : les images doivent être distinctes.' : 'L\'ordre des lettres compte et chaque lettre sert au plus une fois.',
          `Le premier choix offre $${n}$ possibilités, le suivant $${n - 1}$, et ainsi de suite.`,
          `Il y a $${prod(n, p)} = ${v}$ ${isInj ? 'injections' : 'mots'}.`
        ), v);
      }
      if (fam === 'parties') {
        const n = this.randInt(3, 10);
        const v = 2 ** n;
        return done(this.makeMcq(
          'L1-LOG', 2, "Nombre de parties d'un ensemble fini",
          'Utiliser $|\\mathcal{P}(E)| = 2^{|E|}$',
          `Combien un ensemble à $${n}$ éléments possède-t-il de parties (y compris l'ensemble vide et l'ensemble entier) ?`,
          V(v),
          [V(n * n), V(2 * n), V(fact(n)), V(2 ** (n - 1)), V(v - 1)],
          'Pour former une partie, on décide pour chaque élément s\'il y appartient ou non.',
          `Chacun des $${n}$ éléments offre $2$ possibilités.`,
          `Il y a $2^{${n}} = ${v}$ parties.`
        ), v);
      }
      const n = this.randInt(5, 12);
      const p = this.randInt(2, Math.min(4, n - 2));
      const v = comb(n, p);
      const isSet = fam === 'parties_p';
      return done(this.makeMcq(
        'L1-LOG', 2, isSet ? 'Nombre de parties à p éléments' : 'Choix d\'un comité (combinaisons)',
        isSet ? 'Calculer un coefficient binomial' : 'Reconnaître une combinaison',
        isSet
          ? `Combien un ensemble à $${n}$ éléments possède-t-il de parties à $${p}$ éléments ?`
          : `Dans un groupe de $${n}$ personnes, on forme un comité de $${p}$ membres, sans fonction particulière. Combien de comités différents peut-on former ?`,
        V(v),
        [V(arr(n, p)), V(n ** p), V(comb(n, p - 1)), V(fact(p))],
        isSet ? 'Les éléments d\'une partie ne sont pas ordonnés : on compte des combinaisons $\\binom{n}{p}$.' : 'Dans un comité sans fonction, l\'ordre des membres ne compte pas : on compte des combinaisons $\\binom{n}{p}$.',
        `Il s'agit de $\\binom{${n}}{${p}} = \\dfrac{${prod(n, p)}}{${p}!}$.`,
        `$\\binom{${n}}{${p}} = \\dfrac{${prod(n, p)}}{${p}!} = \\dfrac{${arr(n, p)}}{${fact(p)}} = ${v}$.`
      ), v);
    }
    const fam = this.randChoice(['contient', 'evite', 'deux', 'surj2', 'pair', 'binome']);
    if (fam === 'contient' || fam === 'evite') {
      const n = this.randInt(6, 12);
      const p = this.randInt(3, 5);
      const x = this.randInt(1, n);
      const con = fam === 'contient';
      const v = con ? comb(n - 1, p - 1) : comb(n - 1, p);
      return done(this.makeMcq(
        'L1-LOG', 4, con ? 'Parties contenant un élément donné' : 'Parties évitant un élément donné',
        'Se ramener à un dénombrement de parties par bijection',
        `Combien l'ensemble $\\{1, 2, \\dots, ${n}\\}$ possède-t-il de parties à $${p}$ éléments ${con ? 'contenant' : 'ne contenant pas'} l'élément $${x}$ ?`,
        V(v),
        [V(comb(n, p)), V(con ? comb(n - 1, p) : comb(n - 1, p - 1)), V(comb(n, p - 1)), V(p * v)],
        con ? `Une telle partie est déterminée par ses éléments autres que $${x}$.` : `Une telle partie est une partie de l'ensemble privé de $${x}$.`,
        con ? `Il reste $${p - 1}$ éléments à choisir parmi les $${n - 1}$ autres.` : `Il faut choisir $${p}$ éléments parmi les $${n - 1}$ éléments restants.`,
        con
          ? `La partie est déterminée par ses $${p - 1}$ autres éléments, choisis parmi $${n - 1}$ : il y en a $\\binom{${n - 1}}{${p - 1}} = ${v}$.`
          : `On choisit $${p}$ éléments parmi les $${n - 1}$ éléments autres que $${x}$ : il y en a $\\binom{${n - 1}}{${p}} = ${v}$.`
      ), v);
    }
    if (fam === 'deux') {
      const n = this.randInt(7, 12);
      const p = this.randInt(4, 5);
      const v = comb(n - 2, p - 2);
      return done(this.makeMcq(
        'L1-LOG', 4, 'Parties contenant deux éléments donnés',
        'Se ramener à un dénombrement de parties par bijection',
        `Combien l'ensemble $\\{1, 2, \\dots, ${n}\\}$ possède-t-il de parties à $${p}$ éléments contenant à la fois $1$ et $2$ ?`,
        V(v),
        [V(comb(n, p)), V(comb(n - 2, p)), V(comb(n - 1, p - 1)), V(comb(n - 2, p - 1))],
        'Une telle partie est déterminée par ses éléments autres que $1$ et $2$.',
        `Il reste $${p - 2}$ éléments à choisir parmi les $${n - 2}$ autres.`,
        `La partie est déterminée par ses $${p - 2}$ autres éléments, choisis parmi $${n - 2}$ : il y en a $\\binom{${n - 2}}{${p - 2}} = ${v}$.`
      ), v);
    }
    if (fam === 'surj2') {
      const n = this.randInt(3, 10);
      const v = 2 ** n - 2;
      return done(this.makeMcq(
        'L1-LOG', 4, 'Surjections sur un ensemble à deux éléments',
        'Compter les applications non surjectives et les retirer',
        `Soit $E$ un ensemble à $${n}$ éléments. Combien existe-t-il d'applications surjectives de $E$ dans $\\{0, 1\\}$ ?`,
        V(v),
        [V(2 ** n), V(2 ** n - 1), V(n * n), V(2 ** (n - 1)), V(2 * n)],
        'Compte toutes les applications de $E$ dans $\\{0, 1\\}$, puis retire celles qui ne sont pas surjectives.',
        'Une application non surjective vers $\\{0, 1\\}$ est constante.',
        `Il y a $2^{${n}} = ${2 ** n}$ applications, dont $2$ constantes (les seules non surjectives). Il reste $${2 ** n} - 2 = ${v}$ surjections.`
      ), v);
    }
    if (fam === 'pair') {
      const n = this.randInt(3, 10);
      const v = 2 ** (n - 1);
      return done(this.makeMcq(
        'L1-LOG', 4, 'Parties de cardinal pair',
        'Exploiter une bijection ou la formule du binôme',
        `Combien un ensemble $E$ à $${n}$ éléments possède-t-il de parties de cardinal pair ?`,
        V(v),
        [V(2 ** n), V(2 ** n - 1), V(comb(n, Math.floor(n / 2))), V(2 * n), V(2 ** (n - 2))],
        'Utilise la formule du binôme pour $(1 + 1)^n$ et $(1 - 1)^n$.',
        'Les nombres de parties de cardinal pair et de cardinal impair ont une somme et une différence faciles à déterminer.',
        `$\\sum_k \\binom{${n}}{k} = 2^{${n}}$ et $\\sum_k (-1)^k \\binom{${n}}{k} = (1 - 1)^{${n}} = 0$ : les parties de cardinal pair et impair sont aussi nombreuses, soit $2^{${n - 1}} = ${v}$ de chaque.`
      ), v);
    }
    const a = this.randInt(2, 3);
    const n = this.randInt(3, 6);
    const v = (1 + a) ** n;
    return done(this.makeMcq(
      'L1-LOG', 4, 'Somme binomiale',
      'Reconnaître une formule du binôme de Newton',
      `Calculer $\\displaystyle \\sum_{k=0}^{${n}} \\binom{${n}}{k} ${a}^k$.`,
      V(v),
      [V(a ** n), V((1 + a) ** (n - 1)), V(a ** (n + 1)), V(2 ** n * a)],
      'Reconnais le développement de $(x + y)^n$ pour des valeurs bien choisies de $x$ et $y$.',
      `La somme s'écrit $\\sum_k \\binom{${n}}{k} ${a}^k \\, 1^{${n}-k}$.`,
      `Par la formule du binôme, la somme vaut $(${a} + 1)^{${n}} = ${1 + a}^{${n}} = ${v}$.`
    ), v);
  },
_L1LOG_ordres(tier) {
    const V = (v) => `$${v}$`;
    const lcm = (a, b) => (a * b) / this.gcd(a, b);
    const tex = (X) => `\\{${X.join(', ')}\\}`;
    if (tier === 3) {
      const fam = this.randChoice(['maj', 'pge', 'pge', 'isorder']);
      if (fam === 'maj') {
        let A; let L;
        do {
          A = this.pickDistinct([2, 3, 4, 5, 6, 8, 9, 10, 12], 3).sort((x, y) => x - y);
          L = A.reduce(lcm, 1);
        } while (L > 120);
        const k = this.randInt(1, 2);
        const ans = L * k;
        const sum = A[0] + A[1] + A[2];
        const bad = [sum, A[2], A[2] * 2, L + 1, L + 2, 2 * L + 1, 3 * L + 1, A[0] * A[1], A[1] * A[2]].filter((d) => d % L !== 0);
        const q = this.makeMcq(
          'L1-LOG', 3, 'Majorant pour la divisibilité',
          'Traduire la notion de majorant dans un ordre partiel',
          `On munit $\\mathbb{N}^{\\ast}$ de la relation d'ordre « divise ». Lequel des entiers suivants est un majorant de la partie $${tex(A)}$ ?`,
          V(ans),
          bad.map(V),
          'Pour cet ordre, $M$ est un majorant de $A$ si tout élément de $A$ divise $M$.',
          `Cherche un multiple commun de $${A[0]}$, $${A[1]}$ et $${A[2]}$.`,
          `Un majorant est un multiple commun de $${A[0]}$, $${A[1]}$ et $${A[2]}$, c'est-à-dire un multiple de leur ppcm $${L}$. Parmi les propositions, seul $${ans}$ convient.`
        );
        q.keepMcq = true;
        return q;
      }
      if (fam === 'pge') {
        const N = this.randChoice([12, 18, 20, 24, 30, 36, 40, 48, 60]);
        const divs = [];
        for (let d = 2; d < N; d++) if (N % d === 0) divs.push(d);
        const withN = this.randInt(0, 1) === 1;
        const A = this.pickDistinct(divs, withN ? 3 : 4);
        if (withN) A.push(N);
        A.sort((x, y) => x - y);
        const M = A[A.length - 1];
        const isG = A.every((a) => M % a === 0);
        const NONE = '$A$ n\'a pas de plus grand élément';
        const PG = (a) => `Le plus grand élément est $${a}$`;
        const q = this.makeMcq(
          'L1-LOG', 3, 'Plus grand élément pour la divisibilité',
          'Distinguer plus grand élément et plus grand entier',
          `On munit $\\mathbb{N}^{\\ast}$ de la relation d'ordre « divise ». Quel est le plus grand élément de la partie $A = ${tex(A)}$ ?`,
          isG ? PG(M) : NONE,
          isG ? [...A.filter((a) => a !== M).map(PG), NONE] : A.map(PG),
          'Pour cet ordre, le plus grand élément de $A$ est un élément de $A$ multiple de tous les autres.',
          'Repère le plus grand entier de $A$ au sens usuel : c\'est le seul candidat possible. Tout élément de $A$ le divise-t-il ?',
          isG
            ? `Tout élément de $A$ divise $${M}$ : le plus grand élément de $A$ pour la divisibilité est $${M}$.`
            : `Un plus grand élément serait un multiple de tous les éléments de $A$, donc forcément $${M}$. Or $${A.find((a) => M % a !== 0)}$ ne divise pas $${M}$ : $A$ n'a pas de plus grand élément pour la divisibilité.`
        );
        q.keepMcq = true;
        return q;
      }
      const mod = this.randInt(2, 7);
      const good = this.randChoice([
        { t: '$x \\le y$ sur $\\mathbb{R}$', w: 'l\'ordre usuel sur $\\mathbb{R}$ est réflexif, antisymétrique et transitif' },
        { t: '$x \\mid y$ sur $\\mathbb{N}^{\\ast}$', w: 'la divisibilité sur $\\mathbb{N}^{\\ast}$ est réflexive, antisymétrique et transitive' },
        { t: '$A \\subset B$ sur $\\mathcal{P}(E)$', w: 'l\'inclusion est réflexive, antisymétrique et transitive' }
      ]);
      const bads = this.pickDistinct([
        { t: '$x < y$ sur $\\mathbb{R}$', w: '$x < y$ n\'est pas réflexive' },
        { t: '$x \\mid y$ sur $\\mathbb{Z}$', w: 'la divisibilité sur $\\mathbb{Z}$ n\'est pas antisymétrique ($1 \\mid -1$ et $-1 \\mid 1$)' },
        { t: `$x \\equiv y \\pmod{${mod}}$ sur $\\mathbb{Z}$`, w: `la congruence modulo $${mod}$ n\'est pas antisymétrique (c\'est une relation d\'équivalence)` },
        { t: '$|x| \\le |y|$ sur $\\mathbb{R}$', w: '$|x| \\le |y|$ n\'est pas antisymétrique ($|1| \\le |-1|$ et $|-1| \\le |1|$)' },
        { t: '$x + y$ pair sur $\\mathbb{Z}$', w: 'la relation « $x + y$ pair » n\'est pas antisymétrique ($1$ et $3$ sont en relation dans les deux sens)' }
      ], 3);
      const q = this.makeMcq(
        'L1-LOG', 3, "Reconnaître une relation d'ordre",
        'Vérifier réflexivité, antisymétrie et transitivité',
        "Laquelle de ces relations est une relation d'ordre ?",
        good.t,
        bads.map((d) => d.t),
        "Une relation d'ordre est réflexive, antisymétrique et transitive.",
        'Pour éliminer une proposition, cherche un cas où $x \\mathcal{R} y$ et $y \\mathcal{R} x$ avec $x \\neq y$, ou un cas où $x \\mathcal{R} x$ est faux.',
        `${good.w.charAt(0).toUpperCase()}${good.w.slice(1)} : c'est une relation d'ordre. En revanche, ${bads.map((d) => d.w).join(' ; ')}.`
      );
      q.keepMcq = true;
      return q;
    }
    const fam = this.randChoice(['sup_div', 'sup_div', 'sup_incl']);
    if (fam === 'sup_div') {
      const isSup = this.randInt(0, 1) === 0;
      const a = isSup ? this.randInt(2, 20) : this.randChoice([6, 8, 9, 10, 12, 14, 15, 16, 18, 20]);
      const invalid = (u, w) => u === w || u % w === 0 || w % u === 0 || (!isSup && this.gcd(u, w) === 1);
      let b = this.randInt(2, 20);
      for (let guard = 0; guard < 200 && invalid(a, b); guard++) b = this.randInt(2, 20);
      if (invalid(a, b)) b = a % 2 === 0 ? a + 2 : a + 6;
      const g = this.gcd(a, b);
      const L = lcm(a, b);
      const v = isSup ? L : g;
      return this._L1x(this.makeMcq(
        'L1-LOG', 4, isSup ? 'Borne supérieure pour la divisibilité' : 'Borne inférieure pour la divisibilité',
        'Déterminer une borne dans un ensemble ordonné',
        `On munit $\\mathbb{N}^{\\ast}$ de la relation d'ordre « divise ». Déterminer la borne ${isSup ? 'supérieure' : 'inférieure'} de la partie $\\{${a}, ${b}\\}$.`,
        V(v),
        [V(isSup ? g : L), V(a * b), V(Math.max(a, b)), V(Math.min(a, b)), V(a + b)],
        isSup ? 'Un majorant de cette partie est un multiple commun des deux entiers.' : 'Un minorant de cette partie est un diviseur commun des deux entiers.',
        isSup ? 'La borne supérieure est le majorant qui divise tous les autres majorants.' : 'La borne inférieure est le minorant que tous les autres minorants divisent.',
        isSup
          ? `Les majorants sont les multiples communs de $${a}$ et $${b}$, c'est-à-dire les multiples de leur ppcm, et le plus petit pour la divisibilité est $\\operatorname{ppcm}(${a}, ${b}) = ${L}$.`
          : `Les minorants sont les diviseurs communs de $${a}$ et $${b}$, c'est-à-dire les diviseurs de leur pgcd, et le plus grand pour la divisibilité est $\\operatorname{pgcd}(${a}, ${b}) = ${g}$.`
      ), String(v), 'Saisir la valeur (nombre entier).');
    }
    const n = this.randInt(5, 8);
    const E = Array.from({ length: n }, (_, k) => k + 1);
    const part = () => this.pickDistinct(E, this.randInt(2, n - 2)).sort((x, y) => x - y);
    let X = part();
    let Y = part();
    for (let guard = 0; guard < 50 && (X.every((x) => Y.includes(x)) || Y.every((y) => X.includes(y))); guard++) {
      X = part();
      Y = part();
    }
    if (X.every((x) => Y.includes(x)) || Y.every((y) => X.includes(y))) {
      X = [1, 2];
      Y = [2, 3];
    }
    const U = E.filter((x) => X.includes(x) || Y.includes(x));
    const I = X.filter((x) => Y.includes(x));
    const S = (Z) => `$${Z.length ? tex(Z) : '\\varnothing'}$`;
    const isSup = this.randInt(0, 1) === 0;
    const ans = isSup ? U : I;
    return this.makeMcq(
      'L1-LOG', 4, isSup ? "Borne supérieure pour l'inclusion" : "Borne inférieure pour l'inclusion",
      "Identifier réunion et intersection comme bornes dans $(\\mathcal{P}(E), \\subset)$",
      `Dans $E = \\{1, \\dots, ${n}\\}$, on munit $\\mathcal{P}(E)$ de l'inclusion. Soient $X = ${S(X).slice(1, -1)}$ et $Y = ${S(Y).slice(1, -1)}$. Déterminer la borne ${isSup ? 'supérieure' : 'inférieure'} de $\\{X, Y\\}$.`,
      S(ans),
      [isSup ? I : U, X, Y, E, []].map(S),
      isSup ? 'Un majorant de $\\{X, Y\\}$ est une partie contenant $X$ et $Y$.' : 'Un minorant de $\\{X, Y\\}$ est une partie contenue dans $X$ et dans $Y$.',
      isSup ? 'Quelle est la plus petite partie contenant à la fois $X$ et $Y$ ?' : 'Quelle est la plus grande partie contenue à la fois dans $X$ et dans $Y$ ?',
      isSup
        ? `Une partie majore $\\{X, Y\\}$ si et seulement si elle contient $X \\cup Y$ : la borne supérieure est $X \\cup Y = ${S(U).slice(1, -1)}$.`
        : `Une partie minore $\\{X, Y\\}$ si et seulement si elle est contenue dans $X \\cap Y$ : la borne inférieure est $X \\cap Y = ${S(I).slice(1, -1)}$.`
    );
  },
_L1LOG_homog() {
    let a; let b; let d;
    do { a = this.randNonZero(-5, 5); b = this.randInt(-6, 6); d = this.randInt(-5, 5); } while (a * d - b === 0);
    const f = `\\dfrac{${this.poly([[a, 'x'], [b, '']])}}{${this.poly([[1, 'x'], [d, '']])}}`;
    const inv = (al, be, de) => `$f^{-1}(y) = \\dfrac{${this.poly([[al, 'y'], [be, '']])}}{${this.poly([[1, 'y'], [de, '']])}}$`;
    const dom = (v) => `\\mathbb{R} \\setminus \\{${v}\\}`;
    return this._L1x(this.makeMcq(
      'L1-LOG', 2, "Bijection réciproque d'une homographie",
      'Démontrer la bijectivité en résolvant $y = f(x)$ et expliciter la réciproque',
      `On admet que $f : ${dom(-d)} \\to ${dom(a)}$, $f(x) = ${f}$, est bijective. Déterminer sa bijection réciproque $f^{-1}$.`,
      inv(-d, b, -a),
      [inv(d, -b, -a), inv(-d, b, a), inv(a, b, d), inv(-d, -b, -a), inv(1, -b, -a)],
      `Pour $y \\neq ${a}$, résous l'équation $y = f(x)$ d'inconnue $x \\neq ${-d}$.`,
      `Multiplie par $${this.poly([[1, 'x'], [d, '']])}$ puis regroupe les termes en $x$ : $x(y ${a < 0 ? '+' : '-'} ${Math.abs(a)}) = \\dots$`,
      `Pour $y \\neq ${a}$ : $${d === 0 ? 'yx' : `y(${this.poly([[1, 'x'], [d, '']])})`} = ${this.poly([[a, 'x'], [b, '']])} \\iff x(${this.poly([[1, 'y'], [-a, '']])}) = ${this.poly([[-d, 'y'], [b, '']])} \\iff x = \\dfrac{${this.poly([[-d, 'y'], [b, '']])}}{${this.poly([[1, 'y'], [-a, '']])}}$. Cette solution est unique et différente de $${-d}$ (sinon on aurait $${a * d - b} = 0$) : tout $y$ de $${dom(a)}$ a exactement un antécédent, donc ${inv(-d, b, -a)}.`
    ), `(${-d};${b};${-a})`, 'Écrire $f^{-1}(y) = \\dfrac{\\alpha y + \\beta}{y + \\delta}$ et saisir (α ; β ; δ), par exemple (2;-1;3).');
  },
_L1LOG_neg() {
    const Q = { A: '\\forall', E: '\\exists' };
    const neg = { '<': '\\ge', '\\le': '>', '>': '\\le', '\\ge': '<' };
    const bad = { '<': '>', '\\le': '\\ge', '>': '<', '\\ge': '\\le' };
    const dom = this.randChoice(['\\mathbb{R}', '\\mathbb{N}', '\\mathbb{Z}']);
    const q1 = this.randChoice(['A', 'E']);
    const q2 = this.randChoice(['A', 'E']);
    const op = this.randChoice(['<', '\\le', '>', '\\ge']);
    const a = this.randNonZero(-4, 4);
    const b = this.randInt(-6, 6);
    const lhs = this.randChoice([
      this.poly([[1, 'x'], [a, 'y']]),
      this.poly([[1, 'x^2'], [a, 'y']]),
      `|${this.poly([[1, 'x'], [-1, 'y']])}|`,
      this.poly([[a, 'xy']])
    ]);
    const sw = (q) => (q === 'A' ? 'E' : 'A');
    const S = (x1, x2, o, inv) => {
      const vars = inv ? [['y', x2], ['x', x1]] : [['x', x1], ['y', x2]];
      return `$${Q[vars[0][1]]} ${vars[0][0]} \\in ${dom}, ${Q[vars[1][1]]} ${vars[1][0]} \\in ${dom}, ${lhs} ${o} ${b}$`;
    };
    const stmt = S(q1, q2, op, false);
    const ans = S(sw(q1), sw(q2), neg[op], false);
    return this.makeMcq(
      'L1-LOG', 1, "Négation d'une assertion quantifiée",
      'Manipuler les quantificateurs universel et existentiel',
      `Quelle est la négation logique exacte de l'assertion : « ${stmt} » ?`,
      ans,
      [S(sw(q1), sw(q2), op, false), S(q1, q2, neg[op], false), S(sw(q1), sw(q2), bad[op], false), ...(q1 !== q2 ? [S(sw(q2), sw(q1), neg[op], true)] : [S(q1, sw(q2), neg[op], false)])],
      'La négation échange $\\forall$ et $\\exists$, sans changer l\'ordre des variables, puis nie la propriété finale.',
      `La négation de « $A ${op} B$ » est « $A ${neg[op]} B$ ».`,
      `On échange chaque quantificateur (dans le même ordre) et on nie l'inégalité : la négation est ${ans}. Attention : la négation d'une inégalité ${op === '<' || op === '>' ? 'stricte est une inégalité large' : 'large est une inégalité stricte'}.`
    );
  },
_L1LOG_equiv() {
    const fam = this.randChoice(['mod_set', 'squares', 'sum', 'rep']);
    if (fam === 'mod_set') {
      const n = this.randInt(2, 6);
      const N = this.randInt(n + 3, 25);
      const k = this.randInt(1, n);
      const size = Math.floor((N - k) / n) + 1;
      const C = (v) => `$${v}$ élément${v > 1 ? 's' : ''}`;
      return this.makeMcq(
        'L1-LOG', 3, "Classe d'équivalence modulo n sur un ensemble fini",
        'Décrire une classe d\'équivalence et la dénombrer',
        `Sur $E = \\{1, 2, \\dots, ${N}\\}$, on définit la relation d'équivalence $x \\mathcal{R} y \\iff x \\equiv y \\pmod{${n}}$. Combien d'éléments contient la classe de $${k}$ ?`,
        C(size),
        [size + 1, size - 1, n, Math.ceil(N / n), size + 2, size + 3, size + 4]
          .filter((v, i, a) => v >= 1 && v !== size && a.indexOf(v) === i).slice(0, 4).map(C),
        `La classe de $${k}$ est $\\{${k}, ${k + n}, ${k + 2 * n}, \\dots\\} \\cap E$.`,
        `Compte les entiers de la forme $${k} + ${n}j \\le ${N}$ avec $j \\ge 0$.`,
        `Les éléments de la classe de $${k}$ sont les $${k} + ${n}j$ avec $0 \\le j \\le ${Math.floor((N - k) / n)}$ (car $${k} + ${n} \\times ${Math.floor((N - k) / n)} = ${k + n * Math.floor((N - k) / n)} \\le ${N}$). Il y en a donc $${size}$.`
      );
    }
    if (fam === 'squares') {
      const m = this.randInt(2, 9);
      const C = (v) => `$${v}$ classes`;
      return this.makeMcq(
        'L1-LOG', 3, "Nombre de classes d'une relation d'équivalence",
        'Identifier les classes de la relation $f(x) = f(y)$',
        `Sur $E = \\{-${m}, \\dots, ${m}\\}$ (entiers), on définit $x \\mathcal{R} y \\iff x^2 = y^2$. Combien y a-t-il de classes d'équivalence ?`,
        C(m + 1),
        [C(2 * m + 1), C(m), C(2 * m), C(m + 2)],
        'La classe de $x$ est $\\{x, -x\\}$.',
        'Le cas $x = 0$ est particulier : sa classe est un singleton.',
        `Les classes sont $\\{0\\}$ et les $${m}$ paires $\\{-k, k\\}$ pour $1 \\le k \\le ${m}$, soit $${m + 1}$ classes (autant que de valeurs prises par $x \\mapsto x^2$).`
      );
    }
    if (fam === 'sum') {
      const a = this.randInt(-5, 5);
      const b = this.randInt(-5, 5);
      const s = a + b;
      let t;
      do { t = this.randNonZero(-4, 4); } while (b - t === 0 || a + t === 0);
      const P = (x, y) => `$(${x}, ${y})$`;
      return this.makeMcq(
        'L1-LOG', 3, "Classe d'équivalence dans le plan",
        'Utiliser la caractérisation $f(x) = f(y)$ d\'une relation d\'équivalence',
        `Sur $\\mathbb{R}^2$, on pose $(x, y) \\mathcal{R} (x', y') \\iff x + y = x' + y'$. Lequel de ces points appartient à la classe de $(${a}, ${b})$ ?`,
        P(a + t, b - t),
        [P(a + t, b + t), P(b + 1, a + 1), P(a - t, b - t), P(-a, -b === b ? b + 1 : -b)].filter((x) => { const m = x.match(/-?\d+/g).map(Number); return m[0] + m[1] !== s; }),
        `La classe de $(${a}, ${b})$ est la droite d'équation $x + y = ${s}$.`,
        'Calcule $x + y$ pour chaque proposition.',
        `$${a + t} ${b - t < 0 ? '-' : '+'} ${Math.abs(b - t)} = ${s}$, la même somme que pour $(${a}, ${b})$ : ce point est dans la classe, qui est la droite $x + y = ${s}$.`
      );
    }
    const n = this.randInt(3, 9);
    const a = this.randInt(-20, 20);
    const k = this.randNonZero(-4, 4);
    const good = a + k * n;
    const I = (v) => `$${v}$`;
    return this.makeMcq(
      'L1-LOG', 3, 'Représentants d\'une classe de congruence',
      'Reconnaître les éléments d\'une même classe modulo $n$',
      `Dans $\\mathbb{Z}$, on considère $x \\mathcal{R} y \\iff ${n} \\mid (x - y)$. Lequel de ces entiers est dans la classe de $${a}$ ?`,
      I(good),
      [I(good + 1), I(good - 1), I(a + k * (n + 1)), I(-a === a ? a + 2 : -a)].filter((x) => ((+x.slice(1, -1) - a) % n + n) % n !== 0),
      'Deux entiers sont équivalents si leur différence est un multiple de ' + n + '.',
      `Calcule $x - (${a})$ pour chaque proposition.`,
      `$${a === 0 ? '' : `${good} - ${this.paren(a)} = `}${k * n} = ${k} \\times ${n}$ est divisible par $${n}$ : $${good}$ est dans la classe de $${a}$.`
    );
  },
_L1LOG_images() {
    const fam = this.randChoice(['direct', 'direct', 'recip', 'recip2']);
    const I = (s) => `$${s}$`;
    if (fam === 'direct') {
      let a = this.randInt(-6, 5);
      let b = a + this.randInt(1, 6);
      let ans;
      if (a >= 0) ans = `[${a * a} ; ${b * b}]`;
      else if (b <= 0) ans = `[${b * b} ; ${a * a}]`;
      else ans = `[0 ; ${Math.max(a * a, b * b)}]`;
      const d = [`[${a * a} ; ${b * b}]`, `[${Math.min(a * a, b * b)} ; ${Math.max(a * a, b * b)}]`, `[0 ; ${a * a + b * b}]`, `[${a} ; ${b * b}]`, `[-${Math.max(a * a, b * b)} ; ${Math.max(a * a, b * b)}]`];
      return this.makeMcq(
        'L1-LOG', 4, 'Image directe d\'un intervalle',
        'Déterminer $f(A)$ à l\'aide des variations de $f$',
        `Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Déterminer l'image directe $f([${a} ; ${b}])$.`,
        I(ans), d.map(I),
        '$f(A) = \\{f(x) \\mid x \\in A\\}$ : étudie les variations de $f$ sur $A$.',
        a < 0 && b > 0 ? 'L\'intervalle contient $0$, où $f$ atteint son minimum.' : 'Sur cet intervalle, $f$ est strictement monotone.',
        `$f$ est continue ; ${a < 0 && b > 0 ? `comme $0 \\in [${a} ; ${b}]$, le minimum de $f$ y vaut $0$ et le maximum vaut $\\max(${a * a}, ${b * b})$` : `$f$ est monotone sur $[${a} ; ${b}]$, donc l'image est l'intervalle d'extrémités $f(${a}) = ${a * a}$ et $f(${b}) = ${b * b}$`}. D'où $f([${a} ; ${b}]) = ${ans}$.`
      );
    }
    if (fam === 'recip') {
      const p = this.randInt(1, 4);
      const q = p + this.randInt(1, 4);
      const ans = `[-${q} ; -${p}] \\cup [${p} ; ${q}]`;
      return this.makeMcq(
        'L1-LOG', 4, 'Image réciproque d\'un intervalle',
        'Résoudre $f(x) \\in B$ pour déterminer $f^{-1}(B)$',
        `Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Déterminer $f^{-1}([${p * p} ; ${q * q}])$.`,
        I(ans),
        [I(`[${p} ; ${q}]`), I(`[-${q} ; ${q}]`), I(`[${p * p * p * p} ; ${q ** 4}]`), I(`[-${q} ; -${p}]`)],
        '$f^{-1}(B) = \\{x \\in \\mathbb{R} \\mid f(x) \\in B\\}$.',
        `Résous $${p * p} \\le x^2 \\le ${q * q}$.`,
        `$${p * p} \\le x^2 \\le ${q * q} \\iff ${p} \\le |x| \\le ${q}$, donc $f^{-1}([${p * p} ; ${q * q}]) = ${ans}$.`
      );
    }
    const c = this.randInt(1, 6);
    const d = this.randInt(1, 9);
    const ans = `[-${c} ; ${c}]`;
    return this.makeMcq(
      'L1-LOG', 4, 'Image réciproque et valeurs négatives',
      'Déterminer une image réciproque contenant des valeurs non atteintes',
      `Soit $f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$. Déterminer $f^{-1}([-${d} ; ${c * c}])$.`,
      I(ans),
      [I(`[-${d} ; ${c}]`), I(`[0 ; ${c}]`), I(`[-${c * c} ; ${c * c}]`), '$\\emptyset$'],
      'Les valeurs négatives de $[-' + d + ' ; ' + c * c + ']$ n\'ont aucun antécédent.',
      `Résous $-${d} \\le x^2 \\le ${c * c}$.`,
      `$x^2 \\ge 0 > -${d}$ est toujours vrai, donc la condition se réduit à $x^2 \\le ${c * c} \\iff |x| \\le ${c}$ : $f^{-1}([-${d} ; ${c * c}]) = ${ans}$.`
    );
  },
_L1LOG_psa(tier) {
    return { 1: { p: 0.6, f: [this._PSA_logTable, this._PSA_logRang] }, 3: { p: 0.3, f: [this._PSA_logEquiv, this._PSA_logMajorants] } }[tier] || null;
  },
_PSA_logTable() {
    const T = [
      ['(p \\wedge q) \\vee r', (p, q, r) => (p && q) || r],
      ['(p \\Rightarrow q) \\wedge r', (p, q, r) => (!p || q) && r],
      ['p \\Rightarrow (q \\vee r)', (p, q, r) => !p || q || r],
      ['(p \\vee q) \\Rightarrow r', (p, q, r) => !(p || q) || r],
      ['\\neg p \\wedge (q \\vee r)', (p, q, r) => !p && (q || r)],
      ['(p \\Leftrightarrow q) \\vee r', (p, q, r) => (p === q) || r],
      ['(p \\wedge \\neg q) \\Rightarrow r', (p, q, r) => !(p && !q) || r],
      ['\\neg (p \\vee q) \\vee r', (p, q, r) => !(p || q) || r],
      ['(p \\Rightarrow q) \\Rightarrow r', (p, q, r) => !(!p || q) || r],
      ['(p \\wedge q) \\Leftrightarrow r', (p, q, r) => (p && q) === r],
      ['p \\vee (q \\Rightarrow \\neg r)', (p, q, r) => p || !q || !r],
      ['(p \\vee q) \\wedge (\\neg p \\vee r)', (p, q, r) => (p || q) && (!p || r)],
      ['(p \\Leftrightarrow q) \\wedge \\neg r', (p, q, r) => (p === q) && !r],
      ['(p \\Rightarrow r) \\wedge (q \\Rightarrow r)', (p, q, r) => (!p || r) && (!q || r)]
    ];
    const [tex, f] = this.randChoice(T);
    const vr = Math.random() < 0.5, mot = vr ? 'vraie' : 'fausse';
    let n = 0, n0 = 0;
    for (const p of [false, true]) for (const q of [false, true]) for (const r of [false, true]) if (Boolean(f(p, q, r)) === vr) { n++; if (!p) n0++; }
    const pl = (k) => `$${k}$ valuation${k > 1 ? 's' : ''}`;
    return this.makeExact('L1-LOG', 1, 'Table de vérité : nombre de valuations', 'Dresser une table de vérité',
      `On considère la proposition $P = ${tex}$, où $p$, $q$ et $r$ sont trois propositions.\n**Pour combien des $8$ valuations possibles de $(p, q, r)$ la proposition $P$ est-elle ${mot} ?**`,
      String(n),
      'Dresse la table de vérité : il y a $2^3 = 8$ valuations de $(p, q, r)$ ; calcule les sous-formules colonne par colonne.',
      `Traite d'abord les $4$ valuations où $p$ est faux : $P$ est ${mot} pour $${n0}$ d'entre elles. Il reste à examiner les $4$ valuations où $p$ est vrai.`,
      `En parcourant les $8$ lignes de la table de vérité, $P$ est ${mot} pour ${pl(n0)} avec $p$ faux et ${pl(n - n0)} avec $p$ vrai, soit ${pl(n)} au total.`,
      { instruction: 'Saisir un nombre entier entre 0 et 8.' });
  },
_PSA_logRang() {
    const fmt = (v) => { const s = v.toString(); return s.length <= 4 ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); };
    const fact = (n) => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
    const P = (a, n) => BigInt(a) ** BigInt(n);
    const V = [];
    for (let c = 3; c <= 12; c++) V.push([`2^n > ${c}n`, (n) => P(2, n), (n) => BigInt(c * n), (m) => `2^{${m}}`, (m) => `${c} \\times ${m}`]);
    for (const k of [2, 3]) V.push([`2^n > n^${k}`, (n) => P(2, n), (n) => P(n, k), (m) => `2^{${m}}`, (m) => `${m}^${k}`]);
    for (const k of [3, 4, 5]) V.push([`3^n > n^${k}`, (n) => P(3, n), (n) => P(n, k), (m) => `3^{${m}}`, (m) => `${m}^${k}`]);
    for (const a of [2, 3, 4, 5]) V.push([`n! > ${a}^n`, (n) => fact(n), (n) => P(a, n), (m) => `${m}!`, (m) => `${a}^{${m}}`]);
    const [tex, L, Rr, lt, rt] = this.randChoice(V);
    let last = 0;
    for (let n = 1; n <= 200; n++) if (!(L(n) > Rr(n))) last = n;
    const N = last + 1, m = Math.max(1, Math.floor(N / 2));
    const cmp = (n) => (L(n) > Rr(n) ? '>' : (L(n) === Rr(n) ? '=' : '<'));
    return this.makeExact('L1-LOG', 1, 'Rang à partir duquel une assertion est vraie', 'Quantifier une assertion dépendant d\'un entier',
      `On considère, pour $n \\in \\mathbb{N}^*$, l'assertion $P(n)$ : « $${tex}$ ».\n**Déterminer le plus petit entier $N \\geq 1$ tel que $P(n)$ soit vraie pour tout entier $n \\geq N$.**`,
      String(N),
      'Calcule les deux membres pour les premières valeurs de $n$ : $N$ est le rang qui suit la dernière valeur où $P(n)$ est fausse. Une récurrence montre ensuite que $P(n)$ reste vraie.',
      `Par exemple, pour $n = ${m}$ : $${lt(m)} = ${fmt(L(m))}$ et $${rt(m)} = ${fmt(Rr(m))}$. Continue le calcul pour les valeurs suivantes de $n$.`,
      `Pour $n = ${N - 1}$ : $${lt(N - 1)} = ${fmt(L(N - 1))}$ et $${rt(N - 1)} = ${fmt(Rr(N - 1))}$, donc $P(${N - 1})$ est fausse. Pour $n = ${N}$ : $${lt(N)} = ${fmt(L(N))} ${cmp(N)} ${fmt(Rr(N))} = ${rt(N)}$, donc $P(${N})$ est vraie, et une récurrence montre que $P(n)$ est vraie pour tout $n \\geq ${N}$ (le membre de gauche est multiplié par davantage que celui de droite d'un rang au suivant). Donc $N = ${N}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_PSA_logEquiv() {
    const k = this.randInt(2, 5), N = this.randInt(8, 30);
    const q = Math.floor(N / k), r = N % k;
    const n = r * (q + 1) * (q + 1) + (k - r) * q * q;
    const cl = r === 0 ? `Les $${k}$ classes ont toutes $${q}$ éléments.` : `Il y a $${r}$ classe${r > 1 ? 's' : ''} à $${q + 1}$ éléments et $${k - r}$ classe${k - r > 1 ? 's' : ''} à $${q}$ éléments.`;
    const sum = r === 0 ? `${k} \\times ${q}^2` : `${r} \\times ${q + 1}^2 + ${k - r} \\times ${q}^2`;
    return this.makeExact('L1-LOG', 3, 'Nombre de couples d\'une relation d\'équivalence', 'Dénombrer une relation d\'équivalence par ses classes',
      `Sur $E = \\{1, 2, \\dots, ${N}\\}$, on considère la relation d'équivalence $\\mathcal{R}$ définie par : $x \\,\\mathcal{R}\\, y$ si et seulement si $x \\equiv y \\pmod{${k}}$.\n**Combien de couples $(x, y) \\in E^2$ vérifient $x \\,\\mathcal{R}\\, y$ ?**`,
      String(n),
      'Le graphe d\'une relation d\'équivalence est la réunion des produits $C \\times C$ de ses classes : une classe à $c$ éléments fournit $c^2$ couples.',
      `Les classes sont les ensembles de nombres de même reste modulo $${k}$. ${cl}`,
      `${cl} Le nombre de couples est donc $${sum} = ${n}$.`,
      { instruction: 'Saisir un nombre entier.' });
  },
_PSA_logMajorants() {
    let a, b;
    do { a = this.randInt(2, 15); b = this.randInt(2, 15); } while (a === b || a % b === 0 || b % a === 0);
    const L = this.lcm(a, b);
    const N = this.randInt(Math.max(50, 2 * L), Math.max(200, 4 * L));
    const n = Math.floor(N / L);
    return this.makeExact('L1-LOG', 3, 'Nombre de majorants pour la divisibilité', 'Majorants pour une relation d\'ordre',
      `On ordonne $E = \\{1, 2, \\dots, ${N}\\}$ par la divisibilité : $x \\preceq y$ si et seulement si $x$ divise $y$.\n**Combien d'éléments de $E$ sont des majorants de la partie $\\{${a}, ${b}\\}$ ?**`,
      String(n),
      `Pour la divisibilité, un majorant de $\\{${a}, ${b}\\}$ est un multiple commun de $${a}$ et de $${b}$, c'est-à-dire un multiple de leur PPCM.`,
      `Le PPCM de $${a}$ et $${b}$ vaut $${L}$ ; il reste à compter ses multiples dans $E$.`,
      `Les majorants sont les multiples de $\\operatorname{ppcm}(${a}, ${b}) = ${L}$ compris entre $1$ et $${N}$. Comme $${N} = ${L} \\times ${n}${N === L * n ? '' : ` + ${N - L * n}`}$, il y en a $${n}$.`,
      { instruction: 'Saisir un nombre entier.' });
  }
});
(window.MathsChapitres = window.MathsChapitres || {})["L1-LOG"] = "b74c2e";
