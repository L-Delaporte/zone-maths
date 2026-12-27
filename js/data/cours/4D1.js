/**
 * Cours 4D1 : moyenne, médiane, diagrammes. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, polygone, cercle, point, fleche, T, L } = window.MathsGenerators.atelierFigures;

  // Moyenne : quatre bâtons ramenés à la même hauteur
  const KM = [3, 7, 4, 6], JOURS = ['lun.', 'mar.', 'mer.', 'jeu.'];
  const PARTAGE = fig('Diagramme en bâtons. Lundi : 3 km ; mardi : 7 km ; mercredi : 4 km ; jeudi : 6 km. Une ligne en pointillés marque la moyenne, 5 km : deux bâtons la dépassent, deux ne l\'atteignent pas.',
    KM.map((v, i) => rect(24 + 58 * i, 150 - 18 * v, 34, 18 * v, { fond: C.bleu, f: 0.3, c: C.bleu, w: 1.5 }) + T(41 + 58 * i, 144, v, { t: 15, g: 700 }) + T(41 + 58 * i, 168, JOURS[i], { t: 14 })).join('')
    + L(8, 150, 252, 150) + L(8, 60, 252, 60, { c: C.rouge, w: 2.2, d: '6 4' }) + T(258, 56, 'moyenne', { t: 14, c: C.rouge, a: 'start' }) + T(258, 74, '5 km', { t: 14, c: C.rouge, a: 'start' }));

  // Médiane : la coupure au milieu de la série rangée
  const rangee = (vals, x0, y, milieu) => vals.map((v, i) => rect(x0 + 38 * i, y, 32, 32, { fond: i === milieu ? C.rouge : C.bleu, f: i === milieu ? 0.3 : 0.15, c: i === milieu ? C.rouge : C.bleu, w: i === milieu ? 2.5 : 1.3 }) + T(x0 + 16 + 38 * i, y + 22, v, { t: 16, g: 700 })).join('');
  const COUPURE = fig('Deux séries rangées dans l\'ordre croissant. En haut, 7 valeurs : 3, 5, 6, 9, 10, 12, 15 ; la 4e valeur, 9, est encadrée : il y a 3 valeurs avant et 3 valeurs après. En bas, 8 valeurs : 3, 5, 6, 8, 11, 12, 15, 18 ; un trait en pointillés passe entre la 4e valeur, 8, et la 5e, 11 : il y a 4 valeurs de chaque côté.',
    T(151, 14, '7 valeurs', { t: 14, c: C.gris }) + rangee([3, 5, 6, 9, 10, 12, 15], 21, 24, 3)
    + T(75, 76, '3 valeurs', { t: 14, c: C.bleu }) + T(151, 76, '4e', { t: 14, c: C.rouge, g: 700 }) + T(227, 76, '3 valeurs', { t: 14, c: C.bleu })
    + T(151, 114, '8 valeurs', { t: 14, c: C.gris }) + rangee([3, 5, 6, 8, 11, 12, 15, 18], 2, 126, -1)
    + L(151, 119, 151, 184, { c: C.rouge, w: 2.5, d: '6 4' }) + T(75, 180, '4 valeurs', { t: 14, c: C.bleu }) + T(227, 180, '4 valeurs', { t: 14, c: C.bleu }));

  // Diagramme en bâtons de la méthode
  const LIVRES = [4, 6, 5, 3, 2];
  const BATONS = fig('Diagramme en bâtons. Nombre de livres lus, puis effectif. 0 : effectif 4 ; 1 : effectif 6 ; 2 : effectif 5 ; 3 : effectif 3 ; 4 : effectif 2.',
    [0, 1, 2, 3, 4, 5, 6].map((k) => L(30, 150 - 20 * k, 290, 150 - 20 * k, { c: C.gris, w: k ? 0.6 : 2 }) + T(20, 155 - 20 * k, k, { t: 13 })).join('')
    + LIVRES.map((e, i) => rect(56 + 50 * i, 150 - 20 * e, 10, 20 * e, { fond: C.bleu, f: 0.9, c: C.bleu, w: 1 }) + T(61 + 50 * i, 169, i, { t: 14 })).join('')
    + T(12, 14, 'Effectif', { t: 14, a: 'start' }) + T(160, 190, 'Nombre de livres lus', { t: 14 }));

  // Diagramme circulaire de la méthode
  const pt = (deg, R) => [100 + R * Math.sin(deg * Math.PI / 180), 100 - R * Math.cos(deg * Math.PI / 180)];
  const secteur = (a, b, c) => polygone([[100, 100], ...Array.from({ length: 31 }, (_, i) => pt(a + (b - a) * i / 30, 88))], { fond: c, f: 0.28, c, w: 1.6 });
  const DISQUE = fig('Diagramme circulaire en trois secteurs. Football : 144° ; danse : 126° ; judo : 90°.',
    [[0, 144, C.bleu, 'Football'], [144, 270, C.orange, 'Danse'], [270, 360, C.vert, 'Judo']].map(([a, b, c, t]) => { const [x, y] = pt((a + b) / 2, 50); return secteur(a, b, c) + T(x, y - 2, t, { t: 14, g: 700 }) + T(x, y + 16, (b - a) + '°', { t: 14 }); }).join(''));

  // Même moyenne, étendues différentes
  const X = (v) => 14 + 15 * v;
  const ligneNotes = (nom, notes, y, c) => { const a = X(Math.min(...notes)), b = X(Math.max(...notes)), m = (a + b) / 2;
    return T(14, y - 12, nom, { t: 15, g: 700, c, a: 'start' }) + L(X(0), y, X(20), y, { c: C.gris, w: 1 }) + notes.map((v) => point([X(v), y], c)).join('')
      + fleche([m, y + 16], [a, y + 16], { c, w: 1.6 }) + fleche([m, y + 16], [b, y + 16], { c, w: 1.6 }) + T(nom === 'Ana' ? 270 : 260, y + (nom === 'Ana' ? 21 : 38), 'étendue ' + (Math.max(...notes) - Math.min(...notes)), { t: 14, c }); };
  const DEUX = fig('Deux séries de cinq notes, placées sur un axe de 0 à 20. Ana : 10, 11, 12, 13 et 14, étendue 4. Tom : 4, 8, 12, 17 et 19, étendue 15. La même moyenne, 12, est marquée par une ligne verticale en pointillés.',
    L(X(12), 22, X(12), 158, { c: C.rouge, w: 1.8, d: '6 4' }) + T(X(12), 14, 'moyenne 12', { t: 14, c: C.rouge })
    + ligneNotes('Ana', [10, 11, 12, 13, 14], 48, C.bleu) + ligneNotes('Tom', [4, 8, 12, 17, 19], 108, C.orange)
    + L(X(0), 158, X(20), 158) + [0, 5, 10, 15, 20].map((v) => L(X(v), 153, X(v), 163) + T(X(v), 180, v, { t: 14 })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4D1'] || {};
  window.MATHS_COURSES['4D1'] = {
    title: '4D1 : Statistiques : moyenne pondérée, médiane et étendue',
    domain: 'Organisation et Gestion de Données',
    intro: r`Cinq amis notent leur temps de trajet : $6$, $8$, $9$, $10$ et $42$ minutes. La moyenne est de $15$ minutes. Pourtant, quatre amis sur cinq mettent moins de temps !

**La question du chapitre :** comment résumer une série par un seul nombre, et lequel choisir ?`,
    prerequis: [
      { id: '5D1', pour: 'lire un tableau d\'effectifs, calculer une fréquence' },
      { id: '4N2', pour: 'calculer une fraction d\'une quantité' }
    ],
    objectives: [
      'Calculer une moyenne, simple ou pondérée.',
      'Déterminer et interpréter une médiane.',
      'Trouver une médiane dans un tableau ou sur un diagramme en bâtons.',
      'Choisir entre moyenne et médiane.',
      'Lire et construire un diagramme circulaire.',
      'Pour aller plus loin (3e) : calculer une étendue et comparer deux séries.'
    ],
    keyPoints: [
      {
        title: '1. La moyenne : partager également',
        content: r`Lina court $3$ km lundi, $7$ km mardi, $4$ km mercredi et $6$ km jeudi. Et si elle courait la même distance chaque jour, avec le même total ?

` + PARTAGE + r`

Le total est $3 + 7 + 4 + 6 = 20$ km. Partagé en $4$ jours, cela fait $5$ km par jour. Ce qui dépasse la ligne en pointillés comble ce qui manque.

:::definition Moyenne
$$\text{moyenne} = \frac{\text{somme des valeurs}}{\text{nombre de valeurs}}$$
On la note souvent $\bar{x}$, qui se lit « x barre ».
:::

:::propriete Pour contrôler
La moyenne est toujours comprise entre la plus petite et la plus grande valeur.
:::

De la définition, on tire aussi : **somme des valeurs = moyenne × nombre de valeurs**.

:::question La moyenne est-elle toujours une valeur de la série ?
Non. Ici, Lina n'a jamais couru $5$ km. La moyenne de $1$ et $2$ est $1{,}5$.
:::`
      },
      {
        title: '2. La moyenne pondérée (révision de 5e)',
        content: r`:::idee
Quand une valeur apparaît $5$ fois, elle compte $5$ fois dans la moyenne.
:::

:::definition Moyenne pondérée
1. On multiplie chaque valeur par son effectif (ou son coefficient).
2. On additionne ces produits.
3. On divise par la **somme des effectifs** (ou des coefficients).
:::

:::exemple Des œufs dans les nids
| Œufs par nid | $2$ | $3$ | $6$ |
|---|---|---|---|
| Nombre de nids | $5$ | $4$ | $1$ |

Nombre d'œufs : $2 \times 5 + 3 \times 4 + 6 \times 1 = 28$.
Nombre de nids : $5 + 4 + 1 = 10$.
Moyenne : $\dfrac{28}{10} = 2{,}8$ œufs par nid.
:::

:::exemple Avec des fréquences en pourcentage
| Enfants par famille | $1$ | $2$ | $4$ |
|---|---|---|---|
| Fréquence (%) | $20$ | $50$ | $30$ |

Les fréquences jouent le rôle des effectifs. Leur somme est $100$.
$1 \times 20 + 2 \times 50 + 4 \times 30 = 240$, puis $\dfrac{240}{100} = 2{,}4$ enfants par famille.
:::

:::question Un groupe de 10 élèves a 8 de moyenne, un groupe de 30 élèves a 12. La moyenne des 40 élèves est-elle 10 ?
Non : le groupe de $30$ compte davantage. On revient au total des points : $10 \times 8 + 30 \times 12 = 440$, puis $\dfrac{440}{40} = 11$. La « moyenne des moyennes » n'est juste que si les groupes ont le même effectif.
:::`
      },
      {
        title: '3. La médiane : couper la série en deux',
        content: r`:::definition Médiane
On **range** la série dans l'ordre croissant. La **médiane** la partage en deux moitiés : au moins la moitié des valeurs sont inférieures ou égales à la médiane, et au moins la moitié sont supérieures ou égales.
:::

` + COUPURE + r`

:::exemple Les deux séries de la figure
• En haut, il y a une valeur au milieu : la médiane est $9$.
• En bas, le milieu tombe entre $8$ et $11$ : la médiane est $\dfrac{8 + 11}{2} = 9{,}5$.

Tout nombre entre $8$ et $11$ couperait aussi la série en deux. Par convention, on prend celui du milieu.
:::

:::propriete Où couper ?
Le **rang** d'une valeur est sa place dans la série rangée. On note $N$ le nombre de valeurs.

| $N$ | Médiane | Exemple |
|---|---|---|
| impair | valeur de rang $\dfrac{N + 1}{2}$ | $N = 13$ : la 7e |
| pair | moyenne des valeurs de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$ | $N = 14$ : entre la 7e et la 8e |
:::

:::question Dans la série 12 ; 3 ; 20 ; 7 ; 9, la médiane est-elle 20 ?
Non : $20$ est au milieu de la liste, mais la série n'est pas rangée. C'est même la plus grande valeur ! Une fois rangée ($3$ ; $7$ ; $9$ ; $12$ ; $20$), la médiane est $9$.
:::`
      },
      {
        title: '4. La médiane dans un tableau d\'effectifs',
        content: r`:::idee
On n'écrit pas toutes les valeurs : on compte leurs rangs en additionnant les effectifs de gauche à droite. Ce sont les **effectifs cumulés**.
:::

:::exemple L'âge des 15 membres d'un club
| Âge | $11$ | $12$ | $13$ | $14$ |
|---|---|---|---|---|
| Effectif | $3$ | $6$ | $4$ | $2$ |
| Effectif cumulé | $3$ | $9$ | $13$ | $15$ |

Il y a $15$ valeurs : la médiane est la 8e. Les $3$ premières valent $11$. De la 4e à la 9e, elles valent $12$. L'âge médian est donc $12$ ans.
:::

Sur un diagramme en bâtons, la hauteur d'un bâton donne l'effectif : on procède de la même façon.

:::question La médiane est-elle la valeur du bâton le plus haut ?
Pas toujours. Ce bâton montre la valeur la plus fréquente. La médiane dépend des rangs.
:::`
      },
      {
        title: '5. Moyenne ou médiane ?',
        content: r`Ce sont deux **indicateurs de position** : ils disent autour de quel nombre se situe la série.

:::exemple Les cinq trajets de l'introduction
Les temps sont $6$, $8$, $9$, $10$ et $42$ minutes. La moyenne est $\dfrac{75}{5} = 15$ min. La médiane est $9$ min.
Le trajet de $42$ minutes tire la moyenne vers le haut. Si ce trajet durait $12$ minutes, la moyenne serait $9$ min, et la médiane ne changerait pas.
:::

:::propriete Laquelle choisir ?
• La **moyenne** tient compte de toutes les valeurs. Elle est liée au **total**.
• La **médiane** sépare la série en deux moitiés. Une valeur extrême la change peu, ou pas du tout.
:::

:::question La moitié des élèves ont-ils toujours une note au-dessus de la moyenne ?
Non : c'est la médiane qui coupe en deux. Pour les notes $4$, $14$, $15$ et $15$, la moyenne est $12$, et trois élèves sur quatre sont au-dessus.
:::`
      },
      {
        title: '6. Le diagramme circulaire',
        content: r`:::propriete
L'angle d'un secteur est **proportionnel** à son effectif. Le disque entier, $360^\circ$, représente l'effectif total.
$$\text{angle} = \frac{\text{effectif}}{\text{effectif total}} \times 360^\circ$$
:::

:::exemple Lire : de l'angle à l'effectif
Sur $60$ personnes, un secteur de $72^\circ$ représente $\dfrac{72}{360} \times 60 = 12$ personnes.
:::

La moitié de l'effectif occupe un demi-disque ($180^\circ$) ; le quart occupe un angle droit ($90^\circ$).

Pour calculer une moyenne, les angles peuvent jouer le rôle des effectifs : on divise alors par $360$.`
      },
      {
        title: '7. Pour aller plus loin : l\'étendue (étudiée en 3e)',
        content: r`:::definition Étendue
$$\text{étendue} = \text{plus grande valeur} - \text{plus petite valeur}$$
:::

` + DEUX + r`

:::exemple Même moyenne, séries différentes
Ana et Tom ont la même moyenne, $12$. Mais les notes d'Ana sont regroupées ($14 - 10 = 4$), celles de Tom sont étalées ($19 - 4 = 15$).
:::

:::question Une étendue de 15 veut-elle dire que Tom a environ 15 à ses contrôles ?
Non. L'étendue n'est pas un indicateur de position : c'est un **écart**. Elle mesure la **dispersion**. Plus elle est petite, plus les résultats sont réguliers.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer la médiane d\'une série de notes',
        example: r`Voici les notes de Zoé : $13$ ; $7$ ; $18$ ; $10$ ; $16$ ; $7$ ; $11$. Déterminer la médiane.`,
        steps: [
          r`**Ranger la série.** $7$ ; $7$ ; $10$ ; $11$ ; $13$ ; $16$ ; $18$. Une note répétée s'écrit autant de fois qu'elle apparaît.`,
          r`**Compter les valeurs.** Il y en a $7$ : c'est un nombre impair.`,
          r`**Trouver le milieu.** $\dfrac{7 + 1}{2} = 4$ : la médiane est la 4e note, $11$.`,
          r`**Contrôler.** Il y a $3$ notes avant et $3$ notes après.`,
          r`**Adapter si le nombre de valeurs est pair.** Avec une note de plus, $14$, la série rangée est $7$ ; $7$ ; $10$ ; $11$ ; $13$ ; $14$ ; $16$ ; $18$. Le milieu tombe entre la 4e et la 5e note : la médiane est $\dfrac{11 + 13}{2} = 12$.`
        ]
      },
      {
        title: 'Méthode : Calculer une moyenne pondérée par des coefficients',
        example: r`Sam a obtenu $8$ (coefficient $1$), $13$ (coefficient $2$) et $16$ (coefficient $3$). Calculer sa moyenne.`,
        steps: [
          r`**Multiplier par les coefficients.** $8 \times 1 = 8$ ; $13 \times 2 = 26$ ; $16 \times 3 = 48$.`,
          r`**Additionner les produits.** $8 + 26 + 48 = 82$.`,
          r`**Additionner les coefficients.** $1 + 2 + 3 = 6$.`,
          r`**Diviser.** $\dfrac{82}{6} \approx 13{,}67$. Ce nombre est bien compris entre $8$ et $16$.`
        ]
      },
      {
        title: 'Méthode : Trouver une note pour atteindre une moyenne',
        example: r`Noé a eu $9$, $12$ et $13$. Quelle note lui faut-il au quatrième contrôle pour avoir $12$ de moyenne ?`,
        steps: [
          r`**Calculer le total visé.** Pour $4$ notes : $4 \times 12 = 48$ points.`,
          r`**Calculer le total obtenu.** $9 + 12 + 13 = 34$ points.`,
          r`**Soustraire.** $48 - 34 = 14$ : il lui faut $14$.`,
          r`**Contrôler.** $\dfrac{34 + 14}{4} = 12$. Avec des coefficients, on multiplie chaque note par le sien, et on divise le manque par le coefficient de la note cherchée.`
        ]
      },
      {
        title: 'Méthode : Lire la médiane sur un diagramme en bâtons',
        example: r`Voici le nombre de livres lus par les élèves d'un groupe. Déterminer la médiane.

` + BATONS,
        steps: [
          r`**Calculer l'effectif total.** $4 + 6 + 5 + 3 + 2 = 20$ élèves.`,
          r`**Trouver les rangs du milieu.** $20$ est pair : il faut la 10e et la 11e valeur.`,
          r`**Cumuler les effectifs.** $4$, puis $4 + 6 = 10$, puis $10 + 5 = 15$. La valeur $1$ va jusqu'au rang $10$, la valeur $2$ va du rang $11$ au rang $15$.`,
          r`**Conclure.** La 10e valeur est $1$ et la 11e est $2$ : la médiane est $\dfrac{1 + 2}{2} = 1{,}5$. La moitié des élèves ont lu au plus $1$ livre, l'autre moitié au moins $2$.`
        ]
      },
      {
        title: 'Méthode : Construire un diagramme circulaire',
        example: r`Sur $40$ jeunes, $16$ font du football, $14$ de la danse et $10$ du judo. Représenter cette répartition.`,
        steps: [
          r`**Trouver l'angle pour une personne.** $\dfrac{360}{40} = 9$, donc $9^\circ$.`,
          r`**Calculer chaque angle.** Football : $16 \times 9 = 144$ ; danse : $14 \times 9 = 126$ ; judo : $10 \times 9 = 90$.`,
          r`**Contrôler la somme.** $144 + 126 + 90 = 360$.`,
          r`**Tracer.** On trace un disque et un rayon. On reporte les angles au rapporteur, l'un après l'autre, puis on nomme les secteurs.

` + DISQUE
        ]
      }
    ],
    traps: [
      r`Chercher la médiane sans ranger la série : la valeur au milieu de la liste donnée n'a rien de spécial.`,
      r`Dans une moyenne pondérée, on divise par la **somme** des effectifs ou des coefficients, pas par le nombre de valeurs différentes.`,
      r`On ne fait pas la moyenne de deux moyennes, sauf si les deux groupes ont le même effectif.`,
      r`Pour $8$ valeurs, la médiane n'est pas la 4e : c'est la moyenne de la 4e et de la 5e.`,
      r`Un rang n'est pas une valeur : si la médiane est la 8e valeur, elle n'est pas égale à $8$ pour autant.`,
      r`Un angle n'est pas un pourcentage : $25\,\%$ de l'effectif occupe $90^\circ$, pas $25^\circ$.`
    ],
    recap: [
      r`**Moyenne** : somme des valeurs divisée par leur nombre.`,
      r`**Moyenne pondérée** : on multiplie par les effectifs (ou coefficients), on additionne, on divise par leur somme.`,
      r`**Médiane** : on range, puis on coupe en deux. $N$ impair : la valeur du milieu. $N$ pair : la moyenne des deux valeurs du milieu.`,
      r`**Tableau ou bâtons** : les effectifs cumulés donnent les rangs.`,
      r`Une valeur extrême change beaucoup la moyenne, peu la médiane.`,
      r`**Diagramme circulaire** : les angles sont proportionnels aux effectifs, et leur somme vaut $360^\circ$.`,
      r`**Pour aller plus loin** : l'étendue (maximum moins minimum) mesure la dispersion, pas la position.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
