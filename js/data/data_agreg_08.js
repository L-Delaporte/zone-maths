/**
 * Agrégation, chapitre 08 : formes quadratiques, espaces euclidiens et hermitiens.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-08';

  const COURSE = {
    title: 'AG-08 : Formes quadratiques, espaces euclidiens et hermitiens',
    domain: 'Algèbre et géométrie',
    scope: 'both',
    intro: r`Près d'un point critique, une fonction de deux variables ressemble à $q(x, y) = ax^2 + 2bxy + cy^2$. Pour savoir s'il s'agit d'un minimum, d'un maximum ou d'un col, il suffit d'écrire $q$ comme somme ou différence de carrés et de compter les signes.

**La question du chapitre :** quels renseignements ces signes donnent-ils, pourquoi ne dépendent-ils pas des calculs, et que gagne-t-on quand on peut choisir une base **orthonormée** ?`,
    prerequis: [
      { id: 'L2-PRE', pour: r`espaces euclidiens, Gram-Schmidt` },
      { id: 'L2-SYM', pour: r`théorème spectral, groupe orthogonal` },
      { id: 'agreg-01', pour: r`formes linéaires, bases duales, déterminants` },
      { id: 'agreg-02', pour: r`réduction des endomorphismes` }
    ],
    objectives: [
      r`Réduire une forme quadratique par la méthode de Gauss et lire son rang et sa signature.`,
      r`Énoncer, démontrer et interpréter la loi d'inertie de Sylvester.`,
      r`Utiliser l'adjoint, le théorème spectral et les matrices symétriques positives.`,
      r`Réduire simultanément deux formes quadratiques dont l'une est définie positive.`,
      r`Interpréter le théorème spectral sur un ellipsoïde d'inertie ou un nuage de données.`,
      r`Démontrer la décomposition polaire et la réduction des endomorphismes normaux (externe).`
    ],
    keyPoints: [
      {
        title: r`1. Formes bilinéaires symétriques et formes quadratiques`,
        content: r`Soit $K$ un corps de caractéristique différente de $2$ et $E$ un $K$-espace vectoriel de dimension finie $n$.

:::definition
Une **forme quadratique** est une application $q : E \to K$ telle que $q(x) = b(x, x)$, avec $b$ bilinéaire symétrique. La **forme polaire** $b$ est alors unique :
$$b(x, y) = \tfrac{1}{2}\big(q(x + y) - q(x) - q(y)\big) = \tfrac{1}{4}\big(q(x + y) - q(x - y)\big).$$
:::

:::propriete Matrice de $q$
Dans une base $(e_i)$, la matrice de $q$ est $M = (b(e_i, e_j))$. Elle est symétrique, et $q(x) = X^{\mathsf T} M X$. Pour $i < j$, le coefficient de $x_i x_j$ dans $q$ vaut $2m_{ij}$.
:::

:::exemple
$q(x, y) = 3x^2 + 4xy - y^2$ a pour matrice $\begin{pmatrix} 3 & 2 \\ 2 & -1 \end{pmatrix}$, et pour forme polaire $b\big((x, y), (x', y')\big) = 3xx' + 2(xy' + x'y) - yy'$.
:::

:::propriete Changement de base
$M$ devient $P^{\mathsf T} M P$ : les deux matrices sont **congruentes**. Le rang est un invariant de congruence. Quand $q$ est non dégénérée, la classe de $\det M$ modulo les carrés de $K^*$, appelée discriminant, en est un aussi.
:::

:::contre-exemple
La trace et les valeurs propres ne sont pas des invariants de congruence : $I_n$ et $4I_n = (2I_n)^{\mathsf T}I_n(2I_n)$ sont congruentes.
:::

:::definition Noyau et rang
Le **noyau** de $q$ est $\ker b = \{x : \forall y \in E,\ b(x, y) = 0\}$. Le rang de $q$ vaut $n - \dim \ker b$. La forme $q$ est **non dégénérée** si $\ker b = \{0\}$, c'est-à-dire si $x \mapsto b(x, \cdot)$ est un isomorphisme de $E$ sur $E^*$.
:::`
      },
      {
        title: r`2. Orthogonalité et isotropie`,
        content: r`:::definition
• L'orthogonal d'un sous-espace $F$ est $F^{\perp} = \{x \in E : \forall y \in F,\ b(x, y) = 0\}$.
• Un vecteur $x \neq 0$ est **isotrope** si $q(x) = 0$. L'ensemble $\{q = 0\}$ est le **cône isotrope**.
:::

:::theoreme Dimensions
$\dim F^{\perp} = n - \dim F + \dim (F \cap \ker b)$. Si $q$ est non dégénérée, on a donc $\dim F + \dim F^{\perp} = n$ et $F^{\perp\perp} = F$.
:::

:::theoreme Quand a-t-on $E = F \oplus F^{\perp}$ ?
Si et seulement si $F \cap F^{\perp} = \{0\}$, c'est-à-dire si et seulement si la **restriction** de $q$ à $F$ est non dégénérée.
:::

:::contre-exemple La non-dégénérescence de $q$ ne suffit pas
Pour $q(x, y) = x^2 - y^2$ sur $\mathbb{R}^2$ et $F = \mathbb{R}(1, 1)$, on a $F^{\perp} = F$ : les dimensions s'ajoutent bien à $2$, mais la somme n'est pas directe.
:::

:::attention Noyau et cône isotrope
Le cône isotrope est stable par multiplication par un scalaire, mais ce n'est pas un sous-espace en général. Il contient le noyau, souvent strictement : pour $x^2 - y^2$, le noyau est nul et le cône est formé de deux droites.
:::

:::propriete Sous-espaces totalement isotropes (externe)
Un sous-espace $F$ est **totalement isotrope** si $q$ y est nulle, c'est-à-dire si $F \subset F^{\perp}$. Si $q$ est non dégénérée, alors $\dim F \leq \frac{n}{2}$, car $\dim F \leq \dim F^\perp = n - \dim F$.
:::`
      },
      {
        title: r`3. Bases orthogonales et méthode de Gauss`,
        content: r`:::theoreme
Toute forme quadratique admet une base orthogonale : toute matrice symétrique est congruente à une matrice diagonale.

De manière équivalente, $q = \displaystyle\sum_{i=1}^{r} a_i \ell_i^2$, où $r = \operatorname{rg} q$, les $a_i$ sont non nuls et les formes linéaires $\ell_1, \dots, \ell_r$ sont **linéairement indépendantes**.
:::

L'existence est démontrée au début du développement 1. L'algorithme suivant la rend effective.

:::methode Algorithme de Gauss
1. **S'il y a un carré**, par exemple $q = a x_1^2 + x_1 B + C$, avec $a \neq 0$ et $B, C$ ne dépendant que de $x_2, \dots, x_n$, on écrit $q = a\left(x_1 + \frac{B}{2a}\right)^2 + \left(C - \frac{B^2}{4a}\right)$.
2. **S'il n'y a aucun carré** et si $q = a x_1 x_2 + x_1 B + x_2 C + D$, avec $a \neq 0$ et $B, C, D$ ne dépendant que de $x_3, \dots, x_n$, on écrit $q = a\left(x_1 + \frac{C}{a}\right)\left(x_2 + \frac{B}{a}\right) + \left(D - \frac{BC}{a}\right)$.
3. Dans ce second cas, on termine avec $uv = \frac{1}{4}(u + v)^2 - \frac{1}{4}(u - v)^2$.
4. On recommence avec la forme restante, qui a une ou deux variables de moins.
:::

:::exemple
$q = x^2 + 4xy + y^2 = (x + 2y)^2 - 3y^2$. Les formes $x + 2y$ et $y$ sont indépendantes : $q$ est de rang $2$.
:::

:::propriete Des formes à la base
L'algorithme fournit des formes indépendantes. On complète $(\ell_i)$ en une base de $E^*$ ; la base de $E$ dont elle est la duale est orthogonale pour $q$.
:::

:::attention
Une somme de carrés trouvée **autrement** peut avoir trop de termes. $(x - y)^2 + (y - z)^2 + (z - x)^2$ est de rang $2$ et non $3$, car la somme des trois formes linéaires est nulle.
:::`
      },
      {
        title: r`4. Classification et signature`,
        content: r`:::theoreme Sur $\mathbb{C}$
Deux formes quadratiques sont équivalentes si et seulement si elles ont le même rang.
:::

:::theoreme Sur $\mathbb{R}$ : loi d'inertie de Sylvester
Il existe une base où $q(x) = x_1^2 + \dots + x_p^2 - x_{p+1}^2 - \dots - x_{p+s}^2$. Le couple $(p, s)$, appelé **signature**, ne dépend que de $q$.

Deux formes réelles sont équivalentes si et seulement si elles ont la même signature.
:::

:::propriete Sens géométrique
$p$ est la dimension **maximale** d'un sous-espace sur lequel $q$ est définie positive ; de même $s$ pour « définie négative ». Le rang est $p + s$.
:::

:::methode Lire la signature d'une matrice symétrique réelle
$p$ est le nombre de valeurs propres strictement positives et $s$ celui des strictement négatives, comptées avec multiplicité. Il suffit donc de connaître les **signes** : la trace et le déterminant suffisent souvent en petite dimension.
:::

:::exemple
$\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ a pour déterminant $-3 < 0$ : ses valeurs propres sont de signes opposés, la signature est $(1, 1)$. C'est cohérent avec $(x + 2y)^2 - 3y^2$.
:::

:::remarque Sur un corps fini de caractéristique impaire (externe)
Le rang et le discriminant modulo les carrés classent les formes quadratiques.
:::

:::question Une forme quadratique réelle est de signature $(3, 2)$ sur $\mathbb{R}^5$. Peut-elle être définie positive sur un sous-espace de dimension $4$ ? Nulle sur un sous-espace de dimension $3$ ?
Non, dans les deux cas. La dimension maximale d'un sous-espace où $q$ est définie positive est $p = 3$. La forme est non dégénérée, donc un sous-espace où elle est nulle est de dimension au plus $\frac 52$, soit $2$. Autre argument : il ne rencontre un $E_+$ de dimension $3$ qu'en $0$, donc sa dimension est au plus $5 - 3 = 2$.
:::`
      },
      {
        title: r`5. Matrices symétriques positives`,
        content: r`:::definition
Une matrice $A$ **symétrique** réelle est positive si $x^{\mathsf T}Ax \geq 0$ pour tout $x$, définie positive si $x^{\mathsf T}Ax > 0$ pour tout $x \neq 0$. On note $\mathcal{S}_n^{+}(\mathbb{R})$ et $\mathcal{S}_n^{++}(\mathbb{R})$ ces deux ensembles.
:::

:::theoreme Critères
Soit $A$ symétrique réelle.
• **Valeurs propres** : $A$ est positive (resp. définie positive) si et seulement si ses valeurs propres sont $\geq 0$ (resp. $> 0$).
• **Mineurs, définie positive** : si et seulement si les $n$ mineurs principaux **dominants** sont strictement positifs.
• **Mineurs, positive** : si et seulement si **tous** les mineurs principaux sont positifs ou nuls.
• **Cholesky** : $A$ est définie positive si et seulement s'il existe $T$ triangulaire supérieure, à diagonale strictement positive, telle que $A = T^{\mathsf T} T$. La matrice $T$ est unique.
:::

:::contre-exemple Les mineurs dominants ne suffisent pas pour « positive »
$\begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$ a pour mineurs dominants $0$ et $0$, mais elle a la valeur propre $-1$.
:::

:::exemple Cholesky
$\begin{pmatrix} 4 & 2 \\ 2 & 5 \end{pmatrix} = T^{\mathsf T}T$ avec $T = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ : on trouve d'abord $t_{11} = 2$, puis $t_{12} = 1$, puis $t_{22}^2 = 5 - 1 = 4$.
:::`
      },
      {
        title: r`6. Espaces euclidiens et hermitiens : projections et distances`,
        content: r`:::theoreme Cauchy-Schwarz
$|\langle x, y \rangle| \leq \|x\|\,\|y\|$, avec égalité si et seulement si $(x, y)$ est liée.
:::

:::theoreme Orthonormalisation de Gram-Schmidt
À toute base $(e_i)$ correspond une unique base orthonormée $(f_i)$ telle que, pour tout $k$, $\operatorname{Vect}(e_1, \dots, e_k) = \operatorname{Vect}(f_1, \dots, f_k)$ et $\langle e_k, f_k \rangle > 0$.

**Version matricielle** : toute $A \in GL_n(\mathbb{R})$ s'écrit de façon unique $A = QR$, avec $Q$ orthogonale et $R$ triangulaire supérieure à diagonale strictement positive.
:::

:::theoreme Projection orthogonale
Pour tout sous-espace $F$, $E = F \oplus F^{\perp}$. Le projeté $p_F(x)$ est l'unique point de $F$ le plus proche de $x$. Il est caractérisé par $p_F(x) \in F$ et $x - p_F(x) \in F^{\perp}$.
:::

Un projecteur $p$ est orthogonal si et seulement s'il est autoadjoint, ou encore si et seulement si $\|p(x)\| \leq \|x\|$ pour tout $x$.

:::theoreme Déterminants de Gram
Soit $G(x_1, \dots, x_k) = \det(\langle x_i, x_j \rangle)$. Alors $G \geq 0$, avec $G > 0$ si et seulement si la famille est libre. Si $(x_1, \dots, x_k)$ est une base de $F$,
$$d(x, F)^2 = \frac{G(x_1, \dots, x_k, x)}{G(x_1, \dots, x_k)}.$$
:::

:::exemple
Dans $\mathbb{R}^3$, la distance de $x = (1, 0, 0)$ à la droite dirigée par $a = (1, 1, 1)$ vérifie $d^2 = \frac{1}{3}\begin{vmatrix} 3 & 1 \\ 1 & 1 \end{vmatrix} = \frac 23$.
:::

:::methode Moindres carrés
Pour $A \in \mathcal{M}_{m,k}(\mathbb{R})$ et $b \in \mathbb{R}^m$, $x$ minimise $\|Ax - b\|$ si et seulement si $A^{\mathsf T} A x = A^{\mathsf T} b$ (**équations normales**). La matrice $A^{\mathsf T}A$ est inversible, et la solution unique, si et seulement si $\operatorname{rg} A = k$.
:::`
      },
      {
        title: r`7. Adjoint`,
        content: r`:::definition
Soit $u \in \mathcal{L}(E)$, avec $E$ euclidien ou hermitien. Il existe un unique $u^* \in \mathcal{L}(E)$, l'**adjoint** de $u$, tel que $\langle u(x), y \rangle = \langle x, u^*(y) \rangle$ pour tous $x, y$.
:::

Dans une base **orthonormée**, sa matrice est $A^* = \overline{A}^{\mathsf T}$, soit $A^{\mathsf T}$ dans le cas réel.

:::attention
Dans une base quelconque, la matrice de $u^*$ n'est pas $A^{\mathsf T}$ : c'est $G^{-1}A^{\mathsf T}G$, où $G$ est la matrice de Gram de la base (cas réel).
:::

:::propriete Règles
• $(uv)^* = v^* u^*$, $u^{**} = u$, et $\det u^* = \overline{\det u}$.
• $\ker u^* = (\operatorname{Im} u)^{\perp}$ et $\operatorname{Im} u^* = (\ker u)^{\perp}$.
• $\ker (u^* u) = \ker u$, donc $\operatorname{rg}(u^*u) = \operatorname{rg} u = \operatorname{rg} u^*$.
:::

:::theoreme Le fait central
Si $F$ est stable par $u$, alors $F^{\perp}$ est stable par $u^*$.
:::

:::demonstration
Soit $y \in F^\perp$. Pour tout $x \in F$, $\langle x, u^*(y) \rangle = \langle u(x), y \rangle = 0$, car $u(x) \in F$. Donc $u^*(y) \in F^\perp$.
:::

C'est le moteur de toutes les récurrences de ce chapitre.

| Nom | Condition | Matrice en base orthonormée (cas réel) |
|:---|:---|:---|
| autoadjoint (symétrique, hermitien) | $u^* = u$ | symétrique |
| antisymétrique | $u^* = -u$ | antisymétrique |
| orthogonal (réel), unitaire (complexe) | $u^* u = \mathrm{id}$ | orthogonale |

:::exemple
Sur $\mathcal{M}_n(\mathbb{R})$ muni de $\langle X, Y \rangle = \operatorname{tr}(X^{\mathsf T}Y)$, l'adjoint de $X \mapsto AX$ est $Y \mapsto A^{\mathsf T}Y$, car $\operatorname{tr}\big((AX)^{\mathsf T}Y\big) = \operatorname{tr}(X^{\mathsf T}A^{\mathsf T}Y)$.
:::`
      },
      {
        title: r`8. Théorème spectral et endomorphismes positifs`,
        content: r`:::theoreme Théorème spectral
Soit $u$ un endomorphisme autoadjoint d'un espace euclidien (resp. hermitien) de dimension finie. Ses valeurs propres sont réelles, ses sous-espaces propres sont deux à deux orthogonaux, et il existe une base **orthonormée** de vecteurs propres.

**Matriciellement** : si $A \in \mathcal{S}_n(\mathbb{R})$, il existe $O \in O_n(\mathbb{R})$ et $D$ diagonale réelle telles que $A = O D O^{\mathsf T}$. Si $A$ est hermitienne, $A = UDU^*$ avec $U$ unitaire et $D$ diagonale **réelle**.
:::

:::demonstration cas euclidien
1. **Une valeur propre réelle.** La fonction $x \mapsto \langle u(x), x \rangle$ est continue sur la sphère unité, compacte : elle y atteint son maximum $\lambda$ en un point $e$.
2. La forme quadratique $r(x) = \lambda\|x\|^2 - \langle u(x), x \rangle$ est donc positive, et $r(e) = 0$. L'inégalité de Cauchy-Schwarz pour $r$ montre que $e$ est dans le noyau de $r$ : $\lambda e - u(e) = 0$.
3. **Récurrence.** $\mathbb{R}e$ est stable par $u$, donc $e^\perp$ est stable par $u^* = u$. L'endomorphisme induit est encore autoadjoint, sur un espace de dimension $n - 1$.
4. On réunit $e$ et une base orthonormée de vecteurs propres de $e^\perp$.
:::

:::corollaire Quotient de Rayleigh
Si $\lambda_1 \leq \dots \leq \lambda_n$ sont les valeurs propres, alors $\lambda_1 = \displaystyle\min_{\|x\| = 1} \langle u(x), x \rangle$ et $\lambda_n = \displaystyle\max_{\|x\| = 1} \langle u(x), x \rangle$.
:::

:::contre-exemple Symétrique **complexe** ne suffit pas
$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique et non nulle, mais son carré est nul : elle n'est pas diagonalisable. Sur $\mathbb{C}$, l'hypothèse est « hermitienne ».
:::

:::propriete Endomorphismes positifs
$u$ autoadjoint est **positif** si $\langle u(x), x \rangle \geq 0$ pour tout $x$, ce qui équivaut à avoir des valeurs propres positives ou nulles.
• Tout endomorphisme positif a une unique **racine carrée positive**, qui est un polynôme en cet endomorphisme.
• $u^* u$ est positif pour tout $u$, et $\|u\| = \sqrt{\lambda_{\max}(u^*u)}$ pour la norme subordonnée à la norme euclidienne. Si $u$ est autoadjoint, $\|u\| = \max |\lambda_i|$.
• $\mathcal{S}_n^{++}(\mathbb{R})$ est un ouvert convexe de $\mathcal{S}_n(\mathbb{R})$, d'adhérence $\mathcal{S}_n^{+}(\mathbb{R})$, et $\exp : \mathcal{S}_n(\mathbb{R}) \to \mathcal{S}_n^{++}(\mathbb{R})$ est un homéomorphisme.
:::`
      },
      {
        title: r`9. Réduction simultanée`,
        content: r`:::theoreme
Soit $q_1$ et $q_2$ deux formes quadratiques sur un espace réel de dimension finie, avec $q_1$ **définie positive**. Il existe une base orthonormée pour $q_1$ et orthogonale pour $q_2$.

**Matriciellement** : si $A \in \mathcal{S}_n^{++}(\mathbb{R})$ et $B \in \mathcal{S}_n(\mathbb{R})$, il existe $P \in GL_n(\mathbb{R})$ telle que
$$P^{\mathsf T} A P = I_n, \qquad P^{\mathsf T} B P = D \text{ diagonale.}$$
:::

:::propriete Calcul effectif
• Les coefficients de $D$ sont les valeurs propres de $A^{-1}B$, racines de $\det(B - \lambda A)$. Les colonnes de $P$ sont des vecteurs propres de $A^{-1} B$.
• Le plus grand et le plus petit coefficient de $D$ sont le maximum et le minimum de $\frac{q_2(x)}{q_1(x)}$ pour $x \neq 0$.
:::

:::attention
La matrice $P$ n'est pas orthogonale en général : elle l'est pour le produit scalaire défini par $q_1$, pas pour le produit scalaire usuel.
:::

:::contre-exemple L'hypothèse « définie positive » est nécessaire
$x^2 - y^2$ et $2xy$ n'ont aucune base orthogonale commune : une telle base serait formée de vecteurs propres de $A^{-1}B = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, qui n'a pas de valeur propre réelle.
:::

**Applications** : directions conjuguées communes à une ellipse et à une conique de même centre, petites oscillations, log-concavité du déterminant (développement 2).`
      },
      {
        title: r`10. Deux applications : ellipsoïde d'inertie, analyse des données`,
        content: r`Dans les deux cas, une forme quadratique positive décrit une répartition de points, et le théorème spectral fournit des axes privilégiés.

:::definition Moment d'inertie
Des points $x_1, \dots, x_N$ de $\mathbb{R}^3$ ont pour masses $m_1, \dots, m_N > 0$. Le **moment d'inertie** par rapport à la droite passant par $O$ et dirigée par $u$, de norme $1$, est la somme des masses multipliées par les carrés des distances à cette droite :
$$J(u) = \sum_{i=1}^N m_i\big(\|x_i\|^2 - \langle x_i, u\rangle^2\big) = u^{\mathsf T}Ju, \quad J = \sum_{i=1}^N m_i\big(\|x_i\|^2I_3 - x_ix_i^{\mathsf T}\big).$$
:::

:::propriete Ellipsoïde d'inertie
Si les points ne sont pas tous sur une même droite passant par $O$, $J$ est définie positive.
• La surface d'équation $x^{\mathsf T}Jx = 1$ est un ellipsoïde. Dans la direction $u$, elle est à la distance $\frac{1}{\sqrt{J(u)}}$ de $O$ : l'ellipsoïde est allongé là où l'inertie est faible.
• Ses axes, dirigés par une base orthonormée de vecteurs propres de $J$, sont les **axes principaux d'inertie**.
:::

:::exemple
Quatre masses égales à $1$ sont placées en $(\pm 1, 0, 0)$ et $(0, \pm 2, 0)$. Les distances aux axes donnent $J = \operatorname{diag}(8, 2, 10)$. L'ellipsoïde $8x^2 + 2y^2 + 10z^2 = 1$ est le plus allongé suivant l'axe des $y$, qui porte les masses les plus éloignées.
:::

:::methode Analyse en composantes principales
On observe $N$ points de $\mathbb{R}^k$ (individus décrits par $k$ variables).
1. On centre les données : $x_1 + \cdots + x_N = 0$.
2. On forme la matrice de covariance $V = \dfrac 1N\displaystyle\sum_{i=1}^N x_ix_i^{\mathsf T}$, symétrique positive.
3. La variance des données projetées sur la droite dirigée par $u$, de norme $1$, est $\dfrac 1N\displaystyle\sum_i \langle x_i, u\rangle^2 = u^{\mathsf T}Vu$.
4. D'après le quotient de Rayleigh, elle est maximale pour $u$ vecteur propre associé à la plus grande valeur propre $\lambda_{\max}$ de $V$ : c'est le **premier axe principal**.
5. La part de la variance totale qu'il conserve est $\dfrac{\lambda_{\max}}{\operatorname{tr} V}$.
:::

:::exemple Six points du plan
Les points $\pm(2, 1)$, $\pm(1, 2)$ et $\pm(1, -1)$ sont centrés. On trouve $V = \frac 16\begin{pmatrix} 12 & 6 \\ 6 & 12 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, de valeurs propres $3$, dans la direction $(1, 1)$, et $1$, dans la direction $(1, -1)$. Le premier axe conserve $\frac 34$ de la variance.
:::

<svg class="geo-svg-figure" viewBox="0 0 260 250" width="260" height="250" style="width:100%; max-width:260px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Six points du plan et leur premier axe principal, la droite d'équation y égale x. Des segments perpendiculaires à cet axe joignent chaque point à son projeté." xmlns="http://www.w3.org/2000/svg"><g stroke="var(--text-muted, #64748b)" stroke-width="1"><line x1="15" y1="125" x2="245" y2="125"/><line x1="130" y1="10" x2="130" y2="240"/></g><line x1="25" y1="230" x2="235" y2="20" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><g stroke="var(--fig-orange, #b45309)" stroke-width="1.6" stroke-dasharray="4 3"><line x1="220" y1="80" x2="197.5" y2="57.5"/><line x1="175" y1="35" x2="197.5" y2="57.5"/><line x1="40" y1="170" x2="62.5" y2="192.5"/><line x1="85" y1="215" x2="62.5" y2="192.5"/><line x1="175" y1="170" x2="130" y2="125"/><line x1="85" y1="80" x2="130" y2="125"/></g><g fill="var(--fig-bleu, #2563eb)"><circle cx="220" cy="80" r="5"/><circle cx="175" cy="35" r="5"/><circle cx="40" cy="170" r="5"/><circle cx="85" cy="215" r="5"/><circle cx="175" cy="170" r="5"/><circle cx="85" cy="80" r="5"/></g><g font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)"><text x="116" y="142">O</text><text x="138" y="22" fill="var(--fig-rouge, #dc2626)" font-weight="700">1er axe</text></g></svg>

:::question Pourquoi faut-il centrer les données avant de chercher les axes ?
Sinon, $u^{\mathsf T}Vu$ n'est plus la variance des projections, mais leur moyenne quadratique, qui mélange la dispersion et la position du nuage. Pour un nuage très éloigné de l'origine, l'axe trouvé indiquerait surtout la direction du centre de gravité.
:::`
      },
      {
        title: r`11. Groupe orthogonal et groupe unitaire`,
        content: r`:::definition
$u$ est une **isométrie vectorielle** si elle conserve la norme. Cela équivaut à : $u$ conserve le produit scalaire ; $u$ envoie une (toute) base orthonormée sur une base orthonormée.
:::

:::propriete
Les groupes $O_n(\mathbb{R})$ et $U_n(\mathbb{C})$ sont **compacts**. Le déterminant vaut $1$ ou $-1$ dans le cas réel, et il est de module $1$ dans le cas complexe.
:::

:::theoreme Engendrement
Toute isométrie vectorielle d'un espace euclidien de dimension $n$ est un produit d'au plus $n$ réflexions. La réflexion d'axe normal $a$ est $s_a(x) = x - 2\dfrac{\langle x, a \rangle}{\|a\|^2}a$.
:::

:::theoreme Réduction
Pour $u \in O(E)$, il existe une base orthonormée où la matrice de $u$ est diagonale par blocs, avec des blocs $(1)$, $(-1)$ et $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$.

Un élément de $U_n(\mathbb{C})$ est diagonalisable dans une base orthonormée, à valeurs propres de module $1$.
:::

:::exemple En dimension 3
Tout élément de $SO(E)$ est une rotation, dont l'angle vérifie $\operatorname{tr}(u) = 1 + 2\cos\theta$. La permutation circulaire $(x, y, z) \mapsto (z, x, y)$ est de trace $0$ et de déterminant $1$ : c'est une rotation d'angle $\pm\frac{2\pi}{3}$ autour de la droite dirigée par $(1, 1, 1)$.
:::`
      },
      {
        title: r`12. Endomorphismes normaux, décomposition polaire, valeurs singulières`,
        scope: 'externe',
        content: r`:::definition
$u$ est **normal** si $u u^* = u^* u$, ce qui équivaut à $\|u(x)\| = \|u^*(x)\|$ pour tout $x$.
:::

:::theoreme Réduction des endomorphismes normaux
• **Cas hermitien** : $u$ est normal si et seulement s'il est diagonalisable dans une base orthonormée.
• **Cas euclidien** : $u$ est normal si et seulement s'il existe une base orthonormée où sa matrice est diagonale par blocs, de blocs $(\lambda)$ et $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$ avec $b \neq 0$.
:::

:::theoreme Décomposition polaire
Toute $M \in GL_n(\mathbb{R})$ s'écrit de façon **unique** $M = OS$ avec $O \in O_n(\mathbb{R})$ et $S \in \mathcal{S}_n^{++}(\mathbb{R})$ ; $S$ est la racine carrée positive de $M^{\mathsf T}M$. L'application $(O, S) \mapsto OS$ est un homéomorphisme.
:::

Le même énoncé vaut dans $GL_n(\mathbb{C})$, avec $U$ unitaire et $H$ hermitienne définie positive.

:::contre-exemple Si $M$ n'est pas inversible
Une décomposition $M = OS$ avec $S$ positive existe encore, et $S$ est unique, mais $O$ ne l'est plus : pour $M = 0$, $S = 0$ et toute matrice orthogonale $O$ convient.
:::

:::theoreme Décomposition en valeurs singulières
Pour $M \in \mathcal{M}_{m,n}(\mathbb{R})$ de rang $r$, il existe $U \in O_m(\mathbb{R})$ et $V \in O_n(\mathbb{R})$ telles que $M = U \Sigma V^{\mathsf T}$, où $\Sigma$ a pour seuls coefficients non nuls $\sigma_1 \geq \dots \geq \sigma_r > 0$, sur la diagonale.
:::

:::propriete Valeurs singulières
• Les $\sigma_i^2$ sont les valeurs propres non nulles de $M^{\mathsf T} M$.
• $\|M\| = \sigma_1$ et $\sum_{i,j} m_{ij}^2 = \sum_i \sigma_i^2$.
• L'image de la sphère unité par $M \in GL_n(\mathbb{R})$ est un ellipsoïde de demi-axes $\sigma_1, \dots, \sigma_n$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Réduire une forme quadratique par la méthode de Gauss',
        example: r`$q(x, y, z) = x^2 + 3y^2 + 3z^2 + 2xy + 4xz$, puis $q'(x, y, z) = xy + yz + zx$, sur $\mathbb{R}^3$.`,
        steps: [
          r`**1. Regrouper tous les termes en $x$.** $x^2 + 2x(y + 2z) = (x + y + 2z)^2 - (y + 2z)^2$. Il reste $3y^2 + 3z^2 - y^2 - 4yz - 4z^2 = 2y^2 - 4yz - z^2$.`,
          r`**2. Recommencer avec $y$.** $2y^2 - 4yz = 2(y - z)^2 - 2z^2$. Finalement
$$q = (x + y + 2z)^2 + 2(y - z)^2 - 3z^2.$$`,
          r`**3. Lire le résultat.** Les trois formes linéaires sont indépendantes (système triangulaire) : $q$ est de rang $3$ et de signature $(2, 1)$. Contrôle : le déterminant de la matrice de $q$ vaut $-6$, produit de $1$, $2$ et $-3$, car la matrice de passage est triangulaire de déterminant $1$.`,
          r`**4. Cas sans carré.** $q' = xy + z(x + y) = (x + z)(y + z) - z^2$, donc
$$q' = \tfrac{1}{4}(x + y + 2z)^2 - \tfrac{1}{4}(x - y)^2 - z^2.$$
La signature est $(1, 2)$.`,
          r`**5. Base orthogonale.** Pour $q$, on résout $x + y + 2z = \alpha$, $y - z = \beta$, $z = \gamma$ : $z = \gamma$, $y = \beta + \gamma$, $x = \alpha - \beta - 3\gamma$. Une base orthogonale est donc $(1, 0, 0)$, $(-1, 1, 0)$, $(-3, 1, 1)$, sur laquelle $q$ vaut $1$, $2$, $-3$.`
        ]
      },
      {
        title: 'Méthode : Réduire simultanément deux formes quadratiques',
        example: r`$q_1(x, y) = 2x^2 + 2xy + y^2$ et $q_2(x, y) = 2x^2 + 6xy + 3y^2$ sur $\mathbb{R}^2$.`,
        steps: [
          r`**1. Vérifier l'hypothèse.** $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ a pour mineurs dominants $2$ et $1$ : $q_1$ est définie positive. On note $B = \begin{pmatrix} 2 & 3 \\ 3 & 3 \end{pmatrix}$.`,
          r`**2. Résoudre $\det(B - \lambda A) = 0$.** $(2 - 2\lambda)(3 - \lambda) - (3 - \lambda)^2 = (3 - \lambda)(-1 - \lambda)$ : on trouve $\lambda = 3$ et $\lambda = -1$.`,
          r`**3. Déterminer les vecteurs associés.** $B - 3A = \begin{pmatrix} -4 & 0 \\ 0 & 0 \end{pmatrix}$ donne $e_1 = (0, 1)$. $B + A = \begin{pmatrix} 4 & 4 \\ 4 & 4 \end{pmatrix}$ donne $e_2 = (1, -1)$. Ils sont automatiquement orthogonaux pour $q_1$, car les valeurs de $\lambda$ sont distinctes.`,
          r`**4. Normer pour $q_1$.** $q_1(e_1) = 1$ et $q_1(e_2) = 2 - 2 + 1 = 1$. Avec $P = \begin{pmatrix} 0 & 1 \\ 1 & -1 \end{pmatrix}$, on a $P^{\mathsf T}AP = I_2$ et $P^{\mathsf T}BP = \operatorname{diag}(3, -1)$.`,
          r`**5. Exploiter.** Pour tout $(x, y)$, $-q_1(x, y) \leq q_2(x, y) \leq 3q_1(x, y)$, et ces constantes sont les meilleures possibles.`
        ]
      },
      {
        title: 'Méthode : Écrire une décomposition polaire et une décomposition en valeurs singulières (externe)',
        example: r`$M = \begin{pmatrix} 2 & -2 \\ 1 & 1 \end{pmatrix}$`,
        steps: [
          r`**1. Diagonaliser $M^{\mathsf T}M$.** $M^{\mathsf T}M = \begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}$ a pour valeurs propres $8$ et $2$, de vecteurs propres unitaires $v_1 = \frac{1}{\sqrt 2}(1, -1)$ et $v_2 = \frac{1}{\sqrt 2}(1, 1)$. Les valeurs singulières sont $\sigma_1 = 2\sqrt 2$ et $\sigma_2 = \sqrt 2$.`,
          r`**2. Racine carrée positive.** $S = \sigma_1 v_1 v_1^{\mathsf T} + \sigma_2 v_2 v_2^{\mathsf T} = \frac{\sqrt 2}{2}\begin{pmatrix} 3 & -1 \\ -1 & 3 \end{pmatrix}$, de déterminant $\sigma_1\sigma_2 = 4 = \det M$.`,
          r`**3. Facteur orthogonal.** $S^{-1} = \frac{\sqrt 2}{8}\begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$, donc $O = MS^{-1} = \frac{\sqrt 2}{2}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$ : c'est la rotation d'angle $\frac{\pi}{4}$, et $M = OS$.`,
          r`**4. Valeurs singulières.** On pose $u_i = \frac{1}{\sigma_i}Mv_i$ : ici $u_1 = (1, 0)$ et $u_2 = (0, 1)$. Donc $M = U\Sigma V^{\mathsf T}$ avec $U = I_2$, $\Sigma = \operatorname{diag}(2\sqrt 2, \sqrt 2)$ et $V$ de colonnes $v_1, v_2$.`,
          r`**5. Interprétation.** L'image du cercle unité est l'ellipse d'axes portés par $u_1$ et $u_2$, de demi-axes $2\sqrt 2$ et $\sqrt 2$. L'aire est multipliée par $4$.`
        ]
      }
    ],
    developments: [
      {
        title: r`Loi d'inertie de Sylvester et orbites de la congruence`,
        lessons: agregLecons([157, 170, 171], [116, 127, 311, 322]),
        statement: r`Soit $E$ un espace vectoriel réel de dimension $n \geq 1$ et $q$ une forme quadratique sur $E$.
1. Il existe des entiers $p, s$ et une base de $E$ où $q(x) = x_1^2 + \dots + x_p^2 - x_{p+1}^2 - \dots - x_{p+s}^2$.
2. Le couple $(p, s)$ ne dépend pas de la base choisie : $p$ (resp. $s$) est la dimension maximale d'un sous-espace sur lequel $q$ est définie positive (resp. définie négative).
3. Deux matrices de $\mathcal{S}_n(\mathbb{R})$ sont congruentes si et seulement si elles ont la même signature. Il y a $\frac{(n+1)(n+2)}{2}$ classes de congruence.
4. La signature est localement constante sur $\mathcal{S}_n(\mathbb{R}) \cap GL_n(\mathbb{R})$ : les classes de matrices inversibles sont des ouverts de $\mathcal{S}_n(\mathbb{R})$.`,
        proof: r`:::idee
La signature semble dépendre de la base choisie. On montre que $p$ est une dimension maximale, définie sans aucune base : deux sous-espaces qui ne se rencontrent qu'en $0$ ne peuvent pas être trop grands.
:::

Notons $b$ la forme polaire de $q$.

**Étape 1 : existence (point 1).** Montrons par récurrence sur $n$ que $q$ admet une base orthogonale. Si $q = 0$ ou si $n = 1$, toute base convient. Sinon $n \geq 2$ et il existe $e_1$ tel que $q(e_1) \neq 0$. Posons $H = \{e_1\}^{\perp}$. Pour tout $x \in E$, le vecteur $x - \frac{b(x, e_1)}{q(e_1)}e_1$ appartient à $H$, donc $E = \mathbb{R}e_1 + H$. La somme est directe, car $b(\lambda e_1, e_1) = \lambda q(e_1)$ n'est nul que si $\lambda = 0$. Ainsi $\dim H = n - 1$.

L'hypothèse de récurrence, appliquée à la restriction de $q$ à $H$, donne une base orthogonale $(e_2, \dots, e_n)$ de $H$, et $(e_1, \dots, e_n)$ est orthogonale.

On remplace chaque $e_i$ tel que $q(e_i) \neq 0$ par $\frac{e_i}{\sqrt{|q(e_i)|}}$, puis on range les vecteurs selon que $q$ y vaut $1$, $-1$ ou $0$. On obtient la forme annoncée.

**Étape 2 : unicité (point 2).** Soit $(e_i)$ une base comme en 1. Posons $E_+ = \operatorname{Vect}(e_1, \dots, e_p)$ et $G = \operatorname{Vect}(e_{p+1}, \dots, e_n)$. La forme $q$ est définie positive sur $E_+$, de dimension $p$, et négative ou nulle sur $G$, de dimension $n - p$.
Soit $F$ un sous-espace sur lequel $q$ est définie positive. Si $x \in F \cap G$, alors $q(x) \leq 0$, donc $x = 0$. Ainsi $F \cap G = \{0\}$ et $\dim F \leq n - \dim G = p$. L'entier $p$ est donc bien le maximum annoncé, qui ne fait pas intervenir la base. Le même raisonnement appliqué à $-q$ donne le résultat pour $s$.

**Étape 3 : classification (point 3).** Deux matrices congruentes représentent la même forme quadratique dans deux bases : elles ont la même signature d'après 2. Réciproquement, d'après 1, une matrice de signature $(p, s)$ est congruente à $\operatorname{diag}(I_p, -I_s, 0)$, et la congruence est une relation d'équivalence. Les classes correspondent donc aux couples $(p, s) \in \mathbb{N}^2$ tels que $p + s \leq n$. Il y en a $\sum_{k=0}^{n}(k + 1) = \frac{(n+1)(n+2)}{2}$.

**Étape 4 : stabilité (point 4).** Soit $A_0$ symétrique inversible, de signature $(p, n - p)$, et $E_+$, $E_-$ des sous-espaces de $\mathbb{R}^n$, de dimensions $p$ et $n - p$, sur lesquels $q_0 : x \mapsto x^{\mathsf T}A_0x$ est respectivement définie positive et définie négative.

La sphère unité euclidienne de $E_+$ est compacte (éventuellement vide) et $q_0$ y est continue et strictement positive : il existe $\alpha > 0$ tel que $q_0(x) \geq \alpha\|x\|^2$ sur $E_+$. Quitte à diminuer $\alpha$, on a aussi $q_0(x) \leq -\alpha\|x\|^2$ sur $E_-$.
Soit $A$ symétrique telle que $\|A - A_0\| < \alpha$ (norme subordonnée). Pour tout $x \neq 0$, $|x^{\mathsf T}(A - A_0)x| \leq \|A - A_0\|\,\|x\|^2 < \alpha\|x\|^2$.

Donc $x^{\mathsf T}Ax > 0$ sur $E_+ \setminus \{0\}$ et $x^{\mathsf T}Ax < 0$ sur $E_- \setminus \{0\}$. D'après 2, la signature $(p', s')$ de $A$ vérifie $p' \geq p$ et $s' \geq n - p$. Comme $p' + s' \leq n$, on conclut que $(p', s') = (p, n - p)$. $\blacksquare$`,
        tips: [
          r`Donner le sens géométrique de $p$ et de $s$ dès l'énoncé : c'est ce que l'on attend dans une leçon sur les formes quadratiques.`,
          r`Le point 4 a une belle application : le nombre de valeurs propres strictement négatives de la hessienne ne change pas au voisinage d'un point critique non dégénéré.`,
          r`Question naturelle : que devient l'énoncé sur $\mathbb{C}$ ? Réponse : seul le rang subsiste, car $-1$ est un carré ; il y a $n + 1$ classes.`
        ]
      },
      {
        title: 'Réduction simultanée et log-concavité stricte du déterminant',
        lessons: agregLecons([157, 170, 171, 181, 253], [127, 311, 321, 322]),
        statement: r`1. Soit $A \in \mathcal{S}_n^{++}(\mathbb{R})$ et $B \in \mathcal{S}_n(\mathbb{R})$. Il existe $P \in GL_n(\mathbb{R})$ telle que $P^{\mathsf T}AP = I_n$ et que $P^{\mathsf T}BP$ soit diagonale.
2. Soit $A, B \in \mathcal{S}_n^{++}(\mathbb{R})$ et $t \in [0 ; 1]$. Alors $\det\big(tA + (1-t)B\big) \geq (\det A)^{t}(\det B)^{1-t}$. Si $t \in\ ]0 ; 1[$, il y a égalité si et seulement si $A = B$.
3. Soit $C$ une partie convexe et compacte de $\mathcal{S}_n^{+}(\mathbb{R})$ contenant au moins une matrice inversible. Alors la fonction $\det$ atteint son maximum sur $C$ en un **unique** point.`,
        proof: r`:::idee
La réduction simultanée transforme une inégalité entre matrices en une inégalité entre nombres. Il ne reste plus qu'à utiliser la concavité du logarithme sur chaque coefficient diagonal.
:::

**Étape 1 : réduction simultanée (point 1).** **Comme $A$ est définie positive**, l'application $(X, Y) \mapsto X^{\mathsf T}AY$ est un produit scalaire sur $\mathbb{R}^n$. Soit $Q$ une matrice dont les colonnes forment une base orthonormée pour ce produit scalaire (il en existe, par le procédé de Gram-Schmidt) : $Q^{\mathsf T}AQ = I_n$, et $Q$ est inversible. La matrice $Q^{\mathsf T}BQ$ est symétrique réelle. Par le théorème spectral, il existe $O \in O_n(\mathbb{R})$ telle que $O^{\mathsf T}(Q^{\mathsf T}BQ)O = D$ soit diagonale. Posons $P = QO$. Alors
$$P^{\mathsf T}AP = O^{\mathsf T}I_nO = I_n \qquad \text{et} \qquad P^{\mathsf T}BP = D.$$

**Étape 2 : l'inégalité (point 2).** Avec $R = P^{-1}$, on a $A = R^{\mathsf T}R$ et $B = R^{\mathsf T}DR$, où $D = \operatorname{diag}(d_1, \dots, d_n)$. Comme $B$ est définie positive, $D = P^{\mathsf T}BP$ l'est aussi, donc $d_i > 0$ pour tout $i$. Alors $tA + (1-t)B = R^{\mathsf T}\big(tI_n + (1-t)D\big)R$, d'où
$$\det\big(tA + (1-t)B\big) = (\det R)^2 \prod_{i=1}^n \big(t + (1-t)d_i\big).$$
La fonction $\ln$ est concave sur $]0 ; +\infty[$, donc
$$\ln\big(t \times 1 + (1-t)d_i\big) \geq t\ln 1 + (1-t)\ln d_i = (1-t)\ln d_i.$$
En sommant puis en passant à l'exponentielle, $\prod_i \big(t + (1-t)d_i\big) \geq \big(\prod_i d_i\big)^{1-t}$. Or $\det A = (\det R)^2$ et $\det B = (\det R)^2\prod_i d_i$, donc
$$\det\big(tA + (1-t)B\big) \geq (\det R)^{2t}(\det R)^{2(1-t)}\Big(\prod_i d_i\Big)^{1-t} = (\det A)^t(\det B)^{1-t}.$$

*Cas d'égalité.* Soit $t \in\ ]0 ; 1[$. Tous les facteurs étant strictement positifs, l'égalité impose l'égalité pour chaque $i$. Comme $\ln$ est **strictement** concave, cela impose $d_i = 1$ pour tout $i$, c'est-à-dire $D = I_n$ et $B = R^{\mathsf T}R = A$. La réciproque est immédiate.

**Étape 3 : l'unicité du maximum (point 3).** La fonction $\det$ est continue sur le compact non vide $C$ : elle y atteint son maximum $m$. Comme $C$ contient une matrice positive et inversible, donc définie positive, on a $m > 0$.

Soit $A$ et $B$ deux points de $C$ où ce maximum est atteint. Ces matrices sont positives et inversibles : elles sont définies positives. Si $A \neq B$, la matrice $\frac{1}{2}(A + B)$ appartient à $C$ par convexité et, d'après 2,
$$\det\left(\frac{A + B}{2}\right) > \sqrt{\det A \det B} = m,$$
ce qui contredit la définition de $m$. Donc $A = B$. $\blacksquare$`,
        tips: [
          r`Dire « log-concave » et non « log-convexe » : c'est $\ln \circ \det$ qui est concave sur $\mathcal{S}_n^{++}(\mathbb{R})$.`,
          r`Le point 3 sert à prouver l'unicité d'un ellipsoïde de volume extrémal, ou que tout sous-groupe compact de $GL_n(\mathbb{R})$ conserve un produit scalaire : garder l'une de ces applications en réserve pour les questions.`,
          r`Dans une leçon sur la convexité, faire remarquer que $\mathcal{S}_n^{++}(\mathbb{R})$ est un cône convexe : sans cela, l'énoncé 2 n'a pas de sens.`
        ]
      },
      {
        title: r`Réduction des endomorphismes normaux d'un espace euclidien`,
        scope: 'externe',
        lessons: agregLecons([151, 158, 161], []),
        statement: r`Soit $E$ un espace euclidien de dimension $n \geq 1$ et $u \in \mathcal{L}(E)$ tel que $uu^* = u^*u$. Il existe une base orthonormée de $E$ dans laquelle la matrice de $u$ est diagonale par blocs, chaque bloc étant de la forme
$$(\lambda), \ \lambda \in \mathbb{R}, \qquad \text{ou} \qquad \begin{pmatrix} a & -b \\ b & a \end{pmatrix}, \ a \in \mathbb{R},\ b > 0.$$
**Conséquences.** Réduction des endomorphismes symétriques, antisymétriques et orthogonaux ; connexité par arcs de $SO(E)$.`,
        proof: r`:::idee
On découpe l'espace en morceaux de dimension $1$ ou $2$, stables à la fois par $u$ et par $u^*$. La stabilité par $u^*$ garantit que l'orthogonal de chaque morceau est encore stable.
:::

**Étape 1 : un lemme.** Soit $F$ un sous-espace stable par $u$ **et** par $u^*$. Alors $F^{\perp}$ est stable par $u$ et par $u^*$ : pour $x \in F^{\perp}$ et $y \in F$, $\langle u(x), y \rangle = \langle x, u^*(y) \rangle = 0$ et $\langle u^*(x), y \rangle = \langle x, u(y) \rangle = 0$. De plus, l'adjoint de l'endomorphisme induit par $u$ sur $F$ (ou sur $F^{\perp}$) est l'endomorphisme induit par $u^*$. Les endomorphismes induits sont donc encore normaux.

**Étape 2 : il existe un sous-espace $F$ de dimension $1$ ou $2$, stable par $u$ et par $u^*$, sur lequel $u$ a la forme voulue.** L'endomorphisme $s = \frac{1}{2}(u + u^*)$ est symétrique : il a une valeur propre réelle $a$. Soit $V = \ker(s - a\,\mathrm{id})$, non nul.

Comme $u$ et $u^*$ commutent, ils commutent avec $s$, donc $V$ est stable par $u$ et par $u^*$. Soit $w$ l'endomorphisme de $V$ induit par $u - a\,\mathrm{id}$. Sur $V$, on a $u + u^* = 2a\,\mathrm{id}$, donc $w^* = u^* - a\,\mathrm{id} = -(u - a\,\mathrm{id}) = -w$ : $w$ est antisymétrique. En particulier, $\langle w(x), x \rangle = 0$ pour tout $x \in V$.

L'endomorphisme $w^2 = -w^*w$ de $V$ est symétrique : il a un vecteur propre $x$ de norme $1$. Sa valeur propre est $\langle w^2(x), x \rangle = -\|w(x)\|^2$, que l'on note $-b^2$ avec $b = \|w(x)\| \geq 0$.

• Si $b = 0$, alors $w(x) = 0$, donc $u(x) = ax$ et $u^*(x) = 2ax - u(x) = ax$. La droite $F = \mathbb{R}x$ convient.
• Si $b > 0$, posons $y = \frac{1}{b}w(x)$, de norme $1$ et orthogonal à $x$. On a $w(x) = by$ et $w(y) = \frac{1}{b}w^2(x) = -bx$. Le plan $F = \operatorname{Vect}(x, y)$ est stable par $w$, donc par $u = a\,\mathrm{id} + w$ et par $u^* = a\,\mathrm{id} - w$. Dans la base orthonormée $(x, y)$, la matrice de $u$ est $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$.

**Étape 3 : récurrence.** Le résultat est clair pour $n = 1$. Si $n \geq 2$, on choisit $F$ comme à l'étape 2. Si $F = E$, c'est terminé. Sinon, l'endomorphisme induit sur $F^{\perp}$ est normal d'après l'étape 1, et $1 \leq \dim F^{\perp} < n$. L'hypothèse de récurrence donne une base orthonormée de $F^{\perp}$. On la réunit à celle de $F$ : la base obtenue est orthonormée, car $E = F \oplus F^{\perp}$.

**Conséquences.** Écrivons que la matrice par blocs est symétrique, antisymétrique ou orthogonale.
• $u$ symétrique : aucun bloc de taille $2$ (car $b > 0$) ; on retrouve le théorème spectral ; la preuve a seulement utilisé le fait qu'un endomorphisme symétrique a une valeur propre réelle.
• $u$ antisymétrique : $\lambda = 0$ et $a = 0$. Le rang de $u$ est pair.
• $u$ orthogonal : $\lambda = \pm 1$ et $a^2 + b^2 = 1$ ; les blocs de taille $2$ sont des rotations d'angle $\theta \in\ ]0 ; \pi[$.

*Connexité par arcs de $SO(E)$.* Si $\det u = 1$, les coefficients $-1$ sont en nombre pair ; on les groupe par deux en blocs de rotation d'angle $\pi$. En remplaçant chaque angle $\theta$ par $\tau\theta$, avec $\tau \in [0 ; 1]$, on obtient un chemin continu dans $SO(E)$ de $\mathrm{id}$ à $u$. $\blacksquare$`,
        tips: [
          r`Mettre en avant le fait que l'orthogonal d'un sous-espace stable par $u$ est stable par $u^*$ : c'est l'outil proprement euclidien de la preuve.`,
          r`Traiter en exemple une rotation de $\mathbb{R}^3$ donnée par sa matrice : l'axe est un bloc $(1)$, le plan orthogonal un bloc de rotation.`,
          r`Si l'on demande pourquoi $s$ a une valeur propre réelle : maximiser $x \mapsto \langle s(x), x \rangle$ sur la sphère unité, compacte.`
        ]
      },
      {
        title: 'Décomposition polaire : un homéomorphisme, et les sous-groupes compacts maximaux',
        scope: 'externe',
        lessons: agregLecons([106, 157, 158, 203], []),
        statement: r`1. L'application $\Phi : O_n(\mathbb{R}) \times \mathcal{S}_n^{++}(\mathbb{R}) \to GL_n(\mathbb{R})$, $(O, S) \mapsto OS$, est un homéomorphisme.
2. Si $G$ est un sous-groupe compact de $GL_n(\mathbb{R})$ contenant $O_n(\mathbb{R})$, alors $G = O_n(\mathbb{R})$.`,
        proof: r`:::idee
$M^{\mathsf T}M$ ne garde de $M$ que sa partie symétrique : sa racine carrée positive donne $S$. L'unicité de cette racine et la compacité de $O_n(\mathbb{R})$ donnent la continuité de l'inverse.
:::

**Lemme (racine carrée).** Toute $H \in \mathcal{S}_n^{++}(\mathbb{R})$ possède une unique racine carrée dans $\mathcal{S}_n^{++}(\mathbb{R})$.
*Existence.* Par le théorème spectral, $H = U\operatorname{diag}(h_1, \dots, h_n)U^{\mathsf T}$, avec $U$ orthogonale et $h_i > 0$. La matrice $U\operatorname{diag}(\sqrt{h_1}, \dots, \sqrt{h_n})U^{\mathsf T}$ convient.
*Unicité.* Soit $T$ un polynôme tel que $T(h_i) = \sqrt{h_i}$ pour tout $i$ (interpolation de Lagrange). Soit $S \in \mathcal{S}_n^{++}(\mathbb{R})$ telle que $S^2 = H$. Si $\sigma > 0$ est une valeur propre de $S$, alors $\sigma^2$ est une valeur propre de $H$, donc $T(\sigma^2) = \sigma$. Comme $S$ est diagonalisable, $T(S^2) = S$, c'est-à-dire $S = T(H)$. La matrice $S$ est donc entièrement déterminée par $H$.

**Étape 1 : $\Phi$ est bijective.** L'application $\Phi$ est bien définie et continue. Soit $M \in GL_n(\mathbb{R})$. La matrice $M^{\mathsf T}M$ est symétrique et, pour $x \neq 0$, $x^{\mathsf T}M^{\mathsf T}Mx = \|Mx\|^2 > 0$ : elle est définie positive.
*Injectivité.* Si $M = OS$, alors $M^{\mathsf T}M = SO^{\mathsf T}OS = S^2$. D'après le lemme, $S$ est la racine carrée positive de $M^{\mathsf T}M$, et $O = MS^{-1}$ : le couple est unique.
*Surjectivité.* Soit $S$ la racine carrée positive de $M^{\mathsf T}M$ et $O = MS^{-1}$. Alors $O^{\mathsf T}O = S^{-1}M^{\mathsf T}MS^{-1} = S^{-1}S^2S^{-1} = I_n$, donc $O$ est orthogonale et $M = OS$.

**Étape 2 : $\Phi^{-1}$ est continue.** Soit $M_k = O_kS_k \to M = OS$ dans $GL_n(\mathbb{R})$.

Le groupe $O_n(\mathbb{R})$ est compact, car fermé (défini par $O^{\mathsf T}O = I_n$) et borné dans $\mathcal{M}_n(\mathbb{R})$. Montrons que $O$ est la seule valeur d'adhérence de $(O_k)$. Si une suite extraite $(O_{\varphi(k)})$ converge vers $O'$, alors $O' \in O_n(\mathbb{R})$ et
$$S_{\varphi(k)} = O_{\varphi(k)}^{\mathsf T}M_{\varphi(k)} \longrightarrow O'^{\mathsf T}M =: S'.$$
La matrice $S'$ est limite de matrices symétriques positives : elle est symétrique positive, car ces conditions sont fermées. Elle est inversible, comme produit de matrices inversibles : elle est donc définie positive. Ainsi $M = O'S'$ et, par unicité, $O' = O$. Une suite d'un compact qui n'a qu'une seule valeur d'adhérence converge vers elle : $O_k \to O$. Enfin $S_k = O_k^{\mathsf T}M_k \to O^{\mathsf T}M = S$.

**Étape 3 : sous-groupes compacts (point 2).** Soit $M \in G$, de décomposition polaire $M = OS$. Comme $O \in O_n(\mathbb{R}) \subset G$, on a $S = O^{-1}M \in G$, donc $S^k \in G$ pour tout $k \in \mathbb{Z}$.

Le groupe $G$ étant borné, la suite $(S^k)_{k \in \mathbb{Z}}$ l'est aussi. Or, si $\sigma$ est une valeur propre de $S$, $\sigma^k$ est une valeur propre de $S^k$, donc $\sigma^k \leq \|S^k\|$ pour la norme subordonnée. Si $\sigma > 1$, on fait tendre $k$ vers $+\infty$ ; si $\sigma < 1$, vers $-\infty$ : dans les deux cas on contredit la bornitude. Donc $\sigma = 1$ pour toute valeur propre et, $S$ étant diagonalisable, $S = I_n$. Ainsi $M = O \in O_n(\mathbb{R})$. $\blacksquare$`,
        tips: [
          r`L'argument de la valeur d'adhérence unique doit être énoncé avec son hypothèse : la suite prend ses valeurs dans un **compact**.`,
          r`Prolongement topologique : $\mathcal{S}_n^{++}(\mathbb{R})$ est convexe, donc connexe par arcs ; $GL_n(\mathbb{R})$ a autant de composantes connexes que $O_n(\mathbb{R})$, c'est-à-dire deux.`,
          r`Pour une matrice non inversible, l'existence s'obtient par densité de $GL_n(\mathbb{R})$ et compacité de $O_n(\mathbb{R})$ ; l'unicité de $O$ est perdue (penser à $M = 0$).`
        ]
      },
      {
        title: 'Déterminants de Gram : distance à un sous-espace et inégalité de Hadamard',
        lessons: agregLecons([149, 161, 170], [112, 126, 319]),
        statement: r`Soit $E$ un espace préhilbertien réel. Pour $x_1, \dots, x_n \in E$, on note $G(x_1, \dots, x_n) = \det\big(\langle x_i, x_j\rangle\big)_{1 \leq i, j \leq n}$.

(a) On a $G(x_1, \dots, x_n) \geq 0$, avec égalité si et seulement si la famille est liée.

(b) Si $(x_1, \dots, x_n)$ est libre, de sous-espace engendré $F$, alors pour tout $x \in E$ : $d(x, F)^2 = \dfrac{G(x_1, \dots, x_n, x)}{G(x_1, \dots, x_n)}$.

(c) **Inégalité de Hadamard.** Si $M \in \mathcal{M}_n(\mathbb{R})$ a pour colonnes $C_1, \dots, C_n$, alors $|\det M| \leq \|C_1\| \cdots \|C_n\|$ (norme euclidienne). Lorsque les colonnes sont toutes non nulles, il y a égalité si et seulement si elles sont deux à deux orthogonales.`,
        proof: r`:::idee
Remplacer un vecteur par son projeté ne change que le dernier coefficient de la matrice de Gram. Un déterminant de Gram est donc un produit de carrés de distances, et une distance est toujours plus petite qu'une norme.
:::

**Étape 1 : signe du déterminant (a).** Si $\sum_j \lambda_jx_j = 0$ avec des $\lambda_j$ non tous nuls, alors $\sum_j \lambda_j\langle x_i, x_j\rangle = 0$ pour tout $i$ : les colonnes de la matrice de Gram vérifient la même relation, donc $G = 0$.

Si la famille est libre, elle engendre un espace euclidien de dimension $n$. Soit $M \in \mathcal{M}_n(\mathbb{R})$ la matrice de ses coordonnées dans une base orthonormée. La matrice de Gram est $M^{\mathsf{T}}M$, donc $G = (\det M)^2 > 0$, car $M$ est inversible.

**Étape 2 : distance à un sous-espace (b).** Comme $F$ est de dimension finie, on écrit $x = p + h$ avec $p \in F$ le projeté orthogonal de $x$ et $h \in F^\perp$. Alors $d(x, F) = \|h\|$. De plus, $\langle x_i, x\rangle = \langle x_i, p\rangle$ pour tout $i$, et $\langle x, x\rangle = \langle p, p\rangle + \|h\|^2$.

Dans la matrice de Gram de $(x_1, \dots, x_n, x)$, on peut donc remplacer $x$ par $p$ partout, à condition d'ajouter $\|h\|^2$ au dernier coefficient diagonal. Par linéarité du déterminant par rapport à la dernière colonne,
$$G(x_1, \dots, x_n, x) = G(x_1, \dots, x_n, p) + \begin{vmatrix} \langle x_1, x_1\rangle & \cdots & \langle x_1, x_n\rangle & 0 \\ \vdots & & \vdots & \vdots \\ \langle x_n, x_1\rangle & \cdots & \langle x_n, x_n\rangle & 0 \\ \langle p, x_1\rangle & \cdots & \langle p, x_n\rangle & \|h\|^2 \end{vmatrix}.$$
Le premier terme est nul d'après (a), car $p \in F$. Le second vaut $\|h\|^2\,G(x_1, \dots, x_n)$, par développement selon la dernière colonne. Il reste à diviser par $G(x_1, \dots, x_n) \neq 0$.

**Étape 3 : inégalité de Hadamard (c).** Si les colonnes sont liées, $\det M = 0$ et l'inégalité est vraie. Supposons-les libres et posons $F_0 = \{0\}$, $F_j = \operatorname{Vect}(C_1, \dots, C_j)$. Comme $G(C_1) = \|C_1\|^2 = d(C_1, F_0)^2$, le point (b), appliqué de proche en proche, donne
$$(\det M)^2 = \det(M^{\mathsf{T}}M) = G(C_1, \dots, C_n) = \prod_{j = 1}^{n} d(C_j, F_{j - 1})^2 \leq \prod_{j = 1}^{n} \|C_j\|^2,$$
puisque $d(C_j, F_{j - 1}) \leq \|C_j - 0\|$.

**Étape 4 : cas d'égalité**, les colonnes étant non nulles. S'il y a égalité, alors $\det M \neq 0$ : les colonnes sont libres, et $d(C_j, F_{j - 1}) = \|C_j\|$ pour tout $j$, car un produit de facteurs strictement positifs ne peut atteindre le produit de ses majorants que si chaque facteur atteint le sien.

Si $p_j$ est le projeté de $C_j$ sur $F_{j - 1}$, le théorème de Pythagore donne $\|C_j\|^2 = \|p_j\|^2 + d(C_j, F_{j - 1})^2$, donc $p_j = 0$ et $C_j \perp F_{j - 1}$. Les colonnes sont donc deux à deux orthogonales. Réciproquement, si elles le sont, $M^{\mathsf{T}}M$ est diagonale, de coefficients $\|C_j\|^2$, et il y a égalité. $\blacksquare$`,
        tips: [
          r`Interprétation à donner : $|\det M|$ est le volume du parallélépipède construit sur les colonnes. À longueurs d'arêtes fixées, il est maximal quand les arêtes sont orthogonales.`,
          r`Conséquence : si tous les coefficients de $M$ vérifient $|m_{ij}| \leq 1$, alors $|\det M| \leq n^{n/2}$. La borne est atteinte pour $n = 2$ par $\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, mais pas pour $n = 3$ : l'égalité imposerait $\|C_j\| = \sqrt{3}$ pour tout $j$, donc des coefficients tous égaux à $\pm 1$ ; le déterminant serait alors entier, et $3\sqrt{3}$ ne l'est pas.`,
          r`Application du point (b) : le minimum de $\int_0^1 (t^2 - at - b)^2\,dt$ est un quotient de deux déterminants de Hilbert, égal à $\frac{1}{180}$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Une matrice symétrique réelle dont tous les mineurs principaux dominants sont positifs ou nuls est positive.`, v: false, a: r`$\begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$ a pour mineurs dominants $0$ et $0$, mais elle a la valeur propre $-1$. Le critère des mineurs dominants ne vaut qu'avec des inégalités strictes, et pour « définie positive ».` },
      { q: r`Si $q$ est une forme quadratique non dégénérée sur $E$ et si $F$ est un sous-espace de $E$, alors $E = F \oplus F^{\perp}$.`, v: false, a: r`Pour $q(x, y) = x^2 - y^2$ sur $\mathbb{R}^2$ et $F = \mathbb{R}(1, 1)$, on a $F^{\perp} = F$. Les dimensions s'ajoutent bien à $2$, mais la somme n'est pas directe. C'est vrai pour tout $F$ si $q$ est définie.` },
      { q: r`Si $A$ est symétrique réelle définie positive et $B$ symétrique réelle, alors $AB$ est diagonalisable sur $\mathbb{R}$.`, v: true, a: r`Soit $R$ la racine carrée positive de $A$. Alors $AB = R(RBR)R^{-1}$ est semblable à $RBR$, qui est symétrique réelle, donc diagonalisable. Pourtant $AB$ n'est pas symétrique en général.` },
      { q: r`Une matrice orthogonale réelle diagonalisable sur $\mathbb{R}$ est symétrique.`, v: true, a: r`Ses valeurs propres sont $\pm 1$. Si $Ox = x$ et $Oy = -y$, alors $\langle x, y \rangle = \langle Ox, Oy \rangle = -\langle x, y \rangle$, donc $\langle x, y \rangle = 0$. Les deux sous-espaces propres sont orthogonaux, et leur somme est l'espace entier : $O$ est diagonalisable en base orthonormée, donc symétrique.` },
      { q: r`Deux matrices symétriques réelles congruentes ont les mêmes valeurs propres.`, v: false, a: r`$I_n$ et $4I_n = (2I_n)^{\mathsf T}I_n(2I_n)$ sont congruentes. La congruence ne conserve que le **nombre** de valeurs propres de chaque signe. Elle conserve les valeurs propres si la matrice de passage est orthogonale.` },
      { q: r`Pour toute matrice $A \in \mathcal{M}_{m,n}(\mathbb{R})$, $\operatorname{rg}(A^{\mathsf T}A) = \operatorname{rg}(A)$.`, v: true, a: r`Si $A^{\mathsf T}Ax = 0$, alors $\|Ax\|^2 = x^{\mathsf T}A^{\mathsf T}Ax = 0$, donc $Ax = 0$ : les noyaux sont égaux. Sur $\mathbb{C}$, il faut remplacer $A^{\mathsf T}$ par $A^*$ : pour la colonne $A = \begin{pmatrix} 1 \\ i \end{pmatrix}$, $A^{\mathsf T}A = 0$.` },
      { q: r`L'ensemble des vecteurs $x$ tels que $q(x) = 0$ est un sous-espace vectoriel.`, v: false, a: r`Pour $q(x, y) = xy$ sur $\mathbb{R}^2$, c'est la réunion des deux axes. C'est vrai si $q$ est positive : par l'inégalité de Cauchy-Schwarz, le cône isotrope est alors égal au noyau.` }
    ],
    traps: [
      r`Dire qu'une matrice est positive parce que ses valeurs propres le sont, sans avoir établi qu'elle est **symétrique** : $\begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ a pour seule valeur propre $1$, mais $x^{\mathsf T}Ax < 0$ pour $x = (1, -1)$.`,
      r`Lire la signature sur une somme de carrés de formes **non indépendantes** : $(x - y)^2 + (y - z)^2 + (z - x)^2$ est de signature $(2, 0)$, et non $(3, 0)$.`,
      r`Confondre congruence ($P^{\mathsf T}AP$) et similitude ($P^{-1}AP$). Elles ne coïncident que pour $P$ orthogonale : c'est ce qui rend le théorème spectral si utile.`,
      r`Écrire les équations normales $x = (A^{\mathsf T}A)^{-1}A^{\mathsf T}b$ sans vérifier que les colonnes de $A$ sont indépendantes.`,
      r`Dans une leçon sur les endomorphismes remarquables d'un espace euclidien, proposer un résultat qui n'utilise pas le produit scalaire (lemme des noyaux, décomposition de Dunford) : le jury le considère comme hors sujet.`
    ],
    juryQuestions: [
      { q: r`Quel est le lien entre le discriminant $b^2 - 4ac$ et la forme quadratique $q(x, y) = ax^2 + bxy + cy^2$ sur $\mathbb{R}^2$ ?`, a: r`La matrice de $q$ est $\begin{pmatrix} a & b/2 \\ b/2 & c \end{pmatrix}$, de déterminant $-\frac{1}{4}(b^2 - 4ac)$. Si le discriminant est strictement positif, la signature est $(1, 1)$ et le cône isotrope est formé de deux droites, qui correspondent aux racines. S'il est nul (et $q \neq 0$), le rang est $1$. S'il est strictement négatif, $q$ est définie, du signe de $a$.` },
      { q: r`Combien y a-t-il de classes de congruence dans $\mathcal{S}_n(\mathbb{C})$ ? Et dans $\mathcal{S}_n(\mathbb{R}) \cap GL_n(\mathbb{R})$ ?`, a: r`Sur $\mathbb{C}$, seul le rang compte : $n + 1$ classes. Dans $\mathcal{S}_n(\mathbb{R}) \cap GL_n(\mathbb{R})$, les signatures possibles sont $(p, n - p)$ avec $0 \leq p \leq n$ : il y a aussi $n + 1$ classes.` },
      { q: r`Que peut-on dire d'une matrice symétrique positive dont un coefficient diagonal est nul ?`, a: r`Si $a_{ii} = 0$, toute la ligne $i$ et toute la colonne $i$ sont nulles : pour $j \neq i$, le mineur principal d'indices $i, j$ vaut $-a_{ij}^2$, et il doit être positif ou nul.` },
      { q: r`Pourquoi $\exp : \mathcal{S}_n(\mathbb{R}) \to \mathcal{S}_n^{++}(\mathbb{R})$ est-elle bijective ?`, a: r`Surjective : on diagonalise en base orthonormée et on prend le logarithme des valeurs propres. Injective : si $\exp(A) = H$, un polynôme $T$ tel que $T(h) = \ln h$ pour toute valeur propre $h$ de $H$ donne $A = T(\exp A) = T(H)$, donc $A$ est déterminée par $H$.` },
      { q: r`Pourquoi le minimum du quotient de Rayleigh est-il atteint, et que vaut le gradient en ce point ?`, a: r`La sphère unité est compacte et $x \mapsto \langle Ax, x \rangle$ est continue. En un point $x$ où un extremum est atteint sur la sphère, $2Ax$ est colinéaire à $2x$ (extrema liés) : $x$ est vecteur propre. C'est une preuve de l'existence d'une valeur propre réelle.` },
      { q: r`Un sous-espace stable par un endomorphisme symétrique admet-il un supplémentaire stable ?`, a: r`Oui, son orthogonal : si $F$ est stable par $u$, alors $F^{\perp}$ est stable par $u^* = u$. C'est aussi vrai pour un endomorphisme orthogonal $u$ : $F$ étant de dimension finie et $u$ injectif, $u(F) = F$, donc $F$ est stable par $u^{-1} = u^*$, et $F^{\perp}$ est stable par $u$.` }
    ],
    recap: [
      r`Changement de base : $M \mapsto P^{\mathsf T}MP$ (congruence). Le rang et la signature sont conservés, pas les valeurs propres.`,
      r`Gauss : $q$ est combinaison de carrés de formes linéaires **indépendantes** ; les signes donnent la signature $(p, s)$.`,
      r`$p$ est la dimension maximale d'un sous-espace où $q$ est définie positive.`,
      r`$E = F \oplus F^\perp$ si et seulement si $q$ restreinte à $F$ est non dégénérée.`,
      r`Si $F$ est stable par $u$, $F^\perp$ est stable par $u^*$.`,
      r`Théorème spectral : $A = ODO^{\mathsf T}$ si $A$ est symétrique **réelle** ; le quotient de Rayleigh donne les valeurs propres extrêmes.`,
      r`Réduction simultanée : il faut une forme définie positive ; les coefficients sont les racines de $\det(B - \lambda A)$.`,
      r`Axes principaux d'un nuage centré : vecteurs propres de la matrice de covariance.`,
      r`Décomposition polaire (externe) : $M = OS$, avec $S^2 = M^{\mathsf T}M$.`
    ],
    flashcards: [
      { q: r`Condition pour que $E = F \oplus F^{\perp}$ ?`, a: r`La restriction de $q$ à $F$ est non dégénérée, c'est-à-dire $F \cap F^{\perp} = \{0\}$. C'est toujours vrai dans un espace euclidien.` },
      { q: `Énoncé de la loi d'inertie de Sylvester ?`, a: r`Dans toute base orthogonale pour $q$ réelle, le nombre $p$ de vecteurs où $q > 0$ et le nombre $s$ de vecteurs où $q < 0$ sont les mêmes. Le couple $(p, s)$ est la signature.` },
      { q: r`Interprétation géométrique de $p$ dans la signature $(p, s)$ ?`, a: r`$p$ est la dimension maximale d'un sous-espace sur lequel $q$ est définie positive.` },
      { q: 'Critère des mineurs pour une matrice symétrique réelle ?', a: r`Définie positive si et seulement si les $n$ mineurs principaux dominants sont $> 0$. Positive si et seulement si **tous** les mineurs principaux sont $\geq 0$.` },
      { q: 'Énoncé du théorème spectral matriciel ?', a: r`Si $A$ est symétrique réelle, il existe $O$ orthogonale et $D$ diagonale réelle telles que $A = ODO^{\mathsf T}$. Si $A$ est hermitienne, $A = UDU^*$ avec $U$ unitaire et $D$ diagonale réelle.` },
      { q: 'Énoncé de la réduction simultanée ?', a: r`Si $A \in \mathcal{S}_n^{++}(\mathbb{R})$ et $B \in \mathcal{S}_n(\mathbb{R})$, il existe $P$ inversible telle que $P^{\mathsf T}AP = I_n$ et $P^{\mathsf T}BP$ diagonale, de coefficients les valeurs propres de $A^{-1}B$.` },
      { q: r`Norme subordonnée à la norme euclidienne ?`, a: r`$\|A\| = \sqrt{\lambda_{\max}(A^{\mathsf T}A)}$, la plus grande valeur singulière. Pour $A$ symétrique, $\|A\| = \max|\lambda_i|$.` },
      { q: `Distance à un sous-espace par les déterminants de Gram ?`, a: r`$d(x, F)^2 = \dfrac{G(x_1, \dots, x_k, x)}{G(x_1, \dots, x_k)}$, où $(x_1, \dots, x_k)$ est une base de $F$.` },
      { q: r`Qu'est-ce qu'un endomorphisme normal, et comment se réduit-il sur $\mathbb{C}$ ? (externe)`, a: r`$uu^* = u^*u$. Dans un espace hermitien, cela équivaut à être diagonalisable dans une base orthonormée.` },
      { q: 'Énoncé de la décomposition polaire ? (externe)', a: r`Toute $M \in GL_n(\mathbb{R})$ s'écrit de façon unique $M = OS$, $O$ orthogonale et $S$ symétrique définie positive, avec $S^2 = M^{\mathsf T}M$. La bijection obtenue est un homéomorphisme.` },
      { q: r`Que maximise le premier axe principal d'un nuage de points centré ?`, a: r`La variance des projections, $u^{\mathsf T}Vu$ pour $\|u\| = 1$. C'est un vecteur propre de $V$ associé à sa plus grande valeur propre.` }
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
    X(1, 1, 'Rang d\'une somme de trois carrés', 'Réduire une forme quadratique',
      r`Quel est le rang de la forme quadratique définie sur $\mathbb{R}^3$ par $q(x, y, z) = (x - y)^2 + (y - z)^2 + (z - x)^2$ ?`, '2',
      r`Les trois formes linéaires élevées au carré sont-elles indépendantes ?`,
      r`Cherchez le noyau de la forme polaire : comme $q$ est positive, c'est l'ensemble des vecteurs où $q$ s'annule.`,
      r`La somme des trois formes $x - y$, $y - z$, $z - x$ est nulle : elles ne sont pas indépendantes, et on ne peut pas lire le rang directement. Comme $q \geq 0$, le noyau est $\{q = 0\}$, c'est-à-dire la droite $x = y = z$. Le rang vaut $3 - 1 =$ **2**.`),
    Q(2, 1, 'Signature, trace et déterminant', 'Déterminer une signature',
      r`Une matrice symétrique réelle $A$ de taille $3$ vérifie $\det A > 0$ et $\operatorname{tr} A < 0$. Quelle est la signature $(p ; s)$ de la forme quadratique associée ?`,
      [r`$(1 ; 2)$`, r`$(3 ; 0)$`, r`$(2 ; 1)$`, r`$(0 ; 3)$`], 0,
      r`Raisonnez sur les signes des trois valeurs propres réelles de $A$.`,
      r`Le signe du déterminant donne la parité du nombre de valeurs propres négatives.`,
      r`$A$ a trois valeurs propres réelles, non nulles. Leur produit est strictement positif : il y a un nombre pair de valeurs propres négatives, donc $0$ ou $2$. Si aucune n'était négative, la trace serait strictement positive. Il y en a donc deux, et la signature est $(1 ; 2)$.`),
    X(3, 1, 'Norme d\'un endomorphisme symétrique', 'Appliquer le théorème spectral',
      r`On munit $\mathbb{R}^2$ de la norme euclidienne. Quelle est la norme subordonnée de $A = \begin{pmatrix} 2 & 3 \\ 3 & -6 \end{pmatrix}$ ?`, '7',
      r`$A$ est symétrique : reliez sa norme à ses valeurs propres.`,
      r`La norme est le plus grand **module** d'une valeur propre, qui n'est pas forcément la plus grande valeur propre.`,
      r`$\chi_A = X^2 + 4X - 21 = (X + 7)(X - 3)$. Dans une base orthonormée de vecteurs propres, $\|Ax\|^2 = 49x_1^2 + 9x_2^2 \leq 49\|x\|^2$, avec égalité pour un vecteur propre associé à $-7$. La norme vaut **7**.`),
    X(4, 2, 'Meilleure approximation affine de la fonction carré', 'Calculer une distance à un sous-espace',
      r`Calculez $\displaystyle \inf_{(a, b) \in \mathbb{R}^2} \int_0^1 (x^2 - ax - b)^2\,\mathrm{d}x$. Donnez la valeur exacte sous forme de fraction.`, '1/180',
      r`Interprétez ce nombre comme le carré d'une distance pour un produit scalaire bien choisi.`,
      r`Le projeté $ax + b$ est caractérisé par $\int_0^1 (x^2 - ax - b)\,\mathrm{d}x = 0$ et $\int_0^1 (x^2 - ax - b)x\,\mathrm{d}x = 0$.`,
      r`Pour $\langle f, g \rangle = \int_0^1 fg$ sur $\mathbb{R}_2[X]$, c'est $d(X^2, \mathbb{R}_1[X])^2$. Les conditions d'orthogonalité s'écrivent $\frac{1}{3} = \frac{a}{2} + b$ et $\frac{1}{4} = \frac{a}{3} + \frac{b}{2}$, d'où $a = 1$ et $b = -\frac{1}{6}$. Le minimum vaut $\langle X^2 - aX - b, X^2 \rangle = \frac{1}{5} - \frac{1}{4} + \frac{1}{18} = \frac{36 - 45 + 10}{180} =$ **1/180**.`),
    X(5, 2, 'Somme des produits deux à deux', 'Déterminer une signature',
      r`Sur $\mathbb{R}^5$, on considère $q(x) = \displaystyle\sum_{1 \leq i < j \leq 5} x_ix_j$, de signature $(p ; s)$. Donnez l'entier $s$.`, '4',
      r`Écrivez la matrice de $q$ à l'aide de la matrice $J$ dont tous les coefficients valent $1$.`,
      r`La matrice de $q$ est $\frac{1}{2}(J - I_5)$, et $J$ est de rang $1$.`,
      r`$J$ est symétrique de rang $1$ et de trace $5$ : ses valeurs propres sont $5$ (simple) et $0$ (multiplicité $4$). Celles de $\frac{1}{2}(J - I_5)$ sont donc $2$ (simple) et $-\frac{1}{2}$ (multiplicité $4$). La signature est $(1 ; 4)$, donc $s =$ **4**.`),
    Q(6, 2, 'Matrice des équations normales', 'Utiliser l\'adjoint',
      r`Soit $A \in \mathcal{M}_{m,k}(\mathbb{R})$. Que peut-on affirmer de la matrice $A^{\mathsf T}A$ ?`,
      [r`Elle est symétrique positive ; elle est définie positive si et seulement si $\operatorname{rg}(A) = k$`, r`Elle est symétrique positive ; elle est définie positive si et seulement si $\operatorname{rg}(A) = m$`, r`Elle est symétrique définie positive dès que $A \neq 0$`, r`Elle est symétrique, mais peut avoir une valeur propre strictement négative`], 0,
      r`Calculez $x^{\mathsf T}A^{\mathsf T}Ax$ pour $x \in \mathbb{R}^k$.`,
      r`$x^{\mathsf T}A^{\mathsf T}Ax = \|Ax\|^2$ : pour quels vecteurs $x$ cette quantité est-elle nulle ?`,
      r`$x^{\mathsf T}A^{\mathsf T}Ax = \|Ax\|^2 \geq 0$, avec égalité si et seulement si $x \in \ker A$. La matrice est donc positive, et définie positive si et seulement si $\ker A = \{0\}$, c'est-à-dire si $\operatorname{rg}(A) = k$, le nombre de colonnes. C'est la condition d'unicité dans un problème de moindres carrés.`),
    X(7, 3, 'Sous-espaces totalement isotropes', 'Utiliser l\'orthogonalité et l\'isotropie',
      r`Une matrice symétrique réelle $A$ de taille $7$ a pour valeurs propres, comptées avec multiplicité, $-3, -1, 0, 0, 2, 2, 4$. Quelle est la dimension maximale d'un sous-espace $F$ de $\mathbb{R}^7$ tel que $x^{\mathsf T}Ax = 0$ pour tout $x \in F$ ?`, '4',
      r`Déterminez la signature et la dimension du noyau, puis comparez $F$ à un sous-espace où la forme est définie.`,
      r`$F$ ne rencontre qu'en $0$ un sous-espace de dimension $3$ sur lequel la forme est définie positive.`,
      r`La signature est $(3 ; 2)$ et le noyau est de dimension $2$. Soit $E_+$ la somme des sous-espaces propres associés aux valeurs propres strictement positives : $\dim E_+ = 3$ et $F \cap E_+ = \{0\}$, donc $\dim F \leq 7 - 3 = 4$. Cette valeur est atteinte. On prend des vecteurs propres orthonormés $e_1, e_2$ (valeurs propres $-3$ et $-1$) et $f_1, f_2$ (valeurs propres $2$ et $2$). Les vecteurs $\sqrt{2}\,e_1 + \sqrt{3}\,f_1$ et $\sqrt{2}\,e_2 + f_2$ sont isotropes et orthogonaux pour la forme. Avec les deux vecteurs d'une base du noyau, ils engendrent un sous-espace totalement isotrope de dimension **4**.`),
    X(8, 3, 'Nombre de racines carrées', 'Appliquer le théorème spectral',
      r`Soit $A$ une matrice symétrique réelle de taille $3$, de valeurs propres $1$, $4$ et $9$. Combien existe-t-il de matrices $S \in \mathcal{M}_3(\mathbb{R})$ telles que $S^2 = A$ ?`, '8',
      r`Une matrice $S$ telle que $S^2 = A$ commute avec $A$.`,
      r`Les sous-espaces propres de $A$ sont trois droites, toutes stables par $S$.`,
      r`$S$ commute avec $S^2 = A$, donc laisse stables les trois droites propres de $A$. Dans une base de vecteurs propres, $S = \operatorname{diag}(s_1, s_2, s_3)$ avec $s_1^2 = 1$, $s_2^2 = 4$ et $s_3^2 = 9$. Il y a $2^3 =$ **8** solutions, toutes symétriques. Une seule est positive.`),
    Q(9, 3, 'Matrices antisymétriques réelles', 'Étudier les endomorphismes remarquables',
      r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ telle que $A^{\mathsf T} = -A$, avec $A \neq 0$. Quelle affirmation est vraie pour toute telle matrice ?`,
      [r`$\exp(A)$ est une matrice orthogonale de déterminant $1$, et $\operatorname{rg}(A)$ est pair`, r`$A$ est diagonalisable sur $\mathbb{R}$`, r`$\det A = 0$`, r`$\exp(A)$ est symétrique définie positive`], 0,
      r`Calculez $\exp(A)^{\mathsf T}\exp(A)$.`,
      r`Pour le rang, étudiez l'endomorphisme induit sur $\operatorname{Im} A = (\ker A)^{\perp}$ et le signe de son déterminant.`,
      r`$\exp(A)^{\mathsf T}\exp(A) = \exp(-A)\exp(A) = I_n$ et $\det \exp(A) = e^{\operatorname{tr} A} = e^0 = 1$. L'endomorphisme induit sur $(\ker A)^{\perp}$ est antisymétrique et inversible ; en dimension $r$, $\det(-B) = (-1)^r\det B$ et $\det B^{\mathsf T} = \det B \neq 0$ imposent $r$ pair. Une matrice antisymétrique non nulle n'est jamais diagonalisable sur $\mathbb{R}$, car ses valeurs propres réelles sont nulles. Pour $n$ pair, son déterminant peut être non nul, comme pour $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`),
    X(10, 4, 'Déterminant maximal à trace fixée', 'Utiliser les matrices symétriques positives',
      r`Quelle est la plus grande valeur de $\det S$ lorsque $S$ décrit l'ensemble des matrices symétriques réelles positives de taille $4$ et de trace $8$ ?`, '16',
      r`Traduisez la trace et le déterminant à l'aide des valeurs propres de $S$.`,
      r`Appliquez l'inégalité entre moyenne arithmétique et moyenne géométrique.`,
      r`Les valeurs propres $\lambda_1, \dots, \lambda_4$ de $S$ sont positives, de somme $8$, et $\det S = \lambda_1\lambda_2\lambda_3\lambda_4 \leq \left(\frac{8}{4}\right)^4 = 16$. Il y a égalité pour $S = 2I_4$ (et seulement dans ce cas). Le maximum est **16**.`),
    X(11, 4, 'Signature d\'une forme intégrale', 'Déterminer une signature',
      r`Sur $\mathbb{R}_6[X]$, on considère $q(P) = \displaystyle\int_{-1}^{1} P(t)P(-t)\,\mathrm{d}t$, de signature $(p ; s)$. Donnez l'entier $p$.`, '4',
      r`Décomposez $P$ en somme d'un polynôme pair et d'un polynôme impair.`,
      r`Si $P = P_0 + P_1$ avec $P_0$ pair et $P_1$ impair, alors $P(-t) = P_0(t) - P_1(t)$.`,
      r`$P(t)P(-t) = P_0(t)^2 - P_1(t)^2$, donc $q(P) = \int_{-1}^1 P_0^2 - \int_{-1}^1 P_1^2$. La forme est définie positive sur le sous-espace des polynômes pairs (base $1, X^2, X^4, X^6$), définie négative sur celui des polynômes impairs (base $X, X^3, X^5$), et ces deux sous-espaces sont supplémentaires. La signature est $(4 ; 3)$, donc $p =$ **4**.`),
    X(12, 4, 'Maximum d\'une trace sur le groupe orthogonal (externe)', 'Utiliser une décomposition polaire',
      r`Soit $A = \begin{pmatrix} 1 & 2 \\ -1 & 3 \end{pmatrix}$. Calculez le maximum de $\operatorname{tr}(OA)$ lorsque $O$ décrit $O_2(\mathbb{R})$.`, '5',
      r`Écrivez $A = US$ avec $U$ orthogonale et $S$ symétrique définie positive : que devient $OA$ quand $O$ décrit le groupe ?`,
      r`Montrez que le maximum est $\operatorname{tr} S$, puis calculez $(\operatorname{tr} S)^2 = \operatorname{tr}(S^2) + 2\det S$.`,
      r`Avec $A = US$, $OA = (OU)S$ et $OU$ décrit $O_2(\mathbb{R})$. Dans une base orthonormée de vecteurs propres de $S$, $\operatorname{tr}(VS) = \sum_i v_{ii}\sigma_i \leq \sigma_1 + \sigma_2$, car $|v_{ii}| \leq 1$, avec égalité pour $V = I_2$. Le maximum est donc $\operatorname{tr} S$. Or $(\operatorname{tr} S)^2 = \operatorname{tr}(A^{\mathsf T}A) + 2|\det A| = (1 + 4 + 1 + 9) + 2 \times 5 = 25$. Le maximum vaut **5**. On peut aussi paramétrer directement les rotations et les réflexions du plan.`),
    X(13, 2, 'Part de variance d\'un axe principal', 'Interpréter le théorème spectral sur des données',
      r`Des données centrées de $\mathbb{R}^2$ ont pour matrice de covariance $V = \begin{pmatrix} 6 & 2 \\ 2 & 9 \end{pmatrix}$. Quelle part de la variance totale le premier axe principal conserve-t-il ? Donnez une fraction irréductible.`, '2/3',
      r`Le premier axe est dirigé par un vecteur propre associé à la plus grande valeur propre de $V$.`,
      r`Les valeurs propres ont pour somme $15$ et pour produit $50$.`,
      r`Les valeurs propres de $V$ sont les racines de $\lambda^2 - 15\lambda + 50 = (\lambda - 5)(\lambda - 10)$. La variance des projections sur un axe dirigé par $u$ unitaire est $u^{\mathsf T}Vu$, de maximum $10$. La variance totale est $\operatorname{tr} V = 15$. La part conservée est $\frac{10}{15}$, soit **2/3**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-08-ds-01', title: 'Vrai ou faux justifié : matrices symétriques et formes quadratiques', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $A, B \in \mathcal{S}_n(\mathbb{R})$ ont le même polynôme caractéristique, alors il existe $O \in O_n(\mathbb{R})$ telle que $B = O^{\mathsf T}AO$.
2. Si une forme quadratique $q$ sur $\mathbb{R}^n$ est strictement positive sur chaque vecteur de la base canonique, alors elle est définie positive.
3. Si $A = (a_{ij}) \in \mathcal{S}_n^{++}(\mathbb{R})$, alors le plus grand des nombres $|a_{ij}|$ est un coefficient diagonal.
4. Si $A \in \mathcal{M}_n(\mathbb{R})$ est nilpotente et commute avec $A^{\mathsf T}$, alors $A = 0$.
5. Si $A, B \in \mathcal{S}_n^{+}(\mathbb{R})$, alors $AB \in \mathcal{S}_n^{+}(\mathbb{R})$.
6. Si $A, B \in \mathcal{S}_n^{+}(\mathbb{R})$, alors $\operatorname{tr}(AB) \geq 0$.`,
      solution: r`**1. Vrai.** Par le théorème spectral, $A = O_1DO_1^{\mathsf T}$ et $B = O_2D'O_2^{\mathsf T}$, avec $O_1, O_2$ orthogonales et $D, D'$ diagonales. Les coefficients diagonaux de $D$ et de $D'$ sont les racines, avec multiplicité, du même polynôme : quitte à permuter les colonnes de $O_2$ (ce qui la laisse orthogonale), $D' = D$. Alors $B = O_2O_1^{\mathsf T}AO_1O_2^{\mathsf T} = O^{\mathsf T}AO$ avec $O = O_1O_2^{\mathsf T}$.

**2. Faux.** Pour $q(x, y) = x^2 + y^2 - 4xy$, on a $q(1, 0) = q(0, 1) = 1$, mais $q(1, 1) = -2$.

**3. Vrai.** Pour $i \neq j$, la restriction de la forme au plan engendré par $e_i$ et $e_j$ est définie positive, donc $a_{ii}a_{jj} - a_{ij}^2 > 0$. Ainsi $|a_{ij}| < \sqrt{a_{ii}a_{jj}} \leq \max(a_{ii}, a_{jj})$. Le maximum des $|a_{ij}|$ ne peut donc être atteint que sur la diagonale, où les coefficients sont strictement positifs.

**4. Vrai.** Soit $S = A^{\mathsf T}A$, symétrique. Comme $A$ et $A^{\mathsf T}$ commutent, $S^k = (A^{\mathsf T})^kA^k = 0$ pour $k$ assez grand. La matrice $S$ est symétrique réelle, donc diagonalisable, et nilpotente : $S = 0$. Pour tout $x$, $\|Ax\|^2 = x^{\mathsf T}Sx = 0$, donc $A = 0$.

**5. Faux.** Le produit n'est pas symétrique en général : $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ sont positives, mais $AB = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$. (Si $AB = BA$, le produit est symétrique, et positif par diagonalisation simultanée en base orthonormée.)

**6. Vrai.** Soit $R$ la racine carrée positive de $A$. Alors $\operatorname{tr}(AB) = \operatorname{tr}(R^2B) = \operatorname{tr}(RBR)$. La matrice $RBR$ est symétrique et $x^{\mathsf T}RBRx = (Rx)^{\mathsf T}B(Rx) \geq 0$ : elle est positive, donc sa trace, somme de ses valeurs propres, est positive ou nulle.`
    },
    {
      id: 'agreg-08-ds-02', title: 'Principe du min-max et entrelacement des valeurs propres', difficulty: 3, points: 9,
      statement: r`On munit $\mathbb{R}^n$ du produit scalaire usuel. Pour $A \in \mathcal{S}_n(\mathbb{R})$, on note $\lambda_1(A) \leq \lambda_2(A) \leq \dots \leq \lambda_n(A)$ les valeurs propres de $A$, comptées avec multiplicité. On note $\|\cdot\|$ la norme subordonnée à la norme euclidienne, et $\mathcal{F}_k$ l'ensemble des sous-espaces de $\mathbb{R}^n$ de dimension $k$.

1. Montrer que, pour tout $k \in \{1, \dots, n\}$,
$$\lambda_k(A) = \min_{F \in \mathcal{F}_k}\ \max_{x \in F,\ \|x\| = 1} \langle Ax, x \rangle.$$
2. Soit $A, B \in \mathcal{S}_n(\mathbb{R})$ telles que $B - A$ soit positive. Montrer que $\lambda_k(A) \leq \lambda_k(B)$ pour tout $k$.
3. Montrer que, pour $A, H \in \mathcal{S}_n(\mathbb{R})$ et pour tout $k$, $|\lambda_k(A + H) - \lambda_k(A)| \leq \|H\|$. Que peut-on en déduire pour l'application $\lambda_k$ ?
4. On suppose $n \geq 2$. Soit $A' \in \mathcal{S}_{n-1}(\mathbb{R})$ la matrice obtenue en supprimant la dernière ligne et la dernière colonne de $A$. Montrer que, pour $1 \leq k \leq n - 1$,
$$\lambda_k(A) \leq \lambda_k(A') \leq \lambda_{k+1}(A).$$
5. En déduire que, si tous les mineurs principaux dominants de $A$ sont strictement positifs, alors $A$ est définie positive.
6. Le résultat subsiste-t-il si l'on suppose seulement ces mineurs positifs ou nuls, avec la conclusion « $A$ est positive » ?`,
      solution: r`**1.** Soit $(e_1, \dots, e_n)$ une base orthonormée de vecteurs propres, avec $Ae_i = \lambda_i(A)e_i$. Pour $x = \sum x_ie_i$, $\langle Ax, x \rangle = \sum \lambda_i(A)x_i^2$. Les maxima considérés existent, car la sphère unité de $F$ est compacte.

*Le minimum est au plus $\lambda_k(A)$, et cette valeur est atteinte.* Pour $F_0 = \operatorname{Vect}(e_1, \dots, e_k)$ et $x \in F_0$ unitaire, $\langle Ax, x \rangle = \sum_{i \leq k}\lambda_i(A)x_i^2 \leq \lambda_k(A)$, avec égalité pour $x = e_k$. Le maximum sur $F_0$ vaut donc $\lambda_k(A)$.

*Minoration.* Soit $F \in \mathcal{F}_k$ et $G = \operatorname{Vect}(e_k, \dots, e_n)$, de dimension $n - k + 1$. Comme $\dim F + \dim G = n + 1 > n$, il existe $x \in F \cap G$ unitaire. Alors $\langle Ax, x \rangle = \sum_{i \geq k}\lambda_i(A)x_i^2 \geq \lambda_k(A)$, donc le maximum sur $F$ est au moins $\lambda_k(A)$.

**2.** Pour tout $x$, $\langle Ax, x \rangle \leq \langle Bx, x \rangle$. Les maxima sur chaque $F \in \mathcal{F}_k$ vérifient la même inégalité, puis les minima sur $\mathcal{F}_k$. La question 1 conclut.

**3.** Pour $x$ unitaire, $|\langle Hx, x \rangle| \leq \|H\|$. Les matrices $A + H - (A - \|H\|I_n)$ et $(A + \|H\|I_n) - (A + H)$ sont donc positives. Comme $\lambda_k(A \pm \|H\|I_n) = \lambda_k(A) \pm \|H\|$, la question 2 donne $\lambda_k(A) - \|H\| \leq \lambda_k(A + H) \leq \lambda_k(A) + \|H\|$. L'application $\lambda_k : \mathcal{S}_n(\mathbb{R}) \to \mathbb{R}$ est $1$-lipschitzienne, donc continue.

**4.** On identifie $\mathbb{R}^{n-1}$ à l'hyperplan $H_0 = \{x_n = 0\}$ de $\mathbb{R}^n$. Pour $x \in H_0$, $\langle A'x, x \rangle = \langle Ax, x \rangle$. D'après la question 1, $\lambda_k(A')$ est le minimum de $\max_{x \in F, \|x\| = 1}\langle Ax, x \rangle$ pour $F \in \mathcal{F}_k$ **contenu dans $H_0$**. Minimiser sur une famille plus petite donne un résultat plus grand : $\lambda_k(A) \leq \lambda_k(A')$.
Pour l'autre inégalité, soit $F \in \mathcal{F}_{k+1}$. Alors $\dim(F \cap H_0) \geq k$ : il existe un sous-espace $F' \subset F \cap H_0$ de dimension $k$. Donc
$$\max_{x \in F, \|x\| = 1}\langle Ax, x \rangle \geq \max_{x \in F', \|x\| = 1}\langle Ax, x \rangle \geq \lambda_k(A').$$
En prenant le minimum sur $F \in \mathcal{F}_{k+1}$, on obtient $\lambda_{k+1}(A) \geq \lambda_k(A')$.

**5.** Par récurrence sur $n$. Pour $n = 1$, c'est clair. Si $n \geq 2$, les mineurs dominants de $A'$ sont ceux de $A$, sauf le dernier : $A'$ est définie positive par hypothèse de récurrence, donc $\lambda_1(A') > 0$. D'après la question 4, $\lambda_2(A) \geq \lambda_1(A') > 0$, donc $\lambda_2(A), \dots, \lambda_n(A)$ sont strictement positives. Enfin $\lambda_1(A)\lambda_2(A)\cdots\lambda_n(A) = \det A > 0$, d'où $\lambda_1(A) > 0$.

**6.** Non : $\begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$ a tous ses mineurs dominants nuls et n'est pas positive. Il faut examiner tous les mineurs principaux.`
    },
    {
      id: 'agreg-08-ds-03', title: 'Sous-groupes compacts du groupe linéaire réel', difficulty: 4, points: 10,
      statement: r`Soit $n \geq 1$ et $G$ un sous-groupe **compact** de $GL_n(\mathbb{R})$. On veut montrer qu'il existe $P \in GL_n(\mathbb{R})$ telle que $PGP^{-1} \subset O_n(\mathbb{R})$. On admet que l'enveloppe convexe d'une partie compacte d'un espace vectoriel réel de dimension finie est compacte.

**Partie A : préliminaires**
1. Montrer que $|\det g| = 1$ pour tout $g \in G$.
2. Soit $A, B \in \mathcal{S}_n^{++}(\mathbb{R})$. (Restitution du cours.) À l'aide d'une réduction simultanée, montrer que $\det\left(\frac{A + B}{2}\right) \geq \sqrt{\det A\det B}$, avec égalité si et seulement si $A = B$.

**Partie B : un produit scalaire invariant**
On note $K = \{g^{\mathsf T}g : g \in G\}$ et $C$ l'enveloppe convexe de $K$.
3. Montrer que $C$ est une partie compacte de $\mathcal{S}_n^{++}(\mathbb{R})$.
4. (Restitution du cours.) Montrer que la fonction $\det$ atteint son maximum sur $C$ en un unique point $M_0$.
5. Soit $g \in G$. Montrer que l'application $M \mapsto g^{\mathsf T}Mg$ laisse $C$ stable. En déduire que $g^{\mathsf T}M_0g = M_0$.
6. Conclure.

**Partie C : applications**
7. On suppose que $G$ contient $O_n(\mathbb{R})$. Montrer que $M_0$ est une matrice scalaire et en déduire que $G = O_n(\mathbb{R})$.
8. Montrer que tout sous-groupe fini de $SL_2(\mathbb{R})$ est cyclique.`,
      solution: r`**1.** L'image de $G$ par $\det$ est un sous-groupe compact de $\mathbb{R}^*$. Soit $g \in G$ : la suite $(|\det g|^k)_{k \in \mathbb{Z}}$ est bornée, ce qui impose $|\det g| = 1$.

**2.** Par réduction simultanée, il existe $R \in GL_n(\mathbb{R})$ et $D = \operatorname{diag}(d_1, \dots, d_n)$ telles que $A = R^{\mathsf T}R$ et $B = R^{\mathsf T}DR$, avec $d_i > 0$ car $B$ est définie positive. Alors $\det\left(\frac{A + B}{2}\right) = (\det R)^2\prod_i\frac{1 + d_i}{2}$ et $\sqrt{\det A\det B} = (\det R)^2\prod_i\sqrt{d_i}$. Or $\frac{1 + d_i}{2} - \sqrt{d_i} = \frac{(1 - \sqrt{d_i})^2}{2} \geq 0$, d'où l'inégalité. Tous les facteurs étant strictement positifs, il y a égalité si et seulement si $d_i = 1$ pour tout $i$, c'est-à-dire $A = B$.

**3.** $K$ est l'image du compact $G$ par l'application continue $g \mapsto g^{\mathsf T}g$ : c'est un compact, et $K \subset \mathcal{S}_n^{++}(\mathbb{R})$, car $x^{\mathsf T}g^{\mathsf T}gx = \|gx\|^2 > 0$ pour $x \neq 0$. D'après le résultat admis, $C$ est compacte. Enfin $\mathcal{S}_n^{++}(\mathbb{R})$ est convexe : si $M = \sum t_iM_i$ avec $t_i \geq 0$, $\sum t_i = 1$ et $M_i \in \mathcal{S}_n^{++}(\mathbb{R})$, alors $x^{\mathsf T}Mx = \sum t_ix^{\mathsf T}M_ix > 0$ pour $x \neq 0$, car l'un au moins des $t_i$ est non nul. Il contient donc l'enveloppe convexe de $K$.

**4.** $C$ est non vide (elle contient $I_n$) et compacte, et $\det$ est continue : le maximum $m$ est atteint. S'il l'était en $A \neq B$, la question 2 donnerait $\det\left(\frac{A + B}{2}\right) > \sqrt{m \times m} = m$ avec $\frac{A + B}{2} \in C$ : contradiction.

**5.** L'application $\theta_g : M \mapsto g^{\mathsf T}Mg$ est linéaire. Elle envoie $h^{\mathsf T}h \in K$ sur $(hg)^{\mathsf T}(hg) \in K$, car $G$ est un groupe. Par linéarité, elle envoie $C$ dans $C$. De plus $\det(\theta_g(M_0)) = (\det g)^2\det M_0 = \det M_0$ d'après la question 1. Donc $\theta_g(M_0)$ est un point de $C$ où $\det$ atteint son maximum : par unicité, $g^{\mathsf T}M_0g = M_0$.

**6.** Soit $P$ la racine carrée positive de $M_0$ : $P$ est symétrique, inversible et $P^{\mathsf T}P = M_0$. Pour $g \in G$, posons $h = PgP^{-1}$. Alors
$$h^{\mathsf T}h = (P^{-1})^{\mathsf T}g^{\mathsf T}P^{\mathsf T}PgP^{-1} = (P^{-1})^{\mathsf T}g^{\mathsf T}M_0gP^{-1} = (P^{-1})^{\mathsf T}P^{\mathsf T}PP^{-1} = I_n.$$
Donc $PGP^{-1} \subset O_n(\mathbb{R})$. Autrement dit, $G$ conserve le produit scalaire $(x, y) \mapsto x^{\mathsf T}M_0y$.

**7.** Pour tout $O \in O_n(\mathbb{R})$, $O^{\mathsf T}M_0O = M_0$, c'est-à-dire $M_0O = OM_0$. Soit $a \neq 0$ et $s_a$ la réflexion d'hyperplan $a^{\perp}$ : la droite $\ker(s_a + \mathrm{id}) = \mathbb{R}a$ est stable par $M_0$, qui commute avec $s_a$. Tout vecteur non nul est donc vecteur propre de $M_0$ : $M_0$ est une matrice scalaire $\mu I_n$, avec $\mu > 0$. L'égalité $g^{\mathsf T}M_0g = M_0$ devient $g^{\mathsf T}g = I_n$ pour tout $g \in G$ : $G \subset O_n(\mathbb{R})$, d'où l'égalité.

**8.** Un sous-groupe fini $G$ de $SL_2(\mathbb{R})$ est compact : il est conjugué à un sous-groupe fini de $O_2(\mathbb{R})$, contenu dans $SO_2(\mathbb{R})$ car le déterminant est invariant par conjugaison. Or $SO_2(\mathbb{R})$ est isomorphe au groupe $\mathbb{U}$ des nombres complexes de module $1$. Un sous-groupe fini de $\mathbb{U}$, de cardinal $N$, est contenu dans le groupe des racines $N$-ièmes de l'unité (théorème de Lagrange), qui a aussi $N$ éléments : il lui est égal, donc cyclique. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Avec trois valeurs propres strictement positives, quel serait le signe de la trace ?`,
      r`Avec une seule valeur propre strictement négative, quel serait le signe du déterminant ?`,
      r`Trois valeurs propres strictement négatives donnent bien une trace négative, mais quel serait le signe du déterminant ?`
    ],
    6: [
      r`$A^{\mathsf T}A$ est une matrice de taille $k$ et $x^{\mathsf T}A^{\mathsf T}Ax = \|Ax\|^2$ : à quelle condition sur $\ker A$ est-elle définie positive ?`,
      r`Avec $A = \begin{pmatrix} 1 & 0 \end{pmatrix}$, on trouve $A^{\mathsf T}A = \operatorname{diag}(1, 0)$ : est-elle définie positive ?`,
      r`Pour toute colonne $x$, $x^{\mathsf T}A^{\mathsf T}Ax = \|Ax\|^2$ : de quel signe est ce nombre ?`
    ],
    9: [
      r`Les valeurs propres réelles d'une matrice antisymétrique réelle sont nulles : si $A$ était diagonalisable sur $\mathbb{R}$, que vaudrait-elle ?`,
      r`C'est vrai quand $n$ est impair. Essayez avec $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`,
      r`On a $\exp(A)^{\mathsf T} = \exp(-A)$ : est-ce toujours égal à $\exp(A)$ ? Essayez avec $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
