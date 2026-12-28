/**
 * Cours 2A1 : notion de fonction, ensemble de définition et courbes. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (...l) => '\n\n' + ['```python', ...l, '```'].join('\n') + '\n\n';
  const { C, L, T, fig, ligne, ellipse, point, repere } = window.MathsGenerators.atelierFigures;

  /** Courbe lisse qui passe par (de ; ys[0]), (de + 1 ; ys[1])… et reste monotone entre deux de ces points */
  const lisse = (de, ys) => {
    const p = ys.slice(1).map((y, i) => y - ys[i]), m = ys.map((_, i) => (i === 0 ? p[0] : i === p.length ? p[i - 1] : p[i - 1] * p[i] <= 0 ? 0 : 2 * p[i - 1] * p[i] / (p[i - 1] + p[i])));
    return (x) => { const i = Math.min(p.length - 1, Math.max(0, Math.floor(x - de))), t = x - de - i, u = 1 - t; return ys[i] * (1 + 2 * t) * u * u + m[i] * t * u * u + ys[i + 1] * t * t * (3 - 2 * t) - m[i + 1] * t * t * u; };
  };
  const YS = [3, 1, -1, -2, -1, 1, 2, 1, -1, -3], f = lisse(-4, YS), bouts = [[-4, 3, '', C.bleu], [5, -3, '', C.bleu]];
  const PAR = 'La courbe passe par les points (−4 ; 3), (−3 ; 1), (−2 ; −1), (−1 ; −2), (0 ; −1), (1 ; 1), (2 ; 2), (3 ; 1), (4 ; −1) et (5 ; −3).';

  // Lire une image, lire des antécédents
  const LECTURE = repere({
    x: [-5, 6], y: [-4, 4], pasX: 1, pasY: 1, courbes: [{ f, nom: 'f', de: -4, a: 5 }],
    points: [...bouts, [2, 2, '', C.vert], [-2, -1, '', C.rouge], [0, -1, '', C.rouge], [4, -1, '', C.rouge]],
    plus: ({ X, Y }) => L(X(2), Y(0), X(2), Y(2), { c: C.vert, d: '5 4' }) + L(X(2), Y(2), X(0), Y(2), { c: C.vert, d: '5 4' }) + L(X(-5), Y(-1), X(6), Y(-1), { c: C.rouge, d: '5 4' }) + T(X(5.4), Y(-1) + 17, 'y = −1', { t: 13, c: C.rouge, h: 1 }),
    dit: `Courbe d'une fonction f définie sur [−4 ; 5]. ${PAR} Des pointillés vont de l'abscisse 2 au point (2 ; 2), puis à l'ordonnée 2. La droite horizontale d'équation y = −1, en pointillés, coupe la courbe aux points d'abscisses −2, 0 et 4.`
  });

  // f(x) < 1 : portions de courbe sous la droite y = 1
  const SOUS = repere({
    x: [-5, 6], y: [-4, 4], pasX: 1, pasY: 1,
    courbes: [{ f, nom: 'f', de: -4, a: 5 }, { f, de: -3, a: 1, c: C.rouge }, { f, de: 3, a: 5, c: C.rouge }],
    points: [bouts[0], [5, -3, '', C.rouge]],
    plus: ({ X, Y }) => L(X(-5), Y(1), X(6), Y(1), { c: C.encre, d: '5 4' }) + T(X(5.4), Y(1) - 8, 'y = 1', { t: 13, h: 1 }) + L(X(-3), Y(0), X(1), Y(0), { c: C.rouge, w: 5 }) + L(X(3), Y(0), X(5), Y(0), { c: C.rouge, w: 5 }) + [-3, 1, 3].map((a) => L(X(a), Y(0), X(a), Y(1), { c: C.gris, d: '3 3' })).join(''),
    dit: `La même courbe. ${PAR} La droite d'équation y = 1, en pointillés, la coupe aux points d'abscisses −3, 1 et 3. La courbe est sous cette droite entre les abscisses −3 et 1, puis entre 3 et 5 : ces deux intervalles sont marqués en trait épais sur l'axe des abscisses.`
  });

  // Un point sur la courbe, un point en dehors
  const g = (x) => x * x - 2 * x - 1;
  const POINTS = repere({
    x: [-2, 4], y: [-3, 5], pasX: 1, pasY: 1, l: 230, courbes: [{ f: g, nom: 'f' }], points: [[3, 2, 'A', C.vert], [1, 1, 'B', C.rouge]],
    dit: 'Courbe de la fonction f définie par f(x) = x² − 2x − 1. Elle passe par les points (−1 ; 2), (0 ; −1), (1 ; −2), (2 ; −1) et A(3 ; 2). Le point B(1 ; 1) est au-dessus de la courbe, il n\'est pas dessus.'
  });

  // Deux tracés coupés par une droite verticale
  const arc = Array.from({ length: 25 }, (_, i) => [10 + 5 * i, 70 - 34 * Math.sin(i / 24 * 5)]);
  const VERTICALE = fig('Deux tracés, chacun avec une droite verticale en pointillés. À gauche, une courbe en vague : la verticale la coupe en un seul point. À droite, un tracé ovale fermé : la verticale le coupe en deux points.',
    ligne(arc, { c: C.bleu, w: 2.6 }) + L(45, 14, 45, 126, { c: C.gris, d: '5 4', w: 2 }) + point(arc[7], C.vert) + T(70, 150, 'un seul point', { t: 14 })
    + ellipse(235, 70, 62, 42, { c: C.bleu, w: 2.6 }) + L(260, 14, 260, 126, { c: C.gris, d: '5 4', w: 2 }) + [-1, 1].map((s) => point([260, 70 + s * 42 * Math.sqrt(1 - (25 / 62) ** 2)], C.rouge)).join('') + T(235, 150, 'deux points', { t: 14 }));

  // Parabole et droite
  const CROISEMENT = repere({
    x: [-4, 5], y: [-4, 8], pasX: 1, pasY: 2, l: 260, courbes: [{ f: (x) => x * x - 3, nom: 'f' }, { f: (x) => x + 3, nom: 'g', c: C.rouge }], points: [[-2, 1, '', C.encre], [3, 6, '', C.encre]],
    dit: 'Courbe de f définie par f(x) = x² − 3, et droite qui représente g définie par g(x) = x + 3. Elles se coupent aux points (−2 ; 1) et (3 ; 6). Entre ces deux points, la courbe de f est sous la droite.'
  });

  // Figure de la méthode graphique
  const h = lisse(-3, [-2, 0, 2, 3, 2, 0, -1, 0, 1]);
  const METHODE = repere({
    x: [-4, 6], y: [-3, 4], pasX: 1, pasY: 1, l: 270, courbes: [{ f: h, nom: 'h', de: -3, a: 5 }], points: [[-3, -2, '', C.bleu], [5, 1, '', C.bleu]],
    plus: ({ X, Y }) => L(X(-4), Y(2), X(6), Y(2), { c: C.encre, d: '5 4' }) + T(X(5.3), Y(2) - 8, 'y = 2', { t: 13, h: 1 }),
    dit: 'Courbe d\'une fonction h définie sur [−3 ; 5], passant par les points (−3 ; −2), (−2 ; 0), (−1 ; 2), (0 ; 3), (1 ; 2), (2 ; 0), (3 ; −1), (4 ; 0) et (5 ; 1). La droite d\'équation y = 2 est tracée en pointillés.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2A1'] || {};
  window.MATHS_COURSES['2A1'] = {
    title: '2A1 : Notion générale de fonction, ensemble de définition et courbes',
    domain: 'Analyse et Fonctions',
    intro: r`Dans un port, la hauteur d'eau change au fil de la journée. Un voilier a besoin de $3$ mètres d'eau pour entrer. À quelles heures peut-il passer ?

**La question du chapitre :** comment passer d'une formule à une courbe, et lire sur cette courbe les solutions d'une équation ou d'une inéquation ?`,
    prerequis: [
      { id: 'Org1', pour: 'image, antécédent' },
      { id: 'Org3', pour: 'fonctions linéaires et affines' },
      { id: '2N3', pour: 'intervalles' },
      { id: '2N4', pour: 'résoudre une équation produit nul, une inéquation' }
    ],
    objectives: [
      'Calculer une image, chercher des antécédents.',
      'Déterminer un ensemble de définition.',
      'Dire par le calcul si un point est sur une courbe.',
      'Lire une courbe, un tableau, un programme Python.',
      'Résoudre graphiquement $f(x) = k$, $f(x) < k$, $f(x) = g(x)$ et $f(x) < g(x)$.',
      'Modéliser une situation par une fonction.'
    ],
    keyPoints: [
      {
        title: '1. Une fonction : à chaque nombre, une seule image',
        content: r`:::definition
Une **fonction** $f$ associe à chaque nombre $x$ d'un ensemble $\mathcal{D}_f$ **un seul** réel, noté $f(x)$.
• $\mathcal{D}_f$ est l'**ensemble de définition** de $f$.
• Si $f(a) = b$, alors $b$ est **l'image** de $a$, et $a$ est **un antécédent** de $b$.
:::

:::exemple
Soit $f(x) = x^2 - 5$, notée aussi $f : x \mapsto x^2 - 5$, définie sur $\mathbb{R}$.
• Image de $-3$ : $f(-3) = (-3)^2 - 5 = 9 - 5 = 4$.
• Antécédents de $4$ : $x^2 - 5 = 4$ donne $x^2 = 9$. Il y en a deux, $-3$ et $3$.
• Antécédents de $-6$ : il faudrait $x^2 = -1$. Il n'y en a aucun.
:::

:::question $f(0)$ et $f(x) = 0$, est-ce la même chose ?
Non. $f(0) = -5$ est l'**image** de $0$. Résoudre $f(x) = 0$, c'est chercher les **antécédents** de $0$ : ici, $-\sqrt{5}$ et $\sqrt{5}$.
:::`
      },
      {
        title: '2. Quatre façons de donner une fonction',
        content: r`:::exemple La même fonction, vue de quatre façons
• Une **formule** : $f(x) = x^2 - 2x - 1$.
• Un **tableau de valeurs**. Il ne donne que quelques images :

| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|
| $f(x)$ | $2$ | $-1$ | $-2$ | $-1$ | $2$ |

• Un **programme** (méthode avec Python), une **courbe** (partie 4).
:::

:::remarque Une autre lettre que $x$
$f(t)$ si $t$ est un temps, $u(n)$ si $n$ est un entier : $u(n) = 500 \times 2^n$ bactéries après $n$ heures.
:::`
      },
      {
        title: '3. Quels nombres ont une image ?',
        content: r`On ne peut ni diviser par $0$, ni prendre la racine carrée d'un nombre négatif.

:::methode Les conditions à écrire

| Dans la formule | Condition |
|---|---|
| Un quotient $\dfrac{A}{B}$ | $B \neq 0$ |
| Une racine $\sqrt{A}$ | $A \geqslant 0$ |
| Un quotient $\dfrac{1}{\sqrt{A}}$ | $A > 0$ |
| Ni quotient, ni racine | aucune : $\mathcal{D}_f = \mathbb{R}$ |

:::

:::exemple
• $f(x) = \dfrac{1}{x - 6}$ : il faut $x \neq 6$. $\mathcal{D}_f = \mathbb{R} \setminus \{6\} = ]-\infty ; 6[ \cup ]6 ; +\infty[$.
• $g(x) = \sqrt{3x + 12}$ : il faut $3x + 12 \geqslant 0$, soit $x \geqslant -4$. $\mathcal{D}_g = [-4 ; +\infty[$.
:::

La **situation** compte aussi : une longueur est positive.

:::question Si $f(x) = x^2$ est définie sur $[0 ; 5]$, quels sont les antécédents de $9$ ?
Un seul : $3$. Le nombre $-3$ n'est pas dans $[0 ; 5]$. On compare toujours les solutions à l'ensemble de définition.
:::`
      },
      {
        title: '4. La courbe : tous les points $(x ; f(x))$',
        content: r`:::definition
La **courbe représentative** $\mathcal{C}_f$ est l'ensemble des points de coordonnées $(x ; y)$ tels que $x \in \mathcal{D}_f$ et $y = f(x)$. Son **équation** est $y = f(x)$.
:::

:::propriete Un point est-il sur la courbe ?
$M(a ; b)$ appartient à $\mathcal{C}_f$ si, et seulement si, $a \in \mathcal{D}_f$ **et** $f(a) = b$.
:::

:::exemple
Avec $f(x) = x^2 - 2x - 1$ :
• $f(3) = 9 - 6 - 1 = 2$, donc $A(3 ; 2)$ est sur la courbe ;
• $f(1) = 1 - 2 - 1 = -2$, donc $B(1 ; 1)$ n'est pas sur la courbe.
:::

` + POINTS + r`

La fonction est une règle, la courbe est son **dessin**. Tous les tracés ne conviennent pas :

` + VERTICALE + r`

À droite, un même nombre aurait deux images : ce n'est pas la courbe d'une fonction. Toute droite verticale coupe une telle courbe en **un point au plus**.

:::question Peut-on trouver $a$ si $A(2 ; 7)$ est sur la courbe de $f(x) = ax^2 - 5$ ?
Oui : $f(2) = 7$ s'écrit $4a - 5 = 7$, donc $a = 3$.
:::`
      },
      {
        title: '5. Lire une image, un antécédent, une équation',
        content: r`$f$ est définie sur $[-4 ; 5]$ : ce sont les **abscisses** des extrémités de sa courbe.

` + LECTURE + r`

:::exemple
• **Image de $2$** : on part de l'abscisse $2$, on rejoint la courbe, on lit l'ordonnée. $f(2) = 2$. De même, $f(0) = -1$ se lit sur l'axe des ordonnées.
• **Antécédents de $-1$** : on trace la droite d'équation $y = -1$, on lit les abscisses des points communs : $-2$, $0$ et $4$.
:::

:::propriete Équation $f(x) = k$
Ses solutions sont les antécédents de $k$ : les **abscisses** des points de la courbe d'ordonnée $k$. Ici, pour $f(x) = -1$ : $\mathcal{S} = \{-2 ; 0 ; 4\}$.
:::

:::attention
Un rond **vide** au bout d'une courbe n'en fait pas partie : crochet ouvert.
:::`
      },
      {
        title: '6. Résoudre graphiquement une inéquation',
        content: r`:::propriete
Les solutions de $f(x) < k$ sont les abscisses des points de la courbe situés **sous** la droite d'équation $y = k$. Pour $f(x) > k$ : **au-dessus**.
:::

` + SOUS + r`

:::exemple
Pour $f(x) < 1$, on lit les abscisses des portions de courbe sous la droite :
$$\mathcal{S} = ]-3 ; 1[ \cup ]3 ; 5]$$
• En $-3$, $1$ et $3$, $f(x) = 1$ : **exclus**.
• $f(5) = -3 < 1$ : $5$ est **compris**.
:::

:::question Que change $f(x) \leqslant 1$ ?
Les points communs conviennent aussi : $\mathcal{S} = [-3 ; 1] \cup [3 ; 5]$.
:::

Voilier : on résout de même $h(t) \geqslant 3$.`
      },
      {
        title: '7. Comparer deux fonctions, choisir une méthode',
        content: r`:::propriete
• $f(x) = g(x)$ : on lit les abscisses des points communs à $\mathcal{C}_f$ et $\mathcal{C}_g$.
• $f(x) < g(x)$ : on lit les abscisses des points où $\mathcal{C}_f$ est **sous** $\mathcal{C}_g$.
:::

` + CROISEMENT + r`

:::exemple $f(x) = x^2 - 3$ et $g(x) = x + 3$
Par lecture : $f(x) = g(x)$ pour $x = -2$ et $x = 3$ ; $f(x) < g(x)$ sur $]-2 ; 3[$.
:::

| Méthode | Ce qu'elle donne |
|---|---|
| Graphique | des valeurs approchées, pas une preuve |
| Calcul | des valeurs exactes, une preuve |
| Programme | des valeurs approchées, très précises |`
      },
      {
        title: '8. Rappel : fonctions affines et linéaires',
        content: r`:::propriete
Une fonction **affine** s'écrit $f(x) = mx + p$. Sa courbe est une **droite** de coefficient directeur $m$, qui passe par $(0 ; p)$.
• Si $p = 0$, elle est **linéaire** : la droite passe par l'origine (proportionnalité).
• Si $m = 0$, elle est **constante** : la droite est horizontale.
:::

:::exemple
$f(x) = 5x - 2$ est affine, $g(x) = -0{,}4x$ est linéaire, $h(x) = x^2 + 1$ n'est pas affine. Antécédent de $8$ par $f$ : $5x - 2 = 8$ donne $x = 2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver les antécédents de 0 par le calcul',
        example: r`Déterminer les antécédents de $0$ par $f$, avec $f(x) = x^2 - 49$ sur $\mathbb{R}$.`,
        steps: [
          r`**Écrire l'équation.** $x^2 - 49 = 0$.`,
          r`**Factoriser.** Avec $a^2 - b^2 = (a - b)(a + b)$ : $(x - 7)(x + 7) = 0$.`,
          r`**Conclure avec le produit nul.** $x - 7 = 0$ ou $x + 7 = 0$ : les antécédents de $0$ sont $7$ et $-7$.`
        ]
      },
      {
        title: 'Méthode : Déterminer l\'ensemble de définition d\'une fonction',
        example: r`Déterminer l'ensemble de définition de $f(x) = \dfrac{3x + 1}{x^2 - 25}$ et de $g(x) = \dfrac{\sqrt{8 - 2x}}{x - 3}$.`,
        steps: [
          r`**Traiter un quotient.** $x^2 - 25 = 0$ pour $x = 5$ ou $x = -5$ : on les écarte. $\mathcal{D}_f = \mathbb{R} \setminus \{-5 ; 5\}$.`,
          r`**Traiter une racine.** $8 - 2x \geqslant 0$ donne $-2x \geqslant -8$, donc $x \leqslant 4$ (on divise par un négatif, le sens change).`,
          r`**Réunir les conditions.** Pour $g$, il faut $x \leqslant 4$ **et** $x \neq 3$ : $\mathcal{D}_g = ]-\infty ; 3[ \cup ]3 ; 4]$.`
        ]
      },
      {
        title: 'Méthode : Résoudre graphiquement une équation ou une inéquation',
        example: r`Voici la courbe d'une fonction $h$ définie sur $[-3 ; 5]$. Résoudre $h(x) = 2$, puis $h(x) \geqslant 2$.
` + METHODE,
        steps: [
          r`**Tracer la droite horizontale.** Son équation est $y = 2$.`,
          r`**Lire les abscisses des points communs.** $\mathcal{S} = \{-1 ; 1\}$.`,
          r`**Repérer la bonne portion.** Pour $h(x) \geqslant 2$ : les points situés sur la droite ou au-dessus.`,
          r`**Choisir les crochets.** Avec $\geqslant$, les bornes sont comprises. $\mathcal{S} = [-1 ; 1]$.`
        ]
      },
      {
        title: 'Méthode : Calculer les points d\'intersection de deux courbes',
        example: r`Trouver les points communs à $\mathcal{C}_f$ et $\mathcal{C}_g$, avec $f(x) = x^2 + 3x - 1$ et $g(x) = 3x + 15$.`,
        steps: [
          r`**Résoudre $f(x) = g(x)$.** $x^2 + 3x - 1 = 3x + 15$ donne $x^2 = 16$, donc $x = 4$ ou $x = -4$.`,
          r`**Calculer les ordonnées.** $g(4) = 27$ et $g(-4) = 3$.`,
          r`**Conclure et contrôler.** Ce sont $(-4 ; 3)$ et $(4 ; 27)$. En effet, $f(4) = 27$ et $f(-4) = 3$.`
        ]
      },
      {
        title: 'Méthode : Construire un tableau de valeurs avec Python',
        example: r`Afficher les images des entiers de $-3$ à $3$ par $f(x) = x^2 - x - 6$.`,
        steps: [
          r`**Écrire la fonction, puis la boucle.** range(-3, 4) s'arrête **avant** $4$.` + py('def f(x):', '    return x**2 - x - 6', '', 'for x in range(-3, 4):', '    print(x, f(x))'),
          r`**Lire les images affichées.** $6$, $0$, $-4$, $-6$, $-6$, $-4$, $0$.`,
          r`**Conclure.** $-2$ et $3$ sont des antécédents de $0$. D'autres sont possibles.`,
          r`**Chercher un seuil.** « while f(n) < S » : on recommence **tant que** $f(n) < S$.`
        ]
      },
      {
        title: 'Méthode : Modéliser une situation par une fonction',
        example: r`On coupe $40$ cm de ficelle en deux morceaux, et on forme un carré avec chacun. Le premier mesure $x$ cm. Exprimer la somme $S(x)$ des aires.`,
        steps: [
          r`**Trouver l'ensemble de définition.** $x > 0$ et $40 - x > 0$ : c'est $]0 ; 40[$.`,
          r`**Exprimer avec $x$.** Les côtés mesurent $\dfrac{x}{4}$ et $\dfrac{40 - x}{4}$, donc $S(x) = \left(\dfrac{x}{4}\right)^2 + \left(\dfrac{40 - x}{4}\right)^2$.`,
          r`**Contrôler.** $S(20) = 50$ : deux carrés de côté $5$ cm.`
        ]
      }
    ],
    traps: [
      r`Confondre image et antécédent : l'image se lit sur l'axe des **ordonnées**, l'antécédent sur l'axe des **abscisses**.`,
      r`Oublier des parenthèses : si $f(x) = x^2$, $f(-4) = (-4)^2 = 16$, et non $-16$.`,
      r`Écrire $f(x + 1) = f(x) + 1$ : pour $f(x) = x^2$, $f(x + 1) = x^2 + 2x + 1$.`
    ],
    recap: [
      r`$f(a) = b$ : $b$ est l'image de $a$, $a$ est un antécédent de $b$, $(a ; b)$ est sur $\mathcal{C}_f$.`,
      r`Un nombre a **une** image au plus, et zéro, un ou plusieurs antécédents.`,
      r`Dénominateur **non nul**, nombre sous une racine **positif ou nul**.`,
      r`$f(x) = k$ : abscisses des points **sur** la droite d'équation $y = k$. $f(x) < k$ : points **sous** la droite.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
