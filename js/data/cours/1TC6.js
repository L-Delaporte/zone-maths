/**
 * Cours 1TC6 : croissance exponentielle, suites géométriques et taux moyen. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, repere, cercle, T, fig, rect, fleche } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const pts = (n, f, c) => ({ X, Y }) => range(n).map((k) => cercle(X(k), Y(f(k)), 3.6, { fond: c, f: 1, c, w: 1 })).join('');

  // 1 000 € au départ : + 80 € par an, ou + 8 % par an
  const LIN = (n) => 1000 + 80 * n, EXP = (n) => 1000 * 1.08 ** n;
  const DEUX = repere({
    x: [0, 26], y: [0, 7000], pasX: 5, pasY: 1000,
    plus: (o) => pts(26, LIN, C.bleu)(o) + pts(26, EXP, C.rouge)(o) + T(o.X(15), o.Y(5500), '+ 8 % par an', { c: C.rouge, t: 15 }) + T(o.X(20), o.Y(1500), '+ 80 € par an', { c: C.bleu, t: 15 }) + T(o.X(26), o.Y(0) + 34, 'années', { a: 'end', t: 14 }) + T(o.X(0) + 8, o.Y(7000) - 2, 'capital (€)', { a: 'start', t: 14 }),
    dit: 'Capital en euros selon le nombre d\'années, de 0 à 25 ans, deux séries de points qui partent toutes les deux de 1 000 €. Avec 80 € de plus par an, les points sont alignés et arrivent à 3 000 € au bout de 25 ans. Avec 8 % de plus par an, les deux séries sont presque confondues les premières années, puis les points montent de plus en plus vite et arrivent à environ 6 850 € au bout de 25 ans.'
  });

  // Passer d'une valeur à la suivante : la chaîne des multiplications
  const CHAINE = fig('Quatre cases reliées par des flèches : u(0), u(1), u(2), u(3). Chaque flèche porte la mention « fois q ».',
    range(4).map((k) => rect(k * 88, 26, 50, 34, { fond: C.bleu, f: 0.16, c: C.bleu, w: 2 }) + T(k * 88 + 25, 48, `u(${k})`, { t: 15 })).join('')
    + range(3).map((k) => fleche([k * 88 + 53, 43], [k * 88 + 85, 43], { c: C.rouge }) + T(k * 88 + 69, 18, '× q', { t: 15, c: C.rouge })).join(''));

  // Deux courbes x -> a^x, avec les points de la suite
  const COURBES = repere({
    x: [0, 5.4], y: [0, 8], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => 1.5 ** x, c: C.rouge, a: 5 }, { f: (x) => 0.6 ** x, c: C.bleu, a: 5 }],
    plus: (o) => pts(6, (k) => 1.5 ** k, C.rouge)(o) + pts(6, (k) => 0.6 ** k, C.bleu)(o) + T(o.X(2.9), o.Y(5.4), 'y = 1,5ˣ', { c: C.rouge, t: 16 }) + T(o.X(4.1), o.Y(0.9), 'y = 0,6ˣ', { c: C.bleu, t: 16 }),
    dit: 'Deux courbes tracées pour x de 0 à 5, qui partent du même point (0 ; 1). La courbe d\'équation y = 1,5 puissance x monte de plus en plus vite : elle passe par (2 ; 2,25), (4 ; 5,06) et (5 ; 7,59). La courbe d\'équation y = 0,6 puissance x descend et se rapproche de l\'axe horizontal sans le toucher : elle passe par (1 ; 0,6) et (2 ; 0,36). Sur chaque courbe, des points marquent les abscisses entières.'
  });

  const PYTHON = '```python\nu = 600\nn = 0\nwhile u >= 200:\n    u = u * 0.75\n    n = n + 1\nprint(n)\n```';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1TC6'] || {};
  window.MATHS_COURSES['1TC6'] = {
    title: '1TC6 : Croissance exponentielle : suites géométriques et taux moyen',
    domain: 'Analyse et Fonctions',
    intro: r`On place $1\,000$ €. Vaut-il mieux gagner $80$ € par an, ou $8\,\%$ par an ? La première année, c'est pareil. Et au bout de $25$ ans ?

**La question du chapitre :** que se passe-t-il quand une quantité augmente, ou diminue, toujours **du même pourcentage** ?`,
    prerequis: [
      { id: '1TC1', pour: 'taux d\'évolution et coefficient multiplicateur' },
      { id: '1TC4', pour: 'suites arithmétiques, croissance linéaire' },
      { id: '4N3', pour: 'puissances d\'un nombre' }
    ],
    objectives: [
      'Distinguer croissance linéaire et exponentielle.',
      'Passer d\'un taux à la raison d\'une suite géométrique, et calculer un terme.',
      r`Connaître les variations de $x \mapsto a^x$ et calculer avec des exposants décimaux.`,
      'Calculer un taux d\'évolution moyen.',
      'Trouver un seuil (tableau, graphique, Python).'
    ],
    keyPoints: [
      {
        title: '1. Une somme fixe ou un pourcentage fixe ?',
        content: r`` + DEUX + r`

Avec $80$ € par an, les points sont alignés. Avec $8\,\%$ par an, ils montent **de plus en plus vite**.

:::definition
• Croissance **linéaire** : on **ajoute** le même nombre à chaque étape.
• Croissance **exponentielle** : on **multiplie** par le même nombre strictement positif à chaque étape. Le taux d'évolution est constant.
:::

:::exemple Reconnaître le modèle
| Année | $0$ | $1$ | $2$ |
|---|---|---|---|
| Adhérents | $250$ | $300$ | $360$ |

• On ajoute $50$, puis $60$ : ce n'est pas linéaire.
• $\dfrac{300}{250} = \dfrac{360}{300} = 1{,}2$ : on multiplie par $1{,}2$. La croissance est exponentielle, de $20\,\%$ par an.
:::

:::question Gagner $8\,\%$ par an, est-ce gagner $80$ € chaque année ?
Seulement la première. Ensuite, on gagne $8\,\%$ de $1\,080$ €, soit $86{,}40$ €.
:::

Si le taux est positif, l'exponentielle finit toujours par dépasser le linéaire (admis).`
      },
      {
        title: '2. Du taux au coefficient, et retour',
        content: r`:::propriete
• Augmenter de $t\,\%$, c'est multiplier par $1 + \dfrac{t}{100}$.
• Diminuer de $t\,\%$, c'est multiplier par $1 - \dfrac{t}{100}$.
:::

:::exemple
• $-15\,\%$ : $\times 0{,}85$
• $+180\,\%$ : $\times 2{,}8$

Dans l'autre sens, on retranche $1$ : $0{,}92 - 1 = -0{,}08$, c'est une baisse de $8\,\%$.
:::

:::question Multiplier par $0{,}3$, est-ce baisser de $30\,\%$ ?
Non : il **reste** $30\,\%$. La baisse est de $70\,\%$.
:::`
      },
      {
        title: '3. Les suites géométriques',
        content: r`$u(0)$ est la valeur de départ, $u(n)$ la valeur après $n$ étapes.

` + CHAINE + r`

:::definition
Une suite $u$ à termes strictement positifs est **géométrique** de raison $q > 0$ si, pour tout entier naturel $n$ :
$$u(n+1) = q \times u(n)$$
:::

:::propriete Calculer directement un terme
$$u(n) = u(0) \times q^n$$
À partir d'un autre terme, on compte les étapes : $u(n) = u(1) \times q^{n-1}$, ou $u(5) = u(3) \times q^2$.
:::

:::demonstration
$u(1) = u(0) \times q$, puis $u(2) = u(1) \times q = u(0) \times q^2$. Après $n$ étapes, on a multiplié $n$ fois par $q$.
:::

:::exemple Une forêt qui recule
Elle mesure $800$ ha et perd $6\,\%$ par an : $u(n) = 800 \times 0{,}94^n$. Après $3$ ans, $u(3) \approx 664$ ha.
:::

:::propriete Sens de variation
La suite est croissante si $q > 1$, constante si $q = 1$, décroissante si $0 < q < 1$ : multiplier un nombre positif par $q < 1$ le rend plus petit.
:::

:::question Après dix baisses de $10\,\%$, reste-t-il quelque chose ?
Oui, environ $35\,\%$, car $0{,}9^{10} \approx 0{,}35$. On n'atteint jamais $0$.
:::

:::attention Un terme ou un total ?
Si $5$, puis $10$, puis $20$ personnes apprennent une nouvelle, le total est la **somme** des termes : $35$.
:::`
      },
      {
        title: r`4. Les fonctions $x \mapsto a^x$`,
        content: r`Et après six mois ? On relie les points par une courbe.

` + COURBES + r`

:::definition
Pour $a > 0$, la fonction $x \mapsto a^x$, définie sur $\left[0 ; +\infty\right[$, prolonge la suite $n \mapsto a^n$.
:::

:::propriete
• $a^x > 0$ et $a^0 = 1$ : la courbe passe par $\left(0 ; 1\right)$.
• La fonction est croissante si $a > 1$, constante si $a = 1$, décroissante si $0 < a < 1$.
• Si $k > 0$, $x \mapsto k \times a^x$ varie dans le même sens. Sa courbe passe par $\left(0 ; k\right)$ et $\left(1 ; k \times a\right)$.
:::

:::exemple Une fraction d'année
On place $1\,500$ € à $4\,\%$ par an. Six mois, c'est $x = 0{,}5$ : $1\,500 \times 1{,}04^{0{,}5} \approx 1\,529{,}71$ €.
:::`
      },
      {
        title: '5. Calculer avec des exposants décimaux',
        content: r`:::propriete Règles (admises)
Pour $a > 0$, $b > 0$, $x \geqslant 0$ et $y \geqslant 0$ :
• $a^x \times a^y = a^{x+y}$ et $\left(a^x\right)^y = a^{x \times y}$
• $\dfrac{a^x}{a^y} = a^{x-y}$ si $x \geqslant y$, et $(a \times b)^x = a^x \times b^x$
:::

:::exemple
• $3^{1{,}7} \times 3^{0{,}3} = 3^2 = 9$
• $\dfrac{2^{5{,}1}}{2^{2{,}1}} = 2^3 = 8$
• $\left(3^{0{,}2}\right)^{10} = 3^2 = 9$
:::

:::definition L'exposant $\dfrac{1}{n}$
Pour $a > 0$ et $n$ entier non nul, $a^{\frac{1}{n}}$ est **le nombre positif dont la puissance $n$ vaut $a$**. En particulier, $a^{\frac{1}{2}} = \sqrt{a}$.
:::

:::exemple
$216^{\frac{1}{3}} = 6$, car $6^3 = 216$ (ce n'est pas $216 \div 3$). À la calculatrice, avec des parenthèses : 216^(1/3).
:::`
      },
      {
        title: '6. Le taux d\'évolution moyen',
        content: r`:::definition
Le **taux moyen** est le taux qui, répété à **chaque** période, donne la même évolution globale.
:::

:::propriete
Si une quantité est multipliée en tout par $C$ en $n$ périodes, le taux moyen est :
$$t_m = C^{\frac{1}{n}} - 1$$
:::

:::demonstration
On applique $n$ fois le coefficient $1 + t_m$, donc $\left(1 + t_m\right)^n = C$ et $1 + t_m = C^{\frac{1}{n}}$.
:::

:::exemple
Un loyer augmente de $12\,\%$ en $5$ ans : $1{,}12^{\frac{1}{5}} \approx 1{,}023$. La hausse moyenne est d'environ $2{,}3\,\%$ par an.

À l'inverse, $0{,}7\,\%$ par mois donne $1{,}007^{12} \approx 1{,}087$ en un an : environ $+8{,}7\,\%$.
:::

:::question Un prix prend $30\,\%$, puis perd $30\,\%$. Le taux moyen est-il nul ?
Non : $1{,}3 \times 0{,}7 = 0{,}91$ et $\sqrt{0{,}91} \approx 0{,}954$. Il est d'environ $-4{,}6\,\%$.
:::

:::remarque La valeur du milieu
De $100$ à $400$ en deux ans, au même taux, on double chaque année. Au milieu, on est à $200$, pas à $250$.
:::`
      },
      {
        title: '7. Trouver un seuil',
        content: r`Une tablette achetée $600$ € perd $25\,\%$ de sa valeur par an. Quand vaudra-t-elle moins de $200$ € ?

:::methode Calculer les termes jusqu'à passer le seuil
| Années | $2$ | $3$ | $4$ |
|---|---|---|---|
| Valeur (€) | $337{,}5$ | $253{,}1$ | $189{,}8$ |

$253{,}1 \geqslant 200$, mais $189{,}8 < 200$ : au bout de $4$ ans.
:::

En Python, la boucle continue **tant que** le seuil n'est pas franchi :

` + PYTHON + r`

Pour une hausse, on écrirait **while u <= seuil**. Sur un graphique, on cherche le premier point qui passe le seuil.

:::propriete La demi-vie
Si une quantité est divisée par $2$ toutes les $T$ heures, elle vaut au bout de $t$ heures :
$$m(t) = m(0) \times 0{,}5^{\frac{t}{T}}$$
:::

:::question La caféine est divisée par $2$ en $5$ h. A-t-elle disparu au bout de $10$ h ?
Non : de $120$ mg, on passe à $60$ mg, puis à $30$ mg.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un terme d\'une suite géométrique',
        example: r`Un village de $5\,000$ habitants en 2026 grandit de $4\,\%$ par an. Que prévoir en 2028 ?`,
        steps: [
          r`**Trouver la raison.** $q = 1 + 0{,}04 = 1{,}04$.`,
          r`**Écrire la formule.** Avec $u(0)$ en 2026, $u(n) = 5\,000 \times 1{,}04^n$.`,
          r`**Compter les étapes et calculer.** 2028, c'est $n = 2$ : $5\,000 \times 1{,}04^2 = 5\,408$ habitants.`
        ]
      },
      {
        title: 'Méthode : Retrouver la raison ou le premier terme',
        example: r`Une suite géométrique à termes positifs vérifie $u(2) = 60$ et $u(4) = 15$. Trouver $q$ et $u(0)$.`,
        steps: [
          r`**Compter les étapes.** $u(4) = u(2) \times q^2$, donc $q^2 = 15 \div 60 = 0{,}25$.`,
          r`**Trouver le nombre positif.** $q = \sqrt{0{,}25} = 0{,}5$.`,
          r`**Revenir en arrière en divisant.** $u(0) = u(2) \div q^2 = 60 \div 0{,}25 = 240$.`
        ]
      },
      {
        title: 'Méthode : Calculer un taux d\'évolution moyen',
        example: r`Les ventes d'un journal ont baissé de $48{,}8\,\%$ en $3$ ans. Quel est le taux annuel moyen ?`,
        steps: [
          r`**Calculer le coefficient global.** $C = 1 - 0{,}488 = 0{,}512$. Ou le produit des coefficients annuels, si on les connaît.`,
          r`**Prendre la puissance $\dfrac{1}{n}$.** $0{,}512^{\frac{1}{3}} = 0{,}8$, car $0{,}8^3 = 0{,}512$.`,
          r`**Revenir au taux.** $0{,}8 - 1 = -0{,}2$ : une baisse moyenne de $20\,\%$ par an.`
        ]
      },
      {
        title: 'Méthode : Simplifier avec les propriétés des puissances',
        example: r`Calculer sans calculatrice $A = 2^{1{,}3} \times 2^{0{,}7}$ et $B = 36^{1{,}5}$.`,
        steps: [
          r`**Utiliser la bonne règle.** Pour un produit, on additionne les exposants : $A = 2^{2} = 4$.`,
          r`**Séparer un entier et $0{,}5$.** $B = 36^1 \times 36^{0{,}5}$.`,
          r`**Passer à la racine carrée.** $36^{0{,}5} = \sqrt{36} = 6$, donc $B = 36 \times 6 = 216$.`
        ]
      }
    ],
    traps: [
      r`Une hausse de $5\,\%$ par an pendant $3$ ans n'est pas une hausse de $15\,\%$ : $1{,}05^3 \approx 1{,}158$.`,
      r`Le taux moyen n'est ni la moyenne des taux, ni le taux global divisé par $n$.`,
      r`$50 \times 2^3$ n'est pas $100^3$ : la puissance se calcule d'abord.`
    ],
    recap: [
      r`**Linéaire** : on ajoute le même nombre. **Exponentielle** : on multiplie par le même nombre.`,
      r`**Suite géométrique** : $u(n+1) = q \times u(n)$ et $u(n) = u(0) \times q^n$.`,
      r`Croissante si $q > 1$, décroissante si $0 < q < 1$ ; de même pour $x \mapsto a^x$.`,
      r`**Taux moyen** : $C^{\frac{1}{n}} - 1$, où $C$ est le coefficient global.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
