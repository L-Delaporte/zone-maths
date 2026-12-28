/**
 * Cours 2N2 : calcul littéral, identités remarquables et factorisation. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T } = window.MathsGenerators.atelierFigures;
  const G = { g: 700 };

  // (a + b)² : un carré de côté a + b découpé en quatre
  const CARRE = fig('Carré de côté a + b, découpé en quatre morceaux : un grand carré d\'aire a², un petit carré d\'aire b², et deux rectangles d\'aire ab chacun.',
    rect(0, 0, 130, 130, { fond: C.bleu, f: 0.2 }) + rect(130, 0, 65, 130, { fond: C.orange, f: 0.25 }) + rect(0, 130, 130, 65, { fond: C.orange, f: 0.25 }) + rect(130, 130, 65, 65, { fond: C.vert, f: 0.25 })
    + T(65, 71, 'a²', { t: 19, ...G }) + T(162, 71, 'ab', { t: 19, ...G }) + T(65, 168, 'ab', { t: 19, ...G }) + T(162, 168, 'b²', { t: 19, ...G })
    + T(65, -9, 'a') + T(162, -9, 'b') + T(-13, 70, 'a') + T(-13, 167, 'b'));

  // a² - b² : le carré évidé devient un rectangle
  const EVIDE = fig('À gauche, un carré de côté a dont on a retiré, dans un coin, un carré de côté b. Un trait horizontal partage la partie restante en un rectangle de longueur a et de hauteur a − b, et un rectangle de longueur a − b et de hauteur b. À droite, les deux morceaux sont recollés : ils forment un rectangle de longueur a + b et de hauteur a − b.',
    rect(0, 0, 110, 74, { fond: C.bleu, f: 0.2 }) + rect(0, 74, 74, 36, { fond: C.orange, f: 0.28 }) + rect(74, 74, 36, 36, { d: '5 4', c: C.gris, w: 1.3 })
    + L(0, 74, 74, 74, { d: '5 4', w: 2 }) + T(55, -9, 'a') + T(-12, 60, 'a') + T(92, 97, 'b²', { c: C.gris }) + T(37, 127, 'a − b') + T(92, 127, 'b')
    + rect(166, 18, 110, 74, { fond: C.bleu, f: 0.2 }) + rect(276, 18, 36, 74, { fond: C.orange, f: 0.28 }) + T(221, 9, 'a') + T(294, 9, 'b') + T(143, 60, 'a − b') + T(239, 110, 'a + b'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2N2'] || {};
  window.MATHS_COURSES['2N2'] = {
    title: '2N2 : Calcul littéral, identités remarquables et factorisation',
    domain: 'Nombres et Calculs',
    intro: r`Un terrain est carré. On allonge un côté de $3$ m et on raccourcit l'autre de $3$ m. Le nouveau terrain, rectangulaire, a-t-il la même aire que l'ancien ? Pour répondre dans **tous** les cas, il faut une lettre.

**La question du chapitre :** comment transformer une expression pour qu'elle réponde à la question posée ?`,
    prerequis: [
      { id: 'N2', pour: 'développer avec la distributivité simple et double' },
      { id: 'N2bis', pour: 'reconnaître un facteur commun' },
      { id: 'N4', pour: 'résoudre une équation produit nul' },
      { id: '2N1', pour: 'règles de calcul sur les puissances' }
    ],
    objectives: [
      'Développer et réduire une expression, avec des signes « moins ».',
      'Utiliser les trois identités remarquables dans les deux sens.',
      'Factoriser complètement avec un facteur commun ou une identité.',
      'Choisir la forme la plus utile.',
      'Calculer avec des quotients et leurs valeurs interdites.',
      'Démontrer une égalité, ou la réfuter par un contre-exemple.',
      'Trouver en Python la première puissance qui dépasse un seuil.'
    ],
    keyPoints: [
      {
        title: '1. Développer, factoriser, réduire',
        content: r`:::definition
• **Développer** : transformer un produit en somme.
• **Factoriser** : transformer une somme en produit.
• **Réduire** : regrouper les termes de même degré.
:::

:::methode Somme ou produit ?
On cherche la **dernière** opération à effectuer. $(x + 1)(x - 6)$ est un produit. $x(x + 1) - 6$ est une somme : la soustraction se fait en dernier.
:::

:::propriete Distributivité
$$\begin{gathered} k(a + b) = ka + kb \\ (a + b)(c + d) = ac + ad + bc + bd \\ -(a + b) = -a - b \\ -(a - b) = b - a \end{gathered}$$
:::

:::exemple
$$\begin{aligned} A &= (3x + 2)(x - 5) - (x - 8) \\ &= 3x^2 - 15x + 2x - 10 - x + 8 \\ &= 3x^2 - 14x - 2 \end{aligned}$$
:::

:::question $5 - (x - 3)$ est-il égal à $2 - x$ ?
Non. Le signe « moins » change **tous** les signes de la parenthèse : $5 - x + 3 = 8 - x$.
:::`
      },
      {
        title: '2. Le carré d\'une somme, d\'une différence',
        content: r`:::idee
Pour $a > 0$ et $b > 0$, on calcule de deux façons l'aire d'un carré de côté $a + b$.
:::

` + CARRE + r`

Les deux rectangles donnent le **double produit** $2ab$.

:::propriete Pour tous réels $a$ et $b$
$$\begin{gathered} (a + b)^2 = a^2 + 2ab + b^2 \\ (a - b)^2 = a^2 - 2ab + b^2 \end{gathered}$$
:::

:::exemple
Pour $(5x - 2)^2$, on prend $a = 5x$ et $b = 2$ :
$$\begin{aligned} (5x - 2)^2 &= (5x)^2 - 2 \times 5x \times 2 + 2^2 \\ &= 25x^2 - 20x + 4 \end{aligned}$$
:::

:::demonstration
1. $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2$.
2. Comme $ba = ab$, on obtient $a^2 + 2ab + b^2$.
3. De même, $(a - b)(a - b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$.
:::

:::question Pourquoi $(a - b)^2$ finit-il par $+\,b^2$ ?
Parce que $(-b) \times (-b) = +\,b^2$. Seul le double produit change de signe.
:::`
      },
      {
        title: '3. Le produit $(a - b)(a + b)$',
        content: r`D'un carré de côté $a$, on retire un carré plus petit, de côté $b$. On coupe le reste en deux, et on recolle.

` + EVIDE + r`

L'aire n'a pas changé.

:::propriete Pour tous réels $a$ et $b$
$$(a - b)(a + b) = a^2 - b^2$$
:::

:::demonstration
$(a - b)(a + b) = a^2 + ab - ba - b^2 = a^2 - b^2$ : les termes $ab$ et $-ba$ s'annulent.
:::

:::exemple
• $(4x - 3)(4x + 3) = (4x)^2 - 3^2 = 16x^2 - 9$.
• Le terrain de départ avait pour aire $x^2$. Le nouveau : $(x + 3)(x - 3) = x^2 - 9$. Il perd **toujours** $9$ m².
:::

:::exemple Calculer de tête
$$\begin{gathered} 63^2 = 60^2 + 2 \times 60 \times 3 + 3^2 = 3\,969 \\ 78 \times 82 = 80^2 - 2^2 = 6\,396 \end{gathered}$$
:::`
      },
      {
        title: '4. Factoriser avec un facteur commun',
        content: r`:::propriete
$ka + kb = k(a + b)$ et $ka - kb = k(a - b)$.

En particulier : $ax + bx = (a + b)x$ et $ax^2 + bx = x(ax + b)$.
:::

:::exemple Un nombre et une lettre
$14x^2 - 21x = 7x \times 2x - 7x \times 3 = 7x(2x - 3)$.
:::

:::exemple Une parenthèse
$$\begin{aligned} B &= (x + 6)(5x - 1) - (x + 6)(2x - 4) \\ &= (x + 6)[(5x - 1) - (2x - 4)] \\ &= (x + 6)(5x - 1 - 2x + 4) \\ &= (x + 6)(3x + 3) = 3(x + 6)(x + 1) \end{aligned}$$
:::

:::attention Factoriser complètement
$3x + 3$ cachait encore un facteur $3$.
:::

:::question Que reste-t-il quand on met $x + 2$ en facteur dans $(x + 2)^2 + (x + 2)$ ?
$x + 2 = (x + 2) \times 1$ : il reste $(x + 2) + 1 = x + 3$.
:::`
      },
      {
        title: '5. Factoriser avec une identité',
        content: r`| On voit | On vérifie | On écrit |
|---|---|---|
| $a^2 - b^2$ | deux carrés, un « moins » | $(a - b)(a + b)$ |
| $a^2 + 2ab + b^2$ | le double produit | $(a + b)^2$ |
| $a^2 - 2ab + b^2$ | le double produit | $(a - b)^2$ |

:::exemple
• $36x^2 - 25 = (6x)^2 - 5^2 = (6x - 5)(6x + 5)$.
• $x^2 + 16x + 64 = (x + 8)^2$, car $2 \times x \times 8 = 16x$.
• $2x^2 - 18 = 2(x^2 - 9) = 2(x - 3)(x + 3)$ : on commence par le facteur commun.
:::

:::attention
$x^2 + 9$ est une **somme** de deux carrés : elle ne se factorise pas avec des nombres réels.
:::

:::question $x^2 + 10x + 16$ est-il le carré d'une somme ?
Non. Comme $10x = 2 \times x \times 5$, il faudrait $5^2 = 25$ à la place de $16$.
:::`
      },
      {
        title: '6. Choisir la forme la plus utile',
        content: r`Une même expression a plusieurs écritures. Pour tout réel $x$ :
$$\begin{aligned} f(x) &= x^2 - 6x + 5 \\ &= (x - 1)(x - 5) \\ &= (x - 3)^2 - 4 \end{aligned}$$

| On cherche | Forme utile | Réponse |
|---|---|---|
| $f(0)$ | développée | $5$ |
| $f(x) = 0$ | factorisée | $x = 1$ ou $x = 5$ |
| $f(x) = 5$ | développée | $x^2 - 6x = 0$, donc $x = 0$ ou $x = 6$ |
| la plus petite valeur de $f$ | avec un carré | $-4$, pour $x = 3$ |

:::remarque La plus petite, ou la plus grande valeur
• $(x - 3)^2 \geqslant 0$, donc $f(x) \geqslant -4$. Et $f(3) = -4$ : c'est la plus petite valeur.
• Avec un « moins » devant le carré : $9 - 2(x - 1)^2 \leqslant 9$. La plus grande valeur est $9$, pour $x = 1$.
:::

Un produit n'est nul que si l'un de ses facteurs est nul (équations : chapitre 2N4).`
      },
      {
        title: '7. Calculer avec des quotients',
        content: r`:::definition Valeur interdite
On ne divise jamais par $0$ : une valeur qui annule le dénominateur est une **valeur interdite**.
:::

:::propriete Avec des dénominateurs et des diviseurs non nuls
$$\begin{gathered} \frac{ka}{kb} = \frac{a}{b} \qquad \frac{ab}{c} = a \times \frac{b}{c} \\ \frac{a}{c} + \frac{b}{c} = \frac{a + b}{c} \qquad \frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd} \\ \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c} \qquad \frac{1}{\,\frac{a}{b}\,} = \frac{b}{a} \end{gathered}$$
:::

:::exemple Simplifier
Les valeurs interdites sont $0$ et $-2$. Pour les autres :
$$\frac{7x + 14}{x^2 + 2x} = \frac{7(x + 2)}{x(x + 2)} = \frac{7}{x}$$
:::

:::exemple Additionner
Pour $x \neq 0$ et $x \neq 3$ :
$$\frac{2}{x} + \frac{5}{x - 3} = \frac{2(x - 3) + 5x}{x(x - 3)} = \frac{7x - 6}{x(x - 3)}$$
:::

:::question Peut-on simplifier par $x$ dans $\dfrac{x + 4}{x}$ ?
Non : $x$ est un **terme** du numérateur, pas un facteur. On peut seulement écrire $\dfrac{x}{x} + \dfrac{4}{x} = 1 + \dfrac{4}{x}$.
:::

Pour comparer deux fractions, on cherche le signe de leur différence.`
      },
      {
        title: '8. Démontrer une égalité, ou la réfuter',
        content: r`:::methode
• **Démontrer** qu'une égalité est vraie pour tout $x$ : on transforme un membre jusqu'à obtenir l'autre, ou on développe les deux.
• **Réfuter** : un seul **contre-exemple** suffit.
:::

:::exemple
• Pour tout $x$ : $(x + 5)^2 - 10x = x^2 + 10x + 25 - 10x = x^2 + 25$.
• $(x + 3)^2 = x^2 + 9$ est fausse : pour $x = 1$, on obtient $16$ à gauche et $10$ à droite. Elle est pourtant vraie pour $x = 0$ : un exemple ne prouve pas une égalité.
:::

:::remarque Pour aller plus loin
En développant $(a + b + c)(a + b + c)$, puis $(a + b)^2(a + b)$ :
$$\begin{gathered} (a + b + c)^2 = a^2 + b^2 + c^2 \\ + 2ab + 2ac + 2bc \\ (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 \end{gathered}$$
:::`
      },
      {
        title: '9. Des puissances, et un seuil en Python',
        content: r`:::propriete Pour $a$ et $b$ non nuls, $m$ et $n$ entiers relatifs
$$\begin{gathered} a^m \times a^n = a^{m + n} \qquad \frac{a^m}{a^n} = a^{m - n} \\ (a^m)^n = a^{mn} \qquad (ab)^n = a^n b^n \\ a^0 = 1 \qquad a^{-n} = \frac{1}{a^n} \end{gathered}$$
:::

:::exemple
$\dfrac{3^6 \times 3^{-1}}{3^2} = 3^{6 - 1 - 2} = 3^3 = 27$.
:::

Si $q > 1$, les puissances de $q$ dépassent un jour n'importe quel seuil. Laquelle est la première ?

` + '```python\ndef premiere_puissance(q, seuil):\n    n = 0\n    p = 1\n    while p <= seuil:\n        p = p * q\n        n = n + 1\n    return n\n```' + r`

:::exemple
Pour $q = 3$ et un seuil de $50$, p vaut $1$, $3$, $9$, $27$, puis $81 = 3^4$ : la fonction renvoie $4$.
:::

Pour $0 < q < 1$, les puissances diminuent. On cherche la première **inférieure** au seuil, avec **while p >= seuil**.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Factoriser une expression avec différence de deux carrés composés',
        example: r`Factoriser $E = (5x + 1)^2 - (x - 7)^2$.`,
        steps: [
          r`**Reconnaître $a^2 - b^2$.** Ici, $a = 5x + 1$ et $b = x - 7$.`,
          r`**Écrire $(a - b)(a + b)$ avec des crochets.** $E = [(5x + 1) - (x - 7)][(5x + 1) + (x - 7)]$.`,
          r`**Réduire chaque crochet.** $E = (4x + 8)(6x - 6)$.`,
          r`**Finir la factorisation.** $E = 4(x + 2) \times 6(x - 1) = 24(x + 2)(x - 1)$.`,
          r`**Contrôler avec $x = 0$.** $1^2 - (-7)^2 = -48$ et $24 \times 2 \times (-1) = -48$.`
        ]
      },
      {
        title: 'Méthode : Factoriser un trinôme carré parfait',
        example: r`Factoriser $F = 25x^2 - 30x + 9$.`,
        steps: [
          r`**Repérer deux carrés.** $25x^2 = (5x)^2$ et $9 = 3^2$.`,
          r`**Vérifier le double produit.** $2 \times 5x \times 3 = 30x$. Le signe est « moins ».`,
          r`**Conclure.** $F = (5x - 3)^2$.`
        ]
      },
      {
        title: 'Méthode : Faire apparaître un facteur commun caché',
        example: r`Factoriser $H = x^2 - 16 + (x + 4)(3x - 1)$.`,
        steps: [
          r`**Factoriser la partie connue.** $x^2 - 16 = (x - 4)(x + 4)$.`,
          r`**Mettre $(x + 4)$ en facteur.** $H = (x + 4)[(x - 4) + (3x - 1)]$.`,
          r`**Réduire le crochet et conclure.** $H = (x + 4)(4x - 5)$.`
        ]
      },
      {
        title: 'Méthode : Simplifier un quotient',
        example: r`Simplifier $\dfrac{3x^2 - 12x}{x^2 - 16}$.`,
        steps: [
          r`**Factoriser en haut et en bas.** $3x^2 - 12x = 3x(x - 4)$ et $x^2 - 16 = (x - 4)(x + 4)$.`,
          r`**Donner les valeurs interdites.** Le dénominateur s'annule pour $4$ et pour $-4$.`,
          r`**Simplifier par le facteur commun.** Pour $x \neq 4$ et $x \neq -4$, le quotient est égal à $\dfrac{3x}{x + 4}$.`
        ]
      },
      {
        title: 'Méthode : Écrire une expression sous forme d\'un seul quotient',
        example: r`Pour $x \neq -2$, écrire $5 - \dfrac{4}{x + 2}$ sous la forme d'un seul quotient.`,
        steps: [
          r`**Réduire au même dénominateur.** $5 = \dfrac{5(x + 2)}{x + 2}$.`,
          r`**Soustraire les numérateurs.** On obtient $\dfrac{5(x + 2) - 4}{x + 2}$.`,
          r`**Développer et réduire en haut.** Le résultat est $\dfrac{5x + 6}{x + 2}$.`,
          r`**Contrôler avec $x = 0$.** $5 - \dfrac{4}{2} = 3$ et $\dfrac{6}{2} = 3$.`
        ]
      },
      {
        title: 'Méthode : Trouver la ligne fausse d\'un calcul',
        example: r`Ligne 1 : $(x + 5)^2 - (x - 1)$. Ligne 2 : $x^2 + 25 - x + 1$. Ligne 3 : $x^2 - x + 26$.`,
        steps: [
          r`**Remplacer $x$ par un nombre simple.** Avec $x = 1$, on trouve $36$, puis $26$, puis $26$.`,
          r`**Repérer le changement.** La ligne 2 est la première ligne fausse.`,
          r`**Expliquer.** Il manque le double produit $2 \times x \times 5 = 10x$.`,
          r`**Essayer plusieurs nombres.** Avec $x = 0$, les trois lignes donnent $26$ : on ne voit rien.`
        ]
      },
      {
        title: 'Méthode : Démontrer une propriété des entiers',
        example: r`Démontrer que la différence des carrés de deux entiers consécutifs est toujours impaire.`,
        steps: [
          r`**Nommer les nombres.** Deux entiers consécutifs s'écrivent $n$ et $n + 1$.`,
          r`**Traduire.** On calcule $(n + 1)^2 - n^2$.`,
          r`**Développer et réduire.** $n^2 + 2n + 1 - n^2 = 2n + 1$.`,
          r`**Conclure.** $n$ est un entier, donc $2n + 1$ est impair.`
        ]
      }
    ],
    traps: [
      r`$(a + b)^2 \neq a^2 + b^2$ en général : on oublie le double produit $2ab$.`,
      r`$(a - b)^2 \neq a^2 - b^2$ en général : $(a - b)^2 = a^2 - 2ab + b^2$.`,
      r`$(3x)^2 = 9x^2$, et non $3x^2$ : le carré porte sur **tout** le produit.`,
      r`$-3^2 = -9$, alors que $(-3)^2 = 9$ : sans parenthèses, le carré ne porte que sur $3$.`,
      r`On ne simplifie qu'un **facteur** : $\dfrac{x + 3}{x}$ n'est pas égal à $3$.`,
      r`Dans une division, seule la **seconde** fraction est inversée : $\dfrac{2}{5} \div \dfrac{3}{7} = \dfrac{2}{5} \times \dfrac{7}{3}$.`
    ],
    recap: [
      r`$(a + b)^2 = a^2 + 2ab + b^2$ et $(a - b)^2 = a^2 - 2ab + b^2$.`,
      r`$(a - b)(a + b) = a^2 - b^2$.`,
      r`Pour factoriser : d'abord un facteur commun, puis une identité.`,
      r`Forme factorisée : pour $f(x) = 0$. Forme avec un carré : pour la plus petite ou la plus grande valeur.`,
      r`Dans un quotient, on écarte les valeurs interdites et on ne simplifie que des facteurs.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
