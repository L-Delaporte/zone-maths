/**
 * Cours Org3 : fonctions linéaires et affines. Format : README, « Cours ». Contenu original.
 * Fil du chapitre : des T-shirts à 12 € en boutique, ou à 9 € plus 30 € de frais sur Internet.
 * Sur les graphiques : en vert ce qu'on avance, en rouge ce qu'on monte ou descend.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, T, L, fig, repere, fleche } = window.MathsGenerators.atelierFigures;
  const VERT = { c: C.vert, w: 3 }, ROUGE = { c: C.rouge, w: 3 };

  // Escalier de la droite de 2x + 1 : deux marches identiques, à partir de (0 ; 1)
  const ESCALIER = repere({
    x: [-1, 4], y: [-1, 6], pasX: 1, pasY: 1, norme: true, l: 215, courbes: [{ f: (x) => 2 * x + 1 }], points: [[0, 1, '', C.bleu], [1, 3, '', C.bleu], [2, 5, '', C.bleu]],
    plus: ({ X, Y }) => [[0, 1], [1, 3]].map(([x, y]) => L(X(x), Y(y), X(x + 1), Y(y), VERT) + L(X(x + 1), Y(y), X(x + 1), Y(y + 2), ROUGE)
      + T(X(x + 0.62), Y(y) + 15, '+1', { c: C.vert, g: 700, h: 1 }) + T(X(x + 1) + 8, Y(y + 1) + 5, '+2', { c: C.rouge, g: 700, a: 'start', h: 1 })).join('') + T(X(0) - 9, Y(1) - 8, 'b = 1', { c: C.bleu, g: 700, a: 'end', h: 1 }),
    dit: 'Droite de la fonction f(x) = 2x + 1. Elle coupe l\'axe des ordonnées au point (0 ; 1). Un escalier part de ce point : on avance de 1, on monte de 2, on arrive au point (1 ; 3) ; on avance encore de 1, on monte de 2, on arrive au point (2 ; 5).'
  });

  // Les trois allures, selon le signe de a
  const allure = (i, titre, mot, p, q) => {
    const x = 116 * i;
    return fleche([x, 42], [x + 92, 42], { c: C.gris, w: 1.4 }) + fleche([x + 40, 84], [x + 40, 0], { c: C.gris, w: 1.4 }) + L(x + 6, 42 - p, x + 82, 42 - q, { c: C.bleu, w: 3 })
      + T(x + 44, 104, titre, { g: 700 }) + T(x + 44, 122, mot, { t: 13 });
  };
  const ALLURES = fig('Trois petits graphiques. Si a est positif, la droite monte de gauche à droite. Si a est négatif, elle descend. Si a est nul, elle est horizontale.',
    allure(0, 'a > 0', 'elle monte', -18, 32) + allure(1, 'a < 0', 'elle descend', 34, -20) + allure(2, 'a = 0', 'horizontale', 18, 18));

  // Deux tarifs : 12x et 9x + 30, égaux pour 10 T-shirts
  const TARIFS = repere({
    x: [0, 20], y: [0, 240], pasX: 5, pasY: 30, courbes: [{ f: (x) => 12 * x, nom: 'boutique', c: C.bleu }, { f: (x) => 9 * x + 30, nom: 'Internet', c: C.rouge }], points: [[10, 120, '', C.encre]],
    plus: ({ X, Y }) => L(X(10), Y(0), X(10), Y(120), { c: C.encre, w: 1.6, d: '5 4' }) + L(X(0), Y(120), X(10), Y(120), { c: C.encre, w: 1.6, d: '5 4' })
      + T(X(0) - 4, Y(240) - 20, 'prix (en €)', { a: 'start', t: 12, c: C.gris }) + T(X(20) + 8, Y(0) + 33, 'nombre de T-shirts', { a: 'end', t: 12, c: C.gris }),
    dit: 'Prix en euros selon le nombre de T-shirts, de 0 à 20. Droite de la boutique, en bleu : elle part de (0 ; 0) et passe par (20 ; 240). Droite d\'Internet, en rouge : elle part de (0 ; 30) et passe par (20 ; 210). Elles se coupent au point (10 ; 120).'
  });

  // Méthodes : une droite qui descend, puis une droite à tracer
  const LIRE = repere({
    x: [-1, 4], y: [-1, 5], pasX: 1, pasY: 1, norme: true, l: 215, courbes: [{ f: (x) => 4 - 1.5 * x }], points: [[0, 4, '', C.bleu], [2, 1, '', C.bleu]],
    plus: ({ X, Y }) => L(X(0), Y(4), X(2), Y(4), VERT) + L(X(2), Y(4), X(2), Y(1), ROUGE) + T(X(1), Y(4) - 7, '+2', { c: C.vert, g: 700, h: 1 }) + T(X(2) + 8, Y(2.5) + 5, '\u22123', { c: C.rouge, g: 700, a: 'start', h: 1 }),
    dit: 'Droite qui descend. Elle passe par les points (0 ; 4) et (2 ; 1). Du premier au second, on avance de 2 et on descend de 3.'
  });
  const TRACER = repere({
    x: [-2, 7], y: [-1, 6], pasX: 1, pasY: 1, courbes: [{ f: (x) => 0.5 * x + 2 }], points: [[0, 2, 'A', C.bleu], [6, 5, 'B', C.bleu], [4, 4, 'C', C.vert]],
    dit: 'Droite de la fonction f(x) = 0,5x + 2. Elle est tracée avec les points A(0 ; 2) et B(6 ; 5). Le point de contrôle C(4 ; 4) est sur la droite.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['Org3'] || {};
  window.MATHS_COURSES['Org3'] = {
    title: 'Org3 : Fonctions linéaires et affines',
    domain: 'Organisation et Fonctions',
    intro: r`Un club veut des T-shirts à son nom. En boutique, un T-shirt coûte $12$ €. Sur Internet, il coûte $9$ €, plus $30$ € de frais pour toute la commande. Où commander ?

**La question du chapitre :** comment écrire chaque prix avec une formule, le lire sur une droite, et trouver à partir de combien de T-shirts Internet est moins cher ?`,
    prerequis: [
      { id: 'Org1', pour: 'calculer une image ou un antécédent, placer les points d\'une courbe' },
      { id: '4P1', pour: 'reconnaître la proportionnalité, appliquer un pourcentage, partager selon un ratio' },
      { id: 'N4', pour: 'résoudre une équation comme $12x = 9x + 30$' }
    ],
    objectives: [
      'Reconnaître une fonction linéaire, affine ou constante.',
      'Traduire une situation par une fonction : prix, pourcentage, vitesse.',
      'Tracer la droite d\'une fonction affine, ou lire $a$ et $b$ sur une droite.',
      'Retrouver l\'expression d\'une fonction affine avec deux valeurs.',
      'Comparer deux tarifs.'
    ],
    keyPoints: [
      {
        title: '1. Fonction linéaire : la proportionnalité',
        content: r`:::idee
En boutique, deux fois plus de T-shirts coûtent deux fois plus cher.
:::

:::definition
Une fonction **linéaire** multiplie $x$ par un nombre fixe $a$ :
$$f(x) = ax$$
On note aussi $f : x \mapsto ax$. Elle traduit une situation de proportionnalité, de coefficient $a$.
:::

:::exemple En boutique, $f(x) = 12x$
| Nombre de T-shirts $x$ | $5$ | $10$ | $20$ |
|:---:|:---:|:---:|:---:|
| Prix $f(x)$, en € | $60$ | $120$ | $240$ |
:::

:::methode Trouver $a$ avec une seule valeur
On divise l'image par le nombre de départ. Si $f$ est linéaire et $f(4) = 10$, alors $a = \dfrac{10}{4} = 2{,}5$.
:::

:::question La fonction $x \mapsto \dfrac{x}{5}$ est-elle linéaire ?
Oui, c'est $0{,}2x$ : diviser par $5$, c'est multiplier par $0{,}2$. Mais $x^2$ et $\dfrac{5}{x}$ ne s'écrivent pas $ax$.
:::`
      },
      {
        title: '2. Fonction affine : une part fixe en plus',
        content: r`:::idee
Sur Internet, on paie $9$ € par T-shirt, et $30$ € de frais une seule fois : $g(x) = 9x + 30$.
:::

:::definition
Une fonction **affine** multiplie $x$ par un nombre $a$, puis ajoute un nombre $b$ :
$$f(x) = ax + b$$
• $a$ dit de combien $f(x)$ augmente quand $x$ augmente de $1$ : ici, le prix d'un T-shirt.
• $b$ est la valeur de départ, $f(0)$ : ici, les frais.
:::

Deux cas particuliers : si $b = 0$, la fonction est linéaire ; si $a = 0$, elle est **constante**, comme $f(x) = 7$.

:::exemple Trouver $a$ et $b$
• $f(x) = 5 - 2x$ : $a = -2$ et $b = 5$, car $a$ multiplie $x$.
• $f(x) = 3(x + 2)$ : on développe, $f(x) = 3x + 6$, donc $a = 3$ et $b = 6$.
:::

:::question Sur Internet, le prix est-il proportionnel au nombre de T-shirts ?
Non : $g(10) = 120$, mais $g(20) = 210$, et non $240$. Les frais ne se paient qu'une fois.
:::`
      },
      {
        title: '3. Une droite : ce que montrent $a$ et $b$',
        content: r`:::propriete
La représentation graphique d'une fonction affine est une **droite**.
• Elle coupe l'axe des ordonnées au point $(0 ; b)$ : $b$ est l'**ordonnée à l'origine**.
• Quand on avance de $1$, on monte de $a$ : $a$ est le **coefficient directeur**.
:::

Voici la droite de la fonction $f : x \mapsto 2x + 1$.

` + ESCALIER + r`

On part de $(0 ; 1)$, car $b = 1$. À chaque pas de $1$ (en vert), on monte de $2$ (en rouge), car $a = 2$. Les marches sont pareilles : les points sont alignés.

Le signe de $a$ donne l'allure de la droite :

` + ALLURES + r`

Si $f$ est linéaire, $b = 0$ : la droite passe par l'**origine** du repère.

:::question Sur le premier graphique, un élève lit $f(x) = x + 2$. Quelle est son erreur ?
Il a échangé $a$ et $b$. On contrôle avec $f(0)$ : sa formule donne $2$, mais la droite passe par $(0 ; 1)$.
:::

:::remarque Pour aller plus loin
En Seconde, $f$ est dite **croissante** si la droite monte, **décroissante** si elle descend.

Deux droites de même coefficient directeur sont parallèles.
:::`
      },
      {
        title: '4. Retrouver $a$ et $b$ avec deux valeurs',
        content: r`:::idee
Quand $x$ augmente de $4$, $f(x)$ augmente de $4 \times a$. On retrouve donc $a$ par une division.
:::

:::propriete Calculer le coefficient directeur
On divise l'augmentation de $f(x)$ (les ordonnées) par celle de $x$ (les abscisses) :
$$a = \frac{f(x_2) - f(x_1)}{x_2 - x_1} \qquad (x_1 \neq x_2)$$
:::

:::exemple $f$ est affine, $f(2) = 1$ et $f(6) = 13$
• De $2$ à $6$, $x$ augmente de $4$. De $1$ à $13$, $f(x)$ augmente de $12$. Donc $a = \dfrac{12}{4} = 3$.
• $f(x) = 3x + b$ et $f(2) = 1$ : $6 + b = 1$, donc $b = -5$.
• On obtient $f(x) = 3x - 5$. Contrôle : $f(6) = 18 - 5 = 13$.
:::`
      },
      {
        title: '5. Hausse, baisse : une seule multiplication',
        content: r`:::idee
Un prix augmente de $15\,\%$. On paie $100\,\%$ du prix, plus $15\,\%$, soit $115\,\%$ : on multiplie par $1{,}15$.
:::

:::propriete Coefficient multiplicateur $k$
• Hausse de $t\,\%$ : on multiplie par $k = 1 + \dfrac{t}{100}$.
• Baisse de $t\,\%$ : on multiplie par $k = 1 - \dfrac{t}{100}$.
Le nouveau prix est une fonction linéaire de l'ancien : $f(x) = kx$.
:::

:::exemple De $60$ € (valeur initiale $V_i$) à $51$ € (valeur finale $V_f$)
Coefficient multiplicateur :
$$k = \frac{V_f}{V_i} = \frac{51}{60} = 0{,}85$$
**Taux d'évolution** :
$$\frac{V_f - V_i}{V_i} = \frac{51 - 60}{60} = -0{,}15$$
Le prix a baissé de $15\,\%$.
:::

:::methode Retrouver la valeur de départ
On divise par $k$. Après une baisse de $25\,\%$, un casque coûte $45$ € : avant, il coûtait $45 \div 0{,}75 = 60$ €.
:::

:::question Un prix augmente de $20\,\%$, puis baisse de $20\,\%$. Revient-il au départ ?
Non : $1{,}2 \times 0{,}8 = 0{,}96$, il a baissé de $4\,\%$. La baisse porte sur un prix plus élevé.
:::`
      },
      {
        title: '6. Vitesse et ratio : encore des fonctions linéaires',
        content: r`:::exemple Une distance à vitesse constante
À $80$ km/h, on parcourt $80t$ km en $t$ **heures**. En $45$ min, soit $0{,}75$ h, on parcourt $80 \times 0{,}75 = 60$ km.
:::

:::propriete Changer d'unité de vitesse
À $1$ m/s, on parcourt $3\,600$ m en une heure, soit $3{,}6$ km. Donc $x$ m/s, c'est $3{,}6x$ km/h. Dans l'autre sens, on divise par $3{,}6$.
:::

:::definition Ratio
Deux nombres $x$ et $y$ sont dans le **ratio $a : b$** si $\dfrac{x}{a} = \dfrac{y}{b}$. Alors $y = \dfrac{b}{a} \times x$.
:::

:::exemple Partager $600$ € dans le ratio $2 : 3$
Il y a $2 + 3 = 5$ parts de $600 \div 5 = 120$ €, soit $240$ € et $360$ €.
:::`
      },
      {
        title: '7. Comparer deux tarifs sur un même graphique',
        content: r`On trace les deux prix dans le même repère. La droite la plus **basse** montre le tarif le moins cher.

` + TARIFS + r`

:::exemple Où commander les T-shirts ?
• Les droites se coupent au point $(10 ; 120)$ : pour $10$ T-shirts, on paie $120$ € des deux côtés.
• Avant $10$, la droite de la boutique est la plus basse. Après $10$, c'est celle d'Internet.
• Internet est donc moins cher **à partir de $11$ T-shirts**.

Par le calcul : $12x = 9x + 30$ donne $3x = 30$, donc $x = 10$.
:::

:::question Pourquoi Internet devient-il moins cher, malgré les frais ?
Chaque T-shirt y coûte $3$ € de moins. Au dixième, on a récupéré les $30$ € de frais.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Lire le coefficient directeur et l\'ordonnée à l\'origine sur un graphique',
        example: r`Cette droite représente une fonction affine $f$. Trouver $f(x)$.` + LIRE,
        steps: [
          r`**Lire $b$ sur l'axe des ordonnées.** La droite coupe cet axe au point $(0 ; 4)$, donc $b = 4$.`,
          r`**Choisir un autre point facile à lire.** Le point $(2 ; 1)$ est sur un croisement du quadrillage.`,
          r`**Avancer, puis monter ou descendre.** On avance de $2$ et on **descend** de $3$ : $a = \dfrac{-3}{2} = -1{,}5$.`,
          r`**Conclure et contrôler.** $f(x) = -1{,}5x + 4$. On retrouve $f(2) = -3 + 4 = 1$.`
        ]
      },
      {
        title: 'Méthode : Tracer la droite d\'une fonction affine',
        example: r`Tracer la droite de la fonction $f : x \mapsto 0{,}5x + 2$.`,
        steps: [
          r`**Placer l'ordonnée à l'origine.** $f(0) = 2$ : on place $A(0 ; 2)$.`,
          r`**Calculer un deuxième point, assez loin.** On choisit un nombre commode : $f(6) = 3 + 2 = 5$. On place $B(6 ; 5)$.`,
          r`**Tracer la droite à la règle.** Elle continue au-delà de $A$ et de $B$.` + TRACER,
          r`**Contrôler avec un troisième point.** $f(4) = 2 + 2 = 4$ : $C(4 ; 4)$ est bien sur la droite.`
        ]
      },
      {
        title: 'Méthode : Déterminer l\'expression d\'une fonction affine',
        example: r`$f$ est affine, $f(1) = 7$ et $f(4) = 1$. Trouver $f(x)$.`,
        steps: [
          r`**Calculer $a$.** $a = \dfrac{f(4) - f(1)}{4 - 1} = \dfrac{1 - 7}{3}$, soit $\dfrac{-6}{3} = -2$.`,
          r`**Écrire $f(x)$ avec $b$ inconnu.** $f(x) = -2x + b$.`,
          r`**Calculer $b$ avec une des deux valeurs.** $f(1) = 7$ : $-2 + b = 7$, donc $b = 9$.`,
          r`**Conclure et contrôler.** $f(x) = -2x + 9$. On retrouve $f(4) = -8 + 9 = 1$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux tarifs (type brevet)',
        example: r`Piscine. Tarif A : $6$ € l'entrée. Tarif B : $30$ € d'abonnement, puis $3{,}50$ € l'entrée. À partir de combien d'entrées B est-il moins cher ?`,
        steps: [
          r`**Écrire les deux prix.** Pour $x$ entrées : $A(x) = 6x$ et $B(x) = 3{,}5x + 30$.`,
          r`**Chercher l'égalité.** $6x = 3{,}5x + 30$, soit $2{,}5x = 30$, donc $x = 12$.`,
          r`**Tester un nombre plus grand.** $A(20) = 120$ et $B(20) = 100$ : B est devenu moins cher.`,
          r`**Répondre par une phrase.** Les prix sont égaux pour $12$ entrées. B est moins cher à partir de $13$ entrées.`
        ]
      }
    ],
    traps: [
      r`Échanger $a$ et $b$. Dans $f(x) = 5 - 2x$, le coefficient directeur est $-2$ et l'ordonnée à l'origine est $5$.`,
      r`Croire que $f(x) = ax + b$ est toujours proportionnel à $x$. Si $b \neq 0$, doubler $x$ ne double pas $f(x)$.`,
      r`Oublier de diviser. Si on monte de $3$ en avançant de $2$, alors $a = \dfrac{3}{2}$, et non $3$ ni $\dfrac{2}{3}$.`,
      r`Lire $b$ sur le mauvais axe : c'est la hauteur où la droite coupe l'axe **vertical**.`,
      r`Écrire $1{,}5$ pour une hausse de $5\,\%$ : on multiplie par $1{,}05$.`
    ],
    recap: [
      r`**Linéaire** : $f(x) = ax$. Proportionnalité, droite qui passe par l'origine.`,
      r`**Affine** : $f(x) = ax + b$. Droite qui coupe l'axe des ordonnées en $b$.`,
      r`**Coefficient directeur $a$** : on avance de $1$, on monte de $a$. S'il est négatif, la droite descend.`,
      r`**Avec deux valeurs** : $a$ est l'augmentation de $f(x)$ divisée par celle de $x$.`,
      r`**Pourcentage** : hausse de $t\,\%$, on multiplie par $1 + \dfrac{t}{100}$ ; baisse, par $1 - \dfrac{t}{100}$.`,
      r`**Vitesse** : $1$ m/s $= 3{,}6$ km/h.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
