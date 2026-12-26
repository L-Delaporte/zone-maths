/**
 * Cours Org1 : notion de fonction, image et antécédents. Format : README, « Cours ». Contenu original.
 * Sur les figures : en bleu, la recherche d'une image ; en rouge, celle des antécédents.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, cercle, fleche, L, T, repere } = window.MathsGenerators.atelierFigures;

  // Machine à deux étapes : ajouter 3, puis multiplier par 2
  const boite = (x, s) => rect(x, -6, 46, 92, { fond: C.bleu, f: 0.14 }) + T(x + 23, 46, s, { t: 16, g: 700 });
  const passage = (y, textes, c) => [8, 133, 281].map((x, i) => T(x, y + 5, textes[i], { c, t: 15 })).join('') + [[18, 40], [88, 109], [157, 177], [225, 247]].map(([a, b]) => fleche([a, y], [b, y], { w: 1.6, c })).join('');
  const MACHINE = fig('Machine à deux étapes : la première boîte ajoute 3, la deuxième multiplie par 2. Ligne du haut : x entre, devient x + 3, puis 2(x + 3). Ligne du bas : 5 entre, devient 8, puis 16.',
    T(8, -16, 'départ', { t: 12, c: C.gris }) + T(281, -16, 'arrivée', { t: 12, c: C.gris }) + boite(42, '+ 3') + boite(179, '× 2') + passage(18, ['x', 'x + 3', '2(x + 3)']) + passage(66, ['5', '8', '16'], C.bleu));

  // Aller et retour entre 5 et 16
  const bulle = (x, s, mot) => cercle(x, 40, 23, { w: 2 }) + T(x, 46, s, { t: 17, g: 700 }) + T(x, 82, mot, { t: 12, c: C.gris });
  const DEUX_SENS = fig('À gauche, le nombre de départ 5. À droite, le nombre d\'arrivée 16. Une flèche bleue va de 5 à 16 : 16 est l\'image de 5. Une flèche rouge revient de 16 à 5 : 5 est un antécédent de 16.',
    bulle(22, '5', 'départ') + bulle(288, '16', 'arrivée') + fleche([52, 31], [258, 31], { c: C.bleu, w: 2.4 }) + T(155, 20, '16 est l\'image de 5', { c: C.bleu })
    + fleche([258, 50], [52, 50], { c: C.rouge, w: 2.4 }) + T(155, 71, '5 est un antécédent de 16', { c: C.rouge }));

  // Hauteur du ballon : h(t) = 20t - 5t²
  const h = (t) => 20 * t - 5 * t * t;
  const pointille = { w: 1.6, d: '5 4' };
  const ballon = (dit, points, plus) => repere({ x: [0, 4.5], y: [0, 23], pasX: 1, pasY: 5, courbes: [{ f: h, de: 0, a: 4, c: C.encre }], points, dit, plus: (P) => T(P.X(0) + 9, P.Y(23) - 4, 'hauteur (en m)', { a: 'start', t: 12, c: C.gris }) + T(P.X(4.5) + 8, P.Y(0) + 32, 'temps (en s)', { a: 'end', t: 12, c: C.gris }) + plus(P) });
  const COURBE = ballon('Repère : le temps en secondes sur l\'axe horizontal, la hauteur en mètres sur l\'axe vertical. Courbe passant par les points (0 ; 0), (1 ; 15), (2 ; 20), (3 ; 15) et (4 ; 0). Le point (1 ; 15) est relié par des pointillés à 1 sur l\'axe horizontal et à 15 sur l\'axe vertical.',
    [[0, 0], [1, 15], [2, 20], [3, 15], [4, 0]].map(([x, y]) => [x, y, '', C.violet]), ({ X, Y }) => L(X(1), Y(0), X(1), Y(15), { c: C.violet, ...pointille }) + L(X(1), Y(15), X(0), Y(15), { c: C.violet, ...pointille }) + T(X(1) + 12, Y(15) + 6, '(1 ; 15)', { a: 'start', c: C.violet, h: 1 }));
  const LECTURE = ballon('La même courbe. En bleu : une flèche monte de 2, sur l\'axe horizontal, jusqu\'à la courbe, puis une autre va jusqu\'à 20 sur l\'axe vertical. En rouge : une ligne horizontale part de 15, sur l\'axe vertical, et rencontre la courbe en deux points ; deux flèches descendent de ces points jusqu\'à 1 et 3 sur l\'axe horizontal.',
    [[2, 20, '', C.bleu], [1, 15, '', C.rouge], [3, 15, '', C.rouge]], ({ X, Y }) => fleche([X(2), Y(0)], [X(2), Y(20) + 4], { c: C.bleu, w: 2.2 }) + fleche([X(2), Y(20)], [X(0), Y(20)], { c: C.bleu, w: 2.2 })
      + L(X(0), Y(15), X(3), Y(15), { c: C.rouge, w: 2.2 }) + [1, 3].map((x) => fleche([X(x), Y(15)], [X(x), Y(0)], { c: C.rouge, w: 2.2 })).join(''));

  // Courbe de la méthode de lecture : trois antécédents de 4 ; la ligne rouge s'interrompt pour laisser lire « 4 » sur l'axe
  const k = (x) => 0.5 * (x + 1) * (x - 1) * (x - 3) + 4;
  const METHODE = repere({ x: [-2, 4], y: [0, 7], pasX: 1, pasY: 1, courbes: [{ f: k, c: C.encre }], points: [[2, 2.5, '', C.bleu], [-1, 4, '', C.rouge], [1, 4, '', C.rouge], [3, 4, '', C.rouge]],
    dit: 'Courbe d\'une fonction f, pour x entre −2 et 4. En bleu : une flèche monte de 2, sur l\'axe horizontal, jusqu\'à la courbe, puis une autre va jusqu\'à 2,5 sur l\'axe vertical. En rouge : l\'horizontale tracée à la hauteur 4 rencontre la courbe en trois points, et trois flèches en descendent jusqu\'à −1, 1 et 3 sur l\'axe horizontal.',
    plus: ({ X, Y }) => L(X(-1), Y(4), X(0) - 19, Y(4), { c: C.rouge, w: 2.2 }) + L(X(0), Y(4), X(3), Y(4), { c: C.rouge, w: 2.2 }) + [-1, 1, 3].map((x) => fleche([X(x), Y(4)], [X(x), Y(0)], { c: C.rouge, w: 2.2 })).join('') + fleche([X(2), Y(0)], [X(2), Y(2.5) + 4], { c: C.bleu, w: 2.2 }) + fleche([X(2), Y(2.5)], [X(0), Y(2.5)], { c: C.bleu, w: 2.2 }) });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['Org1'] || {};
  window.MATHS_COURSES['Org1'] = {
    title: 'Org1 : Notion de fonction',
    domain: 'Organisation et Fonctions',
    intro: r`On tire un ballon vers le ciel. Jusqu'à ce qu'il retombe, sa hauteur en mètres, $t$ secondes après le tir, est $h(t) = 20t - 5t^2$. À quelle hauteur est-il au bout de $2$ secondes ? Quand est-il à $15$ m du sol ?

**La question du chapitre :** ici, la hauteur dépend du temps : on l'exprime **en fonction du temps**. Quand une grandeur dépend d'une autre, comment passer de l'une à l'autre, dans les deux sens ?`,
    prerequis: [
      { id: '4P2', pour: 'traduire un programme de calcul par une formule' },
      { id: '5G1', pour: 'lire les coordonnées d\'un point dans un repère' },
      { id: '4N1', pour: 'calculer avec des nombres négatifs' },
      { id: 'N4', pour: 'résoudre une équation, par exemple $4x - 7 = 13$ ou $x^2 = 16$' }
    ],
    objectives: [
      'Savoir qu\'une fonction associe à un nombre un seul résultat.',
      'Distinguer l\'image (l\'arrivée) d\'un antécédent (le départ).',
      'Calculer une image, déterminer un antécédent par une équation.',
      'Lire une image et des antécédents dans un tableau et sur une courbe.',
      'Passer d\'un programme à une formule, à un tableau, à une courbe.',
      'Traduire une situation par une fonction et interpréter un résultat.'
    ],
    keyPoints: [
      {
        title: '1. Une fonction : un nombre entre, un seul nombre sort',
        content: r`:::idee
Une fonction est comme une machine : on y met un nombre, elle donne **un seul** résultat.
:::

La machine ci-dessous ajoute $3$, puis multiplie par $2$.

` + MACHINE + r`

Avec $5$, on obtient $8$, puis $16$. Avec un nombre $x$, on obtient $2(x + 3)$.

:::definition Fonction
Une **fonction** $f$ associe à un nombre $x$ un **unique** nombre, noté $f(x)$ : on lit « $f$ de $x$ ». La lettre $x$ s'appelle la **variable**.
:::

:::exemple Deux écritures pour la même machine
• $f(x) = 2(x + 3)$.
• $f : x \longmapsto 2(x + 3)$, qui se lit « à $x$, la fonction $f$ associe $2(x + 3)$ ».
:::

:::question Dans $f(5)$, multiplie-t-on $f$ par $5$ ?
Non. $f$ n'est pas un nombre : c'est le nom de la fonction. $f(5)$ est le résultat obtenu quand on part de $5$. Ici, $f(5) = 16$.
:::`
      },
      {
        title: '2. Image et antécédent : l\'aller et le retour',
        content: r`:::definition
Quand $f(a) = b$ :
• $b$ est **l'image** de $a$ par $f$ ;
• $a$ est **un antécédent** de $b$ par $f$.
:::

Avec la machine précédente, $f(5) = 16$ :

` + DEUX_SENS + r`

:::exemple Quatre phrases qui disent $f(5) = 16$
• L'image de $5$ est $16$.
• $5$ a pour image $16$.
• $5$ est un antécédent de $16$.
• $16$ a pour antécédent $5$.
:::

Dans une situation, on ajoute les unités : $h(2) = 20$ signifie « $2$ secondes après le tir, le ballon est à $20$ m du sol ».`
      },
      {
        title: '3. Une seule image, mais zéro, un ou plusieurs antécédents',
        content: r`Voici un **tableau de valeurs** pour la hauteur du ballon, $h(t) = 20t - 5t^2$ :

| $t$ (en s) | $0$ | $1$ | $2$ | $3$ | $4$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $h(t)$ (en m) | $0$ | $15$ | $20$ | $15$ | $0$ |

À chaque instant, le ballon a une seule hauteur. Mais il passe deux fois à $15$ m : en montant, puis en descendant.

:::propriete
• Un nombre a **une seule** image : on dit « **l'**image ».
• Un nombre peut avoir **zéro, un ou plusieurs** antécédents : on dit « **un** antécédent ».
:::

:::exemple
• Pour le ballon : $15$ a deux antécédents ($1$ et $3$), $20$ n'en a qu'un ($2$) et $25$ n'en a aucun, car le ballon ne monte pas si haut.
• Pour $g(x) = x^2$ : $9$ a deux antécédents, $3$ et $-3$, car $3^2 = 9$ et $(-3)^2 = 9$. Mais $-4$ n'en a aucun : un carré n'est jamais négatif.
:::`
      },
      {
        title: '4. Calculer avec une formule',
        content: r`:::methode L'image de $a$ : on remplace
On remplace $x$ par $a$, entre parenthèses si $a$ est négatif. Puis on calcule, en commençant par les puissances.
:::

:::exemple
Pour $f(x) = 3x^2 - x$, l'image de $-2$ est :
$$\begin{aligned} f(-2) &= 3 \times (-2)^2 - (-2) \\ &= 3 \times 4 + 2 = 14 \end{aligned}$$
:::

:::methode Les antécédents de $b$ : on résout
On cherche les nombres dont l'image est $b$ : ce sont les solutions de l'équation $f(x) = b$.
:::

:::exemple
Pour $g(x) = x^2 - 5$, quels sont les antécédents de $11$ ? On résout $x^2 - 5 = 11$, donc $x^2 = 16$. Il y a deux antécédents : $4$ et $-4$.
:::`
      },
      {
        title: '5. La courbe : tous les points $(x ; f(x))$',
        content: r`Chaque colonne du tableau donne un point : le départ en abscisse, l'image en ordonnée. Plus on place de points, mieux on voit la courbe.

` + COURBE + r`

:::definition Courbe représentative
La **courbe représentative** de $f$, notée $\mathcal{C}_f$, est l'ensemble de tous les points de coordonnées $(x ; f(x))$.
:::

:::propriete
Le point $(a ; b)$ est sur la courbe de $f$ quand $f(a) = b$, et seulement dans ce cas.
:::

:::exemple
Le point $(1{,}5 ; 18)$ est-il sur la courbe du ballon ? On calcule l'image de $1{,}5$ :
$$h(1{,}5) = 20 \times 1{,}5 - 5 \times 1{,}5^2 = 18{,}75$$
Ce n'est pas $18$ : le point n'y est pas.
:::

:::question Un cercle peut-il être la courbe d'une fonction ?
Non : à une même abscisse correspondraient deux points, donc deux images.
:::`
      },
      {
        title: '6. Lire la courbe dans les deux sens',
        content: r`Reprenons la courbe du ballon.

` + LECTURE + r`

:::methode
• **Image de $2$** (en bleu) : on part de $2$ sur l'axe horizontal, on rejoint la courbe, puis on lit sur l'axe vertical : $h(2) = 20$.
• **Antécédents de $15$** (en rouge) : on part de $15$ sur l'axe vertical et on suit l'horizontale. À **chaque** rencontre avec la courbe, on lit l'abscisse : $1$ et $3$.
:::

:::attention Lire n'est pas calculer
On lit souvent une valeur **approchée**. Seul le calcul la confirme : ici, $h(1) = 20 - 5 = 15$.
:::`
      },
      {
        title: '7. Quatre façons de donner une fonction',
        content: r`| Donnée par | Image de $a$ | Antécédents de $b$ |
| --- | --- | --- |
| **Formule** | remplacer $x$ par $a$ | résoudre $f(x) = b$ |
| **Programme** | suivre les étapes | remonter les étapes |
| **Tableau** | lire sous $a$ | chercher **tous** les $b$ |
| **Courbe** | lire l'ordonnée | lire les abscisses |

:::exemple Passer de l'une à l'autre
**Programme** : « Choisir un nombre, soustraire $1$, puis mettre au carré. »
**Formule** : $f(x) = (x - 1)^2$.
**Tableau** : $f(-1) = 4$, $f(0) = 1$, $f(1) = 0$, $f(2) = 1$, $f(3) = 4$.
**Courbe** : on place les points $(-1 ; 4)$, $(0 ; 1)$, $(1 ; 0)$, $(2 ; 1)$ et $(3 ; 4)$, puis on les relie sans règle, par une ligne régulière.
:::

:::attention Un tableau ne montre pas tout
Il ne donne que quelques valeurs. Un nombre peut avoir d'autres antécédents, absents du tableau.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une image et déterminer un antécédent par le calcul',
        example: r`On donne $f(x) = 6 - 5x$. Calculer l'image de $-2$, puis déterminer l'antécédent de $21$.`,
        steps: [
          r`**Pour l'image, remplacer la variable.** $f(-2) = 6 - 5 \times (-2)$, avec des parenthèses autour de $-2$.`,
          r`**Calculer la multiplication d'abord.** $f(-2) = 6 + 10 = 16$. L'image de $-2$ est $16$.`,
          r`**Pour l'antécédent, écrire une équation.** On cherche $x$ tel que $f(x) = 21$, donc $6 - 5x = 21$.`,
          r`**Résoudre.** $-5x = 21 - 6 = 15$, donc $x = \dfrac{15}{-5} = -3$.`,
          r`**Contrôler.** $f(-3) = 6 - 5 \times (-3) = 6 + 15 = 21$. L'antécédent de $21$ est $-3$.`
        ]
      },
      {
        title: 'Méthode : Lire graphiquement une image et des antécédents',
        example: r`Voici la courbe d'une fonction $f$. Lire l'image de $2$, puis les antécédents de $4$.

` + METHODE,
        steps: [
          r`**Pour l'image, partir de l'axe horizontal.** De $2$, on rejoint la courbe, puis on lit sur l'axe vertical, à mi-chemin entre $2$ et $3$ : $f(2) \approx 2{,}5$.`,
          r`**Pour les antécédents, partir de l'axe vertical.** À la hauteur $4$, on trace l'horizontale, des deux côtés de l'axe. Elle rencontre la courbe en trois points.`,
          r`**Lire l'abscisse de chaque point.** Les antécédents de $4$ sont $-1$, $1$ et $3$.`,
          r`**Contrôler dans l'autre sens.** En partant de $-1$, de $1$ et de $3$, on arrive bien à la hauteur $4$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème avec une fonction',
        example: r`Une trottinette en libre-service coûte $1$ € au départ, puis $0{,}15$ € par minute. Quel est le prix de $20$ minutes ? Combien de temps roule-t-on avec $7$ € ?`,
        steps: [
          r`**Choisir la variable.** On note $t$ la durée en minutes, et $c(t)$ le prix en euros.`,
          r`**Écrire la formule.** $c(t) = 1 + 0{,}15t$.`,
          r`**Traduire chaque question.** Le prix de $20$ minutes est l'**image** de $20$. La durée pour $7$ € est l'**antécédent** de $7$.`,
          r`**Calculer.** $c(20) = 1 + 0{,}15 \times 20 = 4$. Et $1 + 0{,}15t = 7$ donne $0{,}15t = 6$, donc $t = 6 \div 0{,}15 = 40$.`,
          r`**Répondre par une phrase.** $20$ minutes coûtent $4$ €. Avec $7$ €, on roule $40$ minutes.`
        ]
      }
    ],
    traps: [
      r`Échanger image et antécédent. L'image de $4$, c'est $f(4)$ : on calcule. Un antécédent de $4$ est une solution de $f(x) = 4$ : on résout.`,
      r`Lire $f(x)$ comme un produit. Avec $f(x) = x^2$, on a $f(2 + 3) = 5^2 = 25$, alors que $f(2) + f(3) = 4 + 9 = 13$.`,
      r`Oublier les parenthèses. Si $f(x) = x^2$, alors $f(-5) = (-5)^2 = 25$, et non $-5^2 = -25$.`,
      r`Mettre trop de choses au carré. Dans $3x^2$, seul $x$ est au carré : pour $x = 2$, on calcule $3 \times 4 = 12$, et non $6^2 = 36$.`,
      r`Lire un antécédent sur l'axe vertical. Les antécédents se lisent toujours sur l'axe horizontal, celui des **abscisses**. Il peut y en avoir plusieurs : on suit l'horizontale jusqu'au bout.`
    ],
    recap: [
      r`$f(a) = b$ : $b$ est **l'image** de $a$, et $a$ est **un antécédent** de $b$.`,
      r`Un nombre a une seule image, mais zéro, un ou plusieurs antécédents.`,
      r`**Image de $a$** : on calcule $f(a)$, ou on lit l'**ordonnée** du point d'abscisse $a$.`,
      r`**Antécédents de $b$** : on résout $f(x) = b$, ou on lit les **abscisses** des points d'ordonnée $b$.`,
      r`Le point $(a ; b)$ est sur la courbe de $f$ quand $f(a) = b$.`,
      r`**De tête** : si $f(x) = 3x - 1$, alors $f(-2) = -7$. Si $f(x) = x^2$, les antécédents de $16$ sont $-4$ et $4$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
