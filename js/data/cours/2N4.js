/**
 * Cours 2N4 : équations, inéquations du premier degré, tableaux de signes. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, L, T, repere } = window.MathsGenerators.atelierFigures;

  /** Une droite : partie positive en bleu, partie négative en rouge, zéro marqué */
  const droite = (f, zero, monte, y, dit) => repere({
    x: [-1, 5], y, pasX: 1, pasY: 1, l: 230,
    courbes: [{ f, de: -1, a: zero, c: monte ? C.rouge : C.bleu }, { f, de: zero, a: 5, c: monte ? C.bleu : C.rouge }],
    points: [[zero, 0, '', C.encre]],
    plus: ({ X, Y }) => T(X(monte ? 4.4 : 0.55), Y(monte ? 1.1 : 2.4), '+', { t: 24, g: 700, c: C.bleu, h: 1 }) + T(X(monte ? 0.6 : 3.2), Y(-2.5), '−', { t: 24, g: 700, c: C.rouge, h: 1 }),
    dit
  });
  const MONTE = droite((x) => x - 2, 2, true, [-3, 3], 'Droite d\'équation y = x − 2. Elle monte et coupe l\'axe des abscisses en 2. Avant 2, elle est sous l\'axe (signe moins, en rouge). Après 2, elle est au-dessus (signe plus, en bleu).');
  const DESCEND = droite((x) => -x + 2, 2, false, [-3, 3], 'Droite d\'équation y = −x + 2. Elle descend et coupe l\'axe des abscisses en 2. Avant 2, elle est au-dessus de l\'axe (signe plus, en bleu). Après 2, elle est en dessous (signe moins, en rouge).');

  // Produit (x + 1)(3 − x) : deux droites, trois zones
  const PRODUIT = repere({
    x: [-4, 6], y: [-4, 5], pasX: 1, pasY: 1, l: 280,
    courbes: [{ f: (x) => x + 1, nom: 'x + 1' }, { f: (x) => 3 - x, nom: '3 − x', c: C.orange }],
    points: [[-1, 0, '', C.encre], [3, 0, '', C.encre]],
    plus: ({ X, Y }) => [-1, 3].map((x) => L(X(x), Y(-4), X(x), Y(5), { c: C.gris, d: '5 4' })).join('') + [[-2.6, '−'], [1, '+'], [4.6, '−']].map(([x, s]) => T(X(x), Y(-4) + 24, s, { t: 24, g: 700 })).join(''),
    dit: 'Deux droites : y = x + 1 monte et coupe l\'axe des abscisses en −1 ; y = 3 − x descend et le coupe en 3. Des pointillés verticaux en −1 et en 3 découpent trois zones. Sous le dessin, le signe du produit dans chaque zone : moins, plus, moins.'
  });

  // Deux tarifs : 14n et 45 + 9n
  const TARIFS = repere({
    x: [0, 14], y: [0, 200], pasX: 2, pasY: 40, l: 270,
    courbes: [{ f: (x) => 14 * x, nom: 'sans carte' }, { f: (x) => 45 + 9 * x, nom: 'avec carte', c: C.rouge }],
    points: [[9, 126, '', C.encre]],
    plus: ({ X, Y }) => L(X(9), Y(0), X(9), Y(126), { c: C.gris, d: '5 4' }),
    dit: 'Prix en euros selon le nombre de séances, de 0 à 14. Sans carte : une droite qui part de 0. Avec la carte : une droite qui part de 45 et monte moins vite. Elles se coupent pour 9 séances, à 126 euros. Ensuite, la droite du prix avec carte est en dessous.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2N4'] || {};
  window.MATHS_COURSES['2N4'] = {
    title: '2N4 : Équations, inéquations du premier degré et tableaux de signes',
    domain: 'Nombres et Calculs',
    intro: r`Un atelier de poterie propose deux tarifs : $14$ € la séance, ou une carte à $45$ € puis $9$ € la séance. À partir de combien de séances la carte est-elle intéressante ?

**La question du chapitre :** pour quelles valeurs de $x$ une expression est-elle nulle, positive ou négative ?`,
    prerequis: [
      { id: 'N4', pour: 'résoudre une équation du premier degré' },
      { id: '2N2', pour: 'développer et factoriser' },
      { id: '2N3', pour: 'intervalles, réunion, règles sur les inégalités' }
    ],
    objectives: [
      'Résoudre une équation du premier degré ou $x^2 = a$.',
      'Résoudre une équation produit nul ou une équation quotient.',
      'Isoler une variable dans une formule.',
      'Résoudre une inéquation du premier degré.',
      'Étudier le signe de $ax + b$.',
      'Dresser le tableau de signes d\'un produit ou d\'un quotient.',
      'Résoudre un problème par une équation ou une inéquation.'
    ],
    keyPoints: [
      {
        title: '1. Équation du premier degré',
        content: r`:::propriete
Une équation garde les **mêmes solutions** quand on ajoute un même nombre aux deux membres, ou quand on les multiplie ou divise par un même nombre **non nul**. On écrit alors $\iff$ (« équivaut à »).
:::

:::exemple
$$\begin{aligned} 7x - 4 = 3x + 10 &\iff 4x = 14 \\ &\iff x = 3{,}5 \end{aligned}$$
Contrôle : $7 \times 3{,}5 - 4 = 20{,}5$ et $3 \times 3{,}5 + 10 = 20{,}5$. Donc $S = \{3{,}5\}$.
:::

:::question Que dire de $3x + 1 = 3x + 5$ ?
On obtient $1 = 5$, qui est faux. Aucune solution : $S = \varnothing$.
:::`
      },
      {
        title: '2. Un produit nul',
        content: r`:::theoreme Produit nul
Un produit est nul si et seulement si **l'un au moins** de ses facteurs est nul :
$$A \times B = 0 \iff A = 0 \ \text{ ou } \ B = 0$$
:::

:::demonstration
1. Si $A = 0$ ou $B = 0$, le produit est nul.
2. Réciproquement, supposons $A \times B = 0$. Si $A = 0$, c'est fini.
3. Si $A \neq 0$, on divise par $A$, et $B = 0$.
:::

:::exemple
$(x + 4)(2x - 3) = 0 \iff x + 4 = 0$ ou $2x - 3 = 0$. Donc $S = \{-4\ ;\ 1{,}5\}$.
:::

:::attention Ne pas diviser par une expression qui peut être nulle
Diviser $x^2 = 12x$ par $x$ fait perdre la solution $0$. On factorise : $x^2 - 12x = 0 \iff x(x - 12) = 0 \iff x = 0$ ou $x = 12$.
:::

:::propriete L'équation $x^2 = a$
• Si $a > 0$ : deux solutions, $-\sqrt{a}$ et $\sqrt{a}$, car $x^2 - a = (x + \sqrt{a})(x - \sqrt{a})$.
• Si $a = 0$ : une solution, $0$.
• Si $a < 0$ : aucune, un carré n'est jamais négatif.
:::`
      },
      {
        title: '3. Un quotient et sa valeur interdite',
        content: r`:::definition Valeur interdite
Une **valeur interdite** est une valeur de $x$ qui annule le dénominateur : le quotient n'y existe pas.
:::

:::propriete
$$\begin{aligned} \frac{A}{B} = 0 &\iff A = 0 \ \text{ et } \ B \neq 0 \\ \frac{A}{B} = k &\iff A = kB \ \text{ et } \ B \neq 0 \end{aligned}$$
:::

:::exemple Résoudre $\dfrac{5x - 2}{x + 1} = 3$
Valeur interdite : $-1$. Pour $x \neq -1$ :
$$\begin{aligned} 5x - 2 = 3(x + 1) &\iff 2x = 5 \\ &\iff x = 2{,}5 \end{aligned}$$
$2{,}5$ n'est pas interdit : $S = \{2{,}5\}$.

Pour $x \neq 0$ : $\dfrac{12}{x} = 5 \iff 12 = 5x \iff x = 2{,}4$.
:::

:::question Résoudre $\dfrac{x^2 - 9}{x - 3} = 0$.
Le numérateur s'annule en $-3$ et en $3$, mais $3$ est interdit : $S = \{-3\}$.
:::`
      },
      {
        title: '4. Isoler une variable dans une formule',
        content: r`:::idee
On résout une équation dont l'inconnue est la lettre cherchée. Les autres lettres sont traitées comme des nombres connus.
:::

| Formule | On isole | Résultat |
|---|---|---|
| $U = RI$ | $I$ | $I = \dfrac{U}{R}$ |
| $d = vt$ | $t$ | $t = \dfrac{d}{v}$ |
| $V = \pi r^2 h$ | $h$ | $h = \dfrac{V}{\pi r^2}$ |
| $S = \pi r^2$ | $r$ | $r = \sqrt{\dfrac{S}{\pi}}$ |
| $E = \dfrac{1}{2}mv^2$ | $v$ | $v = \sqrt{\dfrac{2E}{m}}$ |
| $3x + 4y = 8$ | $y$ | $y = 2 - 0{,}75x$ |

On ne divise que par un nombre non nul. Un rayon, une vitesse sont positifs : on garde une seule racine carrée.

:::exemple
Un trajet de $210$ km à $90$ km/h dure $t = \dfrac{210}{90} = \dfrac{7}{3}$ h, soit $2$ h $20$ min.
:::`
      },
      {
        title: '5. Inéquation du premier degré',
        content: r`:::propriete
• Ajouter un même nombre aux deux membres conserve le sens de l'inégalité.
• Multiplier ou diviser par un nombre **strictement positif** le conserve.
• Multiplier ou diviser par un nombre **strictement négatif** le change.
:::

:::exemple
$$\begin{aligned} 5 - 4x \geqslant 11 &\iff -4x \geqslant 6 \\ &\iff x \leqslant -1{,}5 \end{aligned}$$
On a divisé par $-4$. Donc $S = \left]-\infty ; -1{,}5\right]$. Le plus grand entier solution est $-2$.
:::

:::question Pourquoi le sens change-t-il ?
$2 < 5$, mais $-2 > -5$ : prendre les opposés inverse l'ordre.
:::`
      },
      {
        title: '6. Le signe de $ax + b$',
        content: r`:::idee
Le signe de $ax + b$ se lit sur une droite : $+$ quand elle est au-dessus de l'axe des abscisses, $-$ quand elle est en dessous.
:::

La droite $y = x - 2$ monte : $-$ puis $+$.

` + MONTE + r`

La droite $y = -x + 2$ descend : $+$ puis $-$.

` + DESCEND + r`

:::propriete Avec $a \neq 0$
$ax + b$ s'annule en $-\dfrac{b}{a}$. Après cette valeur, il a le **signe de $a$** ; avant, le signe contraire.
:::

:::demonstration
$ax + b > 0 \iff ax > -b$. On divise par $a$.
• Si $a > 0$, on obtient $x > -\dfrac{b}{a}$.
• Si $a < 0$, le sens change, et $x < -\dfrac{b}{a}$.
:::

:::exemple Signe de $-3x + 12$
$-3x + 12 = 0 \iff x = 4$, et $a = -3$ est négatif : le signe $-$ est à droite.

| $x$ | $-\infty$ | | $4$ | | $+\infty$ |
|---|---|---|---|---|---|
| $-3x + 12$ | | $+$ | $0$ | $-$ | |
:::

:::question $-3x + 12$ commence par un signe $-$ : est-il toujours négatif ?
Non. Pour $x = 0$, il vaut $12$. Le signe de $a$ est le signe **après** le zéro.
:::`
      },
      {
        title: '7. Le signe d\'un produit',
        content: r`:::propriete Règle des signes
Un produit de facteurs non nuls est positif si le nombre de facteurs négatifs est **pair**, négatif s'il est **impair**.
:::

Pour $(x + 1)(3 - x)$, on regarde les deux droites dans chaque zone :

` + PRODUIT + r`

Au milieu, les deux facteurs sont positifs ; de chaque côté, un seul est négatif. Le **tableau de signes** écrit la même chose, une ligne par facteur :

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x + 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| $3 - x$ | | $+$ | | $+$ | $0$ | $-$ | |
| produit | | $-$ | $0$ | $+$ | $0$ | $-$ | |

:::exemple Lire les solutions
• $(x + 1)(3 - x) > 0$ donne $S = \left]-1 ; 3\right[$.
• $(x + 1)(3 - x) \leqslant 0$ donne $S = \left]-\infty ; -1\right] \cup \left[3 ; +\infty\right[$. Les zéros sont compris.
:::

:::question Quel est le signe de $(x - 4)^2$ ?
Un carré est toujours positif ou nul. Donc $(x - 4)^2 < 0$ n'a aucune solution, et $(x - 4)^2 > 0$ est vrai sauf pour $4$.
:::`
      },
      {
        title: '8. Le signe d\'un quotient',
        content: r`Même règle des signes, avec une **double barre** sous la valeur interdite.

:::exemple Signe de $\dfrac{x + 1}{3 - x}$

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x + 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| $3 - x$ | | $+$ | | $+$ | $0$ | $-$ | |
| quotient | | $-$ | $0$ | $+$ | $\Vert$ | $-$ | |

$\dfrac{x + 1}{3 - x} \geqslant 0$ donne $S = \left[-1 ; 3\right[$. Le zéro $-1$ est compris, la valeur interdite $3$ jamais. Cet intervalle contient $4$ entiers, de $-1$ à $2$.
:::

:::attention
On ne multiplie pas une inéquation par $3 - x$ sans connaître son signe : le sens peut changer. On compare à $0$.
:::`
      },
      {
        title: '9. Résoudre un problème',
        content: r`:::methode Quatre étapes
1. Choisir l'inconnue ; dire ce qu'elle représente et ses valeurs possibles.
2. Traduire l'énoncé par une équation ou une inéquation.
3. Résoudre.
4. Vérifier avec l'énoncé, puis répondre par une phrase.
:::

:::exemple Une équation
Un rectangle a $5$ cm de plus en longueur qu'en largeur, et un périmètre de $38$ cm. Avec $\ell$ la largeur : $2(\ell + \ell + 5) = 38 \iff 4\ell = 28 \iff \ell = 7$. Il mesure $7$ cm sur $12$ cm.
:::

:::exemple Une inéquation : la poterie
Soit $n$ le nombre de séances. On paie $14n$ euros sans carte, et $45 + 9n$ avec la carte.
$$\begin{aligned} 45 + 9n < 14n &\iff 45 < 5n \\ &\iff n > 9 \end{aligned}$$
La carte est plus avantageuse à partir de $10$ séances.
:::

` + TARIFS + r`

Séances en abscisse, prix en ordonnée. Les prix sont égaux pour $9$ séances ; ensuite, la droite « avec carte » passe en dessous.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Se ramener à une équation produit nul',
        example: r`Résoudre $(x + 2)(3x - 1) = (x + 2)(x + 5)$.`,
        steps: [
          r`**Tout passer dans un membre.** $(x + 2)(3x - 1) - (x + 2)(x + 5) = 0$. On ne divise pas par $x + 2$, qui peut être nul.`,
          r`**Factoriser.** $(x + 2)\left[(3x - 1) - (x + 5)\right] = 0$, soit $(x + 2)(2x - 6) = 0$.`,
          r`**Annuler chaque facteur.** $x + 2 = 0$ ou $2x - 6 = 0$, donc $x = -2$ ou $x = 3$.`,
          r`**Contrôler et conclure.** Pour $x = 3$, les deux membres valent $40$ ; pour $x = -2$, ils valent $0$. $S = \{-2\ ;\ 3\}$.`
        ]
      },
      {
        title: 'Méthode : Isoler une variable dans une formule',
        example: r`L'aire latérale d'un cylindre est $A = 2\pi r h$. Exprimer $h$, puis le calculer pour $A = 100$ cm² et $r = 2$ cm.`,
        steps: [
          r`**Repérer la variable.** $h$ est multipliée par $2\pi r$.`,
          r`**Faire l'opération contraire.** On divise par $2\pi r$, non nul car $r > 0$ : $h = \dfrac{A}{2\pi r}$.`,
          r`**Remplacer à la fin.** $h = \dfrac{100}{4\pi} = \dfrac{25}{\pi} \approx 8{,}0$ cm.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation produit avec un tableau de signes',
        example: r`Résoudre $(x + 3)(4 - 2x) < 0$.`,
        steps: [
          r`**Chercher les zéros.** $x + 3 = 0 \iff x = -3$ et $4 - 2x = 0 \iff x = 2$.`,
          r`**Dresser le tableau.** Après le zéro, chaque facteur a le signe du coefficient de $x$ : $+$ pour $x + 3$, $-$ pour $4 - 2x$.

| $x$ | $-\infty$ | | $-3$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x + 3$ | | $-$ | $0$ | $+$ | | $+$ | |
| $4 - 2x$ | | $+$ | | $+$ | $0$ | $-$ | |
| produit | | $-$ | $0$ | $+$ | $0$ | $-$ | |`,
          r`**Lire les solutions.** L'inégalité est stricte, les zéros sont exclus : $S = \left]-\infty ; -3\right[ \cup \left]2 ; +\infty\right[$.`,
          r`**Contrôler.** Pour $x = 3$, on a $6 \times (-2) = -12 < 0$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation quotient',
        example: r`Résoudre $\dfrac{x + 1}{x - 2} \leqslant 2$.`,
        steps: [
          r`**Chercher la valeur interdite.** $x - 2 = 0 \iff x = 2$.`,
          r`**Comparer à $0$.** Si le second membre n'est pas $0$, on soustrait et on réduit au même dénominateur :
$$\begin{aligned} \frac{x + 1}{x - 2} - 2 &= \frac{x + 1 - 2(x - 2)}{x - 2} \\ &= \frac{-x + 5}{x - 2} \end{aligned}$$`,
          r`**Dresser le tableau.** On résout $\dfrac{-x + 5}{x - 2} \leqslant 0$.

| $x$ | $-\infty$ | | $2$ | | $5$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $-x + 5$ | | $+$ | | $+$ | $0$ | $-$ | |
| $x - 2$ | | $-$ | $0$ | $+$ | | $+$ | |
| quotient | | $-$ | $\Vert$ | $+$ | $0$ | $-$ | |`,
          r`**Conclure.** $5$ est compris, $2$ est exclu : $S = \left]-\infty ; 2\right[ \cup \left[5 ; +\infty\right[$.`
        ]
      }
    ],
    traps: [
      r`Diviser par $x$, ou par une parenthèse, peut faire perdre une solution. On factorise.`,
      r`Un produit égal à $5$ ne se découpe pas : la règle ne marche qu'avec $0$.`,
      r`$-2x > 8$ donne $x < -4$ : en divisant par $-2$, on change le sens.`,
      r`Une valeur interdite n'est jamais solution, même avec $\leqslant$ ou $\geqslant$ : le crochet y est ouvert.`,
      r`$\dfrac{x + 1}{x - 2} \leqslant 2$ ne donne pas $x + 1 \leqslant 2(x - 2)$ : le signe de $x - 2$ n'est pas connu.`
    ],
    recap: [
      r`**Produit nul** : $AB = 0 \iff A = 0$ ou $B = 0$.`,
      r`**Quotient** : on cherche d'abord la valeur interdite, qui annule le dénominateur.`,
      r`**Inéquation** : le sens change si on multiplie ou divise par un nombre strictement négatif.`,
      r`**Signe de $ax + b$** : après le zéro $-\dfrac{b}{a}$, c'est le signe de $a$.`,
      r`**Tableau de signes** : une ligne par facteur, la règle des signes dans chaque colonne, $\Vert$ sous une valeur interdite.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
