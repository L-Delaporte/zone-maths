/**
 * Cours 1TC1 : proportions, pourcentages et évolutions. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, T, L, fleche } = window.MathsGenerators.atelierFigures;

  // Trois bandes emboîtées : tous les salariés, ceux qui télétravaillent, ceux qui le font chaque jour
  const bandeau = (y, w, c) => rect(0, y, w, 32, { fond: c, f: 0.2, c, w: 2 });
  const trait = (x, y) => L(x, y, x, y + 16, { c: C.gris, w: 1.5, d: '4 3' });
  const EMBOITES = fig('Trois bandes l\'une sous l\'autre, alignées à gauche. La première, entière, représente tous les salariés : 100 %. La deuxième mesure 45 % de la première : les télétravailleurs. La troisième mesure 20 % de la deuxième : ceux qui télétravaillent chaque jour. Elle mesure 9 % de la première.',
    bandeau(0, 320, C.gris) + T(160, 21, 'tous les salariés : 100 %', { t: 15 })
    + trait(0, 32) + trait(144, 32) + bandeau(48, 144, C.bleu) + T(152, 69, 'télétravail : 45 %', { a: 'start', t: 15, c: C.bleu })
    + trait(0, 80) + trait(28.8, 80) + bandeau(96, 28.8, C.rouge) + T(37, 117, 'chaque jour : 20 % des 45 %', { a: 'start', t: 15, c: C.rouge }));

  // Départ, coefficient, arrivée : un panier de courses à 50 €, puis 58 €
  const AVANT_APRES = fig('Deux bandes alignées à gauche. En haut, le prix de départ, 50 euros : 100 %. En bas, le prix d\'arrivée, 58 euros : la même longueur, plus un morceau de 16 %. Une flèche descend de la première bande à la seconde ; elle est marquée × 1,16.',
    rect(0, 0, 220, 34, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + T(110, 22, 'départ : 50 €', { t: 15, c: C.bleu })
    + fleche([110, 40], [110, 74], { c: C.encre }) + T(120, 63, '× 1,16', { a: 'start', t: 16 })
    + rect(0, 80, 220, 34, { fond: C.bleu, f: 0.2, c: C.bleu, w: 2 }) + rect(220, 80, 35.2, 34, { fond: C.orange, f: 0.35, c: C.orange, w: 2 })
    + T(110, 102, 'arrivée : 58 €', { t: 15, c: C.bleu }) + T(238, 134, '+ 16 %', { t: 15, c: C.orange }));

  // Les mêmes ventes, deux axes : à gauche l'axe est coupé
  const mini = (x, titre, bas, haut, pas) => {
    const Y = (v) => 150 - 120 * (v - bas) / (haut - bas); let s = '';
    for (let v = bas; v <= haut; v += pas) s += L(x, Y(v), x + 104, Y(v), { c: C.gris, w: 0.8 }) + T(x - 6, Y(v) + 5, String(v), { a: 'end', t: 13 });
    return s + rect(x + 14, Y(500), 30, 150 - Y(500), { fond: C.bleu, f: 0.45, c: C.bleu }) + rect(x + 60, Y(520), 30, 150 - Y(520), { fond: C.bleu, f: 0.45, c: C.bleu })
      + T(x + 29, 168, 'mars', { t: 13 }) + T(x + 75, 168, 'avril', { t: 13 }) + T(x + 48, 14, titre, { t: 14 });
  };
  const AXES = fig('Deux diagrammes en barres des mêmes ventes : 500 en mars et 520 en avril. À gauche, l\'axe commence à 490 : la barre d\'avril est trois fois plus haute que celle de mars. À droite, l\'axe commence à 0 : les deux barres ont presque la même hauteur.',
    mini(34, 'Axe coupé', 490, 530, 10) + mini(208, 'Axe entier', 0, 600, 200));

  // Un diagramme en boîte, chaque trait nommé
  const X = (v) => 12 + 9.4 * (v - 10);
  const BOITE = fig('Diagramme en boîte sur un axe gradué de 10 à 40, de 5 en 5. Minimum : 12. Premier quartile : 17. Médiane : 24. Troisième quartile : 30. Maximum : 38.',
    L(X(10), 104, X(41), 104) + [10, 15, 20, 25, 30, 35, 40].map((v) => L(X(v), 99, X(v), 109) + T(X(v), 125, String(v), { t: 14 })).join('')
    + L(X(12), 62, X(17), 62) + L(X(30), 62, X(38), 62) + L(X(12), 52, X(12), 72) + L(X(38), 52, X(38), 72)
    + rect(X(17), 44, X(30) - X(17), 36, { fond: C.bleu, f: 0.22, c: C.bleu, w: 2 }) + L(X(24), 44, X(24), 80, { c: C.rouge, w: 3 })
    + T(X(12), 40, 'min', { t: 14 }) + T(X(17) + 4, 34, 'Q1', { t: 15, c: C.bleu }) + T(X(24), 34, 'médiane', { t: 15, c: C.rouge }) + T(X(30) + 4, 34, 'Q3', { t: 15, c: C.bleu }) + T(X(38), 40, 'max', { t: 14 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1TC1'] || {};
  window.MATHS_COURSES['1TC1'] = {
    title: '1TC1 : Automatismes : proportions, pourcentages et évolutions',
    domain: 'Nombres et calculs',
    intro: r`« Les prix ont augmenté de $8\,\%$, puis baissé de $8\,\%$. Ils sont donc revenus au départ. » C'est faux.

**La question du chapitre :** comment lire et calculer juste avec des pourcentages, dans un budget, un article ou un graphique ? Devant chaque pourcentage, on se demande : **sur quoi** porte-t-il ?`,
    prerequis: [
      { id: '2N5', pour: 'proportions, taux d\'évolution, coefficient multiplicateur' },
      { id: '2S1', pour: 'médiane, quartiles, diagramme en boîte' },
      { id: '2G3', pour: 'équation réduite d\'une droite' }
    ],
    objectives: [
      'Calculer une proportion, une proportion d\'une proportion.',
      'Calculer un taux d\'évolution, un coefficient multiplicateur.',
      'Enchaîner des évolutions, revenir au départ.',
      'Distinguer points et pourcentages, repérer un graphique trompeur.',
      'Estimer un résultat, utiliser une formule, lire un graphique.'
    ],
    keyPoints: [
      {
        title: '1. Une proportion : une partie d\'un tout',
        content: r`:::definition
La **proportion** d'une partie dans un tout est le quotient $p = \dfrac{\text{partie}}{\text{tout}}$. C'est un nombre compris entre $0$ et $1$.
:::

:::exemple Trois écritures du même nombre
Sur $640$ personnes interrogées, $208$ lisent la presse chaque jour :
$$\frac{208}{640} = \frac{13}{40} = 0{,}325 = 32{,}5\,\%$$
:::

:::methode Calculer de tête $35\,\%$ de $80$ €
$10\,\%$ font $8$ €, donc $30\,\%$ font $24$ €. $5\,\%$ font $4$ €. En tout : $28$ €.
:::

:::exemple Retrouver le tout
$90$ foyers représentent $18\,\%$ d'un quartier. Le quartier compte $90 \div 0{,}18 = 500$ foyers.
:::

:::question $0{,}4$, est-ce $4\,\%$ ?
Non. $0{,}4 = \dfrac{40}{100} = 40\,\%$. Et $4\,\% = 0{,}04$.
:::`
      },
      {
        title: '2. Une proportion d\'une proportion',
        content: r`Dans une entreprise, $45\,\%$ des salariés télétravaillent. **Parmi eux**, $20\,\%$ le font chaque jour.

` + EMBOITES + r`

On prend $20\,\%$ **de** $45\,\%$.

:::propriete
Si $A$ est une partie de $B$, et $B$ une partie de $E$, les proportions se **multiplient** :
$$p_{A/E} = p_{A/B} \times p_{B/E}$$
:::

:::exemple Dans les deux sens
• $0{,}2 \times 0{,}45 = 0{,}09$ : $9\,\%$ des salariés télétravaillent chaque jour.
• À l'envers, on divise : $\dfrac{0{,}09}{0{,}45} = 0{,}2$, soit $20\,\%$ des télétravailleurs.
:::

Ce sont les mêmes personnes, comparées à deux groupes différents.`
      },
      {
        title: '3. Taux d\'évolution et coefficient multiplicateur',
        content: r`Un panier de courses passe de $50$ € à $58$ €.

` + AVANT_APRES + r`

:::definition
Une quantité passe de $V_0$ (départ, non nul) à $V_1$ (arrivée).
• **Taux d'évolution** : $t = \dfrac{V_1 - V_0}{V_0}$.
• **Coefficient multiplicateur** : $CM = \dfrac{V_1}{V_0} = 1 + t$.
:::

:::exemple
$t = \dfrac{58 - 50}{50} = 0{,}16$, soit $+16\,\%$, et $CM = 1 + 0{,}16 = 1{,}16$.
:::

| Évolution | Calcul | $CM$ |
|---|---|---|
| $+3{,}5\,\%$ | $1 + 0{,}035$ | $1{,}035$ |
| $-45\,\%$ | $1 - 0{,}45$ | $0{,}55$ |
| $+130\,\%$ | $1 + 1{,}3$ | $2{,}3$ |

:::propriete
$V_1 = V_0 \times CM$ et $V_0 = V_1 \div CM$ : on multiplie pour avancer, on divise pour revenir.
:::

:::question Un prix multiplié par $0{,}7$ a-t-il baissé de $70\,\%$ ?
Non : il **reste** $70\,\%$ du prix. La baisse est de $30\,\%$.
:::`
      },
      {
        title: '4. Plusieurs évolutions à la suite',
        content: r`:::propriete
Quand des évolutions se suivent, on **multiplie** les coefficients :
$$CM = CM_1 \times CM_2 \times \ldots$$
La même évolution répétée $n$ fois a pour coefficient $CM^n$. L'ordre des évolutions ne change pas le résultat.
:::

On n'additionne pas les taux : le second porte sur une valeur qui a **déjà changé**.

:::exemple Le début du chapitre
$+8\,\%$ puis $-8\,\%$ : $1{,}08 \times 0{,}92 = 0{,}9936$. Les prix ont baissé de $0{,}64\,\%$.
:::

:::exemple Chaque année, $-4\,\%$
• En $2$ ans : $0{,}96^2 = 0{,}9216$, soit $-7{,}84\,\%$.
• **Quand** la baisse dépasse-t-elle $15\,\%$ ? $0{,}96^3 \approx 0{,}885$ et $0{,}96^4 \approx 0{,}849$ : au bout de $4$ ans.
:::
`
      },
      {
        title: '5. Revenir au départ, atteindre un objectif',
        content: r`:::propriete Évolution réciproque
L'évolution qui ramène à la valeur de départ a pour coefficient $\dfrac{1}{CM}$.
:::

:::exemple
Après une hausse de $15\,\%$ : $\dfrac{1}{1{,}15} \approx 0{,}87$. Une baisse d'environ $13\,\%$ ramène au départ. Une baisse de $15\,\%$ serait trop forte : elle porterait sur le prix **augmenté**.
:::

:::exemple Une évolution manquante
$+12\,\%$ la première année ; objectif sur deux ans : $+40\,\%$. Donc $CM_2 = \dfrac{1{,}4}{1{,}12} = 1{,}25$ : il faut $+25\,\%$ la deuxième année.
:::`
      },
      {
        title: '6. Lire un chiffre dans la presse',
        content: r`:::definition Points de pourcentage
Quand une grandeur est **déjà** en pourcentage, la différence des deux nombres se dit en **points**.
:::

:::exemple
Un taux de chômage passe de $8\,\%$ à $10\,\%$. Il augmente de $2$ **points**. Son taux d'évolution est $\dfrac{10 - 8}{8} = 0{,}25$, soit $+25\,\%$.
:::

Un dessin peut tromper aussi. Voici deux fois les mêmes ventes :

` + AXES + r`

À gauche, l'axe commence à $490$ : les ventes semblent tripler. En fait, $\dfrac{520 - 500}{500} = 0{,}04$ : $+4\,\%$. On lit les **nombres** de l'axe.`
      },
      {
        title: '7. Estimer, utiliser une formule',
        content: r`:::methode Ordre de grandeur
On remplace chaque nombre par un nombre proche et simple. $29{,}7 \times 412$ est proche de $30 \times 400 = 12\,000$. Si la calculatrice affiche $1\,223{,}64$, on a mal tapé.
:::

:::exemple Une formule de la vie courante
Un appareil de $P$ watts qui marche $t$ heures consomme $E = \dfrac{P \times t}{1\,000}$ kWh.
• Radiateur de $1\,500$ W pendant $6$ h : $E = \dfrac{1\,500 \times 6}{1\,000} = 9$ kWh.
• **Isoler** $t$ : on fait la même opération des deux côtés. $1\,000 E = P \times t$, donc $t = \dfrac{1\,000 E}{P}$.
:::`
      },
      {
        title: '8. Lire un graphique',
        content: r`| On cherche | On fait |
|:---|:---|
| l'image $f(3)$ | partir de $3$ sur l'axe horizontal, lire la hauteur de la courbe |
| les solutions de $f(x) = 5$ | repérer les points de hauteur $5$, lire leurs abscisses |

:::propriete Droite passant par $A$ et $B$ (avec $x_A \neq x_B$)
Son équation est $y = mx + p$, avec $m = \dfrac{y_B - y_A}{x_B - x_A}$ et $p = y_A - m x_A$.
:::

:::exemple
$A(2 ; 1)$ et $B(6 ; 7)$ : $m = \dfrac{7 - 1}{6 - 2} = 1{,}5$ et $p = 1 - 1{,}5 \times 2 = -2$. L'équation est $y = 1{,}5x - 2$.
:::

Âges des membres d'une chorale, en **diagramme en boîte** :

` + BOITE + r`

Chacun des quatre morceaux contient environ un quart des membres. Écart interquartile : $Q_3 - Q_1 = 30 - 17 = 13$ ans. Étendue : $38 - 12 = 26$ ans.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un taux global à partir de deux évolutions',
        example: r`Une facture de gaz augmente de $35\,\%$, puis baisse de $12\,\%$. Quel est le taux d'évolution global ?`,
        steps: [
          r`**Écrire les coefficients.** $1 + 0{,}35 = 1{,}35$ et $1 - 0{,}12 = 0{,}88$.`,
          r`**Multiplier.** $1{,}35 \times 0{,}88 = 1{,}188$.`,
          r`**Revenir au taux.** $1{,}188 - 1 = 0{,}188$ : la facture a augmenté de $18{,}8\,\%$, et non de $23\,\%$.`
        ]
      },
      {
        title: 'Méthode : Retrouver une valeur initiale',
        example: r`Après une baisse de $18\,\%$, un billet de train coûte $41$ €. Quel était son prix ?`,
        steps: [
          r`**Écrire le coefficient.** $1 - 0{,}18 = 0{,}82$, donc $V_0 \times 0{,}82 = 41$.`,
          r`**Diviser.** $V_0 = 41 \div 0{,}82 = 50$ €.`,
          r`**Contrôler.** $50 \times 0{,}82 = 41$. Après plusieurs évolutions, on divise par le produit des coefficients.`
        ]
      },
      {
        title: 'Méthode : Calculer un taux d\'évolution entre deux valeurs',
        example: r`Une ville comptait $125$ hectares de parcs ; elle en compte $140$. Quel est le taux d'évolution ?`,
        steps: [
          r`**Calculer la variation.** $140 - 125 = 15$.`,
          r`**Diviser par le départ.** $\dfrac{15}{125} = 0{,}12$ : la surface a augmenté de $12\,\%$.`
        ]
      },
      {
        title: 'Méthode : Raisonner sur 1 000 personnes ou 100 €',
        example: r`$30\,\%$ des habitants font du sport en club. Parmi eux, $36\,\%$ ont moins de $18$ ans. Or $24\,\%$ des habitants ont moins de $18$ ans. Quelle proportion **des moins de $18$ ans** fait du sport en club ?`,
        steps: [
          r`**Imaginer $1\,000$ habitants.** $300$ font du sport en club ; $240$ ont moins de $18$ ans.`,
          r`**Compter ceux qui sont dans les deux groupes.** $0{,}36 \times 300 = 108$ jeunes sportifs.`,
          r`**Diviser par le bon groupe.** $\dfrac{108}{240} = 0{,}45$, soit $45\,\%$.`,
          r`**Adapter.** Pour un budget, on fait évoluer chaque part de $100$ €, puis on additionne.`
        ]
      },
      {
        title: 'Méthode : Évolution d\'un quotient',
        example: r`Une revue perd $10\,\%$ de ses pages et son prix augmente de $8\,\%$. Comment évolue le prix par page ?`,
        steps: [
          r`**Écrire les coefficients.** Prix : $1{,}08$. Pages : $0{,}9$.`,
          r`**Diviser les coefficients.** Le prix par page est un quotient : $\dfrac{1{,}08}{0{,}9} = 1{,}2$.`,
          r`**Conclure.** Le prix par page augmente de $20\,\%$. Ce n'est pas $8 + 10 = 18\,\%$.`
        ]
      }
    ],
    traps: [
      r`Additionner des taux successifs. Le second porte sur une valeur qui a changé : on **multiplie** les coefficients.`,
      r`Diviser par la valeur d'arrivée. Un taux d'évolution se calcule sur la valeur **de départ**.`,
      r`Écrire $1{,}5$ pour une hausse de $5\,\%$. C'est $1{,}05$ ; $1{,}5$ est une hausse de $50\,\%$.`
    ],
    recap: [
      r`Proportion : $\dfrac{\text{partie}}{\text{tout}}$. Proportion d'une proportion : on **multiplie**.`,
      r`Hausse de $t\,\%$ : $CM = 1 + \dfrac{t}{100}$. Baisse de $t\,\%$ : $CM = 1 - \dfrac{t}{100}$.`,
      r`Taux d'évolution : $\dfrac{V_1 - V_0}{V_0}$, toujours sur le départ.`,
      r`Évolutions successives : on **multiplie** les coefficients.`,
      r`Revenir au départ : on **divise** par $CM$, on multiplie par $\dfrac{1}{CM}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
