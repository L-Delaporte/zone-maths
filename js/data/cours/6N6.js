/**
 * Cours 6N6 : les fractions, du partage à la comparaison. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, ligne, fleche, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  /** Bande de longueur l partagée en n parts égales, les k premières en bleu */
  const parts = (x, y, l, n, k) => range(n).map((i) => rect(x + i * l / n, y, l / n, 34, { fond: i < k ? C.bleu : undefined, f: 0.4, w: 1.5 })).join('');

  const PARTAGE = fig('En haut, trois barres de chocolat, chacune coupée en 4 parts égales. Dans chaque barre, une part est coloriée en bleu : c\'est ce que prend un des quatre amis. En bas, ces trois parts mises côte à côte remplissent les 3/4 d\'une barre.',
    T(160, -10, '3 barres pour 4 amis', { t: 13, c: C.gris }) + range(3).map((i) => parts(112 * i, 0, 96, 4, 1) + fleche([112 * i + 12, 42], [124 + 24 * i, 80], { c: C.bleu, w: 1.5 })).join('')
    + parts(112, 86, 96, 4, 3) + T(160, 140, 'pour un ami : 3/4 de barre', { c: C.bleu }));

  const X = (v) => 150 * v;
  const saut = (k) => ligne(range(13).map((i) => [X((k + i / 12) / 4), -7 - 15 * Math.sin(Math.PI * i / 12)]), { c: C.bleu, w: 1.8 }) + T(X((k + 0.5) / 4), -28, k + 1, { t: 12, c: C.bleu });
  const DEMI_DROITE = fig('Demi-droite graduée d\'origine 0. L\'unité, de 0 à 1, est partagée en 4 parts égales. Sept sauts d\'un quart, numérotés de 1 à 7, partent de 0 et arrivent au point A, d\'abscisse 7/4, entre 1 et 2.',
    fleche([0, 0], [326, 0]) + range(9).map((i) => L(X(i / 4), i % 4 ? -4 : -7, X(i / 4), i % 4 ? 4 : 7, { w: i % 4 ? 1.3 : 2 })).join('') + [0, 1, 2].map((v) => T(X(v), 25, v)).join('')
    + range(7).map(saut).join('') + point([X(7 / 4), 0], C.rouge) + T(X(7 / 4), 25, '7/4', { c: C.rouge }) + T(X(7 / 4) + 7, -11, 'A', { c: C.rouge, a: 'start', g: 700 })
    + L(0, 38, 150, 38, { c: C.vert, w: 3 }) + T(75, 56, '1 unité = 4 quarts', { c: C.vert, t: 13 }));

  const GUIDE_ANE = fig('Six lignes parallèles, régulièrement espacées, numérotées de 0 à 5. Le segment [AB] est posé en travers : A est sur la ligne 0 et B sur la ligne 5. Les lignes 1, 2, 3 et 4 le coupent en 5 parts égales.',
    range(6).map((i) => L(0, 24 * i, 290, 24 * i, { c: C.gris, w: 1 }) + T(-12, 24 * i + 5, i, { t: 13, c: C.gris })).join('') + L(50, 0, 230, 120, { c: C.bleu, w: 3 })
    + range(6).map((i) => point([50 + 36 * i, 24 * i], i % 5 ? C.rouge : C.bleu)).join('') + T(46, -9, 'A', { c: C.bleu, g: 700 }) + T(238, 138, 'B', { c: C.bleu, g: 700 }));

  /** Deux bandes de même longueur, l'une sous l'autre, avec leurs fractions */
  const deuxBandes = (dit, [k, n], [p, q]) => fig(dit, parts(0, 0, 280, n, k) + T(290, 22, `${k}/${n}`, { a: 'start', c: C.bleu }) + parts(0, 48, 280, q, p) + T(290, 70, `${p}/${q}`, { a: 'start', c: C.bleu })
    + (k * q === p * n ? L(280 * k / n, -8, 280 * k / n, 90, { c: C.rouge, d: '5 4' }) : ''));
  const EGALES = deuxBandes('Deux bandes de même longueur. La première est partagée en 3 parts égales, dont 2 en bleu. La deuxième est partagée en 12 parts égales, dont 8 en bleu. Les deux parties bleues s\'arrêtent au même endroit.', [2, 3], [8, 12]);
  const COMPARER = deuxBandes('Deux bandes de même longueur. La première est partagée en 5 parts égales, dont 3 en bleu. La deuxième est partagée en 8 parts égales, dont 3 en bleu. La partie bleue de la première bande est la plus longue.', [3, 5], [3, 8]);

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N6'] || {};
  window.MATHS_COURSES['6N6'] = {
    title: '6N6 : Fractions : quotient, repérage, égalité et comparaison',
    domain: 'Nombres et Calculs',
    intro: r`Quatre amis se partagent équitablement trois barres de chocolat. Chacun aura moins d'une barre. Quelle part exactement ?

**La question du chapitre :** quel nombre obtient-on quand un partage ne tombe pas juste ?`,
    prerequis: [
      { id: '6N1', pour: 'écrire un nombre décimal, avec des dixièmes et des centièmes' },
      { id: '6N2', pour: 'lire une demi-droite graduée, comparer et arrondir' },
      { id: '6N5', pour: 'diviser, trouver un multiple ou un diviseur' }
    ],
    objectives: [
      'Voir une fraction comme le quotient de deux entiers.',
      'Dire si une fraction est un nombre entier, décimal ou non décimal.',
      'Placer une fraction sur une demi-droite graduée et partager un segment.',
      'Trouver des fractions égales et simplifier une fraction.',
      'Écrire un nombre mixte et encadrer une fraction.',
      'Comparer et ranger des fractions.'
    ],
    keyPoints: [
      {
        title: '1. Une fraction est un quotient',
        content: r`On coupe chaque barre en $4$ parts égales. Chaque ami prend une part de chaque barre.

` + PARTAGE + r`

Chacun reçoit trois quarts de barre. Le quart de $3$ barres, c'est donc $\dfrac{3}{4}$ de barre : $3 \div 4 = \dfrac{3}{4}$.

:::definition Quotient
Les nombres $a$ et $b$ sont entiers, et $b$ n'est pas nul. La fraction $\dfrac{a}{b}$ est le **quotient** de $a$ par $b$ : c'est le nombre qui, multiplié par $b$, donne $a$.
$$b \times \frac{a}{b} = a$$
En haut, $a$ est le **numérateur**. En bas, $b$ est le **dénominateur**.
:::

:::exemple
• $7 \times \dfrac{3}{7} = 3$.
• Dans $5 \times \ldots = 8$, le nombre manquant est $\dfrac{8}{5}$.
:::

:::remarque Un peu d'histoire
Autrefois, on disait « nombre rompu », c'est-à-dire cassé. « Fraction » est de la même famille que « fracture ».
:::

:::question Et pour quatre barres et trois amis ?
Chacun reçoit $\dfrac{4}{3}$ de barre, donc plus d'une barre. On écrit en haut ce qu'on partage, en bas le nombre de parts.
:::`
      },
      {
        title: '2. Entier, décimal ou ni l\'un ni l\'autre ?',
        content: r`Pour trouver l'écriture à virgule d'une fraction, on divise le numérateur par le dénominateur.

| On divise | Ce nombre est |
|:-:|:-:|
| $\dfrac{12}{4} = 12 \div 4 = 3$ | entier |
| $\dfrac{3}{4} = 3 \div 4 = 0{,}75$ | décimal non entier |
| $\dfrac{1}{3} = 1 \div 3 = 0{,}333\ldots$ | non décimal |

Un entier s'écrit aussi comme une fraction : $7 = \dfrac{7}{1}$.

La division de $1$ par $3$ ne s'arrête jamais : il reste toujours $1$. On garde la fraction, ou on donne un **arrondi** avec le signe $\approx$.

:::exemple Arrondir au centième
$\dfrac{2}{3} = 0{,}666\ldots$ est entre $0{,}66$ et $0{,}67$. Le chiffre des millièmes, $6$, montre qu'il est plus près de $0{,}67$. Donc $\dfrac{2}{3} \approx 0{,}67$.
:::

:::question Pourquoi ne pas écrire $\dfrac{2}{3} = 0{,}67$ ?
Parce que $3 \times 0{,}67 = 2{,}01$, et non $2$. Ces deux nombres sont proches, mais différents.
:::`
      },
      {
        title: '3. Placer une fraction sur une demi-droite graduée',
        content: r`:::methode Placer $\dfrac{a}{b}$
On partage **l'unité**, de $0$ à $1$, en $b$ parts égales. On reporte $a$ de ces parts à partir de $0$.
:::

` + DEMI_DROITE + r`

On a compté $7$ quarts. Quatre quarts font $1$ et huit quarts font $2$ : le point $A$, d'abscisse $\dfrac{7}{4}$, est entre $1$ et $2$.

**Partager un segment sans calcul.** On utilise les lignes d'un cahier, toutes à la même distance : c'est un **guide-âne**.

` + GUIDE_ANE + r`

On pose $A$ sur une ligne et $B$ cinq lignes plus loin. Les lignes coupent $[AB]$ en $5$ parts égales.

:::question On a dessiné la demi-droite de $0$ à $2$. Pour placer des quarts, la coupe-t-on en $4$ ?
Non : on coupe **chaque unité** en $4$. De $0$ à $2$, cela fait $8$ parts.
:::`
      },
      {
        title: '4. Trouver des fractions égales',
        content: r`:::idee
On coupe chaque tiers en $4$. Il y a $4$ fois plus de parts, mais elles sont $4$ fois plus petites.
:::

` + EGALES + r`

La longueur bleue ne change pas : $\dfrac{2}{3} = \dfrac{8}{12}$.

:::propriete
On obtient une fraction égale quand on multiplie, ou quand on divise, le numérateur **et** le dénominateur par un même nombre non nul.
:::

:::exemple
$$\frac{3}{5} = \frac{3 \times 4}{5 \times 4} = \frac{12}{20}$$
$$\frac{18}{24} = \frac{18 \div 6}{24 \div 6} = \frac{3}{4}$$
:::

**Simplifier**, c'est écrire une fraction égale avec des nombres plus petits. Ici, $\dfrac{3}{4}$ est simplifiée **au maximum** : $3$ et $4$ n'ont pas d'autre diviseur commun que $1$.

:::exemple Avec des centièmes
• $0{,}35$, c'est $35$ centièmes : $\dfrac{35}{100} = \dfrac{7}{20}$.
• $\dfrac{3}{5} = \dfrac{60}{100}$ : c'est $60\,\%$.
:::

:::question Peut-on ajouter le même nombre en haut et en bas ?
Non : $\dfrac{1 + 1}{2 + 1} = \dfrac{2}{3}$, et ce n'est pas $\dfrac{1}{2}$.
:::`
      },
      {
        title: '5. Écrire un nombre mixte et encadrer',
        content: r`:::idee
Combien d'unités entières y a-t-il dans $\dfrac{17}{5}$ ? Une unité, c'est $5$ cinquièmes.
:::

:::exemple
On divise : $17 = 5 \times 3 + 2$. Dans $17$ cinquièmes, il y a donc $3$ unités, et il reste $2$ cinquièmes :
$$\frac{17}{5} = 3 + \frac{2}{5}$$
Ce nombre est entre $3$ et $4$ : $3 < \dfrac{17}{5} < 4$.
:::

:::definition Nombre mixte
Un **nombre mixte** est la somme d'un entier et d'une fraction plus petite que $1$.
:::

:::question Comment écrire $2 + \dfrac{3}{4}$ avec une seule fraction ?
On compte tout en quarts. $2$ unités, c'est $8$ quarts ; avec $3$ quarts de plus, cela fait $\dfrac{11}{4}$.
:::`
      },
      {
        title: '6. Comparer et ranger',
        content: r`On regarde **avant** de calculer.

| Ce qu'on voit | Exemple |
|:--|:-:|
| Même dénominateur : on compare les numérateurs. | $\dfrac{4}{9} < \dfrac{7}{9}$ |
| Même numérateur : on compare la taille des parts. | $\dfrac{3}{8} < \dfrac{3}{5}$ |
| L'une est plus petite que $1$, l'autre non. | $\dfrac{4}{5} < 1 < \dfrac{8}{5}$ |
| L'une est plus petite que $\dfrac{1}{2}$, l'autre non. | $\dfrac{4}{9} < \dfrac{1}{2} < \dfrac{5}{8}$ |
| Un dénominateur est multiple de l'autre. | $\dfrac{7}{12} < \dfrac{8}{12} = \dfrac{2}{3}$ |

` + COMPARER + r`

Trois grandes parts valent plus que trois petites : $\dfrac{3}{5} > \dfrac{3}{8}$.

:::exemple Comparer à $1$ et à $\dfrac{1}{2}$
• $8 > 5$, donc $\dfrac{8}{5} > 1$ : le numérateur dépasse le dénominateur.
• Le double de $4$ est $8$, moins que $9$ : donc $\dfrac{4}{9} < \dfrac{1}{2}$.
:::

:::question Comme $10 > 9$, a-t-on $\dfrac{1}{10} > \dfrac{1}{9}$ ?
Non : plus on coupe de parts, plus elles sont petites.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Placer une fraction sur une demi-droite graduée',
        example: r`Placer le point $B$ d'abscisse $\dfrac{8}{5}$. L'unité mesure $5$ cm.`,
        steps: [
          r`**Partager l'unité.** On la coupe en $5$ parts égales : chacune mesure $1$ cm.`,
          r`**Reporter les parts.** On compte $8$ cinquièmes à partir de $0$ : $B$ est à $8$ cm de l'origine.`,
          r`**Contrôler.** $\dfrac{8}{5} = 1 + \dfrac{3}{5}$ : le point est bien entre $1$ et $2$.`
        ]
      },
      {
        title: 'Méthode : Simplifier une fraction au maximum',
        example: r`Simplifier $\dfrac{36}{48}$.`,
        steps: [
          r`**Chercher un diviseur commun.** $36$ et $48$ sont dans la table de $6$ : $\dfrac{36 \div 6}{48 \div 6} = \dfrac{6}{8}$.`,
          r`**Recommencer.** $6$ et $8$ sont pairs : $\dfrac{6 \div 2}{8 \div 2} = \dfrac{3}{4}$.`,
          r`**Vérifier qu'on ne peut plus continuer.** Le seul diviseur commun de $3$ et $4$ est $1$. Donc $\dfrac{36}{48} = \dfrac{3}{4}$.`
        ]
      },
      {
        title: 'Méthode : Écrire un nombre mixte et encadrer entre deux entiers',
        example: r`Écrire $\dfrac{23}{6}$ sous la forme d'un nombre mixte, puis l'encadrer.`,
        steps: [
          r`**Diviser.** $23 = 6 \times 3 + 5$ : il y a $3$ unités et $5$ sixièmes.`,
          r`**Écrire le nombre mixte.** $\dfrac{23}{6} = 3 + \dfrac{5}{6}$.`,
          r`**Encadrer et contrôler.** $\dfrac{18}{6} < \dfrac{23}{6} < \dfrac{24}{6}$, donc $3 < \dfrac{23}{6} < 4$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux fractions dont les dénominateurs sont multiples',
        example: r`Comparer $\dfrac{2}{3}$ et $\dfrac{7}{12}$.`,
        steps: [
          r`**Choisir le dénominateur.** $12 = 3 \times 4$ : on prend $12$.`,
          r`**Transformer la première fraction.** $\dfrac{2}{3} = \dfrac{2 \times 4}{3 \times 4} = \dfrac{8}{12}$.`,
          r`**Conclure.** $8 > 7$, donc $\dfrac{8}{12} > \dfrac{7}{12}$, c'est-à-dire $\dfrac{2}{3} > \dfrac{7}{12}$.`
        ]
      },
      {
        title: 'Méthode : Ranger des fractions et des nombres mixtes',
        example: r`Ranger dans l'ordre croissant : $\dfrac{9}{4}$ ; $\dfrac{7}{8}$ ; $2 + \dfrac{1}{8}$.`,
        steps: [
          r`**Trouver la partie entière de chacun.** $\dfrac{9}{4} = 2 + \dfrac{1}{4}$. Et $\dfrac{7}{8} < 1$ : c'est le plus petit.`,
          r`**Comparer les deux autres.** $\dfrac{1}{8} < \dfrac{1}{4}$, donc $2 + \dfrac{1}{8} < \dfrac{9}{4}$.`,
          r`**Conclure.** $\dfrac{7}{8} < 2 + \dfrac{1}{8} < \dfrac{9}{4}$.`
        ]
      }
    ],
    traps: [
      r`$\dfrac{2}{3}$ n'est pas $2{,}3$ : la barre de fraction indique une division, et $2 \div 3 = 0{,}666\ldots$`,
      r`Multiplier seulement le numérateur change le nombre : $\dfrac{3}{5} \neq \dfrac{6}{5}$, mais $\dfrac{3}{5} = \dfrac{6}{10}$.`,
      r`On ne compte que des parts **égales**. Un morceau sur quatre n'est pas un quart si les morceaux sont inégaux.`
    ],
    recap: [
      r`$\dfrac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$. C'est le résultat exact de $a \div b$.`,
      r`Pour placer $\dfrac{a}{b}$, on partage l'unité en $b$ parts égales et on en compte $a$.`,
      r`Fractions égales : on multiplie ou on divise en haut **et** en bas par le même nombre.`,
      r`Même dénominateur : on compare les numérateurs. Même numérateur : le plus grand dénominateur donne la plus petite fraction.`,
      r`Nombre mixte : $\dfrac{17}{5} = 3 + \dfrac{2}{5}$, entre $3$ et $4$.`,
      r`Par cœur : $\dfrac{1}{4} = 0{,}25$ ; $\dfrac{1}{2} = 0{,}5$ ; $\dfrac{3}{4} = 0{,}75$ ; $\dfrac{3}{2} = 1{,}5$ ; $\dfrac{4}{2} = 2$ ; $\dfrac{5}{2} = 2{,}5$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
