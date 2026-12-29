/**
 * Agrégation, chapitre 21 : convergences de variables aléatoires, théorèmes limites et estimation.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-21';
  /** Bloc de code Python (l'accent grave ne peut pas figurer dans un String.raw) */
  const py = (...lines) => ['', '', '```python', ...lines, '```', ''].join('\n');

  const COURSE = {
    title: 'AG-21 : Convergences de variables aléatoires, théorèmes limites et estimation',
    domain: 'Probabilités et méthodes numériques',
    scope: 'both',
    intro: r`La moyenne d'un grand nombre d'observations se rapproche de l'espérance : c'est la **loi des grands nombres**. L'écart, de l'ordre de $\frac{\sigma}{\sqrt n}$, a presque la même forme quelle que soit la loi de départ : c'est le **théorème central limite**. Ces deux théorèmes fondent les sondages, la méthode de Monte-Carlo et l'estimation.

**La difficulté du chapitre** est de choisir le bon mode de convergence et d'énoncer les hypothèses exactes. Chaque implication est accompagnée du contre-exemple qui montre que sa réciproque est fausse.`,
    prerequis: [
      { id: 'agreg-20', pour: r`lois, indépendance, lemmes de Borel-Cantelli` },
      { id: 'L3-PRC', pour: r`lois à densité et premier contact avec le théorème central limite` },
      { id: 'agreg-17', pour: r`convergences monotone et dominée` },
      { id: 'agreg-10', pour: r`formule de Stirling, développements asymptotiques` }
    ],
    objectives: [
      r`Définir et comparer les convergences presque sûre, en probabilité, dans $L^p$ et en loi, avec des contre-exemples.`,
      r`Connaître les hypothèses exactes de la loi forte des grands nombres et du théorème central limite.`,
      r`Démontrer le théorème central limite à partir du théorème de Lévy (externe).`,
      r`Comparer des estimateurs : biais, risque quadratique, convergence.`,
      r`Construire un intervalle de confiance, exact ou asymptotique, et l'interpréter correctement.`
    ],
    keyPoints: [
      {
        title: '1. Quatre modes de convergence',
        content: r`Soit $X$ et $(X_n)_{n \geq 1}$ des variables réelles. Pour les trois premiers modes, elles sont définies sur un **même** espace probabilisé.

:::definition Modes de convergence
• **Presque sûre** : $\mathbb{P}\big(\{\omega : X_n(\omega) \to X(\omega)\}\big) = 1$.
• **En probabilité** : pour tout $\varepsilon > 0$, $\mathbb{P}(|X_n - X| \geq \varepsilon) \to 0$.
• **Dans $L^p$** ($p \geq 1$) : $\mathbb{E}(|X_n|^p)$ et $\mathbb{E}(|X|^p)$ sont finies et $\mathbb{E}(|X_n - X|^p) \to 0$. Pour $p = 2$, on parle de convergence en moyenne quadratique. (Mode hors du programme interne.)
• **En loi** : $F_{X_n}(x) \to F_X(x)$ en tout point $x$ où $F_X$ est **continue**.
:::

:::exemple Une même suite, quatre modes
Soit $X_n = \frac{Z}{n}$ avec $Z$ de loi $\mathcal{N}(0, 1)$. Pour chaque $\omega$, $X_n(\omega) \to 0$ : convergence presque sûre. $\mathbb{E}(X_n^2) = \frac{1}{n^2} \to 0$ : convergence dans $L^2$. Les deux autres en résultent.
:::

La convergence en loi ne porte que sur les **lois** : les variables peuvent vivre sur des espaces différents, et la limite n'est unique qu'en loi.

:::propriete Opérations
• Les trois premières convergences sont conservées par combinaison linéaire. La convergence en loi ne l'est pas.
• Si $g$ est continue sur $\mathbb{R}$, les convergences presque sûre, en probabilité et en loi passent de $X_n \to X$ à $g(X_n) \to g(X)$. Ce n'est pas vrai de la convergence dans $L^p$.
:::

:::contre-exemple La somme et la convergence en loi
Soit $Z$ de loi $\mathcal{N}(0, 1)$, $X_n = Z$ et $Y_n = -Z$. Les deux suites convergent en loi vers $Z$, car $-Z$ a la même loi que $Z$. Pourtant $X_n + Y_n = 0$ ne converge pas en loi vers $2Z$.
:::`
      },
      {
        title: '2. Implications, contre-exemples et réciproques partielles',
        content: r`:::theoreme Implications
$$\text{presque sûre} \Rightarrow \text{en probabilité} \Rightarrow \text{en loi}, \qquad L^q \Rightarrow L^p \Rightarrow \text{en probabilité} \quad (q \geq p \geq 1).$$
**Aucune autre implication n'est vraie en général.**
:::

<svg class="geo-svg-figure" viewBox="0 0 475 205" width="475" height="205" style="width:100%; max-width:475px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Schéma des implications : presque sûre entraîne en probabilité, qui entraîne en loi ; L puissance q entraîne L puissance p, qui entraîne en probabilité. En tirets, deux réciproques partielles : sous-suite presque sûre, et limite constante." xmlns="http://www.w3.org/2000/svg"><defs><marker id="a21-t" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker><marker id="a21-o" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-orange, #b45309)"/></marker></defs><rect x="10" y="40" width="120" height="34" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="70" y="62" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">presque sûre</text><rect x="190" y="95" width="130" height="34" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="255" y="117" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">en probabilité</text><rect x="385" y="95" width="80" height="34" rx="4" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.08" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="425" y="117" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">en loi</text><rect x="10" y="150" width="50" height="34" rx="4" fill="var(--fig-vert, #047857)" fill-opacity="0.08" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="35" y="172" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">L<tspan dy="-6" font-size="11">q</tspan></text><rect x="95" y="150" width="50" height="34" rx="4" fill="var(--fig-vert, #047857)" fill-opacity="0.08" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="120" y="172" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">L<tspan dy="-6" font-size="11">p</tspan></text><line x1="130" y1="64" x2="192" y2="93" stroke="var(--text-main, #0f172a)" stroke-width="2" marker-end="url(#a21-t)"/><line x1="60" y1="167" x2="93" y2="167" stroke="var(--text-main, #0f172a)" stroke-width="2" marker-end="url(#a21-t)"/><line x1="145" y1="162" x2="192" y2="131" stroke="var(--text-main, #0f172a)" stroke-width="2" marker-end="url(#a21-t)"/><line x1="320" y1="112" x2="383" y2="112" stroke="var(--text-main, #0f172a)" stroke-width="2" marker-end="url(#a21-t)"/><path d="M250,93 L250,20 L74,20 L74,37" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="5 4" marker-end="url(#a21-o)"/><text x="262" y="42" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-orange, #b45309)">pour une</text><text x="262" y="59" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-orange, #b45309)">sous-suite</text><path d="M425,131 L425,190 L255,190 L255,132" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="5 4" marker-end="url(#a21-o)"/><text x="340" y="183" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-orange, #b45309)" text-anchor="middle">si la limite est constante</text></svg>

:::contre-exemple Trois exemples à connaître
Avec $U$ uniforme sur $[0 ; 1]$ :
• *en probabilité et dans $L^p$, mais pas presque sûrement* : les indicatrices des intervalles $\big[\frac{j}{2^k} ; \frac{j+1}{2^k}\big]$ évaluées en $U$, énumérées par $k$ croissant puis $j$ croissant ;
• *presque sûrement, mais pas dans $L^1$* : $X_n = n\mathbf{1}_{U < 1/n}$ tend vers $0$ presque sûrement, et $\mathbb{E}(X_n) = 1$ ;
• *en loi, mais pas en probabilité* : $X$ uniforme sur $\{-1 ; 1\}$ et $X_n = -X$ pour tout $n$.
:::

:::propriete Réciproques partielles
• Si $X_n \to c$ en loi, avec $c$ **constante**, alors $X_n \to c$ en probabilité.
• Si $X_n \to X$ en probabilité, une **sous-suite** converge presque sûrement vers $X$.
• Si $X_n \to X$ en probabilité et si $|X_n| \leq Y$ avec $Y \in L^p$, alors $X_n \to X$ dans $L^p$.
:::

:::methode Démontrer une convergence presque sûre
Si $\sum_n \mathbb{P}(|X_n - X| \geq \varepsilon) < +\infty$ pour tout $\varepsilon > 0$, alors $X_n \to X$ presque sûrement : c'est le premier lemme de Borel-Cantelli, appliqué avec $\varepsilon = \frac{1}{j}$, $j \in \mathbb{N}^*$.

Si les $X_n$ sont **indépendantes** et si la limite est une constante $c$, cette condition est aussi nécessaire (second lemme).
:::

:::question Les $X_n$ sont indépendantes, $X_n$ suit $\mathcal{B}\big(\frac{1}{n^2}\big)$. Y a-t-il convergence presque sûre vers $0$ ?
Oui : pour $\varepsilon \in ]0 ; 1]$, $\mathbb{P}(X_n \geq \varepsilon) = \frac{1}{n^2}$, terme général d'une série convergente. Avec $\mathcal{B}\big(\frac1n\big)$, la réponse serait non.
:::`
      },
      {
        title: '3. Inégalités',
        content: r`:::theoreme Inégalités à connaître
• **Markov** : si $X \geq 0$ et $a > 0$, $\mathbb{P}(X \geq a) \leq \dfrac{\mathbb{E}(X)}{a}$, car $a\mathbf{1}_{X \geq a} \leq X$.
• **Bienaymé-Tchebychev** : si $X$ est de carré intégrable et $\varepsilon > 0$, $\mathbb{P}(|X - \mathbb{E}(X)| \geq \varepsilon) \leq \dfrac{\operatorname{Var}(X)}{\varepsilon^2}$.
• **Jensen** : si $\varphi$ est convexe sur un intervalle $I$ contenant les valeurs de $X$, et si $X$ et $\varphi(X)$ sont intégrables, $\varphi(\mathbb{E}(X)) \leq \mathbb{E}(\varphi(X))$.
• **Cauchy-Schwarz** : $\mathbb{E}(|XY|)^2 \leq \mathbb{E}(X^2)\mathbb{E}(Y^2)$.
:::

L'inégalité de Jensen donne $\mathbb{E}(|X|^p)^{1/p} \leq \mathbb{E}(|X|^q)^{1/q}$ pour $1 \leq p \leq q$ : c'est l'implication $L^q \Rightarrow L^p$ de la partie 2.

:::theoreme Inégalité de Hoeffding
Si $X_1, \dots, X_n$ sont **indépendantes**, avec $a_i \leq X_i \leq b_i$, et $S_n = \sum X_i$, alors pour $t > 0$
$$\mathbb{P}(|S_n - \mathbb{E}(S_n)| \geq t) \leq 2\exp\Big(-\frac{2t^2}{\sum_i(b_i - a_i)^2}\Big).$$
:::

:::demonstration : les étapes
1. On applique l'inégalité de Markov à $e^{\lambda(S_n - \mathbb{E}(S_n))}$, avec $\lambda > 0$. L'indépendance transforme l'espérance en un produit.
2. On majore chaque facteur : si $Y$ est centrée à valeurs dans $[a ; b]$, alors $\mathbb{E}(e^{\lambda Y}) \leq e^{\lambda^2(b-a)^2/8}$ (convexité de l'exponentielle).
3. On obtient $\mathbb{P}(S_n - \mathbb{E}(S_n) \geq t) \leq \exp\big(-\lambda t + \frac{\lambda^2}{8}\sum_i(b_i - a_i)^2\big)$, minimal pour $\lambda = \frac{4t}{\sum_i(b_i - a_i)^2}$.
4. On fait de même avec $-S_n$, d'où le facteur $2$.
:::

:::exemple Comparer les deux majorations
On lance $1000$ fois une pièce équilibrée. La probabilité que la fréquence des « pile » s'écarte de $0{,}5$ d'au moins $0{,}05$ est majorée par $\frac{1/4}{1000 \times 0{,}0025} = 0{,}1$ (Bienaymé-Tchebychev), et par $2e^{-2 \times 1000 \times 0{,}0025} = 2e^{-5} \approx 0{,}013$ (Hoeffding).
:::

Pour des variables bornées, la décroissance exponentielle de Hoeffding l'emporte largement, quand $n$ grandit, sur celle en $\frac{1}{n}$ de Bienaymé-Tchebychev.`
      },
      {
        title: '4. Lois des grands nombres',
        content: r`On note $\overline{X}_n = \frac{1}{n}(X_1 + \dots + X_n)$.

:::theoreme Loi faible
Si les $X_i$ sont deux à deux non corrélées, de même espérance $m$ et de variances majorées par $C$, alors $\overline{X}_n \to m$ dans $L^2$, donc en probabilité, avec $\mathbb{P}(|\overline{X}_n - m| \geq \varepsilon) \leq \dfrac{C}{n\varepsilon^2}$.
:::

:::theoreme Loi forte (Kolmogorov)
Soit $(X_n)$ une suite de variables **indépendantes et de même loi**.
• Si $X_1$ est **intégrable**, alors $\overline{X}_n \to \mathbb{E}(X_1)$ presque sûrement, et aussi dans $L^1$.
• Réciproquement, si $(\overline{X}_n)$ converge presque sûrement vers une limite finie, alors $X_1$ est intégrable.
:::

Aucune hypothèse de variance n'est nécessaire. Le cas $L^2$ se démontre simplement (premier développement) ; le cas général se traite par troncature.

:::exemple Deux applications
• **Interprétation fréquentiste** : la fréquence de réalisation d'un événement dans des épreuves indépendantes tend presque sûrement vers sa probabilité.
• **Méthode de Monte-Carlo** : si $U_1, U_2, \dots$ sont indépendantes uniformes sur $[0 ; 1]^d$ et $f \in L^1([0 ; 1]^d)$, alors $\frac{1}{n}\sum_{i \leq n}f(U_i) \to \int f$ presque sûrement. Si $f \in L^2$, l'écart type de l'erreur est $\frac{\sigma(f)}{\sqrt{n}}$, quelle que soit la dimension.
:::

:::contre-exemple Loi de Cauchy
$X_1$ n'est pas intégrable, et $\overline{X}_n$ suit la loi de Cauchy pour tout $n$ : aucune convergence vers une constante.
:::`
      },
      {
        title: '5. Convergence en loi : caractérisations et approximations',
        content: r`:::theoreme Caractérisations
Sont équivalents :
• $X_n \to X$ en loi ;
• $\mathbb{E}(h(X_n)) \to \mathbb{E}(h(X))$ pour toute fonction $h$ continue bornée (on peut se limiter aux fonctions lipschitziennes bornées) ;
• $\mathbb{P}(a < X_n \leq b) \to \mathbb{P}(a < X \leq b)$ pour tous $a < b$ points de continuité de $F_X$.
:::

:::contre-exemple Pourquoi exclure les points de discontinuité
Si $X_n = \frac{1}{n}$, alors $X_n \to 0$ en loi. Pourtant $F_{X_n}(0) = 0$ ne tend pas vers $F_0(0) = 1$.
:::

:::propriete Cas particuliers
• Si toutes les variables sont à valeurs dans $\mathbb{N}$, la convergence en loi équivaut à $\mathbb{P}(X_n = k) \to \mathbb{P}(X = k)$ pour tout $k$.
• Si $X_n$ a pour densité $f_n$ et si $f_n \to f$ presque partout, où $f$ est une densité, alors la convergence en loi a lieu (lemme de Scheffé). La réciproque est fausse.
• Si $F_X$ est continue, la convergence de $F_{X_n}$ vers $F_X$ est uniforme sur $\mathbb{R}$.
:::

:::theoreme Deux approximations de la loi binomiale
• **Poisson** : si $np_n \to \lambda$, alors $\mathcal{B}(n, p_n) \to \mathcal{P}(\lambda)$ en loi. Usage courant : $n$ grand, $p$ petit.
• **Moivre-Laplace** : si $S_n \sim \mathcal{B}(n, p)$ avec $p \in ]0 ; 1[$ fixé, alors $\dfrac{S_n - np}{\sqrt{np(1-p)}} \to \mathcal{N}(0, 1)$ en loi. Usage courant : $np$ et $n(1-p)$ assez grands.
:::

:::question $X_n$ est uniforme sur $\big\{\frac1n, \frac2n, \dots, 1\big\}$. Converge-t-elle en loi ?
Oui, vers la loi uniforme sur $[0 ; 1]$ : pour $h$ continue bornée, $\mathbb{E}(h(X_n)) = \frac1n\sum_{k=1}^nh\big(\frac kn\big)$ est une somme de Riemann, qui tend vers $\int_0^1h$. La limite a une densité, alors que chaque $X_n$ est discrète.
:::`
      },
      {
        title: '6. Théorème central limite',
        content: r`:::theoreme Théorème central limite
Soit $(X_n)$ une suite de variables **indépendantes, de même loi, de carré intégrable**, d'espérance $m$ et de variance $\sigma^2 > 0$, et $S_n = X_1 + \dots + X_n$. Alors
$$\sqrt{n}\,\frac{\overline{X}_n - m}{\sigma} \xrightarrow[n \to +\infty]{\text{loi}} \mathcal{N}(0, 1),$$
c'est-à-dire, pour $a < b$ : $\displaystyle\mathbb{P}\Big(a \leq \frac{S_n - nm}{\sigma\sqrt{n}} \leq b\Big) \to \int_a^b\frac{e^{-x^2/2}}{\sqrt{2\pi}}\,dx$.
:::

:::idee
La loi forte donne la limite. Le théorème central limite donne l'ordre de grandeur de l'écart, $\frac{\sigma}{\sqrt{n}}$, et la forme universelle de sa distribution.
:::

:::attention
La convergence n'a **pas** lieu en probabilité (voir le vrai ou faux).
:::

:::methode Correction de continuité
Pour une loi à valeurs entières, on améliore l'approximation en écrivant $\mathbb{P}(S_n \leq k) \approx \Phi\Big(\dfrac{k + 0{,}5 - nm}{\sigma\sqrt{n}}\Big)$, où $\Phi$ est la fonction de répartition de $\mathcal{N}(0, 1)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 215" width="400" height="215" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Diagramme en barres de la loi binomiale de paramètres 20 et 0,5, et courbe de la densité normale de moyenne 10 et de variance 5. Les barres jusqu'à 8 sont foncées : l'aire sous la courbe se prend jusqu'à 8,5." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="190" x2="380" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M40.5,190 L40.5,189.1 L61.5,189.1 L61.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.45" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M61.5,190 L61.5,186.1 L82.5,186.1 L82.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.45" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M82.5,190 L82.5,177.4 L103.5,177.4 L103.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.45" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M103.5,190 L103.5,158.6 L124.5,158.6 L124.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.45" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M124.5,190 L124.5,127.2 L145.5,127.2 L145.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.45" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M145.5,190 L145.5,87.9 L166.5,87.9 L166.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.45" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M166.5,190 L166.5,53.8 L187.5,53.8 L187.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M187.5,190 L187.5,40.2 L208.5,40.2 L208.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M208.5,190 L208.5,53.8 L229.5,53.8 L229.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M229.5,190 L229.5,87.9 L250.5,87.9 L250.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M250.5,190 L250.5,127.2 L271.5,127.2 L271.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M271.5,190 L271.5,158.6 L292.5,158.6 L292.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M292.5,190 L292.5,177.4 L313.5,177.4 L313.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M313.5,190 L313.5,186.1 L334.5,186.1 L334.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M334.5,190 L334.5,189.1 L355.5,189.1 L355.5,190 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><path d="M36.3,189.6 L39.9,189.5 L43.5,189.3 L47.1,189.1 L50.7,188.9 L54.3,188.6 L57.9,188.2 L61.5,187.8 L65,187.2 L68.6,186.6 L72.2,185.8 L75.8,184.9 L79.4,183.7 L83,182.4 L86.6,180.9 L90.2,179.1 L93.8,177.1 L97.4,174.7 L101,172.1 L104.6,169 L108.2,165.7 L111.8,161.9 L115.4,157.8 L118.9,153.2 L122.5,148.3 L126.1,143 L129.7,137.3 L133.3,131.3 L136.9,124.9 L140.5,118.3 L144.1,111.5 L147.7,104.6 L151.3,97.5 L154.9,90.5 L158.5,83.6 L162.1,76.8 L165.7,70.4 L169.3,64.3 L172.8,58.6 L176.4,53.5 L180,49.1 L183.6,45.3 L187.2,42.3 L190.8,40.1 L194.4,38.8 L198,38.3 L201.6,38.8 L205.2,40.1 L208.8,42.3 L212.4,45.3 L216,49.1 L219.6,53.5 L223.2,58.6 L226.7,64.3 L230.3,70.4 L233.9,76.8 L237.5,83.6 L241.1,90.5 L244.7,97.5 L248.3,104.6 L251.9,111.5 L255.5,118.3 L259.1,124.9 L262.7,131.3 L266.3,137.3 L269.9,143 L273.5,148.3 L277.1,153.2 L280.6,157.8 L284.2,161.9 L287.8,165.7 L291.4,169 L295,172.1 L298.6,174.7 L302.2,177.1 L305.8,179.1 L309.4,180.9 L313,182.4 L316.6,183.7 L320.2,184.9 L323.8,185.8 L327.4,186.6 L331,187.2 L334.5,187.8 L338.1,188.2 L341.7,188.6 L345.3,188.9 L348.9,189.1 L352.5,189.3 L356.1,189.5 L359.7,189.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><line x1="166.5" y1="194" x2="166.5" y2="49.8" stroke="var(--fig-orange, #b45309)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="166.5" y="43.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle">8,5</text><text x="72" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><text x="114" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">6</text><text x="156" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">8</text><text x="198" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">10</text><text x="240" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">12</text><text x="282" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">14</text><text x="324" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">16</text></svg>

:::exemple Effet de la correction
Pour $S \sim \mathcal{B}(20, \frac12)$, d'espérance $10$ et de variance $5$ : $\mathbb{P}(S \leq 8) \approx 0{,}252$. Avec correction, $\Phi\big(\frac{8{,}5 - 10}{\sqrt5}\big) \approx 0{,}251$. Sans correction, $\Phi\big(\frac{8 - 10}{\sqrt5}\big) \approx 0{,}186$.
:::

:::exemple Une limite d'analyse
Si $S_n \sim \mathcal{P}(n)$, somme de $n$ variables $\mathcal{P}(1)$ indépendantes, alors $\mathbb{P}(S_n \leq n) \to \frac{1}{2}$, c'est-à-dire $\displaystyle e^{-n}\sum_{k=0}^n\frac{n^k}{k!} \to \frac{1}{2}$.
:::

:::remarque Vitesse
Si $\mathbb{E}(|X_1|^3) < +\infty$, l'erreur sur les fonctions de répartition est un $O\big(\frac{1}{\sqrt{n}}\big)$ uniforme (inégalité de Berry-Esseen, hors programme).
:::`
      },
      {
        title: '7. Théorème de Lévy, lemme de Slutsky, méthode delta',
        scope: 'externe',
        content: r`:::theoreme Théorème de Lévy
$X_n \to X$ en loi si et seulement si $\varphi_{X_n}(t) \to \varphi_X(t)$ pour tout $t \in \mathbb{R}$.

Mieux : si $(\varphi_{X_n})$ converge simplement vers une fonction $\varphi$ **continue en $0$**, alors $\varphi$ est la fonction caractéristique d'une variable $X$ et $X_n \to X$ en loi.
:::

:::contre-exemple La continuité en $0$ est indispensable
Pour $X_n \sim \mathcal{N}(0, n)$, $\varphi_{X_n}(t) = e^{-nt^2/2} \to \mathbf{1}_{\{0\}}(t)$, et il n'y a pas convergence en loi : la masse s'échappe à l'infini.
:::

:::theoreme Lemme de Slutsky
Si $X_n \to X$ en loi et $Y_n \to c$ en probabilité, avec $c$ **constante**, alors le couple $(X_n, Y_n)$ converge en loi vers $(X, c)$. En particulier $X_n + Y_n \to X + c$ et $X_nY_n \to cX$ en loi.
:::

:::theoreme Méthode delta
Si $\sqrt{n}(T_n - \theta) \to \mathcal{N}(0, \tau^2)$ en loi et si $g$ est dérivable en $\theta$, alors
$$\sqrt{n}\,(g(T_n) - g(\theta)) \xrightarrow{\text{loi}} \mathcal{N}(0, g'(\theta)^2\tau^2).$$
:::

:::demonstration de la méthode delta
1. On écrit $g(x) - g(\theta) = (x - \theta)\delta(x)$ avec $\delta$ continue en $\theta$ et $\delta(\theta) = g'(\theta)$.
2. D'après le lemme de Slutsky, $T_n - \theta = \frac{1}{\sqrt n} \times \sqrt n(T_n - \theta) \to 0$ en loi, donc en probabilité. Par continuité, $\delta(T_n) \to g'(\theta)$ en probabilité.
3. On applique le lemme de Slutsky au produit $\sqrt{n}(T_n - \theta) \times \delta(T_n)$.
:::

:::exemple Estimer le paramètre d'une loi exponentielle
Pour des variables $\mathcal{E}(\lambda)$, $\sqrt{n}\big(\overline{X}_n - \frac{1}{\lambda}\big) \to \mathcal{N}\big(0, \frac{1}{\lambda^2}\big)$. Avec $g(x) = \frac{1}{x}$, $g'\big(\frac1\lambda\big) = -\lambda^2$, donc $\sqrt{n}\big(\frac{1}{\overline{X}_n} - \lambda\big) \to \mathcal{N}(0, \lambda^2)$.
:::`
      },
      {
        title: '8. Estimation ponctuelle',
        content: r`:::definition Échantillon, estimateur
• Un **$n$-échantillon** est une famille $(X_1, \dots, X_n)$ de variables indépendantes de même loi, dépendant d'un paramètre inconnu $\theta$.
• Un **estimateur** de $g(\theta)$ est une variable $T_n = h_n(X_1, \dots, X_n)$, où $h_n$ **ne dépend pas de $\theta$**.
:::

:::definition Qualités d'un estimateur
• **Biais** : $b(T_n) = \mathbb{E}_\theta(T_n) - g(\theta)$. Sans biais : $b(T_n) = 0$ pour tout $\theta$. Asymptotiquement sans biais : $b(T_n) \to 0$.
• **Risque quadratique** : $R(T_n) = \mathbb{E}_\theta\big((T_n - g(\theta))^2\big)$. Il sert à comparer deux estimateurs.
• **Convergent** : $T_n \to g(\theta)$ en probabilité pour tout $\theta$ (fortement convergent : presque sûrement).
:::

:::propriete
$R(T_n) = b(T_n)^2 + \operatorname{Var}_\theta(T_n)$. Si $R(T_n) \to 0$, l'estimateur est convergent.
:::

:::exemple Moyenne empirique
$\overline{X}_n$ est un estimateur sans biais de $m$, de risque $\frac{\sigma^2}{n}$.
:::

:::exemple Variance empirique
$$\Sigma_n^2 = \frac{1}{n}\sum_{i=1}^n(X_i - \overline{X}_n)^2 = \frac{1}{n}\sum_{i=1}^nX_i^2 - \overline{X}_n^2, \qquad \mathbb{E}(\Sigma_n^2) = \frac{n-1}{n}\sigma^2.$$
L'estimateur corrigé $S_n^2 = \frac{n}{n-1}\Sigma_n^2$ est sans biais ($n \geq 2$). Les deux sont fortement convergents si $X_1 \in L^2$, par la loi forte appliquée à $(X_i^2)$ et à $(X_i)$.
:::

:::demonstration du biais de $\Sigma_n^2$
1. On peut supposer $m = 0$ : translater les $X_i$ ne change pas $\Sigma_n^2$.
2. Alors $\mathbb{E}\big(\frac1n\sum X_i^2\big) = \sigma^2$ et $\mathbb{E}(\overline{X}_n^2) = \operatorname{Var}(\overline{X}_n) = \frac{\sigma^2}{n}$.
3. Par différence, $\mathbb{E}(\Sigma_n^2) = \sigma^2 - \frac{\sigma^2}{n}$.
:::

:::contre-exemple Le biais ne passe pas à la racine
$S_n = \sqrt{S_n^2}$ n'est pas un estimateur sans biais de $\sigma$ : par l'inégalité de Jensen, $\mathbb{E}(S_n) \leq \sigma$, avec égalité seulement si $S_n$ est presque sûrement constante.
:::`
      },
      {
        title: '9. Intervalles de confiance',
        content: r`:::definition Intervalle de confiance
Un intervalle de confiance de niveau $1 - \alpha$ pour $\theta$ est un intervalle $[A_n ; B_n]$ dont les bornes sont des estimateurs, tel que $\mathbb{P}_\theta(A_n \leq \theta \leq B_n) \geq 1 - \alpha$ pour tout $\theta$.

Il est **asymptotique** si $\lim_n\mathbb{P}_\theta(A_n \leq \theta \leq B_n) = 1 - \alpha$ (on demande parfois $\geq$).
:::

:::attention Interprétation
C'est l'intervalle qui est aléatoire, pas $\theta$. Une fois calculé, $[0{,}47 ; 0{,}53]$ contient $\theta$ ou ne le contient pas. Le niveau de confiance porte sur la méthode, qui réussit dans une proportion au moins $1 - \alpha$ des cas.
:::

**Paramètre $p$ d'une loi de Bernoulli**, avec $\alpha = 5\,\%$ :

| Méthode | Demi-largeur | Nature |
|:---|:---|:---|
| Bienaymé-Tchebychev | $\frac{1}{2\sqrt{n\alpha}}$ | tout $n$ |
| Hoeffding | $\sqrt{\frac{\ln(2/\alpha)}{2n}}$ | tout $n$ |
| Théorème central limite | $1{,}96\sqrt{\frac{\overline{X}_n(1-\overline{X}_n)}{n}}$ | asymptotique |

Dans le troisième cas, on remplace $p(1-p)$ par son estimation : c'est licite par le lemme de Slutsky. On peut aussi l'éviter en majorant $p(1-p)$ par $\frac{1}{4}$, au prix d'un niveau asymptotique supérieur ou égal à $95\,\%$.

:::propriete Moyenne $m$ en général
Si $X_1 \in L^2$ et $\sigma > 0$, l'intervalle $\Big[\overline{X}_n - 1{,}96\frac{S_n}{\sqrt{n}} ; \overline{X}_n + 1{,}96\frac{S_n}{\sqrt{n}}\Big]$ est de niveau asymptotique $95\,\%$.
:::

:::question Combien de personnes interroger pour une demi-largeur de $1$ point à $95\,\%$, quelle que soit la proportion $p$ ?
Avec $p(1 - p) \leq \frac14$, il suffit de $1{,}96 \times \frac{1}{2\sqrt n} \leq 0{,}01$, soit $n \geq 98^2 = 9604$. Pour multiplier la précision par $10$, il faudrait multiplier la taille de l'échantillon par $100$.
:::`
      },
      {
        title: '10. Statistique descriptive et droite des moindres carrés',
        content: r`**Une variable.** Position : moyenne, médiane, quartiles, mode. Dispersion : étendue, écart interquartile, variance et écart type.

:::propriete
La moyenne minimise $a \mapsto \sum(x_i - a)^2$ et une médiane minimise $a \mapsto \sum|x_i - a|$. La médiane est peu sensible aux valeurs extrêmes.
:::

Dans un histogramme, c'est l'**aire** des rectangles qui est proportionnelle à l'effectif.

**Deux variables.** Pour un nuage $(x_i, y_i)_{1 \leq i \leq n}$ dont les $x_i$ ne sont pas tous égaux (ni les $y_i$, pour définir $\rho$), on note
$$s_x^2 = \frac{1}{n}\sum(x_i - \bar{x})^2, \qquad s_{xy} = \frac{1}{n}\sum(x_i - \bar{x})(y_i - \bar{y}), \qquad \rho = \frac{s_{xy}}{s_xs_y} \in [-1 ; 1].$$

:::theoreme Droite de régression de $y$ en $x$
La fonction $(a, b) \mapsto \sum(y_i - ax_i - b)^2$ admet un unique minimum, atteint pour
$$a = \frac{s_{xy}}{s_x^2}, \qquad b = \bar{y} - a\bar{x}.$$
Ce minimum vaut $n\,s_y^2(1 - \rho^2)$. La droite passe par le point moyen.
:::

:::demonstration
1. On cherche la distance de $y$ au plan de $\mathbb{R}^n$ engendré par $x$ et $\mathbf{1} = (1, \dots, 1)$. C'est un plan, car les $x_i$ ne sont pas tous égaux.
2. Le minimum est atteint en la projection orthogonale de $y$, unique. Une base orthogonale du plan est $(\mathbf{1}, x - \bar x\mathbf{1})$.
3. La projection est donc $\bar y\,\mathbf{1} + \dfrac{\langle y, x - \bar x\mathbf{1}\rangle}{\|x - \bar x\mathbf{1}\|^2}(x - \bar x\mathbf{1}) = \bar y\,\mathbf{1} + \dfrac{s_{xy}}{s_x^2}(x - \bar x\mathbf{1})$ : on lit $a$ et $b$.
4. Pythagore : le minimum vaut $n s_y^2 - n\dfrac{s_{xy}^2}{s_x^2} = n s_y^2(1 - \rho^2)$.
:::

:::exemple
Pour les points $(0 ; 1)$, $(1 ; 2)$, $(2 ; 2)$, $(3 ; 5)$ : $\bar x = 1{,}5$, $\bar y = 2{,}5$, $s_x^2 = 1{,}25$ et $s_{xy} = 1{,}5$. Donc $a = 1{,}2$ et $b = 0{,}7$.
:::

:::attention
La droite de régression de $x$ en $y$ est différente, sauf si $|\rho| = 1$. Une corrélation élevée ne prouve ni un lien affine (il faut regarder le nuage), ni un lien de causalité.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier une suite pour tous les modes de convergence',
        example: r`Les $X_n$ sont indépendantes, $\mathbb{P}(X_n = \sqrt{n}) = \dfrac{1}{n}$ et $\mathbb{P}(X_n = 0) = 1 - \dfrac{1}{n}$.`,
        steps: [
          r`**1. Deviner la limite** par la convergence en probabilité, la plus souple : pour $\varepsilon \in ]0 ; 1[$, $\mathbb{P}(|X_n| \geq \varepsilon) = \frac{1}{n} \to 0$. Donc $X_n \to 0$ en probabilité, et en loi. Toute limite dans un autre mode est nécessairement $0$.`,
          r`**2. Convergence dans $L^p$.** $\mathbb{E}(|X_n|^p) = n^{p/2 - 1}$, qui tend vers $0$ si et seulement si $p < 2$. Il y a convergence dans $L^1$, pas dans $L^2$ : $\mathbb{E}(X_n^2) = 1$.`,
          r`**3. Convergence presque sûre.** Les événements $\{X_n \neq 0\}$ sont indépendants et $\sum\frac{1}{n} = +\infty$. Par le second lemme de Borel-Cantelli, presque sûrement $X_n = \sqrt{n} \geq 1$ pour une infinité de $n$ : la suite ne converge pas vers $0$, et diverge presque sûrement.`,
          r`**4. Rôle de l'indépendance.** Avec les mêmes lois, mais $X_n = \sqrt{n}\,\mathbf{1}_{U < 1/n}$ pour une seule variable $U$ uniforme, il y a convergence presque sûre vers $0$. Les lois marginales ne décident donc pas de la convergence presque sûre.`
        ]
      },
      {
        title: 'Méthode : Construire et comparer des intervalles de confiance',
        example: r`Dans un échantillon de $n = 1000$ personnes tirées au hasard, $540$ répondent « oui ». Encadrer la proportion $p$ au niveau $95\,\%$.`,
        steps: [
          r`**1. Modèle.** $X_1, \dots, X_n$ indépendantes de loi $\mathcal{B}(p)$ (tirage avec remise, ou population très grande devant $1000$). $\overline{X}_n$ est sans biais, de variance $\frac{p(1-p)}{n} \leq \frac{1}{4n}$, et vaut ici $0{,}54$.`,
          r`**2. Bienaymé-Tchebychev.** $\mathbb{P}(|\overline{X}_n - p| \geq \varepsilon) \leq \frac{1}{4n\varepsilon^2} = 0{,}05$ pour $\varepsilon = \frac{1}{2\sqrt{50}} \approx 0{,}071$. Intervalle : $[0{,}469 ; 0{,}611]$.`,
          r`**3. Hoeffding.** $2e^{-2n\varepsilon^2} = 0{,}05$ pour $\varepsilon = \sqrt{\frac{\ln 40}{2000}} \approx 0{,}043$. Intervalle : $[0{,}497 ; 0{,}583]$.`,
          r`**4. Théorème central limite.** $\sqrt{n}\frac{\overline{X}_n - p}{\sqrt{\overline{X}_n(1 - \overline{X}_n)}} \to \mathcal{N}(0, 1)$ en loi (théorème central limite, loi des grands nombres et lemme de Slutsky). Demi-largeur : $1{,}96\sqrt{\frac{0{,}54 \times 0{,}46}{1000}} \approx 0{,}031$. Intervalle : $[0{,}509 ; 0{,}571]$.`,
          r`**5. Conclusion.** Seul le troisième intervalle exclut $\frac{1}{2}$. Il est plus court, mais son niveau n'est qu'asymptotique. Ici $n$ est grand et $p$ est loin de $0$ et $1$ : l'approximation est fiable. Il reste à discuter le modèle : non-réponses, sincérité, représentativité.`
        ]
      },
      {
        title: 'Méthode : Calculer une intégrale par Monte-Carlo et contrôler l\'erreur',
        example: r`$I = \displaystyle\int_0^1e^{-x^2}\,dx$, avec une réduction de variance.`,
        steps: [
          r`**1. Écrire $I$ comme une espérance.** $I = \mathbb{E}(f(U))$ avec $f(x) = e^{-x^2}$ et $U$ uniforme sur $[0 ; 1]$. La loi forte donne $\frac{1}{n}\sum f(U_i) \to I$ presque sûrement.`,
          r`**2. Estimer l'erreur sur le même échantillon.** Intervalle asymptotique à $95\,\%$ : moyenne $\pm 1{,}96\frac{S_n}{\sqrt{n}}$, où $S_n$ est l'écart type empirique des $f(U_i)$. Ici $\operatorname{Var}(f(U)) \approx 0{,}0404$ : pour une demi-largeur de $10^{-3}$, il faut $n \approx 1{,}6 \times 10^5$ tirages.`,
          r`**3. Variables antithétiques.** $U$ et $1 - U$ ont la même loi, donc $\mathbb{E}\big(\frac{f(U) + f(1-U)}{2}\big) = I$. Comme $f$ est monotone, $\operatorname{Cov}(f(U), f(1-U)) \leq 0$, donc la variance est au plus la moitié de celle de $f(U)$. Ici, à nombre égal d'évaluations de $f$, elle est divisée par $25$.` + py(
            'import numpy as np',
            'rng = np.random.default_rng(0)',
            'n = 100_000',
            'f = lambda x: np.exp(-x**2)',
            'u = rng.random(n)',
            'simple = f(u)                              # n évaluations de f',
            'v = u[:n // 2]',
            'antith = (f(v) + f(1 - v)) / 2             # n évaluations de f également',
            'for z in (simple, antith):',
            '    demi = 1.96 * z.std(ddof=1) / np.sqrt(z.size)',
            '    print(f"{z.mean():.5f} +/- {demi:.5f}")   # valeur exacte : 0.74682...'
          ),
          r`**4. Critique.** En dimension $1$, une formule de quadrature classique est bien plus efficace. L'intérêt de Monte-Carlo est sa vitesse en $\frac{1}{\sqrt{n}}$, indépendante de la dimension et de la régularité de $f$.`
        ]
      }
    ],
    developments: [
      {
        title: 'Loi forte des grands nombres dans L² et nombres normaux',
        lessons: agregLecons([262, 266], [231]),
        statement: r`1. Soit $(X_n)_{n \geq 1}$ des variables de carré intégrable, **deux à deux non corrélées** (par exemple deux à deux indépendantes), de même espérance $m$, avec $\operatorname{Var}(X_n) \leq C$ pour tout $n$. Alors $\frac{1}{n}(X_1 + \dots + X_n) \to m$ presque sûrement et dans $L^2$.
2. (Borel.) Presque tout réel $x \in [0 ; 1[$, au sens de la mesure de Lebesgue, est **simplement normal en toute base** : pour toute base $b \geq 2$ et tout chiffre $c \in \{0, \dots, b-1\}$, la fréquence de $c$ parmi les $n$ premiers chiffres de $x$ en base $b$ tend vers $\frac{1}{b}$.`,
        proof: r`:::idee
La convergence dans $L^2$ est assez rapide pour donner la convergence presque sûre le long des carrés $n = j^2$. Entre deux carrés consécutifs, la somme varie peu. Pour les nombres normaux, il suffit de voir que les chiffres d'un réel tiré au hasard sont des variables indépendantes.
:::

Quitte à remplacer $X_n$ par $X_n - m$, on suppose $m = 0$. Notons $S_n = X_1 + \dots + X_n$. Pour $k < n$, les variables étant deux à deux non corrélées,
$$\mathbb{E}\big((S_n - S_k)^2\big) = \operatorname{Var}(X_{k+1} + \dots + X_n) = \sum_{i=k+1}^n\operatorname{Var}(X_i) \leq C(n - k). \quad (1)$$

**Étape 1 : convergence dans $L^2$.** Avec $k = 0$, $\mathbb{E}\big(\big(\frac{S_n}{n}\big)^2\big) \leq \frac{C}{n} \to 0$.

**Étape 2 : convergence presque sûre le long des carrés.** D'après l'étape 1, $\sum_{j \geq 1}\mathbb{E}\big(\big(\frac{S_{j^2}}{j^2}\big)^2\big) \leq \sum_{j \geq 1}\frac{C}{j^2} < +\infty$. Par convergence monotone, la variable $\sum_j\big(\frac{S_{j^2}}{j^2}\big)^2$ est d'espérance finie, donc finie presque sûrement. Son terme général tend alors vers $0$ : $\frac{S_{j^2}}{j^2} \to 0$ presque sûrement.

**Étape 3 : contrôle entre deux carrés.** Pour $j \geq 1$, posons $D_j = \max_{j^2 \leq k < (j+1)^2}|S_k - S_{j^2}|$. Le maximum de quantités positives est majoré par leur somme, donc, avec $(1)$,
$$\mathbb{E}(D_j^2) \leq \sum_{k=j^2+1}^{j^2+2j}\mathbb{E}\big((S_k - S_{j^2})^2\big) \leq \sum_{i=1}^{2j}Ci = Cj(2j+1) \leq 3Cj^2.$$
Donc $\sum_j\mathbb{E}\big(\big(\frac{D_j}{j^2}\big)^2\big) \leq \sum_j\frac{3C}{j^2} < +\infty$, et comme à l'étape 2, $\frac{D_j}{j^2} \to 0$ presque sûrement.

**Étape 4 : conclusion du point 1.** Pour $n \geq 1$, soit $j = \lfloor\sqrt{n}\rfloor$, de sorte que $j^2 \leq n < (j+1)^2$. Alors
$$\Big|\frac{S_n}{n}\Big| \leq \frac{|S_{j^2}| + D_j}{n} \leq \frac{|S_{j^2}|}{j^2} + \frac{D_j}{j^2}.$$
Quand $n \to +\infty$, $j \to +\infty$ et le majorant tend vers $0$ sur l'intersection de deux événements presque sûrs.

**Étape 5 : nombres normaux (point 2).** Munissons $[0 ; 1[$ de la mesure de Lebesgue, qui est une probabilité, et soit $b \geq 2$. Pour $x \in [0 ; 1[$, notons $\varepsilon_k(x) = \lfloor b^kx\rfloor - b\lfloor b^{k-1}x\rfloor$ son $k$-ième chiffre en base $b$ (développement propre). Pour $c_1, \dots, c_n \in \{0, \dots, b-1\}$, l'événement $\{\varepsilon_1 = c_1, \dots, \varepsilon_n = c_n\}$ est l'intervalle $\Big[\sum_{k=1}^n\frac{c_k}{b^k} ; \sum_{k=1}^n\frac{c_k}{b^k} + \frac{1}{b^n}\Big[$, de probabilité $b^{-n}$. En sommant sur les autres chiffres, $\mathbb{P}(\varepsilon_k = c_k) = \frac{1}{b}$. La loi jointe est donc le produit des lois marginales : les $\varepsilon_k$ sont indépendantes, uniformes sur $\{0, \dots, b-1\}$.
Pour un chiffre $c$ fixé, les variables $\mathbf{1}_{\varepsilon_k = c}$ sont indépendantes, bornées, d'espérance $\frac{1}{b}$. Le point 1 donne un ensemble $N_{b,c}$ de mesure nulle hors duquel la fréquence de $c$ tend vers $\frac{1}{b}$. L'ensemble $\bigcup_{b \geq 2}\bigcup_{c=0}^{b-1}N_{b,c}$ est une réunion **dénombrable** d'ensembles négligeables : il est négligeable, et tout réel de son complémentaire convient. $\blacksquare$`,
        tips: [
          r`Dire où sert chaque hypothèse : la non-corrélation deux à deux suffit, l'identité des lois est inutile, la borne sur les variances sert aux étapes 1 à 3.`,
          r`Situer le résultat : la loi forte de Kolmogorov, pour des variables indépendantes de même loi, n'exige que l'intégrabilité. On s'y ramène en tronquant $X_n$ à $|X_n| \leq n$.`,
          r`Question fréquente : exhiber un nombre simplement normal en base $10$. Le nombre $0{,}123456789101112\dots$ convient, mais on ignore si $\sqrt{2}$ ou $\pi$ le sont.`
        ]
      },
      {
        title: 'Théorème central limite et intervalle de confiance asymptotique',
        scope: 'externe',
        lessons: agregLecons([218, 250, 262], []),
        statement: r`Soit $(X_n)$ une suite de variables indépendantes, de même loi, de carré intégrable, d'espérance $m$ et de variance $\sigma^2 > 0$. On note $\overline{X}_n$ la moyenne empirique et $\Sigma_n^2 = \frac{1}{n}\sum_{i=1}^nX_i^2 - \overline{X}_n^2$ la variance empirique.
1. $\sqrt{n}\,\dfrac{\overline{X}_n - m}{\sigma} \to \mathcal{N}(0, 1)$ en loi.
2. $\sqrt{n}\,\dfrac{\overline{X}_n - m}{\Sigma_n} \to \mathcal{N}(0, 1)$ en loi. Par conséquent, si $z$ vérifie $\mathbb{P}(|N| \leq z) = 1 - \alpha$ pour $N \sim \mathcal{N}(0, 1)$, l'intervalle $\Big[\overline{X}_n - \frac{z\Sigma_n}{\sqrt{n}} ; \overline{X}_n + \frac{z\Sigma_n}{\sqrt{n}}\Big]$ contient $m$ avec une probabilité qui tend vers $1 - \alpha$.`,
        proof: r`:::idee
On étudie la fonction caractéristique de la somme réduite : c'est une puissance $n$-ième, dont le développement limité en $0$ donne la limite $e^{-t^2/2}$. Le théorème de Lévy traduit ce résultat en convergence en loi. Enfin, remplacer $\sigma$ par son estimation ne change pas la limite.
:::

Posons $Y_i = \frac{X_i - m}{\sigma}$ : ces variables sont indépendantes, de même loi, centrées, de variance $1$. Soit $\varphi$ leur fonction caractéristique et $U_n = \frac{1}{\sqrt{n}}(Y_1 + \dots + Y_n) = \sqrt{n}\frac{\overline{X}_n - m}{\sigma}$.

**Étape 1 : développement de $\varphi$ en $0$.** Pour $u \in \mathbb{R}$, la formule de Taylor avec reste intégral, à l'ordre $2$ puis à l'ordre $1$, donne
$$\Big|e^{iu} - 1 - iu + \frac{u^2}{2}\Big| \leq \min\Big(\frac{|u|^3}{6}, u^2\Big),$$
la seconde borne provenant de $|e^{iu} - 1 - iu| \leq \frac{u^2}{2}$. En prenant $u = tY_1$ et l'espérance, avec $\mathbb{E}(Y_1) = 0$ et $\mathbb{E}(Y_1^2) = 1$ :
$$\Big|\varphi(t) - 1 + \frac{t^2}{2}\Big| \leq t^2\,\mathbb{E}\Big(\min\Big(\frac{|t||Y_1|^3}{6}, Y_1^2\Big)\Big).$$
La variable dans l'espérance tend vers $0$ quand $t \to 0$ et est dominée par $Y_1^2$, intégrable. Par convergence dominée, $\varphi(t) = 1 - \frac{t^2}{2} + o(t^2)$.

**Étape 2 : limite de $\varphi_{U_n}$ (point 1).** Par indépendance, $\varphi_{U_n}(t) = \varphi\big(\frac{t}{\sqrt{n}}\big)^n$. Pour $a, b \in \mathbb{C}$ de module au plus $1$,
$$|a^n - b^n| = \Big|(a - b)\sum_{k=0}^{n-1}a^kb^{n-1-k}\Big| \leq n|a - b|.$$
On l'applique, à $t$ fixé, à $a = \varphi\big(\frac{t}{\sqrt{n}}\big)$ et $b = e^{-t^2/(2n)}$. Comme $a = 1 - \frac{t^2}{2n} + o\big(\frac{1}{n}\big)$ et $b = 1 - \frac{t^2}{2n} + o\big(\frac{1}{n}\big)$,
$$\big|\varphi_{U_n}(t) - e^{-t^2/2}\big| \leq n \cdot o\Big(\frac{1}{n}\Big) \xrightarrow[n \to +\infty]{} 0.$$
Or $t \mapsto e^{-t^2/2}$ est la fonction caractéristique de $\mathcal{N}(0, 1)$. Le théorème de Lévy donne $U_n \to \mathcal{N}(0, 1)$ en loi.

**Étape 3 : remplacer $\sigma$ par $\Sigma_n$ (point 2).** Les variables $X_i$ et $X_i^2$ sont intégrables : par la loi forte des grands nombres, $\Sigma_n^2 \to \mathbb{E}(X_1^2) - m^2 = \sigma^2$ presque sûrement. Posons $V_n = \frac{\sigma}{\Sigma_n}$ si $\Sigma_n > 0$, et $V_n = 1$ sinon. Alors $V_n \to 1$ presque sûrement, donc en probabilité, et la variable étudiée est $U_nV_n$, sauf sur l'événement $\{\Sigma_n = 0\}$, dont la probabilité tend vers $0$.
Soit $h : \mathbb{R} \to \mathbb{R}$ lipschitzienne de rapport $L$, avec $|h| \leq 1$. Pour $A > 0$ et $\eta > 0$, en distinguant selon que $|U_n| \leq A$ et $|V_n - 1| \leq \eta$, ou non,
$$|\mathbb{E}(h(U_nV_n)) - \mathbb{E}(h(U_n))| \leq LA\eta + 2\,\mathbb{P}(|U_n| > A) + 2\,\mathbb{P}(|V_n - 1| > \eta).$$
Quand $n \to +\infty$, $\mathbb{P}(|U_n| > A) \to \mathbb{P}(|N| > A)$ d'après l'étape 2, et le dernier terme tend vers $0$. La limite supérieure du membre de gauche est donc au plus $LA\eta + 2\,\mathbb{P}(|N| > A)$ ; on fait tendre $\eta$ vers $0$, puis $A$ vers $+\infty$ : elle est nulle. Comme $\mathbb{E}(h(U_n)) \to \mathbb{E}(h(N))$, on obtient $\mathbb{E}(h(U_nV_n)) \to \mathbb{E}(h(N))$ pour toute $h$ lipschitzienne bornée, ce qui caractérise la convergence en loi.

**Étape 4 : intervalle.** $m$ appartient à l'intervalle si et seulement si $|\sqrt{n}(\overline{X}_n - m)| \leq z\Sigma_n$. La fonction de répartition de $\mathcal{N}(0, 1)$ étant continue, la probabilité de cet événement tend vers $\mathbb{P}(|N| \leq z) = 1 - \alpha$. $\blacksquare$`,
        tips: [
          r`Éviter d'écrire $\ln\varphi$ : $\varphi$ est à valeurs complexes. L'inégalité $|a^n - b^n| \leq n|a - b|$ règle la question proprement.`,
          r`Citer précisément le théorème de Lévy : c'est lui qui fait passer des fonctions caractéristiques à la convergence en loi.`,
          r`Si le temps manque, énoncer le lemme de Slutsky au lieu de refaire l'étape 3.`
        ]
      },
      {
        title: 'Le collectionneur de vignettes',
        lessons: agregLecons([190, 262, 264, 266], [228, 310, 426]),
        statement: r`Une collection compte $n$ vignettes différentes. À chaque achat, on reçoit une vignette de loi uniforme sur $\{1, \dots, n\}$, indépendamment du passé. Soit $T_n$ le nombre d'achats nécessaires pour compléter la collection.
1. $\mathbb{E}(T_n) = n\Big(1 + \frac{1}{2} + \dots + \frac{1}{n}\Big)$, $\operatorname{Var}(T_n) \leq \frac{\pi^2}{6}n^2$ et $\dfrac{T_n}{n\ln n} \to 1$ en probabilité.
2. Pour tout $c \in \mathbb{R}$, $\mathbb{P}(T_n \leq n\ln n + cn) \xrightarrow[n \to +\infty]{} e^{-e^{-c}}$. Autrement dit, $\dfrac{T_n - n\ln n}{n}$ converge en loi vers la loi de fonction de répartition $x \mapsto e^{-e^{-x}}$ (loi de Gumbel).`,
        proof: r`:::idee
Le temps total est une somme de temps d'attente géométriques indépendants, de plus en plus longs. Pour la loi limite, on calcule exactement $\mathbb{P}(T_n \leq m)$ par la formule du crible, puis on passe à la limite terme à terme.
:::

**Étape 1 : décomposition (point 1).** Soit $\tau_k$ le nombre d'achats effectués entre l'obtention de la $(k-1)$-ième vignette nouvelle et celle de la $k$-ième, $1 \leq k \leq n$. Quand on possède $k - 1$ vignettes distinctes, chaque achat en apporte une nouvelle avec la probabilité $p_k = \frac{n-k+1}{n}$, quelles que soient ces vignettes et le passé. Donc, pour tous $j_1, \dots, j_n \geq 1$, la formule des probabilités composées donne
$$\mathbb{P}(\tau_1 = j_1, \dots, \tau_n = j_n) = \prod_{k=1}^n(1 - p_k)^{j_k-1}p_k :$$
les $\tau_k$ sont indépendantes, $\tau_k$ suivant la loi géométrique de paramètre $p_k$. Comme $T_n = \tau_1 + \dots + \tau_n$, en posant $i = n - k + 1$,
$$\mathbb{E}(T_n) = \sum_{k=1}^n\frac{1}{p_k} = \sum_{i=1}^n\frac{n}{i} = nH_n, \qquad \operatorname{Var}(T_n) = \sum_{k=1}^n\frac{1 - p_k}{p_k^2} \leq \sum_{i=1}^n\frac{n^2}{i^2} \leq \frac{\pi^2}{6}n^2.$$
Par l'inégalité de Bienaymé-Tchebychev, pour $\varepsilon > 0$,
$$\mathbb{P}\Big(\Big|\frac{T_n}{nH_n} - 1\Big| \geq \varepsilon\Big) \leq \frac{\pi^2}{6\varepsilon^2H_n^2} \to 0,$$
et $H_n \sim \ln n$ : $\frac{T_n}{n\ln n} \to 1$ en probabilité.

**Étape 2 : formule exacte.** Soit $m \in \mathbb{N}$, et $A_i$ l'événement « la vignette $i$ n'a pas été obtenue au cours des $m$ premiers achats ». On a $\{T_n > m\} = A_1 \cup \dots \cup A_n$. Si $I \subset \{1, \dots, n\}$ est de cardinal $k$, alors $\mathbb{P}\big(\bigcap_{i \in I}A_i\big) = \big(1 - \frac{k}{n}\big)^m$, par indépendance des achats. La formule du crible donne
$$\mathbb{P}(T_n \leq m) = \sum_{k=0}^n(-1)^k\binom{n}{k}\Big(1 - \frac{k}{n}\Big)^m.$$

**Étape 3 : limite de chaque terme.** Soit $c \in \mathbb{R}$ et $m_n = \lfloor n\ln n + cn\rfloor$, positif pour $n$ assez grand. Comme $T_n$ est entière, $\mathbb{P}(T_n \leq n\ln n + cn) = \mathbb{P}(T_n \leq m_n)$. Fixons $k \geq 0$. Quand $n \to +\infty$, $\binom{n}{k} \sim \frac{n^k}{k!}$ et
$$m_n\ln\Big(1 - \frac{k}{n}\Big) = -\frac{km_n}{n} + O\Big(\frac{m_n}{n^2}\Big) = -k\ln n - kc + o(1),$$
car $\frac{m_n}{n} = \ln n + c + O\big(\frac{1}{n}\big)$ et $\frac{m_n}{n^2} \to 0$. Donc
$$\binom{n}{k}\Big(1 - \frac{k}{n}\Big)^{m_n} \longrightarrow \frac{e^{-kc}}{k!}.$$

**Étape 4 : passage à la limite dans la somme.** Notons $u_k(n) = (-1)^k\binom{n}{k}\big(1 - \frac{k}{n}\big)^{m_n}$ si $k \leq n$ et $u_k(n) = 0$ si $k > n$. Avec $\binom{n}{k} \leq \frac{n^k}{k!}$, $1 - x \leq e^{-x}$ et $m_n \geq n\ln n + cn - 1$,
$$|u_k(n)| \leq \frac{n^k}{k!}\,e^{-km_n/n} \leq \frac{n^k}{k!}\,e^{-k\ln n - kc + k/n} \leq \frac{e^{k(1-c)}}{k!}.$$
Ce majorant ne dépend pas de $n$ et est le terme général d'une série convergente. Par convergence dominée pour les séries,
$$\mathbb{P}(T_n \leq n\ln n + cn) = \sum_{k=0}^{+\infty}u_k(n) \longrightarrow \sum_{k=0}^{+\infty}\frac{(-1)^ke^{-kc}}{k!} = e^{-e^{-c}}.$$
La fonction $F(x) = e^{-e^{-x}}$ est continue, croissante, de limites $0$ et $1$ : c'est une fonction de répartition, et la convergence obtenue en tout point est la convergence en loi annoncée. $\blacksquare$`,
        tips: [
          r`Commenter : l'attente est de l'ordre de $n\ln n$, avec des fluctuations d'ordre $n$ seulement, et la dernière vignette coûte à elle seule $n$ achats en moyenne.`,
          r`Le théorème central limite ne s'applique pas à $\sum\tau_k$ : les lois dépendent de $n$, et les derniers termes dominent. La limite n'est pas gaussienne.`,
          r`Lecture heuristique : le nombre de vignettes manquantes à l'instant $n\ln n + cn$ est à peu près de loi de Poisson de paramètre $e^{-c}$, et l'événement étudié est « ce nombre est nul ».`
        ]
      },
      {
        title: 'Estimer la borne d\'une loi uniforme',
        lessons: agregLecons([261, 262], [228, 229, 427]),
        statement: r`Soit $X_1, \dots, X_n$ indépendantes, de loi uniforme sur $[0 ; \theta]$, où $\theta > 0$ est inconnu. On compare $T_n = 2\overline{X}_n$ et $M_n = \max(X_1, \dots, X_n)$.
1. $T_n$ est sans biais, de risque quadratique $\frac{\theta^2}{3n}$. $M_n$ est biaisé, de risque $\frac{2\theta^2}{(n+1)(n+2)}$, au plus égal à celui de $T_n$. Parmi les estimateurs $aM_n$, $a \in \mathbb{R}$, le risque est minimal pour $a = \frac{n+2}{n+1}$.
2. $M_n \to \theta$ presque sûrement, et $n\Big(1 - \dfrac{M_n}{\theta}\Big) \to \mathcal{E}(1)$ en loi.
3. Pour $\alpha \in ]0 ; 1[$, $\big[M_n ; \alpha^{-1/n}M_n\big]$ est un intervalle de confiance pour $\theta$ de niveau exactement $1 - \alpha$.`,
        proof: r`:::idee
Tout repose sur la loi du maximum, que l'on calcule exactement grâce à l'indépendance. On en déduit le risque, la convergence presque sûre, la loi limite et un intervalle de confiance dont le niveau est exact.
:::

**Étape 1 : estimateur des moments.** $\mathbb{E}(X_1) = \frac{\theta}{2}$ et $\operatorname{Var}(X_1) = \frac{\theta^2}{12}$. Donc $\mathbb{E}(T_n) = \theta$ et le risque de $T_n$ est sa variance $4 \times \frac{\theta^2}{12n} = \frac{\theta^2}{3n}$.

**Étape 2 : loi du maximum.** Pour $x \in [0 ; \theta]$, par indépendance,
$$\mathbb{P}(M_n \leq x) = \prod_{i=1}^n\mathbb{P}(X_i \leq x) = \Big(\frac{x}{\theta}\Big)^n.$$
$M_n$ a donc pour densité $x \mapsto \frac{nx^{n-1}}{\theta^n}$ sur $[0 ; \theta]$, et
$$\mathbb{E}(M_n) = \int_0^\theta\frac{nx^n}{\theta^n}\,dx = \frac{n}{n+1}\theta, \qquad \mathbb{E}(M_n^2) = \int_0^\theta\frac{nx^{n+1}}{\theta^n}\,dx = \frac{n}{n+2}\theta^2.$$

**Étape 3 : risques.** Pour $a \in \mathbb{R}$, le risque de $aM_n$ est
$$R(a) = \mathbb{E}\big((aM_n - \theta)^2\big) = \theta^2\Big(\frac{n}{n+2}a^2 - \frac{2n}{n+1}a + 1\Big).$$
• Pour $a = 1$ : $R(1) = \theta^2\,\frac{n(n+1) - 2n(n+2) + (n+1)(n+2)}{(n+1)(n+2)} = \frac{2\theta^2}{(n+1)(n+2)}$.
• Le trinôme $R$ est minimal en $a^* = \frac{n+2}{n+1}$, et $R(a^*) = \theta^2\Big(1 - \frac{n(n+2)}{(n+1)^2}\Big) = \frac{\theta^2}{(n+1)^2}$.
• Comparaison avec $T_n$ : $\frac{2}{(n+1)(n+2)} \leq \frac{1}{3n}$ équivaut à $6n \leq n^2 + 3n + 2$, soit $(n-1)(n-2) \geq 0$, ce qui est vrai pour tout entier $n \geq 1$. L'estimateur biaisé est au moins aussi bon, strictement meilleur dès que $n \geq 3$, et d'un ordre de grandeur supérieur : son risque est en $\frac{1}{n^2}$, contre $\frac{1}{n}$.
• L'estimateur débiaisé $\frac{n+1}{n}M_n$ a pour risque $R\big(\frac{n+1}{n}\big) = \theta^2\Big(\frac{(n+1)^2}{n(n+2)} - 1\Big) = \frac{\theta^2}{n(n+2)}$, un peu supérieur au minimum.

**Étape 4 : convergence presque sûre.** Soit $\varepsilon \in ]0 ; \theta[$. Comme $M_n \leq \theta$, $\mathbb{P}(|M_n - \theta| \geq \varepsilon) = \mathbb{P}(M_n \leq \theta - \varepsilon) = \big(1 - \frac{\varepsilon}{\theta}\big)^n$, terme général d'une série géométrique convergente. Le premier lemme de Borel-Cantelli, appliqué avec $\varepsilon = \frac{\theta}{j}$, $j \geq 2$, donne $M_n \to \theta$ presque sûrement.

**Étape 5 : loi limite.** Soit $Z_n = n\big(1 - \frac{M_n}{\theta}\big) \geq 0$. Pour $x \geq 0$ et $n \geq x$,
$$\mathbb{P}(Z_n \geq x) = \mathbb{P}\Big(M_n \leq \theta\Big(1 - \frac{x}{n}\Big)\Big) = \Big(1 - \frac{x}{n}\Big)^n \longrightarrow e^{-x}.$$
Comme $Z_n$ est à densité, $F_{Z_n}(x) \to 1 - e^{-x}$ pour $x \geq 0$, et $F_{Z_n}(x) = 0$ pour $x < 0$ : $Z_n$ converge en loi vers $\mathcal{E}(1)$.

**Étape 6 : intervalle exact.** La loi de $\frac{M_n}{\theta}$ ne dépend pas de $\theta$. L'inégalité $M_n \leq \theta$ est presque sûre, et
$$\mathbb{P}\big(\theta \leq \alpha^{-1/n}M_n\big) = \mathbb{P}\Big(\frac{M_n}{\theta} \geq \alpha^{1/n}\Big) = 1 - (\alpha^{1/n})^n = 1 - \alpha.$$
La longueur de l'intervalle est $M_n(\alpha^{-1/n} - 1) \sim \theta\frac{\ln(1/\alpha)}{n}$, presque sûrement. $\blacksquare$`,
        tips: [
          r`Mettre en avant la morale : un estimateur sans biais n'est pas toujours préférable ; c'est le risque quadratique qui tranche.`,
          r`La vitesse en $\frac{1}{n}$ (et non $\frac{1}{\sqrt{n}}$) et la limite non gaussienne viennent de ce que le support de la loi dépend du paramètre.`,
          r`Exemple numérique : avec $n = 20$ et un maximum observé de $9{,}5$, l'intervalle à $95\,\%$ est $[9{,}5 ; 11{,}04]$.`
        ]
      },
      {
        title: 'De la loi binomiale à la loi normale : théorème de Moivre-Laplace',
        lessons: agregLecons([224, 261, 262, 264], [231, 232, 428]),
        statement: r`Soit $p \in \,]0 ; 1[$, $q = 1 - p$ et $S_n$ une variable aléatoire de loi binomiale $\mathcal{B}(n, p)$. On pose $\sigma_n = \sqrt{npq}$, $x_{n, k} = \dfrac{k - np}{\sigma_n}$ et $\varphi(x) = \dfrac{1}{\sqrt{2\pi}}e^{-x^2/2}$.

(a) **Version locale.** Pour tout $A > 0$,
$$\mathbb{P}(S_n = k) = \frac{1}{\sigma_n}\,\varphi(x_{n, k})\,\big(1 + \varepsilon_{n, k}\big), \qquad \text{avec} \quad \sup_{k\,:\,|x_{n, k}| \leq A} |\varepsilon_{n, k}| \xrightarrow[n \to +\infty]{} 0.$$

(b) **Version intégrale.** Pour tous réels $a < b$,
$$\mathbb{P}\left(a \leq \frac{S_n - np}{\sigma_n} \leq b\right) \xrightarrow[n \to +\infty]{} \int_a^b \varphi(x)\,dx.$$`,
        proof: r`:::idee
La formule de Stirling donne un équivalent de chaque probabilité $\mathbb{P}(S_n = k)$, uniforme pour $k$ proche de $np$ à l'échelle $\sqrt n$. En additionnant ces équivalents, on reconnaît une somme de Riemann de la densité gaussienne.
:::

**Étape 1 : formule de Stirling.** Soit $k$ tel que $|x| \leq A$, où $x = x_{n, k}$. Posons
$$u = \frac{x\sigma_n}{np} = x\sqrt{\frac{q}{np}}, \qquad v = \frac{x\sigma_n}{nq} = x\sqrt{\frac{p}{nq}},$$
de sorte que $k = np(1 + u)$ et $n - k = nq(1 - v)$. Les nombres $u$ et $v$ sont des $O\big(\frac{1}{\sqrt{n}}\big)$, uniformément en $k$ : la constante ne dépend que de $A$ et de $p$. Donc $k$ et $n - k$ tendent vers $+\infty$ uniformément, et la formule de Stirling, appliquée à $n!$, $k!$ et $(n - k)!$, donne
$$\mathbb{P}(S_n = k) = \binom{n}{k}p^kq^{n - k} = \sqrt{\frac{n}{2\pi k(n - k)}}\,\left(\frac{np}{k}\right)^{k}\left(\frac{nq}{n - k}\right)^{n - k}\,(1 + o(1)),$$
où $o(1)$ est uniforme en $k$. De plus $\frac{k(n - k)}{n} = npq(1 + u)(1 - v)$, donc la racine carrée vaut $\frac{1}{\sigma_n\sqrt{2\pi}}(1 + o(1))$, uniformément.

**Étape 2 : l'exponentielle.** Soit $L$ le logarithme du produit des deux puissances :
$$L = -np(1 + u)\ln(1 + u) - nq(1 - v)\ln(1 - v).$$
Quand $s$ tend vers $0$, $(1 + s)\ln(1 + s) = s + \frac{s^2}{2} + O(s^3)$. On applique ceci à $s = u$ et à $s = -v$ :
$$L = -np\left(u + \frac{u^2}{2}\right) - nq\left(-v + \frac{v^2}{2}\right) + n\,O\left(\frac{1}{n^{3/2}}\right).$$
Or $npu = x\sigma_n = nqv$ : les termes du premier ordre se compensent. De plus $npu^2 = qx^2$ et $nqv^2 = px^2$, donc
$$L = -\frac{(p + q)x^2}{2} + O\left(\frac{1}{\sqrt{n}}\right) = -\frac{x^2}{2} + O\left(\frac{1}{\sqrt{n}}\right),$$
uniformément en $k$. D'où le point (a).

**Étape 3 : version intégrale.** Soit $A = \max(|a|, |b|)$ et $K_n$ l'ensemble des entiers $k$ tels que $a \leq x_{n, k} \leq b$. Pour $n$ assez grand, $K_n \subset \{0, \dots, n\}$, car $u > -1$ et $v < 1$ à partir d'un certain rang. Posons $T_n = \frac{1}{\sigma_n}\sum_{k \in K_n} \varphi(x_{n, k})$. D'après (a),
$$\left|\mathbb{P}\left(a \leq \frac{S_n - np}{\sigma_n} \leq b\right) - T_n\right| \leq T_n\,\sup_{k \in K_n}|\varepsilon_{n, k}|.$$
Les réels $x_{n, k}$, pour $k \in K_n$, sont régulièrement espacés de $\frac{1}{\sigma_n}$. Le premier est à une distance de $a$ inférieure à $\frac{1}{\sigma_n}$, et le dernier à une distance de $b$ inférieure à $\frac{1}{\sigma_n}$. Donc $T_n$ est, à un $O\big(\frac{1}{\sigma_n}\big)$ près, une somme de Riemann de la fonction continue $\varphi$ sur $[a ; b]$, dont le pas tend vers $0$ : $T_n$ tend vers $\int_a^b \varphi$. La suite $(T_n)$ est bornée, donc la majoration ci-dessus tend vers $0$. $\blacksquare$`,
        tips: [
          r`Donner un ordre de grandeur : pour $400$ lancers d'une pièce équilibrée, $\sigma_n = 10$ et la probabilité d'obtenir exactement $200$ « pile » est voisine de $\frac{1}{10\sqrt{2\pi}} \approx 0{,}0399$. La valeur exacte est $0{,}0399$ à $10^{-4}$ près.`,
          r`Insister sur l'uniformité dès l'étape 1 : sans elle, on ne peut pas sommer les équivalents à l'étape 3.`,
          r`Le théorème central limite redonne le point (b) par une autre voie, plus générale, mais il ne donne pas la version locale (a).`,
          r`En pratique, on améliore l'approximation par une correction de continuité : on remplace $\mathbb{P}(S_n \leq k)$ par l'aire jusqu'à $k + \frac{1}{2}$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $X_n \to 0$ presque sûrement, alors $\mathbb{E}(X_n) \to 0$.`, v: false, a: r`Avec $U$ uniforme sur $[0 ; 1]$ et $X_n = n\mathbf{1}_{U < 1/n}$, on a $X_n \to 0$ dès que $U > 0$, donc presque sûrement, mais $\mathbb{E}(X_n) = 1$. Il manque une hypothèse de domination.` },
      { q: r`Si $X_n$ converge en loi vers une constante $c$, alors $X_n$ converge en probabilité vers $c$.`, v: true, a: r`$F_c = \mathbf{1}_{[c ; +\infty[}$ est continue en $c \pm \varepsilon$. Donc $\mathbb{P}(X_n \leq c - \varepsilon) \to 0$ et $\mathbb{P}(X_n > c + \varepsilon) = 1 - F_{X_n}(c + \varepsilon) \to 0$, d'où $\mathbb{P}(|X_n - c| > \varepsilon) \to 0$.` },
      { q: r`Si $X_n \to X$ en loi et $Y_n \to Y$ en loi, alors $X_n + Y_n \to X + Y$ en loi.`, v: false, a: r`Soit $X$ de loi $\mathcal{N}(0, 1)$, $X_n = X$, $Y_n = -X$ et $Y = X$. Alors $Y_n \to Y$ en loi, car $-X$ et $X$ ont même loi. Mais $X_n + Y_n = 0$ et $X + Y = 2X$. L'énoncé devient vrai si $Y$ est constante (Slutsky), ou si $X_n$ et $Y_n$ sont indépendantes pour tout $n$, ainsi que $X$ et $Y$.` },
      { q: r`Si $X_n \to X$ en probabilité, il existe une sous-suite qui converge presque sûrement vers $X$.`, v: true, a: r`On choisit $n_1 < n_2 < \dots$ tels que $\mathbb{P}\big(|X_{n_k} - X| \geq \frac{1}{k}\big) \leq 2^{-k}$. Par le premier lemme de Borel-Cantelli, presque sûrement $|X_{n_k} - X| < \frac{1}{k}$ à partir d'un certain rang.` },
      { q: r`Dans le théorème central limite, $\sqrt{n}\,\frac{\overline{X}_n - m}{\sigma}$ converge aussi en probabilité.`, v: false, a: r`Notons $Z_n$ cette variable. Si $Z_n \to Z$ en probabilité, alors $Z_{2n} - Z_n \to 0$ en probabilité. Or $Z_{2n} = \frac{1}{\sqrt{2}}(Z_n + Z_n')$, où $Z_n'$, construite avec $X_{n+1}, \dots, X_{2n}$, est indépendante de $Z_n$ et de même loi. Donc $Z_{2n} - Z_n = \big(\frac{1}{\sqrt{2}} - 1\big)Z_n + \frac{1}{\sqrt{2}}Z_n'$ converge en loi vers $\mathcal{N}(0, 2 - \sqrt{2})$, qui n'est pas la constante $0$ : contradiction.` },
      { q: r`Un estimateur sans biais est convergent.`, v: false, a: r`$T_n = X_1$ est un estimateur sans biais de $\mathbb{E}(X_1)$ pour tout $n$, mais ne converge pas (sauf loi constante). Sans biais **et** de variance tendant vers $0$ suffit.` },
      { q: r`Si les $X_n$ sont indépendantes de même loi et si $\overline{X}_n$ converge presque sûrement vers une limite finie, alors $X_1$ est intégrable.`, v: true, a: r`$\frac{X_n}{n} = \overline{X}_n - \frac{n-1}{n}\overline{X}_{n-1} \to 0$ presque sûrement. Donc, presque sûrement, seul un nombre fini d'événements $\{|X_n| \geq n\}$ se réalise. Ils sont indépendants : par le second lemme de Borel-Cantelli, $\sum\mathbb{P}(|X_n| \geq n) = \sum\mathbb{P}(|X_1| \geq n) < +\infty$, ce qui équivaut à $\mathbb{E}(|X_1|) < +\infty$.` }
    ],
    traps: [
      r`Confondre variance et écart type en centrant et réduisant : c'est $\sigma\sqrt{n}$ qui divise $S_n - nm$, pas $\sigma^2n$. L'erreur est fréquente dans les simulations.`,
      r`Énoncer la convergence en loi sans la restriction aux points de continuité de la fonction de répartition limite, ou écrire « $X_n - X \to 0$ en loi » à la place de « $X_n \to X$ en loi ».`,
      r`Donner des hypothèses fausses à la loi forte (exiger une variance finie) ou au théorème central limite (oublier la variance finie, ou l'identité des lois).`,
      r`Remplacer $\sigma$ par son estimation dans le théorème central limite sans citer le lemme de Slutsky, ou appliquer ce lemme à deux suites qui convergent en loi vers des limites non constantes.`,
      r`Interpréter un intervalle calculé comme « $\theta$ a $95\,\%$ de chances d'être dedans » : une fois les données connues, il n'y a plus d'aléa.`
    ],
    juryQuestions: [
      { q: r`Donner une suite qui converge en probabilité mais pas presque sûrement.`, a: r`Des variables indépendantes $X_n$ de loi $\mathcal{B}\big(\frac{1}{n}\big)$ : $\mathbb{P}(X_n \neq 0) = \frac{1}{n} \to 0$, mais par le second lemme de Borel-Cantelli, $X_n = 1$ une infinité de fois presque sûrement. Une sous-suite, par exemple $(X_{k^2})$, converge presque sûrement vers $0$.` },
      { q: r`Comment démontrer que $e^{-n}\sum_{k=0}^n\frac{n^k}{k!} \to \frac{1}{2}$ ?`, a: r`C'est $\mathbb{P}(S_n \leq n)$, où $S_n$ est la somme de $n$ variables indépendantes de loi $\mathcal{P}(1)$. Le théorème central limite donne $\mathbb{P}\big(\frac{S_n - n}{\sqrt{n}} \leq 0\big) \to \Phi(0) = \frac{1}{2}$, car $\Phi$ est continue en $0$.` },
      { q: r`Pourquoi divise-t-on par $n - 1$ dans la variance empirique corrigée ?`, a: r`$\sum(X_i - \overline{X}_n)^2 = \sum(X_i - m)^2 - n(\overline{X}_n - m)^2$, d'espérance $n\sigma^2 - \sigma^2 = (n-1)\sigma^2$. L'écart à la moyenne empirique est plus petit que l'écart à la vraie moyenne, puisque $\overline{X}_n$ minimise la somme des carrés. Géométriquement, le vecteur $(X_i - \overline{X}_n)$ vit dans un hyperplan de dimension $n - 1$.` },
      { q: r`Peut-on démontrer le théorème de Weierstrass avec des probabilités ?`, a: r`Oui. Pour $f$ continue sur $[0 ; 1]$ et $S_n \sim \mathcal{B}(n, x)$, $B_n(x) = \mathbb{E}\big(f\big(\frac{S_n}{n}\big)\big)$ est un polynôme en $x$. En notant $\omega$ le module de continuité de $f$ et avec l'inégalité de Bienaymé-Tchebychev, $|B_n(x) - f(x)| \leq \omega(\delta) + \frac{2\|f\|_\infty}{4n\delta^2}$ pour tout $\delta > 0$, majoration uniforme en $x$.` },
      { q: r`Que se passe-t-il pour la moyenne empirique d'un échantillon de loi de Cauchy ?`, a: r`Elle suit la loi de Cauchy pour tout $n$ (fonction caractéristique $e^{-|t|}$) : elle ne converge pas en probabilité vers une constante, et accumuler des observations n'apporte rien. Pour estimer le centre de symétrie, on utilise la médiane empirique, qui converge presque sûrement.` },
      { q: r`Comment choisir la taille d'un échantillon pour estimer une proportion à $2$ points près, au niveau $95\,\%$ ?`, a: r`On veut $1{,}96\sqrt{\frac{p(1-p)}{n}} \leq 0{,}02$. Comme $p(1-p) \leq \frac{1}{4}$, il suffit que $n \geq \big(\frac{1{,}96}{2 \times 0{,}02}\big)^2 = 2401$. Si l'on sait que $p$ est proche de $0$ ou $1$, un échantillon plus petit suffit ; et la taille de la population n'intervient pas si elle est grande devant $n$.` }
    ],
    recap: [
      r`Presque sûre $\Rightarrow$ en probabilité $\Rightarrow$ en loi ; $L^q \Rightarrow L^p \Rightarrow$ en probabilité ($q \geq p$).`,
      r`Convergence presque sûre : $\sum_n\mathbb{P}(|X_n - X| \geq \varepsilon) < +\infty$ pour tout $\varepsilon > 0$ suffit.`,
      r`Loi forte : indépendantes, de même loi, **intégrables** $\Rightarrow$ $\overline{X}_n \to \mathbb{E}(X_1)$ presque sûrement.`,
      r`Théorème central limite : avec en plus une variance $\sigma^2 > 0$ finie, $\sqrt n\,\frac{\overline{X}_n - m}{\sigma} \to \mathcal{N}(0, 1)$ **en loi**.`,
      r`Slutsky : limite en loi et limite en probabilité vers une **constante** $\Rightarrow$ on peut additionner et multiplier.`,
      r`Risque quadratique $=$ biais$^2$ $+$ variance.`,
      r`Variance estimée sans biais : $S_n^2 = \frac{1}{n - 1}\sum(X_i - \overline{X}_n)^2$.`,
      r`Intervalle asymptotique à $95\,\%$ : $\overline{X}_n \pm 1{,}96\frac{S_n}{\sqrt n}$. C'est l'intervalle qui est aléatoire.`
    ],
    flashcards: [
      { q: 'Définition de la convergence en loi par les fonctions de répartition ?', a: r`$F_{X_n}(x) \to F_X(x)$ en tout point $x$ où $F_X$ est continue.` },
      { q: 'Quelles implications entre les modes de convergence ?', a: r`Presque sûre $\Rightarrow$ en probabilité ; $L^p \Rightarrow$ en probabilité ; en probabilité $\Rightarrow$ en loi. Aucune autre en général.` },
      { q: 'Hypothèses et conclusion de la loi forte des grands nombres ?', a: r`Variables indépendantes, de même loi, **intégrables**. Alors $\overline{X}_n \to \mathbb{E}(X_1)$ presque sûrement et dans $L^1$.` },
      { q: 'Hypothèses et conclusion du théorème central limite ?', a: r`Variables indépendantes, de même loi, de carré intégrable, $\sigma > 0$. Alors $\sqrt{n}\frac{\overline{X}_n - m}{\sigma} \to \mathcal{N}(0, 1)$ en loi.` },
      { q: '(Externe.) Énoncé du lemme de Slutsky ?', a: r`Si $X_n \to X$ en loi et $Y_n \to c$ en probabilité ($c$ constante), alors $(X_n, Y_n) \to (X, c)$ en loi ; donc $X_n + Y_n \to X + c$ et $X_nY_n \to cX$ en loi.` },
      { q: '(Externe.) Énoncé du théorème de Lévy ?', a: r`Si $\varphi_{X_n}$ converge simplement vers $\varphi$ continue en $0$, alors $\varphi$ est une fonction caractéristique et $X_n$ converge en loi vers la loi correspondante.` },
      { q: 'Décomposition du risque quadratique ?', a: r`$\mathbb{E}((T_n - \theta)^2) = b(T_n)^2 + \operatorname{Var}(T_n)$, où $b(T_n) = \mathbb{E}(T_n) - \theta$ est le biais.` },
      { q: r`Coefficients de la droite de régression de $y$ en $x$ ?`, a: r`Pente $a = \frac{s_{xy}}{s_x^2}$, et la droite passe par le point moyen $(\bar{x}, \bar{y})$.` },
      { q: r`Une suite qui converge en probabilité converge-t-elle presque sûrement ?`, a: r`Pas toujours, mais une sous-suite converge presque sûrement.` }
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
    X(1, 1, 'Une première majoration', 'Appliquer l\'inégalité de Bienaymé-Tchebychev',
      r`On dispose de $100$ variables indépendantes, de même espérance $m$ et de variance $4$. Quelle majoration de $\mathbb{P}(|\overline{X}_{100} - m| \geq 0{,}5)$ l'inégalité de Bienaymé-Tchebychev fournit-elle ? (Valeur exacte : fraction ou décimal.)`, '4/25',
      r`Commencez par la variance de la moyenne empirique.`,
      r`$\operatorname{Var}(\overline{X}_{100}) = \frac{4}{100}$. Divisez par $\varepsilon^2$.`,
      r`Par indépendance, $\operatorname{Var}(\overline{X}_{100}) = \frac{4}{100} = 0{,}04$. L'inégalité donne la majoration $\frac{0{,}04}{0{,}25} = 0{,}16 =$ **4/25**.`,
      { acceptedAnswers: ['0,16', '0.16'] }),
    Q(2, 1, 'Hypothèses de la loi forte', 'Connaître les énoncés des théorèmes limites',
      r`Soit $(X_n)$ une suite de variables indépendantes et de même loi. Quelle hypothèse est nécessaire et suffisante pour que $\overline{X}_n$ converge presque sûrement vers une limite finie ?`,
      [r`$\mathbb{E}(|X_1|) < +\infty$`, r`$\mathbb{E}(X_1^2) < +\infty$`, r`$X_1$ est bornée`, r`$\mathbb{E}(|X_1|^4) < +\infty$`], 0,
      r`Deux des propositions suffisent sans être nécessaires, une troisième aussi : laquelle est la plus faible ?`,
      r`La loi forte de Kolmogorov ne parle pas de variance.`,
      r`La loi forte de Kolmogorov affirme que l'intégrabilité suffit, et la réciproque découle du second lemme de Borel-Cantelli appliqué aux événements $\{|X_n| \geq n\}$. Les autres hypothèses suffisent, mais elles sont trop fortes.`),
    X(3, 1, 'Biais de la variance empirique', 'Calculer le biais d\'un estimateur',
      r`Soit $X_1, \dots, X_{10}$ un échantillon d'une loi de variance $5$. Quelle est l'espérance de $\displaystyle\frac{1}{10}\sum_{i=1}^{10}(X_i - \overline{X}_{10})^2$ ? (Valeur exacte : fraction ou décimal.)`, '9/2',
      r`Cet estimateur est-il sans biais ?`,
      r`Écrivez $\sum(X_i - \overline{X})^2 = \sum(X_i - m)^2 - 10(\overline{X} - m)^2$.`,
      r`$\mathbb{E}\big(\sum(X_i - \overline{X})^2\big) = 10 \times 5 - 10 \times \frac{5}{10} = 45$, donc l'espérance cherchée est $\frac{45}{10} =$ **9/2**. L'estimateur sous-estime la variance ; on corrige en divisant par $9$.`,
      { acceptedAnswers: ['4,5', '4.5'] }),
    X(4, 2, 'Taille d\'un sondage', 'Dimensionner un échantillon',
      r`On veut estimer une proportion $p$ avec un intervalle de confiance asymptotique à $95\,\%$, construit avec le quantile $1{,}96$, et de demi-largeur au plus $0{,}02$, quelle que soit la valeur de $p$. Quel est le plus petit entier $n$ qui convient, en majorant $p(1-p)$ par $\frac{1}{4}$ ?`, '2401',
      r`La demi-largeur est $1{,}96\sqrt{\frac{p(1-p)}{n}}$ : quelle est la pire valeur de $p$ ?`,
      r`Il faut $\frac{1{,}96}{2\sqrt{n}} \leq 0{,}02$.`,
      r`La demi-largeur est maximale pour $p = \frac{1}{2}$ et vaut $\frac{1{,}96}{2\sqrt{n}}$. La condition $\frac{0{,}98}{\sqrt{n}} \leq 0{,}02$ équivaut à $\sqrt{n} \geq 49$, soit $n \geq$ **2401**.`),
    Q(5, 2, 'Trouver les modes de convergence', 'Comparer les modes de convergence',
      r`Soit $U$ uniforme sur $]0 ; 1[$ et $X_n = n\,\mathbf{1}_{U < 1/n^2}$. Que peut-on affirmer sur la convergence vers $0$ ?`,
      [r`Elle a lieu presque sûrement et dans $L^1$, mais pas dans $L^2$`, r`Elle a lieu presque sûrement, mais pas dans $L^1$`, r`Elle a lieu dans $L^1$ et dans $L^2$, mais pas presque sûrement`, r`Elle a lieu en probabilité seulement`], 0,
      r`Calculez $\mathbb{E}(X_n)$ et $\mathbb{E}(X_n^2)$.`,
      r`Pour $\omega$ fixé, avec $U(\omega) > 0$, que vaut $X_n(\omega)$ quand $n$ est grand ?`,
      r`Dès que $n^2 > \frac{1}{U(\omega)}$, $X_n(\omega) = 0$ : la convergence est presque sûre. $\mathbb{E}(X_n) = n \times \frac{1}{n^2} = \frac{1}{n} \to 0$, mais $\mathbb{E}(X_n^2) = n^2 \times \frac{1}{n^2} = 1$.`),
    X(6, 2, 'Ajustement affine de quatre points', 'Calculer une droite de régression',
      r`On observe les points $(1 ; 2)$, $(2 ; 3)$, $(3 ; 5)$ et $(4 ; 6)$. Quel est le coefficient directeur de la droite de régression de $y$ en $x$ ? (Valeur exacte : fraction ou décimal.)`, '7/5',
      r`Calculez d'abord le point moyen.`,
      r`Le coefficient directeur est $\frac{\sum(x_i - \bar{x})(y_i - \bar{y})}{\sum(x_i - \bar{x})^2}$, avec $\bar{x} = 2{,}5$ et $\bar{y} = 4$.`,
      r`$\sum(x_i - \bar{x})(y_i - \bar{y}) = (-1{,}5)(-2) + (-0{,}5)(-1) + 0{,}5 \times 1 + 1{,}5 \times 2 = 7$ et $\sum(x_i - \bar{x})^2 = 2{,}25 + 0{,}25 + 0{,}25 + 2{,}25 = 5$. Le coefficient directeur est **7/5**.`,
      { acceptedAnswers: ['1,4', '1.4'] }),
    X(7, 2, 'Une limite de sommes de Poisson', 'Appliquer le théorème central limite',
      r`Calculez $\displaystyle\lim_{n \to +\infty}\int_0^n\frac{x^{n-1}e^{-x}}{(n-1)!}\,dx$.`, '1/2',
      r`Reconnaissez la densité d'une loi usuelle, somme de $n$ variables indépendantes.`,
      r`C'est $\mathbb{P}(S_n \leq n)$, où $S_n$ est la somme de $n$ variables indépendantes de loi $\mathcal{E}(1)$.`,
      r`La fonction intégrée est la densité de $\Gamma(n, 1)$, loi de $S_n = X_1 + \dots + X_n$ avec des $X_i$ indépendantes de loi $\mathcal{E}(1)$, d'espérance $1$ et de variance $1$. Le théorème central limite donne $\mathbb{P}(S_n \leq n) = \mathbb{P}\big(\frac{S_n - n}{\sqrt{n}} \leq 0\big) \to \Phi(0) =$ **1/2**.`,
      { acceptedAnswers: ['0,5', '0.5'] }),
    X(8, 3, 'Une intégrale multiple', 'Utiliser la loi des grands nombres en analyse',
      r`Calculez $\displaystyle\lim_{n \to +\infty}\int_{[0 ; 1]^n}\frac{x_1^2 + \dots + x_n^2}{x_1 + \dots + x_n}\,dx_1 \cdots dx_n$. (Fraction irréductible.)`, '2/3',
      r`Interprétez l'intégrale comme une espérance portant sur des variables uniformes indépendantes.`,
      r`Divisez numérateur et dénominateur par $n$, puis remarquez que le quotient est compris entre $0$ et $1$.`,
      r`Soit $U_1, U_2, \dots$ indépendantes uniformes sur $[0 ; 1]$. L'intégrale est $\mathbb{E}(R_n)$ avec $R_n = \frac{\frac{1}{n}\sum U_i^2}{\frac{1}{n}\sum U_i}$. Par la loi forte, $R_n \to \frac{1/3}{1/2} = \frac{2}{3}$ presque sûrement. Comme $U_i^2 \leq U_i$, on a $0 \leq R_n \leq 1$ : par convergence dominée, l'intégrale tend vers **2/3**.`),
    X(9, 3, 'Fluctuations d\'un carré', 'Utiliser la méthode delta',
      r`(Externe.) Soit $\overline{X}_n$ la moyenne empirique d'un $n$-échantillon de la loi de Poisson de paramètre $3$. La suite $\sqrt{n}\,(\overline{X}_n^2 - 9)$ converge en loi vers une loi normale centrée. Quelle est sa variance ?`, '108',
      r`Appliquez le théorème central limite à $\overline{X}_n$, puis transportez-le par $g(x) = x^2$.`,
      r`La variance limite est $g'(3)^2 \times \operatorname{Var}(X_1)$.`,
      r`$\sqrt{n}(\overline{X}_n - 3) \to \mathcal{N}(0, 3)$ en loi, puis $\sqrt{n}(\overline{X}_n^2 - 9) = \sqrt{n}(\overline{X}_n - 3)(\overline{X}_n + 3)$, et $\overline{X}_n + 3 \to 6$ presque sûrement. Par le lemme de Slutsky, la limite est $\mathcal{N}(0, 36 \times 3)$ : la variance vaut **108**.`),
    Q(10, 3, 'Convergence d\'un produit de deux suites', 'Utiliser le lemme de Slutsky',
      r`(Externe.) On suppose que $X_n \to \mathcal{N}(0, 1)$ en loi et que $Y_n \to 2$ en loi. Que peut-on dire de $X_nY_n$, sans hypothèse d'indépendance ?`,
      [r`$X_nY_n \to \mathcal{N}(0, 4)$ en loi`, r`$X_nY_n \to \mathcal{N}(0, 2)$ en loi`, r`On ne peut rien dire sans indépendance`, r`$X_nY_n$ converge en probabilité vers une variable de loi $\mathcal{N}(0, 4)$`], 0,
      r`Une convergence en loi vers une constante est aussi une convergence en probabilité.`,
      r`Quelle est la loi de $2N$ si $N \sim \mathcal{N}(0, 1)$ ?`,
      r`La limite de $Y_n$ est constante, donc $Y_n \to 2$ en probabilité. Le lemme de Slutsky donne $X_nY_n \to 2N$ en loi, avec $N \sim \mathcal{N}(0, 1)$, et $2N \sim \mathcal{N}(0, 4)$. Aucune indépendance n'est nécessaire, mais on n'obtient qu'une convergence en loi.`),
    X(11, 4, 'Variables antithétiques', 'Réduire la variance d\'une méthode de Monte-Carlo',
      r`Soit $U$ uniforme sur $[0 ; 1]$ et $f(x) = x^2$. Pour estimer $\int_0^1f$, on utilise la variable $Z = \dfrac{f(U) + f(1 - U)}{2}$. Calculez $\operatorname{Var}(Z)$. (Fraction irréductible.)`, '1/180',
      r`Exprimez $Z$ en fonction de $U(1 - U)$.`,
      r`$Z = \frac{1}{2} - U(1-U)$, donc $\operatorname{Var}(Z) = \operatorname{Var}(U(1-U))$. Calculez $\int_0^1u^2(1-u)^2\,du$.`,
      r`$U^2 + (1-U)^2 = 1 - 2U(1-U)$, donc $Z = \frac{1}{2} - U(1-U)$. On a $\mathbb{E}(U(1-U)) = \frac{1}{6}$ et $\mathbb{E}(U^2(1-U)^2) = \frac{1}{3} - \frac{1}{2} + \frac{1}{5} = \frac{1}{30}$. Donc $\operatorname{Var}(Z) = \frac{1}{30} - \frac{1}{36} =$ **1/180**. Avec deux tirages indépendants, la variance de la moyenne serait $\frac{1}{2} \times \frac{4}{45} = \frac{2}{45}$ : elle est ici divisée par $8$.`),
    X(12, 4, 'Grandes valeurs d\'une suite gaussienne', 'Utiliser les deux lemmes de Borel-Cantelli',
      r`Soit $(X_n)$ une suite de variables indépendantes de loi $\mathcal{N}(0, 1)$. Presque sûrement, $\displaystyle\limsup_{n \to +\infty}\frac{X_n^2}{\ln n}$ est égale à une constante. Laquelle ?`, '2',
      r`Cherchez un équivalent de $\mathbb{P}(|X_1| \geq x)$ quand $x \to +\infty$.`,
      r`$\mathbb{P}(|X_1| \geq x) \sim \sqrt{\frac{2}{\pi}}\frac{e^{-x^2/2}}{x}$ : étudiez la série de terme général $\mathbb{P}(X_n^2 \geq a\ln n)$ selon $a > 0$.`,
      r`Pour $a > 0$, $\mathbb{P}(X_n^2 \geq a\ln n) \sim \sqrt{\frac{2}{\pi a\ln n}}\,n^{-a/2}$. Cette série converge si $a > 2$ : par le premier lemme, la limite supérieure est au plus $a$ pour tout $a > 2$ rationnel, donc au plus $2$. Pour $a = 2$, le terme général équivaut à $\frac{1}{n\sqrt{\pi\ln n}}$, série divergente ; les événements sont indépendants, donc le second lemme donne une limite supérieure au moins égale à $2$. La constante est **2**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-21-ds-01', title: 'Vrai ou faux justifié : convergences et estimation', difficulty: 2, points: 6,
      statement: r`*Sujet de restitution : il reprend des points du cours, à savoir rédiger sans aide.*

Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $X_n \to X$ dans $L^2$, alors $\mathbb{E}(X_n) \to \mathbb{E}(X)$ et $\operatorname{Var}(X_n) \to \operatorname{Var}(X)$.
2. Si $X_n \to X$ en loi et si toutes ces variables sont intégrables, alors $\mathbb{E}(X_n) \to \mathbb{E}(X)$.
3. Si $X_n \to X$ en probabilité et si $f : \mathbb{R} \to \mathbb{R}$ est continue, alors $f(X_n) \to f(X)$ en probabilité.
4. Si les $X_n$ sont indépendantes et si $X_n \to 0$ en probabilité, alors $X_n \to 0$ presque sûrement.
5. Si $T_n$ est un estimateur sans biais de $\theta$, alors $T_n^2$ est un estimateur sans biais de $\theta^2$.
6. Si $(X_n)$ est une suite de variables de loi $\mathcal{B}(p)$, pas forcément indépendantes, mais deux à deux non corrélées, alors $\overline{X}_n \to p$ en probabilité.`,
      solution: r`**1. Vrai.** $|\mathbb{E}(X_n) - \mathbb{E}(X)| \leq \mathbb{E}(|X_n - X|) \leq \|X_n - X\|_2 \to 0$ par l'inégalité de Cauchy-Schwarz. L'inégalité triangulaire donne $\big|\|X_n\|_2 - \|X\|_2\big| \leq \|X_n - X\|_2$, donc $\mathbb{E}(X_n^2) \to \mathbb{E}(X^2)$. Par différence, les variances convergent.

**2. Faux.** Soit $\mathbb{P}(X_n = n) = \frac{1}{n}$ et $\mathbb{P}(X_n = 0) = 1 - \frac{1}{n}$. Alors $X_n \to 0$ en probabilité, donc en loi, mais $\mathbb{E}(X_n) = 1$.

**3. Vrai.** Soit $\varepsilon > 0$ et $\eta > 0$. On choisit $A > 0$ tel que $\mathbb{P}(|X| > A) \leq \eta$. Sur le compact $[-A-1 ; A+1]$, $f$ est uniformément continue : il existe $\delta \in ]0 ; 1]$ tel que $|x - y| < \delta$ entraîne $|f(x) - f(y)| < \varepsilon$ pour $x, y$ dans ce segment. Si $|f(X_n) - f(X)| \geq \varepsilon$, alors $|X| > A$ ou $|X_n - X| \geq \delta$. Donc $\mathbb{P}(|f(X_n) - f(X)| \geq \varepsilon) \leq \eta + \mathbb{P}(|X_n - X| \geq \delta)$, de limite supérieure au plus $\eta$, pour tout $\eta > 0$.

**4. Faux.** Avec $X_n$ indépendantes de loi $\mathcal{B}\big(\frac{1}{n}\big)$, $\mathbb{P}(X_n = 1) = \frac{1}{n} \to 0$. Mais $\sum\frac{1}{n}$ diverge, et par le second lemme de Borel-Cantelli, $X_n = 1$ une infinité de fois presque sûrement.

**5. Faux.** $\mathbb{E}(T_n^2) = \theta^2 + \operatorname{Var}(T_n)$ : il y a un biais strictement positif dès que $T_n$ n'est pas constante presque sûrement.

**6. Vrai.** $\operatorname{Var}(\overline{X}_n) = \frac{1}{n^2}\sum_{i=1}^n\operatorname{Var}(X_i) = \frac{p(1-p)}{n}$, car les covariances sont nulles. L'inégalité de Bienaymé-Tchebychev conclut. (Pour des variables de Bernoulli, non-corrélation et indépendance deux à deux coïncident d'ailleurs.)`
    },
    {
      id: 'agreg-21-ds-02', title: 'Estimer la probabilité d\'une journée sans incident', difficulty: 3, points: 9,
      statement: r`Le nombre d'incidents quotidiens dans un atelier est modélisé par une loi de Poisson de paramètre inconnu $\lambda > 0$. On observe $n \geq 2$ journées : $N_1, \dots, N_n$ sont indépendantes de loi $\mathcal{P}(\lambda)$, et $S = N_1 + \dots + N_n$. On veut estimer $\theta = e^{-\lambda}$, probabilité d'une journée sans incident.

