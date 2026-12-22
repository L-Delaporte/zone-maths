/**
 * Cours L2-DUA : formes linéaires, base duale, orthogonal, transposée. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-DUA'] = {
    title: r`L2-DUA : Dualité en dimension finie, base duale et orthogonalité`,
    domain: 'Algèbre Linéaire',
    intro: r`Il y a deux façons de décrire un plan de l'espace : par **deux vecteurs** qui l'engendrent, ou par **une équation** comme $x + 2y - z = 0$. La première utilise des vecteurs, la seconde une forme linéaire.

La dualité consiste à étudier les formes linéaires avec autant de soin que les vecteurs. **La question du chapitre :** comment passer d'une description à l'autre, et combien d'équations faut-il ?`,
    prerequis: [
      { id: 'L1-EV1', pour: 'bases, dimension, coordonnées' },
      { id: 'L1-APP', pour: 'noyau, image et théorème du rang' },
      { id: 'L1-MAT', pour: 'inverse et transposée d\'une matrice' }
    ],
    objectives: [
      r`Reconnaître une forme linéaire et un hyperplan.`,
      r`Construire la base duale d'une base et s'en servir pour calculer des coordonnées.`,
      r`Retrouver une base à partir de sa base duale.`,
      r`Démontrer que $\dim F + \dim F^{\circ} = \dim E$.`,
      r`Trouver un système d'équations d'un sous-espace avec le bon nombre d'équations.`,
      r`Définir la transposée d'une application linéaire et relier son noyau, son image et son rang à ceux de $u$.`
    ],
    keyPoints: [
      {
        title: r`1. Formes linéaires et hyperplans`,
        content: r`Dans ce chapitre, $E$ est un espace vectoriel sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. À partir de la partie 2, il est de dimension finie $n \ge 1$.

:::definition
Une **forme linéaire** sur $E$ est une application linéaire $\varphi : E \to \mathbb{K}$. À chaque vecteur, elle associe un **nombre**.

L'ensemble des formes linéaires sur $E$ est l'**espace dual**, noté $E^{\ast} = \mathcal{L}(E, \mathbb{K})$.
:::

:::exemple
• Sur $\mathbb{K}^n$ : $(x_1, \dots, x_n) \mapsto a_1x_1 + \dots + a_nx_n$. Toutes les formes linéaires sur $\mathbb{K}^n$ s'écrivent ainsi.
• Sur $\mathcal{M}_n(\mathbb{K})$ : la trace $A \mapsto \text{tr}(A)$.
• Sur $\mathbb{K}[X]$ : l'évaluation $P \mapsto P(a)$ en un nombre $a$ fixé.
• Sur les fonctions continues sur $[a ; b]$ : l'intégrale $f \mapsto \int_a^b f$.
:::

:::contre-exemple
$(x, y) \mapsto x + y + 1$ et $(x, y) \mapsto xy$ ne sont pas des formes linéaires. La première ne vaut pas $0$ en $(0, 0)$. La seconde multiplie le résultat par $4$ quand on double le vecteur.
:::

Pour voir une forme linéaire du plan, on trace ses **lignes de niveau**. Voici celles de $\varphi(x, y) = x + 2y$. Elles sont parallèles au noyau, et $\varphi(2, 1) = 4$.

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Dans le plan, les droites d'équation x + 2y = -2, 0, 2 et 4 sont parallèles et régulièrement espacées. Celle qui passe par l'origine, x + 2y = 0, est le noyau de la forme linéaire phi. Le vecteur (2, 1) a son extrémité sur la droite où phi vaut 4." xmlns="http://www.w3.org/2000/svg"><defs><marker id="dua-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker><marker id="dua-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker></defs><line x1="21.8" y1="142" x2="327.8" y2="142" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#dua-g)"/><line x1="185" y1="244" x2="185" y2="12.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#dua-g)"/><line x1="55.8" y1="111.4" x2="334.6" y2="250.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="55.8" y1="43.4" x2="334.6" y2="182.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="55.8" y1="9.4" x2="334.6" y2="148.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="55.8" y1="77.4" x2="334.6" y2="216.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><text x="342.6" y="155.8" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">φ = 4</text><text x="342.6" y="189.8" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">φ = 2</text><text x="342.6" y="223.8" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">φ = 0</text><text x="342.6" y="257.8" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">φ = −2</text><line x1="185" y1="142" x2="253" y2="108" stroke="var(--text-main, #0f172a)" stroke-width="2.2" marker-end="url(#dua-m)"/><text x="256" y="99" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">(2, 1)</text><text x="50" y="82.4" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">Ker φ</text></svg>

:::definition Hyperplan
Un **hyperplan** de $E$ est le noyau d'une forme linéaire **non nulle**.

En dimension finie $n$, ce sont exactement les sous-espaces de dimension $n - 1$ : les droites dans un plan, les plans dans l'espace.
:::

:::demonstration de l'équivalence en dimension $n$
1. Si $\varphi \neq 0$, son image est $\mathbb{K}$ tout entier, de dimension $1$. Le théorème du rang donne $\dim \text{Ker}\,\varphi = n - 1$.
2. Réciproquement, soit $H$ de dimension $n - 1$ et $(e_1, \dots, e_{n-1})$ une base de $H$, complétée par $e_n$ en une base de $E$. La forme qui à $x$ associe sa dernière coordonnée est non nulle et son noyau est $H$.
:::

:::propriete Deux équations d'un même hyperplan
Deux formes linéaires non nulles ont le même noyau si et seulement si elles sont **proportionnelles**.
:::

:::demonstration
Si $\psi = \lambda\varphi$ avec $\lambda \neq 0$, les noyaux sont égaux.

Réciproquement, soit $H = \text{Ker}\,\varphi = \text{Ker}\,\psi$. On choisit $a$ tel que $\varphi(a) = 1$. Pour tout $x$, le vecteur $x - \varphi(x)\,a$ est dans $H$. On applique $\psi$ : $\psi(x) = \varphi(x)\,\psi(a)$. Donc $\psi = \psi(a)\,\varphi$.
:::

:::question Les plans d'équations $x + 2y - z = 0$ et $-2x - 4y + 2z = 0$ sont-ils égaux ?
Oui : la seconde équation est la première multipliée par $-2$.
:::`
      },
      {
        title: r`2. La base duale`,
        content: r`:::idee
Lire la $i$-ième coordonnée d'un vecteur, c'est appliquer une forme linéaire. Ces « lectures de coordonnées » forment une base du dual.
:::

:::theoreme
Soit $(e_1, \dots, e_n)$ une base de $E$. Pour chaque $i$, il existe une unique forme linéaire $e_i^{\ast}$ telle que
$$e_i^{\ast}(e_i) = 1 \quad \text{et} \quad e_i^{\ast}(e_j) = 0 \ \text{si } j \neq i.$$
La famille $(e_1^{\ast}, \dots, e_n^{\ast})$ est une base de $E^{\ast}$, appelée **base duale**. Donc $\dim E^{\ast} = \dim E$.
:::

:::demonstration
1. **Existence et unicité.** Une application linéaire est déterminée par les images des vecteurs d'une base, qu'on peut choisir librement.
2. **Famille libre.** Si $\sum_i a_ie_i^{\ast} = 0$, on applique cette forme à $e_j$ : il reste $a_j = 0$.
3. **Famille génératrice.** Soit $\varphi \in E^{\ast}$. Les formes $\varphi$ et $\sum_i \varphi(e_i)\,e_i^{\ast}$ prennent la même valeur sur chaque $e_j$. Elles sont donc égales.
:::

:::propriete Les deux formules à retenir
• Pour tout vecteur $x$ : $\quad x = \displaystyle\sum_{i=1}^n e_i^{\ast}(x)\,e_i$.
• Pour toute forme $\varphi$ : $\quad \varphi = \displaystyle\sum_{i=1}^n \varphi(e_i)\,e_i^{\ast}$.
:::

On note souvent $\delta_{ij}$ le nombre qui vaut $1$ si $i = j$ et $0$ sinon (symbole de Kronecker). La définition s'écrit alors $e_i^{\ast}(e_j) = \delta_{ij}$.

:::exemple
Dans $\mathbb{R}^2$, soit $e_1 = (1, 1)$ et $e_2 = (1, -1)$. Alors
$$\begin{aligned} e_1^{\ast}(x, y) & = \frac{x + y}{2}, \\[4pt] e_2^{\ast}(x, y) & = \frac{x - y}{2}. \end{aligned}$$
On vérifie : $e_1^{\ast}(e_1) = 1$, $e_1^{\ast}(e_2) = 0$, $e_2^{\ast}(e_1) = 0$, $e_2^{\ast}(e_2) = 1$.

Les coordonnées de $(5, 1)$ dans cette base sont donc $3$ et $2$ : $(5, 1) = 3e_1 + 2e_2$.
:::

:::attention $e_1^{\ast}$ dépend de toute la base
On garde $e_1 = (1, 0)$ et on change $e_2$.
• Avec $e_2 = (0, 1)$ : $e_1^{\ast}(x, y) = x$.
• Avec $e_2 = (1, 1)$ : $e_1^{\ast}(x, y) = x - y$.

On ne peut donc pas parler de « la forme duale d'un vecteur » tout seul.
:::

:::remarque En dimension infinie
La famille des $e_i^{\ast}$ est encore libre, mais elle n'engendre plus $E^{\ast}$. L'égalité $\dim E^{\ast} = \dim E$ est alors **toujours fausse** : le dual est strictement plus grand (résultat admis).

Par exemple, une forme linéaire sur $\mathbb{K}[X]$ est donnée par la suite quelconque des images de $1, X, X^2, \dots$ L'espace de toutes les suites n'a pas de base dénombrable, alors que $\mathbb{K}[X]$ en a une.
:::`
      },
      {
        title: r`3. Retrouver la base à partir des formes`,
        content: r`:::theoreme Base antéduale
Toute base $(\varphi_1, \dots, \varphi_n)$ de $E^{\ast}$ est la base duale d'une unique base $(f_1, \dots, f_n)$ de $E$, appelée base **antéduale**.
:::

:::demonstration
1. On considère $\Phi : E \to \mathbb{K}^n$, $x \mapsto (\varphi_1(x), \dots, \varphi_n(x))$. Elle est linéaire.
2. Si $\Phi(x) = 0$, toutes les formes $\varphi_i$ s'annulent en $x$, donc toutes les formes linéaires s'annulent en $x$. Les coordonnées de $x$ sont alors nulles : $x = 0_E$.
3. $\Phi$ est injective entre deux espaces de même dimension : c'est un isomorphisme.
4. Les vecteurs $f_j$ cherchés sont ceux que $\Phi$ envoie sur la base canonique de $\mathbb{K}^n$. Ils existent, sont uniques et forment une base.
:::

:::exemple Les polynômes de Lagrange
Soit $a_0, \dots, a_n$ des nombres distincts et $\varphi_i : P \mapsto P(a_i)$ sur $\mathbb{K}_n[X]$. On pose
$$L_j = \prod_{i \neq j} \frac{X - a_i}{a_j - a_i}.$$
Alors $L_j(a_i) = \delta_{ij}$. Donc $(L_0, \dots, L_n)$ et $(\varphi_0, \dots, \varphi_n)$ sont des bases duales l'une de l'autre.

La formule $x = \sum e_i^{\ast}(x)\,e_i$ devient la formule d'interpolation : $P = \displaystyle\sum_{i=0}^n P(a_i)\,L_i$.
:::

:::question Pourquoi l'égalité $L_j(a_i) = \delta_{ij}$ suffit-elle à prouver que les deux familles sont libres ?
Si $\sum_j c_jL_j = 0$, on évalue en $a_i$ : $c_i = 0$. De même, si $\sum_i c_i\varphi_i = 0$, on applique à $L_j$ : $c_j = 0$. Comme il y a $n + 1$ éléments en dimension $n + 1$, ce sont des bases.
:::`
      },
      {
        title: r`4. L'orthogonal : toutes les équations d'un sous-espace`,
        content: r`:::definition
• L'**orthogonal** d'un sous-espace $F$ de $E$ est l'ensemble des formes linéaires nulles sur $F$ :
$$F^{\circ} = \{\varphi \in E^{\ast} \mid \forall x \in F,\ \varphi(x) = 0\}.$$
• L'orthogonal d'un sous-espace $G$ de $E^{\ast}$ est l'ensemble des vecteurs qui annulent toutes les formes de $G$ :
$$G^{\circ} = \{x \in E \mid \forall \varphi \in G,\ \varphi(x) = 0\}.$$
:::

Autrement dit, $F^{\circ}$ est l'ensemble de **toutes les équations** vérifiées par $F$, et $G^{\circ}$ est l'ensemble des **solutions** d'un système d'équations.

:::theoreme Dimension de l'orthogonal
Si $\dim E = n$ : $\quad \dim F + \dim F^{\circ} = n \quad$ et $\quad \dim G + \dim G^{\circ} = n$.

De plus, $(F^{\circ})^{\circ} = F$ et $(G^{\circ})^{\circ} = G$.
:::

:::demonstration
1. Soit $(e_1, \dots, e_p)$ une base de $F$, complétée en une base $(e_1, \dots, e_n)$ de $E$.
2. Soit $\varphi = \sum_i \varphi(e_i)\,e_i^{\ast}$. Elle est nulle sur $F$ si et seulement si $\varphi(e_1) = \dots = \varphi(e_p) = 0$.
3. Donc $F^{\circ} = \text{Vect}(e_{p+1}^{\ast}, \dots, e_n^{\ast})$. Cette famille est libre : $\dim F^{\circ} = n - p$.
4. Pour $G$, on fait de même en complétant une base $(\varphi_1, \dots, \varphi_q)$ de $G$ en une base de $E^{\ast}$, de base antéduale $(f_1, \dots, f_n)$. On trouve $G^{\circ} = \text{Vect}(f_{q+1}, \dots, f_n)$.
5. Tout vecteur de $F$ annule toutes les formes de $F^{\circ}$ : $F \subset (F^{\circ})^{\circ}$. Les dimensions sont $p$ et $n - (n - p) = p$. Donc les deux espaces sont égaux. Même raisonnement pour $G$.
:::

:::exemple
Dans $\mathbb{R}^3$, soit $F = \text{Vect}\big((1, 1, 1)\big)$. La forme $ax + by + cz$ est dans $F^{\circ}$ si et seulement si $a + b + c = 0$. Donc $F^{\circ}$ est de dimension $2$, engendré par $x - y$ et $y - z$.
:::

:::attention
$F^{\circ}$ est un sous-espace de $E^{\ast}$ : ses éléments sont des **formes**. L'orthogonal $F^{\perp}$ d'un espace euclidien est un sous-espace de $E$ : ses éléments sont des **vecteurs**. La partie 5 explique le lien entre les deux.
:::`
      },
      {
        title: r`5. Combien d'équations pour décrire un sous-espace ?`,
        content: r`:::theoreme
Soit $E$ de dimension $n$ et $F$ un sous-espace de dimension $p$.
• $F$ est décrit par $n - p$ équations linéaires indépendantes : celles d'une base de $F^{\circ}$. On ne peut pas en prendre moins.
• Réciproquement, l'espace des solutions de $\varphi_1(x) = \dots = \varphi_q(x) = 0$ est de dimension $n - \text{rg}(\varphi_1, \dots, \varphi_q)$.
:::

:::demonstration
Soit $G = \text{Vect}(\varphi_1, \dots, \varphi_q)$. L'espace des solutions est $G^{\circ}$, de dimension $n - \dim G$. C'est le second point.

Si $F = G^{\circ}$, alors $\dim G = n - p$, donc $q \ge n - p$. Une base de $F^{\circ}$ convient, car $(F^{\circ})^{\circ} = F$.
:::

:::exemple Vérifier d'un coup d'œil
Dans $\mathbb{R}^4$, le système $x + y = 0$, $\ y + z = 0$, $\ x - z = 0$ a trois équations. Mais la troisième est la différence des deux premières : le rang est $2$. Les solutions forment un espace de dimension $4 - 2 = 2$, et non $1$.
:::

:::propriete Lien avec un espace euclidien
Si $E$ est euclidien (chapitre L2-PRE), l'application qui à $a$ associe la forme $x \mapsto \langle a, x \rangle$ est un isomorphisme de $E$ sur $E^{\ast}$. Elle envoie $F^{\perp}$ sur $F^{\circ}$.
:::

:::demonstration
Elle est linéaire. Si $\langle a, x \rangle = 0$ pour tout $x$, alors en particulier $\langle a, a \rangle = 0$, donc $a = 0_E$ : elle est injective. Les dimensions sont égales, donc elle est bijective. Enfin, $a \in F^{\perp}$ signifie exactement que la forme $\langle a, \cdot \rangle$ est nulle sur $F$.
:::

:::question Dans $\mathbb{R}^5$, combien faut-il d'équations indépendantes pour décrire un sous-espace de dimension $2$ ?
Il en faut $5 - 2 = 3$.
:::`
      },
      {
        title: r`6. Le dual du dual`,
        content: r`:::theoreme Bidual
L'application $J : E \to E^{\ast\ast}$ qui à $x$ associe $\widehat{x} : \varphi \mapsto \varphi(x)$ est linéaire et injective. En dimension finie, c'est un **isomorphisme**.
:::

:::demonstration en dimension finie
1. $J$ est linéaire, car $\varphi(x + \lambda y) = \varphi(x) + \lambda\varphi(y)$.
2. Si $\widehat{x} = 0$, toutes les formes linéaires s'annulent en $x$. En particulier, toutes les coordonnées de $x$ sont nulles : $x = 0_E$.
3. $\dim E^{\ast\ast} = \dim E^{\ast} = \dim E$. Donc $J$, injective, est bijective.
:::

:::remarque Pourquoi dit-on « canonique » ?
$J$ ne demande **aucun choix** de base. On peut donc considérer qu'un vecteur « est » une forme linéaire sur $E^{\ast}$.

Au contraire, $e_i \mapsto e_i^{\ast}$ donne bien un isomorphisme de $E$ sur $E^{\ast}$, mais il change quand on change de base.
:::

:::exemple
Sur $E = \mathbb{R}^2$, le vecteur $x = (3, 1)$ devient l'application $\widehat{x}$ qui à la forme $ax + by$ associe le nombre $3a + b$. C'est toujours la même évaluation, vue de l'autre côté.
:::`
      },
      {
        title: r`7. La transposée d'une application linéaire`,
        content: r`On connaît la transposée d'une matrice. Voici ce qu'elle représente.

:::definition
Soit $u \in \mathcal{L}(E, F)$. Sa **transposée** est l'application
$$\,{}^tu : F^{\ast} \to E^{\ast}, \qquad \psi \mapsto \psi \circ u.$$
Elle va **dans l'autre sens** : de $F^{\ast}$ vers $E^{\ast}$.
:::

:::propriete Matrice et composition
• Si $M$ est la matrice de $u$ dans des bases $\mathcal{B}$ et $\mathcal{C}$, alors $\,{}^tM$ est la matrice de $\,{}^tu$ dans les bases duales $\mathcal{C}^{\ast}$ et $\mathcal{B}^{\ast}$.
• $\,{}^t(v \circ u) = {}^tu \circ {}^tv$ : l'ordre est inversé.
:::

:::demonstration
1. On note $\mathcal{B} = (e_j)$, $\mathcal{C} = (f_i)$ et $M = (m_{ij})$. Donc $f_i^{\ast}(u(e_j)) = m_{ij}$.
2. La forme $\,{}^tu(f_i^{\ast}) = f_i^{\ast} \circ u$ se décompose en $\sum_j f_i^{\ast}(u(e_j))\,e_j^{\ast} = \sum_j m_{ij}\,e_j^{\ast}$.
3. Les coefficients de la **ligne** $i$ de $M$ forment donc la **colonne** $i$ de la matrice de $\,{}^tu$.
4. Pour la composée : $\psi \circ (v \circ u) = (\psi \circ v) \circ u$.
:::

:::theoreme Noyau, image et rang
En dimension finie :
• $\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ}$ ;
• $\text{Im}(\,{}^tu) = (\text{Ker}\,u)^{\circ}$ ;
• $\text{rg}(\,{}^tu) = \text{rg}(u)$.
:::

:::demonstration
1. $\psi \circ u = 0$ signifie que $\psi$ est nulle sur $\text{Im}\,u$. C'est la première égalité.
2. Donc $\dim \text{Ker}(\,{}^tu) = \dim F - \text{rg}(u)$. Le théorème du rang appliqué à $\,{}^tu$, défini sur $F^{\ast}$, donne $\text{rg}(\,{}^tu) = \text{rg}(u)$.
3. Une forme $\psi \circ u$ est nulle sur $\text{Ker}\,u$ : $\text{Im}(\,{}^tu) \subset (\text{Ker}\,u)^{\circ}$. Les dimensions sont $\text{rg}(u)$ et $\dim E - \dim \text{Ker}\,u = \text{rg}(u)$. Les deux espaces sont égaux.
:::

:::corollaire
Pour toute matrice, $\text{rg}(\,{}^tM) = \text{rg}(M)$ : le rang des lignes est égal au rang des colonnes.
:::

:::exemple
$M = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \end{pmatrix}$ a deux lignes proportionnelles : le rang des lignes est $1$. Les trois colonnes sont proportionnelles à $(1, 2)$ : le rang des colonnes est aussi $1$.
:::

:::question $u : E \to F$ est surjective. Que peut-on dire de $\,{}^tu$ ?
$\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ} = F^{\circ} = \{0\}$ : la transposée est **injective**. De même, si $u$ est injective, $\,{}^tu$ est surjective.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer une base duale',
        example: r`Trouver la base duale de $e_1 = (1, 0, 1)$, $e_2 = (1, 1, 0)$, $e_3 = (0, 1, 1)$ dans $\mathbb{R}^3$.`,
        steps: [
          r`**Matrice de passage.** On écrit les vecteurs en colonnes : $P = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$.`,
          r`**Inverser.** $P^{-1} = \dfrac{1}{2}\begin{pmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{pmatrix}$.`,
          r`**Lire les lignes.** L'égalité $P^{-1}P = I_3$ dit que la ligne $i$ de $P^{-1}$ appliquée à $e_j$ donne $\delta_{ij}$. Donc $e_1^{\ast} = \dfrac{x - y + z}{2}$, $e_2^{\ast} = \dfrac{x + y - z}{2}$ et $e_3^{\ast} = \dfrac{-x + y + z}{2}$.`,
          r`**Contrôle.** $e_1^{\ast}(1, 0, 1) = 1$, $e_1^{\ast}(1, 1, 0) = 0$ et $e_1^{\ast}(0, 1, 1) = 0$.`
        ]
      },
      {
        title: 'Méthode : Retrouver la base antéduale',
        example: r`Dans $\mathbb{R}^3$, on donne $\varphi_1 = x + y$, $\varphi_2 = y + z$ et $\varphi_3 = z$. Trouver la base $(f_1, f_2, f_3)$ dont elles forment la base duale.`,
        steps: [
          r`**Matrice des formes.** On écrit les formes en **lignes** : $M = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$. Son déterminant est $1$, donc c'est une base de $(\mathbb{R}^3)^{\ast}$.`,
          r`**Inverser.** $M^{-1} = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$.`,
          r`**Lire les colonnes.** $f_1 = (1, 0, 0)$, $f_2 = (-1, 1, 0)$ et $f_3 = (1, -1, 1)$.`,
          r`**Contrôle.** $\varphi_1(f_3) = 1 - 1 = 0$, $\varphi_2(f_3) = -1 + 1 = 0$ et $\varphi_3(f_3) = 1$.`
        ]
      },
      {
        title: 'Méthode : Trouver des équations d\'un sous-espace',
        example: r`Donner des équations de $F = \text{Vect}(v_1, v_2)$ dans $\mathbb{R}^4$, avec $v_1 = (1, 1, 0, 0)$ et $v_2 = (0, 1, 1, 1)$.`,
        steps: [
          r`**Compter les équations.** $v_1$ et $v_2$ ne sont pas colinéaires, donc $\dim F = 2$. Il faut $4 - 2 = 2$ équations.`,
          r`**Chercher les formes nulles sur $F$.** La forme $ax + by + cz + dt$ s'annule en $v_1$ si $a + b = 0$, et en $v_2$ si $b + c + d = 0$.`,
          r`**Donner deux solutions indépendantes.** $(a, b, c, d) = (-1, 1, -1, 0)$ et $(0, 0, 1, -1)$.`,
          r`**Conclure.** $F$ est l'ensemble des $(x, y, z, t)$ tels que $-x + y - z = 0$ et $z - t = 0$.`,
          r`**Contrôle.** $v_1$ : $-1 + 1 - 0 = 0$ et $0 - 0 = 0$. $v_2$ : $0 + 1 - 1 = 0$ et $1 - 1 = 0$.`
        ]
      },
      {
        title: 'Méthode : Décomposer une forme linéaire dans une base duale',
        example: r`Trouver $\alpha, \beta, \gamma$ tels que $\displaystyle\int_0^1 P(t)\,dt = \alpha P(0) + \beta P\left(\tfrac{1}{2}\right) + \gamma P(1)$ pour tout $P \in \mathbb{R}_2[X]$.`,
        steps: [
          r`**Reconnaître une base du dual.** $0$, $\frac{1}{2}$ et $1$ sont distincts, donc les trois évaluations forment une base du dual de $\mathbb{R}_2[X]$ (partie 3). Les nombres $\alpha, \beta, \gamma$ existent et sont uniques.`,
          r`**Utiliser la base antéduale.** Le coefficient $\beta$ est l'image par l'intégrale du polynôme de Lagrange qui vaut $1$ en $\frac{1}{2}$ et $0$ en $0$ et $1$ : $L = 4X(1 - X)$. Donc $\beta = 4\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{2}{3}$.`,
          r`**Les deux autres.** Le polynôme qui vaut $1$ en $0$ et $0$ en $\frac{1}{2}$ et $1$ est $2X^2 - 3X + 1$. Donc $\alpha = \frac{2}{3} - \frac{3}{2} + 1 = \frac{1}{6}$. Par symétrie, $\gamma = \frac{1}{6}$.`,
          r`**Conclure.** $\displaystyle\int_0^1 P = \dfrac{1}{6}\left(P(0) + 4P\left(\tfrac{1}{2}\right) + P(1)\right)$ : c'est la formule de Simpson.`,
          r`**Contrôle.** Pour $P = 1$ : $\frac{1 + 4 + 1}{6} = 1$. Pour $P = X^2$ : $\frac{0 + 1 + 1}{6} = \frac{1}{3}$.`
        ]
      }
    ],
    traps: [
      r`$e_1^{\ast}$ dépend de **tous** les vecteurs de la base, pas seulement de $e_1$.`,
      r`$E$ et $E^{\ast}$ ont la même dimension finie, mais il n'y a pas d'isomorphisme canonique entre eux : il faut choisir une base ou un produit scalaire. Entre $E$ et $E^{\ast\ast}$, il y en a un.`,
      r`$F^{\circ}$ contient des **formes** (dans $E^{\ast}$) ; $F^{\perp}$ contient des **vecteurs** (dans $E$ euclidien).`,
      r`Pour une base duale, on lit les **lignes** de $P^{-1}$. Pour une base antéduale, on lit les **colonnes** de l'inverse.`,
      r`Le nombre d'équations écrites n'est pas toujours le bon : c'est le **rang** du système qui compte.`,
      r`La transposée de $u : E \to F$ va de $F^{\ast}$ dans $E^{\ast}$, et $\,{}^t(v \circ u) = {}^tu \circ {}^tv$.`,
      r`En dimension infinie, $\dim E^{\ast} = \dim E$ est toujours faux et $E \to E^{\ast\ast}$ n'est pas surjective.`
    ],
    recap: [
      r`Une forme linéaire est une application linéaire de $E$ dans $\mathbb{K}$ ; un hyperplan est le noyau d'une forme non nulle.`,
      r`Base duale : $e_i^{\ast}(e_j) = \delta_{ij}$. La forme $e_i^{\ast}$ lit la $i$-ième coordonnée.`,
      r`$x = \sum e_i^{\ast}(x)\,e_i$ et $\varphi = \sum \varphi(e_i)\,e_i^{\ast}$.`,
      r`$\dim F + \dim F^{\circ} = \dim E$ et $(F^{\circ})^{\circ} = F$.`,
      r`Un sous-espace de dimension $p$ dans un espace de dimension $n$ demande $n - p$ équations indépendantes.`,
      r`$\,{}^tu(\psi) = \psi \circ u$, de matrice $\,{}^tM$ dans les bases duales.`,
      r`$\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ}$, $\ \text{Im}(\,{}^tu) = (\text{Ker}\,u)^{\circ}$, $\ \text{rg}(\,{}^tu) = \text{rg}(u)$.`
    ],
    flashcards: [
      { q: r`Comment est définie la base duale de $(e_1, \dots, e_n)$ ?`, a: r`Par $e_i^{\ast}(e_j) = \delta_{ij}$ ; $e_i^{\ast}$ est la $i$-ième forme coordonnée.` },
      { q: r`Quelle relation de dimension lie $F$ et $F^{\circ}$ en dimension finie ?`, a: r`$\dim F + \dim F^{\circ} = \dim E$.` },
      { q: r`Comment démontrer que $\dim F^{\circ} = n - p$ ?`, a: r`On complète une base de $F$ en une base de $E$ ; $F^{\circ}$ est engendré par les $n - p$ dernières formes de la base duale.` },
      { q: r`Quand deux formes non nulles ont-elles le même noyau ?`, a: r`Si et seulement si elles sont proportionnelles.` },
      { q: r`Quelle matrice représente $\,{}^tu$ dans les bases duales ?`, a: r`La transposée $\,{}^tM$ de la matrice $M$ de $u$.` },
      { q: r`Que valent $\text{Ker}(\,{}^tu)$ et $\text{rg}(\,{}^tu)$ ?`, a: r`$\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ}$ et $\text{rg}(\,{}^tu) = \text{rg}(u)$.` },
      { q: r`Combien d'équations faut-il au minimum pour décrire un sous-espace de dimension $p$ de $E$, avec $\dim E = n$ ?`, a: r`$n - p$ équations linéaires indépendantes.` },
      { q: r`Quelle est la base antéduale des évaluations $P \mapsto P(a_i)$ sur $\mathbb{K}_n[X]$ ?`, a: r`Celle des polynômes de Lagrange $L_j$, définis par $L_j(a_i) = \delta_{ij}$.` }
    ]
  };
})();
