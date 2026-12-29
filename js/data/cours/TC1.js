/**
 * Cours TC1 : lois uniformes, loi géométrique, lois à densité, loi exponentielle (maths complémentaires). Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, polygone, ligne, point, T, L } = window.MathsGenerators.atelierFigures;
  const fr = (x) => String(x).replace('.', ',');

  /** Axes : ox et oy, listes de graduations ; X et Y, passage aux pixels */
  const axes = (X, Y, xs, ys, xmax, ymax) => L(X(xs[0]), Y(0), X(xmax), Y(0), { w: 1.6 }) + L(X(xs[0]), Y(0), X(xs[0]), Y(ymax), { w: 1.6 })
    + xs.map((v) => L(X(v), Y(0), X(v), Y(0) + 5, { w: 1.4 }) + T(X(v), Y(0) + 20, fr(v), { t: 14 })).join('')
    + ys.map((v) => L(X(xs[0]) - 5, Y(v), X(xs[0]), Y(v), { w: 1.4 }) + T(X(xs[0]) - 8, Y(v) + 5, fr(v), { t: 14, a: 'end' })).join('');
  const courbe = (f, a, b, X, Y) => Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; });
  const sous = (f, a, b, X, Y) => polygone([[X(a), Y(0)], ...courbe(f, a, b, X, Y), [X(b), Y(0)]], { fond: C.bleu, f: 0.28, c: C.bleu, w: 1 });

  // Loi géométrique de paramètre 0,45
  const Xg = (k) => k * 36, Yg = (p) => 150 - p * 300;
  const BATONS = fig('Diagramme en bâtons de la loi géométrique de paramètre 0,45, pour k de 1 à 7. Le premier bâton a pour hauteur 0,45. La hauteur de chaque bâton est égale à 0,55 fois celle du précédent : environ 0,25, puis 0,14, puis 0,07.',
    [1, 2, 3, 4, 5, 6, 7].map((k) => { const p = 0.45 * 0.55 ** (k - 1); return rect(Xg(k) - 7, Yg(p), 14, p * 300, { fond: C.bleu, f: 0.6, c: C.bleu, w: 1 }) + T(Xg(k), 170, k, { t: 14 }); }).join('')
    + L(0, 150, 276, 150, { w: 1.6 }) + L(0, 150, 0, 4, { w: 1.6 }) + [0.1, 0.2, 0.3, 0.4].map((v) => L(-5, Yg(v), 0, Yg(v), { w: 1.4 }) + T(-8, Yg(v) + 5, fr(v), { t: 14, a: 'end' })).join('')
    + [1, 2].map((k) => T(Xg(k + 1) + 12, Yg(0.45 * 0.55 ** k) - 12, '× 0,55', { t: 14, c: C.orange, g: 700, a: 'start' })).join(''));

  // Densité 4x³ sur [0 ; 1]
  const Xd = (x) => x * 230, Yd = (y) => 160 - y * 38, f4 = (x) => 4 * x ** 3;
  const AIRE = fig('Courbe de la densité f(x) = 4x³ sur [0 ; 1]. Elle part du point (0 ; 0) et monte jusqu\'au point (1 ; 4). L\'aire sous la courbe entre x = 0,5 et x = 0,8 est coloriée.',
    sous(f4, 0.5, 0.8, Xd, Yd) + axes(Xd, Yd, [0, 0.5, 0.8, 1], [1, 2, 3, 4], 1.1, 4.2) + L(Xd(1), Yd(0), Xd(1), Yd(4), { c: C.gris, w: 1.3, d: '5 4' })
    + ligne(courbe(f4, 0, 1, Xd, Yd), { c: C.bleu, w: 2.6 }));

  // Loi uniforme sur [20 ; 32]
  const Xu = (x) => (x - 16) * 14, Yu = (y) => 110 - y * 900;
  const RECT = fig('Densité de la loi uniforme sur [20 ; 32] : segment horizontal à la hauteur 1/12 entre x = 20 et x = 32. L\'aire du rectangle situé sous ce segment entre x = 24 et x = 29 est coloriée.',
    rect(Xu(24), Yu(1 / 12), Xu(29) - Xu(24), 75, { fond: C.bleu, f: 0.28, c: C.bleu, w: 1 }) + L(Xu(16), 110, Xu(35), 110, { w: 1.6 }) + L(Xu(16), 110, Xu(16), 10, { w: 1.6 })
    + [20, 32].map((v) => L(Xu(v), 110, Xu(v), 35, { c: C.gris, w: 1.3, d: '5 4' })).join('') + L(Xu(16), 35, Xu(20), 35, { c: C.gris, w: 1.3, d: '5 4' }) + T(Xu(16) - 6, 40, '1/12', { t: 14, a: 'end' })
    + L(Xu(20), 35, Xu(32), 35, { c: C.bleu, w: 3 }) + [20, 24, 29, 32].map((v) => T(Xu(v), 130, v, { t: 14 })).join(''));

  // Loi exponentielle de paramètre 0,8
  const Xe = (x) => x * 52, Ye = (y) => 140 - y * 150, fe = (x) => 0.8 * Math.exp(-0.8 * x);
  const EXPO = fig('Densité de la loi exponentielle de paramètre 0,8. La courbe part du point (0 ; 0,8) et décroît vers l\'axe des abscisses. L\'aire sous la courbe, à droite de x = 2, est coloriée.',
    sous(fe, 2, 5, Xe, Ye) + axes(Xe, Ye, [0, 1, 2, 3, 4], [0.4, 0.8], 5.1, 0.88) + ligne(courbe(fe, 0, 5, Xe, Ye), { c: C.bleu, w: 2.6 }));

  // P(T > t) et demi-vie
  const Xh = (n) => n * 68, Yh = (p) => 160 - p * 144;
  const DEMIVIE = fig('Courbe de P(T > t) en fonction de t. Elle part de 1 pour t = 0. Au bout d\'une demi-vie h, elle vaut 1/2 ; au bout de 2h, 1/4 ; au bout de 3h, 1/8. Ces trois points sont marqués et reliés aux axes en pointillés.',
    L(0, 160, Xh(4), 160, { w: 1.6 }) + L(0, 160, 0, 6, { w: 1.6 })
    + [1, 2, 3].map((n) => L(Xh(n), 160, Xh(n), Yh(0.5 ** n), { c: C.gris, w: 1.3, d: '5 4' }) + L(0, Yh(0.5 ** n), Xh(n), Yh(0.5 ** n), { c: C.gris, w: 1.3, d: '5 4' })).join('')
    + ligne(Array.from({ length: 61 }, (_, i) => [Xh(i / 15.5), Yh(0.5 ** (i / 15.5))]), { c: C.bleu, w: 2.6 }) + [0, 1, 2, 3].map((n) => point([Xh(n), Yh(0.5 ** n)], C.orange)).join('')
    + ['0', 'h', '2h', '3h'].map((s, n) => T(Xh(n), 180, s, { t: 14 })).join('') + ['1', '1/2', '1/4', '1/8'].map((s, n) => T(-8, Yh(0.5 ** n) + 5, s, { t: 14, a: 'end' })).join('') + T(Xh(4) - 4, 150, 't', { t: 14 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TC1'] || {};
  window.MATHS_COURSES['TC1'] = {
    title: 'TC1 : Lois à densité, loi uniforme, loi exponentielle et loi géométrique (maths complémentaires)',
    domain: 'Probabilités et Statistiques',
    intro: r`On attend un bus qui passe toutes les quinze minutes. Après dix minutes, l'attente est bientôt finie. Mais si l'on attend un appel, qui peut arriver à tout moment, dix minutes d'attente ne changent rien !

**La question du chapitre :** quelle loi décrit une attente, comptée en essais ou mesurée en temps ?`,
    prerequis: [
      { id: '1S1', pour: 'probabilités conditionnelles et événements indépendants' },
      { id: '1S2', pour: 'variable aléatoire, espérance, variance' },
      { id: 'TS1', pour: 'épreuve de Bernoulli et loi binomiale' },
      { id: 'TA5', pour: 'équations et inéquations avec $\\ln$' },
      { id: 'TA7', pour: 'intégrales, aires et primitives' }
    ],
    objectives: [
      r`Utiliser la loi uniforme sur $\{1 ; 2 ; \dots ; n\}$ et sur $[a ; b]$.`,
      'Calculer avec une loi géométrique.',
      'Reconnaître une densité, et voir une probabilité comme une **aire**.',
      'Calculer l\'espérance et la variance d\'une loi à densité.',
      'Calculer avec une loi exponentielle, retrouver son paramètre ou une durée.',
      'Reconnaître et utiliser l\'**absence de mémoire**.',
      'Choisir une loi, et la simuler en Python.'
    ],
    keyPoints: [
      {
        title: r`1. La loi uniforme sur $\{1 ; 2 ; \dots ; n\}$`,
        content: r`:::definition
$X$ suit la **loi uniforme sur $\{1 ; 2 ; \dots ; n\}$** quand ces $n$ valeurs sont équiprobables :
$$P(X = k) = \frac{1}{n} \quad \text{pour } k = 1, 2, \dots, n$$
:::

:::propriete Espérance
$$E(X) = \frac{n + 1}{2}$$
:::

:::exemple
On choisit au hasard un jour d'une année de $365$ jours. $X$ est son numéro.
• Janvier compte $31$ jours, donc $P(X \le 31) = \dfrac{31}{365}$.
• $E(X) = \dfrac{366}{2} = 183$.
:::

:::demonstration Pourquoi $\dfrac{n + 1}{2}$ ?
1. Chaque valeur a la probabilité $\dfrac{1}{n}$, donc $E(X) = \dfrac{1}{n}(1 + 2 + \dots + n)$.
2. Or $1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$, donc $E(X) = \dfrac{n + 1}{2}$.
:::`
      },
      {
        title: '2. La loi géométrique : attendre le premier succès',
        content: r`:::definition
On répète une épreuve de Bernoulli de paramètre $p$ ($0 < p < 1$), de façon **identique et indépendante**. Le **rang $X$ du premier succès** suit la **loi géométrique de paramètre $p$**.
:::

:::propriete
Pour tout entier $k \ge 1$ :
• $k - 1$ échecs, puis un succès : $P(X = k) = (1 - p)^{k - 1} \times p$ ;
• $k$ échecs de suite : $P(X > k) = (1 - p)^k$ ;
• le contraire : $P(X \le k) = 1 - (1 - p)^k$.

L'**espérance** est $E(X) = \dfrac{1}{p}$ (admis).
:::

:::exemple Une joueuse marque chaque tir avec la probabilité $0{,}45$
Ses tirs sont indépendants.
• Premier panier au 3ᵉ tir : $P(X = 3) = 0{,}55^2 \times 0{,}45 \approx 0{,}14$.
• Trois premiers tirs manqués : $P(X > 3) = 0{,}55^3 \approx 0{,}166$.
• En moyenne, il faut $\dfrac{1}{0{,}45} \approx 2{,}2$ tirs.
:::

` + BATONS + r`

Après le premier, chaque bâton vaut $0{,}55$ fois le précédent : un échec de plus. C'est une **suite géométrique** de raison $1 - p$, d'où le nom de la loi.`
      },
      {
        title: '3. La loi géométrique n\'a pas de mémoire',
        content: r`:::idee
La joueuse vient de manquer deux tirs. Le prochain a-t-il plus de chances d'entrer ? Non.
:::

:::propriete Absence de mémoire
Si $X$ suit une loi géométrique, alors pour tous entiers naturels $m$ et $n$ :
$$P_{X > m}(X > m + n) = P(X > n)$$
Après $m$ échecs, tout recommence.
:::

:::exemple
Elle a manqué ses $2$ premiers tirs. La probabilité de manquer aussi les $3$ suivants est
$$P_{X > 2}(X > 5) = P(X > 3) = 0{,}55^3 \approx 0{,}166$$
:::

:::demonstration
1. Si $X > m + n$, alors $X > m$ : l'intersection des deux événements est $X > m + n$.
2. $P_{X > m}(X > m + n) = \dfrac{(1 - p)^{m + n}}{(1 - p)^m} = (1 - p)^n = P(X > n)$.
:::

:::propriete Réciproque
Parmi les lois sur $\{1 ; 2 ; 3 ; \dots\}$ avec $0 < P(X = 1) < 1$, **seules** les lois géométriques sont sans mémoire.
:::

:::demonstration Pourquoi seulement celles-là ?
1. On pose $q = P(X > 1)$. L'absence de mémoire avec $m = k$ et $n = 1$ donne $P(X > k + 1) = q \times P(X > k)$.
2. La suite des $P(X > k)$ est donc géométrique de raison $q$. Son premier terme est $P(X > 0) = 1$, donc $P(X > k) = q^k$.
3. Pour $k \ge 1$, $P(X = k) = P(X > k - 1) - P(X > k) = q^{k - 1} - q^k = q^{k - 1}(1 - q)$.
4. $X$ suit la loi géométrique de paramètre $1 - q$.
:::`
      },
      {
        title: '4. Loi à densité : une probabilité est une aire',
        content: r`Une durée peut prendre **toutes** les valeurs d'un intervalle. On décrit alors sa loi par une courbe.

:::definition Densité de probabilité
Une fonction $f$ est une **densité** sur un intervalle $I$ si :
• $f$ est **continue** et **positive** sur $I$ ;
• l'**aire totale** sous sa courbe vaut $1$. Sur $I = [a ; b]$ : $\displaystyle\int_a^b f(x)\,dx = 1$.

$X$ a pour densité $f$ quand, pour tous $c \le d$ dans $I$ :
$$P(c \le X \le d) = \int_c^d f(x)\,dx$$
:::

Sur $[0 ; +\infty[$, l'aire totale est la limite de $\displaystyle\int_0^t f(x)\,dx$ quand $t$ tend vers $+\infty$.

:::exemple Le taux de remplissage $X$ d'un train, entre $0$ et $1$
$f(x) = 4x^3$ est une densité sur $[0 ; 1]$ : elle est continue, positive, et $\displaystyle\int_0^1 4x^3\,dx = \Big[x^4\Big]_0^1 = 1$.
$$P(0{,}5 \le X \le 0{,}8) = 0{,}8^4 - 0{,}5^4 = 0{,}3471$$
:::

` + AIRE + r`

C'est l'aire coloriée. La courbe monte jusqu'à $4$ : une densité **peut dépasser $1$**. Si la courbe est une droite, l'aire se calcule avec un rectangle ou un triangle.

:::propriete Une valeur seule a une probabilité nulle
$P(X = c) = \displaystyle\int_c^c f(x)\,dx = 0$, donc $P(X \le c) = P(X < c)$.
:::

:::question $f(0{,}5) = 0{,}5$ : le train est-il rempli à $50\,\%$ une fois sur deux ?
Non : $f(x)$ n'est pas une probabilité, et $P(X = 0{,}5) = 0$.
:::`
      },
      {
        title: '5. La fonction de répartition',
        content: r`:::definition
La **fonction de répartition** de $X$ est la fonction $F$ telle que $F(x) = P(X \le x)$. Elle est croissante, de $0$ à $1$.
:::

:::propriete
• $P(c \le X \le d) = F(d) - F(c)$ et $P(X > c) = 1 - F(c)$.
• $F' = f$ : $F$ est une primitive de la densité.
:::

:::exemple
Pour le train, $F(x) = x^4$ sur $[0 ; 1]$, donc $P(X > 0{,}5) = 1 - 0{,}5^4 = 0{,}9375$.
:::

Sur la courbe de $F$, une probabilité se lit en **ordonnée**. Sur celle de $f$, c'est une **aire**.`
      },
      {
        title: '6. Espérance et variance d\'une loi à densité',
        content: r`On fait comme pour une variable discrète, avec une intégrale à la place de la somme.

:::definition
Si $X$ a pour densité $f$ sur $[a ; b]$ :
$$E(X) = \int_a^b x\,f(x)\,dx$$
$$V(X) = \int_a^b \big(x - E(X)\big)^2 f(x)\,dx$$
L'**écart type** est $\sigma(X) = \sqrt{V(X)}$.
:::

:::propriete Pour calculer la variance
$$V(X) = \int_a^b x^2 f(x)\,dx - \big(E(X)\big)^2$$
:::

:::exemple Le train, avec $f(x) = 4x^3$ sur $[0 ; 1]$
• $E(X) = \displaystyle\int_0^1 4x^4\,dx = \left[\frac{4x^5}{5}\right]_0^1 = 0{,}8$ : il est rempli à $80\,\%$ en moyenne.
• $V(X) = \displaystyle\int_0^1 4x^5\,dx - 0{,}8^2 = \frac{2}{3} - \frac{16}{25} = \frac{2}{75}$, donc $\sigma(X) \approx 0{,}16$.
:::`
      },
      {
        title: '7. La loi uniforme sur $[a ; b]$',
        content: r`:::definition
Choisir un nombre au hasard dans $[a ; b]$ ($a < b$), sans favoriser aucune zone, c'est suivre la **loi uniforme sur $[a ; b]$**. Sa densité est constante :
$$f(x) = \frac{1}{b - a}$$
:::

:::propriete
• $P(c \le X \le d) = \dfrac{d - c}{b - a}$ : longueur favorable sur longueur totale.
• $F(x) = \dfrac{x - a}{b - a}$ sur $[a ; b]$.
• $E(X) = \dfrac{a + b}{2}$, le milieu de l'intervalle, et $V(X) = \dfrac{(b - a)^2}{12}$.
:::

:::exemple Un trajet dure de $20$ à $32$ minutes, selon la loi uniforme
• Aire coloriée : $P(24 \le X \le 29) = \dfrac{29 - 24}{32 - 20} = \dfrac{5}{12}$.
• $E(X) = 26$ et $V(X) = \dfrac{12^2}{12} = 12$.
:::

` + RECT + r`

:::demonstration L'espérance
$$E(X) = \int_a^b \frac{x}{b - a}\,dx = \frac{1}{b - a} \times \frac{b^2 - a^2}{2} = \frac{a + b}{2}$$
car $b^2 - a^2 = (b - a)(b + a)$.
:::

:::question Les intervalles entre deux bus alternent : $10$ minutes, puis $40$ minutes. Combien attend-on en moyenne ?
On calcule d'abord l'attente moyenne dans chaque intervalle : $5$ minutes dans un court, $20$ dans un long. En arrivant au hasard, on tombe $4$ fois sur $5$ dans un long, car $\dfrac{40}{50} = \dfrac{4}{5}$. L'attente moyenne est $\dfrac{4}{5} \times 20 + \dfrac{1}{5} \times 5 = 17$ minutes. C'est le **paradoxe de l'inspection**.
:::`
      },
      {
        title: '8. La loi exponentielle',
        content: r`Elle modélise l'attente d'un événement qui peut arriver à tout moment : un appel, une panne…

:::definition
La **loi exponentielle de paramètre $\lambda$** ($\lambda > 0$) a pour densité
$$f(x) = \lambda e^{-\lambda x} \quad \text{sur } [0 ; +\infty[$$
:::

:::propriete Pour $0 \le c \le d$ et $t \ge 0$
• avant $t$ : $P(T \le t) = 1 - e^{-\lambda t}$ ;
• après $t$ : $P(T > t) = e^{-\lambda t}$ ;
• entre les deux : $P(c \le T \le d) = e^{-\lambda c} - e^{-\lambda d}$ ;
• $E(T) = \dfrac{1}{\lambda}$ : $\lambda$ est l'**inverse de la durée moyenne**.
:::

:::exemple Des voitures arrivent à un péage
La durée $T$ entre deux voitures, en minutes, suit la loi exponentielle de paramètre $0{,}8$.
• $E(T) = \dfrac{1}{0{,}8} = 1{,}25$ minute.
• $P(T \le 1) = 1 - e^{-0{,}8} \approx 0{,}551$.
• $P(T > 2) = e^{-0{,}8 \times 2} = e^{-1{,}6} \approx 0{,}202$.
:::

` + EXPO + r`

L'aire coloriée est $P(T > 2)$. La courbe part de $\lambda$ et décroît : les durées courtes sont les plus probables.

:::demonstration C'est une densité, et voici sa fonction de répartition
1. $f$ est continue et positive sur $[0 ; +\infty[$.
2. $P(T \le t) = \displaystyle\int_0^t \lambda e^{-\lambda x}\,dx = \Big[-e^{-\lambda x}\Big]_0^t = 1 - e^{-\lambda t}$.
3. Quand $t$ tend vers $+\infty$, $e^{-\lambda t}$ tend vers $0$ : l'aire totale vaut bien $1$.
4. L'espérance est la limite de $\displaystyle\int_0^t \lambda x e^{-\lambda x}\,dx$ ; on admet qu'elle vaut $\dfrac{1}{\lambda}$.
:::

:::question La moitié des durées dépassent-elles la moyenne ?
Non : $P\big(T > E(T)\big) = e^{-\lambda \times \frac{1}{\lambda}} = e^{-1} \approx 0{,}37$. Quelques durées très longues tirent la moyenne vers le haut.
:::`
      },
      {
        title: '9. Sans mémoire, en temps continu',
        content: r`:::propriete Absence de mémoire
Si $T$ suit une loi exponentielle, alors pour tous réels positifs $s$ et $t$ :
$$P_{T > s}(T > s + t) = P(T > t)$$
:::

:::demonstration
$\dfrac{P(T > s + t)}{P(T > s)} = \dfrac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(T > t)$.
:::

:::exemple
Au péage, aucune voiture depuis $3$ minutes. La probabilité d'attendre encore plus de $2$ minutes est $P_{T > 3}(T > 5) = P(T > 2) \approx 0{,}202$.
:::

:::attention Quand ce modèle convient-il ?
Quand rien ne vieillit : un atome radioactif, un composant électronique, l'attente entre deux appels. Il convient mal à un pneu ou à un être vivant.
:::

:::question Deux appareils indépendants durent en moyenne $40$ et $60$ ans. Quelle est la probabilité que les deux fonctionnent après $3$ ans ?
On multiplie :
$$e^{-\frac{3}{40}} \times e^{-\frac{3}{60}} = e^{-0{,}125} \approx 0{,}882$$
De même, avec des paramètres $\lambda_1$ et $\lambda_2$, la **première** panne survient après $t$ avec la probabilité $e^{-(\lambda_1 + \lambda_2)t}$ : sa date suit la loi exponentielle de paramètre $\lambda_1 + \lambda_2$.
:::

:::question « Toute heure commencée est due. » Quelle loi suit le nombre $N$ d'heures payées ?
La durée $T$, en heures, suit la loi exponentielle de paramètre $\lambda$. On l'arrondit à l'entier **supérieur** $N$. Comme $P(N > k) = P(T > k) = \left(e^{-\lambda}\right)^k$, $N$ suit la loi géométrique de paramètre $1 - e^{-\lambda}$.
:::`
      },
      {
        title: '10. La demi-vie',
        content: r`:::definition
La **demi-vie** $h$ est la durée telle que $P(T \le h) = \dfrac{1}{2}$ : c'est la médiane. On résout $e^{-\lambda h} = \dfrac{1}{2}$ :
$$h = \frac{\ln 2}{\lambda}$$
:::

` + DEMIVIE + r`

C'est la courbe de $P(T > t)$. À chaque demi-vie, cette probabilité est divisée par $2$ : après $n$ demi-vies, elle vaut $\left(\dfrac{1}{2}\right)^n$.`
      },
      {
        title: '11. Choisir la bonne loi, et la simuler',
        content: r`| Ce que l'on observe | Loi | Espérance |
|---|---|---|
| un numéro au hasard de $1$ à $n$ | uniforme discrète | $\dfrac{n + 1}{2}$ |
| le nombre de succès en $n$ essais | binomiale | $np$ |
| le rang du premier succès | géométrique | $\dfrac{1}{p}$ |
| un instant au hasard entre $a$ et $b$ | uniforme sur $[a ; b]$ | $\dfrac{a + b}{2}$ |
| une attente sans mémoire | exponentielle | $\dfrac{1}{\lambda}$ |

:::question Comment simuler ces lois en Python ?
On modélise random() par la loi uniforme sur $[0 ; 1]$, et on en déduit les autres :

~~~python
from random import random
from math import log

def entier(n):
    return int(n * random()) + 1

def uniforme(a, b):
    return a + (b - a) * random()

def geometrique(p):
    k = 1
    while random() >= p:
        k = k + 1
    return k

def exponentielle(a):
    return -log(1 - random()) / a
~~~

La boucle continue tant que l'essai échoue. Sur un grand nombre de simulations, la moyenne est très probablement proche de l'espérance.
:::

:::demonstration Pourquoi $-\dfrac{\ln(1 - U)}{\lambda}$ donne une loi exponentielle
1. Soit $U$ de loi uniforme sur $[0 ; 1]$ et $T = -\dfrac{\ln(1 - U)}{\lambda}$. Pour $t \ge 0$, $T \le t$ équivaut à $\ln(1 - U) \ge -\lambda t$, puis à $U \le 1 - e^{-\lambda t}$.
2. Donc $P(T \le t) = 1 - e^{-\lambda t}$.
:::`.replace(/~~~/g, String.fromCharCode(96).repeat(3))
      }
    ],
    methods: [
      {
        title: 'Méthode : Reconnaître et utiliser une loi géométrique',
        example: r`Un appel téléphonique aboutit à une vente avec la probabilité $0{,}16$, indépendamment des autres appels. Soit $X$ le nombre d'appels jusqu'à la première vente. Calculer $P(X = 4)$, $P(X \le 5)$ et $E(X)$.`,
        steps: [
          r`**Nommer la loi.** $X$ est le rang du premier succès dans des épreuves identiques et indépendantes : il suit la loi géométrique de paramètre $0{,}16$.`,
          r`**Traiter un rang exact.** $P(X = 4) = 0{,}84^3 \times 0{,}16 \approx 0{,}095$.`,
          r`**Passer par le contraire pour « au plus ».** $X > 5$, ce sont cinq échecs : $P(X \le 5) = 1 - 0{,}84^5 \approx 0{,}582$.`,
          r`**Interpréter l'espérance.** $E(X) = \dfrac{1}{0{,}16} = 6{,}25$ : il faut en moyenne $6{,}25$ appels.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une fonction est une densité',
        example: r`Soit $f(x) = k(4 - x^2)$ sur $[-2 ; 2]$, avec $k > 0$. Trouver $k$ pour que $f$ soit une densité, puis calculer $P(0 \le X \le 1)$.`,
        steps: [
          r`**Vérifier la continuité et le signe.** $f$ est un polynôme, donc continue. Sur $[-2 ; 2]$, $x^2 \le 4$, donc $f(x) \ge 0$.`,
          r`**Calculer l'aire totale.** $\displaystyle\int_{-2}^{2} (4 - x^2)\,dx = \left[4x - \frac{x^3}{3}\right]_{-2}^{2} = \frac{16}{3} + \frac{16}{3} = \frac{32}{3}$.`,
          r`**Écrire qu'elle vaut $1$.** $k \times \dfrac{32}{3} = 1$, donc $k = \dfrac{3}{32}$.`,
          r`**Calculer une probabilité.** $P(0 \le X \le 1) = \dfrac{3}{32}\left(4 - \dfrac{1}{3}\right) = \dfrac{3}{32} \times \dfrac{11}{3} = \dfrac{11}{32}$.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'espérance et la variance d\'une loi à densité',
        example: r`$X$ a pour densité $f(x) = \dfrac{x + 1}{4}$ sur $[0 ; 2]$. Calculer $E(X)$ et $V(X)$.`,
        steps: [
          r`**Intégrer $x\,f(x)$.** $E(X) = \displaystyle\int_0^2 \frac{x^2 + x}{4}\,dx = \frac{1}{4}\left[\frac{x^3}{3} + \frac{x^2}{2}\right]_0^2 = \frac{1}{4} \times \frac{14}{3} = \frac{7}{6}$.`,
          r`**Intégrer $x^2 f(x)$.** $\displaystyle\int_0^2 \frac{x^3 + x^2}{4}\,dx = \frac{1}{4}\left[\frac{x^4}{4} + \frac{x^3}{3}\right]_0^2 = \frac{1}{4} \times \frac{20}{3} = \frac{5}{3}$.`,
          r`**Soustraire le carré de l'espérance.** $V(X) = \dfrac{5}{3} - \left(\dfrac{7}{6}\right)^2 = \dfrac{60}{36} - \dfrac{49}{36} = \dfrac{11}{36}$.`,
          r`**Contrôler.** La densité augmente avec $x$ : $E(X)$ dépasse bien le milieu $1$ de l'intervalle.`
        ]
      },
      {
        title: 'Méthode : Calculer avec une loi uniforme sur $[a ; b]$',
        example: r`Un colis arrive entre 14 h et 16 h 30. Son heure d'arrivée $X$, en minutes après 14 h, suit la loi uniforme sur $[0 ; 150]$. Calculer $P(X \ge 100)$, puis $P_{X \ge 60}(X \le 105)$, puis trouver $c$ tel que $P(X \le c) = 0{,}9$.`,
        steps: [
          r`**Diviser deux longueurs.** $P(X \ge 100) = \dfrac{150 - 100}{150} = \dfrac{1}{3}$.`,
          r`**Réduire l'intervalle si l'on a une information.** Sachant que $X \ge 60$, il reste $[60 ; 150]$, de longueur $90$ : $P_{X \ge 60}(X \le 105) = \dfrac{105 - 60}{90} = \dfrac{1}{2}$.`,
          r`**Poser une équation pour une borne.** $\dfrac{c}{150} = 0{,}9$ donne $c = 135$, soit 16 h 15.`
        ]
      },
      {
        title: 'Méthode : Calculer avec une loi exponentielle',
        example: r`La durée de vie $T$ d'une batterie, en mois, suit une loi exponentielle d'espérance $30$. Calculer la probabilité qu'elle dure entre $12$ et $24$ mois. Elle fonctionne depuis $10$ mois : quelle est la probabilité qu'elle dure encore au moins $15$ mois ?`,
        steps: [
          r`**Trouver le paramètre.** $E(T) = \dfrac{1}{\lambda} = 30$, donc $\lambda = \dfrac{1}{30}$.`,
          r`**Traduire « entre deux durées ».** $P(12 \le T \le 24) = e^{-\frac{12}{30}} - e^{-\frac{24}{30}} = e^{-0{,}4} - e^{-0{,}8} \approx 0{,}221$.`,
          r`**Oublier le temps déjà passé.** La loi est sans mémoire : $P_{T \ge 10}(T \ge 25) = P(T \ge 15) = e^{-0{,}5} \approx 0{,}607$.`
        ]
      },
      {
        title: 'Méthode : Trouver $\\lambda$ ou une durée à partir d\'une probabilité',
        example: r`La durée $T$ entre deux départs d'une caserne de pompiers, en minutes, suit une loi exponentielle et $P(T \le 15) = 0{,}35$. Déterminer $\lambda$, puis la durée $t$ telle que $P(T > t) = 0{,}05$.`,
        steps: [
          r`**Écrire l'équation.** $1 - e^{-15\lambda} = 0{,}35$, donc $e^{-15\lambda} = 0{,}65$.`,
          r`**Appliquer $\ln$.** $-15\lambda = \ln(0{,}65)$, donc $\lambda = -\dfrac{\ln(0{,}65)}{15} \approx 0{,}0287$.`,
          r`**Trouver la durée.** $e^{-\lambda t} = 0{,}05$ donne $t = -\dfrac{\ln(0{,}05)}{\lambda} \approx 104$ minutes, en gardant la valeur exacte de $\lambda$.`
        ]
      },
      {
        title: 'Méthode : Trouver le nombre minimal d\'essais',
        example: r`Un filtre détecte un défaut à chaque passage avec la probabilité $0{,}07$, indépendamment des autres. Combien de passages prévoir pour le détecter au moins une fois avec une probabilité d'au moins $0{,}9$ ?`,
        steps: [
          r`**Traduire.** Le rang $X$ du premier succès suit la loi géométrique de paramètre $0{,}07$. On veut $P(X \le n) = 1 - 0{,}93^n \ge 0{,}9$.`,
          r`**Isoler la puissance.** $0{,}93^n \le 0{,}1$, soit $n\ln(0{,}93) \le \ln(0{,}1)$.`,
          r`**Diviser par un nombre négatif.** $\ln(0{,}93) < 0$, donc le sens change : $n \ge \dfrac{\ln(0{,}1)}{\ln(0{,}93)} \approx 31{,}7$.`,
          r`**Conclure par un entier.** Il faut $32$ passages. On contrôle : $0{,}93^{31} \approx 0{,}105$ et $0{,}93^{32} \approx 0{,}098$.`
        ]
      }
    ],
    traps: [
      r`**Lire $f(x)$ comme une probabilité.** C'est une hauteur, qui peut dépasser $1$. Seule une **aire** est une probabilité.`,
      r`**Confondre $P(X > k)$ et $P(X \ge k)$.** Elles sont égales pour une loi à densité, mais pas pour une loi géométrique : $P(X \ge k) = P(X > k - 1) = (1 - p)^{k - 1}$.`,
      r`**Prendre $\lambda$ pour la durée moyenne.** C'est son inverse : une moyenne de $3$ mois donne $\lambda = \dfrac{1}{3}$ par mois.`
    ],
    recap: [
      r`Loi géométrique : $P(X = k) = (1 - p)^{k - 1}p$, $P(X > k) = (1 - p)^k$, $E(X) = \dfrac{1}{p}$.`,
      r`Densité : continue, positive, d'aire totale $1$. Une probabilité est une **aire**, et $P(X = c) = 0$.`,
      r`$E(X) = \displaystyle\int_a^b x f(x)\,dx$ et $V(X) = \displaystyle\int_a^b x^2 f(x)\,dx - \big(E(X)\big)^2$.`,
      r`Loi uniforme sur $\{1 ; \dots ; n\}$ : $E(X) = \dfrac{n + 1}{2}$. Sur $[a ; b]$ : $E(X) = \dfrac{a + b}{2}$, $V(X) = \dfrac{(b - a)^2}{12}$.`,
      r`Loi exponentielle : $P(T > t) = e^{-\lambda t}$, $P(T \le t) = 1 - e^{-\lambda t}$, $E(T) = \dfrac{1}{\lambda}$, demi-vie $\dfrac{\ln 2}{\lambda}$.`,
      r`Sans mémoire : $P_{T > s}(T > s + t) = P(T > t)$, pour la loi géométrique et la loi exponentielle.`
    ],
    flashcards: avant.flashcards
  };
})();
