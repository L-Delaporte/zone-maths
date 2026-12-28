/**
 * Cours 2A3 : fonctions de référence. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, L, T, fig, ligne, fleche, repere } = window.MathsGenerators.atelierFigures;

  /** Petit repère sans graduation : courbes en morceaux [f, de, à], u pixels par unité, origine en (ox ; oy) */
  const volet = (x0, y0, nom, morceaux, ox, oy, u) => {
    const X = (x) => x0 + ox + u * x, Y = (y) => y0 + oy - u * y;
    return fleche([x0, y0 + oy], [x0 + 150, y0 + oy], { c: C.gris, w: 1.4 }) + fleche([x0 + ox, y0 + 112], [x0 + ox, y0], { c: C.gris, w: 1.4 })
      + morceaux.map(([f, a, b]) => ligne(Array.from({ length: 41 }, (_, i) => a + (b - a) * i / 40).map((x) => [X(x), Y(f(x))]), { c: C.bleu, w: 2.6 })).join('')
      + T(x0 + 75, y0 + 132, nom, { t: 14 });
  };
  const CINQ = fig('Les cinq courbes. Valeur absolue : un V dont la pointe est l\'origine. Carré : une parabole en forme de U, de sommet l\'origine. Inverse : deux branches, l\'une en haut à droite, l\'autre en bas à gauche, qui ne touchent pas les axes. Racine carrée : une courbe qui part de l\'origine et monte vers la droite, de moins en moins vite. Cube : une courbe qui monte toujours, en bas à gauche puis en haut à droite, aplatie à l\'origine.',
    volet(0, 0, 'valeur absolue', [[Math.abs, -3, 3]], 75, 90, 22) + volet(180, 0, 'carré', [[(x) => x * x, -2, 2]], 75, 90, 20)
    + volet(0, 150, 'inverse', [[(x) => 1 / x, -3.2, -0.37], [(x) => 1 / x, 0.37, 3.2]], 75, 56, 19) + volet(180, 150, 'racine carrée', [[(x) => Math.sqrt(x), 0, 0.3], [(x) => Math.sqrt(x), 0.3, 5]], 20, 90, 24)
    + volet(90, 300, 'cube', [[(x) => x ** 3, -1.42, 1.42]], 75, 56, 18));

  // x² < 4 : partie de la courbe sous la droite, et les abscisses correspondantes
  const CARRE = repere({
    x: [-4, 4], y: [-1, 7], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => x * x, de: -2.6, a: -2 }, { f: (x) => x * x, de: -2, a: 2, c: C.rouge }, { f: (x) => x * x, de: 2, a: 2.6 }, { f: () => 4, c: C.gris }],
    plus: ({ X, Y }) => [-2, 2].map((x) => L(X(x), Y(0), X(x), Y(4), { c: C.gris, d: '4 4' })).join('') + L(X(-2), Y(0), X(2), Y(0), { c: C.rouge, w: 5 }) + T(X(3.3), Y(4) - 8, 'y = 4', { t: 14 }),
    dit: 'Parabole de la fonction carré et droite horizontale d\'équation y = 4. Elles se coupent aux points d\'abscisses −2 et 2. Entre ces deux abscisses, la parabole est sous la droite : cette partie est en rouge, ainsi que le segment de −2 à 2 sur l\'axe des abscisses.'
  });

  // y = x, y = x², y = x³ pour x positif
  const PUISSANCES = (() => {
    const X = (x) => 40 + 150 * x, Y = (y) => 280 - 110 * y, arc = (f, b, o) => ligne(Array.from({ length: 41 }, (_, i) => b * i / 40).map((x) => [X(x), Y(f(x))]), o);
    return fig('Pour x positif, les courbes d\'équations y = x (trait fin), y = x² (trait épais) et y = x³ (pointillés). Elles se coupent à l\'origine et au point (1 ; 1). Entre 0 et 1, la droite est en haut, la parabole au milieu, la courbe du cube en bas. Après 1, l\'ordre est renversé.',
      fleche([30, Y(0)], [310, Y(0)], { c: C.gris, w: 1.5 }) + fleche([X(0), 290], [X(0), 10], { c: C.gris, w: 1.5 })
      + L(X(1), Y(0), X(1), Y(1), { c: C.gris, d: '4 4' }) + L(X(0), Y(1), X(1), Y(1), { c: C.gris, d: '4 4' }) + T(X(1), Y(0) + 20, '1', { t: 15 }) + T(X(0) - 12, Y(1) + 5, '1', { t: 15 }) + T(X(0) - 10, Y(0) + 20, '0', { t: 15 })
      + arc((x) => x, 1.62, { c: C.encre, w: 1.6 }) + arc((x) => x * x, 1.52, { c: C.bleu, w: 3.2 }) + arc((x) => x ** 3, 1.33, { c: C.rouge, w: 2.4, d: '7 4' })
      + T(X(1.64) + 6, Y(1.62) + 5, 'y = x', { t: 15, a: 'start' }) + T(X(1.53) + 6, Y(2.31) + 5, 'y = x²', { t: 15, a: 'start', c: C.bleu }) + T(X(1.31) - 6, Y(2.35) - 2, 'y = x³', { t: 15, a: 'end', c: C.rouge }));
  })();

  // Méthodes : 1/x < 0,5, puis parabole et droite
  const INVERSE = repere({
    x: [-4, 5], y: [-3, 3], pasX: 1, pasY: 1, l: 270,
    courbes: [{ f: (x) => 1 / x, de: -4, a: -1 / 3 }, { f: (x) => 1 / x, de: 1 / 3, a: 5 }, { f: () => 0.5, c: C.rouge }], points: [[2, 0.5, '', C.rouge]],
    dit: 'Les deux branches de la courbe de la fonction inverse et la droite horizontale d\'équation y = 0,5. La droite coupe seulement la branche de droite, au point d\'abscisse 2. Toute la branche de gauche est sous la droite.'
  });
  const DROITE = repere({
    x: [-4, 4], y: [-1, 7], pasX: 1, pasY: 1, l: 250,
    courbes: [{ f: (x) => x * x, de: -2.6, a: 2.6 }, { f: (x) => 2 - x, c: C.rouge }], points: [[-2, 4, '', C.encre], [1, 1, '', C.encre]],
    dit: 'Parabole d\'équation y = x² et droite d\'équation y = −x + 2. Elles se coupent aux points (−2 ; 4) et (1 ; 1). Entre ces deux points, la parabole est sous la droite.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2A3'] || {};
  window.MATHS_COURSES['2A3'] = {
    title: '2A3 : Fonctions de référence : valeur absolue, carré, inverse, racine carrée et cube',
    domain: 'Analyse et Fonctions',
    intro: r`Une voiture roule deux fois plus vite. Sa distance de freinage est-elle deux fois plus longue ? Non : elle est **quatre** fois plus longue, car elle dépend du **carré** de la vitesse.

**La question du chapitre :** comment se comportent les cinq fonctions $|x|$, $x^2$, $\dfrac{1}{x}$, $\sqrt{x}$ et $x^3$, et comment leurs courbes aident-elles à comparer et à résoudre ?

En seconde, on attend la valeur absolue, le carré et l'inverse ; la racine carrée et le cube, étudiés en première, sont là **pour aller plus loin**.`,
    prerequis: [
      { id: '2A1', pour: 'image, antécédent, lecture d\'une courbe' },
      { id: '2A2', pour: 'fonction croissante, décroissante, tableau de variations' },
      { id: '2N3', pour: 'intervalles, valeur absolue et distance' }
    ],
    objectives: [
      'Reconnaître les cinq courbes de référence, et donner leur signe.',
      'Connaître et démontrer les variations des fonctions carré et inverse.',
      'Utiliser l\'égalité $\\sqrt{x^2} = |x|$.',
      'Comparer ou encadrer des images sans les calculer.',
      'Résoudre $f(x) = k$ et $f(x) < k$ avec une fonction de référence.',
      'Pour aller plus loin : étudier la racine carrée et le cube, comparer $x$, $x^2$ et $x^3$.'
    ],
    keyPoints: [
      {
        title: '1. Cinq fonctions, cinq courbes',
        content: r`:::idee
On retient la **forme** de chaque courbe : elle remplace beaucoup de calculs.
:::

` + CINQ + r`

La courbe de la fonction carré est une **parabole**. Celle de la fonction inverse est une **hyperbole**.

| Fonction | Définie sur | Signe |
|---|---|---|
| $\lvert x \rvert$ | $\mathbb{R}$ | positif, nul en $0$ |
| $x^2$ | $\mathbb{R}$ | positif, nul en $0$ |
| $\dfrac{1}{x}$ | $\mathbb{R}^*$ (sans $0$) | celui de $x$ |
| $\sqrt{x}$ (plus loin) | $[0 ; +\infty[$ | positif, nul en $0$ |
| $x^3$ (plus loin) | $\mathbb{R}$ | celui de $x$ |

« Plus loin » : pour aller plus loin, voir la partie 8.

:::methode Reconnaître une courbe
On regarde sa forme, puis on teste **un point**, d'abscisse différente de $0$ et de $1$.
:::

:::exemple
La courbe qui passe par $(-5 ; 25)$ peut être celle du carré, car $(-5)^2 = 25$. Ce n'est pas celle de la valeur absolue : $|{-5}| = 5$.
:::

:::question Pourquoi ne pas tester le point $(1 ; 1)$ ?
Il est sur les **cinq** courbes. Il ne permet donc pas de choisir.
:::`
      },
      {
        title: '2. La valeur absolue : une distance à zéro',
        content: r`:::definition
$|x|$ est la distance entre $x$ et $0$ :
• si $x \geqslant 0$, alors $|x| = x$ ;
• si $x < 0$, alors $|x| = -x$.
:::

:::exemple
$|7| = 7$ et $|{-3{,}5}| = 3{,}5$, donc $|7| - |{-3{,}5}| = 3{,}5$.
:::

La courbe est formée de deux demi-droites : $y = -x$ à gauche, $y = x$ à droite. Elle descend, puis remonte :

| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
|---|---|---|---|---|---|
| $\lvert x \rvert$ | | ↘ | $0$ | ↗ | |

Le minimum est $0$, atteint en $0$.

:::question Le nombre $-x$ est-il toujours négatif ?
Non. Si $x = -6$, alors $-x = 6$. C'est pourquoi $|x| = -x$ quand $x$ est négatif.
:::

:::propriete Racine d'un carré
Pour tout réel $x$, $\sqrt{x^2} = |x|$.
:::

:::question Que vaut $\sqrt{(-6)^2}$ ?
$\sqrt{(-6)^2} = \sqrt{36} = 6$, et non $-6$ : une racine carrée n'est jamais négative.
:::`
      },
      {
        title: '3. La fonction carré descend, puis monte',
        content: r`:::propriete
La fonction carré est strictement **décroissante** sur $]-\infty ; 0]$ et strictement **croissante** sur $[0 ; +\infty[$.

| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
|---|---|---|---|---|---|
| $x^2$ | | ↘ | $0$ | ↗ | |
:::

:::exemple
$-1{,}4 < -0{,}6$, et ces deux nombres sont négatifs : l'ordre est inversé, donc $(-1{,}4)^2 > (-0{,}6)^2$.
:::

:::demonstration
1. Soit $a < b$. On étudie le signe de $b^2 - a^2 = (b - a)(b + a)$.
2. Comme $a < b$, le facteur $b - a$ est strictement positif.
3. **Si $0 \leqslant a < b$**, alors $b + a > 0$. Le produit est strictement positif : $a^2 < b^2$.
4. **Si $a < b \leqslant 0$**, alors $b + a < 0$. Le produit est strictement négatif : $a^2 > b^2$.
:::

:::question Si $a < b$, a-t-on toujours $a^2 < b^2$ ?
Non : $-6 < 1$, et pourtant $36 > 1$. C'est vrai quand $a$ et $b$ sont **positifs**.
:::`
      },
      {
        title: '4. La fonction inverse descend sur chaque branche',
        content: r`:::propriete
La fonction inverse est strictement **décroissante** sur $]-\infty ; 0[$ et strictement **décroissante** sur $]0 ; +\infty[$.

| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
|---|---|---|---|---|---|
| $\dfrac{1}{x}$ | | ↘ | $\Vert$ | ↘ | |
:::

:::exemple
$0 < 6 < 11$, donc $\dfrac{1}{6} > \dfrac{1}{11}$ : une part de gâteau partagé en $6$ est plus grosse qu'une part de gâteau partagé en $11$.
:::

:::demonstration
1. Soit $a < b$, deux nombres non nuls **de même signe**.
$$\frac{1}{b} - \frac{1}{a} = \frac{a - b}{ab}$$
2. Comme $a < b$, on a $a - b < 0$.
3. Comme $a$ et $b$ ont le même signe, on a $ab > 0$.
4. Le quotient est strictement négatif : $\dfrac{1}{b} < \dfrac{1}{a}$. L'ordre est inversé.
:::

:::question Peut-on dire « décroissante sur $]-\infty ; 0[ \cup ]0 ; +\infty[$ » ?
Non. On a $-2 < 4$, mais $-\dfrac{1}{2} < \dfrac{1}{4}$ : l'ordre n'est pas inversé. D'une branche à l'autre, la courbe saute de bas en haut.
:::`
      },
      {
        title: '5. Comparer et encadrer des images',
        content: r`:::methode Une seule question : dans quel sens va la fonction ?
Les nombres sont dans un intervalle où la fonction est :
• croissante : l'ordre est **conservé** ;
• décroissante : l'ordre est **inversé**.
:::

:::exemple
• Si $4 \leqslant x \leqslant 10$, alors $16 \leqslant x^2 \leqslant 100$.
• Si $4 \leqslant x \leqslant 10$, alors $\dfrac{1}{10} \leqslant \dfrac{1}{x} \leqslant \dfrac{1}{4}$.
:::

:::attention Si l'intervalle contient $0$
Sur $[-2 ; 5]$, la fonction carré descend jusqu'à $0$, puis monte. Son minimum est $0$, et son maximum est la plus grande des images des deux bornes : $0 \leqslant x^2 \leqslant 25$.
:::

:::question Peut-on encadrer $\dfrac{1}{x}$ quand $-2 \leqslant x \leqslant 5$ et $x \neq 0$ ?
Non. Près de $0$, l'inverse dépasse n'importe quel nombre : l'inverse de $0{,}001$ est $1\,000$, celui de $-0{,}001$ est $-1\,000$.
:::`
      },
      {
        title: '6. Résoudre $f(x) = k$',
        content: r`:::idee
On imagine la droite horizontale d'équation $y = k$. Combien de fois coupe-t-elle la courbe ?
:::

| Équation | $k < 0$ | $k = 0$ | $k > 0$ |
|---|---|---|---|
| $\lvert x \rvert = k$ | aucune | $0$ | $-k$ et $k$ |
| $x^2 = k$ | aucune | $0$ | $-\sqrt{k}$ et $\sqrt{k}$ |
| $\dfrac{1}{x} = k$ | $\dfrac{1}{k}$ | aucune | $\dfrac{1}{k}$ |

:::exemple
• $x^2 = 20$ : deux solutions, $-2\sqrt{5}$ et $2\sqrt{5}$.
• $\dfrac{1}{x} = -\dfrac{2}{3}$ : une solution, $-\dfrac{3}{2}$.
:::

:::question Et $x^2 = -4$ ?
Aucune solution : un carré n'est jamais négatif. La droite d'équation $y = -4$ passe sous la parabole.
:::`
      },
      {
        title: '7. Résoudre $f(x) < k$',
        content: r`:::idee
On cherche les abscisses des points de la courbe situés **sous** la droite $y = k$.
:::

` + CARRE + r`

La parabole est sous la droite entre $-2$ et $2$ : les solutions de $x^2 < 4$ sont les nombres de $]-2 ; 2[$.

:::propriete
Pour $a > 0$ :
• $|x| < a$ équivaut à $-a < x < a$ ;
• $|x| > a$ équivaut à $x < -a$ **ou** $x > a$ ;
• $x^2 < a$ équivaut à $-\sqrt{a} < x < \sqrt{a}$ ;
• $x^2 > a$ équivaut à $x < -\sqrt{a}$ **ou** $x > \sqrt{a}$.
:::

:::exemple Avec l'inverse
$\dfrac{1}{x} > 10$ : un nombre négatif ne convient pas, car son inverse est négatif. Pour $x > 0$, l'ordre est inversé, donc $x < \dfrac{1}{10}$. $S = \left]0 ; \dfrac{1}{10}\right[$.
:::

:::question Quelles sont les solutions de $x^2 < -1$ ? de $x^2 > -1$ ?
Un carré n'est jamais négatif. La première inéquation n'a aucune solution. La seconde est vraie pour tout réel.
:::`
      },
      {
        title: '8. Pour aller plus loin : la racine carrée et le cube',
        content: r`:::propriete
La fonction racine carrée est strictement **croissante** sur $[0 ; +\infty[$. La fonction cube est strictement **croissante** sur $\mathbb{R}$. Elles conservent l'ordre.
:::

:::exemple
• $30 < 31$, donc $\sqrt{30} < \sqrt{31}$.
• $-1{,}7 < -1{,}2$, donc $(-1{,}7)^3 < (-1{,}2)^3$.
:::

:::exemple Résoudre
• $\sqrt{x} = k$ a une solution, $k^2$, si $k \geqslant 0$, et aucune sinon : $\sqrt{x} = 11$ donne $121$ ; $\sqrt{x} = -4$ est impossible.
• $\sqrt{x} < 6$ : on a $x < 36$, mais aussi $x \geqslant 0$. $S = [0 ; 36[$.
• $x^3 = k$ a **toujours une seule** solution, du signe de $k$ : $x^3 = -1\,000$ donne $-10$.
• $x^3 \geqslant 125$ : comme $125 = 5^3$ et que l'ordre est conservé, $S = [5 ; +\infty[$.
:::

:::remarque Les symétries
• $(-x)^2 = x^2$ et $|{-x}| = |x|$ : ces fonctions sont **paires**. Leur courbe est symétrique par rapport à l'axe des ordonnées.
• $(-x)^3 = -x^3$ et $\dfrac{1}{-x} = -\dfrac{1}{x}$ : ces fonctions sont **impaires**. Leur courbe est symétrique par rapport à l'origine.
• Pour $x \geqslant 0$, les courbes de $\sqrt{x}$ et de $x^2$ sont symétriques par rapport à la droite $y = x$ : $(9 ; 3)$ est sur l'une, $(3 ; 9)$ sur l'autre.
:::

:::demonstration Pourquoi montent-elles ?
1. Si $0 \leqslant a < b$, alors $\sqrt{b} - \sqrt{a} = \dfrac{b - a}{\sqrt{b} + \sqrt{a}} > 0$.
2. Si $a < b$, alors $b^3 - a^3 = (b - a)(a^2 + ab + b^2)$.
3. Or $2(a^2 + ab + b^2) = a^2 + b^2 + (a + b)^2 > 0$, car $a$ et $b$ ne sont pas tous les deux nuls. Donc $b^3 > a^3$.
:::`
      },
      {
        title: '9. Pour aller plus loin : comparer $x$, $x^2$ et $x^3$',
        content: PUISSANCES + r`

:::propriete
• Si $0 \leqslant x \leqslant 1$, alors $x^3 \leqslant x^2 \leqslant x$.
• Si $x \geqslant 1$, alors $x \leqslant x^2 \leqslant x^3$.
:::

:::exemple
Pour $x = 0{,}1$, on a $0{,}001 < 0{,}01 < 0{,}1$. Pour $x = 10$, on a $10 < 100 < 1\,000$.
:::

:::demonstration
1. $x^2 - x = x(x - 1)$ et $x^3 - x^2 = x^2(x - 1)$.
2. Comme $x \geqslant 0$, ces deux différences sont nulles ou du signe de $x - 1$.
3. Elles sont donc négatives ou nulles si $x \leqslant 1$, positives ou nulles si $x \geqslant 1$.
:::

:::question Et si $x$ est négatif ?
On regarde les signes. Pour $x = -10$ : $x^3 = -1\,000$, puis $x = -10$, puis $x^2 = 100$. Le carré est le plus grand.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Comparer deux images sans les calculer',
        example: r`Comparer $(-4{,}3)^2$ et $(-4{,}1)^2$, puis $\dfrac{1}{1{,}2}$ et $\dfrac{1}{1{,}3}$.`,
        steps: [
          r`**Choisir l'intervalle.** $-4{,}3$ et $-4{,}1$ sont dans $]-\infty ; 0]$, où la fonction carré est décroissante.`,
          r`**Inverser ou conserver.** $-4{,}3 < -4{,}1$, donc $(-4{,}3)^2 > (-4{,}1)^2$.`,
          r`**Recommencer avec l'inverse.** Elle est décroissante sur $]0 ; +\infty[$ et $1{,}2 < 1{,}3$, donc $\dfrac{1}{1{,}2} > \dfrac{1}{1{,}3}$.`
        ]
      },
      {
        title: 'Méthode : Encadrer une image à l\'aide des variations',
        example: r`On sait que $-5 \leqslant x \leqslant -2$. Encadrer $x^2$, puis $\dfrac{1}{x}$.`,
        steps: [
          r`**Vérifier l'intervalle.** $[-5 ; -2]$ ne contient pas $0$. Les deux fonctions y sont décroissantes : elles inversent l'ordre.`,
          r`**Encadrer le carré.** $(-2)^2 \leqslant x^2 \leqslant (-5)^2$, donc $4 \leqslant x^2 \leqslant 25$.`,
          r`**Encadrer l'inverse.** $-\dfrac{1}{2} \leqslant \dfrac{1}{x} \leqslant -\dfrac{1}{5}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre $x^2 \\le a$ ou $x^2 \\ge a$',
        example: r`Résoudre dans $\mathbb{R}$ l'inéquation $x^2 \geqslant 12$.`,
        steps: [
          r`**Résoudre l'équation.** $x^2 = 12$ pour $x = -2\sqrt{3}$ et $x = 2\sqrt{3}$.`,
          r`**Imaginer la parabole.** Elle est au-dessus de la droite $y = 12$ **à l'extérieur** de ces deux nombres.`,
          r`**Conclure.** L'inégalité est large, les bornes comptent : $S = ]-\infty ; -2\sqrt{3}] \cup [2\sqrt{3} ; +\infty[$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation avec la fonction inverse',
        example: r`Résoudre dans $\mathbb{R}^*$ l'inéquation $\dfrac{1}{x} < 0{,}5$.` + '\n\n' + INVERSE,
        steps: [
          r`**Traiter $x < 0$.** L'inverse est négatif, donc plus petit que $0{,}5$ : tous ces nombres sont solutions.`,
          r`**Traiter $x > 0$.** $0{,}5$ est l'inverse de $2$, et l'ordre est inversé : $\dfrac{1}{x} < \dfrac{1}{2}$ équivaut à $x > 2$.`,
          r`**Conclure.** $S = ]-\infty ; 0[ \cup ]2 ; +\infty[$.`,
          r`**Contrôler.** $4$ convient ($0{,}25 < 0{,}5$), $1$ ne convient pas ($1 > 0{,}5$).`
        ]
      },
      {
        title: 'Méthode : Résoudre $(x - a)^2 = k$ ou $(x - a)^2 \\le k$',
        example: r`Résoudre $(x - 3)^2 = 25$, puis $(x - 3)^2 \leqslant 25$.`,
        steps: [
          r`**Poser $X = x - 3$.** On résout d'abord $X^2 = 25$ : $X = -5$ ou $X = 5$.`,
          r`**Revenir à $x$.** $x = X + 3$, donc $x = -2$ ou $x = 8$.`,
          r`**Passer à l'inéquation.** $X^2 \leqslant 25$ équivaut à $-5 \leqslant X \leqslant 5$, donc $S = [-2 ; 8]$.`
        ]
      },
      {
        title: 'Méthode : Extremums de $|x - c| + k$ sur un intervalle',
        example: r`Trouver le minimum et le maximum de $f(x) = |x - 2| + 3$ sur $[-2 ; 4]$.`,
        steps: [
          r`**Lire une distance.** $|x - 2|$ est la distance entre $x$ et $2$.`,
          r`**Trouver le minimum.** Cette distance est nulle en $2$, qui est dans l'intervalle : $f(2) = 3$.`,
          r`**Trouver le maximum.** La borne la plus éloignée de $2$ est $-2$, à la distance $4$ : $f(-2) = 7$.`
        ]
      },
      {
        title: 'Méthode : Résoudre graphiquement avec une parabole et une droite',
        example: r`Résoudre $x^2 = -x + 2$, puis $x^2 < -x + 2$.` + '\n\n' + DROITE,
        steps: [
          r`**Repérer les points communs.** La parabole et la droite se coupent en $(-2 ; 4)$ et $(1 ; 1)$.`,
          r`**Lire leurs abscisses.** L'équation a pour solutions $-2$ et $1$.`,
          r`**Choisir la zone.** La parabole est sous la droite entre ces deux points. L'inégalité est stricte : $S = ]-2 ; 1[$.`
        ]
      },
      {
        title: 'Méthode : Résoudre $\\sqrt{ax + b} = k$ (pour aller plus loin)',
        example: r`Résoudre $\sqrt{2x + 3} = 5$.`,
        steps: [
          r`**Regarder le signe de $k$.** Si $k < 0$, il n'y a aucune solution. Ici, $5 \geqslant 0$.`,
          r`**Élever au carré.** $2x + 3 = 25$.`,
          r`**Résoudre et contrôler.** $x = 11$, et $\sqrt{2 \times 11 + 3} = \sqrt{25} = 5$.`
        ]
      }
    ],
    traps: [
      r`« $x^2$ grandit toujours » est faux : quand $x$ passe de $-3$ à $-1$, $x^2$ passe de $9$ à $1$.`,
      r`L'équation $x^2 = 49$ a **deux** solutions, $-7$ et $7$. Ne pas oublier la solution négative.`,
      r`$x^2 < 49$ ne se réduit pas à $x < 7$. En effet, $-10$ est plus petit que $7$, mais son carré est $100$.`,
      r`$|x| \leqslant 4$ demande aussi $x \geqslant -4$ : $S = [-4 ; 4]$.`,
      r`Si $-2 \leqslant x \leqslant 5$, on n'a **pas** $4 \leqslant x^2 \leqslant 25$ : pour $x = 0$, le carré vaut $0$.`,
      r`$\dfrac{1}{x} < 3$ est vraie pour tous les nombres strictement négatifs. Ne pas les oublier.`,
      r`$\sqrt{x^2} = x$ est faux quand $x$ est négatif. On écrit $\sqrt{x^2} = |x|$.`,
      r`Élever au carré n'agrandit pas toujours : $0{,}2^2 = 0{,}04$.`
    ],
    recap: [
      r`$|x|$ et $x^2$ : décroissantes sur $]-\infty ; 0]$, croissantes sur $[0 ; +\infty[$, minimum $0$.`,
      r`$\dfrac{1}{x}$ : décroissante sur $]-\infty ; 0[$ **et** sur $]0 ; +\infty[$, jamais « sur la réunion ».`,
      r`Fonction croissante : l'ordre est conservé. Fonction décroissante : il est inversé.`,
      r`$\sqrt{x^2} = |x|$.`,
      r`Pour $a > 0$, $x^2 < a$ équivaut à $-\sqrt{a} < x < \sqrt{a}$.`,
      r`**Pour aller plus loin** : $\sqrt{x}$ et $x^3$ sont croissantes partout où elles sont définies. Entre $0$ et $1$, $x^3 \leqslant x^2 \leqslant x$ ; après $1$, c'est l'ordre contraire.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