1. On pose $T_1 = \frac{1}{n}\sum_{i=1}^n\mathbf{1}_{N_i = 0}$. Calculer son biais et son risque quadratique.
2. On pose $T_2 = e^{-S/n}$. Montrer que $T_2$ est fortement convergent. Calculer $\mathbb{E}(T_2)$, puis montrer que $T_2$ surestime $\theta$ en moyenne et qu'il est asymptotiquement sans biais.
3. On pose $T_3 = \Big(1 - \dfrac{1}{n}\Big)^S$.
a) Montrer que $\mathbb{P}(N_1 = 0 \mid S = k) = \Big(1 - \dfrac{1}{n}\Big)^k$ pour tout $k \in \mathbb{N}$.
b) Montrer que $T_3$ est sans biais et calculer sa variance.
4. Comparer les risques de $T_1$ et de $T_3$. Que vaut la limite de leur rapport quand $n \to +\infty$ ?
5. (Externe.) Montrer que $\sqrt{n}\,(T_2 - \theta)$ converge en loi vers $\mathcal{N}(0, \lambda\theta^2)$.
6. En $100$ jours, on a compté $230$ incidents. Donner un intervalle de confiance asymptotique à $95\,\%$ pour $\lambda$, puis pour $\theta$.
7. On constate en fait $20$ journées sans incident sur $100$. Commenter.`,
      solution: r`**1.** $\mathbb{P}(N_i = 0) = \theta$, donc $nT_1 \sim \mathcal{B}(n, \theta)$ : $T_1$ est sans biais et son risque est $\frac{\theta(1-\theta)}{n} = \frac{e^{-\lambda}(1 - e^{-\lambda})}{n}$.

