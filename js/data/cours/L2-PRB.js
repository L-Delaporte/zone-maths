/**
 * Cours L2-PRB : probabilités discrètes. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-PRB'] = {
    title: r`L2-PRB : Espaces probabilisés et variables aléatoires discrètes`,
    domain: 'Probabilités & Statistiques',
    intro: r`Au lycée, les expériences aléatoires avaient un nombre fini d'issues. Mais combien de lancers faut-il pour obtenir un premier six ? Il n'y a pas de maximum : l'ensemble des valeurs possibles est infini.

**La question du chapitre :** comment calculer des probabilités, des moyennes et des écarts quand il y a une infinité d'issues ? Les sommes deviennent des **séries**, et il faut vérifier qu'elles convergent. On étudie aussi plusieurs variables à la fois, avec leur **loi conjointe**.`,
    prerequis: [
      { id: 'L1-LOG', pour: 'réunions, intersections, complémentaires, ensembles dénombrables' },
      { id: 'L2-SER', pour: 'séries absolument convergentes et familles sommables' },
      { pour: 'arbres pondérés, combinaisons $\\binom{n}{k}$ et loi binomiale (lycée)' }
    ],
    objectives: [
      r`Modéliser une expérience par un espace probabilisé.`,
      r`Démontrer et appliquer la formule des probabilités totales et celle de Bayes.`,
      r`Calculer une espérance et une variance, après avoir vérifié qu'elles existent.`,
      r`Exploiter une loi conjointe : lois marginales, lois conditionnelles, covariance.`,
      r`Démontrer la linéarité de l'espérance et décomposer une variable en indicatrices.`,
      r`Reconnaître les lois usuelles, dont les lois hypergéométrique et de Poisson.`,
      r`Majorer une probabilité avec l'inégalité de Bienaymé-Tchebychev.`,
      r`Utiliser une fonction génératrice.`
    ],
    keyPoints: [
      {
        title: r`1. Espace probabilisé`,
        content: r`On note $\Omega$ l'ensemble des issues. Un **événement** est une partie de $\Omega$ dont on sait calculer la probabilité. Il faut pouvoir combiner les événements, même une infinité dénombrable d'entre eux.

:::definition Tribu et probabilité
• Une **tribu** $\mathcal{A}$ sur $\Omega$ est un ensemble de parties de $\Omega$ qui contient $\Omega$ et qui est stable par passage au complémentaire et par réunion **dénombrable**. Ses éléments sont les événements.
• Une **probabilité** est une application $P : \mathcal{A} \to [0 ; 1]$ telle que $P(\Omega) = 1$ et, pour toute suite $(A_n)$ d'événements **deux à deux disjoints**, $P\left(\bigcup_n A_n\right) = \sum_n P(A_n)$. Cette propriété est la **$\sigma$-additivité**.

On dit que $(\Omega, \mathcal{A}, P)$ est un **espace probabilisé**.
:::

Quand $\Omega$ est fini ou dénombrable, on prend en général pour $\mathcal{A}$ toutes les parties de $\Omega$. Il suffit alors de donner la probabilité de chaque issue, avec un total égal à $1$.

:::exemple Premier six
On lance un dé jusqu'au premier six. Le nombre de lancers vaut $k \ge 1$ avec la probabilité $\left(\frac{5}{6}\right)^{k-1} \times \frac{1}{6}$. Le total est bien
$$\frac{1}{6} \sum_{k=1}^{+\infty} \left(\frac{5}{6}\right)^{k-1} = \frac{1}{6} \times \frac{1}{1 - \frac{5}{6}} = 1.$$
:::

:::propriete Règles de calcul
• $P(\emptyset) = 0$ et $P(\overline{A}) = 1 - P(A)$. Si $A \subset B$, alors $P(A) \le P(B)$.
• $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
• Pour toute suite d'événements, $P\left(\bigcup A_n\right) \le \sum P(A_n)$.
:::

:::theoreme Continuité monotone
• Si $A_0 \subset A_1 \subset A_2 \subset \dots$, alors $P\left(\bigcup A_n\right) = \lim P(A_n)$.
• Si $A_0 \supset A_1 \supset A_2 \supset \dots$, alors $P\left(\bigcap A_n\right) = \lim P(A_n)$.
:::

:::demonstration
1. **Suite croissante.** On pose $B_0 = A_0$ et $B_n = A_n \setminus A_{n-1}$ pour $n \ge 1$. Les $B_n$ sont deux à deux disjoints, et $A_n = B_0 \cup \dots \cup B_n$.
2. Donc $P\left(\bigcup A_n\right) = \sum_{k=0}^{+\infty} P(B_k) = \lim_n \sum_{k=0}^{n} P(B_k) = \lim_n P(A_n)$.
3. **Suite décroissante.** On applique ce résultat aux complémentaires.
:::

:::question On lance indéfiniment une pièce équilibrée. Quelle est la probabilité de ne jamais obtenir pile ?
Soit $A_n$ : « pas de pile dans les $n$ premiers lancers ». La suite $(A_n)$ est décroissante et $P(A_n) = \frac{1}{2^n}$. La probabilité cherchée est donc $\lim \frac{1}{2^n} = 0$. Cet événement est possible, mais de probabilité nulle : on le dit **négligeable**.
:::`
      },
      {
        title: r`2. Conditionnement, probabilités totales et formule de Bayes`,
        content: r`:::definition Probabilité conditionnelle
Si $P(B) > 0$, la probabilité de $A$ **sachant** $B$ est $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
:::

On ne regarde plus que les issues où $B$ est réalisé. L'application $A \mapsto P(A \mid B)$ est encore une probabilité.

:::propriete Probabilités composées
Si $P(A \cap B) > 0$, alors $P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)$, et de même pour $n$ événements. C'est la règle des arbres : on multiplie le long d'un chemin.
:::

:::definition Système complet
Une famille finie ou dénombrable $(B_n)$ d'événements est un **système complet** si les $B_n$ sont deux à deux disjoints et si leur réunion est $\Omega$.
:::

:::theoreme Probabilités totales et formule de Bayes
Soit $(B_n)$ un système complet avec $P(B_n) > 0$ pour tout $n$. Pour tout événement $A$ :
$$P(A) = \sum_n P(A \mid B_n)\, P(B_n).$$
Si de plus $P(A) > 0$, alors
$$P(B_k \mid A) = \frac{P(A \mid B_k)\, P(B_k)}{P(A)}.$$
:::

:::demonstration
1. $A = \bigcup_n (A \cap B_n)$, et les $A \cap B_n$ sont deux à deux disjoints.
2. Par $\sigma$-additivité, $P(A) = \sum_n P(A \cap B_n) = \sum_n P(A \mid B_n)P(B_n)$.
3. $P(B_k \mid A) = \frac{P(A \cap B_k)}{P(A)} = \frac{P(A \mid B_k)P(B_k)}{P(A)}$.
:::

La formule de Bayes **remonte** de l'effet à la cause. L'arbre ci-dessous donne l'exemple d'un test de dépistage, traité dans les méthodes.

<svg class="geo-svg-figure" viewBox="0 0 385 214" width="385" height="214" style="width:100%; max-width:385px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Arbre pondéré. Première étape : M avec la probabilité 0,01 et son contraire avec 0,99. Depuis M : T avec 0,99 et son contraire avec 0,01. Depuis le contraire de M : T avec 0,02 et son contraire avec 0,98. Les deux chemins qui mènent à T ont pour probabilités 0,0099 et 0,0198." xmlns="http://www.w3.org/2000/svg"><line x1="18" y1="110" x2="130" y2="55" stroke="var(--text-muted, #64748b)" stroke-width="1.7"/><line x1="18" y1="110" x2="130" y2="165" stroke="var(--text-muted, #64748b)" stroke-width="1.7"/><line x1="162" y1="50" x2="280" y2="25" stroke="var(--text-muted, #64748b)" stroke-width="1.7"/><line x1="162" y1="56" x2="280" y2="82" stroke="var(--text-muted, #64748b)" stroke-width="1.7"/><line x1="162" y1="163" x2="280" y2="138" stroke="var(--text-muted, #64748b)" stroke-width="1.7"/><line x1="162" y1="169" x2="280" y2="195" stroke="var(--text-muted, #64748b)" stroke-width="1.7"/><text x="146" y="60" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">M</text><text x="146" y="172" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">M</text><line x1="139" y1="157" x2="153" y2="157" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="295" y="31" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">T</text><text x="295" y="88" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">T</text><line x1="288" y1="73" x2="302" y2="73" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="295" y="144" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">T</text><text x="295" y="201" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">T</text><line x1="288" y1="186" x2="302" y2="186" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="62" y="72" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,01</text><text x="62" y="158" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,99</text><text x="218" y="28" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,99</text><text x="218" y="88" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,01</text><text x="218" y="140" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,02</text><text x="218" y="201" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">0,98</text><text x="318" y="31" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">0,0099</text><text x="318" y="144" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">0,0198</text></svg>

:::definition Indépendance
• $A$ et $B$ sont **indépendants** si $P(A \cap B) = P(A)P(B)$.
• Des événements sont **mutuellement indépendants** si, pour toute sous-famille finie, la probabilité de l'intersection est le produit des probabilités.
:::

Si $P(B) > 0$, l'indépendance signifie que $P(A \mid B) = P(A)$ : savoir que $B$ est réalisé ne change rien pour $A$.

:::contre-exemple Deux à deux ne suffit pas
On lance deux fois une pièce équilibrée. Soit $A$ : « pile au premier lancer », $B$ : « pile au second » et $C$ : « deux résultats identiques ». Chacun a pour probabilité $\frac{1}{2}$, et chaque intersection de deux a pour probabilité $\frac{1}{4}$ : ils sont indépendants deux à deux. Mais $P(A \cap B \cap C) = \frac{1}{4} \neq \frac{1}{8}$.
:::

:::question Deux événements disjoints, de probabilités non nulles, peuvent-ils être indépendants ?
Non : $P(A \cap B) = 0$, alors que $P(A)P(B) > 0$. Disjoints et indépendants sont deux notions très différentes. Ici, si $A$ est réalisé, on sait que $B$ ne l'est pas.
:::`
      },
      {
        title: r`3. Variable aléatoire discrète et espérance`,
        content: r`:::definition
$X : \Omega \to \mathbb{R}$ est une **variable aléatoire discrète** si l'ensemble $X(\Omega)$ de ses valeurs est fini ou dénombrable, et si $\{X = x\}$ est un événement pour tout $x$. Sa **loi** est la donnée des probabilités $P(X = x)$, dont la somme vaut $1$.
:::

L'espérance est la moyenne des valeurs, pondérées par leurs probabilités. Si les valeurs sont en nombre infini, c'est la somme d'une série.

:::definition Espérance
$X$ **admet une espérance** si $\sum_{x} |x|\, P(X = x)$ est finie. On pose alors
$$E(X) = \sum_{x \in X(\Omega)} x\, P(X = x).$$
:::

La convergence **absolue** est exigée pour que le résultat ne dépende pas de l'ordre dans lequel on range les valeurs (L2-SER).

:::contre-exemple Une variable sans espérance
On pose $P(X = k) = \frac{1}{k(k+1)}$ pour $k \ge 1$. C'est une loi, car $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$ et la somme vaut $1$. Mais $\sum k\,P(X = k) = \sum \frac{1}{k+1}$ diverge : $X$ n'a pas d'espérance.
:::

:::theoreme Théorème de transfert
$g(X)$ admet une espérance si et seulement si $\sum_x |g(x)|\, P(X = x)$ est finie. Alors
$$E(g(X)) = \sum_x g(x)\, P(X = x).$$
:::

On n'a donc pas besoin de calculer la loi de $g(X)$.

:::exemple
$X$ est uniforme sur $\{-1, 0, 1\}$. Alors $E(X) = 0$ et $E(X^2) = \frac{1}{3}(1 + 0 + 1) = \frac{2}{3}$.
:::

:::propriete
• Si $X \ge 0$, alors $E(X) \ge 0$. Si $X \le Y$, alors $E(X) \le E(Y)$.
• **Indicatrice.** Soit $\mathbf{1}_A$ la variable qui vaut $1$ si $A$ est réalisé et $0$ sinon. Alors $E(\mathbf{1}_A) = P(A)$.
• Si $X$ est à valeurs dans $\mathbb{N}$ et admet une espérance, $E(X) = \sum_{k=0}^{+\infty} P(X > k)$.
:::

:::question Un jeu a une espérance de gain nulle. Est-on sûr de ne rien perdre ni gagner ?
Non. L'espérance est une moyenne sur un grand nombre de parties. À chaque partie, on peut gagner ou perdre beaucoup : c'est la variance qui mesure ces écarts.
:::`
      },
      {
        title: r`4. Deux variables à la fois : la loi conjointe`,
        content: r`:::definition Loi conjointe, lois marginales, lois conditionnelles
Soient $X$ et $Y$ deux variables discrètes.
• La **loi conjointe** du couple $(X, Y)$ est la donnée des $P(X = x, Y = y)$, probabilités que $X = x$ **et** $Y = y$.
• Les **lois marginales** sont les lois de $X$ et de $Y$.
• La **loi conditionnelle** de $Y$ sachant $X = x$ est la donnée des $P(Y = y \mid X = x)$.
:::

:::propriete Retrouver une loi marginale
$P(X = x) = \sum_y P(X = x, Y = y)$. Dans un tableau, on additionne sur la ligne ou sur la colonne.
:::

:::definition Variables indépendantes
$X$ et $Y$ sont **indépendantes** si, pour tous $x$ et $y$,
$$\begin{aligned} &P(X = x, Y = y) \\ &\quad = P(X = x)\,P(Y = y). \end{aligned}$$
Des variables $X_1, \dots, X_n$ sont (mutuellement) indépendantes si, pour tout choix des $x_i$, les événements $\{X_i = x_i\}$ sont mutuellement indépendants.
:::

:::exemple Avec ou sans remise
Une urne contient $2$ boules rouges et $3$ noires. On en tire deux, l'une après l'autre. $X$ vaut $1$ si la première est rouge et $0$ sinon ; $Y$ fait de même pour la seconde.

**Avec remise :**

| | $Y = 0$ | $Y = 1$ | Total |
|:---|:---:|:---:|:---:|
| $X = 0$ | $\frac{9}{25}$ | $\frac{6}{25}$ | $\frac{3}{5}$ |
| $X = 1$ | $\frac{6}{25}$ | $\frac{4}{25}$ | $\frac{2}{5}$ |

**Sans remise :**

| | $Y = 0$ | $Y = 1$ | Total |
|:---|:---:|:---:|:---:|
| $X = 0$ | $\frac{3}{10}$ | $\frac{3}{10}$ | $\frac{3}{5}$ |
| $X = 1$ | $\frac{3}{10}$ | $\frac{1}{10}$ | $\frac{2}{5}$ |

Dans les deux cas, $P(Y = 1) = \frac{2}{5}$ : les lois marginales sont les mêmes. Mais $X$ et $Y$ sont indépendantes seulement **avec remise**.
:::

:::attention
Les lois marginales ne suffisent pas pour connaître la loi conjointe. L'exemple précédent le montre.
:::

:::propriete Loi d'une somme
Si $X$ et $Y$ sont à valeurs dans $\mathbb{N}$, $P(X + Y = n) = \sum_{k=0}^{n} P(X = k, Y = n - k)$. Si elles sont **indépendantes**, c'est $\sum_{k=0}^{n} P(X = k)\,P(Y = n - k)$.
:::

:::propriete Conséquences de l'indépendance
Si $X$ et $Y$ sont indépendantes, alors $P(X \in A, Y \in B) = P(X \in A)\,P(Y \in B)$ pour toutes parties $A$, $B$ de $\mathbb{R}$, et $f(X)$ et $g(Y)$ sont indépendantes pour toutes fonctions $f$ et $g$.
:::

Le théorème de transfert vaut aussi pour un couple : si la famille est sommable, $E(g(X, Y)) = \sum_{x, y} g(x, y)\, P(X = x, Y = y)$.

:::question Dans le tirage sans remise, quelle est la loi de $Y$ sachant $X = 1$ ?
On divise la ligne $X = 1$ par son total $\frac{2}{5}$ : $P(Y = 1 \mid X = 1) = \frac{1}{10} \div \frac{2}{5} = \frac{1}{4}$ et $P(Y = 0 \mid X = 1) = \frac{3}{4}$. C'est logique : il reste $1$ rouge sur $4$ boules.
:::`
      },
      {
        title: r`5. Somme de deux variables : espérance, variance, covariance`,
        content: r`:::theoreme
Si $X$ et $Y$ admettent une espérance et si $\lambda \in \mathbb{R}$, alors $X + \lambda Y$ admet une espérance et
$$E(X + \lambda Y) = E(X) + \lambda E(Y).$$
Aucune hypothèse d'indépendance n'est nécessaire.
:::

:::demonstration
$E(\lambda Y) = \lambda E(Y)$ est immédiat. On traite $X + Y$, et on note $p_{x,y} = P(X = x, Y = y)$.
1. Les lois marginales donnent $\sum_y p_{x,y} = P(X = x)$ et $\sum_x p_{x,y} = P(Y = y)$.
2. **Sommabilité.** Les termes sont positifs, on peut donc les grouper comme on veut :
$$\begin{aligned} \sum_{x, y} |x + y|\, p_{x,y} &\le \sum_x |x| \sum_y p_{x,y} \\ &\quad + \sum_y |y| \sum_x p_{x,y}. \end{aligned}$$
Le membre de droite est $\sum_x |x|P(X = x) + \sum_y |y|P(Y = y)$, qui est fini.
3. **Calcul.** La famille est sommable : on peut aussi grouper sans les valeurs absolues. Le même calcul donne $E(X + Y) = E(X) + E(Y)$.
:::

Cette propriété est très puissante quand on écrit une variable de comptage comme une **somme d'indicatrices**.

:::exemple
On lance $n$ fois un dé. Le nombre de six est $N = \mathbf{1}_{A_1} + \dots + \mathbf{1}_{A_n}$, où $A_i$ est « six au $i$-ième lancer ». Donc $E(N) = P(A_1) + \dots + P(A_n) = \frac{n}{6}$, sans utiliser la loi binomiale.
:::

**Variance et covariance.** On passe de la moyenne aux écarts à la moyenne.

:::definition Variance
Si $E(X^2)$ est finie, la **variance** de $X$ est la moyenne des carrés des écarts à l'espérance :
$$\begin{aligned} V(X) &= E\left[(X - E(X))^2\right] \\ &= E(X^2) - E(X)^2. \end{aligned}$$
L'**écart-type** est $\sigma(X) = \sqrt{V(X)}$.
:::

La seconde formule, plus simple à calculer, s'obtient en développant le carré. On a aussi $V(aX + b) = a^2V(X)$ : ajouter une constante ne change pas la dispersion.

:::definition Covariance
Si $E(X^2)$ et $E(Y^2)$ sont finies,
$$\text{Cov}(X, Y) = E(XY) - E(X) E(Y).$$
Elle est positive si $X$ et $Y$ ont tendance à être grandes en même temps, négative dans le cas contraire.
:::

:::theoreme Variance d'une somme
Si $E(X^2)$ et $E(Y^2)$ sont finies, alors $V(X + Y)$ vaut
$$V(X) + V(Y) + 2\,\text{Cov}(X, Y).$$
Si $X$ et $Y$ sont **indépendantes**, alors $E(XY) = E(X)E(Y)$, donc $\text{Cov}(X, Y) = 0$ et $V(X + Y) = V(X) + V(Y)$.
:::

:::demonstration
**Première formule.** On développe $E\left[(X + Y)^2\right] - (E(X) + E(Y))^2$.

**Cas indépendant.**
1. $\sum_{x,y} |xy|\, P(X = x)P(Y = y) = \sum_x |x|P(X = x) \times \sum_y |y|P(Y = y)$, qui est fini. Donc $XY$ admet une espérance.
2. Le même calcul sans valeurs absolues donne $E(XY) = E(X)E(Y)$.
:::

Pour $n$ variables indépendantes deux à deux, $V(X_1 + \dots + X_n) = V(X_1) + \dots + V(X_n)$.

:::exemple
Dans le tirage **sans remise** de la partie 4 : $E(XY) = P(X = 1, Y = 1) = \frac{1}{10}$ et $E(X)E(Y) = \frac{4}{25}$. Donc $\text{Cov}(X, Y) = \frac{1}{10} - \frac{4}{25} = -\frac{3}{50}$. Elle est négative : tirer une rouge en premier diminue la chance d'en tirer une ensuite.
:::

:::contre-exemple Covariance nulle sans indépendance
$X$ est uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$. Alors $E(XY) = E(X^3) = 0$ et $E(X) = 0$, donc $\text{Cov}(X, Y) = 0$. Pourtant, $Y$ dépend de $X$ : $P(X = 0, Y = 1) = 0$, alors que $P(X = 0)P(Y = 1) = \frac{2}{9}$.
:::

:::question A-t-on toujours $E(XY) = E(X)E(Y)$ ?
Non. Avec $Y = X$ et $X$ uniforme sur $\{-1, 1\}$ : $E(X^2) = 1$, alors que $E(X)^2 = 0$. L'égalité est vraie si $X$ et $Y$ sont **indépendantes**.
:::

:::question Deux variables indépendantes ont pour variances $4$ et $9$. Quelle est la variance de $X - Y$ ?
$V(X - Y) = V(X) + V(-Y) = 4 + (-1)^2 \times 9 = 13$. Les variances s'**ajoutent**, même pour une différence.
:::`
      },
      {
        title: r`6. Les lois usuelles`,
        content: r`Pour choisir une loi, on se demande ce que la variable **compte**.

| Loi | Ce qu'elle décrit |
|:---|:---|
| Uniforme sur $\{1, \dots, n\}$ | $n$ valeurs équiprobables |
| Bernoulli $\mathcal{B}(p)$ | $1$ en cas de succès, $0$ sinon |
| Binomiale $\mathcal{B}(n, p)$ | nombre de succès en $n$ essais indépendants |
| Hypergéométrique $\mathcal{H}(N, n, p)$ | nombre de succès en $n$ tirages **sans remise** |
| Géométrique $\mathcal{G}(p)$ | rang du premier succès |
| Poisson $\mathcal{P}(\lambda)$ | nombre d'événements rares |

Voici les formules. Pour la loi hypergéométrique, la population contient $N$ éléments, dont $Np$ sont des succès, et $q = 1 - p$.

| Loi | $P(X = k)$ | $E(X)$ | $V(X)$ |
|:---|:---:|:---:|:---:|
| Uniforme | $\frac{1}{n}$, $1 \le k \le n$ | $\frac{n+1}{2}$ | $\frac{n^2 - 1}{12}$ |
| $\mathcal{B}(p)$ | $p$ si $k = 1$, $q$ si $k = 0$ | $p$ | $pq$ |
| $\mathcal{B}(n, p)$ | $\binom{n}{k}p^kq^{n-k}$, $0 \le k \le n$ | $np$ | $npq$ |
| $\mathcal{H}(N, n, p)$ | $\frac{\binom{Np}{k}\binom{Nq}{n-k}}{\binom{N}{n}}$ | $np$ | $npq\,\frac{N-n}{N-1}$ |
| $\mathcal{G}(p)$ | $q^{k-1}p$, $k \ge 1$ | $\frac{1}{p}$ | $\frac{q}{p^2}$ |
| $\mathcal{P}(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$, $k \ge 0$ | $\lambda$ | $\lambda$ |

:::attention Deux conventions pour la loi géométrique
Ici, $X$ est le **rang** du premier succès : $X \ge 1$ et $E(X) = \frac{1}{p}$. D'autres cours comptent les **échecs avant** le premier succès : la variable est alors $X - 1$, à valeurs dans $\mathbb{N}$, d'espérance $\frac{q}{p}$. Il faut toujours lire la définition.
:::

:::demonstration Binomiale et hypergéométrique
On écrit $X = X_1 + \dots + X_n$, où $X_i$ vaut $1$ si le $i$-ième tirage est un succès. Avec ou sans remise, $P(X_i = 1) = p$.
1. **Espérance.** Dans les deux cas, $E(X) = np$ par linéarité.
2. **Avec remise.** Les $X_i$ sont indépendantes, donc $V(X) = n \times pq$.
3. **Sans remise.** $E(X_iX_j) = p \times \frac{Np - 1}{N - 1}$ pour $i \neq j$, donc $\text{Cov}(X_i, X_j) = p\left(\frac{Np - 1}{N - 1} - p\right) = -\frac{pq}{N - 1}$.
4. On ajoute les $n(n - 1)$ covariances : $V(X) = npq - n(n-1)\frac{pq}{N-1} = npq\,\frac{N - n}{N - 1}$.
:::

:::exemple Loi hypergéométrique
On tire $5$ cartes d'un jeu de $32$. Le nombre d'as suit la loi $\mathcal{H}\left(32, 5, \frac{1}{8}\right)$. La probabilité d'avoir exactement $2$ as est
$$\frac{\binom{4}{2}\binom{28}{3}}{\binom{32}{5}} = \frac{6 \times 3\,276}{201\,376} \approx 0{,}098.$$
:::

Si $N$ est très grand devant $n$, tirer avec ou sans remise change peu de chose : $\frac{N - n}{N - 1}$ est proche de $1$, et on peut remplacer la loi hypergéométrique par la loi binomiale.

:::propriete Absence de mémoire
Si $X$ suit la loi $\mathcal{G}(p)$, alors $P(X > n + k \mid X > n) = P(X > k)$.
:::

En effet, $P(X > k) = q^k$ (les $k$ premiers essais sont des échecs), et $\frac{q^{n+k}}{q^n} = q^k$. On en déduit aussi l'espérance : $E(X) = \sum_{k=0}^{+\infty} P(X > k) = \sum_{k=0}^{+\infty} q^k = \frac{1}{1 - q} = \frac{1}{p}$. Après $10$ échecs, un succès n'est pas « plus proche » qu'au début.

:::question Pour un dé équilibré, combien de lancers faut-il en moyenne pour obtenir le premier six ?
Le rang du premier six suit la loi $\mathcal{G}\left(\frac{1}{6}\right)$, d'espérance $\frac{1}{1/6} = 6$ lancers.
:::`
      },
      {
        title: r`7. La loi de Poisson, limite de la loi binomiale`,
        content: r`On répète un grand nombre d'essais, avec une faible probabilité de succès à chaque fois. Le calcul exact est lourd, mais une limite simple existe.

:::theoreme
Soit $X_n$ de loi $\mathcal{B}(n, p_n)$, avec $np_n \to \lambda > 0$. Alors, pour tout $k \in \mathbb{N}$,
$$P(X_n = k) \longrightarrow e^{-\lambda}\frac{\lambda^k}{k!}.$$
:::

:::demonstration
On fixe $k$ et on écrit $P(X_n = k)$ comme un produit de trois facteurs.
1. $\binom{n}{k} \sim \frac{n^k}{k!}$, donc $\binom{n}{k}p_n^k \sim \frac{(np_n)^k}{k!} \to \frac{\lambda^k}{k!}$.
2. $(1 - p_n)^n = e^{n\ln(1 - p_n)}$, et $n\ln(1 - p_n) \sim -np_n \to -\lambda$, car $p_n \to 0$. Donc $(1 - p_n)^n \to e^{-\lambda}$.
3. $(1 - p_n)^{-k} \to 1$.
:::

:::definition Convergence en loi
Soient $X_n$ et $X$ à valeurs dans $\mathbb{N}$. On dit que $(X_n)$ **converge en loi** vers $X$ si $P(X_n = k) \to P(X = k)$ pour tout $k \in \mathbb{N}$.
:::

La définition générale, qui utilise les fonctions de répartition, est donnée en L3-PRC.

<svg class="geo-svg-figure" viewBox="0 0 390 212" width="390" height="212" style="width:100%; max-width:390px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en barres comparant la loi binomiale de paramètres 20 et 0,1 à la loi de Poisson de paramètre 2, pour k de 0 à 7. Les barres des deux lois ont presque la même hauteur : par exemple 0,285 et 0,271 pour k = 2." xmlns="http://www.w3.org/2000/svg"><rect x="38" y="119.3" width="13" height="65.7" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="53" y="111.9" width="13" height="73.1" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="52" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><rect x="80" y="39.1" width="13" height="145.9" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="95" y="38.8" width="13" height="146.2" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="94" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><rect x="122" y="31" width="13" height="154" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="137" y="38.8" width="13" height="146.2" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="136" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><rect x="164" y="82.3" width="13" height="102.7" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="179" y="87.6" width="13" height="97.4" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="178" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><rect x="206" y="136.5" width="13" height="48.5" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="221" y="136.3" width="13" height="48.7" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="220" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><rect x="248" y="167.8" width="13" height="17.2" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="263" y="165.5" width="13" height="19.5" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="262" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><rect x="290" y="180.2" width="13" height="4.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="305" y="178.5" width="13" height="6.5" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="304" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">6</text><rect x="332" y="183.9" width="13" height="1.1" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="347" y="183.1" width="13" height="1.9" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="346" y="203" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">7</text><line x1="28" y1="185" x2="385" y2="185" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><rect x="215" y="24" width="13" height="13" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.75" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><text x="235" y="36" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="start">binomiale (20 ; 0,1)</text><rect x="215" y="48" width="13" height="13" fill="var(--fig-orange, #b45309)" fill-opacity="0.75" stroke="var(--fig-orange, #b45309)" stroke-width="1"/><text x="235" y="60" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="start">Poisson (2)</text><text x="20" y="82" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">0,2</text><line x1="32" y1="77" x2="38" y2="77" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/></svg>

:::exemple
Une machine produit $2\,\%$ de pièces défectueuses. Sur $100$ pièces, leur nombre suit $\mathcal{B}(100 ; 0{,}02)$, que l'on approche par $\mathcal{P}(2)$. La probabilité d'en avoir au moins $3$ est environ $1 - e^{-2}\left(1 + 2 + 2\right) \approx 0{,}323$. Le calcul exact donne aussi $0{,}323$.
:::

:::propriete Somme de lois de Poisson
Si $X$ et $Y$ sont **indépendantes**, de lois $\mathcal{P}(\lambda)$ et $\mathcal{P}(\mu)$, alors $X + Y$ suit la loi $\mathcal{P}(\lambda + \mu)$.
:::

:::demonstration
Avec la loi d'une somme (partie 4), $P(X + Y = n)$ est égale à
$$\begin{aligned} &\sum_{k=0}^{n} e^{-\lambda}\frac{\lambda^k}{k!}\, e^{-\mu}\frac{\mu^{n-k}}{(n-k)!} \\ &\quad = \frac{e^{-(\lambda + \mu)}}{n!} \sum_{k=0}^{n} \binom{n}{k}\lambda^k\mu^{n-k}. \end{aligned}$$
La dernière somme vaut $(\lambda + \mu)^n$, d'après la formule du binôme.
:::

:::question Un standard reçoit en moyenne $3$ appels par heure, selon une loi de Poisson. Quelle est la probabilité de n'en recevoir aucun pendant une heure ?
$P(X = 0) = e^{-3}\frac{3^0}{0!} = e^{-3} \approx 0{,}05$.
:::`
      },
      {
        title: r`8. Inégalités et loi des grands nombres`,
        content: r`Même sans connaître la loi de $X$, l'espérance et la variance suffisent pour majorer la probabilité d'un grand écart.

:::theoreme Inégalité de Markov
Si $X \ge 0$ admet une espérance et si $a > 0$, alors $P(X \ge a) \le \dfrac{E(X)}{a}$.
:::

:::theoreme Inégalité de Bienaymé-Tchebychev
Si $E(X^2)$ est finie et si $\varepsilon > 0$, alors
$$P\big(|X - E(X)| \ge \varepsilon\big) \le \frac{V(X)}{\varepsilon^2}.$$
:::

:::demonstration
1. **Markov.** On a $a\,\mathbf{1}_{\{X \ge a\}} \le X$ : si $X \ge a$, c'est $a \le X$ ; sinon, c'est $0 \le X$. On prend l'espérance : $a\,P(X \ge a) \le E(X)$.
2. **Bienaymé-Tchebychev.** L'événement $|X - E(X)| \ge \varepsilon$ s'écrit aussi $(X - E(X))^2 \ge \varepsilon^2$. On applique Markov à la variable positive $(X - E(X))^2$, d'espérance $V(X)$, avec $a = \varepsilon^2$.
:::

:::exemple
On lance $100$ fois une pièce équilibrée. Le nombre de piles suit $\mathcal{B}\left(100, \frac{1}{2}\right)$, de variance $25$. Donc $P(|X - 50| \ge 10) \le \frac{25}{100} = 0{,}25$.
:::

On peut comparer cette majoration à la valeur exacte :` + py(`from math import comb

total = sum(comb(100, k) for k in range(101) if abs(k - 50) >= 10)
print(total / 2 ** 100)`) + r`Le résultat est environ $0{,}057$. L'inégalité est vraie, mais peu précise : c'est le prix à payer pour qu'elle soit valable avec **toutes** les lois.

:::theoreme Loi faible des grands nombres
Soient $X_1, X_2, \dots$ des variables indépendantes, de même loi, d'espérance $m$ et de variance $\sigma^2$. On note $M_n = \frac{X_1 + \dots + X_n}{n}$. Pour tout $\varepsilon > 0$,
$$P\big(|M_n - m| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \longrightarrow 0.$$
:::

:::demonstration
$E(M_n) = m$ par linéarité, et $V(M_n) = \frac{1}{n^2} \times n\sigma^2 = \frac{\sigma^2}{n}$ par indépendance. On applique l'inégalité de Bienaymé-Tchebychev à $M_n$.
:::

La moyenne observée se rapproche donc de l'espérance. C'est ce qui justifie d'estimer une probabilité par une fréquence.

:::question Après $10$ faces de suite, la loi des grands nombres rend-elle « pile » plus probable au lancer suivant ?
Non. Les lancers sont indépendants : la probabilité reste $\frac{1}{2}$. La fréquence se rapproche de $\frac{1}{2}$ parce que ces $10$ lancers pèsent de moins en moins dans le total, pas parce que la pièce « compense ».
:::`
      },
      {
        title: r`9. Fonctions génératrices`,
        content: r`:::idee
On range toutes les probabilités $P(X = k)$ dans une seule fonction. Des opérations simples sur cette fonction donnent alors l'espérance, la variance et la loi d'une somme.
:::

:::definition
Soit $X$ à valeurs dans $\mathbb{N}$. Sa **fonction génératrice** est
$$G_X(t) = E(t^X) = \sum_{k=0}^{+\infty} P(X = k) t^k.$$
:::

Elle est définie au moins sur $[-1 ; 1]$ : pour $|t| \le 1$, $|P(X = k)\,t^k| \le P(X = k)$, terme d'une série convergente. De plus, $G_X(1) = 1$.

| Loi | $G_X(t)$ |
|:---|:---|
| $\mathcal{B}(p)$ | $1 - p + pt$ |
| $\mathcal{B}(n, p)$ | $(1 - p + pt)^n$ |
| $\mathcal{G}(p)$ | $\frac{pt}{1 - (1-p)t}$, pour $\lvert t \rvert < \frac{1}{1 - p}$ |
| $\mathcal{P}(\lambda)$ | $e^{\lambda(t - 1)}$ |

:::theoreme Ce que contient $G_X$ (admis)
• **La loi** : $P(X = k) = \frac{G_X^{(k)}(0)}{k!}$. Deux variables de même fonction génératrice ont donc la même loi.
• **L'espérance** : $X$ admet une espérance si et seulement si $G_X$ est dérivable en $1$, et alors $E(X) = G_X'(1)$.
• **La variance** : si $G_X$ est deux fois dérivable en $1$, $V(X) = G_X''(1) + G_X'(1) - G_X'(1)^2$.
:::

:::remarque Pourquoi « admis » ?
Il faut dériver terme à terme une série de fonctions : c'est la théorie des séries entières, faite en L3-SER. Quand la formule de $G_X$ est valable au-delà de $1$, comme dans le tableau, la dérivée en $1$ est une dérivée ordinaire. Sinon, on prend la dérivée à gauche.
:::

:::theoreme Somme de variables indépendantes
Si $X$ et $Y$ sont **indépendantes**, alors $G_{X+Y}(t) = G_X(t) \times G_Y(t)$.
:::

:::demonstration
$t^{X+Y} = t^X \times t^Y$. Comme $X$ et $Y$ sont indépendantes, $t^X$ et $t^Y$ le sont aussi, donc $E(t^Xt^Y) = E(t^X)E(t^Y)$.
:::

:::exemple
• Une variable $\mathcal{B}(n, p)$ est une somme de $n$ variables de Bernoulli indépendantes : on retrouve $(1 - p + pt)^n$.
• Pour deux lois de Poisson indépendantes, $e^{\lambda(t-1)}e^{\mu(t-1)} = e^{(\lambda + \mu)(t-1)}$ : on retrouve la loi $\mathcal{P}(\lambda + \mu)$, sans calculer de somme.
:::

:::question La fonction génératrice de $X$ est $G_X(t) = \frac{1}{4} + \frac{1}{2}t + \frac{1}{4}t^2$. Quelle est la loi de $X$ ?
On lit les coefficients : $P(X = 0) = \frac{1}{4}$, $P(X = 1) = \frac{1}{2}$ et $P(X = 2) = \frac{1}{4}$. Comme $G_X(t) = \left(\frac{1}{2} + \frac{1}{2}t\right)^2$, c'est la loi $\mathcal{B}\left(2, \frac{1}{2}\right)$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Appliquer la formule de Bayes',
        example: r`Une maladie touche $1\,\%$ d'une population. Un test est positif chez $99\,\%$ des malades et chez $2\,\%$ des non-malades. Une personne a un test positif. Quelle est la probabilité qu'elle soit malade ?`,
        steps: [
          r`**Nommer les événements.** $M$ : « être malade », $T$ : « avoir un test positif ». $P(M) = 0{,}01$, $P(T \mid M) = 0{,}99$, $P(T \mid \overline{M}) = 0{,}02$. On cherche $P(M \mid T)$.`,
          r`**Probabilités totales.** $P(T) = 0{,}99 \times 0{,}01 + 0{,}02 \times 0{,}99 = 0{,}0099 + 0{,}0198 = 0{,}0297$.`,
          r`**Bayes.** $P(M \mid T) = \frac{0{,}0099}{0{,}0297} = \frac{1}{3}$.`,
          r`**Contrôle et interprétation.** Sur $10\,000$ personnes, $100$ sont malades et $99$ d'entre elles ont un test positif. Parmi les $9\,900$ autres, $198$ ont aussi un test positif. Donc $\frac{99}{99 + 198} = \frac{1}{3}$ : la maladie est rare, et les faux positifs sont plus nombreux que les vrais.`
        ]
      },
      {
        title: 'Méthode : Exploiter une loi conjointe',
        example: r`On lance trois fois une pièce équilibrée. $X$ est le nombre de piles aux lancers $1$ et $2$, $Y$ le nombre de piles aux lancers $2$ et $3$. Calculer $\text{Cov}(X, Y)$. Les variables sont-elles indépendantes ?`,
        steps: [
          r`**Loi conjointe.** On répartit les $8$ résultats équiprobables. $P(X = 1, Y = 1) = \frac{2}{8}$ (pile-face-pile et face-pile-face). Les cas $(0, 0)$, $(0, 1)$, $(1, 0)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ ont pour probabilité $\frac{1}{8}$. Les cas $(0, 2)$ et $(2, 0)$ sont impossibles.`,
          r`**Contrôle.** $\frac{2}{8} + 6 \times \frac{1}{8} = 1$.`,
          r`**Lois marginales.** $P(X = 0) = \frac{1}{8} + \frac{1}{8} = \frac{1}{4}$, $P(X = 1) = \frac{1}{2}$, $P(X = 2) = \frac{1}{4}$, et la même loi pour $Y$. Donc $E(X) = E(Y) = 1$.`,
          r`**Covariance.** $E(XY) = 1 \times \frac{2}{8} + 2 \times \frac{1}{8} + 2 \times \frac{1}{8} + 4 \times \frac{1}{8} = \frac{5}{4}$, donc $\text{Cov}(X, Y) = \frac{5}{4} - 1 = \frac{1}{4}$.`,
          r`**Conclusion.** La covariance n'est pas nulle : $X$ et $Y$ ne sont pas indépendantes. C'est normal, elles ont le lancer $2$ en commun. On le voit aussi avec $P(X = 0, Y = 2) = 0 \neq \frac{1}{16}$.`
        ]
      },
      {
        title: 'Méthode : Décomposer une variable en indicatrices',
        example: r`On range au hasard $10$ objets distincts dans $5$ tiroirs. Combien de tiroirs restent vides en moyenne ?`,
        steps: [
          r`**Pourquoi décomposer ?** La loi du nombre $N$ de tiroirs vides est compliquée, mais on ne demande que son espérance.`,
          r`**Écrire $N$ comme une somme.** $N = \mathbf{1}_{V_1} + \dots + \mathbf{1}_{V_5}$, où $V_i$ est l'événement « le tiroir $i$ est vide ».`,
          r`**Calculer une probabilité.** Chaque objet évite le tiroir $i$ avec la probabilité $\frac{4}{5}$, et les objets sont indépendants : $P(V_i) = \left(\frac{4}{5}\right)^{10}$.`,
          r`**Linéarité.** $E(N) = 5 \times \left(\frac{4}{5}\right)^{10} \approx 0{,}54$.`,
          r`**À retenir.** Les événements $V_i$ ne sont pas indépendants (tous les tiroirs ne peuvent pas être vides). Cela ne gêne pas : la linéarité est toujours vraie.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une loi usuelle',
        example: r`Un lot de $50$ pièces contient $4$ pièces défectueuses. On en contrôle $5$. Quelle est la probabilité de n'en trouver aucune défectueuse ?`,
        steps: [
          r`**Que compte-t-on ?** Le nombre $X$ de pièces défectueuses parmi $5$ : c'est un nombre de succès dans un nombre fixé de tirages.`,
          r`**Avec ou sans remise ?** On contrôle $5$ pièces **différentes** : c'est sans remise. $X$ suit la loi hypergéométrique $\mathcal{H}(50, 5, p)$ avec $p = \frac{4}{50} = 0{,}08$.`,
          r`**Calculer.** $P(X = 0) = \frac{\binom{4}{0}\binom{46}{5}}{\binom{50}{5}} = \frac{1\,370\,754}{2\,118\,760} \approx 0{,}647$.`,
          r`**Contrôle.** Avec remise, on aurait $0{,}92^5 \approx 0{,}659$ : c'est proche, car on tire peu de pièces par rapport au lot.`,
          r`**Pour choisir vite.** Nombre d'essais fixé : binomiale (avec remise) ou hypergéométrique (sans remise). On attend un premier succès : géométrique. Beaucoup d'essais, succès rares : Poisson.`
        ]
      },
      {
        title: 'Méthode : Espérance et variance par la fonction génératrice',
        example: r`Calculer l'espérance et la variance de $X$ de loi $\mathcal{P}(\lambda)$.`,
        steps: [
          r`**Fonction génératrice.** $G_X(t) = \sum_{k=0}^{+\infty} e^{-\lambda}\frac{(\lambda t)^k}{k!} = e^{-\lambda}e^{\lambda t} = e^{\lambda(t - 1)}$, pour tout $t \in \mathbb{R}$.`,
          r`**Espérance.** $G_X'(t) = \lambda e^{\lambda(t-1)}$, donc $E(X) = G_X'(1) = \lambda$.`,
          r`**Variance.** $G_X''(t) = \lambda^2e^{\lambda(t-1)}$, donc $V(X) = G_X''(1) + G_X'(1) - G_X'(1)^2 = \lambda^2 + \lambda - \lambda^2 = \lambda$.`,
          r`**Contrôle.** $G_X(1) = e^0 = 1$ : c'est toujours vrai, et cela permet de repérer une erreur de calcul.`
        ]
      },
      {
        title: 'Méthode : Choisir la taille d\'un échantillon',
        example: r`On veut estimer une proportion inconnue $p$ par la fréquence $F_n$ observée sur $n$ personnes. Combien de personnes suffisent pour que l'erreur soit inférieure à $0{,}05$ avec une probabilité d'au moins $0{,}95$ ?`,
        steps: [
          r`**Modéliser.** $nF_n$ suit $\mathcal{B}(n, p)$, donc $E(F_n) = p$ et $V(F_n) = \frac{p(1-p)}{n}$.`,
          r`**Majorer la variance.** $p$ est inconnu, mais $p(1 - p) \le \frac{1}{4}$ pour tout $p \in [0 ; 1]$. Donc $V(F_n) \le \frac{1}{4n}$.`,
          r`**Bienaymé-Tchebychev.** $P(|F_n - p| \ge 0{,}05) \le \frac{1}{4n \times 0{,}05^2} = \frac{100}{n}$.`,
          r`**Résoudre.** On veut $\frac{100}{n} \le 0{,}05$, c'est-à-dire $n \ge 2\,000$.`,
          r`**Conclusion.** $2\,000$ personnes suffisent. Cette valeur est prudente : le théorème central limite (L3-PRC) montre qu'environ $400$ suffisent en pratique.`
        ]
      }
    ],
    traps: [
      r`Calculer une espérance sans vérifier la convergence absolue : la loi $P(X = k) = \frac{1}{k(k+1)}$ n'a pas d'espérance.`,
      r`Écrire $V(X + Y) = V(X) + V(Y)$ sans indépendance (ou covariance nulle).`,
      r`Conclure que deux variables sont indépendantes parce que leur covariance est nulle : c'est faux pour $X$ uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$.`,
      r`Confondre indépendance deux à deux et indépendance mutuelle.`,
      r`Confondre $P(A \mid B)$ et $P(B \mid A)$ : pour le test de dépistage, l'une vaut $0{,}99$ et l'autre $\frac{1}{3}$.`,
      r`Confondre événements disjoints et événements indépendants.`,
      r`Utiliser la loi binomiale pour des tirages **sans remise** dans une petite population : c'est la loi hypergéométrique.`,
      r`Oublier de préciser la convention de la loi géométrique : rang du premier succès (espérance $\frac{1}{p}$) ou nombre d'échecs avant lui (espérance $\frac{1-p}{p}$).`
    ],
    recap: [
      r`Une probabilité vérifie $P(\Omega) = 1$ et la $\sigma$-additivité sur les événements deux à deux disjoints.`,
      r`Probabilités totales : $P(A) = \sum_n P(A \mid B_n)P(B_n)$. Bayes : $P(B_k \mid A) = \frac{P(A \mid B_k)P(B_k)}{P(A)}$.`,
      r`$E(X) = \sum_x x\,P(X = x)$ si la série converge absolument ; $E(g(X)) = \sum_x g(x)P(X = x)$.`,
      r`Loi marginale : $P(X = x) = \sum_y P(X = x, Y = y)$. Indépendance : la loi conjointe est le produit des lois marginales.`,
      r`$E(X + Y) = E(X) + E(Y)$ **toujours** (si les espérances existent) ; $E(XY) = E(X)E(Y)$ si $X$ et $Y$ sont indépendantes.`,
      r`$V(X + Y) = V(X) + V(Y) + 2\,\text{Cov}(X, Y)$.`,
      r`Tirages avec remise : loi binomiale. Sans remise : loi hypergéométrique, de même espérance $np$, mais de variance plus petite.`,
      r`$P(|X - E(X)| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.`,
      r`$G_X(t) = E(t^X)$ : $E(X) = G_X'(1)$, et $G_{X+Y} = G_XG_Y$ si $X$ et $Y$ sont indépendantes.`
    ],
    flashcards: [
      { q: r`Énoncer la formule des probabilités totales.`, a: r`Si $(B_n)$ est un système complet d'événements de probabilités non nulles : $P(A) = \sum_n P(A \mid B_n)P(B_n)$.` },
      { q: r`Énoncer la formule de Bayes.`, a: r`$P(B_k \mid A) = \frac{P(A \mid B_k)P(B_k)}{\sum_n P(A \mid B_n)P(B_n)}$, pour $P(A) > 0$.` },
      { q: r`La linéarité de l'espérance nécessite-t-elle l'indépendance ?`, a: r`Non : $E(X + Y) = E(X) + E(Y)$ dès que $X$ et $Y$ admettent une espérance.` },
      { q: r`Énoncer l'inégalité de Bienaymé-Tchebychev et dire comment on la démontre.`, a: r`$P(|X - E(X)| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$ ; on applique l'inégalité de Markov à $(X - E(X))^2$ avec $a = \varepsilon^2$.` },
      { q: r`Quelle loi discrète est sans mémoire ?`, a: r`La loi géométrique : $P(X > n + k \mid X > n) = P(X > k)$.` },
      { q: r`Quand deux variables discrètes $X$ et $Y$ sont-elles indépendantes ?`, a: r`Si $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ pour tous $x \in X(\Omega)$ et $y \in Y(\Omega)$.` },
      { q: r`Comment obtient-on la fonction génératrice d'une somme de variables indépendantes ?`, a: r`C'est le produit des fonctions génératrices : $G_{X+Y} = G_XG_Y$.` },
      { q: r`Comment retrouve-t-on la loi de $X$ à partir de la loi conjointe de $(X, Y)$ ?`, a: r`On additionne sur toutes les valeurs de $Y$ : $P(X = x) = \sum_y P(X = x, Y = y)$.` },
      { q: r`Quelle loi compte les succès dans $n$ tirages sans remise parmi $N$ éléments, dont $Np$ succès ?`, a: r`La loi hypergéométrique : $P(X = k) = \frac{\binom{Np}{k}\binom{N - Np}{n - k}}{\binom{N}{n}}$, d'espérance $np$.` },
      { q: r`Quelle est la limite de $P(X_n = k)$ si $X_n$ suit $\mathcal{B}(n, p_n)$ avec $np_n \to \lambda$ ?`, a: r`$e^{-\lambda}\frac{\lambda^k}{k!}$ : la loi binomiale se rapproche de la loi de Poisson $\mathcal{P}(\lambda)$.` }
    ]
  };
})();
