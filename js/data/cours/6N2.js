/**
 * Cours 6N2 : comparer, ranger, encadrer et arrondir des décimaux. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, fleche, point, droite } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  /** Dix parts égales sur 290 de large, à la hauteur y ; noms : [[rang, texte], …] */
  const dix = (y, noms) => fleche([-12, y], [308, y]) + range(11).map((i) => L(29 * i, y - (i % 10 ? 4 : 7), 29 * i, y + (i % 10 ? 4 : 7), { w: i % 10 ? 1.3 : 2 })).join('') + noms.map(([i, s, c]) => T(29 * i, y + 24, s, { t: 13, c })).join('');

  const LIRE = droite({
    min: 0, max: 3, sous: 5, points: [[0.4, 'A', C.bleu], [2.6, 'M']],
    dit: 'Demi-droite graduée d\'origine 0, avec les nombres 0, 1, 2 et 3. Chaque unité est partagée en 5 parts égales. A est à 2 petites graduations après 0. M est à 3 petites graduations après 2.'
  });

  const ZOOM = fig('En haut, une demi-droite graduée de 5 à 6, partagée en 10 parts égales. Le morceau de 5,6 à 5,7 est surligné. En bas, ce morceau est agrandi : de 5,6 à 5,7, il est partagé en 10 parts égales. Le point P est à 4 graduations après 5,6.',
    dix(0, [[0, '5'], [10, '6']]) + L(174, 0, 203, 0, { c: C.orange, w: 6 }) + T(170, 24, '5,6', { t: 13, c: C.orange }) + T(208, 24, '5,7', { t: 13, c: C.orange })
    + L(170, 32, 0, 82, { c: C.orange, d: '5 4', w: 1.3 }) + L(208, 32, 290, 82, { c: C.orange, d: '5 4', w: 1.3 })
    + dix(94, [[0, '5,6', C.orange], [10, '5,7', C.orange]]) + point([116, 94], C.rouge) + T(116, 81, 'P', { c: C.rouge, g: 700 }) + T(116, 118, '5,64', { t: 13, c: C.rouge }));

  const PROCHE = fig('Demi-droite graduée de 7,3 à 7,4, partagée en 10 parts égales. Le milieu, 7,35, est marqué en pointillés. À gauche du milieu, les nombres sont plus proches de 7,3. À droite, ils sont plus proches de 7,4. Le point N, d\'abscisse 7,36, est juste à droite du milieu.',
    dix(0, [[0, '7,3', C.bleu], [5, '7,35'], [10, '7,4', C.vert]]) + L(145, -34, 145, 10, { d: '5 4', w: 1.5 })
    + T(66, -26, 'plus proche de 7,3', { t: 13, c: C.bleu }) + T(226, -26, 'plus proche de 7,4', { t: 13, c: C.vert }) + point([174, 0], C.rouge) + T(174, -9, 'N', { t: 14, c: C.rouge, g: 700 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N2'] || {};
  window.MATHS_COURSES['6N2'] = {
    title: '6N2 : Comparer, ranger, encadrer et arrondir des nombres décimaux',
    domain: 'Nombres et Calculs',
    intro: r`Au sprint de $60$ mètres, Salomé met $9{,}8$ secondes. Karim met $9{,}75$ secondes. Karim dit : « $75$ est plus grand que $8$, donc j'ai mis plus de temps. » A-t-il raison ?

**La question du chapitre :** comment savoir lequel de deux nombres à virgule est le plus grand ?`,
    prerequis: [
      { id: '6N1', pour: 'connaître les dixièmes, les centièmes et les millièmes' }
    ],
    objectives: [
      'Lire et placer un nombre décimal sur une demi-droite graduée.',
      'Comparer deux nombres décimaux et ranger une liste.',
      'Encadrer un nombre décimal et en intercaler un entre deux autres.',
      'Arrondir à l\'unité, au dixième ou au centième.',
      'Retrouver les nombres qui ont un arrondi donné.'
    ],
    keyPoints: [
      {
        title: '1. Lire une demi-droite graduée',
        content: r`:::definition Abscisse
Une **demi-droite graduée** commence à son **origine**, le point $0$. On y reporte toujours la même longueur : l'**unité**.

Le nombre qui repère un point est son **abscisse**.
:::

` + LIRE + r`

Ici, chaque unité est partagée en $5$ parts égales. Une petite graduation vaut donc $1 \div 5 = 0{,}2$.

:::exemple
• $A$ est à $2$ graduations de $0$. Son abscisse est $0{,}4$. On écrit $A(0{,}4)$.
• $M$ est à $3$ graduations de $2$ : $2 + 0{,}6 = 2{,}6$. On écrit $M(2{,}6)$.
:::

Si les nombres écrits ne se suivent pas, on calcule leur **écart**. De $4$ à $10$, l'écart est $6$. Avec $3$ parts égales, une part vaut $6 \div 3 = 2$.

:::question Une petite graduation vaut-elle toujours $0{,}1$ ?
Non. Elle vaut $0{,}1$ si l'unité est partagée en $10$. Sur la figure, elle vaut $0{,}2$.
:::`
      },
      {
        title: '2. Zoomer entre deux graduations',
        content: r`:::idee
Où placer $5{,}64$ ? Entre $5{,}6$ et $5{,}7$. On agrandit ce morceau, puis on le partage en $10$.
:::

` + ZOOM + r`

Un dixième partagé en $10$ donne des **centièmes**. Sur le zoom, une graduation vaut $0{,}01$.

:::exemple
$P$ est à $4$ graduations de $5{,}6$. Or $5{,}6 = 5{,}60$. Donc $P$ a pour abscisse $5{,}64$.
:::

On peut zoomer encore. Entre $5{,}64$ et $5{,}65$, une graduation vaut un **millième** : $0{,}001$. Trois graduations après $5{,}64$, on lit $5{,}643$.`
      },
      {
        title: '3. Comparer et ranger',
        content: r`:::methode Comparer deux nombres décimaux
On compare d'abord les **parties entières**. Si elles sont égales, on compare les **dixièmes**. S'ils sont égaux aussi, on compare les **centièmes**, et ainsi de suite.
:::

:::exemple Le sprint
$9{,}8$ et $9{,}75$ ont la même partie entière. $8$ dixièmes, c'est plus que $7$ dixièmes. Donc $9{,}8 > 9{,}75$.

Karim a mis **moins** de temps : c'est lui qui gagne.
:::

Le signe $<$ se lit « est plus petit que ». Le signe $>$ se lit « est plus grand que ».

**Avec des zéros.** Écrire un zéro **à la fin** de la partie décimale ne change pas le nombre : $9{,}8 = 9{,}80$. On compare alors $80$ centièmes et $75$ centièmes.

:::definition Ranger
• Ordre **croissant** : du plus petit au plus grand.
• Ordre **décroissant** : du plus grand au plus petit.
:::

:::question Le nombre qui a le plus de chiffres est-il le plus grand ?
Non : $6{,}128 < 6{,}5$, car $1$ dixième, c'est moins que $5$ dixièmes.
:::`
      },
      {
        title: '4. Encadrer et intercaler',
        content: r`**Encadrer** un nombre, c'est en donner un plus petit et un plus grand. Ce sont les **bornes**.

:::exemple Encadrer $18{,}362$
| Encadrement | On écrit |
|:--|:-:|
| à l'unité | $18 < 18{,}362 < 19$ |
| au dixième | $18{,}3 < 18{,}362 < 18{,}4$ |
| au centième | $18{,}36 < 18{,}362 < 18{,}37$ |

Les bornes se suivent à ce rang : elles sont **consécutives**.
:::

**Intercaler**, c'est trouver un nombre **entre** deux autres.

:::exemple Entre $8{,}1$ et $8{,}2$
On écrit $8{,}10$ et $8{,}20$. Entre les deux, on trouve $8{,}11$ ; $8{,}12$… jusqu'à $8{,}19$.
:::

« **Strictement** compris entre » veut dire que l'on ne compte pas les bornes. Avec deux chiffres après la virgule, il y a ici $9$ nombres.

:::question Y a-t-il seulement $9$ nombres entre $8{,}1$ et $8{,}2$ ?
Non : on peut zoomer encore. Entre $8{,}11$ et $8{,}12$, il y a $8{,}111$ ; $8{,}112$… On ne s'arrête jamais : il y a une **infinité** de nombres décimaux.
:::`
      },
      {
        title: '5. Arrondir',
        content: r`:::definition Arrondi
**Arrondir** un nombre au dixième, c'est le remplacer par le dixième le plus **proche**. On fait de même à l'unité ou au centième.
:::

` + PROCHE + r`

$N$ a pour abscisse $7{,}36$. Il est plus proche de $7{,}4$ que de $7{,}3$. On écrit $7{,}36 \approx 7{,}4$. Le signe $\approx$ se lit « est environ égal à ».

:::propriete Le chiffre qui décide
On regarde **le chiffre juste après** le rang demandé.
• $0$, $1$, $2$, $3$ ou $4$ : on garde la borne du bas.
• $5$, $6$, $7$, $8$ ou $9$ : on prend la borne du haut.
:::

Avec un $5$ tout seul, comme dans $7{,}35$, on est juste au milieu. Tout le monde a choisi la même règle : on prend la borne du haut.

:::exemple Arrondir $24{,}718$
• À l'unité : après le $4$, on lit $7$. L'arrondi est $25$.
• Au dixième : après le $7$, on lit $1$. L'arrondi est $24{,}7$.
• Au centième : après le $1$, on lit $8$. L'arrondi est $24{,}72$.
:::

:::question Arrondir, est-ce couper les derniers chiffres ?
Non. En coupant $24{,}718$ à l'unité, on aurait $24$. Mais $24{,}718$ est plus proche de $25$.
:::`
      },
      {
        title: '6. Arrondir dans d\'autres cas',
        content: r`**À la dizaine, à la centaine.** La règle est la même. $3\,268$ est entre $3\,260$ et $3\,270$. Son chiffre des unités est $8$ : son arrondi à la dizaine est $3\,270$. À la centaine, on regarde le $6$ : l'arrondi est $3\,300$.

**Quand la virgule ne s'arrête jamais.** Certains nombres ne sont pas décimaux. On les remplace par un arrondi.

:::exemple Au centième
• $\dfrac{1}{3} = 0{,}333\ldots$, donc $\dfrac{1}{3} \approx 0{,}33$ (chapitre 6N6).
• $\pi = 3{,}14159\ldots$, donc $\pi \approx 3{,}14$ (chapitre 6M1).
:::

**Retrouver le nombre de départ.** Une balance affiche $2{,}7$ kg. C'est un arrondi au dixième.

:::exemple Quelles masses sont possibles ?
La plus petite est $2{,}65$ kg, car $2{,}65 \approx 2{,}7$. Mais $2{,}75$ s'arrondit à $2{,}8$. La masse est donc plus petite que $2{,}75$ kg.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Lire une abscisse sur une demi-droite graduée',
        example: r`Entre les graduations $3$ et $4$, il y a $5$ parts égales. Le point $R$ est à $4$ graduations après $3$. Quelle est son abscisse ?`,
        steps: [
          r`**Calculer la valeur d'une graduation.** L'écart entre $3$ et $4$ est $1$. Il est partagé en $5$ : $1 \div 5 = 0{,}2$.`,
          r`**Compter les graduations.** On part du nombre connu, $3$, et on avance de $4$ graduations : $4 \times 0{,}2 = 0{,}8$.`,
          r`**Conclure.** $3 + 0{,}8 = 3{,}8$. L'abscisse de $R$ est $3{,}8$. C'est bien entre $3$ et $4$.`
        ]
      },
      {
        title: 'Méthode : Ranger une liste de décimaux',
        example: r`Ranger dans l'ordre croissant : $4{,}3$ ; $4{,}08$ ; $4{,}25$ ; $3{,}9$.`,
        steps: [
          r`**Comparer les parties entières.** $3{,}9$ est le plus petit. Les trois autres ont pour partie entière $4$.`,
          r`**Écrire autant de chiffres après la virgule.** On ajoute un zéro à la fin si besoin : $4{,}30$ ; $4{,}08$ ; $4{,}25$.`,
          r`**Comparer et conclure.** $8$, $25$ puis $30$ centièmes : $3{,}9 < 4{,}08 < 4{,}25 < 4{,}3$. Les $4$ nombres sont là.`
        ]
      },
      {
        title: 'Méthode : Encadrer et arrondir un nombre décimal',
        example: r`Arrondir $15{,}647$ au dixième.`,
        steps: [
          r`**Encadrer au rang demandé.** Au dixième : $15{,}6 < 15{,}647 < 15{,}7$.`,
          r`**Regarder le chiffre juste après.** Après les dixièmes viennent les centièmes. Ici, c'est $4$. On ne regarde pas le $7$.`,
          r`**Choisir la borne la plus proche.** De $0$ à $4$, on prend celle du bas ; de $5$ à $9$, celle du haut. Avec $4$, on garde $15{,}6$.`,
          r`**Conclure.** $15{,}647 \approx 15{,}6$ au dixième.`
        ]
      },
      {
        title: 'Méthode : Trouver un chiffre caché',
        example: r`Quel est le plus petit chiffre $\square$ tel que $6{,}\square 2 > 6{,}47$ ?`,
        steps: [
          r`**Comparer les dixièmes.** Si $\square$ est plus grand que $4$, le nombre est toujours plus grand que $6{,}47$.`,
          r`**Essayer le cas d'égalité.** Avec $\square = 4$, on obtient $6{,}42$. Or $6{,}42 < 6{,}47$ : ce chiffre ne convient pas.`,
          r`**Conclure.** Le plus petit chiffre possible est $5$. On vérifie : $6{,}52 > 6{,}47$.`
        ]
      },
      {
        title: 'Méthode : Retrouver un nombre d\'après son arrondi',
        example: r`Un nombre a deux chiffres après la virgule. Son arrondi au dixième est $9{,}2$. Quelles sont les valeurs possibles ?`,
        steps: [
          r`**Chercher juste en dessous.** Les nombres qui montent à $9{,}2$ ont pour chiffre des centièmes $5$ ou plus : de $9{,}15$ à $9{,}19$.`,
          r`**Chercher juste au-dessus.** Les nombres qui redescendent à $9{,}2$ ont pour chiffre des centièmes $4$ ou moins : de $9{,}20$ à $9{,}24$.`,
          r`**Conclure.** Le nombre va de $9{,}15$ à $9{,}24$.`
        ]
      }
    ],
    traps: [
      r`Croire que $5{,}12$ est plus grand que $5{,}7$ parce que $12 > 7$. On compare d'abord les dixièmes : $1 < 7$, donc $5{,}12 < 5{,}7$.`,
      r`Arrondir en deux fois. Pour $3{,}149$ au dixième, on regarde seulement le $4$ : $3{,}149 \approx 3{,}1$. On ne transforme pas d'abord $3{,}149$ en $3{,}15$.`,
      r`Oublier la retenue. $4{,}97$ est entre $4{,}9$ et $5$. Son arrondi au dixième est $5$, et non $4{,}10$.`
    ],
    recap: [
      r`Demi-droite graduée : on calcule d'abord la valeur d'**une** graduation.`,
      r`Pour comparer : parties entières, puis dixièmes, puis centièmes.`,
      r`Un zéro à la fin ne change rien : $9{,}8 = 9{,}80$.`,
      r`Croissant : du plus petit au plus grand. Décroissant : du plus grand au plus petit.`,
      r`Entre deux décimaux différents, on peut toujours en trouver un autre.`,
      r`Pour arrondir, on regarde **le chiffre juste après** : de $0$ à $4$, borne du bas ; de $5$ à $9$, borne du haut.`
    ],
    flashcards: avant.flashcards
  };
})();
