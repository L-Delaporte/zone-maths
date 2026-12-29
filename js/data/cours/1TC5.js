/**
 * Cours 1TC5 : modèles quadratiques, paraboles et forme factorisée. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, L, T, repere } = window.MathsGenerators.atelierFigures;

  // Le signe et la taille de a
  const TROIS = repere({
    x: [-4, 4], y: [-4, 5],
    courbes: [{ f: (x) => x * x, nom: 'x²', c: C.bleu }, { f: (x) => 0.25 * x * x, nom: '', c: C.vert }, { f: (x) => -x * x, nom: '−x²', c: C.rouge }],
    plus: ({ X, Y }) => T(X(3.35), Y(1.6), '0,25x²', { c: C.vert, t: 13, g: 700, h: 1 }),
    dit: 'Trois paraboles de sommet l\'origine, symétriques par rapport à l\'axe des ordonnées. La courbe de x² est tournée vers le haut et passe par (1 ; 1) et (2 ; 4). La courbe de 0,25x² est tournée vers le haut, plus évasée, et passe par (2 ; 1) et (4 ; 4). La courbe de −x² est tournée vers le bas et passe par (1 ; −1) et (2 ; −4).'
  });

  // ax² + c : un décalage vertical
  const DECALAGE = repere({
    x: [-4, 4], y: [-4, 3],
    courbes: [{ f: (x) => -0.5 * x * x, nom: '−0,5x²', c: C.gris }, { f: (x) => -0.5 * x * x + 2, nom: 'f', c: C.bleu }],
    points: [[0, 2, 'S']],
    dit: 'Deux paraboles de même forme, tournées vers le bas. La première, courbe de −0,5x², a pour sommet l\'origine. La seconde, courbe de f(x) = −0,5x² + 2, est la même courbe décalée de 2 vers le haut : son sommet est S(0 ; 2) et elle coupe l\'axe des abscisses en −2 et en 2.'
  });

  // Racines, axe de symétrie, sommet
  const CLE = repere({
    x: [-3, 5], y: [-3, 5],
    courbes: [{ f: (x) => -(x + 1) * (x - 3), nom: 'f', c: C.bleu }],
    points: [[-1, 0, 'A'], [3, 0, 'B'], [1, 4, 'S'], [0, 3, 'M'], [2, 3, 'N']],
    plus: ({ X, Y }) => L(X(1), Y(-3), X(1), Y(5), { c: C.rouge, d: '6 4', w: 2 }),
    dit: 'Parabole tournée vers le bas, courbe de f(x) = −(x + 1)(x − 3). Elle coupe l\'axe des abscisses en A(−1 ; 0) et en B(3 ; 0). Son axe de symétrie, en pointillés, est la droite d\'équation x = 1. Son sommet est S(1 ; 4). Les points M(0 ; 3) et N(2 ; 3) sont symétriques par rapport à l\'axe.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1TC5'] || {};
  window.MATHS_COURSES['1TC5'] = {
    title: '1TC5 : Modèles quadratiques : paraboles et forme factorisée',
    domain: 'Analyse et Fonctions',
    intro: r`Une joueuse lance un ballon. Quand il a avancé de $x$ mètres, sa hauteur en mètres est $h(x) = -0{,}2(x + 1)(x - 9)$. De quelle hauteur part-il ? Où retombe-t-il ? Jusqu'où monte-t-il ?

**La question du chapitre :** comment répondre en lisant la formule, sans tracer la courbe ?`,
    prerequis: [
      { id: '2A2', pour: 'fonction croissante, décroissante, maximum, minimum' },
      { id: '2A3', pour: 'courbe de la fonction carré, équation $x^2 = k$' },
      { id: '2N4', pour: 'produit nul, tableau de signes d\'un produit' },
      { id: '2N2', pour: 'développer, factoriser par $x$' }
    ],
    objectives: [
      'Associer une parabole à une expression de degré 2.',
      'Lire les racines sur une forme factorisée.',
      'Trouver l\'axe de symétrie, le sommet et les variations.',
      'Étudier le signe de $a(x - x_1)(x - x_2)$, résoudre une inéquation.',
      'Résoudre un problème : trajectoire, aire, recette.'
    ],
    keyPoints: [
      {
        title: '1. La parabole de $x \\mapsto ax^2$ : le rôle de $a$',
        content: r`:::definition
Une fonction **polynôme de degré $2$** (ou du second degré) peut s'écrire $f(x) = ax^2 + bx + c$, avec $a \neq 0$. Sa courbe est une **parabole**. Ce type de modèle est dit **quadratique**.
:::

` + TROIS + r`

Le **sommet**, ici l'origine, est le point où la courbe change de sens. L'axe de symétrie est l'axe des ordonnées, car $x$ et $-x$ ont le même carré.

:::propriete Allure de la courbe
• Si $a > 0$, la parabole est tournée vers le **haut** : $f$ décroît, puis croît. Le sommet donne le **minimum**.
• Si $a < 0$, elle est tournée vers le **bas** : $f$ croît, puis décroît. Le sommet donne le **maximum**.
• Plus $a$ est loin de $0$, plus la parabole est resserrée.
:::

Le signe de $a$ joue ce rôle pour toutes les paraboles.`
      },
      {
        title: '2. La parabole de $x \\mapsto ax^2 + c$ : un décalage',
        content: r`Ajouter $c$ décale la courbe sans la déformer.

` + DECALAGE + r`

Ici, $f(x) = -0{,}5x^2 + 2$ : on décale de $2$ vers le haut.

:::propriete
La parabole de $x \mapsto ax^2 + c$ a pour sommet $\left(0 ; c\right)$ et pour axe l'axe des ordonnées.
:::

:::exemple Où la courbe de $f$ coupe-t-elle l'axe des abscisses ?
$$-0{,}5x^2 + 2 = 0 \iff x^2 = \frac{-2}{-0{,}5} = 4$$
Donc $x = 2$ ou $x = -2$.
:::

Une parabole ne coupe pas toujours cet axe : $x^2 + 1$ n'est jamais nul.`
      },
      {
        title: '3. Lire les racines sur la forme factorisée',
        content: r`:::definition Racine
Une **racine** de $f$ est un nombre $x$ tel que $f(x) = 0$. La courbe y rencontre l'axe des abscisses.
:::

:::propriete
Si $f(x) = a(x - x_1)(x - x_2)$, avec $a \neq 0$, les seules racines de $f$ sont $x_1$ et $x_2$.
:::

En effet, un produit n'est nul que si l'un de ses facteurs est nul, et $a \neq 0$.

:::exemple
• $f(x) = 4(x - 7)(x + 9)$ : $x - 7 = 0$ donne $7$, et $x + 9 = 0$ donne $-9$.
• $g(x) = -5x(x - 8)$ : le facteur $x$ donne $0$. Les racines sont $0$ et $8$.
• $k(x) = 3(x - 2)^2$ : une seule racine, $2$.
:::

:::question Pourquoi le facteur $(x + 9)$ donne-t-il $-9$, et non $9$ ?
Il doit annuler le facteur : $-9 + 9 = 0$, mais $9 + 9 = 18$.
:::

**Changer d'écriture.** En développant, $2(x - 1)(x - 4) = 2(x^2 - 5x + 4) = 2x^2 - 10x + 8$. Le coefficient $a = 2$ ne change pas. La courbe coupe l'axe des ordonnées à la hauteur $f(0) = 8$.`
      },
      {
        title: '4. L\'axe de symétrie et le sommet',
        content: r`Deux points de la parabole à la même hauteur sont symétriques.

` + CLE + r`

Sur la courbe de $f(x) = -(x + 1)(x - 3)$, $A$ et $B$ ont la même ordonnée, $M$ et $N$ aussi. Le milieu des abscisses est toujours $1$ : c'est l'axe, en pointillés.

:::propriete
• Si $f(p) = f(q)$ avec $p \neq q$, l'axe a pour équation $x = \dfrac{p + q}{2}$.
• En particulier, l'abscisse du sommet est la moyenne des racines : $\alpha = \dfrac{x_1 + x_2}{2}$. Son ordonnée est $f(\alpha)$.
:::

:::exemple
Ici, $\alpha = \dfrac{-1 + 3}{2} = 1$ et $f(1) = -(1 + 1)(1 - 3) = -2 \times (-2) = 4$. Le sommet est $S(1 ; 4)$. Comme $a < 0$, le maximum de $f$ est $4$.

| $x$ | $-\infty$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f(x)$ | | ↗ | $4$ | ↘ | |
:::

:::demonstration Pourquoi l'axe passe-t-il au milieu des racines ?
1. Soit $\alpha$ ce milieu et $d$ sa distance aux racines : $x_1 = \alpha - d$ et $x_2 = \alpha + d$.
2. On avance de $t$ : $f(\alpha + t) = a(t + d)(t - d) = a(t^2 - d^2)$.
3. On recule de $t$ : $f(\alpha - t) = a(-t + d)(-t - d) = a(t^2 - d^2)$.
4. Les deux images sont égales : la droite $x = \alpha$ est un axe de symétrie.
:::

:::question L'axe a pour équation $x = 5$ et $f(2) = 6$. Quel autre nombre a pour image $6$ ?
On avance de $3$ pour aller à l'axe, puis encore de $3$ : $f(8) = 6$.
:::

Si les racines ne se lisent pas, on cherche deux autres images égales : dans un tableau de valeurs, ou en résolvant $f(x) = c$.`
      },
      {
        title: '5. Le signe de $a(x - x_1)(x - x_2)$',
        content: r`:::exemple Signe de $f(x) = 5(x + 2)(x - 6)$
Le facteur $5$ est positif.

| $x$ | $-\infty$ | | $-2$ | | $6$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x + 2$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 6$ | | $-$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
:::

:::propriete Règle des signes
Avec $x_1 < x_2$, $f(x)$ est du **signe de $a$** à l'**extérieur** des racines, et du signe **contraire** de $a$ **entre** les racines.
:::

Tournée vers le haut, la courbe est sous l'axe entre ses racines.`
      },
      {
        title: '6. Résoudre un problème avec un modèle quadratique',
        content: r`On traduit d'abord la question.

| La question | Ce qu'on cherche |
|---|---|
| Où l'objet touche-t-il le sol ? | une racine |
| Quelle est la valeur au départ ? | $f(0)$ |
| Quel est le maximum ? | l'ordonnée du sommet |
| Où est-il atteint ? | l'abscisse du sommet |
| Quand est-ce positif ? | le signe de $f(x)$ |

:::exemple Le ballon du début : $h(x) = -0{,}2(x + 1)(x - 9)$
• Départ : $h(0) = -0{,}2 \times 1 \times (-9) = 1{,}8$ m.
• Sol : des racines $-1$ et $9$, on garde la distance positive, $9$ m.
• Sommet : $\alpha = \dfrac{-1 + 9}{2} = 4$ et $h(4) = -0{,}2 \times 5 \times (-5) = 5$. Il monte à $5$ m.
:::

:::attention Regarder l'intervalle du problème
Si le sommet est hors de cet intervalle, le maximum est à une **borne**. La fonction $x(10 - x)$ a son sommet en $5$ : sur $\left[7 ; 10\right]$, elle décroît et son maximum est atteint en $7$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer le sommet d\'une parabole donnée sous forme factorisée',
        example: r`Déterminer le sommet de la parabole de $f(x) = 2(x + 2)(x - 8)$, puis les variations de $f$.`,
        steps: [
          r`**Lire les racines.** $-2$ et $8$.`,
          r`**Calculer l'abscisse du sommet.** $\alpha = \dfrac{-2 + 8}{2} = 3$.`,
          r`**Calculer l'ordonnée.** $f(3) = 2 \times 5 \times (-5) = -50$. Le sommet est $\left(3 ; -50\right)$.`,
          r`**Conclure.** $a = 2 > 0$ : $f$ est décroissante sur $\left]-\infty ; 3\right]$, puis croissante sur $\left[3 ; +\infty\right[$. Son minimum est $-50$.`
        ]
      },
      {
        title: 'Méthode : Trouver l\'axe de symétrie de $ax^2 + bx + c$',
        example: r`Déterminer le sommet de la parabole de $f(x) = -x^2 + 14x - 20$.`,
        steps: [
          r`**Résoudre $f(x) = c$.** Ici, $c = -20$. Il reste $-x^2 + 14x = 0$, soit $-x(x - 14) = 0$.`,
          r`**Prendre le milieu.** $x = 0$ et $x = 14$ ont la même image. L'axe a pour équation $x = \dfrac{0 + 14}{2} = 7$.`,
          r`**Calculer l'ordonnée.** $f(7) = -49 + 98 - 20 = 29$. Le sommet est $\left(7 ; 29\right)$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation produit',
        example: r`Résoudre dans $\mathbb{R}$ l'inéquation $-3(x + 1)(x - 8) > 0$.`,
        steps: [
          r`**Lire les racines.** $-1$ et $8$.`,
          r`**Étudier le signe.** $a = -3$ est négatif : l'expression est positive entre les racines.

| $x$ | $-\infty$ | | $-1$ | | $8$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $-3(x + 1)(x - 8)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |`,
          r`**Conclure.** $S = \left]-1 ; 8\right[$. L'inégalité est stricte : les racines sont exclues.`
        ]
      },
      {
        title: 'Méthode : Trouver le coefficient $a$ d\'une parabole',
        example: r`Le jet d'un arroseur part du sol en $x = 0$ et y revient en $x = 12$ (en mètres). Il monte à $1{,}8$ m. Exprimer la hauteur $f(x)$.`,
        steps: [
          r`**Écrire la forme factorisée.** Les racines sont $0$ et $12$ : $f(x) = ax(x - 12)$.`,
          r`**Utiliser un point connu.** Ici, le sommet, d'abscisse $\dfrac{0 + 12}{2} = 6$ : $f(6) = 1{,}8$.`,
          r`**Résoudre.** $a \times 6 \times (-6) = 1{,}8$, donc $a = \dfrac{1{,}8}{-36} = -0{,}05$.`,
          r`**Conclure.** $f(x) = -0{,}05x(x - 12)$. On a bien $a < 0$.`
        ]
      },
      {
        title: 'Méthode : Trouver la valeur qui donne le maximum',
        example: r`Un club vend $60$ maillots à $20$ €. À chaque hausse de $1$ €, il en vend $2$ de moins. Quel prix donne la plus grande recette ?`,
        steps: [
          r`**Écrire la fonction.** Pour une hausse de $x$ euros, la recette (prix × quantité) est $R(x) = (20 + x)(60 - 2x)$.`,
          r`**Trouver les racines.** $-20$ et $30$ annulent les facteurs.`,
          r`**Prendre le milieu.** $\dfrac{-20 + 30}{2} = 5$. Le coefficient de $x^2$ est $-2$ : c'est un maximum.`,
          r`**Répondre à la question.** Le prix est $20 + 5 = 25$ €. La recette est $25 \times 50 = 1\,250$ €.`
        ]
      }
    ],
    traps: [
      r`Calculer $-2x^2$ comme $(-2x)^2$. Le carré passe d'abord : si $x = -3$, on trouve $-2 \times 9 = -18$.`,
      r`Prendre la moitié de l'**écart** entre les racines. Pour $4$ et $10$, le milieu est $\dfrac{4 + 10}{2} = 7$, et non $3$.`,
      r`S'arrêter à l'abscisse du sommet. Le maximum ou le minimum est son **ordonnée**, $f(\alpha)$.`
    ],
    recap: [
      r`$a > 0$ : parabole tournée vers le haut, minimum. $a < 0$ : vers le bas, maximum.`,
      r`Sommet de $ax^2 + c$ : $\left(0 ; c\right)$.`,
      r`Racines de $a(x - x_1)(x - x_2)$ : $x_1$ et $x_2$. Le facteur $(x + 5)$ donne $-5$.`,
      r`Sommet : au **milieu** des racines, $\alpha = \dfrac{x_1 + x_2}{2}$, puis $f(\alpha)$.`,
      r`Signe de $a$ à l'**extérieur** des racines, signe contraire **entre** elles.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
