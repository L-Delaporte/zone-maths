/**
 * Cours 2A2 : variations et extremums d'une fonction. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (...l) => '\n\n' + ['```python', ...l, '```'].join('\n') + '\n\n';
  const { C, L, T, fig, ligne, fleche, point, repere } = window.MathsGenerators.atelierFigures;

  /** Courbe lisse qui passe par (de ; ys[0]), (de + 1 ; ys[1])… et reste monotone entre deux de ces points */
  const lisse = (de, ys) => {
    const p = ys.slice(1).map((y, i) => y - ys[i]), m = ys.map((_, i) => (i === 0 ? p[0] : i === p.length ? p[i - 1] : p[i - 1] * p[i] <= 0 ? 0 : 2 * p[i - 1] * p[i] / (p[i - 1] + p[i])));
    return (x) => { const i = Math.min(p.length - 1, Math.max(0, Math.floor(x - de))), t = x - de - i, u = 1 - t; return ys[i] * (1 + 2 * t) * u * u + m[i] * t * u * u + ys[i + 1] * t * t * (3 - 2 * t) - m[i + 1] * t * t * u; };
  };
  const guide = ({ X, Y }, x, y) => L(X(x), Y(0), X(x), Y(y), { c: C.gris, d: '4 4' });

  // La fonction f qui sert dans tout le cours : 0 en −4, 3 en −2, −2 en 2, 4 en 5
  const f = lisse(-4, [0, 2, 3, 2.4, 0.5, -1.4, -2, 0, 2.2, 4]);
  const COURBE = repere({
    x: [-5, 6], y: [-3, 5], pasX: 1, pasY: 1,
    courbes: [{ f, nom: 'f', de: -4, a: -2 }, { f, de: -2, a: 2, c: C.rouge }, { f, de: 2, a: 5 }],
    points: [[-4, 0, '', C.bleu], [-2, 3, '', C.encre], [2, -2, '', C.encre], [5, 4, '', C.bleu]],
    plus: (r0) => guide(r0, -2, 3) + guide(r0, 2, -2) + guide(r0, 5, 4),
    dit: 'Courbe d\'une fonction f définie sur [−4 ; 5]. Elle monte du point (−4 ; 0) au point (−2 ; 3), descend jusqu\'au point (2 ; −2), puis remonte jusqu\'au point (5 ; 4). Les deux parties qui montent sont en bleu, la partie qui descend est en rouge. Des pointillés relient les points d\'abscisses −2, 2 et 5 à l\'axe des abscisses.'
  });

  // Ordre conservé, ordre inversé : deux courbes côte à côte
  const volet = (x0, up, c, titre) => {
    const g = (t) => (up ? 118 - 88 * t * t : 30 + 88 * t * t), X = (t) => x0 + 12 + 102 * t, pts = Array.from({ length: 21 }, (_, i) => [X(i / 20), g(i / 20)]), bas = 132;
    const proj = (t, a) => L(X(t), bas, X(t), g(t), { c: C.gris, d: '4 4' }) + L(X(t), g(t), x0, g(t), { c: C.gris, d: '4 4' }) + point([X(t), g(t)], c) + T(X(t), bas + 18, a, { t: 14 }) + T(x0 - 5, g(t) + 5, `f(${a})`, { t: 14, a: 'end' });
    return fleche([x0, bas], [x0 + 126, bas], { c: C.encre, w: 1.6 }) + fleche([x0, bas], [x0, 12], { c: C.encre, w: 1.6 }) + ligne(pts, { c, w: 2.6 }) + proj(0.45, 'a') + proj(0.88, 'b') + T(x0 + 58, 172, titre, { t: 14, c });
  };
  const ORDRE = fig('Deux courbes. À gauche, une courbe qui monte : a est à gauche de b, et f(a) est plus bas que f(b). À droite, une courbe qui descend : a est à gauche de b, et f(a) est plus haut que f(b).',
    volet(34, true, C.bleu, 'ordre conservé') + volet(200, false, C.rouge, 'ordre inversé'));

  // Profil de la gouttière
  const GOUTTIERE = fig('Profil de la gouttière, en forme de U : deux bords verticaux de hauteur x, et un fond horizontal de largeur 30 − 2x.',
    ligne([[60, 20], [60, 110], [220, 110], [220, 20]], { c: C.bleu, w: 4 }) + T(46, 70, 'x', { t: 16, a: 'end' }) + T(234, 70, 'x', { t: 16, a: 'start' }) + T(140, 132, '30 − 2x', { t: 16 }) + L(60, 38, 220, 38, { c: C.gris, d: '5 4' }) + T(140, 78, 'eau', { t: 14, c: C.gris }));

  // Figure de la méthode « de la courbe au tableau »
  const g = lisse(-3, [-2, 0, 2, 3, 2, 0, -1, 2]);
  const METHODE = repere({
    x: [-4, 5], y: [-3, 4], pasX: 1, pasY: 1, l: 260, courbes: [{ f: g, nom: 'g', de: -3, a: 4 }],
    points: [[-3, -2, '', C.bleu], [0, 3, '', C.rouge], [3, -1, '', C.rouge], [4, 2, '', C.bleu]],
    dit: 'Courbe d\'une fonction g définie sur [−3 ; 4], passant par les points (−3 ; −2), (−2 ; 0), (−1 ; 2), (0 ; 3), (1 ; 2), (2 ; 0), (3 ; −1) et (4 ; 2).'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2A2'] || {};
  window.MATHS_COURSES['2A2'] = {
    title: '2A2 : Variations et extremums d\'une fonction',
    domain: 'Analyse et Fonctions',
    intro: r`Une gouttière se fabrique avec une bande de zinc large de $30$ cm : on relève les deux bords. Trop peu, l'eau déborde. Trop, il ne reste plus de fond. Quel pliage laisse passer le plus d'eau ?

**La question du chapitre :** où une fonction augmente-t-elle, où diminue-t-elle, et quelle est sa plus grande valeur ?`,
    prerequis: [
      { id: '2A1', pour: 'lire une image sur une courbe, ensemble de définition' },
      { id: '2N1', pour: 'intervalles et inégalités' },
      { id: 'N2', pour: 'développer et factoriser une expression avec des carrés' }
    ],
    objectives: [
      'Lire et démontrer un sens de variation.',
      'Dresser et exploiter un tableau de variations.',
      'Comparer deux images sans les calculer.',
      'Trouver un maximum, un minimum, et où ils sont atteints.',
      'Interpréter les coefficients d\'une fonction affine.',
      'Résoudre un problème d\'optimisation.',
      'Approcher un maximum ou une solution par un algorithme.'
    ],
    keyPoints: [
      {
        title: '1. Lire une courbe de gauche à droite',
        content: r`:::idee
On suit la courbe **de gauche à droite**, comme un chemin.
:::

` + COURBE + r`

:::definition Avec des mots
Quand $x$ augmente dans un intervalle $I$ :
• si $f(x)$ augmente, $f$ est **croissante** sur $I$ (la courbe monte) ;
• si $f(x)$ diminue, $f$ est **décroissante** sur $I$ (la courbe descend).
:::

:::exemple
La courbe monte, descend, puis remonte. La fonction $f$ est croissante sur $[-4 ; -2]$, décroissante sur $[-2 ; 2]$ et croissante sur $[2 ; 5]$.
:::

:::attention Les intervalles se lisent sur l'axe des abscisses
On ne dit pas « $f$ est croissante sur $[0 ; 3]$ ». Ici, $0$ et $3$ sont des images, lues sur l'axe des ordonnées.
:::

:::question Peut-on dire que $f$ est croissante sur $[-4 ; -2] \cup [2 ; 5]$ ?
Non. On a $-2 < 3$, mais $f(-2) = 3$ est plus grand que $f(3) = 0$. On écrit : « $f$ est croissante sur $[-4 ; -2]$ **et** sur $[2 ; 5]$ ».
:::`
      },
      {
        title: '2. La définition, avec des inégalités',
        content: r`:::definition
• $f$ est **strictement croissante** sur $I$ si elle **conserve l'ordre** : pour tous réels $a$ et $b$ de $I$,
$$\text{si } a < b, \text{ alors } f(a) < f(b)$$
• $f$ est **strictement décroissante** sur $I$ si elle **inverse l'ordre** : pour tous réels $a$ et $b$ de $I$,
$$\text{si } a < b, \text{ alors } f(a) > f(b)$$
Une fonction est **monotone** sur $I$ si elle a un seul sens de variation sur tout $I$.
:::

` + ORDRE + r`

:::exemple Avec $f(x) = 5 - x$
Si $a < b$, alors $-a > -b$, donc $5 - a > 5 - b$, c'est-à-dire $f(a) > f(b)$. La fonction $f$ est strictement décroissante sur $\mathbb{R}$.
:::

:::remarque Sans le mot « strictement »
On accepte l'égalité : $f(a) \leqslant f(b)$ pour croissante, $f(a) \geqslant f(b)$ pour décroissante. Une fonction constante est les deux à la fois.
:::

:::question On sait que $f(-4) < f(5)$. La fonction est-elle croissante sur $[-4 ; 5]$ ?
Pas forcément : la définition parle de **tous** les nombres $a < b$. Dans la partie 1, $f(-4) < f(5)$, et pourtant la courbe descend entre $-2$ et $2$.
:::`
      },
      {
        title: '3. Le tableau de variations',
        content: r`:::definition
Le **tableau de variations** résume la courbe :
• 1re ligne : les bornes de l'intervalle et les abscisses où le sens change ;
• 2e ligne : une flèche par intervalle, avec les images à chaque bout.
:::

:::exemple Pour la courbe de la partie 1
| $x$ | $-4$ | | $-2$ | | $2$ | | $5$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $0$ | ↗ | $3$ | ↘ | $-2$ | ↗ | $4$ |
:::

Une flèche indique une fonction **strictement** monotone.

:::propriete Compter les solutions de $f(x) = k$
La courbe est tracée d'un seul tenant. Le long d'une flèche qui va de $u$ à $v$, la fonction prend **une seule fois** chaque valeur comprise entre $u$ et $v$, et aucune autre.
:::

:::exemple Résoudre $f(x) = 1$, sans la courbe
$1$ est compris entre $0$ et $3$, entre $-2$ et $3$, puis entre $-2$ et $4$ : il y a $3$ solutions, une par flèche.
:::

:::question Et pour $f(x) = 3$ ?
Il y a $2$ solutions : $-2$, au bout de deux flèches mais comptée une fois, et une autre entre $2$ et $5$.
:::`
      },
      {
        title: '4. Comparer deux images sans les calculer',
        content: r`:::propriete
Si $a$ et $b$ sont dans un **même intervalle** où $f$ est strictement monotone, il suffit de comparer $a$ et $b$ : l'ordre est conservé si $f$ est croissante, inversé si elle est décroissante.
:::

:::exemple Avec le tableau de la partie 3
$-1$ et $0{,}5$ sont dans $[-2 ; 2]$, où $f$ est strictement décroissante. Comme $-1 < 0{,}5$, on a $f(-1) > f(0{,}5)$.
:::

:::question Avec le seul tableau, peut-on comparer $f(-3)$ et $f(1)$ ?
Non : $-3$ et $1$ sont sous deux flèches différentes. $f(-3)$ est entre $0$ et $3$, et $f(1)$ entre $-2$ et $3$ : les deux ordres sont possibles.
:::`
      },
      {
        title: '5. Maximum et minimum',
        content: r`:::definition
Soit $a$ un nombre de l'intervalle $I$.
• $f(a)$ est le **maximum** de $f$ sur $I$ si, pour tout $x$ de $I$, $f(x) \leqslant f(a)$.
• $f(a)$ est le **minimum** de $f$ sur $I$ si, pour tout $x$ de $I$, $f(x) \geqslant f(a)$.
Un **extremum** est un maximum ou un minimum. On dit qu'il est **atteint** en $a$.
:::

:::methode Avec un tableau de variations
On compare **toutes** les valeurs de la 2e ligne.
:::

:::exemple Avec le tableau de la partie 3
• Le maximum de $f$ sur $[-4 ; 5]$ est $4$, atteint en $5$ : c'est une borne.
• Le minimum est $-2$, atteint en $2$.
Donc $-2 \leqslant f(x) \leqslant 4$ : c'est le meilleur **encadrement** de $f(x)$ sur $[-4 ; 5]$.
:::

:::attention Une valeur et un endroit
Le maximum est une **image** ($4$). L'endroit où il est atteint est une valeur de $x$ ($5$).
:::

:::question Une fonction a-t-elle toujours un maximum ?
Non. Sur $[0 ; 3[$, la fonction $x \mapsto 2x$ s'approche de $6$ autant qu'on veut, mais ne vaut jamais $6$, car $3$ est exclu.
:::`
      },
      {
        title: '6. Fonctions affines : le signe de $m$ décide',
        content: r`:::propriete
Soit $f(x) = mx + p$ une fonction affine.
• Si $m > 0$, $f$ est strictement croissante sur $\mathbb{R}$.
• Si $m < 0$, $f$ est strictement décroissante sur $\mathbb{R}$.
• Si $m = 0$, $f$ est constante.
:::

:::demonstration
1. Soient $a$ et $b$ deux réels tels que $a < b$.
2. $f(b) - f(a) = (mb + p) - (ma + p) = m(b - a)$.
3. Comme $b - a > 0$, cette différence a le **signe de $m$**.
4. Donc $f(a) < f(b)$ si $m > 0$, $f(a) > f(b)$ si $m < 0$, et $f(a) = f(b)$ si $m = 0$.
:::

:::propriete Ce que disent $m$ et $p$
• $m$ est le **taux d'accroissement** : pour $a \neq b$, $\dfrac{f(b) - f(a)}{b - a} = m$. Quand $x$ augmente de $h$, $f(x)$ varie de $m \times h$.
• $p = f(0)$ est l'**ordonnée à l'origine**.
:::

:::exemple
Soit $g(x) = -3x + 12$. Quand $x$ augmente de $5$, $g(x)$ varie de $-3 \times 5 = -15$ : il **diminue** de $15$.

$g$ est décroissante, car $-3 < 0$, et s'annule en $4$. Sa droite descend et coupe l'axe des abscisses en $4$ : $g(x)$ est positif **avant** $4$, négatif **après**.

| $x$ | $-\infty$ | | $4$ | | $+\infty$ |
|---|---|---|---|---|---|
| $g(x)$ | | $+$ | $0$ | $-$ | |
:::

:::question Une fonction croissante est-elle toujours positive ?
Non. $x \mapsto x - 100$ est croissante, et pourtant l'image de $50$ est $-50$.
:::`
      },
      {
        title: '7. Un problème d\'optimisation',
        content: r`:::idee
**Optimiser**, c'est chercher le maximum ou le minimum d'une grandeur, écrite comme une fonction d'une variable $x$.
:::

Revenons à la gouttière. On relève $x$ cm de chaque côté, avec $0 < x < 15$.

` + GOUTTIERE + r`

L'eau passe dans un rectangle de hauteur $x$ et de largeur $30 - 2x$. Son aire, en cm², est $A(x) = x(30 - 2x)$.

| $x$ | $6$ | $7$ | $8$ | $9$ |
|---|---|---|---|---|
| $A(x)$ | $108$ | $112$ | $112$ | $108$ |

Le maximum semble atteint entre $7$ et $8$. On admet que $A(x) = 112{,}5 - 2(x - 7{,}5)^2$ (on le vérifie en développant).

Comme $-2(x - 7{,}5)^2$ est négatif ou nul, on a $A(x) \leqslant 112{,}5$ pour tout $x$. De plus, $A(7{,}5) = 112{,}5$ : c'est le maximum.

On relève donc $7{,}5$ cm de chaque côté, et le fond mesure $30 - 2 \times 7{,}5 = 15$ cm.

:::question Le tableau de valeurs suffisait-il ?
Non : il donne $112$. Quelques valeurs aident à **deviner** le maximum, pas à le démontrer.
:::

:::remarque
La même méthode montre que, parmi les rectangles de même périmètre, c'est le **carré** qui a la plus grande aire.
:::`
      },
      {
        title: '8. Approcher un maximum avec Python',
        content: r`:::methode Le balayage
On calcule $f(x)$ pour des valeurs de $x$ régulièrement espacées, et on garde la plus grande image rencontrée.
:::` + py('def balayage(f, a, b, n):', '    pas = (b - a) / n', '    M = f(a)', '    for k in range(1, n + 1):', '        y = f(a + k * pas)', '        if y > M:', '            M = y', '    return M') + r`:::exemple Pour la gouttière, entre $0$ et $15$
Avec n = 15, le pas est $1$ : on obtient $112$. Avec n = 30, on obtient $112{,}5$. Le vrai maximum peut dépasser un peu la valeur trouvée.
:::

:::methode La dichotomie : couper en deux
Pour une fonction croissante puis décroissante : si $f$ augmente encore juste après le milieu $m$, le maximum est atteint à droite ; sinon, à gauche (à un petit écart $d$ près). On recommence avec la moitié gardée.
:::` + py('def dichotomie(f, a, b, e):', '    d = e / 10', '    while b - a > e:', '        m = (a + b) / 2', '        if f(m) < f(m + d):', '            a = m', '        else:', '            b = m + d', '    return a, b') + r`:::remarque Pour aller plus loin : la longueur d'une courbe
On remplace la courbe par $n$ petits segments ; une boucle additionne leurs longueurs, calculées avec la formule de la distance.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Passer de la courbe au tableau de variations',
        example: r`Dresser le tableau de variations de la fonction $g$ représentée ci-dessous.

` + METHODE,
        steps: [
          r`**Remplir la ligne des $x$.** On place les bornes $-3$ et $4$, et les abscisses où la courbe change de sens : $0$ et $3$.`,
          r`**Tracer les flèches.** De gauche à droite, la courbe monte, descend, puis remonte.`,
          r`**Écrire les images.** On lit les ordonnées des quatre points : $-2$, $3$, $-1$ et $2$.

| $x$ | $-3$ | | $0$ | | $3$ | | $4$ |
|---|---|---|---|---|---|---|---|
| $g(x)$ | $-2$ | ↗ | $3$ | ↘ | $-1$ | ↗ | $2$ |`,
          r`**Contrôler.** Une flèche qui monte va vers un nombre plus grand.`
        ]
      },
      {
        title: 'Méthode : Exploiter un tableau de variations',
        example: r`La courbe de $f$ est d'un seul tenant. Donner ses extremums et le nombre de solutions de $f(x) = 0$.

| $x$ | $-4$ | | $-1$ | | $3$ | | $6$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $2$ | ↗ | $7$ | ↘ | $-2$ | ↗ | $4$ |`,
        steps: [
          r`**Trouver les extremums.** Dans la 2e ligne, la plus grande valeur est $7$ : le maximum est $7$, atteint en $-1$. La plus petite est $-2$ : le minimum est $-2$, atteint en $3$.`,
          r`**Chercher $0$ le long de chaque flèche.** De $2$ à $7$ : non. De $7$ à $-2$ : oui, une fois. De $-2$ à $4$ : oui, une fois.`,
          r`**Conclure.** L'équation $f(x) = 0$ a $2$ solutions.`
        ]
      },
      {
        title: 'Méthode : Comparer deux images avec le tableau de variations',
        example: r`La fonction $f$ est strictement décroissante sur $[1 ; 5]$. Comparer $f(2)$ et $f(4{,}5)$.`,
        steps: [
          r`**Vérifier l'intervalle.** $2$ et $4{,}5$ sont tous les deux dans $[1 ; 5]$.`,
          r`**Comparer les nombres.** $2 < 4{,}5$.`,
          r`**Appliquer le sens de variation.** $f$ est strictement décroissante : elle inverse l'ordre.`,
          r`**Conclure.** $f(2) > f(4{,}5)$.`
        ]
      },
      {
        title: 'Méthode : Démontrer un sens de variation avec la définition',
        example: r`Démontrer que la fonction $f(x) = x^2$ est strictement décroissante sur $]-\infty ; 0]$.`,
        steps: [
          r`**Choisir deux nombres.** Soient $a$ et $b$ dans $]-\infty ; 0]$, avec $a < b$.`,
          r`**Factoriser la différence des images.** $f(b) - f(a) = b^2 - a^2 = (b - a)(b + a)$.`,
          r`**Étudier son signe.** $b - a > 0$ car $a < b$. Et $b + a < 0$ car $a < 0$ et $b \leqslant 0$. Le produit est donc négatif.`,
          r`**Conclure.** $f(b) - f(a) < 0$, donc $f(a) > f(b)$ : $f$ est strictement décroissante sur $]-\infty ; 0]$.`
        ]
      },
      {
        title: 'Méthode : Extremums d\'une fonction de référence sur un intervalle',
        example: r`La fonction carré est décroissante sur $]-\infty ; 0]$ et croissante sur $[0 ; +\infty[$ (chapitre 2A3). Encadrer $x^2$ quand $x$ est dans $[-2{,}5 ; 1{,}5]$.`,
        steps: [
          r`**Regarder si le sens change.** Oui, en $0$, qui est dans l'intervalle.`,
          r`**Calculer les images utiles.** $(-2{,}5)^2 = 6{,}25$, $0^2 = 0$ et $1{,}5^2 = 2{,}25$.

| $x$ | $-2{,}5$ | | $0$ | | $1{,}5$ |
|---|---|---|---|---|---|
| $x^2$ | $6{,}25$ | ↘ | $0$ | ↗ | $2{,}25$ |`,
          r`**Conclure.** $0 \leqslant x^2 \leqslant 6{,}25$. Si le sens ne change pas, les deux bornes suffisent.`
        ]
      },
      {
        title: 'Méthode : Trouver un extremum grâce à un carré',
        example: r`Trouver l'extremum de $f(x) = -3(x + 4)^2 + 10$ sur $\mathbb{R}$.`,
        steps: [
          r`**Partir du carré.** Pour tout réel $x$, $(x + 4)^2 \geqslant 0$.`,
          r`**Multiplier par $-3$.** C'est un nombre négatif, l'ordre s'inverse : $-3(x + 4)^2 \leqslant 0$. Avec un nombre positif, on trouverait un minimum.`,
          r`**Ajouter la constante.** $f(x) \leqslant 10$.`,
          r`**Chercher où le carré s'annule.** $x + 4 = 0$ pour $x = -4$, et $f(-4) = 10$.`,
          r`**Conclure.** Le maximum de $f$ est $10$, atteint en $-4$.`
        ]
      },
      {
        title: 'Méthode : Interpréter les coefficients d\'une fonction affine',
        example: r`Un réservoir de $500$ L se vide de $20$ L par minute. Étudier le volume $V(t)$, en litres, au bout de $t$ minutes.`,
        steps: [
          r`**Trouver $p$ et $m$.** Au départ, $p = V(0) = 500$. Le volume **baisse** de $20$ L par minute, donc $m = -20$ et $V(t) = -20t + 500$.`,
          r`**Donner le sens de variation.** $m < 0$ : $V$ est strictement décroissante.`,
          r`**Revenir au problème.** $V(t) = 0$ pour $t = 25$ : la formule n'a de sens que sur $[0 ; 25]$.`
        ]
      },
      {
        title: 'Méthode : Encadrer une solution par dichotomie',
        example: r`La fonction $f(x) = x^3 + x$ est strictement croissante. Encadrer la solution de $f(x) = 5$, sachant que $f(1) = 2$ et $f(2) = 10$.`,
        steps: [
          r`**Calculer l'image du milieu.** $f(1{,}5) = 4{,}875$.`,
          r`**Garder la bonne moitié.** $4{,}875 < 5$ et $f$ est croissante : la solution est dans $[1{,}5 ; 2]$.`,
          r`**Recommencer.** $f(1{,}75) \approx 7{,}11 > 5$ : la solution est dans $[1{,}5 ; 1{,}75]$. La longueur est divisée par $2$ à chaque étape.`
        ]
      }
    ],
    traps: [
      r`Confondre le maximum et l'endroit où il est atteint. « Le maximum est $8$, atteint en $3$ » veut dire $f(3) = 8$.`,
      r`Oublier les bornes : le maximum n'est pas toujours au sommet d'une bosse.`,
      r`Dans $f(x) = 7 - 2x$, le coefficient $m$ est $-2$, et non $7$ : c'est le nombre qui multiplie $x$.`
    ],
    recap: [
      r`**Strictement croissante** : si $a < b$, alors $f(a) < f(b)$. La courbe monte.`,
      r`**Strictement décroissante** : si $a < b$, alors $f(a) > f(b)$. La courbe descend.`,
      r`Les intervalles de variation se lisent sur l'axe des **abscisses**.`,
      r`**Maximum** : la plus grande **image**. **Minimum** : la plus petite. On regarde aussi les bornes.`,
      r`**Fonction affine** $f(x) = mx + p$ : croissante si $m > 0$, décroissante si $m < 0$.`,
      r`**Démontrer** un sens de variation : on étudie le signe de $f(b) - f(a)$, avec $a < b$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
