/**
 * Cours L2-PRF : sept démonstrations à savoir refaire. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-PRF'] = {
    title: r`L2-PRF : Démonstrations fondamentales de L2 (Spectre & Analyse)`,
    level: 'L2',
    intro: r`Voici **sept démonstrations** qui reviennent souvent aux examens de L2. Pour chacune, tu trouveras l'idée en deux phrases, l'énoncé exact, la preuve en étapes, puis le rôle de chaque hypothèse.

**Comment travailler ?** Lis l'idée, ferme le livre et essaie d'écrire la preuve. Ouvre ensuite la démonstration pour comparer. Si tu retiens l'idée et l'ordre des étapes, tu retrouveras le reste.`,
    prerequis: [
      { id: 'L2-PRE', pour: 'produit scalaire et projection orthogonale' },
      { id: 'L2-SYM', pour: 'endomorphismes symétriques' },
      { id: 'L2-RED2', pour: 'polynômes d\'endomorphismes et sous-espaces stables' },
      { id: 'L2-SER', pour: 'séries géométriques et comparaison' },
      { id: 'L2-PAR', pour: 'convergence dominée' }
    ],
    objectives: [
      r`Démontrer l'inégalité de Cauchy-Schwarz et son cas d'égalité.`,
      r`Démontrer que $E = F \oplus F^{\perp}$ et que le projeté est le point le plus proche.`,
      r`Démontrer le théorème spectral par récurrence sur la dimension.`,
      r`Démontrer le lemme des noyaux avec une relation de Bézout.`,
      r`Démontrer le théorème de Cayley-Hamilton par la comatrice.`,
      r`Démontrer le lemme d'Abel et en déduire le rayon de convergence.`,
      r`Démontrer le théorème de dérivation sous le signe intégrale.`
    ],
    keyPoints: [
      {
        title: r`1. L'inégalité de Cauchy-Schwarz`,
        content: r`:::idee
Le carré d'une norme n'est jamais négatif. On regarde $\|tx + y\|^2$ : c'est un trinôme en $t$ toujours positif, donc son discriminant ne peut pas être strictement positif.
:::

:::theoreme
Soit $E$ un espace préhilbertien réel. Pour tous $x, y \in E$ :
$$|\langle x, y \rangle| \le \|x\|\,\|y\|,$$
avec égalité si et seulement si $x$ et $y$ sont colinéaires.
:::

:::demonstration
1. **Cas $x = 0_E$.** Les deux membres sont nuls, et les vecteurs sont colinéaires. On suppose maintenant $x \neq 0_E$.
2. **Le trinôme.** Pour $t \in \mathbb{R}$, on développe par bilinéarité et symétrie :
$$\begin{aligned} P(t) & = \|tx + y\|^2 \ge 0 \\[4pt] & = \|x\|^2t^2 + 2\langle x, y \rangle t + \|y\|^2. \end{aligned}$$
Il est bien de degré $2$, car $\|x\|^2 > 0$.
3. **Le discriminant.** Comme $P$ ne change pas de signe, $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0$. On prend la racine carrée : c'est l'inégalité.
4. **Si l'égalité a lieu**, le discriminant est nul et $P$ a une racine $t_0$. Donc $\|t_0x + y\| = 0$, et $y = -t_0x$.
5. **Réciproquement**, si $y = \alpha x$, alors $|\langle x, y \rangle| = |\alpha|\,\|x\|^2 = \|x\|\,\|y\|$.
:::

**Où servent les hypothèses ?**
• « positif » donne $P(t) \ge 0$ à l'étape 2 ;
• « défini » sert deux fois : pour avoir $\|x\|^2 > 0$, et pour passer de $\|t_0x + y\| = 0$ à $t_0x + y = 0_E$.

:::exemple Deux conséquences
• Inégalité triangulaire : $\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2 \le (\|x\| + \|y\|)^2$.
• Pour $x$ et $y$ non nuls, $\dfrac{\langle x, y \rangle}{\|x\|\,\|y\|}$ est entre $-1$ et $1$ : on peut définir l'**angle** des deux vecteurs comme l'arc cosinus de ce nombre.
:::

:::question Pourquoi faut-il traiter le cas $x = 0_E$ à part ?
Parce que $P$ n'est alors plus un trinôme du second degré. Il est constant, et parler de son discriminant n'a pas de sens.
:::`
      },
      {
        title: r`2. La projection orthogonale`,
        content: r`:::idee
On devine le projeté grâce à une base orthonormée de $F$, puis on vérifie que ce qui reste est orthogonal à $F$. Le théorème de Pythagore montre ensuite que c'est le point le plus proche.
:::

:::theoreme
Soit $E$ un espace préhilbertien réel et $F$ un sous-espace de **dimension finie**.
• $E = F \oplus F^{\perp}$.
• Si $(e_1, \dots, e_p)$ est une base orthonormée de $F$, le projeté orthogonal de $x$ est $p(x) = \displaystyle\sum_{i=1}^p \langle x, e_i \rangle\,e_i$.
• Pour tout $y \in F$ différent de $p(x)$ : $\|x - y\| > \|x - p(x)\|$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 205" width="420" height="205" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un plan F vu en perspective, et un vecteur x qui en sort. Le vecteur p(x), dans F, est obtenu en descendant de l'extrémité de x perpendiculairement à F : le segment de x à p(x) est orthogonal à F et sa longueur est la distance de x à F. Un autre point y de F est plus loin de x." xmlns="http://www.w3.org/2000/svg"><defs><marker id="prf-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker><marker id="prf-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker></defs><path d="M30,190 L290,190 L390,105 L130,105 z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-linejoin="round"/><line x1="255" y1="35" x2="255" y2="145" stroke="var(--text-muted, #64748b)" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="255" y1="35" x2="335" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="255" y1="145" x2="335" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="110" y1="168" x2="255" y2="35" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#prf-r)"/><line x1="110" y1="168" x2="255" y2="145" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#prf-b)"/><path d="M255,133 L243,134.9 L243,146.9" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.4" stroke-linejoin="round"/><circle cx="335" cy="122" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="110" cy="168" r="3.5" fill="var(--text-main, #0f172a)"/><text x="258" y="26" font-family="system-ui, sans-serif" font-size="17" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">x</text><text x="254" y="170" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">p(x)</text><text x="348" y="128" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">y</text><text x="98" y="178" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="60" y="184" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-muted, #64748b)" text-anchor="middle">F</text><text x="249" y="91" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="end">d(x, F)</text></svg>

:::demonstration
1. **La somme est directe.** Si $x \in F \cap F^{\perp}$, alors $\langle x, x \rangle = 0$, donc $x = 0_E$.
2. **Tout vecteur se décompose.** $F$ est de dimension finie, donc il a une base orthonormée $(e_1, \dots, e_p)$. Soit $x \in E$. On pose $p(x) = \sum_i \langle x, e_i \rangle\,e_i \in F$ et $z = x - p(x)$.
3. **$z$ est dans $F^{\perp}$.** Pour chaque $j$, on a $\langle p(x), e_j \rangle = \langle x, e_j \rangle$, donc $\langle z, e_j \rangle = 0$. Par linéarité, $z$ est orthogonal à tout vecteur de $F$.
4. Ainsi $x = p(x) + z$, avec $p(x) \in F$ et $z \in F^{\perp}$ : $E = F \oplus F^{\perp}$.
5. **Point le plus proche.** Soit $y \in F$. On écrit $x - y = z + (p(x) - y)$. Le premier vecteur est dans $F^{\perp}$, le second dans $F$. Par Pythagore,
$$\|x - y\|^2 = \|z\|^2 + \|p(x) - y\|^2.$$
C'est strictement plus grand que $\|z\|^2 = \|x - p(x)\|^2$ si $y \neq p(x)$.
:::

**Où servent les hypothèses ?** La dimension finie de $F$ sert à l'étape 2, pour avoir une base orthonormée finie. L'espace $E$, lui, peut être de dimension infinie.

:::question Le théorème reste-t-il vrai si $F$ est de dimension infinie ?
Pas toujours. Dans l'espace des fonctions continues sur $[0 ; 1]$, les fonctions nulles en $0$ forment un sous-espace $F$ pour lequel $F^{\perp} = \{0\}$, alors que $F \neq E$ (détail en L2-PRE).
:::`
      },
      {
        title: r`3. Le théorème spectral`,
        content: r`:::idee
On trouve un vecteur propre. L'espace orthogonal à ce vecteur est stable et a une dimension de moins : on recommence dedans. Il faut seulement s'assurer qu'il y a toujours une valeur propre **réelle**.
:::

:::theoreme
Soit $E$ un espace euclidien de dimension $n \ge 1$ et $u$ un endomorphisme **symétrique** de $E$ : $\langle u(x), y \rangle = \langle x, u(y) \rangle$ pour tous $x, y$. Alors $E$ a une base orthonormée formée de vecteurs propres de $u$.

**Version matricielle :** si $A$ est symétrique réelle, il existe $P$ orthogonale telle que $\,{}^tPAP$ soit diagonale.
:::

:::demonstration
**A. $u$ a une valeur propre réelle.**
1. Soit $A$ la matrice de $u$ dans une base orthonormée : elle est réelle et symétrique. D'après le théorème de d'Alembert-Gauss, $\chi_A$ a une racine $\lambda \in \mathbb{C}$. Soit $X \in \mathbb{C}^n$ non nul tel que $AX = \lambda X$.
2. On calcule $\,{}^t\overline{X}AX$ de deux façons. D'une part, il vaut $\lambda\,{}^t\overline{X}X$.
3. D'autre part, comme $A$ est réelle et symétrique : $\,{}^t\overline{X}AX = {}^t(A\overline{X})X = {}^t(\overline{AX})X = \overline{\lambda}\;{}^t\overline{X}X$.
4. Or $\,{}^t\overline{X}X = \sum |x_i|^2 > 0$. Donc $\lambda = \overline{\lambda}$ : $\lambda$ est réelle. La matrice réelle $A - \lambda I_n$ n'est pas inversible, donc $u$ a un vecteur propre dans $E$.

**B. Récurrence sur $n$.**
5. Pour $n = 1$, tout vecteur de norme $1$ convient. On suppose le résultat vrai en dimension $n - 1$.
6. Soit $e_1$ un vecteur propre de norme $1$, avec $u(e_1) = \lambda_1e_1$. Soit $H$ l'orthogonal de $e_1$, de dimension $n - 1$.
7. $H$ est stable par $u$ : si $y \in H$, alors $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle = \lambda_1\langle y, e_1 \rangle = 0$.
8. La restriction de $u$ à $H$ est symétrique. Par hypothèse de récurrence, $H$ a une base orthonormée $(e_2, \dots, e_n)$ de vecteurs propres de $u$.
9. Comme $e_1$ est orthogonal à $H$, la famille $(e_1, \dots, e_n)$ est orthonormée. C'est la base cherchée.
:::

**Où servent les hypothèses ?**
• « réelle » sert à l'étape 3 pour écrire $A\overline{X} = \overline{AX}$ ;
• « symétrique » sert deux fois : à l'étape 3 et à l'étape 7.

:::contre-exemple Une matrice symétrique complexe
$S = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ vérifie $S^2 = 0$ et $S \neq 0$ : elle n'est pas diagonalisable. Pour les matrices complexes, le bon analogue est la matrice **hermitienne** : $\,{}^t\overline{A} = A$.
:::

:::propriete Complément
Deux vecteurs propres associés à des valeurs propres distinctes sont orthogonaux, car $\lambda\langle x, y \rangle = \langle u(x), y \rangle = \langle x, u(y) \rangle = \mu\langle x, y \rangle$.
:::

:::question Pourquoi choisit-on une base **orthonormée** à l'étape 1 ?
Parce que c'est seulement dans une telle base que la matrice d'un endomorphisme symétrique est symétrique.
:::`
      },
      {
        title: r`4. Le lemme des noyaux`,
        content: r`:::idee
Deux polynômes premiers entre eux vérifient une relation de Bézout : $UP + VQ = 1$. En remplaçant $X$ par $u$, on obtient une formule qui décompose chaque vecteur.
:::

:::theoreme
Soit $u$ un endomorphisme d'un espace vectoriel $E$. Si $P$ et $Q$ sont **premiers entre eux** :
$$\text{Ker}\,(PQ)(u) = \text{Ker}\,P(u) \oplus \text{Ker}\,Q(u).$$
Plus généralement, si $P_1, \dots, P_k$ sont **deux à deux** premiers entre eux, $\text{Ker}\,(P_1 \cdots P_k)(u) = \displaystyle\bigoplus_{i=1}^k \text{Ker}\,P_i(u)$.
:::

:::demonstration
1. **Bézout.** Il existe $U$ et $V$ tels que $UP + VQ = 1$. Pour tout $x \in E$ :
$$x = (UP)(u)(x) + (VQ)(u)(x).$$
2. **La somme est directe.** Si $x$ est dans les deux noyaux, les deux termes sont nuls, donc $x = 0_E$.
3. **La somme est contenue dans $\text{Ker}\,(PQ)(u)$.** Si $P(u)(x) = 0_E$, alors $(PQ)(u)(x) = Q(u)\big(P(u)(x)\big) = 0_E$. De même avec $Q$.
4. **Réciproquement**, soit $x$ tel que $(PQ)(u)(x) = 0_E$. On pose $y = (VQ)(u)(x)$ et $z = (UP)(u)(x)$, donc $x = y + z$.
5. On a $P(u)(y) = V(u)\big((PQ)(u)(x)\big) = 0_E$, donc $y \in \text{Ker}\,P(u)$. De même, $Q(u)(z) = 0_E$, donc $z \in \text{Ker}\,Q(u)$.
6. **Cas de $k$ polynômes**, par récurrence. $P_1$ est premier avec chacun des autres, donc avec leur produit. On applique le cas de deux polynômes à $P_1$ et $P_2 \cdots P_k$.
:::

**Où servent les hypothèses ?** « Premiers entre eux » donne la relation de Bézout. À chaque ligne, on utilise aussi que les polynômes en $u$ **commutent**. La dimension de $E$ peut être infinie.

:::exemple Application
Si $u^2 = u$, alors $X(X - 1)$ annule $u$. Donc $E = \text{Ker}\,u \oplus \text{Ker}(u - \text{Id}_E)$ : un projecteur est toujours diagonalisable en dimension finie.
:::

:::contre-exemple
Avec $P = Q = X$, qui ne sont pas premiers entre eux, et $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ : $\text{Ker}\,N^2$ est de dimension $2$, alors que $\text{Ker}\,N$ est de dimension $1$. La formule est fausse.
:::`
      },
      {
        title: r`5. Le théorème de Cayley-Hamilton`,
        content: r`:::idee
La formule de la comatrice est une égalité entre matrices de polynômes. On identifie les coefficients de chaque puissance de $X$. On multiplie chaque ligne par la bonne puissance de $A$, on additionne, et tout se simplifie.
:::

:::theoreme
Soit $A \in \mathcal{M}_n(\mathbb{K})$ et $\chi_A = \det(XI_n - A) = a_0 + a_1X + \dots + a_nX^n$, avec $a_n = 1$. Alors $\chi_A(A) = 0$, c'est-à-dire
$$a_0I_n + a_1A + \dots + a_nA^n = 0.$$
:::

:::demonstration
1. **La formule de la comatrice.** L'égalité $M\,{}^t\text{Com}(M) = \det(M)\,I_n$ reste vraie pour une matrice à coefficients dans $\mathbb{K}[X]$. Avec $M = XI_n - A$ et $B(X) = {}^t\text{Com}(XI_n - A)$ :
$$(XI_n - A)\,B(X) = \chi_A(X)\,I_n.$$
2. **Le degré.** Les coefficients de $B(X)$ sont, au signe près, des déterminants de taille $n - 1$. Ils sont de degré au plus $n - 1$. On écrit $B(X) = B_0 + XB_1 + \dots + X^{n-1}B_{n-1}$, avec des matrices $B_k \in \mathcal{M}_n(\mathbb{K})$.
3. **On identifie** les coefficients de $X^k$ :
$$\begin{aligned} -AB_0 & = a_0I_n, \\ B_{k-1} - AB_k & = a_kI_n \ \ (1 \le k < n), \\ B_{n-1} & = a_nI_n. \end{aligned}$$
4. **On multiplie** à gauche la relation d'indice $k$ par $A^k$, puis on additionne :
$$\begin{aligned} \chi_A(A) = {} & -AB_0 + A^nB_{n-1} \\[4pt] & + \sum_{k=1}^{n-1} \left(A^kB_{k-1} - A^{k+1}B_k\right). \end{aligned}$$
5. **La somme est télescopique.** Elle vaut $AB_0 - A^nB_{n-1}$. Il reste $\chi_A(A) = 0$.
:::

:::attention La fausse preuve
« $\chi_A(A) = \det(AI_n - A) = \det(0) = 0$ » est fausse. Le membre de gauche est une **matrice**, celui de droite un **nombre**. On n'a pas le droit de remplacer $X$ par $A$ à l'intérieur du déterminant.
:::

:::exemple Application : l'inverse
Si $A$ est inversible, $a_0 = \chi_A(0) = (-1)^n\det A \neq 0$. On isole $I_n$ :
$$\begin{aligned} & A^{-1} = -\frac{1}{a_0} \times {} \\ & \left(A^{n-1} + a_{n-1}A^{n-2} + \dots + a_1I_n\right). \end{aligned}$$
En taille $2$ : $A^2 - \text{tr}(A)A + \det(A)I_2 = 0$, donc $A^{-1} = \dfrac{1}{\det A}\left(\text{tr}(A)I_2 - A\right)$.
:::

:::question À l'étape 4, pourquoi multiplier par $A^k$ plutôt que remplacer directement $X$ par $A$ ?
Parce que $X$ commute avec toutes les matrices, alors que $A$ ne commute pas forcément avec les $B_k$. En passant par les coefficients, on n'utilise que des égalités entre matrices de $\mathcal{M}_n(\mathbb{K})$, qu'on a le droit de multiplier à gauche.
:::`
      },
      {
        title: r`6. Le lemme d'Abel et le rayon de convergence`,
        content: r`:::idee
Si les termes $a_nz_0^n$ restent bornés, alors en se rapprochant de $0$ on gagne un facteur $q^n$ avec $q < 1$. On compare à une série géométrique.
:::

:::theoreme Lemme d'Abel
Soit $\sum a_nz^n$ une série entière et $z_0 \neq 0$ un complexe tel que la suite $(a_nz_0^n)$ soit **bornée**. Alors, pour tout $z$ tel que $|z| < |z_0|$, la série $\sum a_nz^n$ converge **absolument**.
:::

:::demonstration
1. Il existe $M \ge 0$ tel que $|a_nz_0^n| \le M$ pour tout $n$.
2. Soit $|z| < |z_0|$. On pose $q = \dfrac{|z|}{|z_0|}$, donc $0 \le q < 1$.
3. Alors $|a_nz^n| = |a_nz_0^n|\,q^n \le Mq^n$.
4. La série géométrique $\sum Mq^n$ converge. Par comparaison, $\sum |a_nz^n|$ converge.
:::

:::theoreme Rayon de convergence
On pose $R = \sup\{\rho \ge 0 \mid (a_n\rho^n) \text{ est bornée}\}$, qui peut valoir $+\infty$.
• Si $|z| < R$, la série converge absolument.
• Si $|z| > R$, la suite $(a_nz^n)$ n'est pas bornée : la série diverge grossièrement.
:::

:::demonstration
1. Si $|z| < R$, par définition de la borne supérieure, il existe $\rho > |z|$ tel que $(a_n\rho^n)$ soit bornée. On applique le lemme d'Abel avec $z_0 = \rho$.
2. Si $|z| > R$, alors $|z|$ n'est pas dans l'ensemble. Donc $(a_nz^n)$ n'est pas bornée. Elle ne tend pas vers $0$ : la série diverge.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 235" width="420" height="235" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Disque de centre 0 et de rayon R dans le plan complexe. À l'intérieur, la série entière converge absolument. À l'extérieur, elle diverge grossièrement. Sur le cercle lui-même, le théorème ne permet pas de conclure." xmlns="http://www.w3.org/2000/svg"><defs><marker id="prf2-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><circle cx="180" cy="120" r="85" fill="var(--fig-vert, #047857)" fill-opacity="0.13" stroke="var(--fig-orange, #b45309)" stroke-width="2.6"/><line x1="60" y1="120" x2="312" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#prf2-g)"/><line x1="180" y1="228" x2="180" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#prf2-g)"/><circle cx="180" cy="120" r="3.5" fill="var(--text-main, #0f172a)"/><line x1="180" y1="120" x2="125.4" y2="54.9" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="148" y="108" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="end">R</text><text x="168" y="138" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="188" y="152" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="start">converge</text><text x="275" y="60" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">diverge</text><text x="275" y="76" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">grossièrement</text><text x="264" y="190" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-orange, #b45309)" text-anchor="start">sur le cercle :</text><text x="264" y="206" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-orange, #b45309)" text-anchor="start">on ne sait pas</text></svg>

:::exemple Sur le cercle, tout peut arriver
Ces trois séries ont pour rayon $1$ :
• $\sum z^n$ diverge en **tout** point du cercle $|z| = 1$ ;
• $\sum \dfrac{z^n}{n}$ diverge en $z = 1$ et converge en $z = -1$ ;
• $\sum \dfrac{z^n}{n^2}$ converge absolument sur **tout** le cercle.
:::

**Où sert l'hypothèse ?** On ne demande pas que la série converge en $z_0$, seulement que ses termes soient **bornés**. C'est plus faible, donc plus facile à vérifier.

:::question La série $\sum a_nz^n$ converge pour $z = 3$. Que peut-on dire de son rayon ?
Les termes $a_n3^n$ tendent vers $0$, donc ils sont bornés : $R \ge 3$. On ne sait pas si $R = 3$ ou $R > 3$. La suite de l'étude est en L3-SER.
:::`
      },
      {
        title: r`7. Dériver sous le signe intégrale`,
        content: r`:::idee
La dérivée est une limite de taux d'accroissement. Pour échanger cette limite et l'intégrale, on applique la convergence dominée. L'inégalité des accroissements finis donne la domination.
:::

:::theoreme
Soit $J$ et $I$ deux intervalles et $f : J \times I \to \mathbb{K}$. On suppose :
1. pour tout $x \in J$, $t \mapsto f(x, t)$ est continue par morceaux et intégrable sur $I$ ;
2. $\dfrac{\partial f}{\partial x}$ existe, est continue par rapport à $x$ et continue par morceaux par rapport à $t$ ;
3. il existe $\psi$ intégrable sur $I$ telle que $\left|\dfrac{\partial f}{\partial x}(x, t)\right| \le \psi(t)$ pour tous $x \in J$ et $t \in I$.

Alors $F(x) = \displaystyle\int_I f(x, t)\,dt$ est de classe $\mathcal{C}^1$ sur $J$ et $F'(x) = \displaystyle\int_I \dfrac{\partial f}{\partial x}(x, t)\,dt$.
:::

:::demonstration
1. **Une suite quelconque.** Soit $x \in J$ et $(x_n)$ une suite de $J$ qui tend vers $x$, avec $x_n \neq x$ pour tout $n$.
2. **Les taux d'accroissement.** On pose $g_n(t) = \dfrac{f(x_n, t) - f(x, t)}{x_n - x}$. Par linéarité de l'intégrale, $\dfrac{F(x_n) - F(x)}{x_n - x} = \displaystyle\int_I g_n(t)\,dt$.
3. **Convergence simple.** Pour $t$ fixé, $g_n(t) \to \dfrac{\partial f}{\partial x}(x, t)$ : c'est la définition de la dérivée partielle.
4. **Domination.** Pour $t$ fixé, la dérivée de $x \mapsto f(x, t)$ est bornée par $\psi(t)$. L'inégalité des accroissements finis donne $|f(x_n, t) - f(x, t)| \le \psi(t)\,|x_n - x|$. Donc $|g_n(t)| \le \psi(t)$.
5. **Conclusion.** Par convergence dominée, $\dfrac{F(x_n) - F(x)}{x_n - x} \to \displaystyle\int_I \dfrac{\partial f}{\partial x}(x, t)\,dt$. C'est vrai pour toute suite $(x_n)$, donc $F$ est dérivable en $x$.
6. **$F'$ est continue.** Si $x_n \to x$, alors $\dfrac{\partial f}{\partial x}(x_n, t) \to \dfrac{\partial f}{\partial x}(x, t)$ et ces fonctions sont dominées par $\psi$. Par convergence dominée, $F'(x_n) \to F'(x)$.
:::

**Où servent les hypothèses ?**
• l'hypothèse 1 donne l'existence de $F(x)$ ;
• l'hypothèse 2 sert à l'étape 3 et à l'étape 6 ;
• l'hypothèse 3 sert aux étapes 4 et 6. Il suffit de l'avoir sur chaque segment de $J$.

:::remarque Égalité ou inégalité des accroissements finis ?
Si $f$ est à valeurs réelles, on peut écrire $f(x_n, t) - f(x, t) = (x_n - x)\dfrac{\partial f}{\partial x}(\theta, t)$ avec $\theta$ entre $x$ et $x_n$. Cette **égalité** est fausse pour une fonction à valeurs complexes. L'**inégalité** reste vraie dans les deux cas.
:::

:::exemple
$F(x) = \displaystyle\int_0^{+\infty} e^{-t^2}\cos(xt)\,dt$. La dérivée partielle $-t\sin(xt)\,e^{-t^2}$ est dominée par $te^{-t^2}$. Donc $F'(x) = -\displaystyle\int_0^{+\infty} te^{-t^2}\sin(xt)\,dt$. La méthode complète de calcul est en L2-PAR.
:::

:::question La domination $\left|\frac{\partial f}{\partial x}(x, t)\right| \le t\,e^{-xt}$, pour $x > 0$, convient-elle ?
Non, elle dépend de $x$. Pour $x \ge a > 0$, on majore encore : $te^{-xt} \le te^{-at}$, qui est intégrable et ne dépend plus de $x$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Démontrer une inégalité avec un trinôme toujours positif',
        example: r`Démontrer que $\left(\displaystyle\sum_{k=1}^n x_k\right)^2 \le n\displaystyle\sum_{k=1}^n x_k^2$ pour tous réels $x_1, \dots, x_n$.`,
        steps: [
          r`**Choisir l'espace et les vecteurs.** Dans $\mathbb{R}^n$, on prend $x = (x_1, \dots, x_n)$ et $y = (1, \dots, 1)$. Alors $\langle x, y \rangle = \sum x_k$ et $\|y\|^2 = n$.`,
          r`**Écrire un trinôme positif.** $P(t) = \|x + ty\|^2 = nt^2 + 2t\sum x_k + \sum x_k^2 \ge 0$. Son coefficient dominant $n$ n'est pas nul.`,
          r`**Utiliser le discriminant.** $4\left(\sum x_k\right)^2 - 4n\sum x_k^2 \le 0$ : c'est l'inégalité.`,
          r`**Étudier l'égalité.** Le discriminant est nul quand $x = -t_0y$, c'est-à-dire quand tous les $x_k$ sont égaux.`,
          r`**Contrôle.** Pour $x_k = k$ et $n = 3$ : $6^2 = 36$ et $3 \times 14 = 42$. On a bien $36 \le 42$.`
        ]
      },
      {
        title: 'Méthode : Faire une récurrence sur la dimension avec un sous-espace stable',
        example: r`Soit $u$ un endomorphisme d'un espace euclidien $E$ tel que $\langle u(x), y \rangle = \langle x, u(y) \rangle$ et $\langle u(x), x \rangle \ge 0$ pour tous $x, y$. Construire $v$ symétrique tel que $v^2 = u$.`,
        steps: [
          r`**Trouver un premier vecteur.** Le théorème spectral donne $e_1$ de norme $1$ avec $u(e_1) = \lambda_1e_1$. De plus $\lambda_1 = \langle u(e_1), e_1 \rangle \ge 0$.`,
          r`**Trouver l'espace qui reste.** L'orthogonal $H$ de $e_1$ est stable par $u$, et $u$ y vérifie les mêmes hypothèses. Sa dimension est $n - 1$.`,
          r`**Appliquer l'hypothèse de récurrence.** Il existe $w$ symétrique sur $H$ tel que $w^2$ soit la restriction de $u$ à $H$.`,
          r`**Recoller.** On définit $v(e_1) = \sqrt{\lambda_1}\,e_1$ et $v = w$ sur $H$. Alors $v^2 = u$ sur $e_1$ et sur $H$, donc partout.`,
          r`**Vérifier ce qu'on a promis.** Dans une base orthonormée adaptée à $\mathbb{R}e_1 \oplus H$, la matrice de $v$ est formée de deux blocs symétriques : $v$ est symétrique. Ne pas oublier l'initialisation : en dimension $1$, on prend $v = \sqrt{\lambda_1}\,\text{Id}$.`
        ]
      },
      {
        title: 'Méthode : Rédiger une preuve par convergence dominée',
        example: r`Soit $f$ continue et bornée sur $[0 ; +\infty[$. Démontrer que $\displaystyle\int_0^{+\infty} ne^{-nt}f(t)\,dt \to f(0)$.`,
        steps: [
          r`**Préparer l'intégrale.** Telle quelle, l'intégrande n'est pas dominée. On pose $s = nt$ : l'intégrale devient $\displaystyle\int_0^{+\infty} e^{-s}f\left(\dfrac{s}{n}\right)ds$.`,
          r`**Convergence simple.** Pour $s$ fixé, $\dfrac{s}{n} \to 0$ et $f$ est continue en $0$. Donc $e^{-s}f\left(\dfrac{s}{n}\right) \to e^{-s}f(0)$.`,
          r`**Domination.** Soit $M$ tel que $|f| \le M$. Alors $\left|e^{-s}f\left(\dfrac{s}{n}\right)\right| \le Me^{-s}$, intégrable sur $[0 ; +\infty[$ et indépendante de $n$.`,
          r`**Conclure en citant le théorème.** Par convergence dominée, la limite est $\displaystyle\int_0^{+\infty} e^{-s}f(0)\,ds = f(0)$.`,
          r`**Contrôle.** Pour $f = 1$, l'intégrale vaut $1$ pour tout $n \ge 1$.`
        ]
      }
    ],
    traps: [
      r`Cauchy-Schwarz : ne pas oublier le cas du vecteur nul, où il n'y a plus de trinôme du second degré.`,
      r`Projection : la formule $\sum \langle x, e_i \rangle\,e_i$ demande une base **orthonormée** de $F$.`,
      r`Théorème spectral : la matrice doit être symétrique **réelle**, et écrite dans une base **orthonormée**.`,
      r`Lemme des noyaux : pour plusieurs polynômes, il faut qu'ils soient premiers entre eux **deux à deux**.`,
      r`Cayley-Hamilton : $\det(AI_n - A) = 0$ ne prouve rien, car $\chi_A(A)$ est une matrice.`,
      r`Lemme d'Abel : il ne dit rien sur le cercle $|z| = |z_0|$. Il faut $|z| < |z_0|$ **strictement**.`,
      r`Dérivation sous l'intégrale : la domination porte sur la **dérivée partielle** et ne dépend pas de $x$.`
    ],
    recap: [
      r`Cauchy-Schwarz : trinôme $\|tx + y\|^2 \ge 0$, donc discriminant $\le 0$.`,
      r`Projection : $p(x) = \sum \langle x, e_i \rangle\,e_i$, puis $x - p(x) \perp F$, puis Pythagore.`,
      r`Spectral : valeur propre réelle avec $\,{}^t\overline{X}AX$, orthogonal stable, récurrence.`,
      r`Noyaux : Bézout $UP + VQ = 1$, donc $x = (UP)(u)(x) + (VQ)(u)(x)$.`,
      r`Cayley-Hamilton : $(XI_n - A)B(X) = \chi_A(X)I_n$, identification, multiplication par $A^k$, somme télescopique.`,
      r`Abel : $|a_nz^n| \le Mq^n$ avec $q = \dfrac{|z|}{|z_0|} < 1$.`,
      r`Dérivation sous l'intégrale : taux d'accroissement, inégalité des accroissements finis, convergence dominée.`
    ],
    flashcards: [
      { q: r`Quel trinôme utilise-t-on pour démontrer l'inégalité de Cauchy-Schwarz ?`, a: r`$P(t) = \|tx + y\|^2 = \|x\|^2t^2 + 2\langle x, y \rangle t + \|y\|^2$. Il est toujours positif, donc son discriminant est négatif ou nul.` },
      { q: r`Quand l'inégalité de Cauchy-Schwarz est-elle une égalité ?`, a: r`Si et seulement si $x$ et $y$ sont colinéaires.` },
      { q: r`Comment prouve-t-on que $p(x)$ est le point de $F$ le plus proche de $x$ ?`, a: r`Par Pythagore : $\|x - y\|^2 = \|x - p(x)\|^2 + \|p(x) - y\|^2$ pour tout $y \in F$.` },
      { q: r`Pourquoi l'orthogonal d'un vecteur propre $e_1$ d'un endomorphisme symétrique est-il stable ?`, a: r`Si $y \perp e_1$, alors $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle = \lambda_1\langle y, e_1 \rangle = 0$.` },
      { q: r`Quel est le point de départ de la preuve du lemme des noyaux ?`, a: r`La relation de Bézout $UP + VQ = 1$, dans laquelle on remplace $X$ par $u$.` },
      { q: r`Quelle identité est le point de départ de la preuve de Cayley-Hamilton par la comatrice ?`, a: r`$(XI_n - A)\;{}^t\text{Com}(XI_n - A) = \chi_A(X)\,I_n$.` },
      { q: r`Que donne le lemme d'Abel si $(a_nz_0^n)$ est bornée ?`, a: r`La convergence absolue de $\sum a_nz^n$ pour tout $z$ tel que $|z| < |z_0|$, par comparaison avec une série géométrique.` },
      { q: r`Comment définit-on le rayon de convergence d'une série entière ?`, a: r`$R$ est la borne supérieure des $\rho \ge 0$ tels que la suite $(a_n\rho^n)$ soit bornée.` },
      { q: r`Dans la preuve de la dérivation sous l'intégrale, d'où vient la domination des taux d'accroissement ?`, a: r`De l'inégalité des accroissements finis : $|f(x_n, t) - f(x, t)| \le \psi(t)\,|x_n - x|$.` }
    ]
  };
})();