**2.** Par la loi forte, $\frac{S}{n} \to \lambda$ presque sûrement ; $x \mapsto e^{-x}$ est continue, donc $T_2 \to \theta$ presque sûrement. Comme $S \sim \mathcal{P}(n\lambda)$, $\mathbb{E}(x^S) = e^{n\lambda(x-1)}$, donc
$$\mathbb{E}(T_2) = \exp\big(n\lambda(e^{-1/n} - 1)\big).$$
Or $e^{-1/n} - 1 > -\frac{1}{n}$ (convexité stricte), donc $\mathbb{E}(T_2) > e^{-\lambda} = \theta$ : le biais est strictement positif. De plus $n(e^{-1/n} - 1) \to -1$, donc $\mathbb{E}(T_2) \to \theta$.

**3. a)** $S - N_1 \sim \mathcal{P}((n-1)\lambda)$ est indépendante de $N_1$, donc
$$\mathbb{P}(N_1 = 0 \mid S = k) = \frac{e^{-\lambda}\,e^{-(n-1)\lambda}\frac{((n-1)\lambda)^k}{k!}}{e^{-n\lambda}\frac{(n\lambda)^k}{k!}} = \Big(\frac{n-1}{n}\Big)^k.$$
Ainsi $T_3$ est l'espérance de $\mathbf{1}_{N_1 = 0}$ sachant $S$ : on a remplacé un estimateur grossier par sa moyenne conditionnelle.
**b)** $\mathbb{E}(T_3) = \exp\big(n\lambda\big(1 - \frac{1}{n} - 1\big)\big) = e^{-\lambda} = \theta$. De même, avec $\big(1 - \frac{1}{n}\big)^2 - 1 = -\frac{2}{n} + \frac{1}{n^2}$, $\mathbb{E}(T_3^2) = \exp\big(-2\lambda + \frac{\lambda}{n}\big)$. Donc
$$\operatorname{Var}(T_3) = e^{-2\lambda}\big(e^{\lambda/n} - 1\big).$$

