/**
 * Cours N2 : calcul littéral et développement. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  /** Une formule longue peut passer à la ligne dans une phrase, mais pas au milieu d'une parenthèse : (x + 3)^2 devient {(x + 3)^2}. */
  const tenir = (s) => s.replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, (f) => (f[1] === '$' || f.replace(/[\s$^]/g, '').length < 15 ? f : f.replace(/\([^()]*[a-z][^()]*\)(\^2)?/g, '{$&}')));
  const r = (...a) => tenir(String.raw(...a));
  const { C, fig, rect, L, T, fleche } = window.MathsGenerators.atelierFigures;
  const BLEU = { fond: C.bleu, f: 0.2, w: 1.8 }, ORANGE = { fond: C.orange, f: 0.25, w: 1.8 }, ROUGE = { fond: C.rouge, f: 0.2, w: 1.8 };
  const gros = (x, y, s, c) => T(x, y + 6, s, { t: 18, c });

  // (a + b)(c + d) : la ligne de a en bleu, celle de b en orange
  const RECTANGLE = fig('Rectangle de côtés a + b (vertical) et c + d (horizontal), partagé en quatre. En bleu, la ligne de a : aires ac et ad. En orange, la ligne de b : aires bc et bd.',
    rect(0, 0, 160, 82, BLEU) + rect(160, 0, 90, 82, BLEU) + rect(0, 82, 160, 52, ORANGE) + rect(160, 82, 90, 52, ORANGE)
    + gros(80, 41, 'ac') + gros(205, 41, 'ad') + gros(80, 108, 'bc') + gros(205, 108, 'bd')
    + gros(80, -16, 'c') + gros(205, -16, 'd') + gros(-16, 41, 'a', C.bleu) + gros(-16, 108, 'b', C.orange));

  // (a + b)² : les deux rectangles ab en rouge
  const CARRE = fig('Carré de côté a + b, partagé en quatre : un carré d\'aire a², un carré d\'aire b², et, en rouge, deux rectangles d\'aire ab.',
    rect(0, 0, 118, 118, BLEU) + rect(118, 0, 62, 118, ROUGE) + rect(0, 118, 118, 62, ROUGE) + rect(118, 118, 62, 62, BLEU)
    + gros(59, 59, 'a²') + gros(149, 59, 'ab', C.rouge) + gros(59, 149, 'ab', C.rouge) + gros(149, 149, 'b²')
    + gros(59, -16, 'a') + gros(149, -16, 'b') + gros(-16, 59, 'a') + gros(-16, 149, 'b'));

  // a² - b² : on coupe la partie orange, on la tourne, on la colle à droite
  const DEPLACE = fig('À gauche, un carré de côté a dont on a enlevé, en bas à droite, un carré de côté b, en pointillés. Il reste un rectangle bleu de côtés a et a − b, et dessous un rectangle orange de côtés a − b et b. À droite, le rectangle orange a été tourné et collé à droite du bleu : on obtient un rectangle de côtés a + b et a − b.',
    rect(66, 66, 38, 38, { c: C.gris, w: 1.6, d: '5 4' }) + rect(0, 0, 104, 66, BLEU) + rect(0, 66, 66, 38, ORANGE)
    + T(52, -8, 'a', { t: 16 }) + T(-5, 38, 'a − b', { a: 'end', t: 15 }) + T(-10, 90, 'b', { a: 'end', t: 16 }) + T(33, 121, 'a − b', { t: 15 }) + T(85, 121, 'b', { t: 16 })
    + fleche([109, 33], [131, 33], { c: C.gris })
    + rect(138, 0, 104, 66, BLEU) + rect(242, 0, 38, 66, ORANGE) + T(190, -8, 'a', { t: 16 }) + T(261, -8, 'b', { t: 16 }) + T(209, 84, 'même aire', { t: 14, c: C.gris }) + L(242, 0, 242, 66, { w: 1.4, d: '4 3' }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['N2'] || {};
  window.MATHS_COURSES['N2'] = {
    title: 'N2 : Calcul littéral et développement',
    domain: 'Nombres et Calculs',
    intro: r`Choisir un nombre. Calculer $4$ de plus et $4$ de moins, multiplier ces deux résultats, puis ajouter $16$.
• Avec $10$, on trouve $14 \times 6 + 16 = 100$, le carré de $10$.
• Avec $7$, on trouve $11 \times 3 + 16 = 49$, le carré de $7$.
Obtient-on **toujours** le carré du nombre choisi ?

**La question du chapitre :** comment transformer une expression sans changer sa valeur, et prouver qu'un calcul marche avec **tous** les nombres ?`,
    prerequis: [
      { id: '4N5', pour: 'développer avec un seul facteur devant la parenthèse, réduire' },
      { id: '4N1', pour: 'additionner et multiplier des nombres relatifs' },
      { id: '4P2', pour: 'traduire un programme de calcul par une expression' }
    ],
    objectives: [
      'Réduire une expression, supprimer des parenthèses.',
      'Développer un produit de deux sommes, et un carré.',
      'Utiliser $(a - b)(a + b) = a^2 - b^2$, aussi en calcul mental.',
      'Contrôler un développement en essayant une valeur.',
      'Reconnaître une identité, trouver un contre-exemple.',
      'Démontrer une propriété vraie pour tous les nombres.'
    ],
    keyPoints: [
      {
        title: '1. Réduire, développer, contrôler',
        content: r`:::definition
• **Réduire**, c'est regrouper les termes **de même nature** : les $x^2$ avec les $x^2$, les $x$ avec les $x$, les nombres avec les nombres.
• **Développer**, c'est transformer un produit en somme : $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$.
:::

:::exemple
• $3x^2 + 5x - 7 + 2x^2 - 8x + 4 = 5x^2 - 3x - 3$.
• $-3x(2x - 7) = {-3x \times 2x - 3x \times (-7)} = {-6x^2 + 21x}$.
:::

:::propriete Signe devant une parenthèse
Après un signe $+$, on enlève les parenthèses sans rien changer. Après un signe $-$, on change **tous** les signes : c'est une multiplication par $-1$.
:::

:::exemple
$9x - (4x - 5) + (2x - 1) = {9x - 4x + 5 + 2x - 1} = 7x + 4$.
:::

:::methode Contrôler en essayant une valeur
Pour $x = 1$, l'expression de départ vaut $9 - (-1) + 1 = 11$, et la réponse $7 + 4 = 11$. Deux résultats différents montreraient une erreur.
:::`
      },
      {
        title: '2. La double distributivité',
        content: r`:::idee
L'aire de ce rectangle s'obtient d'un seul coup, ou en additionnant quatre morceaux.
:::

` + RECTANGLE + r`

:::propriete
Chaque terme de la première parenthèse multiplie chaque terme de la seconde :
$$(a + b)(c + d) = ac + ad + bc + bd$$
:::

:::exemple Développer $B = (3x - 2)(x + 5)$
$$\begin{aligned} B &= 3x \times x + 3x \times 5 \\ &\quad - 2 \times x - 2 \times 5 \\ &= 3x^2 + 15x - 2x - 10 \\ &= 3x^2 + 13x - 10 \end{aligned}$$
Le signe $-$ reste attaché au $2$ : c'est $-2$ que l'on multiplie par $x$, puis par $5$.
:::

:::question Que manque-t-il dans $(x + 3)(x + 4) = x^2 + 12$ ?
Deux morceaux du rectangle : $4x$ et $3x$. Pour $x = 1$, on a $4 \times 5 = 20$, et non $13$. Le résultat juste est $x^2 + 7x + 12$.
:::`
      },
      {
        title: '3. Développer un carré',
        content: r`:::idee
Un carré est un **produit** : $(a + b)^2 = (a + b)(a + b)$.
:::

` + CARRE + r`

Le grand carré contient $a^2$, $b^2$ et, en rouge, **deux** rectangles d'aire $ab$.

:::exemple
$$\begin{aligned} & (x + 9)^2 \\ &= (x + 9)(x + 9) \\ &= x^2 + 9x + 9x + 81 \\ &= x^2 + 18x + 81 \end{aligned}$$
$$\begin{aligned} & (5x - 3)^2 \\ &= 25x^2 - 15x - 15x + 9 \\ &= 25x^2 - 30x + 9 \end{aligned}$$
Le dernier terme est positif : $(-3) \times (-3) = 9$.

De tête : $31^2 = (30 + 1)^2 = {900 + 30 + 30 + 1} = 961$.
:::

:::contre-exemple $(a + b)^2$ et $a^2 + b^2$ sont différents
$(3 + 4)^2 = 49$, mais $3^2 + 4^2 = 25$. Il manque les deux rectangles rouges : $3 \times 4 + 3 \times 4 = 24$.
:::

:::remarque Pour aller plus loin
On apprendra par cœur en seconde : $(a + b)^2 = a^2 + 2ab + b^2$ et $(a - b)^2 = a^2 - 2ab + b^2$.
:::`
      },
      {
        title: '4. Le produit $(a - b)(a + b)$',
        content: r`:::propriete À savoir par cœur
Pour tous les nombres $a$ et $b$ :
$$(a - b)(a + b) = a^2 - b^2$$
:::

:::demonstration
$(a - b)(a + b) = a^2 + ab - ab - b^2$. Les termes $ab$ et $-ab$ s'annulent : il reste $a^2 - b^2$.
:::

À gauche, l'aire en couleur est $a^2 - b^2$. On coupe le morceau orange, on le tourne, on le colle à droite :

` + DEPLACE + r`

On obtient un rectangle de côtés $a - b$ et $a + b$.

:::exemple
• $(4x - 3)(4x + 3) = (4x)^2 - 3^2 = 16x^2 - 9$.
• $68 \times 72 = (70 - 2)(70 + 2) = 70^2 - 2^2 = 4\,900 - 4 = 4\,896$.
:::

:::question $(x - 10)^2$ et $(x - 10)(x + 10)$ sont-ils égaux ?
Non. Le premier vaut $x^2 - 20x + 100$, le second $x^2 - 100$.
:::`
      },
      {
        title: '5. Toujours vraie, ou seulement parfois ?',
        content: r`:::definition
• **Identité** : égalité vraie pour **toutes** les valeurs de la lettre. La lettre est une **indéterminée**. Exemple : $2(x + 5) = 2x + 10$.
• **Équation** : égalité dont on cherche les solutions. La lettre est une **inconnue**. Exemple : $2x + 5 = 11$, vraie seulement pour $x = 3$.
• **Contre-exemple** : valeur pour laquelle l'égalité est fausse.
:::

:::exemple $(x + 1)^2 = x^2 + 1$ est-elle une identité ?
• Pour $x = 0$, l'égalité est vraie : $1^2 = 1$ et $0^2 + 1 = 1$.
• Mais $1$ est un contre-exemple : $2^2 = 4$ et $1^2 + 1 = 2$.
Ce n'est pas une identité.
:::

:::propriete
Un seul contre-exemple prouve qu'une égalité n'est **pas toujours** vraie. Des essais réussis ne prouvent pas qu'elle est toujours vraie : il faut un calcul **avec la lettre**.
:::

:::exemple Le calcul du début
Avec le nombre $x$, on obtient $(x + 4)(x - 4) + 16 = {x^2 - 16 + 16} = x^2$. C'est toujours le carré du nombre choisi.
:::`
      },
      {
        title: '6. Prouver une propriété des entiers',
        content: r`:::idee
On ne peut pas essayer tous les entiers. On en prend un **quelconque**, noté $n$.
:::

| En français | Avec $n$ entier |
|:---|:---:|
| deux entiers **consécutifs** (qui se suivent) | $n$ et $n + 1$ |
| un nombre pair | $2n$ |
| un nombre impair | $2n + 1$ |
| un multiple de $7$ | $7n$ |

:::exemple Le produit de deux nombres impairs
$3 \times 7 = 21$ et $5 \times 9 = 45$ sont impairs. Est-ce toujours le cas ?

Deux nombres impairs s'écrivent $2n + 1$ et $2p + 1$, avec $n$ et $p$ entiers. Leur produit est :
$$\begin{gathered} (2n + 1)(2p + 1) \\ = 4np + 2n + 2p + 1 \\ = 2(2np + n + p) + 1 \end{gathered}$$
C'est le double d'un entier, plus $1$ : il est **toujours** impair.
:::

:::question Pourquoi deux lettres, $n$ et $p$ ?
Avec une seule lettre, les deux nombres seraient égaux : on n'aurait rien prouvé pour $3 \times 7$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Développer avec un signe $-$ devant un produit',
        example: r`Développer et réduire $E = (3x - 2)^2 - (2x + 1)(x - 4)$.`,
        steps: [
          r`**Développer chaque produit à part.**
• $(3x - 2)(3x - 2) = 9x^2 - 12x + 4$
• $(2x + 1)(x - 4) = 2x^2 - 7x - 4$`,
          r`**Garder le second entre crochets.** $E = 9x^2 - 12x + 4 - [2x^2 - 7x - 4]$.`,
          r`**Changer tous les signes du crochet, puis réduire.** $E = 9x^2 - 12x + 4 - 2x^2 + 7x + 4 = 7x^2 - 5x + 8$.`,
          r`**Contrôler avec $x = 1$.** Au départ : $1^2 - 3 \times (-3) = 10$. À la fin : $7 - 5 + 8 = 10$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une égalité vraie pour tout nombre $x$',
        example: r`Démontrer que $(x + 3)^2 - (x - 3)^2 = 12x$ pour tout nombre $x$. En déduire $103^2 - 97^2$.`,
        steps: [
          r`**Partir du membre le plus compliqué.** $(x + 3)^2 = x^2 + 6x + 9$ et $(x - 3)^2 = x^2 - 6x + 9$.`,
          r`**Le transformer jusqu'à l'autre membre.** $x^2 + 6x + 9 - [x^2 - 6x + 9] = {x^2 + 6x + 9 - x^2 + 6x - 9} = 12x$.`,
          r`**Conclure.** Le calcul est fait avec la lettre : l'égalité est vraie pour tout $x$.`,
          r`**Utiliser l'égalité.** Avec $x = 100$, on a $103^2 - 97^2 = {12 \times 100} = 1\,200$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux programmes de calcul (type brevet)',
        example: r`**Programme 1** : choisir un nombre, ajouter $5$, élever au carré, soustraire $25$.
**Programme 2** : choisir un nombre, ajouter $10$, multiplier par le nombre choisi.
Donnent-ils toujours le même résultat ?`,
        steps: [
          r`**Essayer avec un nombre.** Avec $2$, on trouve $7^2 - 25 = 24$ et $12 \times 2 = 24$.`,
          r`**Traduire avec une lettre.** $(x + 5)^2 - 25$ et $(x + 10) \times x$, avec des parenthèses.`,
          r`**Développer et réduire.**
• $(x + 5)^2 - 25 = {x^2 + 10x + 25 - 25} = x^2 + 10x$
• $(x + 10) \times x = x^2 + 10x$`,
          r`**Conclure.** Les deux résultats sont égaux pour tout $x$ : la réponse est oui.`
        ]
      },
      {
        title: 'Méthode : Prouver une conjecture sur les entiers',
        example: r`Si on enlève $1$ au carré d'un nombre impair, obtient-on toujours un multiple de $4$ ?`,
        steps: [
          r`**Essayer.** $3^2 - 1 = 8$, $5^2 - 1 = 24$, $7^2 - 1 = 48$. Il semble que oui : c'est une **conjecture**, à prouver.`,
          r`**Écrire l'entier avec une lettre.** Un nombre impair s'écrit $2n + 1$, avec $n$ entier.`,
          r`**Développer et réduire.** $(2n + 1)(2n + 1) - 1 = {4n^2 + 2n + 2n + 1 - 1} = 4n^2 + 4n$.`,
          r`**Faire apparaître le facteur $4$.** $4n^2 + 4n = 4(n^2 + n)$.`,
          r`**Conclure.** $n^2 + n$ est un entier : le résultat est toujours un multiple de $4$.`
        ]
      }
    ],
    traps: [
      r`$(x + 3)^2$ n'est pas $x^2 + 9$ : il manque les deux produits du milieu. $(x + 3)^2 = x^2 + 6x + 9$.`,
      r`$(2x)^2$ n'est pas $2x^2$ : le carré porte aussi sur le $2$. $(2x)^2 = 4x^2$.`,
      r`$5 - (x - 3)$ n'est pas $5 - x - 3$ : le signe $-$ change **tous** les signes. $5 - (x - 3) = 5 - x + 3 = 8 - x$.`
    ],
    recap: [
      r`$k(a + b) = ka + kb$ et $(a + b)(c + d) = ac + ad + bc + bd$.`,
      r`Un carré est un produit : $(a + b)^2 = (a + b)(a + b)$. On n'oublie pas les **deux** produits du milieu.`,
      r`$(a - b)(a + b) = a^2 - b^2$.`,
      r`Un signe $-$ devant une parenthèse ou un crochet change **tous** les signes.`,
      r`Un contre-exemple suffit pour dire « pas toujours vrai ». Pour dire « toujours vrai », on calcule avec la lettre.`,
      r`Avec $n$ entier : $n + 1$ suit $n$, $2n$ est pair, $2n + 1$ est impair, $3n$ est un multiple de $3$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
