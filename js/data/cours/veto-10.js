/**
 * Cours veto-10 : géométrie et produit scalaire. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-10'] = {
    title: 'VB-10 : Géométrie et produit scalaire',
    domain: 'Algèbre linéaire et géométrie',
    intro: r`On a mesuré la masse et la taille de cent chiots. Chaque série de cent mesures est un vecteur de $\mathbb{R}^{100}$. Dire qu'une droite « colle bien » aux données, c'est dire qu'un certain vecteur est proche d'un certain plan.

**La question du chapitre :** comment parler de distance et d'angle droit dans un espace qu'on ne peut pas dessiner ?

Les trois premières parties rappellent la géométrie du plan et de l'espace : elles servent de support, et une épreuve de mathématiques ne repose pas sur elles. Les suivantes sont au cœur du programme de seconde année.`,
    prerequis: [{ id: 'veto-09', pour: 'les bases, la dimension et la diagonalisation' }, { id: 'veto-07', pour: 'la première rencontre avec les moindres carrés' }],
    objectives: [
      'Tester la colinéarité dans le plan et la coplanarité dans l\'espace.',
      'Trouver une équation de droite, de cercle ou de plan.',
      r`Calculer un produit scalaire et une norme dans $\mathbb{R}^n$, et utiliser l'inégalité de Cauchy-Schwarz.`,
      'Calculer une projection orthogonale et une distance à un sous-espace.',
      'Interpréter la droite des moindres carrés comme une projection.',
      'Diagonaliser une matrice symétrique réelle dans une base orthonormée.'
    ],
    keyPoints: [
      {
        title: '1. Vecteurs alignés, vecteurs dans un même plan',
        content: r`:::definition Déterminant de deux vecteurs du plan
Pour $\vec u(x, y)$ et $\vec v(x', y')$ : $\det(\vec u, \vec v) = xy' - x'y$.
:::

:::propriete
$\vec u$ et $\vec v$ sont colinéaires si et seulement si $\det(\vec u, \vec v) = 0$. De plus, $|\det(\vec u, \vec v)|$ est l'aire du parallélogramme qu'ils construisent.
:::

:::exemple
$\vec u(2, 3)$ et $\vec v(4, 6)$ : $2 \times 6 - 4 \times 3 = 0$, ils sont colinéaires. $\vec u(2, 3)$ et $\vec w(1, 5)$ : $10 - 3 = 7$, ils ne le sont pas et forment une base du plan.
:::

Dans l'espace, trois vecteurs sont **coplanaires** si et seulement si leur famille est liée, c'est-à-dire de rang au plus $2$. On échelonne la matrice de leurs coordonnées et on compte les pivots.

:::exemple Tester trois vecteurs de l'espace
Pour $(1, 0, 1)$, $(0, 1, 1)$ et $(1, 1, 2)$, on voit que le troisième est la somme des deux premiers : ils sont coplanaires.
:::

:::attention
Le déterminant de taille $3$ n'est pas au programme. Utilise le pivot de Gauss, ou une relation que tu vois entre les vecteurs.
:::`
      },
      {
        title: '2. Droites et cercles du plan',
        content: r`On se place dans un repère orthonormé.

:::propriete Droite du plan
Une droite a une équation $ax + by + c = 0$ avec $(a, b) \neq (0, 0)$.
• $\vec n(a, b)$ est un vecteur **normal** (perpendiculaire) à la droite.
• $\vec u(-b, a)$ est un vecteur **directeur**.

La droite passant par $A(x_A, y_A)$ et dirigée par $\vec u(\alpha, \beta)$ a pour représentation paramétrique $x = x_A + t\alpha$, $y = y_A + t\beta$, avec $t$ réel.
:::

:::exemple
Droite passant par $A(1, 2)$, de vecteur normal $\vec n(3, -1)$ : $3x - y + c = 0$, et $3 - 2 + c = 0$ donne $c = -1$. L'équation est $3x - y - 1 = 0$, un vecteur directeur est $(1, 3)$.
:::

:::propriete Cercle
Le cercle de centre $\Omega(a, b)$ et de rayon $R$ a pour équation $(x - a)^2 + (y - b)^2 = R^2$.
:::

:::contre-exemple Une équation qui ne donne pas un cercle
$x^2 + y^2 + 1 = 0$ n'a aucune solution. Une équation de la forme $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ peut décrire un cercle, un point ou l'ensemble vide : il faut passer par la forme canonique pour le savoir.
:::

:::question Comment vérifier d'un coup d'œil un vecteur directeur ?
Son produit scalaire avec le vecteur normal doit être nul. Dans l'exemple : $3 \times 1 + (-1) \times 3 = 0$.
:::`
      },
      {
        title: '3. Droites et plans de l\'espace',
        content: r`:::propriete Plan de l'espace
Un plan a une équation $ax + by + cz + d = 0$ avec $(a, b, c) \neq (0, 0, 0)$. Le vecteur $\vec n(a, b, c)$ est normal au plan.
:::

Une droite de l'espace se décrit par un point et un vecteur directeur, ou comme l'intersection de deux plans non parallèles.

:::attention
Dans l'espace, **une seule** équation $ax + by + cz + d = 0$ décrit un plan, jamais une droite.
:::

:::propriete Deux plans
Deux plans sont parallèles si et seulement si leurs vecteurs normaux sont colinéaires. Ils sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux.
:::

:::exemple
Les plans $x + 2y - z = 1$ et $3x - y + z = 0$ ont pour vecteurs normaux $(1, 2, -1)$ et $(3, -1, 1)$. Le produit scalaire vaut $3 - 2 - 1 = 0$ : ils sont perpendiculaires.
:::

**Distance d'un point à une droite du plan ou à un plan.** On prend un point $A$ de la droite ou du plan, et on projette $\overrightarrow{AM_0}$ sur la direction normale $\vec n$ :
$$d = \frac{|\langle\overrightarrow{AM_0}, \vec n\rangle|}{\|\vec n\|}$$

:::remarque
La formule développée avec $|ax_0 + by_0 + cz_0 + d|$ n'est pas exigible : si elle sert, l'énoncé la rappelle. Le calcul par projection, lui, se refait en deux lignes.
:::`
      },
      {
        title: r`4. Le produit scalaire dans $\mathbb{R}^n$`,
        content: r`:::definition
Pour $x = (x_1, \dots, x_n)$ et $y = (y_1, \dots, y_n)$ :
$$\langle x, y\rangle = \sum_{i=1}^{n} x_iy_i = X^{T}Y \qquad \|x\| = \sqrt{\langle x, x\rangle}$$
où $X$ et $Y$ sont les colonnes des coordonnées. On dit que $x$ et $y$ sont **orthogonaux** si $\langle x, y\rangle = 0$.
:::

Il est symétrique, linéaire par rapport à chaque variable, et $\langle x, x\rangle > 0$ si $x \neq 0$. On développe donc comme d'habitude :
$$\|x + y\|^2 = \|x\|^2 + 2\langle x, y\rangle + \|y\|^2$$

:::theoreme de Pythagore
$\|x + y\|^2 = \|x\|^2 + \|y\|^2$ si et seulement si $x$ et $y$ sont orthogonaux.
:::

:::theoreme Inégalité de Cauchy-Schwarz
$$|\langle x, y\rangle| \le \|x\|\,\|y\|$$
Il y a égalité si et seulement si $x$ et $y$ sont colinéaires.
:::

:::demonstration
1. Si $y = 0$, les deux membres sont nuls. Sinon, on pose $P(t) = \|x + ty\|^2 = \|y\|^2t^2 + 2\langle x, y\rangle t + \|x\|^2$.
2. $P$ est un polynôme de degré $2$ qui ne prend jamais de valeur négative : son discriminant est négatif ou nul.
3. Donc $4\langle x, y\rangle^2 - 4\|x\|^2\|y\|^2 \le 0$ : c'est l'inégalité.
4. Il y a égalité si et seulement si $P$ s'annule, c'est-à-dire s'il existe $t$ tel que $x + ty = 0$.
:::

:::corollaire Inégalité triangulaire
$\|x + y\| \le \|x\| + \|y\|$, avec égalité si et seulement si les vecteurs sont colinéaires **de même sens** : $x = 0$ ou $y = \lambda x$ avec $\lambda \ge 0$.
:::

:::exemple Une inégalité sur les moyennes
On applique Cauchy-Schwarz à $x = (x_1, \dots, x_n)$ et $(1, \dots, 1)$ :
$$(x_1 + \dots + x_n)^2 \le n(x_1^2 + \dots + x_n^2)$$
Le carré de la moyenne ne dépasse donc jamais la moyenne des carrés.
:::

:::question Pourquoi l'égalité triangulaire échoue-t-elle pour x et −x non nuls ?
Ils sont colinéaires, mais de sens **opposés** : $\|x + (-x)\| = 0$, alors que $\|x\| + \|-x\| = 2\|x\| > 0$.
:::`
      },
      {
        title: '5. Familles orthogonales et orthogonal d\'un sous-espace',
        content: r`:::theoreme
Une famille de vecteurs **non nuls** deux à deux orthogonaux est libre.
:::

:::demonstration
On suppose $\lambda_1u_1 + \dots + \lambda_pu_p = 0$. On fait le produit scalaire avec $u_k$ : tous les termes disparaissent sauf $\lambda_k\|u_k\|^2 = 0$. Comme $u_k \neq 0$, $\lambda_k = 0$.
:::

:::definition Base orthonormée
Une base est **orthonormée** si ses vecteurs sont deux à deux orthogonaux et de norme $1$. Dans une telle base, la coordonnée de $x$ sur $e_i$ est simplement $\langle x, e_i\rangle$.
:::

Pour obtenir un vecteur de norme $1$, on divise un vecteur non nul par sa norme.

:::exemple
$(1, 1)$ et $(1, -1)$ sont orthogonaux, de norme $\sqrt 2$. Donc $\dfrac{1}{\sqrt 2}(1, 1)$ et $\dfrac{1}{\sqrt 2}(1, -1)$ forment une base orthonormée de $\mathbb{R}^2$.
:::

:::definition Orthogonal d'un sous-espace
$F^\perp$ est l'ensemble des vecteurs orthogonaux à **tous** les vecteurs de $F$. C'est un sous-espace vectoriel, et
$$\dim F + \dim F^\perp = n$$
:::

En pratique, il suffit de tester les vecteurs d'une famille génératrice de $F$.

:::exemple Trouver un orthogonal
Dans $\mathbb{R}^3$, soit $F = \text{Vect}((1, 0, 1), (0, 1, 1))$. Un vecteur $(x, y, z)$ est dans $F^\perp$ si $x + z = 0$ et $y + z = 0$. Donc $F^\perp = \text{Vect}((1, 1, -1))$, de dimension $3 - 2 = 1$.
:::

:::question Que vaut F⊥ quand F est la droite engendrée par (1, 1, 1) ?
Le plan d'équation $x + y + z = 0$, de dimension $2$ : c'est le plan dont $(1, 1, 1)$ est un vecteur normal.
:::`
      },
      {
        title: '6. Projeter : trouver le point le plus proche',
        content: r`:::theoreme Projection orthogonale
Soit $F$ un sous-espace de $\mathbb{R}^n$. Tout vecteur $x$ s'écrit de façon unique $x = p(x) + z$, avec $p(x) \in F$ et $z \in F^\perp$. Le vecteur $p(x)$ est le **projeté orthogonal** de $x$ sur $F$.

L'application $p$ est un endomorphisme de $\mathbb{R}^n$, avec $p \circ p = p$, $\text{Im}\,p = F$ et $\text{Ker}\,p = F^\perp$.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 220" width="400" height="220" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un plan F et un vecteur x qui sort de ce plan. Son projeté orthogonal p(x) est dans F ; la différence x moins p(x) est perpendiculaire à F. Tout autre point y de F est plus loin de x que p(x)." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v10-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="v10-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker><marker id="v10-v" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-vert, #047857)"/></marker></defs><polygon points="20,200 120,128 385,128 285,200" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--text-muted, #64748b)"/><line x1="110" y1="178" x2="235" y2="38" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" marker-end="url(#v10-b)"/><line x1="110" y1="178" x2="235" y2="158" stroke="var(--fig-vert, #047857)" stroke-width="2.4" marker-end="url(#v10-v)"/><line x1="235" y1="156" x2="235" y2="40" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-dasharray="5 4"/><path d="M222,160 L222,148 L235,146" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><line x1="320" y1="142" x2="237" y2="40" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="320" cy="142" r="4" fill="var(--text-muted, #64748b)"/><text x="160" y="92" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">x</text><text x="176" y="190" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">p(x)</text><text x="242" y="128" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="start">x - p(x)</text><text x="332" y="146" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="middle">y</text><text x="268" y="194" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">F</text><text x="104" y="192" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text></svg>

:::theoreme Plus courte distance
Pour tout $y \in F$, $\|x - y\| \ge \|x - p(x)\|$, avec égalité seulement si $y = p(x)$. La distance de $x$ à $F$ est donc $\|x - p(x)\|$.
:::

:::demonstration
1. Pour $y \in F$, $x - y = (x - p(x)) + (p(x) - y)$.
2. Le premier vecteur est dans $F^\perp$, le second dans $F$ : ils sont orthogonaux.
3. D'après Pythagore, $\|x - y\|^2 = \|x - p(x)\|^2 + \|p(x) - y\|^2 \ge \|x - p(x)\|^2$.
:::

**Comment calculer $p(x)$ ?**

| Ce que tu connais de $F$ | Calcul |
| --- | --- |
| $F = \text{Vect}(u)$ | $p(x) = \dfrac{\langle x, u\rangle}{\lVert u\rVert^2}u$ |
| base orthonormée $(e_1, \dots, e_p)$ | $p(x) = \sum_{i=1}^{p}\langle x, e_i\rangle e_i$ |
| base quelconque $(a, b)$ | $p(x) = \alpha a + \beta b$, puis $x - p(x)$ orthogonal à $a$ et à $b$ |
| $F^\perp$ plus simple que $F$ | $x$ moins son projeté sur $F^\perp$ |

:::exemple Avec une base qui n'est pas orthogonale
$F = \text{Vect}(a, b)$, $a = (1, 0, 1)$, $b = (0, 1, 1)$ et $x = (1, 2, 0)$. On cherche $p(x) = \alpha a + \beta b$.

Les conditions $\langle x - p(x), a\rangle = 0$ et $\langle x - p(x), b\rangle = 0$ donnent $2\alpha + \beta = 1$ et $\alpha + 2\beta = 2$. Donc $\alpha = 0$ et $\beta = 1$ : $p(x) = (0, 1, 1)$.

Contrôle : $x - p(x) = (1, 1, -1)$ est bien dans $F^\perp$.
:::

:::contre-exemple La formule de la somme exige une base orthonormée
Avec les mêmes $a$, $b$ et $x$, $\langle x, a\rangle a + \langle x, b\rangle b = a + 2b = (1, 2, 3)$. Ce n'est pas le projeté.
:::`
      },
      {
        title: '7. Les moindres carrés sont une projection',
        content: r`On a $n$ mesures $(x_i, y_i)$. On cherche $a$ et $b$ pour que $\sum_{i=1}^{n}(y_i - ax_i - b)^2$ soit le plus petit possible.

:::idee
On pose $x = (x_1, \dots, x_n)$, $y = (y_1, \dots, y_n)$ et $u = (1, \dots, 1)$. La somme à minimiser est $\|y - (ax + bu)\|^2$. C'est le carré de la distance entre $y$ et un vecteur du sous-espace $F = \text{Vect}(x, u)$.
:::

:::theoreme
Si les $x_i$ ne sont pas tous égaux, $F$ est de dimension $2$. Le minimum est atteint pour un seul couple $(a, b)$ : celui pour lequel $ax + bu$ est le projeté orthogonal de $y$ sur $F$.
:::

Les deux conditions d'orthogonalité, avec $u$ et avec $x$, redonnent les formules du chapitre VB-07 :
$$a = \frac{\text{covariance de } x \text{ et } y}{\text{variance de } x} \qquad b = \overline y - a\overline x$$

:::exemple Trois points
Pour $(0, 1)$, $(1, 2)$, $(2, 6)$ : $x = (0, 1, 2)$, $y = (1, 2, 6)$, $a = 2{,}5$ et $b = 0{,}5$. Le projeté de $y$ est $(0{,}5 ; 3 ; 5{,}5)$.

L'écart est $(0{,}5 ; -1 ; 0{,}5)$. Il est orthogonal à $(1, 1, 1)$ et à $(0, 1, 2)$, car $0{,}5 - 1 + 0{,}5 = 0$ et $-1 + 1 = 0$.
:::

:::question Que veut dire « l'écart est orthogonal à (1, …, 1) » pour les données ?
Que la somme des écarts entre les points et la droite est nulle : les écarts positifs et négatifs se compensent.
:::`
      },
      {
        title: '8. Le théorème spectral : les matrices symétriques',
        content: r`:::theoreme spectral (admis)
Toute matrice **symétrique à coefficients réels** est diagonalisable, et il existe une base **orthonormée** formée de vecteurs propres.
:::

:::definition Matrice orthogonale
$P \in \mathcal{M}_n(\mathbb{R})$ est orthogonale si ses colonnes forment une base orthonormée. Cela équivaut à $P^{T}P = I_n$. Alors $P^{-1} = P^{T}$.
:::

Une matrice symétrique réelle $S$ s'écrit donc $S = PDP^{T}$, avec $P$ orthogonale et $D$ diagonale réelle. L'inverse de $P$ ne coûte aucun calcul.

:::propriete
Deux vecteurs propres d'une matrice symétrique réelle, associés à des valeurs propres **distinctes**, sont orthogonaux.
:::

:::demonstration
1. Soit $SX = \lambda X$ et $SY = \mu Y$, avec $\lambda \neq \mu$.
2. $(SX)^{T}Y = \lambda X^{T}Y$. Mais $(SX)^{T}Y = X^{T}S^{T}Y = X^{T}SY = \mu X^{T}Y$.
3. Donc $(\lambda - \mu)X^{T}Y = 0$, et $X^{T}Y = 0$.
:::

:::exemple
$S = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ a pour valeurs propres $0$, avec $(2, -1)$, et $5$, avec $(1, 2)$. Ces deux vecteurs sont bien orthogonaux.
:::

:::attention
Le théorème dit qu'il **existe** une base orthonormée de vecteurs propres. N'importe quelle base de vecteurs propres ne l'est pas : il faut diviser chaque vecteur par sa norme. Et si un sous-espace propre est de dimension $2$ ou plus, il faut y choisir des vecteurs orthogonaux. Au concours, on te guide pour cela.
:::

:::question Une matrice non symétrique peut-elle être diagonalisable ?
Oui : $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ a deux valeurs propres distinctes. Mais ses vecteurs propres $(1, 0)$ et $(1, 1)$ ne sont pas orthogonaux.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : trouver une équation de plan et une distance',
        example: r`Trouver une équation du plan passant par $A(1, 0, 2)$, de vecteur normal $\vec n(2, -1, 3)$, puis sa distance à l'origine.`,
        steps: [
          r`**Forme de l'équation.** Les coordonnées de $\vec n$ donnent $2x - y + 3z + d = 0$.`,
          r`**Utiliser le point.** $2 - 0 + 6 + d = 0$, donc $d = -8$ : $2x - y + 3z - 8 = 0$.`,
          r`**Projeter pour la distance.** $\overrightarrow{AO} = (-1, 0, -2)$, $\langle\overrightarrow{AO}, \vec n\rangle = -8$ et $\|\vec n\| = \sqrt{14}$. La distance vaut $\dfrac{8}{\sqrt{14}} \approx 2{,}14$.`
        ]
      },
      {
        title: 'Méthode : reconnaître un cercle',
        example: r`Déterminer l'ensemble des points tels que $x^2 + y^2 - 4x + 6y - 3 = 0$.`,
        steps: [
          r`**Forme canonique.** $x^2 - 4x = (x - 2)^2 - 4$ et $y^2 + 6y = (y + 3)^2 - 9$.`,
          r`**Regrouper.** L'équation devient $(x - 2)^2 + (y + 3)^2 = 16$.`,
          r`**Conclure.** C'est le cercle de centre $\Omega(2, -3)$ et de rayon $4$. Avec un membre de droite négatif, l'ensemble serait vide.`
        ]
      },
      {
        title: 'Méthode : calculer une projection orthogonale',
        example: r`Projeter $x = (1, 2, 3)$ sur la droite $D = \text{Vect}(u)$, $u = (1, 1, 1)$, puis sur le plan $F : x + y + z = 0$.`,
        steps: [
          r`**Sur la droite.** $\langle x, u\rangle = 6$ et $\|u\|^2 = 3$, donc le projeté est $2u = (2, 2, 2)$.`,
          r`**Sur le plan.** $F = D^\perp$, donc le projeté est $x - (2, 2, 2) = (-1, 0, 1)$.`,
          r`**Contrôler.** $-1 + 0 + 1 = 0$ : ce vecteur est bien dans $F$.`,
          r`**Lire les distances.** La distance de $x$ au plan est $\|(2, 2, 2)\| = 2\sqrt 3$. Sa distance à la droite est $\|(-1, 0, 1)\| = \sqrt 2$.`
        ]
      },
      {
        title: 'Méthode : appliquer le théorème spectral',
        example: r`Diagonaliser $S = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ dans une base orthonormée.`,
        steps: [
          r`**Valeurs propres.** $(2 - \lambda)^2 - 1 = 0$ donne $\lambda = 1$ ou $\lambda = 3$.`,
          r`**Vecteurs propres.** $E_3 = \text{Vect}((1, 1))$ et $E_1 = \text{Vect}((1, -1))$ : ils sont orthogonaux, comme prévu.`,
          r`**Normaliser.** On divise par $\sqrt 2$ : $P = \dfrac{1}{\sqrt 2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$.`,
          r`**Conclure.** $S = PDP^{T}$ avec $D = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$ et $P^{-1} = P^{T}$.`
        ]
      }
    ],
    traps: [
      r`Dans $ax + by + c = 0$, $(a, b)$ est un vecteur **normal**, pas un vecteur directeur.`,
      r`La formule $\sum\langle x, e_i\rangle e_i$ exige une base **orthonormée** de $F$.`,
      r`Égalité dans l'inégalité triangulaire : des vecteurs colinéaires **de même sens**.`,
      r`$P^{-1} = P^{T}$ seulement si les colonnes sont orthogonales **et** de norme $1$. Pense à normaliser.`,
      r`Dans la projection sur $\text{Vect}(u)$, on divise par $\|u\|^2$, pas par $\|u\|$.`,
      r`Une matrice symétrique à coefficients **complexes** n'est pas toujours diagonalisable : le théorème concerne les coefficients réels.`
    ],
    recap: [
      r`Colinéaires dans le plan : $xy' - x'y = 0$. Coplanaires dans l'espace : rang au plus $2$.`,
      r`$\langle x, y\rangle = X^{T}Y$ et $\|x\|^2 = \langle x, x\rangle$.`,
      r`Cauchy-Schwarz : $|\langle x, y\rangle| \le \|x\|\,\|y\|$.`,
      r`Des vecteurs non nuls deux à deux orthogonaux forment une famille libre.`,
      r`$\dim F + \dim F^\perp = n$.`,
      r`Projeté : le vecteur de $F$ le plus proche de $x$ ; $x - p(x)$ est orthogonal à $F$.`,
      r`Moindres carrés : on projette $y$ sur $\text{Vect}(x, (1, \dots, 1))$.`,
      r`Symétrique réelle : $S = PDP^{T}$ avec $P$ orthogonale.`
    ],
    flashcards: [
      { q: r`Condition de colinéarité de $\vec u(x, y)$ et $\vec v(x', y')$ ?`, a: r`$xy' - x'y = 0$.` },
      { q: r`Projeté de $x$ sur $\text{Vect}(u)$ ?`, a: r`$\dfrac{\langle x, u\rangle}{\|u\|^2}u$.` },
      { q: r`Que dit l'inégalité de Cauchy-Schwarz ?`, a: r`$|\langle x, y\rangle| \le \|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires.` },
      { q: r`Inégalité triangulaire et cas d'égalité ?`, a: r`$\|x + y\| \le \|x\| + \|y\|$, avec égalité si et seulement si $x = 0$ ou $y = \lambda x$ avec $\lambda \ge 0$.` },
      { q: r`Dimension de $F^\perp$ dans $\mathbb{R}^n$ ?`, a: r`$n - \dim F$.` },
      { q: r`Comment caractériser le projeté $p(x)$ de $x$ sur $F$ ?`, a: r`$p(x) \in F$ et $x - p(x)$ est orthogonal à $F$.` },
      { q: r`Que dit le théorème spectral ?`, a: r`Toute matrice symétrique réelle s'écrit $PDP^{T}$ avec $P$ orthogonale et $D$ diagonale réelle.` },
      { q: r`Distance de $M_0$ au plan passant par $A$, de vecteur normal $\vec n$ ?`, a: r`$\dfrac{|\langle\overrightarrow{AM_0}, \vec n\rangle|}{\|\vec n\|}$ : c'est la norme du projeté de $\overrightarrow{AM_0}$ sur $\text{Vect}(\vec n)$.` }
    ]
  };
})();
