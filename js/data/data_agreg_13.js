/**
 * Agrégation, chapitre 13 : espaces vectoriels normés, espaces de Banach et de Hilbert.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-13';

  const FIG_PROJECTION = '<svg class="geo-svg-figure" viewBox="0 0 320 190" width="320" height="190" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Projection p d\'un point x sur un convexe fermé C : pour tout y de C, l\'angle en p entre x et y est droit ou obtus" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.5"><circle cx="100" cy="100" r="60" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><path d="M156.2 78.9 L260 40" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><path d="M156.2 78.9 L90 130" stroke="var(--fig-vert, #047857)" stroke-width="2"/><path d="M135.1 22.8 L177.3 135" stroke="var(--text-muted, #64748b)" stroke-dasharray="4 4"/><g fill="var(--text-main, #0f172a)" stroke="none" font-size="15" font-family="system-ui, sans-serif"><circle cx="156.2" cy="78.9" r="3"/><circle cx="260" cy="40" r="3"/><circle cx="90" cy="130" r="3"/><text x="266" y="38">x</text><text x="163" y="94">p</text><text x="78" y="146">y</text><text x="62" y="82">C</text></g></svg>';

  const COURSE = {
    title: 'AG-13 : Espaces vectoriels normés, espaces de Banach et de Hilbert',
    domain: 'Analyse',
    scope: 'both',
    intro: r`La suite $f_n(t) = t^n$ tend-elle vers $0$ sur $[0 ; 1]$ ? Oui si l'on mesure la taille d'une fonction par son intégrale, non si on la mesure par son maximum. Dans un espace de dimension finie, cette ambiguïté n'existe pas : toutes les normes donnent la même réponse.

**La question du chapitre :** que perd-on en passant à la dimension infinie, et comment le récupère-t-on ? La **complétude** (espaces de Banach) et l'**orthogonalité** (espaces de Hilbert) en rendent l'essentiel.`,
    prerequis: [
      { id: 'L3-MET', pour: r`espaces vectoriels normés, normes équivalentes` },
      { id: 'L3-BAN', pour: r`espaces de Banach` },
      { id: 'L2-PRE', pour: r`produit scalaire, projection orthogonale` },
      { id: 'agreg-12', pour: r`compacité, complétude` }
    ],
    objectives: [
      r`Exploiter ce que la dimension finie apporte : équivalence des normes, compacité, continuité automatique.`,
      r`Montrer qu'une application linéaire est continue et calculer sa norme, atteinte ou non.`,
      r`Établir qu'un espace est complet, ou exhiber une suite de Cauchy sans limite.`,
      r`Projeter sur un sous-espace ou sur un convexe fermé, et calculer une distance.`,
      r`Utiliser une base hilbertienne ou une suite de polynômes orthogonaux.`
    ],
    keyPoints: [
      {
        title: r`1. Normes et normes équivalentes`,
        content: r`$\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

:::definition
Deux normes $N$ et $N'$ sur $E$ sont **équivalentes** s'il existe $\alpha, \beta > 0$ tels que $\alpha N \leq N' \leq \beta N$. Cela équivaut à dire qu'elles ont les mêmes ouverts, ou les mêmes suites de limite nulle.
:::

:::exemple Normes usuelles
• **Sur $\mathbb{K}^n$** : $\|x\|_p = \left(\sum |x_i|^p\right)^{1/p}$ pour $1 \leq p < +\infty$, et $\|x\|_\infty = \max |x_i|$. Pour $p > 1$, l'inégalité triangulaire (Minkowski) se déduit de l'inégalité de Hölder.
• **Sur $\mathcal{C}([0 ; 1])$** : $\|f\|_1 = \int_0^1 |f|$, $\|f\|_2 = \left(\int_0^1 |f|^2\right)^{1/2}$ et $\|f\|_\infty = \max |f|$. On a $\|f\|_1 \leq \|f\|_2 \leq \|f\|_\infty$.
:::

:::contre-exemple Trois normes deux à deux non équivalentes
Pour $f_n(t) = t^n$, les normes $\|f_n\|_1$, $\|f_n\|_2$ et $\|f_n\|_\infty$ valent respectivement $\frac{1}{n+1}$, $\frac{1}{\sqrt{2n+1}}$ et $1$. Aucun des quotients n'est borné dans les deux sens.
:::

:::methode Montrer que deux normes ne sont pas équivalentes
On cherche une suite bornée (ou de limite nulle) pour l'une et pas pour l'autre.
:::

:::propriete Sous-espaces
Dans un espace normé, tout sous-espace **strict** est d'intérieur vide, et l'adhérence d'un sous-espace est un sous-espace.
:::`
      },
      {
        title: r`2. Ce que donne la dimension finie`,
        content: r`:::theoreme
Sur un espace vectoriel de dimension finie, toutes les normes sont équivalentes.
:::

:::corollaire
Soit $E$ un espace normé de dimension finie.
• $E$ est **complet**.
• Ses parties **compactes** sont exactement ses parties fermées et bornées ; toute suite bornée a une valeur d'adhérence.
• Toute application **linéaire** de $E$ dans un espace normé quelconque est **continue**. De même pour une application multilinéaire sur un produit de tels espaces, et pour une fonction polynomiale en les coordonnées.
:::

:::corollaire Sous-espaces de dimension finie
Dans un espace normé **quelconque**, tout sous-espace de dimension finie est fermé, et la distance d'un point à ce sous-espace est atteinte.
:::

:::exemple
Sur $\mathcal{M}_n(\mathbb{K})$, on choisit la norme la plus commode : la convergence équivaut à celle des coefficients. Ainsi $A \mapsto \det A$ est continue, et $GL_n(\mathbb{K})$ est ouvert.
:::

:::contre-exemple En dimension infinie, tout tombe en défaut
Il existe des normes non équivalentes, des formes linéaires discontinues, des sous-espaces non fermés (les polynômes dans $\mathcal{C}([0 ; 1])$ avec la norme uniforme), et la boule unité fermée n'est jamais compacte.
:::`
      },
      {
        title: r`3. Applications linéaires continues`,
        content: r`:::theoreme
Pour $u : E \to F$ linéaire entre espaces normés, sont équivalents :
• $u$ est continue ;
• $u$ est continue en $0$ ;
• $u$ est bornée sur la boule unité ;
• il existe $C$ tel que $\|u(x)\| \leq C\|x\|$ pour tout $x$ ;
• $u$ est lipschitzienne.
:::

:::definition Norme subordonnée
C'est la plus petite constante $C$ possible :
$$\|u\| = \sup_{x \neq 0} \frac{\|u(x)\|}{\|x\|} = \sup_{\|x\| \leq 1} \|u(x)\| = \sup_{\|x\| = 1} \|u(x)\| \quad (E \neq \{0\}).$$
Elle vérifie $\|v \circ u\| \leq \|v\|\,\|u\|$. La borne supérieure est atteinte en dimension finie, pas toujours en dimension infinie.
:::

:::propriete Matrices
Pour $A = (a_{ij})$ et la même norme au départ et à l'arrivée :
• $\|A\|_\infty = \max_i \sum_j |a_{ij}|$ (lignes) ;
• $\|A\|_1 = \max_j \sum_i |a_{ij}|$ (colonnes) ;
• $\|A\|_2 = \sqrt{\rho(A^*A)}$.
:::

:::exemple
Pour $A = \begin{pmatrix} 1 & -2 \\ 0 & 2 \end{pmatrix}$, $\|A\|_\infty = 3$ et $\|A\|_1 = 4$. Comme $A^{\mathsf T}A = \begin{pmatrix} 1 & -2 \\ -2 & 8 \end{pmatrix}$, $\|A\|_2 = \sqrt{\frac{9 + \sqrt{65}}{2}} \approx 2{,}92$.
:::

:::propriete Formes linéaires
Une forme linéaire $\varphi$ est continue si et seulement si son noyau est **fermé** ; sinon, son noyau est dense. Si $\varphi$ est continue et non nulle, $d(x, \ker \varphi) = \frac{|\varphi(x)|}{\|\varphi\|}$.
:::

:::contre-exemple Applications linéaires discontinues
• $P \mapsto P'$ sur $\mathbb{R}[X]$ muni de $\sup_{[0 ; 1]} |P|$ : $X^n$ est de norme $1$, et sa dérivée de norme $n$.
• $f \mapsto f(0)$ sur $\mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$ : des pics en $0$, de hauteur $1$, ont une intégrale aussi petite que l'on veut.
:::`
      },
      {
        title: r`4. Espaces de Banach`,
        content: r`:::definition
Un **espace de Banach** est un espace normé complet.
:::

:::theoreme Critère des séries
$E$ est complet si et seulement si toute série absolument convergente d'éléments de $E$ converge.
:::

:::exemple Espaces de Banach usuels
• les espaces de dimension finie ; $\ell^p$ pour $1 \leq p \leq +\infty$ ;
• l'espace $\mathcal{C}_b(X, F)$ des fonctions continues bornées à valeurs dans un Banach $F$, avec la norme uniforme ;
• $\mathcal{L}_c(E, F)$ avec la norme subordonnée, dès que **$F$** est un Banach ;
• $\mathcal{C}^1([0 ; 1])$ avec la norme $\|f\|_\infty + \|f'\|_\infty$ ; tout sous-espace fermé d'un Banach.
:::

:::contre-exemple Espaces non complets
$\mathcal{C}([0 ; 1])$ avec $\|\cdot\|_1$ ou $\|\cdot\|_2$ ; $\mathcal{C}^1([0 ; 1])$ avec $\|\cdot\|_\infty$ ; $\mathbb{R}[X]$ avec n'importe quelle norme.
:::

:::theoreme Série de Neumann
Soit $E$ un Banach et $u \in \mathcal{L}_c(E)$ tel que $\|u\| < 1$. Alors $\mathrm{id} - u$ est bijective, d'inverse continu
$$(\mathrm{id} - u)^{-1} = \sum_{n=0}^{+\infty} u^n, \qquad \|(\mathrm{id} - u)^{-1}\| \leq \frac{1}{1 - \|u\|}.$$
:::

:::demonstration
1. $\|u^n\| \leq \|u\|^n$ : la série $\sum u^n$ converge absolument. **Comme $\mathcal{L}_c(E)$ est complet**, elle converge vers un $s \in \mathcal{L}_c(E)$.
2. $(\mathrm{id} - u)\displaystyle\sum_{n=0}^N u^n = \mathrm{id} - u^{N+1} \to \mathrm{id}$, donc $(\mathrm{id} - u)s = \mathrm{id}$. De même $s(\mathrm{id} - u) = \mathrm{id}$.
3. $\|s\| \leq \displaystyle\sum_{n = 0}^{+\infty} \|u\|^n = \frac{1}{1 - \|u\|}$.
:::

:::corollaire
L'ensemble des éléments inversibles de $\mathcal{L}_c(E)$ est ouvert, et $u \mapsto u^{-1}$ y est continue.
:::

L'exponentielle $\sum \frac{u^n}{n!}$ est définie de la même façon, comme somme d'une série absolument convergente.

:::question Pour montrer que $\mathcal{L}_c(E, F)$ est complet, a-t-on besoin que $E$ le soit ?
Non, seulement $F$. Si $(u_n)$ est de Cauchy, $(u_n(x))$ est de Cauchy dans $F$ pour chaque $x$ : c'est là qu'il faut une limite. Elle définit une application linéaire $u$, et $\|u_n - u\| \to 0$ s'obtient en faisant tendre $m$ vers l'infini dans $\|u_n(x) - u_m(x)\| \leq \varepsilon\|x\|$.
:::`
      },
      {
        title: r`5. Compacité en dimension infinie : théorèmes de Riesz et d'Ascoli`,
        scope: 'externe',
        content: r`:::theoreme Riesz
La boule unité fermée d'un espace normé $E$ est compacte **si et seulement si** $E$ est de dimension finie.
:::

:::lemme
Si $F$ est un sous-espace fermé strict de $E$ et $0 < \theta < 1$, il existe $x$ tel que $\|x\| = 1$ et $d(x, F) \geq \theta$.
:::

En appliquant ce lemme de proche en proche, on construit dans la boule unité une suite sans sous-suite convergente. Conséquence : dans un espace normé de dimension infinie, tout compact est d'intérieur vide.

:::theoreme Ascoli
Soit $K$ un espace métrique compact et $\mathcal{A}$ une partie de $\mathcal{C}(K, \mathbb{K}^m)$, muni de la norme uniforme. Alors $\overline{\mathcal{A}}$ est compacte si et seulement si :
• $\mathcal{A}$ est **équicontinue** : pour tous $x \in K$ et $\varepsilon > 0$, il existe $\delta > 0$ tel que $d(x, y) < \delta$ entraîne $\|f(x) - f(y)\| \leq \varepsilon$ **pour tout** $f \in \mathcal{A}$ ;
• pour tout $x \in K$, l'ensemble $\{f(x) : f \in \mathcal{A}\}$ est borné.
:::

:::idee Preuve de la condition suffisante
On extrait, par un procédé diagonal, une sous-suite qui converge en tout point d'une partie dénombrable dense de $K$. L'équicontinuité et la compacité de $K$ montrent que cette sous-suite est uniformément de Cauchy.
:::

:::exemple
Une suite de fonctions de classe $\mathcal{C}^1$ sur $[0 ; 1]$, bornée ainsi que la suite de ses dérivées, a une sous-suite uniformément convergente. La limite est lipschitzienne, mais pas forcément dérivable.
:::

:::contre-exemple Sans équicontinuité
La suite $f_n(t) = t^n$ est bornée dans $\mathcal{C}([0 ; 1])$, mais n'a aucune sous-suite uniformément convergente : la limite simple n'est pas continue en $1$.
:::`
      },
      {
        title: r`6. Espaces préhilbertiens`,
        content: r`Un produit scalaire est noté $\langle x, y \rangle$, linéaire par rapport à la première variable (et semi-linéaire par rapport à la seconde si $\mathbb{K} = \mathbb{C}$).

:::theoreme Cauchy-Schwarz
$|\langle x, y \rangle| \leq \|x\|\,\|y\|$, avec égalité si et seulement si $x$ et $y$ sont liés.
:::

:::propriete Identité du parallélogramme
$\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$. Elle caractérise les normes issues d'un produit scalaire.
:::

:::contre-exemple Une norme non euclidienne
Dans $\mathbb{R}^2$ avec $\|\cdot\|_\infty$, pour $x = (1, 0)$ et $y = (0, 1)$, le membre de gauche vaut $1 + 1 = 2$ et celui de droite $4$. De même, $\|\cdot\|_1$ donne $8$ et $4$.
:::

:::theoreme Projection sur un sous-espace de dimension finie
Si $(e_1, \dots, e_n)$ est une base orthonormée de $F$, alors $E = F \oplus F^\perp$, le projeté de $x$ est $p(x) = \sum_{i=1}^n \langle x, e_i \rangle e_i$, et
$$d(x, F)^2 = \|x - p(x)\|^2 = \|x\|^2 - \sum_{i=1}^n |\langle x, e_i \rangle|^2.$$
:::

:::corollaire Bessel
Pour une famille orthonormale $(e_i)$, $\sum_i |\langle x, e_i \rangle|^2 \leq \|x\|^2$.
:::

:::methode Deux façons de projeter
• **Gram-Schmidt** : de toute famille libre finie ou dénombrable, on déduit une famille orthonormale qui engendre les mêmes sous-espaces successifs, puis on applique la formule.
• **Équations normales** : sans base orthonormée, on écrit que $x - p(x)$ est orthogonal à chaque vecteur d'une base de $F$, et on résout le système.
:::

:::exemple
Projeté de $X^2$ sur $\mathbb{R}_1[X]$ pour $\langle P, Q \rangle = \int_0^1 PQ$ : les conditions $\frac 13 = \frac a2 + b$ et $\frac 14 = \frac a3 + \frac b2$ donnent $a = 1$ et $b = -\frac 16$. Le projeté est $X - \frac 16$.
:::`
      },
      {
        title: r`7. Espaces de Hilbert : projection`,
        scope: 'externe',
        content: r`:::definition
Un **espace de Hilbert** est un espace préhilbertien complet : $\mathbb{K}^n$, $\ell^2$, $L^2(\mu)$.
:::

:::theoreme Projection sur un convexe fermé
Soit $C$ un convexe **fermé non vide** d'un Hilbert $H$ et $x \in H$. Il existe un unique $p \in C$ tel que $\|x - p\| = d(x, C)$. Il est caractérisé par
$$p \in C \quad \text{et} \quad \operatorname{Re}\langle x - p, y - p \rangle \leq 0 \text{ pour tout } y \in C.$$
L'application $x \mapsto p$ est $1$-lipschitzienne.
:::

${FIG_PROJECTION}

:::corollaire Sous-espaces
• Si $F$ est un sous-espace **fermé**, $H = F \oplus F^\perp$ et $F^{\perp\perp} = F$.
• Pour un sous-espace quelconque, $F^{\perp\perp} = \overline{F}$. En particulier, $F$ est **dense si et seulement si** $F^\perp = \{0\}$.
:::

:::exemple
Dans $\ell^2$, soit $F$ le sous-espace des suites à support fini. Si $y \in F^\perp$, $y_n = \langle y, e_n \rangle = 0$ pour tout $n$ : $F^\perp = \{0\}$, donc $F$ est dense.
:::`
      },
      {
        title: r`8. Espaces de Hilbert : dualité`,
        scope: 'externe',
        content: r`:::theoreme Représentation de Riesz
Pour toute forme linéaire **continue** $\varphi$ sur un Hilbert $H$, il existe un unique $a \in H$ tel que $\varphi(x) = \langle x, a \rangle$ pour tout $x$. De plus $\|\varphi\| = \|a\|$.
:::

:::corollaire Adjoint
Tout $u \in \mathcal{L}_c(H)$ a un unique **adjoint** $u^* \in \mathcal{L}_c(H)$, défini par $\langle u(x), y \rangle = \langle x, u^*(y) \rangle$. On a $\|u^*\| = \|u\|$ et $(\operatorname{Im} u)^\perp = \ker u^*$.
:::

:::exemple
Dans $\ell^2(\mathbb{N})$, l'adjoint du décalage $u(x_0, x_1, \dots) = (0, x_0, x_1, \dots)$ est $u^*(y_0, y_1, \dots) = (y_1, y_2, \dots)$. Ici $\ker u^* = \mathbb{K}e_0$ est bien l'orthogonal de $\operatorname{Im}u$.
:::

:::contre-exemple La complétude est indispensable
Soit $\mathbb{R}^{(\mathbb{N}^*)}$ l'espace des suites à support fini, muni du produit scalaire de $\ell^2$. La forme $\varphi(x) = \sum \frac{x_n}{n}$ y est continue, mais elle n'est pas représentée par une suite à support fini. Son noyau $F$ est fermé, strict, et $F^\perp = \{0\}$.
:::`
      },
      {
        title: r`9. Bases hilbertiennes`,
        scope: 'externe',
        content: r`:::definition
Une **base hilbertienne** d'un Hilbert $H$ est une famille orthonormale $(e_i)$ **totale** : le sous-espace qu'elle engendre est dense.
:::

:::theoreme Caractérisations
Pour une famille orthonormale $(e_n)_{n \in \mathbb{N}}$, sont équivalents :
• $(e_n)$ est une base hilbertienne ;
• $\{e_n : n \in \mathbb{N}\}^\perp = \{0\}$ ;
• pour tout $x \in H$, $x = \sum_{n} \langle x, e_n \rangle e_n$ (convergence en norme) ;
• pour tout $x \in H$, $\|x\|^2 = \sum_n |\langle x, e_n \rangle|^2$ (**Parseval**).
:::

:::propriete Existence
Si $H$ est de dimension infinie, il a une base hilbertienne dénombrable si et seulement s'il est **séparable**. L'application $x \mapsto (\langle x, e_n \rangle)_n$ est alors une isométrie bijective de $H$ sur $\ell^2$.
:::

:::exemple
• La famille canonique de $\ell^2$.
• Les fonctions $x \mapsto e^{inx}$, $n \in \mathbb{Z}$, dans $L^2(\mathbb{R}/2\pi\mathbb{Z})$ muni de $\frac{1}{2\pi}\int_0^{2\pi} f\bar g$.
• Les polynômes orthogonaux normalisés de la partie 10.
:::

:::attention Ce n'est pas une base algébrique
Dans $\ell^2$, la suite $\left(\frac{1}{n}\right)$ est somme d'une série de multiples des $e_n$, mais elle n'en est pas combinaison linéaire **finie**.
:::`
      },
      {
        title: r`10. Polynômes orthogonaux`,
        content: r`Soit $I$ un intervalle non réduit à un point et $\rho : I \to {]0 ; +\infty[}$ une fonction continue telle que $\int_I |x|^n \rho(x)\,dx < +\infty$ pour tout $n$. On munit $\mathbb{R}[X]$ du produit scalaire $\langle P, Q \rangle = \int_I PQ\rho$.

:::theoreme
Il existe une unique suite de polynômes **unitaires** $P_n$, avec $\deg P_n = n$, deux à deux orthogonaux. De plus :
• $P_n$ est orthogonal à $\mathbb{R}_{n-1}[X]$, et $\|P_n\| = d(X^n, \mathbb{R}_{n-1}[X])$ ;
• $P_n$ a $n$ racines réelles **simples**, toutes à l'intérieur de $I$. Ce sont les nœuds des méthodes de quadrature de Gauss.
:::

:::propriete Récurrence à trois termes
Pour $n \geq 1$, $P_{n+1} = (X - a_n)P_n - b_n P_{n-1}$, avec $a_n = \frac{\langle XP_n, P_n \rangle}{\|P_n\|^2}$ et $b_n = \frac{\|P_n\|^2}{\|P_{n-1}\|^2}$.
:::

:::exemple Familles classiques
| Famille | Intervalle | Poids | $P_1$ | $P_2$ |
| --- | --- | --- | --- | --- |
| Legendre | $[-1 ; 1]$ | $1$ | $X$ | $X^2 - \frac{1}{3}$ |
| Tchebychev | $]-1 ; 1[$ | $\frac{1}{\sqrt{1 - x^2}}$ | $X$ | $X^2 - \frac{1}{2}$ |
| Laguerre | $[0 ; +\infty[$ | $e^{-x}$ | $X - 1$ | $X^2 - 4X + 2$ |
| Hermite | $\mathbb{R}$ | $e^{-x^2}$ | $X$ | $X^2 - \frac{1}{2}$ |
:::

:::propriete Totalité
Sur un **segment**, le théorème de Weierstrass montre que, pour toute fonction continue $f$, les projections de $f$ sur $\mathbb{R}_n[X]$ convergent vers $f$ pour la norme $\|\cdot\|$. Sur un intervalle non borné, une condition de décroissance du poids est nécessaire.
:::

:::question Pourquoi $a_n = 0$ pour Legendre, Tchebychev et Hermite, mais pas pour Laguerre ?
Pour les trois premières, l'intervalle est symétrique et le poids est pair. Par unicité, $P_n(-X) = (-1)^nP_n(X)$ : $XP_n^2$ est impair et son intégrale contre le poids est nulle. L'intervalle de Laguerre n'est pas symétrique : $a_n$ est un quotient d'intégrales strictement positives.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer la norme d\'une forme linéaire, et dire si elle est atteinte',
        example: r`$\varphi(f) = \displaystyle\int_0^{1/2} f(t)\,dt - \int_{1/2}^1 f(t)\,dt$ sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$, muni de $\|\cdot\|_\infty$ puis de $\|\cdot\|_1$.`,
        steps: [
          r`**1. Majorer.** Pour la norme uniforme, $|\varphi(f)| \leq \int_0^1 |f| \leq \|f\|_\infty$. Donc $\varphi$ est continue et $\|\varphi\| \leq 1$.`,
          r`**2. Approcher la borne.** On voudrait $f = 1$ sur $[0 ; \frac12]$ et $f = -1$ sur $]\frac12 ; 1]$, mais $f$ doit être continue. Soit $f_n$ égale à $1$ sur $[0 ; \frac12 - \frac1n]$, à $-1$ sur $[\frac12 + \frac1n ; 1]$ et affine entre les deux ($n \geq 2$). Alors $\|f_n\|_\infty = 1$ et $\varphi(f_n) = 1 - \frac{1}{n}$. Donc $\|\varphi\| = 1$.`,
          r`**3. La norme est-elle atteinte ?** Si $\|f\|_\infty \leq 1$ et $\varphi(f) = 1$, alors $\int_0^{1/2}(1 - f) + \int_{1/2}^1 (1 + f) = 0$. Ces fonctions sont continues et positives, donc $f = 1$ sur $[0 ; \frac12]$ et $f = -1$ sur $[\frac12 ; 1]$ : impossible en $\frac12$. La norme n'est **pas atteinte**.`,
          r`**4. Changer de norme.** Pour $\|\cdot\|_1$, on a encore $|\varphi(f)| \leq \|f\|_1$, mais cette fois toute fonction positive, non nulle et nulle sur $[\frac12 ; 1]$ donne l'égalité : la norme vaut $1$ et elle est atteinte.`,
          r`**À retenir.** Une majoration ne suffit jamais : il faut un vecteur qui réalise l'égalité, ou une suite de vecteurs qui s'en approche. Préciser toujours les normes utilisées.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'un espace normé est complet, ou qu\'il ne l\'est pas',
        example: r`$\mathcal{C}^1([0 ; 1], \mathbb{R})$ muni de $N(f) = \|f\|_\infty + \|f'\|_\infty$, puis de $\|\cdot\|_\infty$.`,
        steps: [
          r`**1. Partir d'une suite de Cauchy.** Soit $(f_n)$ de Cauchy pour $N$. Les suites $(f_n)$ et $(f_n')$ sont de Cauchy dans $\mathcal{C}([0 ; 1])$ pour la norme uniforme, qui est complète : elles convergent uniformément vers des fonctions continues $f$ et $g$.`,
          r`**2. Identifier la limite.** Pour tout $x$, $f_n(x) = f_n(0) + \int_0^x f_n'(t)\,dt$. À la limite, par convergence uniforme sur un segment, $f(x) = f(0) + \int_0^x g(t)\,dt$. Donc $f$ est de classe $\mathcal{C}^1$ et $f' = g$.`,
          r`**3. Vérifier la convergence pour la bonne norme.** $N(f_n - f) = \|f_n - f\|_\infty + \|f_n' - g\|_\infty \to 0$ : l'espace est complet. Trouver une limite simple ne suffit pas.`,
          r`**4. Réfuter la complétude.** Pour $\|\cdot\|_\infty$, on pose $h_n(t) = \sqrt{(t - \frac12)^2 + \frac{1}{n^2}}$. Alors $0 \leq h_n(t) - |t - \frac12| \leq \frac1n$ : $(h_n)$ converge uniformément vers $h : t \mapsto |t - \frac12|$. Elle est donc de Cauchy dans $\mathcal{C}^1$. Si elle convergeait dans $\mathcal{C}^1$ pour cette norme, ce serait vers $h$, par unicité de la limite dans $\mathcal{C}([0 ; 1])$ ; or $h$ n'est pas dérivable en $\frac12$.`,
          r`**5. Conséquence.** Les normes $N$ et $\|\cdot\|_\infty$ ne sont pas équivalentes sur $\mathcal{C}^1([0 ; 1])$ : la complétude se conserve par équivalence des normes.`
        ]
      },
      {
        title: 'Méthode : Calculer une distance par projection orthogonale',
        example: r`Calcul de $m = \displaystyle\inf_{(a, b) \in \mathbb{R}^2} \int_0^{+\infty} (t^2 - at - b)^2 e^{-t}\,dt$.`,
        steps: [
          r`**1. Reconnaître une distance.** Sur $\mathbb{R}[X]$, $\langle P, Q \rangle = \int_0^{+\infty} P(t)Q(t)e^{-t}\,dt$ est un produit scalaire, et $m = d(X^2, \mathbb{R}_1[X])^2$. Le sous-espace est de dimension finie : la borne est atteinte, en un seul point $aX + b$.`,
          r`**2. Écrire les équations normales.** On rappelle que $\int_0^{+\infty} t^n e^{-t}\,dt = n!$. L'orthogonalité de $X^2 - aX - b$ à $1$ et à $X$ donne $2 - a - b = 0$ et $6 - 2a - b = 0$, d'où $a = 4$ et $b = -2$.`,
          r`**3. Calculer la distance.** Comme $X^2 - aX - b$ est orthogonal à $aX + b$, $m = \langle X^2, X^2 - 4X + 2 \rangle = 24 - 4 \times 6 + 2 \times 2 = 4$.`,
          [
            '**4. Contrôle numérique.** On résout le système de Gram et on compare.',
            '',
            '```python',
            'import numpy as np',
            'from math import factorial',
            '',
            '# Gram de (1, X) et produits scalaires avec X^2 : <X^i, X^j> = (i+j)!',
            'G = np.array([[factorial(i + j) for j in range(2)] for i in range(2)], float)',
            'v = np.array([factorial(2 + i) for i in range(2)], float)',
            'b, a = np.linalg.solve(G, v)',
            'print(a, b, factorial(4) - v @ np.array([b, a]))  # 4, -2, 4',
            '```'
          ].join('\n')
        ]
      }
    ],
    developments: [
      {
        title: 'Équivalence des normes en dimension finie et meilleure approximation',
        lessons: agregLecons([203, 206, 208], [221, 224, 225, 432]),
        statement: r`**1.** Sur un $\mathbb{K}$-espace vectoriel $E$ de dimension finie, toutes les normes sont équivalentes.
**2.** Toute application linéaire de $E$ (muni d'une norme quelconque) dans un espace normé est continue.
**3.** Soit $G$ un espace normé et $F$ un sous-espace de dimension finie de $G$. Alors $F$ est complet, donc fermé dans $G$, et, pour tout $x \in G$, il existe $y \in F$ tel que $\|x - y\| = d(x, F)$.`,
        proof: r`:::idee
On compare toute norme $N$ à une norme de référence pour laquelle la compacité est connue. $N$ est continue sur la sphère unité de cette référence : elle y a un minimum strictement positif, d'où l'équivalence.
:::

Le résultat est clair si $E = \{0\}$. Soit $(e_1, \dots, e_n)$ une base de $E$, $n \geq 1$. Pour $x = \sum x_i e_i$, on pose $N_\infty(x) = \max |x_i|$ : c'est une norme, et $(E, N_\infty)$ est isométrique à $\mathbb{K}^n$ muni de $\|\cdot\|_\infty$. On sait, par extractions successives à partir du théorème de Bolzano-Weierstrass dans $\mathbb{K}$, que les fermés bornés de $(\mathbb{K}^n, \|\cdot\|_\infty)$ sont compacts.

**Étape 1 : équivalence des normes.** Il suffit de montrer que toute norme $N$ sur $E$ est équivalente à $N_\infty$.

*Majoration.* Pour $x \in E$, $N(x) \leq \sum |x_i| N(e_i) \leq C\,N_\infty(x)$, avec $C = \sum N(e_i) > 0$. Par conséquent, $|N(x) - N(y)| \leq N(x - y) \leq C\,N_\infty(x - y)$ : la fonction $N : (E, N_\infty) \to \mathbb{R}$ est continue.

*Minoration.* La sphère $S = \{x \in E : N_\infty(x) = 1\}$ est fermée, bornée et non vide dans $(E, N_\infty)$ : elle est compacte. La fonction continue $N$ y atteint son minimum $m = N(x_0)$. Comme $x_0 \neq 0$, on a $m > 0$. Pour $x \neq 0$, le vecteur $\frac{x}{N_\infty(x)}$ est dans $S$, donc $N(x) \geq m\,N_\infty(x)$, ce qui est vrai aussi pour $x = 0$. Ainsi $m N_\infty \leq N \leq C N_\infty$.

**Étape 2 : continuité des applications linéaires.** Soit $u : E \to G$ linéaire. Alors $\|u(x)\| \leq \sum |x_i|\,\|u(e_i)\| \leq \left(\sum \|u(e_i)\|\right) N_\infty(x)$. D'après 1, il existe donc une constante $C'$ telle que $\|u(x)\| \leq C' N(x)$, pour la norme $N$ dont $E$ est muni.

**Étape 3 : sous-espaces de dimension finie.** *$F$ est complet et fermé.* D'après 1, la norme de $G$ restreinte à $F$ est équivalente à une norme $N_\infty$, pour laquelle $F$ est isométrique à $\mathbb{K}^n$, complet. La complétude se conserve par équivalence des normes : $F$ est complet. Si une suite de $F$ converge vers $x \in G$, elle est de Cauchy, donc converge dans $F$, et l'unicité de la limite donne $x \in F$.

*Existence d'une meilleure approximation.* Soit $x \in G$ et $\delta = d(x, F)$. Comme $0 \in F$, on a $\delta \leq \|x\|$. Soit $B = \{y \in F : \|y - x\| \leq \|x\|\}$. C'est une partie de $F$, non vide (elle contient $0$), fermée et bornée.

D'après 1, elle est aussi fermée et bornée pour une norme $N_\infty$ de $F$, donc compacte. La fonction $y \mapsto \|x - y\|$ est continue : elle atteint son minimum sur $B$ en un point $y_0$. Pour $y \in F \setminus B$, $\|x - y\| > \|x\| \geq \|x - y_0\|$. Donc $\|x - y_0\| = d(x, F)$. $\blacksquare$

**Exemple.** Pour $f \in \mathcal{C}([a ; b])$ et $d \in \mathbb{N}$, il existe un polynôme de degré au plus $d$ qui réalise la meilleure approximation uniforme de $f$ parmi les polynômes de degré au plus $d$.`,
        tips: [
          r`Dire clairement sur quel espace et pour quelle norme on affirme la compacité. Utiliser « fermé borné donc compact » pour la norme $N$ serait un cercle vicieux.`,
          r`L'unicité de la meilleure approximation est fausse en général. Dans $\mathbb{R}^2$ muni de $\|\cdot\|_\infty$, avec $F = \mathbb{R}(1, 0)$ et $x = (0, 1)$, tous les points $(s, 0)$ avec $|s| \leq 1$ conviennent. Elle est vraie pour une norme euclidienne.`,
          r`Savoir donner une forme linéaire discontinue et un sous-espace non fermé, pour montrer où la dimension finie intervient.`
        ]
      },
      {
        title: r`Norme d'un opérateur intégral sur $\mathcal{C}([a ; b])$`,
        lessons: agregLecons([201, 208], [225, 429]),
        statement: r`Soit $K : [a ; b]^2 \to \mathbb{R}$ continue ($a < b$) et $E = \mathcal{C}([a ; b], \mathbb{R})$ muni de la norme uniforme. Pour $f \in E$, on pose $(Tf)(x) = \displaystyle\int_a^b K(x, t)f(t)\,dt$. Alors $T$ est une application linéaire continue de $E$ dans $E$ et
$$\|T\| = \max_{x \in [a ; b]} \int_a^b |K(x, t)|\,dt.$$
**Exemple.** Pour $K(x, t) = x - t$ sur $[0 ; 1]^2$, $\|T\| = \frac12$. La forme linéaire $\varphi(f) = \int_0^1 (t - \frac12) f(t)\,dt$ est continue, de norme $\frac14$, et cette norme n'est pas atteinte.`,
        proof: r`:::idee
On majore l'intégrale en plaçant les valeurs absolues. Pour montrer que la borne est la meilleure, on teste $T$ sur une fonction continue qui imite le signe du noyau.
:::

**Étape 1 : $T$ est à valeurs dans $E$.** $K$ est continue sur le compact $[a ; b]^2$, donc uniformément continue (Heine). Soit $\varepsilon > 0$ et $\delta > 0$ tel que $|x - x'| \leq \delta$ entraîne $|K(x, t) - K(x', t)| \leq \varepsilon$ pour tout $t$. Alors, pour $|x - x'| \leq \delta$,
$$|(Tf)(x) - (Tf)(x')| \leq \int_a^b |K(x, t) - K(x', t)|\,|f(t)|\,dt \leq \varepsilon (b - a)\|f\|_\infty.$$
Donc $Tf$ est continue. Le même argument montre que $\kappa(x) = \int_a^b |K(x, t)|\,dt$ est continue sur $[a ; b]$, car $\big||K(x, t)| - |K(x', t)|\big| \leq |K(x, t) - K(x', t)|$. Elle atteint donc son maximum $M$ en un point $x_0$.

**Étape 2 : majoration.** Pour tous $f \in E$ et $x \in [a ; b]$, $|(Tf)(x)| \leq \int_a^b |K(x, t)|\,|f(t)|\,dt \leq \kappa(x)\|f\|_\infty \leq M\|f\|_\infty$. La linéarité de $T$ est claire : $T$ est continue et $\|T\| \leq M$.

**Étape 3 : minoration.** L'idéal serait de prendre pour $f$ le signe de $K(x_0, \cdot)$, qui n'est pas continu en général. On le régularise : pour $\varepsilon > 0$, soit
$$f_\varepsilon(t) = \frac{K(x_0, t)}{|K(x_0, t)| + \varepsilon}.$$
Cette fonction est continue et $\|f_\varepsilon\|_\infty \leq 1$. Pour tout réel $k$, $\frac{k^2}{|k| + \varepsilon} \geq |k| - \varepsilon$, puisque $(|k| - \varepsilon)(|k| + \varepsilon) = k^2 - \varepsilon^2 \leq k^2$. Donc
$$\|T\| \geq \|Tf_\varepsilon\|_\infty \geq (Tf_\varepsilon)(x_0) = \int_a^b \frac{K(x_0, t)^2}{|K(x_0, t)| + \varepsilon}\,dt \geq M - \varepsilon(b - a).$$
On fait tendre $\varepsilon$ vers $0$ : $\|T\| \geq M$.

**Exemple 1.** Ici $\kappa(x) = \int_0^1 |x - t|\,dt = \frac{x^2 + (1-x)^2}{2}$. Cette fonction convexe atteint son maximum sur $[0 ; 1]$ aux extrémités : $\|T\| = \frac12$.

**Exemple 2.** La preuve précédente, avec $K(x, t) = t - \frac12$ indépendant de $x$, donne $\|\varphi\| = \int_0^1 |t - \frac12|\,dt = \frac14$. Supposons $\|f\|_\infty \leq 1$ et $\varphi(f) = \frac14$ (quitte à remplacer $f$ par $-f$). Alors
$$\int_0^1 \left(\left|t - \tfrac12\right| - \left(t - \tfrac12\right)f(t)\right)dt = 0.$$
L'intégrande est continu et positif, donc nul : $f(t) = 1$ pour $t > \frac12$ et $f(t) = -1$ pour $t < \frac12$. C'est impossible pour une fonction continue. $\blacksquare$`,
        tips: [
          r`Prévoir la question « et pour la norme $\|\cdot\|_1$ ? ». La norme de $T$ est alors $\max_t \int_a^b |K(x, t)|\,dx$ : on majore, puis on teste sur des fonctions positives d'intégrale $1$ concentrées près d'un point $t_0$.`,
          r`Faire le parallèle avec les matrices : $\|A\|_\infty = \max_i \sum_j |a_{ij}|$ se démontre de la même façon, avec un vecteur de signes ; en dimension finie, il n'y a rien à régulariser.`,
          r`Le défaut d'atteinte de la norme montre que la boule unité fermée de $E$ n'est pas compacte.`
        ]
      },
      {
        title: r`Théorème de Riesz et sous-espaces propres d'un opérateur intégral`,
        scope: 'externe',
        lessons: agregLecons([203, 206, 208], []),
        statement: r`**1 (lemme).** Soit $E$ un espace normé, $F$ un sous-espace fermé strict de $E$ et $\theta \in {]0 ; 1[}$. Il existe $x \in E$ tel que $\|x\| = 1$ et $d(x, F) \geq \theta$.
**2 (Riesz).** La boule unité fermée de $E$ est compacte si et seulement si $E$ est de dimension finie.
**3 (application).** Soit $K : [0 ; 1]^2 \to \mathbb{C}$ continue et $T$ l'opérateur de $\mathcal{C}([0 ; 1], \mathbb{C})$ défini par $(Tf)(x) = \int_0^1 K(x, t)f(t)\,dt$. Pour tout $\lambda \in \mathbb{C}^*$, le sous-espace $\ker(T - \lambda\,\mathrm{id})$ est de dimension finie.`,
        proof: r`:::idee
En dimension infinie, il reste toujours une direction presque orthogonale à ce que l'on a déjà choisi. On construit ainsi une suite de vecteurs unitaires éloignés les uns des autres, sans sous-suite convergente.
:::

**Étape 1 : le lemme.** Soit $z \in E \setminus F$ et $\delta = d(z, F)$. **Comme $F$ est fermé**, $\delta > 0$. Comme $\frac{\delta}{\theta} > \delta$, il existe $y \in F$ tel que $\delta \leq \|z - y\| \leq \frac{\delta}{\theta}$. Posons $x = \frac{z - y}{\|z - y\|}$. Pour tout $w \in F$,
$$\|x - w\| = \frac{\big\|z - (y + \|z - y\|\,w)\big\|}{\|z - y\|} \geq \frac{\delta}{\|z - y\|} \geq \theta,$$
car $y + \|z - y\|\,w \in F$. Donc $d(x, F) \geq \theta$.

**Étape 2 : théorème de Riesz.** Si $E$ est de dimension finie, sa boule unité fermée est fermée et bornée, donc compacte. Réciproquement, supposons $E$ de dimension infinie.

On construit par récurrence une suite $(x_n)$ de vecteurs unitaires tels que $\|x_n - x_m\| \geq \frac12$ pour $n \neq m$. On choisit $x_0$ unitaire. Si $x_0, \dots, x_n$ sont construits, $F_n = \operatorname{Vect}(x_0, \dots, x_n)$ est de dimension finie, donc fermé, et différent de $E$. Le lemme avec $\theta = \frac12$ fournit $x_{n+1}$ unitaire tel que $d(x_{n+1}, F_n) \geq \frac12$.

La suite $(x_n)$, à valeurs dans la boule unité, n'a aucune sous-suite de Cauchy, donc aucune sous-suite convergente : la boule n'est pas compacte.

**Étape 3 : application.** Soit $N = \ker(T - \lambda\,\mathrm{id})$, muni de la norme uniforme, et $B$ sa boule unité fermée. L'opérateur $T$ est continu, car $\|Tf\|_\infty \leq \|K\|_\infty \|f\|_\infty$ : $N$ est donc fermé dans $\mathcal{C}([0 ; 1], \mathbb{C})$, et $B$ aussi.

*$B$ est équicontinue.* Soit $f \in B$. Comme $f = \frac{1}{\lambda}Tf$, pour tous $x, y \in [0 ; 1]$,
$$|f(x) - f(y)| \leq \frac{1}{|\lambda|}\int_0^1 |K(x, t) - K(y, t)|\,|f(t)|\,dt \leq \frac{1}{|\lambda|} \sup_{t \in [0 ; 1]} |K(x, t) - K(y, t)|.$$
Le majorant ne dépend pas de $f$ et tend vers $0$ quand $|x - y| \to 0$, puisque $K$ est uniformément continue sur le compact $[0 ; 1]^2$ (Heine).

*Conclusion.* De plus, $|f(x)| \leq 1$ pour tous $f \in B$ et $x \in [0 ; 1]$. D'après le théorème d'Ascoli, toute suite de $B$ a une sous-suite uniformément convergente ; la limite est dans $B$, qui est fermée. Donc $B$ est compacte et, d'après 2, $N$ est de dimension finie. $\blacksquare$`,
        tips: [
          r`Avoir la preuve du théorème d'Ascoli en réserve : extraction diagonale sur une partie dénombrable dense, puis équicontinuité uniforme.`,
          r`L'hypothèse $\lambda \neq 0$ est nécessaire : pour $K = 0$, $\ker T$ est l'espace entier.`,
          r`Une majoration explicite, par l'inégalité de Bessel : si $(f_1, \dots, f_n)$ est une famille de $N$ orthonormale pour le produit scalaire de $L^2$, alors $|\lambda|^2 \sum_i |f_i(x)|^2 \leq \int_0^1 |K(x, t)|^2\,dt$ pour tout $x$. En intégrant, $n \leq \frac{1}{|\lambda|^2}\iint |K|^2$.`
        ]
      },
      {
        title: 'Projection sur un convexe fermé et théorème de représentation de Riesz',
        scope: 'externe',
        lessons: agregLecons([205, 208, 213, 253], []),
        statement: r`Soit $H$ un espace de Hilbert réel ou complexe.
**1.** Soit $C$ une partie convexe, fermée et non vide de $H$ et $x \in H$. Il existe un unique $p \in C$ tel que $\|x - p\| = d(x, C)$. C'est l'unique point $p \in C$ tel que $\operatorname{Re}\langle x - p, y - p \rangle \leq 0$ pour tout $y \in C$.
**2.** Si $F$ est un sous-espace vectoriel fermé de $H$, alors $H = F \oplus F^\perp$.
**3.** Pour toute forme linéaire continue $\varphi$ sur $H$, il existe un unique $a \in H$ tel que $\varphi(x) = \langle x, a \rangle$ pour tout $x \in H$. De plus $\|\varphi\| = \|a\|$.`,
        proof: r`:::idee
Une suite minimisante est de Cauchy grâce à l'identité du parallélogramme. La projection obtenue donne un vecteur orthogonal au noyau de $\varphi$, et ce vecteur suffit à représenter $\varphi$.
:::

**Étape 1 : existence de la projection.** Soit $\delta = d(x, C)$ et $(y_n)$ une suite de $C$ telle que $\|x - y_n\| \to \delta$. L'identité du parallélogramme appliquée à $x - y_n$ et $x - y_m$ donne
$$\|y_n - y_m\|^2 = 2\|x - y_n\|^2 + 2\|x - y_m\|^2 - 4\left\|x - \frac{y_n + y_m}{2}\right\|^2.$$
**Par convexité**, $\frac{y_n + y_m}{2} \in C$, donc le dernier terme est au plus $-4\delta^2$ :
$$\|y_n - y_m\|^2 \leq 2\|x - y_n\|^2 + 2\|x - y_m\|^2 - 4\delta^2 \xrightarrow[n, m \to +\infty]{} 0.$$
La suite $(y_n)$ est de Cauchy ; **$H$ est complet et $C$ est fermé**, donc $y_n \to p \in C$, et $\|x - p\| = \delta$.

**Étape 2 : unicité.** Si $p$ et $q$ conviennent, la même identité donne $\|p - q\|^2 \leq 2\delta^2 + 2\delta^2 - 4\delta^2 = 0$.

**Étape 3 : caractérisation.** Soit $y \in C$. Pour $t \in {]0 ; 1]}$, $p + t(y - p) \in C$, donc
$$\delta^2 \leq \|x - p - t(y - p)\|^2 = \delta^2 - 2t\operatorname{Re}\langle x - p, y - p\rangle + t^2\|y - p\|^2.$$
On divise par $t$ et on fait tendre $t$ vers $0$ : $\operatorname{Re}\langle x - p, y - p\rangle \leq 0$. Réciproquement, si $p \in C$ vérifie cette inégalité pour tout $y \in C$, alors $\|x - y\|^2 = \|x - p\|^2 - 2\operatorname{Re}\langle x - p, y - p\rangle + \|y - p\|^2 \geq \|x - p\|^2$, donc $\|x - p\| = d(x, C)$.

**Étape 4 : sous-espace fermé (point 2).** $F$ est convexe, fermé et non vide. Soit $x \in H$ et $p$ sa projection sur $F$. Pour $z \in F$, $p + z \in F$, donc $\operatorname{Re}\langle x - p, z\rangle \leq 0$. On applique ceci à $-z$ : $\operatorname{Re}\langle x - p, z\rangle = 0$ ; si $\mathbb{K} = \mathbb{C}$, on l'applique aussi à $iz$ : la partie imaginaire est nulle.

Donc $x - p \in F^\perp$ et $x = p + (x - p) \in F + F^\perp$. Enfin, si $z \in F \cap F^\perp$, alors $\langle z, z\rangle = 0$ et $z = 0$.

**Étape 5 : représentation de Riesz (point 3).** *Unicité.* Si $\langle x, a\rangle = \langle x, a'\rangle$ pour tout $x$, on prend $x = a - a'$ : $\|a - a'\|^2 = 0$.
*Existence.* Si $\varphi = 0$, on prend $a = 0$. Sinon, $F = \ker\varphi$ est un sous-espace fermé, car $\varphi$ est continue, et $F \neq H$. D'après 2, $F^\perp \neq \{0\}$ ; soit $e \in F^\perp$ unitaire.

On a $\varphi(e) \neq 0$, car $F \cap F^\perp = \{0\}$. Pour $x \in H$, le vecteur $x - \frac{\varphi(x)}{\varphi(e)}e$ appartient à $\ker\varphi$ : il est orthogonal à $e$, ce qui donne $\langle x, e\rangle = \frac{\varphi(x)}{\varphi(e)}$. Donc $\varphi(x) = \varphi(e)\langle x, e\rangle = \langle x, a\rangle$ avec $a = \overline{\varphi(e)}\,e$.
*Norme.* Par Cauchy-Schwarz, $|\varphi(x)| \leq \|a\|\,\|x\|$, donc $\|\varphi\| \leq \|a\|$ ; et $\varphi(a) = \|a\|^2$ donne $\|\varphi\| \geq \|a\|$. $\blacksquare$`,
        tips: [
          r`Repérer les trois hypothèses au moment où elles servent : convexité (milieu), complétude (suite de Cauchy), fermeture (limite dans $C$).`,
          r`Contre-exemple sans complétude : dans $\mathcal{C}([-1 ; 1])$ avec la norme $\|\cdot\|_2$, le sous-espace fermé $\{f : f = 0 \text{ sur } [-1 ; 0]\}$ et son orthogonal n'engendrent pas l'espace (toute somme est nulle en $0$).`,
          r`Applications à citer : existence de l'adjoint, critère de densité $F^\perp = \{0\}$, théorème de Lax-Milgram.`
        ]
      },
      {
        title: r`Base hilbertienne de polynômes orthogonaux et fonctions de Hermite`,
        scope: 'externe',
        lessons: agregLecons([201, 213, 234, 239, 245, 250], []),
        statement: r`Soit $I$ un intervalle de $\mathbb{R}$ non réduit à un point et $\rho : I \to {]0 ; +\infty[}$ une fonction mesurable. On suppose qu'il existe $\alpha > 0$ tel que
$$\int_I e^{\alpha|x|}\rho(x)\,dx < +\infty.$$
**1.** Les polynômes appartiennent à $L^2(I, \rho)$, et la famille $(p_n)_{n \in \mathbb{N}}$ obtenue par le procédé de Gram-Schmidt à partir de $(x^n)_{n \in \mathbb{N}}$ est une base hilbertienne de $L^2(I, \rho)$.
**2.** Si $(h_n)$ désigne cette famille pour $I = \mathbb{R}$ et $\rho(x) = e^{-x^2}$, les fonctions $x \mapsto h_n(x)e^{-x^2/2}$ forment une base hilbertienne de $L^2(\mathbb{R})$.`,
        proof: r`:::idee
Une fonction orthogonale à tous les polynômes a une transformée de Fourier dont toutes les dérivées en $0$ sont nulles. La décroissance du poids rend cette transformée holomorphe : elle est donc nulle.
:::

**Étape 1 : la famille est bien définie.** Pour tout $n$, la fonction $x \mapsto |x|^{2n}e^{-\alpha|x|}$ est bornée sur $\mathbb{R}$, donc $\int_I |x|^{2n}\rho(x)\,dx < +\infty$ : les polynômes sont dans $L^2(I, \rho)$. Un polynôme nul presque partout sur $I$ a une infinité de racines, donc est nul : la famille $(x^n)$ est libre et le procédé de Gram-Schmidt s'applique.

**Étape 2 : réduction.** L'espace $H = L^2(I, \rho)$ est un espace de Hilbert.

Il suffit de montrer que l'orthogonal de l'ensemble des polynômes est réduit à $\{0\}$ : leur sous-espace est alors dense. Soit donc $f \in H$ telle que $\int_I f(x)x^n\rho(x)\,dx = 0$ pour tout $n \in \mathbb{N}$. Posons $\varphi(x) = f(x)\rho(x)$ si $x \in I$ et $\varphi(x) = 0$ sinon.

**Étape 3 : une fonction holomorphe.** Soit $B = \{z \in \mathbb{C} : |\operatorname{Im} z| < \frac{\alpha}{2}\}$. Pour $z \in B$ et $x \in \mathbb{R}$, $|e^{-izx}| = e^{x\operatorname{Im} z} \leq e^{\alpha|x|/2}$. Posons $g(x) = e^{\alpha|x|/2}|\varphi(x)|$. Par l'inégalité de Cauchy-Schwarz dans $L^2(I, \rho)$,
$$\int_{\mathbb{R}} g(x)\,dx = \int_I e^{\alpha|x|/2}|f(x)|\rho(x)\,dx \leq \left(\int_I e^{\alpha|x|}\rho(x)\,dx\right)^{1/2}\left(\int_I |f(x)|^2\rho(x)\,dx\right)^{1/2} < +\infty.$$
La fonction $F(z) = \int_{\mathbb{R}} \varphi(x)e^{-izx}\,dx$ est donc bien définie sur $B$. Pour presque tout $x$, $z \mapsto \varphi(x)e^{-izx}$ est holomorphe sur $B$, et elle est dominée par $g$, intégrable et indépendante de $z$. Le théorème d'holomorphie sous le signe intégral montre que $F$ est holomorphe sur $B$, et que ses dérivées s'obtiennent en dérivant sous l'intégrale :
$$F^{(n)}(0) = (-i)^n\int_{\mathbb{R}} x^n\varphi(x)\,dx = (-i)^n\int_I x^n f(x)\rho(x)\,dx = 0.$$

**Étape 4 : conclusion.** Toutes les dérivées de $F$ en $0$ sont nulles : $F$ est nulle au voisinage de $0$, donc sur l'ouvert **connexe** $B$ par prolongement analytique. En particulier, $F$ est nulle sur $\mathbb{R}$.

Or, sur $\mathbb{R}$, $F$ est la transformée de Fourier de $\varphi \in L^1(\mathbb{R})$. La transformation de Fourier étant injective sur $L^1(\mathbb{R})$, $\varphi = 0$ presque partout. Comme $\rho > 0$ sur $I$, $f = 0$ presque partout. La famille orthonormale $(p_n)$, qui engendre le sous-espace des polynômes, est donc totale : c'est une base hilbertienne.

**Étape 5 : fonctions de Hermite (point 2).** Le poids $\rho(x) = e^{-x^2}$ vérifie l'hypothèse, avec $\alpha = 1$ par exemple. L'application $U : L^2(\mathbb{R}, e^{-x^2}) \to L^2(\mathbb{R})$ définie par $(Uf)(x) = f(x)e^{-x^2/2}$ est linéaire et isométrique, puisque $\int |f|^2 e^{-x^2} = \int |Uf|^2$.

Elle est bijective, d'inverse $k \mapsto k\,e^{x^2/2}$. Une isométrie linéaire bijective transforme une base hilbertienne en une base hilbertienne : $(Uh_n)$ en est une de $L^2(\mathbb{R})$. $\blacksquare$`,
        tips: [
          r`Le passage à $L^2(\mathbb{R})$ est souvent mal compris : bien écrire l'isométrie $U$, et ne pas dire que les polynômes de Hermite sont dans $L^2(\mathbb{R})$.`,
          r`L'hypothèse exponentielle n'est pas décorative. Pour $\rho(x) = x^{-\ln x}$ sur $]0 ; +\infty[$, la fonction $x \mapsto \sin(2\pi\ln x)$ est orthogonale à tous les polynômes (poser $x = e^{y + (n+1)/2}$ et utiliser la parité).`,
          r`Si $I$ est borné et $\rho$ intégrable, l'hypothèse est automatique, et le théorème de Weierstrass donne une preuve plus élémentaire.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Sur un espace vectoriel de dimension infinie, deux normes distinctes ne sont jamais équivalentes.`, v: false, a: r`Pour toute norme $N$, les normes $N$ et $2N$ sont distinctes et équivalentes. L'énoncé exact est : en dimension infinie, il **existe** des normes non équivalentes.` },
      { q: r`Un sous-espace vectoriel strict d'un espace normé est d'intérieur vide.`, v: true, a: r`Si $F$ contient une boule $B(a, \varepsilon)$, $\varepsilon > 0$, alors $a \in F$ et $F$ contient $B(a, \varepsilon) - a = B(0, \varepsilon)$, puis, par homothétie, tout l'espace.` },
      { q: r`Une forme linéaire dont le noyau est fermé est continue.`, v: true, a: r`Soit $\varphi \neq 0$ et $a$ tel que $\varphi(a) = 1$. Le fermé $\ker\varphi$ ne contient pas $a$ : il existe $\varepsilon > 0$ tel que $B(a, \varepsilon) \cap \ker\varphi = \varnothing$. Si $\|x\| < \varepsilon$ et $|\varphi(x)| \geq 1$, alors $a - \frac{x}{\varphi(x)}$ est dans $B(a, \varepsilon) \cap \ker\varphi$ : absurde. Donc $|\varphi| < 1$ sur $B(0, \varepsilon)$, et $\varphi$ est continue.` },
      { q: r`Dans un espace préhilbertien, tout sous-espace fermé $F$ vérifie $F^{\perp\perp} = F$. (externe)`, v: false, a: r`Vrai dans un Hilbert, faux sans complétude. Sur les suites réelles à support fini, avec le produit scalaire de $\ell^2$, $F = \{x : \sum \frac{x_n}{n} = 0\}$ est fermé et strict. Si $y \in F^\perp$, alors $y$ est orthogonal à $n e_n - m e_m$ pour tous $n, m \geq 1$, donc $n y_n = m y_m$ : $y_n = \frac{c}{n}$, et $c = 0$ car $y$ est à support fini. Ainsi $F^{\perp\perp}$ est l'espace entier.` },
      { q: r`Pour toute application linéaire continue $u$, il existe un vecteur unitaire $x$ tel que $\|u(x)\| = \|u\|$.`, v: false, a: r`Vrai si l'espace de départ est de dimension finie non nulle (compacité de la sphère). Dans $\ell^2$, l'opérateur $u(x) = \left((1 - \frac1n)x_n\right)_{n \geq 1}$ est de norme $1$, mais $\|u(x)\| < \|x\|$ pour tout $x \neq 0$.` },
      { q: r`$\mathcal{C}([0 ; 1])$ muni du produit scalaire $\langle f, g\rangle = \int_0^1 f\bar g$ est un espace de Hilbert.`, v: false, a: r`Il n'est pas complet. Les fonctions $f_n$ nulles sur $[0 ; \frac12]$, égales à $1$ sur $[\frac12 + \frac1n ; 1]$ et affines entre les deux forment une suite de Cauchy. Une limite continue serait nulle sur $[0 ; \frac12]$ et égale à $1$ sur $]\frac12 ; 1]$ : impossible.` },
      { q: r`Soit $E$ un espace de Banach et $u \in \mathcal{L}_c(E)$ tel que $\|u^3\| < 1$. Alors $\mathrm{id} - u$ est bijective.`, v: true, a: r`On a $\mathrm{id} - u^3 = (\mathrm{id} - u)(\mathrm{id} + u + u^2) = (\mathrm{id} + u + u^2)(\mathrm{id} - u)$. La série de Neumann montre que $\mathrm{id} - u^3$ est inversible ; donc $\mathrm{id} - u$ a un inverse à droite et un inverse à gauche.` }
    ],
    traps: [
      r`Commencer une preuve d'équivalence des normes en affirmant que la sphère unité de la norme $N$ étudiée est compacte : c'est précisément ce que le théorème permet de démontrer.`,
      r`Donner une majoration $\|u(x)\| \leq C\|x\|$ et conclure $\|u\| = C$ sans exhiber de vecteur, ou de suite de vecteurs, qui montre que $C$ est optimale.`,
      r`Parler de « la » continuité d'une forme linéaire sans préciser la norme : $f \mapsto f(0)$ est continue sur $\mathcal{C}([0 ; 1])$ pour $\|\cdot\|_\infty$ et discontinue pour $\|\cdot\|_1$.`,
      r`Projeter sur un sous-espace, ou sur un convexe, sans vérifier qu'il est fermé et que l'espace est complet (ou que le sous-espace est de dimension finie).`,
      r`Confondre base hilbertienne et base algébrique, ou croire qu'une série $\sum \langle x, e_n\rangle e_n$ converge toujours absolument : dans $\ell^2$, avec $x = \left(\frac1n\right)$, la série des normes est $\sum \frac1n$.`
    ],
    juryQuestions: [
      { q: r`Donner une norme sur $\mathbb{R}[X]$ pour laquelle $P \mapsto P'$ est continue.`, a: r`Par exemple $N(P) = \sum_{k \geq 0} |P^{(k)}(0)|$. Alors $N(P') = \sum_{k \geq 1} |P^{(k)}(0)| \leq N(P)$. En revanche, aucune norme ne rend continue la multiplication par $X$ **et** la dérivation : l'identité $DM - MD = \mathrm{id}$ donnerait $DM^n - M^nD = nM^{n-1}$, donc $n\|M^{n-1}\| \leq 2\|D\|\,\|M\|\,\|M^{n-1}\|$ pour tout $n$, avec $M^{n-1} \neq 0$ : impossible.` },
      { q: r`Pourquoi $\mathbb{R}[X]$ n'est-il complet pour aucune norme ? Donner un argument dans un cas simple.`, a: r`Pour la norme $\max|a_k|$, la série $\sum \frac{X^k}{2^k}$ est absolument convergente. Si elle convergeait vers $P$ de degré $d$, le coefficient de $X^{d+1}$ dans la différence $S_n - P$ resterait égal à $2^{-d-1}$ pour $n > d$. Le cas général utilise le théorème de Baire : $\mathbb{R}[X]$ est réunion dénombrable des $\mathbb{R}_n[X]$, fermés et d'intérieur vide.` },
      { q: r`Une projection linéaire est-elle toujours continue ? Quelle est la norme d'un projecteur orthogonal non nul ?`, a: r`Non : si $\varphi$ est une forme linéaire discontinue et $\varphi(a) = 1$, le projecteur $x \mapsto \varphi(x)a$ est discontinu. Un projecteur orthogonal non nul est de norme $1$, par le théorème de Pythagore ; et un projecteur continu d'un Hilbert, de norme au plus $1$, est orthogonal.` },
      { q: r`Soit $(e_n)$ une suite orthonormale d'un Hilbert. A-t-elle une limite ? Une sous-suite convergente ?`, a: r`Non : $\|e_n - e_m\| = \sqrt2$ pour $n \neq m$. Pourtant, pour tout $x$, $\langle x, e_n\rangle \to 0$, d'après l'inégalité de Bessel. On dit que $(e_n)$ converge **faiblement** vers $0$.` },
      { q: r`Pourquoi les racines d'un polynôme orthogonal $P_n$ sont-elles réelles, simples et dans l'intervalle ?`, a: r`Soit $x_1, \dots, x_m$ les points intérieurs à $I$ où $P_n$ change de signe, et $Q = \prod(X - x_i)$. Si $m < n$, alors $\langle P_n, Q\rangle = 0$ ; or $P_nQ$ est de signe constant et non nul sur $I$, donc son intégrale contre le poids n'est pas nulle : contradiction. Ainsi $m = n$.` },
      { q: r`Comment utilise-t-on le théorème de projection pour résoudre un problème de moindres carrés ?`, a: r`Minimiser $\|Ax - b\|_2$ revient à projeter $b$ sur $\operatorname{Im}A$, fermé car de dimension finie. La condition d'orthogonalité $Ax - b \perp \operatorname{Im}A$ donne les équations normales $A^{\mathsf T}Ax = A^{\mathsf T}b$, qui ont une unique solution si et seulement si $A$ est injective.` }
    ],
    recap: [
      r`**Dimension finie** : normes équivalentes, complétude, compacts = fermés bornés, linéaire donc continue.`,
      r`Une application linéaire est continue si et seulement si $\|u(x)\| \leq C\|x\|$ ; la meilleure constante est $\|u\|$.`,
      r`Pour calculer $\|u\|$ : majorer, **puis** exhiber un vecteur ou une suite qui atteint ou approche la borne.`,
      r`**Banach** : une série absolument convergente converge ; si $\|u\| < 1$, $(\mathrm{id} - u)^{-1} = \sum u^n$.`,
      r`La boule unité fermée est compacte seulement en dimension finie ; Ascoli remplace « borné » par « borné et équicontinu ».`,
      r`Projection sur un sous-espace de dimension finie : toujours possible. Sur un convexe fermé : dans un espace **complet**.`,
      r`**Hilbert** : $H = F \oplus F^\perp$ si $F$ est fermé ; $F$ est dense si et seulement si $F^\perp = \{0\}$ ; toute forme continue s'écrit $\langle \cdot, a \rangle$.`,
      r`Base hilbertienne : développement en série et égalité de Parseval.`
    ],
    flashcards: [
      { q: 'Quelles propriétés d\'un espace normé viennent de la dimension finie ?', a: r`Normes équivalentes, complétude, compacts = fermés bornés, continuité de toute application linéaire définie sur l'espace, fermeture des sous-espaces.` },
      { q: 'Caractérisation des Banach par les séries ?', a: r`$E$ est complet si et seulement si toute série absolument convergente converge dans $E$.` },
      { q: 'Norme subordonnée d\'une matrice pour les normes 1, 2 et infinie ?', a: r`$\|A\|_1$ : maximum des sommes de modules par **colonne** ; $\|A\|_\infty$ : par **ligne** ; $\|A\|_2 = \sqrt{\rho(A^*A)}$.` },
      { q: 'Énoncé du théorème de Riesz sur la boule unité ? (externe)', a: r`La boule unité fermée d'un espace normé est compacte si et seulement si l'espace est de dimension finie.` },
      { q: 'Énoncé du théorème d\'Ascoli ? (externe)', a: r`$K$ métrique compact : une partie de $\mathcal{C}(K, \mathbb{K}^m)$ est d'adhérence compacte si et seulement si elle est équicontinue et bornée en chaque point.` },
      { q: 'Caractérisation de la projection sur un convexe fermé ? (externe)', a: r`$p \in C$ et $\operatorname{Re}\langle x - p, y - p\rangle \leq 0$ pour tout $y \in C$. Pour un sous-espace : $x - p \perp F$.` },
      { q: 'Critère de densité d\'un sous-espace dans un Hilbert ? (externe)', a: r`$\overline{F} = H$ si et seulement si $F^\perp = \{0\}$. C'est faux si l'espace n'est pas complet.` },
      { q: 'Énoncé du théorème de représentation de Riesz ? (externe)', a: r`Toute forme linéaire continue $\varphi$ sur un Hilbert s'écrit $\varphi = \langle \cdot, a\rangle$ pour un unique $a$, et $\|\varphi\| = \|a\|$.` },
      { q: 'Égalité de Parseval ? (externe)', a: r`Si $(e_n)$ est une base hilbertienne, $\|x\|^2 = \sum_n |\langle x, e_n\rangle|^2$. Pour une famille seulement orthonormale, on a l'inégalité de Bessel.` },
      { q: 'Quand la série de Neumann converge-t-elle ?', a: r`Dès que $E$ est un Banach et $\|u\| < 1$ : alors $(\mathrm{id} - u)^{-1} = \sum_{n \geq 0} u^n$.` }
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
    X(1, 1, 'Norme euclidienne d\'une matrice de rang 1', 'Calculer une norme subordonnée',
      r`Les espaces $\mathbb{R}^3$ et $\mathbb{R}^2$ sont munis de leurs normes euclidiennes. Quelle est la norme subordonnée de $A = \begin{pmatrix} 3 & 6 & 6 \\ 4 & 8 & 8 \end{pmatrix}$ ?`, '15',
      r`Quel est le rang de $A$ ? Écrivez $A$ comme produit d'une colonne par une ligne.`,
      r`Si $A = uv^{\mathsf T}$, alors $Ax = \langle v, x\rangle u$ : appliquez l'inégalité de Cauchy-Schwarz.`,
      r`$A = uv^{\mathsf T}$ avec $u = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$ et $v = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$. Donc $\|Ax\| = |\langle v, x\rangle|\,\|u\| \leq \|u\|\,\|v\|\,\|x\|$, avec égalité pour $x = v$. La norme est $\|u\|\,\|v\| = 5 \times 3 =$ **15**.`),
    Q(2, 1, 'Reconnaître un espace de Banach', 'Montrer qu\'un espace est complet',
      r`Lequel de ces espaces normés est complet ?`,
      [r`$\mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_\infty$`, r`$\mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$`, r`$\mathcal{C}^1([0 ; 1])$ muni de $\|\cdot\|_\infty$`, r`$\mathbb{R}[X]$ muni de $\sup_{[0 ; 1]}|P|$`], 0,
      r`Pour chaque espace, cherchez une suite dont la limite naturelle sort de l'espace.`,
      r`Une limite uniforme de fonctions continues est continue ; une limite uniforme de fonctions de classe $\mathcal{C}^1$, ou de polynômes, peut ne pas être dérivable.`,
      r`Une suite de Cauchy pour la norme uniforme converge uniformément, et la limite est continue : $\mathcal{C}([0 ; 1])$ est complet. Les autres ne le sont pas : pour $\|\cdot\|_1$, on approche une fonction en escalier ; dans $\mathcal{C}^1([0 ; 1])$ et $\mathbb{R}[X]$, des suites convergent uniformément vers $t \mapsto |t - \frac12|$ (pour les polynômes, par le théorème de Weierstrass).`),
    X(3, 1, 'Identité du parallélogramme', 'Calculer dans un espace préhilbertien',
      r`Dans un espace préhilbertien, deux vecteurs vérifient $\|x\| = 3$, $\|y\| = 4$ et $\|x + y\| = 6$. Calculez $\|x - y\|^2$.`, '14',
      r`Développez $\|x + y\|^2$ et $\|x - y\|^2$, puis additionnez.`,
      r`$\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$.`,
      r`$\|x - y\|^2 = 2 \times 9 + 2 \times 16 - 36 = 50 - 36 =$ **14**. (Il est inutile de supposer que l'espace est réel.)`),
    X(4, 2, 'Combinaison d\'évaluations', 'Calculer une norme subordonnée',
      r`Sur $\mathcal{C}([0 ; 1], \mathbb{R})$ muni de la norme uniforme, soit $\varphi(f) = f(0) - 2f\left(\frac12\right) + 3f(1)$. Quelle est la norme de $\varphi$ ?`, '6',
      r`Majorez $|\varphi(f)|$ par l'inégalité triangulaire.`,
      r`Peut-on trouver une fonction continue, comprise entre $-1$ et $1$, qui prend des valeurs imposées en $0$, $\frac12$ et $1$ ?`,
      r`$|\varphi(f)| \leq (1 + 2 + 3)\|f\|_\infty$. La fonction affine par morceaux telle que $f(0) = 1$, $f(\frac12) = -1$ et $f(1) = 1$ est continue, de norme $1$, et $\varphi(f) = 1 + 2 + 3 = 6$. La norme vaut **6**, et elle est atteinte.`),
    X(5, 2, 'Approximation du cube par un polynôme de degré au plus 2', 'Calculer une distance par projection orthogonale',
      r`Calculez $\displaystyle\min_{(a, b, c) \in \mathbb{R}^3} \int_{-1}^1 (t^3 - at^2 - bt - c)^2\,dt$.`, '8/175',
      r`C'est le carré de la distance de $X^3$ à $\mathbb{R}_2[X]$. Utilisez la parité pour réduire le nombre d'inconnues.`,
      r`$X^3 - bX$ est orthogonal à $1$ et à $X^2$ par imparité. Il reste à le rendre orthogonal à $X$.`,
      r`Par parité, $X^3 - bX$ est orthogonal à $1$ et $X^2$. L'orthogonalité à $X$ s'écrit $\frac25 - \frac{2b}{3} = 0$, soit $b = \frac35$. Le projeté est donc $\frac35X$ et le minimum vaut $\langle X^3, X^3 - \frac35X\rangle = \frac27 - \frac35 \times \frac25 = \frac27 - \frac{6}{25} = \frac{50 - 42}{175}$, soit **8/175**.`),
    Q(6, 2, 'Continuité pour la norme de l\'intégrale', 'Étudier la continuité d\'une application linéaire',
      r`$E = \mathcal{C}([0 ; 1], \mathbb{R})$ est muni de $\|f\|_1 = \int_0^1 |f|$. Laquelle de ces formes linéaires est continue sur $E$ ?`,
      [r`$f \mapsto \displaystyle\int_0^1 \cos(t)f(t)\,dt$`, r`$f \mapsto f(0)$`, r`$f \mapsto \displaystyle\int_0^1 \frac{f(t)}{\sqrt t}\,dt$`, r`$f \mapsto \displaystyle\sum_{n=1}^{+\infty} \frac{f(1/n)}{2^n}$`], 0,
      r`Testez chaque forme sur des fonctions positives, d'intégrale petite, concentrées près d'un point.`,
      r`Pour une forme $f \mapsto \int_0^1 gf$, il faut que le poids $g$ soit borné.`,
      r`• **$f \mapsto \int_0^1 \cos(t)f(t)\,dt$ est continue** : $\left|\int_0^1 \cos(t)f(t)\,dt\right| \leq \|f\|_1$.

Pour les deux formes suivantes, on teste $f_n(t) = \max(0, 1 - nt)$, de norme $\|f_n\|_1 = \frac{1}{2n}$.
• $f \mapsto f(0)$ n'est pas continue : $f_n(0) = 1$, alors que $\|f_n\|_1 \to 0$.
• $f \mapsto \int_0^1 \frac{f(t)}{\sqrt t}\,dt$ ne l'est pas : $\int_0^1 \frac{f_n(t)}{\sqrt t}\,dt = \frac{4}{3\sqrt n}$, dont le quotient par $\|f_n\|_1$ tend vers $+\infty$.
• $f \mapsto \sum \frac{f(1/n)}{2^n}$ ne l'est pas : une fonction en pic de hauteur $1$ en $t = 1$ et d'intégrale arbitrairement petite donne une valeur au moins égale à $\frac12$.`),
    X(7, 3, 'Norme d\'un opérateur à noyau affine', 'Calculer une norme subordonnée',
      r`Sur $\mathcal{C}([0 ; 1], \mathbb{R})$ muni de la norme uniforme, soit $(Tf)(x) = \displaystyle\int_0^1 (1 - 6xt)f(t)\,dt$. Calculez $\|T\|$.`, '13/6',
      r`La norme est le maximum sur $x$ de $\int_0^1 |1 - 6xt|\,dt$ : attention à la valeur absolue.`,
      r`La fonction $x \mapsto \int_0^1 |1 - 6xt|\,dt$ est convexe : où une fonction convexe atteint-elle son maximum sur un segment ?`,
      r`$\|T\| = \max_{x \in [0 ; 1]} \kappa(x)$ avec $\kappa(x) = \int_0^1 |1 - 6xt|\,dt$. Chaque fonction $x \mapsto |1 - 6xt|$ est convexe, donc $\kappa$ l'est aussi, et son maximum est atteint en $0$ ou en $1$. On a $\kappa(0) = 1$ et $\kappa(1) = \int_0^{1/6}(1 - 6t)\,dt + \int_{1/6}^1 (6t - 1)\,dt = \frac{1}{12} + \frac{25}{12} = \frac{26}{12}$. Donc $\|T\| =$ **13/6**. Oublier la valeur absolue conduirait à $2$.`),
    X(8, 3, 'Distance à un hyperplan de suites', 'Utiliser une projection dans un espace de Hilbert',
      r`Dans $\ell^2(\mathbb{N})$ réel, soit $F = \left\{x : \displaystyle\sum_{n=0}^{+\infty} \frac{x_n}{2^n} = 0\right\}$ et $e = (1, 0, 0, \dots)$. Calculez $d(e, F)^2$.`, '3/4',
      r`$F$ est l'orthogonal d'un vecteur $a$ de $\ell^2$ : lequel ?`,
      r`$d(e, F)$ est la norme du projeté de $e$ sur la droite $\mathbb{R}a$.`,
      r`$F = a^\perp$ avec $a = (2^{-n})_{n \geq 0}$ et $\|a\|^2 = \sum 4^{-n} = \frac43$. Le projeté de $e$ sur $F^\perp = \mathbb{R}a$ est $\frac{\langle e, a\rangle}{\|a\|^2}a$, de norme $\frac{|\langle e, a\rangle|}{\|a\|}$. Donc $d(e, F)^2 = \frac{1}{4/3}$, soit **3/4**.`),
    X(9, 3, 'Combinaison de l\'identité et d\'un décalage', 'Calculer une norme subordonnée',
      r`Sur $\ell^2(\mathbb{N})$, soit $u$ défini par $(u(x))_n = 3x_n + 4x_{n+1}$. Calculez $\|u\|$.`, '7',
      r`Écrivez $u = 3\,\mathrm{id} + 4S$ où $S$ est un décalage, et majorez.`,
      r`Pour la minoration, testez $u$ sur une suite égale à $1$ sur un long intervalle d'indices et nulle ailleurs.`,
      r`$u = 3\,\mathrm{id} + 4S$ avec $\|S\| \leq 1$, donc $\|u\| \leq 7$. Soit $x^{(N)}$ la suite dont les $N$ premiers termes valent $1$ et les autres $0$ : $\|x^{(N)}\|^2 = N$ et $u(x^{(N)})$ a $N - 1$ termes égaux à $7$ et un terme égal à $3$. Donc $\frac{\|u(x^{(N)})\|^2}{\|x^{(N)}\|^2} = \frac{49(N-1) + 9}{N} \to 49$ et $\|u\| =$ **7**.`),
    X(10, 4, 'Sous-espace où deux normes sont comparables', 'Exploiter la dimension finie',
      r`Soit $F$ un sous-espace de $\mathcal{C}([0 ; 1], \mathbb{R})$ tel que $\|f\|_\infty \leq 3\|f\|_2$ pour tout $f \in F$. Quelle est la plus grande dimension possible de $F$ ?`, '9',
      r`Soit $(f_1, \dots, f_n)$ une famille orthonormale de $F$ pour $\langle f, g\rangle = \int_0^1 fg$. Majorez $\left|\sum c_i f_i(x)\right|$.`,
      r`En choisissant $c_i = f_i(x)$, on obtient $\sum f_i(x)^2 \leq 9$ pour tout $x$ ; il reste à intégrer.`,
      r`Soit $(f_1, \dots, f_n)$ orthonormale dans $F$ et $x \in [0 ; 1]$. Pour $c \in \mathbb{R}^n$, $\left|\sum c_i f_i(x)\right| \leq 3\|c\|_2$. Avec $c_i = f_i(x)$, $\sum f_i(x)^2 \leq 9$. En intégrant sur $[0 ; 1]$, $n \leq 9$ : $F$ est de dimension au plus $9$. Cette valeur est atteinte par $F$ engendré par $1$ et par les fonctions $\sqrt2\cos(2\pi kt)$, $\sqrt2\sin(2\pi kt)$, $1 \leq k \leq 4$ : ces $9$ fonctions sont orthonormales et la somme de leurs carrés vaut $1 + 4 \times 2 = 9$ ; l'inégalité de Cauchy-Schwarz donne $\|f\|_\infty \leq 3\|f\|_2$. La réponse est **9**.`),
    X(11, 4, 'Minimum sous une contrainte ponctuelle', 'Utiliser des polynômes orthogonaux',
      r`Calculez $\displaystyle\min_{(a, b) \in \mathbb{R}^2} \int_0^{+\infty} (1 + at + bt^2)^2 e^{-t}\,dt$.`, '1/3',
      r`Les polynômes de degré au plus $2$ qui valent $1$ en $0$ : écrivez-les dans une base orthonormée pour le poids $e^{-t}$.`,
      r`La base $L_0 = 1$, $L_1 = 1 - t$, $L_2 = 1 - 2t + \frac{t^2}{2}$ est orthonormée, et $L_k(0) = 1$.`,
      r`On vérifie, avec $\int_0^{+\infty} t^n e^{-t}\,dt = n!$, que $L_0 = 1$, $L_1 = 1 - t$ et $L_2 = 1 - 2t + \frac{t^2}{2}$ forment une base orthonormée de $\mathbb{R}_2[X]$. Écrivons $P = c_0L_0 + c_1L_1 + c_2L_2$. La contrainte $P(0) = 1$ s'écrit $c_0 + c_1 + c_2 = 1$ et l'intégrale vaut $c_0^2 + c_1^2 + c_2^2$. Par Cauchy-Schwarz, $1 = (c_0 + c_1 + c_2)^2 \leq 3(c_0^2 + c_1^2 + c_2^2)$, avec égalité pour $c_0 = c_1 = c_2 = \frac13$. Le minimum est **1/3**.`),
    Q(12, 4, 'Suite orthonormale et opérateur de rang fini', 'Distinguer deux convergences dans un espace de Hilbert',
      r`Soit $(e_n)$ une suite orthonormale d'un espace de Hilbert $H$ et $u \in \mathcal{L}_c(H)$ de rang fini. Que peut-on affirmer ?`,
      [r`$u(e_n) \to 0$ en norme`, r`$e_n \to 0$ en norme`, r`$(u(e_n))$ a une valeur d'adhérence, mais peut ne pas tendre vers $0$`, r`$u(e_n) = 0$ pour $n$ assez grand`], 0,
      r`Décrivez les applications linéaires continues de rang fini à l'aide de produits scalaires.`,
      r`Par le théorème de représentation de Riesz, $u(x) = \sum_{i=1}^r \langle x, a_i\rangle b_i$. Que dit l'inégalité de Bessel ?`,
      r`Soit $(b_1, \dots, b_r)$ une base orthonormée de $\operatorname{Im}u$. Alors $u(x) = \sum_i \langle u(x), b_i\rangle b_i = \sum_i \langle x, a_i\rangle b_i$ avec $a_i = u^*(b_i)$. L'inégalité de Bessel donne $\sum_n |\langle a_i, e_n\rangle|^2 \leq \|a_i\|^2$, donc $\langle e_n, a_i\rangle \to 0$ pour chaque $i$, et $u(e_n) \to 0$ en norme. En revanche $\|e_n\| = 1$, et $u(e_n)$ peut ne jamais s'annuler : $u(x) = \langle x, a\rangle a$ avec $a = \sum 2^{-n}e_n$.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-13-ds-01', title: 'Vrai ou faux justifié : normes et complétude', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Il existe une constante $C$ telle que $\sup_{[0 ; 1]}|P| \leq C\displaystyle\int_0^1 |P(t)|\,dt$ pour tout polynôme réel $P$ de degré au plus $10$.
2. Il existe une constante $C$ telle que $\sup_{[0 ; 1]}|P| \leq C\displaystyle\int_0^1 |P(t)|\,dt$ pour tout polynôme réel $P$.
3. Toute application linéaire d'un espace normé dans un espace normé de dimension finie est continue.
4. Dans un espace normé, la somme d'un sous-espace fermé et d'un sous-espace de dimension finie est fermée.
5. Si $E$ est un espace de Banach et si $u, v \in \mathcal{L}_c(E)$ vérifient $v \circ u = \mathrm{id}$, alors $u \circ v = \mathrm{id}$.
6. Si $F$ est un sous-espace d'un espace de Hilbert $H$ et si $F^\perp = \{0\}$, alors $F = H$.`,
      solution: r`**1. Vrai.** Sur $\mathbb{R}_{10}[X]$, de dimension finie, les deux membres définissent des normes. Pour l'intégrale, la séparation vient de ce que $|P|$ est continue et positive : si son intégrale est nulle, $P$ est nul sur $[0 ; 1]$, donc a une infinité de racines. Toutes les normes étant équivalentes, $C$ existe.

**2. Faux.** Pour $P = X^n$, le membre de gauche vaut $1$ et l'intégrale vaut $\frac{1}{n+1}$. Il faudrait $C \geq n + 1$ pour tout $n$.

**3. Faux.** C'est l'espace de **départ** qui doit être de dimension finie. La forme linéaire $P \mapsto P'(1)$ sur $\mathbb{R}[X]$, muni de $\sup_{[0 ; 1]}|P|$, prend la valeur $n$ en $X^n$, de norme $1$ : elle n'est pas continue.

**4. Vrai.** Par récurrence sur la dimension, il suffit de montrer que, si $F$ est fermé et $a \notin F$, alors $F + \mathbb{K}a$ est fermé. Soit $\delta = d(a, F) > 0$. Pour $f \in F$ et $\lambda \in \mathbb{K}$, $\|f + \lambda a\| \geq |\lambda|\delta$ (clair si $\lambda = 0$ ; sinon $\|f + \lambda a\| = |\lambda|\,\|a + \frac{f}{\lambda}\|$). Soit $z_n = f_n + \lambda_n a$ une suite qui converge vers $z$. Alors $|\lambda_n - \lambda_m| \leq \frac1\delta\|z_n - z_m\|$ : $(\lambda_n)$ est de Cauchy, donc converge vers un $\lambda \in \mathbb{K}$. Par suite $f_n = z_n - \lambda_n a \to z - \lambda a$, qui appartient à $F$ puisque $F$ est fermé. Donc $z \in F + \mathbb{K}a$.

**5. Faux.** Dans $\ell^2(\mathbb{N})$, soit $u(x_0, x_1, \dots) = (0, x_0, x_1, \dots)$ et $v(x_0, x_1, \dots) = (x_1, x_2, \dots)$, continues de norme $1$. Alors $v \circ u = \mathrm{id}$, mais $u \circ v(x) = (0, x_1, x_2, \dots)$. (C'est vrai en dimension finie.)

**6. Faux.** On peut seulement conclure que $F$ est dense. Exemple : $H = \ell^2$ et $F$ le sous-espace des suites à support fini. Si $y \in F^\perp$, alors $y_n = \langle y, e_n\rangle = 0$ pour tout $n$, donc $F^\perp = \{0\}$ ; pourtant $\left(2^{-n}\right) \notin F$.`
    },
    {
      id: 'agreg-13-ds-02', title: 'Polynômes de Legendre et approximation quadratique', difficulty: 3, points: 8,
      statement: r`$E = \mathcal{C}([-1 ; 1], \mathbb{R})$ est muni du produit scalaire $\langle f, g\rangle = \displaystyle\int_{-1}^1 f(t)g(t)\,dt$ et de la norme associée $\|\cdot\|$. Pour $n \in \mathbb{N}$, soit $L_n$ la dérivée $n$-ième du polynôme $(X^2 - 1)^n$ (avec $L_0 = 1$).

1. Déterminer le degré et le coefficient dominant de $L_n$. Montrer que $L_n$ est orthogonal à $\mathbb{R}_{n-1}[X]$ pour $n \geq 1$.
2. Montrer que $L_n$ a $n$ racines réelles distinctes, toutes dans $]-1 ; 1[$.
3. Montrer que $\|L_n\|^2 = (2n)!\displaystyle\int_{-1}^1 (1 - t^2)^n\,dt$, puis que $\|L_n\|^2 = \dfrac{2^{2n+1}(n!)^2}{2n+1}$.
4. En déduire la distance de $X^n$ à $\mathbb{R}_{n-1}[X]$ pour $n \geq 1$. Vérifier le résultat pour $n = 2$ par un calcul direct.
5. On pose $\ell_n = \dfrac{L_n}{\|L_n\|}$. Montrer que, pour tout $f \in E$, $\displaystyle\sum_{n=0}^{+\infty}\langle f, \ell_n\rangle^2 = \|f\|^2$.
6. Soit $n \geq 1$ et $f \in E$ non nulle telle que $\displaystyle\int_{-1}^1 f(t)t^k\,dt = 0$ pour $0 \leq k \leq n - 1$. Montrer que $f$ s'annule en au moins $n$ points distincts de $]-1 ; 1[$. Que dire si l'hypothèse est vraie pour tout $k \in \mathbb{N}$ ?`,
      solution: r`**1.** $(X^2 - 1)^n$ est unitaire de degré $2n$, donc $L_n$ est de degré $n$ et de coefficient dominant $\frac{(2n)!}{n!}$. Posons $U = (X^2 - 1)^n$ ; $-1$ et $1$ en sont racines de multiplicité $n$, donc $U^{(k)}(\pm1) = 0$ pour $0 \leq k \leq n - 1$. Pour $P \in \mathbb{R}[X]$, $n$ intégrations par parties, dont les termes de bord sont nuls, donnent
$$\langle L_n, P\rangle = \int_{-1}^1 U^{(n)}P = (-1)^n\int_{-1}^1 UP^{(n)}.$$
Si $\deg P \leq n - 1$, $P^{(n)} = 0$ et $\langle L_n, P\rangle = 0$.

**2.** Pour $n = 0$, rien à prouver. Soit $n \geq 1$ et $x_1, \dots, x_m$ les racines de $L_n$ dans $]-1 ; 1[$ en lesquelles $L_n$ change de signe (racines de multiplicité impaire). Posons $Q = \prod_{i=1}^m (X - x_i)$ (avec $Q = 1$ si $m = 0$). Le polynôme $L_nQ$ garde un signe constant sur $]-1 ; 1[$ et n'est pas nul, donc $\langle L_n, Q\rangle \neq 0$. D'après 1, $\deg Q = m \geq n$. Or $L_n$ est de degré $n$ : $m = n$, et les $n$ racines sont distinctes, dans $]-1 ; 1[$.

**3.** Avec $P = L_n$ dans la formule de la question 1, $P^{(n)} = n! \times \frac{(2n)!}{n!} = (2n)!$, d'où $\|L_n\|^2 = (-1)^n(2n)!\int_{-1}^1 (t^2 - 1)^n\,dt = (2n)!\,I_n$ avec $I_n = \int_{-1}^1 (1 - t^2)^n\,dt$. Pour $n \geq 1$, une intégration par parties donne
$$I_n = \Big[t(1 - t^2)^n\Big]_{-1}^1 + 2n\int_{-1}^1 t^2(1 - t^2)^{n-1}\,dt = 2n(I_{n-1} - I_n),$$
donc $I_n = \frac{2n}{2n+1}I_{n-1}$, avec $I_0 = 2$. Ainsi $I_n = 2\prod_{k=1}^n \frac{2k}{2k+1} = 2\,\frac{(2^n n!)^2}{(2n+1)!}$, et $\|L_n\|^2 = \frac{2^{2n+1}(n!)^2}{2n+1}$.

**4.** Le polynôme $R = X^n - \frac{n!}{(2n)!}L_n$ est de degré au plus $n - 1$, et $X^n - R = \frac{n!}{(2n)!}L_n$ est orthogonal à $\mathbb{R}_{n-1}[X]$ : $R$ est le projeté de $X^n$. Donc
$$d(X^n, \mathbb{R}_{n-1}[X]) = \frac{n!}{(2n)!}\|L_n\| = \frac{2^n(n!)^2}{(2n)!}\sqrt{\frac{2}{2n+1}}.$$
Pour $n = 2$, on trouve $\frac{4 \times 4}{24}\sqrt{\frac25} = \frac23\sqrt{\frac25}$, dont le carré est $\frac{8}{45}$. Calcul direct : le projeté de $X^2$ est la constante $\frac13$ (par parité, puis orthogonalité à $1$), et $\int_{-1}^1 (t^2 - \frac13)^2\,dt = \frac25 - \frac49 + \frac29 = \frac{8}{45}$.

**5.** $(\ell_0, \dots, \ell_n)$ est une base orthonormée de $\mathbb{R}_n[X]$ : c'est une famille orthonormale de $n + 1$ polynômes de $\mathbb{R}_n[X]$. Donc $\|f\|^2 - \sum_{k=0}^n \langle f, \ell_k\rangle^2 = d(f, \mathbb{R}_n[X])^2$. Soit $\varepsilon > 0$. Par le théorème de Weierstrass, il existe un polynôme $P$ tel que $\sup_{[-1 ; 1]}|f - P| \leq \varepsilon$, donc $\|f - P\| \leq \sqrt2\,\varepsilon$. Pour $n \geq \deg P$, $d(f, \mathbb{R}_n[X]) \leq \sqrt2\,\varepsilon$. Donc $d(f, \mathbb{R}_n[X]) \to 0$, ce qui donne l'égalité.

**6.** Supposons que $f$ ait moins de $n$ zéros dans $]-1 ; 1[$. Soit $x_1, \dots, x_m$ ceux où $f$ change de signe : $m \leq n - 1$. Avec $Q = \prod(X - x_i) \in \mathbb{R}_{n-1}[X]$, la fonction $fQ$ est continue, de signe constant et non nulle, donc $\int_{-1}^1 fQ \neq 0$. C'est contraire à l'hypothèse. (Si $f$ a une infinité de zéros, il n'y a rien à démontrer.) Si l'hypothèse est vraie pour tout $k$, alors $\langle f, \ell_n\rangle = 0$ pour tout $n$ et, d'après 5, $\|f\| = 0$ : $f = 0$.`
    },
    {
      id: 'agreg-13-ds-03', title: 'Théorème ergodique dans un espace de Hilbert', difficulty: 4, points: 10,
      statement: r`Soit $H$ un espace de Hilbert complexe et $u \in \mathcal{L}_c(H)$ tel que $\|u\| \leq 1$. On note $u^*$ son adjoint, $P$ la projection orthogonale sur $\ker(u - \mathrm{id})$ et, pour $n \geq 1$, $S_n = \dfrac1n\displaystyle\sum_{k=0}^{n-1}u^k$.

**Partie A**
1. Rappeler pourquoi $\|u^*\| = \|u\|$. En développant $\|u^*(x) - x\|^2$, montrer que $\ker(u - \mathrm{id}) \subset \ker(u^* - \mathrm{id})$, puis qu'il y a égalité.
2. Montrer que $\big(\operatorname{Im}(u - \mathrm{id})\big)^\perp = \ker(u - \mathrm{id})$. En déduire que $H = \ker(u - \mathrm{id}) \oplus \overline{\operatorname{Im}(u - \mathrm{id})}$, somme orthogonale.
3. Montrer que, pour tout $x \in H$, $S_n(x) \to P(x)$ quand $n \to +\infty$.

**Partie B**
4. Montrer que, si $H$ est de dimension finie, $\|S_n - P\| \to 0$.
5. Dans $H = \ell^2(\mathbb{N}^*)$, soit $u(x) = \left(\left(1 - \frac1k\right)x_k\right)_{k \geq 1}$. Déterminer $P$ et montrer que $\|S_n - P\| = 1$ pour tout $n \geq 1$.

**Partie C.** Soit $H = L^2(\mathbb{R}/2\pi\mathbb{Z})$ muni de $\langle f, g\rangle = \dfrac{1}{2\pi}\displaystyle\int_0^{2\pi} f\bar g$, soit $\alpha \in \mathbb{R}$ tel que $\dfrac{\alpha}{2\pi} \notin \mathbb{Q}$, et $u(f) : x \mapsto f(x + \alpha)$.
6. Déterminer $\ker(u - \mathrm{id})$ à l'aide des coefficients de Fourier. En déduire la limite dans $H$ de $\dfrac1n\displaystyle\sum_{k=0}^{n-1}f(\cdot + k\alpha)$.
7. On suppose $f$ continue. Montrer que la convergence de la question 6 est uniforme. On pourra commencer par les polynômes trigonométriques.`,
      solution: r`**1.** Pour tout $y$, $\|u^*(y)\|^2 = \langle u(u^*(y)), y\rangle \leq \|u\|\,\|u^*(y)\|\,\|y\|$, donc $\|u^*\| \leq \|u\|$ ; comme $u^{**} = u$, il y a égalité. Soit $x$ tel que $u(x) = x$. Alors
$$\|u^*(x) - x\|^2 = \|u^*(x)\|^2 - 2\operatorname{Re}\langle u^*(x), x\rangle + \|x\|^2 = \|u^*(x)\|^2 - 2\operatorname{Re}\langle x, u(x)\rangle + \|x\|^2 \leq \|x\|^2 - 2\|x\|^2 + \|x\|^2 = 0.$$
Donc $u^*(x) = x$. L'inclusion s'applique aussi à $u^*$, de norme au plus $1$ et d'adjoint $u$, ce qui donne l'inclusion inverse.

**2.** $y \in \big(\operatorname{Im}(u - \mathrm{id})\big)^\perp$ équivaut à $\langle (u - \mathrm{id})(x), y\rangle = 0$ pour tout $x$, soit $\langle x, (u^* - \mathrm{id})(y)\rangle = 0$ pour tout $x$, soit $u^*(y) = y$, soit $u(y) = y$ d'après 1. Soit $G = \overline{\operatorname{Im}(u - \mathrm{id})}$, sous-espace fermé. Son orthogonal est celui de $\operatorname{Im}(u - \mathrm{id})$, par continuité du produit scalaire, soit $\ker(u - \mathrm{id})$. Le théorème de projection donne $H = G \oplus G^\perp$.

**3.** On a $\|S_n\| \leq \frac1n\sum\|u\|^k \leq 1$.
• Si $x \in \ker(u - \mathrm{id})$, $S_n(x) = x = P(x)$.
• Si $x = u(z) - z$, par télescopage $S_n(x) = \frac1n(u^n(z) - z)$, de norme au plus $\frac{2\|z\|}{n}$ : $S_n(x) \to 0 = P(x)$, car $x \in \ker P$.
• Si $x \in G$ et $\varepsilon > 0$, il existe $x' \in \operatorname{Im}(u - \mathrm{id})$ tel que $\|x - x'\| \leq \varepsilon$. Alors $\|S_n(x)\| \leq \|S_n(x - x')\| + \|S_n(x')\| \leq \varepsilon + \|S_n(x')\| \leq 2\varepsilon$ pour $n$ assez grand. Donc $S_n(x) \to 0 = P(x)$.
Par linéarité et d'après 2, $S_n(x) \to P(x)$ pour tout $x \in H$.

**4.** Soit $(e_1, \dots, e_d)$ une base orthonormée. Pour $\|x\| \leq 1$, $\|(S_n - P)(x)\| \leq \sum_i |\langle x, e_i\rangle|\,\|(S_n - P)(e_i)\| \leq \sum_i \|(S_n - P)(e_i)\|$, qui tend vers $0$ indépendamment de $x$.

**5.** On a bien $\|u\| \leq 1$. Si $u(x) = x$, alors $\frac1k x_k = 0$ pour tout $k$ : $\ker(u - \mathrm{id}) = \{0\}$ et $P = 0$. L'opérateur $S_n$ est diagonal, de coefficients $s_{n, k} = \frac1n\sum_{j=0}^{n-1}\left(1 - \frac1k\right)^j \in [0 ; 1]$. Donc $\|S_n\| \leq 1$ et $\|S_n\| \geq \|S_n(e_k)\| = s_{n, k}$, qui tend vers $1$ quand $k \to +\infty$, $n$ étant fixé. Donc $\|S_n - P\| = 1$ : la convergence de la question 3 n'a pas lieu en norme d'opérateur.

**6.** L'opérateur $u$ est isométrique, par invariance de l'intégrale par translation. Pour $m \in \mathbb{Z}$, $c_m(u(f)) = e^{im\alpha}c_m(f)$. Donc $u(f) = f$ équivaut à $(e^{im\alpha} - 1)c_m(f) = 0$ pour tout $m$. Comme $\frac{\alpha}{2\pi}$ est irrationnel, $e^{im\alpha} \neq 1$ pour $m \neq 0$ : $c_m(f) = 0$ pour tout $m \neq 0$, et $f$ est constante presque partout. La réciproque est claire. La projection orthogonale sur les constantes est $P(f) = c_0(f)$. D'après 3, dans $H$,
$$\frac1n\sum_{k=0}^{n-1}f(\cdot + k\alpha) \longrightarrow \frac{1}{2\pi}\int_0^{2\pi}f(t)\,dt.$$

**7.** Notons encore $S_n$ l'opérateur sur les fonctions continues, qui vérifie $\|S_nf\|_\infty \leq \|f\|_\infty$. Pour $e_m(x) = e^{imx}$ avec $m \neq 0$,
$$S_ne_m(x) = e^{imx}\,\frac1n\,\frac{e^{inm\alpha} - 1}{e^{im\alpha} - 1}, \qquad \|S_ne_m\|_\infty \leq \frac{2}{n|e^{im\alpha} - 1|} \longrightarrow 0,$$
et $S_ne_0 = e_0$. Par linéarité, $S_nQ \to c_0(Q)$ uniformément pour tout polynôme trigonométrique $Q$. Soit $f$ continue et $\varepsilon > 0$. D'après le théorème de Fejér (ou de Weierstrass trigonométrique), il existe $Q$ tel que $\|f - Q\|_\infty \leq \varepsilon$. Alors
$$\|S_nf - c_0(f)\|_\infty \leq \|S_n(f - Q)\|_\infty + \|S_nQ - c_0(Q)\|_\infty + |c_0(Q) - c_0(f)| \leq 2\varepsilon + \|S_nQ - c_0(Q)\|_\infty \leq 3\varepsilon$$
pour $n$ assez grand. La convergence est uniforme. (On en déduit l'équirépartition de la suite $(k\alpha)$ modulo $2\pi$.) $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Approchez une fonction en escalier par des fonctions continues : on obtient une suite de Cauchy pour $\|\cdot\|_1$. Sa limite est-elle continue ?`,
      r`Approchez uniformément $t \mapsto |t - \frac12|$ par des fonctions de classe $\mathcal{C}^1$ : la limite est-elle dans l'espace ?`,
      r`D'après le théorème de Weierstrass, toute fonction continue sur $[0 ; 1]$ est limite uniforme de polynômes : la limite est-elle toujours un polynôme ?`
    ],
    6: [
      r`Testez $f_n(t) = \max(0, 1 - nt)$ : $f_n(0) = 1$, mais que devient $\|f_n\|_1$ ?`,
      r`Le poids $\frac{1}{\sqrt t}$ est intégrable, mais, pour la norme $\|\cdot\|_1$, c'est sa borne supérieure qui compte.`,
      r`Cette forme dépend de valeurs de $f$ en des points : testez un pic de hauteur $1$ en $t = 1$, d'aire de plus en plus petite.`
    ],
    12: [
      r`Dans une suite orthonormale, que vaut $\|e_n\|$ ?`,
      r`Écrivez $u(e_n)$ avec des produits scalaires $\langle e_n, a_i\rangle$, en nombre fini : que dit d'eux l'inégalité de Bessel ?`,
      r`Prenez $u(x) = \langle x, a\rangle a$ avec $a = \sum 2^{-n}e_n$ : $u(e_n)$ s'annule-t-il ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
