/**
 * Cours 6M1 : longueurs et périmètres. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, polygone, ligne, cercle, point, droit } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  /** Demi-cercle de A à B, points sur une même verticale, bombé vers la droite */
  const demi = (x, y1, y2, o) => { const a = (y2 - y1) / 2; return ligne(range(25).map((i) => [x + a * Math.sin(Math.PI * i / 24), y1 + a - a * Math.cos(Math.PI * i / 24)]), o); };

  // Trapèze de côtés 7, 5, 4 et 4 cm, déplié en ligne à la même échelle
  const u = 15, P = [[95, 64], [95 + 7 * u, 64], [95 + 4 * u, 64 - 4 * u], [95, 64 - 4 * u]], couleurs = [C.bleu, C.rouge, C.vert, C.orange], cotes = [7, 5, 4, 4];
  const place = [[147, 82], [202, 34], [125, -4], [72, 38]];
  const CONTOUR = fig('En haut, un quadrilatère dont les côtés mesurent 7 cm (bleu), 5 cm (rouge), 4 cm (vert) et 4 cm (orange). En bas, ses quatre côtés sont mis bout à bout, à la même échelle : ils forment un segment de 20 cm.',
    range(4).map((i) => L(...P[i], ...P[(i + 1) % 4], { c: couleurs[i], w: 4 }) + T(...place[i], `${cotes[i]} cm`, { c: couleurs[i], t: 13 })).join('')
    + (() => { let x = 0; return cotes.map((c, i) => { const s = L(x, 122, x + c * u, 122, { c: couleurs[i], w: 4 }) + T(x + c * u / 2, 112, `${c} cm`, { c: couleurs[i], t: 13 }) + L(x, 116, x, 128, { w: 1.5 }); x += c * u; return s; }).join('') + L(x, 116, x, 128, { w: 1.5 }); })()
    + T(150, 148, 'périmètre : 20 cm'));

  const DISQUE = fig('Cercle de centre O. En rouge, un rayon : il va du centre à un point du cercle. En bleu, un diamètre : il va d\'un point du cercle à un autre en passant par O.',
    cercle(0, 0, 62) + L(-62, 0, 62, 0, { c: C.bleu, w: 3 }) + L(0, 0, 31, -53.7, { c: C.rouge, w: 3 }) + point([0, 0]) + T(-3, 20, 'O') + T(-75, -44, 'diamètre', { c: C.bleu, a: 'end' }) + L(-72, -42, -38, -4, { c: C.bleu, w: 1.2 }) + T(76, -44, 'rayon', { c: C.rouge, a: 'start' }) + L(73, -47, 22, -29, { c: C.rouge, w: 1.2 }));

  // Une roue de diamètre 76 roule d'un tour : elle avance de 76 × π = 239
  const d = 76, tour = Math.PI * d;
  const ROUE = fig('Une roue roule d\'un tour complet sur le sol. Le point rouge touche le sol au départ, puis de nouveau à l\'arrivée. La distance entre ces deux contacts, en rouge, est le périmètre de la roue. En dessous, trois diamètres mis bout à bout, en bleu, sont un peu moins longs.',
    cercle(0, -d / 2, d / 2) + cercle(tour, -d / 2, d / 2, { d: '5 4' }) + T(0, -d - 8, 'départ', { t: 13 }) + T(tour, -d - 8, 'arrivée', { t: 13 }) + L(0, -d / 2, 0, 0, { c: C.gris, w: 1.5 }) + L(tour, -d / 2, tour, 0, { c: C.gris, w: 1.5 })
    + L(0, 0, tour, 0, { c: C.rouge, w: 4 }) + point([0, 0], C.rouge) + point([tour, 0], C.rouge) + T(tour / 2, -10, 'périmètre', { c: C.rouge, t: 13 })
    + range(3).map((i) => L(i * d, 24, (i + 1) * d, 24, { c: C.bleu, w: 3 }) + T((i + 0.5) * d, 43, 'diamètre', { c: C.bleu, t: 13 })).join('') + range(4).map((i) => L(i * d, 18, i * d, 30, { c: C.bleu, w: 1.5 })).join('') + L(tour, 6, tour, 30, { c: C.gris, w: 1.2, d: '3 3' }));

  const COMPOSEE = fig('Rectangle de 9 m sur 4 m, prolongé à droite par un demi-disque de diamètre 4 m. Le contour est tracé en bleu : deux longueurs, une largeur et un demi-cercle. La largeur commune au rectangle et au demi-disque est en pointillés.',
    ligne([[180, 0], [0, 0], [0, 80], [180, 80]], { c: C.bleu, w: 3 }) + demi(180, 0, 80, { c: C.bleu, w: 3 }) + L(180, 0, 180, 80, { c: C.gris, d: '5 4' }) + T(90, 100, '9 m') + T(-20, 45, '4 m') + T(160, 45, '4 m', { c: C.gris }));

  const COINS = fig('Deux rectangles de même taille. À gauche, on a coupé un coin : les deux nouveaux côtés, en rouge, ont les mêmes longueurs que les deux morceaux enlevés, en pointillés. À droite, on a creusé une encoche au milieu du côté du haut : ses deux bords verticaux, en rouge, sont en plus.',
    ligne([[88, 0], [0, 0], [0, 84], [132, 84], [132, 32]], { c: C.bleu, w: 3 }) + ligne([[88, 0], [88, 32], [132, 32]], { c: C.rouge, w: 3 }) + ligne([[88, 0], [132, 0], [132, 32]], { c: C.gris, w: 1.5, d: '5 4' })
    + ligne([[218, 0], [174, 0], [174, 84], [306, 84], [306, 0], [262, 0]], { c: C.bleu, w: 3 }) + L(218, 0, 218, 32, { c: C.rouge, w: 3 }) + L(262, 0, 262, 32, { c: C.rouge, w: 3 }) + L(218, 32, 262, 32, { c: C.bleu, w: 3 }) + L(218, 0, 262, 0, { c: C.gris, w: 1.5, d: '5 4' })
    + T(66, 106, 'coin coupé', { t: 13 }) + T(240, 106, 'encoche', { t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6M1'] || {};
  window.MATHS_COURSES['6M1'] = {
    title: '6M1 : Longueurs et périmètres (polygones et cercle)',
    domain: 'Grandeurs et Mesures',
    intro: r`On veut coller un ruban autour d'une boîte ronde. On connaît la largeur du couvercle : $20$ cm. Quelle longueur de ruban faut-il couper ?

**La question du chapitre :** comment trouver la longueur d'un contour, droit ou rond, sans se tromper d'unité ?`,
    prerequis: [
      { id: '6N3', pour: 'additionner et soustraire des nombres décimaux' },
      { id: '6N4', pour: r`multiplier un décimal, multiplier par $10$, $100$ ou $1\,000$` },
      { id: '6N5', pour: r`diviser, en particulier par $10$, $100$ ou $1\,000$` }
    ],
    objectives: [
      'Choisir une unité de longueur adaptée.',
      'Convertir des longueurs, du kilomètre au millimètre.',
      'Calculer le périmètre d\'un polygone, d\'un carré, d\'un rectangle.',
      'Retrouver un côté quand on connaît le périmètre.',
      'Savoir que le périmètre d\'un disque est proportionnel à son diamètre.',
      'Calculer le périmètre d\'un disque avec sa formule.',
      'Calculer le périmètre d\'une figure composée.'
    ],
    keyPoints: [
      {
        title: '1. Les unités de longueur',
        content: r`L'unité principale est le **mètre** (m). Le début des autres noms a un sens : **kilo** mille, **hecto** cent, **déca** dix, **déci** dixième, **centi** centième, **milli** millième.

| km | hm | dam | m | dm | cm | mm |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $1\,000$ m | $100$ m | $10$ m | $1$ m | $0{,}1$ m | $0{,}01$ m | $0{,}001$ m |

:::propriete
Chaque unité vaut **$10$ fois** celle qui est juste à sa droite. $1$ dm $= 10$ cm, et $1$ cm $= \dfrac{1}{10}$ dm $= 0{,}1$ dm.
:::

:::exemple Des repères pour choisir une unité
• $1$ mm : l'épaisseur d'une carte bancaire, à peu près.
• $1$ cm : la largeur d'un petit doigt.
• $1$ m : un grand pas.
• $1$ km : un quart d'heure de marche.
:::`
      },
      {
        title: '2. Convertir une longueur',
        content: r`Convertir, c'est écrire la **même** longueur avec une autre unité. On part de l'égalité entre les deux unités.

:::propriete Multiplier ou diviser ?
• Vers une unité **plus petite**, il en faut **davantage** : on multiplie.
• Vers une unité **plus grande**, il en faut **moins** : on divise.
:::

:::exemple
• $1$ m $= 100$ cm, donc $3{,}65$ m $= 3{,}65 \times 100$ cm $= 365$ cm.
• $1$ cm $= 10$ mm, donc $182$ mm $= 182 \div 10$ cm $= 18{,}2$ cm.
:::

Pour comparer, ranger ou additionner des longueurs, on les écrit d'abord **toutes dans la même unité**.

:::question Quelle est la plus grande longueur : $0{,}4$ m ou $35$ cm ?
C'est $0{,}4$ m, car $0{,}4$ m $= 40$ cm. On ne compare pas $0{,}4$ et $35$ : les unités sont différentes.
:::`
      },
      {
        title: '3. Le périmètre, longueur d\'un contour',
        content: r`:::definition
Le **périmètre** d'une figure est la **longueur de son contour**.
:::

On pose un fil autour de la figure, puis on le déplie.

` + CONTOUR + r`

Ce fil mesure $7 + 5 + 4 + 4 = 20$ cm.

:::propriete
Le périmètre d'un **polygone** est la somme des longueurs de tous ses côtés, écrites dans la même unité.
:::

Sur une figure, des côtés qui portent le **même codage** (les mêmes petits traits) ont la même longueur. Sur un quadrillage, on compte les côtés de carreaux situés sur le bord.

:::question Le périmètre, est-ce la place occupée par la figure ?
Non. La place occupée, c'est l'**aire** (chapitre 6M2). Pour poser une clôture, on cherche un périmètre, en m. Pour semer du gazon, une aire, en m².
:::`
      },
      {
        title: '4. Carré, rectangle, côté manquant',
        content: r`:::propriete Deux formules
• Carré de côté $c$ : $P = 4 \times c$.
• Rectangle de longueur $L$ et de largeur $\ell$ : $P = 2 \times (L + \ell)$.
:::

Le rectangle a **deux** longueurs et **deux** largeurs. $L + \ell$ n'est donc que la moitié du tour : c'est le **demi-périmètre**.

:::exemple
Un rectangle de $9$ cm sur $3{,}5$ cm a pour périmètre $2 \times (9 + 3{,}5) = 2 \times 12{,}5 = 25$ cm.
:::

Quand tous les côtés ont la même longueur, on multiplie ce côté par leur nombre. C'est le cas du losange ($4$ côtés), du triangle équilatéral ($3$), du pentagone régulier ($5$) et de l'hexagone régulier ($6$).

:::methode Retrouver un côté
• Carré de périmètre $14$ cm : son côté mesure $14 \div 4 = 3{,}5$ cm.
• Rectangle de périmètre $30$ m et de longueur $11$ m : le demi-périmètre est $30 \div 2 = 15$ m, donc la largeur est $15 - 11 = 4$ m.
• Autre polygone : on soustrait du périmètre les côtés connus.
:::`
      },
      {
        title: '5. Le périmètre d\'un disque',
        content: r`Un **rayon** va du centre à un point du cercle. Un **diamètre** joint deux points du cercle en passant par le centre. Le diamètre est le **double** du rayon : $d = 2 \times r$.

` + DISQUE + r`

:::idee
Pour « déplier » un cercle, on fait rouler une roue. En un tour, elle avance d'une longueur égale à son périmètre.
:::

` + ROUE + r`

Le périmètre vaut **un peu plus de $3$ fois** le diamètre. On le vérifie en mesurant des objets ronds avec une ficelle.

| Objet | Tour $P$ | Diamètre $d$ | $P \div d$ |
|:---:|:---:|:---:|:---:|
| Verre | $22$ cm | $7$ cm | $\approx 3{,}14$ |
| Boîte | $31{,}5$ cm | $10$ cm | $= 3{,}15$ |
| Assiette | $76$ cm | $24$ cm | $\approx 3{,}17$ |

Les écarts viennent des mesures. Le quotient exact est le même pour tous les disques. On le note $\pi$ (« pi »).

:::propriete Périmètre du disque
Le périmètre d'un disque est **proportionnel** à son diamètre :
$$P = \pi \times d \qquad \text{ou} \qquad P = 2 \times \pi \times r$$
:::

Le nombre $\pi = 3{,}14159\ldots$ n'est pas décimal. $\pi \times 8$, ou $8\pi$, est une **valeur exacte**. Dès qu'on remplace $\pi$ par $3{,}14$, on écrit $\approx$.

:::exemple Le ruban de la boîte
Le diamètre est $20$ cm : $P = \pi \times 20 \approx 3{,}14 \times 20 = 62{,}8$ cm. Il faut environ $63$ cm de ruban.
:::

:::methode Retrouver le diamètre
On divise le périmètre par $3{,}14$ : $47{,}1 \div 3{,}14 = 15$ cm.
:::

:::question Un diamètre deux fois plus grand donne-t-il un périmètre deux fois plus grand ?
Oui : le périmètre est proportionnel au diamètre. Avec $40$ cm de diamètre, on trouve environ $2 \times 62{,}8 = 125{,}6$ cm.
:::`
      },
      {
        title: '6. Les figures composées',
        content: r`On suit le contour avec le doigt, et on additionne les morceaux rencontrés. Un segment **à l'intérieur** de la figure ne compte pas.

` + COMPOSEE + r`

:::exemple
Le contour bleu comprend deux longueurs, une seule largeur et un demi-cercle.
• Segments : $9 + 4 + 9 = 22$ m.
• Demi-cercle : $\pi \times 4 \div 2 \approx 3{,}14 \times 4 \div 2 = 6{,}28$ m.
• Périmètre : environ $22 + 6{,}28 = 28{,}28$ m.
:::

Et si l'on découpe un petit rectangle dans un grand ?

` + COINS + r`

Couper ainsi un **coin** ne change pas le périmètre : les côtés rouges remplacent les côtés enlevés. Une **encoche** l'augmente : ses deux bords rouges s'ajoutent.

:::question Le périmètre diminue-t-il toujours quand on enlève un morceau ?
Non. L'aire diminue, mais le périmètre peut rester le même, ou augmenter.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Convertir une longueur',
        example: r`Convertir $2{,}75$ km en m, puis $640$ mm en dm.`,
        steps: [
          r`**Écrire l'égalité entre les deux unités.** $1$ km $= 1\,000$ m. Pour l'autre : $1$ dm $= 100$ mm.`,
          r`**Choisir l'opération.** Du km au m, l'unité est plus petite : on multiplie. Du mm au dm, elle est plus grande : on divise.`,
          r`**Calculer.** $2{,}75 \times 1\,000 = 2\,750$, donc $2{,}75$ km $= 2\,750$ m. Et $640 \div 100 = 6{,}4$, donc $640$ mm $= 6{,}4$ dm.`,
          r`**Contrôler.** Vers une unité plus petite, le nombre grandit. Sinon, il diminue.`
        ]
      },
      {
        title: 'Méthode : Calculer le périmètre d\'un disque',
        example: r`Un plateau rond a un rayon de $15$ cm. Calculer son périmètre, avec $3{,}14$ pour $\pi$.`,
        steps: [
          r`**Trouver le diamètre.** On connaît le rayon : $d = 2 \times 15 = 30$ cm.`,
          r`**Appliquer la formule.** $P = \pi \times 30 \approx 3{,}14 \times 30 = 94{,}2$ cm.`,
          r`**Contrôler.** $3$ fois le diamètre font $90$ cm. Le résultat est un peu plus grand : c'est cohérent.`
        ]
      },
      {
        title: 'Méthode : Calculer le périmètre d\'une figure composée',
        example: r`Un carré de côté $8$ cm est surmonté d'un demi-cercle de diamètre $8$ cm. Calculer le périmètre de la figure, avec $3{,}14$ pour $\pi$.`,
        steps: [
          r`**Repérer les morceaux du contour.** Trois côtés du carré, car le quatrième est à l'intérieur, et un demi-cercle.`,
          r`**Calculer chaque morceau.** $3 \times 8 = 24$ cm, et $\pi \times 8 \div 2 \approx 3{,}14 \times 8 \div 2 = 12{,}56$ cm.`,
          r`**Additionner.** $P \approx 24 + 12{,}56 = 36{,}56$ cm.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème de roue',
        example: r`Une roue a un diamètre de $0{,}5$ m. Quelle distance parcourt-elle en $20$ tours ? Combien de tours complets fait-elle en $100$ m ? (Prendre $3{,}14$ pour $\pi$.)`,
        steps: [
          r`**Calculer un tour.** La roue avance de son périmètre : $3{,}14 \times 0{,}5 = 1{,}57$ m.`,
          r`**Du nombre de tours à la distance, multiplier.** $20 \times 1{,}57 = 31{,}4$ m.`,
          r`**De la distance au nombre de tours, diviser.** Même unité d'abord. $100 \div 1{,}57 \approx 63{,}7$ : la roue fait $63$ tours complets.`
        ]
      }
    ],
    traps: [
      r`On n'additionne pas des unités différentes : $3\text{ m} + 20\text{ cm}$ ne fait pas $23$, mais $300 + 20 = 320$ cm.`,
      r`Dans $P = \pi \times d$, il faut le **diamètre**. Si l'énoncé donne le rayon, on le double d'abord.`,
      r`$L \times \ell$ donne l'**aire** du rectangle. Pour le périmètre, on additionne des côtés.`,
      r`Le contour d'un **demi-disque** comprend un demi-cercle **et** le diamètre.`
    ],
    recap: [
      r`$1\text{ km} = 1\,000\text{ m}$ ; $1\text{ m} = 100\text{ cm}$ ; $1\text{ cm} = 10\text{ mm}$.`,
      r`Unité plus petite : on multiplie. Unité plus grande : on divise.`,
      r`**Périmètre** : longueur du contour, dans une seule unité.`,
      r`**Carré** : $P = 4 \times c$. **Rectangle** : $P = 2 \times (L + \ell)$.`,
      r`**Disque** : $P = \pi \times d$, avec $d = 2 \times r$ et $\pi \approx 3{,}14$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
