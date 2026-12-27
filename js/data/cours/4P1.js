/**
 * Cours 4P1 : proportionnalité, ratios et pourcentages. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, T, L, fleche, repere } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];

  // Prix de deux parkings : une droite passe par l'origine, l'autre non
  const GRAPHES = repere({
    x: [0, 6], y: [0, 12], pasY: 2,
    courbes: [{ f: (x) => 2 * x, nom: 'A', c: C.bleu, passe: [0, 3, 5] }, { f: (x) => x + 4, nom: 'B', c: C.orange, passe: [0, 2] }],
    dit: 'Repère : durée en heures en abscisse, prix en euros en ordonnée. La droite A passe par l\'origine et par le point (3 ; 6). La droite B coupe l\'axe vertical en 4 et passe par le point (2 ; 6).'
  });

  // 21 L de vert dans le ratio 2 : 5, soit 7 parts de 3 L
  const RATIO = fig('Bande de longueur totale 21 L, partagée en 7 parts égales de 3 L. Les 2 premières parts sont pour le bleu, les 5 suivantes pour le jaune.',
    range(7).map((k) => rect(44 * k, 0, 44, 38, { fond: k < 2 ? C.bleu : C.orange, f: 0.25 }) + T(22 + 44 * k, 24, '3 L')).join('')
    + L(0, -12, 308, -12, { c: C.gris, w: 1.5 }) + L(0, -17, 0, -7, { c: C.gris, w: 1.5 }) + L(308, -17, 308, -7, { c: C.gris, w: 1.5 }) + T(154, -20, '21 L')
    + T(44, 60, 'bleu : 2 parts', { c: C.bleu }) + T(198, 60, 'jaune : 5 parts', { c: C.orange }));

  // 200 €, puis deux hausses de 10 %
  const COEFFICIENTS = fig('Trois prix dans des cases : 200 €, 220 €, 242 €. Au-dessus, deux flèches vers la droite portent « × 1,1 ». En dessous, deux flèches vers la gauche portent « ÷ 1,1 ».',
    ['200 €', '220 €', '242 €'].map((s, k) => rect(122 * k, 0, 70, 40, { fond: C.bleu, f: 0.15 }) + T(35 + 122 * k, 25, s, { t: 15 })).join('')
    + [0, 1].map((k) => fleche([42 + 122 * k, -14], [150 + 122 * k, -14], { c: C.vert }) + T(96 + 122 * k, -24, '× 1,1', { c: C.vert })
      + fleche([150 + 122 * k, 54], [42 + 122 * k, 54], { c: C.rouge }) + T(96 + 122 * k, 76, '÷ 1,1', { c: C.rouge })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4P1'] || {};
  window.MATHS_COURSES['4P1'] = {
    title: '4P1 : Proportionnalité, ratios et pourcentages',
    domain: 'Organisation et Gestion de Données',
    intro: r`Pour obtenir un certain vert, un peintre mélange $2$ L de bleu et $5$ L de jaune. Il lui faut $21$ L de ce vert. Combien de litres de chaque couleur doit-il prendre ?

**La question du chapitre :** comment garder les mêmes proportions quand on change la quantité ?`,
    prerequis: [
      { id: '5P1', pour: 'compléter un tableau de proportionnalité, prendre un pourcentage' },
      { id: '4N2', pour: 'prendre une fraction d\'une quantité, simplifier un quotient' }
    ],
    objectives: [
      'Reconnaître une situation de proportionnalité dans un tableau ou sur un graphique.',
      'Calculer une quatrième proportionnelle par la procédure la plus commode.',
      'Partager une quantité selon un ratio, ou retrouver le total à partir d\'une part.',
      'Appliquer un pourcentage, calculer une hausse ou une baisse, retrouver un total.',
      'Calculer une vitesse, une distance ou une durée, et convertir les durées.',
      'Utiliser des grandeurs quotients et produits, changer d\'unités.',
      'Utiliser une formule qui traduit une proportionnalité.',
      'Pour aller plus loin : utiliser un coefficient multiplicateur (notion étudiée en 3e).'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître la proportionnalité',
        content: r`:::definition
Deux grandeurs sont **proportionnelles** quand on passe de l'une à l'autre en multipliant toujours par le même nombre. Ce nombre est le **coefficient de proportionnalité**.
:::

:::exemple Dans un tableau
| Corde (m) | $2$ | $6$ | $9$ |
|---|---|---|---|
| Prix (€) | $5$ | $15$ | $22{,}5$ |

On calcule les quotients : $\dfrac{5}{2} = 2{,}5$ ; $\dfrac{15}{6} = 2{,}5$ ; $\dfrac{22{,}5}{9} = 2{,}5$. Ils sont tous égaux : le prix est proportionnel à la longueur, de coefficient $2{,}5$.
:::

:::propriete Sur un graphique
Une situation de proportionnalité est représentée par des points alignés **avec l'origine** du repère.
:::

Voici les prix de deux parkings, en euros, selon la durée en heures.

` + GRAPHES + r`

• Droite A : elle passe par l'origine. Le prix est proportionnel à la durée ($2$ € par heure).
• Droite B : elle coupe l'axe vertical en $4$. Il n'y a pas proportionnalité : on paie $4$ € dès l'entrée.

:::question Au parking B, paie-t-on deux fois plus pour une durée double ?
Non. On paie $6$ € pour $2$ h et $8$ € pour $4$ h.
:::`
      },
      {
        title: '2. Calculer une quatrième proportionnelle',
        content: r`On connaît trois nombres, on cherche le quatrième.

:::exemple $6$ m de corde coûtent $15$ €. Combien coûtent $10$ m ?
• **Passage à l'unité** : $1$ m coûte $15 \div 6 = 2{,}5$ €, donc $10$ m coûtent $10 \times 2{,}5 = 25$ €. Le coefficient est $2{,}5$.
• **Linéarité** : $2$ m coûtent $3$ fois moins que $6$ m, soit $5$ €. Donc $10$ m coûtent $5 \times 5 = 25$ €.
• **Produit en croix** : $\dfrac{15 \times 10}{6} = 25$ €.
:::

:::propriete Produit en croix
Dans un tableau de proportionnalité, les produits en croix sont égaux.

| $a$ | $c$ |
|---|---|
| $b$ | $d$ |

$$a \times d = b \times c, \quad \text{donc} \quad d = \frac{b \times c}{a}$$
:::

:::demonstration Pourquoi ?
1. Les quotients sont égaux : $\dfrac{b}{a} = \dfrac{d}{c}$ (avec $a$ et $c$ non nuls).
2. On multiplie les deux membres par $a \times c$ : $b \times c = a \times d$.
:::

:::exemple Échelle d'une carte
Les distances sur la carte et en réalité sont proportionnelles. À l'échelle $\dfrac{1}{50\,000}$, $1$ cm représente $50\,000$ cm, soit $500$ m. Donc $7$ cm représentent $7 \times 500 = 3\,500$ m, soit $3{,}5$ km.
:::

:::question $10$ m, c'est $4$ m de plus que $6$ m. Paie-t-on $4$ € de plus ?
Non : $4$ m de corde coûtent $4 \times 2{,}5 = 10$ €. Ajouter le même nombre aux deux grandeurs ne conserve pas les proportions.
:::`
      },
      {
        title: '3. Partager selon un ratio',
        content: r`:::definition
• Deux nombres $x$ et $y$ sont dans le **ratio** $a : b$ si $\dfrac{x}{a} = \dfrac{y}{b}$.
• Trois nombres $x$, $y$ et $z$ sont dans le ratio $a : b : c$ si $\dfrac{x}{a} = \dfrac{y}{b} = \dfrac{z}{c}$.
:::

Ce quotient commun est la **valeur d'une part**. Dans le vert du peintre, le ratio bleu : jaune est $2 : 5$. Voici ses $21$ L.

` + RATIO + r`

Il y a $2 + 5 = 7$ parts égales. Une part vaut $21 \div 7 = 3$ L. Il faut donc $2 \times 3 = 6$ L de bleu et $5 \times 3 = 15$ L de jaune.

:::question Dans ce vert, le bleu représente-t-il $\dfrac{2}{5}$ du mélange ?
Non : $2$ parts sur $7$, donc $\dfrac{2}{7}$ du mélange. La fraction $\dfrac{2}{5}$ compare le bleu au **jaune**, pas au total.
:::

:::methode Trouver d'abord la valeur d'une part
| On connaît | On divise par |
|---|---|
| le total | la somme $a + b$ |
| la première quantité | $a$ |
| l'écart entre les deux | la différence de $a$ et $b$ |
:::

:::exemple On connaît une seule quantité
Avec $8$ L de bleu, une part vaut $8 \div 2 = 4$ L. Il faut $5 \times 4 = 20$ L de jaune, et on obtient $28$ L de vert.
:::

:::remarque
Un ratio se simplifie comme une fraction : $6 : 15$ et $2 : 5$ sont le même ratio. Avec trois nombres, on fait la somme des trois : $1 : 3 : 4$ donne $8$ parts.
:::`
      },
      {
        title: '4. Calculer avec des pourcentages',
        content: r`:::propriete Prendre un pourcentage
Prendre $t\,\%$ d'une quantité, c'est la multiplier par $\dfrac{t}{100}$.
:::

:::exemple Quatre questions différentes
• **Appliquer** : $35\,\%$ de $60$ €, c'est $60 \times \dfrac{35}{100} = 21$ €.
• **Exprimer une proportion en pourcentage** : $18$ élèves sur $45$, c'est $\dfrac{18}{45} = 0{,}4 = 40\,\%$.
• **Calculer une baisse** : un vélo à $250$ € baisse de $12\,\%$. La baisse est de $250 \times \dfrac{12}{100} = 30$ €. Le nouveau prix est $250 - 30 = 220$ €. Pour une hausse, on ajoute.
• **Retrouver le total** : $15\,\%$ des élèves d'un collège, c'est $72$ élèves. Donc $1\,\%$, c'est $72 \div 15 = 4{,}8$, et $100\,\%$, c'est $480$ élèves.
:::

:::attention
Un pourcentage est toujours un pourcentage **de quelque chose**. Une hausse de $10\,\%$ n'est pas une hausse de $10$ €.
:::

:::question Deux hausses de $10\,\%$ à la suite font-elles une hausse de $20\,\%$ ?
Non. Un prix de $200$ € passe à $220$ €. La deuxième hausse se calcule sur $220$ € : $22$ € de plus, soit $242$ €. La hausse totale est de $42$ € sur $200$ €, soit $21\,\%$.
:::`
      },
      {
        title: '5. Vitesse moyenne et durées',
        content: r`:::definition
La **vitesse moyenne** est le quotient de la distance parcourue par la durée :
$$v = \frac{d}{t}$$
On en déduit $d = v \times t$ et $t = \dfrac{d}{v}$.
:::

À vitesse constante, la distance est donc **proportionnelle** à la durée. Avec des km/h, la durée s'écrit en heures.

:::methode Convertir une durée
• Des minutes en heures : on **divise** par $60$. Ainsi $3$ h $12$ min $= 3 + \dfrac{12}{60} = 3{,}2$ h.
• La partie décimale en minutes : on la **multiplie** par $60$. Pour $1{,}35$ h, on calcule $0{,}35 \times 60 = 21$, donc $1$ h $21$ min.
:::

:::exemple
Un car parcourt $240$ km en $3$ h $12$ min. Sa vitesse moyenne est $v = \dfrac{240}{3{,}2} = 75$ km/h.
:::

:::question On fait $30$ km à $60$ km/h, puis $30$ km à $20$ km/h. La vitesse moyenne est-elle $40$ km/h ?
Non. La durée est $\dfrac{30}{60} + \dfrac{30}{20} = 0{,}5 + 1{,}5 = 2$ h pour $60$ km : la vitesse moyenne est $30$ km/h. On roule plus longtemps à la petite vitesse.
:::`
      },
      {
        title: '6. Grandeurs quotients, grandeurs produits',
        content: r`Certaines grandeurs s'obtiennent en **divisant** deux grandeurs (quotients), d'autres en les **multipliant** (produits). L'unité rappelle le calcul.

| Grandeur | Calcul | Unité |
|---|---|---|
| Débit | volume $\div$ durée | L/min |
| Masse volumique | masse $\div$ volume | g/cm³ |
| Concentration | masse dissoute $\div$ volume de solution | g/L |
| Énergie | puissance (kW) $\times$ durée (h) | kWh |
| Trafic | passagers $\times$ distance | passagers-kilomètres |

:::exemple
• Un robinet verse $52$ L en $4$ min. Son débit est $52 \div 4 = 13$ L/min. Pour $91$ L, il faut $91 \div 13 = 7$ min.
• Un appareil de $800$ W, soit $0{,}8$ kW, fonctionne $5$ h. Il consomme $0{,}8 \times 5 = 4$ kWh.
• Un car transporte $32$ passagers sur $25$ km. Le trafic est $32 \times 25 = 800$ passagers-kilomètres.
:::

:::methode Changer d'unités
On convertit chaque unité **séparément**. On rappelle que $1$ m³ $= 1\,000$ L et $1$ h $= 3\,600$ s.
Pour $54$ km/h, on fait $54\,000$ m en $3\,600$ s, donc $\dfrac{54\,000}{3\,600} = 15$ m/s.
:::

:::question Pourquoi $54$ km/h ne valent-ils pas $54\,000$ m/s ?
On parcourt $54\,000$ m en une **heure**, pas en une seconde. Il faut encore diviser par $3\,600$.
:::`
      },
      {
        title: '7. Des formules qui traduisent une proportionnalité',
        content: r`:::propriete
Si $y = k \times x$, avec $k$ fixé, alors $y$ est proportionnel à $x$. Le coefficient est $k$.
:::

| Formule | Proportionnalité | Coefficient |
|---|---|---|
| $d = v \times t$ | distance et durée | la vitesse $v$ |
| $U = R \times I$ (loi d'Ohm) | tension et intensité | la résistance $R$ |
| $L = 2\pi \times r$ | longueur d'un cercle et rayon | $2\pi$ |

:::exemple Loi d'Ohm
On mesure $U = 10$ V pour $I = 0{,}4$ A. La résistance est $R = \dfrac{10}{0{,}4} = 25$ ohms. Pour $I = 0{,}7$ A, la tension est $U = 25 \times 0{,}7 = 17{,}5$ V.
:::

:::exemple Longueur d'un arc
Sur un même cercle, la longueur d'un arc est proportionnelle à son angle au centre. Un tour complet correspond à $360^\circ$. Sur un cercle de longueur $90$ cm, un arc de $48^\circ$ mesure $\dfrac{48}{360} \times 90 = 12$ cm.
:::

:::question L'aire d'un carré est-elle proportionnelle à son côté ?
Non. Pour un côté de $2$ cm, l'aire est $4$ cm². Pour $4$ cm, elle est $16$ cm² : quatre fois plus grande.
:::`
      },
      {
        title: '8. Pour aller plus loin : le coefficient multiplicateur',
        content: r`Une hausse ou une baisse en **une seule** multiplication (notion étudiée en 3e).

:::propriete
• Augmenter de $t\,\%$, c'est multiplier par $1 + \dfrac{t}{100}$.
• Diminuer de $t\,\%$, c'est multiplier par $1 - \dfrac{t}{100}$.
:::

:::exemple
• Hausse de $5\,\%$ : on multiplie par $1 + 0{,}05 = 1{,}05$.
• Baisse de $35\,\%$ : on multiplie par $1 - 0{,}35 = 0{,}65$, car on paie $65\,\%$ du prix.
:::

Voici les deux hausses de $10\,\%$ de la partie 4 :

` + COEFFICIENTS + r`

• **À la suite**, les coefficients se multiplient : $1{,}1 \times 1{,}1 = 1{,}21$. La hausse totale est de $21\,\%$.
• **Pour revenir en arrière**, on **divise** par le coefficient : $242 \div 1{,}1 = 220$. Retirer $10\,\%$ de $242$ € serait faux.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une quatrième proportionnelle',
        example: r`$6$ L de peinture couvrent $45$ m². Quelle surface couvre-t-on avec $10$ L ?`,
        steps: [
          r`**Vérifier la proportionnalité.** Avec la même peinture, deux fois plus de litres couvrent une surface double.`,
          r`**Passer à l'unité.** $1$ L couvre $45 \div 6 = 7{,}5$ m².`,
          r`**Multiplier.** $10 \times 7{,}5 = 75$ : on couvre $75$ m².`,
          r`**Contrôler.** Le produit en croix donne aussi $\dfrac{45 \times 10}{6} = 75$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître la proportionnalité sur un graphique',
        example: r`Une droite passe par les points $(0 ; 3)$ et $(4 ; 11)$. Traduit-elle une situation de proportionnalité ?`,
        steps: [
          r`**Regarder si les points sont alignés.** C'est une droite : la première condition est remplie.`,
          r`**Regarder l'origine.** Pour $0$ en abscisse, on lit $3$ : la droite ne passe pas par l'origine.`,
          r`**Conclure.** Il faut les **deux** conditions. Ce n'est donc pas une situation de proportionnalité.`
        ]
      },
      {
        title: 'Méthode : Partager une somme selon un ratio',
        example: r`Partager $180$ € entre Arthur et Zoé dans le ratio $4 : 5$.`,
        steps: [
          r`**Compter les parts.** $4 + 5 = 9$ parts égales.`,
          r`**Calculer une part.** $180 \div 9 = 20$ €.`,
          r`**Multiplier.** Arthur reçoit $4 \times 20 = 80$ € et Zoé $5 \times 20 = 100$ €.`,
          r`**Contrôler le total.** $80 + 100 = 180$.`
        ]
      },
      {
        title: 'Méthode : Utiliser un ratio quand on connaît l\'écart',
        example: r`Dans un mélange, le ratio sel : sable est $3 : 8$. Il y a $40$ g de sable de plus que de sel. Quelle est la masse totale ?`,
        steps: [
          r`**Traduire l'écart en parts.** $8 - 3 = 5$ parts représentent $40$ g.`,
          r`**Calculer une part.** $40 \div 5 = 8$ g.`,
          r`**Répondre à la question.** Il y a $3 + 8 = 11$ parts, donc $11 \times 8 = 88$ g.`,
          r`**Contrôler.** $24$ g de sel et $64$ g de sable : l'écart est bien $40$ g.`
        ]
      },
      {
        title: 'Méthode : Retrouver un total à partir d\'un pourcentage',
        example: r`Dans un club, $45\,\%$ des adhérents sont des adultes. Il y a $108$ adultes. Combien y a-t-il d'adhérents ?`,
        steps: [
          r`**Repérer ce qu'on connaît.** $108$ est une **partie** : on cherche le total, donc un nombre plus grand.`,
          r`**Calculer $1\,\%$.** $108 \div 45 = 2{,}4$.`,
          r`**Passer à $100\,\%$.** $2{,}4 \times 100 = 240$ : le club a $240$ adhérents.`,
          r`**Contrôler.** $240 \times \dfrac{45}{100} = 108$.`
        ]
      },
      {
        title: 'Méthode : Calculer une distance ou une durée avec la vitesse',
        example: r`a) On roule à $80$ km/h pendant $1$ h $36$ min. Quelle distance parcourt-on ? b) Combien de temps faut-il pour faire $21$ km à $28$ km/h ?`,
        steps: [
          r`**a) Écrire la durée en heures.** $36 \div 60 = 0{,}6$, donc $1$ h $36$ min $= 1{,}6$ h.`,
          r`**a) Multiplier.** $d = v \times t = 80 \times 1{,}6 = 128$ km.`,
          r`**b) Diviser.** $t = \dfrac{d}{v} = \dfrac{21}{28} = 0{,}75$ h.`,
          r`**b) Convertir en minutes.** $0{,}75 \times 60 = 45$ min.`
        ]
      },
      {
        title: 'Méthode : Convertir une grandeur composée',
        example: r`Exprimer un débit de $4{,}8$ m³/h en L/min.`,
        steps: [
          r`**Convertir le volume.** $4{,}8$ m³ $= 4\,800$ L. Il s'écoule $4\,800$ L par heure.`,
          r`**Convertir la durée.** Une heure, c'est $60$ min : en une minute, il s'écoule $60$ fois moins d'eau.`,
          r`**Conclure.** $4\,800 \div 60 = 80$, donc $4{,}8$ m³/h $= 80$ L/min.`
        ]
      },
      {
        title: 'Méthode : Calculer une concentration et s\'en servir',
        example: r`On dissout $100$ g de sel pour obtenir $4$ L d'eau salée. a) Quelle est la concentration ? b) Quelle masse de sel y a-t-il dans $6$ L ? c) Quel volume prépare-t-on avec $200$ g de sel ?`,
        steps: [
          r`**a) Diviser la masse par le volume.** $\dfrac{100}{4} = 25$ g/L : chaque litre contient $25$ g de sel.`,
          r`**b) Multiplier.** $25 \times 6 = 150$ g.`,
          r`**c) Chercher combien de fois $25$ g.** $200 \div 25 = 8$ L.`
        ]
      },
      {
        title: 'Méthode : Retrouver un prix avant une hausse ou une baisse (pour aller plus loin)',
        example: r`Après une baisse de $15\,\%$, un casque coûte $68$ €. Quel était son prix avant la baisse ?`,
        steps: [
          r`**Trouver le coefficient.** On paie $100\,\% - 15\,\% = 85\,\%$ du prix : on a multiplié par $0{,}85$.`,
          r`**Écrire l'égalité.** prix de départ $\times\ 0{,}85 = 68$.`,
          r`**Diviser.** $68 \div 0{,}85 = 80$ : le casque coûtait $80$ €.`,
          r`**Contrôler.** $80 \times 0{,}85 = 68$.`
        ]
      }
    ],
    traps: [
      r`Une droite ne suffit pas : pour traduire une proportionnalité, elle doit aussi passer par **l'origine**.`,
      r`Dans le ratio $2 : 5$, la première quantité est $\dfrac{2}{7}$ du total, et non $\dfrac{2}{5}$. On compte **toutes** les parts.`,
      r`$1{,}5$ h n'est pas $1$ h $50$ min : c'est une heure et demie, donc $1$ h $30$ min.`,
      r`Deux hausses de $10\,\%$ ne font pas une hausse de $20\,\%$.`
    ],
    recap: [
      r`**Proportionnalité** : on multiplie toujours par le même nombre. Sur un graphique, les points sont alignés avec l'origine.`,
      r`**Quatrième proportionnelle** : passage à l'unité, linéarité ou produit en croix.`,
      r`**Ratio** $a : b$ : partager en $a + b$ parts égales, puis calculer la valeur d'une part.`,
      r`Prendre $t\,\%$ d'une quantité, c'est la multiplier par $\dfrac{t}{100}$.`,
      r`$v = \dfrac{d}{t}$, avec $15$ min $= 0{,}25$ h : on divise les minutes par $60$.`,
      r`**Grandeurs quotients** : vitesse, débit, masse volumique, concentration. **Grandeurs produits** : énergie, trafic.`,
      r`Pour aller plus loin : une hausse de $t\,\%$ multiplie par $1 + \dfrac{t}{100}$, une baisse par $1 - \dfrac{t}{100}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
