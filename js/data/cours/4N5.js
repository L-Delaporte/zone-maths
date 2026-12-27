/**
 * Cours 4N5 : calcul littéral et équations du premier degré. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, polygone } = window.MathsGenerators.atelierFigures;

  // k(a + b) : une aire calculée de deux façons
  const AIRES = fig('Rectangle de largeur k et de longueur a + b, partagé en deux rectangles. Le premier a pour côtés k et a, et pour aire ka. Le second a pour côtés k et b, et pour aire kb.',
    rect(0, 0, 150, 80, { fond: C.bleu }) + rect(150, 0, 90, 80, { fond: C.orange })
    + T(75, -9, 'a', { c: C.bleu }) + T(195, -9, 'b', { c: C.orange }) + T(-14, 45, 'k') + T(75, 45, 'aire ka') + T(195, 45, 'aire kb')
    + L(0, 92, 240, 92, { c: C.gris, w: 1.5 }) + T(120, 110, 'a + b'));

  // Balance : un plateau = [nombre de boîtes, masse en kg], dessiné à partir de l'abscisse du milieu
  const plateau = (m, y, [n, k]) => {
    let s = L(m - 62, y, m + 62, y, { w: 3 });
    for (let i = 0; i < n; i++) s += rect(m - 13 * n + 26 * i + 1, y - 26, 24, 24, { fond: C.bleu, w: 1.5 }) + T(m - 13 * n + 26 * i + 13, y - 9, 'x');
    if (k) { const b = n ? y - 28 : y - 2; s += polygone([[m - 24, b], [m + 24, b], [m + 18, b - 22], [m - 18, b - 22]], { fond: C.orange, w: 1.5 }) + T(m, b - 6, k + ' kg', { t: 12 }); }
    return s;
  };
  const balance = (y, g, d) => plateau(72, y, g) + plateau(228, y, d) + L(72, y + 8, 228, y + 8, { w: 3 }) + L(72, y, 72, y + 8) + L(228, y, 228, y + 8)
    + polygone([[150, y + 8], [138, y + 26], [162, y + 26]], { fond: C.gris, w: 1.5 });
  const BALANCES = fig('Trois balances en équilibre. Première : à gauche, 3 boîtes de masse x et un poids de 2 kg ; à droite, 1 boîte et un poids de 8 kg. Deuxième, une boîte retirée de chaque côté : 2 boîtes et 2 kg à gauche, 8 kg à droite. Troisième, 2 kg retirés de chaque côté : 2 boîtes à gauche, 6 kg à droite.',
    T(150, 0, '3x + 2 = x + 8') + balance(70, [3, 2], [1, 8]) + T(150, 128, '2x + 2 = 8') + balance(198, [2, 2], [0, 8]) + T(150, 256, '2x = 6') + balance(300, [2, 0], [0, 6]));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4N5'] || {};
  window.MATHS_COURSES['4N5'] = {
    title: '4N5 : Calcul littéral et résolution d\'équations du premier degré',
    domain: 'Nombres et Calculs',
    intro: r`Tour de magie : un spectateur choisit un nombre en secret. Il lui ajoute $2$, multiplie le résultat par $5$, puis enlève le triple du nombre choisi. Il annonce $24$. Aussitôt, le magicien répond : « Le nombre était $7$ ! »

**La question du chapitre :** comment calculer avec un nombre qu'on ne connaît pas encore, puis le retrouver ? On le remplace par une **lettre**, et on apprend à résoudre une **équation**.`,
    prerequis: [
      { id: '5N5', pour: 'écrire et calculer une expression avec une lettre' },
      { id: '4N1', pour: 'trouver le signe d\'un produit ou d\'un quotient' },
      { id: '5N1', pour: 'calculer dans le bon ordre' }
    ],
    objectives: [
      'Traduire une phrase ou un programme de calcul par une expression littérale.',
      'Reconnaître une somme ou un produit.',
      'Développer, factoriser et réduire une expression simple.',
      'Tester une égalité, et dire si elle est toujours vraie.',
      'Prouver une propriété des nombres entiers à l\'aide d\'une lettre.',
      'Résoudre une équation du premier degré et vérifier la solution.',
      'Mettre un problème en équation.'
    ],
    keyPoints: [
      {
        title: '1. Écrire et calculer avec une lettre',
        content: r`:::definition
Une **expression littérale** est un calcul qui contient une ou plusieurs lettres. Chaque lettre remplace un nombre.
• Une **variable** peut prendre différentes valeurs.
• Une **inconnue** est un nombre que l'on cherche.
:::

Le signe $\times$ se sous-entend devant une lettre ou une parenthèse : $5x$ veut dire $5 \times x$, et $x^2$ veut dire $x \times x$.

:::exemple Traduire une phrase
| Phrase | Expression |
|---|---|
| la somme du double de $x$ et de $7$ | $2x + 7$ |
| le double de la somme de $x$ et de $7$ | $2(x + 7)$ |
| le tiers de $x$ | $\dfrac{x}{3}$ |
:::

:::exemple Remplacer la lettre par un nombre
Pour $x = -3$ : $5x - 2 = 5 \times (-3) - 2 = -15 - 2 = -17$.
On met des parenthèses autour d'un nombre négatif.
:::

:::question Pour $x = 4$, que vaut $3x$ ?
$3 \times 4 = 12$, et non $34$ : le signe $\times$ est caché entre $3$ et $x$.
:::`
      },
      {
        title: '2. Somme ou produit ?',
        content: r`:::propriete
C'est la **dernière opération** à effectuer qui donne le nom de l'expression.
:::

:::exemple
| Expression | Dernière opération | Nom |
|---|---|---|
| $4x + 9$ | ajouter $9$ | somme |
| $4(x + 9)$ | multiplier par $4$ | produit |
| $4(x + 9) + 1$ | ajouter $1$ | somme |
| $4x - 9$ | soustraire $9$ | différence |
:::

Une différence est aussi une somme : $4x - 9 = 4x + (-9)$. On ajoute des **termes**, on multiplie des **facteurs**.

:::question $4x + 9$ contient une multiplication : est-ce un produit ?
Non. On calcule d'abord $4 \times x$, puis on ajoute $9$ : la dernière opération est une addition.
:::`
      },
      {
        title: '3. Développer et factoriser',
        content: r`:::idee
On calcule l'aire du même rectangle de deux façons.
:::

` + AIRES + r`

Le grand rectangle a pour aire $k(a + b)$. Les deux petits ont pour aires $ka$ et $kb$. C'est la même surface, donc $k(a + b) = ka + kb$.

La figure montre l'égalité pour des nombres positifs. On admet qu'elle est vraie pour **tous** les nombres.

:::propriete Distributivité
$$\begin{gathered} k(a + b) = ka + kb \\ k(a - b) = ka - kb \end{gathered}$$
**Développer**, c'est transformer un produit en somme. **Factoriser**, c'est transformer une somme en produit.
:::

:::exemple Développer
• $6(2x + 5) = 6 \times 2x + 6 \times 5 = 12x + 30$
• $-3(x - 4) = (-3) \times x - (-3) \times 4 = -3x + 12$
• $x(x + 5) = x \times x + x \times 5 = x^2 + 5x$
:::

:::exemple Factoriser
On cherche un facteur commun aux deux termes, le plus grand possible.
$$10x + 15 = 5 \times 2x + 5 \times 3 = 5(2x + 3)$$
On contrôle en développant : $5(2x + 3) = 10x + 15$.
:::

:::question Pourquoi $6(x + 5)$ ne vaut-il pas $6x + 5$ ?
Le facteur $6$ multiplie les **deux** termes : $6(x + 5) = 6x + 30$.
:::`
      },
      {
        title: '4. Réduire et supprimer des parenthèses',
        content: r`:::definition
**Réduire** une expression, c'est regrouper ses termes de même sorte : les $x^2$ ensemble, les $x$ ensemble, les nombres ensemble.
:::

:::exemple
$$\begin{aligned} A &= 4x^2 + 7x - 9 + x^2 - 10x + 3 \\ &= (4x^2 + x^2) + (7x - 10x) + (-9 + 3) \\ &= 5x^2 - 3x - 6 \end{aligned}$$
On s'arrête là : des $x^2$, des $x$ et des nombres ne se regroupent pas.
:::

:::propriete Parenthèses précédées d'un signe
• Après un signe $+$, on supprime les parenthèses sans rien changer.
• Après un signe $-$, on change le signe de **chaque** terme :
$$\begin{gathered} a - (b + c) = a - b - c \\ a - (b - c) = a - b + c \end{gathered}$$
:::

Pourquoi ? Le signe $-$ devant une parenthèse revient à multiplier par $-1$ : $-(x - 2) = (-1) \times x - (-1) \times 2 = -x + 2$.

:::exemple
$$9x - (4x - 5) = 9x - 4x + 5 = 5x + 5$$
:::

:::question Peut-on réduire $2x + 3$ en $5x$ ?
Non. Pour $x = 10$, $2x + 3 = 23$, mais $5x = 50$. Le nombre $3$ n'est pas « $3$ fois $x$ ».
:::

:::remarque Pour aller plus loin : la double distributivité
En 3e (chapitre N2), on développe un produit de deux sommes :
$$(a + b)(c + d) = ac + ad + bc + bd$$
Par exemple $(x + 4)^2 = (x + 4)(x + 4) = x^2 + 8x + 16$.
:::`
      },
      {
        title: '5. Une égalité est-elle toujours vraie ?',
        content: r`:::methode Tester une égalité
Les **membres** sont les expressions placées de chaque côté du signe $=$. On remplace la lettre par un nombre dans **chaque membre séparément**, puis on compare.
:::

:::exemple
On teste l'égalité $2x + 3 = 5x$.
• Pour $x = 1$ : à gauche $2 \times 1 + 3 = 5$, à droite $5 \times 1 = 5$. L'égalité est vraie.
• Pour $x = 2$ : à gauche $2 \times 2 + 3 = 7$, à droite $5 \times 2 = 10$. L'égalité est fausse.
:::

:::definition Identité
Une **identité** est une égalité vraie pour **toutes** les valeurs de la lettre.
:::

• L'égalité **n'est pas** une identité si une valeur la rend fausse. Cette valeur est un **contre-exemple** : ici, $x = 2$.
• Pour montrer qu'une égalité **est** une identité, on transforme un membre par le calcul jusqu'à obtenir l'autre.

:::exemple Deux programmes de calcul équivalents
On note $x$ le nombre choisi.

Programme A (le tour de magie) : ajouter $2$, multiplier par $5$, enlever le triple du nombre choisi.
$$5(x + 2) - 3x = 5x + 10 - 3x = 2x + 10$$
Programme B : ajouter $5$, puis multiplier par $2$.
$$2(x + 5) = 2x + 10$$
Ils donnent toujours le même résultat : ils sont **équivalents**. Le magicien retire $10$, puis prend la moitié : $24 - 10 = 14$ et $14 \div 2 = 7$.
:::

:::question Une égalité est vraie pour trois valeurs. Est-ce une identité ?
Des essais ne permettent pas de le dire. Il faut un calcul avec la lettre.
:::`
      },
      {
        title: '6. Prouver avec une lettre',
        content: r`:::idee
$3 + 4 = 7$, $8 + 9 = 17$, $20 + 21 = 41$ : la somme de deux entiers consécutifs est-elle toujours impaire ?
:::

Des entiers **consécutifs** se suivent, comme $8$ et $9$. Des essais donnent une **conjecture**, une idée à prouver. Une lettre traite tous les cas à la fois.

:::methode Traduire avec un entier $n$
| Nombre | Écriture |
|---|---|
| l'entier qui suit $n$ | $n + 1$ |
| un nombre pair | $2n$ |
| un nombre impair | $2n + 1$ |
| un multiple de $5$ | $5n$ |
:::

:::exemple
Deux entiers consécutifs s'écrivent $n$ et $n + 1$. Leur somme est $n + (n + 1) = 2n + 1$ : c'est toujours un nombre impair. La conjecture est **prouvée**.
:::

:::question Comment montrer qu'un résultat est toujours un multiple de $5$ ?
On le factorise par $5$. Par exemple $5n + 10 = 5(n + 2)$, et $n + 2$ est un entier : c'est bien un multiple de $5$.
:::`
      },
      {
        title: '7. Résoudre une équation',
        content: r`:::definition
Une **équation** est une égalité qui contient une inconnue. Une **solution** est une valeur de l'inconnue qui rend l'égalité vraie. **Résoudre** l'équation, c'est trouver toutes ses solutions.
:::

:::idee
Une équation ressemble à une balance en équilibre. Si on retire la même chose des deux côtés, elle reste en équilibre.
:::

Toutes les boîtes ont la même masse, $x$ kg. Combien pèse une boîte ?

` + BALANCES + r`

On retire une boîte de chaque côté, puis $2$ kg de chaque côté. Il reste deux boîtes pour $6$ kg : une boîte pèse $3$ kg, donc $x = 3$.

:::propriete Les opérations permises
Une équation garde les mêmes solutions quand on fait la **même opération sur les deux membres** :
• ajouter ou soustraire un même nombre, ou un même terme en $x$ ;
• multiplier ou diviser par un même nombre **non nul**.
:::

:::exemple Avec un nombre négatif
$$\begin{aligned} 4x + 11 &= 3 \\ 4x &= 3 - 11 = -8 \\ x &= \frac{-8}{4} = -2 \end{aligned}$$
Vérification : $4 \times (-2) + 11 = 3$.
:::

:::question Dans $4x + 11 = 3$, pourquoi ne pas écrire $4x = 3 + 11$ ?
À gauche, on **soustrait** $11$ pour faire disparaître $+ 11$. On fait la même chose à droite : $3 - 11$.
:::`
      },
      {
        title: '8. Par quoi commencer ?',
        content: r`:::methode
| Équation | Premier geste sur les deux membres |
|---|---|
| $5x - 8 = 12$ | ajouter $8$ |
| $\dfrac{x}{4} + 3 = 5$ | soustraire $3$ |
| $\dfrac{3x - 1}{4} = 5$ | multiplier par $4$ |
| $9x + 2 = 4x + 7$ | soustraire $4x$ |
| $3(x + 2) = x + 10$ | développer à gauche d'abord |
:::

:::exemple Une solution qui n'est pas entière
$6x + 1 = 5$ donne $6x = 4$, donc $x = \dfrac{4}{6} = \dfrac{2}{3}$. On garde la fraction : $0{,}67$ ne serait qu'une valeur approchée.
:::

:::exemple Deux quotients égaux
$\dfrac{x + 1}{2} = \dfrac{x + 6}{3}$ : les produits en croix sont égaux.
$$\begin{aligned} 3(x + 1) &= 2(x + 6) \\ 3x + 3 &= 2x + 12 \\ x &= 9 \end{aligned}$$
Vérification : $\dfrac{9 + 1}{2} = 5$ et $\dfrac{9 + 6}{3} = 5$.
:::

:::attention Quand les $x$ disparaissent
• $5x + 1 = 5x + 4$ donne $1 = 4$, ce qui est faux : l'équation n'a **aucune solution**.
• $2(x + 4) = 2x + 8$ donne $8 = 8$, toujours vrai : tous les nombres sont solutions, c'est une identité.
• Mais $5x = 0$ a une solution : $x = 0 \div 5 = 0$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre une équation du type $ax + b = cx + d$',
        example: r`Résoudre $8x - 5 = 3x + 20$.`,
        steps: [
          r`**Regrouper les $x$ d'un côté.** On soustrait $3x$ aux deux membres : $5x - 5 = 20$.`,
          r`**Regrouper les nombres de l'autre.** On ajoute $5$ aux deux membres : $5x = 25$.`,
          r`**Diviser par le nombre placé devant $x$.** On divise les deux membres par $5$ : $x = 5$.`,
          r`**Vérifier dans l'équation de départ.** À gauche : $8 \times 5 - 5 = 35$. À droite : $3 \times 5 + 20 = 35$. La solution est $5$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation avec des parenthèses',
        example: r`Résoudre $4(x + 3) - (x - 6) = 9$.`,
        steps: [
          r`**Développer et supprimer les parenthèses.** $4x + 12 - x + 6 = 9$ : le signe $-$ change les deux signes de $(x - 6)$.`,
          r`**Réduire chaque membre.** $3x + 18 = 9$.`,
          r`**Isoler $x$.** On soustrait $18$ : $3x = -9$. On divise par $3$ : $x = -3$.`,
          r`**Vérifier.** $-3 + 3 = 0$ et $-3 - 6 = -9$, puis $4 \times 0 - (-9) = 9$. La solution est $-3$.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une égalité est, ou n\'est pas, une identité',
        example: r`Les égalités $4(x + 2) = 4x + 2$ et $6(x - 1) + 3x = 9x - 6$ sont-elles des identités ?`,
        steps: [
          r`**Tester une valeur simple.** Première égalité, avec $x = 0$ : à gauche $4 \times 2 = 8$, à droite $2$. C'est un contre-exemple : ce n'est **pas** une identité.`,
          r`**Transformer un membre.** Seconde égalité : $6(x - 1) + 3x = 6x - 6 + 3x = 9x - 6$.`,
          r`**Conclure.** On obtient le membre de droite, quelle que soit la valeur de $x$ : la seconde égalité est une identité.`
        ]
      },
      {
        title: 'Méthode : Mettre un problème en équation',
        example: r`On coupe une corde de $53$ m en trois morceaux. Le deuxième mesure $5$ m de plus que le premier. Le troisième est deux fois plus long que le premier. Combien mesure chaque morceau ?`,
        steps: [
          r`**Choisir l'inconnue.** On note $x$ la longueur du premier morceau, en mètres.`,
          r`**Exprimer le reste avec $x$.** Le deuxième mesure $x + 5$ et le troisième $2x$.`,
          r`**Écrire l'équation.** $x + (x + 5) + 2x = 53$, soit $4x + 5 = 53$.`,
          r`**Résoudre.** $4x = 48$, donc $x = 12$.`,
          r`**Vérifier et répondre.** $12 + 17 + 24 = 53$. Les morceaux mesurent $12$ m, $17$ m et $24$ m.`
        ]
      },
      {
        title: 'Méthode : Développer et réduire avec la double distributivité (pour aller plus loin)',
        example: r`Développer et réduire $E = (3x + 2)(x - 5)$.`,
        steps: [
          r`**Multiplier chaque terme par chaque terme.** $E = 3x \times x - 3x \times 5 + 2 \times x - 2 \times 5$.`,
          r`**Calculer les quatre produits.** $E = 3x^2 - 15x + 2x - 10$.`,
          r`**Réduire.** $E = 3x^2 - 13x - 10$.`,
          r`**Contrôler avec $x = 1$.** Départ : $5 \times (-4) = -20$. Arrivée : $3 - 13 - 10 = -20$.`
        ]
      }
    ],
    traps: [
      r`$2x + 3$ ne se réduit pas : ce n'est pas $5x$. Seuls des termes de même sorte se regroupent.`,
      r`Le signe $-$ change **tous** les signes de la parenthèse : $7 - (x - 2) = 7 - x + 2$, et non $7 - x - 2$.`,
      r`Le facteur multiplie **tous** les termes : $3(x + 6) = 3x + 18$, et non $3x + 6$.`,
      r`Dans $x + 9 = 4$, on **soustrait** $9$ aux deux membres : $x = 4 - 9$, et non $4 + 9$.`,
      r`Dans $5x = 20$, on **divise** par $5$ : $x = 4$, et non $20 - 5 = 15$.`
    ],
    recap: [
      r`**Somme ou produit** : la dernière opération à effectuer donne la réponse.`,
      r`**Développer** : $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$. **Factoriser** : le chemin inverse.`,
      r`Un signe $-$ devant une parenthèse change le signe de **chaque** terme.`,
      r`**Réduire** : les $x^2$ ensemble, les $x$ ensemble, les nombres ensemble.`,
      r`**Identité** : vraie pour toutes les valeurs. Un seul contre-exemple prouve qu'une égalité n'en est pas une.`,
      r`**Résoudre** : faire la même opération sur les deux membres, jusqu'à $x = \ldots$, puis vérifier.`,
      r`**Problème** : choisir l'inconnue, écrire l'équation, résoudre, vérifier, répondre.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
