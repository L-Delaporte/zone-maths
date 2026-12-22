/**
 * Cours L2-SYM : théorème spectral, isométries, formes quadratiques. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-SYM'] = {
    title: r`L2-SYM : Endomorphismes symétriques, groupe orthogonal et Théorème Spectral`,
    domain: 'Géométrie & Espaces Euclidiens',
    intro: r`Pour savoir si une matrice est diagonalisable, il faut d'habitude calculer. Mais si elle est **symétrique et réelle**, un coup d'œil suffit : elle l'est toujours, et on peut même choisir des vecteurs propres perpendiculaires. C'est le théorème spectral.

Ce résultat a beaucoup d'applications. **Dans ce chapitre :** reconnaître les rotations et les réflexions, trouver le signe d'une expression comme $5x^2 + 4xy + 2y^2$, et tracer la courbe $5x^2 + 4xy + 2y^2 = 6$.`,
    prerequis: [
      { id: 'L2-PRE', pour: 'bases orthonormées, orthogonal d\'un sous-espace, Cauchy-Schwarz' },
      { id: 'L2-RED1', pour: 'valeurs propres et diagonalisation' },
      { id: 'L2-DET', pour: 'déterminant et orientation' },
      { id: 'L2-DUA', pour: 'formes linéaires indépendantes, base antéduale' }
    ],
    objectives: [
      r`Définir l'adjoint et reconnaître un endomorphisme symétrique.`,
      r`Démontrer le théorème spectral et diagonaliser une matrice symétrique dans une base orthonormée.`,
      r`Utiliser les valeurs propres pour étudier le signe de $\,{}^tXAX$.`,
      r`Reconnaître une matrice orthogonale et décrire l'isométrie du plan ou de l'espace associée.`,
      r`Réduire une forme quadratique par la méthode de Gauss et donner sa signature.`,
      r`Appliquer le critère de Sylvester.`,
      r`Réduire deux formes quadratiques dans une même base et reconnaître une conique.`
    ],
    keyPoints: [
      {
        title: r`1. Adjoint et endomorphismes symétriques`,
        content: r`Dans ce chapitre, $E$ est un espace euclidien de dimension $n \ge 1$.

:::theoreme Adjoint
Pour tout $u \in \mathcal{L}(E)$, il existe un unique endomorphisme $u^{\ast}$, appelé **adjoint** de $u$, tel que
$$\forall x, y \in E, \quad \langle u(x), y \rangle = \langle x, u^{\ast}(y) \rangle.$$
Dans une base **orthonormée**, si $A$ est la matrice de $u$, celle de $u^{\ast}$ est $\,{}^tA$.
:::

:::demonstration
Soit $(e_1, \dots, e_n)$ une base orthonormée et $A = (a_{ij})$ la matrice de $u$. Alors $a_{ij} = \langle u(e_j), e_i \rangle$.
1. **Unicité.** On doit avoir $\langle u^{\ast}(e_j), e_i \rangle = \langle e_j, u(e_i) \rangle = a_{ji}$. La matrice de $u^{\ast}$ est donc forcément $\,{}^tA$.
2. **Existence.** On définit $u^{\ast}$ par la matrice $\,{}^tA$. Pour des colonnes $X$ et $Y$ : $\,{}^t(AX)Y = {}^tX(\,{}^tAY)$. C'est l'égalité voulue.
:::

:::propriete Règles sur l'adjoint
• $(u^{\ast})^{\ast} = u$ et $(u \circ v)^{\ast} = v^{\ast} \circ u^{\ast}$.
• $\text{Ker}\,u^{\ast} = (\text{Im}\,u)^{\perp}$ et $\text{Im}\,u^{\ast} = (\text{Ker}\,u)^{\perp}$.
• Si $F$ est stable par $u$, alors $F^{\perp}$ est stable par $u^{\ast}$.
:::

:::demonstration des deux derniers points
$u^{\ast}(y) = 0_E$ équivaut à $\langle x, u^{\ast}(y) \rangle = 0$ pour tout $x$, donc à $\langle u(x), y \rangle = 0$ pour tout $x$ : c'est $y \in (\text{Im}\,u)^{\perp}$. On remplace $u$ par $u^{\ast}$ et on prend l'orthogonal pour obtenir la seconde égalité.

Si $F$ est stable par $u$, soit $y \in F^{\perp}$ et $x \in F$. Alors $\langle x, u^{\ast}(y) \rangle = \langle u(x), y \rangle = 0$, car $u(x) \in F$.
:::

:::definition Endomorphisme symétrique
$u$ est **symétrique** (ou autoadjoint) si $u^{\ast} = u$, c'est-à-dire $\langle u(x), y \rangle = \langle x, u(y) \rangle$ pour tous $x, y$.

Cela équivaut à : sa matrice dans une base orthonormée est symétrique.
:::

:::exemple
La projection orthogonale $p$ sur $F$ est symétrique. En effet, $x = p(x) + x'$ et $y = p(y) + y'$, avec $x', y' \in F^{\perp}$. Donc $\langle p(x), y \rangle = \langle p(x), p(y) \rangle = \langle x, p(y) \rangle$.

Réciproquement, un projecteur symétrique est orthogonal : $\text{Ker}\,p = \text{Ker}\,p^{\ast} = (\text{Im}\,p)^{\perp}$.
:::

:::question La matrice de $u$ est symétrique dans une base quelconque. Peut-on dire que $u$ est symétrique ?
Non : il faut que la base soit **orthonormée**. Dans la base $(1, 0), (1, 1)$ de $\mathbb{R}^2$, la matrice diagonale $\text{diag}(1, 2)$ représente $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ dans la base canonique : ce n'est pas un endomorphisme symétrique.
:::`
      },
      {
        title: r`2. Le théorème spectral`,
        content: r`:::theoreme Théorème spectral
Tout endomorphisme symétrique d'un espace euclidien est diagonalisable dans une **base orthonormée**.

**Version matricielle :** toute matrice $A$ symétrique **réelle** s'écrit
$$A = PDP^{-1} = PD\;{}^tP,$$
avec $D$ diagonale réelle et $P$ dont les colonnes forment une base orthonormée de vecteurs propres.
:::

La démonstration repose sur trois observations.

:::lemme
Soit $u$ symétrique.
• Ses valeurs propres complexes sont toutes **réelles** ; il en a donc au moins une.
• Deux vecteurs propres associés à des valeurs propres distinctes sont **orthogonaux**.
• Si $F$ est stable par $u$, alors $F^{\perp}$ est aussi stable par $u$.
:::

:::demonstration du lemme
1. Soit $A$ la matrice de $u$ dans une base orthonormée, $\lambda \in \mathbb{C}$ une racine de $\chi_A$ et $Z \in \mathbb{C}^n$ non nul tel que $AZ = \lambda Z$. On pose $s = {}^t\overline{Z}AZ = \lambda \sum |z_i|^2$.
2. On conjugue : $\overline{s} = {}^tZA\overline{Z}$, car $A$ est réelle. Un nombre est égal à sa transposée, et $\,{}^tA = A$ : donc $\overline{s} = {}^t\overline{Z}AZ = s$.
3. Ainsi $s$ est réel. Comme $\sum |z_i|^2 > 0$, $\lambda$ est réel aussi. D'après le théorème de d'Alembert-Gauss, $\chi_A$ a au moins une racine complexe : $u$ a donc une valeur propre réelle.
4. Si $u(x) = \lambda x$ et $u(y) = \mu y$, alors $\lambda\langle x, y \rangle = \langle u(x), y \rangle = \langle x, u(y) \rangle = \mu\langle x, y \rangle$. Si $\lambda \neq \mu$, alors $\langle x, y \rangle = 0$.
5. Le troisième point vient de la partie 1, avec $u^{\ast} = u$.
:::

:::demonstration du théorème, par récurrence sur $n$
1. Pour $n = 1$, tout vecteur de norme $1$ convient.
2. On suppose le théorème vrai en dimension $n - 1$. D'après le lemme, $u$ a un vecteur propre $e_1$, qu'on choisit de norme $1$.
3. La droite $\mathbb{R}e_1$ est stable par $u$, donc $H = (\mathbb{R}e_1)^{\perp}$ aussi. La restriction de $u$ à $H$ est symétrique, et $\dim H = n - 1$.
4. Par hypothèse, $H$ a une base orthonormée $(e_2, \dots, e_n)$ de vecteurs propres de $u$. Avec $e_1$, elle forme une base orthonormée de $E$.
:::

:::exemple
$A = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$ : $\chi_A = X^2 - 7X + 6 = (X - 6)(X - 1)$.

Vecteurs propres de norme $1$ : $\frac{1}{\sqrt{5}}(2, 1)$ pour $6$, et $\frac{1}{\sqrt{5}}(-1, 2)$ pour $1$. Ils sont bien orthogonaux.
:::

:::contre-exemple Le mot « réelle » compte
$S = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, mais complexe. On calcule $S^2 = 0$ alors que $S \neq 0$ : elle est nilpotente et non nulle, donc non diagonalisable.
:::`
      },
      {
        title: r`3. Le signe de ᵗXAX et les valeurs propres`,
        content: r`:::definition
Soit $A$ une matrice symétrique réelle.
• $A$ est **positive** si $\,{}^tXAX \ge 0$ pour tout $X \in \mathbb{R}^n$.
• $A$ est **définie positive** si $\,{}^tXAX > 0$ pour tout $X \neq 0$.
:::

:::theoreme
• $A$ est positive si et seulement si toutes ses valeurs propres sont $\ge 0$.
• $A$ est définie positive si et seulement si toutes ses valeurs propres sont $> 0$.
• Encadrement de Rayleigh : $\quad \lambda_{\min}\|X\|^2 \le {}^tXAX \le \lambda_{\max}\|X\|^2$.
:::

:::demonstration
1. On écrit $A = PD\;{}^tP$ et on pose $Y = {}^tPX$, c'est-à-dire $X = PY$. Alors
$$\,{}^tXAX = \lambda_1y_1^2 + \dots + \lambda_ny_n^2.$$
2. De plus $\|X\|^2 = {}^tY\,{}^tPPY = \|Y\|^2 = y_1^2 + \dots + y_n^2$. En remplaçant chaque $\lambda_i$ par la plus petite ou la plus grande valeur propre, on obtient l'encadrement.
3. Si tous les $\lambda_i$ sont positifs, la somme est positive. S'ils sont strictement positifs, la somme n'est nulle que pour $Y = 0$, donc $X = 0$.
4. Réciproquement, pour un vecteur propre $X$ : $\,{}^tXAX = \lambda\|X\|^2$. Le signe de $\lambda$ est donc celui de $\,{}^tXAX$.
:::

Les bornes de l'encadrement sont atteintes pour des vecteurs propres associés à $\lambda_{\min}$ et à $\lambda_{\max}$.

:::exemple
Sur le cercle $x^2 + y^2 = 1$, entre quelles valeurs varie $5x^2 + 4xy + 2y^2$ ? La matrice est $\begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$, de valeurs propres $1$ et $6$. L'expression varie donc entre $1$ et $6$.
:::

:::propriete
Pour toute matrice réelle $M$, la matrice $\,{}^tMM$ est symétrique positive.
:::

En effet, $\,{}^tX\,{}^tMMX = \|MX\|^2 \ge 0$.

:::question Tous les coefficients de $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ sont positifs. Est-elle positive ?
Non. Ses valeurs propres sont $3$ et $-1$. Par exemple, pour $X = (1, -1)$ : $\,{}^tXAX = 1 - 4 + 1 = -2$.
:::`
      },
      {
        title: r`4. Isométries et matrices orthogonales`,
        content: r`:::definition Isométrie vectorielle
$u \in \mathcal{L}(E)$ est une **isométrie** (ou automorphisme orthogonal) si $\|u(x)\| = \|x\|$ pour tout $x \in E$. L'ensemble des isométries est noté $O(E)$.
:::

:::theoreme Plusieurs façons de reconnaître une isométrie
Les affirmations suivantes sont équivalentes :
• $u$ conserve la norme ;
• $u$ conserve le produit scalaire : $\langle u(x), u(y) \rangle = \langle x, y \rangle$ ;
• $u^{\ast} \circ u = \text{Id}_E$ ;
• l'image d'une base orthonormée est une base orthonormée.
:::

:::demonstration
1. Si $u$ conserve la norme, la formule de polarisation $\langle x, y \rangle = \frac{1}{4}(\|x + y\|^2 - \|x - y\|^2)$ montre qu'il conserve le produit scalaire.
2. Si $u$ conserve le produit scalaire, $\langle x, u^{\ast}(u(y)) - y \rangle = 0$ pour tous $x$ et $y$. Donc $u^{\ast}(u(y)) = y$.
3. Si $u^{\ast} \circ u = \text{Id}_E$, alors $\langle u(e_i), u(e_j) \rangle = \langle e_i, e_j \rangle$ : l'image d'une base orthonormée est orthonormée.
4. Si $(u(e_i))$ est orthonormée et $x = \sum x_ie_i$, alors $\|u(x)\|^2 = \sum x_i^2 = \|x\|^2$.
:::

:::definition Matrice orthogonale
$M \in \mathcal{M}_n(\mathbb{R})$ est **orthogonale** si $\,{}^tMM = I_n$. Cela signifie que ses **colonnes** forment une base orthonormée de $\mathbb{R}^n$ (ses lignes aussi). L'ensemble de ces matrices est noté $O_n(\mathbb{R})$.
:::

:::propriete Déterminant et valeurs propres
Si $u$ est une isométrie, $\det u = 1$ ou $\det u = -1$. Ses valeurs propres réelles, s'il y en a, sont $1$ ou $-1$.
:::

:::demonstration
$\det(\,{}^tMM) = (\det M)^2 = 1$. Et si $u(x) = \lambda x$ avec $x \neq 0_E$, alors $|\lambda|\,\|x\| = \|x\|$.
:::

:::definition
Les isométries de déterminant $1$ forment le **groupe spécial orthogonal** $SO(E)$. On les appelle les **rotations**.
:::

:::contre-exemple
$\text{diag}\left(2, \frac{1}{2}\right)$ a pour déterminant $1$, mais elle double la longueur de $(1, 0)$ : ce n'est pas une isométrie. Le déterminant ne suffit pas.
:::`
      },
      {
        title: r`5. Les isométries du plan`,
        content: r`En dimension $2$, il n'y a que deux familles.

:::theoreme
Une matrice orthogonale de taille $2$ est de l'une des formes suivantes :
• si $\det = 1$ : $\ R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, **rotation** d'angle $\theta$ ;
• si $\det = -1$ : $\ S_\theta = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$, **réflexion** d'axe dirigé par $\left(\cos\frac{\theta}{2}, \sin\frac{\theta}{2}\right)$.
:::

:::demonstration
1. La première colonne est de norme $1$ : elle s'écrit $(\cos\theta, \sin\theta)$.
2. La seconde est de norme $1$ et orthogonale à la première : c'est $(-\sin\theta, \cos\theta)$ ou son opposé. On obtient les deux formes.
3. $S_\theta$ est symétrique, de trace $0$ et de déterminant $-1$ : ses valeurs propres sont $1$ et $-1$, avec des vecteurs propres orthogonaux. C'est donc une réflexion.
4. L'axe est la droite des vecteurs invariants. En posant $\alpha = \frac{\theta}{2}$ : $S_\theta(\cos\alpha, \sin\alpha) = (\cos(\theta - \alpha), \sin(\theta - \alpha)) = (\cos\alpha, \sin\alpha)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 205" width="420" height="205" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Les deux types d'isométries du plan. À gauche, une rotation : le vecteur x tourne d'un angle theta et garde sa longueur. À droite, une réflexion : l'image u(x) est le symétrique de x par rapport à une droite, l'axe." xmlns="http://www.w3.org/2000/svg"><defs><marker id="sym-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="sym-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker><marker id="sym-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker></defs><circle cx="100" cy="100" r="68" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.1"/><circle cx="310" cy="100" r="68" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.1"/><line x1="100" y1="100" x2="163.9" y2="76.7" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#sym-b)"/><line x1="100" y1="100" x2="100" y2="32" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#sym-r)"/><path d="M126.3,90.4 A28,28 0 0 0 103.4,72.2" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.6" marker-end="url(#sym-m)"/><text x="124.1" y="70.6" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">θ</text><text x="177.9" y="78.7" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">x</text><text x="100" y="24" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u(x)</text><line x1="380.5" y1="40.9" x2="242.6" y2="156.6" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-dasharray="5 4"/><line x1="310" y1="100" x2="377.3" y2="90.5" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#sym-b)"/><line x1="310" y1="100" x2="331" y2="35.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#sym-r)"/><line x1="377.3" y1="90.5" x2="331" y2="35.3" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><text x="391.3" y="94.5" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">x</text><text x="329" y="26.3" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u(x)</text><text x="384.5" y="32.9" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="middle">axe</text><text x="100" y="196" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">rotation : det u = 1</text><text x="310" y="196" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">réflexion : det u = −1</text></svg>

:::propriete Composition
$R_\theta R_{\theta'} = R_{\theta + \theta'}$ : les rotations du plan commutent entre elles.

La composée de deux réflexions est une rotation, car $(-1) \times (-1) = 1$.
:::

:::exemple
$\frac{1}{5}\begin{pmatrix} 3 & 4 \\ 4 & -3 \end{pmatrix}$ a des colonnes orthonormées et pour déterminant $-1$ : c'est une réflexion. Son axe est donné par $\frac{3}{5}x + \frac{4}{5}y = x$, soit $y = \frac{x}{2}$ : il est dirigé par $(2, 1)$.
:::

:::question Quelle est la composée de la réflexion d'axe $Ox$, suivie de la réflexion d'axe $y = x$ ?
Elle envoie $(x, y)$ sur $(x, -y)$, puis sur $(-y, x)$ : c'est la rotation d'angle $\frac{\pi}{2}$, le double de l'angle entre les deux axes.
:::`
      },
      {
        title: r`6. Les isométries de l'espace`,
        content: r`:::idee
En dimension $3$, on trouve toujours une droite envoyée sur elle-même. Dans le plan perpendiculaire à cette droite, on est ramené à la partie 5.
:::

:::theoreme Cas $\det u = 1$ : rotation
Si $u \neq \text{Id}$, l'ensemble des vecteurs invariants $\text{Ker}(u - \text{Id})$ est une droite : l'**axe**. Dans une base orthonormée directe $(e_1, e_2, w)$ où $w$ dirige l'axe, la matrice de $u$ est
$$\begin{gathered} \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}, \\[4pt] \text{tr}(u) = 1 + 2\cos\theta. \end{gathered}$$
:::

:::demonstration
1. On écrit $u - \text{Id} = u \circ (\text{Id} - u^{\ast})$. Donc $\det(u - \text{Id}) = \det(u)\det(\text{Id} - u^{\ast}) = \det(\text{Id} - u)$.
2. En dimension $3$, $\det(\text{Id} - u) = -\det(u - \text{Id})$. Donc $\det(u - \text{Id}) = 0$ : il existe $w$ de norme $1$ avec $u(w) = w$.
3. Le plan $w^{\perp}$ est stable : si $x \perp w$, alors $\langle u(x), w \rangle = \langle u(x), u(w) \rangle = \langle x, w \rangle = 0$.
4. La restriction de $u$ à ce plan est une isométrie de déterminant $1$ : une rotation $R_\theta$. Si $u \neq \text{Id}$, elle n'a pas de vecteur invariant non nul.
:::

:::theoreme Cas $\det u = -1$
Il existe $w$ de norme $1$ tel que $u(w) = -w$. Dans une base orthonormée directe $(e_1, e_2, w)$, la matrice de $u$ est
$$\begin{gathered} \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & -1 \end{pmatrix}, \\[4pt] \text{tr}(u) = 2\cos\theta - 1. \end{gathered}$$
$u$ est la composée de la rotation d'axe $w$ et d'angle $\theta$ et de la réflexion par rapport au plan $w^{\perp}$.
:::

:::demonstration
$-u$ est une isométrie de déterminant $(-1)^3 \times (-1) = 1$. C'est une rotation : il existe $w$ de norme $1$ tel que $-u(w) = w$. Le plan $w^{\perp}$ est stable par $u$. Le déterminant total vaut $-1$ et l'action sur $w$ donne $-1$ : sur le plan, $u$ est de déterminant $1$, donc c'est une rotation.
:::

**Tableau de reconnaissance.** On calcule le déterminant, puis la trace.

| $\det u$ | $\text{tr}(u)$ | Nature de $u$ |
|:---:|:---:|:---|
| $1$ | $3$ | identité |
| $1$ | autre | rotation d'axe $\text{Ker}(u - \text{Id})$, $\cos\theta = \frac{\text{tr}(u) - 1}{2}$ |
| $-1$ | $1$ | réflexion par rapport au plan $\text{Ker}(u - \text{Id})$ |
| $-1$ | $-3$ | $-\text{Id}$ |
| $-1$ | autre | antirotation d'axe $\text{Ker}(u + \text{Id})$, $\cos\theta = \frac{\text{tr}(u) + 1}{2}$ |

:::propriete Le signe de l'angle
On oriente l'axe par $w$. Pour tout $x$ non colinéaire à $w$, le signe de $\sin\theta$ est celui de $\det(x, u(x), w)$.
:::

:::attention
Une réflexion a pour trace $1$, comme une rotation d'angle $\frac{\pi}{2}$. Il faut toujours calculer le **déterminant** avant d'utiliser la trace.
:::`
      },
      {
        title: r`7. Formes quadratiques et méthode de Gauss`,
        content: r`:::definition
Une **forme quadratique** sur un espace $E$ de dimension $n$ est une application $q$ de la forme $q(x) = \varphi(x, x)$, où $\varphi$ est bilinéaire et symétrique. La forme $\varphi$ est unique, on l'appelle **forme polaire** :
$$\varphi(x, y) = \frac{1}{2}\big(q(x + y) - q(x) - q(y)\big).$$
:::

Dans une base, $q(x) = {}^tXAX$ avec $A = (\varphi(e_i, e_j))$ symétrique. Le **rang** de $q$ est celui de $A$.

:::exemple Écrire la matrice
Le coefficient d'un carré va sur la diagonale. Celui d'un produit se **partage en deux** :
$$\begin{gathered} q(x, y) = 5x^2 + 4xy + 2y^2, \\[4pt] A = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}. \end{gathered}$$
:::

:::attention Changement de base
Si $X = PY$, la matrice de $q$ devient $\,{}^tPAP$, et non $P^{-1}AP$. On dit que les matrices sont **congruentes**. Les valeurs propres peuvent changer.
:::

:::theoreme Réduction de Gauss
Toute forme quadratique s'écrit $q = \alpha_1\ell_1^2 + \dots + \alpha_r\ell_r^2$, où les $\alpha_i$ sont des réels non nuls et les $\ell_i$ des formes linéaires **indépendantes**. Le nombre $r$ est le rang de $q$.
:::

:::demonstration C'est un algorithme : à chaque étape, il reste moins de variables
1. **Il y a un carré $ax_1^2$, avec $a \neq 0$.** On regroupe tout ce qui contient $x_1$ : $ax_1^2 + x_1B$, où $B$ ne contient pas $x_1$. On complète le carré :
$$ax_1^2 + x_1B = a\left(x_1 + \frac{B}{2a}\right)^2 - \frac{B^2}{4a}.$$
2. **Il n'y a aucun carré, mais un produit $ax_1x_2$.** On écrit $q = ax_1x_2 + x_1B + x_2C + D$, où $B, C, D$ ne contiennent ni $x_1$ ni $x_2$. Alors
$$\begin{aligned} q = {} & a\left(x_1 + \frac{C}{a}\right)\left(x_2 + \frac{B}{a}\right) \\[4pt] & + D - \frac{BC}{a}. \end{aligned}$$
On transforme le produit avec $uv = \frac{1}{4}\big((u + v)^2 - (u - v)^2\big)$.
3. On recommence avec le reste. Les formes obtenues sont indépendantes, car le système est échelonné.
4. On complète $(\ell_i)$ en une base du dual. Dans la base antéduale, $q$ a pour matrice $\text{diag}(\alpha_1, \dots, \alpha_r, 0, \dots, 0)$ : son rang est $r$.
:::

:::exemple Sans aucun carré
$q = xy$ s'écrit $q = \frac{1}{4}(x + y)^2 - \frac{1}{4}(x - y)^2$.
:::`
      },
      {
        title: r`8. Signature, loi d'inertie et critère de Sylvester`,
        content: r`La réduction de Gauss n'est pas unique : elle dépend de l'ordre des variables. Mais le nombre de signes $+$ et de signes $-$ ne change jamais.

:::theoreme Loi d'inertie de Sylvester
Dans toute réduction de Gauss de $q$, le nombre $s$ de coefficients strictement positifs est le même, ainsi que le nombre $t$ de coefficients strictement négatifs. Le couple $(s, t)$ est la **signature** de $q$, et $s + t = \text{rg}(q)$.
:::

:::demonstration
1. On prend deux réductions, avec $s$ et $s'$ coefficients positifs. Dans une base adaptée à la première, les $s$ vecteurs associés aux coefficients positifs engendrent un espace $F$ de dimension $s$ sur lequel $q(x) > 0$ si $x \neq 0_E$.
2. Dans la seconde, soit $G$ l'espace où les $s'$ formes à coefficient positif s'annulent. Il est de dimension $n - s'$, et $q(x) \le 0$ sur $G$.
3. Donc $F \cap G = \{0_E\}$, et $s + (n - s') \le n$ : $s \le s'$.
4. On échange les rôles : $s = s'$. Comme $s + t$ est le rang, $t = t'$.
:::

:::propriete Avec les valeurs propres
$s$ et $t$ sont les nombres de valeurs propres strictement positives et strictement négatives de $A$, comptées avec leur multiplicité.
:::

En effet, $A = PD\;{}^tP$ donne $q(x) = \sum \lambda_iy_i^2$, ce qui est une réduction de $q$.

| Signature | Nature de $q$ |
|:---:|:---|
| $(n, 0)$ | définie positive |
| $(s, 0)$ avec $s < n$ | positive, non définie |
| $(0, n)$ | définie négative |
| $(s, t)$ avec $s, t \ge 1$ | prend des valeurs des deux signes |

On dit que $q$ est **non dégénérée** si $s + t = n$, c'est-à-dire $\det A \neq 0$.

:::theoreme Critère de Sylvester
Soit $\Delta_k$ le déterminant du bloc de taille $k$ en haut à gauche de $A$. Alors :
• $A$ est définie positive si et seulement si $\Delta_1 > 0, \Delta_2 > 0, \dots, \Delta_n > 0$ ;
• $A$ est définie négative si et seulement si $(-1)^k\Delta_k > 0$ pour tout $k$ : les signes alternent en commençant par $\Delta_1 < 0$.
:::

:::demonstration
1. Si $q$ est définie positive, elle l'est aussi sur $\text{Vect}(e_1, \dots, e_k)$. Le déterminant $\Delta_k$ est un produit de valeurs propres strictement positives.
2. **Réciproque, par récurrence sur $n$.** Le cas $n = 1$ est clair. On suppose tous les $\Delta_k > 0$. Par hypothèse, $q$ est définie positive sur $\text{Vect}(e_1, \dots, e_{n-1})$.
3. L'argument de la loi d'inertie montre alors que $s \ge n - 1$. La signature est donc $(n, 0)$, $(n - 1, 0)$ ou $(n - 1, 1)$.
4. $\Delta_n = \det A$ est le produit des valeurs propres : il serait nul dans le deuxième cas et négatif dans le troisième. Donc la signature est $(n, 0)$.
5. Pour le second point, on applique le premier à $-A$, dont le mineur d'ordre $k$ est $(-1)^k\Delta_k$.
:::

:::exemple En taille 2
$ax^2 + 2bxy + cy^2$ est définie positive si et seulement si $a > 0$ et $ac - b^2 > 0$. Pour $5x^2 + 4xy + 2y^2$ : $5 > 0$ et $10 - 4 = 6 > 0$. Elle est définie positive.
:::

:::contre-exemple Avec des inégalités larges, c'est faux
Pour $\text{diag}(0, -1)$ : $\Delta_1 = 0$ et $\Delta_2 = 0$. Pourtant la forme $-y^2$ n'est pas positive.
:::

:::question Quelle est la signature de $x^2 + y^2 - (x + y)^2$ ?
Attention, les trois formes ne sont pas indépendantes. L'expression vaut $-2xy = -\frac{1}{2}(x + y)^2 + \frac{1}{2}(x - y)^2$. La signature est $(1, 1)$, et non $(2, 1)$.
:::`
      },
      {
        title: r`9. Deux formes à la fois ; les coniques`,
        content: r`:::theoreme Réduction simultanée
Soit $q_1$ et $q_2$ deux formes quadratiques sur $E$, avec $q_1$ **définie positive**. Il existe une base dans laquelle
$$\begin{aligned} q_1(x) & = y_1^2 + \dots + y_n^2, \\ q_2(x) & = \lambda_1y_1^2 + \dots + \lambda_ny_n^2. \end{aligned}$$

**Version matricielle :** si $A$ est symétrique définie positive et $B$ symétrique, il existe $P$ inversible telle que $\,{}^tPAP = I_n$ et $\,{}^tPBP$ est diagonale. Les $\lambda_i$ sont les valeurs propres de $A^{-1}B$.
:::

:::demonstration
1. La forme polaire $\varphi_1$ de $q_1$ est un produit scalaire. On munit $E$ de ce produit scalaire.
2. Dans une base orthonormée pour $\varphi_1$, la forme $q_2$ a une matrice symétrique $S$. D'après le théorème spectral, $S$ se diagonalise dans une nouvelle base orthonormée pour $\varphi_1$.
3. Dans cette base, $q_1$ est une somme de carrés et $q_2$ est diagonale.
4. Avec les matrices : $\,{}^tPAP = I_n$ et $\,{}^tPBP = D$ donnent $P^{-1}(A^{-1}B)P = D$. Les $\lambda_i$ sont bien les valeurs propres de $A^{-1}B$.
:::

:::attention
Il faut que l'une des deux formes soit définie positive. Sans cette hypothèse, une telle base peut ne pas exister : c'est le cas pour $x^2 - y^2$ et $xy$.
:::

**Application aux coniques.** Une **conique** du plan est une courbe d'équation $q(x, y) + \alpha x + \beta y + \gamma = 0$, avec $q$ non nulle. On place la courbe dans un repère formé de vecteurs propres : le terme $xy$ disparaît.

| Valeurs propres $\lambda, \mu$ de $q$ | Type de conique |
|:---|:---|
| de même signe | ellipse (ou un point, ou l'ensemble vide) |
| de signes contraires | hyperbole (ou deux droites sécantes) |
| l'une est nulle | parabole (ou des droites parallèles, ou vide) |

:::exemple
Pour $5x^2 + 4xy + 2y^2 = 6$, les valeurs propres sont $6$ et $1$. Dans la base orthonormée $\frac{1}{\sqrt{5}}(2, 1)$, $\frac{1}{\sqrt{5}}(-1, 2)$, l'équation devient
$$6X^2 + Y^2 = 6, \ \text{ soit } \ X^2 + \frac{Y^2}{6} = 1.$$
C'est une ellipse de demi-axes $1$ et $\sqrt{6}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 250" width="420" height="250" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Ellipse d'équation 5x² + 4xy + 2y² = 6, centrée à l'origine et penchée. Ses axes sont les deux droites propres orthogonales de la matrice : le petit axe, dirigé par (2, 1), correspond à la valeur propre 6 et a pour demi-longueur 1 ; le grand axe, dirigé par (-1, 2), correspond à la valeur propre 1 et a pour demi-longueur racine de 6." xmlns="http://www.w3.org/2000/svg"><defs><marker id="sym2-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker><marker id="sym2-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker><marker id="sym2-v" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-vert, #047857)"/></marker></defs><line x1="32.8" y1="125" x2="331.8" y2="125" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#sym2-g)"/><line x1="180" y1="244.6" x2="180" y2="5.4" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#sym2-g)"/><line x1="97.7" y1="166.1" x2="270.5" y2="79.7" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="235.5" y1="236.1" x2="124.5" y2="13.9" stroke="var(--fig-vert, #047857)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M221.1,104.4 L217.5,97.4 L213.7,90.6 L209.8,83.9 L205.7,77.4 L201.4,71.2 L197.1,65.2 L192.7,59.5 L188.2,54.1 L183.7,49.1 L179.1,44.5 L174.6,40.2 L170.1,36.3 L165.6,32.9 L161.2,29.9 L156.9,27.4 L152.7,25.4 L148.7,23.9 L144.8,22.8 L141.1,22.2 L137.5,22.2 L134.2,22.6 L131.1,23.6 L128.2,25 L125.6,26.9 L123.2,29.3 L121.2,32.2 L119.4,35.5 L117.9,39.3 L116.7,43.4 L115.8,48 L115.2,53 L115,58.2 L115,63.9 L115.4,69.8 L116.1,76 L117.1,82.4 L118.4,89 L120,95.9 L121.9,102.8 L124.1,109.9 L126.6,117 L129.3,124.2 L132.2,131.3 L135.4,138.5 L138.9,145.6 L142.5,152.6 L146.3,159.4 L150.2,166.1 L154.3,172.6 L158.6,178.8 L162.9,184.8 L167.3,190.5 L171.8,195.9 L176.3,200.9 L180.9,205.5 L185.4,209.8 L189.9,213.7 L194.4,217.1 L198.8,220.1 L203.1,222.6 L207.3,224.6 L211.3,226.1 L215.2,227.2 L218.9,227.8 L222.5,227.8 L225.8,227.4 L228.9,226.4 L231.8,225 L234.4,223.1 L236.8,220.7 L238.8,217.8 L240.6,214.5 L242.1,210.7 L243.3,206.6 L244.2,202 L244.8,197 L245,191.8 L245,186.1 L244.6,180.2 L243.9,174 L242.9,167.6 L241.6,161 L240,154.1 L238.1,147.2 L235.9,140.1 L233.4,133 L230.7,125.8 L227.8,118.7 L224.6,111.5 L221.1,104.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><line x1="180" y1="125" x2="221.1" y2="104.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" marker-end="url(#sym2-r)"/><line x1="180" y1="125" x2="159.4" y2="83.9" stroke="var(--fig-vert, #047857)" stroke-width="2.6" marker-end="url(#sym2-v)"/><text x="279.1" y="75.9" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">axe de λ = 6</text><text x="116.3" y="26.1" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="end">axe de λ = 1</text><text x="331.8" y="143" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-muted, #64748b)" text-anchor="middle">x</text><text x="192" y="13.4" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-muted, #64748b)" text-anchor="middle">y</text></svg>

:::question Dans cet exemple, quel est l'axe le plus long : celui de la plus grande ou de la plus petite valeur propre ?
Celui de la **plus petite**. Le long de cet axe, $q$ grandit lentement : il faut aller plus loin pour atteindre la valeur $6$. La demi-longueur est $\sqrt{6/\lambda}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Diagonaliser une matrice symétrique en base orthonormée',
        example: r`Diagonaliser dans une base orthonormée $A = \begin{pmatrix} 0 & 2 \\ 2 & 3 \end{pmatrix}$.`,
        steps: [
          r`**Annoncer le résultat.** $A$ est symétrique réelle : elle est diagonalisable dans une base orthonormée.`,
          r`**Valeurs propres.** $\chi_A = X(X - 3) - 4 = (X - 4)(X + 1)$.`,
          r`**Vecteurs propres de norme $1$.** Pour $4$ : $-4x + 2y = 0$, donc $u_1 = \dfrac{1}{\sqrt{5}}(1, 2)$. Pour $-1$ : $x + 2y = 0$, donc $u_2 = \dfrac{1}{\sqrt{5}}(-2, 1)$.`,
          r`**Conclure.** $A = PD\;{}^tP$ avec $P = \dfrac{1}{\sqrt{5}}\begin{pmatrix} 1 & -2 \\ 2 & 1 \end{pmatrix}$ et $D = \text{diag}(4, -1)$.`,
          r`**Contrôle.** $u_1 \perp u_2$, et la trace vaut $4 - 1 = 3$.`,
          r`**Si une valeur propre est multiple**, la base trouvée pour ce sous-espace propre n'est pas forcément orthogonale : il faut lui appliquer Gram-Schmidt.`
        ]
      },
      {
        title: 'Méthode : Réduire une forme quadratique par la méthode de Gauss',
        example: r`Réduire $q(x, y, z) = x^2 + 3y^2 + z^2 + 4xy - 2xz + 2yz$ et donner sa signature.`,
        steps: [
          r`**Regrouper les termes en $x$.** $x^2 + x(4y - 2z) = (x + 2y - z)^2 - (2y - z)^2 = (x + 2y - z)^2 - 4y^2 + 4yz - z^2$.`,
          r`**Calculer le reste.** $3y^2 + z^2 + 2yz - 4y^2 + 4yz - z^2 = -y^2 + 6yz$. Il ne contient plus $x$.`,
          r`**Regrouper les termes en $y$.** $-y^2 + 6yz = -(y - 3z)^2 + 9z^2$.`,
          r`**Écrire la réduction.** $q = (x + 2y - z)^2 - (y - 3z)^2 + 9z^2$. Les trois formes sont indépendantes, car le système est échelonné.`,
          r`**Lire la signature.** Deux signes $+$ et un signe $-$ : $(2, 1)$. La forme est de rang $3$ et prend des valeurs des deux signes.`,
          r`**Contrôle.** $q(-2, 1, 0) = 4 + 3 - 8 = -1 < 0$. De plus $\Delta_1 = 1$ et $\Delta_2 = 3 - 4 = -1$ : elle n'est pas définie positive.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une rotation de l\'espace',
        example: r`Étudier $A = \dfrac{1}{3}\begin{pmatrix} 2 & -1 & 2 \\ 2 & 2 & -1 \\ -1 & 2 & 2 \end{pmatrix}$.`,
        steps: [
          r`**Vérifier que $A$ est orthogonale.** Les colonnes sont de norme $1$ et deux à deux orthogonales.`,
          r`**Déterminant.** On calcule $\det A = 1$ : c'est une rotation.`,
          r`**Axe.** On résout $AX = X$. Chaque ligne de $A$ a pour somme $1$, donc $w = (1, 1, 1)$ convient.`,
          r`**Angle.** $\text{tr}(A) = 2 = 1 + 2\cos\theta$, donc $\cos\theta = \dfrac{1}{2}$.`,
          r`**Signe.** On prend $x = (1, -1, 0)$. Alors $Ax = (1, 0, -1)$ et $\det(x, Ax, w) = 3 > 0$, donc $\sin\theta > 0$.`,
          r`**Conclure.** $A$ est la rotation d'axe dirigé et orienté par $(1, 1, 1)$, d'angle $\dfrac{\pi}{3}$.`
        ]
      },
      {
        title: r`Méthode : Reconnaître une isométrie de déterminant $-1$ de l'espace`,
        example: r`Étudier $A = \dfrac{1}{3}\begin{pmatrix} -2 & 1 & -2 \\ -2 & -2 & 1 \\ 1 & -2 & -2 \end{pmatrix}$.`,
        steps: [
          r`**Orthogonalité et déterminant.** Les colonnes sont orthonormées et $\det A = -1$.`,
          r`**Trace.** $\text{tr}(A) = -2$. Ce n'est ni $1$ (réflexion) ni $-3$ ($-I_3$) : c'est une antirotation.`,
          r`**Axe.** On résout $AX = -X$. Chaque ligne de $A$ a pour somme $-1$, donc $w = (1, 1, 1)$ convient.`,
          r`**Angle.** $-2 = 2\cos\theta - 1$, donc $\cos\theta = -\dfrac{1}{2}$.`,
          r`**Signe.** Avec $x = (1, -1, 0)$ : $Ax = (-1, 0, 1)$ et $\det(x, Ax, w) = -3 < 0$, donc $\sin\theta < 0$.`,
          r`**Conclure.** $A$ est la composée de la rotation d'axe orienté par $(1, 1, 1)$, d'angle $-\dfrac{2\pi}{3}$, et de la réflexion par rapport au plan $x + y + z = 0$.`
        ]
      },
      {
        title: 'Méthode : Réduire simultanément deux formes quadratiques',
        example: r`Soit $q_1 = x^2 + 2xy + 2y^2$ et $q_2 = 2xy + 2y^2$. Trouver une base où les deux formes sont diagonales.`,
        steps: [
          r`**Vérifier l'hypothèse.** $q_1 = (x + y)^2 + y^2$ est définie positive.`,
          r`**Écrire les matrices.** $A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$ pour $q_1$ et $B = \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$ pour $q_2$.`,
          r`**Résoudre $\det(B - \lambda A) = 0$**, ce qui évite d'inverser $A$ : $-\lambda(2 - 2\lambda) - (1 - \lambda)^2 = \lambda^2 - 1$. Donc $\lambda = 1$ ou $\lambda = -1$.`,
          r`**Trouver les vecteurs.** $(B - A)X = 0$ donne $f_1 = (0, 1)$. $(B + A)X = 0$ donne $f_2 = (-2, 1)$.`,
          r`**Normer pour $q_1$.** $q_1(f_1) = 2$ et $q_1(f_2) = 4 - 4 + 2 = 2$ : on divise les deux vecteurs par $\sqrt{2}$.`,
          r`**Conclure.** Dans la base $\left(\frac{1}{\sqrt{2}}f_1, \frac{1}{\sqrt{2}}f_2\right)$, $q_1 = y_1^2 + y_2^2$ et $q_2 = y_1^2 - y_2^2$. Contrôle : $q_2(f_1) = 2$ et $q_2(f_2) = -4 + 2 = -2$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une conique',
        example: r`Quelle est la courbe d'équation $5x^2 + 4xy + 2y^2 - 14x - 8y + 5 = 0$ ?`,
        steps: [
          r`**Type.** La partie quadratique a pour matrice $\begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$, de valeurs propres $6$ et $1$. Elles sont de même signe : on attend une ellipse.`,
          r`**Centre.** On annule les deux dérivées partielles : $10x + 4y = 14$ et $4x + 4y = 8$. Donc $x = 1$ et $y = 1$.`,
          r`**Équation centrée.** Au point $(1, 1)$, le membre de gauche vaut $5 + 4 + 2 - 14 - 8 + 5 = -6$. En posant $x = 1 + x'$ et $y = 1 + y'$, l'équation devient $5x'^2 + 4x'y' + 2y'^2 = 6$.`,
          r`**Repère des vecteurs propres.** On obtient $6X^2 + Y^2 = 6$.`,
          r`**Conclure.** C'est l'ellipse de centre $(1, 1)$, de demi-axe $1$ dans la direction $(2, 1)$ et de demi-axe $\sqrt{6}$ dans la direction $(-1, 2)$.`
        ]
      }
    ],
    traps: [
      r`Le théorème spectral demande une matrice symétrique **réelle**. Une matrice symétrique complexe peut ne pas être diagonalisable.`,
      r`Pour que $P^{-1} = {}^tP$, les colonnes de $P$ doivent être orthogonales **et de norme $1$**.`,
      r`La matrice de l'adjoint est la transposée seulement dans une base **orthonormée**.`,
      r`Dans l'espace, calculer le déterminant avant la trace : une réflexion et une rotation d'angle $\frac{\pi}{2}$ ont la même trace, $1$.`,
      r`La signature ne se lit que si les formes $\ell_i$ sont **indépendantes**.`,
      r`Le critère de Sylvester demande des inégalités **strictes**. Il teste « définie positive », pas « positive ».`,
      r`Pour une forme quadratique, le changement de base est $\,{}^tPAP$. C'est aussi $P^{-1}AP$ seulement si $P$ est orthogonale.`,
      r`Le coefficient de $xy$ se partage en deux dans la matrice : $4xy$ donne deux fois le coefficient $2$.`
    ],
    recap: [
      r`$\langle u(x), y \rangle = \langle x, u^{\ast}(y) \rangle$ ; dans une base orthonormée, la matrice de $u^{\ast}$ est $\,{}^tA$.`,
      r`Théorème spectral : toute matrice symétrique réelle s'écrit $A = PD\;{}^tP$ avec $P$ orthogonale.`,
      r`$A$ est définie positive si et seulement si ses valeurs propres sont $> 0$ ; $\lambda_{\min}\|X\|^2 \le {}^tXAX \le \lambda_{\max}\|X\|^2$.`,
      r`$M$ est orthogonale si $\,{}^tMM = I_n$ : ses colonnes forment une base orthonormée, et $\det M = \pm 1$.`,
      r`Plan : rotation si $\det = 1$, réflexion si $\det = -1$.`,
      r`Espace : $\text{tr} = 1 + 2\cos\theta$ si $\det = 1$, $\ \text{tr} = 2\cos\theta - 1$ si $\det = -1$.`,
      r`Gauss : $q = \sum \alpha_i\ell_i^2$ avec des $\ell_i$ indépendantes. La signature $(s, t)$ compte les signes, et ne dépend pas de la réduction.`,
      r`Sylvester : définie positive si et seulement si tous les $\Delta_k$ sont $> 0$.`,
      r`Si $q_1$ est définie positive, on peut réduire $q_1$ et $q_2$ dans une même base.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème spectral pour les matrices.`, a: r`Toute matrice symétrique réelle s'écrit $A = PD\;{}^tP$ avec $P$ orthogonale et $D$ diagonale réelle.` },
      { q: r`Pourquoi les valeurs propres d'une matrice symétrique réelle sont-elles réelles ?`, a: r`Si $AZ = \lambda Z$, le nombre $\,{}^t\overline{Z}AZ = \lambda\sum |z_i|^2$ est égal à son conjugué, donc réel ; $\lambda$ aussi.` },
      { q: r`Quel est le rôle de l'orthogonal dans la preuve du théorème spectral ?`, a: r`Si $e_1$ est un vecteur propre, $(\mathbb{R}e_1)^{\perp}$ est stable par $u$ : on y applique l'hypothèse de récurrence.` },
      { q: r`À quoi reconnaît-on une matrice symétrique définie positive ?`, a: r`Toutes ses valeurs propres sont strictement positives, ou encore tous ses $\Delta_k$ sont strictement positifs (Sylvester).` },
      { q: r`Donner trois façons de dire que $M$ est orthogonale.`, a: r`$\,{}^tMM = I_n$ ; ses colonnes forment une base orthonormée ; elle conserve la norme.` },
      { q: r`Comment trouve-t-on l'angle d'une rotation de l'espace ?`, a: r`$\text{tr}(A) = 1 + 2\cos\theta$, et le signe de $\sin\theta$ est celui de $\det(x, Ax, w)$, où $w$ oriente l'axe.` },
      { q: r`Comment étudie-t-on une isométrie de l'espace de déterminant $-1$ ?`, a: r`$\text{tr} = 2\cos\theta - 1$. Trace $1$ : réflexion. Trace $-3$ : $-\text{Id}$. Sinon, antirotation d'axe $\text{Ker}(u + \text{Id})$.` },
      { q: r`Que dit la loi d'inertie de Sylvester ?`, a: r`Le nombre de coefficients positifs et le nombre de coefficients négatifs sont les mêmes dans toutes les réductions de Gauss.` },
      { q: r`À quelle condition peut-on réduire deux formes quadratiques dans une même base ?`, a: r`Il suffit que l'une des deux soit définie positive.` }
    ]
  };
})();
