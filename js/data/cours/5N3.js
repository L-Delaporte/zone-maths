/**
 * Cours 5N3 : fractions, comparaison, additions et soustractions. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, fleche, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  /** Bande de longueur l coupée en n parts ; couleur(i) colorie la part i, un trait épais toutes les g parts */
  const bande = (y, n, couleur, g = 1, l = 285, h = 34) => range(n).map((i) => rect(i * l / n, y, l / n, h, { fond: couleur(i), f: 0.4, w: g > 1 ? 0.8 : 1.5 })).join('')
    + (g > 1 ? range(n / g + 1).map((i) => L(i * g * l / n, y, i * g * l / n, y + h, { w: 2.4 })).join('') : '') + rect(0, y, l, h, { w: 2 });

  const EGALES = fig('Deux bandes de même longueur, l\'une sous l\'autre. La première est partagée en 5 parts égales, dont 3 en bleu : 3/5. La deuxième est partagée en 15 parts égales, dont 9 en bleu : 9/15. Les deux parties bleues s\'arrêtent au même endroit, marqué par un trait en pointillés.',
    bande(0, 5, (i) => (i < 3 ? C.bleu : undefined)) + bande(46, 15, (i) => (i < 9 ? C.bleu : undefined), 3) + L(171, -9, 171, 90, { c: C.rouge, d: '5 4' })
    + T(296, 23, '3/5', { a: 'start', c: C.bleu }) + T(296, 69, '9/15', { a: 'start', c: C.bleu }));

  const COMPARER = fig('Deux bandes de même longueur, une par bouteille, chacune coupée en 15 petites parts égales. Bouteille d\'Inès : 10 parts en bleu, soit 2 tiers. Bouteille de Malo : 9 parts en orange, soit 3 cinquièmes. La partie bleue est plus longue d\'une part.',
    T(0, -8, 'Inès : 2/3 = 10/15', { a: 'start', c: C.bleu }) + bande(0, 15, (i) => (i < 10 ? C.bleu : undefined), 5)
    + T(0, 62, 'Malo : 3/5 = 9/15', { a: 'start', c: C.orange }) + bande(70, 15, (i) => (i < 9 ? C.orange : undefined), 3));

  const SOMME = fig('Deux bandes de même longueur, une par bouteille, chacune coupée en 15 parts égales. La première est pleine : 10 parts en bleu, puis 5 parts en orange. Dans la deuxième, il y a 4 parts en orange. En tout, 19 parts sont coloriées.',
    T(0, -8, 'une bouteille pleine : 15/15', { a: 'start', c: C.gris, t: 14 }) + bande(0, 15, (i) => (i < 10 ? C.bleu : C.orange), 5)
    + T(0, 62, 'ce qui déborde : 4/15', { a: 'start', c: C.orange, t: 14 }) + bande(70, 15, (i) => (i < 4 ? C.orange : undefined), 5));

  const X = (v) => 145 * v;
  const DROITE = fig('Droite graduée de 0 à 2. Chaque unité est partagée en 5 parts égales. Sous 0, 1 et 2, on lit aussi 0 %, 100 % et 200 %. Le point A est à la huitième graduation après 0.',
    fleche([0, 0], [314, 0]) + range(11).map((i) => L(X(i / 5), i % 5 ? -5 : -8, X(i / 5), i % 5 ? 5 : 8, { w: i % 5 ? 1.3 : 2 })).join('')
    + [0, 1, 2].map((v) => T(X(v), 27, v) + T(X(v), 47, 100 * v + ' %', { t: 13, c: C.gris })).join('') + point([X(8 / 5), 0], C.rouge) + T(X(8 / 5), -14, 'A', { c: C.rouge, g: 700 }));

  const PART = fig('Bande qui représente 56 L, partagée en 8 parts égales de 7 L. Les 3 premières parts sont en bleu.',
    bande(0, 8, (i) => (i < 3 ? C.bleu : undefined)) + range(8).map((i) => T((i + 0.5) * 285 / 8, 22, '7 L', { t: 13 })).join('') + T(142, -9, '56 L en tout', { t: 14, c: C.gris }) + T(53, 53, '3/8', { c: C.bleu }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5N3'] || {};
  window.MATHS_COURSES['5N3'] = {
    title: '5N3 : Fractions et nombres rationnels',
    domain: 'Nombres et Calculs',
    intro: r`Inès et Malo ont deux bouteilles identiques. Celle d'Inès est remplie aux $\dfrac{2}{3}$, celle de Malo aux $\dfrac{3}{5}$. Qui a le plus d'eau ? Et toute cette eau tient-elle dans une seule bouteille ?

**La question du chapitre :** comment comparer et additionner des parts qui n'ont pas la même taille ?`,
    prerequis: [
      { id: '6N6', pour: 'lire une fraction, reconnaître des fractions égales' },
      { id: '6N7', pour: 'additionner des fractions de même dénominateur' },
      { id: '6N5', pour: 'division euclidienne, multiples et diviseurs' }
    ],
    objectives: [
      'Voir une fraction comme un quotient.',
      'Trouver des fractions égales, avec des nombres plus grands ou plus petits.',
      'Comparer deux fractions, sans calcul ou avec un dénominateur commun.',
      'Additionner et soustraire des fractions de dénominateurs quelconques.',
      'Écrire un même nombre de plusieurs façons : fraction, décimal, pourcentage.',
      'Résoudre un problème avec des fractions d\'une quantité.',
      'Démontrer une règle de calcul avec des lettres.'
    ],
    keyPoints: [
      {
        title: '1. Une fraction est un quotient',
        content: r`:::idee
On verse $8$ litres de jus dans $5$ carafes, à parts égales. Quel nombre faut-il multiplier par $5$ pour obtenir $8$ ?
:::

:::definition
$\dfrac{a}{b}$ (avec $b \neq 0$) est le **quotient** de $a$ par $b$. C'est le nombre qui, multiplié par $b$, donne $a$ :
$$b \times \frac{a}{b} = a$$
:::

:::exemple
• $5 \times \dfrac{8}{5} = 8$. Chaque carafe reçoit $\dfrac{8}{5}$ de litre, et $8 \div 5 = 1{,}6$.
• $11 \div 6 = 1{,}8333\ldots$ ne s'arrête pas : on garde $\dfrac{11}{6}$, qui est la valeur exacte.
:::

:::exemple Un quotient de nombres décimaux
On multiplie en haut et en bas par $10$ pour obtenir des entiers :
$$\frac{3{,}5}{4} = \frac{35}{40} = \frac{7}{8} \qquad \frac{2{,}4}{0{,}8} = \frac{24}{8} = 3$$
:::

:::question Pour compléter $5 \times \ldots = 2$, faut-il écrire $\dfrac{5}{2}$ ou $\dfrac{2}{5}$ ?
$\dfrac{2}{5}$. Le nombre qu'on veut obtenir est en haut. On contrôle : $2 < 5$, on a donc multiplié par un nombre plus petit que $1$.
:::

:::remarque Pour aller plus loin
Un nombre qui peut s'écrire sous forme de fraction s'appelle un **nombre rationnel**. On revoit ce mot en 4e (4N2).
:::`
      },
      {
        title: '2. Trouver des fractions égales',
        content: r`On coupe chaque cinquième en $3$. Il y a $3$ fois plus de parts, mais elles sont $3$ fois plus petites.

` + EGALES + r`

La longueur bleue ne change pas : $\dfrac{3}{5} = \dfrac{9}{15}$.

:::propriete
Une fraction ne change pas de valeur quand on **multiplie**, ou quand on **divise**, son numérateur **et** son dénominateur par un même nombre non nul.
:::

:::exemple
$$\frac{4}{9} = \frac{4 \times 7}{9 \times 7} = \frac{28}{63}$$
$$\frac{42}{56} = \frac{42 \div 14}{56 \div 14} = \frac{3}{4}$$
:::

:::methode Trouver un nombre manquant
Pour $\dfrac{5}{8} = \dfrac{\ldots}{40}$ : on a $8 \times 5 = 40$, donc on multiplie aussi le haut par $5$. On écrit $5 \times 5 = 25$.
:::

**Simplifier**, c'est écrire la fraction avec des nombres plus petits. En 5e, $\dfrac{42}{56}$ et $\dfrac{3}{4}$ sont deux réponses justes. Une fraction qu'on ne peut plus simplifier est dite **irréductible**.

:::question On ajoute $1$ en haut et en bas de $\dfrac{1}{3}$. La fraction obtenue est-elle égale à $\dfrac{1}{3}$ ?
Non : $\dfrac{1 + 1}{3 + 1} = \dfrac{2}{4}$. C'est la moitié, et non le tiers.
:::`
      },
      {
        title: '3. Comparer d\'un coup d\'œil',
        content: r`On regarde **avant** de calculer.

| Ce qu'on voit | Exemple |
|:--|:-:|
| Même dénominateur : on compare les numérateurs. | $\dfrac{4}{11} < \dfrac{9}{11}$ |
| Même numérateur : on compare la taille des parts. | $\dfrac{5}{12} < \dfrac{5}{7}$ |
| L'une est plus petite que $1$, l'autre plus grande. | $\dfrac{8}{9} < 1 < \dfrac{10}{7}$ |
| L'une est plus petite que $\dfrac{1}{2}$, l'autre plus grande. | $\dfrac{5}{12} < \dfrac{1}{2} < \dfrac{4}{7}$ |

:::methode Se repérer par rapport à $1$ et à $\dfrac{1}{2}$
• **À $1$** : on compare le numérateur au dénominateur. $10 > 7$, donc $\dfrac{10}{7} > 1$.
• **À $\dfrac{1}{2}$** : on compare le **double** du numérateur au dénominateur. $2 \times 5 = 10$ et $10 < 12$, donc $\dfrac{5}{12} < \dfrac{1}{2}$.
:::

:::question Comme $12 > 7$, a-t-on $\dfrac{5}{12} > \dfrac{5}{7}$ ?
Non. Plus on coupe de parts, plus elles sont petites. Cinq petites parts valent moins que cinq grandes.
:::`
      },
      {
        title: '4. Comparer avec un dénominateur commun',
        content: r`Pour les bouteilles, $\dfrac{2}{3}$ et $\dfrac{3}{5}$ sont entre $\dfrac{1}{2}$ et $1$ : un coup d'œil ne suffit pas. On coupe tout en parts de **même taille**, des quinzièmes.

` + COMPARER + r`

On voit $10$ parts contre $9$, donc $\dfrac{2}{3} > \dfrac{3}{5}$. Inès a le plus d'eau.

:::methode Trouver un dénominateur commun
On récite les multiples du plus grand dénominateur. On s'arrête au premier qui est aussi un multiple de l'autre.
:::

:::exemple
• Pour $3$ et $5$, on récite $5$, $10$, $15$. Or $15 = 3 \times 5$ : on s'arrête.
• Pour $8$ et $12$, on récite $12$, $24$. Or $24 = 8 \times 3$.
• Pour $6$ et $24$, on prend $24$, déjà multiple de $6$.
:::

:::remarque
Le produit des deux dénominateurs convient toujours. Mais on trouve souvent plus petit : $24$ au lieu de $8 \times 12 = 96$.
:::

:::question $8 > 5$ et $11 > 6$. Est-ce que $\dfrac{8}{11} > \dfrac{5}{6}$ ?
Non. Les parts n'ont pas la même taille. En soixante-sixièmes, $\dfrac{8}{11} = \dfrac{48}{66}$ et $\dfrac{5}{6} = \dfrac{55}{66}$ : c'est $\dfrac{5}{6}$ la plus grande.
:::`
      },
      {
        title: '5. Additionner et soustraire',
        content: r`:::idee
Le dénominateur donne la **taille** des parts, le numérateur leur **nombre**. On n'ajoute que des parts de même taille.
:::

:::propriete
Avec le même dénominateur ($d \neq 0$), on calcule sur les numérateurs et on **garde** le dénominateur :
$$\frac{a}{d} + \frac{b}{d} = \frac{a + b}{d} \qquad \frac{a}{d} - \frac{b}{d} = \frac{a - b}{d}$$
Sinon, on cherche d'abord un dénominateur commun.
:::

Versons l'eau de Malo dans la bouteille d'Inès :

` + SOMME + r`

$$\frac{2}{3} + \frac{3}{5} = \frac{10}{15} + \frac{9}{15} = \frac{19}{15}$$

$\dfrac{19}{15} > 1$ : l'eau ne tient pas dans une seule bouteille.

:::exemple Une soustraction
$$\frac{7}{8} - \frac{5}{12} = \frac{21}{24} - \frac{10}{24} = \frac{11}{24}$$
:::

:::methode Contrôler sans recalculer
La somme de deux fractions dépasse chacune d'elles. On se repère aussi avec $\dfrac{1}{2}$ : si les deux fractions dépassent $\dfrac{1}{2}$, leur somme dépasse $1$.
:::

:::question Pourquoi $\dfrac{2}{3} + \dfrac{3}{5}$ ne vaut-il pas $\dfrac{5}{8}$ ?
$\dfrac{5}{8}$ est plus petit que $\dfrac{2}{3}$. C'est impossible : on a ajouté de l'eau !
:::`
      },
      {
        title: '6. Calculer avec un nombre entier',
        content: r`:::idee
$1$ unité, c'est $\dfrac{7}{7}$, ou $\dfrac{8}{8}$, ou $\dfrac{12}{12}$. On choisit le dénominateur dont on a besoin.
:::

:::exemple
$$4 + \frac{2}{7} = \frac{28}{7} + \frac{2}{7} = \frac{30}{7}$$
$$3 - \frac{5}{8} = \frac{24}{8} - \frac{5}{8} = \frac{19}{8}$$
:::

:::exemple Ce qui reste
Sur un parking, $\dfrac{5}{12}$ des voitures sont grises et $\dfrac{1}{4}$ sont noires. Le parking entier vaut $1$.
• Grises et noires : $\dfrac{5}{12} + \dfrac{3}{12} = \dfrac{8}{12}$.
• Autres couleurs : $\dfrac{12}{12} - \dfrac{8}{12} = \dfrac{4}{12}$, soit $\dfrac{1}{3}$ des voitures.
:::

:::question Est-ce que $3 + \dfrac{1}{4} = \dfrac{4}{4}$ ?
Non : $\dfrac{4}{4} = 1$, et on est parti de $3$. Trois unités font $12$ quarts, donc $3 + \dfrac{1}{4} = \dfrac{13}{4}$.
:::`
      },
      {
        title: '7. Un seul nombre, plusieurs écritures',
        content: r`Quel nombre repère le point $A$ ?

` + DROITE + r`

Chaque unité est partagée en $5$ : une graduation vaut $\dfrac{1}{5}$. Le point $A$ est à $8$ graduations de $0$ : son abscisse est $\dfrac{8}{5}$.

:::exemple Quatre écritures de ce nombre
• **Avec un entier** : $8 = 5 \times 1 + 3$, donc $\dfrac{8}{5} = 1 + \dfrac{3}{5}$.
• **En décimal** : $8 \div 5 = 1{,}6$.
• **En pourcentage** : $\dfrac{8}{5} = \dfrac{160}{100} = 160\,\%$.
:::

:::definition Pourcentage
Un pourcentage est une fraction de dénominateur $100$. Par exemple, $1\,\% = \dfrac{1}{100} = 0{,}01$.
:::

| Fraction | $\dfrac{1}{10}$ | $\dfrac{1}{5}$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $\dfrac{3}{4}$ | $1$ |
|---|---|---|---|---|---|---|
| Décimal | $0{,}1$ | $0{,}2$ | $0{,}25$ | $0{,}5$ | $0{,}75$ | $1$ |
| En % | $10$ | $20$ | $25$ | $50$ | $75$ | $100$ |

:::question Est-ce que $130\,\% = 0{,}13$ ?
Non : $100\,\% = 1$, donc $130\,\%$ est plus grand que $1$. On a $130\,\% = \dfrac{130}{100} = 1{,}3$.
:::`
      },
      {
        title: '8. Prendre une fraction d\'une quantité',
        content: r`:::propriete
Prendre les $\dfrac{a}{b}$ d'une quantité, c'est la multiplier par $\dfrac{a}{b}$. On **divise** la quantité par $b$, puis on **multiplie** par $a$.
:::

` + PART + r`

:::exemple
Les $\dfrac{3}{8}$ de $56$ L : une part vaut $56 \div 8 = 7$ L, et trois parts valent $7 \times 3 = 21$ L.
:::

:::exemple Dans l'autre sens
Les $\dfrac{2}{9}$ d'une randonnée mesurent $6$ km. Alors $\dfrac{1}{9}$ mesure $6 \div 2 = 3$ km. La randonnée entière mesure $3 \times 9 = 27$ km.
:::

:::question Les $\dfrac{5}{4}$ de $20$ € font-ils plus ou moins de $20$ € ?
Plus, car $\dfrac{5}{4} > 1$. On trouve $20 \div 4 \times 5 = 25$ €.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Réduire au même dénominateur',
        example: r`Calculer $C = \dfrac{11}{12} - \dfrac{5}{36}$.`,
        steps: [
          r`**Comparer les dénominateurs.** $36 = 12 \times 3$ : on écrit tout avec le dénominateur $36$.`,
          r`**Transformer la première fraction.** $\dfrac{11}{12} = \dfrac{11 \times 3}{12 \times 3} = \dfrac{33}{36}$.`,
          r`**Soustraire les numérateurs.** $C = \dfrac{33}{36} - \dfrac{5}{36} = \dfrac{28}{36}$.`,
          r`**Simplifier si on le souhaite.** $C = \dfrac{28 \div 4}{36 \div 4} = \dfrac{7}{9}$.`
        ]
      },
      {
        title: 'Méthode : Additionner des fractions de dénominateurs quelconques',
        example: r`Calculer $D = \dfrac{7}{12} + \dfrac{3}{20}$.`,
        steps: [
          r`**Chercher un dénominateur commun.** On récite $20$, $40$, $60$. Or $60 = 12 \times 5$ : on prend $60$.`,
          r`**Transformer les deux fractions.** $\dfrac{7}{12} = \dfrac{7 \times 5}{12 \times 5} = \dfrac{35}{60}$ et $\dfrac{3}{20} = \dfrac{3 \times 3}{20 \times 3} = \dfrac{9}{60}$.`,
          r`**Additionner les numérateurs.** $D = \dfrac{35}{60} + \dfrac{9}{60} = \dfrac{44}{60}$. On peut simplifier : $D = \dfrac{11}{15}$.`,
          r`**Contrôler.** Le résultat dépasse bien $\dfrac{7}{12} = \dfrac{35}{60}$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux fractions',
        example: r`Comparer $\dfrac{5}{8}$ et $\dfrac{7}{12}$.`,
        steps: [
          r`**Se repérer.** Les deux fractions sont entre $\dfrac{1}{2}$ et $1$ : il faut calculer.`,
          r`**Chercher un dénominateur commun.** $24$ est un multiple de $8$ et de $12$.`,
          r`**Transformer.** $\dfrac{5}{8} = \dfrac{15}{24}$ et $\dfrac{7}{12} = \dfrac{14}{24}$.`,
          r`**Conclure.** $15 > 14$, donc $\dfrac{5}{8} > \dfrac{7}{12}$.`
        ]
      },
      {
        title: 'Méthode : Trouver un numérateur manquant',
        example: r`Trouver le nombre $x$ tel que $\dfrac{3}{4} + \dfrac{x}{20} = \dfrac{23}{20}$.`,
        steps: [
          r`**Tout écrire avec le même dénominateur.** $\dfrac{3}{4} = \dfrac{15}{20}$.`,
          r`**Lire les numérateurs.** $15 + x = 23$, donc $x = 23 - 15 = 8$.`,
          r`**Contrôler.** $\dfrac{15}{20} + \dfrac{8}{20} = \dfrac{23}{20}$.`
        ]
      },
      {
        title: 'Méthode : Passer d\'une écriture à une autre',
        example: r`Écrire $\dfrac{31}{6}$ avec sa partie entière. Écrire $2{,}2$ sous forme de fraction, puis de pourcentage.`,
        steps: [
          r`**Diviser pour trouver la partie entière.** $31 = 6 \times 5 + 1$, donc $\dfrac{31}{6} = \dfrac{30}{6} + \dfrac{1}{6} = 5 + \dfrac{1}{6}$. Ce nombre est entre $5$ et $6$.`,
          r`**Passer du décimal à la fraction.** $2{,}2$, c'est $22$ dixièmes : $2{,}2 = \dfrac{22}{10} = \dfrac{11}{5}$.`,
          r`**Passer au pourcentage.** On cherche le dénominateur $100$. On a $2{,}2 = \dfrac{220}{100} = 220\,\%$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème avec des fractions',
        example: r`Une salle a $240$ places. Des adultes occupent $\dfrac{3}{8}$ des places, des enfants $\dfrac{1}{6}$. Combien de places sont vides ?`,
        steps: [
          r`**Additionner les parts connues.** $\dfrac{3}{8} + \dfrac{1}{6} = \dfrac{9}{24} + \dfrac{4}{24} = \dfrac{13}{24}$.`,
          r`**Calculer ce qui reste.** La salle entière vaut $1$. Il reste $\dfrac{24}{24} - \dfrac{13}{24} = \dfrac{11}{24}$.`,
          r`**Passer à la quantité.** $240 \div 24 = 10$, puis $10 \times 11 = 110$ : il y a $110$ places vides.`,
          r`**Contrôler.** Adultes : $90$. Enfants : $40$. Et $90 + 40 + 110 = 240$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une règle sur les fractions avec des lettres',
        example: r`Soit $a$, $b$ et $d$ trois nombres, avec $d \neq 0$. Démontrer que $\dfrac{a}{d} + \dfrac{b}{d} = \dfrac{a + b}{d}$.`,
        steps: [
          r`**Utiliser la définition du quotient.** $d \times \dfrac{a}{d} = a$ et $d \times \dfrac{b}{d} = b$.`,
          r`**Multiplier la somme par $d$.** On distribue :
$$\begin{aligned} d \times \left(\frac{a}{d} + \frac{b}{d}\right) &= d \times \frac{a}{d} + d \times \frac{b}{d} \\ &= a + b \end{aligned}$$`,
          r`**Conclure.** La somme, multipliée par $d$, donne $a + b$ : c'est donc $\dfrac{a + b}{d}$. Les lettres prouvent la règle pour tous les nombres, un exemple non.`
        ]
      }
    ],
    traps: [
      r`Additionner les dénominateurs : $\dfrac{1}{2} + \dfrac{1}{2}$ vaut $1$, et non $\dfrac{2}{4}$.`,
      r`Comparer seulement les numérateurs : $5 > 3$, et pourtant $\dfrac{5}{9} < \dfrac{3}{4}$. Il faut d'abord des parts de même taille.`,
      r`Changer le dénominateur sans toucher au numérateur : $\dfrac{1}{4}$ n'est pas $\dfrac{1}{12}$, mais $\dfrac{3}{12}$.`
    ],
    recap: [
      r`$\dfrac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$.`,
      r`**Fractions égales** : on multiplie, ou on divise, le numérateur **et** le dénominateur par un même nombre non nul.`,
      r`**Comparer** : on se repère avec $1$ et $\dfrac{1}{2}$ ; sinon, on cherche un dénominateur commun.`,
      r`**Additionner, soustraire** : dénominateur commun, puis calcul sur les numérateurs. On n'additionne **jamais** les dénominateurs.`,
      r`**Une fraction d'une quantité** : on divise par le dénominateur, on multiplie par le numérateur.`,
      r`$1{,}6$, $\dfrac{8}{5}$, $1 + \dfrac{3}{5}$ et $160\,\%$ sont quatre écritures du même nombre.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
