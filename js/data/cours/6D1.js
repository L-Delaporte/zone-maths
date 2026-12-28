/**
 * Cours 6D1 : organisation et gestion de données. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Toutes les données de ce cours sont inventées pour l'exemple.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, polygone, ligne, point, L, T } = window.MathsGenerators.atelierFigures;

  // Réponses de l'enquête, notées par des bâtons groupés par cinq
  const SOMMEIL = ['7 h', '8 h', '9 h', '10 h'], EFF = [2, 6, 11, 3];
  const batons = (x, y, n) => Array.from({ length: n }, (_, k) => {
    const p = Math.floor(k / 5), i = k % 5, x0 = x + 46 * p;
    return i < 4 ? L(x0 + 7 * i, y, x0 + 7 * i, y + 22, { w: 2.4 }) : L(x0 - 5, y + 18, x0 + 26, y + 4, { w: 2.4, c: C.rouge });
  }).join('');
  const COMPTAGE = fig('Quatre lignes de bâtons, groupés par paquets de cinq. 7 heures : 2 bâtons. 8 heures : un paquet de cinq et 1 bâton. 9 heures : deux paquets de cinq et 1 bâton. 10 heures : 3 bâtons.',
    EFF.map((n, i) => T(38, 34 * i + 17, SOMMEIL[i], { t: 15, a: 'end' }) + batons(62, 34 * i, n)).join('')
    + L(48, -6, 48, 130, { c: C.gris, w: 1.2 }) + T(210, 17, ' ', { t: 15 }));

  /** Diagramme en barres : axe vertical de bas à haut, gradué tous les pas ; guide : rang de la barre lue en pointillés */
  const barres = (dit, o) => {
    const w = o.w || 60, l = w * o.noms.length, x0 = o.x || 0, H = o.h || 140, Y = (v) => -H * (v - o.bas) / (o.haut - o.bas); let s = '';
    for (let v = o.bas; v <= o.haut; v += o.pas) s += L(x0, Y(v), x0 + l, Y(v), { c: C.gris, w: v === o.bas ? 2 : 0.6 }) + T(x0 - 7, Y(v) + 5, v, { t: 14, a: 'end' });
    s += o.v.map((v, i) => rect(x0 + w * i + w * 0.2, Y(v), w * 0.6, -Y(v), { fond: C.bleu, f: 0.45, c: C.bleu, w: 1.6 }) + T(x0 + w * (i + 0.5), 19, o.noms[i], { t: 14 })).join('');
    if (o.guide !== undefined) s += L(x0, Y(o.v[o.guide]), x0 + w * (o.guide + 0.8), Y(o.v[o.guide]), { c: C.rouge, w: 2.2, d: '5 4' }) + T(x0 + w * (o.guide + 0.5), Y(o.v[o.guide]) - 6, o.v[o.guide], { t: 14, c: C.rouge, g: 700, h: 1 });
    return (dit ? (x) => fig(dit, x) : (x) => x)(s + T(x0 - 24, -H - 17, o.axe, { t: 14, a: 'start', g: 700 }));
  };
  const NUITS = barres('Diagramme en barres, nombre d\'élèves selon la durée du sommeil. Axe vertical gradué de 2 en 2, de 0 à 12. 7 h : 2 ; 8 h : 6 ; 9 h : 11 ; 10 h : 3. Un trait en pointillés va du haut de la barre 9 h jusqu\'à l\'axe, au milieu entre 10 et 12.',
    { noms: SOMMEIL, v: EFF, bas: 0, haut: 12, pas: 2, axe: 'Nombre d\'élèves', guide: 2 });
  const TROMPEUR = fig('Deux diagrammes en barres des mêmes nombres d\'adhérents : 104 en 2025, 112 en 2026. À gauche, l\'axe vertical part de 100 : la barre de 2026 est trois fois plus haute que celle de 2025. À droite, l\'axe part de 0 : les deux barres ont presque la même hauteur.',
    barres('', { noms: ['2025', '2026'], v: [104, 112], bas: 100, haut: 116, pas: 4, axe: 'Axe depuis 100', w: 50, h: 128 })
    + barres('', { noms: ['2025', '2026'], v: [104, 112], bas: 0, haut: 120, pas: 40, axe: 'Axe depuis 0', w: 50, h: 128, x: 172 }));

  // Diagramme circulaire : 72 documents prêtés, une moitié, un quart, deux huitièmes
  const pt = (deg, R) => [R * Math.sin(deg * Math.PI / 180), -R * Math.cos(deg * Math.PI / 180)];
  const DISQUE = fig('Diagramme circulaire de 72 prêts. Romans : un demi-disque. BD : un quart de disque, marqué d\'un angle droit. DVD et jeux : un huitième de disque chacun.',
    [[0, 180, C.bleu, 'Romans'], [180, 270, C.orange, 'BD'], [270, 315, C.vert, 'DVD'], [315, 360, C.violet, 'Jeux']].map(([a, b, c, t]) => {
      const [x, y] = pt((a + b) / 2, b - a > 60 ? 54 : 62);
      return polygone([[0, 0], ...Array.from({ length: 31 }, (_, i) => pt(a + (b - a) * i / 30, 90))], { fond: c, f: 0.28, c, w: 1.8 }) + T(x, y + 5, t, { t: 15, g: 700 });
    }).join('') + ligne([[-13, 0], [-13, 13], [0, 13]], { w: 1.6 }));

  // Courbe : hauteur d'eau d'une rivière
  const JOURS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'], EAU = [40, 60, 110, 90, 70, 50];
  const X = (i) => 26 + 48 * i, Y = (v) => -1.25 * v;
  const RIVIERE = fig('Courbe de la hauteur d\'eau d\'une rivière, en centimètres. Axe vertical gradué de 20 en 20. Lundi : 40 ; mardi : 60 ; mercredi : 110 ; jeudi : 90 ; vendredi : 70 ; samedi : 50. Des traits en pointillés relient le point de mercredi aux deux axes.',
    [0, 20, 40, 60, 80, 100, 120].map((v) => L(0, Y(v), 292, Y(v), { c: C.gris, w: v ? 0.6 : 2 }) + T(-7, Y(v) + 5, v, { t: 14, a: 'end' })).join('')
    + L(X(2), 0, X(2), Y(110), { c: C.rouge, w: 2, d: '5 4' }) + L(X(2), Y(110), 0, Y(110), { c: C.rouge, w: 2, d: '5 4' })
    + ligne(EAU.map((v, i) => [X(i), Y(v)]), { c: C.bleu, w: 2.4 }) + EAU.map((v, i) => point([X(i), Y(v)], i === 2 ? C.rouge : C.bleu) + T(X(i), 20, JOURS[i], { t: 14 })).join('')
    + T(-26, -168, 'Hauteur d\'eau (cm)', { t: 14, a: 'start', g: 700 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6D1'] || {};
  window.MATHS_COURSES['6D1'] = {
    title: '6D1 : Organisation et gestion de données : tableaux et diagrammes',
    domain: 'Organisation et Gestion de Données',
    intro: r`Un club affiche deux barres pour montrer ses adhérents. La barre de 2026 est trois fois plus haute que celle de 2025. Le club a-t-il vraiment triplé ? Non : il est passé de $104$ à $112$ adhérents.

**La question du chapitre :** comment recueillir des données, les ranger, puis lire un diagramme sans se laisser tromper ?`,
    prerequis: [
      { id: '6N3', pour: 'additionner et soustraire' },
      { id: '6N2', pour: 'comparer des décimaux' },
      { id: '6P1', pour: 'écrire une part en pourcentage' }
    ],
    objectives: [
      'Préparer une enquête ou des mesures.',
      'Ranger des réponses dans un tableau d\'effectifs.',
      'Lire et compléter un tableau à double entrée.',
      'Faire un choix en filtrant un tableau.',
      'Lire et construire un diagramme en barres.',
      'Lire un diagramme circulaire et une courbe.',
      'Choisir la bonne représentation.'
    ],
    keyPoints: [
      {
        title: '1. Préparer une enquête ou des mesures',
        content: r`**Avant une enquête**, on décide :
• une **question précise**, aux réponses faciles à compter : « Combien d'heures de sommeil cette nuit ? » plutôt que « Un bon sommeil ? » ;
• **qui interroger** : des élèves de toutes les classes concernées, pas seulement ses amis ;
• **comment noter** : une réponse par personne.

**Pour des mesures**, on garde les mêmes conditions : même instrument, même endroit, même heure. Sinon, on ne peut pas les comparer. On les **consigne** : on les note aussitôt, avec l'unité.`
      },
      {
        title: '2. Des réponses au tableau d\'effectifs',
        content: r`Des élèves disent combien d'heures ils ont dormi. On trace un bâton par réponse. Le cinquième barre les quatre premiers : on compte alors de cinq en cinq.

` + COMPTAGE + r`

:::definition Effectif
L'**effectif** d'une réponse est le nombre de fois où elle apparaît. L'**effectif total** est la somme de tous les effectifs.
:::

:::exemple Le tableau de l'enquête
| Sommeil | 7 h | 8 h | 9 h | 10 h | Total |
|---|---|---|---|---|---|
| Effectif | 2 | 6 | 11 | 3 | 22 |

$2 + 6 + 11 + 3 = 22$ : on a interrogé $22$ élèves.
« Combien de plus » ou « quel écart » : on soustrait. $11 - 6 = 5$ : la réponse « 9 h » a $5$ élèves de plus que « 8 h ».
:::

:::question Dans ce tableau, que veut dire le nombre $11$ ?
$11$ élèves ont dormi $9$ heures. Personne n'a dormi $11$ heures : $11$ est un effectif.
:::

:::remarque Pour aller plus loin
Trois nuits : $7$ h, $8$ h et $12$ h. L'**étendue** est l'écart entre la plus grande et la plus petite valeur : $12 - 7 = 5$ h. La **moyenne** est la somme partagée en parts égales : $(7 + 8 + 12) \div 3 = 9$ h.
:::`
      },
      {
        title: '3. Le tableau à double entrée',
        content: r`Il croise **deux** informations. Une case se lit au croisement d'une ligne et d'une colonne.

| Atelier du midi | Jeux | Lecture | Total |
|---|---|---|---|
| 6e | 15 | 8 | 23 |
| 5e | 12 | 17 | 29 |
| Total | 27 | 25 | 52 |

:::exemple
• $17$ élèves de 5e choisissent la lecture.
• Le total général se vérifie de deux façons : $23 + 29 = 52$ et $27 + 25 = 52$.
:::

:::methode Retrouver une case effacée
On choisit une ligne ou une colonne où il ne manque **qu'un seul** nombre. Si le $17$ est effacé : $29 - 12 = 17$. Cette case aide à trouver les autres.
:::`
      },
      {
        title: '4. Filtrer pour faire un choix',
        content: r`**Filtrer**, c'est garder seulement les lignes qui respectent une condition, le **critère**. Un tableur sait le faire.

| Critère | $15$ est-il gardé ? |
|---|---|
| (strictement) moins de $15$ | non |
| (strictement) plus de $15$ | non |
| au plus $15$ : $15$ ou moins | oui |
| au moins $15$ : $15$ ou plus | oui |

:::exemple Plusieurs critères à la fois
Nora a $11$ ans. Elle cherche une activité d'au moins $90$ min, à $15$ € au plus.

| Activité | Durée (min) | Prix (€) | Âge minimum |
|---|---|---|---|
| Kayak | 120 | 18 | 10 |
| Tir à l'arc | 60 | 9 | 9 |
| Voile | 90 | 15 | 12 |
| Escalade | 90 | 12 | 8 |

Le kayak est trop cher, le tir à l'arc trop court. Pour la voile, Nora est trop jeune. Il reste l'**escalade**.
:::`
      },
      {
        title: '5. Le diagramme en barres',
        content: r`Il sert à **comparer** des effectifs. Chaque barre a une hauteur proportionnelle à son effectif.

` + NUITS + r`

:::attention D'abord, la graduation
Ici, l'axe est gradué de $2$ en $2$. La barre « 9 h » s'arrête au milieu entre $10$ et $12$ : elle vaut $11$.
:::

:::methode Construire un diagramme en barres
1. On choisit une échelle : par exemple $1$ cm pour $2$ élèves.
2. On divise chaque effectif par $2$ : la barre « 8 h » mesure $6 \div 2 = 3$ cm.
3. On trace des barres de même largeur, à partir de $0$. On écrit le nom des axes.
:::

Les barres peuvent aussi être couchées, ou remplacées par des bâtons : la lecture est la même.`
      },
      {
        title: '6. Attention à l\'axe qui ne part pas de zéro',
        content: r`Voici les adhérents du club, dessinés de deux façons.

` + TROMPEUR + r`

À gauche, l'axe commence à $100$. On ne voit que ce qui **dépasse** $100$ : $4$ en 2025 et $12$ en 2026. La deuxième barre est donc trois fois plus haute.

:::exemple Ce qu'on peut dire
Le club a gagné $112 - 104 = 8$ adhérents. Il n'a pas triplé : $3 \times 104 = 312$.
:::

:::question Un tel diagramme est-il faux ?
Non : les nombres de l'axe sont justes. Mais les hauteurs trompent l'œil. On compare donc les **nombres lus**, pas les hauteurs.
:::`
      },
      {
        title: '7. Le diagramme circulaire',
        content: r`Il montre les **parts d'un tout**. Une bibliothèque a prêté $72$ documents.

` + DISQUE + r`

:::propriete
Le disque entier représente l'effectif total. Toutes les parts réunies redonnent ce total.
:::

:::exemple
• Romans, un demi-disque : $72 \div 2 = 36$.
• BD, un quart de disque (un angle droit) : $72 \div 4 = 18$.
• Il reste $72 - 36 - 18 = 18$ pour deux parts égales : $18 \div 2 = 9$ DVD et $9$ jeux.
On vérifie : $36 + 18 + 9 + 9 = 72$.
:::

On peut aussi écrire une part en fraction du total : $\dfrac{18}{72} = \dfrac{1}{4}$. En pourcentage : $7$ réponses sur $20$, c'est $\dfrac{7}{20} = \dfrac{35}{100} = 35\,\%$.

:::question Sans le nombre $72$, que peut-on dire ?
La moitié des prêts sont des romans. Mais on ne sait pas combien : le disque ne donne que des parts.
:::`
      },
      {
        title: '8. La courbe',
        content: r`Elle montre une **évolution**, souvent au fil du temps. Voici la hauteur d'eau d'une rivière.

` + RIVIERE + r`

:::exemple
• Mercredi, on monte jusqu'au point, puis on lit à gauche : au milieu entre $100$ et $120$, donc $110$ cm.
• De mardi à mercredi, l'eau est montée de $110 - 60 = 50$ cm : c'est la plus forte hausse.
• Après mercredi, la courbe descend : la hauteur diminue.
:::

:::attention
Seuls les **points** sont des mesures. Les traits aident à voir l'évolution.
:::`
      },
      {
        title: '9. Quelle représentation choisir ?',
        content: r`| Pour… | on choisit |
|---|---|
| comparer des effectifs | un diagramme en barres |
| voir les parts d'un tout | un diagramme circulaire |
| suivre une évolution | une courbe |
| croiser deux informations | un tableau à double entrée |`
      }
    ],
    methods: [
      {
        title: 'Méthode : Lire un tableau à double entrée',
        example: r`Combien d'élèves de 6e ont choisi la chorale ?

| Club | Chorale | Échecs |
|---|---|---|
| 6e | 9 | 14 |
| 5e | 13 | 6 |`,
        steps: [
          r`**Repérer la ligne.** C'est la ligne « 6e ».`,
          r`**Repérer la colonne.** C'est la colonne « Chorale ».`,
          r`**Lire au croisement.** On lit $9$ : neuf élèves de 6e ont choisi la chorale.`
        ]
      },
      {
        title: 'Méthode : Filtrer selon un critère',
        example: r`Quels sauts en longueur mesurent **au moins** $2{,}5$ m : Ana $2{,}38$ m ; Bilal $2{,}5$ m ; Chloé $2{,}7$ m ?`,
        steps: [
          r`**Traduire le critère.** « Au moins $2{,}5$ » veut dire $2{,}5$ ou plus.`,
          r`**Tester chaque ligne.** $2{,}38 < 2{,}5$ : non. $2{,}5 = 2{,}5$ : oui. $2{,}7 > 2{,}5$ : oui.`,
          r`**Conclure.** On garde Bilal et Chloé. Un deuxième critère se teste sur eux seulement.`
        ]
      },
      {
        title: 'Méthode : Préparer une série de mesures',
        example: r`On veut savoir si la cour est plus chaude à l'ombre ou au soleil. Comment faire ?`,
        steps: [
          r`**Choisir la grandeur et l'instrument.** On mesure la température, en °C, avec deux thermomètres identiques.`,
          r`**Fixer les conditions.** Mêmes endroits et même heure chaque jour.`,
          r`**Préparer le tableau.** Une colonne par jour, une ligne « ombre », une ligne « soleil ».`
        ]
      },
      {
        title: 'Méthode : Lire une valeur sur un diagramme ou une courbe',
        example: r`Un axe porte les nombres $0$, $50$, $100$… Une barre s'arrête au milieu entre $150$ et $200$. Que vaut-elle ?`,
        steps: [
          r`**Lire la graduation.** L'axe est gradué de $50$ en $50$.`,
          r`**Situer le haut de la barre, ou le point.** Il est entre $150$ et $200$, à $25$ de chacun.`,
          r`**Conclure.** La barre vaut $150 + 25 = 175$.`
        ]
      },
      {
        title: 'Méthode : Choisir une échelle et calculer la hauteur des barres',
        example: r`Les effectifs sont $30$, $45$ et $80$. Le dessin ne doit pas dépasser $10$ cm de haut. Peut-on prendre $1$ cm pour $5$ ? Pour $10$ ?`,
        steps: [
          r`**Tester avec le plus grand effectif.** $80 \div 5 = 16$ cm : trop haut. $80 \div 10 = 8$ cm : cela tient.`,
          r`**Calculer les autres hauteurs.** $30 \div 10 = 3$ cm et $45 \div 10 = 4{,}5$ cm.`,
          r`**Contrôler.** Le plus grand effectif a la plus haute barre.`
        ]
      },
      {
        title: 'Méthode : Retrouver le total à partir d\'une part',
        example: r`Sur un diagramme circulaire, un quart de disque représente $15$ élèves. Combien d'élèves ont répondu ?`,
        steps: [
          r`**Traduire la part.** Un quart du total vaut $15$.`,
          r`**Revenir au disque entier.** Il contient $4$ quarts : $4 \times 15 = 60$.`,
          r`**Vérifier.** $60 \div 4 = 15$ : $60$ élèves ont répondu.`
        ]
      }
    ],
    traps: [
      r`Compter les graduations sans lire les nombres. La troisième vaut $15$, et non $3$, si l'axe va de $5$ en $5$.`,
      r`Comparer les hauteurs quand l'axe ne part pas de $0$. Une barre deux fois plus haute ne veut pas dire « deux fois plus ».`,
      r`Confondre « moins de $15$ », qui exclut $15$, et « au plus $15$ », qui le garde.`
    ],
    recap: [
      r`Effectif total : la somme de tous les effectifs.`,
      r`Double entrée : on lit au croisement d'une ligne et d'une colonne.`,
      r`Filtrer : garder les lignes qui respectent tous les critères.`,
      r`Avant de lire un diagramme : de combien en combien va l'axe ? Part-il de $0$ ?`,
      r`Disque entier : le total ; demi-disque : la moitié ; angle droit : le quart.`,
      r`Courbe qui monte : la grandeur augmente.`
    ],
    flashcards: avant.flashcards
  };
})();