**4.** Les deux estimateurs sont sans biais : on compare les variances. $\operatorname{Var}(T_1) = e^{-2\lambda}\,\frac{e^\lambda - 1}{n}$. La fonction $\psi(x) = e^{\lambda x} - 1$ est strictement convexe et nulle en $0$, donc $\psi\big(\frac{1}{n}\big) < \frac{1}{n}\psi(1)$ : $\operatorname{Var}(T_3) < \operatorname{Var}(T_1)$. Quand $n \to +\infty$,
$$\frac{\operatorname{Var}(T_3)}{\operatorname{Var}(T_1)} = \frac{n(e^{\lambda/n} - 1)}{e^\lambda - 1} \longrightarrow \frac{\lambda}{e^\lambda - 1} < 1.$$
Pour $\lambda = 2{,}3$, ce rapport vaut environ $0{,}26$ : $T_1$ demande quatre fois plus de données.

**5.** Par le théorème central limite, $\sqrt{n}\big(\frac{S}{n} - \lambda\big) \to \mathcal{N}(0, \lambda)$ en loi. Le théorème des accroissements finis donne $T_2 - \theta = -e^{-\xi_n}\big(\frac{S}{n} - \lambda\big)$ avec $\xi_n$ entre $\lambda$ et $\frac{S}{n}$, donc $-e^{-\xi_n} \to -\theta$ presque sûrement. (On n'a pas besoin de la mesurabilité de $\xi_n$ : le facteur $-e^{-\xi_n}$ est le taux d'accroissement de $x \mapsto e^{-x}$, prolongé par continuité, évalué en $\frac{S}{n}$.) Par le lemme de Slutsky, $\sqrt{n}(T_2 - \theta) \to \mathcal{N}(0, \theta^2\lambda)$ en loi.

