/**
 * Cours L2-PRE : produit scalaire, projection orthogonale, moindres carrés. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-PRE'] = {
    title: r`L2-PRE : Espaces Préhilbertiens et Euclidiens : Orthogonalité et Gram-Schmidt`,
    domain: 'Géométrie & Espaces Euclidiens',
    intro: r`Dans le plan, le produit scalaire permet de calculer des longueurs et de reconnaître des angles droits. On peut faire la même chose avec des fonctions, des polynômes ou des matrices : il suffit de disposer d'un produit scalaire.

**La question du chapitre :** quel est, dans un sous-espace, l'élément **le plus proche** d'un vecteur donné ? La réponse, la projection orthogonale, explique aussi bien la distance d'un point à un plan que la droite de régression en statistique.`,
    prerequis: [
      { id: 'L1-EV1', pour: 'familles libres, bases, sommes directes' },
      { id: 'L1-GEO', pour: 'produit scalaire dans le plan et dans l\'espace' },
      { id: 'L1-INT', pour: 'intégrale d\'une fonction continue sur un segment' }
    ],
    objectives: [
      r`Vérifier qu'une application est un produit scalaire.`,
      r`Démontrer l'inégalité de Cauchy-Schwarz et utiliser son cas d'égalité.`,
      r`Construire une base orthonormée par le procédé de Gram-Schmidt.`,
      r`Démontrer que $E = F \oplus F^{\perp}$ quand $F$ est de dimension finie.`,
      r`Calculer une projection orthogonale et une distance.`,
      r`Retrouver la droite de régression comme une projection.`
    ],
    keyPoints: [
      {
        title: r`1. Qu'est-ce qu'un produit scalaire ?`,
        content: r`Dans tout le chapitre, $E$ est un espace vectoriel sur $\mathbb{R}$.

:::definition
Un **produit scalaire** sur $E$ est une application $\langle \cdot, \cdot \rangle : E \times E \to \mathbb{R}$ qui est :
• **bilinéaire** : linéaire par rapport à chacun des deux vecteurs ;
• **symétrique** : $\langle x, y \rangle = \langle y, x \rangle$ ;
• **positive** : $\langle x, x \rangle \ge 0$ ;
• **définie** : $\langle x, x \rangle = 0$ seulement pour $x = 0_E$.

$E$ est alors un espace **préhilbertien**. S'il est de dimension finie, on dit **euclidien**.
:::

:::exemple Trois produits scalaires à connaître
• Sur $\mathbb{R}^n$ : $\langle x, y \rangle = x_1y_1 + \dots + x_ny_n$.
• Sur les fonctions **continues** de $[a ; b]$ dans $\mathbb{R}$ : $\langle f, g \rangle = \displaystyle\int_a^b f(t)\,g(t)\,dt$.
• Sur $\mathcal{M}_n(\mathbb{R})$ : $\langle A, B \rangle = \text{tr}(\,{}^tAB)$, qui est la somme des produits $a_{ij}b_{ij}$.
:::

:::demonstration Le point délicat pour les fonctions : « définie »
Si $\int_a^b f^2 = 0$, alors $f^2$ est une fonction continue, positive et d'intégrale nulle. Elle est donc nulle partout. Sans la continuité, c'est faux : une fonction nulle sauf en un point a une intégrale nulle.
:::

:::contre-exemple
Sur $\mathbb{R}^2$, $\langle x, y \rangle = x_1y_1 - x_2y_2$ est bilinéaire et symétrique. Mais $\langle x, x \rangle = -1$ pour $x = (0, 1)$ : ce n'est pas un produit scalaire.
:::

:::question $\langle P, Q \rangle = P(0)Q(0) + P(1)Q(1)$ est-il un produit scalaire sur $\mathbb{R}_2[X]$ ?
Non. Pour $P = X(X - 1)$, on a $\langle P, P \rangle = 0$ alors que $P \neq 0$. En revanche, c'en est un sur $\mathbb{R}_1[X]$ : un polynôme de degré au plus $1$ qui a deux racines est nul.
:::`
      },
      {
        title: r`2. Norme et inégalité de Cauchy-Schwarz`,
        content: r`:::definition Norme associée
$\|x\| = \sqrt{\langle x, x \rangle}$. La **distance** entre $x$ et $y$ est $\|x - y\|$.
:::

En développant par bilinéarité, on obtient l'identité qui sert tout le temps :
$$\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2.$$

:::theoreme Inégalité de Cauchy-Schwarz
Pour tous $x, y \in E$ : $\quad |\langle x, y \rangle| \le \|x\|\,\|y\|$.

Il y a égalité si et seulement si $x$ et $y$ sont **colinéaires**.
:::

:::demonstration
1. Si $y = 0_E$, les deux membres sont nuls et les vecteurs sont colinéaires.
2. Si $y \neq 0_E$, on pose pour $t$ réel :
$$\begin{aligned} P(t) & = \|x + ty\|^2 \\[4pt] & = \|y\|^2t^2 + 2\langle x, y \rangle t + \|x\|^2. \end{aligned}$$
3. $P$ est un trinôme du second degré qui reste positif. Il a donc au plus une racine et son discriminant est négatif ou nul :
$$4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0.$$
On en tire l'inégalité.
4. **Égalité.** Le discriminant est nul, donc $P$ a une racine $t_0$. Alors $\|x + t_0y\| = 0$, donc $x = -t_0y$ : les vecteurs sont colinéaires.
5. Réciproquement, si $x = \lambda y$, alors $|\langle x, y \rangle| = |\lambda|\,\|y\|^2 = \|x\|\,\|y\|$.
:::

:::exemple La même inégalité, trois formules
• Dans $\mathbb{R}^n$ : $(x_1y_1 + \dots + x_ny_n)^2 \le (x_1^2 + \dots + x_n^2)(y_1^2 + \dots + y_n^2)$.
• Pour des fonctions continues : $\displaystyle\left(\int_a^b fg\right)^2 \le \int_a^b f^2 \times \int_a^b g^2$.
• En prenant $g = 1$ sur $[0 ; 1]$ : $\displaystyle\left(\int_0^1 f\right)^2 \le \int_0^1 f^2$.
:::

:::theoreme Inégalité triangulaire (Minkowski)
$\|x + y\| \le \|x\| + \|y\|$. Il y a égalité si et seulement si $y = 0_E$ ou $x = \lambda y$ avec $\lambda \ge 0$.
:::

:::demonstration
$\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2 \le \|x\|^2 + 2\|x\|\,\|y\| + \|y\|^2 = (\|x\| + \|y\|)^2$.

L'égalité demande $\langle x, y \rangle = \|x\|\,\|y\|$. Les vecteurs sont donc colinéaires et leur produit scalaire est positif : ils ont le même sens.
:::

:::propriete Retrouver le produit scalaire avec la norme
• **Polarisation :** $\langle x, y \rangle = \dfrac{1}{4}\left(\|x + y\|^2 - \|x - y\|^2\right)$.
• **Parallélogramme :** $\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$.
:::

On les démontre en développant $\|x + y\|^2$ et $\|x - y\|^2$, puis en faisant la différence ou la somme.

:::remarque Toutes les normes viennent-elles d'un produit scalaire ?
Non. Sur $\mathbb{R}^2$, la norme $\|(a, b)\|_{\infty} = \max(|a|, |b|)$ ne vérifie pas l'identité du parallélogramme : avec $x = (1, 0)$ et $y = (0, 1)$, on trouve $1 + 1$ d'un côté et $2 + 2$ de l'autre.

Réciproquement, une norme qui vérifie cette identité vient d'un produit scalaire (théorème de Fréchet, von Neumann et Jordan, admis).
:::`
      },
      {
        title: r`3. Vecteurs orthogonaux et bases orthonormées`,
        content: r`:::definition
• $x$ et $y$ sont **orthogonaux** si $\langle x, y \rangle = 0$. On note $x \perp y$.
• Une famille est **orthogonale** si ses vecteurs sont deux à deux orthogonaux.
• Elle est **orthonormée** si, de plus, chaque vecteur a pour norme $1$.
:::

:::theoreme Pythagore
$x \perp y \iff \|x + y\|^2 = \|x\|^2 + \|y\|^2$.

Pour une famille orthogonale : $\|x_1 + \dots + x_p\|^2 = \|x_1\|^2 + \dots + \|x_p\|^2$.
:::

:::propriete
Une famille orthogonale de vecteurs **non nuls** est libre.
:::

:::demonstration
Si $a_1e_1 + \dots + a_pe_p = 0_E$, on fait le produit scalaire avec $e_j$. Il ne reste que $a_j\|e_j\|^2 = 0$. Comme $e_j \neq 0_E$, on a $a_j = 0$.
:::

:::propriete Calculer dans une base orthonormée
Si $(e_1, \dots, e_n)$ est une base orthonormée de $E$ :
• les coordonnées de $x$ sont $x_i = \langle x, e_i \rangle$ ;
• $\langle x, y \rangle = x_1y_1 + \dots + x_ny_n$ ;
• $\|x\|^2 = x_1^2 + \dots + x_n^2$.
:::

Aucun système à résoudre : un produit scalaire suffit pour chaque coordonnée.

:::exemple
Dans $\mathbb{R}^2$, soit $e_1 = \frac{1}{5}(3, 4)$ et $e_2 = \frac{1}{5}(-4, 3)$. C'est une base orthonormée. Les coordonnées de $x = (1, 2)$ sont
$$\begin{aligned} \langle x, e_1 \rangle & = \frac{3 + 8}{5} = \frac{11}{5}, \\[4pt] \langle x, e_2 \rangle & = \frac{-4 + 6}{5} = \frac{2}{5}. \end{aligned}$$
Contrôle : $\frac{121 + 4}{25} = 5 = \|x\|^2$.
:::

:::propriete Changement de base orthonormée
Si $P$ est la matrice de passage entre deux bases orthonormées, alors $\,{}^tPP = I_n$ : l'inverse de $P$ est sa transposée.
:::

:::demonstration
Le coefficient $(i, j)$ de $\,{}^tPP$ est le produit scalaire des colonnes $i$ et $j$ de $P$. Ces colonnes sont les vecteurs de la nouvelle base orthonormée : on trouve $1$ si $i = j$ et $0$ sinon.
:::`
      },
      {
        title: r`4. Fabriquer une base orthonormée : Gram-Schmidt`,
        content: r`:::idee
On prend les vecteurs un par un. À chacun, on retire ce qui n'est pas orthogonal aux précédents, puis on divise par la norme.
:::

:::theoreme Procédé de Gram-Schmidt
Soit $(v_1, \dots, v_n)$ une famille **libre** de $E$. On pose $e_1 = \dfrac{v_1}{\|v_1\|}$ puis, pour $k \ge 2$ :
$$\begin{aligned} u_k & = v_k - \sum_{i=1}^{k-1} \langle v_k, e_i \rangle\,e_i, \\[4pt] e_k & = \frac{u_k}{\|u_k\|}. \end{aligned}$$
La famille $(e_1, \dots, e_n)$ est orthonormée et $\text{Vect}(e_1, \dots, e_k) = \text{Vect}(v_1, \dots, v_k)$ pour tout $k$.
:::

:::demonstration par récurrence sur $k$
1. Pour $k = 1$, c'est clair, car $v_1 \neq 0_E$.
2. On suppose $(e_1, \dots, e_{k-1})$ orthonormée, de même espace engendré que $(v_1, \dots, v_{k-1})$.
3. $u_k \neq 0_E$. Sinon, $v_k$ serait combinaison de $e_1, \dots, e_{k-1}$, donc de $v_1, \dots, v_{k-1}$, et la famille ne serait pas libre.
4. Pour $j < k$ : $\langle u_k, e_j \rangle = \langle v_k, e_j \rangle - \langle v_k, e_j \rangle \times 1 = 0$. Donc $e_k$ est orthogonal aux précédents, et de norme $1$.
5. $e_k$ est combinaison de $v_k$ et des $e_i$ précédents, et inversement. Les espaces engendrés sont donc égaux.
:::

:::exemple
Dans $\mathbb{R}^3$, on part de $v_1 = (1, 1, 0)$ et $v_2 = (1, 0, 1)$.

$e_1 = \frac{1}{\sqrt{2}}(1, 1, 0)$. On calcule $\langle v_2, e_1 \rangle = \frac{1}{\sqrt{2}}$, donc
$$\begin{aligned} u_2 & = (1, 0, 1) - \frac{1}{2}(1, 1, 0) \\[4pt] & = \frac{1}{2}(1, -1, 2). \end{aligned}$$
La norme de $(1, -1, 2)$ est $\sqrt{6}$. Donc $e_2 = \frac{1}{\sqrt{6}}(1, -1, 2)$.
:::

:::corollaire
• Tout espace euclidien a une base orthonormée.
• Toute famille orthonormée d'un espace euclidien se complète en une base orthonormée.
:::

:::remarque Unicité
$(e_1, \dots, e_n)$ est la seule famille qui vérifie le théorème avec en plus $\langle e_k, v_k \rangle > 0$ pour tout $k$. À chaque étape, on n'a le choix qu'entre $e_k$ et $-e_k$.
:::`
      },
      {
        title: r`5. La projection orthogonale`,
        content: r`:::definition Orthogonal d'un sous-espace
$F^{\perp} = \{x \in E \mid \langle x, y \rangle = 0 \text{ pour tout } y \in F\}$. C'est un sous-espace de $E$.
:::

:::theoreme
Si $F$ est de **dimension finie**, alors $E = F \oplus F^{\perp}$.

Donc tout $x \in E$ s'écrit de façon unique $x = p_F(x) + z$, avec $p_F(x) \in F$ et $z \in F^{\perp}$. Si $(e_1, \dots, e_p)$ est une base **orthonormée** de $F$ :
$$p_F(x) = \sum_{i=1}^p \langle x, e_i \rangle\,e_i.$$
L'application $p_F$ est la **projection orthogonale** sur $F$.
:::

:::demonstration
1. **Somme directe.** Si $x \in F \cap F^{\perp}$, alors $x$ est orthogonal à lui-même : $\|x\|^2 = 0$, donc $x = 0_E$.
2. **Existence.** Soit $(e_1, \dots, e_p)$ une base orthonormée de $F$ (Gram-Schmidt). On pose $y = \sum_i \langle x, e_i \rangle\,e_i$, qui est dans $F$.
3. Pour chaque $j$ : $\langle x - y, e_j \rangle = \langle x, e_j \rangle - \langle x, e_j \rangle = 0$.
4. Donc $x - y$ est orthogonal à tous les $e_j$, donc à tout $F$. Ainsi $x = y + (x - y)$ est la décomposition cherchée.
:::

:::propriete Comment reconnaître le projeté
$p_F(x)$ est l'**unique** vecteur $y$ tel que $y \in F$ et $x - y \perp F$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 205" width="420" height="205" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un plan F vu en perspective, et un vecteur x qui en sort. Le vecteur p(x), dans F, est obtenu en descendant de l'extrémité de x perpendiculairement à F : le segment de x à p(x) est orthogonal à F et sa longueur est la distance de x à F. Un autre point y de F est plus loin de x." xmlns="http://www.w3.org/2000/svg"><defs><marker id="pre-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker><marker id="pre-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker></defs><path d="M30,190 L290,190 L390,105 L130,105 z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-linejoin="round"/><line x1="255" y1="35" x2="255" y2="145" stroke="var(--text-muted, #64748b)" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="255" y1="35" x2="335" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="255" y1="145" x2="335" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="110" y1="168" x2="255" y2="35" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#pre-r)"/><line x1="110" y1="168" x2="255" y2="145" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#pre-b)"/><path d="M255,133 L243,134.9 L243,146.9" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-linejoin="round"/><circle cx="335" cy="122" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="110" cy="168" r="3.5" fill="var(--text-main, #0f172a)"/><text x="258" y="26" font-family="system-ui, sans-serif" font-size="17" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">x</text><text x="254" y="170" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">p(x)</text><text x="348" y="128" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">y</text><text x="98" y="178" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="60" y="184" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-muted, #64748b)" text-anchor="middle">F</text><text x="249" y="91" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="end">d(x, F)</text></svg>

:::exemple
Dans $\mathbb{R}^3$, soit $F = \text{Vect}(v_1, v_2)$ avec $v_1 = (1, 1, 0)$ et $v_2 = (1, 0, 1)$. On projette $x = (1, 2, 3)$ avec la base $e_1, e_2$ de la partie 4 :
$$\begin{aligned} p_F(x) & = \frac{3}{2}(1, 1, 0) + \frac{5}{6}(1, -1, 2) \\[4pt] & = \left(\frac{7}{3}, \frac{2}{3}, \frac{5}{3}\right). \end{aligned}$$
Contrôle : $x - p_F(x) = \frac{4}{3}(-1, 1, 1)$ est orthogonal à $v_1$ et à $v_2$.
:::

:::propriete Dans un espace euclidien
$\dim F^{\perp} = \dim E - \dim F$ et $(F^{\perp})^{\perp} = F$.
:::

:::demonstration
La première égalité vient de la somme directe. Ensuite, $F \subset (F^{\perp})^{\perp}$ et ces deux espaces ont la même dimension.
:::

:::contre-exemple En dimension infinie, il faut $F$ de dimension finie
Sur les fonctions continues de $[0 ; 1]$ dans $\mathbb{R}$, avec $\int_0^1 fg$, soit $F = \{f \mid f(0) = 0\}$. Si $g \in F^{\perp}$, on teste avec $f(t) = t\,g(t)$, qui est dans $F$ : $\int_0^1 t\,g(t)^2\,dt = 0$, donc $g = 0$. Ainsi $F^{\perp} = \{0\}$ alors que $F \neq E$.
:::`
      },
      {
        title: r`6. Le plus court chemin : distance à un sous-espace`,
        content: r`:::definition
La **distance** de $x$ à $F$ est $d(x, F) = \inf\{\|x - y\| \mid y \in F\}$.
:::

:::theoreme
Si $F$ est de dimension finie, $d(x, F) = \|x - p_F(x)\|$. Ce minimum est atteint en $p_F(x)$ et **nulle part ailleurs**.
:::

:::demonstration
Pour $y \in F$, on écrit $x - y = (x - p_F(x)) + (p_F(x) - y)$. Le premier vecteur est dans $F^{\perp}$, le second dans $F$. Par Pythagore :
$$\begin{aligned} & \|x - y\|^2 \\ & = \|x - p_F(x)\|^2 + \|p_F(x) - y\|^2 \\ & \ge \|x - p_F(x)\|^2, \end{aligned}$$
avec égalité seulement si $y = p_F(x)$.
:::

:::exemple Distance à un hyperplan
Si $F$ est l'hyperplan orthogonal au vecteur non nul $n$, alors $x - p_F(x) = \dfrac{\langle x, n \rangle}{\|n\|^2}\,n$. Donc
$$d(x, F) = \frac{|\langle x, n \rangle|}{\|n\|}.$$
Pour $x = (1, 2, 3)$ et le plan d'équation $-x + y + z = 0$ : $n = (-1, 1, 1)$ et $d = \dfrac{4}{\sqrt{3}}$.
:::

:::corollaire Inégalité de Bessel
Si $(e_1, \dots, e_p)$ est orthonormée : $\quad \displaystyle\sum_{i=1}^p \langle x, e_i \rangle^2 \le \|x\|^2$.
:::

En effet, la somme est $\|p_F(x)\|^2$, et $\|x\|^2 = \|p_F(x)\|^2 + \|x - p_F(x)\|^2$ par Pythagore. Cette inégalité servira pour les séries de Fourier (L3-FOU).

:::question On doit calculer $\displaystyle m = \min_{a, b \in \mathbb{R}} \int_0^1 (t^2 - at - b)^2\,dt$. Quel est l'espace, quel est le sous-espace, et que vaut $m$ en fonction d'une distance ?
On se place sur les fonctions continues sur $[0 ; 1]$ avec $\langle f, g \rangle = \int_0^1 fg$. On prend $F = \text{Vect}(1, t)$. Alors $m = d(t^2, F)^2$ : c'est le **carré** de la distance. Le calcul est fait dans les méthodes.
:::`
      },
      {
        title: r`7. La droite de régression est une projection`,
        content: r`On a mesuré des couples $(x_1, y_1), \dots, (x_n, y_n)$. On cherche la droite qui passe « au plus près » des points.

:::definition
On suppose que les $x_i$ ne sont pas tous égaux. La méthode des **moindres carrés** consiste à choisir $a$ et $b$ pour que la somme des carrés des écarts soit la plus petite possible :
$$S(a, b) = \sum_{i=1}^n (y_i - ax_i - b)^2.$$
:::

:::idee
On regroupe les données en vecteurs de $\mathbb{R}^n$ : $X = (x_i)$, $Y = (y_i)$ et $U = (1, \dots, 1)$. Alors $S(a, b) = \|Y - (aX + bU)\|^2$. On cherche donc le vecteur de $\text{Vect}(X, U)$ le plus proche de $Y$ : c'est son **projeté orthogonal**.
:::

On note $\bar{x}$ et $\bar{y}$ les moyennes, $V(x) = \frac{1}{n}\sum (x_i - \bar{x})^2$ la variance et $\text{Cov}(x, y) = \frac{1}{n}\sum (x_i - \bar{x})(y_i - \bar{y})$ la covariance.

:::theoreme Droite de régression de $y$ en $x$
Le minimum est atteint pour un seul couple :
$$a = \frac{\text{Cov}(x, y)}{V(x)} \quad \text{et} \quad b = \bar{y} - a\bar{x}.$$
La droite $y = ax + b$ passe par le point moyen $(\bar{x}, \bar{y})$.
:::

:::demonstration
1. $X$ et $U$ sont libres, car les $x_i$ ne sont pas tous égaux. Le projeté s'écrit donc de façon unique $aX + bU$.
2. On écrit que $Y - aX - bU$ est orthogonal à $U$ : $\sum (y_i - ax_i - b) = 0$. En divisant par $n$ : $b = \bar{y} - a\bar{x}$.
3. Il est aussi orthogonal à $X$, donc à $X - \bar{x}U$. En remplaçant $b$ : $\sum (x_i - \bar{x})\big((y_i - \bar{y}) - a(x_i - \bar{x})\big) = 0$.
4. On divise par $n$ : $\text{Cov}(x, y) - a\,V(x) = 0$.
:::

:::exemple
Pour les points $(0, 1)$, $(1, 3)$, $(2, 4)$ et $(3, 4)$ : $\bar{x} = \frac{3}{2}$ et $\bar{y} = 3$.

$V(x) = \frac{5}{4}$ et $\text{Cov}(x, y) = \frac{5}{4}$. Donc $a = 1$ et $b = \frac{3}{2}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 235" width="400" height="235" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre points de coordonnées (0, 1), (1, 3), (2, 4) et (3, 4), et la droite de régression d'équation y = x + 1,5. Les écarts verticaux entre les points et la droite valent tous 0,5 en valeur absolue. La droite passe par le point moyen (1,5 ; 3)." xmlns="http://www.w3.org/2000/svg"><defs><marker id="pre2-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="40" y1="205" x2="370" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#pre2-g)"/><line x1="60" y1="222" x2="60" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#pre2-g)"/><line x1="140" y1="201" x2="140" y2="209" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="140" y="224" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="220" y1="201" x2="220" y2="209" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="220" y="224" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="300" y1="201" x2="300" y2="209" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="300" y="224" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="56" y1="167" x2="64" y2="167" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="46" y="172" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="56" y1="129" x2="64" y2="129" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="46" y="134" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="56" y1="91" x2="64" y2="91" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="46" y="96" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="56" y1="53" x2="64" y2="53" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="46" y="58" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><line x1="36" y1="159.4" x2="340" y2="15" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="60" y1="167" x2="60" y2="148" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="140" y1="91" x2="140" y2="110" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="220" y1="53" x2="220" y2="72" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="300" y1="53" x2="300" y2="34" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="60" cy="167" r="4.5" fill="var(--text-main, #0f172a)"/><circle cx="140" cy="91" r="4.5" fill="var(--text-main, #0f172a)"/><circle cx="220" cy="53" r="4.5" fill="var(--text-main, #0f172a)"/><circle cx="300" cy="53" r="4.5" fill="var(--text-main, #0f172a)"/><circle cx="180" cy="91" r="4" fill="var(--fig-bleu, #2563eb)"/><text x="190" y="111" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">point moyen</text><text x="306" y="17" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="end">y = x + 1,5</text></svg>

Les écarts verticaux, en rouge, valent $-\frac{1}{2}$, $\frac{1}{2}$, $\frac{1}{2}$ et $-\frac{1}{2}$. Leur somme est nulle, comme le dit l'étape 2.

:::propriete Coefficient de corrélation
Si les $y_i$ ne sont pas tous égaux non plus, on pose $r = \dfrac{\text{Cov}(x, y)}{\sigma_x\,\sigma_y}$, où $\sigma$ est la racine carrée de la variance. Alors $-1 \le r \le 1$, et $|r| = 1$ si et seulement si les points sont **alignés**.
:::

:::demonstration
$r$ est le quotient du produit scalaire de $X - \bar{x}U$ et $Y - \bar{y}U$ par le produit de leurs normes. Cauchy-Schwarz donne $|r| \le 1$. L'égalité signifie que ces deux vecteurs sont colinéaires, c'est-à-dire que $y_i - \bar{y} = a(x_i - \bar{x})$ pour tout $i$.
:::

:::remarque Moyenne et médiane
La moyenne est le nombre $m$ qui rend $\sum (x_i - m)^2$ minimale : c'est une projection sur la droite $\text{Vect}(U)$. Une médiane rend minimale la somme $\sum |x_i - m|$, qui ne vient pas d'un produit scalaire. Une valeur très grande change beaucoup la moyenne, et peu la médiane. Les estimations et les tests sont étudiés en L3-PRC.
:::

:::question Un coefficient de corrélation proche de $1$ prouve-t-il que $x$ est la cause de $y$ ?
Non. Il dit seulement que les points sont presque alignés sur une droite croissante. Une troisième grandeur peut faire varier les deux en même temps.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Projeter sur un plan et calculer une distance',
        example: r`Dans $\mathbb{R}^3$, soit $F$ le plan d'équation $x + 2y - z = 0$ et $a = (1, 1, 1)$. Calculer $p_F(a)$ et $d(a, F)$.`,
        steps: [
          r`**Trouver un vecteur normal.** Les coefficients de l'équation donnent $n = (1, 2, -1)$, qui engendre $F^{\perp}$. On a $\|n\|^2 = 6$.`,
          r`**Projeter sur la droite $F^{\perp}$**, c'est plus simple : $\dfrac{\langle a, n \rangle}{\|n\|^2}\,n = \dfrac{1 + 2 - 1}{6}\,n = \dfrac{1}{3}(1, 2, -1)$.`,
          r`**En déduire le projeté sur $F$.** $p_F(a) = a - \dfrac{1}{3}(1, 2, -1) = \left(\dfrac{2}{3}, \dfrac{1}{3}, \dfrac{4}{3}\right)$.`,
          r`**Distance.** $d(a, F) = \dfrac{|\langle a, n \rangle|}{\|n\|} = \dfrac{2}{\sqrt{6}} = \dfrac{\sqrt{6}}{3}$.`,
          r`**Contrôle.** Le projeté est dans le plan : $\dfrac{2}{3} + \dfrac{2}{3} - \dfrac{4}{3} = 0$.`
        ]
      },
      {
        title: 'Méthode : Orthonormaliser une base de polynômes',
        example: r`Sur $\mathbb{R}_2[X]$ muni de $\langle P, Q \rangle = \displaystyle\int_{-1}^1 P(t)\,Q(t)\,dt$, orthonormaliser $(1, X, X^2)$.`,
        steps: [
          r`**Premier vecteur.** $\|1\|^2 = 2$, donc $e_0 = \dfrac{1}{\sqrt{2}}$.`,
          r`**Deuxième vecteur.** $\langle X, 1 \rangle = \int_{-1}^1 t\,dt = 0$ par parité : rien à retirer. $\|X\|^2 = \dfrac{2}{3}$, donc $e_1 = \sqrt{\dfrac{3}{2}}\,X$.`,
          r`**Troisième vecteur.** $\langle X^2, X \rangle = 0$ par parité. On retire $\langle X^2, e_0 \rangle\,e_0 = \dfrac{1}{2}\int_{-1}^1 t^2\,dt = \dfrac{1}{3}$. Donc $u_2 = X^2 - \dfrac{1}{3}$.`,
          r`**Normaliser.** $\|u_2\|^2 = \displaystyle\int_{-1}^1 \left(t^4 - \tfrac{2}{3}t^2 + \tfrac{1}{9}\right)dt = \dfrac{2}{5} - \dfrac{4}{9} + \dfrac{2}{9} = \dfrac{8}{45}$. Donc $e_2 = \sqrt{\dfrac{45}{8}}\left(X^2 - \dfrac{1}{3}\right)$.`,
          r`**Contrôle.** $\langle u_2, 1 \rangle = \dfrac{2}{3} - \dfrac{2}{3} = 0$.`
        ]
      },
      {
        title: 'Méthode : Calculer un minimum d\'intégrale par une projection',
        example: r`Calculer $m = \displaystyle\min_{a, b \in \mathbb{R}} \int_0^1 (t^2 - at - b)^2\,dt$.`,
        steps: [
          r`**Traduire en distance.** Avec $\langle f, g \rangle = \int_0^1 fg$ et $F = \text{Vect}(1, t)$, on a $m = d(t^2, F)^2$. Le minimum est atteint pour $at + b = p_F(t^2)$.`,
          r`**Écrire l'orthogonalité.** Pas besoin de base orthonormée : il suffit que $t^2 - at - b$ soit orthogonal à $1$ et à $t$. Cela donne $\dfrac{1}{3} - \dfrac{a}{2} - b = 0$ et $\dfrac{1}{4} - \dfrac{a}{3} - \dfrac{b}{2} = 0$.`,
          r`**Résoudre.** La première équation donne $b = \dfrac{1}{3} - \dfrac{a}{2}$. On remplace dans la seconde : $\dfrac{1}{12} - \dfrac{a}{12} = 0$. Donc $a = 1$ et $b = -\dfrac{1}{6}$.`,
          r`**Calculer le minimum.** Comme $t^2 - at - b$ est orthogonal à $F$ : $m = \langle t^2 - t + \tfrac{1}{6},\, t^2 \rangle = \dfrac{1}{5} - \dfrac{1}{4} + \dfrac{1}{18} = \dfrac{1}{180}$.`,
          r`**Contrôle.** Le résultat est positif et plus petit que la valeur pour $a = b = 0$, qui est $\dfrac{1}{5}$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité avec Cauchy-Schwarz',
        example: r`Soit $a, b, c > 0$ tels que $a + b + c = 1$. Démontrer que $\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c} \ge 9$.`,
        steps: [
          r`**Repérer le produit de deux sommes.** On veut minorer $\left(\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}\right) \times (a + b + c)$, car le second facteur vaut $1$.`,
          r`**Choisir deux vecteurs** de $\mathbb{R}^3$ dont les carrés des normes sont ces facteurs : $x = \left(\frac{1}{\sqrt{a}}, \frac{1}{\sqrt{b}}, \frac{1}{\sqrt{c}}\right)$ et $y = (\sqrt{a}, \sqrt{b}, \sqrt{c})$.`,
          r`**Appliquer l'inégalité.** $\langle x, y \rangle = 1 + 1 + 1 = 3$. Donc $9 \le \|x\|^2\,\|y\|^2 = \dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}$.`,
          r`**Étudier l'égalité.** Elle a lieu quand $x$ et $y$ sont colinéaires, c'est-à-dire $a = b = c = \dfrac{1}{3}$. Contrôle : $3 + 3 + 3 = 9$.`
        ]
      }
    ],
    traps: [
      r`La formule $p_F(x) = \sum \langle x, e_i \rangle\,e_i$ demande une base **orthonormée** de $F$. Si la base est seulement orthogonale, il faut écrire $\sum \dfrac{\langle x, e_i \rangle}{\|e_i\|^2}\,e_i$.`,
      r`Dans Gram-Schmidt, on projette sur les $e_i$ déjà construits, pas sur les $v_i$ de départ.`,
      r`$|\langle x, y \rangle| = \|x\|\,\|y\|$ signifie « colinéaires ». Sans la valeur absolue, $\langle x, y \rangle = \|x\|\,\|y\|$ signifie « colinéaires et de même sens ».`,
      r`Pour trois vecteurs, $\|x + y + z\|^2 = \|x\|^2 + \|y\|^2 + \|z\|^2$ n'entraîne pas l'orthogonalité. Exemple : $(2, 0)$, $(1, 1)$ et $(-1, 1)$ donnent $8$ des deux côtés.`,
      r`Pour prouver qu'une application est un produit scalaire, ne pas oublier « **définie** ». C'est souvent là que se trouve la difficulté.`,
      r`$E = F \oplus F^{\perp}$ peut être faux si $F$ est de dimension infinie.`,
      r`Un minimum d'intégrale $\int (f - g)^2$ est le **carré** de la distance.`
    ],
    recap: [
      r`Un produit scalaire est bilinéaire, symétrique, positif et défini.`,
      r`Cauchy-Schwarz : $|\langle x, y \rangle| \le \|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires.`,
      r`Pythagore : $x \perp y \iff \|x + y\|^2 = \|x\|^2 + \|y\|^2$.`,
      r`Dans une base orthonormée, $x = \sum \langle x, e_i \rangle\,e_i$ et $\|x\|^2 = \sum \langle x, e_i \rangle^2$.`,
      r`Gram-Schmidt : $u_k = v_k - \sum_{i < k} \langle v_k, e_i \rangle\,e_i$, puis on divise par la norme.`,
      r`Si $F$ est de dimension finie, $E = F \oplus F^{\perp}$. Le projeté $p_F(x)$ est l'unique $y \in F$ tel que $x - y \perp F$.`,
      r`$d(x, F) = \|x - p_F(x)\|$ ; pour un hyperplan de vecteur normal $n$, $d = \dfrac{|\langle x, n \rangle|}{\|n\|}$.`,
      r`Régression : $a = \dfrac{\text{Cov}(x, y)}{V(x)}$ et $b = \bar{y} - a\bar{x}$.`
    ],
    flashcards: [
      { q: r`Énoncer l'inégalité de Cauchy-Schwarz et son cas d'égalité.`, a: r`$|\langle x, y \rangle| \le \|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont colinéaires.` },
      { q: r`Quelle est l'idée de la démonstration de Cauchy-Schwarz ?`, a: r`Le trinôme $t \mapsto \|x + ty\|^2$ est toujours positif, donc son discriminant est négatif ou nul.` },
      { q: r`Quelle est l'expression de $p_F(x)$ dans une base orthonormée $(e_1, \dots, e_p)$ de $F$ ?`, a: r`$p_F(x) = \sum_{i=1}^p \langle x, e_i \rangle\,e_i$.` },
      { q: r`Comment reconnaît-on la projection orthogonale $p_F(x)$ ?`, a: r`C'est l'unique $y \in F$ tel que $x - y \in F^{\perp}$ ; c'est aussi l'unique point de $F$ le plus proche de $x$.` },
      { q: r`Que vaut $\dim F^{\perp}$ dans un espace euclidien de dimension $n$ ?`, a: r`$n - \dim F$. De plus $(F^{\perp})^{\perp} = F$.` },
      { q: r`Pourquoi une famille orthogonale de vecteurs non nuls est-elle libre ?`, a: r`Si $\sum a_ie_i = 0_E$, le produit scalaire avec $e_j$ donne $a_j\|e_j\|^2 = 0$, donc $a_j = 0$.` },
      { q: r`Que valent $a$ et $b$ dans la droite de régression $y = ax + b$ ?`, a: r`$a = \frac{\text{Cov}(x, y)}{V(x)}$ et $b = \bar{y} - a\bar{x}$.` },
      { q: r`Quelle identité vérifient les normes qui viennent d'un produit scalaire ?`, a: r`L'identité du parallélogramme : $\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$.` }
    ]
  };
})();
