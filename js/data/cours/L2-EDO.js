/**
 * Cours L2-EDO : équations et systèmes différentiels. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-EDO'] = {
    title: r`L2-EDO : Équations différentielles linéaires et systèmes différentiels`,
    domain: 'Équations Différentielles & Systèmes Dynamiques',
    intro: r`Un café refroidit d'autant plus vite qu'il est plus chaud que la pièce. Un ressort est ramené d'autant plus fort qu'il est étiré. Dans les deux cas, on ne connaît pas la fonction cherchée : on connaît une **relation entre elle et ses dérivées**. C'est une équation différentielle.

**La question du chapitre :** comment trouver toutes les fonctions qui vérifient une telle relation ? Et quand aucune formule n'existe, que peut-on dire quand même de leur comportement ?`,
    prerequis: [
      { id: 'L1-INT', pour: 'primitives et intégration par parties' },
      { id: 'L1-APP', pour: 'espaces vectoriels, applications linéaires, dimension' },
      { id: 'L2-RED1', pour: 'valeurs propres et diagonalisation' },
      { id: 'L2-SER', pour: 'séries absolument convergentes' }
    ],
    objectives: [
      r`Résoudre une équation linéaire d'ordre 1 par variation de la constante.`,
      r`Résoudre une équation d'ordre 2 à coefficients constants, même en cas de résonance.`,
      r`Décrire l'ensemble des solutions d'une équation linéaire et utiliser le wronskien.`,
      r`Appliquer la variation des constantes à l'ordre 2.`,
      r`Résoudre $X' = AX$ avec l'exponentielle de matrice, que $A$ soit diagonalisable ou non.`,
      r`Résoudre une équation à variables séparables et donner son intervalle de résolution.`,
      r`Étudier le comportement des solutions sans les calculer : équilibres et stabilité.`
    ],
    keyPoints: [
      {
        title: r`1. Équations linéaires d'ordre 1`,
        content: r`On étudie $(E) : y' + a(t)\,y = b(t)$, où $a$ et $b$ sont **continues** sur un intervalle $I$. On note $A$ une primitive de $a$ sur $I$, et $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.

On commence par l'équation **homogène**, sans second membre.

:::theoreme Équation homogène
Les solutions de $y' + a(t)\,y = 0$ sur $I$ sont les fonctions $y(t) = C e^{-A(t)}$, avec $C \in \mathbb{K}$.
:::

:::demonstration
On dérive le produit $z(t) = y(t)\, e^{A(t)}$ : $z' = (y' + a y)\, e^{A}$. Comme $e^A$ ne s'annule pas, $y' + ay = 0$ équivaut à $z' = 0$. Sur un **intervalle**, cela signifie que $z$ est constante : $y e^A = C$.
:::

:::theoreme Équation complète
Si $y_p$ est **une** solution de $(E)$, toutes les solutions de $(E)$ sont
$$y(t) = y_p(t) + C e^{-A(t)}, \quad C \in \mathbb{K}.$$
:::

En effet, $y$ est solution de $(E)$ si et seulement si $y - y_p$ est solution de l'équation homogène. Il reste à trouver **une** solution particulière.

:::methode Variation de la constante
On cherche $y_p(t) = C(t)\, e^{-A(t)}$ : la constante devient une fonction. En remplaçant dans $(E)$, les termes en $C(t)$ s'annulent et il reste
$$C'(t) = b(t)\, e^{A(t)}.$$
On calcule ensuite une primitive.
:::

:::exemple
$y' + \frac{1}{t}\,y = 1$ sur $]0 ; +\infty[$.
1. $A(t) = \ln t$, donc les solutions homogènes sont $\frac{C}{t}$.
2. $C'(t) = 1 \times t$, donc $C(t) = \frac{t^2}{2}$ convient et $y_p(t) = \frac{t}{2}$.
3. Les solutions sont $y(t) = \frac{t}{2} + \frac{C}{t}$.
:::

:::propriete Condition initiale
Pour tout $t_0 \in I$ et tout $y_0 \in \mathbb{K}$, il existe une **unique** solution de $(E)$ sur $I$ telle que $y(t_0) = y_0$.
:::

:::question Pour $y' + 3y = 6$, faut-il utiliser la variation de la constante ?
Non. Coefficient et second membre sont constants : on cherche une solution **constante**, $3c = 6$, donc $c = 2$. Les solutions sont $y(t) = 2 + Ce^{-3t}$.
:::`
      },
      {
        title: r`2. Existence et unicité : le théorème de Cauchy-Lipschitz linéaire`,
        content: r`:::idee
Si on connaît l'état d'un système à un instant et la règle qui fixe son évolution, alors tout son avenir et tout son passé sont déterminés.
:::

Pour traiter plusieurs fonctions inconnues à la fois, on les range dans un vecteur $X(t)$.

:::theoreme Cauchy-Lipschitz linéaire (admis)
Soient $I$ un intervalle, $A : I \to \mathcal{M}_n(\mathbb{K})$ et $B : I \to \mathbb{K}^n$ **continues**. Pour tout $t_0 \in I$ et tout $X_0 \in \mathbb{K}^n$, le problème
$$\begin{cases} X' = A(t)\,X + B(t) \\ X(t_0) = X_0 \end{cases}$$
a une **unique** solution, et elle est définie sur **tout** $I$.
:::

:::propriete Une équation d'ordre $n$ est un système
L'équation $y'' + a(t)\,y' + b(t)\,y = f(t)$ s'écrit $X' = A(t)X + B(t)$ avec
$$X = \begin{pmatrix} y \\ y' \end{pmatrix}, \quad A = \begin{pmatrix} 0 & 1 \\ -b & -a \end{pmatrix},$$
et $B = \begin{pmatrix} 0 \\ f \end{pmatrix}$.
Il y a donc une unique solution avec $y(t_0)$ et $y'(t_0)$ imposés. À l'ordre $n$, on impose $y(t_0), y'(t_0), \dots, y^{(n-1)}(t_0)$.
:::

:::exemple
Si $y'' + ty' + e^t y = 0$, $y(0) = 0$ et $y'(0) = 0$, alors $y$ est la fonction nulle : elle est solution, et il n'y en a qu'une. On le sait sans aucun calcul.
:::

:::attention L'équation doit être résolue
Le coefficient de la dérivée la plus haute doit valoir $1$. Pour $t y' - y = 0$ sur $\mathbb{R}$, les solutions sont $y = Ct$. Toutes valent $0$ en $0$ : le problème $y(0) = 1$ n'a **aucune** solution, et $y(0) = 0$ en a une **infinité**. On ne peut pas diviser par $t$ en $0$.
:::

:::question $y_1(t) = t$ et $y_2(t) = \sin t$ peuvent-elles être solutions d'une même équation $y'' + a(t)y' + b(t)y = 0$, avec $a$ et $b$ continues sur $\mathbb{R}$ ?
Non. Elles ont les mêmes valeurs initiales en $0$ : $y(0) = 0$ et $y'(0) = 1$. Par unicité, elles seraient égales.
:::`
      },
      {
        title: r`3. Combien de solutions ? Structure et wronskien`,
        content: r`:::theoreme Dimension de l'espace des solutions
L'ensemble $\mathcal{S}_H$ des solutions sur $I$ de $X' = A(t)X$, avec $A(t)$ de taille $n$, est un espace vectoriel de **dimension $n$**.
:::

:::demonstration
On fixe $t_0 \in I$ et on considère $\Phi : X \mapsto X(t_0)$, de $\mathcal{S}_H$ dans $\mathbb{K}^n$.
1. $\mathcal{S}_H$ est un espace vectoriel, car l'équation est linéaire ; $\Phi$ est linéaire.
2. **Surjectivité.** Pour tout $X_0$, Cauchy-Lipschitz donne une solution telle que $X(t_0) = X_0$.
3. **Injectivité.** Si $X(t_0) = 0$, alors $X$ et la fonction nulle ont la même condition initiale. Par unicité, $X = 0$.
4. $\Phi$ est un isomorphisme, donc $\dim \mathcal{S}_H = n$.
:::

:::corollaire
• Pour $y'' + a(t)y' + b(t)y = 0$, il suffit de trouver **deux** solutions non proportionnelles $y_1$ et $y_2$. Toutes les autres sont $C_1y_1 + C_2y_2$.
• Avec second membre, les solutions sont $y_p + C_1y_1 + C_2y_2$ : c'est un espace **affine**.
:::

Comment vérifier que deux solutions sont bien indépendantes ? On calcule un déterminant.

:::definition Wronskien
Pour deux solutions $y_1$ et $y_2$ de $y'' + a(t)y' + b(t)y = 0$, le **wronskien** est
$$W = \begin{vmatrix} y_1 & y_2 \\ y_1' & y_2' \end{vmatrix} = y_1y_2' - y_1'y_2.$$
Pour $n$ solutions d'un système, c'est $W(t) = \det(X_1(t), \dots, X_n(t))$.
:::

:::theoreme
Ou bien $W$ ne s'annule **jamais**, ou bien $W$ est **identiquement nul**. Les solutions forment une base de $\mathcal{S}_H$ si et seulement si $W(t_0) \neq 0$ en un point $t_0$.
:::

:::demonstration
1. Supposons $W(t_0) = 0$. Il existe des $c_i$ non tous nuls tels que $\sum c_i X_i(t_0) = 0$.
2. La solution $Y = \sum c_i X_i$ est nulle en $t_0$, donc nulle partout par unicité. Ainsi $W(t) = 0$ pour tout $t$, et la famille est liée.
3. Si $W(t_0) \neq 0$, les vecteurs $X_i(t_0)$ forment une base de $\mathbb{K}^n$. Comme $\Phi$ est un isomorphisme, $(X_1, \dots, X_n)$ est une base de $\mathcal{S}_H$.
:::

:::propriete
Pour $y'' + a(t)y' + b(t)y = 0$ : $W' = -a(t)\,W$. Donc $W(t) = W(t_0)\, \exp\left(-\int_{t_0}^{t} a(s)\, ds\right)$.
:::

En effet, $W' = y_1y_2'' - y_1''y_2$ (les termes en $y_1'y_2'$ s'annulent), et on remplace $y_i''$ par $-ay_i' - by_i$.

:::exemple
Pour $y'' + y = 0$, $\cos$ et $\sin$ sont solutions et $W = \cos^2 t + \sin^2 t = 1 \neq 0$. Toutes les solutions sont donc $C_1 \cos t + C_2 \sin t$.
:::

:::question La somme de deux solutions de $y'' + y = 1$ est-elle une solution ?
Non : si $y_1$ et $y_2$ sont solutions, $y_1 + y_2$ vérifie $y'' + y = 2$. Avec un second membre, on n'a pas un espace vectoriel. C'est la **différence** de deux solutions qui vérifie l'équation homogène.
:::`
      },
      {
        title: r`4. Ordre 2 à coefficients constants`,
        content: r`On étudie $a y'' + b y' + c y = 0$, où $a$, $b$, $c$ sont des **réels constants** et $a \neq 0$. On cherche des solutions de la forme $e^{rt}$ : en remplaçant, on trouve une équation du second degré.

:::theoreme Équation homogène
Soit $\Delta$ le discriminant de l'**équation caractéristique** $ar^2 + br + c = 0$. Les solutions réelles sont, avec $C_1, C_2 \in \mathbb{R}$ :

| $\Delta$ | Racines | Solutions |
|:---:|:---:|:---|
| $\Delta > 0$ | $r_1 \neq r_2$ réelles | $C_1e^{r_1t} + C_2e^{r_2t}$ |
| $\Delta = 0$ | $r_0$ double | $(C_1 + C_2t)\,e^{r_0t}$ |
| $\Delta < 0$ | $\alpha \pm i\beta$ | $e^{\alpha t}\big(C_1\cos(\beta t) + C_2\sin(\beta t)\big)$ |
:::

:::demonstration
On vérifie par le calcul que les deux fonctions proposées sont solutions. Elles ne sont pas proportionnelles. Comme l'espace des solutions est de dimension $2$, elles en forment une base.
:::

:::exemple
• $y'' - 5y' + 6y = 0$ : racines $2$ et $3$, donc $y = C_1e^{2t} + C_2e^{3t}$.
• $y'' + 2y' + 5y = 0$ : $\Delta = -16$, racines $-1 \pm 2i$, donc $y = e^{-t}\big(C_1\cos(2t) + C_2\sin(2t)\big)$.
:::

Pour un second membre qui est un polynôme fois une exponentielle, on connaît d'avance la forme d'une solution.

:::propriete Second membre $P(t)\,e^{mt}$
Soient $P$ un polynôme et $m \in \mathbb{C}$. Il existe une solution particulière $y_p(t) = Q(t)\, e^{mt}$, où $Q$ est un polynôme de degré :
• $\deg P$ si $m$ n'est **pas** racine de l'équation caractéristique ;
• $\deg P + 1$ si $m$ est racine **simple** ;
• $\deg P + 2$ si $m$ est racine **double**.
:::

Quand $m$ est racine, on parle de **résonance** : le second membre pousse le système à son propre rythme, et la réponse contient un facteur $t$ (ou $t^2$).

:::exemple Sans résonance
$y'' + y = 2e^{t}$ : $1$ n'est pas racine de $r^2 + 1$. On cherche $y_p = \lambda e^t$ : $2\lambda e^t = 2e^t$, donc $\lambda = 1$ et $y_p = e^t$.
:::

:::remarque Second membre $\cos(\omega t)$ ou $\sin(\omega t)$
On résout avec $e^{i\omega t}$, puis on prend la partie réelle (pour le cosinus) ou imaginaire (pour le sinus).
:::

:::question Quelle forme de solution particulière chercher pour $y'' - 4y' + 4y = e^{2t}$ ?
$2$ est racine **double** de $r^2 - 4r + 4 = (r - 2)^2$. On cherche donc $y_p = \lambda t^2 e^{2t}$. En remplaçant, $2\lambda e^{2t} = e^{2t}$, donc $\lambda = \frac{1}{2}$.
:::`
      },
      {
        title: r`5. Variation des constantes à l'ordre 2`,
        content: r`Si le second membre n'est pas de la forme précédente, ou si $a$ et $b$ dépendent de $t$, on utilise une méthode générale. Elle demande de connaître déjà deux solutions de l'équation homogène.

:::theoreme
Soit $(y_1, y_2)$ une base des solutions de $y'' + a(t)y' + b(t)y = 0$, de wronskien $W$. Une solution particulière de $y'' + a(t)y' + b(t)y = f(t)$ est $y_p = c_1(t)\,y_1 + c_2(t)\,y_2$, où
$$\begin{cases} c_1'\,y_1 + c_2'\,y_2 = 0 \\ c_1'\,y_1' + c_2'\,y_2' = f \end{cases}$$
c'est-à-dire $c_1' = -\dfrac{f\,y_2}{W}$ et $c_2' = \dfrac{f\,y_1}{W}$.
:::

:::demonstration
1. On cherche $y = c_1y_1 + c_2y_2$. Il y a deux fonctions inconnues pour une seule équation : on peut imposer une condition de plus. On choisit $c_1'y_1 + c_2'y_2 = 0$.
2. Alors $y' = c_1y_1' + c_2y_2'$, sans terme en $c_1'$ ni $c_2'$.
3. On dérive encore : $y'' = c_1y_1'' + c_2y_2'' + c_1'y_1' + c_2'y_2'$.
4. Dans $y'' + ay' + by$, les termes en $c_1$ et en $c_2$ s'annulent, car $y_1$ et $y_2$ sont solutions de l'équation homogène. Il reste $c_1'y_1' + c_2'y_2' = f$.
5. Le déterminant du système est $W(t)$, qui ne s'annule pas. Les formules de Cramer donnent $c_1'$ et $c_2'$.
:::

:::exemple Intégrer deux fois
Pour $y'' = f(t)$, on prend $y_1 = 1$ et $y_2 = t$, avec $W = 1$. Donc $c_1' = -t f(t)$ et $c_2' = f(t)$, ce qui donne $c_1(t) = -\int_0^t s f(s)\, ds$ et $c_2(t) = \int_0^t f(s)\, ds$. On obtient la solution nulle en $0$ ainsi que sa dérivée :
$$y(t) = \int_0^t (t - s) f(s)\, ds.$$
:::

:::attention
La formule suppose que le coefficient de $y''$ est $1$. Sinon, on divise d'abord toute l'équation, **y compris le second membre**.
:::

:::question Peut-on oublier les constantes d'intégration dans $c_1$ et $c_2$ ?
Oui, si on cherche seulement **une** solution particulière. Si on les garde, $c_1 = \dots + C_1$ et $c_2 = \dots + C_2$, on obtient directement toutes les solutions.
:::`
      },
      {
        title: r`6. Systèmes $X' = AX$ : l'exponentielle de matrice`,
        content: r`Pour une seule inconnue, $x' = ax$ a pour solutions $x(t) = e^{ta}x(0)$. On garde la même formule pour un système à coefficients **constants**, en donnant un sens à $e^{tA}$.

:::definition Exponentielle d'une matrice
Pour $A \in \mathcal{M}_n(\mathbb{K})$, on pose
$$e^A = \sum_{k=0}^{+\infty} \frac{A^k}{k!} = I_n + A + \frac{A^2}{2!} + \dots$$
:::

La série converge toujours : pour une norme telle que $\|AB\| \le \|A\|\,\|B\|$, on a $\left\|\frac{A^k}{k!}\right\| \le \frac{\|A\|^k}{k!}$, terme d'une série convergente.

:::propriete À savoir utiliser
• $\frac{d}{dt}\, e^{tA} = A\, e^{tA} = e^{tA} A$.
• $e^{tA}$ est inversible, d'inverse $e^{-tA}$.
• Si $AB = BA$, alors $e^{A+B} = e^A e^B$.
• $\det(e^A) = e^{\text{tr}(A)}$.
:::

:::theoreme
La solution de $X' = AX$, $X(0) = X_0$ est $X(t) = e^{tA} X_0$.
:::

:::demonstration
1. $X(t) = e^{tA}X_0$ vérifie $X' = Ae^{tA}X_0 = AX$ et $X(0) = X_0$.
2. Elle est la seule. Si $X$ est une solution, on pose $Y(t) = e^{-tA}X(t)$. Alors $Y' = -Ae^{-tA}X + e^{-tA}AX = 0$, donc $Y$ est constante, égale à $X_0$. Ainsi $X(t) = e^{tA}X_0$.
:::

La matrice $e^{tA}$ s'appelle la **matrice de transition** : elle fait passer de l'état initial à l'état à l'instant $t$.

:::theoreme Cas diagonalisable
Si $A = PDP^{-1}$ avec $D = \text{diag}(\lambda_1, \dots, \lambda_n)$, alors $e^{tA} = P\,\text{diag}(e^{\lambda_1t}, \dots, e^{\lambda_nt})\,P^{-1}$.

Les solutions de $X' = AX$ sont
$$X = C_1e^{\lambda_1t}V_1 + \dots + C_ne^{\lambda_nt}V_n,$$
où $(V_1, \dots, V_n)$ est une base de vecteurs propres.
:::

:::exemple
$x' = x + y$ et $y' = 4x + y$. La matrice $\begin{pmatrix} 1 & 1 \\ 4 & 1 \end{pmatrix}$ a pour valeurs propres $3$ et $-1$, de vecteurs propres $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ et $\begin{pmatrix} 1 \\ -2 \end{pmatrix}$. Donc
$$X = C_1e^{3t}\begin{pmatrix} 1 \\ 2 \end{pmatrix} + C_2e^{-t}\begin{pmatrix} 1 \\ -2 \end{pmatrix}.$$
:::

On n'a pas besoin de $P^{-1}$ pour résoudre le système : les vecteurs propres suffisent.

:::contre-exemple $e^{A+B}$ et $e^Ae^B$ peuvent être différents
Soient $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$. Comme $A^2 = B^2 = 0$, $e^Ae^B = (I_2 + A)(I_2 + B) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$. En revanche, $A + B$ est symétrique et ses deux coefficients diagonaux jouent le même rôle : dans $e^{A+B}$, ils sont **égaux**.
:::

:::question Pour $D = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}$, que vaut $e^{tD}$ ? Pourquoi les coefficients nuls ne deviennent-ils pas $e^0 = 1$ ?
$e^{tD} = \begin{pmatrix} e^{2t} & 0 \\ 0 & e^{-t} \end{pmatrix}$. On n'applique pas l'exponentielle à chaque coefficient : on additionne les puissances de $tD$, dont les coefficients hors diagonale restent nuls.
:::`
      },
      {
        title: r`7. Calculer $e^{tA}$ quand $A$ n'est pas diagonalisable`,
        content: r`En dimension $2$, il n'y a que trois situations. Tout dépend des valeurs propres de $A$.

:::theoreme Matrice réelle $2 \times 2$
1. **Deux valeurs propres réelles distinctes** : $A$ est diagonalisable (partie 6).
2. **Une valeur propre double $\lambda$** : $e^{tA} = e^{\lambda t}\big(I_2 + t(A - \lambda I_2)\big)$.
3. **Deux valeurs propres complexes $\alpha \pm i\beta$**, avec $\beta \neq 0$ :
$$e^{tA} = e^{\alpha t}\Big(\cos(\beta t)\, I_2 + \tfrac{\sin(\beta t)}{\beta}\,M\Big),$$
où $M = A - \alpha I_2$.
:::

:::demonstration
**Cas 2.** On pose $N = A - \lambda I_2$. Le polynôme caractéristique est $(X - \lambda)^2$, donc $N^2 = 0$ (théorème de Cayley-Hamilton). Comme $\lambda I_2$ et $N$ commutent, $e^{tA} = e^{\lambda t}e^{tN}$, et la série de $e^{tN}$ s'arrête : $e^{tN} = I_2 + tN$.

**Cas 3.** Pour $M = A - \alpha I_2$, le polynôme caractéristique de $A$ est $(X - \alpha)^2 + \beta^2$, donc $M^2 = -\beta^2 I_2$. On sépare la série de $e^{tM}$ en puissances paires et impaires de $M$ : on reconnaît les séries de $\cos(\beta t)$ et de $\sin(\beta t)$.
:::

:::exemple Une rotation
$A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ a pour valeurs propres $\pm i$ : $\alpha = 0$ et $\beta = 1$. Donc
$e^{tA} = \cos t\, I_2 + \sin t\, A$, soit
$$e^{tA} = \begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix}.$$
:::

:::exemple Une matrice nilpotente
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ vérifie $A^2 = 0$, donc $e^{tA} = I_2 + tA = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$.
:::

En dimension quelconque, on écrit $A = D + N$ avec $D$ diagonalisable, $N$ nilpotente et $DN = ND$ (décomposition de Dunford, L2-RED2). Alors $e^{tA} = e^{tD}e^{tN}$.

:::propriete Avec second membre
Pour $X' = AX + B(t)$, on cherche une solution particulière $X_p(t) = e^{tA}C(t)$. Il reste $C'(t) = e^{-tA}B(t)$ : c'est encore la variation de la constante.
:::

:::question Pour quelles matrices $2 \times 2$ réelles les solutions contiennent-elles des sinus et des cosinus ?
Celles dont les valeurs propres ne sont pas réelles, c'est-à-dire quand $\text{tr}(A)^2 - 4\det(A) < 0$. Les solutions oscillent, et le facteur $e^{\alpha t}$ les amortit si $\alpha < 0$ ou les amplifie si $\alpha > 0$.
:::`
      },
      {
        title: r`8. Équations à variables séparables`,
        content: r`On sort maintenant du cadre linéaire. On étudie $y' = a(t)\, g(y)$, où $a$ est continue sur un intervalle $I$ et $g$ de classe $\mathcal{C}^1$ sur un intervalle ouvert $J$.

:::theoreme Cauchy-Lipschitz (admis)
Pour tout $(t_0, y_0) \in I \times J$, il existe une unique solution **maximale** telle que $y(t_0) = y_0$. Deux solutions égales en un point sont égales partout où elles sont toutes deux définies.
:::

« Maximale » veut dire : définie sur le plus grand intervalle possible. Cet intervalle peut être **plus petit** que $I$.

:::propriete Solutions constantes
Si $g(c) = 0$, la fonction constante $y = c$ est solution. Par unicité, aucune autre solution ne prend la valeur $c$.
:::

Pour toutes les autres solutions, $g(y(t))$ ne s'annule jamais : on a le droit de diviser.

:::methode Séparer les variables
1. On met à part les solutions constantes.
2. On écrit $\frac{y'}{g(y)} = a(t)$ et on calcule une primitive de chaque côté : $G(y(t)) = A(t) + C$, où $G' = \frac{1}{g}$ et $A' = a$.
3. On trouve $C$ avec la condition initiale, puis on isole $y$. C'est possible, car $G$ est strictement monotone.
4. On cherche sur quel intervalle le résultat a un sens.
:::

:::exemple Une solution qui explose
$y' = y^2$ avec $y(0) = 1$. On écrit $\frac{y'}{y^2} = 1$, donc $-\frac{1}{y} = t + C$, et $C = -1$. Ainsi
$$y(t) = \frac{1}{1 - t} \quad \text{sur } {]-\infty ; 1[}.$$
L'équation a un sens pour tout $t$, mais cette solution tend vers $+\infty$ quand $t \to 1$.
:::

:::attention
Pour une équation **linéaire**, les solutions sont définies sur tout $I$. Pour une équation non linéaire, il faut toujours préciser l'intervalle.
:::

:::propriete Équation logistique
Soient $r, K > 0$ et $y_0 > 0$. La solution de $y' = ry\left(1 - \frac{y}{K}\right)$ avec $y(0) = y_0$ est
$$y(t) = \frac{K}{1 + Be^{-rt}}, \quad B = \frac{K - y_0}{y_0}.$$
Elle tend vers $K$ en $+\infty$. Elle est définie sur $\mathbb{R}$ si $y_0 \le K$, et seulement sur un intervalle $]t^* ; +\infty[$ avec $t^* < 0$ si $y_0 > K$.
:::

Ce modèle décrit une population qui grandit, puis se stabilise faute de ressources.

:::question Pour $y' = 3|y|^{2/3}$, les fonctions $y = 0$ et $y = t^3$ valent toutes les deux $0$ en $0$. Cela contredit-il l'unicité ?
Non : $g(y) = 3|y|^{2/3}$ n'est pas de classe $\mathcal{C}^1$, car elle n'est pas dérivable en $0$. Le théorème ne s'applique pas. Les hypothèses comptent.
:::`
      },
      {
        title: r`9. Prévoir sans résoudre : équilibres et portraits de phase`,
        content: r`Beaucoup d'équations n'ont pas de solution explicite. On peut pourtant savoir si les solutions montent, descendent ou se stabilisent.

:::definition Équilibre
Pour $y' = g(y)$, avec $g$ de classe $\mathcal{C}^1$, un **équilibre** est un nombre $c$ tel que $g(c) = 0$. La fonction constante $y = c$ est alors solution.
:::

:::theoreme Comportement entre deux équilibres
Soient $c_1 < c_2$ deux équilibres consécutifs et $y$ une solution telle que $c_1 < y(t_0) < c_2$.
1. $y$ reste toujours strictement entre $c_1$ et $c_2$, et elle est définie sur $\mathbb{R}$.
2. Si $g > 0$ sur $]c_1 ; c_2[$, $y$ est croissante et tend vers $c_2$ en $+\infty$.
3. Si $g < 0$ sur $]c_1 ; c_2[$, $y$ est décroissante et tend vers $c_1$ en $+\infty$.
:::

:::demonstration
1. Par unicité, $y$ ne prend jamais les valeurs $c_1$ et $c_2$. Elle reste donc entre les deux. On admet qu'une solution qui reste dans un segment de $J$ est définie sur $\mathbb{R}$.
2. $y' = g(y) > 0$ : $y$ est croissante et majorée par $c_2$, donc elle a une limite $\ell \le c_2$.
3. Alors $y'(t) = g(y(t)) \to g(\ell)$. Si $g(\ell) > 0$, $y$ tendrait vers $+\infty$ : c'est impossible. Donc $g(\ell) = 0$, et $\ell = c_2$.
4. Le cas $g < 0$ se traite de la même façon.
:::

<svg class="geo-svg-figure" viewBox="0 0 410 218" width="410" height="218" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Solutions de l'équation logistique. Les droites y = 0 et y = K sont deux solutions constantes. Les solutions parties entre 0 et K montent vers K, celles parties au-dessus de K descendent vers K. Aucune courbe ne coupe une autre." xmlns="http://www.w3.org/2000/svg"><line x1="35" y1="195" x2="394.4" y2="195" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="400,195 392.7,198.3 392.7,191.7" fill="var(--text-muted, #64748b)"/><line x1="45" y1="205" x2="45" y2="13.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="45,8 48.3,15.3 41.7,15.3" fill="var(--text-muted, #64748b)"/><line x1="45" y1="91" x2="379.8" y2="91" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="45" y1="195" x2="379.8" y2="195" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><polyline points="45,189.8 53.4,189.1 61.7,188.3 70.1,187.4 78.5,186.4 86.8,185.3 95.2,184 103.6,182.6 112,181 120.3,179.3 128.7,177.4 137.1,175.4 145.4,173.2 153.8,170.7 162.2,168.1 170.6,165.4 178.9,162.4 187.3,159.3 195.7,156.1 204,152.7 212.4,149.3 220.8,145.8 229.1,142.3 237.5,138.8 245.9,135.4 254.3,132 262.6,128.7 271,125.5 279.4,122.5 287.7,119.6 296.1,116.9 304.5,114.3 312.8,112 321.2,109.8 329.6,107.8 337.9,106 346.3,104.3 354.7,102.9 363.1,101.5 371.4,100.3 379.8,99.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="45" cy="189.8" r="3" fill="var(--fig-bleu, #2563eb)"/><polyline points="45,174.2 53.4,171.9 61.7,169.3 70.1,166.6 78.5,163.8 86.8,160.8 95.2,157.6 103.6,154.3 112,150.9 120.3,147.4 128.7,143.9 137.1,140.4 145.4,137 153.8,133.5 162.2,130.2 170.6,126.9 178.9,123.8 187.3,120.9 195.7,118.1 204,115.5 212.4,113 220.8,110.8 229.1,108.7 237.5,106.8 245.9,105.1 254.3,103.5 262.6,102.1 271,100.8 279.4,99.7 287.7,98.7 296.1,97.8 304.5,97 312.8,96.3 321.2,95.6 329.6,95.1 337.9,94.6 346.3,94.1 354.7,93.7 363.1,93.4 371.4,93.1 379.8,92.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="45" cy="174.2" r="3" fill="var(--fig-bleu, #2563eb)"/><polyline points="45,143 53.4,139.5 61.7,136 70.1,132.6 78.5,129.3 86.8,126.1 95.2,123 103.6,120.1 112,117.4 120.3,114.8 128.7,112.4 137.1,110.2 145.4,108.2 153.8,106.3 162.2,104.6 170.6,103.1 178.9,101.8 187.3,100.5 195.7,99.4 204,98.4 212.4,97.5 220.8,96.8 229.1,96.1 237.5,95.5 245.9,94.9 254.3,94.4 262.6,94 271,93.6 279.4,93.3 287.7,93 296.1,92.8 304.5,92.6 312.8,92.4 321.2,92.2 329.6,92 337.9,91.9 346.3,91.8 354.7,91.7 363.1,91.6 371.4,91.5 379.8,91.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="45" cy="143" r="3" fill="var(--fig-bleu, #2563eb)"/><polyline points="45,54.6 53.4,60.5 61.7,65.3 70.1,69.3 78.5,72.5 86.8,75.2 95.2,77.4 103.6,79.3 112,81 120.3,82.3 128.7,83.5 137.1,84.5 145.4,85.4 153.8,86.1 162.2,86.8 170.6,87.3 178.9,87.8 187.3,88.2 195.7,88.6 204,88.9 212.4,89.2 220.8,89.4 229.1,89.6 237.5,89.8 245.9,89.9 254.3,90.1 262.6,90.2 271,90.3 279.4,90.4 287.7,90.5 296.1,90.5 304.5,90.6 312.8,90.6 321.2,90.7 329.6,90.7 337.9,90.8 346.3,90.8 354.7,90.8 363.1,90.8 371.4,90.9 379.8,90.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="45" cy="54.6" r="3" fill="var(--fig-bleu, #2563eb)"/><polyline points="45,18.2 53.4,32.6 61.7,43.3 70.1,51.6 78.5,58.2 86.8,63.4 95.2,67.7 103.6,71.2 112,74.1 120.3,76.5 128.7,78.6 137.1,80.3 145.4,81.8 153.8,83 162.2,84.1 170.6,85 178.9,85.8 187.3,86.5 195.7,87.1 204,87.6 212.4,88 220.8,88.4 229.1,88.8 237.5,89 245.9,89.3 254.3,89.5 262.6,89.7 271,89.9 279.4,90 287.7,90.1 296.1,90.2 304.5,90.3 312.8,90.4 321.2,90.5 329.6,90.6 337.9,90.6 346.3,90.7 354.7,90.7 363.1,90.7 371.4,90.8 379.8,90.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="45" cy="18.2" r="3" fill="var(--fig-bleu, #2563eb)"/><text x="38" y="96" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">K</text><text x="38" y="200" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">0</text><text x="379.8" y="83" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">équilibre y = K</text><text x="379.8" y="187" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">équilibre y = 0</text><text x="394" y="213" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">t</text></svg>

:::propriete Stabilité
Soit $c$ un équilibre de $y' = g(y)$.
• Si $g'(c) < 0$, l'équilibre est **stable** : les solutions qui partent près de $c$ tendent vers $c$.
• Si $g'(c) > 0$, il est **instable** : elles s'en éloignent.
:::

:::exemple Équation logistique
$g(y) = ry\left(1 - \frac{y}{K}\right)$ a pour équilibres $0$ et $K$, avec $g'(0) = r > 0$ et $g'(K) = -r < 0$. L'équilibre $0$ est instable, l'équilibre $K$ est stable. On retrouve le dessin, sans avoir résolu l'équation.
:::

Pour un système $X' = AX$ de taille $2$, on dessine les **trajectoires** : les courbes décrites par le point $(x(t) ; y(t))$. Ce dessin est le **portrait de phase**.

<svg class="geo-svg-figure" viewBox="0 0 405 408" width="405" height="408" style="width:100%; max-width:405px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre portraits de phase autour de l'origine. Nœud stable, valeurs propres −1 et −2 : toutes les trajectoires vont vers l'origine. Col, valeurs propres 1 et −1 : elles s'approchent puis s'éloignent. Foyer stable, valeurs propres complexes de partie réelle négative : elles s'enroulent vers l'origine. Centre, valeurs propres imaginaires pures : elles tournent sur des ellipses fermées." xmlns="http://www.w3.org/2000/svg"><line x1="13" y1="105" x2="187" y2="105" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="100" y1="33" x2="100" y2="177" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><polyline points="170,37 159.3,56.3 150.2,70.1 142.5,80 135.9,87.1 130.4,92.2 125.8,95.8 121.8,98.4 118.5,100.3 115.6,101.6 113.2,102.6 111.2,103.3 109.5,103.8 108,104.1 106.8,104.4 105.7,104.5 104.9,104.7 104.1,104.8 103.5,104.8 103,104.9 102.5,104.9 102.1,104.9 101.8,105 101.5,105 101.3,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="130.4,92.2 133.6,84.8 138,89.6" fill="var(--fig-bleu, #2563eb)"/><polyline points="170,173 159.3,153.7 150.2,139.9 142.5,130 135.9,122.9 130.4,117.8 125.8,114.2 121.8,111.6 118.5,109.7 115.6,108.4 113.2,107.4 111.2,106.7 109.5,106.2 108,105.9 106.8,105.6 105.7,105.5 104.9,105.3 104.1,105.2 103.5,105.2 103,105.1 102.5,105.1 102.1,105.1 101.8,105 101.5,105 101.3,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="130.4,117.8 138,120.4 133.6,125.2" fill="var(--fig-bleu, #2563eb)"/><polyline points="30,37 40.7,56.3 49.8,70.1 57.5,80 64.1,87.1 69.6,92.2 74.2,95.8 78.2,98.4 81.5,100.3 84.4,101.6 86.8,102.6 88.8,103.3 90.5,103.8 92,104.1 93.2,104.4 94.3,104.5 95.1,104.7 95.9,104.8 96.5,104.8 97,104.9 97.5,104.9 97.9,104.9 98.2,105 98.5,105 98.7,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="69.6,92.2 62,89.6 66.4,84.8" fill="var(--fig-bleu, #2563eb)"/><polyline points="30,173 40.7,153.7 49.8,139.9 57.5,130 64.1,122.9 69.6,117.8 74.2,114.2 78.2,111.6 81.5,109.7 84.4,108.4 86.8,107.4 88.8,106.7 90.5,106.2 92,105.9 93.2,105.6 94.3,105.5 95.1,105.3 95.9,105.2 96.5,105.2 97,105.1 97.5,105.1 97.9,105.1 98.2,105 98.5,105 98.7,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="69.6,117.8 66.4,125.2 62,120.4" fill="var(--fig-bleu, #2563eb)"/><polyline points="131.5,37 126.7,56.3 122.6,70.1 119.1,80 116.2,87.1 113.7,92.2 111.6,95.8 109.8,98.4 108.3,100.3 107,101.6 105.9,102.6 105,103.3 104.3,103.8 103.6,104.1 103.1,104.4 102.6,104.5 102.2,104.7 101.9,104.8 101.6,104.8 101.3,104.9 101.1,104.9 101,104.9 100.8,105 100.7,105 100.6,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="113.7,92.2 114,84.2 119.8,87" fill="var(--fig-bleu, #2563eb)"/><polyline points="131.5,173 126.7,153.7 122.6,139.9 119.1,130 116.2,122.9 113.7,117.8 111.6,114.2 109.8,111.6 108.3,109.7 107,108.4 105.9,107.4 105,106.7 104.3,106.2 103.6,105.9 103.1,105.6 102.6,105.5 102.2,105.3 101.9,105.2 101.6,105.2 101.3,105.1 101.1,105.1 101,105.1 100.8,105 100.7,105 100.6,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="113.7,117.8 119.8,123 114,125.8" fill="var(--fig-bleu, #2563eb)"/><polyline points="68.5,37 73.3,56.3 77.4,70.1 80.9,80 83.8,87.1 86.3,92.2 88.4,95.8 90.2,98.4 91.7,100.3 93,101.6 94.1,102.6 95,103.3 95.7,103.8 96.4,104.1 96.9,104.4 97.4,104.5 97.8,104.7 98.1,104.8 98.4,104.8 98.7,104.9 98.9,104.9 99,104.9 99.2,105 99.3,105 99.4,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="86.3,92.2 80.2,87 86,84.2" fill="var(--fig-bleu, #2563eb)"/><polyline points="68.5,173 73.3,153.7 77.4,139.9 80.9,130 83.8,122.9 86.3,117.8 88.4,114.2 90.2,111.6 91.7,109.7 93,108.4 94.1,107.4 95,106.7 95.7,106.2 96.4,105.9 96.9,105.6 97.4,105.5 97.8,105.3 98.1,105.2 98.4,105.2 98.7,105.1 98.9,105.1 99,105.1 99.2,105 99.3,105 99.4,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="86.3,117.8 86,125.8 80.2,123" fill="var(--fig-bleu, #2563eb)"/><polyline points="170,105 157.3,105 146.9,105 138.4,105 131.5,105 125.8,105 121.1,105 117.3,105 114.1,105 111.6,105 109.5,105 107.8,105 106.4,105 105.2,105 104.3,105 103.5,105 102.9,105 102.3,105 101.9,105 101.6,105 101.3,105" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="131.5,105 138.8,101.7 138.8,108.3" fill="var(--fig-rouge, #dc2626)"/><polyline points="30,105 42.7,105 53.1,105 61.6,105 68.5,105 74.2,105 78.9,105 82.7,105 85.9,105 88.4,105 90.5,105 92.2,105 93.6,105 94.8,105 95.7,105 96.5,105 97.1,105 97.7,105 98.1,105 98.4,105 98.7,105" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="68.5,105 61.2,108.3 61.2,101.7" fill="var(--fig-rouge, #dc2626)"/><polyline points="100,37 100,59.4 100,74.4 100,84.5 100,91.3 100,95.8 100,98.8 100,100.9 100,102.2 100,103.1 100,103.8 100,104.2 100,104.4 100,104.6 100,104.7 100,104.8 100,104.9 100,104.9 100,104.9 100,105 100,105" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="100,91.3 96.7,84 103.3,84" fill="var(--fig-rouge, #dc2626)"/><polyline points="100,173 100,150.6 100,135.6 100,125.5 100,118.7 100,114.2 100,111.2 100,109.1 100,107.8 100,106.9 100,106.2 100,105.8 100,105.6 100,105.4 100,105.3 100,105.2 100,105.1 100,105.1 100,105.1 100,105 100,105" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="100,118.7 103.3,126 96.7,126" fill="var(--fig-rouge, #dc2626)"/><circle cx="100" cy="105" r="3" fill="var(--text-main, #0f172a)"/><text x="100" y="23" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Nœud stable</text><text x="100" y="195" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">−1 et −2</text><line x1="218" y1="105" x2="392" y2="105" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="305" y1="33" x2="305" y2="177" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><polyline points="315.5,37 316.5,42.7 317.5,48 318.7,52.8 319.9,57.2 321.3,61.3 322.8,65 324.5,68.3 326.3,71.4 328.2,74.3 330.4,76.9 332.7,79.2 335.3,81.4 338.1,83.4 341.1,85.2 344.4,86.9 348.1,88.4 352.1,89.8 356.4,91.1 361.1,92.3 366.3,93.4 372,94.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="324.5,68.3 318.3,63.2 324.2,60.3" fill="var(--fig-bleu, #2563eb)"/><polyline points="315.5,173 316.5,167.3 317.5,162 318.7,157.2 319.9,152.8 321.3,148.7 322.8,145 324.5,141.7 326.3,138.6 328.2,135.7 330.4,133.1 332.7,130.8 335.3,128.6 338.1,126.6 341.1,124.8 344.4,123.1 348.1,121.6 352.1,120.2 356.4,118.9 361.1,117.7 366.3,116.6 372,115.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="324.5,141.7 324.2,149.7 318.3,146.8" fill="var(--fig-bleu, #2563eb)"/><polyline points="294.5,37 293.5,42.7 292.5,48 291.3,52.8 290.1,57.2 288.7,61.3 287.2,65 285.5,68.3 283.7,71.4 281.8,74.3 279.6,76.9 277.3,79.2 274.7,81.4 271.9,83.4 268.9,85.2 265.6,86.9 261.9,88.4 257.9,89.8 253.6,91.1 248.9,92.3 243.7,93.4 238,94.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="285.5,68.3 285.8,60.3 291.7,63.2" fill="var(--fig-bleu, #2563eb)"/><polyline points="294.5,173 293.5,167.3 292.5,162 291.3,157.2 290.1,152.8 288.7,148.7 287.2,145 285.5,141.7 283.7,138.6 281.8,135.7 279.6,133.1 277.3,130.8 274.7,128.6 271.9,126.6 268.9,124.8 265.6,123.1 261.9,121.6 257.9,120.2 253.6,118.9 248.9,117.7 243.7,116.6 238,115.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="285.5,141.7 291.7,146.8 285.8,149.7" fill="var(--fig-bleu, #2563eb)"/><polyline points="333,37 335.6,42.7 338.4,48 341.5,52.8 344.9,57.2 348.5,61.3 352.5,65 356.9,68.3 361.7,71.4 366.9,74.3 372.7,76.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="341.5,52.8 334.8,48.4 340.3,44.9" fill="var(--fig-bleu, #2563eb)"/><polyline points="333,173 335.6,167.3 338.4,162 341.5,157.2 344.9,152.8 348.5,148.7 352.5,145 356.9,141.7 361.7,138.6 366.9,135.7 372.7,133.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="341.5,157.2 340.3,165.1 334.8,161.6" fill="var(--fig-bleu, #2563eb)"/><polyline points="277,37 274.4,42.7 271.6,48 268.5,52.8 265.1,57.2 261.5,61.3 257.5,65 253.1,68.3 248.3,71.4 243.1,74.3 237.3,76.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="268.5,52.8 269.7,44.9 275.2,48.4" fill="var(--fig-bleu, #2563eb)"/><polyline points="277,173 274.4,167.3 271.6,162 268.5,157.2 265.1,152.8 261.5,148.7 257.5,145 253.1,141.7 248.3,138.6 243.1,135.7 237.3,133.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="268.5,157.2 275.2,161.6 269.7,165.1" fill="var(--fig-bleu, #2563eb)"/><polyline points="307.1,105 307.5,105 308,105 308.5,105 309.2,105 310,105 311,105 312.1,105 313.5,105 315.1,105 317.1,105 319.4,105 322.1,105 325.4,105 329.3,105 334,105 339.5,105 346.1,105 354,105 363.4,105 374.5,105" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="354,105 346.7,108.3 346.7,101.7" fill="var(--fig-rouge, #dc2626)"/><polyline points="305,37 305,47.9 305,57.1 305,64.8 305,71.2 305,76.7 305,81.2 305,85 305,88.2 305,90.9 305,93.2 305,95.1 305,96.7 305,98 305,99.1 305,100.1 305,100.9 305,101.5 305,102.1 305,102.6 305,102.9" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="305,64.8 301.7,57.5 308.3,57.5" fill="var(--fig-rouge, #dc2626)"/><polyline points="302.9,105 302.5,105 302,105 301.5,105 300.8,105 300,105 299,105 297.9,105 296.5,105 294.9,105 292.9,105 290.6,105 287.9,105 284.6,105 280.7,105 276,105 270.5,105 263.9,105 256,105 246.6,105 235.5,105" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="256,105 263.3,101.7 263.3,108.3" fill="var(--fig-rouge, #dc2626)"/><polyline points="305,173 305,162.1 305,152.9 305,145.2 305,138.8 305,133.3 305,128.8 305,125 305,121.8 305,119.1 305,116.8 305,114.9 305,113.3 305,112 305,110.9 305,109.9 305,109.1 305,108.5 305,107.9 305,107.4 305,107.1" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.7"/><polygon points="305,145.2 308.3,152.5 301.7,152.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="305" cy="105" r="3" fill="var(--text-main, #0f172a)"/><text x="305" y="23" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Col (instable)</text><text x="305" y="195" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1 et −1</text><line x1="13" y1="310" x2="187" y2="310" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="100" y1="238" x2="100" y2="382" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><polyline points="170,310 166.8,299.8 162.2,290.6 156.4,282.4 149.6,275.4 142,269.8 133.9,265.5 125.5,262.6 117.1,261 108.7,260.8 100.8,261.7 93.3,263.8 86.5,266.9 80.4,270.8 75.3,275.4 71.1,280.6 67.8,286.1 65.6,291.9 64.4,297.7 64.1,303.4 64.7,309 66.1,314.1 68.3,318.9 71.1,323.1 74.4,326.7 78.2,329.6 82.2,331.9 86.4,333.5 90.6,334.4 94.8,334.7 98.9,334.3 102.7,333.4 106.1,331.9 109.2,330.1 111.9,327.8 114.1,325.3 115.8,322.5 117,319.7 117.8,316.7 118,313.8 117.8,311.1 117.1,308.4 116.1,306 114.8,303.8 113.1,302 111.3,300.4 109.3,299.2 107.2,298.3 105.1,297.8 103,297.6 101,297.8 99,298.2 97.3,298.8 95.7,299.7 94.3,300.8 93.1,302.1 92.2,303.5 91.6,304.9 91.2,306.3 91,307.8 91.1,309.2 91.3,310.5 91.8,311.8 92.5,312.9 93.2,313.9 94.1,314.7 95.1,315.3 96.2,315.8 97.2,316.1 98.3,316.2 99.3,316.2 100.3,316 101.2,315.7 102,315.2 102.7,314.7 103.3,314.1 103.8,313.4 104.2,312.7 104.4,312 104.5,311.2 104.5,310.5 104.4,309.9 104.2,309.2 103.8,308.7 103.5,308.2 103,307.7 102.5,307.4 102,307.1 101.5,307 101,306.9 100.4,306.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="86.5,266.9 91.8,260.9 94.5,266.8" fill="var(--fig-bleu, #2563eb)"/><polyline points="30,310 33.2,320.2 37.8,329.4 43.6,337.6 50.4,344.6 58,350.2 66.1,354.5 74.5,357.4 82.9,359 91.3,359.2 99.2,358.3 106.7,356.2 113.5,353.1 119.6,349.2 124.7,344.6 128.9,339.4 132.2,333.9 134.4,328.1 135.6,322.3 135.9,316.6 135.3,311 133.9,305.9 131.7,301.1 128.9,296.9 125.6,293.3 121.8,290.4 117.8,288.1 113.6,286.5 109.4,285.6 105.2,285.3 101.1,285.7 97.3,286.6 93.9,288.1 90.8,289.9 88.1,292.2 85.9,294.7 84.2,297.5 83,300.3 82.2,303.3 82,306.2 82.2,308.9 82.9,311.6 83.9,314 85.2,316.2 86.9,318 88.7,319.6 90.7,320.8 92.8,321.7 94.9,322.2 97,322.4 99,322.2 101,321.8 102.7,321.2 104.3,320.3 105.7,319.2 106.9,317.9 107.8,316.5 108.4,315.1 108.8,313.7 109,312.2 108.9,310.8 108.7,309.5 108.2,308.2 107.5,307.1 106.8,306.1 105.9,305.3 104.9,304.7 103.8,304.2 102.8,303.9 101.7,303.8 100.7,303.8 99.7,304 98.8,304.3 98,304.8 97.3,305.3 96.7,305.9 96.2,306.6 95.8,307.3 95.6,308 95.5,308.8 95.5,309.5 95.6,310.1 95.8,310.8 96.2,311.3 96.5,311.8 97,312.3 97.5,312.6 98,312.9 98.5,313 99,313.1 99.6,313.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="113.5,353.1 108.2,359.1 105.5,353.2" fill="var(--fig-bleu, #2563eb)"/><circle cx="100" cy="310" r="3" fill="var(--text-main, #0f172a)"/><text x="100" y="228" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Foyer stable</text><text x="100" y="400" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">−0,22 ± i</text><line x1="218" y1="310" x2="392" y2="310" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><line x1="305" y1="238" x2="305" y2="382" stroke="var(--text-muted, #64748b)" stroke-width="0.8"/><polyline points="326,310 325.7,306.5 324.7,303 323.2,299.8 321.1,296.9 318.5,294.4 315.5,292.3 312.2,290.8 308.6,289.9 305,289.6 301.4,289.9 297.8,290.8 294.5,292.3 291.5,294.4 288.9,296.9 286.8,299.8 285.3,303 284.3,306.5 284,310 284.3,313.5 285.3,317 286.8,320.2 288.9,323.1 291.5,325.6 294.5,327.7 297.8,329.2 301.4,330.1 305,330.4 308.6,330.1 312.2,329.2 315.5,327.7 318.5,325.6 321.1,323.1 323.2,320.2 324.7,317 325.7,313.5 326,310" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="318.5,294.4 326,297.1 321.5,301.8" fill="var(--fig-bleu, #2563eb)"/><polyline points="348.4,310 347.7,302.7 345.8,295.6 342.6,288.9 338.2,282.9 332.9,277.7 326.7,273.5 319.8,270.4 312.5,268.5 305,267.8 297.5,268.5 290.2,270.4 283.3,273.5 277.1,277.7 271.8,282.9 267.4,288.9 264.2,295.6 262.3,302.7 261.6,310 262.3,317.3 264.2,324.4 267.4,331.1 271.8,337.1 277.1,342.3 283.3,346.5 290.2,349.6 297.5,351.5 305,352.2 312.5,351.5 319.8,349.6 326.7,346.5 332.9,342.3 338.2,337.1 342.6,331.1 345.8,324.4 347.7,317.3 348.4,310" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="332.9,277.7 340.4,280.5 335.9,285.1" fill="var(--fig-bleu, #2563eb)"/><polyline points="371.5,310 370.5,298.8 367.5,287.9 362.6,277.7 355.9,268.5 347.7,260.5 338.3,254.1 327.7,249.3 316.5,246.4 305,245.4 293.5,246.4 282.3,249.3 271.8,254.1 262.3,260.5 254.1,268.5 247.4,277.7 242.5,287.9 239.5,298.8 238.5,310 239.5,321.2 242.5,332.1 247.4,342.3 254.1,351.5 262.3,359.5 271.8,365.9 282.3,370.7 293.5,373.6 305,374.6 316.5,373.6 327.7,370.7 338.2,365.9 347.7,359.5 355.9,351.5 362.6,342.3 367.5,332.1 370.5,321.2 371.5,310" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.7"/><polygon points="347.7,260.5 355.3,263.3 350.7,267.9" fill="var(--fig-bleu, #2563eb)"/><circle cx="305" cy="310" r="3" fill="var(--text-main, #0f172a)"/><text x="305" y="228" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Centre</text><text x="305" y="400" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">i et −i</text></svg>

| Valeurs propres de $A$ | Portrait | L'origine est |
|:---|:---|:---|
| Réelles, toutes deux $< 0$ | nœud stable | stable |
| Réelles, toutes deux $> 0$ | nœud instable | instable |
| Réelles, de signes contraires | col | instable |
| $\alpha \pm i\beta$ avec $\alpha < 0$ | foyer stable (spirales) | stable |
| $\alpha \pm i\beta$ avec $\alpha > 0$ | foyer instable | instable |
| $\pm i\beta$ | centre (ellipses) | sans attraction : on tourne autour |

:::theoreme
Toutes les solutions de $X' = AX$ tendent vers $0$ en $+\infty$ si et seulement si toutes les valeurs propres de $A$ ont une partie réelle **strictement négative**.
:::

C'est visible sur les formules : chaque solution est faite de termes en $e^{\lambda t}$, éventuellement multipliés par un polynôme en $t$.

**Calculer des valeurs approchées.** Quand on n'a pas de formule, on avance par petits pas : sur une durée $h$, on remplace la courbe par sa tangente. C'est la **méthode d'Euler**.` + py(`from math import exp

def euler(g, y0, T, n):
    h, y = T / n, y0
    for _ in range(n):
        y = y + h * g(y)
    return y

for n in (10, 100, 1000):
    print(n, euler(lambda y: y * (2 - y), 1, 2, n))
print("exact :", 2 / (1 + exp(-4)))`) + r`On obtient environ $1{,}9818$, puis $1{,}9659$ et $1{,}9642$, pour une valeur exacte de $1{,}9640$ : l'erreur est à peu près divisée par $10$ quand le nombre de pas est multiplié par $10$.

:::question Pour $y' = y^2$, l'équilibre $0$ est-il stable ?
Ici $g'(0) = 0$ : le critère ne conclut pas. On regarde le signe de $g$ : $y^2 > 0$ sauf en $0$, donc les autres solutions sont croissantes. Celles qui partent d'un nombre négatif tendent vers $0$ ; celles qui partent d'un nombre positif s'en éloignent. L'équilibre n'est pas stable.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre un système différentiel 2x2 par diagonalisation',
        example: r`Résoudre $X' = AX$ avec $A = \begin{pmatrix} 1 & 1 \\ 4 & 1 \end{pmatrix}$ et $X(0) = \begin{pmatrix} 2 \\ 0 \end{pmatrix}$.`,
        steps: [
          r`**Valeurs propres.** $\chi_A(X) = (X - 1)^2 - 4 = (X - 3)(X + 1)$, donc $3$ et $-1$.`,
          r`**Vecteurs propres.** $(A - 3I_2)V = 0$ équivaut à $y = 2x$ : $V_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$. $(A + I_2)V = 0$ équivaut à $y = -2x$ : $V_2 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$.`,
          r`**Solution générale.** $X(t) = C_1e^{3t}V_1 + C_2e^{-t}V_2$.`,
          r`**Condition initiale.** $C_1 + C_2 = 2$ et $2C_1 - 2C_2 = 0$, donc $C_1 = C_2 = 1$.`,
          r`**Conclusion et contrôle.** $X(t) = \begin{pmatrix} e^{3t} + e^{-t} \\ 2e^{3t} - 2e^{-t} \end{pmatrix}$. On vérifie la première ligne : $x' = 3e^{3t} - e^{-t} = x + y$.`
        ]
      },
      {
        title: 'Méthode : Second membre exponentiel en cas de résonance',
        example: r`Résoudre $y'' - 3y' + 2y = e^{t}$ avec $y(0) = 0$ et $y'(0) = 0$.`,
        steps: [
          r`**Équation homogène.** $r^2 - 3r + 2 = (r - 1)(r - 2)$, donc $y_H = C_1e^{t} + C_2e^{2t}$.`,
          r`**Forme de la solution particulière.** Le second membre est $e^{1 \times t}$ et $1$ est racine **simple** : on cherche $y_p = \lambda t e^{t}$.`,
          r`**Identification.** $y_p' = \lambda(1 + t)e^t$ et $y_p'' = \lambda(2 + t)e^t$, donc $y_p'' - 3y_p' + 2y_p = \lambda e^t\,[(2 + t) - 3(1 + t) + 2t] = -\lambda e^t$. Ainsi $\lambda = -1$.`,
          r`**Conditions initiales.** $y = C_1e^t + C_2e^{2t} - te^t$. On les applique à la solution **complète** : $C_1 + C_2 = 0$ et $C_1 + 2C_2 - 1 = 0$, donc $C_2 = 1$ et $C_1 = -1$.`,
          r`**Conclusion et contrôle.** $y(t) = e^{2t} - e^{t} - te^{t}$, et on a bien $y(0) = 1 - 1 - 0 = 0$.`
        ]
      },
      {
        title: 'Méthode : Variation des constantes à l\'ordre 2',
        example: r`Résoudre $y'' + y = \frac{1}{\cos t}$ sur $\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$.`,
        steps: [
          r`**Équation homogène.** $y_1 = \cos t$ et $y_2 = \sin t$ forment une base, et $W = \cos^2 t + \sin^2 t = 1$.`,
          r`**Écrire le système.** $c_1'\cos t + c_2'\sin t = 0$ et $-c_1'\sin t + c_2'\cos t = \frac{1}{\cos t}$.`,
          r`**Le résoudre.** $c_1' = -\frac{f y_2}{W} = -\frac{\sin t}{\cos t}$ et $c_2' = \frac{f y_1}{W} = 1$.`,
          r`**Primitives.** $c_1 = \ln(\cos t)$, car $\cos t > 0$ sur l'intervalle, et $c_2 = t$.`,
          r`**Conclusion.** $y(t) = C_1\cos t + C_2\sin t + \cos t\,\ln(\cos t) + t\sin t$, avec $C_1, C_2 \in \mathbb{R}$.`,
          r`**Contrôle.** Pour $y_p = \cos t\,\ln(\cos t) + t\sin t$ : $y_p' = -\sin t\,\ln(\cos t) + t\cos t$, puis $y_p'' = -\cos t\,\ln(\cos t) + \frac{\sin^2 t}{\cos t} + \cos t - t\sin t$. Donc $y_p'' + y_p = \frac{\sin^2 t + \cos^2 t}{\cos t} = \frac{1}{\cos t}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un système quand la matrice n\'est pas diagonalisable',
        example: r`Résoudre $x' = 3x + y$ et $y' = -x + y$ avec $x(0) = 1$ et $y(0) = 0$.`,
        steps: [
          r`**Valeurs propres.** $A = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}$ : trace $4$, déterminant $4$, donc $\chi_A(X) = X^2 - 4X + 4 = (X - 2)^2$. La valeur propre $2$ est double et $A \neq 2I_2$ : $A$ n'est pas diagonalisable.`,
          r`**Partie nilpotente.** $N = A - 2I_2 = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}$, et on vérifie que $N^2 = 0$.`,
          r`**Exponentielle.** $e^{tA} = e^{2t}(I_2 + tN) = e^{2t}\begin{pmatrix} 1 + t & t \\ -t & 1 - t \end{pmatrix}$.`,
          r`**Conclusion.** On multiplie par $X_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ : $x(t) = (1 + t)e^{2t}$ et $y(t) = -te^{2t}$.`,
          r`**Contrôle.** $x' = (3 + 2t)e^{2t}$, et $3x + y = (3 + 3t - t)e^{2t} = (3 + 2t)e^{2t}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation à variables séparables',
        example: r`Résoudre $y' = y(2 - y)$ avec $y(0) = 1$.`,
        steps: [
          r`**Solutions constantes.** $y(2 - y) = 0$ donne $y = 0$ et $y = 2$.`,
          r`**Valeurs prises.** $y(0) = 1$ est entre $0$ et $2$. Par unicité, $0 < y(t) < 2$ pour tout $t$ : on peut diviser par $y(2 - y)$.`,
          r`**Séparer.** $\frac{y'}{y(2 - y)} = 1$ et $\frac{1}{y(2 - y)} = \frac{1}{2}\left(\frac{1}{y} + \frac{1}{2 - y}\right)$, donc $\frac{1}{2}\ln\frac{y}{2 - y} = t + C$.`,
          r`**Constante.** En $t = 0$ : $\frac{1}{2}\ln 1 = 0$, donc $C = 0$ et $\frac{y}{2 - y} = e^{2t}$.`,
          r`**Isoler $y$.** $y(t) = \frac{2e^{2t}}{1 + e^{2t}} = \frac{2}{1 + e^{-2t}}$, définie sur $\mathbb{R}$.`,
          r`**Contrôle.** $y(0) = 1$, et $y(t) \to 2$ en $+\infty$ : c'est l'équilibre stable.`
        ]
      },
      {
        title: 'Méthode : Raccorder des solutions en un point singulier',
        example: r`Trouver les fonctions dérivables sur $\mathbb{R}$ telles que $ty' - y = t^2$.`,
        steps: [
          r`**Résoudre séparément.** Le coefficient $t$ de $y'$ s'annule en $0$. On résout $y' - \frac{1}{t}y = t$ sur $]0 ; +\infty[$, puis sur $]-\infty ; 0[$.`,
          r`**Solutions sur chaque intervalle.** Homogène : $y = Ct$. Variation de la constante : $C'(t)\,t = t$, donc $C(t) = t$. Ainsi $y = t^2 + C_1t$ pour $t > 0$ et $y = t^2 + C_2t$ pour $t < 0$.`,
          r`**Continuité en $0$.** Les deux expressions tendent vers $0$ : on pose $y(0) = 0$. L'équation en $t = 0$ donne aussi $y(0) = 0$.`,
          r`**Dérivabilité en $0$.** $\frac{y(t) - y(0)}{t} = t + C_i$ tend vers $C_1$ à droite et $C_2$ à gauche. Il faut $C_1 = C_2$.`,
          r`**Conclusion.** Les solutions sur $\mathbb{R}$ sont $y(t) = t^2 + Ct$. Le résultat dépend de l'équation : pour $ty' = 2y$, on trouve $C_1t^2$ à droite et $C_2t^2$ à gauche, toujours dérivable en $0$, avec **deux** constantes libres.`
        ]
      },
      {
        title: 'Méthode : Étudier une équation sans la résoudre',
        example: r`Soit $y$ la solution de $y' = y^3 - y$ telle que $y(0) = \frac{1}{2}$. Décrire son comportement.`,
        steps: [
          r`**Équilibres.** $y^3 - y = y(y - 1)(y + 1)$ s'annule en $-1$, $0$ et $1$.`,
          r`**Encadrer.** $\frac{1}{2}$ est entre les équilibres $0$ et $1$. Par unicité, $0 < y(t) < 1$ pour tout $t$, et $y$ est définie sur $\mathbb{R}$.`,
          r`**Sens de variation.** Pour $0 < y < 1$, $y^3 - y < 0$ : $y$ est décroissante.`,
          r`**Limites.** $y$ est monotone et bornée ; ses limites sont des équilibres. Donc $y \to 0$ en $+\infty$ et $y \to 1$ en $-\infty$.`,
          r`**Contrôle par la stabilité.** $g'(y) = 3y^2 - 1$, donc $g'(0) = -1 < 0$ : $0$ est stable. $g'(1) = 2 > 0$ : $1$ est instable.`
        ]
      }
    ],
    traps: [
      r`Oublier de diviser par le coefficient de $y'$ ou de $y''$ avant d'appliquer une formule, et résoudre sur un intervalle où ce coefficient s'annule.`,
      r`Appliquer la condition initiale à la solution homogène : on l'applique à la solution **complète**, avec $y_p$.`,
      r`Oublier le facteur $t$ (ou $t^2$) en cas de résonance : chercher $\lambda e^t$ pour $y'' - 3y' + 2y = e^t$ mène à $0 = e^t$.`,
      r`Écrire $e^{A + B} = e^Ae^B$ sans vérifier que $AB = BA$.`,
      r`Additionner deux solutions d'une équation **avec** second membre : la somme n'est pas une solution.`,
      r`Oublier la condition $c_1'y_1 + c_2'y_2 = 0$ dans la variation des constantes à l'ordre 2.`,
      r`Diviser par $g(y)$ sans mettre à part les solutions constantes : pour $y' = y(2 - y)$, on perdrait $y = 0$ et $y = 2$.`,
      r`Oublier l'intervalle de résolution d'une équation non linéaire : $y' = y^2$, $y(0) = 1$ donne $\frac{1}{1 - t}$, qui explose en $t = 1$.`
    ],
    recap: [
      r`$y' + a(t)y = 0$ a pour solutions $Ce^{-A(t)}$, avec $A' = a$. Solution générale $=$ solution particulière $+$ solutions homogènes.`,
      r`Variation de la constante à l'ordre 1 : $C'(t) = b(t)\,e^{A(t)}$.`,
      r`Équation linéaire résolue, à coefficients continus sur $I$ : une unique solution par condition initiale, définie sur tout $I$.`,
      r`L'espace des solutions homogènes a pour dimension l'ordre de l'équation (ou la taille du système).`,
      r`Ordre 2 : racines $r_1 \neq r_2$, ou double $r_0$, ou $\alpha \pm i\beta$. Si $m$ est racine, on ajoute un facteur $t$ ou $t^2$ à $y_p$.`,
      r`$X' = AX$ a pour solution $X(t) = e^{tA}X_0$. Si $A$ est diagonalisable : $X(t) = \sum C_ie^{\lambda_it}V_i$.`,
      r`Valeur propre double en dimension 2 : $e^{tA} = e^{\lambda t}\big(I_2 + t(A - \lambda I_2)\big)$.`,
      r`$y' = a(t)g(y)$ : d'abord les solutions constantes, puis on sépare, puis on donne l'intervalle.`,
      r`Équilibre $c$ de $y' = g(y)$ : stable si $g'(c) < 0$, instable si $g'(c) > 0$.`
    ],
    flashcards: [
      { q: r`Quelle est la dimension de l'espace des solutions de $X' = A(t)X$, avec $A(t)$ de taille $n$ ?`, a: r`$n$ : l'évaluation $X \mapsto X(t_0)$ est un isomorphisme sur $\mathbb{K}^n$ (théorème de Cauchy-Lipschitz).` },
      { q: r`Que peut-on dire du wronskien de $n$ solutions d'un système linéaire homogène ?`, a: r`Il est soit identiquement nul, soit jamais nul. Les solutions forment une base si et seulement s'il est non nul en un point.` },
      { q: r`Quelle est la solution de $X' = AX$, $X(0) = X_0$, avec $A$ constante ?`, a: r`$X(t) = e^{tA}X_0$.` },
      { q: r`Quelle forme de solution particulière chercher pour $ay'' + by' + cy = P(t)e^{mt}$ ?`, a: r`$Q(t)e^{mt}$ avec $\deg Q = \deg P + \mu$, où $\mu \in \{0, 1, 2\}$ est la multiplicité de $m$ comme racine de $ar^2 + br + c$.` },
      { q: r`Résoudre $y' + a(t)y = 0$ sur un intervalle.`, a: r`$y = Ce^{-A(t)}$, où $A$ est une primitive de $a$.` },
      { q: r`Quel système vérifient $c_1'$ et $c_2'$ dans la variation des constantes à l'ordre 2 ?`, a: r`$c_1'y_1 + c_2'y_2 = 0$ et $c_1'y_1' + c_2'y_2' = f$, où $f$ est le second membre de l'équation résolue.` },
      { q: r`Quelle équation différentielle vérifie le wronskien de $y'' + a(t)y' + b(t)y = 0$ ?`, a: r`$W' = -a(t)W$, donc $W(t) = W(t_0)\exp\left(-\int_{t_0}^t a\right)$.` },
      { q: r`Comment résoudre $y' = a(t)g(y)$ ?`, a: r`On met à part les solutions constantes ($g(c) = 0$), puis on sépare : $\frac{y'}{g(y)} = a(t)$, d'où $G(y) = A(t) + C$ avec $G' = \frac{1}{g}$ et $A' = a$.` },
      { q: r`Quand toutes les solutions de $X' = AX$ tendent-elles vers $0$ en $+\infty$ ?`, a: r`Quand toutes les valeurs propres de $A$ ont une partie réelle strictement négative.` },
      { q: r`Quelle est la solution de $y' = ry\left(1 - \frac{y}{K}\right)$, $y(0) = y_0 > 0$ ?`, a: r`$y(t) = \frac{K}{1 + Be^{-rt}}$ avec $B = \frac{K - y_0}{y_0}$. Elle tend vers $K$ en $+\infty$.` }
    ]
  };
})();
