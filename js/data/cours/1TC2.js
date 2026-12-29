/**
 * Cours 1TC2 : tableaux croisés, nuages de points, ajustement affine. Format : README, « Cours ». Contenu original, données fictives.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, T, L, ligne, point } = window.MathsGenerators.atelierFigures;

  // Part de la version originale dans chaque groupe : trois bandes de même longueur
  const bande = (y, nom, p) => T(0, y, nom, { a: 'start', t: 14 })
    + rect(0, y + 7, 2.9 * p, 26, { fond: C.bleu, f: 0.4, c: C.bleu, w: 1.6 }) + rect(2.9 * p, y + 7, 2.9 * (100 - p), 26, { fond: C.orange, f: 0.15, c: C.orange, w: 1.6 })
    + T(1.45 * p, y + 25, p + ' %', { t: 14 }) + T(1.45 * (100 + p), y + 25, (100 - p) + ' %', { t: 14 });
  const PROFILS = fig('Trois bandes de même longueur, partagées en deux : version originale à gauche, version française à droite. Moins de 25 ans : 40 % et 60 %. 25 ans ou plus : 16 % et 84 %. Ensemble : 25 % et 75 %.',
    bande(12, 'Moins de 25 ans', 40) + bande(66, '25 ans ou plus', 16) + bande(120, 'Ensemble des spectateurs', 25)
    + rect(0, 172, 14, 14, { fond: C.bleu, f: 0.4, c: C.bleu }) + T(20, 184, 'version originale', { a: 'start', t: 14 }) + rect(150, 172, 14, 14, { fond: C.orange, f: 0.15, c: C.orange }) + T(170, 184, 'version française', { a: 'start', t: 14 }));

  // Taille d'un enfant de 3 à 7 ans : nuage, point moyen, droite d'ajustement
  const TAILLES = [[3, 96], [4, 102], [5, 110], [6, 116], [7, 121]], d = (x) => 6.4 * x + 77;
  const axes = (X, Y, gx, gy) => gx.map((x) => L(X(x), Y(gy[0]), X(x), Y(gy[gy.length - 1]), { c: C.gris, w: 0.6 }) + T(X(x), Y(gy[0]) + 18, String(x), { t: 13 })).join('')
    + gy.map((y) => L(X(gx[0]), Y(y), X(gx[gx.length - 1]), Y(y), { c: C.gris, w: 0.6 }) + T(X(gx[0]) - 7, Y(y) + 5, String(y), { a: 'end', t: 13 })).join('')
    + L(X(gx[0]), Y(gy[0]), X(gx[gx.length - 1]), Y(gy[0])) + L(X(gx[0]), Y(gy[0]), X(gx[0]), Y(gy[gy.length - 1]))
    + T(X(gx[gx.length - 1]), Y(gy[0]) + 36, 'âge (ans)', { a: 'end', t: 13 }) + T(X(gx[0]) - 4, Y(gy[gy.length - 1]) - 10, 'taille (cm)', { a: 'start', t: 13 });
  const XB = (x) => 45 * (x - 2), YB = (y) => 200 - 4.8 * (y - 90);
  const NUAGE = fig('Nuage de cinq points : (3 ; 96), (4 ; 102), (5 ; 110), (6 ; 116) et (7 ; 121). En abscisse, l\'âge de 2 à 8 ans ; en ordonnée, la taille, à partir de 90 cm. Une droite monte entre les points et passe par le point moyen G(5 ; 109).',
    axes(XB, YB, [2, 3, 4, 5, 6, 7, 8], [90, 100, 110, 120, 130]) + L(XB(2.2), YB(d(2.2)), XB(8), YB(d(8)), { c: C.bleu, w: 2.4 })
    + TAILLES.map(([x, y]) => point([XB(x), YB(y)], C.rouge)).join('') + point([XB(5), YB(109)], C.vert) + T(XB(5) + 14, YB(109) + 18, 'G', { t: 16, g: 700, c: C.vert, h: 1 }));

  // La même droite prolongée jusqu'à 20 ans, et la taille réelle
  const XC = (x) => 13.5 * x, YC = (y) => 210 - 0.95 * y;
  const LOIN = fig('Âge de 0 à 20 ans en abscisse, taille de 0 à 200 cm en ordonnée. Entre 3 et 7 ans, une zone est coloriée : la droite y passe tout près des points mesurés. Au-delà, la droite, en pointillés, monte jusqu\'à 205 cm à 20 ans. La taille réelle, en trait plein, suit la droite jusque vers 14 ans, puis s\'arrête à 175 cm.',
    rect(XC(3), YC(200), XC(4), 190, { fond: C.bleu, f: 0.15, c: 'none', w: 0 }) + axes(XC, YC, [0, 5, 10, 15, 20], [0, 50, 100, 150, 200])
    + L(XC(7), YC(d(7)), XC(20), YC(d(20)), { c: C.bleu, w: 2.2, d: '6 4' }) + L(XC(3), YC(d(3)), XC(7), YC(d(7)), { c: C.bleu, w: 2.6 })
    + ligne([[7, 121], [9, 133], [11, 145], [12.5, 155], [14, 165], [15, 170], [16.5, 174], [18, 175], [20, 175]].map(([x, y]) => [XC(x), YC(y)]), { c: C.rouge, w: 2.4 })
    + TAILLES.map(([x, y]) => point([XC(x), YC(y)], C.rouge)).join('') + T(XC(5), YC(12), 'mesures', { t: 13 }) + T(XC(13), YC(205), 'droite', { t: 14, c: C.bleu, h: 1 }) + T(XC(16.6), YC(142), 'taille réelle', { t: 14, c: C.rouge, h: 1 }));

  // Droite de Mayer : deux moitiés de nuage, deux points moyens
  const M = [[1, 4], [2, 7], [3, 7], [4, 10], [5, 13], [6, 13]], XM = (x) => 36 * x, YM = (y) => 180 - 12 * y;
  const MAYER = fig('Nuage de six points : (1 ; 4), (2 ; 7), (3 ; 7), (4 ; 10), (5 ; 13) et (6 ; 13). Un trait vertical en pointillés sépare les trois premiers des trois derniers. Le point moyen de la première moitié est G1(2 ; 6), celui de la seconde est G2(5 ; 12). La droite de Mayer passe par G1 et G2.',
    [0, 1, 2, 3, 4, 5, 6, 7].map((x) => L(XM(x), YM(0), XM(x), YM(14), { c: C.gris, w: 0.6 }) + T(XM(x), YM(0) + 18, String(x), { t: 13 })).join('') + [2, 4, 6, 8, 10, 12, 14].map((y) => L(0, YM(y), XM(7), YM(y), { c: C.gris, w: 0.6 }) + T(-7, YM(y) + 5, String(y), { a: 'end', t: 13 })).join('')
    + L(0, YM(0), XM(7), YM(0)) + L(0, YM(0), 0, YM(14)) + L(XM(3.5), YM(0), XM(3.5), YM(14), { c: C.orange, w: 2, d: '6 4' }) + L(XM(0.2), YM(2.4), XM(6), YM(14), { c: C.bleu, w: 2.4 })
    + M.map(([x, y]) => point([XM(x), YM(y)], C.rouge)).join('') + point([XM(2), YM(6)], C.vert) + point([XM(5), YM(12)], C.vert) + T(XM(2) + 14, YM(6) + 20, 'G₁', { t: 16, g: 700, c: C.vert, h: 1 }) + T(XM(5) + 14, YM(12) + 20, 'G₂', { t: 16, g: 700, c: C.vert, h: 1 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1TC2'] || {};
  window.MATHS_COURSES['1TC2'] = {
    title: '1TC2 : Information chiffrée : tableaux croisés, nuages de points et ajustement affine',
    domain: 'Probabilités et Statistiques',
    intro: r`Plus il y a de pompiers sur un incendie, plus les dégâts sont importants. Faut-il envoyer moins de pompiers ?

**La question du chapitre :** deux informations semblent liées. Comment décrire ce lien, prévoir une valeur, et savoir jusqu'où on peut s'y fier ? Les données sont fictives.`,
    prerequis: [
      { id: '2S1', pour: 'tableau croisé, fréquence, moyenne' },
      { id: '2G3', pour: 'équation réduite d\'une droite' },
      { id: '1TC1', pour: 'pourcentages, taux d\'évolution' }
    ],
    objectives: [
      'Lire, compléter et construire un tableau croisé ; filtrer un fichier.',
      'Choisir la population de référence d\'une fréquence.',
      'Représenter un nuage de points, calculer son point moyen.',
      'Déterminer, interpréter et utiliser un ajustement affine.',
      'Critiquer une prévision ou un lien de cause à effet.'
    ],
    keyPoints: [
      {
        title: '1. Lire un tableau croisé',
        content: r`Un cinéma interroge $240$ spectateurs : quel âge, et quelle version du film ?

| | Originale | Française | Total |
|---|---|---|---|
| Moins de $25$ ans | $36$ | $54$ | $90$ |
| $25$ ans ou plus | $24$ | $126$ | $150$ |
| Total | $60$ | $180$ | $240$ |

:::definition
Un **tableau croisé** répartit une population selon deux caractères. Les totaux des lignes et des colonnes sont les **effectifs marginaux**.
• **Fréquence marginale** : un effectif marginal divisé par l'effectif total.
• **Fréquence conditionnelle** de $B$ parmi $A$ : $f_A(B) = \dfrac{\text{effectif de } A \text{ et } B}{\text{effectif de } A}$.
:::

Le groupe cité après « parmi » ou « chez les » est la **population de référence**. Son effectif est au dénominateur.

| Part de la version originale… | Calcul |
|:---|---|
| chez tous les spectateurs | $\dfrac{60}{240} = 25\,\%$ |
| parmi les moins de $25$ ans | $\dfrac{36}{90} = 40\,\%$ |
| parmi les $25$ ans ou plus | $\dfrac{24}{150} = 16\,\%$ |

` + PROFILS + r`

Les parts diffèrent d'un groupe à l'autre : ici, l'âge et le choix de la version sont **liés**. Si elles étaient égales, il n'y aurait pas de lien.

Un diagramme en barres peut aussi croiser deux caractères : la légende dit quel groupe chaque barre représente.

:::question $40\,\%$ des spectateurs en version originale ont-ils moins de $25$ ans ?
Non. « Parmi les spectateurs en version originale », on divise par $60$ : $\dfrac{36}{60} = 60\,\%$. En général, $f_A(B)$ et $f_B(A)$ sont **différentes**.
:::

:::attention Comparer deux groupes
On compare des **fréquences**, pas des effectifs : les groupes n'ont pas la même taille. Au total, on additionne les effectifs, pas les pourcentages.
:::`
      },
      {
        title: '2. Construire un tableau croisé',
        content: r`• **À partir d'une liste** : on compte les personnes de chaque case. Au tableur : « tableau croisé dynamique ».
• **À partir de pourcentages** : sans effectif total, on imagine $1\,000$ personnes.

:::definition Filtrer : garder les lignes où…
• **ET** : les deux conditions sont vraies.
• **OU** : au moins une est vraie.
• **NON** : la condition est fausse.
:::

:::propriete
$$\text{case} = \text{fréquence} \times \text{effectif de référence}$$
Les autres cases s'obtiennent par différence.
:::

:::exemple À l'envers
$21$ apprentis viennent à vélo : c'est $35\,\%$ des apprentis. Il y a donc $21 \div 0{,}35 = 60$ apprentis.
:::`
      },
      {
        title: '3. Nuage de points et point moyen',
        content: r`On mesure un enfant à chaque anniversaire.

| Âge $x_i$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|
| Taille $y_i$ (cm) | $96$ | $102$ | $110$ | $116$ | $121$ |

:::definition
Le **nuage** est formé des points $(x_i ; y_i)$. Son **point moyen** est $G(\bar{x} ; \bar{y})$ : la moyenne des $x_i$ et la moyenne des $y_i$.
:::

:::exemple
$\bar{x} = \dfrac{25}{5} = 5$ et $\bar{y} = \dfrac{545}{5} = 109$, donc $G(5 ; 109)$.

À l'envers, la somme des $y_i$ vaut $5 \times 109 = 545$.
:::

` + NUAGE + r`

Les points sont presque alignés : une droite résume bien ce nuage. Elle résumerait mal un nuage courbe ou dispersé.

:::remarque Des années en abscisse
On remplace l'année par son **rang** : $0$ pour 2020, donc $6$ pour 2026.
:::`
      },
      {
        title: '4. La droite d\'ajustement',
        content: r`:::definition
Une **droite d'ajustement** $y = ax + b$ passe au plus près des points. Le tableur donne celle des **moindres carrés** (« courbe de tendance »). Elle passe toujours par $G$.
:::

Pour comparer deux droites, on additionne les écarts aux points, sans leur signe.

:::exemple La taille de l'enfant
Le tableur donne $y = 6{,}4x + 77$. On vérifie avec $G$ : $6{,}4 \times 5 + 77 = 109$.

• $a = 6{,}4$ : l'enfant grandit d'**environ $6{,}4$ cm par an**, selon ce modèle.
• $b = 77$ : la valeur du modèle pour $x = 0$. Elle n'a pas toujours de sens : un nouveau-né mesure environ $50$ cm.
:::

:::question L'enfant grandit-il de $6{,}4\,\%$ par an ?
Non. $a$ s'exprime dans l'unité de $y$ : on **ajoute** $6{,}4$ cm chaque année.
:::`
      },
      {
        title: '5. Prévoir, puis critiquer',
        content: r`:::definition
• **Interpoler** : estimer **entre** les valeurs extrêmes de $x$.
• **Extrapoler** : estimer **en dehors**, en supposant que la tendance continue.
:::

:::exemple
• À $4{,}5$ ans : $6{,}4 \times 4{,}5 + 77 = 105{,}8$ cm. On interpole : c'est assez fiable.
• À $30$ ans : $6{,}4 \times 30 + 77 = 269$ cm. On extrapole : c'est absurde.
:::

` + LOIN + r`

Plus on s'éloigne des mesures, moins la prévision est sûre. Sur un graphique, on lit la hauteur de la **droite**, pas celle des points.

:::methode Comparer à la réalité
L'**écart relatif** est $\dfrac{y_{\text{modèle}} - y_{\text{observé}}}{y_{\text{observé}}}$.
À $20$ ans, prévu : $205$ cm ; observé : $175$ cm. $\dfrac{205 - 175}{175} \approx 0{,}17$ : le modèle **surestime** la taille d'environ $17\,\%$.
:::`
      },
      {
        title: '6. Sans tableur : au jugé, ou par Mayer',
        content: r`**Au jugé**, on trace une droite au plus près des points, avec à peu près autant de points au-dessus qu'au-dessous.

:::definition Droite de Mayer
On range les points par abscisses croissantes et on coupe le nuage en deux moitiés, de points moyens $G_1$ et $G_2$. La droite de Mayer est $(G_1G_2)$.
:::

` + MAYER + r`

Si les moitiés ont autant de points, $G$ est le milieu de $[G_1G_2]$ : la droite passe par $G$.`
      },
      {
        title: '7. Un lien n\'est pas une cause',
        content: r`Deux grandeurs qui varient ensemble sont **corrélées**. Cela ne dit pas pourquoi.

:::exemple Les pompiers
Un grand incendie fait venir plus de pompiers **et** cause plus de dégâts. La taille du feu, une **troisième variable**, explique les deux.
:::

:::question Les élèves qui dorment plus ont de meilleures notes. Dormir fait-il monter les notes ?
C'est possible, mais ces chiffres ne le prouvent pas : l'âge ou les conditions de vie peuvent jouer sur les deux.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une fréquence conditionnelle dans un tableau croisé',
        example: r`Sur $200$ élèves, $120$ pratiquent un sport ; parmi eux, $45$ jouent d'un instrument. Quelle est la fréquence des musiciens parmi les sportifs ?`,
        steps: [
          r`**Trouver la population de référence.** « Parmi les sportifs » : $120$ élèves.`,
          r`**Repérer l'effectif concerné.** $45$ sportifs sont musiciens.`,
          r`**Diviser.** $\dfrac{45}{120} = 0{,}375$, soit $37{,}5\,\%$ des sportifs.`
        ]
      },
      {
        title: 'Méthode : Reconstituer un tableau croisé à partir de pourcentages',
        example: r`Sur $500$ clients, $40\,\%$ ont moins de $30$ ans. Parmi eux, $70\,\%$ paient sans contact, contre $45\,\%$ des autres. Quelle part des clients payant sans contact a moins de $30$ ans ?`,
        steps: [
          r`**Calculer les totaux.** $0{,}4 \times 500 = 200$ jeunes, donc $300$ autres.`,
          r`**Calculer les cases.** $0{,}7 \times 200 = 140$ et $0{,}45 \times 300 = 135$, donc $275$ paiements sans contact.`,
          r`**Diviser par la nouvelle référence.** $\dfrac{140}{275} \approx 0{,}509$, soit environ $50{,}9\,\%$.`
        ]
      },
      {
        title: 'Méthode : Utiliser une droite d\'ajustement passant par le point moyen',
        example: r`Pour une série annuelle (rang $0$ en 2020), la droite a pour coefficient directeur $2{,}5$ et passe par $G(2 ; 45)$. Estimer la valeur en 2026.`,
        steps: [
          r`**Trouver $b$.** $45 = 2{,}5 \times 2 + b$, donc $b = 40$ et $y = 2{,}5x + 40$.`,
          r`**Trouver le rang.** $2026 - 2020 = 6$.`,
          r`**Calculer.** $2{,}5 \times 6 + 40 = 55$.`
        ]
      },
      {
        title: 'Méthode : Trouver quand un seuil est franchi',
        example: r`Les ventes d'un journal, en milliers, suivent $y = -1{,}4x + 35$ (rang $0$ en 2017). À partir de quelle année passent-elles sous $20$ milliers ?`,
        steps: [
          r`**Écrire l'inéquation.** $-1{,}4x + 35 < 20$, donc $-1{,}4x < -15$.`,
          r`**Diviser.** Par un nombre négatif, le sens change : $x > \dfrac{15}{1{,}4} \approx 10{,}7$.`,
          r`**Conclure.** Premier rang entier : $11$, donc 2028, si la tendance continue.`
        ]
      },
      {
        title: 'Méthode : Déterminer la droite de Mayer',
        example: r`Un nuage est formé des points $(1 ; 4)$, $(2 ; 7)$, $(3 ; 7)$, $(4 ; 10)$, $(5 ; 13)$ et $(6 ; 13)$. Estimer $y$ pour $x = 8$.`,
        steps: [
          r`**Première moitié.** $\dfrac{1 + 2 + 3}{3} = 2$ et $\dfrac{4 + 7 + 7}{3} = 6$ : $G_1(2 ; 6)$.`,
          r`**Seconde moitié.** $\dfrac{4 + 5 + 6}{3} = 5$ et $\dfrac{10 + 13 + 13}{3} = 12$ : $G_2(5 ; 12)$.`,
          r`**Calculer $a$.** $a = \dfrac{12 - 6}{5 - 2} = 2$.`,
          r`**Calculer $b$ avec $G_1$.** $6 = 2 \times 2 + b$, donc $b = 2$ et $y = 2x + 2$.`,
          r`**Estimer.** $2 \times 8 + 2 = 18$ : c'est une extrapolation.`
        ]
      }
    ],
    traps: [
      r`Diviser par l'effectif total. « Parmi les sportifs » impose l'effectif **des sportifs**.`,
      r`Remplacer $x$ par l'année. On met son **rang**.`,
      r`Prendre un lien pour une cause.`
    ],
    recap: [
      r`« Parmi les $A$ » : on divise par l'effectif de $A$.`,
      r`Point moyen : $G(\bar{x} ; \bar{y})$. La droite des moindres carrés passe par $G$.`,
      r`$y = ax + b$ : $a$ est la variation de $y$ quand $x$ augmente de $1$.`,
      r`Entre les données, on interpole ; en dehors, on extrapole, avec prudence.`,
      r`Une corrélation ne prouve pas une cause.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