**6.** $\overline{N} = 2{,}3$. Comme $\overline{N} \to \lambda$ presque sûrement, le lemme de Slutsky donne $\sqrt{n}\frac{\overline{N} - \lambda}{\sqrt{\overline{N}}} \to \mathcal{N}(0, 1)$. Demi-largeur : $1{,}96\sqrt{\frac{2{,}3}{100}} \approx 0{,}297$. Intervalle pour $\lambda$ : $[2{,}00 ; 2{,}60]$. Comme $x \mapsto e^{-x}$ est décroissante, on en déduit pour $\theta$ l'intervalle $[e^{-2{,}597} ; e^{-2{,}003}] \approx [0{,}074 ; 0{,}135]$.

**7.** $T_1 = 0{,}20$, alors que $T_2 = e^{-2{,}3} \approx 0{,}100$. Si le modèle était exact, le nombre de journées sans incident suivrait une loi $\mathcal{B}(100, \theta)$ ; avec $\theta \approx 0{,}10$, son écart type serait de $3$ jours environ, et on observe un écart de $10$ jours. Le modèle de Poisson est donc très douteux : l'intensité varie sans doute selon les jours (jours de fermeture, équipes différentes). $T_1$ reste valable si les journées sont indépendantes et de même loi, car il n'utilise pas l'hypothèse de Poisson ; $T_2$ et $T_3$ en dépendent entièrement. Un estimateur plus précis est souvent un estimateur qui en suppose davantage.`
    },
    {
      id: 'agreg-21-ds-03', title: 'Séries de variables aléatoires indépendantes', difficulty: 4, points: 10,
      statement: r`Soit $(X_n)_{n \geq 1}$ des variables **indépendantes, centrées et de carré intégrable**. On note $S_n = X_1 + \dots + X_n$ et $S_0 = 0$.

**Partie A : inégalité de Kolmogorov et convergence**
1. Soit $a > 0$ et $n \geq 1$. Pour $1 \leq k \leq n$, on pose $A_k = \{|S_k| \geq a\} \cap \bigcap_{j < k}\{|S_j| < a\}$.
a) Montrer que $\mathbb{E}(S_n^2\mathbf{1}_{A_k}) \geq \mathbb{E}(S_k^2\mathbf{1}_{A_k})$.
b) En déduire que $\mathbb{P}\Big(\displaystyle\max_{1 \leq k \leq n}|S_k| \geq a\Big) \leq \frac{\operatorname{Var}(S_n)}{a^2}$.
2. On suppose $\sum\operatorname{Var}(X_n) < +\infty$. Montrer que la série $\sum X_n$ converge presque sûrement et dans $L^2$.

**Partie B : une loi forte des grands nombres**
3. Soit $(b_n)$ une suite croissante de réels strictement positifs, de limite $+\infty$, et $(x_n)$ une suite réelle telle que $\sum\frac{x_n}{b_n}$ converge. Montrer que $\frac{1}{b_n}\displaystyle\sum_{k=1}^nx_k \to 0$.
4. En déduire que, si $\sum\frac{\operatorname{Var}(X_n)}{n^2} < +\infty$, alors $\frac{S_n}{n} \to 0$ presque sûrement.

**Partie C : séries à signes aléatoires.** Soit $(\varepsilon_n)$ des variables indépendantes uniformes sur $\{-1 ; 1\}$, et $(a_n)$ une suite réelle. On pose $S_n = \sum_{k=1}^na_k\varepsilon_k$ et $V_n = \sum_{k=1}^na_k^2$.
5. Montrer que $\mathbb{E}(S_n^4) \leq 3V_n^2$.
6. Soit $Z \geq 0$ une variable de carré intégrable, avec $\mathbb{E}(Z) > 0$. Montrer que $\mathbb{P}\big(Z \geq \frac{1}{2}\mathbb{E}(Z)\big) \geq \frac{\mathbb{E}(Z)^2}{4\,\mathbb{E}(Z^2)}$.
7. (Externe.) Montrer que la série $\sum a_n\varepsilon_n$ converge presque sûrement si $\sum a_n^2 < +\infty$, et diverge presque sûrement sinon.
8. Pour quels réels $\alpha > 0$ la série $\sum\frac{\varepsilon_n}{n^\alpha}$ converge-t-elle presque sûrement ? Pour quels $\alpha$ converge-t-elle absolument ? Montrer que, pour tout $\alpha > \frac{1}{2}$, $\frac{1}{n^\alpha}\displaystyle\sum_{k=1}^n\varepsilon_k \to 0$ presque sûrement.`,
      solution: r`**1. a)** Écrivons $S_n = S_k + R$ avec $R = X_{k+1} + \dots + X_n$. Alors $S_n^2 \geq S_k^2 + 2S_kR$. La variable $S_k\mathbf{1}_{A_k}$ ne dépend que de $X_1, \dots, X_k$ : elle est indépendante de $R$ (lemme des coalitions), et toutes deux sont de carré intégrable. Donc $\mathbb{E}(S_k\mathbf{1}_{A_k}R) = \mathbb{E}(S_k\mathbf{1}_{A_k})\mathbb{E}(R) = 0$, d'où l'inégalité.
**b)** Les $A_k$ sont deux à deux disjoints, de réunion $\{\max_{k \leq n}|S_k| \geq a\}$. Sur $A_k$, $S_k^2 \geq a^2$. Donc
$$\operatorname{Var}(S_n) = \mathbb{E}(S_n^2) \geq \sum_{k=1}^n\mathbb{E}(S_n^2\mathbf{1}_{A_k}) \geq \sum_{k=1}^n\mathbb{E}(S_k^2\mathbf{1}_{A_k}) \geq a^2\sum_{k=1}^n\mathbb{P}(A_k).$$

**2.** *Dans $L^2$* : pour $m < n$, $\mathbb{E}((S_n - S_m)^2) = \sum_{k=m+1}^n\operatorname{Var}(X_k)$, donc $(S_n)$ est de Cauchy dans $L^2$, complet.
*Presque sûrement* : soit $\eta > 0$. On applique 1 b) à $X_{m+1}, \dots, X_N$ : $\mathbb{P}\big(\max_{m < k \leq N}|S_k - S_m| \geq \eta\big) \leq \frac{1}{\eta^2}\sum_{k > m}\operatorname{Var}(X_k)$. On fait tendre $N$ vers $+\infty$ (événements croissants) :
$$\mathbb{P}\Big(\sup_{k > m}|S_k - S_m| > \eta\Big) \leq \frac{1}{\eta^2}\sum_{k > m}\operatorname{Var}(X_k) \xrightarrow[m \to +\infty]{} 0.$$
Soit $W_m = \sup_{k, l \geq m}|S_k - S_l|$ : cette suite décroît vers une limite $W \geq 0$, et $W_m \leq 2\sup_{k > m}|S_k - S_m|$. Donc $\mathbb{P}(W > 2\eta) \leq \mathbb{P}(W_m > 2\eta) \to 0$ pour tout $\eta > 0$ : $W = 0$ presque sûrement, et $(S_n)$ est presque sûrement une suite de Cauchy.

**3.** Soit $r_n = \sum_{k=1}^n\frac{x_k}{b_k}$, $r_0 = 0$, et $\ell$ la limite de $(r_n)$. Une transformation d'Abel donne
$$\sum_{k=1}^nx_k = \sum_{k=1}^nb_k(r_k - r_{k-1}) = b_nr_n - \sum_{k=1}^{n-1}(b_{k+1} - b_k)r_k.$$
Divisons par $b_n$. Le premier terme tend vers $\ell$. Le second est $\frac{b_n - b_1}{b_n}$ fois la moyenne de $r_1, \dots, r_{n-1}$ pondérée par les poids positifs $b_{k+1} - b_k$, dont la somme $b_n - b_1$ tend vers $+\infty$ : par le théorème de Cesàro pondéré, il tend vers $\ell$. La différence tend vers $0$.

**4.** Les variables $\frac{X_n}{n}$ sont indépendantes, centrées, et la série de leurs variances converge. D'après 2, $\sum\frac{X_n}{n}$ converge presque sûrement ; la question 3, avec $b_n = n$, appliquée pour presque tout $\omega$, donne $\frac{S_n}{n} \to 0$.

**5.** On développe $S_n^4$. Par indépendance et comme $\mathbb{E}(\varepsilon_k) = \mathbb{E}(\varepsilon_k^3) = 0$, seuls subsistent les termes $a_k^4$ et les termes $a_i^2a_j^2$ avec $i < j$, de coefficient $\binom{4}{2} = 6$ :
$$\mathbb{E}(S_n^4) = \sum_ka_k^4 + 6\sum_{i < j}a_i^2a_j^2 = 3V_n^2 - 2\sum_ka_k^4 \leq 3V_n^2.$$

**6.** $\mathbb{E}(Z) = \mathbb{E}(Z\mathbf{1}_{Z < \mathbb{E}(Z)/2}) + \mathbb{E}(Z\mathbf{1}_{Z \geq \mathbb{E}(Z)/2}) \leq \frac{\mathbb{E}(Z)}{2} + \sqrt{\mathbb{E}(Z^2)\,\mathbb{P}\big(Z \geq \tfrac{1}{2}\mathbb{E}(Z)\big)}$ par l'inégalité de Cauchy-Schwarz. Donc $\frac{\mathbb{E}(Z)}{2} \leq \sqrt{\mathbb{E}(Z^2)\,\mathbb{P}(Z \geq \frac{1}{2}\mathbb{E}(Z))}$, et on élève au carré.

**7.** Si $\sum a_n^2 < +\infty$, la question 2 s'applique, car $\operatorname{Var}(a_n\varepsilon_n) = a_n^2$.
Supposons $V_n \to +\infty$. Avec $Z = S_n^2$, $\mathbb{E}(Z) = V_n$ et $\mathbb{E}(Z^2) \leq 3V_n^2$ : pour $n$ assez grand, $\mathbb{P}\big(S_n^2 \geq \frac{V_n}{2}\big) \geq \frac{1}{12}$. Notons $B_n = \{S_n^2 \geq \frac{V_n}{2}\}$. Par continuité décroissante, $\mathbb{P}(\limsup B_n) = \lim_n\mathbb{P}\big(\bigcup_{k \geq n}B_k\big) \geq \frac{1}{12}$. Sur $\limsup B_n$, la suite $(S_n)$ n'est pas bornée, donc diverge. La probabilité de divergence est strictement positive. Or l'événement « $\sum a_n\varepsilon_n$ converge » est asymptotique : il est de probabilité $0$ ou $1$ (loi du 0-1 de Kolmogorov). Sa probabilité est donc $0$.

**8.** D'après 7, $\sum\frac{\varepsilon_n}{n^\alpha}$ converge presque sûrement si et seulement si $\sum\frac{1}{n^{2\alpha}} < +\infty$, soit **$\alpha > \frac{1}{2}$**. La convergence absolue équivaut à $\sum\frac{1}{n^\alpha} < +\infty$, soit $\alpha > 1$. Enfin, pour $\alpha > \frac{1}{2}$, la question 3 avec $x_n = \varepsilon_n$ et $b_n = n^\alpha$ donne $\frac{1}{n^\alpha}\sum_{k=1}^n\varepsilon_k \to 0$ presque sûrement : c'est mieux que la loi forte, qui correspond à $\alpha = 1$, et le théorème central limite montre que $\alpha = \frac{1}{2}$ est exclu. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Cette hypothèse suffit et simplifie la preuve, mais la loi forte de Kolmogorov demande moins.`,
      r`Une variable de loi exponentielle n'est pas bornée, et sa moyenne empirique converge pourtant presque sûrement.`,
      r`Cette hypothèse sert dans une preuve classique, avec le lemme de Borel-Cantelli, mais elle n'est pas nécessaire.`
    ],
    5: [
      r`Calculez $\mathbb{E}(X_n) = n \times \mathbb{P}\left(U < \frac{1}{n^2}\right)$ : que devient-elle ?`,
      r`Fixez $U(\omega) > 0$ : à partir de quel rang $X_n(\omega)$ est-il nul ? Calculez ensuite $\mathbb{E}(X_n^2)$.`,
      r`Fixez $U(\omega) > 0$ : que vaut $X_n(\omega)$ quand $n$ est assez grand ?`
    ],
    10: [
      r`Si $N$ suit la loi $\mathcal{N}(0, 1)$, que vaut $\operatorname{Var}(2N)$ ? Un facteur sort-il tel quel d'une variance ?`,
      r`La limite de $(Y_n)$ est une constante : elle a donc lieu aussi en probabilité. Quel lemme s'applique alors ?`,
      r`On sait seulement que $(X_n)$ converge en loi. Avec $Y_n = 2$ pour tout $n$, peut-on obtenir mieux pour le produit ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
