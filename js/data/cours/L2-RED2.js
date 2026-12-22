/**
 * Cours L2-RED2 : polynômes d'endomorphismes, trigonalisation, Cayley-Hamilton, Dunford. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-RED2'] = {
    title: r`L2-RED2 : Réduction des endomorphismes II : Trigonalisation et Cayley-Hamilton`,
    domain: 'Algèbre Linéaire Avancée',
    intro: r`Certaines matrices ne sont pas diagonalisables. Que faire alors ? Deux idées vont nous aider.

**Première idée :** remplacer $X$ par une matrice dans un polynôme. Une égalité comme $A^2 - 3A + 2I = 0$ dit presque tout sur $A$.

**Seconde idée :** à défaut d'une matrice diagonale, chercher une matrice **triangulaire**. Sur $\mathbb{C}$, c'est toujours possible, et cela suffit pour calculer les puissances et l'exponentielle.`,
    prerequis: [
      { id: 'L2-RED1', pour: 'valeurs propres, polynôme caractéristique, diagonalisation' },
      { id: 'L2-DET', pour: 'comatrice et déterminant par blocs' },
      { id: 'L1-CMP', pour: 'division euclidienne et relation de Bézout dans $\\mathbb{K}[X]$' }
    ],
    objectives: [
      r`Utiliser un polynôme annulateur pour trouver les valeurs propres, l'inverse ou les puissances d'une matrice.`,
      r`Déterminer le polynôme minimal d'une matrice.`,
      r`Démontrer le lemme des noyaux et le critère de diagonalisabilité par un polynôme annulateur.`,
      r`Trigonaliser une matrice dont le polynôme caractéristique est scindé.`,
      r`Démontrer et appliquer le théorème de Cayley-Hamilton.`,
      r`Trouver la décomposition de Dunford et calculer $A^k$ ou $\exp(tA)$.`
    ],
    keyPoints: [
      {
        title: r`1. Remplacer X par un endomorphisme`,
        content: r`Dans tout le chapitre, $E$ est un espace vectoriel de dimension finie $n \ge 1$ sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, et $u$ est un endomorphisme de $E$. On note $u^2 = u \circ u$, $u^3 = u \circ u \circ u$, etc., et $u^0 = \text{Id}_E$.

:::definition Polynôme d'endomorphisme
Pour $P = a_0 + a_1X + \dots + a_dX^d$, on pose
$$P(u) = a_0\,\text{Id}_E + a_1u + \dots + a_du^d.$$
On dit que $P$ est un polynôme **annulateur** de $u$ si $P(u) = 0$. Mêmes définitions pour une matrice, avec $I_n$ à la place de $\text{Id}_E$.
:::

:::attention
Le terme constant $a_0$ devient $a_0\,\text{Id}_E$. Pour $P = X^2 - 3X + 2$, on a $P(A) = A^2 - 3A + 2I_n$.
:::

:::propriete Règles de calcul
• $(PQ)(u) = P(u) \circ Q(u) = Q(u) \circ P(u)$ : les polynômes en $u$ **commutent** entre eux.
• $\text{Ker}\,P(u)$ et $\text{Im}\,P(u)$ sont stables par $u$.
• Si $u(x) = \lambda x$, alors $P(u)(x) = P(\lambda)\,x$.
:::

:::exemple
Pour $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, on calcule $A^2 = \begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix}$. Donc
$$\begin{aligned} & A^2 - 3A + 2I_2 \\[4pt] & = \begin{pmatrix} 1 - 3 + 2 & 3 - 3 \\ 0 & 4 - 6 + 2 \end{pmatrix} = 0. \end{aligned}$$
Le polynôme $X^2 - 3X + 2 = (X - 1)(X - 2)$ annule $A$.
:::

:::propriete À quoi sert un polynôme annulateur
Si $P(u) = 0$, alors **toute valeur propre de $u$ est racine de $P$**.
:::

:::demonstration
Soit $x \neq 0_E$ tel que $u(x) = \lambda x$. Alors $0_E = P(u)(x) = P(\lambda)\,x$. Comme $x \neq 0_E$, on a $P(\lambda) = 0$.
:::

Il existe toujours un polynôme annulateur non nul. En effet, $\mathcal{L}(E)$ est de dimension $n^2$. Les $n^2 + 1$ endomorphismes $\text{Id}_E, u, \dots, u^{n^2}$ sont donc liés.

:::question $X(X - 1)$ annule l'identité $\text{Id}_E$. Le nombre $0$ est-il une valeur propre de $\text{Id}_E$ ?
Non : la seule valeur propre de $\text{Id}_E$ est $1$. Une valeur propre est toujours racine d'un polynôme annulateur, mais une racine n'est pas toujours une valeur propre.
:::`
      },
      {
        title: r`2. Le polynôme minimal`,
        content: r`Parmi tous les polynômes annulateurs, un seul ne contient rien d'inutile.

:::theoreme Définition du polynôme minimal
Il existe un unique polynôme annulateur de $u$ **unitaire** et de degré **le plus petit possible** : c'est le polynôme minimal $\pi_u$. Pour tout polynôme $P$ :
$$P(u) = 0 \iff \pi_u \text{ divise } P.$$
:::

:::demonstration
1. Parmi les polynômes annulateurs non nuls, on en choisit un de degré minimal et on le rend unitaire : $\pi_u$.
2. Soit $P$ annulateur. On divise : $P = Q\pi_u + R$, avec $\deg R < \deg \pi_u$.
3. En remplaçant $X$ par $u$ : $0 = Q(u) \circ 0 + R(u)$, donc $R(u) = 0$. Par minimalité du degré, $R = 0$ : $\pi_u$ divise $P$.
4. Réciproquement, un multiple de $\pi_u$ annule $u$. Pour l'unicité, deux polynômes minimaux se divisent l'un l'autre et sont unitaires : ils sont égaux.
:::

:::theoreme Racines du polynôme minimal
Les racines de $\pi_u$ dans $\mathbb{K}$ sont **exactement** les valeurs propres de $u$.
:::

:::demonstration
1. Une valeur propre est racine de tout polynôme annulateur, donc de $\pi_u$.
2. Réciproquement, soit $\lambda$ une racine : $\pi_u = (X - \lambda)Q$. Par minimalité, $Q(u) \neq 0$ : il existe $x$ tel que $y = Q(u)(x) \neq 0_E$.
3. Alors $(u - \lambda\,\text{Id}_E)(y) = \pi_u(u)(x) = 0_E$. Donc $y$ est un vecteur propre associé à $\lambda$.
:::

:::exemple Trois polynômes minimaux à connaître
• $\pi_{\text{Id}_E} = X - 1$.
• Pour un projecteur $p$ autre que $0$ et $\text{Id}_E$ : $\pi_p = X^2 - X$.
• Pour $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ : $N \neq 0$ et $N^2 = 0$, donc $\pi_N = X^2$.
:::`
      },
      {
        title: r`3. Le lemme des noyaux`,
        content: r`:::idee
Une égalité $P(u) = 0$ avec $P = P_1P_2$ permet de couper l'espace $E$ en deux morceaux. Sur chacun, $u$ vérifie une équation plus simple.
:::

:::theoreme Lemme des noyaux
Si $P_1$ et $P_2$ sont **premiers entre eux**, alors
$$\begin{aligned} & \text{Ker}\,(P_1P_2)(u) \\[4pt] & \quad = \text{Ker}\,P_1(u) \oplus \text{Ker}\,P_2(u). \end{aligned}$$
De même pour $k$ polynômes **deux à deux** premiers entre eux : $\displaystyle\text{Ker}\,(P_1 \cdots P_k)(u) = \bigoplus_{i=1}^k \text{Ker}\,P_i(u)$.
:::

:::demonstration
1. **Bézout.** Il existe $U$ et $V$ tels que $UP_1 + VP_2 = 1$. Donc, pour tout $x \in E$ :
$$x = \underbrace{(UP_1)(u)(x)}_{z} + \underbrace{(VP_2)(u)(x)}_{y}.$$
2. **La somme est directe.** Si $x$ est dans les deux noyaux, alors $P_1(u)(x) = P_2(u)(x) = 0_E$. Donc $y = z = 0_E$ et $x = 0_E$.
3. **Une inclusion.** Si $P_1(u)(x) = 0_E$, alors $(P_1P_2)(u)(x) = P_2(u)(P_1(u)(x)) = 0_E$. De même pour $P_2$.
4. **L'autre inclusion.** Soit $x \in \text{Ker}\,(P_1P_2)(u)$. Alors $P_1(u)(y) = V(u)\big((P_1P_2)(u)(x)\big) = 0_E$. De même $P_2(u)(z) = 0_E$. Donc $x = y + z$ est bien dans la somme des noyaux.
5. **Cas de $k$ polynômes.** $P_1$ est premier avec le produit $P_2 \cdots P_k$ : on conclut par récurrence.
:::

:::remarque
La démonstration donne un résultat utile plus loin. Si $(P_1P_2)(u) = 0$, la projection sur $\text{Ker}\,P_1(u)$ parallèlement à $\text{Ker}\,P_2(u)$ est $(VP_2)(u)$ : c'est un **polynôme en $u$**.
:::

:::exemple Une symétrie
Si $s^2 = \text{Id}_E$, alors $(X - 1)(X + 1)$ annule $s$, et ces deux facteurs sont premiers entre eux. Donc
$$E = \text{Ker}(s - \text{Id}_E) \oplus \text{Ker}(s + \text{Id}_E).$$
Tout vecteur s'écrit $x = \dfrac{x + s(x)}{2} + \dfrac{x - s(x)}{2}$.
:::`
      },
      {
        title: r`4. Diagonaliser grâce à un polynôme annulateur`,
        content: r`On obtient un critère très rapide : il évite le calcul du polynôme caractéristique et des sous-espaces propres.

:::theoreme
Les affirmations suivantes sont équivalentes :
• $u$ est diagonalisable ;
• $u$ annule un polynôme **scindé à racines simples** ;
• $\pi_u$ est scindé à racines simples.
:::

:::demonstration
1. **Si $u$ est diagonalisable**, de valeurs propres distinctes $\lambda_1, \dots, \lambda_p$, on pose $P = (X - \lambda_1) \cdots (X - \lambda_p)$. Sur chaque vecteur propre, $P(u)(x) = P(\lambda_i)\,x = 0_E$. Comme il existe une base de vecteurs propres, $P(u) = 0$.
2. **Si $P(u) = 0$ avec $P$ scindé à racines simples**, alors $\pi_u$ divise $P$ : il est aussi scindé à racines simples.
3. **Si $\pi_u = (X - \lambda_1) \cdots (X - \lambda_p)$** avec des $\lambda_i$ distincts, le lemme des noyaux donne $E = \bigoplus \text{Ker}(u - \lambda_i\,\text{Id}_E)$. L'espace $E$ est somme des sous-espaces propres : $u$ est diagonalisable.
:::

:::exemple Sans aucun calcul
• Un projecteur annule $X(X - 1)$ : il est diagonalisable.
• Une symétrie annule $(X - 1)(X + 1)$ : elle est diagonalisable.
• Si $A^3 = A$, alors $A$ annule $X(X - 1)(X + 1)$ : elle est diagonalisable, et ses valeurs propres sont parmi $0$, $1$ et $-1$.
:::

:::corollaire Restriction
Si $u$ est diagonalisable et si $F$ est stable par $u$, alors la restriction de $u$ à $F$ est diagonalisable.
:::

:::demonstration
Un polynôme scindé à racines simples qui annule $u$ annule aussi sa restriction à $F$.
:::

:::theoreme Diagonalisation simultanée
Si $u$ et $v$ sont diagonalisables et **commutent** ($u \circ v = v \circ u$), il existe une base de $E$ formée de vecteurs propres **communs** à $u$ et $v$.
:::

:::demonstration
1. Soit $E_\lambda$ un sous-espace propre de $u$. Si $u(x) = \lambda x$, alors $u(v(x)) = v(u(x)) = \lambda v(x)$. Donc $E_\lambda$ est stable par $v$.
2. La restriction de $v$ à $E_\lambda$ est diagonalisable : il existe une base de $E_\lambda$ formée de vecteurs propres de $v$. Ils sont aussi vecteurs propres de $u$.
3. $E$ est la somme directe des $E_\lambda$. En réunissant ces bases, on obtient une base de $E$.
:::

:::question $A \neq I_n$ vérifie $(A - I_n)^2 = 0$. Est-elle diagonalisable ?
Non. La seule valeur propre possible est $1$. Si $A$ était diagonalisable, elle serait semblable à $I_n$, donc égale à $I_n$. Le polynôme $(X - 1)^2$ est scindé, mais sa racine n'est pas simple.
:::`
      },
      {
        title: r`5. Trigonaliser : une matrice triangulaire à défaut d'être diagonale`,
        content: r`:::definition
$u$ est **trigonalisable** s'il existe une base de $E$ dans laquelle sa matrice est triangulaire supérieure.

Pour une matrice : $A = PTP^{-1}$ avec $P$ inversible et $T$ triangulaire supérieure.
:::

:::theoreme Critère
$u$ est trigonalisable si et seulement si $\chi_u$ est **scindé** sur $\mathbb{K}$.

En particulier, sur $\mathbb{C}$, tout endomorphisme est trigonalisable (théorème de d'Alembert-Gauss).
:::

:::demonstration
1. **Sens direct.** Si la matrice $T$ de $u$ est triangulaire, de diagonale $\lambda_1, \dots, \lambda_n$, alors $\chi_u = (X - \lambda_1) \cdots (X - \lambda_n)$ : il est scindé.
2. **Réciproque, par récurrence sur $n$.** Pour $n = 1$, il n'y a rien à faire. On suppose le résultat vrai pour les matrices de taille $n - 1$.
3. $\chi_u$ est scindé, donc $u$ a une valeur propre $\lambda_1$ et un vecteur propre $e_1$. On complète $e_1$ en une base de $E$. La matrice de $u$ devient $\begin{pmatrix} \lambda_1 & L \\ 0 & B \end{pmatrix}$, avec $B$ de taille $n - 1$.
4. En calculant par blocs, $\chi_u = (X - \lambda_1)\,\chi_B$. Donc $\chi_B$ est scindé, et $B = QT'Q^{-1}$ avec $T'$ triangulaire.
5. Avec la matrice de passage $\begin{pmatrix} 1 & 0 \\ 0 & Q \end{pmatrix}$, la matrice de $u$ devient $\begin{pmatrix} \lambda_1 & LQ \\ 0 & T' \end{pmatrix}$ : elle est triangulaire.
:::

:::propriete Ce qu'on lit sur la diagonale
La diagonale de $T$ contient les valeurs propres, répétées selon leur multiplicité. Donc $\text{tr}(u) = \lambda_1 + \dots + \lambda_n$ et $\det(u) = \lambda_1 \cdots \lambda_n$.
:::

:::definition Endomorphisme nilpotent
$u$ est **nilpotent** s'il existe un entier $p \ge 1$ tel que $u^p = 0$.
:::

:::propriete Caractérisation
$u$ est nilpotent si et seulement si $\chi_u = X^n$, si et seulement si $u$ a une matrice triangulaire à **diagonale nulle**. Dans ce cas, $u^n = 0$.
:::

:::demonstration
1. Si $A^p = 0$, toute valeur propre complexe vérifie $\lambda^p = 0$, donc $\lambda = 0$. Ainsi $\chi_A = X^n$.
2. Si $\chi_u = X^n$, il est scindé : $u$ a une matrice triangulaire, dont la diagonale ne contient que des $0$.
3. Soit $(e_1, \dots, e_n)$ une base où la matrice est triangulaire à diagonale nulle. Alors $u(e_1) = 0_E$, et $u(e_j)$ ne dépend que de $e_1, \dots, e_{j-1}$. Chaque application de $u$ fait perdre au moins un vecteur : au bout de $n$ fois, tout est nul.
:::

:::exemple
$A = \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix}$ a pour polynôme caractéristique $X^2 - 4X + 4 = (X - 2)^2$.

$E_2$ est la droite engendrée par $f_1 = (1, 1)$ : $A$ n'est pas diagonalisable. On complète avec $f_2 = (0, 1)$. On calcule $Af_2 = (1, 3) = f_1 + 2f_2$. Donc
$$\begin{gathered} A = PTP^{-1}, \quad \text{avec} \\[4pt] P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \ \text{et}\ T = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}. \end{gathered}$$
:::`
      },
      {
        title: r`6. Le théorème de Cayley-Hamilton`,
        content: r`Trouver un polynôme annulateur demande parfois de l'astuce. Ce théorème en donne toujours un, sans chercher.

:::theoreme Cayley-Hamilton
Pour toute matrice $A \in \mathcal{M}_n(\mathbb{K})$ : $\quad \chi_A(A) = 0$.

Donc $\pi_A$ divise $\chi_A$, et $\deg \pi_A \le n$.
:::

:::demonstration par la comatrice
On écrit $\chi_A(X) = c_0 + c_1X + \dots + c_nX^n$, avec $c_n = 1$.
1. La formule de la comatrice reste vraie pour une matrice à coefficients polynomiaux :
$$\begin{aligned} & (XI_n - A)\;{}^t\text{Com}(XI_n - A) \\[4pt] & \quad = \chi_A(X)\,I_n. \end{aligned}$$
2. Les coefficients de $\,{}^t\text{Com}(XI_n - A)$ sont des déterminants de taille $n - 1$, donc des polynômes de degré au plus $n - 1$. On range par puissances : $\,{}^t\text{Com}(XI_n - A) = B_0 + XB_1 + \dots + X^{n-1}B_{n-1}$, où les $B_k$ sont des matrices à coefficients dans $\mathbb{K}$.
3. On développe et on identifie les coefficients de chaque puissance de $X$ :
$$\begin{aligned} -AB_0 & = c_0I_n, \\ B_{k-1} - AB_k & = c_kI_n \ \ (1 \le k < n), \\ B_{n-1} & = c_nI_n. \end{aligned}$$
4. On multiplie à gauche la ligne d'indice $k$ par $A^k$ :
$$\begin{aligned} c_0I_n & = -AB_0, \\ c_kA^k & = A^kB_{k-1} - A^{k+1}B_k, \\ c_nA^n & = A^nB_{n-1}. \end{aligned}$$
5. On additionne tout. Le membre de gauche est $\chi_A(A)$. À droite, chaque terme $A^{k+1}B_k$ apparaît une fois avec $+$ et une fois avec $-$ : la somme vaut $0$.
:::

:::attention La fausse démonstration
« $\chi_A(A) = \det(A I_n - A) = \det(0) = 0$ » n'a pas de sens. $\chi_A(A)$ est une **matrice**, alors qu'un déterminant est un **nombre**. Il faut développer $\chi_A$, puis remplacer $X$ par $A$.
:::

:::exemple Un inverse sans pivot
Pour $A = \begin{pmatrix} 2 & 1 \\ 3 & 4 \end{pmatrix}$ : $\chi_A = X^2 - 6X + 5$. Donc $A^2 - 6A + 5I_2 = 0$.

On isole $I_2$ : $A(6I_2 - A) = 5I_2$. Ainsi
$$A^{-1} = \frac{1}{5}(6I_2 - A) = \frac{1}{5}\begin{pmatrix} 4 & -1 \\ -3 & 2 \end{pmatrix}.$$
:::

:::question Pour $A \in \mathcal{M}_n(\mathbb{K})$, a-t-on toujours $\pi_A = \chi_A$ ?
Non. Pour $I_n$ : $\pi = X - 1$ et $\chi = (X - 1)^n$. On sait seulement que $\pi_A$ divise $\chi_A$ et que les deux ont les mêmes racines.
:::`
      },
      {
        title: r`7. Couper l'espace : les sous-espaces caractéristiques`,
        content: r`Quand $u$ n'est pas diagonalisable, les sous-espaces propres sont trop petits pour remplir $E$. On les agrandit juste assez.

:::definition
On suppose $\chi_u = (X - \lambda_1)^{m_1} \cdots (X - \lambda_p)^{m_p}$, avec des $\lambda_i$ distincts. Le **sous-espace caractéristique** associé à $\lambda_i$ est
$$N_i = \text{Ker}\,(u - \lambda_i\,\text{Id}_E)^{m_i}.$$
:::

:::theoreme
$E = N_1 \oplus \dots \oplus N_p$. Chaque $N_i$ est stable par $u$, contient $E_{\lambda_i}$, et $\dim N_i = m_i$.
:::

:::demonstration
1. Les polynômes $(X - \lambda_i)^{m_i}$ sont deux à deux premiers entre eux et $\chi_u(u) = 0$. Le lemme des noyaux donne la somme directe.
2. $N_i$ est le noyau d'un polynôme en $u$, donc il est stable par $u$.
3. Sur $N_i$, l'endomorphisme $u - \lambda_i\,\text{Id}$ est nilpotent. Le polynôme caractéristique de $u$ restreint à $N_i$ est donc $(X - \lambda_i)^{\dim N_i}$.
4. Dans une base adaptée à la somme directe, la matrice de $u$ est diagonale par blocs. Donc $\chi_u$ est le produit des $(X - \lambda_i)^{\dim N_i}$. En comparant avec la définition, $\dim N_i = m_i$.
:::

Dans une base bien choisie de chaque $N_i$, on obtient un bloc triangulaire par valeur propre :

<svg class="geo-svg-figure" viewBox="0 0 420 225" width="420" height="225" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Matrice de taille 5 formée de deux blocs diagonaux. Le premier, de taille 3, correspond à une base de N1 : il est triangulaire supérieur, avec trois fois lambda 1 sur la diagonale. Le second, de taille 2, correspond à une base de N2 : triangulaire supérieur, avec deux fois lambda 2. Tous les autres coefficients sont nuls." xmlns="http://www.w3.org/2000/svg"><rect x="120" y="38" width="102" height="102" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.13" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><rect x="222" y="140" width="68" height="68" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.13" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><rect x="120" y="38" width="170" height="170" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="137" y="60" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">λ₁</text><text x="171" y="60" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">∗</text><text x="205" y="60" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">∗</text><text x="137" y="94" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="171" y="94" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">λ₁</text><text x="205" y="94" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">∗</text><text x="137" y="128" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="171" y="128" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="205" y="128" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">λ₁</text><text x="239" y="162" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">λ₂</text><text x="273" y="162" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">∗</text><text x="239" y="196" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="273" y="196" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">λ₂</text><text x="256" y="96" font-family="system-ui, sans-serif" font-size="20" fill="var(--text-muted, #64748b)" text-anchor="middle">0</text><text x="171" y="181" font-family="system-ui, sans-serif" font-size="20" fill="var(--text-muted, #64748b)" text-anchor="middle">0</text><text x="171" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">base de N₁</text><text x="256" y="26" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">de N₂</text><text x="108" y="94" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="end">taille m₁ = 3</text><text x="302" y="179" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">taille m₂ = 2</text></svg>

:::exemple
Pour $B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ : $\chi_B = (X - 2)^2(X - 3)$.

$(B - 2I_3)^2 = \text{diag}(0, 0, 1)$, donc $N_1 = \text{Vect}(e_1, e_2)$, de dimension $2$. Le sous-espace propre $E_2 = \text{Vect}(e_1)$ est plus petit. Enfin $N_2 = E_3 = \text{Vect}(e_3)$.
:::`
      },
      {
        title: r`8. La décomposition de Dunford et l'exponentielle`,
        content: r`:::idee
On écrit $u$ comme la somme d'une partie diagonalisable, facile à élever à la puissance $k$, et d'une partie nilpotente, dont les puissances finissent par s'annuler.
:::

:::theoreme Dunford
Si $\chi_u$ est scindé, il existe un **unique** couple $(d, n)$ d'endomorphismes tel que :
• $u = d + n$ ;
• $d$ est diagonalisable et $n$ est nilpotent ;
• $d \circ n = n \circ d$.

De plus, $d$ et $n$ sont des polynômes en $u$.
:::

:::demonstration
1. **Existence.** On définit $d$ par $d(x) = \lambda_ix$ pour $x \in N_i$. Il est diagonalisable. On pose $n = u - d$.
2. Sur chaque $N_i$, on a $n = u - \lambda_i\,\text{Id}$, dont la puissance $m_i$ est nulle. Donc $n$ est nilpotent. De plus, $d$ commute avec $u$ sur chaque $N_i$, donc aussi avec $n$.
3. Soit $p_i$ la projection sur $N_i$ parallèlement aux autres. C'est un polynôme en $u$ (remarque de la partie 3). Donc $d = \sum \lambda_ip_i$ et $n = u - d$ aussi.
4. **Unicité.** Soit $(d', n')$ un autre couple. Alors $d'$ et $n'$ commutent avec $u = d' + n'$, donc avec $d$ et $n$, qui sont des polynômes en $u$.
5. On a $d - d' = n' - n$. À gauche, $d$ et $d'$ se diagonalisent dans une même base (partie 4) : $d - d'$ est diagonalisable. À droite, $n$ et $n'$ commutent : par la formule du binôme, $n' - n$ est nilpotent.
6. Un endomorphisme diagonalisable et nilpotent est nul. Donc $d = d'$ et $n = n'$.
:::

:::contre-exemple « Diagonale plus triangulaire » ne suffit pas
$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} + \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas la décomposition de Dunford : les deux matrices ne commutent pas. Cette matrice a deux valeurs propres distinctes, elle est diagonalisable. Sa décomposition est donc $D = A$ et $N = 0$.
:::

:::propriete Puissances
Si $A = D + N$ avec $DN = ND$ et $N^s = 0$, la formule du binôme s'arrête vite :
$$A^k = \sum_{j=0}^{s-1} \binom{k}{j} D^{k-j}N^j \ \ (k \ge s - 1).$$
:::

:::definition Exponentielle de matrice
$$\begin{aligned} \exp(A) & = I_n + A + \frac{A^2}{2!} + \frac{A^3}{3!} + \dots \\[4pt] & = \sum_{k=0}^{+\infty} \frac{A^k}{k!}. \end{aligned}$$
Cette série converge pour toute matrice $A$ (chapitre L2-EDO, où elle sert à résoudre $X' = AX$).
:::

:::propriete
• Si $AB = BA$, alors $\exp(A + B) = \exp(A)\exp(B)$.
• Si $D = \text{diag}(\lambda_1, \dots, \lambda_n)$, alors $\exp(D) = \text{diag}(e^{\lambda_1}, \dots, e^{\lambda_n})$.
• Si $N^s = 0$, la somme qui définit $\exp(N)$ est finie : elle s'arrête à $k = s - 1$.
:::

:::exemple
$A = \begin{pmatrix} 3 & 2 \\ 0 & 3 \end{pmatrix} = 3I_2 + N$ avec $N = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ et $N^2 = 0$. Les deux matrices commutent. Donc
$$\begin{aligned} A^k & = 3^kI_2 + k\,3^{k-1}N \\[4pt] & = \begin{pmatrix} 3^k & 2k\,3^{k-1} \\ 0 & 3^k \end{pmatrix}, \end{aligned}$$
$$\begin{aligned} \exp(tA) & = e^{3t}(I_2 + tN) \\[4pt] & = \begin{pmatrix} e^{3t} & 2te^{3t} \\ 0 & e^{3t} \end{pmatrix}. \end{aligned}$$
:::

:::question Quelle est la décomposition de Dunford d'une matrice diagonalisable ? Et d'une matrice nilpotente ?
Si $A$ est diagonalisable : $D = A$ et $N = 0$. Si $A$ est nilpotente : $D = 0$ et $N = A$. Ces couples vérifient les conditions, et la décomposition est unique.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Calculer $A^k$ par division euclidienne`,
        example: r`Calculer $A^k$ pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ et $k \in \mathbb{N}$.`,
        steps: [
          r`**Polynôme annulateur.** $\chi_A = X^2 - 2X - 3 = (X - 3)(X + 1)$ annule $A$ d'après Cayley-Hamilton.`,
          r`**Division euclidienne.** $X^k = Q(X)\,\chi_A(X) + aX + b$ : le reste est de degré au plus $1$.`,
          r`**Trouver $a$ et $b$** en remplaçant $X$ par les racines : $3^k = 3a + b$ et $(-1)^k = -a + b$. Donc $a = \dfrac{3^k - (-1)^k}{4}$ et $b = \dfrac{3^k + 3(-1)^k}{4}$.`,
          r`**Remplacer $X$ par $A$.** Comme $\chi_A(A) = 0$, il reste $A^k = aA + bI_2 = \dfrac{1}{2}\begin{pmatrix} 3^k + (-1)^k & 3^k - (-1)^k \\ 3^k - (-1)^k & 3^k + (-1)^k \end{pmatrix}$.`,
          r`**Contrôle.** Pour $k = 0$, on trouve $I_2$ ; pour $k = 1$, on retrouve $A$.`,
          r`**Si $\chi_A$ a une racine double $\lambda$**, la seconde équation s'obtient en dérivant l'égalité de la division, puis en remplaçant $X$ par $\lambda$ : $k\lambda^{k-1} = a$.`
        ]
      },
      {
        title: 'Méthode : Trouver le polynôme minimal d\'une matrice',
        example: r`Déterminer $\pi_A$ et $\pi_B$ pour $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$.`,
        steps: [
          r`**Polynôme caractéristique.** $\chi_A = (X - 1)^2(X - 4)$ et $\chi_B = (X - 2)^2(X - 3)$.`,
          r`**Liste des candidats.** $\pi$ divise $\chi$ et a les mêmes racines. Pour $A$ : $(X - 1)(X - 4)$ ou $(X - 1)^2(X - 4)$. Pour $B$ : $(X - 2)(X - 3)$ ou $(X - 2)^2(X - 3)$.`,
          r`**Tester le plus petit pour $A$.** $A - I_3$ est la matrice $J$ dont tous les coefficients valent $1$, et $J^2 = 3J$. Donc $(A - I_3)(A - 4I_3) = J(J - 3I_3) = 0$, et $\pi_A = (X - 1)(X - 4)$.`,
          r`**Tester le plus petit pour $B$.** $(B - 2I_3)(B - 3I_3) = \begin{pmatrix} 0 & -1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \neq 0$. Donc $\pi_B = (X - 2)^2(X - 3)$.`,
          r`**Conclusion.** $\pi_A$ est scindé à racines simples : $A$ est diagonalisable. $\pi_B$ a une racine double : $B$ ne l'est pas.`
        ]
      },
      {
        title: 'Méthode : Trigonaliser une matrice de taille 3 pas à pas',
        example: r`Trigonaliser $A = \begin{pmatrix} 3 & -2 & 1 \\ 1 & 0 & 1 \\ 1 & -1 & 2 \end{pmatrix}$.`,
        steps: [
          r`**Polynôme caractéristique.** On trouve $\chi_A = (X - 2)^2(X - 1)$. Contrôle : la trace vaut $5 = 2 + 2 + 1$ et le déterminant $4 = 2 \times 2 \times 1$. Il est scindé, donc $A$ est trigonalisable.`,
          r`**Sous-espace $E_2$.** $(A - 2I_3)X = 0$ équivaut à $x - 2y + z = 0$ et $x - y = 0$, soit $x = y = z$. C'est la droite engendrée par $f_1 = (1, 1, 1)$ : $A$ n'est pas diagonalisable.`,
          r`**Sous-espace $E_1$.** $(A - I_3)X = 0$ équivaut à $2x - 2y + z = 0$ et $x - y + z = 0$, soit $z = 0$ et $x = y$. On prend $f_3 = (1, 1, 0)$.`,
          r`**Le vecteur manquant.** On cherche $f_2$ tel que $Af_2 = 2f_2 + f_1$, c'est-à-dire $(A - 2I_3)f_2 = f_1$ : $x - 2y + z = 1$ et $x - y = 1$. On choisit $f_2 = (1, 0, 0)$.`,
          r`**Conclusion.** La famille $(f_1, f_2, f_3)$ est une base, et $A = PTP^{-1}$ avec $P = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$ et $T = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.`,
          r`**Contrôle.** $Af_2$ est la première colonne de $A$ : $(3, 1, 1) = (1, 1, 1) + 2(1, 0, 0)$.`
        ]
      },
      {
        title: 'Méthode : Décomposition de Dunford et exponentielle',
        example: r`Trouver la décomposition de Dunford de $A = \begin{pmatrix} 3 & -2 & 1 \\ 1 & 0 & 1 \\ 1 & -1 & 2 \end{pmatrix}$, puis $A^k$ et $\exp(tA)$.`,
        steps: [
          r`**Partir d'une base adaptée.** Avec la base $(f_1, f_2, f_3)$ de la méthode précédente, $f_1$ et $f_2$ engendrent $N_2 = \text{Ker}(A - 2I_3)^2$ et $f_3$ engendre $E_1$.`,
          r`**Partie nilpotente.** $N$ vaut $A - 2I_3$ sur $f_1$ et $f_2$, et $0$ sur $f_3$ : $Nf_1 = 0$, $Nf_2 = f_1$, $Nf_3 = 0$. Or $f_2 = e_1$, $f_3 = e_1 + e_2$ et $f_1 = e_1 + e_2 + e_3$. Donc $Ne_1 = f_1$, $Ne_2 = -f_1$ et $Ne_3 = 0$.`,
          r`**Écrire $N$ et $D$.** $N = \begin{pmatrix} 1 & -1 & 0 \\ 1 & -1 & 0 \\ 1 & -1 & 0 \end{pmatrix}$ et $D = A - N = \begin{pmatrix} 2 & -1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \end{pmatrix}$.`,
          r`**Contrôle.** $N^2 = 0$ et $DN = ND = 2N$. De plus $(D - I_3)(D - 2I_3) = 0$ : $D$ est diagonalisable.`,
          r`**Puissances.** $\Pi = D - I_3$ est la projection sur $N_2$, donc $D^k = I_3 + (2^k - 1)\Pi$. Ainsi $A^k = D^k + kD^{k-1}N = I_3 + (2^k - 1)\Pi + k\,2^{k-1}N$. Pour $k = 1$, on retrouve $I_3 + \Pi + N = A$.`,
          r`**Exponentielle.** De même, $\exp(tA) = e^tI_3 + (e^{2t} - e^t)\Pi + te^{2t}N$. Pour $t = 0$, on trouve bien $I_3$.`
        ]
      }
    ],
    traps: [
      r`$\chi_A(A) = \det(AI_n - A) = 0$ n'est pas une démonstration : $\chi_A(A)$ est une matrice, pas un déterminant.`,
      r`Dans $P(A)$, le terme constant est multiplié par $I_n$ : $A^2 + 1$ n'a pas de sens, il faut écrire $A^2 + I_n$.`,
      r`Une racine d'un polynôme annulateur n'est pas forcément une valeur propre. Seules les racines du polynôme **minimal** le sont toutes.`,
      r`« Annule un polynôme scindé » ne suffit pas pour diagonaliser : il faut des racines **simples**.`,
      r`Trigonalisable ne veut pas dire diagonalisable : $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est triangulaire et n'est pas diagonalisable.`,
      r`Dans Dunford, il faut **vérifier que $D$ et $N$ commutent**. La diagonale d'une matrice triangulaire n'est pas toujours la partie $D$.`,
      r`$\exp(A + B) = \exp(A)\exp(B)$ et la formule du binôme supposent $AB = BA$.`
    ],
    recap: [
      r`Si $P(u) = 0$, les valeurs propres de $u$ sont parmi les racines de $P$.`,
      r`$P(u) = 0$ si et seulement si $\pi_u$ divise $P$ ; les racines de $\pi_u$ sont exactement les valeurs propres.`,
      r`Lemme des noyaux : si $P_1$ et $P_2$ sont premiers entre eux, $\text{Ker}\,(P_1P_2)(u) = \text{Ker}\,P_1(u) \oplus \text{Ker}\,P_2(u)$.`,
      r`$u$ est diagonalisable si et seulement s'il annule un polynôme scindé à racines simples.`,
      r`$u$ est trigonalisable si et seulement si $\chi_u$ est scindé ; c'est toujours vrai sur $\mathbb{C}$.`,
      r`Cayley-Hamilton : $\chi_A(A) = 0$, donc $\pi_A$ divise $\chi_A$.`,
      r`$N_i = \text{Ker}\,(u - \lambda_i\,\text{Id})^{m_i}$ est de dimension $m_i$, et $E$ est la somme directe des $N_i$.`,
      r`Dunford : $u = d + n$ de façon unique, avec $d$ diagonalisable, $n$ nilpotent et $d \circ n = n \circ d$.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de Cayley-Hamilton.`, a: r`Toute matrice carrée annule son polynôme caractéristique : $\chi_A(A) = 0$.` },
      { q: r`Quelle est l'idée d'une preuve correcte de Cayley-Hamilton ?`, a: r`Écrire $\,{}^t\text{Com}(XI_n - A) = \sum X^kB_k$, identifier les coefficients dans la formule de la comatrice, multiplier la relation d'indice $k$ par $A^k$, puis additionner : la somme est télescopique.` },
      { q: r`Quel critère de diagonalisabilité utilise le polynôme minimal ?`, a: r`$u$ est diagonalisable si et seulement si $\pi_u$ est scindé à racines simples ; il suffit que $u$ annule un tel polynôme.` },
      { q: r`Énoncer le lemme des noyaux.`, a: r`Si $P_1, \dots, P_k$ sont deux à deux premiers entre eux, $\text{Ker}\,(P_1 \cdots P_k)(u) = \bigoplus_i \text{Ker}\,P_i(u)$.` },
      { q: r`Quand un endomorphisme est-il trigonalisable ?`, a: r`Si et seulement si son polynôme caractéristique est scindé ; toujours sur $\mathbb{C}$.` },
      { q: r`Que dit la décomposition de Dunford ?`, a: r`Si $\chi_u$ est scindé : $u = d + n$ de façon unique, avec $d$ diagonalisable, $n$ nilpotent et $d \circ n = n \circ d$. De plus $d$ et $n$ sont des polynômes en $u$.` },
      { q: r`Quand peut-on diagonaliser deux endomorphismes dans une même base ?`, a: r`Quand ils sont tous les deux diagonalisables et qu'ils commutent.` },
      { q: r`Comment reconnaître un endomorphisme nilpotent sur son polynôme caractéristique ?`, a: r`$\chi_u = X^n$. Alors $u^n = 0$.` }
    ]
  };
})();
