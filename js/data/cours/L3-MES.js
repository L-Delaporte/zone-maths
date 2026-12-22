/**
 * Cours L3-MES : mesure et intégrale de Lebesgue. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-MES'] = {
    title: 'Théorie de la Mesure et Intégration de Lebesgue',
    domain: 'Théorie de la Mesure',
    intro: r`Comment mesurer la « taille » d'un ensemble compliqué, comme l'ensemble des nombres rationnels ? Et quand peut-on écrire $\lim \int f_n = \int \lim f_n$ ? L'intégrale de Riemann répond mal à ces deux questions.

La théorie de Lebesgue y répond avec une seule idée : on définit d'abord la **mesure** des ensembles, puis on intègre une fonction en regroupant les points où elle prend **des valeurs voisines**. On obtient des théorèmes de convergence très simples à utiliser. C'est aussi le langage des probabilités.`,
    prerequis: [
      { id: 'L1-LOG', pour: 'réunions, intersections, ensembles dénombrables' },
      { id: 'L1-INT', pour: 'calcul d\'intégrales sur un segment' },
      { id: 'L2-RIE', pour: 'intégrales impropres' },
      { id: 'L2-SER', pour: 'séries à termes positifs' },
      { id: 'L2-MUL', pour: 'intégrales doubles (partie 8)' }
    ],
    objectives: [
      r`Définir une tribu, une mesure positive et la mesure de Lebesgue ; reconnaître un ensemble négligeable.`,
      r`Construire l'intégrale : fonctions étagées, fonctions positives, fonctions intégrables.`,
      r`Démontrer la convergence monotone et l'inégalité de Markov.`,
      r`Appliquer le lemme de Fatou et la convergence dominée ; trouver une domination.`,
      r`Étudier la continuité et la dérivabilité d'une intégrale à paramètre.`,
      r`Calculer une intégrale double en justifiant Tonelli ou Fubini.`,
      r`Utiliser les espaces $L^p$ et les inégalités de Hölder et de Minkowski.`
    ],
    keyPoints: [
      {
        title: r`1. L'idée : découper l'axe des ordonnées`,
        content: r`Pour calculer une aire sous une courbe, Riemann découpe l'axe des **abscisses** en petits intervalles. Lebesgue découpe l'axe des **ordonnées**.

<svg class="geo-svg-figure" viewBox="0 0 420 235" width="420" height="235" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La même courbe deux fois. À gauche, Riemann : on découpe l'axe horizontal et on empile des colonnes verticales. À droite, Lebesgue : on découpe l'axe vertical et on superpose des bandes horizontales, une par niveau." xmlns="http://www.w3.org/2000/svg"><path d="M50.6 204 L50.6 135.1 L71.3 135.1 L71.3 204 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/><path d="M71.3 204 L71.3 85.9 L91.9 85.9 L91.9 204 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/><path d="M91.9 204 L91.9 56.4 L112.5 56.4 L112.5 204 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/><path d="M112.5 204 L112.5 56.4 L133.1 56.4 L133.1 204 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/><path d="M133.1 204 L133.1 85.9 L153.8 85.9 L153.8 204 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/><path d="M153.8 204 L153.8 135.1 L174.4 135.1 L174.4 204 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-linejoin="round"/><path d="M251.1 204 L251.1 164.6 L393.9 164.6 L393.9 204 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--fig-orange, #b45309)" stroke-width="1.4" stroke-linejoin="round"/><line x1="236" y1="164.6" x2="244" y2="164.6" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M264.2 164.6 L264.2 125.3 L380.8 125.3 L380.8 164.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--fig-orange, #b45309)" stroke-width="1.4" stroke-linejoin="round"/><line x1="236" y1="125.3" x2="244" y2="125.3" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M281.3 125.3 L281.3 85.9 L363.8 85.9 L363.8 125.3 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.2" stroke="var(--fig-orange, #b45309)" stroke-width="1.4" stroke-linejoin="round"/><line x1="236" y1="85.9" x2="244" y2="85.9" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="22" y1="204" x2="203" y2="204" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="30" y1="212" x2="30" y2="34" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="232" y1="204" x2="413" y2="204" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="240" y1="212" x2="240" y2="34" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M30 204 L32.1 196.2 L34.1 188.7 L36.2 181.3 L38.3 174.1 L40.3 167.1 L42.4 160.3 L44.4 153.7 L46.5 147.3 L48.6 141.1 L50.6 135.1 L52.7 129.3 L54.8 123.7 L56.8 118.3 L58.9 113.1 L60.9 108.1 L63 103.3 L65.1 98.6 L67.1 94.2 L69.2 90 L71.3 85.9 L73.3 82.1 L75.4 78.5 L77.4 75 L79.5 71.8 L81.6 68.7 L83.6 65.9 L85.7 63.2 L87.8 60.8 L89.8 58.5 L91.9 56.4 L93.9 54.6 L96 52.9 L98.1 51.4 L100.1 50.1 L102.2 49.1 L104.3 48.2 L106.3 47.5 L108.4 47 L110.4 46.7 L112.5 46.6 L114.6 46.7 L116.6 47 L118.7 47.5 L120.8 48.2 L122.8 49.1 L124.9 50.1 L126.9 51.4 L129 52.9 L131.1 54.6 L133.1 56.4 L135.2 58.5 L137.3 60.8 L139.3 63.2 L141.4 65.9 L143.4 68.7 L145.5 71.8 L147.6 75 L149.6 78.5 L151.7 82.1 L153.8 85.9 L155.8 90 L157.9 94.2 L159.9 98.6 L162 103.3 L164.1 108.1 L166.1 113.1 L168.2 118.3 L170.3 123.7 L172.3 129.3 L174.4 135.1 L176.4 141.1 L178.5 147.3 L180.6 153.7 L182.6 160.3 L184.7 167.1 L186.8 174.1 L188.8 181.3 L190.9 188.7 L192.9 196.2 L195 204" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.4" stroke-linejoin="round"/><path d="M240 204 L242.1 196.2 L244.1 188.7 L246.2 181.3 L248.3 174.1 L250.3 167.1 L252.4 160.3 L254.4 153.7 L256.5 147.3 L258.6 141.1 L260.6 135.1 L262.7 129.3 L264.8 123.7 L266.8 118.3 L268.9 113.1 L270.9 108.1 L273 103.3 L275.1 98.6 L277.1 94.2 L279.2 90 L281.3 85.9 L283.3 82.1 L285.4 78.5 L287.4 75 L289.5 71.8 L291.6 68.7 L293.6 65.9 L295.7 63.2 L297.8 60.8 L299.8 58.5 L301.9 56.4 L303.9 54.6 L306 52.9 L308.1 51.4 L310.1 50.1 L312.2 49.1 L314.3 48.2 L316.3 47.5 L318.4 47 L320.4 46.7 L322.5 46.6 L324.6 46.7 L326.6 47 L328.7 47.5 L330.8 48.2 L332.8 49.1 L334.9 50.1 L336.9 51.4 L339 52.9 L341.1 54.6 L343.1 56.4 L345.2 58.5 L347.3 60.8 L349.3 63.2 L351.4 65.9 L353.4 68.7 L355.5 71.8 L357.6 75 L359.6 78.5 L361.7 82.1 L363.8 85.9 L365.8 90 L367.9 94.2 L369.9 98.6 L372 103.3 L374.1 108.1 L376.1 113.1 L378.2 118.3 L380.3 123.7 L382.3 129.3 L384.4 135.1 L386.4 141.1 L388.5 147.3 L390.6 153.7 L392.6 160.3 L394.7 167.1 L396.8 174.1 L398.8 181.3 L400.9 188.7 L402.9 196.2 L405 204" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.4" stroke-linejoin="round"/><text x="112.5" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">Riemann</text><text x="322.5" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">Lebesgue</text><text x="112.5" y="226" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">on découpe x</text><text x="322.5" y="226" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle">on découpe y</text></svg>

:::idee
Imagine un tas de pièces à compter. On peut les ajouter une par une, dans l'ordre où elles arrivent. On peut aussi les trier par valeur, compter chaque tas, puis multiplier. Lebesgue trie par valeur.
:::

Pour cela, il faut savoir mesurer l'ensemble des $x$ où $f$ prend certaines valeurs. Cet ensemble peut être bien plus compliqué qu'un intervalle.

:::exemple Une fonction que Riemann ne sait pas intégrer
Soit $f(x) = 1$ si $x$ est rationnel et $f(x) = 0$ sinon, pour $x \in [0 ; 1]$. Tout petit intervalle contient des rationnels et des irrationnels. Les sommes de Riemann par défaut valent donc $0$ et celles par excès valent $1$ : $f$ n'est pas intégrable au sens de Riemann.

Avec Lebesgue : $f$ vaut $1$ sur $\mathbb{Q} \cap [0 ; 1]$, dont la longueur est $0$, et $0$ ailleurs. Son intégrale est $1 \times 0 + 0 \times 1 = 0$.
:::

Il reste à donner un sens précis à « longueur d'un ensemble ». C'est l'objet des deux parties suivantes.

:::question Une fonction $f$ sur $[0 ; 3]$ vaut $5$ sur un ensemble de longueur $2$ et $1$ sur le reste. Quelle est son intégrale ?
$5 \times 2 + 1 \times 1 = 11$. La forme exacte de l'ensemble n'a pas d'importance : seule sa longueur compte.
:::`
      },
      {
        title: r`2. Tribus et mesures positives`,
        content: r`On ne peut pas toujours mesurer **toutes** les parties d'un ensemble (voir la partie 3). On fixe donc la liste des parties que l'on mesure.

:::definition Tribu
Une **tribu** sur un ensemble $X$ est un ensemble $\mathcal{T}$ de parties de $X$ tel que :
• $X \in \mathcal{T}$ ;
• si $A \in \mathcal{T}$, alors son complémentaire est dans $\mathcal{T}$ ;
• si $A_0, A_1, A_2, \dots$ sont dans $\mathcal{T}$, alors $\bigcup\limits_n A_n \in \mathcal{T}$.

Les éléments de $\mathcal{T}$ sont les parties **mesurables**.
:::

En passant au complémentaire, une tribu est aussi stable par intersection dénombrable.

:::exemple
Sur $X = \{1, 2, 3, 4\}$, la plus petite tribu qui contient $\{1\}$ est $\{\emptyset, \{1\}, \{2, 3, 4\}, X\}$. On dit qu'elle est **engendrée** par $\{1\}$.
:::

:::definition Tribu borélienne
La **tribu borélienne** $\mathcal{B}(\mathbb{R})$ est la plus petite tribu qui contient tous les ouverts de $\mathbb{R}$. Elle est aussi engendrée par les intervalles $]a ; b]$. Ses éléments sont les **boréliens**. On définit de même $\mathcal{B}(\mathbb{R}^n)$.
:::

Les intervalles, les ouverts, les fermés, $\mathbb{Q}$ et tous les ensembles usuels sont des boréliens.

:::definition Mesure positive
Une **mesure positive** sur $(X, \mathcal{T})$ est une application $\mu : \mathcal{T} \to [0 ; +\infty]$ telle que $\mu(\emptyset) = 0$ et, pour toute suite $(A_n)$ de parties mesurables **deux à deux disjointes**,
$$\mu\left(\bigcup_n A_n\right) = \sum_n \mu(A_n).$$
Cette propriété s'appelle la **$\sigma$-additivité**.
:::

:::exemple Trois mesures
• **Mesure de comptage** : $\mu(A)$ est le nombre d'éléments de $A$. Intégrer pour cette mesure sur $\mathbb{N}$, c'est calculer une somme de série.
• **Mesure de Dirac** en $a$ : $\delta_a(A) = 1$ si $a \in A$, et $0$ sinon.
• **Probabilité** : une mesure telle que $\mu(X) = 1$.
:::

:::propriete Règles de calcul
• **Croissance** : si $A \subset B$, alors $\mu(A) \le \mu(B)$.
• **Sous-additivité** : $\mu\left(\bigcup\limits_n A_n\right) \le \sum\limits_n \mu(A_n)$, même si les $A_n$ se chevauchent.
• **Suite croissante** : si $A_n \subset A_{n+1}$, alors $\mu\left(\bigcup\limits_n A_n\right) = \lim\limits_n \mu(A_n)$.
• **Suite décroissante** : si $A_{n+1} \subset A_n$ **et** $\mu(A_0) < +\infty$, alors $\mu\left(\bigcap\limits_n A_n\right) = \lim\limits_n \mu(A_n)$.
:::

:::demonstration de la règle pour une suite croissante
1. On pose $B_0 = A_0$ et $B_n = A_n \setminus A_{n-1}$ pour $n \ge 1$. Les $B_n$ sont disjoints, et $A_n = B_0 \cup \dots \cup B_n$.
2. Les $A_n$ et les $B_n$ ont la même réunion. Donc $\mu\left(\bigcup A_n\right) = \sum\limits_{k=0}^{+\infty} \mu(B_k)$.
3. Les sommes partielles de cette série sont $\sum\limits_{k=0}^n \mu(B_k) = \mu(A_n)$. D'où le résultat.
:::

:::contre-exemple Sans la condition $\mu(A_0) < +\infty$
Avec la longueur sur $\mathbb{R}$, $A_n = [n ; +\infty[$ est une suite décroissante d'intersection vide. Mais $\mu(A_n) = +\infty$ pour tout $n$, qui ne tend pas vers $\mu(\emptyset) = 0$.
:::

:::question Pour la mesure de comptage sur $\mathbb{N}$, que vaut $\mu(\{n \mid n^2 < 20\})$ ?
Les entiers concernés sont $0, 1, 2, 3, 4$ : la mesure est $5$.
:::`
      },
      {
        title: r`3. La mesure de Lebesgue et les ensembles négligeables`,
        content: r`:::theoreme Mesure de Lebesgue (admis)
Il existe une unique mesure $\lambda$ sur $\mathcal{B}(\mathbb{R})$ telle que $\lambda(]a ; b]) = b - a$ pour tous $a \le b$. Elle est **invariante par translation** : $\lambda(A + t) = \lambda(A)$.
:::

C'est la « longueur ». Un point est contenu dans des intervalles aussi courts que l'on veut, donc $\lambda(\{a\}) = 0$. Ainsi $[a ; b]$, $]a ; b[$ et $]a ; b]$ ont la même mesure. En dimension $2$, on a de même l'aire ; en dimension $3$, le volume.

:::definition Négligeable, presque partout
Un ensemble est **négligeable** s'il est contenu dans un ensemble mesurable de mesure nulle. Une propriété est vraie **presque partout** (p.p.) si elle est vraie en dehors d'un ensemble négligeable.
:::

:::propriete
Toute partie dénombrable de $\mathbb{R}$ est négligeable. En particulier, $\lambda(\mathbb{Q}) = 0$.
:::

:::demonstration
Une partie dénombrable est une réunion $\bigcup_n \{x_n\}$ de points. Par sous-additivité, sa mesure est au plus $\sum_n \lambda(\{x_n\}) = \sum_n 0 = 0$.
:::

:::exemple
La fonction égale à $1$ sur $\mathbb{Q}$ et à $0$ ailleurs est **nulle presque partout**, bien que $\mathbb{Q}$ soit dense dans $\mathbb{R}$.
:::

:::exemple Un ensemble négligeable et non dénombrable
On part de $[0 ; 1]$ et on retire le tiers central ouvert. On recommence avec chaque segment restant, sans fin. Ce qui reste est l'**ensemble de Cantor**.

Après $n$ étapes, il reste $2^n$ segments de longueur $\frac{1}{3^n}$, donc une longueur totale $\left(\frac{2}{3}\right)^n \to 0$ : l'ensemble de Cantor est négligeable. Pourtant il contient tous les nombres $\sum_{k \ge 1} \frac{c_k}{3^k}$ avec $c_k \in \{0 ; 2\}$, et il y en a une infinité non dénombrable.
:::

:::remarque Peut-on mesurer toutes les parties de $\mathbb{R}$ ?
Non. Avec l'axiome du choix, on construit une partie qui n'a pas de longueur possible (voir le devoir « Un ensemble non mesurable : la construction de Vitali »).

La **tribu de Lebesgue** $\mathcal{L}$ est un peu plus grande que celle des boréliens : ses éléments sont les $A \cup N$, avec $A$ borélien et $N$ négligeable, et $\lambda(A \cup N) = \lambda(A)$. On a $\mathcal{B}(\mathbb{R}) \subsetneq \mathcal{L} \subsetneq \mathcal{P}(\mathbb{R})$.
:::

:::question Que vaut la mesure de $\left([0 ; 2] \setminus \mathbb{Q}\right) \cup \{5\}$ ?
Elle vaut $2$. Retirer $\mathbb{Q}$ et ajouter un point ne change pas la mesure, car ces ensembles sont négligeables.
:::`
      },
      {
        title: r`4. Construire l'intégrale en trois étapes`,
        content: r`Dans cette partie, $(X, \mathcal{T}, \mu)$ est un ensemble muni d'une tribu et d'une mesure. On note $\mathbf{1}_A$ la fonction égale à $1$ sur $A$ et à $0$ ailleurs.

:::definition Fonction mesurable
$f : X \to \mathbb{R}$ est **mesurable** si $f^{-1}(B) \in \mathcal{T}$ pour tout borélien $B$. Il suffit de le vérifier pour les intervalles $]a ; +\infty[$.
:::

En pratique, toutes les fonctions usuelles le sont. Les fonctions continues sur $\mathbb{R}$ sont mesurables. Les sommes, produits, limites simples et bornes supérieures de suites de fonctions mesurables le sont aussi.

**Étape 1 : les fonctions étagées positives.** Elles ne prennent qu'un nombre fini de valeurs $c_1, \dots, c_m \ge 0$, sur des ensembles mesurables $A_1, \dots, A_m$ disjoints.

:::definition Intégrale d'une fonction étagée positive
$$\int \left(\sum_{i=1}^m c_i\mathbf{1}_{A_i}\right) d\mu = \sum_{i=1}^m c_i\,\mu(A_i),$$
avec la convention $0 \times \infty = 0$.
:::

**Étape 2 : les fonctions mesurables positives.** On les approche par en dessous.

:::definition Intégrale d'une fonction positive
Pour $f : X \to [0 ; +\infty]$ mesurable,
$$\int f \, d\mu = \sup_{0 \le \varphi \le f} \int \varphi \, d\mu,$$
où $\varphi$ décrit les fonctions **étagées positives** qui restent en dessous de $f$. C'est un nombre de $[0 ; +\infty]$.
:::

:::propriete Une suite de fonctions étagées qui convient toujours
On pose $\varphi_n = \min\left(n, \, 2^{-n}\lfloor 2^nf \rfloor\right)$. La suite $(\varphi_n)$ est **croissante**, formée de fonctions étagées positives, et converge simplement vers $f$.
:::

:::exemple
Pour $f(x) = x^2$ sur $[0 ; 1]$, $\varphi_2$ arrondit $x^2$ au quart inférieur. Elle vaut $\frac{1}{4}$, $\frac{1}{2}$, $\frac{3}{4}$ sur $\left[\sqrt{\tfrac{1}{4}} ; \sqrt{\tfrac{1}{2}}\right[$, $\left[\sqrt{\tfrac{1}{2}} ; \sqrt{\tfrac{3}{4}}\right[$, $\left[\sqrt{\tfrac{3}{4}} ; 1\right[$. Son intégrale est environ $0{,}232$.
:::

Le programme suivant calcule $\int \varphi_n$ pour $f(x) = x^2$. Une bande de hauteur $\frac{1}{2^n}$ au niveau $\frac{k}{2^n}$ a pour longueur $1 - \sqrt{\frac{k}{2^n}}$.
` + py(`from math import sqrt

def integrale(n):
    N = 2**n
    bandes = [1 - sqrt(k / N) for k in range(1, N)]
    return sum(bandes) / N

for n in [1, 2, 4, 8, 16]:
    print(n, round(integrale(n), 5))
# les valeurs augmentent vers 1/3`) + r`
**Étape 3 : les fonctions de signe quelconque.** On note $f^+ = \max(f, 0)$ et $f^- = \max(-f, 0)$. Alors $f = f^+ - f^-$ et $\lvert f \rvert = f^+ + f^-$.

:::definition Fonction intégrable
Une fonction **mesurable** $f$ est **intégrable** si $\int \lvert f \rvert \, d\mu < +\infty$. On pose alors $\int f \, d\mu = \int f^+ \, d\mu - \int f^- \, d\mu$.
:::

:::propriete
Pour $f$ et $g$ intégrables et $\alpha, \beta$ réels :
• $\int (\alpha f + \beta g) = \alpha\int f + \beta\int g$ ;
• si $f \le g$ presque partout, alors $\int f \le \int g$ ;
• $\left\lvert\int f\right\rvert \le \int \lvert f \rvert$ ;
• si $f = g$ presque partout, alors $\int f = \int g$.
:::

:::theoreme Inégalité de Markov
Pour $f \ge 0$ mesurable et $a > 0$ : $\mu(\{f \ge a\}) \le \frac{1}{a}\int f \, d\mu$.
:::

:::demonstration
On a $a\,\mathbf{1}_{\{f \ge a\}} \le f$ en tout point. On intègre : $a\,\mu(\{f \ge a\}) \le \int f \, d\mu$.
:::

:::corollaire
Si $f \ge 0$ et $\int f \, d\mu = 0$, alors $f = 0$ presque partout.
:::

:::demonstration
Pour tout $k \ge 1$, $\mu\left(\left\{f \ge \frac{1}{k}\right\}\right) \le k\int f \, d\mu = 0$. Or $\{f > 0\}$ est la réunion de ces ensembles : sa mesure est nulle par sous-additivité.
:::

:::remarque Lien avec l'intégrale de Riemann
• Une fonction intégrable au sens de Riemann sur un segment l'est au sens de Lebesgue, et les deux intégrales sont égales. Les calculs de primitives restent donc valables.
• Une intégrale impropre **absolument** convergente est une intégrale de Lebesgue. Une intégrale seulement semi-convergente, comme $\int_1^{+\infty} \frac{\sin x}{x} \, dx$, n'en est pas une.
:::

:::question Une fonction $f \ge 0$ vérifie $\int f \, d\lambda = 6$. Que peut-on dire de $\lambda(\{f \ge 3\})$ ?
Par Markov, $\lambda(\{f \ge 3\}) \le \frac{6}{3} = 2$.
:::`
      },
      {
        title: r`5. La convergence monotone : le cas des fonctions positives`,
        content: r`:::theoreme Convergence monotone (Beppo Levi)
Soit $(f_n)$ une suite **croissante** de fonctions mesurables **positives**, et $f$ sa limite simple. Alors
$$\lim_{n \to \infty} \int f_n \, d\mu = \int f \, d\mu,$$
que ces quantités soient finies ou infinies.
:::

:::demonstration
1. $f$ est mesurable, comme limite de fonctions mesurables. Comme $f_n \le f_{n+1} \le f$, la suite $\left(\int f_n\right)$ est croissante et a une limite $L \le \int f$.
2. Soit $\varphi = \sum\limits_{i=1}^m c_i\mathbf{1}_{A_i}$ étagée avec $0 \le \varphi \le f$, et $c \in \, ]0 ; 1[$. On pose $E_n = \{x \mid f_n(x) \ge c\,\varphi(x)\}$.
3. La suite $(E_n)$ est croissante. Sa réunion est $X$ : si $\varphi(x) = 0$, alors $x \in E_0$ ; sinon $c\,\varphi(x) < f(x) = \lim f_n(x)$, donc $x \in E_n$ pour $n$ assez grand.
4. On a $\int f_n \ge \int f_n\mathbf{1}_{E_n} \ge c\sum\limits_{i=1}^m c_i\,\mu(A_i \cap E_n)$.
5. Par la règle des suites croissantes, $\mu(A_i \cap E_n) \to \mu(A_i)$. Donc $L \ge c\int \varphi$.
6. On fait tendre $c$ vers $1$ : $L \ge \int \varphi$. En prenant la borne supérieure sur $\varphi$, $L \ge \int f$. Finalement $L = \int f$.
:::

:::corollaire Série de fonctions positives
Si les fonctions $g_n$ sont mesurables et **positives**, alors
$$\int \left(\sum_n g_n\right) d\mu = \sum_n \int g_n \, d\mu.$$
:::

On applique le théorème aux sommes partielles, qui forment une suite croissante. Il n'y a **aucune** autre condition à vérifier.

:::exemple
Pour $x > 0$, $\frac{1}{e^x - 1} = \sum\limits_{n \ge 1} e^{-nx}$, somme de termes positifs. Donc
$$\begin{aligned} \int_0^{+\infty} \frac{x}{e^x - 1} \, dx &= \sum_{n \ge 1} \int_0^{+\infty} xe^{-nx} \, dx \\ &= \sum_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}. \end{aligned}$$
:::

:::contre-exemple Sans la croissance
$f_n = \mathbf{1}_{[n ; +\infty[}$ est une suite positive, mais **décroissante**. Elle tend vers $0$ en tout point, alors que $\int f_n \, d\lambda = +\infty$ pour tout $n$.
:::

:::question Que vaut $\lim\limits_{n \to \infty} \int_0^1 \left(1 - x^n\right) dx$ ? Justifier avec la convergence monotone.
Pour $x \in [0 ; 1[$, la suite $1 - x^n$ est positive, croissante et tend vers $1$. Le point $1$ est négligeable. La limite est $\int_0^1 1 \, dx = 1$. Vérification : $\int_0^1 (1 - x^n) \, dx = 1 - \frac{1}{n + 1}$.
:::`
      },
      {
        title: r`6. Fatou et la convergence dominée`,
        content: r`Les fonctions ne sont pas toujours positives, ni la suite croissante. Commençons par voir ce qui peut mal se passer.

:::contre-exemple La masse se concentre en un point
Sur $]0 ; 1]$, on prend $f_n = n\,\mathbf{1}_{]0 ; 1/n[}$. Pour tout $x > 0$, $f_n(x) = 0$ dès que $n \ge \frac{1}{x}$ : la suite tend vers $0$ partout. Mais $\int f_n = n \times \frac{1}{n} = 1$ ne tend pas vers $0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Les fonctions n fois l'indicatrice de l'intervalle ouvert de 0 à 1 sur n, pour n = 2, 3 et 6. Les rectangles deviennent plus hauts et plus étroits, mais leur aire reste égale à 1. La courbe de 1/x passe par tous leurs coins." xmlns="http://www.w3.org/2000/svg"><path d="M45 228 L45 161.3 L204.7 161.3 L204.7 228 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.13" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 228 L45 128 L151.5 128 L151.5 228 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.13" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 228 L45 28 L98.2 28 L98.2 228 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.13" stroke="var(--fig-orange, #b45309)" stroke-width="2.2" stroke-linejoin="round"/><line x1="37" y1="228" x2="390" y2="228" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="45" y1="236" x2="45" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><path d="M95.7 18 L98.9 30.5 L102.1 41.5 L105.3 51.4 L108.5 60.3 L111.7 68.4 L114.9 75.7 L118.1 82.3 L121.3 88.4 L124.5 94.1 L127.7 99.2 L130.9 104 L134.1 108.5 L137.3 112.6 L140.5 116.5 L143.7 120.1 L146.9 123.5 L150.1 126.7 L153.3 129.7 L156.5 132.5 L159.7 135.2 L162.9 137.7 L166.1 140.1 L169.3 142.3 L172.5 144.5 L175.7 146.5 L178.9 148.5 L182.1 150.3 L185.3 152.1 L188.5 153.8 L191.7 155.4 L194.9 157 L198.1 158.4 L201.3 159.9 L204.5 161.2 L207.7 162.5 L210.9 163.8 L214.1 165 L217.3 166.2 L220.5 167.3 L223.7 168.4 L226.9 169.4 L230.1 170.5 L233.3 171.4 L236.5 172.4 L239.7 173.3 L242.9 174.2 L246.1 175 L249.3 175.9 L252.5 176.7 L255.7 177.5 L258.9 178.2 L262.1 178.9 L265.2 179.7 L268.4 180.3 L271.6 181 L274.8 181.7 L278 182.3 L281.2 182.9 L284.4 183.5 L287.6 184.1 L290.8 184.7 L294 185.2 L297.2 185.8 L300.4 186.3 L303.6 186.8 L306.8 187.3 L310 187.8 L313.2 188.3 L316.4 188.8 L319.6 189.2 L322.8 189.7 L326 190.1 L329.2 190.5 L332.4 191 L335.6 191.4 L338.8 191.8 L342 192.2 L345.2 192.5 L348.4 192.9 L351.6 193.3 L354.8 193.6 L358 194 L361.2 194.3 L364.4 194.7 L367.6 195 L370.8 195.3 L374 195.6 L377.2 195.9 L380.4 196.3 L383.6 196.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-dasharray="6 4" stroke-linejoin="round"/><text x="112.2" y="38" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" font-weight="700">n = 6</text><text x="161.5" y="126.3" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" font-weight="700">n = 3</text><text x="214.7" y="159.7" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" font-weight="700">n = 2</text><text x="294.2" y="178" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">y = 1/x</text><line x1="98.2" y1="224" x2="98.2" y2="232" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="98.2" y="248" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">1/6</text><line x1="151.5" y1="224" x2="151.5" y2="232" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="151.5" y="248" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">1/3</text><line x1="204.7" y1="224" x2="204.7" y2="232" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="204.7" y="248" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">1/2</text><line x1="364.4" y1="224" x2="364.4" y2="232" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="364.4" y="248" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">1</text></svg>

:::theoreme Lemme de Fatou
Pour toute suite $(f_n)$ de fonctions mesurables **positives**,
$$\int \liminf_{n} f_n \, d\mu \le \liminf_{n} \int f_n \, d\mu.$$
:::

Rappel : $\liminf\limits_n u_n = \lim\limits_{n \to \infty} \left(\inf\limits_{k \ge n} u_k\right)$. Elle existe toujours, et elle est égale à la limite quand la suite converge. Autrement dit, à la limite, on peut perdre de la masse mais jamais en gagner.

:::demonstration
1. On pose $g_n = \inf\limits_{k \ge n} f_k$. La suite $(g_n)$ est positive, croissante, et tend vers $\liminf f_n$.
2. Par convergence monotone, $\int g_n \to \int \liminf f_n$.
3. Or $g_n \le f_n$, donc $\int g_n \le \int f_n$. On passe à la limite inférieure.
:::

:::theoreme Convergence dominée (Lebesgue)
Soit $(f_n)$ une suite de fonctions mesurables qui converge presque partout vers une fonction mesurable $f$. On suppose qu'il existe une fonction $g$ **intégrable** et **indépendante de $n$** telle que, pour tout $n$,
$$\lvert f_n \rvert \le g \quad \text{presque partout.}$$
Alors $f$ est intégrable, $\int \lvert f_n - f \rvert \, d\mu \to 0$ et
$$\lim_{n \to \infty} \int f_n \, d\mu = \int f \, d\mu.$$
:::

:::demonstration
1. En passant à la limite, $\lvert f \rvert \le g$ presque partout : $f$ est intégrable.
2. On pose $h_n = 2g - \lvert f_n - f \rvert$. Comme $\lvert f_n - f \rvert \le 2g$, $h_n \ge 0$ presque partout, et $h_n \to 2g$.
3. Le lemme de Fatou donne $\int 2g \le \liminf \int h_n = \int 2g - \limsup \int \lvert f_n - f \rvert$.
4. Le nombre $\int 2g$ est **fini**, on peut le simplifier : $\limsup \int \lvert f_n - f \rvert \le 0$. Donc $\int \lvert f_n - f \rvert \to 0$.
5. Enfin $\left\lvert\int f_n - \int f\right\rvert \le \int \lvert f_n - f \rvert \to 0$.
:::

:::exemple
$\lim\limits_{n \to \infty} \int_0^{+\infty} \frac{e^{-x}}{1 + x^n} \, dx$. La limite simple est $e^{-x}$ si $x < 1$ et $0$ si $x > 1$. On a $\lvert f_n(x) \rvert \le e^{-x}$, intégrable et indépendante de $n$. La limite est donc $\int_0^1 e^{-x} \, dx = 1 - \frac{1}{e}$.
:::

| Situation | Théorème à utiliser |
|:---|:---|
| Suite positive et croissante, ou série de termes positifs | Convergence monotone |
| Suite dominée par une fonction intégrable fixe | Convergence dominée |
| Suite positive seulement, une inégalité suffit | Fatou |

:::question Dans le contre-exemple $f_n = n\,\mathbf{1}_{]0 ; 1/n[}$, quelle est la plus petite fonction qui domine tous les $f_n$ ? Pourquoi ne convient-elle pas ?
C'est $\sup\limits_n f_n(x)$, le plus grand entier strictement inférieur à $\frac{1}{x}$. Elle est supérieure ou égale à $\frac{1}{x} - 1$, qui n'est pas intégrable sur $]0 ; 1]$. Aucune domination n'est donc possible.
:::`
      },
      {
        title: r`7. Intégrales à paramètre`,
        content: r`On étudie $F(x) = \int_\Omega h(x, t) \, d\mu(t)$ pour $x$ dans un intervalle $I$. Pour chaque $x$, on suppose que $t \mapsto h(x, t)$ est mesurable.

:::theoreme Continuité
Si, pour presque tout $t$, $x \mapsto h(x, t)$ est continue sur $I$, et s'il existe $g$ intégrable telle que $\lvert h(x, t) \rvert \le g(t)$ pour tout $x \in I$ et presque tout $t$, alors $F$ est **continue** sur $I$.
:::

:::theoreme Dérivation sous le signe intégrale
On suppose que
• pour tout $x \in I$, $t \mapsto h(x, t)$ est intégrable ;
• pour presque tout $t$, $x \mapsto h(x, t)$ est dérivable sur $I$ ;
• il existe $g_1$ intégrable telle que $\left\lvert\frac{\partial h}{\partial x}(x, t)\right\rvert \le g_1(t)$ pour tout $x \in I$ et presque tout $t$.

Alors $F$ est dérivable sur $I$ et $F'(x) = \int_\Omega \frac{\partial h}{\partial x}(x, t) \, d\mu(t)$.
:::

:::demonstration
**Continuité.** Soit $x_n \to x$. Les fonctions $t \mapsto h(x_n, t)$ convergent presque partout vers $h(x, t)$ et sont dominées par $g$. Par convergence dominée, $F(x_n) \to F(x)$.

**Dérivation.**
1. Soit $x_n \to x$ avec $x_n \neq x$. On pose $q_n(t) = \frac{h(x_n, t) - h(x, t)}{x_n - x}$. Alors $q_n(t) \to \frac{\partial h}{\partial x}(x, t)$.
2. Par l'inégalité des accroissements finis, $\lvert q_n(t) \rvert \le g_1(t)$.
3. Par convergence dominée, $\frac{F(x_n) - F(x)}{x_n - x} = \int q_n \, d\mu \to \int \frac{\partial h}{\partial x}(x, t) \, d\mu(t)$.
:::

:::exemple
$F(x) = \int_0^{+\infty} \cos(xt)\,e^{-t} \, dt$ pour $x \in \mathbb{R}$. On a $\lvert\cos(xt)e^{-t}\rvert \le e^{-t}$ : $F$ est continue. La dérivée partielle est $-t\sin(xt)e^{-t}$, dominée par $te^{-t}$ : $F$ est dérivable. En fait $F(x) = \frac{1}{1 + x^2}$.
:::

:::remarque Une domination locale suffit
La continuité et la dérivabilité se vérifient au voisinage de chaque point. Si la domination échoue sur $]0 ; +\infty[$, on peut la chercher sur $[a ; +\infty[$ ou $[a ; b]$, pour tous $0 < a < b$.
:::

:::question On pose $F(x) = \int_0^{+\infty} \frac{e^{-xt}}{1 + t^2} \, dt$. Sur quel intervalle peut-on montrer la continuité avec une seule domination ?
Sur $[0 ; +\infty[$ : pour $x \ge 0$ et $t \ge 0$, $0 \le \frac{e^{-xt}}{1 + t^2} \le \frac{1}{1 + t^2}$, qui est intégrable sur $[0 ; +\infty[$.
:::`
      },
      {
        title: r`8. Intégrales doubles : Tonelli et Fubini`,
        content: r`Une aire se calcule par tranches verticales ou par tranches horizontales. Le résultat est-il toujours le même ?

:::definition Mesure produit
Soit $(X, \mu)$ et $(Y, \nu)$ deux espaces mesurés **$\sigma$-finis**, c'est-à-dire réunions dénombrables d'ensembles de mesure finie. Il existe une unique mesure $\mu \otimes \nu$ sur $X \times Y$ telle que $(\mu \otimes \nu)(A \times B) = \mu(A)\,\nu(B)$.
:::

Pour la mesure de Lebesgue sur $\mathbb{R}$, on obtient l'**aire** dans $\mathbb{R}^2$.

:::theoreme Tonelli : fonction positive
Si $f : X \times Y \to [0 ; +\infty]$ est mesurable, alors $\iint f \, d(\mu \otimes \nu)$ est égale, dans $[0 ; +\infty]$, à chacune des deux intégrales
$$\begin{gathered} \int_X \left(\int_Y f(x, y) \, d\nu(y)\right) d\mu(x), \\ \int_Y \left(\int_X f(x, y) \, d\mu(x)\right) d\nu(y). \end{gathered}$$
:::

:::theoreme Fubini : fonction intégrable
Si $f$ est **intégrable** sur $X \times Y$, les mêmes égalités sont vraies, et toutes les intégrales sont finies.
:::

:::methode Le bon réflexe
1. Si $f \ge 0$ : Tonelli, sans rien vérifier d'autre que la mesurabilité.
2. Sinon : on calcule ou on majore $\iint \lvert f \rvert$ avec **Tonelli**. Si le résultat est fini, on applique **Fubini** à $f$.
:::

:::exemple L'intégrale de Gauss sans coordonnées polaires
On pose $I = \int_0^{+\infty} e^{-x^2} \, dx$. Avec $y = xu$ dans la seconde intégrale :
$$I^2 = \int_0^{+\infty} e^{-x^2}\left(\int_0^{+\infty} xe^{-x^2u^2} \, du\right) dx.$$
Tout est positif : Tonelli permet d'intégrer d'abord en $x$.
$$\begin{aligned} I^2 &= \int_0^{+\infty} \left(\int_0^{+\infty} xe^{-x^2(1 + u^2)} \, dx\right) du \\ &= \int_0^{+\infty} \frac{du}{2(1 + u^2)} = \frac{\pi}{4}. \end{aligned}$$
Donc $I = \frac{\sqrt{\pi}}{2}$.
:::

:::contre-exemple Sans intégrabilité
Soit $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ sur $]0 ; 1]^2$. Comme $f = \frac{\partial}{\partial y}\left(\frac{y}{x^2 + y^2}\right)$,
$$\int_0^1 \left(\int_0^1 f \, dy\right) dx = \int_0^1 \frac{dx}{1 + x^2} = \frac{\pi}{4}.$$
Or $f(y, x) = -f(x, y)$ : dans l'autre ordre, on trouve $-\frac{\pi}{4}$. Ici $\iint \lvert f \rvert = +\infty$.
:::

:::theoreme Changement de variables
Soit $\Phi : U \to V$ un $\mathcal{C}^1$-difféomorphisme entre ouverts de $\mathbb{R}^n$. Pour $f$ mesurable positive, ou intégrable sur $V$,
$$\int_V f(y) \, dy = \int_U f(\Phi(x))\,\lvert\det J_\Phi(x)\rvert \, dx.$$
:::

:::question Pour des nombres $a_{m,n} \ge 0$, pourquoi a-t-on toujours $\sum_m \sum_n a_{m,n} = \sum_n \sum_m a_{m,n}$ ?
C'est Tonelli pour la mesure de comptage sur $\mathbb{N} \times \mathbb{N}$ : une somme est une intégrale pour cette mesure.
:::`
      },
      {
        title: r`9. Les espaces $L^p$ : mesurer la taille d'une fonction`,
        content: r`:::definition Espace $L^p$
Pour $1 \le p < +\infty$, $L^p(\mu)$ est l'ensemble des fonctions mesurables telles que $\int \lvert f \rvert^p \, d\mu < +\infty$. On **identifie** deux fonctions égales presque partout. On pose
$$\lVert f \rVert_p = \left(\int \lvert f \rvert^p \, d\mu\right)^{1/p}.$$
$L^\infty(\mu)$ est formé des fonctions bornées en dehors d'un ensemble négligeable. $\lVert f \rVert_\infty$ est le plus petit $M$ tel que $\lvert f \rvert \le M$ presque partout.
:::

L'identification est nécessaire : sans elle, $\lVert f \rVert_p = 0$ donnerait seulement $f = 0$ presque partout, et ce ne serait pas une norme.

:::exemple
Sur $]0 ; 1]$, $f(x) = \frac{1}{\sqrt{x}}$ est dans $L^1$, car $\int_0^1 \frac{dx}{\sqrt{x}} = 2$. Elle n'est pas dans $L^2$, car $\int_0^1 \frac{dx}{x} = +\infty$.
:::

:::theoreme Inégalité de Hölder
Soit $p, q \in [1 ; +\infty]$ deux exposants **conjugués** : $\frac{1}{p} + \frac{1}{q} = 1$. Alors
$$\int \lvert fg \rvert \, d\mu \le \lVert f \rVert_p\,\lVert g \rVert_q.$$
Pour $p = q = 2$, c'est l'inégalité de Cauchy-Schwarz.
:::

:::demonstration pour $1 < p < +\infty$
1. **Inégalité de Young** : pour $a, b > 0$, la concavité de $\ln$ donne $\ln\left(\frac{a^p}{p} + \frac{b^q}{q}\right) \ge \frac{1}{p}\ln a^p + \frac{1}{q}\ln b^q = \ln(ab)$. Donc $ab \le \frac{a^p}{p} + \frac{b^q}{q}$, et c'est vrai aussi si $a$ ou $b$ est nul.
2. Si une des normes est nulle, $fg = 0$ presque partout. Si l'une est infinie et l'autre non nulle, il n'y a rien à montrer.
3. Sinon, on applique Young à $a = \frac{\lvert f \rvert}{\lVert f \rVert_p}$ et $b = \frac{\lvert g \rvert}{\lVert g \rVert_q}$, puis on intègre :
$$\frac{1}{\lVert f \rVert_p\lVert g \rVert_q}\int \lvert fg \rvert \, d\mu \le \frac{1}{p} + \frac{1}{q} = 1.$$
:::

:::theoreme Inégalité de Minkowski
$\lVert f + g \rVert_p \le \lVert f \rVert_p + \lVert g \rVert_p$ : c'est l'inégalité triangulaire dans $L^p$.
:::

:::demonstration pour $1 < p < +\infty$
1. $\lvert f + g \rvert^p \le 2^p\left(\lvert f \rvert^p + \lvert g \rvert^p\right)$, donc $f + g \in L^p$. On suppose $\lVert f + g \rVert_p \neq 0$.
2. $\lvert f + g \rvert^p \le \lvert f \rvert\,\lvert f + g \rvert^{p-1} + \lvert g \rvert\,\lvert f + g \rvert^{p-1}$.
3. On intègre et on applique Hölder à chaque terme. Comme $(p - 1)q = p$, la norme $\lVert \cdot \rVert_q$ de $\lvert f + g \rvert^{p-1}$ est $\lVert f + g \rVert_p^{p/q}$. Donc
$$\lVert f + g \rVert_p^p \le \left(\lVert f \rVert_p + \lVert g \rVert_p\right)\lVert f + g \rVert_p^{p/q}.$$
4. On divise, sachant que $p - \frac{p}{q} = 1$.
:::

:::theoreme Riesz-Fischer (admis)
Pour $1 \le p \le +\infty$, $L^p(\mu)$ est un espace de **Banach**. $L^2(\mu)$ est un espace de **Hilbert** pour $\langle f, g \rangle = \int f\overline{g} \, d\mu$.
:::

C'est un grand avantage sur l'intégrale de Riemann : les suites de Cauchy convergent.

:::propriete Inclusions en mesure finie
Si $\mu(X) < +\infty$ et $1 \le p \le q \le +\infty$, alors $L^q(\mu) \subset L^p(\mu)$ et
$$\lVert f \rVert_p \le \mu(X)^{\frac{1}{p} - \frac{1}{q}}\,\lVert f \rVert_q.$$
:::

:::exemple
Sur $[0 ; 2]$ : $\lVert f \rVert_1 \le 2^{1 - 1/2}\lVert f \rVert_2 = \sqrt{2}\,\lVert f \rVert_2$. Il y a égalité pour $f = 1$ : $\lVert f \rVert_1 = 2$ et $\lVert f \rVert_2 = \sqrt{2}$.
:::

:::contre-exemple Sur $\mathbb{R}$, de mesure infinie
$x \mapsto \frac{1}{x}\mathbf{1}_{[1 ; +\infty[}(x)$ est dans $L^2(\mathbb{R})$ mais pas dans $L^1(\mathbb{R})$. À l'inverse, $x \mapsto \frac{1}{\sqrt{x}}\mathbf{1}_{]0 ; 1]}(x)$ est dans $L^1(\mathbb{R})$ mais pas dans $L^2(\mathbb{R})$.
:::

:::question Quel est l'exposant conjugué de $p = 3$ ? Écrire l'inégalité de Hölder correspondante.
$\frac{1}{q} = 1 - \frac{1}{3} = \frac{2}{3}$, donc $q = \frac{3}{2}$ : $\int \lvert fg \rvert \le \lVert f \rVert_3\,\lVert g \rVert_{3/2}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Appliquer le théorème de convergence dominée',
        example: r`Calculer $\lim\limits_{n \to \infty} I_n$, où $I_n = \int_0^1 \frac{n\sin(x/n)}{1 + x^2} \, dx$.`,
        steps: [
          r`**Convergence simple.** Pour $x \in [0 ; 1]$, $n\sin\left(\frac{x}{n}\right) \to x$, car $\sin u \sim u$ en $0$. Donc $f_n(x) \to \frac{x}{1 + x^2}$.`,
          r`**Domination.** Pour $u \ge 0$, $\lvert\sin u\rvert \le u$. Donc $\left\lvert n\sin\left(\frac{x}{n}\right)\right\rvert \le x$ et $\lvert f_n(x)\rvert \le \frac{x}{1 + x^2} \le 1$.`,
          r`**Intégrabilité.** La fonction constante $1$ est intégrable sur $[0 ; 1]$ et ne dépend pas de $n$.`,
          r`**Conclusion.** Par convergence dominée, $\lim I_n = \int_0^1 \frac{x}{1 + x^2} \, dx = \left[\frac{1}{2}\ln(1 + x^2)\right]_0^1 = \frac{\ln 2}{2}$.`
        ]
      },
      {
        title: 'Méthode : Trouver une fonction dominante',
        example: r`Calculer $\lim\limits_{n \to \infty} \int_0^n \left(1 - \frac{x}{n}\right)^ne^{x/2} \, dx$.`,
        steps: [
          r`**Se ramener à un domaine fixe.** On écrit $f_n(x) = \mathbf{1}_{[0 ; n]}(x)\left(1 - \frac{x}{n}\right)^ne^{x/2}$ sur $[0 ; +\infty[$.`,
          r`**Deviner la dominante avec la limite simple.** Pour $x$ fixé, $\left(1 - \frac{x}{n}\right)^n \to e^{-x}$, donc $f_n(x) \to e^{-x/2}$. La dominante doit être au moins égale à cette limite.`,
          r`**Chercher une inégalité classique.** Les plus utiles sont $\ln(1 + u) \le u$, $\lvert\sin u\rvert \le \lvert u\rvert$, $1 + u \le e^u$. Ici, pour $0 \le x < n$, $n\ln\left(1 - \frac{x}{n}\right) \le -x$.`,
          r`**Conclure sur la domination.** $0 \le f_n(x) \le e^{-x}e^{x/2} = e^{-x/2}$, intégrable sur $[0 ; +\infty[$ et indépendante de $n$.`,
          r`**Conclusion.** La limite est $\int_0^{+\infty} e^{-x/2} \, dx = 2$. Si aucune dominante n'apparaît, calculer $\sup_n f_n(x)$ : si cette fonction n'est pas intégrable, le théorème ne s'applique pas.`
        ]
      },
      {
        title: 'Méthode : Intervertir une série et une intégrale',
        example: r`Calculer $J = \int_0^1 \frac{-\ln(1 - x)}{x} \, dx$, sachant que $\sum\limits_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
        steps: [
          r`**Développer en série.** Pour $x \in \, ]0 ; 1[$, $-\ln(1 - x) = \sum\limits_{n \ge 1} \frac{x^n}{n}$, donc $\frac{-\ln(1 - x)}{x} = \sum\limits_{n \ge 1} \frac{x^{n-1}}{n}$.`,
          r`**Vérifier la positivité.** Chaque terme est mesurable et positif sur $]0 ; 1[$ : la convergence monotone s'applique, sans autre condition.`,
          r`**Intégrer terme à terme.** $\int_0^1 \frac{x^{n-1}}{n} \, dx = \frac{1}{n^2}$.`,
          r`**Conclusion.** $J = \sum\limits_{n \ge 1} \frac{1}{n^2} = \frac{\pi^2}{6}$. Si les termes n'étaient pas positifs, il faudrait vérifier que $\sum\limits_n \int \lvert g_n\rvert < +\infty$.`
        ]
      },
      {
        title: 'Méthode : Justifier un échange d\'intégrales (Tonelli, Fubini)',
        example: r`Calculer $K = \int_0^1 \left(\int_x^1 e^{-y^2} \, dy\right) dx$.

<svg class="geo-svg-figure" viewBox="0 0 420 235" width="420" height="235" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Le triangle des points tels que 0 ≤ x ≤ y ≤ 1, dessiné deux fois. À gauche, x est fixé et y varie de x à 1 : segment vertical. À droite, y est fixé et x varie de 0 à y : segment horizontal." xmlns="http://www.w3.org/2000/svg"><path d="M34 184 L34 34 L184 34 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="26" y1="184" x2="196" y2="184" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="34" y1="192" x2="34" y2="24" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="192" y="201" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">x</text><text x="18" y="32" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">y</text><path d="M246 184 L246 34 L396 34 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="238" y1="184" x2="408" y2="184" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="246" y1="192" x2="246" y2="24" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="404" y="201" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">x</text><text x="230" y="32" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">y</text><line x1="94" y1="124" x2="94" y2="34" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><circle cx="94" cy="124" r="4" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="94" cy="34" r="4" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><line x1="94" y1="184" x2="94" y2="124" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.2" stroke-dasharray="3 4"/><line x1="246" y1="94" x2="336" y2="94" stroke="var(--fig-orange, #b45309)" stroke-width="3"/><circle cx="246" cy="94" r="4" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><circle cx="336" cy="94" r="4" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="1.5"/><text x="109" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">x fixé</text><text x="321" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="700">y fixé</text><text x="109" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">y va de x à 1</text><text x="321" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle">x va de 0 à y</text></svg>`,
        steps: [
          r`**Décrire le domaine.** On intègre sur le triangle $T = \{(x, y) \mid 0 \le x \le y \le 1\}$. L'intégrale en $y$ n'a pas de primitive simple : on veut changer l'ordre.`,
          r`**Vérifier les hypothèses.** $f(x, y) = e^{-y^2}\mathbf{1}_T(x, y)$ est mesurable et **positive** : Tonelli s'applique. Pour une fonction de signe variable, on montrerait d'abord que $\iint \lvert f \rvert < +\infty$.`,
          r`**Échanger en relisant le domaine.** À $y$ fixé dans $[0 ; 1]$, $x$ va de $0$ à $y$. Donc $K = \int_0^1 \left(\int_0^y e^{-y^2} \, dx\right) dy = \int_0^1 ye^{-y^2} \, dy$.`,
          r`**Conclusion.** $K = \left[-\frac{1}{2}e^{-y^2}\right]_0^1 = \frac{1 - e^{-1}}{2} \approx 0{,}316$. Contrôle : $K$ est positif et inférieur à l'aire du triangle, $0{,}5$.`
        ]
      },
      {
        title: 'Méthode : Calculer une intégrale en dérivant par rapport à un paramètre',
        example: r`Calculer $F(x) = \int_0^{+\infty} \frac{1 - e^{-xt}}{t}\,e^{-t} \, dt$ pour $x \ge 0$.`,
        steps: [
          r`**Vérifier que $F$ est définie.** Pour $x \ge 0$ et $t > 0$, $0 \le 1 - e^{-xt} \le xt$. La fonction intégrée est donc comprise entre $0$ et $xe^{-t}$ : elle est intégrable.`,
          r`**Calculer la dérivée partielle et la dominer.** $\frac{\partial h}{\partial x}(x, t) = e^{-xt}e^{-t}$, comprise entre $0$ et $e^{-t}$. Cette dominante est intégrable et ne dépend pas de $x$.`,
          r`**Dériver.** $F'(x) = \int_0^{+\infty} e^{-(x + 1)t} \, dt = \frac{1}{x + 1}$.`,
          r`**Conclusion.** $F(0) = 0$, donc $F(x) = \ln(1 + x)$. La valeur en un point est indispensable pour fixer la constante.`
        ]
      }
    ],
    traps: [
      r`La fonction dominante doit être **indépendante de $n$** et **intégrable**. Majorer $\lvert f_n \rvert$ par une fonction qui dépend de $n$ ne prouve rien.`,
      r`La convergence monotone demande une suite **croissante** de fonctions **positives**. Pour une suite décroissante, il faut utiliser la convergence dominée.`,
      r`Dans le lemme de Fatou, l'inégalité va dans un seul sens et elle peut être stricte : pour $f_n = \mathbf{1}_{[n ; n+1]}$, on obtient $0 \le 1$.`,
      r`Une intégrale impropre semi-convergente n'est pas une intégrale de Lebesgue : $\int_1^{+\infty} \frac{\lvert\sin x\rvert}{x} \, dx = +\infty$.`,
      r`Appliquer Fubini à une fonction de signe variable sans avoir vérifié que $\iint \lvert f \rvert < +\infty$ peut donner un résultat faux.`,
      r`Sur $\mathbb{R}$, il n'y a aucune inclusion entre $L^1$ et $L^2$. L'inclusion $L^2 \subset L^1$ demande une mesure finie.`,
      r`« Négligeable » ne veut pas dire « dénombrable » : l'ensemble de Cantor est négligeable et non dénombrable. Et une partie dense, comme $\mathbb{Q}$, peut être négligeable.`
    ],
    recap: [
      r`Une mesure est $\sigma$-additive : la mesure d'une réunion dénombrable disjointe est la somme des mesures.`,
      r`Toute partie dénombrable de $\mathbb{R}$ est négligeable pour la mesure de Lebesgue.`,
      r`$f$ est intégrable si elle est mesurable et si $\int \lvert f \rvert < +\infty$.`,
      r`Markov : $\mu(\{f \ge a\}) \le \frac{1}{a}\int f$ pour $f \ge 0$ et $a > 0$.`,
      r`Convergence monotone : $f_n \ge 0$ croissante, alors $\int f_n \to \int f$. Donc $\int \sum g_n = \sum \int g_n$ si $g_n \ge 0$.`,
      r`Convergence dominée : $f_n \to f$ p.p. et $\lvert f_n \rvert \le g$ intégrable, alors $\int f_n \to \int f$.`,
      r`Fatou : $\int \liminf f_n \le \liminf \int f_n$ pour $f_n \ge 0$.`,
      r`$f \ge 0$ : Tonelli directement. Sinon : Tonelli sur $\lvert f \rvert$, puis Fubini.`,
      r`Hölder : $\int \lvert fg \rvert \le \lVert f \rVert_p\lVert g \rVert_q$ si $\frac{1}{p} + \frac{1}{q} = 1$.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de convergence dominée.`, a: r`Si $f_n \to f$ p.p. (fonctions mesurables) et si $\lvert f_n \rvert \le g$ p.p. avec $g$ intégrable indépendante de $n$, alors $f$ est intégrable, $\int \lvert f_n - f \rvert \to 0$ et $\int f_n \to \int f$.` },
      { q: r`Énoncer le lemme de Fatou.`, a: r`Pour des fonctions mesurables **positives** : $\int \liminf f_n \, d\mu \le \liminf \int f_n \, d\mu$.` },
      { q: r`Énoncer l'inégalité de Markov et la prouver en une ligne.`, a: r`$\mu(\{f \ge a\}) \le \frac{1}{a}\int f \, d\mu$ pour $f \ge 0$, $a > 0$ : on intègre $a\,\mathbf{1}_{\{f \ge a\}} \le f$.` },
      { q: r`Quand peut-on intervertir série et intégrale sans rien vérifier d'autre ?`, a: r`Quand tous les termes sont mesurables et positifs (convergence monotone).` },
      { q: r`Que vérifier avant d'appliquer Fubini à une fonction de signe quelconque ?`, a: r`Que $\iint \lvert f \rvert < +\infty$. On le calcule ou on le majore grâce à Tonelli.` },
      { q: r`Quelle est la mesure de Lebesgue de $\mathbb{Q}$ ? Pourquoi ?`, a: r`$0$ : $\mathbb{Q}$ est une réunion dénombrable de points, tous de mesure nulle.` },
      { q: r`Donner une suite qui tend vers $0$ partout et dont les intégrales valent $1$.`, a: r`$f_n = n\,\mathbf{1}_{]0 ; 1/n[}$, ou $f_n = \mathbf{1}_{[n ; n+1]}$.` },
      { q: r`En mesure finie, quelle inclusion a-t-on entre $L^1$ et $L^2$ ?`, a: r`$L^2 \subset L^1$, avec $\lVert f \rVert_1 \le \sqrt{\mu(X)}\,\lVert f \rVert_2$ (Cauchy-Schwarz avec la fonction $1$).` }
    ]
  };
})();
