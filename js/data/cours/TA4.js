/**
 * Cours TA4 : convexité, concavité et points d'inflexion. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, point, ligne, nom, repere } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  /** Courbe de f sur [a ; b], dans les échelles X et Y */
  const trace = (f, a, b, X, Y, o) => ligne(range(49).map((i) => a + (i * (b - a)) / 48).map((x) => [X(x), Y(f(x))]), { w: 2.6, ...o });

  // Une courbe convexe et une courbe concave, chacune avec une corde et une tangente
  const CORDES = (() => {
    const cadre = (x0, s) => {
      const X = (t) => x0 + 74 + 70 * t, Y = (v) => (s > 0 ? 128 - 100 * v : 28 + 100 * v), f = (t) => t * t, a = -0.78, b = 0.7, m = 0.1;
      const A = [X(a), Y(f(a))], B = [X(b), Y(f(b))], g = (t) => 2 * m * (t - m) + m * m, centre = [X(0), Y(0.35)];
      return rect(x0, 0, 148, 156, { c: C.gris, w: 1 }) + L(X(-0.9), Y(g(-0.9)), X(0.9), Y(g(0.9)), { c: C.orange, w: 2, d: '6 4' }) + L(...A, ...B, { c: C.vert, w: 2.2 })
        + trace(f, -1, 1, X, Y, { c: C.bleu }) + point(A) + point(B) + nom(A, 'A', centre) + nom(B, 'B', centre)
        + T(x0 + 74, s > 0 ? 18 : 148, s > 0 ? 'convexe' : 'concave', { g: 700 }) + T(X(0), Y(0.72) + 5, 'corde', { c: C.vert, t: 14 }) + T(X(0.45), s > 0 ? Y(-0.2) + 4 : Y(-0.2) + 6, 'tangente', { c: C.orange, t: 14 });
    };
    return fig('Deux cadres. À gauche, une courbe convexe, en forme de creux : la corde [AB] est au-dessus de la courbe entre A et B, et une tangente, en pointillés, est au-dessous de la courbe. À droite, une courbe concave, en forme de bosse : la corde [AB] est au-dessous de la courbe entre A et B, et la tangente est au-dessus.', cadre(0, 1) + cadre(166, -1));
  })();

  // Les quatre allures : variations et convexité sont indépendantes
  const ALLURES = (() => {
    const cadre = (i, j, f, s, u) => {
      const x0 = 56 + j * 130, y0 = 26 + i * 92, X = (t) => x0 + 14 + 94 * t, Y = (v) => y0 + 70 - 58 * v;
      return rect(x0, y0, 122, 84, { c: C.gris, w: 1 }) + trace(f, 0, 1, X, Y, { c: C.bleu }) + (j ? '' : T(50, y0 + 46, s, { a: 'end', t: 14 })) + (i ? '' : T(x0 + 61, 16, u, { g: 700, t: 15 }));
    };
    return fig('Quatre allures de courbes. Première ligne, fonctions croissantes : la courbe convexe monte de plus en plus vite, la courbe concave monte de moins en moins vite. Deuxième ligne, fonctions décroissantes : la courbe convexe descend de moins en moins vite, la courbe concave descend de plus en plus vite.',
      cadre(0, 0, (t) => t * t, 'monte', 'convexe') + cadre(0, 1, (t) => 1 - (1 - t) ** 2, '', 'concave') + cadre(1, 0, (t) => (1 - t) ** 2, 'descend', '') + cadre(1, 1, (t) => 1 - t * t, '', ''));
  })();

  // x^3 traverse sa tangente en 0, x^4 non
  const ZERO = (() => {
    const cadre = (x0, f, s) => {
      const X = (t) => x0 + 74 + 62 * t, Y = (v) => 82 - 62 * v;
      return rect(x0, 0, 148, 160, { c: C.gris, w: 1 }) + L(x0 + 8, Y(0), x0 + 140, Y(0), { c: C.orange, w: 2, d: '6 4' }) + trace(f, -1, 1, X, Y, { c: C.bleu }) + point([X(0), Y(0)], C.rouge) + T(x0 + 42, 20, s, { g: 700 });
    };
    return fig('Deux cadres, avec la tangente horizontale au point d\'abscisse 0, en pointillés. À gauche, la courbe de x³ passe de dessous à dessus : elle traverse sa tangente. À droite, la courbe de x⁴ touche sa tangente et reste au-dessus.',
      cadre(0, (t) => t ** 3, 'x³') + cadre(166, (t) => t ** 4, 'x⁴'));
  })();

  // f(x) = x^3/3 + x^2, f' et f'' sur [-3 ; 1], l'une au-dessous de l'autre
  const TROIS = (() => {
    const X = (x) => 58 + (x + 3) * 62;
    const bloc = (y0, k, f, n, c, P) => {
      const Y = (v) => y0 - k * v;
      return L(46, y0, 318, y0, { c: C.gris, w: 1.4 }) + [-3, -2, 0, 1].map((x) => L(X(x), y0 - 3, X(x), y0 + 3, { c: C.gris, w: 1.4 }) + T(X(x), y0 + 17, x < 0 ? `−${-x}` : String(x), { c: C.gris, t: 13, h: 1 })).join('')
        + trace(f, -3, 1, X, Y, { c }) + point([X(-1), Y(f(-1))], C.rouge) + T(40, y0 - 26, n, { a: 'end', c, g: 700, t: 17 }) + (P || '');
    };
    return fig('Trois graphiques l\'un sous l\'autre, pour x de −3 à 1, et une droite verticale en pointillés à l\'abscisse −1. En haut, la courbe de f : elle monte jusqu\'à l\'abscisse −2, descend jusqu\'à 0, puis remonte ; elle est concave avant −1 et convexe après. Au milieu, la courbe de la dérivée f\' : elle descend jusqu\'à son minimum, en −1, puis remonte ; elle coupe l\'axe en −2 et en 0. En bas, la dérivée seconde f\'\' : une droite qui monte et traverse l\'axe en −1.',
      L(X(-1), 6, X(-1), 322, { c: C.rouge, w: 1.4, d: '5 4' }) + bloc(84, 48, (x) => x ** 3 / 3 + x * x, 'f', C.bleu) + bloc(196, 24, (x) => x * x + 2 * x, 'f\'', C.vert) + bloc(286, 13, (x) => 2 * x + 2, 'f\'\'', C.violet)
      + T(X(-1) + 6, 338, '−1', { c: C.rouge, g: 700, t: 14 }));
  })();

  const ESQUISSE = repere({
    x: [-3, 5], y: [-4, 6], l: 270, courbes: [{ f: (x) => (x - 1) ** 3 / 4 - 3 * (x - 1) + 1, c: C.bleu, passe: [-3, -1, 1, 3, 5] }], points: [[1, 1, 'I']],
    dit: 'Courbe tracée d\'après les tableaux : elle part du point (−3 ; −3), monte jusqu\'à (−1 ; 5), descend jusqu\'à (3 ; −3) en passant par le point d\'inflexion I(1 ; 1), puis remonte jusqu\'à (5 ; 5). Elle est en forme de bosse avant I et en forme de creux après.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA4'] || {};
  window.MATHS_COURSES['TA4'] = {
    title: 'TA4 : Convexité, concavité et points d\'inflexion',
    domain: 'Analyse et Fonctions',
    intro: r`Une vidéo vient d'être mise en ligne. Son nombre total de vues augmente tous les jours. Au début, il augmente de plus en plus vite. Puis la hausse ralentit, sans s'arrêter.

Pourtant, la fonction est croissante du début à la fin.

**La question du chapitre :** comment décrire la façon dont une courbe se **courbe**, et repérer l'instant où cela change ?`,
    prerequis: [
      { id: 'TA8', pour: 'dérivée seconde : $f\'\' = (f\')\'$ (partie 4)' },
      { id: '1A3', pour: 'dériver ; équation d\'une tangente ; signe de $f\'$ et variations de $f$' },
      { id: '1A1', pour: 'signe d\'un trinôme' },
      { id: '1A4', pour: 'dériver un produit avec l\'exponentielle' }
    ],
    objectives: [
      'Reconnaître une fonction convexe ou concave.',
      'Étudier la convexité avec le signe de $f\'\'$.',
      'Trouver les points d\'inflexion d\'une courbe.',
      'Lire la convexité sur la courbe de $f$, de $f\'$ ou de $f\'\'$.',
      'Esquisser une courbe à partir de tableaux.',
      'Démontrer une inégalité grâce à la convexité.',
      'Démontrer que, si $f\'\'$ est positive, la courbe est au-dessus de ses tangentes.'
    ],
    keyPoints: [
      {
        title: '1. Convexe ou concave : regarder les cordes',
        content: r`:::idee
Une courbe **convexe** a la forme d'un creux, une courbe **concave** celle d'une bosse. On relie deux points de la courbe par un segment : c'est une **corde**, portée par une **sécante**.
:::

:::definition
Soit $f$ une fonction définie sur un intervalle $I$.
• $f$ est **convexe** sur $I$ si, pour tous points $A$ et $B$ de sa courbe, la courbe est **au-dessous** de la corde $[AB]$ entre $A$ et $B$.
• $f$ est **concave** sur $I$ si la courbe est **au-dessus** de ses cordes.
:::

` + CORDES + r`

:::exemple
La fonction carré est convexe. Les points $A(-1 ; 1)$ et $B(2 ; 4)$ de sa courbe sont sur la droite d'équation $y = x + 2$.
Donc $x^2 \le x + 2$ pour tout $x$ de $[-1 ; 2]$. Hors de cet intervalle, c'est faux : pour $x = 3$, $9 > 5$.
:::

:::remarque Pour aller plus loin
Avec des formules, $f$ est convexe sur $I$ si, pour tous $a$ et $b$ de $I$ et tout $t$ de $[0 ; 1]$ :
$$f\big(ta + (1-t)b\big) \le t f(a) + (1-t) f(b)$$
:::`
      },
      {
        title: '2. Utiliser $f\'$ et $f\'\'$',
        content: r`:::theoreme Caractérisations (équivalences admises)
Soit $f$ deux fois dérivable sur un intervalle $I$. Dans chaque colonne, les quatre phrases disent la même chose.

| $f$ convexe sur $I$ | $f$ concave sur $I$ |
|---|---|
| courbe au-dessous de ses cordes | courbe au-dessus de ses cordes |
| courbe au-dessus de **toutes** ses tangentes | courbe au-dessous de **toutes** ses tangentes |
| $f'$ croissante sur $I$ | $f'$ décroissante sur $I$ |
| $f'' \ge 0$ sur $I$ | $f'' \le 0$ sur $I$ |
:::

:::exemple
$f(x) = -5x^2 + 3x$ donne $f'(x) = -10x + 3$ et $f''(x) = -10$. Comme $f'' < 0$, $f$ est concave sur $\mathbb{R}$.
:::

:::question Une fonction convexe est-elle toujours croissante ?
Non. $x \mapsto e^{-x}$ a pour dérivée $-e^{-x}$, négative, et pour dérivée seconde $e^{-x}$, positive : elle est **décroissante et convexe**.
:::

Monter et être convexe sont deux choses différentes : les quatre cas existent.

` + ALLURES + r`

Le signe de $f'$ dit si la courbe **monte ou descend**. Le signe de $f''$ dit si sa pente **augmente ou diminue**.`
      },
      {
        title: '3. Point d\'inflexion',
        content: r`:::definition
Un **point d'inflexion** est un point où la courbe **traverse sa tangente**.
:::

:::propriete
Si $f''$ s'annule en $a$ **en changeant de signe**, alors le point $A(a ; f(a))$ est un point d'inflexion : la fonction change de convexité en $a$.
:::

:::exemple
$f(x) = x^3 - 9x^2 + 30x$ donne $f'(x) = 3x^2 - 18x + 30$ et $f''(x) = 6x - 18$.
$f''(x)$ est négatif pour $x < 3$ et positif pour $x > 3$. Donc $f$ est concave sur $]-\infty ; 3]$, convexe sur $[3 ; +\infty[$, et $I(3 ; 36)$ est un point d'inflexion.
:::

:::exemple Avec le logarithme (chapitre TA5)
$f(x) = e^x - 6x^2$ donne $f''(x) = e^x - 12$, qui est croissante et s'annule en $\ln(12)$. Elle y change de signe : c'est l'abscisse du point d'inflexion.
:::

:::question Si $f''(0) = 0$, y a-t-il un point d'inflexion d'abscisse $0$ ?
Pas toujours. Pour $x^3$, $6x$ change de signe en $0$ : oui. Pour $x^4$, $12x^2$ s'annule en $0$ mais reste positif : non.
:::

` + ZERO + r`

En $0$, la courbe de $x^3$ traverse sa tangente ; celle de $x^4$ reste au-dessus.`
      },
      {
        title: '4. Les fonctions de référence',
        content: r`| Fonction | Dérivée seconde | Convexité |
|---|---|---|
| $x^2$ | $2$ | convexe sur $\mathbb{R}$ |
| $e^x$ | $e^x$ | convexe sur $\mathbb{R}$ |
| $x^3$ | $6x$ | concave sur $]-\infty ; 0]$, convexe sur $[0 ; +\infty[$ |
| $\dfrac{1}{x}$ | $\dfrac{2}{x^3}$ | concave sur $]-\infty ; 0[$, convexe sur $]0 ; +\infty[$ |
| $\sqrt{x}$ | $-\dfrac{1}{4x\sqrt{x}}$ si $x > 0$ | concave sur $[0 ; +\infty[$ |
| $\ln(x)$ (TA5) | $-\dfrac{1}{x^2}$ | concave sur $]0 ; +\infty[$ |

La fonction valeur absolue est convexe sur $\mathbb{R}$. Elle n'est pas dérivable en $0$ : on le voit avec les cordes.

:::attention
La fonction inverse change de convexité « en $0$ », mais il n'y a pas de point d'inflexion : sa courbe n'a aucun point d'abscisse $0$.
:::`
      },
      {
        title: '5. Lire la convexité sur un graphique',
        content: r`Tout dépend de la **courbe donnée**.

| Courbe donnée | $f$ convexe | $f$ concave | Point d'inflexion |
|---|---|---|---|
| celle de $f$ | au-dessus de ses tangentes | au-dessous de ses tangentes | elle traverse sa tangente |
| celle de $f'$ | elle monte | elle descend | elle change de sens de variation |
| celle de $f''$ | au-dessus de l'axe des abscisses | au-dessous de l'axe | elle **traverse** l'axe |

:::exemple
Pour $f(x) = \dfrac{x^3}{3} + x^2$, on a $f'(x) = x^2 + 2x$ et $f''(x) = 2x + 2$. 

` + TROIS + r`

Les trois lectures concordent : $f$ est concave sur $[-3 ; -1]$, convexe sur $[-1 ; 1]$, et l'inflexion est en $-1$.
:::

Sur la courbe de $f'$, l'inflexion correspond au **minimum**. Les abscisses $-2$ et $0$, où $f'$ s'annule, sont celles des extremums de $f$.

Si la courbe de $f''$ **touche** l'axe sans le traverser, $f''$ ne change pas de signe : pas d'inflexion à cet endroit.`
      },
      {
        title: '6. Des tangentes aux inégalités',
        content: r`:::propriete
Si $f'' \ge 0$ sur $I$, la courbe est au-dessus de chacune de ses tangentes : pour tous $a$ et $x$ de $I$,
$$f(x) \ge f'(a)(x - a) + f(a)$$
Si $f'' \le 0$ sur $I$, l'inégalité est dans l'autre sens.
:::

:::demonstration Cas où $f''$ est positive
1. On étudie l'écart entre la courbe et la tangente en $a$ : $g(x) = f(x) - \big[f'(a)(x - a) + f(a)\big]$.
2. $g$ est dérivable et $g'(x) = f'(x) - f'(a)$.
3. Comme $f'' \ge 0$, $f'$ est croissante. Donc $g'(x) \le 0$ si $x \le a$, et $g'(x) \ge 0$ si $x \ge a$.
4. $g$ est décroissante puis croissante : son minimum est $g(a) = f(a) - f(a) = 0$.
5. Donc $g(x) \ge 0$ pour tout $x$ de $I$ : la courbe est au-dessus de sa tangente en $a$.
:::

:::exemple Deux inégalités à connaître
• L'exponentielle est convexe et sa tangente en $0$ a pour équation $y = x + 1$, donc $e^x \ge x + 1$ pour tout réel $x$.
• Le logarithme est concave et sa tangente en $1$ a pour équation $y = x - 1$, donc $\ln(x) \le x - 1$ pour tout $x > 0$.
:::

Près de $a$, la tangente donne une valeur approchée : par défaut si $f$ est convexe, par excès si $f$ est concave.

Une corde donne l'inégalité contraire, mais seulement **entre ses extrémités**.

:::question La courbe de $x^3$ est-elle au-dessus de sa tangente en $1$, d'équation $y = 3x - 2$ ?
Sur $[0 ; +\infty[$, oui, car la fonction cube y est convexe. Sur $\mathbb{R}$, non : pour $x = -3$, $x^3 = -27$ et $3x - 2 = -11$. La convexité ne permet de conclure que sur $[0 ; +\infty[$.
:::`
      },
      {
        title: '7. Repérer le moment où une hausse ralentit',
        content: r`Quand $f(t)$ est une quantité qui dépend du temps, $f'(t)$ est sa **vitesse** d'évolution.
Une hausse s'accélère quand $f$ est convexe, et ralentit quand $f$ est concave.

:::exemple La vidéo du début
Pour $t$ entre $0$ et $8$ jours, le nombre de vues, en milliers, est $N(t) = -2t^3 + 24t^2$.
$N'(t) = -6t^2 + 48t = 6t(8 - t)$ est positif : le nombre de vues augmente toujours.
$N''(t) = -12t + 48$ est positif avant $t = 4$ et négatif après.
La hausse est la plus rapide au bout de $4$ jours : $N'(4) = 96$ milliers de vues par jour. Ensuite, elle ralentit.
:::

L'inflexion n'est pas le maximum de la quantité, mais celui de sa **vitesse**.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver les points d\'inflexion d\'une fonction',
        example: r`Soit $f(x) = x^4 - 2x^3 - 12x^2 + 5$. Étudier sa convexité et trouver les points d'inflexion de sa courbe.`,
        steps: [
          r`**Dériver deux fois.** $f'(x) = 4x^3 - 6x^2 - 24x$, puis $f''(x) = 12x^2 - 12x - 24$.`,
          r`**Chercher où $f''$ s'annule.** $f''(x) = 12(x^2 - x - 2) = 12(x + 1)(x - 2)$ : en $-1$ et en $2$.`,
          r`**Étudier le signe de $f''$.** C'est un trinôme, négatif entre ses racines.

| $x$ | $-\infty$ | | $-1$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f''(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

$f$ est convexe sur $]-\infty ; -1]$, concave sur $[-1 ; 2]$ et convexe sur $[2 ; +\infty[$.`,
          r`**Conclure.** $f''$ change de signe en $-1$ et en $2$ : deux points d'inflexion. On calcule leurs ordonnées **avec $f$** : $f(-1) = -4$ et $f(2) = -43$. Ce sont les points $(-1 ; -4)$ et $(2 ; -43)$.`
        ]
      },
      {
        title: 'Méthode : Étudier la convexité d\'une fonction produit',
        example: r`Soit $f(x) = (2x + 1)e^{-x}$ sur $\mathbb{R}$. Étudier sa convexité.`,
        steps: [
          r`**Dériver une première fois.** $f'(x) = 2e^{-x} - (2x + 1)e^{-x} = (1 - 2x)e^{-x}$.`,
          r`**Dériver une deuxième fois.** $f''(x) = -2e^{-x} - (1 - 2x)e^{-x} = (2x - 3)e^{-x}$.`,
          r`**Étudier le signe.** $e^{-x} > 0$, donc $f''(x)$ a le signe de $2x - 3$ : négatif avant $\dfrac{3}{2}$, positif après.`,
          r`**Conclure.** $f$ est concave sur $\left]-\infty ; \dfrac{3}{2}\right]$ et convexe sur $\left[\dfrac{3}{2} ; +\infty\right[$. Le point d'abscisse $\dfrac{3}{2}$ est un point d'inflexion.`
        ]
      },
      {
        title: 'Méthode : Lire la convexité avec la courbe ou le tableau de $f\'$',
        example: r`Une fonction $f$ est deux fois dérivable sur $[-3 ; 4]$. Voici les variations de sa **dérivée**. Où $f$ est-elle convexe ?

| $x$ | $-3$ | | $0$ | | $4$ |
|---|---|---|---|---|---|
| $f'(x)$ | $2$ | ↘ | $-1$ | ↗ | $5$ |`,
        steps: [
          r`**Repérer la fonction donnée.** C'est $f'$ : on regarde si elle monte ou descend. `,
          r`**Traduire.** $f'$ est décroissante sur $[-3 ; 0]$ : $f$ y est concave. $f'$ est croissante sur $[0 ; 4]$ : $f$ y est convexe.`,
          r`**Conclure.** $f$ est convexe sur $[0 ; 4]$, et le point d'abscisse $0$ est un point d'inflexion.`,
          r`**Contrôler.** Le **signe** de $f'$ n'a pas servi : il donne les variations de $f$.`
        ]
      },
      {
        title: 'Méthode : Esquisser l\'allure d\'une courbe à partir de tableaux',
        example: r`Esquisser la courbe d'une fonction $f$, deux fois dérivable sur $[-3 ; 5]$, qui vérifie ce tableau.

| $x$ | $-3$ | | $-1$ | | $1$ | | $3$ | | $5$ |
|---|---|---|---|---|---|---|---|---|---|
| signe de $f'(x)$ | | $+$ | $0$ | $-$ | | $-$ | $0$ | $+$ | |
| signe de $f''(x)$ | | $-$ | | $-$ | $0$ | $+$ | | $+$ | |
| $f(x)$ | $-3$ | ↗ | $5$ | ↘ | $1$ | ↘ | $-3$ | ↗ | $5$ |`,
        steps: [
          r`**Placer les points connus.** Le tableau en donne cinq.`,
          r`**Marquer les tangentes horizontales.** $f'$ s'annule en $-1$ et en $3$.`,
          r`**Lire la convexité.** $f'' \le 0$ sur $[-3 ; 1]$ : une bosse. $f'' \ge 0$ sur $[1 ; 5]$ : un creux. $I(1 ; 1)$ est un point d'inflexion.`,
          r`**Tracer.** On relie les points sans angle, en respectant la bosse puis le creux.

` + ESQUISSE
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité grâce à la convexité',
        example: r`Démontrer que $\sqrt{x} \le \dfrac{x}{4} + 1$ pour tout $x > 0$.`,
        steps: [
          r`**Étudier la convexité.** Pour $x > 0$, $f(x) = \sqrt{x}$ donne $f'(x) = \dfrac{1}{2\sqrt{x}}$ et $f''(x) = -\dfrac{1}{4x\sqrt{x}} < 0$. Donc $f$ est concave sur $]0 ; +\infty[$.`,
          r`**Choisir la tangente.** Le coefficient directeur est $\dfrac{1}{4}$, et $f'(4) = \dfrac{1}{4}$ : on prend $a = 4$.`,
          r`**Écrire son équation.** $y = \dfrac{1}{4}(x - 4) + 2$, soit $y = \dfrac{x}{4} + 1$.`,
          r`**Conclure.** Une fonction concave a sa courbe au-dessous de ses tangentes : $\sqrt{x} \le \dfrac{x}{4} + 1$ pour tout $x > 0$.`
        ]
      },
      {
        title: 'Méthode : Position de la courbe par rapport à la tangente en un point d\'inflexion',
        example: r`Soit $f(x) = x^3 - 9x^2 + 30x$, dont le point d'inflexion est $I(3 ; 36)$. Étudier la position de la courbe par rapport à sa tangente $T$ en $I$.`,
        steps: [
          r`**Écrire l'équation de $T$.** $f'(x) = 3x^2 - 18x + 30$, donc $f'(3) = 3$. $T : y = 3(x - 3) + 36$, soit $y = 3x + 27$.`,
          r`**Calculer l'écart.** $f(x) - (3x + 27) = x^3 - 9x^2 + 27x - 27$. C'est $(x - 3)^3$ développé.`,
          r`**Étudier son signe.** $(x - 3)^3$ a le signe de $x - 3$ : négatif avant $3$, positif après.`,
          r`**Conclure.** La courbe est au-dessous de $T$ avant $I$, au-dessus après : elle traverse sa tangente.`
        ]
      },
      {
        title: 'Méthode : Trouver un paramètre à partir de la convexité',
        example: r`1. Trouver $a$ pour que la courbe de $f(x) = x^3 + ax^2 + 5x$ ait un point d'inflexion d'abscisse $4$.
2. Pour quels réels $b$ la fonction $g(x) = x^4 + 8x^3 + bx^2$ est-elle convexe sur $\mathbb{R}$ ?`,
        steps: [
          r`**Dériver deux fois en gardant la lettre.** $f''(x) = 6x + 2a$ et $g''(x) = 12x^2 + 48x + 2b$.`,
          r`**Traduire l'inflexion.** $f''(4) = 0$ donne $24 + 2a = 0$, soit $a = -12$. Alors $f''(x) = 6x - 24$ change bien de signe en $4$.`,
          r`**Traduire la convexité sur $\mathbb{R}$.** Il faut $g''(x) \ge 0$ pour tout $x$. Le coefficient $12$ est positif : cela revient à $\Delta \le 0$.`,
          r`**Résoudre et conclure.** $\Delta = 48^2 - 4 \times 12 \times 2b = 2\,304 - 96b$. Donc $g$ est convexe sur $\mathbb{R}$ si et seulement si $b \ge 24$.`
        ]
      }
    ],
    traps: [
      r`$f''(a) = 0$ ne suffit pas pour avoir une inflexion : $f''$ doit **changer de signe**. Pour $x^4$ en $0$, il n'y en a pas.`,
      r`Convexe ne veut pas dire croissante : $e^{-x}$ est convexe et décroissante. $f'$ donne les variations, $f''$ la convexité.`,
      r`Sur la courbe de $f'$, la convexité de $f$ se lit sur les **variations** de $f'$, pas sur son signe.`,
      r`L'ordonnée d'un point d'inflexion se calcule avec $f$, pas avec $f''$, qui donnerait toujours $0$.`
    ],
    recap: [
      r`**Convexe** : courbe au-dessous de ses cordes, au-dessus de ses tangentes. **Concave** : le contraire.`,
      r`$f$ convexe sur $I$ $\iff$ $f'$ croissante sur $I$ $\iff$ $f'' \ge 0$ sur $I$.`,
      r`**Point d'inflexion** : la courbe traverse sa tangente. C'est le cas quand $f''$ s'annule **en changeant de signe**.`,
      r`$e^x \ge x + 1$ pour tout réel $x$ ; $\ln(x) \le x - 1$ pour tout $x > 0$.`,
      r`**Démonstration à savoir faire** : si $f'' \ge 0$, l'écart entre la courbe et sa tangente en $a$ a pour minimum $0$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
