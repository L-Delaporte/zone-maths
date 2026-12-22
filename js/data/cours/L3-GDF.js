/**
 * Cours L3-GDF : sous-variétés, surfaces et courbures. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-GDF'] = {
    title: r`L3-GDF : Sous-variétés, surfaces et courbures`,
    domain: 'Géométrie Différentielle',
    intro: r`Une sphère, une selle de cheval ou l'ensemble des matrices de rotation ne sont pas des espaces vectoriels. Mais, vus de très près, ils ressemblent à un plan ou à $\mathbb{R}^d$. On peut donc y faire du calcul différentiel.

**Les deux questions du chapitre :** comment calculer sur un ensemble courbe (vecteurs tangents, maximums, intégrales) ? Et comment mesurer sa courbure ? La réponse de Gauss à la seconde question explique pourquoi aucune carte plane ne peut respecter toutes les distances sur la Terre.`,
    prerequis: [
      { id: 'L2-CAL', pour: 'différentielle, gradient, matrice jacobienne' },
      { id: 'L2-PAR', pour: 'courbes paramétrées' },
      { id: 'L2-MUL', pour: 'intégrales doubles' },
      { id: 'L3-CMP', pour: 'fonctions continues sur un compact' }
    ],
    objectives: [
      r`Énoncer et utiliser les théorèmes d'inversion locale et des fonctions implicites.`,
      r`Montrer qu'un ensemble est une sous-variété et donner sa dimension.`,
      r`Déterminer un espace tangent, et démontrer que c'est le noyau de la différentielle.`,
      r`Chercher un extremum sous contrainte avec les multiplicateurs de Lagrange.`,
      r`Reconnaître une forme fermée ou exacte, et utiliser la formule de Stokes.`,
      r`Calculer les deux formes fondamentales d'une surface de $\mathbb{R}^3$.`,
      r`Calculer les courbures principales, la courbure de Gauss et la courbure moyenne.`,
      r`Énoncer le Theorema Egregium et le théorème de Gauss-Bonnet, et les utiliser sur la sphère.`
    ],
    keyPoints: [
      {
        title: r`1. Deux outils : inversion locale et fonctions implicites`,
        content: r`:::idee
Une fonction différentiable ressemble localement à sa différentielle. Si la différentielle est inversible, la fonction l'est aussi, **près du point**.
:::

:::definition Difféomorphisme
Un **$\mathcal{C}^p$-difféomorphisme** est une bijection de classe $\mathcal{C}^p$ entre deux ouverts, dont la réciproque est aussi de classe $\mathcal{C}^p$.
:::

:::theoreme Inversion locale
Soit $f : U \to \mathbb{R}^n$ de classe $\mathcal{C}^p$ ($p \ge 1$) sur un ouvert $U$ de $\mathbb{R}^n$, et $a \in U$ tel que $df(a)$ soit **inversible**. Il existe un ouvert $V$ contenant $a$ et un ouvert $W$ contenant $f(a)$ tels que $f$ soit un $\mathcal{C}^p$-difféomorphisme de $V$ sur $W$.
:::

La démonstration est au chapitre L3-PRF.

Passons à une équation $F(x, y) = 0$. Peut-on exprimer $y$ en fonction de $x$ ?

:::theoreme Fonctions implicites
Soit $F : U \subset \mathbb{R}^d \times \mathbb{R}^k \to \mathbb{R}^k$ de classe $\mathcal{C}^p$ et $(a, b) \in U$ tel que $F(a, b) = 0$. On suppose que $\partial_yF(a, b)$, matrice carrée de taille $k$, est **inversible**.

Il existe alors des ouverts $A$ contenant $a$ et $B$ contenant $b$, et $g : A \to B$ de classe $\mathcal{C}^p$, tels que, pour $(x, y) \in A \times B$ :
$$F(x, y) = 0 \iff y = g(x).$$
De plus, $dg(x) = -\left(\partial_yF(x, g(x))\right)^{-1} \circ \partial_xF(x, g(x))$.
:::

La formule de $dg$ s'obtient en dérivant l'égalité $F(x, g(x)) = 0$.

:::exemple Le cercle
Soit $F(x, y) = x^2 + y^2 - 1$. On a $\partial_yF = 2y$.
• En un point où $y \neq 0$, le cercle est localement le graphe d'une fonction $g$, avec $g'(x) = -\dfrac{2x}{2y} = -\dfrac{x}{y}$.
• En $(1 ; 0)$ et $(-1 ; 0)$, $\partial_yF = 0$ : le théorème ne s'applique pas.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 232" width="400" height="232" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercle unité. Près d’un point du haut, un arc bleu est le graphe d’une fonction g de x. Aux deux points (1, 0) et (−1, 0), en rouge, la tangente est verticale : le cercle n’y est pas le graphe d’une fonction de x." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><defs><marker id="gdf-ax" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="20" y1="120" x2="262" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#gdf-ax)"/><line x1="135" y1="222" x2="135" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#gdf-ax)"/><circle cx="135" cy="120" r="80" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><polyline points="200.5,74.1 198.9,71.9 197.2,69.7 195.4,67.5 193.5,65.4 191.6,63.4 189.6,61.5 187.5,59.6 185.3,57.8 183.1,56.1 180.9,54.5 178.6,52.9 176.2,51.4 173.8,50 171.3,48.7 168.8,47.5 166.3,46.4 163.7,45.3 161,44.4 158.4,43.5 155.7,42.7 153,42.1 150.3,41.5 147.5,41 144.7,40.6 142,40.3 139.2,40.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="5"/><circle cx="175" cy="50.7" r="4.5" fill="var(--text-main, #0f172a)"/><line x1="215" y1="60" x2="215" y2="180" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="55" y1="60" x2="55" y2="180" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="215" cy="120" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="55" cy="120" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="250" y="45" fill="var(--fig-bleu, #2563eb)" text-anchor="start">graphe de g</text><text x="232" y="72" fill="var(--fig-bleu, #2563eb)" text-anchor="middle"></text><text x="238" y="165" fill="var(--fig-rouge, #dc2626)" text-anchor="start">tangentes verticales :</text><text x="238" y="184" fill="var(--fig-rouge, #dc2626)" text-anchor="start">pas de graphe y = g(x)</text></g></svg>

:::question En $(1 ; 0)$, le cercle est-il quand même le graphe d'une fonction ?
Oui, à condition d'échanger les rôles : $\partial_xF(1, 0) = 2 \neq 0$, donc on peut exprimer $x$ en fonction de $y$. Ici, $x = \sqrt{1 - y^2}$.
:::`
      },
      {
        title: r`2. Qu'est-ce qu'une sous-variété ?`,
        content: r`Une sous-variété de dimension $d$ est un ensemble qui, près de chacun de ses points, ressemble à $\mathbb{R}^d$ après une déformation régulière.

:::definition Deux mots
• $f : U \subset \mathbb{R}^n \to \mathbb{R}^k$ est une **submersion** en $x$ si $df(x)$ est **surjective**.
• $\varphi : V \subset \mathbb{R}^d \to \mathbb{R}^n$ est une **immersion** en $u$ si $d\varphi(u)$ est **injective**.
:::

:::definition Sous-variété
Soit $M \subset \mathbb{R}^n$ et $k = n - d$. $M$ est une **sous-variété de dimension $d$**, de classe $\mathcal{C}^p$ ($p \ge 1$), si tout $x_0 \in M$ a un voisinage ouvert $U$ dans $\mathbb{R}^n$ où l'une de ces propriétés équivalentes est vraie.
1. **Équations.** $M \cap U = f^{-1}(\{0\})$, avec $f : U \to \mathbb{R}^k$ une submersion de classe $\mathcal{C}^p$.
2. **Graphe.** À une permutation des coordonnées près, $M \cap U$ est le graphe d'une fonction $\mathcal{C}^p$ de $d$ variables, à valeurs dans $\mathbb{R}^k$.
3. **Paramétrage.** Il existe une immersion $\varphi : V \subset \mathbb{R}^d \to \mathbb{R}^n$ de classe $\mathcal{C}^p$ qui est un homéomorphisme de $V$ sur $M \cap U$.
4. **Redressement.** Un $\mathcal{C}^p$-difféomorphisme $\Phi$ de $U$ sur un ouvert vérifie $\Phi(M \cap U) = \Phi(U) \cap (\mathbb{R}^d \times \{0\})$.
:::

En pratique, on utilise surtout les équations. Le nombre $k$ d'équations est la **codimension**.

:::propriete Valeur régulière
Soit $f : U \to \mathbb{R}^k$ de classe $\mathcal{C}^p$ et $c \in \mathbb{R}^k$. Si $df(x)$ est surjective en **tout** point $x$ tel que $f(x) = c$, alors $f^{-1}(\{c\})$ est vide ou est une sous-variété de dimension $n - k$.
:::

:::exemple
• La sphère $\mathbb{S}^{n-1}$, d'équation $\|x\|^2 = 1$ : une équation, dimension $n - 1$.
• $\text{SL}_n(\mathbb{R})$, d'équation $\det A = 1$ : dimension $n^2 - 1$.
• $\text{O}_n(\mathbb{R})$, d'équation $^t\!A\,A = I_n$. L'égalité a lieu entre matrices symétriques, qui forment un espace de dimension $\frac{n(n+1)}{2}$. La dimension est donc $n^2 - \frac{n(n+1)}{2} = \frac{n(n-1)}{2}$.
• Le graphe d'une fonction de classe $\mathcal{C}^1$.
:::

:::contre-exemple
• Le graphe de $x \mapsto |x|$ n'est pas une sous-variété de classe $\mathcal{C}^1$ de $\mathbb{R}^2$ : il a un coin en $0$.
• Le cône $x^2 + y^2 = z^2$ n'est pas une sous-variété près de son sommet $0$.
• La courbe $t \mapsto (\sin t ; \sin 2t)$, pour $t \in {]-\pi ; \pi[}$, est une immersion injective. Son image a la forme d'un huit et se croise en $(0 ; 0)$ : ce n'est pas une sous-variété. La condition d'homéomorphisme n'est pas vérifiée.
:::

:::question Pour quelles valeurs de $c$ l'ensemble $x^2 + y^2 - z^2 = c$ est-il une sous-variété de $\mathbb{R}^3$ ?
Le gradient est $(2x ; 2y ; -2z)$. Il ne s'annule qu'en $0$, où l'expression vaut $0$. Si $c \neq 0$, c'est donc une sous-variété de dimension $2$ (un hyperboloïde). Si $c = 0$, c'est le cône, qui n'en est pas une au sommet.
:::`
      },
      {
        title: r`3. Espace tangent et espace normal`,
        content: r`:::definition Espace tangent
Soit $M$ une sous-variété de classe $\mathcal{C}^1$ et $x \in M$. Un vecteur $v$ est **tangent** à $M$ en $x$ s'il est la vitesse d'une courbe tracée sur $M$ : $v = \gamma'(0)$, avec $\gamma : {]-\varepsilon ; \varepsilon[} \to M$ dérivable en $0$ et $\gamma(0) = x$.

L'ensemble de ces vecteurs est l'**espace tangent** $T_xM$.
:::

:::theoreme Calculer l'espace tangent
Si $M = f^{-1}(\{0\})$, avec $f : U \to \mathbb{R}^k$ une submersion de classe $\mathcal{C}^1$, alors
$$T_xM = \text{Ker}\,df(x).$$
C'est un sous-espace vectoriel de dimension $d = n - k$.
:::

:::demonstration
1. **Première inclusion.** Soit $\gamma$ une courbe de $M$ avec $\gamma(0) = x$. On a $f \circ \gamma = 0$. En dérivant en $0$ : $df(x)(\gamma'(0)) = 0$. Donc $T_xM \subset \text{Ker}\,df(x)$.
2. **Dimension du noyau.** $df(x)$ est surjective, donc $\dim \text{Ker}\,df(x) = n - k = d$ par le théorème du rang.
3. **Un graphe local.** La matrice jacobienne est de rang $k$. À une permutation des coordonnées près, on écrit $x = (a, b)$ avec $\partial_yf(a, b)$ inversible. Par le théorème des fonctions implicites, $M$ est, près de $x$, le graphe d'une fonction $g$ de classe $\mathcal{C}^1$.
4. **Des vecteurs tangents.** Pour $h \in \mathbb{R}^d$, la courbe $t \mapsto (a + th, \; g(a + th))$ est tracée sur $M$. Sa vitesse en $0$ est $(h, dg(a)h)$.
5. **Compter.** Ces vecteurs forment un sous-espace $L$ de dimension $d$, et $L \subset T_xM \subset \text{Ker}\,df(x)$. Comme $L$ et $\text{Ker}\,df(x)$ ont la même dimension, les trois ensembles sont égaux.
:::

Selon la façon dont $M$ est donnée, on choisit la bonne formule :

| $M$ est donnée par | $T_xM$ |
|:---|:---|
| des équations $f_1 = \dots = f_k = 0$ | les $v$ orthogonaux à tous les $\nabla f_i(x)$ |
| un paramétrage $x = \varphi(u)$ | $\text{Im}\,d\varphi(u)$ |
| un graphe $y = g(u)$ | $\{(h, dg(u)h) \mid h \in \mathbb{R}^d\}$ |

:::definition Espace normal
L'**espace normal** est $N_xM = (T_xM)^\perp$. Il est engendré par $\nabla f_1(x), \dots, \nabla f_k(x)$. L'espace tangent **affine** est $x + T_xM$ : c'est le plan tangent ou la droite tangente que l'on dessine.
:::

:::exemple Le groupe orthogonal en $I_n$
Avec $f(A) = {}^t\!A\,A - I_n$, on a $df(I_n)(H) = H + {}^t\!H$. Donc $T_{I_n}\text{O}_n(\mathbb{R})$ est l'espace des matrices **antisymétriques**.
:::

:::contre-exemple Sans submersion
Pour le cône, $f(x, y, z) = x^2 + y^2 - z^2$ et $df(0) = 0$ : le noyau est $\mathbb{R}^3$. Pourtant, les vecteurs tangents en $0$ forment le cône lui-même. $(1 ; 0 ; 1)$ et $(-1 ; 0 ; 1)$ sont tangents, mais leur somme $(0 ; 0 ; 2)$ ne l'est pas : ce n'est pas un espace vectoriel.
:::

:::question Quelle est l'équation du plan tangent à la surface $z = x^2 + y^2$ au point $(1 ; 0 ; 1)$ ?
Avec $f(x, y, z) = x^2 + y^2 - z$, $\nabla f(1, 0, 1) = (2 ; 0 ; -1)$. Le plan tangent est $2(x - 1) - (z - 1) = 0$, soit $z = 2x - 1$.
:::`
      },
      {
        title: r`4. Extrema liés : les multiplicateurs de Lagrange`,
        content: r`On cherche le maximum d'une fonction $F$, mais seulement parmi les points qui vérifient une contrainte.

:::idee
Imagine que tu marches sur la courbe de contrainte. En un maximum de $F$, tu ne montes plus : la variation de $F$ est nulle dans toutes les directions **tangentes**. Le gradient de $F$ est donc normal à la contrainte.
:::

:::theoreme Extrema liés
Soient $F : U \to \mathbb{R}$ et $g_1, \dots, g_k : U \to \mathbb{R}$ de classe $\mathcal{C}^1$, et $M = \{x \mid g_1(x) = \dots = g_k(x) = 0\}$. Soit $x_0 \in M$ un extremum local de $F$ **sur $M$**.

Si $\nabla g_1(x_0), \dots, \nabla g_k(x_0)$ sont **linéairement indépendants**, il existe des réels uniques $\lambda_1, \dots, \lambda_k$ tels que
$$\begin{aligned}\nabla F(x_0) = {} &\lambda_1\nabla g_1(x_0) + \dots \\ &+ \lambda_k\nabla g_k(x_0).\end{aligned}$$
:::

Les $\lambda_i$ sont les **multiplicateurs de Lagrange**. L'hypothèse d'indépendance s'appelle la **qualification** des contraintes.

:::demonstration
1. Les gradients sont indépendants, donc $M$ est une sous-variété près de $x_0$.
2. Soit $v = \gamma'(0)$ un vecteur tangent, avec $\gamma$ tracée sur $M$. La fonction $t \mapsto F(\gamma(t))$ a un extremum local en $0$, donc sa dérivée est nulle : $\langle \nabla F(x_0), v \rangle = 0$.
3. Donc $\nabla F(x_0)$ est orthogonal à $T_{x_0}M$ : il est dans l'espace normal.
4. L'espace normal est engendré par les $\nabla g_i(x_0)$. Cela donne les $\lambda_i$, et leur unicité vient de l'indépendance.
:::

:::attention Condition nécessaire, pas suffisante
Les solutions du système de Lagrange sont seulement des **candidats**. On conclut souvent par compacité : si $M$ est compacte, $F$ atteint son maximum et son minimum, donc on compare les valeurs aux candidats.
:::

:::contre-exemple Sans qualification
Sur la courbe $y^2 = x^3$, on a $x \ge 0$. Donc $F(x, y) = x$ a un minimum en $(0 ; 0)$. Mais avec $g(x, y) = y^2 - x^3$, $\nabla g(0, 0) = (0 ; 0)$ et $\nabla F = (1 ; 0)$ : aucun $\lambda$ ne convient.
:::

:::exemple Valeurs propres
Soit $A$ une matrice symétrique et $F(x) = \langle Ax, x \rangle$ sur la sphère $\|x\|^2 = 1$. La condition de Lagrange s'écrit $2Ax = 2\lambda x$ : les candidats sont les vecteurs propres unitaires. Le maximum de $F$ est la plus grande valeur propre de $A$.
:::

:::question Pourquoi le maximum de $F$ sur la sphère existe-t-il dans l'exemple précédent ?
La sphère est compacte et $F$ est continue. On obtient au passage une preuve qu'une matrice symétrique réelle a au moins une valeur propre réelle.
:::`
      },
      {
        title: r`5. Formes différentielles`,
        content: r`Une forme différentielle est ce que l'on intègre sur une courbe, une surface, etc. Commençons par les courbes.

:::definition Formes de degré 1
Sur un ouvert $U$ de $\mathbb{R}^n$, une **$1$-forme** s'écrit $\omega = A_1\,dx_1 + \dots + A_n\,dx_n$, où les $A_i$ sont des fonctions sur $U$. Par exemple, la différentielle d'une fonction $f$ est $df = \sum \frac{\partial f}{\partial x_i}\,dx_i$.
:::

:::definition Formes de degré $k$
On multiplie les $dx_i$ avec le **produit extérieur** $\wedge$, qui est associatif et change de signe quand on échange deux facteurs : $dx_i \wedge dx_j = -dx_j \wedge dx_i$. En particulier, $dx_i \wedge dx_i = 0$.

Une **$k$-forme** est une somme de termes $A\,dx_{i_1} \wedge \dots \wedge dx_{i_k}$, avec $i_1 < \dots < i_k$. Une $0$-forme est une fonction.
:::

:::definition Dérivée extérieure
Elle transforme une $k$-forme en une $(k+1)$-forme :
$$\begin{aligned}&d\left(A\,dx_{i_1} \wedge \dots \wedge dx_{i_k}\right) \\ &\quad = dA \wedge dx_{i_1} \wedge \dots \wedge dx_{i_k}.\end{aligned}$$
Pour une $1$-forme du plan : $d(P\,dx + Q\,dy) = \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dx \wedge dy$.
:::

:::exemple
Pour $\omega = xy\,dx + x^2\,dy$ : $d\omega = (2x - x)\,dx \wedge dy = x\,dx \wedge dy$.
:::

Peut-on écrire $\omega = df$ ? C'est la question de l'existence d'une primitive.

:::definition Exacte, fermée
• $\omega$ est **exacte** s'il existe une forme $\eta$ telle que $\omega = d\eta$. Pour une $1$-forme : $\omega = df$.
• $\omega$ est **fermée** si $d\omega = 0$.
:::

:::theoreme
• Toute forme exacte de classe $\mathcal{C}^1$ est fermée : c'est le lemme de Schwarz, qui donne $d \circ d = 0$.
• **Lemme de Poincaré.** Sur un ouvert **étoilé**, toute forme fermée de classe $\mathcal{C}^1$ est exacte.
:::

:::contre-exemple Fermée, mais pas exacte
Sur $\mathbb{R}^2 \setminus \{0\}$, qui n'est pas étoilé, $\omega = \dfrac{-y\,dx + x\,dy}{x^2 + y^2}$ est fermée. Sur le cercle unité $(\cos t ; \sin t)$, son intégrale vaut $\displaystyle\int_0^{2\pi}(\sin^2t + \cos^2t)\,dt = 2\pi$. Si $\omega$ était exacte, l'intégrale sur ce chemin fermé serait nulle.
:::

:::propriete Intégrer une forme exacte sur un chemin
Si $\omega = df$ et si $\gamma$ est un chemin $\mathcal{C}^1$ par morceaux de $A$ à $B$, alors $\displaystyle\int_\gamma \omega = f(B) - f(A)$. L'intégrale sur un chemin fermé est donc nulle.
:::

:::question La forme $\omega = y\,dx + x\,dy$ est-elle exacte sur $\mathbb{R}^2$ ?
Oui : $\omega = df$ avec $f(x, y) = xy$. On peut aussi le prévoir : $\frac{\partial x}{\partial x} - \frac{\partial y}{\partial y} = 1 - 1 = 0$, donc $\omega$ est fermée, et $\mathbb{R}^2$ est étoilé.
:::`
      },
      {
        title: r`6. La formule de Stokes`,
        content: r`En dimension $1$, $\displaystyle\int_a^b f'(t)\,dt = f(b) - f(a)$ : l'intégrale de la dérivée ne dépend que du **bord** $\{a ; b\}$. La formule de Stokes dit la même chose en toute dimension.

:::definition Bord
Une **sous-variété à bord** $M$ de dimension $k$ ressemble, près de chaque point, à un ouvert du demi-espace $\{x_k \ge 0\}$ de $\mathbb{R}^k$. Son **bord** $\partial M$ est formé des points qui correspondent à $x_k = 0$. C'est une sous-variété de dimension $k - 1$.
:::

:::exemple
Le disque fermé est une sous-variété à bord de dimension $2$. Son bord est le cercle.
:::

:::definition Orientation
**Orienter** $M$, c'est choisir, de façon continue, quelles bases de $T_xM$ sont directes. Le bord reçoit une orientation : une base $(e_1, \dots, e_{k-1})$ de $T_x\partial M$ est directe si $(\nu, e_1, \dots, e_{k-1})$ est directe, où $\nu$ est un vecteur tangent à $M$ et **sortant**.
:::

Dans le plan, cela revient à parcourir le bord en gardant $M$ **à sa gauche**.

:::theoreme Formule de Stokes
Soit $M$ une sous-variété **compacte**, orientée, à bord, de dimension $k$, et $\omega$ une $(k-1)$-forme de classe $\mathcal{C}^1$ au voisinage de $M$. Alors
$$\int_{\partial M} \omega = \int_M d\omega.$$
:::

**Trois cas particuliers :**

• dans le plan, la formule de **Green-Riemann** : $\displaystyle\int_{\partial D} P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy$ ;
• dans un volume, la formule d'**Ostrogradski** : le flux sortant à travers le bord est l'intégrale de la divergence ;
• sur une surface de $\mathbb{R}^3$, la formule de **Kelvin-Stokes** : la circulation sur le bord est le flux du rotationnel.

:::exemple Calculer une aire en suivant le bord
Avec $\omega = \frac{1}{2}(x\,dy - y\,dx)$, on a $d\omega = dx \wedge dy$. Donc l'aire de $D$ est $\frac{1}{2}\displaystyle\int_{\partial D} x\,dy - y\,dx$.

Pour l'ellipse $(a\cos t ; b\sin t)$, on trouve $\frac{1}{2}\displaystyle\int_0^{2\pi} (ab\cos^2t + ab\sin^2t)\,dt = \pi ab$.
:::

:::question Que donne la formule de Stokes si $M$ n'a pas de bord, comme la sphère ?
$\displaystyle\int_M d\omega = 0$ pour toute $1$-forme $\omega$ de classe $\mathcal{C}^1$ au voisinage de la sphère. L'intégrale d'une forme exacte sur une surface compacte sans bord est nulle.
:::`
      },
      {
        title: r`7. Mesurer sur une surface : la première forme fondamentale`,
        content: r`Une fourmi se déplace sur une surface. Comment mesurer les longueurs et les aires qu'elle voit ?

:::definition Nappe régulière
C'est une application $X : U \subset \mathbb{R}^2 \to \mathbb{R}^3$, $(u, v) \mapsto X(u, v)$, de classe $\mathcal{C}^3$, telle que $X_u \wedge X_v \neq 0$ en tout point. Ici, $X_u$ et $X_v$ sont les dérivées partielles.

Le **plan tangent** en $p$ est $T_pS = \text{Vect}(X_u, X_v)$. La **normale unitaire** est $n = \dfrac{X_u \wedge X_v}{\|X_u \wedge X_v\|}$.
:::

:::definition Première forme fondamentale
C'est le carré de la norme sur le plan tangent. Pour $h = aX_u + bX_v$ :
$$\mathrm{I}(h) = \|h\|^2 = Ea^2 + 2Fab + Gb^2,$$
avec $E = \|X_u\|^2$, $F = \langle X_u, X_v \rangle$ et $G = \|X_v\|^2$. On note aussi $\mathrm{I} = E\,du^2 + 2F\,du\,dv + G\,dv^2$.
:::

:::propriete Longueurs et aires
• La longueur de la courbe $t \mapsto X(u(t), v(t))$, pour $t \in [a ; b]$, est $\displaystyle\int_a^b \sqrt{Eu'^2 + 2Fu'v' + Gv'^2}\,dt$.
• L'aire de $X(D)$ est $\displaystyle\iint_D \sqrt{EG - F^2}\,du\,dv$ (si $X$ est injective sur $D$). En effet, $\|X_u \wedge X_v\|^2 = EG - F^2$.
:::

:::exemple La sphère de rayon $R$
On prend la longitude $\theta$ et la latitude $\varphi$ :
$$X(\theta, \varphi) = R\begin{pmatrix} \cos\varphi\cos\theta \\ \cos\varphi\sin\theta \\ \sin\varphi \end{pmatrix}.$$
On calcule $E = R^2\cos^2\varphi$, $F = 0$ et $G = R^2$. L'aire est
$$\int_0^{2\pi}\int_{-\pi/2}^{\pi/2} R^2\cos\varphi\,d\varphi\,d\theta = 4\pi R^2.$$
:::

:::exemple Un graphe $z = f(x, y)$
Avec $X(x, y) = (x ; y ; f(x, y))$ : $E = 1 + f_x^2$, $F = f_xf_y$, $G = 1 + f_y^2$, et $EG - F^2 = 1 + f_x^2 + f_y^2$.
:::

:::definition Isométrie locale
C'est une application entre deux surfaces qui conserve la première forme fondamentale. Elle conserve donc les longueurs, les angles et les aires.
:::

:::exemple Dérouler un cylindre
Le cylindre de rayon $R$, $X(\theta, z) = (R\cos\theta ; R\sin\theta ; z)$, a pour première forme $R^2\,d\theta^2 + dz^2$. En posant $w = R\theta$, on obtient $dw^2 + dz^2$ : c'est celle du plan. On peut enrouler une feuille de papier sans la froisser.
:::

:::question Pourquoi les paramètres $(\theta, \varphi)$ ne conviennent-ils pas aux pôles ?
Aux pôles, $\cos\varphi = 0$, donc $X_\theta = 0$ et $X_\theta \wedge X_\varphi = 0$ : le paramétrage n'est pas régulier. La sphère, elle, est lisse partout : il suffit de changer de paramétrage près des pôles.
:::`
      },
      {
        title: r`8. Mesurer la courbure : la deuxième forme fondamentale`,
        content: r`:::idee
Sur un plan, la normale $n$ ne change jamais de direction. Plus la surface est courbée, plus $n$ tourne vite quand on se déplace. La courbure est donc contenue dans la différentielle de $n$.
:::

:::definition Application de Weingarten
C'est $W_p = -dn_p$. C'est un endomorphisme de $T_pS$, **symétrique** pour le produit scalaire.

La **deuxième forme fondamentale** est $\mathrm{II}(h, h') = \langle W_p(h), h' \rangle$. Dans la base $(X_u, X_v)$, ses coefficients sont
$$\begin{aligned}L &= \langle X_{uu}, n \rangle, \\ M &= \langle X_{uv}, n \rangle, \\ N &= \langle X_{vv}, n \rangle.\end{aligned}$$
:::

:::propriete Matrice de $W_p$
Dans la base $(X_u, X_v)$ : $\begin{pmatrix} E & F \\ F & G \end{pmatrix}^{-1}\begin{pmatrix} L & M \\ M & N \end{pmatrix}$.
:::

:::definition Courbures
• Les **courbures principales** $k_1$, $k_2$ sont les valeurs propres de $W_p$, réelles car $W_p$ est symétrique. Les directions propres sont les **directions principales**. Elles sont orthogonales si $k_1 \neq k_2$.
• La **courbure de Gauss** est $K = k_1k_2$.
• La **courbure moyenne** est $H = \dfrac{k_1 + k_2}{2}$.
:::

:::theoreme Formules de calcul
$$\begin{aligned}K &= \frac{LN - M^2}{EG - F^2}, \\ H &= \frac{EN - 2FM + GL}{2(EG - F^2)}.\end{aligned}$$
:::

:::demonstration
1. $K$ est le produit des valeurs propres, donc le déterminant de $W_p$ : quotient de $LN - M^2$ par $EG - F^2$.
2. $2H$ est la trace de $W_p$. L'inverse de $\begin{pmatrix} E & F \\ F & G \end{pmatrix}$ est $\dfrac{1}{EG - F^2}\begin{pmatrix} G & -F \\ -F & E \end{pmatrix}$. Les termes diagonaux du produit sont, au facteur près, $GL - FM$ et $EN - FM$.
:::

:::propriete Courbure dans une direction
Dans la direction $h \neq 0$, la **courbure normale** est $\dfrac{\mathrm{II}(h, h)}{\mathrm{I}(h)}$. Elle varie entre $k_1$ et $k_2$.
:::

Le signe de $K$ donne la forme de la surface près du point :

<svg class="geo-svg-figure" viewBox="0 0 370 178" width="370" height="178" style="width:100%; max-width:370px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois surfaces près d’un point : un bol, de courbure de Gauss strictement positive ; une gouttière, de courbure nulle ; une selle de cheval, de courbure strictement négative." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><polyline points="49,52.8 46.4,58.3 43.8,63.3 41.1,67.8 38.5,71.8 35.9,75.4 33.3,78.4 30.6,80.9 28,82.9 25.4,84.4 22.8,85.4 20.1,85.9 17.5,85.8 14.9,85.3 12.3,84.3 9.6,82.8 7,80.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polyline points="49,52.8 52.8,57.7 56.5,62.1 60.3,66 64,69.3 67.8,72.2 71.5,74.6 75.3,76.5 79,77.9 82.8,78.8 86.5,79.1 90.3,79 94,78.3 97.8,77.2 101.5,75.6 105.3,73.4 109,70.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polyline points="56.5,62.1 53.9,67.6 51.3,72.6 48.6,77.1 46,81.2 43.4,84.7 40.8,87.7 38.1,90.2 35.5,92.2 32.9,93.7 30.3,94.7 27.6,95.2 25,95.2 22.4,94.6 19.8,93.6 17.1,92.1 14.5,90.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="43.8,63.3 47.5,68.2 51.3,72.6 55,76.5 58.8,79.9 62.5,82.8 66.3,85.2 70,87.1 73.8,88.4 77.5,89.3 81.3,89.7 85,89.5 88.8,88.9 92.5,87.8 96.3,86.1 100,84 103.8,81.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="64,69.3 61.4,74.9 58.8,79.9 56.1,84.4 53.5,88.4 50.9,92 48.3,95 45.6,97.5 43,99.5 40.4,101 37.8,102 35.1,102.5 32.5,102.4 29.9,101.9 27.3,100.9 24.6,99.4 22,97.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="38.5,71.8 42.3,76.8 46,81.2 49.8,85 53.5,88.4 57.3,91.3 61,93.7 64.8,95.6 68.5,97 72.3,97.8 76,98.2 79.8,98.1 83.5,97.4 87.3,96.3 91,94.7 94.8,92.5 98.5,89.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="71.5,74.6 68.9,80.2 66.3,85.2 63.6,89.7 61,93.7 58.4,97.2 55.8,100.2 53.1,102.7 50.5,104.7 47.9,106.2 45.3,107.2 42.6,107.7 40,107.7 37.4,107.2 34.8,106.2 32.1,104.7 29.5,102.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="33.3,78.4 37,83.3 40.8,87.7 44.5,91.6 48.3,95 52,97.9 55.8,100.2 59.5,102.1 63.3,103.5 67,104.4 70.8,104.7 74.5,104.6 78.3,104 82,102.8 85.8,101.2 89.5,99 93.3,96.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="79,77.9 76.4,83.4 73.8,88.4 71.1,93 68.5,97 65.9,100.5 63.3,103.5 60.6,106 58,108 55.4,109.5 52.8,110.5 50.1,111 47.5,111 44.9,110.5 42.3,109.4 39.6,107.9 37,105.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polyline points="28,82.9 31.8,87.8 35.5,92.2 39.3,96.1 43,99.5 46.8,102.4 50.5,104.7 54.3,106.6 58,108 61.8,108.9 65.5,109.2 69.3,109.1 73,108.5 76.8,107.3 80.5,105.7 84.3,103.5 88,100.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polyline points="86.5,79.1 83.9,84.7 81.3,89.7 78.6,94.2 76,98.2 73.4,101.7 70.8,104.7 68.1,107.2 65.5,109.2 62.9,110.7 60.3,111.7 57.6,112.2 55,112.2 52.4,111.7 49.8,110.7 47.1,109.2 44.5,107.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="22.8,85.4 26.5,90.3 30.3,94.7 34,98.6 37.8,102 41.5,104.9 45.3,107.2 49,109.1 52.8,110.5 56.5,111.4 60.3,111.7 64,111.6 67.8,111 71.5,109.8 75.3,108.2 79,106 82.8,103.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="94,78.3 91.4,83.9 88.8,88.9 86.1,93.4 83.5,97.4 80.9,101 78.3,104 75.6,106.5 73,108.5 70.4,110 67.8,111 65.1,111.5 62.5,111.4 59.9,110.9 57.3,109.9 54.6,108.4 52,106.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="17.5,85.8 21.3,90.8 25,95.2 28.8,99 32.5,102.4 36.3,105.3 40,107.7 43.8,109.6 47.5,111 51.3,111.8 55,112.2 58.8,112.1 62.5,111.4 66.3,110.3 70,108.7 73.8,106.5 77.5,103.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="101.5,75.6 98.9,81.1 96.3,86.1 93.6,90.6 91,94.7 88.4,98.2 85.8,101.2 83.1,103.7 80.5,105.7 77.9,107.2 75.3,108.2 72.6,108.7 70,108.7 67.4,108.1 64.8,107.1 62.1,105.6 59.5,103.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="12.3,84.3 16,89.2 19.8,93.6 23.5,97.5 27.3,100.9 31,103.8 34.8,106.2 38.5,108.1 42.3,109.4 46,110.3 49.8,110.7 53.5,110.5 57.3,109.9 61,108.8 64.8,107.1 68.5,105 72.3,102.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="0.9"/><polyline points="109,70.8 106.4,76.3 103.8,81.3 101.1,85.8 98.5,89.8 95.9,93.4 93.3,96.4 90.6,98.9 88,100.9 85.4,102.4 82.8,103.4 80.1,103.9 77.5,103.8 74.9,103.3 72.3,102.3 69.6,100.8 67,98.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><polyline points="7,80.8 10.8,85.7 14.5,90.1 18.3,94 22,97.3 25.8,100.2 29.5,102.6 33.3,104.5 37,105.9 40.8,106.8 44.5,107.1 48.3,107 52,106.3 55.8,105.2 59.5,103.6 63.3,101.4 67,98.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><circle cx="58" cy="108" r="4" fill="var(--text-main, #0f172a)"/><text x="58" y="165" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700" font-size="16">K > 0</text><polyline points="176,61.6 173.4,63.3 170.8,65.1 168.1,66.8 165.5,68.6 162.9,70.3 160.3,72.1 157.6,73.8 155,75.6 152.4,77.3 149.8,79.1 147.1,80.8 144.5,82.6 141.9,84.3 139.3,86.1 136.6,87.8 134,89.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polyline points="176,61.6 179.8,68.2 183.5,74.1 187.3,79.2 191,83.7 194.8,87.3 198.5,90.3 202.3,92.5 206,94 209.8,94.8 213.5,94.8 217.3,94.1 221,92.7 224.8,90.5 228.5,87.6 232.3,84 236,79.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polyline points="183.5,74.1 180.9,75.8 178.3,77.6 175.6,79.3 173,81.1 170.4,82.8 167.8,84.6 165.1,86.3 162.5,88.1 159.9,89.8 157.3,91.6 154.6,93.3 152,95.1 149.4,96.8 146.8,98.6 144.1,100.3 141.5,102.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="170.8,65.1 174.5,71.7 178.3,77.6 182,82.7 185.8,87.2 189.5,90.8 193.3,93.8 197,96 200.8,97.5 204.5,98.3 208.3,98.3 212,97.6 215.8,96.2 219.5,94 223.3,91.1 227,87.5 230.8,83.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="191,83.7 188.4,85.4 185.8,87.2 183.1,88.9 180.5,90.7 177.9,92.4 175.3,94.2 172.6,95.9 170,97.7 167.4,99.4 164.8,101.2 162.1,102.9 159.5,104.7 156.9,106.4 154.3,108.2 151.6,109.9 149,111.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="165.5,68.6 169.3,75.2 173,81.1 176.8,86.2 180.5,90.7 184.3,94.3 188,97.3 191.8,99.5 195.5,101 199.3,101.8 203,101.8 206.8,101.1 210.5,99.7 214.3,97.5 218,94.6 221.8,91 225.5,86.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="198.5,90.3 195.9,92 193.3,93.8 190.6,95.5 188,97.3 185.4,99 182.8,100.8 180.1,102.5 177.5,104.3 174.9,106 172.3,107.8 169.6,109.5 167,111.3 164.4,113 161.8,114.8 159.1,116.5 156.5,118.3" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="160.3,72.1 164,78.7 167.8,84.6 171.5,89.7 175.3,94.2 179,97.8 182.8,100.8 186.5,103 190.3,104.5 194,105.3 197.8,105.3 201.5,104.6 205.3,103.2 209,101 212.8,98.1 216.5,94.5 220.3,90.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="206,94 203.4,95.8 200.8,97.5 198.1,99.3 195.5,101 192.9,102.8 190.3,104.5 187.6,106.3 185,108 182.4,109.8 179.8,111.5 177.1,113.3 174.5,115 171.9,116.8 169.3,118.5 166.6,120.3 164,122" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polyline points="155,75.6 158.8,82.2 162.5,88.1 166.3,93.2 170,97.7 173.8,101.3 177.5,104.3 181.3,106.5 185,108 188.8,108.8 192.5,108.8 196.3,108.1 200,106.7 203.8,104.5 207.5,101.6 211.3,98 215,93.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polyline points="213.5,94.8 210.9,96.5 208.3,98.3 205.6,100 203,101.8 200.4,103.5 197.8,105.3 195.1,107 192.5,108.8 189.9,110.5 187.3,112.3 184.6,114 182,115.8 179.4,117.5 176.8,119.3 174.1,121 171.5,122.8" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="149.8,79.1 153.5,85.7 157.3,91.6 161,96.7 164.8,101.2 168.5,104.8 172.3,107.8 176,110 179.8,111.5 183.5,112.3 187.3,112.3 191,111.6 194.8,110.2 198.5,108 202.3,105.1 206,101.5 209.8,97.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="221,92.7 218.4,94.4 215.8,96.2 213.1,97.9 210.5,99.7 207.9,101.4 205.3,103.2 202.6,104.9 200,106.7 197.4,108.4 194.8,110.2 192.1,111.9 189.5,113.7 186.9,115.4 184.3,117.2 181.6,118.9 179,120.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="144.5,82.6 148.3,89.2 152,95.1 155.8,100.2 159.5,104.7 163.3,108.3 167,111.3 170.8,113.5 174.5,115 178.3,115.8 182,115.8 185.8,115.1 189.5,113.7 193.3,111.5 197,108.6 200.8,105 204.5,100.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="228.5,87.6 225.9,89.3 223.3,91.1 220.6,92.8 218,94.6 215.4,96.3 212.8,98.1 210.1,99.8 207.5,101.6 204.9,103.3 202.3,105.1 199.6,106.8 197,108.6 194.4,110.3 191.8,112.1 189.1,113.8 186.5,115.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="139.3,86.1 143,92.7 146.8,98.6 150.5,103.7 154.3,108.2 158,111.8 161.8,114.8 165.5,117 169.3,118.5 173,119.3 176.8,119.3 180.5,118.6 184.3,117.2 188,115 191.8,112.1 195.5,108.5 199.3,104.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="0.9"/><polyline points="236,79.6 233.4,81.3 230.8,83.1 228.1,84.8 225.5,86.6 222.9,88.3 220.3,90.1 217.6,91.8 215,93.6 212.4,95.3 209.8,97.1 207.1,98.8 204.5,100.6 201.9,102.3 199.3,104.1 196.6,105.8 194,107.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polyline points="134,89.6 137.8,96.2 141.5,102.1 145.3,107.2 149,111.7 152.8,115.3 156.5,118.3 160.3,120.5 164,122 167.8,122.8 171.5,122.8 175.3,122.1 179,120.7 182.8,118.5 186.5,115.6 190.3,112 194,107.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><circle cx="185" cy="108" r="4" fill="var(--text-main, #0f172a)"/><text x="185" y="165" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="700" font-size="16">K = 0</text><polyline points="303,69 300.4,67 297.8,65.4 295.1,64.4 292.5,63.9 289.9,63.9 287.3,64.4 284.6,65.4 282,66.9 279.4,68.9 276.8,71.4 274.1,74.4 271.5,77.9 268.9,81.9 266.3,86.4 263.6,91.5 261,97" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polyline points="303,69 306.8,73.9 310.5,78.3 314.3,82.2 318,85.6 321.8,88.5 325.5,90.9 329.3,92.7 333,94.1 336.8,95 340.5,95.4 344.3,95.2 348,94.6 351.8,93.4 355.5,91.8 359.3,89.7 363,87" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polyline points="310.5,78.3 307.9,76.3 305.3,74.8 302.6,73.7 300,73.2 297.4,73.2 294.8,73.7 292.1,74.7 289.5,76.2 286.9,78.2 284.3,80.7 281.6,83.7 279,87.2 276.4,91.2 273.8,95.8 271.1,100.8 268.5,106.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="297.8,65.4 301.5,70.4 305.3,74.8 309,78.6 312.8,82 316.5,84.9 320.3,87.3 324,89.2 327.8,90.6 331.5,91.4 335.3,91.8 339,91.7 342.8,91 346.5,89.9 350.3,88.3 354,86.1 357.8,83.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="318,85.6 315.4,83.6 312.8,82 310.1,81 307.5,80.5 304.9,80.5 302.3,81 299.6,82 297,83.5 294.4,85.5 291.8,88 289.1,91 286.5,94.5 283.9,98.5 281.3,103 278.6,108.1 276,113.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="292.5,63.9 296.3,68.8 300,73.2 303.8,77.1 307.5,80.5 311.3,83.4 315,85.8 318.8,87.7 322.5,89 326.3,89.9 330,90.3 333.8,90.1 337.5,89.5 341.3,88.4 345,86.7 348.8,84.6 352.5,81.9" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="325.5,90.9 322.9,88.8 320.3,87.3 317.6,86.3 315,85.8 312.4,85.8 309.8,86.3 307.1,87.2 304.5,88.7 301.9,90.7 299.3,93.3 296.6,96.3 294,99.8 291.4,103.8 288.8,108.3 286.1,113.3 283.5,118.9" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="287.3,64.4 291,69.3 294.8,73.7 298.5,77.6 302.3,81 306,83.9 309.8,86.3 313.5,88.1 317.3,89.5 321,90.4 324.8,90.8 328.5,90.6 332.3,90 336,88.8 339.8,87.2 343.5,85 347.3,82.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="333,94.1 330.4,92.1 327.8,90.6 325.1,89.5 322.5,89 319.9,89 317.3,89.5 314.6,90.5 312,92 309.4,94 306.8,96.5 304.1,99.5 301.5,103 298.9,107 296.3,111.6 293.6,116.6 291,122.1" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polyline points="282,66.9 285.8,71.8 289.5,76.2 293.3,80.1 297,83.5 300.8,86.4 304.5,88.7 308.3,90.6 312,92 315.8,92.9 319.5,93.2 323.3,93.1 327,92.5 330.8,91.3 334.5,89.7 338.3,87.5 342,84.9" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polyline points="340.5,95.4 337.9,93.3 335.3,91.8 332.6,90.8 330,90.3 327.4,90.3 324.8,90.8 322.1,91.7 319.5,93.2 316.9,95.2 314.3,97.8 311.6,100.8 309,104.3 306.4,108.3 303.8,112.8 301.1,117.8 298.5,123.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="276.8,71.4 280.5,76.3 284.3,80.7 288,84.6 291.8,88 295.5,90.9 299.3,93.3 303,95.1 306.8,96.5 310.5,97.4 314.3,97.8 318,97.6 321.8,97 325.5,95.8 329.3,94.2 333,92 336.8,89.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="348,94.6 345.4,92.6 342.8,91 340.1,90 337.5,89.5 334.9,89.5 332.3,90 329.6,91 327,92.5 324.4,94.5 321.8,97 319.1,100 316.5,103.5 313.9,107.5 311.3,112 308.6,117.1 306,122.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="271.5,77.9 275.3,82.8 279,87.2 282.8,91.1 286.5,94.5 290.3,97.4 294,99.8 297.8,101.7 301.5,103 305.3,103.9 309,104.3 312.8,104.1 316.5,103.5 320.3,102.4 324,100.7 327.8,98.6 331.5,95.9" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="355.5,91.8 352.9,89.8 350.3,88.3 347.6,87.2 345,86.7 342.4,86.7 339.8,87.2 337.1,88.2 334.5,89.7 331.9,91.7 329.3,94.2 326.6,97.2 324,100.7 321.4,104.7 318.8,109.3 316.1,114.3 313.5,119.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="266.3,86.4 270,91.4 273.8,95.8 277.5,99.6 281.3,103 285,105.9 288.8,108.3 292.5,110.2 296.3,111.6 300,112.4 303.8,112.8 307.5,112.7 311.3,112 315,110.9 318.8,109.3 322.5,107.1 326.3,104.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="0.9"/><polyline points="363,87 360.4,85 357.8,83.4 355.1,82.4 352.5,81.9 349.9,81.9 347.3,82.4 344.6,83.4 342,84.9 339.4,86.9 336.8,89.4 334.1,92.4 331.5,95.9 328.9,99.9 326.3,104.4 323.6,109.5 321,115" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polyline points="261,97 264.8,101.9 268.5,106.3 272.3,110.2 276,113.6 279.8,116.5 283.5,118.9 287.3,120.7 291,122.1 294.8,123 298.5,123.4 302.3,123.2 306,122.6 309.8,121.4 313.5,119.8 317.3,117.7 321,115" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><circle cx="312" cy="92" r="4" fill="var(--text-main, #0f172a)"/><text x="312" y="165" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700" font-size="16">K < 0</text></g></svg>

| Point | Condition | La surface ressemble à |
|:---|:---:|:---|
| elliptique | $K > 0$ | un bol |
| hyperbolique | $K < 0$ | une selle de cheval |
| parabolique | $K = 0$ et $W_p \neq 0$ | une gouttière |
| planaire | $W_p = 0$ | un plan, au second ordre |

Un point où $k_1 = k_2$ est un **ombilic**. Une surface est **minimale** si $H = 0$ partout.

:::exemple
• Sphère de rayon $R$ : $K = \dfrac{1}{R^2}$ et $|H| = \dfrac{1}{R}$. Tous les points sont des ombilics.
• Cylindre de rayon $R$ : les courbures principales sont $0$ et $\pm\dfrac{1}{R}$. Donc $K = 0$ et $|H| = \dfrac{1}{2R}$.
:::

:::propriete Graphe $z = f(x, y)$
$$K = \frac{f_{xx}f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2}.$$
En un point critique de $f$, le dénominateur vaut $1$ : $K$ est le déterminant de la matrice hessienne de $f$.
:::

:::question On remplace $n$ par $-n$. Que deviennent $k_1$, $k_2$, $H$ et $K$ ?
$k_1$, $k_2$ et $H$ changent de signe. $K = k_1k_2$ ne change pas : deux changements de signe se compensent.
:::`
      },
      {
        title: r`9. Le Theorema Egregium et les géodésiques`,
        content: r`Un habitant de la surface, qui ne voit pas l'espace autour, peut-il savoir que son monde est courbé ? Gauss a répondu oui. Les résultats de cette partie et de la suivante sont admis.

:::theoreme Theorema Egregium (Gauss)
La courbure de Gauss $K$ ne dépend que de la **première** forme fondamentale et de ses dérivées. Elle est donc conservée par isométrie locale.
:::

:::propriete Formule quand $F = 0$
$$K = \frac{-1}{2D}\left[\left(\frac{G_u}{D}\right)_{\!u} + \left(\frac{E_v}{D}\right)_{\!v}\right],$$
avec $D = \sqrt{EG}$. Les indices $u$ et $v$ désignent des dérivées partielles.
:::

:::exemple Retrouver la courbure de la sphère
$E = R^2\cos^2\varphi$, $G = R^2$ et $\sqrt{EG} = R^2\cos\varphi$, avec $u = \theta$ et $v = \varphi$.
• $G_\theta = 0$ : le premier terme est nul.
• $\dfrac{E_\varphi}{\sqrt{EG}} = \dfrac{-2R^2\cos\varphi\sin\varphi}{R^2\cos\varphi} = -2\sin\varphi$, de dérivée $-2\cos\varphi$.

Donc $K = -\dfrac{1}{2R^2\cos\varphi} \times (-2\cos\varphi) = \dfrac{1}{R^2}$.
:::

:::corollaire Il n'existe pas de carte parfaite
La sphère a $K = \frac{1}{R^2}$ et le plan $K = 0$. Aucun morceau de sphère n'est donc isométrique à un morceau de plan : toute carte plane déforme certaines distances.
:::

:::attention
Le théorème concerne $K$, pas $H$. Le plan et le cylindre ont localement la même première forme, mais $H = 0$ pour le plan et $|H| = \frac{1}{2R}$ pour le cylindre.
:::

:::definition Géodésique
Une courbe $\gamma$ tracée sur $S$ est une **géodésique** si $\gamma''(t)$ est normal à $S$ en tout point. Vue de la surface, elle va « tout droit ». Sa vitesse $\|\gamma'\|$ est constante, et elle réalise localement le plus court chemin.
:::

:::exemple
• Dans le plan : les droites.
• Sur la sphère : les **grands cercles**, parcourus à vitesse constante.
• Sur le cylindre : les hélices, les droites verticales et les cercles horizontaux. Ce sont les droites de la feuille déroulée.
:::

:::question Un parallèle de latitude $45^\circ$ est-il une géodésique de la sphère ?
Non. L'accélération d'un point qui le parcourt à vitesse constante est dirigée vers l'axe de rotation. Elle n'est pas dirigée vers le centre de la sphère, donc elle n'est pas normale à la surface. Seul l'équateur convient.
:::`
      },
      {
        title: r`10. Le théorème de Gauss-Bonnet`,
        content: r`Dans le plan, la somme des angles d'un triangle vaut $\pi$. Sur une surface courbe, l'écart mesure la courbure.

:::theoreme Gauss-Bonnet pour un triangle
Soit $T$ un triangle, au sens d'un domaine homéomorphe à un disque, dont les côtés sont des géodésiques et les angles intérieurs $\alpha$, $\beta$, $\gamma$. Alors
$$\iint_T K\,dA = \alpha + \beta + \gamma - \pi.$$
:::

:::corollaire Sur la sphère de rayon $R$
L'aire du triangle est $\mathcal{A}(T) = R^2(\alpha + \beta + \gamma - \pi)$. La somme des angles est donc toujours **strictement supérieure** à $\pi$.
:::

<svg class="geo-svg-figure" viewBox="0 0 365 220" width="365" height="220" style="width:100%; max-width:365px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Sphère avec un triangle ABC formé de trois arcs de grands cercles. Les trois angles du triangle sont droits : il occupe un huitième de la sphère." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><circle cx="120" cy="110" r="88" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.8"/><polyline points="57.8,139.2 62,141 66.4,142.7 71.1,144.3 76,145.7 81.1,147 86.3,148.1 91.7,149 97.2,149.8 102.8,150.4 108.5,150.9 114.2,151.1 120,151.2 125.8,151.1 131.5,150.9 137.2,150.4 142.8,149.8 148.3,149 153.7,148.1 158.9,147 164,145.7 168.9,144.3 173.6,142.7 178,141 182.2,139.2 182.2,139.2 182.1,134 181.7,128.8 181,123.4 180.1,118 178.9,112.6 177.5,107.2 175.8,101.8 173.9,96.4 171.7,91 169.4,85.8 166.8,80.7 164,75.6 161,70.8 157.9,66.1 154.6,61.6 151.1,57.2 147.5,53.2 143.8,49.3 140,45.8 136.1,42.5 132.1,39.4 128.1,36.7 124.1,34.3 120,32.3 120,32.3 115.9,34.3 111.9,36.7 107.9,39.4 103.9,42.5 100,45.8 96.2,49.3 92.5,53.2 88.9,57.2 85.4,61.6 82.1,66.1 79,70.8 76,75.6 73.2,80.7 70.6,85.8 68.3,91 66.1,96.4 64.2,101.8 62.5,107.2 61.1,112.6 59.9,118 59,123.4 58.3,128.8 57.9,134 57.8,139.2" fill="rgba(37,99,235,0.12)" stroke="var(--fig-bleu, #2563eb)" stroke-width="3" stroke-linejoin="round"/><polyline points="68.4,143.4 69,130.9 58.6,126.5" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="181.4,126.5 171,130.9 171.6,143.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="110.2,37.8 120,43.3 129.8,37.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="57.8" cy="139.2" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="182.2" cy="139.2" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="120" cy="32.3" r="3.5" fill="var(--text-main, #0f172a)"/><text x="25.8" y="151.2" fill="var(--text-main, #0f172a)" text-anchor="middle">A</text><text x="214.2" y="151.2" fill="var(--text-main, #0f172a)" text-anchor="middle">B</text><text x="120" y="15.3" fill="var(--text-main, #0f172a)" text-anchor="middle">C</text><text x="225" y="80" fill="var(--fig-bleu, #2563eb)" text-anchor="start">Côtés : arcs de</text><text x="225" y="99" fill="var(--fig-bleu, #2563eb)" text-anchor="start">grands cercles</text><text x="225" y="130" fill="var(--fig-rouge, #dc2626)" text-anchor="start">Trois angles droits</text></g></svg>

:::remarque Tous les angles ne sont pas possibles
Pour un triangle sphérique dont les côtés sont plus courts que des demi-grands cercles, les angles vérifient $\alpha + \beta + \gamma > \pi$, mais aussi $\alpha + \beta - \gamma < \pi$ et les deux inégalités analogues. Ainsi, il n'existe pas de tel triangle d'angles $\frac{5\pi}{6}$, $\frac{5\pi}{6}$ et $\frac{\pi}{2}$.
:::

Passons à une surface entière. On la découpe en triangles.

:::definition Caractéristique d'Euler et genre
Pour une triangulation d'une surface compacte $S$ avec $s$ sommets, $a$ arêtes et $f$ faces, la **caractéristique d'Euler** est $\chi(S) = s - a + f$. Elle ne dépend pas de la triangulation, et elle est conservée par homéomorphisme.

Si $S$ est connexe, orientable et sans bord, son **genre** $g$ est son nombre d'anses, et $\chi(S) = 2 - 2g$.
:::

:::exemple
• Sphère : $g = 0$, $\chi = 2$. Le tétraèdre donne bien $4 - 6 + 4 = 2$.
• Tore (une bouée) : $g = 1$, $\chi = 0$.
:::

:::theoreme Gauss-Bonnet global
Pour une surface compacte, orientable et sans bord :
$$\iint_S K\,dA = 2\pi\chi(S).$$
:::

Le membre de gauche dépend de la forme précise de la surface, celui de droite seulement de son nombre d'anses. Si on déforme la surface, la courbure se déplace, mais son total ne change pas.

:::exemple Contrôle sur la sphère
$\dfrac{1}{R^2} \times 4\pi R^2 = 4\pi = 2\pi \times 2$.
:::

:::question Un tore de $\mathbb{R}^3$ peut-il avoir une courbure de Gauss strictement positive partout ?
Non. L'intégrale de $K$ serait strictement positive, alors que $2\pi\chi = 0$. Sur une bouée, $K > 0$ du côté extérieur, $K < 0$ du côté intérieur, et les deux se compensent.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Montrer qu\'un ensemble est une sous-variété et trouver son espace tangent',
        example: r`Montrer que la sphère $\mathbb{S}^{n-1} = \{y \in \mathbb{R}^n \mid \|y\|^2 = 1\}$ est une sous-variété, et déterminer $T_x\mathbb{S}^{n-1}$.`,
        steps: [
          r`**Écrire une équation.** $\mathbb{S}^{n-1} = f^{-1}(\{0\})$ avec $f(y) = \sum y_i^2 - 1$, de classe $\mathcal{C}^\infty$.`,
          r`**Vérifier la submersion.** $\nabla f(y) = 2y$. Si $\|x\| = 1$, alors $\nabla f(x) = 2x \neq 0$, donc $df(x)$ est surjective.`,
          r`**Conclure pour la sous-variété.** Une équation dans $\mathbb{R}^n$ : la dimension est $n - 1$.`,
          r`**Calculer le noyau.** $df(x)(v) = 2\langle x, v \rangle$.`,
          r`**Conclusion.** $T_x\mathbb{S}^{n-1} = \{v \mid \langle x, v \rangle = 0\} = x^\perp$, et l'espace normal est $\mathbb{R}x$. Contrôle : $x^\perp$ est bien de dimension $n - 1$.`
        ]
      },
      {
        title: 'Méthode : Chercher les extrema d\'une fonction sur une courbe compacte',
        example: r`Déterminer le maximum et le minimum de $F(x, y) = x + 2y$ sur le cercle $\mathcal{C} : x^2 + y^2 = 5$.`,
        steps: [
          r`**Existence.** $\mathcal{C}$ est compact et $F$ est continue : le maximum et le minimum existent.`,
          r`**Qualification.** Avec $g(x, y) = x^2 + y^2 - 5$, $\nabla g = (2x ; 2y)$ n'est jamais nul sur $\mathcal{C}$.`,
          r`**Système de Lagrange.** $\nabla F = \lambda\nabla g$ donne $1 = 2\lambda x$ et $2 = 2\lambda y$. Donc $\lambda \neq 0$, $x = \dfrac{1}{2\lambda}$ et $y = \dfrac{1}{\lambda}$.`,
          r`**Utiliser la contrainte.** $\dfrac{1}{4\lambda^2} + \dfrac{1}{\lambda^2} = 5$, donc $\lambda = \pm\dfrac{1}{2}$. Les candidats sont $(1 ; 2)$ et $(-1 ; -2)$.`,
          r`**Comparer.** $F(1, 2) = 5$ et $F(-1, -2) = -5$ : ce sont le maximum et le minimum.`,
          r`**Contrôle.** Par Cauchy-Schwarz, $|x + 2y| \le \sqrt{5}\sqrt{x^2 + y^2} = 5$.`
        ]
      },
      {
        title: 'Méthode : Trouver une primitive d\'une forme fermée',
        example: r`Montrer que $\omega = (2xy + 1)\,dx + (x^2 + 3y^2)\,dy$ est exacte sur $\mathbb{R}^2$. Calculer son intégrale sur un chemin de $(0 ; 0)$ à $(1 ; 1)$.`,
        steps: [
          r`**Tester si elle est fermée.** $\dfrac{\partial}{\partial x}(x^2 + 3y^2) = 2x$ et $\dfrac{\partial}{\partial y}(2xy + 1) = 2x$ : $d\omega = 0$.`,
          r`**Appliquer le lemme de Poincaré.** $\mathbb{R}^2$ est étoilé, donc $\omega = df$.`,
          r`**Intégrer en $x$.** $\dfrac{\partial f}{\partial x} = 2xy + 1$ donne $f(x, y) = x^2y + x + c(y)$.`,
          r`**Trouver $c$.** $\dfrac{\partial f}{\partial y} = x^2 + c'(y) = x^2 + 3y^2$, donc $c(y) = y^3$ convient. Ainsi $f(x, y) = x^2y + x + y^3$.`,
          r`**Conclusion.** L'intégrale vaut $f(1, 1) - f(0, 0) = 3$, quel que soit le chemin.`
        ]
      },
      {
        title: 'Méthode : Calculer les courbures d\'un graphe en un point',
        example: r`Pour la surface $z = x^2 + y^2$, calculer $K$ et $H$ au point de paramètres $(1 ; 0)$, avec la normale orientée vers les $z$ croissants.`,
        steps: [
          r`**Dérivées.** En $(1 ; 0)$ : $f_x = 2$, $f_y = 0$, $f_{xx} = f_{yy} = 2$ et $f_{xy} = 0$.`,
          r`**Première forme.** $E = 1 + f_x^2 = 5$, $F = f_xf_y = 0$ et $G = 1 + f_y^2 = 1$.`,
          r`**Deuxième forme.** $X_x \wedge X_y = (-f_x ; -f_y ; 1)$ est de norme $\sqrt{5}$. Donc $L = N = \dfrac{2}{\sqrt{5}}$ et $M = 0$.`,
          r`**Courbure de Gauss.** $K = \dfrac{LN - M^2}{EG - F^2} = \dfrac{4/5}{5} = \dfrac{4}{25}$.`,
          r`**Courbure moyenne.** $H = \dfrac{EN + GL}{2EG} = \dfrac{12/\sqrt{5}}{10} = \dfrac{6\sqrt{5}}{25}$.`,
          r`**Contrôle.** Les courbures principales sont $\dfrac{L}{E} = \dfrac{2\sqrt{5}}{25}$ et $\dfrac{N}{G} = \dfrac{2\sqrt{5}}{5}$. Leur produit est $\dfrac{4}{25}$. Le point est elliptique, et ce n'est pas un ombilic.`
        ]
      },
      {
        title: 'Méthode : Utiliser Gauss-Bonnet sur la sphère',
        example: r`Sur la sphère de rayon $R$, calculer l'aire du triangle géodésique qui a trois angles droits.`,
        steps: [
          r`**Courbure.** $K = \dfrac{1}{R^2}$ est constante, donc $\displaystyle\iint_T K\,dA = \frac{\mathcal{A}(T)}{R^2}$.`,
          r`**Excès des angles.** $\dfrac{\pi}{2} + \dfrac{\pi}{2} + \dfrac{\pi}{2} - \pi = \dfrac{\pi}{2}$.`,
          r`**Conclusion.** $\mathcal{A}(T) = \dfrac{\pi R^2}{2}$.`,
          r`**Contrôle.** C'est bien un huitième de l'aire totale $4\pi R^2$.`
        ]
      }
    ],
    traps: [
      r`La formule $T_xM = \text{Ker}\,df(x)$ demande que $df(x)$ soit surjective. Au sommet du cône $x^2 + y^2 = z^2$, elle est fausse.`,
      r`Une immersion injective ne donne pas toujours une sous-variété : la courbe en huit est un contre-exemple.`,
      r`Un candidat de Lagrange n'est pas toujours un extremum. Il faut conclure par compacité, par comparaison ou par une étude directe.`,
      r`Sans qualification des contraintes, un extremum peut échapper au système de Lagrange : il faut étudier à part les points où les gradients des contraintes sont liés.`,
      r`Fermée n'entraîne pas exacte sur un ouvert quelconque. Le lemme de Poincaré demande un ouvert étoilé.`,
      r`Pour un graphe, $K = f_{xx}f_{yy} - f_{xy}^2$ n'est vrai qu'aux points critiques. Ailleurs, on divise par $(1 + f_x^2 + f_y^2)^2$.`,
      r`Le Theorema Egregium concerne $K$, pas $H$ : la courbure moyenne n'est pas conservée par isométrie locale.`,
      r`Dans Gauss-Bonnet pour un triangle, les côtés doivent être des géodésiques. Sur la sphère, un arc de parallèle autre que l'équateur n'en est pas une.`
    ],
    recap: [
      r`Fonctions implicites : si $\partial_yF(a, b)$ est inversible, $F(x, y) = 0$ équivaut localement à $y = g(x)$.`,
      r`$k$ équations dont la différentielle est surjective définissent une sous-variété de dimension $n - k$.`,
      r`$T_xM = \text{Ker}\,df(x)$, et l'espace normal est engendré par les gradients des équations.`,
      r`Extrema liés : $\nabla F(x_0) = \sum \lambda_i\nabla g_i(x_0)$, si les $\nabla g_i(x_0)$ sont indépendants.`,
      r`Exacte entraîne fermée ; la réciproque est vraie sur un ouvert étoilé.`,
      r`Stokes : $\displaystyle\int_{\partial M}\omega = \int_M d\omega$.`,
      r`$E = \|X_u\|^2$, $F = \langle X_u, X_v \rangle$, $G = \|X_v\|^2$, et l'aire est $\displaystyle\iint \sqrt{EG - F^2}\,du\,dv$.`,
      r`$K = k_1k_2 = \dfrac{LN - M^2}{EG - F^2}$. $K$ est conservée par isométrie locale.`,
      r`Gauss-Bonnet : $\displaystyle\iint_T K\,dA = \alpha + \beta + \gamma - \pi$ pour un triangle géodésique, et $\displaystyle\iint_S K\,dA = 2\pi\chi(S)$ pour une surface compacte.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème des fonctions implicites.`, a: r`Si $F(a, b) = 0$, avec $F$ de classe $\mathcal{C}^p$ et $\partial_yF(a, b)$ inversible, alors près de $(a, b)$ : $F(x, y) = 0 \iff y = g(x)$, avec $g$ de classe $\mathcal{C}^p$.` },
      { q: r`Quel est l'espace tangent de $M = f^{-1}(\{0\})$ quand $f$ est une submersion ?`, a: r`$T_xM = \text{Ker}\,df(x)$, de dimension $n - k$. L'espace normal est engendré par les gradients $\nabla f_i(x)$.` },
      { q: r`Quelles sont les étapes de la preuve de $T_xM = \text{Ker}\,df(x)$ ?`, a: r`On dérive $f \circ \gamma = 0$ pour une inclusion. On fabrique $d$ directions tangentes avec les fonctions implicites. On conclut par égalité des dimensions.` },
      { q: r`Énoncer le théorème des extrema liés.`, a: r`Si $x_0$ est un extremum local de $F$ sur $\{g = 0\}$ et si les $\nabla g_i(x_0)$ sont indépendants, alors $\nabla F(x_0) = \sum \lambda_i\nabla g_i(x_0)$.` },
      { q: r`Énoncer le lemme de Poincaré.`, a: r`Sur un ouvert étoilé, toute forme différentielle fermée de classe $\mathcal{C}^1$ est exacte.` },
      { q: r`Énoncer la formule de Stokes.`, a: r`Pour $M$ compacte, orientée, à bord, de dimension $k$, et $\omega$ une $(k-1)$-forme $\mathcal{C}^1$ : $\int_{\partial M}\omega = \int_M d\omega$.` },
      { q: r`Quels sont les coefficients de la première forme fondamentale ?`, a: r`$E = \|X_u\|^2$, $F = \langle X_u, X_v \rangle$, $G = \|X_v\|^2$. L'aire est $\iint \sqrt{EG - F^2}\,du\,dv$.` },
      { q: r`Comment calculer la courbure de Gauss avec les deux formes fondamentales ?`, a: r`$K = \dfrac{LN - M^2}{EG - F^2}$, avec $L = \langle X_{uu}, n \rangle$, $M = \langle X_{uv}, n \rangle$ et $N = \langle X_{vv}, n \rangle$.` },
      { q: r`Que dit le Theorema Egregium ?`, a: r`La courbure de Gauss ne dépend que de la première forme fondamentale : elle est conservée par isométrie locale.` },
      { q: r`Qu'est-ce qu'une géodésique ?`, a: r`Une courbe tracée sur la surface dont l'accélération est normale à la surface. Sur la sphère, ce sont les grands cercles.` },
      { q: r`Énoncer le théorème de Gauss-Bonnet global.`, a: r`Pour une surface compacte, orientable et sans bord, $\iint_S K\,dA = 2\pi\chi(S)$. Si elle est connexe de genre $g$, $\chi(S) = 2 - 2g$.` }
    ]
  };
})();
