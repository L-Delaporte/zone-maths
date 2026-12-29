/**
 * Agrégation, chapitre 02 : réduction des endomorphismes, décomposition de Dunford, exponentielle de matrices.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-02';

  const COURSE = {
    title: 'AG-02 : Réduction des endomorphismes, décomposition de Dunford et exponentielle de matrices',
    domain: 'Algèbre et géométrie',
    scope: 'both',
    intro: r`Pour comprendre un endomorphisme $u$, on cherche une base où sa matrice est la plus simple possible : diagonale si on le peut, triangulaire sinon.

**La question du chapitre :** comment lire cette forme simple sur $u$ lui-même ? La réponse tient dans les **polynômes en $u$**. Ils découpent l'espace en morceaux stables, sur lesquels $u$ est la somme d'une homothétie et d'un nilpotent. De là viennent la décomposition de Dunford et le calcul de l'exponentielle.`,
    prerequis: [
      { id: 'L2-RED1', pour: r`valeurs propres, sous-espaces propres, diagonalisation` },
      { id: 'L2-RED2', pour: r`trigonalisation, Cayley-Hamilton` },
      { id: 'agreg-01', pour: r`dualité, déterminant, quotients` },
      { id: 'agreg-05', pour: r`idéaux de $K[X]$, théorème de Bézout, théorème chinois` }
    ],
    objectives: [
      r`Utiliser l'algèbre $K[u]$ : polynôme minimal, lemme des noyaux, projecteurs spectraux.`,
      r`Connaître les critères de diagonalisabilité et de trigonalisabilité, et savoir lequel choisir.`,
      r`Démontrer et utiliser la décomposition de Dunford.`,
      r`Calculer une exponentielle de matrice et en déduire les solutions d'un système différentiel linéaire.`,
      r`Exploiter la densité des matrices diagonalisables sur $\mathbb{C}$.`
    ],
    keyPoints: [
      {
        title: r`1. Le polynôme minimal et l'algèbre $K[u]$`,
        content: r`Dans tout le chapitre, $E$ est un $K$-espace vectoriel de dimension finie $n \geq 1$ et $u \in \mathcal{L}(E)$.

:::idee
En dimension finie, les puissances $\mathrm{id}, u, u^2, \dots$ ne peuvent pas être toutes indépendantes. Il y a donc une relation polynomiale vérifiée par $u$ ; la plus petite contient presque toute l'information utile.
:::

:::definition Polynôme minimal
L'application $P \mapsto P(u)$ est un morphisme d'algèbres de $K[X]$ dans $\mathcal{L}(E)$. Son image se note $K[u]$. Son noyau est un idéal non nul, car $\dim \mathcal{L}(E) = n^2$ est finie. Son générateur unitaire $\mu_u$ est le **polynôme minimal** de $u$.
:::

:::propriete
Soit $d = \deg \mu_u$.
• $K[u]$ est une algèbre commutative de dimension $d$, de base $(\mathrm{id}, u, \dots, u^{d-1})$.
• $P(u)$ est inversible si et seulement si $P \wedge \mu_u = 1$. Son inverse est alors un polynôme en $u$.
• Les valeurs propres de $u$ dans $K$ sont exactement les racines de $\mu_u$ dans $K$.
• Si $F$ est stable par $u$, alors $\mu_{u|F}$ divise $\mu_u$.
:::

:::demonstration des valeurs propres
1. Si $u(x) = \lambda x$ avec $x \neq 0$, alors $P(u)(x) = P(\lambda)x$ pour tout $P$. Avec $P = \mu_u$, on obtient $\mu_u(\lambda) = 0$.
2. Réciproquement, si $\mu_u(\lambda) = 0$, on écrit $\mu_u = (X - \lambda)Q$. Alors $(u - \lambda\,\mathrm{id}) \circ Q(u) = 0$.
3. Par minimalité de $\mu_u$, $Q(u) \neq 0$. Donc $u - \lambda\,\mathrm{id}$ n'est pas injectif : $\lambda$ est valeur propre.
:::

:::exemple
Un projecteur $p$ différent de $0$ et de $\mathrm{id}$ a pour polynôme minimal $X^2 - X$. L'algèbre $K[p]$ est de dimension $2$, de base $(\mathrm{id}, p)$.
:::

:::question Si $u$ vérifie $u^2 - 3u + 2\,\mathrm{id} = 0$, quelles sont ses valeurs propres possibles ? Le sont-elles toutes ?
Les valeurs propres sont parmi les racines $1$ et $2$ du polynôme annulateur. Elles ne le sont pas forcément toutes les deux : $u = \mathrm{id}$ vérifie la relation et n'a que la valeur propre $1$. Seules les racines du polynôme **minimal** sont garanties.
:::`
      },
      {
        title: r`2. Le lemme des noyaux découpe l'espace`,
        content: r`:::theoreme Lemme des noyaux
Soit $P = P_1P_2 \cdots P_r$ un produit de polynômes **deux à deux premiers entre eux**. Alors
$$\ker P(u) = \ker P_1(u) \oplus \ker P_2(u) \oplus \cdots \oplus \ker P_r(u).$$
Les projecteurs de $\ker P(u)$ associés à cette décomposition sont des polynômes en $u$.
:::

:::demonstration
1. **Cas $r = 2$.** Par Bézout, il existe $A$ et $B$ tels que $AP_1 + BP_2 = 1$. Donc $x = (AP_1)(u)(x) + (BP_2)(u)(x)$ pour tout $x$.
2. **Somme.** Si $x \in \ker P(u)$, alors $P_2(u)\big((AP_1)(u)(x)\big) = A(u)P(u)(x) = 0$ : le premier terme est dans $\ker P_2(u)$. De même, le second est dans $\ker P_1(u)$.
3. **Somme directe.** Si $x$ est dans les deux noyaux, les deux termes sont nuls, donc $x = 0$.
4. **Projecteurs.** D'après l'étape 1, le projecteur sur $\ker P_2(u)$ est la restriction de $(AP_1)(u)$.
5. **Cas général.** $P_1$ est premier avec $P_2 \cdots P_r$ : on conclut par récurrence sur $r$.
:::

:::exemple
Si $u^2 = \mathrm{id}$ et si la caractéristique de $K$ n'est pas $2$, alors $X^2 - 1 = (X - 1)(X + 1)$, et $E = \ker(u - \mathrm{id}) \oplus \ker(u + \mathrm{id})$. Les projecteurs sont $\frac{1}{2}(\mathrm{id} + u)$ et $\frac{1}{2}(\mathrm{id} - u)$.
:::

:::contre-exemple Des facteurs non premiers entre eux
Pour $u = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $P = X \cdot X$, $\ker P(u) = K^2$, alors que $\ker u$ est une droite : aucune somme de copies de $\ker u$ ne donne $K^2$.
:::

:::remarque
L'énoncé reste vrai en dimension infinie. Il sert par exemple à résoudre les équations différentielles linéaires à coefficients constants.
:::`
      },
      {
        title: r`3. Polynôme caractéristique et théorème de Cayley-Hamilton`,
        content: r`:::definition
Le **polynôme caractéristique** de $u$ est $\chi_u = \det(X\,\mathrm{id} - u)$. Il est unitaire, de degré $n$. Le coefficient de $X^{n-1}$ est $-\operatorname{tr}(u)$ et le terme constant est $(-1)^n\det(u)$.
:::

:::theoreme Cayley-Hamilton
$\chi_u(u) = 0$. Autrement dit, $\mu_u$ divise $\chi_u$.
:::

La démonstration par densité est le développement 3.

:::propriete Comparer $\mu_u$ et $\chi_u$
• Ils ont les mêmes facteurs irréductibles, donc les mêmes racines dans toute extension de $K$.
• $\chi_u$ divise $\mu_u^n$.
:::

:::propriete Sous-espaces stables et multiplicités
• Si $F$ est stable par $u$, alors $\chi_u = \chi_{u|F}\,\chi_{\bar u}$, où $\bar u$ est l'endomorphisme induit sur $E/F$.
• Si $\lambda$ est une racine de $\chi_u$ de multiplicité $m_\lambda$, alors $1 \leq \dim \ker(u - \lambda\,\mathrm{id}) \leq m_\lambda$.
:::

:::exemple
Pour $A = \operatorname{diag}(1, 1, 2)$ : $\chi_A = (X - 1)^2(X - 2)$ et $\mu_A = (X - 1)(X - 2)$. Mêmes racines, multiplicités différentes.
:::

:::attention Une fausse preuve classique
On ne peut pas remplacer $X$ par $A$ dans $\det(XI_n - A)$. L'expression $\det(AI_n - A)$ est un nombre, alors que $\chi_A(A)$ est une matrice.
:::`
      },
      {
        title: r`4. Quand $u$ est-il diagonalisable ?`,
        content: r`:::theoreme Critères
Les propriétés suivantes sont équivalentes :
1. $u$ est diagonalisable ;
2. $E$ est la somme directe des sous-espaces propres de $u$ ;
3. $\chi_u$ est scindé et $\dim \ker(u - \lambda\,\mathrm{id}) = m_\lambda$ pour toute valeur propre $\lambda$ ;
4. $\mu_u$ est scindé à racines simples ;
5. $u$ annule un polynôme scindé à racines simples.
:::

:::demonstration de 1 ⟺ 4 ⟺ 5
1. Si $u$ est diagonalisable, de valeurs propres distinctes $\lambda_1, \dots, \lambda_r$, le polynôme $\prod_i (X - \lambda_i)$ s'annule en $u$ : il suffit de le vérifier sur une base de vecteurs propres. D'où 5.
2. Si $u$ annule $P$ scindé à racines simples, $\mu_u$ divise $P$ : il est aussi scindé à racines simples. D'où 4.
3. Si $\mu_u = \prod_i (X - \lambda_i)$, avec des $\lambda_i$ distincts, le lemme des noyaux donne $E = \ker \mu_u(u) = \bigoplus_i \ker(u - \lambda_i\,\mathrm{id})$. Donc $u$ est diagonalisable.
:::

:::corollaire
• La restriction d'un endomorphisme diagonalisable à un sous-espace stable est diagonalisable : elle annule le même polynôme.
• Sur $\mathbb{F}_q$, $u$ est diagonalisable si et seulement si $u^q = u$, car $X^q - X = \prod_{a \in \mathbb{F}_q}(X - a)$.
:::

:::theoreme Diagonalisation simultanée
Une famille d'endomorphismes diagonalisables qui commutent deux à deux est diagonalisable dans une même base.
:::

:::demonstration pour deux endomorphismes $u$ et $v$
1. Soit $F$ un sous-espace propre de $u$, pour la valeur propre $\lambda$. Si $x \in F$, $u(v(x)) = v(u(x)) = \lambda v(x)$ : $F$ est stable par $v$.
2. La restriction de $v$ à $F$ est diagonalisable : il existe une base de $F$ formée de vecteurs propres de $v$, qui sont aussi propres pour $u$.
3. On réunit ces bases quand $F$ parcourt les sous-espaces propres de $u$.
:::

**Choisir le bon critère.**

| Ce que l'on connaît | Critère à utiliser |
|:---|:---|
| Une relation polynomiale sur $u$ | 5 : polynôme annulateur scindé à racines simples |
| Les coefficients de la matrice | 3 : racines de $\chi_u$ et dimensions |
| Une matrice réelle symétrique | théorème spectral |
| Une seule valeur propre $\lambda$ | diagonalisable seulement si $u = \lambda\,\mathrm{id}$ |

:::exemple
Si $A \in \mathcal{M}_n(\mathbb{C})$ vérifie $A^k = I_n$ avec $k \geq 1$, elle est diagonalisable : $X^k - 1$ a $k$ racines distinctes dans $\mathbb{C}$.
:::

:::contre-exemple Le même énoncé sur $\mathbb{F}_p$
$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ vérifie $A^p = I_2$ dans $\mathcal{M}_2(\mathbb{F}_p)$. Elle n'est pas diagonalisable, car sa seule valeur propre est $1$ et $A \neq I_2$. Ici, $X^p - 1 = (X - 1)^p$ n'est pas à racines simples.
:::`
      },
      {
        title: r`5. Trigonalisation et endomorphismes nilpotents`,
        content: r`:::theoreme
$u$ est **trigonalisable** si et seulement si $\chi_u$ est scindé sur $K$, ou, ce qui revient au même, si $\mu_u$ est scindé sur $K$.

Toute matrice de $\mathcal{M}_n(\mathbb{C})$ est donc trigonalisable.
:::

:::demonstration
1. Une matrice triangulaire de diagonale $t_1, \dots, t_n$ a pour polynôme caractéristique $\prod_i (X - t_i)$, qui est scindé.
2. Réciproquement, on raisonne par récurrence sur $n$. Si $\chi_u$ est scindé, $u$ a un vecteur propre $e_1$. L'endomorphisme $\bar u$ induit sur $E/Ke_1$ vérifie $\chi_u = (X - \lambda_1)\chi_{\bar u}$ : $\chi_{\bar u}$ est scindé.
3. Par hypothèse de récurrence, $\bar u$ est triangulaire dans une base $(\bar e_2, \dots, \bar e_n)$. Alors $u$ l'est dans $(e_1, e_2, \dots, e_n)$.
:::

Une famille d'endomorphismes trigonalisables qui commutent deux à deux est trigonalisable dans une même base.

:::definition
$u$ est **nilpotent** si l'une de ses puissances est nulle. Son **indice** est le plus petit $p \geq 1$ tel que $u^p = 0$.
:::

:::propriete Caractérisations
Il y a équivalence entre :
• $u$ est nilpotent ;
• $\chi_u = X^n$ ;
• $\mu_u = X^p$ avec $p \leq n$ ;
• $u$ est trigonalisable et $0$ est sa seule valeur propre.

En caractéristique nulle, il y a aussi équivalence avec : $\operatorname{tr}(u^k) = 0$ pour tout $k \in \{1, \dots, n\}$.
:::

:::exemple
$N = \begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{pmatrix}$ vérifie $N^2 = 3E_{13}$ et $N^3 = 0$ : son indice est $3$.
:::

:::question Un endomorphisme est à la fois nilpotent et diagonalisable. Que peut-on dire ?
Il est nul. Sa seule valeur propre est $0$, donc sa matrice dans une base de vecteurs propres est la matrice nulle. Cet argument termine la preuve d'unicité de Dunford.
:::`
      },
      {
        title: r`6. Sous-espaces caractéristiques et décomposition de Dunford`,
        content: r`On suppose $\chi_u = \prod_{i=1}^r (X - \lambda_i)^{m_i}$ scindé, avec des $\lambda_i$ distincts.

:::definition
Le **sous-espace caractéristique** associé à $\lambda_i$ est $N_i = \ker(u - \lambda_i\,\mathrm{id})^{m_i}$.
:::

:::propriete
$E = N_1 \oplus \cdots \oplus N_r$, chaque $N_i$ est stable par $u$, et $\dim N_i = m_i$.
:::

Dans une base adaptée à cette décomposition, la matrice de $u$ est diagonale par blocs.

<svg class="geo-svg-figure" viewBox="0 0 360 200" width="360" height="200" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Matrice de u par blocs, avec deux valeurs propres. Le premier bloc, de taille m1, est triangulaire, de diagonale lambda 1. Le second, de taille m2, est triangulaire, de diagonale lambda 2. Les coefficients hors des blocs sont nuls. La diagonale forme d, la partie au-dessus de la diagonale dans chaque bloc forme n." xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2"><path d="M30,12 H18 V188 H30"/><path d="M182,12 H194 V188 H182"/></g><g stroke="none" fill-opacity="0.16"><path d="M26,20 H126 V120 z" fill="var(--fig-rouge, #dc2626)"/><path d="M126,120 H186 V180 z" fill="var(--fig-rouge, #dc2626)"/></g><g stroke="var(--fig-bleu, #2563eb)" stroke-width="4"><line x1="26" y1="20" x2="126" y2="120"/><line x1="126" y1="120" x2="186" y2="180"/></g><g fill="none" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 4"><rect x="26" y="20" width="100" height="100"/><rect x="126" y="120" width="60" height="60"/></g><g font-family="system-ui, sans-serif" font-size="17" font-weight="700" fill="var(--text-muted, #64748b)" text-anchor="middle"><text x="156" y="76">0</text><text x="76" y="156">0</text></g><g font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)"><text x="210" y="50">bloc de taille m₁,</text><text x="210" y="68">valeur propre λ₁</text><text x="210" y="100" fill="var(--fig-bleu, #2563eb)" font-weight="700">diagonale : d</text><text x="210" y="120" fill="var(--fig-rouge, #dc2626)" font-weight="700">au-dessus : n</text><text x="210" y="152">bloc de taille m₂,</text><text x="210" y="170">valeur propre λ₂</text></g></svg>

:::theoreme Décomposition de Dunford
Si $\chi_u$ est scindé, il existe un **unique** couple $(d, n)$ d'endomorphismes tel que
$$u = d + n, \quad d \text{ diagonalisable}, \quad n \text{ nilpotent}, \quad dn = nd.$$
De plus, $d$ et $n$ sont des polynômes en $u$.
:::

La preuve complète est le développement 1. Sur chaque $N_i$, $d$ est l'homothétie de rapport $\lambda_i$, et $n = u - \lambda_i\,\mathrm{id}$.

:::contre-exemple La commutation est indispensable
$A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ a deux valeurs propres distinctes, donc elle est diagonalisable. Sa décomposition est $D = A$, $N = 0$. Séparer la diagonale $\operatorname{diag}(1, 2)$ du coefficient $1$ donne deux matrices qui **ne commutent pas** : ce n'est pas la décomposition de Dunford.
:::

:::question Sur une matrice triangulaire dont tous les coefficients diagonaux sont égaux, quelle est la décomposition ?
Si la diagonale est constante, égale à $\lambda$, alors $D = \lambda I_n$ commute avec tout. La partie strictement triangulaire est nilpotente. Dans ce cas seulement, on lit la décomposition directement : $A = \lambda I_n + N$.
:::`
      },
      {
        title: r`7. Exponentielle de matrices`,
        content: r`:::definition
Pour $A \in \mathcal{M}_n(\mathbb{C})$, on pose $\exp(A) = \displaystyle\sum_{k \geq 0} \frac{A^k}{k!}$. La série converge normalement sur toute partie bornée.
:::

:::propriete Règles de calcul
• Si $AB = BA$, alors $\exp(A + B) = \exp(A)\exp(B)$.
• $\exp(A)$ est inversible, d'inverse $\exp(-A)$.
• $\exp(PAP^{-1}) = P\exp(A)P^{-1}$ et $\det \exp(A) = e^{\operatorname{tr} A}$.
• $\exp(A)$ est un **polynôme en $A$**, mais ce polynôme dépend de $A$.
:::

:::contre-exemple Sans commutation
Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, $\exp(A)\exp(B) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$. Mais $\exp(A + B) = \begin{pmatrix} \cosh 1 & \sinh 1 \\ \sinh 1 & \cosh 1 \end{pmatrix}$, dont les deux coefficients diagonaux sont égaux.
:::

:::theoreme Systèmes différentiels
L'application $t \mapsto \exp(tA)$ est dérivable, de dérivée $A\exp(tA) = \exp(tA)A$. L'unique solution de $X' = AX$, $X(0) = X_0$, est $t \mapsto \exp(tA)X_0$.
:::

:::propriete Calcul par Dunford
Si $A = D + N$ est la décomposition de Dunford de $A$ et $p$ l'indice de $N$, alors
$$\exp(tA) = \exp(tD)\sum_{k=0}^{p-1} \frac{t^kN^k}{k!}.$$
:::

:::exemple
Pour $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ : $D = 2I_2$, $N = E_{12}$ et $N^2 = 0$. Donc $\exp(tA) = e^{2t}(I_2 + tN) = \begin{pmatrix} e^{2t} & te^{2t} \\ 0 & e^{2t} \end{pmatrix}$.
:::

:::corollaire Comportement en $+\infty$
Toutes les solutions de $X' = AX$ tendent vers $0$ en $+\infty$ si et seulement si toutes les valeurs propres de $A$ ont une partie réelle strictement négative.
:::`
      },
      {
        title: r`8. Réduction et topologie de $\mathcal{M}_n(\mathbb{C})$`,
        content: r`:::theoreme Densité
L'ensemble des matrices diagonalisables est **dense** dans $\mathcal{M}_n(\mathbb{C})$.
:::

:::idee
On trigonalise, puis on perturbe légèrement les coefficients diagonaux pour les rendre distincts. Une identité polynomiale vraie pour les matrices diagonalisables est donc vraie partout, par continuité (développement 3).
:::

:::exemple
$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ n'est pas diagonalisable. C'est la limite des matrices $\begin{pmatrix} 1 & 1 \\ 0 & 1 + \frac{1}{k} \end{pmatrix}$, qui le sont.
:::

:::contre-exemple C'est faux sur $\mathbb{R}$
Une limite de matrices réelles diagonalisables sur $\mathbb{R}$ a un polynôme caractéristique scindé sur $\mathbb{R}$. Cela exclut $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, dont le polynôme caractéristique est $X^2 + 1$.
:::

**À connaître aussi.**

• $GL_n(\mathbb{C})$ est un ouvert dense de $\mathcal{M}_n(\mathbb{C})$.
• L'intérieur de l'ensemble des matrices diagonalisables de $\mathcal{M}_n(\mathbb{C})$ est l'ensemble des matrices à $n$ valeurs propres distinctes.
• Une matrice est nilpotente si et seulement si la matrice nulle est adhérente à sa classe de similitude.`
      },
      {
        title: r`9. Endomorphismes cycliques et invariants de similitude`,
        scope: 'externe',
        content: r`:::definition
$u$ est **cyclique** s'il existe $x \in E$ tel que $(x, u(x), \dots, u^{n-1}(x))$ soit une base de $E$. La matrice de $u$ dans cette base est la **matrice compagnon** de $\chi_u$.
:::

:::propriete
$u$ est cyclique si et seulement si $\mu_u = \chi_u$.
:::

Cela repose sur un lemme : pour tout $u$, il existe $x \in E$ dont le polynôme annulateur local $\mu_{u,x}$, générateur de $\{P : P(u)(x) = 0\}$, est égal à $\mu_u$.

:::exemple
Une matrice à $n$ valeurs propres distinctes est cyclique, puisque $\mu = \chi$. Au contraire, $I_2$ ne l'est pas : $\mu = X - 1$ et $\chi = (X - 1)^2$.
:::

:::theoreme Réduction de Frobenius (admis)
Il existe une unique suite de polynômes unitaires non constants $P_1, \dots, P_s$ telle que $P_{i+1}$ divise $P_i$ et que $u$ soit représenté par une matrice diagonale par blocs, de blocs les matrices compagnons des $P_i$.

Alors $P_1 = \mu_u$ et $P_1 \cdots P_s = \chi_u$. Deux endomorphismes sont semblables si et seulement s'ils ont les mêmes invariants $P_1, \dots, P_s$.
:::

:::corollaire
Deux matrices réelles semblables sur $\mathbb{C}$ sont semblables sur $\mathbb{R}$.
:::

:::attention Le jour de l'oral
Le programme ne cite pas cette réduction. Ne la proposez que si vous la maîtrisez.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer une décomposition de Dunford en pratique',
        example: r`$A = \begin{pmatrix} 3 & 1 & 0 \\ -1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$`,
        steps: [
          r`**1. Polynôme caractéristique.** En développant selon la dernière colonne, $\chi_A = (X - 1)\big((X-3)(X-1) + 1\big) = (X-1)(X-2)^2$.`,
          r`**2. Projecteur sur le sous-espace caractéristique.** On cherche $P$ tel que $P \equiv 1 \pmod{X-1}$ et $P \equiv 0 \pmod{(X-2)^2}$ : $P = (X-2)^2$ convient. Donc $\pi_1 = (A - 2I)^2$ est le projecteur sur $\ker(A - I)$ parallèlement à $\ker (A - 2I)^2$.`,
          r`**3. Partie diagonalisable.** $D = 1 \cdot \pi_1 + 2(I - \pi_1) = 2I - (A - 2I)^2$. On calcule $A - 2I = \begin{pmatrix} 1 & 1 & 0 \\ -1 & -1 & 0 \\ 1 & 0 & -1 \end{pmatrix}$ et $(A-2I)^2 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, d'où $D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & -1 & 1 \end{pmatrix}$.`,
          r`**4. Partie nilpotente.** $N = A - D = \begin{pmatrix} 1 & 1 & 0 \\ -1 & -1 & 0 \\ 1 & 1 & 0 \end{pmatrix}$, et $N^2 = 0$.`,
          r`**5. Contrôle.** $DN = ND = 2N$ : les deux matrices commutent. L'unicité garantit que c'est la bonne décomposition.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une matrice est diagonalisable : choisir le bon critère',
        example: r`Une matrice vérifie $A^3 = A$ ; une autre est donnée par ses coefficients ; une troisième est réelle et symétrique.`,
        steps: [
          r`**Une relation polynomiale est donnée** : on cherche un polynôme annulateur scindé à racines simples. Ici $X^3 - X = X(X-1)(X+1)$ convient si la caractéristique du corps n'est pas $2$.`,
          r`**La matrice est explicite** : on calcule $\chi_A$. S'il a $n$ racines distinctes dans $K$, c'est fini. Sinon, on compare la dimension de chaque sous-espace propre à la multiplicité, uniquement pour les racines multiples.`,
          r`**La matrice est réelle et symétrique** : le théorème spectral donne une base orthonormée de vecteurs propres. Attention, une matrice symétrique **complexe** peut ne pas être diagonalisable : $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est nilpotente et non nulle.`,
          r`**Pour montrer qu'elle ne l'est pas** : une seule valeur propre $\lambda$ et $A \neq \lambda I$ suffit à conclure.`
        ]
      },
      {
        title: r`Méthode : Calculer $\exp(tA)$ sans réduire complètement`,
        example: r`$A$ annule $(X-1)(X-2)^2$, comme dans la première méthode.`,
        steps: [
          r`**1. Chercher un polynôme en $A$.** Il existe un polynôme $R_t$ de degré au plus $2$ tel que $\exp(tA) = R_t(A)$ : c'est celui qui coïncide avec $x \mapsto e^{tx}$ en $1$, et en $2$ à l'ordre $1$. Il est déterminé par $R_t(1) = e^{t}$, $R_t(2) = e^{2t}$ et $R_t'(2) = te^{2t}$.`,
          r`**2. Trouver ses coefficients.** On écrit $R_t = \alpha (X-2)^2 + \beta (X-2) + \gamma$. Alors $\gamma = e^{2t}$, $\beta = te^{2t}$ et $\alpha - \beta + \gamma = e^t$, donc $\alpha = e^t + (t-1)e^{2t}$.`,
          r`**3. Conclure.** $\exp(tA) = e^{2t} I + te^{2t}(A - 2I) + \big(e^t + (t-1)e^{2t}\big)(A-2I)^2$.`,
          r`**4. Contrôles rapides** : en $t = 0$, on trouve $I$ ; la dérivée en $0$ doit donner $A$. Ici $\alpha'(0) = 1 + 1 - 2 = 0$, $\beta'(0) = 1$ et $\gamma'(0) = 2$ : on obtient bien $2I + (A - 2I) = A$.`
        ]
      }
    ],
    developments: [
      {
        title: 'Décomposition de Dunford : existence, unicité, caractère polynomial',
        lessons: agregLecons([150, 151, 152, 156], [117, 118, 119, 122, 309, 316, 317]),
        statement: r`Soit $E$ un $K$-espace vectoriel de dimension finie et $u \in \mathcal{L}(E)$ dont le polynôme caractéristique est scindé. Il existe un unique couple $(d, n)$ d'endomorphismes de $E$ tel que $u = d + n$, $d$ diagonalisable, $n$ nilpotent et $dn = nd$. De plus, $d$ et $n$ appartiennent à $K[u]$.`,
        proof: r`:::idee
Sur chaque sous-espace caractéristique, $u$ est une homothétie plus un nilpotent. Le théorème chinois fournit un seul polynôme qui réalise toutes ces homothéties à la fois ; c'est ce caractère polynomial qui donne ensuite l'unicité.
:::

**Étape 1 : existence.** C'est ici que sert l'hypothèse « $\chi_u$ est scindé ». Écrivons $\chi_u = \prod_{i=1}^r (X - \lambda_i)^{m_i}$, les $\lambda_i$ étant deux à deux distincts, et $N_i = \ker(u - \lambda_i\,\mathrm{id})^{m_i}$. D'après le théorème de Cayley-Hamilton, $\chi_u(u) = 0$. Le lemme des noyaux donne
$$E = N_1 \oplus \cdots \oplus N_r.$$
Les polynômes $(X - \lambda_i)^{m_i}$ sont deux à deux premiers entre eux. Par le théorème chinois dans $K[X]$, il existe $P \in K[X]$ tel que $P \equiv \lambda_i \pmod{(X - \lambda_i)^{m_i}}$ pour tout $i$. Posons $d = P(u)$ et $n = u - d$.

Soit $x \in N_i$. On écrit $P = \lambda_i + (X-\lambda_i)^{m_i} Q_i$, donc $d(x) = \lambda_i x$. Ainsi $d$ est diagonalisable, puisque $E$ est la somme des $N_i$. Chaque $N_i$ est stable par $u$ et par $d$, et $n$ coïncide sur $N_i$ avec $u - \lambda_i\,\mathrm{id}$, donc $n^{m_i}$ est nul sur $N_i$. Avec $m = \max m_i$, on obtient $n^m = 0$ : $n$ est nilpotent.

Enfin $d$ et $n$ sont des polynômes en $u$ : ils commutent.

**Étape 2 : unicité.** C'est ici que sert l'hypothèse $d'n' = n'd'$. Soit $(d', n')$ un autre couple convenable. Comme $d'$ commute avec $n'$, il commute avec $u = d' + n'$, donc avec tout polynôme en $u$, en particulier avec $d$. De même, $n'$ commute avec $n$. L'égalité $d + n = d' + n'$ donne
$$d - d' = n' - n.$$

• $d$ et $d'$ sont diagonalisables et commutent : ils sont diagonalisables dans une même base, donc $d - d'$ est diagonalisable.
• $n$ et $n'$ sont nilpotents et commutent. Si $n^p = n'^q = 0$, la formule du binôme donne $(n' - n)^{p+q-1} = \sum_k \binom{p+q-1}{k} n'^k (-n)^{p+q-1-k} = 0$, car dans chaque terme $k \geq q$ ou $p + q - 1 - k \geq p$. Donc $n' - n$ est nilpotent.

L'endomorphisme $d - d'$ est diagonalisable et nilpotent : sa seule valeur propre est $0$, il est donc nul. Ainsi $d = d'$ et $n = n'$. $\blacksquare$`,
        tips: [
          r`Être prêt à démontrer la diagonalisation simultanée de deux endomorphismes qui commutent : c'est une question naturelle.`,
          r`Savoir dire où l'on utilise que les facteurs sont premiers entre eux : lemme des noyaux **et** théorème chinois.`,
          r`Avoir un exemple de taille $3$ prêt au tableau.`
        ]
      },
      {
        title: r`Surjectivité de l'exponentielle de $\mathcal{M}_n(\mathbb{C})$ dans $GL_n(\mathbb{C})$`,
        scope: 'externe',
        lessons: agregLecons([150, 155, 156, 204, 214], []),
        statement: r`Pour toute matrice $A \in GL_n(\mathbb{C})$, il existe un polynôme $Q \in \mathbb{C}[X]$ tel que $A = \exp(Q(A))$. En particulier, $\exp : \mathcal{M}_n(\mathbb{C}) \to GL_n(\mathbb{C})$ est surjective.
**Conséquence.** Une matrice $B \in GL_n(\mathbb{R})$ est l'exponentielle d'une matrice réelle si et seulement si $B$ est le carré d'une matrice réelle.`,
        proof: r`:::idee
On travaille dans l'algèbre commutative $\mathbb{C}[A]$, où $\exp$ est un morphisme de groupes. Son image est à la fois ouverte et fermée dans un groupe connexe : elle le remplit entièrement.
:::

**Étape 0 : le cadre.** Notons $\mathcal{A} = \mathbb{C}[A]$, algèbre commutative de dimension finie, et $\mathcal{A}^\times$ le groupe de ses éléments inversibles. Un élément de $\mathcal{A}$ inversible dans $\mathcal{M}_n(\mathbb{C})$ a son inverse dans $\mathcal{A}$ (l'inverse d'une matrice est un polynôme en cette matrice), donc $\mathcal{A}^\times = \mathcal{A} \cap GL_n(\mathbb{C})$.

En particulier, $\mathcal{A}^\times$ est un ouvert de $\mathcal{A}$ qui contient $A$. L'algèbre $\mathcal{A}$ est un sous-espace de dimension finie, donc fermé : $\exp$ envoie $\mathcal{A}$ dans $\mathcal{A}^\times$. Comme $\mathcal{A}$ est commutative, $\exp : (\mathcal{A}, +) \to (\mathcal{A}^\times, \times)$ est un morphisme de groupes.

Montrons qu'il est surjectif.

**Étape 1 : $\mathcal{A}^\times$ est connexe.** Soit $M, N \in \mathcal{A}^\times$. La fonction $z \mapsto \det\big((1-z)M + zN\big)$ est polynomiale et non nulle (elle vaut $\det M \neq 0$ en $0$) : elle n'a qu'un nombre fini de zéros, et ni $0$ ni $1$ n'en sont. Le complémentaire d'une partie finie de $\mathbb{C}$ est connexe par arcs, donc il existe un chemin continu $\gamma$ de $0$ à $1$ qui évite ces zéros. Alors $t \mapsto (1 - \gamma(t))M + \gamma(t)N$ est un chemin continu dans $\mathcal{A}^\times$ de $M$ à $N$.

**Étape 2 : $\exp(\mathcal{A})$ est ouvert dans $\mathcal{A}^\times$.** L'application $\exp : \mathcal{A} \to \mathcal{A}$ est de classe $\mathcal{C}^1$ et sa différentielle en $0$ est l'identité, car $\exp(H) = I + H + o(\|H\|)$. Par le théorème d'inversion locale, $\exp(\mathcal{A})$ contient un voisinage ouvert $V$ de $I$ dans $\mathcal{A}$.

Pour $M \in \mathcal{A}$, l'ensemble $\exp(M)V$ est contenu dans $\exp(\mathcal{A})$ (morphisme de groupes) ; c'est un voisinage de $\exp(M)$, car la multiplication par $\exp(M)$ est un homéomorphisme de $\mathcal{A}$. Donc $\exp(\mathcal{A})$ est ouvert.

**Étape 3 : $\exp(\mathcal{A})$ est fermé dans $\mathcal{A}^\times$.** C'est un sous-groupe $H$ de $\mathcal{A}^\times$. Son complémentaire est la réunion des classes $MH$ pour $M \in \mathcal{A}^\times \setminus H$, qui sont ouvertes puisque $H$ l'est.

**Étape 4 : conclusion.** Comme $\exp(\mathcal{A})$ est non vide, la connexité donne $\exp(\mathcal{A}) = \mathcal{A}^\times$. Or $A \in \mathcal{A}^\times$ : il existe $Q$ tel que $A = \exp(Q(A))$.

**Étape 5 : la conséquence sur $\mathbb{R}$.** Si $B = \exp(M)$ avec $M$ réelle, alors $B = \exp(M/2)^2$. Réciproquement, soit $B = C^2$ avec $C$ réelle, nécessairement inversible. Il existe $Q \in \mathbb{C}[X]$ tel que $C = \exp(Q(C))$. En conjuguant, $C = \exp(\overline{Q}(C))$, où $\overline{Q}$ a pour coefficients les conjugués de ceux de $Q$. Les matrices $Q(C)$ et $\overline{Q}(C)$ commutent, donc $B = C^2 = \exp\big((Q + \overline{Q})(C)\big)$, et $(Q + \overline{Q})(C)$ est réelle. $\blacksquare$`,
        tips: [
          r`Justifier que $\mathcal{A}$ est fermée : tout sous-espace de dimension finie d'un espace normé est fermé.`,
          r`La matrice $\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$ est-elle l'exponentielle d'une matrice réelle ? Non : une racine carrée réelle $C$ aurait des valeurs propres $\pm i$, conjuguées donc distinctes ; elle serait diagonalisable sur $\mathbb{C}$, et son carré aussi, ce qui est faux.`,
          r`Pour tenir en 15 minutes, annoncer la conséquence sur $\mathbb{R}$ et ne la rédiger que s'il reste du temps.`
        ]
      },
      {
        title: r`Densité des matrices diagonalisables et théorème de Cayley-Hamilton`,
        lessons: agregLecons([149, 150, 152, 206], [117, 118, 119, 121, 309, 316]),
        statement: r`L'ensemble des matrices de $\mathcal{M}_n(\mathbb{C})$ à $n$ valeurs propres distinctes est dense dans $\mathcal{M}_n(\mathbb{C})$. On en déduit le théorème de Cayley-Hamilton : $\chi_A(A) = 0$ pour toute $A \in \mathcal{M}_n(\mathbb{C})$.`,
        proof: r`:::idee
Le théorème est évident pour une matrice diagonalisable. Comme ces matrices sont denses et que $A \mapsto \chi_A(A)$ est continue, il est vrai pour toutes.
:::

**Étape 1 : densité.** Soit $A \in \mathcal{M}_n(\mathbb{C})$. Comme $\chi_A$ est scindé, il existe $P \in GL_n(\mathbb{C})$ et $T$ triangulaire supérieure, de coefficients diagonaux $t_1, \dots, t_n$, telles que $A = PTP^{-1}$. Pour $k \geq 1$, posons
$$T_k = T + \frac{1}{k}\operatorname{diag}(1, 2, \dots, n), \qquad A_k = PT_kP^{-1}.$$
Alors $A_k \to A$ par continuité du produit matriciel. Les valeurs propres de $A_k$ sont les $t_j + \frac{j}{k}$.

Pour $i \neq j$, l'égalité $t_i + \frac{i}{k} = t_j + \frac{j}{k}$ équivaut à $k(t_i - t_j) = j - i \neq 0$, donc n'a lieu que pour au plus une valeur de $k$. Il n'y a qu'un nombre fini de couples $(i, j)$ : pour $k$ assez grand, $A_k$ a $n$ valeurs propres distinctes. Elle est alors diagonalisable.

**Étape 2 : cas diagonalisable.** Si $A = P\operatorname{diag}(\lambda_1, \dots, \lambda_n)P^{-1}$, alors $\chi_A(A) = P\operatorname{diag}(\chi_A(\lambda_1), \dots, \chi_A(\lambda_n))P^{-1} = 0$.

**Étape 3 : passage à la limite.** Les coefficients de $\chi_A$ sont des fonctions polynomiales des coefficients de $A$. L'application $\Phi : A \mapsto \chi_A(A)$ est donc polynomiale en les coefficients de $A$, et en particulier continue sur $\mathcal{M}_n(\mathbb{C})$. Elle est nulle sur une partie dense d'après les étapes 1 et 2 : elle est nulle partout. $\blacksquare$

**Prolongement (autres corps).** Les coefficients de $\Phi(A)$ sont des polynômes à coefficients **entiers** en les $n^2$ coefficients de $A$. Ils sont nuls comme fonctions sur $\mathbb{C}^{n^2}$, donc comme polynômes, car $\mathbb{C}$ est infini. L'identité $\chi_A(A) = 0$ est alors vraie sur tout corps, et même sur tout anneau commutatif.`,
        tips: [
          r`Bien dire quelle application est continue et pourquoi : c'est le cœur de la preuve.`,
          r`Le jury peut demander si la densité subsiste sur $\mathbb{R}$. Réponse : non, une matrice de rotation d'angle $\frac{\pi}{2}$ n'est pas limite de matrices diagonalisables sur $\mathbb{R}$, car le discriminant de $\chi$ en dimension 2 est continu et vaut ici $-4 < 0$.`,
          r`Autres applications du même procédé : $\chi_{AB} = \chi_{BA}$ (densité de $GL_n(\mathbb{C})$) et $\det \exp(A) = e^{\operatorname{tr} A}$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Une matrice de $\mathcal{M}_n(\mathbb{C})$ dont le polynôme caractéristique a une racine double n'est pas diagonalisable.`, v: false, a: r`La matrice $I_2$ est diagonale et $\chi_{I_2} = (X-1)^2$. Avoir $n$ racines distinctes est une condition suffisante, pas nécessaire. C'est le polynôme **minimal** qui doit être à racines simples.` },
      { q: r`Si $A \in \mathcal{M}_n(\mathbb{R})$ vérifie $A^3 = A + I_n$, alors $\det A > 0$.`, v: true, a: r`Le polynôme $P = X^3 - X - 1$ annule $A$. Il a une seule racine réelle $\alpha$, avec $\alpha > 1$ (car $P(1) < 0$ et les extrema locaux de $P$, en $\pm\frac{1}{\sqrt 3}$, sont négatifs), et deux racines complexes conjuguées $\beta, \bar\beta$. Comme $\chi_A$ est réel, $\beta$ et $\bar\beta$ ont la même multiplicité $q$. Donc $\det A = \alpha^p |\beta|^{2q} > 0$.` },
      { q: r`Deux matrices de $\mathcal{M}_n(\mathbb{C})$ ayant même polynôme caractéristique et même polynôme minimal sont semblables.`, v: false, a: r`Vrai pour $n \leq 3$, faux dès $n = 4$ : les matrices nilpotentes à blocs de tailles $(2, 2)$ et $(2, 1, 1)$ ont toutes deux $\chi = X^4$ et $\mu = X^2$, mais leurs rangs sont $2$ et $1$.` },
      { q: r`Si $AB = BA$ avec $A$ et $B$ trigonalisables, alors $A$ et $B$ sont trigonalisables dans une même base.`, v: true, a: r`Par récurrence sur $n$ : un sous-espace propre de $A$ est stable par $B$, qui y admet un vecteur propre (son polynôme caractéristique restreint est scindé). Ce vecteur propre commun commence la base ; on passe ensuite au quotient.` },
      { q: r`Pour toutes matrices $A, B \in \mathcal{M}_n(\mathbb{R})$, $\exp(A + B) = \exp(A)\exp(B)$.`, v: false, a: r`Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, on a $\exp(A)\exp(B) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$, alors que $\exp(A + B) = \begin{pmatrix} \cosh 1 & \sinh 1 \\ \sinh 1 & \cosh 1 \end{pmatrix}$, dont les coefficients diagonaux sont égaux.` },
      { q: r`Si $u$ est diagonalisable et si $F$ est un sous-espace stable par $u$, alors $F$ admet un supplémentaire stable par $u$.`, v: true, a: r`On part d'une base de $F$ et on la complète par des vecteurs d'une base de $E$ formée de vecteurs propres de $u$ (théorème de la base incomplète). Les vecteurs ajoutés engendrent un supplémentaire stable. Sur $\mathbb{C}$, un endomorphisme dont tout sous-espace stable admet un supplémentaire stable est diagonalisable.` },
      { q: r`Une matrice réelle dont toutes les valeurs propres complexes sont nulles est nulle.`, v: false, a: r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ est nilpotente et non nulle. L'énoncé devient vrai si la matrice est supposée diagonalisable, par exemple symétrique réelle.` }
    ],
    traps: [
      r`Écrire « $A$ est diagonalisable car $\chi_A$ est scindé » : il faut $\mu_A$ scindé **à racines simples**, ou les bonnes dimensions de sous-espaces propres.`,
      r`Oublier de préciser le corps : une rotation du plan d'angle $\frac{\pi}{2}$ est diagonalisable sur $\mathbb{C}$, pas sur $\mathbb{R}$.`,
      r`Lire la décomposition de Dunford sur une matrice triangulaire en séparant la diagonale du reste, sans vérifier la commutation.`,
      r`« Démontrer » Cayley-Hamilton en remplaçant $X$ par $A$ dans $\det(XI_n - A)$ : l'expression $\det(AI_n - A)$ est un scalaire, alors que $\chi_A(A)$ est une matrice.`,
      r`Affirmer que $\exp(A)$ est « un polynôme en $A$ » en laissant croire que le même polynôme convient pour toutes les matrices.`
    ],
    juryQuestions: [
      { q: r`Donner une matrice de $\mathcal{M}_2(\mathbb{R})$ sans valeur propre réelle, puis une matrice trigonalisable non diagonalisable.`, a: r`Une rotation d'angle $\frac{\pi}{2}$ : $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, de polynôme caractéristique $X^2 + 1$. Puis $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ : seule valeur propre $1$, et la matrice n'est pas $I_2$.` },
      { q: r`Pourquoi $\chi_u$ divise-t-il $\mu_u^n$ ?`, a: r`Comme $\deg \chi_u = n$, chaque facteur irréductible de $\chi_u$ y figure avec un exposant au plus $n$ : il suffit de montrer qu'il divise $\mu_u$. Dans une extension où $\chi_u$ est scindé, une racine d'un tel facteur $P$ est valeur propre, donc racine de $\mu_u$. Ainsi $P$ et $\mu_u$ ont une racine commune, donc $P \wedge \mu_u \neq 1$ et $P$ divise $\mu_u$.` },
      { q: r`Quel est le commutant d'une matrice diagonale $D$ à coefficients diagonaux distincts ?`, a: r`L'ensemble des matrices diagonales : si $AD = DA$, alors $a_{ij}(d_j - d_i) = 0$. Par interpolation de Lagrange, c'est aussi $K[D]$, de dimension $n$.` },
      { q: r`Comment calculer $A^{100}$ pour une matrice $3 \times 3$ sans la diagonaliser ?`, a: r`On effectue la division euclidienne de $X^{100}$ par un polynôme annulateur de degré au plus $3$. Le reste, de degré au plus $2$, se trouve en évaluant en les racines, et en dérivant pour une racine multiple.` },
      { q: r`Une matrice $A \in \mathcal{M}_n(\mathbb{C})$ telle que $A^k = I_n$ pour un $k \geq 1$ est-elle diagonalisable ? Et sur $\mathbb{F}_p$ ?`, a: r`Sur $\mathbb{C}$, oui : $X^k - 1$ est scindé à racines simples. Sur $\mathbb{F}_p$, non en général : $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ vérifie $A^p = I_2$ sans être diagonalisable. Ici, $X^p - 1 = (X-1)^p$.` },
      { q: r`À quelle condition les solutions de $X' = AX$ sont-elles toutes bornées sur $\mathbb{R}_+$ ?`, a: r`Toutes les valeurs propres ont une partie réelle négative ou nulle et, pour celles de partie réelle nulle, le sous-espace caractéristique est égal au sous-espace propre (pas de partie nilpotente, qui ferait apparaître un facteur polynomial en $t$).` }
    ],
    recap: [
      r`$\mu_u$ engendre l'idéal des polynômes annulateurs ; ses racines dans $K$ sont les valeurs propres de $u$.`,
      r`Lemme des noyaux : si les $P_i$ sont deux à deux premiers entre eux, $\ker (P_1 \cdots P_r)(u) = \bigoplus_i \ker P_i(u)$.`,
      r`Cayley-Hamilton : $\chi_u(u) = 0$, donc $\mu_u$ divise $\chi_u$.`,
      r`$u$ est diagonalisable si et seulement si $\mu_u$ est scindé à racines simples ; trigonalisable si et seulement si $\chi_u$ est scindé.`,
      r`Dunford : si $\chi_u$ est scindé, $u = d + n$ de façon unique, avec $d$ diagonalisable, $n$ nilpotent et $dn = nd$. De plus, $d, n \in K[u]$.`,
      r`$\exp(A + B) = \exp(A)\exp(B)$ **si** $AB = BA$ ; $\det \exp(A) = e^{\operatorname{tr} A}$.`,
      r`$X' = AX$ a pour solutions $t \mapsto \exp(tA)X_0$ ; avec Dunford, $\exp(tA) = \exp(tD)\sum_{k<p} \frac{(tN)^k}{k!}$.`,
      r`Les matrices diagonalisables sont denses dans $\mathcal{M}_n(\mathbb{C})$, pas dans $\mathcal{M}_n(\mathbb{R})$ si $n \geq 2$.`
    ],
    flashcards: [
      { q: 'Énoncé du lemme des noyaux ?', a: r`Si $P = P_1 \cdots P_r$ avec des $P_i$ **deux à deux premiers entre eux**, alors $\ker P(u) = \bigoplus_i \ker P_i(u)$, et les projecteurs associés sont des polynômes en $u$.` },
      { q: 'Critère de diagonalisabilité par le polynôme minimal ?', a: r`$u$ est diagonalisable si et seulement si $\mu_u$ est scindé à racines simples, ce qui équivaut à l'existence d'un polynôme annulateur scindé à racines simples.` },
      { q: 'Énoncé de la décomposition de Dunford ?', a: r`Si $\chi_u$ est scindé, il existe un unique couple $(d, n)$ avec $u = d + n$, $d$ diagonalisable, $n$ nilpotent, $dn = nd$. De plus $d, n \in K[u]$.` },
      { q: r`Quand a-t-on $\exp(A+B) = \exp(A)\exp(B)$ ?`, a: r`Dès que $AB = BA$ (condition suffisante). C'est faux en général.` },
      { q: r`Que vaut $\det(\exp A)$ ?`, a: r`$e^{\operatorname{tr} A}$, vu en trigonalisant $A$ sur $\mathbb{C}$.` },
      { q: 'Caractérisation des endomorphismes nilpotents par les traces ?', a: r`En caractéristique nulle, $u$ est nilpotent si et seulement si $\operatorname{tr}(u^k) = 0$ pour $k = 1, \dots, n$.` },
      { q: 'Les matrices diagonalisables sont-elles denses ?', a: r`Oui dans $\mathcal{M}_n(\mathbb{C})$. Non dans $\mathcal{M}_n(\mathbb{R})$ pour $n \geq 2$ : l'adhérence est l'ensemble des matrices trigonalisables sur $\mathbb{R}$.` },
      { q: r`Dimension du sous-espace caractéristique associé à $\lambda$ ?`, a: r`La multiplicité de $\lambda$ comme racine de $\chi_u$.` },
      { q: r`Critère de diagonalisabilité sur $\mathbb{F}_q$ ?`, a: r`$u^q = u$, car $X^q - X = \prod_{a \in \mathbb{F}_q} (X - a)$ est scindé à racines simples.` }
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
    X(1, 1, 'Trace d\'une matrice vérifiant une relation polynomiale', 'Utiliser un polynôme annulateur',
      r`Soit $A \in \mathcal{M}_5(\mathbb{R})$ telle que $A^2 = A$ et $\operatorname{rg}(A) = 3$. Quelle est la trace de $A$ ?`, '3',
      r`Quel endomorphisme remarquable $A$ représente-t-elle ?`,
      r`Écrivez la matrice de cet endomorphisme dans une base adaptée à $\operatorname{Im} A \oplus \ker A$.`,
      r`$A$ est la matrice d'un projecteur. Dans une base adaptée à $\mathbb{R}^5 = \operatorname{Im} A \oplus \ker A$, elle devient $\operatorname{diag}(1, 1, 1, 0, 0)$. La trace est invariante par changement de base : $\operatorname{tr} A = \operatorname{rg} A =$ **3**.`),
    Q(2, 1, 'Conséquence d\'un polynôme annulateur', 'Choisir un critère de diagonalisabilité',
      r`Une matrice $A \in \mathcal{M}_n(\mathbb{R})$ vérifie $A^2 + A - 2I_n = 0$. Que peut-on affirmer ?`,
      [r`$A$ est diagonalisable sur $\mathbb{R}$, à valeurs propres dans $\{-2 ; 1\}$`, r`$A$ est diagonalisable sur $\mathbb{R}$, et $-2$ et $1$ sont toutes deux valeurs propres`, r`$A$ est diagonalisable sur $\mathbb{C}$, mais pas toujours sur $\mathbb{R}$`, r`$A$ est inversible, mais pas toujours diagonalisable`], 0,
      r`Factorisez le polynôme annulateur.`,
      r`Les valeurs propres sont **parmi** les racines d'un polynôme annulateur : toutes les racines sont-elles forcément atteintes ?`,
      r`$X^2 + X - 2 = (X - 1)(X + 2)$ est scindé à racines simples sur $\mathbb{R}$ : $A$ est diagonalisable sur $\mathbb{R}$ et ses valeurs propres appartiennent à $\{-2 ; 1\}$. Elles ne sont pas forcément toutes deux atteintes : $A = I_n$ vérifie la relation.`),
    X(3, 1, 'Déterminant d\'une exponentielle', 'Calculer avec l\'exponentielle de matrices',
      r`Soit $A = \begin{pmatrix} 2 & 7 & -1 \\ 0 & -5 & 4 \\ 1 & 3 & 3 \end{pmatrix}$. Calculez $\det(\exp(A))$.`, '1',
      r`Il est inutile de calculer $\exp(A)$ : quel invariant de $A$ intervient ?`,
      r`Utilisez $\det(\exp(A)) = e^{\operatorname{tr}(A)}$.`,
      r`$\operatorname{tr}(A) = 2 - 5 + 3 = 0$, donc $\det(\exp(A)) = e^{0} =$ **1**.`),
    X(4, 2, 'Dimension d\'un commutant', 'Étudier les endomorphismes qui commutent',
      r`Quelle est la dimension du sous-espace des matrices de $\mathcal{M}_6(\mathbb{C})$ qui commutent avec $D = \operatorname{diag}(1, 1, 1, 2, 2, 5)$ ?`, '14',
      r`Une matrice commute avec $D$ si et seulement si elle laisse stables les sous-espaces propres de $D$.`,
      r`Les matrices cherchées sont diagonales par blocs, de tailles $3$, $2$ et $1$.`,
      r`$M$ commute avec $D$ si et seulement si $m_{ij}(d_j - d_i) = 0$ pour tous $i, j$ : $M$ est diagonale par blocs, de tailles $3$, $2$, $1$. La dimension vaut $3^2 + 2^2 + 1^2 =$ **14**.`),
    X(5, 2, 'Indice de nilpotence', 'Étudier un endomorphisme nilpotent',
      r`Soit $\Delta$ l'endomorphisme de $\mathbb{R}_4[X]$ défini par $\Delta(P) = P(X + 1) - P(X)$. Quel est son indice de nilpotence, c'est-à-dire le plus petit entier $p$ tel que $\Delta^p = 0$ ?`, '5',
      r`Comparez le degré de $\Delta(P)$ à celui de $P$.`,
      r`$\Delta$ abaisse exactement de $1$ le degré d'un polynôme non constant.`,
      r`Si $\deg P = k \geq 1$, alors $\deg \Delta(P) = k - 1$ (le terme dominant de $\Delta(X^k)$ est $kX^{k-1}$), et $\Delta$ annule les constantes. Donc $\Delta^5 = 0$ sur $\mathbb{R}_4[X]$, mais $\Delta^4(X^4) = 4! \neq 0$. L'indice de nilpotence est **5**.`),
    Q(6, 2, 'Reconnaître une décomposition de Dunford', 'Déterminer une décomposition de Dunford',
      r`Quelle est la décomposition de Dunford $A = D + N$ de $A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ ?`,
      [r`$D = A$ et $N = 0$`, r`$D = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`, r`$D = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ et $N = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$`, r`$A$ n'admet pas de décomposition de Dunford`], 0,
      r`Commencez par déterminer les valeurs propres de $A$.`,
      r`Les deux parties d'une décomposition de Dunford doivent **commuter**.`,
      r`$A$ a deux valeurs propres distinctes, $1$ et $2$ : elle est diagonalisable. Le couple $(A, 0)$ vérifie toutes les conditions et la décomposition est unique : $D = A$ et $N = 0$. Séparer la diagonale du reste est un piège : $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ ne commutent pas.`),
    X(7, 2, 'Reste de la division et puissance de matrice', 'Utiliser un polynôme annulateur',
      r`Soit $A$ une matrice telle que $(A - I)(A - 2I) = 0$. On écrit $A^{10} = aA + bI$, où $aX + b$ est le reste de la division euclidienne de $X^{10}$ par $(X-1)(X-2)$. Donnez $a$.`, '1023',
      r`Évaluez l'égalité $X^{10} = (X-1)(X-2)Q + aX + b$ en des valeurs bien choisies.`,
      r`En $1$ : $a + b = 1$. En $2$ : $2a + b = 2^{10}$.`,
      r`$X^{10} = (X-1)(X-2)Q(X) + aX + b$. En $X = 1$ : $a + b = 1$. En $X = 2$ : $2a + b = 1024$. Par différence, $a =$ **1023** (et $b = -1022$).`),
    X(8, 3, 'Nombre de classes de similitude', 'Classer des endomorphismes à similitude près',
      r`Combien y a-t-il de classes de similitude de matrices $A \in \mathcal{M}_7(\mathbb{C})$ vérifiant $A^3 = A$ ?`, '36',
      r`Montrez que ces matrices sont diagonalisables, puis demandez-vous ce qui caractérise leur classe.`,
      r`Il s'agit de compter les triplets de multiplicités $(m_{-1}, m_0, m_1)$ d'entiers naturels de somme $7$.`,
      r`$X^3 - X = X(X-1)(X+1)$ est scindé à racines simples : $A$ est diagonalisable à valeurs propres dans $\{-1, 0, 1\}$. Deux matrices diagonalisables sont semblables si et seulement si elles ont les mêmes valeurs propres avec les mêmes multiplicités. On compte donc les triplets $(m_{-1}, m_0, m_1) \in \mathbb{N}^3$ de somme $7$ : $\binom{9}{2} =$ **36**.`),
    X(9, 3, 'Matrices nilpotentes et rang', 'Étudier un endomorphisme nilpotent',
      r`Soit $N \in \mathcal{M}_{10}(\mathbb{C})$ telle que $N^3 = 0$. Quelle est la plus grande valeur possible du rang de $N$ ?`, '6',
      r`Notez $k = \dim \ker N$ et majorez $\dim \ker N^3$ en fonction de $k$.`,
      r`On a $\dim \ker N^{j+1} \leq \dim \ker N^{j} + \dim \ker N$.`,
      r`Soit $k = \dim\ker N$. L'application $N^j$ envoie $\ker N^{j+1}$ dans $\ker N$, de noyau $\ker N^j$, donc $\dim \ker N^{j+1} \leq \dim \ker N^j + k$. Ainsi $10 = \dim \ker N^3 \leq 3k$, d'où $k \geq 4$ et $\operatorname{rg} N \leq 6$. Cette valeur est atteinte par une matrice à blocs de Jordan de tailles $3, 3, 3, 1$, de rang $2 + 2 + 2 + 0 = 6$. Le maximum est **6**.`),
    Q(10, 3, 'Solutions bornées d\'un système différentiel', 'Relier réduction et systèmes différentiels',
      r`Soit $A \in \mathcal{M}_n(\mathbb{R})$. À quelle condition nécessaire et suffisante toutes les solutions de $X' = AX$ sont-elles bornées sur $\mathbb{R}$ tout entier ?`,
      [r`$A$ est diagonalisable sur $\mathbb{C}$, à valeurs propres imaginaires pures ou nulles`, r`Toutes les valeurs propres de $A$ sont imaginaires pures ou nulles`, r`Toutes les valeurs propres de $A$ ont une partie réelle négative ou nulle`, r`$A$ est antisymétrique`], 0,
      r`Écrivez $\exp(tA) = \exp(tD)\exp(tN)$ avec la décomposition de Dunford.`,
      r`Un facteur $e^{t\operatorname{Re}\lambda}$ doit rester borné en $+\infty$ **et** en $-\infty$ ; un facteur polynomial non constant ne l'est pas.`,
      r`Pour une valeur propre $\lambda$ et un vecteur propre $v$ (complexe), $e^{t\lambda}v$ est borné sur $\mathbb{R}$ si et seulement si $\operatorname{Re} \lambda = 0$. Si $N \neq 0$, il existe une solution dont la norme croît comme une puissance de $|t|$. Il faut donc $N = 0$, et ces deux conditions suffisent. L'antisymétrie est suffisante mais non nécessaire : $\begin{pmatrix} 0 & -1 \\ 4 & 0 \end{pmatrix}$ convient sans être antisymétrique.`),
    X(11, 4, 'Dimension de l\'algèbre engendrée', 'Utiliser le polynôme minimal',
      r`Soit $A \in \mathcal{M}_8(\mathbb{C})$ diagonale par blocs, avec des blocs de Jordan $J_3(2)$, $J_2(2)$, $J_2(-1)$ et $J_1(0)$, où $J_k(\lambda)$ désigne le bloc de taille $k$ associé à $\lambda$. Quelle est la dimension de $\mathbb{C}[A]$ ?`, '6',
      r`La dimension de $K[A]$ est le degré du polynôme minimal de $A$.`,
      r`Dans $\mu_A$, l'exposant de $X - \lambda$ est la taille du plus grand bloc associé à $\lambda$.`,
      r`Le polynôme minimal d'une matrice diagonale par blocs est le ppcm de ceux des blocs, et celui de $J_k(\lambda)$ est $(X - \lambda)^k$. Donc $\mu_A = (X-2)^3 (X+1)^2 X$, de degré $6$, et $\dim \mathbb{C}[A] = \deg \mu_A =$ **6**.`),
    X(12, 4, 'Diagonalisabilité sur un corps fini', 'Choisir un critère de diagonalisabilité',
      r`Combien y a-t-il de matrices diagonalisables dans $\mathcal{M}_2(\mathbb{F}_3)$ ?`, '39',
      r`Séparez les matrices scalaires des matrices à deux valeurs propres distinctes.`,
      r`Une matrice à deux valeurs propres distinctes est déterminée par ses deux valeurs propres et la droite propre associée à chacune.`,
      r`Matrices scalaires : $3$. Sinon, on choisit les deux valeurs propres distinctes ($\binom{3}{2} = 3$ paires), puis la droite propre associée à l'une, fixée à l'avance ($4$ droites dans $\mathbb{F}_3^2$), puis celle associée à l'autre, différente ($3$ choix) : $3 \times 4 \times 3 = 36$ matrices. Au total : $3 + 36 =$ **39**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-02-ds-01', title: 'Vrai ou faux justifié : réduction', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $A \in \mathcal{M}_n(\mathbb{C})$ et si $A^2$ est diagonalisable, alors $A$ est diagonalisable.
2. Si $A \in GL_n(\mathbb{C})$ et si $A^2$ est diagonalisable, alors $A$ est diagonalisable.
3. Si $A$ et $B$ sont diagonalisables dans $\mathcal{M}_n(\mathbb{C})$, alors $A + B$ l'est aussi.
4. Si $A \in \mathcal{M}_n(\mathbb{C})$, alors $A$ et sa transposée ont le même polynôme minimal.
5. Pour $A, B \in \mathcal{M}_n(\mathbb{C})$, les matrices $AB$ et $BA$ ont le même polynôme minimal.`,
      solution: r`**1. Faux.** $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas diagonalisable, alors que $A^2 = 0$ l'est.

**2. Vrai.** Soit $\mu = \prod_{i=1}^r (X - \lambda_i)$ le polynôme minimal de $A^2$, à racines simples. Comme $A^2$ est inversible, tous les $\lambda_i$ sont non nuls. Le polynôme $P = \prod_{i=1}^r (X^2 - \lambda_i)$ annule $A$. Chaque facteur $X^2 - \lambda_i$ a deux racines distinctes, opposées et non nulles, et deux facteurs différents n'ont pas de racine commune. Donc $P$ est scindé à racines simples, et $A$ est diagonalisable.

**3. Faux.** $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ a deux valeurs propres distinctes, $B = \begin{pmatrix} -1 & 0 \\ 0 & 0 \end{pmatrix}$ est diagonale, et $A + B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas diagonalisable. (C'est vrai si $AB = BA$, par diagonalisation simultanée.)

**4. Vrai.** Pour tout polynôme $P$, $P(A^{\mathsf T}) = P(A)^{\mathsf T}$. Les deux matrices ont donc les mêmes polynômes annulateurs, et le même polynôme minimal.

**5. Faux.** Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ : $AB = 0$, de polynôme minimal $X$, tandis que $BA = A$ a pour polynôme minimal $X^2$. (En revanche, elles ont le même polynôme caractéristique.)`
    },
    {
      id: 'agreg-02-ds-02', title: 'Rayon spectral et puissances de matrices', difficulty: 3, points: 9,
      statement: r`Pour $A \in \mathcal{M}_n(\mathbb{C})$, on note $\rho(A)$ le plus grand module d'une valeur propre de $A$ (rayon spectral), et $\|\cdot\|$ une norme subordonnée à une norme de $\mathbb{C}^n$.

1. Montrer que $\rho(A) \leq \|A\|$, puis que $\rho(A) \leq \|A^k\|^{1/k}$ pour tout $k \geq 1$.
2. À l'aide de la décomposition de Dunford $A = D + N$, montrer que, si $\rho(A) < 1$, alors $A^k \to 0$ quand $k \to +\infty$.
3. En déduire que $A^k \to 0$ si et seulement si $\rho(A) < 1$.
4. Montrer que $\|A^k\|^{1/k} \to \rho(A)$. On pourra considérer, pour $\varepsilon > 0$, la matrice $A_\varepsilon = \dfrac{1}{\rho(A) + \varepsilon} A$.
5. Le résultat de la question 4 est-il encore valable pour une norme quelconque de $\mathcal{M}_n(\mathbb{C})$ ?
6. Application. Pour $b \in \mathbb{C}^n$ et $x_0 \in \mathbb{C}^n$, on définit une suite par $x_{k+1} = Ax_k + b$.
a) Montrer que cette suite converge pour **tout** choix de $x_0$ et de $b$ si et seulement si $\rho(A) < 1$. Préciser alors la limite.
b) Montrer par un exemple que, pour un $b$ fixé, la convergence pour tout $x_0$ n'entraîne pas $\rho(A) < 1$.`,
      solution: r`**1.** Soit $\lambda$ une valeur propre de module $\rho(A)$ et $x \neq 0$ un vecteur propre associé. Alors $|\lambda|\,\|x\| = \|Ax\| \leq \|A\|\,\|x\|$, donc $\rho(A) \leq \|A\|$. De plus $\lambda^k$ est valeur propre de $A^k$, donc $\rho(A)^k \leq \rho(A^k) \leq \|A^k\|$, d'où le résultat.

**2.** $D$ et $N$ commutent et $N^n = 0$. Pour $k \geq n$, la formule du binôme donne
$$A^k = \sum_{j=0}^{n-1} \binom{k}{j} D^{k-j} N^j.$$
Écrivons $D = P\Delta P^{-1}$, avec $\Delta$ diagonale dont les coefficients sont les valeurs propres de $A$ (car $\chi_A = \chi_D$). Si $\rho(A) = 0$, alors $D = 0$ et $A^k = 0$ pour $k \geq n$. Sinon, il existe une constante $C$, indépendante de $m$, telle que $\|D^{m}\| \leq C\rho(A)^{m}$ pour tout $m \geq 0$, par équivalence des normes. Pour chaque $j$ fixé, $\binom{k}{j} \leq k^j$, donc
$$\left\|\binom{k}{j} D^{k-j}N^j\right\| \leq C\,\|N\|^j\, k^j \rho(A)^{k-j} \xrightarrow[k \to +\infty]{} 0,$$
puisque $\rho(A) < 1$. Une somme finie de suites de limite nulle tend vers $0$ : $A^k \to 0$.

**3.** Si $A^k \to 0$, alors $\rho(A)^k \leq \|A^k\| \to 0$, donc $\rho(A) < 1$. La réciproque est la question 2.

**4.** Soit $\varepsilon > 0$. On a $\rho(A_\varepsilon) = \frac{\rho(A)}{\rho(A) + \varepsilon} < 1$, donc $A_\varepsilon^k \to 0$. Pour $k$ assez grand, $\|A_\varepsilon^k\| \leq 1$, c'est-à-dire $\|A^k\| \leq (\rho(A) + \varepsilon)^k$. Avec la question 1, $\rho(A) \leq \|A^k\|^{1/k} \leq \rho(A) + \varepsilon$ pour $k$ assez grand. D'où la convergence.

**5.** Oui. Soit $\mathcal{N}$ une norme sur $\mathcal{M}_n(\mathbb{C})$. En dimension finie, il existe $\alpha, \beta > 0$ tels que $\alpha\|\cdot\| \leq \mathcal{N} \leq \beta\|\cdot\|$. Alors $\alpha^{1/k}\|A^k\|^{1/k} \leq \mathcal{N}(A^k)^{1/k} \leq \beta^{1/k}\|A^k\|^{1/k}$, et $\alpha^{1/k}, \beta^{1/k} \to 1$ : on conclut par encadrement.

**6. a)** Si $\rho(A) < 1$, alors $1$ n'est pas valeur propre de $A$, donc $I - A$ est inversible et il existe un unique $x^* = (I - A)^{-1}b$ tel que $x^* = Ax^* + b$. Par différence, $x_k - x^* = A^k(x_0 - x^*) \to 0$ : la suite converge vers $x^*$ pour tout $x_0$.
Réciproquement, supposons la convergence pour tous $x_0$ et $b$. Avec $b = 0$, la suite $(A^k x_0)$ converge pour tout $x_0$. Soit $\lambda$ une valeur propre de module $\rho(A)$ : en prenant pour $x_0$ un vecteur propre, la suite $(\lambda^k)$ converge, donc $|\lambda| < 1$ ou $\lambda = 1$. Si $\lambda = 1$, soit $v$ un vecteur propre associé ; avec $b = v$ et $x_0 = 0$, on obtient $x_k = kv$, qui diverge : contradiction. Donc $\rho(A) = |\lambda| < 1$.

**b)** Avec $A = I$ et $b = 0$, toute suite est constante, donc convergente, alors que $\rho(A) = 1$. L'ordre et la portée des quantificateurs comptent.`
    },
    {
      id: 'agreg-02-ds-03', title: 'Endomorphismes et sous-espaces stables', difficulty: 4, points: 10,
      statement: r`Soit $E$ un $\mathbb{C}$-espace vectoriel de dimension $n \geq 1$ et $u \in \mathcal{L}(E)$. On dit que $u$ est **semi-simple** si tout sous-espace stable par $u$ admet un supplémentaire stable par $u$.

**Partie A**
1. Montrer que, si $u$ est diagonalisable, alors $u$ est semi-simple.
2. Réciproquement, on suppose $u$ semi-simple. En considérant la somme $F$ des sous-espaces propres de $u$, montrer que $u$ est diagonalisable.

**Partie B**
3. On suppose que $u$ laisse stables toutes les droites de $E$. Montrer que $u$ est une homothétie.
4. Soit $k \in \{1, \dots, n-1\}$. On suppose que $u$ laisse stables tous les sous-espaces de dimension $k$. Montrer que $u$ est une homothétie.

**Partie C**
5. On suppose que $u$ a $n$ valeurs propres distinctes. Combien $u$ a-t-il de sous-espaces stables ?
6. Montrer que $u$ n'a qu'un nombre fini de sous-espaces stables si et seulement si tous ses sous-espaces propres sont de dimension $1$. On pourra étudier la restriction de $u$ à chaque sous-espace caractéristique.`,
      solution: r`**1.** Soit $(e_1, \dots, e_n)$ une base de vecteurs propres et $F$ un sous-espace stable, de base $(f_1, \dots, f_p)$. Par le théorème de la base incomplète, on complète $(f_1, \dots, f_p)$ en une base de $E$ avec des vecteurs $e_i$, $i \in I$. Le sous-espace $G = \operatorname{Vect}(e_i)_{i \in I}$ est un supplémentaire de $F$, stable car engendré par des vecteurs propres.

**2.** $F$ est stable : il admet un supplémentaire stable $G$. Si $G \neq \{0\}$, l'endomorphisme induit par $u$ sur $G$ a une valeur propre, car $\mathbb{C}$ est algébriquement clos, donc $G$ contient un vecteur propre de $u$. Ce vecteur est dans $F \cap G = \{0\}$ : contradiction. Donc $G = \{0\}$, $E = F$ et $u$ est diagonalisable.

**3.** Pour tout $x \neq 0$, il existe $\lambda_x$ tel que $u(x) = \lambda_x x$. Soit $x, y$ non nuls. S'ils sont colinéaires, $\lambda_x = \lambda_y$. Sinon, $\lambda_{x+y}(x + y) = u(x) + u(y) = \lambda_x x + \lambda_y y$, et la liberté de $(x, y)$ donne $\lambda_x = \lambda_{x+y} = \lambda_y$. Donc $u$ est une homothétie.

**4.** Soit $x \neq 0$ et $\Delta = \mathbb{C}x$. Montrons que $\Delta$ est l'intersection des sous-espaces de dimension $k$ qui la contiennent. Soit $y \notin \Delta$. La famille $(x, y)$ est libre ; on la complète en une base $(x, y, e_3, \dots, e_n)$. Comme $k \leq n - 1$, le sous-espace engendré par $x$ et $e_3, \dots, e_{k+1}$ (réduit à $\Delta$ si $k = 1$) est de dimension $k$, contient $x$ et ne contient pas $y$. L'intersection est donc bien $\Delta$. Une intersection de sous-espaces stables est stable : toutes les droites sont stables, et la question 3 conclut.

**5.** Soit $E_1, \dots, E_n$ les droites propres. Si $F$ est stable, l'endomorphisme induit sur $F$ est diagonalisable, donc $F$ est la somme de ses intersections avec les $E_i$, qui valent $\{0\}$ ou $E_i$. Donc $F = \bigoplus_{i \in I} E_i$ pour une partie $I$ de $\{1, \dots, n\}$, et réciproquement ces sommes sont stables et deux à deux distinctes. Il y a **$2^n$** sous-espaces stables.

**6.** *Condition nécessaire.* Si un sous-espace propre est de dimension au moins $2$, il contient une infinité de droites ($\mathbb{C}$ est infini), toutes stables.

*Condition suffisante.* Supposons tous les sous-espaces propres de dimension $1$. Soit $N_1, \dots, N_r$ les sous-espaces caractéristiques et $F$ stable. Le projecteur $\pi_i$ sur $N_i$ parallèlement à la somme des autres est un polynôme en $u$, donc $F$ est stable par $\pi_i$, et $F = \bigoplus_i (F \cap N_i)$. Il suffit donc de montrer que $u$ n'a qu'un nombre fini de sous-espaces stables dans chaque $N_i$.
Sur $N_i$, $u = \lambda_i\,\mathrm{id} + \nu$ avec $\nu$ nilpotent et $\dim \ker \nu = 1$. Les sous-espaces de $N_i$ stables par $u$ sont ceux qui sont stables par $\nu$. Soit $G \subset N_i$ un tel sous-espace, de dimension $q$. L'endomorphisme induit par $\nu$ sur $G$ est nilpotent en dimension $q$, donc $\nu^q$ est nul sur $G$ : $G \subset \ker \nu^q$. Or $\dim \ker \nu^{j+1} \leq \dim \ker \nu^j + \dim \ker \nu$, d'où $\dim \ker \nu^q \leq q$. Ainsi $G = \ker \nu^q$ : il y a au plus un sous-espace stable par dimension, donc au plus $\dim N_i + 1$ dans $N_i$. Le nombre total est fini. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Toute racine d'un polynôme annulateur n'est pas forcément valeur propre : $A = I_n$ vérifie la relation. Quelles sont ses valeurs propres ?`,
      r`Factorisez $X^2 + X - 2$ : ses racines sont-elles réelles ?`,
      r`$A$ est bien inversible, mais les racines du polynôme annulateur $X^2 + X - 2$ sont-elles simples ? Qu'en déduit-on ?`
    ],
    6: [
      r`Ces deux matrices ne commutent pas : comparez $DN$ et $ND$. Séparer la diagonale du reste ne suffit pas.`,
      r`Ici, $D$ n'est pas diagonalisable, et $N$ n'est pas nilpotente, puisque $N^2 = N$.`,
      r`Le polynôme caractéristique $(X - 1)(X - 2)$ est scindé : le théorème de Dunford s'applique à $A$.`
    ],
    10: [
      r`Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, la seule valeur propre est $0$. Les solutions sont-elles toutes bornées ?`,
      r`On veut des solutions bornées sur $\mathbb{R}$ tout entier. Que fait $e^{-t}$ quand $t \to -\infty$ ?`,
      r`Cette condition suffit, mais elle n'est pas nécessaire : essayez $\begin{pmatrix} 0 & -1 \\ 4 & 0 \end{pmatrix}$, qui n'est pas antisymétrique.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
