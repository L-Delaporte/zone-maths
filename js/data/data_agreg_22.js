/**
 * Agrégation, chapitre 22 : méthodes numériques.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-22';
  const PY = (...lines) => '\n\n```python\n' + lines.join('\n') + '\n```\n\n';

  const FIG_NEWTON = '<svg class="geo-svg-figure" viewBox="0 0 320 180" role="img" aria-label="Méthode de Newton pour une fonction croissante et convexe : la tangente au point d\'abscisse x0 coupe l\'axe en x1, plus proche du zéro a, puis la tangente en x1 donne x2" style="max-width:360px;width:100%;height:auto" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="20" y1="140" x2="305" y2="140"/><path d="M72 158.5 Q160 139.1 248 13.3" stroke-width="2.2"/><line x1="240" y1="24.5" x2="156" y2="140"/><line x1="156" y1="115.7" x2="125.6" y2="140"/><line x1="240" y1="24.5" x2="240" y2="140" stroke-dasharray="4 4"/><line x1="156" y1="115.7" x2="156" y2="140" stroke-dasharray="4 4"/><g fill="currentColor" stroke="none" font-size="13"><circle cx="240" cy="24.5" r="3"/><circle cx="156" cy="115.7" r="3"/><circle cx="120" cy="140" r="3"/><text x="234" y="157">x0</text><text x="150" y="157">x1</text><text x="127" y="157">x2</text><text x="108" y="135">a</text></g></svg>';

  const COURSE = {
    title: 'AG-22 : Méthodes numériques',
    domain: 'Probabilités et méthodes numériques',
    scope: 'both',
    intro: r`Résoudre un grand système, trouver un zéro, calculer une intégrale, suivre une solution d'équation différentielle : dans la pratique, on construit une **suite d'approximations** et l'on contrôle l'erreur.

**Trois questions guident tout le chapitre :** la méthode converge-t-elle ? à quelle vitesse ? comment garantir l'erreur sans connaître la solution ? Le théorème du point fixe et la formule de Taylor répondent à presque toutes. Les parties 2 et 3 concernent l'externe ; la partie 11 traite des algorithmes et de la récursivité, au programme de l'interne.`,
    prerequis: [
      { id: 'L3-NUM', pour: r`conditionnement, factorisations LU et de Cholesky` },
      { id: 'agreg-02', pour: r`réduction, rayon spectral` },
      { id: 'agreg-12', pour: r`théorème du point fixe` },
      { id: 'agreg-15', pour: r`différentielle, gradient, formule de Taylor` },
      { id: 'agreg-16', pour: r`théorème de Cauchy-Lipschitz` }
    ],
    objectives: [
      r`Relier normes subordonnées, rayon spectral et convergence des suites $x_{k+1} = Bx_k + c$.`,
      r`Étudier les méthodes de Jacobi, de Gauss-Seidel, de la puissance et du gradient à pas constant.`,
      r`Démontrer la convergence quadratique de la méthode de Newton et estimer une erreur.`,
      r`Majorer l'erreur d'interpolation de Lagrange et l'erreur des formules de quadrature usuelles.`,
      r`Analyser la consistance, la stabilité et la convergence du schéma d'Euler explicite.`,
      r`Écrire un algorithme récursif, prouver qu'il termine et qu'il est correct, et compter ses opérations.`
    ],
    keyPoints: [
      {
        title: '1. Normes subordonnées et rayon spectral',
        content: r`Soit $K = \mathbb{R}$ ou $\mathbb{C}$ et $\|\cdot\|$ une norme sur $K^n$.

:::definition Norme subordonnée, rayon spectral
• La **norme subordonnée** est $\|A\| = \sup_{x \neq 0} \frac{\|Ax\|}{\|x\|}$. Elle vérifie $\|AB\| \leq \|A\|\,\|B\|$ et $\|I_n\| = 1$.
• Le **rayon spectral** $\rho(A)$ est le plus grand module d'une valeur propre **complexe** de $A$.
:::

:::propriete Normes usuelles
• $\|A\|_\infty = \max_i \sum_j |a_{ij}|$ (lignes) et $\|A\|_1 = \max_j \sum_i |a_{ij}|$ (colonnes).
• $\|A\|_2 = \sqrt{\rho(A^*A)}$. Si $A$ est symétrique réelle, $\|A\|_2 = \rho(A)$.
:::

:::theoreme Rayon spectral et normes
• Pour toute norme subordonnée, $\rho(A) \leq \|A\|$.
• Pour tout $\varepsilon > 0$, il existe une norme subordonnée, qui dépend de $A$ et de $\varepsilon$, telle que $\|A\| \leq \rho(A) + \varepsilon$.
:::

:::theoreme Puissances d'une matrice
Sont équivalents : $\rho(A) < 1$ ; $A^k \to 0$ ; $A^kx \to 0$ pour tout $x$ ; il existe une norme subordonnée telle que $\|A\| < 1$.

De plus, $\|A^k\|^{1/k} \to \rho(A)$ pour toute norme.
:::

:::contre-exemple $\rho(A) < 1$ n'entraîne pas $\|A\| < 1$
Pour $A = \begin{pmatrix} \frac12 & 10 \\ 0 & \frac12 \end{pmatrix}$, $\rho(A) = \frac12$, mais $\|A\|_\infty = 10{,}5$. Les puissances de $A$ tendent vers $0$, après avoir commencé par rester grandes.
:::

:::question Pourquoi $\rho$ n'est-il pas une norme pour $n \geq 2$ ?
$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas nulle, mais son rayon spectral est nul.
:::`
      },
      {
        title: '2. Conditionnement et valeurs singulières',
        scope: 'externe',
        content: r`:::definition Conditionnement
Pour $A \in GL_n(K)$ et une norme subordonnée, $\operatorname{cond}(A) = \|A\|\,\|A^{-1}\| \geq 1$.
:::

Il mesure la sensibilité de la solution d'un système aux erreurs sur les données.

:::theoreme Majoration des erreurs
Soit $Ax = b$ avec $b \neq 0$.
• Si $A(x + \delta x) = b + \delta b$, alors $\dfrac{\|\delta x\|}{\|x\|} \leq \operatorname{cond}(A)\, \dfrac{\|\delta b\|}{\|b\|}$. Pour chaque $A$, l'égalité est atteinte pour certains $b$ et $\delta b$ non nuls.
• Si $(A + \delta A)(x + \delta x) = b$ et $x + \delta x \neq 0$, alors $\dfrac{\|\delta x\|}{\|x + \delta x\|} \leq \operatorname{cond}(A)\, \dfrac{\|\delta A\|}{\|A\|}$.
:::

:::demonstration du premier point
1. $A\,\delta x = \delta b$, donc $\delta x = A^{-1}\delta b$ et $\|\delta x\| \leq \|A^{-1}\|\,\|\delta b\|$.
2. $b = Ax$ donne $\|b\| \leq \|A\|\,\|x\|$, donc $\frac{1}{\|x\|} \leq \frac{\|A\|}{\|b\|}$.
3. On multiplie les deux inégalités.
:::

:::exemple Un système très sensible
Pour $A = \begin{pmatrix} 1 & 1 \\ 1 & 1{,}0001 \end{pmatrix}$, le second membre $(2 ; 2{,}0001)$ donne $x = (1 ; 1)$, et $(2 ; 2{,}0002)$ donne $x = (0 ; 2)$. Ici $\operatorname{cond}_\infty(A) \approx 40\,004$.
:::

:::theoreme Décomposition en valeurs singulières
Toute matrice réelle de taille $m \times n$ s'écrit $A = U\Sigma V^{\mathsf T}$, avec $U$ et $V$ orthogonales et $\Sigma$ « diagonale » de coefficients $\sigma_1 \geq \sigma_2 \geq \cdots \geq 0$, racines carrées des valeurs propres de $A^{\mathsf T}A$.

On a $\|A\|_2 = \sigma_1$ et, si $A$ est inversible, $\operatorname{cond}_2(A) = \sigma_1/\sigma_n$.
:::

:::propriete Cas particuliers
$A$ symétrique inversible : $\operatorname{cond}_2(A) = \max|\lambda_i| / \min|\lambda_i|$. $A$ orthogonale : $\operatorname{cond}_2(A) = 1$.
:::

:::attention
$\operatorname{cond}(\alpha A) = \operatorname{cond}(A)$ pour $\alpha \neq 0$ : le déterminant ne mesure pas le conditionnement. Par exemple, $10^{-3}I_n$ a un déterminant minuscule et un conditionnement égal à $1$.
:::`
      },
      {
        title: '3. Pivot de Gauss, décomposition LU, disques de Gershgorin',
        scope: 'externe',
        content: r`:::theoreme Décomposition LU
Soit $A \in GL_n(K)$. Il existe $L$ triangulaire inférieure à diagonale unité et $U$ triangulaire supérieure telles que $A = LU$ si et seulement si tous les mineurs principaux dominants $\Delta_k = \det (a_{ij})_{i,j \leq k}$ sont non nuls.

Le couple est alors unique, et $u_{kk} = \Delta_k / \Delta_{k-1}$ (avec $\Delta_0 = 1$).
:::

:::exemple
$\begin{pmatrix} 2 & 1 \\ 4 & 5 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$. On vérifie $u_{22} = \frac{\Delta_2}{\Delta_1} = \frac62 = 3$.
:::

:::contre-exemple
$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ est inversible, mais $\Delta_1 = 0$ : pas de décomposition LU. Il faut échanger les lignes.
:::

:::propriete Variantes
• Pour toute $A \in GL_n(K)$, il existe une matrice de permutation $P$ telle que $PA = LU$ (échanges de lignes).
• Une matrice symétrique définie positive s'écrit de façon unique $A = BB^{\mathsf T}$ avec $B$ triangulaire inférieure à diagonale strictement positive (**Cholesky**).
:::

| Opération | Coût, à l'ordre dominant |
|:---|:---|
| Factorisation LU | $\frac{2}{3}n^3$ |
| Factorisation de Cholesky | $\frac{1}{3}n^3$ |
| Deux systèmes triangulaires | $2n^2$ |

Choisir pour pivot le plus grand coefficient disponible en module limite la propagation des erreurs d'arrondi.

:::theoreme Théorème de Hadamard
Une matrice à diagonale **strictement** dominante, c'est-à-dire telle que $|a_{ii}| > \sum_{j \neq i} |a_{ij}|$ pour tout $i$, est inversible. Ses sous-matrices principales dominantes ont la même propriété, donc elle admet une décomposition LU sans échange.
:::

:::theoreme Théorème de Gershgorin
Toute valeur propre de $A \in \mathcal{M}_n(\mathbb{C})$ appartient à la réunion des disques fermés $D_i$ de centre $a_{ii}$ et de rayon $\sum_{j \neq i} |a_{ij}|$.

Si la réunion de $p$ disques est disjointe de celle des $n - p$ autres, elle contient exactement $p$ valeurs propres, comptées avec multiplicité.
:::`
      },
      {
        title: '4. Méthodes itératives pour les systèmes linéaires',
        content: r`:::idee
On écrit $A = M - N$ avec $M$ inversible et facile à inverser, puis $Mx_{k+1} = Nx_k + b$. Avec $B = M^{-1}N$ et $Ax = b$, l'erreur vérifie $x_k - x = B^k(x_0 - x)$ : tout dépend des puissances de $B$.
:::

:::theoreme Convergence
On suppose $A$ inversible. La suite $(x_k)$ converge vers $A^{-1}b$ pour tout $x_0$ si et seulement si $\rho(B) < 1$.
:::

On note $D$ la diagonale de $A$, supposée sans coefficient nul, et $A = D - E - F$, où $-E$ et $-F$ sont les parties strictement inférieure et strictement supérieure.

:::definition Deux méthodes
• **Jacobi** : $M = D$. Les composantes se calculent indépendamment les unes des autres.
• **Gauss-Seidel** : $M = D - E$. Chaque composante calculée sert aussitôt.
:::

:::exemple Une itération de chaque
Système $4x + y = 6$, $x + 3y = 7$, de solution $(1 ; 2)$, avec $x_0 = y_0 = 0$.
• Jacobi : $x_1 = \frac64 = 1{,}5$ et $y_1 = \frac73 \approx 2{,}33$.
• Gauss-Seidel : $x_1 = 1{,}5$, puis $y_1 = \frac{7 - 1{,}5}{3} \approx 1{,}83$, déjà plus proche de $2$.
:::

:::propriete Conditions suffisantes
• $A$ à **diagonale strictement dominante** : les deux méthodes convergent.
• $A$ **symétrique définie positive** : Gauss-Seidel converge ; Jacobi peut diverger.
• $A$ **tridiagonale** : $\rho(B_{GS}) = \rho(B_J)^2$. Quand elles convergent avec $\rho(B_J) > 0$, Gauss-Seidel est asymptotiquement deux fois plus rapide.
:::

**Vitesse.** Il faut environ $-1/\log_{10} \rho(B)$ itérations pour gagner un chiffre. Pour une matrice pleine, une itération coûte environ $2n^2$ opérations ; pour une matrice creuse, bien moins.

:::remarque À l'interne
Ces méthodes et le rayon spectral ne sont pas cités par le programme : on les présente comme une application du théorème du point fixe.
:::`
      },
      {
        title: r`5. Éléments propres : méthode de la puissance`,
        content: r`On ne calcule pas les valeurs propres par le polynôme caractéristique : ses racines sont très sensibles aux erreurs sur les coefficients, et il n'existe pas de formule générale par radicaux à partir du degré $5$. On utilise des méthodes itératives.

:::methode Méthode de la puissance
$x_{k+1} = \dfrac{Ax_k}{\|Ax_k\|}$, avec $\mu_k = \langle Ax_k, x_k \rangle$ si $\|x_k\|_2 = 1$.
:::

:::theoreme Convergence
Si $A$ a une unique valeur propre $\lambda_1$ de module maximal, simple, et si $x_0$ a une composante non nulle sur la droite propre, la direction de $x_k$ tend vers cette droite. Pour $A$ diagonalisable, l'erreur est en $|\lambda_2/\lambda_1|^k$.
:::

:::propriete Variantes
• **Puissance inverse** : on applique la méthode à $A^{-1}$, en résolvant $Ax_{k+1} = x_k$ avec une factorisation calculée une seule fois. On obtient la valeur propre de plus petit module.
• **Décalage** : appliquée à $A - \mu I_n$, la puissance inverse donne la valeur propre la plus proche de $\mu$.
• **Déflation** (matrice symétrique) : $A - \lambda_1 e_1 e_1^{\mathsf T}$, avec $\|e_1\|_2 = 1$, a les mêmes éléments propres que $A$, sauf $\lambda_1$ remplacée par $0$.
:::

**Exemple.** Une matrice symétrique de valeurs propres $1$, $2$ et $4$ :` + PY(
          'import numpy as np',
          '',
          'A = np.array([[2., 1, 0], [1, 3, 1], [0, 1, 2]])   # valeurs propres 1, 2 et 4',
          'x = np.array([1., 0, 0])',
          'for k in range(1, 7):',
          '    x = A @ x',
          '    x /= np.linalg.norm(x)          # normalisation : évite les dépassements',
          '    mu = x @ A @ x                  # quotient de Rayleigh',
          '    print(k, mu, 4 - mu)            # écart divisé par 4 environ à chaque étape') + r`Les écarts affichés sont environ $1$, $0{,}33$, $0{,}091$, $0{,}023$, $0{,}0058$ et $0{,}0015$.

:::contre-exemple Deux valeurs propres de même module
Pour $A = \operatorname{diag}(1, -1)$ et $x_0 = \frac{1}{\sqrt 2}(1 ; 1)$, la suite alterne entre deux vecteurs et ne converge pas.
:::

:::remarque À l'interne
La méthode n'est pas citée par le programme ; le cas symétrique (développement 2) n'utilise que le théorème spectral.
:::`
      },
      {
        title: r`6. Équations $f(x) = 0$ : dichotomie, point fixe, Newton`,
        content: r`:::definition Vitesse de convergence
Une suite $(x_k)$ de limite $a$, avec $x_k \neq a$, converge à partir d'un certain rang :
• **linéairement** si $|x_{k+1} - a| \leq q|x_k - a|$ avec $q < 1$ ;
• **à l'ordre au moins $p$** ($p > 1$) si $|x_{k+1} - a| \leq C|x_k - a|^p$.
:::

:::methode Dichotomie
Si $f$ est continue sur $[c ; d]$ et $f(c)f(d) < 0$, on obtient des intervalles emboîtés de longueur $\frac{d - c}{2^k}$ contenant tous un même zéro. Méthode sûre, linéaire, limitée à la dimension $1$.
:::

:::theoreme Point fixe (Picard)
Si $g$ est une contraction de rapport $q < 1$ d'une partie fermée non vide d'un espace de Banach dans elle-même, elle a un unique point fixe $a$, et la suite $x_{k+1} = g(x_k)$ vérifie $\|x_k - a\| \leq \dfrac{q^k}{1 - q}\|x_1 - x_0\|$.
:::

Si $g$ est $\mathcal{C}^1$ sur $\mathbb{R}$, un point fixe $a$ est **attractif** si $|g'(a)| < 1$, **répulsif** si $|g'(a)| > 1$. On ne conclut pas si $|g'(a)| = 1$.

:::methode Méthode de Newton
$x_{k+1} = x_k - \dfrac{f(x_k)}{f'(x_k)}$ : on remplace la courbe par sa tangente.
:::

@FIGURE@

:::propriete Vitesse de la méthode de Newton
La convergence est quadratique près d'un zéro **simple**. Près d'un zéro d'ordre $m \geq 2$, elle n'est que linéaire, de rapport $1 - \frac{1}{m}$.
:::

:::contre-exemple Un mauvais point de départ
Pour $f(x) = x^3 - 2x + 2$ et $x_0 = 0$ : $f(0) = 2$ et $f'(0) = -2$ donnent $x_1 = 1$, puis $f(1) = 1$ et $f'(1) = 1$ donnent $x_2 = 0$. La suite oscille indéfiniment.
:::

:::remarque En dimension $n$
Pour $F : \mathbb{R}^n \to \mathbb{R}^n$ de classe $\mathcal{C}^2$ et un zéro $a$ où $dF(a)$ est inversible, on résout à chaque étape le système linéaire $dF(x_k)(h_k) = -F(x_k)$ et on pose $x_{k+1} = x_k + h_k$. La convergence est quadratique pour $x_0$ assez proche de $a$.
:::`.replace('@FIGURE@', FIG_NEWTON)
      },
      {
        title: '7. Moindres carrés et gradient à pas constant',
        content: r`:::theoreme Équations normales
Pour $A \in \mathcal{M}_{m,n}(\mathbb{R})$ et $b \in \mathbb{R}^m$, $x$ minimise $\|Ax - b\|_2$ si et seulement si $Ax$ est le projeté orthogonal de $b$ sur $\operatorname{Im} A$, c'est-à-dire
$$A^{\mathsf T}Ax = A^{\mathsf T}b.$$
Il existe toujours une solution, unique si et seulement si $\operatorname{rg} A = n$.
:::

:::exemple
Pour $A = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ et $b = (1 ; 2 ; 6)$, l'équation est $3x = 9$ : $x = 3$. Le réel le plus proche des trois mesures, au sens des moindres carrés, est leur moyenne.
:::

:::theoreme Gradient à pas constant (externe)
Soit $J : \mathbb{R}^n \to \mathbb{R}$ de classe $\mathcal{C}^1$. On suppose qu'il existe $\alpha, L > 0$ tels que, pour tous $x, y$,
$$\langle \nabla J(x) - \nabla J(y), x - y \rangle \geq \alpha\|x - y\|^2, \qquad \|\nabla J(x) - \nabla J(y)\| \leq L\|x - y\|.$$
Alors $J$ admet un unique minimum $x^*$, et la suite $x_{k+1} = x_k - t\nabla J(x_k)$ converge vers $x^*$ pour tout $x_0$ si $0 < t < \frac{2\alpha}{L^2}$.
:::

:::demonstration de la convergence
1. $\nabla J(x^*) = 0$, donc $x_{k+1} - x^* = (x_k - x^*) - t\big(\nabla J(x_k) - \nabla J(x^*)\big)$.
2. On développe le carré de la norme et on utilise les deux hypothèses : $\|x_{k+1} - x^*\|^2 \leq (1 - 2\alpha t + L^2t^2)\|x_k - x^*\|^2$.
3. Le facteur est strictement inférieur à $1$ si et seulement si $0 < t < \frac{2\alpha}{L^2}$. (Il est positif ou nul, car $\alpha \leq L$.)
:::

:::propriete Cas quadratique
Pour $J(x) = \frac{1}{2}\langle Ax, x\rangle - \langle b, x \rangle$ avec $A$ symétrique définie positive, de valeurs propres extrêmes $\lambda_{\min}$ et $\lambda_{\max}$, on a $\nabla J(x) = Ax - b$.
• La méthode converge pour tout $x_0$ si et seulement si $0 < t < \frac{2}{\lambda_{\max}}$.
• Le pas optimal est $t = \frac{2}{\lambda_{\min} + \lambda_{\max}}$, de facteur $\frac{\kappa - 1}{\kappa + 1}$, où $\kappa = \frac{\lambda_{\max}}{\lambda_{\min}}$.
:::

Un mauvais conditionnement ralentit donc la méthode : pour $\kappa = 100$, le facteur est environ $0{,}98$.`
      },
      {
        title: '8. Interpolation de Lagrange',
        content: r`:::theoreme Existence et unicité
Soit $x_0, \dots, x_n$ des points **distincts** de $[a ; b]$ et $f : [a ; b] \to \mathbb{R}$. Il existe un unique polynôme $P_n$ de degré au plus $n$ qui coïncide avec $f$ aux $x_i$ :
$$P_n = \sum_{i=0}^n f(x_i) \ell_i, \qquad \ell_i = \prod_{j \neq i} \frac{X - x_j}{x_i - x_j}.$$
:::

:::theoreme Erreur d'interpolation
Si $f$ est de classe $\mathcal{C}^{n+1}$, pour tout $x \in [a ; b]$ il existe $\xi_x \in\, ]a ; b[$ tel que
$$f(x) - P_n(x) = \frac{f^{(n+1)}(\xi_x)}{(n+1)!} \prod_{i=0}^n (x - x_i).$$
:::

:::exemple
Pour $f = \sin$ et les points $0$, $\frac\pi2$ et $\pi$, $P_2(x) = \frac{4x(\pi - x)}{\pi^2}$. En $x = \frac\pi6$, $P_2$ vaut $\frac59 \approx 0{,}556$, au lieu de $0{,}5$.
:::

:::contre-exemple La convergence n'est pas automatique
Pour $f(x) = \frac{1}{1 + 25x^2}$ sur $[-1 ; 1]$, l'interpolation en des points équidistants explose près des bords, alors que $f$ est de classe $\mathcal{C}^\infty$ : c'est le **phénomène de Runge**.
:::

<svg class="geo-svg-figure" viewBox="0 0 410 228" width="410" height="228" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Fonction 1/(1 + 25x²) sur [−1 ; 1] et ses polynômes d'interpolation de degré 10. Avec onze points équidistants, le polynôme oscille fortement près de −1 et de 1 ; avec les points de Tchebychev, il reste proche de la courbe." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="185" x2="392" y2="185" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="205" y1="220" x2="205" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M35,181.9 L36.4,135 L37.8,98.5 L39.3,71.1 L40.7,51.5 L42.1,38.5 L43.5,31.1 L44.9,28.4 L46.3,29.4 L47.8,33.6 L49.2,40.2 L50.6,48.8 L52,58.7 L53.4,69.6 L54.8,81.1 L56.3,92.9 L57.7,104.7 L59.1,116.2 L60.5,127.4 L61.9,138.1 L63.3,148.1 L64.8,157.4 L66.2,165.9 L67.6,173.5 L69,180.3 L70.4,186.2 L71.8,191.3 L73.3,195.5 L74.7,198.9 L76.1,201.6 L77.5,203.5 L78.9,204.8 L80.3,205.4 L81.8,205.6 L83.2,205.2 L84.6,204.3 L86,203.1 L87.4,201.6 L88.8,199.7 L90.2,197.7 L91.7,195.5 L93.1,193.2 L94.5,190.8 L95.9,188.4 L97.3,186 L98.8,183.6 L100.2,181.3 L101.6,179.1 L103,177 L104.4,175 L105.8,173.2 L107.3,171.6 L108.7,170.1 L110.1,168.9 L111.5,167.8 L112.9,166.8 L114.3,166.1 L115.8,165.5 L117.2,165.1 L118.6,164.8 L120,164.7 L121.4,164.7 L122.8,164.8 L124.3,165.1 L125.7,165.4 L127.1,165.8 L128.5,166.2 L129.9,166.7 L131.3,167.2 L132.8,167.7 L134.2,168.1 L135.6,168.6 L137,169 L138.4,169.3 L139.8,169.6 L141.3,169.8 L142.7,169.9 L144.1,169.9 L145.5,169.8 L146.9,169.5 L148.3,169.1 L149.8,168.6 L151.2,167.9 L152.6,167.1 L154,166.2 L155.4,165.1 L156.8,163.8 L158.3,162.5 L159.7,161 L161.1,159.3 L162.5,157.6 L163.9,155.7 L165.3,153.7 L166.8,151.7 L168.2,149.5 L169.6,147.3 L171,145 L172.4,142.7 L173.8,140.3 L175.3,137.9 L176.7,135.5 L178.1,133.1 L179.5,130.7 L180.9,128.3 L182.3,126 L183.8,123.8 L185.2,121.6 L186.6,119.5 L188,117.5 L189.4,115.7 L190.8,113.9 L192.3,112.3 L193.7,110.8 L195.1,109.5 L196.5,108.3 L197.9,107.3 L199.3,106.5 L200.8,105.8 L202.2,105.4 L203.6,105.1 L205,105 L206.4,105.1 L207.8,105.4 L209.2,105.8 L210.7,106.5 L212.1,107.3 L213.5,108.3 L214.9,109.5 L216.3,110.8 L217.8,112.3 L219.2,113.9 L220.6,115.7 L222,117.5 L223.4,119.5 L224.8,121.6 L226.3,123.8 L227.7,126 L229.1,128.3 L230.5,130.7 L231.9,133.1 L233.3,135.5 L234.8,137.9 L236.2,140.3 L237.6,142.7 L239,145 L240.4,147.3 L241.8,149.5 L243.3,151.7 L244.7,153.7 L246.1,155.7 L247.5,157.6 L248.9,159.3 L250.3,161 L251.8,162.5 L253.2,163.8 L254.6,165.1 L256,166.2 L257.4,167.1 L258.8,167.9 L260.3,168.6 L261.7,169.1 L263.1,169.5 L264.5,169.8 L265.9,169.9 L267.3,169.9 L268.8,169.8 L270.2,169.6 L271.6,169.3 L273,169 L274.4,168.6 L275.8,168.1 L277.3,167.7 L278.7,167.2 L280.1,166.7 L281.5,166.2 L282.9,165.8 L284.3,165.4 L285.8,165.1 L287.2,164.8 L288.6,164.7 L290,164.7 L291.4,164.8 L292.8,165.1 L294.3,165.5 L295.7,166.1 L297.1,166.8 L298.5,167.8 L299.9,168.9 L301.3,170.1 L302.8,171.6 L304.2,173.2 L305.6,175 L307,177 L308.4,179.1 L309.8,181.3 L311.3,183.6 L312.7,186 L314.1,188.4 L315.5,190.8 L316.9,193.2 L318.3,195.5 L319.8,197.7 L321.2,199.7 L322.6,201.6 L324,203.1 L325.4,204.3 L326.8,205.2 L328.3,205.6 L329.7,205.4 L331.1,204.8 L332.5,203.5 L333.9,201.6 L335.3,198.9 L336.8,195.5 L338.2,191.3 L339.6,186.2 L341,180.3 L342.4,173.5 L343.8,165.9 L345.3,157.4 L346.7,148.1 L348.1,138.1 L349.5,127.4 L350.9,116.2 L352.3,104.7 L353.8,92.9 L355.2,81.1 L356.6,69.6 L358,58.7 L359.4,48.8 L360.8,40.2 L362.3,33.6 L363.7,29.4 L365.1,28.4 L366.5,31.1 L367.9,38.5 L369.3,51.5 L370.8,71.1 L372.2,98.5 L373.6,135 L375,181.9" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M35,185.4 L37.1,181.2 L39.3,179 L41.4,178.1 L43.5,178.2 L45.6,178.8 L47.8,179.9 L49.9,181 L52,182.2 L54.1,183.2 L56.3,184 L58.4,184.5 L60.5,184.8 L62.6,184.8 L64.8,184.5 L66.9,184 L69,183.3 L71.1,182.4 L73.3,181.4 L75.4,180.4 L77.5,179.3 L79.6,178.2 L81.8,177.1 L83.9,176.1 L86,175.2 L88.1,174.4 L90.2,173.8 L92.4,173.3 L94.5,173 L96.6,172.8 L98.8,172.8 L100.9,172.9 L103,173.1 L105.1,173.4 L107.3,173.9 L109.4,174.4 L111.5,174.9 L113.6,175.5 L115.8,176.1 L117.9,176.6 L120,177.1 L122.1,177.5 L124.3,177.8 L126.4,178 L128.5,178 L130.6,177.8 L132.8,177.5 L134.9,176.9 L137,176.2 L139.1,175.2 L141.3,174 L143.4,172.5 L145.5,170.9 L147.6,169 L149.8,166.9 L151.9,164.6 L154,162.1 L156.1,159.5 L158.3,156.7 L160.4,153.7 L162.5,150.6 L164.6,147.5 L166.8,144.3 L168.9,141 L171,137.7 L173.1,134.5 L175.3,131.3 L177.4,128.1 L179.5,125.1 L181.6,122.2 L183.8,119.4 L185.9,116.9 L188,114.5 L190.1,112.4 L192.3,110.5 L194.4,108.8 L196.5,107.5 L198.6,106.4 L200.8,105.6 L202.9,105.2 L205,105 L207.1,105.2 L209.2,105.6 L211.4,106.4 L213.5,107.5 L215.6,108.8 L217.8,110.5 L219.9,112.4 L222,114.5 L224.1,116.9 L226.3,119.4 L228.4,122.2 L230.5,125.1 L232.6,128.1 L234.8,131.3 L236.9,134.5 L239,137.7 L241.1,141 L243.3,144.3 L245.4,147.5 L247.5,150.6 L249.6,153.7 L251.8,156.7 L253.9,159.5 L256,162.1 L258.1,164.6 L260.3,166.9 L262.4,169 L264.5,170.9 L266.6,172.5 L268.8,174 L270.9,175.2 L273,176.2 L275.1,176.9 L277.3,177.5 L279.4,177.8 L281.5,178 L283.6,178 L285.8,177.8 L287.9,177.5 L290,177.1 L292.1,176.6 L294.3,176.1 L296.4,175.5 L298.5,174.9 L300.6,174.4 L302.8,173.9 L304.9,173.4 L307,173.1 L309.1,172.9 L311.3,172.8 L313.4,172.8 L315.5,173 L317.6,173.3 L319.8,173.8 L321.9,174.4 L324,175.2 L326.1,176.1 L328.3,177.1 L330.4,178.2 L332.5,179.3 L334.6,180.4 L336.8,181.4 L338.9,182.4 L341,183.3 L343.1,184 L345.3,184.5 L347.4,184.8 L349.5,184.8 L351.6,184.5 L353.8,184 L355.9,183.2 L358,182.2 L360.1,181 L362.3,179.9 L364.4,178.8 L366.5,178.2 L368.6,178.1 L370.8,179 L372.9,181.2 L375,185.4" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-linejoin="round"/><path d="M35,181.9 L37.8,181.8 L40.7,181.7 L43.5,181.6 L46.3,181.5 L49.2,181.4 L52,181.2 L54.8,181.1 L57.7,181 L60.5,180.8 L63.3,180.6 L66.2,180.5 L69,180.3 L71.8,180.1 L74.7,179.9 L77.5,179.7 L80.3,179.5 L83.2,179.2 L86,179 L88.8,178.7 L91.7,178.4 L94.5,178.1 L97.3,177.7 L100.2,177.4 L103,177 L105.8,176.6 L108.7,176.1 L111.5,175.7 L114.3,175.1 L117.2,174.6 L120,174 L122.8,173.3 L125.7,172.6 L128.5,171.8 L131.3,171 L134.2,170 L137,169 L139.8,167.9 L142.7,166.7 L145.5,165.3 L148.3,163.8 L151.2,162.2 L154,160.4 L156.8,158.4 L159.7,156.2 L162.5,153.8 L165.3,151.1 L168.2,148.2 L171,145 L173.8,141.5 L176.7,137.8 L179.5,133.8 L182.3,129.6 L185.2,125.3 L188,121 L190.8,116.8 L193.7,113 L196.5,109.7 L199.3,107.2 L202.2,105.6 L205,105 L207.8,105.6 L210.7,107.2 L213.5,109.7 L216.3,113 L219.2,116.8 L222,121 L224.8,125.3 L227.7,129.6 L230.5,133.8 L233.3,137.8 L236.2,141.5 L239,145 L241.8,148.2 L244.7,151.1 L247.5,153.8 L250.3,156.2 L253.2,158.4 L256,160.4 L258.8,162.2 L261.7,163.8 L264.5,165.3 L267.3,166.7 L270.2,167.9 L273,169 L275.8,170 L278.7,171 L281.5,171.8 L284.3,172.6 L287.2,173.3 L290,174 L292.8,174.6 L295.7,175.1 L298.5,175.7 L301.3,176.1 L304.2,176.6 L307,177 L309.8,177.4 L312.7,177.7 L315.5,178.1 L318.3,178.4 L321.2,178.7 L324,179 L326.8,179.2 L329.7,179.5 L332.5,179.7 L335.3,179.9 L338.2,180.1 L341,180.3 L343.8,180.5 L346.7,180.6 L349.5,180.8 L352.3,181 L355.2,181.1 L358,181.2 L360.8,181.4 L363.7,181.5 L366.5,181.6 L369.3,181.7 L372.2,181.8 L375,181.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="35" cy="181.9" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="69" cy="180.3" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="103" cy="177" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="137" cy="169" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="171" cy="145" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="205" cy="105" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="239" cy="145" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="273" cy="169" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="307" cy="177" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="341" cy="180.3" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="375" cy="181.9" r="3" fill="var(--fig-rouge, #dc2626)"/><text x="35" y="221" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−1</text><text x="375" y="221" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="212" y="102" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="66" y="30" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">points équidistants</text><text x="232" y="62" font-family="system-ui, sans-serif" font-size="15" fill="var(--fig-bleu, #2563eb)">f</text><text x="232" y="82" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">Tchebychev</text></svg>

Erreur maximale mesurée pour $n + 1$ points :

| Degré $n$ | Points équidistants | Points de Tchebychev |
|:---|:---|:---|
| $5$ | $0{,}43$ | $0{,}56$ |
| $10$ | $1{,}92$ | $0{,}11$ |
| $20$ | $59{,}8$ | $0{,}015$ |

:::methode Deux remèdes
• Interpoler aux points de Tchebychev (quatrième développement).
• Interpoler par morceaux, en bas degré. L'interpolation affine par morceaux, de pas $h$, a une erreur majorée par $\frac{h^2}{8}\|f''\|_\infty$.
:::`
      },
      {
        title: '9. Intégration numérique',
        content: r`On découpe $[a ; b]$ en $n$ intervalles de même longueur $h = \frac{b - a}{n}$ et on note $M_k = \sup_{[a ; b]} |f^{(k)}|$, $f$ étant supposée de classe $\mathcal{C}^k$.

:::definition Degré d'exactitude
C'est le plus grand $d$ tel que la formule soit exacte pour tout polynôme de degré au plus $d$.
:::

| Méthode composée | Degré d'exactitude | Erreur majorée par |
|:---|:---|:---|
| Rectangles à gauche ou à droite | $0$ | $\frac{(b-a)^2}{2n} M_1$ |
| Point milieu | $1$ | $\frac{(b-a)^3}{24n^2} M_2$ |
| Trapèzes | $1$ | $\frac{(b-a)^3}{12n^2} M_2$ |
| Simpson (milieux compris) | $3$ | $\frac{(b-a)^5}{2880n^4} M_4$ |

:::exemple Avec un seul intervalle
Pour $\int_0^1x^2\,dx = \frac13$ : les rectangles à gauche donnent $0$, le point milieu $\frac14$, les trapèzes $\frac12$, et Simpson $\frac16\big(0 + 4 \times \frac14 + 1\big) = \frac13$, valeur exacte.
:::

:::methode Accélération de Richardson-Romberg
Si $T_n = I + \frac{c}{n^2} + O\big(\frac{1}{n^4}\big)$, alors $\frac{4T_{2n} - T_n}{3} = I + O\big(\frac{1}{n^4}\big)$. Appliquée aux trapèzes, cette combinaison redonne exactement la formule de Simpson.
:::

:::theoreme Méthode de Monte-Carlo
Soit $f$ de carré intégrable sur $]0 ; 1[^d$ et $U_1, U_2, \dots$ des vecteurs indépendants de loi uniforme sur ce cube. Alors $I_n = \frac{1}{n}\sum_{i=1}^n f(U_i)$ est sans biais et converge presque sûrement vers $I = \int f$ (loi forte). Son écart type vaut $\frac{\sigma}{\sqrt n}$, avec $\sigma^2 = \operatorname{Var}(f(U_1))$.
:::

Le théorème central limite donne un intervalle de confiance. La vitesse $\frac{1}{\sqrt n}$ est lente, mais son exposant ne dépend pas de la dimension $d$.

:::question À erreur égale, combien de fois plus d'intervalles faut-il pour diviser l'erreur des trapèzes par $100$ ? et celle de Simpson par $10\,000$ ?
Dans les deux cas, $10$ fois plus : l'erreur est en $\frac{1}{n^2}$ pour les trapèzes et en $\frac{1}{n^4}$ pour Simpson.
:::`
      },
      {
        title: r`10. Équations différentielles : schéma d'Euler explicite`,
        content: r`Soit $y' = f(t, y)$, $y(0) = y^0$ sur $[0 ; T]$, avec $f$ continue et $L$-lipschitzienne en $y$ ($L > 0$). On pose $h = \frac{T}{N}$ et $t_n = nh$.

:::definition Schéma d'Euler explicite
$$y_{n+1} = y_n + hf(t_n, y_n).$$
:::

:::exemple
Pour $y' = y$, $y(0) = 1$ et $T = 1$ : $y_N = \big(1 + \frac1N\big)^N \to e$. Avec $N = 10$, $y_{10} \approx 2{,}594$, soit une erreur de $0{,}125$ environ.
:::

:::definition Consistance et stabilité
• **Erreur de consistance** : $\varepsilon_n = y(t_{n+1}) - y(t_n) - hf(t_n, y(t_n))$. Le schéma est **consistant** si $\sum_n |\varepsilon_n| \to 0$ quand $h \to 0$.
• Le schéma est **stable** s'il existe $C$, indépendant de $h$, tel que $z_{n+1} = z_n + hf(t_n, z_n) + \eta_n$ entraîne $\max_n |y_n - z_n| \leq C\big(|y_0 - z_0| + \sum_n |\eta_n|\big)$.
:::

:::theoreme Convergence du schéma d'Euler
• Si $y$ est de classe $\mathcal{C}^2$, $|\varepsilon_n| \leq \frac{h^2}{2}M_2$ avec $M_2 = \sup|y''|$ : le schéma est consistant.
• Il est stable, avec $C = e^{LT}$.
• Consistance et stabilité entraînent $\max_n |y(t_n) - y_n| \to 0$ si $y_0 \to y^0$. Pour $y_0 = y^0$,
$$\max_{0 \leq n \leq N} |y(t_n) - y_n| \leq \frac{e^{LT} - 1}{L}\, \frac{M_2}{2}\, h : \text{ le schéma est d'ordre } 1.$$
:::

:::contre-exemple Un pas trop grand
Pour $y' = -\lambda y$ avec $\lambda > 0$, $y_n = (1 - \lambda h)^n y_0$ tend vers $0$ si et seulement si $h < \frac{2}{\lambda}$ (pour $y_0 \neq 0$). Avec $\lambda = 100$ et $h = 0{,}03$, $y_n = (-2)^ny_0$ explose, alors que la solution tend vers $0$.
:::

Le schéma implicite $y_{n+1} = y_n + hf(t_{n+1}, y_{n+1})$ donne ici $y_n = (1 + \lambda h)^{-n}y_0$, qui tend vers $0$ pour tout $h > 0$.

:::remarque À l'interne
Le programme cite la méthode d'Euler, mais pas les notions de consistance et de stabilité.
:::`
      },
      {
        title: '11. Écrire un algorithme : récursivité, preuve, coût',
        content: r`:::definition Fonction récursive
Une fonction est **récursive** si elle s'appelle elle-même. Elle comporte un ou plusieurs **cas de base**, traités directement, et des appels sur des données plus petites.
:::

:::methode Trois questions pour chaque algorithme
**1. Termine-t-il ?** On exhibe une quantité entière positive qui décroît strictement à chaque appel ou à chaque tour de boucle.
**2. Est-il correct ?** On raisonne par récurrence pour une fonction récursive, avec un **invariant** pour une boucle.
**3. Combien coûte-t-il ?** On écrit une relation de récurrence sur le nombre d'opérations.
:::

**Exemple : l'exponentiation rapide.** Elle repose sur $a^{2m} = (a^m)^2$ et $a^{2m+1} = a \times (a^m)^2$.` + PY(
          'def puissance(a, n):',
          '    """a puissance n, pour n entier naturel."""',
          '    if n == 0:',
          '        return 1',
          '    b = puissance(a, n // 2)',
          '    return b * b if n % 2 == 0 else a * b * b',
          '',
          'print(puissance(3, 13), 3 ** 13)   # 1594323 1594323') + r`:::demonstration des trois points
1. **Terminaison.** Pour $n \geq 1$, $\lfloor n/2\rfloor < n$ : l'argument décroît strictement et reste un entier naturel. On atteint $0$.
2. **Correction.** Récurrence forte sur $n$. Si $b = a^m$ avec $m = \lfloor n/2\rfloor$, la fonction renvoie $a^{2m} = a^n$ si $n$ est pair, et $a^{2m+1} = a^n$ sinon.
3. **Coût.** Le nombre $M(n)$ de multiplications vérifie $M(0) = 0$ et $M(n) \leq M(\lfloor n/2\rfloor) + 2$. Donc $M(n) \leq 2(\lfloor\log_2 n\rfloor + 1)$, au lieu de $n$ environ pour le calcul direct.
:::

:::contre-exemple Une récursivité ruineuse
Calculer les nombres de Fibonacci avec $F_n = F_{n-1} + F_{n-2}$ par deux appels récursifs est correct, mais les mêmes valeurs sont recalculées sans cesse : le calcul de $F_{30}$ demande $2\,692\,537$ appels. Une boucle qui garde les deux dernières valeurs n'a besoin que de $29$ additions.
:::

:::exemple Autres algorithmes récursifs à connaître
• **Euclide** : $\operatorname{pgcd}(a, b) = \operatorname{pgcd}(b, a \bmod b)$ si $b \neq 0$, et $\operatorname{pgcd}(a, 0) = a$. Le second argument décroît strictement.
• **Dichotomie** : on recommence sur la moitié d'intervalle où la fonction change de signe.
• **Tours de Hanoï** : $u_n = 2u_{n-1} + 1$ et $u_0 = 0$ donnent $u_n = 2^n - 1$ mouvements.
:::

:::question On appelle la fonction ci-dessus avec $n = 1000$. Combien d'appels en tout, cas de base compris ?
Les valeurs successives de $n$ sont $1000, 500, 250, 125, 62, 31, 15, 7, 3, 1, 0$ : $11$ appels.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Étudier la convergence d'une méthode itérative`,
        example: r`$A = \begin{pmatrix} 4 & -1 & 0 \\ -1 & 4 & -1 \\ 0 & -1 & 4 \end{pmatrix}$ et $b = (3 ; 2 ; 3)$, de solution $x = (1 ; 1 ; 1)$.`,
        steps: [
          r`**1. Condition suffisante.** $A$ est à diagonale strictement dominante ($4 > 1$, $4 > 2$, $4 > 1$) : Jacobi et Gauss-Seidel convergent pour tout $x_0$.`,
          r`**2. Matrice de Jacobi.** $B_J = I_3 - D^{-1}A = \frac{1}{4}\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$. Son polynôme caractéristique est $X^3 - \frac{1}{8}X$ : les valeurs propres sont $0$ et $\pm\frac{\sqrt 2}{4}$, donc $\rho(B_J) = \frac{\sqrt 2}{4} \approx 0{,}354$. La majoration par la norme infinie donnait seulement $\frac{1}{2}$.`,
          r`**3. Matrice de Gauss-Seidel.** On résout $(D - E)B = F$ colonne par colonne : $B_{GS} = \begin{pmatrix} 0 & 1/4 & 0 \\ 0 & 1/16 & 1/4 \\ 0 & 1/64 & 1/16 \end{pmatrix}$. Le bloc $2 \times 2$ inférieur a pour trace $\frac{1}{8}$ et pour déterminant $\frac{1}{256} - \frac{1}{256} = 0$, donc $\rho(B_{GS}) = \frac{1}{8} = \rho(B_J)^2$ : la matrice est tridiagonale.`,
          r`**4. Premiers itérés depuis $x_0 = 0$.** Jacobi : $\big(\frac{3}{4} ; \frac{1}{2} ; \frac{3}{4}\big)$ puis $\big(\frac{7}{8} ; \frac{7}{8} ; \frac{7}{8}\big)$. Gauss-Seidel : $\big(\frac{3}{4} ; \frac{11}{16} ; \frac{59}{64}\big)$.`,
          r`**5. Vitesse.** Pour une erreur inférieure à $10^{-6}$ en norme infinie, il faut $14$ itérations de Jacobi et $8$ de Gauss-Seidel. C'est cohérent avec $\ln(10^{-6})/\ln \rho$, qui vaut environ $13{,}3$ et $6{,}6$ : l'estimation est asymptotique.`
        ]
      },
      {
        title: r`Méthode : Appliquer la méthode de Newton et certifier l'erreur`,
        example: r`Calculer $\sqrt 3$, zéro de $f(x) = x^2 - 3$, à partir de $x_0 = 2$.`,
        steps: [
          r`**1. Hypothèses.** $f$ est $\mathcal{C}^2$, strictement croissante et convexe sur $[1 ; 2]$, avec $f(1) < 0 < f(2)$. En partant à droite du zéro, la suite est décroissante et converge vers $\sqrt 3$.`,
          r`**2. Itérations.** $x_{k+1} = \frac{1}{2}\big(x_k + \frac{3}{x_k}\big)$ donne $x_1 = \frac{7}{4}$, $x_2 = \frac{97}{56}$, $x_3 = \frac{18817}{10864}$.`,
          r`**3. Erreur exacte.** On a $x_{k+1} - \sqrt 3 = \dfrac{(x_k - \sqrt 3)^2}{2x_k}$. Comme $x_k \geq \sqrt 3$, on obtient $0 \leq x_{k+1} - \sqrt 3 \leq \dfrac{(x_k - \sqrt 3)^2}{2\sqrt 3}$.`,
          r`**4. Certification sans connaître la limite.** Comme $f(x_k) = (x_k - \sqrt 3)(x_k + \sqrt 3)$ et $x_k + \sqrt 3 \geq 3$, on a $0 \leq x_k - \sqrt 3 \leq \frac{f(x_k)}{3}$. Pour $x_2 = \frac{97}{56}$, $f(x_2) = \frac{97^2 - 3 \times 56^2}{56^2} = \frac{1}{3136}$ : l'erreur est au plus $1{,}07 \times 10^{-4}$.`,
          r`**5. Observation.** Les erreurs successives sont environ $2{,}7 \times 10^{-1}$, $1{,}8 \times 10^{-2}$, $9{,}2 \times 10^{-5}$ et $2{,}4 \times 10^{-9}$ : le nombre de décimales exactes double à peu près à chaque étape.`
        ]
      },
      {
        title: r`Méthode : Choisir le nombre de points d'une formule de quadrature`,
        example: r`Calculer $I = \displaystyle\int_0^1 e^{-x^2}\,dx$ avec une erreur garantie inférieure à $10^{-4}$.`,
        steps: [
          r`**1. Dérivée seconde.** $f''(x) = (4x^2 - 2)e^{-x^2}$. Sur $[0 ; 1]$, $|4x^2 - 2| \leq 2$ et $e^{-x^2} \leq 1$, donc $M_2 \leq 2$.`,
          r`**2. Trapèzes.** L'erreur est au plus $\frac{2}{12n^2} = \frac{1}{6n^2}$. La condition $\frac{1}{6n^2} \leq 10^{-4}$ équivaut à $n^2 \geq 1666{,}7$, soit $n \geq 41$.`,
          r`**3. Simpson.** $f^{(4)}(x) = (16x^4 - 48x^2 + 12)e^{-x^2}$. Avec $u = x^2 \in [0 ; 1]$, $16u^2 - 48u + 12$ décroît de $12$ à $-20$. Pour affiner, on pose $v(u) = (16u^2 - 48u + 12)e^{-u}$, de dérivée $(-16u^2 + 80u - 60)e^{-u}$, qui s'annule sur $[0 ; 1]$ en $u = \frac{5 - \sqrt{10}}{2} \approx 0{,}919$ : le minimum de $v$ y vaut environ $-7{,}4$. Donc $M_4 = 12$.`,
          r`**4. Conclusion pour Simpson.** $\frac{12}{2880n^4} \leq 10^{-4}$ équivaut à $n^4 \geq 41{,}7$ : $n = 3$ suffit, soit $7$ évaluations de $f$ au lieu de $42$.`,
          r`**5. Contrôle numérique.** $I \approx 0{,}746824$. L'erreur réelle est d'environ $3{,}6 \times 10^{-5}$ pour les trapèzes avec $n = 41$ et $6{,}3 \times 10^{-6}$ pour Simpson avec $n = 3$ : les majorations sont respectées, avec une marge.`
        ]
      }
    ],
    developments: [
      {
        title: 'Diagonale strictement dominante : convergence des méthodes de Jacobi et de Gauss-Seidel',
        lessons: agregLecons([153, 162, 205, 208, 226], [113, 225, 226, 227, 314]),
        statement: r`Soit $K = \mathbb{R}$ ou $\mathbb{C}$, $A \in \mathcal{M}_n(K)$ à diagonale strictement dominante : pour tout $i$, $|a_{ii}| > \sum_{j \neq i} |a_{ij}|$. On pose $\theta = \max_i \frac{1}{|a_{ii}|}\sum_{j \neq i} |a_{ij}|$, de sorte que $\theta < 1$.
• $A$ est inversible.
• Pour tout $b \in K^n$ et tout $x_0 \in K^n$, les suites de Jacobi et de Gauss-Seidel sont bien définies et convergent vers la solution $x$ de $Ax = b$, avec $\|x_k - x\|_\infty \leq \theta^k \|x_0 - x\|_\infty$.
• On dispose de l'estimation calculable $\|x_k - x\|_\infty \leq \dfrac{\theta}{1 - \theta}\|x_k - x_{k-1}\|_\infty$ pour $k \geq 1$.`,
        proof: r`:::idee
Chaque méthode est l'itération d'une application affine dont le point fixe est la solution. L'hypothèse sur la diagonale en fait une contraction pour la norme infinie : on le vérifie ligne par ligne.
:::

**Étape 1 : $A$ est inversible.** Soit $y \in K^n$ tel que $Ay = 0$ et $y \neq 0$. Choisissons $i$ tel que $|y_i| = \|y\|_\infty > 0$. La $i$-ième ligne donne $a_{ii}y_i = -\sum_{j \neq i} a_{ij}y_j$, d'où
$$|a_{ii}|\,|y_i| \leq \sum_{j \neq i} |a_{ij}|\,|y_j| \leq |y_i| \sum_{j \neq i} |a_{ij}|.$$
En divisant par $|y_i|$, on contredit l'hypothèse. Donc $\ker A = \{0\}$. De plus, tous les $a_{ii}$ sont non nuls : les deux méthodes ont un sens.

**Étape 2 : la méthode de Jacobi.** Elle s'écrit $x_{k+1} = \varphi(x_k)$ avec
$$\varphi(y)_i = \frac{1}{a_{ii}}\Big(b_i - \sum_{j \neq i} a_{ij}y_j\Big).$$
On a $\varphi(y) = y$ si et seulement si $Ay = b$. Pour $y, z \in K^n$ et tout $i$,
$$|\varphi(y)_i - \varphi(z)_i| \leq \frac{1}{|a_{ii}|}\sum_{j \neq i}|a_{ij}|\,|y_j - z_j| \leq \theta \|y - z\|_\infty.$$
Donc $\varphi$ est $\theta$-lipschitzienne pour $\|\cdot\|_\infty$.

**Étape 3 : la méthode de Gauss-Seidel.** Elle s'écrit $x_{k+1} = \psi(x_k)$, où $u = \psi(y)$ est défini composante après composante, pour $i = 1, \dots, n$, par
$$u_i = \frac{1}{a_{ii}}\Big(b_i - \sum_{j < i} a_{ij}u_j - \sum_{j > i} a_{ij}y_j\Big).$$
Là encore, $\psi(y) = y$ si et seulement si $Ay = b$. Soit $y, z \in K^n$, $u = \psi(y)$, $v = \psi(z)$ et $\delta = \|y - z\|_\infty$. Montrons par récurrence forte sur $i$ que $|u_i - v_i| \leq \theta\delta$. Supposons-le pour tous les indices $j < i$ ; alors $|u_j - v_j| \leq \theta\delta \leq \delta$ pour ces indices, et
$$|u_i - v_i| \leq \frac{1}{|a_{ii}|}\Big(\sum_{j < i}|a_{ij}|\,\delta + \sum_{j > i}|a_{ij}|\,\delta\Big) \leq \theta\delta.$$
Pour $i = 1$, la première somme est vide et l'argument s'applique. Donc $\psi$ est aussi $\theta$-lipschitzienne.

**Étape 4 : conclusion.** D'après l'étape 1, il existe un unique $x$ tel que $Ax = b$ : c'est l'unique point fixe de $\varphi$ et de $\psi$. Pour chacune des deux méthodes, $\|x_{k+1} - x\|_\infty \leq \theta\|x_k - x\|_\infty$, d'où la majoration par récurrence, et la convergence puisque $0 \leq \theta < 1$. Enfin, pour $k \geq 1$,
$$\|x_k - x\|_\infty \leq \theta\|x_{k-1} - x\|_\infty \leq \theta\big(\|x_{k-1} - x_k\|_\infty + \|x_k - x\|_\infty\big),$$
et on isole $\|x_k - x\|_\infty$, car $1 - \theta > 0$. $\blacksquare$

**Complément (externe) : localisation des valeurs propres.** Soit $\lambda \in \mathbb{C}$ une valeur propre de $C \in \mathcal{M}_n(\mathbb{C})$. La matrice $C - \lambda I_n$ n'est pas inversible, donc n'est pas à diagonale strictement dominante d'après l'étape 1 : il existe $i$ tel que $|c_{ii} - \lambda| \leq \sum_{j \neq i}|c_{ij}|$. C'est le théorème de Gershgorin. Appliqué à la matrice de Jacobi $B_J = I_n - D^{-1}A$, dont la diagonale est nulle, il redonne $\rho(B_J) \leq \theta$.`,
        tips: [
          r`Variante pour une leçon sur les points fixes ou les espaces complets : pour chaque $b$, le théorème de Picard appliqué à $\varphi$ donne un unique point fixe, donc une unique solution de $Ay = b$. On retrouve ainsi l'inversibilité de $A$ sans l'étape 1.`,
          r`Le point délicat est la récurrence de l'étape 3 : dire explicitement que l'on utilise $\theta\delta \leq \delta$.`,
          r`Être prêt à dire ce qui se passe avec une inégalité large : $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$ n'est pas inversible.`,
          r`Le jury peut demander si l'hypothèse est nécessaire : non, il suffit et il faut que $\rho(M^{-1}N) < 1$. Avoir un exemple, comme $\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, où la matrice de Jacobi est nilpotente.`
        ]
      },
      {
        title: r`Méthode de la puissance et quotient de Rayleigh pour une matrice symétrique`,
        lessons: agregLecons([153, 157, 226], [117, 120, 226, 318, 321]),
        statement: r`Soit $n \geq 2$ et $A \in \mathcal{M}_n(\mathbb{R})$ symétrique, de valeurs propres $\lambda_1, \dots, \lambda_n$ (avec multiplicité) telles que $|\lambda_1| > |\lambda_2| \geq \cdots \geq |\lambda_n|$. Soit $e_1$ un vecteur propre unitaire associé à $\lambda_1$, et $x_0$ un vecteur unitaire **non orthogonal** à $e_1$. On pose, pour la norme euclidienne,
$$x_{k+1} = \frac{Ax_k}{\|Ax_k\|}, \qquad \mu_k = \langle Ax_k, x_k\rangle.$$
La suite est bien définie. En notant $\theta_k \in [0 ; \frac{\pi}{2}[$ l'angle entre $x_k$ et la droite $\mathbb{R}e_1$, on a
$$\tan\theta_k \leq \left|\frac{\lambda_2}{\lambda_1}\right|^k \tan\theta_0, \qquad |\mu_k - \lambda_1| \leq 2|\lambda_1| \left|\frac{\lambda_2}{\lambda_1}\right|^{2k} \tan^2\theta_0.$$
De plus, la suite $\big((\operatorname{sgn}\lambda_1)^k x_k\big)$ converge vers $e_1$ ou vers $-e_1$.`,
        proof: r`:::idee
Dans une base de vecteurs propres, appliquer $A$ multiplie chaque composante par sa valeur propre. La composante sur $e_1$ finit par dominer toutes les autres. La base étant orthonormée, on mesure exactement l'écart avec l'angle $\theta_k$.
:::

Comme $|\lambda_1| > |\lambda_2| \geq 0$, on a $\lambda_1 \neq 0$. D'après le théorème spectral, on complète $e_1$ en une base orthonormée $(e_1, \dots, e_n)$ de vecteurs propres, avec $Ae_i = \lambda_ie_i$. On écrit $x_0 = \sum_i c_ie_i$, avec $c_1 = \langle x_0, e_1\rangle \neq 0$.

**Étape 1 : la suite est bien définie.** Pour tout $k$,
$$A^kx_0 = \sum_{i=1}^n \lambda_i^k c_i e_i,$$
dont la composante sur $e_1$, $\lambda_1^kc_1$, n'est pas nulle. Donc $A^kx_0 \neq 0$. Montrons par récurrence que $x_k$ est défini et vaut $\frac{A^kx_0}{\|A^kx_0\|}$. C'est vrai pour $k = 0$. Si c'est vrai au rang $k$, alors $Ax_k = \frac{A^{k+1}x_0}{\|A^kx_0\|} \neq 0$, et en normalisant on obtient le résultat au rang $k + 1$.

**Étape 2 : convergence de la direction.** L'angle $\theta_k$ est défini par $\cos\theta_k = |\langle x_k, e_1\rangle| > 0$, et $\sin^2\theta_k = 1 - \cos^2\theta_k = \sum_{i \geq 2}\langle x_k, e_i\rangle^2$. Par homogénéité, on peut remplacer $x_k$ par $A^kx_0$ dans le quotient :
$$\tan^2\theta_k = \frac{\sum_{i \geq 2}\lambda_i^{2k}c_i^2}{\lambda_1^{2k}c_1^2} \leq \left(\frac{\lambda_2}{\lambda_1}\right)^{2k} \frac{\sum_{i \geq 2}c_i^2}{c_1^2} = \left(\frac{\lambda_2}{\lambda_1}\right)^{2k}\tan^2\theta_0.$$

**Étape 3 : convergence des quotients de Rayleigh.** Notons $\xi_i = \langle x_k, e_i\rangle$. Alors $\mu_k = \sum_i \lambda_i\xi_i^2$ et $\sum_i \xi_i^2 = 1$, donc
$$|\mu_k - \lambda_1| = \Big|\sum_{i \geq 2}(\lambda_i - \lambda_1)\xi_i^2\Big| \leq 2|\lambda_1|\sum_{i \geq 2}\xi_i^2 = 2|\lambda_1|\sin^2\theta_k \leq 2|\lambda_1|\tan^2\theta_k.$$
L'étape 2 donne la majoration annoncée. L'erreur sur la valeur propre est de l'ordre du **carré** de l'erreur sur le vecteur.

**Étape 4 : convergence des vecteurs.** Soit $\varepsilon = \operatorname{sgn}\lambda_1$ et $s = \operatorname{sgn} c_1$. La composante de $x_k$ sur $e_1$ a le signe de $\lambda_1^kc_1$, donc vaut $\varepsilon^ks\cos\theta_k$. Ainsi $\varepsilon^kx_k = s\cos\theta_k\,e_1 + r_k$, avec $r_k$ orthogonal à $e_1$ et $\|r_k\| = \sin\theta_k$. Comme $\theta_k \to 0$, $\varepsilon^kx_k \to se_1$. $\blacksquare$

**Exemple.** Pour $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$, de valeurs propres $4$, $2$ et $1$, et $x_0 = (1 ; 0 ; 0)$, on trouve $\mu_0 = 2$, $\mu_1 = 3$, $\mu_2 \approx 3{,}667$, $\mu_3 \approx 3{,}909$, $\mu_4 \approx 3{,}977$ : l'écart à $4$ est à peu près divisé par $4 = \big(\frac{\lambda_1}{\lambda_2}\big)^2$ à chaque étape.`,
        tips: [
          r`En pratique, on tire $x_0$ au hasard : l'hyperplan $e_1^\perp$ est de mesure nulle, et les erreurs d'arrondi font apparaître une composante sur $e_1$.`,
          r`Savoir adapter la preuve à une matrice diagonalisable quelconque : on factorise $\lambda_1^k$, et l'erreur sur la valeur propre n'est plus que d'ordre $|\lambda_2/\lambda_1|^k$ en général.`,
          r`Question naturelle : que se passe-t-il si $\lambda_2 = -\lambda_1$ ? Avec $A = \operatorname{diag}(1, -1)$ et $x_0 = \frac{1}{\sqrt 2}(1 ; 1)$, la suite alterne entre deux vecteurs et ne converge pas.`
        ]
      },
      {
        title: r`Méthode de Newton : convergence quadratique locale et cas convexe`,
        lessons: agregLecons([218, 223, 226, 229], [201, 204, 209, 219, 402, 407, 430]),
        statement: r`Soit $c < d$ et $f : [c ; d] \to \mathbb{R}$ de classe $\mathcal{C}^2$ telle que $f(c) < 0 < f(d)$ et $f' > 0$ sur $[c ; d]$. Alors $f$ a un unique zéro $a \in\, ]c ; d[$. On pose $F(x) = x - \frac{f(x)}{f'(x)}$ et $C = \frac{\max |f''|}{2\min f'}$.
• **Convergence locale.** Il existe $\eta > 0$ tel que, pour $x_0 \in [a - \eta, a + \eta]$, la suite $x_{k+1} = F(x_k)$ reste dans cet intervalle, converge vers $a$ et vérifie $|x_{k+1} - a| \leq C|x_k - a|^2$. Par conséquent, $C|x_k - a| \leq (C|x_0 - a|)^{2^k}$.
• **Cas convexe.** Si de plus $f'' > 0$ sur $[c ; d]$, alors pour tout $x_0 \in\, ]a ; d]$, la suite est strictement décroissante, converge vers $a$, et
$$x_{k+1} - a \sim \frac{f''(a)}{2f'(a)}(x_k - a)^2.$$`,
        proof: r`:::idee
On remplace la courbe par sa tangente ; l'erreur commise est celle de la formule de Taylor à l'ordre $2$. Elle est donc proportionnelle au carré de la distance au zéro.
:::

**Existence et unicité du zéro.** $f$ est continue et change de signe : elle s'annule sur $]c ; d[$ d'après le théorème des valeurs intermédiaires. Elle est strictement croissante, donc ce zéro est unique. Comme $f'$ est continue et strictement positive sur le segment $[c ; d]$, elle y admet un minimum strictement positif, et $C$ est bien défini.

**Étape 1 : formule d'erreur.** Soit $x \in [c ; d]$. La formule de Taylor-Lagrange entre $x$ et $a$ fournit $z_x$ entre $a$ et $x$ tel que
$$0 = f(a) = f(x) + (a - x)f'(x) + \frac{(a - x)^2}{2}f''(z_x).$$
En divisant par $f'(x) \neq 0$, on obtient
$$F(x) - a = x - a - \frac{f(x)}{f'(x)} = \frac{f''(z_x)}{2f'(x)}(x - a)^2. \qquad (\star)$$
En particulier, $|F(x) - a| \leq C|x - a|^2$ pour tout $x \in [c ; d]$.

**Étape 2 : convergence locale.** Choisissons $\eta > 0$ tel que $[a - \eta, a + \eta] \subset [c ; d]$ et $C\eta < 1$. Si $|x - a| \leq \eta$, alors $|F(x) - a| \leq (C\eta)|x - a| \leq \eta$ : l'intervalle est stable par $F$. Pour $x_0$ dans cet intervalle, la suite est donc définie, et $|x_k - a| \leq (C\eta)^k|x_0 - a| \to 0$. La majoration $|x_{k+1} - a| \leq C|x_k - a|^2$ s'écrit $C|x_{k+1} - a| \leq (C|x_k - a|)^2$, d'où par récurrence $C|x_k - a| \leq (C|x_0 - a|)^{2^k}$.

**Étape 3 : cas convexe.** Supposons $f'' > 0$ et soit $x \in\, ]a ; d]$. Comme $f$ est strictement croissante, $f(x) > 0$, donc $F(x) < x$. D'après $(\star)$, $F(x) - a > 0$. Ainsi
$$a < F(x) < x.$$
L'intervalle $]a ; d]$ est donc stable par $F$, et la suite $(x_k)$ est strictement décroissante et minorée par $a$. Elle converge vers un réel $\ell \in [a ; d]$. Comme $F$ est continue, $F(\ell) = \ell$, c'est-à-dire $f(\ell) = 0$ et $\ell = a$.

Enfin, $x_k \neq a$ pour tout $k$, et $(\star)$ donne
$$\frac{x_{k+1} - a}{(x_k - a)^2} = \frac{f''(z_{x_k})}{2f'(x_k)} \xrightarrow[k \to +\infty]{} \frac{f''(a)}{2f'(a)},$$
car $z_{x_k}$ est compris entre $a$ et $x_k$, donc tend vers $a$, et $f'$, $f''$ sont continues. Cette limite n'est pas nulle : c'est l'équivalent annoncé. $\blacksquare$

**Application : racine carrée.** Pour $y > 0$ et $f(x) = x^2 - y$, on a $x_{k+1} = \frac{1}{2}\big(x_k + \frac{y}{x_k}\big)$. Les identités $x_{k+1} \pm \sqrt y = \frac{(x_k \pm \sqrt y)^2}{2x_k}$ donnent la formule exacte
$$\frac{x_k - \sqrt y}{x_k + \sqrt y} = \left(\frac{x_0 - \sqrt y}{x_0 + \sqrt y}\right)^{2^k}.$$
Pour $y = 2$ et $x_0 = 2$, le rapport initial vaut environ $0{,}172$ : après $4$ itérations, il est inférieur à $10^{-12}$.`,
        tips: [
          r`Faire un dessin au tableau dans le cas convexe : tangente, position relative, monotonie.`,
          r`Le jury peut demander ce qui change si $f'(a) = 0$ : pour $f(x) = x^m$ avec $m \geq 2$, $F(x) = \big(1 - \frac{1}{m}\big)x$, et la convergence n'est plus que linéaire.`,
          r`En dimension $n$, la même preuve fonctionne avec la formule de Taylor avec reste intégral ; il faut $dF(a)$ inversible.`
        ]
      },
      {
        title: r`Interpolation de Lagrange : erreur et choix optimal des points de Tchebychev`,
        lessons: agregLecons([209], [207, 412, 413, 434]),
        statement: r`Soit $n \in \mathbb{N}$, $f : [-1 ; 1] \to \mathbb{R}$ de classe $\mathcal{C}^{n+1}$, $x_0, \dots, x_n$ des points distincts de $[-1 ; 1]$, $P$ le polynôme d'interpolation de $f$ en ces points et $\omega = \prod_{i=0}^n (X - x_i)$.
• Pour tout $x \in [-1 ; 1]$, il existe $\xi \in\, ]-1 ; 1[$ tel que $f(x) - P(x) = \dfrac{f^{(n+1)}(\xi)}{(n+1)!}\,\omega(x)$.
• Pour tout polynôme $Q$ **unitaire** de degré $n + 1$, $\sup_{[-1 ; 1]}|Q| \geq 2^{-n}$, avec égalité pour $Q = \prod_{k=0}^n (X - t_k)$, où $t_k = \cos\frac{(2k+1)\pi}{2n + 2}$.
• Avec les points $t_0, \dots, t_n$, on a donc $\|f - P\|_\infty \leq \dfrac{\|f^{(n+1)}\|_\infty}{2^n (n+1)!}$.`,
        proof: r`:::idee
Le théorème de Rolle, itéré, donne la formule d'erreur : le choix des points n'y intervient que par $\omega$. On cherche donc le polynôme unitaire de plus petite norme sur $[-1 ; 1]$. C'est, à un facteur près, le polynôme de Tchebychev, car il atteint ses extrema en alternant de signe.
:::

**Étape 1 : formule d'erreur.** Si $x$ est l'un des $x_i$, les deux membres sont nuls pour tout $\xi$. Sinon $\omega(x) \neq 0$ ; posons $\lambda = \frac{f(x) - P(x)}{\omega(x)}$ et
$$\varphi(t) = f(t) - P(t) - \lambda\,\omega(t), \qquad t \in [-1 ; 1].$$
La fonction $\varphi$ est de classe $\mathcal{C}^{n+1}$ et s'annule en $x_0, \dots, x_n$ et en $x$, soit en $n + 2$ points distincts. Le théorème de Rolle, appliqué entre deux zéros consécutifs, montre que $\varphi'$ s'annule en au moins $n + 1$ points distincts de $]-1 ; 1[$. En itérant, $\varphi^{(n+1)}$ s'annule en au moins un point $\xi \in\, ]-1 ; 1[$. Or $\deg P \leq n$ et $\omega$ est unitaire de degré $n + 1$, donc
$$0 = \varphi^{(n+1)}(\xi) = f^{(n+1)}(\xi) - \lambda\,(n + 1)!,$$
ce qui donne la formule.

**Étape 2 : polynômes de Tchebychev.** On définit $T_0 = 1$, $T_1 = X$ et $T_{m+1} = 2XT_m - T_{m-1}$. Par récurrence, $\deg T_m = m$ et, pour $m \geq 1$, le coefficient dominant de $T_m$ est $2^{m-1}$. La formule $\cos((m+1)\theta) + \cos((m-1)\theta) = 2\cos\theta\cos(m\theta)$ donne, par récurrence encore, $T_m(\cos\theta) = \cos(m\theta)$ pour tout $\theta \in \mathbb{R}$.

Posons $\widetilde T = 2^{-n}T_{n+1}$ : c'est un polynôme unitaire de degré $n + 1$. Tout $x \in [-1 ; 1]$ s'écrit $\cos\theta$, donc $|\widetilde T(x)| \leq 2^{-n}$. De plus :
• pour $k = 0, \dots, n$, $T_{n+1}(t_k) = \cos\frac{(2k+1)\pi}{2} = 0$, et les $t_k$ sont $n + 1$ réels distincts car $\cos$ est injective sur $[0 ; \pi]$, donc $\widetilde T = \prod_{k=0}^n (X - t_k)$ ;
• en $y_k = \cos\frac{k\pi}{n+1}$, pour $k = 0, \dots, n + 1$, on a $\widetilde T(y_k) = (-1)^k2^{-n}$.
En particulier $\sup_{[-1 ; 1]}|\widetilde T| = 2^{-n}$.

**Étape 3 : optimalité.** Supposons qu'il existe $Q$ unitaire de degré $n + 1$ tel que $\sup_{[-1 ; 1]}|Q| < 2^{-n}$. Le polynôme $R = \widetilde T - Q$ est de degré au plus $n$, car les termes dominants se compensent. Pour chaque $k \in \{0, \dots, n + 1\}$,
$$R(y_k) = (-1)^k2^{-n} - Q(y_k) \quad \text{a le signe strict de } (-1)^k.$$
Les $n + 2$ points $y_0 > y_1 > \cdots > y_{n+1}$ donnent donc $n + 1$ changements de signe. D'après le théorème des valeurs intermédiaires, $R$ a au moins $n + 1$ racines distinctes, donc $R = 0$. C'est absurde, car $R(y_0) > 0$.

**Étape 4 : conclusion.** Pour les points $t_k$, $\omega = \widetilde T$, donc $\|\omega\|_\infty = 2^{-n}$, et l'étape 1 donne la majoration annoncée. $\blacksquare$

**Conséquence.** Si $f$ est de classe $\mathcal{C}^\infty$ et s'il existe $c, \rho > 0$ tels que $\|f^{(m)}\|_\infty \leq c\,\rho^m$ pour tout $m$ (c'est le cas de $\exp$, $\cos$ et $\sin$), alors les polynômes d'interpolation aux points de Tchebychev convergent uniformément vers $f$ sur $[-1 ; 1]$. Pour $f = \exp$ et $n = 5$, l'erreur est au plus $\frac{e}{32 \times 720} \approx 1{,}2 \times 10^{-4}$.`,
        tips: [
          r`Sur $[a ; b]$, on se ramène à $[-1 ; 1]$ par une application affine : le minimum devient $2\big(\frac{b - a}{4}\big)^{n+1}$.`,
          r`Bien distinguer deux problèmes : choisir les meilleurs points pour toutes les fonctions à la fois, et trouver la meilleure approximation polynomiale d'une fonction donnée.`,
          r`Avoir en tête le contre-exemple de Runge : l'erreur contient $\|f^{(n+1)}\|_\infty$, qui peut croître plus vite que $2^n(n+1)!$.`
        ]
      },
      {
        title: 'Méthode des trapèzes : erreur exacte, équivalent et accélération',
        lessons: agregLecons([224, 236], [204, 214, 416]),
        statement: r`Soit $f : [a ; b] \to \mathbb{R}$ de classe $\mathcal{C}^2$ et $I = \int_a^b f(x)\,dx$. Pour $n \geq 1$, on pose $h = \frac{b - a}{n}$, $x_k = a + kh$ et
$$T_n = h\left(\frac{f(a) + f(b)}{2} + \sum_{k = 1}^{n - 1} f(x_k)\right).$$

(a) Il existe $\xi \in [a ; b]$ tel que $I - T_n = -\dfrac{(b - a)^3}{12n^2}\,f''(\xi)$.

(b) On a $\displaystyle\lim_{n \to +\infty} n^2(I - T_n) = -\frac{(b - a)^2}{12}\big(f'(b) - f'(a)\big)$.

(c) La suite $R_n = \dfrac{4T_{2n} - T_n}{3}$ vérifie $I - R_n = o\left(\dfrac{1}{n^2}\right)$.`,
        proof: r`:::idee
Sur un petit segment, deux intégrations par parties expriment l'erreur exactement, avec $f''$. En additionnant, on reconnaît une somme de Riemann de $f''$, d'où un équivalent de l'erreur. Une combinaison bien choisie de $T_n$ et de $T_{2n}$ élimine alors le terme principal.
:::

**Étape 1 : un seul intervalle.** Soit $[\alpha ; \beta]$ un segment de longueur $h$ et $w(x) = \frac{(x - \alpha)(\beta - x)}{2}$. On a $w(\alpha) = w(\beta) = 0$, $w'(\alpha) = \frac{h}{2}$, $w'(\beta) = -\frac{h}{2}$ et $w'' = -1$. Deux intégrations par parties donnent
$$\int_\alpha^\beta w f'' = \big[wf'\big]_\alpha^\beta - \int_\alpha^\beta w'f' = -\big[w'f\big]_\alpha^\beta + \int_\alpha^\beta w''f = h\,\frac{f(\alpha) + f(\beta)}{2} - \int_\alpha^\beta f.$$
Or $w \geq 0$ sur $[\alpha ; \beta]$ et $\int_\alpha^\beta w = \frac{h^3}{12}$. Si $m$ et $M$ sont le minimum et le maximum de $f''$ sur $[\alpha ; \beta]$, alors $m\frac{h^3}{12} \leq \int_\alpha^\beta wf'' \leq M\frac{h^3}{12}$. Par le théorème des valeurs intermédiaires, il existe $\xi \in [\alpha ; \beta]$ tel que
$$\int_\alpha^\beta f - h\,\frac{f(\alpha) + f(\beta)}{2} = -\frac{h^3}{12}\,f''(\xi).$$

**Étape 2 : (a).** On applique l'étape 1 à chaque segment $[x_{k - 1} ; x_k]$ et on ajoute :
$$I - T_n = -\frac{h^3}{12}\sum_{k = 1}^{n} f''(\xi_k), \qquad \xi_k \in [x_{k - 1} ; x_k]. \qquad (1)$$
La moyenne $\frac{1}{n}\sum_k f''(\xi_k)$ est comprise entre le minimum et le maximum de la fonction continue $f''$ : elle s'écrit $f''(\xi)$. Donc $I - T_n = -\frac{nh^3}{12}f''(\xi) = -\frac{(b - a)^3}{12n^2}f''(\xi)$.

**Étape 3 : (b).** La formule (1) s'écrit aussi
$$n^2(I - T_n) = -\frac{(b - a)^2}{12}\left(h\sum_{k = 1}^{n} f''(\xi_k)\right).$$
La parenthèse est une somme de Riemann de la fonction continue $f''$, associée à la subdivision régulière : elle tend vers $\int_a^b f'' = f'(b) - f'(a)$.

**Étape 4 : (c).** Notons $c$ la limite du point (b). Alors $I - T_n = \frac{c}{n^2} + o\big(\frac{1}{n^2}\big)$ et $I - T_{2n} = \frac{c}{4n^2} + o\big(\frac{1}{n^2}\big)$. Donc
$$I - R_n = \frac{4(I - T_{2n}) - (I - T_n)}{3} = \frac{1}{3}\left(\frac{c}{n^2} - \frac{c}{n^2}\right) + o\left(\frac{1}{n^2}\right) = o\left(\frac{1}{n^2}\right). \qquad \blacksquare$$`,
        tips: [
          r`Reconnaître $R_n$ : c'est la méthode de Simpson avec le pas $h$ et les milieux des segments. Pour $f$ de classe $\mathcal{C}^4$, son erreur est en $O\big(\frac{1}{n^4}\big)$.`,
          r`Interpréter le signe : pour $f$ convexe, $f'' \geq 0$, donc $T_n \geq I$. Les cordes sont au-dessus de la courbe.`,
          r`Commenter le cas $f'(a) = f'(b)$ : la convergence est plus rapide que $\frac{1}{n^2}$. C'est ce qui rend la méthode des trapèzes très précise pour une fonction périodique régulière intégrée sur une période.`,
          r`Exemple rapide : pour $f(x) = x^2$ sur $[0 ; 1]$, le point (a) donne exactement $T_n = \frac{1}{3} + \frac{1}{6n^2}$.`
        ]
      }
      ,{
        title: r`Méthode d'Euler pour une équation scalaire : majoration de l'erreur, ordre exact et accélération`,
        lessons: agregLecons([218, 220], [219, 421]),
        statement: r`Soit $T > 0$ et $f : [0 ; T] \times \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^1$. On suppose qu'il existe $L > 0$ tel que $|f(t, u) - f(t, v)| \leq L|u - v|$ pour tous $t, u, v$. Soit $y$ la solution sur $[0 ; T]$ de $y' = f(t, y)$, $y(0) = a$. Pour $N \geq 1$, on pose $h = \frac{T}{N}$, $t_n = nh$, $y_0 = a$ et
$$y_{n+1} = y_n + hf(t_n, y_n) \qquad (0 \leq n \leq N - 1).$$
1. $y$ est de classe $\mathcal{C}^2$ et, avec $M = \max_{[0 ; T]}|y''|$,
$$\max_{0 \leq n \leq N}|y(t_n) - y_n| \leq \frac{e^{LT} - 1}{L} \cdot \frac{M}{2} \cdot h.$$
2. Pour $y' = y$, $y(0) = 1$ et $T = 1$, notons $E_N$ la valeur $y_N$ obtenue. Alors $e - E_N \sim \dfrac{e}{2N}$ : on ne peut pas espérer mieux que l'ordre $1$.
3. Sur cet exemple, $2E_{2N} - E_N$ approche $e$ avec une erreur négligeable devant $\dfrac{1}{N}$.`,
        proof: r`:::idee
À chaque pas, on commet une petite erreur en remplaçant la courbe par sa tangente ; elle est de l'ordre de $h^2$. L'équation peut ensuite amplifier les erreurs passées, mais au plus d'un facteur $1 + hL$ par pas. Après $\frac Th$ pas, il reste une erreur de l'ordre de $h$.
:::

L'existence de $y$ sur tout $[0 ; T]$ vient du théorème de Cauchy-Lipschitz, $f$ étant globalement lipschitzienne en la seconde variable.

**Étape 1 : l'erreur commise en un pas.** La fonction $y' : t \mapsto f(t, y(t))$ est de classe $\mathcal{C}^1$, comme composée : $y$ est de classe $\mathcal{C}^2$. L'inégalité de Taylor-Lagrange donne
$$y(t_{n+1}) = y(t_n) + hy'(t_n) + \varepsilon_n = y(t_n) + hf(t_n, y(t_n)) + \varepsilon_n, \qquad |\varepsilon_n| \leq \frac{Mh^2}{2}.$$

**Étape 2 : la propagation des erreurs.** Soit $e_n = y(t_n) - y_n$. Par différence avec le schéma,
$$e_{n+1} = e_n + h\big(f(t_n, y(t_n)) - f(t_n, y_n)\big) + \varepsilon_n, \qquad \text{donc} \qquad |e_{n+1}| \leq (1 + hL)|e_n| + \frac{Mh^2}{2}.$$

**Étape 3 : le cumul (point 1).** Comme $e_0 = 0$, une récurrence immédiate donne
$$|e_n| \leq \frac{Mh^2}{2}\sum_{k=0}^{n-1}(1 + hL)^k = \frac{Mh^2}{2} \cdot \frac{(1 + hL)^n - 1}{hL}.$$
Or $1 + hL \leq e^{hL}$, donc $(1 + hL)^n \leq e^{nhL} \leq e^{LT}$ pour $n \leq N$. On obtient la majoration annoncée.

**Étape 4 : l'ordre exact sur un exemple (point 2).** Pour $y' = y$, le schéma donne $y_{n+1} = \big(1 + \frac1N\big)y_n$, donc $E_N = \big(1 + \frac1N\big)^N$. Quand $N \to +\infty$,
$$N\ln\Big(1 + \frac1N\Big) = 1 - \frac{1}{2N} + o\Big(\frac1N\Big), \qquad \text{d'où} \qquad E_N = e\Big(1 - \frac{1}{2N}\Big) + o\Big(\frac1N\Big).$$

**Étape 5 : l'accélération (point 3).** De même $e - E_{2N} = \frac{e}{4N} + o\big(\frac1N\big)$. Donc
$$e - (2E_{2N} - E_N) = 2(e - E_{2N}) - (e - E_N) = \frac{e}{2N} - \frac{e}{2N} + o\Big(\frac1N\Big) = o\Big(\frac1N\Big). \qquad \blacksquare$$

**Contrôle numérique.** $E_{10} \approx 2{,}5937$ et $E_{20} \approx 2{,}6533$ : les erreurs sont environ $0{,}125$ et $0{,}065$, presque divisées par $2$. La combinaison $2E_{20} - E_{10} \approx 2{,}7129$ n'est plus qu'à $0{,}006$ de $e$.`,
        tips: [
          r`Bien séparer les deux phénomènes : l'erreur nouvelle à chaque pas (étape 1) et l'amplification des erreurs anciennes (étape 2).`,
          r`Si $f$ n'est lipschitzienne que sur les bandes $[0 ; T] \times [-R ; R]$, on garde le résultat pour $h$ assez petit : la solution reste dans une bande, et la suite aussi, car l'erreur est petite.`,
          r`La constante $e^{LT}$ est souvent très pessimiste. Pour $y' = -y$, les erreurs sont amorties, pas amplifiées, dès que $h \leq 1$.`,
          r`Un programme de cinq lignes et un tableau des erreurs pour $N$, $2N$, $4N$ illustrent bien le point 2.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Une matrice inversible dont le déterminant est très proche de $0$ est mal conditionnée. (externe)`, v: false, a: r`Pour $A = 10^{-3}I_n$, $\det A = 10^{-3n}$ est minuscule, alors que $\operatorname{cond}(A) = 10^{-3} \times 10^{3} = 1$ : c'est le meilleur conditionnement possible. Le conditionnement est invariant quand on multiplie $A$ par un scalaire non nul ; le déterminant ne l'est pas.` },
      { q: r`Une matrice à diagonale strictement dominante admet une décomposition $A = LU$ sans échange de lignes. (externe)`, v: true, a: r`Pour chaque $k$, la sous-matrice $(a_{ij})_{i,j \leq k}$ est encore à diagonale strictement dominante, car on retire des termes positifs à la somme hors diagonale. Elle est donc inversible (Hadamard) : tous les mineurs principaux dominants sont non nuls, ce qui caractérise l'existence de la décomposition.` },
      { q: r`La méthode de Jacobi converge pour toute matrice symétrique définie positive.`, v: false, a: r`Soit $A$ la matrice $3 \times 3$ de coefficients diagonaux $1$ et de coefficients $\frac{3}{4}$ ailleurs. Ses valeurs propres sont $\frac{1}{4}$ (double) et $\frac{5}{2}$ : elle est définie positive. La matrice de Jacobi $I_3 - A$ a pour valeurs propres $\frac{3}{4}$ et $-\frac{3}{2}$, donc un rayon spectral $\frac{3}{2} > 1$ : la méthode diverge pour certains $x_0$. En revanche, Gauss-Seidel converge.` },
      { q: r`Pour $n \geq 2$, le rayon spectral est une norme sur $\mathcal{M}_n(\mathbb{C})$.`, v: false, a: r`Pour $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, complétée par des zéros si $n > 2$, $\rho(N) = 0$ et $N \neq 0$. L'inégalité triangulaire échoue aussi : $\rho(N) = \rho(N^{\mathsf T}) = 0$, mais $\rho(N + N^{\mathsf T}) = 1$.` },
      { q: r`Si $g : \mathbb{R} \to \mathbb{R}$ est de classe $\mathcal{C}^1$, si $g(a) = a$ et si $|g'(a)| < 1$, alors la suite $x_{k+1} = g(x_k)$ converge vers $a$ pour tout $x_0$ assez proche de $a$.`, v: true, a: r`Soit $q$ tel que $|g'(a)| < q < 1$. Par continuité de $g'$, il existe $\eta > 0$ tel que $|g'| \leq q$ sur $[a - \eta, a + \eta]$. L'inégalité des accroissements finis donne $|g(x) - a| \leq q|x - a|$ sur cet intervalle, qui est donc stable par $g$, et $|x_k - a| \leq q^k|x_0 - a| \to 0$.` },
      { q: r`Quand la méthode de Newton converge vers un zéro d'une fonction $\mathcal{C}^\infty$, la convergence est toujours au moins quadratique.`, v: false, a: r`Pour $f(x) = x^2$, on obtient $x_{k+1} = x_k - \frac{x_k^2}{2x_k} = \frac{x_k}{2}$ : la convergence vers $0$ est linéaire, de rapport $\frac{1}{2}$. Il faut un zéro simple.` },
      { q: r`Si $f$ est convexe sur $[a ; b]$, la méthode des trapèzes donne une valeur approchée par excès de $\displaystyle\int_a^b f$.`, v: true, a: r`Sur chaque intervalle de la subdivision, une fonction convexe est en dessous de sa corde. En intégrant, l'intégrale de $f$ y est inférieure ou égale à celle de la fonction affine, qui est l'aire du trapèze. On additionne ensuite.` }
    ],
    traps: [
      r`Affirmer que « $\rho(B) < 1$ donc $\|B\| < 1$ ». Il existe **une** norme subordonnée pour laquelle c'est vrai, mais elle dépend de $B$.`,
      r`Oublier les valeurs propres complexes d'une matrice réelle dans le calcul du rayon spectral : une rotation d'angle $\frac{\pi}{2}$ n'a pas de valeur propre réelle, mais son rayon spectral vaut $1$.`,
      r`Énoncer « la méthode de Newton converge quadratiquement » sans préciser que le zéro est simple et que $x_0$ est assez proche, ou que l'on est dans le cas convexe.`,
      r`Confondre consistance, stabilité et convergence d'un schéma, ou les citer sans les définir. La consistance parle de la solution exacte injectée dans le schéma, la stabilité parle du schéma seul.`,
      r`Écrire $x = A^{-1}b$ dans un algorithme : on ne calcule pas l'inverse, on résout un système.`
    ],
    juryQuestions: [
      { q: r`Comment approcher la valeur propre de plus petit module d'une matrice inversible ? (externe)`, a: r`On applique la méthode de la puissance à $A^{-1}$, dont les valeurs propres sont les $\frac{1}{\lambda_i}$. On ne calcule pas $A^{-1}$ : à chaque étape, on résout $Ay = x_k$, avec une factorisation LU calculée une fois pour toutes. Le coût est d'environ $\frac{2}{3}n^3$ opérations, puis $2n^2$ par itération.` },
      { q: r`Pourquoi préférer Monte-Carlo aux trapèzes en grande dimension ?`, a: r`Une grille de $m$ points par direction demande $N = m^d$ évaluations. Pour une fonction $\mathcal{C}^2$, l'erreur des trapèzes est en $m^{-2} = N^{-2/d}$. Celle de Monte-Carlo est en $N^{-1/2}$, quelle que soit la dimension : elle l'emporte dès que $d > 4$. Elle demande de plus très peu de régularité, mais le résultat est aléatoire : on l'accompagne d'un intervalle de confiance.` },
      { q: r`Quelle erreur commet le schéma d'Euler sur $y' = y$, $y(0) = 1$, en $t = 1$ ?`, a: r`Avec $h = \frac{1}{n}$, on obtient $y_n = \big(1 + \frac{1}{n}\big)^n = \exp\big(n\ln(1 + \frac{1}{n})\big) = e\big(1 - \frac{1}{2n} + o(\frac{1}{n})\big)$. L'erreur est équivalente à $\frac{e}{2n}$ : l'ordre $1$ est atteint, il n'est pas meilleur que prévu.` },
      { q: r`Quand arrêter une méthode itérative ? (externe pour le conditionnement)`, a: r`Un petit écart $\|x_{k+1} - x_k\|$ ne suffit pas : si le facteur de contraction $q$ est proche de $1$, l'erreur peut être $\frac{q}{1 - q}$ fois plus grande. Pour un système linéaire, on surveille le résidu $r_k = b - Ax_k$, mais $\frac{\|x_k - x\|}{\|x\|} \leq \operatorname{cond}(A)\frac{\|r_k\|}{\|b\|}$ : un petit résidu ne garantit une petite erreur que si $A$ est bien conditionnée.` },
      { q: r`Pourquoi évite-t-on de former $A^{\mathsf T}A$ pour résoudre un problème de moindres carrés ? (externe)`, a: r`Si $\operatorname{rg} A = n$, les valeurs propres de $A^{\mathsf T}A$ sont les carrés des valeurs singulières de $A$, donc $\operatorname{cond}_2(A^{\mathsf T}A) = \operatorname{cond}_2(A)^2$, où $\operatorname{cond}_2(A) = \sigma_1/\sigma_n$. On perd deux fois plus de chiffres. On préfère une factorisation $A = QR$ avec $Q$ à colonnes orthonormées, qui ramène à $Rx = Q^{\mathsf T}b$.` },
      { q: r`La formule de Simpson interpole $f$ par un polynôme de degré $2$. Pourquoi est-elle exacte en degré $3$ ?`, a: r`Par symétrie. Sur $[-1 ; 1]$, la formule est $\frac{1}{3}\big(f(-1) + 4f(0) + f(1)\big)$. Pour $f(x) = x^3$, l'intégrale et la formule sont nulles, car la fonction est impaire et les points sont symétriques. Pour $f(x) = x^4$, la formule donne $\frac{2}{3}$ au lieu de $\frac{2}{5}$ : le degré d'exactitude est exactement $3$.` }
    ],
    recap: [
      r`$x_{k+1} = Bx_k + c$ converge pour tout $x_0$ si et seulement si $\rho(B) < 1$ ; $\rho(B) \leq \|B\|$ pour toute norme subordonnée.`,
      r`Diagonale strictement dominante : inversible, Jacobi et Gauss-Seidel convergent.`,
      r`Point fixe : $\|x_k - a\| \leq \frac{q^k}{1 - q}\|x_1 - x_0\|$ pour une contraction de rapport $q$.`,
      r`Newton : quadratique près d'un zéro **simple**, si $x_0$ est assez proche ; linéaire près d'un zéro multiple.`,
      r`Interpolation : $f(x) - P_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\prod(x - x_i)$. Points équidistants : attention au phénomène de Runge.`,
      r`Quadrature : trapèzes en $\frac{1}{n^2}$, Simpson en $\frac{1}{n^4}$, Monte-Carlo en $\frac{1}{\sqrt n}$ en toute dimension.`,
      r`Euler explicite : consistance et stabilité $\Rightarrow$ convergence, d'ordre $1$ ; pour $y' = -\lambda y$, il faut $h < \frac2\lambda$.`,
      r`Gradient à pas constant, cas quadratique : $0 < t < \frac{2}{\lambda_{\max}}$, pas optimal $\frac{2}{\lambda_{\min} + \lambda_{\max}}$.`,
      r`Algorithme : terminaison (entier qui décroît), correction (récurrence ou invariant), coût (relation de récurrence).`
    ],
    flashcards: [
      { q: r`Condition nécessaire et suffisante pour que $A^k \to 0$ ?`, a: r`$\rho(A) < 1$, où $\rho$ est le plus grand module d'une valeur propre **complexe**.` },
      { q: r`Que valent $\|A\|_\infty$, $\|A\|_1$ et $\|A\|_2$ ?`, a: r`$\|A\|_\infty = \max_i \sum_j |a_{ij}|$, $\|A\|_1 = \max_j \sum_i |a_{ij}|$ et $\|A\|_2 = \sqrt{\rho(A^*A)}$.` },
      { q: 'Énoncé du théorème de Gershgorin ? (externe)', a: r`Toute valeur propre de $A$ est dans la réunion des disques fermés de centre $a_{ii}$ et de rayon $\sum_{j \neq i}|a_{ij}|$.` },
      { q: r`Quand une matrice inversible admet-elle une décomposition $LU$ ? (externe)`, a: r`Si et seulement si tous ses mineurs principaux dominants sont non nuls. Le couple est unique si $L$ a une diagonale unité.` },
      { q: r`Conditions suffisantes de convergence de Gauss-Seidel ?`, a: r`Matrice à diagonale strictement dominante, ou matrice symétrique définie positive.` },
      { q: r`Vitesse de la méthode de la puissance (matrice symétrique) ?`, a: r`Erreur en $|\lambda_2/\lambda_1|^k$ sur la direction propre et en $|\lambda_2/\lambda_1|^{2k}$ sur la valeur propre.` },
      { q: r`Formule d'erreur de l'interpolation de Lagrange en $n + 1$ points ?`, a: r`$f(x) - P_n(x) = \dfrac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^n (x - x_i)$ si $f$ est de classe $\mathcal{C}^{n+1}$.` },
      { q: r`Majoration de l'erreur des trapèzes et de Simpson avec $n$ intervalles ?`, a: r`$\dfrac{(b-a)^3}{12n^2}\sup|f''|$ et $\dfrac{(b-a)^5}{2880n^4}\sup|f^{(4)}|$.` },
      { q: r`Vitesse de la méthode de Monte-Carlo ?`, a: r`L'écart type de l'erreur est $\frac{\sigma}{\sqrt n}$ : il faut $100$ fois plus de tirages pour gagner un chiffre, quelle que soit la dimension.` },
      { q: r`Pas optimal du gradient à pas constant (cas quadratique) ? (externe)`, a: r`$t = \dfrac{2}{\lambda_{\min} + \lambda_{\max}}$, de facteur $\dfrac{\kappa - 1}{\kappa + 1}$ avec $\kappa = \dfrac{\lambda_{\max}}{\lambda_{\min}}$. Convergence si et seulement si $0 < t < \dfrac{2}{\lambda_{\max}}$.` }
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
    X(1, 1, 'Conditionnement d\'une matrice symétrique (externe)', 'Calculer un conditionnement',
      r`Calculez le conditionnement, pour la norme subordonnée à la norme euclidienne, de $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.`, '3',
      r`$A$ est symétrique réelle : comment s'exprime $\|A\|_2$ ?`,
      r`Les valeurs propres de $A$ sont $1$ et $3$.`,
      r`Pour une matrice symétrique inversible, $\|A\|_2 = \max|\lambda_i|$ et $\|A^{-1}\|_2 = \frac{1}{\min|\lambda_i|}$. Les valeurs propres de $A$ sont $2 + 1 = 3$ et $2 - 1 = 1$, donc $\operatorname{cond}_2(A) = \frac{3}{1} =$ **3**.`),
    X(2, 1, 'Degré d\'exactitude', 'Analyser une formule de quadrature',
      r`Quel est le degré d'exactitude de la formule $\displaystyle\int_{-1}^1 f \approx f\Big(-\frac{1}{\sqrt 3}\Big) + f\Big(\frac{1}{\sqrt 3}\Big)$, c'est-à-dire le plus grand entier $d$ tel qu'elle soit exacte pour tout polynôme de degré au plus $d$ ?`, '3',
      r`Testez la formule sur les monômes $1, x, x^2, \dots$`,
      r`Les monômes de degré impair donnent $0$ des deux côtés. Il reste à tester $1$, $x^2$ et $x^4$.`,
      r`Pour $1$ : $2 = 2$. Pour $x^2$ : $\frac{2}{3} = \frac{1}{3} + \frac{1}{3}$. Pour les puissances impaires, les deux membres sont nuls. Pour $x^4$ : l'intégrale vaut $\frac{2}{5}$ et la formule $\frac{2}{9}$. Le degré d'exactitude est **3**, avec seulement deux points.`),
    Q(3, 1, 'Reconnaître un cas de convergence', 'Étudier la convergence d\'une méthode itérative',
      r`Pour laquelle de ces matrices peut-on affirmer, sans aucun calcul de valeur propre, que les méthodes de Jacobi et de Gauss-Seidel convergent toutes deux ?`,
      [r`$\begin{pmatrix} 3 & 1 & 1 \\ 1 & -4 & 2 \\ 0 & 2 & 5 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 2 & 2 \\ 2 & 1 & 2 \\ 2 & 2 & 1 \end{pmatrix}$`], 0,
      r`Pensez à la condition suffisante qui se lit directement sur les lignes de la matrice.`,
      r`Il faut, sur chaque ligne, que le module du coefficient diagonal dépasse **strictement** la somme des modules des autres.`,
      r`La matrice de diagonale $(3, -4, 5)$ est à diagonale strictement dominante : $3 > 2$, $4 > 3$, $5 > 2$. Les deux méthodes convergent. Pour celle de diagonale $(2, 2, 2)$, l'inégalité est une égalité ($2 = 1 + 1$), et Jacobi ne converge pas toujours ($-1$ est valeur propre de sa matrice d'itération). Celle de diagonale $(0, 3, 2)$ a un coefficient diagonal nul : les deux méthodes ne sont pas définies. Celle de diagonale $(1, 1, 1)$ n'est pas à diagonale dominante.`),
    X(4, 2, 'Seuil de convergence pour la méthode de Jacobi', 'Étudier la convergence d\'une méthode itérative',
      r`Pour $a > 0$, soit $A_a = \begin{pmatrix} 1 & a & a \\ a & 1 & a \\ a & a & 1 \end{pmatrix}$. La méthode de Jacobi converge pour tout $x_0$ si et seulement si $a < c$. Donnez $c$.`, '1/2',
      r`Écrivez la matrice d'itération de Jacobi : la diagonale de $A_a$ est l'identité.`,
      r`$B = I_3 - A_a = -a(U - I_3)$, où $U$ est la matrice dont tous les coefficients valent $1$, de valeurs propres $3, 0, 0$.`,
      r`$B = I_3 - A_a = -a(U - I_3)$. Les valeurs propres de $U - I_3$ sont $2, -1, -1$, donc celles de $B$ sont $-2a, a, a$ et $\rho(B) = 2a$. La méthode converge si et seulement si $2a < 1$, c'est-à-dire $a < \frac{1}{2}$ : $c =$ **1/2**. Pourtant $A_a$ est définie positive pour tout $a \in\, ]0 ; 1[$.`),
    X(5, 2, 'Constante de la convergence quadratique', 'Estimer une vitesse de convergence',
      r`On applique la méthode de Newton à $f(x) = x^3 - 8$ à partir de $x_0 = 3$. La suite converge vers $2$ et $\dfrac{x_{k+1} - 2}{(x_k - 2)^2}$ tend vers une limite. Laquelle ?`, '1/2',
      r`Utilisez la formule de Taylor à l'ordre $2$ au voisinage du zéro.`,
      r`La limite est $\dfrac{f''(a)}{2f'(a)}$ avec $a = 2$.`,
      r`Pour un zéro simple $a$ de $f$, $x_{k+1} - a \sim \frac{f''(a)}{2f'(a)}(x_k - a)^2$. Ici $f'(2) = 12$ et $f''(2) = 12$, donc la limite vaut $\frac{12}{24} =$ **1/2**.`),
    Q(6, 2, 'Newton près d\'un zéro multiple', 'Estimer une vitesse de convergence',
      r`On applique la méthode de Newton à $f(x) = (x - 1)^3 e^x$ avec $x_0$ proche de $1$ et $x_0 \neq 1$. Quel est le comportement de l'erreur $e_k = x_k - 1$ ?`,
      [r`$e_{k+1} \sim \frac{2}{3}e_k$`, r`$e_{k+1} \sim \frac{1}{3}e_k$`, r`$e_{k+1} \sim C e_k^2$ avec $C \neq 0$`, r`$e_{k+1} \sim C e_k^3$ avec $C \neq 0$`], 0,
      r`Quel est l'ordre du zéro $1$ ?`,
      r`Calculez $\dfrac{f(x)}{f'(x)}$ : $f'(x) = (x-1)^2e^x(3 + x - 1)$.`,
      r`$\frac{f(x)}{f'(x)} = \frac{x - 1}{x + 2}$, donc $e_{k+1} = e_k\big(1 - \frac{1}{3 + e_k}\big) \sim \frac{2}{3}e_k$. La convergence est linéaire, de rapport $1 - \frac{1}{m}$ avec $m = 3$ l'ordre du zéro.`),
    X(7, 3, 'Nombre d\'intervalles pour une précision donnée', 'Majorer une erreur de quadrature',
      r`On calcule $\displaystyle\int_1^2 \ln x\,dx$ par la méthode des trapèzes composée avec $n$ intervalles égaux. En utilisant la majoration classique de l'erreur par $\frac{(b-a)^3}{12n^2}\sup|f''|$, quel est le plus petit $n$ qui garantit une erreur d'au plus $10^{-6}$ ?`, '289',
      r`Déterminez le maximum de $|f''|$ sur $[1 ; 2]$ pour $f = \ln$.`,
      r`$\sup_{[1 ; 2]}|f''| = 1$, donc il faut $12n^2 \geq 10^6$.`,
      r`$f''(x) = -\frac{1}{x^2}$, donc $\sup_{[1 ; 2]}|f''| = 1$. La condition $\frac{1}{12n^2} \leq 10^{-6}$ équivaut à $n \geq \frac{1000}{\sqrt{12}} \approx 288{,}7$. Le plus petit entier est **289**.`),
    X(8, 3, 'Pas optimal pour une fonctionnelle quadratique (externe)', 'Étudier la méthode du gradient',
      r`Soit $J(x) = \frac{1}{2}\langle Ax, x \rangle$ sur $\mathbb{R}^2$, avec $A = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}$. Quel pas constant $t$ rend minimal le rayon spectral de la matrice d'itération $I_2 - tA$ de la méthode du gradient ?`, '2/7',
      r`Les valeurs propres de $I_2 - tA$ se déduisent de celles de $A$.`,
      r`Les valeurs propres de $A$ sont $1$ et $6$. Il faut minimiser $\max(|1 - t|, |1 - 6t|)$.`,
      r`$\chi_A = X^2 - 7X + 6$ : les valeurs propres sont $1$ et $6$. Le rayon spectral est $\max(|1 - t|, |1 - 6t|)$. Il est minimal quand $1 - t = 6t - 1$, soit $t = \frac{2}{7}$ (**2/7**), et vaut alors $\frac{5}{7}$.`),
    X(9, 3, 'Compter des valeurs propres avec les disques (externe)', 'Localiser des valeurs propres',
      r`Soit $A = \begin{pmatrix} -10 & 1 & 0 & 2 \\ 1 & -6 & 1 & 1 \\ 0 & 2 & 5 & -1 \\ 1 & 1 & 1 & 12 \end{pmatrix}$. Combien $A$ a-t-elle de valeurs propres complexes, comptées avec multiplicité, dont la partie réelle est strictement négative ?`, '2',
      r`Dessinez les quatre disques de Gershgorin.`,
      r`Les disques sont centrés en $-10$, $-6$, $5$ et $12$, de rayons $3$, $3$, $3$ et $3$.`,
      r`Les quatre disques ont pour rayon $3$ et pour centres $-10$, $-6$, $5$, $12$. Les deux premiers sont dans le demi-plan $\operatorname{Re} z \leq -3$, les deux autres dans $\operatorname{Re} z \geq 2$. La réunion des deux premiers est disjointe de celle des deux autres : elle contient exactement $2$ valeurs propres. La réponse est **2**.`),
    X(10, 4, 'Rayon spectral de Gauss-Seidel pour le laplacien discret', 'Étudier la convergence d\'une méthode itérative',
      r`Calculez le rayon spectral de la matrice d'itération de Gauss-Seidel pour $A = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}$.`, '1/2',
      r`La matrice est tridiagonale : que sait-on du lien avec la méthode de Jacobi ?`,
      r`$\rho(B_{GS}) = \rho(B_J)^2$, et $B_J = \frac{1}{2}\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$.`,
      r`$B_J$ a pour polynôme caractéristique $X^3 - \frac{1}{2}X$, donc $\rho(B_J) = \frac{\sqrt 2}{2}$ et $\rho(B_{GS}) = \frac{1}{2}$, car $A$ est tridiagonale. Vérification directe : les valeurs propres de $B_{GS} = M^{-1}N$ sont les racines de $\det(\lambda M - N) = \begin{vmatrix} 2\lambda & -1 & 0 \\ -\lambda & 2\lambda & -1 \\ 0 & -\lambda & 2\lambda \end{vmatrix} = 8\lambda^3 - 4\lambda^2 = 4\lambda^2(2\lambda - 1)$. La réponse est **1/2**.`),
    X(11, 4, 'Plus petite norme uniforme d\'un polynôme unitaire', 'Utiliser les polynômes de Tchebychev',
      r`Quelle est la plus petite valeur possible de $\displaystyle\sup_{x \in [0 ; 1]}|Q(x)|$ quand $Q$ décrit les polynômes réels **unitaires** de degré $3$ ? Donnez une fraction irréductible.`, '1/32',
      r`Ramenez-vous à l'intervalle $[-1 ; 1]$ par un changement de variable affine.`,
      r`Si $x = \frac{1 + u}{2}$, alors $Q(x) = \frac{1}{8}\widetilde Q(u)$ avec $\widetilde Q$ unitaire de degré $3$.`,
      r`Avec $x = \frac{1+u}{2}$, $u \in [-1 ; 1]$, on a $Q(x) = 2^{-3}\widetilde Q(u)$, où $\widetilde Q$ décrit tous les polynômes unitaires de degré $3$. Or le minimum de $\sup_{[-1 ; 1]}|\widetilde Q|$ est $2^{-2}$, atteint pour $\frac{1}{4}T_3 = X^3 - \frac{3}{4}X$. Le minimum cherché est $\frac{1}{8} \times \frac{1}{4} = \frac{1}{32}$ (**1/32**).`),
    Q(12, 4, 'Consistance et stabilité d\'un schéma à deux pas', 'Analyser la consistance et la stabilité d\'un schéma',
      r`Pour $y' = f(t, y)$, on considère le schéma $y_{n+2} = 3y_{n+1} - 2y_n - hf(t_n, y_n)$. Que peut-on en dire ?`,
      [r`Il est consistant, mais il n'est pas stable : il ne converge pas`, r`Il est consistant et stable, donc il converge`, r`Il n'est pas consistant, donc il ne converge pas`, r`Il est stable, mais il n'est pas consistant`], 0,
      r`Pour la consistance, remplacez $y_n$ par $y(t_n)$ et faites un développement limité.`,
      r`Pour la stabilité, étudiez le cas $f = 0$ : quelles sont les solutions de $y_{n+2} = 3y_{n+1} - 2y_n$ ?`,
      r`*Consistance* : pour $y$ de classe $\mathcal{C}^2$, $y(t_n + 2h) - 3y(t_n + h) + 2y(t_n) = 2hy'(t_n) - 3hy'(t_n) + O(h^2) = -hf(t_n, y(t_n)) + O(h^2)$. L'erreur est en $O(h^2)$ à chaque pas : le schéma est consistant. *Stabilité* : pour $f = 0$, l'équation caractéristique $X^2 - 3X + 2 = (X - 1)(X - 2)$ a la racine $2$. Avec $y_0 = 0$ et $y_1 = \varepsilon$, on obtient $y_n = (2^n - 1)\varepsilon$ : une perturbation initiale est amplifiée par $2^N - 1$, avec $N = T/h \to +\infty$. Le schéma n'est pas stable. En prenant $\varepsilon = h$, les données initiales convergent vers $0$, mais pas $y_N$ : le schéma ne converge pas.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-22-ds-01', title: 'Vrai ou faux justifié : méthodes numériques', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $A \in \mathcal{M}_n(\mathbb{R})$ vérifie $\rho(A) < 1$, alors $\|A\|_\infty < 1$.
2. Si $A \in \mathcal{M}_n(\mathbb{R})$ est symétrique, alors sa norme subordonnée à la norme euclidienne est égale à son rayon spectral.
3. Toute matrice inversible $A$ s'écrit $A = LU$ avec $L$ triangulaire inférieure et $U$ triangulaire supérieure (externe).
4. Si $g : \mathbb{R} \to \mathbb{R}$ vérifie $|g(x) - g(y)| < |x - y|$ pour tous $x \neq y$, alors $g$ admet un point fixe.
5. Soit $x_0, \dots, x_n$ des points distincts de $[a ; b]$. Il existe un unique $(w_0, \dots, w_n) \in \mathbb{R}^{n+1}$ tel que $\int_a^b P(x)\,dx = \sum_{i=0}^n w_iP(x_i)$ pour tout polynôme réel $P$ de degré au plus $n$.`,
      solution: r`**1. Faux.** $A = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$ a pour rayon spectral $0$ et pour norme infinie $2$. (C'est l'inégalité $\rho(A) \leq \|A\|_\infty$ qui est toujours vraie.)

**2. Vrai.** D'après le théorème spectral, il existe une base orthonormée $(e_1, \dots, e_n)$ de vecteurs propres, associés à $\lambda_1, \dots, \lambda_n$ réels. Pour $x = \sum x_ie_i$,
$$\|Ax\|_2^2 = \sum_i \lambda_i^2x_i^2 \leq \rho(A)^2\sum_i x_i^2 = \rho(A)^2\|x\|_2^2,$$
donc $\|A\|_2 \leq \rho(A)$. Si $|\lambda_i| = \rho(A)$, alors $\|Ae_i\|_2 = \rho(A)\|e_i\|_2$ : il y a égalité.

**3. Faux.** Soit $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Si $A = LU$, alors $0 = a_{11} = \ell_{11}u_{11}$, donc $\ell_{11} = 0$ ou $u_{11} = 0$. La matrice triangulaire correspondante n'est pas inversible, donc $A$ non plus : c'est absurde. (Après échange des deux lignes, la décomposition existe.)

**4. Faux.** Soit $g(x) = \sqrt{1 + x^2}$. On a $g'(x) = \frac{x}{\sqrt{1 + x^2}} \in\, ]-1 ; 1[$, donc, d'après le théorème des accroissements finis, $|g(x) - g(y)| < |x - y|$ pour $x \neq y$. Mais $g(x) > |x| \geq x$ pour tout $x$ : il n'y a pas de point fixe. Il manque un rapport de contraction $q < 1$ indépendant de $x$ et $y$. (Sur un **compact** non vide stable par $g$, l'affirmation serait vraie : on minimise $x \mapsto |g(x) - x|$.)

**5. Vrai.** *Unicité.* En appliquant la formule au polynôme de Lagrange $\ell_i$, de degré $n$, qui vaut $1$ en $x_i$ et $0$ aux autres points, on trouve $w_i = \int_a^b \ell_i(x)\,dx$. *Existence.* Avec ces valeurs, tout $P$ de degré au plus $n$ s'écrit $P = \sum_i P(x_i)\ell_i$, et on intègre par linéarité.`
    },
    {
      id: 'agreg-22-ds-02', title: 'Méthode des trapèzes et accélération de convergence', difficulty: 3, points: 8,
      statement: r`*Sujet de restitution : il reprend des points du cours, à savoir rédiger sans aide.*

Soit $a < b$ deux réels et $f : [a ; b] \to \mathbb{R}$ de classe $\mathcal{C}^2$. On note $I = \int_a^b f$ et, pour $n \geq 1$, $h = \frac{b - a}{n}$, $x_i = a + ih$ et
$$T_n = h\sum_{i=0}^{n-1}\frac{f(x_i) + f(x_{i+1})}{2}.$$

1. Soit $\alpha < \beta$ dans $[a ; b]$. Montrer que $\dfrac{\beta - \alpha}{2}\big(f(\alpha) + f(\beta)\big) - \displaystyle\int_\alpha^\beta f = \frac{1}{2}\int_\alpha^\beta (t - \alpha)(\beta - t)f''(t)\,dt$.
2. En déduire que $|T_n - I| \leq \dfrac{(b-a)^3}{12n^2}\sup_{[a ; b]}|f''|$.
3. Montrer que $n^2(T_n - I) \to \dfrac{(b - a)^2}{12}\big(f'(b) - f'(a)\big)$ quand $n \to +\infty$.
4. On pose $R_n = \dfrac{4T_{2n} - T_n}{3}$. Montrer que $n^2(R_n - I) \to 0$. Reconnaître la formule de quadrature obtenue.
5. Application : calculer exactement $T_1$, $T_2$ et $R_1$ pour $f(x) = \dfrac{1}{1 + x}$ sur $[0 ; 1]$, et comparer à la valeur exacte de l'intégrale.
6. On calcule $\displaystyle\int_0^1 \frac{dx}{2 + \cos(2\pi x)}$ par la méthode des trapèzes. Que dit la question 3 ? Commenter.`,
      solution: r`**1.** On intègre deux fois par parties. Le polynôme $p(t) = (t - \alpha)(\beta - t)$ s'annule en $\alpha$ et $\beta$, $p'(t) = \alpha + \beta - 2t$ et $p'' = -2$. Donc
$$\frac{1}{2}\int_\alpha^\beta p f'' = -\frac{1}{2}\int_\alpha^\beta p'f' = -\frac{1}{2}\Big(\big[p'f\big]_\alpha^\beta + 2\int_\alpha^\beta f\Big) = \frac{\beta - \alpha}{2}\big(f(\alpha) + f(\beta)\big) - \int_\alpha^\beta f,$$
car $p'(\beta) = -(\beta - \alpha)$ et $p'(\alpha) = \beta - \alpha$.

**2.** On a $p \geq 0$ et $\int_\alpha^\beta p = \frac{(\beta - \alpha)^3}{6}$. L'erreur sur $[x_i, x_{i+1}]$ est donc majorée par $\frac{h^3}{12}\sup|f''|$. En additionnant les $n$ erreurs, $|T_n - I| \leq \frac{nh^3}{12}\sup|f''| = \frac{(b-a)^3}{12n^2}\sup|f''|$.

**3.** Comme $f''$ est continue et $p \geq 0$, la formule de la moyenne fournit $\xi_i \in [x_i, x_{i+1}]$ tel que l'erreur sur $[x_i, x_{i+1}]$ soit $\frac{h^3}{12}f''(\xi_i)$. Donc
$$n^2(T_n - I) = \frac{n^2h^2}{12}\Big(h\sum_{i=0}^{n-1}f''(\xi_i)\Big) = \frac{(b-a)^2}{12}\Big(h\sum_{i=0}^{n-1}f''(\xi_i)\Big).$$
La parenthèse est une somme de Riemann de la fonction continue $f''$ : elle tend vers $\int_a^b f'' = f'(b) - f'(a)$.

**4.** Notons $c$ la limite de la question 3. Alors $4n^2(T_{2n} - I) = (2n)^2(T_{2n} - I) \to c$, donc $n^2(R_n - I) = \frac{1}{3}\big(4n^2(T_{2n} - I) - n^2(T_n - I)\big) \to \frac{c - c}{3} = 0$.
Sur un intervalle $[x_i, x_{i+1}]$ de milieu $m_i$, la contribution à $T_{2n}$ est $\frac{h}{4}\big(f(x_i) + 2f(m_i) + f(x_{i+1})\big)$ et celle à $T_n$ est $\frac{h}{2}\big(f(x_i) + f(x_{i+1})\big)$. Celle à $R_n$ est donc $\frac{h}{6}\big(f(x_i) + 4f(m_i) + f(x_{i+1})\big)$ : c'est la formule de **Simpson**.

**5.** $T_1 = \frac{1}{2}\big(1 + \frac{1}{2}\big) = \frac{3}{4}$. $T_2 = \frac{1}{2}\Big(\frac{1}{2} + \frac{2}{3} + \frac{1}{4}\Big) = \frac{17}{24}$. $R_1 = \frac{1}{3}\Big(\frac{17}{6} - \frac{3}{4}\Big) = \frac{25}{36} \approx 0{,}69444$. L'intégrale vaut $\ln 2 \approx 0{,}69315$. Les erreurs sont environ $5{,}7 \times 10^{-2}$, $1{,}5 \times 10^{-2}$ et $1{,}3 \times 10^{-3}$. La fonction est convexe : les trapèzes donnent des valeurs par excès.

**6.** La fonction $f(x) = \frac{1}{2 + \cos(2\pi x)}$ est de classe $\mathcal{C}^\infty$ et $1$-périodique, donc $f'(0) = f'(1)$ : la limite de la question 3 est nulle et $T_n - I = o\big(\frac{1}{n^2}\big)$. La méthode est bien plus précise que pour une fonction quelconque. En fait, sur une période, l'erreur des trapèzes est la somme des coefficients de Fourier de $f$ d'indices multiples non nuls de $n$ : ils décroissent plus vite que toute puissance de $\frac{1}{n}$ pour une fonction $\mathcal{C}^\infty$.`
    },
    {
      id: 'agreg-22-ds-03', title: 'Méthodes itératives pour une matrice symétrique définie positive', difficulty: 4, points: 10,
      statement: r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ symétrique définie positive et $\|x\|_A = \sqrt{\langle Ax, x\rangle}$, où $\langle \cdot, \cdot \rangle$ est le produit scalaire usuel de $\mathbb{R}^n$. On écrit $A = M - N$ avec $M, N \in \mathcal{M}_n(\mathbb{R})$. On dit qu'une matrice $S$ est définie positive si $\langle Sx, x\rangle > 0$ pour tout $x \neq 0$, même si $S$ n'est pas symétrique.

**Partie A : un critère général.** On suppose que $M^{\mathsf T} + N$ est définie positive.
1. Montrer que $M$ est inversible. On pose $B = M^{-1}N$.
2. Soit $x \in \mathbb{R}^n$ et $w = M^{-1}Ax$. Montrer que $Bx = x - w$, puis que $\|x\|_A^2 - \|Bx\|_A^2 = \langle (M^{\mathsf T} + N)w, w\rangle$.
3. En déduire que $\rho(B) < 1$, puis que la méthode itérative associée converge pour tout second membre et tout vecteur initial.

**Partie B : relaxation.** On écrit $A = D - E - E^{\mathsf T}$ avec $D$ diagonale et $E$ triangulaire inférieure stricte. Pour $\omega \in \mathbb{R}^*$, on pose $M_\omega = \frac{1}{\omega}D - E$ et $N_\omega = M_\omega - A$.
4. Montrer que la méthode associée converge si $0 < \omega < 2$. Que retrouve-t-on pour $\omega = 1$ ?
5. Calculer $\det(M_\omega^{-1}N_\omega)$ et montrer que la condition $0 < \omega < 2$ est nécessaire.

**Partie C : gradient et Jacobi.**
6. On prend $M = \frac{1}{t}I_n$ avec $t > 0$. À quelle condition nécessaire et suffisante sur $t$ la méthode converge-t-elle ? Quel $t$ rend $\rho(B)$ minimal ?
7. Soit $a \in \mathbb{R}$ et $A_a \in \mathcal{M}_3(\mathbb{R})$ de coefficients diagonaux $1$ et de coefficients $a$ hors de la diagonale. Pour quelles valeurs de $a$ est-elle définie positive ? Pour lesquelles la méthode de Jacobi converge-t-elle ? Conclure.`,
      solution: r`**1.** Comme $N = M - A$, on a $\langle (M^{\mathsf T} + N)x, x\rangle = 2\langle Mx, x\rangle - \langle Ax, x\rangle$. Si $Mx = 0$ avec $x \neq 0$, cette quantité vaut $-\langle Ax, x\rangle < 0$ : c'est contraire à l'hypothèse. Donc $\ker M = \{0\}$.

**2.** $Bx = M^{-1}(M - A)x = x - w$. Donc
$$\|x\|_A^2 - \|Bx\|_A^2 = \|x\|_A^2 - \|x - w\|_A^2 = 2\langle Ax, w\rangle - \langle Aw, w\rangle.$$
Or $Ax = Mw$, donc cette quantité vaut $2\langle Mw, w\rangle - \langle Aw, w\rangle = \langle (M^{\mathsf T} + M - A)w, w\rangle = \langle (M^{\mathsf T} + N)w, w\rangle$.

**3.** Si $x \neq 0$, alors $w \neq 0$ car $M^{-1}A$ est inversible, donc $\|Bx\|_A < \|x\|_A$. La fonction continue $x \mapsto \|Bx\|_A$ atteint son maximum $q$ sur la sphère unité de $\|\cdot\|_A$, compacte en dimension finie, et $q < 1$. Ainsi $\|B^kx\|_A \leq q^k\|x\|_A$ pour tout $x \in \mathbb{R}^n$, donc $B^k \to 0$. Si $\lambda \in \mathbb{C}$ est une valeur propre de $B$ et $z \neq 0$ un vecteur propre, $\lambda^kz = B^kz \to 0$, donc $|\lambda| < 1$ : $\rho(B) < 1$.
La matrice $A$ est inversible ; soit $x$ la solution de $Ax = b$. Alors $Mx = Nx + b$, et par différence $x_k - x = B^k(x_0 - x) \to 0$.

**4.** $N_\omega = \big(\frac{1}{\omega} - 1\big)D + E^{\mathsf T}$, donc $M_\omega^{\mathsf T} + N_\omega = \frac{1}{\omega}D - E^{\mathsf T} + \big(\frac{1}{\omega} - 1\big)D + E^{\mathsf T} = \frac{2 - \omega}{\omega}D$. Les coefficients de $D$ sont $a_{ii} = \langle Ae_i, e_i\rangle > 0$. Pour $0 < \omega < 2$, cette matrice est définie positive et la partie A s'applique. Pour $\omega = 1$, on retrouve la méthode de **Gauss-Seidel** : elle converge donc pour toute matrice symétrique définie positive.

**5.** $M_\omega$ et $N_\omega$ sont triangulaires, de diagonales $\frac{1}{\omega}D$ et $\frac{1 - \omega}{\omega}D$. Donc $\det(M_\omega^{-1}N_\omega) = (1 - \omega)^n$. C'est le produit des $n$ valeurs propres complexes, donc $|1 - \omega|^n \leq \rho(M_\omega^{-1}N_\omega)^n$, soit $\rho(M_\omega^{-1}N_\omega) \geq |1 - \omega|$. Si la méthode converge pour tout vecteur initial, le rayon spectral est strictement inférieur à $1$, donc $|1 - \omega| < 1$, c'est-à-dire $0 < \omega < 2$.

**6.** Ici $B = I_n - tA$, de valeurs propres $1 - t\lambda_i$, où $0 < \lambda_{\min} \leq \cdots \leq \lambda_{\max}$ sont celles de $A$. La méthode converge si et seulement si $|1 - t\lambda_i| < 1$ pour tout $i$, c'est-à-dire $0 < t < \frac{2}{\lambda_{\max}}$. (La partie A donne la même condition : $M^{\mathsf T} + N = \frac{2}{t}I_n - A$.)
La fonction $\lambda \mapsto |1 - t\lambda|$ est convexe, donc $\rho(B) = \max(|1 - t\lambda_{\min}|, |1 - t\lambda_{\max}|)$. La première quantité est décroissante en $t$ jusqu'à $\frac{1}{\lambda_{\min}}$, la seconde croissante à partir de $\frac{1}{\lambda_{\max}}$. Le minimum est atteint quand $1 - t\lambda_{\min} = t\lambda_{\max} - 1$, soit $t = \frac{2}{\lambda_{\min} + \lambda_{\max}}$, et vaut $\frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}}$. (Si $A$ est une homothétie, ce minimum est nul : la solution est atteinte en une étape.)

**7.** $A_a = (1 - a)I_3 + aU$, où $U$ a tous ses coefficients égaux à $1$ et pour valeurs propres $3, 0, 0$. Les valeurs propres de $A_a$ sont $1 + 2a$, $1 - a$, $1 - a$ : la matrice est définie positive si et seulement si $-\frac{1}{2} < a < 1$. La matrice de Jacobi est $I_3 - A_a$, de valeurs propres $-2a, a, a$ et de rayon spectral $2|a|$ : la méthode converge si et seulement si $|a| < \frac{1}{2}$. Pour $\frac{1}{2} \leq a < 1$, la matrice est symétrique définie positive, Gauss-Seidel converge, mais pas Jacobi.`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    3: [
      r`Il faut une diagonale **strictement** dominante. Ici, $2 = 1 + 1$ sur chaque ligne.`,
      r`Les deux méthodes divisent par les coefficients diagonaux : que se passe-t-il à la première ligne ?`,
      r`Sur la première ligne, comparez le coefficient diagonal $1$ avec la somme $2 + 2$ des autres.`
    ],
    6: [
      r`Près de $1$, $\frac{f(x)}{f'(x)} \approx \frac{x - 1}{3}$ : c'est la quantité que l'on retranche. Que reste-t-il de l'erreur ?`,
      r`La convergence quadratique suppose un zéro simple. Quel est ici l'ordre du zéro $1$ ?`,
      r`L'exposant $3$ est l'ordre du zéro, pas celui de la méthode. Calculez $\frac{f(x)}{f'(x)}$ près de $1$.`
    ],
    12: [
      r`Prenez $f = 0$ : les racines de $X^2 - 3X + 2$ sont-elles toutes de module au plus $1$ ?`,
      r`Développez $y(t + 2h) - 3y(t + h) + 2y(t)$ à l'ordre $1$ en $h$, et comparez avec $-hy'(t)$.`,
      r`Prenez $f = 0$, $y_0 = 0$ et $y_1 = \varepsilon$, puis calculez les premiers termes : la petite erreur $\varepsilon$ reste-t-elle petite ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
