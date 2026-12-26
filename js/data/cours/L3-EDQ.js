/**
 * Cours L3-EDQ : équations différentielles non linéaires, étude qualitative et stabilité. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Mêmes notations que js/data/data_agreg_16.js : x' = f(t, x), solution maximale sur ]T_- ; T_+[, trace τ, déterminant δ.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-EDQ'] = {
    title: r`L3-EDQ : Équations différentielles : Cauchy-Lipschitz, étude qualitative et stabilité`,
    domain: 'Équations Différentielles',
    intro: r`Une population de poissons grandit, un pendule oscille, des proies et des prédateurs se partagent un territoire. Chaque fois, on connaît la **règle d'évolution**, mais on ne sait presque jamais écrire la solution avec les fonctions usuelles.

**La question du chapitre :** que peut-on dire d'une solution qu'on ne sait pas calculer ? Existe-t-elle, est-elle unique, jusqu'à quel instant vit-elle ? Et que devient-elle au bout d'un temps long : se stabilise-t-elle, oscille-t-elle, s'échappe-t-elle ?`,
    prerequis: [
      { id: 'L2-EDO', pour: r`équations linéaires, variables séparables, exponentielle de matrice $e^{tA}$` },
      { id: 'L3-BAN', pour: 'espaces complets, théorème du point fixe de Picard' },
      { id: 'L3-MET', pour: 'compacité, connexité, normes' },
      { id: 'L2-CAL', pour: 'dérivées partielles, gradient, matrice jacobienne' }
    ],
    objectives: [
      r`Justifier l'existence et l'unicité d'une solution avec le théorème de Cauchy-Lipschitz.`,
      r`Dire si une solution maximale explose en temps fini ou si elle est définie jusqu'au bout.`,
      r`Comparer deux solutions grâce au lemme de Gronwall.`,
      r`Encadrer une solution par des barrières ou par des solutions connues.`,
      r`Tracer la ligne de phase d'une équation $x' = f(x)$ et en déduire toutes les limites.`,
      r`Reconnaître un nœud, un col, un foyer ou un centre avec la trace et le déterminant.`,
      r`Étudier la stabilité d'un équilibre par linéarisation ou avec une fonction de Liapounov.`,
      r`Utiliser une intégrale première pour montrer que des orbites sont fermées.`
    ],
    keyPoints: [
      {
        title: r`1. Le problème de Cauchy : une règle d'évolution et un point de départ`,
        content: r`Dans tout le chapitre, l'inconnue est une fonction $x$ de la variable $t$ (le temps), à valeurs dans $\mathbb{R}$ ou $\mathbb{R}^n$. Les équations **linéaires** se résolvent au chapitre L2-EDO. Ici, on étudie surtout les autres.

:::definition Problème de Cauchy
Soit $U$ un ouvert de $\mathbb{R} \times \mathbb{R}^n$, $f : U \to \mathbb{R}^n$ continue et $(t_0, x_0) \in U$. Le **problème de Cauchy** est
$$x' = f(t, x), \qquad x(t_0) = x_0.$$
Une **solution** est une fonction dérivable $x$, définie sur un **intervalle** $J$ contenant $t_0$ et non réduit à un point, telle que $x(t_0) = x_0$ et, pour tout $t \in J$, $(t, x(t)) \in U$ et $x'(t) = f(t, x(t))$.
:::

Une solution, c'est donc une fonction **et** un intervalle. Son graphe s'appelle une **courbe intégrale**.

:::idee Suivre les flèches
En dimension $1$, le nombre $f(t, x)$ est la **pente** de la courbe intégrale qui passe par $(t ; x)$. On dessine un petit segment de cette pente en chaque point d'une grille : c'est le **champ de directions**. Une courbe intégrale est tangente, en chacun de ses points, à la direction du champ en ce point.
:::

<svg class="geo-svg-figure" viewBox="0 0 410 238" width="410" height="238" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Champ de directions de x′ = t − x : en chaque point (t ; x) d'une grille, un petit segment de pente t − x. Quatre solutions suivent ces segments, avec x(0) = 2, 0, −1 et −2. Celle qui part de −1 est la droite x = t − 1 ; les trois autres s'en rapprochent quand t augmente." xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="140" x2="402.4" y2="140" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="68" y1="232.4" x2="68" y2="5.6" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><path d="M31.6,229.3l12,-10.6M30.8,207.2l13.7,-8.3M30,184.5l15.2,-5M29.6,161.4l16,-0.9M29.8,138.3l15.6,3.5M30.4,115.4l14.3,7.1M31.3,93.1l12.7,9.8M32.1,71.2l11,11.6M32.8,49.6l9.6,12.8M33.4,28.2l8.5,13.6M33.8,6.9l7.5,14.1M62.6,229.9l10.7,-11.9M61.8,208.1l12.3,-10.2M61,185.9l14,-7.7M60.3,163.1l15.4,-4.3M60,140l16,0M60.3,116.9l15.4,4.3M61,94.1l14,7.7M61.8,71.9l12.3,10.2M62.6,50.1l10.7,11.9M63.3,28.5l9.4,13M63.9,7.1l8.3,13.7M93.6,230.4l9.6,-12.8M92.9,208.8l11,-11.6M92.1,186.9l12.7,-9.8M91.2,164.6l14.3,-7.1M90.6,141.7l15.6,-3.5M90.4,118.6l16,0.9M90.8,95.5l15.2,5M91.6,72.8l13.7,8.3M92.4,50.7l12,10.6M93.2,28.9l10.4,12.1M93.8,7.4l9.1,13.1M124.5,230.7l8.7,-13.4M123.9,209.3l9.9,-12.6M123.1,187.6l11.3,-11.3M122.3,165.7l13,-9.3M121.5,143.2l14.6,-6.5M120.9,120.3l15.8,-2.6M120.8,97.1l15.9,1.8M121.3,74.1l14.9,5.8M122.1,51.6l13.3,8.8M123,29.5l11.7,11M123.7,7.8l10.2,12.4M155.3,231l7.9,-13.9M154.7,209.6l8.9,-13.3M154.1,188.2l10.2,-12.4M153.4,166.5l11.7,-11M152.5,144.4l13.3,-8.8M151.7,121.9l14.9,-5.8M151.2,98.9l15.9,-1.8M151.3,75.7l15.8,2.6M151.9,52.8l14.6,6.5M152.7,30.3l13,9.3M153.5,8.4l11.3,11.3M186,231.1l7.2,-14.3M185.6,209.9l8.1,-13.8M185,188.6l9.1,-13.1M184.4,167.1l10.4,-12.1M183.6,145.3l12,-10.6M182.8,123.2l13.7,-8.3M182,100.5l15.2,-5M181.6,77.4l16,-0.9M181.8,54.3l15.6,3.5M182.4,31.4l14.3,7.1M183.3,9.1l12.7,9.8M216.7,231.3l6.6,-14.6M216.3,210.1l7.3,-14.2M215.9,188.9l8.3,-13.7M215.3,167.5l9.4,-13M214.6,145.9l10.7,-11.9M213.8,124.1l12.3,-10.2M213,101.9l14,-7.7M212.3,79.1l15.4,-4.3M212,56l16,0M212.3,32.9l15.4,4.3M213,10.1l14,7.7M247.4,231.4l6.1,-14.8M247,210.3l6.7,-14.5M246.6,189.1l7.5,-14.1M246.2,167.8l8.5,-13.6M245.6,146.4l9.6,-12.8M244.9,124.8l11,-11.6M244.1,102.9l12.7,-9.8M243.2,80.6l14.3,-7.1M242.6,57.7l15.6,-3.5M242.4,34.6l16,0.9M242.8,11.5l15.2,5M278,231.5l5.6,-15M277.7,210.4l6.2,-14.7M277.4,189.2l6.9,-14.4M277,168l7.7,-14M276.5,146.7l8.7,-13.4M275.9,125.3l9.9,-12.6M275.1,103.6l11.3,-11.3M274.3,81.7l13,-9.3M273.5,59.2l14.6,-6.5M272.9,36.3l15.8,-2.6M272.8,13.1l15.9,1.8M308.6,231.6l5.3,-15.1M308.3,210.5l5.7,-14.9M308,189.3l6.3,-14.7M307.7,168.2l7,-14.4M307.3,147l7.9,-13.9M306.7,125.6l8.9,-13.3M306.1,104.2l10.2,-12.4M305.4,82.5l11.7,-11M304.5,60.4l13.3,-8.8M303.7,37.9l14.9,-5.8M303.2,14.9l15.9,-1.8M339.1,231.6l4.9,-15.2M338.9,210.5l5.4,-15.1M338.7,189.4l5.9,-14.9M338.4,168.3l6.5,-14.6M338,147.1l7.2,-14.3M337.6,125.9l8.1,-13.8M337,104.6l9.1,-13.1M336.4,83.1l10.4,-12.1M335.6,61.3l12,-10.6M334.8,39.2l13.7,-8.3M334,16.5l15.2,-5M369.7,231.7l4.6,-15.3M369.5,210.6l5,-15.2M369.3,189.5l5.4,-15M369,168.4l6,-14.8M368.7,147.3l6.6,-14.6M368.3,126.1l7.3,-14.2M367.9,104.9l8.3,-13.7M367.3,83.5l9.4,-13M366.6,61.9l10.7,-11.9M365.8,40.1l12.3,-10.2M365,17.9l14,-7.7" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M36.8,9.4L41.4,17.9L48.2,29.5L52.8,36.5L59.6,46L66.5,54.3L73.3,61.6L80.2,67.9L87,73.4L93.8,78L100.7,82L107.5,85.3L116.6,88.7L125.8,91.2L134.9,92.8L144,93.6L153.1,93.8L162.2,93.5L173.6,92.2L182.8,90.7L194.2,88.3L205.6,85.4L217,81.9L242,73.1L269.4,61.8L301.3,47.2L337.8,29.3L383.4,5.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="68" cy="56" r="4" fill="var(--fig-bleu, #2563eb)"/><path d="M30,133.8L41.4,137.1L55.1,139.4L68.8,140L82.4,139.3L96.1,137.4L112.1,134.1L130.3,129.1L148.6,122.9L169.1,115L189.6,106.3L212.4,95.9L237.5,83.8L267.1,68.9L299,52.3L385.7,5.8" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="68" cy="140" r="4" fill="var(--fig-vert, #047857)"/><path d="M30,203L385.7,6.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="68" cy="182" r="4" fill="var(--fig-rouge, #dc2626)"/><path d="M61.9,230.9L73.3,218.2L84.7,206.5L98.4,193.4L112.1,181.2L125.8,169.7L141.7,157.2L157.7,145.3L173.6,134.1L191.9,121.8L212.4,108.5L258,80.4L315,47.1L388,5.8" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="68" cy="224" r="4" fill="var(--fig-violet, #7c3aed)"/><text x="400.4" y="157" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">t</text><text x="76" y="14" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">x</text></svg>

:::exemple
La figure montre $x' = t - x$. C'est une équation linéaire : ses solutions sont $x(t) = t - 1 + Ce^{-t}$. Sans ce calcul, on voit déjà que toutes les courbes se rapprochent de la droite $x = t - 1$.
:::

Pour démontrer qu'une solution existe, on remplace l'équation différentielle par une équation avec une intégrale.

:::propriete Équation intégrale équivalente
Soit $J$ un intervalle contenant $t_0$ et $x : J \to \mathbb{R}^n$ une fonction **continue** dont le graphe est dans $U$. Alors $x$ est solution du problème de Cauchy si et seulement si, pour tout $t \in J$,
$$x(t) = x_0 + \int_{t_0}^t f(s, x(s))\,ds.$$
:::

:::demonstration
1. **Sens direct.** Si $x$ est solution, $x' = f(t, x)$ est continue, donc $x$ est de classe $\mathcal{C}^1$. On intègre entre $t_0$ et $t$ : $x(t) - x_0 = \int_{t_0}^t f(s, x(s))\,ds$.
2. **Sens réciproque.** Si $x$ est continue, $s \mapsto f(s, x(s))$ l'est aussi. Le membre de droite est donc dérivable, de dérivée $f(t, x(t))$. Ainsi $x' = f(t, x)$, et $x(t_0) = x_0$.
:::

L'intérêt est double : une intégrale se majore facilement, et on ne demande plus à $x$ que d'être continue.

:::propriete Une équation d'ordre $2$ est un système d'ordre $1$
Pour $x'' = g(t, x, x')$, on pose $y = x'$. On obtient $x' = y$ et $y' = g(t, x, y)$. La condition initiale porte alors sur $x(t_0)$ **et** sur $x'(t_0)$.
:::

:::question Écrire sous forme intégrale le problème $x' = tx^2$, $x(1) = 3$.
$x(t) = 3 + \displaystyle\int_1^t s\,x(s)^2\,ds$. La fonction inconnue est toujours dans l'intégrale : on n'a pas résolu l'équation, on l'a réécrite.
:::`
      },
      {
        title: r`2. Existence et unicité : le théorème de Cauchy-Lipschitz`,
        content: r`:::idee
Si on sait où l'on est, et si la règle d'évolution ne varie pas trop brutalement d'un point à son voisin, alors il y a un seul chemin possible.
:::

La condition « ne varie pas trop brutalement » porte un nom.

:::definition Fonction localement lipschitzienne en $x$
$f : U \to \mathbb{R}^n$ est **localement lipschitzienne par rapport à $x$** si tout point de $U$ a un voisinage $W$ et une constante $k$ tels que, pour tous $(t, x)$ et $(t, y)$ de $W$,
$$\|f(t, x) - f(t, y)\| \le k\,\|x - y\|.$$
:::

:::propriete Le cas pratique
Si $f$ est de classe $\mathcal{C}^1$, elle est localement lipschitzienne en $x$ : sur un produit d'un segment et d'une boule fermée contenu dans $U$, la différentielle est bornée, et l'inégalité des accroissements finis s'applique.
:::

:::theoreme Cauchy-Lipschitz
Soit $f : U \to \mathbb{R}^n$ continue et localement lipschitzienne en $x$ (par exemple de classe $\mathcal{C}^1$), et $(t_0, x_0) \in U$.
• **Existence.** Le problème de Cauchy a une solution sur un intervalle $[t_0 - \tau ; t_0 + \tau]$, avec $\tau > 0$.
• **Unicité.** Deux solutions définies sur un même intervalle contenant $t_0$ sont égales.
:::

La démonstration applique le théorème du point fixe (L3-BAN) à l'équation intégrale.

:::demonstration Existence
1. **Cylindre de sécurité.** On choisit $a, r > 0$ tels que $C = [t_0 - a ; t_0 + a] \times \overline{B}(x_0, r)$ soit contenu dans $U$ et que $f$ soit $k$-lipschitzienne en $x$ sur $C$. Comme $C$ est compact, $\|f\|$ y est majorée par un nombre $M$.
2. **Choix de la durée.** On prend $\tau > 0$ tel que $\tau \le a$, $M\tau \le r$ et $k\tau \le \frac{1}{2}$. On note $J = [t_0 - \tau ; t_0 + \tau]$.
3. **Espace de travail.** Soit $E$ l'ensemble des fonctions continues de $J$ dans $\overline{B}(x_0, r)$, avec la distance $\|x - y\|_\infty$. C'est une partie fermée, non vide, de l'espace complet $\mathcal{C}(J, \mathbb{R}^n)$ : $E$ est complet.
4. **L'application.** Pour $x \in E$, on pose $\Phi(x)(t) = x_0 + \int_{t_0}^t f(s, x(s))\,ds$. Alors $\|\Phi(x)(t) - x_0\| \le M\tau \le r$, donc $\Phi(x) \in E$.
5. **Contraction.** Pour $x, y \in E$, $\|\Phi(x)(t) - \Phi(y)(t)\| \le k\tau\,\|x - y\|_\infty \le \frac{1}{2}\|x - y\|_\infty$.
6. **Conclusion.** $\Phi$ a un unique point fixe dans $E$. D'après l'équation intégrale, c'est une solution sur $J$.
:::

:::demonstration Unicité
1. **Une solution ne sort pas tout de suite de la boule.** Soit $y$ une solution sur un intervalle $J' \subset J$ contenant $t_0$. Si elle sortait de $\overline{B}(x_0, r)$, il y aurait un premier instant $t_1$, avec $|t_1 - t_0| < \tau$, où $\|y(t_1) - x_0\| = r$. Or $\|y'\| \le M$ avant $t_1$, donc $r \le M|t_1 - t_0| < r$ : impossible.
2. **Unicité près de $t_0$.** Deux solutions $y$ et $z$ sur $J'$ sont donc à valeurs dans la boule. Le calcul de l'étape 5, fait sur $J'$, donne $\|y - z\|_\infty \le \frac{1}{2}\|y - z\|_\infty$. Donc $y = z$ sur $J'$.
3. **Unicité partout.** Soit $x$ et $y$ deux solutions sur un intervalle $I$ contenant $t_0$, et $A = \{t \in I : x(t) = y(t)\}$. $A$ contient $t_0$. Il est fermé dans $I$ par continuité, et ouvert dans $I$ par l'étape 2, appliquée au point $(t_1, x(t_1))$ pour chaque $t_1 \in A$. Comme $I$ est connexe, $A = I$.
:::

:::remarque Une durée commune
$\tau$ ne dépend que de la taille du cylindre, de $M$ et de $k$. Or, autour de chaque point assez proche de $(t_0, x_0)$, un cylindre deux fois plus petit que $C$ est encore contenu dans $C$ : les mêmes $M$ et $k$ conviennent. Les solutions issues de tous ces points existent donc pendant une **même** durée. Ce détail servira à la partie 3.
:::

:::contre-exemple Sans l'hypothèse de Lipschitz
Le problème $x' = 2\sqrt{|x|}$, $x(0) = 0$ a une **infinité** de solutions. La fonction nulle convient. Pour chaque $a \ge 0$, la fonction nulle jusqu'à l'instant $a$, puis égale à $(t - a)^2$, convient aussi.

La fonction $x \mapsto 2\sqrt{|x|}$ est continue, mais elle n'est lipschitzienne sur aucun voisinage de $0$ : $\frac{2\sqrt{x}}{x} = \frac{2}{\sqrt{x}}$ n'est pas bornée.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 210" width="400" height="210" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Solutions de x′ = 2√|x| avec x(0) = 0 : la solution nulle, et trois solutions nulles jusqu'à l'instant a = 0, 1 ou 2, qui décollent ensuite en parabole x = (t − a)²." xmlns="http://www.w3.org/2000/svg"><line x1="16" y1="180" x2="392" y2="180" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="50" y1="200" x2="50" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><path d="M50,180L58.6,179.4L64.4,178.4L70.2,176.9L78.8,173.6L87.4,169.2L96.1,163.6L104.7,156.9L113.4,149L122,140L130.6,129.8L139.3,118.5L147.9,106L156.6,92.4L165.2,77.6L173.8,61.7L182.5,44.6L191.1,26.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><text x="200" y="28" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">a = 0</text><circle cx="50" cy="180" r="3.5" fill="var(--fig-rouge, #dc2626)"/><path d="M122,180L130.6,179.4L139.3,177.7L147.9,174.8L156.6,170.8L168.1,163.6L176.7,156.9L185.4,149L194,140L202.6,129.8L211.3,118.5L219.9,106L228.6,92.4L237.2,77.6L245.8,61.7L254.5,44.6L263.1,26.3" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4" stroke-linejoin="round"/><text x="272" y="28" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">a = 1</text><circle cx="122" cy="180" r="3.5" fill="var(--fig-vert, #047857)"/><path d="M194,180L202.6,179.4L211.3,177.7L219.9,174.8L228.6,170.8L240.1,163.6L248.7,156.9L257.4,149L266,140L274.6,129.8L283.3,118.5L291.9,106L300.6,92.4L309.2,77.6L317.8,61.7L326.5,44.6L335.1,26.3" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.4" stroke-linejoin="round"/><text x="344" y="28" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-violet, #7c3aed)">a = 2</text><circle cx="194" cy="180" r="3.5" fill="var(--fig-violet, #7c3aed)"/><line x1="16" y1="180" x2="392" y2="180" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><circle cx="50" cy="180" r="4" fill="var(--text-main, #0f172a)"/><text x="384" y="198" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">t</text><text x="58" y="22" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">x</text><text x="236" y="200" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-bleu, #2563eb)">solution nulle</text></svg>

:::remarque
Si $f$ est seulement continue, il existe encore au moins une solution (théorème de Cauchy-Peano-Arzelà, admis). C'est l'unicité que l'on perd.
:::

:::question Le problème $x' = |x|$, $x(0) = 0$ a-t-il une unique solution ? La fonction $x \mapsto |x|$ n'est pourtant pas dérivable en $0$.
Oui. $\big||x| - |y|\big| \le |x - y|$ : la fonction est $1$-lipschitzienne, cela suffit. La seule solution est la fonction nulle. La classe $\mathcal{C}^1$ est une condition commode, pas une condition nécessaire.
:::`
      },
      {
        title: r`3. Solutions maximales : jusqu'à quand une solution vit-elle ?`,
        content: r`On suppose désormais $f$ continue et localement lipschitzienne en $x$. Le théorème donne une solution près de $t_0$. On la prolonge tant que c'est possible.

:::definition Solution maximale, solution globale
• Une solution est **maximale** si on ne peut pas la prolonger à un intervalle strictement plus grand.
• Quand $U = I \times \mathbb{R}^n$, elle est **globale** si elle est définie sur $I$ tout entier.
:::

:::theoreme
Tout problème de Cauchy a une **unique** solution maximale. Son intervalle $]T_- ; T_+[$ est **ouvert**, et toute autre solution en est une restriction. Les bornes $T_-$ et $T_+$ peuvent être infinies.
:::

:::demonstration
1. **Construction.** Deux solutions du problème coïncident sur l'intersection de leurs intervalles, par unicité. On les recolle toutes : on obtient une solution sur la réunion des intervalles, qui prolonge toutes les autres.
2. **Intervalle ouvert.** Si l'intervalle contenait sa borne $T_+$, le point $(T_+, x(T_+))$ serait dans $U$. Le théorème de Cauchy-Lipschitz en ce point donnerait une solution au-delà de $T_+$. En la recollant, on prolongerait la solution maximale : contradiction.
:::

:::corollaire Deux courbes intégrales ne se coupent pas
Par chaque point de $U$ passe une seule courbe intégrale maximale. Si deux solutions maximales prennent la même valeur au même instant, elles sont égales.
:::

C'est l'outil le plus utilisé du chapitre : **une solution connue est une barrière infranchissable.**

:::exemple Garder un signe
Soit $x$ une solution de $x' = x\,e^{tx}$ avec $x(0) = 1$. La fonction nulle est solution. Si $x$ s'annulait à un instant, elle serait nulle partout. Donc $x$ ne s'annule pas et, étant continue, reste strictement positive.
:::

Que se passe-t-il quand $t$ tend vers $T_+$ ? On suppose $f$ définie sur $I \times \Omega$, avec $I$ intervalle ouvert et $\Omega$ ouvert de $\mathbb{R}^n$.

:::theoreme Sortie de tout compact
Si $T_+ < \sup I$, la solution maximale sort de tout compact : pour tout compact $K \subset \Omega$, il existe $\tau < T_+$ tel que $x(t) \notin K$ pour tout $t \in {]\tau ; T_+[}$.

En particulier, si $\Omega = \mathbb{R}^n$, alors $\|x(t)\| \to +\infty$ quand $t \to T_+$ : on parle d'**explosion en temps fini**. Le résultat est analogue en $T_-$.
:::

:::demonstration
1. On raisonne par l'absurde : il existe un compact $K$ et une suite $t_n \to T_+$ avec $x(t_n) \in K$.
2. Quitte à extraire, $x(t_n) \to \ell \in K$. Le point $(T_+, \ell)$ est dans $I \times \Omega$.
3. D'après la remarque « Une durée commune », il existe $\tau_0 > 0$ tel que, pour $n$ assez grand, la solution issue de $(t_n, x(t_n))$ existe au moins jusqu'à $t_n + \tau_0$.
4. Pour $n$ grand, $t_n + \tau_0 > T_+$ : la solution $x$ se prolonge au-delà de $T_+$. C'est contraire à la maximalité.
:::

On utilise surtout la contraposée.

:::methode Montrer que $T_+$ est le plus grand possible
Si, sur chaque segment $[t_0 ; T]$ de $I$, on sait enfermer la solution dans un compact de $\Omega$, alors $T_+ = \sup I$. En dimension $1$, avec $\Omega = \mathbb{R}$, il suffit de la coincer entre deux fonctions continues sur $I$.
:::

:::exemple Explosion en temps fini
$x' = x^2$ avec $x(0) = x_0 > 0$. La solution ne s'annule pas, donc $\left(-\frac{1}{x}\right)' = \frac{x'}{x^2} = 1$ et $\frac{1}{x(t)} = \frac{1}{x_0} - t$. Ainsi
$$x(t) = \frac{x_0}{1 - x_0t} \quad \text{sur } \left]-\infty ; \tfrac{1}{x_0}\right[.$$
Le second membre est défini partout et de classe $\mathcal{C}^\infty$, mais plus $x$ est grand, plus il augmente vite : l'infini est atteint à l'instant $\frac{1}{x_0}$.
:::

:::question Une solution qui n'est pas bornée explose-t-elle forcément en temps fini ?
Non. Pour $x' = x$, $x(t) = e^t$ tend vers $+\infty$, mais elle est définie sur $\mathbb{R}$. Exploser en temps fini, c'est devenir infini à un instant **fini**.
:::`
      },
      {
        title: r`4. Le lemme de Gronwall : comparer deux solutions`,
        content: r`:::idee
Une quantité qui augmente au plus proportionnellement à elle-même reste au-dessous d'une exponentielle. Le lemme de Gronwall le dit, même si on ne connaît qu'une **inégalité** avec une intégrale.
:::

:::theoreme Lemme de Gronwall
Soit $\varphi, a : [t_0 ; T[ \to \mathbb{R}$ continues, avec $a \ge 0$, et $c \in \mathbb{R}$. Si, pour tout $t \in [t_0 ; T[$,
$$\varphi(t) \le c + \int_{t_0}^t a(s)\,\varphi(s)\,ds,$$
alors, pour tout $t \in [t_0 ; T[$,
$$\varphi(t) \le c\,\exp\left(\int_{t_0}^t a(s)\,ds\right).$$
:::

:::demonstration
1. On note $\psi(t) = c + \int_{t_0}^t a(s)\varphi(s)\,ds$. Alors $\varphi \le \psi$ et $\psi(t_0) = c$.
2. On dérive : $\psi' = a\varphi$. Comme $a \ge 0$ et $\varphi \le \psi$, on a $\psi' \le a\psi$.
3. On note $A(t) = \int_{t_0}^t a(s)\,ds$. La dérivée de $\psi e^{-A}$ est $(\psi' - a\psi)e^{-A} \le 0$ : cette fonction est décroissante.
4. Elle vaut $c$ en $t_0$, donc $\psi(t) \le c\,e^{A(t)}$. Comme $\varphi \le \psi$, c'est fini.
:::

Quand $a$ est une constante $k$, la conclusion s'écrit $\varphi(t) \le c\,e^{k(t - t_0)}$.

:::theoreme Dépendance par rapport au point de départ
On suppose $f : I \times \mathbb{R}^n \to \mathbb{R}^n$ continue et $k$-lipschitzienne en $x$, avec la même constante $k$ pour tous les $t$. Si $x$ et $y$ sont deux solutions de $x' = f(t, x)$ sur un même intervalle contenant $t_0$, alors
$$\begin{aligned}&\|x(t) - y(t)\| \\ &\quad \le \|x(t_0) - y(t_0)\|\,e^{k|t - t_0|}.\end{aligned}$$
:::

:::demonstration
Pour $t \ge t_0$, on soustrait les deux équations intégrales :
$$\begin{aligned}&\|x(t) - y(t)\| \le \|x(t_0) - y(t_0)\| \\ &\quad + \int_{t_0}^t k\,\|x(s) - y(s)\|\,ds.\end{aligned}$$
On applique le lemme à $\varphi(t) = \|x(t) - y(t)\|$, avec $c = \|x(t_0) - y(t_0)\|$ et $a = k$. Pour $t \le t_0$, on renverse le temps.
:::

:::exemple Une petite erreur peut grandir vite
Pour $x' = x$, deux solutions s'écartent exactement comme $e^{t}$ : l'inégalité est une égalité. Une erreur de $10^{-6}$ au départ vaut environ $0{,}02$ à l'instant $10$, et environ $485$ à l'instant $20$.

Quand $f$ est lipschitzienne en $x$, la solution dépend donc **continûment** du point de départ sur un temps borné. Mais une prévision à long terme peut être impossible.
:::

Le lemme donne aussi le critère le plus utile pour prouver qu'une solution est globale.

:::theoreme Croissance au plus affine
Soit $f : I \times \mathbb{R}^n \to \mathbb{R}^n$ continue et localement lipschitzienne en $x$. S'il existe $a, b : I \to \mathbb{R}_+$ continues telles que
$$\|f(t, x)\| \le a(t)\,\|x\| + b(t),$$
alors toute solution maximale est définie sur $I$ tout entier.
:::

:::demonstration
1. Supposons $T_+ < \sup I$. Sur le segment $[t_0 ; T_+]$, $a$ est majorée par une constante $\alpha$ et $b$ par une constante $\beta$.
2. Pour $t \in [t_0 ; T_+[$, l'équation intégrale donne $\|x(t)\| \le c + \int_{t_0}^t \alpha\,\|x(s)\|\,ds$, avec $c = \|x_0\| + \beta(T_+ - t_0)$.
3. D'après le lemme, $\|x(t)\| \le c\,e^{\alpha(T_+ - t_0)}$ : la solution est bornée.
4. C'est impossible, car elle doit sortir de tout compact. Donc $T_+ = \sup I$. De même pour $T_-$.
:::

:::exemple
• Équations linéaires $X' = A(t)X + B(t)$, avec $A$ et $B$ continues sur $I$ : $\|f(t, X)\| \le \|A(t)\|\,\|X\| + \|B(t)\|$. On retrouve que les solutions sont définies sur tout $I$.
• $x' = \sin(tx)$ : $|f| \le 1$, donc toutes les solutions sont définies sur $\mathbb{R}$.
• $x' = x^2$ : la croissance est plus qu'affine, le critère ne dit rien.
:::

:::question $x' = -x^3$ : le critère s'applique-t-il ? La solution issue de $x(0) = 1$ est-elle définie sur $[0 ; +\infty[$ ?
Le critère ne s'applique pas, car $|x|^3$ n'est pas majoré par une fonction affine de $|x|$. La solution est pourtant définie sur $[0 ; +\infty[$ : elle est positive et décroissante, donc coincée dans $[0 ; 1]$. Le critère est suffisant, pas nécessaire.
:::`
      },
      {
        title: r`5. Barrières : encadrer une solution sans la calculer`,
        content: r`On travaille en dimension $1$, avec $f$ de classe $\mathcal{C}^1$ sur $I \times \mathbb{R}$. Une solution connue est une barrière. Une fonction qui n'est pas solution peut aussi en être une, si sa pente est du bon côté.

:::theoreme Comparaison
Soit $x$ une solution de $x' = f(t, x)$ sur $[t_0 ; T[$ et $v$ une fonction de classe $\mathcal{C}^1$ sur $[t_0 ; T[$.
• Si $v(t_0) \le x(t_0)$ et $v'(t) \le f(t, v(t))$ pour tout $t$, alors $v \le x$ sur $[t_0 ; T[$.
• Si $v(t_0) \ge x(t_0)$ et $v'(t) \ge f(t, v(t))$ pour tout $t$, alors $v \ge x$ sur $[t_0 ; T[$.
:::

:::demonstration
1. On traite le premier cas. Supposons $v(t_1) > x(t_1)$. Soit $s$ le dernier instant avant $t_1$ où $v = x$. On pose $w = v - x$ : $w(s) = 0$ et $w > 0$ sur $]s ; t_1]$.
2. Sur $[s ; t_1]$, les valeurs de $v$ et de $x$ restent dans un segment, où $f$ est $k$-lipschitzienne en $x$ (elle est de classe $\mathcal{C}^1$).
3. Donc $w' \le f(t, v) - f(t, x) \le k\,w$. La fonction $w(t)\,e^{-kt}$ est décroissante et vaut $0$ en $s$ : $w(t_1) \le 0$. C'est contradictoire.
:::

:::exemple Encadrer par deux solutions connues
$x' = \dfrac{x}{1 + t^2x^2}$ avec $x(0) = 1$. La fonction nulle est solution, donc $x > 0$. Pour $t \ge 0$ :
• $v = 1$ vérifie $v' = 0 \le f(t, v)$, donc $x(t) \ge 1$ ;
• $v = e^t$ vérifie $v' = v \ge f(t, v)$, donc $x(t) \le e^t$.

Ainsi $1 \le x(t) \le e^t$. La solution est coincée entre deux fonctions continues : elle est définie sur $[0 ; +\infty[$.
:::

La même idée permet de construire un **piège** : une zone où l'on entre et d'où l'on ne sort plus.

:::exemple Un piège pour $x' = x^2 - t$
On compare aux deux courbes où la pente est nulle, $x = \sqrt{t}$ et $x = -\sqrt{t}$, pour $t > 0$.
1. $v = \sqrt{t}$ : $v' = \frac{1}{2\sqrt{t}} \ge 0 = f(t, v)$. C'est une barrière **supérieure**.
2. $v = -\sqrt{t}$ : $v' = -\frac{1}{2\sqrt{t}} \le 0 = f(t, v)$. C'est une barrière **inférieure**.

Une solution qui vérifie $-\sqrt{t} \le x(t) \le \sqrt{t}$ à un instant $t_0 > 0$ le vérifie donc ensuite pour toujours, et elle est définie jusqu'à $+\infty$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 268" width="420" height="268" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Champ de directions de x′ = x² − t. Entre les courbes x = −√t et x = √t, zone colorée, les pentes sont négatives. Les solutions parties de 0,5, de −1 et de −2,4 entrent dans cette zone et n'en sortent plus : elles longent la courbe du bas. La solution partie de 1 monte et explose." xmlns="http://www.w3.org/2000/svg"><path d="M52.6,134L53.1,130.4L54,128L55.3,125.6L58.2,122L65.2,116L74.9,110L84.7,105.2L99.5,99.2L117.1,93.2L137.5,87.2L160.6,81.2L181.2,76.4L209.3,70.4L240.3,64.4L274.1,58.4L310.6,52.4L392.1,40.4L392.1,227.6L318.3,216.8L281.2,210.8L246.8,204.8L215.3,198.8L186.6,192.8L160.6,186.8L137.5,180.8L117.1,174.8L99.5,168.8L87.5,164L74.9,158L65.2,152L58.2,146L56.2,143.6L54,140L53.1,137.6L52.6,134 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.12"/><line x1="34" y1="134" x2="412.2" y2="134" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><line x1="52.6" y1="254" x2="52.6" y2="10" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><path d="M66.6,250.8l2.9,-13.7M66,230.7l4.3,-13.3M64.7,210.1l6.8,-12.3M62.8,188.5l10.7,-9M61.2,165.4l13.7,-2.8M61.2,143.2l13.9,1.7M61.2,123.2l13.9,1.7M61.2,105.4l13.7,-2.8M62.8,88.5l10.7,-9M64.7,70.1l6.8,-12.3M66,50.7l4.3,-13.3M66.6,30.8l2.9,-13.7M97.5,250.8l3.1,-13.7M96.7,230.6l4.7,-13.2M95.2,209.8l7.8,-11.6M92.9,187.2l12.4,-6.5M92.2,163.2l13.9,1.7M92.7,141.2l12.8,5.7M92.7,121.2l12.8,5.7M92.2,103.2l13.9,1.7M92.9,87.2l12.4,-6.5M95.2,69.8l7.8,-11.6M96.7,50.6l4.7,-13.2M97.5,30.8l3.1,-13.7M128.4,250.8l3.3,-13.6M127.5,230.5l5.3,-13M125.6,209.3l9.1,-10.6M123.2,185.4l13.7,-2.8M123.7,161.2l12.8,5.7M124.5,139.7l11.1,8.5M124.5,119.7l11.1,8.5M123.7,101.2l12.8,5.7M123.2,85.4l13.7,-2.8M125.6,69.3l9.1,-10.6M127.5,50.5l5.3,-13M128.4,30.8l3.3,-13.6M159.3,250.8l3.6,-13.5M158.1,230.3l5.9,-12.7M155.8,208.5l10.7,-9M154.2,183.2l13.9,1.7M155.5,159.7l11.1,8.5M156.4,138.8l9.5,10.3M156.4,118.8l9.5,10.3M155.5,99.7l11.1,8.5M154.2,83.2l13.9,1.7M155.8,68.5l10.7,-9M158.1,50.3l5.9,-12.7M159.3,30.8l3.6,-13.5M190.1,250.7l3.9,-13.4M188.7,230.1l6.8,-12.3M185.9,207.2l12.4,-6.5M185.7,181.2l12.8,5.7M187.4,158.8l9.5,10.3M188.1,138.3l8.1,11.4M188.1,118.3l8.1,11.4M187.4,98.8l9.5,10.3M185.7,81.2l12.8,5.7M185.9,67.2l12.4,-6.5M188.7,50.1l6.8,-12.3M190.1,30.7l3.9,-13.4M221,250.7l4.3,-13.3M219.2,229.8l7.8,-11.6M216.2,205.4l13.7,-2.8M217.5,179.7l11.1,8.5M219.1,158.3l8.1,11.4M219.6,137.9l7,12.1M219.6,117.9l7,12.1M219.1,98.3l8.1,11.4M217.5,79.7l11.1,8.5M216.2,65.4l13.7,-2.8M219.2,49.8l7.8,-11.6M221,30.7l4.3,-13.3M251.7,250.6l4.7,-13.2M249.6,229.3l9.1,-10.6M247.2,203.2l13.9,1.7M249.4,178.8l9.5,10.3M250.6,157.9l7,12.1M251,137.7l6.1,12.6M251,117.7l6.1,12.6M250.6,97.9l7,12.1M249.4,78.8l9.5,10.3M247.2,63.2l13.9,1.7M249.6,49.3l9.1,-10.6M251.7,30.6l4.7,-13.2M282.5,250.5l5.3,-13M279.8,228.5l10.7,-9M278.7,201.2l12.8,5.7M281.1,178.3l8.1,11.4M282,157.7l6.1,12.6M282.4,137.5l5.4,12.9M282.4,117.5l5.4,12.9M282,97.7l6.1,12.6M281.1,78.3l8.1,11.4M278.7,61.2l12.8,5.7M279.8,48.5l10.7,-9M282.5,30.5l5.3,-13M309.9,227.2l12.4,-6.5M310.5,199.7l11.1,8.5M312.6,177.9l7,12.1M313.4,157.5l5.4,12.9M313.7,137.4l4.9,13.1M313.7,117.4l4.9,13.1M313.4,97.5l5.4,12.9M312.6,77.9l7,12.1M310.5,59.7l11.1,8.5M309.9,47.2l12.4,-6.5M340.2,225.4l13.7,-2.8M342.4,198.8l9.5,10.3M344,177.7l6.1,12.6M344.7,157.4l4.9,13.1M344.9,137.4l4.4,13.3M344.9,117.4l4.4,13.3M344.7,97.4l4.9,13.1M344,77.7l6.1,12.6M342.4,58.8l9.5,10.3M340.2,45.4l13.7,-2.8M371.2,223.2l13.9,1.7M374.1,198.3l8.1,11.4M375.4,177.5l5.4,12.9M375.9,157.4l4.4,13.3M376.1,137.3l4,13.4M376.1,117.3l4,13.4M375.9,97.4l4.4,13.3M375.4,77.5l5.4,12.9M374.1,58.3l8.1,11.4M371.2,43.2l13.9,1.7" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.1"/><path d="M52.6,134L53.1,130.4L54,128L55.3,125.6L58.2,122L65.2,116L74.9,110L84.7,105.2L99.5,99.2L117.1,93.2L137.5,87.2L160.6,81.2L181.2,76.4L209.3,70.4L240.3,64.4L274.1,58.4L310.6,52.4L392.1,40.4" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2.2" stroke-linejoin="round" stroke-dasharray="6 4"/><path d="M52.6,134L53.1,137.6L54,140L56.2,143.6L58.2,146L65.2,152L74.9,158L87.5,164L99.5,168.8L117.1,174.8L137.5,180.8L160.6,186.8L186.6,192.8L215.3,198.8L246.8,204.8L281.2,210.8L318.3,216.8L392.1,227.6" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2.2" stroke-linejoin="round" stroke-dasharray="6 4"/><path d="M52.6,94L62.6,86.9L70.8,79.7L77.7,71.7L83.7,62.9L88.7,52.8L93.1,41.2L96.9,27.8L100.2,12.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.6" cy="94" r="4" fill="var(--fig-rouge, #dc2626)"/><path d="M52.6,114L60.1,113L67.4,112.5L74.3,112.6L81,113.1L87.4,114.1L93.7,115.7L99.8,117.7L105.9,120.3L115.4,125.6L125.4,132.5L134.8,140.1L160.3,161.9L168.5,168.2L176.3,173.6L185.4,179.2L194.9,184L204.9,188.4L216,192.3L228.3,196L242.6,199.7L279.4,207.4L331.4,216.4L393.6,225.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.6" cy="114" r="4" fill="var(--fig-bleu, #2563eb)"/><path d="M52.6,174L57.9,171L63.7,168.5L69.8,166.6L76.4,165.3L83.4,164.6L90.7,164.5L98.5,164.9L106.9,166L118.3,168.1L131.5,171.3L179.8,184.9L202.9,191.1L244.8,200.6L276.2,206.9L311.5,213.1L350.7,219.5L393.6,225.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.6" cy="174" r="4" fill="var(--fig-bleu, #2563eb)"/><path d="M52.6,230L56.9,216.3L62,204.7L67.9,195.2L71.2,191.2L74.7,187.6L78.5,184.4L82.6,181.6L86.9,179.3L91.5,177.4L96.4,175.9L101.7,174.9L113.2,173.9L120.3,174.1L128,174.7L145.9,177.7L161.3,181.1L224.5,196.3L250.7,201.9L278.7,207.3L332.2,216.5L393.6,225.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.6" cy="230" r="4" fill="var(--fig-bleu, #2563eb)"/><text x="408.2" y="127" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">t</text><text x="38.6" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">x</text><text x="334.7" y="29.2" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-orange, #b45309)">x = √t</text><text x="334.7" y="246" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-orange, #b45309)">x = −√t</text></svg>

Sur la figure, la solution partie de $x(0) = 1$ passe au-dessus du piège : elle explose. Le seuil est voisin de $x(0) = 0{,}729$ (calcul numérique).

:::attention Le sens du temps
Le théorème parle de l'**avenir** ($t \ge t_0$). Pour le passé, les inégalités sur les dérivées changent de sens.
:::

:::question La fonction $v = 1$ est-elle une barrière pour $x' = \cos(t)\,(1 - x)$ ? De quel type ?
$f(t, 1) = 0 = v'$ : $v = 1$ est une solution. C'est donc une barrière des deux côtés, pour l'avenir comme pour le passé. Une solution qui part au-dessous de $1$ y reste.
:::`
      },
      {
        title: r`6. Équations autonomes $x' = f(x)$ : tout lire sur une droite`,
        content: r`Une équation est **autonome** si $t$ n'apparaît pas dans le second membre. Si $x(t)$ est solution, $x(t + c)$ l'est aussi : seul compte le point de départ, pas l'instant. On suppose $f : \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^1$.

:::definition Équilibre
Un **équilibre** est un réel $a$ tel que $f(a) = 0$. La fonction constante $x = a$ est alors solution.
:::

:::theoreme Comportement des solutions
Soit $x$ une solution maximale non constante de $x' = f(x)$, sur $]T_- ; T_+[$.
1. $f(x(t))$ ne s'annule jamais : $x$ est **strictement monotone**.
2. Si $x$ est bornée sur $[t_0 ; T_+[$, alors $T_+ = +\infty$ et $x(t)$ tend vers un **équilibre**.
:::

:::demonstration
1. Si $f(x(t_1)) = 0$, le nombre $a = x(t_1)$ est un équilibre, et $x$ coïncide en $t_1$ avec la solution constante $a$. Par unicité, $x$ est constante : exclu. Donc $x' = f(x)$ garde un signe constant.
2. $x$ reste dans un compact, donc $T_+ = +\infty$. Monotone et bornée, elle a une limite finie $\ell$. Alors $x'(t) \to f(\ell)$.
3. Si $f(\ell) > 0$, on aurait $x' \ge \frac{f(\ell)}{2}$ à partir d'un certain instant, et $x$ tendrait vers $+\infty$. De même si $f(\ell) < 0$. Donc $f(\ell) = 0$.
:::

:::methode Tracer la ligne de phase
1. Placer les équilibres sur une droite.
2. Entre deux équilibres, mettre une flèche vers les grandes valeurs si $f > 0$, vers les petites si $f < 0$.
3. Lire : une solution suit la flèche et tend vers l'équilibre suivant, ou vers $\pm\infty$ s'il n'y en a plus.
:::

On considère un équilibre isolé, c'est-à-dire sans autre équilibre tout près. Si les deux flèches voisines pointent vers lui, il attire les solutions : il est **stable**. Si au moins une flèche s'éloigne, il est **instable**. (Les définitions précises sont à la partie 8.) La dérivée permet souvent de conclure sans dessin.

| $f'(a)$ | Près de $a$ | L'équilibre est |
|:---:|:---|:---|
| $f'(a) < 0$ | flèches vers $a$ | stable : les solutions voisines tendent vers $a$ |
| $f'(a) > 0$ | flèches qui s'éloignent de $a$ | instable |
| $f'(a) = 0$ | tout est possible | à étudier avec le signe de $f$ |

:::exemple Modèle logistique
$x' = rx\left(1 - \frac{x}{K}\right)$, avec $r, K > 0$ : la croissance ralentit quand la population $x$ approche de la capacité $K$ du milieu. Équilibres : $0$ et $K$, avec $f'(0) = r > 0$ et $f'(K) = -r < 0$. Toute population de départ $x(0) > 0$ tend vers $K$. La formule exacte est au chapitre L2-EDO.
:::

Beaucoup d'espèces disparaissent quand elles sont trop peu nombreuses : les individus ne se rencontrent plus. C'est l'**effet Allee**.

:::exemple Modèle avec effet Allee
Soit $0 < A < K$ et
$$x' = rx\left(\frac{x}{A} - 1\right)\left(1 - \frac{x}{K}\right).$$
Équilibres : $0$, $A$ et $K$. On calcule $f'(0) = -r < 0$, $f'(A) = r\left(1 - \frac{A}{K}\right) > 0$ et $f'(K) = -r\left(\frac{K}{A} - 1\right) < 0$.
• Si $0 < x(0) < A$, la population s'éteint : $x(t) \to 0$.
• Si $x(0) > A$, elle survit : $x(t) \to K$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 240" width="420" height="240" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="À gauche, ligne de phase verticale du modèle avec effet Allee : équilibres 0, A et K ; flèches vers le bas entre 0 et A, vers le haut entre A et K, vers le bas au-dessus de K. À droite, les solutions en fonction du temps : parties au-dessous de A, elles tendent vers 0 ; parties au-dessus de A, elles tendent vers K." xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="221.5" x2="40" y2="8" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><line x1="96" y1="214" x2="402.8" y2="214" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="96" y1="164" x2="402.8" y2="164" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="6 4"/><line x1="96" y1="64" x2="402.8" y2="64" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="96" y1="220" x2="96" y2="8" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><path d="M96,14L99.2,24.4L103,33L107.6,40.1L113,46.1L119.3,50.8L126.9,54.7L135.8,57.7L146.5,60L157,61.4L169.6,62.4L204.1,63.6L256.1,63.9L397.6,64" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M96,101.5L108.8,93L118.8,86.9L128.2,81.9L137.3,77.7L146.8,74.2L156.5,71.4L167,69.2L178.4,67.4L202.3,65.4L235,64.4L282.9,64.1L397.6,64" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M96,139L114.1,131.6L131.7,122.5L147.1,113.1L178.7,92.1L193.6,83.4L201.5,79.6L209.2,76.3L217,73.6L225.2,71.3L235.9,69.1L247.7,67.3L261.1,66L276.8,65.1L317.3,64.2L397.6,64" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M96,159L128.3,156.3L155.9,152.7L180.1,148.1L191.2,145.3L201.7,142.3L212.1,138.8L222.3,134.8L232.1,130.4L241.9,125.5L259.8,114.9L289,95.4L300,88.6L311.8,82L323.3,76.9L330.6,74.2L338.2,72L354.6,68.5L373.6,66.3L397.6,64.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M96,169L138.7,172.3L177.8,176.9L217.8,183.3L290.3,197.5L321.4,202.9L339.8,205.5L358.2,207.6L377.3,209.3L397.6,210.7" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><path d="M96,189L138.3,197.4L166.5,202.4L194.3,206.2L222.9,209.1L254.4,211.2L291.1,212.5L336.2,213.4L397.6,213.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><path d="M40,41 L34.8,29.1 L45.3,29.1 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M40,107 L45.3,118.9 L34.8,118.9 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M40,196 L34.8,184.1 L45.3,184.1 Z" fill="var(--fig-rouge, #dc2626)"/><circle cx="40" cy="214" r="5" fill="var(--fig-vert, #047857)"/><circle cx="40" cy="164" r="4.5" fill="var(--bg-card, #ffffff)" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><circle cx="40" cy="64" r="5" fill="var(--fig-vert, #047857)"/><text x="28" y="219" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">0</text><text x="28" y="169" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">A</text><text x="28" y="69" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">K</text><text x="402.8" y="231" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">t</text><text x="103" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">x</text><text x="257.2" y="232" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-rouge, #dc2626)">extinction</text><text x="306.6" y="56" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-bleu, #2563eb)">capacité K</text><text x="324.8" y="156" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-orange, #b45309)">seuil A</text></svg>

Le nombre $A$ est un **seuil** : deux populations très proches, de part et d'autre de $A$, ont des destins opposés.

:::question Une solution du modèle logistique partie de $\frac{K}{2}$ atteint-elle $K$ en temps fini ?
Non. La constante $K$ est une solution. Si une autre solution prenait la valeur $K$, elle serait égale à $K$ partout, par unicité. Elle s'approche de $K$ sans jamais l'atteindre.
:::`
      },
      {
        title: r`7. Systèmes linéaires plans : nœud, col, foyer ou centre ?`,
        content: r`En dimension $2$, on observe le mouvement du point $X(t) = (x(t), y(t))$ dans le plan. La courbe qu'il décrit s'appelle une **orbite** ou une trajectoire. L'ensemble des orbites, avec leur sens, est le **portrait de phase**.

**Rappel (L2-EDO).** Si $A$ est une matrice constante, la solution de $X' = AX$ est $X(t) = e^{tA}X(0)$. Une valeur propre $\lambda$ de vecteur propre $V$ donne la solution $e^{\lambda t}V$. On ne refait pas ces calculs : on cherche la **forme** des orbites.

:::definition Trace et déterminant
Pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ réelle, on note $\tau = a + d$ et $\delta = ad - bc$. Les valeurs propres sont les racines de $\lambda^2 - \tau\lambda + \delta$.

(Dans les parties 2 et 3, $\tau$ était une durée ou un instant. À partir d'ici, c'est toujours la trace.)
:::

:::theoreme Classification, quand $\delta \neq 0$
L'origine est le seul équilibre. Sa nature est donnée par le tableau.
:::

| Condition | Valeurs propres | Nature |
|:---|:---|:---|
| $\delta < 0$ | réelles, de signes contraires | **col** |
| $\delta > 0$, $\tau^2 \ge 4\delta$ | réelles, de même signe | **nœud** |
| $0 < \tau^2 < 4\delta$ | $\alpha \pm i\beta$, $\alpha = \frac{\tau}{2} \neq 0$ | **foyer** |
| $\delta > 0$, $\tau = 0$ | $\pm i\beta$ | **centre** |

Un nœud ou un foyer est **stable** si $\tau < 0$, instable si $\tau > 0$. Un col est toujours instable.

:::demonstration
1. Le discriminant est $\tau^2 - 4\delta$. S'il est positif ou nul, les valeurs propres sont réelles, de produit $\delta$ et de somme $\tau$. Leurs signes se lisent donc sur $\delta$, puis sur $\tau$.
2. S'il est strictement négatif, elles valent $\alpha \pm i\beta$ avec $\alpha = \frac{\tau}{2}$ et $\beta \neq 0$. Dans une base convenable, $e^{tA}$ est la rotation d'angle $\beta t$ suivie de l'homothétie de rapport $e^{\alpha t}$.
3. Si $\alpha < 0$, l'orbite est une spirale qui s'enroule vers l'origine. Si $\alpha > 0$, elle s'en éloigne. Si $\alpha = 0$, c'est une ellipse.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 458" width="420" height="458" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre portraits de phase. Nœud stable : toutes les trajectoires vont vers l'origine, tangentes à la droite y = x, sauf celles portées par la droite y = −x. Col : on s'éloigne le long de y = x, on se rapproche le long de y = −x, les autres trajectoires arrivent en longeant y = −x et repartent en longeant y = x. Foyer stable : spirales qui s'enroulent vers l'origine dans le sens direct. Centre : ellipses parcourues dans le sens direct." xmlns="http://www.w3.org/2000/svg"><rect x="10" y="24" width="190" height="190" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="10" y1="119" x2="200" y2="119" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="105" y1="214" x2="105" y2="24" stroke="var(--text-muted, #64748b)" stroke-width="1"/><text x="105" y="16" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Nœud stable</text><line x1="10" y1="214" x2="200" y2="24" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><path d="M161.8,62.2 L165.9,51.8 L172.2,58.1 Z" fill="var(--fig-rouge, #dc2626)"/><path d="M48.2,175.8 L44.1,186.2 L37.8,179.9 Z" fill="var(--fig-rouge, #dc2626)"/><line x1="10" y1="24" x2="200" y2="214" stroke="var(--fig-vert, #047857)" stroke-width="2"/><path d="M161.8,175.8 L172.2,179.9 L165.9,186.2 Z" fill="var(--fig-vert, #047857)"/><path d="M48.2,62.2 L37.8,58.1 L44.1,51.8 Z" fill="var(--fig-vert, #047857)"/><path d="M197.7,64.7L184.2,69.3L171.1,74.6L158.6,80.5L146.7,87L135.4,94L124.8,101.7L114.7,110L105.2,118.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M168.7,75.6 L175,68.9 L178,75.8 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M12.3,173.3L25.8,168.7L38.9,163.4L51.4,157.5L63.3,151L74.6,144L85.2,136.3L95.3,128L104.8,119.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M41.3,162.4 L35,169.1 L32,162.2 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M159.3,26.3L154.7,39.8L149.4,52.9L143.5,65.4L137,77.3L130,88.6L122.3,99.2L114,109.3L105.2,118.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M148.4,55.3 L148.2,46 L155.1,49 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M50.7,211.7L55.3,198.2L60.6,185.1L66.5,172.6L73,160.7L80,149.4L87.7,138.8L96,128.7L104.8,119.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M61.6,182.7 L61.8,192 L54.9,189 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M197.7,141.6L180,132.6L163.9,125.2L149.6,119.7L137.1,115.9L126.4,114L121.7,113.7L117.5,113.8L113.7,114.4L110.4,115.5L107.5,117L105.1,118.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M169.8,127.7 L179.1,127.9 L175.9,134.7 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M12.3,96.4L30,105.4L46.1,112.8L60.4,118.3L72.9,122.1L83.6,124L88.3,124.3L92.5,124.2L96.3,123.6L99.6,122.5L102.5,121L104.9,119.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M40.2,110.3 L30.9,110.1 L34.1,103.3 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M82.4,26.3L91.4,44L98.8,60.1L104.3,74.4L108.1,86.9L110,97.6L110.3,102.3L110.2,106.5L109.6,110.3L108.5,113.6L107,116.5L105.1,118.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M96.3,54.2 L89.3,48.1 L96.1,44.9 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M127.6,211.7L118.6,194L111.2,177.9L105.7,163.6L101.9,151.1L100,140.4L99.7,135.7L99.8,131.5L100.4,127.7L101.5,124.4L103,121.5L104.9,119.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M113.7,183.8 L120.7,189.9 L113.9,193.1 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M197.7,191.4L159.2,157.9L130.9,134.7L120.6,126.9L112.8,121.7L107.6,119L106,118.7L105,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M174.4,170.9 L183.2,173.7 L178.3,179.3 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M12.3,46.6L50.8,80.1L79.1,103.3L89.4,111.1L97.2,116.3L102.4,119L104,119.3L105,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M35.6,67.1 L26.8,64.3 L31.7,58.7 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M32.6,26.3L66.1,64.8L89.3,93.1L97.1,103.4L102.3,111.2L105,116.4L105.3,118L105,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M53.1,49.6 L44.7,45.7 L50.3,40.8 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M177.4,211.7L143.9,173.2L120.7,144.9L112.9,134.6L107.7,126.8L105,121.6L104.7,120L105,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M156.9,188.4 L165.3,192.3 L159.7,197.2 Z" fill="var(--fig-bleu, #2563eb)"/><circle cx="105" cy="119" r="4" fill="var(--text-main, #0f172a)"/><rect x="220" y="24" width="190" height="190" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="220" y1="119" x2="410" y2="119" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="315" y1="214" x2="315" y2="24" stroke="var(--text-muted, #64748b)" stroke-width="1"/><text x="315" y="16" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Col</text><line x1="220" y1="214" x2="410" y2="24" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><path d="M380.3,53.7 L376.3,64.1 L369.9,57.7 Z" fill="var(--fig-rouge, #dc2626)"/><path d="M249.7,184.3 L253.7,173.9 L260.1,180.3 Z" fill="var(--fig-rouge, #dc2626)"/><line x1="220" y1="24" x2="410" y2="214" stroke="var(--fig-vert, #047857)" stroke-width="2"/><path d="M371.8,175.8 L382.2,179.9 L375.9,186.2 Z" fill="var(--fig-vert, #047857)"/><path d="M258.2,62.2 L247.8,58.1 L254.1,51.8 Z" fill="var(--fig-vert, #047857)"/><path d="M410,211.4L404.8,205.7L400,200.2L395.5,195L391.4,190L387.6,185.2L384.2,180.5L381.1,176L378.5,171.5L376.2,167L374.3,162.6L372.8,158L371.9,153.3L371.4,148.5L371.6,143.3L372.4,137.8L374,131.7L376.5,125.1L380,117.6L384.7,109.2L390.8,99.6L398.5,88.6L408.2,75.8L409.1,74.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M373.8,131.9 L375.4,141.6 L368,139.8 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M410,200L406.3,193.5L403.1,187L400.5,180.5L398.6,173.8L397.4,167L397,159.8L397.5,152.1L399,143.9L401.7,134.9L405.6,124.9L409.6,116.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M400,139.8 L401.6,149.4 L394.2,147.7 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M407.4,214L401.7,208.8L396.2,204L391,199.5L386,195.4L381.2,191.6L376.5,188.2L372,185.1L367.5,182.5L363,180.2L358.6,178.3L354,176.8L349.3,175.9L344.5,175.4L339.3,175.6L333.8,176.4L327.7,178L321.1,180.5L313.6,184L305.2,188.7L295.6,194.8L284.6,202.5L271.8,212.2L270.7,213.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M327.9,177.8 L335.8,172 L337.6,179.4 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M396,214L389.5,210.3L383,207.1L376.5,204.5L369.8,202.6L363,201.4L355.8,201L348.1,201.5L339.9,203L330.9,205.7L320.9,209.6L312.7,213.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M335.8,204 L343.7,198.2 L345.4,205.6 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M222.6,24L228.3,29.2L233.8,34L239,38.5L244,42.6L248.8,46.4L253.5,49.8L258,52.9L262.5,55.5L267,57.8L271.4,59.7L276,61.2L280.7,62.1L285.5,62.6L290.7,62.4L296.2,61.6L302.3,60L308.9,57.5L316.4,54L324.8,49.3L334.4,43.2L345.4,35.5L358.2,25.8L359.3,24.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M302.1,60.2 L294.2,66 L292.4,58.6 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M234,24L240.5,27.7L247,30.9L253.5,33.5L260.2,35.4L267,36.6L274.2,37L281.9,36.5L290.1,35L299.1,32.3L309.1,28.4L317.3,24.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M294.2,34 L286.3,39.8 L284.6,32.4 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M220,26.6L225.2,32.3L230,37.8L234.5,43L238.6,48L242.4,52.8L245.8,57.5L248.9,62L251.5,66.5L253.8,71L255.7,75.4L257.2,80L258.1,84.7L258.6,89.5L258.4,94.7L257.6,100.2L256,106.3L253.5,112.9L250,120.4L245.3,128.8L239.2,138.4L231.5,149.4L221.8,162.2L220.9,163.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M256.2,106.1 L254.6,96.4 L262,98.2 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M220,38L223.7,44.5L226.9,51L229.5,57.5L231.4,64.2L232.6,71L233,78.2L232.5,85.9L231,94.1L228.3,103.1L224.4,113.1L220.4,121.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M230,98.2 L228.4,88.6 L235.8,90.3 Z" fill="var(--fig-bleu, #2563eb)"/><circle cx="315" cy="119" r="4" fill="var(--text-main, #0f172a)"/><rect x="10" y="248" width="190" height="190" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="10" y1="343" x2="200" y2="343" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="105" y1="438" x2="105" y2="248" stroke="var(--text-muted, #64748b)" stroke-width="1"/><text x="105" y="240" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Foyer stable</text><path d="M195.5,343L193.5,336.3L191.1,329.8L188.3,323.7L184.9,317.8L181.2,312.2L177,306.9L172.5,302L167.6,297.6L162.3,293.5L156.9,290L151.1,287L145.1,284.4L138.9,282.4L132.7,281.1L126.4,280.2L120.2,280L110.3,280.8L100.8,283.1L91.9,286.8L83.8,291.9L76.7,298.1L70.8,305.4L66.4,313.5L63.6,322L62.6,329L62.6,335.8L63.7,342.6L65.8,349L68.8,354.9L72.8,360.2L77.6,364.6L82.9,368L87.5,370L92.2,371.2L97,371.7L101.8,371.5L106.5,370.4L110.8,368.7L114.7,366.3L118.1,363.3L120.4,360.4L122.2,357.3L123.5,354L124.2,350.6L124.4,347.1L124,343.7L123,340.5L121.5,337.5L117.9,333.4L115.7,331.9L113.3,330.8L110.8,330.1L108.3,329.9L105.7,330.1L103.4,330.8L100.1,332.8L97.7,335.5L96.3,338.9L96.3,342.4L97.1,344.8L98.5,346.7L100.4,348.2L102.6,348.9L104.3,348.9L105.9,348.5L107.3,347.6L108.4,346.4L108.9,345L109,343.6L108.7,342.3L107.9,341.2L106.9,340.5L105.7,340.3L104.6,340.5L103.7,341.1L103.2,342.4L103.5,343.6L104.6,344.2L105.7,343.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9" stroke-linejoin="round"/><path d="M138.3,282.1 L147.6,281.3 L145.2,288.4 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M63.2,341.9 L58.6,333.9 L66.1,333.1 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M14.5,343L16.5,349.7L18.9,356.2L21.7,362.3L25.1,368.2L28.8,373.8L33,379.1L37.5,384L42.4,388.4L47.7,392.5L53.1,396L58.9,399L64.9,401.6L71.1,403.6L77.3,404.9L83.6,405.8L89.8,406L99.7,405.2L109.2,402.9L118.1,399.2L126.2,394.1L133.3,387.9L139.2,380.6L143.6,372.5L146.4,364L147.4,357L147.4,350.2L146.3,343.4L144.2,337L141.2,331.1L137.2,325.8L132.4,321.4L127.1,318L122.5,316L117.8,314.8L113,314.3L108.2,314.5L103.5,315.6L99.2,317.3L95.3,319.7L91.9,322.7L89.6,325.6L87.8,328.7L86.5,332L85.8,335.4L85.6,338.9L86,342.3L87,345.5L88.5,348.5L92.1,352.6L94.3,354.1L96.7,355.2L99.2,355.9L101.7,356.1L104.3,355.9L106.6,355.2L109.9,353.2L112.3,350.5L113.7,347.1L113.7,343.6L112.9,341.2L111.5,339.3L109.6,337.8L107.4,337.1L105.7,337.1L104.1,337.5L102.7,338.4L101.6,339.6L101.1,341L101,342.4L101.3,343.7L102.1,344.8L103.1,345.5L104.3,345.7L105.4,345.5L106.3,344.9L106.8,343.6L106.5,342.4L105.4,341.8L104.3,342.2" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.9" stroke-linejoin="round"/><path d="M71.7,403.9 L62.4,404.7 L64.8,397.6 Z" fill="var(--fig-vert, #047857)"/><path d="M146.8,344.1 L151.4,352.1 L143.9,352.9 Z" fill="var(--fig-vert, #047857)"/><circle cx="105" cy="343" r="4" fill="var(--text-main, #0f172a)"/><rect x="220" y="248" width="190" height="190" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="220" y1="343" x2="410" y2="343" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="315" y1="438" x2="315" y2="248" stroke="var(--text-muted, #64748b)" stroke-width="1"/><text x="315" y="240" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Centre</text><path d="M330.8,343L330.5,336.7L329.6,330.7L328.1,325.1L326,320.3L323.6,316.4L321.5,314.1L318.5,312.1L315.3,311.3L312.2,311.8L309.1,313.6L306.3,316.5L303.9,320.5L301.9,325.3L300.4,330.9L299.5,337L299.2,343.3L299.5,349.6L300.5,355.6L302,361.1L304.1,365.9L306.6,369.8L309.4,372.6L311.7,374L314.8,374.7L318,374.1L321,372.3L323.8,369.4L326.2,365.3L328.2,360.4L329.4,356.3L330.4,350.3L330.8,344.1 Z" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9" stroke-linejoin="round"/><path d="M330.8,338 L334.6,346.5 L327.1,346.5 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M299.2,348 L295.4,339.5 L302.9,339.5 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M345.3,343L344.7,331L343.5,322.2L340.8,311.3L337.2,301.7L332.6,293.7L330.1,290.4L327.4,287.7L324.6,285.5L321.6,283.9L318.7,282.8L315.6,282.4L312.6,282.6L309.6,283.4L306.6,284.7L303.8,286.7L301,289.2L298.4,292.3L294.8,297.8L290.7,306.7L287.6,317.1L285.6,328.5L284.7,340.5L285.1,352.6L286.6,364.3L289.3,375.1L292,382.4L296.4,390.8L298.8,394.3L301.5,397.3L304.3,399.7L307.1,401.5L310.1,402.8L313.1,403.5L316.1,403.6L319.2,403L322.1,401.9L325,400.2L327.8,397.9L330.5,395.1L335.4,387.9L339.4,378.9L342.5,368.4L344.5,357L345.3,345 Z" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9" stroke-linejoin="round"/><path d="M345.3,338 L349.1,346.5 L341.6,346.5 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M284.7,348 L280.9,339.5 L288.4,339.5 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M360.2,343L359.7,329.5L358.8,320.6L357.5,312L355.7,303.6L353.6,295.7L351,288.2L348.1,281.3L344.9,275L341.3,269.4L337.5,264.5L333.5,260.4L329.3,257.1L324.9,254.7L320.5,253.2L315.9,252.5L311.4,252.8L306.9,254L302.5,256L298.3,259L294.1,262.7L290.2,267.3L286.6,272.6L283.2,278.6L280.2,285.3L277.4,292.5L275.1,300.3L273.2,308.5L271.7,317L270.6,325.8L270,334.7L269.8,343.8L270,352.8L270.7,361.7L271.9,370.5L273.5,378.9L275.5,387L277.9,394.7L282.2,405.2L285.4,411.5L289,417L292.8,421.9L296.9,425.9L301.1,429.1L305.5,431.4L309.9,432.9L314.4,433.5L319,433.1L323.4,431.9L327.8,429.8L332.1,426.8L336.2,422.9L340.1,418.3L343.7,412.9L347.1,406.8L351.5,396.5L354,389L356.1,381L357.8,372.6L359,363.9L359.8,355L360.2,346 Z" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9" stroke-linejoin="round"/><path d="M360.2,338 L364,346.5 L356.5,346.5 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M269.8,348 L266,339.5 L273.5,339.5 Z" fill="var(--fig-bleu, #2563eb)"/><circle cx="315" cy="343" r="4" fill="var(--text-main, #0f172a)"/></svg>

:::exemple Les quatre matrices de la figure
• Nœud stable : $\begin{pmatrix} -3 & 1 \\ 1 & -3 \end{pmatrix}$, $\tau = -6$, $\delta = 8$, $\tau^2 = 36 \ge 32$.
• Col : $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, $\delta = -3 < 0$.
• Foyer stable : $\begin{pmatrix} -1 & -4 \\ 4 & -1 \end{pmatrix}$, $\tau = -2$, $\delta = 17$, $\tau^2 = 4 < 68$.
• Centre : $\begin{pmatrix} 0 & -1 \\ 4 & 0 \end{pmatrix}$, $\tau = 0$, $\delta = 4$.
:::

Quelques détails suffisent pour un dessin juste.

:::methode Compléter le dessin
• **Valeurs propres réelles** : tracer les droites propres. On les parcourt vers l'origine si $\lambda < 0$, en s'éloignant si $\lambda > 0$.
• **Nœud stable, $\lambda_1 < \lambda_2 < 0$** : le terme en $e^{\lambda_1t}$ s'éteint le premier. Les orbites arrivent donc tangentes à la droite propre de $\lambda_2$, la plus **lente**, sauf celles portées par la droite propre de $\lambda_1$.
• **Nœud instable, $0 < \lambda_1 < \lambda_2$** : le même dessin, avec les flèches en sens inverse. Les orbites partent tangentes à la droite propre de $\lambda_1$, la plus lente, sauf celles portées par la droite propre de $\lambda_2$.
• **Foyer ou centre** : au point $(1 ; 0)$, la vitesse est $(a ; c)$. On tourne dans le sens direct si $c > 0$, dans le sens horaire si $c < 0$.
:::

Tout se résume dans le plan des couples $(\tau ; \delta)$.

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan de la trace τ (axe horizontal) et du déterminant δ (axe vertical). Sous l'axe horizontal, δ négatif : cols. Au-dessus de la parabole τ² = 4δ : foyers, stables à gauche, instables à droite ; centres sur l'axe vertical, δ positif. Entre la parabole et l'axe horizontal : nœuds, stables à gauche, instables à droite." xmlns="http://www.w3.org/2000/svg"><rect x="16" y="200" width="388" height="54" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.1"/><path d="M16.8,30.7L29.4,52.1L42,72L50.4,84.5L63,102L75.6,118.1L88.2,132.7L100.8,145.9L113.4,157.7L121.8,164.7L134.4,174.1L147,182L159.6,188.5L172.2,193.5L184.8,197.1L197.4,199.3L210,200L222.6,199.3L235.2,197.1L243.6,194.9L256.2,190.3L268.8,184.3L281.4,176.9L294,168L306.6,157.7L319.2,145.9L331.8,132.7L344.4,118.1L357,102L369.6,84.5L378,72L390.6,52.1L403.2,30.7 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1"/><line x1="16" y1="200" x2="404" y2="200" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="210" y1="200" x2="210" y2="254" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="210" y1="200" x2="210" y2="16" stroke="var(--fig-vert, #047857)" stroke-width="3"/><path d="M16.8,30.7L29.4,52.1L42,72L50.4,84.5L63,102L75.6,118.1L88.2,132.7L100.8,145.9L113.4,157.7L121.8,164.7L134.4,174.1L147,182L159.6,188.5L172.2,193.5L184.8,197.1L197.4,199.3L210,200L222.6,199.3L235.2,197.1L243.6,194.9L256.2,190.3L268.8,184.3L281.4,176.9L294,168L306.6,157.7L319.2,145.9L331.8,132.7L344.4,118.1L357,102L369.6,84.5L378,72L390.6,52.1L403.2,30.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M406,200 L395.8,204.5 L395.8,195.5 Z" fill="var(--text-main, #0f172a)"/><path d="M210,10 L214.5,20.2 L205.5,20.2 Z" fill="var(--fig-vert, #047857)"/><text x="398" y="219" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">τ</text><text x="222" y="20" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)">δ</text><text x="110" y="233" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">cols : δ &lt; 0</text><text x="150" y="74" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">foyers</text><text x="150" y="91" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">stables</text><text x="272" y="74" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">foyers</text><text x="272" y="91" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">instables</text><text x="62" y="172" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">nœuds</text><text x="62" y="189" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">stables</text><text x="358" y="172" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">nœuds</text><text x="358" y="189" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">instables</text><text x="222" y="46" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)">centres</text><text x="28" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)">τ² = 4δ</text></svg>

Sur la parabole $\tau^2 = 4\delta$, avec $\delta > 0$, la valeur propre $\lambda = \frac{\tau}{2}$ est **double** et non nulle. L'équilibre est encore un nœud, mais le dessin change.

:::propriete Nœud à valeur propre double
• Si $A = \lambda I_2$, chaque demi-droite issue de l'origine (ce point exclu) est une orbite. Ce portrait s'appelle une **étoile**.
• Sinon, il n'y a qu'**une seule** droite propre. Toutes les orbites, sauf l'équilibre, sont tangentes à cette droite en l'origine.
:::

:::demonstration
1. **Formule.** On pose $N = A - \lambda I_2$. On a $N^2 = 0$ et $e^{tA} = e^{\lambda t}(I_2 + tN)$ (L2-EDO). La solution issue de $X_0 \neq 0$ est donc $X(t) = e^{\lambda t}\big(X_0 + t\,NX_0\big)$.
2. **Si $N = 0$.** $X(t) = e^{\lambda t}X_0$ et $e^{\lambda t}$ prend toutes les valeurs de $]0 ; +\infty[$ : le point parcourt la demi-droite qui passe par $X_0$.
3. **Si $N \neq 0$.** La seule droite propre est $\ker N$. Elle contient $NX_0$, car $N(NX_0) = 0$. Si $NX_0 = 0$, l'orbite est portée par cette droite.
4. **Sinon,** $X(t)$ tend vers l'origine quand $t \to +\infty$ si $\lambda < 0$, quand $t \to -\infty$ si $\lambda > 0$. Pour ces instants, $\frac{1}{t}X_0 + NX_0$ dirige la droite qui joint l'origine à $X(t)$, et tend vers $NX_0$ : l'orbite est tangente à $\ker N$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 224" width="420" height="224" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux portraits de phase d'un nœud stable à valeur propre double. À gauche, une étoile : toutes les demi-droites issues de l'origine sont des trajectoires, parcourues vers l'origine. À droite, une seule droite propre, y = x, parcourue vers l'origine. Les autres trajectoires arrivent à l'origine tangentes à cette droite : par le bas à gauche si elles partent au-dessous de la droite, par le haut à droite si elles partent au-dessus." xmlns="http://www.w3.org/2000/svg"><rect x="10" y="24" width="190" height="190" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="10" y1="119" x2="200" y2="119" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="105" y1="214" x2="105" y2="24" stroke="var(--text-muted, #64748b)" stroke-width="1"/><text x="105" y="16" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Étoile stable</text><line x1="200" y1="93.5" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M157.5,104.9 L165.3,98.9 L167.2,106.3 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="200" y1="24" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M143.5,80.5 L147.1,71.5 L152.5,76.9 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="130.5" y1="24" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M119.1,66.5 L117.7,56.8 L125.1,58.7 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="79.5" y1="24" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M90.9,66.5 L84.9,58.7 L92.3,56.8 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="10" y1="24" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M66.5,80.5 L57.5,76.9 L62.9,71.5 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="10" y1="93.5" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M52.5,104.9 L42.8,106.3 L44.7,98.9 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="10" y1="144.5" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M52.5,133.1 L44.7,139.1 L42.8,131.7 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="10" y1="214" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M66.5,157.5 L62.9,166.5 L57.5,161.1 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="79.5" y1="214" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M90.9,171.5 L92.3,181.2 L84.9,179.3 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="130.5" y1="214" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M119.1,171.5 L125.1,179.3 L117.7,181.2 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="200" y1="214" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M143.5,157.5 L152.5,161.1 L147.1,166.5 Z" fill="var(--fig-bleu, #2563eb)"/><line x1="200" y1="144.5" x2="105" y2="119" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><path d="M157.5,133.1 L167.2,131.7 L165.3,139.1 Z" fill="var(--fig-bleu, #2563eb)"/><circle cx="105" cy="119" r="4" fill="var(--text-main, #0f172a)"/><rect x="220" y="24" width="190" height="190" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="220" y1="119" x2="410" y2="119" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="315" y1="214" x2="315" y2="24" stroke="var(--text-muted, #64748b)" stroke-width="1"/><text x="315" y="16" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Une seule droite propre</text><line x1="220" y1="214" x2="410" y2="24" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><path d="M376.1,57.9 L380,47.7 L386.3,54 Z" fill="var(--fig-rouge, #dc2626)"/><path d="M253.9,180.1 L250,190.3 L243.7,184 Z" fill="var(--fig-rouge, #dc2626)"/><path d="M409.3,82.7L383.3,98.4L361.1,111.1L351.5,116.2L342.7,120.6L335,124.2L328.3,127L322.5,129L317.9,130.1L314.4,130.4L313.1,130.2L312.1,129.8L311.3,129.1L310.9,128.3L310.8,127.2L311,125.9L312.5,122.6L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M361.3,111 L367.3,103.3 L371,109.9 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M220.7,155.3L246.7,139.6L268.9,126.9L278.5,121.8L287.3,117.4L295,113.8L301.7,111L307.5,109L312.1,107.9L315.6,107.6L316.9,107.8L317.9,108.2L318.7,108.9L319.1,109.7L319.2,110.8L319,112.1L317.5,115.4L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M268.7,127 L262.7,134.7 L259,128.1 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M409.4,106.8L393.7,115L379.4,122.2L366.3,128.4L354.5,133.6L343.9,137.9L334.4,141.2L326.3,143.5L319.5,144.8L316.4,145L313.8,145L311.5,144.8L309.6,144.3L308.1,143.5L306.8,142.5L306,141.2L305.5,139.6L305.4,137.7L305.7,135.6L306.4,133.3L307.4,130.7L310.7,124.8L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M368.3,127.5 L374.8,120.2 L378,127.1 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M220.6,131.2L236.3,123L250.6,115.8L263.7,109.6L275.5,104.4L286.1,100.1L295.6,96.8L303.7,94.5L310.5,93.2L313.6,93L316.2,93L318.5,93.2L320.4,93.7L321.9,94.5L323.2,95.5L324,96.8L324.5,98.4L324.6,100.3L324.3,102.4L323.6,104.7L322.6,107.3L319.3,113.2L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M261.7,110.5 L255.2,117.8 L252,110.9 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M409.1,139.6L390.6,147.7L373.9,154.4L358.9,159.9L345.3,164.2L333.3,167.2L323.1,169L318.6,169.4L314.4,169.5L310.7,169.3L307.4,168.8L304.5,167.9L302,166.8L300,165.2L298.4,163.4L297.3,161.2L296.6,158.8L296.4,156L296.7,152.9L297.4,149.4L298.7,145.6L300.4,141.5L302.5,137.2L305.2,132.5L308.3,127.8L311.8,123L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M364.6,157.9 L371.7,151.2 L374.3,158.4 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M220.9,98.4L239.4,90.3L256.1,83.6L271.1,78.1L284.7,73.8L296.7,70.8L306.9,69L311.4,68.6L315.6,68.5L319.3,68.7L322.6,69.2L325.5,70.1L328,71.2L330,72.8L331.6,74.6L332.7,76.8L333.4,79.2L333.6,82L333.3,85.1L332.6,88.6L331.3,92.4L329.6,96.5L327.5,100.8L324.8,105.5L321.7,110.2L318.2,115L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M265.4,80.1 L258.3,86.8 L255.7,79.6 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M409.3,178.3L387.7,186.1L368.1,192.4L359,194.9L350.5,197.1L342.4,198.9L334.8,200.3L327.8,201.3L321.3,201.9L315.3,202.1L309.8,201.9L304.9,201.4L300.5,200.4L296.5,199.1L293.2,197.3L290.3,195.1L288,192.5L286.3,189.6L285.1,186.1L284.5,182.3L284.5,178.1L285,173.6L286.2,168.6L287.9,163.2L290.3,157.4L293.2,151.3L296.7,144.9L300.9,138.2L305.5,131.4L310.4,124.6L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M344.9,198.4 L352.8,192.7 L354.6,200.1 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M220.7,59.7L242.3,51.9L261.9,45.6L271,43.1L279.5,40.9L287.6,39.1L295.2,37.7L302.2,36.7L308.7,36.1L314.7,35.9L320.2,36.1L325.1,36.6L329.5,37.6L333.5,38.9L336.8,40.7L339.7,42.9L342,45.5L343.7,48.4L344.9,51.9L345.5,55.7L345.5,59.9L345,64.4L343.8,69.4L342.1,74.8L339.7,80.6L336.8,86.7L333.3,93.1L329.1,99.8L324.5,106.6L319.6,113.4L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M285.1,39.6 L277.2,45.3 L275.4,37.9 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M303.6,213.1L297.5,211.7L292.4,209.7L290.2,208.4L288.2,207L286.3,205.4L284.8,203.7L283.4,201.8L282.3,199.7L281.4,197.5L280.7,195.1L280.3,192.6L280.1,189.8L280.4,184L281.6,177.4L283.9,170.2L287,162.4L291.1,154.1L296.2,145.2L302.1,136L308.7,126.8L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M279.9,186.7 L284.3,195.4 L276.7,195.9 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M326.4,25L332.5,26.3L337.6,28.3L339.8,29.6L341.8,31L343.7,32.6L345.2,34.3L346.6,36.2L347.7,38.3L348.6,40.5L349.3,42.9L349.7,45.4L349.9,48.2L349.6,54L348.4,60.6L346.1,67.8L343,75.6L338.9,83.9L333.8,92.8L327.9,102L321.3,111.2L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M350.1,51.3 L345.7,42.6 L353.3,42.1 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M258,213.1L262.1,202.4L267.3,191.1L273.4,179.4L280.4,167.2L288.5,154.5L297.3,141.7L306.6,129.2L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M275.8,174.9 L274.8,184.6 L268.2,181 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M372,25L367.9,35.6L362.7,46.9L356.6,58.6L349.6,70.8L341.5,83.5L332.7,96.3L323.4,108.8L315,119" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M354.2,63.1 L355.2,53.4 L361.8,57 Z" fill="var(--fig-bleu, #2563eb)"/><circle cx="315" cy="119" r="4" fill="var(--text-main, #0f172a)"/></svg>

:::exemple La matrice de droite sur la figure
$A = \begin{pmatrix} -2 & 1 \\ -1 & 0 \end{pmatrix}$ : $\tau = -2$ et $\delta = 1$, donc $\tau^2 = 4\delta$ et $\lambda = -1$ est double. On calcule $N = A + I_2 = \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix}$, puis
$$\begin{aligned}e^{tA} &= e^{-t}(I_2 + tN) \\ &= e^{-t}\begin{pmatrix} 1 - t & t \\ -t & 1 + t \end{pmatrix}.\end{aligned}$$
La seule droite propre est $\ker N$, d'équation $y = x$ : toutes les orbites arrivent à l'origine tangentes à cette droite.
:::

:::propriete Quand tout revient à l'origine
Toutes les solutions de $X' = AX$ tendent vers $0$ en $+\infty$ si et seulement si $\tau < 0$ et $\delta > 0$. En dimension quelconque, la condition est que toutes les valeurs propres aient une partie réelle **strictement négative**.
:::

:::remarque Si $\delta = 0$
$0$ est valeur propre : il y a toute une droite d'équilibres (ou tout le plan si $A = 0$).
:::

:::question Quelle est la nature de l'origine pour $x' = x - 5y$, $y' = x - y$ ? Dans quel sens tourne-t-on ?
$\tau = 0$ et $\delta = -1 + 5 = 4 > 0$ : c'est un centre, les orbites sont des ellipses. Ici $c = 1 > 0$ : on tourne dans le sens direct.
:::`
      },
      {
        title: r`8. Stabilité d'un équilibre : linéariser, ou trouver une énergie`,
        content: r`On étudie un système autonome $x' = f(x)$, avec $f : \Omega \to \mathbb{R}^n$ de classe $\mathcal{C}^1$ sur un ouvert $\Omega$, et un équilibre $a$, c'est-à-dire un point où $f(a) = 0$. Si on s'écarte un peu de $a$, que se passe-t-il ?

:::definition Stable, asymptotiquement stable
• $a$ est **stable** si on reste aussi près de $a$ qu'on veut, pourvu qu'on parte assez près : pour tout $\varepsilon > 0$, il existe $\eta > 0$ tel que $\|x(0) - a\| \le \eta$ entraîne que $x$ est définie sur $[0 ; +\infty[$ et que $\|x(t) - a\| \le \varepsilon$ pour tout $t \ge 0$.
• $a$ est **asymptotiquement stable** s'il est stable **et** si toute solution partie assez près de $a$ tend vers $a$.
• $a$ est **instable** s'il n'est pas stable.
:::

:::exemple
Pour $X' = AX$ : un nœud stable et un foyer stable sont asymptotiquement stables. Un centre est stable, mais pas asymptotiquement : on tourne autour de l'origine sans s'en approcher. Un col est instable.
:::

:::idee Linéariser
Près de $a$, $f(a + h) = Df(a)h + o(\|h\|)$, où $Df(a)$ est la **matrice jacobienne** en $a$. On remplace donc le système par le système linéaire $h' = Df(a)h$. C'est le **système linéarisé** en $a$, ou simplement le **linéarisé**.
:::

:::theoreme Stabilité par linéarisation (admis)
Soit $f$ de classe $\mathcal{C}^1$ et $f(a) = 0$.
• Si **toutes** les valeurs propres de $Df(a)$ ont une partie réelle **strictement négative**, $a$ est asymptotiquement stable.
• Si **au moins une** valeur propre de $Df(a)$ a une partie réelle **strictement positive**, $a$ est instable.
:::

En dimension $2$, le premier cas s'écrit $\tau < 0$ et $\delta > 0$. Si $\delta < 0$, ou si $\tau > 0$, l'équilibre est instable.

:::exemple Pendule amorti
$x' = y$, $y' = -\sin x - ky$, avec $k > 0$. La jacobienne est $\begin{pmatrix} 0 & 1 \\ -\cos x & -k \end{pmatrix}$.
• En $(0 ; 0)$, position basse : $\tau = -k < 0$ et $\delta = 1 > 0$. L'équilibre est asymptotiquement stable.
• En $(\pi ; 0)$, position haute : $\delta = -1 < 0$. L'équilibre est instable.
:::

:::attention Le cas qui ne conclut pas
Si aucune partie réelle n'est strictement positive, mais que l'une est **nulle**, le théorème ne dit rien. C'est ce qui arrive quand le linéarisé est un centre.
:::

:::contre-exemple Un même linéarisé, trois comportements
Soit $x' = -y + \varepsilon x(x^2 + y^2)$ et $y' = x + \varepsilon y(x^2 + y^2)$. Le linéarisé en $(0 ; 0)$ est un centre pour tout $\varepsilon$. Avec $\rho = x^2 + y^2$, on calcule $\rho' = 2xx' + 2yy' = 2\varepsilon\rho^2$.
• $\varepsilon = -1$ : $\rho$ tend vers $0$, l'origine est asymptotiquement stable.
• $\varepsilon = 0$ : $\rho$ est constant, l'origine est stable.
• $\varepsilon = 1$ : $\rho$ augmente et explose, l'origine est instable.
:::

Dans ce cas, on cherche une quantité qui diminue le long des solutions, comme l'énergie d'un système qui frotte.

:::theoreme Fonctions de Liapounov
Soit $V$ une fonction à valeurs réelles, de classe $\mathcal{C}^1$ sur un voisinage ouvert $W \subset \Omega$ de $a$, avec $V(a) = 0$ et $V(x) > 0$ pour $x \neq a$. On note $\dot{V}(x) = \langle \nabla V(x), f(x) \rangle$.
• Si $\dot{V} \le 0$ sur $W$, $a$ est **stable**.
• Si $\dot{V}(x) < 0$ pour tout $x \neq a$ de $W$, $a$ est **asymptotiquement stable**.
:::

Le nombre $\dot{V}(x(t))$ est la dérivée de $t \mapsto V(x(t))$ : on la calcule sans connaître la solution.

:::demonstration Stabilité
1. Soit $\varepsilon > 0$ assez petit pour que la boule fermée $\overline{B}(a, \varepsilon)$ soit dans $W$. Sur la sphère de rayon $\varepsilon$, compacte, $V$ a un minimum $m > 0$.
2. $V$ est continue et $V(a) = 0$ : il existe $\eta < \varepsilon$ tel que $V < m$ sur la boule de rayon $\eta$.
3. Partons de cette boule. Tant que la solution est dans $\overline{B}(a, \varepsilon)$, $V(x(t))$ décroît, donc $V(x(t)) < m$. La solution ne peut pas atteindre la sphère, où $V \ge m$.
4. Elle reste dans un compact, donc elle est définie sur $[0 ; +\infty[$ et reste à distance au plus $\varepsilon$ de $a$.
:::

:::demonstration Stabilité asymptotique
1. On part de la boule précédente. $V(x(t))$ décroît et reste positive : elle a une limite $L \ge 0$.
2. Supposons $L > 0$. Comme $V(a) = 0$ et $V$ est continue, la solution reste hors d'une petite boule ouverte $B(a, \eta')$.
3. Elle reste donc dans le compact $\eta' \le \|x - a\| \le \varepsilon$, où $\dot{V}$, continue et strictement négative, est majorée par un nombre $-\mu < 0$.
4. Alors $V(x(t)) \le V(x(0)) - \mu t$, qui tend vers $-\infty$ : contradiction. Donc $L = 0$.
5. Pour tout $\eta' \in {]0 ; \varepsilon[}$, $V$ est minorée par un nombre strictement positif sur $\eta' \le \|x - a\| \le \varepsilon$. Comme $V(x(t)) \to 0$, la solution finit dans $B(a, \eta')$. Donc $x(t) \to a$.
:::

:::exemple
$x' = -x^3$ : le linéarisé est nul. Avec $V(x) = x^2$, $\dot{V} = 2x \times (-x^3) = -2x^4 < 0$ si $x \neq 0$ : l'équilibre $0$ est asymptotiquement stable. Pour $x' = x^3$, il est instable.
:::

:::question Pour le pendule sans frottement, peut-on conclure en $(0 ; 0)$ avec la linéarisation ?
Non : la jacobienne $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ a pour valeurs propres $\pm i$. On prend l'énergie $V = \frac{y^2}{2} + 1 - \cos x$, strictement positive près de $(0 ; 0)$ sauf en ce point. On trouve $\dot{V} = \sin x \times y + y \times (-\sin x) = 0$ : l'équilibre est stable. Il n'est pas asymptotiquement stable, car $V$ reste constante.
:::`
      },
      {
        title: r`9. Intégrales premières et orbites fermées : pendule, proies et prédateurs`,
        content: r`:::definition Intégrale première
Soit $f : \Omega \to \mathbb{R}^n$. Une **intégrale première** de $x' = f(x)$ est une fonction $H : \Omega \to \mathbb{R}$ de classe $\mathcal{C}^1$, non constante, telle que $\langle \nabla H(x), f(x) \rangle = 0$ pour tout $x \in \Omega$. Alors $H(x(t))$ est constante pour chaque solution : chaque orbite reste sur une **ligne de niveau** de $H$.
:::

En dimension $2$, tracer les lignes de niveau de $H$, c'est presque tracer le portrait de phase. Il ne manque que le sens de parcours et les équilibres.

:::propriete Équations de Newton
Pour $x'' = -V'(x)$, c'est-à-dire $x' = y$ et $y' = -V'(x)$, l'**énergie** $H(x, y) = \frac{y^2}{2} + V(x)$ est une intégrale première.
:::

:::exemple Le pendule $x'' = -\sin x$
Ici $x$ est l'angle avec la verticale basse. $H = \frac{y^2}{2} - \cos x$ est constante, égale à $E \ge -1$. Donc $y^2 = 2(E + \cos x)$.
• $E = -1$ : le pendule est au repos en bas.
• $-1 < E < 1$ : $\cos x \ge -E$ interdit à l'angle d'atteindre $\pi$. Le pendule **oscille** : l'orbite est fermée.
• $E > 1$ : $y$ ne s'annule jamais. Le pendule fait des tours, toujours dans le même sens.
• $E = 1$ : ou bien il est à l'équilibre en haut, ou bien il s'en approche sans jamais l'atteindre. Ces orbites sont les **séparatrices**.
:::

<svg class="geo-svg-figure" viewBox="0 0 430 258" width="430" height="258" style="width:100%; max-width:430px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Portrait de phase du pendule x′ = y, y′ = −sin x, pour x entre −2π et 2π. Autour de 0, courbes fermées parcourues dans le sens horaire : oscillations. Séparatrices rouges reliant −π et π. Au-delà, courbes ondulées vertes : vers la droite en haut, vers la gauche en bas, le pendule tourne toujours dans le même sens." xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="136" x2="422" y2="136" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="215" y1="8" x2="215" y2="252" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M12.1,100.9L15.7,99.8L18.7,99.4L24.7,99.8L27.7,100.7L31.2,102.3L33.9,104L37.1,106.7L42.1,112.7L45.8,119.8L48.2,127.7L49,136L48.2,144.3L45.8,152.2L42.1,159.3L37.1,165.3L33.9,168L31.2,169.7L27.7,171.3L24.7,172.2L18.7,172.6L15.7,172.2L12.1,171.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><path d="M186.3,136L186.7,129.6L188.4,122.4L191.3,115.8L194.7,110.6L199.3,105.6L204,102.3L209.8,100L215,99.3L220.2,100L226,102.3L230.7,105.6L235.3,110.6L238.7,115.8L241.6,122.4L243.3,129.6L243.7,136L243.3,142.4L241.6,149.6L238.7,156.2L235.3,161.4L230.7,166.4L226,169.7L220.2,172L215,172.7L209.8,172L204,169.7L199.3,166.4L194.7,161.4L191.3,156.2L188.4,149.6L186.7,142.4L186.3,136 Z" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><path d="M417.9,100.9L414.3,99.8L411.3,99.4L405.3,99.8L402.3,100.7L398.8,102.3L396.1,104L392.9,106.7L387.9,112.7L384.2,119.8L381.8,127.7L381,136L381.8,144.3L384.2,152.2L387.9,159.3L392.9,165.3L396.1,168L398.8,169.7L402.3,171.3L405.3,172.2L411.3,172.6L414.3,172.2L417.9,171.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><path d="M12.2,68.2L18.6,67.4L23.4,67.5L28.2,68.2L34.6,70L39.2,72L45.2,75.4L50.9,79.6L56.3,84.3L61.3,89.5L66.9,96.5L70.9,102.3L75,109.7L78.1,117.1L80,122.9L81.3,130.2L81.7,136L81.3,141.8L80,149.1L78.1,154.9L75,162.3L70.9,169.7L66.9,175.5L61.3,182.5L56.3,187.7L50.9,192.4L45.2,196.6L39.2,200L34.6,202L28.2,203.8L23.4,204.5L18.6,204.6L12.2,203.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><path d="M153.5,136L153.9,130.2L154.9,124.4L156.6,118.5L158.9,112.7L161.8,106.7L165.3,100.9L169.3,95.1L173.9,89.5L178.9,84.3L184.3,79.6L190,75.4L194.5,72.8L200.7,70L205.4,68.6L210.2,67.7L215,67.4L219.8,67.7L224.6,68.6L229.3,70L235.5,72.8L240,75.4L245.7,79.6L251.1,84.3L256.1,89.5L260.7,95.1L264.7,100.9L268.2,106.7L271.1,112.7L273.4,118.5L275.1,124.4L276.1,130.2L276.5,136L276.1,141.8L275.1,147.6L273.4,153.5L271.1,159.3L268.2,165.3L264.7,171.1L260.7,176.9L256.1,182.5L251.1,187.7L245.7,192.4L240,196.6L235.5,199.2L229.3,202L224.6,203.4L219.8,204.3L215,204.6L210.2,204.3L205.4,203.4L200.7,202L194.5,199.2L190,196.6L184.3,192.4L178.9,187.7L173.9,182.5L169.3,176.9L165.3,171.1L161.8,165.3L158.9,159.3L156.6,153.5L154.9,147.6L153.9,141.8L153.5,136 Z" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><path d="M417.8,68.2L411.4,67.4L406.6,67.5L401.8,68.2L395.4,70L390.8,72L384.8,75.4L379.1,79.6L373.7,84.3L368.7,89.5L363.1,96.5L359.1,102.3L355,109.7L351.9,117.1L350,122.9L348.7,130.2L348.3,136L348.7,141.8L350,149.1L351.9,154.9L355,162.3L359.1,169.7L363.1,175.5L368.7,182.5L373.7,187.7L379.1,192.4L384.8,196.6L390.8,200L395.4,202L401.8,203.8L406.6,204.5L411.4,204.6L417.8,203.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><path d="M11.5,54.8L17.7,54.1L22.3,54L28.5,54.7L34.7,56.2L39.4,57.9L45.6,60.8L51.8,64.4L58,68.7L64.2,73.7L70.4,79.4L82.8,92.3L96.7,108.9L116.9,135L118.4,134.9L140.1,106.9L155.6,88.8L168,76.4L174.2,71.1L180.4,66.4L186.6,62.4L192.8,59.2L199,56.7L205.2,55L211.4,54.1L216.1,54L222.3,54.6L228.5,55.9L237.8,59.5L247.1,64.7L256.4,71.6L265.7,79.9L275,89.4L285.8,101.9L296.7,115.4L312.2,135.7L313.7,134.3L333.9,108.2L346.3,93.4L358.7,80.3L364.9,74.6L371.1,69.5L377.3,65L383.5,61.3L389.7,58.3L394.3,56.5L400.5,54.9L406.7,54.1L411.4,54L417.6,54.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><path d="M11.5,41.4L20.8,40.7L28.5,41.4L36.3,43.1L45.6,46.5L53.3,50.3L62.6,56L89,75.3L98.3,81.3L102.9,83.8L107.6,85.7L112.2,87L116.9,87.5L121.5,87.2L126.2,86.2L130.8,84.5L135.5,82.2L144.8,76.3L172.7,56L182,50.3L189.7,46.5L199,43L206.8,41.3L214.5,40.7L223.8,41.4L230,42.8L236.2,44.8L242.4,47.4L250.2,51.5L262.6,59.6L285.8,76.7L295.1,82.5L299.8,84.7L304.4,86.4L309.1,87.3L312.2,87.5L316.8,87.1L321.5,86L326.1,84.3L330.8,81.9L340.1,76L368,55.7L377.3,50L385,46.2L394.3,42.9L402.1,41.3L409.8,40.7L417.6,41.3" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><path d="M220.5,40.7 L211.2,44.8 L211.2,36.6 Z" fill="var(--fig-vert, #047857)"/><path d="M11.5,26.6L19.2,26L27,26.3L34.7,27.6L42.5,29.8L50.2,32.8L58,36.5L85.9,52.4L96.7,57.8L102.9,60.2L107.6,61.5L113.8,62.5L118.4,62.6L123.1,62.3L127.7,61.5L132.4,60.2L138.6,57.8L149.4,52.3L175.8,37.3L183.5,33.5L191.3,30.3L199,28L206.8,26.5L214.5,26L222.3,26.4L228.5,27.4L234.7,29L240.9,31.1L247.1,33.7L257.9,39.2L282.7,53.5L293.6,58.7L302.9,61.6L307.5,62.4L312.2,62.7L316.8,62.4L323,61.3L327.7,60L333.9,57.6L344.7,52.1L371.1,37L378.8,33.2L386.6,30.2L394.3,27.9L402.1,26.5L409.8,26L417.6,26.5" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><path d="M220.5,26 L211.2,30.1 L211.2,21.9 Z" fill="var(--fig-vert, #047857)"/><path d="M220.5,54 L211.2,58.1 L211.2,49.9 Z" fill="var(--fig-rouge, #dc2626)"/><path d="M220.5,67.4 L211.2,71.5 L211.2,63.3 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M220.5,99.3 L211.2,103.5 L211.2,95.2 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M11.5,217.2L17.7,217.9L22.3,218L28.5,217.3L34.7,215.8L39.4,214.1L45.6,211.2L51.8,207.6L58,203.3L64.2,198.3L70.4,192.6L82.8,179.7L96.7,163.1L116.9,137L118.4,137.1L140.1,165.1L155.6,183.2L168,195.6L174.2,200.9L180.4,205.6L186.6,209.6L192.8,212.8L199,215.3L205.2,217L211.4,217.9L216.1,218L222.3,217.4L228.5,216.1L237.8,212.5L247.1,207.3L256.4,200.4L265.7,192.1L275,182.6L285.8,170.1L296.7,156.6L312.2,136.3L313.7,137.7L333.9,163.8L346.3,178.6L358.7,191.7L364.9,197.4L371.1,202.5L377.3,207L383.5,210.7L389.7,213.7L394.3,215.5L400.5,217.1L406.7,217.9L411.4,218L417.6,217.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><path d="M11.5,230.6L20.8,231.3L28.5,230.6L36.3,228.9L45.6,225.5L53.3,221.7L62.6,216L89,196.7L98.3,190.7L102.9,188.2L107.6,186.3L112.2,185L116.9,184.5L121.5,184.8L126.2,185.8L130.8,187.5L135.5,189.8L144.8,195.7L172.7,216L182,221.7L189.7,225.5L199,229L206.8,230.7L214.5,231.3L223.8,230.6L230,229.2L236.2,227.2L242.4,224.6L250.2,220.5L262.6,212.4L285.8,195.3L295.1,189.5L299.8,187.3L304.4,185.6L309.1,184.7L312.2,184.5L316.8,184.9L321.5,186L326.1,187.7L330.8,190.1L340.1,196L368,216.3L377.3,222L385,225.8L394.3,229.1L402.1,230.7L409.8,231.3L417.6,230.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><path d="M209.5,231.3 L218.9,227.2 L218.9,235.4 Z" fill="var(--fig-vert, #047857)"/><path d="M11.5,245.4L19.2,246L27,245.7L34.7,244.4L42.5,242.2L50.2,239.2L58,235.5L85.9,219.6L96.7,214.2L102.9,211.8L107.6,210.5L113.8,209.5L118.4,209.4L123.1,209.7L127.7,210.5L132.4,211.8L138.6,214.2L149.4,219.7L175.8,234.7L183.5,238.5L191.3,241.7L199,244L206.8,245.5L214.5,246L222.3,245.6L228.5,244.6L234.7,243L240.9,240.9L247.1,238.3L257.9,232.8L282.7,218.5L293.6,213.3L302.9,210.4L307.5,209.6L312.2,209.3L316.8,209.6L323,210.7L327.7,212L333.9,214.4L344.7,219.9L371.1,235L378.8,238.8L386.6,241.8L394.3,244.1L402.1,245.5L409.8,246L417.6,245.5" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-linejoin="round"/><path d="M209.5,246 L218.9,241.9 L218.9,250.1 Z" fill="var(--fig-vert, #047857)"/><path d="M209.5,218 L218.9,213.9 L218.9,222.1 Z" fill="var(--fig-rouge, #dc2626)"/><path d="M209.5,204.6 L218.9,200.5 L218.9,208.7 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M209.5,172.7 L218.9,168.5 L218.9,176.8 Z" fill="var(--fig-bleu, #2563eb)"/><circle cx="20.2" cy="136" r="4" fill="var(--text-main, #0f172a)"/><circle cx="215" cy="136" r="4" fill="var(--text-main, #0f172a)"/><circle cx="409.8" cy="136" r="4" fill="var(--text-main, #0f172a)"/><circle cx="117.6" cy="136" r="4.5" fill="var(--bg-card, #ffffff)" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="312.4" cy="136" r="4.5" fill="var(--bg-card, #ffffff)" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><text x="117.6" y="157" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−π</text><text x="312.4" y="157" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">π</text><text x="415" y="129" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">x</text><text x="223" y="16" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">y</text></svg>

Reste à justifier que les orbites sont bien fermées quand $-1 < E < 1$. L'idée resservira pour les proies et les prédateurs.

:::demonstration Le pendule oscille : l'orbite est fermée
1. **Solution bornée.** On peut supposer $|x(0)| < \pi$, quitte à retrancher un multiple de $2\pi$. Comme $\cos x(t) \ge -E > -1$, la solution ne franchit ni $\pi$ ni $-\pi$. Elle vérifie $|x| \le \arccos(-E) < \pi$ et $y^2 \le 2(E + 1)$ : elle est définie sur $\mathbb{R}$.
2. **On tourne.** Soit $\theta$ l'angle polaire de $(x, y)$. Alors
$$\begin{aligned}\theta' &= \frac{xy' - yx'}{x^2 + y^2} \\ &= -\frac{x\sin x + y^2}{x^2 + y^2} < 0,\end{aligned}$$
car $x\sin x > 0$ si $0 < |x| < \pi$. L'orbite reste dans un compact qui évite l'origine, où $H = -1$. Donc $\theta' \le -m$ avec $m > 0$ : on fait un tour complet en un temps fini.
3. **On revient au même point.** Sur une demi-droite issue de l'origine, à la distance $\rho$, la dérivée de $H$ par rapport à $\rho$ est $\frac{1}{\rho}(x\sin x + y^2) > 0$ tant que $|x| < \pi$. $H$ y prend donc la valeur $E$ une seule fois. Après un tour, on est revenu au point de départ : par unicité, la solution est périodique.
:::

:::exemple Lancer un pendule
On le lance depuis la position basse avec la vitesse $y_0$ : $E = \frac{y_0^2}{2} - 1$. Il fait un tour complet si et seulement si $E > 1$, c'est-à-dire $|y_0| > 2$.
:::

:::remarque La période dépend de l'amplitude
Pour de petites oscillations, $\sin x \approx x$ : la période est proche de $2\pi$, celle de $x'' = -x$. Pour une amplitude $A \in ]0 ; \pi[$, on a $y^2 = 2(\cos x - \cos A)$, et le pendule met un quart de période pour aller de $0$ à $A$ :
$$T = 4\int_0^A \frac{dx}{\sqrt{2(\cos x - \cos A)}}.$$
Le changement de variable $\sin\frac{x}{2} = \sin\frac{A}{2}\,\sin\varphi$ donne
$$T = 4\int_0^{\pi/2} \frac{d\varphi}{\sqrt{1 - \sin^2\frac{A}{2}\,\sin^2\varphi}}.$$
Donc $T$ augmente avec $A$, et tend vers $+\infty$ quand $A$ tend vers $\pi$.
:::

Deuxième modèle classique : $x$ est le nombre de proies, $y$ le nombre de prédateurs. Les proies croissent seules, et les prédateurs disparaissent s'ils sont seuls.

:::definition Système de Lotka-Volterra
Soit $a, b, c, d > 0$. Dans le quart de plan $x > 0$, $y > 0$,
$$\begin{cases} x' = x(a - by) \\ y' = y(-c + dx) \end{cases}$$
Ce quart de plan contient un seul équilibre : $\left(\frac{c}{d} ; \frac{a}{b}\right)$.
:::

:::theoreme Oscillations perpétuelles
$H(x, y) = dx - c\ln x + by - a\ln y$ est une intégrale première. Toutes les orbites du quart de plan, sauf l'équilibre, sont **fermées** : les solutions sont périodiques.

Sur une période, la moyenne de $x$ est $\frac{c}{d}$ et celle de $y$ est $\frac{a}{b}$.
:::

:::demonstration
1. **Intégrale première.** La dérivée de $H$ le long d'une solution est $\left(d - \frac{c}{x}\right)x' + \left(b - \frac{a}{y}\right)y' = (dx - c)(a - by) + (by - a)(dx - c) = 0$.
2. **Solutions globales.** $dx - c\ln x$ tend vers $+\infty$ en $0$ et en $+\infty$, et de même pour $y$. L'ensemble $\{H \le h\}$ est donc un compact du quart de plan ouvert : les solutions y restent et sont définies sur $\mathbb{R}$.
3. **Bonnes coordonnées.** On pose $u = \ln\frac{dx}{c}$ et $v = \ln\frac{by}{a}$. L'équilibre devient l'origine, et $u' = a(1 - e^v)$, $v' = c(e^u - 1)$.
4. **On tourne.** Soit $\theta$ l'angle polaire de $(u, v)$ :
$$\begin{aligned}\theta' &= \frac{uv' - vu'}{u^2 + v^2} \\ &= \frac{c\,u(e^u - 1) + a\,v(e^v - 1)}{u^2 + v^2}.\end{aligned}$$
Comme $s(e^s - 1) > 0$ pour $s \neq 0$, on a $\theta' > 0$. Sur la ligne de niveau, compacte et qui évite l'origine, $\theta'$ est minorée par un nombre $m > 0$ : l'angle augmente de $2\pi$ en un temps fini $T$.
5. **On revient au même point.** Sur une demi-droite issue de l'origine, $\rho$ désignant la distance à l'origine, la dérivée de $H$ par rapport à $\rho$ est $\frac{1}{\rho}\big(c\,u(e^u - 1) + a\,v(e^v - 1)\big) > 0$. $H$ y prend donc chaque valeur une seule fois : à l'instant $T$, on est revenu au point de départ. Par unicité, la solution est $T$-périodique.
6. **Moyennes.** $\ln x$ reprend la même valeur : $0 = \int_0^T \frac{x'}{x}\,dt = \int_0^T (a - by)\,dt$. La moyenne de $y$ est donc $\frac{a}{b}$. De même avec $\ln y$ pour $x$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 256" width="420" height="256" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois orbites fermées du système x′ = x(2 − y), y′ = y(x − 3), emboîtées autour de l'équilibre (3 ; 2) et parcourues dans le sens direct. Les droites pointillées x = 3 et y = 2 découpent le quart de plan en quatre régions." xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="232" x2="414" y2="232" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="36" y1="232" x2="36" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="150" y1="232" x2="150" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="36" y1="166" x2="408" y2="166" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M150,189.1L158.2,188.6L166.3,187.3L173.7,185.1L180,182.2L185,178.8L188.7,175L190.9,170.6L191.6,166L190.7,160.7L188.2,155.4L184,150.1L178.4,145.3L171.8,141.3L164.7,138.3L157.3,136.4L150,135.8L143.5,136.3L137.3,138L131.7,140.7L126.7,144.3L122.5,149L119.3,154.3L117.3,160.1L116.6,166L117.1,171L118.8,175.6L121.6,179.6L125.4,182.9L130.2,185.6L136,187.5L142.7,188.7L150,189.1 Z" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M155.1,189.1 L146.6,192.9 L146.6,185.4 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M191.6,161 L195.4,169.5 L187.9,169.5 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M145,135.8 L153.5,132.1 L153.5,139.6 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M116.6,171 L112.8,162.5 L120.3,162.5 Z" fill="var(--fig-bleu, #2563eb)"/><path d="M150,207.3L170.1,206.4L189.9,204L199,202.2L207.5,200.2L215.2,197.8L222.1,195.2L228,192.5L233.2,189.4L237.6,186.1L241.1,182.6L243.9,178.7L245.9,174.7L247.1,170.5L247.5,166L246.9,160.5L245.3,154.6L242.5,148.6L238.7,142.4L233.8,136.1L228.1,129.8L221.5,123.7L214.1,117.9L206.3,112.5L198.1,107.6L189.9,103.5L181.6,100L173.3,97.2L165.3,95.3L157.4,94.1L150,93.7L143.7,94L137.5,94.9L131.6,96.5L126.2,98.6L120.9,101.4L116,104.7L111.4,108.6L107.2,113.1L103.1,118.4L99.5,124.2L96.3,130.6L93.6,137.4L91.3,144.5L89.7,151.8L88.7,159L88.4,166L88.6,171.3L89.3,176.3L90.4,180.9L92,185.1L93.9,188.8L96.4,192.1L99.3,195.1L102.6,197.7L106.5,199.9L110.9,201.9L115.9,203.5L121.5,204.8L134.6,206.6L149.9,207.2 Z" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><path d="M155.2,207.2 L146.7,211 L146.7,203.5 Z" fill="var(--fig-vert, #047857)"/><path d="M247.5,161 L251.2,169.5 L243.7,169.5 Z" fill="var(--fig-vert, #047857)"/><path d="M145,93.7 L153.5,89.9 L153.5,97.4 Z" fill="var(--fig-vert, #047857)"/><path d="M88.4,171 L84.6,162.5 L92.1,162.5 Z" fill="var(--fig-vert, #047857)"/><path d="M150,218.8L167.6,218.5L185.8,217.7L203.8,216.5L220.6,214.8L235.8,212.7L249.6,210.3L262.1,207.5L273,204.3L282.4,200.9L290.4,197.1L297.1,193L302.7,188.4L307,183.5L310,178.1L311.9,172.3L312.5,166L312.3,162L311.6,157.7L308.7,148.5L303.7,138.7L297,128.6L288.4,118L278.2,107.3L266.5,96.6L253.6,86.2L240.1,76.7L226.4,68.1L212.5,60.6L199.1,54.4L186.1,49.6L173.5,46.1L161.4,43.9L150.1,43.2L141.1,43.7L132.8,45.2L124.9,47.6L117.5,51L110.6,55.4L104.1,60.8L98.2,67.2L92.8,74.5L87.6,83.1L83,92.8L79,103.5L75.5,115.2L72.6,127.8L70.4,140.8L69,153.8L68.5,165.9L68.8,173.9L69.5,181.1L70.7,187.5L72.4,193L74.5,197.8L77.2,201.9L80.5,205.5L84.5,208.5L89.1,211L94.5,213.2L100.8,214.9L108.1,216.3L126.5,218.2L149.9,218.8 Z" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.2" stroke-linejoin="round"/><path d="M155.3,218.8 L146.8,222.6 L146.8,215.1 Z" fill="var(--fig-violet, #7c3aed)"/><path d="M312.5,161 L316.3,169.5 L308.8,169.5 Z" fill="var(--fig-violet, #7c3aed)"/><path d="M145.1,43.2 L153.6,39.5 L153.6,47 Z" fill="var(--fig-violet, #7c3aed)"/><path d="M68.5,171 L64.8,162.5 L72.3,162.5 Z" fill="var(--fig-violet, #7c3aed)"/><circle cx="150" cy="166" r="5" fill="var(--fig-rouge, #dc2626)"/><text x="150" y="249" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><text x="26" y="171" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><text x="408" y="249" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">x (proies)</text><text x="44" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">y (prédateurs)</text></svg>

:::exemple
La figure correspond à $a = 2$, $b = 1$, $c = 3$, $d = 1$ : l'équilibre est $(3 ; 2)$. À droite de $x = 3$, les prédateurs augmentent. Au-dessus de $y = 2$, les proies diminuent. On tourne donc dans le sens direct : le maximum des prédateurs arrive **après** celui des proies.
:::

**Ouverture : que vaut un calcul par ordinateur ?** La méthode d'Euler avance par petits pas $h$ en suivant la tangente : $X_{n+1} = X_n + h\,f(X_n)$. Pour une durée fixée, son erreur est de l'ordre de $h$. Testons-la sur $x' = y$, $y' = -x$, dont les orbites sont des cercles.` + py(`from math import pi, hypot

def euler(f, X, h, n):
    for _ in range(n):
        V = f(X)
        X = [x + h * v
             for x, v in zip(X, V)]
    return X

def f(X):
    x, y = X
    return [y, -x]

for n in (100, 1000, 10000):
    h = 2 * pi / n
    x, y = euler(f, [1, 0], h, n)
    print(n, hypot(x, y))`) + r`Après un tour, la distance à l'origine devrait valoir $1$. On obtient environ $1{,}218$, puis $1{,}020$ et $1{,}002$. À chaque pas, elle est multipliée par $\sqrt{1 + h^2}$ : les points **s'éloignent en spirale**, quel que soit $h$.

<svg class="geo-svg-figure" viewBox="0 0 260 244" width="260" height="244" style="width:100%; max-width:260px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Système x′ = y, y′ = −x. En vert, la trajectoire exacte partie de (1 ; 0) : le cercle de rayon 1. En rouge, 36 pas de la méthode d'Euler avec h = 0,2 : les points s'écartent du cercle en spirale, jusqu'à la distance 2,03." xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="122" x2="250" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="130" y1="8" x2="130" y2="236" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M184,122L183.1,112.3L180.5,103L176.3,94.2L172.7,88.9L168.4,84L161,77.8L152.6,72.9L146.5,70.6L140.2,69L130.6,68L120.9,68.8L111.5,71.3L102.7,75.4L97.4,79L92.4,83.2L86.1,90.6L81.2,98.9L78.8,104.9L77.1,111.2L76,120.8L76.3,127.3L77.3,133.7L80.2,142.9L84.8,151.5L90.8,159.1L98.1,165.6L106.4,170.6L115.5,174L121.8,175.4L128.3,176L137.9,175.4L147.4,173.1L156.2,169.2L161.7,165.7L166.7,161.6L173.2,154.4L178.3,146.1L180.9,140.2L182.7,134L183.9,124.3 Z" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4" stroke-linejoin="round"/><path d="M184,122L184,132.8L181.8,143.6L177.5,154L171.1,163.5L162.8,171.7L152.9,178.3L141.6,182.8L129.5,185.2L116.8,185.1L104.2,182.4L92.1,177.3L81.1,169.7L71.5,159.9L64,148.2L58.7,135L56.1,120.8L56.4,106L59.6,91.3L65.7,77.2L74.7,64.3L86.2,53.2L100,44.5L115.5,38.5L132.2,35.6L149.5,36L166.7,39.9L183.1,47.2L198,57.8L210.9,71.4L221,87.6L227.8,105.8L231.1,125.4L230.4,145.6L225.7,165.7L217,184.8L204.4,202.2" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><circle cx="184" cy="122" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="184" cy="132.8" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="181.8" cy="143.6" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="177.5" cy="154" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="171.1" cy="163.5" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="162.8" cy="171.7" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="152.9" cy="178.3" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="141.6" cy="182.8" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="129.5" cy="185.2" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="116.8" cy="185.1" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="104.2" cy="182.4" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="92.1" cy="177.3" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="81.1" cy="169.7" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="71.5" cy="159.9" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="64" cy="148.2" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="58.7" cy="135" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="56.1" cy="120.8" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="56.4" cy="106" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="59.6" cy="91.3" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="65.7" cy="77.2" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="74.7" cy="64.3" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="86.2" cy="53.2" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="100" cy="44.5" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="115.5" cy="38.5" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="132.2" cy="35.6" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="149.5" cy="36" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="166.7" cy="39.9" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="183.1" cy="47.2" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="198" cy="57.8" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="210.9" cy="71.4" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="221" cy="87.6" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="227.8" cy="105.8" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="231.1" cy="125.4" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="230.4" cy="145.6" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="225.7" cy="165.7" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="217" cy="184.8" r="2.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="204.4" cy="202.2" r="2.6" fill="var(--fig-rouge, #dc2626)"/></svg>

Le programme transforme un centre en foyer instable. Une étude théorique est donc nécessaire pour interpréter un dessin. Des méthodes plus précises, comme celle de Runge-Kutta, sont au chapitre L3-NUM.

:::question Une équation $x' = f(x)$ en dimension $1$ peut-elle avoir une solution périodique non constante ?
Non : une solution non constante est strictement monotone (partie 6), elle ne repasse jamais par la même valeur. Pour osciller, il faut au moins deux variables, ou un second membre qui dépend du temps.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Étudier une solution à l'aide de Cauchy-Lipschitz`,
        example: r`Soit $x$ la solution maximale de $x' = (1 + t^2)\sin x$, $x(0) = 1$. Montrer qu'elle est définie sur $\mathbb{R}$, l'encadrer et trouver sa limite en $+\infty$.`,
        steps: [
          r`**Vérifier les hypothèses.** $f(t, x) = (1 + t^2)\sin x$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$. Il existe donc une unique solution maximale.`,
          r`**Chercher les solutions constantes.** $\sin x = 0$ donne $x = 0$ et $x = \pi$ (entre autres). Ce sont des barrières.`,
          r`**Encadrer.** $x(0) = 1$ est entre $0$ et $\pi$. Par unicité, $0 < x(t) < \pi$ pour tout $t$.`,
          r`**Conclure sur la durée de vie.** La solution reste dans le compact $[0 ; \pi]$ : elle est définie sur $\mathbb{R}$.`,
          r`**Sens de variation et limite.** $x' > 0$, donc $x$ est croissante et majorée par $\pi$ : elle a une limite $\ell \in {]1 ; \pi]}$. Si $\ell < \pi$, alors $\sin x(t)$ est minoré par un nombre $m > 0$ pour $t \ge 0$, et $x' \ge m$ : $x$ tendrait vers $+\infty$. C'est impossible, donc $\ell = \pi$.`
        ]
      },
      {
        title: r`Méthode : Montrer qu'une solution explose et encadrer l'instant d'explosion`,
        example: r`Soit $x$ la solution maximale de $x' = x^2 + t^2$, $x(0) = 1$. Encadrer $T_+$.`,
        steps: [
          r`**Choisir deux équations plus simples.** Pour $0 \le t \le 1$, $x^2 \le x^2 + t^2 \le x^2 + 1$. On sait résoudre $v' = v^2$ et $u' = u^2 + 1$.`,
          r`**Minorer.** $v(t) = \frac{1}{1 - t}$ vérifie $v(0) = 1$ et $v' = v^2 \le v^2 + t^2$. Donc $x(t) \ge \frac{1}{1 - t}$ tant que les deux existent. Le minorant tend vers $+\infty$ en $1$ : $T_+ \le 1$.`,
          r`**Majorer.** $u(t) = \tan\left(t + \frac{\pi}{4}\right)$ vérifie $u(0) = 1$ et $u' = u^2 + 1 \ge u^2 + t^2$ sur $\left[0 ; \frac{\pi}{4}\right[$. Donc $x(t) \le u(t)$.`,
          r`**En déduire une durée minimale.** Sur chaque segment $[0 ; s]$ avec $s < \frac{\pi}{4}$, $x$ est coincée entre $1$ et $u$, donc bornée. Ainsi $T_+ \ge \frac{\pi}{4}$.`,
          r`**Conclusion et contrôle.** $\frac{\pi}{4} \le T_+ \le 1$, soit $0{,}785 \le T_+ \le 1$. Un calcul numérique donne $T_+ \approx 0{,}970$.`
        ]
      },
      {
        title: r`Méthode : Montrer que toutes les solutions sont globales`,
        example: r`$x' = t\ln(1 + x^2) + \cos t$ sur $\mathbb{R}$.`,
        steps: [
          r`**Vérifier les hypothèses.** Le second membre est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ : solutions maximales uniques.`,
          r`**Mesurer la croissance en $x$.** On compare à une fonction affine de $|x|$. Ici, $\ln(1 + s^2) \le s$ pour $s \ge 0$ : la fonction $s - \ln(1 + s^2)$ vaut $0$ en $0$ et sa dérivée $\frac{(1 - s)^2}{1 + s^2}$ est positive.`,
          r`**Écrire la majoration.** $|f(t, x)| \le |t|\,|x| + 1$, de la forme $a(t)|x| + b(t)$ avec $a$ et $b$ continues sur $\mathbb{R}$.`,
          r`**Conclure.** La croissance est au plus affine : toutes les solutions maximales sont définies sur $\mathbb{R}$.`,
          r`**Si ce critère échoue.** Chercher des barrières (dimension $1$), une énergie qui décroît, ou une ligne de niveau compacte (dimension $2$).`
        ]
      },
      {
        title: r`Méthode : Étudier $x' = f(x)$ avec la ligne de phase`,
        example: r`Une population de poissons, en milliers, vérifie $x' = x(4 - x) - 3$ : croissance logistique et pêche constante. Que devient-elle selon $x(0) \ge 0$ ?`,
        steps: [
          r`**Équilibres.** $x(4 - x) - 3 = -(x - 1)(x - 3)$ : les équilibres sont $1$ et $3$.`,
          r`**Signe de $f$.** $f < 0$ pour $x < 1$, $f > 0$ pour $1 < x < 3$, $f < 0$ pour $x > 3$. On met les flèches : vers le bas, vers le haut, vers le bas.`,
          r`**Stabilité.** $f'(x) = 4 - 2x$ : $f'(1) = 2 > 0$, donc $1$ est instable ; $f'(3) = -2 < 0$, donc $3$ est stable.`,
          r`**Destin des solutions.** Si $x(0) > 1$, $x(t) \to 3$. Si $x(0) = 1$, la population reste constante. Si $x(0) < 1$, $x$ décroît et aucun équilibre ne l'arrête : elle atteint $0$ en un temps fini.`,
          r`**Interpréter.** $1$ millier est un seuil. En dessous, la pêche fait disparaître la population. Le modèle cesse d'avoir un sens dès que $x = 0$.`
        ]
      },
      {
        title: r`Méthode : Classer un système linéaire plan et esquisser son portrait`,
        example: r`$x' = x + 3y$, $y' = x - y$.`,
        steps: [
          r`**Trace et déterminant.** $A = \begin{pmatrix} 1 & 3 \\ 1 & -1 \end{pmatrix}$ : $\tau = 0$ et $\delta = -1 - 3 = -4 < 0$. C'est un **col**, instable.`,
          r`**Valeurs propres.** $\lambda^2 - 4 = 0$ : $\lambda = 2$ et $\lambda = -2$.`,
          r`**Droites propres.** Pour $\lambda = 2$ : $-x + 3y = 0$, direction $(3 ; 1)$. Pour $\lambda = -2$ : $3x + 3y = 0$, direction $(1 ; -1)$.`,
          r`**Orienter.** On s'éloigne de l'origine sur la droite de direction $(3 ; 1)$ et on s'en approche sur l'autre.`,
          r`**Compléter.** Les autres orbites arrivent en longeant la droite $(1 ; -1)$, puis repartent en longeant la droite $(3 ; 1)$. Elles ne coupent aucune des deux droites.`,
          r`**Contrôle.** Au point $(0 ; 1)$, la vitesse est $(3 ; -1)$, et au point $(1 ; 0)$ elle est $(1 ; 1)$ : c'est cohérent avec le dessin.`
        ]
      },
      {
        title: r`Méthode : Étudier les équilibres d'un système non linéaire`,
        example: r`Deux espèces se disputent la même nourriture : $x' = x(3 - x - 2y)$, $y' = y(2 - x - y)$, avec $x, y \ge 0$.`,
        steps: [
          r`**Équilibres.** On annule les deux seconds membres. Si $x = 0$ : $y = 0$ ou $y = 2$. Si $y = 0$ : $x = 0$ ou $x = 3$. Sinon, $x + 2y = 3$ et $x + y = 2$, donc $(1 ; 1)$. Il y en a quatre : $(0 ; 0)$, $(3 ; 0)$, $(0 ; 2)$ et $(1 ; 1)$.`,
          r`**Jacobienne.** $J(x, y) = \begin{pmatrix} 3 - 2x - 2y & -2x \\ -y & 2 - x - 2y \end{pmatrix}$.`,
          r`**Sur les axes.** En $(0 ; 0)$, les valeurs propres sont $3$ et $2$ : instable. En $(3 ; 0)$, $J = \begin{pmatrix} -3 & -6 \\ 0 & -1 \end{pmatrix}$ : asymptotiquement stable. En $(0 ; 2)$, $J = \begin{pmatrix} -1 & 0 \\ -2 & -2 \end{pmatrix}$ : asymptotiquement stable.`,
          r`**À l'intérieur.** En $(1 ; 1)$, $J = \begin{pmatrix} -1 & -2 \\ -1 & -1 \end{pmatrix}$ : $\delta = -1 < 0$, le linéarisé est un col, l'équilibre est instable.`,
          r`**Interpréter.** La coexistence est instable : en général, une des deux espèces élimine l'autre. Laquelle ? Cela dépend des effectifs de départ. Une intégration numérique depuis $(1{,}01 ; 1)$ mène à $(3 ; 0)$, et depuis $(1 ; 1{,}01)$ à $(0 ; 2)$.`
        ]
      },
      {
        title: r`Méthode : Trouver une fonction de Liapounov`,
        example: r`Étudier la stabilité de $(0 ; 0)$ pour $x' = 2y - x^3$, $y' = -x - y^3$.`,
        steps: [
          r`**Essayer la linéarisation.** La jacobienne en $(0 ; 0)$ est $\begin{pmatrix} 0 & 2 \\ -1 & 0 \end{pmatrix}$, de valeurs propres $\pm i\sqrt{2}$ : elle ne permet pas de conclure.`,
          r`**Choisir une forme simple.** On cherche $V(x, y) = x^2 + my^2$ avec $m > 0$ : elle est nulle en $(0 ; 0)$ et strictement positive ailleurs.`,
          r`**Dériver le long des solutions.** $\dot{V} = 2x(2y - x^3) + 2my(-x - y^3) = (4 - 2m)\,xy - 2x^4 - 2my^4$.`,
          r`**Régler le paramètre.** Le terme en $xy$ change de signe : on l'élimine en prenant $m = 2$. Il reste $\dot{V} = -2x^4 - 4y^4$, strictement négative hors de $(0 ; 0)$.`,
          r`**Conclure.** $V = x^2 + 2y^2$ est une fonction de Liapounov : l'équilibre est asymptotiquement stable.`
        ]
      }
    ],
    traps: [
      r`Dire « $f$ est continue, donc la solution est unique ». La continuité donne seulement l'existence : $x' = 2\sqrt{|x|}$, $x(0) = 0$ a une infinité de solutions.`,
      r`Croire qu'une solution maximale est définie sur $\mathbb{R}$ dès que $f$ est de classe $\mathcal{C}^\infty$ : pour $x' = x^2$ avec $x(0) = 1$, elle s'arrête en $t = 1$.`,
      r`Diviser par une quantité qui peut s'annuler. On cherche d'abord les solutions constantes ; l'unicité garantit ensuite que les autres ne les rencontrent pas.`,
      r`Appliquer « deux courbes ne se coupent pas » à une équation d'ordre $2$ : $\sin t$ et $2\sin t$ sont solutions de $x'' = -x$ et se coupent en $0$. Ce sont les **couples** $(x, x')$ qui doivent être différents.`,
      r`Utiliser le lemme de Gronwall avec une fonction $a$ négative : l'hypothèse $a \ge 0$ est indispensable dans cette version.`,
      r`Conclure qu'un équilibre est stable parce que le linéarisé est un centre. Le théorème ne dit rien dans ce cas.`,
      r`Confondre « toutes les valeurs propres ont une partie réelle négative » et « la trace est négative ». Il faut aussi $\delta > 0$ : un col peut avoir une trace négative.`,
      r`Confondre stable et asymptotiquement stable. Un centre est stable, mais les solutions ne tendent pas vers l'équilibre.`,
      r`Oublier le quart de plan : avant d'étudier des populations, montrer que $x$ et $y$ restent positives (les axes sont des réunions d'orbites).`
    ],
    recap: [
      r`$x$ est solution de $x' = f(t, x)$, $x(t_0) = x_0$ si et seulement si $x$ est continue et $x(t) = x_0 + \int_{t_0}^t f(s, x(s))\,ds$.`,
      r`**Cauchy-Lipschitz :** $f$ de classe $\mathcal{C}^1$ (ou continue et localement lipschitzienne en $x$) $\Rightarrow$ une unique solution maximale, sur un intervalle ouvert.`,
      r`Deux courbes intégrales ne se coupent pas : une solution constante est une barrière.`,
      r`Si $T_+ < \sup I$, la solution sort de tout compact. Donc : solution coincée dans un compact $\Rightarrow$ $T_+ = \sup I$.`,
      r`**Gronwall :** $\varphi \le c + \int a\varphi$ avec $a \ge 0$ $\Rightarrow$ $\varphi \le c\,e^{\int a}$. Conséquence : croissance au plus affine $\Rightarrow$ solutions globales.`,
      r`$x' = f(x)$ en dimension $1$ : solutions constantes ou strictement monotones ; une solution bornée tend vers un équilibre ; $f'(a) < 0$ : stable, $f'(a) > 0$ : instable.`,
      r`$X' = AX$ dans le plan : $\delta < 0$, col ; $\delta > 0$ et $\tau^2 \ge 4\delta$, nœud ; $0 < \tau^2 < 4\delta$, foyer ; $\delta > 0$ et $\tau = 0$, centre. Attraction si et seulement si $\tau < 0$ et $\delta > 0$.`,
      r`**Linéarisation :** toutes les parties réelles $< 0$, asymptotiquement stable ; une partie réelle $> 0$, instable ; sinon, on ne sait pas.`,
      r`**Liapounov :** $V > 0$ hors de $a$ et $\dot{V} \le 0$, stable ; $\dot{V} < 0$ hors de $a$, asymptotiquement stable. **Intégrale première :** $\dot{H} = 0$, les orbites suivent les lignes de niveau.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de Cauchy-Lipschitz.`, a: r`Si $f : U \to \mathbb{R}^n$ est continue et localement lipschitzienne en $x$ (par exemple de classe $\mathcal{C}^1$), chaque problème de Cauchy de donnée $(t_0, x_0) \in U$ a une unique solution maximale. Elle est définie sur un intervalle ouvert.` },
      { q: r`Quelle équation intégrale équivaut à $x' = f(t, x)$, $x(t_0) = x_0$ ?`, a: r`$x(t) = x_0 + \displaystyle\int_{t_0}^t f(s, x(s))\,ds$, avec $x$ continue.` },
      { q: r`Donner un problème de Cauchy qui a plusieurs solutions.`, a: r`$x' = 2\sqrt{|x|}$, $x(0) = 0$ : la fonction nulle, et les fonctions nulles jusqu'à $a \ge 0$ puis égales à $(t - a)^2$.` },
      { q: r`Que se passe-t-il en $T_+$ si $T_+ < \sup I$ ?`, a: r`La solution sort de tout compact. Pour $f$ définie sur $I \times \mathbb{R}^n$, $\|x(t)\| \to +\infty$.` },
      { q: r`Sur quel intervalle est définie la solution de $x' = x^2$, $x(0) = x_0 > 0$ ?`, a: r`Sur $\left]-\infty ; \frac{1}{x_0}\right[$ : $x(t) = \dfrac{x_0}{1 - x_0t}$ explose en $\frac{1}{x_0}$.` },
      { q: r`Énoncer le lemme de Gronwall.`, a: r`Si $\varphi$ et $a \ge 0$ sont continues et $\varphi(t) \le c + \int_{t_0}^t a\varphi$ pour $t \ge t_0$, alors $\varphi(t) \le c\,\exp\left(\int_{t_0}^t a\right)$.` },
      { q: r`Donner un critère simple pour que toutes les solutions soient globales.`, a: r`$\|f(t, x)\| \le a(t)\|x\| + b(t)$ avec $a$ et $b$ continues sur $I$ (croissance au plus affine).` },
      { q: r`Que peut-on dire d'une solution non constante de $x' = f(x)$ en dimension $1$ ?`, a: r`Elle est strictement monotone. Si elle est bornée au voisinage de $T_+$, alors $T_+ = +\infty$ et elle tend vers un équilibre.` },
      { q: r`Comment reconnaître un col, un nœud, un foyer, un centre avec $\tau$ et $\delta$ ?`, a: r`Col : $\delta < 0$. Nœud : $\delta > 0$ et $\tau^2 \ge 4\delta$. Foyer : $0 < \tau^2 < 4\delta$. Centre : $\delta > 0$ et $\tau = 0$.` },
      { q: r`Quand la linéarisation ne permet-elle pas de conclure ?`, a: r`Quand aucune valeur propre de $Df(a)$ n'a de partie réelle strictement positive, mais qu'au moins une a une partie réelle nulle.` },
      { q: r`Qu'est-ce qu'une fonction de Liapounov en $a$ ?`, a: r`Une fonction $V$ de classe $\mathcal{C}^1$, nulle en $a$, strictement positive ailleurs près de $a$, avec $\dot{V} = \langle \nabla V, f \rangle \le 0$. L'équilibre est alors stable ; il l'est asymptotiquement si $\dot{V} < 0$ hors de $a$.` },
      { q: r`Donner une intégrale première du pendule $x' = y$, $y' = -\sin x$.`, a: r`L'énergie $H(x, y) = \frac{y^2}{2} - \cos x$.` },
      { q: r`Quelles sont les moyennes sur une période pour $x' = x(a - by)$, $y' = y(-c + dx)$ ?`, a: r`$\frac{c}{d}$ pour $x$ et $\frac{a}{b}$ pour $y$ : ce sont les coordonnées de l'équilibre.` },
      { q: r`Quel est le portrait de $X' = AX$ quand la valeur propre $\lambda \neq 0$ est double ?`, a: r`Un nœud. Si $A = \lambda I_2$, c'est une étoile. Sinon, il n'y a qu'une droite propre, et toutes les orbites lui sont tangentes en l'origine : $e^{tA} = e^{\lambda t}\big(I_2 + t(A - \lambda I_2)\big)$.` }
    ]
  };
})();
