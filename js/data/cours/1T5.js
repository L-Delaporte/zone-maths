/**
 * Cours 1T5 : dérivation, tangente et variations (première technologique). Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, repere, L, T } = window.MathsGenerators.atelierFigures;
  const pointilles = { d: '5 4', w: 1.8 };

  // Deux sécantes et la tangente en A à la courbe de 0,25x²
  const SECANTES = repere({
    x: [-1, 7], y: [-1, 9], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => x * x / 4, nom: 'f', c: C.bleu }, { f: (x) => x - 1, nom: 'T', c: C.rouge }],
    points: [[2, 1, 'A'], [4, 4, 'C'], [6, 9, 'B']],
    plus: ({ X, Y }) => L(X(1.5), Y(0), X(6), Y(9), { c: C.orange, ...pointilles }) + L(X(4 / 3), Y(0), X(7), Y(8.5), { c: C.orange, ...pointilles }),
    dit: 'Courbe de f et trois droites qui passent par le point A(2 ; 1) de la courbe. En pointillés, la sécante (AB) avec B(6 ; 9) et la sécante (AC) avec C(4 ; 4). En trait plein, la tangente T, moins pentue, qui touche la courbe en A et passe par (6 ; 5).'
  });

  // Lecture d'une image et d'un nombre dérivé
  const LECTURE = repere({
    x: [-1, 6], y: [-1, 6], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => (x - 3) * (x - 3) / 2 + 1, nom: 'f', c: C.bleu }, { f: (x) => 5 - 2 * x, nom: 'T', c: C.rouge }],
    points: [[1, 3, 'A']],
    plus: ({ X, Y }) => L(X(1), Y(3), X(2), Y(3), { c: C.vert, w: 2.4 }) + L(X(2), Y(3), X(2), Y(1), { c: C.vert, w: 2.4 })
      + T(X(1.5), Y(3) - 7, '+ 1', { c: C.vert, g: 700, h: 1 }) + T(X(2) + 16, Y(1.9), '− 2', { c: C.vert, g: 700, h: 1 }),
    dit: 'Courbe d\'une fonction f et sa tangente T au point A(1 ; 3). En partant de A, on avance de 1, puis on descend de 2 pour retrouver la tangente, au point (2 ; 1).'
  });

  // Variations de 0,25x³ − 3x
  const g = (x) => x * x * x / 4 - 3 * x;
  const VARIATIONS = repere({
    x: [-5, 5], y: [-6, 6], pasX: 1, pasY: 2,
    courbes: [{ f: g, c: C.bleu, a: -2 }, { f: g, c: C.rouge, de: -2, a: 2 }, { f: g, c: C.bleu, de: 2 }],
    points: [[-2, 4, ''], [2, -4, '']],
    plus: ({ X, Y }) => L(X(-3), Y(4), X(-1), Y(4), { c: C.vert, ...pointilles }) + L(X(1), Y(-4), X(3), Y(-4), { c: C.vert, ...pointilles })
      + T(X(-2.4), Y(-3), 'f′ > 0', { c: C.bleu, h: 1 }) + T(X(1.6), Y(2.3), 'f′ < 0', { c: C.rouge, h: 1 }) + T(X(4.2), Y(-2.6), 'f′ > 0', { c: C.bleu, h: 1 }),
    dit: 'Courbe de f. Elle monte jusqu\'au point (−2 ; 4), descend jusqu\'au point (2 ; −4), puis remonte. En ces deux points, la tangente, en pointillés, est horizontale. La dérivée est positive là où la courbe monte, négative là où elle descend.'
  });

  // Méthode « lire un nombre dérivé »
  const METHODE = repere({
    x: [-4, 4], y: [-2, 5], pasX: 1, pasY: 1, l: 260,
    courbes: [{ f: (x) => 4 - x * x / 4, nom: 'f', c: C.bleu }, { f: (x) => x + 5, nom: 'T', c: C.rouge }],
    points: [[-2, 3, 'A']],
    dit: 'Parabole de f, tournée vers le bas, et sa tangente T au point A(−2 ; 3). La tangente passe aussi par le point (0 ; 5).'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T5'] || {};
  window.MATHS_COURSES['1T5'] = {
    title: '1T5 : Dérivation : nombre dérivé, tangente et variations',
    domain: 'Analyse et Fonctions',
    intro: r`Un vélo parcourt $25$ m en $5$ s : en moyenne, $5$ m/s. Pourtant, son compteur affiche $4$ m/s au bout de $2$ s, puis $10$ m/s. Que mesure-t-il ?

**La question du chapitre :** comment mesurer une variation **à un instant précis**, puis s'en servir pour trouver un maximum ou un minimum ?`,
    prerequis: [
      { id: '1T4', pour: 'taux de variation, sécante, signe d\'une forme factorisée' },
      { id: '2G3', pour: 'coefficient directeur et équation réduite d\'une droite' },
      { id: '2A2', pour: 'tableau de variations, maximum et minimum' },
      { id: '2N4', pour: 'signe d\'une expression affine' }
    ],
    objectives: [
      'Lire un nombre dérivé, sans le confondre avec une image.',
      'Écrire l\'équation d\'une tangente et la tracer.',
      'Dériver un polynôme de degré 3 au plus.',
      'Calculer une vitesse instantanée, un coût marginal.',
      'Trouver les variations et les extremums avec le signe de la dérivée, puis optimiser.'
    ],
    keyPoints: [
      {
        title: '1. Du taux de variation au nombre dérivé',
        content: r`:::idee
Pour la vitesse à un instant, on prend des vitesses moyennes sur des durées de plus en plus courtes.
:::

:::exemple Le vélo : $d(t) = t^2$ mètres après $t$ secondes
La vitesse moyenne entre $2$ et $2 + h$ est le taux de variation $\dfrac{d(2 + h) - d(2)}{h}$ :

| $h$ | $1$ | $0{,}1$ | $0{,}01$ | $0{,}001$ |
|---|---|---|---|---|
| taux | $5$ | $4{,}1$ | $4{,}01$ | $4{,}001$ |

Le taux se rapproche de $4$ : à l'instant $2$, le vélo roule à $4$ m/s.
:::

:::definition Nombre dérivé
Le **nombre dérivé** de $f$ en $a$, noté $f'(a)$, est le nombre dont se rapproche le taux de variation entre $a$ et $a + h$ quand $h$ se rapproche de $0$ (s'il existe) :
$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
:::`
      },
      {
        title: '2. La tangente : la pente de la courbe en un point',
        content: r`La **sécante** $(AB)$ coupe la courbe en $A$ et en $B$. Quand on rapproche $B$ de $A$, elle tourne autour de $A$.

` + SECANTES + r`

$(AB)$ a pour pente $2$, puis $(AC)$ a pour pente $1{,}5$. Leur position limite est la droite $T$, de pente $1$.

:::definition Tangente
La **tangente** à la courbe de $f$ au point $A$ d'abscisse $a$ est la droite qui passe par $A(a ; f(a))$ et qui a pour coefficient directeur $f'(a)$.
:::

` + LECTURE + r`

:::exemple $f(1)$ et $f'(1)$
• $f(1) = 3$ : c'est la **hauteur** du point $A$, son ordonnée.
• $f'(1) = -2$ : c'est la **pente** de la tangente. On avance de $1$, on descend de $2$.
:::

:::question Que vaut $f'(3)$ sur cette figure ?
$0$ : au point $(3 ; 1)$, la tangente est horizontale. Et $f(3) = 1$.
:::`
      },
      {
        title: '3. Équation de la tangente, tracé',
        content: r`:::propriete Équation de la tangente en $a$
$$y = f'(a)(x - a) + f(a)$$
:::

:::demonstration
1. La pente est $f'(a)$, donc $y = f'(a)x + p$.
2. $A(a ; f(a))$ est sur la droite : $p = f(a) - f'(a) \times a$.
3. On remplace $p$ et on factorise : $y = f'(a)(x - a) + f(a)$.
:::

:::exemple $f(4) = 1$ et $f'(4) = -3$
$y = -3(x - 4) + 1$, soit $y = -3x + 13$.

**Pour la tracer** : on place $A(4 ; 1)$. On avance de $1$, on descend de $3$ : elle passe aussi par $(5 ; -2)$.
:::`
      },
      {
        title: '4. Dériver un polynôme',
        content: r`:::definition Fonction dérivée
La **dérivée** de $f$ est la fonction $f'$ qui associe à chaque $x$ le nombre $f'(x)$.
:::

:::propriete Formules
| $f(x)$ | $k$ (constante) | $x$ | $x^2$ | $x^3$ |
|---|---|---|---|---|
| $f'(x)$ | $0$ | $1$ | $2x$ | $3x^2$ |

• Une somme se dérive terme à terme : $(u + v)' = u' + v'$.
• Un coefficient reste devant : $(ku)' = k \times u'$.
:::

:::exemple $f(x) = 2x^3 - 6x + 1$
$f'(x) = 2 \times 3x^2 - 6 \times 1 + 0 = 6x^2 - 6$. Donc $f'(2) = 6 \times 4 - 6 = 18$.
:::

:::demonstration La dérivée de $x^2$ est $2x$
1. Le taux entre $a$ et $a + h$ est $\dfrac{(a + h)^2 - a^2}{h}$.
2. On développe et on simplifie : $\dfrac{2ah + h^2}{h} = 2a + h$.
3. Quand $h$ se rapproche de $0$, ce taux se rapproche de $2a$. Donc $f'(a) = 2a$.
:::

:::question Pourquoi la constante disparaît-elle ?
La courbe d'une fonction constante est horizontale : sa pente est $0$.
:::`
      },
      {
        title: '5. Vitesse et coût marginal',
        content: r`:::propriete Deux situations où l'on dérive
• Si $d(t)$ est la distance parcourue à l'instant $t$, $d'(t)$ est la **vitesse instantanée**. La vitesse **moyenne** depuis le départ est $\dfrac{d(t)}{t}$.
• Si $C(q)$ est le coût de production de $q$ objets, $C'(q)$ est le **coût marginal** : à peu près le coût d'**un objet de plus**.
:::

:::exemple $C(q) = 0{,}1q^2 + 4q + 200$ euros
$C'(q) = 0{,}2q + 4$, donc $C'(50) = 14$ : le 51e objet coûte environ $14$ €. Exactement : $C(51) - C(50) = 14{,}1$.
:::`
      },
      {
        title: '6. Signe de la dérivée et variations',
        content: r`:::idee
Là où la pente est positive, la courbe monte. Là où elle est négative, la courbe descend.
:::

` + VARIATIONS + r`

:::propriete Admise
Sur un intervalle :
• si $f'(x) > 0$, alors $f$ est strictement **croissante** ;
• si $f'(x) < 0$, alors $f$ est strictement **décroissante**.

C'est encore vrai si $f'$ s'annule en quelques points.
:::

:::exemple La fonction de la figure : $f(x) = 0{,}25x^3 - 3x$
$f'(x) = 0{,}75x^2 - 3 = 0{,}75(x + 2)(x - 2)$.

| $x$ | $-\infty$ | | $-2$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | | ↗ | $4$ | ↘ | $-4$ | ↗ | |
:::

:::remarque
Dans l'autre sens : là où $f$ est croissante, $f'(x) \geqslant 0$ ; là où elle est décroissante, $f'(x) \leqslant 0$.
:::

:::question En $x = 1$, $f'$ est négative. $f(1)$ est-il forcément négatif ?
Non : la courbe descend, peut-être au-dessus de l'axe.
:::`
      },
      {
        title: '7. Extremums',
        content: r`:::propriete Extremum local
Si $f'$ s'annule en $a$ **en changeant de signe**, $f$ a un extremum local en $a$ :
• un **maximum** si $f'$ passe de $+$ à $-$ ;
• un **minimum** si $f'$ passe de $-$ à $+$.

Sa valeur est l'image $f(a)$. « Local » veut dire : parmi les valeurs voisines.
:::

:::contre-exemple $f'(a) = 0$ ne suffit pas
$f(x) = x^3$ a pour dérivée $3x^2$, nulle en $0$ mais jamais négative : $f$ est croissante, sans extremum.
:::

:::exemple Penser aux bornes d'un intervalle fermé
La fonction de la partie 6 a un maximum **local** $4$, en $-2$. Mais $f(5) = 16{,}25$ : sur $[-3 ; 5]$, le maximum est $16{,}25$, atteint à la borne $5$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Lire un nombre dérivé sur un graphique',
        example: r`$T$ est la tangente à la courbe de $f$ au point $A$. Lire $f(-2)$ et $f'(-2)$.

` + METHODE,
        steps: [
          r`**Lire l'image.** $A$ a pour coordonnées $(-2 ; 3)$, donc $f(-2) = 3$.`,
          r`**Choisir un second point sur la tangente.** Elle passe par $(0 ; 5)$.`,
          r`**Calculer la pente.** $f'(-2) = \dfrac{5 - 3}{0 - (-2)} = \dfrac{2}{2} = 1$. La tangente monte : c'est bien positif.`
        ]
      },
      {
        title: 'Méthode : Écrire l\'équation d\'une tangente',
        example: r`Soit $f(x) = x^2 - 3x + 7$. Donner la tangente au point d'abscisse $4$.`,
        steps: [
          r`**Calculer l'image.** $f(4) = 16 - 12 + 7 = 11$.`,
          r`**Calculer le nombre dérivé.** $f'(x) = 2x - 3$, donc $f'(4) = 5$.`,
          r`**Remplacer dans la formule.** $y = 5(x - 4) + 11$, soit $y = 5x - 9$.`
        ]
      },
      {
        title: 'Méthode : Trouver une tangente parallèle à une droite',
        example: r`Soit $f(x) = x^2 + 4x + 1$. Trouver la tangente parallèle à la droite d'équation $y = 14x - 3$.`,
        steps: [
          r`**Traduire « parallèle ».** Même pente : $f'(a) = 14$.`,
          r`**Résoudre.** $f'(x) = 2x + 4$, et $2a + 4 = 14$ donne $a = 5$.`,
          r`**Écrire l'équation.** $f(5) = 25 + 20 + 1 = 46$, donc $y = 14(x - 5) + 46$, soit $y = 14x - 24$.`
        ]
      },
      {
        title: 'Méthode : Dresser le tableau de variations d\'un polynôme de degré 3',
        example: r`Étudier les variations de $f(x) = x^3 - 3x^2 - 24x + 10$. On admet que $f'(x) = 3(x + 2)(x - 4)$.`,
        steps: [
          r`**Dériver et contrôler.** $f'(x) = 3x^2 - 6x - 24$, et $3(x + 2)(x - 4) = 3(x^2 - 2x - 8)$ : c'est la même expression.`,
          r`**Étudier le signe.** Racines $-2$ et $4$, coefficient $3$ positif : $f'(x)$ est positif à l'extérieur des racines, négatif entre elles.`,
          r`**Calculer les images.** $f(-2) = -8 - 12 + 48 + 10 = 38$ et $f(4) = 64 - 48 - 96 + 10 = -70$.`,
          r`**Dresser le tableau et conclure.** Maximum local $38$, minimum local $-70$.

| $x$ | $-\infty$ | | $-2$ | | $4$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | | ↗ | $38$ | ↘ | $-70$ | ↗ | |`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème d\'optimisation',
        example: r`Le bénéfice, en euros, pour $x$ articles est $B(x) = -2x^2 + 120x - 1\,000$, avec $0 \leqslant x \leqslant 50$. Quand est-il maximal ?`,
        steps: [
          r`**Dériver.** $B'(x) = -4x + 120$.`,
          r`**Étudier le signe.** $-4x + 120 > 0$ équivaut à $x < 30$. On divise par $-4$, négatif : le sens de l'inégalité change.`,
          r`**En déduire les variations.** $B$ est croissante sur $[0 ; 30]$, puis décroissante sur $[30 ; 50]$. Et $B(30) = -1\,800 + 3\,600 - 1\,000 = 800$.`,
          r`**Répondre à la question.** Le bénéfice maximal est $800$ €, pour $30$ articles.`
        ]
      }
    ],
    traps: [
      r`**Confondre $f(a)$ et $f'(a)$.** $f(a)$ est une hauteur, $f'(a)$ est une pente.`,
      r`**Recopier la constante.** La dérivée de $x^2 + 9$ est $2x$, et non $2x + 9$.`,
      r`**Garder $x$ dans la tangente.** On utilise le **nombre** $f'(a)$, pas $f'(x)$, et on ajoute $f(a)$.`,
      r`**Lire le signe de $f$ dans celui de $f'$.** Il donne ses **variations**.`,
      r`**Conclure trop vite quand $f'(a) = 0$.** Il faut un changement de signe. L'extremum est $f(a)$, pas $a$.`
    ],
    recap: [
      r`$f'(a)$ est la **pente de la tangente** en $a$.`,
      r`**Tangente** : $y = f'(a)(x - a) + f(a)$. Elle est horizontale quand $f'(a) = 0$.`,
      r`$(k)' = 0$ ; $(x)' = 1$ ; $(x^2)' = 2x$ ; $(x^3)' = 3x^2$.`,
      r`**Vitesse** : $d'(t)$. **Coût marginal** : $C'(q)$.`,
      r`$f' > 0$ : $f$ croissante. $f' < 0$ : $f$ décroissante.`,
      r`$f'$ s'annule en changeant de signe : **extremum local**. Sur un intervalle fermé, penser aux bornes.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
