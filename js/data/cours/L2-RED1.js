/**
 * Cours L2-RED1 : valeurs propres et diagonalisation. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-RED1'] = {
    title: r`L2-RED1 : Réduction des endomorphismes I : Valeurs propres et Diagonalisation`,
    domain: 'Algèbre Linéaire Avancée',
    intro: r`Calculer $A^{100}$ à la main paraît impossible. Si $A$ est diagonale, c'est pourtant immédiat : on élève chaque coefficient diagonal à la puissance $100$.

**La question du chapitre :** peut-on changer de base pour que la matrice d'un endomorphisme devienne diagonale ? Il faut pour cela trouver des directions que l'endomorphisme conserve : les droites engendrées par les **vecteurs propres**.`,
    prerequis: [
      { id: 'L2-DET', pour: 'calcul d\'un déterminant' },
      { id: 'L1-APP', pour: 'noyau, rang, théorème du rang' },
      { id: 'L1-MAT', pour: 'inverse et changement de base' }
    ],
    objectives: [
      r`Trouver les valeurs propres d'une matrice avec son polynôme caractéristique.`,
      r`Déterminer une base de chaque sous-espace propre.`,
      r`Décider si une matrice est diagonalisable, et le justifier.`,
      r`Écrire $A = PDP^{-1}$, puis calculer $A^k$ et résoudre $X_{k+1} = AX_k$.`
    ],
    keyPoints: [
      {
        title: r`1. Vecteurs propres et valeurs propres`,
        content: r`Dans tout le chapitre, $E$ est un espace vectoriel sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, et $u$ est un endomorphisme de $E$.

:::idee
En général, $u$ change la direction d'un vecteur. Un vecteur propre garde la sienne : $u$ le multiplie seulement par un nombre.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 190" width="420" height="190" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux dessins. À gauche, un vecteur x et son image u(x) sur la même droite, u(x) étant deux fois plus long : x est un vecteur propre. À droite, un vecteur y et son image u(y) dans deux directions différentes : y n'est pas un vecteur propre." xmlns="http://www.w3.org/2000/svg"><defs><marker id="red1-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="red1-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><g stroke-width="2.5" fill="none"><line x1="10" y1="158" x2="190" y2="38" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="4 4"/><line x1="25" y1="148" x2="160" y2="58" stroke="var(--fig-rouge, #dc2626)" marker-end="url(#red1-r)"/><line x1="25" y1="148" x2="92" y2="103" stroke="var(--fig-bleu, #2563eb)" marker-end="url(#red1-b)"/><line x1="250" y1="148" x2="335" y2="128" stroke="var(--fig-bleu, #2563eb)" marker-end="url(#red1-b)"/><line x1="250" y1="148" x2="318" y2="48" stroke="var(--fig-rouge, #dc2626)" marker-end="url(#red1-r)"/></g><g font-family="system-ui, sans-serif" font-size="16" font-weight="700"><text x="66" y="142" fill="var(--fig-bleu, #2563eb)">x</text><text x="96" y="66" fill="var(--fig-rouge, #dc2626)">u(x)</text><text x="340" y="138" fill="var(--fig-bleu, #2563eb)">y</text><text x="325" y="52" fill="var(--fig-rouge, #dc2626)">u(y)</text></g><g font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle"><text x="100" y="180">x est un vecteur propre</text><text x="310" y="180">y n'en est pas un</text></g></svg>

:::definition Éléments propres
Un vecteur $x$ est un **vecteur propre** de $u$ si $x \neq 0_E$ et s'il existe $\lambda \in \mathbb{K}$ tel que
$$u(x) = \lambda x.$$
Le nombre $\lambda$ est la **valeur propre** associée à $x$.

• Le **spectre** $\text{Sp}(u)$ est l'ensemble des valeurs propres de $u$.
• Le **sous-espace propre** associé à $\lambda$ est $E_\lambda = \text{Ker}(u - \lambda\,\text{Id}_E)$ : il contient $0_E$ et tous les vecteurs propres associés à $\lambda$.
:::

:::exemple
Soit $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$. On calcule
$$A\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 3 \end{pmatrix} = 3\begin{pmatrix} 1 \\ 1 \end{pmatrix} \quad \text{et} \quad A\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}.$$
Le premier vecteur est propre, pour la valeur propre $3$. Le second ne l'est pas : son image ne lui est pas colinéaire.
:::

:::propriete Reconnaître une valeur propre
En dimension finie, les affirmations suivantes sont équivalentes :
• $\lambda$ est une valeur propre de $u$ ;
• $u - \lambda\,\text{Id}_E$ n'est pas injectif ;
• $\det(u - \lambda\,\text{Id}_E) = 0$.

En particulier, $0$ est une valeur propre de $u$ si et seulement si $u$ n'est pas inversible.
:::

:::question Le vecteur nul vérifie $u(0_E) = \lambda\,0_E$ pour tout $\lambda$. Pourquoi l'exclut-on ?
Sinon, tout nombre serait une valeur propre et la notion n'aurait aucun intérêt. Un vecteur propre est donc **non nul** par définition. En revanche, une valeur propre peut très bien être égale à $0$.
:::`
      },
      {
        title: r`2. Le polynôme caractéristique donne les valeurs propres`,
        content: r`D'après la partie 1, les valeurs propres de $A$ sont les solutions de $\det(\lambda I_n - A) = 0$. Le membre de gauche est un polynôme en $\lambda$.

:::definition Polynôme caractéristique
Pour $A \in \mathcal{M}_n(\mathbb{K})$, on pose $\chi_A(X) = \det(X I_n - A)$.
:::

:::theoreme
Les valeurs propres de $A$ sont exactement les racines de $\chi_A$ dans $\mathbb{K}$.
:::

$\chi_A$ est unitaire, de degré $n$. Deux de ses coefficients se lisent directement :
$$\chi_A(X) = X^n - \text{tr}(A)\,X^{n-1} + \dots + (-1)^n \det(A).$$

:::exemple Matrice $2 \times 2$
En dimension 2, $\chi_A(X) = X^2 - \text{tr}(A)\,X + \det(A)$.

Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ : $\text{tr}(A) = 2$ et $\det(A) = 1 - 4 = -3$. Donc
$$\chi_A(X) = X^2 - 2X - 3 = (X - 3)(X + 1),$$
et les valeurs propres sont $3$ et $-1$.
:::

**À savoir utiliser :**

• le spectre d'une matrice **triangulaire** est l'ensemble de ses coefficients diagonaux ;
• deux matrices **semblables** ont le même polynôme caractéristique, donc on peut définir $\chi_u$ sans préciser la base ;
• si $\chi_A$ est scindé, la **somme** des valeurs propres comptées avec leur multiplicité est $\text{tr}(A)$, et leur **produit** est $\det(A)$. C'est un bon contrôle de calcul.

:::attention Le résultat dépend du corps
$R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, la rotation d'angle $\frac{\pi}{2}$, a pour polynôme caractéristique $X^2 + 1$. Elle n'a aucune valeur propre réelle, mais elle a deux valeurs propres complexes : $i$ et $-i$.
:::`
      },
      {
        title: r`3. Deux multiplicités à comparer`,
        content: r`:::definition
Soit $\lambda$ une valeur propre de $A$.
• Sa **multiplicité algébrique** $m_\lambda$ est sa multiplicité comme racine de $\chi_A$.
• Sa **multiplicité géométrique** $d_\lambda$ est la dimension de $E_\lambda$. D'après le théorème du rang, $d_\lambda = n - \text{rg}(A - \lambda I_n)$.
:::

:::theoreme Comparaison
Pour toute valeur propre $\lambda$ : $\quad 1 \le d_\lambda \le m_\lambda$.
:::

:::demonstration
1. $\lambda$ est une valeur propre, donc $E_\lambda$ contient un vecteur non nul : $d_\lambda \ge 1$.
2. Notons $d = d_\lambda$. On complète une base de $E_\lambda$ en une base de $E$.
3. Dans cette base, la matrice de $u$ est $\begin{pmatrix} \lambda I_d & B \\ 0 & C \end{pmatrix}$.
4. On calcule $\chi_u$ par blocs : $\chi_u(X) = (X - \lambda)^d\, \chi_C(X)$.
5. Donc $(X - \lambda)^d$ divise $\chi_u$, c'est-à-dire $d \le m_\lambda$.
:::

:::exemple Les deux multiplicités peuvent différer
Pour $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $\chi_N = X^2$, donc $m_0 = 2$. Mais $\text{rg}(N) = 1$, donc $d_0 = 2 - 1 = 1$.
:::

:::question $\lambda$ est une racine simple de $\chi_A$. Que vaut $d_\lambda$ ?
$d_\lambda = 1$, car $1 \le d_\lambda \le m_\lambda = 1$. Il n'y a donc rien à vérifier pour les racines simples.
:::`
      },
      {
        title: r`4. Des vecteurs propres de valeurs propres distinctes sont libres`,
        content: r`:::theoreme
Soient $\lambda_1, \dots, \lambda_p$ des valeurs propres de $u$ **deux à deux distinctes**, et $x_i$ un vecteur propre associé à $\lambda_i$. Alors la famille $(x_1, \dots, x_p)$ est libre.
:::

:::demonstration par récurrence sur $p$
1. **Initialisation.** Pour $p = 1$ : $x_1 \neq 0_E$, donc la famille $(x_1)$ est libre.
2. **Hérédité.** On suppose le résultat vrai pour $p - 1$ vecteurs. Soient $a_1, \dots, a_p$ des scalaires tels que
$$a_1x_1 + \dots + a_px_p = 0_E. \qquad (1)$$
3. On applique $u$ à cette égalité :
$$a_1\lambda_1x_1 + \dots + a_p\lambda_px_p = 0_E. \qquad (2)$$
4. On calcule $(2) - \lambda_p \times (1)$, ce qui élimine $x_p$ :
$$a_1(\lambda_1 - \lambda_p)x_1 + \dots + a_{p-1}(\lambda_{p-1} - \lambda_p)x_{p-1} = 0_E.$$
5. Par hypothèse de récurrence, $a_i(\lambda_i - \lambda_p) = 0$ pour tout $i \le p - 1$. Or $\lambda_i \neq \lambda_p$, donc $a_i = 0$.
6. L'égalité (1) devient $a_px_p = 0_E$. Comme $x_p \neq 0_E$, on a aussi $a_p = 0$. La famille est libre.
:::

:::corollaire
• Les sous-espaces propres sont en somme directe.
• En dimension $n$, un endomorphisme a au plus $n$ valeurs propres.
:::`
      },
      {
        title: r`5. Quand une matrice est-elle diagonalisable ?`,
        content: r`:::definition
$u$ est **diagonalisable** s'il existe une base de $E$ formée de vecteurs propres de $u$. Dans cette base, la matrice de $u$ est diagonale.

Pour une matrice : $A$ est diagonalisable s'il existe $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$.
:::

:::theoreme Critère de diagonalisabilité
$A \in \mathcal{M}_n(\mathbb{K})$ est diagonalisable si et seulement si les deux conditions suivantes sont vérifiées :
1. $\chi_A$ est **scindé** sur $\mathbb{K}$ ;
2. $d_\lambda = m_\lambda$ pour **toute** valeur propre $\lambda$.

Autre écriture : la somme des dimensions des sous-espaces propres vaut $n$.
:::

:::demonstration
Les sous-espaces propres sont en somme directe. Il existe donc une base de vecteurs propres si et seulement si $\sum d_\lambda = n$.

Or $\sum d_\lambda \le \sum m_\lambda \le n$. La première inégalité est une égalité si et seulement si $d_\lambda = m_\lambda$ pour tout $\lambda$ ; la seconde, si et seulement si $\chi_A$ est scindé. Donc $\sum d_\lambda = n$ si et seulement si les conditions 1 et 2 sont vérifiées.
:::

:::corollaire Condition suffisante
Si $\chi_A$ a $n$ racines **distinctes** dans $\mathbb{K}$, alors $A$ est diagonalisable.
:::

:::attention
La réciproque est fausse : $I_n$ est diagonale et, pour $n \ge 2$, elle n'a pas $n$ valeurs propres distinctes.
:::

**Pour décider, dans l'ordre :**

| Ce qu'on observe | Conclusion |
|:---|:---|
| $\chi_A$ n'est pas scindé sur $\mathbb{K}$ | $A$ n'est pas diagonalisable sur $\mathbb{K}$ |
| $\chi_A$ a $n$ racines distinctes | $A$ est diagonalisable |
| $\chi_A$ est scindé, avec une racine multiple | On calcule $d_\lambda$ pour chaque racine multiple et on le compare à $m_\lambda$ |

:::contre-exemple Deux matrices non diagonalisables
• $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ : $\chi = (X - 1)^2$ est scindé, mais $d_1 = 1 < 2 = m_1$.
• $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ sur $\mathbb{R}$ : $\chi = X^2 + 1$ n'est pas scindé.
:::

:::question $A \in \mathcal{M}_2(\mathbb{R})$ a pour seule valeur propre $5$ et elle est diagonalisable. Quelle est cette matrice ?
$D = 5I_2$, donc $A = P(5I_2)P^{-1} = 5PP^{-1} = 5I_2$. Une matrice diagonalisable qui n'a qu'une valeur propre est donc forcément un multiple de l'identité.
:::`
      },
      {
        title: r`6. À quoi cela sert : puissances et suites`,
        content: r`On suppose $A = PDP^{-1}$, avec $D = \text{diag}(\lambda_1, \dots, \lambda_n)$. La $j$-ième colonne de $P$ est un vecteur propre associé à $\lambda_j$.

:::propriete Puissances
Pour tout $k \in \mathbb{N}$ : $\quad A^k = PD^kP^{-1}$, avec $D^k = \text{diag}(\lambda_1^k, \dots, \lambda_n^k)$.
:::

:::demonstration
Dans $A^2 = PD\,P^{-1}P\,DP^{-1}$, le produit central $P^{-1}P$ est égal à $I_n$, donc $A^2 = PD^2P^{-1}$. On conclut par récurrence sur $k$.
:::

:::propriete Suites récurrentes linéaires
Si $X_{k+1} = AX_k$ pour tout $k$, alors $X_k = A^kX_0 = PD^kP^{-1}X_0$.
:::

:::idee
En posant $Y_k = P^{-1}X_k$, on obtient $Y_{k+1} = DY_k$ : chaque coordonnée est une simple suite géométrique. Diagonaliser, c'est remplacer un système compliqué par des équations indépendantes.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Diagonaliser une matrice et calculer ses puissances',
        example: r`Diagonaliser $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$, puis calculer $A^k$ pour $k \in \mathbb{N}$.`,
        steps: [
          r`**Polynôme caractéristique.** $\chi_A(X) = X^2 - 2X - 3 = (X - 3)(X + 1)$.`,
          r`**Valeurs propres.** $3$ et $-1$ : deux valeurs distinctes en dimension 2, donc $A$ est diagonalisable.`,
          r`**Sous-espace propre $E_3$.** $(A - 3I_2)X = 0$ équivaut à $-2x + 2y = 0$, soit $y = x$. Une base est $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$.`,
          r`**Sous-espace propre $E_{-1}$.** $(A + I_2)X = 0$ équivaut à $2x + 2y = 0$, soit $y = -x$. Une base est $\begin{pmatrix} 1 \\ -1 \end{pmatrix}$.`,
          r`**Matrices $P$ et $D$**, dans le même ordre : $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, $D = \begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}$ et $P^{-1} = \dfrac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$.`,
          r`**Puissances.** $A^k = PD^kP^{-1} = \dfrac{1}{2}\begin{pmatrix} 3^k + (-1)^k & 3^k - (-1)^k \\ 3^k - (-1)^k & 3^k + (-1)^k \end{pmatrix}$.`,
          r`**Contrôle.** Pour $k = 0$, on trouve $I_2$ ; pour $k = 1$, on retrouve $A$.`
        ]
      },
      {
        title: 'Méthode : Étudier le cas d\'une valeur propre multiple',
        example: r`La matrice $J = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ est-elle diagonalisable ?`,
        steps: [
          r`**Une première valeur propre.** Les trois colonnes de $J$ sont égales, donc $\text{rg}(J) = 1$. Ainsi $0$ est valeur propre, avec $d_0 = 3 - 1 = 2$.`,
          r`**Une seconde.** $J\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} = 3\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, donc $3$ est valeur propre et $d_3 \ge 1$.`,
          r`**Somme des dimensions.** $d_0 + d_3 \ge 3$. Comme cette somme ne peut pas dépasser $3$, elle vaut $3$.`,
          r`**Conclusion.** $J$ est diagonalisable, semblable à $\text{diag}(0, 0, 3)$. Le polynôme caractéristique $X^2(X - 3)$ s'en déduit sans calcul de déterminant.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une matrice n\'est pas diagonalisable',
        example: r`La matrice $B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ est-elle diagonalisable ?`,
        steps: [
          r`**Valeurs propres.** $B$ est triangulaire : on lit $2$, $2$ et $3$. Donc $m_2 = 2$ et $m_3 = 1$.`,
          r`**Ce qu'il faut vérifier.** Pour la racine simple $3$, rien : $d_3 = 1$. Tout dépend de la racine double $2$.`,
          r`**Rang.** $B - 2I_3 = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ est de rang $2$, donc $d_2 = 3 - 2 = 1$.`,
          r`**Conclusion.** $d_2 = 1 < 2 = m_2$ : $B$ n'est pas diagonalisable.`
        ]
      },
      {
        title: 'Méthode : Exprimer une suite définie par un système',
        example: r`On donne $u_0 = 1$, $v_0 = 0$ et, pour tout $k$ : $u_{k+1} = u_k + 2v_k$ et $v_{k+1} = 2u_k + v_k$. Exprimer $u_k$ et $v_k$ en fonction de $k$.`,
        steps: [
          r`**Écriture matricielle.** Avec $X_k = \begin{pmatrix} u_k \\ v_k \end{pmatrix}$, on a $X_{k+1} = AX_k$ où $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$.`,
          r`**Décomposition de $X_0$** sur les vecteurs propres : $\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \dfrac{1}{2}\begin{pmatrix} 1 \\ 1 \end{pmatrix} + \dfrac{1}{2}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$.`,
          r`**Action de $A^k$.** Chaque vecteur propre est multiplié par la puissance de sa valeur propre : $X_k = \dfrac{3^k}{2}\begin{pmatrix} 1 \\ 1 \end{pmatrix} + \dfrac{(-1)^k}{2}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$.`,
          r`**Conclusion.** $u_k = \dfrac{3^k + (-1)^k}{2}$ et $v_k = \dfrac{3^k - (-1)^k}{2}$. Il n'a pas été nécessaire de calculer $P^{-1}$.`,
          r`**Contrôle.** $u_1 = \dfrac{3 - 1}{2} = 1$ et $v_1 = \dfrac{3 + 1}{2} = 2$, comme avec les formules de départ.`
        ]
      }
    ],
    traps: [
      r`Un vecteur propre est **non nul**. Une valeur propre, elle, peut être nulle : c'est le cas exactement quand la matrice n'est pas inversible.`,
      r`Un polynôme caractéristique scindé ne suffit pas. Dès qu'une racine est multiple, il faut calculer la dimension du sous-espace propre.`,
      r`Il faut préciser le corps : une matrice réelle peut être diagonalisable sur $\mathbb{C}$ sans l'être sur $\mathbb{R}$.`,
      r`Dans $A = PDP^{-1}$, l'ordre des colonnes de $P$ est celui des valeurs propres sur la diagonale de $D$.`,
      r`La somme de deux matrices diagonalisables n'est pas toujours diagonalisable : $\begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$.`
    ],
    recap: [
      r`$u(x) = \lambda x$ avec $x \neq 0_E$ : $x$ est un vecteur propre et $\lambda$ une valeur propre.`,
      r`Les valeurs propres sont les racines de $\chi_A(X) = \det(XI_n - A)$.`,
      r`$1 \le \dim E_\lambda \le m_\lambda$, et $\dim E_\lambda = n - \text{rg}(A - \lambda I_n)$.`,
      r`$A$ est diagonalisable si et seulement si $\chi_A$ est scindé et $\dim E_\lambda = m_\lambda$ pour toute valeur propre.`,
      r`$n$ valeurs propres distinctes suffisent, mais ce n'est pas nécessaire.`,
      r`Si $A = PDP^{-1}$, alors $A^k = PD^kP^{-1}$.`
    ],
    flashcards: [
      { q: r`Quand dit-on que $\lambda$ est une valeur propre de $u$ ?`, a: r`S'il existe un vecteur $x \neq 0_E$ tel que $u(x) = \lambda x$.` },
      { q: r`Comment calculer $\dim E_\lambda$ pour une matrice $A$ de taille $n$ ?`, a: r`Par le théorème du rang : $\dim E_\lambda = n - \text{rg}(A - \lambda I_n)$.` },
      { q: r`Quel est le critère de diagonalisabilité avec les multiplicités ?`, a: r`$\chi_A$ est scindé et $\dim E_\lambda = m_\lambda$ pour toute valeur propre $\lambda$.` },
      { q: r`Que dire de vecteurs propres associés à des valeurs propres deux à deux distinctes ?`, a: r`Ils forment une famille libre. Les sous-espaces propres sont donc en somme directe.` },
      { q: r`Une matrice de taille $n$ qui a $n$ valeurs propres distinctes est-elle diagonalisable ? Et la réciproque ?`, a: r`Oui. La réciproque est fausse : $I_2$ est diagonalisable avec une seule valeur propre.` },
      { q: r`Quel lien entre valeurs propres, trace et déterminant ?`, a: r`Si $\chi_A$ est scindé, la somme des valeurs propres (avec multiplicité) est $\text{tr}(A)$ et leur produit est $\det(A)$.` },
      { q: r`Une matrice nilpotente non nulle peut-elle être diagonalisable ?`, a: r`Non. Sa seule valeur propre est $0$ : diagonalisable, elle serait semblable à la matrice nulle, donc nulle.` }
    ]
  };
})();
