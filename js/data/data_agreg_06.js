/**
 * Agrégation, chapitre 06 : polynômes et fractions rationnelles (racines, irréductibilité, polynômes symétriques, cyclotomiques, résultant).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-06';

  const COURSE = {
    title: 'AG-06 : Polynômes et fractions rationnelles : racines, irréductibilité, polynômes symétriques',
    domain: 'Algèbre et géométrie',
    scope: 'both',
    objectives: [
      r`Utiliser l'arithmétique de $K[X]$ et savoir ce qui dépend, ou non, du corps de base.`,
      r`Manier l'ordre de multiplicité d'une racine, y compris en caractéristique $p$.`,
      r`Passer des coefficients aux fonctions symétriques des racines sans calculer les racines.`,
      r`Choisir un critère d'irréductibilité et l'appliquer avec toutes ses hypothèses.`,
      r`Décomposer une fraction rationnelle en éléments simples, et localiser les racines d'un polynôme.`
    ],
    keyPoints: [
      {
        title: r`1. Arithmétique de $K[X]$`,
        content: r`Soit $K$ un corps commutatif. L'anneau $K[X]$ est **euclidien** pour le degré, donc principal et factoriel ; ses inversibles sont les constantes non nulles. Tout idéal non nul a un unique générateur unitaire. On dispose de la relation de Bézout, du théorème de Gauss et de l'algorithme d'Euclide.
Un polynôme est **irréductible** dans $K[X]$ s'il est non constant et si ses seuls diviseurs sont les constantes non nulles et ses associés. Alors $K[X]/(P)$ est un corps si et seulement si $P$ est irréductible.
**Ce qui dépend du corps.** Si $K \subset L$ :
• le quotient, le reste, le PGCD unitaire et la divisibilité de deux polynômes de $K[X]$ sont les mêmes dans $K[X]$ et dans $L[X]$ ;
• l'irréductibilité dépend du corps : $X^2 - 2$ est irréductible sur $\mathbb{Q}$, pas sur $\mathbb{R}$.
**Sur un anneau.** Dans $A[X]$, avec $A$ commutatif, la division euclidienne par $B$ reste possible dès que le coefficient dominant de $B$ est **inversible**, par exemple si $B$ est unitaire. L'anneau $A[X]$ n'est principal que si $A$ est un corps.
**Polynômes et fonctions.** L'application qui à un polynôme associe sa fonction est injective si $K$ est infini. Sur un corps fini à $q$ éléments, son noyau est l'idéal engendré par $X^q - X$.`
      },
      {
        title: '2. Racines et ordre de multiplicité',
        content: r`$a \in K$ est racine de $P$ si et seulement si $X - a$ divise $P$. L'**ordre de multiplicité** de $a$ est le plus grand entier $m$ tel que $(X - a)^m$ divise $P$, pour $P \neq 0$. Un polynôme non nul de degré $n$ à coefficients dans un anneau **intègre** a au plus $n$ racines, comptées avec multiplicité. Sans intégrité, c'est faux : $X^2 - 1$ a quatre racines dans $\mathbb{Z}/8\mathbb{Z}$.
**Dérivée.** $a$ est racine multiple de $P$ si et seulement si $P(a) = P'(a) = 0$. Donc $P$ n'a que des racines simples, dans toute extension de $K$, si et seulement si $P \wedge P' = 1$.
**Caractéristique nulle.** La formule de Taylor $P(X) = \displaystyle\sum_{k} \frac{P^{(k)}(a)}{k!}(X - a)^k$ montre que $a$ est de multiplicité $m$ si et seulement si $P(a) = \cdots = P^{(m-1)}(a) = 0$ et $P^{(m)}(a) \neq 0$. Dans ce cadre, un polynôme irréductible n'a que des racines simples dans toute extension.
**Caractéristique $p > 0$.** $P' = 0$ équivaut à $P \in K[X^p]$. Pour $P = X^p$, toutes les dérivées sont nulles en $0$, alors que la multiplicité de $0$ est $p$.
**Polynômes réels scindés.** Si $P \in \mathbb{R}[X]$ est scindé sur $\mathbb{R}$ et de degré au moins $2$, alors $P'$ l'est aussi : le théorème de Rolle fournit une racine entre deux racines consécutives, et une racine d'ordre $m$ de $P$ est d'ordre $m - 1$ pour $P'$.`
      },
      {
        title: '3. Relations entre coefficients et racines, sommes de Newton',
        content: r`Soit $P = X^n + a_1X^{n-1} + \cdots + a_n = \prod_{i=1}^n (X - x_i)$ un polynôme unitaire scindé. Les **fonctions symétriques élémentaires** des racines sont
$$\sigma_k = \sum_{1 \leq i_1 < \cdots < i_k \leq n} x_{i_1} \cdots x_{i_k}, \qquad a_k = (-1)^k\sigma_k.$$
En particulier, la somme des racines est $-a_1$ et leur produit est $(-1)^na_n$.
**Sommes de Newton.** $s_k = x_1^k + \cdots + x_n^k$. Avec $s_0 = n$ :
• pour $1 \leq k \leq n$ : $s_k + a_1s_{k-1} + \cdots + a_{k-1}s_1 + ka_k = 0$ ;
• pour $k > n$ : $s_k + a_1s_{k-1} + \cdots + a_ns_{k-n} = 0$.
Les $s_k$ se calculent donc sans connaître les racines. En caractéristique nulle, $s_1, \dots, s_n$ déterminent les coefficients, donc la famille des racines à l'ordre près. C'est faux en caractéristique $p \leq n$ : $p$ racines égales à $1$ ou $p$ racines nulles donnent les mêmes sommes $s_k = 0$ pour $k \geq 1$.
` + [
          '```python',
          'import numpy as np',
          '',
          'def sommes_newton(a, m):',
          '    """P = X^n + a[0] X^(n-1) + ... + a[n-1] ; renvoie s_0, ..., s_m."""',
          '    n = len(a)',
          '    s = [n]',
          '    for k in range(1, m + 1):',
          '        t = sum(a[j - 1] * s[k - j] for j in range(1, min(k - 1, n) + 1))',
          '        s.append(-t - (k * a[k - 1] if k <= n else 0))',
          '    return s',
          '',
          's = sommes_newton([0, 0, 0, -5, 2], 8)          # P = X^5 - 5X + 2',
          'H = np.array([[s[i + j] for j in range(5)] for i in range(5)], float)',
          'print(np.sign(np.linalg.eigvalsh(H)).sum())   # nombre de racines réelles distinctes : 3',
          '```'
        ].join('\n')
      },
      {
        title: '4. Polynômes symétriques',
        scope: 'externe',
        content: r`Un polynôme $P \in A[X_1, \dots, X_n]$ est **symétrique** s'il est invariant par toute permutation des indéterminées.
**Théorème.** Soit $A$ un anneau commutatif. Pour tout polynôme symétrique $P \in A[X_1, \dots, X_n]$, il existe un **unique** $Q \in A[T_1, \dots, T_n]$ tel que $P = Q(\sigma_1, \dots, \sigma_n)$.
**Conséquence essentielle.** Si $F \in \mathbb{Z}[X]$ est unitaire, de racines complexes $x_1, \dots, x_n$, toute expression polynomiale symétrique à coefficients entiers en les $x_i$ est un **entier**. Avec $F \in \mathbb{Q}[X]$ et des coefficients rationnels, on obtient un rationnel.
**Algorithme.** On ordonne les monômes selon l'ordre lexicographique. Si $cX_1^{\alpha_1} \cdots X_n^{\alpha_n}$ est le monôme dominant de $P$ symétrique, alors $\alpha_1 \geq \cdots \geq \alpha_n$, et on remplace $P$ par $P - c\,\sigma_1^{\alpha_1 - \alpha_2}\sigma_2^{\alpha_2 - \alpha_3} \cdots \sigma_n^{\alpha_n}$, de monôme dominant strictement plus petit. On recommence jusqu'à obtenir $0$.
Exemple : $\sum_{i \neq j} X_i^2X_j = \sigma_1\sigma_2 - 3\sigma_3$ pour $n \geq 3$.
**Discriminant.** Pour $P$ unitaire de racines $x_1, \dots, x_n$, $\Delta(P) = \prod_{i < j}(x_i - x_j)^2$ est un polynôme en les coefficients. Il est nul si et seulement si $P$ a une racine multiple.
• $\Delta(X^2 + bX + c) = b^2 - 4c$.
• $\Delta(X^3 + pX + q) = -4p^3 - 27q^2$. Pour $p, q$ réels, il y a trois racines réelles distinctes si et seulement si $\Delta > 0$.`
      },
      {
        title: r`5. Théorème de d'Alembert-Gauss et localisation des racines`,
        content: r`**Théorème.** Tout polynôme non constant de $\mathbb{C}[X]$ a une racine dans $\mathbb{C}$. Tout polynôme de $\mathbb{C}[X]$ non constant est donc scindé.
**Irréductibles.** Sur $\mathbb{C}$ : les polynômes de degré $1$. Sur $\mathbb{R}$ : les polynômes de degré $1$, et ceux de degré $2$ à discriminant strictement négatif. En effet, une racine non réelle d'un polynôme réel est accompagnée de sa conjuguée, avec la même multiplicité. Un polynôme réel de degré impair a donc une racine réelle.
**Localiser.** Soit $P = X^n + a_{n-1}X^{n-1} + \cdots + a_0 \in \mathbb{C}[X]$.
• Toute racine vérifie $|z| \leq \max\left(1, \sum_k |a_k|\right)$ et $|z| < 1 + \max_k |a_k|$.
• **Gauss-Lucas** : si $\deg P \geq 2$, les racines de $P'$ sont dans l'enveloppe convexe des racines de $P$. En effet, si $P'(z) = 0$ et $P(z) \neq 0$, l'égalité $\sum_i \frac{m_i}{z - x_i} = 0$ montre, après conjugaison, que $z$ est un barycentre à poids strictement positifs des $x_i$.
• **Règle de Descartes** : le nombre de racines strictement positives d'un polynôme réel, comptées avec multiplicité, est au plus le nombre de changements de signe de la suite de ses coefficients non nuls, et il a la même parité.
• Les racines de $P$ sont les valeurs propres de sa **matrice compagnon** : c'est ainsi qu'on les calcule numériquement.
**Continuité.** Si des polynômes unitaires de degré $n$ convergent, coefficient par coefficient, vers $P$, leurs racines convergent vers celles de $P$, pour une numérotation convenable à chaque rang.`
      },
      {
        title: r`6. Contenu, lemme de Gauss et irréductibilité sur $\mathbb{Q}$`,
        scope: 'externe',
        content: r`Soit $A$ un anneau factoriel, de corps des fractions $K$ (par exemple $\mathbb{Z}$ et $\mathbb{Q}$). Le **contenu** $c(P)$ de $P \in A[X]$ non nul est le PGCD de ses coefficients ; $P$ est **primitif** si $c(P)$ est inversible.
**Lemme de Gauss.** $c(PQ) = c(P)c(Q)$, à un inversible près.
**Conséquences.**
• Un polynôme $P \in A[X]$ non constant est irréductible dans $A[X]$ si et seulement s'il est primitif et irréductible dans $K[X]$.
• $A[X]$ est factoriel.
• Si $P$ et $Q$ sont unitaires dans $\mathbb{Q}[X]$ et si $PQ \in \mathbb{Z}[X]$, alors $P, Q \in \mathbb{Z}[X]$.
**Critères pour $P = a_nX^n + \cdots + a_0 \in \mathbb{Z}[X]$, de degré $n \geq 1$.**
• **Racine rationnelle.** Si $\frac uv$ est racine, avec $u \wedge v = 1$, alors $u \mid a_0$ et $v \mid a_n$. En degré $2$ ou $3$, un polynôme sans racine rationnelle est irréductible sur $\mathbb{Q}$.
• **Eisenstein.** S'il existe un nombre premier $p$ tel que $p \nmid a_n$, $p \mid a_k$ pour $k < n$ et $p^2 \nmid a_0$, alors $P$ est irréductible **sur $\mathbb{Q}$**.
• **Réduction modulo $p$.** Si $p \nmid a_n$ et si $\bar P$ est irréductible dans $(\mathbb{Z}/p\mathbb{Z})[X]$, alors $P$ est irréductible sur $\mathbb{Q}$. Réciproque fausse : $X^4 + 1$ est irréductible sur $\mathbb{Q}$ et réductible modulo tout nombre premier.
• **Translation.** $P(X)$ est irréductible si et seulement si $P(X + a)$ l'est.
$2X$ est irréductible dans $\mathbb{Q}[X]$, mais pas dans $\mathbb{Z}[X]$ : $2$ n'y est pas inversible.`
      },
      {
        title: '7. Polynômes cyclotomiques',
        scope: 'externe',
        content: r`Pour $n \geq 1$, $\Phi_n = \prod (X - \zeta)$, où $\zeta$ décrit les racines **primitives** $n$-ièmes de l'unité dans $\mathbb{C}$. C'est un polynôme unitaire de degré $\varphi(n)$, et
$$X^n - 1 = \prod_{d \mid n} \Phi_d.$$
Par division euclidienne et récurrence, $\Phi_n \in \mathbb{Z}[X]$.
**Théorème.** $\Phi_n$ est irréductible sur $\mathbb{Q}$. C'est donc le polynôme minimal de $e^{2i\pi/n}$, et la relation ci-dessus est la décomposition de $X^n - 1$ en facteurs irréductibles.
**Calculs utiles.**
• $\Phi_p = X^{p-1} + \cdots + X + 1$ pour $p$ premier ; $\Phi_{p^\alpha}(X) = \Phi_p(X^{p^{\alpha-1}})$.
• $\Phi_{2n}(X) = \Phi_n(-X)$ pour $n \geq 3$ impair.
• $\Phi_1 = X - 1$, $\Phi_2 = X + 1$, $\Phi_4 = X^2 + 1$, $\Phi_6 = X^2 - X + 1$, $\Phi_8 = X^4 + 1$, $\Phi_{12} = X^4 - X^2 + 1$.
• $\Phi_n(1) = p$ si $n = p^\alpha$ avec $p$ premier et $\alpha \geq 1$, et $\Phi_n(1) = 1$ si $n$ a au moins deux facteurs premiers distincts.
**Applications.** Il existe une infinité de nombres premiers congrus à $1$ modulo $n$ ; tout corps gauche fini est commutatif (théorème de Wedderburn).`
      },
      {
        title: '8. Fractions rationnelles et éléments simples',
        content: r`$K(X)$ est le corps des fractions de $K[X]$. Toute fraction s'écrit $F = \frac AB$ avec $A \wedge B = 1$ et $B$ unitaire, de façon unique. Les **pôles** de $F$ sont les racines de $B$.
**Théorème.** Soit $B = \prod_i P_i^{m_i}$ la décomposition de $B$ en irréductibles unitaires distincts. Il existe une unique écriture
$$\frac AB = E + \sum_i \sum_{j=1}^{m_i} \frac{A_{i,j}}{P_i^j}, \qquad E, A_{i,j} \in K[X], \quad \deg A_{i,j} < \deg P_i.$$
La **partie entière** $E$ est le quotient de $A$ par $B$ ; elle est nulle si et seulement si $\deg A < \deg B$.
• Sur $\mathbb{C}$, les éléments simples sont de la forme $\frac{\lambda}{(X - a)^j}$. Sur $\mathbb{R}$, il s'y ajoute les $\frac{\alpha X + \beta}{(X^2 + bX + c)^j}$ avec $b^2 - 4c < 0$.
• **Pôle simple** $a$ : le coefficient de $\frac{1}{X - a}$ est $\dfrac{A(a)}{B'(a)}$.
• **Pôle d'ordre $m$** : si $B = (X - a)^mC$, on développe $\frac AC$ en $a$ à l'ordre $m - 1$ (division suivant les puissances croissantes de $X - a$, ou formule de Taylor).
• **Dérivée logarithmique** : si $P = \lambda\prod_i (X - x_i)^{m_i}$, alors $\dfrac{P'}{P} = \displaystyle\sum_i \frac{m_i}{X - x_i}$.
**Usages** : primitives de fractions, sommes télescopiques, développement en série entière et suites récurrentes linéaires, sommes de Newton.`
      },
      {
        title: '9. Résultant et élimination',
        scope: 'externe',
        content: r`Le résultant ne figure pas au programme de mathématiques générales ; il est au programme de l'option C, et le jury l'apprécie à l'oral.
Soit $P$ de degré $n \geq 1$ et $Q$ de degré $m \geq 1$, à coefficients dans un corps $K$. Le **résultant** $\operatorname{Res}(P, Q)$ est le déterminant de la matrice de Sylvester, de taille $m + n$, dont les colonnes sont les coordonnées de $X^{m-1}P, \dots, P, X^{n-1}Q, \dots, Q$ dans la base $(X^{m+n-1}, \dots, X, 1)$.
• $\operatorname{Res}(P, Q) = 0$ si et seulement si $P$ et $Q$ ont un facteur commun non constant, c'est-à-dire une racine commune dans une extension de $K$. En effet, le déterminant est celui de l'application linéaire $(U, V) \mapsto UP + VQ$ de $K_{m-1}[X] \times K_{n-1}[X]$ dans $K_{m+n-1}[X]$.
• Si $P = a\prod_{i=1}^n (X - x_i)$, alors $\operatorname{Res}(P, Q) = a^m \displaystyle\prod_{i=1}^n Q(x_i)$. De plus $\operatorname{Res}(Q, P) = (-1)^{mn}\operatorname{Res}(P, Q)$.
• Pour $P$ unitaire de degré $n \geq 2$ en caractéristique nulle, $\Delta(P) = (-1)^{\frac{n(n-1)}{2}}\operatorname{Res}(P, P')$.
**Élimination.** Pour $P, Q \in \mathbb{C}[X ; Y]$, vus comme polynômes en $Y$, $R(X) = \operatorname{Res}_Y(P, Q)$ s'annule en l'abscisse de tout point commun aux deux courbes. Réciproquement, une racine $x_0$ de $R$ est l'abscisse d'un point commun si les coefficients dominants en $Y$ ne s'annulent pas tous deux en $x_0$.
**Nombres algébriques.** Si $P(\alpha) = 0$ et $Q(\beta) = 0$, alors $\operatorname{Res}_Y\big(P(Y), Q(X - Y)\big)$ est un polynôme non nul qui s'annule en $\alpha + \beta$.`
      }
    ],
    methods: [
      {
        title: r`Montrer qu'un polynôme est irréductible sur $\mathbb{Q}$ (critères de l'externe)`,
        example: r`$A = X^5 - 4X + 2$, $B = X^4 + 3X^3 - X^2 + 5X + 7$, $C = X^4 + 1$, $D = X^3 - 3X + 1$`,
        steps: [
          r`**1. Regarder les coefficients : Eisenstein.** Pour $A$ et $p = 2$ : $2$ ne divise pas le coefficient dominant $1$, divise tous les autres coefficients ($0, 0, 0, -4, 2$), et $4$ ne divise pas $2$. Donc $A$ est irréductible sur $\mathbb{Q}$.`,
          r`**2. Réduire modulo un petit nombre premier.** Modulo $2$, $\bar B = X^4 + X^3 + X^2 + X + 1$. Il n'a pas de racine dans $\mathbb{Z}/2\mathbb{Z}$. Le seul polynôme irréductible de degré $2$ est $X^2 + X + 1$, et $(X^2 + X + 1)^2 = X^4 + X^2 + 1 \neq \bar B$. Donc $\bar B$ est irréductible. Le coefficient dominant de $B$ n'étant pas divisible par $2$, $B$ est irréductible sur $\mathbb{Q}$.`,
          r`**3. Translater.** $C(X + 1) = X^4 + 4X^3 + 6X^2 + 4X + 2$ : le critère d'Eisenstein s'applique avec $p = 2$. Donc $C$ est irréductible.`,
          r`**4. Petit degré.** $D$ est de degré $3$ : il suffit de vérifier qu'il n'a pas de racine rationnelle. Les seules candidates sont $\pm 1$, et $D(1) = -1$, $D(-1) = 3$. Donc $D$ est irréductible. Ce raccourci ne vaut **pas** à partir du degré $4$.`,
          r`**5. Croiser plusieurs réductions.** Si un polynôme unitaire de degré $4$ se factorise en degrés $1 + 3$ modulo un nombre premier et en degrés $2 + 2$ modulo un autre, il est irréductible : une factorisation dans $\mathbb{Z}[X]$ devrait respecter les deux répartitions.`
        ]
      },
      {
        title: 'Calculer une fonction symétrique des racines',
        example: r`$P = X^3 - 2X^2 + 3X - 5$, de racines complexes $x_1, x_2, x_3$`,
        steps: [
          r`**1. Fonctions élémentaires, avec les signes.** $\sigma_1 = 2$, $\sigma_2 = 3$, $\sigma_3 = 5$.`,
          r`**2. Sommes de puissances.** $s_1 = 2$, $s_2 = \sigma_1^2 - 2\sigma_2 = -2$. Chaque racine vérifie $x^3 = 2x^2 - 3x + 5$ ; en sommant, $s_3 = 2s_2 - 3s_1 + 15 = 5$. Comme $s_2 < 0$, les racines ne sont pas toutes réelles.`,
          r`**3. Somme des inverses.** $\frac{1}{x_1} + \frac{1}{x_2} + \frac{1}{x_3} = \frac{\sigma_2}{\sigma_3} = \frac35$ : les racines sont non nulles, car $P(0) \neq 0$.`,
          r`**4. Produit de valeurs.** $\prod_i (1 - x_i) = P(1) = -3$ : on reconnaît une valeur de $P$, sans développer.`,
          r`**5. Polynôme dont les racines sont les $x_i^2$.** Ses fonctions élémentaires sont $s_2 = -2$, puis $\sigma_2^2 - 2\sigma_1\sigma_3 = 9 - 20 = -11$, et $\sigma_3^2 = 25$. On obtient $X^3 + 2X^2 - 11X - 25$.`
        ]
      },
      {
        title: 'Décomposer une fraction en éléments simples',
        example: r`$F = \dfrac{X^4 + 1}{X(X-1)^2}$ et $G = \dfrac{1}{X^3 + 1}$ sur $\mathbb{R}$`,
        steps: [
          r`**1. Partie entière.** Le numérateur de $F$ est de degré $4$, le dénominateur de degré $3$. La division donne $X^4 + 1 = (X + 2)(X^3 - 2X^2 + X) + 3X^2 - 2X + 1$, donc $E = X + 2$.`,
          r`**2. Forme de la décomposition.** $F = X + 2 + \dfrac aX + \dfrac{b}{(X-1)^2} + \dfrac{c}{X-1}$.`,
          r`**3. Coefficients de plus haut degré.** En multipliant par $X$, puis en faisant $X = 0$ : $a = 1$. En multipliant par $(X-1)^2$, puis en faisant $X = 1$ : $b = 2$.`,
          r`**4. Dernier coefficient.** On multiplie $F - E = \frac{3X^2 - 2X + 1}{X(X-1)^2}$ par $x$ et on fait tendre $x$ vers $+\infty$ : $3 = a + c$, donc $c = 2$. **Contrôle** en $x = 2$ : $\frac{17}{2} = 4 + \frac12 + 2 + 2$.`,
          r`**5. Facteur irréductible de degré 2.** $X^3 + 1 = (X+1)(X^2 - X + 1)$ et $G = \dfrac{\alpha}{X + 1} + \dfrac{\beta X + \gamma}{X^2 - X + 1}$. On trouve $\alpha = \frac{1}{3 \times (-1)^2} = \frac13$ par la formule $\frac{A(a)}{B'(a)}$, puis $\gamma = 1 - \alpha = \frac23$ en $x = 0$, et $\beta = -\alpha = -\frac13$ avec $xG(x) \to 0$ en $+\infty$.`
        ]
      }
    ],
    developments: [
      {
        title: r`Irréductibilité des polynômes cyclotomiques sur $\mathbb{Q}$`,
        scope: 'externe',
        lessons: agregLecons([102, 125, 141], []),
        statement: r`Pour tout $n \geq 1$, le polynôme cyclotomique $\Phi_n$ est à coefficients entiers et irréductible sur $\mathbb{Q}$. Par conséquent, si $\omega$ est une racine primitive $n$-ième de l'unité, $[\mathbb{Q}(\omega) : \mathbb{Q}] = \varphi(n)$.`,
        proof: r`On rappelle que $X^n - 1 = \prod_{d \mid n}\Phi_d$, obtenu en regroupant les racines $n$-ièmes de l'unité selon leur ordre.

**Étape 1 : $\Phi_n \in \mathbb{Z}[X]$.** On raisonne par récurrence forte sur $n$. $\Phi_1 = X - 1$ convient. Soit $n \geq 2$ et $D = \prod_{d \mid n,\, d < n} \Phi_d$, unitaire et à coefficients entiers par hypothèse. Comme $D$ est unitaire, la division euclidienne $X^n - 1 = DQ + R$ est possible dans $\mathbb{Z}[X]$. Dans $\mathbb{C}[X]$, on a aussi $X^n - 1 = D\Phi_n$. Par unicité de la division dans $\mathbb{C}[X]$, $\Phi_n = Q \in \mathbb{Z}[X]$.

**Étape 2 : mise en place.** Soit $\omega$ une racine primitive $n$-ième de l'unité et $f$ son polynôme minimal sur $\mathbb{Q}$. Il divise $X^n - 1$ dans $\mathbb{Q}[X]$ : on écrit $X^n - 1 = fg$ avec $f$ et $g$ unitaires. D'après le lemme de Gauss, $f$ et $g$ sont dans $\mathbb{Z}[X]$ : si $a$ et $b$ sont les plus petits entiers strictement positifs tels que $af$ et $bg$ soient à coefficients entiers, alors $af$ et $bg$ sont primitifs, donc $ab(X^n - 1)$ est primitif, et $ab = 1$.

**Étape 3 : si $p$ est un nombre premier ne divisant pas $n$ et si $z$ est une racine de $f$, alors $f(z^p) = 0$.** Supposons le contraire. Comme $z^n = 1$, on a $(z^p)^n = 1$, donc $f(z^p)g(z^p) = 0$ et $g(z^p) = 0$. Ainsi $z$ est racine de $g(X^p)$. Or $f$ est irréductible, unitaire et annule $z$ : c'est son polynôme minimal. Donc $f$ divise $g(X^p)$ dans $\mathbb{Q}[X]$, et même dans $\mathbb{Z}[X]$ puisque $f$ est unitaire : $g(X^p) = fh$ avec $h \in \mathbb{Z}[X]$.

Réduisons modulo $p$. Dans $\mathbb{F}_p[X]$, le morphisme de Frobenius et l'égalité $a^p = a$ pour $a \in \mathbb{F}_p$ donnent $\bar g(X^p) = \bar g(X)^p$, donc
$$\bar g^{\,p} = \bar f\,\bar h.$$
Soit $\pi$ un facteur irréductible de $\bar f$, qui est non constant car $f$ est unitaire. Alors $\pi$ divise $\bar g^{\,p}$, donc $\bar g$, et $\pi^2$ divise $\bar f\,\bar g = X^n - \bar 1$. Par conséquent, $\pi$ divise la dérivée $\bar nX^{n-1}$. Or $\bar n \neq 0$, car $p$ ne divise pas $n$. Donc $\pi$ est associé à $X$, et $X$ divise $X^n - \bar 1$ : c'est absurde.

**Étape 4 : conclusion.** Soit $\omega'$ une racine primitive $n$-ième quelconque. On a $\omega' = \omega^k$ avec $k \geq 1$ et $k \wedge n = 1$. Écrivons $k = p_1 \cdots p_s$ avec des nombres premiers, dont aucun ne divise $n$. En appliquant $s$ fois l'étape 3, on voit que $\omega^{p_1}$, puis $\omega^{p_1p_2}$, et enfin $\omega^k = \omega'$ sont racines de $f$. Toutes les racines de $\Phi_n$, qui sont simples, sont donc racines de $f$ : $\Phi_n$ divise $f$. Réciproquement, $\Phi_n(\omega) = 0$ et $\Phi_n \in \mathbb{Q}[X]$, donc $f$ divise $\Phi_n$. Ces polynômes sont unitaires : $\Phi_n = f$ est irréductible sur $\mathbb{Q}$, et $[\mathbb{Q}(\omega) : \mathbb{Q}] = \deg \Phi_n = \varphi(n)$. $\blacksquare$`,
        tips: [
          r`Le cœur de la preuve est l'étape 3. Annoncer la stratégie avant de calculer : on passe modulo $p$ parce que $X^n - 1$ y reste sans facteur carré.`,
          r`Pour $n = p$ premier, un argument plus court suffit : le critère d'Eisenstein appliqué à $\Phi_p(X + 1) = \frac{(X+1)^p - 1}{X}$.`,
          r`Application à avoir en réserve : le polynôme minimal de $2\cos\frac{2\pi}{n}$ est de degré $\frac{\varphi(n)}{2}$ pour $n \geq 3$, car $\mathbb{Q}(\omega)$ est de degré $2$ sur $\mathbb{Q}(\omega + \omega^{-1})$.`
        ]
      },
      {
        title: r`Nombre de racines réelles d'un polynôme et forme quadratique de Hankel`,
        lessons: agregLecons([144, 170], [109, 127, 308, 322]),
        statement: r`Soit $P = X^n + a_1X^{n-1} + \cdots + a_n \in \mathbb{R}[X]$, avec $n \geq 1$, et $s_k$ la somme des puissances $k$-ièmes de ses racines complexes, comptées avec multiplicité ($s_0 = n$).
**1.** Les $s_k$ se calculent par les formules de Newton : $s_k + a_1s_{k-1} + \cdots + a_{k-1}s_1 + ka_k = 0$ pour $1 \leq k \leq n$, et $s_k + a_1s_{k-1} + \cdots + a_ns_{k-n} = 0$ pour $k > n$.
**2.** Soit $q$ la forme quadratique sur $\mathbb{R}^n$ de matrice $(s_{i+j})_{0 \leq i, j \leq n-1}$. Son rang est le nombre de racines complexes distinctes de $P$. Si sa signature est $(s, t)$, alors $s - t$ est le nombre de racines **réelles** distinctes de $P$.`,
        proof: r`**1. Formules de Newton.** Soit $x_1, \dots, x_n$ les racines complexes de $P$, répétées selon leur multiplicité, et $a_0 = 1$. En dérivant $P = \prod_i (X - x_i)$, on obtient $P' = \sum_{i=1}^n \dfrac{P}{X - x_i}$. Comme $P(x_i) = 0$,
$$\frac{P}{X - x_i} = \frac{P(X) - P(x_i)}{X - x_i} = \sum_{k=0}^{n-1} \left(\sum_{j=0}^k a_jx_i^{k-j}\right) X^{n-1-k}.$$
Pour vérifier cette égalité, on multiplie le membre de droite par $X - x_i$ : les termes se télescopent. En sommant sur $i$, le coefficient de $X^{n-1-k}$ dans $P'$ est, pour $0 \leq k \leq n-1$,
$$(n - k)a_k = \sum_{j=0}^{k} a_js_{k-j} = s_k + a_1s_{k-1} + \cdots + a_{k-1}s_1 + na_k,$$
d'où la première formule pour $1 \leq k \leq n - 1$. Pour $k \geq n$, on somme sur $i$ les égalités $x_i^{k-n}P(x_i) = 0$ : on trouve $s_k + a_1s_{k-1} + \cdots + a_ns_{k-n} = 0$. Pour $k = n$, comme $s_0 = n$, c'est aussi la première formule.

**2. Écriture de $q$ comme combinaison de carrés.** Identifions $u = (u_0, \dots, u_{n-1}) \in \mathbb{R}^n$ au polynôme $U = \sum_i u_iX^i \in \mathbb{R}_{n-1}[X]$. Soit $z_1, \dots, z_\rho$ les racines complexes **distinctes** de $P$, de multiplicités $m_1, \dots, m_\rho$. Alors
$$q(u) = \sum_{i,j} s_{i+j}u_iu_j = \sum_{k=1}^{\rho} m_k \sum_{i,j} z_k^{i+j}u_iu_j = \sum_{k=1}^\rho m_k\,U(z_k)^2.$$
Notons $z_1, \dots, z_p$ les racines réelles et regroupons les autres en paires conjuguées $\{\beta_l, \bar\beta_l\}$, $1 \leq l \leq c$, de sorte que $\rho = p + 2c$. Comme $P$ est réel, $\beta_l$ et $\bar\beta_l$ ont la même multiplicité $\mu_l$. Comme $U$ est réel, $U(\bar\beta_l) = \overline{U(\beta_l)}$. Donc
$$U(\beta_l)^2 + U(\bar\beta_l)^2 = 2\big(\operatorname{Re} U(\beta_l)\big)^2 - 2\big(\operatorname{Im} U(\beta_l)\big)^2.$$
Finalement,
$$q = \sum_{k=1}^p m_k\,\ell_k^2 + \sum_{l=1}^c 2\mu_l\left(f_l^2 - g_l^2\right),$$
où $\ell_k(U) = U(z_k)$, $f_l(U) = \operatorname{Re} U(\beta_l)$ et $g_l(U) = \operatorname{Im} U(\beta_l)$ sont $p + 2c = \rho$ formes linéaires **réelles** sur $\mathbb{R}_{n-1}[X]$.

**3. Indépendance de ces formes linéaires.** Considérons leur restriction à $\mathbb{R}_{\rho-1}[X] \subset \mathbb{R}_{n-1}[X]$, espace de dimension $\rho$. Si $U$ de degré au plus $\rho - 1$ annule toutes ces formes, alors $U$ s'annule en les $z_k$ réels, en les $\beta_l$, et donc aussi en les $\bar\beta_l$ : il a $\rho$ racines distinctes, donc $U = 0$. Ces $\rho$ formes linéaires, d'intersection des noyaux nulle sur un espace de dimension $\rho$, forment une base de son dual. Elles sont donc linéairement indépendantes, et a fortiori sur $\mathbb{R}_{n-1}[X]$.

**4. Conclusion.** $q$ est écrite comme combinaison de carrés de formes linéaires indépendantes, avec $p + c$ coefficients strictement positifs et $c$ strictement négatifs. D'après la loi d'inertie de Sylvester, sa signature est $(p + c, c)$. Son rang est $p + 2c = \rho$, et $(p + c) - c = p$ est le nombre de racines réelles distinctes. $\blacksquare$

**Exemple.** Pour $P = X^3 + pX + q$ : $s_0 = 3$, $s_1 = 0$, $s_2 = -2p$, $s_3 = -3q$, $s_4 = 2p^2$. La matrice
$$\begin{pmatrix} 3 & 0 & -2p \\ 0 & -2p & -3q \\ -2p & -3q & 2p^2 \end{pmatrix}$$
a pour mineurs principaux dominants $3$, $-6p$ et $-4p^3 - 27q^2$. Donc $P$ a trois racines réelles distinctes si et seulement si $-4p^3 - 27q^2 > 0$ (cette inégalité entraîne $p < 0$).`,
        tips: [
          r`Mettre en valeur l'intérêt du résultat : on compte les racines réelles par des opérations rationnelles sur les coefficients, sans calculer aucune racine.`,
          r`L'indépendance des formes linéaires est le point que le jury vérifie : ne pas l'escamoter.`,
          r`Corollaire immédiat : $P$ a $n$ racines réelles distinctes si et seulement si la forme est définie positive.`
        ]
      },
      {
        title: 'Théorème de Kronecker sur les entiers algébriques',
        scope: 'externe',
        lessons: agregLecons([102, 127, 144], []),
        statement: r`Soit $P \in \mathbb{Z}[X]$ un polynôme **unitaire** de degré $n \geq 1$, tel que $P(0) \neq 0$ et dont toutes les racines complexes sont de module au plus $1$. Alors toutes les racines de $P$ sont des racines de l'unité.
**Conséquence.** Si de plus $P$ est irréductible sur $\mathbb{Q}$, alors $P$ est un polynôme cyclotomique.`,
        proof: r`Soit $x_1, \dots, x_n$ les racines complexes de $P$, répétées selon leur multiplicité. Pour $k \geq 1$, posons
$$P_k = \prod_{i=1}^n \left(X - x_i^k\right).$$

**Étape 1 : $P_k \in \mathbb{Z}[X]$.** Au signe près, le coefficient de $X^{n-j}$ dans $P_k$ est $\sigma_j(x_1^k, \dots, x_n^k)$. Le polynôme $\sigma_j(X_1^k, \dots, X_n^k)$ est symétrique et à coefficients entiers. D'après le théorème fondamental des polynômes symétriques, il s'écrit $Q_{j,k}(\sigma_1, \dots, \sigma_n)$ avec $Q_{j,k} \in \mathbb{Z}[T_1, \dots, T_n]$. Or les $\sigma_i(x_1, \dots, x_n)$ sont, au signe près, les coefficients de $P$ : ce sont des entiers, parce que $P$ est unitaire. Donc $P_k \in \mathbb{Z}[X]$.

*Autre argument :* $P_k$ est le polynôme caractéristique de $C^k$, où $C \in \mathcal{M}_n(\mathbb{Z})$ est la matrice compagnon de $P$ ; cela se voit en trigonalisant $C$ sur $\mathbb{C}$.

**Étape 2 : l'ensemble $\{P_k : k \geq 1\}$ est fini.** Comme $|x_i^k| \leq 1$ pour tout $i$, l'inégalité triangulaire donne
$$\left|\sigma_j(x_1^k, \dots, x_n^k)\right| \leq \binom nj.$$
Les coefficients de $P_k$ sont donc des entiers bornés indépendamment de $k$ : il n'y a qu'un nombre fini de polynômes possibles.

**Étape 3 : conclusion.** L'ensemble $Z$ des racines complexes de tous les polynômes $P_k$, $k \geq 1$, est fini, comme réunion finie d'ensembles finis. Fixons $i$. Pour tout $k \geq 1$, $x_i^k \in Z$. L'application $k \mapsto x_i^k$, de $\mathbb{N}^*$ dans l'ensemble fini $Z$, n'est pas injective : il existe $1 \leq k < l$ tels que $x_i^k = x_i^l$. Comme $P(0) \neq 0$, on a $x_i \neq 0$, donc $x_i^{l-k} = 1$ : $x_i$ est une racine de l'unité.

**Conséquence.** Supposons $P$ irréductible sur $\mathbb{Q}$. Soit $x$ une racine de $P$ et $m$ son ordre dans le groupe des racines de l'unité. Alors $\Phi_m(x) = 0$. Les polynômes $P$ et $\Phi_m$ sont unitaires, irréductibles sur $\mathbb{Q}$ et ont une racine commune : ils sont égaux, chacun étant le polynôme minimal de $x$. $\blacksquare$

**Les hypothèses sont utiles.**
• *Unitaire :* $5X^2 - 6X + 5$ a pour racines $\frac{3 \pm 4i}{5}$, de module $1$. Ce ne sont pas des racines de l'unité : sinon, elles seraient racines d'un polynôme cyclotomique, qui serait divisible par le polynôme irréductible $X^2 - \frac65X + 1$ ; étant irréductible et unitaire, il lui serait égal, ce qui est absurde car il est à coefficients entiers.
• *Toutes les racines :* il ne suffit pas qu'une seule racine soit de module $1$. Le polynôme $X^4 - 2X^3 - 2X + 1$ est unitaire et irréductible sur $\mathbb{Q}$. En posant $y = x + \frac1x$, l'équation devient $y^2 - 2y - 2 = 0$, soit $y = 1 \pm \sqrt 3$. La valeur $1 - \sqrt 3 \in [-2 ; 2]$ donne deux racines de module $1$ ; la valeur $1 + \sqrt 3 > 2$ donne deux racines réelles, dont l'une est strictement supérieure à $1$.`,
        tips: [
          r`Le ressort de la preuve : des entiers bornés ne prennent qu'un nombre fini de valeurs. Le dire d'emblée.`,
          r`Bien montrer où sert « unitaire » : sans cela, les $\sigma_i$ sont rationnels et non entiers, et l'étape 2 s'effondre.`,
          r`Prolongement naturel : une matrice $A \in GL_n(\mathbb{Z})$ diagonalisable sur $\mathbb{C}$, dont toutes les valeurs propres sont de module au plus $1$, est d'ordre fini.`
        ]
      },
      {
        title: r`Théorème de d'Alembert-Gauss par un argument de minimum`,
        lessons: agregLecons([144, 203], [108, 109, 221, 432]),
        statement: r`Tout polynôme non constant $P \in \mathbb{C}[X]$ possède une racine dans $\mathbb{C}$.
**Conséquences.** Tout polynôme non constant de $\mathbb{C}[X]$ est scindé. Les polynômes irréductibles de $\mathbb{R}[X]$ sont ceux de degré $1$ et ceux de degré $2$ sans racine réelle.`,
        proof: r`Soit $P = a_nX^n + \cdots + a_0$ avec $n \geq 1$ et $a_n \neq 0$.

**Étape 1 : $|P|$ atteint son minimum sur $\mathbb{C}$.** Pour $z \neq 0$,
$$|P(z)| \geq |z|^n\left(|a_n| - \sum_{k=0}^{n-1} \frac{|a_k|}{|z|^{n-k}}\right) \xrightarrow[|z| \to +\infty]{} +\infty.$$
Il existe donc $R > 0$ tel que $|P(z)| > |P(0)|$ dès que $|z| > R$. Le disque fermé $D$ de centre $0$ et de rayon $R$ est compact, car fermé et borné dans un espace de dimension finie, et $|P|$ est continue : elle atteint un minimum sur $D$ en un point $z_0$. Comme $0 \in D$, $|P(z_0)| \leq |P(0)|$, donc $|P(z_0)| \leq |P(z)|$ aussi pour $|z| > R$. Le minimum est global.

**Étape 2 : ce minimum est nul.** Supposons $P(z_0) \neq 0$ et posons $Q(X) = \dfrac{P(z_0 + X)}{P(z_0)}$. C'est un polynôme de degré $n \geq 1$, avec $Q(0) = 1$ et $|Q(z)| \geq 1$ pour tout $z \in \mathbb{C}$. Soit $k \geq 1$ le plus petit indice d'un coefficient non nul autre que le coefficient constant. On écrit
$$Q(X) = 1 + bX^k + X^{k+1}S(X), \qquad b \neq 0, \quad S \in \mathbb{C}[X].$$
Le nombre complexe non nul $-\frac1b$ s'écrit $\rho e^{i\theta}$ avec $\rho > 0$. Posons $w = \rho^{1/k}e^{i\theta/k}$, de sorte que $w^k = -\frac1b$, c'est-à-dire $bw^k = -1$. Pour $t \in \,]0 ; 1]$,
$$Q(tw) = 1 - t^k + t^{k+1}w^{k+1}S(tw).$$
La fonction $t \mapsto |w^{k+1}S(tw)|$ est continue sur $[0 ; 1]$, donc majorée par une constante $C \geq 0$. Par conséquent,
$$|Q(tw)| \leq 1 - t^k + Ct^{k+1} = 1 - t^k(1 - Ct).$$
Pour $t \in \,]0 ; 1]$ tel que $Ct < 1$, on obtient $|Q(tw)| < 1$, ce qui contredit $|Q| \geq 1$. Donc $P(z_0) = 0$.

**Étape 3 : conséquences.**

*Sur $\mathbb{C}$.* Si $P(z_0) = 0$, alors $P = (X - z_0)P_1$ avec $\deg P_1 = n - 1$. Par récurrence sur le degré, $P$ est scindé. Les irréductibles de $\mathbb{C}[X]$ sont donc les polynômes de degré $1$.

*Sur $\mathbb{R}$.* Un polynôme de degré $1$ est irréductible, et un polynôme de degré $2$ l'est si et seulement s'il n'a pas de racine réelle. Réciproquement, soit $P \in \mathbb{R}[X]$ irréductible de degré au moins $2$. Il n'a pas de racine réelle, sinon $X - a$ le diviserait strictement. Soit $z \in \mathbb{C} \setminus \mathbb{R}$ une racine complexe. Comme $P$ est réel, $P(\bar z) = \overline{P(z)} = 0$. Le polynôme
$$T = (X - z)(X - \bar z) = X^2 - 2\operatorname{Re}(z)X + |z|^2 \in \mathbb{R}[X]$$
divise $P$ dans $\mathbb{C}[X]$, car $z \neq \bar z$, donc aussi dans $\mathbb{R}[X]$, puisque le quotient et le reste ne dépendent pas du corps. Par irréductibilité, $P$ est associé à $T$, de degré $2$ et sans racine réelle. $\blacksquare$`,
        tips: [
          r`La preuve utilise un argument de compacité et l'existence de racines $k$-ièmes dans $\mathbb{C}$, qui vient de l'écriture polaire et non du théorème à démontrer. Le signaler.`,
          r`Expliquer l'idée géométrique : près de $z_0$, le terme $bz^k$ domine les suivants, et on choisit une direction dans laquelle il fait diminuer le module.`,
          r`Autres preuves à connaître de nom : par le théorème de Liouville (externe), ou par récurrence sur la puissance de $2$ qui divise le degré, à l'aide des polynômes symétriques.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Un polynôme de $\mathbb{Q}[X]$ de degré $4$ sans racine rationnelle est irréductible sur $\mathbb{Q}$.`, v: false, a: r`$X^4 + 4 = (X^2 + 2X + 2)(X^2 - 2X + 2)$ n'a aucune racine réelle et n'est pas irréductible. L'argument des racines ne vaut qu'en degré $2$ ou $3$.` },
      { q: r`Le PGCD unitaire de deux polynômes non nuls de $\mathbb{Q}[X]$ est le même dans $\mathbb{Q}[X]$ et dans $\mathbb{C}[X]$.`, v: true, a: r`L'algorithme d'Euclide n'effectue que des opérations dans $\mathbb{Q}$, et la division euclidienne est unique dans $\mathbb{C}[X]$ : les calculs sont les mêmes. Conséquence : deux polynômes de $\mathbb{Q}[X]$ sont premiers entre eux si et seulement s'ils n'ont pas de racine complexe commune.` },
      { q: r`Si $K$ est un corps et si $P \in K[X]$ vérifie $P' = 0$, alors $P$ est constant.`, v: false, a: r`C'est vrai en caractéristique nulle. En caractéristique $p$, $P = X^p$ a pour dérivée $pX^{p-1} = 0$.` },
      { q: r`Pour tout $n \geq 1$, le polynôme $E_n = \displaystyle\sum_{k=0}^n \frac{X^k}{k!}$ n'a que des racines simples dans $\mathbb{C}$.`, v: true, a: r`On a $E_n - E_n' = \frac{X^n}{n!}$. Une racine commune à $E_n$ et $E_n'$ serait nulle, or $E_n(0) = 1$.` },
      { q: r`Le polynôme $X^4 + 1$ est irréductible sur $\mathbb{Q}$, donc sa réduction modulo $p$ est irréductible pour au moins un nombre premier $p$.`, v: false, a: r`Modulo $2$, $X^4 + 1 = (X + 1)^4$. Pour $p$ impair, l'un des éléments $-1$, $2$, $-2$ est un carré de $\mathbb{Z}/p\mathbb{Z}$, car le produit de deux non-carrés est un carré. Si $a^2 = -1$ : $(X^2 - a)(X^2 + a)$. Si $a^2 = 2$ : $(X^2 + aX + 1)(X^2 - aX + 1)$. Si $a^2 = -2$ : $(X^2 + aX - 1)(X^2 - aX - 1)$.` },
      { q: r`Un polynôme irréductible de $\mathbb{Q}[X]$ n'a que des racines simples dans $\mathbb{C}$.`, v: true, a: r`Si $P$ est irréductible, $P'$ est non nul (caractéristique nulle) et de degré strictement plus petit : $P$ ne divise pas $P'$, donc $P \wedge P' = 1$. Une relation de Bézout exclut toute racine complexe commune.` },
      { q: r`Si $P \in \mathbb{R}[X]$ est tel que $P'$ soit scindé sur $\mathbb{R}$, alors $P$ est scindé sur $\mathbb{R}$.`, v: false, a: r`$P = X^2 + 1$ a pour dérivée $2X$, scindée. C'est l'implication inverse qui est vraie, grâce au théorème de Rolle, pour $\deg P \geq 2$.` }
    ],
    traps: [
      r`Conclure à l'irréductibilité d'un polynôme parce qu'il n'a pas de racine, sans regarder le degré : l'argument ne vaut qu'en degré $2$ ou $3$.`,
      r`Dans la réduction modulo $p$, oublier de vérifier que $p$ ne divise pas le coefficient dominant : $(2X + 1)(X + 1) = 2X^2 + 3X + 1$ devient $X + 1$ modulo $2$, irréductible.`,
      r`Dans la preuve du critère d'Eisenstein (externe), ne pas identifier le moment où sert l'hypothèse $p^2 \nmid a_0$ : modulo $p$, une factorisation $P = QR$ donne $\bar Q = \beta X^k$ et $\bar R = \gamma X^{n-k}$ avec $0 < k < n$, donc $p$ divise $Q(0)$ **et** $R(0)$.`,
      r`Se tromper de signe dans les relations entre coefficients et racines, ou compter les racines sans leur multiplicité dans les sommes de Newton.`,
      r`Oublier la partie entière dans une décomposition en éléments simples quand le degré du numérateur atteint celui du dénominateur.`
    ],
    juryQuestions: [
      { q: r`Montrer que $X^4 + X^3 + X^2 + X + 1$ est irréductible sur $\mathbb{Q}$. (externe)`, a: r`C'est $\Phi_5 = \frac{X^5 - 1}{X - 1}$. En translatant, $\Phi_5(X+1) = \frac{(X+1)^5 - 1}{X} = X^4 + 5X^3 + 10X^2 + 10X + 5$ : critère d'Eisenstein avec $p = 5$. On peut aussi réduire modulo $2$.` },
      { q: r`Factoriser $X^4 + 1$ sur $\mathbb{C}$, sur $\mathbb{R}$ et sur $\mathbb{Q}$.`, a: r`Sur $\mathbb{C}$, les racines sont $e^{i\pi/4}, e^{3i\pi/4}$ et leurs conjuguées. Sur $\mathbb{R}$ : $(X^2 - \sqrt 2X + 1)(X^2 + \sqrt 2X + 1)$. Sur $\mathbb{Q}$, il est irréductible : il n'a pas de racine réelle, et une factorisation en deux facteurs unitaires de degré $2$ de $\mathbb{Q}[X]$ serait, par unicité sur $\mathbb{R}$, celle qui précède, à coefficients non rationnels.` },
      { q: r`Soit $x_1, \dots, x_n \in \mathbb{C}$ tels que $x_1^k + \cdots + x_n^k = 0$ pour $k = 1, \dots, n$. Que peut-on dire ?`, a: r`Ils sont tous nuls. Les formules de Newton donnent successivement $ka_k = 0$, donc $a_k = 0$ pour $1 \leq k \leq n$, et $\prod_i (X - x_i) = X^n$. Application : une matrice complexe $A$ de taille $n$ telle que $\operatorname{tr}(A^k) = 0$ pour $1 \leq k \leq n$ est nilpotente.` },
      { q: r`Comment savoir si un polynôme $P \in \mathbb{Q}[X]$ a une racine complexe multiple, sans calculer les racines ?`, a: r`On calcule $P \wedge P'$ par l'algorithme d'Euclide : il y a une racine multiple si et seulement si ce PGCD est non constant. Le quotient $\frac{P}{P \wedge P'}$ a les mêmes racines que $P$, toutes simples.` },
      { q: r`Un polynôme de degré $2$ peut-il avoir plus de deux racines ?`, a: r`Pas dans un anneau intègre. Dans $\mathbb{Z}/8\mathbb{Z}$, $X^2 - 1$ a quatre racines $1, 3, 5, 7$. L'argument usuel échoue parce que $(x-1)(x+1) = 0$ n'entraîne plus la nullité d'un facteur. Dans un corps non commutatif, c'est faux aussi : $X^2 + 1$ a une infinité de racines dans les quaternions.` },
      { q: r`Combien vaut $\displaystyle\prod_{k=1}^{n-1} \sin\frac{k\pi}{n}$ ?`, a: r`On évalue $\frac{X^n - 1}{X - 1} = \prod_{k=1}^{n-1}\left(X - e^{2ik\pi/n}\right)$ en $1$ : $n = \prod_{k=1}^{n-1}\left(1 - e^{2ik\pi/n}\right)$. Or $\left|1 - e^{2i\theta}\right| = 2|\sin\theta|$. En prenant les modules, $n = 2^{n-1}\prod_{k=1}^{n-1}\sin\frac{k\pi}{n}$ : le produit vaut $\frac{n}{2^{n-1}}$.` }
    ],
    flashcards: [
      { q: r`Critère de racine multiple ?`, a: r`$a$ est racine multiple de $P$ si et seulement si $P(a) = P'(a) = 0$. Aucune racine multiple dans aucune extension : $P \wedge P' = 1$.` },
      { q: r`Relation entre coefficients et racines pour $X^n + a_1X^{n-1} + \cdots + a_n$ ?`, a: r`$a_k = (-1)^k\sigma_k(x_1, \dots, x_n)$, les racines étant répétées selon leur multiplicité.` },
      { q: r`Expression de $s_2$ et $s_3$ en fonction de $\sigma_1, \sigma_2, \sigma_3$ ?`, a: r`$s_2 = \sigma_1^2 - 2\sigma_2$ et $s_3 = \sigma_1^3 - 3\sigma_1\sigma_2 + 3\sigma_3$.` },
      { q: r`Énoncé du critère d'Eisenstein ? (externe)`, a: r`Soit $P = a_nX^n + \cdots + a_0 \in \mathbb{Z}[X]$ de degré $n \geq 1$, et $p$ premier tel que $p \nmid a_n$, $p \mid a_k$ pour $k < n$ et $p^2 \nmid a_0$. Alors $P$ est irréductible sur $\mathbb{Q}$.` },
      { q: r`Coefficient de $\frac{1}{X-a}$ dans $\frac AB$ pour un pôle simple ?`, a: r`$\dfrac{A(a)}{B'(a)}$.` },
      { q: r`Décomposition de $X^n - 1$ en irréductibles de $\mathbb{Q}[X]$ ? (externe)`, a: r`$X^n - 1 = \prod_{d \mid n}\Phi_d$, avec $\deg\Phi_d = \varphi(d)$.` },
      { q: r`Énoncé du théorème de Gauss-Lucas ?`, a: r`Si $P \in \mathbb{C}[X]$ est de degré au moins $2$, les racines de $P'$ appartiennent à l'enveloppe convexe des racines de $P$.` },
      { q: r`Discriminant de $X^3 + pX + q$ ?`, a: r`$-4p^3 - 27q^2$. Pour $p, q$ réels, il est strictement positif si et seulement s'il y a trois racines réelles distinctes.` },
      { q: r`Expression du résultant à l'aide des racines ? (externe)`, a: r`Si $P = a\prod_{i=1}^n (X - x_i)$ et $\deg Q = m$, $\operatorname{Res}(P, Q) = a^m\prod_{i=1}^n Q(x_i)$.` }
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
    X(1, 1, 'Une racine à repérer par la dérivée', 'Déterminer un ordre de multiplicité',
      r`Quel est l'ordre de multiplicité de la racine $1$ du polynôme $P = 6X^7 - 7X^6 + 1$ ?`, '2',
      r`Calculez $P(1)$, puis les dérivées successives en $1$.`,
      r`$P' = 42X^6 - 42X^5$.`,
      r`$P(1) = 0$, $P' = 42X^5(X - 1)$ s'annule en $1$, et $P'' = 252X^5 - 210X^4$ vaut $42 \neq 0$ en $1$. En caractéristique nulle, la multiplicité est donc **2**.`),
    X(2, 1, 'Somme des carrés des racines', 'Exprimer une fonction symétrique des racines',
      r`Soit $x_1, x_2, x_3$ les racines complexes, répétées selon leur multiplicité, de $X^3 - 4X^2 + 5X - 7$. Calculez $x_1^2 + x_2^2 + x_3^2$.`, '6',
      r`Exprimez cette somme à l'aide de $x_1 + x_2 + x_3$ et de $x_1x_2 + x_1x_3 + x_2x_3$.`,
      r`$\sigma_1 = 4$ et $\sigma_2 = 5$.`,
      r`$x_1^2 + x_2^2 + x_3^2 = \sigma_1^2 - 2\sigma_2 = 16 - 10 =$ **6**.`),
    Q(3, 1, 'Reconnaître un polynôme irréductible sur les rationnels', 'Montrer qu\'un polynôme est irréductible sur Q',
      r`Lequel de ces polynômes est irréductible sur $\mathbb{Q}$ ?`,
      [r`$X^3 - 3X + 1$`, r`$X^4 + 4$`, r`$X^3 - 2X^2 + 1$`, r`$X^4 + X^2 + 1$`], 0,
      r`En degré $3$, il suffit de chercher les racines rationnelles. En degré $4$, l'absence de racine ne suffit pas.`,
      r`Pour les polynômes de degré $4$, cherchez à écrire une différence de deux carrés.`,
      r`$X^3 - 3X + 1$ est de degré $3$ et ses seules racines rationnelles possibles sont $\pm 1$, où il vaut $-1$ et $3$ : il est irréductible. Les autres se factorisent : $X^4 + 4 = (X^2 + 2)^2 - (2X)^2$, $X^3 - 2X^2 + 1$ s'annule en $1$, et $X^4 + X^2 + 1 = (X^2 + 1)^2 - X^2$.`),
    X(4, 2, 'Coefficient associé à un pôle double', 'Décomposer une fraction rationnelle',
      r`On décompose $F = \dfrac{X^2 + 1}{(X-1)^2(X+1)}$ en éléments simples. Quel est le coefficient de $\dfrac{1}{X - 1}$ ?`, '1/2',
      r`Posez $G = (X-1)^2F$ et développez $G$ au voisinage de $1$ à l'ordre $1$.`,
      r`Le coefficient cherché est $G'(1)$, avec $G = \dfrac{X^2 + 1}{X + 1}$.`,
      r`Avec $G = \frac{X^2 + 1}{X + 1} = G(1) + G'(1)(X - 1) + \cdots$, le coefficient de $\frac{1}{X-1}$ dans $F$ est $G'(1)$. Or $G' = \frac{2X(X+1) - (X^2 + 1)}{(X+1)^2}$, donc $G'(1) = \frac{4 - 2}{4} = \frac12$. La réponse est **1/2**. Contrôle : le coefficient de $\frac{1}{X+1}$ est $\frac24 = \frac12$, et la somme vaut $1$, limite de $xF(x)$ en $+\infty$.`),
    X(5, 2, 'Somme des puissances quatrièmes des racines', 'Exprimer une fonction symétrique des racines',
      r`Soit $x_1, x_2, x_3$ les racines complexes de $X^3 - 3X + 1$. Calculez $x_1^4 + x_2^4 + x_3^4$.`, '18',
      r`Chaque racine vérifie $x^3 = 3x - 1$ : abaissez le degré.`,
      r`En multipliant par $x$ : $x^4 = 3x^2 - x$. Il reste à sommer.`,
      r`$x_i^4 = 3x_i^2 - x_i$, donc $s_4 = 3s_2 - s_1$. Ici $\sigma_1 = 0$ et $\sigma_2 = -3$, d'où $s_1 = 0$ et $s_2 = 0 + 6 = 6$. Ainsi $s_4 =$ **18**.`),
    X(6, 2, 'Factoriser une différence de puissances (externe)', 'Utiliser les polynômes cyclotomiques',
      r`Combien de facteurs irréductibles unitaires la décomposition de $X^{24} - 1$ dans $\mathbb{Q}[X]$ comporte-t-elle ?`, '8',
      r`Regroupez les racines de $X^{24} - 1$ selon leur ordre dans le groupe des racines de l'unité.`,
      r`$X^{24} - 1 = \prod_{d \mid 24}\Phi_d$, et chaque $\Phi_d$ est irréductible sur $\mathbb{Q}$.`,
      r`$X^{24} - 1 = \prod_{d \mid 24}\Phi_d$ et les $\Phi_d$ sont irréductibles et distincts. Les diviseurs de $24$ sont $1, 2, 3, 4, 6, 8, 12, 24$ : il y a **8** facteurs.`),
    X(7, 3, 'Paramètre et racine double', 'Déterminer un ordre de multiplicité',
      r`Pour quelle valeur **strictement positive** de $m$ le polynôme $X^3 - 12X + m$ a-t-il une racine complexe multiple ?`, '16',
      r`Une racine multiple annule aussi la dérivée.`,
      r`$P' = 3(X^2 - 4)$ : les candidates sont $2$ et $-2$.`,
      r`Une racine multiple annule $P' = 3(X - 2)(X + 2)$. $P(2) = m - 16$ et $P(-2) = m + 16$. La valeur strictement positive est $m =$ **16**, et alors $P = (X - 2)^2(X + 4)$. Par le discriminant : $-4 \times (-12)^3 - 27m^2 = 6912 - 27m^2 = 0$ donne aussi $m^2 = 256$.`),
    Q(8, 3, 'Croiser deux réductions (externe)', 'Montrer qu\'un polynôme est irréductible sur Q',
      r`Soit $P \in \mathbb{Z}[X]$ **unitaire** de degré $4$. Modulo $2$, $\bar P$ est le produit d'un polynôme de degré $1$ et d'un irréductible de degré $3$. Modulo $3$, $\bar P$ est le produit de deux irréductibles de degré $2$. Que peut-on affirmer ?`,
      [r`$P$ est irréductible sur $\mathbb{Q}$`, r`$P$ a une racine rationnelle`, r`$P$ est le produit de deux polynômes de degré $2$ de $\mathbb{Q}[X]$`, r`On ne peut rien affirmer sur $P$`], 0,
      r`Supposez $P = QR$ avec $Q$ et $R$ unitaires et non constants. Dans quel anneau peut-on les choisir ?`,
      r`D'après le lemme de Gauss, $Q, R \in \mathbb{Z}[X]$. Quels degrés sont compatibles avec chaque réduction ?`,
      r`Si $P$ était réductible, on aurait $P = QR$ avec $Q, R \in \mathbb{Z}[X]$ unitaires non constants (lemme de Gauss). Les degrés se conservent modulo $2$ et modulo $3$. Modulo $2$, les degrés possibles sont $\{1, 3\}$ ; modulo $3$, $\{2, 2\}$. Ces répartitions sont incompatibles : $P$ est irréductible sur $\mathbb{Q}$.`),
    X(9, 3, 'Compter les racines réelles', 'Localiser les racines d\'un polynôme',
      r`Combien le polynôme $X^5 - 5X + 2$ a-t-il de racines réelles ?`, '3',
      r`Étudiez les variations de la fonction associée.`,
      r`La dérivée $5(x^4 - 1)$ s'annule en $-1$ et en $1$. Quels sont les signes de $P(-1)$ et de $P(1)$ ?`,
      r`$P'(x) = 5(x^4 - 1)$ : $P$ croît sur $]-\infty ; -1]$, décroît sur $[-1 ; 1]$, croît sur $[1 ; +\infty[$. Comme $P(-1) = 6 > 0$ et $P(1) = -2 < 0$, avec des limites $-\infty$ et $+\infty$, le théorème des valeurs intermédiaires donne exactement une racine sur chacun des trois intervalles : **3** racines réelles.`),
    X(10, 4, 'Produit sur les racines primitives (externe)', 'Utiliser les polynômes cyclotomiques',
      r`Calculez $\displaystyle\prod_{\zeta} (1 - \zeta)$, où $\zeta$ décrit les racines primitives $49$-ièmes de l'unité dans $\mathbb{C}$.`, '7',
      r`Reconnaissez la valeur en $1$ d'un polynôme connu.`,
      r`$\Phi_{49} = \dfrac{X^{49} - 1}{X^7 - 1}$.`,
      r`Le produit vaut $\Phi_{49}(1)$. Comme $X^{49} - 1 = \Phi_1\Phi_7\Phi_{49}$ et $X^7 - 1 = \Phi_1\Phi_7$, $\Phi_{49} = \frac{X^{49} - 1}{X^7 - 1} = 1 + X^7 + X^{14} + \cdots + X^{42}$. En $1$, on obtient **7**.`),
    X(11, 4, 'Résultant par les racines (externe)', 'Utiliser le résultant',
      r`Calculez le résultant $\operatorname{Res}(P, Q)$ de $P = X^2 + 1$ et $Q = X^3 + 2X + 1$. (Pour $P$ unitaire de racines $x_i$, $\operatorname{Res}(P, Q) = \prod_i Q(x_i)$.)`, '2',
      r`Les racines de $P$ sont simples à écrire.`,
      r`Calculez $Q(i)$, puis utilisez la conjugaison.`,
      r`$Q(i) = -i + 2i + 1 = 1 + i$ et $Q(-i) = \overline{Q(i)} = 1 - i$. Donc $\operatorname{Res}(P, Q) = (1 + i)(1 - i) =$ **2**. Il est non nul : les deux polynômes sont premiers entre eux.`),
    Q(12, 4, 'Polynôme entier à racines dans le disque unité (externe)', 'Exploiter les polynômes symétriques',
      r`Soit $P \in \mathbb{Z}[X]$ unitaire, irréductible sur $\mathbb{Q}$, différent de $X$, dont toutes les racines complexes sont de module au plus $1$. Que peut-on affirmer ?`,
      [r`$P$ est un polynôme cyclotomique`, r`$P$ est de la forme $X^n - 1$`, r`Les racines de $P$ sont de module strictement inférieur à $1$`, r`$P$ peut avoir une infinité de formes, avec des coefficients arbitrairement grands à degré fixé`], 0,
      r`Le produit des racines est un entier non nul : qu'en déduire sur leurs modules ?`,
      r`Considérez les polynômes dont les racines sont les puissances $k$-ièmes des racines de $P$ : combien y en a-t-il ?`,
      r`D'après le théorème de Kronecker, les racines de $P$ sont des racines de l'unité ($P(0) \neq 0$ car $P \neq X$ est irréductible). Comme $P$ est irréductible, c'est le polynôme minimal d'une racine primitive $m$-ième de l'unité, soit $\Phi_m$. Le polynôme $X^n - 1$ n'est irréductible que pour $n = 1$, et à degré fixé les coefficients sont bornés par des coefficients binomiaux.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-06-ds-01', title: 'Vrai ou faux justifié : polynômes', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Un polynôme $P \in \mathbb{R}[X]$ tel que $P(x) > 0$ pour tout $x \in \mathbb{R}$ est la somme des carrés de deux polynômes de $\mathbb{R}[X]$.
2. Si $\sqrt 2$ est racine d'ordre $3$ d'un polynôme $P \in \mathbb{Q}[X]$, alors $(X^2 - 2)^3$ divise $P$.
3. Un polynôme de $\mathbb{Q}[X]$ sans racine multiple dans $\mathbb{Q}$ n'a pas de racine multiple dans $\mathbb{C}$.
4. Si $P \in \mathbb{C}[X]$ n'est pas constant, l'application $z \mapsto P(z)$ est surjective de $\mathbb{C}$ sur $\mathbb{C}$.
5. Il existe un polynôme non constant $P \in \mathbb{Z}[X]$ tel que $P(n)$ soit un nombre premier pour tout $n \in \mathbb{N}$.
6. Un polynôme de degré $2$ à coefficients dans $\mathbb{Z}/6\mathbb{Z}$ a au plus deux racines dans $\mathbb{Z}/6\mathbb{Z}$.`,
      solution: r`**1. Vrai.** $P$ n'a pas de racine réelle. Ses racines complexes se regroupent en paires conjuguées de même multiplicité, donc $P = c\prod_{k=1}^m (X - z_k)(X - \bar z_k)$, avec $c > 0$ (coefficient dominant d'un polynôme positif). Posons $A = \sqrt c\prod_{k=1}^m (X - z_k) = U + iV$ avec $U, V \in \mathbb{R}[X]$. Alors $P = A\bar A = (U + iV)(U - iV) = U^2 + V^2$. (Si $P$ est constant, $P = (\sqrt c)^2 + 0^2$.)

**2. Vrai.** $X^2 - 2$ est irréductible sur $\mathbb{Q}$ : c'est le polynôme minimal de $\sqrt 2$. Écrivons $P = (X^2 - 2)^kQ$ avec $Q \in \mathbb{Q}[X]$ non divisible par $X^2 - 2$. Alors $Q(\sqrt 2) \neq 0$. Comme $\sqrt 2$ est racine simple de $X^2 - 2$, c'est une racine d'ordre $k$ de $P$, donc $k = 3$.

**3. Faux.** $(X^2 - 2)^2$ n'a aucune racine rationnelle, mais $\sqrt 2$ est racine double.

**4. Vrai.** Soit $w \in \mathbb{C}$. Le polynôme $P - w$ n'est pas constant, donc il a une racine d'après le théorème de d'Alembert-Gauss.

**5. Faux.** Supposons qu'un tel $P$ existe et posons $p = P(0)$, nombre premier. Pour tout $k \in \mathbb{N}$, $P(kp) \equiv P(0) \equiv 0 \pmod p$. Le nombre premier $P(kp)$ est divisible par $p$, donc égal à $p$. Le polynôme $P - p$ a une infinité de racines : il est nul et $P$ est constant, contradiction.

**6. Faux.** $X^2 - X$ s'annule en $0$, $1$, $3$ (car $9 = 3$) et $4$ (car $16 = 4$). L'anneau $\mathbb{Z}/6\mathbb{Z}$ n'est pas intègre.`
    },
    {
      id: 'agreg-06-ds-02', title: 'Localisation des racines d\'un polynôme', difficulty: 3, points: 9,
      statement: r`Soit $P = a_nX^n + a_{n-1}X^{n-1} + \cdots + a_0 \in \mathbb{C}[X]$, avec $n \geq 1$ et $a_n \neq 0$.

1. On pose $M = \max_{0 \leq k < n} \left|\dfrac{a_k}{a_n}\right|$. Montrer que toute racine $z$ de $P$ vérifie $|z| < 1 + M$.
2. **Théorème de Gauss-Lucas.** On suppose $n \geq 2$. Montrer que toute racine de $P'$ est un barycentre à coefficients positifs des racines de $P$. On pourra étudier $\dfrac{P'}{P}$.
3. On suppose que $P \in \mathbb{R}[X]$ est scindé sur $\mathbb{R}$.
a) Montrer que $P'(x)^2 - P(x)P''(x) \geq 0$ pour tout $x \in \mathbb{R}$.
b) Montrer que $P'$ est scindé sur $\mathbb{R}$, ou constant.
c) En déduire que, pour $1 \leq k \leq n - 1$, $a_k^2 \geq \left(1 + \dfrac1k\right)a_{k-1}a_{k+1}$.
4. On suppose que les coefficients sont réels et vérifient $0 < a_0 \leq a_1 \leq \cdots \leq a_n$. Montrer que toutes les racines de $P$ sont de module au plus $1$. On pourra considérer $(1 - X)P$.
5. Soit $n \geq 1$ et $Q_n = 1 + 2X + 3X^2 + \cdots + (n + 1)X^n$. Montrer que toutes les racines de $Q_n$ sont de module **strictement** inférieur à $1$.`,
      solution: r`**1.** Si $|z| \leq 1$, alors $|z| < 1 + M$ sauf si $M = 0$ et $|z| = 1$ ; mais si $M = 0$, $P = a_nX^n$ et $z = 0$. Supposons $|z| > 1$. De $a_nz^n = -\sum_{k<n} a_kz^k$, on tire
$$|z|^n \leq M\sum_{k=0}^{n-1}|z|^k = M\,\frac{|z|^n - 1}{|z| - 1} < M\,\frac{|z|^n}{|z| - 1},$$
où $M > 0$ puisque $z \neq 0$ est racine. Donc $|z| - 1 < M$.

**2.** Soit $x_1, \dots, x_r$ les racines distinctes de $P$, de multiplicités $m_1, \dots, m_r$, et $z$ une racine de $P'$. Si $P(z) = 0$, $z$ est l'une des $x_i$ et la conclusion est vraie. Sinon,
$$0 = \frac{P'(z)}{P(z)} = \sum_{i=1}^r \frac{m_i}{z - x_i} = \sum_{i=1}^r \frac{m_i(\bar z - \bar x_i)}{|z - x_i|^2}.$$
Posons $\lambda_i = \frac{m_i}{|z - x_i|^2} > 0$. En conjuguant, $\sum_i \lambda_i(z - x_i) = 0$, donc $z = \dfrac{\sum_i \lambda_ix_i}{\sum_i \lambda_i}$.

**3. a)** Avec les mêmes notations, les $x_i$ étant réels, on dérive $\frac{P'}{P} = \sum_i \frac{m_i}{X - x_i}$ :
$$\frac{P''P - P'^2}{P^2} = -\sum_{i=1}^r \frac{m_i}{(X - x_i)^2}.$$
Pour $x$ réel non racine de $P$, on obtient $P'(x)^2 - P(x)P''(x) = P(x)^2\sum_i \frac{m_i}{(x - x_i)^2} \geq 0$. Si $P(x) = 0$, l'expression vaut $P'(x)^2 \geq 0$.

**b)** Si $n = 1$, $P'$ est constant. Si $n \geq 2$, avec $x_1 < \cdots < x_r$ : le théorème de Rolle donne une racine de $P'$ dans chacun des $r - 1$ intervalles $]x_i ; x_{i+1}[$, et chaque $x_i$ est racine d'ordre $m_i - 1$ de $P'$. On compte $(r - 1) + \sum_i (m_i - 1) = n - 1$ racines réelles : $P'$, de degré $n - 1$, est scindé.

**c)** Par récurrence, d'après b), $P^{(k-1)}$ est scindé sur $\mathbb{R}$, car de degré $n - k + 1 \geq 2$. On lui applique a) en $x = 0$ : $P^{(k)}(0)^2 \geq P^{(k-1)}(0)P^{(k+1)}(0)$. Or $P^{(j)}(0) = j!\,a_j$, donc $(k!)^2a_k^2 \geq (k-1)!\,(k+1)!\,a_{k-1}a_{k+1}$. En divisant par $(k!)^2$, $a_k^2 \geq \frac{k+1}{k}a_{k-1}a_{k+1}$.

**4.** On développe : $(1 - X)P = a_0 + \sum_{k=1}^n (a_k - a_{k-1})X^k - a_nX^{n+1}$. Soit $z$ une racine de $P$, et supposons $|z| > 1$. Tous les coefficients $a_0$ et $a_k - a_{k-1}$ sont positifs, donc
$$a_n|z|^{n+1} = \left|a_0 + \sum_{k=1}^n (a_k - a_{k-1})z^k\right| \leq |z|^n\left(a_0 + \sum_{k=1}^n (a_k - a_{k-1})\right) = a_n|z|^n.$$
On en déduit $|z| \leq 1$ : contradiction.

**5.** $Q_n$ est la dérivée de $S = 1 + X + \cdots + X^{n+1} = \dfrac{X^{n+2} - 1}{X - 1}$, dont les racines sont les racines $(n+2)$-ièmes de l'unité autres que $1$, toutes simples et de module $1$. Comme $\deg S = n + 1 \geq 2$, une racine $z$ de $Q_n$ n'est pas racine de $S$ (racines simples), et le calcul de la question 2 donne $z = \sum_i \theta_ix_i$, avec des $\theta_i > 0$ de somme $1$ et au moins deux points $x_i$ distincts de module $1$. L'inégalité triangulaire $|z| \leq \sum_i \theta_i|x_i| = 1$ est stricte : l'égalité imposerait que tous les $x_i$ aient le même argument, donc soient égaux. Ainsi $|z| < 1$. $\blacksquare$`
    },
    {
      id: 'agreg-06-ds-03', title: r`Polynômes cyclotomiques et nombres premiers congrus à $1$ modulo $n$ (externe)`, difficulty: 4, points: 10,
      statement: r`Pour $n \geq 1$, on note $\Phi_n$ le polynôme unitaire dont les racines, simples, sont les racines primitives $n$-ièmes de l'unité dans $\mathbb{C}$.

**Partie A : généralités**
1. Montrer que $X^n - 1 = \prod_{d \mid n}\Phi_d$ et que $\Phi_n \in \mathbb{Z}[X]$.
2. Montrer que $\Phi_n(0) = 1$ pour tout $n \geq 2$.
3. Soit $n \geq 2$ et $a \geq 2$ un entier. Montrer que $|\Phi_n(a)| > 1$.

**Partie B : diviseurs premiers de $\Phi_n(a)$**
Soit $n \geq 2$, $a \in \mathbb{Z}$ et $p$ un nombre premier qui divise $\Phi_n(a)$ mais **ne divise pas** $n$.
4. Montrer que l'ordre de $a$ dans $(\mathbb{Z}/p\mathbb{Z})^\times$ est exactement $n$. On pourra montrer que, sinon, $X^n - 1$ aurait une racine multiple dans $\mathbb{Z}/p\mathbb{Z}$.
5. En déduire que $p \equiv 1 \pmod n$. Montrer sur l'exemple $n = 6$, $a = 2$ que l'hypothèse $p \nmid n$ est nécessaire.

**Partie C : applications**
6. Montrer qu'il existe une infinité de nombres premiers congrus à $1$ modulo $n$. On pourra supposer qu'il n'y en a qu'un nombre fini $p_1, \dots, p_r$ et considérer $\Phi_n(np_1 \cdots p_r)$.
7. Soit $G$ un groupe abélien fini. Montrer qu'il existe un entier $m \geq 1$ tel que $G$ soit isomorphe à un quotient de $(\mathbb{Z}/m\mathbb{Z})^\times$. On admettra que $G$ est isomorphe à un produit fini de groupes cycliques.`,
      solution: r`**1.** Les racines de $X^n - 1$ dans $\mathbb{C}$ sont simples ; chacune a un ordre $d$ qui divise $n$, et les racines $n$-ièmes d'ordre $d$ sont exactement les racines primitives $d$-ièmes. D'où l'égalité.
Montrons $\Phi_n \in \mathbb{Z}[X]$ par récurrence forte. $\Phi_1 = X - 1$. Pour $n \geq 2$, $D = \prod_{d \mid n, d < n}\Phi_d$ est unitaire et à coefficients entiers. La division euclidienne de $X^n - 1$ par $D$ peut s'effectuer dans $\mathbb{Z}[X]$. Par unicité du quotient et du reste dans $\mathbb{C}[X]$, le quotient est $\Phi_n$, qui est donc dans $\mathbb{Z}[X]$.

**2.** Par récurrence forte sur $n \geq 2$ : en évaluant en $0$, $-1 = \prod_{d \mid n}\Phi_d(0) = \Phi_1(0) \times \prod_{d \mid n,\, 1 < d < n}\Phi_d(0) \times \Phi_n(0) = -\Phi_n(0)$. Donc $\Phi_n(0) = 1$.

**3.** $|\Phi_n(a)| = \prod_\zeta |a - \zeta|$, le produit portant sur les racines primitives. Or $|a - \zeta| \geq a - |\zeta| = a - 1 \geq 1$, avec égalité dans la première inégalité seulement si $\zeta$ est réel positif, soit $\zeta = 1$. Comme $n \geq 2$, $\zeta \neq 1$, donc chaque facteur est strictement supérieur à $1$, et le produit, non vide, aussi.

**4.** $p$ divise $\Phi_n(a)$, donc $a^n - 1$ : $\bar a$ est inversible modulo $p$ et son ordre $e$ divise $n$. Supposons $e < n$. Alors $p$ divise $a^e - 1 = \prod_{d \mid e}\Phi_d(a)$, donc $p$ divise $\Phi_d(a)$ pour un certain $d \mid e$, avec $d < n$ et $d \mid n$. Dans $(\mathbb{Z}/p\mathbb{Z})[X]$, le polynôme $X^n - \bar 1$ est divisible par $\bar\Phi_d\bar\Phi_n$, et ces deux facteurs s'annulent en $\bar a$ : $\bar a$ est racine multiple de $X^n - \bar 1$. Elle annule donc la dérivée : $\bar n\,\bar a^{n-1} = 0$. Or $\bar n \neq 0$ et $\bar a \neq 0$ : contradiction. Donc $e = n$.

**5.** Le groupe $(\mathbb{Z}/p\mathbb{Z})^\times$ est d'ordre $p - 1$. D'après le théorème de Lagrange, $n$ divise $p - 1$. Pour $n = 6$ et $a = 2$, $\Phi_6(2) = 4 - 2 + 1 = 3$ : le nombre premier $3$ divise $\Phi_6(2)$, mais $3 \not\equiv 1 \pmod 6$. Ici $3$ divise $6$.

**6.** Pour $n = 1$, c'est l'infinité des nombres premiers. Soit $n \geq 2$. Supposons que $p_1, \dots, p_r$ (avec éventuellement $r = 0$) soient les seuls nombres premiers congrus à $1$ modulo $n$, et posons $N = np_1 \cdots p_r \geq 2$. D'après la question 3, $|\Phi_n(N)| > 1$ : il existe un nombre premier $p$ qui divise $\Phi_n(N)$. Comme $\Phi_n \in \mathbb{Z}[X]$, $\Phi_n(N) \equiv \Phi_n(0) = 1 \pmod N$, donc $\Phi_n(N)$ est premier avec $N$, et $p$ ne divise ni $n$, ni aucun des $p_i$. D'après la question 5, $p \equiv 1 \pmod n$, alors que $p$ n'est pas dans la liste : contradiction.

**7.** Si $G$ est réduit à l'élément neutre, $m = 1$ convient. Sinon, $G \simeq \prod_{i=1}^s \mathbb{Z}/n_i\mathbb{Z}$ avec $n_i \geq 2$. D'après la question 6, on peut choisir des nombres premiers **deux à deux distincts** $p_1, \dots, p_s$ tels que $p_i \equiv 1 \pmod{n_i}$. Posons $m = p_1 \cdots p_s$. Le théorème chinois donne $(\mathbb{Z}/m\mathbb{Z})^\times \simeq \prod_i (\mathbb{Z}/p_i\mathbb{Z})^\times$, et chaque facteur est cyclique, d'ordre $p_i - 1$ multiple de $n_i$. La réduction modulo $n_i$ fournit un morphisme surjectif $\mathbb{Z}/(p_i - 1)\mathbb{Z} \to \mathbb{Z}/n_i\mathbb{Z}$. Le produit de ces morphismes est un morphisme surjectif de $(\mathbb{Z}/m\mathbb{Z})^\times$ sur $G$ ; $G$ est donc isomorphe au quotient par son noyau. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
