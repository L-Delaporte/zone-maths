/**
 * Agrégation, chapitre 20 : lois, indépendance, fonctions génératrices et caractéristiques.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-20';

  const COURSE = {
    title: 'AG-20 : Probabilités : lois, indépendance, fonctions génératrices et caractéristiques',
    domain: 'Probabilités et méthodes numériques',
    scope: 'both',
    intro: r`Ce chapitre fixe le langage des probabilités : espaces probabilisés, conditionnement, indépendance, lois. Il fournit ensuite deux outils de calcul, la **fonction génératrice** et la **fonction caractéristique** (externe), qui transforment une somme de variables indépendantes en un produit.

**À l'écrit comme à l'oral, trois réflexes :** citer le système complet d'événements sur lequel on conditionne, justifier chaque utilisation de l'indépendance, et préciser l'ensemble des valeurs prises par une variable avant de donner sa loi.`,
    prerequis: [
      { id: 'L2-PRB', pour: r`dénombrement et variables discrètes` },
      { id: 'L3-PRC', pour: r`lois à densité` },
      { id: 'agreg-14', pour: r`séries entières, pour les fonctions génératrices` },
      { id: 'agreg-17', pour: r`Fubini, convergence dominée, changement de variables` },
      { id: 'agreg-19', pour: r`transformation de Fourier (externe)` }
    ],
    objectives: [
      r`Conditionner sans erreur : probabilités composées, probabilités totales, formule de Bayes.`,
      r`Définir et utiliser l'indépendance d'événements et de variables aléatoires, et les lemmes de Borel-Cantelli.`,
      r`Déterminer la loi d'une fonction d'une ou plusieurs variables aléatoires.`,
      r`Exploiter une fonction génératrice pour calculer une loi, des moments, ou étudier une somme.`,
      r`Connaître les propriétés de la fonction caractéristique et savoir démontrer qu'elle détermine la loi (externe).`
    ],
    keyPoints: [
      {
        title: '1. Espace probabilisé',
        content: r`:::definition Espace probabilisé
C'est un triplet $(\Omega, \mathcal{F}, \mathbb{P})$ où :
• $\mathcal{F}$ est une **tribu** sur $\Omega$ : elle contient $\Omega$, est stable par complémentaire et par réunion dénombrable ;
• $\mathbb{P} : \mathcal{F} \to [0 ; 1]$ vérifie $\mathbb{P}(\Omega) = 1$ et la **$\sigma$-additivité** : $\mathbb{P}\big(\bigcup_n A_n\big) = \sum_n \mathbb{P}(A_n)$ pour des $A_n$ **deux à deux disjoints**.
:::

:::exemple Cas usuels
• $\Omega$ **fini**, équiprobabilité : $\mathbb{P}(A) = \frac{\operatorname{card} A}{\operatorname{card} \Omega}$.
• $\Omega$ **dénombrable**, $\mathcal{F} = \mathcal{P}(\Omega)$ : $\mathbb{P}$ est donnée par les $\mathbb{P}(\{\omega\})$, positifs et de somme $1$.
:::

:::contre-exemple Pas de probabilité uniforme sur $\mathbb{N}$
Tous les singletons auraient la même masse. Leur somme vaudrait $0$ ou $+\infty$, jamais $1$.
:::

:::propriete Trois outils
• **Continuité monotone** : si $(A_n)$ est croissante, $\mathbb{P}\big(\bigcup_n A_n\big) = \lim \mathbb{P}(A_n)$ ; si $(A_n)$ est décroissante, $\mathbb{P}\big(\bigcap_n A_n\big) = \lim \mathbb{P}(A_n)$.
• **Sous-additivité** : $\mathbb{P}\big(\bigcup_n A_n\big) \leq \sum_n \mathbb{P}(A_n)$, sans hypothèse.
• **Formule du crible** : $\displaystyle\mathbb{P}\Big(\bigcup_{i=1}^n A_i\Big) = \sum_{k=1}^n (-1)^{k+1} \sum_{i_1 < \dots < i_k} \mathbb{P}(A_{i_1} \cap \dots \cap A_{i_k})$.
:::

:::corollaire Raisonner « presque sûrement »
Une réunion **dénombrable** d'événements négligeables est négligeable. Une intersection **dénombrable** d'événements presque sûrs est presque sûre.
:::

:::question Pourquoi une intersection quelconque d'événements presque sûrs peut-elle être vide ?
Pour $U$ uniforme sur $[0 ; 1]$, chaque événement $\{U \neq x\}$ est presque sûr. L'intersection sur tous les $x \in [0 ; 1]$, non dénombrable, est vide.
:::`
      },
      {
        title: '2. Probabilités conditionnelles',
        content: r`:::definition Probabilité conditionnelle
Si $\mathbb{P}(B) > 0$, on pose $\mathbb{P}_B(A) = \mathbb{P}(A \mid B) = \dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}$. Alors $\mathbb{P}_B$ est une probabilité sur $(\Omega, \mathcal{F})$.
:::

:::theoreme Trois formules
• **Probabilités composées** : si $\mathbb{P}(A_1 \cap \dots \cap A_{n-1}) > 0$, alors
$$\mathbb{P}(A_1 \cap \dots \cap A_n) = \mathbb{P}(A_1)\,\mathbb{P}(A_2 \mid A_1) \cdots \mathbb{P}(A_n \mid A_1 \cap \dots \cap A_{n-1}).$$
• **Probabilités totales** : si $(B_i)_{i \in I}$ est un système complet d'événements, fini ou dénombrable, de probabilités non nulles, $\mathbb{P}(A) = \displaystyle\sum_{i} \mathbb{P}(A \mid B_i)\,\mathbb{P}(B_i)$.
• **Bayes** : si de plus $\mathbb{P}(A) > 0$, alors
$$\mathbb{P}(B_j \mid A) = \frac{\mathbb{P}(A \mid B_j)\,\mathbb{P}(B_j)}{\sum_i \mathbb{P}(A \mid B_i)\,\mathbb{P}(B_i)}.$$
:::

:::exemple Test de dépistage
Une maladie touche $1\,\%$ d'une population. Un test détecte $99\,\%$ des malades et se trompe sur $2\,\%$ des personnes saines. La probabilité d'être malade sachant le test positif est
$$\frac{0{,}99 \times 0{,}01}{0{,}99 \times 0{,}01 + 0{,}02 \times 0{,}99} = \frac{0{,}01}{0{,}03} = \frac13.$$
La plupart des tests positifs viennent des personnes saines, bien plus nombreuses.
:::

:::methode Conditionner par la première étape
C'est la méthode la plus féconde : elle fournit des relations de récurrence (ruine du joueur, attente d'un motif, processus de branchement).
:::`
      },
      {
        title: '3. Indépendance',
        content: r`:::definition Événements indépendants
• $A$ et $B$ sont indépendants si $\mathbb{P}(A \cap B) = \mathbb{P}(A)\mathbb{P}(B)$.
• Une famille $(A_i)_{i \in I}$ est (mutuellement) indépendante si, pour toute partie **finie** $J \subset I$, $\mathbb{P}\big(\bigcap_{j \in J} A_j\big) = \prod_{j \in J} \mathbb{P}(A_j)$.
:::

On peut alors remplacer certains $A_i$ par leurs complémentaires.

:::contre-exemple L'indépendance deux à deux ne suffit pas
On lance deux fois une pièce équilibrée. $A$ : « le premier donne pile », $B$ : « le second donne pile », $C$ : « les deux résultats sont égaux ». Ces événements sont indépendants deux à deux, mais $\mathbb{P}(A \cap B \cap C) = \frac{1}{4} \neq \frac{1}{8}$.
:::

:::definition Variables aléatoires indépendantes
$X_1, \dots, X_n$ sont indépendantes si $\mathbb{P}(X_1 \in I_1, \dots, X_n \in I_n) = \prod_k \mathbb{P}(X_k \in I_k)$ pour tous intervalles $I_k$.
:::

:::propriete Critères
• **Cas discret** : $\mathbb{P}(X_1 = x_1, \dots, X_n = x_n) = \prod_k \mathbb{P}(X_k = x_k)$ pour toutes les valeurs.
• **Cas à densité** : le vecteur $(X_1, \dots, X_n)$ admet pour densité le produit $f_1(x_1) \cdots f_n(x_n)$.
• **Dans tous les cas** : $\mathbb{E}\big(\prod_k h_k(X_k)\big) = \prod_k \mathbb{E}(h_k(X_k))$ pour toutes fonctions $h_k$ boréliennes bornées (ou continues bornées).
:::

:::theoreme Lemme des coalitions
Si $X_1, \dots, X_n$ sont indépendantes, alors $\varphi(X_1, \dots, X_p)$ et $\psi(X_{p+1}, \dots, X_n)$ le sont aussi.
:::

:::question Deux événements incompatibles peuvent-ils être indépendants ?
Seulement si l'un d'eux est de probabilité nulle : l'indépendance s'écrit $0 = \mathbb{P}(A)\mathbb{P}(B)$.
:::`
      },
      {
        title: '4. Lemmes de Borel-Cantelli',
        content: r`:::definition Limite supérieure d'événements
$$\limsup A_n = \bigcap_{n \geq 1} \bigcup_{k \geq n} A_k = \{\omega : \omega \in A_n \text{ pour une infinité de } n\}.$$
:::

:::theoreme Les deux lemmes
• **Premier lemme.** Si $\sum \mathbb{P}(A_n) < +\infty$, alors $\mathbb{P}(\limsup A_n) = 0$ : presque sûrement, seul un nombre fini d'événements $A_n$ se réalise. Aucune hypothèse d'indépendance.
• **Second lemme.** Si les $A_n$ sont **indépendants** et si $\sum \mathbb{P}(A_n) = +\infty$, alors $\mathbb{P}(\limsup A_n) = 1$.
:::

:::demonstration des deux lemmes
1. **Premier lemme.** $\mathbb{P}(\limsup A_n) \leq \mathbb{P}\big(\bigcup_{k \geq n} A_k\big) \leq \sum_{k \geq n} \mathbb{P}(A_k) \to 0$, reste d'une série convergente.
2. **Second lemme.** Soit $N \geq n$. Par indépendance, et avec $1 - x \leq e^{-x}$ :
$$\mathbb{P}\Big(\bigcap_{k=n}^{N} \overline{A_k}\Big) = \prod_{k=n}^N (1 - \mathbb{P}(A_k)) \leq \exp\Big(-\sum_{k=n}^N \mathbb{P}(A_k)\Big) \xrightarrow[N \to +\infty]{} 0.$$
3. Donc $\mathbb{P}\big(\bigcup_{k \geq n} A_k\big) = 1$ pour tout $n$, et une intersection dénombrable d'événements presque sûrs est presque sûre.
:::

:::exemple
On lance indéfiniment une pièce équilibrée, de façon indépendante. La suite « pile, pile, pile » apparaît presque sûrement une infinité de fois : on applique le second lemme aux blocs disjoints de trois lancers, indépendants et de probabilité $\frac18$.
:::

:::contre-exemple Sans indépendance, le second lemme est faux
Si $A_n = A$ pour tout $n$ avec $0 < \mathbb{P}(A) < 1$, la série diverge et $\mathbb{P}(\limsup A_n) = \mathbb{P}(A) < 1$.
:::

:::remarque
L'indépendance deux à deux suffit cependant (preuve par l'inégalité de Bienaymé-Tchebychev).
:::`
      },
      {
        title: '5. Tribus indépendantes et loi du 0-1',
        scope: 'externe',
        content: r`:::definition Tribus indépendantes
Des tribus $\mathcal{F}_1, \dots, \mathcal{F}_n \subset \mathcal{F}$ sont indépendantes si $\mathbb{P}(A_1 \cap \dots \cap A_n) = \prod_k \mathbb{P}(A_k)$ pour tous $A_k \in \mathcal{F}_k$. Une famille quelconque de tribus l'est si toute sous-famille finie l'est.
:::

Des variables $X_k$ sont indépendantes si et seulement si les tribus engendrées $\sigma(X_k)$ le sont.

:::theoreme Critère
Soit $\mathcal{C}_1$ et $\mathcal{C}_2$ des classes **stables par intersection finie**. Si $\mathbb{P}(A \cap B) = \mathbb{P}(A)\mathbb{P}(B)$ pour tous $A \in \mathcal{C}_1$ et $B \in \mathcal{C}_2$, alors $\sigma(\mathcal{C}_1)$ et $\sigma(\mathcal{C}_2)$ sont indépendantes (lemme des classes monotones). C'est ce qui permet de ne tester que des intervalles.
:::

:::theoreme Loi du 0-1 de Kolmogorov
Soit $(X_n)$ une suite de variables indépendantes et $\mathcal{T} = \bigcap_{n} \sigma(X_n, X_{n+1}, \dots)$ sa **tribu asymptotique**. Tout événement $A \in \mathcal{T}$ vérifie $\mathbb{P}(A) \in \{0 ; 1\}$.
:::

:::demonstration
1. Pour tout $n$, $\mathcal{T} \subset \sigma(X_{n+1}, X_{n+2}, \dots)$, qui est indépendante de $\sigma(X_1, \dots, X_n)$.
2. $\mathcal{T}$ est donc indépendante de la classe $\bigcup_n \sigma(X_1, \dots, X_n)$, stable par intersection finie.
3. D'après le critère, elle est indépendante de la tribu engendrée $\sigma(X_1, X_2, \dots)$, qui contient $\mathcal{T}$.
4. Ainsi, $A \in \mathcal{T}$ est indépendant de lui-même : $\mathbb{P}(A) = \mathbb{P}(A)^2$.
:::

:::exemple Événements asymptotiques
« La série $\sum X_n$ converge » et « la suite $\big(\frac{1}{n}\sum_{k \leq n} X_k\big)$ converge » : modifier un nombre fini de termes n'y change rien.
:::

:::contre-exemple
« $\sum X_n$ converge et sa somme est positive » n'est pas asymptotique : la somme dépend de $X_1$.
:::`
      },
      {
        title: '6. Loi et fonction de répartition',
        content: r`:::definition Loi et fonction de répartition
• La **loi** de $X$ est la probabilité $\mathbb{P}_X : B \mapsto \mathbb{P}(X \in B)$ sur $\mathbb{R}$.
• La **fonction de répartition** de $X$ est $F_X(x) = \mathbb{P}(X \leq x)$.
:::

Deux variables de même loi ne sont pas forcément égales, et peuvent être définies sur des espaces différents.

:::propriete Fonction de répartition
$F_X$ est croissante, continue à droite, de limites $0$ en $-\infty$ et $1$ en $+\infty$. Elle **caractérise la loi**.

De plus $\mathbb{P}(X = x) = F_X(x) - F_X(x^-)$ : $F_X$ est continue en $x$ si et seulement si $\mathbb{P}(X = x) = 0$. Elle a au plus une infinité dénombrable de discontinuités.
:::

:::definition Deux familles de lois
• **Discrète** : $X$ prend ses valeurs dans un ensemble fini ou dénombrable. La loi est donnée par les $\mathbb{P}(X = x)$.
• **À densité** $f$ : $\mathbb{P}(X \in I) = \int_I f$ pour tout intervalle $I$, avec $f \geq 0$ d'intégrale $1$. Alors $F_X$ est continue, et dérivable de dérivée $f$ en tout point où $f$ est continue.
:::

:::attention
Une densité n'est pas unique : on peut la modifier en un nombre fini de points. Elle peut dépasser $1$, comme celle de la loi uniforme sur $\big[0 ; \frac12\big]$, qui vaut $2$.
:::

:::contre-exemple Ni discrète, ni à densité
Soit $X$ de loi $\mathcal{E}(1)$ et $Y = \min(X, 1)$. $\mathbb{P}(Y = 1) = e^{-1} > 0$ exclut une densité, et $Y$ prend chaque valeur de $[0 ; 1[$ avec une probabilité nulle : elle n'est pas discrète.
:::

:::methode Simuler par inversion
Si $U$ suit la loi uniforme sur $]0 ; 1[$ et $F^{-1}(u) = \inf\{x : F(x) \geq u\}$, alors $F^{-1}(U)$ a pour fonction de répartition $F$, car $F^{-1}(u) \leq x \iff u \leq F(x)$. Pour $\mathcal{E}(\lambda)$, on obtient $-\frac{1}{\lambda}\ln(1 - U)$.
:::`
      },
      {
        title: '7. Lois usuelles',
        content: r`**Lois discrètes** (avec $q = 1 - p$) :

| Loi | Probabilités | Espérance | Variance | $\mathbb{E}(s^X)$ |
|:---|:---|:---|:---|:---|
| Bernoulli $\mathcal{B}(p)$ | $\mathbb{P}(X = 1) = p$ | $p$ | $pq$ | $q + ps$ |
| Binomiale $\mathcal{B}(n, p)$ | $\binom{n}{k}p^kq^{n-k}$, $0 \leq k \leq n$ | $np$ | $npq$ | $(q + ps)^n$ |
| Géométrique $\mathcal{G}(p)$ | $pq^{k-1}$, $k \geq 1$ | $\frac{1}{p}$ | $\frac{q}{p^2}$ | $\frac{ps}{1 - qs}$ |
| Poisson $\mathcal{P}(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$, $k \geq 0$ | $\lambda$ | $\lambda$ | $e^{\lambda(s-1)}$ |
| Hypergéométrique | $\binom{K}{k}\binom{N-K}{n-k}\binom{N}{n}^{-1}$ | $\frac{nK}{N}$ | $\frac{nK(N-K)(N-n)}{N^2(N-1)}$ | |

**Lois à densité** :

| Loi | Densité | Espérance | Variance |
|:---|:---|:---|:---|
| Uniforme sur $[a ; b]$ | $\frac{1}{b-a}$ sur $[a ; b]$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| Exponentielle $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}$ sur $\mathbb{R}_+$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Gamma $\Gamma(a, \lambda)$ | $\frac{\lambda^a}{\Gamma(a)} x^{a-1}e^{-\lambda x}$ sur $\mathbb{R}_+^*$ | $\frac{a}{\lambda}$ | $\frac{a}{\lambda^2}$ |
| Normale $\mathcal{N}(m, \sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-m)^2/(2\sigma^2)}$ | $m$ | $\sigma^2$ |
| Cauchy | $\frac{1}{\pi(1+x^2)}$ | aucune | aucune |

:::theoreme Absence de mémoire
$\mathbb{P}(X > s + t \mid X > s) = \mathbb{P}(X > t)$ pour tous $s, t$ (entiers dans le cas discret) caractérise :
• les lois **géométriques** parmi les lois sur $\mathbb{N}^*$, en écartant la constante $1$ ;
• les lois **exponentielles** parmi les lois à densité sur $\mathbb{R}_+$.
:::

:::propriete Liens entre ces lois
• Une somme de $n$ variables $\mathcal{E}(\lambda)$ indépendantes suit $\Gamma(n, \lambda)$.
• Si $p_n \to 0$ et $np_n \to \lambda$, la loi $\mathcal{B}(n, p_n)$ converge vers $\mathcal{P}(\lambda)$.
• Une loi hypergéométrique de paramètres $N$, $K$ et $n$ converge vers $\mathcal{B}(n, p)$ lorsque $n$ est fixé, $N \to +\infty$ et $\frac{K}{N} \to p$.
:::

:::exemple Loi des événements rares
Un livre de $300$ pages contient $150$ fautes réparties au hasard. Le nombre de fautes d'une page suit $\mathcal{B}\big(150, \frac{1}{300}\big)$, proche de $\mathcal{P}(0{,}5)$. La probabilité qu'une page soit sans faute est environ $e^{-0{,}5} \approx 0{,}61$.
:::`
      },
      {
        title: '8. Espérance, variance, covariance',
        content: r`$X$ est **intégrable** si $\mathbb{E}(|X|) < +\infty$.

:::theoreme Théorème de transfert
Dès que $h(X)$ est positive ou intégrable, $\mathbb{E}(h(X))$ se calcule avec la seule loi de $X$ :
$$\mathbb{E}(h(X)) = \sum_{x} h(x)\,\mathbb{P}(X = x) \qquad \text{ou} \qquad \mathbb{E}(h(X)) = \int_{\mathbb{R}} h(x) f(x)\,dx.$$
:::

:::propriete Espérance
• Elle est **linéaire**, sans aucune hypothèse d'indépendance.
• Pour $X \geq 0$ : $\mathbb{E}(X) = \int_0^{+\infty} \mathbb{P}(X > t)\,dt$. Si $X$ est à valeurs dans $\mathbb{N}$ : $\mathbb{E}(X) = \sum_{n \geq 1} \mathbb{P}(X \geq n)$.
• Si $X$ et $Y$ sont intégrables et **indépendantes**, $XY$ est intégrable et $\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)$.
:::

:::definition Covariance et variance
Pour $X, Y$ de carré intégrable : $\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)$ et $\operatorname{Var}(X) = \operatorname{Cov}(X, X) \geq 0$. La covariance est bilinéaire symétrique, et
$$\operatorname{Var}(X_1 + \dots + X_n) = \sum_i \operatorname{Var}(X_i) + 2\sum_{i < j} \operatorname{Cov}(X_i, X_j).$$
:::

Des variables indépendantes sont non corrélées : la variance de leur somme est la somme des variances.

:::contre-exemple Non corrélées, mais pas indépendantes
$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$ : $\mathbb{E}(XY) = \mathbb{E}(X^3) = 0 = \mathbb{E}(X)\mathbb{E}(Y)$, donc $\operatorname{Cov}(X, Y) = 0$. Pourtant $\mathbb{P}(X = 0, Y = 1) = 0 \neq \frac13 \times \frac23$.
:::

:::exemple Des indicatrices bien choisies
On distribue au hasard $n$ lettres dans leurs $n$ enveloppes. Chaque lettre est bien placée avec la probabilité $\frac1n$. Par linéarité, le nombre moyen de lettres bien placées vaut $1$, sans connaître la loi (premier développement).
:::

:::propriete Coefficient de corrélation
$\rho = \dfrac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y}$, défini si $\sigma_X\sigma_Y \neq 0$, appartient à $[-1 ; 1]$ (inégalité de Cauchy-Schwarz). On a $|\rho| = 1$ si et seulement si $Y = aX + b$ presque sûrement, avec $a \neq 0$.
:::

:::propriete Matrice de covariance
Pour $X = (X_1, \dots, X_d)$, $\Gamma = (\operatorname{Cov}(X_i, X_j))$ est symétrique positive, car $u^{\mathsf T}\Gamma u = \operatorname{Var}(\langle u, X \rangle)$. Elle est non inversible si et seulement si $X$ est presque sûrement dans un hyperplan affine.
:::`
      },
      {
        title: '9. Fonctions génératrices',
        content: r`:::definition Fonction génératrice
Pour $X$ à valeurs dans $\mathbb{N}$, $G_X(s) = \mathbb{E}(s^X) = \displaystyle\sum_{n \geq 0} \mathbb{P}(X = n)s^n$.
:::

La série converge normalement sur $\{|s| \leq 1\}$ : son rayon de convergence est au moins $1$. $G_X$ est continue sur $[-1 ; 1]$, de classe $\mathcal{C}^\infty$ sur $]-1 ; 1[$, croissante et convexe sur $[0 ; 1]$.

:::theoreme Ce que l'on lit sur $G_X$
• **La loi** : $\mathbb{P}(X = n) = \frac{G_X^{(n)}(0)}{n!}$. Donc $G_X$ caractérise la loi.
• **L'espérance** : $X$ est intégrable si et seulement si $G_X$ est dérivable à gauche en $1$, et $\mathbb{E}(X) = G_X'(1)$.
• **La variance** : $\mathbb{E}(X(X-1)) = G_X''(1)$ dans $[0 ; +\infty]$. Si $X$ est de carré intégrable, $\operatorname{Var}(X) = G_X''(1) + G_X'(1) - G_X'(1)^2$.
:::

:::theoreme Sommes
• **Somme** : si $X$ et $Y$ sont indépendantes, $G_{X+Y} = G_XG_Y$.
• **Somme aléatoire** : si $N$, $X_1, X_2, \dots$ sont indépendantes, les $X_i$ de même loi, et $S = X_1 + \dots + X_N$, alors $G_S = G_N \circ G_X$. Si $N$ et $X$ sont intégrables, $\mathbb{E}(S) = \mathbb{E}(N)\mathbb{E}(X)$.
:::

:::exemple Sommes de lois usuelles
Pour $X$ et $Y$ indépendantes de lois $\mathcal{P}(\lambda)$ et $\mathcal{P}(\mu)$ : $G_{X+Y}(s) = e^{\lambda(s-1)}e^{\mu(s-1)} = e^{(\lambda + \mu)(s-1)}$, donc $X + Y$ suit $\mathcal{P}(\lambda + \mu)$. De même, des lois $\mathcal{B}(n, p)$ et $\mathcal{B}(m, p)$ donnent $\mathcal{B}(n + m, p)$, avec le **même** $p$.
:::

:::theoreme Convergence en loi
Pour des variables à valeurs dans $\mathbb{N}$, $X_n$ converge en loi vers $X$ si et seulement si $G_{X_n}(s) \to G_X(s)$ pour tout $s \in [0 ; 1]$, ce qui équivaut à $\mathbb{P}(X_n = k) \to \mathbb{P}(X = k)$ pour tout $k \in \mathbb{N}$.
:::

:::question $N$ suit $\mathcal{P}(\lambda)$, et chacun des $N$ clients achète avec la probabilité $p$, indépendamment. Loi du nombre $S$ d'acheteurs ?
$G_S(s) = G_N(1 - p + ps) = e^{\lambda(1 - p + ps - 1)} = e^{\lambda p(s - 1)}$ : $S$ suit la loi $\mathcal{P}(\lambda p)$.
:::`
      },
      {
        title: '10. Fonctions caractéristiques',
        scope: 'externe',
        content: r`:::definition Fonction caractéristique
Pour une variable réelle $X$, $\varphi_X(t) = \mathbb{E}(e^{itX})$ est définie sur $\mathbb{R}$ sans aucune hypothèse.
:::

:::propriete Premières propriétés
$\varphi_X$ est uniformément continue, $\varphi_X(0) = 1$, $|\varphi_X| \leq 1$, $\varphi_X(-t) = \overline{\varphi_X(t)}$ et $\varphi_{aX+b}(t) = e^{itb}\varphi_X(at)$.
:::

:::theoreme Caractérisation et inversion
$\varphi_X$ **caractérise la loi** de $X$. Si $\varphi_X \in L^1(\mathbb{R})$, alors $X$ admet la densité continue $f(x) = \displaystyle\frac{1}{2\pi}\int_{\mathbb{R}} e^{-itx}\varphi_X(t)\,dt$.
:::

:::theoreme Moments
Si $\mathbb{E}(|X|^k) < +\infty$, alors $\varphi_X$ est de classe $\mathcal{C}^k$ et $\varphi_X^{(j)}(0) = i^j\,\mathbb{E}(X^j)$ pour $j \leq k$. Réciproquement, si $\varphi_X$ est $2k$ fois dérivable en $0$, alors $\mathbb{E}(X^{2k}) < +\infty$.
:::

:::theoreme Indépendance
Si $X$ et $Y$ sont indépendantes, $\varphi_{X+Y} = \varphi_X\varphi_Y$. Le critère exact porte sur le couple : $X$ et $Y$ sont indépendantes si et seulement si $\mathbb{E}(e^{i(sX + tY)}) = \varphi_X(s)\varphi_Y(t)$ pour tous $s, t$.
:::

:::contre-exemple $\varphi_{X+Y} = \varphi_X\varphi_Y$ n'entraîne pas l'indépendance
Soit $X$ de loi de Cauchy et $Y = X$. Alors $\varphi_{X+Y}(t) = \varphi_X(2t) = e^{-2|t|} = \varphi_X(t)\varphi_Y(t)$, et pourtant $Y$ est égale à $X$.
:::

| Loi | $\varphi(t)$ |
|:---|:---|
| $\mathcal{B}(n, p)$ | $(1 - p + pe^{it})^n$ |
| $\mathcal{P}(\lambda)$ | $\exp(\lambda(e^{it} - 1))$ |
| Uniforme sur $[-a ; a]$ | $\frac{\sin(at)}{at}$ |
| $\mathcal{E}(\lambda)$ | $\frac{\lambda}{\lambda - it}$ |
| $\mathcal{N}(m, \sigma^2)$ | $\exp\big(imt - \frac{\sigma^2t^2}{2}\big)$ |
| Cauchy | $e^{-\lvert t \rvert}$ |

:::exemple Somme de variables normales indépendantes
Si $X \sim \mathcal{N}(m, \sigma^2)$ et $Y \sim \mathcal{N}(m', \sigma'^2)$ sont indépendantes, le produit des fonctions caractéristiques donne $X + Y \sim \mathcal{N}(m + m', \sigma^2 + \sigma'^2)$.
:::

L'indépendance est nécessaire dans cet énoncé : voir le chapitre de modélisation sur les vecteurs gaussiens.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer une loi avec une fonction muette',
        example: r`$X$ et $Y$ sont indépendantes, de loi $\mathcal{E}(\lambda)$. Loi du couple $\Big(X + Y, \dfrac{X}{X + Y}\Big)$ ?`,
        steps: [
          r`**1. Écrire le transfert.** Pour $h$ continue bornée sur $\mathbb{R}^2$, en notant $S = X + Y$ et $R = \frac{X}{X+Y}$ (défini presque sûrement) :
$$\mathbb{E}(h(S, R)) = \iint_{(\mathbb{R}_+^*)^2} h\Big(x + y, \frac{x}{x+y}\Big)\,\lambda^2 e^{-\lambda(x+y)}\,dx\,dy.$$`,
          r`**2. Changer de variables.** $(s, r) \mapsto (x, y) = (sr, s(1-r))$ est un $\mathcal{C}^1$-difféomorphisme de $\mathbb{R}_+^* \times ]0 ; 1[$ sur $(\mathbb{R}_+^*)^2$. Son jacobien vaut $\begin{vmatrix} r & s \\ 1-r & -s \end{vmatrix} = -s$, de valeur absolue $s$.`,
          r`**3. Identifier.** $\mathbb{E}(h(S, R)) = \int_0^1\!\!\int_0^{+\infty} h(s, r)\,\lambda^2 s e^{-\lambda s}\,ds\,dr$. Le couple $(S, R)$ a donc pour densité $\lambda^2se^{-\lambda s}\,\mathbf{1}_{s > 0} \times \mathbf{1}_{0 < r < 1}$.`,
          r`**4. Conclure.** La densité est un produit : $S$ et $R$ sont **indépendantes**, $S$ suit la loi $\Gamma(2, \lambda)$ et $R$ la loi uniforme sur $[0 ; 1]$. La proportion de l'attente totale due à la première étape ne renseigne pas sur la durée totale.`,
          r`**5. Contrôle.** $\mathbb{E}(S) = \frac{2}{\lambda}$ et $\mathbb{E}(SR) = \frac{2}{\lambda} \times \frac{1}{2} = \frac{1}{\lambda} = \mathbb{E}(X)$ : cohérent.`
        ]
      },
      {
        title: 'Méthode : Trouver une fonction génératrice en conditionnant',
        example: r`On lance une pièce équilibrée. $T$ est le numéro du lancer où apparaissent pour la première fois deux piles consécutifs. Espérance et variance de $T$ ?`,
        steps: [
          r`**1. Système complet d'événements** selon les premiers lancers : $F$ (probabilité $\frac{1}{2}$), $PF$ (probabilité $\frac{1}{4}$), $PP$ (probabilité $\frac{1}{4}$). Après $F$ ou $PF$, tout recommence, indépendamment du début.`,
          r`**2. Équation.** $G(s) = \frac{s}{2}G(s) + \frac{s^2}{4}G(s) + \frac{s^2}{4}$ pour $s \in [0 ; 1]$, d'où
$$G(s) = \frac{s^2}{4 - 2s - s^2}.$$`,
          r`**3. $T$ est fini presque sûrement** : $\mathbb{P}(T < +\infty) = G(1) = 1$. (Dans les calculs, $s^T$ vaut $0$ si $T = +\infty$ et $s < 1$ ; on conclut par continuité en $1$.)`,
          r`**4. Espérance.** Avec $D(s) = 4 - 2s - s^2$, on dérive $GD = s^2$ : $G'D + GD' = 2s$. En $s = 1$ : $D(1) = 1$, $D'(1) = -4$, donc $G'(1) = 2 + 4 = 6$ : $\mathbb{E}(T) = 6$.`,
          r`**5. Variance.** On dérive encore : $G''D + 2G'D' + GD'' = 2$, avec $D'' = -2$. En $1$ : $G''(1) = 2 + 48 + 2 = 52$. Donc $\operatorname{Var}(T) = 52 + 6 - 36 = 22$.`,
          r`**6. Commentaire.** Pour le motif « pile puis face », l'attente moyenne n'est que de $4$ lancers : un motif qui se chevauche lui-même se fait attendre plus longtemps.`
        ]
      },
      {
        title: 'Méthode : Encadrer une limite supérieure avec les deux lemmes de Borel-Cantelli',
        example: r`$(X_n)_{n \geq 1}$ est une suite de variables indépendantes de loi $\mathcal{E}(1)$. Montrer que $\limsup \dfrac{X_n}{\ln n} = 1$ presque sûrement.`,
        steps: [
          r`**1. Calculer la probabilité au bon seuil.** Pour $a > 0$ et $n \geq 2$, $\mathbb{P}(X_n \geq a \ln n) = e^{-a\ln n} = n^{-a}$.`,
          r`**2. Majoration (premier lemme).** Soit $a > 1$ : $\sum n^{-a} < +\infty$. Presque sûrement, $X_n < a\ln n$ à partir d'un certain rang, donc $\limsup \frac{X_n}{\ln n} \leq a$.`,
          r`**3. Passer à la limite sur une suite dénombrable.** On applique ce qui précède à $a = 1 + \frac{1}{j}$, $j \in \mathbb{N}^*$. L'intersection dénombrable de ces événements presque sûrs est presque sûre : $\limsup \frac{X_n}{\ln n} \leq 1$ presque sûrement.`,
          r`**4. Minoration (second lemme).** Avec $a = 1$ : $\sum \frac{1}{n} = +\infty$ et les événements $\{X_n \geq \ln n\}$ sont **indépendants**. Presque sûrement, $X_n \geq \ln n$ pour une infinité de $n$, donc $\limsup \frac{X_n}{\ln n} \geq 1$.`,
          r`**5. Bilan.** Le premier lemme s'emploie avec une marge ($a > 1$), le second exige l'indépendance. Remarquer que $\frac{X_n}{\ln n} \to 0$ en probabilité : la limite supérieure presque sûre raconte autre chose.`
        ]
      }
    ],
    developments: [
      {
        title: 'Points fixes d\'une permutation aléatoire',
        lessons: agregLecons([105, 190, 264], [102, 228, 302, 310, 426]),
        statement: r`Pour $n \geq 1$, soit $\sigma$ une permutation de loi uniforme sur $\mathfrak{S}_n$ et $X_n$ le nombre de ses points fixes.
1. Pour $0 \leq k \leq n$, $\mathbb{P}(X_n = k) = \displaystyle\frac{1}{k!}\sum_{j=0}^{n-k} \frac{(-1)^j}{j!}$.
2. Pour $r \geq 1$, $\mathbb{E}\big(X_n(X_n - 1)\cdots(X_n - r + 1)\big)$ vaut $1$ si $r \leq n$, et $0$ sinon. En particulier $\mathbb{E}(X_n) = 1$, et $\operatorname{Var}(X_n) = 1$ si $n \geq 2$.
3. $\displaystyle\sum_{k=0}^{+\infty} \Big|\mathbb{P}(X_n = k) - \frac{e^{-1}}{k!}\Big| \leq \frac{2^{n+1}}{(n+1)!}$. En particulier $X_n$ converge en loi vers la loi de Poisson de paramètre $1$.`,
        proof: r`:::idee
On compte d'abord les permutations sans point fixe avec la formule du crible. Une permutation à $k$ points fixes s'obtient en choisissant ces points, puis un dérangement des autres. La loi de Poisson apparaît car $\frac{d_m}{m!}$ est une somme partielle de la série de $e^{-1}$.
:::

**Étape 1 : dérangements.** Notons $d_m$ le nombre de permutations sans point fixe d'un ensemble à $m$ éléments, avec $d_0 = 1$. Pour $m \geq 1$ et $1 \leq i \leq m$, soit $F_i$ l'ensemble des permutations de $\{1, \dots, m\}$ qui fixent $i$. Pour $I \subset \{1, \dots, m\}$ de cardinal $j$, les permutations qui fixent chaque élément de $I$ s'identifient aux permutations du complémentaire de $I$, donc $\operatorname{card} \bigcap_{i \in I} F_i = (m - j)!$. La formule du crible donne
$$d_m = m! - \operatorname{card}\Big(\bigcup_{i=1}^m F_i\Big) = \sum_{j=0}^m (-1)^j \binom{m}{j}(m-j)! = m!\sum_{j=0}^m \frac{(-1)^j}{j!},$$
formule encore vraie pour $m = 0$.

**Étape 2 : loi de $X_n$ (point 1).** Une permutation ayant exactement $k$ points fixes est déterminée par l'ensemble $I$ de ses points fixes ($\binom{n}{k}$ choix) et par la permutation induite sur le complémentaire, sans point fixe ($d_{n-k}$ choix). Donc
$$\mathbb{P}(X_n = k) = \frac{1}{n!}\binom{n}{k}d_{n-k} = \frac{d_{n-k}}{k!\,(n-k)!} = \frac{1}{k!}\sum_{j=0}^{n-k}\frac{(-1)^j}{j!}.$$

**Étape 3 : moments factoriels (point 2).** L'entier $X_n(X_n-1)\cdots(X_n-r+1)$ est le nombre de $r$-uplets $(i_1, \dots, i_r)$ d'éléments **distincts** fixés par $\sigma$ : c'est la somme, sur tous les $r$-uplets d'éléments distincts de $\{1, \dots, n\}$, des indicatrices $\mathbf{1}_{\sigma(i_1) = i_1, \dots, \sigma(i_r) = i_r}$. Si $r > n$, il n'y a aucun tel uplet, et la somme est nulle. Si $r \leq n$, il y a $\frac{n!}{(n-r)!}$ uplets, et chaque indicatrice a pour espérance $\frac{(n-r)!}{n!}$. Par linéarité de l'espérance, le résultat vaut $1$.
Avec $r = 1$ : $\mathbb{E}(X_n) = 1$. Avec $r = 2 \leq n$ : $\mathbb{E}(X_n^2) = \mathbb{E}(X_n(X_n-1)) + \mathbb{E}(X_n) = 2$, donc $\operatorname{Var}(X_n) = 1$.

**Étape 4 : distance à la loi de Poisson (point 3).** Soit $0 \leq k \leq n$. Comme $e^{-1} = \sum_{j \geq 0}\frac{(-1)^j}{j!}$,
$$\Big|\mathbb{P}(X_n = k) - \frac{e^{-1}}{k!}\Big| = \frac{1}{k!}\Big|\sum_{j \geq n-k+1}\frac{(-1)^j}{j!}\Big| \leq \frac{1}{k!\,(n-k+1)!},$$
car le reste d'une série alternée dont le terme général décroît en valeur absolue vers $0$ est majoré par son premier terme (ici les indices sont au moins $1$, et $j \mapsto \frac{1}{j!}$ décroît). En sommant,
$$\sum_{k=0}^n \frac{1}{k!\,(n+1-k)!} = \frac{1}{(n+1)!}\sum_{k=0}^n\binom{n+1}{k} = \frac{2^{n+1}-1}{(n+1)!}.$$
Pour $k > n$, $\mathbb{P}(X_n = k) = 0$, et
$$\sum_{k \geq n+1}\frac{e^{-1}}{k!} \leq \frac{e^{-1}}{(n+1)!}\sum_{i \geq 0}\frac{1}{i!} = \frac{1}{(n+1)!},$$
puisque $(n+1+i)! \geq (n+1)!\,i!$. L'addition des deux majorations donne le résultat annoncé. En particulier $\mathbb{P}(X_n = k) \to \frac{e^{-1}}{k!}$ pour tout $k$, ce qui est la convergence en loi pour des variables à valeurs dans $\mathbb{N}$. $\blacksquare$`,
        tips: [
          r`Être prêt à démontrer la formule du crible, par récurrence ou en développant $\prod_i (1 - \mathbf{1}_{F_i})$ puis en prenant l'espérance.`,
          r`L'espérance s'obtient en une ligne par linéarité, alors que les indicatrices ne sont **pas** indépendantes : le souligner.`,
          r`La vitesse est remarquable : pour $n = 10$, la somme des écarts est déjà inférieure à $6 \times 10^{-5}$. Comparer avec l'approximation d'une loi binomiale $\mathcal{B}(n, \frac{1}{n})$, où l'erreur est de l'ordre de $\frac{1}{n}$.`
        ]
      },
      {
        title: 'Processus de Galton-Watson : probabilité d\'extinction',
        lessons: agregLecons([226, 253, 264], [201, 208, 230, 425, 426]),
        statement: r`Soit $\mu$ une loi sur $\mathbb{N}$ telle que $\mu(\{1\}) < 1$, de fonction génératrice $G$ et d'espérance $m \in [0 ; +\infty]$. Soit $(\xi_{n,i})_{n \geq 0, i \geq 1}$ des variables indépendantes de loi $\mu$. On pose $Z_0 = 1$ et $Z_{n+1} = \displaystyle\sum_{i=1}^{Z_n}\xi_{n,i}$ (somme nulle si $Z_n = 0$). Soit $q = \mathbb{P}(\exists n,\ Z_n = 0)$ la probabilité d'extinction.
1. La fonction génératrice de $Z_n$ est la $n$-ième itérée de $G$, et $q$ est le **plus petit point fixe** de $G$ dans $[0 ; 1]$.
2. $q = 1$ si et seulement si $m \leq 1$.`,
        proof: r`:::idee
La probabilité d'être éteint à la génération $n$ est la $n$-ième itérée de $G$ en $0$. On étudie donc une suite récurrente $q_{n+1} = G(q_n)$, avec $G$ croissante et convexe : sa limite est le premier point où la courbe de $G$ coupe la bissectrice.
:::

**Étape 1 : itération.** Notons $G_n$ la fonction génératrice de $Z_n$ : $G_0(s) = s$. La variable $Z_n$ ne dépend que des $\xi_{k,i}$ avec $k < n$ : elle est indépendante de la famille $(\xi_{n,i})_{i \geq 1}$. Pour $s \in [0 ; 1]$, en décomposant selon la valeur de $Z_n$,
$$G_{n+1}(s) = \sum_{k \geq 0}\mathbb{E}\big(\mathbf{1}_{Z_n = k}\,s^{\xi_{n,1} + \dots + \xi_{n,k}}\big) = \sum_{k \geq 0}\mathbb{P}(Z_n = k)\,G(s)^k = G_n(G(s)).$$
Par récurrence, $G_n = G \circ \dots \circ G$ ($n$ fois), donc aussi $G_{n+1} = G \circ G_n$.

**Étape 2 : $q$ est un point fixe.** Si $Z_n = 0$, alors $Z_{n+1} = 0$ : les événements $\{Z_n = 0\}$ croissent. Par continuité monotone, $q = \lim q_n$, où $q_n = \mathbb{P}(Z_n = 0) = G_n(0)$. Donc $q_0 = 0$ et $q_{n+1} = G(q_n)$. La fonction $G$ est continue sur $[0 ; 1]$ : à la limite, $q = G(q)$.

**Étape 3 : c'est le plus petit.** Soit $r \in [0 ; 1]$ tel que $G(r) = r$. On a $q_0 = 0 \leq r$ et, si $q_n \leq r$, alors $q_{n+1} = G(q_n) \leq G(r) = r$, car $G$ est croissante sur $[0 ; 1]$. Donc $q_n \leq r$ pour tout $n$, et $q \leq r$.

**Étape 4 : comparaison avec $m$.** On note que $1$ est toujours point fixe de $G$ : il s'agit de savoir s'il en existe un autre.

*Cas $\mu(\{0 ; 1\}) = 1$.* Alors $G(s) = 1 - p + ps$ avec $p = \mu(\{1\}) < 1$, donc $m = p < 1$, et l'équation $G(s) = s$ s'écrit $(1-p)(1-s) = 0$ : le seul point fixe est $1$, donc $q = 1$.

*Cas $\mu(\{0 ; 1\}) < 1$.* Il existe $k \geq 2$ avec $\mu(\{k\}) > 0$, donc $G'' > 0$ sur $]0 ; 1[$ : $G'$ est strictement croissante sur $[0 ; 1[$. De plus $G'(s) \to m$ quand $s \to 1^-$ (convergence monotone, dans $[0 ; +\infty]$). Posons $H(s) = G(s) - s$, avec $H(1) = 0$.
• Si $m \leq 1$ : pour $s < 1$, $G'(s) < m \leq 1$, donc $H' < 0$ sur $[0 ; 1[$. Ainsi $H$ est strictement décroissante sur $[0 ; 1]$, donc $H > H(1) = 0$ sur $[0 ; 1[$. Le seul point fixe est $1$ : $q = 1$.
• Si $m > 1$ : il existe $\delta > 0$ tel que $G' > 1$ sur $]1 - \delta ; 1[$. Donc $H$ est strictement croissante sur $[1 - \delta ; 1]$ et $H(1 - \delta) < H(1) = 0$. Or $H(0) = G(0) \geq 0$. Le théorème des valeurs intermédiaires donne un point fixe dans $[0 ; 1 - \delta]$, donc $q < 1$. $\blacksquare$

**Exemple.** Si chaque individu a $0$, $1$ ou $2$ descendants avec probabilités $\frac{1}{4}, \frac{1}{4}, \frac{1}{2}$, alors $m = \frac{5}{4} > 1$, et $G(s) = s$ équivaut à $2s^2 - 3s + 1 = 0$, de racines $\frac{1}{2}$ et $1$ : $q = \frac{1}{2}$. Une population en croissance moyenne exponentielle s'éteint donc une fois sur deux.

<svg class="geo-svg-figure" viewBox="0 0 350 285" width="350" height="285" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe convexe de G(s) = 1/4 + s/4 + s²/2 et première bissectrice sur [0 ; 1]. Elles se coupent en q = 1/2 et en 1. La suite q₀ = 0, qₙ₊₁ = G(qₙ) monte en escalier vers 1/2." xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="255" x2="288.4" y2="255" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="40" y1="255" x2="40" y2="11.2" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="40" y1="255" x2="270" y2="25" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="270" y1="255" x2="270" y2="25" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="40" y1="25" x2="270" y2="25" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><path d="M40,197.5 L43.8,196.5 L47.7,195.5 L51.5,194.3 L55.3,193.2 L59.2,191.9 L63,190.6 L66.8,189.2 L70.7,187.8 L74.5,186.3 L78.3,184.7 L82.2,183.1 L86,181.4 L89.8,179.6 L93.7,177.8 L97.5,175.9 L101.3,174 L105.2,172 L109,169.9 L112.8,167.8 L116.7,165.6 L120.5,163.3 L124.3,161 L128.2,158.6 L132,156.1 L135.8,153.6 L139.7,151 L143.5,148.3 L147.3,145.6 L151.2,142.8 L155,140 L158.8,137.1 L162.7,134.1 L166.5,131.1 L170.3,128 L174.2,124.8 L178,121.6 L181.8,118.3 L185.7,115 L189.5,111.5 L193.3,108.1 L197.2,104.5 L201,100.9 L204.8,97.2 L208.7,93.5 L212.5,89.7 L216.3,85.8 L220.2,81.9 L224,77.9 L227.8,73.8 L231.7,69.7 L235.5,65.5 L239.3,61.3 L243.2,57 L247,52.6 L250.8,48.2 L254.7,43.7 L258.5,39.1 L262.3,34.5 L266.2,29.8 L270,25" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><path d="M40,255 L40,197.5 L97.5,197.5 L97.5,175.9 L119.1,175.9 L119.1,164.1 L130.9,164.1 L130.9,156.8 L138.2,156.8 L138.2,152 L143,152 L143,148.7 L146.3,148.7" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.6" stroke-linejoin="round"/><line x1="155" y1="140" x2="155" y2="255" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="155" cy="140" r="4.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="270" cy="25" r="4.5" fill="var(--text-main, #0f172a)"/><text x="155" y="274" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">q = 1/2</text><text x="270" y="274" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="26" y="30" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="24" y="272" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="10" y="202.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1/4</text><text x="278" y="57.2" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">y = G(s)</text><text x="278" y="20.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">y = s</text></svg>`,
        tips: [
          r`Faire au tableau le dessin donné à la fin de la preuve : la courbe de $G$, convexe, et la première bissectrice. La suite $(q_n)$ se lit en escalier.`,
          r`Ne pas oublier l'hypothèse $\mu(\{1\}) < 1$ : si chaque individu a exactement un descendant, $m = 1$ et pourtant $q = 0$.`,
          r`Question probable : l'espérance $\mathbb{E}(Z_n) = m^n$. Pour $m < 1$, l'inégalité de Markov donne directement $\mathbb{P}(Z_n \geq 1) \leq m^n \to 0$.`
        ]
      },
      {
        title: 'Records d\'une suite de variables indépendantes',
        lessons: agregLecons([190, 262, 264, 266], [102, 228, 230, 231, 425, 426]),
        statement: r`Soit $(X_n)_{n \geq 1}$ une suite de variables indépendantes, de même loi, de fonction de répartition **continue** (par exemple une loi à densité). Pour $n \geq 1$, soit $A_n$ l'événement « $X_n$ est un record », c'est-à-dire $X_n > X_i$ pour tout $i < n$ ($A_1 = \Omega$), et $R_n$ le nombre de records parmi $X_1, \dots, X_n$.
1. Les événements $(A_n)_{n \geq 1}$ sont indépendants, et $\mathbb{P}(A_n) = \frac{1}{n}$.
2. Presque sûrement, il y a une infinité de records ; mais, presque sûrement, il n'arrive qu'un nombre fini de fois que les rangs $n$ et $n + 1$ soient tous deux des records.
3. $\dfrac{R_n}{\ln n} \to 1$ en probabilité.`,
        proof: r`:::idee
Seul l'ordre des variables compte, et cet ordre est une permutation uniforme. On la code par les rangs relatifs successifs, qui sont indépendants. Les indicatrices de records sont donc indépendantes, et les outils classiques s'appliquent.
:::

**Étape 1 : pas d'ex æquo.** Pour $i \neq j$, les variables $X_i$ et $X_j$ sont indépendantes et $\mathbb{P}(X_j = x) = 0$ pour tout réel $x$, car la fonction de répartition est continue. Par le théorème de Fubini, $\mathbb{P}(X_i = X_j) = \int \mathbb{P}(X_j = x)\,d\mathbb{P}_{X_i}(x) = 0$. (Pour une loi à densité, c'est l'intégrale d'une densité sur la diagonale, d'aire nulle.) Hors d'un événement négligeable, les $X_i$ sont donc deux à deux distincts.

**Étape 2 : l'ordre est uniforme.** Fixons $n$. Presque sûrement, il existe une unique permutation $\sigma \in \mathfrak{S}_n$ telle que $\sigma(i)$ soit le rang de $X_i$ dans l'ordre croissant. Pour $\tau \in \mathfrak{S}_n$, le vecteur $(X_{\tau(1)}, \dots, X_{\tau(n)})$ a la même loi que $(X_1, \dots, X_n)$, puisque les variables sont indépendantes et de même loi ; sa permutation des rangs est $\sigma \circ \tau$. Donc $\sigma \circ \tau$ et $\sigma$ ont même loi, d'où $\mathbb{P}(\sigma = \tau^{-1}) = \mathbb{P}(\sigma \circ \tau = \mathrm{id}) = \mathbb{P}(\sigma = \mathrm{id})$ : $\sigma$ suit la loi uniforme sur $\mathfrak{S}_n$.

**Étape 3 : les rangs relatifs.** Pour $1 \leq k \leq n$, posons $\rho_k = \operatorname{card}\{i \leq k : \sigma(i) \geq \sigma(k)\} \in \{1, \dots, k\}$. L'application
$$\Phi : \mathfrak{S}_n \to \{1\} \times \{1, 2\} \times \dots \times \{1, \dots, n\}, \qquad \sigma \mapsto (\rho_1, \dots, \rho_n)$$
est injective : $\rho_n$ détermine $\sigma(n) = n + 1 - \rho_n$ ; puis, connaissant $\sigma(n), \dots, \sigma(k+1)$, on connaît l'ensemble $\{\sigma(1), \dots, \sigma(k)\}$, et $\sigma(k)$ est le $\rho_k$-ième plus grand élément de cet ensemble. Les deux ensembles ont pour cardinal $n!$ : $\Phi$ est bijective. L'image de la loi uniforme est la loi uniforme sur le produit, donc $\rho_1, \dots, \rho_n$ sont **indépendantes**, $\rho_k$ étant uniforme sur $\{1, \dots, k\}$. Or $X_k$ est un record si et seulement si $\rho_k = 1$. Les événements $A_1, \dots, A_n$ sont donc indépendants et $\mathbb{P}(A_k) = \frac{1}{k}$. Comme $n$ est quelconque, toute sous-famille finie de $(A_k)_{k \geq 1}$ est indépendante.

**Étape 4 : lemmes de Borel-Cantelli (point 2).** Les $A_n$ sont indépendants et $\sum \frac{1}{n} = +\infty$ : par le second lemme, presque sûrement une infinité de $A_n$ se réalise. En revanche $\mathbb{P}(A_n \cap A_{n+1}) = \frac{1}{n(n+1)}$ est le terme général d'une série convergente : par le premier lemme, presque sûrement, seul un nombre fini de ces événements se réalise.

**Étape 5 : comportement de $R_n$ (point 3).** On a $R_n = \sum_{k=1}^n \mathbf{1}_{A_k}$, donc $\mathbb{E}(R_n) = H_n = \sum_{k=1}^n \frac{1}{k}$ et, par indépendance,
$$\operatorname{Var}(R_n) = \sum_{k=1}^n \frac{1}{k}\Big(1 - \frac{1}{k}\Big) \leq H_n.$$
L'inégalité de Bienaymé-Tchebychev donne, pour $\varepsilon > 0$,
$$\mathbb{P}\Big(\Big|\frac{R_n}{H_n} - 1\Big| \geq \varepsilon\Big) \leq \frac{\operatorname{Var}(R_n)}{\varepsilon^2H_n^2} \leq \frac{1}{\varepsilon^2H_n} \to 0.$$
Donc $\frac{R_n}{H_n} \to 1$ en probabilité, et $H_n \sim \ln n$ : comme $\frac{H_n}{\ln n}$ est une suite déterministe qui tend vers $1$, $\frac{R_n}{\ln n} \to 1$ en probabilité. $\blacksquare$`,
        tips: [
          r`La loi commune n'intervient pas : seul l'ordre compte. On peut donc supposer les variables uniformes sur $[0 ; 1]$.`,
          r`Ordre de grandeur à citer : sur $10\,000$ observations, on attend moins de $10$ records ($H_{10000} \approx 9{,}8$).`,
          r`Prolongement : la convergence a lieu presque sûrement. On l'obtient par Borel-Cantelli le long de $n_j = \lfloor e^{j^2} \rfloor$, puis par monotonie de $(R_n)$.`
        ]
      },
      {
        title: 'La fonction caractéristique détermine la loi',
        scope: 'externe',
        lessons: agregLecons([235, 250, 261], []),
        statement: r`1. Si deux variables aléatoires réelles $X$ et $Y$ ont la même fonction caractéristique, alors elles ont la même loi.
2. Si $\varphi_X \in L^1(\mathbb{R})$, alors $X$ admet pour densité $f(x) = \displaystyle\frac{1}{2\pi}\int_{\mathbb{R}}e^{-itx}\varphi_X(t)\,dt$.
3. Application : la moyenne $\frac{1}{n}(X_1 + \dots + X_n)$ de $n$ variables indépendantes de loi de Cauchy suit la loi de Cauchy.`,
        proof: r`:::idee
On ajoute à $X$ un petit bruit gaussien indépendant : $X + \sigma Z$ a une densité qui s'exprime avec $\varphi_X$ seule. Quand $\sigma \to 0$, on retrouve la loi de $X$, qui ne dépend donc que de $\varphi_X$.
:::

**Étape 1 : régularisation gaussienne.** Pour $\sigma > 0$, soit $g_\sigma(y) = \frac{1}{\sigma\sqrt{2\pi}}e^{-y^2/(2\sigma^2)}$. On connaît la transformée de Fourier d'une gaussienne : $\int_{\mathbb{R}} e^{ity}g_\tau(y)\,dy = e^{-\tau^2t^2/2}$. Avec $\tau = \frac{1}{\sigma}$, en échangeant les rôles des variables, on obtient
$$g_\sigma(y) = \frac{1}{\sigma\sqrt{2\pi}}\int_{\mathbb{R}}e^{-ity}\,\frac{\sigma}{\sqrt{2\pi}}e^{-\sigma^2t^2/2}\,dt = \frac{1}{2\pi}\int_{\mathbb{R}}e^{-ity}e^{-\sigma^2t^2/2}\,dt.$$
Soit $Z$ une variable de loi $\mathcal{N}(0, 1)$ indépendante de $X$ (quitte à changer d'espace probabilisé, ce qui ne change pas la loi de $X$). Pour $h$ borélienne positive, Fubini-Tonelli donne $\mathbb{E}(h(X + \sigma Z)) = \mathbb{E}\big(\int h(X + z)g_\sigma(z)\,dz\big) = \int h(x)\,\mathbb{E}(g_\sigma(x - X))\,dx$. Donc $X + \sigma Z$ a pour densité
$$f_\sigma(x) = \mathbb{E}(g_\sigma(x - X)) = \mathbb{E}\Big(\frac{1}{2\pi}\int_{\mathbb{R}}e^{-it(x-X)}e^{-\sigma^2t^2/2}\,dt\Big) = \frac{1}{2\pi}\int_{\mathbb{R}}e^{-itx}\varphi_X(t)e^{-\sigma^2t^2/2}\,dt. \quad (1)$$
Le théorème de Fubini s'applique, car $|e^{-it(x-X)}e^{-\sigma^2t^2/2}| = e^{-\sigma^2t^2/2}$ est intégrable pour $\mathbb{P} \otimes dt$.

**Étape 2 : unicité (point 1).** D'après $(1)$, $f_\sigma$ ne dépend que de $\varphi_X$. Soit $h$ continue bornée sur $\mathbb{R}$. Quand $\sigma \to 0$, $h(X + \sigma Z) \to h(X)$ en tout point, et $|h(X + \sigma Z)| \leq \|h\|_\infty$. Par convergence dominée,
$$\mathbb{E}(h(X)) = \lim_{\sigma \to 0}\mathbb{E}(h(X + \sigma Z)) = \lim_{\sigma \to 0}\int_{\mathbb{R}}h(x)f_\sigma(x)\,dx.$$
Le membre de droite ne dépend que de $\varphi_X$. Donc si $\varphi_X = \varphi_Y$, alors $\mathbb{E}(h(X)) = \mathbb{E}(h(Y))$ pour toute $h$ continue bornée. En approchant l'indicatrice de $]-\infty ; a]$ par les fonctions continues $h_k$ égales à $1$ sur $]-\infty ; a]$, à $0$ sur $[a + \frac{1}{k} ; +\infty[$ et affines entre les deux, la convergence dominée donne $F_X(a) = F_Y(a)$ : $X$ et $Y$ ont même loi.

**Étape 3 : densité (point 2).** Supposons $\varphi_X \in L^1$. Par convergence dominée (domination par $|\varphi_X|$), $f_\sigma(x) \to f(x)$ pour tout $x$ quand $\sigma \to 0$. Donc $f$ est réelle et positive ; elle est continue, toujours par convergence dominée. De plus $|f_\sigma| \leq \frac{1}{2\pi}\|\varphi_X\|_1$. Soit $h$ continue à **support compact** : la fonction $\frac{1}{2\pi}\|\varphi_X\|_1|h|$ est intégrable et domine $hf_\sigma$, donc
$$\mathbb{E}(h(X)) = \lim_{\sigma \to 0}\int_{\mathbb{R}}hf_\sigma = \int_{\mathbb{R}}hf.$$
Soit $a < b$. On applique cette égalité à une suite croissante de fonctions continues à support compact, à valeurs dans $[0 ; 1]$, qui converge simplement vers $\mathbf{1}_{]a ; b[}$. Par convergence monotone, $\mathbb{P}(a < X < b) = \int_a^b f$. En faisant tendre $a$ vers $-\infty$ et $b$ vers $+\infty$, on voit que $\int_{\mathbb{R}}f = 1$. La mesure de densité $f$ est donc une probabilité, qui coïncide avec la loi de $X$ sur les intervalles ouverts : $f$ est une densité de $X$.

**Étape 4 : loi de Cauchy (point 3).** Soit $W$ de densité $\frac{1}{2}e^{-|x|}$. Un calcul direct donne
$$\varphi_W(t) = \int_0^{+\infty}\cos(tx)e^{-x}\,dx = \operatorname{Re}\frac{1}{1 - it} = \frac{1}{1 + t^2},$$
intégrable. L'étape 3 et la continuité des deux membres donnent, pour tout $x$, $\frac{1}{2}e^{-|x|} = \frac{1}{2\pi}\int_{\mathbb{R}}\frac{e^{-itx}}{1 + t^2}\,dt$, c'est-à-dire $\int_{\mathbb{R}}e^{-itx}\frac{dt}{\pi(1+t^2)} = e^{-|x|}$. Une variable de Cauchy a donc pour fonction caractéristique $t \mapsto e^{-|t|}$. Si $X_1, \dots, X_n$ sont indépendantes de loi de Cauchy, la fonction caractéristique de leur moyenne est $\big(e^{-|t|/n}\big)^n = e^{-|t|}$, et on conclut par l'étape 2. $\blacksquare$`,
        tips: [
          r`Savoir retrouver la transformée de Fourier de la gaussienne (équation différentielle vérifiée par $t \mapsto \int e^{ity}g_1(y)\,dy$, ou prolongement holomorphe).`,
          r`La conclusion sur la loi de Cauchy est un bon contre-exemple à la loi des grands nombres : la moyenne empirique ne se concentre pas, faute d'espérance.`,
          r`Si le temps manque, admettre l'étape 3 et ne garder que l'unicité et l'application à une somme de variables gaussiennes indépendantes.`
        ]
      }
      ,{
        title: r`Répartir des objets dans des cases : loi du couple, covariance, régression, et rôle de la loi de Poisson`,
        lessons: agregLecons([261, 264, 266], [230, 233, 426]),
        statement: r`Soit $p, q > 0$ avec $p + q \leq 1$, et $r = 1 - p - q$. Des objets sont placés, indépendamment les uns des autres, dans une case $A$ avec la probabilité $p$, dans une case $B$ avec la probabilité $q$, ailleurs avec la probabilité $r$. On note $X$ et $Y$ les nombres d'objets dans $A$ et dans $B$ (convention : $0^0 = 1$).
1. Pour $n \geq 1$ objets, $\mathbb{P}(X = i, Y = j) = \dfrac{n!}{i!\,j!\,(n-i-j)!}\,p^iq^jr^{n-i-j}$ si $i + j \leq n$, et $\operatorname{Cov}(X, Y) = -npq$.
2. Pour $n \geq 1$ objets, la loi de $Y$ sachant $X = i$ est $\mathcal{B}\big(n - i, \frac{q}{1-p}\big)$. La fonction $i \mapsto \mathbb{E}(Y \mid X = i)$ est affine : c'est la droite de régression de $Y$ en $X$.
3. Si le nombre d'objets est une variable $N$ de loi $\mathcal{P}(\lambda)$, $\lambda > 0$, indépendante des placements, alors $X$ et $Y$ sont **indépendantes**, de lois $\mathcal{P}(\lambda p)$ et $\mathcal{P}(\lambda q)$.`,
        proof: r`:::idee
Quand le nombre d'objets est fixé, ce qui va dans $A$ manque à $B$ : la covariance est négative. Quand ce nombre est aléatoire, une grande valeur de $X$ suggère aussi qu'il y a beaucoup d'objets, ce qui joue en sens inverse. Pour la loi de Poisson, les deux effets se compensent exactement.
:::

Comme $q > 0$, on a $p < 1$ ; de même $q < 1$.

**Étape 1 : loi du couple (point 1).** On choisit les $i$ objets placés dans $A$, puis les $j$ placés dans $B$ : il y a $\binom ni\binom{n-i}{j} = \frac{n!}{i!\,j!\,(n-i-j)!}$ façons. Par indépendance des placements, chacune a la probabilité $p^iq^jr^{n-i-j}$. Ces événements sont deux à deux incompatibles : on additionne.

**Étape 2 : covariance (point 1).** Soit $A_k$ (respectivement $B_k$) l'événement « l'objet $k$ est dans $A$ » (respectivement dans $B$). Alors $X = \sum_k\mathbf{1}_{A_k}$ et $Y = \sum_l\mathbf{1}_{B_l}$, donc
$$\operatorname{Cov}(X, Y) = \sum_{k, l}\operatorname{Cov}(\mathbf{1}_{A_k}, \mathbf{1}_{B_l}).$$
Si $k \neq l$, les deux indicatrices sont indépendantes : le terme est nul. Si $k = l$, $\mathbf{1}_{A_k}\mathbf{1}_{B_k} = 0$, donc le terme vaut $0 - pq$. D'où $\operatorname{Cov}(X, Y) = -npq$.

**Étape 3 : loi conditionnelle (point 2).** $X$ compte les succès de $n$ épreuves indépendantes : $X \sim \mathcal{B}(n, p)$. Pour $0 \leq j \leq n - i$, en divisant,
$$\mathbb{P}(Y = j \mid X = i) = \frac{\frac{n!}{i!\,j!\,(n-i-j)!}p^iq^jr^{n-i-j}}{\frac{n!}{i!\,(n-i)!}p^i(1-p)^{n-i}} = \binom{n-i}{j}\Big(\frac{q}{1-p}\Big)^j\Big(\frac{r}{1-p}\Big)^{n-i-j}.$$
Comme $q + r = 1 - p$, c'est la loi $\mathcal{B}\big(n-i, \frac{q}{1-p}\big)$, d'espérance $\frac{q}{1-p}(n - i)$.

**Étape 4 : droite de régression (point 2).** Elle a pour équation $y = \mathbb{E}(Y) + \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)}(x - \mathbb{E}(X))$. Ici, $\operatorname{Var}(X) = np(1-p)$, donc
$$y = nq - \frac{npq}{np(1-p)}(x - np) = \frac{q}{1-p}\big(n(1-p) - x + np\big) = \frac{q}{1-p}(n - x).$$
C'est bien la fonction trouvée à l'étape 3.

**Étape 5 : nombre d'objets aléatoire (point 3).** Sachant $N = n$, la loi de $(X, Y)$ est celle du point 1 (pour $n = 0$, $X = Y = 0$). D'après la formule des probabilités totales, en posant $n = i + j + m$, pour tous $i, j \in \mathbb{N}$,
$$\mathbb{P}(X = i, Y = j) = \sum_{m=0}^{+\infty}e^{-\lambda}\frac{\lambda^{i+j+m}}{(i+j+m)!} \cdot \frac{(i+j+m)!}{i!\,j!\,m!}p^iq^jr^m = e^{-\lambda}\frac{(\lambda p)^i}{i!} \cdot \frac{(\lambda q)^j}{j!}\sum_{m=0}^{+\infty}\frac{(\lambda r)^m}{m!}.$$
La dernière somme vaut $e^{\lambda r}$, et $-\lambda + \lambda r = -\lambda p - \lambda q$. Donc
$$\mathbb{P}(X = i, Y = j) = e^{-\lambda p}\frac{(\lambda p)^i}{i!} \times e^{-\lambda q}\frac{(\lambda q)^j}{j!}.$$
En sommant sur $j$, puis sur $i$, on obtient les lois de $X$ et de $Y$ ; la loi du couple est leur produit : $X$ et $Y$ sont indépendantes. $\blacksquare$`,
        tips: [
          r`Donner une situation concrète : les clients d'un magasin qui choisissent la caisse $A$, la caisse $B$, ou n'achètent rien. Si leur nombre suit une loi de Poisson, connaître l'affluence en $A$ ne dit rien sur $B$.`,
          r`Question probable : une covariance nulle entraîne-t-elle l'indépendance ? Non : $X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$ ont une covariance nulle, mais $\mathbb{P}(X = 0, Y = 1) = 0 \neq \mathbb{P}(X = 0)\mathbb{P}(Y = 1)$.`,
          r`Prolongement : c'est la version à un instant de l'amincissement d'un processus de Poisson (AG-23, réservé à l'externe).`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $X$ est indépendante d'elle-même, alors $X$ est constante presque sûrement.`, v: true, a: r`Pour tout réel $x$, $F_X(x) = \mathbb{P}(X \leq x, X \leq x) = F_X(x)^2$, donc $F_X(x) \in \{0 ; 1\}$. Comme $F_X$ est croissante, continue à droite et de limites $0$ et $1$, elle vaut $\mathbf{1}_{[c ; +\infty[}$ avec $c = \inf\{x : F_X(x) = 1\}$ : $X = c$ presque sûrement.` },
      { q: r`Si $\operatorname{Cov}(X, Y) = 0$, alors $X$ et $Y$ sont indépendantes.`, v: false, a: r`$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$ : $\mathbb{E}(XY) = \mathbb{E}(X^3) = 0 = \mathbb{E}(X)\mathbb{E}(Y)$. Pourtant $\mathbb{P}(X = 0, Y = 1) = 0 \neq \frac{1}{3} \times \frac{2}{3}$. L'implication est vraie si $X$ et $Y$ sont des indicatrices d'événements.` },
      { q: r`Une variable aléatoire dont la fonction de répartition est continue admet une densité.`, v: false, a: r`Soit $(\varepsilon_k)$ des variables indépendantes uniformes sur $\{0 ; 1\}$ et $X = \sum_{k \geq 1}\frac{2\varepsilon_k}{3^k}$. Une valeur de $X$ détermine toute la suite $(\varepsilon_k)$ (développement en base $3$ sans le chiffre $1$), donc $\mathbb{P}(X = x) \leq 2^{-n}$ pour tout $n$ : la fonction de répartition est continue. Mais $X$ appartient à l'ensemble de Cantor, de mesure nulle, qui aurait une probabilité nulle si $X$ avait une densité.` },
      { q: r`Si $\sum \mathbb{P}(A_n) = +\infty$ et si $\mathbb{P}(A_n) \to 0$, alors presque sûrement une infinité de $A_n$ se réalise.`, v: false, a: r`Il manque l'indépendance. Avec $U$ uniforme sur $[0 ; 1]$ et $A_n = \{U < \frac{1}{n}\}$, la série diverge, mais $\limsup A_n = \{U = 0\}$ (quitte à prendre $U \geq 0$), de probabilité nulle.` },
      { q: r`(Externe.) Si $\varphi_{X+Y} = \varphi_X\varphi_Y$, alors $X$ et $Y$ sont indépendantes.`, v: false, a: r`Prendre $X$ de loi de Cauchy et $Y = X$ : $\varphi_{X+Y}(t) = \varphi_X(2t) = e^{-2|t|} = \varphi_X(t)\varphi_Y(t)$. Or $X$ n'est pas indépendante d'elle-même, car elle n'est pas constante.` },
      { q: r`Si $X$ est à valeurs dans $\mathbb{N}^*$ et sans mémoire, c'est-à-dire $\mathbb{P}(X > m + n) = \mathbb{P}(X > m)\mathbb{P}(X > n)$ pour tous $m, n \in \mathbb{N}$, alors $X$ est constante égale à $1$ ou suit une loi géométrique.`, v: true, a: r`Soit $a = \mathbb{P}(X > 1)$. Par récurrence, $\mathbb{P}(X > n) = a^n$. Comme $\mathbb{P}(X > n) \to 0$, on a $a < 1$. Alors $\mathbb{P}(X = n) = a^{n-1} - a^n = (1-a)a^{n-1}$ : loi géométrique de paramètre $1 - a$ si $a > 0$, et $X = 1$ presque sûrement si $a = 0$.` },
      { q: r`Si $X$ est à valeurs dans $\mathbb{N}$ et si $\mathbb{E}(X) = 1$ et $\operatorname{Var}(X) = 1$, alors $X$ suit la loi de Poisson de paramètre $1$.`, v: false, a: r`Deux moments ne déterminent pas une loi. Par exemple $\mathbb{P}(X = 0) = \mathbb{P}(X = 2) = \frac{1}{2}$ convient : espérance $1$, variance $1$. Le nombre de points fixes d'une permutation uniforme de $\mathfrak{S}_n$ ($n \geq 2$) en est un autre exemple.` }
    ],
    traps: [
      r`Confondre indépendance et incompatibilité : deux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants.`,
      r`Utiliser $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ ou $G_{X+Y} = G_XG_Y$ sans mentionner l'indépendance, ou au contraire invoquer l'indépendance pour la linéarité de l'espérance, qui n'en a pas besoin.`,
      r`Vérifier l'indépendance deux à deux et conclure à l'indépendance mutuelle.`,
      r`Annoncer une loi sans préciser l'ensemble des valeurs prises : la loi géométrique sur $\mathbb{N}^*$ (rang du premier succès) et celle sur $\mathbb{N}$ (nombre d'échecs) n'ont pas la même espérance.`,
      r`Appliquer le second lemme de Borel-Cantelli à des événements non indépendants, ou oublier de se ramener à une famille **dénombrable** de valeurs de $\varepsilon$ dans un raisonnement presque sûr.`
    ],
    juryQuestions: [
      { q: r`Pour trois événements, l'égalité $\mathbb{P}(A \cap B \cap C) = \mathbb{P}(A)\mathbb{P}(B)\mathbb{P}(C)$ suffit-elle à l'indépendance ?`, a: r`Non : prendre $C = \emptyset$ et $A = B$ avec $0 < \mathbb{P}(A) < 1$. L'égalité s'écrit $0 = 0$, mais $A$ et $B$ ne sont pas indépendants. Pour $n$ événements, il faut vérifier $2^n - n - 1$ égalités.` },
      { q: r`Comment construire une suite infinie de variables de Bernoulli indépendantes ?`, a: r`Sur $[0 ; 1[$ muni de la mesure de Lebesgue, on prend les chiffres du développement binaire propre de $\omega$. L'événement où les $n$ premiers chiffres sont fixés est un intervalle de longueur $2^{-n}$, ce qui donne l'indépendance et le paramètre $\frac{1}{2}$. En regroupant ces chiffres selon une partition de $\mathbb{N}$ en une infinité de parties infinies, on obtient une suite de variables uniformes indépendantes, puis n'importe quelles lois par inversion.` },
      { q: r`Peut-on piper deux dés indépendants pour que la somme soit uniforme sur $\{2, \dots, 12\}$ ?`, a: r`Non. Soit $G_i(s) = sP_i(s)$ leurs fonctions génératrices. On aurait $P_1(s)P_2(s) = \frac{1}{11}(1 + s + \dots + s^{10})$. Le degré total est $10$, donc chaque $P_i$ est de degré $5$, réel et de degré impair : il a une racine réelle. Or $1 + s + \dots + s^{10} = \frac{s^{11}-1}{s-1}$ n'en a aucune.` },
      { q: r`Une loi est-elle déterminée par ses moments ?`, a: r`Pas en général. Si $X = e^N$ avec $N \sim \mathcal{N}(0, 1)$, de densité $f$, les densités $x \mapsto f(x)(1 + a\sin(2\pi\ln x))$, pour $|a| \leq 1$, ont toutes les mêmes moments. C'est vrai pour une variable bornée : la fonction caractéristique est alors développable en série entière sur $\mathbb{R}$, à l'aide des seuls moments.` },
      { q: r`(Externe.) Quelle est la probabilité que la série $\sum \frac{\varepsilon_n}{n}$ converge, où les $\varepsilon_n$ sont indépendants, uniformes sur $\{-1 ; 1\}$ ?`, a: r`L'événement est asymptotique : sa probabilité est $0$ ou $1$ (loi du 0-1). C'est $1$, car $\sum\operatorname{Var}\big(\frac{\varepsilon_n}{n}\big) = \sum\frac{1}{n^2} < +\infty$, et une série de variables indépendantes centrées dont la série des variances converge est presque sûrement convergente.` },
      { q: r`Montrer que $\mathbb{E}(X) = \sum_{n \geq 1}\mathbb{P}(X \geq n)$ pour $X$ à valeurs dans $\mathbb{N}$, et donner une application.`, a: r`$X = \sum_{n \geq 1}\mathbf{1}_{X \geq n}$ ; on prend l'espérance terme à terme, ce qui est licite pour une série à termes positifs. Application : pour le minimum de $k$ dés équilibrés, $\mathbb{P}(\min \geq n) = \big(\frac{7-n}{6}\big)^k$, d'où $\mathbb{E}(\min) = \sum_{j=1}^6\big(\frac{j}{6}\big)^k$.` }
    ],
    recap: [
      r`Probabilités totales : système complet, de probabilités non nulles. Bayes : on inverse le conditionnement.`,
      r`Indépendance **mutuelle** : produit pour toute sous-famille finie. Deux à deux ne suffit pas.`,
      r`Borel-Cantelli : série convergente $\Rightarrow$ $\mathbb{P}(\limsup A_n) = 0$ ; série divergente **et indépendance** $\Rightarrow$ $\mathbb{P}(\limsup A_n) = 1$.`,
      r`$F_X$ caractérise la loi, et $\mathbb{P}(X = x) = F_X(x) - F_X(x^-)$.`,
      r`L'espérance est linéaire sans hypothèse ; $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.`,
      r`$G_X'(1) = \mathbb{E}(X)$ et $\operatorname{Var}(X) = G_X''(1) + G_X'(1) - G_X'(1)^2$.`,
      r`Indépendance : $G_{X+Y} = G_XG_Y$. Somme aléatoire : $G_S = G_N \circ G_X$.`,
      r`$\varphi_X$ existe toujours et caractérise la loi (externe) ; pour $\mathcal{N}(m, \sigma^2)$ : $e^{imt - \sigma^2t^2/2}$.`
    ],
    flashcards: [
      { q: 'Énoncé des deux lemmes de Borel-Cantelli ?', a: r`Si $\sum\mathbb{P}(A_n) < +\infty$, alors $\mathbb{P}(\limsup A_n) = 0$. Si les $A_n$ sont **indépendants** et $\sum\mathbb{P}(A_n) = +\infty$, alors $\mathbb{P}(\limsup A_n) = 1$.` },
      { q: '(Externe.) Loi du 0-1 de Kolmogorov ?', a: r`Si les $X_n$ sont indépendantes, tout événement de la tribu asymptotique $\bigcap_n\sigma(X_n, X_{n+1}, \dots)$ a pour probabilité $0$ ou $1$.` },
      { q: 'Citer quatre objets qui caractérisent la loi d\'une variable réelle.', a: r`La fonction de répartition ; les $\mathbb{E}(h(X))$ pour $h$ continue bornée ; la fonction caractéristique ; la fonction génératrice si $X$ est à valeurs dans $\mathbb{N}$.` },
      { q: r`Variance à partir de la fonction génératrice ?`, a: r`$\operatorname{Var}(X) = G''(1) + G'(1) - G'(1)^2$, si $X$ est de carré intégrable.` },
      { q: r`Fonction génératrice de $X_1 + \dots + X_N$, avec $N$ aléatoire indépendant des $X_i$ ?`, a: r`$G_N \circ G_X$. D'où $\mathbb{E}(S) = \mathbb{E}(N)\mathbb{E}(X)$.` },
      { q: r`Loi du minimum de variables $\mathcal{E}(\lambda_i)$ indépendantes ?`, a: r`$\mathcal{E}(\lambda_1 + \dots + \lambda_n)$, et le minimum est atteint en $i$ avec la probabilité $\frac{\lambda_i}{\lambda_1 + \dots + \lambda_n}$.` },
      { q: r`Si $X \sim \mathcal{P}(\lambda)$ et $Y \sim \mathcal{P}(\mu)$ sont indépendantes, loi de $X$ sachant $X + Y = n$ ?`, a: r`La loi binomiale $\mathcal{B}\big(n, \frac{\lambda}{\lambda + \mu}\big)$.` },
      { q: r`(Externe.) Fonction caractéristique de $\mathcal{N}(m, \sigma^2)$ ?`, a: r`$\varphi(t) = \exp\big(imt - \frac{\sigma^2t^2}{2}\big)$.` },
      { q: 'Probabilité d\'extinction d\'un processus de Galton-Watson ?', a: r`C'est le plus petit point fixe dans $[0 ; 1]$ de la fonction génératrice de la loi de reproduction. Hors du cas « exactement un descendant », elle vaut $1$ si et seulement si l'espérance est au plus $1$.` },
      { q: r`Combien une suite de $n$ observations indépendantes de même loi continue compte-t-elle de records en moyenne ?`, a: r`$H_n = 1 + \frac{1}{2} + \dots + \frac{1}{n} \sim \ln n$, et les événements « record au rang $k$ » sont indépendants.` }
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
    X(1, 1, 'Fiabilité d\'un dépistage', 'Appliquer la formule de Bayes',
      r`Une maladie touche $20\,\%$ d'une population. Un test est positif chez $90\,\%$ des malades et chez $10\,\%$ des personnes saines. Une personne prise au hasard a un test positif. Quelle est la probabilité qu'elle soit malade ? (Fraction irréductible.)`, '9/13',
      r`Le système complet d'événements est formé de « malade » et « sain ».`,
      r`Calculez d'abord la probabilité d'un test positif : $0{,}2 \times 0{,}9 + 0{,}8 \times 0{,}1$.`,
      r`Probabilités totales : $\mathbb{P}(T) = 0{,}2 \times 0{,}9 + 0{,}8 \times 0{,}1 = 0{,}18 + 0{,}08 = 0{,}26$. Formule de Bayes : $\mathbb{P}(M \mid T) = \frac{0{,}18}{0{,}26} =$ **9/13**, soit environ $69\,\%$.`),
    Q(2, 1, 'Variance d\'une somme', 'Distinguer indépendance et non-corrélation',
      r`Soit $X$ et $Y$ deux variables de carré intégrable. À quelle condition, nécessaire et suffisante, a-t-on $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ ?`,
      [r`$\operatorname{Cov}(X, Y) = 0$`, r`$X$ et $Y$ sont indépendantes`, r`$X$ et $Y$ ont la même loi`, r`aucune : l'égalité est toujours vraie`], 0,
      r`Développez $\operatorname{Var}(X + Y)$ par bilinéarité de la covariance.`,
      r`L'indépendance est une condition suffisante. Est-elle nécessaire ?`,
      r`$\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$ : l'égalité équivaut à $\operatorname{Cov}(X, Y) = 0$. L'indépendance suffit mais n'est pas nécessaire : $X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$ sont non corrélées et dépendantes.`),
    X(3, 1, 'Reconnaître une loi par sa fonction génératrice', 'Utiliser une fonction génératrice',
      r`Une variable $X$ à valeurs dans $\mathbb{N}$ a pour fonction génératrice $G_X(s) = \dfrac{(1 + 2s)^3}{27}$. Donnez $\operatorname{Var}(X)$. (Fraction irréductible.)`, '2/3',
      r`Écrivez $G_X(s)$ sous la forme $(q + ps)^n$.`,
      r`$G_X(s) = \big(\frac{1}{3} + \frac{2}{3}s\big)^3$ : quelle est cette loi ?`,
      r`$G_X(s) = \big(\frac{1}{3} + \frac{2}{3}s\big)^3$ est la fonction génératrice de $\mathcal{B}\big(3, \frac{2}{3}\big)$, et la fonction génératrice caractérise la loi. Donc $\operatorname{Var}(X) = 3 \times \frac{2}{3} \times \frac{1}{3} =$ **2/3**.`),
    X(4, 2, 'Fonction d\'une variable uniforme', 'Déterminer une loi par la fonction de répartition',
      r`Soit $U$ une variable de loi uniforme sur $[0 ; 1]$. Calculez $\mathbb{P}\Big(U(1 - U) \leq \dfrac{3}{16}\Big)$.`, '1/2',
      r`Résolvez l'inéquation $u(1 - u) \leq \frac{3}{16}$ sur $[0 ; 1]$.`,
      r`Les solutions de $u^2 - u + \frac{3}{16} = 0$ sont $\frac{1}{4}$ et $\frac{3}{4}$.`,
      r`$u(1-u) \leq \frac{3}{16}$ équivaut à $u^2 - u + \frac{3}{16} \geq 0$, soit $\big(u - \frac{1}{4}\big)\big(u - \frac{3}{4}\big) \geq 0$, c'est-à-dire $u \leq \frac{1}{4}$ ou $u \geq \frac{3}{4}$. La probabilité vaut $\frac{1}{4} + \frac{1}{4} =$ **1/2**.`,
      { acceptedAnswers: ['0,5', '0.5'] }),
    Q(5, 2, 'Trois événements issus de deux dés', 'Étudier l\'indépendance d\'événements',
      r`On lance deux dés équilibrés. Soit $A$ : « le premier dé est pair », $B$ : « le second dé est pair », $C$ : « la somme est paire ». Que peut-on affirmer ?`,
      [r`$A$, $B$, $C$ sont indépendants deux à deux, mais pas mutuellement`, r`$A$, $B$, $C$ sont mutuellement indépendants`, r`$A$ et $B$ sont indépendants, mais $A$ et $C$ ne le sont pas`, r`$A$ et $C$ sont incompatibles`], 0,
      r`Calculez $\mathbb{P}(A \cap C)$ : si le premier dé est pair, à quelle condition la somme est-elle paire ?`,
      r`$A \cap C = A \cap B$. Que vaut alors $\mathbb{P}(A \cap B \cap C)$ ?`,
      r`$\mathbb{P}(A) = \mathbb{P}(B) = \mathbb{P}(C) = \frac{1}{2}$, et $A \cap C = B \cap C = A \cap B$, de probabilité $\frac{1}{4}$ : les événements sont indépendants deux à deux. Mais $A \cap B \cap C = A \cap B$, de probabilité $\frac{1}{4} \neq \frac{1}{8}$.`),
    X(6, 2, 'Nombre de 1 avant le premier 6', 'Conditionner et utiliser une loi géométrique',
      r`On lance un dé équilibré jusqu'à l'apparition du premier $6$. Soit $N$ le nombre de $1$ obtenus avant ce premier $6$. Calculez $\operatorname{Var}(N)$.`, '2',
      r`Ne retenez que les lancers qui donnent $1$ ou $6$ : les autres n'ont aucune influence sur $N$.`,
      r`Parmi les lancers donnant $1$ ou $6$, chacun vaut $6$ avec la probabilité $\frac{1}{2}$, indépendamment. Quelle est la loi de $N + 1$ ?`,
      r`En ne gardant que les lancers donnant $1$ ou $6$, on obtient une suite d'épreuves indépendantes de succès « obtenir $6$ » de probabilité $\frac{1}{2}$. $N + 1$ est le rang du premier succès : $N + 1 \sim \mathcal{G}\big(\frac{1}{2}\big)$. Donc $\operatorname{Var}(N) = \operatorname{Var}(N+1) = \frac{1/2}{(1/2)^2} =$ **2**.`),
    X(7, 2, 'Covariance de compteurs multinomiaux', 'Calculer une covariance',
      r`On lance $12$ fois un dé équilibré. Soit $X$ le nombre de $1$ et $Y$ le nombre de $6$. Calculez $\operatorname{Cov}(X, Y)$. (Fraction irréductible.)`, '-1/3',
      r`Écrivez $X$ et $Y$ comme sommes d'indicatrices, lancer par lancer.`,
      r`$\operatorname{Cov}(X, Y) = \sum_{i,j}\operatorname{Cov}(\mathbf{1}_{A_i}, \mathbf{1}_{B_j})$ ; les termes $i \neq j$ sont nuls par indépendance.`,
      r`Avec $A_i$ : « le lancer $i$ donne $1$ » et $B_i$ : « le lancer $i$ donne $6$ », seuls les termes $i = j$ comptent. $\operatorname{Cov}(\mathbf{1}_{A_i}, \mathbf{1}_{B_i}) = \mathbb{P}(A_i \cap B_i) - \frac{1}{36} = -\frac{1}{36}$. Donc $\operatorname{Cov}(X, Y) = -\frac{12}{36} =$ **-1/3**. Le signe est naturel : plus il y a de $1$, moins il reste de place pour les $6$.`),
    X(8, 3, 'Trois éléments dans le même cycle', 'Dénombrer dans le groupe symétrique',
      r`Soit $\sigma$ une permutation de loi uniforme sur $\mathfrak{S}_{10}$. Quelle est la probabilité que $1$, $2$ et $3$ appartiennent au même cycle ?`, '1/3',
      r`Commencez par chercher la loi de la longueur du cycle de $1$.`,
      r`La longueur du cycle de $1$ est uniforme sur $\{1, \dots, 10\}$. Sachant qu'elle vaut $\ell$, les autres éléments du cycle forment une partie uniforme à $\ell - 1$ éléments de $\{2, \dots, 10\}$.`,
      r`Il y a $\frac{9!}{(10-\ell)!}$ cycles de longueur $\ell$ contenant $1$, puis $(10-\ell)!$ façons de compléter : la longueur du cycle de $1$ vaut $\ell$ avec la probabilité $\frac{1}{10}$. Sachant cela, la probabilité que $2$ et $3$ y soient est $\frac{(\ell-1)(\ell-2)}{9 \times 8}$. Donc la probabilité cherchée est $\frac{1}{720}\sum_{\ell=1}^{10}(\ell-1)(\ell-2) = \frac{2}{720}\sum_{\ell}\binom{\ell-1}{2} = \frac{2}{720}\binom{10}{3} = \frac{240}{720} =$ **1/3**.`),
    X(9, 3, 'Durée de vie d\'un système en parallèle', 'Calculer l\'espérance d\'un maximum',
      r`$X$ et $Y$ sont indépendantes, de lois exponentielles $\mathcal{E}(1)$ et $\mathcal{E}(2)$. Calculez $\mathbb{E}(\max(X, Y))$. (Fraction irréductible.)`, '7/6',
      r`Reliez $\max(X, Y)$, $\min(X, Y)$ et $X + Y$.`,
      r`$\min(X, Y)$ suit une loi exponentielle : de quel paramètre ?`,
      r`$\max(X, Y) = X + Y - \min(X, Y)$ et $\min(X, Y) \sim \mathcal{E}(3)$, car $\mathbb{P}(\min > t) = e^{-t}e^{-2t}$. Donc $\mathbb{E}(\max) = 1 + \frac{1}{2} - \frac{1}{3} =$ **7/6**.`),
    Q(10, 3, 'Laquelle est une fonction caractéristique ?', 'Connaître les propriétés des fonctions caractéristiques',
      r`(Externe.) Une seule de ces fonctions est la fonction caractéristique d'une variable aléatoire réelle. Laquelle ?`,
      [r`$t \mapsto \cos t$`, r`$t \mapsto e^{-t^4}$`, r`$t \mapsto \dfrac{1}{1 + |t| + i}$`, r`$t \mapsto 1 - \sin^2(t)\,\mathbf{1}_{t > 0}$`], 0,
      r`Testez $\varphi(0) = 1$, $\varphi(-t) = \overline{\varphi(t)}$, puis la dérivée seconde en $0$.`,
      r`Si $\varphi$ est deux fois dérivable en $0$ avec $\varphi''(0) = 0$ et $\varphi'(0) = 0$, que vaut la variance ?`,
      r`$\cos t = \frac{1}{2}(e^{it} + e^{-it})$ est la fonction caractéristique d'une variable uniforme sur $\{-1 ; 1\}$. Pour $e^{-t^4}$, on aurait $\mathbb{E}(X^2) = -\varphi''(0) = 0$, donc $X = 0$ et $\varphi = 1$ : contradiction. $\frac{1}{1 + |t| + i}$ ne vaut pas $1$ en $0$. $1 - \sin^2(t)\,\mathbf{1}_{t > 0}$ est réelle sans être paire, ce qui contredit $\varphi(-t) = \overline{\varphi(t)}$.`),
    X(11, 4, 'Extinction à partir de plusieurs ancêtres', 'Étudier un processus de branchement',
      r`Dans un processus de Galton-Watson, chaque individu a $0$, $1$ ou $2$ descendants avec les probabilités respectives $\frac{1}{4}$, $\frac{1}{4}$ et $\frac{1}{2}$. La population initiale compte **trois** individus. Quelle est la probabilité d'extinction ?`, '1/8',
      r`Cherchez d'abord la probabilité d'extinction avec un seul ancêtre : c'est un point fixe de la fonction génératrice. Lequel ?`,
      r`Les lignées issues des trois ancêtres sont indépendantes, et toutes doivent s'éteindre.`,
      r`$G(s) = \frac{1}{4} + \frac{s}{4} + \frac{s^2}{2}$, et $G(s) = s$ équivaut à $2s^2 - 3s + 1 = 0$, soit $s \in \{\frac{1}{2} ; 1\}$. La probabilité d'extinction depuis un ancêtre est le plus petit point fixe, $\frac{1}{2}$. Les trois lignées sont indépendantes : la probabilité cherchée est $\big(\frac{1}{2}\big)^3 =$ **1/8**.`,
      { acceptedAnswers: ['0,125', '0.125'] }),
    X(12, 4, 'Cinq points dans un demi-cercle', 'Décomposer un événement en événements incompatibles',
      r`On place au hasard, uniformément et indépendamment, cinq points sur un cercle. Quelle est la probabilité qu'il existe un demi-cercle les contenant tous ?`, '5/16',
      r`Pour chaque point, considérez l'événement $E_i$ : « les quatre autres points sont dans le demi-cercle qui commence en ce point et tourne dans le sens direct ».`,
      r`Montrez que les $E_i$ sont deux à deux incompatibles (à un événement négligeable près), puis calculez $\mathbb{P}(E_i)$ en conditionnant par la position du point $i$.`,
      r`Si les points sont tous dans un demi-cercle, exactement l'un d'eux est le « premier » dans le sens direct : l'événement cherché est, à un ensemble négligeable près, la réunion disjointe des $E_i$. En effet, si $E_i$ et $E_j$ étaient réalisés, le point $j$ serait à une distance angulaire directe inférieure à $\pi$ du point $i$, et réciproquement, alors que ces deux distances ont pour somme $2\pi$. Sachant la position du point $i$, chacun des quatre autres est dans le demi-cercle avec la probabilité $\frac{1}{2}$, indépendamment : $\mathbb{P}(E_i) = \frac{1}{16}$. La probabilité vaut $5 \times \frac{1}{16} =$ **5/16**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-20-ds-01', title: 'Vrai ou faux justifié : indépendance et lois', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple. Toutes les variables sont définies sur un même espace probabilisé.

1. Si $A$ et $B$ sont indépendants, et si $B$ et $C$ sont indépendants, alors $A$ et $C$ sont indépendants.
2. Si $A$ et $B$ sont indépendants, alors $\overline{A}$ et $\overline{B}$ sont indépendants.
3. Si $X$ et $Y$ sont indépendantes, de lois de Poisson de paramètres $\lambda$ et $\mu$, alors la loi de $X$ sachant $\{X + Y = n\}$ est binomiale.
4. Si $X$ est intégrable, alors $n\,\mathbb{P}(|X| \geq n) \to 0$.
5. Si $X$ et $Y$ ont la même loi, alors $\mathbb{P}(X = Y) > 0$.
6. Soit $(X_n)_{n \geq 1}$ des variables indépendantes, $X_n$ suivant la loi de Bernoulli de paramètre $\frac{1}{n}$. Alors, presque sûrement, $X_nX_{n+1} = 0$ à partir d'un certain rang.`,
      solution: r`**1. Faux.** Prendre deux événements indépendants $A$ et $B$ avec $0 < \mathbb{P}(A) < 1$, et $C = A$. Alors $B$ et $C$ sont indépendants, mais $A$ n'est pas indépendant de lui-même, car $\mathbb{P}(A) \neq \mathbb{P}(A)^2$.

**2. Vrai.** $\mathbb{P}(\overline{A} \cap \overline{B}) = 1 - \mathbb{P}(A \cup B) = 1 - \mathbb{P}(A) - \mathbb{P}(B) + \mathbb{P}(A)\mathbb{P}(B) = (1 - \mathbb{P}(A))(1 - \mathbb{P}(B))$.

**3. Vrai.** $X + Y$ suit la loi $\mathcal{P}(\lambda + \mu)$. Pour $0 \leq k \leq n$, par indépendance,
$$\mathbb{P}(X = k \mid X + Y = n) = \frac{e^{-\lambda}\frac{\lambda^k}{k!}\,e^{-\mu}\frac{\mu^{n-k}}{(n-k)!}}{e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!}} = \binom{n}{k}\Big(\frac{\lambda}{\lambda+\mu}\Big)^k\Big(\frac{\mu}{\lambda+\mu}\Big)^{n-k}.$$
C'est la loi $\mathcal{B}\big(n, \frac{\lambda}{\lambda+\mu}\big)$.

**4. Vrai.** $n\mathbf{1}_{|X| \geq n} \leq |X|\mathbf{1}_{|X| \geq n}$, donc $n\,\mathbb{P}(|X| \geq n) \leq \mathbb{E}(|X|\mathbf{1}_{|X| \geq n})$. La suite $|X|\mathbf{1}_{|X| \geq n}$ tend vers $0$ en tout point et est dominée par $|X|$, intégrable : par convergence dominée, le membre de droite tend vers $0$.

**5. Faux.** Avec $X$ uniforme sur $\{-1 ; 1\}$ et $Y = -X$, les lois sont égales et $\mathbb{P}(X = Y) = 0$.

**6. Vrai.** Par indépendance, $\mathbb{P}(X_nX_{n+1} = 1) = \frac{1}{n(n+1)}$, terme général d'une série convergente. Le premier lemme de Borel-Cantelli s'applique (il ne demande pas l'indépendance des événements $\{X_nX_{n+1} = 1\}$, qui est d'ailleurs fausse). Pourtant, par le second lemme, $X_n = 1$ pour une infinité de $n$, presque sûrement.`
    },
    {
      id: 'agreg-20-ds-02', title: 'Une loi de probabilité pour l\'arithmétique', difficulty: 3, points: 9,
      statement: r`Pour $s > 1$, on pose $\zeta(s) = \displaystyle\sum_{n \geq 1}\frac{1}{n^s}$. On dit que $X$ suit la loi zêta de paramètre $s$ si $\mathbb{P}(X = n) = \dfrac{1}{\zeta(s)\,n^s}$ pour tout $n \in \mathbb{N}^*$. On note $\mathcal{P}$ l'ensemble des nombres premiers.

Dans les questions 1 à 4, $X$ suit la loi zêta de paramètre $s$.
1. Pour quelles valeurs de $s$ la variable $X$ est-elle intégrable ? Calculer alors $\mathbb{E}(X)$.
2. Pour $m \in \mathbb{N}^*$, calculer $\mathbb{P}(m \text{ divise } X)$. En déduire que les événements $D_p = \{p \text{ divise } X\}$, $p \in \mathcal{P}$, sont mutuellement indépendants.
3. a) Déduire de la question 2 l'identité $\dfrac{1}{\zeta(s)} = \displaystyle\prod_{p \in \mathcal{P}}\Big(1 - \frac{1}{p^s}\Big)$.
b) En faisant tendre $s$ vers $1$, montrer que $\displaystyle\sum_{p \in \mathcal{P}}\frac{1}{p}$ diverge.
4. Pour $p \in \mathcal{P}$, soit $v_p(X)$ l'exposant de $p$ dans la décomposition de $X$ en facteurs premiers. Déterminer la loi de $v_p(X)$ et son espérance. Quelle est la probabilité que $X$ ne soit divisible par aucun carré d'un nombre premier ?
5. Soit $X$ et $Y$ indépendantes, de loi zêta de paramètre $s$, et $D$ leur pgcd. Montrer que $D$ suit une loi zêta et préciser son paramètre. Que vaut $\mathbb{P}(X \wedge Y = 1)$ ?`,
      solution: r`**1.** $\sum_{n \geq 1}n\,\mathbb{P}(X = n) = \frac{1}{\zeta(s)}\sum_{n \geq 1}\frac{1}{n^{s-1}}$ converge si et seulement si $s > 2$, et alors $\mathbb{E}(X) = \frac{\zeta(s-1)}{\zeta(s)}$.

**2.** Les multiples de $m$ sont les $mk$, $k \in \mathbb{N}^*$, donc
$$\mathbb{P}(m \mid X) = \sum_{k \geq 1}\frac{1}{\zeta(s)(mk)^s} = \frac{1}{m^s}.$$
Soit $p_1, \dots, p_r$ des nombres premiers distincts. Comme ils sont deux à deux premiers entre eux, $D_{p_1} \cap \dots \cap D_{p_r}$ est l'événement « $p_1 \cdots p_r$ divise $X$ ». Sa probabilité est $(p_1 \cdots p_r)^{-s} = \prod_i \mathbb{P}(D_{p_i})$. Toute sous-famille finie vérifie la formule du produit : les $D_p$ sont mutuellement indépendants.

**3. a)** Tout entier $n \geq 2$ a un diviseur premier, donc $\{X = 1\} = \bigcap_{p \in \mathcal{P}}\overline{D_p}$. Pour $N \geq 2$, les événements $\overline{D_p}$, $p \leq N$, sont indépendants, donc $\mathbb{P}\big(\bigcap_{p \leq N}\overline{D_p}\big) = \prod_{p \leq N}(1 - p^{-s})$. Ces événements décroissent quand $N$ augmente ; par continuité monotone, $\mathbb{P}(X = 1) = \prod_{p \in \mathcal{P}}(1 - p^{-s})$. Or $\mathbb{P}(X = 1) = \frac{1}{\zeta(s)}$.

**b)** On a $\zeta(s) \geq \sum_{n=1}^N n^{-s}$ pour tout $N$, donc $\liminf_{s \to 1^+}\zeta(s) \geq \sum_{n=1}^N\frac{1}{n}$ pour tout $N$ : $\zeta(s) \to +\infty$ quand $s \to 1^+$. Supposons $\sum\frac{1}{p}$ convergente. Alors le produit $\Pi = \prod_p\big(1 - \frac{1}{p}\big)$ est strictement positif : pour $0 \leq x \leq \frac{1}{2}$, $\ln(1-x) \geq -2x$ (par concavité), donc $\prod_{p \leq N}\big(1 - \frac{1}{p}\big) \geq \exp\big(-2\sum_p\frac{1}{p}\big)$. Or, pour $s > 1$, $1 - p^{-s} \geq 1 - p^{-1}$, donc $\frac{1}{\zeta(s)} \geq \Pi > 0$ : contradiction avec $\frac{1}{\zeta(s)} \to 0$. La série $\sum\frac{1}{p}$ diverge.

**4.** Pour $k \geq 0$, $\mathbb{P}(v_p(X) \geq k) = \mathbb{P}(p^k \mid X) = p^{-ks}$, donc
$$\mathbb{P}(v_p(X) = k) = p^{-ks} - p^{-(k+1)s} = (1 - p^{-s})\,(p^{-s})^k.$$
Ainsi $v_p(X) + 1$ suit la loi géométrique de paramètre $1 - p^{-s}$. L'espérance est $\sum_{k \geq 1}\mathbb{P}(v_p(X) \geq k) = \sum_{k \geq 1}p^{-ks} = \frac{1}{p^s - 1}$.
Les événements « $p^2$ divise $X$ » sont indépendants, par le même argument qu'en 2, et de probabilité $p^{-2s}$. Par continuité monotone, la probabilité que $X$ soit sans facteur carré est $\prod_p(1 - p^{-2s}) = \frac{1}{\zeta(2s)}$, d'après la question 3 a) appliquée à $2s$.

**5.** Soit $d \in \mathbb{N}^*$. On a $D = d$ si et seulement si $X = da$ et $Y = db$ avec $a \wedge b = 1$. Par indépendance,
$$\mathbb{P}(D = d) = \sum_{a \wedge b = 1}\frac{1}{\zeta(s)^2(da)^s(db)^s} = \frac{C}{d^{2s}}, \qquad C = \frac{1}{\zeta(s)^2}\sum_{a \wedge b = 1}\frac{1}{(ab)^s}.$$
La somme de ces probabilités vaut $1$, donc $C = \frac{1}{\zeta(2s)}$ : $D$ suit la loi zêta de paramètre $2s$. En particulier $\mathbb{P}(X \wedge Y = 1) = \frac{1}{\zeta(2s)}$. Pour $s = 2$, on trouve $\frac{1}{\zeta(4)} = \frac{90}{\pi^4} \approx 0{,}924$. $\blacksquare$`
    },
    {
      id: 'agreg-20-ds-03', title: 'Retours à l\'origine d\'une marche aléatoire', difficulty: 4, points: 10,
      statement: r`Soit $p \in ]0 ; 1[$ et $q = 1 - p$. Soit $(\varepsilon_n)_{n \geq 1}$ des variables indépendantes telles que $\mathbb{P}(\varepsilon_n = 1) = p$ et $\mathbb{P}(\varepsilon_n = -1) = q$. On pose $S_0 = 0$, $S_n = \varepsilon_1 + \dots + \varepsilon_n$ et $T = \inf\{n \geq 1 : S_n = 0\} \in \mathbb{N}^* \cup \{+\infty\}$. On note $u_n = \mathbb{P}(S_{2n} = 0)$ et $f_n = \mathbb{P}(T = 2n)$, puis, pour $s \in [0 ; 1[$,
$$U(s) = \sum_{n \geq 0}u_ns^n, \qquad F(s) = \sum_{n \geq 1}f_ns^n.$$
On admet la formule de Stirling et, pour $|x| < 1$, $\displaystyle\frac{1}{\sqrt{1-x}} = \sum_{n \geq 0}\binom{2n}{n}\frac{x^n}{4^n}$.

**Partie A : loi du premier retour**
1. Calculer $u_n$ et en déduire $U(s)$.
2. Montrer que $u_n = \displaystyle\sum_{k=1}^n f_ku_{n-k}$ pour $n \geq 1$. En déduire $F(s)$.
3. Montrer que $\mathbb{P}(T < +\infty) = 1 - |p - q|$.

**Partie B : cas symétrique.** On suppose $p = q = \frac{1}{2}$.
4. Déterminer $f_n$ et montrer que $\mathbb{E}(T) = +\infty$.
5. Montrer que $\mathbb{P}(T > 2n) = \mathbb{P}(S_{2n} = 0)$ et en donner un équivalent.

**Partie C : nombre de retours et dimension**
6. Soit $N$ le nombre de retours en $0$ (éventuellement infini). Montrer que $\mathbb{P}(N \geq k) = \mathbb{P}(T < +\infty)^k$ pour tout $k \geq 1$. En déduire la loi de $N$ si $p \neq q$, puis le cas $p = q$, et une condition nécessaire et suffisante pour que $\mathbb{P}(T < +\infty) = 1$ portant sur la série $\sum u_n$.
7. On considère la marche aléatoire simple symétrique sur $\mathbb{Z}^2$ : à chaque étape, le point se déplace d'une unité dans l'une des quatre directions, avec probabilité $\frac{1}{4}$. En étudiant $(X_n + Y_n, X_n - Y_n)$, montrer qu'elle revient presque sûrement à l'origine.
8. Soit $d \geq 1$ et $S^{(1)}, \dots, S^{(d)}$ des marches simples symétriques indépendantes sur $\mathbb{Z}$. Pour quelles valeurs de $d$ la marche $(S^{(1)}, \dots, S^{(d)})$ revient-elle presque sûrement à l'origine ?`,
      solution: r`**1.** $S_{2n} = 0$ signifie que $n$ des $2n$ pas valent $+1$ : $u_n = \binom{2n}{n}(pq)^n$. Comme $4pq = 1 - (p-q)^2 \leq 1$, on a $4pqs < 1$ pour $s \in [0 ; 1[$, et la formule admise donne $U(s) = \dfrac{1}{\sqrt{1 - 4pqs}}$.

**2.** Un retour en $0$ n'a lieu qu'en un instant pair. On décompose $\{S_{2n} = 0\}$ selon la valeur $2k$ de $T$, $1 \leq k \leq n$ :
$$\{S_{2n} = 0, T = 2k\} = \{T = 2k\} \cap \{\varepsilon_{2k+1} + \dots + \varepsilon_{2n} = 0\}.$$
L'événement $\{T = 2k\}$ ne dépend que de $\varepsilon_1, \dots, \varepsilon_{2k}$ : par le lemme des coalitions, les deux événements sont indépendants, et le second a pour probabilité $u_{n-k}$ (les pas ont même loi). D'où la formule. On multiplie par $s^n$ et on somme (produit de Cauchy de séries à termes positifs, convergentes pour $s < 1$) : $U(s) - 1 = F(s)U(s)$, d'où
$$F(s) = 1 - \frac{1}{U(s)} = 1 - \sqrt{1 - 4pqs}.$$

**3.** Par convergence monotone, $\mathbb{P}(T < +\infty) = \sum_{n \geq 1}f_n = \lim_{s \to 1^-}F(s) = 1 - \sqrt{1 - 4pq} = 1 - \sqrt{(p-q)^2} = 1 - |p-q|$.

**4.** Ici $F(s) = 1 - \sqrt{1-s}$. On a $\sqrt{1-s} = (1-s)\sum_n\binom{2n}{n}\frac{s^n}{4^n}$, donc, avec $u_n = \binom{2n}{n}4^{-n}$, $f_n = u_{n-1} - u_n$. Comme $\frac{u_{n-1}}{u_n} = \frac{4n^2}{2n(2n-1)} = \frac{2n}{2n-1}$, on obtient
$$f_n = u_n\Big(\frac{2n}{2n-1} - 1\Big) = \frac{1}{(2n-1)4^n}\binom{2n}{n}.$$
Par convergence monotone, $\mathbb{E}(T) \geq \sum_{n \geq 1}2nf_n = 2\lim_{s \to 1^-}F'(s) = \lim_{s \to 1^-}\frac{1}{\sqrt{1-s}} = +\infty$. Le retour est certain, mais son temps moyen est infini.

**5.** D'après la question 3, $T$ est fini presque sûrement, donc $\mathbb{P}(T > 2n) = \sum_{k > n}f_k = \sum_{k > n}(u_{k-1} - u_k) = u_n$, car $u_k \to 0$. La formule de Stirling donne $u_n = \frac{(2n)!}{4^n(n!)^2} \sim \frac{\sqrt{4\pi n}}{2\pi n} = \frac{1}{\sqrt{\pi n}}$.

**6.** Notons $\rho = \mathbb{P}(T < +\infty)$. Pour $k \geq 1$, en décomposant selon la valeur de $T$, et puisque la marche $(S_{2j+i} - S_{2j})_{i \geq 0}$ est indépendante de $\{T = 2j\}$ et de même loi que $(S_i)$,
$$\mathbb{P}(N \geq k+1) = \sum_{j \geq 1}\mathbb{P}(T = 2j)\,\mathbb{P}(N \geq k) = \rho\,\mathbb{P}(N \geq k).$$
Comme $\mathbb{P}(N \geq 1) = \rho$, une récurrence donne $\mathbb{P}(N \geq k) = \rho^k$.
Si $p \neq q$, $\rho < 1$ et $\mathbb{P}(N = k) = \rho^k(1 - \rho)$ pour $k \in \mathbb{N}$, avec $1 - \rho = |p - q|$ : $N + 1$ suit la loi géométrique de paramètre $|p - q|$. Si $p = q$, $\rho = 1$ et $N = +\infty$ presque sûrement (continuité décroissante).
D'autre part $\mathbb{E}(N) = \sum_{n \geq 1}u_n$ (somme d'indicatrices) et $\mathbb{E}(N) = \sum_{k \geq 1}\rho^k$. Donc $\rho = 1$ si et seulement si $\sum u_n$ diverge. Ce raisonnement n'utilise que l'indépendance et l'identité des lois des pas : il est valable dans $\mathbb{Z}^d$.

**7.** Soit $(X_n, Y_n)$ la marche. À chaque étape, l'accroissement de $(X_n + Y_n, X_n - Y_n)$ est l'image de $(1, 0)$, $(-1, 0)$, $(0, 1)$ ou $(0, -1)$, c'est-à-dire $(1, 1)$, $(-1, -1)$, $(1, -1)$ ou $(-1, 1)$, avec probabilité $\frac{1}{4}$ : ses deux coordonnées sont indépendantes et uniformes sur $\{-1 ; 1\}$. Donc $(X_n + Y_n)$ et $(X_n - Y_n)$ sont deux marches simples symétriques indépendantes sur $\mathbb{Z}$, et $(X_n, Y_n) = 0$ si et seulement si elles sont nulles toutes les deux. La probabilité d'être à l'origine à l'instant $2n$ est $u_n^2 \sim \frac{1}{\pi n}$, terme général d'une série divergente. D'après la question 6, le retour est presque sûr.

**8.** La probabilité d'être à l'origine à l'instant $2n$ est $u_n^d \sim (\pi n)^{-d/2}$, sommable si et seulement si $d \geq 3$. La marche revient presque sûrement à l'origine si et seulement si **$d \in \{1 ; 2\}$**. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`L'indépendance suffit, mais est-elle nécessaire ? Essayez $X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$.`,
      r`Essayez $Y = X$ : que vaut $\operatorname{Var}(2X)$ ?`,
      r`Développez $\operatorname{Var}(X + Y)$ : un terme croisé apparaît. Essayez aussi avec $Y = X$.`
    ],
    5: [
      r`Calculez $\mathbb{P}(A \cap B \cap C)$ et comparez avec $\mathbb{P}(A)\,\mathbb{P}(B)\,\mathbb{P}(C) = \frac18$.`,
      r`Quand le premier dé est pair, avec quelle probabilité la somme est-elle paire ? Comparez avec $\mathbb{P}(C)$.`,
      r`Que se passe-t-il si les deux dés sont pairs ?`
    ],
    10: [
      r`La dérivée seconde de cette fonction en $0$ est nulle : que vaudrait alors $\mathbb{E}(X^2)$ ?`,
      r`Une fonction caractéristique vaut $1$ en $0$. Que vaut celle-ci en $0$ ?`,
      r`Comme $\varphi(-t) = \overline{\varphi(t)}$, une fonction caractéristique à valeurs réelles est paire. Est-ce le cas ici ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
