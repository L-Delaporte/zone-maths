/**
 * Cours 1S2 : variables aléatoires, loi, espérance, variance, écart type, moyenne d'un échantillon. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, polygone, ligne, T, L } = window.MathsGenerators.atelierFigures;
  const vir = (x) => String(x).replace('.', ',').replace('-', '−');
  const py = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';

  // Le jeu des tickets : la loi du gain, et son point d'équilibre
  const X = (v) => 60 + 14 * v;
  const BATONS = fig('Diagramme en bâtons de la loi de X. En abscisse, les valeurs −3, 1 et 17. Le bâton de −3 a pour hauteur 0,7, celui de 1 a pour hauteur 0,25, celui de 17 a pour hauteur 0,05. Sous l\'axe, un triangle marque le point d\'équilibre, à l\'abscisse −1.',
    L(6, 150, 312, 150, { w: 1.6 }) + [[-3, 0.7], [1, 0.25], [17, 0.05]].map(([v, p]) => rect(X(v) - 7, 150 - 170 * p, 14, 170 * p, { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.4 }) + T(X(v), 142 - 170 * p, vir(p), { t: 14, g: 700, c: C.bleu }) + T(X(v), 168, vir(v), { t: 14 })).join('')
    + polygone([[X(-1), 152], [X(-1) - 8, 166], [X(-1) + 8, 166]], { fond: C.rouge, f: 0.9, c: C.rouge, w: 1 }) + T(X(-1) + 4, 186, 'E(X) = −1', { t: 14, g: 700, c: C.rouge }));

  // Deux jeux de même espérance
  const jeu = (y, nom, loi, c) => { const x = (v) => 100 + 24 * v; return T(4, y - 74, nom, { t: 14, g: 700, c, a: 'start' }) + L(-10, y, 258, y, { w: 1.6 }) + loi.map(([v, p]) => rect(x(v) - 8, y - 90 * p, 16, 90 * p, { fond: c, f: 0.4, c, w: 1.4 }) + T(x(v), y - 6 - 90 * p, vir(p), { t: 13, c }) + T(x(v), y + 17, vir(v), { t: 13 })).join(''); };
  const DEUX = fig('Deux diagrammes en bâtons, l\'un sous l\'autre, avec la même graduation. Gain X du jeu calme : 0 avec la probabilité 0,2, 1 avec la probabilité 0,6, 2 avec la probabilité 0,2. Gain Y du jeu risqué : −4 avec la probabilité 0,2, 1 avec la probabilité 0,6, 6 avec la probabilité 0,2.',
    jeu(92, 'Jeu calme : X', [[0, 0.2], [1, 0.6], [2, 0.2]], C.bleu) + jeu(212, 'Jeu risqué : Y', [[-4, 0.2], [1, 0.6], [6, 0.2]], C.orange));

  // Moyenne des n premières parties, pour deux séries de parties simulées (tirages fixés)
  const serie = (g) => { let s = 0; const M = []; for (let n = 1; n <= 600; n++) { g = (g * 16807) % 2147483647; const t = 1 + Math.floor(20 * g / 2147483647); s += t === 1 ? 17 : t <= 6 ? 1 : -3; if (n >= 10 && n % 5 === 0) M.push([30 + 0.45 * n, 70 - 26 * s / n]); } return M; };
  const SERIES = [serie(11), serie(5)];
  const MOYENNES = fig('Moyenne des gains en fonction du nombre de parties jouées, de 10 à 600, pour deux joueurs simulés. Au début, les deux moyennes sont loin de −1 et varient beaucoup. Ensuite, elles se rapprochent toutes les deux de la droite horizontale d\'ordonnée −1, en pointillés.',
    L(30, 0, 30, 156, { w: 1.6 }) + L(30, 70, 306, 70, { w: 1.2 }) + [1, 2, -2, -3].map((v) => L(26, 70 - 26 * v, 34, 70 - 26 * v, { w: 1.4 }) + T(20, 75 - 26 * v, vir(v), { t: 13, a: 'end' })).join('') + T(20, 75, '0', { t: 13, a: 'end' }) + T(20, 101, '−1', { t: 13, a: 'end', g: 700, c: C.rouge })
    + [200, 400, 600].map((n) => L(30 + 0.45 * n, 66, 30 + 0.45 * n, 74, { w: 1.4 }) + T(30 + 0.45 * n, 60, n, { t: 13 })).join('') + L(30, 96, 306, 96, { c: C.rouge, w: 1.8, d: '6 4' })
    + ligne(SERIES[0], { c: C.bleu, w: 2 }) + ligne(SERIES[1], { c: C.orange, w: 2 }) + T(170, 170, 'nombre de parties jouées', { t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1S2'] || {};
  window.MATHS_COURSES['1S2'] = {
    title: '1S2 : Variables aléatoires réelles, espérance, variance et écart-type',
    domain: 'Probabilités et Statistiques',
    intro: r`Une compagnie d'assurance ne sait pas quels clients auront un accident cette année. Elle fixe pourtant ses prix à l'avance.

**La question du chapitre :** comment prévoir en moyenne un nombre qui dépend du hasard, et comment mesurer le risque de s'en éloigner ?`,
    prerequis: [
      { id: '2S2', pour: 'loi de probabilité, tableau à double entrée' },
      { id: '1S1', pour: 'calculer une probabilité avec un arbre' },
      { id: '2S1', pour: 'moyenne pondérée et écart type d\'une série' },
      { id: '2S3', pour: 'simuler une expérience aléatoire en Python' },
      { id: '1A1', pour: 'maximum d\'un trinôme' }
    ],
    objectives: [
      'Traduire une phrase par un événement comme $\\{X \\leqslant a\\}$.',
      'Déterminer la loi d\'une variable aléatoire.',
      'Calculer une espérance et l\'interpréter.',
      'Trouver la mise qui rend un jeu équitable.',
      'Utiliser la linéarité de l\'espérance.',
      'Calculer une variance et un écart type.',
      'Comparer la moyenne d\'un échantillon à l\'espérance.'
    ],
    keyPoints: [
      {
        title: '1. Un nombre qui dépend du hasard',
        content: r`:::exemple Le jeu des tickets
On paie $3$ € pour tirer au hasard un ticket parmi $20$. Un ticket rapporte $20$ €, cinq rapportent $4$ €, les autres rien. On note $X$ le gain, mise déduite : $X = 20 - 3 = 17$, ou $X = 4 - 3 = 1$, ou $X = 0 - 3 = -3$.
:::

:::definition Variable aléatoire
Une **variable aléatoire réelle** $X$ est une fonction qui associe un nombre réel à chaque issue d'un univers fini.
:::

L'événement $\{X = a\}$ est formé des issues pour lesquelles $X$ vaut $a$. Ici, $\{X = 1\}$ est formé des cinq tickets à $4$ €. De même :

| $X$ vaut… | Événement |
|---|---|
| au plus $3$ | $\{X \leqslant 3\}$ |
| moins de $3$ | $\{X < 3\}$ |
| au moins $3$ | $\{X \geqslant 3\}$ |
| plus de $3$ | $\{X > 3\}$ |`
      },
      {
        title: '2. La loi de probabilité',
        content: r`:::definition
Donner la **loi** de $X$, c'est donner ses valeurs $x_1, \dots, x_k$ et leurs probabilités $p_i = P(X = x_i)$. La somme des $p_i$ vaut $1$.
:::

On compte les tickets pour chaque valeur :

| $x_i$ | $-3$ | $1$ | $17$ |
|---|---|---|---|
| $P(X = x_i)$ | $\dfrac{14}{20} = 0{,}7$ | $\dfrac{5}{20} = 0{,}25$ | $\dfrac{1}{20} = 0{,}05$ |

:::exemple Une inégalité regroupe plusieurs valeurs
$P(X \leqslant 1) = P(X = -3) + P(X = 1) = 0{,}7 + 0{,}25 = 0{,}95$, ou bien $1 - P(X = 17) = 0{,}95$.
:::

:::exemple Deux épreuves : un tableau à double entrée
On lance deux dés équilibrés à $4$ faces. $Y$ est le **plus petit** des deux nombres.

| | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| **$1$** | $1$ | $1$ | $1$ | $1$ |
| **$2$** | $1$ | $2$ | $2$ | $2$ |
| **$3$** | $1$ | $2$ | $3$ | $3$ |
| **$4$** | $1$ | $2$ | $3$ | $4$ |

La valeur $2$ apparaît dans $5$ cases sur $16$ : $P(Y = 2) = \dfrac{5}{16}$. Ce sont les **cases** qui ont la même probabilité, pas les valeurs de $Y$.
:::

Si la seconde épreuve dépend de la première, on dessine un **arbre** : on multiplie le long de chaque chemin, puis on additionne les chemins qui donnent la même valeur.`
      },
      {
        title: '3. L\'espérance : la moyenne à long terme',
        content: r`:::definition Espérance
L'**espérance** de $X$ est la moyenne de ses valeurs, pondérées par leurs probabilités :
$$\begin{aligned} E(X) &= x_1p_1 + x_2p_2 + \dots + x_kp_k \\ &= \sum_{i=1}^{k} x_ip_i \end{aligned}$$
Le signe $\sum$ se lit « somme ».
:::

:::exemple
$$\begin{aligned} E(X) &= -3 \times 0{,}7 + 1 \times 0{,}25 + 17 \times 0{,}05 \\ &= -2{,}1 + 0{,}25 + 0{,}85 = -1 \end{aligned}$$
Sur un grand nombre de parties, on perd en moyenne $1$ € par partie.
:::

` + BATONS + r`

Si les bâtons avaient un poids, l'axe tiendrait en équilibre sur $E(X)$. Le bâton de $17$ compte beaucoup, car il est loin.

:::attention Ce que l'espérance n'est pas
• Ce n'est pas la valeur la plus probable : ici, c'est $-3$.
• Ce n'est pas toujours une valeur de $X$ : on ne perd jamais $1$ € en une partie.
:::

:::question On joue $50$ parties. Va-t-on perdre $50$ € ?
C'est le total **prévu en moyenne**. Le vrai total dépend du hasard.
:::`
      },
      {
        title: '4. Gain, mise et jeu équitable',
        content: r`:::definition
Le **gain algébrique** $X$ est la somme reçue moins la mise. Le jeu est **équitable** si $E(X) = 0$, **favorable** au joueur si $E(X) > 0$.
:::

:::exemple Le prix juste d'un ticket
On **reçoit** en moyenne $20 \times 0{,}05 + 4 \times 0{,}25 = 2$ €. Le jeu est donc équitable avec une mise de $2$ € : la mise est égale à l'espérance de la somme reçue.
:::

:::exemple Une assurance
Un vélo à $600$ € est volé dans l'année avec la probabilité $0{,}03$. L'assureur le rembourse alors. Cela lui coûte en moyenne $600 \times 0{,}03 = 18$ € par client. S'il demande $25$ € par an, il garde en moyenne $25 - 18 = 7$ € par client.
:::`
      },
      {
        title: '5. La linéarité de l\'espérance',
        content: r`:::propriete
Pour $X$ et $Y$ définies sur le même univers, indépendantes ou non, et $a$, $b$ réels :
$$\begin{gathered} E(aX + b) = aE(X) + b \\ E(X + Y) = E(X) + E(Y) \end{gathered}$$
:::

:::exemple Tout doubler
Au jeu des tickets, on double gains et pertes, puis on offre $3$ €. Le gain est $Z = 2X + 3$, et $E(Z) = 2 \times (-1) + 3 = 1$.
:::

:::exemple Une somme, sans chercher sa loi
On lance trois dés équilibrés à $8$ faces. Pour un dé, l'espérance est $\dfrac{1 + 2 + \dots + 8}{8} = 4{,}5$. Pour la somme des trois, c'est $3 \times 4{,}5 = 13{,}5$.
:::

:::demonstration $E(aX + b) = aE(X) + b$
1. $aX + b$ prend la valeur $ax_i + b$ quand $X = x_i$, donc avec la probabilité $p_i$.
2. On développe chaque terme, puis on regroupe :
$$\begin{aligned} E(aX + b) &= \sum_{i=1}^{k} (ax_i + b)p_i \\ &= a \sum_{i=1}^{k} x_ip_i + b \sum_{i=1}^{k} p_i \end{aligned}$$
3. La première somme est $E(X)$, la seconde vaut $1$.
La formule de $E(X + Y)$ est admise.
:::`
      },
      {
        title: '6. Variance et écart type : mesurer le risque',
        content: r`Ces deux jeux ont la même espérance, $1$ €. Se valent-ils ?

` + DEUX + r`

Les gains du jeu risqué sont bien plus loin de $1$.

:::definition
La **variance** est l'espérance du carré de l'écart à $E(X)$ :
$$V(X) = \sum_{i=1}^{k} \left(x_i - E(X)\right)^2 p_i$$
L'**écart type** est $\sigma(X) = \sqrt{V(X)}$. Il a la même unité que $X$.
:::

:::exemple
• $V(X) = (0 - 1)^2 \times 0{,}2 + 0^2 \times 0{,}6 + (2 - 1)^2 \times 0{,}2 = 0{,}4$, donc $\sigma(X) \approx 0{,}63$ €.
• $V(Y) = (-4 - 1)^2 \times 0{,}2 + 0^2 \times 0{,}6 + (6 - 1)^2 \times 0{,}2 = 10$, donc $\sigma(Y) \approx 3{,}16$ €.
:::

:::question On trouve $V(X) = -2$. Est-ce possible ?
Non : une variance est une somme de termes positifs ou nuls. Elle est nulle seulement si $X$ prend toujours la même valeur.
:::

:::remarque Pour aller plus loin
Ici, $Y = 5X - 4$ : les écarts sont multipliés par $5$, leurs carrés par $25$. En général, $V(aX + b) = a^2V(X)$ et $\sigma(aX + b) = |a|\,\sigma(X)$ : ajouter $b$ ne change pas les écarts.
:::`
      },
      {
        title: '7. La formule de König-Huygens',
        content: r`:::theoreme
$$V(X) = E(X^2) - \left(E(X)\right)^2$$
C'est la moyenne des carrés, moins le carré de la moyenne.
:::

Pour $E(X^2)$, on met les **valeurs** au carré et on garde les probabilités.

:::exemple Le jeu des tickets, avec $E(X) = -1$
$$\begin{aligned} E(X^2) &= 9 \times 0{,}7 + 1 \times 0{,}25 + 289 \times 0{,}05 \\ &= 6{,}3 + 0{,}25 + 14{,}45 = 21 \end{aligned}$$
Donc $V(X) = 21 - (-1)^2 = 20$ et $\sigma(X) = \sqrt{20} \approx 4{,}47$ €.
:::

:::demonstration
On note $\mu = E(X)$.
1. On développe : $(x_i - \mu)^2 = x_i^2 - 2\mu x_i + \mu^2$.
2. On multiplie par $p_i$, puis on additionne :
$$\begin{aligned} V(X) = \sum_{i=1}^{k} x_i^2p_i &- 2\mu \sum_{i=1}^{k} x_ip_i \\ &+ \mu^2 \sum_{i=1}^{k} p_i \end{aligned}$$
3. Ces sommes valent $E(X^2)$, $\mu$ et $1$.
4. Donc $V(X) = E(X^2) - 2\mu^2 + \mu^2 = E(X^2) - \mu^2$.
:::

:::remarque Pour aller plus loin
De même, $E\left((X - x)^2\right) = (x - \mu)^2 + V(X)$ pour tout réel $x$. C'est minimal pour $x = \mu$.
:::`
      },
      {
        title: '8. Simuler : la moyenne d\'un échantillon',
        content: r`Jouer $n$ parties, c'est obtenir un **échantillon** de taille $n$. Ici, gain() simule une partie du jeu des tickets, et moyenne(n) la moyenne de $n$ parties.` + py(['from random import randint', '', 'def gain():', '    t = randint(1, 20)', '    if t == 1:', '        return 17', '    if t <= 6:', '        return 1', '    return -3', '', 'def moyenne(n):', '    s = 0', '    for k in range(n):', '        s = s + gain()', '    return s / n']) + MOYENNES + r`

Les moyennes de deux joueurs se rapprochent de $E(X) = -1$ : un grand échantillon donne une **estimation** de l'espérance.

:::propriete Observé par simulation
$X$ a pour espérance $\mu$ et pour écart type $\sigma$. Si $n$ est assez grand, dans environ $95\,\%$ des échantillons de taille $n$, la distance entre la moyenne $m$ et $\mu$ vérifie
$$|m - \mu| \leqslant \frac{2\sigma}{\sqrt{n}}$$
:::

:::exemple
Pour $n = 400$ parties, $\dfrac{2\sqrt{20}}{\sqrt{400}} \approx 0{,}45$ : la moyenne est le plus souvent entre $-1{,}45$ et $-0{,}55$.
:::

On le vérifie sur $N$ échantillons :` + py(['from math import sqrt', '', 'def proportion(N, n):', '    d = 2 * sqrt(20) / sqrt(n)', '    c = 0', '    for j in range(N):', '        if abs(moyenne(n) + 1) <= d:', '            c = c + 1', '    return c / N'])
      },
      {
        title: '9. Programmer l\'espérance et la variance',
        content: r`Les valeurs et les probabilités sont dans deux listes (chapitre 1S3) : val[0] est la première valeur, p[0] sa probabilité.` + py(['def esperance(val, p):', '    s = 0', '    for i in range(len(val)):', '        s = s + val[i] * p[i]', '    return s', '', 'def variance(val, p):', '    m = esperance(val, p)', '    s = 0', '    for i in range(len(val)):', '        e = val[i] - m', '        s = s + e**2 * p[i]', '    return s']) + r`L'écart type s'obtient avec sqrt(variance(val, p)).`
      }
    ],
    methods: [
      {
        title: 'Méthode : Lire une loi dans un tableau ou sur un diagramme',
        example: r`$X$ prend les valeurs $-1$, $2$, $4$ et $9$ avec les probabilités $0{,}35$, $p$, $0{,}3$ et $0{,}15$ (hauteurs des bâtons). Calculer $p$, puis $P(X \geqslant 2)$.`,
        steps: [
          r`**Utiliser la somme.** $p = 1 - (0{,}35 + 0{,}3 + 0{,}15) = 0{,}2$.`,
          r`**Choisir les valeurs.** $\{X \geqslant 2\}$ regroupe $2$, $4$ et $9$.`,
          r`**Additionner.** $P(X \geqslant 2) = 0{,}2 + 0{,}3 + 0{,}15 = 0{,}65$.`
        ]
      },
      {
        title: 'Méthode : Déterminer une loi puis calculer $E(X)$, $V(X)$ et $\\sigma(X)$',
        example: r`Une urne contient $2$ boules rouges, $3$ vertes et $5$ blanches, indiscernables au toucher. On tire une boule : rouge, on gagne $5$ € ; verte, $2$ € ; blanche, on perd $2$ €. $X$ est le gain algébrique.`,
        steps: [
          r`**Donner la loi.** $P(X = 5) = \dfrac{2}{10} = 0{,}2$, $P(X = 2) = 0{,}3$ et $P(X = -2) = 0{,}5$.`,
          r`**Calculer l'espérance.** $E(X) = 5 \times 0{,}2 + 2 \times 0{,}3 - 2 \times 0{,}5 = 0{,}6$.`,
          r`**Calculer $E(X^2)$.** $25 \times 0{,}2 + 4 \times 0{,}3 + 4 \times 0{,}5 = 8{,}2$.`,
          r`**Appliquer König-Huygens.** $V(X) = 8{,}2 - 0{,}6^2 = 7{,}84$ et $\sigma(X) = \sqrt{7{,}84} = 2{,}8$.`
        ]
      },
      {
        title: 'Méthode : Rendre un jeu équitable',
        example: r`On paie $3$ €, puis on tire une carte dans un jeu de $32$ cartes. Si c'est un cœur, on reçoit $G$ euros, sinon rien. Trouver $G$ pour que le jeu soit équitable.`,
        steps: [
          r`**Donner la loi du gain algébrique.** $P(X = G - 3) = \dfrac{8}{32} = \dfrac{1}{4}$ et $P(X = -3) = \dfrac{3}{4}$.`,
          r`**Calculer l'espérance.** $E(X) = \dfrac{1}{4}(G - 3) - \dfrac{3}{4} \times 3 = \dfrac{G}{4} - 3$.`,
          r`**Résoudre $E(X) = 0$.** $\dfrac{G}{4} = 3$, donc $G = 12$ €.`
        ]
      },
      {
        title: 'Méthode : Retrouver une valeur ou des probabilités à partir de $E(X)$',
        example: r`$X$ prend les valeurs $0$, $2$ et $5$ avec les probabilités $0{,}3$, $p$ et $q$, et $E(X) = 2$. Trouver $p$ et $q$.`,
        steps: [
          r`**Écrire les deux équations.** La somme donne $p + q = 0{,}7$. L'espérance donne $2p + 5q = 2$.`,
          r`**Remplacer.** $p = 0{,}7 - q$, donc $2(0{,}7 - q) + 5q = 2$, soit $3q = 0{,}6$.`,
          r`**Conclure.** $q = 0{,}2$ et $p = 0{,}5$. Contrôle : $2 \times 0{,}5 + 5 \times 0{,}2 = 2$.`,
          r`**Si seule une valeur $a$ manque.** On isole son produit dans l'espérance, puis on divise par sa probabilité.`
        ]
      },
      {
        title: 'Méthode : Choisir le prix qui rapporte le plus',
        example: r`Un gâteau coûte $2$ € à fabriquer. Au prix de $x$ euros ($2 \leqslant x \leqslant 10$), un visiteur l'achète avec la probabilité $1 - \dfrac{x}{10}$. Quel prix rend maximale l'espérance du bénéfice $B$ ?`,
        steps: [
          r`**Donner la loi.** $B = x - 2$ avec la probabilité $1 - \dfrac{x}{10}$, et $B = 0$ sinon.`,
          r`**Calculer l'espérance.** $E(B) = (x - 2)\left(1 - \dfrac{x}{10}\right) = \dfrac{1}{10}(x - 2)(10 - x)$.`,
          r`**Trouver le maximum.** Le coefficient de $x^2$ est négatif : ce trinôme est maximal au milieu de ses racines $2$ et $10$, donc pour $x = 6$ €.`
        ]
      },
      {
        title: 'Méthode : Comparer la moyenne d\'un échantillon à l\'espérance',
        example: r`$X$ a pour espérance $\mu = 50$ et pour écart type $\sigma = 6$. On simule $800$ échantillons de taille $n = 144$. Pour $764$ d'entre eux, la moyenne $m$ est à une distance d'au plus $\dfrac{2\sigma}{\sqrt{n}}$ de $\mu$.`,
        steps: [
          r`**Calculer l'écart.** $\dfrac{2\sigma}{\sqrt{n}} = \dfrac{12}{12} = 1$. Donc $m \in [49 ; 51]$.`,
          r`**Calculer la proportion.** On divise par le nombre d'échantillons, pas par leur taille : $\dfrac{764}{800} = 0{,}955$.`,
          r`**Changer la taille.** Pour un écart $3$ fois plus petit, on multiplie $n$ par $3^2 = 9$.`
        ]
      }
    ],
    traps: [
      r`Oublier la mise. Si elle est de $3$ €, un ticket perdant donne $X = -3$, pas $0$.`,
      r`Diviser $\sum x_ip_i$ par le nombre de valeurs. Les probabilités sont déjà les poids : il n'y a plus rien à diviser.`,
      r`Écrire $V(2X) = 2V(X)$. Les écarts doublent, donc leurs carrés sont multipliés par $4$ (pour aller plus loin).`
    ],
    recap: [
      r`Loi de $X$ : ses valeurs $x_i$ et leurs probabilités $p_i$, de somme $1$.`,
      r`$E(X) = x_1p_1 + \dots + x_kp_k$ : la moyenne à long terme.`,
      r`Gain algébrique $=$ somme reçue $-$ mise. Jeu équitable : $E(X) = 0$.`,
      r`$E(aX + b) = aE(X) + b$ et $E(X + Y) = E(X) + E(Y)$.`,
      r`$V(X) = E(X^2) - \left(E(X)\right)^2$, toujours positive ou nulle.`,
      r`$\sigma(X) = \sqrt{V(X)}$ : plus il est grand, plus les valeurs sont dispersées.`
    ],
    flashcards: avant.flashcards
  };
})();
