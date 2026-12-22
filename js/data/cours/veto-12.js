/**
 * Cours veto-12 : variables à densité et théorèmes limites. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-12'] = {
    title: 'VB-12 : Variables à densité et théorèmes limites',
    domain: 'Probabilités et statistique',
    intro: r`La masse d'un chiot à la naissance peut prendre n'importe quelle valeur entre $300$ et $500$ g. On ne peut plus donner une probabilité à chaque valeur : on en donne une à chaque **intervalle**, avec une aire sous une courbe.

**La question du chapitre :** comment calculer avec une grandeur continue ? Et pourquoi la courbe en cloche apparaît-elle partout dès qu'on fait la moyenne de nombreuses mesures ?

La dernière partie donne un outil que tu utiliseras en biologie : un test pour dire si un échantillon est compatible avec une référence.`,
    prerequis: [{ id: 'veto-05', pour: 'les intégrales généralisées' }, { id: 'veto-11', pour: 'l\'espérance, la variance, l\'indépendance et les inégalités' }],
    objectives: [
      'Vérifier qu\'une fonction est une densité et calculer des probabilités, une espérance, une variance.',
      'Utiliser les lois uniforme, exponentielle et normale.',
      r`Trouver la loi de $u(X)$, d'un maximum ou d'un minimum avec la fonction de répartition.`,
      'Appliquer la formule de la densité d\'une somme, quand l\'énoncé la rappelle.',
      'Utiliser la loi faible des grands nombres et le théorème central limite.',
      'Conduire un test de conformité à une moyenne ou à une proportion.',
      'Simuler ces lois et ces tests en Python.'
    ],
    keyPoints: [
      {
        title: '1. Une probabilité, c\'est maintenant une aire',
        content: r`:::definition Densité
Une **densité de probabilité** est une fonction $f$ définie sur $\mathbb{R}$, telle que :
1. $f(t) \ge 0$ pour tout $t$ ;
2. $f$ est continue sauf peut-être en un nombre fini de points ;
3. $\int_{-\infty}^{+\infty} f(t)\,dt$ converge et vaut $1$.
:::

:::definition Variable à densité
$X$ admet la densité $f$ si, pour tout réel $x$, sa fonction de répartition vérifie
$$F_X(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt$$
:::

<svg class="geo-svg-figure" viewBox="0 0 450 206" width="450" height="206" style="width:100%; max-width:450px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Loi exponentielle de paramètre 1. À gauche, la densité f : l'aire sous la courbe entre 0 et x est colorée. À droite, la fonction de répartition F : cette même aire est la hauteur F(x) de la courbe." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v12-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><polygon points="41,164 41,33.6 41.6,35.5 42.3,37.4 42.9,39.3 43.5,41.2 44.1,43 44.8,44.8 45.4,46.6 46,48.3 46.6,50 47.3,51.7 47.9,53.4 48.5,55.1 49.1,56.7 49.8,58.3 50.4,59.8 51,61.4 51.6,62.9 52.3,64.4 52.9,65.9 53.5,67.4 54.1,68.8 54.8,70.2 55.4,71.6 56,73 56.6,74.4 57.3,75.7 57.9,77 58.5,78.3 59.1,79.6 59.8,80.8 60.4,82.1 61,83.3 61.6,84.5 62.3,85.7 62.9,86.8 63.5,88 64.1,89.1 64.8,90.2 65.4,91.3 66,92.4 66.6,93.5 67.3,94.5 67.9,95.6 68.5,96.6 69.1,97.6 69.8,98.6 70.4,99.6 71,100.5 71.6,101.5 72.3,102.4 72.9,103.3 73.5,104.2 74.1,105.1 74.8,106 75.4,106.8 76,107.7 76.6,108.5 77.3,109.4 77.9,110.2 78.5,111 79.1,111.8 79.8,112.5 80.4,113.3 81,114.1 81.6,114.8 82.3,115.5 82.9,116.3 83.5,117 84.1,117.7 84.8,118.4 85.4,119 86,119.7 86.6,120.4 87.3,121 87.9,121.7 88.5,122.3 89.1,122.9 89.8,123.5 90.4,124.1 91,124.7 91,164" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.25" stroke="none"/><line x1="16" y1="164" x2="216" y2="164" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v12-g)"/><line x1="41" y1="164" x2="41" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v12-g)"/><line x1="236" y1="164" x2="436" y2="164" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v12-g)"/><line x1="261" y1="164" x2="261" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v12-g)"/><polyline points="41,33.6 43.1,39.9 45.2,46 47.3,51.7 49.3,57.2 51.4,62.4 53.5,67.4 55.6,72.1 57.7,76.6 59.8,80.8 61.8,84.9 63.9,88.7 66,92.4 68.1,95.9 70.2,99.2 72.3,102.4 74.3,105.4 76.4,108.3 78.5,111 80.6,113.6 82.7,116 84.8,118.4 86.8,120.6 88.9,122.7 91,124.7 93.1,126.6 95.2,128.5 97.3,130.2 99.3,131.8 101.4,133.4 103.5,134.9 105.6,136.3 107.7,137.7 109.8,139 111.8,140.2 113.9,141.3 116,142.4 118.1,143.5 120.2,144.5 122.3,145.4 124.3,146.3 126.4,147.2 128.5,148 130.6,148.8 132.7,149.5 134.8,150.3 136.8,150.9 138.9,151.6 141,152.2 143.1,152.7 145.2,153.3 147.3,153.8 149.3,154.3 151.4,154.8 153.5,155.2 155.6,155.7 157.7,156.1 159.8,156.5 161.8,156.8 163.9,157.2 166,157.5 168.1,157.8 170.2,158.1 172.3,158.4 174.3,158.7 176.4,158.9 178.5,159.2 180.6,159.4 182.7,159.6 184.8,159.9 186.8,160.1 188.9,160.3 191,160.4 193.1,160.6 195.2,160.8 197.3,160.9 199.3,161.1 201.4,161.2 203.5,161.4 205.6,161.5 207.7,161.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><polyline points="261,164 263.1,157.6 265.2,151.6 267.3,145.8 269.3,140.4 271.4,135.1 273.5,130.2 275.6,125.5 277.7,121 279.8,116.7 281.8,112.7 283.9,108.8 286,105.1 288.1,101.7 290.2,98.3 292.3,95.2 294.3,92.2 296.4,89.3 298.5,86.6 300.6,84 302.7,81.5 304.8,79.2 306.8,77 308.9,74.9 311,72.9 313.1,70.9 315.2,69.1 317.3,67.4 319.3,65.7 321.4,64.2 323.5,62.7 325.6,61.2 327.7,59.9 329.8,58.6 331.8,57.4 333.9,56.2 336,55.1 338.1,54.1 340.2,53.1 342.3,52.1 344.3,51.2 346.4,50.4 348.5,49.5 350.6,48.8 352.7,48 354.8,47.3 356.8,46.6 358.9,46 361,45.4 363.1,44.8 365.2,44.3 367.3,43.7 369.3,43.3 371.4,42.8 373.5,42.3 375.6,41.9 377.7,41.5 379.8,41.1 381.8,40.7 383.9,40.4 386,40.1 388.1,39.7 390.2,39.4 392.3,39.2 394.3,38.9 396.4,38.6 398.5,38.4 400.6,38.1 402.7,37.9 404.8,37.7 406.8,37.5 408.9,37.3 411,37.1 413.1,37 415.2,36.8 417.3,36.6 419.3,36.5 421.4,36.3 423.5,36.2 425.6,36.1 427.7,36" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><polyline points="236,164 261,164" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><polyline points="16,164 41,164" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="261" y1="33.6" x2="427.7" y2="33.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><text x="251" y="38.6" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="311" y1="164" x2="311" y2="72.9" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><text x="91" y="182" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">x</text><text x="311" y="182" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">x</text><text x="319" y="122.3" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="start">F(x)</text><text x="97.3" y="83.1" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="start">aire = F(x)</text><text x="116" y="198" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">densité f</text><text x="336" y="198" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">fonction de répartition F</text></svg>

:::propriete Calculer avec une densité
• $P(a \le X \le b) = \int_a^b f(t)\,dt = F_X(b) - F_X(a)$.
• $P(X = a) = 0$ pour tout $a$. Les inégalités larges ou strictes donnent donc la même probabilité.
• $F_X' = f$ en tout point où $f$ est continue.
:::

:::exemple
$f(t) = 2t$ sur $[0 ; 1]$ et $0$ ailleurs. Elle est positive et $\int_0^1 2t\,dt = 1$ : c'est une densité. $P\left(X \le \dfrac{1}{2}\right) = \int_0^{1/2} 2t\,dt = \dfrac{1}{4}$.
:::

:::theoreme Reconnaître une variable à densité par F
$X$ admet une densité si et seulement si $F_X$ est continue sur $\mathbb{R}$ et de classe $C^1$ sauf peut-être en un nombre fini de points. On obtient une densité en dérivant $F_X$.
:::

:::attention Une densité n'est pas une probabilité
Dans l'exemple, $f(1) = 2 > 1$ : ce n'est pas une erreur. C'est l'aire totale qui vaut $1$, pas la hauteur de la courbe.
:::

:::question Comment lire une densité, alors ?
Pour un petit intervalle de largeur $h$ autour de $t$, la probabilité vaut environ $f(t) \times h$. Là où la courbe est haute, les valeurs sont plus fréquentes.
:::`
      },
      {
        title: '2. Espérance et variance : remplacer la somme par une intégrale',
        content: r`:::definition Espérance
Si $\int_{-\infty}^{+\infty} |t|f(t)\,dt$ converge, $X$ a une espérance et
$$E(X) = \int_{-\infty}^{+\infty} tf(t)\,dt$$
:::

:::theoreme Transfert
$E(u(X)) = \int_{-\infty}^{+\infty} u(t)f(t)\,dt$, si cette intégrale converge absolument.
:::

Les autres règles sont celles du cas discret : linéarité, croissance, $V(X) = E(X^2) - E(X)^2$, $V(aX + b) = a^2V(X)$, inégalités de Markov et de Bienaymé-Tchebychev.

:::exemple
Avec $f(t) = 2t$ sur $[0 ; 1]$ : $E(X) = \int_0^1 2t^2\,dt = \dfrac{2}{3}$ et $E(X^2) = \int_0^1 2t^3\,dt = \dfrac{1}{2}$. Donc $V(X) = \dfrac{1}{2} - \dfrac{4}{9} = \dfrac{1}{18}$.
:::

:::contre-exemple Une variable sans espérance
$f(t) = \dfrac{1}{t^2}$ sur $[1 ; +\infty[$ et $0$ ailleurs est une densité. Mais $\int_1^x t \times \dfrac{1}{t^2}\,dt = \ln x \to +\infty$ : $X$ n'a pas d'espérance. Il faut donc justifier la convergence avant de calculer.
:::

:::question Que vaut l'espérance si la densité est une fonction paire et que l'espérance existe ?
$tf(t)$ est alors impaire, donc $E(X) = 0$. La symétrie évite le calcul.
:::`
      },
      {
        title: '3. Lois uniforme et exponentielle',
        content: r`| | Uniforme $\mathcal{U}([a ; b])$ | Exponentielle $\mathcal{E}(\lambda)$, $\lambda > 0$ |
| --- | --- | --- |
| Densité | $\dfrac{1}{b-a}$ sur $[a ; b]$ | $\lambda e^{-\lambda t}$ pour $t \ge 0$ |
| $F(x)$ | $\dfrac{x-a}{b-a}$ sur $[a ; b]$ | $1 - e^{-\lambda x}$ pour $x \ge 0$ |
| $E(X)$ | $\dfrac{a+b}{2}$ | $\dfrac{1}{\lambda}$ |
| $V(X)$ | $\dfrac{(b-a)^2}{12}$ | $\dfrac{1}{\lambda^2}$ |

La densité est nulle en dehors des intervalles indiqués.

:::demonstration de l'espérance de la loi exponentielle
1. Par parties sur $[0 ; x]$ : $\int_0^x t\lambda e^{-\lambda t}\,dt = \left[-te^{-\lambda t}\right]_0^x + \int_0^x e^{-\lambda t}\,dt$.
2. C'est $-xe^{-\lambda x} + \dfrac{1 - e^{-\lambda x}}{\lambda}$, qui tend vers $\dfrac{1}{\lambda}$.

Une seconde intégration par parties donne $E(X^2) = \dfrac{2}{\lambda^2}$, puis $V(X) = \dfrac{1}{\lambda^2}$.
:::

:::propriete Absence de mémoire
Si $X \sim \mathcal{E}(\lambda)$, alors $P(X > x) = e^{-\lambda x}$ pour $x \ge 0$, et pour $s, t \ge 0$ :
$$P_{(X > s)}(X > s + t) = P(X > t)$$
:::

:::exemple Un temps d'attente
Le délai, en jours, avant la prochaine urgence suit $\mathcal{E}(0{,}5)$ : deux jours en moyenne. $P(X > 3) = e^{-1{,}5} \approx 0{,}22$. Si rien n'est arrivé depuis $4$ jours, la probabilité d'attendre encore plus de $3$ jours est la même.
:::

:::attention Quand le modèle ne convient pas
Sans mémoire signifie **sans vieillissement**. C'est raisonnable pour une désintégration radioactive ou un délai entre deux appels, pas pour la durée de vie d'un chien : un chien de $14$ ans n'a pas l'espérance de vie d'un chiot.
:::

**Simuler ces lois.** On part de la fonction random, qui suit la loi uniforme sur $[0 ; 1[$.` + py(`from random import random, gauss
from math import log, sqrt

def uniforme(a, b):
    return a + (b - a) * random()

def exponentielle(lam):
    return -log(1 - random()) / lam`) + r`:::demonstration Pourquoi cette formule donne une loi exponentielle
Soit $U$ de loi uniforme sur $[0 ; 1[$ et $X = -\dfrac{\ln(1 - U)}{\lambda}$. Pour $x \ge 0$ : $X \le x \iff 1 - U \ge e^{-\lambda x} \iff U \le 1 - e^{-\lambda x}$. Donc $P(X \le x) = 1 - e^{-\lambda x}$.
:::

On utilise $1 - U$ et non $U$, car random peut renvoyer $0$, et $\ln 0$ n'existe pas.`
      },
      {
        title: '4. La loi normale : la courbe en cloche',
        content: r`:::definition
$X \sim \mathcal{N}(\mu, \sigma^2)$, avec $\sigma > 0$, a pour densité
$$f(t) = \frac{1}{\sigma\sqrt{2\pi}}\exp\left(-\frac{(t - \mu)^2}{2\sigma^2}\right)$$
Alors $E(X) = \mu$ et $V(X) = \sigma^2$. Pour $\mu = 0$ et $\sigma = 1$, la loi est dite **centrée réduite**, et sa fonction de répartition se note $\Phi$.
:::

La courbe est symétrique autour de $\mu$. Plus $\sigma$ est petit, plus la cloche est étroite et haute.

:::theoreme Centrer et réduire
• $X \sim \mathcal{N}(\mu, \sigma^2)$ si et seulement si $Z = \dfrac{X - \mu}{\sigma} \sim \mathcal{N}(0, 1)$.
• Si $X \sim \mathcal{N}(\mu, \sigma^2)$ et $a \neq 0$, alors $aX + b \sim \mathcal{N}(a\mu + b, a^2\sigma^2)$.
:::

On ne connaît pas de formule pour $\Phi$ : on utilise des valeurs approchées, données par l'énoncé. La symétrie suffit pour le reste.

:::propriete
$\Phi(0) = \dfrac{1}{2}$, $\Phi(-x) = 1 - \Phi(x)$ et, pour $x \ge 0$, $P(|Z| \le x) = 2\Phi(x) - 1$. Valeur à retenir : $P(|Z| \le 1{,}96) \approx 0{,}95$.
:::

:::exemple Un intervalle autour de la moyenne
La masse (en g) d'un œuf suit $\mathcal{N}(60, 5^2)$. Pour que $95\,\%$ des œufs soient dans un intervalle centré en $60$, on prend $60 \pm 1{,}96 \times 5$, soit environ $[50{,}2 ; 69{,}8]$.
:::

:::attention Le second paramètre est la variance
Dans $\mathcal{N}(400, 2\,500)$, l'écart-type est $50$. On divise par $\sigma = 50$, jamais par $\sigma^2$.
:::

En Python, « gauss(0, 1) » simule la loi centrée réduite et « mu + sigma * gauss(0, 1) » la loi $\mathcal{N}(\mu, \sigma^2)$. La fonction gauss reçoit l'**écart-type**, pas la variance.

:::question Que vaut P(X > μ) pour une loi normale ?
$\dfrac{1}{2}$, par symétrie, quels que soient $\mu$ et $\sigma$.
:::`
      },
      {
        title: '5. Loi d\'une fonction de X, d\'un maximum, d\'un minimum',
        content: r`Pour trouver la loi d'une variable $Y$ fabriquée à partir de $X$, on passe toujours par la **fonction de répartition**.

:::methode
1. On écrit $F_Y(y) = P(Y \le y)$ et on traduit $(Y \le y)$ avec $X$.
2. On calcule cette probabilité avec $F_X$, en distinguant les cas selon $y$.
3. On vérifie que $F_Y$ est continue, puis on dérive pour avoir une densité.
:::

:::exemple Le carré d'une loi uniforme
$X \sim \mathcal{U}([0 ; 1])$ et $Y = X^2$. Pour $0 \le y \le 1$ : $P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y$. De plus $F_Y(y) = 0$ si $y < 0$ et $1$ si $y > 1$. Une densité est $\dfrac{1}{2\sqrt y}$ sur $]0 ; 1]$ et $0$ ailleurs.
:::

:::attention Quand X peut être négative
Pour $y \ge 0$, $(X^2 \le y) = (-\sqrt y \le X \le \sqrt y)$. Oublier la partie négative est l'erreur classique.
:::

:::exemple Le carré d'une loi normale
Si $Z \sim \mathcal{N}(0, 1)$ et $y > 0$ : $P(Z^2 \le y) = 2\Phi(\sqrt y) - 1$. En dérivant, une densité de $Z^2$ est $\dfrac{1}{\sqrt{2\pi y}}e^{-y/2}$ pour $y > 0$.
:::

:::propriete Maximum et minimum
Si $X_1, \dots, X_n$ sont indépendantes, de maximum $M$ et de minimum $m$ :
$$P(M \le x) = P(X_1 \le x)\cdots P(X_n \le x)$$
$$P(m > x) = P(X_1 > x)\cdots P(X_n > x)$$
:::

:::exemple La première panne
$n$ appareils ont des durées de vie indépendantes de loi $\mathcal{E}(\lambda)$. La première panne arrive au temps $m$, et $P(m > x) = (e^{-\lambda x})^n = e^{-n\lambda x}$ : $m \sim \mathcal{E}(n\lambda)$. Avec dix appareils, on attend dix fois moins longtemps en moyenne.
:::

:::question Pourquoi ne pas chercher directement la densité de Y ?
Parce qu'une densité n'est pas une probabilité : « remplacer $x$ par $\sqrt y$ » dans $f$ donne un résultat faux. La fonction de répartition, elle, est une vraie probabilité.
:::`
      },
      {
        title: '6. Additionner deux variables indépendantes',
        content: r`:::propriete
$E(X + Y) = E(X) + E(Y)$ dans tous les cas. Si $X$ et $Y$ sont **indépendantes**, $V(X + Y) = V(X) + V(Y)$.
:::

:::theoreme Somme de variables normales
Si $X \sim \mathcal{N}(\mu_1, \sigma_1^2)$ et $Y \sim \mathcal{N}(\mu_2, \sigma_2^2)$ sont indépendantes :
$$X + Y \sim \mathcal{N}(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$$
Ce résultat s'étend à $n$ variables normales indépendantes.
:::

On additionne les **variances**, jamais les écarts-types.

:::exemple
Une boîte contient $4$ comprimés de masses indépendantes, de loi $\mathcal{N}(500, 3^2)$ (en mg). La masse totale suit $\mathcal{N}(2\,000, 4 \times 9)$, d'écart-type $6$ mg, et non $12$.
:::

**Cas général : le produit de convolution.**

:::theoreme Densité d'une somme (admis)
Si $X$ et $Y$ sont indépendantes, de densités $f_X$ et $f_Y$, alors $X + Y$ a pour densité, sous réserve de convergence :
$$f_{X+Y}(x) = \int_{-\infty}^{+\infty} f_X(t)f_Y(x - t)\,dt$$
:::

:::attention Ce qu'on attend de toi
Tu n'as pas à savoir cette formule par cœur : l'énoncé la rappelle. En revanche, il faut savoir l'**appliquer**. Le point délicat est de trouver les bornes, c'est-à-dire les $t$ pour lesquels les deux densités sont non nulles.
:::

:::exemple Somme de deux lois exponentielles de même paramètre
Le produit est non nul si $t \ge 0$ et $x - t \ge 0$. Pour $x \ge 0$, $t$ va donc de $0$ à $x$ :
$$\int_0^x \lambda e^{-\lambda t} \times \lambda e^{-\lambda(x - t)}\,dt = \int_0^x \lambda^2e^{-\lambda x}\,dt = \lambda^2xe^{-\lambda x}$$
Pour $x < 0$, la densité est nulle. La somme de deux lois exponentielles n'est donc **pas** exponentielle.
:::

:::question Que valent l'espérance et la variance de cette somme ?
Sans intégrale : $\dfrac{1}{\lambda} + \dfrac{1}{\lambda} = \dfrac{2}{\lambda}$ et, par indépendance, $\dfrac{2}{\lambda^2}$.
:::`
      },
      {
        title: '7. Pourquoi les moyennes se stabilisent : loi des grands nombres',
        content: r`On répète $n$ mesures indépendantes $X_1, \dots, X_n$, de même loi, d'espérance $m$ et de variance $\sigma^2$. Leur **moyenne empirique** est
$$\overline X_n = \frac{1}{n}\sum_{k=1}^{n} X_k$$

:::propriete
$E(\overline X_n) = m$ et $V(\overline X_n) = \dfrac{\sigma^2}{n}$. L'écart-type de la moyenne est donc $\dfrac{\sigma}{\sqrt n}$.
:::

:::theoreme Loi faible des grands nombres
Pour tout $\varepsilon > 0$, $P(|\overline X_n - m| \ge \varepsilon) \to 0$ quand $n \to +\infty$.
:::

:::demonstration
D'après l'inégalité de Bienaymé-Tchebychev, $0 \le P(|\overline X_n - m| \ge \varepsilon) \le \dfrac{\sigma^2}{n\varepsilon^2}$, qui tend vers $0$.
:::

C'est ce qui justifie d'estimer une probabilité par une fréquence : avec des variables de Bernoulli, $\overline X_n$ est la fréquence des succès.

:::attention La racine carrée
Pour diviser l'écart-type de la moyenne par $2$, il faut $4$ fois plus de mesures. Pour le diviser par $10$, cent fois plus.
:::

:::definition Convergence en loi
$(X_n)$ converge en loi vers $X$ si $F_{X_n}(x) \to F_X(x)$ en tout point $x$ où $F_X$ est continue. Pour des variables à valeurs entières, cela revient à $P(X_n = k) \to P(X = k)$ pour tout entier $k$.
:::

:::exemple Déjà rencontré
Si $X_n \sim \mathcal{B}(n, p_n)$ avec $np_n \to \lambda > 0$, alors $(X_n)$ converge en loi vers $\mathcal{P}(\lambda)$. C'est l'approximation par la loi de Poisson.
:::

:::question Après dix naissances de femelles, un mâle est-il « dû » ?
Non. Les naissances sont indépendantes. La loi des grands nombres ne compense pas le passé : elle le noie dans un grand nombre de nouvelles naissances.
:::`
      },
      {
        title: '8. Pourquoi la cloche est partout : le théorème central limite',
        content: r`:::theoreme central limite (première forme, admis)
Soit $(X_n)$ une suite de variables indépendantes, de même loi, d'espérance $m$ et de variance $\sigma^2 > 0$. Alors
$$\frac{\overline X_n - m}{\sigma/\sqrt n}$$
converge en loi vers $\mathcal{N}(0, 1)$.
:::

La loi de départ peut être **quelconque** : pour $n$ grand, la moyenne suit à peu près la loi $\mathcal{N}\left(m, \dfrac{\sigma^2}{n}\right)$.

:::theoreme de Moivre-Laplace
Si $Y_n \sim \mathcal{B}(n, p)$ avec $0 < p < 1$, alors $\dfrac{Y_n - np}{\sqrt{np(1-p)}}$ converge en loi vers $\mathcal{N}(0, 1)$.
:::

C'est le théorème précédent, appliqué à une somme de $n$ variables de Bernoulli.

| Situation | Remplacer $\mathcal{B}(n, p)$ par |
| --- | --- |
| $n$ grand, $p$ petit, $np$ modéré | $\mathcal{P}(np)$ |
| $n$ grand, $np$ et $n(1-p)$ assez grands | $\mathcal{N}(np, np(1-p))$ |

L'énoncé précise le critère. On rencontre souvent $np \ge 5$ et $n(1-p) \ge 5$ pour la loi normale.

:::exemple Une moyenne de cent mesures
Un délai suit une loi d'espérance $2$ et d'écart-type $2$ jours. La moyenne de $100$ délais indépendants suit à peu près $\mathcal{N}(2 ; 0{,}2^2)$. Elle est entre $1{,}6$ et $2{,}4$ avec la probabilité $2\Phi(2) - 1 \approx 0{,}95$.
:::

**Quand $\sigma$ est inconnu.** C'est le cas en pratique. On le remplace par l'écart-type calculé sur les données.

:::definition Écart-type empirique
$$S_n = \sqrt{\frac{1}{n}\sum_{k=1}^{n}(X_k - \overline X_n)^2}$$
:::

:::theoreme central limite (seconde forme, admis)
Sous les mêmes hypothèses, $\dfrac{\overline X_n - m}{S_n/\sqrt n}$ converge en loi vers $\mathcal{N}(0, 1)$.
:::

Avec $\dfrac{1}{n-1}$ à la place de $\dfrac{1}{n}$ dans $S_n$, le résultat reste vrai.

:::remarque Hors programme : l'intervalle de confiance
Pour $n$ grand, l'intervalle $\left[\overline X_n - 1{,}96\dfrac{S_n}{\sqrt n} ; \overline X_n + 1{,}96\dfrac{S_n}{\sqrt n}\right]$ contient $m$ avec une probabilité proche de $0{,}95$. Tu le croiseras en biologie ; en mathématiques, un énoncé qui l'utilise doit le définir.
:::`
      },
      {
        title: '9. Décider avec des données : le test de conformité',
        content: r`Une race a, selon une référence, une masse moyenne $m_0$. Dans un élevage, l'échantillon donne une moyenne un peu différente. Est-ce le hasard de l'échantillon, ou un vrai écart ?

:::idee
On suppose d'abord que l'élevage est conforme. On regarde si l'écart observé est alors ordinaire ou très rare. S'il est très rare, on abandonne l'hypothèse.
:::

:::methode Test de conformité à la moyenne (grand échantillon)
1. **Hypothèses.** $H_0 : m = m_0$ contre $H_1 : m \neq m_0$.
2. **Statistique.** $T_n = \dfrac{\overline X_n - m_0}{S_n/\sqrt n}$. Si $H_0$ est vraie et si $n$ est grand, sa loi est proche de $\mathcal{N}(0, 1)$.
3. **Décision.** Au seuil de $5\,\%$, on rejette $H_0$ si la valeur observée $t$ vérifie $|t| > 1{,}96$. Au seuil de $1\,\%$, si $|t| > 2{,}58$.
4. **Conclusion** en français, avec le seuil.
:::

<svg class="geo-svg-figure" viewBox="0 0 432 210" width="432" height="210" style="width:100%; max-width:432px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Densité de la loi normale centrée réduite. Au centre, entre moins 1,96 et 1,96, se trouvent 95 pour cent de l'aire : on ne rejette pas. Les deux queues colorées en rouge, de 2,5 pour cent chacune, forment la zone de rejet." xmlns="http://www.w3.org/2000/svg"><polygon points="16,164 16,163.8 17.1,163.8 18.3,163.8 19.4,163.7 20.6,163.7 21.7,163.7 22.8,163.7 24,163.7 25.1,163.6 26.2,163.6 27.4,163.6 28.5,163.5 29.7,163.5 30.8,163.5 31.9,163.4 33.1,163.4 34.2,163.4 35.4,163.3 36.5,163.3 37.6,163.2 38.8,163.2 39.9,163.1 41.1,163 42.2,163 43.3,162.9 44.5,162.8 45.6,162.8 46.8,162.7 47.9,162.6 49,162.5 50.2,162.4 51.3,162.3 52.4,162.2 53.6,162.1 54.7,162 55.9,161.9 57,161.7 58.1,161.6 59.3,161.5 60.4,161.3 61.6,161.1 62.7,161 63.8,160.8 65,160.6 66.1,160.4 67.3,160.2 68.4,160 69.5,159.8 70.7,159.6 71.8,159.3 72.9,159.1 74.1,158.8 75.2,158.5 76.4,158.2 77.5,157.9 78.6,157.6 79.8,157.3 80.9,156.9 82.1,156.6 83.2,156.2 84.3,155.8 85.5,155.4 86.6,155 87.8,154.5 88.9,154.1 90,153.6 91.2,153.1 92.3,152.6 93.4,152.1 94.6,151.5 95.7,150.9 96.9,150.4 98,149.7 99.1,149.1 100.3,148.5 101.4,147.8 102.6,147.1 103.7,146.4 104.8,145.6 106,144.9 107.1,144.1 107.1,164" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.5" stroke="none"/><polygon points="324.9,164 324.9,144.1 326,144.9 327.2,145.6 328.3,146.4 329.4,147.1 330.6,147.8 331.7,148.5 332.9,149.1 334,149.7 335.1,150.4 336.3,150.9 337.4,151.5 338.6,152.1 339.7,152.6 340.8,153.1 342,153.6 343.1,154.1 344.3,154.5 345.4,155 346.5,155.4 347.7,155.8 348.8,156.2 349.9,156.6 351.1,156.9 352.2,157.3 353.4,157.6 354.5,157.9 355.6,158.2 356.8,158.5 357.9,158.8 359.1,159.1 360.2,159.3 361.3,159.6 362.5,159.8 363.6,160 364.8,160.2 365.9,160.4 367,160.6 368.2,160.8 369.3,161 370.4,161.1 371.6,161.3 372.7,161.5 373.9,161.6 375,161.7 376.1,161.9 377.3,162 378.4,162.1 379.6,162.2 380.7,162.3 381.8,162.4 383,162.5 384.1,162.6 385.3,162.7 386.4,162.8 387.5,162.8 388.7,162.9 389.8,163 390.9,163 392.1,163.1 393.2,163.2 394.4,163.2 395.5,163.3 396.6,163.3 397.8,163.4 398.9,163.4 400.1,163.4 401.2,163.5 402.3,163.5 403.5,163.5 404.6,163.6 405.8,163.6 406.9,163.6 408,163.7 409.2,163.7 410.3,163.7 411.4,163.7 412.6,163.7 413.7,163.8 414.9,163.8 416,163.8 416,164" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.5" stroke="none"/><line x1="16" y1="164" x2="416" y2="164" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polyline points="16,163.8 19.3,163.7 22.7,163.7 26,163.6 29.3,163.5 32.7,163.4 36,163.3 39.3,163.1 42.7,163 46,162.7 49.3,162.5 52.7,162.2 56,161.8 59.3,161.4 62.7,161 66,160.4 69.3,159.8 72.7,159.1 76,158.3 79.3,157.4 82.7,156.4 86,155.2 89.3,153.9 92.7,152.4 96,150.8 99.3,149 102.7,147 106,144.8 109.3,142.5 112.7,139.9 116,137.1 119.3,134.1 122.7,130.8 126,127.4 129.3,123.7 132.7,119.8 136,115.8 139.3,111.5 142.7,107.1 146,102.5 149.3,97.8 152.7,93 156,88.1 159.3,83.2 162.7,78.2 166,73.3 169.3,68.4 172.7,63.7 176,59.1 179.3,54.6 182.7,50.4 186,46.4 189.3,42.8 192.7,39.5 196,36.5 199.3,34 202.7,31.9 206,30.2 209.3,29 212.7,28.2 216,28 219.3,28.2 222.7,29 226,30.2 229.3,31.9 232.7,34 236,36.5 239.3,39.5 242.7,42.8 246,46.4 249.3,50.4 252.7,54.6 256,59.1 259.3,63.7 262.7,68.4 266,73.3 269.3,78.2 272.7,83.2 276,88.1 279.3,93 282.7,97.8 286,102.5 289.3,107.1 292.7,111.5 296,115.8 299.3,119.8 302.7,123.7 306,127.4 309.3,130.8 312.7,134.1 316,137.1 319.3,139.9 322.7,142.5 326,144.8 329.3,147 332.7,149 336,150.8 339.3,152.4 342.7,153.9 346,155.2 349.3,156.4 352.7,157.4 356,158.3 359.3,159.1 362.7,159.8 366,160.4 369.3,161 372.7,161.4 376,161.8 379.3,162.2 382.7,162.5 386,162.7 389.3,163 392.7,163.1 396,163.3 399.3,163.4 402.7,163.5 406,163.6 409.3,163.7 412.7,163.7 416,163.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="107.1" y1="164" x2="107.1" y2="109.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="324.9" y1="164" x2="324.9" y2="109.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="107.1" y="183" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">-1,96</text><text x="324.9" y="183" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">1,96</text><text x="216" y="183" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="216" y="116.3" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">95 %</text><text x="54.9" y="133.3" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">2,5 %</text><text x="377.1" y="133.3" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">2,5 %</text><text x="216" y="206" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">on ne rejette pas</text><text x="60.4" y="206" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">rejet</text><text x="371.6" y="206" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">rejet</text></svg>

Le seuil de $5\,\%$ est la probabilité de rejeter $H_0$ **alors qu'elle est vraie**.

:::propriete Cas d'une proportion
Pour des variables de Bernoulli, $\overline X_n$ est la fréquence observée $f$ et l'écart-type vaut $\sqrt{p(1-p)} \le \dfrac{1}{2}$. En majorant l'écart-type par $\dfrac{1}{2}$, on rejette $H_0 : p = p_0$ au seuil de $5\,\%$ si
$$|f - p_0| > \frac{1{,}96 \times 0{,}5}{\sqrt n} = \frac{0{,}98}{\sqrt n}$$
Cette règle est prudente : elle rejette un peu moins souvent.
:::

:::demonstration de la majoration
$p(1-p) = \dfrac{1}{4} - \left(p - \dfrac{1}{2}\right)^2 \le \dfrac{1}{4}$.
:::

:::attention Ne pas rejeter n'est pas prouver
Si $|t| \le 1{,}96$, on dit : « les données sont compatibles avec $H_0$ ». On ne dit pas que $H_0$ est vraie. Et un écart significatif peut être trop petit pour avoir un intérêt biologique.
:::

**Vérifier par simulation.** On fabrique de nombreux échantillons pour lesquels $H_0$ est vraie, et on compte les rejets : on doit en trouver environ $5\,\%$.` + py(`from random import gauss
from math import sqrt

def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)

def ecart_type(L):
    m = moyenne(L)
    return sqrt(moyenne([(x - m) ** 2 for x in L]))

def rejet(L, m0):
    t = (moyenne(L) - m0) / (ecart_type(L) / sqrt(len(L)))
    return abs(t) > 1.96

def frequence_rejet(N, n):
    total = 0
    for k in range(N):
        L = [4.2 + 0.5 * gauss(0, 1) for i in range(n)]
        if rejet(L, 4.2):
            total = total + 1
    return total / N`) + r`L'appel « frequence_rejet(2000, 100) » donne une valeur proche de $0{,}05$.`
      }
    ],
    methods: [
      {
        title: 'Méthode : vérifier une densité et l\'exploiter',
        example: r`Soit $f(t) = ct^2$ sur $[0 ; 1]$ et $f(t) = 0$ ailleurs. Trouver $c$, puis $P\left(X \le \dfrac{1}{2}\right)$ et $E(X)$.`,
        steps: [
          r`**Aire égale à 1.** $\int_0^1 ct^2\,dt = \frac{c}{3} = 1$ donne $c = 3$.`,
          r`**Vérifier les autres conditions.** Avec $c = 3$, $f$ est positive, et continue sauf en $1$. C'est une densité.`,
          r`**Probabilité.** $P\left(X \le \frac{1}{2}\right) = \int_0^{1/2} 3t^2\,dt = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$.`,
          r`**Espérance.** $E(X) = \int_0^1 3t^3\,dt = \frac{3}{4}$. C'est cohérent : les grandes valeurs sont plus fréquentes.`
        ]
      },
      {
        title: 'Méthode : utiliser la loi exponentielle',
        example: r`La durée de vie $X$ (en années) d'un composant suit $\mathcal{E}(0{,}1)$. Calculer $E(X)$, $P(X > 5)$, et la probabilité qu'il dure encore $5$ ans s'il a déjà fonctionné $10$ ans.`,
        steps: [
          r`**Espérance.** $E(X) = \frac{1}{0{,}1} = 10$ ans.`,
          r`**Probabilité de dépasser.** $P(X > 5) = e^{-0{,}1 \times 5} = e^{-0{,}5} \approx 0{,}607$.`,
          r`**Absence de mémoire.** $P_{(X > 10)}(X > 15) = \dfrac{e^{-1{,}5}}{e^{-1}} = e^{-0{,}5} \approx 0{,}607$.`,
          r`**Interpréter.** Les $10$ ans déjà passés ne changent rien : le modèle suppose qu'il n'y a pas d'usure.`
        ]
      },
      {
        title: 'Méthode : calculer une probabilité avec une loi normale',
        example: r`La masse $X$ (en g) d'un chiot à la naissance suit $\mathcal{N}(400, 50^2)$. Calculer $P(X \le 480)$ et $P(X \le 320)$, sachant que $\Phi(1{,}6) \approx 0{,}945$.`,
        steps: [
          r`**Centrer et réduire.** $Z = \dfrac{X - 400}{50} \sim \mathcal{N}(0, 1)$.`,
          r`**Traduire.** $X \le 480 \iff Z \le \dfrac{80}{50} = 1{,}6$, donc $P(X \le 480) = \Phi(1{,}6) \approx 0{,}945$.`,
          r`**Utiliser la symétrie.** $P(X \le 320) = \Phi(-1{,}6) = 1 - \Phi(1{,}6) \approx 0{,}055$.`
        ]
      },
      {
        title: 'Méthode : trouver la densité d\'une somme avec la formule rappelée',
        example: r`$X \sim \mathcal{E}(1)$ et $Y \sim \mathcal{E}(2)$ sont indépendantes. Avec $f_{X+Y}(x) = \int_{-\infty}^{+\infty} f_X(t)f_Y(x-t)\,dt$, trouver une densité de $X + Y$.`,
        steps: [
          r`**Trouver les bornes.** $f_X(t) \neq 0$ demande $t \ge 0$ ; $f_Y(x - t) \neq 0$ demande $t \le x$. Si $x < 0$, la densité est nulle. Si $x \ge 0$, on intègre de $0$ à $x$.`,
          r`**Écrire et simplifier.** $\int_0^x e^{-t} \times 2e^{-2(x-t)}\,dt = 2e^{-2x}\int_0^x e^t\,dt$.`,
          r`**Calculer.** $f_{X+Y}(x) = 2e^{-2x}(e^x - 1) = 2\left(e^{-x} - e^{-2x}\right)$ pour $x \ge 0$.`,
          r`**Contrôler.** Elle est positive, et son intégrale vaut $2\left(1 - \frac{1}{2}\right) = 1$.`
        ]
      },
      {
        title: 'Méthode : choisir une taille d\'échantillon avec Bienaymé-Tchebychev',
        example: r`On estime la proportion $p$ d'animaux porteurs par la fréquence $F_n$ observée sur $n$ animaux. Quel $n$ garantit $P(|F_n - p| \ge 0{,}05) \le 0{,}1$ ?`,
        steps: [
          r`**Espérance et variance.** $nF_n \sim \mathcal{B}(n, p)$, donc $E(F_n) = p$ et $V(F_n) = \frac{p(1-p)}{n} \le \frac{1}{4n}$.`,
          r`**Appliquer l'inégalité.** $P(|F_n - p| \ge 0{,}05) \le \dfrac{1}{4n \times 0{,}0025} = \dfrac{100}{n}$.`,
          r`**Conclure.** $\frac{100}{n} \le 0{,}1 \iff n \ge 1\,000$. Cette taille suffit quel que soit $p$. L'inégalité est grossière : l'approximation normale donnerait un $n$ plus petit.`
        ]
      },
      {
        title: 'Méthode : appliquer le théorème de Moivre-Laplace',
        example: r`Chaque animal d'un troupeau est porteur d'un parasite avec la probabilité $0{,}2$, indépendamment des autres. Sur $400$ animaux, $X$ est le nombre de porteurs. Approcher $P(72 \le X \le 88)$, sachant que $\Phi(1) \approx 0{,}8413$.`,
        steps: [
          r`**Loi exacte.** $X \sim \mathcal{B}(400 ; 0{,}2)$, avec $np = 80$, $n(1-p) = 320$ et $\sqrt{np(1-p)} = \sqrt{64} = 8$.`,
          r`**Centrer et réduire.** $Z = \dfrac{X - 80}{8}$ suit à peu près $\mathcal{N}(0, 1)$, et $72 \le X \le 88 \iff -1 \le Z \le 1$.`,
          r`**Conclure.** $P(72 \le X \le 88) \approx 2\Phi(1) - 1 \approx 0{,}683$.`
        ]
      },
      {
        title: 'Méthode : conduire un test de conformité à la moyenne',
        example: r`Une référence donne $4{,}2$ kg pour la masse moyenne d'une race de lapins. Dans un élevage, $100$ lapins ont une masse moyenne de $4{,}35$ kg et un écart-type empirique de $0{,}5$ kg. Tester la conformité au seuil de $5\,\%$.`,
        steps: [
          r`**Hypothèses.** $H_0 : m = 4{,}2$ contre $H_1 : m \neq 4{,}2$. L'échantillon est grand.`,
          r`**Statistique.** $\dfrac{0{,}5}{\sqrt{100}} = 0{,}05$, donc $t = \dfrac{4{,}35 - 4{,}2}{0{,}05} = 3$.`,
          r`**Décision.** $|t| = 3 > 1{,}96$ : on rejette $H_0$ au seuil de $5\,\%$.`,
          r`**Phrase de conclusion.** La masse moyenne dans cet élevage diffère significativement de la référence.`
        ]
      },
      {
        title: 'Méthode : tester une proportion en majorant l\'écart-type',
        example: r`La proportion de référence d'animaux porteurs d'un caractère est $0{,}3$. Dans une autre région, $152$ animaux sur $400$ sont porteurs. Tester la conformité au seuil de $5\,\%$.`,
        steps: [
          r`**Fréquence observée.** $f = \dfrac{152}{400} = 0{,}38$, donc $|f - 0{,}3| = 0{,}08$.`,
          r`**Borne.** $\dfrac{0{,}98}{\sqrt{400}} = 0{,}049$.`,
          r`**Conclure.** $0{,}08 > 0{,}049$ : on rejette $H_0 : p = 0{,}3$ au seuil de $5\,\%$.`
        ]
      }
    ],
    traps: [
      r`Une densité peut dépasser $1$ : c'est son intégrale qui vaut $1$.`,
      r`Dans $\mathcal{N}(\mu, \sigma^2)$, le second paramètre est la **variance**. On divise par l'écart-type.`,
      r`$P(X = a) = 0$ pour une variable à densité, ce qui est faux pour une variable discrète.`,
      r`On additionne les variances, pas les écarts-types, et seulement en cas d'indépendance.`,
      r`Pour la loi de $u(X)$, passe par la fonction de répartition. Ne remplace pas dans la densité.`,
      r`Dans un test, on divise par $\dfrac{s}{\sqrt n}$ et non par $s$ : oublier $\sqrt n$ fausse la décision.`,
      r`Ne pas rejeter $H_0$ ne prouve pas que $H_0$ est vraie.`,
      r`Si $p$ est petit et $np$ modéré, c'est la loi de Poisson qui approche la binomiale, pas la loi normale.`
    ],
    recap: [
      r`Densité : positive, d'intégrale $1$. Probabilité : aire sous la courbe.`,
      r`$F_X(x) = \int_{-\infty}^{x} f$, et $F_X' = f$ là où $f$ est continue.`,
      r`$\mathcal{E}(\lambda)$ : $P(X > x) = e^{-\lambda x}$, espérance $\dfrac{1}{\lambda}$, sans mémoire.`,
      r`Loi normale : centrer, réduire, utiliser la symétrie de $\Phi$.`,
      r`Loi de $u(X)$, maximum, minimum : par la fonction de répartition.`,
      r`Somme de normales indépendantes : normale ; les espérances et les variances s'ajoutent.`,
      r`Moyenne de $n$ mesures : écart-type $\dfrac{\sigma}{\sqrt n}$, loi proche d'une normale.`,
      r`Test : $t = \dfrac{\overline x - m_0}{s/\sqrt n}$, rejet au seuil de $5\,\%$ si $|t| > 1{,}96$.`
    ],
    flashcards: [
      { q: r`Quelles sont les conditions pour que $f$ soit une densité ?`, a: r`$f \ge 0$, continue sauf en un nombre fini de points, d'intégrale $1$ sur $\mathbb{R}$.` },
      { q: r`Relation entre densité et fonction de répartition ?`, a: r`$F(x) = \int_{-\infty}^{x} f(t)\,dt$, et $F' = f$ là où $f$ est continue.` },
      { q: r`Espérance et variance de $\mathcal{E}(\lambda)$ ?`, a: r`$E = \frac{1}{\lambda}$ et $V = \frac{1}{\lambda^2}$.` },
      { q: r`Espérance et variance de $\mathcal{U}([a ; b])$ ?`, a: r`$\frac{a+b}{2}$ et $\frac{(b-a)^2}{12}$.` },
      { q: r`Si $X \sim \mathcal{N}(\mu, \sigma^2)$, loi de $\frac{X - \mu}{\sigma}$ ?`, a: r`$\mathcal{N}(0, 1)$.` },
      { q: r`Valeur approchée de $P(|Z| \le 1{,}96)$ pour $Z \sim \mathcal{N}(0, 1)$ ?`, a: r`$0{,}95$.` },
      { q: r`Loi de $X + Y$ pour $X \sim \mathcal{N}(\mu_1, \sigma_1^2)$, $Y \sim \mathcal{N}(\mu_2, \sigma_2^2)$ indépendantes ?`, a: r`$\mathcal{N}(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$.` },
      { q: r`Loi du minimum de $n$ variables indépendantes de loi $\mathcal{E}(\lambda)$ ?`, a: r`$\mathcal{E}(n\lambda)$.` },
      { q: r`Écart-type de la moyenne de $n$ mesures indépendantes d'écart-type $\sigma$ ?`, a: r`$\dfrac{\sigma}{\sqrt n}$.` },
      { q: r`Que dit le théorème de Moivre-Laplace ?`, a: r`Si $Y_n \sim \mathcal{B}(n, p)$ avec $0 < p < 1$, $\dfrac{Y_n - np}{\sqrt{np(1-p)}}$ converge en loi vers $\mathcal{N}(0, 1)$.` },
      { q: r`Seconde forme du théorème central limite ?`, a: r`$\dfrac{\overline X_n - m}{S_n/\sqrt n}$ converge en loi vers $\mathcal{N}(0, 1)$, où $S_n$ est l'écart-type empirique.` },
      { q: r`Statistique du test de conformité à la moyenne, et règle à $5\,\%$ ?`, a: r`$T_n = \dfrac{\overline X_n - m_0}{S_n/\sqrt n}$ ; on rejette $H_0$ si $|t| > 1{,}96$.` },
      { q: r`Règle de rejet pour une proportion à $5\,\%$, avec la majoration de l'écart-type ?`, a: r`On rejette $H_0 : p = p_0$ si $|f - p_0| > \dfrac{0{,}98}{\sqrt n}$.` }
    ]
  };
})();
