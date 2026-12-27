/**
 * Cours N1 : familles de nombres, fractions irréductibles, problèmes avec des fractions. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, cercle, polygone } = window.MathsGenerators.atelierFigures;

  // 1/3 entre deux graduations : trois droites, chacune agrandit dix fois un morceau de la précédente
  const X = (k) => 31 * k, HAUT = 82;
  const niveau = (y, debut, avant, apres, fin) => L(0, y, 310, y) + [...Array(11).keys()].map((k) => L(X(k), y - (k % 10 ? 5 : 8), X(k), y + (k % 10 ? 5 : 8))).join('')
    + T(X(3) + 6, y - 13, avant, { a: 'end', t: 13 }) + T(X(4) - 6, y - 13, apres, { a: 'start', t: 13 }) + T(-4, y + 24, debut, { a: 'start', t: 13 }) + T(314, y + 24, fin, { a: 'end', t: 13 })
    + cercle(X(10 / 3), y, 5.5, { fond: C.rouge, f: 1, c: C.rouge }) + T(X(10 / 3), y + 25, '1/3', { c: C.rouge, g: 700, h: 1 });
  const loupe = (y) => polygone([[X(3), y], [X(4), y], [310, y + HAUT], [0, y + HAUT]], { fond: C.bleu, f: 0.12, w: 0 }) + L(X(3), y, 0, y + HAUT, { c: C.bleu, w: 1.2, d: '5 4' }) + L(X(4), y, 310, y + HAUT, { c: C.bleu, w: 1.2, d: '5 4' });
  const ZOOM = fig('Trois droites graduées, chacune partagée en dix. La première va de 0,3 à 0,4. La deuxième agrandit le morceau de 0,33 à 0,34. La troisième agrandit le morceau de 0,333 à 0,334. Sur chacune, le point 1/3 est entre la troisième et la quatrième graduation, sans tomber sur l\'une d\'elles.',
    loupe(0) + loupe(HAUT) + niveau(0, '0,3', '0,33', '0,34', '0,4') + niveau(HAUT, '0,33', '0,333', '0,334', '0,34') + niveau(2 * HAUT, '0,333', '0,3333', '0,3334', '0,334'));

  // Les familles emboîtées : une ligne par famille, avec des exemples qui n'entrent pas dans la suivante
  const FAMILLE = [['tous les nombres', '√2 ; π'], ['rationnels', '1/3 ; −5/6'], ['décimaux', '2,35 ; −7/4'], ['entiers relatifs', '−4 ; −12'], ['entiers naturels', '0 ; 6 ; √49']];
  const FAMILLES = fig('Cinq rectangles emboîtés, du plus grand au plus petit : tous les nombres, rationnels, décimaux, entiers relatifs, entiers naturels. Dans la partie propre à chacun : √2 et π ; 1/3 et −5/6 ; 2,35 et −7/4 ; −4 et −12 ; 0, 6 et √49.',
    FAMILLE.map(([nom, ex], i) => rect(7 * i, 37 * i, 330 - 14 * i, 37 * (5 - i) + 7 * (4 - i), { fond: C.bleu, f: 0.09, c: C.bleu, w: 1.4 })
      + T(7 * i + 11, 37 * i + 24, nom, { a: 'start', t: 14, g: 700 }) + T(319 - 7 * i, 37 * i + 24, ex, { a: 'end', t: 15 })).join(''));

  // Une fraction du reste : bande de 4 parts, puis bande de 12 parts pour la méthode
  const parts = (n, w, couleur) => [...Array(n).keys()].map((i) => rect(i * w, 0, w, 40, Object.assign({ w: 1.3 }, couleur(i) ? { fond: couleur(i), f: 0.25 } : {}))).join('');
  const trait = (x1, x2, y, s, yt, c = C.encre) => L(x1, y, x2, y, { c, w: 1.6 }) + L(x1, y - 4, x1, y + 4, { c, w: 1.6 }) + L(x2, y - 4, x2, y + 4, { c, w: 1.6 }) + T((x1 + x2) / 2, yt, s, { c });
  const RESTE = fig('Bande partagée en quatre parts égales. La première, en bleu, est parcourue le matin. Les trois autres forment le reste, soit 3/4. Deux de ces trois parts, en orange, sont parcourues l\'après-midi : ce sont les 2/3 du reste. La dernière part n\'est pas coloriée.',
    parts(4, 80, (i) => (i ? i < 3 && C.orange : C.bleu)) + T(40, 25, 'matin') + trait(82, 238, -12, 'après-midi : 2/3 du reste', -22, C.orange) + trait(82, 318, 53, 'le reste : 3/4', 73));
  const ROMAN = fig('Bande partagée en douze parts égales. Les quatre premières, en bleu, sont lues lundi. Les trois suivantes, en orange, sont lues mardi. Les cinq dernières, non coloriées, représentent 150 pages.',
    parts(12, 26, (i) => (i < 4 ? C.bleu : i < 7 && C.orange)) + trait(1, 103, 53, 'lundi', 73) + trait(105, 181, 53, 'mardi', 73) + trait(183, 311, 53, '150 pages', 73));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['N1'] || {};
  window.MATHS_COURSES['N1'] = {
    title: 'N1 : Ensemble de nombres et fractions',
    domain: 'Nombres et Calculs',
    intro: r`Trois amis achètent une pizza à $10$ €. Pour partager le prix, on tape $10 \div 3$ : la calculatrice affiche $3{,}333333333$. Si chacun donne $3{,}33$ €, il manque $1$ centime. Où est-il passé ?

**La question du chapitre :** quels nombres peut-on écrire exactement avec une virgule, et comment calculer juste avec les autres ?`,
    prerequis: [
      { id: '4N2', pour: 'calculer avec des fractions, décomposer en facteurs premiers' },
      { id: '4N1', pour: 'le signe d\'un produit ou d\'un quotient' },
      { id: '4N4', pour: 'les racines carrées et les carrés parfaits' }
    ],
    objectives: [
      'Dire si un nombre est entier, décimal, rationnel ou irrationnel.',
      'Distinguer une valeur exacte d\'un arrondi.',
      'Rendre une fraction irréductible, et voir si c\'est un nombre décimal.',
      'Choisir l\'opération qui résout un problème.',
      'Enchaîner des calculs avec des fractions relatives.',
      'Démontrer une règle de calcul sur les fractions.'
    ],
    keyPoints: [
      {
        title: '1. Nombre décimal : la virgule s\'arrête',
        content: r`On connaît déjà les **entiers naturels** : $0$, $1$, $2$, $3$… En ajoutant leurs opposés, $-1$, $-2$, $-3$…, on obtient les **entiers relatifs**.

:::definition
Un nombre est **décimal** s'il peut s'écrire comme une fraction de dénominateur $1$, $10$, $100$, $1\,000$… Son écriture à virgule s'arrête.
:::

:::exemple
• $2{,}35 = \dfrac{235}{100}$ est décimal.
• $-\dfrac{7}{4} = -\dfrac{175}{100} = -1{,}75$ aussi.
• $\dfrac{18}{3} = 6 = \dfrac{6}{1}$ : c'est un entier, donc aussi un décimal.
:::`
      },
      {
        title: '2. Nombre rationnel : un quotient d\'entiers',
        content: r`:::definition
Un nombre est **rationnel** s'il peut s'écrire $\dfrac{a}{b}$, avec $a$ et $b$ entiers, et $b \neq 0$ (on ne divise jamais par $0$).
:::

Par exemple, $-\dfrac{5}{6} = \dfrac{-5}{6} = \dfrac{5}{-6}$ : le signe $-$ se place devant, en haut ou en bas.

Certains rationnels ne sont pas décimaux.

:::exemple Diviser $1$ par $3$
Il reste toujours $1$ : les $3$ continuent **sans fin**. On écrit $\dfrac{1}{3} = 0{,}333\ldots$
:::

Zoomons sur une droite graduée :

` + ZOOM + r`

À chaque zoom, $\dfrac{1}{3}$ tombe entre deux graduations, jamais dessus.

:::question A-t-on le droit d'écrire $\dfrac{1}{3} = 0{,}33$ ?
Non : $3 \times 0{,}33 = 0{,}99$, et non $1$. On écrit $\dfrac{1}{3} \approx 0{,}33$. De même, $3 \times 3{,}33 = 9{,}99$ : voilà le centime perdu.
:::

:::propriete
L'écriture à virgule d'un nombre rationnel s'arrête, ou bien se répète sans fin.
:::

:::exemple Diviser $2$ par $7$
Un reste non nul vaut $1$, $2$, $3$, $4$, $5$ ou $6$ : l'un d'eux finit par revenir, et tout recommence. $\dfrac{2}{7} = 0{,}285714\,285714\ldots$
:::`
      },
      {
        title: '3. Nombre irrationnel : ni l\'un, ni l\'autre',
        content: r`:::definition
Un nombre est **irrationnel** (ou « non rationnel ») s'il ne peut pas s'écrire comme le quotient de deux entiers.
:::

:::exemple On admet que ces nombres sont irrationnels
• $\pi$ ;
• $\sqrt{2}$, la diagonale d'un carré de côté $1$ ;
• $\sqrt{3}$, $\sqrt{5}$, $\sqrt{6}$… : la racine carrée d'un entier positif qui n'est pas un carré parfait.
:::

Leur écriture à virgule ne s'arrête pas et ne se répète pas. On garde $\sqrt{2}$ ou $\pi$ dans les calculs, et on arrondit à la fin.

:::attention La calculatrice ne montre pas tout
Pour $\sqrt{2}$, elle affiche $1{,}414213562$. Le carré de ce nombre se termine par un $4$, car $2 \times 2 = 4$ : il ne vaut pas $2$.
:::`
      },
      {
        title: '4. Classer un nombre',
        content: r`Ces familles sont emboîtées :

` + FAMILLES + r`

Un entier est aussi décimal, un décimal est aussi rationnel. Chaque exemple est placé dans la **plus petite** famille qui le contient. Pour la trouver, on simplifie d'abord : $\sqrt{49} = 7$ est un entier naturel.

:::remarque Pour aller plus loin
En seconde, chaque famille a une lettre : $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$. Le signe $\subset$ se lit « est contenu dans ».
:::`
      },
      {
        title: '5. Fraction irréductible et nombre décimal',
        content: r`:::definition
Une fraction est **irréductible** quand $1$ est le seul diviseur commun à son numérateur et à son dénominateur.
:::

On simplifie avec les facteurs premiers (chapitre N5) :
$$\frac{84}{90} = \frac{2 \times 2 \times 3 \times 7}{2 \times 3 \times 3 \times 5} = \frac{14}{15}$$

:::propriete
Une fraction **irréductible** est un nombre décimal si son dénominateur n'a pas d'autre facteur premier que $2$ et $5$. Sinon, elle n'en est pas un.
:::

:::exemple
• $\dfrac{7}{20}$ : $20 = 2 \times 2 \times 5$, c'est un décimal ($0{,}35$).
• $\dfrac{11}{30}$ : $30 = 2 \times 3 \times 5$, ce n'en est pas un, à cause du $3$.
:::

:::demonstration Pourquoi $2$ et $5$ ?
$10 = 2 \times 5$, donc $10$, $100$, $1\,000$… n'ont que des facteurs $2$ et $5$. Simplifier n'en ajoute pas d'autres. Dans l'autre sens, on complète : $20 \times 5 = 100$.
:::

:::question $12$ est un multiple de $3$. Le nombre $\dfrac{9}{12}$ est-il décimal ?
Oui : $\dfrac{9}{12} = \dfrac{3}{4} = 0{,}75$. On simplifie **avant** de regarder le dénominateur.
:::`
      },
      {
        title: '6. Choisir la bonne opération',
        content: r`Les règles sont celles de 4e. La question dit quelle règle choisir.

| On cherche… | On calcule |
|---|---|
| ce qu'il y a en tout, ce qui reste | $+$ ou $-$, avec un même dénominateur |
| une fraction **de** quelque chose | $\times$, en haut et en bas |
| combien de fois, combien pour **un** | $\div$, donc on multiplie par l'inverse |

:::exemple Une gourde contient $\dfrac{3}{4}$ L
• On en boit $\dfrac{1}{5}$ L. Il reste $\dfrac{3}{4} - \dfrac{1}{5} = \dfrac{15}{20} - \dfrac{4}{20} = \dfrac{11}{20}$ L.
• On en boit **un cinquième**, soit $\dfrac{1}{5} \times \dfrac{3}{4} = \dfrac{3}{20}$ L.
• On la verse dans des verres de $\dfrac{1}{8}$ L : on en remplit $\dfrac{3}{4} \div \dfrac{1}{8} = \dfrac{3}{4} \times 8 = 6$.
:::

Sur cette bande, on marche $\dfrac{1}{4}$ d'un trajet le matin, puis les $\dfrac{2}{3}$ **du reste** l'après-midi :

` + RESTE + r`

:::attention « Du reste » n'est pas « du total »
L'après-midi, on fait $\dfrac{2}{3} \times \dfrac{3}{4} = \dfrac{1}{2}$ du trajet, et non $\dfrac{2}{3}$.
:::`
      },
      {
        title: '7. Enchaîner les calculs',
        content: r`:::methode Dans quel ordre ?
Les parenthèses, puis les puissances, puis $\times$ et $\div$, enfin $+$ et $-$. Un grand trait de fraction remplace deux parenthèses : on calcule le haut, puis le bas, puis on divise.
:::

:::exemple Un quotient à étages
$$\frac{\ \dfrac{1}{4} + \dfrac{1}{3}\ }{\dfrac{5}{8}} = \frac{7}{12} \div \frac{5}{8} = \frac{7}{12} \times \frac{8}{5} = \frac{14}{15}$$
:::

:::exemple Le milieu de deux points
Son abscisse est la **moyenne** des deux abscisses. Pour $-\dfrac{1}{2}$ et $\dfrac{4}{3}$ :
$$\left(-\frac{1}{2} + \frac{4}{3}\right) \div 2 = \frac{5}{6} \times \frac{1}{2} = \frac{5}{12}$$
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver la nature d\'un nombre',
        example: r`Quelle est la nature la plus précise de $-\dfrac{36}{9}$, $\dfrac{33}{24}$, $\dfrac{35}{63}$ et $\sqrt{30}$ ?`,
        steps: [
          r`**Simplifier.** $-\dfrac{36}{9} = -4$ : c'est un entier relatif. $\dfrac{33}{24} = \dfrac{11}{8}$ et $\dfrac{35}{63} = \dfrac{5}{9}$.`,
          r`**Décomposer les dénominateurs.** $8 = 2 \times 2 \times 2$ : $\dfrac{11}{8}$ est décimal. $9 = 3 \times 3$ : à cause du $3$, $\dfrac{5}{9}$ est rationnel, mais pas décimal.`,
          r`**Tester la racine carrée.** $5^2 = 25$ et $6^2 = 36$ : $30$ n'est pas un carré parfait, donc $\sqrt{30}$ est irrationnel.`
        ]
      },
      {
        title: 'Méthode : Enchaîner des calculs avec des fractions',
        example: r`Calculer $A = \dfrac{1}{2} - \dfrac{2}{9} \div \left(-\dfrac{4}{15}\right)$.`,
        steps: [
          r`**Repérer la priorité.** La division passe avant la soustraction.`,
          r`**Multiplier par l'inverse.** Le quotient est négatif : $-\dfrac{2}{9} \times \dfrac{15}{4}$.`,
          r`**Simplifier avant de multiplier.** $-\dfrac{2 \times 3 \times 5}{3 \times 3 \times 2 \times 2} = -\dfrac{5}{6}$.`,
          r`**Soustraire.** $A = \dfrac{1}{2} - \left(-\dfrac{5}{6}\right) = \dfrac{3}{6} + \dfrac{5}{6} = \dfrac{8}{6}$.`,
          r`**Donner une fraction irréductible.** $A = \dfrac{4}{3}$.`
        ]
      },
      {
        title: 'Méthode : Retrouver le tout avec une fraction du reste',
        example: r`Nora lit $\dfrac{1}{3}$ d'un roman lundi, puis les $\dfrac{3}{8}$ **du reste** mardi. Il lui reste $150$ pages. Combien de pages ce roman a-t-il ?

` + ROMAN,
        steps: [
          r`**Calculer le premier reste.** $1 - \dfrac{1}{3} = \dfrac{2}{3}$ du roman.`,
          r`**Prendre la fraction de ce reste.** Mardi : $\dfrac{3}{8} \times \dfrac{2}{3} = \dfrac{1}{4}$ du roman.`,
          r`**Calculer le dernier reste.** $\dfrac{2}{3} - \dfrac{1}{4} = \dfrac{8}{12} - \dfrac{3}{12} = \dfrac{5}{12}$ du roman, soit $150$ pages.`,
          r`**Remonter au tout.** $\dfrac{1}{12}$ du roman, c'est $150 \div 5 = 30$ pages. Le roman a $12 \times 30 = 360$ pages.`,
          r`**Contrôler.** $120 + 90 + 150 = 360$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une règle sur les fractions',
        example: r`Soit $a$, $b$ et $c$ trois nombres, avec $c \neq 0$. Démontrer que $\dfrac{a}{c} + \dfrac{b}{c} = \dfrac{a + b}{c}$.`,
        steps: [
          r`**Rappeler la définition.** $\dfrac{a}{c}$ est le nombre qui, multiplié par $c$, donne $a$. De même pour $\dfrac{b}{c}$ et $b$.`,
          r`**Multiplier la somme par $c$.** On développe : $c \times \left(\dfrac{a}{c} + \dfrac{b}{c}\right) = c \times \dfrac{a}{c} + c \times \dfrac{b}{c} = a + b$.`,
          r`**Conclure.** Multipliée par $c$, la somme donne $a + b$. Par définition, elle est donc égale à $\dfrac{a + b}{c}$.`
        ]
      }
    ],
    traps: [
      r`**Se fier à la virgule.** $0{,}272727\ldots$ ne s'arrête pas : il n'est pas décimal. Mais il se répète : c'est un rationnel, $\dfrac{3}{11}$.`,
      r`**Additionner les dénominateurs.** Ils donnent la **taille** des parts, pas leur nombre. $\dfrac{1}{2} + \dfrac{1}{4}$ ne vaut pas $\dfrac{2}{6}$, plus petit que $\dfrac{1}{2}$.`,
      r`**Confondre opposé et inverse.** L'opposé de $\dfrac{2}{9}$ est $-\dfrac{2}{9}$, son inverse est $\dfrac{9}{2}$.`
    ],
    recap: [
      r`**Décimal** : l'écriture à virgule s'arrête.`,
      r`**Rationnel** : quotient de deux entiers. L'écriture à virgule s'arrête, ou se répète.`,
      r`**Irrationnel** : tout autre nombre, comme $\sqrt{2}$ ou $\pi$.`,
      r`**Irréductible** : $1$ est le seul diviseur commun. C'est un décimal si le dénominateur n'a que des facteurs $2$ et $5$.`,
      r`$+$ et $-$ : même dénominateur. $\times$ : en haut et en bas. $\div$ : on multiplie par l'inverse.`,
      r`Une fraction **du reste** : on multiplie par ce qui reste, pas par le tout.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
