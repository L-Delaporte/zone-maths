/**
 * Cours 5G1 : repérage sur une droite et dans le plan. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans les figures : en bleu ce qui concerne l'abscisse, en orange ce qui concerne l'ordonnée, en rouge le point étudié.
 */
(function () {
  const r = String.raw;
  const { C, L, T, fleche, droite, repere } = window.MathsGenerators.atelierFigures;
  const TIRETS = { c: C.gris, w: 1.5, d: '5 4' };

  // Une même droite, un point de chaque côté de zéro
  const ABSCISSES = droite({ min: -5, max: 5, points: [[-4, 'A', C.rouge], [0, 'O', C.encre], [3, 'B', C.bleu]], dit: 'Droite graduée de −5 à 5, de 1 en 1. Une flèche indique le sens, vers la droite. A est au-dessus de −4, l\'origine O est sur 0, B est au-dessus de 3.' });

  // Deux graduations qui ne valent pas 1
  const DEMIS = droite({ min: -2, max: 2, sous: 2, points: [[-1.5, 'E', C.rouge], [0.5, 'F', C.bleu]], dit: 'Droite graduée. Les nombres −2, −1, 0, 1 et 2 sont écrits. Une petite graduation est tracée au milieu de chaque unité. E est sur la petite graduation entre −2 et −1. F est sur celle entre 0 et 1.' });
  const VINGTS = droite({ min: -100, max: 100, pas: 100, sous: 5, points: [[-60, 'G', C.rouge], [40, 'H', C.bleu]], dit: 'Droite graduée. Les nombres −100, 0 et 100 sont écrits. Entre 0 et 100, il y a 5 intervalles égaux. G est à 3 graduations à gauche de 0. H est à 2 graduations à droite de 0.' });

  // Distance et milieu
  const MILIEU = droite({ min: -5, max: 7, points: [[-4, 'A', C.bleu], [1, 'M', C.rouge], [6, 'B', C.bleu]], dit: 'Droite graduée de −5 à 7. A est sur −4 et B est sur 6. M est sur 1, à 5 unités de A et à 5 unités de B.' });

  // Le repère : lecture d'un point, puis un point dans chaque région
  const LECTURE = repere({
    x: [-5, 5], y: [-3, 4], norme: true, pasX: 1, pasY: 1, points: [[-3, 2, 'M']],
    plus: ({ X, Y }) => L(X(-3), Y(2), X(-3), Y(0), { c: C.bleu, w: 2, d: '5 4' }) + L(X(-3), Y(2), X(0) - 17, Y(2), { c: C.orange, w: 2, d: '5 4' }),
    dit: 'Repère gradué de 1 en 1. Le point M est en haut à gauche de l\'origine. Un trait vertical en pointillés relie M à l\'axe horizontal, au nombre −3. Un trait horizontal en pointillés relie M à l\'axe vertical, au nombre 2.'
  });
  const REGIONS = repere({
    x: [-5, 5], y: [-4, 4], norme: true, pasX: 1, pasY: 1,
    points: [[4, 1, 'P', C.bleu], [-2, 3, 'Q', C.rouge], [-4, -3, 'R', C.vert], [1, -2, 'S', C.violet], [3, 0, 'T', C.orange], [0, -4, 'U', C.orange]],
    dit: 'Repère gradué de 1 en 1. P(4 ; 1) est en haut à droite, Q(−2 ; 3) en haut à gauche, R(−4 ; −3) en bas à gauche, S(1 ; −2) en bas à droite. T(3 ; 0) est sur l\'axe des abscisses, U(0 ; −4) sur l\'axe des ordonnées.'
  });

  // Un déplacement
  const TRAJET = repere({
    x: [-5, 4], y: [-3, 4], norme: true, pasX: 1, pasY: 1, points: [[-4, 3, 'D', C.encre], [2, -2, 'E', C.rouge]],
    plus: ({ X, Y }) => fleche([X(-4) + 5, Y(3)], [X(2), Y(3)], { c: C.bleu, w: 2.4 }) + L(X(2), Y(3), X(2), Y(0), { c: C.orange, w: 2.4 }) + fleche([X(2), Y(0) + 21], [X(2), Y(-2) - 5], { c: C.orange, w: 2.4 }) + T((X(-4) + X(2)) / 2 - 24, Y(3) - 9, '+ 6', { c: C.bleu, g: 700, h: 1 }) + T(X(2) + 17, Y(1.5) + 5, '− 5', { c: C.orange, g: 700, h: 1 }),
    dit: 'Repère gradué de 1 en 1. Une première flèche part de D(−4 ; 3) et avance de 6 vers la droite. Une deuxième flèche descend de 5 et arrive en E(2 ; −2).'
  });

  // Les trois symétriques
  const SYMETRIQUES = repere({
    x: [-6, 6], y: [-3, 3], norme: true, pasX: 1, pasY: 1, points: [[-5, 2, 'A', C.rouge], [-5, -2, 'B', C.bleu], [5, 2, 'C', C.bleu], [5, -2, 'D', C.bleu]],
    plus: ({ X, Y }) => L(X(-5), Y(2), X(-5), Y(0), TIRETS) + L(X(-5), Y(0) + 21, X(-5), Y(-2), TIRETS) + L(X(-5), Y(2), X(5), Y(2), TIRETS) + L(X(-5), Y(2), X(5), Y(-2), TIRETS),
    dit: 'Repère gradué de 1 en 1. En rouge, A(−5 ; 2). En bleu, ses trois symétriques : B(−5 ; −2) sous l\'axe des abscisses, C(5 ; 2) de l\'autre côté de l\'axe des ordonnées, D(5 ; −2) de l\'autre côté de l\'origine. Des pointillés relient A à chacun d\'eux.'
  });

  // Figures des méthodes : une méthode s'affiche aussi seule
  const M_AXE = droite({ min: -80, max: 80, pas: 40, sous: 4, muets: [-80, 40, 80], points: [[-60, 'M']], dit: 'Droite graduée. Deux nombres seulement sont écrits : −40 et 0. Entre −40 et 0, il y a 4 intervalles égaux. M est à 2 graduations à gauche de −40.' });
  const M_PLACER = repere({
    x: [-5, 5], y: [-3, 3], norme: true, pasX: 1, pasY: 1, points: [[-3, -2, 'K']],
    plus: ({ X, Y }) => fleche([X(0), Y(0)], [X(-3), Y(0)], { c: C.bleu, w: 2.6 }) + fleche([X(-3), Y(0) + 21], [X(-3), Y(-2) - 5], { c: C.orange, w: 2.6 }),
    dit: 'Repère gradué de 1 en 1. Une flèche part de l\'origine et va jusqu\'à −3 sur l\'axe horizontal. Une deuxième flèche descend de 2 et arrive au point K.'
  });
  const M_LIRE = repere({
    x: [-4, 5], y: [-4, 2], norme: true, pasX: 1, pasY: 1, points: [[4, -3, 'B']],
    plus: ({ X, Y }) => L(X(4), Y(-3), X(4), Y(0) + 21, { c: C.bleu, w: 2, d: '5 4' }) + L(X(4), Y(-3), X(0), Y(-3), { c: C.orange, w: 2, d: '5 4' }),
    dit: 'Repère gradué de 1 en 1. Le point B est en bas à droite de l\'origine. Des pointillés le relient au nombre 4 de l\'axe horizontal et au nombre −3 de l\'axe vertical.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5G1'] || {};
  window.MATHS_COURSES['5G1'] = {
    title: '5G1 : Repérage sur une droite et dans le plan',
    domain: 'Espace et Géométrie',
    intro: r`Un bateau est en panne en pleine mer. Il n'y a ni rue, ni numéro. Deux nombres suffisent pourtant aux secours.

**La question du chapitre :** comment donner la position d'un point avec un nombre sur une droite, et avec deux nombres dans le plan ?`,
    prerequis: [
      { id: '5N2', pour: 'additionner et soustraire des nombres relatifs' },
      { id: '6N2', pour: 'lire un nombre décimal sur une demi-droite graduée' },
      { id: '6G2', pour: 'construire un symétrique par rapport à une droite' }
    ],
    objectives: [
      'Trouver la valeur d\'une graduation.',
      'Lire l\'abscisse d\'un point, placer un point.',
      'Calculer une distance sur une droite graduée.',
      'Lire les coordonnées d\'un point dans un repère, placer un point.',
      'Suivre un déplacement dans un repère.',
      'Donner les coordonnées d\'un symétrique.'
    ],
    keyPoints: [
      {
        title: '1. Un nombre pour un point : l\'abscisse',
        content: r`:::definition Droite graduée, abscisse
Une **droite graduée** a une **origine** $O$, un **sens** et une **unité** que l'on reporte.

Chaque point y est repéré par un nombre relatif, son **abscisse**. Celle de $O$ est $0$.
:::

` + ABSCISSES + r`

:::exemple
$A$ est à $4$ unités à **gauche** de $O$ : son abscisse est $-4$. On note $A(-4)$.
$B$ est à $3$ unités à **droite** de $O$ : on note $B(3)$.
:::

Le **signe** dit de quel côté de l'origine se trouve le point. Le nombre **sans son signe** dit à quelle distance.

:::remarque
Sur un thermomètre, gradué verticalement, les nombres négatifs sont **en dessous** de $0$.
:::`
      },
      {
        title: '2. Combien vaut une graduation ?',
        content: r`D'un trait au suivant, on n'avance pas toujours de $1$.

:::methode Trouver la valeur d'une graduation (le pas)
On calcule l'**écart** entre deux nombres écrits. On le divise par le nombre d'**intervalles** : ce sont les espaces entre les traits.
:::

:::exemple Une graduation qui vaut 0,5
` + DEMIS + r`

De $0$ à $1$, il y a $2$ intervalles : $1 \div 2 = 0{,}5$. On lit $F(0{,}5)$.
$E$ est à $3$ graduations à gauche de $0$ : $3 \times 0{,}5 = 1{,}5$, donc $E(-1{,}5)$.
:::

:::exemple Une graduation qui vaut 20
` + VINGTS + r`

De $0$ à $100$, il y a $5$ intervalles : $100 \div 5 = 20$.
On lit $H(40)$ et $G(-60)$.
:::

**Pour placer** $80$, on avance de $4$ graduations, car $80 \div 20 = 4$.

**Pour choisir** une graduation, on prend la plus grande valeur qui tombe sur tous les points. Pour $-60$, $40$ et $80$, c'est $20$.

:::question Entre $0$ et $100$, on voit $4$ petits traits. Pourquoi ne pas diviser par $4$ ?
Ils découpent $5$ intervalles. On contrôle : $20$, $40$, $60$, $80$, $100$.
:::`
      },
      {
        title: '3. Distance et milieu sur une droite graduée',
        content: r`:::propriete Distance entre deux points
C'est la **plus grande** abscisse moins la **plus petite**. Elle n'est jamais négative.
:::

` + MILIEU + r`

:::exemple
$$AB = 6 - (-4) = 6 + 4 = 10$$
Il y a $4$ unités de $A$ à $0$, puis $6$ de $0$ à $B$.
:::

:::propriete Milieu d'un segment
L'abscisse du milieu de $[AB]$ est la **moyenne** des deux abscisses. En notant $x_A$ l'abscisse de $A$ :
$$x_M = \frac{x_A + x_B}{2}$$
:::

:::exemple
$x_M = \dfrac{-4 + 6}{2} = \dfrac{2}{2} = 1$ : $M$ est à $5$ unités de $A$ et de $B$.
:::

:::question Combien y a-t-il de nombres entiers de $-4$ à $6$, extrémités comprises ?
Il y en a $11$ : un de plus que le nombre d'intervalles, qui est $10$.
:::`
      },
      {
        title: '4. Deux nombres pour un point du plan',
        content: r`:::definition Repère orthogonal
Un **repère orthogonal** est formé de deux droites graduées **perpendiculaires**, de même **origine** $O$.
• L'axe horizontal est l'**axe des abscisses**.
• L'axe vertical est l'**axe des ordonnées**.
:::

:::definition Coordonnées
Les **coordonnées** d'un point $M$ sont deux nombres. On note $M(x ; y)$, toujours dans cet ordre :
• $x$ est l'**abscisse**, lue sur l'axe horizontal ;
• $y$ est l'**ordonnée**, lue sur l'axe vertical.
:::

` + LECTURE + r`

:::exemple
En suivant les pointillés, on lit $-3$ puis $2$ : $M(-3 ; 2)$.
:::

:::attention
On cherche la valeur d'une graduation **sur chaque axe**. Si l'unité a la même longueur sur les deux axes, le repère est dit **orthonormé**.
:::

:::question $(-3 ; 2)$ et $(2 ; -3)$ désignent-ils le même point ?
Non. Le premier est à gauche de $O$, en haut. Le second est à droite, en bas.
:::`
      },
      {
        title: '5. Où se trouve le point ?',
        content: r`` + REGIONS + r`

| Point | Signes | Par rapport à $O$ |
|---|---|---|
| $P(4 ; 1)$ | $+$ et $+$ | en haut à droite |
| $Q(-2 ; 3)$ | $-$ et $+$ | en haut à gauche |
| $R(-4 ; -3)$ | $-$ et $-$ | en bas à gauche |
| $S(1 ; -2)$ | $+$ et $-$ | en bas à droite |

:::propriete Points des axes
• Un point de l'axe des **abscisses** a une **ordonnée** nulle : $T(3 ; 0)$.
• Un point de l'axe des **ordonnées** a une **abscisse** nulle : $U(0 ; -4)$.
• L'origine est sur les deux axes.
:::

:::propriete Points sur une même ligne
• Même abscisse : les points sont sur une même **verticale**.
• Même ordonnée : ils sont sur une même **horizontale**.
:::

:::exemple
$(2 ; -1)$ et $(2 ; 5)$ sont sur une même verticale. Leur distance se calcule avec les ordonnées : $5 - (-1) = 6$.
:::`
      },
      {
        title: '6. Se déplacer dans un repère',
        content: r`:::propriete Effet d'un déplacement
• Vers la **droite**, on ajoute à l'abscisse ; vers la **gauche**, on soustrait.
• Vers le **haut**, on ajoute à l'ordonnée ; vers le **bas**, on soustrait.
:::

` + TRAJET + r`

:::exemple
De $D(-4 ; 3)$, on va de $6$ vers la droite, puis de $5$ vers le bas.
Abscisse : $-4 + 6 = 2$. Ordonnée : $3 - 5 = -2$. On arrive en $E(2 ; -2)$.
:::

Pour revenir de $E$ à $D$, on fait le **contraire** : $6$ vers la gauche, $5$ vers le haut.

:::remarque Dans un programme (5A1)
« Ajouter $30$ à $x$ » déplace de $30$ vers la droite. « Mettre $x$ à $30$ » envoie à l'abscisse $30$.
:::

:::question On part de $O$ et on répète $10$ fois « $3$ vers la droite, $1$ vers le bas ». Où arrive-t-on ?
Abscisse : $10 \times 3 = 30$. Ordonnée : $-10$. On arrive en $(30 ; -10)$.
:::`
      },
      {
        title: '7. Symétriques dans un repère',
        content: r`` + SYMETRIQUES + r`

| Symétrie par rapport à | Signe qui change | $A(-5 ; 2)$ devient |
|:---|:---|---|
| l'axe des abscisses | ordonnée | $B(-5 ; -2)$ |
| l'axe des ordonnées | abscisse | $C(5 ; 2)$ |
| l'origine $O$ | les deux | $D(5 ; -2)$ |

:::idee Pourquoi ?
L'axe des abscisses est comme un miroir : le point va en face, sur la même verticale. Son abscisse ne change pas.
:::

:::remarque Symétrique par rapport à $O$
$O$ est le milieu de $[AD]$ (chapitre 5G2). Sur une droite graduée, deux points symétriques par rapport à $O$ ont des abscisses **opposées**.
:::

:::remarque Pour aller plus loin : le milieu dans le plan
On fait la moyenne des abscisses, puis celle des ordonnées : entre $(-6 ; 1)$ et $(2 ; 5)$, c'est $(-2 ; 3)$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Lire une abscisse sur une droite graduée',
        example: r`Quelle est l'abscisse du point $M$ ?

` + M_AXE,
        steps: [
          r`**Calculer un écart.** De $-40$ à $0$, l'écart est $40$.`,
          r`**Trouver la valeur d'une graduation.** Il y a $4$ intervalles : $40 \div 4 = 10$.`,
          r`**Compter depuis un nombre écrit.** $M$ est à $2$ graduations à gauche de $-40$ : $-40 - 2 \times 10 = -60$.`,
          r`**Contrôler.** $M$ est à gauche de $-40$, et $-60 < -40$.`
        ]
      },
      {
        title: 'Méthode : Calculer une distance et un milieu sur une droite graduée',
        example: r`Sur une droite graduée, on donne $A(-5{,}5)$ et $B(2)$. Calculer $AB$, puis l'abscisse du milieu $M$ de $[AB]$.`,
        steps: [
          r`**Soustraire la plus petite abscisse.** $AB = 2 - (-5{,}5) = 2 + 5{,}5 = 7{,}5$ unités.`,
          r`**Calculer la moyenne.** $x_M = \dfrac{-5{,}5 + 2}{2} = \dfrac{-3{,}5}{2} = -1{,}75$.`,
          r`**Contrôler.** $MA = -1{,}75 + 5{,}5 = 3{,}75$ et $MB = 2 + 1{,}75 = 3{,}75$.`
        ]
      },
      {
        title: 'Méthode : Lire les coordonnées d\'un point',
        example: r`Quelles sont les coordonnées du point $B$ ?

` + M_LIRE,
        steps: [
          r`**Regarder les graduations.** Ici, un carreau vaut $1$.`,
          r`**Lire l'abscisse.** On monte de $B$ jusqu'à l'axe horizontal : $4$.`,
          r`**Lire l'ordonnée.** On va de $B$ jusqu'à l'axe vertical : $-3$.`,
          r`**Écrire dans l'ordre.** $B(4 ; -3)$. On contrôle les signes : $B$ est à droite de $O$ et en dessous.`
        ]
      },
      {
        title: 'Méthode : Placer un point dans un repère',
        example: r`Placer le point $K(-3 ; -2)$.

` + M_PLACER,
        steps: [
          r`**Suivre l'abscisse.** Elle vaut $-3$ : à partir de $O$, on va de $3$ unités vers la gauche.`,
          r`**Suivre l'ordonnée.** Elle vaut $-2$ : on descend de $2$ unités, et on marque $K$.`,
          r`**Contrôler.** Deux coordonnées négatives : $K$ est en bas à gauche de $O$.`
        ]
      },
      {
        title: 'Méthode : Trouver le quatrième sommet d\'un parallélogramme',
        example: r`On donne $A(-6 ; 1)$, $B(-1 ; 2)$ et $C(1 ; 5)$. Trouver $D$ pour que $ABCD$ soit un parallélogramme.`,
        steps: [
          r`**Choisir deux côtés opposés.** On va de $A$ à $D$ comme de $B$ à $C$ : même longueur, même sens.`,
          r`**Décrire le déplacement.** De $B$ à $C$ : $+2$ pour l'abscisse, $+3$ pour l'ordonnée.`,
          r`**Partir de $A$.** $-6 + 2 = -4$ et $1 + 3 = 4$, donc $D(-4 ; 4)$.`,
          r`**Contrôler.** De $A$ à $B$ comme de $D$ à $C$ : $+5$ et $+1$. Pour un rectangle, on fait pareil.`
        ]
      }
    ],
    traps: [
      r`Échanger les coordonnées : le premier nombre se lit toujours sur l'axe **horizontal**.`,
      r`Croire qu'une graduation vaut toujours $1$ : on calcule d'abord sa valeur, sur **chaque** axe.`,
      r`Oublier un signe : de $-3{,}5$ à $2$, la distance est $2 - (-3{,}5) = 5{,}5$, et non $1{,}5$.`
    ],
    recap: [
      r`**Valeur d'une graduation** : écart entre deux nombres écrits ÷ nombre d'intervalles.`,
      r`**Distance** : plus grande abscisse moins plus petite abscisse.`,
      r`Dans un repère : $M(x ; y)$, l'**abscisse** (axe horizontal) puis l'**ordonnée** (axe vertical).`,
      r`Sur l'axe des abscisses, l'ordonnée est nulle. Sur l'axe des ordonnées, l'abscisse est nulle.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
