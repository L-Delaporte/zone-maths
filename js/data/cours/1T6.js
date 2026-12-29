/**
 * Cours 1T6 : statistiques à deux variables. Format : README, « Cours ». Contenu original.
 * Textes en String.raw : une seule barre oblique inverse dans les formules, ni accent grave ni dollar suivi d'une accolade.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, point, T, L, ligne } = window.MathsGenerators.atelierFigures;
  const s = (v) => String(v).replace('.', ',').replace('-', '−');

  /** Axes gradués : x et y = [début, fin, pas], l et h en pixels ; renvoie le dessin et les deux échelles */
  const axes = (x, y, l, h, nx, ny) => {
    const X = (v) => l * (v - x[0]) / (x[1] - x[0]), Y = (v) => h - h * (v - y[0]) / (y[1] - y[0]);
    let d = '';
    for (let v = x[0]; v <= x[1]; v += x[2]) d += L(X(v), 0, X(v), h, { c: C.gris, w: 0.5 }) + T(X(v), h + 18, s(v), { t: 13 });
    for (let v = y[0]; v <= y[1]; v += y[2]) d += L(0, Y(v), l, Y(v), { c: C.gris, w: 0.5 }) + T(-7, Y(v) + 5, s(v), { t: 13, a: 'end' });
    d += L(0, h, l, h, { w: 1.6 }) + L(0, 0, 0, h, { w: 1.6 }) + T(l, h + 37, nx, { t: 13, a: 'end' }) + T(-4, -10, ny, { t: 13, a: 'start' });
    return { X, Y, d };
  };

  // Le gaz du lycée : six semaines
  const GAZ = [[0, 42], [2, 37], [4, 32], [6, 30], [8, 24], [10, 21]], LISTE = '(0 ; 42), (2 ; 37), (4 ; 32), (6 ; 30), (8 ; 24) et (10 ; 21)';
  const A1 = axes([0, 12, 2], [0, 50, 10], 270, 190, 'température (°C)', 'gaz (MWh)');
  const NUAGE = fig('Nuage de six points. En abscisse la température, en ordonnée le gaz consommé : ' + LISTE + '. Les points descendent, presque alignés. Le point moyen G(5 ; 31) est au milieu du nuage.',
    A1.d + GAZ.map(([x, y]) => point([A1.X(x), A1.Y(y)], C.bleu)).join('') + point([A1.X(5), A1.Y(31)], C.rouge) + T(A1.X(5) + 9, A1.Y(31) - 8, 'G', { t: 16, g: 700, c: C.rouge, a: 'start', h: 1 }));

  // Trois formes de nuage
  const FORMES = [
    ['presque alignés', [[8, 72], [20, 66], [31, 52], [43, 46], [55, 31], [67, 27], [80, 12]]],
    ['une courbe', [[8, 14], [20, 38], [31, 57], [43, 66], [55, 72], [67, 75], [80, 76]].map(([x, y]) => [x, 88 - y])],
    ['aucune tendance', [[8, 30], [20, 70], [31, 18], [43, 55], [55, 74], [67, 14], [80, 48]]]];
  const TROIS = fig('Trois nuages de sept points. À gauche, les points montent, presque alignés, et une droite passe près de tous. Au milieu, ils montent vite puis de moins en moins vite, en suivant une courbe. À droite, ils sont dispersés, sans tendance.',
    FORMES.map(([nom, P], i) => { const x0 = 108 * i; return rect(x0, 0, 92, 86, { c: C.gris, w: 1.2 }) + (i ? '' : L(x0 + 3, 79, x0 + 88, 7, { c: C.rouge, w: 2.2 })) + P.map(([x, y]) => point([x0 + x, y], C.bleu)).join('') + T(x0 + 46, 106, nom, { t: 13 }); }).join(''));

  // Droite de Mayer
  const A2 = axes([0, 12, 2], [0, 50, 10], 270, 190, 'température (°C)', 'gaz (MWh)');
  const MAYER = fig('Même nuage de six points, partagé en deux moitiés par un trait vertical en pointillés, pour x = 5. Le point moyen des trois premiers est G1(2 ; 37), celui des trois derniers est G2(8 ; 25). La droite (G1G2) descend et passe près de tous les points.',
    A2.d + L(A2.X(5), 0, A2.X(5), 190, { d: '5 4', w: 1.5 }) + L(A2.X(0), A2.Y(41), A2.X(12), A2.Y(17), { c: C.rouge, w: 2.4 }) + GAZ.map(([x, y]) => point([A2.X(x), A2.Y(y)], C.bleu)).join('')
    + point([A2.X(2), A2.Y(37)], C.rouge) + point([A2.X(8), A2.Y(25)], C.rouge) + T(A2.X(2) + 8, A2.Y(37) - 12, 'G₁', { t: 16, g: 700, c: C.rouge, a: 'start', h: 1 }) + T(A2.X(8) + 6, A2.Y(25) - 14, 'G₂', { t: 16, g: 700, c: C.rouge, a: 'start', h: 1 }));

  // Carrés des écarts à la droite y = x + 2
  const U = 26, px = (x) => U * x, py = (y) => 8 * U - U * y, Q = [[1, 2], [2, 6], [3, 5], [4, 7]];
  const CARRES = fig('Quatre points : (1 ; 2), (2 ; 6), (3 ; 5) et (4 ; 7), et la droite d\'équation y = x + 2. Le côté de chaque carré est l\'écart vertical entre un point et la droite. Les aires des carrés sont 1, 4 et 1. Le point (3 ; 5) est sur la droite.',
    [1, 2, 3, 4, 5].map((v) => L(px(v), py(0) - 3, px(v), py(0) + 3) + T(px(v), py(0) + 19, String(v), { t: 13 })).join('') + [2, 4, 6].map((v) => L(-3, py(v), 3, py(v)) + T(-8, py(v) + 5, String(v), { t: 13, a: 'end' })).join('')
    + L(0, py(0), px(6), py(0), { w: 1.6 }) + L(0, py(0), 0, py(8), { w: 1.6 })
    + rect(px(1), py(3), U, U, { fond: C.orange, f: 0.3, c: C.orange, w: 1.4 }) + rect(px(0), py(6), 2 * U, 2 * U, { fond: C.orange, f: 0.3, c: C.orange, w: 1.4 }) + rect(px(3), py(7), U, U, { fond: C.orange, f: 0.3, c: C.orange, w: 1.4 })
    + L(px(0), py(2), px(5.6), py(7.6), { c: C.rouge, w: 2.4 }) + Q.map(([x, y]) => point([px(x), py(y)], C.bleu)).join('')
    + T(px(1.62), py(2.2) + 3, '1', { t: 14 }) + T(px(0.95), py(5.05) + 5, '4', { t: 15 }) + T(px(3.4), py(6.62) + 3, '1', { t: 14 }));

  // Interpoler, extrapoler
  const A3 = axes([0, 24, 4], [0, 50, 10], 280, 180, 'température (°C)', 'gaz (MWh)');
  const DEHORS = fig('Même nuage, avec la droite d\'équation y = −2x + 41. Une bande coloriée va de x = 0 à x = 10 : c\'est la zone des données, où l\'on interpole. Au-delà, la droite est en pointillés : on extrapole. Elle coupe l\'axe des abscisses pour x = 20,5.',
    rect(A3.X(0), 0, A3.X(10), 180, { fond: C.vert, f: 0.14, w: 0 }) + A3.d + L(A3.X(0), A3.Y(41), A3.X(10), A3.Y(21), { c: C.rouge, w: 2.4 }) + L(A3.X(10), A3.Y(21), A3.X(20.5), A3.Y(0), { c: C.rouge, w: 2.2, d: '6 5' })
    + GAZ.map(([x, y]) => point([A3.X(x), A3.Y(y)], C.bleu)).join('') + T(A3.X(5) + 8, A3.Y(46) + 4, 'interpoler', { t: 14, g: 700, h: 1 }) + T(A3.X(17), A3.Y(46) + 4, 'extrapoler', { t: 14, g: 700, h: 1 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T6'] || {};
  window.MATHS_COURSES['1T6'] = {
    title: '1T6 : Statistiques à deux variables',
    domain: 'Probabilités et Statistiques',
    intro: r`Chaque semaine, un lycée note la température extérieure et le gaz consommé. Peut-on prévoir la consommation à $7$ °C, si cette température n'est pas dans les relevés ?

**La question du chapitre :** comment décrire le lien entre deux grandeurs, s'en servir pour prévoir, et savoir quand ne plus croire la prévision ? Les données sont fictives.`,
    prerequis: [
      { id: '2S1', pour: 'moyenne d\'une série, tableau croisé et sens du mot « parmi »' },
      { id: '2G3', pour: 'équation réduite d\'une droite, coefficient directeur' },
      { id: '1T1', pour: 'proportions et pourcentages' },
      { id: '1T4', pour: 'racines et sommet d\'une parabole, pour un problème de recette (palier 4)' }
    ],
    objectives: [
      'Compléter et lire un tableau croisé.',
      'Représenter un nuage, calculer son point moyen.',
      'Trouver un ajustement affine, s\'il convient.',
      'Comparer deux droites par les moindres carrés.',
      'Faire une prévision et la critiquer.',
      'Distinguer corrélation et cause.'
    ],
    keyPoints: [
      {
        title: '1. Croiser deux caractères : une part de qui ?',
        content: r`Un centre de santé interroge $200$ adultes.

| | Essoufflés | Non essoufflés | Total |
|---|---|---|---|
| Fumeurs | $20$ | $30$ | $50$ |
| Non-fumeurs | $15$ | $135$ | $150$ |
| Total | $35$ | $165$ | $200$ |

:::definition Deux sortes de fréquences
• **Marginale** : un total du bord, divisé par l'effectif total.
• **Conditionnelle**, de $B$ parmi $A$ : l'effectif de ceux qui sont dans $A$ **et** dans $B$, divisé par l'effectif de $A$.
:::

:::exemple
• Essoufflés dans tout le groupe : $\dfrac{35}{200} = 17{,}5\,\%$.
• Essoufflés **parmi** les fumeurs : $\dfrac{20}{50} = 40\,\%$. On dit aussi « $40\,\%$ **des** fumeurs sont essoufflés ».
• Fumeurs **parmi** les essoufflés : $\dfrac{20}{35} \approx 57\,\%$.

Le groupe cité après « parmi » va au dénominateur.
:::`
      },
      {
        title: '2. Deux grandeurs, un nuage de points',
        content: r`Six semaines au lycée : température $x$ (en °C), gaz consommé $y$ (en MWh).

| $x$ | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ |
|---|---|---|---|---|---|---|
| $y$ | $42$ | $37$ | $32$ | $30$ | $24$ | $21$ |

:::definition
Chaque semaine donne un point $M_i(x_i ; y_i)$. Tous ces points forment le **nuage de points** de la série.
:::

` + NUAGE + r`

Plus il fait doux, moins on consomme. ($G$ : voir la partie 3.)

:::remarque Choisir ses axes
Les graduations sont régulières. Un axe peut commencer ailleurs qu'à $0$, pour que le nuage occupe la figure.
:::`
      },
      {
        title: '3. Le point moyen, centre du nuage',
        content: r`:::definition Point moyen
C'est le point $G(\bar{x} ; \bar{y})$ : $\bar{x}$ est la moyenne des $x_i$, et $\bar{y}$ la moyenne des $y_i$.
:::

:::exemple
Au lycée, la somme des six $x$ est $30$, celle des $y$ est $186$.
$$\bar{x} = \frac{30}{6} = 5 \qquad \bar{y} = \frac{186}{6} = 31$$
Donc $G(5 ; 31)$ : ce n'est pas un point du nuage.
:::

:::remarque Retrouver une donnée perdue
La somme de $n$ valeurs vaut $n$ fois leur moyenne. On en retire les valeurs connues.
:::`
      },
      {
        title: '4. Remplacer le nuage par une droite',
        content: r`:::definition Ajustement affine
Quand les points sont **presque alignés**, on remplace le nuage par une droite $y = ax + b$ proche d'eux.
• $a$ : variation de $y$ quand $x$ augmente de $1$.
• $b$ : valeur de $y$ sur la droite pour $x = 0$.
:::

` + TROIS + r`

Une droite ne convient qu'au premier.

:::propriete Droite passant par le point moyen
Si la droite passe par $G$, alors $\bar{y} = a\bar{x} + b$, donc :
$$b = \bar{y} - a\bar{x}$$
:::

:::exemple
Avec $a = -2$ et $G(5 ; 31)$ : $b = 31 - (-2) \times 5 = 41$. La droite a pour équation $y = -2x + 41$. Pour $3$ degrés de plus, $y$ varie de $3 \times (-2) = -6$ MWh.
:::`
      },
      {
        title: '5. Choisir la droite : au jugé ou selon Mayer',
        content: r`**Au jugé** : on trace une droite proche des points, puis on lit deux de ses points, $A$ et $B$.
$$a = \frac{y_B - y_A}{x_B - x_A} \qquad b = y_A - a\,x_A$$

:::definition Droite de Mayer
On range les points par abscisses croissantes et on les partage en deux moitiés, de points moyens $G_1$ et $G_2$. La **droite de Mayer** est $(G_1G_2)$.
:::

` + MAYER + r`

:::exemple
$G_1(2 ; 37)$ et $G_2(8 ; 25)$ donnent $a = \dfrac{25 - 37}{8 - 2} = -2$, puis $b = 37 - (-2) \times 2 = 41$.
:::

Avec deux moitiés égales, la droite de Mayer passe aussi par $G$, milieu de $[G_1G_2]$.`
      },
      {
        title: '6. La meilleure droite : les moindres carrés',
        content: r`:::definition Écart
C'est la valeur observée moins la valeur donnée par la droite : $y_i - (ax_i + b)$.
:::

On élève chaque écart au carré, puis on additionne : c'est $S$.

` + CARRES + r`

:::exemple
Les écarts sont $-1$, $2$, $0$ et $1$. Donc $S = (-1)^2 + 2^2 + 0^2 + 1^2 = 6$ : l'aire totale des carrés.
:::

:::propriete Principe des moindres carrés
Plus $S$ est petite, mieux la droite ajuste le nuage. La calculatrice donne la droite qui rend $S$ minimale : elle passe par $G$ (admis).
:::

:::question Pourquoi élever les écarts au carré ?
Sinon, des écarts $+5$ et $-5$ s'annuleraient : une mauvaise droite paraîtrait parfaite.
:::`
      },
      {
        title: '7. Estimer, puis juger l\'estimation',
        content: r`:::definition
• **Interpoler** : estimer pour un $x$ situé **entre** la plus petite et la plus grande valeur relevées.
• **Extrapoler** : estimer **en dehors**, en supposant que la tendance continue.
:::

` + DEHORS + r`

:::exemple Avec la droite $y = -2x + 41$
• À $7$ °C : $-2 \times 7 + 41 = 27$, soit environ $27$ MWh. On interpole : c'est raisonnable.
• À $25$ °C : $-2 \times 25 + 41 = -9$. C'est impossible : on est trop loin des relevés.
:::

Si $y$ est connu, on résout une équation. Pour un seuil ou deux tendances à comparer, c'est une inéquation.

:::attention Rang ou année ?
Si 2021 a le rang $1$, alors 2025 a le rang $2025 - 2021 + 1 = 5$. Si 2021 a le rang $0$, c'est $4$.
:::`
      },
      {
        title: '8. Varier ensemble n\'est pas être la cause',
        content: r`:::definition Corrélation
Deux grandeurs **corrélées** ont tendance à varier ensemble. Cela ne prouve pas que l'une est la **cause** de l'autre.
:::

:::exemple
Quand le lycée consomme plus de gaz, il y a plus d'élèves enrhumés. Le gaz n'enrhume personne : c'est le **froid** qui agit sur les deux.
:::

:::question Un nuage très bien aligné prouve-t-il une cause ?
Non. Il montre une régularité, pas sa raison.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Compléter un tableau croisé',
        example: r`Un club a $150$ adhérents, dont $40\,\%$ de femmes. Parmi elles, $25\,\%$ font de la compétition. En tout, $42$ adhérents en font. Quelle part des hommes en fait ?`,
        steps: [
          r`**Placer les totaux.** $0{,}4 \times 150 = 60$ femmes, donc $90$ hommes.`,
          r`**Utiliser « parmi elles ».** $0{,}25 \times 60 = 15$ compétitrices.`,
          r`**Compléter par différence.** $42 - 15 = 27$ compétiteurs hommes.`,
          r`**Diviser par le bon effectif.** Parmi les hommes : $\dfrac{27}{90} = 30\,\%$.`
        ]
      },
      {
        title: 'Méthode : Calculer le point moyen',
        example: r`Les points sont $(1 ; 6)$, $(3 ; 9)$, $(6 ; 14)$ et $(10 ; 19)$.`,
        steps: [
          r`**Calculer la moyenne des $x$.** $1 + 3 + 6 + 10 = 20$, donc $\bar{x} = \dfrac{20}{4} = 5$.`,
          r`**Calculer la moyenne des $y$.** $6 + 9 + 14 + 19 = 48$, donc $\bar{y} = \dfrac{48}{4} = 12$.`,
          r`**Conclure.** On a $G(5 ; 12)$.`
        ]
      },
      {
        title: 'Méthode : Trouver une droite d\'ajustement passant par G',
        example: r`Le point moyen est $G(4 ; 17)$ et la calculatrice donne $a = 2{,}5$.`,
        steps: [
          r`**Écrire que $G$ est sur la droite.** $17 = 2{,}5 \times 4 + b$.`,
          r`**Isoler $b$.** $b = 17 - 10 = 7$.`,
          r`**Conclure.** L'équation est $y = 2{,}5x + 7$.`
        ]
      },
      {
        title: 'Méthode : Ajuster au jugé par deux points',
        example: r`Une droite tracée passe par $A(3 ; 20)$ et $B(8 ; 10)$. (Même calcul si l'un des points est $G$.)`,
        steps: [
          r`**Calculer $a$.** $a = \dfrac{10 - 20}{8 - 3} = -2$.`,
          r`**Calculer $b$ avec $A$.** $20 = -2 \times 3 + b$, donc $b = 26$.`,
          r`**Vérifier avec $B$.** $-2 \times 8 + 26 = 10$. L'équation est $y = -2x + 26$.`
        ]
      },
      {
        title: 'Méthode : Déterminer la droite de Mayer',
        example: r`Les points du nuage sont $(1 ; 9)$, $(2 ; 14)$, $(3 ; 16)$, $(5 ; 20)$, $(6 ; 27)$ et $(7 ; 28)$.`,
        steps: [
          r`**Traiter la première moitié.** $\dfrac{1 + 2 + 3}{3} = 2$ et $\dfrac{9 + 14 + 16}{3} = 13$, donc $G_1(2 ; 13)$.`,
          r`**Traiter la seconde moitié.** De même, $G_2(6 ; 25)$.`,
          r`**Trouver l'équation de $(G_1G_2)$.** $a = \dfrac{25 - 13}{6 - 2} = 3$ et $b = 13 - 3 \times 2 = 7$.`,
          r`**Vérifier avec $G_2$.** $3 \times 6 + 7 = 25$. L'équation est $y = 3x + 7$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux droites par les moindres carrés',
        example: r`Les points sont $(1 ; 4)$, $(2 ; 5)$ et $(3 ; 9)$. Comparer $d_1 : y = 2x + 2$ et $d_2 : y = x + 4$.`,
        steps: [
          r`**Calculer $S_1$.** $d_1$ donne $4$, $6$, $8$ : les écarts sont $0$, $-1$, $1$, donc $S_1 = 0 + 1 + 1 = 2$.`,
          r`**Calculer $S_2$.** $d_2$ donne $5$, $6$, $7$ : les écarts sont $-1$, $-1$, $2$, donc $S_2 = 1 + 1 + 4 = 6$.`,
          r`**Comparer.** $S_1 < S_2$ : $d_1$ ajuste mieux ce nuage.`
        ]
      },
      {
        title: 'Méthode : Faire une prévision et chercher un seuil',
        example: r`De 2019 (rang $1$) à 2024, des ventes sont ajustées par $y = 1{,}5x + 10$. Que prévoir en 2028 ? Quand dépassera-t-on $30$ ?`,
        steps: [
          r`**Passer de l'année au rang.** 2028 a le rang $2028 - 2019 + 1 = 10$.`,
          r`**Remplacer $x$.** $y = 1{,}5 \times 10 + 10 = 25$.`,
          r`**Résoudre pour le seuil.** $1{,}5x + 10 > 30$ équivaut à $x > \dfrac{20}{1{,}5}$. Or $\dfrac{20}{1{,}5} \approx 13{,}3$ : le premier rang est $14$.`,
          r`**Revenir à l'année et critiquer.** $2019 + 14 - 1 = 2032$. On extrapole.`
        ]
      }
    ],
    traps: [
      r`**Diviser par l'effectif total après « parmi ».** On divise par l'effectif de ce seul groupe.`,
      r`**Lire l'estimation sur un point du nuage.** On la lit sur la droite.`,
      r`**Prendre $\bar{y}$ pour $b$.** $b$ est la valeur de $y$ pour $x = 0$.`,
      r`**Dire « donc c'est la cause ».** Une troisième grandeur peut agir sur les deux.`
    ],
    recap: [
      r`Fréquence de $B$ parmi $A$ : on divise par l'effectif de $A$.`,
      r`Point moyen : $G(\bar{x} ; \bar{y})$.`,
      r`Droite $y = ax + b$ passant par $G$ : $b = \bar{y} - a\bar{x}$.`,
      r`Moindres carrés : la meilleure droite rend minimale la somme des carrés des écarts.`,
      r`Interpoler : à l'intérieur des données. Extrapoler : en dehors, avec prudence.`,
      r`Une corrélation ne prouve pas une cause.`
    ],
    flashcards: avant.flashcards
  };
})();
