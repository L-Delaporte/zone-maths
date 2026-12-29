/**
 * DATA_CAPES - Fiches de préparation au CAPES de mathématiques :
 *  - capes-01 à capes-10 : compléments disciplinaires de niveau licence (champ « complement ») ;
 *  - capes-11 à capes-15 : leçons ancrées dans les programmes du collège et du lycée ;
 *  - capes-oral2 et capes-oral2-cas : épreuve d'entretien (oral 2).
 */

(function () {
  'use strict';

  const CAPES_LESSONS = [
    {
      "id": "capes-01",
      "num": "Compl. 01",
      "title": "Équations différentielles linéaires : résolution, structure et modélisation",
      "domain": "Analyse",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Vitesse d'un corps qui refroidit, population qui grandit, ressort qui oscille : dans chaque cas, on connaît un lien entre une grandeur et sa **vitesse de variation**. Ce lien est une équation différentielle.\n\n**Le fil conducteur de la fiche :** les solutions d'une équation linéaire ont toujours la même structure. On trouve d'abord toutes les solutions de l'équation sans second membre, puis **une** solution complète, et on additionne.",
      "prerequis": [
        {
          "id": "L1-INT",
          "pour": "primitives et intégration par parties"
        },
        {
          "id": "L1-APP",
          "pour": "noyau d'une application linéaire, espace des solutions"
        },
        {
          "id": "L2-EDO",
          "pour": "le cours complet : équations et systèmes différentiels"
        },
        {
          "id": "L2-RED1",
          "pour": "diagonaliser une matrice pour résoudre un système"
        },
        {
          "id": "TA6",
          "pour": "ce que voit un élève de terminale"
        }
      ],
      "prerequisites": [
        "Au concours : les équations du premier ordre, à variables séparables, du second ordre à coefficients constants et les systèmes en dimension 2 ou 3 figurent au programme des écrits de la voie bac + 3. Le sujet 2026 demandait de résoudre une équation sur $\\mathbb{R}$ en raccordant des solutions trouvées sur des intervalles.",
        "Situation dans les programmes : en première, l'exponentielle est l'unique fonction dérivable égale à sa dérivée et valant 1 en 0. En terminale spécialité, on résout $y' = ay$, $y' = ay + b$ et $y' = ay + f$, une solution particulière étant fournie, avec des modélisations issues de la physique ou de la biologie.",
        "Deux faits utilisés partout : une fonction continue sur un intervalle y admet des primitives ; une fonction de dérivée nulle **sur un intervalle** est constante.",
        "Exponentielle complexe et racines d'un trinôme à discriminant négatif, pour les équations du second ordre."
      ],
      "plan": [
        {
          "part": "I. Équations linéaires du premier ordre",
          "content": "On cherche les fonctions $y$ dérivables sur un intervalle $I$ telles que\n$$(E) : \\quad y' + a(t)\\,y = b(t),$$\noù $a$ et $b$ sont continues sur $I$. L'**équation homogène associée** est $(E_H) : y' + a(t)\\,y = 0$.\n\n:::theoreme Structure des solutions\nSoit $A$ une primitive de $a$ sur $I$.\n• Les solutions de $(E_H)$ sont les fonctions $t \\mapsto Ce^{-A(t)}$, avec $C \\in \\mathbb{R}$.\n• Les solutions de $(E)$ s'obtiennent en ajoutant à **une** solution de $(E)$ toutes les solutions de $(E_H)$.\n• Pour tout $(t_0, y_0) \\in I \\times \\mathbb{R}$, une seule solution de $(E)$ vérifie $y(t_0) = y_0$. Elle est définie sur tout $I$.\n:::\n\nLa démonstration est celle du théorème clé, plus bas.\n\n:::exemple\n$(E) : y' + 2ty = t$ sur $\\mathbb{R}$. Ici $a(t) = 2t$, donc $A(t) = t^2$.\n\nLa fonction constante $\\frac{1}{2}$ est solution : $0 + 2t \\times \\frac{1}{2} = t$. Les solutions sont donc les fonctions $t \\mapsto \\frac{1}{2} + Ce^{-t^2}$.\n\nAvec $y(0) = 2$ : $\\frac{1}{2} + C = 2$, donc $C = \\frac{3}{2}$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 230\" width=\"420\" height=\"230\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Cinq courbes solutions de l'équation y' + 2ty = t. La droite horizontale d'ordonnée un demi est une solution. Les autres courbes, au-dessus ou au-dessous, s'en rapprochent des deux côtés. Deux courbes ne se coupent jamais.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap01-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"14\" y1=\"146.7\" x2=\"360\" y2=\"146.7\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap01-m)\"/><line x1=\"187\" y1=\"218\" x2=\"187\" y2=\"10\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap01-m)\"/><path d=\"M20.7 117.1 L27.4 117.3 L34.2 117.4 L41 117.7 L47.8 118.1 L54.6 118.7 L61.4 119.5 L68.2 120.7 L75 122.2 L81.8 124.3 L88.6 127 L95.4 130.4 L102.2 134.5 L109 139.5 L115.7 145.3 L122.5 151.8 L129.3 159 L136.1 166.7 L142.9 174.4 L149.7 182.1 L156.5 189.2 L163.3 195.5 L170.1 200.5 L176.9 204.1 L183.7 205.9 L190.5 205.9 L197.3 204 L204.1 200.4 L210.8 195.4 L217.6 189.1 L224.4 181.9 L231.2 174.3 L238 166.5 L244.8 158.9 L251.6 151.7 L258.4 145.2 L265.2 139.4 L272 134.4 L278.8 130.3 L285.6 126.9 L292.4 124.2 L299.1 122.2 L305.9 120.6 L312.7 119.5 L319.5 118.7 L326.3 118.1 L333.1 117.7 L339.9 117.4 L346.7 117.3\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M20.7 117.1 L27.4 117.1 L34.2 117.2 L41 117.3 L47.8 117.5 L54.6 117.8 L61.4 118.2 L68.2 118.8 L75 119.6 L81.8 120.6 L88.6 122 L95.4 123.7 L102.2 125.7 L109 128.2 L115.7 131.1 L122.5 134.4 L129.3 138 L136.1 141.8 L142.9 145.7 L149.7 149.5 L156.5 153.1 L163.3 156.2 L170.1 158.8 L176.9 160.5 L183.7 161.4 L190.5 161.4 L197.3 160.5 L204.1 158.7 L210.8 156.2 L217.6 153 L224.4 149.5 L231.2 145.6 L238 141.7 L244.8 137.9 L251.6 134.3 L258.4 131.1 L265.2 128.2 L272 125.7 L278.8 123.6 L285.6 121.9 L292.4 120.6 L299.1 119.6 L305.9 118.8 L312.7 118.2 L319.5 117.8 L326.3 117.5 L333.1 117.3 L339.9 117.2 L346.7 117.1\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M20.7 116.9 L27.4 116.8 L34.2 116.7 L41 116.6 L47.8 116.4 L54.6 116.1 L61.4 115.7 L68.2 115.1 L75 114.4 L81.8 113.3 L88.6 112 L95.4 110.3 L102.2 108.2 L109 105.7 L115.7 102.8 L122.5 99.5 L129.3 95.9 L136.1 92.1 L142.9 88.2 L149.7 84.4 L156.5 80.8 L163.3 77.7 L170.1 75.2 L176.9 73.4 L183.7 72.5 L190.5 72.5 L197.3 73.4 L204.1 75.2 L210.8 77.8 L217.6 80.9 L224.4 84.5 L231.2 88.3 L238 92.2 L244.8 96 L251.6 99.6 L258.4 102.9 L265.2 105.8 L272 108.2 L278.8 110.3 L285.6 112 L292.4 113.3 L299.1 114.4 L305.9 115.1 L312.7 115.7 L319.5 116.1 L326.3 116.4 L333.1 116.6 L339.9 116.7 L346.7 116.8\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M20.7 116.8 L27.4 116.7 L34.2 116.5 L41 116.2 L47.8 115.8 L54.6 115.3 L61.4 114.4 L68.2 113.3 L75 111.7 L81.8 109.7 L88.6 107 L95.4 103.6 L102.2 99.4 L109 94.4 L115.7 88.7 L122.5 82.1 L129.3 74.9 L136.1 67.3 L142.9 59.5 L149.7 51.9 L156.5 44.7 L163.3 38.5 L170.1 33.4 L176.9 29.9 L183.7 28.1 L190.5 28.1 L197.3 29.9 L204.1 33.5 L210.8 38.6 L217.6 44.9 L224.4 52 L231.2 59.7 L238 67.4 L244.8 75.1 L251.6 82.2 L258.4 88.8 L265.2 94.6 L272 99.5 L278.8 103.7 L285.6 107 L292.4 109.7 L299.1 111.8 L305.9 113.3 L312.7 114.5 L319.5 115.3 L326.3 115.9 L333.1 116.3 L339.9 116.5 L346.7 116.7\" fill=\"none\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M20.7 117 L27.4 117 L34.2 117 L41 117 L47.8 117 L54.6 117 L61.4 117 L68.2 117 L75 117 L81.8 117 L88.6 117 L95.4 117 L102.2 117 L109 117 L115.7 117 L122.5 117 L129.3 117 L136.1 117 L142.9 117 L149.7 117 L156.5 117 L163.3 117 L170.1 117 L176.9 117 L183.7 117 L190.5 117 L197.3 117 L204.1 117 L210.8 117 L217.6 117 L224.4 117 L231.2 117 L238 117 L244.8 117 L251.6 117 L258.4 117 L265.2 117 L272 117 L278.8 117 L285.6 117 L292.4 117 L299.1 117 L305.9 117 L312.7 117 L319.5 117 L326.3 117 L333.1 117 L339.9 117 L346.7 117\" fill=\"none\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"350\" y=\"121.7\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\">C = 0</text><text x=\"228.3\" y=\"40.9\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\">C = 1,5</text><text x=\"236.9\" y=\"191.3\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\">C = −1,5</text><circle cx=\"187\" cy=\"27.8\" r=\"3.5\" fill=\"var(--fig-rouge, #dc2626)\"/><text x=\"167\" y=\"30.8\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\">2</text><text x=\"350\" y=\"167.5\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">t</text></svg>\n\n:::methode Variation de la constante\nQuand aucune solution particulière n'est visible, on la cherche sous la forme $y(t) = C(t)e^{-A(t)}$. En reportant dans $(E)$, il reste $C'(t) = b(t)e^{A(t)}$ : on calcule une primitive.\n:::\n\n:::exemple\n$y' + y = t$. On pose $y = C(t)e^{-t}$. Alors $C'(t) = te^{t}$, donc $C(t) = (t - 1)e^{t}$ convient, et $y_p(t) = t - 1$.\n\nContrôle : $1 + (t - 1) = t$. Les solutions sont $t \\mapsto t - 1 + Ce^{-t}$.\n:::\n\n:::question Pourquoi faut-il préciser que $I$ est un intervalle ?\nLa preuve utilise « dérivée nulle, donc fonction constante », ce qui n'est vrai que sur un intervalle. Sur $\\mathbb{R}^*$, la fonction égale à $1$ pour $t > 0$ et à $-1$ pour $t < 0$ a une dérivée nulle sans être constante.\n:::\n\n### Quand le coefficient de $y'$ s'annule\n\nPour $\\alpha(t)y' + \\beta(t)y = \\gamma(t)$, on divise par $\\alpha(t)$ sur chaque intervalle où $\\alpha$ ne s'annule pas. On étudie ensuite le **raccordement**.\n\n:::exemple Un espace de solutions de dimension 2\n$ty' - 2y = 0$ sur $\\mathbb{R}$. Sur $]0 ; +\\infty[$, on trouve $y = Ct^2$ ; sur $]-\\infty ; 0[$, $y = Dt^2$.\n\nEn $0$, l'équation impose $y(0) = 0$. La fonction ainsi recollée est continue et dérivable en $0$, de dérivée nulle, pour **tous** les réels $C$ et $D$. Les solutions sur $\\mathbb{R}$ forment donc un espace de dimension 2, et non 1.\n:::\n\n:::exemple Modélisation : loi de refroidissement de Newton\nLa température $\\theta$ d'un café vérifie $\\theta' = -k(\\theta - 20)$ dans une pièce à $20$ °C. Donc $\\theta(t) = 20 + Ce^{-kt}$.\n\nLe café est à $80$ °C au départ, puis à $50$ °C après $5$ minutes : $C = 60$ et $e^{-5k} = \\frac{1}{2}$. Après $10$ minutes, $\\theta = 20 + 60 \\times \\frac{1}{4} = 35$ °C.\n:::\n\nLe même modèle décrit la décroissance radioactive et la charge d'un condensateur."
        },
        {
          "part": "II. Équations à variables séparables",
          "content": "Ces équations figurent au programme de la voie bac + 3. En général, elles ne sont **pas** linéaires.\n\n:::definition\nUne équation à variables séparables s'écrit $(S) : y' = f(t)\\,g(y)$, avec $f$ continue sur un intervalle $I$ et $g$ de classe $\\mathcal{C}^1$ sur un intervalle $J$.\n:::\n\n:::methode Résoudre $y' = f(t)\\,g(y)$\n1. **Solutions constantes.** Si $g(c) = 0$, la fonction constante égale à $c$ est solution.\n2. **Les autres ne les rencontrent pas.** D'après le théorème de Cauchy-Lipschitz (admis ici), deux solutions égales en un point coïncident. Une solution non constante ne prend donc jamais une valeur où $g$ s'annule.\n3. **Séparer.** On écrit $\\dfrac{y'(t)}{g(y(t))} = f(t)$, puis $G(y(t)) = F(t) + C$, où $G$ et $F$ sont des primitives de $\\frac{1}{g}$ et de $f$.\n4. **Conclure.** $G$ est strictement monotone : on exprime $y$, puis on détermine l'intervalle maximal, qui dépend de la condition initiale.\n:::\n\n:::exemple\n$y' = 2ty^2$ avec $y(0) = y_0 \\neq 0$. On intègre $\\frac{y'}{y^2} = 2t$ : $\\;-\\frac{1}{y} = t^2 - \\frac{1}{y_0}$, d'où\n$$y(t) = \\frac{y_0}{1 - y_0t^2}.$$\n• Si $y_0 < 0$, le dénominateur ne s'annule pas : la solution est définie sur $\\mathbb{R}$.\n• Si $y_0 > 0$, elle n'est définie que sur $\\left]-\\frac{1}{\\sqrt{y_0}} ; \\frac{1}{\\sqrt{y_0}}\\right[$.\n:::\n\n:::contre-exemple Si $g$ est seulement continue, l'unicité peut tomber\n$y' = 2\\sqrt{|y|}$ avec $y(0) = 0$ a au moins deux solutions : la fonction nulle, et la fonction égale à $t^2$ pour $t \\ge 0$ et à $0$ pour $t \\le 0$. La fonction $y \\mapsto 2\\sqrt{|y|}$ n'est pas dérivable en $0$.\n:::\n\n:::question Pour $y' = 2ty^2$, la formule $y(t) = \\frac{1}{C - t^2}$ donne-t-elle toutes les solutions ?\nNon : il manque la solution nulle. On la perd en divisant par $y^2$. C'est pourquoi on commence par les solutions constantes.\n:::"
        },
        {
          "part": "III. Équations linéaires du second ordre à coefficients constants",
          "content": "On étudie $(E) : ay'' + by' + cy = f(t)$, avec $a, b, c$ réels, $a \\neq 0$ et $f$ continue.\n\n:::idee\nOn cherche des solutions de la forme $e^{rt}$. En reportant, il reste $ar^2 + br + c = 0$ : c'est l'**équation caractéristique**. Un problème d'analyse devient un trinôme.\n:::\n\n:::theoreme Équation homogène\nLes solutions réelles de $ay'' + by' + cy = 0$ forment un plan vectoriel, dont voici une base.\n\n| Discriminant | Racines | Base des solutions |\n|:---|:---|:---|\n| $\\Delta > 0$ | $r_1 \\neq r_2$ réelles | $e^{r_1t}$ et $e^{r_2t}$ |\n| $\\Delta = 0$ | $r$ double | $e^{rt}$ et $te^{rt}$ |\n| $\\Delta < 0$ | $\\alpha \\pm i\\beta$ | $e^{\\alpha t}\\cos(\\beta t)$ et $e^{\\alpha t}\\sin(\\beta t)$ |\n:::\n\n:::demonstration\n1. Soit $r_1$ une racine, éventuellement complexe. On pose $y = z\\,e^{r_1t}$, ce qui est toujours possible car $e^{r_1t} \\neq 0$.\n2. On reporte. Le terme en $z$ disparaît, car $r_1$ est racine. Il reste $az'' + (2ar_1 + b)z' = 0$.\n3. Or $r_1 + r_2 = -\\frac{b}{a}$, donc $z'' = (r_2 - r_1)z'$. C'est une équation du premier ordre en $z'$ : $z' = Ce^{(r_2 - r_1)t}$.\n4. Si $r_1 \\neq r_2$, alors $z = Ke^{(r_2 - r_1)t} + L$ et $y = Ke^{r_2t} + Le^{r_1t}$.\n5. Si $r_1 = r_2$, alors $z' = C$, donc $z = Ct + D$ et $y = (Ct + D)e^{r_1t}$.\n6. Si $\\Delta < 0$, les solutions réelles sont les parties réelles des solutions complexes : on obtient $e^{\\alpha t}\\cos(\\beta t)$ et $e^{\\alpha t}\\sin(\\beta t)$.\n:::\n\n:::propriete Second membre $P(t)e^{mt}$, avec $P$ polynôme\nIl existe une solution particulière $Q(t)e^{mt}$, où $\\deg Q = \\deg P + k$ et où $k$ est la multiplicité de $m$ comme racine caractéristique ($k = 0$ si $m$ n'est pas racine).\n:::\n\n:::exemple\n$y'' - 3y' + 2y = e^t$. Les racines sont $1$ et $2$. Comme $m = 1$ est racine simple, on cherche $y_p = \\lambda te^t$.\n\nOn a $y_p' = \\lambda(1 + t)e^t$ et $y_p'' = \\lambda(2 + t)e^t$, donc $y_p'' - 3y_p' + 2y_p = -\\lambda e^t$ et $\\lambda = -1$.\n\nLes solutions sont $t \\mapsto -te^t + Ke^t + Le^{2t}$.\n:::\n\n**Principe de superposition.** Si le second membre est une somme $f_1 + f_2$, on ajoute une solution particulière pour $f_1$ et une pour $f_2$.\n\n:::exemple Résonance\n$y'' + y = \\cos t$ : $i$ est racine caractéristique. Une solution particulière est $y_p(t) = \\frac{t}{2}\\sin t$, car $y_p'' = \\cos t - \\frac{t}{2}\\sin t$. Elle n'est pas bornée.\n:::\n\n:::question Combien de conditions faut-il pour déterminer une solution ?\nDeux : par exemple $y(t_0)$ et $y'(t_0)$. L'application $y \\mapsto (y(t_0), y'(t_0))$ est un isomorphisme de l'espace des solutions homogènes sur $\\mathbb{R}^2$. Avec $y(0)$ et $y(\\pi)$, en revanche, l'unicité peut échouer : $y'' + y = 0$, $y(0) = y(\\pi) = 0$ admet toutes les fonctions $\\lambda\\sin t$.\n:::"
        },
        {
          "part": "IV. Systèmes différentiels linéaires et modélisation",
          "content": "On étudie $Y' = AY$, où $A \\in \\mathcal{M}_n(\\mathbb{R})$ et où $Y$ est une fonction à valeurs dans $\\mathbb{R}^n$.\n\n:::definition Exponentielle de matrice\n$$e^{tA} = \\sum_{k \\ge 0}\\frac{t^kA^k}{k!}.$$\nCette série converge pour toute matrice $A$. La fonction $t \\mapsto e^{tA}$ est dérivable, de dérivée $Ae^{tA}$.\n:::\n\n:::theoreme\nLes solutions de $Y' = AY$ sont les fonctions $t \\mapsto e^{tA}Y_0$, avec $Y_0 \\in \\mathbb{R}^n$. On a alors $Y(0) = Y_0$.\n:::\n\n:::demonstration\n1. La fonction $t \\mapsto e^{tA}Y_0$ est solution, car sa dérivée est $Ae^{tA}Y_0$.\n2. Réciproquement, soit $Y$ une solution et $Z(t) = e^{-tA}Y(t)$. Alors $Z' = -Ae^{-tA}Y + e^{-tA}AY = 0$, car $A$ et $e^{-tA}$ commutent.\n3. Donc $Z$ est constante, égale à $Y(0)$. En multipliant par $e^{tA}$, on obtient $Y(t) = e^{tA}Y(0)$.\n:::\n\n:::methode En pratique, on diagonalise\nSi $A = PDP^{-1}$, on pose $Z = P^{-1}Y$. Le système devient $Z' = DZ$ : des équations indépendantes. Si $A$ n'est que trigonalisable, on résout les équations de la dernière à la première.\n:::\n\n:::exemple\n$x' = 4x - 2y$ et $y' = x + y$. La matrice $\\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix}$ a pour polynôme caractéristique $X^2 - 5X + 6 = (X - 2)(X - 3)$.\n\nVecteurs propres : $(1, 1)$ pour $2$, et $(2, 1)$ pour $3$. Donc\n$$x(t) = \\alpha e^{2t} + 2\\beta e^{3t}, \\qquad y(t) = \\alpha e^{2t} + \\beta e^{3t}.$$\n:::\n\n**Lien avec l'ordre 2.** En posant $Y = (y, y')$, une équation scalaire d'ordre 2 devient un système d'ordre 1.\n\n:::exemple Oscillateur amorti\n$x'' + 2\\lambda x' + \\omega_0^2x = 0$, avec $\\lambda > 0$, décrit un ressort avec frottement ou un circuit RLC. Le discriminant est $4(\\lambda^2 - \\omega_0^2)$.\n\n| Condition | Régime | Comportement |\n|:---|:---|:---|\n| $\\lambda > \\omega_0$ | apériodique | retour lent, sans osciller |\n| $\\lambda = \\omega_0$ | critique | retour le plus rapide |\n| $\\lambda < \\omega_0$ | pseudo-périodique | oscillations amorties |\n:::\n\n:::remarque\nLe modèle proies-prédateurs n'est pas linéaire. Au voisinage d'un équilibre, on l'approche par un système linéaire dont les valeurs propres indiquent la stabilité.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Structure de l'ensemble des solutions d'une équation linéaire du premier ordre",
        "statement": "Soit $I$ un intervalle de $\\mathbb{R}$, $a$ et $b$ des fonctions réelles continues sur $I$, et $A$ une primitive de $a$ sur $I$.\n\n• (i) L'ensemble $\\mathcal{S}_H$ des solutions de $(E_H) : y' + a(t)y = 0$ est la droite vectorielle engendrée par $t \\mapsto e^{-A(t)}$.\n• (ii) L'ensemble $\\mathcal{S}$ des solutions de $(E) : y' + a(t)y = b(t)$ n'est pas vide et, pour toute solution $y_p$, $\\mathcal{S} = y_p + \\mathcal{S}_H$.\n• (iii) Pour tout $(t_0, y_0) \\in I \\times \\mathbb{R}$, il existe une unique solution de $(E)$ telle que $y(t_0) = y_0$.",
        "proof": "1. **Existence de $A$.** La fonction $a$ est continue sur l'intervalle $I$ : elle admet une primitive (théorème fondamental de l'analyse).\n\n2. **Équation homogène.** Soit $y$ dérivable sur $I$ et $z = ye^{A}$. Alors $z' = (y' + ay)e^{A}$. Donc $y \\in \\mathcal{S}_H$ si et seulement si $z' = 0$ sur $I$.\nComme $I$ est un intervalle, cela équivaut à : $z$ est constante, c'est-à-dire $y = Ce^{-A}$. La fonction $e^{-A}$ ne s'annule pas, donc $\\mathcal{S}_H$ est bien une droite vectorielle.\n\n3. **Une solution particulière.** On cherche $y = Ce^{-A}$ avec $C$ dérivable. Alors $y' + ay = C'e^{-A}$. Donc $y$ est solution de $(E)$ si et seulement si $C' = be^{A}$. Cette fonction est continue : $C(t) = \\int_{t_0}^{t}b(s)e^{A(s)}\\,ds$ convient, et $\\mathcal{S} \\neq \\emptyset$.\n\n4. **Structure affine.** Soit $y_p \\in \\mathcal{S}$. Par linéarité, $y$ est solution de $(E)$ si et seulement si $(y - y_p)' + a(y - y_p) = 0$, c'est-à-dire $y - y_p \\in \\mathcal{S}_H$. Donc $\\mathcal{S} = y_p + \\mathcal{S}_H$.\n\n5. **Problème de Cauchy.** Les solutions sont les $y = y_p + Ce^{-A}$. La condition $y(t_0) = y_0$ équivaut à $C = (y_0 - y_p(t_0))e^{A(t_0)}$. Une seule valeur de $C$ convient, donc une seule solution, définie sur tout $I$."
      },
      "developments": [
        "**Équation logistique (niveau L1, variables séparables).** Pour $r, K > 0$ et $0 < y_0 < K$, résoudre $y' = ry\\left(1 - \\frac{y}{K}\\right)$ avec $y(0) = y_0$, en décomposant $\\frac{1}{y(K - y)}$ en éléments simples. On obtient $y(t) = \\frac{K}{1 + \\left(\\frac{K}{y_0} - 1\\right)e^{-rt}}$. La solution est définie sur $\\mathbb{R}$, reste dans $]0 ; K[$ et tend vers $K$ en $+\\infty$ : les solutions constantes $0$ et $K$ encadrent les autres. Lien avec la modélisation d'une population en terminale.",
        "**Oscillateur harmonique amorti (niveau L1, lien avec la physique).** Résoudre $x'' + 2\\lambda x' + \\omega_0^2x = 0$ avec $\\lambda > 0$ selon le signe de $\\lambda^2 - \\omega_0^2$, prouver que toute solution tend vers $0$, puis vérifier que le régime critique $\\lambda = \\omega_0$ rend maximal le taux de décroissance exponentielle.",
        "**Exponentielle d'une matrice $2 \\times 2$ (niveau L2).** Le théorème de Cayley-Hamilton donne $A^2 = (\\mathrm{tr}A)A - (\\det A)I_2$, donc $e^{tA} = \\alpha(t)I_2 + \\beta(t)A$. On détermine $\\alpha$ et $\\beta$ avec les valeurs propres, puis on résout $Y' = AY$.",
        "**Variation des constantes à l'ordre 2 (niveau L2).** On cherche $y = \\lambda(t)y_1 + \\mu(t)y_2$ sous la condition $\\lambda'y_1 + \\mu'y_2 = 0$. Le wronskien $y_1y_2' - y_1'y_2$ ne s'annule pas, donc le système en $(\\lambda', \\mu')$ a une solution. Exemple : $y'' + y = \\frac{1}{\\cos t}$ sur $]-\\frac{\\pi}{2} ; \\frac{\\pi}{2}[$ admet la solution $t \\mapsto \\cos t\\,\\ln(\\cos t) + t\\sin t$.",
        "**Équation $y' = ay + b$ en terminale (niveau lycée).** Pour $a \\neq 0$, la solution constante est $y_\\ast = -\\frac{b}{a}$. On prouve l'unicité en étudiant $t \\mapsto (y(t) - y_\\ast)e^{-at}$, puis on discute la limite en $+\\infty$ selon le signe de $a$. Application : loi de refroidissement de Newton.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** On considère l'équation $(E) : (1 + t^2)y' + 2ty = 1$ sur $\\mathbb{R}$.\n1. Résoudre l'équation homogène associée.\n2. Déterminer toutes les solutions de $(E)$.\n3. Montrer qu'une seule solution $f$ vérifie $f(0) = 0$, puis étudier ses variations.\n4. Que peut-on dire de la limite en $+\\infty$ d'une solution quelconque ?\n\n:::demonstration Résolution\n1. Comme $1 + t^2 \\neq 0$, l'équation homogène s'écrit $y' + \\frac{2t}{1 + t^2}y = 0$. Une primitive de $\\frac{2t}{1 + t^2}$ est $\\ln(1 + t^2)$. Les solutions sont $t \\mapsto \\frac{C}{1 + t^2}$.\n2. Le membre de gauche de $(E)$ est la dérivée de $(1 + t^2)y$. Donc $(E)$ équivaut à $(1 + t^2)y = t + C$, soit $y(t) = \\frac{t + C}{1 + t^2}$.\n3. $f(0) = C = 0$, donc $f(t) = \\frac{t}{1 + t^2}$ et $f'(t) = \\frac{1 - t^2}{(1 + t^2)^2}$. La fonction $f$ décroît sur $]-\\infty ; -1]$, croît sur $[-1 ; 1]$ et décroît sur $[1 ; +\\infty[$. Son maximum est $f(1) = \\frac{1}{2}$ et son minimum $f(-1) = -\\frac{1}{2}$.\n4. $\\frac{t + C}{1 + t^2} \\to 0$ : toutes les solutions tendent vers $0$, quelle que soit la condition initiale.\n:::\n\n**Notion en jeu.** Structure de l'ensemble des solutions d'une équation linéaire du premier ordre : une solution particulière, $\\frac{t}{1 + t^2}$, plus la droite vectorielle des solutions homogènes.\n\n**Notions connexes.** Primitives et théorème fondamental, problème de Cauchy, sous-espace affine de direction un noyau, raccordement, équations à variables séparables.\n\n**Questions probables du jury :**\n\n:::question Le même calcul marche-t-il avec $(1 - t^2)y' - 2ty = 1$ ?\nOn a encore $((1 - t^2)y)' = 1$, donc $(1 - t^2)y = t + C$ sur chaque intervalle où l'on raisonne. Une solution sur $\\mathbb{R}$ devrait vérifier $1 + C = 0$ en $t = 1$ et $-1 + C = 0$ en $t = -1$ : c'est impossible. L'équation n'a aucune solution sur $\\mathbb{R}$, mais elle en a sur chacun des trois intervalles.\n:::\n\n:::question Pourquoi deux solutions distinctes de $(E)$ ne se coupent-elles jamais ?\nSi elles prenaient la même valeur en $t_0$, elles seraient deux solutions du même problème de Cauchy. L'unicité les rendrait égales.\n:::\n\n:::question En quoi l'algèbre linéaire intervient-elle ?\nL'application $\\Phi : y \\mapsto (1 + t^2)y' + 2ty$ est linéaire. Les solutions homogènes forment $\\mathrm{Ker}\\,\\Phi$, et celles de $(E)$ forment un sous-espace affine de direction $\\mathrm{Ker}\\,\\Phi$.\n:::"
      ],
      "juryTips": [
        "Précisez toujours l'intervalle de résolution. Quand le coefficient de $y'$ s'annule, on résout sur chaque intervalle, puis on étudie le raccordement, comme pour $ty' - 2y = 0$.",
        "L'argument « dérivée nulle implique constante » exige un intervalle.",
        "Séparer les variables, c'est diviser par $g(y)$. On traite d'abord les solutions constantes, puis on justifie que $g(y(t))$ ne s'annule pas.",
        "Une solution définie sur tout l'intervalle, c'est propre au cas linéaire. L'équation $y' = y^2$ avec $y(0) = 1$ a pour solution maximale $t \\mapsto \\frac{1}{1 - t}$ sur $]-\\infty ; 1[$ : elle explose en temps fini.",
        "En cas de résonance, $y'' + \\omega^2y = \\cos(\\omega t)$ (avec $\\omega > 0$) n'a pas de solution de la forme $A\\cos(\\omega t) + B\\sin(\\omega t)$. Elle admet $t \\mapsto \\frac{t}{2\\omega}\\sin(\\omega t)$, car $i\\omega$ est racine caractéristique.",
        "Le jury demande de situer la notion. En première, l'unicité de la fonction égale à sa dérivée et valant 1 en 0 se démontre en étudiant le quotient de deux telles fonctions : c'est l'argument de l'étape 2 du théorème clé."
      ],
      "recap": [
        "Solutions de $y' + a(t)y = 0$ sur un intervalle : $t \\mapsto Ce^{-A(t)}$, avec $A' = a$.",
        "Solutions complètes : une solution particulière plus toutes les solutions homogènes.",
        "Variation de la constante : $y = C(t)e^{-A(t)}$ donne $C' = be^{A}$.",
        "Variables séparables : d'abord les solutions constantes, puis $\\frac{y'}{g(y)} = f(t)$, puis l'intervalle maximal.",
        "Ordre 2 à coefficients constants : tout se lit sur $ar^2 + br + c = 0$ et le signe de $\\Delta$.",
        "Second membre $P(t)e^{mt}$ : on augmente le degré de la multiplicité de $m$ comme racine.",
        "Système $Y' = AY$ : $Y(t) = e^{tA}Y(0)$ ; en pratique, on diagonalise $A$."
      ]
    },
    {
      "id": "capes-02",
      "num": "Compl. 02",
      "title": "Réduction des endomorphismes : éléments propres, diagonalisation et trigonalisation",
      "domain": "Algèbre",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Une matrice diagonale est facile à utiliser : ses puissances se calculent coefficient par coefficient, et les équations qu'elle décrit sont indépendantes. Une matrice quelconque mélange tout.\n\n**Le fil conducteur de la fiche :** réduire, c'est chercher une base dans laquelle un endomorphisme a une matrice simple. Diagonale si possible, triangulaire sinon. Les vecteurs propres donnent les bonnes directions, les polynômes donnent les bons critères.",
      "prerequis": [
        {
          "id": "L1-EV1",
          "pour": "bases, dimension, sommes directes"
        },
        {
          "id": "L1-APP",
          "pour": "noyau, image, rang, projecteurs et symétries"
        },
        {
          "id": "L2-DET",
          "pour": "déterminant et polynôme caractéristique"
        },
        {
          "id": "L2-DUA",
          "pour": "formes linéaires, trace et hyperplans"
        },
        {
          "id": "L2-RED1",
          "pour": "le cours détaillé sur la diagonalisation"
        },
        {
          "id": "L2-RED2",
          "pour": "trigonalisation, Cayley-Hamilton et sous-espaces caractéristiques"
        }
      ],
      "prerequisites": [
        "Au concours : éléments propres, diagonalisation, trigonalisation, polynômes d'endomorphismes et théorème de Cayley-Hamilton (admis) sont au programme des écrits de la voie bac + 3. Le jury 2026 a sanctionné les candidats qui calculaient un déterminant alors que la question demandait un rang : relire la consigne avant de choisir sa méthode.",
        "Situation dans les programmes : la réduction n'est pas enseignée au lycée. L'option mathématiques expertes de terminale étudie cependant les matrices, les suites $U_{n+1} = AU_n$, les puissances de matrices et les marches aléatoires sur un graphe. La diagonalisation y est cachée.",
        "Matrice d'un endomorphisme, changement de base, matrices semblables, trace.",
        "Polynômes sur $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$ : racines et multiplicité, théorème de d'Alembert-Gauss, polynômes premiers entre eux et identité de Bézout."
      ],
      "plan": [
        {
          "part": "I. Vecteurs propres et sous-espaces stables",
          "content": "Dans toute la fiche, $E$ est un $\\mathbb{K}$-espace vectoriel de dimension finie $n$ et $u$ un endomorphisme de $E$.\n\n:::definition Éléments propres\nUn scalaire $\\lambda$ est une **valeur propre** de $u$ s'il existe un vecteur $x \\neq 0$ tel que $u(x) = \\lambda x$. Un tel $x$ est un **vecteur propre**.\n\nLe **sous-espace propre** associé est $E_\\lambda = \\ker(u - \\lambda\\,\\mathrm{id})$. Le **spectre** $\\mathrm{Sp}(u)$ est l'ensemble des valeurs propres.\n:::\n\n:::exemple\n$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ vérifie $A\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} = 3\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ et $A\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$. Les valeurs propres sont $3$ et $1$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 250\" width=\"420\" height=\"250\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Action de la matrice de lignes (2, 1) et (1, 2). Le vecteur (1, 1) devient (3, 3) : même direction, trois fois plus long. Le vecteur (1, −1) ne change pas. Le vecteur (1, 0) devient (2, 1) : sa direction change.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap02-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker><marker id=\"cap02-r\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-rouge, #dc2626)\"/></marker><marker id=\"cap02-b\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-bleu, #2563eb)\"/></marker><marker id=\"cap02-v\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-vert, #047857)\"/></marker><marker id=\"cap02-o\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-orange, #b45309)\"/></marker></defs><line x1=\"10\" y1=\"169.6\" x2=\"410\" y2=\"169.6\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap02-m)\"/><line x1=\"50\" y1=\"240\" x2=\"50\" y2=\"10\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap02-m)\"/><line x1=\"16.7\" y1=\"193.1\" x2=\"270\" y2=\"14.7\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1\" stroke-dasharray=\"5 4\"/><line x1=\"23.3\" y1=\"150.8\" x2=\"146.7\" y2=\"237.7\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1\" stroke-dasharray=\"5 4\"/><line x1=\"50\" y1=\"169.6\" x2=\"250\" y2=\"28.8\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\" marker-end=\"url(#cap02-r)\"/><line x1=\"50\" y1=\"169.6\" x2=\"116.7\" y2=\"122.7\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"3\" marker-end=\"url(#cap02-b)\"/><line x1=\"50\" y1=\"169.6\" x2=\"116.7\" y2=\"216.5\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"3\" marker-end=\"url(#cap02-v)\"/><line x1=\"50\" y1=\"169.6\" x2=\"183.3\" y2=\"122.7\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"2.5\" marker-end=\"url(#cap02-o)\"/><line x1=\"50\" y1=\"169.6\" x2=\"116.7\" y2=\"169.6\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"3\" marker-end=\"url(#cap02-b)\"/><text x=\"80\" y=\"115.6\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\">x</text><text x=\"260\" y=\"35.8\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">A x = 3x</text><text x=\"126.7\" y=\"218.9\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\">y = A y</text><text x=\"190\" y=\"125\" fill=\"var(--fig-orange, #b45309)\" font-size=\"14\" font-weight=\"700\">A z : autre direction</text><text x=\"120\" y=\"184.6\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">z</text></svg>\n\n:::contre-exemple Il n'y a pas toujours de vecteur propre\nLa rotation d'angle $\\frac{\\pi}{2}$ du plan euclidien n'a aucune valeur propre réelle : elle ne conserve aucune direction.\n:::\n\n:::theoreme\nDes sous-espaces propres associés à des valeurs propres deux à deux distinctes sont en somme directe.\n:::\n\n:::corollaire\nDes vecteurs propres associés à des valeurs propres distinctes forment une famille libre. Donc $u$ a au plus $n$ valeurs propres.\n:::\n\nLa preuve est la première étape du théorème clé.\n\n:::definition Sous-espace stable\nUn sous-espace $F$ est stable par $u$ si $u(F) \\subset F$.\n:::\n\n:::propriete\nSi $u$ et $v$ commutent, alors les sous-espaces propres de $u$ sont stables par $v$.\n:::\n\n:::demonstration\nSoit $x \\in E_\\lambda(u)$. Alors $u(v(x)) = v(u(x)) = v(\\lambda x) = \\lambda v(x)$. Donc $v(x) \\in E_\\lambda(u)$.\n:::\n\n:::question Une droite stable par $u$ est-elle toujours engendrée par un vecteur propre ?\nOui. Si $\\mathbb{K}x$ est stable, avec $x \\neq 0$, alors $u(x) \\in \\mathbb{K}x$, donc $u(x) = \\lambda x$. Les droites stables sont exactement les droites engendrées par un vecteur propre.\n:::"
        },
        {
          "part": "II. Le polynôme caractéristique donne les valeurs propres",
          "content": "$\\lambda$ est valeur propre si et seulement si $u - \\lambda\\,\\mathrm{id}$ n'est pas injectif. En dimension finie, cela équivaut à $\\det(u - \\lambda\\,\\mathrm{id}) = 0$.\n\n:::definition Polynôme caractéristique\n$\\chi_u(X) = \\det(X\\,\\mathrm{id} - u)$. Il est unitaire, de degré $n$ :\n$$\\chi_u(X) = X^n - \\mathrm{tr}(u)X^{n-1} + \\cdots + (-1)^n\\det(u).$$\nSes racines dans $\\mathbb{K}$ sont les valeurs propres de $u$.\n:::\n\n:::exemple\nEn dimension 2, $\\chi_A = X^2 - \\mathrm{tr}(A)X + \\det(A)$. Pour $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, on obtient $X^2 - 4X + 3 = (X - 1)(X - 3)$.\n:::\n\n:::definition Deux multiplicités\nLa multiplicité **algébrique** $m_\\lambda$ est celle de la racine $\\lambda$ dans $\\chi_u$. La multiplicité **géométrique** est $d_\\lambda = \\dim E_\\lambda = n - \\mathrm{rg}(u - \\lambda\\,\\mathrm{id})$.\n:::\n\n:::propriete\nPour toute valeur propre : $\\quad 1 \\le d_\\lambda \\le m_\\lambda$.\n:::\n\n:::attention Le corps compte\n$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ a pour polynôme caractéristique $X^2 + 1$. Elle n'a pas de valeur propre réelle, mais deux valeurs propres complexes, $i$ et $-i$.\n:::"
        },
        {
          "part": "III. Diagonaliser : critères et usages",
          "content": ":::definition\n$u$ est **diagonalisable** s'il existe une base de $E$ formée de vecteurs propres de $u$. Pour une matrice : $A = PDP^{-1}$, avec $D$ diagonale et $P$ inversible.\n:::\n\n:::theoreme Critère des dimensions\n$u$ est diagonalisable si et seulement si $\\chi_u$ est scindé sur $\\mathbb{K}$ et $d_\\lambda = m_\\lambda$ pour toute valeur propre $\\lambda$.\n:::\n\n:::corollaire Condition suffisante\nSi $\\chi_u$ a $n$ racines distinctes dans $\\mathbb{K}$, alors $u$ est diagonalisable.\n:::\n\n| Ce qu'on observe | Conclusion |\n|:---|:---|\n| $\\chi_u$ non scindé sur $\\mathbb{K}$ | non diagonalisable sur $\\mathbb{K}$ |\n| $\\chi_u$ scindé à racines simples | diagonalisable |\n| $\\chi_u$ scindé avec racine multiple | comparer $d_\\lambda$ et $m_\\lambda$ pour chaque racine multiple |\n\n:::contre-exemple\n$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ a pour polynôme caractéristique $(X - 1)^2$, scindé. Mais $d_1 = 1 < 2 = m_1$ : elle n'est pas diagonalisable.\n:::\n\n:::exemple Puissances de $A$\nPour $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, avec $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ et $D = \\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix}$ :\n$$A^k = PD^kP^{-1} = \\frac{1}{2}\\begin{pmatrix} 3^k + 1 & 3^k - 1 \\\\ 3^k - 1 & 3^k + 1 \\end{pmatrix}.$$\nContrôle : pour $k = 0$, on trouve $I_2$ ; pour $k = 1$, on retrouve $A$.\n:::\n\nMêmes idées pour les suites récurrentes linéaires ($U_{k+1} = AU_k$) et les systèmes différentiels ($Y' = AY$).\n\n:::question $A$ est diagonalisable et n'a qu'une valeur propre $\\lambda$. Que vaut $A$ ?\n$A = P(\\lambda I_n)P^{-1} = \\lambda I_n$. Une matrice non scalaire à une seule valeur propre n'est donc jamais diagonalisable.\n:::"
        },
        {
          "part": "IV. Polynômes d'endomorphismes",
          "content": ":::idee\nUn calcul comme $A^2 = A + 2I$ contient presque toute la réduction de $A$. On remplace alors le calcul d'un déterminant par la factorisation d'un polynôme.\n:::\n\n:::definition\nPour $P = a_0 + a_1X + \\cdots + a_dX^d$, on pose $P(u) = a_0\\,\\mathrm{id} + a_1u + \\cdots + a_du^d$. Le polynôme $P$ est **annulateur** de $u$ si $P(u) = 0$. Le **polynôme minimal** $\\pi_u$ est le polynôme annulateur unitaire de plus petit degré.\n:::\n\n:::propriete\nToute valeur propre de $u$ est racine de tout polynôme annulateur. Les racines de $\\pi_u$ sont exactement les valeurs propres.\n:::\n\n:::lemme Lemme des noyaux\nSi $P = P_1 \\cdots P_k$, avec des $P_i$ deux à deux premiers entre eux, alors\n$$\\ker P(u) = \\ker P_1(u) \\oplus \\cdots \\oplus \\ker P_k(u).$$\n:::\n\n:::demonstration pour deux facteurs (puis récurrence)\n1. Bézout donne $U$ et $V$ tels que $UP_1 + VP_2 = 1$. Donc $x = (UP_1)(u)(x) + (VP_2)(u)(x)$ pour tout $x$.\n2. Si $x \\in \\ker P(u)$, le premier terme est dans $\\ker P_2(u)$ : en lui appliquant $P_2(u)$, on obtient $U(u)P(u)(x) = 0$. De même, le second est dans $\\ker P_1(u)$.\n3. Si $x$ est dans les deux noyaux, l'égalité de l'étape 1 donne $x = 0$ : la somme est directe.\n4. Enfin $\\ker P_1(u)$ et $\\ker P_2(u)$ sont inclus dans $\\ker P(u)$.\n:::\n\n:::theoreme Critère polynomial\n$u$ est diagonalisable si et seulement s'il annule un polynôme scindé à racines simples.\n:::\n\n:::exemple\n• Un projecteur vérifie $p^2 = p$ : il annule $X(X - 1)$, donc il est diagonalisable.\n• Une symétrie vérifie $s^2 = \\mathrm{id}$ : elle annule $(X - 1)(X + 1)$, donc elle est diagonalisable.\n• Une matrice nilpotente non nulle n'a que $0$ pour valeur propre. Diagonalisable, elle serait nulle : elle ne l'est donc pas.\n:::\n\n:::theoreme Cayley-Hamilton\n$\\chi_u(u) = 0$.\n:::\n\n:::exemple Inverser sans pivot\nPour $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, $A^2 - 4A + 3I_2 = 0$, donc $A(4I_2 - A) = 3I_2$ et $A^{-1} = \\frac{1}{3}(4I_2 - A) = \\frac{1}{3}\\begin{pmatrix} 2 & -1 \\\\ -1 & 2 \\end{pmatrix}$.\n:::\n\n:::question Une racine d'un polynôme annulateur est-elle toujours une valeur propre ?\nNon. $X(X - 1)$ annule $\\mathrm{id}_E$, dont $0$ n'est pas valeur propre. La réciproque est vraie pour deux polynômes : le polynôme minimal et le polynôme caractéristique.\n:::"
        },
        {
          "part": "V. Trigonaliser quand on ne peut pas diagonaliser",
          "content": ":::theoreme\n$u$ est trigonalisable (il existe une base où sa matrice est triangulaire supérieure) si et seulement si $\\chi_u$ est scindé sur $\\mathbb{K}$. En particulier, toute matrice complexe est trigonalisable.\n:::\n\n:::exemple\n$A = \\begin{pmatrix} 3 & 1 \\\\ -1 & 1 \\end{pmatrix}$ : $\\chi_A = X^2 - 4X + 4 = (X - 2)^2$, et $A - 2I_2 = \\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix}$ est de rang 1. La matrice n'est pas diagonalisable.\n\nOn prend $e_1 = (1, -1)$, vecteur propre, et $e_2 = (1, 0)$. Alors $Ae_2 = (3, -1) = e_1 + 2e_2$. Dans la base $(e_1, e_2)$, la matrice est $\\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$.\n:::\n\n:::exemple Ses puissances\nOn pose $N = A - 2I_2$. On vérifie $N^2 = 0$. Comme $2I_2$ et $N$ commutent, la formule du binôme donne $A^k = 2^kI_2 + k2^{k-1}N$.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Critère de diagonalisabilité par les sous-espaces propres",
        "statement": "Soit $E$ un $\\mathbb{K}$-espace vectoriel de dimension $n \\ge 1$ et $u \\in \\mathcal{L}(E)$, de valeurs propres distinctes $\\lambda_1, \\dots, \\lambda_k$. Les assertions suivantes sont équivalentes :\n\n• (i) $u$ est diagonalisable : il existe une base de $E$ formée de vecteurs propres ;\n• (ii) $E = E_{\\lambda_1} \\oplus \\cdots \\oplus E_{\\lambda_k}$ ;\n• (iii) $\\dim E_{\\lambda_1} + \\cdots + \\dim E_{\\lambda_k} = n$ ;\n• (iv) $\\chi_u$ est scindé sur $\\mathbb{K}$ et, pour tout $i$, $\\dim E_{\\lambda_i}$ est égale à la multiplicité $m_{\\lambda_i}$ de $\\lambda_i$ dans $\\chi_u$.",
        "proof": "1. **Lemme : la somme des sous-espaces propres est directe.** On raisonne par récurrence sur $k$ ; le cas $k = 1$ est clair. Soit $v_i \\in E_{\\lambda_i}$ avec $v_1 + \\cdots + v_k = 0$. En appliquant $u$ : $\\lambda_1v_1 + \\cdots + \\lambda_kv_k = 0$.\nOn retranche $\\lambda_k$ fois la première relation : $\\sum_{i=1}^{k-1}(\\lambda_i - \\lambda_k)v_i = 0$. Par hypothèse de récurrence, chaque terme est nul, donc $v_i = 0$ pour $i \\le k - 1$ car $\\lambda_i \\neq \\lambda_k$. Enfin $v_k = 0$.\n\n2. **Lemme : $d_\\lambda \\le m_\\lambda$.** On complète une base de $E_\\lambda$, de dimension $d$, en une base de $E$. La matrice de $u$ y est triangulaire par blocs, de blocs diagonaux $\\lambda I_d$ et $C$. Donc $\\chi_u = (X - \\lambda)^d\\chi_C$ : $(X - \\lambda)^d$ divise $\\chi_u$, soit $d \\le m_\\lambda$.\n\n3. **(i) implique (ii).** Une base de vecteurs propres montre que $E$ est la somme des $E_{\\lambda_i}$. Cette somme est directe par l'étape 1.\n\n4. **(ii) équivaut à (iii).** La somme est directe, donc sa dimension est $\\sum \\dim E_{\\lambda_i}$. Elle est égale à $E$ si et seulement si cette dimension vaut $n$.\n\n5. **(ii) implique (i).** En réunissant des bases des $E_{\\lambda_i}$, on obtient une base de $E$ formée de vecteurs propres.\n\n6. **(i) implique (iv).** Dans une base de vecteurs propres, la matrice est diagonale, donc $\\chi_u = \\prod_{i=1}^{k}(X - \\lambda_i)^{d_{\\lambda_i}}$. Il est scindé et $m_{\\lambda_i} = d_{\\lambda_i}$.\n\n7. **(iv) implique (iii).** Si $\\chi_u$ est scindé, la somme des multiplicités de ses racines est son degré $n$. Donc $\\sum d_{\\lambda_i} = \\sum m_{\\lambda_i} = n$."
      },
      "developments": [
        "**Lemme des noyaux et critère polynomial (niveau L2).** Preuve par l'identité de Bézout dans $\\mathbb{K}[X]$, puis application : tout endomorphisme vérifiant $u^3 = u$ est diagonalisable, car $X^3 - X = X(X - 1)(X + 1)$.",
        "**Suite de Fibonacci par la réduction (niveau L1-L2, lien avec les mathématiques expertes).** La matrice $\\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}$ a pour valeurs propres $\\varphi = \\frac{1 + \\sqrt{5}}{2}$ et $-\\frac{1}{\\varphi}$. On en déduit $F_n = \\frac{1}{\\sqrt{5}}\\left(\\varphi^n - \\left(-\\frac{1}{\\varphi}\\right)^n\\right)$.",
        "**Théorème de Cayley-Hamilton (niveau L2).** Preuve par les sous-espaces cycliques et les matrices compagnons, ou par densité des matrices diagonalisables dans $\\mathcal{M}_n(\\mathbb{C})$. En dimension 2, un calcul direct suffit.",
        "**Marche aléatoire à deux états (lien avec les mathématiques expertes).** La matrice de transition $\\begin{pmatrix} 1-p & p \\\\ q & 1-q \\end{pmatrix}$ a pour valeurs propres $1$ et $1 - p - q$. La loi converge vers la loi stationnaire $\\left(\\frac{q}{p+q}, \\frac{p}{p+q}\\right)$ lorsque $0 \\lt p + q \\lt 2$.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** Soit $A = \\begin{pmatrix} 0 & 1 & 1 \\\\ 1 & 0 & 1 \\\\ 1 & 1 & 0 \\end{pmatrix}$ et $f$ l'endomorphisme de $\\mathbb{R}^3$ de matrice $A$ dans la base canonique.\n1. Montrer que $A^2 = A + 2I_3$. En déduire que $A$ est inversible et donner $A^{-1}$.\n2. Montrer que $f$ est diagonalisable, puis déterminer ses sous-espaces propres.\n3. Pour $n \\in \\mathbb{N}$, exprimer $A^n$ en fonction de $A$, $I_3$ et $n$.\n\n:::demonstration Résolution\n1. Le calcul donne $A^2 = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix} = A + 2I_3$. Donc $A(A - I_3) = 2I_3$ : $A$ est inversible et $A^{-1} = \\frac{1}{2}(A - I_3)$.\n2. $f$ annule $X^2 - X - 2 = (X - 2)(X + 1)$, scindé à racines simples : $f$ est diagonalisable. L'équation $(A + I_3)X = 0$ se réduit à $x + y + z = 0$ : $E_{-1}$ est un plan. On a $A(1, 1, 1) = 2(1, 1, 1)$, donc $E_2$ est la droite dirigée par $(1, 1, 1)$. Total des dimensions : $3$.\n3. On divise $X^n$ par $X^2 - X - 2$ : $X^n = (X - 2)(X + 1)Q + a_nX + b_n$. En $2$ et en $-1$ : $2a_n + b_n = 2^n$ et $-a_n + b_n = (-1)^n$. Donc\n$$a_n = \\frac{2^n - (-1)^n}{3}, \\qquad b_n = \\frac{2^n + 2(-1)^n}{3},$$\net $A^n = a_nA + b_nI_3$. Contrôle : pour $n = 2$, $a_2 = 1$ et $b_2 = 2$.\n:::\n\n**Notion en jeu.** Diagonalisation et polynômes annulateurs : un polynôme annulateur scindé à racines simples donne à la fois la diagonalisabilité, l'inverse et les puissances.\n\n**Notions connexes.** Somme directe des sous-espaces propres, division euclidienne des polynômes, matrices symétriques, chaînes de Markov, nombre de chemins dans un graphe.\n\n**Questions probables du jury :**\n\n:::question Pouviez-vous prévoir que $A$ est diagonalisable sans aucun calcul ?\nOui : $A$ est symétrique réelle. Le théorème spectral donne même une base **orthonormée** de vecteurs propres. On le voit ici : le plan $x + y + z = 0$ est orthogonal à $(1, 1, 1)$.\n:::\n\n:::question Comment contrôler les valeurs propres ?\nAvec la trace : $2 + (-1) + (-1) = 0 = \\mathrm{tr}(A)$. Avec le déterminant : $2 \\times (-1) \\times (-1) = 2$, ce que confirme un calcul direct.\n:::\n\n:::question Que comptent les coefficients de $A^n$ ?\n$A$ est la matrice d'adjacence d'un triangle. Le coefficient $(i, j)$ de $A^n$ est le nombre de chemins de $n$ arêtes du sommet $i$ au sommet $j$. Sur la diagonale, il vaut $b_n$ : pour $n = 3$, on trouve $2$, les deux tours du triangle.\n:::"
      ],
      "juryTips": [
        "Ne confondez pas polynôme caractéristique et polynôme minimal : pour $u = \\mathrm{id}_E$ avec $\\dim E = n$, $\\chi_u = (X - 1)^n$ alors que $\\pi_u = X - 1$.",
        "Précisez le corps de base : $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ est diagonalisable sur $\\mathbb{C}$, mais pas sur $\\mathbb{R}$.",
        "Avoir $n$ valeurs propres distinctes est une condition suffisante, non nécessaire : $I_n$ est diagonale et n'a qu'une valeur propre.",
        "Une matrice symétrique **réelle** est diagonalisable dans une base orthonormée. Une matrice symétrique complexe ne l'est pas toujours : $\\begin{pmatrix} 1 & i \\\\ i & -1 \\end{pmatrix}$ est nilpotente et non nulle.",
        "Le jury vérifie le calcul : pour $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, il faut trouver vite $\\mathrm{Sp}(A) = \\{1, 3\\}$, les vecteurs propres $(1, -1)$ et $(1, 1)$, puis exprimer $A^n$.",
        "Ne citez pas un résultat que vous ne savez pas énoncer. Parler du lemme des noyaux ou du polynôme minimal, c'est s'exposer à devoir en donner la définition et la preuve."
      ],
      "recap": [
        "$u(x) = \\lambda x$ avec $x \\neq 0$ : $x$ est un vecteur propre, $\\lambda$ une valeur propre.",
        "Valeurs propres : racines de $\\chi_u(X) = \\det(X\\,\\mathrm{id} - u)$ dans $\\mathbb{K}$.",
        "$1 \\le \\dim E_\\lambda \\le m_\\lambda$, et les sous-espaces propres sont en somme directe.",
        "Diagonalisable si et seulement si $\\chi_u$ est scindé et $\\dim E_\\lambda = m_\\lambda$ pour toute valeur propre.",
        "Diagonalisable si et seulement si $u$ annule un polynôme scindé à racines simples.",
        "Trigonalisable si et seulement si $\\chi_u$ est scindé : toujours vrai sur $\\mathbb{C}$.",
        "$A = PDP^{-1}$ donne $A^k = PD^kP^{-1}$."
      ]
    },
    {
      "id": "capes-03",
      "num": "Compl. 03",
      "title": "Séries de Fourier : coefficients, convergence et formule de Parseval",
      "domain": "Analyse",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Un son musical est la superposition de sinusoïdes : une note fondamentale et ses harmoniques. Les séries de Fourier traduisent cette idée : on écrit une fonction périodique comme une somme de sinus et de cosinus.\n\n**Le fil conducteur de la fiche :** les fonctions $t \\mapsto e^{int}$ se comportent comme une base orthonormée. Les coefficients de Fourier sont des coordonnées, les sommes partielles sont des projections orthogonales, et la formule de Parseval est un théorème de Pythagore.",
      "prerequis": [
        {
          "id": "L2-PRE",
          "pour": "produit scalaire, projection orthogonale, inégalité de Bessel"
        },
        {
          "id": "L3-SDF",
          "pour": "convergences simple, uniforme et normale"
        },
        {
          "id": "L1-INT",
          "pour": "intégration par parties sur un segment"
        },
        {
          "id": "L3-FOU",
          "pour": "le cours complet de licence"
        }
      ],
      "prerequisites": [
        "Au concours : les séries de Fourier **ne figurent pas** dans les programmes des écrits, ni en voie bac + 3 ni en voie bac + 5. Cette fiche est un approfondissement, utile pour le recul et le lien avec la physique. À ne pas privilégier avant les écrits.",
        "Ce qui reste au programme et que la fiche fait travailler : intégration par parties, produit scalaire et projection orthogonale, séries de Riemann, convergence normale.",
        "Situation dans les programmes : fonctions trigonométriques, parité et périodicité (première et terminale), calcul intégral (terminale spécialité). En physique-chimie : décomposition d'un signal périodique en harmoniques et notion de spectre."
      ],
      "plan": [
        {
          "part": "I. Coefficients de Fourier : des coordonnées",
          "content": "On note $\\mathcal{D}$ l'espace des fonctions $f : \\mathbb{R} \\to \\mathbb{C}$, $2\\pi$-périodiques et continues par morceaux. On pose\n$$\\langle f, g \\rangle = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f(t)\\overline{g(t)}\\,dt \\quad \\text{et} \\quad e_n(t) = e^{int} \\ (n \\in \\mathbb{Z}).$$\n\n:::propriete\nLa famille $(e_n)_{n \\in \\mathbb{Z}}$ est orthonormée.\n:::\n\n:::demonstration\n$\\langle e_n, e_m \\rangle = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}e^{i(n-m)t}\\,dt$. Cette intégrale vaut $1$ si $n = m$. Sinon, une primitive est $\\frac{e^{i(n-m)t}}{i(n-m)}$, qui est $2\\pi$-périodique : l'intégrale est nulle.\n:::\n\n:::definition Coefficients\n$$c_n(f) = \\langle f, e_n \\rangle = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f(t)e^{-int}\\,dt.$$\nForme réelle, pour $n \\ge 0$ :\n$$a_n(f) = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(t)\\cos(nt)\\,dt, \\quad b_n(f) = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(t)\\sin(nt)\\,dt.$$\nLiens : $c_0 = \\frac{a_0}{2}$ et, pour $n \\ge 1$, $c_{\\pm n} = \\frac{a_n \\mp ib_n}{2}$.\n:::\n\n:::definition Sommes partielles\n$$S_N(f)(t) = \\sum_{|n| \\le N}c_n(f)e^{int} = \\frac{a_0}{2} + \\sum_{n=1}^{N}\\big(a_n\\cos(nt) + b_n\\sin(nt)\\big).$$\n:::\n\n:::exemple La fonction créneau\n$f$ est $2\\pi$-périodique, égale à $1$ sur $]0 ; \\pi[$ et à $-1$ sur $]-\\pi ; 0[$. Elle est impaire (aux sauts près), donc $a_n = 0$. Et\n$$b_n = \\frac{2}{\\pi}\\int_0^{\\pi}\\sin(nt)\\,dt = \\frac{2}{\\pi} \\cdot \\frac{1 - (-1)^n}{n}.$$\nDonc $b_n = \\frac{4}{n\\pi}$ si $n$ est impair, et $b_n = 0$ sinon.\n:::\n\n:::propriete Trois outils\n• Si $f$ est paire, $b_n = 0$ ; si $f$ est impaire, $a_n = 0$.\n• Si $f$ est continue et $\\mathcal{C}^1$ par morceaux, $c_n(f') = in\\,c_n(f)$.\n• Lemme de Riemann-Lebesgue : $c_n(f) \\to 0$ quand $|n| \\to +\\infty$.\n:::\n\n:::question Pourquoi une fonction régulière a-t-elle des coefficients qui décroissent vite ?\nDe $c_n(f') = in\\,c_n(f)$, on tire $c_n(f) = \\frac{c_n(f')}{in}$. Chaque dérivation possible fait gagner un facteur $\\frac{1}{n}$. Le créneau, discontinu, n'a que des coefficients en $\\frac{1}{n}$.\n:::"
        },
        {
          "part": "II. La série converge-t-elle vers la fonction ?",
          "content": ":::theoreme Dirichlet\nSi $f$ est $2\\pi$-périodique et $\\mathcal{C}^1$ par morceaux, alors pour tout réel $x$,\n$$S_N(f)(x) \\to \\frac{f(x^+) + f(x^-)}{2}.$$\nEn un point de continuité, la limite est donc $f(x)$.\n:::\n\n:::theoreme Convergence normale\nSi de plus $f$ est **continue**, la série $\\sum |c_n(f)|$ converge et la série de Fourier converge normalement vers $f$ sur $\\mathbb{R}$.\n:::\n\nL'outil de la preuve est le noyau de Dirichlet : pour $t \\notin 2\\pi\\mathbb{Z}$,\n$$D_N(t) = \\sum_{|n| \\le N}e^{int} = \\frac{\\sin\\left((N + \\frac{1}{2})t\\right)}{\\sin(t/2)},$$\net $S_N(f)(x) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f(x - t)D_N(t)\\,dt$.\n\n:::exemple\nPour le créneau, en $x = \\frac{\\pi}{2}$ : $1 = \\frac{4}{\\pi}\\sum_{k \\ge 0}\\frac{\\sin\\left((2k+1)\\frac{\\pi}{2}\\right)}{2k+1} = \\frac{4}{\\pi}\\sum_{k \\ge 0}\\frac{(-1)^k}{2k+1}$. On obtient $\\sum_{k \\ge 0}\\frac{(-1)^k}{2k+1} = \\frac{\\pi}{4}$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 220\" width=\"420\" height=\"220\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"La fonction créneau, égale à 1 puis à −1, et sa somme partielle de Fourier d'ordre 9. La somme oscille autour du créneau. Près de chaque saut, elle le dépasse nettement : c'est le phénomène de Gibbs.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap03-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"10\" y1=\"113.2\" x2=\"410\" y2=\"113.2\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap03-m)\"/><line x1=\"142\" y1=\"210\" x2=\"142\" y2=\"10\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap03-m)\"/><line x1=\"20\" y1=\"177.7\" x2=\"142\" y2=\"177.7\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"3\"/><line x1=\"142\" y1=\"48.7\" x2=\"264\" y2=\"48.7\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"3\"/><line x1=\"264\" y1=\"177.7\" x2=\"386\" y2=\"177.7\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"3\"/><path d=\"M13.9 56.5 L14.8 63.4 L15.8 71.3 L16.8 80 L17.7 89.3 L18.7 99.1 L19.7 109.2 L20.6 119.3 L21.6 129.3 L22.5 139.1 L23.5 148.3 L24.5 156.8 L25.4 164.5 L26.4 171.2 L27.3 176.9 L28.3 181.5 L29.3 185.1 L30.2 187.5 L31.2 189 L32.1 189.5 L33.1 189.2 L34.1 188.2 L35 186.6 L36 184.7 L37 182.5 L37.9 180.2 L38.9 178 L39.8 175.9 L40.8 174.2 L41.8 172.7 L42.7 171.7 L43.7 171.2 L44.6 171 L45.6 171.3 L46.6 172 L47.5 173 L48.5 174.2 L49.4 175.6 L50.4 177 L51.4 178.4 L52.3 179.7 L53.3 180.9 L54.3 181.8 L55.2 182.4 L56.2 182.7 L57.1 182.7 L58.1 182.4 L59.1 181.8 L60 181 L61 180 L61.9 178.9 L62.9 177.8 L63.9 176.7 L64.8 175.6 L65.8 174.8 L66.7 174.1 L67.7 173.7 L68.7 173.5 L69.6 173.6 L70.6 173.9 L71.6 174.5 L72.5 175.2 L73.5 176.1 L74.4 177.1 L75.4 178.2 L76.4 179.2 L77.3 180.1 L78.3 180.8 L79.2 181.4 L80.2 181.7 L81.2 181.8 L82.1 181.6 L83.1 181.3 L84 180.6 L85 179.8 L86 178.9 L86.9 177.9 L87.9 176.9 L88.9 175.9 L89.8 175 L90.8 174.3 L91.7 173.8 L92.7 173.5 L93.7 173.5 L94.6 173.7 L95.6 174.2 L96.5 175 L97.5 175.9 L98.5 176.9 L99.4 178.1 L100.4 179.2 L101.3 180.3 L102.3 181.2 L103.3 182 L104.2 182.5 L105.2 182.7 L106.2 182.6 L107.1 182.2 L108.1 181.6 L109 180.6 L110 179.4 L111 178.1 L111.9 176.6 L112.9 175.2 L113.8 173.9 L114.8 172.7 L115.8 171.8 L116.7 171.2 L117.7 171 L118.7 171.3 L119.6 172 L120.6 173.1 L121.5 174.6 L122.5 176.4 L123.5 178.6 L124.4 180.8 L125.4 183.1 L126.3 185.2 L127.3 187.1 L128.3 188.5 L129.2 189.3 L130.2 189.5 L131.1 188.7 L132.1 187 L133.1 184.3 L134 180.4 L135 175.5 L136 169.5 L136.9 162.5 L137.9 154.6 L138.8 145.9 L139.8 136.5 L140.8 126.7 L141.7 116.6 L142.7 106.5 L143.6 96.4 L144.6 86.8 L145.6 77.6 L146.5 69.1 L147.5 61.5 L148.4 54.8 L149.4 49.2 L150.4 44.6 L151.3 41.2 L152.3 38.8 L153.3 37.4 L154.2 36.9 L155.2 37.3 L156.1 38.4 L157.1 39.9 L158.1 41.9 L159 44.1 L160 46.4 L160.9 48.6 L161.9 50.7 L162.9 52.4 L163.8 53.8 L164.8 54.8 L165.7 55.3 L166.7 55.4 L167.7 55.1 L168.6 54.4 L169.6 53.4 L170.6 52.2 L171.5 50.8 L172.5 49.3 L173.4 47.9 L174.4 46.6 L175.4 45.5 L176.3 44.6 L177.3 44 L178.2 43.8 L179.2 43.8 L180.2 44.1 L181.1 44.7 L182.1 45.5 L183 46.5 L184 47.6 L185 48.8 L185.9 49.9 L186.9 50.9 L187.9 51.7 L188.8 52.4 L189.8 52.8 L190.7 53 L191.7 52.9 L192.7 52.5 L193.6 51.9 L194.6 51.2 L195.5 50.2 L196.5 49.2 L197.5 48.2 L198.4 47.2 L199.4 46.3 L200.3 45.6 L201.3 45 L202.3 44.7 L203.2 44.6 L204.2 44.8 L205.2 45.2 L206.1 45.9 L207.1 46.7 L208 47.6 L209 48.6 L210 49.6 L210.9 50.6 L211.9 51.5 L212.8 52.2 L213.8 52.7 L214.8 52.9 L215.7 52.9 L216.7 52.7 L217.7 52.2 L218.6 51.4 L219.6 50.5 L220.5 49.4 L221.5 48.3 L222.5 47.2 L223.4 46.1 L224.4 45.2 L225.3 44.4 L226.3 43.9 L227.3 43.7 L228.2 43.8 L229.2 44.2 L230.1 45 L231.1 45.9 L232.1 47.1 L233 48.5 L234 49.9 L235 51.3 L235.9 52.7 L236.9 53.8 L237.8 54.7 L238.8 55.3 L239.8 55.4 L240.7 55.2 L241.7 54.4 L242.6 53.3 L243.6 51.7 L244.6 49.9 L245.5 47.7 L246.5 45.5 L247.4 43.2 L248.4 41.1 L249.4 39.3 L250.3 37.9 L251.3 37.1 L252.3 37 L253.2 37.8 L254.2 39.6 L255.1 42.4 L256.1 46.3 L257.1 51.3 L258 57.4 L259 64.5 L259.9 72.4 L260.9 81.2 L261.9 90.6 L262.8 100.4 L263.8 110.5 L264.7 120.7 L265.7 130.7 L266.7 140.3 L267.6 149.4 L268.6 157.9 L269.6 165.4 L270.5 172 L271.5 177.6 L272.4 182.1 L273.4 185.5 L274.4 187.8 L275.3 189.1 L276.3 189.5 L277.2 189.1 L278.2 188 L279.2 186.4 L280.1 184.4 L281.1 182.2 L282 179.9 L283 177.7 L284 175.7 L284.9 173.9 L285.9 172.6 L286.9 171.6 L287.8 171.1 L288.8 171.1 L289.7 171.4 L290.7 172.1 L291.7 173.1 L292.6 174.4 L293.6 175.8 L294.5 177.2 L295.5 178.6 L296.5 179.9 L297.4 181 L298.4 181.9 L299.3 182.4 L300.3 182.7 L301.3 182.7 L302.2 182.3 L303.2 181.7 L304.2 180.9 L305.1 179.9 L306.1 178.8 L307 177.6 L308 176.5 L309 175.5 L309.9 174.7 L310.9 174 L311.8 173.6 L312.8 173.5 L313.8 173.6 L314.7 174 L315.7 174.6 L316.7 175.4 L317.6 176.3 L318.6 177.3 L319.5 178.3 L320.5 179.3 L321.5 180.2 L322.4 180.9 L323.4 181.4 L324.3 181.7 L325.3 181.8 L326.3 181.6 L327.2 181.2 L328.2 180.5 L329.1 179.7 L330.1 178.8 L331.1 177.8 L332 176.7 L333 175.8 L334 174.9 L334.9 174.2 L335.9 173.7 L336.8 173.5 L337.8 173.5 L338.8 173.8 L339.7 174.3 L340.7 175.1 L341.6 176 L342.6 177.1 L343.6 178.2 L344.5 179.4 L345.5 180.4 L346.4 181.3 L347.4 182.1 L348.4 182.5 L349.3 182.7 L350.3 182.6 L351.3 182.2 L352.2 181.4 L353.2 180.4 L354.1 179.2 L355.1 177.9 L356.1 176.4 L357 175 L358 173.7 L358.9 172.6 L359.9 171.7 L360.9 171.2 L361.8 171 L362.8 171.3 L363.7 172.1 L364.7 173.3 L365.7 174.8 L366.6 176.7 L367.6 178.9 L368.6 181.1 L369.5 183.4 L370.5 185.5 L371.4 187.3 L372.4 188.7 L373.4 189.4 L374.3 189.4 L375.3 188.5 L376.2 186.7 L377.2 183.8 L378.2 179.8 L379.1 174.8 L380.1 168.6 L381 161.5 L382 153.5 L383 144.6 L383.9 135.2 L384.9 125.4 L385.9 115.3 L386.8 105.1 L387.8 95.1 L388.7 85.5 L389.7 76.4 L390.7 68.1 L391.6 60.6 L392.6 54 L393.5 48.5 L394.5 44.1 L395.5 40.8 L396.4 38.5 L397.4 37.3 L398.3 37\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"270.2\" y=\"41\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">f</text><text x=\"27.5\" y=\"90.6\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">somme d'ordre 9</text><text x=\"268.3\" y=\"132.6\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">π</text><text x=\"130.4\" y=\"41\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">1</text><text x=\"402.2\" y=\"133.9\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">t</text></svg>\n\n:::remarque Phénomène de Gibbs\nPour le créneau, les sommes partielles dépassent la fonction près d'un saut, d'environ $9$ % de l'amplitude du saut. Ce dépassement ne tend pas vers $0$ : la convergence n'est pas uniforme.\n:::\n\n:::contre-exemple La continuité seule ne suffit pas\nIl existe des fonctions continues dont la série de Fourier diverge en un point. L'hypothèse « $\\mathcal{C}^1$ par morceaux » a donc un rôle.\n:::\n\n:::question Sans calcul, pourquoi la série de Fourier du créneau ne converge-t-elle pas uniformément ?\nChaque somme partielle est continue. Une limite uniforme de fonctions continues est continue. Or le créneau ne l'est pas.\n:::"
        },
        {
          "part": "III. Moyenne quadratique : projection et Parseval",
          "content": "Soit $\\mathcal{P}_N = \\mathrm{Vect}(e_n)_{|n| \\le N}$ l'espace des polynômes trigonométriques de degré au plus $N$. On note $\\|f\\|_2^2 = \\langle f, f \\rangle$.\n\n:::propriete Projection et inégalité de Bessel\n$S_N(f)$ est la projection orthogonale de $f$ sur $\\mathcal{P}_N$ : c'est le polynôme trigonométrique de degré au plus $N$ le plus proche de $f$ en norme $\\|\\cdot\\|_2$. Donc\n$$\\sum_{|n| \\le N}|c_n(f)|^2 \\le \\|f\\|_2^2.$$\n:::\n\n:::theoreme Fejér\nSi $f$ est continue et $2\\pi$-périodique, les moyennes $\\frac{1}{N}\\sum_{k=0}^{N-1}S_k(f)$ convergent **uniformément** vers $f$. Les polynômes trigonométriques sont donc denses dans l'espace des fonctions continues $2\\pi$-périodiques.\n:::\n\n:::theoreme Parseval\nSi $f$ est continue par morceaux, $\\|f - S_N(f)\\|_2 \\to 0$ et $\\displaystyle\\sum_{n \\in \\mathbb{Z}}|c_n(f)|^2 = \\|f\\|_2^2$.\n:::\n\n:::exemple Avec le créneau\n$\\|f\\|_2^2 = 1$. La forme réelle donne $1 = \\frac{1}{2}\\sum_{k \\ge 0}\\frac{16}{\\pi^2(2k+1)^2}$, donc $\\sum_{k \\ge 0}\\frac{1}{(2k+1)^2} = \\frac{\\pi^2}{8}$.\n:::\n\n:::question Deux fonctions continues $2\\pi$-périodiques ont les mêmes coefficients de Fourier. Sont-elles égales ?\nOui. Leur différence $h$ a tous ses coefficients nuls. Parseval donne $\\int_{-\\pi}^{\\pi}|h|^2 = 0$. Comme $h$ est continue, $h = 0$.\n:::"
        },
        {
          "part": "IV. Applications : calcul de sommes, équation de la chaleur",
          "content": ":::exemple Deux sommes célèbres\nSoit $f$ la fonction $2\\pi$-périodique égale à $x^2$ sur $[-\\pi ; \\pi]$. Elle est paire, continue et $\\mathcal{C}^1$ par morceaux. Deux intégrations par parties donnent\n$$a_0 = \\frac{2\\pi^2}{3}, \\qquad a_n = \\frac{4(-1)^n}{n^2}, \\qquad b_n = 0.$$\n• **Au point $\\pi$ :** $\\pi^2 = \\frac{\\pi^2}{3} + \\sum_{n \\ge 1}\\frac{4}{n^2}$, donc $\\sum_{n \\ge 1}\\frac{1}{n^2} = \\frac{\\pi^2}{6}$.\n• **Avec Parseval :** $\\frac{\\pi^4}{5} = \\frac{\\pi^4}{9} + \\frac{1}{2}\\sum_{n \\ge 1}\\frac{16}{n^4}$, donc $\\sum_{n \\ge 1}\\frac{1}{n^4} = \\frac{\\pi^4}{90}$.\n:::\n\n:::remarque Équation de la chaleur sur un cercle\nOn cherche $u(x, t) = \\sum_{n \\in \\mathbb{Z}}c_ne^{-n^2t}e^{inx}$. Pour $t > 0$, les facteurs $e^{-n^2t}$ écrasent les hautes fréquences : la solution devient très régulière et tend vers la moyenne $c_0$ de la température initiale.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Formule de Parseval pour une fonction continue par morceaux",
        "statement": "Soit $f : \\mathbb{R} \\to \\mathbb{C}$ une fonction $2\\pi$-périodique et continue par morceaux. On note $\\|g\\|_2^2 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|g|^2$. Alors $\\|f - S_N(f)\\|_2 \\to 0$ quand $N \\to +\\infty$, et\n$$\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|f(t)|^2\\,dt = \\sum_{n=-\\infty}^{+\\infty}|c_n(f)|^2.$$\nForme réelle : cette somme vaut $\\frac{|a_0|^2}{4} + \\frac{1}{2}\\sum_{n=1}^{+\\infty}\\left(|a_n|^2 + |b_n|^2\\right)$.",
        "proof": "1. **Projection orthogonale.** Pour $|k| \\le N$, $\\langle f - S_N(f), e_k \\rangle = c_k(f) - c_k(f) = 0$, car les $e_n$ sont orthonormés. Donc $f - S_N(f)$ est orthogonal à $\\mathcal{P}_N$. Pythagore donne\n$$\\|f\\|_2^2 = \\sum_{|n| \\le N}|c_n(f)|^2 + \\|f - S_N(f)\\|_2^2.$$\n(La forme $\\langle \\cdot, \\cdot \\rangle$ est seulement positive sur $\\mathcal{D}$, ce qui suffit ici.)\n\n2. **Meilleure approximation.** Pour $P \\in \\mathcal{P}_N$, $f - P = (f - S_N(f)) + (S_N(f) - P)$ est une somme de deux vecteurs orthogonaux. Donc $\\|f - P\\|_2 \\ge \\|f - S_N(f)\\|_2$.\n\n3. **Théorème de Fejér pour $g$ continue : le noyau.** Soit $\\sigma_N(g) = \\frac{1}{N}\\sum_{k=0}^{N-1}S_k(g) \\in \\mathcal{P}_{N-1}$. On a\n$$\\sigma_N(g)(x) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}g(x - t)K_N(t)\\,dt, \\quad K_N(t) = \\frac{1}{N}\\left(\\frac{\\sin(Nt/2)}{\\sin(t/2)}\\right)^2.$$\nCe noyau est positif, de moyenne $1$, et $K_N(t) \\le \\frac{1}{N\\sin^2(\\delta/2)}$ pour $\\delta \\le |t| \\le \\pi$.\n\n4. **Théorème de Fejér : la majoration.** Soit $\\varepsilon > 0$. Par continuité uniforme de $g$, il existe $\\delta$ tel que $|t| < \\delta$ implique $|g(x - t) - g(x)| \\le \\varepsilon$ pour tout $x$. En coupant l'intégrale en $|t| < \\delta$ et $|t| \\ge \\delta$ :\n$$|\\sigma_N(g)(x) - g(x)| \\le \\varepsilon + \\frac{2\\|g\\|_\\infty}{N\\sin^2(\\delta/2)}.$$\nCette quantité est inférieure à $2\\varepsilon$ pour $N$ assez grand, uniformément en $x$.\n\n5. **Approcher $f$ par une fonction continue.** $f$ est bornée par un réel $M$ et a un nombre fini $p$ de discontinuités par période. On la remplace par une fonction affine sur un intervalle de longueur $\\eta$ autour de chacune. On obtient $g$ continue, $2\\pi$-périodique, avec $|g| \\le M$ et\n$$\\|f - g\\|_2^2 \\le \\frac{p\\eta(2M)^2}{2\\pi} \\le \\varepsilon^2 \\quad \\text{pour } \\eta \\text{ assez petit.}$$\n\n6. **Conclusion.** Pour $N$ assez grand, $\\sigma_{N+1}(g) \\in \\mathcal{P}_N$ et l'étape 2 donne\n$$\\|f - S_N(f)\\|_2 \\le \\|f - g\\|_2 + \\|g - \\sigma_{N+1}(g)\\|_\\infty \\le 3\\varepsilon.$$\nDonc $\\|f - S_N(f)\\|_2 \\to 0$, et l'égalité de l'étape 1 donne le résultat.\n\n7. **Forme réelle.** $|c_0|^2 = \\frac{|a_0|^2}{4}$ et, pour $n \\ge 1$, l'identité du parallélogramme donne $|c_n|^2 + |c_{-n}|^2 = \\frac{|a_n - ib_n|^2 + |a_n + ib_n|^2}{4} = \\frac{|a_n|^2 + |b_n|^2}{2}$."
      },
      "developments": [
        "**Calcul de $\\sum \\frac{1}{n^2}$ et de $\\sum \\frac{1}{n^4}$ (niveau L2).** Fonction $2\\pi$-périodique égale à $x^2$ sur $[-\\pi ; \\pi]$ : la convergence normale au point $\\pi$ donne $\\frac{\\pi^2}{6}$, la formule de Parseval donne $\\frac{\\pi^4}{90}$ (partie IV).",
        "**Théorème de Fejér (niveau L3).** Calcul du noyau $K_N$, positivité, concentration près de $0$, convergence uniforme des moyennes de Cesàro pour $f$ continue. Corollaires : densité des polynômes trigonométriques et unicité des coefficients de Fourier d'une fonction continue.",
        "**Inégalité isopérimétrique (niveau L3).** Soit $\\Gamma$ une courbe fermée simple du plan, de classe $\\mathcal{C}^1$ et régulière, de longueur $L$, qui délimite un domaine d'aire $\\mathcal{A}$. Alors $4\\pi\\mathcal{A} \\le L^2$, avec égalité si et seulement si $\\Gamma$ est un cercle. On applique la formule de Parseval à une paramétrisation proportionnelle à l'abscisse curviligne.",
        "**Équation de la chaleur sur un cercle (niveau L3).** Recherche de solutions $u(x, t) = \\sum_{n \\in \\mathbb{Z}}c_ne^{-n^2t}e^{inx}$, justification de la régularité pour $t > 0$ et convergence vers la moyenne de la donnée initiale."
      ],
      "juryTips": [
        "Phénomène de Gibbs : près d'une discontinuité, les sommes partielles dépassent la fonction d'environ $9$ % de l'amplitude du saut, et ce dépassement ne tend pas vers $0$.",
        "La continuité ne suffit pas pour la convergence ponctuelle : il existe des fonctions continues dont la série de Fourier diverge en un point.",
        "Sur les fonctions continues par morceaux, $\\langle f, g \\rangle = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f\\overline{g}$ n'est pas défini positif : une fonction nulle sauf en un point par période a une norme nulle. On travaille avec les fonctions continues, ou on identifie les fonctions égales sauf en un nombre fini de points par période.",
        "Vérifiez les conventions : avec $a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f$, le terme constant de la série est $\\frac{a_0}{2}$ et Parseval fait intervenir $\\frac{|a_0|^2}{4}$, non $|a_0|^2$.",
        "Lien avec le lycée : sachez montrer à un élève de terminale que $\\int_0^{2\\pi}\\cos(nt)\\cos(mt)\\,dt = 0$ pour des entiers naturels $n \\neq m$, et relier les coefficients aux harmoniques d'un son étudiés en physique."
      ],
      "recap": [
        "$c_n(f) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}f(t)e^{-int}\\,dt$ : coordonnée de $f$ sur $e_n$.",
        "$f$ paire : que des cosinus ; $f$ impaire : que des sinus.",
        "Dirichlet : si $f$ est $\\mathcal{C}^1$ par morceaux, la série converge vers $\\frac{f(x^+) + f(x^-)}{2}$.",
        "Si $f$ est continue et $\\mathcal{C}^1$ par morceaux, la convergence est normale.",
        "$S_N(f)$ est la projection orthogonale de $f$ sur les polynômes trigonométriques de degré au plus $N$.",
        "Parseval : $\\sum_{n \\in \\mathbb{Z}}|c_n(f)|^2 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|f|^2$.",
        "Avec $x^2$ : $\\sum \\frac{1}{n^2} = \\frac{\\pi^2}{6}$ et $\\sum \\frac{1}{n^4} = \\frac{\\pi^4}{90}$."
      ]
    },
    {
      "id": "capes-04",
      "num": "Compl. 04",
      "title": "Variables aléatoires réelles discrètes : loi, espérance, variance et lois classiques",
      "domain": "Probabilités",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Une variable aléatoire associe un nombre au résultat d'une expérience : un gain, un nombre de succès, un temps d'attente. Sa **loi** dit avec quelle probabilité chaque valeur apparaît.\n\n**Le fil conducteur de la fiche :** résumer une loi par deux nombres, l'espérance (où est le centre ?) et la variance (de combien s'en écarte-t-on ?), puis montrer qu'une moyenne de nombreuses mesures se rapproche de l'espérance. C'est la loi des grands nombres.",
      "prerequis": [
        {
          "id": "L2-PRB",
          "pour": "espaces probabilisés et variables discrètes, cours de licence"
        },
        {
          "id": "L2-SER",
          "pour": "séries à termes positifs et convergence absolue"
        },
        {
          "id": "L2-ING",
          "pour": "intégrales généralisées, pour les lois à densité"
        },
        {
          "id": "L3-PRC",
          "pour": "densités et théorème central limite"
        },
        {
          "id": "capes-13",
          "pour": "conditionnement et probabilités totales"
        },
        {
          "id": "TS2",
          "pour": "sommes de variables et grands nombres en terminale"
        }
      ],
      "prerequisites": [
        "Au concours : lois usuelles, indépendance, espérance, variance et covariance sont au programme des écrits de la voie bac + 3. Le jury 2026 attend que l'on justifie une loi binomiale (nombre d'épreuves, indépendance, même probabilité) et que l'on ne confonde pas $S_n$ (une variable), $\\{S_n = k\\}$ (un événement) et $P(S_n = k)$ (un nombre).",
        "Situation dans les programmes : en première, variable aléatoire sur un univers fini, loi, espérance, variance et écart-type. En terminale spécialité, loi binomiale, somme de variables, inégalités de Bienaymé-Tchebychev et de concentration, loi des grands nombres. La loi géométrique et les lois à densité figurent dans l'option mathématiques complémentaires.",
        "Vocabulaire des probabilités : tribu, $\\sigma$-additivité, probabilités conditionnelles, formule des probabilités totales.",
        "Coefficients binomiaux et formule du binôme."
      ],
      "plan": [
        {
          "part": "I. Loi d'une variable aléatoire discrète",
          "content": ":::definition\nSur un espace probabilisé $(\\Omega, \\mathcal{A}, P)$, une variable aléatoire **discrète** est une application $X : \\Omega \\to \\mathbb{R}$ telle que :\n• l'ensemble $X(\\Omega)$ de ses valeurs est fini ou dénombrable ;\n• $\\{X = x\\}$ est un événement pour toute valeur $x$.\n\nSa **loi** est la famille des nombres $P(X = x)$, pour $x \\in X(\\Omega)$. Ils sont positifs et de somme $1$.\n:::\n\nRéciproquement, toute famille de réels positifs de somme $1$, indexée par une partie dénombrable de $\\mathbb{R}$, est la loi d'une variable aléatoire.\n\n:::exemple Une loi sur $\\mathbb{N}^*$\nOn pose $p_k = \\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$ pour $k \\ge 1$. Ces nombres sont positifs, et la somme des $n$ premiers est $1 - \\frac{1}{n+1}$, qui tend vers $1$. C'est donc une loi de probabilité.\n:::\n\n:::definition Fonction de répartition\n$F_X(t) = P(X \\le t)$. Elle est croissante, continue à droite, de limite $0$ en $-\\infty$ et $1$ en $+\\infty$. Pour une variable discrète, c'est une fonction en escalier : ses sauts sont les probabilités $P(X = x)$.\n:::\n\n:::definition Indépendance\n$X$ et $Y$ sont indépendantes si $P(X = x, Y = y) = P(X = x)\\,P(Y = y)$ pour **tous** $x$ et $y$.\n:::\n\n:::question On connaît la loi de $X$ et celle de $Y$. Connaît-on la loi du couple $(X, Y)$ ?\nNon, sauf indépendance. Avec une pièce équilibrée ($X = 0$ ou $1$), $Y = X$ et $Y' = 1 - X$ ont la même loi. Pourtant $(X, Y)$ et $(X, Y')$ n'ont pas la même loi : $P(X = 1, Y = 1) = \\frac{1}{2}$ et $P(X = 1, Y' = 1) = 0$.\n:::"
        },
        {
          "part": "II. Espérance et variance",
          "content": ":::definition Espérance\n$X$ admet une espérance si la série $\\sum |x|\\,P(X = x)$ converge. On pose alors\n$$E(X) = \\sum_{x \\in X(\\Omega)}x\\,P(X = x).$$\n:::\n\n:::contre-exemple Une variable sans espérance\nSi $P(X = k) = \\frac{1}{k(k+1)}$ pour $k \\ge 1$, alors $\\sum kP(X = k) = \\sum \\frac{1}{k+1}$ diverge : $X$ n'a pas d'espérance.\n:::\n\n:::propriete\n• **Linéarité** : $E(aX + bY) = aE(X) + bE(Y)$, sans aucune hypothèse d'indépendance.\n• **Croissance** : si $X \\le Y$, alors $E(X) \\le E(Y)$.\n• **Transfert** : $E(g(X)) = \\sum g(x)\\,P(X = x)$, dès que cette série converge absolument.\n:::\n\n:::definition Variance et écart-type\n$V(X) = E\\left((X - E(X))^2\\right) = E(X^2) - E(X)^2$ et $\\sigma(X) = \\sqrt{V(X)}$. De plus $V(aX + b) = a^2V(X)$.\n:::\n\n:::exemple Un dé équilibré\n$E(X) = \\frac{1 + 2 + \\cdots + 6}{6} = \\frac{7}{2}$ et $E(X^2) = \\frac{91}{6}$. Donc $V(X) = \\frac{91}{6} - \\frac{49}{4} = \\frac{35}{12}$.\n:::\n\n:::question Pourquoi exiger la convergence **absolue** ?\nPour que la somme ne dépende pas de l'ordre dans lequel on énumère les valeurs. Une série semi-convergente change de somme quand on réordonne ses termes (théorème de réarrangement de Riemann).\n:::"
        },
        {
          "part": "III. Covariance et somme de variables",
          "content": "On suppose que $X$ et $Y$ admettent une variance.\n\n:::idee\nLa variance d'une somme n'est pas toujours la somme des variances. La covariance mesure l'écart : elle est positive si $X$ et $Y$ ont tendance à varier dans le même sens, négative dans le cas contraire.\n:::\n\n:::definition Covariance\n$$\\mathrm{Cov}(X, Y) = E\\big((X - E(X))(Y - E(Y))\\big) = E(XY) - E(X)E(Y).$$\n:::\n\n:::propriete\n• $\\mathrm{Cov}(X, X) = V(X)$, et la covariance est symétrique et bilinéaire.\n• $V(X + Y) = V(X) + V(Y) + 2\\,\\mathrm{Cov}(X, Y)$.\n• Si $X$ et $Y$ sont **indépendantes**, alors $E(XY) = E(X)E(Y)$, donc $\\mathrm{Cov}(X, Y) = 0$ et $V(X + Y) = V(X) + V(Y)$.\n:::\n\n:::demonstration\n1. On développe : $(X - E(X))(Y - E(Y)) = XY - E(X)Y - E(Y)X + E(X)E(Y)$. La linéarité de l'espérance donne la seconde expression.\n2. Soit $S = X + Y$. Alors $(S - E(S))^2 = (X - E(X))^2 + (Y - E(Y))^2 + 2(X - E(X))(Y - E(Y))$. On passe à l'espérance.\n3. Si $X$ et $Y$ sont indépendantes, $E(XY) = \\sum_{x, y}xy\\,P(X = x)P(Y = y) = E(X)E(Y)$ : la somme double se factorise.\n:::\n\n:::exemple Deux tirages sans remise\nUne urne contient 2 boules rouges et 3 noires. On tire deux boules sans remise. Soit $X_i = 1$ si la $i$-ième est rouge, $0$ sinon.\n\n• $P(X_i = 1) = \\frac{2}{5}$, donc $V(X_i) = \\frac{2}{5} \\times \\frac{3}{5} = \\frac{6}{25}$.\n• $E(X_1X_2) = \\frac{2}{5} \\times \\frac{1}{4} = \\frac{1}{10}$, donc $\\mathrm{Cov}(X_1, X_2) = \\frac{1}{10} - \\frac{4}{25} = -\\frac{3}{50}$.\n• $V(X_1 + X_2) = \\frac{12}{25} - \\frac{6}{50} = \\frac{9}{25}$.\n\nLa covariance est négative : tirer une rouge rend la suivante moins probable.\n:::\n\n:::contre-exemple Covariance nulle ne veut pas dire indépendance\n$X$ prend les valeurs $-1$, $0$, $1$ avec probabilité $\\frac{1}{3}$, et $Y = X^2$. Alors $E(XY) = E(X^3) = 0$ et $E(X) = 0$, donc $\\mathrm{Cov}(X, Y) = 0$. Pourtant $P(X = 0, Y = 1) = 0$ alors que $P(X = 0)P(Y = 1) = \\frac{2}{9}$.\n:::\n\n:::propriete Coefficient de corrélation\nSi $V(X)$ et $V(Y)$ sont non nulles, $\\rho(X, Y) = \\dfrac{\\mathrm{Cov}(X, Y)}{\\sigma(X)\\sigma(Y)}$ vérifie $-1 \\le \\rho \\le 1$.\n:::\n\n:::demonstration\nPour tout réel $t$, $V(X + tY) = t^2V(Y) + 2t\\,\\mathrm{Cov}(X, Y) + V(X) \\ge 0$. Ce trinôme en $t$ garde un signe constant, donc son discriminant est négatif ou nul : $\\mathrm{Cov}(X, Y)^2 \\le V(X)V(Y)$.\n:::\n\n:::question Que vaut $V(X + Y)$ quand $Y = -X$ ?\n$0$, car $X + Y = 0$. La formule le confirme : $\\mathrm{Cov}(X, -X) = -V(X)$, donc $V(X) + V(X) - 2V(X) = 0$. Ajouter les variances donnerait à tort $2V(X)$.\n:::"
        },
        {
          "part": "IV. Lois discrètes usuelles",
          "content": "On note $q = 1 - p$.\n\n| Loi | Ce qu'elle compte | $P(X = k)$ | $E(X)$ | $V(X)$ |\n|:---|:---|:---|:---|:---|\n| Bernoulli $\\mathcal{B}(p)$ | un succès ou un échec | $p$ si $k = 1$, $q$ si $k = 0$ | $p$ | $pq$ |\n| Binomiale $\\mathcal{B}(n, p)$ | les succès en $n$ épreuves | $\\binom{n}{k}p^kq^{n-k}$ | $np$ | $npq$ |\n| Géométrique $\\mathcal{G}(p)$ | le rang du premier succès | $q^{k-1}p$, $k \\ge 1$ | $\\frac{1}{p}$ | $\\frac{q}{p^2}$ |\n| Poisson $\\mathcal{P}(\\lambda)$ | des événements rares | $e^{-\\lambda}\\frac{\\lambda^k}{k!}$, $k \\ge 0$ | $\\lambda$ | $\\lambda$ |\n\n:::methode Justifier une loi binomiale\n1. On répète $n$ fois la même épreuve à deux issues.\n2. Les épreuves sont indépendantes.\n3. La probabilité de succès $p$ est la même à chaque fois.\n4. $X$ compte les succès. Alors, et alors seulement, $X$ suit la loi $\\mathcal{B}(n, p)$.\n:::\n\n:::exemple Retrouver espérance et variance sans calcul de somme\nUne variable de loi $\\mathcal{B}(n, p)$ s'écrit $X_1 + \\cdots + X_n$, avec des $X_i$ indépendantes de loi $\\mathcal{B}(p)$. La linéarité donne $E(X) = np$. L'indépendance donne $V(X) = npq$.\n:::\n\n:::propriete Absence de mémoire de la loi géométrique\n$P(X > n + k \\mid X > n) = P(X > k)$, car $P(X > k) = q^k$.\n:::\n\n:::remarque Fonction génératrice\nPour $X$ à valeurs dans $\\mathbb{N}$, $G_X(s) = E(s^X)$. Elle caractérise la loi, et $G_{X+Y} = G_XG_Y$ si $X$ et $Y$ sont indépendantes. Pour la loi de Poisson, $G_X(s) = e^{\\lambda(s - 1)}$.\n:::"
        },
        {
          "part": "V. Inégalités et loi des grands nombres",
          "content": ":::theoreme Trois inégalités\n• **Markov.** Si $X \\ge 0$ et $a > 0$ : $P(X \\ge a) \\le \\frac{E(X)}{a}$.\n• **Bienaymé-Tchebychev.** Pour $\\varepsilon > 0$ : $P(|X - E(X)| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$.\n• **Concentration.** Pour la moyenne $M_n$ de $n$ variables indépendantes de même loi, de variance $\\sigma^2$ : $P(|M_n - m| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\varepsilon^2}$.\n:::\n\nLa troisième tend vers $0$ quand $n \\to +\\infty$ : c'est la **loi faible des grands nombres**. Tout est démontré dans le théorème clé.\n\n:::exemple Taille d'un échantillon\nOn estime une proportion $p$ par la fréquence $F_n$. Comme $p(1 - p) \\le \\frac{1}{4}$ : $P(|F_n - p| \\ge 0{,}05) \\le \\frac{1}{4n \\times 0{,}0025} = \\frac{100}{n}$. Pour garantir un risque inférieur à $0{,}05$, il suffit de prendre $n \\ge 2000$.\n:::\n\n:::remarque Une inégalité souvent grossière\nPour $X$ de loi $\\mathcal{B}(100, \\frac{1}{2})$, Bienaymé-Tchebychev donne $P(|X - 50| \\ge 10) \\le 0{,}25$. La valeur exacte est environ $0{,}057$. En échange, l'inégalité vaut pour **toutes** les lois.\n:::"
        },
        {
          "part": "VI. Variables à densité : lois uniforme et exponentielle",
          "content": ":::definition\nUne **densité** est une fonction $f : \\mathbb{R} \\to \\mathbb{R}_+$, continue sauf en un nombre fini de points, telle que $\\int_{-\\infty}^{+\\infty}f = 1$. La variable $X$ a pour densité $f$ si $P(X \\le t) = \\int_{-\\infty}^tf(u)\\,du$ pour tout réel $t$.\n:::\n\nUne probabilité se lit comme une aire : $P(a \\le X \\le b) = \\int_a^bf$. En particulier, $P(X = t) = 0$ pour tout $t$. Là où $f$ est continue, $F_X' = f$.\n\n:::propriete Espérance et variance\nSi $\\int_{\\mathbb{R}}|t|f(t)\\,dt$ converge, $E(X) = \\int_{\\mathbb{R}}tf(t)\\,dt$. On a encore $V(X) = E(X^2) - E(X)^2$, avec $E(X^2) = \\int_{\\mathbb{R}}t^2f(t)\\,dt$ (théorème de transfert, admis ici).\n:::\n\n| Loi | Densité | $E(X)$ | $V(X)$ |\n|:---|:---|:---|:---|\n| Uniforme sur $[a ; b]$ | $\\frac{1}{b-a}$ sur $[a ; b]$, $0$ ailleurs | $\\frac{a+b}{2}$ | $\\frac{(b-a)^2}{12}$ |\n| Exponentielle $\\mathcal{E}(\\lambda)$ | $\\lambda e^{-\\lambda t}$ pour $t \\ge 0$, $0$ ailleurs | $\\frac{1}{\\lambda}$ | $\\frac{1}{\\lambda^2}$ |\n\n:::exemple\nSi $X$ suit la loi $\\mathcal{E}(1)$, $P(1 \\le X \\le 2) = \\int_1^2e^{-t}\\,dt = e^{-1} - e^{-2} \\approx 0{,}23$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 210\" width=\"420\" height=\"210\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Densité de la loi exponentielle de paramètre 1 : la courbe part de 1 et décroît vers 0. L'aire sous la courbe entre 1 et 2 est coloriée : c'est la probabilité que X soit compris entre 1 et 2, environ 0,23.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap04-m\" markerWidth=\"9\" markerHeight=\"8\" refX=\"8\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L9,4 L0,8 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><path d=\"M110 176.8 L110 123.4 L113.6 126 L117.1 128.5 L120.7 130.9 L124.3 133.1 L127.9 135.2 L131.4 137.3 L135 139.2 L138.6 141 L142.1 142.8 L145.7 144.4 L149.3 146 L152.9 147.5 L156.4 148.9 L160 150.3 L163.6 151.6 L167.1 152.8 L170.7 154 L174.3 155.1 L177.9 156.2 L181.4 157.2 L181.4 176.8 Z\" fill=\"var(--fig-orange, #b45309)\" fill-opacity=\"0.3\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><line x1=\"10\" y1=\"176.8\" x2=\"410\" y2=\"176.8\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap04-m)\"/><line x1=\"38.6\" y1=\"200\" x2=\"38.6\" y2=\"10\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap04-m)\"/><path d=\"M38.6 31.8 L46 46.1 L53.5 59 L60.9 70.7 L68.3 81.2 L75.8 90.6 L83.2 99.2 L90.7 106.8 L98.1 113.8 L105.5 120 L113 125.6 L120.4 130.7 L127.9 135.2 L135.3 139.4 L142.7 143.1 L150.2 146.4 L157.6 149.4 L165.1 152.1 L172.5 154.6 L179.9 156.8 L187.4 158.7 L194.8 160.5 L202.3 162.1 L209.7 163.6 L217.1 164.9 L224.6 166.1 L232 167.1 L239.5 168.1 L246.9 168.9 L254.3 169.7 L261.8 170.4 L269.2 171.1 L276.7 171.6 L284.1 172.1 L291.5 172.6 L299 173 L306.4 173.4 L313.9 173.7 L321.3 174 L328.8 174.3 L336.2 174.5 L343.6 174.8 L351.1 175 L358.5 175.1 L366 175.3 L373.4 175.5 L380.8 175.6 L388.3 175.7 L395.7 175.8\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"20.7\" y=\"36.1\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">1</text><text x=\"110\" y=\"194.2\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" text-anchor=\"middle\">1</text><text x=\"181.4\" y=\"194.2\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" text-anchor=\"middle\">2</text><text x=\"92.1\" y=\"86.9\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">densité f</text><text x=\"188.6\" y=\"130.4\" fill=\"var(--fig-orange, #b45309)\" font-size=\"14\" font-weight=\"700\">aire = P(1 ≤ X ≤ 2) ≈ 0,23</text><text x=\"399.3\" y=\"194.2\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">t</text></svg>\n\n:::propriete Absence de mémoire\nSi $X$ suit la loi $\\mathcal{E}(\\lambda)$, $P(X > t) = e^{-\\lambda t}$ pour $t \\ge 0$, donc $P(X > s + t \\mid X > s) = P(X > t)$ pour $s, t \\ge 0$.\n:::\n\n:::remarque L'analogue continu de la loi géométrique\nSi $X_n$ suit la loi $\\mathcal{G}\\left(\\frac{\\lambda}{n}\\right)$, alors $P\\left(\\frac{X_n}{n} > t\\right) \\to e^{-\\lambda t}$ pour tout $t \\ge 0$.\n:::\n\n:::question Une densité peut-elle dépasser 1 ?\nOui. Sur $[0 ; \\frac{1}{2}]$, la loi uniforme a pour densité $2$. Une densité n'est pas une probabilité : seule son intégrale en est une.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Inégalités de Markov et de Bienaymé-Tchebychev, loi faible des grands nombres",
        "statement": "Soit $X$ une variable aléatoire réelle discrète.\n\n• (i) Si $X$ est à valeurs positives et admet une espérance, alors pour tout $a > 0$, $P(X \\ge a) \\le \\frac{E(X)}{a}$.\n• (ii) Si $X$ admet une variance, alors pour tout $\\varepsilon > 0$, $P(|X - E(X)| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$.\n• (iii) Soient $X_1, \\dots, X_n$ indépendantes, de même loi, d'espérance $m$ et de variance $\\sigma^2$, et $M_n = \\frac{X_1 + \\cdots + X_n}{n}$. Pour tout $\\varepsilon > 0$, $P(|M_n - m| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\varepsilon^2}$, qui tend vers $0$.",
        "proof": "1. **Markov.** Les valeurs $x$ de $X$ sont positives. On sépare celles qui dépassent $a$ :\n$$E(X) = \\sum_{x \\ge a}xP(X = x) + \\sum_{x \\lt a}xP(X = x) \\ge \\sum_{x \\ge a}xP(X = x),$$\ncar la seconde somme est positive. Dans la somme restante, $x \\ge a$, donc $E(X) \\ge a\\sum_{x \\ge a}P(X = x) = aP(X \\ge a)$. On divise par $a > 0$.\n\n2. **Bienaymé-Tchebychev.** La variable $Y = (X - E(X))^2$ est positive et d'espérance $V(X)$. Comme $\\varepsilon > 0$, les événements $\\{|X - E(X)| \\ge \\varepsilon\\}$ et $\\{Y \\ge \\varepsilon^2\\}$ sont égaux. Markov, appliqué à $Y$ avec $a = \\varepsilon^2$, donne le résultat.\n\n3. **Moments de $M_n$.** Par linéarité, $E(M_n) = \\frac{1}{n}\\sum_{k=1}^{n}E(X_k) = m$. Par indépendance, $V(X_1 + \\cdots + X_n) = n\\sigma^2$, donc $V(M_n) = \\frac{n\\sigma^2}{n^2} = \\frac{\\sigma^2}{n}$.\n\n4. **Conclusion.** Bienaymé-Tchebychev, appliqué à $M_n$, donne $P(|M_n - m| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\varepsilon^2}$. Ce majorant tend vers $0$."
      },
      "developments": [
        "**Approximation de la loi binomiale par la loi de Poisson (niveau L1-L2).** Si $np_n \\to \\lambda > 0$, alors pour tout entier $k$, $\\binom{n}{k}p_n^k(1-p_n)^{n-k} \\to e^{-\\lambda}\\frac{\\lambda^k}{k!}$. Preuve par équivalents, avec $\\ln(1 - p_n) \\sim -p_n$. Interprétation : loi des événements rares.",
        "**Caractérisation de la loi géométrique par l'absence de mémoire (niveau L1).** $X$ est à valeurs dans $\\mathbb{N}^{\\ast}$, avec $P(X > k) > 0$ et $P(X > n + k \\mid X > n) = P(X > k)$ pour tous $n, k \\in \\mathbb{N}$. Alors $u_k = P(X > k)$ vérifie $u_{n+k} = u_nu_k$, donc $u_k = u_1^k$. Ainsi $X$ suit la loi $\\mathcal{G}(p)$ avec $p = P(X = 1)$.",
        "**Problème du collectionneur (niveau L1, abordable en terminale).** Le nombre $T_n$ de tirages nécessaires pour obtenir les $n$ vignettes est une somme de variables géométriques de paramètres $\\frac{n-k}{n}$, $0 \\le k \\le n - 1$. D'où $E(T_n) = n\\sum_{k=1}^{n}\\frac{1}{k} \\sim n\\ln n$.",
        "**Loi faible des grands nombres et estimation (niveau terminale).** Avec Bienaymé-Tchebychev et $p(1-p) \\le \\frac{1}{4}$, déterminer une taille d'échantillon garantissant $P(|F_n - p| \\ge 0{,}05) \\le 0{,}05$ : $n \\ge 2000$ convient.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** Deux joueurs lancent chacun un dé équilibré, en même temps, jusqu'à obtenir un 6. On note $X$ et $Y$ les nombres de lancers nécessaires au premier et au second joueur, $p = \\frac{1}{6}$ et $q = 1 - p$.\n1. Donner la loi de $X$, puis $P(X > k)$ pour $k \\in \\mathbb{N}$.\n2. Soit $Z = \\min(X, Y)$. Déterminer la loi de $Z$ et son espérance.\n3. Calculer la probabilité que les deux joueurs obtiennent leur premier 6 au même lancer.\n\n:::demonstration Résolution\n1. $X$ est le rang du premier succès dans une suite d'épreuves de Bernoulli indépendantes : $X$ suit la loi $\\mathcal{G}(p)$. L'événement $\\{X > k\\}$ signifie « $k$ échecs d'abord », donc $P(X > k) = q^k$.\n2. $\\{Z > k\\} = \\{X > k\\} \\cap \\{Y > k\\}$. Par indépendance, $P(Z > k) = q^{2k}$. Donc $P(Z = k) = q^{2(k-1)} - q^{2k} = (q^2)^{k-1}(1 - q^2)$ : $Z$ suit la loi $\\mathcal{G}(1 - q^2)$. Avec $q = \\frac{5}{6}$, $1 - q^2 = \\frac{11}{36}$ et $E(Z) = \\frac{36}{11}$.\n3. Les événements $\\{X = k\\} \\cap \\{Y = k\\}$, $k \\ge 1$, sont disjoints :\n$$P(X = Y) = \\sum_{k \\ge 1}p^2q^{2(k-1)} = \\frac{p^2}{1 - q^2} = \\frac{1/36}{11/36} = \\frac{1}{11}.$$\n:::\n\n**Notion en jeu.** Loi géométrique, et indépendance de variables aléatoires discrètes. La fonction $k \\mapsto P(X > k)$ est l'outil naturel pour un minimum.\n\n**Notions connexes.** Séries géométriques, absence de mémoire, loi du maximum, loi exponentielle (analogue continu), simulation en Python.\n\n**Questions probables du jury :**\n\n:::question Démontrez que $E(X) = \\frac{1}{p}$.\n$E(X) = \\sum_{k \\ge 0}P(X > k) = \\sum_{k \\ge 0}q^k = \\frac{1}{1 - q} = \\frac{1}{p}$. La première égalité vient de $X = \\sum_{k \\ge 0}\\mathbf{1}_{X > k}$ ; les termes sont positifs, on peut échanger les sommes.\n:::\n\n:::question Le maximum de $X$ et $Y$ suit-il aussi une loi géométrique ?\nNon. Par indépendance, $P(\\max(X, Y) \\le k) = (1 - q^k)^2$, donc $P(\\max(X, Y) > k) = 2q^k - q^{2k}$. Ce n'est pas une suite géométrique.\n:::\n\n:::question Le résultat de la question 2 était-il prévisible ?\nOui. À chaque tour, il y a « au moins un 6 sur deux dés » avec probabilité $1 - \\left(\\frac{5}{6}\\right)^2 = \\frac{11}{36}$. $Z$ est le rang du premier tour où cela arrive.\n:::"
      ],
      "juryTips": [
        "Une variable discrète n'admet pas toujours d'espérance : la loi $P(X = k) = \\frac{1}{k(k+1)}$ en est l'exemple le plus simple.",
        "L'additivité de la variance n'est pas automatique : $V(X + Y) = V(X) + V(Y)$ équivaut à $\\mathrm{Cov}(X, Y) = 0$. L'indépendance suffit, elle n'est pas nécessaire.",
        "L'inégalité de Bienaymé-Tchebychev est souvent grossière. Le jury attend que l'on sache commenter l'écart avec la valeur exacte.",
        "Ne confondez pas une épreuve de Bernoulli et une loi binomiale. Pour la seconde, citez le nombre d'épreuves, leur indépendance et la probabilité commune.",
        "Situer la notion : en première et en spécialité de terminale, les variables sont définies sur un univers fini et la loi est donnée par un tableau. Le passage au dénombrable, avec les lois géométrique et de Poisson, rend nécessaires les séries et la convergence absolue.",
        "Si vous parlez de « tribu », sachez la définir : le jury le demandera."
      ],
      "recap": [
        "Loi de $X$ : les nombres $P(X = x)$, positifs et de somme $1$.",
        "$E(X) = \\sum xP(X = x)$ si la série converge absolument ; l'espérance est toujours linéaire.",
        "$V(X) = E(X^2) - E(X)^2$ et $V(aX + b) = a^2V(X)$.",
        "$\\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ et $V(X + Y) = V(X) + V(Y) + 2\\,\\mathrm{Cov}(X, Y)$.",
        "Indépendance implique covariance nulle ; la réciproque est fausse.",
        "$\\mathcal{B}(n, p)$ : $np$ et $npq$. $\\mathcal{G}(p)$ : $\\frac{1}{p}$ et $\\frac{q}{p^2}$. $\\mathcal{P}(\\lambda)$ : $\\lambda$ et $\\lambda$.",
        "$P(|X - E(X)| \\ge \\varepsilon) \\le \\frac{V(X)}{\\varepsilon^2}$ ; pour une moyenne, $\\frac{\\sigma^2}{n\\varepsilon^2}$.",
        "Densité : $P(a \\le X \\le b) = \\int_a^bf$. Loi $\\mathcal{E}(\\lambda)$ : $P(X > t) = e^{-\\lambda t}$, espérance $\\frac{1}{\\lambda}$."
      ]
    },
    {
      "id": "capes-05",
      "num": "Compl. 05",
      "title": "Espaces préhilbertiens réels, orthogonalité et projections orthogonales",
      "domain": "Géométrie & Algèbre",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Longueur, angle droit, plus courte distance : ces idées viennent de la géométrie. Un produit scalaire permet de les utiliser partout, même pour des polynômes ou des fonctions.\n\n**Le fil conducteur de la fiche :** la projection orthogonale. Elle donne le point le plus proche, donc des distances et des approximations (parties I à III). On étudie ensuite les transformations qui conservent les longueurs, d'abord vectorielles, puis affines (parties IV et V).",
      "prerequis": [
        {
          "id": "L2-PRE",
          "pour": "produit scalaire, orthogonalité et procédé de Gram-Schmidt"
        },
        {
          "id": "L2-SYM",
          "pour": "matrices orthogonales, matrices symétriques et théorème spectral"
        },
        {
          "id": "L1-APP",
          "pour": "projecteurs, symétries, noyau et image"
        },
        {
          "id": "L1-GEO",
          "pour": "géométrie euclidienne plane et barycentres"
        },
        {
          "id": "capes-11",
          "pour": "le même sujet au niveau du lycée"
        },
        {
          "id": "capes-12",
          "pour": "isométries et similitudes par les nombres complexes"
        }
      ],
      "prerequisites": [
        "Au concours : produit scalaire, bases orthonormées, projections orthogonales, orientation, isométries vectorielles en dimension 2 et 3, applications affines usuelles et isométries affines du plan sont tous au programme des écrits de la voie bac + 3. À l'écrit 2026, la définition d'une forme positive a été mal maîtrisée : elle exige $\\langle x, x \\rangle \\ge 0$, pas $\\langle x, y \\rangle \\ge 0$.",
        "Situation dans les programmes : théorème de Pythagore et distance d'un point à une droite au collège ; produit scalaire dans le plan en première ; produit scalaire dans l'espace et projeté orthogonal en terminale spécialité.",
        "Formes bilinéaires symétriques, sous-espaces supplémentaires, dimension.",
        "Barycentres : la partie V montre qu'une application affine les conserve ; le complément 08 utilise les barycentres à coefficients positifs pour définir la convexité."
      ],
      "plan": [
        {
          "part": "I. Produit scalaire et norme euclidienne",
          "content": ":::definition\nUn **produit scalaire** sur un $\\mathbb{R}$-espace vectoriel $E$ est une forme bilinéaire $\\langle \\cdot, \\cdot \\rangle$ qui est :\n• **symétrique** : $\\langle x, y \\rangle = \\langle y, x \\rangle$ ;\n• **définie positive** : $\\langle x, x \\rangle > 0$ pour tout $x \\neq 0$.\n\nLa **norme** associée est $\\|x\\| = \\sqrt{\\langle x, x \\rangle}$. Un espace **euclidien** est un tel espace de dimension finie.\n:::\n\n:::exemple Trois produits scalaires\n• Sur $\\mathbb{R}^n$ : $\\langle x, y \\rangle = x_1y_1 + \\cdots + x_ny_n$.\n• Sur $\\mathcal{M}_n(\\mathbb{R})$ : $\\langle A, B \\rangle = \\mathrm{tr}(A^{\\top}B)$, somme des produits des coefficients.\n• Sur $\\mathcal{C}([a ; b], \\mathbb{R})$ : $\\langle f, g \\rangle = \\int_a^bfg$. Il est défini positif car une fonction **continue** positive d'intégrale nulle est nulle.\n:::\n\n:::theoreme Inégalité de Cauchy-Schwarz\n$|\\langle x, y \\rangle| \\le \\|x\\|\\,\\|y\\|$, avec égalité si et seulement si $x$ et $y$ sont liés.\n:::\n\n:::demonstration\n1. Si $y = 0$, les deux membres sont nuls. Supposons $y \\neq 0$.\n2. Pour tout réel $t$ : $\\|x + ty\\|^2 = t^2\\|y\\|^2 + 2t\\langle x, y \\rangle + \\|x\\|^2 \\ge 0$.\n3. Ce trinôme en $t$ ne change pas de signe, donc son discriminant $4\\langle x, y \\rangle^2 - 4\\|x\\|^2\\|y\\|^2$ est négatif ou nul. C'est l'inégalité.\n4. Il y a égalité si et seulement si le trinôme a une racine $t_0$, c'est-à-dire $x + t_0y = 0$ : les vecteurs sont liés.\n:::\n\n:::exemple\nDans $\\mathbb{R}^3$, $x = (1, 2, 2)$ et $y = (2, 1, 2)$ : $\\langle x, y \\rangle = 8$ et $\\|x\\|\\,\\|y\\| = 3 \\times 3 = 9$.\n:::\n\n:::propriete Quatre identités\n• **Inégalité triangulaire** : $\\|x + y\\| \\le \\|x\\| + \\|y\\|$, avec égalité si et seulement si $x$ et $y$ sont positivement liés.\n• **Pythagore** : $\\langle x, y \\rangle = 0$ si et seulement si $\\|x + y\\|^2 = \\|x\\|^2 + \\|y\\|^2$.\n• **Polarisation** : $\\langle x, y \\rangle = \\frac{1}{4}\\left(\\|x + y\\|^2 - \\|x - y\\|^2\\right)$.\n• **Parallélogramme** : $\\|x + y\\|^2 + \\|x - y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$.\n:::\n\n:::question On trouve deux vecteurs tels que $\\varphi(x, y) < 0$. La forme $\\varphi$ est-elle non positive ?\nOn ne peut rien conclure. « Positive » porte sur $\\varphi(x, x)$ : dans $\\mathbb{R}^2$, $\\langle (1, 0), (-1, 0) \\rangle = -1$ et pourtant le produit scalaire usuel est défini positif.\n:::"
        },
        {
          "part": "II. Orthogonalité et bases orthonormées",
          "content": ":::definition\n$x$ et $y$ sont **orthogonaux** si $\\langle x, y \\rangle = 0$. L'orthogonal d'une partie $A$ est $A^{\\perp} = \\{x \\in E : \\langle x, a \\rangle = 0 \\text{ pour tout } a \\in A\\}$. C'est toujours un sous-espace vectoriel.\n:::\n\n:::propriete\nUne famille orthogonale de vecteurs non nuls est libre.\n:::\n\n:::demonstration\nSi $\\lambda_1x_1 + \\cdots + \\lambda_px_p = 0$, on fait le produit scalaire avec $x_k$ : il reste $\\lambda_k\\|x_k\\|^2 = 0$. Comme $x_k \\neq 0$, $\\lambda_k = 0$.\n:::\n\n:::theoreme Procédé de Gram-Schmidt\nPour toute famille libre $(x_1, \\dots, x_p)$, il existe une unique famille orthonormée $(e_1, \\dots, e_p)$ telle que, pour tout $k$ : $\\mathrm{Vect}(e_1, \\dots, e_k) = \\mathrm{Vect}(x_1, \\dots, x_k)$ et $\\langle e_k, x_k \\rangle > 0$.\n:::\n\nOn retranche à $x_k$ sa projection sur $\\mathrm{Vect}(e_1, \\dots, e_{k-1})$, puis on divise par la norme. Tout espace euclidien a donc une base orthonormée.\n\n:::propriete Calculer dans une base orthonormée\n$x = \\sum \\langle x, e_i \\rangle e_i$ et $\\|x\\|^2 = \\sum \\langle x, e_i \\rangle^2$.\n:::\n\n:::exemple Avec des polynômes\nSur $\\mathbb{R}_2[X]$, $\\langle P, Q \\rangle = \\int_{-1}^{1}PQ$. En orthonormalisant $(1, X, X^2)$, on trouve $\\frac{1}{\\sqrt{2}}$, puis $\\sqrt{\\frac{3}{2}}\\,X$, puis $\\sqrt{\\frac{5}{8}}\\,(3X^2 - 1)$.\n:::"
        },
        {
          "part": "III. Projection orthogonale et meilleure approximation",
          "content": ":::theoreme\nSoit $F$ un sous-espace de **dimension finie** d'un espace préhilbertien $E$, et $(e_1, \\dots, e_p)$ une base orthonormée de $F$. Alors :\n• $E = F \\oplus F^{\\perp}$ ;\n• la projection orthogonale est $p_F(x) = \\sum_{i=1}^{p}\\langle x, e_i \\rangle e_i$ ;\n• $p_F(x)$ est l'unique point de $F$ le plus proche de $x$ ;\n• $d(x, F)^2 = \\|x\\|^2 - \\sum_{i=1}^{p}\\langle x, e_i \\rangle^2$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 230\" width=\"420\" height=\"230\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Projection orthogonale d'un vecteur x sur un plan F. Le pied de la perpendiculaire est p(x). Un autre point z du plan est plus loin de x : le triangle x, p(x), z est rectangle en p(x).\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap05-b\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-bleu, #2563eb)\"/></marker><marker id=\"cap05-r\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-rouge, #dc2626)\"/></marker></defs><path d=\"M20 200 L290 200 L400 120 L130 120 Z\" fill=\"var(--fig-bleu, #2563eb)\" fill-opacity=\"0.1\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><line x1=\"110\" y1=\"175\" x2=\"230\" y2=\"155\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" marker-end=\"url(#cap05-b)\"/><line x1=\"110\" y1=\"175\" x2=\"230\" y2=\"30\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\" marker-end=\"url(#cap05-r)\"/><line x1=\"230\" y1=\"38\" x2=\"230\" y2=\"153\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"2.5\"/><line x1=\"230\" y1=\"155\" x2=\"315\" y2=\"165\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"230\" y1=\"32\" x2=\"315\" y2=\"165\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path d=\"M230 141 L243 143 L243 157\" fill=\"none\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><circle cx=\"110\" cy=\"175\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\"/><circle cx=\"230\" cy=\"155\" r=\"3.5\" fill=\"var(--fig-bleu, #2563eb)\"/><circle cx=\"230\" cy=\"30\" r=\"3.5\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"315\" cy=\"165\" r=\"3.5\" fill=\"var(--fig-orange, #b45309)\"/><text x=\"95\" y=\"192\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\">0</text><text x=\"238\" y=\"28\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">x</text><text x=\"205\" y=\"178\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">p(x)</text><text x=\"323\" y=\"170\" fill=\"var(--fig-orange, #b45309)\" font-size=\"14\" font-weight=\"700\">z</text><text x=\"376\" y=\"118\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\">F</text><text x=\"222\" y=\"141\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\">d(x, F)</text><text x=\"283\" y=\"92\" fill=\"var(--fig-orange, #b45309)\" font-size=\"14\">plus long</text></svg>\n\nLa preuve est celle du théorème clé. Elle donne aussi l'inégalité de Bessel : $\\sum \\langle x, e_i \\rangle^2 \\le \\|x\\|^2$.\n\n:::exemple Distance à un plan\nDans $\\mathbb{R}^3$, si $F$ a pour équation $ax + by + cz = 0$, alors $F^{\\perp}$ est dirigé par $n = (a, b, c)$. Donc $p_F(v) = v - \\frac{\\langle v, n \\rangle}{\\|n\\|^2}n$ et $d(v, F) = \\frac{|\\langle v, n \\rangle|}{\\|n\\|}$.\n:::\n\n:::exemple Un minimum sans dériver\n$\\min_{a, b \\in \\mathbb{R}}\\int_0^1(x^2 - ax - b)^2\\,dx$ est le carré de la distance de $X^2$ à $\\mathrm{Vect}(1, X)$. Le minimum est atteint quand $X^2 - aX - b$ est orthogonal à $1$ et à $X$ :\n$$\\frac{1}{3} = \\frac{a}{2} + b, \\qquad \\frac{1}{4} = \\frac{a}{3} + \\frac{b}{2}.$$\nOn trouve $a = 1$ et $b = -\\frac{1}{6}$. Le minimum vaut $\\frac{1}{180}$.\n:::\n\nLa droite des moindres carrés en statistique est un autre exemple : on projette le vecteur $(y_1, \\dots, y_n)$ sur un plan.\n\n:::contre-exemple En dimension infinie, $E = F \\oplus F^{\\perp}$ peut être faux\nDans $\\mathbb{R}[X]$ avec $\\langle P, Q \\rangle = \\sum_kp_kq_k$, l'hyperplan $F = \\{P : P(1) = 0\\}$ vérifie $F^{\\perp} = \\{0\\}$. Donc $F \\oplus F^{\\perp} = F \\neq E$ et $F^{\\perp\\perp} = E \\neq F$.\n:::\n\n:::question Pourquoi ce contre-exemple ne contredit-il pas le théorème ?\nParce que $F$ y est de dimension infinie. La preuve utilise une base orthonormée **finie** de $F$ pour écrire $p_F(x)$ : c'est exactement ce qui manque ici.\n:::"
        },
        {
          "part": "IV. Orientation et isométries vectorielles",
          "content": "$E$ est ici un espace euclidien de dimension $n$.\n\n:::definition\nUne **isométrie vectorielle** est un endomorphisme $u$ tel que $\\|u(x)\\| = \\|x\\|$ pour tout $x$.\n:::\n\n:::propriete Quatre façons de le dire\nLes affirmations suivantes sont équivalentes :\n• $u$ conserve la norme ;\n• $u$ conserve le produit scalaire (par polarisation) ;\n• $u$ transforme une base orthonormée en une base orthonormée ;\n• la matrice $A$ de $u$ dans une base orthonormée vérifie $A^{\\top}A = I_n$.\n:::\n\nDonc $\\det(A)^2 = 1$ et $\\det u = \\pm 1$. Les isométries forment le groupe orthogonal $\\mathrm{O}(E)$. Celles de déterminant $1$, les **rotations**, forment le sous-groupe $\\mathrm{SO}(E)$.\n\n:::definition Orientation\nDeux bases ont la même orientation si le déterminant de la matrice de passage est strictement positif. Orienter $E$, c'est choisir l'une des deux classes : ses bases sont dites **directes**. Les rotations conservent l'orientation.\n:::\n\n### Dimension 2\n\n:::theoreme\nDans une base orthonormée directe, une isométrie du plan a l'une des deux matrices suivantes.\n$$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix} \\qquad \\begin{pmatrix} \\cos\\theta & \\sin\\theta \\\\ \\sin\\theta & -\\cos\\theta \\end{pmatrix}$$\n• À gauche ($\\det = 1$) : la **rotation** d'angle $\\theta$.\n• À droite ($\\det = -1$) : la **réflexion** d'axe dirigé par $\\left(\\cos\\frac{\\theta}{2} ; \\sin\\frac{\\theta}{2}\\right)$.\n:::\n\n:::exemple\n$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ a pour déterminant $-1$, avec $\\theta = \\frac{\\pi}{2}$ : c'est la réflexion d'axe dirigé par $\\left(\\cos\\frac{\\pi}{4} ; \\sin\\frac{\\pi}{4}\\right)$, la droite $y = x$.\n:::\n\nLes angles s'ajoutent : $R_\\theta R_\\varphi = R_{\\theta + \\varphi}$, donc $\\mathrm{SO}(2)$ est commutatif. Toute rotation du plan est la composée de deux réflexions.\n\n### Dimension 3\n\n:::theoreme\n• Une rotation $u \\neq \\mathrm{id}$ a pour **axe** la droite $D = \\mathrm{Ker}(u - \\mathrm{id})$. Dans une base orthonormée directe dont le premier vecteur dirige $D$, sa matrice est\n$$\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}, \\quad \\text{donc } \\mathrm{tr}\\,u = 1 + 2\\cos\\theta.$$\n• Une isométrie de déterminant $-1$ est la composée d'une rotation d'axe $D$ et de la réflexion par rapport au plan $D^{\\perp}$. Les réflexions et $-\\mathrm{id}$ en sont des cas particuliers.\n:::\n\n:::exemple Reconnaître une rotation\n$A = \\begin{pmatrix} 0 & 0 & 1 \\\\ 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{pmatrix}$ envoie $e_1 \\mapsto e_2 \\mapsto e_3 \\mapsto e_1$. Ses colonnes sont orthonormées et $\\det A = 1$ : c'est une rotation. Son axe est dirigé par $(1, 1, 1)$. Comme $\\mathrm{tr}\\,A = 0$, $\\cos\\theta = -\\frac{1}{2}$ : l'angle est $\\pm\\frac{2\\pi}{3}$.\n:::\n\n:::question La trace donne-t-elle le signe de l'angle ?\nNon, elle ne donne que $\\cos\\theta$. Le signe dépend de l'orientation choisie sur l'axe : si on remplace le vecteur directeur par son opposé, $\\theta$ devient $-\\theta$.\n:::"
        },
        {
          "part": "V. Applications affines et isométries du plan",
          "content": ":::definition Application affine\n$f$ est affine s'il existe une application **linéaire** $\\vec{f}$, sa partie linéaire, telle que $f(M) = f(O) + \\vec{f}(\\overrightarrow{OM})$ pour tout point $M$. Cette propriété ne dépend pas du point $O$. En repère : $X' = AX + B$.\n:::\n\n:::propriete\nUne application affine conserve les **barycentres** : si $G$ est le barycentre des $(A_i, \\lambda_i)$, alors $f(G)$ est celui des $(f(A_i), \\lambda_i)$. Elle conserve donc les milieux, l'alignement et le parallélisme.\n:::\n\n**Exemples usuels.**\n\n• **Translation** : $\\vec{f} = \\mathrm{id}$.\n• **Homothétie** : $\\vec{f} = k\\,\\mathrm{id}$, avec $k \\notin \\{0 ; 1\\}$. Il y a un unique point fixe $\\Omega$, et $\\overrightarrow{\\Omega f(M)} = k\\,\\overrightarrow{\\Omega M}$.\n• **Projection** sur un sous-espace affine, parallèlement à un supplémentaire de sa direction : $f \\circ f = f$.\n• **Symétrie** : $f \\circ f = \\mathrm{id}$. Le milieu de $M$ et $f(M)$ est le projeté de $M$.\n\n:::definition Isométrie affine\nC'est une application affine dont la partie linéaire est une isométrie vectorielle. Elle conserve les distances. Réciproquement, toute application qui conserve les distances est affine.\n:::\n\n:::theoreme Classification des isométries du plan\n\n| Partie linéaire | Points fixes | Nature |\n|:---|:---|:---|\n| identité | tous ou aucun | translation |\n| rotation d'angle $\\theta \\not\\equiv 0$ | un seul, $\\Omega$ | rotation de centre $\\Omega$, d'angle $\\theta$ |\n| réflexion | une droite | réflexion d'axe cette droite |\n| réflexion | aucun | symétrie glissée |\n:::\n\nUne **symétrie glissée** est la composée $t_{\\vec{v}} \\circ s_{\\mathcal{D}}$, où $\\vec{v} \\neq \\vec{0}$ dirige $\\mathcal{D}$. Cette écriture est unique et les deux facteurs commutent.\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 190\" width=\"420\" height=\"190\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Symétrie glissée. Un triangle T est réfléchi par rapport à une droite horizontale D, puis l'image est translatée le long de D. Le triangle final f(T) est de l'autre côté de D, décalé vers la droite.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap05b-v\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-vert, #047857)\"/></marker></defs><line x1=\"15\" y1=\"95\" x2=\"405\" y2=\"95\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><path d=\"M60 80 L120 80 L60 35 Z\" fill=\"var(--fig-bleu, #2563eb)\" fill-opacity=\"0.15\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M60 110 L120 110 L60 155 Z\" fill=\"none\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" stroke-linejoin=\"round\"/><path d=\"M260 110 L320 110 L260 155 Z\" fill=\"var(--fig-rouge, #dc2626)\" fill-opacity=\"0.15\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"130\" y1=\"132\" x2=\"250\" y2=\"132\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"2.5\" marker-end=\"url(#cap05b-v)\"/><text x=\"188\" y=\"150\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">v</text><text x=\"395\" y=\"88\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D</text><text x=\"128\" y=\"60\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">T</text><text x=\"75\" y=\"178\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">s(T)</text><text x=\"330\" y=\"135\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">f(T)</text></svg>\n\n:::demonstration Pourquoi une rotation affine a un seul centre\n1. En repère, $f$ s'écrit $X' = R_\\theta X + B$. Un point fixe vérifie $(I_2 - R_\\theta)X = B$.\n2. $\\det(I_2 - R_\\theta) = (1 - \\cos\\theta)^2 + \\sin^2\\theta = 2 - 2\\cos\\theta$, non nul car $\\theta \\not\\equiv 0 \\pmod{2\\pi}$.\n3. Le système a donc une unique solution : c'est le centre.\n:::\n\n:::exemple Trois applications à reconnaître\n• $(x, y) \\mapsto (1 - y, x)$ : partie linéaire de rotation d'angle $\\frac{\\pi}{2}$. Point fixe : $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$. C'est une rotation.\n• $(x, y) \\mapsto (y + 1, x - 1)$ : partie linéaire de réflexion. Points fixes : la droite $y = x - 1$. C'est une réflexion.\n• $(x, y) \\mapsto (y + 1, x + 1)$ : partie linéaire de réflexion, aucun point fixe. C'est la symétrie glissée d'axe $y = x$ et de vecteur $(1, 1)$.\n:::\n\nLes **déplacements** (déterminant $1$) sont les translations et les rotations. Les **antidéplacements** sont les réflexions et les symétries glissées.\n\n:::remarque Similitudes\nUne similitude est la composée d'une isométrie et d'une homothétie. En écriture complexe : $z \\mapsto az + b$ ou $z \\mapsto a\\bar{z} + b$, avec $a \\neq 0$ (leçon 12).\n:::\n\n:::question Que donne la composée de deux réflexions d'axes parallèles ?\nLa partie linéaire est $\\vec{s} \\circ \\vec{s} = \\mathrm{id}$ : c'est une translation. Son vecteur est orthogonal aux axes, et vaut deux fois le vecteur qui mène du premier axe au second.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Projection orthogonale sur un sous-espace de dimension finie",
        "statement": "Soit $E$ un espace préhilbertien réel et $F$ un sous-espace vectoriel de dimension finie $p \\ge 1$, muni d'une base orthonormée $(e_1, \\dots, e_p)$ (elle existe par le procédé de Gram-Schmidt).\n\n• (i) $E = F \\oplus F^{\\perp}$.\n• (ii) Pour tout $x \\in E$, le vecteur $p_F(x) = \\sum_{i=1}^{p}\\langle x, e_i \\rangle e_i$ est l'unique $y \\in F$ tel que $\\|x - y\\| = \\inf_{z \\in F}\\|x - z\\|$.\n• (iii) $d(x, F)^2 = \\|x\\|^2 - \\sum_{i=1}^{p}\\langle x, e_i \\rangle^2$.",
        "proof": "1. **Intersection.** Si $x \\in F \\cap F^{\\perp}$, alors $\\langle x, x \\rangle = 0$, donc $x = 0$ car le produit scalaire est défini positif.\n\n2. **Décomposition.** Soit $x \\in E$ et $y = \\sum_{i=1}^{p}\\langle x, e_i \\rangle e_i \\in F$. Pour tout $j$, $\\langle x - y, e_j \\rangle = \\langle x, e_j \\rangle - \\langle x, e_j \\rangle = 0$. Par linéarité, $x - y \\in F^{\\perp}$. Ainsi $x = y + (x - y)$ et $E = F + F^{\\perp}$, somme directe par l'étape 1.\n\n3. **Minimisation.** Pour $z \\in F$, $x - z = (x - y) + (y - z)$, avec $x - y \\in F^{\\perp}$ et $y - z \\in F$. Par Pythagore,\n$$\\|x - z\\|^2 = \\|x - y\\|^2 + \\|y - z\\|^2 \\ge \\|x - y\\|^2.$$\nIl y a égalité si et seulement si $z = y$. L'infimum est donc atteint, uniquement en $y = p_F(x)$.\n\n4. **Distance.** Par Pythagore, $\\|x\\|^2 = \\|y\\|^2 + \\|x - y\\|^2$. Or $\\|y\\|^2 = \\sum_{i=1}^{p}\\langle x, e_i \\rangle^2$, car la famille $(e_i)$ est orthonormée. D'où (iii).\n\n5. **Remarque.** La dimension finie sert à disposer d'une base orthonormée finie de $F$. Sans elle, (i) peut être fausse (partie III)."
      },
      "developments": [
        "**Inégalité de Cauchy-Schwarz et cas d'égalité (niveau L1).** Preuve par le signe du trinôme $t \\mapsto \\|x + ty\\|^2$, puis applications : $\\left(\\sum_{i=1}^{n}a_i\\right)^2 \\le n\\sum_{i=1}^{n}a_i^2$ et $\\left(\\int_0^1 f\\right)^2 \\le \\int_0^1 f^2$ pour $f$ continue.",
        "**Droite des moindres carrés (niveau L2, lien avec la statistique du lycée).** Projection orthogonale de $(y_1, \\dots, y_n)$ sur $\\mathrm{Vect}\\left((1, \\dots, 1), (x_1, \\dots, x_n)\\right)$, équations normales, et formules $a = \\frac{\\mathrm{cov}(x, y)}{V(x)}$ et $b = \\bar{y} - a\\bar{x}$.",
        "**Polynômes de Legendre (niveau L2-L3).** Procédé de Gram-Schmidt appliqué à $(1, X, X^2, \\dots)$ pour $\\langle P, Q \\rangle = \\int_{-1}^{1}PQ$ ; identification avec les dérivées $n$-ièmes de $(X^2 - 1)^n$ à un facteur près ; preuve que le polynôme de degré $n$ a $n$ racines simples dans $]-1 ; 1[$.",
        "**Déterminant de Gram (niveau L2).** Pour une base quelconque $(f_1, \\dots, f_p)$ de $F$, $d(x, F)^2 = \\frac{G(f_1, \\dots, f_p, x)}{G(f_1, \\dots, f_p)}$, où $G$ désigne le déterminant de la matrice des produits scalaires.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** $\\mathbb{R}^3$ est muni de son produit scalaire usuel. Soit $P$ le plan d'équation $x + 2y - 2z = 0$ et $n = (1, 2, -2)$.\n1. Donner la matrice, dans la base canonique, de la projection orthogonale $p$ sur $P$.\n2. Calculer $p(v)$ et la distance de $v = (3, 0, -3)$ à $P$.\n3. Soit $s$ la réflexion de plan $P$. Donner sa matrice et vérifier que $\\|s(v)\\| = \\|v\\|$.\n4. Quelle est la nature de $-s$ ?\n\n:::demonstration Résolution\n1. $\\|n\\|^2 = 9$ et $p(w) = w - \\frac{\\langle w, n \\rangle}{9}n$. En l'appliquant aux trois vecteurs de la base canonique :\n$$M_p = \\frac{1}{9}\\begin{pmatrix} 8 & -2 & 2 \\\\ -2 & 5 & 4 \\\\ 2 & 4 & 5 \\end{pmatrix}.$$\n2. $\\langle v, n \\rangle = 3 + 6 = 9$, donc $p(v) = v - n = (2, -2, -1)$. Contrôle : $2 - 4 + 2 = 0$. La distance est $\\|v - p(v)\\| = \\|n\\| = 3$.\n3. $s = 2p - \\mathrm{id}$, donc\n$$M_s = \\frac{1}{9}\\begin{pmatrix} 7 & -4 & 4 \\\\ -4 & 1 & 8 \\\\ 4 & 8 & 1 \\end{pmatrix}.$$\nEt $s(v) = v - 2n = (1, -4, 1)$, avec $\\|s(v)\\|^2 = 18 = \\|v\\|^2$.\n4. $-s$ envoie $n$ sur $n$ et tout $w \\in P$ sur $-w$. C'est la rotation d'angle $\\pi$ autour de la droite dirigée par $n$. Contrôle : $\\det(-s) = -\\det(s) = 1$ et $\\mathrm{tr}(-s) = -1 = 1 + 2\\cos\\pi$.\n:::\n\n**Notion en jeu.** Projection orthogonale sur un sous-espace : elle réalise la distance au sous-espace, et elle permet d'écrire les réflexions.\n\n**Notions connexes.** Distance d'un point à un plan (terminale), projecteurs, matrices symétriques et orthogonales, isométries de l'espace, moindres carrés.\n\n**Questions probables du jury :**\n\n:::question Pourquoi la distance de $v$ à $P$ est-elle atteinte en $p(v)$ ?\nPour $w \\in P$, $v - w = (v - p(v)) + (p(v) - w)$, somme de deux vecteurs orthogonaux. Pythagore donne $\\|v - w\\|^2 \\ge \\|v - p(v)\\|^2$, avec égalité seulement pour $w = p(v)$.\n:::\n\n:::question Comment reconnaître sur sa matrice qu'un projecteur est orthogonal ?\nDans une base orthonormée, sa matrice doit être **symétrique** (en plus de vérifier $M^2 = M$). Exemple de projecteur non orthogonal du plan : $\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$.\n:::\n\n:::question Que donne la composée de deux réflexions de plans distincts ?\nUne isométrie de déterminant $1$, donc une rotation. Son axe est l'intersection des deux plans, et son angle est le double de l'angle entre les plans.\n:::"
      ],
      "juryTips": [
        "Vérifiez toujours le caractère défini positif. Sur $\\mathcal{C}([0 ; 1], \\mathbb{R})$, $\\int_0^1fg$ convient ; sur les fonctions continues par morceaux, ce n'est plus un produit scalaire.",
        "Le cas d'égalité de Cauchy-Schwarz porte sur $|\\langle x, y \\rangle|$. L'égalité $\\langle x, y \\rangle = \\|x\\|\\,\\|y\\|$, sans valeur absolue, caractérise les vecteurs positivement liés.",
        "Un projecteur n'est pas forcément orthogonal. Il l'est si et seulement si $\\|p(x)\\| \\le \\|x\\|$ pour tout $x$ ; le jury peut demander un exemple de projecteur non orthogonal du plan.",
        "En dimension infinie, $E = F \\oplus F^{\\perp}$ peut être faux : ayez un contre-exemple en tête.",
        "Produit scalaire et produit vectoriel ne sont pas de même nature : le premier est un nombre, le second un vecteur de l'espace de dimension 3. Le jury 2026 a relevé la confusion.",
        "Lien avec le lycée : présentez le projeté orthogonal d'un point sur une droite de l'espace comme le point qui minimise la distance, et reliez Cauchy-Schwarz à l'écriture $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$."
      ],
      "recap": [
        "Produit scalaire : forme bilinéaire symétrique avec $\\langle x, x \\rangle > 0$ pour $x \\neq 0$.",
        "Cauchy-Schwarz : $|\\langle x, y \\rangle| \\le \\|x\\|\\,\\|y\\|$, égalité si et seulement si les vecteurs sont liés.",
        "Base orthonormée : $x = \\sum \\langle x, e_i \\rangle e_i$ et $\\|x\\|^2 = \\sum \\langle x, e_i \\rangle^2$.",
        "$F$ de dimension finie : $E = F \\oplus F^{\\perp}$, et $p_F(x)$ est le point de $F$ le plus proche de $x$.",
        "Isométrie vectorielle : $A^{\\top}A = I_n$, donc $\\det = \\pm 1$.",
        "Dimension 2 : rotation ($\\det = 1$) ou réflexion ($\\det = -1$).",
        "Dimension 3, rotation : axe $\\mathrm{Ker}(u - \\mathrm{id})$ et $\\mathrm{tr}\\,u = 1 + 2\\cos\\theta$.",
        "Isométries du plan : translations, rotations, réflexions, symétries glissées. La partie linéaire et les points fixes décident."
      ]
    },
    {
      "id": "capes-06",
      "num": "Compl. 06",
      "title": "Intégrale de Riemann, primitives et intégrales à paramètres",
      "domain": "Analyse",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Au lycée, l'intégrale est une aire et on la calcule avec une primitive. Deux questions restent ouvertes : que veut dire « aire » sous une courbe, et pourquoi une primitive permet-elle de la calculer ?\n\n**Le fil conducteur de la fiche :** on construit l'intégrale en encadrant la fonction par des fonctions en escalier. On démontre ensuite que dériver et intégrer sont deux opérations inverses. On étend enfin l'intégrale aux intervalles non bornés.",
      "prerequis": [
        {
          "id": "L1-REL",
          "pour": "borne supérieure et suites adjacentes"
        },
        {
          "id": "L1-CNT",
          "pour": "continuité uniforme et accroissements finis"
        },
        {
          "id": "L1-INT",
          "pour": "intégrale sur un segment et calcul de primitives"
        },
        {
          "id": "L1-TAY",
          "pour": "formules de Taylor"
        },
        {
          "id": "L2-ING",
          "pour": "intégrales généralisées"
        },
        {
          "id": "L2-PAR",
          "pour": "intégrales à paramètre, pour approfondir la partie IV"
        }
      ],
      "prerequisites": [
        "Au concours : sommes de Riemann, calcul de primitives, valeur moyenne, intégration par parties, changement de variable, formule de Taylor avec reste intégral et intégrales généralisées (parties I à III) sont au programme des écrits de la voie bac + 3. Le jury 2026 demande de citer la **croissance** de l'intégrale quand on intègre une inégalité : ce n'est pas sa linéarité.",
        "Hors programme : les intégrales dépendant d'un paramètre (partie IV) ne sont citées par aucun des deux programmes des écrits. À aborder en dernier.",
        "Situation dans les programmes : en terminale spécialité, l'intégrale d'une fonction continue positive est l'aire sous la courbe. Le théorème fondamental est démontré pour une fonction continue positive croissante, admis en général. On y voit aussi la valeur moyenne, l'intégration par parties et la méthode des rectangles."
      ],
      "plan": [
        {
          "part": "I. Construire l'intégrale sur un segment",
          "content": ":::idee\nOn sait calculer l'aire d'un rectangle. On encadre donc la fonction par des fonctions constantes par morceaux, une en dessous, une au-dessus. Si l'écart entre les deux aires peut être rendu aussi petit qu'on veut, l'aire cherchée est bien définie.\n:::\n\n:::definition Fonction intégrable au sens de Riemann\nL'intégrale d'une fonction en escalier est la somme des aires algébriques de ses rectangles. Une fonction bornée $f$ sur $[a ; b]$ est **intégrable** si, pour tout $\\varepsilon > 0$, il existe $\\varphi$ et $\\psi$ en escalier telles que\n$$\\varphi \\le f \\le \\psi \\quad \\text{et} \\quad \\int_a^b(\\psi - \\varphi) \\le \\varepsilon.$$\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 220\" width=\"420\" height=\"220\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Courbe d'une fonction croissante sur un segment [a ; b] découpé en cinq parties égales. Les rectangles pleins, sous la courbe, donnent une somme plus petite que l'aire. Les rectangles en pointillés, au-dessus, donnent une somme plus grande.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap06-m\" markerWidth=\"9\" markerHeight=\"8\" refX=\"8\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L9,4 L0,8 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"12\" y1=\"188.2\" x2=\"408\" y2=\"188.2\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap06-m)\"/><line x1=\"31.8\" y1=\"212\" x2=\"31.8\" y2=\"8\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap06-m)\"/><rect x=\"64.8\" y=\"159.1\" width=\"59.4\" height=\"29\" fill=\"var(--fig-vert, #047857)\" fill-opacity=\"0.25\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.2\"/><path d=\"M64.8 159.1 L64.8 148.6 L124.2 148.6 L124.2 159.1\" fill=\"none\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" stroke-linejoin=\"round\"/><rect x=\"124.2\" y=\"148.6\" width=\"59.4\" height=\"39.5\" fill=\"var(--fig-vert, #047857)\" fill-opacity=\"0.25\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.2\"/><path d=\"M124.2 148.6 L124.2 130.3 L183.6 130.3 L183.6 148.6\" fill=\"none\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" stroke-linejoin=\"round\"/><rect x=\"183.6\" y=\"130.3\" width=\"59.4\" height=\"57.8\" fill=\"var(--fig-vert, #047857)\" fill-opacity=\"0.25\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.2\"/><path d=\"M183.6 130.3 L183.6 104.4 L243 104.4 L243 130.3\" fill=\"none\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" stroke-linejoin=\"round\"/><rect x=\"243\" y=\"104.4\" width=\"59.4\" height=\"83.8\" fill=\"var(--fig-vert, #047857)\" fill-opacity=\"0.25\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.2\"/><path d=\"M243 104.4 L243 70.6 L302.4 70.6 L302.4 104.4\" fill=\"none\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" stroke-linejoin=\"round\"/><rect x=\"302.4\" y=\"70.6\" width=\"59.4\" height=\"117.5\" fill=\"var(--fig-vert, #047857)\" fill-opacity=\"0.25\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.2\"/><path d=\"M302.4 70.6 L302.4 29.2 L361.8 29.2 L361.8 70.6\" fill=\"none\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" stroke-linejoin=\"round\"/><path d=\"M38.4 161.3 L45.6 160.9 L52.7 160.3 L59.9 159.7 L67 158.9 L74.2 158 L81.3 157 L88.4 155.9 L95.6 154.6 L102.8 153.3 L109.9 151.8 L117.1 150.3 L124.2 148.6 L131.4 146.8 L138.5 144.9 L145.6 142.9 L152.8 140.8 L160 138.5 L167.1 136.2 L174.2 133.7 L181.4 131.2 L188.5 128.5 L195.7 125.7 L202.9 122.8 L210 119.7 L217.2 116.6 L224.3 113.4 L231.5 110 L238.6 106.5 L245.8 103 L252.9 99.3 L260.1 95.5 L267.2 91.5 L274.3 87.5 L281.5 83.4 L288.7 79.1 L295.8 74.8 L303 70.3 L310.1 65.7 L317.3 61 L324.4 56.2 L331.6 51.3 L338.7 46.2 L345.8 41.1 L353 35.8 L360.2 30.5 L367.3 25 L374.5 19.4 L381.6 13.7\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"64.8\" y=\"206.7\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">a</text><text x=\"361.8\" y=\"206.7\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">b</text><text x=\"71.4\" y=\"34.5\" fill=\"var(--fig-orange, #b45309)\" font-size=\"14\">majorant : rectangles du dessus</text><text x=\"71.4\" y=\"55.7\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\">minorant : rectangles du dessous</text><text x=\"381.6\" y=\"23.9\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">f</text></svg>\n\n:::theoreme\nToute fonction continue sur un segment est intégrable. Toute fonction monotone et toute fonction continue par morceaux le sont aussi.\n:::\n\n:::demonstration pour une fonction continue\n1. Soit $\\varepsilon > 0$. Une fonction continue sur un segment y est **uniformément** continue (théorème de Heine). Il existe donc $\\eta > 0$ tel que $|x - y| \\le \\eta$ implique $|f(x) - f(y)| \\le \\varepsilon$.\n2. On découpe $[a ; b]$ en segments de longueur au plus $\\eta$. Sur chacun, $f$ atteint un minimum $m_i$ et un maximum $M_i$, avec $M_i - m_i \\le \\varepsilon$.\n3. On prend $\\varphi = m_i$ et $\\psi = M_i$ sur le $i$-ième morceau. Alors $\\varphi \\le f \\le \\psi$ et $\\int_a^b(\\psi - \\varphi) \\le \\varepsilon(b - a)$. Comme $\\varepsilon$ est quelconque, $f$ est intégrable.\n:::\n\n:::contre-exemple\nLa fonction égale à $1$ sur $\\mathbb{Q} \\cap [0 ; 1]$ et à $0$ ailleurs n'est pas intégrable. Tout intervalle contient des rationnels et des irrationnels, donc $\\varphi \\le 0$ et $\\psi \\ge 1$ (sauf en un nombre fini de points) : l'écart reste au moins égal à $1$.\n:::\n\n:::propriete Pour $a \\le b$\n• **Linéarité** : $\\int_a^b(\\lambda f + \\mu g) = \\lambda\\int_a^bf + \\mu\\int_a^bg$.\n• **Croissance** : si $f \\le g$, alors $\\int_a^bf \\le \\int_a^bg$.\n• **Chasles** : $\\int_a^bf = \\int_a^cf + \\int_c^bf$.\n• **Inégalité triangulaire** : $\\left|\\int_a^bf\\right| \\le \\int_a^b|f|$.\n:::\n\n:::definition Valeur moyenne\nPour $a < b$, c'est $\\frac{1}{b-a}\\int_a^bf$. Si $m \\le f \\le M$, elle est comprise entre $m$ et $M$.\n:::\n\n:::theoreme Sommes de Riemann\nSi $f$ est continue sur $[a ; b]$ : $\\quad\\displaystyle\\frac{b-a}{n}\\sum_{k=1}^{n}f\\left(a + k\\frac{b-a}{n}\\right) \\to \\int_a^bf$.\n:::\n\n:::exemple\n$\\displaystyle\\sum_{k=1}^{n}\\frac{1}{n + k} = \\frac{1}{n}\\sum_{k=1}^{n}\\frac{1}{1 + \\frac{k}{n}} \\to \\int_0^1\\frac{dx}{1 + x} = \\ln 2$.\n:::\n\n:::question Somme de Riemann, série de Riemann : quelle différence ?\nUne **somme** de Riemann approche une intégrale : tous ses termes changent avec $n$. Une **série** de Riemann est $\\sum \\frac{1}{n^\\alpha}$ : ses termes sont fixés et on en ajoute de nouveaux. Le jury 2026 a souvent vu les deux confondues.\n:::"
        },
        {
          "part": "II. Primitives et techniques de calcul",
          "content": ":::theoreme Théorème fondamental\nSoit $f$ continue sur un intervalle $I$ et $a \\in I$. La fonction $x \\mapsto \\int_a^xf(t)\\,dt$ est l'unique primitive de $f$ qui s'annule en $a$. Pour toute primitive $G$ de $f$ : $\\int_a^bf = G(b) - G(a)$.\n:::\n\nSa démonstration est celle du théorème clé.\n\n:::exemple Valeur moyenne du sinus sur $[0 ; \\pi]$\n$\\frac{1}{\\pi}\\int_0^{\\pi}\\sin t\\,dt = \\frac{1}{\\pi}\\big[-\\cos t\\big]_0^{\\pi} = \\frac{2}{\\pi}$.\n:::\n\n:::propriete Intégration par parties\nSi $u$ et $v$ sont de classe $\\mathcal{C}^1$ sur $[a ; b]$ : $\\int_a^bu'v = \\big[uv\\big]_a^b - \\int_a^buv'$.\n:::\n\n:::exemple\n$\\int_0^1te^t\\,dt = \\big[te^t\\big]_0^1 - \\int_0^1e^t\\,dt = e - (e - 1) = 1$.\n:::\n\n:::propriete Changement de variable\nSi $f$ est continue et $\\varphi$ de classe $\\mathcal{C}^1$ : $\\displaystyle\\int_{\\varphi(\\alpha)}^{\\varphi(\\beta)}f(x)\\,dx = \\int_\\alpha^\\beta f(\\varphi(t))\\,\\varphi'(t)\\,dt$.\n:::\n\n:::exemple Aire d'un quart de disque\nAvec $x = \\sin t$ : $\\int_0^1\\sqrt{1 - x^2}\\,dx = \\int_0^{\\pi/2}\\cos^2t\\,dt = \\int_0^{\\pi/2}\\frac{1 + \\cos 2t}{2}\\,dt = \\frac{\\pi}{4}$.\n:::\n\n:::theoreme Taylor avec reste intégral\nSi $f$ est de classe $\\mathcal{C}^{n+1}$ sur $I$ et $a, x \\in I$ :\n$$f(x) = \\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x - a)^k + \\int_a^x\\frac{(x - t)^n}{n!}f^{(n+1)}(t)\\,dt.$$\n:::\n\n:::demonstration\nOn raisonne par récurrence. Pour $n = 0$, c'est $f(x) = f(a) + \\int_a^xf'$. Pour passer de $n - 1$ à $n$, on intègre le reste par parties en prenant $-\\frac{(x - t)^n}{n!}$ comme primitive de $\\frac{(x-t)^{n-1}}{(n-1)!}$.\n:::\n\n:::exemple Intégrales de Wallis\nSoit $W_n = \\int_0^{\\pi/2}\\sin^nt\\,dt$. Une intégration par parties donne $W_{n+2} = \\frac{n+1}{n+2}W_n$. Avec $W_0 = \\frac{\\pi}{2}$ et $W_1 = 1$ : $W_2 = \\frac{\\pi}{4}$ et $W_3 = \\frac{2}{3}$.\n:::\n\n:::attention Primitive de $\\frac{1}{1 + x}$\nC'est $\\ln|1 + x|$ sur chaque intervalle où $1 + x \\neq 0$. Écrire $\\ln(1 + x)$ sans préciser que $1 + x > 0$ est une erreur que le jury relève.\n:::"
        },
        {
          "part": "III. Intégrales généralisées",
          "content": ":::definition\nSoit $f$ continue par morceaux sur $[a ; b[$, avec $b$ réel ou $b = +\\infty$. L'intégrale $\\int_a^bf$ **converge** si $x \\mapsto \\int_a^xf$ a une limite **finie** quand $x \\to b$.\n:::\n\nOn procède de même à gauche. Sur un intervalle ouvert, on coupe en un point intermédiaire : les **deux** morceaux doivent converger.\n\n:::propriete Intégrales de référence\n\n| Intégrale | Converge si et seulement si | Valeur |\n|:---|:---|:---|\n| $\\int_1^{+\\infty}\\frac{dt}{t^\\alpha}$ | $\\alpha > 1$ | $\\frac{1}{\\alpha - 1}$ |\n| $\\int_0^1\\frac{dt}{t^\\alpha}$ | $\\alpha < 1$ | $\\frac{1}{1 - \\alpha}$ |\n| $\\int_0^{+\\infty}e^{-\\lambda t}\\,dt$ | $\\lambda > 0$ | $\\frac{1}{\\lambda}$ |\n| $\\int_0^1\\ln t\\,dt$ | converge toujours | $-1$ |\n:::\n\n:::theoreme Fonctions positives\nSi $f$ et $g$ sont **positives** au voisinage de $b$ :\n• si $f \\le g$ et si $\\int_a^bg$ converge, alors $\\int_a^bf$ converge ;\n• si $f \\sim g$ en $b$, les deux intégrales ont la même nature.\n:::\n\nLa raison : $x \\mapsto \\int_a^xf$ est croissante, donc elle a une limite finie si et seulement si elle est majorée.\n\n:::exemple\n$\\int_1^{+\\infty}\\frac{t}{t^3 + 1}\\,dt$ converge, car $\\frac{t}{t^3 + 1} \\sim \\frac{1}{t^2}$ en $+\\infty$ et ces fonctions sont positives.\n:::\n\n:::propriete Convergence absolue\nSi $\\int_a^b|f|$ converge, alors $\\int_a^bf$ converge. La réciproque est fausse : $\\int_1^{+\\infty}\\frac{\\sin t}{t}\\,dt$ converge, mais pas absolument.\n:::\n\n:::methode Intégrer par parties ou changer de variable\n1. **Par parties** : on travaille sur un segment $[a ; x]$, puis on passe à la limite.\n2. **Changement de variable** : une bijection strictement monotone de classe $\\mathcal{C}^1$ conserve la nature et la valeur de l'intégrale.\n:::\n\n:::propriete Comparaison série-intégrale\nSi $f$ est continue, positive et décroissante sur $[1 ; +\\infty[$, alors $f(k+1) \\le \\int_k^{k+1}f \\le f(k)$. Donc $\\sum f(n)$ et $\\int_1^{+\\infty}f$ ont la même nature. On retrouve ainsi les séries de Riemann.\n:::\n\n:::question Si $\\int_1^{+\\infty}f$ converge, a-t-on $f(t) \\to 0$ ?\nNon, contrairement aux séries. $\\int_1^{+\\infty}\\sin(t^2)\\,dt$ converge (poser $u = t^2$, puis intégrer par parties), alors que $\\sin(t^2)$ n'a pas de limite en $+\\infty$.\n:::"
        },
        {
          "part": "IV. Pour aller plus loin : intégrales à paramètre",
          "content": "Cette partie est hors du programme des écrits. On étudie $F(x) = \\int_a^bf(x, t)\\,dt$.\n\n:::theoreme Sur un segment\n• Si $f$ est continue sur $I \\times [a ; b]$, alors $F$ est continue sur $I$.\n• Si de plus $\\frac{\\partial f}{\\partial x}$ existe et est continue sur $I \\times [a ; b]$, alors $F$ est de classe $\\mathcal{C}^1$ et $F'(x) = \\int_a^b\\frac{\\partial f}{\\partial x}(x, t)\\,dt$.\n:::\n\n:::remarque Sur un intervalle quelconque\nIl faut une hypothèse de **domination** : $|f(x, t)| \\le g(t)$, avec $g$ intégrable et indépendante de $x$, éventuellement sur chaque segment de $I$. Pour dériver, la domination porte sur $\\frac{\\partial f}{\\partial x}$.\n:::\n\n:::exemple La fonction $\\Gamma$\n$\\Gamma(x) = \\int_0^{+\\infty}t^{x-1}e^{-t}\\,dt$ est définie pour $x > 0$. Une intégration par parties donne $\\Gamma(x + 1) = x\\,\\Gamma(x)$. Comme $\\Gamma(1) = 1$, $\\Gamma(n + 1) = n!$.\n:::\n\nAutres exemples classiques : l'intégrale de Gauss $\\int_{-\\infty}^{+\\infty}e^{-t^2}\\,dt = \\sqrt{\\pi}$ et la transformée de Laplace."
        }
      ],
      "keyTheorem": {
        "title": "Théorème fondamental de l'analyse",
        "statement": "Soit $f$ une fonction **continue** sur un intervalle $I$ de $\\mathbb{R}$ et $a \\in I$. Alors $F : x \\mapsto \\int_a^xf(t)\\,dt$ est dérivable sur $I$ et $F' = f$. C'est l'unique primitive de $f$ sur $I$ qui s'annule en $a$.\n\nEn conséquence, pour toute primitive $G$ de $f$ sur $I$ et tous $\\alpha, \\beta \\in I$ : $\\int_\\alpha^\\beta f(t)\\,dt = G(\\beta) - G(\\alpha)$.",
        "proof": "1. **Taux d'accroissement.** Soit $x_0 \\in I$ et $h \\neq 0$ tel que $x_0 + h \\in I$. On utilise la relation de Chasles et $\\int_{x_0}^{x_0+h}f(x_0)\\,dt = hf(x_0)$ :\n$$\\frac{F(x_0 + h) - F(x_0)}{h} - f(x_0) = \\frac{1}{h}\\int_{x_0}^{x_0+h}\\left(f(t) - f(x_0)\\right)dt.$$\n\n2. **Majoration.** Soit $\\varepsilon > 0$. Par continuité de $f$ en $x_0$, il existe $\\eta > 0$ tel que $|t - x_0| \\le \\eta$ implique $|f(t) - f(x_0)| \\le \\varepsilon$. Si $0 \\lt |h| \\le \\eta$, tout $t$ entre $x_0$ et $x_0 + h$ convient. Donc\n$$\\left|\\int_{x_0}^{x_0+h}(f(t) - f(x_0))\\,dt\\right| \\le |h|\\,\\varepsilon.$$\n\n3. **Dérivabilité.** Pour $0 \\lt |h| \\le \\eta$, on obtient $\\left|\\frac{F(x_0 + h) - F(x_0)}{h} - f(x_0)\\right| \\le \\varepsilon$. Donc $F$ est dérivable en $x_0$ (d'un seul côté si $x_0$ est une borne de $I$) et $F'(x_0) = f(x_0)$. De plus $F(a) = 0$.\n\n4. **Unicité.** Si $G$ est une primitive de $f$, $(G - F)' = 0$ sur l'intervalle $I$, donc $G - F$ est constante (accroissements finis). Si de plus $G(a) = 0$, alors $G = F$.\n\n5. **Calcul d'intégrales.** Pour toute primitive $G$, $G = F + c$. Donc $G(\\beta) - G(\\alpha) = F(\\beta) - F(\\alpha) = \\int_a^\\beta f - \\int_a^\\alpha f = \\int_\\alpha^\\beta f$ par Chasles."
      },
      "developments": [
        "**Intégrales de Wallis et formule de Stirling (niveau L2).** On établit $W_nW_{n+1} = \\frac{\\pi}{2(n+1)}$, puis $W_n \\sim \\sqrt{\\frac{\\pi}{2n}}$, puis $n! \\sim \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n$ en identifiant la constante grâce aux intégrales de Wallis.",
        "**Intégrale de Gauss par une intégrale à paramètre (niveau L2).** Avec $F(x) = \\int_0^1\\frac{e^{-x^2(1+t^2)}}{1+t^2}\\,dt$ et $G(x) = \\left(\\int_0^xe^{-t^2}\\,dt\\right)^2$, on montre $F' + G' = 0$, donc $F + G = \\frac{\\pi}{4}$. On obtient $\\int_0^{+\\infty}e^{-t^2}\\,dt = \\frac{\\sqrt{\\pi}}{2}$.",
        "**Sommes de Riemann (niveau terminale-L1).** Pour $f$ lipschitzienne de constante $K$, l'erreur de la méthode des rectangles est majorée par $\\frac{K(b-a)^2}{2n}$. Application : $\\sum_{k=1}^{n}\\frac{1}{n+k} \\to \\ln 2$, et lien avec l'algorithme des rectangles programmé au lycée.",
        "**Intégrale de Dirichlet (niveau L3).** $\\int_0^{+\\infty}\\frac{\\sin t}{t}\\,dt = \\frac{\\pi}{2}$ : on étudie $F(x) = \\int_0^{+\\infty}e^{-xt}\\frac{\\sin t}{t}\\,dt$ sur $]0 ; +\\infty[$, on calcule $F'(x) = -\\frac{1}{1+x^2}$ et on justifie avec soin la continuité en $0$.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** Pour $n \\in \\mathbb{N}$, on pose $I_n = \\int_0^1\\frac{x^n}{1 + x}\\,dx$.\n1. Calculer $I_0$, puis $I_n + I_{n+1}$. En déduire $I_1$.\n2. Montrer que $0 \\le I_n \\le \\frac{1}{n+1}$, puis que $I_n \\to 0$.\n3. Montrer que, pour $n \\ge 1$, $\\ln 2 = \\sum_{k=1}^{n}\\frac{(-1)^{k-1}}{k} + (-1)^nI_n$. Conclure.\n4. Montrer que $(I_n)$ est décroissante, puis que $I_n \\sim \\frac{1}{2n}$.\n\n:::demonstration Résolution\n1. $I_0 = \\big[\\ln(1 + x)\\big]_0^1 = \\ln 2$, car $1 + x > 0$ sur $[0 ; 1]$. Par linéarité, $I_n + I_{n+1} = \\int_0^1\\frac{x^n(1 + x)}{1 + x}\\,dx = \\frac{1}{n+1}$. Donc $I_1 = 1 - \\ln 2$.\n2. Pour $x \\in [0 ; 1]$, $0 \\le \\frac{x^n}{1 + x} \\le x^n$. Par croissance de l'intégrale, $0 \\le I_n \\le \\frac{1}{n+1}$. Le théorème des gendarmes donne $I_n \\to 0$.\n3. Par récurrence. Pour $n = 1$ : $1 - I_1 = \\ln 2$. Si la formule est vraie au rang $n$, on remplace $I_n$ par $\\frac{1}{n+1} - I_{n+1}$ : elle est vraie au rang $n + 1$. Comme $I_n \\to 0$, $\\sum_{k=1}^{+\\infty}\\frac{(-1)^{k-1}}{k} = \\ln 2$.\n4. Pour $x \\in [0 ; 1]$, $x^{n+1} \\le x^n$, donc $I_{n+1} \\le I_n$. Alors $2I_{n+1} \\le I_n + I_{n+1} = \\frac{1}{n+1} \\le 2I_n$. On en tire $\\frac{1}{2(n+1)} \\le I_n \\le \\frac{1}{2n}$ pour $n \\ge 1$, d'où $nI_n \\to \\frac{1}{2}$.\n:::\n\n**Notion en jeu.** Intégrale d'une fonction continue sur un segment : linéarité et **croissance**, utilisées pour étudier une suite d'intégrales.\n\n**Notions connexes.** Primitives, théorème des gendarmes, série harmonique alternée, critère des séries alternées, équivalents, calcul approché.\n\n**Questions probables du jury :**\n\n:::question Quelle propriété de l'intégrale avez-vous utilisée à la question 2 ?\nLa croissance : si $f \\le g$ sur $[a ; b]$ avec $a \\le b$, alors $\\int_a^bf \\le \\int_a^bg$. Elle vient de la positivité appliquée à $g - f$.\n:::\n\n:::question Peut-on passer à la limite sous l'intégrale en disant « $x^n \\to 0$ » ?\nPas directement : $x^n$ tend vers $1$ en $x = 1$, et la convergence n'est pas uniforme sur $[0 ; 1]$. La majoration par $\\frac{1}{n+1}$ évite toute difficulté. En licence, on invoquerait la convergence dominée.\n:::\n\n:::question Combien de termes faut-il pour obtenir $\\ln 2$ à $10^{-3}$ près avec cette série ?\nL'erreur est $I_n$, équivalente à $\\frac{1}{2n}$. Il faut environ $500$ termes : la convergence est lente. Ajouter la correction $\\frac{(-1)^n}{2n}$ l'améliore beaucoup.\n:::"
      ],
      "juryTips": [
        "Le théorème fondamental demande la continuité de $f$. Si $f$ vaut $0$ sur $[-1 ; 0[$ et $1$ sur $[0 ; 1]$, la fonction $x \\mapsto \\int_{-1}^xf$ existe mais n'est pas dérivable en $0$.",
        "Une fonction intégrable n'a pas toujours de primitive. La partie entière est intégrable sur $[0 ; 2]$, mais une dérivée vérifie la propriété des valeurs intermédiaires (théorème de Darboux), pas elle.",
        "Le critère d'équivalence exige des fonctions de signe constant : dites-le avant de l'utiliser.",
        "Pour dériver sous le signe intégral sur un intervalle non borné, la domination porte sur la dérivée partielle et doit être uniforme sur chaque segment du domaine du paramètre.",
        "Distinguez continuité et continuité uniforme. La preuve de l'intégrabilité utilise le théorème de Heine. La fonction $x \\mapsto \\sin\\frac{1}{x}$ est continue sur $]0 ; 1]$ sans y être uniformément continue.",
        "Situer la notion : en terminale, l'existence des primitives des fonctions continues est admise. Dites précisément ce que la construction de Riemann permet de démontrer."
      ],
      "recap": [
        "Intégrable : encadrable par deux fonctions en escalier d'intégrales aussi proches qu'on veut. Les fonctions continues sur un segment le sont.",
        "$\\frac{b-a}{n}\\sum_{k=1}^{n}f\\left(a + k\\frac{b-a}{n}\\right) \\to \\int_a^bf$ pour $f$ continue.",
        "$f$ continue : $x \\mapsto \\int_a^xf$ est la primitive de $f$ nulle en $a$.",
        "Par parties : $\\int_a^bu'v = [uv]_a^b - \\int_a^buv'$. Changement de variable : ne pas oublier $\\varphi'(t)$ ni les bornes.",
        "$\\int_1^{+\\infty}\\frac{dt}{t^\\alpha}$ converge si et seulement si $\\alpha > 1$ ; $\\int_0^1\\frac{dt}{t^\\alpha}$ si et seulement si $\\alpha < 1$.",
        "Comparaison et équivalents : seulement pour des fonctions positives.",
        "Convergence absolue implique convergence ; la réciproque est fausse."
      ]
    },
    {
      "id": "capes-07",
      "num": "Compl. 07",
      "title": "Groupe symétrique, signature et applications aux déterminants",
      "domain": "Algèbre",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Une permutation est une façon de réordonner des objets. Le groupe symétrique rassemble toutes ces façons, et on peut les enchaîner.\n\n**Le fil conducteur de la fiche :** découper une permutation en cycles permet de tout lire : son ordre, sa parité, ses puissances. La parité, ou signature, sert ensuite à construire le déterminant. On termine par les symétries d'une figure, qui permutent ses sommets.",
      "prerequis": [
        {
          "id": "L3-GRP1",
          "pour": "groupes, morphismes, groupes cycliques et $\\mathbb{Z}/n\\mathbb{Z}$"
        },
        {
          "id": "L3-GRP2",
          "pour": "actions de groupes, orbites et stabilisateurs"
        },
        {
          "id": "L2-DET",
          "pour": "le déterminant et ses propriétés, en détail"
        },
        {
          "id": "capes-05",
          "pour": "isométries du plan et de l'espace"
        },
        {
          "id": "capes-15",
          "pour": "dénombrement des permutations"
        }
      ],
      "prerequisites": [
        "Au concours : groupes symétriques, ordre d'un élément, exemples de groupes agissant sur un ensemble ou conservant une figure sont au programme des écrits de la voie bac + 3, ainsi que le déterminant. Le mot « signature » n'y figure pas : elle est traitée ici parce qu'elle sert à définir le déterminant.",
        "Les groupes $\\mathbb{Z}/n\\mathbb{Z}$, les racines $n$-ièmes de l'unité et l'indicatrice d'Euler sont aussi au programme : voir les chapitres de licence sur les groupes et le complément 10.",
        "Situation dans les programmes : dénombrement des permutations en terminale spécialité ($n!$ permutations d'un ensemble à $n$ éléments) ; déterminant de deux vecteurs du plan et critère de colinéarité en seconde.",
        "Vocabulaire utilisé : sous-groupe distingué, noyau d'un morphisme, théorème de Lagrange, orbites d'une action."
      ],
      "plan": [
        {
          "part": "I. Permutations et cycles",
          "content": ":::definition\n$\\mathcal{S}_n$ est le groupe des bijections de $\\{1, \\dots, n\\}$ dans lui-même, pour la composition. Il a $n!$ éléments. Il n'est pas commutatif dès que $n \\ge 3$.\n:::\n\n**Convention :** $\\sigma\\tau = \\sigma \\circ \\tau$, donc on applique d'abord $\\tau$.\n\n:::definition Cycles\nLe cycle $(a_1\\ a_2\\ \\cdots\\ a_k)$ envoie $a_1$ sur $a_2$, $a_2$ sur $a_3$, …, $a_k$ sur $a_1$, et fixe les autres éléments. Sa **longueur** est $k$. Une **transposition** est un cycle de longueur 2.\n:::\n\n:::theoreme Décomposition en cycles\nToute permutation est un produit de cycles à supports disjoints. Cette écriture est unique à l'ordre près, et ces cycles commutent.\n:::\n\n:::exemple\nSoit $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\\\ 3 & 4 & 5 & 2 & 1 \\end{pmatrix}$. On part de $1$ : $1 \\mapsto 3 \\mapsto 5 \\mapsto 1$. Puis de $2$ : $2 \\mapsto 4 \\mapsto 2$. Donc $\\sigma = (1\\ 3\\ 5)(2\\ 4)$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 190\" width=\"420\" height=\"190\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Décomposition en cycles d'une permutation de cinq éléments. À gauche, un cycle de longueur 3 : 1 va sur 3, 3 va sur 5, 5 revient sur 1. À droite, un cycle de longueur 2 : 2 et 4 s'échangent.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap07-b\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-bleu, #2563eb)\"/></marker><marker id=\"cap07-r\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-rouge, #dc2626)\"/></marker></defs><line x1=\"131.1\" y1=\"47.9\" x2=\"173.9\" y2=\"117.1\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" marker-end=\"url(#cap07-b)\"/><line x1=\"164\" y1=\"135\" x2=\"76\" y2=\"135\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" marker-end=\"url(#cap07-b)\"/><line x1=\"66.1\" y1=\"117.1\" x2=\"108.9\" y2=\"47.9\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" marker-end=\"url(#cap07-b)\"/><line x1=\"306\" y1=\"76\" x2=\"354\" y2=\"76\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\" marker-end=\"url(#cap07-r)\"/><line x1=\"354\" y1=\"94\" x2=\"306\" y2=\"94\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\" marker-end=\"url(#cap07-r)\"/><circle cx=\"120\" cy=\"30\" r=\"16\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2\"/><text x=\"120\" y=\"35\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">1</text><circle cx=\"285\" cy=\"85\" r=\"16\" fill=\"none\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2\"/><text x=\"285\" y=\"90\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">2</text><circle cx=\"185\" cy=\"135\" r=\"16\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2\"/><text x=\"185\" y=\"140\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">3</text><circle cx=\"375\" cy=\"85\" r=\"16\" fill=\"none\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2\"/><text x=\"375\" y=\"90\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">4</text><circle cx=\"55\" cy=\"135\" r=\"16\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2\"/><text x=\"55\" y=\"140\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">5</text><text x=\"120\" y=\"180\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" text-anchor=\"middle\">(1 3 5) : longueur 3</text><text x=\"330\" y=\"180\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" text-anchor=\"middle\">(2 4) : transposition</text></svg>\n\n:::propriete Ordre\nL'ordre de $\\sigma$ (le plus petit $m \\ge 1$ tel que $\\sigma^m = \\mathrm{id}$) est le **PPCM** des longueurs de ses cycles disjoints.\n:::\n\n:::exemple\n$(1\\ 3\\ 5)(2\\ 4)$ est d'ordre $\\mathrm{ppcm}(3, 2) = 6$. Pour calculer $\\sigma^{100}$, on réduit l'exposant : $100 = 6 \\times 16 + 4$, donc $\\sigma^{100} = \\sigma^4 = (1\\ 3\\ 5)^4(2\\ 4)^4 = (1\\ 3\\ 5)$.\n:::\n\n:::propriete Conjugaison\n$\\tau(a_1\\ \\cdots\\ a_k)\\tau^{-1} = (\\tau(a_1)\\ \\cdots\\ \\tau(a_k))$. Deux permutations sont conjuguées si et seulement si leurs cycles ont les mêmes longueurs.\n:::\n\n:::propriete Générateurs de $\\mathcal{S}_n$\n• Les transpositions ; et même les seules transpositions $(i\\ i+1)$.\n• Les deux éléments $(1\\ 2)$ et $(1\\ 2\\ \\cdots\\ n)$.\n:::\n\n:::question Quel est l'ordre de $(1\\ 2)(2\\ 3)$ ? Pourquoi pas $2$ ?\nC'est $3$, car $(1\\ 2)(2\\ 3) = (1\\ 2\\ 3)$. La règle du PPCM ne vaut que pour des cycles **disjoints** ; ici, $2$ est dans les deux.\n:::"
        },
        {
          "part": "II. Signature et groupe alterné",
          "content": ":::idee\nOn peut écrire une permutation comme produit de transpositions de plusieurs façons. Le nombre de facteurs change, mais sa **parité** ne change jamais. La signature mesure cette parité.\n:::\n\n:::definition\nUne **inversion** de $\\sigma$ est une paire $i < j$ telle que $\\sigma(i) > \\sigma(j)$. La signature est\n$$\\varepsilon(\\sigma) = (-1)^{N(\\sigma)} = \\prod_{i \\lt j}\\frac{\\sigma(j) - \\sigma(i)}{j - i},$$\noù $N(\\sigma)$ est le nombre d'inversions.\n:::\n\n:::theoreme\nPour $n \\ge 2$, $\\varepsilon$ est l'unique morphisme non trivial de $\\mathcal{S}_n$ dans $\\{-1, 1\\}$. En particulier, $\\varepsilon(\\sigma\\tau) = \\varepsilon(\\sigma)\\varepsilon(\\tau)$.\n:::\n\n:::propriete Calcul pratique\n• Une transposition a pour signature $-1$.\n• Un cycle de longueur $k$ est un produit de $k - 1$ transpositions : sa signature est $(-1)^{k-1}$.\n• $\\varepsilon(\\sigma) = (-1)^{n-m}$, où $m$ est le nombre d'orbites, points fixes compris.\n:::\n\n:::exemple Trois calculs pour la même permutation\nSoit $\\sigma = (1\\ 3\\ 5)(2\\ 4)$, dont les images de $1, 2, 3, 4, 5$ sont $3, 4, 5, 2, 1$.\n• Par les cycles : $(+1) \\times (-1) = -1$.\n• Par les orbites : $n - m = 5 - 2 = 3$, donc $-1$.\n• Par les inversions : $3$, $4$ et $5$ sont placés avant $2$ et avant $1$, ce qui fait $6$ inversions ; $2$ est placé avant $1$, une de plus. En tout $7$, donc $-1$.\n:::\n\n:::definition Groupe alterné\n$\\mathcal{A}_n = \\ker\\varepsilon$ est l'ensemble des permutations **paires**. Pour $n \\ge 2$, c'est un sous-groupe distingué, d'indice $2$, de cardinal $\\frac{n!}{2}$. Pour $n \\ge 3$, il est engendré par les 3-cycles.\n:::\n\n:::question Un cycle de longueur 3 est-il pair ou impair ?\nPair : $(1\\ 2\\ 3) = (1\\ 2)(2\\ 3)$ est un produit de deux transpositions. Un cycle de longueur impaire est une permutation paire, ce qui surprend souvent.\n:::"
        },
        {
          "part": "III. Du groupe symétrique au déterminant",
          "content": "Soit $E$ un espace vectoriel réel de dimension $n$ et $\\mathcal{B}$ une base de $E$.\n\n:::definition\nUne forme $n$-linéaire est **alternée** si elle s'annule dès que deux de ses vecteurs sont égaux. Échanger deux vecteurs change alors son signe. Permuter les vecteurs selon $\\sigma$ la multiplie par $\\varepsilon(\\sigma)$.\n:::\n\n:::theoreme Déterminant\nLes formes $n$-linéaires alternées sur $E$ forment une droite vectorielle. Une seule vaut $1$ sur $\\mathcal{B}$ : c'est $\\det_{\\mathcal{B}}$. Pour une matrice (formule de Leibniz) :\n$$\\det(A) = \\sum_{\\sigma \\in \\mathcal{S}_n}\\varepsilon(\\sigma)\\prod_{i=1}^{n}a_{\\sigma(i), i}.$$\n:::\n\n:::exemple\n• $n = 2$ : deux permutations, $\\mathrm{id}$ et $(1\\ 2)$. On retrouve $a_{11}a_{22} - a_{21}a_{12}$, le $xy' - x'y$ de la classe de seconde.\n• $n = 3$ : six termes. Les trois permutations paires donnent un signe $+$, les trois transpositions un signe $-$ : c'est la règle de Sarrus.\n:::\n\n:::propriete Conséquences\n• $\\det(AB) = \\det(A)\\det(B)$ et $\\det(A^{\\top}) = \\det(A)$.\n• $A$ est inversible si et seulement si $\\det(A) \\neq 0$.\n• Développement selon une ligne ou une colonne ; $A\\,\\mathrm{com}(A)^{\\top} = \\det(A)I_n$ ; formules de Cramer.\n:::\n\n:::demonstration de $\\det(A^{\\top}) = \\det(A)$\n1. $\\det(A^{\\top}) = \\sum_{\\sigma}\\varepsilon(\\sigma)\\prod_{i}a_{i, \\sigma(i)}$.\n2. On réordonne le produit en posant $j = \\sigma(i)$ : $\\prod_{i}a_{i, \\sigma(i)} = \\prod_{j}a_{\\sigma^{-1}(j), j}$.\n3. On pose $\\tau = \\sigma^{-1}$, qui parcourt aussi $\\mathcal{S}_n$, avec $\\varepsilon(\\tau) = \\varepsilon(\\sigma)$. On retrouve la formule de $\\det(A)$.\n:::\n\n:::exemple Déterminant de Vandermonde\n$\\begin{vmatrix} 1 & 1 & 1 \\\\ x_1 & x_2 & x_3 \\\\ x_1^2 & x_2^2 & x_3^2 \\end{vmatrix} = (x_2 - x_1)(x_3 - x_1)(x_3 - x_2)$. En général, c'est $\\prod_{i \\lt j}(x_j - x_i)$.\n:::\n\n:::attention\nPour $n \\ge 2$, le déterminant n'est **pas** linéaire en la matrice : $\\det(\\lambda A) = \\lambda^n\\det(A)$, et $\\det(A + B) \\neq \\det(A) + \\det(B)$ en général.\n:::"
        },
        {
          "part": "IV. Groupe des isométries d'une figure",
          "content": ":::definition\nPour une partie $\\mathcal{F}$ du plan ou de l'espace, les isométries $f$ telles que $f(\\mathcal{F}) = \\mathcal{F}$ forment un groupe. Il agit sur $\\mathcal{F}$. Si $\\mathcal{F}$ est finie, chacune de ces isométries fixe l'isobarycentre de ses points.\n:::\n\n:::theoreme Groupe diédral\nLe groupe des isométries d'un polygone régulier à $n \\ge 3$ côtés, de centre $O$, a $2n$ éléments :\n• les $n$ rotations $r^k$ de centre $O$, où $r$ a pour angle $\\frac{2\\pi}{n}$ ;\n• $n$ symétries axiales.\n\nOn le note $D_n$. Si $s$ est l'une des symétries, $r^n = s^2 = \\mathrm{id}$ et $srs = r^{-1}$. Tout élément s'écrit $r^k$ ou $r^ks$, avec $0 \\le k \\lt n$.\n:::\n\n:::demonstration du cardinal\n1. Une isométrie du polygone fixe $O$. Elle est déterminée par les images de deux sommets voisins $A$ et $B$, car $(O, A, B)$ est un repère.\n2. L'image de $A$ est un sommet : $n$ choix. L'image de $B$ est alors l'un de ses deux voisins. Il y a donc au plus $2n$ isométries.\n3. Les $n$ rotations $r^k$ et les $n$ composées $r^ks$ sont distinctes. Il y en a donc exactement $2n$.\n:::\n\n:::exemple Le carré\n$D_4$ a $8$ éléments : $4$ rotations (angles $0$, $\\frac{\\pi}{2}$, $\\pi$, $\\frac{3\\pi}{2}$) et $4$ symétries axiales. Deux axes passent par des sommets opposés, deux par des milieux de côtés opposés.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 300 240\" width=\"300\" height=\"240\" style=\"width:100%; max-width:300px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Un carré de sommets 1, 2, 3 et 4, avec son centre O et ses quatre axes de symétrie : deux passent par des sommets opposés, deux par les milieux de côtés opposés.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><path d=\"M80 50 L220 50 L220 190 L80 190 Z\" fill=\"var(--fig-bleu, #2563eb)\" fill-opacity=\"0.08\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"55\" y1=\"25\" x2=\"245\" y2=\"215\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"245\" y1=\"25\" x2=\"55\" y2=\"215\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"18\" x2=\"150\" y2=\"222\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"48\" y1=\"120\" x2=\"252\" y2=\"120\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><circle cx=\"150\" cy=\"120\" r=\"4\" fill=\"var(--text-main, #0f172a)\"/><text x=\"158\" y=\"105\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\" font-weight=\"700\">O</text><text x=\"66\" y=\"62\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\">1</text><text x=\"234\" y=\"62\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"16\" font-weight=\"700\">2</text><text x=\"234\" y=\"190\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"16\" font-weight=\"700\">3</text><text x=\"66\" y=\"190\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\">4</text></svg>\n\n:::propriete Axes et ordres\n• $n$ impair : chaque axe passe par un sommet et le milieu du côté opposé.\n• $n$ pair : $\\frac{n}{2}$ axes par deux sommets opposés, $\\frac{n}{2}$ par deux milieux opposés.\n• $r^k$ est d'ordre $\\frac{n}{\\operatorname{pgcd}(n, k)}$ ; chaque $r^ks$ est d'ordre $2$.\n:::\n\n:::propriete Lien avec le groupe symétrique\nAgir sur les $n$ sommets donne un morphisme injectif de $D_n$ dans $\\mathcal{S}_n$. Ainsi $D_3 \\simeq \\mathcal{S}_3$ (six éléments des deux côtés), et $D_4$ est isomorphe à un sous-groupe d'ordre $8$ de $\\mathcal{S}_4$.\n:::\n\n:::remarque Dans l'espace\nLe groupe des isométries d'un tétraèdre régulier est isomorphe à $\\mathcal{S}_4$, par l'action sur les sommets ; ses déplacements correspondent à $\\mathcal{A}_4$. Les rotations d'un cube forment aussi un groupe isomorphe à $\\mathcal{S}_4$, par l'action sur les quatre grandes diagonales.\n:::\n\n:::question Pourquoi toute permutation des quatre sommets d'un carré ne vient-elle pas d'une isométrie ?\n$\\mathcal{S}_4$ a $24$ éléments et $D_4$ seulement $8$. Par exemple, échanger deux sommets voisins $1$ et $2$ en fixant $3$ et $4$ transformerait le côté $[2\\,3]$ en la diagonale $[1\\,3]$ : les distances ne sont pas conservées.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Existence et unicité de la signature",
        "statement": "Soit $n \\ge 2$. On pose, pour $\\sigma \\in \\mathcal{S}_n$, $\\displaystyle\\varepsilon(\\sigma) = \\prod_{1 \\le i \\lt j \\le n}\\frac{\\sigma(j) - \\sigma(i)}{j - i}$. Alors :\n\n• $\\varepsilon$ est à valeurs dans $\\{-1, 1\\}$ ;\n• $\\varepsilon$ est un morphisme de groupes de $\\mathcal{S}_n$ dans $(\\{-1, 1\\}, \\times)$, qui vaut $-1$ sur toute transposition ;\n• c'est l'unique morphisme non trivial de $\\mathcal{S}_n$ dans $\\{-1, 1\\}$.",
        "proof": "1. **Réécriture.** Soit $\\mathcal{P}$ l'ensemble des paires $\\{i, j\\}$ d'éléments distincts. Le quotient $\\frac{\\sigma(j) - \\sigma(i)}{j - i}$ ne change pas si on échange $i$ et $j$. Donc $\\varepsilon(\\sigma)$ est un produit sur $\\mathcal{P}$. De plus, $\\{i, j\\} \\mapsto \\{\\sigma(i), \\sigma(j)\\}$ est une bijection de $\\mathcal{P}$.\n\n2. **Valeurs.** Par ce changement d'indice, $\\prod_{\\mathcal{P}}|\\sigma(j) - \\sigma(i)| = \\prod_{\\mathcal{P}}|j - i|$. Donc $|\\varepsilon(\\sigma)| = 1$ et $\\varepsilon(\\sigma) \\in \\{-1, 1\\}$.\n\n3. **Morphisme.** Pour $\\sigma, \\tau \\in \\mathcal{S}_n$, comme $\\tau(i) \\neq \\tau(j)$ :\n$$\\varepsilon(\\sigma\\tau) = \\prod_{\\mathcal{P}}\\frac{\\sigma(\\tau(j)) - \\sigma(\\tau(i))}{\\tau(j) - \\tau(i)} \\times \\prod_{\\mathcal{P}}\\frac{\\tau(j) - \\tau(i)}{j - i}.$$\nLe second produit vaut $\\varepsilon(\\tau)$. Dans le premier, le changement d'indice $\\{k, l\\} = \\{\\tau(i), \\tau(j)\\}$ montre qu'il vaut $\\varepsilon(\\sigma)$.\n\n4. **Valeur sur $(1\\ 2)$.** La paire $\\{1, 2\\}$ donne le facteur $-1$. Pour $j \\ge 3$, les paires $\\{1, j\\}$ et $\\{2, j\\}$ donnent ensemble $\\frac{j - 2}{j - 1} \\times \\frac{j - 1}{j - 2} = 1$. Les autres paires donnent $1$. Donc $\\varepsilon((1\\ 2)) = -1$.\n\n5. **Toutes les transpositions.** Pour $a \\neq b$, soit $\\gamma \\in \\mathcal{S}_n$ avec $\\gamma(1) = a$ et $\\gamma(2) = b$. Alors $(a\\ b) = \\gamma(1\\ 2)\\gamma^{-1}$, donc $\\varepsilon((a\\ b)) = \\varepsilon((1\\ 2)) = -1$, car $\\{-1, 1\\}$ est commutatif.\n\n6. **Les transpositions engendrent $\\mathcal{S}_n$.** On raisonne par récurrence sur le nombre de points non fixes. Si $\\sigma \\neq \\mathrm{id}$, soit $i$ avec $\\sigma(i) \\neq i$ et $t = (i\\ \\sigma(i))$. Alors $t\\sigma$ fixe $i$ et tous les points fixes de $\\sigma$ : il a strictement moins de points non fixes. On conclut par $\\sigma = t(t\\sigma)$.\n\n7. **Unicité.** Soit $\\chi : \\mathcal{S}_n \\to \\{-1, 1\\}$ un morphisme. Les transpositions sont conjuguées, donc elles ont toutes la même image $c$. Comme elles engendrent $\\mathcal{S}_n$, $\\chi$ est déterminé par $c$ : si $c = 1$, $\\chi$ est trivial ; si $c = -1$, $\\chi = \\varepsilon$."
      },
      "developments": [
        "**Déterminant de Vandermonde (niveau L1-L2).** $V(x_1, \\dots, x_n) = \\prod_{1 \\le i \\lt j \\le n}(x_j - x_i)$, par récurrence en considérant le déterminant comme un polynôme en $x_n$. Application : existence et unicité du polynôme d'interpolation de Lagrange de degré au plus $n - 1$.",
        "**Décomposition en cycles à supports disjoints (niveau L2).** Existence et unicité par les orbites de l'action de $\\langle \\sigma \\rangle$, ordre égal au PPCM des longueurs. Application : l'ordre maximal d'un élément de $\\mathcal{S}_5$ est $6$.",
        "**Le groupe alterné est engendré par les 3-cycles pour $n \\ge 3$ (niveau L3).** Un produit de deux transpositions est un produit de 3-cycles, grâce à $(a\\ b)(a\\ c) = (a\\ c\\ b)$ et $(a\\ b)(c\\ d) = (a\\ c\\ b)(a\\ c\\ d)$ pour $a, b, c, d$ distincts.",
        "**Construction du déterminant (niveau L2).** Unicité de la forme $n$-linéaire alternée normalisée, formule de Leibniz, puis $\\det(AB) = \\det(A)\\det(B)$ et $\\det(A^{\\top}) = \\det(A)$ par le changement d'indice $\\sigma \\mapsto \\sigma^{-1}$, qui conserve la signature.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** Dans $\\mathcal{S}_7$, on considère $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 \\\\ 4 & 5 & 1 & 3 & 2 & 7 & 6 \\end{pmatrix}$.\n1. Décomposer $\\sigma$ en cycles à supports disjoints. Donner son ordre et sa signature.\n2. Calculer $\\sigma^{2026}$.\n3. Combien d'éléments de $\\mathcal{S}_7$ sont conjugués à $\\sigma$ ?\n4. Trouver une permutation $\\tau$ telle que $\\tau^2 = \\sigma$.\n\n:::demonstration Résolution\n1. $1 \\mapsto 4 \\mapsto 3 \\mapsto 1$, $2 \\leftrightarrow 5$, $6 \\leftrightarrow 7$ : $\\sigma = (1\\ 4\\ 3)(2\\ 5)(6\\ 7)$. Son ordre est $\\mathrm{ppcm}(3, 2, 2) = 6$. Sa signature est $(+1)(-1)(-1) = 1$.\n2. $2026 = 6 \\times 337 + 4$, donc $\\sigma^{2026} = \\sigma^4$. Les transpositions disparaissent et $(1\\ 4\\ 3)^4 = (1\\ 4\\ 3)$. Donc $\\sigma^{2026} = (1\\ 4\\ 3)$.\n3. Ce sont les permutations formées d'un 3-cycle et de deux transpositions, à supports disjoints. On place les 7 nombres dans $(\\cdot\\ \\cdot\\ \\cdot)(\\cdot\\ \\cdot)(\\cdot\\ \\cdot)$ : $7!$ façons. Chaque permutation est comptée $3 \\times 2 \\times 2$ fois (rotation dans chaque cycle), et encore $2$ fois (échange des transpositions). Il y en a $\\frac{5040}{24} = 210$.\n4. Le carré d'un 4-cycle est un produit de deux transpositions : $(2\\ 6\\ 5\\ 7)^2 = (2\\ 5)(6\\ 7)$. Et $(1\\ 3\\ 4)^2 = (1\\ 4\\ 3)$. Donc $\\tau = (1\\ 3\\ 4)(2\\ 6\\ 5\\ 7)$ convient.\n:::\n\n**Notion en jeu.** Décomposition d'une permutation en cycles à supports disjoints : elle donne l'ordre, la signature, les puissances et la classe de conjugaison.\n\n**Notions connexes.** Ordre d'un élément et théorème de Lagrange, PPCM, actions de groupes et orbites, dénombrement, déterminant.\n\n**Questions probables du jury :**\n\n:::question Une permutation impaire peut-elle être le carré d'une autre ?\nNon : $\\varepsilon(\\tau^2) = \\varepsilon(\\tau)^2 = 1$. Un carré est toujours pair. Ici, $\\sigma$ est paire, c'était une condition nécessaire.\n:::\n\n:::question Quel est l'ordre maximal d'un élément de $\\mathcal{S}_7$ ?\nOn cherche le plus grand PPCM d'entiers de somme au plus $7$. Avec $3 + 4 = 7$, on obtient $12$, et c'est le maximum : $5 + 2$ donne $10$, un 7-cycle donne $7$.\n:::\n\n:::question L'ordre d'un élément divise-t-il toujours le cardinal du groupe ?\nOui, dans un groupe fini : c'est le théorème de Lagrange appliqué au sous-groupe engendré. La réciproque est fausse : $\\mathcal{S}_4$ a $24$ éléments, mais aucun n'est d'ordre $6$.\n:::"
      ],
      "juryTips": [
        "Un cycle de longueur $k$ a pour signature $(-1)^{k-1}$ : un 3-cycle est pair.",
        "La décomposition en transpositions n'est pas unique, seule la parité du nombre de facteurs l'est : $(1\\ 2\\ 3) = (1\\ 3)(1\\ 2) = (1\\ 2)(2\\ 3)$.",
        "Fixez la convention de composition. Avec $\\sigma = (1\\ 2)$ et $\\tau = (2\\ 3)$, $\\sigma\\tau = (1\\ 2\\ 3)$ alors que $\\tau\\sigma = (1\\ 3\\ 2)$ : $\\mathcal{S}_3$ n'est pas commutatif.",
        "L'ordre est le PPCM des longueurs des cycles disjoints, et non leur produit : $(1\\ 2)(3\\ 4)$ est d'ordre $2$.",
        "Certains ouvrages notent $D_{2n}$ le groupe diédral à $2n$ éléments : précisez votre notation.",
        "Le groupe diédral est un bon sujet d'exposé. Sachez démontrer qu'il a $2n$ éléments, que ses rotations forment un sous-groupe distingué d'indice $2$, et que $D_3 \\simeq \\mathcal{S}_3$.",
        "Lien avec le secondaire : le déterminant de deux vecteurs vu en seconde, $\\det(\\vec{u}, \\vec{v}) = xy' - x'y$, est le cas $n = 2$ de la formule de Leibniz ; sachez l'interpréter comme une aire orientée."
      ],
      "recap": [
        "$\\mathcal{S}_n$ : $n!$ éléments, non commutatif pour $n \\ge 3$.",
        "Toute permutation est un produit unique de cycles à supports disjoints.",
        "Ordre : PPCM des longueurs. Signature : $(-1)^{k-1}$ pour un cycle de longueur $k$, et on multiplie.",
        "$\\varepsilon(\\sigma\\tau) = \\varepsilon(\\sigma)\\varepsilon(\\tau)$ ; $\\mathcal{A}_n = \\ker\\varepsilon$ a $\\frac{n!}{2}$ éléments.",
        "$\\det(A) = \\sum_{\\sigma}\\varepsilon(\\sigma)\\prod_{i}a_{\\sigma(i), i}$, d'où $\\det(AB) = \\det(A)\\det(B)$ et $\\det(A^{\\top}) = \\det(A)$.",
        "Le polygone régulier à $n$ côtés a $2n$ isométries : $n$ rotations et $n$ symétries axiales."
      ]
    },
    {
      "id": "capes-08",
      "num": "Compl. 08",
      "title": "Convexité des fonctions réelles d'une variable réelle et applications",
      "domain": "Analyse",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Une fonction est convexe quand sa courbe « tourne vers le haut » : ses cordes passent au-dessus, ses tangentes passent en dessous.\n\n**Le fil conducteur de la fiche :** passer de l'image à une inégalité, puis de l'inégalité à la dérivée. Une fois la convexité établie, elle donne sans effort des inégalités utiles ($e^x \\ge 1 + x$, moyennes) et des minimums garantis.",
      "prerequis": [
        {
          "id": "TA4",
          "pour": "la convexité telle qu'elle est vue en terminale"
        },
        {
          "id": "L1-CNT",
          "pour": "accroissements finis, continuité, dérivabilité"
        },
        {
          "id": "L1-TAY",
          "pour": "formules de Taylor et étude locale"
        },
        {
          "id": "capes-05",
          "pour": "normes et inégalité triangulaire"
        },
        {
          "id": "capes-06",
          "pour": "intégrales, pour la version intégrale de Jensen"
        }
      ],
      "prerequisites": [
        "Au concours : la convexité est au programme des écrits de la voie bac + 3. Elle sert aussi dans les autres rubriques, pour obtenir une inégalité ou un minimum.",
        "Situation dans les programmes : en terminale spécialité, une fonction est convexe si sa courbe est sous ses sécantes. Pour une fonction deux fois dérivable, on y admet l'équivalence avec la position par rapport aux tangentes, la croissance de $f'$ et la positivité de $f''$. On y voit aussi les points d'inflexion et des inégalités comme $e^x \\ge 1 + x$ et $\\ln x \\le x - 1$.",
        "Dérivation, théorème de Rolle et théorème des accroissements finis.",
        "Barycentres et segments dans un espace vectoriel réel ; limites de fonctions monotones."
      ],
      "plan": [
        {
          "part": "I. Définition et caractérisations géométriques",
          "content": ":::idee\nUn point du segment $[x ; y]$ s'écrit $(1 - t)x + ty$, avec $t \\in [0 ; 1]$. Au-dessus de ce point, la corde est à la hauteur $(1 - t)f(x) + tf(y)$. Dire que l'arc est sous la corde, c'est comparer cette hauteur à $f((1 - t)x + ty)$.\n:::\n\n:::definition\n$f : I \\to \\mathbb{R}$ est **convexe** si, pour tous $x, y \\in I$ et $t \\in [0 ; 1]$ :\n$$f((1-t)x + ty) \\le (1-t)f(x) + tf(y).$$\nElle est **strictement convexe** si l'inégalité est stricte pour $x \\neq y$ et $t \\in ]0 ; 1[$. Elle est **concave** si $-f$ est convexe.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 250\" width=\"420\" height=\"250\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Courbe d'une fonction convexe. La corde qui joint deux points A et B de la courbe est au-dessus de l'arc. La tangente au point C est en dessous de toute la courbe.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap08-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"12\" y1=\"213.3\" x2=\"408\" y2=\"213.3\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap08-m)\"/><line x1=\"32.1\" y1=\"242\" x2=\"32.1\" y2=\"8\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap08-m)\"/><path d=\"M35.5 138.1 L43 144.2 L50.5 149.9 L57.9 155.2 L65.4 160.2 L72.9 164.9 L80.4 169.1 L87.9 173.1 L95.3 176.6 L102.8 179.9 L110.3 182.7 L117.8 185.2 L125.3 187.3 L132.7 189.1 L140.2 190.6 L147.7 191.6 L155.2 192.3 L162.7 192.7 L170.1 192.7 L177.6 192.3 L185.1 191.6 L192.6 190.5 L200.1 189.1 L207.6 187.3 L215 185.2 L222.5 182.7 L230 179.8 L237.5 176.6 L245 173 L252.4 169.1 L259.9 164.8 L267.4 160.2 L274.9 155.2 L282.4 149.8 L289.8 144.1 L297.3 138 L304.8 131.6 L312.3 124.8 L319.8 117.7 L327.2 110.2 L334.7 102.3 L342.2 94.1 L349.7 85.6 L357.2 76.6 L364.7 67.3 L372.1 57.7 L379.6 47.7 L387.1 37.3 L394.6 26.6\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"79.1\" y1=\"168.5\" x2=\"354.3\" y2=\"80.1\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2\"/><line x1=\"126.1\" y1=\"224.3\" x2=\"394.6\" y2=\"109.4\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><circle cx=\"79.1\" cy=\"168.5\" r=\"3.5\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"354.3\" cy=\"80.1\" r=\"3.5\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"233.5\" cy=\"178.4\" r=\"3.5\" fill=\"var(--fig-vert, #047857)\"/><text x=\"62.3\" y=\"186.9\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><text x=\"350.9\" y=\"67.8\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\">B</text><text x=\"230.1\" y=\"164\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">C</text><text x=\"106\" y=\"94.2\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">corde : au-dessus de l'arc</text><text x=\"283.8\" y=\"187.8\" fill=\"var(--fig-vert, #047857)\" font-size=\"12\" font-weight=\"700\" text-anchor=\"start\">tangente : en dessous</text></svg>\n\n:::exemple Avec la définition seule\nPour $f(x) = x^2$ : $(1-t)x^2 + ty^2 - ((1-t)x + ty)^2 = t(1-t)(x - y)^2 \\ge 0$. La fonction carré est convexe, et même strictement.\n\nPour $f(x) = |x|$, c'est l'inégalité triangulaire.\n:::\n\n:::propriete Épigraphe\n$f$ est convexe si et seulement si l'ensemble des points situés au-dessus de sa courbe est une partie convexe du plan.\n:::\n\n:::propriete Lemme des trois pentes\nSi $f$ est convexe et $x \\lt y \\lt z$ dans $I$ :\n$$\\frac{f(y) - f(x)}{y - x} \\le \\frac{f(z) - f(x)}{z - x} \\le \\frac{f(z) - f(y)}{z - y}.$$\nAutrement dit, pour tout $a \\in I$, le taux d'accroissement en $a$ est une fonction croissante. La preuve est dans le théorème clé.\n:::\n\n:::theoreme Régularité\nUne fonction convexe sur un intervalle **ouvert** est continue. Elle admet en tout point une dérivée à gauche et une dérivée à droite, avec $f'_g \\le f'_d$.\n:::\n\n:::contre-exemple Aux bornes, la continuité peut tomber\nSur $[0 ; 1]$, la fonction nulle sur $[0 ; 1[$ et égale à $1$ en $1$ est convexe, mais discontinue en $1$.\n:::\n\n:::question Une fonction convexe est-elle toujours dérivable ?\nNon : $x \\mapsto |x|$ est convexe et non dérivable en $0$. On a $f'_g(0) = -1 \\le f'_d(0) = 1$, conformément au théorème.\n:::"
        },
        {
          "part": "II. Caractérisations par la dérivée",
          "content": ":::theoreme\nSi $f$ est dérivable sur $I$, il est équivalent de dire :\n• $f$ est convexe sur $I$ ;\n• $f'$ est croissante sur $I$ ;\n• la courbe est au-dessus de toutes ses tangentes : $f(x) \\ge f(a) + f'(a)(x - a)$ pour tous $a, x \\in I$.\n\nSi $f$ est deux fois dérivable, c'est encore équivalent à $f'' \\ge 0$ sur $I$.\n:::\n\n:::exemple Convexité des fonctions de référence\n• $\\exp$ est convexe sur $\\mathbb{R}$, car $\\exp'' = \\exp > 0$.\n• $\\ln$ est concave sur $]0 ; +\\infty[$, car $\\ln''(x) = -\\frac{1}{x^2} < 0$.\n• $x \\mapsto x^3$ est concave sur $]-\\infty ; 0]$ et convexe sur $[0 ; +\\infty[$.\n:::\n\n:::methode Obtenir une inégalité\n1. Choisir la fonction et vérifier sa convexité.\n2. **Tangente** : écrire que la courbe est au-dessus de la tangente en un point bien choisi.\n3. **Corde** : écrire que la courbe est sous la corde entre deux points bien choisis.\n:::\n\n:::exemple Trois inégalités à connaître\n• Tangente à $\\exp$ en $0$ : $e^x \\ge 1 + x$ sur $\\mathbb{R}$.\n• Tangente à $\\ln$ (concave) en $1$ : $\\ln x \\le x - 1$ sur $]0 ; +\\infty[$.\n• Corde de $\\sin$ (concave sur $[0 ; \\frac{\\pi}{2}]$) entre $0$ et $\\frac{\\pi}{2}$ : $\\sin x \\ge \\frac{2}{\\pi}x$.\n:::\n\n:::definition Point d'inflexion\nC'est un point où la convexité **change**. La courbe y traverse sa tangente. Si $f''$ existe en ce point, elle s'y annule.\n:::\n\n:::contre-exemple $f''(a) = 0$ ne suffit pas\nPour $f(x) = x^4$, $f''(0) = 0$ mais $f'' \\ge 0$ partout : il n'y a pas d'inflexion en $0$. Il faut un **changement de signe** de $f''$.\n:::\n\n:::question Strictement convexe équivaut-il à $f'' > 0$ ?\nNon. $f'' > 0$ entraîne la stricte convexité, mais $x \\mapsto x^4$ est strictement convexe alors que $f''(0) = 0$. La bonne condition, pour $f$ dérivable, est : $f'$ strictement croissante.\n:::"
        },
        {
          "part": "III. Inégalités de convexité",
          "content": ":::theoreme Inégalité de Jensen\nSi $f$ est convexe sur $I$, $x_1, \\dots, x_n \\in I$, et si $p_1, \\dots, p_n$ sont des poids positifs de somme $1$ :\n$$f\\left(\\sum_{i=1}^{n}p_ix_i\\right) \\le \\sum_{i=1}^{n}p_if(x_i).$$\n:::\n\n:::demonstration\n1. On raisonne par récurrence sur $n$. Pour $n = 2$, c'est la définition.\n2. Supposons le résultat vrai pour $n$ points et prenons $n + 1$ poids. Si $p_{n+1} = 1$, les autres poids sont nuls et l'égalité est évidente.\n3. Sinon, soit $y = \\sum_{i=1}^{n}\\frac{p_i}{1 - p_{n+1}}x_i \\in I$. Alors $\\sum_{i=1}^{n+1}p_ix_i = (1 - p_{n+1})y + p_{n+1}x_{n+1}$.\n4. La convexité donne $f\\left(\\sum p_ix_i\\right) \\le (1 - p_{n+1})f(y) + p_{n+1}f(x_{n+1})$. L'hypothèse de récurrence majore $f(y)$ et on conclut.\n:::\n\n:::exemple Moyennes arithmétique et géométrique\nPour des réels $x_i > 0$, la concavité de $\\ln$ donne $\\ln\\left(\\frac{x_1 + \\cdots + x_n}{n}\\right) \\ge \\frac{\\ln x_1 + \\cdots + \\ln x_n}{n}$. On passe à l'exponentielle :\n$$\\sqrt[n]{x_1x_2\\cdots x_n} \\le \\frac{x_1 + x_2 + \\cdots + x_n}{n}.$$\nAvec $n = 2$ : $\\sqrt{ab} \\le \\frac{a + b}{2}$. Parmi les rectangles de périmètre donné, le carré a donc la plus grande aire.\n:::\n\n:::propriete Version intégrale\nSi $g$ est continue sur $[a ; b]$ et $f$ convexe sur un intervalle ouvert contenant les valeurs de $g$ :\n$$f\\left(\\frac{1}{b-a}\\int_a^bg\\right) \\le \\frac{1}{b-a}\\int_a^bf \\circ g.$$\n:::\n\n:::propriete Inégalité de Young\nPour $a, b \\ge 0$ et $p, q > 1$ avec $\\frac{1}{p} + \\frac{1}{q} = 1$ : $ab \\le \\frac{a^p}{p} + \\frac{b^q}{q}$. On en déduit les inégalités de Hölder et de Minkowski.\n:::\n\n:::question Que devient Jensen avec $f(x) = x^2$ ?\n$\\left(\\sum p_ix_i\\right)^2 \\le \\sum p_ix_i^2$. En probabilités, c'est $E(X)^2 \\le E(X^2)$, c'est-à-dire $V(X) \\ge 0$.\n:::"
        },
        {
          "part": "IV. Convexité et optimisation",
          "content": ":::theoreme\nSoit $f$ convexe sur $I$.\n• Tout minimum local est un minimum **global**.\n• L'ensemble des points de minimum est un intervalle (vide, réduit à un point ou plus grand).\n• Si $f$ est dérivable et si $a$ est un point **intérieur** à $I$ : $f'(a) = 0$ équivaut à « $a$ est un point de minimum ».\n:::\n\n:::demonstration du premier point\n1. Soit $a$ un minimum local et $x \\in I$. Pour $t \\in ]0 ; 1]$ assez petit, $(1 - t)a + tx$ est assez proche de $a$ pour que $f(a) \\le f((1 - t)a + tx)$.\n2. La convexité donne $f(a) \\le (1 - t)f(a) + tf(x)$, donc $tf(a) \\le tf(x)$.\n3. On divise par $t > 0$ : $f(a) \\le f(x)$.\n:::\n\n:::contre-exemple Le point doit être intérieur\n$x \\mapsto x$ est convexe et dérivable sur $[0 ; 1]$. Son minimum est atteint en $0$, mais sa dérivée y vaut $1$. Au bord, seule subsiste l'implication « $f'(a) = 0$ entraîne que $a$ est un point de minimum ».\n:::\n\n:::exemple\n$f(x) = e^x - 2x$ est convexe sur $\\mathbb{R}$, car $f''(x) = e^x > 0$. Sa dérivée $e^x - 2$ s'annule en $\\ln 2$. Le minimum global est donc $f(\\ln 2) = 2 - 2\\ln 2$, sans dresser de tableau de variations.\n:::\n\nC'est une des raisons du succès des méthodes de descente en statistique : si la fonction à minimiser est convexe, un minimum local trouvé par l'algorithme est le bon."
        }
      ],
      "keyTheorem": {
        "title": "Caractérisation des fonctions convexes dérivables",
        "statement": "Soit $I$ un intervalle d'intérieur non vide et $f : I \\to \\mathbb{R}$ dérivable. Les assertions suivantes sont équivalentes :\n\n• (i) $f$ est convexe sur $I$ ;\n• (ii) $f'$ est croissante sur $I$ ;\n• (iii) pour tous $a, x \\in I$, $f(x) \\ge f(a) + f'(a)(x - a)$.\n\nEn particulier, si $f$ est deux fois dérivable, $f$ est convexe si et seulement si $f'' \\ge 0$ sur $I$.",
        "proof": "1. **Lemme des trois pentes.** Soit $x \\lt y \\lt z$ dans $I$ et $t = \\frac{y - x}{z - x} \\in ]0 ; 1[$, de sorte que $y = (1-t)x + tz$. La convexité donne $f(y) - f(x) \\le t(f(z) - f(x))$. Comme $y - x = t(z - x)$ :\n$$\\frac{f(y) - f(x)}{y - x} \\le \\frac{f(z) - f(x)}{z - x}.$$\nDe même, $f(y) - f(z) \\le (1-t)(f(x) - f(z))$ et $z - y = (1-t)(z - x)$ donnent $\\frac{f(z) - f(x)}{z - x} \\le \\frac{f(z) - f(y)}{z - y}$.\n\n2. **(i) implique (ii).** Soit $a \\lt b$ dans $I$. Pour $a \\lt x \\lt b$, le lemme donne\n$$\\frac{f(x) - f(a)}{x - a} \\le \\frac{f(b) - f(a)}{b - a} \\le \\frac{f(b) - f(x)}{b - x}.$$\nOn fait tendre $x$ vers $a$ à gauche, puis $x$ vers $b$ à droite : $f'(a) \\le \\frac{f(b) - f(a)}{b - a} \\le f'(b)$.\n\n3. **(ii) implique (iii).** Soit $a \\neq x$ dans $I$. Par les accroissements finis, $f(x) - f(a) = f'(c)(x - a)$ avec $c$ strictement entre $a$ et $x$.\n• Si $x > a$, alors $f'(c) \\ge f'(a)$ et $x - a > 0$.\n• Si $x \\lt a$, alors $f'(c) \\le f'(a)$ et $x - a \\lt 0$.\nDans les deux cas, $f'(c)(x - a) \\ge f'(a)(x - a)$.\n\n4. **(iii) implique (i).** Soit $x, y \\in I$, $t \\in [0 ; 1]$ et $z = (1-t)x + ty$. On applique (iii) au point $a = z$ :\n$$f(x) \\ge f(z) + f'(z)(x - z), \\qquad f(y) \\ge f(z) + f'(z)(y - z).$$\nOn multiplie par $1 - t \\ge 0$ et $t \\ge 0$, puis on ajoute. Le terme en $f'(z)$ est multiplié par $(1-t)x + ty - z = 0$. Il reste $(1-t)f(x) + tf(y) \\ge f(z)$.\n\n5. **Cas deux fois dérivable.** Si $f'' \\ge 0$, $f'$ est croissante par les accroissements finis appliqués à $f'$. Réciproquement, si $f'$ est croissante, ses taux d'accroissement sont positifs, donc leur limite $f''(a)$ l'est aussi."
      },
      "developments": [
        "**Inégalité de Jensen et inégalité arithmético-géométrique (niveau L1).** Jensen par récurrence sur le nombre de points, application à la fonction concave $\\ln$, cas d'égalité par stricte concavité. Corollaire exploitable dès le lycée : parmi les rectangles de périmètre donné, le carré a la plus grande aire.",
        "**Inégalités de Young, Hölder et Minkowski (niveau L2).** Pour $a, b > 0$ et $\\frac{1}{p} + \\frac{1}{q} = 1$, la concavité de $\\ln$ donne $\\ln\\left(\\frac{a^p}{p} + \\frac{b^q}{q}\\right) \\ge \\ln a + \\ln b$. Hölder s'en déduit par normalisation, et Minkowski fournit l'inégalité triangulaire de la norme $\\|\\cdot\\|_p$.",
        "**Régularité des fonctions convexes (niveau L2).** Sur un intervalle ouvert, existence des dérivées à gauche et à droite par le lemme des trois pentes, d'où la continuité. Contre-exemple aux bornes : la fonction nulle sur $[0 ; 1[$ et égale à $1$ en $1$.",
        "**Méthode de Newton pour une fonction convexe (niveau L2, lien avec l'algorithmique du lycée).** On suppose $f$ de classe $\\mathcal{C}^2$ sur $[a ; b]$, avec $f' > 0$, $f'' \\ge 0$ et $f(a) \\lt 0 \\lt f(b)$. La suite $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ issue de $x_0 = b$ décroît vers l'unique zéro $\\ell$ de $f$, et $0 \\le x_{n+1} - \\ell \\le \\frac{M_2}{2m_1}(x_n - \\ell)^2$ avec $m_1 = \\min f'$ et $M_2 = \\max f''$.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** Soit $f$ définie sur $]0 ; +\\infty[$ par $f(x) = x\\ln x$.\n1. Montrer que $f$ est convexe et en déduire que $x\\ln x \\ge x - 1$ pour tout $x > 0$.\n2. Soit $a$ et $b$ deux réels strictement positifs de somme $1$. Montrer que $a\\ln a + b\\ln b \\ge -\\ln 2$.\n3. Soit $p_1, \\dots, p_n$ des réels strictement positifs de somme $1$. Montrer que $\\sum_{i=1}^{n}p_i\\ln p_i \\ge -\\ln n$. Quand y a-t-il égalité ?\n\n:::demonstration Résolution\n1. $f'(x) = \\ln x + 1$ et $f''(x) = \\frac{1}{x} > 0$ : $f$ est strictement convexe. Sa tangente en $1$ a pour équation $y = f(1) + f'(1)(x - 1) = x - 1$. La courbe est au-dessus.\n2. On écrit la convexité au milieu de $a$ et $b$ : $f\\left(\\frac{a + b}{2}\\right) \\le \\frac{f(a) + f(b)}{2}$. Comme $\\frac{a + b}{2} = \\frac{1}{2}$, le membre de gauche vaut $\\frac{1}{2}\\ln\\frac{1}{2} = -\\frac{\\ln 2}{2}$. On multiplie par $2$.\n3. Jensen avec les poids $\\frac{1}{n}$ et les points $p_i$, de moyenne $\\frac{1}{n}$ : $f\\left(\\frac{1}{n}\\right) \\le \\frac{1}{n}\\sum_{i=1}^{n}f(p_i)$. Le membre de gauche vaut $-\\frac{\\ln n}{n}$. On multiplie par $n$. Comme $f$ est strictement convexe, il y a égalité si et seulement si tous les $p_i$ sont égaux à $\\frac{1}{n}$.\n:::\n\n**Notion en jeu.** Convexité d'une fonction, utilisée sous ses deux formes : position par rapport à une tangente, et inégalité de Jensen (position par rapport aux cordes).\n\n**Notions connexes.** Dérivée seconde, inégalités, moyennes, optimisation. En théorie de l'information, $-\\sum p_i\\ln p_i$ est l'**entropie** d'une loi : elle est maximale pour la loi uniforme.\n\n**Questions probables du jury :**\n\n:::question Retrouvez $x\\ln x \\ge x - 1$ sans parler de convexité.\nOn étudie $g(x) = x\\ln x - x + 1$. On a $g'(x) = \\ln x$, négatif sur $]0 ; 1]$ puis positif : $g$ est minimale en $1$ et $g(1) = 0$. C'est la preuve accessible à tout élève de terminale.\n:::\n\n:::question Peut-on prolonger $f$ en $0$ ?\nOui, par $f(0) = 0$, car $x\\ln x \\to 0$. La fonction prolongée reste convexe. Mais elle n'est pas dérivable en $0$ : $\\frac{f(x)}{x} = \\ln x \\to -\\infty$, il y a une tangente verticale.\n:::\n\n:::question Pourquoi la stricte convexité donne-t-elle le cas d'égalité ?\nSi deux points $p_i$ et $p_j$ étaient distincts, on les remplacerait par leur milieu : la moyenne ne changerait pas, et $f(p_i) + f(p_j)$ diminuerait strictement. L'inégalité de Jensen serait alors stricte.\n:::"
      ],
      "juryTips": [
        "Une fonction convexe n'est pas forcément dérivable ($x \\mapsto |x|$ en $0$). Sur un intervalle ouvert, elle est continue et admet en tout point une dérivée à gauche et une dérivée à droite.",
        "Aux bornes d'un intervalle fermé, la continuité peut tomber en défaut : pensez à la fonction nulle sur $[0 ; 1[$ et égale à $1$ en $1$.",
        "L'annulation de $f''$ ne suffit pas à définir un point d'inflexion : $f(x) = x^4$ vérifie $f''(0) = 0$ et reste convexe.",
        "La stricte convexité n'équivaut pas à $f'' > 0$ : $x \\mapsto x^4$ est strictement convexe alors que sa dérivée seconde s'annule en $0$.",
        "Situer la notion : en terminale, les équivalences entre caractérisations sont admises. Le jury attend que vous sachiez les démontrer avec le lemme des trois pentes et les accroissements finis, et que vous proposiez des inégalités utilisables en classe, comme $e^x \\ge 1 + x$."
      ],
      "recap": [
        "Convexe : $f((1-t)x + ty) \\le (1-t)f(x) + tf(y)$. Les cordes sont au-dessus de la courbe.",
        "$f$ dérivable : convexe $\\iff$ $f'$ croissante $\\iff$ courbe au-dessus de ses tangentes.",
        "$f$ deux fois dérivable : convexe $\\iff$ $f'' \\ge 0$.",
        "Point d'inflexion : $f''$ change de signe. L'annulation ne suffit pas.",
        "$e^x \\ge 1 + x$ et $\\ln x \\le x - 1$.",
        "Jensen : $f\\left(\\sum p_ix_i\\right) \\le \\sum p_if(x_i)$, d'où l'inégalité entre moyennes géométrique et arithmétique.",
        "Pour une fonction convexe, un minimum local est global ; en un point intérieur, $f'(a) = 0$ suffit."
      ]
    },
    {
      "id": "capes-09",
      "num": "Compl. 09",
      "title": "Suites et séries numériques : convergence, sommabilité et critères",
      "domain": "Analyse",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "Une suite approche-t-elle un nombre ? Une somme d'une infinité de termes a-t-elle un sens ? C'est la même question : une série est la suite de ses sommes partielles.\n\n**Le fil conducteur de la fiche :** prouver qu'une limite existe **sans la connaître**. On commence par les suites (monotones, adjacentes, récurrentes), puis on applique ces outils aux séries : termes positifs, convergence absolue, séries alternées.",
      "prerequis": [
        {
          "id": "TA2",
          "pour": "limites de suites et convergence monotone en terminale"
        },
        {
          "id": "L1-SUI",
          "pour": "suites numériques, comparaison, suites récurrentes"
        },
        {
          "id": "L1-REL",
          "pour": "borne supérieure et complétude de $\\mathbb{R}$"
        },
        {
          "id": "L2-SER",
          "pour": "séries numériques, le cours complet"
        },
        {
          "id": "L3-SDF",
          "pour": "suites et séries de fonctions, au programme des écrits"
        },
        {
          "id": "L3-SER",
          "pour": "séries entières, au programme des écrits"
        }
      ],
      "prerequisites": [
        "Au concours : suites réelles (convergence, suites extraites, suites récurrentes, suites arithmético-géométriques), séries à termes positifs, convergence absolue et séries alternées sont au programme des écrits de la voie bac + 3. Le jury 2026 signale des confusions fréquentes entre somme et série de Riemann.",
        "Hors programme : les familles sommables, le produit de Cauchy et le théorème de Fubini pour les séries doubles ne sont cités par aucun des deux programmes des écrits. La transformation d'Abel et le réarrangement de Riemann sont aussi un approfondissement. Ces points sont regroupés dans la partie V.",
        "Situation dans les programmes : en première, suites arithmétiques et géométriques et somme de leurs termes. En terminale spécialité, limites de suites, théorème de convergence monotone et limite de $q^n$ ; des sommes comme $\\sum_{k=1}^{n}\\frac{1}{k^2}$ y sont étudiées en exercice.",
        "Relations de comparaison $o$, $O$ et $\\sim$, développements limités usuels.",
        "Intégrale sur un segment et croissance de l'intégrale, pour comparer une série et une intégrale (complément 06)."
      ],
      "plan": [
        {
          "part": "I. Suites réelles : prouver une convergence",
          "content": ":::definition Limite finie\n$(u_n)$ **converge** vers $\\ell \\in \\mathbb{R}$ si, pour tout $\\varepsilon > 0$, il existe un rang $N$ tel que $|u_n - \\ell| \\le \\varepsilon$ pour tout $n \\ge N$. La limite est alors unique.\n:::\n\n:::exemple Avec la définition\n$\\frac{n + 3}{n + 1} \\to 1$ : l'écart à $1$ vaut $\\frac{2}{n + 1}$. Il est inférieur à $\\varepsilon$ dès que $n \\ge \\frac{2}{\\varepsilon}$.\n:::\n\n:::theoreme Convergence monotone\nToute suite croissante et majorée converge. Toute suite croissante non majorée tend vers $+\\infty$.\n:::\n\n:::demonstration\n1. L'ensemble $\\{u_n : n \\in \\mathbb{N}\\}$ est non vide et majoré : il a une borne supérieure $\\ell$.\n2. Soit $\\varepsilon > 0$. Comme $\\ell - \\varepsilon$ n'est pas un majorant, il existe $N$ tel que $u_N > \\ell - \\varepsilon$.\n3. Pour $n \\ge N$, la croissance donne $\\ell - \\varepsilon \\lt u_N \\le u_n \\le \\ell$. Donc $|u_n - \\ell| \\le \\varepsilon$.\n4. Si la suite n'est pas majorée, pour tout $A$ il existe $N$ avec $u_N > A$, donc $u_n > A$ pour $n \\ge N$.\n:::\n\n:::attention\nCe théorème donne l'**existence** de la limite, pas sa valeur. Une suite croissante majorée par $5$ ne converge pas forcément vers $5$.\n:::\n\n:::theoreme Suites adjacentes\nSi $(a_n)$ est croissante, $(b_n)$ décroissante et si $b_n - a_n \\to 0$, alors les deux suites convergent vers la même limite $\\ell$. De plus, $a_n \\le \\ell \\le b_n$ pour tout $n$ : on dispose d'un encadrement.\n:::\n\n:::definition Suite extraite\nC'est une suite $(u_{\\varphi(n)})$, avec $\\varphi : \\mathbb{N} \\to \\mathbb{N}$ strictement croissante. Par exemple $(u_{2n})$.\n:::\n\n:::propriete Trois faits sur les suites extraites\n• Si $(u_n)$ converge vers $\\ell$, toutes ses suites extraites convergent vers $\\ell$.\n• Si $(u_{2n})$ et $(u_{2n+1})$ convergent vers la **même** limite $\\ell$, alors $(u_n)$ converge vers $\\ell$.\n• **Bolzano-Weierstrass** : de toute suite bornée, on peut extraire une suite convergente.\n:::\n\n:::exemple Prouver une divergence\n$u_n = (-1)^n$ : $u_{2n} = 1$ et $u_{2n+1} = -1$. Deux suites extraites ont des limites différentes, donc $(u_n)$ diverge.\n:::\n\n:::remarque Suites de Cauchy\nUne suite réelle converge si et seulement si ses termes deviennent arbitrairement proches **entre eux**. C'est la complétude de $\\mathbb{R}$. Elle est fausse dans $\\mathbb{Q}$ : une suite de rationnels qui tend vers $\\sqrt{2}$ n'a pas de limite rationnelle.\n:::\n\n:::question Si $u_{n+1} - u_n \\to 0$, la suite converge-t-elle ?\nNon : $u_n = \\sqrt{n}$ vérifie $u_{n+1} - u_n = \\frac{1}{\\sqrt{n+1} + \\sqrt{n}} \\to 0$ et tend vers $+\\infty$. Le critère de Cauchy demande plus : comparer $u_p$ et $u_q$ pour **tous** les grands indices, pas seulement deux termes voisins.\n:::"
        },
        {
          "part": "II. Suites récurrentes",
          "content": "### Suites arithmético-géométriques\n\n:::definition\nCe sont les suites vérifiant $u_{n+1} = au_n + b$ pour tout $n$. Si $a = 1$, la suite est arithmétique. Si $b = 0$, elle est géométrique.\n:::\n\n:::methode Trouver l'expression de $u_n$ quand $a \\neq 1$\n1. Chercher le point fixe : $\\ell = a\\ell + b$, donc $\\ell = \\frac{b}{1 - a}$.\n2. Poser $v_n = u_n - \\ell$. En soustrayant les deux égalités, $v_{n+1} = av_n$.\n3. Conclure : $u_n = \\ell + a^n(u_0 - \\ell)$.\n4. Si $|a| < 1$, $u_n \\to \\ell$. Si $|a| > 1$ et $u_0 \\neq \\ell$, la suite diverge.\n:::\n\n:::exemple\n$u_0 = 10$ et $u_{n+1} = 0{,}6\\,u_n + 8$. Le point fixe est $\\ell = \\frac{8}{0{,}4} = 20$. Donc $u_n = 20 - 10 \\times 0{,}6^n$, qui tend vers $20$. Contrôle : $u_1 = 14$ dans les deux formules.\n:::\n\n### Le cas général $u_{n+1} = f(u_n)$\n\n:::methode Étudier une suite récurrente\n1. **Intervalle stable** : trouver $I$ contenant $u_0$ avec $f(I) \\subset I$. La suite est alors bien définie et reste dans $I$.\n2. **Monotonie** : étudier le signe de $f(x) - x$ sur $I$, ou utiliser la croissance de $f$.\n3. **Convergence** : appliquer le théorème de convergence monotone.\n4. **Limite** : si $f$ est continue en $\\ell$, alors $f(\\ell) = \\ell$. On résout, puis on élimine les solutions impossibles.\n:::\n\n:::propriete Selon les variations de $f$ sur $I$\n• $f$ **croissante** : $(u_n)$ est monotone. Le signe de $u_1 - u_0$ donne son sens de variation.\n• $f$ **décroissante** : $(u_{2n})$ et $(u_{2n+1})$ sont monotones, de sens contraires.\n• $|f'| \\le k < 1$ sur $I$ et $f(\\ell) = \\ell$ avec $\\ell \\in I$ : alors $|u_n - \\ell| \\le k^n|u_0 - \\ell|$, donc $u_n \\to \\ell$.\n:::\n\n:::exemple $u_0 = 0$ et $u_{n+1} = \\sqrt{u_n + 2}$\n1. Sur $I = [0 ; 2]$, $f(x) = \\sqrt{x + 2}$ est croissante, avec $f(0) = \\sqrt{2}$ et $f(2) = 2$. Donc $f(I) \\subset I$.\n2. $f$ est croissante et $u_1 = \\sqrt{2} \\ge u_0$ : par récurrence, $(u_n)$ est croissante.\n3. Elle est majorée par $2$, donc elle converge vers $\\ell \\in [0 ; 2]$.\n4. $f$ est continue : $\\ell = \\sqrt{\\ell + 2}$, donc $\\ell^2 - \\ell - 2 = 0$ et $\\ell \\in \\{-1 ; 2\\}$. Comme $\\ell \\ge 0$, $\\ell = 2$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 290\" width=\"420\" height=\"290\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Construction en escalier de la suite définie par u0 = 0 et le terme suivant égal à la racine carrée du terme précédent plus 2. Les marches, entre la courbe et la droite y = x, montent vers le point d'abscisse 2.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap09-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"12\" y1=\"251.3\" x2=\"408\" y2=\"251.3\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap09-m)\"/><line x1=\"48\" y1=\"282\" x2=\"48\" y2=\"10\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap09-m)\"/><path d=\"M48 127.2 L55.3 125.3 L62.5 123.5 L69.8 121.7 L77 119.9 L84.3 118.2 L91.5 116.4 L98.8 114.7 L106 113 L113.3 111.3 L120.5 109.7 L127.8 108.1 L135 106.4 L142.3 104.9 L149.5 103.3 L156.8 101.7 L164 100.2 L171.3 98.6 L178.5 97.1 L185.8 95.6 L193 94.1 L200.3 92.7 L207.5 91.2 L214.8 89.8 L222 88.3 L229.3 86.9 L236.5 85.5 L243.8 84.1 L251 82.7 L258.3 81.3 L265.5 80 L272.8 78.6 L280 77.3 L287.3 75.9 L294.5 74.6 L301.8 73.3 L309 72 L316.3 70.7 L323.5 69.4 L330.7 68.2 L338 66.9 L345.3 65.6 L352.5 64.4 L359.8 63.1 L367 61.9 L374.3 60.7 L381.5 59.5 L388.8 58.3 L396 57.1\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"48\" y1=\"251.3\" x2=\"372\" y2=\"14.4\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.8\"/><path d=\"M48 251.3 L48 127.2 L217.7 127.2 L217.7 89.2 L269.7 89.2 L269.7 79.2 L283.4 79.2 L283.4 76.7 L286.8 76.7\" fill=\"none\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"217.7\" y1=\"251.3\" x2=\"217.7\" y2=\"127.2\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><line x1=\"269.7\" y1=\"251.3\" x2=\"269.7\" y2=\"89.2\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><line x1=\"288\" y1=\"251.3\" x2=\"288\" y2=\"75.8\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><circle cx=\"288\" cy=\"75.8\" r=\"3.5\" fill=\"var(--fig-vert, #047857)\"/><text x=\"55.2\" y=\"268.8\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">u₀</text><text x=\"217.7\" y=\"268.8\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">u₁</text><text x=\"266.1\" y=\"268.8\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">u₂</text><text x=\"296.4\" y=\"268.8\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\">2</text><text x=\"330\" y=\"88.1\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">y = √(x + 2)</text><text x=\"324\" y=\"27.5\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" text-anchor=\"end\">y = x</text></svg>\n\n:::attention L'équation $f(\\ell) = \\ell$ ne prouve rien toute seule\nPour $u_0 = 1$ et $u_{n+1} = 2u_n + 1$, l'équation donne $\\ell = -1$. Pourtant $u_n = 2^{n+1} - 1 \\to +\\infty$. Il faut **d'abord** démontrer la convergence.\n:::\n\n:::question Si $f$ est croissante, la suite $(u_n)$ est-elle croissante ?\nPas forcément : elle est monotone, dans un sens ou dans l'autre. Avec $f(x) = \\sqrt{x + 2}$ et $u_0 = 7$, $u_1 = 3 < u_0$ : la suite décroît vers $2$.\n:::"
        },
        {
          "part": "III. Séries à termes positifs",
          "content": ":::definition\nLa série $\\sum u_n$ converge si la suite des sommes partielles $S_n = \\sum_{k=0}^{n}u_k$ converge. Sa limite $S$ est la **somme** de la série. Le **reste** est $R_n = S - S_n = \\sum_{k \\ge n+1}u_k$.\n:::\n\n:::propriete Condition nécessaire\nSi $\\sum u_n$ converge, alors $u_n \\to 0$, car $u_n = S_n - S_{n-1}$.\n:::\n\n:::contre-exemple La réciproque est fausse : série harmonique\n$\\frac{1}{n} \\to 0$, mais $\\sum \\frac{1}{n}$ diverge. En effet, $S_{2n} - S_n = \\frac{1}{n+1} + \\cdots + \\frac{1}{2n} \\ge n \\times \\frac{1}{2n} = \\frac{1}{2}$. Si $(S_n)$ convergeait, cette différence tendrait vers $0$.\n:::\n\n:::exemple Série géométrique\nPour $|q| < 1$, $\\sum_{n=0}^{+\\infty}q^n = \\frac{1}{1 - q}$. Pour $|q| \\ge 1$, la série diverge. Application : $0{,}999\\ldots = \\frac{9}{10}\\sum_{n=0}^{+\\infty}\\frac{1}{10^n} = \\frac{9}{10} \\times \\frac{10}{9} = 1$.\n:::\n\n:::theoreme Comparaison\nUne série à termes **positifs** converge si et seulement si ses sommes partielles sont majorées. Donc, pour des suites positives :\n• si $u_n \\le v_n$, ou si $u_n = O(v_n)$, et si $\\sum v_n$ converge, alors $\\sum u_n$ converge ;\n• si $u_n \\sim v_n$, les deux séries ont la même nature.\n:::\n\n:::theoreme Séries de Riemann\n$\\sum \\frac{1}{n^\\alpha}$ converge si et seulement si $\\alpha > 1$.\n:::\n\n:::demonstration pour $\\alpha > 0$, par comparaison à une intégrale\n1. $f : t \\mapsto t^{-\\alpha}$ est positive et décroissante sur $[1 ; +\\infty[$. Donc $f(k+1) \\le \\int_k^{k+1}f \\le f(k)$.\n2. En sommant : $\\sum_{k=2}^{n+1}f(k) \\le \\int_1^{n+1}f \\le \\sum_{k=1}^{n}f(k)$. La série et l'intégrale sont donc bornées ensemble, ou ne le sont ni l'une ni l'autre.\n3. $\\int_1^{+\\infty}t^{-\\alpha}\\,dt$ converge si et seulement si $\\alpha > 1$ (complément 06).\n4. Si $\\alpha \\le 0$, le terme général ne tend pas vers $0$ : la série diverge.\n:::\n\n:::propriete Règle de d'Alembert\nSi $u_n > 0$ et $\\frac{u_{n+1}}{u_n} \\to L$ : la série converge si $L < 1$, elle diverge si $L > 1$. Si $L = 1$, on ne peut pas conclure.\n:::\n\n:::exemple\n• $\\sum \\frac{n^2}{2^n}$ : le rapport $\\frac{1}{2}\\left(\\frac{n+1}{n}\\right)^2$ tend vers $\\frac{1}{2}$, elle converge.\n• $\\sum \\frac{n}{n^3 + 1}$ : terme général positif, équivalent à $\\frac{1}{n^2}$, elle converge.\n:::\n\n:::question Somme de Riemann ou série de Riemann ?\n$\\sum \\frac{1}{n^\\alpha}$ est une **série** de Riemann : on ajoute des termes fixés. $\\frac{1}{n}\\sum_{k=1}^{n}f\\left(\\frac{k}{n}\\right)$ est une **somme** de Riemann : tous les termes changent avec $n$, et la limite est une intégrale.\n:::"
        },
        {
          "part": "IV. Convergence absolue et séries alternées",
          "content": ":::theoreme\nSi $\\sum |u_n|$ converge, alors $\\sum u_n$ converge. On dit que la série converge **absolument**.\n:::\n\n:::demonstration pour une série réelle\nOn a $0 \\le u_n + |u_n| \\le 2|u_n|$. Par comparaison, $\\sum(u_n + |u_n|)$ converge. Par différence avec $\\sum |u_n|$, $\\sum u_n$ converge.\n:::\n\n:::exemple\n$\\sum \\frac{\\sin n}{n^2}$ converge absolument, car $\\left|\\frac{\\sin n}{n^2}\\right| \\le \\frac{1}{n^2}$.\n:::\n\n:::theoreme Critère des séries alternées\nSi $(u_n)$ **décroît** vers $0$, alors $\\sum (-1)^nu_n$ converge. Le reste $R_n$ est du signe de son premier terme, et $|R_n| \\le u_{n+1}$.\n:::\n\n:::exemple La série harmonique alternée\n$\\sum_{n \\ge 1}\\frac{(-1)^{n+1}}{n}$ converge, et sa somme est $\\ln 2$ (complément 06, variante d'exercice). Elle ne converge pas absolument : on dit qu'elle est **semi-convergente**. Avec $10$ termes, l'erreur est au plus $\\frac{1}{11}$.\n:::\n\n:::contre-exemple Sans décroissance, le critère est faux\nPour $k \\ge 1$, soit $u_{2k} = \\frac{1}{k}$ et $u_{2k+1} = \\frac{1}{k^2}$. Alors $u_n \\to 0$, mais $\\sum (-1)^nu_n$ diverge : deux termes consécutifs ont pour somme $\\frac{1}{k} - \\frac{1}{k^2}$.\n:::\n\n:::attention Les équivalents ne suffisent plus\nSi le signe varie, $u_n \\sim v_n$ ne permet pas de conclure. Avec $v_n = \\frac{(-1)^n}{\\sqrt{n}}$ et $u_n = v_n + \\frac{1}{n}$, on a $u_n \\sim v_n$. Pourtant $\\sum v_n$ converge et $\\sum u_n$ diverge.\n:::\n\n:::methode Déterminer la nature d'une série\n1. Le terme général tend-il vers $0$ ? Sinon, la série diverge.\n2. Est-il positif ? Chercher un équivalent ou une majoration, comparer à une série de Riemann ou géométrique.\n3. Sinon, étudier $\\sum |u_n|$.\n4. Si elle diverge, essayer le critère des séries alternées, ou un développement limité du terme général.\n:::"
        },
        {
          "part": "V. Pour aller plus loin : sommabilité et réarrangements",
          "content": "Cette partie est hors des programmes des écrits, sauf l'application finale à $\\sum \\frac{1}{k}$.\n\n:::theoreme Changer l'ordre des termes\nUne série réelle garde la même somme pour **tout** réarrangement de ses termes si et seulement si elle converge absolument.\n:::\n\n:::exemple Un réarrangement qui change la somme\nDans $\\sum \\frac{(-1)^{n+1}}{n} = \\ln 2$, si on place chaque fois deux termes positifs puis un négatif, $1 + \\frac{1}{3} - \\frac{1}{2} + \\frac{1}{5} + \\frac{1}{7} - \\frac{1}{4} + \\cdots$, on obtient $\\frac{3}{2}\\ln 2$.\n:::\n\n:::remarque Familles sommables\nPour des réels positifs, on peut sommer par paquets, dans n'importe quel ordre. Pour des réels ou des complexes, il faut que la famille des modules soit sommable. Le théorème de Fubini permet alors d'échanger les deux sommes d'une série double.\n:::\n\n:::propriete Produit de Cauchy\nSi $\\sum a_n$ et $\\sum b_n$ convergent absolument, la série de terme général $c_n = \\sum_{k=0}^{n}a_kb_{n-k}$ converge absolument, et sa somme est le produit des deux sommes. Application : $\\exp(a + b) = \\exp(a)\\exp(b)$ à partir de la série exponentielle.\n:::\n\n:::propriete Transformation d'Abel\nSi $(a_n)$ décroît vers $0$ et si les sommes partielles de $\\sum b_n$ sont bornées, $\\sum a_nb_n$ converge. Exemple : $\\sum \\frac{\\cos(n\\theta)}{n}$ pour $\\theta \\notin 2\\pi\\mathbb{Z}$.\n:::\n\n:::exemple Constante d'Euler\n$\\sum_{k=1}^{n}\\frac{1}{k} = \\ln n + \\gamma + o(1)$, avec $\\gamma \\approx 0{,}577$. Cette application-là est à la portée des écrits.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Critère spécial des séries alternées",
        "statement": "Soit $(u_n)_{n \\ge 0}$ une suite réelle décroissante de limite nulle. Alors la série $\\sum (-1)^nu_n$ converge.\n\nDe plus, pour tout $n \\in \\mathbb{N}$, le reste $R_n = \\sum_{k=n+1}^{+\\infty}(-1)^ku_k$ est du signe de $(-1)^{n+1}$ et vérifie $|R_n| \\le u_{n+1}$.",
        "proof": "1. **Positivité.** La suite $(u_n)$ décroît vers $0$, donc $u_n \\ge 0$ pour tout $n$.\n\n2. **Suites adjacentes.** Soit $S_n = \\sum_{k=0}^{n}(-1)^ku_k$. On a :\n• $S_{2n+2} - S_{2n} = u_{2n+2} - u_{2n+1} \\le 0$ : $(S_{2n})$ décroît ;\n• $S_{2n+3} - S_{2n+1} = u_{2n+2} - u_{2n+3} \\ge 0$ : $(S_{2n+1})$ croît ;\n• $S_{2n+1} - S_{2n} = -u_{2n+1} \\to 0$.\nCes deux suites sont adjacentes : elles ont une limite commune $S$.\n\n3. **Convergence.** Les suites extraites d'indices pairs et impairs convergent vers $S$, donc $(S_n)$ converge vers $S$. La série converge et $R_n = S - S_n$.\n\n4. **Encadrement.** Une suite croissante est majorée par sa limite, une suite décroissante minorée par la sienne. Pour tout $p$ : $S_{2p+1} \\le S \\le S_{2p}$ et $S_{2p+1} \\le S \\le S_{2p+2}$.\n\n5. **Reste d'indice pair $n = 2p$.** De $S_{2p+1} \\le S \\le S_{2p}$, on tire $-u_{2p+1} = S_{2p+1} - S_{2p} \\le R_{2p} \\le 0$. Donc $R_n$ est négatif, du signe de $(-1)^{n+1}$, et $|R_n| \\le u_{n+1}$.\n\n6. **Reste d'indice impair $n = 2p + 1$.** De $S_{2p+1} \\le S \\le S_{2p+2}$, on tire $0 \\le R_{2p+1} \\le S_{2p+2} - S_{2p+1} = u_{2p+2}$. Donc $R_n$ est positif et $|R_n| \\le u_{n+1}$."
      },
      "developments": [
        "**Théorème de réarrangement de Riemann (niveau L2).** Si $\\sum u_n$ est une série réelle semi-convergente, pour tout $\\ell \\in \\mathbb{R}$ il existe une bijection $\\sigma$ de $\\mathbb{N}$ telle que $\\sum u_{\\sigma(n)}$ converge vers $\\ell$. Preuve par un algorithme glouton, qui utilise la divergence des séries des parties positives et négatives.",
        "**Développement asymptotique de la série harmonique (niveau L1-L2).** $H_n = \\ln n + \\gamma + \\frac{1}{2n} + o\\left(\\frac{1}{n}\\right)$, en étudiant la série de terme $\\frac{1}{n} - \\ln\\left(1 + \\frac{1}{n}\\right)$, puis son reste par comparaison.",
        "**Comparaison série-intégrale (niveau L1, lien avec la terminale).** Pour $f$ positive et décroissante, $\\int_n^{n+1}f \\le f(n) \\le \\int_{n-1}^{n}f$, d'où la nature des séries de Riemann et l'équivalent $\\sum_{k=n+1}^{+\\infty}\\frac{1}{k^2} \\sim \\frac{1}{n}$.",
        "**Produit de Cauchy (niveau L2).** Preuve pour des séries absolument convergentes, application à $\\exp(a + b) = \\exp(a)\\exp(b)$ pour $a, b \\in \\mathbb{C}$. Contre-exemple : le produit de Cauchy de $\\sum \\frac{(-1)^n}{\\sqrt{n+1}}$ par elle-même a un terme général de module au moins $1$, donc diverge.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** Pour $n \\ge 1$, on pose $S_n = \\sum_{k=1}^{n}\\frac{1}{k^2}$ et $T_n = S_n + \\frac{1}{n}$.\n1. Montrer que les suites $(S_n)$ et $(T_n)$ sont adjacentes. Que peut-on en conclure ?\n2. On note $S$ leur limite. Montrer que $\\frac{1}{n+1} \\le S - S_n \\le \\frac{1}{n}$.\n3. On donne $S_{10} \\approx 1{,}5498$. En déduire un encadrement de $S$.\n4. Montrer que $\\sum_{n \\ge 1}\\frac{(-1)^{n+1}}{n^2}$ converge et exprimer sa somme $A$ en fonction de $S$.\n\n:::demonstration Résolution\n1. $S_{n+1} - S_n = \\frac{1}{(n+1)^2} > 0$. Et $T_{n+1} - T_n = \\frac{1}{(n+1)^2} + \\frac{1}{n+1} - \\frac{1}{n} = \\frac{1}{(n+1)^2} - \\frac{1}{n(n+1)} = -\\frac{1}{n(n+1)^2} < 0$. Enfin $T_n - S_n = \\frac{1}{n} \\to 0$. Les suites sont adjacentes : elles convergent vers la même limite, donc la série $\\sum \\frac{1}{n^2}$ converge.\n2. $S \\le T_n$ donne $S - S_n \\le \\frac{1}{n}$. Pour la minoration, $\\frac{1}{k^2} \\ge \\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$. On somme pour $k \\ge n + 1$ : $S - S_n \\ge \\frac{1}{n+1}$.\n3. $1{,}5498 + \\frac{1}{11} \\approx 1{,}6407$ et $1{,}5498 + \\frac{1}{10} = 1{,}6498$. Donc $1{,}640 \\le S \\le 1{,}650$.\n4. $\\left|\\frac{(-1)^{n+1}}{n^2}\\right| = \\frac{1}{n^2}$ : la série converge absolument. Dans $S - A$, les termes impairs s'annulent et les termes pairs doublent : $S - A = 2\\sum_{k \\ge 1}\\frac{1}{(2k)^2} = \\frac{S}{2}$. Donc $A = \\frac{S}{2}$.\n:::\n\n**Notion en jeu.** Convergence d'une suite par les suites adjacentes, et son application à une série à termes positifs. L'intérêt est double : l'existence de la limite et un encadrement.\n\n**Notions connexes.** Convergence monotone, sommes télescopiques, séries de Riemann, comparaison série-intégrale, valeurs approchées.\n\n**Questions probables du jury :**\n\n:::question Connaissez-vous la valeur de $S$ ?\n$S = \\frac{\\pi^2}{6} \\approx 1{,}6449$. On peut l'obtenir avec les séries de Fourier (complément 02). L'encadrement de la question 3 est cohérent.\n:::\n\n:::question Pourquoi a-t-on le droit de regrouper les termes pairs à la question 4 ?\nOn peut soustraire terme à terme deux séries convergentes. Le terme d'indice $n$ de $S - A$ est nul si $n$ est impair, et vaut $\\frac{2}{n^2}$ si $n$ est pair. On n'a donc pas changé l'ordre des termes.\n:::\n\n:::question Cette méthode prouve-t-elle que $\\sum \\frac{1}{n}$ converge ?\nNon, et elle ne le peut pas : cette série diverge. On ne trouverait pas de majorant, car $\\sum_{k=n+1}^{2n}\\frac{1}{k} \\ge \\frac{1}{2}$ pour tout $n$.\n:::"
      ],
      "juryTips": [
        "Avant de résoudre $f(\\ell) = \\ell$, prouvez que la suite converge et que $f$ est continue en $\\ell$. C'est l'oubli le plus fréquent sur les suites récurrentes.",
        "L'équivalence ne conserve la nature que pour des séries de signe constant à partir d'un certain rang : $u_n = \\frac{(-1)^n}{\\sqrt{n}} + \\frac{1}{n}$ est équivalent à $\\frac{(-1)^n}{\\sqrt{n}}$, et les deux séries n'ont pas la même nature.",
        "Le critère des séries alternées exige la décroissance : ayez le contre-exemple de la partie IV en tête.",
        "La règle de d'Alembert ne permet pas de conclure lorsque la limite du rapport vaut $1$ : $\\sum \\frac{1}{n}$ diverge et $\\sum \\frac{1}{n^2}$ converge, avec la même limite $1$.",
        "Sachez expliquer pourquoi la convergence absolue autorise à réordonner les termes, et donner un contre-exemple : la série harmonique alternée réarrangée a pour somme $\\frac{3}{2}\\ln 2$ au lieu de $\\ln 2$.",
        "Situer la notion : au lycée, la somme des termes d'une suite géométrique et sa limite pour $|q| \\lt 1$ constituent le premier exemple de série. Le jury apprécie qu'on l'exploite, par exemple avec $0{,}999\\ldots = 1$."
      ],
      "recap": [
        "Suite croissante majorée : elle converge. Suites adjacentes : même limite, avec un encadrement.",
        "Une suite convergente a toutes ses suites extraites de même limite ; deux limites différentes prouvent la divergence.",
        "$u_{n+1} = au_n + b$ avec $a \\neq 1$ : $u_n = \\ell + a^n(u_0 - \\ell)$, où $\\ell = \\frac{b}{1-a}$.",
        "$u_{n+1} = f(u_n)$ : intervalle stable, monotonie, convergence, puis $f(\\ell) = \\ell$ si $f$ est continue.",
        "$\\sum u_n$ converge entraîne $u_n \\to 0$ ; la réciproque est fausse.",
        "$\\sum q^n$ converge si et seulement si $|q| < 1$ ; $\\sum \\frac{1}{n^\\alpha}$ si et seulement si $\\alpha > 1$.",
        "Comparaison et équivalents : séries de signe constant. Sinon, étudier $\\sum |u_n|$.",
        "$(u_n)$ décroît vers $0$ : $\\sum (-1)^nu_n$ converge et $|R_n| \\le u_{n+1}$."
      ]
    },
    {
      "id": "capes-10",
      "num": "Compl. 10",
      "title": "Arithmétique dans Z : divisibilité, pgcd, congruences et cryptographie RSA",
      "domain": "Algèbre & Arithmétique",
      "level": "CAPES — complément disciplinaire (niveau licence)",
      "complement": true,
      "intro": "L'arithmétique étudie les nombres entiers : les partager, les décomposer, comparer leurs restes. C'est une partie très ancienne des mathématiques, et c'est elle qui protège aujourd'hui de nombreux échanges sur internet.\n\n**Le fil conducteur de la fiche :** tout part de la division euclidienne. Elle donne l'algorithme d'Euclide, puis Bézout et Gauss, puis la décomposition en facteurs premiers, puis le calcul modulo $n$, et enfin le chiffrement RSA.",
      "prerequis": [
        {
          "id": "TX3",
          "pour": "divisibilité et congruences en maths expertes"
        },
        {
          "id": "TX4",
          "pour": "Bézout, Gauss, nombres premiers et petit théorème de Fermat"
        },
        {
          "id": "L1-LOG",
          "pour": "récurrence et construction de $\\mathbb{N}$, $\\mathbb{Z}$ et $\\mathbb{Q}$ (section 8)"
        },
        {
          "id": "L3-GRP1",
          "pour": "groupes cycliques et théorème de Lagrange"
        },
        {
          "id": "L3-ANN",
          "pour": "anneaux, idéaux et corps"
        },
        {
          "id": "L1-CMP",
          "pour": "l'arithmétique des polynômes, construite sur le même modèle"
        }
      ],
      "prerequisites": [
        "Au concours : divisibilité, nombres premiers, PGCD, Bézout, Gauss, congruences, anneau $\\mathbb{Z}/n\\mathbb{Z}$ et indicatrice d'Euler sont au programme des écrits de la voie bac + 3.",
        "Situation dans les programmes : multiples, diviseurs, nombres premiers et décomposition au cycle 4. En seconde, multiples, diviseurs et parité seulement : les nombres premiers ne figurent plus au programme de 2026. En maths expertes, division euclidienne, congruences, PGCD, Bézout, Gauss, nombres premiers (infinité, décomposition), petit théorème de Fermat, avec des activités de chiffrement.",
        "Construction de $\\mathbb{N}$, $\\mathbb{Z}$ et $\\mathbb{Q}$ : elle figure dans la rubrique « Nombres réels et suites réelles » du programme de la voie bac + 3. Cours, exercice et DS sont dans le chapitre de licence L1-LOG, partie 3 ; la présentation axiomatique de $\\mathbb{R}$ est dans L1-REL.",
        "Récurrence, et propriété fondamentale de $\\mathbb{N}$ : toute partie non vide admet un plus petit élément.",
        "Algorithmique : boucles et fonctions en Python (algorithme d'Euclide, exponentiation modulaire rapide)."
      ],
      "plan": [
        {
          "part": "I. Division euclidienne, PGCD et algorithme d'Euclide",
          "content": ":::theoreme Division euclidienne\nPour $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{N}^{\\ast}$, il existe un **unique** couple d'entiers $(q, r)$ tel que $a = bq + r$ et $0 \\le r \\lt b$.\n:::\n\n:::exemple Avec un nombre négatif\n$-17 = 5 \\times (-4) + 3$ : le reste de $-17$ dans la division par $5$ est $3$. L'écriture $-17 = 5 \\times (-3) - 2$ est juste, mais $-2$ n'est pas un reste.\n:::\n\n:::propriete Sous-groupes de $\\mathbb{Z}$\nCe sont exactement les $n\\mathbb{Z}$, avec $n \\in \\mathbb{N}$.\n:::\n\n:::definition PGCD et PPCM\nLe PGCD de $a$ et $b$, noté $a \\wedge b$, est l'entier naturel tel que $a\\mathbb{Z} + b\\mathbb{Z} = (a \\wedge b)\\mathbb{Z}$. Le PPCM, noté $a \\vee b$, est tel que $a\\mathbb{Z} \\cap b\\mathbb{Z} = (a \\vee b)\\mathbb{Z}$. On a $(a \\wedge b)(a \\vee b) = |ab|$.\n:::\n\nC'est bien « le plus grand diviseur commun » du collège, dès que $a$ et $b$ ne sont pas tous les deux nuls : voir l'étape 3 du théorème clé.\n\n:::propriete Algorithme d'Euclide\nSi $a = bq + r$, alors $a \\wedge b = b \\wedge r$. On répète la division jusqu'à un reste nul : le PGCD est le **dernier reste non nul**.\n:::\n\n:::exemple PGCD de 48 et 35, puis relation de Bézout\n\n| Division | Reste exprimé avec 48 et 35 |\n|:---|:---|\n| $48 = 35 \\times 1 + 13$ | $13 = 48 - 35$ |\n| $35 = 13 \\times 2 + 9$ | $9 = 35 - 2 \\times 13 = 3 \\times 35 - 2 \\times 48$ |\n| $13 = 9 \\times 1 + 4$ | $4 = 13 - 9 = 3 \\times 48 - 4 \\times 35$ |\n| $9 = 4 \\times 2 + 1$ | $1 = 9 - 2 \\times 4 = 11 \\times 35 - 8 \\times 48$ |\n\nLe PGCD est $1$. Contrôle : $11 \\times 35 = 385$ et $8 \\times 48 = 384$.\n:::\n\n:::theoreme Bézout et Gauss\n• **Bézout** : $a \\wedge b = 1$ si et seulement s'il existe des entiers $u$ et $v$ tels que $au + bv = 1$.\n• **Gauss** : si $a$ divise $bc$ et si $a \\wedge b = 1$, alors $a$ divise $c$.\n:::\n\n:::propriete L'équation $ax + by = c$\nElle a des solutions entières si et seulement si $a \\wedge b$ divise $c$.\n:::\n\n:::exemple Toutes les solutions de $17x + 5y = 1$\n1. Une solution : $17 \\times (-2) + 5 \\times 7 = 1$, donc $(-2 ; 7)$.\n2. Si $(x ; y)$ est une solution, par différence $17(x + 2) = 5(7 - y)$. Donc $5$ divise $17(x + 2)$.\n3. Comme $5 \\wedge 17 = 1$, Gauss donne $x + 2 = 5k$, puis $7 - y = 17k$.\n4. Réciproquement, $(-2 + 5k ; 7 - 17k)$ convient pour tout $k \\in \\mathbb{Z}$.\n:::\n\n:::question Si $au + bv = 6$, que peut-on dire du PGCD de $a$ et $b$ ?\nSeulement qu'il **divise** $6$. Par exemple $2 \\times 3 + 3 \\times 0 = 6$, et pourtant $2 \\wedge 3 = 1$. Seule la valeur $1$ permet de conclure à l'égalité.\n:::"
        },
        {
          "part": "II. Nombres premiers et décomposition",
          "content": ":::definition\nUn entier $p \\ge 2$ est **premier** si ses seuls diviseurs positifs sont $1$ et $p$. Tout entier $n \\ge 2$ admet un diviseur premier : son plus petit diviseur supérieur à $1$.\n:::\n\n:::theoreme\nIl existe une infinité de nombres premiers.\n:::\n\n:::demonstration\n1. Soit $p_1, \\dots, p_k$ une liste finie de nombres premiers et $N = p_1p_2\\cdots p_k + 1$.\n2. $N \\ge 2$ a un diviseur premier $p$. Si $p$ était dans la liste, il diviserait $N$ et $p_1\\cdots p_k$, donc leur différence $1$. C'est impossible.\n3. Aucune liste finie ne contient donc tous les nombres premiers.\n:::\n\n:::attention\nDans cette preuve, $N$ n'est pas forcément premier : $2 \\times 3 \\times 5 \\times 7 \\times 11 \\times 13 + 1 = 30\\,031 = 59 \\times 509$.\n:::\n\n:::propriete Lemme d'Euclide\nSi un nombre **premier** $p$ divise $ab$, alors $p$ divise $a$ ou $b$.\n:::\n\n:::theoreme Théorème fondamental de l'arithmétique\nTout entier $n \\ge 2$ s'écrit comme un produit de nombres premiers, de façon unique à l'ordre près.\n:::\n\n:::demonstration\n1. **Existence**, par récurrence forte. Si $n$ est premier, c'est fini. Sinon $n = ab$ avec $1 \\lt a, b \\lt n$, et $a$ et $b$ sont des produits de nombres premiers.\n2. **Unicité.** Supposons $p_1\\cdots p_k = q_1\\cdots q_m$. Le nombre premier $p_1$ divise le produit de droite, donc l'un des $q_j$ (lemme d'Euclide), et il lui est égal.\n3. On simplifie par $p_1$, et on recommence jusqu'à épuiser les deux produits.\n:::\n\n:::propriete Lire la décomposition $n = p_1^{\\alpha_1}\\cdots p_k^{\\alpha_k}$\n• Nombre de diviseurs positifs : $(\\alpha_1 + 1)\\cdots(\\alpha_k + 1)$.\n• PGCD : on prend le **plus petit** exposant de chaque nombre premier. PPCM : le **plus grand**.\n:::\n\n:::exemple\n$360 = 2^3 \\times 3^2 \\times 5$ possède $4 \\times 3 \\times 2 = 24$ diviseurs positifs. Avec $84 = 2^2 \\times 3 \\times 7$ : $360 \\wedge 84 = 2^2 \\times 3 = 12$ et $360 \\vee 84 = 2^3 \\times 3^2 \\times 5 \\times 7 = 2\\,520$.\n:::\n\n:::methode Tester si $n$ est premier\nOn essaie les nombres premiers inférieurs ou égaux à $\\sqrt{n}$. Si aucun ne divise $n$, $n$ est premier. Raison : si $n = ab$, l'un des deux facteurs est au plus $\\sqrt{n}$. Le **crible d'Ératosthène** repose sur cette idée.\n:::\n\n:::question Pourquoi l'unicité dépend-elle du lemme d'Euclide ?\nSans lui, $p_1$ pourrait diviser le produit $q_1\\cdots q_m$ sans diviser aucun facteur, comme $6$ divise $4 \\times 3$ sans diviser ni $4$ ni $3$. C'est la primalité de $p_1$ qui l'interdit.\n:::"
        },
        {
          "part": "III. Congruences et anneaux Z/nZ",
          "content": ":::definition\n$a \\equiv b \\pmod n$ signifie que $n$ divise $a - b$. Pour $n \\ge 1$, c'est équivalent à : $a$ et $b$ ont le même reste dans la division par $n$.\n:::\n\n:::propriete Règles de calcul\nOn peut additionner, multiplier et élever à une puissance entière deux congruences de même module. On ne peut pas toujours **simplifier** : $2 \\times 3 \\equiv 2 \\times 0 \\pmod 6$ alors que $3 \\not\\equiv 0 \\pmod 6$.\n:::\n\n:::exemple Reste de $7^{2026}$ dans la division par 10\n$7^2 = 49 \\equiv -1$, donc $7^4 \\equiv 1 \\pmod{10}$. Comme $2026 = 4 \\times 506 + 2$, $7^{2026} \\equiv 7^2 \\equiv 9 \\pmod{10}$. Le chiffre des unités est $9$.\n:::\n\n:::theoreme Inversibles\nLes classes modulo $n$ forment l'anneau $\\mathbb{Z}/n\\mathbb{Z}$. La classe de $a$ est inversible si et seulement si $a \\wedge n = 1$. Donc, pour $n \\ge 2$, $\\mathbb{Z}/n\\mathbb{Z}$ est un corps si et seulement si $n$ est premier.\n:::\n\n:::demonstration\n$a$ est inversible modulo $n$ si et seulement s'il existe $u$ tel que $n$ divise $au - 1$, c'est-à-dire s'il existe $u$ et $v$ tels que $au + nv = 1$. Par Bézout, cela signifie $a \\wedge n = 1$. Pour $n \\ge 2$, tous les entiers de $1$ à $n - 1$ sont premiers avec $n$ si et seulement si $n$ est premier.\n:::\n\n:::exemple Résoudre $35x \\equiv 4 \\pmod{48}$\nLa partie I donne $11 \\times 35 \\equiv 1 \\pmod{48}$ : l'inverse de $35$ est $11$. On multiplie par $11$ : $x \\equiv 44 \\pmod{48}$.\n:::\n\n:::definition Indicatrice d'Euler\n$\\varphi(n)$ est le nombre d'entiers de $1$ à $n$ premiers avec $n$. C'est le nombre d'inversibles de $\\mathbb{Z}/n\\mathbb{Z}$. On a $\\varphi(p^k) = p^k - p^{k-1}$ pour $p$ premier, et $\\varphi(mn) = \\varphi(m)\\varphi(n)$ si $m \\wedge n = 1$.\n:::\n\n:::theoreme Euler et Fermat\n• **Euler** : si $a \\wedge n = 1$, alors $a^{\\varphi(n)} \\equiv 1 \\pmod n$.\n• **Petit théorème de Fermat** : si $p$ est premier, $a^p \\equiv a \\pmod p$ pour tout entier $a$.\n:::\n\nLe théorème d'Euler est le théorème de Lagrange appliqué au groupe des inversibles de $\\mathbb{Z}/n\\mathbb{Z}$, qui a $\\varphi(n)$ éléments.\n\n:::theoreme Théorème chinois\nSi $m \\wedge n = 1$, le système $x \\equiv a \\pmod m$ et $x \\equiv b \\pmod n$ a une solution, unique modulo $mn$.\n:::\n\n:::question Que vaut $\\varphi(12)$, et que dit alors le théorème d'Euler ?\n$\\varphi(12) = \\varphi(4)\\varphi(3) = 2 \\times 2 = 4$ : les entiers $1$, $5$, $7$ et $11$. Donc $a^4 \\equiv 1 \\pmod{12}$ si $a$ est premier avec $12$. En fait $a^2 \\equiv 1$ suffit déjà ici : $\\varphi(n)$ est un exposant valable, pas toujours le plus petit.\n:::"
        },
        {
          "part": "IV. Une application : le chiffrement RSA",
          "content": ":::idee\nIl est facile de multiplier deux grands nombres premiers. Il est très long de retrouver les facteurs à partir du produit. On rend le produit public et on garde les facteurs secrets.\n:::\n\n:::methode Le protocole\n1. **Clés.** On choisit deux nombres premiers distincts $p$ et $q$. On calcule $n = pq$ et $\\varphi(n) = (p - 1)(q - 1)$. On choisit $e$ premier avec $\\varphi(n)$, puis $d$ tel que $ed \\equiv 1 \\pmod{\\varphi(n)}$.\n2. **Publication.** $(n, e)$ est public. $d$, $p$ et $q$ restent secrets.\n3. **Chiffrement** d'un message $m$, avec $0 \\le m \\lt n$ : $c$ est le reste de $m^e$ modulo $n$.\n4. **Déchiffrement** : $m$ est le reste de $c^d$ modulo $n$.\n:::\n\n:::exemple\n$p = 5$, $q = 11$ : $n = 55$ et $\\varphi(n) = 40$. On prend $e = 3$ ; alors $d = 27$, car $3 \\times 27 = 81 = 2 \\times 40 + 1$.\n\nPour chiffrer $m = 8$ : $8^3 = 512 = 55 \\times 9 + 17$, donc $c = 17$.\n:::\n\n:::exemple Déchiffrer avec l'exponentiation rapide\nPour calculer $17^{27}$ modulo $55$, on élève au carré plusieurs fois :\n$$17^2 \\equiv 14, \\quad 17^4 \\equiv 31, \\quad 17^8 \\equiv 26, \\quad 17^{16} \\equiv 16.$$\nComme $27 = 16 + 8 + 2 + 1$, $17^{27} \\equiv 16 \\times 26 \\times 14 \\times 17 \\equiv 8 \\pmod{55}$. On retrouve le message avec $4$ carrés et $3$ produits, au lieu de $26$ multiplications.\n:::\n\nLa preuve que l'on retrouve toujours $m$ est le premier développement ci-dessous.\n\n:::question Où est la sécurité ?\nQui connaît $p$ et $q$ calcule $\\varphi(n)$, puis $d$ par l'algorithme d'Euclide. Pour casser le système, il suffit donc de factoriser $n$. On ne connaît pas de méthode classique rapide quand $n$ a plusieurs centaines de chiffres.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Théorème de Bézout et lemme de Gauss",
        "statement": "Soient $a, b \\in \\mathbb{Z}$ et $d = a \\wedge b$ leur PGCD (avec $0 \\wedge 0 = 0$).\n\n• (i) Il existe $u, v \\in \\mathbb{Z}$ tels que $au + bv = d$.\n• (ii) $a$ et $b$ sont premiers entre eux si et seulement s'il existe $u, v \\in \\mathbb{Z}$ tels que $au + bv = 1$.\n• (iii) Lemme de Gauss : si $a$ divise $bc$ et si $a \\wedge b = 1$, alors $a$ divise $c$.",
        "proof": "1. **Sous-groupe.** $H = a\\mathbb{Z} + b\\mathbb{Z} = \\{au + bv : u, v \\in \\mathbb{Z}\\}$ contient $0$ et est stable par différence : c'est un sous-groupe de $(\\mathbb{Z}, +)$.\n\n2. **Sous-groupes de $\\mathbb{Z}$.** Si $H = \\{0\\}$, $H = 0\\mathbb{Z}$. Sinon, $H \\cap \\mathbb{N}^{\\ast}$ est non vide, car $H$ est stable par opposé. Il admet un plus petit élément $\\delta$, et $\\delta\\mathbb{Z} \\subset H$.\nPour $h \\in H$, la division euclidienne $h = \\delta q + r$, avec $0 \\le r \\lt \\delta$, donne $r = h - \\delta q \\in H$. Donc $r = 0$ par minimalité de $\\delta$. Ainsi $H = \\delta\\mathbb{Z}$.\n\n3. **Identification du PGCD.** Comme $a = a \\times 1 + b \\times 0 \\in H$, $\\delta$ divise $a$ ; de même $\\delta$ divise $b$. Réciproquement, tout diviseur commun de $a$ et $b$ divise toute combinaison $au + bv$, en particulier $\\delta \\in H$. Donc $\\delta$ est le plus grand diviseur commun positif : $\\delta = d$. Et puisque $d \\in H$, (i) est démontré.\n\n4. **Point (ii).** Si $a \\wedge b = 1$, (i) fournit $u$ et $v$. Réciproquement, si $au + bv = 1$, tout diviseur commun positif de $a$ et $b$ divise $1$, donc $a \\wedge b = 1$.\n\n5. **Lemme de Gauss.** Avec $au + bv = 1$, on a $c = acu + bcv$. Or $a$ divise $acu$ et $a$ divise $bc$, donc $a$ divise $c$."
      },
      "developments": [
        "**Cryptosystème RSA (niveau maths expertes-L2).** Choix de $n = pq$ avec $p \\neq q$ premiers, de $e$ premier avec $\\varphi(n)$, et de $d$ inverse de $e$ modulo $\\varphi(n)$ par Euclide étendu. Preuve que $m^{ed} \\equiv m \\pmod n$ pour tout entier $m$, même non premier avec $n$ : petit théorème de Fermat modulo $p$ et modulo $q$, puis lemme de Gauss.",
        "**Théorème chinois (niveau maths expertes-L2).** Si $m \\wedge n = 1$, l'application de $\\mathbb{Z}/mn\\mathbb{Z}$ dans $\\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z}$ est un isomorphisme d'anneaux, avec une solution explicite par Bézout. Exemple : $x \\equiv 2 \\pmod 3$ et $x \\equiv 3 \\pmod 5$ équivalent à $x \\equiv 8 \\pmod{15}$. Corollaire : multiplicativité de $\\varphi$.",
        "**Infinité des nombres premiers et variantes (niveau maths expertes-L1).** Preuve d'Euclide, infinité des nombres premiers de la forme $4k + 3$, et existence de $n$ entiers consécutifs composés : $(n+1)! + 2, \\dots, (n+1)! + n + 1$.",
        "**Construction de $\\mathbb{Z}$ et de $\\mathbb{Q}$ (niveau L1).**\n• $\\mathbb{Z}$ est le quotient de $\\mathbb{N}^2$ par la relation $(a, b) \\sim (a', b') \\iff a + b' = a' + b$ : la classe de $(a, b)$ représente $a - b$.\n• $\\mathbb{Q}$ est le quotient de $\\mathbb{Z} \\times \\mathbb{Z}^{\\ast}$ par $(p, q) \\sim (p', q') \\iff pq' = p'q$.\n\nPoints à savoir justifier devant le jury :\n• ce sont des relations d'équivalence. La transitivité pour $\\mathbb{Q}$ utilise l'intégrité de $\\mathbb{Z}$ : de $q'(pq'' - p''q) = 0$ et $q' \\neq 0$, on tire $pq'' = p''q$ ;\n• les opérations ne dépendent pas des représentants ;\n• $n \\mapsto \\overline{(n, 0)}$ plonge $\\mathbb{N}$ dans $\\mathbb{Z}$ en respectant les opérations.\n\nExemple : la règle $\\overline{(a, b)} \\times \\overline{(c, d)} = \\overline{(ac + bd, ad + bc)}$ traduit $(a - b)(c - d) = (ac + bd) - (ad + bc)$. La règle des signes $(-1) \\times (-1) = 1$ s'y lit sur $\\overline{(0, 1)} \\times \\overline{(0, 1)} = \\overline{(1, 0)}$.",
        "**Petit théorème de Fermat (niveau maths expertes).** Preuve par la formule du binôme, $p$ divisant $\\binom{p}{k}$ pour $1 \\le k \\le p - 1$, et récurrence sur $a$ ; puis preuve par le groupe des inversibles de $\\mathbb{Z}/p\\mathbb{Z}$. La réciproque est fausse : $561 = 3 \\times 11 \\times 17$ vérifie $a^{560} \\equiv 1 \\pmod{561}$ pour tout $a$ premier avec $561$.",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** Deux phares s'allument à intervalles réguliers. Le premier s'allume toutes les $48$ secondes, le second toutes les $35$ secondes. À partir d'un instant $0$, le premier s'allume pour la première fois à $3$ s, le second à $5$ s.\n1. Déterminer deux entiers $u$ et $v$ tels que $48u + 35v = 1$.\n2. Traduire « les deux phares s'allument à l'instant $x$ » par un système de congruences.\n3. Montrer que $x_0 = 5 \\times 48u + 3 \\times 35v$ est une solution entière du système, puis donner toutes les solutions.\n4. À quel instant les deux phares s'allument-ils ensemble pour la première fois ?\n\n:::demonstration Résolution\n1. L'algorithme d'Euclide (partie I) donne $u = -8$ et $v = 11$ : $-384 + 385 = 1$.\n2. $x \\equiv 3 \\pmod{48}$ et $x \\equiv 5 \\pmod{35}$, avec $x$ entier naturel.\n3. Modulo $48$, $35v \\equiv 1$ et $48u \\equiv 0$, donc $x_0 \\equiv 3$. Modulo $35$, $48u \\equiv 1$ et $35v \\equiv 0$, donc $x_0 \\equiv 5$. Si $x$ est une autre solution, $48$ et $35$ divisent $x - x_0$. Ils sont premiers entre eux, donc leur produit $1\\,680$ divise $x - x_0$ (Gauss). Les solutions sont les $x_0 + 1\\,680k$, $k \\in \\mathbb{Z}$.\n4. $x_0 = 5 \\times (-384) + 3 \\times 385 = -765$. La plus petite solution positive est $-765 + 1\\,680 = 915$. Contrôle : $915 = 48 \\times 19 + 3$ et $915 = 35 \\times 26 + 5$. Les phares s'allument ensemble après $915$ s, soit $15$ min $15$ s.\n:::\n\n**Notion en jeu.** Théorème chinois, conséquence des théorèmes de Bézout et de Gauss : résolution d'un système de congruences à modules premiers entre eux.\n\n**Notions connexes.** Algorithme d'Euclide, inverse modulaire, PPCM et phénomènes périodiques, anneaux $\\mathbb{Z}/n\\mathbb{Z}$, RSA.\n\n**Questions probables du jury :**\n\n:::question Que se passe-t-il si les périodes ne sont pas premières entre elles, par exemple $48$ et $36$ ?\nLe PGCD est $12$. Le système $x \\equiv a \\pmod{48}$, $x \\equiv b \\pmod{36}$ impose $a \\equiv b \\pmod{12}$. Avec $a = 3$ et $b = 5$, il n'y a aucune solution : les phares ne s'allument jamais ensemble. Si $a \\equiv b \\pmod{12}$, la solution est unique modulo le PPCM, $144$.\n:::\n\n:::question Où avez-vous utilisé le théorème de Gauss exactement ?\nDans « $48$ et $35$ divisent $N$, donc $48 \\times 35$ divise $N$ ». On écrit $N = 48k$ ; $35$ divise $48k$ et est premier avec $48$, donc $35$ divise $k$. Sans l'hypothèse, c'est faux : $4$ et $6$ divisent $12$, mais pas $24$.\n:::\n\n:::question Comment un élève pourrait-il trouver $915$ sans cette théorie ?\nAvec un tableur ou un programme : parcourir les nombres $3$, $51$, $99$, … et s'arrêter au premier dont le reste dans la division par $35$ est $5$. Il faut au plus $35$ essais. La théorie explique pourquoi une solution existe toujours.\n:::"
      ],
      "juryTips": [
        "Le lemme de Gauss exige l'hypothèse $a \\wedge b = 1$ : $6$ divise $4 \\times 3$ sans diviser ni $4$ ni $3$.",
        "Le lemme d'Euclide est faux pour un diviseur non premier, et c'est lui qui fonde l'unicité de la décomposition en facteurs premiers. Le jury demande souvent où il intervient dans la preuve.",
        "Le couple de Bézout n'est pas unique. Si $au_0 + bv_0 = 1$, les solutions de $au + bv = 1$ sont les $(u_0 + kb, v_0 - ka)$, $k \\in \\mathbb{Z}$ ; pour $17u + 5v = 1$, $(-2, 7)$ et $(3, -10)$ conviennent.",
        "Sachez exécuter l'algorithme d'Euclide étendu au tableau pour calculer un inverse modulaire : l'inverse de $7$ modulo $26$ est $15$, car $7 \\times 15 = 105 = 4 \\times 26 + 1$.",
        "Situer la notion : divisibilité et nombres premiers sont travaillés au collège, multiples et diviseurs repris en seconde, congruences et Bézout étudiés en maths expertes. Le jury apprécie un raisonnement accessible à un élève, comme la preuve par la parité de l'irrationalité de $\\sqrt{2}$."
      ],
      "recap": [
        "$a = bq + r$ avec $0 \\le r \\lt b$ : le reste n'est jamais négatif.",
        "Euclide : $a \\wedge b = b \\wedge r$ ; le PGCD est le dernier reste non nul.",
        "Bézout : $a \\wedge b = 1 \\iff$ il existe $u, v$ avec $au + bv = 1$. Gauss : $a \\mid bc$ et $a \\wedge b = 1$ entraînent $a \\mid c$.",
        "Décomposition en facteurs premiers : elle existe et elle est unique, grâce au lemme d'Euclide.",
        "$a$ inversible modulo $n$ $\\iff$ $a \\wedge n = 1$ ; $\\mathbb{Z}/n\\mathbb{Z}$ est un corps $\\iff$ $n$ est premier.",
        "Euler : $a^{\\varphi(n)} \\equiv 1 \\pmod n$ si $a \\wedge n = 1$. Fermat : $a^p \\equiv a \\pmod p$.",
        "RSA : $c \\equiv m^e$, puis $m \\equiv c^d \\pmod n$, avec $n = pq$ et $ed \\equiv 1 \\pmod{\\varphi(n)}$."
      ]
    },
    {
      "id": "capes-11",
      "num": "Leçon 11",
      "title": "Géométrie vectorielle et produit scalaire : du plan à l'espace, transformations",
      "domain": "Géométrie",
      "level": "CAPES — leçon (seconde, première, terminale)",
      "intro": "Comment prouver un alignement, un parallélisme, un angle droit, sans se fier à la figure ? Les vecteurs et le produit scalaire ramènent ces questions à des calculs simples.\n\n**Le fil conducteur de la leçon :** deux nombres suffisent. Le déterminant est nul quand deux vecteurs sont colinéaires. Le produit scalaire est nul quand ils sont orthogonaux. On travaille d'abord dans le plan, puis dans l'espace. Une dernière partie, pour les écrits, traite les droites remarquables du triangle et l'angle inscrit.",
      "prerequis": [
        {
          "id": "2G2",
          "pour": "vecteurs, colinéarité et déterminant en seconde"
        },
        {
          "id": "1G2",
          "pour": "produit scalaire en première"
        },
        {
          "id": "TG1",
          "pour": "géométrie dans l'espace en terminale"
        },
        {
          "id": "L1-GEO",
          "pour": "géométrie euclidienne plane en licence"
        },
        {
          "id": "capes-05",
          "pour": "espaces euclidiens et classification des isométries"
        },
        {
          "id": "capes-12",
          "pour": "rotations et similitudes par les complexes"
        }
      ],
      "prerequisites": [
        "Niveaux concernés, au collège : symétrie centrale, effets des translations, rotations et homothéties (observés, sans définition ponctuelle de ces trois dernières), théorèmes de Pythagore et de Thalès, trigonométrie du triangle rectangle.",
        "Niveaux concernés, au lycée :\n• **seconde** : vecteur associé à une translation, relation de Chasles, produit par un réel, coordonnées, colinéarité et déterminant, équations de droites ;\n• **première spécialité** : produit scalaire, formule d'Al-Kashi, vecteur normal à une droite, équations de cercles, ensembles de points ;\n• **terminale spécialité** : droites et plans de l'espace, repères, représentations paramétriques, produit scalaire dans l'espace, équation cartésienne d'un plan, projeté orthogonal.",
        "Plan de leçon possible : parties I, II et III ci-dessous. Le développement peut être la démonstration du théorème clé, ou l'un des exercices proposés plus bas. La partie IV prépare surtout les écrits : le programme de la voie bac + 3 cite la concourance des droites remarquables, l'angle au centre et l'angle inscrit.",
        "Prérequis des élèves : Pythagore et sa réciproque, Thalès, trigonométrie, repère orthonormé, distance $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, coordonnées du milieu, systèmes linéaires $2 \\times 2$.",
        "Recul attendu du candidat : espace vectoriel réel de dimension 2 ou 3, espace affine associé, forme bilinéaire symétrique définie positive et norme euclidienne, isométries et similitudes. Ce cadre éclaire la leçon mais ne s'expose pas tel quel aux élèves."
      ],
      "plan": [
        {
          "part": "I. Vecteurs du plan et colinéarité",
          "content": ":::definition Vecteur (seconde)\nLa translation qui transforme $A$ en $B$ associe à tout point $M$ l'unique point $M'$ tel que $ABM'M$ soit un parallélogramme, éventuellement aplati. Le vecteur $\\overrightarrow{AB}$ est associé à cette translation.\n:::\n\n:::propriete\n• $\\overrightarrow{AB} = \\overrightarrow{DC}$ si et seulement si $ABCD$ est un parallélogramme.\n• Relation de Chasles : $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.\n• $I$ est le milieu de $[AB]$ si et seulement si $\\overrightarrow{AI} = \\frac{1}{2}\\overrightarrow{AB}$.\n:::\n\n:::attention L'ordre des lettres\n$\\overrightarrow{AB} = \\overrightarrow{CD}$ ne dit pas que $ABCD$ est un parallélogramme, mais que $ABDC$ en est un.\n:::\n\n:::definition Déterminant\nDans une base $(\\vec{\\imath}, \\vec{\\jmath})$, pour $\\vec{u}(x ; y)$ et $\\vec{v}(x' ; y')$ : $\\det(\\vec{u}, \\vec{v}) = xy' - x'y$.\n:::\n\n:::theoreme Critère de colinéarité (démonstration au programme)\n$\\vec{u}$ et $\\vec{v}$ sont colinéaires si et seulement si $\\det(\\vec{u}, \\vec{v}) = 0$.\n:::\n\n:::demonstration\n1. Si $\\vec{v} = k\\vec{u}$, alors $x' = kx$ et $y' = ky$, donc $xy' - x'y = kxy - kxy = 0$. De même si $\\vec{u} = k\\vec{v}$.\n2. Réciproquement, supposons $xy' = x'y$. Si $\\vec{u} = \\vec{0}$, les vecteurs sont colinéaires.\n3. Sinon, l'une des coordonnées de $\\vec{u}$ est non nulle, par exemple $x \\neq 0$. On pose $k = \\frac{x'}{x}$. Alors $x' = kx$ et $y' = \\frac{x'y}{x} = ky$, donc $\\vec{v} = k\\vec{u}$. Le cas $y \\neq 0$ est analogue.\n:::\n\n:::exemple Alignement\n$A(1 ; 2)$, $B(3 ; 5)$ et $C(7 ; 11)$ : $\\overrightarrow{AB}(2 ; 3)$ et $\\overrightarrow{AC}(6 ; 9)$, de déterminant $2 \\times 9 - 6 \\times 3 = 0$. Les points sont alignés.\n:::\n\n:::propriete Droites\nToute droite admet une équation $ax + by + c = 0$ avec $(a ; b) \\neq (0 ; 0)$, et $(-b ; a)$ en est un vecteur directeur. Deux droites sont parallèles si et seulement si leurs vecteurs directeurs sont colinéaires.\n:::\n\n:::question Le déterminant dépend-il de la base ?\nOui, sa valeur en dépend. Mais sa **nullité** n'en dépend pas : changer de base multiplie le déterminant par une constante non nulle. Le critère de colinéarité vaut donc dans toute base, même non orthonormée.\n:::"
        },
        {
          "part": "II. Produit scalaire dans le plan",
          "content": ":::definition\n$$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right).$$\nEn particulier, $\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2$.\n:::\n\n:::theoreme Trois autres expressions\n• **Coordonnées**, en base orthonormée : $\\vec{u} \\cdot \\vec{v} = xx' + yy'$.\n• **Cosinus**, pour des vecteurs non nuls : $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\cos(\\vec{u}, \\vec{v})$.\n• **Projection** : $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH}$, où $H$ est le projeté orthogonal de $C$ sur $(AB)$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 190\" width=\"420\" height=\"190\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Projection orthogonale. Deux vecteurs partent du point A : l'un vers B, horizontal, l'autre vers C, en haut. Le point H est le pied de la perpendiculaire à la droite (AB) passant par C.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap11a-b\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-bleu, #2563eb)\"/></marker><marker id=\"cap11a-r\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-rouge, #dc2626)\"/></marker></defs><line x1=\"50\" y1=\"145\" x2=\"370\" y2=\"145\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" marker-end=\"url(#cap11a-b)\"/><line x1=\"50\" y1=\"145\" x2=\"250\" y2=\"35\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\" marker-end=\"url(#cap11a-r)\"/><line x1=\"250\" y1=\"40\" x2=\"250\" y2=\"145\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><path d=\"M250 133 L238 133 L238 145\" fill=\"none\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><line x1=\"50\" y1=\"160\" x2=\"250\" y2=\"160\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"145\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\"/><text x=\"36\" y=\"142\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">A</text><text x=\"375\" y=\"138\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">B</text><text x=\"258\" y=\"32\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">C</text><text x=\"258\" y=\"138\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\">H</text><text x=\"150\" y=\"180\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">AH</text></svg>\n\nLes deux premières sont démontrées dans le théorème clé. La troisième vient de Chasles : $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH} + \\overrightarrow{AB} \\cdot \\overrightarrow{HC}$, et le dernier terme est nul.\n\n:::methode Choisir la bonne expression\n1. On connaît des coordonnées : $xx' + yy'$.\n2. On connaît deux longueurs et l'angle : le cosinus.\n3. La figure contient un angle droit : la projection.\n4. On connaît les trois longueurs : la définition avec les normes.\n:::\n\n:::propriete\nLe produit scalaire est symétrique et bilinéaire. On a $\\|\\vec{u} - \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 - 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$. Deux vecteurs sont orthogonaux si et seulement si $\\vec{u} \\cdot \\vec{v} = 0$ ; le vecteur nul est orthogonal à tout vecteur.\n:::\n\n:::exemple Un angle à partir de coordonnées\n$A(0 ; 0)$, $B(4 ; 0)$ et $C(1 ; 3)$ : $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4$, $AB = 4$ et $AC = \\sqrt{10}$. Donc $\\cos\\widehat{BAC} = \\frac{4}{4\\sqrt{10}} = \\frac{1}{\\sqrt{10}}$.\n:::\n\n:::theoreme Deux applications (démonstrations au programme)\n• **Al-Kashi** : $BC^2 = AB^2 + AC^2 - 2\\,AB \\times AC \\times \\cos\\widehat{BAC}$.\n• L'ensemble des points $M$ tels que $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ est le **cercle de diamètre** $[AB]$.\n:::\n\n:::propriete Droites et cercles en repère orthonormé\n• $(a ; b)$ est un vecteur normal à la droite d'équation $ax + by + c = 0$.\n• Le cercle de centre $(x_0 ; y_0)$ et de rayon $r$ a pour équation $(x - x_0)^2 + (y - y_0)^2 = r^2$. Sa tangente en un point est perpendiculaire au rayon.\n:::\n\n:::contre-exemple On ne simplifie pas par un vecteur\n$\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$ n'entraîne pas $\\vec{v} = \\vec{w}$, seulement $\\vec{u} \\perp (\\vec{v} - \\vec{w})$.\n:::\n\n:::question Peut-on utiliser $xx' + yy'$ dans une base quelconque ?\nNon. Si $\\|\\vec{\\imath}\\| = \\|\\vec{\\jmath}\\| = 1$ et si l'angle vaut $\\frac{\\pi}{3}$, alors $\\vec{\\imath} \\cdot \\vec{\\jmath} = \\frac{1}{2}$, alors que la formule donnerait $1 \\times 0 + 0 \\times 1 = 0$.\n:::"
        },
        {
          "part": "III. Géométrie dans l'espace et transformations",
          "content": "Les vecteurs de l'espace se définissent comme dans le plan.\n\n:::definition\n• Trois vecteurs sont **coplanaires** si l'un est combinaison linéaire des deux autres. Trois vecteurs non coplanaires forment une base.\n• La droite passant par $A$ et dirigée par $\\vec{u}$ est l'ensemble des points $M$ tels que $\\overrightarrow{AM} = t\\vec{u}$, $t \\in \\mathbb{R}$ : c'est sa **représentation paramétrique**.\n:::\n\nLe produit scalaire de deux vecteurs de l'espace se calcule dans un plan qui en contient des représentants. En base orthonormée, $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$.\n\n:::theoreme Droite orthogonale à un plan\nUne droite est orthogonale à un plan si et seulement si elle est orthogonale à **deux droites sécantes** de ce plan.\n:::\n\n:::demonstration du sens utile\n1. Soit $\\vec{n}$ un vecteur directeur de la droite, orthogonal à $\\vec{u}$ et $\\vec{v}$, vecteurs non colinéaires du plan.\n2. Tout vecteur du plan s'écrit $\\vec{w} = a\\vec{u} + b\\vec{v}$.\n3. Par bilinéarité, $\\vec{n} \\cdot \\vec{w} = a\\,\\vec{n} \\cdot \\vec{u} + b\\,\\vec{n} \\cdot \\vec{v} = 0$. La droite est donc orthogonale à toute droite du plan.\n:::\n\n:::propriete Équation d'un plan\nLe plan passant par $A$ de vecteur normal $\\vec{n}(a ; b ; c)$ est l'ensemble des points $M$ tels que $\\overrightarrow{AM} \\cdot \\vec{n} = 0$. Il a une équation $ax + by + cz + d = 0$.\n:::\n\n:::theoreme Projeté orthogonal (démonstration au programme)\nLe projeté orthogonal $H$ d'un point $M$ sur un plan $\\mathcal{P}$ est le point de $\\mathcal{P}$ le plus proche de $M$.\n:::\n\n:::demonstration\nPour tout $N \\in \\mathcal{P}$, la droite $(MH)$ est orthogonale à $(HN)$. Le théorème de Pythagore donne $MN^2 = MH^2 + HN^2 \\ge MH^2$, avec égalité si et seulement si $N = H$.\n:::\n\n:::question Deux droites de l'espace orthogonales à une même troisième sont-elles parallèles ?\nPas forcément, contrairement à ce qui se passe dans le plan. Dans un cube, deux arêtes issues d'un même sommet sont orthogonales à la troisième, mais elles sont perpendiculaires entre elles.\n:::\n\n### Transformations : relire le collège avec des vecteurs\n\nSeule la translation figure au programme de terminale. La suite relève du recul du candidat.\n\n| Transformation | $M'$ est défini par | Effet |\n|:---|:---|:---|\n| Translation de vecteur $\\vec{u}$ | $\\overrightarrow{MM'} = \\vec{u}$ | conserve les distances |\n| Homothétie de centre $O$, de rapport $k \\neq 0$ | $\\overrightarrow{OM'} = k\\,\\overrightarrow{OM}$ | $\\overrightarrow{A'B'} = k\\,\\overrightarrow{AB}$ ; longueurs $\\times |k|$, aires $\\times k^2$ |\n| Symétrie centrale de centre $O$ | $\\overrightarrow{OM'} = -\\overrightarrow{OM}$ | homothétie de rapport $-1$ |\n\nLes rotations du plan s'expriment simplement avec les nombres complexes (leçon 12)."
        },
        {
          "part": "IV. Pour les écrits : géométrie du triangle et du cercle",
          "content": "$ABC$ désigne un triangle non aplati.\n\n### Quatre concourances\n\n:::theoreme\n• Les trois **médiatrices** se coupent en un point $O$, centre du cercle circonscrit.\n• Les trois **médianes** se coupent en un point $G$, centre de gravité, aux deux tiers de chaque médiane à partir du sommet.\n• Les trois **hauteurs** se coupent en un point $H$, l'orthocentre.\n• Les trois **bissectrices** intérieures se coupent en un point $I$, centre du cercle inscrit.\n:::\n\n:::demonstration Médiatrices\n1. Les médiatrices de $[AB]$ et $[BC]$ ne sont pas parallèles, sinon $(AB)$ et $(BC)$ le seraient. Soit $O$ leur point commun.\n2. Alors $OA = OB$ et $OB = OC$, donc $OA = OC$ : $O$ est aussi sur la médiatrice de $[AC]$.\n3. $O$ est à égale distance des trois sommets : c'est le centre du cercle circonscrit.\n:::\n\n:::demonstration Médianes\n1. Soit $G$ le point défini par $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$, et $A'$ le milieu de $[BC]$.\n2. $\\overrightarrow{GB} + \\overrightarrow{GC} = 2\\,\\overrightarrow{GA'}$, donc $\\overrightarrow{GA} = -2\\,\\overrightarrow{GA'}$, soit $\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AA'}$. Donc $G \\in [AA']$.\n3. $A$, $B$ et $C$ jouent le même rôle : $G$ est sur les trois médianes. Deux médianes sont distinctes et non parallèles, donc $G$ est leur seul point commun.\n:::\n\n:::demonstration Hauteurs, avec le produit scalaire\n1. Pour tout point $M$ : $\\overrightarrow{MA} \\cdot \\overrightarrow{BC} + \\overrightarrow{MB} \\cdot \\overrightarrow{CA} + \\overrightarrow{MC} \\cdot \\overrightarrow{AB} = 0$. En effet, avec $\\overrightarrow{BC} = \\overrightarrow{MC} - \\overrightarrow{MB}$ et de même pour les deux autres, tous les termes se simplifient.\n2. Les hauteurs issues de $A$ et de $B$ ne sont pas parallèles. Soit $H$ leur point commun : $\\overrightarrow{HA} \\cdot \\overrightarrow{BC} = 0$ et $\\overrightarrow{HB} \\cdot \\overrightarrow{CA} = 0$.\n3. L'identité du point 1, avec $M = H$, donne $\\overrightarrow{HC} \\cdot \\overrightarrow{AB} = 0$ : $H$ est sur la hauteur issue de $C$.\n:::\n\n:::demonstration Bissectrices\n1. À l'intérieur d'un angle, les points de la bissectrice sont ceux qui sont à égale distance des deux côtés.\n2. Les bissectrices des angles en $A$ et en $B$ se coupent en un point $I$ intérieur au triangle. Ce point est à égale distance de $(AB)$ et $(AC)$, puis de $(AB)$ et $(BC)$.\n3. Il est donc à égale distance de $(AC)$ et $(BC)$ : il est sur la bissectrice de l'angle en $C$. Cette distance commune est le rayon du cercle inscrit.\n:::\n\n:::exemple Les trois centres d'un même triangle\nPour $A(0 ; 0)$, $B(4 ; 0)$ et $C(1 ; 3)$ : $O(2 ; 1)$, $G\\left(\\frac{5}{3} ; 1\\right)$ et $H(1 ; 1)$. On vérifie $\\overrightarrow{OH}(-1 ; 0) = 3\\,\\overrightarrow{OG}$ : les trois points sont alignés sur la **droite d'Euler**.\n:::\n\n### Angle au centre et angle inscrit\n\n:::theoreme\nSoit $A$, $B$ et $M$ trois points distincts d'un cercle de centre $O$. L'angle au centre qui intercepte le même arc que l'angle inscrit $\\widehat{AMB}$ mesure le double :\n$$\\widehat{AOB} = 2\\,\\widehat{AMB}.$$\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 262\" width=\"420\" height=\"262\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Un cercle de centre O. Les points A et B du cercle sont en bas, le point M est en haut. L'angle au centre AOB mesure 140 degrés, l'angle inscrit AMB mesure 70 degrés. N est le point diamétralement opposé à M.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><circle cx=\"210\" cy=\"128\" r=\"100\" fill=\"none\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"2\"/><line x1=\"235.9\" y1=\"31.4\" x2=\"184.1\" y2=\"224.6\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\"/><line x1=\"210\" y1=\"128\" x2=\"116\" y2=\"162.2\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\"/><line x1=\"210\" y1=\"128\" x2=\"304\" y2=\"162.2\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\"/><line x1=\"235.9\" y1=\"31.4\" x2=\"116\" y2=\"162.2\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\"/><line x1=\"235.9\" y1=\"31.4\" x2=\"304\" y2=\"162.2\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\"/><path d=\"M187.4 136.2 L188.4 138.5 L189.6 140.6 L191 142.6 L192.5 144.5 L194.3 146.2 L196.2 147.7 L198.3 149 L200.5 150 L202.8 150.9 L205.1 151.5 L207.6 151.9 L210 152 L212.4 151.9 L214.9 151.5 L217.2 150.9 L219.5 150 L221.7 149 L223.8 147.7 L225.7 146.2 L227.5 144.5 L229 142.6 L230.4 140.6 L231.6 138.5 L232.6 136.2\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M215.6 53.5 L216.8 54.5 L218 55.5 L219.2 56.4 L220.5 57.2 L221.8 57.9 L223.2 58.6 L224.6 59.2 L226 59.7 L227.5 60.2 L229 60.6 L230.5 60.9 L232 61.2 L233.5 61.3 L235 61.4 L236.5 61.4 L238.1 61.3 L239.6 61.2 L241.1 61 L242.6 60.6 L244.1 60.3 L245.5 59.8 L247 59.3 L248.4 58.7 L249.7 58\" fill=\"none\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"116\" cy=\"162.2\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\"/><circle cx=\"304\" cy=\"162.2\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\"/><circle cx=\"235.9\" cy=\"31.4\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\"/><circle cx=\"184.1\" cy=\"224.6\" r=\"3.5\" fill=\"var(--text-muted, #64748b)\"/><circle cx=\"210\" cy=\"128\" r=\"3.5\" fill=\"var(--fig-bleu, #2563eb)\"/><text x=\"100\" y=\"170.2\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\" font-weight=\"700\">A</text><text x=\"313\" y=\"170.2\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\" font-weight=\"700\">B</text><text x=\"238.9\" y=\"21.4\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\" font-weight=\"700\">M</text><text x=\"178.1\" y=\"244.6\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\">N</text><text x=\"216\" y=\"118\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">O</text><text x=\"214\" y=\"172\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">2α</text><text x=\"231.9\" y=\"81.4\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">α</text></svg>\n\n:::demonstration\n1. Soit $N$ le point diamétralement opposé à $M$. Le triangle $OAM$ est isocèle en $O$, donc $\\widehat{OAM} = \\widehat{OMA}$.\n2. La somme de ses angles est $180°$, donc $\\widehat{AOM} = 180° - 2\\,\\widehat{OMA}$. Comme $M$, $O$, $N$ sont alignés, $\\widehat{AON} = 180° - \\widehat{AOM} = 2\\,\\widehat{AMN}$.\n3. De même, $\\widehat{NOB} = 2\\,\\widehat{NMB}$.\n4. Si $[MN]$ est à l'intérieur de l'angle $\\widehat{AMB}$, on **ajoute** les deux égalités. Sinon, on les **soustrait**. Dans les deux cas, on obtient le résultat.\n:::\n\n:::corollaire Angles inscrits\n• Deux angles inscrits qui interceptent le même arc sont égaux.\n• Si $[AB]$ est un diamètre, l'angle au centre est plat et $\\widehat{AMB} = 90°$ : on retrouve le cercle de diamètre $[AB]$.\n• Si $M$ et $M'$ sont de part et d'autre de $(AB)$, $\\widehat{AMB} + \\widehat{AM'B} = 180°$.\n:::\n\n:::exemple Loi des sinus\nSoit $R$ le rayon du cercle circonscrit à $ABC$. Si $[BD]$ est un diamètre, $BCD$ est rectangle en $C$ (pour $D \\neq C$), donc $BC = 2R\\sin\\widehat{BDC}$. Or $\\widehat{BDC}$ est égal ou supplémentaire à $\\widehat{BAC}$. Donc $\\frac{BC}{\\sin\\widehat{BAC}} = 2R$, et de même pour les deux autres côtés. Si $D = C$, $\\widehat{BAC}$ est droit et l'égalité est immédiate.\n:::\n\n:::question Où se trouve l'orthocentre d'un triangle rectangle ? Et le centre de son cercle circonscrit ?\nL'orthocentre est le sommet de l'angle droit : les deux côtés de l'angle droit sont des hauteurs. Le centre du cercle circonscrit est le milieu de l'hypoténuse. La droite d'Euler est alors la médiane issue de l'angle droit.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Expression analytique du produit scalaire, formule d'Al-Kashi et cercle de diamètre [AB]",
        "statement": "On définit le produit scalaire de deux vecteurs du plan par $\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right)$.\n\n• (i) Dans une base orthonormée, si $\\vec{u}(x ; y)$ et $\\vec{v}(x' ; y')$, alors $\\vec{u} \\cdot \\vec{v} = xx' + yy'$. En conséquence, le produit scalaire est symétrique et bilinéaire.\n• (ii) Pour tout triangle $ABC$, $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\times \\cos\\widehat{BAC}$ et $BC^2 = AB^2 + AC^2 - 2\\,AB \\times AC \\times \\cos\\widehat{BAC}$.\n• (iii) Pour deux points distincts $A$ et $B$, l'ensemble des points $M$ du plan tels que $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ est le cercle de diamètre $[AB]$.",
        "proof": "1. **Expression analytique.** Dans une base orthonormée, le théorème de Pythagore donne $\\|\\vec{u}\\|^2 = x^2 + y^2$. Comme $\\vec{u} + \\vec{v}$ a pour coordonnées $(x + x' ; y + y')$ :\n$$\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2 = (x + x')^2 + (y + y')^2 - x^2 - y^2 - x'^2 - y'^2 = 2xx' + 2yy'.$$\nD'où $\\vec{u} \\cdot \\vec{v} = xx' + yy'$. Cette expression est symétrique, et linéaire par rapport à chacun des deux vecteurs.\n\n2. **Carré d'une différence.** Par bilinéarité et symétrie, $\\|\\vec{u} - \\vec{v}\\|^2 = (\\vec{u} - \\vec{v}) \\cdot (\\vec{u} - \\vec{v}) = \\|\\vec{u}\\|^2 - 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.\n\n3. **Formule avec le cosinus.** On note $\\alpha = \\widehat{BAC}$. On choisit le repère orthonormé d'origine $A$, de premier vecteur $\\frac{1}{AB}\\overrightarrow{AB}$, orienté pour que $C$ ait une ordonnée positive. Alors $B(AB ; 0)$ et $C(AC\\cos\\alpha ; AC\\sin\\alpha)$. Le point 1 donne $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\times \\cos\\alpha$.\n\n4. **Formule d'Al-Kashi.** Par Chasles, $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$. Par le point 2, $BC^2 = AC^2 - 2\\,\\overrightarrow{AB} \\cdot \\overrightarrow{AC} + AB^2$, et le point 3 conclut.\n\n5. **Cercle de diamètre $[AB]$.** Soit $I$ le milieu de $[AB]$ : $\\overrightarrow{IB} = -\\overrightarrow{IA}$. Par Chasles et bilinéarité :\n$$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = (\\overrightarrow{MI} + \\overrightarrow{IA}) \\cdot (\\overrightarrow{MI} - \\overrightarrow{IA}) = MI^2 - IA^2 = MI^2 - \\frac{AB^2}{4}.$$\nCe nombre est nul si et seulement si $MI = \\frac{AB}{2}$, c'est-à-dire si $M$ est sur le cercle de centre $I$ et de rayon $\\frac{AB}{2}$.\n\n6. **Al-Kashi et Pythagore : attention à la circularité.** Pour $\\alpha = \\frac{\\pi}{2}$, la formule redonne l'égalité de Pythagore. C'est une vérification, pas une démonstration : Pythagore a servi au point 1. Sa **réciproque**, en revanche, s'en déduit vraiment : si $BC^2 = AB^2 + AC^2$, alors $\\cos\\alpha = 0$, donc $\\alpha = \\frac{\\pi}{2}$ puisque $\\alpha \\in [0 ; \\pi]$.\n\n7. **Autre cadre.** Si on pose d'emblée un produit scalaire (point de vue de la licence), $\\|\\vec{u}\\|^2 = x^2 + y^2$ vient de la bilinéarité dans une base orthonormée, et le théorème de Pythagore devient un corollaire."
      },
      "developments": [
        "**Exercice de seconde (colinéarité).** Dans un repère, $A(-1 ; 2)$, $B(3 ; 4)$, $C(1 ; -2)$ et $D(9 ; 2)$. Montrer que $(AB)$ et $(CD)$ sont parallèles, puis que ces droites sont distinctes.\n\n:::demonstration Corrigé\n1. $\\overrightarrow{AB}(4 ; 2)$ et $\\overrightarrow{CD}(8 ; 4)$ ont pour déterminant $4 \\times 4 - 8 \\times 2 = 0$ : les droites sont parallèles.\n2. $\\overrightarrow{AD}(10 ; 0)$ et $\\det(\\overrightarrow{AB}, \\overrightarrow{AD}) = 4 \\times 0 - 10 \\times 2 = -20 \\neq 0$. Donc $D \\notin (AB)$ : les droites sont strictement parallèles.\n:::",
        "**Exercice de première (formule d'Al-Kashi).** Dans un triangle $ABC$, $AB = 5$, $AC = 8$ et $\\widehat{BAC} = 60°$. Calculer $BC$ et $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$. Variante : retrouver l'angle à partir des trois longueurs.\n\n:::demonstration Corrigé\n1. $BC^2 = 25 + 64 - 2 \\times 5 \\times 8 \\times \\frac{1}{2} = 49$, donc $BC = 7$.\n2. $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 5 \\times 8 \\times \\frac{1}{2} = 20$.\n3. Variante : $\\cos\\widehat{BAC} = \\frac{25 + 64 - 49}{2 \\times 5 \\times 8} = \\frac{1}{2}$, donc l'angle mesure $60°$.\n:::",
        "**Exercice de première (ensemble de points).** $A(1 ; 2)$ et $B(5 ; -2)$. Déterminer une équation de l'ensemble des points $M(x ; y)$ tels que $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.\n\n:::demonstration Corrigé\n1. $(1 - x)(5 - x) + (2 - y)(-2 - y) = 0$ équivaut à $x^2 - 6x + 5 + y^2 - 4 = 0$, soit $(x - 3)^2 + y^2 = 8$.\n2. C'est le cercle de centre $I(3 ; 0)$, milieu de $[AB]$, et de rayon $2\\sqrt{2} = \\frac{AB}{2}$, comme l'annonce le théorème clé.\n:::",
        "**Exercice de terminale (projeté orthogonal).** $\\mathcal{P}$ est le plan d'équation $2x - y + 2z - 1 = 0$ et $M(3 ; 1 ; 4)$. Déterminer le projeté orthogonal $H$ de $M$ sur $\\mathcal{P}$ et la distance de $M$ à $\\mathcal{P}$.\n\n:::demonstration Corrigé\n1. $\\vec{n}(2 ; -1 ; 2)$ est normal à $\\mathcal{P}$. La droite passant par $M$ et dirigée par $\\vec{n}$ est l'ensemble des points $(3 + 2t ; 1 - t ; 4 + 2t)$.\n2. Elle coupe $\\mathcal{P}$ lorsque $12 + 9t = 0$, soit $t = -\\frac{4}{3}$. Donc $H\\left(\\frac{1}{3} ; \\frac{7}{3} ; \\frac{4}{3}\\right)$.\n3. $MH = \\frac{4}{3}\\|\\vec{n}\\| = \\frac{4}{3} \\times 3 = 4$.\n:::",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** (Terminale.) Dans l'espace muni d'un repère orthonormé, on donne $A(1 ; 0 ; 2)$, $B(3 ; 1 ; 0)$ et $C(0 ; 2 ; 1)$.\n1. Montrer que $A$, $B$ et $C$ définissent un plan.\n2. Montrer que $\\vec{n}(3 ; 4 ; 5)$ est normal à ce plan et en donner une équation.\n3. Calculer la distance de l'origine $O$ à ce plan.\n\n:::demonstration Résolution\n1. $\\overrightarrow{AB}(2 ; 1 ; -2)$ et $\\overrightarrow{AC}(-1 ; 2 ; -1)$ ne sont pas colinéaires, car $\\frac{-1}{2} \\neq \\frac{2}{1}$. Les trois points ne sont pas alignés : ils définissent un plan.\n2. $\\vec{n} \\cdot \\overrightarrow{AB} = 6 + 4 - 10 = 0$ et $\\vec{n} \\cdot \\overrightarrow{AC} = -3 + 8 - 5 = 0$. Orthogonal à deux vecteurs non colinéaires du plan, $\\vec{n}$ est normal au plan. L'équation est $3x + 4y + 5z + d = 0$ ; avec $A$, $3 + 0 + 10 + d = 0$, donc $3x + 4y + 5z - 13 = 0$. On vérifie avec $B$ : $9 + 4 + 0 = 13$, et avec $C$ : $0 + 8 + 5 = 13$.\n3. Le projeté $H$ de $O$ est le point $(3t ; 4t ; 5t)$ du plan : $50t = 13$. Donc $OH = |t|\\,\\|\\vec{n}\\| = \\frac{13}{50}\\sqrt{50} = \\frac{13\\sqrt{2}}{10}$.\n:::\n\n**Notion en jeu.** Orthogonalité et produit scalaire dans l'espace : un vecteur orthogonal à deux vecteurs non colinéaires d'un plan est orthogonal à tout vecteur de ce plan.\n\n**Notions connexes.** Projeté orthogonal, représentation paramétrique d'une droite, inégalité de Cauchy-Schwarz, espaces euclidiens de licence.\n\n**Questions probables du jury :**\n\n:::question Démontrez la formule de la distance d'un point $M_0(x_0 ; y_0 ; z_0)$ au plan $ax + by + cz + d = 0$.\nSoit $H$ le projeté de $M_0$ et $\\vec{n}(a ; b ; c)$. Les vecteurs $\\overrightarrow{HM_0}$ et $\\vec{n}$ sont colinéaires, donc $|\\overrightarrow{HM_0} \\cdot \\vec{n}| = HM_0 \\times \\|\\vec{n}\\|$. Or $\\overrightarrow{HM_0} \\cdot \\vec{n} = ax_0 + by_0 + cz_0 - (ax_H + by_H + cz_H) = ax_0 + by_0 + cz_0 + d$. D'où $\\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$.\n:::\n\n:::question Pourquoi faut-il deux vecteurs non colinéaires ?\nAvec un seul vecteur $\\vec{u}$ du plan, $\\vec{n}$ pourrait être orthogonal à $\\vec{u}$ sans l'être au plan. Par exemple, $(0 ; 1 ; 0)$ est orthogonal à $(1 ; 0 ; 0)$, et tous deux sont dans le plan $z = 0$.\n:::\n\n:::question L'équation du plan est-elle unique ?\nElle l'est à un facteur non nul près : $6x + 8y + 10z - 26 = 0$ décrit le même plan.\n:::\n\n:::question Un élève ne vérifie l'orthogonalité qu'avec $\\overrightarrow{AB}$. Que lui répondez-vous ?\nSon calcul est juste, mais il ne suffit pas. On peut lui faire imaginer un crayon perpendiculaire à une ligne tracée sur la table : il peut encore pencher. Une seconde direction le fixe.\n:::",
        "**Prolongements.**\n• Théorème de la médiane : $MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2}$.\n• Droite d'Euler : si $O$ est le centre du cercle circonscrit, le point $H$ défini par $\\overrightarrow{OH} = \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}$ est l'orthocentre, et $\\overrightarrow{OH} = 3\\,\\overrightarrow{OG}$.\n• Distance d'un point à un plan, et rotations et similitudes par les nombres complexes (leçon 12).\n• Espaces préhilbertiens, applications affines, classification des isométries du plan et de l'espace (complément 05, parties IV et V)."
      ],
      "juryTips": [
        "Erreur fréquente d'élève : traduire « $ABCD$ est un parallélogramme » par $\\overrightarrow{AB} = \\overrightarrow{CD}$. La bonne égalité est $\\overrightarrow{AB} = \\overrightarrow{DC}$ ; faire tracer la figure suffit en général à corriger.",
        "Erreur fréquente d'élève : utiliser $xx' + yy'$ dans une base non orthonormée.",
        "Erreur fréquente d'élève : « simplifier » par un vecteur dans $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$. Avec $\\vec{u}(1 ; 0)$, $\\vec{v}(0 ; 1)$ et $\\vec{w}(0 ; 2)$, les deux produits sont nuls alors que $\\vec{v} \\neq \\vec{w}$.",
        "Erreurs fréquentes d'élève dans l'espace : croire qu'une droite orthogonale à une seule droite d'un plan est orthogonale au plan, ou que deux droites orthogonales sont sécantes. Deux droites peuvent être orthogonales sans se couper, comme deux arêtes d'un cube non coplanaires, ou deux arêtes opposées d'un tétraèdre régulier.",
        "Le jury demande quelle définition du produit scalaire a été choisie. Une leçon qui utilise tour à tour les normes, la projection, le cosinus et les coordonnées sans en démontrer l'équivalence est circulaire.",
        "Sachez dire ce qu'est un vecteur au niveau de la seconde (translation) et au niveau supérieur (élément d'un espace vectoriel, classe de bipoints équipollents).",
        "Le mot « angle » cache deux notions. L'angle géométrique $\\widehat{BAC} \\in [0 ; \\pi]$ suffit pour le produit scalaire, puisque le cosinus est pair. L'angle orienté de vecteurs, défini modulo $2\\pi$, est indispensable pour les rotations."
      ],
      "recap": [
        "Colinéaires : $\\det(\\vec{u}, \\vec{v}) = xy' - x'y = 0$. Orthogonaux : $\\vec{u} \\cdot \\vec{v} = 0$.",
        "$ABCD$ parallélogramme $\\iff$ $\\overrightarrow{AB} = \\overrightarrow{DC}$.",
        "En base orthonormée, $\\vec{u} \\cdot \\vec{v} = xx' + yy'$ ; aussi $\\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\cos(\\vec{u}, \\vec{v})$.",
        "Al-Kashi : $BC^2 = AB^2 + AC^2 - 2\\,AB \\times AC \\times \\cos\\widehat{BAC}$.",
        "$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ : cercle de diamètre $[AB]$.",
        "Espace : normal à deux vecteurs non colinéaires d'un plan $\\iff$ normal au plan ; $(a ; b ; c)$ est normal à $ax + by + cz + d = 0$.",
        "Le projeté orthogonal est le point du plan le plus proche.",
        "Médiatrices, médianes, hauteurs et bissectrices : trois droites concourantes à chaque fois.",
        "L'angle au centre mesure le double de l'angle inscrit qui intercepte le même arc."
      ]
    },
    {
      "id": "capes-12",
      "num": "Leçon 12",
      "title": "Nombres complexes : formes algébrique et exponentielle, équations et géométrie",
      "domain": "Algèbre & Géométrie",
      "level": "CAPES — leçon (terminale, mathématiques expertes)",
      "intro": "L'équation $x^2 + 1 = 0$ n'a pas de solution réelle. En ajoutant un nombre $i$ tel que $i^2 = -1$, on en obtient, et toutes les équations du second degré en ont.\n\n**Le fil conducteur de la leçon :** un nombre complexe a deux visages. Sa forme algébrique $a + ib$ sert à additionner et à résoudre des équations. Sa forme exponentielle $re^{i\\theta}$ sert à multiplier. Multiplier, c'est alors tourner et agrandir : les complexes deviennent un outil de géométrie.",
      "prerequis": [
        {
          "id": "TX1",
          "pour": "forme algébrique et équations en maths expertes"
        },
        {
          "id": "TX2",
          "pour": "module, argument et géométrie en maths expertes"
        },
        {
          "id": "L1-CMP",
          "pour": "nombres complexes et polynômes en licence"
        },
        {
          "id": "capes-11",
          "pour": "vecteurs, produit scalaire et angles"
        },
        {
          "id": "capes-05",
          "pour": "isométries du plan"
        },
        {
          "id": "capes-01",
          "pour": "exponentielle complexe et équations différentielles"
        }
      ],
      "prerequisites": [
        "Niveaux concernés : l'option **mathématiques expertes** de terminale (forme algébrique, conjugué, équations du second degré à coefficients réels, formule du binôme, module et argument, formes trigonométrique et exponentielle, formules d'Euler et de Moivre, racines $n$-ièmes de l'unité, géométrie). Les complexes figurent aussi en terminale STI2D et STL, au service de la physique (signaux sinusoïdaux, électricité).",
        "Plan de leçon possible : les trois parties ci-dessous. Le développement peut être le théorème clé, le calcul de $\\cos\\frac{2\\pi}{5}$ par les racines cinquièmes de l'unité, ou l'un des exercices proposés plus bas.",
        "Prérequis des élèves : trinôme du second degré (discriminant, forme canonique, factorisation), cercle trigonométrique, vecteurs et produit scalaire (première spécialité), raisonnement par récurrence, somme de termes d'une suite géométrique.",
        "Recul attendu du candidat : une construction de $\\mathbb{C}$ (le plan $\\mathbb{R}^2$ muni du produit $(a, b)(c, d) = (ac - bd, ad + bc)$, ou le quotient $\\mathbb{R}[X]/(X^2 + 1)$), le fait que $\\mathbb{C}$ est un corps qui ne peut pas être ordonné, le théorème de d'Alembert-Gauss, le groupe $\\mathbb{U}$ des complexes de module $1$ et les similitudes directes $z \\mapsto az + b$."
      ],
      "plan": [
        {
          "part": "I. Forme algébrique, conjugué et équations",
          "content": ":::theoreme Existence (admise au lycée)\nIl existe un ensemble $\\mathbb{C}$ contenant $\\mathbb{R}$, avec une addition et une multiplication qui prolongent celles de $\\mathbb{R}$ et suivent les mêmes règles de calcul. Il contient un élément $i$ tel que $i^2 = -1$. Tout élément s'écrit de façon **unique** $z = a + ib$, avec $a$ et $b$ réels.\n:::\n\n$a$ est la partie réelle de $z$, $b$ sa partie imaginaire (c'est un nombre réel).\n\n:::definition Conjugué\n$\\bar{z} = a - ib$.\n:::\n\n:::propriete\n• $\\overline{z + z'} = \\bar{z} + \\bar{z'}$, $\\overline{zz'} = \\bar{z}\\,\\bar{z'}$ et $\\overline{z^n} = \\bar{z}^n$ (démonstrations au programme).\n• $z\\bar{z} = a^2 + b^2$. Donc, pour $z \\neq 0$, $\\frac{1}{z} = \\frac{\\bar{z}}{a^2 + b^2}$.\n• $z$ est réel si et seulement si $\\bar{z} = z$ ; imaginaire pur si et seulement si $\\bar{z} = -z$.\n:::\n\n:::exemple Écrire un quotient sous forme algébrique\n$\\frac{1 + 3i}{2 - i} = \\frac{(1 + 3i)(2 + i)}{(2 - i)(2 + i)} = \\frac{2 + i + 6i - 3}{5} = -\\frac{1}{5} + \\frac{7}{5}i$.\n:::\n\n:::theoreme Équation du second degré\nSoit $a, b, c$ réels, $a \\neq 0$, et $\\Delta = b^2 - 4ac$. Si $\\Delta < 0$, l'équation $az^2 + bz + c = 0$ a exactement deux solutions complexes, conjuguées :\n$$\\frac{-b + i\\sqrt{-\\Delta}}{2a} \\quad \\text{et} \\quad \\frac{-b - i\\sqrt{-\\Delta}}{2a}.$$\n:::\n\n:::exemple\n$z^2 - 2z + 5 = 0$ : $\\Delta = 4 - 20 = -16$. Les solutions sont $1 + 2i$ et $1 - 2i$. Contrôle : leur somme est $2$ et leur produit $5$.\n:::\n\n:::propriete Factorisation\n$z^n - a^n = (z - a)(z^{n-1} + az^{n-2} + \\cdots + a^{n-1})$. On en déduit que si $P(a) = 0$, le polynôme $P$ se factorise par $z - a$. Un polynôme de degré $n$ a donc au plus $n$ racines.\n:::\n\nLa formule du binôme reste vraie dans $\\mathbb{C}$.\n\n:::question Peut-on ranger les nombres complexes dans l'ordre croissant ?\nPas de façon compatible avec les opérations. Un carré serait toujours positif, donc $i^2 \\ge 0$, c'est-à-dire $-1 \\ge 0$, ce qui est faux. Écrire $z > 0$ n'a de sens que si $z$ est réel.\n:::"
        },
        {
          "part": "II. Module, argument et forme exponentielle",
          "content": ":::definition Module et argument\nSoit $M$ le point d'affixe $z = a + ib$ dans un repère orthonormé direct.\n• Le **module** est la distance $OM$ : $|z| = \\sqrt{a^2 + b^2} = \\sqrt{z\\bar{z}}$.\n• Pour $z \\neq 0$, un **argument** est un réel $\\theta$ tel que $z = |z|(\\cos\\theta + i\\sin\\theta)$. Il est défini modulo $2\\pi$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 320\" width=\"420\" height=\"320\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Plan complexe. Le point M d'affixe z = a + ib est à la distance module de z de l'origine, et l'angle entre l'axe des réels et OM est un argument de z. Son conjugué est le symétrique de M par rapport à l'axe des réels.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap12-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker><marker id=\"cap12-b\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-bleu, #2563eb)\"/></marker><marker id=\"cap12-r\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--fig-rouge, #dc2626)\"/></marker></defs><line x1=\"10\" y1=\"160\" x2=\"410\" y2=\"160\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap12-m)\"/><line x1=\"78\" y1=\"310\" x2=\"78\" y2=\"10\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap12-m)\"/><line x1=\"78\" y1=\"160\" x2=\"282.1\" y2=\"23.6\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" marker-end=\"url(#cap12-b)\"/><line x1=\"78\" y1=\"160\" x2=\"282.1\" y2=\"296.4\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2\" marker-end=\"url(#cap12-r)\"/><line x1=\"282.1\" y1=\"23.6\" x2=\"282.1\" y2=\"296.4\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><line x1=\"78\" y1=\"23.6\" x2=\"282.1\" y2=\"23.6\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/><path d=\"M120 160 L120 159 L120 157.9 L119.9 156.9 L119.8 155.9 L119.7 154.9 L119.6 153.8 L119.4 152.8 L119.2 151.8 L119 150.8 L118.8 149.8 L118.5 148.8 L118.2 147.8 L117.9 146.8 L117.6 145.9 L117.2 144.9 L116.8 143.9 L116.4 143 L116 142 L115.5 141.1 L115.1 140.2 L114.6 139.3 L114.1 138.4 L113.5 137.5 L112.9 136.7\" fill=\"none\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"282.1\" cy=\"23.6\" r=\"3.5\" fill=\"var(--fig-bleu, #2563eb)\"/><circle cx=\"282.1\" cy=\"296.4\" r=\"3.5\" fill=\"var(--fig-rouge, #dc2626)\"/><text x=\"288.9\" y=\"16.8\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\">M(z)</text><text x=\"288.9\" y=\"304.5\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">M'(z̄)</text><text x=\"163.1\" y=\"81.6\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">|z|</text><text x=\"127\" y=\"151.1\" fill=\"var(--fig-vert, #047857)\" font-size=\"16\" font-weight=\"700\">θ</text><text x=\"286.9\" y=\"181.8\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" font-weight=\"700\">a</text><text x=\"69.9\" y=\"29.1\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\">b</text><text x=\"69.9\" y=\"181.8\" fill=\"var(--text-muted, #64748b)\" font-size=\"14\" text-anchor=\"end\">O</text></svg>\n\n:::propriete Module\n$|zz'| = |z|\\,|z'|$, $\\left|\\frac{1}{z}\\right| = \\frac{1}{|z|}$ et $|z + z'| \\le |z| + |z'|$ (inégalité triangulaire).\n:::\n\n:::definition Notation exponentielle\n$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$. Tout complexe non nul s'écrit $z = |z|e^{i\\theta}$.\n:::\n\n:::theoreme Multiplier, c'est ajouter les arguments\n$$e^{i\\theta}e^{i\\theta'} = e^{i(\\theta + \\theta')}.$$\nDonc $\\arg(zz') \\equiv \\arg z + \\arg z' \\pmod{2\\pi}$.\n:::\n\n:::demonstration\n$(\\cos\\theta + i\\sin\\theta)(\\cos\\theta' + i\\sin\\theta')$ a pour partie réelle $\\cos\\theta\\cos\\theta' - \\sin\\theta\\sin\\theta' = \\cos(\\theta + \\theta')$, et pour partie imaginaire $\\sin\\theta\\cos\\theta' + \\cos\\theta\\sin\\theta' = \\sin(\\theta + \\theta')$, d'après les formules d'addition.\n:::\n\n:::propriete Moivre et Euler\n• **Moivre** : $(e^{i\\theta})^n = e^{in\\theta}$ pour $n \\in \\mathbb{Z}$.\n• **Euler** : $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$. Elles servent à linéariser, par exemple $\\cos^3\\theta = \\frac{\\cos(3\\theta) + 3\\cos\\theta}{4}$.\n:::\n\n:::exemple Une grande puissance\n$1 + i = \\sqrt{2}\\,e^{i\\frac{\\pi}{4}}$, donc $(1 + i)^8 = (\\sqrt{2})^8e^{2i\\pi} = 16$.\n:::\n\n:::contre-exemple Une fausse forme exponentielle\n$-2e^{i\\frac{\\pi}{3}}$ n'en est pas une, car un module est positif. Comme $-1 = e^{-i\\pi}$, on écrit $-2e^{i\\frac{\\pi}{3}} = 2e^{-\\frac{2i\\pi}{3}}$.\n:::\n\n:::theoreme Racines $n$-ièmes de l'unité\nPour $n \\ge 1$, l'équation $z^n = 1$ a exactement $n$ solutions : les $e^{\\frac{2ik\\pi}{n}}$, avec $0 \\le k \\le n - 1$. Pour $n \\ge 3$, leurs images sont les sommets d'un polygone régulier inscrit dans le cercle unité. Pour $n \\ge 2$, leur somme est nulle.\n:::\n\n:::demonstration\n1. Si $z^n = 1$, alors $|z|^n = 1$ et $|z| = 1$. On écrit $z = e^{i\\theta}$.\n2. $e^{in\\theta} = 1$ équivaut à $n\\theta = 2k\\pi$ avec $k \\in \\mathbb{Z}$, soit $\\theta = \\frac{2k\\pi}{n}$.\n3. Deux entiers $k$ donnent le même nombre si et seulement si leur différence est multiple de $n$. On obtient donc $n$ solutions, pour $k$ de $0$ à $n - 1$.\n4. Avec $\\omega = e^{\\frac{2i\\pi}{n}} \\neq 1$, la somme $1 + \\omega + \\cdots + \\omega^{n-1} = \\frac{\\omega^n - 1}{\\omega - 1} = 0$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 250\" width=\"420\" height=\"250\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Cercle unité et les cinq racines cinquièmes de l'unité, sommets d'un pentagone régulier. Le premier sommet est le point d'affixe 1.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap12b-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"90\" y1=\"125\" x2=\"340\" y2=\"125\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap12b-m)\"/><line x1=\"210\" y1=\"242\" x2=\"210\" y2=\"8\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap12b-m)\"/><circle cx=\"210\" cy=\"125\" r=\"95\" fill=\"none\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><path d=\"M305 125 L239.4 34.6 L133.1 69.2 L133.1 180.8 L239.4 215.4 Z\" fill=\"var(--fig-bleu, #2563eb)\" fill-opacity=\"0.1\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"305\" cy=\"125\" r=\"4\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"239.4\" cy=\"34.6\" r=\"4\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"133.1\" cy=\"69.2\" r=\"4\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"133.1\" cy=\"180.8\" r=\"4\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"239.4\" cy=\"215.4\" r=\"4\" fill=\"var(--fig-rouge, #dc2626)\"/><path d=\"M242 125 L242 123.3 L241.8 121.7 L241.6 120 L241.3 118.3 L240.9 116.7 L240.4 115.1 L239.9 113.5 L239.2 112 L238.5 110.5 L237.7 109 L236.8 107.6 L235.9 106.2 L234.9 104.9 L233.8 103.6 L232.6 102.4 L231.4 101.2 L230.1 100.1 L228.8 99.1 L227.4 98.2 L226 97.3 L224.5 96.5 L223 95.8 L221.5 95.1 L219.9 94.6\" fill=\"none\" stroke=\"var(--fig-vert, #047857)\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"248\" y=\"108\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\">2π/5</text><text x=\"313\" y=\"117\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">1</text><text x=\"247.4\" y=\"28.6\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"16\" font-weight=\"700\">ω</text><text x=\"125.1\" y=\"63.2\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\">ω²</text><text x=\"125.1\" y=\"196.8\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\">ω³</text><text x=\"247.4\" y=\"231.4\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"16\" font-weight=\"700\">ω⁴</text></svg>\n\n:::question Quel est un argument de $-1 - i$ ?\n$-\\frac{3\\pi}{4}$. Le module est $\\sqrt{2}$, $\\cos\\theta = -\\frac{1}{\\sqrt{2}}$ et $\\sin\\theta = -\\frac{1}{\\sqrt{2}}$ : le point est dans le troisième quadrant. Se fier à $\\tan\\theta = 1$ donnerait à tort $\\frac{\\pi}{4}$.\n:::"
        },
        {
          "part": "III. Nombres complexes et géométrie",
          "content": "On se place dans un repère orthonormé direct. $A$, $B$, $C$ ont pour affixes $a$, $b$, $c$.\n\n:::propriete Dictionnaire\n\n| Géométrie | Nombres complexes |\n|:---|:---|\n| vecteur $\\overrightarrow{AB}$ | affixe $b - a$ |\n| longueur $AB$ | $|b - a|$ |\n| milieu de $[AB]$ | affixe $\\frac{a + b}{2}$ |\n| angle $(\\overrightarrow{AB}, \\overrightarrow{AC})$ | $\\arg\\frac{c - a}{b - a}$ modulo $2\\pi$ |\n| cercle de centre $\\Omega$ et de rayon $r$ | affixes $\\omega + re^{i\\theta}$, $\\theta \\in \\mathbb{R}$ |\n:::\n\n:::theoreme Alignement et orthogonalité\nPour $A$, $B$, $C$ distincts :\n• $A$, $B$, $C$ sont alignés si et seulement si $\\frac{c - a}{b - a}$ est réel ;\n• $(AB) \\perp (AC)$ si et seulement si $\\frac{c - a}{b - a}$ est imaginaire pur.\n:::\n\n:::exemple Reconnaître un triangle équilatéral\n$a = 0$, $b = 2$ et $c = 1 + i\\sqrt{3}$. Alors $\\frac{c - a}{b - a} = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = e^{i\\frac{\\pi}{3}}$. Le module $1$ donne $AC = AB$, l'argument donne un angle de $\\frac{\\pi}{3}$ : $ABC$ est équilatéral.\n:::\n\n:::propriete Transformations du plan\n\n| Transformation | Écriture complexe |\n|:---|:---|\n| translation de vecteur d'affixe $b$ | $z \\mapsto z + b$ |\n| homothétie de centre $\\Omega$, de rapport $k$ | $z \\mapsto \\omega + k(z - \\omega)$ |\n| rotation de centre $\\Omega$, d'angle $\\theta$ | $z \\mapsto \\omega + e^{i\\theta}(z - \\omega)$ |\n:::\n\n:::exemple Reconnaître une rotation\n$z \\mapsto iz + 2$. Le coefficient $i = e^{i\\frac{\\pi}{2}}$ donne un angle de $\\frac{\\pi}{2}$. Le centre est le point fixe : $\\omega = i\\omega + 2$, donc $\\omega = \\frac{2}{1 - i} = 1 + i$.\n:::\n\n:::question Que devient le centre si $e^{i\\theta} = 1$ ?\nL'équation $\\omega = \\omega + b$ n'a pas de solution si $b \\neq 0$ : la transformation est une translation, sans point fixe. C'est la seule exception dans la famille $z \\mapsto az + b$ avec $a \\neq 0$.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Conjugaison et équations du second degré à coefficients réels",
        "statement": "(i) Pour tous complexes $z$ et $z'$ et tout entier naturel $n$ : $\\overline{zz'} = \\bar{z}\\,\\bar{z'}$ et $\\overline{z^n} = \\bar{z}^n$. Si $z \\neq 0$, $\\overline{\\left(\\frac{1}{z}\\right)} = \\frac{1}{\\bar{z}}$.\n\n(ii) Soit $a$, $b$, $c$ des réels avec $a \\neq 0$ et $\\Delta = b^2 - 4ac \\lt 0$. L'équation $az^2 + bz + c = 0$ admet dans $\\mathbb{C}$ exactement deux solutions, $z_1 = \\frac{-b + i\\sqrt{-\\Delta}}{2a}$ et $z_2 = \\overline{z_1}$. De plus, pour tout complexe $z$, $az^2 + bz + c = a(z - z_1)(z - z_2)$.",
        "proof": "1. **Conjugué d'un produit.** Avec $z = x + iy$ et $z' = x' + iy'$ : $zz' = (xx' - yy') + i(xy' + x'y)$. Par ailleurs, $\\bar{z}\\,\\bar{z'} = (x - iy)(x' - iy') = (xx' - yy') - i(xy' + x'y)$. C'est bien le conjugué de $zz'$.\n\n2. **Puissances.** $\\overline{z^n} = \\bar{z}^n$ est vraie pour $n = 0$. Si elle est vraie au rang $n$, alors $\\overline{z^{n+1}} = \\overline{z^n z} = \\overline{z^n}\\,\\bar{z} = \\bar{z}^{n+1}$. Elle est donc vraie pour tout $n$, par récurrence.\n\n3. **Inverse.** Si $z \\neq 0$, on conjugue $z \\times \\frac{1}{z} = 1$ : $\\bar{z} \\times \\overline{\\left(\\frac{1}{z}\\right)} = 1$.\n\n4. **Forme canonique.** Les règles de calcul de $\\mathbb{C}$ sont celles de $\\mathbb{R}$. Pour tout complexe $z$ :\n$$az^2 + bz + c = a\\left[\\left(z + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2}\\right].$$\n\n5. **Factorisation.** Posons $\\delta = \\frac{i\\sqrt{-\\Delta}}{2a}$. Alors $\\delta^2 = \\frac{i^2(-\\Delta)}{4a^2} = \\frac{\\Delta}{4a^2}$. On reconnaît une différence de deux carrés :\n$$az^2 + bz + c = a\\left(z + \\frac{b}{2a} - \\delta\\right)\\left(z + \\frac{b}{2a} + \\delta\\right) = a(z - z_1)(z - z_2),$$\navec $z_1 = -\\frac{b}{2a} + \\delta$ et $z_2 = -\\frac{b}{2a} - \\delta$.\n\n6. **Solutions.** Dans $\\mathbb{C}$, un produit est nul si et seulement si l'un des facteurs est nul : si $uv = 0$ et $u \\neq 0$, on multiplie par $\\frac{1}{u}$. Comme $a \\neq 0$, les solutions sont exactement $z_1$ et $z_2$. Elles sont distinctes car $\\delta \\neq 0$, et conjuguées car $-\\frac{b}{2a}$ est réel et $\\delta$ imaginaire pur.\n\n7. **Remarque.** Si $P$ est un polynôme à coefficients réels, le point (i) donne $P(\\bar{z}) = \\overline{P(z)}$ : les racines non réelles de $P$ vont par paires conjuguées."
      },
      "developments": [
        "**Exercice de terminale (équation et géométrie).** Résoudre dans $\\mathbb{C}$ l'équation $z^2 - 6z + 13 = 0$, puis montrer que le triangle formé par l'origine $O$ et les points images $A$ et $B$ des solutions est isocèle.\n\n:::demonstration Corrigé\n1. $\\Delta = 36 - 52 = -16$, donc $\\sqrt{-\\Delta} = 4$ : les solutions sont $3 + 2i$ et $3 - 2i$.\n2. $OA = OB = \\sqrt{3^2 + 2^2} = \\sqrt{13}$ : le triangle est isocèle en $O$. Les points $A$ et $B$ sont symétriques par rapport à l'axe des réels.\n:::",
        "**Exercice de terminale (forme exponentielle).** On pose $z = 1 + i\\sqrt{3}$. Écrire $z$ sous forme exponentielle, calculer $z^6$ et déterminer les entiers $n$ pour lesquels $z^n$ est réel.\n\n:::demonstration Corrigé\n1. $|z| = 2$ et $z = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 2e^{i\\frac{\\pi}{3}}$. Donc $z^6 = 64e^{2i\\pi} = 64$.\n2. $z^n = 2^ne^{i\\frac{n\\pi}{3}}$ est réel si et seulement si $\\frac{n\\pi}{3} \\equiv 0 \\pmod{\\pi}$, c'est-à-dire si $n$ est multiple de $3$.\n3. En revanche, $z^n$ n'est jamais imaginaire pur : $\\frac{n}{3} - \\frac{1}{2} = \\frac{2n - 3}{6}$ n'est jamais entier, car $2n - 3$ est impair.\n:::",
        "**Exercice de terminale (linéarisation).** Linéariser $\\cos^3 x$ et en déduire une primitive.\n\n:::demonstration Corrigé\n1. Par la formule du binôme :\n$$\\cos^3 x = \\frac{1}{8}\\left(e^{ix} + e^{-ix}\\right)^3 = \\frac{1}{8}\\left(e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}\\right) = \\frac{\\cos(3x) + 3\\cos x}{4}.$$\n2. Une primitive sur $\\mathbb{R}$ est donc $x \\mapsto \\frac{\\sin(3x)}{12} + \\frac{3\\sin x}{4}$.\n:::",
        "**Exercice de terminale (configuration).** $A$, $B$, $C$ ont pour affixes $a = 1 + i$, $b = 4 + 2i$ et $c = 4i$. Calculer $\\frac{c - a}{b - a}$ et en déduire la nature du triangle $ABC$.\n\n:::demonstration Corrigé\n1. $b - a = 3 + i$ et $c - a = -1 + 3i = i(3 + i) = i(b - a)$. Donc $\\frac{c - a}{b - a} = i$.\n2. $|i| = 1$ donne $AC = AB$, et $\\arg i = \\frac{\\pi}{2}$ donne un angle droit. Le triangle est rectangle isocèle en $A$.\n3. Autrement dit, $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\\frac{\\pi}{2}$.\n:::",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** (Mathématiques expertes.) Résoudre dans $\\mathbb{C}$ l'équation $z^3 = 8i$ et montrer que les images des solutions forment un triangle équilatéral.\n\n:::demonstration Résolution\n1. $8i = 8e^{i\\frac{\\pi}{2}}$. On cherche $z = \\rho e^{i\\theta}$ avec $\\rho > 0$ : $\\rho^3 = 8$, donc $\\rho = 2$, et $3\\theta = \\frac{\\pi}{2} + 2k\\pi$, donc $\\theta = \\frac{\\pi}{6} + \\frac{2k\\pi}{3}$.\n2. Pour $k = 0, 1, 2$, on obtient $\\sqrt{3} + i$, $-\\sqrt{3} + i$ et $-2i$. Les autres valeurs de $k$ redonnent ces nombres.\n3. $|(\\sqrt{3} + i) - (-\\sqrt{3} + i)| = 2\\sqrt{3}$, et $|(\\pm\\sqrt{3} + i) - (-2i)| = |\\pm\\sqrt{3} + 3i| = \\sqrt{12} = 2\\sqrt{3}$. Les trois distances sont égales : le triangle est équilatéral.\n:::\n\n**Notion en jeu.** Racines $n$-ièmes d'un nombre complexe non nul, obtenues à partir d'une racine particulière et des racines $n$-ièmes de l'unité.\n\n**Notions connexes.** Formule de Moivre, somme nulle des racines de l'unité, polynômes de degré $n$ et théorème de d'Alembert-Gauss, groupe $\\mathbb{U}_n$.\n\n**Questions probables du jury :**\n\n:::question Pourquoi y a-t-il exactement trois solutions ?\nSoit $z_0 = \\sqrt{3} + i$. L'équation équivaut à $\\left(\\frac{z}{z_0}\\right)^3 = 1$. Les solutions sont donc $z_0$ multiplié par chacune des trois racines cubiques de l'unité, qui sont distinctes.\n:::\n\n:::question Montrez que leur somme est nulle sans la calculer.\nLa somme vaut $z_0(1 + j + j^2)$ avec $j = e^{\\frac{2i\\pi}{3}}$, et $1 + j + j^2 = 0$. Autre argument : l'isobarycentre d'un triangle équilatéral est le centre de son cercle circonscrit, ici $O$.\n:::\n\n:::question Peut-on écrire $\\sqrt[3]{8i}$ ?\nPas sans convention : l'écriture ne dit pas laquelle des trois racines on choisit. Dans $\\mathbb{R}$, $\\sqrt[3]{8}$ est sans ambiguïté, car l'équation $x^3 = 8$ n'a qu'une solution réelle.\n:::\n\n:::question Un élève écrit $\\theta = \\frac{\\pi}{6}$ et s'arrête là. D'où vient l'oubli ?\nIl a divisé l'argument par $3$ sans tenir compte du « modulo $2\\pi$ ». On lui fait écrire $3\\theta = \\frac{\\pi}{2} + 2k\\pi$ **avant** de diviser, puis placer les trois points sur le cercle de rayon $2$.\n:::",
        "**Prolongements.**\n• Calcul de $\\cos\\frac{2\\pi}{5} = \\frac{\\sqrt{5} - 1}{4}$ par les racines cinquièmes de l'unité, et construction du pentagone régulier.\n• Sommes $\\sum_{k=0}^{n}\\cos(kx)$ par une somme géométrique.\n• Similitudes directes $z \\mapsto az + b$ ; théorème de d'Alembert-Gauss.\n• Exponentielle complexe et équations différentielles linéaires d'ordre 2 (complément 01)."
      ],
      "juryTips": [
        "Erreur fréquente d'élève : écrire $i = \\sqrt{-1}$ puis appliquer $\\sqrt{u}\\sqrt{v} = \\sqrt{uv}$, ce qui conduit à $-1 = i^2 = \\sqrt{-1}\\sqrt{-1} = \\sqrt{1} = 1$. Le symbole $\\sqrt{\\ }$ est réservé aux réels positifs.",
        "Erreur fréquente d'élève : comparer des complexes (« $z \\gt 0$ ») ou croire que le module est additif. Avec $z = 1$ et $z' = i$, $|z + z'| = \\sqrt{2} \\neq |z| + |z'| = 2$.",
        "Erreur fréquente d'élève : calculer un argument de $a + ib$ par $\\arctan\\frac{b}{a}$ sans tenir compte du quadrant. Il faut contrôler les signes de $\\cos\\theta = \\frac{a}{|z|}$ et $\\sin\\theta = \\frac{b}{|z|}$.",
        "Erreur fréquente d'élève : appliquer la formule $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$ à une équation à coefficients non réels. Autre oubli : les solutions d'une équation à coefficients réels sont conjuguées, ce qui fournit une vérification immédiate.",
        "Le jury traque la circularité. Si les formules d'addition du cosinus et du sinus ont été démontrées, par exemple avec le produit scalaire, elles prouvent $e^{ia}e^{ib} = e^{i(a + b)}$. On ne peut pas ensuite « démontrer » les formules d'addition par cette relation. Annoncez clairement ce qui est admis.",
        "Le jury demande souvent comment justifier l'existence de $\\mathbb{C}$. Elle est admise en terminale, mais vous devez savoir présenter une construction et expliquer pourquoi la forme algébrique est unique : c'est ce qui permet d'identifier les parties réelles et imaginaires."
      ],
      "recap": [
        "$z = a + ib$, $\\bar{z} = a - ib$ et $z\\bar{z} = a^2 + b^2$.",
        "$\\Delta < 0$ : deux solutions conjuguées $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.",
        "$z = |z|e^{i\\theta}$ : on multiplie les modules et on ajoute les arguments.",
        "Moivre : $(e^{i\\theta})^n = e^{in\\theta}$. Euler : $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$.",
        "$z^n = 1$ a $n$ solutions : $e^{\\frac{2ik\\pi}{n}}$, de somme nulle pour $n \\ge 2$.",
        "$AB = |b - a|$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\arg\\frac{c - a}{b - a} \\pmod{2\\pi}$.",
        "Rotation : $z \\mapsto \\omega + e^{i\\theta}(z - \\omega)$ ; le centre est le point fixe."
      ]
    },
    {
      "id": "capes-13",
      "num": "Leçon 13",
      "title": "Probabilités conditionnelles et indépendance : arbres, probabilités totales et formule de Bayes",
      "domain": "Probabilités",
      "level": "CAPES — leçon (seconde, première, terminale)",
      "intro": "Une information nouvelle change une probabilité. Apprendre qu'un test est positif, qu'un élève est en seconde ou qu'une pièce vient de la machine 2 oblige à refaire le calcul sur un univers réduit.\n\n**Le fil conducteur de la leçon :** que devient la probabilité de $B$ quand on sait que $A$ est réalisé ? Si elle change, on calcule avec un arbre (parties I et II). Si elle ne change pas, les événements sont indépendants (partie III).",
      "prerequis": [
        {
          "id": "2S2",
          "pour": "probabilités et arbres en seconde"
        },
        {
          "id": "1S1",
          "pour": "probabilités conditionnelles et totales en première"
        },
        {
          "id": "TS1",
          "pour": "schéma de Bernoulli et loi binomiale en terminale"
        },
        {
          "id": "L2-PRB",
          "pour": "espaces probabilisés en licence"
        },
        {
          "id": "capes-04",
          "pour": "variables aléatoires, espérance et lois usuelles"
        },
        {
          "id": "capes-09",
          "pour": "suites arithmético-géométriques, pour la variante"
        }
      ],
      "prerequisites": [
        "Niveaux concernés (textes en vigueur en 2026-2027 : seconde et première selon les arrêtés du 26 février 2026, BO n° 14 du 2 avril 2026 ; terminale selon le programme de 2019).\n• **Seconde** : loi de probabilité sur un ensemble fini, tableaux croisés d'effectifs, fréquences conditionnelles et marginales, probabilité conditionnelle $P_A(B)$ et arbres pondérés, en distinguant $P_A(B)$ et $P_B(A)$. Le calcul à partir d'une partition n'y est pas attendu.\n• **Première spécialité** : indépendance de deux événements, partition et formule des probabilités totales, succession de deux épreuves indépendantes, répétition d'au plus 4 épreuves de Bernoulli, traitée par un arbre.\n• **Première hors spécialité** : probabilité conditionnelle, indépendance et au plus 4 épreuves de Bernoulli dans les mathématiques intégrées à l'enseignement scientifique ; indépendance et probabilités totales, dans des cas simples, dans le tronc commun technologique.\n• **Terminale spécialité** : succession d'épreuves indépendantes, schéma de Bernoulli et loi binomiale.\n• **Terminale technologique** : conditionnement, indépendance et formule des probabilités totales pour une partition.",
        "Transition en 2026-2027 : les élèves de première n'ont pas suivi la nouvelle seconde, donc la probabilité conditionnelle et les arbres y sont repris. Les élèves de terminale les ont étudiés en première, selon le programme de 2019. Les programmes de terminale sont renouvelés à la rentrée 2027 : en voie technologique, il ne restera en terminale que la formule des probabilités totales.",
        "Plan de leçon possible : les trois parties ci-dessous. Le développement peut être le théorème clé, l'étude d'un test de dépistage, ou la stabilité de l'indépendance par passage au complémentaire.",
        "Prérequis des élèves : probabilités sur un univers fini, équiprobabilité, événements contraires, réunion et intersection, tableaux croisés d'effectifs, fractions et pourcentages.",
        "Recul attendu du candidat : $P_A$ est une probabilité sur $\\Omega$ ; système complet d'événements ; indépendance deux à deux et indépendance mutuelle ; indépendance de variables aléatoires ; lien entre fréquences et probabilités conditionnelles ; paradoxes classiques (faux positifs, paradoxe de Simpson)."
      ],
      "plan": [
        {
          "part": "I. Probabilité conditionnelle",
          "content": ":::idee Partir d'un tableau\nDans un tableau croisé d'effectifs, la fréquence de $B$ **parmi** les individus vérifiant $A$ est $\\frac{n(A \\cap B)}{n(A)}$. On a restreint la population à $A$. La définition suivante fait la même chose avec des probabilités.\n:::\n\n:::definition\nSoit $(\\Omega, P)$ un univers fini muni d'une probabilité, et $A$ un événement tel que $P(A) \\neq 0$. La probabilité de $B$ **sachant** $A$ est\n$$P_A(B) = \\frac{P(A \\cap B)}{P(A)}.$$\n:::\n\nEn situation d'équiprobabilité, $P_A(B) = \\frac{\\mathrm{card}(A \\cap B)}{\\mathrm{card}(A)}$.\n\n:::propriete $P_A$ est une probabilité\nOn a $P_A(\\Omega) = 1$, et $P_A(B \\cup C) = P_A(B) + P_A(C)$ si $B$ et $C$ sont incompatibles. Donc $P_A(\\bar{B}) = 1 - P_A(B)$.\n:::\n\n:::demonstration\n1. $P_A(\\Omega) = \\frac{P(A \\cap \\Omega)}{P(A)} = \\frac{P(A)}{P(A)} = 1$, et $P_A(B) \\ge 0$.\n2. Si $B$ et $C$ sont incompatibles, $A \\cap B$ et $A \\cap C$ le sont aussi. Donc $P(A \\cap (B \\cup C)) = P(A \\cap B) + P(A \\cap C)$. On divise par $P(A)$.\n3. Avec $C = \\bar{B}$ : $P_A(B) + P_A(\\bar{B}) = P_A(\\Omega) = 1$.\n:::\n\n:::propriete Probabilités composées\n$P(A \\cap B) = P(A) \\times P_A(B)$.\n:::\n\n:::exemple Deux tirages sans remise\nUne urne contient 3 boules rouges et 2 vertes. La probabilité d'en tirer deux rouges est $\\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10}$ : au second tirage, il reste 2 rouges sur 4 boules.\n:::\n\n:::contre-exemple $P_A(B)$ et $P_B(A)$ sont différents en général\nLa probabilité d'être malade sachant que le test est positif n'est pas celle d'avoir un test positif sachant que l'on est malade. La partie II le montre avec des nombres.\n:::\n\n:::question Que vaut $P_A(B)$ si $A \\subset B$ ? Et si $A$ et $B$ sont incompatibles ?\nSi $A \\subset B$, alors $A \\cap B = A$ et $P_A(B) = 1$ : quand $A$ est réalisé, $B$ l'est à coup sûr. S'ils sont incompatibles, $P_A(B) = 0$.\n:::"
        },
        {
          "part": "II. Arbres pondérés, probabilités totales et formule de Bayes",
          "content": ":::definition Partition\nDes événements $A_1, \\dots, A_n$ de probabilités non nulles forment une partition de $\\Omega$ s'ils sont deux à deux incompatibles et si leur réunion est $\\Omega$. Le cas le plus fréquent est $A$ et $\\bar{A}$.\n:::\n\n:::methode Les trois règles de l'arbre pondéré\n1. La somme des probabilités des branches issues d'un même nœud vaut $1$.\n2. La probabilité d'un chemin est le **produit** des probabilités de ses branches.\n3. La probabilité d'un événement est la **somme** des probabilités des chemins qui y mènent.\n:::\n\n:::theoreme Formule des probabilités totales\nSi $A_1, \\dots, A_n$ est une partition de $\\Omega$ :\n$$P(B) = \\sum_{k=1}^{n}P(A_k)P_{A_k}(B).$$\nEn particulier, $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$.\n:::\n\n:::theoreme Formule de Bayes\nSi $P(B) \\neq 0$ :\n$$P_B(A) = \\frac{P(A)P_A(B)}{P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)}.$$\nElle « retourne » le conditionnement. Les deux formules sont démontrées dans le théorème clé.\n:::\n\n:::exemple Un test de dépistage\nUne maladie touche $1\\,\\%$ d'une population. Un test est positif chez $99\\,\\%$ des malades et chez $2\\,\\%$ des personnes saines.\n\n• Probabilités totales : $P(T) = 0{,}01 \\times 0{,}99 + 0{,}99 \\times 0{,}02 = 0{,}0297$.\n• Bayes : $P_T(M) = \\frac{0{,}0099}{0{,}0297} = \\frac{1}{3}$.\n\nDeux tiers des tests positifs sont des **faux positifs**.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 250\" width=\"420\" height=\"250\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Arbre pondéré d'un test de dépistage. Premier niveau : malade avec probabilité 0,01, non malade avec probabilité 0,99. Second niveau : test positif avec probabilité 0,99 pour un malade et 0,02 pour une personne saine. Les deux chemins menant à un test positif ont pour probabilités 0,0099 et 0,0198.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><line x1=\"20\" y1=\"125\" x2=\"118\" y2=\"65\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\"/><text x=\"69\" y=\"87\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\" text-anchor=\"middle\">0,01</text><line x1=\"20\" y1=\"125\" x2=\"118\" y2=\"190\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\"/><text x=\"69\" y=\"175.5\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\" text-anchor=\"middle\">0,99</text><line x1=\"150\" y1=\"60\" x2=\"245\" y2=\"30\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\"/><text x=\"197.5\" y=\"37\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\" text-anchor=\"middle\">0,99</text><line x1=\"150\" y1=\"65\" x2=\"245\" y2=\"92\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"2\"/><text x=\"197.5\" y=\"96.5\" fill=\"var(--text-muted, #64748b)\" font-size=\"13\" text-anchor=\"middle\">0,01</text><line x1=\"150\" y1=\"185\" x2=\"245\" y2=\"155\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"2.5\"/><text x=\"197.5\" y=\"162\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\" text-anchor=\"middle\">0,02</text><line x1=\"150\" y1=\"190\" x2=\"245\" y2=\"218\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"2\"/><text x=\"197.5\" y=\"222\" fill=\"var(--text-muted, #64748b)\" font-size=\"13\" text-anchor=\"middle\">0,98</text><text x=\"134\" y=\"68\" fill=\"var(--text-main, #0f172a)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">M</text><text x=\"134\" y=\"194\" fill=\"var(--text-main, #0f172a)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">M̄</text><text x=\"260\" y=\"35\" fill=\"var(--text-main, #0f172a)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">T</text><text x=\"260\" y=\"98\" fill=\"var(--text-muted, #64748b)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">T̄</text><text x=\"260\" y=\"160\" fill=\"var(--text-main, #0f172a)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">T</text><text x=\"260\" y=\"224\" fill=\"var(--text-muted, #64748b)\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">T̄</text><text x=\"285\" y=\"27\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\">0,01 × 0,99</text><text x=\"285\" y=\"44\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\" font-weight=\"700\">= 0,0099</text><text x=\"285\" y=\"152\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\">0,99 × 0,02</text><text x=\"285\" y=\"169\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"13\" font-weight=\"700\">= 0,0198</text></svg>\n\n:::remarque Le même calcul avec des effectifs\nSur $10\\,000$ personnes, $100$ sont malades et $99$ d'entre elles ont un test positif. Parmi les $9\\,900$ autres, $198$ ont un test positif. Il y a donc $297$ tests positifs, dont $99$ malades : un sur trois. Cette présentation aide beaucoup les élèves.\n:::\n\n:::contre-exemple Des événements qui ne forment pas une partition\n« Être fumeur » et « avoir plus de 50 ans » ne sont pas incompatibles, et leur réunion n'est pas toute la population. On ne peut pas leur appliquer la formule des probabilités totales.\n:::\n\n:::question Le même test devient-il plus utile dans une population où la maladie touche 20 % des personnes ?\nOui. $P(T) = 0{,}2 \\times 0{,}99 + 0{,}8 \\times 0{,}02 = 0{,}214$ et $P_T(M) = \\frac{0{,}198}{0{,}214} \\approx 0{,}93$. Le test n'a pas changé, c'est la prévalence qui a changé.\n:::"
        },
        {
          "part": "III. Indépendance et répétition d'épreuves",
          "content": ":::definition\n$A$ et $B$ sont **indépendants** si $P(A \\cap B) = P(A)P(B)$. Lorsque $P(A) \\neq 0$, cela équivaut à $P_A(B) = P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$.\n:::\n\n:::exemple\nOn lance un dé équilibré. $A$ : « le résultat est pair », $B$ : « le résultat est au plus 2 ». $A \\cap B$ contient seulement $2$, donc $P(A \\cap B) = \\frac{1}{6} = \\frac{1}{2} \\times \\frac{1}{3}$ : ils sont indépendants.\n:::\n\n:::contre-exemple Incompatibles ne veut pas dire indépendants\nDeux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants : $P(A \\cap B) = 0 \\neq P(A)P(B)$.\n:::\n\n:::propriete Passage au contraire\nSi $A$ et $B$ sont indépendants, alors $\\bar{A}$ et $B$ le sont, ainsi que $A$ et $\\bar{B}$, et $\\bar{A}$ et $\\bar{B}$.\n:::\n\n:::demonstration\n1. $B$ est la réunion disjointe de $A \\cap B$ et $\\bar{A} \\cap B$. Donc $P(\\bar{A} \\cap B) = P(B) - P(A)P(B) = (1 - P(A))P(B) = P(\\bar{A})P(B)$.\n2. En échangeant les rôles de $A$ et $B$, on obtient le résultat pour $A$ et $\\bar{B}$.\n3. En appliquant le point 2 au couple $\\bar{A}$, $B$, on l'obtient pour $\\bar{A}$ et $\\bar{B}$.\n:::\n\n:::remarque Hypothèse ou propriété ?\nL'indépendance dépend de la probabilité choisie, et pas seulement des événements. C'est soit une **hypothèse** de modélisation (deux lancers sans influence l'un sur l'autre), soit une **propriété** que l'on vérifie par le calcul.\n:::\n\n:::propriete Répéter des épreuves indépendantes\n• Pour deux épreuves indépendantes, la probabilité d'un couple d'issues est le produit des probabilités. Sur l'arbre, les pondérations du second niveau ne dépendent pas de la première issue. Un tableau à double entrée convient aussi.\n• En première, on se limite à 4 épreuves de Bernoulli identiques et indépendantes, avec un arbre. En terminale, $n$ épreuves conduisent à la loi binomiale.\n• Probabilité d'**au moins un succès** en $n$ épreuves : $1 - (1 - p)^n$.\n:::\n\n:::exemple Au moins un 6 en quatre lancers\n$1 - \\left(\\frac{5}{6}\\right)^4 = \\frac{671}{1\\,296} \\approx 0{,}52$. Additionner donnerait $\\frac{4}{6}$, ce qui est faux ; avec sept lancers, on dépasserait même $1$.\n:::\n\n:::question Trois événements deux à deux indépendants sont-ils mutuellement indépendants ?\nPas forcément. On lance deux pièces équilibrées. $A$ : « pile au premier », $B$ : « pile au second », $C$ : « les résultats sont identiques ». Deux à deux, ils sont indépendants. Mais $P(A \\cap B \\cap C) = \\frac{1}{4}$ alors que $P(A)P(B)P(C) = \\frac{1}{8}$.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Formule des probabilités totales et formule de Bayes",
        "statement": "Soit $A_1, \\dots, A_n$ une partition de $\\Omega$ formée d'événements de probabilités non nulles, et $B$ un événement. Alors\n$$P(B) = \\sum_{k=1}^{n}P(A_k)P_{A_k}(B).$$\nSi de plus $P(B) \\neq 0$, alors pour tout $j \\in \\{1, \\dots, n\\}$ :\n$$P_B(A_j) = \\frac{P(A_j)P_{A_j}(B)}{\\sum_{k=1}^{n}P(A_k)P_{A_k}(B)}.$$",
        "proof": "1. **Décomposition de $B$.** Comme $A_1 \\cup \\dots \\cup A_n = \\Omega$, on a $B = B \\cap \\Omega = (B \\cap A_1) \\cup \\dots \\cup (B \\cap A_n)$, par distributivité de l'intersection sur la réunion.\n\n2. **Incompatibilité.** Pour $k \\neq l$, $(B \\cap A_k) \\cap (B \\cap A_l) \\subset A_k \\cap A_l = \\varnothing$ : les événements $B \\cap A_k$ sont deux à deux incompatibles.\n\n3. **Additivité.** La probabilité d'une réunion d'événements deux à deux incompatibles est la somme des probabilités. Donc $P(B) = \\sum_{k=1}^{n}P(B \\cap A_k)$.\n\n4. **Probabilités composées.** Comme $P(A_k) \\neq 0$, la définition donne $P(B \\cap A_k) = P(A_k)P_{A_k}(B)$. D'où la formule des probabilités totales.\n\n5. **Formule de Bayes.** Si $P(B) \\neq 0$, $P_B(A_j) = \\frac{P(A_j \\cap B)}{P(B)}$. Le numérateur vaut $P(A_j)P_{A_j}(B)$ (point 4) et le dénominateur est donné par la formule des probabilités totales.\n\n6. **Lecture sur l'arbre.** Le point 4 est la règle du produit le long d'un chemin, le point 3 la règle de la somme des chemins menant à $B$. La preuve justifie les règles de l'arbre pondéré, qu'il ne faut pas présenter comme des axiomes."
      },
      "developments": [
        "**Exercice de seconde (tableau croisé).** Un lycée compte $800$ élèves, dont $450$ en seconde. Il y a $480$ demi-pensionnaires, dont $300$ en seconde. On choisit un élève au hasard. Calculer la probabilité qu'il soit demi-pensionnaire sachant qu'il est en seconde, puis qu'il soit en seconde sachant qu'il est demi-pensionnaire.\n\n:::demonstration Corrigé\n1. $P_S(D) = \\frac{300}{450} = \\frac{2}{3}$ : on se limite aux élèves de seconde.\n2. $P_D(S) = \\frac{300}{480} = \\frac{5}{8}$ : on se limite aux demi-pensionnaires.\n3. Les deux nombres diffèrent, car on ne divise pas par le même effectif.\n:::",
        "**Exercice de première (arbre et probabilités totales).** Un atelier produit $60\\,\\%$ de ses pièces sur la machine $M_1$ et $40\\,\\%$ sur $M_2$. Les taux de pièces défectueuses sont $3\\,\\%$ et $5\\,\\%$. Quelle est la probabilité qu'une pièce soit défectueuse ? Sachant qu'elle est défectueuse, quelle est la probabilité qu'elle vienne de $M_2$ ?\n\n:::demonstration Corrigé\n1. $M_1$ et $M_2$ forment une partition : $P(D) = 0{,}6 \\times 0{,}03 + 0{,}4 \\times 0{,}05 = 0{,}018 + 0{,}02 = 0{,}038$.\n2. $P_D(M_2) = \\frac{0{,}02}{0{,}038} = \\frac{10}{19} \\approx 0{,}53$.\n3. $M_2$ produit moins de pièces, mais plus de la moitié des pièces défectueuses.\n:::",
        "**Exercice de première (indépendance).** On tire une carte au hasard dans un jeu de 32 cartes. Les événements $A$ : « la carte est un cœur » et $B$ : « la carte est un as » sont-ils indépendants ? Même question après avoir ajouté un joker au jeu.\n\n:::demonstration Corrigé\n1. Avec 32 cartes, $P(A \\cap B) = \\frac{1}{32}$ et $P(A)P(B) = \\frac{8}{32} \\times \\frac{4}{32} = \\frac{1}{32}$ : ils sont indépendants.\n2. Avec 33 cartes, $P(A \\cap B) = \\frac{1}{33} = \\frac{33}{1\\,089}$, alors que $P(A)P(B) = \\frac{8}{33} \\times \\frac{4}{33} = \\frac{32}{1\\,089}$ : ils ne le sont plus.\n3. L'indépendance dépend de la probabilité, et pas seulement de la description des événements.\n:::",
        "**Exercice de terminale (au moins un succès).** Un archer atteint sa cible avec probabilité $0{,}3$ à chaque tir, les tirs étant indépendants. Combien de tirs faut-il au minimum pour que la probabilité d'atteindre au moins une fois la cible dépasse $0{,}99$ ?\n\n:::demonstration Corrigé\n1. L'événement contraire est « aucune réussite », de probabilité $0{,}7^n$. On cherche $1 - 0{,}7^n \\ge 0{,}99$, soit $0{,}7^n \\le 0{,}01$.\n2. On prend le logarithme : $n\\ln 0{,}7 \\le \\ln 0{,}01$. Comme $\\ln 0{,}7 < 0$, diviser renverse l'inégalité : $n \\ge \\frac{\\ln 0{,}01}{\\ln 0{,}7} \\approx 12{,}9$.\n3. Il faut au moins $13$ tirs.\n:::",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** (Terminale.) Chaque jour, un serveur est en panne avec la probabilité $0{,}4$ s'il l'était la veille, et $0{,}1$ sinon. On note $p_n$ la probabilité qu'il soit en panne le jour $n$, avec $p_0 = 0$.\n1. Montrer que $p_{n+1} = 0{,}3p_n + 0{,}1$.\n2. Exprimer $p_n$ en fonction de $n$ et donner sa limite.\n\n:::demonstration Résolution\n1. Soit $E_n$ l'événement « le serveur est en panne le jour $n$ ». Si $0 < p_n < 1$, $E_n$ et $\\overline{E_n}$ forment une partition, et la formule des probabilités totales donne $p_{n+1} = 0{,}4p_n + 0{,}1(1 - p_n) = 0{,}3p_n + 0{,}1$. Pour $n = 0$, $p_0 = 0$ et $p_1 = 0{,}1$ : la relation reste vraie.\n2. Le point fixe vérifie $\\ell = 0{,}3\\ell + 0{,}1$, donc $\\ell = \\frac{1}{7}$. La suite $(p_n - \\ell)$ est géométrique de raison $0{,}3$ et de premier terme $-\\frac{1}{7}$. Donc $p_n = \\frac{1}{7}\\left(1 - 0{,}3^n\\right)$, qui tend vers $\\frac{1}{7}$.\n:::\n\n**Notion en jeu.** Formule des probabilités totales, appliquée à la partition formée par un événement et son contraire.\n\n**Notions connexes.** Suites arithmético-géométriques, chaînes de Markov à deux états, matrices de transition et loi stationnaire (mathématiques expertes).\n\n**Questions probables du jury :**\n\n:::question Énoncez la formule utilisée et justifiez-la en une phrase.\n$P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$ : $B$ est la réunion disjointe de $A \\cap B$ et $\\bar{A} \\cap B$, et chaque morceau se calcule par la formule des probabilités composées.\n:::\n\n:::question Pourquoi la limite ne dépend-elle pas de $p_0$ ?\nPour un $p_0$ quelconque, $p_n = \\frac{1}{7} + 0{,}3^n\\left(p_0 - \\frac{1}{7}\\right)$. L'effet de l'état initial est multiplié par $0{,}3$ chaque jour : il disparaît.\n:::\n\n:::question Comment interprétez-vous $\\frac{1}{7}$ ?\nÀ long terme, le serveur est en panne un jour sur sept en moyenne. Et si $p_0 = \\frac{1}{7}$, la probabilité reste constante : c'est la loi stationnaire.\n:::\n\n:::question Un élève écrit $p_{n+1} = 0{,}4 + 0{,}1$. Que lui répondez-vous ?\nIl a additionné les probabilités de deux branches du second niveau sans les pondérer. Je lui fais construire l'arbre et calculer la probabilité de chaque chemin. Un contrôle simple : sa réponse ne dépend pas de $p_n$, donc pas de la veille.\n:::",
        "**Prolongements.**\n• Indépendance mutuelle de $n$ événements (contre-exemple en partie III).\n• Chaînes de Markov à deux états et suites arithmético-géométriques.\n• Paradoxe de Simpson ; problème de Monty Hall.\n• Conditionnement d'une variable aléatoire et loi géométrique « sans mémoire » (complément 04)."
      ],
      "juryTips": [
        "Erreur fréquente d'élève : confondre $P_A(B)$ et $P(A \\cap B)$, en particulier lire sur une branche de second niveau la probabilité de l'intersection. La phrase « parmi les ... » ou « sachant que ... » doit signaler le conditionnement.",
        "Erreur fréquente d'élève : confondre incompatibles et indépendants. Deux événements incompatibles de probabilités non nulles sont au contraire très dépendants : la réalisation de l'un empêche celle de l'autre.",
        "Erreur fréquente d'élève : inverser le conditionnement, et croire qu'un test fiable à $99\\,\\%$ donne un diagnostic sûr à $99\\,\\%$. Le dépistage d'une maladie rare est un bon support pour discuter du rôle de la prévalence.",
        "Erreur fréquente d'élève : additionner les probabilités pour « au moins un succès » ($n \\times p$, qui peut dépasser $1$) au lieu de passer à l'événement contraire « aucun succès ».",
        "Le jury attend que vous distinguiez l'indépendance comme hypothèse de modélisation et comme propriété démontrée par le calcul. Il apprécie qu'on justifie les règles des arbres pondérés plutôt qu'on les présente comme des recettes.",
        "Question fréquente : $P_A$ est-elle une probabilité ? Sachez le démontrer, puis en déduire $P_A(\\bar{B}) = 1 - P_A(B)$, qui justifie la somme des branches issues d'un nœud."
      ],
      "recap": [
        "$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$, et $P_A$ est une probabilité.",
        "$P_A(B)$ et $P_B(A)$ sont en général différents.",
        "Arbre : on multiplie le long d'un chemin, on additionne les chemins.",
        "Probabilités totales : $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$. Il faut une partition.",
        "Bayes : $P_B(A) = \\frac{P(A)P_A(B)}{P(B)}$.",
        "Indépendants : $P(A \\cap B) = P(A)P(B)$. À ne pas confondre avec incompatibles : $P(A \\cap B) = 0$.",
        "Au moins un succès en $n$ épreuves indépendantes : $1 - (1 - p)^n$."
      ]
    },
    {
      "id": "capes-14",
      "num": "Leçon 14",
      "title": "Statistique descriptive à une et deux variables : indicateurs de position, de dispersion et ajustement affine",
      "domain": "Statistiques & Probabilités",
      "level": "CAPES — leçon (collège, seconde, première, terminale)",
      "intro": "Une série de cent valeurs ne se lit pas : il faut la résumer. Deux questions guident le choix des résumés. Autour de quoi les valeurs se placent-elles ? Sont-elles resserrées ou dispersées ?\n\n**Le fil conducteur de la leçon :** chaque indicateur répond à une question précise et peut tromper si on l'emploie seul. On commence par une variable (parties I et II). On cherche ensuite un lien entre deux variables, sans confondre lien et cause (partie III).",
      "prerequis": [
        {
          "id": "2S1",
          "pour": "statistique descriptive en seconde"
        },
        {
          "id": "1TC2",
          "pour": "information chiffrée et tableaux croisés en première"
        },
        {
          "id": "TC2",
          "pour": "statistique à deux variables en mathématiques complémentaires"
        },
        {
          "id": "capes-04",
          "pour": "espérance, variance et covariance d'une variable aléatoire"
        },
        {
          "id": "capes-05",
          "pour": "droite des moindres carrés vue comme une projection"
        }
      ],
      "prerequisites": [
        "Niveaux concernés (textes en vigueur en 2026-2027 : 4e et 3e selon le programme de 2020 ; seconde et première selon les arrêtés du 26 février 2026, BO n° 14 du 2 avril 2026 ; terminale selon le programme de 2019).\n• **Collège** : effectifs et fréquences, moyenne, médiane, étendue, histogrammes.\n• **Seconde** : moyenne pondérée et sa linéarité, écart type, effet de l'ajout ou de la suppression d'une valeur, classes de même amplitude (histogramme, polygone des fréquences cumulées, classe médiane), comparaison de deux séries, tableau croisé et fréquences conditionnelles et marginales, avec l'outil numérique.\n• **Première** : la spécialité ne comporte pas de statistique à deux variables. Nuage de points, point moyen et ajustement affine figurent dans les mathématiques intégrées à l'enseignement scientifique et dans le tronc commun technologique, sans connaissance théorique sur les ajustements.\n• **Terminale** : droite des moindres carrés, coefficient de corrélation et changement de variable en mathématiques complémentaires ; nuage, ajustement affine et changement de variable dans le tronc commun technologique.",
        "Évolution annoncée : à la rentrée 2027, en voie technologique, le nuage et l'ajustement affine passent en première, et seul le changement de variable reste en terminale.",
        "Plan de leçon possible : les trois parties ci-dessous. Le développement peut être le théorème clé, la détermination de la droite des moindres carrés, ou l'effet d'une transformation affine sur les indicateurs.",
        "Prérequis des élèves : fréquences et pourcentages, fonctions affines et polynômes du second degré (pour la minimisation), symbole $\\sum$, utilisation d'un tableur ou d'une calculatrice.",
        "Recul attendu du candidat : lien avec les variables aléatoires (espérance, variance, inégalité de Bienaymé-Tchebychev), robustesse de la médiane, variance comme carré d'une distance, droite de régression comme projection orthogonale, corrélation et inégalité de Cauchy-Schwarz, corrélation et causalité."
      ],
      "plan": [
        {
          "part": "I. Séries à une variable : indicateurs de position",
          "content": "Une série est donnée par des valeurs $x_1, \\dots, x_p$ et des effectifs $n_1, \\dots, n_p$, d'effectif total $N = \\sum n_i$, ou par les fréquences $f_i = \\frac{n_i}{N}$.\n\n:::definition Moyenne\n$$\\bar{x} = \\frac{1}{N}\\sum_{i=1}^{p}n_ix_i = \\sum_{i=1}^{p}f_ix_i.$$\n:::\n\n:::propriete\n• **Linéarité** : si $y_i = ax_i + b$, alors $\\bar{y} = a\\bar{x} + b$.\n• **Réunion** de deux séries d'effectifs $N_1$ et $N_2$ : la moyenne est $\\frac{N_1\\bar{x}_1 + N_2\\bar{x}_2}{N_1 + N_2}$, et non la moyenne des deux moyennes.\n:::\n\n:::demonstration de la linéarité\n$\\bar{y} = \\sum f_i(ax_i + b) = a\\sum f_ix_i + b\\sum f_i = a\\bar{x} + b$, car $\\sum f_i = 1$.\n:::\n\n:::definition Médiane\nC'est une valeur $Me$ telle qu'au moins la moitié des valeurs soient inférieures ou égales à $Me$, et au moins la moitié supérieures ou égales. Pour une série **ordonnée** de $N$ valeurs :\n• si $N$ est impair, c'est la valeur de rang $\\frac{N + 1}{2}$ ;\n• si $N$ est pair, on prend par convention la demi-somme des valeurs de rangs $\\frac{N}{2}$ et $\\frac{N}{2} + 1$.\n:::\n\n:::exemple Moyenne et médiane peuvent s'écarter\nSérie $2, 3, 3, 5, 7, 22$. La moyenne est $\\bar{x} = \\frac{42}{6} = 7$. La médiane est $Me = \\frac{3 + 5}{2} = 4$. Une seule valeur extrême, $22$, place la moyenne au-dessus de quatre des six valeurs.\n:::\n\nLa médiane est dite **robuste** : elle change peu, ou pas du tout, quand on modifie une valeur extrême.\n\n:::contre-exemple On ne peut pas déduire la médiane d'une réunion\nLes séries $1, 2, 3$ et $2, 2, 2$ ont la même médiane $2$. Réunies à $10, 11$, elles donnent $1, 2, 3, 10, 11$ (médiane $3$) et $2, 2, 2, 10, 11$ (médiane $2$).\n:::\n\n:::question Le salaire médian est inférieur au salaire moyen. Que peut-on en penser ?\nLa distribution est étirée vers les hauts salaires : quelques salaires très élevés tirent la moyenne vers le haut, pas la médiane. Plus de la moitié des salariés gagnent alors moins que la moyenne.\n:::"
        },
        {
          "part": "II. Indicateurs de dispersion",
          "content": ":::definition Étendue et quartiles\n• **Étendue** : plus grande valeur moins plus petite valeur.\n• **$Q_1$** : plus petite valeur de la série telle qu'au moins $25\\,\\%$ des valeurs lui soient inférieures ou égales. **$Q_3$** : de même avec $75\\,\\%$.\n• **Écart interquartile** : $Q_3 - Q_1$. L'intervalle $[Q_1 ; Q_3]$ contient au moins la moitié des valeurs.\n:::\n\n:::exemple Une série de 11 valeurs\n$3, 5, 6, 6, 8, 9, 10, 12, 12, 15, 30$. La médiane est la 6e valeur, $9$. Comme $\\frac{11}{4} = 2{,}75$, $Q_1$ est la 3e valeur, $6$. Comme $\\frac{33}{4} = 8{,}25$, $Q_3$ est la 9e valeur, $12$. L'écart interquartile vaut $6$, l'étendue $27$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 130\" width=\"420\" height=\"130\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Diagramme en boîte de la série étudiée : minimum 3, premier quartile 6, médiane 9, troisième quartile 12, maximum 30. La boîte va de 6 à 12, la moustache de droite est très longue.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap14a-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"12\" y1=\"100\" x2=\"408\" y2=\"100\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap14a-m)\"/><line x1=\"12\" y1=\"96\" x2=\"12\" y2=\"104\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\"/><text x=\"12\" y=\"119\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">0</text><line x1=\"73.9\" y1=\"96\" x2=\"73.9\" y2=\"104\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\"/><text x=\"73.9\" y=\"119\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">5</text><line x1=\"135.8\" y1=\"96\" x2=\"135.8\" y2=\"104\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\"/><text x=\"135.8\" y=\"119\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">10</text><line x1=\"197.6\" y1=\"96\" x2=\"197.6\" y2=\"104\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\"/><text x=\"197.6\" y=\"119\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">15</text><line x1=\"259.5\" y1=\"96\" x2=\"259.5\" y2=\"104\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\"/><text x=\"259.5\" y=\"119\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">20</text><line x1=\"321.4\" y1=\"96\" x2=\"321.4\" y2=\"104\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\"/><text x=\"321.4\" y=\"119\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">25</text><line x1=\"383.3\" y1=\"96\" x2=\"383.3\" y2=\"104\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\"/><text x=\"383.3\" y=\"119\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">30</text><line x1=\"49.1\" y1=\"55\" x2=\"86.3\" y2=\"55\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"2\"/><line x1=\"160.5\" y1=\"55\" x2=\"383.3\" y2=\"55\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"2\"/><line x1=\"49.1\" y1=\"44\" x2=\"49.1\" y2=\"66\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"2\"/><line x1=\"383.3\" y1=\"44\" x2=\"383.3\" y2=\"66\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"2\"/><rect x=\"86.3\" y=\"36\" width=\"74.3\" height=\"38\" fill=\"var(--fig-bleu, #2563eb)\" fill-opacity=\"0.15\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2\"/><line x1=\"123.4\" y1=\"36\" x2=\"123.4\" y2=\"74\" stroke=\"var(--fig-rouge, #dc2626)\" stroke-width=\"3\"/><text x=\"86.3\" y=\"27\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Q₁</text><text x=\"123.4\" y=\"27\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Me</text><text x=\"160.5\" y=\"27\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Q₃</text><text x=\"49.1\" y=\"35\" fill=\"var(--text-main, #0f172a)\" font-size=\"12\" text-anchor=\"middle\">min</text><text x=\"383.3\" y=\"35\" fill=\"var(--text-main, #0f172a)\" font-size=\"12\" text-anchor=\"middle\">max</text></svg>\n\n:::definition Variance et écart type\n$V = \\frac{1}{N}\\sum_{i=1}^{p}n_i(x_i - \\bar{x})^2$ et $\\sigma = \\sqrt{V}$. L'écart type s'exprime dans l'**unité des données**, la variance dans le carré de cette unité.\n:::\n\n:::propriete Formule de König-Huygens\n$V = \\frac{1}{N}\\sum n_ix_i^2 - \\bar{x}^2$ : « moyenne des carrés moins carré de la moyenne ». Preuve dans le théorème clé.\n:::\n\n:::exemple\nSérie $4, 8, 9, 11$ : moyenne $8$, variance $\\frac{16 + 0 + 1 + 9}{4} = 6{,}5$, écart type $\\sqrt{6{,}5} \\approx 2{,}55$. Avec l'autre formule : $\\frac{16 + 64 + 81 + 121}{4} - 64 = 70{,}5 - 64 = 6{,}5$.\n:::\n\n:::propriete Transformation affine\nSi $y_i = ax_i + b$, alors $V_y = a^2V_x$ et $\\sigma_y = |a|\\sigma_x$. Ajouter une constante ne change pas la dispersion.\n:::\n\n:::propriete La moyenne comme meilleur résumé\nLa fonction $a \\mapsto \\frac{1}{N}\\sum n_i(x_i - a)^2$ est minimale en $a = \\bar{x}$, et son minimum est $V$.\n:::\n\n:::contre-exemple Même moyenne, même étendue, écarts types différents\n$0, 5, 5, 5, 10$ et $0, 0, 5, 10, 10$ ont pour moyenne $5$ et pour étendue $10$. Leurs écarts types sont $\\sqrt{10}$ et $\\sqrt{20}$.\n:::\n\n:::methode Comparer deux séries\n1. Choisir un couple cohérent : moyenne et écart type, **ou** médiane et écart interquartile.\n2. Comparer les positions, puis les dispersions.\n3. S'il y a des valeurs extrêmes, préférer le couple médiane et écart interquartile.\n4. Conclure par une phrase, avec le contexte et l'unité.\n:::\n\n:::question Une série a un écart type nul. Que peut-on dire ?\nToutes ses valeurs sont égales. La variance est une somme de carrés, donc de nombres positifs : elle est nulle si et seulement si chaque écart $x_i - \\bar{x}$ est nul.\n:::"
        },
        {
          "part": "III. Séries à deux variables et ajustement affine",
          "content": ":::definition Nuage, point moyen, covariance\nUne série à deux variables est une liste de couples $(x_i ; y_i)$, $1 \\le i \\le n$, représentée par un nuage de points. Le **point moyen** est $G(\\bar{x} ; \\bar{y})$. La **covariance** est\n$$\\mathrm{cov}(x, y) = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y}) = \\frac{1}{n}\\sum_{i=1}^{n}x_iy_i - \\bar{x}\\,\\bar{y}.$$\n:::\n\n:::theoreme Droite des moindres carrés\nSi $V_x \\neq 0$, la somme $S(a, b) = \\sum_{i=1}^{n}(y_i - ax_i - b)^2$ des carrés des écarts verticaux est minimale pour\n$$a = \\frac{\\mathrm{cov}(x, y)}{V_x} \\quad \\text{et} \\quad b = \\bar{y} - a\\bar{x}.$$\nLa droite d'équation $y = ax + b$ passe par le point moyen.\n:::\n\n:::demonstration\n1. À $a$ fixé, $b \\mapsto S(a, b)$ est la somme des carrés des écarts entre $b$ et les nombres $y_i - ax_i$. D'après le théorème clé, elle est minimale quand $b$ est leur moyenne : $b = \\bar{y} - a\\bar{x}$.\n2. On remplace : $\\frac{1}{n}S = \\frac{1}{n}\\sum\\left((y_i - \\bar{y}) - a(x_i - \\bar{x})\\right)^2 = V_y - 2a\\,\\mathrm{cov}(x, y) + a^2V_x$.\n3. Ce trinôme en $a$, de coefficient dominant $V_x > 0$, est minimal en $a = \\frac{\\mathrm{cov}(x, y)}{V_x}$.\n:::\n\n:::exemple\nPoints $(1 ; 2)$, $(2 ; 3)$, $(3 ; 5)$, $(4 ; 6)$. On trouve $G(2{,}5 ; 4)$, $\\mathrm{cov}(x, y) = \\frac{2 + 6 + 15 + 24}{4} - 2{,}5 \\times 4 = 1{,}75$ et $V_x = \\frac{30}{4} - 6{,}25 = 1{,}25$. Donc $a = 1{,}4$, $b = 4 - 1{,}4 \\times 2{,}5 = 0{,}5$ : $y = 1{,}4x + 0{,}5$.\n:::\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 270\" width=\"420\" height=\"270\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Nuage des quatre points (1 ; 2), (2 ; 3), (3 ; 5) et (4 ; 6), point moyen G (2,5 ; 4) et droite des moindres carrés d'équation y = 1,4x + 0,5. Les écarts verticaux entre les points et la droite sont tracés.\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><defs><marker id=\"cap14b-m\" markerWidth=\"12\" markerHeight=\"10\" refX=\"11\" refY=\"5\" orient=\"auto\" markerUnits=\"userSpaceOnUse\"><path d=\"M0,0 L12,5 L0,10 z\" fill=\"var(--text-muted, #64748b)\"/></marker></defs><line x1=\"14\" y1=\"243\" x2=\"408\" y2=\"243\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap14b-m)\"/><line x1=\"42.1\" y1=\"262\" x2=\"42.1\" y2=\"8\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" marker-end=\"url(#cap14b-m)\"/><line x1=\"42.1\" y1=\"227.1\" x2=\"379.9\" y2=\"13.7\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"2.5\"/><line x1=\"112.5\" y1=\"179.5\" x2=\"112.5\" y2=\"182.6\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"2.5\"/><circle cx=\"112.5\" cy=\"179.5\" r=\"4.5\" fill=\"var(--fig-rouge, #dc2626)\"/><line x1=\"182.9\" y1=\"147.7\" x2=\"182.9\" y2=\"138.2\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"2.5\"/><circle cx=\"182.9\" cy=\"147.7\" r=\"4.5\" fill=\"var(--fig-rouge, #dc2626)\"/><line x1=\"253.2\" y1=\"84.2\" x2=\"253.2\" y2=\"93.7\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"2.5\"/><circle cx=\"253.2\" cy=\"84.2\" r=\"4.5\" fill=\"var(--fig-rouge, #dc2626)\"/><line x1=\"323.6\" y1=\"52.5\" x2=\"323.6\" y2=\"49.3\" stroke=\"var(--fig-orange, #b45309)\" stroke-width=\"2.5\"/><circle cx=\"323.6\" cy=\"52.5\" r=\"4.5\" fill=\"var(--fig-rouge, #dc2626)\"/><circle cx=\"218\" cy=\"116\" r=\"5\" fill=\"var(--fig-vert, #047857)\"/><text x=\"209.6\" y=\"104.8\" fill=\"var(--fig-vert, #047857)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\">G</text><text x=\"291.9\" y=\"28.6\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\">y = 1,4x + 0,5</text><text x=\"196.9\" y=\"155.6\" fill=\"var(--fig-orange, #b45309)\" font-size=\"13\">écart vertical</text><text x=\"112.5\" y=\"257.2\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">1</text><text x=\"182.9\" y=\"257.2\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">2</text><text x=\"253.2\" y=\"257.2\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">3</text><text x=\"323.6\" y=\"257.2\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"middle\">4</text><text x=\"35.1\" y=\"183.3\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"end\">2</text><text x=\"35.1\" y=\"119.8\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"end\">4</text><text x=\"35.1\" y=\"56.3\" fill=\"var(--text-muted, #64748b)\" font-size=\"12\" text-anchor=\"end\">6</text></svg>\n\n:::propriete Coefficient de corrélation linéaire\n$r = \\dfrac{\\mathrm{cov}(x, y)}{\\sigma_x\\sigma_y}$ vérifie $-1 \\le r \\le 1$ (inégalité de Cauchy-Schwarz). On a $|r| = 1$ si et seulement si les points sont alignés.\n:::\n\nL'ajustement permet d'**interpoler** (entre les données) ou d'**extrapoler** (au-delà), cette dernière opération demandant de la prudence.\n\n:::methode Changement de variable\nSi le nuage a une allure exponentielle, on pose $z = \\ln y$. On ajuste $z$ en fonction de $x$ par une droite $z = ax + b$, puis on revient à $y = e^{ax + b}$.\n:::\n\n:::attention Corrélation n'est pas causalité\nDeux grandeurs qui augmentent toutes les deux avec le temps sont corrélées, sans que l'une soit la cause de l'autre. Une forte corrélation invite à chercher une explication, elle n'en donne pas.\n:::\n\n:::question Si $r = 0$, les variables sont-elles sans lien ?\nNon : il n'y a pas de lien **affine**. Avec les points $(-1 ; 1)$, $(0 ; 0)$ et $(1 ; 1)$, la covariance est nulle, donc $r = 0$. Pourtant $y = x^2$ exactement.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "La moyenne minimise l'écart quadratique ; formule de König-Huygens",
        "statement": "Soit $x_1, \\dots, x_n$ une série de moyenne $\\bar{x}$ et de variance $V = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2$. Pour tout réel $a$, on pose $f(a) = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - a)^2$. Alors, pour tout réel $a$ :\n$$f(a) = V + (a - \\bar{x})^2.$$\n• $f$ atteint son minimum en $a = \\bar{x}$, et uniquement en ce point. Ce minimum vaut $V$.\n• $V = \\frac{1}{n}\\sum_{i=1}^{n}x_i^2 - \\bar{x}^2$ (formule de König-Huygens).",
        "proof": "1. **Somme des écarts à la moyenne.** $\\sum_{i=1}^{n}(x_i - \\bar{x}) = \\sum_{i=1}^{n}x_i - n\\bar{x} = n\\bar{x} - n\\bar{x} = 0$.\n\n2. **Décomposition.** Pour tout $i$, $x_i - a = (x_i - \\bar{x}) + (\\bar{x} - a)$. Donc\n$$(x_i - a)^2 = (x_i - \\bar{x})^2 + 2(\\bar{x} - a)(x_i - \\bar{x}) + (\\bar{x} - a)^2.$$\n\n3. **Sommation.** On somme et on divise par $n$ :\n$$f(a) = V + \\frac{2(\\bar{x} - a)}{n}\\sum_{i=1}^{n}(x_i - \\bar{x}) + (\\bar{x} - a)^2 = V + (a - \\bar{x})^2,$$\nd'après le point 1.\n\n4. **Minimum.** Comme $(a - \\bar{x})^2 \\ge 0$, avec égalité si et seulement si $a = \\bar{x}$, on a $f(a) \\ge V = f(\\bar{x})$ pour tout $a$, avec égalité seulement en $\\bar{x}$.\n\n5. **Formule de König-Huygens.** Pour $a = 0$, le point 3 donne $\\frac{1}{n}\\sum_{i=1}^{n}x_i^2 = V + \\bar{x}^2$.\n\n6. **Autre lecture, accessible en première.** $f(a) = a^2 - 2\\bar{x}a + \\frac{1}{n}\\sum x_i^2$ est un trinôme du second degré de coefficient dominant positif. Il est minimal en $-\\frac{-2\\bar{x}}{2} = \\bar{x}$."
      },
      "developments": [
        "**Exercice de seconde (moyenne et transformation affine).** Les notes d'un devoir, sur 20, ont pour moyenne $9{,}5$ et pour écart type $3$. Le professeur multiplie toutes les notes par $0{,}9$ puis ajoute $2$ points. Quelles sont la nouvelle moyenne et le nouvel écart type ? Aurait-il pu multiplier par $1{,}1$ et ajouter $1$ point ?\n\n:::demonstration Corrigé\n1. Par linéarité, la moyenne devient $0{,}9 \\times 9{,}5 + 2 = 10{,}55$.\n2. L'écart type est multiplié par $0{,}9$ et n'est pas modifié par l'ajout d'une constante : il vaut $2{,}7$.\n3. Cette transformation convient : une note de $20$ reste égale à $0{,}9 \\times 20 + 2 = 20$. Avec l'autre, elle deviendrait $1{,}1 \\times 20 + 1 = 23$, impossible sur 20. Plus précisément, toute note supérieure à $\\frac{19}{1{,}1} \\approx 17{,}3$ dépasserait $20$.\n:::",
        "**Exercice de seconde (moyenne d'une réunion).** Dans une classe, les 12 garçons ont une moyenne de $11$ et les 18 filles une moyenne de $13$. Quelle est la moyenne de la classe ?\n\n:::demonstration Corrigé\n$\\frac{12 \\times 11 + 18 \\times 13}{30} = \\frac{132 + 234}{30} = 12{,}2$, et non $12$. La moyenne des moyennes doit être pondérée par les effectifs. Le résultat est plus proche de $13$ : les filles sont plus nombreuses.\n:::",
        "**Exercice de seconde (médiane et quartiles).** On considère la série ordonnée $3, 5, 6, 6, 8, 9, 10, 12, 12, 15, 30$. Déterminer la médiane, les quartiles et l'écart interquartile. Que deviennent la moyenne et la médiane si l'on remplace $30$ par $16$ ?\n\n:::demonstration Corrigé\n1. Il y a 11 valeurs. $Me$ est la 6e, $9$.\n2. $\\frac{11}{4} = 2{,}75$, arrondi à 3 : $Q_1$ est la 3e valeur, $6$. $\\frac{33}{4} = 8{,}25$, arrondi à 9 : $Q_3$ est la 9e valeur, $12$. L'écart interquartile vaut $6$.\n3. La moyenne passe de $\\frac{116}{11} \\approx 10{,}5$ à $\\frac{102}{11} \\approx 9{,}3$. La médiane reste égale à $9$ : elle est robuste.\n:::",
        "**Exercice de terminale (ajustement après changement de variable).** Un capital placé évolue ainsi : année $x$ = 0, 1, 2, 3 ; valeur $y$ = 1 000, 1 100, 1 210, 1 331. On pose $z = \\ln y$. Montrer que les points $(x ; z)$ sont alignés et en déduire une expression de $y$.\n\n:::demonstration Corrigé\n1. $\\frac{y_{k+1}}{y_k} = 1{,}1$ pour chaque $k$, donc $z_{k+1} - z_k = \\ln 1{,}1$ : les points sont alignés.\n2. La droite a pour équation $z = \\ln 1\\,000 + x\\ln 1{,}1$.\n3. On revient à $y$ : $y = 1\\,000 \\times 1{,}1^x$. C'est une évolution à taux constant de $10\\,\\%$.\n:::",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** (Première et terminale.) On considère la série $2, 4, 4, 7, 13$. Pour tout réel $t$, on pose $f(t) = \\sum_{i=1}^{5}(x_i - t)^2$ et $g(t) = \\sum_{i=1}^{5}|x_i - t|$.\n1. Montrer que $f$ admet un minimum en un réel à préciser et calculer ce minimum.\n2. Comparer $g(4)$ et $g(6)$. Que constate-t-on ?\n\n:::demonstration Résolution\n1. $\\sum x_i = 30$ et $\\sum x_i^2 = 4 + 16 + 16 + 49 + 169 = 254$. Donc $f(t) = 5t^2 - 60t + 254$. Ce trinôme est minimal en $t = \\frac{60}{10} = 6$, qui est la moyenne de la série, et $f(6) = 180 - 360 + 254 = 74 = 5V$, où $V = 14{,}8$ est la variance.\n2. $g(4) = 2 + 0 + 0 + 3 + 9 = 14$ et $g(6) = 4 + 2 + 2 + 1 + 7 = 16$. La moyenne ne minimise pas $g$. C'est la médiane, $4$, qui le fait.\n:::\n\n**Notion en jeu.** Les indicateurs de position sont solutions d'un problème d'optimisation : la moyenne pour l'écart quadratique, la médiane pour l'écart absolu.\n\n**Notions connexes.** Formule de König-Huygens, droite des moindres carrés, projection orthogonale, sensibilité aux valeurs extrêmes.\n\n**Questions probables du jury :**\n\n:::question Démontrez que la médiane minimise $g$.\n$g$ est continue et affine par morceaux. Sur un intervalle sans valeur de la série, sa pente est le nombre de valeurs à gauche moins le nombre de valeurs à droite. Ici : $-5$, puis $-3$ sur $]2 ; 4[$, puis $+1$ sur $]4 ; 7[$, $+3$ et $+5$. La pente change de signe en $4$ : c'est le minimum.\n:::\n\n:::question Que change un effectif pair ?\nIl y a autant de valeurs à gauche qu'à droite entre les deux valeurs centrales : la pente y est nulle. $g$ est minimale sur **tout** l'intervalle médian. La demi-somme n'est qu'une convention pour choisir un point de cet intervalle.\n:::\n\n:::question On remplace $13$ par $30$. Que deviennent la moyenne et la médiane ?\nLa somme augmente de $17$, donc la moyenne passe de $6$ à $9{,}4$. La médiane reste $4$. Le carré donne beaucoup de poids aux grands écarts : c'est pourquoi la moyenne est sensible aux valeurs extrêmes.\n:::",
        "**Prolongements.**\n• Droite des moindres carrés comme projection orthogonale dans $\\mathbb{R}^n$ (complément 05).\n• Ajustement de $x$ en $y$ et comparaison des deux droites, qui diffèrent dès que $|r| \\neq 1$.\n• Échantillonnage, loi des grands nombres (complément 04) et intervalle de fluctuation.\n• Régression non linéaire par changement de variable ; paradoxe de Simpson sur des moyennes pondérées."
      ],
      "juryTips": [
        "Erreur fréquente d'élève : calculer la moyenne d'une série regroupée sans pondérer par les effectifs, ou calculer « la moyenne des moyennes » de deux groupes d'effectifs différents.",
        "Erreur fréquente d'élève : donner pour médiane la valeur centrale de la série non ordonnée, ou la valeur de la colonne centrale du tableau d'effectifs. Il faut ordonner les valeurs et utiliser les effectifs cumulés croissants.",
        "Erreurs fréquentes d'élève sur l'écart type : croire qu'il change quand on ajoute une constante, ou qu'il est multiplié par $a$ et non par $|a|$ ; le confondre avec la variance, dont l'unité est le carré de celle des données.",
        "Erreur fréquente d'élève : extrapoler loin du domaine des données à l'aide d'une droite d'ajustement, ou conclure à une relation de cause à effet à partir d'une corrélation.",
        "Fixez des définitions précises des quartiles et de la médiane, et appliquez-les toujours de la même façon. Il existe plusieurs conventions, notamment entre la calculatrice et le tableur.",
        "Question fréquente : pourquoi des carrés et non des valeurs absolues ? La somme $\\sum|x_i - a|$ est minimale en une médiane, la somme des carrés en la moyenne. Le carré se prête mieux au calcul (trinôme, dérivation, géométrie euclidienne)."
      ],
      "recap": [
        "$\\bar{x} = \\frac{1}{N}\\sum n_ix_i$ : linéaire, mais sensible aux valeurs extrêmes. La médiane est robuste.",
        "Moyenne de deux groupes réunis : pondérer par les effectifs.",
        "$V = \\frac{1}{N}\\sum n_i(x_i - \\bar{x})^2 = \\frac{1}{N}\\sum n_ix_i^2 - \\bar{x}^2$ et $\\sigma = \\sqrt{V}$.",
        "$y = ax + b$ : $\\bar{y} = a\\bar{x} + b$ et $\\sigma_y = |a|\\sigma_x$.",
        "La moyenne minimise $\\sum(x_i - a)^2$, la médiane minimise $\\sum|x_i - a|$.",
        "Moindres carrés : $a = \\frac{\\mathrm{cov}(x, y)}{V_x}$, et la droite passe par $G(\\bar{x} ; \\bar{y})$.",
        "Corrélation n'est pas causalité ; $r = 0$ n'exclut pas un lien non affine."
      ]
    },
    {
      "id": "capes-15",
      "num": "Leçon 15",
      "title": "Dénombrement et combinatoire : listes, arrangements, permutations et combinaisons",
      "domain": "Algèbre & Combinatoire",
      "level": "CAPES — leçon (terminale spécialité ; prolongements en mathématiques expertes)",
      "intro": "Combien de codes, de mains de cartes, de podiums, de trajets ? Dénombrer, c'est compter sans énumérer, en organisant les choix.\n\n**Le fil conducteur de la leçon :** deux questions suffisent presque toujours. L'ordre compte-t-il ? Les répétitions sont-elles permises ? Les réponses conduisent à trois formules : $n^k$, $\\frac{n!}{(n-k)!}$ et $\\binom{n}{k}$. On termine par la formule du binôme, qui relie le dénombrement au calcul algébrique et aux probabilités.",
      "prerequis": [
        {
          "id": "TS3",
          "pour": "le chapitre de terminale sur le dénombrement"
        },
        {
          "id": "TS1",
          "pour": "loi binomiale et chemins d'un arbre"
        },
        {
          "id": "TA1",
          "pour": "raisonnement par récurrence"
        },
        {
          "id": "L1-LOG",
          "pour": "ensembles, applications injectives et surjectives"
        },
        {
          "id": "capes-07",
          "pour": "permutations et groupe symétrique"
        },
        {
          "id": "capes-10",
          "pour": "petit théorème de Fermat par la formule du binôme"
        }
      ],
      "prerequisites": [
        "Niveaux concernés (textes en vigueur en 2026-2027 : 4e et 3e selon le programme de 2020 ; seconde et première selon les arrêtés du 26 février 2026, BO n° 14 du 2 avril 2026 ; terminale selon le programme de 2019).\n• **Terminale spécialité** : c'est le chapitre de référence. Principes additif et multiplicatif, $k$-uplets, $k$-uplets d'éléments distincts, permutations, factorielle, combinaisons, triangle de Pascal, nombre de parties d'un ensemble. Il est réinvesti dans la loi binomiale.\n• **Mathématiques expertes** : arithmétique et formule du binôme dans $\\mathbb{C}$.\n• **Mathématiques complémentaires et tronc commun technologique de terminale** : coefficients binomiaux et triangle de Pascal, comme nombre de façons d'obtenir $k$ succès.",
        "En amont.\n• **Collège** : dénombrement d'issues, surtout pour une épreuve ; pour deux épreuves, dans des cas très simples, par un tableau à double entrée.\n• **Seconde** : produit cartésien, cardinal $\\mathrm{Card}(A)$ d'un ensemble fini, arbres pondérés en probabilités.\n• **Première** : arbres pour la répétition d'au plus 4 épreuves de Bernoulli.",
        "Plan de leçon possible : les trois parties ci-dessous. Le développement peut être le théorème clé, le nombre de parties d'un ensemble par deux méthodes, ou une démonstration combinatoire d'une identité (Vandermonde).",
        "Prérequis des élèves : réunion, intersection, produit cartésien, cardinal, arbres, raisonnement par récurrence, suites, probabilités en situation d'équiprobabilité.",
        "Recul attendu du candidat : bijections et cardinaux (principe des bergers), double comptage, principe d'inclusion-exclusion, applications injectives et surjectives, coefficients multinomiaux, lois binomiale et hypergéométrique, nombres de Catalan et chemins dans un quadrillage."
      ],
      "plan": [
        {
          "part": "I. Principes de dénombrement et k-uplets",
          "content": ":::propriete Deux principes\n• **Additif** : si $A$ et $B$ sont finis et **disjoints**, $\\mathrm{card}(A \\cup B) = \\mathrm{card}(A) + \\mathrm{card}(B)$. En général, $\\mathrm{card}(A \\cup B) = \\mathrm{card}(A) + \\mathrm{card}(B) - \\mathrm{card}(A \\cap B)$.\n• **Multiplicatif** : $\\mathrm{card}(A \\times B) = \\mathrm{card}(A) \\times \\mathrm{card}(B)$.\n:::\n\nLe principe multiplicatif se lit sur un arbre dont tous les nœuds d'un même niveau ont le même nombre de branches.\n\n:::methode Additionner ou multiplier ?\n1. Des cas qui s'excluent, « ou bien » : on **additionne**.\n2. Des choix successifs, « et puis » : on **multiplie**, à condition que le nombre de choix à chaque étape ne dépende pas des choix précédents.\n:::\n\n:::definition k-uplet\nUn $k$-uplet (ou $k$-liste) d'éléments de $E$ est un élément de $E^k$. L'ordre compte et les répétitions sont permises.\n:::\n\n:::theoreme\nSi $\\mathrm{card}(E) = n$, il y a $n^k$ $k$-uplets d'éléments de $E$.\n:::\n\n:::exemple\nIl y a $10^4 = 10\\,000$ codes à quatre chiffres. Il y a $26^3 \\times 10^3 = 17\\,576\\,000$ plaques formées de trois lettres suivies de trois chiffres.\n:::\n\n:::theoreme Nombre de parties\nUn ensemble à $n$ éléments a $2^n$ parties.\n:::\n\n:::demonstration\nSoit $E = \\{x_1, \\dots, x_n\\}$. À une partie $A$, on associe le $n$-uplet de $0$ et de $1$ qui vaut $1$ à la place $i$ si $x_i \\in A$, et $0$ sinon. On obtient ainsi tous les $n$-uplets de $\\{0 ; 1\\}$, une seule fois chacun. Il y en a $2^n$.\n:::\n\n:::contre-exemple Quand l'ordre des étapes compte\nCombien de nombres de trois chiffres **distincts** ? Si on choisit d'abord le chiffre des unités, le nombre de choix pour les centaines dépend du fait qu'on ait pris $0$ ou non. On commence donc par les centaines : $9$ choix (pas $0$), puis $9$, puis $8$. Total : $648$.\n:::\n\n:::question Un menu propose 3 entrées, 4 plats et 2 desserts. On prend un plat, et au choix une entrée ou un dessert. Combien de menus ?\n$4 \\times (3 + 2) = 20$. On multiplie pour « un plat, et puis », on additionne pour « une entrée ou bien un dessert ».\n:::"
        },
        {
          "part": "II. Arrangements, permutations et factorielle",
          "content": ":::definition Arrangement et factorielle\nUn $k$-uplet d'éléments **distincts** de $E$ (ou arrangement) est un $k$-uplet dont les composantes sont deux à deux distinctes. On note $n! = 1 \\times 2 \\times \\cdots \\times n$, avec $0! = 1$.\n:::\n\n:::theoreme\nSi $\\mathrm{card}(E) = n$ et $1 \\le k \\le n$, le nombre de $k$-uplets d'éléments distincts de $E$ est\n$$n(n - 1)\\cdots(n - k + 1) = \\frac{n!}{(n - k)!}.$$\n:::\n\n:::demonstration\nIl y a $n$ choix pour la première composante, puis $n - 1$ pour la deuxième, et ainsi de suite jusqu'à $n - k + 1$ pour la $k$-ième. À chaque étape, le nombre de choix ne dépend pas des choix précédents : le principe multiplicatif s'applique.\n:::\n\n:::definition Permutation\nC'est un $n$-uplet d'éléments distincts de $E$, avec $n = \\mathrm{card}(E)$, c'est-à-dire un rangement de **tous** les éléments. Il y en a $n!$.\n:::\n\n:::exemple\n• Podium d'une course de 8 coureurs : $8 \\times 7 \\times 6 = 336$ possibilités.\n• Anagrammes du mot MATHS : $5! = 120$.\n:::\n\n:::exemple Anagrammes avec des lettres répétées\nRADAR contient deux R et deux A. Si on distinguait les lettres, il y aurait $5!$ anagrammes. Échanger les deux R, ou les deux A, ne change pas le mot : chaque mot est compté $2! \\times 2!$ fois. Il y a donc $\\frac{5!}{2!\\,2!} = 30$ anagrammes.\n:::\n\n:::contre-exemple $k > n$ : principe des tiroirs\nIl n'existe alors aucun $k$-uplet d'éléments distincts. Dans un groupe de 367 personnes, deux ont nécessairement le même jour anniversaire, puisqu'il y a au plus 366 jours.\n:::\n\n:::question Combien de façons d'asseoir 6 personnes autour d'une table ronde, si seuls les voisins comptent (à gauche et à droite) ?\n$5! = 120$. Il y a $6!$ rangements sur des chaises numérotées, mais faire tourner la table ne change pas les voisins : on divise par $6$.\n:::"
        },
        {
          "part": "III. Combinaisons, triangle de Pascal et formule du binôme",
          "content": ":::definition Combinaison\nUne combinaison de $k$ éléments de $E$ est une **partie** de $E$ à $k$ éléments : l'ordre ne compte pas et il n'y a pas de répétition. Leur nombre se note $\\binom{n}{k}$, avec $n = \\mathrm{card}(E)$.\n:::\n\n:::theoreme\nPour $0 \\le k \\le n$ : $\\displaystyle\\binom{n}{k} = \\frac{n!}{k!\\,(n - k)!}$.\n:::\n\n:::demonstration\nOn compte les $k$-uplets d'éléments distincts de deux façons. Il y en a $\\frac{n!}{(n - k)!}$. Et on les obtient tous en choisissant une partie à $k$ éléments, puis un ordre sur ses éléments : $\\binom{n}{k} \\times k!$. On égale les deux nombres.\n:::\n\n:::exemple Une main de cartes\nDans un jeu de 32 cartes, il y a $\\binom{32}{5} = 201\\,376$ mains de 5 cartes. Avec exactement 2 as : $\\binom{4}{2}\\binom{28}{3} = 6 \\times 3\\,276 = 19\\,656$.\n:::\n\n:::methode Choisir le bon outil\n\n| | Répétitions permises | Sans répétition |\n|:---|:---|:---|\n| **L'ordre compte** | $n^k$ (code, tirages avec remise) | $\\frac{n!}{(n-k)!}$ (podium, tirages sans remise) |\n| **L'ordre ne compte pas** | hors programme | $\\binom{n}{k}$ (main de cartes, comité) |\n:::\n\n:::contre-exemple Des rôles différents\nPour désigner un président et un trésorier parmi 10 personnes, le rôle compte : $10 \\times 9 = 90$ choix, et non $\\binom{10}{2} = 45$.\n:::\n\n:::propriete\n• $\\binom{n}{0} = \\binom{n}{n} = 1$.\n• **Symétrie** : $\\binom{n}{k} = \\binom{n}{n - k}$. Choisir $k$ éléments, c'est en laisser $n - k$.\n• **Relation de Pascal** : $\\binom{n}{k} + \\binom{n}{k + 1} = \\binom{n + 1}{k + 1}$.\n• $\\sum_{k=0}^{n}\\binom{n}{k} = 2^n$ : on compte toutes les parties selon leur cardinal.\n:::\n\n:::exemple Triangle de Pascal\nChaque nombre est la somme de celui du dessus et de son voisin de gauche.\n\n| $n$ | $k = 0$ | $1$ | $2$ | $3$ | $4$ |\n|:---:|:---:|:---:|:---:|:---:|:---:|\n| $0$ | 1 | | | | |\n| $1$ | 1 | 1 | | | |\n| $2$ | 1 | 2 | 1 | | |\n| $3$ | 1 | 3 | 3 | 1 | |\n| $4$ | 1 | 4 | 6 | 4 | 1 |\n:::\n\n:::theoreme Formule du binôme\nPour tous nombres réels ou complexes $a$ et $b$ :\n$$(a + b)^n = \\sum_{k=0}^{n}\\binom{n}{k}a^kb^{n-k}.$$\n:::\n\n:::exemple\n$(x + 2)^4 = x^4 + 4 \\times 2x^3 + 6 \\times 4x^2 + 4 \\times 8x + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16$.\n:::\n\n:::propriete Lien avec les probabilités\nDans un schéma de Bernoulli à $n$ épreuves, $\\binom{n}{k}$ est le nombre de chemins de l'arbre comportant $k$ succès. Donc $P(X = k) = \\binom{n}{k}p^k(1 - p)^{n-k}$.\n:::\n\n:::question Pourquoi $\\binom{n}{k}$ est-il toujours un entier ?\nParce qu'il **compte** des parties. La formule $\\frac{n!}{k!\\,(n-k)!}$ ne le montre pas directement : elle affirme au passage que le produit de $k$ entiers consécutifs est divisible par $k!$.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Relation de Pascal et formule du binôme",
        "statement": "(i) Pour tous entiers $n \\ge 0$ et $0 \\le k \\le n - 1$ : $\\binom{n}{k} + \\binom{n}{k + 1} = \\binom{n + 1}{k + 1}$.\n\n(ii) Pour tous nombres complexes $a$ et $b$ et tout entier naturel $n$ : $(a + b)^n = \\sum_{k=0}^{n}\\binom{n}{k}a^kb^{n-k}$.",
        "proof": "1. **Démonstration combinatoire de (i).** Soit $E$ un ensemble à $n + 1$ éléments et $x$ un élément fixé de $E$. On range les parties de $E$ à $k + 1$ éléments en deux catégories disjointes :\n• celles qui contiennent $x$ : il reste à choisir $k$ éléments parmi les $n$ autres, soit $\\binom{n}{k}$ parties ;\n• celles qui ne contiennent pas $x$ : on choisit $k + 1$ éléments parmi les $n$ autres, soit $\\binom{n}{k + 1}$ parties.\nLe principe additif donne (i).\n\n2. **Démonstration calculatoire de (i).** On réduit au même dénominateur :\n$$\\frac{n!}{k!\\,(n - k)!} + \\frac{n!}{(k + 1)!\\,(n - k - 1)!} = \\frac{n!\\,\\left[(k + 1) + (n - k)\\right]}{(k + 1)!\\,(n - k)!} = \\frac{(n + 1)!}{(k + 1)!\\,(n - k)!}.$$\n\n3. **Initialisation de (ii).** Pour $n = 0$, les deux membres valent $1$.\n\n4. **Hérédité.** Supposons la formule vraie au rang $n$. On multiplie par $(a + b)$ :\n$$(a + b)^{n+1} = \\sum_{k=0}^{n}\\binom{n}{k}a^{k+1}b^{n-k} + \\sum_{k=0}^{n}\\binom{n}{k}a^kb^{n+1-k}.$$\nDans la première somme, on pose $j = k + 1$ : elle vaut $\\sum_{j=1}^{n+1}\\binom{n}{j - 1}a^jb^{n+1-j}$.\n\n5. **Regroupement.** On isole les termes $j = n + 1$, égal à $a^{n+1}$, et $j = 0$, égal à $b^{n+1}$. Pour $1 \\le j \\le n$, la relation de Pascal donne $\\binom{n}{j - 1} + \\binom{n}{j} = \\binom{n + 1}{j}$. On obtient la formule au rang $n + 1$, car $\\binom{n + 1}{0} = \\binom{n + 1}{n + 1} = 1$.\n\n6. **Lecture combinatoire.** Développer $(a + b)^n$, c'est choisir $a$ ou $b$ dans chacun des $n$ facteurs. Le monôme $a^kb^{n-k}$ apparaît autant de fois qu'il y a de façons de choisir les $k$ facteurs qui fournissent $a$ : $\\binom{n}{k}$.\n\n7. **Remarque.** La preuve n'utilise que la distributivité et l'égalité $ab = ba$. La formule vaut donc pour deux matrices qui commutent. Elle est fausse en général si $AB \\neq BA$."
      },
      "developments": [
        "**Exercice de terminale (codes).** Un code d'accès est formé de 4 chiffres. Combien y a-t-il de codes ? de codes à chiffres tous distincts ? de codes comportant au moins deux chiffres identiques ?\n\n:::demonstration Corrigé\n1. L'ordre compte, les répétitions sont permises : $10^4 = 10\\,000$ codes.\n2. Sans répétition : $10 \\times 9 \\times 8 \\times 7 = 5\\,040$ codes.\n3. « Au moins deux chiffres identiques » est le contraire de « tous distincts » : $10\\,000 - 5\\,040 = 4\\,960$ codes.\n:::",
        "**Exercice de terminale (comités).** Une association compte 7 femmes et 5 hommes. Combien de comités de 4 personnes peut-on former ? avec exactement 2 femmes ? avec au moins une femme ?\n\n:::demonstration Corrigé\n1. $\\binom{12}{4} = 495$ comités.\n2. On choisit 2 femmes, puis 2 hommes : $\\binom{7}{2}\\binom{5}{2} = 21 \\times 10 = 210$.\n3. Le contraire est « aucune femme » : $\\binom{12}{4} - \\binom{5}{4} = 495 - 5 = 490$.\n:::",
        "**Exercice de terminale (chemins).** Dans un quadrillage, on va du point $(0 ; 0)$ au point $(5 ; 3)$ par des pas unitaires vers la droite ou vers le haut. Combien y a-t-il de chemins ? Combien passent par le point $(2 ; 1)$ ?\n\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" style=\"width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;\" role=\"img\" aria-label=\"Quadrillage de 5 cases sur 3. Un chemin part du point (0 ; 0), en bas à gauche, et arrive au point (5 ; 3), en haut à droite, par des pas vers la droite ou vers le haut. Il passe par le point (2 ; 1).\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"system-ui, sans-serif\"><line x1=\"51.8\" y1=\"198.4\" x2=\"51.8\" y2=\"26.1\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"111.5\" y1=\"198.4\" x2=\"111.5\" y2=\"26.1\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"171.2\" y1=\"198.4\" x2=\"171.2\" y2=\"26.1\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"230.9\" y1=\"198.4\" x2=\"230.9\" y2=\"26.1\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"290.6\" y1=\"198.4\" x2=\"290.6\" y2=\"26.1\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"350.3\" y1=\"198.4\" x2=\"350.3\" y2=\"26.1\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"51.8\" y1=\"198.4\" x2=\"350.3\" y2=\"198.4\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"51.8\" y1=\"141\" x2=\"350.3\" y2=\"141\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"51.8\" y1=\"83.5\" x2=\"350.3\" y2=\"83.5\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><line x1=\"51.8\" y1=\"26.1\" x2=\"350.3\" y2=\"26.1\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"0.8\"/><path d=\"M51.8 198.4 L111.5 198.4 L111.5 141 L171.2 141 L230.9 141 L230.9 83.5 L290.6 83.5 L290.6 26.1 L350.3 26.1\" fill=\"none\" stroke=\"var(--fig-bleu, #2563eb)\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"51.8\" cy=\"198.4\" r=\"5\" fill=\"var(--text-main, #0f172a)\"/><circle cx=\"350.3\" cy=\"26.1\" r=\"5\" fill=\"var(--text-main, #0f172a)\"/><circle cx=\"171.2\" cy=\"141\" r=\"5.5\" fill=\"var(--fig-rouge, #dc2626)\"/><text x=\"45.8\" y=\"220.2\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">(0 ; 0)</text><text x=\"356.3\" y=\"29\" fill=\"var(--text-main, #0f172a)\" font-size=\"14\" font-weight=\"700\">(5 ; 3)</text><text x=\"176\" y=\"161.1\" fill=\"var(--fig-rouge, #dc2626)\" font-size=\"14\" font-weight=\"700\">(2 ; 1)</text><text x=\"224.9\" y=\"221.4\" fill=\"var(--fig-bleu, #2563eb)\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">D H D D H D H D</text></svg>\n\n:::demonstration Corrigé\n1. Un chemin est un mot de 8 lettres, avec 5 D (droite) et 3 H (haut). Il est déterminé par la position des 3 H : $\\binom{8}{3} = 56$ chemins.\n2. Pour passer par $(2 ; 1)$, on fait un chemin de $(0 ; 0)$ à $(2 ; 1)$, $\\binom{3}{1} = 3$ choix, puis un chemin de $(2 ; 1)$ à $(5 ; 3)$, $\\binom{5}{2} = 10$ choix. Par le principe multiplicatif : $30$ chemins.\n:::",
        "**Exercice de terminale (binôme).** Déterminer le coefficient de $x^3$ dans le développement de $(2x - 1)^6$, puis calculer $\\sum_{k=0}^{n}\\binom{n}{k}(-1)^k$ pour $n \\ge 1$.\n\n:::demonstration Corrigé\n1. Le terme en $x^3$ est $\\binom{6}{3}(2x)^3(-1)^3 = 20 \\times 8 \\times (-1)\\,x^3 = -160x^3$. Le coefficient est $-160$.\n2. Avec $a = -1$ et $b = 1$ : $\\sum_{k=0}^{n}\\binom{n}{k}(-1)^k = (1 - 1)^n = 0$. Un ensemble non vide a donc autant de parties de cardinal pair que de cardinal impair.\n:::",
        "**Variante « exercice puis notion » (voie bac + 3, première épreuve d'admission).**\n\n**Exercice.** (Terminale.) Dans un groupe de $n$ personnes, on forme un comité d'au moins une personne et on y désigne un président.\n1. Dénombrer de deux façons les choix possibles.\n2. En déduire $\\sum_{k=1}^{n}k\\binom{n}{k}$ et vérifier le résultat pour $n = 5$.\n\n:::demonstration Résolution\n1. **Première façon.** On choisit un comité de $k$ personnes, $\\binom{n}{k}$ choix, puis son président, $k$ choix. On additionne pour $k$ de $1$ à $n$ : $\\sum_{k=1}^{n}k\\binom{n}{k}$.\n**Seconde façon.** On choisit d'abord le président, $n$ choix, puis une partie quelconque des $n - 1$ autres personnes, $2^{n-1}$ choix : $n2^{n-1}$.\n2. Les deux nombres comptent les mêmes choix : $\\sum_{k=1}^{n}k\\binom{n}{k} = n2^{n-1}$. Pour $n = 5$ : $5 + 20 + 30 + 20 + 5 = 80 = 5 \\times 2^4$.\n:::\n\n**Notion en jeu.** Combinaisons et raisonnement par **double comptage** : compter le même ensemble de deux façons donne une égalité.\n\n**Notions connexes.** Formule du binôme, dérivation de $(1 + x)^n$, espérance de la loi binomiale $\\mathcal{B}\\left(n ; \\frac{1}{2}\\right)$, égale à $\\frac{n}{2}$.\n\n**Questions probables du jury :**\n\n:::question Retrouvez l'identité en dérivant une fonction.\n$(1 + x)^n = \\sum_{k=0}^{n}\\binom{n}{k}x^k$. On dérive : $n(1 + x)^{n-1} = \\sum_{k=1}^{n}k\\binom{n}{k}x^{k-1}$. On prend $x = 1$ : $n2^{n-1} = \\sum_{k=1}^{n}k\\binom{n}{k}$.\n:::\n\n:::question Quel est le lien avec l'espérance de la loi binomiale ?\nSi $X$ suit la loi $\\mathcal{B}\\left(n ; \\frac{1}{2}\\right)$, alors $P(X = k) = \\frac{1}{2^n}\\binom{n}{k}$. Donc $E(X) = \\frac{1}{2^n}\\sum k\\binom{n}{k} = \\frac{n2^{n-1}}{2^n} = \\frac{n}{2}$.\n:::\n\n:::question Quelle erreur prévoyez-vous chez un élève ?\nChoisir le président parmi $n$, puis le comité parmi les $n$ personnes sans dire que le président en fait partie. Il faut décrire précisément chaque étape : « le président », puis « les autres membres, parmi les $n - 1$ restants ».\n:::",
        "**Prolongements.**\n• Identité de Vandermonde $\\sum_{k}\\binom{p}{k}\\binom{q}{n - k} = \\binom{p + q}{n}$, par double comptage.\n• Formule du crible ; nombre de surjections ; coefficients multinomiaux.\n• Loi hypergéométrique ; nombres de Catalan.\n• Arithmétique : $p$ premier divise $\\binom{p}{k}$ pour $1 \\le k \\le p - 1$, d'où le petit théorème de Fermat (complément 10)."
      ],
      "juryTips": [
        "Erreur fréquente d'élève : ne pas identifier si l'ordre compte et si les répétitions sont permises, et donc confondre $n^k$, $\\frac{n!}{(n - k)!}$ et $\\binom{n}{k}$. Le tableau à deux questions de la partie III, complété par des exemples, est un bon outil de classe.",
        "Erreur fréquente d'élève : compter plusieurs fois les mêmes configurations. Pour « au moins un as », choisir d'abord un as puis 4 cartes quelconques ($4 \\times \\binom{31}{4}$) compte plusieurs fois les mains contenant plusieurs as. Le passage au complémentaire évite cette erreur.",
        "Erreur fréquente d'élève : additionner au lieu de multiplier, ou l'inverse. On multiplie pour des choix successifs (« et puis »), on additionne pour des cas disjoints (« ou bien »).",
        "Erreur fréquente d'élève : oublier les conventions $0! = 1$ et $\\binom{n}{0} = 1$, ou croire que $\\binom{n}{k}$ peut ne pas être entier.",
        "Le jury apprécie les démonstrations combinatoires (double comptage, bijection) à côté des démonstrations calculatoires. Pensez aussi à l'outil numérique : calcul de factorielles, construction du triangle de Pascal par un programme utilisant la relation de Pascal.",
        "Question fréquente : quelle définition de $\\binom{n}{k}$ adopter ? En terminale, on le définit comme nombre de parties à $k$ éléments, puis on démontre la formule factorielle. Sachez expliquer le lien avec le nombre de chemins à $k$ succès dans un arbre de Bernoulli."
      ],
      "recap": [
        "« Ou bien » : on additionne (cas disjoints). « Et puis » : on multiplie.",
        "Ordre et répétitions : $n^k$. Ordre sans répétition : $\\frac{n!}{(n - k)!}$. Sans ordre ni répétition : $\\binom{n}{k} = \\frac{n!}{k!\\,(n - k)!}$.",
        "Permutations de $n$ éléments : $n!$. Parties d'un ensemble à $n$ éléments : $2^n$.",
        "Pascal : $\\binom{n}{k} + \\binom{n}{k + 1} = \\binom{n + 1}{k + 1}$. Symétrie : $\\binom{n}{k} = \\binom{n}{n - k}$.",
        "Binôme : $(a + b)^n = \\sum_{k=0}^{n}\\binom{n}{k}a^kb^{n-k}$.",
        "« Au moins un » : penser au contraire."
      ]
    },
    {
      "id": "capes-oral2",
      "num": "Oral 2",
      "title": "Épreuve d'entretien : Éthique professionnelle, laïcité et valeurs de la République",
      "domain": "Éthique & Laïcité",
      "level": "CAPES — épreuve d'entretien (oral 2)",
      "intro": "Cette épreuve ne porte pas sur les mathématiques. Elle répond à une question : peut-on vous confier des élèves, au nom de la République ? Le jury écoute votre parcours, puis vos réactions et votre façon de réfléchir.\n\n**Le fil conducteur de la fiche :** connaître le cadre (parties I et II), savoir l'appliquer à une situation (partie III), se présenter avec justesse (parties IV et V), puis discuter sans réciter (partie VI). Le jury ne guette pas une réponse type : il cherche un échange honnête et nuancé.",
      "prerequis": [
        {
          "id": "capes-oral2-cas",
          "pour": "l'entraînement : études de cas en trois étapes"
        },
        {
          "id": "capes-14",
          "pour": "l'esprit critique face aux chiffres : corrélation et causalité"
        }
      ],
      "prerequisites": [
        "Format : 35 minutes, coefficient 3, sans préparation et sans document, note 0 éliminatoire, commune à toutes les disciplines. L'épreuve commence par 15 minutes sur la motivation et le parcours, ouvertes par une présentation de 5 minutes. Suivent 20 minutes d'entretien. Le jury apprécie l'aptitude à s'approprier les valeurs de la République et les exigences du service public.",
        "Concours **bac + 5** : la présentation s'appuie sur la fiche individuelle de renseignement. La seconde partie comporte deux mises en situation professionnelles, l'une d'enseignement, l'autre relative à la vie scolaire.",
        "Concours **bac + 3** (depuis la session 2026) et troisième concours (à partir de la session 2027) : l'entretien s'organise autour de deux questions, et l'une des deux intègre une mise en situation. La première porte sur les valeurs de la République, dont la laïcité. La seconde porte sur la projection dans le métier, les exigences du service public, la transition écologique ou l'épanouissement de l'élève. Le jury n'attend pas une connaissance exhaustive du système éducatif.",
        "Constitution du 4 octobre 1958, article 1er : la France est une République indivisible, laïque, démocratique et sociale, qui assure l'égalité devant la loi de tous les citoyens et respecte toutes les croyances.",
        "Code de l'éducation, article L. 111-1 : outre la transmission des connaissances, la Nation fixe comme mission première à l'école de faire partager aux élèves les valeurs de la République. Le service public de l'éducation veille à la scolarisation inclusive de tous les enfants, sans aucune distinction.",
        "Loi du 9 décembre 1905 concernant la séparation des Églises et de l'État. Loi n° 2004-228 du 15 mars 2004, codifiée à l'article L. 141-5-1 du Code de l'éducation, sur le port de signes ou de tenues manifestant ostensiblement une appartenance religieuse.",
        "Statut des fonctionnaires, aujourd'hui regroupé dans le Code général de la fonction publique (qui reprend notamment la loi n° 83-634 du 13 juillet 1983). Référentiel des compétences professionnelles des métiers du professorat et de l'éducation (arrêté du 1er juillet 2013)."
      ],
      "plan": [
        {
          "part": "I. Cadre institutionnel et principes républicains",
          "content": ":::definition Laïcité\nLa Constitution en fait un principe de la République. Elle repose sur trois idées : la **neutralité** de l'État, l'**égalité** des citoyens sans distinction de religion, le **respect** de toutes les croyances.\n:::\n\n:::propriete Les textes à connaître\n\n| Texte | Ce qu'il dit |\n|:---|:---|\n| Loi de 1905 | Elle garantit la liberté de conscience et le libre exercice des cultes. La République ne reconnaît, ne salarie ni ne subventionne aucun culte. |\n| Code de l'éducation, article L. 111-1 | L'école fait partager les valeurs de la République, contribue à l'égalité des chances et veille à la scolarisation inclusive de tous les enfants. |\n| Loi du 15 mars 2004 | Elle interdit aux élèves des écoles, collèges et lycées publics les signes ou tenues par lesquels ils manifestent ostensiblement une appartenance religieuse. Les signes discrets restent permis. Un dialogue avec l'élève précède la procédure disciplinaire. |\n| Charte de la laïcité à l'École (2013) | Affichée dans les établissements. Aucun élève ne peut invoquer une conviction religieuse ou politique pour contester à un enseignant le droit de traiter une question au programme. |\n:::\n\n:::exemple Reformuler simplement devant le jury\n« La laïcité n'est pas une opinion parmi d'autres. C'est la règle qui permet à toutes les opinions de coexister. L'État ne choisit aucun camp, donc chaque élève peut entrer dans ma classe sans avoir à se justifier de ce qu'il croit ou ne croit pas. »\n:::\n\n:::question La laïcité est-elle une valeur ou un principe ?\nOn la présente le plus souvent comme un **principe** : une règle de droit qui organise la vie commune. Elle est au service de **valeurs** : la liberté, l'égalité, la fraternité. Les deux mots se rencontrent ; l'essentiel est de savoir expliquer ce qu'elle rend possible.\n:::"
        },
        {
          "part": "II. Le professeur, fonctionnaire de l'État : droits, obligations, compétences",
          "content": ":::propriete Droits\n• Liberté d'opinion et garanties statutaires.\n• **Protection fonctionnelle** (Code général de la fonction publique, articles L. 134-1 et L. 134-5) : elle est due par l'administration à l'agent attaqué en raison de ses fonctions, sauf faute personnelle de sa part. Elle couvre notamment les menaces, injures ou outrages d'un parent d'élève. Elle se demande par écrit (à l'Éducation nationale, par l'application Colibris). Le ministère prévoit aussi que l'administration agisse d'elle-même quand un agent est agressé ou menacé.\n• Si l'agent court un risque manifeste d'atteinte grave à son intégrité physique, l'administration prend sans délai, à titre conservatoire, les mesures d'urgence (article L. 134-6).\n:::\n\n:::propriete Obligations\n• **Neutralité** et respect du principe de laïcité dans l'exercice des fonctions : on ne manifeste pas ses convictions religieuses en service.\n• **Dignité, impartialité, intégrité et probité** ; traitement égal de tous les usagers.\n• **Secret professionnel** et **discrétion professionnelle**.\n• **Obéissance hiérarchique**, sauf ordre manifestement illégal et de nature à compromettre gravement un intérêt public.\n• **Devoir de réserve** dans l'expression publique, dégagé par la jurisprudence.\n:::\n\n:::remarque Jurisprudence\nLe Conseil d'État (avis du 3 mai 2000, Mlle Marteaux) a précisé qu'un agent du service public de l'enseignement ne peut manifester ses croyances religieuses dans l'exercice de ses fonctions.\n:::\n\n:::propriete Compétences (référentiel de 2013)\n• Faire partager les valeurs de la République.\n• Inscrire son action dans le cadre des principes fondamentaux du système éducatif et dans le cadre réglementaire de l'école.\n• Prendre en compte la diversité des élèves.\n• Coopérer au sein d'une équipe et avec les parents.\n• Maîtriser les savoirs disciplinaires et leur didactique ; évaluer les progrès des élèves.\n:::\n\n:::question Un professeur peut-il militer dans une association ou un parti ?\nOui, en dehors de ses fonctions : il a la liberté d'opinion. Deux limites demeurent. En classe, il reste neutre. Dans son expression publique, il garde le devoir de réserve. Il n'utilise ni sa fonction, ni ses élèves, ni le nom de son établissement au service de son engagement.\n:::"
        },
        {
          "part": "III. Mises en situation : une démarche de réponse",
          "content": ":::methode Quatre étapes\n1. **Analyser** la situation et nommer les enjeux : sécurité des élèves, droit à l'instruction, apprentissages, valeurs en jeu.\n2. **Agir dans la classe** avec calme : rappeler la règle sans entrer dans un débat sur les croyances, protéger les élèves, ne pas humilier, poursuivre le cours.\n3. **Ne pas rester seul** : informer le professeur principal, le conseiller principal d'éducation et le chef d'établissement, associer la famille (sauf si l'élève dénonce des violences à la maison), s'appuyer sur les personnels sociaux et de santé. Pour les atteintes à la laïcité, il existe une équipe académique Valeurs de la République.\n4. **Protéger un mineur en danger ou en risque de l'être** : transmettre sans délai l'information par les circuits prévus.\n:::\n\n:::propriete Protection de l'enfance : les circuits\n• **Information préoccupante** : pour un élève en danger ou en risque de l'être, sans urgence. Elle est transmise au président du conseil départemental, par la cellule de recueil des informations préoccupantes (Code de l'action sociale et des familles, articles L. 226-2-1 et L. 226-3).\n• **Danger grave et immédiat** : saisine directe du procureur de la République, avec copie au président du conseil départemental (article L. 226-4 du même code).\n• **Crime ou délit** : tout fonctionnaire qui en acquiert la connaissance dans l'exercice de ses fonctions doit en aviser sans délai le procureur de la République (article 40 du Code de procédure pénale). C'est le cas quand un élève révèle des violences qu'il a subies.\n:::\n\n:::remarque Une obligation personnelle, mais pas solitaire\nLe professeur qui a reçu la parole de l'élève rédige ce qu'il a entendu. La direction et le service social l'aident à choisir le circuit et à transmettre l'écrit.\n:::\n\n:::exemple Situations fréquentes en mathématiques\n• Contestation d'un contenu au nom d'une croyance.\n• Refus de travailler en groupe mixte.\n• Harcèlement entre élèves.\n• Fraude à une évaluation.\n• Élève à besoins éducatifs particuliers bénéficiant d'un plan d'accompagnement personnalisé ou d'un projet personnalisé de scolarisation.\n:::\n\nLe chapitre « Études de cas en trois étapes » propose un entraînement complet.\n\n:::question Pourquoi faut-il « ne pas rester seul » ?\nPour l'élève, d'abord : le CPE, l'infirmier ou l'assistant de service social voient ce que vous ne voyez pas. Pour vous, ensuite : une décision partagée est plus juste et plus solide. Pour l'établissement, enfin : la même règle s'applique dans toutes les classes.\n:::"
        },
        {
          "part": "IV. Se présenter en 5 minutes : fiche guidée",
          "content": "La première partie de l'épreuve dure 15 minutes : une présentation de 5 minutes, puis 10 minutes d'échange. Pour la voie bac + 5, elle s'appuie sur la fiche individuelle de renseignement. Chaque candidat vérifie les modalités de sa session.\n\n:::idee\nCe temps n'est pas un curriculum vitae récité. Il doit montrer une cohérence, et ouvrir des questions que vous saurez traiter.\n:::\n\n:::methode Cinq temps\n\n| Temps | Durée | Contenu |\n|:---|:---|:---|\n| 1 | environ 30 s | Se situer : formation, discipline, en une ou deux phrases. |\n| 2 | environ 1 min 30 | Les deux ou trois étapes du parcours qui expliquent le choix du métier (études, expérience auprès de jeunes, emploi, engagement), chacune reliée à ce qu'elle a appris. |\n| 3 | environ 1 min 30 | Une expérience précise : situation, action, résultat, enseignement tiré. Si possible liée aux mathématiques, sans élément permettant d'identifier un élève. |\n| 4 | environ 1 min | Une conception argumentée du métier : par exemple faire accéder chacun au raisonnement, travailler en équipe, servir l'intérêt général. |\n| 5 | environ 30 s | Ce que l'on cherche encore à apprendre, ce qui ouvre l'échange. |\n:::\n\n:::attention Retenir des idées, pas un texte\nLe jury 2026 a souvent entendu des présentations apprises par cœur, dites sur un tout autre ton que le reste de l'entretien. Retenez les idées clés et leur ordre. Variez l'intonation, parlez assez fort et regardez **tous** les membres du jury.\n:::\n\nPréparez par écrit, puis entraînez-vous à voix haute, chronomètre en main, sans lire. Anticipez trois questions : le point faible du parcours, le choix de l'enseignement dans le second degré, et ce que vous feriez différemment.\n\n:::question Faut-il cacher un échec ou une réorientation ?\nNon. Le jury dit apprécier la sincérité et les parcours variés. Dites ce qui s'est passé en une phrase, puis ce que vous en avez appris. Un professeur qui a connu la difficulté sait aussi en parler avec ses élèves.\n:::"
        },
        {
          "part": "V. Grille d'auto-évaluation de la présentation",
          "content": "Cette grille de travail est indicative : ce n'est pas le barème du jury. Enregistrez-vous, puis notez chaque critère $0$ (absent), $1$ (partiel) ou $2$ (acquis).\n\n| Critère | Ce que l'on vérifie |\n|:---|:---|\n| Durée | Entre 4 min 30 et 5 min, sans précipitation. |\n| Parole | Texte non lu, regard vers le jury, débit maîtrisé. |\n| Cohérence | Chaque étape citée éclaire le choix du métier, sans simple énumération. |\n| Concret | Au moins une expérience précise et vraie. |\n| Réflexivité | Une difficulté rencontrée et ce qu'elle a fait changer. |\n| Discipline | Un exemple montre comment on ferait raisonner des élèves en mathématiques. |\n| Métier | Les élèves, l'équipe et le service public sont évoqués, sans jugement sur des collègues ou l'institution. |\n| Exactitude | Seuls les faits et les textes dont on est sûr sont cités. |\n| Ouverture | La fin donne au jury une question à poser. |\n\n**Total sur 18.** En dessous de 12, reprenez la cohérence et le concret avant de travailler le débit. À partir de 14, entraînez-vous à l'échange avec une personne qui pose des questions imprévues."
        },
        {
          "part": "VI. Questions ouvertes : réfléchir à voix haute",
          "content": "Une partie de l'entretien porte sur de grandes questions. **Le jury n'attend pas une réponse type.** Il regarde si vous écoutez, si vous nuancez, et si vous faites évoluer votre propos.\n\n:::methode Répondre en deux minutes\n1. **Préciser** la question : que veut dire tel mot ? de quels élèves parle-t-on ?\n2. **Donner une première idée**, avec un exemple de classe.\n3. **Donner une objection** sérieuse, et dire ce qu'elle change.\n4. **Conclure provisoirement**, puis laisser le jury relancer. Ni monologue, ni réponse en une phrase.\n:::\n\nEssayez de répondre avant d'ouvrir chaque encadré. Les pistes ne sont pas à réciter : choisissez-en une ou deux, et trouvez votre propre exemple.\n\n### Savoir, croyance, esprit critique\n\n:::question L'École doit-elle apprendre aux élèves à distinguer croyance, opinion et savoir scientifique ?\n**Pistes.**\n• Oui, car les trois ne se discutent pas de la même façon. Un savoir se prouve ou se vérifie, une opinion s'argumente, une croyance relève de la liberté de chacun.\n• Les mathématiques y contribuent : une conjecture vérifiée sur cent exemples n'est pas un théorème, et un seul contre-exemple suffit à la réfuter.\n• L'enseignant ne juge pas les croyances. Il montre comment un savoir s'établit.\n\n**Nuance.** Un savoir scientifique peut être révisé, et ce n'est pas une faiblesse : il l'est par des preuves, pas par un vote. De plus, la preuve mathématique n'est pas le modèle de toutes les sciences, qui s'appuient aussi sur l'expérience.\n\n**Relance possible du jury.** « Un élève vous dit : la science aussi est une croyance, puisqu'elle change. Que répondez-vous ? »\n:::\n\n:::question Un élève doute de la réalité du changement climatique. Un exercice de statistique peut-il le convaincre ?\n**Pistes.**\n• Une série de températures permet de lire une tendance, de discuter la source et la méthode de mesure, de distinguer une année froide et une évolution sur plusieurs décennies.\n• La neutralité porte sur les opinions, pas sur les savoirs établis : la hausse mesurée est un constat, les choix collectifs pour y répondre relèvent du débat citoyen.\n• Le but est de donner des outils, pas de gagner un duel avec l'élève.\n\n**Nuance.** La statistique du secondaire ne suffit pas à elle seule. Elle montre une évolution, pas ses causes : il faut aussi la physique, la chimie, les sciences de la Terre et des modèles. D'où l'intérêt d'un travail avec des collègues d'autres disciplines.\n\n**Relance possible du jury.** « Quels outils, au-delà de la statistique, faudrait-il convoquer ? Avec quels collègues ? »\n:::\n\n:::question La laïcité interdit-elle de parler de religion en classe ?\n**Pistes.**\n• Non. Les faits religieux sont des objets de savoir, en histoire, en lettres ou en arts.\n• En mathématiques, on peut évoquer les savants de langue arabe ou les calendriers sans parler de foi.\n• Ce qui est exclu, c'est que le professeur manifeste ses propres croyances ou porte un jugement sur celles des élèves.\n\n**Nuance.** Il faut distinguer la question sincère d'un élève et l'interpellation du professeur sur ses convictions. À la première, on répond par des faits. À la seconde, on peut dire simplement que cela relève de la vie privée.\n\n**Relance possible du jury.** « Un élève vous demande si vous êtes croyant. Que lui dites-vous, mot pour mot ? »\n:::\n\n### Numérique et intelligence artificielle\n\n:::question L'École doit-elle préparer les élèves aux défis de l'intelligence artificielle ?\n**Pistes.**\n• Les élèves l'utilisent déjà. Les laisser seuls avec ces outils creuserait les écarts entre eux.\n• Les mathématiques donnent des clés : données, probabilités, algorithmes. On peut faire chercher l'erreur dans une réponse produite par un outil, et exiger une preuve.\n• Il faut aussi savoir penser sans l'outil : on ne contrôle que ce que l'on saurait refaire.\n\n**Nuance.** Préparer aux défis ne veut pas dire utiliser l'outil à chaque séance. La protection des données des élèves, le coût énergétique et la dépendance à l'outil font partie du sujet. Renseignez-vous sur le cadre en vigueur avant tout usage en classe.\n\n**Relance possible du jury.** « Un devoir maison a manifestement été rédigé par une intelligence artificielle, mais vous n'en avez pas la preuve. Que faites-vous ? »\n:::\n\n:::question Faut-il plus ou moins d'écrans en classe de mathématiques ?\n**Pistes.**\n• La question utile est : pour apprendre quoi ? Un logiciel de géométrie fait émettre une conjecture, un tableur simule mille lancers de dé.\n• Le papier reste précieux pour chercher, rédiger et garder une trace.\n• Tous les élèves n'ont pas le même équipement à la maison : ce qui est nécessaire doit pouvoir se faire en classe.\n\n**Nuance.** L'usage pédagogique d'un ordinateur n'est pas l'usage personnel du téléphone, qui est interdit aux élèves dans l'établissement par l'article L. 511-5 du Code de l'éducation. Ne mélangez pas les deux débats.\n\n**Relance possible du jury.** « Donnez un exemple où l'outil numérique gêne l'apprentissage au lieu de l'aider. »\n:::\n\n:::question Vous publiez des vidéos en ligne. Que deviennent-elles une fois que vous êtes professeur ?\n**Pistes.**\n• C'est parfois l'origine d'une vocation, et une vraie expérience de la pédagogie : le dire simplement.\n• Le positionnement change : le devoir de réserve et la dignité de la fonction concernent aussi l'expression publique en ligne.\n• On n'y fait jamais paraître d'élèves, on n'y raconte pas sa classe, et on se renseigne auprès de sa hiérarchie avant de poursuivre, surtout si l'activité rapporte de l'argent.\n\n**Nuance.** Il ne s'agit pas de renoncer à toute expression. Il s'agit de séparer ce qui relève du professeur, du créateur et de la personne privée, en sachant que les élèves, eux, ne feront pas toujours la différence.\n\n**Relance possible du jury.** « Vos élèves découvrent une ancienne vidéo que vous regrettez. Comment réagissez-vous ? »\n:::\n\n### Égalité et respect\n\n:::question Les filles sont moins nombreuses que les garçons dans les filières scientifiques. Que peut faire un professeur de mathématiques ?\n**Pistes.**\n• Observer sa propre pratique : qui est interrogé, sur quoi, avec quels encouragements ?\n• Citer des mathématiciennes en disant **ce qu'elles ont fait**. Ada Lovelace a décrit un programme de calcul des nombres de Bernoulli pour la machine de Babbage. Emmy Noether a transformé l'algèbre.\n• Accompagner l'orientation : dire à une élève qu'elle a le niveau, précisément et par écrit.\n\n**Nuance.** Le professeur n'est pas la seule cause ni la seule solution : la famille, les représentations et l'offre de formation comptent aussi. Attention à ne pas créer un nouveau stéréotype en voulant bien faire, par exemple en présentant ces femmes comme des exceptions.\n\n**Relance possible du jury.** « Un élève dit que les maths, c'est pour les garçons. Quelle est votre première phrase ? »\n:::\n\n:::question Un ou une de vos élèves subit des moqueries sur son apparence physique. Comment réagissez-vous ?\n**Pistes.**\n• Sur le moment : arrêter les moqueries par une phrase brève et ferme, sans exposer davantage l'élève visé.\n• Après le cours : écouter l'élève seul à seul, prendre sa parole au sérieux, ne pas promettre le secret.\n• Ensuite : en parler au CPE et au professeur principal. Si les faits se répètent, il peut s'agir de harcèlement, et un protocole existe.\n\n**Nuance.** Une moquerie isolée n'est pas du harcèlement, mais elle n'est jamais anodine : c'est la répétition que vous ne voyez pas forcément. Il faut aussi penser aux auteurs et aux témoins, qui sont des élèves à éduquer.\n\n**Relance possible du jury.** « L'élève vous dit que ce n'est pas grave et vous demande de ne rien faire. Que décidez-vous ? »\n:::\n\n:::question Traiter tous les élèves de la même façon, est-ce être juste ?\n**Pistes.**\n• Même règle pour tous : mêmes critères de notation, même respect, même exigence.\n• Mais des aides différentes : un temps supplémentaire ou un énoncé agrandi ne donnent pas un avantage, ils lèvent un obstacle.\n• Expliquer ces choix à la classe évite le sentiment d'injustice, sans dévoiler la situation d'un élève.\n\n**Nuance.** Aider davantage certains élèves ne doit pas conduire à attendre moins d'eux. Baisser l'exigence en silence, c'est aussi une injustice.\n\n**Relance possible du jury.** « Un élève vous reproche d'aider toujours les mêmes. Que lui répondez-vous ? »\n:::\n\n### Le métier et l'épanouissement des élèves\n\n:::question Un ou une élève ne demande en vœux d'orientation que des établissements proches de son domicile. Quel échange engagez-vous ?\n**Pistes.**\n• Écouter d'abord, sans juger : transport, coût, famille, peur de l'inconnu, ou simple manque d'information ?\n• Élargir : montrer d'autres formations, parler de l'internat, des aides, des journées portes ouvertes, mettre en contact avec d'anciens élèves.\n• Travailler avec le professeur principal, le psychologue de l'Éducation nationale et la famille.\n\n**Nuance.** Rester près de chez soi peut être un choix réfléchi. Le rôle du professeur est de s'assurer que ce choix est **libre et informé**, pas de décider à la place de l'élève.\n\n**Relance possible du jury.** « Ses parents refusent qu'elle parte. Jusqu'où allez-vous ? »\n:::\n\n:::question Faut-il supprimer les notes ?\n**Pistes.**\n• Demander à quoi sert l'évaluation : situer l'élève, l'aider à progresser, informer la famille, orienter. Une note seule ne remplit pas toutes ces fonctions.\n• Des commentaires précis et des critères annoncés à l'avance aident plus qu'un nombre.\n• En mathématiques, distinguer l'erreur de calcul, l'erreur de raisonnement et l'absence de réponse change la suite du travail.\n\n**Nuance.** Supprimer les notes ne supprime pas la comparaison entre élèves, ni les examens. L'enjeu est peut-être moins l'outil que l'usage qu'on en fait.\n\n**Relance possible du jury.** « Un élève a 4 à chaque contrôle depuis la rentrée. Que changez-vous au prochain ? »\n:::\n\n:::question « À quoi ça sert, les maths ? » Que répondez-vous à un élève qui vous le demande ?\n**Pistes.**\n• Des usages : lire un graphique, comprendre un prêt, un sondage ou un test médical.\n• Une formation : apprendre à justifier, à chercher, à accepter de se tromper.\n• Un plaisir et une culture : une belle preuve ou une énigme n'ont pas à être utiles pour compter.\n\n**Nuance.** Souvent, l'élève ne demande pas une liste d'applications. Il dit « je n'y arrive pas » ou « je m'ennuie ». La meilleure réponse est parfois une autre question.\n\n**Relance possible du jury.** « Et si l'élève répond qu'il n'aura jamais besoin d'une racine carrée ? »\n:::\n\n:::question L'École peut-elle agir pour la transition écologique sans faire la morale aux élèves ?\n**Pistes.**\n• Oui, en faisant étudier des données : consommation d'énergie, évolution en pourcentage, ordres de grandeur.\n• En faisant agir : éco-délégués, projets de l'établissement, travail entre disciplines.\n• En laissant les élèves débattre des solutions : le professeur apporte des faits et garde sa neutralité sur les choix politiques.\n\n**Nuance.** Certains élèves sont inquiets pour l'avenir. Il faut entendre cette inquiétude, sans l'aggraver ni la balayer. Et un geste individuel ne remplace pas une décision collective : les deux échelles se discutent.\n\n**Relance possible du jury.** « Un parent vous accuse de faire de la politique en cours de mathématiques. Comment lui répondez-vous ? »\n:::"
        }
      ],
      "keyTheorem": {
        "title": "Neutralité de l'agent public et liberté de conscience des élèves",
        "statement": "**Le professeur**, agent public, est tenu à l'obligation de neutralité dans l'exercice de ses fonctions, et les exerce dans le respect du principe de laïcité. Il s'abstient notamment de manifester ses opinions religieuses, traite de façon égale toutes les personnes et respecte leur liberté de conscience et leur dignité (statut général des fonctionnaires, dispositions introduites par la loi du 20 avril 2016 et reprises dans le Code général de la fonction publique).\n\n**Les élèves**, usagers du service public, ne sont pas soumis à cette obligation de neutralité. Leur liberté de conscience est protégée, dans les limites fixées par la loi du 15 mars 2004 et par le règlement intérieur.",
        "proof": "1. **Fondement constitutionnel.** La République est laïque (article 1er de la Constitution). L'État et ses services sont neutres, ce qui s'impose à ceux qui les font fonctionner. Chaque usager est ainsi traité sans considération de ses convictions.\n\n2. **Fondement législatif.** Le statut général des fonctionnaires énonce l'obligation de neutralité et le respect de la laïcité. Le Code de l'éducation confie à l'école la mission de faire partager les valeurs de la République (article L. 111-1).\n\n3. **Jurisprudence administrative.** Par son avis du 3 mai 2000, le Conseil d'État a indiqué que le principe de laïcité fait obstacle à ce que les agents du service public de l'enseignement manifestent leurs croyances religieuses dans l'exercice de leurs fonctions, qu'ils enseignent ou non.\n\n4. **Asymétrie entre agents et usagers.** Les élèves ne sont pas des agents publics. Avant 2004, le Conseil d'État (avis du 27 novembre 1989) admettait le port de signes religieux par les élèves, sauf pression, prosélytisme ou trouble.\nCet avis est dépassé pour les élèves des écoles, collèges et lycées publics : la loi du 15 mars 2004 (article L. 141-5-1 du Code de l'éducation) a interdit les signes et tenues manifestant ostensiblement une appartenance religieuse, après un dialogue avec l'élève.\n\n5. **Conséquences pour la classe.** Le professeur peut traiter des faits religieux ou historiques comme objets de savoir, mais ne prend pas parti. Il distingue ce qui relève du savoir, établi par la démonstration et l'argumentation, de ce qui relève de la croyance, qui appartient à chacun.\n\n6. **Limites et prudence.** Les parents d'élèves sont des usagers, pas des agents publics. Celui qui accompagne une sortie n'est donc pas soumis à la neutralité (étude du Conseil d'État du 19 décembre 2013). Le prosélytisme lui est interdit, et une restriction reste possible au cas par cas, si l'ordre public ou le bon fonctionnement du service l'exige.\nLa règle change pour un parent qui participe, dans les locaux scolaires, à une activité comparable à celle d'un enseignant : il est tenu à la neutralité (cour administrative d'appel de Lyon, 23 juillet 2019). Le candidat ne tranche pas seul ces questions : la décision revient au chef d'établissement."
      },
      "developments": [
        "**Mise en situation d'enseignement.** En cours de probabilités, un élève déclare que le hasard n'existe pas et refuse l'exercice au nom de ses convictions.\n\n:::demonstration Éléments de réponse\n1. Expliquer qu'une probabilité est un outil de modélisation, et non une thèse sur le monde.\n2. Rappeler que les programmes s'imposent à tous, sans humilier l'élève, et poursuivre le cours.\n3. Reprendre l'échange individuellement, et informer l'équipe si le refus persiste.\n:::",
        "**Mise en situation de vie scolaire.** Un élève confie être la cible de moqueries répétées sur un réseau social de la part de camarades de la classe.\n\n:::demonstration Éléments de réponse\n1. Écouter et prendre la parole au sérieux. Ne pas promettre le secret.\n2. Informer sans délai le conseiller principal d'éducation et le chef d'établissement, qui mettent en œuvre le protocole de traitement du harcèlement.\n3. Savoir que, depuis la loi du 2 mars 2022, le harcèlement scolaire constitue un délit.\n:::",
        "**Mise en situation d'évaluation et d'inclusion.** Un élève bénéficiant d'un plan d'accompagnement personnalisé demande les aménagements prévus lors d'un devoir surveillé.\n\n:::demonstration Éléments de réponse\n1. Les aménagements pédagogiques prévus par le plan (Code de l'éducation, articles L. 311-7 et D. 311-13) s'imposent à l'enseignant.\n2. Les appliquer sans les commenter devant la classe, en lien avec le professeur principal. Expliquer que l'équité n'est pas l'uniformité.\n3. Ne pas confondre avec les aménagements des **examens** (temps majoré, secrétaire), qui font l'objet d'une demande et d'une décision distinctes. Pour un élève en situation de handicap, le projet personnalisé de scolarisation relève de l'article L. 112-2.\n:::",
        "**Question de motivation.** Expliquer pourquoi devenir professeur de mathématiques, en reliant son parcours à une conception argumentée du métier : transmission des savoirs, exigence, accompagnement de tous les élèves, travail en équipe. Un exemple concret vaut mieux que la récitation du référentiel.",
        "**Transition écologique (thème de l'entretien au concours bac + 3).** L'éducation à l'environnement et au développement durable est une mission de l'École (Code de l'éducation, article L. 312-19), portée par toutes les disciplines.\n• **En mathématiques** : données réelles (séries de températures, consommations d'énergie, pourcentages d'évolution, modèles d'évolution exponentielle) et esprit critique face aux chiffres (source, méthode de mesure, ordre de grandeur, ce qu'une série permet ou non de conclure).\n• **Neutralité** : elle porte sur les opinions, pas sur les savoirs. La hausse des températures mesurée est un constat ; les choix collectifs pour y répondre relèvent du débat citoyen, sur lequel le professeur ne prend pas parti.\n• **Dans l'établissement** : projets interdisciplinaires, éco-délégués, démarche de développement durable.\n• **Entraînement** : cas « Des données climatiques contestées en classe » et DS associé.",
        "**Épanouissement de l'élève (thème de l'entretien au concours bac + 3).** La formation scolaire « favorise l'épanouissement de l'enfant » (Code de l'éducation, article L. 111-2), et le service public reconnaît que tous les enfants partagent la capacité d'apprendre et de progresser (article L. 111-1).\n• **En classe de mathématiques** : un climat où l'erreur sert à apprendre, une évaluation qui renseigne l'élève sur ses progrès (critères explicites, évaluation formative), l'attention à l'anxiété face aux mathématiques, la vigilance face au harcèlement.\n• **Avec les autres** : professeur principal, conseiller principal d'éducation, infirmier, psychologue de l'Éducation nationale, assistant de service social.\n• **Entraînement** : cas de l'élève qui se dit « nulle en maths » et DS associé.",
        "**Projection dans le métier (thème de l'entretien au concours bac + 3, distinct de la motivation).** Le jury attend une vision réaliste des premières années.\n• Formation après le concours, accompagnement par un tuteur, titularisation.\n• Des besoins de formation identifiés avec précision : gestion de classe, différenciation, évaluation.\n• La place que vous vous donnez dans l'équipe et dans l'établissement, et la formation continue tout au long de la carrière.\n• Le cadre : la compétence 14 du référentiel de 2013 (« S'engager dans une démarche individuelle et collective de développement professionnel »). Il s'agit de savoir analyser sa pratique et de s'appuyer sur les collègues, l'inspection et la formation.\n• **Entraînement** : QCM « Se projeter dans le métier devant le jury » et DS associé."
      ],
      "juryTips": [
        "N'opposez pas laïcité et liberté. La laïcité garantit la liberté de conscience de chacun et l'égalité de tous ; elle impose la neutralité à l'État et à ses agents, non aux élèves en tant que tels.",
        "Ne citez que des textes dont vous êtes sûr. Un numéro d'article erroné ou une jurisprudence approximative dessert davantage qu'une réponse fondée sur les principes (Constitution, article L. 111-1, loi de 2004, statut de fonctionnaire, référentiel de 2013).",
        "Les numéros de fiches cités dans les exercices renvoient au Vademecum « La laïcité à l'École » dans sa version de mars 2024. La numérotation peut changer d'une édition à l'autre : vérifiez la version en ligne avant de citer un numéro.",
        "Ne présentez pas une réponse solitaire. Situez votre action dans une équipe (professeur principal, conseiller principal d'éducation, chef d'établissement, personnels sociaux et de santé) et connaissez les circuits de signalement.",
        "Le dialogue avec l'élève et sa famille précède la procédure disciplinaire, mais il vise la compréhension de la règle et non sa négociation.",
        "Reliez les situations à la discipline : distinguer conjecture et preuve, garder l'esprit critique face aux chiffres et aux statistiques, cela contribue à la formation du citoyen. Illustrez-le par un exemple de classe.",
        "Écoutez les relances et appuyez-vous dessus. Changer d'avis en cours d'échange, en disant pourquoi, est une force. Citer un nom, comme celui d'une mathématicienne, sans pouvoir dire ce qu'elle a fait affaiblit au contraire votre propos."
      ],
      "recap": [
        "35 minutes sans préparation : 5 min de présentation, 10 min d'échange, 20 min d'entretien.",
        "Laïcité : l'État est neutre, les citoyens sont libres de croire ou de ne pas croire.",
        "La neutralité s'impose au professeur, pas aux élèves ; la loi de 2004 interdit aux élèves du public les signes ostensibles.",
        "Devant une situation : analyser, agir avec calme, ne pas rester seul, protéger le mineur en danger.",
        "Présentation : des idées clés dans un ordre logique, une expérience précise, aucun texte récité.",
        "Question ouverte : préciser, proposer, nuancer, conclure provisoirement. Il n'y a pas de réponse type.",
        "Un principe bien formulé vaut mieux qu'un article cité au hasard."
      ]
    },
    {
      "id": "capes-oral2-cas",
      "num": "Oral 2 – Cas",
      "title": "Épreuve d'entretien : études de cas en trois étapes (règle de droit, réaction immédiate, action durable)",
      "domain": "Éthique & Laïcité",
      "level": "CAPES — épreuve d'entretien (oral 2)",
      "intro": "Le jury décrit une scène : un élève refuse un travail, un parent s'emporte, une élève se confie. Que faites-vous ? Il n'attend pas un juriste. Il cherche un adulte calme, qui connaît la règle, protège les élèves et ne reste pas seul.\n\n**Le fil conducteur de la fiche :** répondre toujours dans le même ordre. D'abord la **règle** qui fonde l'action, puis la **réaction** immédiate dans la classe, enfin l'action **durable** menée en équipe. Les études de cas de ce chapitre font travailler ces trois temps.",
      "prerequis": [
        {
          "id": "capes-oral2",
          "pour": "le format de l'épreuve, le cadre institutionnel et les questions ouvertes : à lire d'abord"
        }
      ],
      "prerequisites": [
        "Avoir travaillé le chapitre « Épreuve d'entretien : éthique professionnelle, laïcité et valeurs de la République ». Au concours bac + 3, l'entretien de 20 minutes comporte deux questions, et l'une des deux intègre une mise en situation. Au concours bac + 5, il comporte deux mises en situation.",
        "Connaître les grands textes : article 1er de la Constitution, loi du 9 décembre 1905, article L. 111-1 du Code de l'éducation, article L. 141-5-1 (loi du 15 mars 2004), obligations des agents publics (articles L. 121-1 et L. 121-2 du Code général de la fonction publique).",
        "Connaître les acteurs de l'établissement : chef d'établissement, conseiller principal d'éducation, professeur principal, infirmier, assistant de service social, médecin scolaire, équipe académique Valeurs de la République.",
        "Connaître les circuits de signalement : application Faits établissement, information préoccupante à la cellule départementale, saisine du procureur de la République, protocole pHARe, protection fonctionnelle."
      ],
      "plan": [
        {
          "part": "I. Nommer la règle de droit",
          "content": "Avant d'agir, on **qualifie** la situation : quel principe est en jeu, et quel texte l'exprime ? Les principes les plus fréquents sont la laïcité, la neutralité, l'égalité, l'assiduité, la protection de l'enfance et la sécurité.\n\n:::attention Ne citer que des textes dont on est sûr\nÀ défaut, énoncez le principe avec précision. « Les élèves ont une obligation d'assiduité » suffit ; un numéro d'article faux vous dessert.\n:::\n\n:::propriete À qui la règle s'applique-t-elle ?\n\n| Personne | Neutralité religieuse | Signes religieux ostensibles |\n|:---|:---|:---|\n| Professeur, agent public | oui, dans l'exercice de ses fonctions | interdits, comme toute manifestation de ses convictions |\n| Élève d'une école, d'un collège ou d'un lycée public | non | interdits par l'article L. 141-5-1 |\n| Parent accompagnateur d'une sortie | non, en principe | l'article L. 141-5-1 ne s'applique pas ; le prosélytisme est interdit |\n| Parent qui anime en classe une activité comparable à celle d'un enseignant | oui, pendant cette activité | il s'abstient d'en porter |\n| Autre intervenant extérieur | selon sa mission ; ni prosélytisme ni propagande | restriction possible, justifiée au cas par cas |\n:::\n\n:::question Un élève majeur de terminale porte un signe religieux ostensible. Son âge change-t-il la règle ?\nNon. L'article L. 141-5-1 vise les élèves des écoles, collèges et lycées publics, sans distinction d'âge. Sa majorité peut changer d'autres choses, comme le destinataire de certaines informations, mais pas cette règle.\n:::"
        },
        {
          "part": "II. Réagir sur le moment",
          "content": ":::methode Cinq réflexes\n1. **Protéger** les élèves, avant tout.\n2. **Faire cesser** le trouble, sans humilier personne.\n3. **Rappeler la règle**, sans ouvrir de débat sur les croyances.\n4. **Poursuivre le cours** quand c'est possible, et proposer d'en reparler après.\n5. **Alerter** sans délai la personne compétente, le plus souvent le chef d'établissement ou le CPE.\n:::\n\n:::attention Trois choses à ne pas faire\n• Mener une enquête soi-même.\n• Négocier une règle.\n• Promettre le secret à un élève qui révèle une situation de danger.\n:::\n\n:::exemple Des phrases qui aident\n• « Je t'écoute. Je ne peux pas te promettre de garder cela pour moi, mais je vais chercher de l'aide avec toi. »\n• « Nous en parlerons à la fin de l'heure. Pour l'instant, le travail continue. »\n• « Cette remarque blesse quelqu'un, elle s'arrête là. »\n:::\n\n:::question Une élève vous demande de promettre le secret avant de vous parler. Que répondez-vous ?\nJe ne promets pas, et je lui dis pourquoi : si elle est en danger, je dois prévenir des personnes capables de la protéger. Je lui dis aussi à qui je parlerai, et que je resterai présent. Une promesse trahie romprait sa confiance bien plus sûrement.\n:::"
        },
        {
          "part": "III. Agir dans la durée",
          "content": "Pour régler le problème durablement, le professeur passe le relais à l'équipe et aux circuits prévus. Il laisse une **trace écrite factuelle** : ce qu'il a vu et entendu, sans interprétation.\n\n| Situation | Relais principal |\n|:---|:---|\n| Contestation, refus de travail, tenue, absences | professeur principal, CPE, chef d'établissement, dialogue avec la famille |\n| Harcèlement entre élèves | chef d'établissement et CPE, protocole pHARe |\n| Mineur en danger ou en risque de l'être | information préoccupante à la cellule départementale ; en cas de violences révélées ou de danger grave et immédiat, procureur de la République |\n| Atteinte à la laïcité | chef d'établissement, équipe académique Valeurs de la République |\n| Agent menacé ou injurié | chef d'établissement, protection fonctionnelle |\n| Santé, handicap | infirmier, médecin scolaire, plans et projets d'accompagnement |\n\n:::propriete Punir ou sanctionner : qui décide ?\n• **Punition scolaire** (devoir supplémentaire, retenue, exclusion ponctuelle d'un cours) : le professeur peut la donner, dans le cadre du règlement intérieur.\n• **Procédure disciplinaire** : le chef d'établissement l'engage, pas le professeur. Il y est tenu dans certains cas, par exemple une violence verbale envers un personnel, un harcèlement ou une atteinte grave à la laïcité (article R. 421-10 du Code de l'éducation).\n• **Exclusion définitive de l'établissement** : seul le conseil de discipline peut la prononcer.\n:::\n\nLe professeur contribue ensuite au **suivi** de l'élève et à la **prévention** : formation, consignes partagées, travail pédagogique sur les valeurs de la République.\n\n:::question Faut-il toujours prévenir la famille ?\nNon. C'est la règle pour un problème de travail ou de comportement. Mais si un élève dénonce des violences **à la maison**, contacter la famille peut l'exposer. On transmet l'information par les circuits de protection de l'enfance, et on laisse les services compétents décider.\n:::"
        }
      ],
      "keyTheorem": {
        "title": "La démarche en trois temps",
        "statement": "Face à une mise en situation, une réponse complète articule trois temps : la **règle de droit** qui fonde l'action, la **réaction immédiate** du professeur dans la classe, puis l'**action menée en équipe** pour régler durablement la situation.\n\nChacun des trois temps est nécessaire. Une règle exacte sans geste professionnel, ou un bon réflexe sans suite institutionnelle, laisse la réponse incomplète.",
        "proof": "1. **Qualifier.** Nommer le principe en jeu et le texte qui l'exprime, en précisant à qui il s'applique. Une erreur de qualification entraîne une réponse fausse : par exemple, appliquer la loi de 2004 à un parent ou à un candidat libre.\n\n2. **Réagir.** Protéger les élèves, faire cesser le trouble sans humilier, ne pas débattre des croyances, ne pas enquêter, alerter la personne compétente.\n\n3. **Traiter dans la durée.** Laisser une trace écrite. Passer par les circuits prévus : chef d'établissement, CPE, personnels sociaux et de santé, procureur, cellule départementale, protocole pHARe. Associer la famille lorsque l'intérêt de l'élève le permet. Assurer enfin le suivi et la prévention."
      },
      "developments": [
        "**Exemple de réponse construite en trois temps.** Un élève refuse un exercice de probabilités au nom de ses convictions.\n• **Règle** : obligation d'assiduité (articles L. 511-1 et R. 511-11 du Code de l'éducation) et article L. 511-2 sur la liberté d'expression.\n• **Réaction** : expliquer que modéliser le hasard n'est ni jouer ni affirmer une thèse, rappeler l'obligation de travail sans humilier, poursuivre.\n• **Action durable** : information du professeur principal et du chef d'établissement, dialogue avec la famille, réponse graduée en cas de refus persistant.",
        "**Les erreurs qui coûtent le plus devant le jury.**\n• Promettre le secret à un élève qui révèle un danger.\n• Enquêter soi-même.\n• Contacter la famille d'un élève qui dénonce des violences à la maison.\n• Négocier une règle.\n• Régler seul, devant les élèves, un manquement d'un collègue.",
        "**Urgence ou temps du dialogue ?**\n• **Urgence** : danger grave et immédiat, alerte de mise en sûreté, malaise. On agit sans délai.\n• **Temps du dialogue** : contestation, tenue, absences. On rappelle la règle, puis on confie la situation au chef d'établissement.",
        "**S'entraîner avec les cas de ce chapitre.** Lisez l'énoncé, puis répondez à voix haute en trois minutes, une minute par temps. Comparez ensuite avec le corrigé. Notez ce qui manquait : la règle, le geste, ou la suite."
      ],
      "juryTips": [
        "Annoncez votre démarche : « je vais d'abord rappeler le cadre, puis dire ce que je fais sur le moment, enfin comment la situation se traite dans la durée ». Restez souple : si le jury vous interrompt, répondez à sa question.",
        "Dans le premier temps, un principe bien formulé vaut mieux qu'un numéro d'article incertain.",
        "Dans le deuxième temps, insistez sur la protection des élèves et le calme de l'adulte ; dans le troisième, sur le travail en équipe et la trace écrite.",
        "Pensez à l'élève jusqu'au bout : la réponse inclut son suivi, et il ne doit jamais subir les conséquences du comportement de ses parents.",
        "Le jury n'attend pas une connaissance exhaustive du système éducatif. Dire « je me renseignerais auprès du CPE » est une bonne réponse quand vous ne savez pas."
      ],
      "recap": [
        "Trois temps : la règle, la réaction immédiate, l'action durable en équipe.",
        "La neutralité s'impose aux agents, l'article L. 141-5-1 aux élèves du public ; pas aux parents accompagnateurs.",
        "Sur le moment : protéger, faire cesser, rappeler la règle, poursuivre, alerter.",
        "Jamais : promettre le secret, enquêter, négocier la règle, humilier.",
        "Ensuite : écrit factuel, chef d'établissement, CPE, circuits de protection, suivi de l'élève.",
        "Un principe bien formulé vaut mieux qu'un numéro d'article incertain."
      ]
    }
  ];

  const LECON_VOIE_NOTE = "Voie et format : le plan et les développements de cette fiche suivent le format de la leçon de la voie bac + 5 et du troisième concours (2 h 30 de préparation, puis 1 h : plan 20 min, développement 10 min, entretien 30 min).\nEn voie bac + 3, la première épreuve d'admission (2 h 30 de préparation, puis 1 h : exposé 20 min, échange 40 min) part de la résolution d'un exercice, puis de la notion en jeu et des notions connexes : voir la variante « exercice puis notion » dans les développements de cette fiche.";
  CAPES_LESSONS.forEach((lesson) => {
    if (/^capes-1[1-5]$/.test(lesson.id)) lesson.prerequisites.unshift(LECON_VOIE_NOTE);
  });

  const CAPES_CHAPTERS = CAPES_LESSONS.map((lesson) => {
    let domain = 'analyse';
    if (lesson.id === 'capes-oral2' || (lesson.domain && lesson.domain.includes('Éthique'))) domain = 'oral2';
    else if (lesson.domain.includes('Algèbre')) domain = 'algebre';
    else if (lesson.domain.includes('Géométrie')) domain = 'geometrie';
    else if (lesson.domain.includes('Probabilités')) domain = 'probas';
    else if (lesson.domain.includes('Arithmétique')) domain = 'arithmetique';

    return {
      id: lesson.id,
      level: 'capes',
      domain: domain,
      domainName: lesson.domain,
      folder: lesson.id,
      complement: !!lesson.complement,
      num: lesson.num,
      title: lesson.title,
      shortTitle: lesson.title.split(':')[0].trim(),
      icon: lesson.id.startsWith('capes-oral2') ? 'scale' : 'award',
      badge: lesson.id.startsWith('capes-oral2') ? 'Épreuve d\'Admission' : 'Candidat Admissible',
      color: lesson.id.startsWith('capes-oral2') ? '#ec4899' : '#8b5cf6',
      description: lesson.plan.map(p => p.part).join(' • '),
      skills: lesson.prerequisites
    };
  });

  // =========================================================================
  // 2. EXERCICES D'ENTRAÎNEMENT CAPES (Paliers 1 à 4)
  // =========================================================================

  const CAPES_EXERCISES = {
    'capes-01': [
      {
        id: 'capes-01-1',
        chapterId: 'capes-01',
        tier: 1,
        title: "Dimension de l'espace des solutions d'une EDO linéaire scalaire d'ordre n",
        statement: "Soit $I \\subset \\mathbb{R}$ un intervalle et $(E) : y^{(n)} + a_{n-1}(t)y^{(n-1)} + \\dots + a_0(t)y = 0$ une équation différentielle linéaire homogène d'ordre $n$, où les coefficients $a_k$ sont continus sur $I$. Quelle est la dimension de l'espace vectoriel $\\mathcal{S}_H$ de ses solutions sur $I$ ?",
        type: "mcq",
        options: [
          "$\\dim(\\mathcal{S}_H) = n$",
          "$\\dim(\\mathcal{S}_H) = 1$",
          "$\\dim(\\mathcal{S}_H) = n+1$",
          "$\\dim(\\mathcal{S}_H) = +\\infty$"
        ],
        explanations: [
          "",
          "C'est le cas d'une équation d'ordre $1$. Pour $y'' + y = 0$, $\\cos$ et $\\sin$ sont déjà deux solutions indépendantes.",
          "Pour $y' = y$, les solutions sont les $t \\mapsto Ce^t$ : combien de constantes libres ? Comptez les conditions initiales à fixer en $t_0$ : $y$ et ses dérivées, jusqu'à quel ordre ?",
          "Il y a bien une infinité de solutions, mais la dimension compte les solutions indépendantes : une solution est déterminée par un nombre fini de conditions initiales en $t_0$."
        ],
        correctIndex: 0,
        answer: "$\\dim(\\mathcal{S}_H) = n$",
        hint1: "Penser au théorème de Cauchy-Lipschitz linéaire et à l'application linéaire associant à une solution la donnée de ses dérivées en un point $t_0$.",
        solution: "D'après le théorème de Cauchy-Lipschitz linéaire, pour tout $t_0 \\in I$, l'application d'évaluation initiale $\\Phi : \\mathcal{S}_H \\to \\mathbb{R}^n$, $y \\mapsto (y(t_0), y'(t_0), \\dots, y^{(n-1)}(t_0))$ est un isomorphisme vectoriel. Par conséquent, $\\dim(\\mathcal{S}_H) = \\dim(\\mathbb{R}^n) = n$."
      },
      {
        id: 'capes-01-2',
        chapterId: 'capes-01',
        tier: 2,
        title: "Wronskien de deux solutions et formule de Liouville",
        statement: "Soit $(y_1, y_2)$ un système fondamental de solutions sur $\\mathbb{R}$ de l'équation $y'' + \\frac{2t}{1+t^2}\\,y' + q(t)\\,y = 0$, où $q$ est continue, et soit $W = y_1y_2' - y_1'y_2$ son wronskien. On suppose $W(0) = 10$. Calculer $W(2)$.",
        type: "exact",
        answer: "2",
        hint1: "Dérivez $W$ et remplacez $y_1''$ et $y_2''$ à l'aide de l'équation : vous obtenez une équation linéaire d'ordre 1 vérifiée par $W$.",
        hint2: "On a $W' = -\\frac{2t}{1+t^2}\\,W$, et $t \\mapsto \\ln(1+t^2)$ est une primitive de $\\frac{2t}{1+t^2}$. Écrivez $W(t)$ en fonction de $W(0)$, puis évaluez en $t = 2$.",
        solution: "En dérivant, $W' = y_1y_2'' - y_1''y_2$. L'équation donne $y_i'' = -p\\,y_i' - q\\,y_i$ avec $p(t) = \\frac{2t}{1+t^2}$, et les termes en $q$ se compensent : $W' = -p\\,W$ (formule de Liouville). Donc $W(t) = W(0)\\exp\\left(-\\int_0^t p(s)\\,ds\\right) = \\frac{10}{1+t^2}$. Ainsi $W(2) = \\frac{10}{5} = 2$."
      },
      {
        id: 'capes-01-3',
        chapterId: 'capes-01',
        tier: 3,
        title: "Phénomène de résonance pour un oscillateur forcé non amorti",
        statement: "On considère le problème $y'' + 9y = 12\\cos(3t)$, $y(0) = 0$, $y'(0) = 3$. Sa solution s'écrit $y(t) = (\\alpha + \\beta t)\\sin(3t)$. Déterminer le couple $(\\alpha ; \\beta)$, à saisir sous la forme $(a;b)$.",
        type: "exact",
        answer: "(1;2)",
        hint1: "Calculez $y'$ et $y''$ pour la forme proposée, reportez dans l'équation pour trouver $\\beta$, puis utilisez la condition sur $y'(0)$.",
        hint2: "Pour cette forme, le calcul donne $y'' + 9y = 6\\beta\\cos(3t)$. Identifiez $\\beta$, puis exprimez $y'(0)$ en fonction de $\\alpha$.",
        solution: "On a $y' = 3\\alpha\\cos(3t) + \\beta\\sin(3t) + 3\\beta t\\cos(3t)$ et $y'' = -9\\alpha\\sin(3t) + 6\\beta\\cos(3t) - 9\\beta t\\sin(3t)$. Donc $y'' + 9y = 6\\beta\\cos(3t)$, d'où $6\\beta = 12$ et $\\beta = 2$. La condition $y(0) = 0$ est vérifiée, et $y'(0) = 3\\alpha = 3$ donne $\\alpha = 1$. La solution est $y(t) = (1 + 2t)\\sin(3t)$ : le terme en $t\\sin(3t)$, non borné, traduit la résonance, car la pulsation du second membre égale la pulsation propre."
      },
      {
        id: 'capes-01-4',
        chapterId: 'capes-01',
        tier: 4,
        title: "Stabilité asymptotique globale d'un système linéaire autonome",
        statement: "Soit le système différentiel $Y' = AY$ dans $\\mathbb{R}^n$, où $A \\in \\mathcal{M}_n(\\mathbb{R})$. À quelle condition nécessaire et suffisante sur les valeurs propres de $A$ l'origine $0$ est-elle un équilibre globalement asymptotiquement stable (c'est-à-dire $\\lim_{t \\to +\\infty} Y(t) = 0$ pour toute condition initiale) ?",
        type: "mcq",
        options: [
          "Toutes les valeurs propres de A (complexes) ont une partie réelle strictement négative",
          "Toutes les valeurs propres de A sont réelles, et chacune d'elles est négative ou nulle",
          "Le déterminant de A est strictement négatif, quelle que soit la dimension n",
          "La trace de A, somme des valeurs propres, est strictement négative"
        ],
        explanations: [
          "",
          "Avec la valeur propre $0$, permise ici, une solution peut être constante et non nulle. Et la stabilité n'exclut pas des valeurs propres non réelles, comme $-1 \\pm i$.",
          "Pour $A = -I_2$, toutes les solutions tendent vers $0$ et pourtant $\\det(A) = 1$. Le signe du déterminant ne renseigne pas sur chaque valeur propre.",
          "La condition est nécessaire, mais avec $A = \\mathrm{diag}(1, -2)$ la trace est négative et la solution $t \\mapsto (e^t, 0)$ ne tend pas vers $0$. Que faut-il demander à chaque valeur propre ?"
        ],
        correctIndex: 0,
        answer: "Toutes les valeurs propres de A (complexes) ont une partie réelle strictement négative",
        hint1: "Penser à la décomposition de Dunford ou à la réduction de Jordan : les composantes de $\\exp(tA)$ font intervenir des termes de la forme $t^k e^{\\lambda t}$.",
        solution: "Par décomposition de Jordan ou Dunford de $A$, les coefficients de la matrice résolvante $\\exp(tA)$ sont des combinaisons linéaires de fonctions de la forme $t^k e^{\\lambda t} = t^k e^{\\mathrm{Re}(\\lambda)t} e^{i \\mathrm{Im}(\\lambda)t}$ où $\\lambda \\in \\mathrm{Sp}(A)$ et $0 \\le k \\le n-1$. Ces termes tendent vers 0 quand $t \\to +\\infty$ si et seulement si $\\mathrm{Re}(\\lambda) < 0$ pour toute valeur propre $\\lambda$. Le système est donc asymptotiquement stable si et seulement si toutes les valeurs propres de $A$ sont de partie réelle strictement négative. Le critère de Routh-Hurwitz permet ensuite de vérifier cette condition sur les seuls coefficients du polynôme caractéristique, sans calculer les valeurs propres."
      }
    ],

    'capes-02': [
      {
        id: 'capes-02-1',
        chapterId: 'capes-02',
        tier: 1,
        title: "Dimension d'un sous-espace propre",
        statement: "Soit $A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$. Déterminer la dimension du sous-espace propre de $A$ associé à la valeur propre $1$.",
        type: "exact",
        answer: "2",
        hint1: "Le sous-espace propre associé à $1$ est le noyau de $A - I_3$. Utilisez le théorème du rang.",
        hint2: "Toutes les lignes de $A - I_3$ sont égales à $(1\\ 1\\ 1)$. Quel est son rang ?",
        solution: "$E_1(A) = \\ker(A - I_3)$, et $A - I_3$ est la matrice dont tous les coefficients valent $1$ : elle est de rang $1$. D'après le théorème du rang, $\\dim E_1(A) = 3 - 1 = 2$. Remarque : $A$ admet aussi la valeur propre $4$, de vecteur propre $(1, 1, 1)$, et la somme des dimensions vaut $3$, donc $A$ est diagonalisable."
      },
      {
        id: 'capes-02-2',
        chapterId: 'capes-02',
        tier: 2,
        title: "Polynôme annulateur et critère de diagonalisation",
        statement: "Soit $A \\in \\mathcal{M}_3(\\mathbb{R})$ telle que $A^3 - 3A + 2I_3 = 0$ et $\\mathrm{tr}(A) = 0$. Déterminer $\\det(A)$.",
        type: "exact",
        answer: "-2",
        hint1: "Toute valeur propre complexe de $A$ est racine d'un polynôme annulateur. Factorisez $X^3 - 3X + 2$, puis utilisez la trace, somme des valeurs propres comptées avec multiplicité.",
        hint2: "$X^3 - 3X + 2 = (X - 1)^2(X + 2)$. Si $a$ et $b$ sont les multiplicités de $1$ et $-2$ dans le polynôme caractéristique, alors $a + b = 3$ et $a - 2b = 0$.",
        solution: "$X^3 - 3X + 2 = (X - 1)^2(X + 2)$ annule $A$, donc le spectre complexe de $A$ est inclus dans $\\{1, -2\\}$. Soient $a$ et $b$ les multiplicités respectives dans le polynôme caractéristique : $a + b = 3$ et, par la trace, $a - 2b = 0$. Donc $a = 2$ et $b = 1$. Le déterminant est le produit des valeurs propres comptées avec multiplicité : $\\det(A) = 1^2 \\times (-2) = -2$. Une telle matrice existe, par exemple $\\mathrm{diag}(1, 1, -2)$."
      },
      {
        id: 'capes-02-3',
        chapterId: 'capes-02',
        tier: 3,
        title: "Décomposition de Dunford et calcul de l'exponentielle",
        statement: "**Pour aller plus loin** : la décomposition de Dunford et l'exponentielle de matrice ne sont pas traitées dans le cours de ce chapitre, et la première ne figure pas aux programmes des écrits.\nSoit $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{R})$. On pose $D = 2I_2$ et $N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Quelle est l'expression exacte de l'exponentielle $\\exp(tA)$ pour $t \\in \\mathbb{R}$ ?",
        type: "mcq",
        options: [
          "$\\exp(tA) = e^{2t} \\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}$",
          "$\\exp(tA) = e^{2t} \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
          "$\\exp(tA) = \\begin{pmatrix} e^{2t} & e^t \\\\ 0 & e^{2t} \\end{pmatrix}$",
          "$\\exp(tA) = e^{2t} \\begin{pmatrix} 1 & t^2/2 \\\\ 0 & 1 \\end{pmatrix}$"
        ],
        explanations: [
          "",
          "Cette matrice est $\\exp(tD)$ seule : la partie nilpotente $N$ a été oubliée. Que vaut $\\exp(tN)$ ?",
          "L'exponentielle d'une matrice ne se calcule pas coefficient par coefficient. En $t = 0$, cette formule ne donnerait d'ailleurs pas $I_2$.",
          "Le coefficient $\\frac{t^2}{2}$ est celui de $N^2$ dans la série, or $N^2 = 0$. Quel est le coefficient de $N$ ?"
        ],
        correctIndex: 0,
        answer: "$\\exp(tA) = e^{2t} \\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}$",
        hint1: "Comme $D$ et $N$ commutent ($DN = ND$), on a $\\exp(tA) = \\exp(tD)\\exp(tN)$. De plus, $N^2 = 0$ donc $\\exp(tN) = I_2 + tN$.",
        solution: "La décomposition de Dunford de $tA$ est $tA = tD + tN$ avec $D$ diagonalisable et $N$ nilpotente ($N^2 = 0$). Comme $D = 2I_2$ commute avec toute matrice, $\\exp(tA) = \\exp(tD)\\exp(tN) = (e^{2t}I_2)(I_2 + tN + \\frac{t^2}{2}N^2 + \\dots) = e^{2t}(I_2 + tN) = e^{2t} \\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}$."
      },
      {
        id: 'capes-02-4',
        chapterId: 'capes-02',
        tier: 4,
        title: "Endomorphismes cycliques et égalité des polynômes",
        statement: "**Pour aller plus loin** : la notion d'endomorphisme cyclique n'est qu'évoquée dans un développement du cours de ce chapitre et ne figure pas aux programmes des écrits.\nSoit $E$ un espace vectoriel de dimension $n \\ge 1$ sur $\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$ et $u \\in \\mathcal{L}(E)$. On dit que $u$ est cyclique s'il existe $x_0 \\in E$ tel que $(x_0, u(x_0), \\dots, u^{n-1}(x_0))$ soit une base de $E$. Laquelle des propriétés suivantes est équivalente à la cyclicité de $u$ ?",
        type: "mcq",
        options: [
          "$\\deg(\\pi_u) = n$, c'est-à-dire $\\pi_u = \\chi_u$",
          "Toutes les valeurs propres de $u$ sont nulles",
          "$u$ est diagonalisable",
          "La dimension de chaque sous-espace propre est supérieure ou égale à 2"
        ],
        explanations: [
          "",
          "Vous décrivez le spectre d'un endomorphisme nilpotent. L'endomorphisme nul a toutes ses valeurs propres nulles : est-il cyclique en dimension $2$ ?",
          "L'identité est diagonalisable, mais la famille $(x_0, u(x_0), \\dots)$ y répète toujours le même vecteur : elle n'est pas libre dès que $n \\ge 2$.",
          "La cyclicité empêche au contraire un sous-espace propre d'être de dimension $2$ : les vecteurs $x_0, u(x_0), \\dots$ rendent $u - \\lambda\\,\\mathrm{id}$ de rang au moins $n - 1$."
        ],
        correctIndex: 0,
        answer: "$\\deg(\\pi_u) = n$, c'est-à-dire $\\pi_u = \\chi_u$",
        hint1: "Si la famille $(u^k(x_0))_{0 \\le k \\le n-1}$ est libre, aucun polynôme non nul de degré $< n$ ne peut annuler $x_0$.",
        solution: "Si $u$ est cyclique avec vecteur générateur $x_0$, alors pour tout polynôme $P$ non nul de degré $\\le n-1$, $P(u)(x_0) \\ne 0$ car la famille $(x_0, \\dots, u^{n-1}(x_0))$ est libre, donc $\\deg(\\pi_u) \\ge n$. Comme $\\pi_u \\mid \\chi_u$ (théorème de Cayley-Hamilton) et $\\deg(\\chi_u) = n$, on en déduit $\\deg(\\pi_u) = n$ et, ces deux polynômes étant unitaires, $\\pi_u = \\chi_u$. Réciproquement, supposons $\\deg(\\pi_u) = n$. Pour tout diviseur unitaire strict $D$ de $\\pi_u$, on a $\\deg(D) < \\deg(\\pi_u)$, donc $D(u) \\ne 0$ et $\\ker D(u)$ est un sous-espace strict de $E$. Ces diviseurs sont en nombre fini et, $\\mathbb{K}$ étant infini, $E$ n'est pas réunion finie de sous-espaces stricts : il existe $x_0$ n'appartenant à aucun de ces noyaux. Le polynôme unitaire de plus petit degré annulant $x_0$ (c'est-à-dire $P$ tel que $P(u)(x_0) = 0$) divise $\\pi_u$ et n'en est pas un diviseur strict : il est égal à $\\pi_u$, de degré $n$. Aucun polynôme non nul de degré $\\le n-1$ n'annule donc $x_0$ : la famille $(x_0, \\dots, u^{n-1}(x_0))$ est libre, c'est une base de $E$."
      }
    ],

    'capes-03': [
      {
        id: 'capes-03-1',
        chapterId: 'capes-03',
        tier: 1,
        title: "Théorème de Dirichlet et valeur de la série de Fourier",
        statement: "Soit $f$ la fonction $2\\pi$-périodique, de classe $\\mathcal{C}^1$ par morceaux, définie par $f(x) = 1$ sur $]0 ; \\pi[$ et $f(x) = 3$ sur $]-\\pi ; 0[$. Quelle est la somme de sa série de Fourier au point $x = 0$ ?",
        type: "exact",
        answer: "2",
        hint1: "Appliquez le théorème de Dirichlet : en un point de discontinuité, la série converge vers la demi-somme des limites à gauche et à droite.",
        hint2: "Ici, $f(0^+) = 1$ et $f(0^-) = 3$.",
        solution: "$f$ est de classe $\\mathcal{C}^1$ par morceaux, donc le théorème de Dirichlet s'applique : la série de Fourier converge en $0$ vers $\\frac{f(0^+) + f(0^-)}{2} = \\frac{1 + 3}{2} = 2$. La somme ne dépend pas de la valeur éventuellement donnée à $f(0)$."
      },
      {
        id: 'capes-03-2',
        chapterId: 'capes-03',
        tier: 2,
        title: "Coefficients de Fourier d'une onde créneau",
        statement: "Soit $f$ la fonction $2\\pi$-périodique, impaire, définie sur $]0 ; \\pi[$ par $f(x) = 1$ et $f(0) = f(\\pi) = 0$. Quels sont ses coefficients de Fourier réels $b_n$ pour $n \\ge 1$ ?",
        type: "mcq",
        options: [
          "$b_n = \\frac{4}{\\pi n}$ si n est impair, $0$ sinon",
          "$b_n = \\frac{2}{\\pi n}$ pour tout entier n non nul",
          "$b_n = \\frac{(-1)^n}{\\pi n^2}$ pour tout entier n",
          "$b_n = 0$ pour tout n"
        ],
        explanations: [
          "",
          "La constante est celle du calcul, mais $\\cos(n\\pi)$ a été perdu en route. Que vaut $\\int_0^\\pi \\sin(nt)\\,dt$ pour $n = 2$ ?",
          "Des coefficients de l'ordre de $\\frac{1}{n^2}$ donneraient une série normalement convergente, donc une somme continue. Or $f$ a un saut en $0$.",
          "Ce sont les $a_n$ qui sont nuls, car $f$ est impaire. Pour $b_n$, le produit $f(t)\\sin(nt)$ est pair : calculez l'intégrale pour $n = 1$."
        ],
        correctIndex: 0,
        answer: "$b_n = \\frac{4}{\\pi n}$ si n est impair, $0$ sinon",
        hint1: "Comme $f$ est impaire, tous les $a_n$ sont nuls et $b_n = \\frac{2}{\\pi} \\int_0^\\pi f(t)\\sin(nt)\\,dt$.",
        hint2: "Sur $]0 ; \\pi[$, $f(t) = 1$ et une primitive de $\\sin(nt)$ est $-\\frac{\\cos(nt)}{n}$. Il reste à exprimer $\\cos(n\\pi)$ en distinguant $n$ pair et $n$ impair.",
        solution: "Par imparité de $f$, $a_n = 0$ pour tout $n$. Pour $b_n$ : $b_n = \\frac{2}{\\pi} \\int_0^\\pi 1 \\cdot \\sin(nt)\\,dt = \\frac{2}{\\pi n} (1 - \\cos(n\\pi)) = \\frac{2(1 - (-1)^n)}{\\pi n}$. Si $n = 2k$ est pair, $1 - (-1)^{2k} = 0$, d'où $b_{2k} = 0$. Si $n = 2k+1$ est impair, $1 - (-1)^{2k+1} = 2$, d'où $b_{2k+1} = \\frac{4}{\\pi(2k+1)}$."
      },
      {
        id: 'capes-03-3',
        chapterId: 'capes-03',
        tier: 3,
        title: "Somme alternée déduite du développement de x²",
        statement: "Soit $f$ la fonction $2\\pi$-périodique paire définie sur $[-\\pi ; \\pi]$ par $f(x) = x^2$. Son développement en série de Fourier est $f(x) = \\frac{\\pi^2}{3} + 4 \\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^2} \\cos(nx)$, valable pour tout réel $x$. En déduire la valeur de $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n+1}}{n^2}$.",
        type: "exact",
        answer: "π²/12",
        hint1: "Choisissez la valeur de $x$ qui fait apparaître $(-1)^n$ sans autre facteur dans le terme général.",
        hint2: "En $x = 0$, on a $\\cos(nx) = 1$ et $f(0) = 0$. Écrivez l'égalité obtenue et attention au signe de la somme demandée.",
        solution: "En $x = 0$ : $0 = \\frac{\\pi^2}{3} + 4\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^2}$. Donc $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n^2} = -\\frac{\\pi^2}{12}$ et, en changeant de signe, $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n+1}}{n^2} = \\frac{\\pi^2}{12}$. L'évaluation en $x = \\pi$, où $\\cos(n\\pi) = (-1)^n$, donne de même $\\sum_{n=1}^{+\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}$."
      },
      {
        id: 'capes-03-4',
        chapterId: 'capes-03',
        tier: 4,
        title: "Phénomène de Gibbs et absence de convergence uniforme",
        statement: "Soit $f$ une fonction présentant une discontinuité de première espèce, et $S_N(f)$ ses sommes partielles de Fourier. On admet que, mesuré depuis le milieu du saut, le maximum de $S_N(f)$ au voisinage du saut tend, quand $N \\to +\\infty$, vers $\\frac{2}{\\pi}\\int_0^\\pi \\frac{\\sin t}{t}\\,dt \\approx 1{,}179$ fois le demi-saut. Quel est le comportement de l'oscillation maximale au voisinage du saut quand $N \\to +\\infty$ ?",
        type: "mcq",
        options: [
          "Un dépassement d'environ $8{,}95\\,\\%$ du saut, qui ne tend pas vers 0",
          "L'oscillation tend vers 0 uniformément dès que $N \\ge 50$",
          "Le dépassement tend vers $+\\infty$ comme $\\ln(N)$",
          "La série converge toujours normalement, donc il n'y a aucun dépassement"
        ],
        explanations: [
          "",
          "Les sommes $S_N(f)$ sont continues : si elles convergeaient uniformément près du saut, leur limite le serait aussi. Est-ce possible ?",
          "$\\ln(N)$ est l'ordre de grandeur de la norme $L^1$ du noyau de Dirichlet, pas celui du dépassement : l'énoncé donne une limite finie pour le maximum.",
          "Une convergence normale donnerait une somme continue, ce qui est impossible ici, puisque $f$ présente un saut."
        ],
        correctIndex: 0,
        answer: "Un dépassement d'environ $8{,}95\\,\\%$ du saut, qui ne tend pas vers 0",
        hint1: "Le dépassement du palier, exprimé en demi-sauts, est l'excès de ce rapport sur $1$ : convertissez-le en pourcentage du saut total, puis demandez-vous si cette limite dépend de $N$.",
        solution: "Le phénomène de Gibbs montre que pour une fonction discontinue de première espèce (comme le créneau), les sommes partielles de Fourier oscillent au voisinage de la discontinuité avec un dépassement asymptotique constant : en fraction du saut total, il vaut $\\frac{1}{2}\\left(\\frac{2}{\\pi} \\int_0^\\pi \\frac{\\sin t}{t}\\,dt - 1\\right) = \\frac{1}{\\pi} \\int_0^\\pi \\frac{\\sin t}{t}\\,dt - \\frac{1}{2} \\approx 0{,}0895$, soit environ $8{,}95\\,\\%$ de la hauteur du saut, indépendamment de $N$. Cela illustre rigoureusement l'absence de convergence uniforme sur tout intervalle contenant une discontinuité."
      }
    ],

    'capes-04': [
      {
        id: 'capes-04-1',
        chapterId: 'capes-04',
        tier: 1,
        title: "Propriété d'absence de mémoire de la loi géométrique",
        statement: "Soit $X$ une variable aléatoire à valeurs dans $\\mathbb{N}^*$. Quelle loi discrète est l'unique loi vérifiant la propriété d'absence de mémoire : $\\forall (n, k) \\in (\\mathbb{N}^*)^2,\\; P(X > n+k \\mid X > n) = P(X > k)$ ?",
        type: "mcq",
        options: [
          "La loi géométrique $\\mathcal{G}(p)$, $p \\in ]0 ; 1[$",
          "La loi de Poisson $\\mathcal{P}(\\lambda)$, $\\lambda > 0$",
          "La loi binomiale $\\mathcal{B}(n, p)$",
          "La loi uniforme discrète"
        ],
        explanations: [
          "",
          "La loi de Poisson donne une probabilité non nulle à $0$, alors que $X$ est à valeurs dans $\\mathbb{N}^*$. Cherchez les suites $g(n) = P(X > n)$ telles que $g(n + k) = g(n)g(k)$.",
          "Une loi binomiale ne prend qu'un nombre fini de valeurs : à partir de la plus grande, $P(X > n) = 0$ et la probabilité conditionnelle n'est plus définie.",
          "Sur un ensemble fini, l'attente restante raccourcit à mesure que $n$ augmente : cette loi garde donc une trace du temps déjà écoulé."
        ],
        correctIndex: 0,
        answer: "La loi géométrique $\\mathcal{G}(p)$, $p \\in ]0 ; 1[$",
        hint1: "L'équation fonctionnelle $g(n+k) = g(n)g(k)$ pour $g(n) = P(X > n)$ conduit à $g(n) = q^n$ avec $q = 1-p$.",
        solution: "Posons $g(n) = P(X > n)$. La relation conditionnelle s'écrit $\\frac{P(X > n+k)}{P(X > n)} = P(X > k)$, soit $g(n+k) = g(n)g(k)$. Par récurrence, $g(n) = q^n$ avec $q = g(1)$. On a $q \\gt 0$, sinon la probabilité conditionnelle ne serait pas définie, et $q \\lt 1$, car $g(n)$ tend vers $0$. Alors $P(X = k) = P(X > k-1) - P(X > k) = q^{k-1}(1-q) = p(1-p)^{k-1}$, ce qui caractérise la loi géométrique $\\mathcal{G}(p)$."
      },
      {
        id: 'capes-04-2',
        chapterId: 'capes-04',
        tier: 2,
        title: "Fonction génératrice d'une variable de Poisson",
        statement: "Soit $X$ une variable aléatoire suivant la loi de Poisson de paramètre $3$. Sa fonction génératrice est $G_X(t) = e^{3(t-1)}$. Calculer $E(X^2)$ à l'aide de $G_X$.",
        type: "exact",
        answer: "12",
        hint1: "Pour une variable dont la fonction génératrice est assez régulière en $1$, on a $G_X'(1) = E(X)$ et $G_X''(1) = E(X(X-1))$.",
        hint2: "$G_X'(t) = 3e^{3(t-1)}$, donc $G_X'(1) = 3$. Calculez $G_X''(1)$, puis écrivez $E(X^2) = E(X(X-1)) + E(X)$.",
        solution: "$G_X'(1) = 3 = E(X)$ et $G_X''(t) = 9e^{3(t-1)}$, donc $E(X(X-1)) = G_X''(1) = 9$. Ainsi $E(X^2) = E(X(X-1)) + E(X) = 9 + 3 = 12$. On retrouve $V(X) = 12 - 3^2 = 3$, ce qui est bien la variance attendue."
      },
      {
        id: 'capes-04-3',
        chapterId: 'capes-04',
        tier: 3,
        title: "Problème du collectionneur de vignettes (Coupon Collector)",
        statement: "Une collection compte $4$ vignettes différentes. Chaque achat fournit une vignette uniformément au hasard, indépendamment des précédents. Calculer le nombre moyen d'achats nécessaires pour compléter la collection, sous forme de fraction irréductible.",
        type: "exact",
        answer: "25/3",
        hint1: "Décomposez le nombre d'achats en une somme de temps d'attente : quand vous possédez $k$ vignettes distinctes, le temps avant d'en obtenir une nouvelle suit une loi géométrique.",
        hint2: "Avec $k$ vignettes déjà possédées, la probabilité de succès est $\\frac{4 - k}{4}$ et le temps moyen vaut $\\frac{4}{4 - k}$. Additionnez pour $k$ allant de $0$ à $3$.",
        solution: "On note $T = T_0 + T_1 + T_2 + T_3$, où $T_k$ est le temps d'attente d'une nouvelle vignette quand on en possède $k$ distinctes. $T_k$ suit la loi géométrique de paramètre $\\frac{4-k}{4}$, donc $E(T_k) = \\frac{4}{4-k}$. Par linéarité : $E(T) = \\frac{4}{4} + \\frac{4}{3} + \\frac{4}{2} + \\frac{4}{1} = 1 + \\frac{4}{3} + 2 + 4 = \\frac{25}{3}$. En général, $E(T_n) = n\\sum_{k=1}^n \\frac{1}{k}$."
      },
      {
        id: 'capes-04-4',
        chapterId: 'capes-04',
        tier: 4,
        title: "Loi faible des grands nombres pour variables non corrélées",
        statement: "Soit $(X_n)_{n \\ge 1}$ une suite de variables aléatoires deux à deux non corrélées, de même espérance $\\mu$ et dont les variances sont uniformément majorées : $\\forall n,\\; V(X_n) \\le M < +\\infty$. Que dit l'inégalité de Bienaymé-Tchebychev sur la moyenne empirique $\\bar{X}_n = \\frac{1}{n} \\sum_{i=1}^n X_i$ ?",
        type: "mcq",
        options: [
          "$P(|\\bar{X}_n - \\mu| \\ge \\varepsilon) \\le \\frac{M}{n \\varepsilon^2}$, donc convergence en probabilité vers $\\mu$",
          "$P(|\\bar{X}_n - \\mu| \\ge \\varepsilon) = 0$ pour tout $n \\ge 100$",
          "La moyenne empirique ne converge que si les variables sont indépendantes et de même loi, ce qui n'est pas supposé ici",
          "La variance de $\\bar{X}_n$ vaut $M$"
        ],
        explanations: [
          "",
          "Une majoration qui tend vers $0$ ne rend pas la probabilité nulle à partir d'un rang fixé : des écarts restent possibles, même s'ils deviennent rares.",
          "Ces hypothèses sont plus fortes que nécessaire : dans $V(\\bar{X}_n)$, seules les covariances interviennent, et elles sont nulles ici.",
          "Dans $V\\left(\\frac{1}{n}\\sum X_i\\right)$, le facteur $\\frac{1}{n}$ sort au carré et les variances s'ajoutent : comptez les termes de la somme."
        ],
        correctIndex: 0,
        answer: "$P(|\\bar{X}_n - \\mu| \\ge \\varepsilon) \\le \\frac{M}{n \\varepsilon^2}$, donc convergence en probabilité vers $\\mu$",
        hint1: "Calculer la variance de la moyenne : comme les variables sont non corrélées, $\\mathbb{V}(\\sum X_i) = \\sum \\mathbb{V}(X_i) \\le n M$, d'où $\\mathbb{V}(\\bar{X}_n) \\le \\frac{M}{n}$.",
        solution: "Par linéarité de l'espérance, $E(\\bar{X}_n) = \\mu$. Comme les variables sont non corrélées, la covariance croisée s'annule, donc $V(\\bar{X}_n) = \\frac{1}{n^2} \\sum_{i=1}^n V(X_i) \\le \\frac{nM}{n^2} = \\frac{M}{n}$. D'après l'inégalité de Bienaymé-Tchebychev : $\\forall \\varepsilon > 0,\\; P(|\\bar{X}_n - \\mu| \\ge \\varepsilon) \\le \\frac{V(\\bar{X}_n)}{\\varepsilon^2} \\le \\frac{M}{n \\varepsilon^2}$. Quand $n \\to +\\infty$, cette borne tend vers 0, ce qui prouve la loi faible des grands nombres."
      }
    ],

    'capes-05': [
      {
        id: 'capes-05-1',
        chapterId: 'capes-05',
        tier: 1,
        title: "Identité du parallélogramme et normes préhilbertiennes",
        statement: "Dans un espace préhilbertien réel, on a $\\|x\\| = 3$, $\\|y\\| = 2$ et $\\|x + y\\| = 4$. Calculer $\\|x - y\\|^2$.",
        type: "exact",
        answer: "10",
        hint1: "Utilisez l'identité du parallélogramme, qui relie $\\|x + y\\|^2$, $\\|x - y\\|^2$, $\\|x\\|^2$ et $\\|y\\|^2$.",
        hint2: "$\\|x + y\\|^2 + \\|x - y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$, avec $\\|x + y\\|^2 = 16$. Remplacez les autres normes.",
        solution: "L'identité du parallélogramme s'obtient en développant les deux carrés scalaires. Elle donne $\\|x - y\\|^2 = 2 \\times 9 + 2 \\times 4 - 16 = 10$. **Pour aller plus loin :** le théorème de Fréchet-von Neumann-Jordan affirme réciproquement qu'une norme vérifiant cette identité provient d'un produit scalaire, donné par la formule de polarisation."
      },
      {
        id: 'capes-05-2',
        chapterId: 'capes-05',
        tier: 2,
        title: "Orthonormalisation de Gram-Schmidt sur les polynômes",
        statement: "Soit $E = \\mathbb{R}_1[X]$ muni du produit scalaire $\\langle P, Q \\rangle = \\int_0^1 P(t)Q(t)\\,dt$. On applique le procédé de Gram-Schmidt à la base canonique $(1, X)$. Quels sont les deux premiers polynômes orthonormés $(e_0, e_1)$ ?",
        type: "mcq",
        options: [
          "$e_0(X) = 1$ et $e_1(X) = \\sqrt{3}(2X - 1)$",
          "$e_0(X) = 1$ et $e_1(X) = X - \\frac{1}{2}$",
          "$e_0(X) = \\sqrt{2}$ et $e_1(X) = \\sqrt{6} X$",
          "$e_0(X) = 1$ et $e_1(X) = 2X$"
        ],
        explanations: [
          "",
          "Le polynôme $X - \\frac{1}{2}$ est bien orthogonal à $1$, mais il n'est pas normé : calculez $\\int_0^1 \\left(t - \\frac{1}{2}\\right)^2dt$.",
          "$\\int_0^1 (\\sqrt{2})^2\\,dt = 2$ : ce premier vecteur n'est pas normé. Et $X$ n'est pas orthogonal à $1$, car $\\int_0^1 t\\,dt \\neq 0$.",
          "$\\int_0^1 2t\\,dt = 1$ : ces deux polynômes ne sont pas orthogonaux. Il faut d'abord retirer à $X$ sa projection sur $e_0$."
        ],
        correctIndex: 0,
        answer: "$e_0(X) = 1$ et $e_1(X) = \\sqrt{3}(2X - 1)$",
        hint1: "$\\|1\\|^2 = \\int_0^1 1\\,dt = 1$. Puis orthogonaliser : $P_1(X) = X - \\langle X, e_0 \\rangle e_0$, avec $\\langle X, 1 \\rangle = 1/2$. Enfin normaliser.",
        solution: "1. $\\|1\\|^2 = \\int_0^1 1\\,dt = 1$, donc $e_0(X) = 1$.\n2. On orthogonalise $X$ par rapport à $e_0$ : $P_1 = X - \\langle X, e_0 \\rangle e_0 = X - \\int_0^1 t\\,dt = X - 1/2$.\n3. Calcul de la norme : $\\|P_1\\|^2 = \\int_0^1 (t - 1/2)^2\\,dt = [\\frac{(t-1/2)^3}{3}]_0^1 = \\frac{1/8 - (-1/8)}{3} = \\frac{1}{12}$.\n4. Donc $\\|P_1\\| = \\frac{1}{2\\sqrt{3}}$, d'où $e_1 = \\frac{P_1}{\\|P_1\\|} = 2\\sqrt{3}(X - 1/2) = \\sqrt{3}(2X - 1)$."
      },
      {
        id: 'capes-05-3',
        chapterId: 'capes-05',
        tier: 3,
        title: "Distance d'une fonction aux constantes par projection orthogonale",
        statement: "Dans $E = \\mathcal{C}([0 ; 1], \\mathbb{R})$ muni du produit scalaire $\\langle f, g \\rangle = \\int_0^1 f(t)g(t)\\,dt$, on note $f(t) = t^2$ et $F$ le sous-espace des fonctions constantes. Calculer le carré $d(f, F)^2$ de la distance de $f$ à $F$, sous forme de fraction irréductible.",
        type: "exact",
        answer: "4/45",
        hint1: "Le projeté orthogonal de $f$ sur $F$ est la constante $\\langle f, 1 \\rangle$, car $\\|1\\| = 1$. Puis applique le théorème de Pythagore.",
        hint2: "$\\langle f, 1 \\rangle = \\int_0^1 t^2\\,dt = \\frac{1}{3}$ et $d(f, F)^2 = \\|f\\|^2 - \\langle f, 1 \\rangle^2$. Il reste à calculer $\\|f\\|^2$.",
        solution: "Comme $\\|1\\| = 1$, le projeté orthogonal de $f$ sur $F$ est la constante $p = \\langle f, 1 \\rangle = \\frac{1}{3}$. Par le théorème de Pythagore, $d(f, F)^2 = \\|f\\|^2 - p^2 = \\int_0^1 t^4\\,dt - \\frac{1}{9} = \\frac{1}{5} - \\frac{1}{9} = \\frac{4}{45}$. La distance vaut donc $\\frac{2}{3\\sqrt{5}}$."
      },
      {
        id: 'capes-05-4',
        chapterId: 'capes-05',
        tier: 4,
        title: "Orthogonal d'un hyperplan en dimension infinie",
        statement: "On munit $E = \\mathbb{R}[X]$ du produit scalaire $\\langle P, Q \\rangle = \\sum_{k \\ge 0} p_kq_k$, où $P = \\sum p_kX^k$ et $Q = \\sum q_kX^k$, et l'on pose $G = \\{P \\in E : P(2) = 0\\}$, hyperplan de $E$. Que peut-on dire de $G^{\\perp}$, de $G^{\\perp\\perp}$ et de la somme $G + G^{\\perp}$ ?",
        type: "mcq",
        options: [
          "$G^{\\perp} = \\{0\\}$, donc $G^{\\perp\\perp} = E \\neq G$ et $G + G^{\\perp} = G \\neq E$",
          "$G^{\\perp}$ est une droite, puisque $G$ est un hyperplan, et $E = G \\oplus G^{\\perp}$",
          "$G^{\\perp} = \\mathrm{Vect}(X - 2)$ et $G^{\\perp\\perp} = G$",
          "$G^{\\perp} = \\{0\\}$, mais $G^{\\perp\\perp} = G$ comme pour tout sous-espace"
        ],
        explanations: [
          "",
          "C'est vrai en dimension finie. Ici, cherchez si un polynôme non nul peut être orthogonal à tous les $X^{k+1} - 2X^k$, qui sont dans $G$.",
          "$X - 2$ s'annule en $2$, donc il appartient à $G$, et $\\langle X - 2, X - 2 \\rangle = 5$ : il n'est pas orthogonal à $G$.",
          "Quels polynômes sont orthogonaux au polynôme nul ? L'égalité $G^{\\perp\\perp} = G$ vaut en dimension finie, pas pour tout sous-espace."
        ],
        correctIndex: 0,
        answer: "$G^{\\perp} = \\{0\\}$, donc $G^{\\perp\\perp} = E \\neq G$ et $G + G^{\\perp} = G \\neq E$",
        hint1: "Pour décrire $G^{\\perp}$, il suffit qu'un polynôme $Q$ soit orthogonal à une famille simple d'éléments de $G$ : cherchez des polynômes de $G$ qui n'ont que deux coefficients non nuls.",
        hint2: "Pour tout $k \\ge 0$, $X^{k+1} - 2X^k$ appartient à $G$. Traduisez $\\langle Q, X^{k+1} - 2X^k \\rangle = 0$ en une relation entre $q_{k+1}$ et $q_k$, puis souvenez-vous que $Q$ n'a qu'un nombre fini de coefficients non nuls.",
        solution: "$G$ est le noyau de la forme linéaire non nulle $P \\mapsto P(2)$ : c'est un hyperplan, distinct de $E$. Soit $Q \\in G^{\\perp}$. Pour tout $k \\ge 0$, $X^{k+1} - 2X^k \\in G$, donc $0 = \\langle Q, X^{k+1} - 2X^k \\rangle = q_{k+1} - 2q_k$. Par récurrence, $q_k = 2^kq_0$ pour tout $k$. Comme $Q$ est un polynôme, $q_k = 0$ pour $k$ assez grand, d'où $q_0 = 0$, puis $q_k = 0$ pour tout $k$ : $G^{\\perp} = \\{0\\}$. Par conséquent $G^{\\perp\\perp} = \\{0\\}^{\\perp} = E \\neq G$, et $G + G^{\\perp} = G \\neq E$. Écrire $E = G \\oplus G^{\\perp}$ reproduit à tort le cas de la dimension finie ; $G^{\\perp} = \\mathrm{Vect}(X - 2)$ est faux car $X - 2 \\in G$ et $\\langle X - 2, X - 2 \\rangle = 5 \\neq 0$ ; écrire à la fois $G^{\\perp} = \\{0\\}$ et $G^{\\perp\\perp} = G$ contredit $\\{0\\}^{\\perp} = E$. Ce contre-exemple montre que l'hypothèse « $F$ de dimension finie » du théorème de projection ne peut pas être supprimée : en dimension finie, on aurait $E = G \\oplus G^{\\perp}$ et $G^{\\perp\\perp} = G$."
      },
      {
        id: 'capes-05-5',
        chapterId: 'capes-05',
        tier: 2,
        title: "Nature d'une application affine du plan",
        statement: "Dans le plan rapporté à un repère, on considère l'application $f$ qui à tout point $M(x ; y)$ associe le point $M'(-2x + 6 ; -2y + 3)$. Quelle est la nature de $f$ ?",
        type: "mcq",
        options: [
          "L'homothétie de centre $\\Omega(2 ; 1)$ et de rapport $-2$",
          "L'homothétie de centre $\\Omega(6 ; 3)$ et de rapport $-2$",
          "L'homothétie de centre $\\Omega(2 ; 1)$ et de rapport $2$",
          "Une application affine sans point fixe"
        ],
        explanations: [
          "",
          "Le point $(6 ; 3)$ est l'image de l'origine. Le centre, lui, est le point fixe : résolvez $x = -2x + 6$ et $y = -2y + 3$.",
          "Le rapport se lit, signe compris, sur les coefficients de $x$ et de $y$ dans les coordonnées de $M'$.",
          "Il n'y aurait aucun point fixe si $x = -2x + 6$ ou $y = -2y + 3$ n'avait pas de solution. Est-ce le cas ?"
        ],
        correctIndex: 0,
        answer: "L'homothétie de centre $\\Omega(2 ; 1)$ et de rapport $-2$",
        hint1: "Écrivez $f(M) = f(O) + \\vec{f}(\\overrightarrow{OM})$ pour identifier la partie linéaire $\\vec{f}$, puis cherchez les points fixes de $f$.",
        hint2: "La partie linéaire est $(x ; y) \\mapsto (-2x ; -2y)$, c'est-à-dire $-2\\,\\mathrm{id}$. Un point fixe vérifie $x = -2x + 6$ et $y = -2y + 3$.",
        solution: "La partie linéaire de $f$ est $-2\\,\\mathrm{id}$. Comme $-2 \\neq 1$, $f$ a un unique point fixe : $x = -2x + 6$ donne $x = 2$ et $y = -2y + 3$ donne $y = 1$, d'où $\\Omega(2 ; 1)$. Alors $\\overrightarrow{\\Omega M'} = (-2x + 6 - 2 ; -2y + 3 - 1) = -2(x - 2 ; y - 1) = -2\\,\\overrightarrow{\\Omega M}$ : $f$ est l'homothétie de centre $\\Omega(2 ; 1)$ et de rapport $-2$. Le point $(6 ; 3)$ est l'image de l'origine, pas le centre."
      },
      {
        id: 'capes-05-6',
        chapterId: 'capes-05',
        tier: 3,
        title: "Axe et angle d'une rotation de l'espace",
        statement: "Dans $\\mathbb{R}^3$ muni de sa structure euclidienne canonique, on considère l'endomorphisme $u$ de matrice $A = \\frac{1}{3}\\begin{pmatrix} 2 & -1 & 2 \\\\ 2 & 2 & -1 \\\\ -1 & 2 & 2 \\end{pmatrix}$ dans la base canonique. Vérifier que $u$ est une rotation, déterminer son axe, puis donner la mesure $\\theta \\in [0 ; \\pi]$ de son angle (angle non orienté).",
        type: "exact",
        answer: "π/3",
        hint1: "Les colonnes de $A$ sont unitaires et deux à deux orthogonales, et $\\det A = 1$. Pour une rotation d'angle $\\theta$ de l'espace, la trace vaut $1 + 2\\cos\\theta$ : écrivez sa matrice dans une base orthonormée dont le premier vecteur dirige l'axe.",
        hint2: "L'axe est dirigé par $(1 ; 1 ; 1)$, car $A$ laisse ce vecteur invariant, et $\\mathrm{tr}\\,A = \\frac{2 + 2 + 2}{3} = 2$. Il reste à résoudre $1 + 2\\cos\\theta = 2$ sur $[0 ; \\pi]$.",
        solution: "Les colonnes de $A$ sont de norme $1$ (par exemple $\\frac{4 + 4 + 1}{9} = 1$) et deux à deux orthogonales, donc $A^{\\top}A = I_3$ ; de plus $\\det A = 1$ : $u$ est une rotation. Son axe est $\\mathrm{Ker}(u - \\mathrm{id})$ : $A$ envoie $(1 ; 1 ; 1)$ sur lui-même, donc l'axe est la droite dirigée par $(1 ; 1 ; 1)$ (et $u \\neq \\mathrm{id}$). Dans une base orthonormée $(e_1, e_2, e_3)$ où $e_1$ dirige l'axe, la matrice de $u$ est $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta \\\\ 0 & \\sin\\theta & \\cos\\theta \\end{pmatrix}$ ; la trace ne dépend pas de la base, donc $1 + 2\\cos\\theta = \\mathrm{tr}\\,A = 2$, d'où $\\cos\\theta = \\frac{1}{2}$ et $\\theta = \\frac{\\pi}{3}$. Vérification : $w = (1 ; -1 ; 0)$ est orthogonal à l'axe, $u(w) = (1 ; 0 ; -1)$ et $\\frac{w \\cdot u(w)}{\\|w\\|\\,\\|u(w)\\|} = \\frac{1}{2}$. Le signe de l'angle orienté dépend de l'orientation choisie sur l'axe."
      }
    ],

    'capes-06': [
      {
        id: 'capes-06-1',
        chapterId: 'capes-06',
        tier: 1,
        title: "Continuité sous l'intégrale sur un segment compact",
        statement: "Soit $I$ un intervalle de $\\mathbb{R}$ et $f : I \\times [a ; b] \\to \\mathbb{R}$ continue en $(x, t)$. Pourquoi la fonction $F(x) = \\int_a^b f(x, t)\\,dt$ est-elle automatiquement continue sur $I$ sans hypothèse de domination globale supplémentaire ?",
        type: "mcq",
        options: [
          "Car $K \\times [a ; b]$ est compact pour tout compact $K \\subset I$, donc $f$ y est uniformément continue (Heine)",
          "Car $f$ est bornée sur $I \\times [a ; b]$ dès que $I$ est un intervalle, ce qui fournit une domination par une constante",
          "Car, sur un segment, la convergence simple de $f(x_n, \\cdot)$ vers $f(x, \\cdot)$ suffit toujours à intervertir limite et intégrale",
          "C'est faux : une domination globale est toujours obligatoire même sur un segment"
        ],
        explanations: [
          "",
          "Si $I$ n'est pas compact, c'est faux : $f(x, t) = x$ n'est pas bornée sur $\\mathbb{R} \\times [a ; b]$. La continuité est locale : sur quelle partie de $I$ suffit-il de travailler ?",
          "La convergence simple ne suffit pas, même sur un segment : avec $f_n(t) = n^2t^n(1 - t)$ sur $[0 ; 1]$, la limite est nulle et l'intégrale tend vers $1$.",
          "La domination sert pour un intervalle d'intégration quelconque. Sur un segment, une propriété des fonctions continues sur un compact la remplace : laquelle ?"
        ],
        correctIndex: 0,
        answer: "Car $K \\times [a ; b]$ est compact pour tout compact $K \\subset I$, donc $f$ y est uniformément continue (Heine)",
        hint1: "L'hypothèse de domination n'est nécessaire que si le domaine d'intégration n'est pas compact (intervalle infini ou bornes non fermées).",
        solution: "Lorsque l'intervalle d'intégration $[a ; b]$ est un segment, pour tout compact $K \\subset I$, $f$ est continue sur le produit compact $K \\times [a ; b]$. D'après le théorème de Heine, $f$ y est uniformément continue : $\\forall \\varepsilon > 0,\\; \\exists \\eta > 0$ tel que $|x - x_0| \\le \\eta \\implies |f(x, t) - f(x_0, t)| \\le \\frac{\\varepsilon}{b-a}$. Par intégration, $|F(x) - F(x_0)| \\le \\varepsilon$. La domination n'est donc nécessaire que sur les intervalles d'intégration non compacts."
      },
      {
        id: 'capes-06-2',
        chapterId: 'capes-06',
        tier: 2,
        title: "Calcul de l'intégrale de Gauss par coordonnées polaires",
        statement: "Calculer $\\iint_{\\mathbb{R}^2} e^{-(x^2 + y^2)}\\,dx\\,dy$ à l'aide d'un passage en coordonnées polaires, en justifiant ce passage sur le plan tout entier par un encadrement du carré $C_R = [-R ; R]^2$ entre deux disques centrés en l'origine.",
        type: "exact",
        answer: "π",
        hint1: "En coordonnées polaires, $dx\\,dy$ devient $r\\,dr\\,d\\theta$ et $x^2 + y^2 = r^2$. La fonction étant positive, le calcul se fait par intégrales successives. Pour la justification, remarque que le disque $D_R$ de rayon $R$ est contenu dans $C_R$, lui-même contenu dans le disque $D_{R\\sqrt{2}}$.",
        hint2: "L'intégrale devient $\\int_0^{2\\pi} \\left(\\int_0^{+\\infty} r e^{-r^2}\\,dr\\right) d\\theta$. Une primitive de $re^{-r^2}$ est $-\\frac{1}{2}e^{-r^2}$.",
        solution: "La fonction $f : (x, y) \\mapsto e^{-(x^2 + y^2)}$ est continue et positive. Sur le disque $D_\\rho$ de centre $O$ et de rayon $\\rho$, le passage en polaires donne $\\iint_{D_\\rho} f = \\int_0^{2\\pi} \\int_0^{\\rho} re^{-r^2}\\,dr\\,d\\theta = 2\\pi \\left[-\\frac{1}{2}e^{-r^2}\\right]_0^{\\rho} = \\pi\\left(1 - e^{-\\rho^2}\\right)$. Justification sur le plan entier : pour $R > 0$, on a $D_R \\subset C_R \\subset D_{R\\sqrt{2}}$ avec $C_R = [-R ; R]^2$, donc, $f$ étant positive, $\\pi\\left(1 - e^{-R^2}\\right) \\le \\iint_{C_R} f \\le \\pi\\left(1 - e^{-2R^2}\\right)$. Les deux bornes tendent vers $\\pi$ quand $R \\to +\\infty$, donc $\\iint_{\\mathbb{R}^2} f = \\lim_{R \\to +\\infty} \\iint_{C_R} f = \\pi$. Par le théorème de Fubini, $\\iint_{C_R} f = \\left(\\int_{-R}^{R} e^{-x^2}\\,dx\\right)^2$, d'où, en passant à la limite, l'intégrale de Gauss $\\int_{\\mathbb{R}} e^{-x^2}\\,dx = \\sqrt{\\pi}$."
      },
      {
        id: 'capes-06-3',
        chapterId: 'capes-06',
        tier: 3,
        title: "Intégrale de Dirichlet via une intégrale à paramètre",
        statement: "Pour $x > 0$, on pose $F(x) = \\int_0^{+\\infty} \\frac{\\sin(t)}{t} e^{-xt}\\,dt$. On admet que $F'(x) = -\\frac{1}{1+x^2}$ et que $\\lim_{x \\to +\\infty} F(x) = 0$. Calculer $F(1)$.",
        type: "exact",
        answer: "π/4",
        hint1: "Intégrez $F'$ : $F$ s'écrit $C - \\arctan(x)$, et la limite en $+\\infty$ fixe la constante $C$.",
        hint2: "Comme $\\arctan(x) \\to \\frac{\\pi}{2}$, on a $C = \\frac{\\pi}{2}$. Il reste à évaluer en $x = 1$.",
        solution: "De $F'(x) = -\\frac{1}{1+x^2}$ on tire $F(x) = C - \\arctan(x)$ sur $]0 ; +\\infty[$. La limite nulle en $+\\infty$ donne $C = \\frac{\\pi}{2}$. Donc $F(1) = \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$. **Pour aller plus loin :** un argument de continuité en $0^+$, plus délicat, fournit l'intégrale de Dirichlet $\\int_0^{+\\infty} \\frac{\\sin(t)}{t}\\,dt = \\frac{\\pi}{2}$."
      },
      {
        id: 'capes-06-4',
        chapterId: 'capes-06',
        tier: 4,
        title: "Critère de Lebesgue pour l'intégrabilité selon Riemann",
        statement: "**Pour aller plus loin** : le théorème de Lebesgue-Vitali et la mesure de Lebesgue ne sont pas traités dans le cours de ce chapitre.\nSoit $f : [a ; b] \\to \\mathbb{R}$ une fonction bornée. D'après le théorème de Lebesgue-Vitali, à quelle condition nécessaire et suffisante $f$ est-elle intégrable au sens de Riemann sur $[a ; b]$ ?",
        type: "mcq",
        options: [
          "Ses discontinuités forment un ensemble négligeable (mesure de Lebesgue nulle)",
          "La fonction f est de classe C1 sur [a ; b]",
          "L'ensemble des points de discontinuité de f est au plus dénombrable sur [a ; b]",
          "La fonction f est monotone sur [a ; b]"
        ],
        explanations: [
          "",
          "Cette condition est suffisante, mais pas nécessaire : une fonction en escalier est intégrable sans même être continue.",
          "Cette condition est suffisante, mais pas nécessaire : l'indicatrice de l'ensemble triadique de Cantor est intégrable, et ses points de discontinuité ne sont pas dénombrables.",
          "Cette condition est suffisante, mais pas nécessaire : $\\sin$ est intégrable sur $[0 ; 2\\pi]$ sans y être monotone."
        ],
        correctIndex: 0,
        answer: "Ses discontinuités forment un ensemble négligeable (mesure de Lebesgue nulle)",
        hint1: "Une fonction monotone peut avoir une infinité dénombrable de discontinuités et rester intégrable, l'indicatrice de l'ensemble de Cantor est discontinue en une infinité non dénombrable de points et reste intégrable, alors que $\\mathbf{1}_{\\mathbb{Q}}$ (discontinue partout) ne l'est pas : quelle notion de « petitesse » de l'ensemble des discontinuités départage ces cas ?",
        solution: "Le critère de Lebesgue-Vitali établit qu'une fonction bornée sur un segment $[a ; b]$ est Riemann-intégrable si et seulement si l'ensemble de ses points de discontinuité est de mesure de Lebesgue nulle. Cela inclut toutes les fonctions continues par morceaux, les fonctions réglées, ainsi que des fonctions ayant un ensemble non dénombrable de discontinuités (comme sur l'ensemble triadique de Cantor qui est de mesure nulle)."
      }
    ],

    'capes-07': [
      {
        id: 'capes-07-1',
        chapterId: 'capes-07',
        tier: 1,
        title: "Ordre et signature d'un k-cycle",
        statement: "Dans $\\mathcal{S}_7$, on considère $\\sigma = (1\\ 2\\ 3)(4\\ 5\\ 6\\ 7)$. Déterminer le couple formé de l'ordre et de la signature de $\\sigma$, à saisir sous la forme $(a;b)$.",
        type: "exact",
        answer: "(12;-1)",
        hint1: "L'ordre d'un produit de cycles à supports disjoints est le PPCM des longueurs. La signature d'un cycle de longueur $k$ est $(-1)^{k-1}$.",
        hint2: "Les longueurs sont $3$ et $4$. Calculez leur PPCM, puis le produit des signatures $(-1)^{2}$ et $(-1)^{3}$.",
        solution: "Les cycles sont à supports disjoints, donc commutent, et l'ordre vaut $\\mathrm{ppcm}(3, 4) = 12$. La signature vaut $(-1)^{3-1} \\times (-1)^{4-1} = 1 \\times (-1) = -1$. La réponse est $(12 ; -1)$."
      },
      {
        id: 'capes-07-2',
        chapterId: 'capes-07',
        tier: 2,
        title: "Décomposition canonique en cycles disjoints et signature",
        statement: "Dans $\\mathcal{S}_6$, soit la permutation $\\sigma = \\begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\\\ 3 & 5 & 4 & 1 & 2 & 6 \\end{pmatrix}$. Quelle est sa décomposition en cycles à supports disjoints et quelle est sa signature ?",
        type: "mcq",
        options: [
          "$\\sigma = (1\\; 3\\; 4)(2\\; 5)$ et $\\varepsilon(\\sigma) = -1$",
          "$\\sigma = (1\\; 4\\; 3)(2\\; 5)$ et $\\varepsilon(\\sigma) = +1$",
          "$\\sigma = (1\\; 3)(4\\; 2\\; 5)$ et $\\varepsilon(\\sigma) = -1$",
          "$\\sigma = (1\\; 3\\; 5\\; 2\\; 4)$ et $\\varepsilon(\\sigma) = +1$"
        ],
        explanations: [
          "",
          "Vous avez lu le cycle à l'envers : $\\sigma(1) = 3$, et non $4$. Pour la signature, un cycle de longueur $\\ell$ compte pour $(-1)^{\\ell - 1}$.",
          "Suivez l'orbite de $1$ jusqu'à son retour : $\\sigma(1) = 3$, mais $\\sigma(3) = 4$, donc le cycle de $1$ ne se referme pas après $3$.",
          "Dans ce cycle, $3$ aurait pour image $5$, alors que $\\sigma(3) = 4$. Suivez les images de proche en proche, une orbite à la fois."
        ],
        correctIndex: 0,
        answer: "$\\sigma = (1\\; 3\\; 4)(2\\; 5)$ et $\\varepsilon(\\sigma) = -1$",
        hint1: "Partez de $1$ et appliquez $\\sigma$ jusqu'à revenir à $1$ : vous obtenez un premier cycle. Recommencez avec le plus petit élément non encore atteint, jusqu'à épuiser $\\{1, \\dots, 6\\}$.",
        hint2: "Ici $\\sigma(1) = 3$ : le cycle contenant $1$ commence par $(1\\; 3\\; \\dots)$. Rappel : un cycle de longueur $k$ a pour signature $(-1)^{k-1}$, et la signature d'un produit est le produit des signatures.",
        solution: "On calcule les orbites successives :\n- Pour 1 : $\\sigma(1) = 3$, $\\sigma(3) = 4$, $\\sigma(4) = 1$, cycle $(1\\; 3\\; 4)$ de longueur 3.\n- Pour 2 : $\\sigma(2) = 5$, $\\sigma(5) = 2$, cycle $(2\\; 5)$ de longueur 2.\n- Pour 6 : $\\sigma(6) = 6$, point fixe.\nAinsi $\\sigma = (1\\; 3\\; 4)(2\\; 5)$. Pour la signature : $\\varepsilon(\\sigma) = \\varepsilon((1\\; 3\\; 4)) \\cdot \\varepsilon((2\\; 5)) = (-1)^{3-1} \\cdot (-1)^{2-1} = (+1) \\cdot (-1) = -1$."
      },
      {
        id: 'capes-07-3',
        chapterId: 'capes-07',
        tier: 3,
        title: "Classes de conjugaison dans le groupe symétrique",
        statement: "Combien d'éléments possède la classe de conjugaison de $(1\\ 2\\ 3)(4\\ 5)$ dans $\\mathcal{S}_5$ ?",
        type: "exact",
        answer: "20",
        hint1: "Deux permutations sont conjuguées si et seulement si elles ont le même type cyclique. Comptez les permutations de type $(3, 2)$.",
        hint2: "Choisissez les $3$ éléments du 3-cycle, soit $\\binom{5}{3}$ choix. Combien de 3-cycles distincts sur $3$ éléments donnés ? Le 2-cycle restant est alors déterminé.",
        solution: "La classe de conjugaison est l'ensemble des permutations de type $(3, 2)$. On choisit les trois éléments du 3-cycle ($\\binom{5}{3} = 10$ choix), puis le 3-cycle sur ces éléments ($2$ choix), et la transposition est imposée. La classe a donc $10 \\times 2 = 20$ éléments. Vérification par le centralisateur : $\\frac{5!}{3 \\times 2} = 20$."
      },
      {
        id: 'capes-07-4',
        chapterId: 'capes-07',
        tier: 4,
        title: "Simplicité de A5 par l'équation aux classes",
        statement: "Dans $\\mathcal{A}_5$, les classes de conjugaison ont pour cardinaux $1$, $12$, $12$, $15$ et $20$. Un sous-groupe distingué est réunion de classes de conjugaison, contient l'identité, et son ordre divise $60$. Combien $\\mathcal{A}_5$ possède-t-il de sous-groupes distingués, en comptant le sous-groupe trivial et $\\mathcal{A}_5$ lui-même ?",
        type: "exact",
        answer: "2",
        hint1: "Un sous-groupe distingué a pour ordre $1$ augmenté de la somme d'une partie de $\\{12, 12, 15, 20\\}$. Cherchez quelles sommes donnent un diviseur de $60$.",
        hint2: "Les ordres possibles strictement compris entre $1$ et $60$ sont $13, 16, 21, 25, 28, 33, 36, 40, 45, 48$. Comparez avec les diviseurs de $60$.",
        solution: "Les valeurs possibles de $|H|$ sont $1$ plus une somme d'éléments de $\\{12, 12, 15, 20\\}$ : $1, 13, 16, 21, 25, 28, 33, 36, 40, 45, 48, 60$. Parmi elles, seules $1$ et $60$ divisent $60$. Donc les seuls sous-groupes distingués sont $\\{e\\}$ et $\\mathcal{A}_5$ : il y en a $2$, et $\\mathcal{A}_5$ est simple. **Pour aller plus loin :** cette simplicité, valable pour $\\mathcal{A}_n$ dès que $n \\geq 5$, implique que $\\mathcal{S}_n$ n'est pas résoluble ; c'est l'argument central du théorème d'Abel-Ruffini."
      }
    ],

    'capes-08': [
      {
        id: 'capes-08-1',
        chapterId: 'capes-08',
        tier: 1,
        title: "Caractérisation différentielle de la convexité par les tangentes",
        statement: "Soit $f : I \\to \\mathbb{R}$ une fonction dérivable sur un intervalle ouvert $I$. Laquelle des propriétés suivantes est équivalente à la convexité de $f$ sur $I$ ?",
        type: "mcq",
        options: [
          "Le graphe de f est au-dessus de chacune de ses tangentes sur $I$",
          "La dérivée $f'$ est décroissante sur $I$",
          "La dérivée $f'$ est positive sur $I$",
          "Tout point critique de $f$ est un minimum global de $f$ sur l'intervalle $I$"
        ],
        explanations: [
          "",
          "C'est le sens de variation que donnent les fonctions concaves. Pour $f(x) = x^2$, qui est convexe, $f'(x) = 2x$ est-elle décroissante ?",
          "Le signe de $f'$ donne le sens de variation de $f$, pas sa convexité : $x \\mapsto x^2$ est convexe sur $\\mathbb{R}$ et sa dérivée change de signe.",
          "C'est vrai si $f$ est convexe, mais la réciproque est fausse : $x \\mapsto -e^{-x}$ n'a aucun point critique, et elle n'est pas convexe."
        ],
        correctIndex: 0,
        answer: "Le graphe de f est au-dessus de chacune de ses tangentes sur $I$",
        hint1: "La dérivée d'une fonction convexe est croissante. L'inégalité des accroissements finis donne la position de la courbe par rapport à la tangente.",
        solution: "La propriété s'écrit : pour tous $x_0$ et $x$ de $I$, $f(x) \\ge f(x_0) + f'(x_0)(x - x_0)$. Si $f$ est convexe, les pentes des cordes issues de $x_0$ augmentent avec $x$ ; leur limite en $x_0$ est $f'(x_0)$, d'où l'inégalité. Réciproquement, on additionne l'inégalité écrite en $x_0$ et celle écrite en $x$ : on obtient $(f'(x) - f'(x_0))(x - x_0) \\ge 0$. Donc $f'$ est croissante, et $f$ est convexe. Les autres propriétés ne conviennent pas : $x \\mapsto -e^{-x}$ a une dérivée positive et n'a aucun point critique, sans être convexe, et une dérivée décroissante caractérise les fonctions concaves."
      },
      {
        id: 'capes-08-2',
        chapterId: 'capes-08',
        tier: 2,
        title: "Inégalité arithmético-géométrique via la convexité de -ln",
        statement: "Soient $x, y, z$ trois réels strictement positifs tels que $xyz = 8$. Déterminer la valeur minimale de $x + y + z$.",
        type: "exact",
        answer: "6",
        hint1: "Utilisez l'inégalité arithmético-géométrique, conséquence de la convexité de $-\\ln$ par l'inégalité de Jensen.",
        hint2: "$\\frac{x + y + z}{3} \\geq \\sqrt[3]{xyz}$. Remplacez $xyz$, puis vérifiez que l'égalité est atteinte.",
        solution: "La convexité de $-\\ln$ donne, par l'inégalité de Jensen à poids égaux, $\\frac{x + y + z}{3} \\geq \\sqrt[3]{xyz} = 2$. Donc $x + y + z \\geq 6$, et l'égalité a lieu pour $x = y = z = 2$, qui vérifie bien $xyz = 8$. Le minimum vaut $6$."
      },
      {
        id: 'capes-08-3',
        chapterId: 'capes-08',
        tier: 3,
        title: "Inégalité de Hölder pour les suites",
        statement: "Soient $a$ et $b$ deux réels positifs tels que $a^3 + b^3 = 2$. Déterminer la valeur maximale de $a + b$.",
        type: "exact",
        answer: "2",
        hint1: "Appliquez l'inégalité de Hölder aux couples $(a, b)$ et $(1, 1)$, avec les exposants conjugués $p = 3$ et $q = \\frac{3}{2}$.",
        hint2: "$a + b \\leq (a^3 + b^3)^{1/3}\\left(1^{3/2} + 1^{3/2}\\right)^{2/3}$. Remplacez, puis cherchez un cas d'égalité.",
        solution: "L'inégalité de Hölder avec $p = 3$, $q = \\frac{3}{2}$ donne $a + b \\leq (a^3 + b^3)^{1/3} \\times 2^{2/3} = 2^{1/3} \\times 2^{2/3} = 2$. L'égalité est atteinte pour $a = b = 1$, qui vérifie la contrainte. Le maximum vaut $2$."
      },
      {
        id: 'capes-08-4',
        chapterId: 'capes-08',
        tier: 4,
        title: "Régularité des fonctions convexes sur un ouvert",
        statement: "Soit $f : ]a ; b[ \\to \\mathbb{R}$ une fonction convexe sur un intervalle ouvert. Laquelle des propriétés de régularité suivantes est TOUJOURS vraie ?",
        type: "mcq",
        options: [
          "f est continue et admet en tout point des dérivées à gauche et à droite, avec $f'_g \\le f'_d$",
          "f est deux fois dérivable en tout point de $]a ; b[$, sa dérivée seconde étant positive",
          "f est de classe C1 sur $]a ; b[$",
          "f est uniformément continue sur tout l'intervalle ouvert $]a ; b[$, y compris au voisinage des bornes a et b"
        ],
        explanations: [
          "",
          "Une fonction convexe peut avoir un point anguleux, comme $x \\mapsto |x|$ en $0$. La condition $f'' \\ge 0$ suppose que $f$ est déjà deux fois dérivable.",
          "$x \\mapsto |x|$ est convexe sur $\\mathbb{R}$, mais n'est pas dérivable en $0$. Que peut-on dire des pentes de chaque côté de ce point ?",
          "Près des bornes, une fonction convexe peut tendre vers $+\\infty$ : pensez à $x \\mapsto \\frac{1}{x}$ sur $]0 ; 1[$."
        ],
        correctIndex: 0,
        answer: "f est continue et admet en tout point des dérivées à gauche et à droite, avec $f'_g \\le f'_d$",
        hint1: "Penser au lemme des trois cordes : le taux d'accroissement est croissant par rapport à chaque variable.",
        solution: "D'après le lemme des trois cordes, pour $x \\in ]a ; b[$, le taux d'accroissement $t \\mapsto \\frac{f(t) - f(x)}{t - x}$ est croissant. Il admet donc des limites à gauche et à droite finies en $x$, d'où l'existence de $f'_g(x)$ et $f'_d(x)$ avec $f'_g(x) \\le f'_d(x)$. En particulier, $f$ est dérivable à droite et à gauche en tout point, ce qui entraîne immédiatement sa continuité sur $]a ; b[$. De plus, $f$ est localement lipschitzienne sur tout compact intérieur."
      }
    ],

    'capes-09': [
      {
        id: 'capes-09-1',
        chapterId: 'capes-09',
        tier: 1,
        title: "Critère de d'Alembert et cas douteux",
        statement: "Pour $n \\geq 1$, on pose $u_n = \\frac{n^2}{3^n}$. Calculer $\\ell = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n}$ et en déduire la nature de $\\sum u_n$. Saisir la valeur de $\\ell$.",
        type: "exact",
        answer: "1/3",
        hint1: "Formez le quotient et séparez la partie polynomiale de la partie exponentielle.",
        hint2: "$\\frac{u_{n+1}}{u_n} = \\left(\\frac{n+1}{n}\\right)^2 \\times \\frac{3^n}{3^{n+1}}$. Passez à la limite.",
        solution: "$\\frac{u_{n+1}}{u_n} = \\left(1 + \\frac{1}{n}\\right)^2 \\times \\frac{1}{3} \\xrightarrow[n \\to +\\infty]{} \\frac{1}{3}$. Comme $\\ell < 1$, la règle de d'Alembert assure que $\\sum u_n$ converge. Rappel : la règle ne permet pas de conclure lorsque $\\ell = 1$."
      },
      {
        id: 'capes-09-2',
        chapterId: 'capes-09',
        tier: 2,
        title: "Majoration du reste d'une série alternée",
        statement: "Soit $S = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{(2n+1)!}$ et $S_N$ sa somme partielle d'indice $N$. Le critère spécial des séries alternées donne $|S - S_N| \\leq \\frac{1}{(2N+3)!}$. Déterminer le plus petit entier $N$ pour lequel cette majoration garantit $|S - S_N| \\leq 10^{-6}$.",
        type: "exact",
        answer: "4",
        hint1: "Cherchez le plus petit entier impair $m = 2N + 3$ tel que $m! \\geq 10^6$.",
        hint2: "Calculez $9!$ et $11!$, puis comparez à $10^6$. Vous en déduirez $N$ à partir de $m = 2N + 3$.",
        solution: "Il faut $(2N + 3)! \\geq 10^6$. Or $9! = 362\\,880 < 10^6$ et $11! = 39\\,916\\,800 \\geq 10^6$. Le plus petit $m = 2N + 3$ convenable est donc $11$, soit $N = 4$."
      },
      {
        id: 'capes-09-3',
        chapterId: 'capes-09',
        tier: 3,
        title: "Produit de Cauchy de deux séries semi-convergentes",
        statement: "On considère la série $u_n = \\frac{(-1)^n}{\\sqrt{n+1}}$ pour $n \\ge 0$. Cette série est convergente (CSSA). Que peut-on dire du produit de Cauchy $w_n = \\sum_{k=0}^n u_k u_{n-k}$ de cette série par elle-même ?",
        type: "mcq",
        options: [
          "Elle diverge grossièrement, car $|w_n| \\ge 1$ pour tout $n$",
          "La série produit $\\sum w_n$ converge absolument",
          "La série produit $\\sum w_n$ converge, et sa somme vaut $(\\sum u_n)^2$",
          "La série produit $\\sum w_n$ a pour somme 0"
        ],
        explanations: [
          "",
          "Le théorème qui donne l'absolue convergence du produit suppose celle des deux séries, or $\\sum \\frac{1}{\\sqrt{n+1}}$ diverge : il ne s'applique pas ici.",
          "Cette égalité demande l'absolue convergence d'au moins une des deux séries (théorème de Mertens). Ici, $\\sum u_n$ n'est que semi-convergente.",
          "Une somme nulle suppose d'abord que la série converge, donc que $w_n \\to 0$. Or, dans $w_n$, tous les termes ont le même signe : calculez $w_0$ et $w_1$."
        ],
        correctIndex: 0,
        answer: "Elle diverge grossièrement, car $|w_n| \\ge 1$ pour tout $n$",
        hint1: "Calculer le terme général : $w_n = (-1)^n \\sum_{k=0}^n \\frac{1}{\\sqrt{(k+1)(n-k+1)}}$ et majorer le dénominateur par $(n+2)/2$ afin de minorer chaque terme.",
        solution: "On a $w_n = \\sum_{k=0}^n \\frac{(-1)^k}{\\sqrt{k+1}} \\frac{(-1)^{n-k}}{\\sqrt{n-k+1}} = (-1)^n \\sum_{k=0}^n \\frac{1}{\\sqrt{(k+1)(n-k+1)}}$. Par l'inégalité arithmético-géométrique, $(k+1)(n-k+1) \\le (\\frac{k+1+n-k+1}{2})^2 = (\\frac{n+2}{2})^2$. Donc $\\sqrt{(k+1)(n-k+1)} \\le \\frac{n+2}{2}$, d'où $\\frac{1}{\\sqrt{(k+1)(n-k+1)}} \\ge \\frac{2}{n+2}$. La somme comporte $n+1$ termes, donc $|w_n| \\ge (n+1) \\frac{2}{n+2} \\ge 1$ pour tout $n \\ge 0$ (ce minorant tend vers 2 ; en reconnaissant une somme de Riemann, on montre même que $|w_n| \\to \\int_0^1 \\frac{dx}{\\sqrt{x(1-x)}} = \\pi$). Le terme général ne tend pas vers 0 : la série est grossièrement divergente. Cela illustre que l'absolue convergence d'au moins une des séries est indispensable dans le théorème de Mertens."
      },
      {
        id: 'capes-09-4',
        chapterId: 'capes-09',
        tier: 4,
        title: "Un réarrangement de la série harmonique alternée",
        statement: "La série $\\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n}$ converge vers $\\ln 2$ sans converger absolument. On la réarrange en prenant deux termes positifs pour un négatif : $1 + \\frac{1}{3} - \\frac{1}{2} + \\frac{1}{5} + \\frac{1}{7} - \\frac{1}{4} + \\dots$. On admet que cette nouvelle série converge. Sa somme s'écrit $c\\ln 2$ : déterminer le réel $c$.",
        type: "exact",
        answer: "3/2",
        hint1: "Exprimez la somme des $3n$ premiers termes à l'aide de $H_m = \\sum_{k=1}^m \\frac{1}{k}$, puis utilisez $H_m = \\ln m + \\gamma + o(1)$.",
        hint2: "Les $2n$ premiers impairs et les $n$ premiers pairs donnent $S_{3n} = H_{4n} - \\frac{1}{2}H_{2n} - \\frac{1}{2}H_n$. Reportez le développement asymptotique.",
        solution: "La somme des $3n$ premiers termes vaut $S_{3n} = \\sum_{k=1}^{2n} \\frac{1}{2k-1} - \\sum_{k=1}^{n} \\frac{1}{2k} = H_{4n} - \\frac{1}{2}H_{2n} - \\frac{1}{2}H_n$. Avec $H_m = \\ln m + \\gamma + o(1)$, on obtient $S_{3n} = \\ln(4n) - \\frac{1}{2}\\ln(2n) - \\frac{1}{2}\\ln n + o(1) = 2\\ln 2 - \\frac{1}{2}\\ln 2 + o(1)$. Les termes tendant vers $0$, la somme vaut $\\frac{3}{2}\\ln 2$ : $c = \\frac{3}{2}$. Ce résultat diffère de $\\ln 2$, illustration du théorème de réarrangement de Riemann : une série semi-convergente peut, après réarrangement, converger vers n'importe quel réel."
      }
    ],

    'capes-10': [
      {
        id: 'capes-10-1',
        chapterId: 'capes-10',
        tier: 1,
        title: "Équation diophantienne et identité de Bézout",
        statement: "Soient $a, b \\in \\mathbb{Z}^*$. L'équation diophantienne $ax + by = c$ d'inconnue $(x, y) \\in \\mathbb{Z}^2$ admet au moins une solution entière si et seulement si :",
        type: "mcq",
        options: [
          "$\\mathrm{PGCD}(a, b)$ divise c",
          "$\\mathrm{PGCD}(a, b) = 1$",
          "$c$ divise $\\mathrm{PGCD}(a, b)$",
          "$\\mathrm{PPCM}(a, b)$ divise $c$"
        ],
        explanations: [
          "",
          "C'est le cas où l'équation a des solutions pour tout $c$. Mais $2x + 4y = 6$ en a aussi, alors que $\\mathrm{PGCD}(2, 4) = 2$.",
          "La divisibilité est inversée : $1$ divise $\\mathrm{PGCD}(2, 4)$, et pourtant $2x + 4y = 1$ n'a pas de solution, car le premier membre est pair.",
          "$2x + 3y = 1$ a pour solution $(-1, 1)$, alors que $\\mathrm{PPCM}(2, 3) = 6$ ne divise pas $1$."
        ],
        correctIndex: 0,
        answer: "$\\mathrm{PGCD}(a, b)$ divise c",
        hint1: "L'ensemble $a\\mathbb{Z} + b\\mathbb{Z}$ est l'idéal $d\\mathbb{Z}$ où $d = \\mathrm{PGCD}(a, b)$.",
        solution: "L'ensemble $\\{ax + by \\mid x, y \\in \\mathbb{Z}\\}$ est le sous-groupe de $\\mathbb{Z}$ engendré par $a$ et $b$. Tout sous-groupe de $\\mathbb{Z}$ est de la forme $d\\mathbb{Z}$ avec $d = \\mathrm{PGCD}(a, b)$. L'entier $c$ s'écrit donc sous la forme $ax + by$ si et seulement si $c \\in d\\mathbb{Z}$, c'est-à-dire si et seulement si $\\mathrm{PGCD}(a, b) \\mid c$."
      },
      {
        id: 'capes-10-2',
        chapterId: 'capes-10',
        tier: 2,
        title: "Algorithme d'Euclide étendu et inverse modulaire",
        statement: "Déterminer l'inverse de $7$ modulo $31$, c'est-à-dire l'entier $x$ de $\\{1, \\dots, 30\\}$ tel que $7x \\equiv 1 \\ [31]$.",
        type: "exact",
        answer: "9",
        hint1: "Utilisez l'algorithme d'Euclide étendu sur $31$ et $7$ pour écrire une relation de Bézout.",
        hint2: "$31 = 4 \\times 7 + 3$ et $7 = 2 \\times 3 + 1$. Remonte ces égalités pour exprimer $1$ en fonction de $7$ et $31$.",
        solution: "Par divisions successives, $31 = 4 \\times 7 + 3$ et $7 = 2 \\times 3 + 1$. Donc $1 = 7 - 2 \\times 3 = 7 - 2(31 - 4 \\times 7) = 9 \\times 7 - 2 \\times 31$. Ainsi $7 \\times 9 \\equiv 1 \\ [31]$ et l'inverse est $9$."
      },
      {
        id: 'capes-10-3',
        chapterId: 'capes-10',
        tier: 3,
        title: "Protocole RSA et validité pour tout message",
        statement: "Dans un chiffrement RSA, $n = 33$, l'exposant public est $e = 3$ et l'exposant privé $d = 7$. On reçoit le message chiffré $c = 18$. Déchiffrer ce message, c'est-à-dire calculer l'entier $m$ de $\\{0, \\dots, 32\\}$ tel que $m \\equiv c^d \\ [33]$.",
        type: "exact",
        answer: "6",
        hint1: "Calculez $18^7$ modulo $33$ par puissances successives, en réduisant à chaque étape.",
        hint2: "$18^2 \\equiv 27 \\ [33]$ et $18^4 \\equiv 3 \\ [33]$. Écrivez $7 = 4 + 2 + 1$ pour terminer le calcul.",
        solution: "$18^2 = 324 \\equiv 27 \\ [33]$, puis $18^4 \\equiv 27^2 = 729 \\equiv 3 \\ [33]$. Donc $18^7 = 18^4 \\times 18^2 \\times 18 \\equiv 3 \\times 27 \\times 18 = 1458 \\equiv 6 \\ [33]$. Le message est $m = 6$. Vérification : $6^3 = 216 \\equiv 18 \\ [33]$. Remarque : $\\mathrm{pgcd}(6, 33) = 3 \\neq 1$, et pourtant le déchiffrement fonctionne : on raisonne modulo $3$ et modulo $11$ séparément, le cas $p \\mid m$ étant immédiat et le petit théorème de Fermat traitant l'autre, puis on conclut par le théorème chinois."
      },
      {
        id: 'capes-10-4',
        chapterId: 'capes-10',
        tier: 4,
        title: "Théorème des restes chinois et structure d'anneaux",
        statement: "Déterminer le plus petit entier naturel $x$ tel que $x \\equiv 3 \\ [7]$, $x \\equiv 5 \\ [11]$ et $x \\equiv 6 \\ [13]$.",
        type: "exact",
        answer: "500",
        hint1: "Résolvez d'abord le système des deux premières congruences, modulo $77$, puis combinez avec la troisième. Le théorème chinois assure l'unicité modulo $1001$.",
        hint2: "Avec $x = 3 + 7k$, la deuxième congruence donne $7k \\equiv 2 \\ [11]$ et l'inverse de $7$ modulo $11$ est $8$. Vous obtenez $x \\equiv 38 \\ [77]$ ; reportez $x = 38 + 77j$ dans la dernière.",
        solution: "$x = 3 + 7k$ et $7k \\equiv 2 \\ [11]$. Comme $7 \\times 8 \\equiv 1 \\ [11]$, on a $k \\equiv 16 \\equiv 5 \\ [11]$, donc $x \\equiv 38 \\ [77]$. Posons $x = 38 + 77j$. Modulo $13$, $38 \\equiv 12$ et $77 \\equiv 12$, donc $12 + 12j \\equiv 6 \\ [13]$. Comme $12 \\equiv -1 \\ [13]$, on obtient $-1 - j \\equiv 6$, soit $j \\equiv -7 \\equiv 6 \\ [13]$. Ainsi $x = 38 + 462 = 500$, unique modulo $1001$. C'est l'isomorphisme $\\mathbb{Z}/1001\\mathbb{Z} \\simeq \\mathbb{Z}/7\\mathbb{Z} \\times \\mathbb{Z}/11\\mathbb{Z} \\times \\mathbb{Z}/13\\mathbb{Z}$ qui garantit cette unicité."
      }
    ],

    'capes-11': [
      {
        "id": "capes-11-1",
        "chapterId": "capes-11",
        "tier": 1,
        "title": "Critère de colinéarité par le déterminant",
        "statement": "Dans une base du plan, on considère $\\vec{u}(x ; y)$ et $\\vec{v}(x' ; y')$. Quelle condition est nécessaire et suffisante pour que $\\vec{u}$ et $\\vec{v}$ soient colinéaires ?",
        "type": "mcq",
        "options": [
          "$xy' - x'y = 0$",
          "$xx' + yy' = 0$",
          "$x = x'$ et $y = y'$",
          "$xy - x'y' = 0$"
        ],
        "explanations": [
          "",
          "Cette condition traduit l'orthogonalité, dans une base orthonormée. Testez-la sur $\\vec{u}(1 ; 2)$ et $\\vec{v}(2 ; 4)$, qui sont colinéaires.",
          "Cette condition traduit l'égalité des vecteurs : $\\vec{u}(1 ; 2)$ et $\\vec{v}(2 ; 4)$ sont colinéaires sans être égaux.",
          "Ces produits réunissent les deux coordonnées d'un même vecteur : avec $\\vec{u}(1 ; 2)$ et $\\vec{v}(2 ; 4)$, colinéaires, on trouve $2 - 8 \\neq 0$."
        ],
        "correctIndex": 0,
        "answer": "$xy' - x'y = 0$",
        "hint1": "Si $\\vec{u} \\neq \\vec{0}$, la colinéarité signifie qu'il existe un réel $k$ tel que $\\vec{v} = k\\vec{u}$ : comparer les « produits en croix ».",
        "solution": "Si $\\vec{v} = k\\vec{u}$, alors $x' = kx$ et $y' = ky$, donc $xy' - x'y = kxy - kxy = 0$ (de même si $\\vec{u} = k\\vec{v}$). Réciproquement, si $xy' - x'y = 0$ et $\\vec{u} = \\vec{0}$, les vecteurs sont colinéaires ; si par exemple $x \\neq 0$, on pose $k = \\frac{x'}{x}$ : alors $x' = kx$ et $y' = \\frac{x'y}{x} = ky$, donc $\\vec{v} = k\\vec{u}$ (cas $y \\neq 0$ analogue). La condition $xx' + yy' = 0$ caractérise l'orthogonalité dans une base orthonormée, et $x = x'$, $y = y'$ l'égalité des vecteurs."
      },
      {
        "id": "capes-11-2",
        "chapterId": "capes-11",
        "tier": 2,
        "title": "Retrouver un angle par la formule d'Al-Kashi",
        "statement": "Dans un triangle $ABC$, on a $AB = 3$, $AC = 4$ et $BC = \\sqrt{13}$. Calculer la mesure de l'angle $\\widehat{BAC}$, en degrés.",
        "type": "exact",
        "answer": "60",
        "acceptedAnswers": [
          "60°"
        ],
        "placeholder": "Mesure en degrés",
        "hint1": "Isoler $\\cos\\widehat{BAC}$ dans $BC^2 = AB^2 + AC^2 - 2\\,AB \\times AC \\times \\cos\\widehat{BAC}$.",
        "solution": "La formule d'Al-Kashi donne $13 = 9 + 16 - 24\\cos\\widehat{BAC}$, donc $\\cos\\widehat{BAC} = \\frac{12}{24} = \\frac{1}{2}$. Comme $\\widehat{BAC} \\in [0° ; 180°]$, on obtient $\\widehat{BAC} = 60°$. La mesure $120°$ correspondrait à un cosinus égal à $-\\frac{1}{2}$, c'est-à-dire à $BC^2 = 37$."
      },
      {
        "id": "capes-11-3",
        "chapterId": "capes-11",
        "tier": 3,
        "title": "Distance d'un point à un plan de l'espace",
        "statement": "Dans un repère orthonormé de l'espace, $\\mathcal{P}$ est le plan d'équation $x - 2y + 2z - 5 = 0$ et $A(1 ; 1 ; 1)$. Calculer la distance du point $A$ au plan $\\mathcal{P}$, sous forme de fraction irréductible.",
        "type": "exact",
        "answer": "4/3",
        "placeholder": "Ex. : 5/2",
        "hint1": "Chercher le projeté orthogonal $H$ de $A$ sous la forme $H = A + t\\vec{n}$, avec $\\vec{n}(1 ; -2 ; 2)$ normal à $\\mathcal{P}$.",
        "solution": "Le point $A + t\\vec{n} = (1 + t ; 1 - 2t ; 1 + 2t)$ appartient à $\\mathcal{P}$ lorsque $(1 + t) - 2(1 - 2t) + 2(1 + 2t) - 5 = 0$, soit $9t - 4 = 0$, donc $t = \\frac{4}{9}$. La distance cherchée est $AH = |t|\\,\\|\\vec{n}\\| = \\frac{4}{9} \\times 3 = \\frac{4}{3}$, ce que confirme la formule $\\frac{|1 - 2 + 2 - 5|}{\\sqrt{1 + 4 + 4}} = \\frac{4}{3}$. La valeur $\\frac{4}{9}$ oublie de multiplier par la norme de $\\vec{n}$."
      },
      {
        "id": "capes-11-4",
        "chapterId": "capes-11",
        "tier": 4,
        "title": "Composée de deux homothéties",
        "statement": "Soit $A$ et $B$ deux points distincts du plan, $h_1$ l'homothétie de centre $A$ et de rapport $2$, et $h_2$ l'homothétie de centre $B$ et de rapport $\\frac{1}{2}$. Quelle est la transformation $h_2 \\circ h_1$ ?",
        "type": "mcq",
        "options": [
          "La translation de vecteur $\\frac{1}{2}\\overrightarrow{AB}$",
          "L'identité du plan",
          "La translation de vecteur $\\overrightarrow{AB}$",
          "La symétrie centrale dont le centre est le milieu du segment $[AB]$"
        ],
        "explanations": [
          "",
          "Le produit des rapports vaut bien $1$, mais les centres sont distincts : calculez l'image de $A$ par $h_2 \\circ h_1$.",
          "$h_1$ laisse $A$ fixe. Où se trouve alors $h_2(A)$ sur le segment $[AB]$ ?",
          "Une symétrie centrale est une homothétie de rapport $-1$. Ici, le produit des rapports vaut $2 \\times \\frac{1}{2} = 1$."
        ],
        "correctIndex": 0,
        "answer": "La translation de vecteur $\\frac{1}{2}\\overrightarrow{AB}$",
        "hint1": "Exprimer $\\overrightarrow{AM_1}$ puis $\\overrightarrow{BM_2}$, où $M_1 = h_1(M)$ et $M_2 = h_2(M_1)$, et calculer $\\overrightarrow{MM_2}$ par la relation de Chasles.",
        "solution": "Pour tout point $M$, $\\overrightarrow{AM_1} = 2\\overrightarrow{AM}$ et $\\overrightarrow{BM_2} = \\frac{1}{2}\\overrightarrow{BM_1}$. Alors $\\overrightarrow{MM_2} = \\overrightarrow{MB} + \\frac{1}{2}\\overrightarrow{BM_1} = \\overrightarrow{MB} + \\frac{1}{2}(\\overrightarrow{BA} + 2\\overrightarrow{AM}) = \\overrightarrow{MB} + \\overrightarrow{AM} + \\frac{1}{2}\\overrightarrow{BA} = \\overrightarrow{AB} - \\frac{1}{2}\\overrightarrow{AB} = \\frac{1}{2}\\overrightarrow{AB}$. Le vecteur $\\overrightarrow{MM_2}$ ne dépend pas de $M$ : $h_2 \\circ h_1$ est la translation de vecteur $\\frac{1}{2}\\overrightarrow{AB}$, non triviale car $A \\neq B$. Plus généralement, la composée de deux homothéties de rapports $k$ et $k'$ est une homothétie de rapport $kk'$ si $kk' \\neq 1$, et une translation si $kk' = 1$."
      }
    ],

    'capes-12': [
      {
        "id": "capes-12-1",
        "chapterId": "capes-12",
        "tier": 1,
        "title": "Inverse d'un nombre complexe",
        "statement": "L'inverse du nombre complexe $3 + 4i$ s'écrit $a + bi$, où $a$ et $b$ sont réels. Déterminer le couple $(a ; b)$, à saisir sous la forme $(a;b)$.",
        "type": "exact",
        "answer": "(3/25;-4/25)",
        "acceptedAnswers": [
          "(0,12;-0,16)"
        ],
        "placeholder": "Ex. : (1/2;-3/5)",
        "hint1": "Multiplier le numérateur et le dénominateur de $\\frac{1}{3 + 4i}$ par le conjugué du dénominateur.",
        "solution": "$\\frac{1}{3 + 4i} = \\frac{3 - 4i}{(3 + 4i)(3 - 4i)} = \\frac{3 - 4i}{9 + 16} = \\frac{3}{25} - \\frac{4}{25}i$, donc $(a ; b) = \\left(\\frac{3}{25} ; -\\frac{4}{25}\\right)$. On vérifie : $(3 + 4i)(3 - 4i) = 25$. L'erreur $\\frac{1}{3} + \\frac{1}{4}i$ revient à croire que l'inverse d'une somme est la somme des inverses ; l'erreur $\\frac{3}{5} - \\frac{4}{5}i$ divise par le module au lieu de son carré."
      },
      {
        "id": "capes-12-2",
        "chapterId": "capes-12",
        "tier": 2,
        "title": "Forme exponentielle d'un nombre complexe",
        "statement": "La forme exponentielle du nombre complexe $-1 + i\\sqrt{3}$ est $r e^{i\\theta}$, avec $r \\gt 0$ et $\\theta \\in ]-\\pi ; \\pi]$. Déterminer le couple $(r ; \\theta)$, à saisir sous la forme $(r;θ)$.",
        "type": "exact",
        "answer": "(2;2π/3)",
        "acceptedAnswers": [
          "(2;2pi/3)"
        ],
        "placeholder": "Ex. : (3;π/4)",
        "hint1": "Calculer le module, puis chercher un réel $\\theta$ dont le cosinus et le sinus sont les coordonnées du nombre divisé par son module.",
        "solution": "$|-1 + i\\sqrt{3}| = \\sqrt{1 + 3} = 2$, et $-1 + i\\sqrt{3} = 2\\left(-\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right)$. On cherche $\\theta$ tel que $\\cos\\theta = -\\frac{1}{2}$ et $\\sin\\theta = \\frac{\\sqrt{3}}{2}$ : $\\theta = \\frac{2\\pi}{3}$ convient. Donc $-1 + i\\sqrt{3} = 2e^{\\frac{2i\\pi}{3}}$ et $(r ; \\theta) = \\left(2 ; \\frac{2\\pi}{3}\\right)$. Le module vaut $2$ et non $4$ ; l'argument $-\\frac{\\pi}{3}$ provient d'un calcul par $\\arctan(-\\sqrt{3})$ sans tenir compte du quadrant."
      },
      {
        "id": "capes-12-3",
        "chapterId": "capes-12",
        "tier": 3,
        "title": "Somme des racines cubiques de l'unité",
        "statement": "On pose $j = e^{\\frac{2i\\pi}{3}}$. Calculer $1 + j + j^2$.",
        "type": "exact",
        "answer": "0",
        "placeholder": "Un nombre",
        "hint1": "$j$ est une racine de $z^3 - 1$, qui se factorise par $z - 1$.",
        "solution": "$j^3 = e^{2i\\pi} = 1$ et $z^3 - 1 = (z - 1)(z^2 + z + 1)$. Comme $j \\neq 1$, on obtient $1 + j + j^2 = 0$. Géométriquement, les points d'affixes $1$, $j$, $j^2$ forment un triangle équilatéral de centre $O$, dont l'isobarycentre est l'origine. On peut aussi calculer : $j = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ et $j^2 = \\bar{j} = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}$."
      },
      {
        "id": "capes-12-4",
        "chapterId": "capes-12",
        "tier": 4,
        "title": "Caractérisation d'un triangle équilatéral",
        "statement": "Les points $A$, $B$, $C$ distincts ont pour affixes $a$, $b$, $c$. On suppose que $\\frac{c - a}{b - a} = e^{\\frac{i\\pi}{3}}$. Que peut-on en conclure ?",
        "type": "mcq",
        "options": [
          "Le triangle $ABC$ est équilatéral",
          "Le triangle $ABC$ est rectangle en $A$",
          "Les points $A$, $B$, $C$ sont alignés",
          "Le triangle $ABC$ est isocèle en $B$ sans être équilatéral"
        ],
        "explanations": [
          "",
          "Un angle droit en $A$ correspondrait à un quotient imaginaire pur, d'argument $\\pm\\frac{\\pi}{2}$. Quel est l'argument ici ?",
          "Des points alignés donneraient un quotient réel. Or $e^{\\frac{i\\pi}{3}}$ ne l'est pas.",
          "Le module du quotient vaut $1$, donc $AC = AB$ : quel est alors le sommet principal ? Et que donne en plus l'argument ?"
        ],
        "correctIndex": 0,
        "answer": "Le triangle $ABC$ est équilatéral",
        "hint1": "Interpréter le module et un argument du quotient $\\frac{c - a}{b - a}$ en termes de longueurs et d'angle orienté.",
        "solution": "Le module donne $\\frac{AC}{AB} = 1$, donc $AC = AB$, et un argument donne $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\frac{\\pi}{3} \\pmod{2\\pi}$. Le triangle $ABC$ est isocèle en $A$ avec un angle principal de $60°$ : ses deux autres angles valent aussi $60°$, il est équilatéral (et direct). Autrement dit, $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\\frac{\\pi}{3}$. Le quotient serait réel pour des points alignés et imaginaire pur pour un angle droit en $A$."
      },
      {
        "id": "capes-12-5",
        "chapterId": "capes-12",
        "tier": 4,
        "title": "Produit portant sur les racines de l'unité",
        "statement": "Soit $n \\ge 2$ un entier et $\\omega = e^{\\frac{2i\\pi}{n}}$. Exprimer en fonction de $n$ le produit $\\prod_{k=1}^{n-1}(1 - \\omega^k)$.",
        "type": "exact",
        "answer": "n",
        "placeholder": "Expression en n",
        "hint1": "Factoriser $X^n - 1$ à l'aide de ses racines dans $\\mathbb{C}$, puis simplifier par $X - 1$ avant d'évaluer en un point bien choisi.",
        "solution": "Les racines de $X^n - 1$ sont les $\\omega^k$ pour $0 \\le k \\le n - 1$, toutes simples, donc $X^n - 1 = (X - 1)\\prod_{k=1}^{n-1}(X - \\omega^k)$. Par ailleurs $X^n - 1 = (X - 1)(1 + X + \\cdots + X^{n-1})$. L'anneau des polynômes étant intègre, on simplifie par $X - 1$ : $\\prod_{k=1}^{n-1}(X - \\omega^k) = 1 + X + \\cdots + X^{n-1}$. En évaluant en $1$, le produit vaut $n$. Vérification pour $n = 3$ : $(1 - j)(1 - j^2) = 1 - j - j^2 + j^3 = 3$, car $1 + j + j^2 = 0$. Interprétation : le produit des longueurs des cordes issues d'un sommet d'un polygone régulier à $n$ côtés inscrit dans le cercle unité vaut $n$. Trouver $0$, c'est confondre ce produit avec la somme des racines, ou évaluer en $1$ avant d'avoir simplifié ; trouver $n - 1$, c'est seulement compter les facteurs."
      }
    ],

    'capes-13': [
      {
        "id": "capes-13-1",
        "chapterId": "capes-13",
        "tier": 1,
        "title": "Définition de la probabilité conditionnelle",
        "statement": "On donne $P(A) = 0{,}4$ et $P(A \\cap B) = 0{,}1$. Calculer $P_A(B)$.",
        "type": "exact",
        "answer": "0,25",
        "acceptedAnswers": [
          "1/4"
        ],
        "placeholder": "Nombre décimal ou fraction",
        "hint1": "Une probabilité conditionnelle est un quotient : on divise la probabilité de l'intersection par celle de l'événement par lequel on conditionne.",
        "solution": "$P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0{,}1}{0{,}4} = 0{,}25$. Le produit $0{,}4 \\times 0{,}1 = 0{,}04$ et la valeur $0{,}1$ confondent la probabilité conditionnelle avec celle de l'intersection."
      },
      {
        "id": "capes-13-2",
        "chapterId": "capes-13",
        "tier": 2,
        "title": "Formule des probabilités totales",
        "statement": "On donne $P(A) = 0{,}3$, $P_A(B) = 0{,}6$ et $P_{\\bar{A}}(B) = 0{,}2$. Calculer $P(B)$.",
        "type": "exact",
        "answer": "0,32",
        "acceptedAnswers": [
          "8/25"
        ],
        "placeholder": "Nombre décimal",
        "hint1": "Utiliser la partition formée par $A$ et son contraire, puis sommer les probabilités des deux chemins de l'arbre qui mènent à $B$.",
        "solution": "$P(\\bar{A}) = 0{,}7$ et, par la formule des probabilités totales, $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B) = 0{,}3 \\times 0{,}6 + 0{,}7 \\times 0{,}2 = 0{,}18 + 0{,}14 = 0{,}32$. La valeur $0{,}8$ additionne des probabilités conditionnelles ; $0{,}4$ en fait la moyenne sans pondération ; $0{,}18$ oublie le second chemin."
      },
      {
        "id": "capes-13-4",
        "chapterId": "capes-13",
        "tier": 2,
        "title": "Indépendance et événement contraire",
        "statement": "$A$ et $B$ sont deux événements indépendants avec $P(A) = 0{,}5$ et $P(B) = 0{,}4$. Calculer la probabilité de $A \\cup B$.",
        "type": "exact",
        "answer": "0,7",
        "acceptedAnswers": [
          "7/10"
        ],
        "placeholder": "Nombre décimal",
        "hint1": "Exprimer la probabilité de la réunion à l'aide de celle de l'intersection, ou passer à l'événement contraire en utilisant l'indépendance des contraires.",
        "solution": "Par indépendance, $P(A \\cap B) = 0{,}5 \\times 0{,}4 = 0{,}2$, donc $P(A \\cup B) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$. Autre méthode : $\\bar{A}$ et $\\bar{B}$ sont indépendants, donc $P(\\overline{A \\cup B}) = P(\\bar{A} \\cap \\bar{B}) = 0{,}5 \\times 0{,}6 = 0{,}3$ et $P(A \\cup B) = 0{,}7$. La valeur $0{,}9$ suppose les événements incompatibles, ce qui contredit l'indépendance."
      },
      {
        "id": "capes-13-3",
        "chapterId": "capes-13",
        "tier": 3,
        "title": "Test de dépistage et formule de Bayes",
        "statement": "Une maladie touche 2 % d'une population. Un test est positif chez 95 % des malades et chez 5 % des personnes saines. Une personne a un test positif. Calculer la probabilité qu'elle soit malade, arrondie au centième.",
        "type": "exact",
        "answer": "0,28",
        "placeholder": "Arrondi au centième",
        "hint1": "Construire l'arbre (malade ou non, puis test positif ou non), calculer la probabilité d'un test positif, puis inverser le conditionnement.",
        "solution": "$P(T) = 0{,}02 \\times 0{,}95 + 0{,}98 \\times 0{,}05 = 0{,}019 + 0{,}049 = 0{,}068$, puis $P_T(M) = \\frac{0{,}019}{0{,}068} = \\frac{19}{68} \\approx 0{,}28$. Bien que le test soit fiable, près des trois quarts des tests positifs concernent des personnes saines, car la maladie est rare. Répondre $0{,}95$, c'est confondre $P_T(M)$ et $P_M(T)$."
      },
      {
        "id": "capes-13-5",
        "chapterId": "capes-13",
        "tier": 4,
        "title": "Transmission par relais et état stationnaire",
        "statement": "Un message est transmis de relais en relais. S'il est exact à l'entrée d'un relais, il est exact à la sortie avec probabilité $0{,}9$ ; s'il est inexact à l'entrée, il est exact à la sortie avec probabilité $0{,}2$. On note $p_n$ la probabilité que le message soit exact après $n$ relais, $p_0 \\in [0 ; 1]$ étant quelconque. Déterminer la limite de la suite $(p_n)$, sous forme de fraction irréductible.",
        "type": "exact",
        "answer": "2/3",
        "placeholder": "Ex. : 3/4",
        "hint1": "Exprimer $p_{n+1}$ en fonction de $p_n$ à l'aide de la formule des probabilités totales, puis reconnaître une suite arithmético-géométrique.",
        "solution": "Notons $E_n$ l'événement « le message est exact après $n$ relais ». La formule des probabilités totales, appliquée à la partition $\\{E_n, \\overline{E_n}\\}$, donne $p_{n+1} = 0{,}9\\,p_n + 0{,}2\\,(1 - p_n) = 0{,}7\\,p_n + 0{,}2$ (si $p_n$ vaut $0$ ou $1$, le terme de probabilité nulle disparaît et la relation reste vraie). Le réel $\\ell$ vérifiant $\\ell = 0{,}7\\,\\ell + 0{,}2$ est $\\ell = \\frac{2}{3}$, et $p_n - \\frac{2}{3} = 0{,}7^n\\left(p_0 - \\frac{2}{3}\\right)$. Comme $|0{,}7| \\lt 1$, la suite converge vers $\\frac{2}{3}$, quelle que soit la valeur de $p_0$ : c'est l'état stationnaire d'une chaîne de Markov à deux états. La valeur $\\frac{2}{7}$ divise par $0{,}7$ au lieu de $1 - 0{,}7$ ; $\\frac{9}{11}$ normalise à tort $\\frac{0{,}9}{0{,}9 + 0{,}2}$."
      }
    ],

    'capes-14': [
      {
        "id": "capes-14-1",
        "chapterId": "capes-14",
        "tier": 1,
        "title": "Moyenne pondérée",
        "statement": "Dans une série, la valeur $10$ a l'effectif $3$ et la valeur $15$ a l'effectif $2$. Calculer la moyenne de la série.",
        "type": "exact",
        "answer": "12",
        "placeholder": "Un nombre",
        "hint1": "Multiplier chaque valeur par son effectif, additionner, puis diviser par l'effectif total.",
        "solution": "$\\bar{x} = \\frac{3 \\times 10 + 2 \\times 15}{3 + 2} = \\frac{60}{5} = 12$. Ce résultat est bien compris entre $10$ et $15$, et plus proche de $10$, qui a le plus grand effectif. La valeur $12{,}5$ est la moyenne des deux valeurs sans tenir compte des effectifs."
      },
      {
        "id": "capes-14-2",
        "chapterId": "capes-14",
        "tier": 2,
        "title": "Médiane d'une série d'effectif pair",
        "statement": "Déterminer la médiane de la série $8 ; 3 ; 12 ; 5 ; 9 ; 14$.",
        "type": "exact",
        "answer": "8,5",
        "acceptedAnswers": [
          "17/2"
        ],
        "placeholder": "Nombre décimal",
        "hint1": "Commencer par ranger les valeurs dans l'ordre croissant ; l'effectif est pair.",
        "solution": "La série ordonnée est $3 ; 5 ; 8 ; 9 ; 12 ; 14$. L'effectif $6$ est pair : la médiane est la demi-somme des 3e et 4e valeurs, $\\frac{8 + 9}{2} = 8{,}5$. Les valeurs $12$ et $5$ proviennent de la lecture des valeurs centrales de la série non ordonnée."
      },
      {
        "id": "capes-14-3",
        "chapterId": "capes-14",
        "tier": 3,
        "title": "Écart type et transformation affine",
        "statement": "Une série a pour moyenne $20$ et pour écart type $4$. On transforme chaque valeur $x$ en $y = -3x + 5$. Calculer l'écart type de la nouvelle série.",
        "type": "exact",
        "answer": "12",
        "placeholder": "Un nombre",
        "hint1": "Une translation ne modifie pas la dispersion ; seul le coefficient multiplicateur intervient, et un écart type est toujours positif.",
        "solution": "$V_y = (-3)^2V_x = 9 \\times 16 = 144$, donc $\\sigma_y = |-3| \\times 4 = 12$. Un écart type ne peut pas être négatif ; la valeur $-7$ applique la transformation à l'écart type comme à une valeur ; $36$ multiplie l'écart type par $a^2$, ce qui vaut pour la variance. La nouvelle moyenne est $-3 \\times 20 + 5 = -55$."
      },
      {
        "id": "capes-14-4",
        "chapterId": "capes-14",
        "tier": 4,
        "title": "Droite des moindres carrés",
        "statement": "Pour une série à deux variables, on a $\\bar{x} = 4$, $\\bar{y} = 10$, $V_x = 2{,}5$ et $\\mathrm{cov}(x, y) = 5$. La droite d'ajustement de $y$ en $x$ par la méthode des moindres carrés a pour équation $y = ax + b$. Déterminer le couple $(a ; b)$, à saisir sous la forme $(a;b)$.",
        "type": "exact",
        "answer": "(2;2)",
        "placeholder": "Ex. : (3;-1)",
        "hint1": "Le coefficient directeur est le quotient de la covariance par la variance de $x$, et la droite passe par le point moyen.",
        "solution": "$a = \\frac{\\mathrm{cov}(x, y)}{V_x} = \\frac{5}{2{,}5} = 2$ et $b = \\bar{y} - a\\bar{x} = 10 - 8 = 2$, donc $y = 2x + 2$ et $(a ; b) = (2 ; 2)$. On vérifie que le point moyen $G(4 ; 10)$ appartient à la droite. L'équation $y = 0{,}5x + 8$ inverse le quotient ; $y = 2x + 10$ ne passe pas par $G$."
      },
      {
        "id": "capes-14-5",
        "chapterId": "capes-14",
        "tier": 4,
        "title": "Variance d'une réunion de deux séries",
        "statement": "Une série $S_1$ d'effectif $40$ a pour moyenne $10$ et pour variance $4$ ; une série $S_2$ d'effectif $60$ a pour moyenne $15$ et pour variance $9$. Calculer la variance de la série obtenue en réunissant $S_1$ et $S_2$.",
        "type": "exact",
        "answer": "13",
        "placeholder": "Un nombre",
        "hint1": "Calculer la moyenne de la réunion, puis utiliser la formule de König-Huygens pour obtenir, dans chaque série, la moyenne des carrés des valeurs.",
        "solution": "La moyenne de la réunion est $\\bar{x} = 0{,}4 \\times 10 + 0{,}6 \\times 15 = 13$. Par la formule de König-Huygens, la moyenne des carrés vaut $4 + 10^2 = 104$ dans $S_1$ et $9 + 15^2 = 234$ dans $S_2$, donc $0{,}4 \\times 104 + 0{,}6 \\times 234 = 41{,}6 + 140{,}4 = 182$ pour la réunion, d'où $V = 182 - 13^2 = 13$. On retrouve la décomposition de la variance : moyenne des variances $0{,}4 \\times 4 + 0{,}6 \\times 9 = 7$, plus variance des moyennes $0{,}4 \\times (10 - 13)^2 + 0{,}6 \\times (15 - 13)^2 = 3{,}6 + 2{,}4 = 6$. La valeur $7$ oublie la dispersion des moyennes, $6$ ne garde qu'elle, et $6{,}5$ est la moyenne non pondérée des deux variances."
      }
    ],

    'capes-15': [
      {
        "id": "capes-15-1",
        "chapterId": "capes-15",
        "tier": 1,
        "title": "Nombre de k-uplets",
        "statement": "Combien existe-t-il de mots de 3 lettres (ayant un sens ou non) formés avec les lettres A, B, C, D, chaque lettre pouvant être répétée ?",
        "type": "exact",
        "answer": "64",
        "placeholder": "Un entier",
        "hint1": "Pour chacune des trois positions, compter le nombre de choix possibles, puis appliquer le principe multiplicatif.",
        "solution": "Chaque mot est un triplet d'éléments d'un ensemble à 4 éléments : il y en a $4^3 = 64$. Le nombre $24 = 4 \\times 3 \\times 2$ correspond aux mots à lettres distinctes ; $4$ correspond au nombre de parties à 3 éléments, sans ordre ni répétition."
      },
      {
        "id": "capes-15-2",
        "chapterId": "capes-15",
        "tier": 2,
        "title": "Podium et arrangements",
        "statement": "Dix athlètes participent à une finale. De combien de façons le podium (or, argent, bronze) peut-il être composé ?",
        "type": "exact",
        "answer": "720",
        "placeholder": "Un entier",
        "hint1": "L'ordre des trois premiers compte et un athlète ne peut occuper qu'une place.",
        "solution": "On compte les triplets d'athlètes distincts : $10 \\times 9 \\times 8 = 720$. Le nombre $120 = \\binom{10}{3}$ ne tient pas compte de l'ordre (il compte les groupes de trois médaillés) ; $1000 = 10^3$ autorise les répétitions."
      },
      {
        "id": "capes-15-3",
        "chapterId": "capes-15",
        "tier": 3,
        "title": "Comité avec contrainte",
        "statement": "Une classe compte 12 filles et 8 garçons. Combien de délégations de 3 élèves comportant exactement 2 filles peut-on former ?",
        "type": "exact",
        "answer": "528",
        "placeholder": "Un entier",
        "hint1": "Choisir séparément les filles et le garçon, sans tenir compte de l'ordre, puis appliquer le principe multiplicatif.",
        "solution": "On choisit 2 filles parmi 12 et 1 garçon parmi 8 : $\\binom{12}{2}\\binom{8}{1} = 66 \\times 8 = 528$. Le nombre $1140 = \\binom{20}{3}$ compte toutes les délégations ; $1056 = 12 \\times 11 \\times 8$ ordonne les deux filles ; $74 = 66 + 8$ additionne au lieu de multiplier."
      },
      {
        "id": "capes-15-4",
        "chapterId": "capes-15",
        "tier": 4,
        "title": "Coefficient dans un développement",
        "statement": "Quel est le coefficient de $x^2$ dans le développement de $(1 + 2x)^5$ ?",
        "type": "exact",
        "answer": "40",
        "placeholder": "Un entier",
        "hint1": "Utiliser la formule du binôme : le terme en $x^2$ provient de $\\binom{5}{2}(2x)^2$.",
        "solution": "D'après la formule du binôme, $(1 + 2x)^5 = \\sum_{k=0}^{5}\\binom{5}{k}(2x)^k$. Le terme en $x^2$ est $\\binom{5}{2}(2x)^2 = 10 \\times 4x^2 = 40x^2$. Trouver $10$, c'est oublier la puissance de $2$ ; trouver $20$, c'est ne pas l'élever au carré ; $80$ correspond au coefficient de $x^3$."
      },
      {
        "id": "capes-15-5",
        "chapterId": "capes-15",
        "tier": 4,
        "title": "Surjections et principe d'inclusion-exclusion",
        "statement": "Combien existe-t-il d'applications surjectives d'un ensemble à $4$ éléments sur un ensemble à $3$ éléments ?",
        "type": "exact",
        "answer": "36",
        "placeholder": "Un entier",
        "hint1": "Compter les applications qui évitent au moins un élément d'arrivée à l'aide du principe d'inclusion-exclusion, ou décrire directement les antécédents dans une surjection.",
        "solution": "Il y a $3^4 = 81$ applications. Pour $y$ dans l'ensemble d'arrivée $F$, notons $A_y$ l'ensemble des applications dont $y$ n'est pas une valeur. Par inclusion-exclusion, les applications non surjectives sont au nombre de $3 \\times 2^4 - 3 \\times 1^4 + 0 = 45$, car une application ne peut éviter les trois éléments à la fois. Il reste $81 - 45 = 36$ surjections. Vérification directe : dans une surjection, un élément de $F$ a exactement deux antécédents et les deux autres un seul ; on choisit la paire d'antécédents, soit $\\binom{4}{2} = 6$ choix, puis on envoie bijectivement les trois blocs sur $F$, soit $3! = 6$ choix, d'où $36$. Trouver $33$, c'est s'arrêter à $81 - 48$ en oubliant le terme correctif, le nombre $81$ compte toutes les applications, et $24 = \\binom{4}{3} \\times 3!$ n'attribue pas le quatrième élément."
      }
    ],

    'capes-oral2': [
      // =========================================================================
      // PALIER 1 : SOCLE DÉONTOLOGIQUE & CADRE RÉPUBLICAIN
      // =========================================================================
      {
        id: 'capes-oral2-1',
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Devoir de stricte neutralité de l'enseignant en classe",
        statement: "Un enseignant stagiaire de mathématiques porte une médaille religieuse autour du cou. En début de cours, la médaille ressort de son col de façon visible. Un élève l'interroge : « Monsieur, vous êtes croyant ? Quelle est votre religion ? ». Que doit faire l'enseignant au regard du cadre déontologique ?",
        type: "mcq",
        options: [
          "Ranger la médaille, répondre avec courtoisie qu'un professeur de l'école publique ne fait pas état de ses convictions, puis reprendre le cours",
          "Répondre franchement à la question, puisque la liberté de conscience lui est garantie comme à tout citoyen, à condition de ne pas chercher à convaincre les élèves",
          "Garder la médaille visible puisqu'elle est de petite taille : seuls les signes ostensibles sont interdits aux enseignants",
          "Profiter de la question pour organiser un échange sur les religions des élèves afin de montrer que l'école respecte toutes les croyances"
        ],
        explanations: [
          "",
          "La liberté de conscience est garantie, mais devant les élèves, dire sa croyance est déjà la manifester dans le service.",
          "La distinction entre signes discrets et ostensibles vient de la loi de 2004, qui vise les élèves. La neutralité d'un agent public est plus stricte.",
          "Interroger les élèves sur leur religion les expose et touche à leur liberté de conscience. Le cours de mathématiques n'est pas le cadre de cet échange."
        ],
        correctIndex: 0,
        answer: "Ranger la médaille, répondre avec courtoisie qu'un professeur de l'école publique ne fait pas état de ses convictions, puis reprendre le cours",
        hint1: "Un agent public n'est pas soumis à la même règle qu'un élève : pour lui, ce n'est pas seulement le signe ostensible qui est en cause.",
        solution: "1. Cadre juridique : l'article L. 121-2 du Code général de la fonction publique (ancien article 25 de la loi du 13 juillet 1983, issu de la loi du 20 avril 2016) et l'avis du Conseil d'État Marteaux (3 mai 2000) imposent aux agents du service public de l'enseignement une stricte obligation de neutralité : ils ne manifestent aucune appartenance ni opinion religieuse dans l'exercice de leurs fonctions, même par un signe discret. La règle des signes « ostensibles » de la loi de 2004 concerne les élèves, pas les personnels.\n2. Posture professionnelle : l'enseignant replace son signe sous son vêtement, ne fait pas état de ses croyances, explique calmement que la neutralité du professeur protège la liberté de conscience de tous les élèves, et reprend le cours sans polémique."
      },
      {
        id: 'capes-oral2-2',
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Portée de la loi du 15 mars 2004 sur les signes ostensibles",
        statement: "Quelle est la règle fixée par la loi du 15 mars 2004 (article L. 141-5-1 du Code de l'éducation) pour les élèves des écoles, collèges et lycées publics ?",
        type: "mcq",
        options: [
          "Les signes ou tenues manifestant ostensiblement une appartenance religieuse sont interdits ; les signes discrets restent autorisés",
          "Tout signe religieux est interdit aux élèves, y compris une petite médaille ou une croix discrète",
          "Seuls les signes ostensibles portés pendant les heures de cours sont interdits ; ils restent permis dans la cour et lors des sorties scolaires",
          "L'interdiction ne s'applique qu'aux élèves mineurs : les élèves majeurs de lycée et de classes post-baccalauréat en sont dispensés"
        ],
        explanations: [
          "",
          "Une interdiction aussi large vaut pour les personnels. Pour les élèves, cherchez quel adverbe la loi emploie devant « une appartenance religieuse ».",
          "L'interdiction suit l'élève dans toutes les activités placées sous la responsabilité de l'établissement, cour et sorties comprises.",
          "La loi ne distingue pas selon l'âge : elle vise tous les élèves des établissements publics, classes préparatoires et BTS des lycées compris."
        ],
        correctIndex: 0,
        answer: "Les signes ou tenues manifestant ostensiblement une appartenance religieuse sont interdits ; les signes discrets restent autorisés",
        hint1: "La loi vise le caractère ostensible de la manifestation, pas le signe en tant que tel, et elle s'applique à tous les élèves de l'établissement public.",
        solution: "L'article L. 141-5-1 du Code de l'éducation interdit les signes ou tenues qui manifestent ostensiblement une appartenance religieuse, par leur nature même (voile ou foulard islamique, kippa, grande croix, keshi sikh) ou en raison du comportement de l'élève. Les signes religieux discrets restent autorisés pour les élèves (CE, 5 décembre 2007). L'interdiction vaut dans l'établissement et pendant toutes les activités placées sous sa responsabilité, y compris à l'extérieur, et pour tous les élèves d'un lycée public, y compris ceux des classes préparatoires et des sections de techniciens supérieurs (Vademecum de mars 2024, fiches 3 à 5). Le règlement intérieur rappelle qu'une procédure disciplinaire est précédée d'un dialogue avec l'élève. Les personnels, eux, sont soumis à une stricte neutralité qui exclut même les signes discrets."
      },
      {
        id: 'capes-oral2-3',
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Première compétence du référentiel des métiers du professorat",
        statement: "Selon l'arrêté du 1er juillet 2013 fixant le référentiel des compétences professionnelles des métiers du professorat et de l'éducation, quelle est la première compétence commune à tous les professeurs et personnels d'éducation ?",
        type: "mcq",
        options: [
          "« Faire partager les valeurs de la République », dont la laïcité et le refus de toutes les discriminations",
          "« Maîtriser les savoirs disciplinaires et leur didactique » : connaître les contenus d'enseignement et les programmes de sa discipline",
          "« Agir en éducateur responsable et selon des principes éthiques » : veiller à la sécurité des élèves et lutter contre le harcèlement",
          "« Coopérer au sein d'une équipe » : inscrire son intervention dans un cadre collectif au service des élèves"
        ],
        explanations: [
          "",
          "Cette compétence existe, mais elle est propre aux professeurs (P1), alors que la question porte sur celles qui sont communes à tous les personnels d'éducation.",
          "Cette compétence est bien commune, mais elle est la sixième de la liste. Que place l'arrêté en tête, avant même la posture éducative ?",
          "Cette compétence est bien commune, mais elle est la dixième de la liste. L'arrêté commence par la mission première que la Nation fixe à l'École."
        ],
        correctIndex: 0,
        answer: "« Faire partager les valeurs de la République », dont la laïcité et le refus de toutes les discriminations",
        hint1: "Le référentiel place en tête la compétence qui donne son sens à la seconde partie de l'oral 2.",
        solution: "L'annexe de l'arrêté du 1er juillet 2013 ouvre la liste des compétences communes par « Faire partager les valeurs de la République » : savoir transmettre et faire partager les principes de la vie démocratique et les valeurs de la République (la liberté, l'égalité, la fraternité ; la laïcité ; le refus de toutes les discriminations) ; aider les élèves à développer leur esprit critique, à distinguer les savoirs des opinions ou des croyances, à savoir argumenter et à respecter la pensée des autres (cité par le Vademecum). Les trois autres propositions sont aussi des compétences du référentiel, mais pas la première : la maîtrise des savoirs disciplinaires relève des compétences propres aux professeurs (P1), l'éducateur responsable est la compétence 6 et la coopération en équipe la compétence 10."
      },
      {
        id: 'capes-oral2-4',
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Affichage et diffusion de la Charte de la laïcité à l'École",
        statement: "Que prévoient les textes pour la Charte de la laïcité à l'École (circulaire n° 2013-144 du 6 septembre 2013) dans les établissements publics ?",
        type: "mcq",
        options: [
          "Elle est affichée de manière visible dans les lieux d'accueil et de passage, et le chef d'établissement la fait connaître aux élèves et aux familles",
          "Elle doit obligatoirement être annexée au règlement intérieur et signée par chaque famille, faute de quoi l'inscription de l'élève n'est pas valide",
          "Elle n'est affichée que dans les salles où se déroule l'enseignement moral et civique, son explication relevant du seul professeur d'histoire-géographie",
          "Elle a valeur de règlement intérieur : ses quinze articles peuvent servir directement de fondement à une sanction sans autre texte"
        ],
        explanations: [
          "",
          "La circulaire recommande de joindre la Charte au règlement intérieur, mais aucune signature ne conditionne l'inscription d'un élève.",
          "La Charte concerne toute la communauté éducative, pas une seule discipline : cherchez où chacun, familles comprises, peut la voir.",
          "La Charte est un support pédagogique : une sanction repose sur le règlement intérieur et le Code de l'éducation."
        ],
        correctIndex: 0,
        answer: "Elle est affichée de manière visible dans les lieux d'accueil et de passage, et le chef d'établissement la fait connaître aux élèves et aux familles",
        hint1: "La circulaire de 2013 distingue ce qui est demandé (l'affichage) de ce qui est seulement recommandé.",
        solution: "La circulaire du 6 septembre 2013 demande un affichage de la Charte « visible de tous », de préférence dans les lieux d'accueil et de passage, et recommande de la joindre au règlement intérieur ; sa présentation aux parents lors des réunions de rentrée permet d'en éclairer le sens. Les chefs d'établissement et directeurs d'école portent son contenu à la connaissance des élèves et de leurs parents, notamment lors de l'inscription et des réunions de rentrée (Vademecum de mars 2024, fiche 1). En quinze articles, la Charte explicite le sens de la laïcité à l'École : liberté de conscience, égalité, protection contre le prosélytisme, aucun sujet exclu du questionnement scientifique. C'est un support pédagogique de référence ; les sanctions, elles, reposent sur le règlement intérieur et le Code de l'éducation."
      },
      // =========================================================================
      // PALIER 2 : SITUATIONS DE CLASSE & CONTESTATION
      // =========================================================================
      {
        id: 'capes-oral2-5',
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Contestation d'un cours de mathématiques (probabilités et hasard)",
        statement: "En classe de 3e, lors d'une activité introduisant les probabilités avec des dés à six faces, un élève refuse de participer et déclare : « Les jeux de hasard sont interdits par ma religion, et le hasard n'existe pas car tout est écrit d'avance ». Quelle est la réaction professionnelle attendue ?",
        type: "mcq",
        options: [
          "Expliquer qu'il s'agit d'une modélisation et non d'un jeu d'argent, rappeler que tous suivent l'ensemble des enseignements, et faire faire l'exercice",
          "Proposer à l'élève un exercice de remplacement sans dé ni hasard, puisque la liberté de conscience impose d'adapter le contenu aux convictions de chacun",
          "Engager devant la classe une discussion sur la question de savoir si le hasard existe selon les différentes religions, pour convaincre l'élève par le débat",
          "Considérer le refus comme une faute disciplinaire et exclure immédiatement l'élève du cours sans autre échange"
        ],
        explanations: [
          "",
          "Adapter le programme aux convictions de chacun reviendrait à laisser une croyance décider du contenu du cours. Que dit l'article 12 de la Charte de la laïcité ?",
          "Le professeur n'a pas à juger une croyance ni à ouvrir un débat théologique en classe. Restez sur le terrain des mathématiques.",
          "Une exclusion sans échange envenime la situation et ne dit rien du fond. Avant toute sanction, quel malentendu peut-on lever ?"
        ],
        correctIndex: 0,
        answer: "Expliquer qu'il s'agit d'une modélisation et non d'un jeu d'argent, rappeler que tous suivent l'ensemble des enseignements, et faire faire l'exercice",
        hint1: "Aucun sujet n'est exclu du questionnement scientifique (Charte, article 12) et l'élève ne peut pas choisir les contenus qu'il suit.",
        solution: "1. Cadre juridique : les obligations des élèves comprennent l'accomplissement des tâches inhérentes à leurs études et l'assiduité (Code de l'éducation, articles L. 511-1 et R. 511-11) ; aucun élève ne peut invoquer une conviction religieuse pour contester un contenu du programme (Charte de la laïcité à l'École, article 12 ; Vademecum de mars 2024, fiches 8 et 9).\n2. Gestion pédagogique : le professeur désamorce sans agressivité, distingue le savoir mathématique (modéliser des expériences aléatoires, fréquences, probabilités) d'une croyance personnelle qu'il ne juge pas, et ne se laisse pas entraîner dans un débat théologique.\n3. Suivi : si le refus persiste, il ne s'enferme pas dans un bras de fer, consigne l'incident et en informe le professeur principal, le CPE et la direction, qui pourront recevoir la famille."
      },
      {
        id: 'capes-oral2-6',
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Signe religieux devenu ostensible par le comportement de l'élève",
        statement: "Une élève de collège se présente chaque jour en cours vêtue d'un large bandeau sombre masquant sa chevelure et d'une longue jupe noire. Invitée à retirer son bandeau, elle refuse systématiquement en affirmant qu'il s'agit d'un choix purement esthétique. Quelle est l'analyse conforme au Vademecum ?",
        type: "mcq",
        options: [
          "Une tenue non religieuse par nature peut le devenir par le comportement de l'élève ; sa déclaration ne suffit pas, et le dialogue précède la procédure",
          "Le bandeau et la jupe ne sont pas des signes religieux par nature : la loi de 2004 ne peut donc pas s'appliquer, quel que soit le comportement de l'élève",
          "Il suffit que l'élève affirme que sa tenue n'a aucune signification religieuse pour que l'établissement soit tenu de l'accepter sans autre discussion",
          "Le chef d'établissement peut engager immédiatement une procédure disciplinaire, la phase de dialogue n'étant exigée que pour les signes religieux par nature"
        ],
        explanations: [
          "",
          "La loi vise les signes qui manifestent ostensiblement une appartenance, pas seulement ceux qui sont religieux par nature. Regardez l'attitude de l'élève dans la durée.",
          "La parole de l'élève compte dans le dialogue, mais elle ne lie pas l'établissement, qui apprécie la permanence du port et la persistance du refus.",
          "La loi de 2004 fait précéder toute procédure disciplinaire d'un dialogue, sans distinguer selon la nature du signe."
        ],
        correctIndex: 0,
        answer: "Une tenue non religieuse par nature peut le devenir par le comportement de l'élève ; sa déclaration ne suffit pas, et le dialogue précède la procédure",
        hint1: "Se demander ce qui peut rendre une tenue ostensible : sa nature seulement, ou aussi la façon dont l'élève la porte dans la durée ?",
        solution: "Le Conseil d'État a confirmé la sanction d'une collégienne qui refusait systématiquement de retirer un bandana, auquel elle avait donné le caractère d'un signe ostensible (CE, 5 décembre 2007, n° 295671). La CAA de Paris a jugé de même pour le port quotidien d'une jupe longue sombre et d'un bandana, compte tenu du refus constant de modifier la tenue (18 avril 2017, n° 15PA04525). Les éléments d'appréciation sont la permanence du port et la persistance du refus, rapportées au comportement global de l'élève ; le fait qu'elle déclare ne pas manifester d'appartenance religieuse ne suffit pas (Vademecum de mars 2024, fiche 3). Le professeur alerte le chef d'établissement, qui conduit le dialogue avec l'élève et sa famille ; la procédure disciplinaire ne vient qu'ensuite (article L. 141-5-1, second alinéa)."
      },
      {
        id: 'capes-oral2-7',
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Demandes d'absences régulières pour motif religieux",
        statement: "Une famille informe le professeur principal que leur enfant sera systématiquement absent chaque samedi matin, où ont lieu des devoirs surveillés, pour un motif religieux. Que doit décider l'établissement ?",
        type: "mcq",
        options: [
          "Refuser une absence systématique, contraire à l'obligation d'assiduité, tout en admettant des absences pour les grandes fêtes religieuses",
          "Accepter la demande, la liberté de culte primant sur l'emploi du temps, et dispenser l'élève de tous les devoirs surveillés du samedi matin",
          "Accepter la demande à condition que la famille fournisse chaque trimestre une attestation signée par le responsable du culte concerné",
          "Refuser toute absence pour motif religieux, y compris le jour d'une grande fête, puisque l'école publique est laïque et ne reconnaît aucun culte"
        ],
        explanations: [
          "",
          "La liberté de culte ne dispense pas de l'assiduité : une absence chaque semaine est incompatible avec la scolarité et l'organisation des devoirs.",
          "Une attestation du responsable du culte ne change rien au fond : l'absence resterait hebdomadaire, donc incompatible avec la scolarité.",
          "La laïcité n'interdit pas toute souplesse : distinguez une absence exceptionnelle d'une absence chaque semaine."
        ],
        correctIndex: 0,
        answer: "Refuser une absence systématique, contraire à l'obligation d'assiduité, tout en admettant des absences pour les grandes fêtes religieuses",
        hint1: "Distinguer une absence ponctuelle pour une grande fête d'une absence qui revient chaque semaine : laquelle reste compatible avec l'obligation d'assiduité ?",
        solution: "Les élèves sont soumis à l'obligation d'assiduité (Code de l'éducation, articles L. 511-1 et R. 511-11). Des autorisations d'absence peuvent être accordées pour les grandes fêtes religieuses qui ne coïncident pas avec un jour de congé, dont la liste est rappelée chaque année (circulaire de la fonction publique du 10 février 2012), et aucun examen ni épreuve importante ne doit être organisé ces jours-là (circulaire du 18 mai 2004). En revanche, les demandes d'absence systématique ou prolongée doivent être refusées lorsqu'elles sont incompatibles avec la scolarité et l'organisation du service (CE, Assemblée, 14 avril 1995, Consistoire central des israélites de France, n° 125148) ; il en va ainsi d'une absence récurrente les samedis matin (CE, Assemblée, 14 avril 1995, n° 157653). Le CPE ou le chef d'établissement reçoit la famille pour rappeler l'obligation d'assiduité."
      },
      {
        id: 'capes-oral2-8',
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Refus de participation aux cours de natation",
        statement: "Des parents refusent que leur fille participe au cycle de natation en EPS, en invoquant la mixité et la tenue de bain, puis produisent un certificat médical qui paraît de complaisance. Que retenir de la position de la Cour européenne des droits de l'homme et du Vademecum ?",
        type: "mcq",
        options: [
          "La scolarité complète peut primer sur une dispense de natation mixte (CEDH, 2017), et un certificat douteux peut être soumis au médecin scolaire",
          "L'établissement doit organiser des créneaux de piscine non mixtes dès qu'une famille en fait la demande pour motif religieux, au nom de la liberté de culte",
          "La CEDH impose d'admettre dans le bassin toute tenue de bain couvrante, dès lors qu'elle respecte les règles d'hygiène de la piscine",
          "Un certificat médical s'impose toujours à l'établissement, qui ne peut jamais en interroger le bien-fondé ni solliciter l'avis d'un médecin"
        ],
        explanations: [
          "",
          "Aucun texte n'impose de créneaux non mixtes à la demande des familles. La Cour a mis en balance la scolarité et les convictions : qu'a-t-elle admis ?",
          "La Cour n'a rien imposé de tel, et la loi de 2004 s'applique aussi à la piscine pendant les cours d'EPS.",
          "Le certificat est en principe pris en compte, mais l'établissement n'est pas sans recours devant un doute sérieux. À qui peut-il s'adresser ?"
        ],
        correctIndex: 0,
        answer: "La scolarité complète peut primer sur une dispense de natation mixte (CEDH, 2017), et un certificat douteux peut être soumis au médecin scolaire",
        hint1: "Deux questions séparées : un motif religieux ouvre-t-il une dispense d'un enseignement obligatoire ? Un certificat médical échappe-t-il à tout contrôle ?",
        solution: "Dans l'arrêt Osmanoğlu et Kocabaş c. Suisse (10 janvier 2017, n° 29086/12), la CEDH a jugé qu'en faisant primer l'obligation de suivre intégralement la scolarité et la réussite de l'intégration sur l'intérêt privé des parents, les autorités n'avaient pas outrepassé leur marge d'appréciation. En France, l'élève suit l'ensemble des cours inscrits à son emploi du temps ; l'article L. 141-5-1 s'applique aussi à la piscine, et le burkini, tenue qui manifeste ostensiblement une appartenance religieuse, n'est pas admis dans le bassin ; les consignes d'hygiène et de sécurité ne sont pas aménagées pour un motif religieux (Vademecum de mars 2024, fiches 3 et 9). Un certificat médical qui paraît injustifié peut être soumis à l'avis du médecin de l'éducation nationale ; en cas de suspicion sérieuse, le chef d'établissement peut, en concertation avec le médecin scolaire et avec l'accord de l'autorité académique, saisir le conseil départemental de l'Ordre des médecins."
      },
      // =========================================================================
      // PALIER 3 : PARENTS, SORTIES & PÉRISCOLAIRE
      // =========================================================================
      {
        id: 'capes-oral2-9',
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Mère d'élève voilée accompagnant une sortie scolaire",
        statement: "Lors d'une sortie scolaire organisée par l'équipe de mathématiques, une mère d'élève volontaire pour accompagner le groupe se présente coiffée d'un foulard religieux. Peut-elle accompagner la classe ?",
        type: "mcq",
        options: [
          "Oui en principe : les parents accompagnateurs sont des usagers, non soumis à la neutralité ; une restriction doit reposer sur un motif précis",
          "Non : la loi du 15 mars 2004 s'applique à tous les adultes qui encadrent des élèves pendant une activité scolaire, parents compris",
          "Non : un parent accompagnateur devient un collaborateur du service public et doit donc respecter la même neutralité qu'un enseignant pendant la sortie",
          "Oui, et aucune exigence ne peut lui être imposée pendant la sortie, pas même l'abstention de tout prosélytisme devant les élèves"
        ],
        explanations: [
          "",
          "La loi du 15 mars 2004 vise les élèves des écoles, collèges et lycées publics, pas les adultes qui les accompagnent.",
          "Dans son étude du 19 décembre 2013, le Conseil d'État n'a pas soumis ces parents à la neutralité des agents. Quelle qualité leur reconnaît-il ?",
          "L'accord de principe n'efface pas la protection des élèves : un accompagnateur s'abstient de tout prosélytisme et de toute pression."
        ],
        correctIndex: 0,
        answer: "Oui en principe : les parents accompagnateurs sont des usagers, non soumis à la neutralité ; une restriction doit reposer sur un motif précis",
        hint1: "Qualifier d'abord la personne : agent du service public ou usager ? La règle applicable en découle, avec ses éventuelles limites.",
        solution: "Dans son étude du 19 décembre 2013, le Conseil d'État a considéré que les parents d'élèves ont la qualité d'usagers du service public et ne sont donc pas soumis à l'exigence de neutralité religieuse des agents publics ; il admet seulement que l'autorité recommande, au nom du bon fonctionnement du service, de s'abstenir de manifester son appartenance religieuse. Les tribunaux administratifs de Nice (9 juin 2015) et d'Amiens (15 décembre 2015) ont écarté toute interdiction de principe : seules des considérations précises, liées à l'ordre public ou au bon fonctionnement du service, peuvent fonder une restriction motivée. Le parent accompagnateur a un devoir d'exemplarité dans son comportement et ses propos et doit s'abstenir de tout prosélytisme. Enfin, le choix des accompagnateurs revient au chef d'établissement ou au directeur d'école : un parent n'a pas de droit à accompagner une sortie (Vademecum de mars 2024, fiche 23)."
      },
      {
        id: 'capes-oral2-10',
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Parent d'élève animant un atelier pédagogique en classe",
        statement: "Un parent d'élève bénévole est invité dans la classe pour co-animer avec le professeur un atelier d'algorithmique, dans des conditions proches de celles d'un enseignant. Le principe de neutralité peut-il lui être imposé ?",
        type: "mcq",
        options: [
          "Oui : un règlement intérieur peut soumettre à la neutralité les parents qui participent en classe à des activités assimilables à celles des enseignants",
          "Non : un parent d'élève reste dans tous les cas un usager du service public et ne peut jamais être soumis à la neutralité, quelle que soit l'activité qu'il exerce",
          "Oui : tout parent qui entre dans l'établissement, même pour un simple rendez-vous avec un professeur, est soumis à la neutralité des agents",
          "Non : seule une loi spécifique pourrait l'imposer à un parent, et un règlement intérieur d'établissement ne peut jamais le prévoir"
        ],
        explanations: [
          "",
          "C'est vrai pour un parent de passage. Mais l'activité exercée compte : ici, à quel métier ressemble-t-elle ?",
          "Un parent qui vient à un rendez-vous n'encadre aucune activité d'enseignement : il reste un usager. C'est l'activité qui fait la différence, pas l'entrée dans les locaux.",
          "Un arrêt de la cour administrative d'appel de Lyon (23 juillet 2019) porte justement sur un règlement intérieur de ce type. Qu'a-t-il jugé ?"
        ],
        correctIndex: 0,
        answer: "Oui : un règlement intérieur peut soumettre à la neutralité les parents qui participent en classe à des activités assimilables à celles des enseignants",
        hint1: "Un parent n'est pas soumis à la même règle selon ce qu'il fait : regarder ici si son rôle se rapproche de celui d'un enseignant.",
        solution: "Par un arrêt du 23 juillet 2019 (n° 17LY04351), la cour administrative d'appel de Lyon a admis la légalité d'un règlement intérieur soumettant au principe de neutralité les personnes, y compris les parents d'élèves, qui interviennent à l'intérieur des locaux scolaires pour participer à des activités assimilables à celles des enseignants. Le Vademecum de mars 2024 (fiche 23) en retient que la neutralité s'impose aux parents lorsqu'ils exercent ou encadrent de telles activités dans les locaux scolaires, ou lorsque des considérations précises liées à l'ordre public le justifient. En revanche, un parent qui vient chercher son enfant ou participe à une réunion n'y est pas soumis."
      },
      {
        id: 'capes-oral2-11',
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Restauration scolaire, menus confessionnels et PAI",
        statement: "Des familles demandent au collège des repas conformes à leurs prescriptions religieuses à la cantine ou, à défaut, l'établissement d'un PAI (projet d'accueil individualisé) pour que leur enfant apporte son panier-repas. Que prévoit le droit ?",
        type: "mcq",
        options: [
          "Aucun droit à un menu confessionnel : des repas différenciés sont possibles sans être obligatoires, et le PAI est réservé aux besoins de santé",
          "Le collège est tenu de proposer un menu de substitution dès qu'une famille invoque un interdit alimentaire religieux, pour chaque repas servi à la cantine",
          "Le chef d'établissement doit accepter le PAI, faute de quoi il commettrait une discrimination fondée sur la religion à l'égard de la famille",
          "Le principe de laïcité interdit à la collectivité de proposer tout repas différencié, même végétarien, puisqu'il pourrait servir un culte"
        ],
        explanations: [
          "",
          "Une demande religieuse ne crée pas d'obligation pour la collectivité, qui choisit librement les repas qu'elle propose.",
          "Refuser un PAI n'est pas discriminer : vérifiez d'abord à quels élèves ce projet est destiné.",
          "La laïcité n'interdit pas un choix de menus ouvert à tous, sans référence à un culte : la collectivité garde cette liberté."
        ],
        correctIndex: 0,
        answer: "Aucun droit à un menu confessionnel : des repas différenciés sont possibles sans être obligatoires, et le PAI est réservé aux besoins de santé",
        hint1: "Séparer les deux demandes : un menu confessionnel est-il un droit ? À quelle situation le PAI est-il réservé ?",
        solution: "L'inscription à la restauration scolaire est facultative, et le service relève de la collectivité qui en a la charge (le département pour un collège). Les collectivités peuvent librement proposer des repas différenciés pour tenir compte des préférences alimentaires ou de prescriptions médicales, sans regrouper les élèves selon leurs pratiques, mais il s'agit d'une possibilité, non d'un droit ; des menus qui ne font référence à aucun interdit alimentaire ne sont pas discriminatoires (CE, 25 octobre 2002, n° 251161). Le panier-repas prévu par le PAI (articles D. 351-4 et D. 351-9) est réservé aux élèves présentant un trouble de santé : selon la circulaire du 10 février 2021, il ne concerne que les allergies ou intolérances alimentaires médicalement avérées et « n'est pas destiné à être utilisé pour permettre un régime alimentaire lié à des choix familiaux » ; la demande ne peut donc pas être acceptée (Vademecum de mars 2024, fiche 11)."
      },
      {
        id: 'capes-oral2-12',
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Refus d'un parent de s'adresser à une enseignante",
        statement: "Lors de la remise des bulletins, un père d'élève refuse de serrer la main de la professeure de mathématiques et de s'adresser à elle en raison de son sexe, et exige de parler à un collègue masculin. Quelle est la réponse professionnelle attendue ?",
        type: "mcq",
        options: [
          "Ne pas céder, rappeler calmement que l'égalité entre les femmes et les hommes s'impose à l'École, et informer le chef d'établissement",
          "Faire appel à un collègue masculin pour que l'entretien ait lieu dans l'intérêt de l'élève, puis signaler l'incident après coup",
          "Poursuivre l'entretien sans rien dire, le comportement d'un parent relevant de sa vie privée et de ses convictions personnelles",
          "Signaler les faits au CPE pour que l'élève soit sanctionné, puisqu'il est responsable devant l'établissement de l'attitude de son père envers l'enseignante"
        ],
        explanations: [
          "",
          "Céder, même dans l'intérêt supposé de l'élève, validerait une discrimination fondée sur le sexe et désavouerait l'enseignante.",
          "Refuser de parler à une enseignante en raison de son sexe n'est pas une affaire privée : la scène se passe à l'École, qui garantit un principe précis. Lequel ?",
          "Un élève n'est pas responsable des propos de son père : une sanction ne vise que ses propres actes."
        ],
        correctIndex: 0,
        answer: "Ne pas céder, rappeler calmement que l'égalité entre les femmes et les hommes s'impose à l'École, et informer le chef d'établissement",
        hint1: "Se demander ce qui se passerait si l'on cédait : la demande du père met en cause un principe de l'École, pas une simple organisation.",
        solution: "La Charte de la laïcité à l'École rappelle que la laïcité garantit l'égalité entre les filles et les garçons (article 9) et que nul ne peut se prévaloir de son appartenance religieuse pour refuser de se conformer aux règles de l'École de la République (article 13). Le Vademecum de mars 2024 (fiche 23) cite expressément le refus de parler à un enseignant ou de lui serrer la main en raison de son sexe parmi les comportements irrespectueux à traiter. L'enseignante n'a pas à accepter cette discrimination ni à se faire remplacer : elle reste courtoise, ne s'engage pas dans une polémique, et le chef d'établissement prend le relais pour recevoir le parent et lui rappeler les règles. L'élève n'a pas à être sanctionné pour le comportement de son parent ; l'incident peut être signalé par l'application Faits établissement."
      },
      // =========================================================================
      // PALIER 4 : DILEMMES ET CONFLITS DE RÈGLES (les questions de restitution sont aux paliers 1 et 2)
      // =========================================================================
      {
        id: 'capes-oral2-13',
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Élève en danger à cause d'un jeûne et information préoccupante",
        statement: "Un élève de 11 ans fait des malaises répétés en cours, dus à un jeûne strict sans hydratation. Prévenue, la famille exige qu'on ne lui donne ni eau ni sucre à l'infirmerie pour respecter le jeûne. Quelle est l'obligation de l'équipe éducative ?",
        type: "mcq",
        options: [
          "Faire soigner l'élève sans délai, associer les personnels de santé au dialogue avec la famille et, s'il est en danger, transmettre une information préoccupante",
          "Respecter la consigne de la famille, puisque l'École ne doit pas prendre parti sur une pratique religieuse ni s'opposer à l'autorité parentale",
          "Dispenser l'élève de tous les cours pendant la durée du jeûne pour éviter les malaises, avec l'accord de la famille et du professeur principal",
          "Se contenter d'en parler à la famille : une information préoccupante n'est possible qu'en cas de maltraitance physique avérée et répétée commise par un adulte de la famille"
        ],
        explanations: [
          "",
          "L'autorité parentale s'exerce dans l'intérêt de l'enfant : elle ne permet pas de priver de soins un élève pris de malaise.",
          "Cette dispense éloigne l'élève des adultes qui peuvent l'aider, sans réduire le risque pour sa santé. Elle est aussi contraire à l'assiduité.",
          "Cette définition est trop étroite : la loi protège tout mineur en danger ou qui risque de l'être, même sans violence d'un adulte."
        ],
        correctIndex: 0,
        answer: "Faire soigner l'élève sans délai, associer les personnels de santé au dialogue avec la famille et, s'il est en danger, transmettre une information préoccupante",
        hint1: "Hiérarchiser : qu'est-ce qui passe avant une consigne familiale quand la santé d'un enfant est en jeu, et quelle voie existe si le dialogue échoue ?",
        solution: "1. Urgence : la santé de l'élève passe en premier. Il est pris en charge par l'infirmière ou les secours, qui apportent les soins nécessaires.\n2. Dialogue : le chef d'établissement réunit les enseignants, les personnels de santé et l'équipe éducative, puis conduit le dialogue avec les parents et l'élève ; l'École ne prend pas parti sur l'interprétation d'une pratique religieuse, mais rappelle les risques liés à l'absence de nutrition et d'hydratation, surtout chez les plus jeunes.\n3. Protection de l'enfance : si le dialogue n'aboutit pas et que le mineur est en danger ou risque de l'être au sens de l'article 375 du Code civil, tout membre du personnel doit informer par écrit le président du conseil départemental en adressant une information préoccupante à la cellule départementale de recueil des informations préoccupantes (article L. 226-2-1 du Code de l'action sociale et des familles), selon le protocole départemental (Vademecum de mars 2024, fiche 13)."
      },
      {
        id: 'capes-oral2-14',
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Dispositif ministériel face aux atteintes à la laïcité",
        statement: "Face à une atteinte à la laïcité dans un collège, sur quel dispositif ministériel, renforcé depuis la rentrée 2017, les enseignants et la direction peuvent-ils s'appuyer ?",
        type: "mcq",
        options: [
          "Faits établissement pour le signalement, l'équipe académique Valeurs de la République, que tout personnel peut saisir, et le Conseil des sages",
          "Une saisine directe du Conseil des sages de la laïcité par l'enseignant, qui rend dans la semaine un avis contraignant sur chaque incident signalé",
          "Le seul dépôt de plainte de l'enseignant au commissariat, aucun dispositif interne à l'Éducation nationale n'étant prévu pour ces atteintes",
          "Un signalement au rectorat réservé au chef d'établissement, les enseignants n'ayant aucun moyen de saisir eux-mêmes l'équipe académique"
        ],
        explanations: [
          "",
          "Le Conseil des sages aide à préciser la position de l'institution : il ne tranche pas chaque incident par un avis obligatoire.",
          "L'Éducation nationale a ses propres outils de signalement et d'appui, dans chaque académie. Lesquels connaissez-vous ?",
          "Le chef d'établissement signale les faits, mais il n'a pas le monopole de l'alerte : un formulaire en ligne est ouvert à d'autres que lui."
        ],
        correctIndex: 0,
        answer: "Faits établissement pour le signalement, l'équipe académique Valeurs de la République, que tout personnel peut saisir, et le Conseil des sages",
        hint1: "Chercher un dispositif à plusieurs niveaux (établissement, académie, national), et vérifier si un simple professeur peut lui aussi l'activer.",
        solution: "Depuis la rentrée 2017, une architecture renforcée accompagne la politique de laïcité. Au niveau national, le Conseil des sages de la laïcité et des valeurs de la République, placé auprès du ministre, aide à préciser la position de l'institution, notamment sur des cas inédits ; une équipe nationale Valeurs de la République anime les équipes académiques. Dans chaque académie, une équipe Valeurs de la République, placée sous la responsabilité du recteur, apporte un soutien concret aux écoles et établissements, après un signalement ou dans un accompagnement plus long. L'IEN ou le chef d'établissement signale toute atteinte par l'application Faits établissement ; l'équipe académique peut être saisie par une adresse académique dédiée ou par cette application, et tout personnel peut utiliser le formulaire en ligne « atteinte à la laïcité » des portails Éduscol et Pléiade (Vademecum de mars 2024, fiche 1)."
      },
      {
        id: "capes-oral2-15",
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Stagiaires du Greta et élèves infirmiers dans un lycée public",
        statement: "Un lycée public accueille des stagiaires adultes de la formation continue (Greta) et des étudiants d'un institut de formation en soins infirmiers (IFSI) qui y suivent des cours. Quelles règles s'appliquent au port de signes religieux ostensibles ?",
        type: "mcq",
        options: [
          "Les stagiaires du Greta échappent à la loi de 2004, le bon fonctionnement pouvant justifier des restrictions ; les étudiants infirmiers en respectent les règles au lycée",
          "Les deux publics sont des adultes qui ne relèvent pas du ministère : aucune règle relative aux signes religieux ne peut leur être appliquée",
          "Les deux publics sont des élèves du lycée, puisqu'ils y suivent des cours, et relèvent donc directement de la loi de 2004 dans tous les cas",
          "Les deux publics sont soumis à la stricte neutralité des agents publics, puisqu'ils se forment dans un lycée public à des métiers relevant du service public"
        ],
        explanations: [
          "",
          "Ne pas relever de la loi de 2004 ne veut pas dire échapper à toute règle : ces adultes partagent les locaux d'un lycée et son fonctionnement.",
          "Suivre un cours dans un lycée ne suffit pas à faire un élève de ce lycée : la formation continue et l'institut infirmier ont un autre statut.",
          "Se former à un métier du service public ne fait pas d'une personne un agent public : ces stagiaires et ces étudiants restent des usagers."
        ],
        correctIndex: 0,
        answer: "Les stagiaires du Greta échappent à la loi de 2004, le bon fonctionnement pouvant justifier des restrictions ; les étudiants infirmiers en respectent les règles au lycée",
        hint1: "Déterminer le statut de chaque public (élève ou non), puis regarder où se déroulent leurs cours.",
        solution: "Les stagiaires accueillis par un Greta ne sont pas des élèves et ne relèvent pas de l'article L. 141-5-1. La CAA de Paris a toutefois jugé que l'encadrement du port de signes religieux ostensibles par ces stagiaires peut être justifié par le bon fonctionnement de l'établissement, lorsqu'ils fréquentent les mêmes locaux que les élèves de formation initiale pendant les mêmes périodes (12 octobre 2015, n° 14PA00582) ; les restrictions doivent être nécessaires, adaptées et proportionnées. Les étudiants d'un IFSI, usagers de l'enseignement supérieur, ne sont pas soumis à la loi de 2004 en tant que tels, mais doivent en respecter les prescriptions lorsque leurs cours se déroulent dans un lycée public (CE, 28 juillet 2017, n° 390740). Aucun de ces publics n'est soumis à la neutralité des agents : ce sont des usagers (Vademecum de mars 2024, fiche 4)."
      },
      {
        id: 'capes-oral2-16',
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Méthode de réponse à une mise en situation à l'oral 2",
        statement: "Lors de la seconde partie de l'oral 2 du CAPES, le jury vous soumet une mise en situation professionnelle. Quelle démarche de réponse est la plus solide ?",
        type: "mcq",
        options: [
          "Analyser et nommer le cadre, agir calmement en classe, s'appuyer sur l'équipe et la direction, et alerter si un mineur est en danger",
          "Réciter d'abord la liste la plus longue possible de textes de loi, la connaissance des articles étant le seul critère évalué",
          "Décrire une réponse ferme prise seul en classe, pour montrer son autorité, sans évoquer l'équipe ni la direction",
          "Renvoyer immédiatement la situation au chef d'établissement sans rien faire en classe, la gestion des incidents ne relevant pas du professeur"
        ],
        explanations: [
          "",
          "Les textes appuient une analyse, ils ne la remplacent pas : le jury évalue votre manière d'agir dans la situation décrite.",
          "Agir seul est rarement une marque de solidité : quels collègues et quels responsables doivent connaître cette situation ?",
          "Le professeur a sa part de responsabilité, à commencer par ce qui se passe dans sa classe. Que faites-vous dans les premières minutes ?"
        ],
        correctIndex: 0,
        answer: "Analyser et nommer le cadre, agir calmement en classe, s'appuyer sur l'équipe et la direction, et alerter si un mineur est en danger",
        hint1: "La seconde partie de l'épreuve apprécie l'aptitude à s'approprier et à faire partager les valeurs de la République et les exigences du service public.",
        solution: "La seconde partie de l'épreuve d'entretien apprécie l'aptitude du candidat à s'approprier et à faire partager les valeurs de la République et les exigences du service public (arrêté du 25 janvier 2021, concours de niveau bac + 5) ; au concours de niveau bac + 3, l'arrêté du 17 avril 2025 modifié retient aussi les valeurs de la République et les exigences du service public, avec la projection dans le métier, la transition écologique et l'épanouissement de l'élève, et la même démarche s'applique aux mises en situation. Une réponse solide suit les étapes présentées dans le cours : 1° analyser la situation et nommer les enjeux et le cadre (par exemple la loi du 9 décembre 1905, la loi du 15 mars 2004, l'article L. 141-5-2 du Code de l'éducation issu de la loi du 26 juillet 2019, la neutralité des agents) ; 2° agir dans la classe avec calme, rappeler la règle sans débattre des croyances, protéger les élèves et poursuivre le cours ; 3° ne pas rester seul : professeur principal, CPE, chef d'établissement, famille, personnels sociaux et de santé, équipe académique Valeurs de la République ; 4° si un mineur est en danger ou risque de l'être, transmettre une information préoccupante. Citer peu de textes, mais des textes sûrs."
      },
      // PALIER 1 (suite)
      {
        id: "capes-oral2-17",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Ordre hiérarchique contestable : quand peut-on refuser d'obéir ?",
        statement: "Un professeur reçoit de sa hiérarchie une consigne qu'il juge pédagogiquement discutable. Dans quel cas le Code général de la fonction publique l'autorise-t-il à ne pas s'y conformer ?",
        type: "mcq",
        options: [
          "Seulement si l'ordre est à la fois manifestement illégal et de nature à compromettre gravement un intérêt public",
          "Dès qu'il est en désaccord avec la consigne, au nom de la liberté pédagogique reconnue à chaque enseignant",
          "Dès que l'ordre est illégal, même si l'illégalité n'est pas manifeste et ne compromet aucun intérêt public",
          "Jamais : un fonctionnaire doit exécuter tous les ordres sans exception, la responsabilité incombant à son supérieur"
        ],
        explanations: [
          "",
          "Un simple désaccord pédagogique s'exprime par les voies normales (direction, conseil pédagogique, inspection) : il ne dispense pas d'appliquer la consigne.",
          "L'illégalité compte, mais le texte est plus exigeant, sur son évidence et sur ses conséquences. Vous avez écarté les deux précisions qu'il pose.",
          "Le principe est bien l'obéissance, mais le Code général de la fonction publique prévoit une exception, étroite. Laquelle ?"
        ],
        correctIndex: 0,
        answer: "Seulement si l'ordre est à la fois manifestement illégal et de nature à compromettre gravement un intérêt public",
        hint1: "Le principe est l'obéissance hiérarchique ; l'exception repose sur deux conditions réunies en même temps.",
        solution: "Le fonctionnaire doit se conformer aux instructions de son supérieur hiérarchique, sauf si l'ordre donné est manifestement illégal et de nature à compromettre gravement un intérêt public (Code général de la fonction publique, article L. 121-10). Les deux conditions sont cumulatives. Un simple désaccord pédagogique ne suffit donc pas : on l'exprime par les voies normales (échange avec la direction, conseil pédagogique, inspection), puis on applique la consigne."
      },
      {
        id: "capes-oral2-18",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Liberté d'opinion et neutralité en service",
        statement: "Un professeur de mathématiques est engagé dans une association et dans un parti politique. Qu'en est-il au regard de son statut ?",
        type: "mcq",
        options: [
          "Sa liberté d'opinion est garantie ; il ne manifeste aucune opinion en service, et son expression publique reste mesurée",
          "Un fonctionnaire n'a pas le droit d'adhérer à un parti politique, cette interdiction découlant de son obligation de neutralité",
          "Il peut présenter ses idées politiques à ses élèves dès lors qu'il le fait de façon argumentée et en citant aussi d'autres points de vue",
          "Il doit déclarer ses engagements au chef d'établissement, qui peut les lui interdire s'ils lui paraissent incompatibles avec le service"
        ],
        explanations: [
          "",
          "La neutralité vaut dans le service, pas dans la vie de citoyen : l'adhésion à un parti est libre.",
          "Présenter plusieurs points de vue ne suffit pas : devant les élèves, le professeur n'a pas à faire connaître ses idées politiques.",
          "Aucune déclaration n'est prévue : un chef d'établissement n'a pas à contrôler les engagements privés d'un professeur."
        ],
        correctIndex: 0,
        answer: "Sa liberté d'opinion est garantie ; il ne manifeste aucune opinion en service, et son expression publique reste mesurée",
        hint1: "Distinguer ce que l'agent pense (libre), ce qu'il montre en service (neutre) et ce qu'il dit publiquement (avec mesure).",
        solution: "La liberté d'opinion est garantie aux fonctionnaires (Code général de la fonction publique, article L. 111-1) : l'adhésion à une association ou à un parti est libre. En revanche, dans l'exercice de ses fonctions, le professeur est tenu à l'obligation de neutralité (article L. 121-2) : il ne fait état d'aucune opinion devant les élèves. Hors service, son expression publique est encadrée par le devoir de réserve, dégagé par la jurisprudence, apprécié selon ses fonctions et les circonstances."
      },
      {
        id: "capes-oral2-19",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Discrétion professionnelle après un conseil de classe",
        statement: "À la sortie du collège, une mère d'élève interroge un professeur sur la situation familiale difficile d'un camarade de son fils, évoquée la veille en conseil de classe. Que doit répondre le professeur ?",
        type: "mcq",
        options: [
          "Il ne révèle rien : ce qu'il a appris dans ses fonctions relève de la discrétion professionnelle",
          "Il peut répondre puisque la mère est déléguée des parents et a elle-même assisté au conseil de classe",
          "Il peut répondre de façon générale, sans citer de détails trop personnels, pour rassurer cette mère inquiète",
          "Il l'oriente vers le professeur principal, qui est seul autorisé à communiquer ces informations aux autres familles"
        ],
        explanations: [
          "",
          "Rien dans l'énoncé ne dit que cette mère assistait au conseil. Et la situation familiale d'un autre élève ne la regarde pas.",
          "Même général, un propos confirme qu'il y a une difficulté. L'inquiétude de la mère ne lui ouvre aucun droit sur la situation d'un autre enfant.",
          "Le professeur principal est tenu aux mêmes obligations : il ne communique pas non plus à une famille la situation d'un autre élève."
        ],
        correctIndex: 0,
        answer: "Il ne révèle rien : ce qu'il a appris dans ses fonctions relève de la discrétion professionnelle",
        hint1: "L'obligation vaut pour tous les faits, informations ou documents connus à l'occasion du service.",
        solution: "Le fonctionnaire est tenu au secret professionnel dans les conditions du Code pénal et doit faire preuve de discrétion professionnelle pour tous les faits, informations ou documents dont il a connaissance dans l'exercice ou à l'occasion de ses fonctions (Code général de la fonction publique, articles L. 121-6 et L. 121-7). La situation d'un autre élève ne regarde pas cette mère. Le professeur décline poliment, sans rien confirmer."
      },
      {
        id: "capes-oral2-20",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Ce que dit la loi du 9 décembre 1905",
        statement: "Parmi les affirmations suivantes sur la loi du 9 décembre 1905 concernant la séparation des Églises et de l'État, laquelle est exacte ?",
        type: "mcq",
        options: [
          "Elle assure la liberté de conscience, garantit le libre exercice des cultes et ne reconnaît, ne salarie ni ne subventionne aucun culte",
          "Elle interdit toute manifestation religieuse dans l'espace public, y compris les processions et le port de tenues religieuses dans la rue",
          "Elle s'applique de façon identique sur tout le territoire de la République, y compris en Alsace-Moselle et dans les outre-mer",
          "C'est elle qui interdit aux élèves des écoles publiques le port de signes religieux ostensibles, dès son article premier"
        ],
        explanations: [
          "",
          "La neutralité pèse sur l'État et ses agents, pas sur les passants. Relisez l'article premier : quelles libertés la loi protège-t-elle ?",
          "En Alsace-Moselle, allemande en 1905, la loi ne s'applique pas : le régime y est concordataire.",
          "Cette interdiction date d'une autre loi, votée près d'un siècle plus tard. Celle de 1905 organise les rapports de l'État et des cultes."
        ],
        correctIndex: 0,
        answer: "Elle assure la liberté de conscience, garantit le libre exercice des cultes et ne reconnaît, ne salarie ni ne subventionne aucun culte",
        hint1: "Ses deux premiers articles posent une liberté puis une séparation.",
        solution: "L'article 1er de la loi de 1905 assure la liberté de conscience et garantit le libre exercice des cultes, sous les seules restrictions édictées dans l'intérêt de l'ordre public ; l'article 2 pose que la République ne reconnaît, ne salarie ni ne subventionne aucun culte. La loi ne s'applique pas en Alsace-Moselle, qui relève d'un régime concordataire. L'interdiction des signes ostensibles pour les élèves vient de la loi du 15 mars 2004 (article L. 141-5-1 du Code de l'éducation)."
      },
      {
        id: "capes-oral2-21",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Fondement constitutionnel de la laïcité",
        statement: "Quel texte fait de la laïcité un principe de valeur constitutionnelle ?",
        type: "mcq",
        options: [
          "L'article 1er de la Constitution de 1958, selon lequel la France est une République laïque",
          "La loi du 9 décembre 1905, qui a reçu valeur constitutionnelle lors de son adoption",
          "La Charte de la laïcité à l'École de 2013, affichée dans tous les établissements publics",
          "L'article L. 141-5-1 du Code de l'éducation, issu de la loi du 15 mars 2004"
        ],
        explanations: [
          "",
          "La loi de 1905 est fondatrice, mais c'est une loi ordinaire : elle n'a jamais reçu valeur constitutionnelle par son adoption.",
          "La Charte est un texte pédagogique diffusé par circulaire : elle rappelle le principe, elle ne lui donne pas sa valeur.",
          "Un article du Code de l'éducation issu d'une loi a valeur législative. Cherchez plus haut dans la hiérarchie des normes."
        ],
        correctIndex: 0,
        answer: "L'article 1er de la Constitution de 1958, selon lequel la France est une République laïque",
        hint1: "Seul l'un de ces textes se situe au sommet de la hiérarchie des normes.",
        solution: "L'article 1er de la Constitution de 1958 dispose que la France est une République indivisible, laïque, démocratique et sociale, qu'elle assure l'égalité devant la loi de tous les citoyens sans distinction d'origine, de race ou de religion et qu'elle respecte toutes les croyances. La loi de 1905 est une loi ordinaire ; la Charte de 2013 est un texte pédagogique diffusé par circulaire ; l'article L. 141-5-1 est une disposition législative du Code de l'éducation."
      },
      {
        id: "capes-oral2-22",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Neutralité d'un surveillant qui n'enseigne pas",
        statement: "Une assistante d'éducation, chargée de la surveillance de la cour et de la permanence, porte un signe religieux visible. Elle fait valoir qu'elle n'enseigne pas. A-t-elle raison ?",
        type: "mcq",
        options: [
          "Non : tout agent du service public de l'enseignement est tenu à la neutralité religieuse dans ses fonctions, qu'il enseigne ou non",
          "Oui : l'obligation de neutralité ne concerne que les professeurs devant leurs élèves, pendant les heures de cours",
          "Oui, à condition que le signe soit discret, comme pour les élèves, puisqu'elle n'exerce aucune mission d'enseignement",
          "Oui : seuls les fonctionnaires titulaires sont tenus à la neutralité, pas les agents contractuels comme les assistants d'éducation recrutés par l'établissement"
        ],
        explanations: [
          "",
          "Le Conseil d'État a répondu à cette question en 2000, justement à propos d'une surveillante : enseigner n'est pas le critère.",
          "L'autorisation des signes discrets concerne les élèves. Pour un agent, la discrétion du signe ne change rien.",
          "Le statut, titulaire ou contractuel, n'est pas le critère : c'est la participation au service public qui compte."
        ],
        correctIndex: 0,
        answer: "Non : tout agent du service public de l'enseignement est tenu à la neutralité religieuse dans ses fonctions, qu'il enseigne ou non",
        hint1: "Se demander de quoi dépend l'obligation : du fait d'enseigner, ou de la qualité d'agent du service public de l'enseignement ?",
        solution: "Dans son avis du 3 mai 2000 (Mlle Marteaux), rendu à propos d'une surveillante, le Conseil d'État a indiqué que le principe de laïcité fait obstacle à ce que les agents du service public de l'enseignement manifestent leurs croyances religieuses dans le cadre du service, et qu'il n'y a pas lieu de distinguer entre ces agents selon qu'ils sont ou non chargés de fonctions d'enseignement. Dans son étude du 19 décembre 2013, il a précisé que cette obligation s'applique indépendamment de la qualité d'agent public ou de salarié de droit privé. Contrairement aux élèves, qui peuvent porter des signes discrets, l'agent ne peut porter aucun signe manifestant une appartenance religieuse en service."
      },
      {
        id: "capes-oral2-23",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Les élèves sont-ils tenus à la neutralité ?",
        statement: "Lors d'un débat organisé en classe, un élève exprime une conviction religieuse personnelle. Un camarade affirme que « l'école est laïque, donc on n'a pas le droit de parler de religion ». Que répond le professeur ?",
        type: "mcq",
        options: [
          "Les élèves ne sont pas tenus à la neutralité : leur liberté de conscience est protégée, dans les limites de la loi de 2004 et du respect d'autrui",
          "Le camarade a raison : les élèves sont tenus à la même neutralité que les enseignants dans l'enceinte de l'établissement",
          "Le professeur doit interrompre l'élève et le sanctionner pour avoir parlé de religion, sujet interdit pendant un cours dans une école publique laïque",
          "Les élèves peuvent tout dire, y compris faire pression sur leurs camarades, puisqu'ils ne sont pas des agents publics"
        ],
        explanations: [
          "",
          "Vous appliquez à des usagers une obligation des agents. Les élèves disposent d'une liberté d'expression, encadrée mais réelle.",
          "La religion n'est pas un sujet interdit en classe. Sanctionner une conviction exprimée calmement porterait atteinte à une liberté de l'élève.",
          "N'être pas agent public ne donne pas tous les droits : le prosélytisme et les pressions sur les camarades sont interdits à l'école."
        ],
        correctIndex: 0,
        answer: "Les élèves ne sont pas tenus à la neutralité : leur liberté de conscience est protégée, dans les limites de la loi de 2004 et du respect d'autrui",
        hint1: "La neutralité est une obligation de ceux qui font fonctionner le service, pas de ceux qui l'utilisent.",
        solution: "Il existe une asymétrie entre agents et usagers : le professeur est neutre, les élèves ne le sont pas. Dans les collèges et les lycées, ils disposent, dans le respect du pluralisme et du principe de neutralité, de la liberté d'information et d'expression, dont l'exercice ne peut porter atteinte aux activités d'enseignement (Code de l'éducation, article L. 511-2 ; Charte de la laïcité, article 8). Cette liberté a des limites : l'interdiction des signes ostensibles (loi du 15 mars 2004), le règlement intérieur, l'interdiction du prosélytisme et des pressions sur autrui. C'est l'occasion de rappeler que la laïcité protège la liberté de croire ou de ne pas croire de chacun."
      },
      {
        id: "capes-oral2-24",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Missions de l'école selon l'article L. 111-1",
        statement: "Outre la transmission des connaissances, quelle mission première l'article L. 111-1 du Code de l'éducation assigne-t-il à l'école ?",
        type: "mcq",
        options: [
          "Faire partager aux élèves les valeurs de la République",
          "Préparer les élèves aux concours des grandes écoles",
          "Garantir à chaque élève l'obtention d'un diplôme",
          "Transmettre à chaque élève les valeurs religieuses de sa famille"
        ],
        explanations: [
          "",
          "Cet objectif ne concerne qu'une petite partie des élèves. L'article parle d'une mission pour tous, qui touche à la vie en commun.",
          "Le Code parle d'égalité des chances, mais ne garantit pas un diplôme à chacun. La mission première citée touche à la formation du citoyen.",
          "L'école publique est laïque : l'éducation religieuse relève des familles. Quelles valeurs, communes à tous, l'école a-t-elle à transmettre ?"
        ],
        correctIndex: 0,
        answer: "Faire partager aux élèves les valeurs de la République",
        hint1: "C'est aussi l'intitulé de la première compétence du référentiel de 2013.",
        solution: "L'article L. 111-1 du Code de l'éducation dispose qu'outre la transmission des connaissances, la Nation fixe comme mission première à l'école de faire partager aux élèves les valeurs de la République. Il prévoit aussi que le service public de l'éducation contribue à l'égalité des chances et veille à la scolarisation inclusive de tous les enfants, sans aucune distinction. On retrouve cette mission dans la compétence 1 du référentiel des métiers du professorat (arrêté du 1er juillet 2013)."
      },
      {
        id: "capes-oral2-25",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Statut juridique du harcèlement scolaire",
        statement: "Depuis la loi du 2 mars 2022 visant à combattre le harcèlement scolaire, quel est le statut juridique du harcèlement scolaire ?",
        type: "mcq",
        options: [
          "C'est un délit spécifique prévu par le Code pénal",
          "C'est un simple manquement au règlement intérieur, sanctionné uniquement par l'établissement",
          "C'est une contravention, sans conséquence pénale lourde",
          "Il n'est puni que si l'auteur est majeur"
        ],
        explanations: [
          "",
          "La sanction interne reste possible, mais la loi de 2022 est allée plus loin : elle a modifié un code qui s'applique aussi hors de l'établissement.",
          "La peine encourue va jusqu'à l'emprisonnement, qu'une contravention ne permet pas. À quelle catégorie d'infractions cela correspond-il ?",
          "Un auteur mineur peut aussi répondre de ses actes, selon les règles propres à la justice des mineurs."
        ],
        correctIndex: 0,
        answer: "C'est un délit spécifique prévu par le Code pénal",
        hint1: "La loi de 2022 a créé une infraction autonome.",
        solution: "La loi du 2 mars 2022 a fait du harcèlement scolaire un délit (Code pénal, article 222-33-2-3), puni de trois ans d'emprisonnement et de 45 000 euros d'amende, peines aggravées selon les conséquences pour la victime. Les mineurs auteurs relèvent des règles propres à la justice des mineurs. Pour l'enseignant, la conséquence pratique est la même : prendre au sérieux tout signal et ne jamais rester seul, en informant sans délai le CPE et le chef d'établissement, qui mettent en œuvre le protocole de traitement du harcèlement."
      },
      // PALIER 2 (suite)
      {
        id: "capes-oral2-26",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Datation au carbone 14 contestée au nom d'une croyance",
        statement: "En terminale, lors d'un exercice sur la décroissance exponentielle appliquée à la datation au carbone 14, un élève refuse de calculer l'âge d'un fossile : « Ce que vous enseignez est contraire à ma religion. » Quelle réaction est attendue ?",
        type: "mcq",
        options: [
          "Rappeler qu'une conviction ne permet pas de contester le programme, distinguer savoir et croyance, et faire faire l'exercice",
          "Remplacer l'exercice par un autre pour cet élève, sur un thème sans lien avec la datation, afin de respecter ses convictions religieuses",
          "Engager aussitôt devant la classe un débat pour démontrer à l'élève, preuves à l'appui, que sa croyance est fausse",
          "Ignorer la remarque et laisser l'élève ne rien faire pendant la séance, pour ne pas créer de tension dans la classe"
        ],
        explanations: [
          "",
          "Cet aménagement laisserait une conviction décider du contenu enseigné, ce que l'article 12 de la Charte de la laïcité exclut.",
          "Juger une croyance n'est pas le rôle du professeur, tenu à la neutralité, et ce débat humilierait l'élève devant la classe.",
          "Le silence laisse croire que le refus est admis, alors que l'élève est tenu de faire le travail demandé."
        ],
        correctIndex: 0,
        answer: "Rappeler qu'une conviction ne permet pas de contester le programme, distinguer savoir et croyance, et faire faire l'exercice",
        hint1: "Se demander si une conviction permet d'être dispensé d'un contenu du programme, tout en distinguant savoir et croyance.",
        solution: "L'article 12 de la Charte de la laïcité à l'École rappelle qu'aucun sujet n'est a priori exclu du questionnement scientifique et pédagogique et qu'aucun élève ne peut invoquer une conviction religieuse ou politique pour contester à un enseignant le droit de traiter une question au programme. L'obligation d'assiduité implique en outre que les élèves accomplissent les travaux demandés et respectent le contenu des programmes (Code de l'éducation, articles L. 511-1 et R. 511-11). Le professeur ne prend pas parti sur la croyance et n'humilie pas l'élève : il explique qu'un modèle mathématique se discute par des arguments et des données. Il poursuit le cours, revoit l'élève seul et informe l'équipe si le refus persiste."
      },
      {
        id: "capes-oral2-27",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Refus de travailler en groupe avec une camarade",
        statement: "Lors d'une activité de géométrie en groupes, un élève refuse de s'asseoir à côté d'une camarade : « Je ne travaille pas avec les filles. » Quelle est la conduite à tenir ?",
        type: "mcq",
        options: [
          "Maintenir le groupe, rappeler que l'égalité filles-garçons s'impose à tous, protéger l'élève visée, puis informer le CPE",
          "Accepter de changer l'élève de groupe pour préserver le calme de la classe, puis en reparler avec lui en fin d'heure",
          "Laisser l'élève travailler seul pour cette séance, sans autre suite, pour éviter d'en faire une affaire devant toute la classe",
          "Exclure immédiatement l'élève du cours et l'envoyer chez le chef d'établissement, sans explication devant la classe"
        ],
        explanations: [
          "",
          "Déplacer l'élève donne raison au refus et fait porter à la camarade le poids d'une discrimination.",
          "Sans suite, le refus devient une solution acceptée. Qui, dans la classe et dans l'établissement, doit savoir que ce propos n'est pas admis ?",
          "Une exclusion sans un mot laisse la classe sans repère : rien n'est dit du principe en jeu, ni à l'élève visée."
        ],
        correctIndex: 0,
        answer: "Maintenir le groupe, rappeler que l'égalité filles-garçons s'impose à tous, protéger l'élève visée, puis informer le CPE",
        hint1: "Céder sur la règle, même pour éviter un conflit, revient à admettre une discrimination.",
        solution: "La Charte de la laïcité à l'École rappelle que la laïcité garantit l'égalité entre les filles et les garçons (article 9) et que nul ne peut se prévaloir de son appartenance religieuse pour refuser de se conformer aux règles applicables dans l'École de la République (article 13). Le professeur maintient la consigne avec calme, sans humilier, veille à l'élève concernée, puis reprend l'échange en particulier. Si le refus persiste ou s'il relève d'une atteinte à la laïcité, il en informe le professeur principal, le CPE et le chef d'établissement, qui peut solliciter l'équipe académique Valeurs de la République ; tout personnel peut aussi utiliser le formulaire en ligne « atteinte à la laïcité »."
      },
      {
        id: "capes-oral2-28",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Un élève se confie sur un cyberharcèlement",
        statement: "À la fin du cours, une élève de 4e confie au professeur de mathématiques qu'elle reçoit chaque soir des messages humiliants de camarades de la classe sur un réseau social. Elle lui demande de « ne rien dire à personne ». Que faire ?",
        type: "mcq",
        options: [
          "L'écouter, lui expliquer qu'on ne peut pas promettre le secret pour la protéger, et informer sans délai le CPE et la direction",
          "Respecter sa demande et ne rien dire à personne, pour garder sa confiance et ne pas aggraver sa situation",
          "Interpeller dès le lendemain les élèves soupçonnés devant toute la classe, pour que les messages cessent aussitôt",
          "Lui conseiller de bloquer les comptes concernés et de garder des captures, puis attendre de voir si cela continue avant d'alerter"
        ],
        explanations: [
          "",
          "Garder le silence laisserait l'élève seule face aux messages, sans aucune mesure de protection. Comment lui répondre sans trahir sa confiance ?",
          "Interpeller les élèves en public l'expose à des représailles et complique la suite. Ce n'est pas au professeur d'enquêter.",
          "Les captures sont utiles, mais attendre prolonge le harcèlement : les messages arrivent chaque soir."
        ],
        correctIndex: 0,
        answer: "L'écouter, lui expliquer qu'on ne peut pas promettre le secret pour la protéger, et informer sans délai le CPE et la direction",
        hint1: "Promettre le secret, c'est rester seul avec une situation qui relève d'un délit.",
        solution: "Le professeur écoute sans minimiser ni enquêter lui-même. Il explique à l'élève qu'il ne garde pas le secret parce que des adultes de l'établissement doivent la protéger. Il informe sans délai le CPE et le chef d'établissement, qui déclenchent le protocole de traitement du harcèlement (entretiens, information des familles, mesures de protection et sanctions éventuelles). Depuis la loi du 2 mars 2022, le harcèlement scolaire constitue un délit : la situation ne peut être traitée seul en classe."
      },
      {
        id: "capes-oral2-29",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Insulte homophobe entendue en classe",
        statement: "Pendant un exercice, un élève lance à un camarade une insulte homophobe. Une partie de la classe rit. Quelle réaction est attendue ?",
        type: "mcq",
        options: [
          "Faire cesser les propos, rappeler que l'injure discriminatoire est interdite, protéger l'élève visé et informer le CPE",
          "Ne rien dire pour ne pas donner d'importance à ce qui n'est qu'une plaisanterie entre adolescents, dont la classe a d'ailleurs ri",
          "Demander à l'élève insulté de répondre lui-même pour régler le conflit, puis reprendre l'exercice sans autre suite",
          "Porter plainte personnellement au commissariat le soir même, sans en parler à l'établissement pour ne pas l'impliquer"
        ],
        explanations: [
          "",
          "Le rire de la classe n'excuse pas le propos : une injure visant l'orientation sexuelle est une infraction, et le silence la banalise.",
          "Laisser la victime se défendre seule lui fait porter le problème. C'est à l'adulte d'intervenir.",
          "Agir seul, en dehors de l'établissement, laisse de côté la réaction immédiate en classe et la suite éducative."
        ],
        correctIndex: 0,
        answer: "Faire cesser les propos, rappeler que l'injure discriminatoire est interdite, protéger l'élève visé et informer le CPE",
        hint1: "Laisser passer une insulte discriminatoire, c'est lui donner une forme de légitimité devant la classe.",
        solution: "Le professeur réagit sur-le-champ, sans humilier l'auteur : il nomme le caractère discriminatoire des propos et rappelle la règle. Proférée en classe, une injure non publique à raison de l'orientation sexuelle constitue une contravention (Code pénal, article R. 625-8-1) ; proférée publiquement, c'est un délit (loi du 29 juillet 1881). La suite donnée est d'abord éducative et disciplinaire : entretien avec l'auteur, attention à la victime, information du CPE et de la direction, qui apprécient les suites."
      },
      {
        id: "capes-oral2-30",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Fraude au téléphone pendant un devoir surveillé",
        statement: "Pendant un devoir surveillé, un professeur constate qu'un élève consulte son téléphone sous la table. Quelle conduite est la plus adaptée ?",
        type: "mcq",
        options: [
          "Faire cesser la fraude sans éclat, noter les faits, informer le CPE et la direction et appliquer le règlement intérieur",
          "Confisquer le téléphone et lire à voix haute son contenu devant la classe, pour faire un exemple et dissuader les autres élèves",
          "Annuler le devoir pour toute la classe, puisqu'on ne peut plus garantir l'égalité entre les élèves",
          "Faire comme si de rien n'était pour ne pas perturber les autres élèves, et mettre ensuite zéro à la copie"
        ],
        explanations: [
          "",
          "Lire le contenu du téléphone porte atteinte à la vie privée de l'élève, et l'exposer devant la classe est une humiliation.",
          "Ce serait une punition collective, alors qu'un seul élève est en cause. Comment traiter son cas sans pénaliser les autres ?",
          "Ne rien dire laisse la fraude se poursuivre, et un zéro mis après coup, sans faits consignés ni échange, sera difficile à justifier."
        ],
        correctIndex: 0,
        answer: "Faire cesser la fraude sans éclat, noter les faits, informer le CPE et la direction et appliquer le règlement intérieur",
        hint1: "Fermeté sur les faits, discrétion dans la forme, et pas de décision prise seul.",
        solution: "La fraude doit être traitée, mais sans humiliation ni sanction collective. Le professeur fait cesser la fraude, consigne les faits (heure, circonstances, objet en cause) et en informe l'équipe. Les enseignants peuvent prononcer des punitions scolaires, dans le cadre du règlement intérieur ; les sanctions disciplinaires sont prononcées par le chef d'établissement ou, pour les plus lourdes, par le conseil de discipline (Code de l'éducation, articles R. 421-10 et R. 511-14). L'échange avec l'élève, puis avec la famille, vise aussi à comprendre la raison de la fraude."
      },
      {
        id: "capes-oral2-31",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Élève arrivant avec un signe religieux ostensible",
        statement: "Une élève de lycée entre en cours de mathématiques en portant un signe manifestant ostensiblement une appartenance religieuse, ce qui ne s'était jamais produit. Quelle est la conduite attendue du professeur ?",
        type: "mcq",
        options: [
          "Rappeler la règle avec calme, sans débat sur les croyances, et informer le chef d'établissement, qui organise le dialogue préalable",
          "Exclure l'élève définitivement de son cours de sa propre autorité, pour faire respecter la loi sans attendre la direction",
          "Ne rien dire, car la loi de 2004 ne s'applique qu'aux écoles et aux collèges, et non aux élèves de lycée",
          "Demander à l'élève de retirer le signe sur-le-champ, et le lui retirer soi-même si elle refuse d'obtempérer"
        ],
        explanations: [
          "",
          "Un professeur ne peut pas exclure définitivement un élève de sa propre autorité : quelle étape la loi impose-t-elle avant toute procédure ?",
          "La loi de 2004 vise les écoles, les collèges et aussi les lycées publics.",
          "Toucher à la tenue d'une élève est une atteinte à sa personne. Le professeur énonce une règle, il ne l'impose pas par la force."
        ],
        correctIndex: 0,
        answer: "Rappeler la règle avec calme, sans débat sur les croyances, et informer le chef d'établissement, qui organise le dialogue préalable",
        hint1: "La loi du 15 mars 2004 prévoit une étape obligatoire avant toute sanction.",
        solution: "L'article L. 141-5-1 du Code de l'éducation interdit, dans les écoles, collèges et lycées publics, le port de signes ou tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse. Il prévoit que la mise en œuvre d'une procédure disciplinaire est précédée d'un dialogue avec l'élève. Le professeur ne règle pas seul la situation : il rappelle la règle sans polémique et informe le chef d'établissement, qui conduit ce dialogue, associe la famille et peut s'appuyer sur l'équipe académique Valeurs de la République."
      },
      {
        id: "capes-oral2-32",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Un collègue juge le PAP facultatif",
        statement: "En salle des professeurs, un collègue affirme : « Les aménagements du plan d'accompagnement personnalisé, c'est indicatif ; en devoir, je traite tout le monde pareil. » Que lui répondre ?",
        type: "mcq",
        options: [
          "Les aménagements du PAP s'imposent à l'enseignant, qui les applique sans les commenter : l'équité n'est pas l'uniformité",
          "Il a raison : le PAP n'est qu'une recommandation de l'équipe, laissée à l'appréciation de chaque professeur",
          "Le PAP ne s'applique qu'aux examens nationaux, et non aux devoirs surveillés organisés en classe",
          "Le PAP ne peut être appliqué en devoir que si toute la classe bénéficie des mêmes aménagements, par souci d'égalité entre élèves"
        ],
        explanations: [
          "",
          "Le PAP est prévu par le Code de l'éducation et mis en place après avis médical : ce n'est pas un simple conseil laissé au choix de chacun.",
          "C'est l'inverse : le PAP organise la classe au quotidien, devoirs compris, tandis que les examens suivent une procédure distincte.",
          "Donner la même chose à tous ne supprime pas la difficulté de l'élève concerné : l'aménagement compense un trouble, il ne crée pas un avantage."
        ],
        correctIndex: 0,
        answer: "Les aménagements du PAP s'imposent à l'enseignant, qui les applique sans les commenter : l'équité n'est pas l'uniformité",
        hint1: "Un document qui définit des aménagements pour un élève est-il une simple suggestion ? Penser aussi à la discrétion vis-à-vis de la classe.",
        solution: "Le plan d'accompagnement personnalisé (Code de l'éducation, articles L. 311-7 et D. 311-13) définit des aménagements et adaptations pédagogiques pour un élève dont les difficultés scolaires résultent d'un trouble des apprentissages ; il est mis en place après avis du médecin de l'éducation nationale. Ces aménagements s'imposent aux enseignants. On les met en œuvre discrètement, en lien avec le professeur principal. Ils ne valent pas aménagement d'examen : les aménagements d'examen (temps majoré, secrétaire) font l'objet d'une demande et d'une décision distinctes."
      },
      {
        id: "capes-oral2-33",
        chapterId: 'capes-oral2',
        tier: 2,
        title: "Temps majoré au brevet : PAP ou demande d'examen ?",
        statement: "Un élève de 3e qui bénéficie d'un plan d'accompagnement personnalisé dispose d'un tiers temps en classe. Sa famille pense qu'il l'aura automatiquement au diplôme national du brevet. Que lui indiquer ?",
        type: "mcq",
        options: [
          "Rien n'est automatique : la famille dépose une demande, instruite après avis d'un médecin désigné par la CDAPH",
          "Le tiers temps prévu dans le PAP s'applique automatiquement au brevet, sans aucune démarche de la famille auprès de l'établissement",
          "Le professeur de mathématiques peut lui accorder lui-même le tiers temps le jour de l'épreuve, puisqu'il connaît les besoins de l'élève",
          "Aucun aménagement n'est possible aux examens nationaux, afin de garantir une stricte égalité de traitement entre tous les candidats"
        ],
        explanations: [
          "",
          "Le PAP vaut pour la classe. Les examens suivent une procédure propre, avec un calendrier à respecter.",
          "Un professeur ne décide pas des conditions d'un examen national, même s'il connaît bien l'élève. À qui la famille doit-elle s'adresser ?",
          "Compenser un trouble ne rompt pas l'égalité : le Code de l'éducation prévoit des aménagements d'épreuves, dont une majoration du temps."
        ],
        correctIndex: 0,
        answer: "Rien n'est automatique : la famille dépose une demande, instruite après avis d'un médecin désigné par la CDAPH",
        hint1: "Ne pas confondre aménagements pédagogiques en classe et aménagements d'examen.",
        solution: "Le PAP organise des aménagements pédagogiques en classe, qui s'imposent aux enseignants. Les aménagements des épreuves d'examen relèvent d'une procédure propre : le candidat adresse sa demande à un médecin désigné par la commission des droits et de l'autonomie des personnes handicapées (CDAPH), au plus tard à la date limite d'inscription, sauf handicap révélé après cette échéance ; l'avis est transmis au candidat et à l'autorité administrative, qui décide des aménagements accordés (Code de l'éducation, article D. 351-28). L'article D. 351-27 prévoit, parmi ces aménagements, une majoration du temps n'excédant pas le tiers du temps normalement prévu. Pour un élève dont le plan a été accordé au titre d'un trouble du neurodéveloppement, l'article D. 351-28-1 ouvre une procédure simplifiée, adressée directement à l'autorité administrative et sans nouvel avis médical, pour des aménagements cohérents avec ceux du plan ; ce même article l'exclut lorsque le candidat sollicite la majoration de temps. Rien n'est donc automatique ici. Le professeur oriente la famille vers le professeur principal et la direction pour engager la démarche à temps, sans se prononcer lui-même sur le résultat. Pour un élève en situation de handicap, le cadre est le projet personnalisé de scolarisation (article L. 112-2 du Code de l'éducation).",
      },
      // PALIER 3 (suite)
      {
        id: "capes-oral2-34",
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Injures d'un parent sur un réseau social",
        statement: "Après une mauvaise note, un parent publie sur un réseau social des messages injurieux et menaçants visant nommément le professeur de mathématiques de son enfant. Que peut faire le professeur ?",
        type: "mcq",
        options: [
          "Informer le chef d'établissement, conserver des captures et demander par écrit la protection fonctionnelle à son administration",
          "Répondre publiquement au parent sur le même réseau social, pour rétablir la vérité auprès des autres familles",
          "Modifier la note de l'élève pour apaiser la situation, puis demander au parent de retirer ses messages",
          "Ne rien faire : un fonctionnaire ne peut pas être protégé par son administration contre les propos d'un usager, même menaçants ou injurieux"
        ],
        explanations: [
          "",
          "Répondre en ligne alimente le conflit et risque de dévoiler des informations sur l'élève, couvertes par la discrétion professionnelle.",
          "Changer une note sous la pression fausserait l'évaluation et encouragerait d'autres pressions.",
          "L'administration a au contraire le devoir de protéger un agent attaqué en raison de ses fonctions. Comment la solliciter ?"
        ],
        correctIndex: 0,
        answer: "Informer le chef d'établissement, conserver des captures et demander par écrit la protection fonctionnelle à son administration",
        hint1: "Trois réflexes : ne pas répondre soi-même, garder une trace, et chercher ce que le statut prévoit quand un agent est attaqué en raison de ses fonctions.",
        solution: "L'administration doit protéger l'agent attaqué en raison de ses fonctions, notamment contre les menaces, injures ou outrages, y compris de la part d'un parent d'élève (Code général de la fonction publique, articles L. 134-1 et L. 134-5). La protection fonctionnelle se demande par écrit ; à l'Éducation nationale, par l'application Colibris. Si l'agent court un risque manifeste d'atteinte grave à son intégrité physique, l'administration prend sans délai, à titre conservatoire, les mesures d'urgence (article L. 134-6). Le professeur ne répond pas sur le réseau social et ne revient pas sur l'évaluation sous la pression."
      },
      {
        id: "capes-oral2-35",
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Un parent conteste vivement une note",
        statement: "Lors de la réunion parents-professeurs, un père conteste avec véhémence la note de son fils à un devoir de mathématiques et exige qu'elle soit relevée. Quelle attitude adopter ?",
        type: "mcq",
        options: [
          "Rester calme, écouter, expliquer les critères à partir de la copie, et interrompre l'échange s'il devient agressif",
          "Relever la note pour éviter le conflit, en demandant au père de ne pas en parler aux autres parents",
          "Refuser toute explication : l'évaluation relève de la seule liberté pédagogique et ne regarde pas les parents",
          "Comparer devant le parent la copie de son fils avec celles d'autres élèves nommément désignés, pour objectiver la note"
        ],
        explanations: [
          "",
          "Une note modifiée sous la pression perd son sens, et le faire en secret serait injuste pour les autres élèves.",
          "L'évaluation relève bien du professeur, mais coopérer avec les parents fait partie du métier : ils peuvent demander des explications.",
          "Montrer les copies d'autres élèves, nommés, manque à la discrétion professionnelle. Sur quel document s'appuyer alors ?"
        ],
        correctIndex: 0,
        answer: "Rester calme, écouter, expliquer les critères à partir de la copie, et interrompre l'échange s'il devient agressif",
        hint1: "Le référentiel de 2013 demande de coopérer avec les parents, ce qui n'est pas céder.",
        solution: "Coopérer avec les parents d'élèves est une compétence du référentiel de 2013. L'enseignant explique sa démarche d'évaluation, montre ce qui est réussi et ce qui ne l'est pas, et propose des pistes pour progresser. Il ne modifie pas une note sous la pression et ne montre pas les copies d'autres élèves (discrétion professionnelle). Si le parent devient injurieux ou menaçant, le professeur met fin à l'entretien, informe la direction et peut demander la protection fonctionnelle."
      },
      {
        id: "capes-oral2-36",
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Un parent veut connaître le nom d'un élève sanctionné",
        statement: "Un parent apprend que son fils a été bousculé en cours de mathématiques. Il demande au professeur le nom de l'élève responsable et la sanction prise contre lui. Que répondre ?",
        type: "mcq",
        options: [
          "L'assurer que l'établissement prend la situation en charge, sans rien dire de l'autre élève, et l'orienter vers le CPE",
          "Lui donner le nom de l'élève et le détail de la sanction, puisque son fils est la victime et qu'il a le droit de savoir",
          "Lui proposer de rencontrer directement la famille de l'autre élève à la sortie du collège",
          "Refuser de lui parler de l'incident, qui ne concerne que l'établissement et l'élève sanctionné"
        ],
        explanations: [
          "",
          "Être le parent de la victime n'ouvre pas de droit sur la situation disciplinaire d'un autre élève, couverte par la discrétion professionnelle.",
          "Organiser une rencontre hors de l'établissement peut tourner à l'affrontement, et révèle en outre l'identité de l'autre famille.",
          "Ce parent est directement concerné, puisque son fils a été bousculé. Que peut-on lui dire sans parler de l'autre élève ?"
        ],
        correctIndex: 0,
        answer: "L'assurer que l'établissement prend la situation en charge, sans rien dire de l'autre élève, et l'orienter vers le CPE",
        hint1: "La famille de la victime a droit à une réponse, pas aux informations concernant un autre mineur.",
        solution: "Le professeur reçoit la préoccupation du parent avec sérieux et indique que l'établissement traite l'incident. Il ne communique ni l'identité ni la situation disciplinaire d'un autre élève : ces informations relèvent de la discrétion professionnelle (Code général de la fonction publique, article L. 121-7). Il oriente le parent vers le CPE et le chef d'établissement, qui assurent le suivi et l'information des familles concernées."
      },
      {
        id: "capes-oral2-37",
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Parents séparés et accès aux résultats scolaires",
        statement: "Une mère, séparée du père de l'élève, demande au professeur principal de ne transmettre aucun bulletin ni aucune information au père. Aucune décision de justice ne retire l'autorité parentale au père. Que faire ?",
        type: "mcq",
        options: [
          "Sauf décision de justice contraire, chaque parent titulaire de l'autorité parentale doit être informé",
          "Accepter la demande : le parent qui a la résidence de l'enfant décide seul des informations transmises à l'autre",
          "Ne plus transmettre d'informations à aucun des deux parents, pour rester neutre dans le conflit familial",
          "Demander à l'élève lequel de ses parents il préfère voir informé, puisque la décision le concerne d'abord"
        ],
        explanations: [
          "",
          "La résidence de l'enfant ne retire rien à l'autorité de l'autre parent, et l'énoncé précise qu'aucune décision de justice ne la limite.",
          "Rester neutre dans un conflit ne consiste pas à priver les deux parents d'informations auxquelles ils ont droit.",
          "Demander à l'enfant de choisir le place au cœur du conflit, et l'information des parents ne dépend pas de sa préférence."
        ],
        correctIndex: 0,
        answer: "Sauf décision de justice contraire, chaque parent titulaire de l'autorité parentale doit être informé",
        hint1: "La séparation des parents ne change pas, par elle-même, l'exercice de l'autorité parentale.",
        solution: "Les père et mère exercent en commun l'autorité parentale, et leur séparation est sans incidence sur les règles de son exercice (Code civil, articles 372 et 373-2), sauf décision du juge. L'établissement transmet donc les mêmes informations à chaque parent (résultats, bulletins, rencontres). Même un parent qui n'exerce pas l'autorité parentale conserve un droit de surveillance de l'éducation de l'enfant (article 373-2-1). L'enseignant reste impartial, traite les deux parents de façon égale et ne tranche pas seul un conflit familial : il informe le chef d'établissement, qui demandera le cas échéant la décision de justice invoquée."
      },
      {
        id: "capes-oral2-38",
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Un parent demande le numéro personnel du professeur",
        statement: "En début d'année, plusieurs parents demandent au professeur de mathématiques son numéro de téléphone personnel, et l'un d'eux lui propose de rejoindre un groupe de messagerie des parents de la classe. Quelle est la position la plus professionnelle ?",
        type: "mcq",
        options: [
          "Décliner poliment et passer par les canaux de l'établissement, qui assurent l'égalité entre familles et protègent l'enseignant",
          "Accepter : c'est une bonne pratique de coopération avec les familles, encouragée par le référentiel de compétences",
          "Donner son numéro aux seuls parents qu'il connaît déjà, en leur demandant de ne pas le diffuser",
          "Rejoindre le groupe de messagerie pour répondre aux questions des parents sur les notes, les devoirs et le travail en classe des élèves"
        ],
        explanations: [
          "",
          "La coopération avec les familles est attendue, mais le référentiel ne demande pas de donner ses coordonnées privées. Par quels moyens échanger ?",
          "Certaines familles auraient alors un accès privilégié au professeur, et rien n'empêche le numéro de circuler.",
          "Dans un groupe privé, les échanges sont hors cadre et mêlent la situation de plusieurs élèves : y parler de notes manquerait à la discrétion."
        ],
        correctIndex: 0,
        answer: "Décliner poliment et passer par les canaux de l'établissement, qui assurent l'égalité entre familles et protègent l'enseignant",
        hint1: "Coopérer avec les parents passe par des canaux qui traitent toutes les familles de la même façon.",
        solution: "La coopération avec les parents est attendue (référentiel de 2013), mais elle s'exerce dans un cadre institutionnel. Les canaux de l'établissement assurent la traçabilité des échanges, l'égalité de traitement de toutes les familles et la discrétion sur la situation des élèves. Un groupe de messagerie privé expose l'enseignant à des échanges hors cadre et à des demandes inégales selon les familles."
      },
      {
        id: "capes-oral2-39",
        chapterId: 'capes-oral2',
        tier: 3,
        title: "Un accompagnateur fait du prosélytisme pendant une sortie",
        statement: "Pendant une sortie scolaire au musée des sciences, un parent accompagnateur distribue aux élèves des brochures religieuses et tient des propos visant à les convaincre. Que doit faire le professeur responsable de la sortie ?",
        type: "mcq",
        options: [
          "Faire cesser ce comportement, protéger la liberté de conscience des élèves et en rendre compte au chef d'établissement",
          "Laisser faire : un parent n'est pas un agent public et peut dire ce qu'il veut aux élèves, même pendant une sortie scolaire",
          "Annuler la suite de la visite et ramener immédiatement tous les élèves au collège, sans autre explication",
          "Répondre devant les élèves en présentant à son tour ses propres convictions, pour équilibrer les points de vue"
        ],
        explanations: [
          "",
          "Un parent n'est pas soumis à la neutralité des agents, mais il ne peut pas pour autant chercher à convaincre des élèves confiés à l'École.",
          "Supprimer la visite pénalise tous les élèves et laisse l'incident sans explication ni suite. Quel comportement faut-il traiter ?",
          "Exposer ses propres convictions ajouterait un second manquement : le professeur, lui, est tenu à la neutralité."
        ],
        correctIndex: 0,
        answer: "Faire cesser ce comportement, protéger la liberté de conscience des élèves et en rendre compte au chef d'établissement",
        hint1: "Les parents accompagnateurs ne sont pas soumis à la loi de 2004, mais le prosélytisme auprès des élèves n'est pas admis.",
        solution: "Les parents accompagnateurs ne sont pas des agents publics : la loi de 2004 et l'obligation de neutralité des agents ne leur sont pas applicables en tant que telles. Mais l'école protège les élèves de tout prosélytisme et de toute pression. Le Vademecum « La laïcité à l'École » rappelle que les parents doivent s'abstenir de toute forme de prosélytisme et que l'accompagnateur a un devoir d'exemplarité devant les élèves, dans son comportement et ses propos. Le professeur, responsable du groupe, fait cesser le comportement avec calme et en rend compte. Le choix des personnes associées aux sorties appartient au chef d'établissement (ou au directeur d'école) : le professeur ne tranche pas seul."
      },
      // PALIER 4 (suite)
      {
        id: "capes-oral2-40",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Suspicion de maltraitance : la conduite à tenir",
        statement: "Un élève de 6e arrive régulièrement avec des ecchymoses et finit par confier au professeur de mathématiques qu'il est frappé à la maison. Quelle est la conduite à tenir ?",
        type: "mcq",
        options: [
          "Recueillir sa parole sans insister, ne pas promettre le secret, alerter sans délai la direction et les personnels sociaux et de santé",
          "Appeler les parents le soir même pour vérifier les dires de l'enfant avant de décider d'alerter qui que ce soit",
          "Attendre d'avoir des preuves supplémentaires, par exemple de nouvelles marques, avant d'en parler à quiconque",
          "Ne rien faire soi-même : la protection de l'enfance est l'affaire exclusive de l'infirmière et de l'assistante sociale de l'établissement"
        ],
        explanations: [
          "",
          "Prévenir les parents peut mettre l'enfant en danger et faire pression sur sa parole. Vérifier les faits n'est pas le rôle du professeur.",
          "Attendre de nouvelles marques, c'est laisser l'enfant subir de nouveaux coups. Un risque suffit : la preuve n'est pas à votre charge.",
          "L'infirmière et l'assistante sociale sont des appuis essentiels, mais c'est à vous que l'élève a parlé : que faites-vous de ses propos ?"
        ],
        correctIndex: 0,
        answer: "Recueillir sa parole sans insister, ne pas promettre le secret, alerter sans délai la direction et les personnels sociaux et de santé",
        hint1: "Se demander à qui revient l'enquête, et quel circuit existe pour un mineur en danger.",
        solution: "Lorsqu'un mineur est en danger ou en risque de l'être, une information préoccupante est transmise sans délai au président du conseil départemental, par la cellule de recueil des informations préoccupantes (CRIP), en application des articles L. 226-2-1 et L. 226-3 du Code de l'action sociale et des familles. L'enseignant n'enquête pas et ne contacte pas lui-même les parents (leur information préalable est prévue, sauf intérêt contraire de l'enfant, selon l'article L. 226-2-1) : il transmet ce qu'il a vu et entendu, en notant les propos de l'enfant tels qu'ils ont été dits, et travaille avec la direction et les personnels sociaux et de santé."
      },
      {
        id: "capes-oral2-41",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Danger grave et immédiat pour un élève",
        statement: "En fin de journée, une élève révèle au professeur qu'elle subit des violences graves de la part d'un adulte de son foyer et qu'elle a peur de rentrer chez elle ce soir. Que faire ?",
        type: "mcq",
        options: [
          "Ne pas la laisser repartir seule et alerter aussitôt le chef d'établissement : le procureur de la République est avisé directement",
          "Lui conseiller de dormir chez une amie ce soir et en reparler avec elle le lendemain, au calme",
          "Rédiger une information préoccupante dans la semaine et laisser l'élève rentrer chez elle comme prévu ce soir",
          "Prévenir la famille que l'élève a fait des révélations, pour qu'elle puisse donner sa version des faits"
        ],
        explanations: [
          "",
          "Une nuit chez une amie ne la protège pas et retarde l'alerte. Le danger est immédiat : qui doit être prévenu dès maintenant ?",
          "L'élève a peur de rentrer ce soir même : une démarche étalée sur la semaine arriverait trop tard.",
          "L'auteur des violences vit au foyer : prévenir la famille peut mettre l'élève davantage en danger."
        ],
        correctIndex: 0,
        answer: "Ne pas la laisser repartir seule et alerter aussitôt le chef d'établissement : le procureur de la République est avisé directement",
        hint1: "L'urgence change la voie de signalement.",
        solution: "Lorsqu'un professionnel avise directement le procureur de la République du fait de la gravité de la situation, il adresse une copie de cette transmission au président du conseil départemental (Code de l'action sociale et des familles, article L. 226-4, II). En pratique, le signalement est fait sans délai avec le chef d'établissement. La famille n'est pas informée lorsque c'est contraire à l'intérêt de l'enfant (article L. 226-2-1). L'enseignant ne reste pas seul, recueille les propos de l'élève sans l'interroger et les transmet fidèlement."
      },
      {
        id: "capes-oral2-42",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Article 40 du Code de procédure pénale",
        statement: "Un professeur découvre, dans l'exercice de ses fonctions, des faits susceptibles de constituer un délit commis au préjudice d'élèves. Quelle obligation pèse sur lui ?",
        type: "mcq",
        options: [
          "Il doit en aviser sans délai le procureur de la République (article 40 du Code de procédure pénale), en lien avec la direction",
          "Aucune : seul le chef d'établissement est concerné par les procédures pénales visant des faits commis au collège",
          "Il doit d'abord mener sa propre enquête auprès des élèves et des familles pour vérifier les faits",
          "Il ne doit signaler que les crimes, jamais les délits, et seulement s'il en a été le témoin direct"
        ],
        explanations: [
          "",
          "L'obligation vise tout fonctionnaire qui a connaissance des faits dans ses fonctions : elle est personnelle, même si la direction est associée.",
          "Enquêter n'appartient pas au professeur : cela retarde l'alerte et peut gêner la procédure.",
          "Le texte vise aussi les délits, et il suffit d'avoir eu connaissance des faits dans ses fonctions, sans en être témoin."
        ],
        correctIndex: 0,
        answer: "Il doit en aviser sans délai le procureur de la République (article 40 du Code de procédure pénale), en lien avec la direction",
        hint1: "Regarder à qui s'impose l'obligation d'aviser le procureur : le texte vise-t-il seulement le chef d'établissement ?",
        solution: "L'article 40, alinéa 2, du Code de procédure pénale impose à toute autorité constituée et à tout fonctionnaire qui, dans l'exercice de ses fonctions, acquiert la connaissance d'un crime ou d'un délit, d'en donner avis sans délai au procureur de la République. Le professeur n'enquête pas lui-même : il informe le chef d'établissement, avec qui le signalement est fait, sans que cela le dispense de son obligation personnelle."
      },
      {
        id: "capes-oral2-43",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Le jury cite l'avis du Conseil d'État de 1989",
        statement: "Le jury demande : « Un élève peut-il porter un signe religieux ostensible en cours, du moment qu'il ne fait ni prosélytisme ni trouble ? » Le candidat pense à l'avis du Conseil d'État du 27 novembre 1989. Quelle est la bonne réponse ?",
        type: "mcq",
        options: [
          "Non : cet avis, qui tolérait les signes sans prosélytisme ni trouble, est dépassé par la loi du 15 mars 2004",
          "Oui : l'avis de 1989 reste la règle applicable aux élèves, la loi de 2004 n'ayant visé que les seuls agents publics",
          "Oui, mais seulement au lycée, la loi de 2004 ne visant que les écoles et les collèges publics",
          "Non, car l'avis de 1989 interdisait déjà tout signe religieux aux élèves, discret ou non"
        ],
        explanations: [
          "",
          "La loi de 2004 porte précisément sur les élèves. Un avis antérieur peut-il l'emporter sur une loi votée ensuite ?",
          "La loi de 2004 vise les écoles, les collèges et aussi les lycées publics : aucune exception n'est prévue pour les lycéens.",
          "L'avis de 1989 était au contraire souple : il n'interdisait pas tout signe religieux aux élèves. Qu'est-ce qui a changé depuis ?"
        ],
        correctIndex: 0,
        answer: "Non : cet avis, qui tolérait les signes sans prosélytisme ni trouble, est dépassé par la loi du 15 mars 2004",
        hint1: "Situer chaque texte dans le temps : avis de 1989, puis loi de 2004.",
        solution: "En 1989, le Conseil d'État estimait que le port de signes religieux par les élèves n'était pas incompatible avec la laïcité, sauf pression, provocation, prosélytisme ou trouble. La loi du 15 mars 2004 (article L. 141-5-1 du Code de l'éducation) a tranché autrement pour les écoles, collèges et lycées publics : les signes et tenues manifestant ostensiblement une appartenance religieuse y sont interdits, les signes discrets restant permis. Citer l'avis de 1989 comme règle actuelle serait une erreur."
      },
      {
        id: "capes-oral2-44",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Ne pas connaître un numéro d'article devant le jury",
        statement: "Pendant l'entretien, le candidat veut appuyer sa réponse sur un texte mais ne se souvient plus du numéro exact de l'article. Quelle attitude le jury attend-il ?",
        type: "mcq",
        options: [
          "Nommer le principe et le texte sans inventer de numéro, et raisonner à partir de la situation",
          "Inventer un numéro plausible pour montrer qu'il connaît les textes et ne pas perdre de temps face au jury",
          "Refuser de répondre à la question tant qu'il n'a pas le texte exact sous les yeux",
          "Réciter le référentiel de compétences en entier pour compenser cet oubli devant le jury"
        ],
        explanations: [
          "",
          "Une référence inventée se vérifie en un instant et ruine la confiance du jury. Que pouvez-vous dire d'exact sans ce numéro ?",
          "Refuser de répondre prive le jury de l'essentiel : votre compréhension du cadre et votre raisonnement.",
          "Une récitation ne répond pas à la question posée. Le jury évalue un raisonnement sur la situation."
        ],
        correctIndex: 0,
        answer: "Nommer le principe et le texte sans inventer de numéro, et raisonner à partir de la situation",
        hint1: "Une référence fausse coûte plus cher qu'une référence générale exacte.",
        solution: "Le jury évalue la compréhension du cadre et la justesse du raisonnement, pas une mémoire de numéros. Mieux vaut dire « le statut des fonctionnaires impose la neutralité » que citer un article inexact. Le candidat nomme les principes (neutralité, laïcité, protection des élèves, travail en équipe), s'appuie sur les textes qu'il connaît sûrement et montre comment il agirait concrètement."
      },
      {
        id: "capes-oral2-45",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Format de l'épreuve d'entretien (concours bac + 5)",
        statement: "Quelle description de l'épreuve d'entretien du CAPES externe (concours bac + 5) est exacte ?",
        type: "mcq",
        options: [
          "35 minutes sans préparation, coefficient 3, note 0 éliminatoire : 15 minutes sur la motivation, puis 20 minutes de mises en situation",
          "1 heure de préparation puis 1 heure d'exposé sur une leçon de mathématiques tirée au sort, suivie d'un échange",
          "Un questionnaire écrit sur les textes réglementaires, noté sur 20, de coefficient 1 et non éliminatoire",
          "Une épreuve de 35 minutes consacrée uniquement à la motivation et au parcours du candidat, sans mise en situation"
        ],
        explanations: [
          "",
          "Vous décrivez une épreuve de leçon. L'entretien ne comporte pas d'exposé de mathématiques.",
          "L'entretien est une épreuve orale. Cherchez aussi son coefficient et ce que devient un candidat noté $0$.",
          "La durée est juste, mais il manque une partie entière de l'épreuve, plus longue que l'échange sur la motivation."
        ],
        correctIndex: 0,
        answer: "35 minutes sans préparation, coefficient 3, note 0 éliminatoire : 15 minutes sur la motivation, puis 20 minutes de mises en situation",
        hint1: "L'épreuve est commune à toutes les disciplines et s'appuie sur la fiche individuelle de renseignement.",
        solution: "L'épreuve d'entretien dure 35 minutes, coefficient 3, sans préparation, et la note 0 est éliminatoire. La première partie (15 minutes) porte sur la motivation et le parcours ; elle s'ouvre par une présentation de 5 minutes appuyée sur la fiche individuelle de renseignement. La seconde partie (20 minutes) comporte deux mises en situation professionnelles : l'une d'enseignement, l'autre relative à la vie scolaire. Le jury apprécie l'aptitude à s'approprier les valeurs de la République et les exigences du service public."
      },
      {
        id: "capes-oral2-46",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Seconde partie de l'entretien au concours bac + 3",
        statement: "Au concours organisé au niveau bac + 3 à partir de la session 2026, sur quoi porte la seconde partie de l'épreuve d'entretien ?",
        type: "mcq",
        options: [
          "Valeurs de la République, service public, projection dans le métier, transition écologique, épanouissement de l'élève",
          "Une leçon de mathématiques préparée à l'avance, présentée au jury puis discutée pendant vingt minutes",
          "Exclusivement l'histoire du système éducatif français et de ses grandes réformes depuis le XIXe siècle",
          "Un commentaire de copie d'élève, sans lien avec les valeurs de la République ni avec la vie scolaire"
        ],
        explanations: [
          "",
          "L'entretien n'est pas un exposé de mathématiques : après la motivation, il évalue la manière de se situer dans le métier et l'institution.",
          "L'histoire du système éducatif peut nourrir une réponse, mais l'entretien ne s'y limite pas : il porte surtout sur le métier d'aujourd'hui.",
          "L'entretien ne porte pas sur une copie, et il ne laisse pas de côté ce que l'École attend d'un agent public."
        ],
        correctIndex: 0,
        answer: "Valeurs de la République, service public, projection dans le métier, transition écologique, épanouissement de l'élève",
        hint1: "La première partie (motivation et parcours) est commune aux deux concours ; la seconde diffère.",
        solution: "Pour le concours de niveau bac + 3 (arrêté du 17 avril 2025 modifié), l'épreuve dure 35 minutes, coefficient 3, note 0 éliminatoire. Après 15 minutes consacrées à la motivation et au parcours, elle se poursuit par 20 minutes d'entretien, au travers de questionnements divers dont une mise en situation. L'entretien porte sur l'appréhension des valeurs de la République, dont la laïcité, la projection dans le métier, les exigences du service public (neutralité, lutte contre les discriminations), la transition écologique et l'épanouissement de l'élève. Au concours bac + 5, la seconde partie comporte deux mises en situation professionnelles (enseignement et vie scolaire)."
      },
      {
        id: "capes-oral2-47",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Répondre à la question de motivation",
        statement: "Le jury demande : « Pourquoi voulez-vous devenir professeur de mathématiques ? » Quelle réponse est la mieux construite ?",
        type: "mcq",
        options: [
          "Relier son parcours à une conception argumentée du métier, illustrée par un exemple concret vécu",
          "Réciter les quatorze compétences du référentiel de 2013 dans l'ordre, pour montrer sa préparation",
          "Mettre en avant la sécurité de l'emploi et la durée des vacances, en toute franchise",
          "Répondre que l'on aime les mathématiques depuis toujours, sans évoquer les élèves"
        ],
        explanations: [
          "",
          "Réciter le référentiel montre un travail de mémoire, pas une motivation : où est votre expérience dans cette réponse ?",
          "La franchise n'est pas en cause, mais cette réponse ne dit rien du métier ni des élèves.",
          "Le goût des mathématiques est un bon point de départ, mais enseigner, c'est s'adresser à des élèves : que voulez-vous leur apporter ?"
        ],
        correctIndex: 0,
        answer: "Relier son parcours à une conception argumentée du métier, illustrée par un exemple concret vécu",
        hint1: "Le jury cherche une conviction personnelle étayée, pas une récitation.",
        solution: "La question de motivation attend une réponse personnelle et argumentée. Le candidat relie son parcours (études, expériences auprès d'élèves, engagements) à sa conception du métier : transmettre des savoirs exigeants, accompagner tous les élèves, travailler en équipe et avec les familles. Un exemple concret vaut mieux que la récitation du référentiel ; la passion pour la discipline est un point de départ, pas une réponse complète."
      },
      {
        id: "capes-oral2-48",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Le devoir de réserve : d'où vient-il ?",
        statement: "Le jury demande au candidat d'où vient le devoir de réserve des fonctionnaires. Quelle réponse est exacte ?",
        type: "mcq",
        options: [
          "Il vient de la jurisprudence administrative, qui encadre l'expression publique de l'agent selon ses fonctions et les circonstances",
          "Il est défini par un article précis de la Constitution de 1958, consacré aux obligations des fonctionnaires",
          "Il a été créé par la loi du 15 mars 2004, en même temps que l'interdiction des signes ostensibles",
          "Il interdit au fonctionnaire toute opinion politique, même exprimée en privé, sous peine de sanction"
        ],
        explanations: [
          "",
          "La Constitution ne contient pas d'article de ce genre, et le Code général de la fonction publique ne nomme pas ce devoir : qui l'a donc dégagé, au fil des litiges ?",
          "La loi du 15 mars 2004 concerne les signes portés par les élèves, pas l'expression publique des fonctionnaires.",
          "La liberté d'opinion est garantie aux fonctionnaires. C'est l'expression publique qui demande de la mesure, pas les idées."
        ],
        correctIndex: 0,
        answer: "Il vient de la jurisprudence administrative, qui encadre l'expression publique de l'agent selon ses fonctions et les circonstances",
        hint1: "Distinguer neutralité (en service, écrite dans le statut) et réserve (expression publique, d'origine jurisprudentielle).",
        solution: "Le Code général de la fonction publique énonce la neutralité, la laïcité, la dignité, l'impartialité, l'intégrité, la probité, le secret et la discrétion professionnels. Le devoir de réserve, lui, n'y figure pas : c'est une construction jurisprudentielle qui impose à l'agent de la mesure dans l'expression publique de ses opinions, appréciée au cas par cas selon son niveau de responsabilité et le contexte. Il ne supprime pas la liberté d'opinion, garantie par le statut."
      },
      {
        id: "capes-oral2-49",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Alerte de mise en sûreté pendant un cours",
        statement: "Pendant un cours de mathématiques, l'alarme spécifique « mise en sûreté » retentit. Quelle doit être la réaction du professeur ?",
        type: "mcq",
        options: [
          "Appliquer aussitôt les consignes du plan particulier de mise en sûreté, travaillées en exercice, et rassurer les élèves",
          "Faire sortir tous les élèves dans la cour, comme pour une alarme incendie, et procéder à l'appel",
          "Continuer le cours en attendant de savoir par la direction s'il s'agit d'un simple exercice",
          "Laisser chaque élève appeler sa famille pour la rassurer avant de décider quoi faire"
        ],
        explanations: [
          "",
          "Sortir est le réflexe de l'alarme incendie. Un autre signal annonce un autre danger : la cour peut être l'endroit le plus exposé.",
          "Attendre une confirmation fait perdre les premières minutes. On réagit toujours comme si l'alerte était réelle.",
          "La première décision revient au professeur, responsable de la classe : ces appels retardent la mise à l'abri."
        ],
        correctIndex: 0,
        answer: "Appliquer aussitôt les consignes du plan particulier de mise en sûreté, travaillées en exercice, et rassurer les élèves",
        hint1: "Les consignes ne s'improvisent pas le jour de l'alerte.",
        solution: "Chaque école et établissement dispose d'un plan particulier de mise en sûreté (PPMS), qui fixe les moyens d'alerte, distincts de l'alarme incendie, et les conduites à tenir selon le danger ; au moins deux exercices PPMS ont lieu chaque année (circulaire du 8 juin 2023). Le professeur doit connaître ces consignes dès sa prise de fonction et les appliquer sans improviser : un signal de mise en sûreté n'appelle pas la même réaction qu'une alarme incendie. Il garde la responsabilité de sa classe et adopte une attitude calme."
      },
      // PALIER 4 : DILEMMES ET CONFLITS DE RÈGLES
      {
        id: "capes-oral2-50",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Une consigne de silence sur des violences",
        statement: "Une élève de 3e vous confie des violences répétées de son père. Vous en informez la principale, qui vous répond : « Je connais la famille, ne faites rien remonter pour l'instant, j'en parlerai moi-même au père. » Quelle conduite tenir ?",
        type: "mcq",
        options: [
          "Obéir à la consigne : l'obligation d'obéissance hiérarchique prime, et la principale porte seule la responsabilité de cette décision",
          "Téléphoner vous-même au père pour recueillir sa version des faits avant de décider si une transmission reste nécessaire",
          "Maintenir qu'une transmission s'impose et, faute de décision rapide, la faire vous-même, avec l'appui de l'assistante sociale, en en informant la principale",
          "Attendre de nouveaux éléments, car sans marques visibles ni preuve écrite aucune transmission ne peut être engagée par un professeur"
        ],
        explanations: [
          "L'obéissance hiérarchique ne fait pas disparaître vos obligations envers un mineur en danger : elles vous incombent aussi personnellement.",
          "Appeler le père mis en cause peut exposer l'élève. Recueillir sa version n'est pas votre rôle.",
          "",
          "La loi ne demande ni marques ni preuve écrite : un danger, ou un risque de danger, suffit. Établir les faits revient à d'autres."
        ],
        correctIndex: 2,
        answer: "Maintenir qu'une transmission s'impose et, faute de décision rapide, la faire vous-même, avec l'appui de l'assistante sociale, en en informant la principale",
        hint1: "Se demander si l'obéissance hiérarchique peut suspendre une obligation que la loi attache à chaque agent, et ce que produirait un appel au père.",
        solution: "Le devoir d'obéissance (Code général de la fonction publique, article L. 121-10) ne fait pas disparaître les obligations liées à la protection de l'enfance. Une information préoccupante doit être transmise sans délai lorsqu'un mineur est en danger ou risque de l'être (Code de l'action sociale et des familles, article L. 226-2-1), et tout fonctionnaire qui acquiert, dans l'exercice de ses fonctions, la connaissance d'un crime ou d'un délit doit en aviser sans délai le procureur (Code de procédure pénale, article 40, alinéa 2). Le professeur n'a pas à établir la preuve. Il cherche d'abord à convaincre la direction et mobilise l'assistante sociale et les personnels de santé ; il ne contourne pas la principale en secret, mais il ne renonce pas non plus. Appeler le père pourrait exposer l'élève : l'information des parents est écartée lorsqu'elle est contraire à l'intérêt de l'enfant, et cette appréciation revient aux professionnels chargés de la transmission."
      },
      {
        id: "capes-oral2-51",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Un couteau signalé sous condition d'anonymat",
        statement: "Un élève de 4e vous dit en aparté qu'un camarade a apporté un couteau au collège et vous supplie de ne pas dire que l'information vient de lui, par peur des représailles. Quelle conduite tenir ?",
        type: "mcq",
        options: [
          "Alerter sans délai le chef d'établissement et réserver le nom du témoin à ceux qui doivent le connaître, en expliquant à l'élève ce que vous allez faire et pourquoi",
          "Promettre un anonymat total, puis attendre que le camarade sorte l'objet afin de pouvoir signaler un fait que vous auriez vous-même constaté en classe",
          "Fouiller discrètement le sac du camarade à l'intercours, afin de ne pas déranger la direction pour une information qui reste encore à vérifier",
          "Exiger du témoin un écrit signé avant toute démarche, car aucune alerte ne peut être donnée sur la base d'une parole rapportée de manière orale"
        ],
        explanations: [
          "",
          "L'anonymat total ne peut pas être promis, et attendre que l'objet soit sorti laisse le danger en place.",
          "Un professeur ne fouille pas le sac d'un élève, et une arme possible ne se traite pas seul. Qui décide des mesures à prendre ?",
          "Une information orale suffit pour alerter. Exiger un écrit signé risque de faire taire un témoin déjà inquiet."
        ],
        correctIndex: 0,
        answer: "Alerter sans délai le chef d'établissement et réserver le nom du témoin à ceux qui doivent le connaître, en expliquant à l'élève ce que vous allez faire et pourquoi",
        hint1: "Deux exigences s'opposent : la sécurité de tous et la protection du témoin. Laquelle commande l'action immédiate, et comment préserver l'autre ?",
        solution: "La sécurité prime : le danger possible est porté sans délai à la connaissance du chef d'établissement, qui décide des mesures à prendre et fait appel si nécessaire aux forces de l'ordre. Le professeur ne fouille ni l'élève ni son sac, et ne peut pas promettre un secret absolu. Il peut en revanche protéger le témoin : il lui explique ce qu'il va faire et limite son nom aux personnes qui doivent le connaître, conformément à la discrétion professionnelle (Code général de la fonction publique, article L. 121-7). Attendre un constat personnel ou exiger un écrit reviendrait à laisser le risque en place."
      },
      {
        id: "capes-oral2-52",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Condamner un propos raciste, est-ce manquer à la neutralité ?",
        statement: "En cours, vous avez fermement condamné une remarque raciste d'un élève envers un camarade, en expliquant qu'elle était inacceptable. Un collègue vous reproche d'avoir pris parti et d'avoir ainsi manqué à votre neutralité. Que lui répondre ?",
        type: "mcq",
        options: [
          "Il a raison : un agent public doit s'abstenir de toute appréciation, et seul le chef d'établissement pouvait qualifier ce propos devant la classe",
          "La neutralité interdit de manifester ses opinions, pas de défendre les valeurs de la République : rappeler le respect et l'égalité relève de la mission de l'École",
          "Il a raison pour la classe, mais le propos pouvait être condamné à la fin de l'heure, lors d'un échange individuel et discret avec l'élève concerné",
          "Il a tort, car la neutralité ne s'applique qu'aux convictions religieuses et laisse le professeur libre d'exprimer devant ses élèves ses opinions politiques personnelles"
        ],
        explanations: [
          "Taire ses opinions n'est pas s'abstenir de tout jugement : le rejet des discriminations n'est pas une opinion parmi d'autres.",
          "",
          "Différer la réaction laisserait croire à la classe, et au camarade visé, que le propos est acceptable.",
          "La neutralité couvre aussi les opinions politiques du professeur. Sur quoi repose alors votre condamnation du propos, si ce n'est pas sur une opinion ?"
        ],
        correctIndex: 1,
        answer: "La neutralité interdit de manifester ses opinions, pas de défendre les valeurs de la République : rappeler le respect et l'égalité relève de la mission de l'École",
        hint1: "Distinguer une opinion personnelle, sur laquelle le professeur doit se taire, d'une valeur que l'École a pour mission de faire partager.",
        solution: "La neutralité (Code général de la fonction publique, article L. 121-2) interdit au professeur de faire état de ses opinions devant les élèves ; elle ne signifie pas l'indifférence. L'article L. 111-1 du Code de l'éducation fixe comme mission première à l'École de faire partager les valeurs de la République, et la Charte de la laïcité rappelle le rejet de toutes les discriminations (article 9). La liberté d'expression des élèves s'exerce dans le respect du pluralisme et d'autrui (Code de l'éducation, article L. 511-2). Condamner un propos raciste sur-le-champ n'est donc pas prendre parti dans un débat d'opinions. Différer la réaction laisserait croire à la classe que le propos est acceptable ; la neutralité ne se limite pas pour autant au religieux."
      },
      {
        id: "capes-oral2-53",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Un collègue porte un signe religieux visible",
        statement: "Un collègue de votre équipe s'est mis à porter en classe un signe religieux visible. Des élèves commencent à le remarquer et vous interrogent. Quelle conduite tenir ?",
        type: "mcq",
        options: [
          "Prendre la parole en salle des professeurs devant toute l'équipe, pour lui rappeler publiquement ce que prévoit le statut des fonctionnaires",
          "Ne rien faire par loyauté entre collègues, puisque la neutralité d'un agent ne concerne que l'administration et l'agent lui-même",
          "Répondre aux élèves que ce signe est toléré s'il reste discret, car seule la loi de 2004 règle cette question dans les établissements",
          "Répondre sobrement aux élèves, éviter toute interpellation publique et saisir le chef d'établissement, compétent, après un éventuel échange privé avec le collègue"
        ],
        explanations: [
          "Un rappel public humilierait le collègue, et vous n'avez pas d'autorité sur lui. Qui est compétent pour traiter ce manquement ?",
          "La loyauté ne couvre pas un manquement que des élèves ont remarqué : la situation touche le service public, pas seulement l'agent.",
          "La loi de 2004 concerne les élèves. Pour un agent public, même un signe discret est exclu en service.",
          ""
        ],
        correctIndex: 3,
        answer: "Répondre sobrement aux élèves, éviter toute interpellation publique et saisir le chef d'établissement, compétent, après un éventuel échange privé avec le collègue",
        hint1: "Quelle règle s'applique à un agent, et à qui revient le traitement d'un manquement éventuel ? Loyauté et discrétion ne s'opposent pas à cette réponse.",
        solution: "L'obligation de neutralité s'impose à tout agent du service public de l'enseignement (Code général de la fonction publique, article L. 121-2) : selon l'avis du Conseil d'État du 3 mai 2000, tout signe manifestant une appartenance religieuse est interdit en service, même discret. La loi de 2004 concerne les élèves, pas les personnels. Un professeur n'a aucun pouvoir sur un collègue : il peut lui en parler en privé, sans y être tenu, mais le traitement d'un manquement relève du chef d'établissement. L'interpeller devant les élèves ou l'équipe humilierait le collègue ; le silence laisserait perdurer une situation contraire au service public."
      },
      {
        id: "capes-oral2-54",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Harcèlement : l'enfant d'une collègue est mis en cause",
        statement: "Une élève de 5e vous signale être harcelée par plusieurs camarades, dont le fils d'une collègue proche. Celle-ci, mise au courant par son fils, vous demande de lui laisser « régler ça en famille » avant toute démarche. Quelle conduite tenir ?",
        type: "mcq",
        options: [
          "Accepter pour cette fois, car une collègue de confiance réglera la situation plus vite et épargnera à l'élève visée une procédure éprouvante",
          "Écarter le fils de la collègue du signalement en citant seulement les autres camarades, afin de préserver les relations au sein de l'équipe",
          "Transmettre comme pour tout élève au CPE et à la direction, sans traitement de faveur, et ne pas livrer à la collègue le détail du signalement",
          "Renoncer à intervenir et demander à un autre professeur de s'en charger, puisque ce lien personnel vous interdit légalement d'en connaître"
        ],
        explanations: [
          "La confiance envers une collègue ne remplace pas la protection de l'élève : accorderiez-vous ce délai à une autre famille ?",
          "Taire un nom fausserait le signalement et priverait l'équipe d'une information utile. L'impartialité vaut aussi entre collègues.",
          "",
          "Un lien personnel ne vous interdit pas d'alerter. L'élève s'est adressée à vous : renoncer retarderait sa protection."
        ],
        correctIndex: 2,
        answer: "Transmettre comme pour tout élève au CPE et à la direction, sans traitement de faveur, et ne pas livrer à la collègue le détail du signalement",
        hint1: "La procédure change-t-elle selon l'identité de l'auteur présumé ? Se demander aussi ce que la collègue peut apprendre, et par qui.",
        solution: "L'agent public exerce ses fonctions avec impartialité et traite de façon égale toutes les personnes (Code général de la fonction publique, articles L. 121-1 et L. 121-2). Le signalement suit donc le circuit habituel : CPE, direction, protocole de traitement du harcèlement, sans délai ni filtre. La discrétion professionnelle (article L. 121-7) interdit de communiquer à la collègue ce qui a été rapporté : c'est l'établissement qui informera les familles, dans le cadre du protocole, celle-ci étant alors traitée comme tout parent. Un lien personnel n'interdit pas de transmettre : il impose au contraire de ne pas être seul à traiter la situation."
      },
      {
        id: "capes-oral2-55",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Insultes lesbophobes et vie privée de l'élève",
        statement: "Une élève de 2de vous dit subir des insultes lesbophobes de la part de camarades. Elle accepte que l'établissement intervienne, mais sa famille ignore son orientation et elle redoute sa réaction. Quelle conduite tenir ?",
        type: "mcq",
        options: [
          "Appeler vous-même ses parents, car l'autorité parentale leur donne le droit de connaître immédiatement tous les motifs de cette affaire",
          "Transmettre les faits au CPE et à la direction en signalant ce risque, pour organiser sa protection sans révéler son orientation à sa famille sans son accord",
          "Traiter le problème en classe en exposant la situation de l'élève, pour que ses camarades mesurent la gravité de ce qu'ils lui font subir depuis plusieurs semaines",
          "Ne rien transmettre à l'établissement puisqu'elle redoute les conséquences, et lui conseiller de changer de groupe de travail ou de place"
        ],
        explanations: [
          "Cet appel révélerait à ses parents ce qu'elle redoute de leur voir apprendre. L'autorité parentale n'efface pas la vie privée de l'élève.",
          "",
          "Exposer sa situation à la classe porterait atteinte à sa vie privée et pourrait aggraver les insultes.",
          "Elle accepte que l'établissement intervienne : se taire la laisserait seule. Quelle précaution prendre en alertant ?"
        ],
        correctIndex: 1,
        answer: "Transmettre les faits au CPE et à la direction en signalant ce risque, pour organiser sa protection sans révéler son orientation à sa famille sans son accord",
        hint1: "Deux protections à tenir ensemble : faire cesser les insultes et ne pas exposer l'élève chez elle. Qui doit savoir quoi, et qui décide du contact avec la famille ?",
        solution: "Les insultes visant l'orientation sexuelle sont des atteintes à la dignité et, si elles se répètent, peuvent relever du harcèlement : elles appellent une transmission sans délai au CPE et à la direction. L'orientation sexuelle relève de la vie privée de l'élève ; le professeur est tenu à la discrétion professionnelle (Code général de la fonction publique, article L. 121-7) et ne la révèle ni à la classe ni à la famille. En signalant à l'équipe la crainte de l'élève, il permet à la direction de décider comment informer la famille des faits sans cette précision, et aux personnels sociaux et de santé d'accompagner l'élève. Si un danger au domicile apparaissait, le circuit de la protection de l'enfance s'appliquerait."
      },
      {
        id: "capes-oral2-56",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Un malaise alors que vous êtes seul avec la classe",
        statement: "En plein cours, un élève de 5e perd connaissance. Vous êtes seul avec vingt-sept élèves, dans une salle éloignée de la vie scolaire. Quelle conduite tenir ?",
        type: "mcq",
        options: [
          "Porter l'élève vous-même jusqu'à l'infirmerie, en demandant à la classe de rester calme et de continuer l'exercice en autonomie",
          "Attendre la sonnerie en observant l'élève, afin de ne pas manquer à votre obligation de surveillance du reste de la classe",
          "Envoyer un élève chercher les affaires du camarade, puis laisser ses parents décider par téléphone de la suite à donner",
          "Rester près de lui, le mettre en sécurité, appeler ou faire appeler les secours, et envoyer deux élèves prévenir la vie scolaire ou l'infirmerie"
        ],
        explanations: [
          "Déplacer une personne inconsciente peut aggraver son état, et la classe resterait sans adulte.",
          "Attendre fait perdre un temps décisif. Surveiller la classe n'empêche pas d'alerter : de qui pouvez-vous vous aider ?",
          "Les parents ne peuvent pas évaluer une urgence à distance. Qui faut-il joindre d'abord ?",
          ""
        ],
        correctIndex: 3,
        answer: "Rester près de lui, le mettre en sécurité, appeler ou faire appeler les secours, et envoyer deux élèves prévenir la vie scolaire ou l'infirmerie",
        hint1: "Deux devoirs entrent en conflit : secourir un élève et surveiller les autres. Quelle organisation permet de ne renoncer à aucun des deux ?",
        solution: "Le professeur doit porter secours sans abandonner la surveillance de sa classe : il reste dans la salle, met l'élève en sécurité et applique les gestes de premiers secours qu'il connaît, appelle ou fait appeler le 15, et envoie deux élèves ensemble prévenir la vie scolaire ou l'infirmerie ; un seul élève dans un couloir serait moins sûr. Déplacer une personne inconsciente peut aggraver son état et laisserait la classe seule. Attendre la sonnerie ou s'en remettre aux parents fait perdre un temps décisif. La direction prévient ensuite la famille, et un rapport factuel est rédigé."
      },
      {
        id: "capes-oral2-57",
        chapterId: 'capes-oral2',
        tier: 4,
        title: "Signer une tribune critiquant une réforme",
        statement: "Vous souhaitez signer une tribune publiée dans la presse qui critique une réforme de l'Éducation nationale, en mentionnant votre qualité de professeur. Un collègue affirme que c'est interdit, un autre vous propose de la distribuer à vos élèves. Que retenir ?",
        type: "mcq",
        options: [
          "Hors service, l'expression reste possible avec la mesure du devoir de réserve et sans divulgation professionnelle, mais rien devant les élèves",
          "Toute critique d'une réforme est interdite à un fonctionnaire, car l'obéissance hiérarchique s'étend aussi à ses opinions exprimées hors du service et dans la presse",
          "Vous êtes libre d'écrire ce que vous voulez hors service, et pouvez la distribuer en classe puisqu'une réforme scolaire ne relève ni de la politique ni de la religion",
          "La tribune n'est licite qu'à la condition d'obtenir au préalable l'accord écrit du chef d'établissement et de l'inspecteur chargé de votre discipline"
        ],
        explanations: [
          "",
          "L'obéissance porte sur l'exécution du service, pas sur les idées : la liberté d'opinion des agents publics est garantie.",
          "Hors service, l'expression garde des limites. Et devant les élèves, une réforme scolaire est bien un sujet d'opinion : que vous impose la neutralité ?",
          "Aucune autorisation préalable n'est prévue par les textes. La limite porte sur le ton et le contenu, que l'agent apprécie lui-même."
        ],
        correctIndex: 0,
        answer: "Hors service, l'expression reste possible avec la mesure du devoir de réserve et sans divulgation professionnelle, mais rien devant les élèves",
        hint1: "Séparer deux lieux : l'expression hors service, avec sa limite d'origine jurisprudentielle, et la salle de classe, où une autre obligation s'applique.",
        solution: "La liberté d'opinion est garantie aux agents publics (Code général de la fonction publique, article L. 111-1). Hors service, leur expression publique est encadrée par le devoir de réserve, d'origine jurisprudentielle, apprécié selon les fonctions, les circonstances et la mesure des propos ; mentionner sa qualité appelle d'autant plus de retenue. Aucune autorisation préalable n'est prévue. La discrétion professionnelle (article L. 121-7) interdit de révéler des informations connues dans l'exercice des fonctions. Devant les élèves, la neutralité s'applique (article L. 121-2) : le professeur ne fait pas de sa classe une tribune, même sur une réforme scolaire."
      },
      {
        id: "capes-oral2-58",
        chapterId: 'capes-oral2',
        tier: 1,
        title: "Se projeter dans le métier devant le jury",
        statement: "Au concours de niveau bac + 3, le jury demande : « Comment vous voyez-vous dans vos cinq premières années de professeur ? » Quelle réponse est la mieux construite ?",
        type: "mcq",
        options: [
          "Annoncer un projet ambitieux : passer l'agrégation dès la première année puis enseigner en classes préparatoires, pour montrer son niveau en mathématiques",
          "Décrire des étapes réalistes : la formation avec un tuteur, des besoins de formation précis, une place dans l'équipe et un projet pour ses élèves",
          "Affirmer que ses expériences de soutien scolaire suffisent à maîtriser le métier, de sorte que la formation après le concours sera une simple formalité",
          "Éviter de se projeter, car le jury évalue surtout la connaissance des textes, et ramener vite l'échange vers la laïcité étudiée en préparation"
        ],
        explanations: [
          "Ce projet parle de votre carrière, pas de vos futurs élèves ni de vos premiers postes. Que comptez-vous apprendre la première année ?",
          "",
          "Le soutien scolaire est une expérience utile, mais prétendre n'avoir rien à apprendre inquiète le jury. Quels sont vos besoins de formation ?",
          "La projection dans le métier est justement un thème de l'entretien : l'esquiver laisse la question sans réponse."
        ],
        correctIndex: 1,
        answer: "Décrire des étapes réalistes : la formation avec un tuteur, des besoins de formation précis, une place dans l'équipe et un projet pour ses élèves",
        hint1: "Le jury cherche un futur collègue lucide et formable : que doit montrer une projection crédible, au-delà de l'ambition ?",
        solution: "La projection dans le métier est l'un des thèmes de la seconde partie de l'entretien au concours de niveau bac + 3. Une réponse solide décrit des premières années réalistes : la formation qui suit le concours, accompagnée par un tuteur, des besoins identifiés avec précision (gestion de classe, différenciation, évaluation), le travail en équipe (équipe de mathématiques, professeur principal, projets de l'établissement) et un projet concret pour les élèves. Elle s'inscrit dans la compétence 14 du référentiel de 2013 : « S'engager dans une démarche individuelle et collective de développement professionnel ». Un projet de carrière n'est pas interdit, mais présenté seul il parle du candidat et non des élèves. Prétendre n'avoir rien à apprendre inquiète le jury, et esquiver la question prive le candidat d'une partie de l'épreuve."
      }
    ],

    'capes-oral2-cas': [
      // =========================================================================
      // PALIER 1 : CLASSE ET ÉVALUATION
      // =========================================================================
      {
        "id": "capes-oral2-cas-1",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Un téléphone utilisé en plein cours au collège",
        "statement": "En classe de 4e, pendant une activité de géométrie, vous voyez un élève envoyer des messages sur son téléphone, posé sur ses genoux. Ce n'est pas la première fois cette semaine. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Aucun texte national ne traite du téléphone : seul le règlement intérieur, voté chaque année par le conseil d'administration, peut l'interdire",
              "Le téléphone est interdit dans les écoles, collèges et lycées (article L. 511-5 du Code de l'éducation), sauf exceptions prévues par le règlement intérieur",
              "Seule l'utilisation pendant les contrôles est interdite ; le reste du temps, chaque professeur fixe sa propre règle de tolérance dans sa classe",
              "La simple détention d'un téléphone est interdite au collège : l'élève qui en possède un commet une faute, qu'il s'en serve ou non pendant le cours"
            ],
            "correctIndex": 1,
            "hint": "Un article du Code de l'éducation traite précisément de l'utilisation des téléphones par les élèves : vérifier jusqu'où il s'applique et ce qu'il renvoie au règlement intérieur.",
            "explanation": "L'article L. 511-5 du Code de l'éducation (rédaction issue des lois du 3 août 2018 et du 24 août 2026) interdit aux élèves l'utilisation d'un téléphone mobile ou de tout autre terminal de communications électroniques dans les écoles, les collèges et, depuis le 1er septembre 2026, les lycées, ainsi que pendant les activités d'enseignement hors de l'établissement. Le règlement intérieur en fixe les modalités et détermine les exceptions. C'est l'utilisation qui est interdite, non la détention. La loi permet la confiscation par un personnel de direction, d'enseignement, d'éducation ou de surveillance, selon les modalités du règlement intérieur."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Confisquer le téléphone et le garder dans son casier personnel jusqu'à la fin du trimestre",
              "Faire sortir l'élève seul dans le couloir jusqu'à la fin de l'heure, pour ne pas interrompre plus longtemps l'activité du reste de la classe",
              "Prendre le téléphone et faire défiler les messages, afin de vérifier s'il s'agit d'une tentative de fraude ou d'un simple échange sans gravité",
              "Demander l'appareil et appliquer la confiscation prévue par le règlement intérieur, sans en consulter le contenu"
            ],
            "correctIndex": 3,
            "hint": "Le règlement intérieur dit comment confisquer et restituer ; il ne donne aucun droit sur le contenu de l'appareil.",
            "explanation": "La confiscation est prévue par la loi et encadrée par le règlement intérieur, qui fixe aussi la restitution : le professeur l'applique sans éclat. Il n'a aucun droit d'accéder aux messages de l'élève (vie privée). Une rétention prolongée hors des modalités prévues n'a pas de base, et un élève laissé seul dans le couloir échappe à la surveillance dont l'enseignant reste responsable."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Informer la famille et le professeur principal, consigner les faits et convenir en équipe d'une application homogène de la règle",
              "Afficher dans la classe la liste des élèves surpris avec leur téléphone, afin de dissuader les autres élèves de recommencer",
              "Ne plus rien dire : la confiscation suffit, et prévenir la famille ou l'équipe pour un simple téléphone risquerait d'envenimer inutilement la situation",
              "Interdire désormais toute calculatrice dans sa classe, afin d'éviter les confusions entre appareils autorisés et appareils interdits par la loi"
            ],
            "correctIndex": 0,
            "hint": "Un manquement répété se traite en équipe et avec la famille, et la règle gagne à être appliquée de la même façon par tous.",
            "explanation": "La répétition du comportement appelle un suivi : information de la famille et du professeur principal, signalement selon les procédures internes (une punition ou une sanction peut suivre, dans le cadre du règlement intérieur). Une application cohérente par toute l'équipe donne du crédit à la règle. Afficher des noms porte atteinte à la dignité des élèves ; supprimer la calculatrice pénalise un apprentissage prévu par les programmes."
          }
        ],
        "hint1": "L'usage du téléphone par un élève relève-t-il du seul règlement intérieur, ou un texte national le vise-t-il ? Chercher aussi ce que ce texte permet de faire de l'appareil.",
        "hint2": "Le geste porte sur l'appareil seul : dans quel cadre le récupérer, et que s'interdire d'y regarder ?",
        "answer": "Règle de droit : le téléphone est interdit dans les écoles, collèges et lycées (article L. 511-5 du Code de l'éducation), sauf exceptions prévues par le règlement intérieur. Réaction immédiate : demander l'appareil et appliquer la confiscation prévue par le règlement intérieur, sans en consulter le contenu. Action à long terme : informer la famille et le professeur principal, consigner les faits et convenir en équipe d'une application homogène de la règle.",
        "solution": "1. Règle de droit : L'article L. 511-5 du Code de l'éducation (rédaction issue des lois du 3 août 2018 et du 24 août 2026) interdit aux élèves l'utilisation d'un téléphone mobile ou de tout autre terminal de communications électroniques dans les écoles, les collèges et, depuis le 1er septembre 2026, les lycées, ainsi que pendant les activités d'enseignement hors de l'établissement. Le règlement intérieur en fixe les modalités et détermine les exceptions. C'est l'utilisation qui est interdite, non la détention. La loi permet la confiscation par un personnel de direction, d'enseignement, d'éducation ou de surveillance, selon les modalités du règlement intérieur.\n2. Réaction immédiate : La confiscation est prévue par la loi et encadrée par le règlement intérieur, qui fixe aussi la restitution : le professeur l'applique sans éclat. Il n'a aucun droit d'accéder aux messages de l'élève (vie privée). Une rétention prolongée hors des modalités prévues n'a pas de base, et un élève laissé seul dans le couloir échappe à la surveillance dont l'enseignant reste responsable.\n3. Action à long terme : La répétition du comportement appelle un suivi : information de la famille et du professeur principal, signalement selon les procédures internes (une punition ou une sanction peut suivre, dans le cadre du règlement intérieur). Une application cohérente par toute l'équipe donne du crédit à la règle. Afficher des noms porte atteinte à la dignité des élèves ; supprimer la calculatrice pénalise un apprentissage prévu par les programmes."
      },
      {
        "id": "capes-oral2-cas-2",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Une antisèche pendant un devoir surveillé",
        "statement": "Pendant un devoir surveillé de mathématiques en 1re, vous apercevez une élève consulter une feuille de formules dissimulée sous sa trousse. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le professeur peut donner une punition du règlement intérieur ; une sanction relève du chef d'établissement",
              "Le professeur peut prononcer seul une exclusion temporaire de l'établissement, puisque la fraude a eu lieu pendant son cours et sous sa surveillance",
              "Toute fraude à un devoir, même en classe, relève de la commission de discipline du baccalauréat, que le professeur doit saisir par écrit",
              "Aucune réponse n'est possible tant que la famille n'a pas reconnu la fraude par écrit"
            ],
            "correctIndex": 0,
            "hint": "Distinguez les punitions scolaires et les sanctions disciplinaires : elles ne relèvent pas des mêmes personnes.",
            "explanation": "Dans le second degré, les punitions scolaires (prévues par le règlement intérieur) peuvent être prononcées par les enseignants ; les sanctions disciplinaires, comme l'exclusion temporaire, relèvent du chef d'établissement ou du conseil de discipline. Un devoir en classe n'est pas un examen : les instances des examens ne sont pas concernées, et l'aveu de la famille n'est pas une condition."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Arrêter le devoir de toute la classe et annoncer à voix haute qu'une élève vient d'être prise en train de tricher, pour l'exemple",
              "Retirer discrètement le document, laisser l'élève finir et noter les faits (heure, contenu du document)",
              "Ramasser la copie de l'élève, la déchirer devant elle et l'envoyer immédiatement à la vie scolaire avec un mot pour le CPE",
              "Faire semblant de ne rien voir pour ne pas troubler le devoir, puis en parler discrètement à l'élève quelques semaines plus tard"
            ],
            "correctIndex": 1,
            "hint": "Il faut faire cesser la fraude sans humilier l'élève ni pénaliser le reste de la classe.",
            "explanation": "Le professeur fait cesser la fraude en retirant le document, sans éclat : humilier l'élève devant la classe est contraire à sa dignité et au respect dû à chacun. Il conserve le document et note les faits avec précision, ce qui permettra une suite juste. Détruire la copie supprime toute trace ; ignorer la fraude rompt l'égalité entre les élèves."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Supprimer définitivement les devoirs surveillés en classe et ne plus évaluer les élèves qu'à partir de travaux faits à la maison",
              "Mettre un zéro à toute la classe pour ce devoir, afin que les élèves apprennent à se surveiller entre eux lors des prochaines évaluations",
              "Raconter l'incident en détail aux autres classes de l'établissement",
              "Reprendre l'incident avec l'élève, informer la famille et le professeur principal, appliquer le règlement intérieur"
            ],
            "correctIndex": 3,
            "hint": "Une suite juste et individuelle, puis une réponse pédagogique.",
            "explanation": "La réponse doit être individuelle et proportionnée : entretien avec l'élève, information de la famille et du professeur principal, punition ou rapport au chef d'établissement selon le règlement intérieur. Une punition collective frappe des élèves qui n'ont rien fait. Sur le fond, une fiche de formules cachée révèle souvent un besoin de méthode : travailler la mémorisation et la compréhension des formules prévient la récidive."
          }
        ],
        "hint1": "Qui peut prononcer quoi ? Distinguer ce qui relève du professeur de ce qui relève du chef d'établissement ou d'un conseil, et se demander si un devoir en classe obéit aux règles d'un examen.",
        "hint2": "Faire cesser la fraude sans en faire un spectacle : que retirer, comment, et que conserver pour permettre une suite juste ?",
        "answer": "Règle de droit : le professeur peut donner une punition du règlement intérieur ; une sanction relève du chef d'établissement. Réaction immédiate : retirer discrètement le document, laisser l'élève finir et noter les faits (heure, contenu du document). Action à long terme : reprendre l'incident avec l'élève, informer la famille et le professeur principal, appliquer le règlement intérieur.",
        "solution": "1. Règle de droit : Dans le second degré, les punitions scolaires (prévues par le règlement intérieur) peuvent être prononcées par les enseignants ; les sanctions disciplinaires, comme l'exclusion temporaire, relèvent du chef d'établissement ou du conseil de discipline. Un devoir en classe n'est pas un examen : les instances des examens ne sont pas concernées, et l'aveu de la famille n'est pas une condition.\n2. Réaction immédiate : Le professeur fait cesser la fraude en retirant le document, sans éclat : humilier l'élève devant la classe est contraire à sa dignité et au respect dû à chacun. Il conserve le document et note les faits avec précision, ce qui permettra une suite juste. Détruire la copie supprime toute trace ; ignorer la fraude rompt l'égalité entre les élèves.\n3. Action à long terme : La réponse doit être individuelle et proportionnée : entretien avec l'élève, information de la famille et du professeur principal, punition ou rapport au chef d'établissement selon le règlement intérieur. Une punition collective frappe des élèves qui n'ont rien fait. Sur le fond, une fiche de formules cachée révèle souvent un besoin de méthode : travailler la mémorisation et la compréhension des formules prévient la récidive."
      },
      {
        "id": "capes-oral2-cas-3",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Un aménagement du PAP oublié le jour du devoir",
        "statement": "Un élève de 5e dyslexique bénéficie d'un plan d'accompagnement personnalisé (PAP) qui prévoit des énoncés agrandis et allégés. Au début d'un devoir, il vous signale que son sujet est le même que celui des autres. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le PAP n'est qu'une recommandation du médecin scolaire : chaque professeur décide librement s'il l'applique ou non dans sa discipline",
              "Le PAP ne concerne que les examens nationaux comme le brevet ; il ne s'applique pas aux devoirs ordinaires faits en classe",
              "Le PAP ne s'applique qu'aux élèves dont le handicap a été reconnu par la maison départementale des personnes handicapées",
              "Les aménagements du PAP (articles L. 311-7 et D. 311-13 du Code de l'éducation) s'imposent aux enseignants"
            ],
            "correctIndex": 3,
            "hint": "Le PAP est un dispositif prévu par le Code de l'éducation pour les troubles des apprentissages.",
            "explanation": "Le PAP (articles L. 311-7 et D. 311-13 du Code de l'éducation) fixe des aménagements et adaptations pédagogiques pour un élève dont les difficultés durables résultent d'un trouble des apprentissages. Ils s'appliquent dans la classe, y compris en évaluation, et s'imposent aux enseignants. Il se distingue du projet personnalisé de scolarisation (PPS), qui relève de la reconnaissance du handicap (article L. 112-2)."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Demander à l'élève de composer cette fois avec le sujet commun, en lui promettant que l'aménagement sera bien appliqué au prochain devoir",
              "Dispenser l'élève de ce devoir et lui attribuer la moyenne de la classe",
              "Adapter le sujet sur-le-champ (agrandissement, allègement), discrètement et sans pénaliser l'élève pour le temps perdu",
              "Expliquer d'abord à toute la classe pourquoi cet élève reçoit un sujet différent, afin d'éviter tout sentiment d'injustice chez ses camarades"
            ],
            "correctIndex": 2,
            "hint": "Il faut réparer l'oubli tout de suite, discrètement.",
            "explanation": "L'aménagement est un droit de l'élève : l'oubli se répare immédiatement, avec les moyens du moment, et l'élève ne doit pas subir le retard. La discrétion est essentielle : exposer ses difficultés devant la classe est stigmatisant. Une note fictive ou une dispense ne correspond pas au PAP, qui adapte l'évaluation sans la supprimer."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Préparer désormais un sujet allégé pour toute la classe",
              "Prévoir les aménagements dans chaque évaluation et participer avec le professeur principal au bilan du PAP",
              "Proposer au conseil de classe de retirer le PAP, puisque l'élève a finalement pu composer sans difficulté sur le sujet commun",
              "Demander à la famille de rappeler le PAP par un mot dans le carnet avant chaque devoir, afin d'éviter qu'un tel oubli ne se reproduise"
            ],
            "correctIndex": 1,
            "hint": "La responsabilité de l'application revient à l'équipe pédagogique, pas à la famille.",
            "explanation": "Le PAP est élaboré puis suivi par l'équipe pédagogique, en lien avec la famille et le médecin scolaire, et réévalué régulièrement : le professeur prévoit les adaptations dans toutes ses évaluations et fait part de ses observations au bilan. Reporter cette vigilance sur la famille est une erreur ; alléger le sujet de tous change l'évaluation des autres élèves sans répondre précisément aux besoins de celui-ci."
          }
        ],
        "hint1": "Un plan d'accompagnement personnalisé est-il une recommandation que chaque professeur apprécie, ou une mesure qui l'engage, y compris en évaluation ?",
        "hint2": "L'oubli vient de l'adulte : comment le réparer tout de suite, sans exposer l'élève devant la classe ni le pénaliser pour le temps perdu ?",
        "answer": "Règle de droit : les aménagements du PAP (articles L. 311-7 et D. 311-13 du Code de l'éducation) s'imposent aux enseignants. Réaction immédiate : adapter le sujet sur-le-champ (agrandissement, allègement), discrètement et sans pénaliser l'élève pour le temps perdu. Action à long terme : prévoir les aménagements dans chaque évaluation et participer avec le professeur principal au bilan du PAP.",
        "solution": "1. Règle de droit : Le PAP (articles L. 311-7 et D. 311-13 du Code de l'éducation) fixe des aménagements et adaptations pédagogiques pour un élève dont les difficultés durables résultent d'un trouble des apprentissages. Ils s'appliquent dans la classe, y compris en évaluation, et s'imposent aux enseignants. Il se distingue du projet personnalisé de scolarisation (PPS), qui relève de la reconnaissance du handicap (article L. 112-2).\n2. Réaction immédiate : L'aménagement est un droit de l'élève : l'oubli se répare immédiatement, avec les moyens du moment, et l'élève ne doit pas subir le retard. La discrétion est essentielle : exposer ses difficultés devant la classe est stigmatisant. Une note fictive ou une dispense ne correspond pas au PAP, qui adapte l'évaluation sans la supprimer.\n3. Action à long terme : Le PAP est élaboré puis suivi par l'équipe pédagogique, en lien avec la famille et le médecin scolaire, et réévalué régulièrement : le professeur prévoit les adaptations dans toutes ses évaluations et fait part de ses observations au bilan. Reporter cette vigilance sur la famille est une erreur ; alléger le sujet de tous change l'évaluation des autres élèves sans répondre précisément aux besoins de celui-ci."
      },
      {
        "id": "capes-oral2-cas-4",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Un élève confie être harcelé",
        "statement": "À la fin d'un cours, un élève de 5e reste dans la salle et vous confie que, depuis des semaines, des camarades le bousculent dans les couloirs et l'insultent sur un groupe de messagerie. Il vous demande de n'en parler à personne. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le harcèlement scolaire est un délit (loi du 2 mars 2022) ; le programme pHARe organise son traitement au collège",
              "Le harcèlement ne peut être qualifié qu'après une plainte des parents : l'établissement ne peut pas agir de lui-même avant",
              "Le harcèlement entre élèves relève de la vie privée des familles dès lors qu'une partie des faits se produit hors de l'établissement",
              "Le professeur est tenu au secret professionnel envers l'élève et ne peut rien révéler de sa confidence sans son accord exprès"
            ],
            "correctIndex": 0,
            "hint": "Une loi de 2022 a créé un délit spécifique, et un programme national organise la réponse des établissements.",
            "explanation": "La loi du 2 mars 2022 a créé le délit de harcèlement scolaire (article 222-33-2-3 du Code pénal), y compris lorsque les faits se poursuivent en ligne. Depuis la rentrée 2023, le programme pHARe est obligatoire dans les écoles, collèges et lycées : une équipe ressource met en œuvre le protocole de prise en charge. L'école agit sans attendre une plainte, et la discrétion due à l'élève n'interdit pas de transmettre aux personnes chargées de le protéger."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Convoquer dès le cours suivant les élèves désignés et les confronter à la victime devant la classe",
              "Écouter, expliquer qu'on ne peut pas garder ce secret mais qu'on le confiera à qui peut aider, alerter le CPE",
              "Promettre le secret pour garder sa confiance, et attendre qu'il accepte d'en parler lui-même à ses parents ou au CPE quand il sera prêt",
              "Lui conseiller de quitter le groupe de messagerie et de répondre fermement à ses agresseurs, pour leur montrer qu'il ne se laisse pas faire"
            ],
            "correctIndex": 1,
            "hint": "Ne pas promettre ce qu'on ne pourra pas tenir, et ne pas agir seul.",
            "explanation": "La parole de l'élève est accueillie et prise au sérieux. On ne promet pas le secret, mais on explique à qui l'information sera transmise et pourquoi. L'alerte est donnée sans attendre au CPE et au chef d'établissement, qui déclenchent le protocole. Une confrontation publique expose la victime aux représailles ; renvoyer l'élève à ses propres moyens, c'est le laisser seul face au harcèlement."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Organiser un débat en classe sur la situation de l'élève, en le nommant, pour que ses camarades prennent conscience des faits",
              "Participer avec l'équipe pHARe à la prise en charge et au suivi de l'élève, et rester vigilant en classe",
              "Changer l'élève harcelé de classe dès la semaine suivante, sans autre mesure",
              "Considérer l'affaire comme close dès que le CPE a été informé, puisque le traitement du harcèlement relève désormais de la vie scolaire"
            ],
            "correctIndex": 1,
            "hint": "La prise en charge dure dans le temps et associe tous ceux qui côtoient l'élève.",
            "explanation": "Le protocole pHARe prévoit des entretiens, des mesures envers les auteurs et un suivi de la victime dans la durée ; le professeur y contribue par sa vigilance quotidienne et ses observations. Déplacer la victime peut lui donner le sentiment d'être punie, et nommer l'élève dans un débat l'expose davantage. La prévention passe par des actions générales, sans désigner de cas particulier."
          }
        ],
        "hint1": "Quelle qualification pénale ces faits peuvent-ils recevoir, même s'ils se prolongent en ligne, et quel programme organise leur traitement dans les établissements ?",
        "hint2": "L'élève demande le secret : que pouvez-vous lui promettre honnêtement, et à qui l'information doit-elle parvenir sans attendre ?",
        "answer": "Règle de droit : le harcèlement scolaire est un délit (loi du 2 mars 2022) ; le programme pHARe organise son traitement au collège. Réaction immédiate : écouter, expliquer qu'on ne peut pas garder ce secret mais qu'on le confiera à qui peut aider, alerter le CPE. Action à long terme : participer avec l'équipe pHARe à la prise en charge et au suivi de l'élève, et rester vigilant en classe.",
        "solution": "1. Règle de droit : La loi du 2 mars 2022 a créé le délit de harcèlement scolaire (article 222-33-2-3 du Code pénal), y compris lorsque les faits se poursuivent en ligne. Depuis la rentrée 2023, le programme pHARe est obligatoire dans les écoles, collèges et lycées : une équipe ressource met en œuvre le protocole de prise en charge. L'école agit sans attendre une plainte, et la discrétion due à l'élève n'interdit pas de transmettre aux personnes chargées de le protéger.\n2. Réaction immédiate : La parole de l'élève est accueillie et prise au sérieux. On ne promet pas le secret, mais on explique à qui l'information sera transmise et pourquoi. L'alerte est donnée sans attendre au CPE et au chef d'établissement, qui déclenchent le protocole. Une confrontation publique expose la victime aux représailles ; renvoyer l'élève à ses propres moyens, c'est le laisser seul face au harcèlement.\n3. Action à long terme : Le protocole pHARe prévoit des entretiens, des mesures envers les auteurs et un suivi de la victime dans la durée ; le professeur y contribue par sa vigilance quotidienne et ses observations. Déplacer la victime peut lui donner le sentiment d'être punie, et nommer l'élève dans un débat l'expose davantage. La prévention passe par des actions générales, sans désigner de cas particulier."
      },
      {
        "id": "capes-oral2-cas-5",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Une alerte de mise en sûreté mal maîtrisée",
        "statement": "Pendant votre cours, l'alarme de mise en sûreté retentit. Plusieurs élèves se lèvent pour sortir, d'autres veulent appeler leurs parents ; vous découvrez que la porte de votre salle ne ferme pas à clé. Il s'agissait d'un exercice. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le PPMS ne concerne que la direction et la vie scolaire : les enseignants réagissent selon leur propre appréciation de la situation",
              "Les consignes en cas d'alerte relèvent du seul plan d'évacuation incendie",
              "Le PPMS n'est obligatoire que dans les établissements situés à proximité d'un site industriel classé ou d'une zone inondable",
              "Chaque établissement a un plan particulier de mise en sûreté (PPMS, circulaire du 8 juin 2023) qui s'impose à tous"
            ],
            "correctIndex": 3,
            "hint": "Un plan spécifique, distinct de l'évacuation incendie, a été refondu par une circulaire de 2023.",
            "explanation": "La circulaire du 8 juin 2023 encadre les plans particuliers de mise en sûreté de chaque école et établissement. Le PPMS fixe les conduites à tenir face aux risques majeurs et aux menaces (attentat, intrusion) ; ses consignes, différentes de celles de l'évacuation incendie, s'imposent à tous les personnels et sont travaillées lors d'exercices réguliers."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Sortir dans le couloir pour aller demander à la direction s'il s'agit d'un exercice",
              "Laisser chaque élève appeler sa famille pour la rassurer, avant de prendre une décision sur la conduite à tenir dans la salle",
              "Laisser sortir les élèves qui le souhaitent, chacun étant libre de se mettre à l'abri à l'endroit qu'il juge le plus sûr",
              "Appliquer le PPMS sans délai : garder les élèves avec soi, faire taire les téléphones, rassurer la classe"
            ],
            "correctIndex": 3,
            "hint": "Pendant l'alerte, on applique les consignes sans attendre de savoir s'il s'agit d'un exercice.",
            "explanation": "Tant que l'alerte dure, elle est traitée comme réelle : le professeur applique les consignes connues à l'avance, garde le contrôle de sa classe et la rassure. Quitter la salle pour s'informer laisse les élèves seuls ; des appels en série gênent les secours et peuvent signaler la présence du groupe."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Garder pour soi le problème de la porte, pour ne pas donner l'impression de mettre en cause la direction ou les services de l'établissement",
              "Rédiger ses propres consignes pour sa classe, différentes de celles du PPMS, qu'il juge mal adaptées à la configuration de sa salle",
              "Signaler au chef d'établissement la porte défectueuse et les difficultés observées, puis retravailler les consignes avec la classe",
              "Demander que les exercices de mise en sûreté soient supprimés, puisqu'ils inquiètent les élèves plus qu'ils ne les préparent"
            ],
            "correctIndex": 2,
            "hint": "L'exercice sert justement à repérer ce qui ne fonctionne pas.",
            "explanation": "Les exercices permettent d'améliorer le plan : le retour d'expérience fait remonter les défauts (porte qui ne ferme pas, réactions des élèves) au chef d'établissement, qui ajuste le PPMS et fait réaliser les travaux. Le professeur reprend les consignes avec sa classe pour que les bons réflexes soient acquis. Des consignes propres à une classe créeraient de la confusion le jour d'une vraie alerte."
          }
        ],
        "hint1": "Quel document propre à chaque établissement fixe la conduite à tenir face à une menace ? Ses consignes sont-elles celles de l'évacuation incendie ?",
        "hint2": "Tant que l'alerte dure, rien ne dit qu'il s'agit d'un exercice : où restent les élèves, et que deviennent les téléphones ?",
        "answer": "Règle de droit : chaque établissement a un plan particulier de mise en sûreté (PPMS, circulaire du 8 juin 2023) qui s'impose à tous. Réaction immédiate : appliquer le PPMS sans délai : garder les élèves avec soi, faire taire les téléphones, rassurer la classe. Action à long terme : signaler au chef d'établissement la porte défectueuse et les difficultés observées, puis retravailler les consignes avec la classe.",
        "solution": "1. Règle de droit : La circulaire du 8 juin 2023 encadre les plans particuliers de mise en sûreté de chaque école et établissement. Le PPMS fixe les conduites à tenir face aux risques majeurs et aux menaces (attentat, intrusion) ; ses consignes, différentes de celles de l'évacuation incendie, s'imposent à tous les personnels et sont travaillées lors d'exercices réguliers.\n2. Réaction immédiate : Tant que l'alerte dure, elle est traitée comme réelle : le professeur applique les consignes connues à l'avance, garde le contrôle de sa classe et la rassure. Quitter la salle pour s'informer laisse les élèves seuls ; des appels en série gênent les secours et peuvent signaler la présence du groupe.\n3. Action à long terme : Les exercices permettent d'améliorer le plan : le retour d'expérience fait remonter les défauts (porte qui ne ferme pas, réactions des élèves) au chef d'établissement, qui ajuste le PPMS et fait réaliser les travaux. Le professeur reprend les consignes avec sa classe pour que les bons réflexes soient acquis. Des consignes propres à une classe créeraient de la confusion le jour d'une vraie alerte."
      },
      {
        "id": "capes-oral2-cas-6",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Une insulte adressée au professeur",
        "statement": "En 3e, après une remarque sur son travail, un élève vous insulte grossièrement devant la classe et refuse de se calmer. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le professeur peut donner une punition et saisir le chef d'établissement, seul à engager une procédure disciplinaire",
              "Une insulte entre un élève et un adulte relève uniquement de la famille : l'établissement n'a pas à intervenir dans ce conflit",
              "Le professeur doit d'abord déposer plainte : aucune mesure scolaire n'est possible tant que la justice ne s'est pas prononcée",
              "Le professeur peut exclure lui-même l'élève de l'établissement pour plusieurs jours, la gravité d'une insulte publique le justifiant"
            ],
            "correctIndex": 0,
            "hint": "Qui peut prononcer quoi ? Punition et sanction ne relèvent pas de la même autorité.",
            "explanation": "Les punitions scolaires peuvent être prononcées par les enseignants dans le cadre du règlement intérieur ; les sanctions disciplinaires (avertissement, blâme, exclusions) sont décidées par le chef d'établissement ou le conseil de discipline. En cas de violence verbale envers un personnel, le chef d'établissement est tenu d'engager une procédure disciplinaire (Code de l'éducation, article R. 421-10) ; la sanction, elle, n'est pas fixée d'avance. La voie pénale est indépendante et n'empêche pas la réponse scolaire."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Répondre à l'élève sur le même registre, pour montrer clairement à toute la classe qu'on ne se laisse pas insulter sans réagir",
              "Garder son calme, ne pas répondre sur le même ton, faire cesser l'incident, au besoin conduire l'élève à la vie scolaire",
              "Faire comme si de rien n'était et poursuivre le cours, pour ne pas donner d'importance à l'insulte ni à son auteur",
              "Envoyer l'élève seul dans la cour, le temps qu'il se calme, puis le laisser revenir en classe lorsqu'il se sentira prêt"
            ],
            "correctIndex": 1,
            "hint": "Le professeur reste l'adulte responsable de tous les élèves, y compris de celui qui l'insulte.",
            "explanation": "Le calme du professeur protège l'autorité et la classe ; répondre sur le même ton ferait de l'incident un affrontement personnel. Si l'élève doit quitter la salle, il est accompagné jusqu'à la vie scolaire : un élève laissé seul reste sous la responsabilité de l'enseignant. Ignorer une insulte publique signifie à la classe qu'elle est acceptable."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Faire un rapport factuel au chef d'établissement, informer le professeur principal et la famille, revoir l'élève",
              "Baisser les notes de l'élève pour le restant du trimestre, en réponse à son comportement et pour qu'il mesure la gravité des faits",
              "Refuser désormais d'accueillir l'élève dans son cours jusqu'à la fin de l'année",
              "Régler l'affaire seul en exigeant des excuses écrites de l'élève, sans en informer personne afin de ne pas l'exposer davantage"
            ],
            "correctIndex": 0,
            "hint": "Un écrit, une réponse institutionnelle, puis la reprise du travail avec l'élève.",
            "explanation": "Le rapport factuel permet au chef d'établissement d'engager la procédure disciplinaire, qu'il est tenu d'ouvrir après une violence verbale envers un personnel (article R. 421-10), puis de choisir la suite adaptée. L'information du professeur principal et de la famille inscrit la réponse dans un suivi. La note mesure les acquis et ne sanctionne pas un comportement ; refuser un élève méconnaît l'obligation d'assiduité et le droit à l'instruction. La reprise de la relation est l'objectif final."
          }
        ],
        "hint1": "Devant une insulte grave, de quoi le professeur décide-t-il lui-même, et qui peut seul engager la voie disciplinaire ?",
        "hint2": "Éviter que l'incident ne tourne à l'affrontement personnel : comment rester calme et, si l'élève doit sortir, qui l'accompagne ?",
        "answer": "Règle de droit : le professeur peut donner une punition et saisir le chef d'établissement, seul à engager une procédure disciplinaire. Réaction immédiate : garder son calme, ne pas répondre sur le même ton, faire cesser l'incident, au besoin conduire l'élève à la vie scolaire. Action à long terme : faire un rapport factuel au chef d'établissement, informer le professeur principal et la famille, revoir l'élève.",
        "solution": "1. Règle de droit : Les punitions scolaires peuvent être prononcées par les enseignants dans le cadre du règlement intérieur ; les sanctions disciplinaires (avertissement, blâme, exclusions) sont décidées par le chef d'établissement ou le conseil de discipline. En cas de violence verbale envers un personnel, le chef d'établissement est tenu d'engager une procédure disciplinaire (Code de l'éducation, article R. 421-10) ; la sanction, elle, n'est pas fixée d'avance. La voie pénale est indépendante et n'empêche pas la réponse scolaire.\n2. Réaction immédiate : Le calme du professeur protège l'autorité et la classe ; répondre sur le même ton ferait de l'incident un affrontement personnel. Si l'élève doit quitter la salle, il est accompagné jusqu'à la vie scolaire : un élève laissé seul reste sous la responsabilité de l'enseignant. Ignorer une insulte publique signifie à la classe qu'elle est acceptable.\n3. Action à long terme : Le rapport factuel permet au chef d'établissement d'engager la procédure disciplinaire, qu'il est tenu d'ouvrir après une violence verbale envers un personnel (article R. 421-10), puis de choisir la suite adaptée. L'information du professeur principal et de la famille inscrit la réponse dans un suivi. La note mesure les acquis et ne sanctionne pas un comportement ; refuser un élève méconnaît l'obligation d'assiduité et le droit à l'instruction. La reprise de la relation est l'objectif final."
      },
      {
        "id": "capes-oral2-cas-25",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Un téléphone utilisé en cours au lycée",
        "statement": "En terminale, pendant un exercice de recherche, un élève interroge un assistant conversationnel sur son téléphone. Repris, il répond : « Au lycée, on a le droit, c'est seulement interdit au collège. » Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "L'élève a raison : l'interdiction nationale ne vise que les écoles et les collèges, et chaque lycée reste libre d'adopter ou non une règle propre",
              "L'interdiction ne joue au lycée que pendant les évaluations ; le reste du temps, chaque enseignant décide s'il tolère l'usage du téléphone",
              "L'utilisation du téléphone par les élèves est aussi interdite au lycée (article L. 511-5 du Code de l'éducation), sauf exceptions prévues par le règlement intérieur",
              "Seuls les élèves mineurs sont concernés au lycée : un élève majeur de terminale peut utiliser son téléphone en cours sans aucune restriction"
            ],
            "correctIndex": 2,
            "hint": "L'élève invoque un état du droit : vérifier la version en vigueur de l'article du Code de l'éducation qui traite des téléphones.",
            "explanation": "Depuis le 1er septembre 2026, l'article L. 511-5 du Code de l'éducation (loi du 24 août 2026) étend aux lycées l'interdiction d'utiliser un téléphone mobile ou un autre terminal de communications électroniques. Le règlement intérieur en fixe les modalités et détermine les exceptions. Des règles particulières sont possibles pour les étudiants des lycées comportant des formations d'enseignement supérieur, et les équipements autorisés aux élèves en situation de handicap ou présentant un trouble de santé invalidant ne sont pas concernés. Le texte vise les élèves, sans distinction d'âge."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Prendre l'appareil et lire ce que l'assistant a produit, pour déterminer si l'élève a triché et quelle note lui attribuer sur cet exercice",
              "Rappeler calmement la règle, demander l'appareil et appliquer le règlement intérieur, sans en consulter le contenu ni polémiquer devant la classe",
              "Engager avec la classe un débat sur le bien-fondé de la loi, afin que chacun puisse voter sur le maintien de la règle dans ce cours",
              "Laisser faire cette fois-ci, puisque l'outil peut être utile en mathématiques et que l'élève semble travailler sur l'exercice proposé"
            ],
            "correctIndex": 1,
            "hint": "Que permet la loi, et à qui ? Que ne permet-elle pas de faire de l'appareil une fois récupéré ?",
            "explanation": "La loi permet à un personnel de direction, d'enseignement, d'éducation ou de surveillance de confisquer l'appareil, le règlement intérieur fixant les modalités de confiscation et de restitution. Le contenu de l'appareil reste privé : le professeur ne le consulte pas. Un usage pédagogique n'existe que dans le cadre des exceptions du règlement intérieur, pas à l'initiative de l'élève, et une règle légale ne se met pas aux voix."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Mettre zéro à l'élève sur l'exercice pour marquer le coup, sans en parler à personne, de manière à clore rapidement l'incident",
              "Interdire tout usage du numérique en mathématiques, y compris les logiciels et calculatrices prévus par les programmes, pour lever toute ambiguïté",
              "Proposer aux élèves de rédiger leur propre règle de classe autorisant le téléphone, puisqu'une partie d'entre eux est majeure en terminale",
              "Informer le professeur principal, vérifier ce que prévoit le règlement intérieur et travailler en équipe sur l'usage des outils numériques en classe"
            ],
            "correctIndex": 3,
            "hint": "La réponse durable se construit à plusieurs : qui informer, et quel texte de l'établissement consulter ?",
            "explanation": "Le changement de la règle étant récent, l'équipe gagne à harmoniser sa pratique à partir du règlement intérieur, et à travailler avec les élèves sur l'usage raisonné des outils numériques. Une note ne sert pas à sanctionner un comportement. Le numérique prévu par les programmes reste un outil d'enseignement à part entière, et une règle de classe ne peut pas écarter la loi."
          }
        ],
        "hint1": "L'élève affirme que la règle s'arrête au collège : quel article permet de trancher, dans sa version en vigueur, et que renvoie-t-il au règlement intérieur ?",
        "hint2": "Rester sur la règle sans polémiquer : que demander à l'élève, dans quel cadre, et que s'interdire de consulter ?",
        "answer": "Règle de droit : l'utilisation du téléphone par les élèves est aussi interdite au lycée (article L. 511-5 du Code de l'éducation), sauf exceptions prévues par le règlement intérieur. Réaction immédiate : rappeler calmement la règle, demander l'appareil et appliquer le règlement intérieur, sans en consulter le contenu ni polémiquer devant la classe. Action à long terme : informer le professeur principal, vérifier ce que prévoit le règlement intérieur et travailler en équipe sur l'usage des outils numériques en classe.",
        "solution": "1. Règle de droit : Depuis le 1er septembre 2026, l'article L. 511-5 du Code de l'éducation (loi du 24 août 2026) étend aux lycées l'interdiction d'utiliser un téléphone mobile ou un autre terminal de communications électroniques. Le règlement intérieur en fixe les modalités et détermine les exceptions. Des règles particulières sont possibles pour les étudiants des lycées comportant des formations d'enseignement supérieur, et les équipements autorisés aux élèves en situation de handicap ou présentant un trouble de santé invalidant ne sont pas concernés. Le texte vise les élèves, sans distinction d'âge.\n2. Réaction immédiate : La loi permet à un personnel de direction, d'enseignement, d'éducation ou de surveillance de confisquer l'appareil, le règlement intérieur fixant les modalités de confiscation et de restitution. Le contenu de l'appareil reste privé : le professeur ne le consulte pas. Un usage pédagogique n'existe que dans le cadre des exceptions du règlement intérieur, pas à l'initiative de l'élève, et une règle légale ne se met pas aux voix.\n3. Action à long terme : Le changement de la règle étant récent, l'équipe gagne à harmoniser sa pratique à partir du règlement intérieur, et à travailler avec les élèves sur l'usage raisonné des outils numériques. Une note ne sert pas à sanctionner un comportement. Le numérique prévu par les programmes reste un outil d'enseignement à part entière, et une règle de classe ne peut pas écarter la loi."
      },
      {
        "id": "capes-oral2-cas-27",
        "chapterId": "capes-oral2-cas",
        "tier": 1,
        "title": "Une élève qui se dit « nulle en maths »",
        "statement": "En seconde, une élève rend une copie blanche au premier devoir surveillé et vous glisse à voix basse : « De toute façon, je suis nulle en maths, j'ai toujours été nulle. » Elle semble angoissée à chaque évaluation et ne participe plus à l'oral. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit éclaire la situation ?",
            "options": [
              "La formation scolaire favorise l'épanouissement de l'élève (Code de l'éducation, L. 111-2), et tous les enfants peuvent apprendre et progresser (L. 111-1)",
              "Le ressenti des élèves ne relève pas du professeur : ses obligations de service se limitent à enseigner et évaluer les connaissances fixées par le programme",
              "Une copie blanche constitue un refus de travail, qui appelle automatiquement une punition ou une sanction prévue par le règlement intérieur",
              "Une élève en difficulté persistante doit être réorientée sans délai vers une voie sans mathématiques, au nom du droit au conseil en orientation"
            ],
            "correctIndex": 0,
            "hint": "Le Code de l'éducation ne fixe pas seulement des connaissances à transmettre : que dit-il de la formation scolaire et de la capacité de chaque enfant à progresser ?",
            "explanation": "Selon l'article L. 111-2 du Code de l'éducation, la formation scolaire « favorise l'épanouissement de l'enfant », lui permet d'acquérir une culture et le prépare à la vie professionnelle et à l'exercice de ses responsabilités de citoyen. L'article L. 111-1 ajoute que le service public de l'éducation reconnaît que tous les enfants partagent la capacité d'apprendre et de progresser. Le référentiel de compétences de 2013 demande au professeur de connaître les élèves et les processus d'apprentissage et d'accompagner les élèves dans leur parcours de formation. Une copie blanche est évaluée comme telle, mais ce n'est pas une faute disciplinaire, et l'orientation ne se décide ni sur un devoir ni par le seul professeur."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Lui affirmer devant la classe qu'aucun élève n'est nul, puis annoncer que sa note ne comptera pas, pour ne pas la décourager davantage",
              "Lui proposer un court échange à l'écart, l'écouter, distinguer sa valeur de sa note et reprendre avec elle une question précise du devoir",
              "Lui conseiller de consulter un spécialiste des troubles des apprentissages, une copie blanche suffisant à faire soupçonner une dyscalculie",
              "Ne rien dire pour ne pas la mettre mal à l'aise, et attendre le conseil de classe pour aborder sa situation avec l'équipe pédagogique"
            ],
            "correctIndex": 1,
            "hint": "Ce qu'elle a dit à voix basse appelle une réponse qui ne l'expose pas : où, et pour faire quoi de concret avec elle ?",
            "explanation": "La confidence a été faite discrètement : la réponse doit l'être aussi, car une remarque publique, même bienveillante, la désigne à la classe. Écouter, puis séparer la personne de la performance (« ce devoir est raté, ce n'est pas un verdict sur toi »), et surtout repartir d'une question précise où elle peut réussir : le sentiment de compétence se reconstruit par des réussites réelles, pas par des encouragements généraux. Neutraliser la note serait inéquitable et confirmerait qu'on la croit incapable. Le professeur ne pose pas de diagnostic : s'il soupçonne un trouble, il en parle à l'équipe et aux personnels de santé. Attendre le conseil de classe laisse le blocage s'installer."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour l'aider durablement ?",
            "options": [
              "Lui conseiller d'abandonner les mathématiques dès la fin de l'année, ce qui supprimera la source de son angoisse et la libérera pour le reste de sa scolarité",
              "Évoquer sa situation en salle des professeurs, devant tous les collègues présents, pour que chacun sache qu'elle est fragile et la ménage",
              "Lui donner chaque semaine des exercices supplémentaires à faire seule, car seule la quantité d'entraînement fait céder un blocage",
              "Informer le professeur principal, orienter si besoin vers l'infirmier ou le psychologue de l'Éducation nationale, ménager des évaluations formatives"
            ],
            "correctIndex": 3,
            "hint": "Qui, dans l'établissement, coordonne le suivi d'un élève, et quels personnels accompagnent son bien-être ? Et que changer dans sa propre façon d'évaluer ?",
            "explanation": "Le professeur principal coordonne le suivi et fait le lien avec la famille ; l'infirmier et le psychologue de l'Éducation nationale peuvent accompagner une anxiété durable et aider l'élève à construire son projet. En classe, des évaluations formatives (critères explicites, droit à l'erreur, objectifs progressifs, retours sur les progrès) réduisent la peur de l'échec. Les informations sur un élève ne circulent qu'entre les personnes qui en ont besoin, pas en salle des professeurs devant tous. Le choix des enseignements de première appartient à l'élève et à sa famille dans la procédure d'orientation, et un surcroît d'exercices faits seule renforce souvent le sentiment d'échec."
          }
        ],
        "hint1": "Quels articles du Code de l'éducation parlent de l'épanouissement de l'élève et de sa capacité à progresser ?",
        "hint2": "Répondre d'abord à l'élève elle-même, discrètement et sur du concret, puis penser à l'équipe et à la façon d'évaluer.",
        "answer": "Règle de droit : la formation scolaire favorise l'épanouissement de l'élève (Code de l'éducation, L. 111-2), et tous les enfants peuvent apprendre et progresser (L. 111-1). Réaction immédiate : lui proposer un court échange à l'écart, l'écouter, distinguer sa valeur de sa note et reprendre avec elle une question précise du devoir. Action à long terme : informer le professeur principal, orienter si besoin vers l'infirmier ou le psychologue de l'Éducation nationale, ménager des évaluations formatives.",
        "solution": "1. Règle de droit : Selon l'article L. 111-2 du Code de l'éducation, la formation scolaire « favorise l'épanouissement de l'enfant », lui permet d'acquérir une culture et le prépare à la vie professionnelle et à l'exercice de ses responsabilités de citoyen. L'article L. 111-1 ajoute que le service public de l'éducation reconnaît que tous les enfants partagent la capacité d'apprendre et de progresser. Le référentiel de compétences de 2013 demande au professeur de connaître les élèves et les processus d'apprentissage et d'accompagner les élèves dans leur parcours de formation. Une copie blanche est évaluée comme telle, mais ce n'est pas une faute disciplinaire, et l'orientation ne se décide ni sur un devoir ni par le seul professeur.\n2. Réaction immédiate : La confidence a été faite discrètement : la réponse doit l'être aussi, car une remarque publique, même bienveillante, la désigne à la classe. Écouter, puis séparer la personne de la performance (« ce devoir est raté, ce n'est pas un verdict sur toi »), et surtout repartir d'une question précise où elle peut réussir : le sentiment de compétence se reconstruit par des réussites réelles, pas par des encouragements généraux. Neutraliser la note serait inéquitable et confirmerait qu'on la croit incapable. Le professeur ne pose pas de diagnostic : s'il soupçonne un trouble, il en parle à l'équipe et aux personnels de santé. Attendre le conseil de classe laisse le blocage s'installer.\n3. Action à long terme : Le professeur principal coordonne le suivi et fait le lien avec la famille ; l'infirmier et le psychologue de l'Éducation nationale peuvent accompagner une anxiété durable et aider l'élève à construire son projet. En classe, des évaluations formatives (critères explicites, droit à l'erreur, objectifs progressifs, retours sur les progrès) réduisent la peur de l'échec. Les informations sur un élève ne circulent qu'entre les personnes qui en ont besoin, pas en salle des professeurs devant tous. Le choix des enseignements de première appartient à l'élève et à sa famille dans la procédure d'orientation, et un surcroît d'exercices faits seule renforce souvent le sentiment d'échec."
      },
      // =========================================================================
      // PALIER 2 : LAÏCITÉ ET NEUTRALITÉ
      // =========================================================================
      {
        "id": "capes-oral2-cas-7",
        "chapterId": "capes-oral2-cas",
        "tier": 2,
        "title": "Un élève refuse un exercice de probabilités",
        "statement": "En 2de, lors d'une séance sur les probabilités avec des exemples de jeux de hasard, un élève refuse de faire l'exercice, déclare que « ces jeux sont interdits par sa religion » et que « le hasard n'existe pas ». Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "La loi du 15 mars 2004 interdit aux élèves toute expression religieuse en classe, ce qui justifie une exclusion immédiate du cours",
              "La liberté de conscience autorise l'élève à refuser les exercices contraires à ses convictions",
              "Le professeur doit remplacer l'exercice par un autre, puisque la laïcité lui impose de respecter les croyances de chaque élève",
              "L'assiduité (articles L. 511-1 et R. 511-11) impose de faire les travaux ; la liberté d'expression ne peut nuire aux cours"
            ],
            "correctIndex": 3,
            "hint": "L'obligation d'assiduité ne se limite pas à la présence physique.",
            "explanation": "L'article L. 511-1 et l'article R. 511-11 du Code de l'éducation imposent aux élèves d'accomplir les travaux demandés et de respecter le contenu des programmes ; l'article L. 511-2 précise que la liberté d'expression ne peut porter atteinte aux activités d'enseignement. La Charte de la laïcité ajoute qu'aucun élève ne peut invoquer ses convictions pour contester une question au programme. La loi de 2004 vise les signes et tenues, pas les propos."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Exclure l'élève du cours sur-le-champ pour atteinte à la laïcité, et le faire conduire à la vie scolaire jusqu'à la fin de l'heure",
              "Engager devant la classe un débat sur la place du hasard dans les religions",
              "Expliquer sans débat religieux qu'une probabilité modélise le hasard et n'est pas un jeu, rappeler l'obligation de travail",
              "Dispenser l'élève de cette partie du programme pour éviter le conflit, en lui donnant un autre chapitre à travailler en autonomie"
            ],
            "correctIndex": 2,
            "hint": "Commencer par comprendre et expliquer ; le professeur n'a pas à se prononcer sur une croyance.",
            "explanation": "Une maladresse ou une question n'est pas forcément une contestation : on écoute, puis on explique ce que fait réellement l'exercice (modéliser une expérience aléatoire n'est ni jouer ni affirmer une thèse sur le monde). Le professeur ne prend pas parti sur les croyances. Il rappelle l'exigence de travail sans humilier et poursuit le cours. Une dispense créerait une inégalité devant le programme."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Retirer définitivement les jeux de hasard de ses exemples, dans toutes ses classes, pour ne plus heurter les convictions des élèves",
              "Mettre zéro à chaque exercice refusé, sans en parler à personne, pour que l'élève comprenne seul l'intérêt de faire son travail",
              "Reprendre l'échange, informer le professeur principal et le chef d'établissement, réponse graduée si le refus persiste",
              "Considérer l'incident comme réglé puisque l'élève a fini par se taire et que le cours a pu se poursuivre normalement"
            ],
            "correctIndex": 2,
            "hint": "Le plan laïcité de 2022 décrit une réponse graduée, qui commence par le dialogue.",
            "explanation": "Le professeur ne reste pas seul : le professeur principal et le chef d'établissement sont informés, la famille est reçue et la règle expliquée. La circulaire du 9 novembre 2022 (plan laïcité) demande, après la phase de dialogue, de répondre de façon systématique et graduée, y compris par une sanction si la contestation persiste. Supprimer des contenus revient à céder sur le programme ; une note ne sert pas à sanctionner un refus."
          }
        ],
        "hint1": "Un élève peut-il refuser un travail au nom de ses convictions ? Chercher l'obligation qui s'impose aux élèves et la limite de leur liberté d'expression.",
        "hint2": "Distinguer une question d'une contestation : que fait réellement un exercice de probabilités, et comment le dire sans entrer dans un débat sur les croyances ?",
        "answer": "Règle de droit : l'assiduité (articles L. 511-1 et R. 511-11) impose de faire les travaux ; la liberté d'expression ne peut nuire aux cours. Réaction immédiate : expliquer sans débat religieux qu'une probabilité modélise le hasard et n'est pas un jeu, rappeler l'obligation de travail. Action à long terme : reprendre l'échange, informer le professeur principal et le chef d'établissement, réponse graduée si le refus persiste.",
        "solution": "1. Règle de droit : L'article L. 511-1 et l'article R. 511-11 du Code de l'éducation imposent aux élèves d'accomplir les travaux demandés et de respecter le contenu des programmes ; l'article L. 511-2 précise que la liberté d'expression ne peut porter atteinte aux activités d'enseignement. La Charte de la laïcité ajoute qu'aucun élève ne peut invoquer ses convictions pour contester une question au programme. La loi de 2004 vise les signes et tenues, pas les propos.\n2. Réaction immédiate : Une maladresse ou une question n'est pas forcément une contestation : on écoute, puis on explique ce que fait réellement l'exercice (modéliser une expérience aléatoire n'est ni jouer ni affirmer une thèse sur le monde). Le professeur ne prend pas parti sur les croyances. Il rappelle l'exigence de travail sans humilier et poursuit le cours. Une dispense créerait une inégalité devant le programme.\n3. Action à long terme : Le professeur ne reste pas seul : le professeur principal et le chef d'établissement sont informés, la famille est reçue et la règle expliquée. La circulaire du 9 novembre 2022 (plan laïcité) demande, après la phase de dialogue, de répondre de façon systématique et graduée, y compris par une sanction si la contestation persiste. Supprimer des contenus revient à céder sur le programme ; une note ne sert pas à sanctionner un refus."
      },
      {
        "id": "capes-oral2-cas-8",
        "chapterId": "capes-oral2-cas",
        "tier": 2,
        "title": "Une élève arrive en cours vêtue d'une abaya",
        "statement": "Dans un lycée public, une élève entre dans votre salle vêtue d'une abaya. Plusieurs élèves réagissent à voix haute. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "La loi de 2004 ne vise que les signes religieux, comme les bijoux ou les couvre-chefs, et jamais les tenues vestimentaires",
              "L'interdiction de l'abaya ne s'applique qu'au collège, les lycéens restant libres de leur tenue qu'ils soient mineurs ou majeurs",
              "L'article L. 141-5-1 interdit aux élèves les tenues religieuses ostensibles ; la note du 31 août 2023 y range l'abaya",
              "L'abaya est un vêtement de mode et non une tenue religieuse : aucun texte ne permet d'en interdire le port dans un lycée public"
            ],
            "correctIndex": 2,
            "hint": "La loi de 2004 vise les signes et les tenues ; une note de service de 2023 a précisé le cas de l'abaya.",
            "explanation": "L'article L. 141-5-1 (loi du 15 mars 2004) interdit dans les écoles, collèges et lycées publics le port de signes ou de tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse. La note de service du 31 août 2023 précise que l'abaya et le qamis en font partie ; le juge des référés du Conseil d'État a refusé de suspendre cette mesure le 7 septembre 2023 (n° 487891), et sa décision au fond du 27 septembre 2024 (n° 487944 et autres) a validé la note."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Faire cesser les commentaires, ne pas débattre devant la classe et informer sans délai le chef d'établissement",
              "Laisser l'élève assister au cours sans rien dire à personne, afin d'éviter un conflit qui perturberait la séance",
              "Demander à l'élève de quitter immédiatement l'établissement et de rentrer chez elle pour se changer avant de revenir",
              "Expliquer à l'élève, devant toute la classe, que sa tenue est religieuse et lui demander de justifier son choix vestimentaire"
            ],
            "correctIndex": 0,
            "hint": "Le dialogue avec l'élève existe, mais ce n'est pas au professeur de le mener seul devant la classe.",
            "explanation": "Le professeur protège l'élève des réactions de la classe et ne débat pas publiquement de sa tenue. Il alerte immédiatement le chef d'établissement, à qui revient le dialogue préalable avec l'élève ; ce dialogue n'est pas une négociation. Renvoyer l'élève chez elle n'est pas de son ressort ; se taire laisse l'équipe dans l'ignorance."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Proposer que l'élève suive les cours à distance tant qu'elle souhaite porter cette tenue, afin de préserver sa scolarité",
              "Négocier avec l'élève un compromis, par exemple un port de la tenue limité aux récréations et aux heures sans professeur",
              "Laisser chaque professeur décider s'il accepte ou non la tenue dans son propre cours, selon sa conception de la laïcité",
              "Soutenir le chef d'établissement, qui dialogue avec la famille ; si le refus persiste, une procédure disciplinaire suit"
            ],
            "correctIndex": 3,
            "hint": "Le décret du 16 août 2023 a rendu la procédure disciplinaire obligatoire dans certains cas.",
            "explanation": "Après le dialogue conduit par le chef d'établissement, dont les étapes sont consignées par écrit, un refus persistant entraîne obligatoirement l'engagement d'une procédure disciplinaire (article R. 421-10 du Code de l'éducation modifié par le décret du 16 août 2023). L'équipe académique Valeurs de la République peut accompagner l'établissement. La règle est la même pour tous : ni compromis, ni application variable selon les professeurs."
          }
        ],
        "hint1": "Quel texte régit les tenues des élèves dans un lycée public, et quel document en a précisé l'application à ce vêtement ?",
        "hint2": "Deux publics à gérer : la classe qui réagit et l'élève concernée. À qui revient le dialogue, et qui prévenir aussitôt ?",
        "answer": "Règle de droit : l'article L. 141-5-1 interdit aux élèves les tenues religieuses ostensibles ; la note du 31 août 2023 y range l'abaya. Réaction immédiate : faire cesser les commentaires, ne pas débattre devant la classe et informer sans délai le chef d'établissement. Action à long terme : soutenir le chef d'établissement, qui dialogue avec la famille ; si le refus persiste, une procédure disciplinaire suit.",
        "solution": "1. Règle de droit : L'article L. 141-5-1 (loi du 15 mars 2004) interdit dans les écoles, collèges et lycées publics le port de signes ou de tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse. La note de service du 31 août 2023 précise que l'abaya et le qamis en font partie ; le juge des référés du Conseil d'État a refusé de suspendre cette mesure le 7 septembre 2023 (n° 487891), et sa décision au fond du 27 septembre 2024 (n° 487944 et autres) a validé la note.\n2. Réaction immédiate : Le professeur protège l'élève des réactions de la classe et ne débat pas publiquement de sa tenue. Il alerte immédiatement le chef d'établissement, à qui revient le dialogue préalable avec l'élève ; ce dialogue n'est pas une négociation. Renvoyer l'élève chez elle n'est pas de son ressort ; se taire laisse l'équipe dans l'ignorance.\n3. Action à long terme : Après le dialogue conduit par le chef d'établissement, dont les étapes sont consignées par écrit, un refus persistant entraîne obligatoirement l'engagement d'une procédure disciplinaire (article R. 421-10 du Code de l'éducation modifié par le décret du 16 août 2023). L'équipe académique Valeurs de la République peut accompagner l'établissement. La règle est la même pour tous : ni compromis, ni application variable selon les professeurs."
      },
      {
        "id": "capes-oral2-cas-9",
        "chapterId": "capes-oral2-cas",
        "tier": 2,
        "title": "Une candidate libre refuse le contrôle avant une épreuve",
        "statement": "Vous surveillez une épreuve du baccalauréat. Une candidate libre, voilée, se présente ; au moment du contrôle anti-fraude, elle refuse que l'on vérifie qu'elle ne porte pas d'oreillette. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "La loi de 2004 ne vise pas les candidats libres, mais un contrôle visuel anti-fraude (oreilles, poignets) reste possible",
              "Un candidat libre n'est soumis à aucun contrôle, la surveillance anti-fraude ne concernant que les élèves scolarisés dans le centre",
              "La loi de 2004 s'applique à tout candidat présent dans un centre d'examen public : la candidate doit retirer son voile pour composer",
              "Les surveillants peuvent fouiller les vêtements et les effets personnels de tout candidat sur simple soupçon de fraude"
            ],
            "correctIndex": 0,
            "hint": "La loi de 2004 vise les élèves des établissements publics ; les règles anti-fraude visent tous les candidats.",
            "explanation": "Le Vademecum de mars 2024 (fiche 6) rappelle que l'article L. 141-5-1 ne concerne que les élèves des établissements publics : ni les candidats libres, ni ceux du Cned, ni les élèves du privé sous contrat. Pour tous, des contrôles anti-fraude sont possibles : la circulaire du 3 mai 2011 prévoit un contrôle visuel des oreilles, de la nuque et des poignets, sans contact. Une fouille n'est jamais du ressort des surveillants. La dissimulation du visage reste interdite (loi du 11 octobre 2010)."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "L'installer au fond de la salle sans contrôle, et la surveiller de plus près que les autres pendant toute la durée de l'épreuve",
              "Proposer un contrôle visuel discret, sans contact ; si le refus persiste, le chef de centre refuse l'accès à la salle",
              "La laisser composer sans contrôle pour éviter tout incident, puisque la loi de 2004 ne lui interdit pas de porter son voile",
              "Lui retirer soi-même le voile quelques secondes pour vérifier l'absence d'oreillette, puis la laisser s'installer"
            ],
            "correctIndex": 1,
            "hint": "Le contrôle peut être fait avec tact, mais il ne peut pas être évité.",
            "explanation": "Le contrôle se fait avec discrétion (une surveillante peut s'en charger) et sans aucun contact. Si la candidate le refuse, le surveillant ne décide pas seul : il prévient le chef de centre, qui refuse l'entrée en salle. Laisser composer sans contrôle romprait l'égalité entre candidats ; tout geste physique est exclu."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Proposer de supprimer les contrôles pour les candidates voilées lors des prochaines sessions",
              "Rédiger un rapport avec le chef de centre et rappeler les consignes aux surveillants avant chaque session",
              "Inscrire la candidate sur une liste d'interdiction, transmise aux autres centres, pour toutes les sessions futures de l'examen",
              "Ne rien écrire, puisque la candidate n'a finalement pas composé et qu'aucune fraude n'a donc pu être commise"
            ],
            "correctIndex": 1,
            "hint": "Un incident d'examen laisse une trace écrite, et les consignes se préparent avant l'épreuve.",
            "explanation": "En cas de refus du contrôle, un rapport est établi : il permet aux services des examens de statuer et protège les surveillants. Bien connaître les consignes avant la session évite les hésitations et les traitements différents d'une salle à l'autre. Un surveillant ne peut pas décider d'une interdiction future ; supprimer les contrôles pour certaines candidates créerait une discrimination."
          }
        ],
        "hint1": "Deux questions : une candidate libre est-elle visée par le texte sur les signes religieux des élèves ? Le contrôle anti-fraude dépend-il de cette réponse ?",
        "hint2": "Proposer la forme de contrôle la moins intrusive, sans aucun contact. Si le refus persiste, à qui revient la décision ?",
        "answer": "Règle de droit : la loi de 2004 ne vise pas les candidats libres, mais un contrôle visuel anti-fraude (oreilles, poignets) reste possible. Réaction immédiate : proposer un contrôle visuel discret, sans contact ; si le refus persiste, le chef de centre refuse l'accès à la salle. Action à long terme : rédiger un rapport avec le chef de centre et rappeler les consignes aux surveillants avant chaque session.",
        "solution": "1. Règle de droit : Le Vademecum de mars 2024 (fiche 6) rappelle que l'article L. 141-5-1 ne concerne que les élèves des établissements publics : ni les candidats libres, ni ceux du Cned, ni les élèves du privé sous contrat. Pour tous, des contrôles anti-fraude sont possibles : la circulaire du 3 mai 2011 prévoit un contrôle visuel des oreilles, de la nuque et des poignets, sans contact. Une fouille n'est jamais du ressort des surveillants. La dissimulation du visage reste interdite (loi du 11 octobre 2010).\n2. Réaction immédiate : Le contrôle se fait avec discrétion (une surveillante peut s'en charger) et sans aucun contact. Si la candidate le refuse, le surveillant ne décide pas seul : il prévient le chef de centre, qui refuse l'entrée en salle. Laisser composer sans contrôle romprait l'égalité entre candidats ; tout geste physique est exclu.\n3. Action à long terme : En cas de refus du contrôle, un rapport est établi : il permet aux services des examens de statuer et protège les surveillants. Bien connaître les consignes avant la session évite les hésitations et les traitements différents d'une salle à l'autre. Un surveillant ne peut pas décider d'une interdiction future ; supprimer les contrôles pour certaines candidates créerait une discrimination."
      },
      {
        "id": "capes-oral2-cas-10",
        "chapterId": "capes-oral2-cas",
        "tier": 2,
        "title": "Une prière collective dans la cour",
        "statement": "Pendant la récréation, que vous surveillez, un élève de 3e prie dans un coin de la cour et insiste auprès de deux camarades pour qu'ils le rejoignent ; l'un d'eux semble mal à l'aise. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Toute pratique religieuse constitue un délit dans un établissement public, quels que soient le lieu et le moment",
              "La prière n'est interdite que pendant les cours ; à la récréation, les élèves peuvent organiser librement des prières collectives",
              "L'article L. 141-5-2 interdit les pressions sur les croyances des élèves ; aucun lieu de prière n'est prévu hors internat",
              "La liberté de culte permet à tout élève de prier où il le souhaite dans l'établissement, et d'inviter ses camarades à le rejoindre"
            ],
            "correctIndex": 2,
            "hint": "Une loi de 2019 a inscrit la protection de la liberté de conscience des élèves dans le Code de l'éducation.",
            "explanation": "L'article L. 141-5-2 (loi du 26 juillet 2019) dispose que l'État protège la liberté de conscience des élèves : les pressions et tentatives d'endoctrinement sont interdites dans les écoles et établissements publics, à leurs abords et pendant toute activité liée à l'enseignement. Le Vademecum de mars 2024 (fiche 14) précise qu'aucun local n'est affecté à la prière, sauf à l'internat, où elle reste possible dans la chambre sans caractère ostentatoire, et dans le cadre d'une aumônerie autorisée."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Interpeller l'élève à haute voix devant toute la cour, afin que la scène serve d'exemple aux autres élèves présents",
              "Se joindre à l'échange et débattre avec l'élève de sa croyance, pour lui démontrer par des arguments rationnels qu'il se trompe",
              "Faire cesser la scène sans humilier, rappeler que nul ne doit être poussé à pratiquer, rassurer l'élève, prévenir le CPE",
              "Laisser faire, car intervenir porterait atteinte à la liberté de conscience de l'élève qui prie pendant son temps libre"
            ],
            "correctIndex": 2,
            "hint": "Deux libertés de conscience sont en jeu ici : celle de l'élève qui prie et celle de ceux qu'il sollicite.",
            "explanation": "Le surveillant intervient avec calme : la pratique religieuse ne s'exerce pas dans le temps et le lieu scolaires, et surtout les élèves sollicités doivent être protégés de toute pression. Il rassure l'élève mal à l'aise et prévient le CPE. Il ne se prononce pas sur la croyance elle-même et ne cherche pas à humilier."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Informer le chef d'établissement, qui reçoit l'élève et sa famille et engage une réponse disciplinaire si cela se répète",
              "Proposer qu'une salle soit réservée à la prière, afin d'éviter que la scène ne se reproduise devant tous dans la cour",
              "Changer l'élève de classe, afin de l'éloigner des deux camarades qu'il a sollicités et de mettre fin aux pressions",
              "Organiser une prière interconfessionnelle dans l'établissement, pour montrer que toutes les religions y sont également respectées"
            ],
            "correctIndex": 0,
            "hint": "La réponse durable passe par le chef d'établissement, et elle ne peut pas consister à aménager un lieu de culte.",
            "explanation": "Le chef d'établissement reçoit l'élève et sa famille, rappelle la règle et le respect dû aux convictions de chacun, et signale l'incident dans l'application Faits établissement. Des pressions répétées appellent une réponse disciplinaire. Ouvrir une salle de prière ou organiser une célébration contreviendrait à la neutralité de l'établissement."
          }
        ],
        "hint1": "La prière n'est pas seule en cause : quel texte protège les élèves contre les pressions exercées sur leurs convictions ?",
        "hint2": "Penser d'abord à l'élève mal à l'aise : comment faire cesser la sollicitation sans humilier personne ni discuter de la croyance ?",
        "answer": "Règle de droit : l'article L. 141-5-2 interdit les pressions sur les croyances des élèves ; aucun lieu de prière n'est prévu hors internat. Réaction immédiate : faire cesser la scène sans humilier, rappeler que nul ne doit être poussé à pratiquer, rassurer l'élève, prévenir le CPE. Action à long terme : informer le chef d'établissement, qui reçoit l'élève et sa famille et engage une réponse disciplinaire si cela se répète.",
        "solution": "1. Règle de droit : L'article L. 141-5-2 (loi du 26 juillet 2019) dispose que l'État protège la liberté de conscience des élèves : les pressions et tentatives d'endoctrinement sont interdites dans les écoles et établissements publics, à leurs abords et pendant toute activité liée à l'enseignement. Le Vademecum de mars 2024 (fiche 14) précise qu'aucun local n'est affecté à la prière, sauf à l'internat, où elle reste possible dans la chambre sans caractère ostentatoire, et dans le cadre d'une aumônerie autorisée.\n2. Réaction immédiate : Le surveillant intervient avec calme : la pratique religieuse ne s'exerce pas dans le temps et le lieu scolaires, et surtout les élèves sollicités doivent être protégés de toute pression. Il rassure l'élève mal à l'aise et prévient le CPE. Il ne se prononce pas sur la croyance elle-même et ne cherche pas à humilier.\n3. Action à long terme : Le chef d'établissement reçoit l'élève et sa famille, rappelle la règle et le respect dû aux convictions de chacun, et signale l'incident dans l'application Faits établissement. Des pressions répétées appellent une réponse disciplinaire. Ouvrir une salle de prière ou organiser une célébration contreviendrait à la neutralité de l'établissement."
      },
      {
        "id": "capes-oral2-cas-11",
        "chapterId": "capes-oral2-cas",
        "tier": 2,
        "title": "Une assistante d'éducation portant un signe religieux",
        "statement": "Vous constatez qu'une assistante d'éducation récemment recrutée porte, pendant ses surveillances, un pendentif religieux bien visible. Des élèves vous en font la remarque. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Tout agent public, AED compris, est tenu à la neutralité en service (articles L. 121-1 et L. 121-2 du CGFP)",
              "La neutralité ne s'impose qu'aux enseignants titulaires : les contractuels et les AED peuvent porter un signe religieux en service",
              "C'est la loi du 15 mars 2004 qui interdit le signe à l'AED comme aux élèves, et non le statut de la fonction publique",
              "Seuls les signes ostensibles sont interdits aux agents publics : un simple pendentif reste permis"
            ],
            "correctIndex": 0,
            "hint": "C'est la qualité d'agent public qui compte, pas le statut de titulaire.",
            "explanation": "L'obligation de neutralité s'impose à tout agent public, titulaire ou contractuel (articles L. 121-1 et L. 121-2 du Code général de la fonction publique) ; l'avis Marteaux du Conseil d'État (3 mai 2000) précise que tout signe religieux, même discret, est interdit en service à un agent de l'enseignement public. Les AED et AESH y sont soumis, et cette obligation leur est rappelée au recrutement. La loi de 2004 concerne les élèves, non les personnels."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Répondre sobrement que la règle vaut pour tous les personnels, sans interpeller l'assistante, et informer la direction",
              "Retirer soi-même le pendentif de l'assistante à la fin de la récréation, discrètement, pour lui éviter d'autres remarques",
              "Ne rien dire et ne rien faire, car ce n'est pas le rôle d'un enseignant de s'occuper de la tenue de ses collègues",
              "Demander publiquement à l'assistante, devant les élèves, de retirer immédiatement son pendentif pour faire respecter la règle"
            ],
            "correctIndex": 0,
            "hint": "Le manquement d'un collègue se traite par la voie hiérarchique, pas en public.",
            "explanation": "Le professeur ne règle pas le problème lui-même en public, ce qui humilierait l'assistante et ferait des élèves les témoins d'un conflit entre adultes. Il répond sobrement aux élèves et informe le chef d'établissement, qui est compétent pour traiter les manquements des personnels. Le silence laisserait perdurer une situation contraire à la neutralité."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Laisser le chef d'établissement rappeler la neutralité en entretien et, si besoin, saisir l'autorité académique",
              "Demander que les AED soient dispensés de toute surveillance au contact des élèves, afin d'éviter ce type de situation",
              "Signaler l'assistante directement à la presse locale, pour que la situation soit connue et réglée plus rapidement",
              "Lancer une pétition parmi les enseignants pour exiger le départ de l'assistante"
            ],
            "correctIndex": 0,
            "hint": "La réponse est graduée : entretien, rappel, puis seulement si besoin l'autorité académique.",
            "explanation": "Le Vademecum de mars 2024 (fiche 20) prévoit un entretien avec le chef d'établissement pour rappeler l'obligation de neutralité ; si le manquement persiste, l'autorité académique est saisie et peut engager une procédure disciplinaire. La formation à la laïcité de tous les personnels (arrêté du 16 juillet 2021 sur le continuum de formation) prévient ces situations. Une pétition ou une médiatisation sont des réponses hors de tout cadre."
          }
        ],
        "hint1": "Une assistante d'éducation est-elle usagère du service public ou agente publique ? La règle applicable découle de cette qualification.",
        "hint2": "Ce point ne se règle pas devant les élèves : que leur répondre sobrement, et qui est compétent pour en parler à l'assistante ?",
        "answer": "Règle de droit : tout agent public, AED compris, est tenu à la neutralité en service (articles L. 121-1 et L. 121-2 du CGFP). Réaction immédiate : répondre sobrement que la règle vaut pour tous les personnels, sans interpeller l'assistante, et informer la direction. Action à long terme : laisser le chef d'établissement rappeler la neutralité en entretien et, si besoin, saisir l'autorité académique.",
        "solution": "1. Règle de droit : L'obligation de neutralité s'impose à tout agent public, titulaire ou contractuel (articles L. 121-1 et L. 121-2 du Code général de la fonction publique) ; l'avis Marteaux du Conseil d'État (3 mai 2000) précise que tout signe religieux, même discret, est interdit en service à un agent de l'enseignement public. Les AED et AESH y sont soumis, et cette obligation leur est rappelée au recrutement. La loi de 2004 concerne les élèves, non les personnels.\n2. Réaction immédiate : Le professeur ne règle pas le problème lui-même en public, ce qui humilierait l'assistante et ferait des élèves les témoins d'un conflit entre adultes. Il répond sobrement aux élèves et informe le chef d'établissement, qui est compétent pour traiter les manquements des personnels. Le silence laisserait perdurer une situation contraire à la neutralité.\n3. Action à long terme : Le Vademecum de mars 2024 (fiche 20) prévoit un entretien avec le chef d'établissement pour rappeler l'obligation de neutralité ; si le manquement persiste, l'autorité académique est saisie et peut engager une procédure disciplinaire. La formation à la laïcité de tous les personnels (arrêté du 16 juillet 2021 sur le continuum de formation) prévient ces situations. Une pétition ou une médiatisation sont des réponses hors de tout cadre."
      },
      {
        "id": "capes-oral2-cas-12",
        "chapterId": "capes-oral2-cas",
        "tier": 2,
        "title": "Une crèche de Noël pour décorer le hall",
        "statement": "Pour la fête de fin d'année, des élèves de 6e de votre classe proposent d'installer dans le hall du collège une crèche de Noël à côté du sapin qu'ils ont décoré. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "La crèche est autorisée puisqu'elle fait partie des traditions françaises et que l'initiative vient des élèves eux-mêmes",
              "La laïcité interdit toute célébration de Noël dans un établissement public",
              "L'article 28 de la loi de 1905 proscrit les emblèmes religieux dans un bâtiment public ; un sapin reste possible",
              "Chaque professeur décide librement de la décoration des espaces communs de l'établissement pendant la période des fêtes"
            ],
            "correctIndex": 2,
            "hint": "Comparer ce que signifient les deux objets : lequel reste un emblème religieux, et lequel accompagne une fête largement laïcisée ?",
            "explanation": "Les dispositions de l'article 28 de la loi du 9 décembre 1905 s'opposent à l'installation dans un bâtiment public d'un signe ou d'un emblème manifestant la reconnaissance d'un culte ou une préférence religieuse (CE, 9 novembre 2016, n° 395122 et 395223), sauf circonstances particulières. Le Vademecum de mars 2024 (fiche 17) précise que la fête de Noël peut être célébrée sans emblème religieux et que le sapin peut être installé s'il n'a aucun caractère cultuel."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Accepter la crèche, puisque l'idée vient des élèves et non de l'établissement, qui reste ainsi neutre de son côté",
              "Réprimander les élèves pour avoir proposé un symbole religieux, et leur rappeler les règles de laïcité devant la classe",
              "Retirer aussi le sapin et annuler la fête de fin d'année, afin d'éviter toute polémique au sein de l'établissement",
              "Saluer l'idée, expliquer que la crèche est un symbole religieux qui n'a pas sa place dans le hall, garder le sapin"
            ],
            "correctIndex": 3,
            "hint": "L'initiative est bienveillante : on peut la recadrer sans la condamner.",
            "explanation": "La proposition des élèves est de bonne foi : le professeur l'accueille et explique la règle avec des mots simples. La neutralité du bâtiment ne dépend pas de l'auteur de l'initiative. Le sapin et les décorations festives restent possibles, si bien que la fête peut avoir lieu ; réprimander les élèves serait disproportionné."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Faire voter les familles pour ou contre la crèche lors de la prochaine fête",
              "Installer la crèche dans sa propre salle de classe plutôt que dans le hall, où elle ne sera vue que par sa classe",
              "Informer le chef d'établissement et proposer un travail en classe sur l'histoire des symboles et la laïcité",
              "Ne plus jamais organiser de fête dans l'établissement, pour ne plus avoir à trancher ce type de question à l'avenir"
            ],
            "correctIndex": 2,
            "hint": "C'est le chef d'établissement qui veille à ces principes ; l'incident est aussi une occasion d'apprendre.",
            "explanation": "Le Vademecum confie au chef d'établissement le soin de veiller au respect de ces principes lors des célébrations. L'épisode peut nourrir un travail pédagogique : l'histoire du sapin, comment les symboles changent de sens, pourquoi la neutralité protège la liberté de chacun. Un vote ne peut pas déroger à la loi, et une salle de classe est aussi un bâtiment public."
          }
        ],
        "hint1": "Que prévoit la loi de 1905 pour les emblèmes religieux dans un bâtiment public ? Un sapin et une crèche ont-ils la même nature ?",
        "hint2": "L'initiative est de bonne foi : commencer par l'accueillir, puis expliquer simplement ce qui reste possible pour la fête.",
        "answer": "Règle de droit : l'article 28 de la loi de 1905 proscrit les emblèmes religieux dans un bâtiment public ; un sapin reste possible. Réaction immédiate : saluer l'idée, expliquer que la crèche est un symbole religieux qui n'a pas sa place dans le hall, garder le sapin. Action à long terme : informer le chef d'établissement et proposer un travail en classe sur l'histoire des symboles et la laïcité.",
        "solution": "1. Règle de droit : Les dispositions de l'article 28 de la loi du 9 décembre 1905 s'opposent à l'installation dans un bâtiment public d'un signe ou d'un emblème manifestant la reconnaissance d'un culte ou une préférence religieuse (CE, 9 novembre 2016, n° 395122 et 395223), sauf circonstances particulières. Le Vademecum de mars 2024 (fiche 17) précise que la fête de Noël peut être célébrée sans emblème religieux et que le sapin peut être installé s'il n'a aucun caractère cultuel.\n2. Réaction immédiate : La proposition des élèves est de bonne foi : le professeur l'accueille et explique la règle avec des mots simples. La neutralité du bâtiment ne dépend pas de l'auteur de l'initiative. Le sapin et les décorations festives restent possibles, si bien que la fête peut avoir lieu ; réprimander les élèves serait disproportionné.\n3. Action à long terme : Le Vademecum confie au chef d'établissement le soin de veiller au respect de ces principes lors des célébrations. L'épisode peut nourrir un travail pédagogique : l'histoire du sapin, comment les symboles changent de sens, pourquoi la neutralité protège la liberté de chacun. Un vote ne peut pas déroger à la loi, et une salle de classe est aussi un bâtiment public."
      },
      {
        "id": "capes-oral2-cas-26",
        "chapterId": "capes-oral2-cas",
        "tier": 2,
        "title": "Des données climatiques contestées en classe",
        "statement": "En seconde, lors d'une séance de statistiques, vous faites étudier les températures moyennes annuelles relevées par une station météorologique depuis soixante ans. Un élève lance : « Le réchauffement, c'est une opinion politique, vous n'avez pas à nous l'imposer. » Une autre élève propose de faire signer en fin d'heure une pétition pour le climat qu'elle a imprimée. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "La neutralité interdit au professeur de présenter des données sur le climat, sujet de débat public, et l'oblige à choisir une autre série statistique",
              "L'éducation à l'environnement est une mission de l'École (article L. 312-19 du Code de l'éducation) ; la neutralité vise les opinions, non les savoirs",
              "La liberté d'expression des élèves (article L. 511-2) permet de faire circuler une pétition en classe dès lors qu'elle porte sur l'intérêt général",
              "Au nom de l'urgence climatique, le professeur peut inviter ses élèves à rejoindre une association, ce qui ne relève pas de son obligation de neutralité"
            ],
            "correctIndex": 1,
            "hint": "Deux questions distinctes : un constat tiré de mesures est-il une opinion ? Et où la liberté d'expression des élèves s'exerce-t-elle ?",
            "explanation": "L'article L. 312-19 du Code de l'éducation fait de l'éducation à l'environnement et au développement durable une mission de l'École, dès l'école primaire, intégrée aux programmes. L'obligation de neutralité de l'agent public (Code général de la fonction publique, article L. 121-2) lui interdit de manifester ses opinions politiques ou religieuses dans le service ; elle ne lui interdit pas d'enseigner ce que les mesures établissent. La hausse des températures moyennes observée dans une série de données est un constat ; les choix collectifs pour y répondre relèvent du débat citoyen, sur lequel le professeur ne prend pas parti et dans lequel il ne recrute pas ses élèves. L'article L. 511-2 reconnaît aux collégiens et lycéens la liberté d'expression, dans le respect du pluralisme et de la neutralité, sans porter atteinte aux activités d'enseignement : une pétition ne circule pas pendant le cours."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Répondre à l'élève que son avis est irrecevable et lui retirer la parole, pour que la séance ne soit pas détournée par une polémique sur le climat",
              "Laisser circuler la pétition en fin d'heure, puisque la cause est juste et que l'élève a pris seule cette initiative, sans aucune pression de l'adulte",
              "Distinguer constat et opinion : revenir aux données, à leur source et à la méthode, laisser la classe conclure, et refuser la pétition en cours",
              "Faire voter la classe à main levée sur l'existence du réchauffement, pour montrer à l'élève que la majorité de ses camarades ne pense pas comme lui"
            ],
            "correctIndex": 2,
            "hint": "La meilleure réponse à « c'est une opinion » est mathématique : que peut-on montrer avec la série étudiée ?",
            "explanation": "La remarque de l'élève porte sur le statut d'un savoir : c'est une vraie question, qui mérite une réponse et non une rebuffade. La réponse est mathématique : d'où viennent les données, comment elles sont mesurées, ce que montrent les moyennes par décennie ou la comparaison de deux périodes, ce qu'une série locale permet ou non de conclure. Les élèves établissent eux-mêmes la tendance. On distingue ce que disent les mesures de ce qu'il faudrait faire, qui relève du débat. Un fait scientifique ne se met pas aux voix. Le professeur remercie l'élève engagée mais explique que la pétition ne circule pas en classe, et lui indique où son engagement peut s'exprimer."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite ?",
            "options": [
              "Construire avec des collègues de sciences un travail sur la lecture critique de données, et orienter l'élève engagée vers les éco-délégués",
              "Signaler l'élève sceptique au chef d'établissement pour atteinte aux valeurs de la République, afin qu'une procédure disciplinaire soit engagée",
              "Renoncer aux données environnementales dans les séances suivantes, afin de ne plus exposer la classe à des sujets qui suscitent des réactions vives",
              "Organiser vous-même une collecte de signatures dans l'établissement, pour que l'engagement de l'élève ne soit pas découragé par la règle rappelée"
            ],
            "correctIndex": 0,
            "hint": "Le sujet dépasse votre heure de cours : avec qui le travailler, et quelles instances permettent aux élèves de s'engager dans l'établissement ?",
            "explanation": "L'éducation au développement durable se construit à plusieurs disciplines : un travail commun avec les collègues de sciences sur la lecture critique de graphiques, de sources et d'ordres de grandeur répond à l'élève sceptique mieux qu'une leçon de morale. L'élève engagée peut agir par les canaux prévus : éco-délégués, conseil de la vie lycéenne, maison des lycéens, projets de l'établissement. Douter n'est pas une faute : il n'y a rien à sanctionner. Éviter le sujet reviendrait à renoncer à une partie du programme, et organiser soi-même une collecte de signatures serait un manquement à la neutralité."
          }
        ],
        "hint1": "La neutralité porte-t-elle sur les opinions ou sur les savoirs ? Quel article du Code de l'éducation fait de l'environnement une mission de l'École, et lequel encadre l'expression des élèves ?",
        "hint2": "Répondre par les mathématiques (données, source, méthode), sans mépris pour l'élève ni soutien à la pétition en classe.",
        "answer": "Règle de droit : l'éducation à l'environnement est une mission de l'École (article L. 312-19 du Code de l'éducation) ; la neutralité vise les opinions, non les savoirs. Réaction immédiate : distinguer constat et opinion : revenir aux données, à leur source et à la méthode, laisser la classe conclure, et refuser la pétition en cours. Action à long terme : construire avec des collègues de sciences un travail sur la lecture critique de données, et orienter l'élève engagée vers les éco-délégués.",
        "solution": "1. Règle de droit : L'article L. 312-19 du Code de l'éducation fait de l'éducation à l'environnement et au développement durable une mission de l'École, dès l'école primaire, intégrée aux programmes. L'obligation de neutralité de l'agent public (Code général de la fonction publique, article L. 121-2) lui interdit de manifester ses opinions politiques ou religieuses dans le service ; elle ne lui interdit pas d'enseigner ce que les mesures établissent. La hausse des températures moyennes observée dans une série de données est un constat ; les choix collectifs pour y répondre relèvent du débat citoyen, sur lequel le professeur ne prend pas parti et dans lequel il ne recrute pas ses élèves. L'article L. 511-2 reconnaît aux collégiens et lycéens la liberté d'expression, dans le respect du pluralisme et de la neutralité, sans porter atteinte aux activités d'enseignement : une pétition ne circule pas pendant le cours.\n2. Réaction immédiate : La remarque de l'élève porte sur le statut d'un savoir : c'est une vraie question, qui mérite une réponse et non une rebuffade. La réponse est mathématique : d'où viennent les données, comment elles sont mesurées, ce que montrent les moyennes par décennie ou la comparaison de deux périodes, ce qu'une série locale permet ou non de conclure. Les élèves établissent eux-mêmes la tendance. On distingue ce que disent les mesures de ce qu'il faudrait faire, qui relève du débat. Un fait scientifique ne se met pas aux voix. Le professeur remercie l'élève engagée mais explique que la pétition ne circule pas en classe, et lui indique où son engagement peut s'exprimer.\n3. Action à long terme : L'éducation au développement durable se construit à plusieurs disciplines : un travail commun avec les collègues de sciences sur la lecture critique de graphiques, de sources et d'ordres de grandeur répond à l'élève sceptique mieux qu'une leçon de morale. L'élève engagée peut agir par les canaux prévus : éco-délégués, conseil de la vie lycéenne, maison des lycéens, projets de l'établissement. Douter n'est pas une faute : il n'y a rien à sanctionner. Éviter le sujet reviendrait à renoncer à une partie du programme, et organiser soi-même une collecte de signatures serait un manquement à la neutralité."
      },
      // =========================================================================
      // PALIER 3 : FAMILLES ET SORTIES
      // =========================================================================
      {
        "id": "capes-oral2-cas-13",
        "chapterId": "capes-oral2-cas",
        "tier": 3,
        "title": "Une mère voilée propose d'accompagner une sortie",
        "statement": "Vous organisez une sortie au musée avec votre classe de 6e. Une mère d'élève qui porte un foulard se propose comme accompagnatrice ; un collègue vous conseille de refuser à cause de son foulard. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Un parent accompagnateur n'est pas un agent public ; il n'est pas tenu à la neutralité, sauf exigences du service",
              "Les parents accompagnateurs deviennent des agents publics le temps de la sortie et doivent respecter la même neutralité que les enseignants",
              "La loi de 2004 s'applique à toute personne présente lors d'une activité scolaire, et donc aussi aux parents qui accompagnent",
              "Le professeur organisateur choisit librement les accompagnateurs, et peut donc écarter un parent en raison de sa tenue"
            ],
            "correctIndex": 0,
            "hint": "Un parent qui accompagne une sortie reste un usager du service public.",
            "explanation": "Selon l'étude du Conseil d'État du 19 décembre 2013, les parents accompagnateurs ont la qualité d'usagers du service public, et non d'agents : ils ne sont pas soumis à l'exigence de neutralité religieuse des agents publics. Des restrictions ne peuvent être justifiées que par des exigences liées au bon fonctionnement du service ou à l'ordre public, par exemple un comportement prosélyte (voir aussi CAA Lyon, 23 juillet 2019, n° 17LY04351). La loi de 2004 ne concerne que les élèves. Le choix des accompagnateurs revient au chef d'établissement (ou au directeur d'école), et non au professeur seul ni à un collègue (Vademecum de mars 2024, fiche 23)."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Annuler la sortie au musée, afin de ne pas avoir à trancher entre l'avis du collègue et la demande de la mère",
              "Refuser sa candidature sans donner d'explication, pour éviter d'ouvrir un débat avec le collègue ou avec la mère",
              "Accepter la mère comme tout parent : le foulard ne peut pas, à lui seul, justifier un refus",
              "Accepter sa participation à condition qu'elle retire son foulard pendant la sortie"
            ],
            "correctIndex": 2,
            "hint": "Un refus fondé sur le seul foulard serait discriminatoire.",
            "explanation": "En l'absence de comportement prosélyte ou de trouble, rien ne permet d'écarter cette mère ni d'exiger qu'elle retire son foulard : ce serait une discrimination. Le professeur peut l'expliquer à son collègue en s'appuyant sur le cadre juridique. Annuler la sortie priverait les élèves d'une activité pédagogique."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Ne plus solliciter de parents et réserver les sorties aux classes pour lesquelles assez de professeurs sont disponibles",
              "Fixer avec la direction des consignes écrites pour tous les accompagnateurs (sécurité, rôle, pas de prosélytisme)",
              "Faire signer aux mères accompagnatrices un engagement écrit à ne porter aucun signe religieux pendant les sorties",
              "Établir une liste des parents autorisés à accompagner les sorties, en fonction de leur tenue et de leur disponibilité"
            ],
            "correctIndex": 1,
            "hint": "Des règles connues à l'avance et valables pour tous préviennent les conflits.",
            "explanation": "Des consignes communes, connues avant la sortie, encadrent le rôle de chaque accompagnateur et permettent de réagir à un éventuel comportement prosélyte, quel que soit le parent. Toute liste ou tout engagement visant la tenue de certains parents serait discriminatoire ; renoncer aux parents réduirait les sorties possibles pour les élèves."
          }
        ],
        "hint1": "Qualifier la personne : un parent accompagnateur est-il un agent soumis à la neutralité ? Quelles circonstances pourraient justifier une restriction ?",
        "hint2": "Se demander sur quoi porterait un refus : un comportement constaté, ou le seul foulard ? Répondre au collègue à partir de cette distinction.",
        "answer": "Règle de droit : un parent accompagnateur n'est pas un agent public ; il n'est pas tenu à la neutralité, sauf exigences du service. Réaction immédiate : accepter la mère comme tout parent : le foulard ne peut pas, à lui seul, justifier un refus. Action à long terme : fixer avec la direction des consignes écrites pour tous les accompagnateurs (sécurité, rôle, pas de prosélytisme).",
        "solution": "1. Règle de droit : Selon l'étude du Conseil d'État du 19 décembre 2013, les parents accompagnateurs ont la qualité d'usagers du service public, et non d'agents : ils ne sont pas soumis à l'exigence de neutralité religieuse des agents publics. Des restrictions ne peuvent être justifiées que par des exigences liées au bon fonctionnement du service ou à l'ordre public, par exemple un comportement prosélyte (voir aussi CAA Lyon, 23 juillet 2019, n° 17LY04351). La loi de 2004 ne concerne que les élèves. Le choix des accompagnateurs revient au chef d'établissement (ou au directeur d'école), et non au professeur seul ni à un collègue (Vademecum de mars 2024, fiche 23).\n2. Réaction immédiate : En l'absence de comportement prosélyte ou de trouble, rien ne permet d'écarter cette mère ni d'exiger qu'elle retire son foulard : ce serait une discrimination. Le professeur peut l'expliquer à son collègue en s'appuyant sur le cadre juridique. Annuler la sortie priverait les élèves d'une activité pédagogique.\n3. Action à long terme : Des consignes communes, connues avant la sortie, encadrent le rôle de chaque accompagnateur et permettent de réagir à un éventuel comportement prosélyte, quel que soit le parent. Toute liste ou tout engagement visant la tenue de certains parents serait discriminatoire ; renoncer aux parents réduirait les sorties possibles pour les élèves."
      },
      {
        "id": "capes-oral2-cas-14",
        "chapterId": "capes-oral2-cas",
        "tier": 3,
        "title": "Un père refuse de parler à une professeure",
        "statement": "Lors de la rencontre parents-professeurs, le père d'un élève refuse de s'entretenir avec vous, professeure principale, et exige un interlocuteur masculin. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "L'égalité femmes-hommes (Constitution) s'impose aux usagers : un parent ne choisit pas son interlocuteur selon son sexe",
              "Aucun texte ne s'applique aux parents dans ce cas, puisqu'ils ne sont pas des agents du service public de l'éducation",
              "La liberté de conscience du parent oblige l'établissement à lui proposer un interlocuteur du sexe qu'il souhaite rencontrer",
              "Le parent peut refuser l'entretien avec la professeure, mais il doit alors attendre le conseil de classe pour être informé"
            ],
            "correctIndex": 0,
            "hint": "Le préambule de la Constitution de 1946 garantit à la femme des droits égaux à ceux de l'homme dans tous les domaines.",
            "explanation": "Le préambule de la Constitution de 1946 garantit à la femme, dans tous les domaines, des droits égaux à ceux de l'homme ; l'article 1er de la Constitution de 1958 pose l'égalité devant la loi. Le Vademecum de mars 2024 (fiche 8) range parmi les atteintes à la laïcité le refus d'un enseignant en raison de son sexe. Les usagers ne choisissent pas les agents du service public selon leur sexe."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Accepter de lui transmettre les informations uniquement par écrit, pour éviter le conflit tout en informant la famille",
              "Répondre vivement au père et lui reprocher publiquement son attitude devant les autres parents présents dans la salle",
              "Demander à un collègue masculin de recevoir le père à sa place, afin que l'entretien puisse avoir lieu dans l'intérêt de l'élève",
              "Rester calme, maintenir l'entretien avec la professeure et, si le refus persiste, y mettre fin et informer la direction"
            ],
            "correctIndex": 3,
            "hint": "Céder sur la règle, même pour arranger les choses, c'est valider la discrimination.",
            "explanation": "Se faire remplacer par un collègue masculin reviendrait à accepter la discrimination. Le professeur reste courtois, rappelle le fonctionnement normal et, si le refus persiste, met fin à l'échange plutôt que d'entrer en conflit, puis informe le chef d'établissement. Le calme évite que l'incident ne tourne à l'affrontement public."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Demander au conseil de classe de prendre en compte l'attitude du père dans l'appréciation portée sur le bulletin de l'élève",
              "Refuser toute communication avec cette famille jusqu'à la fin de l'année scolaire",
              "Laisser le chef d'établissement recevoir le père et rappeler les règles, sans que l'élève en subisse les conséquences",
              "Changer de professeur principal pour cette classe, afin d'éviter tout nouvel incident avec ce père lors des prochaines rencontres"
            ],
            "correctIndex": 2,
            "hint": "L'élève n'est pas responsable de son parent, et l'établissement répond d'une seule voix.",
            "explanation": "Le chef d'établissement reçoit le parent, rappelle l'égalité entre les femmes et les hommes et le fonctionnement du service public, et l'incident peut être signalé dans l'application Faits établissement. La scolarité de l'élève ne doit pas en pâtir : son appréciation ne dépend que de son travail. Changer de professeur principal ou rompre la communication reviendrait à céder ou à pénaliser l'élève."
          }
        ],
        "hint1": "Un usager peut-il choisir un agent du service public selon son sexe ? Chercher le principe constitutionnel en cause.",
        "hint2": "Ne pas se faire remplacer : comment proposer calmement le fonctionnement normal, et que faire si le refus persiste ?",
        "answer": "Règle de droit : l'égalité femmes-hommes (Constitution) s'impose aux usagers : un parent ne choisit pas son interlocuteur selon son sexe. Réaction immédiate : rester calme, maintenir l'entretien avec la professeure et, si le refus persiste, y mettre fin et informer la direction. Action à long terme : laisser le chef d'établissement recevoir le père et rappeler les règles, sans que l'élève en subisse les conséquences.",
        "solution": "1. Règle de droit : Le préambule de la Constitution de 1946 garantit à la femme, dans tous les domaines, des droits égaux à ceux de l'homme ; l'article 1er de la Constitution de 1958 pose l'égalité devant la loi. Le Vademecum de mars 2024 (fiche 8) range parmi les atteintes à la laïcité le refus d'un enseignant en raison de son sexe. Les usagers ne choisissent pas les agents du service public selon leur sexe.\n2. Réaction immédiate : Se faire remplacer par un collègue masculin reviendrait à accepter la discrimination. Le professeur reste courtois, rappelle le fonctionnement normal et, si le refus persiste, met fin à l'échange plutôt que d'entrer en conflit, puis informe le chef d'établissement. Le calme évite que l'incident ne tourne à l'affrontement public.\n3. Action à long terme : Le chef d'établissement reçoit le parent, rappelle l'égalité entre les femmes et les hommes et le fonctionnement du service public, et l'incident peut être signalé dans l'application Faits établissement. La scolarité de l'élève ne doit pas en pâtir : son appréciation ne dépend que de son travail. Changer de professeur principal ou rompre la communication reviendrait à céder ou à pénaliser l'élève."
      },
      {
        "id": "capes-oral2-cas-15",
        "chapterId": "capes-oral2-cas",
        "tier": 3,
        "title": "Des absences chaque vendredi après-midi",
        "statement": "Un élève de 4e est absent tous les vendredis après-midi depuis la rentrée ; ses parents justifient ces absences par un motif religieux et vous demandent de lui transmettre les cours. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "L'assiduité admet des absences pour les grandes fêtes, pas des absences systématiques (CE, Assemblée, 14 avril 1995)",
              "Les absences sont libres au collège tant que l'élève rattrape les cours manqués et que ses résultats restent satisfaisants",
              "Aucune absence pour motif religieux ne peut jamais être autorisée, même ponctuellement à l'occasion d'une grande fête",
              "La liberté de culte permet aux familles de retirer leur enfant de certains cours chaque semaine"
            ],
            "correctIndex": 0,
            "hint": "Le Conseil d'État a distingué l'absence ponctuelle pour une grande fête de l'absence systématique.",
            "explanation": "L'obligation d'assiduité de l'article L. 511-1 n'empêche pas des autorisations d'absence pour les grandes fêtes religieuses qui ne coïncident pas avec un jour de congé, dont les dates sont rappelées chaque année. En revanche, les demandes d'absence systématique ou prolongée doivent être refusées lorsqu'elles sont incompatibles avec l'organisation de la scolarité (CE, Assemblée, 14 avril 1995)."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Accepter l'arrangement et transmettre les cours chaque semaine",
              "Répondre directement aux parents que leur religion n'a pas sa place à l'école et que l'élève doit venir comme les autres",
              "Ne pas valider ces absences, continuer à les relever et orienter la demande vers le CPE et le chef d'établissement",
              "Ne plus faire l'appel le vendredi après-midi, pour ne pas pénaliser l'élève dont l'absence est justifiée par ses parents"
            ],
            "correctIndex": 2,
            "hint": "Le suivi des absences est un circuit de l'établissement, pas un accord privé.",
            "explanation": "Le professeur relève les absences avec exactitude et ne passe pas d'accord privé avec la famille : la vie scolaire (CPE) et le chef d'établissement traitent les absences. Transmettre chaque semaine les cours installerait l'absence. Une réponse blessante sur la religion des parents serait contraire au respect des convictions et fermerait le dialogue."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Proposer d'inscrire l'élève au Cned pour les seuls cours du vendredi, afin de concilier sa pratique et sa scolarité",
              "Laisser le CPE recevoir les parents pour rappeler l'assiduité ; si le conflit persiste, procédure disciplinaire",
              "Signaler immédiatement la famille au procureur de la République pour absentéisme, sans autre démarche préalable",
              "Déplacer les cours du vendredi après-midi pour toute la classe, afin que l'élève ne manque plus aucun enseignement"
            ],
            "correctIndex": 1,
            "hint": "Qui reçoit la famille, et pour lui rappeler quoi ? Penser à un dialogue d'abord, puis à ce qui suit s'il n'aboutit pas.",
            "explanation": "Le Vademecum prévoit que le CPE ou le chef d'établissement reçoit les parents pour rappeler l'obligation d'assiduité et chercher une conciliation : les pratiques religieuses s'exercent dans un temps distinct de celui de l'école. Si le conflit n'est pas résolu, le chef d'établissement prend acte d'un manquement à l'obligation d'assiduité et engage une procédure disciplinaire. Adapter l'emploi du temps de toute la classe reviendrait à céder."
          }
        ],
        "hint1": "L'obligation d'assiduité admet des autorisations d'absence : pour quelles occasions ? Une absence hebdomadaire entre-t-elle dans ce cadre ?",
        "hint2": "Pas d'arrangement privé avec la famille : que faire des absences relevées, et vers qui orienter la demande ?",
        "answer": "Règle de droit : l'assiduité admet des absences pour les grandes fêtes, pas des absences systématiques (CE, Assemblée, 14 avril 1995). Réaction immédiate : ne pas valider ces absences, continuer à les relever et orienter la demande vers le CPE et le chef d'établissement. Action à long terme : laisser le CPE recevoir les parents pour rappeler l'assiduité ; si le conflit persiste, procédure disciplinaire.",
        "solution": "1. Règle de droit : L'obligation d'assiduité de l'article L. 511-1 n'empêche pas des autorisations d'absence pour les grandes fêtes religieuses qui ne coïncident pas avec un jour de congé, dont les dates sont rappelées chaque année. En revanche, les demandes d'absence systématique ou prolongée doivent être refusées lorsqu'elles sont incompatibles avec l'organisation de la scolarité (CE, Assemblée, 14 avril 1995).\n2. Réaction immédiate : Le professeur relève les absences avec exactitude et ne passe pas d'accord privé avec la famille : la vie scolaire (CPE) et le chef d'établissement traitent les absences. Transmettre chaque semaine les cours installerait l'absence. Une réponse blessante sur la religion des parents serait contraire au respect des convictions et fermerait le dialogue.\n3. Action à long terme : Le Vademecum prévoit que le CPE ou le chef d'établissement reçoit les parents pour rappeler l'obligation d'assiduité et chercher une conciliation : les pratiques religieuses s'exercent dans un temps distinct de celui de l'école. Si le conflit n'est pas résolu, le chef d'établissement prend acte d'un manquement à l'obligation d'assiduité et engage une procédure disciplinaire. Adapter l'emploi du temps de toute la classe reviendrait à céder."
      },
      {
        "id": "capes-oral2-cas-16",
        "chapterId": "capes-oral2-cas",
        "tier": 3,
        "title": "Une réaction allergique pendant une sortie",
        "statement": "Lors d'une sortie scolaire en forêt, une élève qui bénéficie d'un projet d'accueil individualisé (PAI) pour une allergie grave présente des signes de réaction après le pique-nique. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le PAI ne s'applique que dans l'enceinte de l'établissement ; pendant les sorties, la responsabilité médicale revient aux parents",
              "Le PAI (circulaire du 10 février 2021) fixe le protocole d'urgence de l'élève et l'accompagne dans toutes les sorties",
              "Le PAI est un document médical confidentiel que l'enseignant n'est pas autorisé à consulter, même avant une sortie",
              "Les enseignants n'ont pas le droit d'appliquer un protocole d'urgence : seuls un médecin ou un infirmier peuvent intervenir"
            ],
            "correctIndex": 1,
            "hint": "Le PAI suit l'élève sur tous les temps scolaires.",
            "explanation": "La circulaire du 10 février 2021 encadre le PAI des élèves atteints de maladies chroniques, d'allergies ou d'intolérances alimentaires. Il précise les aménagements et le protocole d'urgence, avec la trousse de l'élève, et s'applique sur tous les temps et lieux de l'activité scolaire, y compris les sorties. Les personnels qui encadrent l'élève doivent en connaître les consignes."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Attendre quelques minutes pour voir si les symptômes passent d'eux-mêmes",
              "Appliquer le protocole du PAI, appeler le 15, confier le groupe aux autres adultes et prévenir l'établissement",
              "Appeler d'abord les parents pour leur demander s'il faut vraiment utiliser la trousse d'urgence prévue dans le PAI",
              "Raccompagner l'élève seule jusqu'au car pour qu'elle s'y repose au calme, pendant que la visite continue avec le groupe"
            ],
            "correctIndex": 1,
            "hint": "Face à une réaction allergique grave, chaque minute compte.",
            "explanation": "Le protocole d'urgence du PAI est conçu pour être appliqué sans attendre ; le SAMU (15) est appelé. L'encadrement de la sortie permet de confier le groupe aux autres adultes pendant que l'élève est prise en charge, puis la direction et la famille sont prévenues. Attendre ou demander l'avis des parents fait perdre un temps décisif ; une élève malade ne reste jamais seule."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Considérer l'incident comme terminé puisque l'élève va bien, et ne pas inquiéter inutilement la famille ni l'équipe",
              "Interdire tous les pique-niques lors des sorties de l'établissement",
              "Rédiger un compte rendu et participer avec l'infirmière ou le médecin scolaire à la révision du PAI",
              "Ne plus emmener l'élève en sortie scolaire, afin de ne pas lui faire courir à nouveau ce risque et de protéger l'équipe"
            ],
            "correctIndex": 2,
            "hint": "L'incident montre une faille à corriger, pas une raison d'exclure l'élève.",
            "explanation": "Un compte rendu permet d'analyser ce qui s'est passé et de faire évoluer le PAI et l'organisation des sorties (contrôle des repas, trousse toujours présente, accompagnateurs informés). L'école inclusive suppose que l'élève continue de participer aux sorties avec des mesures adaptées ; l'exclure serait discriminatoire."
          }
        ],
        "hint1": "Quel document fixe la conduite à tenir pour cette élève, et s'applique-t-il hors de l'établissement ?",
        "hint2": "Le temps compte : quel protocole suivre, quel numéro appeler, et à qui confier le reste du groupe ?",
        "answer": "Règle de droit : le PAI (circulaire du 10 février 2021) fixe le protocole d'urgence de l'élève et l'accompagne dans toutes les sorties. Réaction immédiate : appliquer le protocole du PAI, appeler le 15, confier le groupe aux autres adultes et prévenir l'établissement. Action à long terme : rédiger un compte rendu et participer avec l'infirmière ou le médecin scolaire à la révision du PAI.",
        "solution": "1. Règle de droit : La circulaire du 10 février 2021 encadre le PAI des élèves atteints de maladies chroniques, d'allergies ou d'intolérances alimentaires. Il précise les aménagements et le protocole d'urgence, avec la trousse de l'élève, et s'applique sur tous les temps et lieux de l'activité scolaire, y compris les sorties. Les personnels qui encadrent l'élève doivent en connaître les consignes.\n2. Réaction immédiate : Le protocole d'urgence du PAI est conçu pour être appliqué sans attendre ; le SAMU (15) est appelé. L'encadrement de la sortie permet de confier le groupe aux autres adultes pendant que l'élève est prise en charge, puis la direction et la famille sont prévenues. Attendre ou demander l'avis des parents fait perdre un temps décisif ; une élève malade ne reste jamais seule.\n3. Action à long terme : Un compte rendu permet d'analyser ce qui s'est passé et de faire évoluer le PAI et l'organisation des sorties (contrôle des repas, trousse toujours présente, accompagnateurs informés). L'école inclusive suppose que l'élève continue de participer aux sorties avec des mesures adaptées ; l'exclure serait discriminatoire."
      },
      {
        "id": "capes-oral2-cas-17",
        "chapterId": "capes-oral2-cas",
        "tier": 3,
        "title": "Des parents séparés et les résultats scolaires",
        "statement": "La mère d'une élève de 2de, séparée du père, vous demande de ne plus transmettre au père ni les résultats ni les informations sur sa fille. Le père, lui, vous écrit pour obtenir le bulletin. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Les informations scolaires d'un lycéen ne peuvent être transmises à un parent qu'avec l'accord écrit de l'élève lui-même",
              "Sauf décision contraire du juge, les parents séparés exercent tous deux l'autorité parentale (Code civil, art. 372 et 373-2)",
              "Seul le parent chez qui l'enfant réside habituellement a droit aux informations sur sa scolarité et à ses bulletins",
              "L'établissement doit suivre la demande du premier parent qui s'adresse à lui, tant que l'autre parent ne la conteste pas"
            ],
            "correctIndex": 1,
            "hint": "Ce n'est pas la résidence de l'enfant qui fixe les droits des parents.",
            "explanation": "Selon l'article 372 du Code civil, les père et mère exercent en commun l'autorité parentale, et l'article 373-2 précise que la séparation des parents est sans incidence sur les règles de dévolution de son exercice. Sauf décision de justice qui la retire ou la confie à un seul parent, chacun a droit aux informations sur la scolarité de son enfant."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Accepter la demande de la mère, puisqu'elle a la garde de l'enfant et connaît mieux que l'établissement la situation familiale",
              "Rester neutre : les deux parents sont informés sauf décision de justice, dont on demande une copie si elle existe",
              "Envoyer au père, de sa propre initiative, l'ensemble des échanges avec la mère, afin d'être parfaitement transparent",
              "Demander à l'élève lequel de ses parents doit recevoir les informations, puisqu'elle est la première concernée"
            ],
            "correctIndex": 1,
            "hint": "Le professeur n'arbitre pas le conflit familial : il applique le droit commun.",
            "explanation": "Le professeur reste neutre dans le conflit des parents et rappelle simplement la règle ; seule une décision de justice peut la modifier, d'où l'invitation à la produire. Le circuit officiel de l'établissement (secrétariat, direction) prend le relais. Mettre l'élève au milieu du conflit est à proscrire, comme transmettre à un parent les échanges avec l'autre."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Laisser l'élève transmettre elle-même les informations scolaires à son père, à la fréquence qui lui convient",
              "Ne plus communiquer avec aucun des deux parents, pour éviter d'être pris à partie dans un conflit qui ne concerne pas l'école",
              "Vérifier que les coordonnées des deux parents sont à jour pour leur adresser à chacun les informations",
              "Saisir le juge aux affaires familiales pour qu'il tranche le conflit entre les parents sur la transmission des résultats"
            ],
            "correctIndex": 2,
            "hint": "La solution durable est administrative : les deux parents dans le circuit d'information.",
            "explanation": "Inscrire correctement les deux responsables légaux permet un double envoi des bulletins et des informations, ce qui met fin aux demandes au cas par cas. Des rencontres séparées peuvent être proposées si la situation l'exige. Couper la communication priverait l'élève du lien entre école et famille ; saisir le juge ne relève pas de l'établissement."
          }
        ],
        "hint1": "Que devient l'autorité parentale après une séparation, et quel acte pourrait seul modifier les droits d'information d'un parent ?",
        "hint2": "Ne pas prendre parti entre les parents : quelle pièce demander à la mère, et quel circuit de l'établissement fait le relais ?",
        "answer": "Règle de droit : sauf décision contraire du juge, les parents séparés exercent tous deux l'autorité parentale (Code civil, art. 372 et 373-2). Réaction immédiate : rester neutre : les deux parents sont informés sauf décision de justice, dont on demande une copie si elle existe. Action à long terme : vérifier que les coordonnées des deux parents sont à jour pour leur adresser à chacun les informations.",
        "solution": "1. Règle de droit : Selon l'article 372 du Code civil, les père et mère exercent en commun l'autorité parentale, et l'article 373-2 précise que la séparation des parents est sans incidence sur les règles de dévolution de son exercice. Sauf décision de justice qui la retire ou la confie à un seul parent, chacun a droit aux informations sur la scolarité de son enfant.\n2. Réaction immédiate : Le professeur reste neutre dans le conflit des parents et rappelle simplement la règle ; seule une décision de justice peut la modifier, d'où l'invitation à la produire. Le circuit officiel de l'établissement (secrétariat, direction) prend le relais. Mettre l'élève au milieu du conflit est à proscrire, comme transmettre à un parent les échanges avec l'autre.\n3. Action à long terme : Inscrire correctement les deux responsables légaux permet un double envoi des bulletins et des informations, ce qui met fin aux demandes au cas par cas. Des rencontres séparées peuvent être proposées si la situation l'exige. Couper la communication priverait l'élève du lien entre école et famille ; saisir le juge ne relève pas de l'établissement."
      },
      {
        "id": "capes-oral2-cas-18",
        "chapterId": "capes-oral2-cas",
        "tier": 3,
        "title": "Les menaces d'un parent après une note",
        "statement": "Après un devoir, le père d'un élève vous appelle, vous menace et vous injurie, puis publie des messages vous mettant en cause sur un réseau social. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le professeur doit se défendre seul : la protection de son administration ne couvre que les accidents de service",
              "Un parent d'élève ne peut pas être poursuivi pour des propos publiés sur un réseau social, qui relèvent de la liberté d'expression",
              "La protection fonctionnelle n'est accordée qu'après une condamnation pénale définitive de l'auteur des menaces",
              "L'administration doit protéger l'agent menacé ou injurié en raison de ses fonctions (CGFP, articles L. 134-1 et L. 134-5)"
            ],
            "correctIndex": 3,
            "hint": "Le statut de la fonction publique prévoit une protection de l'agent par son employeur.",
            "explanation": "La protection fonctionnelle (articles L. 134-1 et L. 134-5 du Code général de la fonction publique) oblige l'administration à protéger l'agent contre les atteintes subies en raison de ses fonctions : menaces, violences, injures, diffamations, outrages. Elle se demande par écrit (à l'Éducation nationale, via l'application Colibris) et n'attend pas une condamnation. Si l'agent court un risque manifeste d'atteinte grave à son intégrité physique, l'administration prend sans délai, à titre conservatoire, les mesures d'urgence (article L. 134-6). Les propos publiés en ligne peuvent relever de la loi du 29 juillet 1881."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Répondre publiquement au père sur le même réseau social, pour rétablir la vérité auprès des autres parents",
              "Revoir à la hausse la note de l'élève, afin d'apaiser le père et d'éviter que la situation ne dégénère davantage",
              "Mettre fin calmement à l'appel, garder des traces (notes, captures) et informer aussitôt le chef d'établissement",
              "Rappeler le père le soir même depuis son téléphone personnel pour s'expliquer en tête-à-tête avec lui"
            ],
            "correctIndex": 2,
            "hint": "Ne pas alimenter l'échange, garder des preuves, prévenir la hiérarchie.",
            "explanation": "Le professeur ne poursuit pas un échange menaçant et ne répond pas publiquement, ce qui alimenterait la polémique. Il garde des preuves datées, utiles pour la protection fonctionnelle et une éventuelle plainte, et alerte aussitôt le chef d'établissement. Modifier une note sous la pression porterait atteinte à l'équité de l'évaluation."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Demander à changer de classe pour ne plus avoir l'élève en cours, et éviter ainsi tout nouveau contact avec ce père",
              "Mettre l'élève à l'écart en classe tant que son père ne s'est pas excusé",
              "Demander la protection fonctionnelle (Colibris), envisager une plainte et évaluer l'élève comme avant",
              "Attendre que la situation se calme d'elle-même, sans rien demander à l'administration ni porter plainte"
            ],
            "correctIndex": 2,
            "hint": "La protection se demande ; l'élève, lui, n'a pas à subir le conflit.",
            "explanation": "La demande écrite de protection fonctionnelle déclenche l'accompagnement de l'administration (soutien, prise en charge des frais d'avocat le cas échéant, mesures envers l'auteur). Le chef d'établissement reçoit le parent et peut signaler les faits. L'élève n'est pas responsable du comportement de son père et doit continuer à être évalué et traité comme les autres."
          }
        ],
        "hint1": "Que doit l'administration à un agent menacé ou injurié en raison de ses fonctions, et sur quel fondement ?",
        "hint2": "Ne pas répondre sur le même terrain : comment clore l'échange, que conserver, et qui prévenir aussitôt ?",
        "answer": "Règle de droit : l'administration doit protéger l'agent menacé ou injurié en raison de ses fonctions (CGFP, articles L. 134-1 et L. 134-5). Réaction immédiate : mettre fin calmement à l'appel, garder des traces (notes, captures) et informer aussitôt le chef d'établissement. Action à long terme : demander la protection fonctionnelle (Colibris), envisager une plainte et évaluer l'élève comme avant.",
        "solution": "1. Règle de droit : La protection fonctionnelle (articles L. 134-1 et L. 134-5 du Code général de la fonction publique) oblige l'administration à protéger l'agent contre les atteintes subies en raison de ses fonctions : menaces, violences, injures, diffamations, outrages. Elle se demande par écrit (à l'Éducation nationale, via l'application Colibris) et n'attend pas une condamnation. Si l'agent court un risque manifeste d'atteinte grave à son intégrité physique, l'administration prend sans délai, à titre conservatoire, les mesures d'urgence (article L. 134-6). Les propos publiés en ligne peuvent relever de la loi du 29 juillet 1881.\n2. Réaction immédiate : Le professeur ne poursuit pas un échange menaçant et ne répond pas publiquement, ce qui alimenterait la polémique. Il garde des preuves datées, utiles pour la protection fonctionnelle et une éventuelle plainte, et alerte aussitôt le chef d'établissement. Modifier une note sous la pression porterait atteinte à l'équité de l'évaluation.\n3. Action à long terme : La demande écrite de protection fonctionnelle déclenche l'accompagnement de l'administration (soutien, prise en charge des frais d'avocat le cas échéant, mesures envers l'auteur). Le chef d'établissement reçoit le parent et peut signaler les faits. L'élève n'est pas responsable du comportement de son père et doit continuer à être évalué et traité comme les autres."
      },
      // =========================================================================
      // PALIER 4 : PROTECTION DE L'ÉLÈVE
      // =========================================================================
      {
        "id": "capes-oral2-cas-19",
        "chapterId": "capes-oral2-cas",
        "tier": 4,
        "title": "Une confidence sur des violences à la maison",
        "statement": "Une élève de 6e vous confie, après le cours, que son beau-père « la frappe quand il est énervé » ; elle a peur que sa mère l'apprenne. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le professeur doit d'abord réunir des preuves des violences avant de transmettre quoi que ce soit à qui que ce soit",
              "Un élève révèle des violences : elles sont signalées sans délai au procureur de la République (article 40, CASF L. 226-4)",
              "La confidence relève du secret entre l'élève et son professeur",
              "Seule l'assistante sociale peut décider s'il faut informer quelqu'un, le professeur n'ayant aucune obligation personnelle"
            ],
            "correctIndex": 1,
            "hint": "Le professeur n'a pas à prouver : il transmet ce qu'il sait.",
            "explanation": "L'élève décrit des violences commises par un adulte de son foyer. Un agent public qui apprend un tel fait en avise le procureur de la République (article 40 du Code de procédure pénale). Une copie du signalement est adressée au président du conseil départemental (Code de l'action sociale et des familles, article L. 226-4). L'information préoccupante concerne une autre situation : une inquiétude pour un mineur, sans violences révélées ni danger immédiat. Dans les deux cas, l'enseignant n'a ni à enquêter ni à établir la preuve."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Appeler la mère dès la fin du cours pour lui demander des explications sur le comportement de son compagnon",
              "Poser de nombreuses questions précises sur les faits, les dates et les lieux, pour vérifier que l'élève dit bien la vérité",
              "Écouter sans insister, ne pas promettre le secret, noter ses mots exacts et alerter sans délai la direction",
              "Lui promettre de ne rien dire à personne si elle accepte d'aller en parler elle-même à l'infirmière scolaire"
            ],
            "correctIndex": 2,
            "hint": "Recueillir sans enquêter, ne pas promettre le secret, ne pas contacter la famille.",
            "explanation": "Le rôle du professeur est d'accueillir la parole et de la transmettre fidèlement : noter les mots de l'élève, sans questions orientées qui pourraient fragiliser une future enquête. Il n'appelle pas la famille, ce qui pourrait exposer l'élève. Il ne promet pas le secret et alerte aussitôt le chef d'établissement, l'infirmière et l'assistante sociale."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Suivre soi-même l'évolution de la situation familiale en interrogeant régulièrement l'élève après les cours",
              "Rencontrer le beau-père pour l'avertir calmement que l'école a été informée et que la situation est surveillée",
              "Transmettre un écrit factuel à la direction pour le signalement, puis rester attentif à l'élève",
              "Attendre d'observer de nouveaux signes, comme des marques ou des absences, avant de transmettre quoi que ce soit"
            ],
            "correctIndex": 2,
            "hint": "L'écrit part sans attendre ; le professeur reste ensuite un adulte attentif.",
            "explanation": "Le signalement part le jour même, avec l'appui du chef d'établissement et de l'assistante sociale. La justice et les services de protection de l'enfance prennent ensuite le relais. Le professeur reste vigilant et disponible sans réinterroger l'élève. Prévenir l'auteur présumé ou attendre de nouveaux signes mettrait l'élève en danger."
          }
        ],
        "hint1": "Qui un agent public doit-il aviser quand un élève lui révèle des violences ? Doit-il d'abord établir la preuve ?",
        "hint2": "Écouter sans interroger : que ne pas promettre, que noter fidèlement, et qui alerter sans attendre ?",
        "answer": "Règle de droit : un élève révèle des violences : elles sont signalées sans délai au procureur de la République (article 40, CASF L. 226-4). Réaction immédiate : écouter sans insister, ne pas promettre le secret, noter ses mots exacts et alerter sans délai la direction. Action à long terme : transmettre un écrit factuel à la direction pour le signalement, puis rester attentif à l'élève.",
        "solution": "1. Règle de droit : L'élève décrit des violences commises par un adulte de son foyer. Un agent public qui apprend un tel fait en avise le procureur de la République (article 40 du Code de procédure pénale). Une copie du signalement est adressée au président du conseil départemental (Code de l'action sociale et des familles, article L. 226-4). L'information préoccupante concerne une autre situation : une inquiétude pour un mineur, sans violences révélées ni danger immédiat. Dans les deux cas, l'enseignant n'a ni à enquêter ni à établir la preuve.\n2. Réaction immédiate : Le rôle du professeur est d'accueillir la parole et de la transmettre fidèlement : noter les mots de l'élève, sans questions orientées qui pourraient fragiliser une future enquête. Il n'appelle pas la famille, ce qui pourrait exposer l'élève. Il ne promet pas le secret et alerte aussitôt le chef d'établissement, l'infirmière et l'assistante sociale.\n3. Action à long terme : Le signalement part le jour même, avec l'appui du chef d'établissement et de l'assistante sociale. La justice et les services de protection de l'enfance prennent ensuite le relais. Le professeur reste vigilant et disponible sans réinterroger l'élève. Prévenir l'auteur présumé ou attendre de nouveaux signes mettrait l'élève en danger."
      },
      {
        "id": "capes-oral2-cas-20",
        "chapterId": "capes-oral2-cas",
        "tier": 4,
        "title": "Une élève qui a peur de rentrer chez elle",
        "statement": "Un vendredi en fin de journée, une élève de 4e vous montre des marques de coups sur ses bras et vous dit qu'elle ne veut pas rentrer chez elle ce soir car elle a peur. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le professeur doit d'abord prévenir les parents, qui exercent l'autorité parentale et doivent être informés en premier",
              "L'école n'a plus aucune obligation après la fin des cours : la situation relève alors de la seule responsabilité de la famille",
              "En danger grave et immédiat, on saisit directement le procureur ; l'article 40 du CPP oblige à signaler crimes et délits",
              "Une information préoccupante envoyée par courrier à la cellule départementale suffit dans tous les cas, même en urgence"
            ],
            "correctIndex": 2,
            "hint": "Danger grave et immédiat : la voie n'est pas la même qu'en cas de simple inquiétude.",
            "explanation": "Lorsque le danger est grave et immédiat, la saisine directe du procureur de la République permet une mesure de protection rapide ; une copie est adressée au président du conseil départemental. L'article 40 du Code de procédure pénale impose à tout fonctionnaire qui acquiert la connaissance d'un crime ou d'un délit d'en aviser sans délai le procureur. Prévenir les parents peut exposer l'enfant si les violences ont lieu à la maison."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Photographier soi-même les marques avec son téléphone personnel et envoyer les photos aux parents pour explication",
              "Laisser l'élève rentrer chez elle comme d'habitude, et faire un point avec elle et l'infirmière dès lundi matin",
              "Proposer à l'élève de l'héberger chez soi pour le week-end, le temps que la situation familiale s'apaise",
              "Garder l'élève avec soi, l'accompagner à l'infirmerie et alerter aussitôt la direction, qui saisit le procureur"
            ],
            "correctIndex": 3,
            "hint": "L'élève est encore sous la responsabilité de l'établissement : la protection se décide maintenant.",
            "explanation": "Le professeur reste avec l'élève et l'accompagne vers l'infirmière et le chef d'établissement, qui saisit le procureur sans attendre ; en cas d'urgence absolue, la police ou la gendarmerie peut être appelée. Héberger l'élève chez soi sort de tout cadre. Les constats sont faits par les professionnels compétents, jamais par des photos personnelles envoyées à la famille."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Remettre un écrit factuel à la direction sur ce qui a été vu et entendu, puis contribuer au suivi",
              "Considérer que tout est réglé une fois le signalement envoyé, la suite relevant uniquement de la justice",
              "Partager la situation en salle des professeurs, afin que tous les collègues soient informés des détails et vigilants",
              "Mener sa propre enquête auprès des camarades de l'élève"
            ],
            "correctIndex": 0,
            "hint": "Un écrit précis, la discrétion, puis le suivi.",
            "explanation": "Le compte rendu écrit, daté et factuel (paroles rapportées entre guillemets, constats) sert aux autorités. La discrétion protège l'élève : seuls les personnels qui en ont besoin sont informés. Le professeur n'enquête pas. Après le signalement, l'élève reste suivie par l'équipe, en lien avec les services saisis."
          }
        ],
        "hint1": "Le danger paraît-il grave et immédiat ? Chercher quelle autorité peut alors être saisie directement, et ce que le Code de procédure pénale impose aux fonctionnaires.",
        "hint2": "Elle ne doit pas repartir seule : avec qui rester, vers qui aller tout de suite, et pourquoi ne pas appeler soi-même la famille ?",
        "answer": "Règle de droit : en danger grave et immédiat, on saisit directement le procureur ; l'article 40 du CPP oblige à signaler crimes et délits. Réaction immédiate : garder l'élève avec soi, l'accompagner à l'infirmerie et alerter aussitôt la direction, qui saisit le procureur. Action à long terme : remettre un écrit factuel à la direction sur ce qui a été vu et entendu, puis contribuer au suivi.",
        "solution": "1. Règle de droit : Lorsque le danger est grave et immédiat, la saisine directe du procureur de la République permet une mesure de protection rapide ; une copie est adressée au président du conseil départemental. L'article 40 du Code de procédure pénale impose à tout fonctionnaire qui acquiert la connaissance d'un crime ou d'un délit d'en aviser sans délai le procureur. Prévenir les parents peut exposer l'enfant si les violences ont lieu à la maison.\n2. Réaction immédiate : Le professeur reste avec l'élève et l'accompagne vers l'infirmière et le chef d'établissement, qui saisit le procureur sans attendre ; en cas d'urgence absolue, la police ou la gendarmerie peut être appelée. Héberger l'élève chez soi sort de tout cadre. Les constats sont faits par les professionnels compétents, jamais par des photos personnelles envoyées à la famille.\n3. Action à long terme : Le compte rendu écrit, daté et factuel (paroles rapportées entre guillemets, constats) sert aux autorités. La discrétion protège l'élève : seuls les personnels qui en ont besoin sont informés. Le professeur n'enquête pas. Après le signalement, l'élève reste suivie par l'équipe, en lien avec les services saisis."
      },
      {
        "id": "capes-oral2-cas-21",
        "chapterId": "capes-oral2-cas",
        "tier": 4,
        "title": "Des photos humiliantes diffusées en ligne",
        "statement": "Des élèves de 3e vous signalent qu'une photo truquée et humiliante d'une camarade circule sur un réseau social, accompagnée de commentaires moqueurs de plusieurs élèves du collège. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Ce qui se passe sur les réseaux sociaux en dehors des heures de cours ne concerne pas l'établissement, mais les seules familles",
              "La diffusion d'une image n'est répréhensible que si la photo a été prise à l'intérieur de l'établissement scolaire",
              "Seuls les parents de la victime peuvent agir, en déposant plainte ; l'établissement doit attendre l'issue de la procédure",
              "Le harcèlement, même en ligne, est un délit (loi du 2 mars 2022) ; pHARe s'applique et le 3018 aide au retrait"
            ],
            "correctIndex": 3,
            "hint": "La loi de 2022 vise aussi les faits commis en ligne entre élèves.",
            "explanation": "La loi du 2 mars 2022 réprime le harcèlement scolaire, y compris lorsqu'il se poursuit en ligne, et le cyberharcèlement entre élèves d'un même établissement relève du protocole pHARe. Le 3018, numéro national contre les violences numériques opéré par l'association e-Enfance, accompagne les victimes et peut obtenir des plateformes le retrait rapide des contenus."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Remercier les élèves, ne pas demander l'image ni la transférer, informer sans délai le CPE et la direction",
              "Conseiller aux élèves d'ignorer la publication, qui finira par disparaître d'elle-même si personne ne la commente",
              "Demander aux élèves de vous transférer la photo sur votre téléphone",
              "Montrer la photo à la classe pour lui faire prendre conscience de la gravité des faits et de leurs conséquences"
            ],
            "correctIndex": 0,
            "hint": "Ne pas participer à la diffusion, même avec de bonnes intentions.",
            "explanation": "Chaque partage prolonge l'atteinte : le professeur ne reçoit pas l'image et ne la montre pas. Il valorise le signalement des témoins et alerte immédiatement le CPE et le chef d'établissement, qui prennent en charge la victime, sa famille, et les mesures envers les auteurs. Ignorer le problème laisse la victime seule."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Interdire aux élèves de la classe l'usage de tout réseau social, y compris chez eux, jusqu'à la fin de l'année",
              "Organiser une confrontation entre la victime et les auteurs devant la classe, pour obtenir des excuses publiques",
              "Laisser la famille de la victime régler seule la question avec la plateforme, l'établissement n'ayant pas de rôle à jouer",
              "Suivre le protocole pHARe (protection de la victime, mesures envers les auteurs, 3018) et prévenir les dérives"
            ],
            "correctIndex": 3,
            "hint": "Protection, réponse envers les auteurs, prévention : trois volets.",
            "explanation": "Le protocole prévoit la protection de la victime, des mesures envers les auteurs (éducatives et, si nécessaire, disciplinaires), l'information des familles et l'orientation vers le 3018 pour le retrait des contenus. La prévention, par l'éducation aux usages numériques, réduit les récidives. Une interdiction hors temps scolaire est hors de portée de l'établissement ; une confrontation publique expose davantage la victime."
          }
        ],
        "hint1": "Le fait de se dérouler en ligne fait-il sortir ces faits du harcèlement scolaire ? Chercher aussi quel numéro national aide à faire retirer les contenus.",
        "hint2": "Chaque partage prolonge l'atteinte : que répondre si l'on vous propose de voir l'image, et qui alerter ?",
        "answer": "Règle de droit : le harcèlement, même en ligne, est un délit (loi du 2 mars 2022) ; pHARe s'applique et le 3018 aide au retrait. Réaction immédiate : remercier les élèves, ne pas demander l'image ni la transférer, informer sans délai le CPE et la direction. Action à long terme : suivre le protocole pHARe (protection de la victime, mesures envers les auteurs, 3018) et prévenir les dérives.",
        "solution": "1. Règle de droit : La loi du 2 mars 2022 réprime le harcèlement scolaire, y compris lorsqu'il se poursuit en ligne, et le cyberharcèlement entre élèves d'un même établissement relève du protocole pHARe. Le 3018, numéro national contre les violences numériques opéré par l'association e-Enfance, accompagne les victimes et peut obtenir des plateformes le retrait rapide des contenus.\n2. Réaction immédiate : Chaque partage prolonge l'atteinte : le professeur ne reçoit pas l'image et ne la montre pas. Il valorise le signalement des témoins et alerte immédiatement le CPE et le chef d'établissement, qui prennent en charge la victime, sa famille, et les mesures envers les auteurs. Ignorer le problème laisse la victime seule.\n3. Action à long terme : Le protocole prévoit la protection de la victime, des mesures envers les auteurs (éducatives et, si nécessaire, disciplinaires), l'information des familles et l'orientation vers le 3018 pour le retrait des contenus. La prévention, par l'éducation aux usages numériques, réduit les récidives. Une interdiction hors temps scolaire est hors de portée de l'établissement ; une confrontation publique expose davantage la victime."
      },
      {
        "id": "capes-oral2-cas-22",
        "chapterId": "capes-oral2-cas",
        "tier": 4,
        "title": "Un malaise pendant une période de jeûne",
        "statement": "En plein cours, un élève de 6e fait un malaise. Ses camarades expliquent qu'il jeûne depuis plusieurs jours et qu'il ne boit pas de la journée. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Le professeur peut obliger l'élève à manger et à boire en classe, puisque la protection de sa santé prime sur sa pratique",
              "Le jeûne étant une pratique religieuse, il est interdit dans l'établissement en application de la loi du 15 mars 2004",
              "La pratique religieuse relève de la liberté des familles : l'école n'a pas à intervenir, même lorsque la santé de l'élève est en jeu",
              "L'école ne juge pas la pratique religieuse ; si la santé de l'élève est en danger (article 375 du Code civil), elle alerte"
            ],
            "correctIndex": 3,
            "hint": "Deux exigences à articuler : la santé de l'élève et la neutralité de l'école. Sur quoi les adultes peuvent-ils légitimement intervenir ?",
            "explanation": "Le Vademecum de mars 2024 (fiche 13) prévoit que l'école n'intervient pas sur le contenu des pratiques religieuses mais sur leurs conséquences pour la santé de l'enfant. Si le dialogue avec la famille n'aboutit pas et que le mineur est en danger ou risque de l'être au sens de l'article 375 du Code civil, tout membre du personnel informe par écrit le président du conseil départemental (information préoccupante, article L. 226-2-1 du CASF). La loi de 2004 ne vise que les signes et tenues."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Le renvoyer seul chez lui pour qu'il puisse se reposer et reprendre des forces avant de revenir en cours",
              "Lui demander de rester à sa place jusqu'à la fin du cours, pour ne pas perturber davantage le travail de la classe",
              "Mettre l'élève en sécurité, le faire conduire à l'infirmerie ou appeler les secours, sans commenter sa pratique",
              "Lui expliquer devant la classe que sa religion ne l'oblige pas à jeûner à son âge, afin de le rassurer"
            ],
            "correctIndex": 2,
            "hint": "L'urgence est sanitaire, pas religieuse.",
            "explanation": "La santé de l'élève passe en premier : il est pris en charge par l'infirmière ou, selon son état, par les secours, et ne reste pas seul. Le professeur ne commente pas la pratique religieuse : ce n'est pas le rôle d'un agent public de dire ce qu'une religion exige. Renvoyer un élève malade seul chez lui est dangereux et contraire au devoir de surveillance."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Ne rien faire de plus puisque l'élève s'est rétabli et que la pratique religieuse relève de la vie privée de la famille",
              "Interdire à l'élève de venir en cours tant qu'il jeûne, afin de protéger sa santé et d'éviter un nouveau malaise",
              "Contacter un responsable religieux de la commune, pour qu'il convainque la famille de modérer la pratique de l'enfant",
              "Informer la direction, qui dialogue avec la famille avec le médecin scolaire ; alerter si le danger persiste"
            ],
            "correctIndex": 3,
            "hint": "Dialogue avec la famille, appuyé par les personnels de santé, puis protection si nécessaire.",
            "explanation": "Selon le Vademecum, le chef d'établissement conduit le dialogue avec les parents et l'élève, avec les enseignants qui le connaissent et le médecin ou l'infirmier, qui rappellent les risques, surtout chez les plus jeunes. L'école ne fait pas appel à des autorités religieuses, en vertu de la neutralité. Si le dialogue échoue et que l'élève reste en danger, l'information préoccupante est transmise. Exclure l'élève méconnaît son droit à l'instruction."
          }
        ],
        "hint1": "L'école se prononce-t-elle sur une pratique religieuse, ou sur ses conséquences pour la santé d'un enfant ? Quel circuit si le danger persiste ?",
        "hint2": "La santé d'abord : qui prend en charge l'élève, qui reste près de lui, et quel commentaire s'interdire ?",
        "answer": "Règle de droit : l'école ne juge pas la pratique religieuse ; si la santé de l'élève est en danger (article 375 du Code civil), elle alerte. Réaction immédiate : mettre l'élève en sécurité, le faire conduire à l'infirmerie ou appeler les secours, sans commenter sa pratique. Action à long terme : informer la direction, qui dialogue avec la famille avec le médecin scolaire ; alerter si le danger persiste.",
        "solution": "1. Règle de droit : Le Vademecum de mars 2024 (fiche 13) prévoit que l'école n'intervient pas sur le contenu des pratiques religieuses mais sur leurs conséquences pour la santé de l'enfant. Si le dialogue avec la famille n'aboutit pas et que le mineur est en danger ou risque de l'être au sens de l'article 375 du Code civil, tout membre du personnel informe par écrit le président du conseil départemental (information préoccupante, article L. 226-2-1 du CASF). La loi de 2004 ne vise que les signes et tenues.\n2. Réaction immédiate : La santé de l'élève passe en premier : il est pris en charge par l'infirmière ou, selon son état, par les secours, et ne reste pas seul. Le professeur ne commente pas la pratique religieuse : ce n'est pas le rôle d'un agent public de dire ce qu'une religion exige. Renvoyer un élève malade seul chez lui est dangereux et contraire au devoir de surveillance.\n3. Action à long terme : Selon le Vademecum, le chef d'établissement conduit le dialogue avec les parents et l'élève, avec les enseignants qui le connaissent et le médecin ou l'infirmier, qui rappellent les risques, surtout chez les plus jeunes. L'école ne fait pas appel à des autorités religieuses, en vertu de la neutralité. Si le dialogue échoue et que l'élève reste en danger, l'information préoccupante est transmise. Exclure l'élève méconnaît son droit à l'instruction."
      },
      {
        "id": "capes-oral2-cas-23",
        "chapterId": "capes-oral2-cas",
        "tier": 4,
        "title": "Des propos racistes en classe",
        "statement": "Pendant un travail de groupe, un élève de 4e lance une insulte raciste à un camarade. Une partie de la classe rit. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "La Constitution garantit l'égalité sans distinction d'origine, et la loi punit l'injure raciste, même non publique (Code pénal)",
              "Les propos entre élèves relèvent de leur liberté d'expression, tant qu'ils ne sont pas répétés ou publiés en ligne",
              "Le professeur ne peut intervenir que si l'élève visé porte plainte, faute de quoi il n'existe aucune base pour agir",
              "Une insulte raciste n'est répréhensible que si elle vise un adulte de l'établissement, et non un autre élève"
            ],
            "correctIndex": 0,
            "hint": "La Constitution pose le principe ; la loi réprime l'injure raciste, qu'elle soit publique (loi de 1881) ou non (Code pénal).",
            "explanation": "L'article 1er de la Constitution garantit l'égalité de tous les citoyens sans distinction d'origine, de race ou de religion, et la loi réprime l'injure commise en raison de l'origine ou d'une prétendue race : proférée en classe, devant des camarades, une injure non publique de ce type constitue une contravention (Code pénal, article R. 625-8-1) ; proférée publiquement, par exemple sur un réseau social ouvert, c'est un délit (loi du 29 juillet 1881). La liberté d'expression des élèves ne couvre pas l'atteinte à la dignité d'autrui, que les règlements intérieurs proscrivent. L'école agit sans attendre une plainte."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Poursuivre l'activité sans relever, afin de ne pas donner d'importance à l'incident ni de publicité à son auteur",
              "Demander d'abord à l'élève visé s'il a été vexé, avant de décider s'il est vraiment nécessaire de réagir",
              "Organiser immédiatement un débat en classe pour déterminer ensemble si le propos était vraiment raciste",
              "Réagir aussitôt, faire cesser les rires, nommer le propos comme raciste et inacceptable, soutenir l'élève visé"
            ],
            "correctIndex": 3,
            "hint": "Le silence de l'adulte serait compris comme une approbation.",
            "explanation": "Le professeur réagit sur-le-champ : laisser passer revient à banaliser le racisme pour toute la classe. Il qualifie le propos sans le répéter, fait cesser les rires et soutient l'élève visé, sans faire reposer sur lui la décision d'agir. Le caractère raciste de l'injure ne se met pas aux voix."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Changer de place l'élève visé, afin de l'éloigner durablement de l'auteur de l'insulte et d'éviter une récidive",
              "Faire un rapport à la direction, informer le CPE et les familles, mener un travail sur les discriminations",
              "Baisser la note du travail de groupe de tous les élèves qui ont ri, afin de sanctionner leur attitude",
              "Exiger des excuses publiques de l'auteur devant la classe, puis considérer l'affaire comme close"
            ],
            "correctIndex": 1,
            "hint": "Réponse disciplinaire, soutien de la victime et prévention.",
            "explanation": "Le rapport permet au chef d'établissement d'engager une réponse proportionnée, disciplinaire si besoin. Les familles sont informées et l'élève visé est soutenu. Un travail éducatif avec l'équipe (enseignement moral et civique, CPE) traite le fond. Déplacer la victime ou sanctionner par une note collective ne répond pas au problème."
          }
        ],
        "hint1": "Deux niveaux à citer : le principe constitutionnel d'égalité et la loi qui réprime l'injure raciste. La liberté d'expression d'un élève couvre-t-elle un tel propos ?",
        "hint2": "Ne pas laisser passer : comment qualifier le propos sans le répéter, que faire des rires, et qui soutenir en premier ?",
        "answer": "Règle de droit : la Constitution garantit l'égalité sans distinction d'origine, et la loi punit l'injure raciste, même non publique (Code pénal). Réaction immédiate : réagir aussitôt, faire cesser les rires, nommer le propos comme raciste et inacceptable, soutenir l'élève visé. Action à long terme : faire un rapport à la direction, informer le CPE et les familles, mener un travail sur les discriminations.",
        "solution": "1. Règle de droit : L'article 1er de la Constitution garantit l'égalité de tous les citoyens sans distinction d'origine, de race ou de religion, et la loi réprime l'injure commise en raison de l'origine ou d'une prétendue race : proférée en classe, devant des camarades, une injure non publique de ce type constitue une contravention (Code pénal, article R. 625-8-1) ; proférée publiquement, par exemple sur un réseau social ouvert, c'est un délit (loi du 29 juillet 1881). La liberté d'expression des élèves ne couvre pas l'atteinte à la dignité d'autrui, que les règlements intérieurs proscrivent. L'école agit sans attendre une plainte.\n2. Réaction immédiate : Le professeur réagit sur-le-champ : laisser passer revient à banaliser le racisme pour toute la classe. Il qualifie le propos sans le répéter, fait cesser les rires et soutient l'élève visé, sans faire reposer sur lui la décision d'agir. Le caractère raciste de l'injure ne se met pas aux voix.\n3. Action à long terme : Le rapport permet au chef d'établissement d'engager une réponse proportionnée, disciplinaire si besoin. Les familles sont informées et l'élève visé est soutenu. Un travail éducatif avec l'équipe (enseignement moral et civique, CPE) traite le fond. Déplacer la victime ou sanctionner par une note collective ne répond pas au problème."
      },
      {
        "id": "capes-oral2-cas-24",
        "chapterId": "capes-oral2-cas",
        "tier": 4,
        "title": "Des messages insistants d'un adulte de l'établissement",
        "statement": "Une élève de 3e vous montre sur son téléphone des messages privés insistants et ambigus qu'un adulte de l'établissement lui envoie le soir sur un réseau social. Identifiez la règle de droit, la réaction immédiate et l'action à long terme.",
        "type": "case3",
        "steps": [
          {
            "label": "Règle de droit",
            "question": "Quelle règle de droit s'applique ?",
            "options": [
              "Tout fonctionnaire informé d'un crime ou d'un délit doit aviser le procureur (article 40 du CPP), même contre un collègue",
              "Il faut d'abord demander une explication au collègue concerné, afin de respecter la présomption d'innocence avant toute démarche",
              "Ces messages relèvent de la vie privée de l'adulte et de l'élève, tant qu'ils sont envoyés en dehors du temps scolaire",
              "Un professeur ne peut pas signaler un collègue : seul l'inspecteur est compétent pour traiter le comportement d'un personnel"
            ],
            "correctIndex": 0,
            "hint": "Un article du Code de procédure pénale vise directement les fonctionnaires.",
            "explanation": "L'article 40 du Code de procédure pénale impose à toute autorité constituée et à tout fonctionnaire qui acquiert, dans l'exercice de ses fonctions, la connaissance d'un crime ou d'un délit d'en aviser sans délai le procureur de la République. Le caractère privé des messages ne protège pas l'adulte : ce qui compte est la mise en danger possible de l'élève. Prévenir l'adulte concerné pourrait compromettre l'enquête."
          },
          {
            "label": "Réaction immédiate",
            "question": "Que faire sur le moment ?",
            "options": [
              "Répondre soi-même aux messages depuis le téléphone de l'élève, pour amener l'adulte à se dévoiler",
              "Aller voir le collègue concerné pour lui demander fermement de cesser d'envoyer ces messages à l'élève",
              "Remercier l'élève, ne pas promettre le secret, ne pas confronter l'adulte et alerter aussitôt la direction",
              "Conseiller à l'élève de bloquer le compte de l'adulte et de ne plus y penser, pour qu'elle retrouve sa tranquillité"
            ],
            "correctIndex": 2,
            "hint": "Ne pas agir seul, ne pas alerter l'adulte mis en cause.",
            "explanation": "Le professeur accueille la parole de l'élève et la transmet sans délai au chef d'établissement, qui saisit le procureur et informe l'autorité académique. Il ne confronte pas l'adulte, ce qui pourrait entraîner des pressions sur l'élève ou la destruction de preuves, et ne manipule pas le téléphone. Bloquer le compte ne protégerait pas les autres élèves."
          },
          {
            "label": "Action à long terme",
            "question": "Quelle action mener ensuite pour régler durablement le problème ?",
            "options": [
              "Raconter l'affaire aux collègues, afin qu'ils se méfient de l'adulte concerné et protègent les autres élèves",
              "Remettre un écrit factuel à la direction, rester discret et n'échanger avec les élèves que par l'ENT",
              "Demander à l'élève de recueillir d'autres messages de l'adulte",
              "Attendre la suite de l'enquête sans s'occuper de l'élève, pour ne pas interférer avec le travail des enquêteurs"
            ],
            "correctIndex": 1,
            "hint": "Discrétion, soutien de l'élève et règles de communication professionnelles.",
            "explanation": "L'écrit factuel sert à l'enquête ; la discrétion protège l'élève et la présomption d'innocence. L'élève est accompagnée par l'infirmière, l'assistante sociale et le CPE. Communiquer avec les élèves uniquement par les outils de l'établissement (ENT) est une règle de prudence qui protège les élèves comme les personnels. On ne demande jamais à un élève de recueillir des preuves."
          }
        ],
        "hint1": "Le fait que l'auteur présumé soit un collègue change-t-il l'obligation d'un fonctionnaire qui a connaissance de faits pouvant constituer un délit ?",
        "hint2": "Ni enquête ni confrontation : que dire à l'élève, que ne pas manipuler, et qui alerter aussitôt ?",
        "answer": "Règle de droit : tout fonctionnaire informé d'un crime ou d'un délit doit aviser le procureur (article 40 du CPP), même contre un collègue. Réaction immédiate : remercier l'élève, ne pas promettre le secret, ne pas confronter l'adulte et alerter aussitôt la direction. Action à long terme : remettre un écrit factuel à la direction, rester discret et n'échanger avec les élèves que par l'ENT.",
        "solution": "1. Règle de droit : L'article 40 du Code de procédure pénale impose à toute autorité constituée et à tout fonctionnaire qui acquiert, dans l'exercice de ses fonctions, la connaissance d'un crime ou d'un délit d'en aviser sans délai le procureur de la République. Le caractère privé des messages ne protège pas l'adulte : ce qui compte est la mise en danger possible de l'élève. Prévenir l'adulte concerné pourrait compromettre l'enquête.\n2. Réaction immédiate : Le professeur accueille la parole de l'élève et la transmet sans délai au chef d'établissement, qui saisit le procureur et informe l'autorité académique. Il ne confronte pas l'adulte, ce qui pourrait entraîner des pressions sur l'élève ou la destruction de preuves, et ne manipule pas le téléphone. Bloquer le compte ne protégerait pas les autres élèves.\n3. Action à long terme : L'écrit factuel sert à l'enquête ; la discrétion protège l'élève et la présomption d'innocence. L'élève est accompagnée par l'infirmière, l'assistante sociale et le CPE. Communiquer avec les élèves uniquement par les outils de l'établissement (ENT) est une règle de prudence qui protège les élèves comme les personnels. On ne demande jamais à un élève de recueillir des preuves."
      }
    ]
  };

  if (typeof window !== 'undefined') {
    window.CAPES_LESSONS = CAPES_LESSONS;
    window.CAPES_CHAPTERS = CAPES_CHAPTERS;
    if (!window.MATHS_CHAPTERS) window.MATHS_CHAPTERS = [];
    // L'index de js/data/chapters_licence.js sert à la navigation avant ce fichier : on complète ses entrées.
    CAPES_CHAPTERS.forEach((chapter) => {
      const known = window.MATHS_CHAPTERS.find((c) => c.id === chapter.id);
      if (known) Object.assign(known, chapter);
      else window.MATHS_CHAPTERS.push(chapter);
    });

    if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
    Object.assign(window.MATHS_EXERCISES, CAPES_EXERCISES);
    window.CAPES_EXERCISES = CAPES_EXERCISES;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CAPES_LESSONS, CAPES_CHAPTERS, CAPES_EXERCISES };
  }
})();
