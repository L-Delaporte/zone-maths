/**
 * Agrégation, chapitre 01 : dualité, déterminants, opérations élémentaires et groupe linéaire.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-01';

  const COURSE = {
    title: 'AG-01 : Dualité, déterminants, opérations élémentaires et groupe linéaire',
    domain: 'Algèbre et géométrie',
    scope: 'both',
    intro: r`Une matrice se décrit de deux façons : par ce qu'elle envoie où (ses colonnes, son image), ou par les équations qu'elle impose (ses lignes, son noyau). La **dualité** est le dictionnaire entre ces deux points de vue.

**La question du chapitre :** que peut-on faire d'une matrice par opérations élémentaires, et qu'est-ce qui ne change pas ? Le rang, le déterminant et la structure du groupe linéaire y répondent.`,
    prerequis: [
      { id: 'L2-DUA', pour: r`formes linéaires et base duale` },
      { id: 'L2-DET', pour: r`calcul d'un déterminant` },
      { id: 'L3-GRP1', pour: r`morphismes, sous-groupes distingués, quotients` }
    ],
    objectives: [
      r`Manier le rang, les espaces quotients et les invariants qui classent les matrices à équivalence près.`,
      r`Passer d'une base à sa base duale ou antéduale, et d'un sous-espace à ses équations.`,
      r`Définir le déterminant, démontrer ses propriétés et choisir une méthode de calcul.`,
      r`Relier opérations élémentaires, transvections, dilatations et générateurs de $GL(E)$ et de $SL(E)$.`,
      r`Étudier le groupe linéaire : centre, groupe dérivé, sous-groupes remarquables, topologie.`
    ],
    keyPoints: [
      {
        title: r`1. Quotient, rang et formule du rang`,
        content: r`Dans tout le chapitre, les espaces sont des $K$-espaces vectoriels, où $K$ est un corps commutatif.

:::idee
Quotienter par $F$, c'est décider que deux vecteurs qui diffèrent d'un élément de $F$ sont égaux. Pour une application linéaire $u$, quotienter par $\ker u$ supprime exactement ce qui l'empêche d'être injective.
:::

:::definition Espace quotient
Soit $F$ un sous-espace de $E$. Le **quotient** $E/F$ est l'ensemble des classes $x + F$, muni des opérations qui rendent linéaire la projection $\pi : E \to E/F$, $x \mapsto x + F$.
:::

:::theoreme Factorisation
Si $u \in \mathcal{L}(E, G)$ est nulle sur $F$, il existe une unique $\bar u \in \mathcal{L}(E/F, G)$ telle que $u = \bar u \circ \pi$.

En particulier, $E/\ker u \simeq \operatorname{Im} u$.
:::

:::corollaire En dimension finie
• $\dim E/F = \dim E - \dim F$.
• **Théorème du rang** : $\dim E = \operatorname{rg} u + \dim \ker u$.
• **Formule de Grassmann** : $\dim(F + G) + \dim(F \cap G) = \dim F + \dim G$.
:::

Tout supplémentaire de $F$ est isomorphe à $E/F$, par restriction de $\pi$. Mais $F$ a en général plusieurs supplémentaires, alors que le quotient est unique.

:::propriete Rang d'un produit (inégalités de Sylvester)
Si $u \in \mathcal{L}(E, F)$, $v \in \mathcal{L}(F, G)$ et $\dim F = n$, alors
$$\operatorname{rg} u + \operatorname{rg} v - n \leq \operatorname{rg}(v \circ u) \leq \min(\operatorname{rg} u, \operatorname{rg} v).$$
:::

:::demonstration de l'inégalité de gauche
1. On applique le théorème du rang à la restriction de $v$ à $\operatorname{Im} u$ : son image est $\operatorname{Im}(v \circ u)$ et son noyau est $\operatorname{Im} u \cap \ker v$.
2. Donc $\operatorname{rg}(v \circ u) = \operatorname{rg} u - \dim(\operatorname{Im} u \cap \ker v)$.
3. Or $\dim(\operatorname{Im} u \cap \ker v) \leq \dim \ker v = n - \operatorname{rg} v$, ce qui donne l'inégalité.
:::

:::exemple Les deux bornes sont atteintes
Dans $\mathcal{M}_2(K)$, prenons $u = E_{11}$, de rang $1$. Avec $v = E_{22}$, $vu = 0$ : c'est la borne $1 + 1 - 2 = 0$. Avec $v = E_{11}$, $vu = E_{11}$ est de rang $1$ : c'est l'autre borne.
:::`
      },
      {
        title: r`2. Le rang classe les matrices à équivalence près`,
        content: r`:::definition
$A, B \in \mathcal{M}_{p,q}(K)$ sont **équivalentes** s'il existe $P \in GL_p(K)$ et $Q \in GL_q(K)$ telles que $B = PAQ$. Autrement dit, elles représentent la même application linéaire dans des bases différentes au départ et à l'arrivée.
:::

:::theoreme
$A \in \mathcal{M}_{p,q}(K)$ est de rang $r$ si et seulement si elle est équivalente à $J_r = \begin{pmatrix} I_r & 0 \\ 0 & 0 \end{pmatrix}$.

Deux matrices de même taille sont donc équivalentes si et seulement si elles ont le même rang.
:::

:::demonstration
1. Soit $u : K^q \to K^p$ l'application de matrice $A$, de rang $r$. On choisit un supplémentaire $S$ de $\ker u$, une base $(e_1, \dots, e_r)$ de $S$ et une base $(e_{r+1}, \dots, e_q)$ de $\ker u$.
2. La restriction de $u$ à $S$ est injective : $(u(e_1), \dots, u(e_r))$ est libre. On la complète en une base de $K^p$.
3. Dans ces deux bases, la matrice de $u$ est $J_r$.
4. Réciproquement, multiplier par une matrice inversible, à gauche ou à droite, ne change pas le rang, et $\operatorname{rg} J_r = r$.
:::

:::propriete Rang et mineurs
Le rang de $A$ est la plus grande taille d'une sous-matrice carrée inversible extraite de $A$. Il ne change donc pas quand on agrandit le corps.
:::

:::exemple
$A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 7 \end{pmatrix}$ : les colonnes $1$ et $2$ sont proportionnelles, mais le mineur des colonnes $1$ et $3$ vaut $7 - 6 = 1 \neq 0$. Donc $\operatorname{rg} A = 2$.
:::

:::attention
Équivalentes et **semblables** ne se confondent pas. $I_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont le même rang, donc elles sont équivalentes. Elles ne sont pas semblables : seule $I_2$ est semblable à $I_2$.
:::`
      },
      {
        title: r`3. Dual, base duale et base antéduale`,
        content: r`:::idee
Une forme linéaire mesure un vecteur par un nombre. Les coordonnées dans une base sont des formes linéaires, et toutes les autres s'expriment avec elles.
:::

:::definition Dual et hyperplans
Le **dual** de $E$ est $E^* = \mathcal{L}(E, K)$. Un **hyperplan** de $E$ est le noyau d'une forme linéaire non nulle.

Deux formes non nulles ont le même noyau si et seulement si elles sont proportionnelles.
:::

:::theoreme Base duale
Soit $\mathcal{B} = (e_1, \dots, e_n)$ une base de $E$. Les formes coordonnées $e_i^*$, définies par $e_i^*(e_j) = \delta_{ij}$, forment une base de $E^*$, appelée **base duale** de $\mathcal{B}$. De plus,
$$x = \sum_i e_i^*(x)\,e_i \quad (x \in E), \qquad \varphi = \sum_i \varphi(e_i)\,e_i^* \quad (\varphi \in E^*).$$
En particulier, $\dim E^* = \dim E$.
:::

:::theoreme Bidualité et base antéduale
En dimension finie, $x \mapsto (\varphi \mapsto \varphi(x))$ est un isomorphisme de $E$ sur $E^{**}$, défini sans choisir de base. Par suite, toute base de $E^*$ est la base duale d'une **unique** base de $E$, dite **antéduale**.
:::

:::exemple Interpolation de Lagrange
Dans $K_n[X]$, soit $a_0, \dots, a_n$ distincts. Les évaluations $P \mapsto P(a_i)$ forment une base du dual. Sa base antéduale est formée des polynômes $L_j$ tels que $L_j(a_i) = \delta_{ij}$, c'est-à-dire des polynômes d'interpolation de Lagrange.
:::

:::propriete Changement de base
Si $P$ est la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$, celle de $\mathcal{B}^*$ à $\mathcal{B}'^*$ est $(P^{-1})^{\mathsf T}$.

En pratique : si les vecteurs de $\mathcal{B}'$ sont les colonnes de $P$, les formes de $\mathcal{B}'^*$ se lisent sur les **lignes** de $P^{-1}$.
:::

:::question La forme $e_1^*$ change-t-elle si l'on remplace seulement $e_2$ ?
Oui en général. Dans $\mathbb{R}^2$ muni de la base canonique, $e_1^*(x, y) = x$. Avec la base $(e_1, e_1 + e_2)$, on a $(x, y) = (x - y)e_1 + y(e_1 + e_2)$ : la première forme coordonnée devient $(x, y) \mapsto x - y$. Elle dépend de **toute** la base.
:::

:::contre-exemple En dimension infinie
Les formes coordonnées restent libres, mais elles n'engendrent plus $E^*$. La forme « somme de toutes les coordonnées » vaut $1$ sur chaque vecteur de base ; une combinaison linéaire finie des $e_i^*$ est nulle sur presque tous.
:::`
      },
      {
        title: r`4. Orthogonalité : passer des générateurs aux équations`,
        content: r`:::definition
• Pour $F \subset E$ : $F^\perp = \{\varphi \in E^* : \varphi|_F = 0\}$. Ce sont les équations vérifiées par $F$.
• Pour $G \subset E^*$ : $G^\circ = \{x \in E : \forall \varphi \in G,\ \varphi(x) = 0\}$. Ce sont les solutions du système $G$.
:::

:::theoreme En dimension finie
Pour des sous-espaces $F$, $F_1$, $F_2$ de $E$ et $G$ de $E^*$ :
• $\dim F^\perp = \dim E - \dim F$ et $\dim G^\circ = \dim E - \dim G$ ;
• $(F^\perp)^\circ = F$ et $(G^\circ)^\perp = G$ ;
• $(F_1 + F_2)^\perp = F_1^\perp \cap F_2^\perp$ et $(F_1 \cap F_2)^\perp = F_1^\perp + F_2^\perp$.
:::

L'orthogonalité est donc une bijection décroissante entre les sous-espaces de $E$ et ceux de $E^*$.

:::corollaire Intersection d'hyperplans
Si $\varphi_1, \dots, \varphi_p$ sont des formes linéaires sur $E$, de dimension $n$, alors
$$\dim \bigcap_i \ker \varphi_i = n - \operatorname{rg}(\varphi_1, \dots, \varphi_p).$$
Un sous-espace de dimension $d$ est défini par $n - d$ équations indépendantes, et pas moins.
:::

:::contre-exemple
Cette dimension vaut $n - p$ **seulement si** les formes sont indépendantes. Dans $\mathbb{R}^3$, les deux équations $x + y = 0$ et $2x + 2y = 0$ définissent un plan, pas une droite.
:::

:::lemme Lemme des formes linéaires
Soit $\varphi, \varphi_1, \dots, \varphi_p \in E^*$, avec $E$ de dimension **quelconque**. Alors
$$\varphi \in \operatorname{Vect}(\varphi_1, \dots, \varphi_p) \iff \bigcap_i \ker \varphi_i \subset \ker \varphi.$$
:::

:::demonstration
1. Si $\varphi$ est combinaison des $\varphi_i$, elle s'annule là où ils s'annulent tous.
2. Réciproquement, soit $\Phi : E \to K^p$, $x \mapsto (\varphi_1(x), \dots, \varphi_p(x))$. Son noyau est $\bigcap_i \ker \varphi_i$, contenu dans $\ker \varphi$.
3. Donc $\varphi$ se factorise : il existe une forme linéaire $\psi$ sur $\operatorname{Im} \Phi$ telle que $\varphi = \psi \circ \Phi$.
4. On prolonge $\psi$ à $K^p$. Elle s'écrit $\psi(y) = \sum_i \lambda_i y_i$, d'où $\varphi = \sum_i \lambda_i \varphi_i$.
:::

:::remarque
Ce lemme donne le théorème des extremums liés (hors programme de l'interne) : la différentielle de la fonction est combinaison linéaire des différentielles des contraintes.
:::`
      },
      {
        title: r`5. Transposition : ce que disent les lignes`,
        content: r`:::definition
La **transposée** de $u \in \mathcal{L}(E, F)$ est $u^{\mathsf T} \in \mathcal{L}(F^*, E^*)$, définie par $u^{\mathsf T}(\varphi) = \varphi \circ u$.

Si $A$ est la matrice de $u$ dans deux bases, celle de $u^{\mathsf T}$ dans les bases duales est $A^{\mathsf T}$. De plus, $(v \circ u)^{\mathsf T} = u^{\mathsf T} \circ v^{\mathsf T}$.
:::

:::theoreme
En dimension finie :
• $\ker u^{\mathsf T} = (\operatorname{Im} u)^\perp$ et $\operatorname{Im} u^{\mathsf T} = (\ker u)^\perp$ ;
• $\operatorname{rg} u^{\mathsf T} = \operatorname{rg} u$ : les lignes d'une matrice ont le même rang que ses colonnes ;
• $u$ est injective si et seulement si $u^{\mathsf T}$ est surjective, et inversement.
:::

:::demonstration
1. $\varphi \in \ker u^{\mathsf T}$ signifie $\varphi \circ u = 0$, c'est-à-dire que $\varphi$ s'annule sur $\operatorname{Im} u$ : d'où le premier noyau.
2. Donc $\operatorname{rg} u^{\mathsf T} = \dim F - \dim(\operatorname{Im} u)^\perp = \dim \operatorname{Im} u = \operatorname{rg} u$.
3. Une forme $\varphi \circ u$ s'annule sur $\ker u$, donc $\operatorname{Im} u^{\mathsf T} \subset (\ker u)^\perp$. Les deux espaces ont la dimension $\operatorname{rg} u$ : ils sont égaux.
:::

:::propriete Sous-espaces stables
Pour $u \in \mathcal{L}(E)$, $F$ est stable par $u$ si et seulement si $F^\perp$ est stable par $u^{\mathsf T}$.

Trouver un hyperplan stable par $u$ revient donc à trouver un vecteur propre de $u^{\mathsf T}$. C'est l'étape clé d'une trigonalisation par récurrence.
:::

:::exemple
Soit $A = \begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix}$. La ligne $\varphi = (1, 1)$ vérifie $\varphi A = (4, 2)$ : elle n'est pas propre. La ligne $(3, 2)$ vérifie $(3, 2)A = (9, 6) = 3\,(3, 2)$. La droite d'équation $3x + 2y = 0$ est donc stable par $A$.
:::

**Deux identifications utiles.**

• Dans un espace euclidien, $x \mapsto \langle x, \cdot \rangle$ est un isomorphisme de $E$ sur $E^*$.
• Sur $\mathcal{M}_n(K)$, toute forme linéaire s'écrit $M \mapsto \operatorname{tr}(AM)$ avec une unique matrice $A$ (développement 2).`
      },
      {
        title: r`6. Le déterminant : une seule forme, trois objets`,
        content: r`Une forme $n$-linéaire $f$ sur $E^n$ est **alternée** si elle est nulle dès que deux arguments sont égaux. Elle est alors antisymétrique ; la réciproque est fausse en caractéristique $2$.

:::theoreme
Si $\dim E = n \geq 1$, l'espace des formes $n$-linéaires alternées sur $E$ est de dimension $1$.

Pour toute base $\mathcal{B}$, il existe une unique telle forme, notée $\det_{\mathcal{B}}$, qui vaut $1$ sur $\mathcal{B}$ :
$$\det\nolimits_{\mathcal{B}}(x_1, \dots, x_n) = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{j=1}^n e_{\sigma(j)}^*(x_j).$$
:::

:::demonstration
1. **Au plus une dimension.** On développe $f(x_1, \dots, x_n)$ dans la base. Les termes où un indice se répète sont nuls. Les autres se ramènent à $\varepsilon(\sigma)f(e_1, \dots, e_n)$ par antisymétrie. Donc $f = f(e_1, \dots, e_n)\det_{\mathcal{B}}$.
2. **La somme n'est pas nulle.** Sur $\mathcal{B}$, seul le terme $\sigma = \mathrm{id}$ subsiste, et il vaut $1$.
3. **La somme est alternée.** Supposons $x_k = x_l$, avec $k \neq l$, et posons $\tau = (k\ l)$. Les termes associés à $\sigma$ et à $\sigma\tau$ ont le même produit et des signatures opposées. On les regroupe deux à deux : la somme est nulle.
:::

**Trois objets à distinguer.**

| Objet | Dépend d'une base ? | Définition |
|:---|:---:|:---|
| Déterminant d'une **famille** | oui | $\det_{\mathcal{B}'} = \det_{\mathcal{B}'}(\mathcal{B})\,\det_{\mathcal{B}}$ |
| Déterminant d'un **endomorphisme** | non | $f(u(x_1), \dots, u(x_n)) = \det(u)\,f(x_1, \dots, x_n)$ pour toute $f$ alternée |
| Déterminant d'une **matrice** | non | celui de ses colonnes dans la base canonique |

:::propriete
• $\det(u \circ v) = \det u\,\det v$, $\quad\det(\lambda u) = \lambda^n \det u$, $\quad\det A^{\mathsf T} = \det A$.
• $u \in GL(E)$ si et seulement si $\det u \neq 0$.
• $(x_1, \dots, x_n)$ est une base si et seulement si $\det_{\mathcal{B}}(x_1, \dots, x_n) \neq 0$.
:::

:::exemple Sur un anneau
La même formule définit le déterminant sur un anneau commutatif $R$. Une matrice y est inversible si et seulement si son déterminant est **inversible dans $R$**. Dans $\mathcal{M}_2(\mathbb{Z})$, $\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ est inversible (déterminant $1$) ; $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$ ne l'est pas (déterminant $2$).
:::`
      },
      {
        title: r`7. Calculer un déterminant`,
        content: r`**Choisir la méthode.**

| Situation | Méthode |
|:---|:---|
| Matrice numérique | pivot de Gauss, environ $\frac{2}{3}n^3$ opérations |
| Une ligne ou une colonne presque nulle | développement par les cofacteurs |
| Matrice à paramètre $n$, bandes | développement, puis relation de récurrence |
| Coefficients $a_i^{j-1}$ | formule de Vandermonde |
| Matrice par blocs | formules par blocs |

:::propriete Opérations élémentaires
• Ajouter à une ligne un multiple d'une **autre** ligne ne change pas le déterminant.
• Échanger deux lignes change son signe.
• Multiplier une ligne par $\lambda$ le multiplie par $\lambda$.

De même pour les colonnes.
:::

:::theoreme Comatrice
$A\operatorname{com}(A)^{\mathsf T} = \operatorname{com}(A)^{\mathsf T}A = \det(A)\,I_n$, sur tout anneau commutatif.
:::

:::corollaire Formules de Cramer
Si $A$ est inversible, la solution de $AX = B$ est donnée par $x_j = \dfrac{\det A_j}{\det A}$, où $A_j$ s'obtient en remplaçant la colonne $j$ de $A$ par $B$. Leur intérêt est théorique (régularité, solutions entières), pas algorithmique.
:::

:::propriete Blocs et Vandermonde
• Si $A$ et $D$ sont carrées, $\det \begin{pmatrix} A & B \\ 0 & D \end{pmatrix} = \det A\,\det D$.
• Si les quatre blocs sont carrés de même taille **et si $CD = DC$**, alors $\det \begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(AD - BC)$.
• $\det(a_i^{j-1})_{1 \leq i, j \leq n} = \prod_{i < j} (a_j - a_i)$.
:::

:::contre-exemple La commutation est nécessaire
Avec $A = E_{11}$, $B = E_{21}$, $C = E_{12}$, $D = E_{22}$ dans $\mathcal{M}_2(K)$, la matrice par blocs est celle de la transposition $(2\ 3)$ : son déterminant vaut $-1$. Pourtant $AD - BC = 0 - E_{22}$ est de déterminant nul. Ici, $CD = E_{12}$ et $DC = 0$.
:::

:::exemple Vandermonde
Pour $(a_1, a_2, a_3) = (1, 2, 4)$ : $\det = (2 - 1)(4 - 1)(4 - 2) = 6$.
:::

:::propriete Différentielle
Sur $\mathcal{M}_n(\mathbb{R})$, le déterminant est polynomial. Sa différentielle en $A$ est $H \mapsto \operatorname{tr}\big(\operatorname{com}(A)^{\mathsf T}H\big)$.
:::

:::question Pourquoi ne calcule-t-on pas un déterminant de taille $20$ par la formule avec les permutations ?
La somme a $20! \approx 2{,}4 \times 10^{18}$ termes. À un milliard de termes par seconde, il faudrait plus de $75$ ans. Le pivot demande environ $\frac{2}{3} \times 20^3 \approx 5\,300$ opérations.
:::`
      },
      {
        title: r`8. Opérations sur les lignes et forme échelonnée réduite`,
        content: r`On note $E_{ij}$ les matrices élémentaires. Pour $i \neq j$ et $\lambda \in K$, $T_{ij}(\lambda) = I_n + \lambda E_{ij}$. Pour $\mu \in K^*$, $D_i(\mu)$ est la matrice diagonale dont les coefficients valent $1$, sauf le $i$-ième, égal à $\mu$.

:::propriete À gauche les lignes, à droite les colonnes
• $T_{ij}(\lambda)A$ s'obtient par $L_i \leftarrow L_i + \lambda L_j$.
• $AT_{ij}(\lambda)$ s'obtient par $C_j \leftarrow C_j + \lambda C_i$.
:::

:::definition Forme échelonnée réduite
$R \in \mathcal{M}_{p,q}(K)$ est **échelonnée réduite** s'il existe $r \geq 0$ et des indices $j_1 < \dots < j_r$ tels que :
• les lignes d'indice supérieur à $r$ sont nulles ;
• pour $i \leq r$, le premier coefficient non nul de la ligne $i$ est en colonne $j_i$ ;
• la colonne $j_i$ est le $i$-ième vecteur de la base canonique.
:::

:::theoreme
Toute matrice $A$ s'écrit $A = PR$ avec $P$ inversible et $R$ échelonnée réduite. La matrice $R$ est unique.
:::

:::exemple
$A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & 3 \end{pmatrix}$. On effectue $L_2 \leftarrow L_2 - 2L_1$, puis $L_1 \leftarrow L_1 - L_2$ : $R = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}$. Les pivots sont en colonnes $1$ et $3$.
:::

**Ce que l'on lit sur $R$.**

| Objet | Où le lire |
|:---|:---|
| Rang | nombre de pivots |
| Noyau de $A$ | noyau de $R$ : il est conservé |
| Espace engendré par les lignes de $A$ | lignes non nulles de $R$ : il est conservé |
| Base de l'image de $A$ | colonnes de $A$ (**pas de $R$**) d'indices $j_1, \dots, j_r$ |

Les opérations sur les lignes conservent les relations de dépendance entre les colonnes, mais **pas** l'image.

**Applications.**

• Résoudre $AX = B$ : le système est compatible si et seulement si $\operatorname{rg}(A \mid B) = \operatorname{rg} A$.
• Inverser $A$ en réduisant $(A \mid I_n)$.
• Trouver les équations d'un sous-espace donné par des générateurs, ou une base d'un sous-espace donné par des équations.`
      },
      {
        title: r`9. Transvections et dilatations`,
        content: r`Quels sont les endomorphismes inversibles les plus simples ? Ceux qui fixent tout un hyperplan.

Soit $H = \ker f$ un hyperplan de $E$, et $u \in GL(E)$, $u \neq \mathrm{id}$, fixant tous les points de $H$. Alors $u = \mathrm{id} + f(\cdot)a$ pour un unique $a \neq 0$, et $\det u = 1 + f(a)$.

:::definition
• Si $\det u = \lambda \neq 1$, $u$ est une **dilatation** de rapport $\lambda$. Elle est diagonalisable, de matrice $\operatorname{diag}(1, \dots, 1, \lambda)$ dans une base adaptée.
• Si $\det u = 1$, c'est-à-dire si $f(a) = 0$, $u$ est une **transvection**. Elle n'est pas diagonalisable : $(u - \mathrm{id})^2 = 0$ et $\operatorname{Im}(u - \mathrm{id}) \subset H$.
:::

:::exemple
$\begin{pmatrix} 3 & 4 \\ -1 & -1 \end{pmatrix}$ a pour déterminant $1$ et pour trace $2$. On a $A - I_2 = \begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}$, de rang $1$ et de carré nul : c'est une transvection, de droite fixe $x + 2y = 0$.
:::

:::theoreme Générateurs
Les transvections engendrent $SL(E)$. Les transvections et les dilatations engendrent $GL(E)$ (développement 1).
:::

:::propriete Conjugaison
Pour $g \in GL(E)$ : $g \circ (\mathrm{id} + f(\cdot)a) \circ g^{-1} = \mathrm{id} + (f \circ g^{-1})(\cdot)\,g(a)$.
• Les transvections sont toutes conjuguées dans $GL(E)$, et même dans $SL(E)$ si $n \geq 3$.
• Dans $SL_2(K)$, $T_{12}(\lambda)$ et $T_{12}(\mu)$ sont conjuguées si et seulement si $\lambda/\mu$ est un carré.
:::

:::remarque
En caractéristique $p$, une transvection est d'ordre $p$. En caractéristique nulle, elle est d'ordre infini.
:::`
      },
      {
        title: r`10. Le groupe linéaire et ses sous-groupes`,
        content: r`:::propriete Centre et quotient
• Le centre de $GL(E)$ est formé des homothéties de rapport non nul. Celui de $SL(E)$ est formé des homothéties de rapport $\lambda$ tel que $\lambda^n = 1$.
• $SL(E) = \ker(\det)$ est distingué, et $GL(E)/SL(E) \simeq K^*$.
:::

:::theoreme Groupe dérivé
$D(GL_n(K)) = SL_n(K)$, sauf si $n = 2$ et $K = \mathbb{F}_2$.

Hors de ce cas, tout morphisme de $GL_n(K)$ dans un groupe **abélien** se factorise par le déterminant.
:::

:::demonstration si $K$ a au moins trois éléments et $n \geq 2$
1. Un commutateur est de déterminant $1$, donc $D(GL_n(K)) \subset SL_n(K)$.
2. Soit $\mu \in K \setminus \{0, 1\}$. On a $D_i(\mu)\,T_{ij}(\lambda)\,D_i(\mu)^{-1} = T_{ij}(\mu\lambda)$.
3. Donc le commutateur $D_i(\mu)\,T_{ij}(\lambda)\,D_i(\mu)^{-1}\,T_{ij}(\lambda)^{-1}$ est égal à $T_{ij}\big((\mu - 1)\lambda\big)$.
4. Quand $\lambda$ décrit $K$, $(\mu - 1)\lambda$ aussi : toutes les matrices $T_{ij}$ sont des commutateurs. Or elles engendrent $SL_n(K)$.
:::

:::propriete Sur un corps fini
$$|GL_n(\mathbb{F}_q)| = \prod_{i=0}^{n-1}(q^n - q^i), \qquad |SL_n(\mathbb{F}_q)| = \frac{|GL_n(\mathbb{F}_q)|}{q - 1}.$$
La première formule compte les bases de $\mathbb{F}_q^n$ : la $(i+1)$-ième colonne évite les $q^i$ combinaisons des précédentes.
:::

:::exemple
$|GL_2(\mathbb{F}_3)| = (9 - 1)(9 - 3) = 48$ et $|SL_2(\mathbb{F}_3)| = 24$.
:::

**Des sous-groupes vus comme stabilisateurs.**

| Objet stabilisé | Sous-groupe |
|:---|:---|
| Drapeau canonique | matrices triangulaires supérieures inversibles |
| Décomposition $E = F \oplus G$ | $GL(F) \times GL(G)$ |
| Produit scalaire | groupe orthogonal |
| $\det_{\mathcal{B}}$ | $SL(E)$ |

:::propriete Matrices de permutation
L'application $\sigma \mapsto P_\sigma$, avec $P_\sigma e_j = e_{\sigma(j)}$, est un morphisme injectif de $\mathfrak{S}_n$ dans $GL_n(K)$, et $\det P_\sigma = \varepsilon(\sigma)$. Avec le théorème de Cayley, tout groupe fini est isomorphe à un sous-groupe d'un $GL_n(K)$.
:::

:::propriete Topologie
Soit $K = \mathbb{R}$ ou $\mathbb{C}$.
• $GL_n(K)$ est un ouvert dense de $\mathcal{M}_n(K)$.
• $GL_n(\mathbb{C})$, $SL_n(\mathbb{R})$ et $SL_n(\mathbb{C})$ sont connexes par arcs.
• $GL_n(\mathbb{R})$ a deux composantes connexes, selon le signe du déterminant.
:::

:::question Pourquoi $GL_n(\mathbb{R})$ est-il dense dans $\mathcal{M}_n(\mathbb{R})$ ?
Soit $A$ une matrice quelconque. Elle n'a qu'un nombre fini de valeurs propres, donc $A - \frac{1}{k}I_n$ est inversible dès que $k$ est assez grand. Cette suite tend vers $A$.
:::`
      },
      {
        title: r`11. Déterminant et géométrie`,
        content: r`<svg class="geo-svg-figure" viewBox="0 0 330 210" width="330" height="210" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Parallélogramme construit sur u de coordonnées (3 ; 1) et v de coordonnées (1 ; 2), à partir de l'origine. Son quatrième sommet est (4 ; 3). Son aire vaut 5, valeur du déterminant de u et v." xmlns="http://www.w3.org/2000/svg"><defs><marker id="ag01-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="ag01-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><g stroke="var(--text-muted, #64748b)" stroke-width="1"><line x1="20" y1="180" x2="310" y2="180"/><line x1="40" y1="200" x2="40" y2="15"/></g><polygon points="40,180 190,130 240,30 90,80" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.13" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 4"/><line x1="40" y1="180" x2="190" y2="130" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#ag01-b)"/><line x1="40" y1="180" x2="90" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#ag01-r)"/><g font-family="system-ui, sans-serif" font-size="15" font-weight="700"><text x="198" y="146" fill="var(--fig-bleu, #2563eb)">u (3 ; 1)</text><text x="34" y="66" fill="var(--fig-rouge, #dc2626)">v (1 ; 2)</text><text x="112" y="112" fill="var(--text-main, #0f172a)">aire 5</text></g></svg>

:::definition Orientation
Deux bases d'un $\mathbb{R}$-espace vectoriel ont la même orientation si le déterminant de passage est strictement positif. Il y a exactement deux classes.
:::

:::propriete Volume et produit mixte
Dans un espace euclidien orienté de dimension $n$, $\det_{\mathcal{B}}$ est la même forme pour toutes les bases orthonormées directes $\mathcal{B}$ : c'est le **produit mixte**. Sa valeur absolue est le volume du parallélépipède construit sur la famille.

Un endomorphisme $u$ multiplie les volumes par $|\det u|$.
:::

:::exemple Sur la figure
$\det(u, v) = 3 \times 2 - 1 \times 1 = 5$ : l'aire du parallélogramme vaut $5$, et $(u, v)$ est directe.
:::

:::theoreme Déterminant de Gram
Dans un espace euclidien, $G(x_1, \dots, x_p) = \det(\langle x_i, x_j \rangle)$ est positif ou nul. Il est nul si et seulement si la famille est liée.

Si $(x_1, \dots, x_p)$ est une base de $F$, alors
$$d(x, F)^2 = \frac{G(x_1, \dots, x_p, x)}{G(x_1, \dots, x_p)}.$$
:::

:::theoreme Inégalité d'Hadamard
Si $A \in \mathcal{M}_n(\mathbb{R})$ a pour colonnes $C_1, \dots, C_n$, alors $|\det A| \leq \|C_1\| \cdots \|C_n\|$. Il y a égalité si et seulement si les colonnes sont deux à deux orthogonales ou l'une d'elles est nulle.
:::

:::propriete Alignement
Dans le plan, trois points $M_i(x_i, y_i)$ sont alignés si et seulement si le déterminant de lignes $(1, x_i, y_i)$ est nul. Sa valeur absolue est le double de l'aire du triangle.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Trouver des équations d'un sous-espace donné par des générateurs`,
        example: r`$F$ est le sous-espace de $\mathbb{R}^4$ engendré par $(1, 1, 2, 0)$, $(1, 2, 1, 1)$ et $(2, 1, 5, -1)$.`,
        steps: [
          r`**1. Traduire par dualité.** Une forme $ax + by + cz + dt$ appartient à $F^\perp$ si et seulement si elle s'annule sur les générateurs : $a + b + 2c = 0$, $a + 2b + c + d = 0$ et $2a + b + 5c - d = 0$.`,
          r`**2. Échelonner.** $L_2 - L_1$ donne $b - c + d = 0$ ; $L_3 - 2L_1$ donne $-b + c - d = 0$, équation redondante. Le rang est $2$ : $\dim F = 2$ et $\dim F^\perp = 4 - 2 = 2$.`,
          r`**3. Résoudre.** $b = c - d$, puis $a = -b - 2c = -3c + d$. Une base de $F^\perp$ s'obtient avec $(c, d) = (1, 0)$ et $(c, d) = (0, 1)$ : les formes $-3x + y + z$ et $x - y + t$.`,
          r`**4. Conclure.** $F$ a pour équations $-3x + y + z = 0$ et $x - y + t = 0$.`,
          r`**5. Contrôler.** Pour $(1, 1, 2, 0)$ : $-3 + 1 + 2 = 0$ et $1 - 1 + 0 = 0$. Pour $(1, 2, 1, 1)$ : $-3 + 2 + 1 = 0$ et $1 - 2 + 1 = 0$. Le nombre d'équations est bien $4 - \dim F$.`
        ]
      },
      {
        title: r`Méthode : Déterminer une base antéduale et s'en servir`,
        example: r`Sur $E = \mathbb{R}_2[X]$, les formes $\varphi_0(P) = P(0)$, $\varphi_1(P) = P(1)$ et $\varphi_2(P) = P'(1)$.`,
        steps: [
          r`**1. Vérifier que c'est une base de $E^*$.** Il suffit que $\bigcap_i \ker \varphi_i = \{0\}$, car $\dim E^* = 3$. Un polynôme de degré au plus $2$ nul en $0$ et admettant $1$ pour racine double est nul.`,
          r`**2. Chercher $P_0$, $P_1$, $P_2$ tels que $\varphi_i(P_j) = \delta_{ij}$.** $P_0$ a une racine double en $1$ et vaut $1$ en $0$ : $P_0 = (X-1)^2$. $P_1 = aX^2 + bX$ avec $a + b = 1$ et $2a + b = 0$ : $P_1 = 2X - X^2$. $P_2$ est nul en $0$ et en $1$, avec $P_2'(1) = 1$ : $P_2 = X^2 - X$.`,
          r`**3. Exploiter.** Toute forme $\psi$ s'écrit $\psi = \sum_i \psi(P_i)\varphi_i$. Avec $\psi(P) = \int_0^1 P(t)\,\mathrm{d}t$ : $\psi(P_0) = \frac{1}{3}$, $\psi(P_1) = 1 - \frac{1}{3} = \frac{2}{3}$, $\psi(P_2) = \frac{1}{3} - \frac{1}{2} = -\frac{1}{6}$.`,
          r`**4. Conclure.** Pour tout $P \in \mathbb{R}_2[X]$, $\displaystyle\int_0^1 P(t)\,\mathrm{d}t = \frac{1}{3}P(0) + \frac{2}{3}P(1) - \frac{1}{6}P'(1)$.`,
          r`**5. Avec des coordonnées.** Si les formes sont les lignes d'une matrice $M$, les vecteurs de la base antéduale sont les colonnes de $M^{-1}$.`
        ]
      },
      {
        title: r`Méthode : Écrire une matrice de $SL_n(K)$ comme produit de transvections`,
        example: r`$A = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$, de déterminant $10 - 9 = 1$.`,
        steps: [
          r`**1. Faire apparaître un $1$ en haut à gauche**, sans multiplier de ligne (ce serait une dilatation). $L_2 \leftarrow L_2 - L_1$ donne $\begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$, puis $L_1 \leftarrow L_1 - L_2$ donne $\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$.`,
          r`**2. Nettoyer la première colonne.** $L_2 \leftarrow L_2 - L_1$ donne $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = T_{12}(1)$.`,
          r`**3. Traduire.** Chaque opération est une multiplication à **gauche** : $T_{21}(-1)\,T_{12}(-1)\,T_{21}(-1)\,A = T_{12}(1)$. La première opération effectuée est la plus proche de $A$.`,
          r`**4. Inverser.** Comme $T_{ij}(\lambda)^{-1} = T_{ij}(-\lambda)$, on obtient $A = T_{21}(1)\,T_{12}(1)\,T_{21}(1)\,T_{12}(1)$.`,
          r`**5. Contrôler.** $T_{21}(1)T_{12}(1) = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, dont le carré est bien $\begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$.`
        ]
      }
    ],
    developments: [
      {
        title: r`Les transvections engendrent $SL_n(K)$ ; composantes connexes de $GL_n(\mathbb{R})$`,
        lessons: agregLecons([106, 108, 162], [114, 115, 123, 315, 320]),
        statement: r`Soit $K$ un corps commutatif et $n \geq 1$.
**1.** Toute matrice $A \in GL_n(K)$ s'écrit $A = T\,D_n(\det A)\,T'$, où $T$ et $T'$ sont des produits de matrices de transvection $T_{ij}(\lambda)$ et $D_n(\delta) = \operatorname{diag}(1, \dots, 1, \delta)$. En particulier, les matrices de transvection engendrent $SL_n(K)$.
**2.** Pour $K = \mathbb{R}$ ou $\mathbb{C}$, $SL_n(K)$ est connexe par arcs.
**3.** $GL_n(\mathbb{R})$ a exactement deux composantes connexes : les matrices de déterminant strictement positif et celles de déterminant strictement négatif.`,
        proof: r`:::idee
Le pivot de Gauss sans jamais multiplier une ligne ramène toute matrice inversible à $\operatorname{diag}(1, \dots, 1, \det A)$. On déforme ensuite chaque transvection vers l'identité, en faisant tendre son coefficient vers $0$.
:::

Un produit vide de transvections vaut $I_n$. Rappelons que $T_{ij}(\lambda)$ est inversible, d'inverse $T_{ij}(-\lambda)$, et que son déterminant vaut $1$. Multiplier $A$ à gauche par $T_{ij}(\lambda)$ effectue $L_i \leftarrow L_i + \lambda L_j$ ; à droite, $C_j \leftarrow C_j + \lambda C_i$.

**Étape 1 : réduire $A$ à $D_n(\det A)$ (point 1).** Montrons par récurrence sur $n$ qu'on peut passer de $A$ à $D_n(\det A)$ par de telles opérations sur les lignes et les colonnes. Pour $n = 1$, il n'y a rien à faire. Soit $n \geq 2$ et $A = (a_{ij}) \in GL_n(K)$.

*Obtenir $a_{11} = 1$.* La première colonne de $A$ n'est pas nulle, **car $A$ est inversible**.
• S'il existe $i \geq 2$ tel que $a_{i1} \neq 0$, l'opération $L_1 \leftarrow L_1 + \frac{1 - a_{11}}{a_{i1}} L_i$ remplace $a_{11}$ par $1$.
• Sinon, $a_{11} \neq 0$ et $a_{21} = 0$. L'opération $L_2 \leftarrow L_2 + L_1$ ramène au cas précédent.

*Nettoyer.* Les opérations $L_i \leftarrow L_i - a_{i1}L_1$ pour $i \geq 2$, puis $C_j \leftarrow C_j - a_{1j}C_1$ pour $j \geq 2$, conduisent à une matrice $\begin{pmatrix} 1 & 0 \\ 0 & A' \end{pmatrix}$, avec $A' \in \mathcal{M}_{n-1}(K)$. Les opérations effectuées ne changent pas le déterminant, donc $\det A' = \det A \neq 0$.

*Conclure.* Par hypothèse de récurrence, des opérations de même nature transforment $A'$ en $D_{n-1}(\det A')$. Appliquées aux lignes et aux colonnes d'indices $2$ à $n$, elles laissent inchangées la première ligne et la première colonne. On obtient $D_n(\det A)$.

Il existe donc $S$ et $S'$, produits de transvections, telles que $SAS' = D_n(\det A)$, d'où $A = S^{-1}D_n(\det A)S'^{-1}$, et $S^{-1}$, $S'^{-1}$ sont encore des produits de transvections. Si $\det A = 1$, alors $D_n(1) = I_n$ et $A$ est un produit de transvections. Réciproquement, un tel produit est de déterminant $1$.

**Étape 2 : relier toute matrice de $SL_n(K)$ à $I_n$ (point 2).** Soit $A \in SL_n(K)$, écrite $A = T_{i_1 j_1}(\lambda_1) \cdots T_{i_m j_m}(\lambda_m)$. L'application
$$\gamma : [0 ; 1] \to SL_n(K), \qquad t \mapsto T_{i_1 j_1}(t\lambda_1) \cdots T_{i_m j_m}(t\lambda_m)$$
est continue, car ses coefficients sont polynomiaux en $t$. Elle joint $I_n$ à $A$. Donc $SL_n(K)$ est connexe par arcs.

**Étape 3 : au moins deux composantes.** L'application $\det : GL_n(\mathbb{R}) \to \mathbb{R}^*$ est continue et surjective, et $\mathbb{R}^*$ n'est pas connexe. Les ensembles $GL_n^+$ et $GL_n^-$, images réciproques de $]0 ; +\infty[$ et de $]-\infty ; 0[$, sont des ouverts disjoints non vides qui recouvrent $GL_n(\mathbb{R})$. Il suffit de montrer que chacun est connexe par arcs.

**Étape 4 : chacun des deux ouverts est connexe par arcs.** Soit $A \in GL_n(\mathbb{R})$ et $\delta = \det A$. Écrivons $A = T D_n(\delta) T'$, avec $T, T' \in SL_n(\mathbb{R})$. D'après le point 2, il existe des chemins continus $\gamma$ et $\gamma'$ de $SL_n(\mathbb{R})$ joignant $T$ et $T'$ à $I_n$. Notons $s = \pm 1$ le signe de $\delta$. Alors
$$t \mapsto \gamma(t)\, D_n\big((1-t)\delta + ts\big)\, \gamma'(t)$$
est un chemin continu de $A$ à $D_n(s)$. Son déterminant $(1 - t)\delta + ts$ a constamment le signe de $\delta$ : le chemin reste dans $GL_n^+$ si $\delta > 0$, dans $GL_n^-$ si $\delta < 0$. Ainsi, tout élément de $GL_n^+$ est relié à $I_n$ et tout élément de $GL_n^-$ est relié à $D_n(-1)$. $\blacksquare$`,
        tips: [
          r`Le cas « $a_{11} \neq 0$ et tous les autres coefficients de la colonne sont nuls » est celui que l'on oublie : diviser la ligne par $a_{11}$ serait une dilatation, donc interdit.`,
          r`Savoir dire combien de transvections suffisent (de l'ordre de $n^2$) et pourquoi le même algorithme inverse une matrice.`,
          r`Prolongements attendus : $D(GL_n(K)) = SL_n(K)$, centre de $GL_n(K)$, connexité de $GL_n(\mathbb{C})$ (ici $\mathbb{C}^*$ est connexe par arcs). À l'interne, les composantes connexes ne sont pas au programme : énoncer le point 3 en disant que les deux ouverts $GL_n^+$ et $GL_n^-$ sont connexes par arcs et que leur réunion n'est pas connexe.`
        ]
      },
      {
        title: r`Formes linéaires sur $\mathcal{M}_n(K)$ : hyperplans, trace et commutateurs`,
        lessons: agregLecons([106, 159], [111, 123, 313]),
        statement: r`Soit $K$ un corps commutatif et $n \geq 1$. Pour $A \in \mathcal{M}_n(K)$, on note $f_A : M \mapsto \operatorname{tr}(AM)$.
**1.** L'application $A \mapsto f_A$ est un isomorphisme de $\mathcal{M}_n(K)$ sur son dual.
**2.** Si $n \geq 2$, tout hyperplan de $\mathcal{M}_n(K)$ contient une matrice inversible.
**3.** Une forme linéaire $f$ sur $\mathcal{M}_n(K)$ vérifie $f(XY) = f(YX)$ pour toutes $X, Y$ si et seulement si elle est proportionnelle à la trace.
**4.** Le sous-espace engendré par les commutateurs $XY - YX$ est l'hyperplan des matrices de trace nulle.`,
        proof: r`:::idee
Toute forme linéaire sur $\mathcal{M}_n(K)$ s'écrit $M \mapsto \operatorname{tr}(AM)$. Chaque question sur une forme ou un hyperplan devient alors une question sur la matrice $A$, que l'on simplifie par équivalence.
:::

**Étape 1 : l'isomorphisme (point 1).** L'application est linéaire entre deux espaces de même dimension $n^2$ : il suffit de montrer qu'elle est injective. Soit $A = (a_{ij})$ telle que $f_A = 0$. Pour tous $i, j$, la matrice $AE_{ij}$ a pour seule colonne éventuellement non nulle la $j$-ième, égale à la $i$-ième colonne de $A$. Donc $0 = f_A(E_{ij}) = \operatorname{tr}(AE_{ij}) = a_{ji}$, et $A = 0$.

**Étape 2 : trouver une matrice inversible dans un hyperplan (point 2).** Soit $\mathcal{H}$ un hyperplan de $\mathcal{M}_n(K)$. D'après le point 1, il existe $A \neq 0$ telle que $\mathcal{H} = \ker f_A$. Soit $r \geq 1$ le rang de $A$. Il existe $P, Q \in GL_n(K)$ telles que $A = PJ_rQ$, avec $J_r = \begin{pmatrix} I_r & 0 \\ 0 & 0 \end{pmatrix}$. Pour toute matrice $M$,
$$f_A(M) = \operatorname{tr}(PJ_rQM) = \operatorname{tr}(J_r\,QMP).$$
Il suffit donc de trouver $N$ inversible telle que $\operatorname{tr}(J_rN) = 0$, puis de poser $M = Q^{-1}NP^{-1}$.

Prenons pour $N$ la matrice de la permutation circulaire $e_1 \mapsto e_2 \mapsto \dots \mapsto e_n \mapsto e_1$. Elle est inversible et, **comme $n \geq 2$**, ses coefficients diagonaux sont nuls. Or $\operatorname{tr}(J_rN)$ est la somme des $r$ premiers coefficients diagonaux de $N$ : elle est nulle. Donc $M$ est inversible et appartient à $\mathcal{H}$.

**Étape 3 : les formes qui ignorent l'ordre du produit (point 3).** La trace vérifie $\operatorname{tr}(XY) = \operatorname{tr}(YX)$, donc ses multiples conviennent. Réciproquement, soit $f = f_A$ telle que $f(XY) = f(YX)$ pour toutes $X, Y$. Alors
$$\operatorname{tr}(AXY) = \operatorname{tr}(AYX) = \operatorname{tr}(XAY), \qquad \text{donc} \qquad f_{AX - XA}(Y) = 0 \text{ pour toute } Y.$$
Par injectivité, $AX = XA$ pour toute $X \in \mathcal{M}_n(K)$.

Appliquons cela à $X = E_{ij}$ : la matrice $AE_{ij}$ a pour $j$-ième colonne la $i$-ième colonne de $A$, et la matrice $E_{ij}A$ a pour $i$-ième ligne la $j$-ième ligne de $A$, les autres coefficients étant nuls. En comparant les coefficients d'indices $(k, j)$ avec $k \neq i$, on obtient $a_{ki} = 0$ ; en comparant ceux d'indices $(i, j)$, on obtient $a_{ii} = a_{jj}$. Donc $A = \lambda I_n$ et $f = \lambda \operatorname{tr}$.

**Étape 4 : conclure par dualité (point 4).** Soit $\mathcal{C}$ le sous-espace engendré par les commutateurs. Une forme linéaire $f$ appartient à $\mathcal{C}^\perp$ si et seulement si $f(XY) = f(YX)$ pour toutes $X, Y$. D'après le point 3, $\mathcal{C}^\perp = K \operatorname{tr}$, qui est de dimension $1$ car la trace n'est pas nulle ($\operatorname{tr} E_{11} = 1$). Par dualité en dimension finie,
$$\mathcal{C} = (\mathcal{C}^\perp)^\circ = \ker(\operatorname{tr}),$$
ce qui est le résultat annoncé. $\blacksquare$`,
        tips: [
          r`Pour $n = 1$, le point 2 est faux : l'unique hyperplan de $K$ est $\{0\}$. Dire où sert l'hypothèse $n \geq 2$.`,
          r`Question naturelle : décrire les formes invariantes par conjugaison, $f(PMP^{-1}) = f(M)$. Réponse : les multiples de la trace, car $A$ commute alors avec tout $GL_n(K)$, donc avec les $I_n + E_{ij}$, $i \neq j$.`,
          r`Savoir donner une démonstration directe du point 4 : $E_{ij} = [E_{ii}, E_{ij}]$ pour $i \neq j$ et $E_{ii} - E_{jj} = [E_{ij}, E_{ji}]$.`
        ]
      },
      {
        title: r`Sous-espaces de dimension finie de fonctions, stables par translation`,
        lessons: agregLecons([148, 149, 159, 221], [110, 111]),
        statement: r`**1. Lemme.** Soit $V$ un $K$-espace vectoriel de dimension $n \geq 1$ et $\mathcal{A} \subset V^*$ tel que seul $0 \in V$ annule toutes les formes de $\mathcal{A}$. Alors $\mathcal{A}$ contient une base de $V^*$. En particulier, des fonctions $f_1, \dots, f_n$ d'un ensemble $X$ dans $K$ sont linéairement indépendantes si et seulement s'il existe $x_1, \dots, x_n \in X$ tels que $\det(f_i(x_j)) \neq 0$.
**2. Théorème.** Soit $V$ un sous-espace de dimension $n \geq 1$ de $\mathcal{C}^0(\mathbb{R}, \mathbb{C})$, stable par toutes les translations $\tau_a : f \mapsto f(\cdot + a)$, $a \in \mathbb{R}$. Alors $V$ est l'espace des solutions d'une équation différentielle linéaire homogène d'ordre $n$ à coefficients constants.`,
        proof: r`:::idee
Un sous-espace stable par translation est stable par dérivation, à condition de savoir que ses fonctions sont dérivables. On gagne cette régularité en intégrant, grâce à une base du dual formée d'intégrales. Cayley-Hamilton donne ensuite l'équation différentielle.
:::

**Étape 1 : le lemme.** Soit $W = \operatorname{Vect}(\mathcal{A}) \subset V^*$. L'hypothèse dit que $W^\circ = \{0\}$. Or $\dim W^\circ = n - \dim W$, donc $\dim W = n$ et $W = V^*$. De la partie génératrice $\mathcal{A}$, on extrait une base de $V^*$.

*Cas des fonctions.* Si $\det(f_i(x_j)) \neq 0$, une relation $\sum_i \lambda_i f_i = 0$, évaluée en $x_1, \dots, x_n$, donne une relation entre les lignes d'une matrice inversible, donc les $\lambda_i$ sont nuls.

Réciproquement, supposons $(f_i)$ libre et posons $V = \operatorname{Vect}(f_1, \dots, f_n)$. Une fonction de $V$ nulle en tout point est nulle : le lemme s'applique aux évaluations $\delta_x : f \mapsto f(x)$, $x \in X$. Il existe $x_1, \dots, x_n$ tels que $(\delta_{x_1}, \dots, \delta_{x_n})$ soit une base de $V^*$. Or $\delta_{x_j} = \sum_i f_i(x_j) f_i^*$ : la matrice $(f_i(x_j))$ est la matrice de cette base dans la base duale $(f_i^*)$. Elle est inversible.

**Étape 2 : les fonctions de $V$ sont de classe $\mathcal{C}^1$.** Soit $(f_1, \dots, f_n)$ une base de $V$. Par stabilité, il existe pour chaque $a \in \mathbb{R}$ une matrice $M(a) = (m_{ij}(a))$ telle que
$$f_i(x + a) = \sum_{j=1}^n m_{ij}(a) f_j(x) \qquad (x \in \mathbb{R},\ 1 \leq i \leq n). \qquad (1)$$
Considérons sur $V$ les formes linéaires $L_u : f \mapsto \int_0^u f(x)\,\mathrm{d}x$, pour $u \in \mathbb{R}$. Si $L_u(f) = 0$ pour tout $u$, alors, en dérivant par rapport à $u$, $f = 0$ (**c'est ici que sert la continuité de $f$**). D'après le lemme, il existe $u_1, \dots, u_n$ tels que $(L_{u_1}, \dots, L_{u_n})$ soit une base de $V^*$, et, comme à l'étape 1, la matrice $\Phi = (L_{u_k}(f_j))_{j,k}$ est inversible.

En intégrant $(1)$ entre $0$ et $u_k$,
$$G_{ik}(a) := \int_a^{a + u_k} f_i(x)\,\mathrm{d}x = \sum_{j=1}^n m_{ij}(a)\,L_{u_k}(f_j), \qquad \text{c'est-à-dire} \qquad G(a) = M(a)\Phi.$$
Les coefficients de $G$ sont de classe $\mathcal{C}^1$, car les $f_i$ sont continues. Donc $M = G\Phi^{-1}$ est de classe $\mathcal{C}^1$. En prenant $x = 0$ dans $(1)$, $f_i(a) = \sum_j m_{ij}(a)f_j(0)$ : les $f_i$, donc toutes les fonctions de $V$, sont de classe $\mathcal{C}^1$.

**Étape 3 : $V$ est stable par dérivation.** En dérivant $(1)$ par rapport à $a$ en $a = 0$, on obtient $f_i' = \sum_j m_{ij}'(0)f_j \in V$. Donc la dérivation $D : f \mapsto f'$ est un endomorphisme de $V$. En particulier, par récurrence, $V \subset \mathcal{C}^\infty(\mathbb{R}, \mathbb{C})$.

**Étape 4 : conclusion.** Soit $\chi = X^n + c_{n-1}X^{n-1} + \dots + c_0$ le polynôme caractéristique de $D \in \mathcal{L}(V)$. D'après le théorème de Cayley-Hamilton, $\chi(D) = 0$ : toute $f \in V$ vérifie
$$f^{(n)} + c_{n-1}f^{(n-1)} + \dots + c_0 f = 0.$$
L'espace des solutions de cette équation est de dimension $n$ (théorème de Cauchy linéaire) et il contient $V$, de dimension $n$. Il lui est donc égal. $\blacksquare$`,
        tips: [
          r`Réciproque immédiate, à signaler : l'espace des solutions d'une telle équation est stable par translation. Ses éléments sont les combinaisons de fonctions $x \mapsto x^k e^{\lambda x}$.`,
          r`Le lemme sert deux fois, avec les évaluations puis avec les intégrales : c'est lui qui justifie la place du développement dans une leçon sur la dualité.`,
          r`Exemple à donner : l'espace engendré par $\cos$ et $\sin$ est stable par translation, avec $M(a)$ matrice de rotation et l'équation $f'' + f = 0$.`
        ]
      },
      {
        title: r`Forme échelonnée réduite : les orbites de $GL_p(K)$ agissant à gauche sur $\mathcal{M}_{p,q}(K)$`,
        lessons: agregLecons([101, 148, 162], [113, 114, 133, 313, 315]),
        statement: r`Le groupe $GL_p(K)$ agit sur $\mathcal{M}_{p,q}(K)$ par $P \cdot A = PA$.
**1.** Chaque orbite contient une et une seule matrice échelonnée réduite.
**2.** Pour $A, B \in \mathcal{M}_{p,q}(K)$, les conditions suivantes sont équivalentes : $A$ et $B$ sont dans la même orbite ; $\ker A = \ker B$ ; les lignes de $A$ et celles de $B$ engendrent le même sous-espace de $K^q$.
**3.** Tout sous-espace de dimension $r$ de $K^q$ est engendré par les lignes d'une unique matrice échelonnée réduite de taille $r \times q$ sans ligne nulle.`,
        proof: r`:::idee
Les opérations sur les lignes conservent les relations entre les colonnes, donc le noyau. Une matrice échelonnée réduite est entièrement déterminée par ces relations : elle est donc unique dans son orbite.
:::

Une matrice $R = (r_{ij})$ est échelonnée réduite s'il existe $j_1 < \dots < j_r$ tels que : pour $i \leq r$, $r_{ij} = 0$ si $j < j_i$, et la colonne $j_i$ de $R$ est le vecteur $\varepsilon_i$ de la base canonique de $K^p$ ; pour $i > r$, la ligne $i$ est nulle.

**Étape 1 : existence.** Les opérations élémentaires sur les lignes sont des multiplications à gauche par des matrices inversibles : elles conservent l'orbite. Si $A = 0$, il n'y a rien à faire. Sinon, soit $j_1$ l'indice de la première colonne non nulle. Par un échange de lignes et une division, on obtient un coefficient $1$ en position $(1, j_1)$, puis on annule les autres coefficients de cette colonne à l'aide de la ligne $1$.

On recommence avec la matrice formée des lignes $2$ à $p$, dont les $j_1$ premières colonnes sont nulles : le pivot suivant est dans une colonne $j_2 > j_1$.

On l'utilise pour annuler tous les autres coefficients de sa colonne, y compris au-dessus ; cela ne modifie ni les colonnes d'indice inférieur à $j_2$, ni les pivots déjà obtenus, car la ligne $2$ est nulle avant la colonne $j_2$. Le procédé s'arrête quand les lignes restantes sont nulles ou épuisées.

**Étape 2 : unicité, $R$ est déterminée par son noyau.** Soit $R$ échelonnée réduite, de colonnes $C_1, \dots, C_q$. Soit $j \in \{1, \dots, q\}$ et $k$ le nombre de pivots $j_i$ strictement inférieurs à $j$.
• Si $j$ n'est pas un pivot, la ligne $i$ a un coefficient nul en colonne $j$ dès que $i > k$ (car $j < j_i$ ou la ligne est nulle). Donc $C_j \in \operatorname{Vect}(\varepsilon_1, \dots, \varepsilon_k) = \operatorname{Vect}(C_{j_1}, \dots, C_{j_k})$, et
$$C_j = \sum_{i=1}^k r_{ij} C_{j_i}. \qquad (1)$$
• Si $j = j_{k+1}$ est un pivot, les colonnes précédentes ont toutes leur $(k+1)$-ième coordonnée nulle, alors que $C_j = \varepsilon_{k+1}$. Donc $C_j \notin \operatorname{Vect}(C_1, \dots, C_{j-1})$.

Ainsi, les pivots sont exactement les indices $j$ tels que $C_j \notin \operatorname{Vect}(C_1, \dots, C_{j-1})$. Or $\ker R = \{x \in K^q : \sum_j x_jC_j = 0\}$ est l'ensemble des relations linéaires entre les colonnes : il détermine donc les pivots. Pour $j$ non pivot, il détermine aussi les coefficients de la relation $(1)$, qui sont uniques puisque $C_{j_1}, \dots, C_{j_k}$ sont indépendantes. Finalement, $\ker R$ détermine $R$.

**Étape 3 : une seule forme réduite par orbite (point 1).** Si $R$ et $R'$ sont deux matrices échelonnées réduites de la même orbite, $R' = PR$ avec $P$ inversible, donc $\ker R' = \ker R$ et $R' = R$.

**Étape 4 : orbites, noyaux et lignes (point 2).** Si $B = PA$ avec $P$ inversible, alors $\ker A = \ker B$.

Réciproquement, supposons $\ker A = \ker B$ et soit $R_A$, $R_B$ les matrices échelonnées réduites de leurs orbites. Elles ont le même noyau, donc sont égales : $A$ et $B$ sont dans la même orbite.

Enfin, notons $\mathcal{L}(A) \subset K^q$ le sous-espace engendré par les lignes, vues comme formes linéaires sur $K^q$. Alors $\ker A = \mathcal{L}(A)^\circ$ et, en dimension finie, $\mathcal{L}(A) = (\ker A)^\perp$ : l'égalité des noyaux équivaut à celle des espaces engendrés par les lignes.

**Étape 5 : les sous-espaces de $K^q$ (point 3).** Soit $F$ un sous-espace de dimension $r$ et $A \in \mathcal{M}_{r,q}(K)$ dont les lignes forment une base de $F$. La matrice échelonnée réduite de son orbite a le même espace de lignes $F$ et le même rang $r$, donc aucune ligne nulle. Si une autre matrice échelonnée réduite de taille $r \times q$ convient, elle a le même espace de lignes, donc le même noyau, et elle est égale à la première. $\blacksquare$`,
        tips: [
          r`Une phrase résume la preuve d'unicité : les opérations sur les lignes conservent les relations entre les colonnes.`,
          r`Application : compter les sous-espaces de dimension $2$ de $\mathbb{F}_q^4$ selon les positions des pivots. On trouve $q^4 + q^3 + 2q^2 + q + 1$, soit $35$ pour $q = 2$.`,
          r`Comparer avec l'action de $GL_p(K) \times GL_q(K)$ par équivalence, dont les orbites sont en nombre fini (une par rang), alors qu'ici il y en a autant que de sous-espaces de dimension au plus $p$ de $K^q$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $\varphi_1, \dots, \varphi_p$ sont des formes linéaires non nulles sur un espace de dimension $n \geq p$, alors $\dim \bigcap_i \ker \varphi_i = n - p$.`, v: false, a: r`La dimension vaut $n - \operatorname{rg}(\varphi_1, \dots, \varphi_p)$. Avec $\varphi_2 = 2\varphi_1$, l'intersection est de dimension $n - 1$. On a seulement l'inégalité $\geq n - p$.` },
      { q: r`Dans un espace de dimension infinie, les formes coordonnées associées à une base forment une base du dual.`, v: false, a: r`Elles sont libres, mais n'engendrent pas le dual. Une combinaison linéaire finie de formes coordonnées est nulle sur tous les vecteurs de base sauf un nombre fini. La forme qui vaut $1$ sur chaque vecteur de base n'en est donc pas une.` },
      { q: r`Si $A, B \in \mathcal{M}_n(\mathbb{R})$ commutent, alors $\det(A^2 + B^2) \geq 0$.`, v: true, a: r`Comme $AB = BA$, $A^2 + B^2 = (A + iB)(A - iB)$. Les coefficients de $A - iB$ sont conjugués de ceux de $A + iB$, donc $\det(A^2 + B^2) = |\det(A + iB)|^2 \geq 0$. Sans la commutation, l'énoncé est faux en général.` },
      { q: r`Pour $A \in \mathcal{M}_{p,n}(\mathbb{R})$, $\operatorname{rg}(A^{\mathsf T}A) = \operatorname{rg}(A)$.`, v: true, a: r`Si $A^{\mathsf T}AX = 0$, alors $\|AX\|^2 = X^{\mathsf T}A^{\mathsf T}AX = 0$, donc $AX = 0$ : les noyaux sont égaux, et le théorème du rang conclut. Sur $\mathbb{C}$, c'est faux avec la transposée : pour $A = \begin{pmatrix} 1 \\ i \end{pmatrix}$, $A^{\mathsf T}A = 0$.` },
      { q: r`Deux transvections de $\mathbb{R}^2$ sont toujours conjuguées dans $SL_2(\mathbb{R})$.`, v: false, a: r`Supposons $PT_{12}(1) = T_{12}(-1)P$ avec $P = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. Alors $PE_{12} = -E_{12}P$, ce qui donne $c = 0$ et $a = -d$, d'où $\det P = -a^2 < 0$. Elles sont conjuguées dans $GL_2(\mathbb{R})$, par $\operatorname{diag}(1, -1)$.` },
      { q: r`Le groupe $GL_n(\mathbb{R})$ est engendré par les transvections.`, v: false, a: r`Une transvection est de déterminant $1$, donc le groupe engendré par les transvections est contenu dans $SL_n(\mathbb{R})$ (il lui est égal). Il faut ajouter les dilatations.` },
      { q: r`Soit $A \in \mathcal{M}_{p,q}(\mathbb{Q})$. Si le système $AX = 0$ a une solution non nulle dans $\mathbb{C}^q$, il en a une dans $\mathbb{Z}^q$.`, v: true, a: r`Le rang de $A$ est le même sur $\mathbb{Q}$ et sur $\mathbb{C}$ (le pivot de Gauss se fait dans $\mathbb{Q}$). Donc $\operatorname{rg} A < q$ et le noyau de $A$ dans $\mathbb{Q}^q$ n'est pas nul. On multiplie une solution rationnelle par un dénominateur commun.` }
    ],
    traps: [
      r`Déduire de l'existence de $p$ équations que le sous-espace est de dimension $n - p$, sans vérifier que les formes sont **indépendantes**.`,
      r`Confondre le déterminant d'une famille de vecteurs dans une base et celui d'un endomorphisme : seul le second est indépendant de la base.`,
      r`Effectuer « en même temps » $L_1 \leftarrow L_1 + L_2$ et $L_2 \leftarrow L_2 + L_1$ : les opérations se font l'une après l'autre. De même, $L_i \leftarrow \lambda L_i + \mu L_j$ multiplie le déterminant par $\lambda$.`,
      r`Lire une base de l'image d'une matrice sur les colonnes de sa forme échelonnée : il faut revenir aux colonnes de la matrice **de départ**.`,
      r`Affirmer qu'un espace est canoniquement isomorphe à son dual. C'est vrai pour le bidual ; pour le dual, l'isomorphisme dépend d'un choix (base, produit scalaire).`
    ],
    juryQuestions: [
      { q: r`La forme $e_1^*$ dépend-elle seulement de $e_1$ ?`, a: r`Non. Dans $\mathbb{R}^2$, pour la base $(e_1, e_2)$, $e_1^*(x, y) = x$. Pour la base $(e_1, e_1 + e_2)$, $(x, y) = (x - y)e_1 + y(e_1 + e_2)$, donc la première forme coordonnée est $(x, y) \mapsto x - y$.` },
      { q: r`Quel est le centre de $GL(E)$ ?`, a: r`Les homothéties de rapport non nul. Soit $g$ dans le centre et $x \neq 0$. Si $\dim E \geq 2$, on choisit une transvection $u = \mathrm{id} + f(\cdot)x$ avec $f(x) = 0$ et $f \neq 0$. Comme $g$ commute avec $u$, il laisse stable $\operatorname{Im}(u - \mathrm{id}) = Kx$. Donc $g$ laisse stables toutes les droites : c'est une homothétie. En dimension $1$, tout est homothétie.` },
      { q: r`Pourquoi l'espace des formes $n$-linéaires alternées est-il de dimension $1$ ?`, a: r`On développe $f(x_1, \dots, x_n)$ dans une base. Les termes à indices répétés sont nuls, et les autres se ramènent à $f(e_1, \dots, e_n)$ par antisymétrie : $f(x_1, \dots, x_n) = f(e_1, \dots, e_n) \sum_\sigma \varepsilon(\sigma) \prod_j e_{\sigma(j)}^*(x_j)$. La dimension est donc au plus $1$. Il reste à vérifier que la somme de droite est bien alternée et non nulle, ce qui utilise le morphisme signature.` },
      { q: r`Combien $GL_n(\mathbb{F}_q)$ a-t-il d'éléments ?`, a: r`Autant que $\mathbb{F}_q^n$ a de bases. On choisit $C_1 \neq 0$ : $q^n - 1$ choix. Puis $C_2 \notin \operatorname{Vect}(C_1)$ : $q^n - q$ choix, et ainsi de suite. On obtient $\prod_{i=0}^{n-1}(q^n - q^i)$. Par exemple, $|GL_2(\mathbb{F}_3)| = 8 \times 6 = 48$.` },
      { q: r`Quand une matrice à coefficients entiers a-t-elle un inverse à coefficients entiers ?`, a: r`Si et seulement si son déterminant vaut $\pm 1$. Si $AB = I_n$ avec $A$ et $B$ entières, $\det A \det B = 1$ dans $\mathbb{Z}$. Réciproquement, $A^{-1} = \det(A)^{-1}\operatorname{com}(A)^{\mathsf T}$ est entière si $\det A = \pm 1$.` },
      { q: r`Quelle est la différentielle du déterminant en $I_n$ ? Et en une matrice de rang $n - 2$ ?`, a: r`En $I_n$, c'est la trace : $\det(I_n + H) = 1 + \operatorname{tr} H + o(\|H\|)$. En général, c'est $H \mapsto \operatorname{tr}(\operatorname{com}(A)^{\mathsf T}H)$. Si $\operatorname{rg} A \leq n - 2$, tous les mineurs d'ordre $n - 1$ sont nuls, donc $\operatorname{com}(A) = 0$ et la différentielle est nulle.` }
    ],
    recap: [
      r`$A$ est de rang $r$ si et seulement si $A = PJ_rQ$ avec $P$ et $Q$ inversibles : le rang est le seul invariant de l'équivalence.`,
      r`$\dim F^\perp = \dim E - \dim F$, et $\dim \bigcap_i \ker \varphi_i = n - \operatorname{rg}(\varphi_1, \dots, \varphi_p)$.`,
      r`Si $P$ est la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$, celle des bases duales est $(P^{-1})^{\mathsf T}$.`,
      r`$\ker u^{\mathsf T} = (\operatorname{Im} u)^\perp$, $\operatorname{Im} u^{\mathsf T} = (\ker u)^\perp$ et $\operatorname{rg} u^{\mathsf T} = \operatorname{rg} u$.`,
      r`Les formes $n$-linéaires alternées sur un espace de dimension $n$ forment une droite ; c'est ce qui définit le déterminant.`,
      r`$A\operatorname{com}(A)^{\mathsf T} = \det(A)I_n$, et la différentielle de $\det$ en $A$ est $H \mapsto \operatorname{tr}(\operatorname{com}(A)^{\mathsf T}H)$.`,
      r`$T_{ij}(\lambda)$ agit sur les lignes à gauche, sur les colonnes à droite. Les transvections engendrent $SL(E)$.`,
      r`$D(GL_n(K)) = SL_n(K)$ sauf pour $GL_2(\mathbb{F}_2)$ ; $|GL_n(\mathbb{F}_q)| = \prod_{i=0}^{n-1}(q^n - q^i)$.`
    ],
    flashcards: [
      { q: r`Matrice de passage entre bases duales ?`, a: r`Si $P$ est la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$, celle de $\mathcal{B}^*$ à $\mathcal{B}'^*$ est $(P^{-1})^{\mathsf T}$.` },
      { q: r`Dimension de $\bigcap_{i=1}^p \ker \varphi_i$ ?`, a: r`$n - \operatorname{rg}(\varphi_1, \dots, \varphi_p)$, où $n$ est la dimension de l'espace.` },
      { q: r`Noyau et image de la transposée ?`, a: r`$\ker u^{\mathsf T} = (\operatorname{Im} u)^\perp$ et $\operatorname{Im} u^{\mathsf T} = (\ker u)^\perp$.` },
      { q: r`Déterminant de $\mathrm{id} + f(\cdot)a$ ?`, a: r`$1 + f(a)$. L'application est une transvection si $f(a) = 0$ (avec $f$ et $a$ non nuls), une dilatation si $f(a) \notin \{0, -1\}$ et n'est pas inversible si $f(a) = -1$.` },
      { q: r`Effet de $T_{ij}(\lambda)$ à gauche, puis à droite ?`, a: r`À gauche : $L_i \leftarrow L_i + \lambda L_j$. À droite : $C_j \leftarrow C_j + \lambda C_i$.` },
      { q: r`Générateurs de $SL(E)$ et de $GL(E)$ ?`, a: r`Les transvections engendrent $SL(E)$ ; il suffit d'ajouter les dilatations pour engendrer $GL(E)$.` },
      { q: r`Groupe dérivé de $GL_n(K)$ ?`, a: r`$SL_n(K)$, sauf pour $n = 2$ et $K = \mathbb{F}_2$, où $GL_2(\mathbb{F}_2) \simeq \mathfrak{S}_3$ a un groupe dérivé d'ordre $3$.` },
      { q: r`Distance à un sous-espace par les déterminants de Gram ?`, a: r`$d(x, F)^2 = \dfrac{G(x_1, \dots, x_p, x)}{G(x_1, \dots, x_p)}$ où $(x_1, \dots, x_p)$ est une base de $F$.` },
      { q: r`Quand deux matrices $p \times q$ ont-elles le même noyau ?`, a: r`Si et seulement si $B = PA$ avec $P \in GL_p(K)$, c'est-à-dire si elles ont la même forme échelonnée réduite.` },
      { q: r`Formes linéaires sur $\mathcal{M}_n(K)$ ?`, a: r`Ce sont les applications $M \mapsto \operatorname{tr}(AM)$, avec $A$ unique.` }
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
    X(1, 1, 'Trois formes liées', 'Utiliser l\'orthogonalité',
      r`Dans $\mathbb{R}^5$, on considère les formes linéaires $\varphi_1 = x_1 + x_2$, $\varphi_2 = x_2 + x_3$ et $\varphi_3 = x_1 - x_3$. Quelle est la dimension de $\ker \varphi_1 \cap \ker \varphi_2 \cap \ker \varphi_3$ ?`, '3',
      r`Le nombre de formes ne suffit pas : cherchez une relation entre elles.`,
      r`Calculez $\varphi_1 - \varphi_2$.`,
      r`$\varphi_3 = \varphi_1 - \varphi_2$, et $\varphi_1$, $\varphi_2$ ne sont pas proportionnelles : le rang des trois formes est $2$. La dimension de l'intersection est $5 - 2 =$ **3**.`),
    Q(2, 1, 'Multiplication à gauche ou à droite', 'Relier matrices élémentaires et opérations',
      r`Soit $A \in \mathcal{M}_3(K)$ et $T = I_3 + 3E_{12}$. Quel est l'effet du passage de $A$ à $AT$ ?`,
      [r`$C_2 \leftarrow C_2 + 3C_1$`, r`$C_1 \leftarrow C_1 + 3C_2$`, r`$L_1 \leftarrow L_1 + 3L_2$`, r`$L_2 \leftarrow L_2 + 3L_1$`], 0,
      r`Une multiplication à droite combine les colonnes de $A$.`,
      r`Écrivez $AT = A + 3AE_{12}$ : quelle colonne de $AE_{12}$ n'est pas nulle ?`,
      r`$AT = A + 3AE_{12}$. La matrice $AE_{12}$ a pour deuxième colonne la première colonne de $A$, et des zéros ailleurs. L'opération est donc $C_2 \leftarrow C_2 + 3C_1$. À gauche, $TA$ correspondrait à $L_1 \leftarrow L_1 + 3L_2$.`),
    X(3, 1, 'Déterminant et homothétie', 'Appliquer les propriétés du déterminant',
      r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ telle que $\det A = 4$. Calculez $\det(-2A^{-1})$.`, '-2',
      r`Le déterminant n'est pas linéaire : combien de colonnes sont multipliées par $-2$ ?`,
      r`$\det(\lambda M) = \lambda^3 \det M$ pour $M \in \mathcal{M}_3(\mathbb{R})$.`,
      r`$\det(-2A^{-1}) = (-2)^3 \times \dfrac{1}{4} = -\dfrac{8}{4} =$ **-2**.`),
    X(4, 2, 'Une forme coordonnée', 'Déterminer une base duale',
      r`Soit $(e_1, e_2, e_3)$ la base de $\mathbb{R}^3$ formée de $e_1 = (1, 1, 0)$, $e_2 = (0, 1, 1)$ et $e_3 = (1, 0, 1)$. Calculez $e_1^*(5, 2, 1)$.`, '3',
      r`$e_1^*(v)$ est la première coordonnée de $v$ dans la base $(e_1, e_2, e_3)$, pas dans la base canonique.`,
      r`Résolvez $a e_1 + b e_2 + c e_3 = (5, 2, 1)$, c'est-à-dire $a + c = 5$, $a + b = 2$, $b + c = 1$.`,
      r`On ajoute les deux premières équations et on retranche la troisième : $2a = 5 + 2 - 1 = 6$, donc $a = 3$ (puis $b = -1$ et $c = 2$). Plus généralement, $e_1^*(x, y, z) = \frac{x + y - z}{2}$. Ainsi $e_1^*(5, 2, 1) =$ **3**.`),
    X(5, 2, 'Déterminant à trois diagonales', 'Calculer un déterminant par récurrence',
      r`Soit $D_n$ le déterminant de la matrice de taille $n$ dont les coefficients diagonaux valent $3$, ceux juste au-dessus de la diagonale valent $1$, ceux juste au-dessous valent $2$, et les autres $0$. Calculez $D_6$.`, '127',
      r`Développez selon la dernière ligne pour obtenir une relation entre $D_n$, $D_{n-1}$ et $D_{n-2}$.`,
      r`La relation est $D_n = 3D_{n-1} - 2D_{n-2}$, avec $D_1 = 3$ et $D_2 = 7$.`,
      r`En développant selon la dernière ligne, puis la dernière colonne, $D_n = 3D_{n-1} - 2 \times 1 \times D_{n-2}$. L'équation caractéristique $x^2 - 3x + 2 = 0$ a pour racines $1$ et $2$. Avec $D_1 = 3$ et $D_2 = 7$, on trouve $D_n = 2^{n+1} - 1$, donc $D_6 = 2^7 - 1 =$ **127**.`),
    Q(6, 2, 'Reconnaître une transvection', 'Distinguer transvections et dilatations',
      r`Laquelle de ces matrices est celle d'une transvection de $\mathbb{R}^2$ ?`,
      [r`$\begin{pmatrix} 3 & 4 \\ -1 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$`], 0,
      r`Une transvection fixe tous les points d'une droite et son déterminant vaut $1$.`,
      r`En dimension $2$, cherchez une matrice différente de $I_2$, de trace $2$ et de déterminant $1$.`,
      r`Pour $A = \begin{pmatrix} 3 & 4 \\ -1 & -1 \end{pmatrix}$ : $\det A = -3 + 4 = 1$ et $\operatorname{tr} A = 2$, donc $\chi_A = (X - 1)^2$ avec $A \neq I_2$. On a $A - I_2 = \begin{pmatrix} 2 & 4 \\ -1 & -2 \end{pmatrix}$, de rang $1$ et de carré nul : c'est une transvection. La matrice $\operatorname{diag}(1, -1)$ est celle d'une réflexion, c'est-à-dire d'une dilatation de rapport $-1$. Les matrices $\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$ et $\operatorname{diag}\big(2, \frac{1}{2}\big)$ ont un déterminant égal à $1$, mais n'admettent pas $1$ pour valeur propre.`),
    X(7, 3, 'Une formule d\'intégration exacte', 'Exploiter une base du dual',
      r`Il existe des réels $\alpha, \beta, \gamma$ uniques tels que, pour tout $P \in \mathbb{R}_2[X]$, $\displaystyle\int_0^1 P(t)\,\mathrm{d}t = \alpha P(-1) + \beta P(0) + \gamma P(1)$. Donnez $\beta$ sous forme de fraction irréductible.`, '2/3',
      r`Les trois évaluations forment une base du dual de $\mathbb{R}_2[X]$. Quelle est la base antéduale ?`,
      r`$\beta$ est la valeur de l'intégrale sur le polynôme qui vaut $1$ en $0$ et s'annule en $\pm 1$.`,
      r`Le polynôme de la base antéduale associé à l'évaluation en $0$ est $1 - X^2$. En appliquant la formule à ce polynôme, $\beta = \displaystyle\int_0^1 (1 - t^2)\,\mathrm{d}t = 1 - \frac{1}{3} =$ **2/3**. (On trouve aussi $\alpha = -\frac{1}{12}$ et $\gamma = \frac{5}{12}$.)`),
    X(8, 3, 'Matrices de rang 1 sur un corps fini', 'Dénombrer en algèbre linéaire',
      r`Combien y a-t-il de matrices de rang $1$ dans $\mathcal{M}_{2,3}(\mathbb{F}_3)$ ?`, '104',
      r`Une matrice de rang $1$ s'écrit $XY^{\mathsf T}$ avec $X$ et $Y$ deux colonnes non nulles.`,
      r`Combien de couples $(X, Y)$ donnent la même matrice ? Remplacez $X$ par $\lambda X$.`,
      r`Il y a $3^2 - 1 = 8$ choix pour $X \in \mathbb{F}_3^2$ et $3^3 - 1 = 26$ pour $Y \in \mathbb{F}_3^3$. Deux couples donnent la même matrice si et seulement s'ils sont de la forme $(X, Y)$ et $(\lambda X, \lambda^{-1}Y)$ avec $\lambda \in \mathbb{F}_3^*$, soit $2$ couples par matrice. On obtient $\frac{8 \times 26}{2} =$ **104**.`),
    Q(9, 3, 'Morphismes vers un groupe abélien', 'Utiliser une partie génératrice',
      r`Soit $n \geq 2$, $G$ un groupe abélien et $f : GL_n(\mathbb{R}) \to G$ un morphisme de groupes. Que peut-on affirmer dans tous les cas ?`,
      [r`$f(A)$ ne dépend que de $\det A$`, r`$f$ est constant`, r`$f(A)$ ne dépend que de $\operatorname{tr} A$`, r`$f(A) = \det(A)^k$ pour un entier $k$`], 0,
      r`Que vaut $f$ sur un commutateur $PQP^{-1}Q^{-1}$ ?`,
      r`Une transvection $T_{12}(\lambda)$ est un commutateur : conjuguez-la par une matrice diagonale.`,
      r`Avec $D = \operatorname{diag}(2, 1, \dots, 1)$, $DT_{12}(\lambda)D^{-1} = T_{12}(2\lambda)$, donc $T_{12}(\lambda) = DT_{12}(\lambda)D^{-1}T_{12}(\lambda)^{-1}$ est un commutateur, et de même pour tout $T_{ij}(\lambda)$. Comme $G$ est abélien, $f$ vaut l'élément neutre sur les transvections, donc sur $SL_n(\mathbb{R})$. Si $\det A = \det B$, alors $AB^{-1} \in SL_n(\mathbb{R})$ et $f(A) = f(B)$. En revanche, $f$ n'est pas toujours une puissance entière du déterminant : $A \mapsto |\det A|^{1/2}$ est un morphisme à valeurs dans $\mathbb{R}^*$.`),
    X(10, 4, 'Équation matricielle et rang', 'Utiliser le rang d\'une matrice',
      r`Soit $A \in \mathcal{M}_5(K)$ une matrice de rang $2$. Quelle est la dimension de $\{M \in \mathcal{M}_5(K) : AMA = 0\}$ ?`, '21',
      r`Ramenez-vous à $A = J_2$ à l'aide de matrices inversibles.`,
      r`Si $A = PJ_2Q$, alors $AMA = 0$ équivaut à $J_2(QMP)J_2 = 0$ : quels coefficients de $QMP$ doivent être nuls ?`,
      r`Écrivons $A = PJ_2Q$ avec $P, Q$ inversibles. Alors $AMA = PJ_2(QMP)J_2Q$, et $N = QMP$ décrit $\mathcal{M}_5(K)$ quand $M$ le décrit. La matrice $J_2NJ_2$ ne conserve de $N$ que le bloc $2 \times 2$ en haut à gauche : il doit être nul. La dimension est $25 - 4 =$ **21**.`),
    X(11, 4, 'Déterminant des écarts d\'indices', 'Calculer un déterminant par opérations élémentaires',
      r`Calculez le déterminant de la matrice $\big(|i - j|\big)_{1 \leq i, j \leq 5}$.`, '32',
      r`Deux lignes consécutives se ressemblent beaucoup : effectuez des différences.`,
      r`Après $L_i \leftarrow L_i - L_{i-1}$ pour $i$ de $5$ à $2$, les coefficients des lignes $2$ à $5$ valent $\pm 1$. Ajoutez ensuite la première colonne à toutes les autres.`,
      r`Pour $i \geq 2$, $|i - j| - |i - 1 - j|$ vaut $1$ si $j \leq i - 1$ et $-1$ si $j \geq i$. La ligne $1$ reste $(0, 1, 2, 3, 4)$. On ajoute la colonne $1$ (égale à $(0, 1, 1, 1, 1)$) aux colonnes $2$ à $5$ : la ligne $1$ ne change pas, et la ligne $i \geq 2$ devient $1$, puis $2$ pour $2 \leq j \leq i - 1$ et $0$ pour $j \geq i$. On développe selon la dernière colonne, dont le seul coefficient non nul est $4$ en ligne $1$ : $(-1)^{1 + 5} \times 4 \times \Delta$, où $\Delta$ est le déterminant triangulaire de coefficients diagonaux $1, 2, 2, 2$, soit $8$. Le résultat est $4 \times 8 =$ **32**.`),
    X(12, 4, 'Sous-espaces de dimension 2', 'Compter avec les formes échelonnées réduites',
      r`Combien y a-t-il de sous-espaces de dimension $2$ dans $\mathbb{F}_2^4$ ?`, '35',
      r`Comptez les familles libres de deux vecteurs, puis le nombre de bases d'un même plan.`,
      r`Il y a $(2^4 - 1)(2^4 - 2)$ couples libres, et chaque plan a $(2^2 - 1)(2^2 - 2)$ bases ordonnées.`,
      r`Le nombre de couples libres est $15 \times 14 = 210$. Un sous-espace de dimension $2$ sur $\mathbb{F}_2$ a $3 \times 2 = 6$ bases ordonnées. On obtient $\frac{210}{6} =$ **35**. Les formes échelonnées réduites donnent le même résultat : $2^4 + 2^3 + 2^2 + 2^2 + 2 + 1 = 35$.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-01-ds-01', title: 'Vrai ou faux justifié : dualité, rang et déterminant', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Soit $E$ de dimension finie et $F, G$ deux sous-espaces de $E$. Si $F^\perp \subset G^\perp$, alors $G \subset F$.
2. Si $A \in \mathcal{M}_n(\mathbb{R})$ est antisymétrique et si $n$ est impair, alors $\det A = 0$.
3. Pour toutes $A, B \in \mathcal{M}_n(\mathbb{R})$, $\operatorname{rg}(AB) = \operatorname{rg}(BA)$.
4. Les formes $P \mapsto P(-1)$, $P \mapsto P(1)$ et $P \mapsto P'(0)$ forment une base du dual de $\mathbb{R}_2[X]$.
5. Si $u \in \mathcal{L}(E)$ a la même matrice dans toutes les bases de $E$ (avec $1 \leq \dim E < +\infty$), alors $u$ est une homothétie.
6. Si $A, B \in GL_n(\mathbb{R})$ ont le même déterminant, on peut passer de $A$ à $B$ par une suite d'opérations de la forme $L_i \leftarrow L_i + \lambda L_j$ avec $i \neq j$.`,
      solution: r`**1. Vrai.** En dimension finie, $(F^\perp)^\circ = F$. L'application $W \mapsto W^\circ$ est décroissante, donc $F^\perp \subset G^\perp$ entraîne $G = (G^\perp)^\circ \subset (F^\perp)^\circ = F$.

**2. Vrai.** $\det A = \det A^{\mathsf T} = \det(-A) = (-1)^n \det A = -\det A$, donc $2\det A = 0$ et $\det A = 0$.

**3. Faux.** Pour $n = 2$, $A = E_{11}$ et $B = E_{12}$ : $AB = E_{12}$ est de rang $1$ et $BA = E_{12}E_{11} = 0$. (En revanche, $\operatorname{tr}(AB) = \operatorname{tr}(BA)$, et les polynômes caractéristiques sont égaux.)

**4. Faux.** Le polynôme $P = X^2 - 1$ est non nul et annule les trois formes. Si elles formaient une base du dual, l'intersection de leurs noyaux serait réduite à $\{0\}$. En fait, $P(1) - P(-1) = 2P'(0)$ pour tout $P \in \mathbb{R}_2[X]$.

**5. Vrai.** Soit $A$ cette matrice. Pour toute $P \in GL_n(K)$, $P^{-1}AP = A$, donc $u$ commute avec tout $GL(E)$. Soit $x \neq 0$. Si $\dim E \geq 2$, soit $f$ une forme linéaire non nulle telle que $f(x) = 0$. Alors $u$ commute avec la transvection $t = \mathrm{id} + f(\cdot)x$, donc avec $t - \mathrm{id}$, et $u$ laisse stable $\operatorname{Im}(t - \mathrm{id}) = Kx$. Tout vecteur non nul est donc vecteur propre de $u$, ce qui entraîne que $u$ est une homothétie. En dimension $1$, c'est immédiat.

**6. Vrai.** La matrice $BA^{-1}$ appartient à $SL_n(\mathbb{R})$ : c'est un produit de matrices de transvection $T_{ij}(\lambda)$. Donc $B = (BA^{-1})A$ s'obtient à partir de $A$ par une suite de multiplications à gauche par des $T_{ij}(\lambda)$, c'est-à-dire par les opérations annoncées.`
    },
    {
      id: 'agreg-01-ds-02', title: 'Déterminants de Gram et inégalité d\'Hadamard', difficulty: 3, points: 8,
      statement: r`Soit $E$ un espace euclidien. Pour $x_1, \dots, x_p \in E$, on pose $G(x_1, \dots, x_p) = \det\big(\langle x_i, x_j \rangle\big)_{1 \leq i, j \leq p}$.

1. Montrer que $G(x_1, \dots, x_p) \geq 0$, avec égalité si et seulement si la famille est liée. On pourra introduire la matrice des coordonnées dans une base orthonormée de $E$.
2. Montrer que $G(x_1, \dots, x_p)$ ne change pas si l'on remplace $x_p$ par $x_p + \sum_{i < p} \lambda_i x_i$.
3. Soit $(x_1, \dots, x_p)$ une famille libre, $F$ le sous-espace qu'elle engendre et $x \in E$. Montrer que $d(x, F)^2 = \dfrac{G(x_1, \dots, x_p, x)}{G(x_1, \dots, x_p)}$.
4. Calculer $\displaystyle\min_{(a, b) \in \mathbb{R}^2} \int_0^1 (t^2 - at - b)^2\,\mathrm{d}t$.
5. Déduire de la question 3 que $G(x_1, \dots, x_p) \leq \|x_1\|^2 \cdots \|x_p\|^2$, et étudier le cas d'égalité. En déduire que, pour $A \in \mathcal{M}_n(\mathbb{R})$ de colonnes $C_1, \dots, C_n$, $|\det A| \leq \|C_1\| \cdots \|C_n\|$.
6. Soit $A \in \mathcal{M}_n(\mathbb{R})$ dont tous les coefficients valent $1$ ou $-1$. Montrer que $|\det A| \leq n^{n/2}$ et que $2^{n-1}$ divise $\det A$. En déduire la plus grande valeur du déterminant d'une telle matrice pour $n = 3$.`,
      solution: r`**1.** Notons $m = \dim E$. Dans une base orthonormée de $E$, soit $M \in \mathcal{M}_{m,p}(\mathbb{R})$ la matrice des coordonnées des $x_j$. La matrice de Gram est $M^{\mathsf T}M$. Elle est symétrique et, pour tout $X \in \mathbb{R}^p$, $X^{\mathsf T}M^{\mathsf T}MX = \|MX\|^2 \geq 0$ : ses valeurs propres sont positives ou nulles, donc son déterminant aussi. Il est nul si et seulement s'il existe $X \neq 0$ tel que $M^{\mathsf T}MX = 0$. Cela entraîne $\|MX\|^2 = 0$, donc $MX = 0$ ; réciproquement, $MX = 0$ entraîne $M^{\mathsf T}MX = 0$. La condition équivaut donc à $\operatorname{rg} M < p$, c'est-à-dire à la dépendance de la famille.

**2.** Remplacer $x_p$ par $x_p + \sum_{i<p}\lambda_i x_i$ revient à effectuer sur la matrice de Gram l'opération $L_p \leftarrow L_p + \sum_{i<p}\lambda_i L_i$, puis $C_p \leftarrow C_p + \sum_{i<p}\lambda_i C_i$. Ces opérations ne changent pas le déterminant.

**3.** Soit $y$ le projeté orthogonal de $x$ sur $F$ et $z = x - y \in F^\perp$. Comme $y$ est combinaison linéaire des $x_i$, la question 2 donne $G(x_1, \dots, x_p, x) = G(x_1, \dots, x_p, z)$. Or $\langle x_i, z \rangle = 0$ pour tout $i$ : la matrice est diagonale par blocs, et $G(x_1, \dots, x_p, z) = G(x_1, \dots, x_p)\,\|z\|^2$. Enfin $\|z\| = d(x, F)$, et $G(x_1, \dots, x_p) > 0$ d'après la question 1.

**4.** Sur $\mathbb{R}_2[X]$ muni du produit scalaire $\langle P, Q \rangle = \int_0^1 PQ$, on cherche $d(X^2, \mathbb{R}_1[X])^2$. Comme $\langle X^i, X^j \rangle = \frac{1}{i + j + 1}$,
$$G(1, X) = \begin{vmatrix} 1 & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{3} \end{vmatrix} = \frac{1}{12}, \qquad G(1, X, X^2) = \begin{vmatrix} 1 & \frac{1}{2} & \frac{1}{3} \\ \frac{1}{2} & \frac{1}{3} & \frac{1}{4} \\ \frac{1}{3} & \frac{1}{4} & \frac{1}{5} \end{vmatrix} = \frac{1}{2160}.$$
Le minimum vaut $\dfrac{12}{2160} =$ **$\dfrac{1}{180}$**. (Il est atteint pour $a = 1$ et $b = -\frac{1}{6}$.)

**5.** Si la famille est liée, $G = 0$ et l'inégalité est vraie. Sinon, notons $F_k = \operatorname{Vect}(x_1, \dots, x_k)$ et $F_0 = \{0\}$. La question 3 donne, par récurrence,
$$G(x_1, \dots, x_p) = \prod_{k=1}^p d(x_k, F_{k-1})^2 \leq \prod_{k=1}^p \|x_k\|^2.$$
Dans le cas d'une famille libre, il y a égalité si et seulement si $d(x_k, F_{k-1}) = \|x_k\|$ pour tout $k$, c'est-à-dire $x_k \in F_{k-1}^\perp$ : la famille est orthogonale. Dans le cas d'une famille liée, il y a égalité si et seulement si l'un des vecteurs est nul.
Pour $A \in \mathcal{M}_n(\mathbb{R})$, $\det(A)^2 = \det(A^{\mathsf T}A) = G(C_1, \dots, C_n) \leq \prod \|C_k\|^2$ dans $\mathbb{R}^n$ euclidien usuel.

**6.** Chaque colonne est de norme $\sqrt{n}$, donc $|\det A| \leq n^{n/2}$. On ajoute la ligne $1$ aux lignes $2$ à $n$ : les nouvelles lignes ont pour coefficients $0$, $2$ ou $-2$. On factorise $2$ dans chacune de ces $n - 1$ lignes ; il reste le déterminant d'une matrice à coefficients entiers. Donc $2^{n-1}$ divise $\det A$.
Pour $n = 3$, $|\det A| \leq 3\sqrt{3} < 6$ et $4$ divise $\det A$ : $\det A \in \{-4, 0, 4\}$. La valeur $4$ est atteinte par $\begin{pmatrix} 1 & 1 & 1 \\ -1 & 1 & 1 \\ -1 & -1 & 1 \end{pmatrix}$ : en ajoutant la ligne $1$ aux deux autres, on obtient une matrice triangulaire de diagonale $1, 2, 2$. Le maximum est **4**.`
    },
    {
      id: 'agreg-01-ds-03', title: 'Groupe dérivé et isomorphismes entre groupes linéaires', difficulty: 4, points: 10,
      statement: r`Soit $K$ un corps commutatif, $n \geq 2$ et $E$ un $K$-espace vectoriel de dimension $n$. Pour $f \in E^* \setminus \{0\}$ et $a \in \ker f \setminus \{0\}$, on note $\tau_{f,a}$ la transvection $x \mapsto x + f(x)a$. Le groupe dérivé $D(G)$ d'un groupe $G$ est le sous-groupe engendré par les commutateurs $[g, h] = ghg^{-1}h^{-1}$. On admet que les matrices $T_{ij}(\lambda) = I_n + \lambda E_{ij}$, $i \neq j$, engendrent $SL_n(K)$.

**Partie A : conjugaison**
1. Pour $g \in GL(E)$, calculer $g\,\tau_{f,a}\,g^{-1}$.
2. Montrer que deux transvections sont toujours conjuguées dans $GL(E)$, et qu'elles le sont dans $SL(E)$ si $n \geq 3$.

**Partie B : groupe dérivé**
3. On suppose $n \geq 3$. Calculer $[T_{12}(\lambda), T_{23}(1)]$ et en déduire que $D(SL_n(K)) = D(GL_n(K)) = SL_n(K)$.
4. On suppose $n = 2$ et $|K| \geq 3$. Montrer que $D(GL_2(K)) = SL_2(K)$.
5. Déterminer $D(GL_2(\mathbb{F}_2))$.

**Partie C : le groupe détermine la dimension**

Dans cette partie, la caractéristique de $K$ n'est pas $2$, et $n$ peut être égal à $1$.

6. Soit $\Gamma$ un sous-groupe fini de $GL_n(K)$ dont tous les éléments vérifient $s^2 = \mathrm{id}$. Montrer que $|\Gamma| \leq 2^n$, et que cette borne est atteinte.
7. Soit $n, m \geq 1$. En déduire que, si $GL_n(K)$ et $GL_m(K)$ sont isomorphes en tant que groupes, alors $n = m$.`,
      solution: r`**1.** Pour $x \in E$, $g\,\tau_{f,a}(g^{-1}(x)) = g\big(g^{-1}(x) + f(g^{-1}(x))a\big) = x + (f \circ g^{-1})(x)\,g(a)$. Donc $g\,\tau_{f,a}\,g^{-1} = \tau_{f \circ g^{-1},\, g(a)}$, et l'on a bien $(f \circ g^{-1})(g(a)) = f(a) = 0$.

**2.** Soit $\tau_{f,a}$ et $\tau_{h,b}$ deux transvections. Choisissons $e \in E$ tel que $f(e) = 1$ et $e' \in E$ tel que $h(e') = 1$. On complète $a$ en une base $(a, a_2, \dots, a_{n-1})$ de $\ker f$, et $b$ en une base $(b, b_2, \dots, b_{n-1})$ de $\ker h$. Alors $(a, a_2, \dots, a_{n-1}, e)$ et $(b, b_2, \dots, b_{n-1}, e')$ sont deux bases de $E$. Soit $g$ l'automorphisme qui envoie la première sur la seconde. On a $g(a) = b$ et $f \circ g^{-1} = h$, car ces deux formes coïncident sur la seconde base. D'après la question 1, $g\,\tau_{f,a}\,g^{-1} = \tau_{h,b}$.
Si $n \geq 3$, on dispose du vecteur $b_2$ : le remplacer par $\mu b_2$, avec $\mu \neq 0$, multiplie $\det g$ par $\mu$ sans changer les propriétés utilisées. En choisissant $\mu = (\det g)^{-1}$, on obtient $g \in SL(E)$.

**3.** Comme $E_{12}E_{23} = E_{13}$ et $E_{23}E_{12} = 0$,
$$T_{12}(\lambda)T_{23}(1) = I_n + \lambda E_{12} + E_{23} + \lambda E_{13}, \qquad T_{13}(\lambda)T_{23}(1)T_{12}(\lambda) = (I_n + \lambda E_{13})(I_n + E_{23} + \lambda E_{12}) = I_n + E_{23} + \lambda E_{12} + \lambda E_{13}.$$
Ces deux matrices sont égales, donc $[T_{12}(\lambda), T_{23}(1)] = T_{13}(\lambda)$. Le même calcul avec trois indices distincts quelconques $i, j, k$ donne $T_{ik}(\lambda) = [T_{ij}(\lambda), T_{jk}(1)]$. Toutes les matrices $T_{ik}(\lambda)$ sont donc dans $D(SL_n(K))$, et $SL_n(K) \subset D(SL_n(K)) \subset D(GL_n(K))$. Par ailleurs, un commutateur est de déterminant $1$, donc $D(GL_n(K)) \subset SL_n(K)$. D'où les égalités.

**4.** Soit $\mu \in K \setminus \{0, 1\}$, qui existe car $|K| \geq 3$, et $D = \operatorname{diag}(\mu, 1)$. On a $DT_{12}(\lambda)D^{-1} = T_{12}(\mu\lambda)$, donc $[D, T_{12}(\lambda)] = T_{12}((\mu - 1)\lambda)$. Comme $\mu - 1 \neq 0$, toute matrice $T_{12}(\lambda)$ est un commutateur. Il en va de même de $T_{21}(\lambda)$, avec $D' = \operatorname{diag}(1, \mu)$. Donc $SL_2(K) \subset D(GL_2(K))$, et l'inclusion inverse se démontre comme à la question 3.

**5.** Le groupe $GL_2(\mathbb{F}_2)$ a $3 \times 2 = 6$ éléments et permute les trois vecteurs non nuls de $\mathbb{F}_2^2$. Cette action est fidèle, car deux de ces vecteurs forment une base. Donc $GL_2(\mathbb{F}_2)$ s'injecte dans $\mathfrak{S}_3$, et lui est isomorphe par égalité des cardinaux. Or $D(\mathfrak{S}_3) = \mathfrak{A}_3$ : les commutateurs sont des permutations paires, et $[(1\;2), (1\;3)]$ est un $3$-cycle. Donc $D(GL_2(\mathbb{F}_2))$ est le sous-groupe d'ordre $3$, engendré par $\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$. Il est **strictement** contenu dans $SL_2(\mathbb{F}_2) = GL_2(\mathbb{F}_2)$.

**6.** Pour $s, t \in \Gamma$, $(st)^2 = \mathrm{id}$, donc $st = (st)^{-1} = t^{-1}s^{-1} = ts$ : $\Gamma$ est commutatif. Chaque $s \in \Gamma$ annule $X^2 - 1 = (X-1)(X+1)$, scindé à racines simples puisque $1 \neq -1$ dans $K$ : $s$ est diagonalisable. Les éléments de $\Gamma$ commutent deux à deux : ils sont diagonalisables dans une même base. Dans cette base, chacun a une matrice $\operatorname{diag}(\pm 1, \dots, \pm 1)$ : il y en a au plus $2^n$. L'ensemble de toutes ces matrices est un sous-groupe de $GL_n(K)$ de cardinal $2^n$ dont les éléments sont de carré $I_n$ : la borne est atteinte.

**7.** Soit $\Phi : GL_n(K) \to GL_m(K)$ un isomorphisme. Le groupe $\Gamma$ des matrices $\operatorname{diag}(\pm 1, \dots, \pm 1)$ de $GL_n(K)$ a pour image un sous-groupe fini de $GL_m(K)$, de cardinal $2^n$, dont tous les éléments sont de carré $I_m$. D'après la question 6, $2^n \leq 2^m$, donc $n \leq m$. En raisonnant avec $\Phi^{-1}$, $m \leq n$. Donc $n = m$. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Cette opération correspond à une multiplication par $I_3 + 3E_{21}$. Dans $AE_{12}$, quelle colonne de $A$ est recopiée, et à quelle place ?`,
      r`C'est l'effet du passage de $A$ à $TA$ : une multiplication à gauche agit sur les lignes. De quel côté $T$ est-elle ici ?`,
      r`Une opération sur les lignes vient d'une multiplication à gauche, ici par $I_3 + 3E_{21}$. De quel côté $T$ est-elle placée ?`
    ],
    6: [
      r`Cette matrice est celle d'une réflexion : son déterminant vaut $-1$. Que vaut le déterminant d'une transvection ?`,
      r`Le déterminant convient, mais $1$ n'est pas valeur propre de cette matrice : une transvection fixe tous les points d'une droite.`,
      r`Le déterminant convient, mais les valeurs propres sont $2$ et $\frac12$ : cette application ne fixe aucun vecteur non nul.`
    ],
    9: [
      r`Prenez $G = \mathbb{R}^*$ : connaissez-vous un morphisme non constant de $GL_n(\mathbb{R})$ dans ce groupe ?`,
      r`Les matrices $I_n$ et $\operatorname{diag}(3, -1, 1, \dots, 1)$ ont la même trace. Un morphisme à valeurs dans $\mathbb{R}^*$ leur donne-t-il toujours la même image ?`,
      r`Le groupe $G$ est quelconque. Même dans $\mathbb{R}^*$, il y a d'autres morphismes : essayez $A \mapsto |\det A|^{1/2}$.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
