/**
 * Cours 6N7 : calculs avec les fractions. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const U = 200; // longueur de l'unité, la même dans toutes les figures
  /** n parts de longueur U/d à partir de l'abscisse x ; couleurs : une par part, ou rien */
  const parts = (x, y, d, couleurs) => couleurs.map((c, i) => rect(x + i * U / d, y, U / d, 34, { fond: c || undefined, f: 0.4, w: 1.5 })).join('');
  const de = (...l) => l.flatMap(([n, c]) => Array(n).fill(c));
  /** Accolade plate sous un segment, avec son texte */
  const dessous = (x, y, l, s, c) => L(x + 2, y, x + l - 2, y, { c, w: 2.5 }) + T(x + l / 2, y + 18, s, { c, t: 14 });

  const MEME = fig('Une bande, qui est l\'unité, est partagée en 6 parts égales. La première part est bleue : c\'est 1/6. Les 4 suivantes sont orange : c\'est 4/6. La dernière n\'est pas coloriée. En tout, 5 parts sur 6 sont coloriées.',
    parts(0, 0, 6, de([1, C.bleu], [4, C.orange], [1, null])) + dessous(0, 42, U / 6, '1/6', C.bleu) + dessous(U / 6, 42, 4 * U / 6, '4/6', C.orange) + T(U + 12, 23, '1 unité', { a: 'start', t: 13, c: C.gris }));

  const MULTIPLES = fig('Trois bandes de même longueur, l\'unité. La première est partagée en 3 parts égales, dont 2 en bleu. La deuxième est partagée en 9 parts égales, dont 6 en bleu : la partie bleue a la même longueur. La troisième est partagée en 9 : 6 parts en bleu, puis 1 part en orange, soit 7 parts sur 9.',
    parts(0, 0, 3, de([2, C.bleu], [1, null])) + T(U + 12, 23, '2/3', { a: 'start', c: C.bleu })
    + parts(0, 48, 9, de([6, C.bleu], [3, null])) + T(U + 12, 71, '2/3 = 6/9', { a: 'start', c: C.bleu })
    + parts(0, 96, 9, de([6, C.bleu], [1, C.orange], [2, null])) + T(U + 12, 119, '6/9 + 1/9', { a: 'start' }));

  const PRODUIT = fig('Trois morceaux de 2/5 mis bout à bout : un bleu, un orange, un bleu. Chaque morceau est formé de 2 parts d\'un cinquième. En tout, cela fait 6 cinquièmes. L\'unité, tracée au-dessous, s\'arrête après 5 cinquièmes.',
    parts(0, 0, 5, de([2, C.bleu], [2, C.orange], [2, C.bleu])) + range(3).map((i) => T((2 * i + 1) * U / 5, -8, '2/5', { t: 14, c: i % 2 ? C.orange : C.bleu })).join('') + dessous(0, 42, U, '1 unité = 5 cinquièmes', C.gris));

  const QUANTITE = fig('Une bande représente 20 €. Elle est partagée en 4 parts égales de 5 €. Trois parts sont coloriées en bleu : elles font 15 €.',
    T(U / 2, -10, '20 €') + parts(0, 0, 4, de([3, C.bleu], [1, null])) + range(4).map((i) => T((i + 0.5) * U / 4, 23, '5 €', { t: 14 })).join('') + dessous(0, 42, 3 * U / 4, '3 parts : 15 €', C.bleu));

  const TOUT = fig('Une bande représente tout le trajet, de longueur inconnue. Elle est partagée en 5 parts égales. Trois parts sont coloriées en bleu : elles font 18 km en tout.',
    T(U / 2, -10, 'tout le trajet : ?') + parts(0, 0, 5, de([3, C.bleu], [2, null])) + dessous(0, 42, 3 * U / 5, '3 parts : 18 km', C.bleu));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N7'] || {};
  window.MATHS_COURSES['6N7'] = {
    title: '6N7 : Calculs avec les fractions',
    domain: 'Nombres et Calculs',
    intro: r`Pour repeindre un banc, Lina a deux pots entamés. L'un est rempli aux $\dfrac{2}{3}$, l'autre au $\dfrac{1}{9}$. Tout tient-il dans un seul pot de la même taille ?

**La question du chapitre :** comment calculer quand les parts n'ont pas toutes la même taille ?`,
    prerequis: [
      { id: '6N6', pour: 'trouver des fractions égales, simplifier une fraction' },
      { id: '6N5', pour: 'diviser, reconnaître un multiple' }
    ],
    objectives: [
      'Additionner et soustraire des fractions, de même dénominateur ou non.',
      'Calculer avec un entier et une fraction.',
      'Multiplier une fraction par un nombre entier.',
      'Calculer une fraction d\'une quantité, et retrouver le tout.',
      'Résoudre et inventer des problèmes avec des fractions.'
    ],
    keyPoints: [
      {
        title: '1. Des parts de même taille',
        content: r`:::idee
Un sixième et quatre sixièmes font cinq sixièmes.
:::

` + MEME + r`

$$\frac{1}{6} + \frac{4}{6} = \frac{5}{6}$$

:::propriete Même dénominateur
On additionne (ou on soustrait) les **numérateurs**. On **garde** le dénominateur.
:::

:::exemple
• $\dfrac{11}{9} - \dfrac{4}{9} = \dfrac{7}{9}$.
• $\dfrac{5}{9} + \dfrac{1}{9} = \dfrac{6}{9} = \dfrac{2}{3}$ : on simplifie quand c'est possible.
:::

:::question Pourquoi $\dfrac{1}{6} + \dfrac{4}{6}$ ne fait-il pas $\dfrac{5}{12}$ ?
Le dénominateur dit la **taille** des parts. Quand on réunit des sixièmes, ils restent des sixièmes. D'ailleurs, $\dfrac{5}{12}$ est plus petit que $\dfrac{4}{6}$ : impossible, puisqu'on a ajouté quelque chose.
:::`
      },
      {
        title: '2. Un dénominateur est multiple de l\'autre',
        content: r`On cherche $\dfrac{2}{3} + \dfrac{1}{9}$. Des tiers et des neuvièmes n'ont pas la même taille.

:::idee
$9$ est un multiple de $3$. On recoupe chaque tiers en $3$ : on obtient des neuvièmes.
:::

` + MULTIPLES + r`

$$\frac{2}{3} + \frac{1}{9} = \frac{2 \times 3}{3 \times 3} + \frac{1}{9} = \frac{6}{9} + \frac{1}{9} = \frac{7}{9}$$

$\dfrac{7}{9} < 1$ : la peinture de Lina tient dans un seul pot.

:::propriete
On écrit les fractions avec le **même dénominateur**, le plus grand. Puis on calcule avec les numérateurs.
:::

:::exemple Une soustraction, puis trois fractions
$$\frac{7}{8} - \frac{1}{2} = \frac{7}{8} - \frac{4}{8} = \frac{3}{8}$$
$$\frac{1}{2} + \frac{3}{4} - \frac{1}{8} = \frac{4}{8} + \frac{6}{8} - \frac{1}{8} = \frac{9}{8}$$
:::

:::question Dans $\dfrac{2}{3} + \dfrac{1}{9}$, peut-on changer seulement le $3$ en $9$ ?
Non : $\dfrac{2}{9}$ est plus petit que $\dfrac{2}{3}$. On multiplie en haut **et** en bas par $3$.
:::

:::remarque Pour aller plus loin
$\dfrac{3}{4} + \dfrac{2}{5}$ : ni $4$ ni $5$ n'est multiple de l'autre. On change alors les **deux** fractions. Voir la dernière méthode.
:::`
      },
      {
        title: '3. Avec un nombre entier',
        content: r`:::idee
Une unité, c'est $5$ cinquièmes, ou $9$ neuvièmes : $1 = \dfrac{5}{5} = \dfrac{9}{9}$.
:::

:::methode
On écrit l'entier avec le dénominateur de l'autre nombre. Puis on calcule.
:::

:::exemple
• $2 + \dfrac{3}{5} = \dfrac{10}{5} + \dfrac{3}{5} = \dfrac{13}{5}$, car $2$ unités font $10$ cinquièmes.
• $3 - \dfrac{1}{4} = \dfrac{12}{4} - \dfrac{1}{4} = \dfrac{11}{4}$.
• Pour aller de $\dfrac{5}{9}$ à $1$, il manque $\dfrac{9}{9} - \dfrac{5}{9} = \dfrac{4}{9}$.
:::

Dans un problème, le **tout** (tout le trajet) vaut $1$. Ce qui reste, c'est $1$ moins ce qui est pris.`
      },
      {
        title: '4. Multiplier une fraction par un entier',
        content: r`$3 \times \dfrac{2}{5}$, c'est trois fois $2$ cinquièmes.

` + PRODUIT + r`

On compte $6$ cinquièmes.

:::propriete
On multiplie **seulement** le numérateur par l'entier. Le dénominateur ne change pas.
$$3 \times \frac{2}{5} = \frac{3 \times 2}{5} = \frac{6}{5}$$
:::

:::exemple
$4 \times \dfrac{5}{6} = \dfrac{20}{6} = \dfrac{10}{3}$. Et $\dfrac{5}{6} \times 4$ donne aussi $\dfrac{10}{3}$.
:::

:::question Que se passe-t-il si on multiplie aussi le dénominateur ?
On obtient $\dfrac{3 \times 2}{3 \times 5} = \dfrac{6}{15}$. Mais $\dfrac{6}{15} = \dfrac{2}{5}$ : on n'a rien multiplié du tout.
:::

:::remarque Pour aller plus loin
Dans un calcul avec $\times$ et $+$, on multiplie d'abord. Cette règle s'apprend en 5e.
:::`
      },
      {
        title: '5. Prendre une fraction d\'une quantité',
        content: r`Quels sont les $\dfrac{3}{4}$ de $20$ € ?

` + QUANTITE + r`

Le **dénominateur** dit en combien de parts on partage : $20 \div 4 = 5$. Le **numérateur** dit combien on en prend : $5 \times 3 = 15$. C'est $15$ €.

:::propriete
Prendre $\dfrac{a}{b}$ d'une quantité, c'est la **multiplier** par $\dfrac{a}{b}$. On divise par $b$, puis on multiplie par $a$.
:::

:::exemple
• $\dfrac{3}{4} \times 20 = (20 \div 4) \times 3 = 15$.
• $\dfrac{3}{4}$ de $10$ m : on peut multiplier d'abord. $(10 \times 3) \div 4 = 30 \div 4 = 7{,}5$ m.
• $\dfrac{2}{3}$ d'heure : $60 \div 3 \times 2 = 40$ min.
:::

:::question Pour les $\dfrac{3}{4}$ de $20$, peut-on diviser $20$ par $3$ ?
Non. $20 \div 3$ partage en trois parts, donc en **tiers**. Pour des quarts, on divise par $4$.
:::`
      },
      {
        title: '6. Retrouver le tout',
        content: r`Les $\dfrac{3}{5}$ d'un trajet mesurent $18$ km. Quelle est la longueur du trajet ?

` + TOUT + r`

:::methode
On cherche d'abord **une** part, puis toutes les parts.
:::

:::exemple
$3$ parts font $18$ km, donc une part fait $18 \div 3 = 6$ km. Tout le trajet fait $5 \times 6 = 30$ km.

On vérifie : $\dfrac{3}{5}$ de $30$, c'est $30 \div 5 \times 3 = 18$.
:::

:::question Ici, on a divisé par le numérateur. Pourquoi ?
Parce que $18$ km, ce n'est pas le tout : ce sont déjà $3$ parts.
:::`
      },
      {
        title: '7. Choisir l\'opération, inventer un problème',
        content: r`| On cherche | On calcule |
|:--|:-:|
| ce que font deux parts ensemble | $+$ |
| ce qui reste, ou un écart | $-$ |
| plusieurs fois la même fraction | $\times$ |
| une fraction **d'une quantité** | $\times$ |

:::exemple Inventer un problème
• Pour $\dfrac{5}{8} \times 24$ : « Dans un car de $24$ élèves, les $\dfrac{5}{8}$ dorment. Combien d'élèves dorment ? » Réponse : $15$.
• Pour $\dfrac{2}{9} + \dfrac{5}{9}$ : « Tom peint $\dfrac{2}{9}$ d'un mur, Lina $\dfrac{5}{9}$. Quelle fraction du mur est peinte ? » Réponse : $\dfrac{7}{9}$.
:::

« Quelle fraction reste-t-il à peindre ? » demande une soustraction.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Additionner deux fractions de dénominateurs multiples',
        example: r`Calculer $\dfrac{2}{5} + \dfrac{7}{15}$.`,
        steps: [
          r`**Choisir le dénominateur.** $15 = 5 \times 3$ : on prend $15$.`,
          r`**Transformer une fraction.** $\dfrac{2}{5} = \dfrac{2 \times 3}{5 \times 3} = \dfrac{6}{15}$.`,
          r`**Additionner les numérateurs.** $\dfrac{6}{15} + \dfrac{7}{15} = \dfrac{13}{15}$.`,
          r`**Simplifier si possible.** Ici, on ne peut pas : le résultat est $\dfrac{13}{15}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une fraction d\'une quantité',
        example: r`Un club compte $36$ membres. Les $\dfrac{5}{9}$ sont des filles. Combien y a-t-il de filles ?`,
        steps: [
          r`**Partager.** Le dénominateur est $9$ : une part, c'est $36 \div 9 = 4$ membres.`,
          r`**Prendre les parts.** On prend $5$ parts, donc $5 \times 4 = 20$ filles.`,
          r`**Contrôler.** $\dfrac{5}{9}$ est plus petit que $1$, et $20$ est bien plus petit que $36$.`
        ]
      },
      {
        title: 'Méthode : Trouver la fraction qui reste',
        example: r`Un potager occupe $\dfrac{1}{4}$ d'un terrain et un verger $\dfrac{5}{12}$. Le reste est une pelouse. Quelle fraction occupe-t-elle ?`,
        steps: [
          r`**Réunir ce qui est pris.** $\dfrac{1}{4} + \dfrac{5}{12} = \dfrac{3}{12} + \dfrac{5}{12} = \dfrac{8}{12}$.`,
          r`**Écrire le tout.** Le terrain entier vaut $1 = \dfrac{12}{12}$.`,
          r`**Soustraire.** $\dfrac{12}{12} - \dfrac{8}{12} = \dfrac{4}{12} = \dfrac{1}{3}$. La pelouse occupe $\dfrac{1}{3}$ du terrain.`
        ]
      },
      {
        title: 'Méthode : Retrouver le tout à partir de ce qui reste',
        example: r`Zoé dépense les $\dfrac{2}{7}$ de ses économies. Il lui reste $30$ €. Combien avait-elle ?`,
        steps: [
          r`**Trouver la fraction qui reste.** $\dfrac{7}{7} - \dfrac{2}{7} = \dfrac{5}{7}$.`,
          r`**Calculer une part.** $5$ parts font $30$ €, donc une part fait $30 \div 5 = 6$ €.`,
          r`**Calculer le tout.** $7 \times 6 = 42$ €.`,
          r`**Vérifier.** $\dfrac{2}{7}$ de $42$ €, c'est $12$ €, et $42 - 12 = 30$ €.`
        ]
      },
      {
        title: 'Méthode : Additionner deux fractions de dénominateurs quelconques (pour aller plus loin)',
        example: r`Calculer $\dfrac{3}{4} + \dfrac{2}{5}$.`,
        steps: [
          r`**Chercher un multiple commun.** $4 \times 5 = 20$.`,
          r`**Transformer les deux fractions.** $\dfrac{3}{4} = \dfrac{15}{20}$ et $\dfrac{2}{5} = \dfrac{8}{20}$.`,
          r`**Additionner et contrôler.** $\dfrac{15}{20} + \dfrac{8}{20} = \dfrac{23}{20}$, qu'on ne peut pas simplifier.`
        ]
      }
    ],
    traps: [
      r`On n'additionne **jamais** les dénominateurs : $\dfrac{1}{4} + \dfrac{2}{4} = \dfrac{3}{4}$, et non $\dfrac{3}{8}$.`,
      r`$\dfrac{4}{5} + \dfrac{7}{10}$ ne fait pas $\dfrac{11}{15}$ : chaque fraction dépasse $\dfrac{1}{2}$, donc la somme dépasse $1$.`,
      r`$2 \times \dfrac{3}{5} = \dfrac{6}{5}$, et non $\dfrac{6}{10}$ : le dénominateur ne change pas.`
    ],
    recap: [
      r`**Même dénominateur** : on calcule avec les numérateurs, on garde le dénominateur.`,
      r`**Dénominateurs multiples** : on écrit d'abord les fractions avec le plus grand des deux.`,
      r`**Ce qui reste**, c'est $1$ moins ce qui est pris, avec $1 = \dfrac{4}{4} = \dfrac{9}{9}$.`,
      r`**Entier fois fraction** : on multiplie seulement le numérateur.`,
      r`**$\dfrac{a}{b}$ d'une quantité** : on divise par $b$, puis on multiplie par $a$.`,
      r`Par cœur : $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$ ; $\dfrac{3}{4} - \dfrac{1}{2} = \dfrac{1}{4}$ ; $\dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
