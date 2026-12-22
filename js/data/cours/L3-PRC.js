/**
 * Cours L3-PRC : probabilités continues et statistique. Format : README, « Cours du supérieur ». Contenu original.
 * Parties 1 à 6 : probabilités ; parties 7 à 9 : statistique (estimation, intervalles de confiance, tests et régression).
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-PRC'] = {
    title: 'Probabilités continues, vecteurs gaussiens et Théorème Central Limite',
    domain: 'Probabilités',
    intro: r`Un sondage interroge $1\,000$ personnes et annonce « $52\,\%$, à $3$ points près ». D'où vient ce « $3$ points près » ? Pourquoi la courbe en cloche apparaît-elle partout ?

Ce chapitre répond en deux temps. La partie **probabilités** (parties 1 à 6) part d'une loi connue et calcule des probabilités. Elle mène à la loi des grands nombres et au théorème central limite. La partie **statistique** (parties 7 à 9) fait le chemin inverse : on observe des données, et on cherche ce que l'on peut dire de la loi. On y apprend à **estimer** un paramètre, à construire un **intervalle de confiance** et à conduire un **test**.`,
    prerequis: [
      { id: 'L2-PRB', pour: 'espérance, variance, indépendance, lois discrètes usuelles' },
      { id: 'L2-RIE', pour: 'intégrales impropres' },
      { id: 'L3-MES', pour: 'convergence dominée, théorème de Fubini' },
      { id: 'L2-SYM', pour: 'matrices symétriques positives (partie 6)' }
    ],
    objectives: [
      r`Calculer avec une densité : probabilités, espérance, variance, loi de $g(X)$, d'un maximum, d'une somme.`,
      r`Utiliser une fonction caractéristique pour trouver des moments ou reconnaître une loi.`,
      r`Démontrer la loi faible des grands nombres et distinguer les modes de convergence.`,
      r`Énoncer, démontrer et appliquer le théorème central limite.`,
      r`Reconnaître un vecteur gaussien et y étudier l'indépendance.`,
      r`Étudier un estimateur : biais, risque, convergence, maximum de vraisemblance.`,
      r`Construire et interpréter un intervalle de confiance.`,
      r`Conduire un test : statistique, seuil, $p$-valeur, puissance.`,
      r`Ajuster une droite par la méthode des moindres carrés.`
    ],
    keyPoints: [
      {
        title: r`1. Variables à densité : une probabilité est une aire`,
        content: r`Une durée ou une taille peut prendre toutes les valeurs d'un intervalle. Chaque valeur isolée a une probabilité nulle. On décrit donc la loi par une **densité**, et les probabilités sont des aires sous sa courbe.

:::definition Densité
Une **densité** est une fonction mesurable $f \ge 0$ telle que $\int_{-\infty}^{+\infty} f(x) \, dx = 1$. La variable $X$ admet la densité $f$ si, pour tout borélien $B$,
$$\mathbb{P}(X \in B) = \int_B f(x) \, dx.$$
:::

En particulier $\mathbb{P}(a \le X \le b) = \int_a^b f(x) \, dx$, et $\mathbb{P}(X = a) = 0$. On peut donc remplacer $\le$ par $<$ sans rien changer.

:::definition Fonction de répartition
$F(x) = \mathbb{P}(X \le x) = \int_{-\infty}^x f(t) \, dt$.
:::

$F$ est croissante, continue, de limites $0$ en $-\infty$ et $1$ en $+\infty$. Si $f$ est continue en $x$, alors $F'(x) = f(x)$. En général, $F' = f$ presque partout.

:::definition Espérance et variance
Si $\int \lvert x \rvert f(x) \, dx < +\infty$, alors $\mathbb{E}[X] = \int x f(x) \, dx$. Plus généralement (**formule de transfert**), si $\int \lvert g \rvert f < +\infty$,
$$\mathbb{E}[g(X)] = \int g(x)f(x) \, dx.$$
La **variance** est $\text{Var}(X) = \mathbb{E}\left[(X - \mathbb{E}[X])^2\right] = \mathbb{E}[X^2] - \mathbb{E}[X]^2$.
:::

:::exemple
Soit $f(x) = 2x$ sur $[0 ; 1]$ et $0$ ailleurs. C'est une densité, car $\int_0^1 2x \, dx = 1$. Alors
• $\mathbb{P}\left(X \le \frac{1}{2}\right) = \int_0^{1/2} 2x \, dx = \frac{1}{4}$ ;
• $\mathbb{E}[X] = \int_0^1 2x^2 \, dx = \frac{2}{3}$ et $\mathbb{E}[X^2] = \int_0^1 2x^3 \, dx = \frac{1}{2}$ ;
• $\text{Var}(X) = \frac{1}{2} - \frac{4}{9} = \frac{1}{18}$.
:::

| Loi | Densité | Espérance | Variance |
|:---|:---|:---|:---|
| Uniforme $\mathcal{U}([a ; b])$ | $\frac{1}{b - a}$ sur $[a ; b]$ | $\frac{a + b}{2}$ | $\frac{(b - a)^2}{12}$ |
| Exponentielle $\mathcal{E}(\lambda)$ | $\lambda e^{-\lambda x}$ sur $[0 ; +\infty[$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| Normale $\mathcal{N}(\mu, \sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x - \mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ |

:::propriete Deux faits à connaître
• Si $X \sim \mathcal{N}(\mu, \sigma^2)$, alors $\frac{X - \mu}{\sigma} \sim \mathcal{N}(0, 1)$. On note $\Phi$ la fonction de répartition de $\mathcal{N}(0, 1)$.
• La loi exponentielle est **sans mémoire** : $\mathbb{P}(X > s + t \mid X > s) = \mathbb{P}(X > t)$.
:::

:::attention
Le second paramètre de $\mathcal{N}(\mu, \sigma^2)$ est la **variance**, pas l'écart type.
:::

:::remarque Notation
On écrit aussi $P$ et $E$ au lieu de $\mathbb{P}$ et $\mathbb{E}$, par exemple dans certains exercices.
:::

:::question Une densité peut-elle dépasser $1$ ?
Oui. La loi uniforme sur $\left[0 ; \frac{1}{2}\right]$ a pour densité $2$ sur cet intervalle. Une densité n'est pas une probabilité : seule son **aire** totale vaut $1$.
:::`
      },
      {
        title: r`2. Fonctions de variables aléatoires, indépendance, covariance`,
        content: r`On connaît la loi de $X$. Quelle est celle de $X^2$, de $-\ln X$, du maximum de plusieurs variables ?

:::idee
Le réflexe est toujours le même : on calcule la **fonction de répartition** de la nouvelle variable, puis on dérive.
:::

:::exemple Le logarithme d'une variable uniforme
Soit $U$ uniforme sur $]0 ; 1[$ et $Y = -\ln U$. Pour $y \ge 0$, $\mathbb{P}(Y \le y) = \mathbb{P}(U \ge e^{-y}) = 1 - e^{-y}$. Donc $Y \sim \mathcal{E}(1)$. C'est ainsi que l'on simule une loi exponentielle.
:::

:::propriete Densité de $g(X)$
Soit $X$ de densité $f$, à valeurs dans un intervalle ouvert $I$, et $g : I \to J$ une bijection $\mathcal{C}^1$ dont la dérivée ne s'annule pas. Alors $Y = g(X)$ a pour densité, sur $J$,
$$f_Y(y) = f\left(g^{-1}(y)\right)\left\lvert (g^{-1})'(y)\right\rvert.$$
:::

:::definition Indépendance
$X$ et $Y$ sont **indépendantes** si $\mathbb{P}(X \in A, Y \in B) = \mathbb{P}(X \in A)\,\mathbb{P}(Y \in B)$ pour tous boréliens $A$ et $B$. Pour un couple à densité, cela signifie que $f_{(X, Y)}(x, y) = f_X(x)f_Y(y)$ presque partout.
:::

:::propriete Maximum, minimum, somme
Soit $X_1, \dots, X_n$ indépendantes.
• **Maximum** : $\mathbb{P}(\max X_i \le x) = \prod\limits_{i=1}^n \mathbb{P}(X_i \le x)$.
• **Minimum** : $\mathbb{P}(\min X_i > x) = \prod\limits_{i=1}^n \mathbb{P}(X_i > x)$.
• **Somme** de deux variables indépendantes à densité : $f_{X + Y}(s) = \int f_X(x)f_Y(s - x) \, dx$. C'est le produit de convolution $f_X \ast f_Y$.
• **Coalitions** : une fonction de $X_1, \dots, X_k$ et une fonction de $X_{k+1}, \dots, X_n$ sont indépendantes.
:::

:::exemple
• Soit $M$ le maximum de $n$ variables uniformes sur $[0 ; 1]$ indépendantes. Pour $x \in [0 ; 1]$, $\mathbb{P}(M \le x) = x^n$. La densité est $nx^{n-1}$ et $\mathbb{E}[M] = \frac{n}{n + 1}$.
• Si $X \sim \mathcal{E}(2)$ et $Y \sim \mathcal{E}(3)$ sont indépendantes, $\mathbb{P}(\min(X, Y) > t) = e^{-2t}e^{-3t} = e^{-5t}$ : le minimum suit $\mathcal{E}(5)$.
:::

:::definition Covariance
$\text{Cov}(X, Y) = \mathbb{E}[XY] - \mathbb{E}[X]\,\mathbb{E}[Y]$. Les variables sont **non corrélées** si elle est nulle. On a
$$\begin{aligned} \text{Var}(X + Y) &= \text{Var}(X) + \text{Var}(Y) \\ &\quad + 2\,\text{Cov}(X, Y). \end{aligned}$$
:::

:::propriete
Si $X$ et $Y$ sont indépendantes et intégrables, $\mathbb{E}[XY] = \mathbb{E}[X]\,\mathbb{E}[Y]$. Elles sont donc non corrélées, et leurs variances s'ajoutent.
:::

:::contre-exemple Non corrélées, mais pas indépendantes
Soit $X \sim \mathcal{N}(0, 1)$ et $Y = X^2$. Alors $\text{Cov}(X, Y) = \mathbb{E}[X^3] = 0$ par symétrie. Pourtant $Y$ est entièrement déterminée par $X$.
:::

:::question $X$ et $Y$ sont indépendantes, de variances $4$ et $9$. Que vaut $\text{Var}(X - Y)$ ?
$\text{Var}(X - Y) = \text{Var}(X) + (-1)^2\,\text{Var}(Y) = 4 + 9 = 13$. Les variances s'**ajoutent**, même pour une différence.
:::`
      },
      {
        title: r`3. La fonction caractéristique : une carte d'identité de la loi`,
        content: r`Calculer la loi d'une somme par convolution est souvent long. La fonction caractéristique transforme les sommes en **produits**.

:::definition
La **fonction caractéristique** de $X$ est $\varphi_X(t) = \mathbb{E}\left[e^{itX}\right]$ pour $t \in \mathbb{R}$. Si $X$ a une densité $f$, $\varphi_X(t) = \int e^{itx}f(x) \, dx$.
:::

:::propriete
• $\varphi_X(0) = 1$, $\lvert\varphi_X(t)\rvert \le 1$, et $\varphi_X$ est uniformément continue sur $\mathbb{R}$.
• $\varphi_{aX + b}(t) = e^{ibt}\varphi_X(at)$.
• **Indépendance** : si $X$ et $Y$ sont indépendantes, $\varphi_{X + Y} = \varphi_X\,\varphi_Y$.
• **Moments** : si $\mathbb{E}\left[\lvert X \rvert^k\right] < +\infty$, alors $\varphi_X$ est de classe $\mathcal{C}^k$ et $\varphi_X^{(j)}(0) = i^j\,\mathbb{E}[X^j]$ pour $j \le k$.
:::

:::theoreme Caractérisation (admis)
Deux variables ont la même loi si et seulement si elles ont la même fonction caractéristique.
:::

| Loi | Fonction caractéristique |
|:---|:---|
| $\mathcal{N}(\mu, \sigma^2)$ | $e^{i\mu t - \sigma^2t^2/2}$ |
| $\mathcal{E}(\lambda)$ | $\frac{\lambda}{\lambda - it}$ |
| Cauchy, de densité $\frac{1}{\pi(1 + x^2)}$ | $e^{-\lvert t \rvert}$ |

:::demonstration pour la loi $\mathcal{N}(0, 1)$
1. Sa densité vérifie $f'(x) = -xf(x)$. On dérive sous l'intégrale, avec la domination $\lvert x \rvert f(x)$ : $\varphi'(t) = \int ixe^{itx}f(x) \, dx = -i\int e^{itx}f'(x) \, dx$.
2. On intègre par parties : $\int e^{itx}f'(x) \, dx = -it\,\varphi(t)$. Donc $\varphi'(t) = -t\,\varphi(t)$.
3. Comme $\varphi(0) = 1$, on trouve $\varphi(t) = e^{-t^2/2}$. Le cas général s'en déduit avec $X = \mu + \sigma Z$.
:::

:::exemple Moments d'une loi exponentielle
Pour $\varphi(t) = \frac{\lambda}{\lambda - it}$, $\varphi'(t) = \frac{i\lambda}{(\lambda - it)^2}$ et $\varphi''(t) = \frac{-2\lambda}{(\lambda - it)^3}$. Donc $\varphi'(0) = \frac{i}{\lambda}$ donne $\mathbb{E}[X] = \frac{1}{\lambda}$, et $\varphi''(0) = -\frac{2}{\lambda^2}$ donne $\mathbb{E}[X^2] = \frac{2}{\lambda^2}$. La variance vaut $\frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2}$.
:::

:::corollaire Somme de lois normales
Si $X \sim \mathcal{N}(\mu_1, \sigma_1^2)$ et $Y \sim \mathcal{N}(\mu_2, \sigma_2^2)$ sont **indépendantes**, alors
$$X + Y \sim \mathcal{N}(\mu_1 + \mu_2, \, \sigma_1^2 + \sigma_2^2).$$
:::

En effet, le produit des deux fonctions caractéristiques est $e^{i(\mu_1 + \mu_2)t - (\sigma_1^2 + \sigma_2^2)t^2/2}$.

:::question $X_1, \dots, X_n$ sont indépendantes, de loi de Cauchy. Quelle est la loi de leur moyenne ?
La moyenne a pour fonction caractéristique $\left(e^{-\lvert t/n \rvert}\right)^n = e^{-\lvert t \rvert}$ : elle suit **encore** la loi de Cauchy. Faire la moyenne ne sert à rien, car cette loi n'a pas d'espérance.
:::`
      },
      {
        title: r`4. La loi des grands nombres et les modes de convergence`,
        content: r`Si on lance une pièce un grand nombre de fois, la fréquence de « pile » se rapproche de $\frac{1}{2}$. Nous allons le démontrer.

:::theoreme Deux inégalités
• **Markov** : si $X \ge 0$ et $a > 0$, $\mathbb{P}(X \ge a) \le \frac{\mathbb{E}[X]}{a}$.
• **Bienaymé-Tchebychev** : si $X$ a une variance et si $\varepsilon > 0$,
$$\mathbb{P}\left(\lvert X - \mathbb{E}[X] \rvert \ge \varepsilon\right) \le \frac{\text{Var}(X)}{\varepsilon^2}.$$
:::

:::demonstration
**Markov.** On a $a\,\mathbf{1}_{\{X \ge a\}} \le X$. On prend l'espérance : $a\,\mathbb{P}(X \ge a) \le \mathbb{E}[X]$.

**Bienaymé-Tchebychev.** On applique Markov à la variable positive $(X - \mathbb{E}[X])^2$ et au nombre $\varepsilon^2$. L'événement $\lvert X - \mathbb{E}[X] \rvert \ge \varepsilon$ est le même que $(X - \mathbb{E}[X])^2 \ge \varepsilon^2$.
:::

Dans la suite, $X_1, X_2, \dots$ sont **indépendantes et de même loi** (on écrit **i.i.d.**), d'espérance $\mu$. On note $\overline{X}_n = \frac{1}{n}(X_1 + \dots + X_n)$ la **moyenne empirique**.

:::theoreme Loi faible des grands nombres
Si les $X_k$ ont une variance finie $\sigma^2$, alors, pour tout $\varepsilon > 0$,
$$\mathbb{P}\left(\lvert \overline{X}_n - \mu \rvert \ge \varepsilon\right) \le \frac{\sigma^2}{n\varepsilon^2} \xrightarrow[n \to \infty]{} 0.$$
:::

:::demonstration
1. Par linéarité, $\mathbb{E}[\overline{X}_n] = \mu$.
2. Les variances s'ajoutent, car les variables sont indépendantes : $\text{Var}(X_1 + \dots + X_n) = n\sigma^2$. Donc $\text{Var}(\overline{X}_n) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}$.
3. On applique Bienaymé-Tchebychev à $\overline{X}_n$. (Des variables deux à deux non corrélées suffisent.)
:::

:::theoreme Loi forte des grands nombres (admis)
Si $\mathbb{E}\left[\lvert X_1 \rvert\right] < +\infty$, alors $\overline{X}_n \to \mu$ **presque sûrement**.
:::

:::exemple Méthode de Monte-Carlo
Si $U_1, U_2, \dots$ sont indépendantes et uniformes sur $[0 ; 1]$, alors $\frac{1}{n}\sum\limits_{k=1}^n g(U_k) \to \int_0^1 g(u) \, du$. On peut donc calculer une intégrale avec des nombres au hasard. La partie 8 donne un programme.
:::

**Quatre façons de converger.** Soit $X_n$ et $X$ des variables aléatoires.

| Convergence | Définition |
|:---|:---|
| Presque sûre | $\mathbb{P}(X_n \to X) = 1$ |
| Dans $L^p$ | $\mathbb{E}\left[\lvert X_n - X \rvert^p\right] \to 0$ |
| En probabilité | $\mathbb{P}(\lvert X_n - X \rvert > \varepsilon) \to 0$ pour tout $\varepsilon > 0$ |
| En loi | $F_{X_n}(x) \to F_X(x)$ en tout point où $F_X$ est continue |

:::propriete Liens entre elles
• Presque sûre $\implies$ en probabilité $\implies$ en loi.
• Dans $L^q$ $\implies$ dans $L^p$ $\implies$ en probabilité, pour $q \ge p \ge 1$.
• La convergence en loi vers une **constante** entraîne la convergence en probabilité.
• D'une suite qui converge en probabilité, on peut extraire une sous-suite qui converge presque sûrement.
:::

:::contre-exemple Les réciproques sont fausses
• **Presque sûre, mais pas dans $L^1$** : avec $U$ uniforme sur $[0 ; 1]$, $X_n = n\,\mathbf{1}_{\{0 < U < 1/n\}}$ tend vers $0$, mais $\mathbb{E}[X_n] = 1$.
• **En loi, mais pas en probabilité** : si $X \sim \mathcal{N}(0, 1)$ et $X_n = -X$, alors $X_n$ a la loi de $X$, mais $\lvert X_n - X \rvert = 2\lvert X \rvert$ ne tend pas vers $0$.
:::

:::question On veut une fréquence de « pile » à moins de $0{,}05$ de $\frac{1}{2}$ avec une probabilité d'au moins $0{,}9$. Combien de lancers suffisent, d'après Bienaymé-Tchebychev ?
Ici $\sigma^2 = \frac{1}{4}$. Il suffit que $\frac{1}{4n \times 0{,}05^2} \le 0{,}1$, donc $n \ge 1\,000$.
:::`
      },
      {
        title: r`5. Le théorème central limite : la courbe en cloche`,
        content: r`La loi des grands nombres dit que $\overline{X}_n$ se rapproche de $\mu$. **À quelle vitesse**, et comment se répartissent les écarts ? L'écart type de $\overline{X}_n$ est $\frac{\sigma}{\sqrt{n}}$. On divise donc par cette quantité.

:::theoreme Théorème central limite
Soit $X_1, X_2, \dots$ i.i.d., d'espérance $\mu$ et de variance finie $\sigma^2 > 0$. Alors
$$Z_n = \sqrt{n}\,\frac{\overline{X}_n - \mu}{\sigma} \xrightarrow[n \to \infty]{\mathcal{L}} \mathcal{N}(0, 1).$$
En particulier, $\mathbb{P}(a \le Z_n \le b) \to \Phi(b) - \Phi(a)$ pour tous $a \le b$.
:::

Avec la somme $S_n = X_1 + \dots + X_n$, on écrit aussi $Z_n = \frac{S_n - n\mu}{\sigma\sqrt{n}}$. La loi de départ peut être **quelconque** : c'est ce qui rend ce théorème remarquable. Pour une loi binomiale, il porte le nom de **Moivre-Laplace**.

<svg class="geo-svg-figure" viewBox="0 0 420 215" width="420" height="215" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Histogrammes de la loi binomiale de paramètres n et 0,3, centrée et réduite, comparés à la courbe de la loi normale centrée réduite. Pour n = 5, les rectangles sont larges et l'accord est grossier. Pour n = 40, l'histogramme suit presque exactement la courbe." xmlns="http://www.w3.org/2000/svg"><path d="M52.8 184 L52.8 125.3 L76.9 125.3 L76.9 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M76.9 184 L76.9 58.2 L101.1 58.2 L101.1 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M101.1 184 L101.1 76.2 L125.2 76.2 L125.2 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M125.2 184 L125.2 137.8 L149.3 137.8 L149.3 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M149.3 184 L149.3 174.1 L173.4 174.1 L173.4 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><line x1="22" y1="184" x2="190" y2="184" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M22 183.2 L23.9 183 L25.7 182.7 L27.6 182.4 L29.5 182 L31.3 181.5 L33.2 180.9 L35.1 180.2 L36.9 179.3 L38.8 178.3 L40.7 177.1 L42.5 175.8 L44.4 174.2 L46.3 172.4 L48.1 170.3 L50 167.9 L51.9 165.3 L53.7 162.3 L55.6 159 L57.5 155.3 L59.3 151.3 L61.2 147 L63.1 142.3 L64.9 137.3 L66.8 132 L68.7 126.4 L70.5 120.6 L72.4 114.6 L74.3 108.5 L76.1 102.2 L78 96 L79.9 89.9 L81.7 83.8 L83.6 78 L85.5 72.6 L87.3 67.4 L89.2 62.8 L91.1 58.7 L92.9 55.2 L94.8 52.3 L96.7 50.1 L98.5 48.7 L100.4 48 L102.3 48.2 L104.1 49 L106 50.7 L107.9 53.1 L109.7 56.1 L111.6 59.8 L113.5 64.1 L115.3 68.9 L117.2 74.1 L119.1 79.7 L120.9 85.6 L122.8 91.7 L124.7 97.8 L126.5 104.1 L128.4 110.3 L130.3 116.4 L132.1 122.3 L134 128.1 L135.9 133.6 L137.7 138.8 L139.6 143.7 L141.5 148.3 L143.3 152.5 L145.2 156.4 L147.1 160 L148.9 163.2 L150.8 166.1 L152.7 168.7 L154.5 170.9 L156.4 172.9 L158.3 174.7 L160.1 176.2 L162 177.5 L163.9 178.6 L165.7 179.6 L167.6 180.4 L169.5 181.1 L171.3 181.6 L173.2 182.1 L175.1 182.5 L176.9 182.8 L178.8 183 L180.7 183.2 L182.5 183.4 L184.4 183.5 L186.3 183.6 L188.1 183.7 L190 183.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><line x1="51.6" y1="181" x2="51.6" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="51.6" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">−2</text><line x1="101.1" y1="181" x2="101.1" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="101.1" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">0</text><line x1="150.5" y1="181" x2="150.5" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="150.5" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><text x="106" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">n = 5</text><path d="M238.6 184 L238.6 182.1 L247.1 182.1 L247.1 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M247.1 184 L247.1 178 L255.7 178 L255.7 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M255.7 184 L255.7 169 L264.2 169 L264.2 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M264.2 184 L264.2 152.9 L272.7 152.9 L272.7 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M272.7 184 L272.7 128.9 L281.2 128.9 L281.2 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M281.2 184 L281.2 100.1 L289.7 100.1 L289.7 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M289.7 184 L289.7 72.5 L298.3 72.5 L298.3 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M298.3 184 L298.3 53.7 L306.8 53.7 L306.8 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M306.8 184 L306.8 49.1 L315.3 49.1 L315.3 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M315.3 184 L315.3 59.4 L323.8 59.4 L323.8 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M323.8 184 L323.8 81 L332.4 81 L332.4 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M332.4 184 L332.4 107.5 L340.9 107.5 L340.9 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M340.9 184 L340.9 132.8 L349.4 132.8 L349.4 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M349.4 184 L349.4 153 L357.9 153 L357.9 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M357.9 184 L357.9 167 L366.5 167 L366.5 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M366.5 184 L366.5 175.6 L375 175.6 L375 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M375 184 L375 180.2 L383.5 180.2 L383.5 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><path d="M383.5 184 L383.5 182.5 L392 182.5 L392 184 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.17" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-linejoin="round"/><line x1="232" y1="184" x2="400" y2="184" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M232 183.2 L233.9 183 L235.7 182.7 L237.6 182.4 L239.5 182 L241.3 181.5 L243.2 180.9 L245.1 180.2 L246.9 179.3 L248.8 178.3 L250.7 177.1 L252.5 175.8 L254.4 174.2 L256.3 172.4 L258.1 170.3 L260 167.9 L261.9 165.3 L263.7 162.3 L265.6 159 L267.5 155.3 L269.3 151.3 L271.2 147 L273.1 142.3 L274.9 137.3 L276.8 132 L278.7 126.4 L280.5 120.6 L282.4 114.6 L284.3 108.5 L286.1 102.2 L288 96 L289.9 89.9 L291.7 83.8 L293.6 78 L295.5 72.6 L297.3 67.4 L299.2 62.8 L301.1 58.7 L302.9 55.2 L304.8 52.3 L306.7 50.1 L308.5 48.7 L310.4 48 L312.3 48.2 L314.1 49 L316 50.7 L317.9 53.1 L319.7 56.1 L321.6 59.8 L323.5 64.1 L325.3 68.9 L327.2 74.1 L329.1 79.7 L330.9 85.6 L332.8 91.7 L334.7 97.8 L336.5 104.1 L338.4 110.3 L340.3 116.4 L342.1 122.3 L344 128.1 L345.9 133.6 L347.7 138.8 L349.6 143.7 L351.5 148.3 L353.3 152.5 L355.2 156.4 L357.1 160 L358.9 163.2 L360.8 166.1 L362.7 168.7 L364.5 170.9 L366.4 172.9 L368.3 174.7 L370.1 176.2 L372 177.5 L373.9 178.6 L375.7 179.6 L377.6 180.4 L379.5 181.1 L381.3 181.6 L383.2 182.1 L385.1 182.5 L386.9 182.8 L388.8 183 L390.7 183.2 L392.5 183.4 L394.4 183.5 L396.3 183.6 L398.1 183.7 L400 183.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><line x1="261.6" y1="181" x2="261.6" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="261.6" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">−2</text><line x1="311.1" y1="181" x2="311.1" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="311.1" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">0</text><line x1="360.5" y1="181" x2="360.5" y2="188" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="360.5" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><text x="316" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">n = 40</text></svg>

La preuve utilise le résultat suivant.

:::theoreme Théorème de Lévy (admis)
$X_n$ converge en loi vers $X$ si et seulement si $\varphi_{X_n}(t) \to \varphi_X(t)$ pour tout réel $t$.
:::

:::demonstration du théorème central limite
On remplace $X_k$ par $\frac{X_k - \mu}{\sigma}$ : on peut supposer $\mu = 0$ et $\sigma = 1$. On note $\varphi$ la fonction caractéristique de $X_1$, et on fixe $t$.
1. **Développement limité.** Comme $X_1$ a un moment d'ordre $2$, $\varphi$ est $\mathcal{C}^2$ avec $\varphi'(0) = 0$ et $\varphi''(0) = -1$. Donc $\varphi(u) = 1 - \frac{u^2}{2} + o(u^2)$.
2. **Indépendance.** $\varphi_{Z_n}(t) = \varphi\left(\frac{t}{\sqrt{n}}\right)^n$.
3. **Une inégalité.** Si $a$ et $b$ sont des complexes de module au plus $1$, $a^n - b^n = (a - b)\sum\limits_{k=0}^{n-1} a^kb^{n-1-k}$, donc $\lvert a^n - b^n \rvert \le n\lvert a - b \rvert$.
4. **Comparaison.** On prend $a = \varphi\left(\frac{t}{\sqrt{n}}\right)$ et $b = e^{-t^2/(2n)}$. Tous deux valent $1 - \frac{t^2}{2n} + o\left(\frac{1}{n}\right)$. Donc $\left\lvert\varphi_{Z_n}(t) - e^{-t^2/2}\right\rvert \le n \times o\left(\frac{1}{n}\right) \to 0$.
5. **Conclusion.** $e^{-t^2/2}$ est la fonction caractéristique de $\mathcal{N}(0, 1)$. On applique le théorème de Lévy.
:::

:::exemple
La durée d'un appel a pour espérance $4$ min et pour écart type $3$ min. Quelle est la probabilité que $36$ appels indépendants durent plus de $171$ min au total ?

$n\mu = 144$ et $\sigma\sqrt{n} = 18$. Donc $\mathbb{P}(S > 171) \approx \mathbb{P}\left(Z > \frac{171 - 144}{18}\right) = 1 - \Phi(1{,}5) \approx 0{,}067$.
:::

:::attention La variance doit être finie
Pour des variables de Cauchy, la moyenne garde la loi de Cauchy pour tout $n$. Ni la loi des grands nombres, ni le théorème central limite ne s'appliquent.
:::

:::question Pour diviser par $10$ l'écart type de la moyenne $\overline{X}_n$, par combien faut-il multiplier la taille de l'échantillon ?
Par $100$, car l'écart type est $\frac{\sigma}{\sqrt{n}}$.
:::`
      },
      {
        title: r`6. Les vecteurs gaussiens`,
        content: r`:::definition Vecteur gaussien
$X = (X_1, \dots, X_n)$ est un **vecteur gaussien** si **toute** combinaison linéaire $u_1X_1 + \dots + u_nX_n$ suit une loi normale. Une constante est vue comme une loi normale de variance nulle.

On note $m = \mathbb{E}[X]$ le vecteur des espérances et $\Gamma$ la **matrice de covariance**, de coefficients $\text{Cov}(X_i, X_j)$.
:::

$\Gamma$ est symétrique et positive, car $\text{Var}\left(\sum u_iX_i\right) = {}^tu\,\Gamma\,u \ge 0$.

:::exemple
Soit $Z_1, Z_2$ indépendantes de loi $\mathcal{N}(0, 1)$, puis $X_1 = Z_1 + Z_2$ et $X_2 = Z_1 - 2Z_2$. Toute combinaison de $X_1$ et $X_2$ est une combinaison de $Z_1$ et $Z_2$, donc elle est normale : $(X_1, X_2)$ est un vecteur gaussien.

$\text{Var}(X_1) = 2$, $\text{Var}(X_2) = 1 + 4 = 5$ et $\text{Cov}(X_1, X_2) = 1 - 2 = -1$. Donc $\Gamma = \begin{pmatrix} 2 & -1 \\ -1 & 5 \end{pmatrix}$.
:::

:::contre-exemple Des composantes normales ne suffisent pas
Soit $X \sim \mathcal{N}(0, 1)$ et $\varepsilon$ indépendante de $X$, égale à $1$ ou $-1$ avec probabilité $\frac{1}{2}$. Alors $Y = \varepsilon X \sim \mathcal{N}(0, 1)$. Mais $X + Y$ vaut $0$ avec probabilité $\frac{1}{2}$ : elle n'est pas normale. Le couple $(X, Y)$ n'est pas gaussien.
:::

:::theoreme La loi dépend seulement de $m$ et $\Gamma$
La fonction caractéristique d'un vecteur gaussien est
$$\mathbb{E}\left[e^{i\langle u, X \rangle}\right] = \exp\left(i\langle u, m \rangle - \frac{1}{2}\,{}^tu\,\Gamma\,u\right).$$
On note donc $X \sim \mathcal{N}_n(m, \Gamma)$. De plus, $AX + b \sim \mathcal{N}(Am + b, \, A\,\Gamma\,{}^tA)$.
:::

:::demonstration
$\langle u, X \rangle$ suit une loi normale d'espérance $\langle u, m \rangle$ et de variance $\,{}^tu\,\Gamma\,u$. On prend sa fonction caractéristique en $t = 1$. La formule pour $AX + b$ s'obtient en remplaçant $u$ par $\,{}^tA\,u$.
:::

:::theoreme Indépendance dans un vecteur gaussien
Les composantes d'un vecteur gaussien sont indépendantes **si et seulement si** $\Gamma$ est diagonale. De même, si $(X, Y)$ est un vecteur gaussien formé de deux blocs, $X$ et $Y$ sont indépendants si et seulement si $\text{Cov}(X_i, Y_j) = 0$ pour tous $i, j$.
:::

:::demonstration
Si les covariances sont nulles, l'exponentielle précédente est le produit d'une fonction de $u_X$ et d'une fonction de $u_Y$. C'est la fonction caractéristique d'un couple de vecteurs indépendants ayant les mêmes lois que $X$ et $Y$. On conclut par la caractérisation de la loi. La réciproque est immédiate.
:::

:::propriete Densité et simulation
• Si $\Gamma$ est inversible, $X$ a pour densité
$$f(x) = \frac{e^{-\frac{1}{2}\,{}^t(x - m)\,\Gamma^{-1}(x - m)}}{(2\pi)^{n/2}\sqrt{\det\Gamma}}.$$
Sinon, $X$ reste dans un sous-espace affine strict de $\mathbb{R}^n$ et n'a pas de densité.
• Pour simuler $X$, on choisit $A$ telle que $A\,{}^tA = \Gamma$ (Cholesky, par exemple). Si $Z_1, \dots, Z_n$ sont i.i.d. de loi $\mathcal{N}(0, 1)$, alors $m + AZ \sim \mathcal{N}_n(m, \Gamma)$.
:::

:::question Dans l'exemple ci-dessus, pour quel réel $a$ les variables $X_2 - aX_1$ et $X_1$ sont-elles indépendantes ?
Le couple est gaussien, il suffit que la covariance soit nulle : $\text{Cov}(X_2 - aX_1, X_1) = -1 - 2a = 0$, donc $a = -\frac{1}{2}$.
:::`
      },
      {
        title: r`7. Statistique : estimer un paramètre`,
        content: r`On change de point de vue. La loi dépend d'un paramètre **inconnu** $\theta$ : une moyenne, une proportion, une durée de vie. On dispose d'un **échantillon**, c'est-à-dire de variables $X_1, \dots, X_n$ i.i.d. de cette loi.

:::definition Estimateur
Un **estimateur** de $\theta$ est une variable $T_n$ calculée à partir de l'échantillon, avec une formule qui ne contient pas $\theta$. La valeur obtenue avec les données observées est une **estimation**.
• Son **biais** est $\mathbb{E}[T_n] - \theta$. Il est **sans biais** si ce nombre est nul.
• Il est **convergent** si $T_n \to \theta$ en probabilité.
• Son **risque quadratique** est $R(T_n) = \mathbb{E}\left[(T_n - \theta)^2\right]$.
:::

:::propriete Décomposition du risque
$R(T_n) = \text{Var}(T_n) + (\text{biais})^2$. Si $R(T_n) \to 0$, alors $T_n$ est convergent.
:::

:::demonstration
1. On note $m = \mathbb{E}[T_n]$. On développe $(T_n - \theta)^2 = (T_n - m)^2 + 2(T_n - m)(m - \theta) + (m - \theta)^2$ et on prend l'espérance. Le terme du milieu est nul, car $\mathbb{E}[T_n - m] = 0$.
2. Par Markov, $\mathbb{P}(\lvert T_n - \theta \rvert \ge \varepsilon) \le \frac{R(T_n)}{\varepsilon^2} \to 0$.
:::

:::exemple Moyenne empirique
$\overline{X}_n$ estime $\mu$ sans biais. Son risque est $\frac{\sigma^2}{n}$, donc il est convergent. Avec $\sigma = 6$ et $n = 36$, le risque vaut $1$ : l'erreur typique est de l'ordre de $1$.
:::

:::propriete Variance empirique
$S_n^2 = \frac{1}{n - 1}\sum\limits_{i=1}^n (X_i - \overline{X}_n)^2$ est un estimateur **sans biais** de $\sigma^2$.
:::

:::demonstration
1. On pose $Y_i = X_i - \mu$. Alors $X_i - \overline{X}_n = Y_i - \overline{Y}_n$ et $\sum (Y_i - \overline{Y}_n)^2 = \sum Y_i^2 - n\overline{Y}_n^2$.
2. $\mathbb{E}\left[\sum Y_i^2\right] = n\sigma^2$ et $\mathbb{E}\left[n\overline{Y}_n^2\right] = n\,\text{Var}(\overline{Y}_n) = \sigma^2$.
3. L'espérance de la somme est $(n - 1)\sigma^2$. Il faut donc diviser par $n - 1$, et non par $n$.
:::

**Comment trouver un estimateur ?** On choisit la valeur de $\theta$ qui rend les données observées **les plus vraisemblables**.

:::definition Maximum de vraisemblance
Pour des observations $x_1, \dots, x_n$, la **vraisemblance** est $L(\theta) = \prod\limits_{i=1}^n f_\theta(x_i)$, où $f_\theta$ est la densité, ou la probabilité $\mathbb{P}_\theta(X = x)$ pour une loi discrète. L'estimateur du maximum de vraisemblance $\hat{\theta}$ rend $L$ maximale. On maximise en général $\ln L$, qui est une somme.
:::

:::exemple Loi exponentielle
$\ln L(\lambda) = n\ln\lambda - \lambda\sum x_i$, de dérivée $\frac{n}{\lambda} - \sum x_i$. Elle s'annule en $\hat{\lambda} = \frac{1}{\overline{x}}$, et $\ln L$ est concave : c'est un maximum.

Cet estimateur est convergent, mais **biaisé** : pour $n \ge 2$, $\mathbb{E}\left[\frac{1}{\overline{X}_n}\right] = \frac{n}{n - 1}\lambda$.
:::

Un estimateur biaisé peut être meilleur qu'un estimateur sans biais. Le devoir « Estimer le paramètre d'une loi uniforme » compare trois estimateurs d'un même paramètre.

:::question On mesure $4$ ; $6$ ; $8$. Que valent la moyenne empirique et la variance empirique $S^2$ ?
$\overline{x} = 6$ et $s^2 = \frac{(-2)^2 + 0^2 + 2^2}{3 - 1} = 4$.
:::`
      },
      {
        title: r`8. Statistique : construire un intervalle de confiance`,
        content: r`Une estimation seule, « $\mu$ vaut environ $10{,}4$ », ne dit rien de sa précision. On préfère donner un intervalle.

:::definition Intervalle de confiance
Un **intervalle de confiance** de niveau $1 - \alpha$ pour $\theta$ est un intervalle $I_n$ calculé à partir de l'échantillon tel que, pour toute valeur de $\theta$,
$$\mathbb{P}_\theta(\theta \in I_n) \ge 1 - \alpha.$$
Il est **asymptotique** si cette probabilité atteint seulement $1 - \alpha$ à la limite, quand $n \to \infty$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Simulation de 20 échantillons. Pour chacun, un segment horizontal représente l'intervalle de confiance à 95 %. Dix-neuf segments coupent la droite verticale de la vraie moyenne ; un segment, en rouge, la manque." xmlns="http://www.w3.org/2000/svg"><line x1="104.2" y1="38" x2="266.1" y2="38" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="185.1" cy="38" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="143.8" y1="47.6" x2="305.7" y2="47.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="224.8" cy="47.6" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="123" y1="57.2" x2="284.9" y2="57.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="204" cy="57.2" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="85.6" y1="66.8" x2="247.5" y2="66.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="166.5" cy="66.8" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="188" y1="76.4" x2="349.9" y2="76.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="268.9" cy="76.4" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="99.1" y1="86" x2="261" y2="86" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="180" cy="86" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="88.2" y1="95.6" x2="250.2" y2="95.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="169.2" cy="95.6" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="185.5" y1="105.2" x2="347.5" y2="105.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="266.5" cy="105.2" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="155.9" y1="114.8" x2="317.8" y2="114.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="236.9" cy="114.8" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="175.8" y1="124.4" x2="337.7" y2="124.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="256.8" cy="124.4" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="155.4" y1="134" x2="317.4" y2="134" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="236.4" cy="134" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="153.1" y1="143.6" x2="315.1" y2="143.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="234.1" cy="143.6" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="25.4" y1="153.2" x2="187.4" y2="153.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="3.2"/><circle cx="106.4" cy="153.2" r="2.6" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><line x1="84.4" y1="162.8" x2="246.3" y2="162.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="165.4" cy="162.8" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="119.4" y1="172.4" x2="281.3" y2="172.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="200.4" cy="172.4" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="110.7" y1="182" x2="272.6" y2="182" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="191.7" cy="182" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="194.1" y1="191.6" x2="356" y2="191.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="275.1" cy="191.6" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="142.7" y1="201.2" x2="304.6" y2="201.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="223.6" cy="201.2" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="99.9" y1="210.8" x2="261.8" y2="210.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="180.9" cy="210.8" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="106.9" y1="220.4" x2="268.8" y2="220.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="187.8" cy="220.4" r="2.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><line x1="210" y1="28" x2="210" y2="234" stroke="var(--text-main, #0f172a)" stroke-width="1.8" stroke-dasharray="6 4"/><text x="210" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">vraie moyenne</text><text x="210" y="252" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">19 intervalles sur 20 la contiennent</text></svg>

:::attention Comment lire « $95\,\%$ »
C'est l'**intervalle** qui est aléatoire, pas $\theta$. Le niveau $95\,\%$ décrit la méthode : appliquée à de nombreux échantillons, elle donne un intervalle correct environ $95$ fois sur $100$. Une fois l'intervalle calculé, il contient $\theta$ ou ne le contient pas.
:::

:::theoreme Moyenne d'une loi normale, $\sigma$ connu
Si les $X_i$ suivent $\mathcal{N}(\mu, \sigma^2)$, un intervalle de confiance de niveau $95\,\%$ pour $\mu$ est
$$\left[\overline{X}_n - 1{,}96\,\frac{\sigma}{\sqrt{n}} \; ; \; \overline{X}_n + 1{,}96\,\frac{\sigma}{\sqrt{n}}\right].$$
:::

:::demonstration
1. $Z = \sqrt{n}\,\frac{\overline{X}_n - \mu}{\sigma}$ suit $\mathcal{N}(0, 1)$. Sa loi ne dépend d'aucun paramètre inconnu : on dit que c'est un **pivot**.
2. $\Phi(1{,}96) \approx 0{,}975$, donc $\mathbb{P}(-1{,}96 \le Z \le 1{,}96) \approx 0{,}95$.
3. On isole $\mu$ dans l'encadrement $-1{,}96 \le \sqrt{n}\,\frac{\overline{X}_n - \mu}{\sigma} \le 1{,}96$.
:::

Pour un autre niveau, on remplace $1{,}96$ par le nombre $z$ tel que $\Phi(z) = 1 - \frac{\alpha}{2}$, appelé **quantile** d'ordre $1 - \frac{\alpha}{2}$ : environ $1{,}645$ pour $90\,\%$ et $2{,}576$ pour $99\,\%$.

:::exemple
$n = 25$, $\sigma = 2$ et $\overline{x} = 10{,}4$. La demi-largeur est $1{,}96 \times \frac{2}{5} = 0{,}784$. L'intervalle est $[9{,}616 ; 11{,}184]$.
:::

**Quand $\sigma$ est inconnu**, on le remplace par $S_n$. Pour un petit échantillon, il faut changer de loi.

:::definition Lois du $\chi^2$ et de Student
• $\chi^2(k)$ est la loi de $Z_1^2 + \dots + Z_k^2$, avec $Z_1, \dots, Z_k$ i.i.d. de loi $\mathcal{N}(0, 1)$. Son espérance est $k$, sa variance $2k$.
• La loi de Student $\mathcal{T}(k)$ est celle de $\frac{Z}{\sqrt{Q/k}}$, avec $Z \sim \mathcal{N}(0, 1)$ et $Q \sim \chi^2(k)$ indépendantes.
:::

:::theoreme Théorème de Fisher
Si les $X_i$ sont i.i.d. de loi $\mathcal{N}(\mu, \sigma^2)$, alors $\overline{X}_n$ et $S_n^2$ sont **indépendantes**, $\frac{(n - 1)S_n^2}{\sigma^2} \sim \chi^2(n - 1)$ et
$$\sqrt{n}\,\frac{\overline{X}_n - \mu}{S_n} \sim \mathcal{T}(n - 1).$$
:::

La preuve est dans le devoir « Échantillon gaussien : indépendance de la moyenne et de la variance empiriques ».

:::theoreme Lemme de Slutsky (admis)
Si $U_n \to U$ en loi et si $V_n \to c$ en probabilité, où $c$ est une **constante**, alors $U_nV_n \to cU$ et $U_n + V_n \to U + c$ en loi.
:::

Avec le théorème central limite, on en déduit que $\sqrt{n}\,\frac{\overline{X}_n - \mu}{S_n} \to \mathcal{N}(0, 1)$ en loi, pour **toute** loi de variance finie non nulle.

| Situation | Intervalle de confiance |
|:---|:---|
| Loi normale, $\sigma$ connu | $\overline{x} \pm z\,\frac{\sigma}{\sqrt{n}}$ |
| Loi normale, $\sigma$ inconnu | $\overline{x} \pm t\,\frac{s}{\sqrt{n}}$, avec $t$ quantile de $\mathcal{T}(n - 1)$ |
| Loi quelconque, $n$ grand | $\overline{x} \pm z\,\frac{s}{\sqrt{n}}$ (asymptotique) |
| Proportion, $n$ grand | $\hat{p} \pm z\sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$ (asymptotique) |

:::exemple Le sondage de l'introduction
$n = 1\,000$ et $\hat{p} = 0{,}52$. La demi-largeur est $1{,}96\sqrt{\frac{0{,}52 \times 0{,}48}{1\,000}} \approx 0{,}031$. L'intervalle est environ $[0{,}489 ; 0{,}551]$ : on ne peut pas affirmer que la proportion dépasse $50\,\%$.
:::

Voici un programme qui estime $\int_0^1 e^{-x^2} \, dx$ par la méthode de Monte-Carlo, avec un intervalle de confiance. Il vérifie ensuite, sur $2\,000$ échantillons d'une loi exponentielle d'espérance $1$, la fréquence des intervalles corrects.
` + py(`from math import exp, sqrt
from random import random, expovariate, seed

def intervalle(x):
    n = len(x)
    m = sum(x) / n
    s = sqrt(sum((v - m)**2 for v in x) / (n - 1))
    d = 1.96 * s / sqrt(n)
    return m - d, m + d

seed(1)
a, b = intervalle([exp(-random()**2)
                   for k in range(100000)])
print(round(a, 4), round(b, 4))
# la valeur exacte est 0.74682...

bons = 0
for essai in range(2000):
    x = [expovariate(1) for k in range(50)]
    a, b = intervalle(x)
    if a <= 1 <= b:
        bons += 1
print(bons / 2000)  # environ 0.92`) + r`
La fréquence obtenue, environ $0{,}92$, est un peu inférieure à $0{,}95$. C'est normal : l'intervalle est seulement asymptotique, et $n = 50$ n'est pas très grand pour une loi aussi dissymétrique. Avec $n = 1\,000$, on s'approche de $0{,}95$.

:::question Combien de personnes faut-il interroger pour avoir une demi-largeur d'au plus $0{,}03$ au niveau $95\,\%$, quelle que soit la proportion ?
$p(1 - p) \le \frac{1}{4}$, donc il suffit que $1{,}96 \times \frac{0{,}5}{\sqrt{n}} \le 0{,}03$, c'est-à-dire $\sqrt{n} \ge 32{,}67$. Il suffit de $n = 1\,068$ personnes.
:::`
      },
      {
        title: r`9. Statistique : tester une hypothèse, ajuster une droite`,
        content: r`**Le principe d'un test.** Une machine doit remplir des paquets de $100$ g en moyenne. On pèse $25$ paquets et on trouve $101{,}5$ g. Est-ce un hasard, ou la machine est-elle déréglée ?

:::definition Test d'hypothèses
On oppose une hypothèse $H_0$, que l'on garde par défaut, à une hypothèse $H_1$. On choisit une **région de rejet** : si la statistique calculée tombe dedans, on rejette $H_0$.
• **Erreur de première espèce** : rejeter $H_0$ alors qu'elle est vraie. Sa probabilité maximale est le **niveau** $\alpha$.
• **Erreur de seconde espèce** : garder $H_0$ alors qu'elle est fausse.
• La **puissance** est la probabilité de rejeter $H_0$ quand $H_1$ est vraie.
:::

| | $H_0$ est vraie | $H_1$ est vraie |
|:---|:---|:---|
| On garde $H_0$ | correct | erreur de seconde espèce |
| On rejette $H_0$ | erreur de première espèce | correct (puissance) |

:::theoreme Test sur une moyenne, loi normale, $\sigma$ connu
Sous $H_0 : \mu = \mu_0$, la statistique $Z = \sqrt{n}\,\frac{\overline{X}_n - \mu_0}{\sigma}$ suit $\mathcal{N}(0, 1)$. Au niveau $5\,\%$, on rejette $H_0$
• si $\lvert Z \rvert > 1{,}96$, contre $H_1 : \mu \neq \mu_0$ (test **bilatéral**) ;
• si $Z > 1{,}645$, contre $H_1 : \mu > \mu_0$ (test **unilatéral**).
:::

Si $\sigma$ est inconnu, on le remplace par $S_n$ et on utilise les quantiles de $\mathcal{T}(n - 1)$. Pour une loi quelconque et $n$ grand, on garde $S_n$ et les quantiles de $\mathcal{N}(0, 1)$ : le test est asymptotique.

:::exemple Niveau et puissance pour la machine
Avec $\sigma = 5$ g et $n = 25$ : $z = 5 \times \frac{101{,}5 - 100}{5} = 1{,}5$. Comme $1{,}5 < 1{,}645$, on **ne rejette pas** $H_0$ contre $\mu > 100$.

Si la vraie moyenne était $102$ g, $Z$ suivrait $\mathcal{N}(2, 1)$. La puissance serait $\mathbb{P}(Z > 1{,}645) = \Phi(2 - 1{,}645) = \Phi(0{,}355) \approx 0{,}64$ : on détecterait le défaut environ $64$ fois sur $100$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 258" width="420" height="258" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes en cloche. À gauche, la loi de la statistique Z si H0 est vraie, centrée en 0. À droite, sa loi si la moyenne est décalée, centrée en 2. Le seuil 1,645 sépare la zone où l'on garde H0 et la zone de rejet. Sous la première courbe, à droite du seuil, l'aire vaut 5 % : c'est le niveau. Sous la seconde, à droite du seuil, l'aire vaut environ 64 % : c'est la puissance." xmlns="http://www.w3.org/2000/svg"><path d="M234.7 195 L234.7 54.5 L237.6 51.7 L240.4 49.3 L243.2 47.5 L246.1 46.2 L248.9 45.5 L251.7 45.4 L254.6 45.9 L257.4 47 L260.3 48.6 L263.1 50.8 L265.9 53.5 L268.8 56.7 L271.6 60.3 L274.4 64.4 L277.3 68.8 L280.1 73.6 L283 78.6 L285.8 83.9 L288.6 89.3 L291.5 94.9 L294.3 100.6 L297.2 106.2 L300 111.9 L302.8 117.5 L305.7 123 L308.5 128.4 L311.3 133.6 L314.2 138.6 L317 143.5 L319.9 148.1 L322.7 152.4 L325.5 156.5 L328.4 160.3 L331.2 163.9 L334 167.2 L336.9 170.3 L339.7 173.1 L342.6 175.7 L345.4 178 L348.2 180.1 L351.1 182 L353.9 183.7 L356.8 185.2 L359.6 186.6 L362.4 187.8 L365.3 188.8 L368.1 189.7 L370.9 190.5 L373.8 191.2 L376.6 191.8 L379.5 192.3 L382.3 192.8 L385.1 193.1 L388 193.5 L390.8 193.7 L393.6 194 L396.5 194.1 L399.3 194.3 L402.2 194.4 L405 194.5 L405 195 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.25" stroke="none" stroke-width="0"/><path d="M234.7 195 L234.7 156.3 L236.6 159 L238.6 161.5 L240.5 163.9 L242.4 166.2 L244.4 168.4 L246.3 170.4 L248.2 172.3 L250.2 174.2 L252.1 175.9 L254 177.5 L256 179 L257.9 180.4 L259.8 181.7 L261.8 182.9 L263.7 184 L265.6 185 L267.5 186 L269.5 186.8 L271.4 187.6 L273.3 188.4 L275.3 189 L277.2 189.7 L279.1 190.2 L281.1 190.7 L283 191.2 L284.9 191.6 L286.9 192 L288.8 192.3 L290.7 192.6 L292.6 192.9 L294.6 193.2 L296.5 193.4 L298.4 193.6 L300.4 193.7 L302.3 193.9 L304.2 194 L306.2 194.2 L308.1 194.3 L310 194.4 L312 194.4 L313.9 194.5 L315.8 194.6 L317.8 194.6 L319.7 194.7 L321.6 194.7 L323.5 194.8 L325.5 194.8 L327.4 194.8 L329.3 194.9 L331.3 194.9 L333.2 194.9 L335.1 194.9 L337.1 194.9 L339 194.9 L340.9 194.9 L342.9 195 L344.8 195 L346.7 195 L348.7 195 L350.6 195 L350.6 195 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.55" stroke="none" stroke-width="0"/><line x1="15" y1="195" x2="405" y2="195" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M15 194.1 L18.5 193.9 L21.9 193.6 L25.4 193.2 L28.9 192.7 L32.3 192.2 L35.8 191.5 L39.2 190.7 L42.7 189.8 L46.2 188.6 L49.6 187.3 L53.1 185.8 L56.6 184 L60 181.9 L63.5 179.6 L66.9 176.9 L70.4 173.9 L73.9 170.5 L77.3 166.7 L80.8 162.6 L84.3 158.1 L87.7 153.2 L91.2 147.9 L94.6 142.2 L98.1 136.3 L101.6 130 L105 123.4 L108.5 116.7 L112 109.9 L115.4 102.9 L118.9 96 L122.4 89.2 L125.8 82.6 L129.3 76.3 L132.7 70.3 L136.2 64.8 L139.7 59.9 L143.1 55.5 L146.6 51.9 L150.1 49 L153.5 47 L157 45.8 L160.4 45.4 L163.9 45.9 L167.4 47.3 L170.8 49.5 L174.3 52.5 L177.8 56.3 L181.2 60.8 L184.7 65.8 L188.2 71.4 L191.6 77.5 L195.1 83.9 L198.5 90.5 L202 97.3 L205.5 104.3 L208.9 111.2 L212.4 118 L215.9 124.7 L219.3 131.2 L222.8 137.4 L226.2 143.3 L229.7 148.9 L233.2 154.1 L236.6 159 L240.1 163.4 L243.6 167.5 L247 171.2 L250.5 174.5 L253.9 177.4 L257.4 180 L260.9 182.3 L264.3 184.3 L267.8 186.1 L271.3 187.6 L274.7 188.9 L278.2 190 L281.7 190.9 L285.1 191.6 L288.6 192.3 L292 192.8 L295.5 193.3 L299 193.6 L302.4 193.9 L305.9 194.1 L309.4 194.3 L312.8 194.5 L316.3 194.6 L319.7 194.7 L323.2 194.8 L326.7 194.8 L330.1 194.9 L333.6 194.9 L337.1 194.9 L340.5 194.9 L344 195 L347.4 195 L350.9 195 L354.4 195 L357.8 195 L361.3 195 L364.8 195 L368.2 195 L371.7 195 L375.2 195 L378.6 195 L382.1 195 L385.5 195 L389 195 L392.5 195 L395.9 195" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><path d="M60.3 195 L63.5 195 L66.6 195 L69.7 194.9 L72.9 194.9 L76 194.9 L79.1 194.9 L82.3 194.9 L85.4 194.8 L88.5 194.8 L91.7 194.7 L94.8 194.6 L97.9 194.5 L101.1 194.4 L104.2 194.2 L107.3 194 L110.5 193.8 L113.6 193.5 L116.7 193.1 L119.9 192.7 L123 192.2 L126.1 191.6 L129.3 190.9 L132.4 190 L135.5 189.1 L138.7 188 L141.8 186.7 L144.9 185.2 L148.1 183.5 L151.2 181.6 L154.3 179.4 L157.5 177 L160.6 174.3 L163.7 171.3 L166.9 168 L170 164.4 L173.1 160.5 L176.3 156.2 L179.4 151.7 L182.5 146.8 L185.7 141.7 L188.8 136.3 L191.9 130.6 L195.1 124.7 L198.2 118.7 L201.3 112.5 L204.5 106.2 L207.6 100 L210.7 93.8 L213.9 87.6 L217 81.7 L220.1 76 L223.3 70.6 L226.4 65.6 L229.5 61 L232.7 56.9 L235.8 53.4 L238.9 50.4 L242.1 48.1 L245.2 46.5 L248.3 45.6 L251.5 45.4 L254.6 45.9 L257.7 47.1 L260.9 49 L264 51.6 L267.1 54.8 L270.3 58.6 L273.4 62.9 L276.5 67.6 L279.7 72.8 L282.8 78.4 L285.9 84.2 L289.1 90.2 L292.2 96.4 L295.3 102.6 L298.5 108.9 L301.6 115.1 L304.7 121.2 L307.9 127.2 L311 133 L314.1 138.6 L317.3 143.9 L320.4 148.9 L323.5 153.6 L326.7 158.1 L329.8 162.2 L332.9 166 L336.1 169.4 L339.2 172.6 L342.3 175.5 L345.5 178.1 L348.6 180.4 L351.7 182.4 L354.9 184.2 L358 185.8 L361.1 187.2 L364.3 188.5 L367.4 189.5 L370.5 190.4 L373.7 191.2 L376.8 191.8 L379.9 192.4 L383.1 192.9 L386.2 193.3 L389.3 193.6 L392.5 193.9 L395.6 194.1 L398.7 194.3 L401.9 194.4 L405 194.5" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.4" stroke-linejoin="round"/><line x1="234.7" y1="34" x2="234.7" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="2" stroke-dasharray="6 4"/><text x="119.3" y="38" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">H₀ vraie</text><text x="303" y="46" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" font-weight="700">H₁ vraie</text><text x="160.1" y="214" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">0</text><text x="234.7" y="216" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle" font-weight="700">1,645</text><text x="253.1" y="123.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" font-weight="700">64 %</text><text x="119.3" y="240" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">on garde H₀</text><text x="323.4" y="240" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">on rejette H₀</text><text x="238.1" y="189" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" font-weight="700">5 %</text></svg>

:::definition $p$-valeur
La **$p$-valeur** est la probabilité, si $H_0$ est vraie, d'obtenir un résultat au moins aussi extrême que celui observé. On rejette $H_0$ au niveau $\alpha$ si et seulement si $p \le \alpha$.
:::

Pour la machine, $p = 1 - \Phi(1{,}5) \approx 0{,}067$, supérieur à $0{,}05$.

:::propriete Lien avec l'intervalle de confiance
Le test bilatéral de niveau $\alpha$ rejette $\mu = \mu_0$ si et seulement si $\mu_0$ n'est **pas** dans l'intervalle de confiance de niveau $1 - \alpha$.
:::

:::propriete Test du $\chi^2$ d'adéquation (admis)
On répartit $n$ observations en $k$ catégories, d'effectifs $N_1, \dots, N_k$. Si $H_0$ : « les probabilités sont $p_1, \dots, p_k$ » est vraie, alors
$$D_n = \sum_{j=1}^k \frac{(N_j - np_j)^2}{np_j} \xrightarrow[n \to \infty]{\mathcal{L}} \chi^2(k - 1).$$
On rejette $H_0$ si $D_n$ dépasse le quantile d'ordre $1 - \alpha$. En pratique, on demande $np_j \ge 5$ pour tout $j$.
:::

:::exemple Un dé est-il équilibré ?
Sur $60$ lancers, on obtient les effectifs $8, 12, 9, 11, 6, 14$, au lieu de $10$ attendus. $D = \frac{4 + 4 + 1 + 1 + 16 + 16}{10} = 4{,}2$. Le quantile d'ordre $0{,}95$ de $\chi^2(5)$ est environ $11{,}07$ : on ne rejette pas l'hypothèse d'un dé équilibré.
:::

**Ajuster une droite.** On observe des couples $(x_i ; y_i)$ presque alignés. Quelle droite choisir ?

:::definition Régression linéaire simple
**Modèle** : $Y_i = ax_i + b + \varepsilon_i$, où les $x_i$ sont fixés et non tous égaux. Les erreurs $\varepsilon_i$ sont centrées, non corrélées, de même variance $\sigma^2$. Les **moindres carrés** consistent à minimiser $\sum (y_i - ax_i - b)^2$.
:::

:::theoreme Droite des moindres carrés
On pose $S_{xx} = \sum (x_i - \overline{x})^2$, $S_{xy} = \sum (x_i - \overline{x})(y_i - \overline{y})$ et $S_{yy} = \sum (y_i - \overline{y})^2$. Le minimum est atteint pour
$$\hat{a} = \frac{S_{xy}}{S_{xx}}, \quad \hat{b} = \overline{y} - \hat{a}\,\overline{x}.$$
La droite passe par le **point moyen** $(\overline{x} ; \overline{y})$.
:::

:::demonstration
1. À $a$ fixé, $\sum (y_i - ax_i - b)^2$ est minimale quand $b$ est la moyenne des $y_i - ax_i$, soit $b = \overline{y} - a\overline{x}$.
2. Il reste à minimiser $\sum \left((y_i - \overline{y}) - a(x_i - \overline{x})\right)^2 = S_{yy} - 2aS_{xy} + a^2S_{xx}$. Ce trinôme en $a$ est minimal en $a = \frac{S_{xy}}{S_{xx}}$.
:::

:::exemple
Pour $(0 ; 1)$, $(1 ; 3)$, $(2 ; 2)$, $(3 ; 5)$, $(4 ; 4)$ : $\overline{x} = 2$, $\overline{y} = 3$, $S_{xx} = 10$ et $S_{xy} = 4 + 0 + 0 + 2 + 2 = 8$. Donc $\hat{a} = 0{,}8$ et $\hat{b} = 3 - 1{,}6 = 1{,}4$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage des cinq points (0 ; 1), (1 ; 3), (2 ; 2), (3 ; 5), (4 ; 4) et droite des moindres carrés y = 0,8 x + 1,4. Les résidus sont les segments verticaux entre les points et la droite. La droite passe par le point moyen (2 ; 3)." xmlns="http://www.w3.org/2000/svg"><line x1="45" y1="231.8" x2="385" y2="231.8" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="71.2" y1="247" x2="71.2" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="136.5" y1="228.8" x2="136.5" y2="234.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="136.5" y="248.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">1</text><line x1="68.2" y1="193.9" x2="74.2" y2="193.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="62.2" y="198.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">1</text><line x1="201.9" y1="228.8" x2="201.9" y2="234.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="201.9" y="248.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><line x1="68.2" y1="156" x2="74.2" y2="156" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="62.2" y="161" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">2</text><line x1="267.3" y1="228.8" x2="267.3" y2="234.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="267.3" y="248.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">3</text><line x1="68.2" y1="118.1" x2="74.2" y2="118.1" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="62.2" y="123.1" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">3</text><line x1="332.7" y1="228.8" x2="332.7" y2="234.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="332.7" y="248.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">4</text><line x1="68.2" y1="80.2" x2="74.2" y2="80.2" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="62.2" y="85.2" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">4</text><line x1="71.2" y1="193.9" x2="71.2" y2="178.8" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="4 3"/><line x1="136.5" y1="118.1" x2="136.5" y2="148.5" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="4 3"/><line x1="201.9" y1="156" x2="201.9" y2="118.1" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="4 3"/><line x1="267.3" y1="42.3" x2="267.3" y2="87.8" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="4 3"/><line x1="332.7" y1="80.2" x2="332.7" y2="57.5" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="4 3"/><line x1="45" y1="190.9" x2="378.5" y2="36.3" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><circle cx="71.2" cy="193.9" r="5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="136.5" cy="118.1" r="5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="201.9" cy="156" r="5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="267.3" cy="42.3" r="5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="332.7" cy="80.2" r="5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="201.9" cy="118.1" r="5" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="213.9" y="134.1" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" font-weight="700">point moyen</text><text x="259.3" y="57.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="end">résidu</text><text x="336" y="32.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">droite</text></svg>

:::propriete Qualité des estimateurs
• $\hat{a}$ et $\hat{b}$ sont sans biais, et $\text{Var}(\hat{a}) = \frac{\sigma^2}{S_{xx}}$.
• $\hat{\sigma}^2 = \frac{1}{n - 2}\sum (Y_i - \hat{a}x_i - \hat{b})^2$ est un estimateur sans biais de $\sigma^2$.
• $R^2 = \frac{S_{xy}^2}{S_{xx}S_{yy}}$ est compris entre $0$ et $1$. C'est la part de la variance des $y_i$ expliquée par la droite.
:::

:::question Dans l'exemple, que vaut $R^2$ ?
$S_{yy} = 4 + 0 + 1 + 4 + 1 = 10$, donc $R^2 = \frac{8^2}{10 \times 10} = 0{,}64$ : la droite explique $64\,\%$ de la variance.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver la loi d\'une fonction de variable aléatoire',
        example: r`Soit $X$ de loi uniforme sur $]0 ; 1[$. Trouver la densité de $Y = X^2$.`,
        steps: [
          r`**Repérer les valeurs possibles.** $Y$ prend ses valeurs dans $]0 ; 1[$. Donc $F_Y(y) = 0$ pour $y \le 0$ et $F_Y(y) = 1$ pour $y \ge 1$.`,
          r`**Écrire la fonction de répartition.** Pour $y \in \, ]0 ; 1[$, $F_Y(y) = \mathbb{P}(X^2 \le y) = \mathbb{P}(X \le \sqrt{y}) = \sqrt{y}$.`,
          r`**Dériver.** $f_Y(y) = \frac{1}{2\sqrt{y}}$ sur $]0 ; 1[$, et $0$ ailleurs.`,
          r`**Contrôle.** $\int_0^1 \frac{dy}{2\sqrt{y}} = 1$, et $\mathbb{E}[Y] = \int_0^1 \frac{\sqrt{y}}{2} \, dy = \frac{1}{3}$, égal à $\mathbb{E}[X^2]$. Pour un maximum ou un minimum, on suit la même méthode avec l'indépendance.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une loi avec la fonction caractéristique',
        example: r`$X \sim \mathcal{N}(1, 4)$ et $Y \sim \mathcal{N}(3, 9)$ sont indépendantes. Calculer $\mathbb{P}(X > Y)$.`,
        steps: [
          r`**Se ramener à une seule variable.** $\mathbb{P}(X > Y) = \mathbb{P}(D > 0)$ avec $D = X - Y$.`,
          r`**Calculer sa fonction caractéristique.** Par indépendance, $\varphi_D(t) = \varphi_X(t)\,\varphi_Y(-t) = e^{it - 2t^2}\,e^{-3it - 9t^2/2} = e^{-2it - 13t^2/2}$.`,
          r`**Reconnaître la loi.** $D \sim \mathcal{N}(-2, 13)$. Les variances se sont ajoutées.`,
          r`**Conclusion.** $\mathbb{P}(D > 0) = \mathbb{P}\left(Z > \frac{2}{\sqrt{13}}\right) = 1 - \Phi\left(\frac{2}{\sqrt{13}}\right) \approx 0{,}29$. C'est moins de $\frac{1}{2}$, ce qui est cohérent car $\mathbb{E}[X] < \mathbb{E}[Y]$.`
        ]
      },
      {
        title: 'Méthode : Comparer Bienaymé-Tchebychev et l\'approximation normale',
        example: r`On lance $n = 10\,000$ fois une pièce équilibrée. Estimer $\mathbb{P}\left(\left\lvert\overline{X}_n - \frac{1}{2}\right\rvert \ge 0{,}01\right)$, où $\overline{X}_n$ est la fréquence de « pile ».`,
        steps: [
          r`**Modèle.** $X_k$ vaut $1$ pour « pile » et $0$ sinon : $\mu = \frac{1}{2}$, $\sigma^2 = \frac{1}{4}$ et $\text{Var}(\overline{X}_n) = \frac{1}{4n} = 2{,}5 \times 10^{-5}$.`,
          r`**Bienaymé-Tchebychev.** La probabilité est au plus $\frac{2{,}5 \times 10^{-5}}{0{,}01^2} = 0{,}25$.`,
          r`**Théorème central limite.** L'écart type de $\overline{X}_n$ est $0{,}005$, et $\frac{0{,}01}{0{,}005} = 2$. La probabilité est environ $\mathbb{P}(\lvert Z \rvert \ge 2) \approx 0{,}046$.`,
          r`**Conclusion.** La première valeur est une majoration **certaine**, mais grossière. La seconde est bien plus précise, mais c'est une **approximation**, sans garantie d'erreur pour un $n$ donné.`
        ]
      },
      {
        title: 'Méthode : Calculer un estimateur du maximum de vraisemblance',
        example: r`Les durées de vie de $5$ composants (en milliers d'heures) sont $2$ ; $5$ ; $1$ ; $4$ ; $3$. On suppose qu'elles suivent une loi $\mathcal{E}(\lambda)$. Estimer $\lambda$.`,
        steps: [
          r`**Écrire la vraisemblance.** $L(\lambda) = \prod \lambda e^{-\lambda x_i} = \lambda^5e^{-\lambda(2 + 5 + 1 + 4 + 3)} = \lambda^5e^{-15\lambda}$.`,
          r`**Prendre le logarithme.** $\ln L(\lambda) = 5\ln\lambda - 15\lambda$.`,
          r`**Dériver.** $\frac{5}{\lambda} - 15 = 0$ pour $\lambda = \frac{1}{3}$.`,
          r`**Vérifier que c'est un maximum.** La dérivée est positive avant $\frac{1}{3}$ et négative après.`,
          r`**Conclusion.** $\hat{\lambda} = \frac{1}{3}$. C'est l'inverse de la durée de vie moyenne observée, $3$ milliers d'heures. Si $L$ n'est pas dérivable, on étudie directement ses variations.`
        ]
      },
      {
        title: 'Méthode : Construire un intervalle de confiance',
        example: r`Un échantillon de $16$ mesures d'une loi normale donne $\overline{x} = 12$ et $s = 2$. Donner un intervalle de confiance à $95\,\%$ pour $\mu$. (Quantile d'ordre $0{,}975$ de $\mathcal{T}(15)$ : $2{,}131$.)`,
        steps: [
          r`**Identifier la situation.** Loi normale, $\sigma$ **inconnu**, petit échantillon : on utilise la loi de Student.`,
          r`**Écrire le pivot.** $\sqrt{n}\,\frac{\overline{X}_n - \mu}{S_n} \sim \mathcal{T}(15)$.`,
          r`**Calculer la demi-largeur.** $2{,}131 \times \frac{2}{\sqrt{16}} \approx 1{,}07$.`,
          r`**Conclusion.** L'intervalle est environ $[10{,}93 ; 13{,}07]$. Avec $1{,}96$ au lieu de $2{,}131$, on aurait trouvé un intervalle trop étroit : ne pas connaître $\sigma$ coûte un peu de précision.`
        ]
      },
      {
        title: 'Méthode : Conduire un test sur une moyenne',
        example: r`Sur un échantillon de taille $n = 100$ d'une loi d'écart type connu $\sigma = 5$, on observe $\overline{x} = 21{,}2$. Tester au niveau $5\,\%$ l'hypothèse $H_0 : \mu = 20$ contre $H_1 : \mu \neq 20$.`,
        steps: [
          r`**Choisir la statistique et sa loi sous $H_0$.** $Z = \sqrt{n}\,\frac{\overline{X}_n - 20}{\sigma}$ suit environ $\mathcal{N}(0, 1)$, par le théorème central limite.`,
          r`**Fixer la région de rejet avant de regarder les données.** Test bilatéral à $5\,\%$ : on rejette si $\lvert Z \rvert > 1{,}96$.`,
          r`**Calculer la valeur observée.** $z = 10 \times \frac{21{,}2 - 20}{5} = 2{,}4$.`,
          r`**Décider.** $2{,}4 > 1{,}96$ : on rejette $H_0$ au niveau $5\,\%$. La $p$-valeur est $2(1 - \Phi(2{,}4)) \approx 0{,}016$.`,
          r`**Contrôle avec l'intervalle de confiance.** La demi-largeur est $1{,}96 \times \frac{5}{10} = 0{,}98$, donc l'intervalle est $[20{,}22 ; 22{,}18]$. Il ne contient pas $20$ : la conclusion est la même.`
        ]
      }
    ],
    traps: [
      r`Dans $\mathcal{N}(\mu, \sigma^2)$, le second paramètre est la variance. Pour centrer et réduire, on divise par l'**écart type** $\sigma$.`,
      r`Non corrélées ne veut pas dire indépendantes : si $X \sim \mathcal{N}(0, 1)$ et $Y = X^2$, la covariance est nulle.`,
      r`Deux variables normales non corrélées ne sont indépendantes que si le **couple** est un vecteur gaussien. Avec $Y = \varepsilon X$ (partie 6), la covariance est nulle, mais $\lvert Y \rvert = \lvert X \rvert$.`,
      r`Le théorème central limite demande une variance finie. Il ne s'applique pas à la loi de Cauchy.`,
      r`La convergence en loi n'entraîne pas la convergence en probabilité, sauf vers une constante.`,
      r`Pour estimer $\sigma^2$ sans biais, on divise par $n - 1$, et non par $n$.`,
      r`Dire « $\mu$ a $95\,\%$ de chances d'être dans $[9{,}6 ; 11{,}2]$ » est faux. Le niveau décrit la méthode, pas un intervalle déjà calculé.`,
      r`Ne pas rejeter $H_0$ ne prouve pas que $H_0$ est vraie : le test n'est peut-être pas assez puissant.`,
      r`La $p$-valeur n'est pas la probabilité que $H_0$ soit vraie. Elle est calculée **en supposant** que $H_0$ est vraie.`
    ],
    recap: [
      r`$\mathbb{P}(a \le X \le b) = \int_a^b f$, $\mathbb{E}[g(X)] = \int gf$. Pour la loi de $g(X)$ : fonction de répartition, puis dérivée.`,
      r`$\varphi_X(t) = \mathbb{E}[e^{itX}]$ caractérise la loi. Indépendance : $\varphi_{X + Y} = \varphi_X\varphi_Y$.`,
      r`Loi des grands nombres : $\overline{X}_n \to \mu$. Bienaymé-Tchebychev : $\mathbb{P}(\lvert \overline{X}_n - \mu \rvert \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2}$.`,
      r`Théorème central limite : $\sqrt{n}\,\frac{\overline{X}_n - \mu}{\sigma} \to \mathcal{N}(0, 1)$ en loi.`,
      r`Vecteur gaussien : toute combinaison linéaire est normale. Indépendance des composantes si et seulement si $\Gamma$ est diagonale.`,
      r`Risque d'un estimateur : variance plus carré du biais. Maximum de vraisemblance : on maximise $\ln L(\theta)$.`,
      r`Intervalle de confiance à $95\,\%$ d'une moyenne : $\overline{x} \pm 1{,}96\,\frac{\sigma}{\sqrt{n}}$ ; Student si $\sigma$ est inconnu et l'échantillon normal.`,
      r`Test : niveau = risque de rejeter $H_0$ à tort ; puissance = probabilité de rejeter $H_0$ quand $H_1$ est vraie. On rejette si $p \le \alpha$.`,
      r`Moindres carrés : $\hat{a} = \frac{S_{xy}}{S_{xx}}$ et $\hat{b} = \overline{y} - \hat{a}\,\overline{x}$.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème central limite.`, a: r`Si les $X_k$ sont i.i.d., d'espérance $\mu$ et de variance finie $\sigma^2 > 0$, alors $\sqrt{n}\,\frac{\overline{X}_n - \mu}{\sigma} \to \mathcal{N}(0, 1)$ en loi.` },
      { q: r`Démontrer la loi faible des grands nombres en une ligne (variance finie).`, a: r`$\text{Var}(\overline{X}_n) = \frac{\sigma^2}{n}$, donc $\mathbb{P}(\lvert \overline{X}_n - \mu \rvert \ge \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2} \to 0$ par Bienaymé-Tchebychev.` },
      { q: r`Énoncer l'inégalité de Bienaymé-Tchebychev.`, a: r`$\mathbb{P}(\lvert X - \mathbb{E}[X] \rvert \ge \varepsilon) \le \frac{\text{Var}(X)}{\varepsilon^2}$ : on applique Markov à $(X - \mathbb{E}[X])^2$.` },
      { q: r`Fonction caractéristique d'une somme de variables indépendantes ?`, a: r`$\varphi_{X + Y} = \varphi_X\,\varphi_Y$.` },
      { q: r`Définir la convergence en loi avec les fonctions de répartition.`, a: r`$F_{X_n}(x) \to F_X(x)$ en tout point $x$ où $F_X$ est continue.` },
      { q: r`Classer les modes de convergence.`, a: r`Presque sûre $\implies$ en probabilité $\implies$ en loi, et dans $L^p$ $\implies$ en probabilité.` },
      { q: r`Définir un vecteur gaussien. Quand ses composantes sont-elles indépendantes ?`, a: r`Toute combinaison linéaire de ses composantes suit une loi normale. Elles sont indépendantes si et seulement si la matrice de covariance est diagonale.` },
      { q: r`Décomposer le risque quadratique d'un estimateur.`, a: r`$\mathbb{E}[(T - \theta)^2] = \text{Var}(T) + (\mathbb{E}[T] - \theta)^2$.` },
      { q: r`Demi-largeur de l'intervalle de confiance à $95\,\%$ d'une moyenne, $\sigma$ connu ?`, a: r`$1{,}96\,\frac{\sigma}{\sqrt{n}}$.` },
      { q: r`Quelle est la différence entre le niveau et la puissance d'un test ?`, a: r`Le niveau majore la probabilité de rejeter $H_0$ quand elle est vraie. La puissance est la probabilité de rejeter $H_0$ quand $H_1$ est vraie.` },
      { q: r`Coefficients de la droite des moindres carrés ?`, a: r`$\hat{a} = \frac{S_{xy}}{S_{xx}}$ et $\hat{b} = \overline{y} - \hat{a}\,\overline{x}$.` }
    ]
  };
})();
