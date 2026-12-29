/**
 * Agrégation, chapitre 16 : équations différentielles (existence, systèmes linéaires, étude qualitative).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-16';

  const COURSE = {
    title: 'AG-16 : Équations différentielles : existence, systèmes linéaires, étude qualitative',
    domain: 'Analyse',
    scope: 'both',
    intro: r`La plupart des équations différentielles n'ont pas de solution que l'on sache écrire. On peut pourtant répondre à presque toutes les questions utiles : la solution existe-t-elle ? Est-elle unique ? Jusqu'à quel instant ? Que devient-elle à long terme ?

**La démarche du chapitre :** d'abord l'existence et l'unicité, puis les équations linéaires, que l'on sait résoudre, enfin l'étude qualitative, qui décrit les solutions sans les calculer.`,
    prerequis: [
      { id: 'L2-EDO', pour: r`équations linéaires d'ordre $1$ et $2$` },
      { id: 'agreg-02', pour: r`exponentielle de matrices, décomposition de Dunford` },
      { id: 'agreg-12', pour: r`complétude et théorème du point fixe` },
      { id: 'agreg-15', pour: r`différentielle, inégalité des accroissements finis` }
    ],
    objectives: [
      r`Énoncer et appliquer le théorème de Cauchy-Lipschitz, en distinguant solution locale, maximale et globale.`,
      r`Justifier qu'une solution est globale : majoration, énergie, confinement dans un compact.`,
      r`Résoudre un système linéaire, à coefficients constants ou non : exponentielle, résolvante, formule de Duhamel, wronskien.`,
      r`Tracer un portrait de phase plan à l'aide des équilibres, des intégrales premières et du sens de parcours.`,
      r`Étudier la stabilité d'un équilibre et traiter les exemples classiques : pendule, proies et prédateurs, mouvement des planètes.`
    ],
    keyPoints: [
      {
        title: '1. Existence et unicité : le théorème de Cauchy-Lipschitz',
        content: r`Soit $U$ un ouvert de $\mathbb{R} \times \mathbb{R}^n$ et $f : U \to \mathbb{R}^n$ continue.

:::definition Solution, solution maximale
• Une **solution** de $x' = f(t, x)$ est une fonction dérivable $x$, définie sur un **intervalle** $J$ non réduit à un point, telle que $(t, x(t)) \in U$ et $x'(t) = f(t, x(t))$ pour tout $t \in J$.
• Elle est **maximale** si aucune solution définie sur un intervalle strictement plus grand ne la prolonge.
:::

:::theoreme Théorème de Cauchy-Lipschitz
On suppose $f$ continue et **localement lipschitzienne par rapport à $x$** : tout point de $U$ a un voisinage sur lequel $\|f(t, x) - f(t, y)\| \leq k\|x - y\|$. C'est le cas si $f$ est de classe $\mathcal{C}^1$.

Alors, pour tout $(t_0, x_0) \in U$, il existe une unique solution maximale telle que $x(t_0) = x_0$. Son intervalle de définition $]T_- ; T_+[$ est **ouvert**, et toute autre solution du problème de Cauchy en est une restriction.
:::

:::corollaire
• Deux courbes intégrales maximales distinctes ne se coupent pas : les graphes des solutions maximales forment une partition de $U$.
• Si $f$ est de classe $\mathcal{C}^k$, les solutions sont de classe $\mathcal{C}^{k+1}$.
:::

:::contre-exemple Sans l'hypothèse de Lipschitz, l'unicité peut disparaître
Le problème $x' = 2\sqrt{|x|}$, $x(0) = 0$ a une infinité de solutions : la fonction nulle et, pour chaque $a \geq 0$, la fonction nulle sur $]-\infty ; a]$, égale à $(t - a)^2$ pour $t \geq a$. La fonction $\sqrt{|x|}$ n'est lipschitzienne sur aucun voisinage de $0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 208" width="400" height="208" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plusieurs solutions de x′ = 2√|x| partant de (0 ; 0) : la solution nulle, et pour a = 0, 1 et 2, une solution qui reste nulle jusqu'à l'instant a puis décolle en parabole (t − a)²." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="180" x2="380" y2="180" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="50" y1="200" x2="50" y2="15" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M50,180 L53.2,179.9 L56.4,179.7 L59.5,179.4 L62.7,179 L65.9,178.4 L69.1,177.7 L72.3,176.9 L75.4,176 L78.6,174.9 L81.8,173.7 L85,172.4 L88.2,170.9 L91.3,169.4 L94.5,167.7 L97.7,165.8 L100.9,163.9 L104.1,161.8 L107.2,159.6 L110.4,157.3 L113.6,154.8 L116.8,152.3 L120,149.5 L123.1,146.7 L126.3,143.8 L129.5,140.7 L132.7,137.5 L135.9,134.1 L139,130.7 L142.2,127.1 L145.4,123.4 L148.6,119.5 L151.8,115.6 L154.9,111.5 L158.1,107.3 L161.3,102.9 L164.5,98.5 L167.7,93.9 L170.8,89.1 L174,84.3 L177.2,79.3 L180.4,74.2 L183.6,69 L186.7,63.7 L189.9,58.2 L193.1,52.6 L196.3,46.9 L199.5,41 L202.6,35 L205.8,28.9 L209,22.7" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><text x="213" y="14.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">a = 0</text><path d="M125,180 L128.2,179.9 L131.4,179.7 L134.5,179.4 L137.7,179 L140.9,178.4 L144.1,177.7 L147.3,176.9 L150.4,176 L153.6,174.9 L156.8,173.7 L160,172.4 L163.2,170.9 L166.3,169.4 L169.5,167.7 L172.7,165.8 L175.9,163.9 L179.1,161.8 L182.2,159.6 L185.4,157.3 L188.6,154.8 L191.8,152.3 L195,149.5 L198.1,146.7 L201.3,143.8 L204.5,140.7 L207.7,137.5 L210.9,134.1 L214,130.7 L217.2,127.1 L220.4,123.4 L223.6,119.5 L226.8,115.6 L229.9,111.5 L233.1,107.3 L236.3,102.9 L239.5,98.5 L242.7,93.9 L245.8,89.1 L249,84.3 L252.2,79.3 L255.4,74.2 L258.6,69 L261.7,63.7 L264.9,58.2 L268.1,52.6 L271.3,46.9 L274.5,41 L277.6,35 L280.8,28.9 L284,22.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><text x="288" y="14.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="middle">a = 1</text><path d="M200,180 L203.2,179.9 L206.4,179.7 L209.5,179.4 L212.7,179 L215.9,178.4 L219.1,177.7 L222.3,176.9 L225.4,176 L228.6,174.9 L231.8,173.7 L235,172.4 L238.2,170.9 L241.3,169.4 L244.5,167.7 L247.7,165.8 L250.9,163.9 L254.1,161.8 L257.2,159.6 L260.4,157.3 L263.6,154.8 L266.8,152.3 L270,149.5 L273.1,146.7 L276.3,143.8 L279.5,140.7 L282.7,137.5 L285.9,134.1 L289,130.7 L292.2,127.1 L295.4,123.4 L298.6,119.5 L301.8,115.6 L304.9,111.5 L308.1,107.3 L311.3,102.9 L314.5,98.5 L317.7,93.9 L320.8,89.1 L324,84.3 L327.2,79.3 L330.4,74.2 L333.6,69 L336.7,63.7 L339.9,58.2 L343.1,52.6 L346.3,46.9 L349.5,41 L352.6,35 L355.8,28.9 L359,22.7" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.2" stroke-linejoin="round"/><text x="363" y="14.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-violet, #7c3aed)" text-anchor="middle">a = 2</text><path d="M20,180 L380,180" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="180" r="4" fill="var(--text-main, #0f172a)"/><text x="372" y="198" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">t</text><text x="58" y="28" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">x</text><text x="230" y="198" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-bleu, #2563eb)">solution nulle</text></svg>

:::methode Équation d'ordre $2$
L'équation $x'' = g(t, x, x')$ se ramène à l'ordre $1$ en posant $X = (x, x')$. La condition initiale porte alors sur $x(t_0)$ **et** $x'(t_0)$.
:::

:::question Les solutions $\sin t$ et $\sin 2t$ de deux équations d'ordre $2$ se coupent en $0$. Et deux solutions de $x'' + x = 0$ ?
Elles peuvent aussi se couper : $\sin t$ et $2\sin t$ valent $0$ en $0$. Ce qui est interdit, c'est d'avoir au même instant la même valeur **et** la même dérivée. L'unicité porte sur $(x, x')$.
:::`
      },
      {
        title: '2. Jusqu\'à quand la solution existe-t-elle ?',
        content: r`:::exemple Explosion en temps fini
La solution de $x' = x^2$, $x(0) = x_0 > 0$ est $x(t) = \dfrac{x_0}{1 - x_0 t}$. Elle n'est définie que sur $\left]-\infty ; \frac{1}{x_0}\right[$, alors que le second membre est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$.
:::

:::theoreme Critère d'explosion
Soit $I$ un intervalle ouvert, $f : I \times \mathbb{R}^n \to \mathbb{R}^n$ de classe $\mathcal{C}^1$ et $x$ une solution maximale sur $]T_- ; T_+[$. Si $T_+ < \sup I$, alors $x$ n'est pas bornée au voisinage de $T_+$.
:::

:::demonstration
1. Supposons $x$ bornée sur $[t_0 ; T_+[$, à valeurs dans une boule fermée $B$. Comme $f$ est continue sur le compact $[t_0 ; T_+] \times B$, $x' = f(t, x)$ est bornée.
2. Donc $x$ est lipschitzienne. D'après le critère de Cauchy, elle a une limite $\ell$ en $T_+$.
3. On relance le problème de Cauchy en $(T_+, \ell)$. En recollant, on obtient une solution qui prolonge $x$ au-delà de $T_+$.
4. Cela contredit la maximalité de $x$.
:::

Le même argument s'applique à un système autonome $x' = f(x)$ sur un ouvert $\Omega$ : si $x$ reste dans un **compact de $\Omega$** sur $[t_0 ; T_+[$, alors $T_+ = +\infty$.

:::methode Montrer qu'une solution est globale
• **Croissance au plus affine.** Si $\|f(t, x)\| \leq a(t)\|x\| + b(t)$ avec $a, b$ continues sur $I$, toutes les solutions maximales sont définies sur $I$. C'est le cas des équations linéaires.
• **Énergie.** Une fonction positive, décroissante le long des solutions et qui contrôle la norme, donne le confinement.
• **Barrières.** En dimension $1$, une solution ne traverse pas une solution constante : elle reste coincée entre deux équilibres.
:::

:::exemple Équation logistique
Pour $x' = x(1 - x)$ et $0 < x(0) < 1$, les solutions constantes $0$ et $1$ servent de barrières : $0 < x(t) < 1$. La solution est bornée, donc définie sur $\mathbb{R}$.
:::

:::question Pourquoi « $f$ de classe $\mathcal{C}^\infty$ sur $\mathbb{R}^n$ » n'entraîne-t-il pas que les solutions sont définies sur $\mathbb{R}$ ?
Parce que la régularité ne limite pas la croissance. Pour $x' = x^2$, plus $x$ est grand, plus il augmente vite, et l'infini est atteint en temps fini. Maximale ne veut pas dire globale.
:::`
      },
      {
        title: '3. Lemme de Grönwall et sortie de tout compact',
        scope: 'externe',
        content: r`:::theoreme Lemme de Grönwall
Soit $\varphi, a : [t_0 ; T[ \to \mathbb{R}$ continues, avec $a \geq 0$, et $c \in \mathbb{R}$. Si $\varphi(t) \leq c + \displaystyle\int_{t_0}^t a(s)\varphi(s)\,ds$ pour tout $t$, alors
$$\varphi(t) \leq c \exp\left(\int_{t_0}^t a(s)\,ds\right).$$
:::

:::demonstration
1. On note $\psi(t)$ le membre de droite de l'hypothèse. Alors $\varphi \leq \psi$ et $\psi(t_0) = c$.
2. Comme $a \geq 0$, $\psi' = a\varphi \leq a\psi$.
3. Donc $t \mapsto \psi(t)\exp\big(-\int_{t_0}^t a\big)$ est décroissante. Elle vaut $c$ en $t_0$, d'où $\varphi(t) \leq \psi(t) \leq c\exp\big(\int_{t_0}^ta\big)$.
:::

:::exemple Dépendance par rapport à la donnée initiale
Si $f$ est $k$-lipschitzienne en $x$, on applique le lemme à $\varphi(t) = \|x(t) - y(t)\|$, avec $c = \|x(t_0) - y(t_0)\|$. Deux solutions vérifient donc
$$\|x(t) - y(t)\| \leq \|x(t_0) - y(t_0)\|\,e^{k|t - t_0|}.$$
Une petite erreur initiale reste petite sur un temps borné, mais elle peut croître exponentiellement.
:::

:::theoreme Sortie de tout compact
Soit $f : I \times \Omega \to \mathbb{R}^n$ continue et localement lipschitzienne en $x$, et $x$ une solution maximale sur $]T_- ; T_+[$. Si $T_+ < \sup I$, alors, pour tout compact $K \subset \Omega$, il existe $\tau < T_+$ tel que $x(t) \notin K$ pour tout $t \in {]\tau ; T_+[}$.
:::

Si $\Omega = \mathbb{R}^n$, cela signifie que $\|x(t)\| \to +\infty$ quand $t \to T_+$. C'est plus fort que « $x$ n'est pas bornée ».

:::attention
On utilise ici que les fermés bornés sont compacts, donc la dimension finie. Dans un espace de Banach de dimension infinie, une solution maximale peut rester bornée alors que $T_+ < \sup I$.
:::`
      },
      {
        title: r`4. Systèmes linéaires $X' = A(t)X + B(t)$`,
        content: r`Soit $I$ un intervalle, $A : I \to \mathcal{M}_n(\mathbb{K})$ et $B : I \to \mathbb{K}^n$ continues.

:::theoreme Cauchy-Lipschitz linéaire
Pour tout $(t_0, X_0) \in I \times \mathbb{K}^n$, il existe une unique solution définie sur $I$ **tout entier** telle que $X(t_0) = X_0$.
:::

:::corollaire Structure de l'ensemble des solutions
• L'ensemble $S_H$ des solutions de $X' = A(t)X$ est un espace vectoriel de **dimension $n$** : $X \mapsto X(t_0)$ est un isomorphisme de $S_H$ sur $\mathbb{K}^n$.
• L'ensemble des solutions de l'équation complète est un espace affine de direction $S_H$.
:::

:::definition Résolvante
$R(t, s)$ est l'unique solution matricielle de $\partial_t R = A(t)R$, $R(s, s) = I_n$. Elle vérifie $R(t, s)R(s, u) = R(t, u)$ et transporte la solution de l'instant $s$ à l'instant $t$ : $X(t) = R(t, s)X(s)$.
:::

:::theoreme Formule de Duhamel (variation des constantes)
$$X(t) = R(t, t_0)X_0 + \int_{t_0}^t R(t, s)B(s)\,ds.$$
:::

:::theoreme Wronskien et formule de Liouville
Si $X_1, \dots, X_n \in S_H$ et $W = \det(X_1, \dots, X_n)$, alors $W' = \operatorname{tr}(A(t))\,W$. Donc $W$ est identiquement nul ou ne s'annule jamais.
:::

:::exemple En dimension $1$
Pour $x' = 2tx + 1$ : $R(t, s) = e^{t^2 - s^2}$. La solution nulle en $0$ est $x(t) = \int_0^te^{t^2 - s^2}\,ds$.
:::

:::attention
$\exp\left(\int_{t_0}^t A(s)\,ds\right)$ n'est **pas** la résolvante en général. C'est le cas si $A(t)$ et $\int_{t_0}^t A$ commutent pour tout $t$, par exemple si $n = 1$ ou si $A$ est constante.
:::

:::question Que dit la formule de Liouville pour le système $x' = y$, $y' = -x$ ?
La trace de $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ est nulle : le wronskien est constant. Avec les solutions $(\cos t, -\sin t)$ et $(\sin t, \cos t)$, on trouve en effet $\cos^2t + \sin^2t = 1$. Géométriquement, l'évolution conserve les aires.
:::`
      },
      {
        title: '5. Coefficients constants : l\'exponentielle de matrice',
        content: r`:::theoreme
Si $A$ est constante, $R(t, s) = e^{(t - s)A}$. La solution de $X' = AX + B(t)$ est
$$X(t) = e^{(t - t_0)A}X_0 + \int_{t_0}^t e^{(t - s)A}B(s)\,ds.$$
:::

:::propriete Forme des solutions
Notons $E_\lambda$ les sous-espaces caractéristiques complexes de $A$, et $X_0 = \sum_\lambda v_\lambda$ avec $v_\lambda \in E_\lambda$. Alors
$$e^{tA}X_0 = \sum_\lambda e^{\lambda t} \sum_{k < m_\lambda} \frac{t^k}{k!}(A - \lambda I)^k v_\lambda.$$
:::

Chaque valeur propre donne donc une exponentielle, multipliée par un polynôme en $t$ : le comportement à l'infini se lit sur les parties réelles.

:::theoreme Comportement en $+\infty$
• Toutes les solutions tendent vers $0$ si et seulement si $\operatorname{Re}\lambda < 0$ pour toute valeur propre. Alors, si $0 < \alpha < \min_\lambda |\operatorname{Re}\lambda|$, il existe $C$ tel que $\|e^{tA}\| \leq Ce^{-\alpha t}$ pour $t \geq 0$.
• Toutes les solutions sont bornées sur $\mathbb{R}_+$ si et seulement si $\operatorname{Re}\lambda \leq 0$ pour tout $\lambda$, avec $E_\lambda = \ker(A - \lambda I)$ dès que $\operatorname{Re}\lambda = 0$.
:::

La démonstration est dans le cinquième développement.

:::theoreme Équation scalaire d'ordre $n$
L'espace des solutions complexes de $y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_0 y = 0$ a pour base les fonctions $t \mapsto t^k e^{\lambda t}$, où $\lambda$ parcourt les racines du polynôme caractéristique et $0 \leq k < m_\lambda$.
:::

C'est le lemme des noyaux appliqué à l'opérateur de dérivation.

:::methode Second membre $P(t)e^{\mu t}$
On cherche une solution $t^m Q(t)e^{\mu t}$ avec $\deg Q = \deg P$, où $m$ est la multiplicité de $\mu$ comme racine du polynôme caractéristique. Si $m \geq 1$, il y a **résonance**.
:::

:::exemple Résonance
$y'' + y = \cos t$ : on passe à $e^{it}$, et $i$ est racine simple. On cherche $y = ate^{it}$ : $2ia\,e^{it} = e^{it}$ donne $a = -\frac i2$. La partie réelle est $\frac{t\sin t}{2}$, solution non bornée alors que le second membre est borné.
:::`
      },
      {
        title: '6. Équations linéaires du second ordre',
        content: r`On considère $(E) : y'' + a(t)y' + b(t)y = c(t)$, avec $a, b, c$ continues sur un intervalle $I$. Avec $X = (y, y')$, c'est le système $X' = A(t)X + (0, c(t))$ où $A(t) = \begin{pmatrix} 0 & 1 \\ -b(t) & -a(t) \end{pmatrix}$. Le problème de Cauchy a donc une unique solution sur $I$, et $\dim S_H = 2$.

:::propriete Wronskien
Pour $y_1, y_2 \in S_H$, on pose $W = y_1y_2' - y_1'y_2$. Alors $W' = -a(t)W$. La famille $(y_1, y_2)$ est une base de $S_H$ si et seulement si $W$ ne s'annule pas ; il suffit de le vérifier en un point.
:::

:::methode Résoudre
• **Une solution $y_1$ de l'équation homogène est connue** et ne s'annule pas sur $I$ : on pose $y = zy_1$. On obtient une équation du premier ordre en $z'$.
• **Une base $(y_1, y_2)$ est connue** : on cherche $y = \lambda y_1 + \mu y_2$ avec $\lambda'y_1 + \mu'y_2 = 0$ et $\lambda'y_1' + \mu'y_2' = c$. C'est un système de Cramer, de déterminant $W$.
:::

:::exemple
$t^2y'' - 2y = 0$ sur $]0 ; +\infty[$ : $y_1 = t^2$ est solution. Avec $y = t^2z$ : $t^2z'' + 4tz' = 0$, donc $z' = \frac{C}{t^4}$ et $z = \frac{C_1}{t^3} + C_2$. Les solutions sont les $C_1t^{-1} + C_2t^2$.
:::

:::propriete Zéros des solutions
Si $y \in S_H$ n'est pas nulle, ses zéros sont simples (sinon $y(t_0) = y'(t_0) = 0$, donc $y = 0$) et isolés. Deux solutions réelles indépendantes n'ont aucun zéro commun, et leurs zéros sont entrelacés.
:::

:::theoreme Comparaison de Sturm
Soit $q_1 \leq q_2$ continues, $y_1'' + q_1y_1 = 0$ et $y_2'' + q_2y_2 = 0$, avec $y_1$ et $y_2$ non nulles. Entre deux zéros consécutifs $\alpha < \beta$ de $y_1$, la fonction $y_2$ s'annule au moins une fois dans $[\alpha ; \beta[$.

Si $q_1 < q_2$ sur $]\alpha ; \beta[$, elle s'annule dans l'intervalle ouvert $]\alpha ; \beta[$.
:::

:::exemple Compter des zéros sans résoudre
Si $q \geq 1$ sur $\mathbb{R}$, toute solution de $y'' + qy = 0$ s'annule au moins une fois sur chaque intervalle $[\alpha ; \alpha + \pi[$ : on compare à $y_1(t) = \sin(t - \alpha)$, solution de $y'' + y = 0$.
:::`
      },
      {
        title: '7. Équations non linéaires que l\'on sait ramener à une intégrale',
        content: r`Une bonne inconnue suffit souvent à revenir à une équation connue.

| Forme | Changement d'inconnue | On obtient |
|:---|:---|:---|
| Homogène : $x' = \varphi\big(\frac xt\big)$ | $x = tz$ | $tz' = \varphi(z) - z$, séparable |
| Bernoulli : $x' = a(t)x + b(t)x^\alpha$, $x > 0$, $\alpha \neq 0, 1$ | $z = x^{1 - \alpha}$ | une équation linéaire |
| Riccati : $x' = a(t)x^2 + b(t)x + c(t)$, solution $x_0$ connue | $x = x_0 + z$ | Bernoulli avec $\alpha = 2$ |
| Newton : $x'' = -V'(x)$ | énergie $\frac12x'^2 + V(x)$ constante | une équation d'ordre $1$ |

Il reste le cas de base, auquel les autres se ramènent.

:::methode Variables séparables : $x' = g(t)h(x)$, avec $h$ de classe $\mathcal{C}^1$
1. Chercher les zéros de $h$ : ce sont les solutions constantes.
2. Par **unicité**, une autre solution ne les rencontre jamais : $h(x(t))$ garde un signe constant.
3. On peut alors diviser et intégrer $\dfrac{x'}{h(x)} = g(t)$, puis exprimer $x$ et préciser son intervalle.
:::

:::exemple Équation logistique
$x' = x(1 - x)$ : les solutions constantes sont $0$ et $1$. Pour $0 < x < 1$, $\frac{x'}{x(1 - x)} = \frac{x'}{x} + \frac{x'}{1 - x} = 1$ donne $\ln\frac{x}{1 - x} = t + C$. Donc $x(t) = \frac{1}{1 + Ke^{-t}}$, avec $K = \frac{1 - x(0)}{x(0)} > 0$.
:::

:::remarque Invariances
Si l'équation est invariante par une famille de transformations, on choisit une inconnue adaptée. Une équation autonome est invariante par translation du temps ; une équation homogène, par homothétie.
:::

:::attention
Une résolution formelle (« on divise par $x$ ») se justifie toujours par l'unicité dans le problème de Cauchy.
:::`
      },
      {
        title: '8. Systèmes autonomes et portraits de phase',
        content: r`Soit $f : \Omega \to \mathbb{R}^n$ de classe $\mathcal{C}^1$ sur un ouvert $\Omega$. Si $x$ est solution de $x' = f(x)$, alors $t \mapsto x(t + \tau)$ aussi : seul compte le point de départ, pas l'instant.

:::definition Orbites
Une **orbite** est l'image d'une solution maximale. Les orbites forment une partition de $\Omega$ : deux orbites distinctes ne se coupent pas. Il y en a trois types :
• un point d'équilibre ($f(a) = 0$) ;
• une courbe fermée (solution périodique) ;
• l'image d'une solution injective.
:::

:::methode Outils pour tracer un portrait plan
• Les équilibres.
• Les isoclines $x' = 0$ et $y' = 0$ : elles délimitent les régions où le sens de parcours est constant.
• Les symétries du système.
• Une **intégrale première** $H$, constante sur chaque orbite : $\langle \nabla H, f \rangle = 0$.
:::

:::theoreme Systèmes linéaires plans $X' = AX$ avec $\det A \neq 0$
L'origine est le seul équilibre. Sa nature se lit sur $\tau = \operatorname{tr} A$ et $\delta = \det A$ (tableau).
:::

| Condition | Valeurs propres | Origine |
|:---|:---|:---|
| $\delta < 0$ | réelles, de signes opposés | col (instable) |
| $\delta > 0$, $\tau^2 \geq 4\delta$ | réelles, de même signe | nœud, stable si $\tau < 0$ |
| $0 < \tau^2 < 4\delta$ | conjuguées, non réelles | foyer, stable si $\tau < 0$ |
| $\delta > 0$, $\tau = 0$ | imaginaires pures | centre |

<svg class="geo-svg-figure" viewBox="0 0 880 232" role="img" aria-label="Quatre portraits de phase linéaires : nœud stable, foyer stable, col et centre" fill="none" stroke="currentColor" stroke-width="2" style="max-width:560px;width:100%"><path d="M190 20L168 58L152 78L141 88L132 94L126 97L122 98L119 99L116 100L114 100M30 20L52 58L68 78L79 88L88 94L94 97L98 98L101 99L104 100L106 100M190 180L168 142L152 122L141 112L132 106L126 103L122 102L119 101L116 100L114 100M30 180L52 142L68 122L79 112L88 106L94 103L98 102L101 101L104 100L106 100M146 20L136 58L129 78L124 88L120 94L117 97L115 98L114 99L113 100L112 100M74 20L84 58L91 78L96 88L100 94L103 97L105 98L106 99L107 100L108 100M146 180L136 142L129 122L124 112L120 106L117 103L115 102L114 101L113 100L112 100M74 180L84 142L91 122L96 112L100 106L103 103L105 102L106 101L107 100L108 100M410 100L401 78L387 61L370 50L351 45L334 45L318 50L306 59L298 70L293 83L293 95L295 106L301 114L308 121L316 124L325 125L332 124L338 121L343 116L346 111L347 105L347 100L345 95L342 92L338 90L334 88L331 89L327 90L325 92L323 94L322 97L322 99M250 100L259 122L273 139L290 150L309 155L326 155L342 150L354 141L362 130L367 117L367 105L365 94L359 86L352 79L344 76L335 75L328 76L322 79L317 84L314 89L313 95L313 100L315 105L318 108L322 110L326 112L329 111L333 110L335 108L337 106L338 103L338 101M560 20L563 39L566 53L571 64L578 72L586 79L597 84L611 87L630 90M578 20L582 30L586 38L592 46L597 53L604 58L612 64L620 68L630 72M560 180L563 161L566 147L571 136L578 128L586 121L597 116L611 113L630 110M578 180L582 170L586 162L592 154L597 147L604 142L612 136L620 132L630 128M540 20L537 39L534 53L529 64L522 72L514 79L503 84L489 87L470 90M522 20L518 30L514 38L508 46L503 53L496 58L488 64L480 68L470 72M540 180L537 161L534 147L529 136L522 128L514 121L503 116L489 113L470 110M522 180L518 170L514 162L508 154L503 147L496 142L488 136L480 132L470 128"/><path d="M178 55L165 61L168 47M52 47L55 61L42 55M168 153L165 139L178 145M42 145L55 139L52 153M144 52L135 62L133 48M87 48L85 62L76 52M133 152L135 138L144 148M76 148L85 138L87 152M358 52L345 44L359 39M302 148L315 156L301 161M577 63L583 77L569 73M597 43L602 57L588 53M569 127L583 123L577 137M588 147L602 143L597 157M531 73L517 77L523 63M512 53L498 57L503 43M523 137L517 123L531 127M503 157L498 143L512 147M777 87L763 80L777 73M777 70L763 63L777 56M777 53L763 46L777 39"/><path d="M470 100h160M550 20v160" stroke-width="1"/><ellipse cx="770" cy="100" rx="28" ry="20"/><ellipse cx="770" cy="100" rx="52" ry="37"/><ellipse cx="770" cy="100" rx="76" ry="54"/><circle cx="110" cy="100" r="4.4" fill="currentColor"/><circle cx="330" cy="100" r="4.4" fill="currentColor"/><circle cx="550" cy="100" r="4.4" fill="currentColor"/><circle cx="770" cy="100" r="4.4" fill="currentColor"/><g fill="currentColor" stroke="none" font-size="22"><text x="110" y="216" text-anchor="middle">Nœud stable</text><text x="330" y="216" text-anchor="middle">Foyer stable</text><text x="550" y="216" text-anchor="middle">Col</text><text x="770" y="216" text-anchor="middle">Centre</text></g></svg>

:::exemple
$A = \begin{pmatrix} -1 & -2 \\ 2 & -1 \end{pmatrix}$ : $\tau = -2$, $\delta = 5$ et $\tau^2 = 4 < 20$. L'origine est un foyer stable. Les valeurs propres sont $-1 \pm 2i$ : les solutions s'enroulent autour de $0$ et leur norme est multipliée par $e^{-t}$.
:::

:::propriete En dimension 1
Une solution non constante de $x' = f(x)$, avec $f : \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^1$, est strictement monotone. Si elle est bornée au voisinage de $+\infty$, elle converge vers un zéro de $f$.
:::

:::question Une équation $x' = f(x)$ en dimension $1$ peut-elle avoir une solution périodique non constante ?
Non : la solution serait strictement monotone et périodique, ce qui est contradictoire. Il faut au moins deux dimensions pour osciller.
:::`
      },
      {
        title: '9. Stabilité des équilibres',
        scope: 'externe',
        content: r`Soit $a$ un équilibre de $x' = f(x)$, avec $f$ de classe $\mathcal{C}^1$.

:::definition
• $a$ est **stable** si, pour tout voisinage $V$ de $a$, il existe un voisinage $W$ de $a$ tel que toute solution issue de $W$ soit définie sur $\mathbb{R}_+$ et reste dans $V$.
• $a$ est **asymptotiquement stable** s'il est stable et si toute solution issue d'un point assez proche de $a$ tend vers $a$ en $+\infty$.
:::

Pour $X' = AX$, l'origine est asymptotiquement stable si et seulement si toutes les valeurs propres ont une partie réelle strictement négative (partie 5).

:::theoreme Linéarisation
• Si toutes les valeurs propres de $Df(a)$ ont une partie réelle strictement négative, $a$ est asymptotiquement stable.
• Si l'une d'elles a une partie réelle strictement positive, $a$ est instable.
:::

:::contre-exemple Dans les autres cas, on ne peut pas conclure
En dimension $1$, $0$ est asymptotiquement stable pour $x' = -x^3$ et instable pour $x' = x^3$. Les deux linéarisés sont nuls.
:::

:::theoreme Fonction de Liapounov
Soit $V$ de classe $\mathcal{C}^1$ au voisinage de $a$, avec $V(a) = 0$ et $V > 0$ ailleurs.
• Si $\langle \nabla V, f \rangle \leq 0$, l'équilibre est stable.
• Si cette quantité est strictement négative hors de $a$, il est asymptotiquement stable.
:::

:::exemple
Pour $x' = -y - x^3$, $y' = x - y^3$, le linéarisé en $(0, 0)$ est un centre : on ne peut rien en déduire. Mais $V = x^2 + y^2$ donne $\langle \nabla V, f \rangle = -2(x^4 + y^4) < 0$ hors de l'origine. L'équilibre est asymptotiquement stable.
:::`
      },
      {
        title: '10. Deux exemples de mécanique : pendule et planètes',
        content: r`:::exemple Le pendule : $\theta'' + \sin\theta = 0$ (unités normalisées)
Les équilibres sont les $\theta \in \pi\mathbb{Z}$. L'énergie $E = \frac{1}{2}\theta'^2 - \cos\theta$ est constante, et $\theta'^2 \leq 2(E + 1)$ : les solutions sont globales.
• $-1 < E < 1$ : oscillations périodiques autour de la position basse, non isochrones.
• $E = 1$ : équilibre haut, ou solutions qui s'en approchent en un temps infini (séparatrices).
• $E > 1$ : $\theta'$ ne s'annule pas, le pendule tourne toujours dans le même sens.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 238" width="420" height="238" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Portrait de phase du pendule. Autour de 0, des courbes fermées : oscillations. Une séparatrice relie −π et π. Au-delà, des courbes ondulées qui ne coupent pas l'axe horizontal : le pendule tourne toujours dans le même sens." xmlns="http://www.w3.org/2000/svg"><line x1="15" y1="120" x2="405" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="210" y1="12" x2="210" y2="228" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><path d="M161.8,120 L161.8,118.5 L162,116.9 L162.4,115.4 L162.8,113.9 L163.4,112.4 L164.1,110.9 L165,109.5 L165.9,108 L167,106.6 L168.2,105.2 L169.6,103.9 L171,102.6 L172.5,101.3 L174.2,100.1 L175.9,98.9 L177.7,97.8 L179.7,96.7 L181.7,95.7 L183.7,94.8 L185.9,93.9 L188.1,93.1 L190.4,92.4 L192.7,91.7 L195.1,91.2 L197.5,90.7 L200,90.3 L202.5,90 L205,89.8 L207.5,89.6 L210,89.6 L212.5,89.6 L215,89.8 L217.5,90 L220,90.3 L222.5,90.7 L224.9,91.2 L227.3,91.7 L229.6,92.4 L231.9,93.1 L234.1,93.9 L236.3,94.8 L238.3,95.7 L240.3,96.7 L242.3,97.8 L244.1,98.9 L245.8,100.1 L247.5,101.3 L249,102.6 L250.4,103.9 L251.8,105.2 L253,106.6 L254.1,108 L255,109.5 L255.9,110.9 L256.6,112.4 L257.2,113.9 L257.6,115.4 L258,116.9 L258.2,118.5 L258.2,120 L258.2,120 L258.2,121.5 L258,123.1 L257.6,124.6 L257.2,126.1 L256.6,127.6 L255.9,129.1 L255,130.5 L254.1,132 L253,133.4 L251.8,134.8 L250.4,136.1 L249,137.4 L247.5,138.7 L245.8,139.9 L244.1,141.1 L242.3,142.2 L240.3,143.3 L238.3,144.3 L236.3,145.2 L234.1,146.1 L231.9,146.9 L229.6,147.6 L227.3,148.3 L224.9,148.8 L222.5,149.3 L220,149.7 L217.5,150 L215,150.2 L212.5,150.4 L210,150.4 L207.5,150.4 L205,150.2 L202.5,150 L200,149.7 L197.5,149.3 L195.1,148.8 L192.7,148.3 L190.4,147.6 L188.1,146.9 L185.9,146.1 L183.7,145.2 L181.7,144.3 L179.7,143.3 L177.7,142.2 L175.9,141.1 L174.2,139.9 L172.5,138.7 L171,137.4 L169.6,136.1 L168.2,134.8 L167,133.4 L165.9,132 L165,130.5 L164.1,129.1 L163.4,127.6 L162.8,126.1 L162.4,124.6 L162,123.1 L161.8,121.5 L161.8,120" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M117.8,120 L118,117.7 L118.4,115.3 L119,113 L119.9,110.6 L121,108.3 L122.4,105.9 L124,103.6 L125.8,101.3 L127.9,98.9 L130.2,96.6 L132.7,94.4 L135.4,92.1 L138.4,89.9 L141.5,87.7 L144.8,85.6 L148.3,83.5 L152,81.5 L155.8,79.6 L159.8,77.8 L163.9,76.1 L168.2,74.6 L172.5,73.1 L177,71.8 L181.5,70.6 L186.1,69.6 L190.8,68.8 L195.6,68.2 L200.4,67.7 L205.2,67.4 L210,67.3 L214.8,67.4 L219.6,67.7 L224.4,68.2 L229.2,68.8 L233.9,69.6 L238.5,70.6 L243,71.8 L247.5,73.1 L251.8,74.6 L256.1,76.1 L260.2,77.8 L264.2,79.6 L268,81.5 L271.7,83.5 L275.2,85.6 L278.5,87.7 L281.6,89.9 L284.6,92.1 L287.3,94.4 L289.8,96.6 L292.1,98.9 L294.2,101.3 L296,103.6 L297.6,105.9 L299,108.3 L300.1,110.6 L301,113 L301.6,115.3 L302,117.7 L302.2,120 L302.2,120 L302,122.3 L301.6,124.7 L301,127 L300.1,129.4 L299,131.7 L297.6,134.1 L296,136.4 L294.2,138.7 L292.1,141.1 L289.8,143.4 L287.3,145.6 L284.6,147.9 L281.6,150.1 L278.5,152.3 L275.2,154.4 L271.7,156.5 L268,158.5 L264.2,160.4 L260.2,162.2 L256.1,163.9 L251.8,165.4 L247.5,166.9 L243,168.2 L238.5,169.4 L233.9,170.4 L229.2,171.2 L224.4,171.8 L219.6,172.3 L214.8,172.6 L210,172.7 L205.2,172.6 L200.4,172.3 L195.6,171.8 L190.8,171.2 L186.1,170.4 L181.5,169.4 L177,168.2 L172.5,166.9 L168.2,165.4 L163.9,163.9 L159.8,162.2 L155.8,160.4 L152,158.5 L148.3,156.5 L144.8,154.4 L141.5,152.3 L138.4,150.1 L135.4,147.9 L132.7,145.6 L130.2,143.4 L127.9,141.1 L125.8,138.7 L124,136.4 L122.4,134.1 L121,131.7 L119.9,129.4 L119,127 L118.4,124.7 L118,122.3 L117.8,120" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M17.6,101.3 L20.8,103.3 L24,105.3 L27.2,107.4 L30.4,109.4 L33.6,111.5 L36.8,113.6 L40,115.7 L43.3,117.8 L46.5,119.9 L49.7,118 L52.9,115.9 L56.1,113.8 L59.3,111.7 L62.5,109.7 L65.7,107.6 L68.9,105.6 L72.1,103.5 L75.3,101.5 L78.5,99.5 L81.7,97.5 L84.9,95.5 L88.1,93.6 L91.4,91.7 L94.6,89.8 L97.8,87.9 L101,86.1 L104.2,84.3 L107.4,82.5 L110.6,80.8 L113.8,79.1 L117,77.4 L120.2,75.8 L123.4,74.2 L126.6,72.7 L129.8,71.2 L133,69.8 L136.2,68.4 L139.5,67.1 L142.7,65.8 L145.9,64.5 L149.1,63.3 L152.3,62.2 L155.5,61.1 L158.7,60.1 L161.9,59.1 L165.1,58.2 L168.3,57.4 L171.5,56.6 L174.7,55.9 L177.9,55.2 L181.1,54.6 L184.3,54.1 L187.6,53.6 L190.8,53.2 L194,52.8 L197.2,52.5 L200.4,52.3 L203.6,52.1 L206.8,52 L210,52 L213.2,52 L216.4,52.1 L219.6,52.3 L222.8,52.5 L226,52.8 L229.2,53.2 L232.4,53.6 L235.7,54.1 L238.9,54.6 L242.1,55.2 L245.3,55.9 L248.5,56.6 L251.7,57.4 L254.9,58.2 L258.1,59.1 L261.3,60.1 L264.5,61.1 L267.7,62.2 L270.9,63.3 L274.1,64.5 L277.3,65.8 L280.5,67.1 L283.8,68.4 L287,69.8 L290.2,71.2 L293.4,72.7 L296.6,74.2 L299.8,75.8 L303,77.4 L306.2,79.1 L309.4,80.8 L312.6,82.5 L315.8,84.3 L319,86.1 L322.2,87.9 L325.4,89.8 L328.6,91.7 L331.9,93.6 L335.1,95.5 L338.3,97.5 L341.5,99.5 L344.7,101.5 L347.9,103.5 L351.1,105.6 L354.3,107.6 L357.5,109.7 L360.7,111.7 L363.9,113.8 L367.1,115.9 L370.3,118 L373.5,119.9 L376.7,117.8 L380,115.7 L383.2,113.6 L386.4,111.5 L389.6,109.4 L392.8,107.4 L396,105.3 L399.2,103.3 L402.4,101.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><path d="M17.6,138.7 L20.8,136.7 L24,134.7 L27.2,132.6 L30.4,130.6 L33.6,128.5 L36.8,126.4 L40,124.3 L43.3,122.2 L46.5,120.1 L49.7,122 L52.9,124.1 L56.1,126.2 L59.3,128.3 L62.5,130.3 L65.7,132.4 L68.9,134.4 L72.1,136.5 L75.3,138.5 L78.5,140.5 L81.7,142.5 L84.9,144.5 L88.1,146.4 L91.4,148.3 L94.6,150.2 L97.8,152.1 L101,153.9 L104.2,155.7 L107.4,157.5 L110.6,159.2 L113.8,160.9 L117,162.6 L120.2,164.2 L123.4,165.8 L126.6,167.3 L129.8,168.8 L133,170.2 L136.2,171.6 L139.5,172.9 L142.7,174.2 L145.9,175.5 L149.1,176.7 L152.3,177.8 L155.5,178.9 L158.7,179.9 L161.9,180.9 L165.1,181.8 L168.3,182.6 L171.5,183.4 L174.7,184.1 L177.9,184.8 L181.1,185.4 L184.3,185.9 L187.6,186.4 L190.8,186.8 L194,187.2 L197.2,187.5 L200.4,187.7 L203.6,187.9 L206.8,188 L210,188 L213.2,188 L216.4,187.9 L219.6,187.7 L222.8,187.5 L226,187.2 L229.2,186.8 L232.4,186.4 L235.7,185.9 L238.9,185.4 L242.1,184.8 L245.3,184.1 L248.5,183.4 L251.7,182.6 L254.9,181.8 L258.1,180.9 L261.3,179.9 L264.5,178.9 L267.7,177.8 L270.9,176.7 L274.1,175.5 L277.3,174.2 L280.5,172.9 L283.8,171.6 L287,170.2 L290.2,168.8 L293.4,167.3 L296.6,165.8 L299.8,164.2 L303,162.6 L306.2,160.9 L309.4,159.2 L312.6,157.5 L315.8,155.7 L319,153.9 L322.2,152.1 L325.4,150.2 L328.6,148.3 L331.9,146.4 L335.1,144.5 L338.3,142.5 L341.5,140.5 L344.7,138.5 L347.9,136.5 L351.1,134.4 L354.3,132.4 L357.5,130.3 L360.7,128.3 L363.9,126.2 L367.1,124.1 L370.3,122 L373.5,120.1 L376.7,122.2 L380,124.3 L383.2,126.4 L386.4,128.5 L389.6,130.6 L392.8,132.6 L396,134.7 L399.2,136.7 L402.4,138.7" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><path d="M17.6,64.1 L20.8,64.7 L24,65.3 L27.2,65.8 L30.4,66.3 L33.6,66.6 L36.8,66.9 L40,67.2 L43.3,67.3 L46.5,67.3 L49.7,67.3 L52.9,67.2 L56.1,67 L59.3,66.7 L62.5,66.3 L65.7,65.9 L68.9,65.4 L72.1,64.8 L75.3,64.2 L78.5,63.5 L81.7,62.7 L84.9,61.9 L88.1,61.1 L91.4,60.2 L94.6,59.3 L97.8,58.3 L101,57.3 L104.2,56.4 L107.4,55.3 L110.6,54.3 L113.8,53.3 L117,52.3 L120.2,51.2 L123.4,50.2 L126.6,49.2 L129.8,48.2 L133,47.2 L136.2,46.3 L139.5,45.3 L142.7,44.4 L145.9,43.5 L149.1,42.6 L152.3,41.8 L155.5,41 L158.7,40.2 L161.9,39.5 L165.1,38.8 L168.3,38.2 L171.5,37.6 L174.7,37 L177.9,36.5 L181.1,36 L184.3,35.6 L187.6,35.2 L190.8,34.9 L194,34.6 L197.2,34.4 L200.4,34.2 L203.6,34.1 L206.8,34 L210,34 L213.2,34 L216.4,34.1 L219.6,34.2 L222.8,34.4 L226,34.6 L229.2,34.9 L232.4,35.2 L235.7,35.6 L238.9,36 L242.1,36.5 L245.3,37 L248.5,37.6 L251.7,38.2 L254.9,38.8 L258.1,39.5 L261.3,40.2 L264.5,41 L267.7,41.8 L270.9,42.6 L274.1,43.5 L277.3,44.4 L280.5,45.3 L283.8,46.3 L287,47.2 L290.2,48.2 L293.4,49.2 L296.6,50.2 L299.8,51.2 L303,52.3 L306.2,53.3 L309.4,54.3 L312.6,55.3 L315.8,56.4 L319,57.3 L322.2,58.3 L325.4,59.3 L328.6,60.2 L331.9,61.1 L335.1,61.9 L338.3,62.7 L341.5,63.5 L344.7,64.2 L347.9,64.8 L351.1,65.4 L354.3,65.9 L357.5,66.3 L360.7,66.7 L363.9,67 L367.1,67.2 L370.3,67.3 L373.5,67.3 L376.7,67.3 L380,67.2 L383.2,66.9 L386.4,66.6 L389.6,66.3 L392.8,65.8 L396,65.3 L399.2,64.7 L402.4,64.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-linejoin="round"/><path d="M17.6,175.9 L20.8,175.3 L24,174.7 L27.2,174.2 L30.4,173.7 L33.6,173.4 L36.8,173.1 L40,172.8 L43.3,172.7 L46.5,172.7 L49.7,172.7 L52.9,172.8 L56.1,173 L59.3,173.3 L62.5,173.7 L65.7,174.1 L68.9,174.6 L72.1,175.2 L75.3,175.8 L78.5,176.5 L81.7,177.3 L84.9,178.1 L88.1,178.9 L91.4,179.8 L94.6,180.7 L97.8,181.7 L101,182.7 L104.2,183.6 L107.4,184.7 L110.6,185.7 L113.8,186.7 L117,187.7 L120.2,188.8 L123.4,189.8 L126.6,190.8 L129.8,191.8 L133,192.8 L136.2,193.7 L139.5,194.7 L142.7,195.6 L145.9,196.5 L149.1,197.4 L152.3,198.2 L155.5,199 L158.7,199.8 L161.9,200.5 L165.1,201.2 L168.3,201.8 L171.5,202.4 L174.7,203 L177.9,203.5 L181.1,204 L184.3,204.4 L187.6,204.8 L190.8,205.1 L194,205.4 L197.2,205.6 L200.4,205.8 L203.6,205.9 L206.8,206 L210,206 L213.2,206 L216.4,205.9 L219.6,205.8 L222.8,205.6 L226,205.4 L229.2,205.1 L232.4,204.8 L235.7,204.4 L238.9,204 L242.1,203.5 L245.3,203 L248.5,202.4 L251.7,201.8 L254.9,201.2 L258.1,200.5 L261.3,199.8 L264.5,199 L267.7,198.2 L270.9,197.4 L274.1,196.5 L277.3,195.6 L280.5,194.7 L283.8,193.7 L287,192.8 L290.2,191.8 L293.4,190.8 L296.6,189.8 L299.8,188.8 L303,187.7 L306.2,186.7 L309.4,185.7 L312.6,184.7 L315.8,183.6 L319,182.7 L322.2,181.7 L325.4,180.7 L328.6,179.8 L331.9,178.9 L335.1,178.1 L338.3,177.3 L341.5,176.5 L344.7,175.8 L347.9,175.2 L351.1,174.6 L354.3,174.1 L357.5,173.7 L360.7,173.3 L363.9,173 L367.1,172.8 L370.3,172.7 L373.5,172.7 L376.7,172.7 L380,172.8 L383.2,173.1 L386.4,173.4 L389.6,173.7 L392.8,174.2 L396,174.7 L399.2,175.3 L402.4,175.9" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="210" cy="120" r="4" fill="var(--text-main, #0f172a)"/><circle cx="373.4" cy="120" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="46.6" cy="120" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="373.4" y="140" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">π</text><text x="46.6" y="140" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−π</text><text x="216" y="138" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="398" y="118" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">θ</text><text x="217" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">θ′</text></svg>

**Mouvement des planètes** : $x'' = -\mu\dfrac{x}{\|x\|^3}$ dans $\mathbb{R}^3 \setminus \{0\}$, avec $\mu > 0$. Trois faits suffisent à décrire toutes les trajectoires.

:::propriete 1. Le mouvement est plan, et les aires sont balayées régulièrement
Le moment cinétique $x \wedge x'$ est constant : sa dérivée $x \wedge x''$ est nulle, car $x''$ est colinéaire à $x$. En coordonnées polaires, $r^2\theta' = C$ est constant : c'est la **loi des aires**.
:::

:::propriete 2. La trajectoire est contenue dans une conique de foyer $0$
Si $C \neq 0$, la fonction $u = \dfrac{1}{r}$, exprimée en fonction de $\theta$, vérifie $u'' + u = \dfrac{\mu}{C^2}$, équation **linéaire**. D'où
$$r = \frac{p}{1 + e\cos(\theta - \theta_0)}, \qquad p = \frac{C^2}{\mu}, \qquad e \geq 0.$$
:::

:::propriete 3. L'énergie donne la nature de la conique
$E = \frac{1}{2}\|x'\|^2 - \dfrac{\mu}{\|x\|}$ est constante et vaut $\dfrac{\mu^2(e^2 - 1)}{2C^2}$.
• $E < 0$ : ellipse. $\;E = 0$ : parabole. $\;E > 0$ : branche d'hyperbole.
• Pour une ellipse de demi-grand axe $a$, la période vérifie $T^2 = \dfrac{4\pi^2a^3}{\mu}$ (deuxième sujet d'entraînement).
:::

:::question Pourquoi passer de $r(t)$ à $u(\theta) = \frac1r$ ?
L'équation vérifiée par $r$ en fonction du temps n'est pas linéaire. Avec $u$ et $\theta$, elle le devient, à coefficients constants. On perd l'information sur l'horaire, mais on obtient la forme de la trajectoire.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Résoudre $X' = AX + B(t)$ avec une valeur propre double`,
        example: r`$x' = x - y + e^{2t}$ et $y' = x + 3y$, avec $x(0) = y(0) = 0$.`,
        steps: [
          r`**1. Réduction.** $A = \begin{pmatrix} 1 & -1 \\ 1 & 3 \end{pmatrix}$ et $\chi_A = X^2 - 4X + 4 = (X - 2)^2$. Donc $N = A - 2I_2 = \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix}$ vérifie $N^2 = 0$ par le théorème de Cayley-Hamilton.`,
          r`**2. Exponentielle.** $2I_2$ et $N$ commutent, d'où $e^{tA} = e^{2t}(I_2 + tN) = e^{2t}\begin{pmatrix} 1 - t & -t \\ t & 1 + t \end{pmatrix}$. Il est inutile de trigonaliser.`,
          r`**3. Formule de Duhamel.** Ici $B(s) = e^{2s}\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ et $X(0) = 0$, donc $X(t) = \displaystyle\int_0^t e^{2(t-s)}e^{2s}\begin{pmatrix} 1 - (t - s) \\ t - s \end{pmatrix}ds = e^{2t}\begin{pmatrix} t - \frac{t^2}{2} \\[2pt] \frac{t^2}{2} \end{pmatrix}$.`,
          r`**4. Contrôle.** $x'(t) = e^{2t}(1 + t - t^2)$ et $x - y + e^{2t} = e^{2t}(t - t^2 + 1)$. De même $y'(t) = e^{2t}(t + t^2) = x + 3y$. La résonance (second membre $e^{2t}$, valeur propre double $2$) explique les facteurs $t$ et $t^2$.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une solution est globale à l\'aide d\'une énergie',
        example: r`$x'' + x' + x^3 = 0$ avec $x(0)$ et $x'(0)$ quelconques.`,
        steps: [
          r`**1. Se ramener à l'ordre 1.** On pose $y = x'$ : $x' = y$, $y' = -y - x^3$. Le second membre est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ : il existe une unique solution maximale sur $]T_- ; T_+[$. La croissance n'est pas affine : on ne peut rien conclure directement.`,
          r`**2. Trouver l'énergie.** On multiplie l'équation par $x'$ : $E = \dfrac{x'^2}{2} + \dfrac{x^4}{4}$ vérifie $E' = -x'^2 \leq 0$.`,
          r`**3. Temps positifs.** Pour $t \geq 0$, $E(t) \leq E(0)$, donc $x'^2 \leq 2E(0)$ et $x^4 \leq 4E(0)$. La solution est bornée sur $[0 ; T_+[$, donc $T_+ = +\infty$ par le critère d'explosion.`,
          r`**4. Temps négatifs.** L'énergie peut croître quand on remonte le temps, mais de façon contrôlée : $E' = -x'^2 \geq -2E$, donc $t \mapsto e^{2t}E(t)$ est croissante, et $E(t) \leq E(0)e^{-2t}$ pour $t \leq 0$. Si $T_-$ était fini, la solution serait bornée sur $]T_- ; 0]$ : contradiction. La solution est définie sur $\mathbb{R}$.`
        ]
      },
      {
        title: 'Méthode : Tracer un portrait de phase plan',
        example: r`$x'' = x - x^3$, c'est-à-dire $x' = y$ et $y' = x - x^3$.`,
        steps: [
          r`**1. Équilibres.** $y = 0$ et $x - x^3 = 0$ : ce sont $(-1, 0)$, $(0, 0)$ et $(1, 0)$.`,
          r`**2. Linéarisés.** La matrice jacobienne est $\begin{pmatrix} 0 & 1 \\ 1 - 3x^2 & 0 \end{pmatrix}$. En $(0, 0)$, les valeurs propres sont $\pm 1$ : le linéarisé est un col. En $(\pm 1, 0)$, elles valent $\pm i\sqrt{2}$ : le linéarisé est un centre, ce qui ne permet **pas** de conclure pour le système non linéaire.`,
          r`**3. Intégrale première.** $H(x, y) = \dfrac{y^2}{2} - \dfrac{x^2}{2} + \dfrac{x^4}{4}$ est constante sur les orbites. Elle tend vers $+\infty$ à l'infini : ses lignes de niveau sont compactes, donc les solutions sont globales. Elle a un minimum strict en $(\pm 1, 0)$, où elle vaut $-\frac{1}{4}$ : les orbites voisines sont des courbes fermées.`,
          r`**4. Orbites particulières.** Le niveau $H = 0$ contient l'origine et deux boucles qui en partent et y reviennent, parcourues en un temps infini. L'une est donnée par $x(t) = \dfrac{\sqrt{2}}{\operatorname{ch} t}$.`,
          r`**5. Sens et symétries.** $x' = y$ : on va vers la droite dans le demi-plan supérieur. Le système est invariant par $(x, y) \mapsto (-x, -y)$. Pour $H > 0$, les orbites entourent les trois équilibres.

<svg class="geo-svg-figure" viewBox="0 0 640 280" role="img" aria-label="Portrait de phase de x seconde égale x moins x cube : un col à l'origine, deux centres en -1 et 1, deux boucles homoclines, et des orbites qui entourent les trois équilibres" fill="none" stroke="currentColor" stroke-width="2" style="max-width:480px;width:100%"><path d="M20 140h600M320 12v256" stroke-width="0.8"/><path d="M439 140L440 134L441 128L444 123L448 117L452 112L457 108L463 105L469 102L476 101L482 101L488 102L494 104L499 108L504 113L508 119L510 125L512 132L512 140L512 148L510 155L508 161L504 167L499 172L494 176L488 178L482 179L476 179L469 178L463 175L457 172L452 168L448 163L444 157L441 152L440 146L439 140M128 140L128 132L130 125L132 119L136 113L141 108L146 104L152 102L158 101L164 101L171 102L177 105L183 108L188 112L192 117L196 123L199 128L200 134L201 140L200 146L199 152L196 157L192 163L188 168L183 172L177 175L171 178L164 179L158 179L152 178L146 176L141 172L136 167L132 161L130 155L128 148L128 140M396 140L397 131L400 123L405 114L412 106L420 98L430 90L441 83L453 78L465 74L476 72L488 73L499 76L509 81L517 89L524 100L529 112L532 126L533 140L532 154L529 168L524 180L517 191L509 199L499 204L488 207L476 208L465 206L453 202L441 197L430 190L420 182L412 174L405 166L400 157L397 149L396 140M107 140L108 126L111 112L116 100L123 89L131 81L141 76L152 73L164 72L175 74L187 78L199 83L210 90L220 98L228 106L235 114L240 123L243 131L244 140L243 149L240 157L235 166L228 174L220 182L210 190L199 197L187 202L175 206L164 208L152 207L141 204L131 199L123 191L116 180L111 168L108 154L107 140M320 140L322 139L327 135L335 128L346 120L360 109L377 98L394 86L413 74L433 64L453 57L472 53L490 53L506 58L520 67L531 81L539 99L545 119L546 140L545 161L539 181L531 199L520 213L506 222L490 227L472 227L453 223L433 216L413 206L394 194L377 182L360 171L346 160L335 152L327 145L322 141L320 140M94 140L95 119L101 99L109 81L120 67L134 58L150 53L168 53L187 57L207 64L227 74L246 86L263 98L280 109L294 120L305 128L313 135L318 139L320 140L318 141L313 145L305 152L294 160L280 171L263 182L246 194L227 206L207 216L187 223L168 227L150 227L134 222L120 213L109 199L101 181L95 161L94 140M75 140L79 102L90 69L108 43L132 27L163 22L198 28L236 41L277 55L320 62L363 55L404 41L442 28L477 22L508 27L532 43L550 69L561 102L565 140L561 178L550 211L532 237L508 253L477 258L442 252L404 239L363 225L320 218L277 225L236 239L198 252L163 258L132 253L108 237L90 211L79 178L75 140"/><path d="M473 65L487 72L473 79M487 215L473 208L487 201M153 65L167 72L153 79M167 215L153 208L167 201M473 45L487 52L473 59M487 235L473 228L487 221M153 45L167 52L153 59M167 235L153 228L167 221M313 55L327 62L313 69M327 225L313 218L327 211"/><g fill="currentColor"><circle cx="160" cy="140" r="4.4"/><circle cx="320" cy="140" r="4.4"/><circle cx="480" cy="140" r="4.4"/></g></svg>`,
          ['**6. Vérification numérique.**', '```python', 'import numpy as np', 'import matplotlib.pyplot as plt', '', 'x, y = np.meshgrid(np.linspace(-2, 2, 60), np.linspace(-1.5, 1.5, 60))', 'plt.streamplot(x, y, y, x - x**3, density=1.4, linewidth=0.7)', 'H = y**2 / 2 - x**2 / 2 + x**4 / 4            # intégrale première', 'plt.contour(x, y, H, levels=[0], colors="red")  # boucles issues du col', 'plt.plot([-1, 0, 1], [0, 0, 0], "ko")           # équilibres', 'plt.show()', '```'].join('\n')
        ]
      }
    ],
    developments: [
      {
        title: 'Théorème de Cauchy-Lipschitz linéaire',
        lessons: agregLecons([205, 206, 221], [217, 227]),
        statement: r`Soit $I$ un intervalle de $\mathbb{R}$ non réduit à un point, $A : I \to \mathcal{M}_n(\mathbb{K})$ et $B : I \to \mathbb{K}^n$ continues, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. Pour tout $(t_0, X_0) \in I \times \mathbb{K}^n$, il existe une unique solution **sur $I$ tout entier** du problème
$$X' = A(t)X + B(t), \qquad X(t_0) = X_0.$$
En particulier, l'espace $S_H$ des solutions de $X' = A(t)X$ est de dimension $n$.`,
        proof: r`:::idee
Écrire le problème sous forme intégrale : une solution est un point fixe d'une application $\Phi$. Une itérée de $\Phi$ est contractante, quelle que soit la longueur du segment, car la factorielle finit par l'emporter. C'est la linéarité qui donne une solution sur $I$ entier.
:::

On munit $\mathbb{K}^n$ d'une norme et $\mathcal{M}_n(\mathbb{K})$ de la norme subordonnée.

**Étape 1 : forme intégrale.** Soit $J \subset I$ un intervalle contenant $t_0$ et $X : J \to \mathbb{K}^n$ **continue**. Par le théorème fondamental de l'analyse, $X$ est solution sur $J$ du problème si et seulement si
$$X(t) = X_0 + \int_{t_0}^t \big(A(s)X(s) + B(s)\big)\,ds \qquad (t \in J).$$

**Étape 2 : cas d'un segment.** Soit $J \subset I$ un segment contenant $t_0$, de longueur $L > 0$, et $M = \max_J \|A\|$. L'espace $E = \mathcal{C}(J, \mathbb{K}^n)$, muni de $\|\cdot\|_\infty$, est complet. On définit $\Phi : E \to E$ en notant $\Phi(X)(t)$ le membre de droite ci-dessus. Montrons par récurrence que, pour tout $p \in \mathbb{N}$, tous $X, Y \in E$ et tout $t \in J$,
$$\|\Phi^p(X)(t) - \Phi^p(Y)(t)\| \leq \frac{(M|t - t_0|)^p}{p!}\,\|X - Y\|_\infty.$$
C'est vrai pour $p = 0$. Si c'est vrai au rang $p$, alors, pour $t \geq t_0$ (le cas $t \leq t_0$ est analogue),
$$\|\Phi^{p+1}(X)(t) - \Phi^{p+1}(Y)(t)\| \leq \int_{t_0}^t M\,\frac{M^p(s - t_0)^p}{p!}\,\|X - Y\|_\infty\,ds = \frac{(M(t - t_0))^{p+1}}{(p+1)!}\,\|X - Y\|_\infty.$$
Donc $\Phi^p$ est lipschitzienne de rapport $\frac{(ML)^p}{p!}$. Ce rapport tend vers $0$ : on fixe $p \geq 1$ tel que $\Phi^p$ soit contractante. Le théorème du point fixe dans l'espace complet $E$ donne un unique $X \in E$ tel que $\Phi^p(X) = X$. Alors
$$\Phi^p(\Phi(X)) = \Phi(\Phi^p(X)) = \Phi(X),$$
donc $\Phi(X)$ est aussi un point fixe de $\Phi^p$. Par unicité, $\Phi(X) = X$. Réciproquement, tout point fixe de $\Phi$ est un point fixe de $\Phi^p$. Ainsi $\Phi$ a un unique point fixe : le problème a une unique solution sur $J$.

**Étape 3 : recollement.** Il existe une suite croissante de segments $J_k$ contenant $t_0$, de réunion $I$, telle que tout point de $I$ ait un voisinage **dans $I$** contenu dans l'un des $J_k$ : on fait tendre les bornes de $J_k$ vers celles de $I$, en les prenant égales à celles de $I$ quand celles-ci appartiennent à $I$. Soit $X_k$ la solution sur $J_k$. La restriction de $X_{k+1}$ à $J_k$ est solution sur $J_k$, donc égale à $X_k$. On peut donc poser $X(t) = X_k(t)$ dès que $t \in J_k$. La dérivabilité et l'équation étant des propriétés locales, $X$ est solution sur $I$. Elle est unique, car toute solution sur $I$ coïncide avec $X_k$ sur chaque $J_k$.

**Étape 4 : dimension.** Pour $B = 0$, l'ensemble $S_H$ est un sous-espace vectoriel de $\mathcal{C}^1(I, \mathbb{K}^n)$. L'application linéaire $X \mapsto X(t_0)$, de $S_H$ dans $\mathbb{K}^n$, est surjective par l'existence et injective par l'unicité : $\dim S_H = n$. $\blacksquare$`,
        tips: [
          r`Dire pourquoi l'on itère : $\Phi$ elle-même n'est contractante que si $ML < 1$. L'itération évite de découper $I$ en petits intervalles.`,
          r`Le jury peut demander un autre argument : la norme $\|X\| = \sup_{t \in J} e^{-2M|t - t_0|}\|X(t)\|$, équivalente à $\|\cdot\|_\infty$, rend $\Phi$ contractante de rapport $\frac{1}{2}$.`,
          r`Savoir expliquer ce qui change dans le cas non linéaire : la constante de Lipschitz est locale, et les solutions peuvent exploser.`
        ]
      },
      {
        title: 'Stabilité par linéarisation (théorème de Liapounov)',
        scope: 'externe',
        lessons: agregLecons([220, 221], []),
        statement: r`Soit $\Omega$ un ouvert de $\mathbb{R}^n$, $f : \Omega \to \mathbb{R}^n$ de classe $\mathcal{C}^1$ et $a \in \Omega$ tel que $f(a) = 0$. On suppose que toutes les valeurs propres de $Df(a)$ ont une partie réelle strictement négative. Alors il existe $\eta, C, \alpha > 0$ tels que toute solution maximale $x$ de $x' = f(x)$ vérifiant $\|x(0) - a\| \leq \eta$ soit définie sur $[0 ; +\infty[$ et satisfasse
$$\|x(t) - a\| \leq C\,\|x(0) - a\|\,e^{-\alpha t} \qquad (t \geq 0).$$`,
        proof: r`:::idee
La norme euclidienne n'est pas forcément décroissante le long des solutions de $x' = Ax$. On en fabrique une autre, $\sqrt q$, qui l'est. Près de $0$, le terme non linéaire est trop petit pour empêcher $q$ de décroître.
:::

Par translation, on suppose $a = 0$. On note $A = Df(0)$ et $\|\cdot\|$ la norme euclidienne.

**Étape 1 : une forme quadratique adaptée à $A$.** Les coefficients de $e^{tA}$ sont des combinaisons linéaires de fonctions $t^ke^{\lambda t}$, où $\lambda$ est valeur propre de $A$. Il existe donc $C_0, \beta_0 > 0$ tels que $\|e^{tA}\| \leq C_0e^{-\beta_0 t}$ pour $t \geq 0$. On peut alors poser
$$b(x, y) = \int_0^{+\infty} \langle e^{tA}x, e^{tA}y\rangle\,dt, \qquad q(x) = b(x, x).$$
La forme $b$ est bilinéaire et symétrique. Si $x \neq 0$, alors $t \mapsto \|e^{tA}x\|^2$ est continue et strictement positive, donc $q(x) > 0$ : $b$ est un produit scalaire. Par équivalence des normes, il existe $c_1, c_2 > 0$ tels que
$$c_1\sqrt{q(x)} \leq \|x\| \leq c_2\sqrt{q(x)}.$$
De plus, $q$ est différentiable, $Dq(x)\cdot h = 2b(x, h)$, et
$$Dq(x)\cdot Ax = \int_0^{+\infty} 2\langle e^{tA}x, e^{tA}Ax\rangle\,dt = \int_0^{+\infty} \frac{d}{dt}\|e^{tA}x\|^2\,dt = -\|x\|^2.$$

**Étape 2 : $q$ décroît le long des solutions proches de $0$.** Écrivons $f(x) = Ax + \rho(x)$ avec $\rho(x) = o(\|x\|)$. L'inégalité de Cauchy-Schwarz pour $b$ donne
$$|b(x, \rho(x))| \leq \sqrt{q(x)}\sqrt{q(\rho(x))} \leq \frac{1}{c_1^2}\,\|x\|\,\|\rho(x)\|.$$
Choisissons $r > 0$ tel que la boule $\{q \leq r^2\}$ soit contenue dans $\Omega$ et que $\|\rho(x)\| \leq \frac{c_1^2}{4}\|x\|$ sur cette boule. On y a alors
$$Dq(x)\cdot f(x) = -\|x\|^2 + 2b(x, \rho(x)) \leq -\frac{1}{2}\|x\|^2 \leq -\beta q(x), \qquad \beta = \frac{c_1^2}{2}.$$

**Étape 3 : confinement.** Soit $x$ une solution maximale sur $]T_- ; T_+[$ telle que $q(x(0)) < r^2$. Soit $T^*$ la borne supérieure des $t \in [0 ; T_+[$ tels que $q(x(s)) < r^2$ pour tout $s \in [0 ; t]$. Par continuité, $T^* > 0$. Sur $[0 ; T^*[$, la fonction $\varphi = q \circ x$ vérifie $\varphi' = Dq(x)\cdot f(x) \leq -\beta\varphi$, donc $t \mapsto e^{\beta t}\varphi(t)$ est décroissante et
$$q(x(t)) \leq q(x(0))\,e^{-\beta t} \leq q(x(0)) < r^2.$$
Si l'on avait $T^* < T_+$, la continuité donnerait $q(x(T^*)) \leq q(x(0)) < r^2$, et l'inégalité stricte subsisterait au-delà de $T^*$ : contradiction. Donc $T^* = T_+$. La solution reste, pour $t \in [0 ; T_+[$, dans le compact $\{q \leq q(x(0))\} \subset \Omega$ : par le théorème de sortie de tout compact, $T_+ = +\infty$.

**Étape 4 : conclusion.** Pour $t \geq 0$,
$$\|x(t)\| \leq c_2\sqrt{q(x(t))} \leq c_2\sqrt{q(x(0))}\,e^{-\beta t/2} \leq \frac{c_2}{c_1}\,\|x(0)\|\,e^{-\beta t/2}.$$
On prend $\alpha = \frac{\beta}{2}$, $C = \frac{c_2}{c_1}$ et $\eta < c_1r$, car $\|x(0)\| \leq \eta$ entraîne $\sqrt{q(x(0))} \leq \frac{\eta}{c_1} < r$. $\blacksquare$`,
        tips: [
          r`Le point délicat est l'étape 3 : l'inégalité différentielle n'est valable que dans la boule, et il faut montrer que la solution n'en sort pas.`,
          r`Avoir un exemple : le pendule amorti $\theta'' + k\theta' + \sin\theta = 0$ avec $k > 0$, en $(0, 0)$, où la matrice $\begin{pmatrix} 0 & 1 \\ -1 & -k \end{pmatrix}$ a une trace strictement négative et un déterminant strictement positif.`,
          r`Connaître la limite du théorème : si le linéarisé est un centre, tout peut arriver. Exemple : $x' = -y \pm x(x^2 + y^2)$, $y' = x \pm y(x^2 + y^2)$, pour lequel $r' = \pm r^3$.`
        ]
      },
      {
        title: 'Proies et prédateurs : périodicité des solutions de Lotka-Volterra',
        lessons: agregLecons([220], [423]),
        statement: r`Soit $a, b, c, d > 0$. On considère, sur l'ouvert $Q = \,]0 ; +\infty[^2$, le système
$$x' = x(a - by), \qquad y' = y(-c + dx).$$
Toute solution maximale est définie sur $\mathbb{R}$ et périodique. Si $T > 0$ en est une période, les valeurs moyennes de $x$ et de $y$ sur une période sont $\dfrac{c}{d}$ et $\dfrac{a}{b}$.`,
        proof: r`:::idee
Une intégrale première confine la solution dans un compact et lui impose une courbe. On montre ensuite que la solution tourne autour de l'équilibre avec une vitesse angulaire minorée : elle revient à son point de départ.
:::

Le second membre est de classe $\mathcal{C}^1$ : le théorème de Cauchy-Lipschitz s'applique dans $Q$. Le seul équilibre dans $Q$ est $(x^*, y^*) = \left(\frac{c}{d}, \frac{a}{b}\right)$, solution constante pour laquelle tout est clair.

**Étape 1 : changement de variables.** Posons $u = \ln\frac{x}{x^*}$ et $v = \ln\frac{y}{y^*}$. L'application $(x, y) \mapsto (u, v)$ est un difféomorphisme de $Q$ sur $\mathbb{R}^2$, qui envoie l'équilibre sur $(0, 0)$. Comme $by^* = a$ et $dx^* = c$, le système devient
$$u' = -a(e^v - 1), \qquad v' = c(e^u - 1).$$

**Étape 2 : intégrale première.** Soit $H(u, v) = c(e^u - u) + a(e^v - v)$. Le long d'une solution,
$$\frac{d}{dt}H(u, v) = c(e^u - 1)u' + a(e^v - 1)v' = -ac(e^u - 1)(e^v - 1) + ac(e^v - 1)(e^u - 1) = 0.$$
Or $e^s - s \geq 1$ pour tout réel $s$, et $e^s - s \to +\infty$ quand $s \to \pm\infty$. Donc l'ensemble $\{H \leq h\}$ est borné, et fermé par continuité de $H$ : c'est un compact.

**Étape 3 : solutions globales.** Soit $(u, v)$ une solution maximale sur $]T_- ; T_+[$. Elle reste dans un compact $K$ de $\mathbb{R}^2$. Si $T_+$ était fini, $u'$ et $v'$ seraient bornées, donc $u$ et $v$ seraient lipschitziennes et auraient des limites en $T_+$. En relançant le problème de Cauchy en ce point, on prolongerait la solution : contradiction. Donc $T_+ = +\infty$, et de même $T_- = -\infty$.

**Étape 4 : la solution tourne autour de l'origine.** On suppose la solution non constante. Par unicité, elle ne passe jamais par $(0, 0)$. On dispose donc de coordonnées polaires de classe $\mathcal{C}^1$ : $(u, v) = \rho(\cos\theta, \sin\theta)$ avec $\rho > 0$, et
$$\theta' = \frac{uv' - vu'}{u^2 + v^2} = \frac{c\,u(e^u - 1) + a\,v(e^v - 1)}{u^2 + v^2}.$$
La fonction $g$ définie par $g(s) = \frac{e^s - 1}{s}$ si $s \neq 0$ et $g(0) = 1$ est continue et strictement positive sur $\mathbb{R}$. Comme $u$ et $v$ sont bornées, il existe $m > 0$ tel que $g(u) \geq m$ et $g(v) \geq m$ à tout instant. Donc
$$\theta' = \frac{c\,g(u)u^2 + a\,g(v)v^2}{u^2 + v^2} \geq m\min(a, c) > 0.$$
Ainsi $\theta$ est strictement croissante et tend vers $+\infty$ : il existe $T > 0$ tel que $\theta(T) = \theta(0) + 2\pi$.

**Étape 5 : périodicité.** Les points de la solution aux instants $0$ et $T$ sont sur la même demi-droite issue de l'origine, et $H$ y prend la même valeur. Or, sur la demi-droite d'angle $\theta_0$, la fonction $h(\rho) = H(\rho\cos\theta_0, \rho\sin\theta_0)$ a pour dérivée
$$h'(\rho) = c\cos\theta_0\,(e^{\rho\cos\theta_0} - 1) + a\sin\theta_0\,(e^{\rho\sin\theta_0} - 1) > 0 \qquad (\rho > 0),$$
car $s(e^{\rho s} - 1) > 0$ pour $s \neq 0$, et $\cos\theta_0$, $\sin\theta_0$ ne sont pas tous deux nuls. Donc $h$ est injective, et les deux points coïncident. Le système est autonome : par unicité, la solution est $T$-périodique.

**Étape 6 : valeurs moyennes.** $\displaystyle 0 = u(T) - u(0) = \int_0^T \frac{x'}{x}\,dt = aT - b\int_0^T y\,dt$, d'où $\displaystyle\frac{1}{T}\int_0^T y\,dt = \frac{a}{b}$. De même avec $v$. $\blacksquare$`,
        tips: [
          r`Faire un dessin dans le quart de plan : équilibre, isoclines $x = \frac{c}{d}$ et $y = \frac{a}{b}$, sens de parcours dans les quatre régions.`,
          r`Question naturelle : que se passe-t-il sur les axes ? Ce sont des réunions d'orbites : sans prédateurs, $x$ croît exponentiellement ; sans proies, $y$ tend vers $0$.`,
          r`Interprétation : une pêche qui remplace $a$ par $a - \varepsilon$ et $c$ par $c + \varepsilon$ (avec $0 < \varepsilon < a$) augmente la population moyenne des proies et diminue celle des prédateurs.`
        ]
      },
      {
        title: r`Sous-groupes à un paramètre de $GL_n(\mathbb{C})$ et morphismes du cercle`,
        lessons: agregLecons([102, 106, 155], [123, 131, 312, 431]),
        statement: r`**1.** Soit $\varphi : (\mathbb{R}, +) \to GL_n(\mathbb{C})$ un morphisme de groupes **continu**. Il existe une unique matrice $A \in \mathcal{M}_n(\mathbb{C})$ telle que $\varphi(t) = e^{tA}$ pour tout $t \in \mathbb{R}$.
**2.** Soit $\mathbb{U}$ le groupe des nombres complexes de module $1$ et $\rho : \mathbb{U} \to GL_n(\mathbb{C})$ un morphisme continu. Il existe $P \in GL_n(\mathbb{C})$ et $k_1, \dots, k_n \in \mathbb{Z}$ tels que
$$\rho(z) = P\operatorname{diag}(z^{k_1}, \dots, z^{k_n})P^{-1} \qquad (z \in \mathbb{U}).$$`,
        proof: r`:::idee
Un morphisme continu est automatiquement dérivable : on le voit en l'intégrant. Il vérifie alors une équation différentielle linéaire, donc c'est une exponentielle. Pour le cercle, la périodicité impose la forme des valeurs propres.
:::

**Étape 1 (point 1) : $\varphi$ est de classe $\mathcal{C}^1$.** Pour $h > 0$, posons $F(h) = \displaystyle\int_0^h \varphi(s)\,ds$. Comme $\varphi$ est continue et $\varphi(0) = I_n$, $\frac{1}{h}F(h) \to I_n$ quand $h \to 0$. Or $GL_n(\mathbb{C})$ est ouvert : on peut fixer $h > 0$ tel que $F(h)$ soit inversible. Pour tout $t \in \mathbb{R}$,
$$\varphi(t)F(h) = \int_0^h \varphi(t)\varphi(s)\,ds = \int_0^h \varphi(t + s)\,ds = \int_t^{t+h}\varphi(s)\,ds,$$
donc $\varphi(t) = \left(\displaystyle\int_t^{t+h}\varphi(s)\,ds\right)F(h)^{-1}$. Le membre de droite est une fonction de classe $\mathcal{C}^1$ de $t$, puisque $\varphi$ est continue.

**Étape 2 : équation différentielle.** Posons $A = \varphi'(0)$. On dérive $\varphi(s + t) = \varphi(s)\varphi(t)$ par rapport à $s$ en $s = 0$ : $\varphi'(t) = A\varphi(t)$. Soit $\psi(t) = e^{-tA}\varphi(t)$. Alors
$$\psi'(t) = -e^{-tA}A\varphi(t) + e^{-tA}A\varphi(t) = 0,$$
donc $\psi$ est constante, égale à $\psi(0) = I_n$, et $\varphi(t) = e^{tA}$. L'unicité est claire : $A = \varphi'(0)$ est déterminée par $\varphi$.

**Étape 3 (point 2) : passage au cercle.** L'application $\varphi : t \mapsto \rho(e^{it})$ est un morphisme continu de $(\mathbb{R}, +)$ dans $GL_n(\mathbb{C})$. D'après la première partie, il existe $A$ telle que $\rho(e^{it}) = e^{tA}$ pour tout $t$. En particulier,
$$e^{2\pi A} = \rho(1) = I_n.$$

**Étape 4 : $A$ est diagonalisable.** Soit $A = D + N$ la décomposition de Dunford de $A$. Comme $D$ et $N$ commutent, $e^{2\pi D}e^{2\pi N} = I_n$, d'où
$$e^{2\pi N} = e^{-2\pi D}.$$
Le membre de droite est diagonalisable. Le membre de gauche a pour seule valeur propre $1$, car $e^{2\pi N} - I_n$ est nilpotente (produit de $N$ et d'une matrice qui commute avec $N$). Une matrice diagonalisable dont la seule valeur propre est $1$ est égale à $I_n$, donc
$$0 = e^{2\pi N} - I_n = 2\pi N\left(I_n + \sum_{k \geq 2}\frac{(2\pi N)^{k-1}}{k!}\right).$$
La parenthèse est la somme de $I_n$ et d'une matrice nilpotente : elle est inversible. Donc $N = 0$ et $A = D$ est diagonalisable.

**Étape 5 : valeurs propres.** Écrivons $A = P\operatorname{diag}(\lambda_1, \dots, \lambda_n)P^{-1}$. L'égalité $e^{2\pi A} = I_n$ donne $e^{2\pi\lambda_j} = 1$, donc $\lambda_j = ik_j$ avec $k_j \in \mathbb{Z}$. Finalement
$$\rho(e^{it}) = e^{tA} = P\operatorname{diag}(e^{ik_1t}, \dots, e^{ik_nt})P^{-1},$$
ce qui est l'égalité annoncée avec $z = e^{it}$. Réciproquement, ces formules définissent des morphismes continus. $\blacksquare$

**Cas $n = 1$.** Les morphismes continus de $\mathbb{R}$ dans $\mathbb{C}^*$ sont les $t \mapsto e^{\lambda t}$, et les morphismes continus de $\mathbb{U}$ dans $\mathbb{C}^*$ sont les $z \mapsto z^k$ avec $k \in \mathbb{Z}$.`,
        tips: [
          r`Si $\varphi$ est à valeurs dans $GL_n(\mathbb{R})$, alors $A = \varphi'(0)$ est réelle ; si $\varphi$ est à valeurs dans le groupe orthogonal, $A$ est antisymétrique (dériver $\varphi(t)^{\mathsf T}\varphi(t) = I_n$).`,
          r`L'hypothèse de continuité est indispensable : à l'aide d'une base de $\mathbb{R}$ sur $\mathbb{Q}$, on construit des morphismes de $(\mathbb{R}, +)$ dans $(\mathbb{R}_+^*, \times)$ qui ne sont pas de la forme $t \mapsto e^{\lambda t}$.`,
          r`L'astuce de l'étape 1 (gagner en régularité en intégrant) resservira : elle s'applique à $f(x + y) = f(x) + f(y)$ ou à $f(x + y) + f(x - y) = 2f(x)f(y)$.`
        ]
      },
      {
        title: 'Comportement en temps long des solutions de x′ = Ax',
        lessons: agregLecons([153, 155, 221], [218, 422, 423]),
        statement: r`Soit $A \in \mathcal{M}_n(\mathbb{C})$. On considère le système $x' = Ax$ sur $[0 ; +\infty[$.

(a) Toutes les solutions tendent vers $0$ en $+\infty$ si et seulement si toutes les valeurs propres de $A$ ont une partie réelle strictement négative. Dans ce cas, il existe $C, \beta > 0$ tels que $\|x(t)\| \leq C\,e^{-\beta t}\,\|x(0)\|$ pour toute solution $x$ et tout $t \geq 0$.

(b) Toutes les solutions sont bornées sur $[0 ; +\infty[$ si et seulement si toute valeur propre $\lambda$ de $A$ vérifie $\operatorname{Re}\lambda \leq 0$ et, lorsque $\operatorname{Re}\lambda = 0$, $\ker(A - \lambda I_n)^2 = \ker(A - \lambda I_n)$.

Pour $A$ réelle, ces résultats valent aussi pour les solutions à valeurs réelles.`,
        proof: r`:::idee
On décompose la condition initiale sur les sous-espaces caractéristiques : chaque composante évolue comme $e^{\lambda t}$ multiplié par un polynôme en $t$. L'exponentielle décide, sauf si $\operatorname{Re}\lambda = 0$, où c'est le polynôme.
:::

La solution issue de $x_0$ est $t \mapsto e^{tA}x_0$. Soit $\lambda_1, \dots, \lambda_r$ les valeurs propres distinctes de $A$, de multiplicités $m_1, \dots, m_r$ dans le polynôme caractéristique.

**Étape 1 : forme des solutions.** D'après le théorème de Cayley-Hamilton et le lemme des noyaux, $\mathbb{C}^n$ est la somme directe des sous-espaces $E_j = \ker(A - \lambda_jI_n)^{m_j}$. Pour $v \in E_j$, comme $\lambda_jI_n$ et $A - \lambda_jI_n$ commutent,
$$e^{tA}v = e^{\lambda_jt}\sum_{k = 0}^{m_j - 1} \frac{t^k}{k!}(A - \lambda_jI_n)^kv. \qquad (1)$$

**Étape 2 : (a), sens réciproque.** Supposons $\operatorname{Re}\lambda_j < 0$ pour tout $j$ et choisissons $\beta > 0$ tel que $\operatorname{Re}\lambda_j < -\beta$ pour tout $j$. D'après (1), $e^{\beta t}e^{tA}v$ tend vers $0$ pour tout $v \in E_j$, donc pour tout $v \in \mathbb{C}^n$ par somme. En prenant pour $v$ les vecteurs de la base canonique, on voit que les coefficients de $e^{\beta t}e^{tA}$ tendent vers $0$ : cette fonction continue de $t$ est bornée sur $[0 ; +\infty[$, par une constante $C$ pour la norme subordonnée. Donc $\|e^{tA}x_0\| \leq C\,e^{-\beta t}\,\|x_0\|$.

**Étape 3 : (a), sens direct.** Soit $\lambda$ une valeur propre et $v$ un vecteur propre associé. La solution $e^{\lambda t}v$ a pour norme $e^{t\operatorname{Re}\lambda}\|v\|$. Si elle tend vers $0$, alors $\operatorname{Re}\lambda < 0$.

**Étape 4 : (b), sens réciproque.** Il suffit de traiter $v \in E_j$. Si $\operatorname{Re}\lambda_j < 0$, la solution tend vers $0$ d'après (1), donc elle est bornée. Si $\operatorname{Re}\lambda_j = 0$, l'hypothèse $\ker(A - \lambda_jI_n)^2 = \ker(A - \lambda_jI_n)$ entraîne que la suite des noyaux itérés est constante à partir du rang $1$. Donc $E_j = \ker(A - \lambda_jI_n)$, et $\|e^{tA}v\| = |e^{\lambda_jt}|\,\|v\| = \|v\|$.

**Étape 5 : (b), sens direct.** Si $\operatorname{Re}\lambda > 0$, la solution $e^{\lambda t}v$ de l'étape 3 n'est pas bornée. Si $\operatorname{Re}\lambda = 0$ et s'il existe $v$ dans $\ker(A - \lambda I_n)^2$ mais pas dans $\ker(A - \lambda I_n)$, posons $w = (A - \lambda I_n)v \neq 0$. Alors $e^{tA}v = e^{\lambda t}(v + tw)$, et
$$\|e^{tA}v\| \geq t\,\|w\| - \|v\| \xrightarrow[t \to +\infty]{} +\infty.$$

**Étape 6 : cas réel.** Si $A$ est réelle, une solution complexe $x$ a pour parties réelle et imaginaire deux solutions réelles. Toutes les solutions complexes tendent donc vers $0$ (ou sont bornées) si et seulement si c'est le cas de toutes les solutions réelles. $\blacksquare$`,
        tips: [
          r`Faire un dessin pour $n = 2$, $A$ réelle : le critère (a) équivaut à $\operatorname{tr}A < 0$ et $\det A > 0$.`,
          r`Bien distinguer (a) et (b) : pour $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, la seule valeur propre est $0$, mais $e^{tA} = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$ n'est pas bornée. Pour $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, les solutions sont bornées et ne tendent pas vers $0$.`,
          r`La condition du point (b) signifie que la multiplicité de $\lambda$ comme racine du polynôme minimal est $1$.`,
          r`Question fréquente : peut-on prendre $\beta$ égal à l'opposé du maximum des parties réelles ? Pas toujours, à cause des termes en $t^k$ de la formule (1).`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $f : \mathbb{R}^2 \to \mathbb{R}$ est continue, le problème $x' = f(t, x)$, $x(0) = 0$ a au plus une solution sur $\mathbb{R}$.`, v: false, a: r`La fonction $f(t, x) = 2\sqrt{|x|}$ est continue, mais pas lipschitzienne au voisinage de $x = 0$. La fonction nulle et $t \mapsto t|t|$ sont deux solutions sur $\mathbb{R}$ : si $x(t) = t|t|$, alors $|x(t)| = t^2$ et $x'(t) = 2|t| = 2\sqrt{|x(t)|}$.` },
      { q: r`Soit $f : \mathbb{R}^n \to \mathbb{R}^n$ de classe $\mathcal{C}^1$. Toute solution maximale bornée de $x' = f(x)$ est définie sur $\mathbb{R}$.`, v: true, a: r`Si $T_+$ était fini, $x'$ serait bornée sur $[t_0 ; T_+[$, donc $x$ aurait une limite en $T_+$, et le théorème de Cauchy-Lipschitz appliqué en ce point permettrait de prolonger $x$. Même raisonnement en $T_-$.` },
      { q: r`Si, pour tout $t$, les valeurs propres de $A(t)$ ont une partie réelle inférieure ou égale à $-\frac{1}{4}$, les solutions de $X' = A(t)X$ tendent vers $0$ en $+\infty$.`, v: false, a: r`C'est vrai si $A$ est constante, faux sinon. Avec $A(t) = \begin{pmatrix} -1 + \frac{3}{2}\cos^2 t & 1 - \frac{3}{2}\cos t\sin t \\ -1 - \frac{3}{2}\cos t\sin t & -1 + \frac{3}{2}\sin^2 t \end{pmatrix}$, on a $\operatorname{tr} A(t) = -\frac{1}{2}$ et $\det A(t) = \frac{1}{2}$ : les valeurs propres sont $\frac{-1 \pm i\sqrt{7}}{4}$. Pourtant $X(t) = e^{t/2}(-\cos t, \sin t)$ est solution.` },
      { q: r`Deux solutions linéairement indépendantes de $y'' + a(t)y' + b(t)y = 0$ ($a$, $b$ continues) peuvent s'annuler en un même point.`, v: false, a: r`Si $y_1(t_0) = y_2(t_0) = 0$, alors $W(t_0) = y_1(t_0)y_2'(t_0) - y_1'(t_0)y_2(t_0) = 0$. Le wronskien est alors identiquement nul, et $(y_1, y_2)$ est liée.` },
      { q: r`L'équation $x' = t^2 + x^2$ n'a aucune solution définie sur $\mathbb{R}$.`, v: true, a: r`Si $x$ est solution sur $[1 ; +\infty[$, alors $x' \geq 1 + x^2$, donc $t \mapsto \arctan x(t) - t$ est croissante. Ainsi $\arctan x(t) \geq t + \text{cste}$, ce qui est impossible car $\arctan$ est bornée.` },
      { q: r`Soit $f : \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^1$. Une solution non constante de $x' = f(x)$ est strictement monotone.`, v: true, a: r`Si $x'(t_0) = f(x(t_0)) = 0$, la fonction constante égale à $x(t_0)$ est solution du même problème de Cauchy, donc $x$ est constante. Sinon $x'$ ne s'annule pas, et garde un signe constant car elle est continue. En particulier, une telle équation n'a pas de solution périodique non constante.` },
      { q: r`(Programme externe.) Si le linéarisé en un équilibre est un centre, l'équilibre est stable pour le système non linéaire.`, v: false, a: r`Pour $x' = -y + x(x^2 + y^2)$, $y' = x + y(x^2 + y^2)$, le linéarisé en $0$ est une rotation, mais $\frac{1}{2}(x^2 + y^2)' = (x^2 + y^2)^2$, soit $r' = r^3$. Toute solution issue d'un point autre que l'origine s'en éloigne et explose en temps fini.` }
    ],
    traps: [
      r`Diviser par $x$ ou par $h(x)$ sans justifier que cette quantité ne s'annule pas. C'est l'**unicité** du problème de Cauchy qui l'assure, une fois les solutions constantes identifiées.`,
      r`Confondre « solution maximale » et « solution globale », ou affirmer qu'une solution existe sur $\mathbb{R}$ parce que $f$ est de classe $\mathcal{C}^\infty$ : $x' = x^2$ montre le contraire.`,
      r`Écrire $X(t) = \exp\left(\int_0^t A(s)\,ds\right)X_0$ pour un système linéaire à coefficients variables : c'est faux dès que les matrices ne commutent pas.`,
      r`Énoncer le théorème de Cauchy-Lipschitz avec une condition « lipschitzienne » sans préciser **par rapport à quelle variable**, ni si elle est locale ou globale.`,
      r`Dire que deux solutions ne se croisent jamais : pour une équation non autonome, ce sont les graphes dans l'espace $(t, x)$ qui sont disjoints, pas les trajectoires dans l'espace des $x$. Pour une équation d'ordre $2$, les graphes de deux solutions peuvent se couper.`
    ],
    juryQuestions: [
      { q: r`Comment ramène-t-on une équation d'ordre 2 à un système d'ordre 1, et à quoi cela sert-il ?`, a: r`On pose $X = (x, x')$. L'équation $x'' = g(t, x, x')$ équivaut à $X' = (X_2, g(t, X_1, X_2))$. On peut alors appliquer le théorème de Cauchy-Lipschitz, comprendre pourquoi il faut deux conditions initiales, et dessiner les trajectoires dans le plan $(x, x')$.` },
      { q: r`La fonction $t \mapsto t^2$ peut-elle être solution sur $\mathbb{R}$ de $y'' + a(t)y' + b(t)y = 0$ avec $a$ et $b$ continues ?`, a: r`Non : en $0$, $y(0) = y'(0) = 0$, donc $y$ serait nulle. En revanche, elle est solution de $t^2y'' - 2y = 0$, dont le coefficient dominant s'annule en $0$.` },
      { q: r`Que peut-on dire des solutions de $x' = f(x)$ si $f : \mathbb{R}^n \to \mathbb{R}^n$ est globalement lipschitzienne ?`, a: r`Elles sont toutes définies sur $\mathbb{R}$, car $\|f(x)\| \leq \|f(0)\| + k\|x\|$ : la croissance est au plus affine. Deux solutions s'écartent au plus exponentiellement : $\|x(t) - y(t)\| \leq e^{k|t|}\|x(0) - y(0)\|$.` },
      { q: r`Pourquoi une orbite d'un système autonome qui repasse par un même point est-elle périodique ?`, a: r`Si $x(t_1) = x(t_2)$ avec $t_1 < t_2$, les fonctions $x$ et $t \mapsto x(t + t_2 - t_1)$ sont deux solutions maximales qui coïncident en $t_1$ : elles sont égales, y compris leurs intervalles de définition. Donc $x$ est définie sur $\mathbb{R}$ et $(t_2 - t_1)$-périodique.` },
      { q: r`Un système $X' = AX$ avec $A \in \mathcal{M}_n(\mathbb{R})$ antisymétrique : que dire de ses solutions ?`, a: r`$\frac{d}{dt}\|X\|^2 = 2\langle X, AX\rangle = 0$ : la norme est constante. De façon équivalente, $e^{tA}$ est une matrice orthogonale. En dimension $3$, $AX = \omega \wedge X$, et $e^{tA}$ est la rotation d'axe dirigé par $\omega$ et d'angle $t\|\omega\|$.` },
      { q: r`Le théorème de Cauchy-Lipschitz dit-il quelque chose sur le calcul approché des solutions ?`, a: r`Oui : la preuve par point fixe construit la solution comme limite des itérées de Picard, avec une majoration de l'erreur en $\frac{(kL)^p}{p!}$. En pratique, on utilise plutôt des schémas comme celui d'Euler, dont la convergence se démontre avec une version discrète du lemme de Grönwall.` }
    ],
    recap: [
      r`Cauchy-Lipschitz : $f$ continue et localement lipschitzienne **en $x$** $\Rightarrow$ une unique solution maximale, sur un intervalle ouvert.`,
      r`Une solution bornée au voisinage de $T_+$ se prolonge : pour une solution globale, on cherche une majoration, une énergie, des barrières.`,
      r`Système linéaire : solutions sur $I$ tout entier, $\dim S_H = n$, $W' = \operatorname{tr}(A)W$.`,
      r`Coefficients constants : $X(t) = e^{(t - t_0)A}X_0 + \int_{t_0}^te^{(t - s)A}B(s)\,ds$.`,
      r`$X' = AX$ : tout tend vers $0$ si et seulement si $\operatorname{Re}\lambda < 0$ pour toute valeur propre.`,
      r`Plan, $\delta = \det A$, $\tau = \operatorname{tr}A$ : $\delta < 0$ col ; $\delta > 0$ et $\tau < 0$ stable ; $\tau = 0$ et $\delta > 0$ centre.`,
      r`Linéariser permet de conclure si toutes les parties réelles sont strictement négatives, ou si l'une est strictement positive. Un centre ne dit rien.`,
      r`Avant de diviser par $h(x)$ : solutions constantes, puis unicité.`
    ],
    flashcards: [
      { q: 'Hypothèses du théorème de Cauchy-Lipschitz (existence et unicité maximales) ?', a: r`$f$ continue sur un ouvert et **localement lipschitzienne par rapport à $x$** (vrai si $f$ est de classe $\mathcal{C}^1$).` },
      { q: 'Que se passe-t-il si une solution maximale est définie sur un intervalle borné à droite ?', a: r`Pour $f : I \times \mathbb{R}^n \to \mathbb{R}^n$ et $T_+ < \sup I$, la solution n'est pas bornée au voisinage de $T_+$, et même $\|x(t)\| \to +\infty$ (sortie de tout compact).` },
      { q: 'Énoncé du lemme de Grönwall (externe) ?', a: r`Si $a \geq 0$ et $\varphi(t) \leq c + \int_{t_0}^t a\varphi$, alors $\varphi(t) \leq c\exp\left(\int_{t_0}^t a\right)$, pour $t \geq t_0$.` },
      { q: r`Formule de Duhamel pour $X' = AX + B(t)$, $A$ constante ?`, a: r`$X(t) = e^{(t - t_0)A}X_0 + \displaystyle\int_{t_0}^t e^{(t - s)A}B(s)\,ds$.` },
      { q: r`Équation vérifiée par le wronskien de $y'' + a(t)y' + b(t)y = 0$ ?`, a: r`$W' = -a(t)W$. Donc $W$ est constant si $a = 0$, et ne s'annule jamais s'il est non nul en un point.` },
      { q: r`Nature de l'origine pour $X' = AX$ dans le plan si $\det A < 0$ ?`, a: r`Un col : une valeur propre strictement négative, une strictement positive. L'équilibre est instable.` },
      { q: 'Quand la linéarisation permet-elle de conclure (externe) ?', a: r`Si toutes les valeurs propres de $Df(a)$ ont une partie réelle $< 0$ : stabilité asymptotique. Si l'une a une partie réelle $> 0$ : instabilité. Sinon, on ne peut pas conclure.` },
      { q: r`Quelle quantité est conservée pour $x'' = -V'(x)$ ?`, a: r`L'énergie $E = \frac{1}{2}x'^2 + V(x)$ : on multiplie l'équation par $x'$.` },
      { q: 'Quelle équation linéaire gouverne le mouvement des planètes ?', a: r`Avec $u = \frac{1}{r}$ fonction de $\theta$ : $u'' + u = \frac{\mu}{C^2}$, où $C = r^2\theta'$ est la constante des aires.` }
    ]
  };

  // ----- Exercices rédigés : X = réponse à saisir, Q = choix parmi quatre -----
  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, extra) => Object.assign({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  }, extra || {});
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });

  const EXERCISES = [
    X(1, 1, 'Wronskien sans résoudre', 'Utiliser le wronskien',
      r`Soit $y_1, y_2$ deux solutions sur $]0 ; +\infty[$ de $y'' - \dfrac{4}{t}y' + (1 + t^2)y = 0$, et $W = y_1y_2' - y_1'y_2$. On suppose $W(1) = 2$. Calculez $W(3)$.`, '162',
      r`Il est inutile de chercher $y_1$ et $y_2$ : quelle équation différentielle $W$ vérifie-t-il ?`,
      r`Pour $y'' + a(t)y' + b(t)y = 0$, on a $W' = -a(t)W$.`,
      r`Ici $a(t) = -\frac{4}{t}$, donc $W' = \frac{4}{t}W$ et $W(t) = W(1)\,t^4 = 2t^4$. Le coefficient $1 + t^2$ n'intervient pas. $W(3) = 2 \times 81 =$ **162**.`),
    X(2, 1, 'Temps d\'explosion d\'une équation cubique', 'Reconnaître une explosion en temps fini',
      r`La solution maximale de $x' = x^3$, $x(0) = \dfrac{1}{2}$ est définie sur $]-\infty ; T[$. Que vaut $T$ ?`, '2',
      r`La solution ne s'annule pas (pourquoi ?) : on peut séparer les variables.`,
      r`Calculez la dérivée de $\dfrac{1}{x^2}$.`,
      r`Par unicité, $x$ ne s'annule pas. $\left(\frac{1}{x^2}\right)' = -\frac{2x'}{x^3} = -2$, donc $\frac{1}{x(t)^2} = 4 - 2t$ et $x(t) = \frac{1}{\sqrt{4 - 2t}}$, définie tant que $t < 2$. Donc $T =$ **2**.`),
    Q(3, 1, 'Nature d\'un équilibre plan', 'Lire un portrait de phase',
      r`Quelle est la nature de l'origine pour le système $x' = x - 5y$, $y' = x - y$ ?`,
      [r`Un centre : les orbites sont des ellipses`, r`Un foyer stable`, r`Un col`, r`Un nœud instable`], 0,
      r`Calculez la trace et le déterminant de la matrice du système.`,
      r`Quelles sont les racines de $X^2 - (\operatorname{tr} A)X + \det A$ ?`,
      r`$A = \begin{pmatrix} 1 & -5 \\ 1 & -1 \end{pmatrix}$ : $\operatorname{tr} A = 0$ et $\det A = -1 + 5 = 4$. Les valeurs propres sont $\pm 2i$ : les solutions sont périodiques de période $\pi$. L'origine est un centre ; $x^2 - 2xy + 5y^2$ est une intégrale première, dont les lignes de niveau sont des ellipses.`),
    X(4, 2, 'Résonance avec une racine double', 'Résoudre une équation linéaire',
      r`Soit $y$ la solution de $y'' - 2y' + y = 2e^t$ telle que $y(0) = 0$ et $y'(0) = 0$. Calculez $e^{-3}\,y(3)$.`, '9',
      r`Quelle est la multiplicité de $1$ comme racine du polynôme caractéristique ?`,
      r`Posez $y(t) = z(t)e^t$ : quelle équation vérifie $z$ ?`,
      r`Avec $y = ze^t$, $y'' - 2y' + y = z''e^t$. L'équation devient $z'' = 2$, avec $z(0) = 0$ et $z'(0) = y'(0) - y(0) = 0$, donc $z(t) = t^2$ et $y(t) = t^2e^t$. D'où $e^{-3}y(3) =$ **9**.`),
    X(5, 2, 'Variation de la constante à l\'ordre 1', 'Résoudre une équation linéaire',
      r`Soit $x$ la solution sur $]0 ; +\infty[$ de $tx' - 2x = t^3$ telle que $x(1) = 3$. Calculez $x(2)$.`, '16',
      r`Résolvez d'abord l'équation homogène $tx' = 2x$ sur $]0 ; +\infty[$.`,
      r`Cherchez $x$ sous la forme $x(t) = \lambda(t)t^2$.`,
      r`Solutions homogènes : $t \mapsto Ct^2$. Avec $x = \lambda t^2$, on obtient $\lambda't^3 = t^3$, donc $\lambda(t) = t + C$ et $x(t) = t^3 + Ct^2$. La condition $x(1) = 3$ donne $C = 2$. Donc $x(2) = 8 + 2 \times 4 =$ **16**.`),
    Q(6, 2, 'Solutions globales', 'Justifier l\'existence globale',
      r`Pour laquelle de ces équations toutes les solutions maximales sont-elles définies sur $\mathbb{R}$ ?`,
      [r`$x' = t^2x + \sin x$`, r`$x' = 1 + x^2$`, r`$x' = e^{x}$`, r`$x' = x^2 - x$`], 0,
      r`Cherchez une majoration de $|f(t, x)|$ en fonction de $|x|$.`,
      r`Une croissance au plus affine en $x$, à coefficients continus en $t$, suffit.`,
      r`$|t^2x + \sin x| \leq (t^2 + 1)|x|$ : la croissance est au plus affine, toutes les solutions sont globales. En revanche, $\tan(t)$ est solution de $x' = 1 + x^2$, $-\ln(-t)$ de $x' = e^x$ (sur $]-\infty ; 0[$), et la solution de $x' = x^2 - x$ avec $x(0) = 2$, soit $\frac{2}{2 - e^t}$, explose en $\ln 2$.`),
    X(7, 3, 'Compter des zéros avec le théorème de Sturm', 'Étudier les zéros des solutions',
      r`Soit $q$ une fonction continue sur $[0 ; 10\pi]$ telle que $q(t) > 4$ pour tout $t$, et $y$ une solution non nulle de $y'' + q(t)y = 0$. Quel est le plus grand entier $N$ pour lequel on peut affirmer, sans autre information, que $y$ s'annule au moins $N$ fois sur $]0 ; 10\pi[$ ?`, '20',
      r`Comparez avec l'équation à coefficient constant $z'' + 4z = 0$.`,
      r`La fonction $t \mapsto \sin(2t)$ s'annule en les points $\frac{k\pi}{2}$ : combien d'intervalles cela donne-t-il ?`,
      r`$z(t) = \sin(2t)$ vérifie $z'' + 4z = 0$ et s'annule en $\frac{k\pi}{2}$, $0 \leq k \leq 20$. Par le théorème de Sturm, comme $q > 4$, $y$ s'annule dans chacun des $20$ intervalles ouverts $\left]\frac{k\pi}{2} ; \frac{(k+1)\pi}{2}\right[$ : au moins $20$ zéros. On ne peut pas faire mieux : si $q = \omega^2$ avec $\omega > 2$ proche de $2$, on a $10\pi\omega < 21\pi$, et un choix convenable de $\varphi$ donne à $\sin(\omega t + \varphi)$ exactement $20$ zéros sur $]0 ; 10\pi[$. Réponse : **20**.`),
    X(8, 3, 'Petites oscillations de deux populations', 'Linéariser au voisinage d\'un équilibre',
      r`On linéarise le système $x' = x(4 - y)$, $y' = y(-9 + 3x)$ au voisinage de son équilibre situé dans $]0 ; +\infty[^2$. Les solutions du système linéarisé sont périodiques, de la forme $U\cos(\omega t) + V\sin(\omega t)$ avec $\omega > 0$. Que vaut $\omega$ ?`, '6',
      r`Déterminez d'abord l'équilibre, puis la matrice jacobienne en ce point.`,
      r`Les valeurs propres de la jacobienne sont $\pm i\omega$, donc $\omega^2$ est son déterminant.`,
      r`Équilibre : $y = 4$ et $x = 3$. La jacobienne est $\begin{pmatrix} 4 - y & -x \\ 3y & -9 + 3x \end{pmatrix}$, soit $\begin{pmatrix} 0 & -3 \\ 12 & 0 \end{pmatrix}$ en $(3, 4)$. Sa trace est nulle et son déterminant vaut $36$ : valeurs propres $\pm 6i$, donc $\omega =$ **6**. (On retrouve $\omega = \sqrt{ac}$.)`),
    X(9, 3, 'Vitesse critique du pendule', 'Exploiter une intégrale première',
      r`On considère $\theta'' + \sin\theta = 0$ avec $\theta(0) = 0$ et $\theta'(0) = v > 0$. Quelle est la plus petite valeur $v_0$ telle que, pour tout $v > v_0$, le pendule fasse des tours complets ($\theta' > 0$ à tout instant et $\theta(t) \to +\infty$) ?`, '2',
      r`Multipliez l'équation par $\theta'$ : quelle quantité est constante ?`,
      r`Il faut que l'énergie permette de passer par la position haute $\theta = \pi$ avec une vitesse non nulle.`,
      r`$E = \frac{1}{2}\theta'^2 - \cos\theta$ est constante, égale à $\frac{v^2}{2} - 1$. Donc $\theta'^2 = v^2 - 2 + 2\cos\theta \geq v^2 - 4$. Si $v > 2$, $\theta'$ ne s'annule pas et reste minorée par $\sqrt{v^2 - 4} > 0$ : rotations. Si $v = 2$, la solution tend vers $\pi$ sans l'atteindre, et si $v < 2$, $\theta$ reste bornée. Donc $v_0 =$ **2**.`),
    X(10, 4, 'Dimension de l\'espace des solutions bornées', 'Relier réduction et comportement asymptotique',
      r`Soit $A \in \mathcal{M}_7(\mathbb{R})$ diagonale par blocs, de blocs $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$ et $(3)$. Quelle est la dimension de l'espace des solutions de $X' = AX$ qui sont bornées sur $[0 ; +\infty[$ ?`, '5',
      r`Traitez chaque bloc séparément : les solutions se décomposent.`,
      r`Pour chaque bloc, écrivez les solutions $t^ke^{\lambda t}$ et repérez celles qui restent bornées en $+\infty$.`,
      r`Premier bloc : $(\alpha + \beta t, \beta)$ est bornée si et seulement si $\beta = 0$ : dimension $1$. Deuxième bloc : rotations, toutes bornées : dimension $2$. Troisième bloc : $te^{-t}$ et $e^{-t}$ sont bornées sur $\mathbb{R}_+$ : dimension $2$. Quatrième bloc : $e^{3t}$ n'est pas bornée : dimension $0$. Total : $1 + 2 + 2 + 0 =$ **5**.`),
    Q(11, 4, 'Quand la linéarisation ne suffit pas (externe)', 'Étudier la stabilité d\'un équilibre',
      r`On considère le système $x' = y - x^3$, $y' = -x - y^3$. Que peut-on dire de l'origine ?`,
      [r`Elle est asymptotiquement stable, ce que l'on montre avec $V(x, y) = x^2 + y^2$`, r`Elle est asymptotiquement stable, car les valeurs propres du linéarisé ont une partie réelle strictement négative`, r`Elle est stable mais pas asymptotiquement stable, car le linéarisé est un centre`, r`Elle est instable, car le linéarisé a une valeur propre de partie réelle positive ou nulle`], 0,
      r`Calculez les valeurs propres du linéarisé : le théorème de linéarisation s'applique-t-il ?`,
      r`Dérivez $x^2 + y^2$ le long d'une solution.`,
      r`Le linéarisé a pour matrice $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, de valeurs propres $\pm i$ : le théorème ne permet pas de conclure. Avec $V = x^2 + y^2$, on trouve $V' = 2x(y - x^3) + 2y(-x - y^3) = -2(x^4 + y^4) < 0$ hors de l'origine : $V$ est une fonction de Liapounov stricte, et l'origine est asymptotiquement stable.`),
    X(12, 4, 'Un problème aux limites', 'Étudier un problème aux limites',
      r`Combien y a-t-il de réels $\lambda \leq 100$ pour lesquels le problème $y'' + \lambda y = 0$, $y(0) = 0$, $y'(\pi) = 0$ admet une solution non nulle sur $[0 ; \pi]$ ?`, '10',
      r`Distinguez $\lambda < 0$, $\lambda = 0$ et $\lambda > 0$.`,
      r`Pour $\lambda = \omega^2 > 0$, la condition $y(0) = 0$ impose $y = C\sin(\omega t)$.`,
      r`On multiplie par $y$ et on intègre : $\int_0^\pi y'^2 = \lambda\int_0^\pi y^2$ (le terme de bord est nul), donc $\lambda > 0$ : si $\lambda = 0$, $y$ serait constante, donc nulle. Pour $\lambda = \omega^2$ avec $\omega > 0$, $y = C\sin(\omega t)$ et $y'(\pi) = C\omega\cos(\omega\pi) = 0$ équivaut à $\omega = k + \frac{1}{2}$, $k \in \mathbb{N}$. La condition $\omega \leq 10$ donne $k \in \{0, \dots, 9\}$ : **10** valeurs.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-16-ds-01', title: 'Vrai ou faux justifié : équations différentielles', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Toute solution maximale de $x' = -x^3 + \sin t$ vérifiant une condition initiale en $t_0 = 0$ est définie sur $[0 ; +\infty[$.
2. Si $A \in \mathcal{M}_n(\mathbb{R})$ est antisymétrique, toutes les solutions de $X' = AX$ sont périodiques.
3. Soit $f : \mathbb{R}^2 \to \mathbb{R}$ de classe $\mathcal{C}^1$, et $x_1, x_2$ deux solutions de $x' = f(t, x)$ définies sur un même intervalle $J$ contenant $0$. Si $x_1(0) < x_2(0)$, alors $x_1 < x_2$ sur $J$.
4. Si $g$ est continue et $2\pi$-périodique, toutes les solutions de $x'' + x = g(t)$ sont bornées sur $\mathbb{R}$.
5. Si $q$ est continue et $q \leq 0$ sur un intervalle $I$, une solution non nulle de $y'' + q(t)y = 0$ s'annule au plus une fois sur $I$.`,
      solution: r`**1. Vrai.** Le second membre est de classe $\mathcal{C}^1$. Soit $x$ la solution maximale et $u = x^2$. Pour $t \geq 0$,
$$u' = 2xx' = -2x^4 + 2x\sin t \leq 2|x| \leq 1 + x^2 = 1 + u.$$
Donc $t \mapsto e^{-t}(1 + u(t))$ est décroissante et $u(t) \leq (1 + x(0)^2)e^t - 1$. Si $T_+$ était fini, $x$ serait bornée sur $[0 ; T_+[$, ce qui contredit le critère d'explosion.

**2. Faux.** Pour $n = 2$, c'est vrai, mais pas en général. Prenons $A$ diagonale par blocs, de blocs $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & -\sqrt{2} \\ \sqrt{2} & 0 \end{pmatrix}$. La solution $(\cos t, \sin t, \cos(\sqrt{2}t), \sin(\sqrt{2}t))$ n'est pas périodique : une période $T > 0$ appartiendrait à $2\pi\mathbb{Z}$ et à $\sqrt{2}\pi\mathbb{Z}$, donc $\sqrt{2}$ serait rationnel. (La norme des solutions est en revanche constante.)

**3. Vrai.** Sinon, $x_2 - x_1$, continue et strictement positive en $0$, prendrait une valeur négative ou nulle, donc s'annulerait en un point $t_1$ (théorème des valeurs intermédiaires). Alors $x_1$ et $x_2$ seraient solutions du même problème de Cauchy en $t_1$ : elles seraient égales sur $J$, ce qui contredit $x_1(0) \neq x_2(0)$.

**4. Faux.** Pour $g(t) = \cos t$, la fonction $x(t) = \frac{t}{2}\sin t$ est solution : $x''(t) = \cos t - \frac{t}{2}\sin t$. Elle n'est pas bornée (résonance).

**5. Vrai.** Soit $y$ une solution non nulle. Ses zéros sont isolés. Supposons qu'elle en ait deux, et soit $\alpha < \beta$ deux zéros consécutifs. Quitte à changer $y$ en $-y$, on suppose $y > 0$ sur $]\alpha ; \beta[$. Alors $y'' = -qy \geq 0$ sur $[\alpha ; \beta]$ : $y$ est convexe, donc située sous sa corde, qui est nulle. Ainsi $y \leq 0$ sur $[\alpha ; \beta]$ : contradiction.`
    },
    {
      id: 'agreg-16-ds-02', title: 'Le mouvement des planètes', difficulty: 3, points: 9,
      statement: r`Soit $\mu > 0$. On étudie les solutions $x : J \to \mathbb{R}^3 \setminus \{0\}$, de classe $\mathcal{C}^2$ sur un intervalle ouvert $J$, de l'équation
$$x'' = -\mu\frac{x}{\|x\|^3}.$$
On note $\|\cdot\|$ la norme euclidienne et $\wedge$ le produit vectoriel.

1. Justifier que, pour tous $x_0 \neq 0$ et $v_0$, il existe une unique solution maximale telle que $x(0) = x_0$ et $x'(0) = v_0$. Montrer que $\vec{C} = x \wedge x'$ et $E = \dfrac{1}{2}\|x'\|^2 - \dfrac{\mu}{\|x\|}$ sont constants.
2. On suppose $\vec{C} \neq 0$. Montrer que le mouvement a lieu dans un plan contenant $0$. On écrit $x = r(\cos\theta, \sin\theta)$ dans une base orthonormée de ce plan, avec $r > 0$ et $\theta$ de classe $\mathcal{C}^2$. Montrer que $r^2\theta'$ est constant. On note $C$ cette constante, et on oriente le plan de sorte que $C > 0$. Interpréter avec l'aire balayée.
3. Montrer que $\theta$ est un difféomorphisme de $J$ sur son image. On pose $u(\theta) = \dfrac{1}{r}$. Montrer que $u'' + u = \dfrac{\mu}{C^2}$, où les dérivées sont prises par rapport à $\theta$.
4. En déduire que $r = \dfrac{p}{1 + e\cos(\theta - \theta_0)}$ avec $p = \dfrac{C^2}{\mu}$ et $e \geq 0$. Exprimer $E$ en fonction de $e$, $\mu$ et $C$.
5. On suppose $E < 0$. Montrer que la solution est définie sur $\mathbb{R}$, périodique, et que sa plus petite période $T$ vérifie $T^2 = \dfrac{4\pi^2a^3}{\mu}$, où $a$ est le demi-grand axe de l'ellipse décrite.
6. On lâche le mobile sans vitesse initiale à la distance $r_0$ de l'origine. Montrer qu'il tombe sur l'origine en un temps $\dfrac{\pi}{2}\sqrt{\dfrac{r_0^3}{2\mu}}$.`,
      solution: r`**1.** Avec $X = (x, x')$, l'équation s'écrit $X' = F(X)$, où $F(x, v) = \left(v, -\mu\frac{x}{\|x\|^3}\right)$ est de classe $\mathcal{C}^1$ sur l'ouvert $(\mathbb{R}^3 \setminus \{0\}) \times \mathbb{R}^3$ : le théorème de Cauchy-Lipschitz s'applique. De plus, $(x \wedge x')' = x' \wedge x' + x \wedge x'' = 0$, car $x''$ est colinéaire à $x$. Enfin
$$E' = \langle x', x''\rangle + \mu\frac{\langle x, x'\rangle}{\|x\|^3} = 0.$$

**2.** Le vecteur $x(t)$ est orthogonal à $\vec{C}$, constant et non nul : le mouvement a lieu dans le plan $\vec{C}^\perp$. Dans ce plan, $x' = r'(\cos\theta, \sin\theta) + r\theta'(-\sin\theta, \cos\theta)$, et le déterminant de $(x, x')$ vaut $r \cdot r\theta' = r^2\theta'$. C'est, au signe près, la norme de $\vec{C}$ : il est constant. L'aire balayée par le segment $[0, x(t)]$ entre $t_1$ et $t_2$ vaut $\frac{1}{2}\int_{t_1}^{t_2}r^2\theta'\,dt = \frac{C}{2}(t_2 - t_1)$ : des aires égales sont balayées en des temps égaux.

**3.** $\theta' = \frac{C}{r^2} > 0$ : $\theta$ est un difféomorphisme de classe $\mathcal{C}^2$ de $J$ sur un intervalle. Avec $r = \frac{1}{u(\theta)}$, on a $\theta' = Cu^2$, et
$$\frac{dr}{dt} = -\frac{u'(\theta)}{u^2}\,\theta' = -Cu'(\theta), \qquad \frac{d^2r}{dt^2} = -Cu''(\theta)\theta' = -C^2u^2u''(\theta).$$
La composante radiale de l'accélération est $\frac{d^2r}{dt^2} - r\theta'^2 = -\frac{\mu}{r^2}$. Donc $-C^2u^2u'' - C^2u^3 = -\mu u^2$, et, en divisant par $-C^2u^2$, $u'' + u = \frac{\mu}{C^2}$.

**4.** Équation linéaire à coefficients constants : $u = \frac{1}{p} + A\cos(\theta - \theta_0)$ avec $A \geq 0$. On pose $e = Ap$ et on obtient la formule annoncée. Puis $\|x'\|^2 = \left(\frac{dr}{dt}\right)^2 + r^2\theta'^2 = C^2(u'^2 + u^2)$. Avec $\varphi = \theta - \theta_0$, $u = \frac{1 + e\cos\varphi}{p}$ et $\frac{C^2}{p^2} = \frac{\mu}{p}$ :
$$E = \frac{\mu}{2p}\big(e^2\sin^2\varphi + (1 + e\cos\varphi)^2\big) - \frac{\mu}{p}(1 + e\cos\varphi) = \frac{\mu}{2p}(e^2 - 1) = \frac{\mu^2(e^2 - 1)}{2C^2}.$$

**5.** Si $E < 0$, alors $e < 1$ et $\frac{p}{1 + e} \leq r \leq \frac{p}{1 - e}$. De plus $\|x'\|^2 = 2E + \frac{2\mu}{r}$ est bornée. Donc $(x, x')$ reste dans un compact de $(\mathbb{R}^3 \setminus \{0\}) \times \mathbb{R}^3$, et la solution est définie sur $\mathbb{R}$. Comme $r$ est majoré, $\theta' = \frac{C}{r^2}$ est minorée par une constante strictement positive : $\theta$ réalise une bijection de $\mathbb{R}$ sur $\mathbb{R}$. Le temps nécessaire pour passer de l'angle $\alpha$ à l'angle $\alpha + 2\pi$ est $T = \int_\alpha^{\alpha + 2\pi}\frac{r(\theta)^2}{C}\,d\theta$, indépendant de $\alpha$, car $r$ est une fonction $2\pi$-périodique de $\theta$. Ainsi $\theta(t + T) = \theta(t) + 2\pi$ et $x$ est $T$-périodique ; $T$ est la plus petite période, puisque $x$ ne reprend la même direction qu'après un tour.
L'ellipse a pour demi-axes $a = \frac{1}{2}\left(\frac{p}{1 + e} + \frac{p}{1 - e}\right) = \frac{p}{1 - e^2}$ et $b = a\sqrt{1 - e^2}$, donc $b^2 = ap$. Son aire est $\pi ab = \frac{CT}{2}$ d'après la question 2. D'où
$$T^2 = \frac{4\pi^2a^2b^2}{C^2} = \frac{4\pi^2a^3p}{C^2} = \frac{4\pi^2a^3}{\mu}.$$

**6.** Soit $e_0 = \frac{x_0}{r_0}$ et $\rho$ la solution maximale à valeurs dans $]0 ; +\infty[$ de $\rho'' = -\frac{\mu}{\rho^2}$, $\rho(0) = r_0$, $\rho'(0) = 0$. La fonction $t \mapsto \rho(t)e_0$ est solution du problème : par unicité, c'est $x$ (tant que $\rho > 0$). On a $\rho'' < 0$, donc $\rho' < 0$ pour $t > 0$ et $\rho$ décroît vers une limite $\ell \geq 0$ en $T_+$. Si $\ell > 0$, la solution resterait dans un compact, donc $T_+ = +\infty$ ; mais $\rho'' \leq -\frac{\mu}{r_0^2}$ entraînerait $\rho \to -\infty$ : impossible. Donc $\ell = 0$. La conservation de l'énergie donne $\rho' = -\sqrt{2\mu\left(\frac{1}{\rho} - \frac{1}{r_0}\right)}$ pour $t > 0$, d'où, avec $\rho = r_0s$,
$$T_+ = \int_0^{r_0}\frac{d\rho}{\sqrt{2\mu\left(\frac{1}{\rho} - \frac{1}{r_0}\right)}} = \sqrt{\frac{r_0^3}{2\mu}}\int_0^1\sqrt{\frac{s}{1 - s}}\,ds = \frac{\pi}{2}\sqrt{\frac{r_0^3}{2\mu}},$$
la dernière intégrale se calculant avec $s = \sin^2\alpha$ : $\int_0^{\pi/2}2\sin^2\alpha\,d\alpha = \frac{\pi}{2}$.`
    },
    {
      id: 'agreg-16-ds-03', title: 'Systèmes linéaires à coefficients périodiques', difficulty: 4, points: 10,
      statement: r`Soit $T > 0$ et $A : \mathbb{R} \to \mathcal{M}_n(\mathbb{C})$ continue et $T$-périodique. On note $R$ la solution sur $\mathbb{R}$, à valeurs matricielles, de $R' = A(t)R$, $R(0) = I_n$, et $M = R(T)$. On rappelle que la solution de $X' = A(t)X$, $X(0) = X_0$ est $t \mapsto R(t)X_0$, et que $R(t)$ est inversible pour tout $t$. On admet que l'exponentielle est surjective de $\mathcal{M}_n(\mathbb{C})$ sur $GL_n(\mathbb{C})$.

**Partie A : théorie générale**
1. Montrer que $R(t + T) = R(t)M$ pour tout $t \in \mathbb{R}$.
2. Montrer que $X' = A(t)X$ a une solution $T$-périodique non nulle si et seulement si $1$ est valeur propre de $M$.
3. Montrer qu'il existe $B \in \mathcal{M}_n(\mathbb{C})$ et $P : \mathbb{R} \to GL_n(\mathbb{C})$ continue et $T$-périodique telles que $R(t) = P(t)e^{tB}$.
4. Montrer que toutes les solutions de $X' = A(t)X$ tendent vers $0$ en $+\infty$ si et seulement si toutes les valeurs propres de $M$ sont de module strictement inférieur à $1$. Exprimer $\det M$ à l'aide de $A$.
5. Soit $b : \mathbb{R} \to \mathbb{C}^n$ continue et $T$-périodique. On suppose que $1$ n'est pas valeur propre de $M$. Montrer que $X' = A(t)X + b(t)$ a une unique solution $T$-périodique.

**Partie B : l'équation $y'' + q(t)y = 0$**
Soit $q : \mathbb{R} \to \mathbb{R}$ continue et $T$-périodique. On note $y_1$ et $y_2$ les solutions réelles telles que $y_1(0) = 1$, $y_1'(0) = 0$, $y_2(0) = 0$, $y_2'(0) = 1$, et $\Delta = y_1(T) + y_2'(T)$.

6. Montrer que $\det M = 1$ et $\operatorname{tr} M = \Delta$ pour le système associé.
7. Montrer que, si $|\Delta| < 2$, toutes les solutions sont bornées sur $\mathbb{R}$, et que, si $|\Delta| > 2$, il existe une solution non bornée.
8. On suppose $q \leq 0$ et $q$ non identiquement nulle. Montrer que $\Delta > 2$.`,
      solution: r`**1.** Les fonctions $t \mapsto R(t + T)$ et $t \mapsto R(t)M$ vérifient toutes deux $S' = A(t)S$ : pour la première, $S'(t) = A(t + T)R(t + T) = A(t)S(t)$. Elles prennent la même valeur $M$ en $0$. Par unicité (colonne par colonne), elles sont égales.

**2.** Soit $X(t) = R(t)X_0$ une solution. La fonction $t \mapsto X(t + T)$ est aussi solution, donc $X$ est $T$-périodique si et seulement si $X(T) = X(0)$, c'est-à-dire $MX_0 = X_0$. De plus $X \neq 0$ équivaut à $X_0 \neq 0$.

**3.** $M$ est inversible : il existe $B$ telle que $e^{TB} = M$ (on applique le résultat admis, puis on divise par $T$). Posons $P(t) = R(t)e^{-tB}$, continue et à valeurs inversibles. Alors
$$P(t + T) = R(t)M e^{-TB}e^{-tB} = R(t)e^{-tB} = P(t).$$

**4.** Par récurrence sur la question 1, $R(s + kT) = R(s)M^k$ pour $k \in \mathbb{N}$. Si les valeurs propres de $M$ sont de module $< 1$, alors $M^k \to 0$. Tout $t \geq 0$ s'écrit $t = s + kT$ avec $s \in [0 ; T[$ et $k = \lfloor t/T \rfloor$, et $\|R(t)\| \leq \sup_{[0 ; T]}\|R\| \cdot \|M^k\| \to 0$. Réciproquement, si toutes les solutions tendent vers $0$, alors $M^kX_0 = R(kT)X_0 \to 0$ pour tout $X_0$ ; en prenant un vecteur propre, $|\lambda| < 1$ pour toute valeur propre $\lambda$.
La formule de Liouville $(\det R)' = \operatorname{tr}(A)\det R$ donne $\det M = \exp\left(\displaystyle\int_0^T\operatorname{tr}A(t)\,dt\right)$.

**5.** Les solutions sont $X(t) = R(t)X_0 + Z(t)$, où $Z(t) = R(t)\int_0^tR(s)^{-1}b(s)\,ds$. Comme $t \mapsto X(t + T)$ est encore solution de l'équation complète, $X$ est $T$-périodique si et seulement si $X(T) = X(0)$, soit $(I_n - M)X_0 = Z(T)$. La matrice $I_n - M$ est inversible : il y a exactement un $X_0$ convenable.

**6.** Avec $X = (y, y')$, $A(t) = \begin{pmatrix} 0 & 1 \\ -q(t) & 0 \end{pmatrix}$, de trace nulle, donc $\det M = 1$. Les colonnes de $R$ sont $(y_1, y_1')$ et $(y_2, y_2')$, donc $M = \begin{pmatrix} y_1(T) & y_2(T) \\ y_1'(T) & y_2'(T) \end{pmatrix}$ et $\operatorname{tr}M = \Delta$.

**7.** $M$ est réelle et $\chi_M = X^2 - \Delta X + 1$, de discriminant $\Delta^2 - 4$.
*Cas $|\Delta| < 2$.* Les valeurs propres sont $\lambda$ et $\bar\lambda$, distinctes et de produit $1$, donc de module $1$. $M$ est diagonalisable sur $\mathbb{C}$, et les $M^k$, $k \in \mathbb{Z}$, sont bornées. Tout $t \in \mathbb{R}$ s'écrit $t = s + kT$ avec $s \in [0 ; T[$ et $k \in \mathbb{Z}$, et $R(t) = R(s)M^k$ (la relation de la question 1 s'étend à $k < 0$). Donc $R$ est bornée sur $\mathbb{R}$, et toutes les solutions aussi.
*Cas $|\Delta| > 2$.* Les valeurs propres sont réelles, distinctes, de produit $1$ : l'une, $\lambda$, vérifie $|\lambda| > 1$. Soit $X_0$ un vecteur propre réel associé et $y$ la solution correspondante. Alors $X(t + T) = R(t)MX_0 = \lambda X(t)$, donc $y(s + kT) = \lambda^ky(s)$. Comme $y$ n'est pas nulle, il existe $s$ tel que $y(s) \neq 0$, et $|y(s + kT)| \to +\infty$.

**8.** *Étude de $y_1$.* Supposons que $y_1$ s'annule sur $]0 ; +\infty[$, et soit $\tau$ son premier zéro. Sur $[0 ; \tau]$, $y_1 \geq 0$, donc $y_1'' = -qy_1 \geq 0$, $y_1' \geq y_1'(0) = 0$ et $y_1 \geq y_1(0) = 1$ : contradiction en $\tau$. Donc $y_1 > 0$ sur $[0 ; +\infty[$, et le même calcul donne $y_1 \geq 1$. En particulier, $y_1(T) \geq 1$.
*Étude de $y_2$.* $y_2$ est strictement positive au voisinage à droite de $0$. Le même raisonnement montre que $y_2 > 0$ sur $]0 ; +\infty[$, puis que $y_2'' \geq 0$, $y_2' \geq 1$ et $y_2(t) \geq t$ pour $t \geq 0$. Donc
$$y_2'(T) = 1 + \int_0^T(-q(t))y_2(t)\,dt \geq 1 + \int_0^T(-q(t))\,t\,dt > 1,$$
car $t \mapsto -q(t)t$ est continue, positive et non identiquement nulle sur $[0 ; T]$ ($q$ est $T$-périodique et non nulle). Finalement $\Delta = y_1(T) + y_2'(T) > 2$. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    3: [
      r`Un foyer stable demande une trace strictement négative. Que vaut la trace ici ?`,
      r`Un col demande un déterminant strictement négatif. Que vaut le déterminant ici ?`,
      r`Un nœud demande des valeurs propres réelles. Quel est le signe du discriminant du polynôme caractéristique ?`
    ],
    6: [
      r`La fonction $\tan$ est solution de cette équation : est-elle définie sur $\mathbb{R}$ ?`,
      r`La fonction $t \mapsto -\ln(-t)$ est solution de cette équation : peut-on la prolonger au-delà de $0$ ?`,
      r`Les solutions issues de $[0 ; 1]$ sont définies sur $\mathbb{R}$, mais que devient celle qui vérifie $x(0) = 2$ ?`
    ],
    11: [
      r`Calculez les valeurs propres du linéarisé $x' = y$, $y' = -x$ : quelle est leur partie réelle ?`,
      r`Quand le linéarisé est un centre, il ne permet pas de conclure : ce sont les termes $-x^3$ et $-y^3$ qui décident. Dérivez $x^2 + y^2$ le long d'une solution.`,
      r`Une partie réelle nulle ne permet pas de conclure à l'instabilité : il en faudrait une strictement positive.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
