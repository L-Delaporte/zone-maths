/**
 * Cours L2-DET : déterminants. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-DET'] = {
    title: r`L2-DET : Déterminants, formes multilinéaires alternées et comatrice`,
    domain: 'Algèbre Linéaire',
    intro: r`Ces trois vecteurs forment-ils une base ? Cette matrice est-elle inversible ? Ce système a-t-il une seule solution ? C'est toujours la même question, et un seul nombre y répond : le **déterminant**. S'il est différent de $0$, la réponse est oui.

**La question du chapitre :** comment définir ce nombre pour une matrice de taille $n$, et surtout comment le calculer sans trop d'efforts ?`,
    prerequis: [
      { id: 'L1-MAT', pour: 'produit de matrices, pivot de Gauss, inverse' },
      { id: 'L1-EV1', pour: 'familles libres et bases en dimension finie' },
      { id: 'L1-APP', pour: 'matrice d\'une application linéaire' }
    ],
    objectives: [
      r`Calculer la signature d'une permutation.`,
      r`Définir le déterminant comme l'unique forme $n$-linéaire alternée qui vaut $1$ sur une base donnée.`,
      r`Calculer un déterminant par opérations élémentaires ou par développement.`,
      r`Démontrer que $\det(AB) = \det(A)\det(B)$ et en déduire quand une matrice est inversible.`,
      r`Inverser une matrice avec la comatrice et résoudre un système avec les formules de Cramer.`,
      r`Reconnaître et utiliser un déterminant de Vandermonde.`
    ],
    keyPoints: [
      {
        title: r`1. En dimension 2, le déterminant est une aire signée`,
        content: r`:::idee
Deux vecteurs $u$ et $v$ du plan dessinent un parallélogramme. Son aire est nulle exactement quand les vecteurs sont colinéaires. Cette aire permet donc de tester si $(u, v)$ est une base.
:::

:::definition En dimension 2
Pour $u = (a, c)$ et $v = (b, d)$ dans $\mathbb{R}^2$ :
$$\det(u, v) = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc.$$
Les vecteurs sont écrits **en colonnes**.
:::

La valeur absolue de $\det(u, v)$ est l'aire du parallélogramme. Le signe indique le sens dans lequel on tourne pour aller du premier vecteur au second.

<svg class="geo-svg-figure" viewBox="0 0 430 195" width="430" height="195" style="width:100%; max-width:430px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux fois le même parallélogramme, d'aire 5, construit sur les vecteurs (3, 1) et (1, 2). À gauche, u = (3, 1) est le premier vecteur et v = (1, 2) le second : on tourne dans le sens direct du premier au second, et det(u, v) = 5. À droite, v est pris en premier : on tourne dans le sens indirect, et det(v, u) = -5." xmlns="http://www.w3.org/2000/svg"><defs><marker id="det-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="det-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker><marker id="det-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker></defs><path d="M35,150 L161,108 L203,24 L77,66 z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-linejoin="round"/><line x1="35" y1="150" x2="161" y2="108" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#det-b)"/><line x1="35" y1="150" x2="77" y2="66" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#det-r)"/><text x="171" y="126" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">u</text><text x="63" y="68" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">v</text><text x="103" y="182" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">det(u, v) = 5</text><path d="M77.7,132.9 A46,46 0 0 0 59.6,111.1" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.6" marker-end="url(#det-m)"/><path d="M250,150 L376,108 L418,24 L292,66 z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-linejoin="round"/><line x1="250" y1="150" x2="376" y2="108" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#det-b)"/><line x1="250" y1="150" x2="292" y2="66" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#det-r)"/><text x="386" y="126" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">u</text><text x="278" y="68" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">v</text><text x="318" y="182" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">det(v, u) = −5</text><path d="M274.6,111.1 A46,46 0 0 1 292.7,132.9" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.6" marker-end="url(#det-m)"/></svg>

:::exemple
Pour $u = (3, 1)$ et $v = (1, 2)$, $\det(u, v)$ vaut
$$\begin{vmatrix} 3 & 1 \\ 1 & 2 \end{vmatrix} = 3 \times 2 - 1 \times 1 = 5.$$
En échangeant les vecteurs, on obtient $\det(v, u) = 1 \times 1 - 2 \times 3 = -5$. L'aire est la même, le sens a changé.
:::

Trois règles se vérifient sur la formule $ad - bc$. Elles serviront à définir le déterminant en toute dimension.

• Le déterminant est **linéaire** par rapport à chaque vecteur : si on double $u$, on double l'aire.
• Il est **nul** si les deux vecteurs sont égaux : le parallélogramme est aplati.
• Il vaut **1** pour la base canonique : c'est l'aire du carré unité.

:::question On remplace $v$ par $v + 10\,u$. Que devient $\det(u, v)$ ?
Rien ne change : $\det(u, v + 10u) = \det(u, v) + 10\det(u, u) = \det(u, v) + 0$. Le parallélogramme est déformé, mais il garde la même base et la même hauteur.
:::`
      },
      {
        title: r`2. Les permutations et leur signature`,
        content: r`En dimension $n$, il faudra savoir quel signe apparaît quand on change l'ordre des vecteurs. C'est le rôle de la signature.

:::definition Permutation
Une **permutation** de $\{1, \dots, n\}$ est une bijection $\sigma$ de cet ensemble dans lui-même. On la note par la liste de ses images : $(\sigma(1), \sigma(2), \dots, \sigma(n))$. L'ensemble des permutations est noté $\mathfrak{S}_n$. Il a $n!$ éléments.

Une **transposition** échange deux éléments et laisse les autres fixes.
:::

:::definition Signature
Une **inversion** de $\sigma$ est un couple $i < j$ tel que $\sigma(i) > \sigma(j)$ : deux nombres rangés dans le mauvais ordre dans la liste.

La **signature** de $\sigma$ est $\varepsilon(\sigma) = (-1)^{I}$, où $I$ est le nombre d'inversions. Elle vaut $1$ ou $-1$.
:::

:::exemple
Pour la permutation de liste $(2, 3, 1)$, les paires mal rangées sont $2$ avant $1$ et $3$ avant $1$. Il y a deux inversions, donc $\varepsilon = (-1)^2 = 1$.

Pour la transposition de liste $(2, 1, 3)$, il y a une seule inversion, donc $\varepsilon = -1$.
:::

:::theoreme
• Pour toutes permutations : $\varepsilon(\sigma \circ \tau) = \varepsilon(\sigma)\,\varepsilon(\tau)$.
• Toute transposition a pour signature $-1$.

Donc si $\sigma$ est un produit de $k$ transpositions, $\varepsilon(\sigma) = (-1)^k$.
:::

:::demonstration
1. On pose $q(\sigma) = \displaystyle\prod_{i < j} \frac{\sigma(j) - \sigma(i)}{j - i}$. Aux signes près, le numérateur et le dénominateur contiennent les mêmes différences. Donc $q(\sigma) = \pm 1$.
2. Un facteur est négatif exactement quand $(i, j)$ est une inversion. Donc $q(\sigma) = \varepsilon(\sigma)$.
3. Pour un produit, on intercale $\tau(j) - \tau(i)$ dans chaque facteur :
$$\begin{aligned} \varepsilon(\sigma \circ \tau) = {} & \prod_{i < j} \frac{\sigma(\tau(j)) - \sigma(\tau(i))}{\tau(j) - \tau(i)} \\[4pt] & \times \prod_{i < j} \frac{\tau(j) - \tau(i)}{j - i}. \end{aligned}$$
4. Le second produit est $\varepsilon(\tau)$. Dans le premier, chaque quotient ne change pas si on échange $i$ et $j$, et la paire $\{\tau(i), \tau(j)\}$ décrit toutes les paires une seule fois. Ce produit vaut donc $\varepsilon(\sigma)$.
5. Soit la transposition qui échange $k < l$. Ses inversions sont $(k, l)$, puis $(k, m)$ et $(m, l)$ pour chaque $m$ strictement entre $k$ et $l$. Leur nombre $1 + 2(l - k - 1)$ est impair : la signature est $-1$.
:::

:::question Un cycle envoie $1$ sur $2$, $2$ sur $3$, …, $p - 1$ sur $p$, et $p$ sur $1$. Quelle est sa signature ?
La liste des images est $(2, 3, \dots, p, 1)$. Le nombre $1$, placé en dernier, forme une inversion avec chacun des $p - 1$ nombres qui le précèdent, et il n'y en a pas d'autre. Donc $\varepsilon = (-1)^{p-1}$.
:::`
      },
      {
        title: r`3. Définition du déterminant en dimension n`,
        content: r`Soit $E$ un espace vectoriel de dimension $n$ sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, et $\mathcal{B} = (e_1, \dots, e_n)$ une base de $E$. On reprend les trois règles de la partie 1.

:::definition Forme $n$-linéaire alternée
Une application $\varphi : E^n \to \mathbb{K}$ est une **forme $n$-linéaire alternée** si :
• elle est linéaire par rapport à **chacun** de ses $n$ vecteurs, les autres étant fixés ;
• elle est nulle dès que **deux** des vecteurs sont égaux.
:::

:::propriete Échanger deux vecteurs change le signe
Si $\varphi$ est alternée, échanger deux vecteurs multiplie $\varphi$ par $-1$. Plus généralement, pour toute permutation $\sigma$ :
$$\begin{aligned} & \varphi(x_{\sigma(1)}, \dots, x_{\sigma(n)}) \\[4pt] & \quad = \varepsilon(\sigma)\,\varphi(x_1, \dots, x_n). \end{aligned}$$
De plus, $\varphi$ est nulle sur toute famille **liée**.
:::

:::demonstration
1. On montre seulement les deux places échangées. Comme $\varphi$ est alternée, $\varphi(x + y, x + y) = 0$.
2. On développe : $\varphi(x, x) + \varphi(x, y) + \varphi(y, x) + \varphi(y, y) = 0$. Le premier et le dernier terme sont nuls. Donc $\varphi(y, x) = -\varphi(x, y)$.
3. Toute permutation est un produit de transpositions (on peut trier une liste par échanges successifs). Chaque échange donne un facteur $-1$ : le facteur total est $\varepsilon(\sigma)$.
4. Si un vecteur est combinaison linéaire des autres, on développe par rapport à lui. Chaque terme contient deux vecteurs égaux, donc tout est nul.
:::

:::theoreme Existence et unicité du déterminant
Il existe une **unique** forme $n$-linéaire alternée qui vaut $1$ sur la base $\mathcal{B}$. On la note $\det_{\mathcal{B}}$.

Toute autre forme $n$-linéaire alternée $\varphi$ lui est proportionnelle : $\varphi = \varphi(e_1, \dots, e_n)\,\det_{\mathcal{B}}$.
:::

:::demonstration On trouve la formule en même temps
1. On écrit $x_j = \sum_i a_{ij}\,e_i$ et on développe $\varphi(x_1, \dots, x_n)$ par linéarité. On obtient des termes
$$a_{i_1 1}\,a_{i_2 2} \cdots a_{i_n n}\;\varphi(e_{i_1}, \dots, e_{i_n}).$$
2. Si deux indices $i_k$ sont égaux, le terme est nul. Il reste les cas où $j \mapsto i_j$ est une permutation $\sigma$.
3. Alors $\varphi(e_{\sigma(1)}, \dots, e_{\sigma(n)}) = \varepsilon(\sigma)\,\varphi(e_1, \dots, e_n)$. Donc
$$\begin{aligned} & \varphi(x_1, \dots, x_n) \\[4pt] & = \varphi(e_1, \dots, e_n) \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{j=1}^n a_{\sigma(j)\,j}. \end{aligned}$$
Cela prouve l'unicité et la proportionnalité.
4. **Existence.** On note $D$ la somme ci-dessus. Elle est linéaire en chaque $x_j$, et elle vaut $1$ sur $\mathcal{B}$ (seule l'identité donne un terme non nul).
5. $D$ est alternée. Si $x_k = x_l$, on note $\tau$ la transposition de $k$ et $l$. Les termes de $\sigma$ et de $\sigma \circ \tau$ ont le même produit et des signes opposés. La somme est donc nulle.
:::

:::definition Déterminant d'une matrice
Le déterminant de $A = (a_{ij}) \in \mathcal{M}_n(\mathbb{K})$ est celui de ses colonnes dans la base canonique de $\mathbb{K}^n$. La **formule de Leibniz** est
$$\det(A) = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{j=1}^n a_{\sigma(j)\,j}.$$
:::

:::exemple Taille 3 : règle de Sarrus
Il y a $3! = 6$ permutations. Trois ont pour signature $1$ et trois ont pour signature $-1$. Donc $\det(A)$ est égal à
$$\begin{aligned} & a_{11}a_{22}a_{33} + a_{21}a_{32}a_{13} + a_{31}a_{12}a_{23} \\ & - a_{31}a_{22}a_{13} - a_{11}a_{32}a_{23} - a_{21}a_{12}a_{33}. \end{aligned}$$
Pour $\begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 2 & 0 & 1 \end{pmatrix}$ : $1 + 0 + 12 - 0 - 0 - 0 = 13$.
:::

:::attention
La formule de Leibniz a $n!$ termes : déjà $24$ pour $n = 4$, et plus de trois millions pour $n = 10$. Elle sert dans les démonstrations, pas dans les calculs.
:::`
      },
      {
        title: r`4. Calculer avec les lignes et les colonnes`,
        content: r`En pratique, on transforme la matrice pour y faire apparaître des zéros. Il suffit de savoir comment chaque opération agit sur le déterminant.

:::propriete Effet des opérations sur les colonnes
| Opération | Effet sur le déterminant |
|:---|:---|
| échanger deux colonnes | multiplié par $-1$ |
| multiplier **une** colonne par $\lambda$ | multiplié par $\lambda$ |
| $C_i \leftarrow C_i + \beta C_j$ avec $j \neq i$ | inchangé |
:::

:::theoreme Transposée
$\det(\,{}^tA) = \det(A)$. Donc tout ce qui est vrai pour les colonnes est vrai pour les **lignes**.
:::

:::demonstration
Les opérations sur les colonnes viennent directement de la définition : la dernière utilise $\det(\dots, C_j, \dots, C_j, \dots) = 0$.

Pour la transposée :
1. $\det(\,{}^tA) = \sum_\sigma \varepsilon(\sigma) \prod_j a_{j\,\sigma(j)}$.
2. On range les facteurs selon $i = \sigma(j)$, c'est-à-dire $j = \sigma^{-1}(i)$. Le produit devient $\prod_i a_{\sigma^{-1}(i)\,i}$.
3. $\varepsilon(\sigma^{-1}) = \varepsilon(\sigma)$, et $\sigma^{-1}$ décrit $\mathfrak{S}_n$ en même temps que $\sigma$. On retrouve la formule de $\det(A)$.
:::

:::propriete Matrice triangulaire
Le déterminant d'une matrice triangulaire est le **produit de ses coefficients diagonaux**.
:::

:::demonstration
Si $A$ est triangulaire supérieure, $a_{ij} = 0$ dès que $i > j$. Un terme de la formule de Leibniz n'est non nul que si $\sigma(j) \le j$ pour tout $j$. Cela impose $\sigma(1) = 1$, puis $\sigma(2) = 2$, et ainsi de suite : $\sigma$ est l'identité.
:::

:::exemple Le pivot de Gauss donne le déterminant
$$\begin{aligned} \begin{vmatrix} 0 & 2 & 1 \\ 1 & 1 & 1 \\ 2 & 4 & 1 \end{vmatrix} & = -\begin{vmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 2 & 4 & 1 \end{vmatrix} \\[4pt] & = -\begin{vmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 2 & -1 \end{vmatrix} \\[4pt] & = -\begin{vmatrix} 1 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & -2 \end{vmatrix} \end{aligned}$$
On a fait $L_1 \leftrightarrow L_2$, puis $L_3 \leftarrow L_3 - 2L_1$, puis $L_3 \leftarrow L_3 - L_2$. Le résultat est $-(1 \times 2 \times (-2)) = 4$.
:::

:::question $A$ est de taille $3$ et $\det(A) = 5$. Que vaut $\det(2A)$ ?
Multiplier $A$ par $2$ multiplie **chacune** des trois colonnes par $2$. Donc $\det(2A) = 2^3 \times 5 = 40$. En taille $n$ : $\det(\lambda A) = \lambda^n \det(A)$.
:::`
      },
      {
        title: r`5. Déterminant d'un produit et matrices inversibles`,
        content: r`:::theoreme Multiplicativité
Pour toutes $A, B \in \mathcal{M}_n(\mathbb{K})$ : $\quad \det(AB) = \det(A)\,\det(B)$.
:::

:::demonstration
1. On fixe $A$. Pour des colonnes $X_1, \dots, X_n$, on pose $\varphi(X_1, \dots, X_n) = \det(AX_1, \dots, AX_n)$.
2. $\varphi$ est $n$-linéaire, car $X \mapsto AX$ est linéaire. Elle est alternée : si $X_i = X_j$, alors $AX_i = AX_j$.
3. D'après le théorème de la partie 3, $\varphi = \varphi(E_1, \dots, E_n)\,\det$, où $(E_1, \dots, E_n)$ est la base canonique.
4. $AE_j$ est la $j$-ième colonne de $A$, donc $\varphi(E_1, \dots, E_n) = \det(A)$.
5. La $j$-ième colonne de $AB$ est $AB_j$, où $B_j$ est la $j$-ième colonne de $B$. Donc $\det(AB) = \varphi(B_1, \dots, B_n) = \det(A)\det(B)$.
:::

:::theoreme Le test d'inversibilité
Les affirmations suivantes sont équivalentes :
• $A$ est inversible ;
• $\det(A) \neq 0$ ;
• les colonnes de $A$ forment une base de $\mathbb{K}^n$.

Dans ce cas, $\det(A^{-1}) = \dfrac{1}{\det(A)}$.
:::

:::demonstration
Si $A$ est inversible, $\det(A)\det(A^{-1}) = \det(I_n) = 1$. Donc $\det(A) \neq 0$ et la formule en découle.

Si $A$ n'est pas inversible, ses colonnes sont liées, donc $\det(A) = 0$.
:::

:::propriete Déterminant d'un endomorphisme
Si $B = P^{-1}AP$, alors $\det(B) = \det(A)$. On peut donc définir $\det(u)$ comme le déterminant de la matrice de $u$ dans **n'importe quelle** base.
:::

:::exemple
Sur $\mathbb{R}_2[X]$, soit $u(P) = P + P'$. Alors $u(1) = 1$, $u(X) = X + 1$ et $u(X^2) = X^2 + 2X$. Dans la base $(1, X, X^2)$ :
$$\det(u) = \begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{vmatrix} = 1.$$
Donc $u$ est bijectif : pour tout polynôme $Q$, l'équation $P + P' = Q$ a une solution unique dans $\mathbb{R}_2[X]$.
:::

:::question A-t-on $\det(A + B) = \det(A) + \det(B)$ ?
Non. Avec $A = B = I_2$ : $\det(I_2 + I_2) = \det(2I_2) = 4$, alors que $\det(I_2) + \det(I_2) = 2$. Le déterminant est multiplicatif, il n'est pas additif.
:::`
      },
      {
        title: r`6. Développer selon une ligne ou une colonne ; la comatrice`,
        content: r`:::idee
Développer, c'est remplacer un déterminant de taille $n$ par des déterminants de taille $n - 1$. C'est rentable quand une ligne ou une colonne contient beaucoup de zéros.
:::

:::definition Mineurs, cofacteurs, comatrice
• Le **mineur** $\Delta_{ij}$ est le déterminant obtenu en supprimant la ligne $i$ et la colonne $j$ de $A$.
• Le **cofacteur** est $C_{ij} = (-1)^{i+j}\,\Delta_{ij}$. Les signes suivent un damier : $\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$.
• La **comatrice** est la matrice des cofacteurs : $\text{Com}(A) = (C_{ij})$.
:::

:::theoreme Développement
Selon la colonne $j$ : $\displaystyle\det(A) = \sum_{i=1}^n a_{ij}\,C_{ij}$. $\quad$ Selon la ligne $i$ : $\displaystyle\det(A) = \sum_{j=1}^n a_{ij}\,C_{ij}$.
:::

:::demonstration
1. La colonne $j$ est $\sum_i a_{ij}E_i$. Par linéarité, $\det(A) = \sum_i a_{ij}\,d_i$, où $d_i$ est le déterminant de $A$ avec $E_i$ à la place de la colonne $j$.
2. On amène cette colonne en première position par $j - 1$ échanges, puis la ligne $i$ en première position par $i - 1$ échanges. Le signe est $(-1)^{i+j-2} = (-1)^{i+j}$.
3. La première colonne est alors $(1, 0, \dots, 0)$. Dans la formule de Leibniz, il ne reste que les permutations telles que $\sigma(1) = 1$ : on obtient $\Delta_{ij}$.
4. Donc $d_i = (-1)^{i+j}\Delta_{ij} = C_{ij}$. Pour les lignes, on passe à la transposée.
:::

:::exemple On choisit la ligne qui a le plus de zéros
Dans $A = \begin{pmatrix} 2 & 5 & 1 \\ 0 & 3 & 0 \\ 4 & 7 & 6 \end{pmatrix}$, la ligne $2$ n'a qu'un coefficient non nul, en position $(2, 2)$, de signe $+$ :
$$\det(A) = 3 \begin{vmatrix} 2 & 1 \\ 4 & 6 \end{vmatrix} = 3 \times 8 = 24.$$
:::

:::theoreme Formule de la comatrice
$$\begin{aligned} A\;{}^t\text{Com}(A) & = \det(A)\,I_n, \\[4pt] \,{}^t\text{Com}(A)\;A & = \det(A)\,I_n. \end{aligned}$$
Donc si $\det(A) \neq 0$ : $\quad A^{-1} = \dfrac{1}{\det(A)}\;{}^t\text{Com}(A)$.
:::

:::demonstration de la seconde égalité
1. Le coefficient $(i, j)$ de $\,{}^t\text{Com}(A)\,A$ est $\sum_k C_{ki}\,a_{kj}$.
2. On note $A'$ la matrice $A$ dans laquelle on a remplacé la colonne $i$ par la colonne $j$. Les cofacteurs de la colonne $i$ ne dépendent pas de cette colonne : la somme est le développement de $\det(A')$ selon la colonne $i$.
3. Si $i = j$, alors $A' = A$ et on trouve $\det(A)$.
4. Si $i \neq j$, alors $A'$ a deux colonnes égales et on trouve $0$.

L'autre égalité se prouve de la même façon avec les lignes.
:::

:::exemple Taille 2
Si $ad - bc \neq 0$ : $\quad \begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.
:::

:::propriete Matrice triangulaire par blocs
Si $A$ et $C$ sont carrées : $\quad \det\begin{pmatrix} A & B \\ 0 & C \end{pmatrix} = \det(A)\,\det(C)$.
:::

:::demonstration
On vérifie par blocs que $\begin{pmatrix} A & B \\ 0 & C \end{pmatrix} = \begin{pmatrix} I & B \\ 0 & C \end{pmatrix}\begin{pmatrix} A & 0 \\ 0 & I \end{pmatrix}$. En développant selon les premières colonnes, le premier facteur a pour déterminant $\det(C)$. En développant selon les dernières, le second a pour déterminant $\det(A)$.
:::`
      },
      {
        title: r`7. Les formules de Cramer`,
        content: r`On cherche une formule directe pour les solutions d'un système de $n$ équations à $n$ inconnues.

:::theoreme Formules de Cramer
Soit $A$ inversible. La solution unique de $AX = B$ est donnée par
$$x_i = \frac{\det(A_i)}{\det(A)}, \qquad 1 \le i \le n,$$
où $A_i$ est la matrice $A$ dont la **colonne $i$** est remplacée par $B$.
:::

:::demonstration
1. Notons $C_1, \dots, C_n$ les colonnes de $A$. L'égalité $AX = B$ s'écrit $B = \sum_j x_j C_j$.
2. On remplace la colonne $i$ par cette somme et on développe par linéarité.
3. Le terme en $x_j$ avec $j \neq i$ contient deux fois la colonne $C_j$ : il est nul.
4. Il reste $\det(A_i) = x_i \det(A)$.
:::

:::exemple
Pour $\begin{cases} 2x + y = 5 \\ x + 3y = 10 \end{cases}$, le déterminant est $2 \times 3 - 1 \times 1 = 5 \neq 0$. Donc
$$\begin{aligned} x & = \frac{1}{5}\begin{vmatrix} 5 & 1 \\ 10 & 3 \end{vmatrix} = \frac{5}{5} = 1, \\[4pt] y & = \frac{1}{5}\begin{vmatrix} 2 & 5 \\ 1 & 10 \end{vmatrix} = \frac{15}{5} = 3. \end{aligned}$$
Contrôle : $2 + 3 = 5$ et $1 + 9 = 10$.
:::

:::remarque Quand les utiliser
Ces formules sont pratiques en taille $2$, avec un paramètre, ou pour prouver que les solutions dépendent continûment des coefficients. Pour un calcul numérique en taille $3$ ou plus, le pivot de Gauss est bien plus rapide.
:::`
      },
      {
        title: r`8. Le déterminant de Vandermonde`,
        content: r`Ce déterminant apparaît dès qu'on cherche un polynôme qui prend des valeurs données.

:::theoreme
Pour $x_1, \dots, x_n \in \mathbb{K}$ :
$$\begin{aligned} V(x_1, \dots, x_n) & = \begin{vmatrix} 1 & x_1 & \cdots & x_1^{n-1} \\ \vdots & \vdots & & \vdots \\ 1 & x_n & \cdots & x_n^{n-1} \end{vmatrix} \\[4pt] & = \prod_{1 \le i < j \le n} (x_j - x_i). \end{aligned}$$
Il est non nul si et seulement si les $x_i$ sont **deux à deux distincts**.
:::

:::demonstration par récurrence sur $n$
1. Pour $n = 2$ : $V(x_1, x_2) = x_2 - x_1$.
2. Si deux des nombres $x_1, \dots, x_{n-1}$ sont égaux, deux lignes sont égales : les deux membres sont nuls. On les suppose donc distincts.
3. On pose $P(X) = V(x_1, \dots, x_{n-1}, X)$. En développant selon la dernière ligne, $P$ est un polynôme de degré au plus $n - 1$. Son coefficient de $X^{n-1}$ est $V(x_1, \dots, x_{n-1})$.
4. $P$ s'annule en $x_1, \dots, x_{n-1}$, car deux lignes deviennent égales. Donc
$$P(X) = V(x_1, \dots, x_{n-1}) \prod_{i=1}^{n-1} (X - x_i).$$
5. On remplace $X$ par $x_n$ et on utilise l'hypothèse de récurrence.
:::

:::exemple
$\begin{vmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 4 & 16 \end{vmatrix} = V(1, 2, 4) = (2 - 1)(4 - 1)(4 - 2) = 6$.
:::

:::corollaire Interpolation
Si $x_1, \dots, x_n$ sont distincts, il existe un **unique** polynôme $P$ de degré au plus $n - 1$ qui prend des valeurs données $y_1, \dots, y_n$ en ces points.
:::

:::demonstration
Les coefficients de $P$ sont les solutions du système $P(x_i) = y_i$. Sa matrice est celle de Vandermonde, de déterminant non nul.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un déterminant 3x3 par opérations élémentaires',
        example: r`Calculer $\det(A)$ pour $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 3 & 7 & 11 \end{pmatrix}$.`,
        steps: [
          r`**Annuler sous le premier pivot.** $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - 3L_1$ ne changent pas le déterminant : $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 1 & 2 \end{pmatrix}$.`,
          r`**Annuler sous le deuxième pivot.** $L_3 \leftarrow L_3 - L_2$ : $\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$.`,
          r`**Lire le résultat.** La matrice est triangulaire : $\det(A) = 1 \times 1 \times 1 = 1$.`,
          r`**Contrôle** par la règle de Sarrus : $55 + 42 + 42 - 45 - 49 - 44 = 1$.`
        ]
      },
      {
        title: 'Méthode : Inverser une matrice par la comatrice',
        example: r`Inverser $A = \begin{pmatrix} 2 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$.`,
        steps: [
          r`**Déterminant.** On développe selon la première ligne : $\det(A) = 2 \times (1 - 0) - 0 + 1 \times (1 - 0) = 3 \neq 0$. La matrice est inversible.`,
          r`**Cofacteurs**, ligne par ligne, avec les signes du damier : $\text{Com}(A) = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 2 & -2 \\ -1 & 1 & 2 \end{pmatrix}$.`,
          r`**Transposer.** $\,{}^t\text{Com}(A) = \begin{pmatrix} 1 & 1 & -1 \\ -1 & 2 & 1 \\ 1 & -2 & 2 \end{pmatrix}$.`,
          r`**Diviser par le déterminant.** $A^{-1} = \dfrac{1}{3}\begin{pmatrix} 1 & 1 & -1 \\ -1 & 2 & 1 \\ 1 & -2 & 2 \end{pmatrix}$.`,
          r`**Contrôle.** La première ligne de $A$ multipliée par $\,{}^t\text{Com}(A)$ donne $(2 + 1,\ 2 - 2,\ -2 + 2) = (3, 0, 0)$, comme prévu.`
        ]
      },
      {
        title: 'Méthode : Déterminer la signature d\'une permutation',
        example: r`Calculer la signature de la permutation $\sigma$ de liste $(3, 5, 1, 4, 2)$.`,
        steps: [
          r`**Compter les inversions.** Pour chaque nombre de la liste, on compte les nombres plus petits placés après lui : $3$ en a deux ($1$ et $2$), $5$ en a trois ($1$, $4$ et $2$), $1$ n'en a aucun, $4$ en a un ($2$).`,
          r`**Conclure.** Il y a $2 + 3 + 0 + 1 = 6$ inversions, donc $\varepsilon(\sigma) = (-1)^6 = 1$.`,
          r`**Autre chemin : les cycles.** $1 \mapsto 3 \mapsto 1$ et $2 \mapsto 5 \mapsto 2$, tandis que $4$ est fixe. Donc $\sigma$ est le produit de deux transpositions.`,
          r`**Contrôle.** Deux transpositions donnent $(-1)^2 = 1$ : les deux calculs concordent.`
        ]
      },
      {
        title: 'Méthode : Calculer un déterminant de taille n par récurrence',
        example: r`On note $D_n$ le déterminant de taille $n$ qui a des $2$ sur la diagonale, des $1$ juste au-dessus et juste au-dessous, et des $0$ ailleurs. Calculer $D_n$.`,
        steps: [
          r`**Petites tailles.** $D_1 = 2$ et $D_2 = \begin{vmatrix} 2 & 1 \\ 1 & 2 \end{vmatrix} = 3$.`,
          r`**Développer selon la première ligne**, qui n'a que deux coefficients non nuls, pour $n \ge 3$. Le terme en position $(1, 1)$ donne $2D_{n-1}$.`,
          r`**Second terme.** Le coefficient $1$ en position $(1, 2)$ a le signe $-$. Le mineur associé a pour première colonne $(1, 0, \dots, 0)$ : il vaut $D_{n-2}$. Donc $D_n = 2D_{n-1} - D_{n-2}$.`,
          r`**Résoudre la récurrence.** Elle s'écrit $D_n - D_{n-1} = D_{n-1} - D_{n-2}$ : l'écart est constant, égal à $D_2 - D_1 = 1$. La suite est arithmétique et $D_n = n + 1$.`,
          r`**Contrôle.** Pour $n = 3$, la règle de Sarrus donne $8 + 0 + 0 - 0 - 2 - 2 = 4$, égal à $3 + 1$.`
        ]
      },
      {
        title: 'Méthode : Discuter un système selon un paramètre',
        example: r`Résoudre, selon le réel $m$, le système $\begin{cases} x + y + mz = 1 \\ x + my + z = 1 \\ mx + y + z = 1 \end{cases}$`,
        steps: [
          r`**Déterminant.** L'opération $C_1 \leftarrow C_1 + C_2 + C_3$ fait apparaître $m + 2$ dans toute la première colonne : $\det = (m + 2)\begin{vmatrix} 1 & 1 & m \\ 1 & m & 1 \\ 1 & 1 & 1 \end{vmatrix}$.`,
          r`**Factoriser.** Avec $L_2 \leftarrow L_2 - L_1$ et $L_3 \leftarrow L_3 - L_1$, il reste $\begin{vmatrix} m - 1 & 1 - m \\ 0 & 1 - m \end{vmatrix}$. Donc $\det = -(m + 2)(m - 1)^2$.`,
          r`**Cas $m \neq 1$ et $m \neq -2$.** Le système a une solution unique. Par symétrie, on essaie $x = y = z$ : l'équation devient $(m + 2)x = 1$, donc $x = y = z = \dfrac{1}{m + 2}$.`,
          r`**Cas $m = 1$.** Les trois équations sont identiques : $x + y + z = 1$. Les solutions forment un plan affine.`,
          r`**Cas $m = -2$.** En additionnant les trois équations, on obtient $0 = 3$ : il n'y a aucune solution.`,
          r`**À retenir.** Un déterminant nul ne dit pas s'il y a une infinité de solutions ou aucune : il faut étudier ces cas un par un.`
        ]
      }
    ],
    traps: [
      r`$\det(\lambda A) = \lambda^n \det(A)$, et non $\lambda\det(A)$. Par exemple $\det(2I_3) = 8$.`,
      r`Le déterminant n'est pas additif : $\det(A + B) \neq \det(A) + \det(B)$ en général.`,
      r`Dans la formule de l'inverse, c'est la **transposée** de la comatrice qui intervient.`,
      r`L'opération $L_i \leftarrow \alpha L_i + \beta L_j$ multiplie le déterminant par $\alpha$. Seule $L_i \leftarrow L_i + \beta L_j$, avec $j \neq i$, le laisse inchangé.`,
      r`La règle de Sarrus ne vaut qu'en taille $3$. Elle est fausse en taille $4$.`,
      r`Dans un développement, ne pas oublier les signes $(-1)^{i+j}$ : en position $(1, 2)$ ou $(2, 3)$, le signe est $-$.`,
      r`La formule $\det(A)\det(D) - \det(B)\det(C)$ est fausse en général pour une matrice par blocs. Seul le cas triangulaire par blocs est simple.`
    ],
    recap: [
      r`$\det(A) \neq 0$ équivaut à : $A$ est inversible, ou encore ses colonnes forment une base.`,
      r`Échanger deux lignes change le signe ; $L_i \leftarrow L_i + \beta L_j$ ne change rien ; multiplier une ligne par $\lambda$ multiplie le déterminant par $\lambda$.`,
      r`Le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux.`,
      r`$\det(AB) = \det(A)\det(B)$, $\det(\,{}^tA) = \det(A)$ et $\det(\lambda A) = \lambda^n\det(A)$.`,
      r`Développement selon la ligne $i$ : $\det(A) = \sum_j (-1)^{i+j} a_{ij}\,\Delta_{ij}$.`,
      r`$A^{-1} = \dfrac{1}{\det(A)}\;{}^t\text{Com}(A)$ et, pour $AX = B$, $x_i = \dfrac{\det(A_i)}{\det(A)}$.`,
      r`La signature d'un produit de $k$ transpositions est $(-1)^k$.`,
      r`Vandermonde : $V(x_1, \dots, x_n) = \prod_{i < j}(x_j - x_i)$.`
    ],
    flashcards: [
      { q: r`Que vaut $\det(\lambda A)$ pour $A \in \mathcal{M}_n(\mathbb{K})$ ?`, a: r`$\lambda^n \det(A)$ : chacune des $n$ colonnes est multipliée par $\lambda$.` },
      { q: r`Quelle est l'idée de la preuve de $\det(AB) = \det(A)\det(B)$ ?`, a: r`$(X_1, \dots, X_n) \mapsto \det(AX_1, \dots, AX_n)$ est $n$-linéaire alternée, donc égale à $\det(A)\,\det$. On l'applique aux colonnes de $B$.` },
      { q: r`Quelle formule relie $A$ et sa comatrice ?`, a: r`$A\;{}^t\text{Com}(A) = \det(A)\,I_n$. Si $\det(A) \neq 0$, on en tire $A^{-1} = \frac{1}{\det(A)}\,{}^t\text{Com}(A)$.` },
      { q: r`Énoncer les formules de Cramer.`, a: r`Si $A$ est inversible, la solution de $AX = B$ est $x_i = \frac{\det(A_i)}{\det(A)}$, où $A_i$ est $A$ avec $B$ à la place de la colonne $i$.` },
      { q: r`Que vaut le déterminant de Vandermonde $V(x_1, \dots, x_n)$ ?`, a: r`$\prod_{1 \le i < j \le n} (x_j - x_i)$. Il est non nul si et seulement si les $x_i$ sont distincts.` },
      { q: r`Quelles opérations laissent le déterminant inchangé ?`, a: r`Ajouter à une ligne (ou à une colonne) une combinaison linéaire des **autres** lignes (ou colonnes).` },
      { q: r`Comment calcule-t-on la signature d'une permutation ?`, a: r`$\varepsilon(\sigma) = (-1)^I$, où $I$ est le nombre d'inversions ; ou $(-1)^k$ si $\sigma$ est un produit de $k$ transpositions.` },
      { q: r`Comment caractérise-t-on $\det_{\mathcal{B}}$ ?`, a: r`C'est l'unique forme $n$-linéaire alternée qui vaut $1$ sur la base $\mathcal{B}$.` }
    ]
  };
})();
