/**
 * Cours 6N3 : additionner et soustraire des nombres décimaux. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, ligne, fleche, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const morceau = (x, y, l, s, c) => rect(x, y, l, 34, { fond: c, f: c ? 0.25 : 0, w: 1.6, d: c ? undefined : '5 4' }) + T(x + l / 2, y + 22, s, { g: 700 });
  /** Largeur totale, au-dessus d'une bande */
  const accolade = (x, y, l, s) => L(x, y, x + l, y, { c: C.gris, w: 1.4 }) + L(x, y - 5, x, y + 5, { c: C.gris, w: 1.4 }) + L(x + l, y - 5, x + l, y + 5, { c: C.gris, w: 1.4 }) + T(x + l / 2, y - 9, s, { g: 700 });

  const TOUT = fig('Deux bandes. À gauche, le tout est inconnu : deux parties, 2,4 et 1,7, mises bout à bout. À droite, le tout est 4,1 ; une partie vaut 1,7 et l\'autre est inconnue.',
    T(72, -44, 'On cherche le tout', { t: 14, c: C.gris }) + accolade(0, -12, 144, '?') + morceau(0, 0, 84, '2,4', C.bleu) + morceau(84, 0, 60, '1,7', C.orange) + T(72, 62, '2,4 + 1,7', { c: C.vert, g: 700 })
    + T(246, -44, 'On cherche une partie', { t: 14, c: C.gris }) + accolade(174, -12, 144, '4,1') + morceau(174, 0, 84, '?') + morceau(258, 0, 60, '1,7', C.orange) + T(246, 62, '4,1 − 1,7', { c: C.vert, g: 700 }));

  const ECART = fig('Deux bandes l\'une sous l\'autre, alignées à gauche. Celle de Zélie mesure 1,62 m, celle de Noé 1,45 m. L\'écart entre leurs extrémités, à droite, est marqué d\'un point d\'interrogation.',
    T(-10, 22, 'Zélie', { a: 'end' }) + morceau(0, 0, 230, '1,62 m', C.bleu) + T(-10, 66, 'Noé', { a: 'end' }) + morceau(0, 44, 170, '1,45 m', C.orange) + morceau(170, 44, 60, '?'));

  /** Opération posée : une colonne par rang, la virgule entre les unités et les dixièmes */
  const RANGS = ['dizaines', 'unités', 'dixièmes', 'centièmes'], TEINTES = [C.violet, C.bleu, C.vert, C.orange];
  const posee = (dit, signe, noms, haut, lignes, res) => {
    const W = 66, n = noms.length, u = noms.indexOf('unités') + 1;
    const rang = (l, y, o) => l.map((s, i) => T(W * i + W / 2, y, s, o)).join('');
    return fig(dit, range(n).map((i) => rect(W * i, 0, W, 156, { fond: TEINTES[RANGS.indexOf(noms[i])], f: 0.1, w: 1, c: C.gris }) + T(W * i + W / 2, -8, noms[i], { t: 13, c: C.gris })).join('')
      + rang(haut, 22, { t: 14, c: C.rouge }) + lignes.map((l, k) => rang(l, 56 + 34 * k, { t: 20 }) + T(W * u - 9, 56 + 34 * k, ',', { t: 24, g: 700 })).join('')
      + T(-14, 90, signe, { t: 20 }) + L(-22, 106, W * n, 106, { w: 2 }) + rang(res, 138, { t: 20, g: 700, c: C.vert }) + T(W * u - 9, 138, ',', { t: 24, g: 700, c: C.vert }));
  };
  const ADDITION = posee('Addition posée de 27,80 et 5,63, un chiffre par colonne et les virgules l\'une sous l\'autre. Retenues : 1 au-dessus des unités et 1 au-dessus des dizaines. Résultat : 33,43.',
    '+', RANGS, ['1', '1', '', ''], [['2', '7', '8', '0'], ['', '5', '6', '3']], ['3', '3', '4', '3']);
  const SOUSTRACTION = posee('Soustraction posée de 7,20 et 3,85, un chiffre par colonne et les virgules l\'une sous l\'autre. Au-dessus de 7,20, après les échanges : 6 unités, 11 dixièmes et 10 centièmes. Résultat : 3,35.',
    '−', RANGS.slice(1), ['6', '11', '10'], [['7', '2', '0'], ['3', '8', '5']], ['3', '3', '5']);

  const saut = (x, y, s) => ligne(range(13).map((i) => [x + (y - x) * i / 12, -8 - 20 * Math.sin(Math.PI * i / 12)]), { c: C.bleu, w: 1.8 }) + T((x + y) / 2, -36, s, { t: 14, c: C.bleu, g: 700 });
  const SAUTS = fig('Droite schématique avec les nombres 3,64 ; 3,7 ; 4 et 10. Trois sauts : plus 0,06 de 3,64 à 3,7, plus 0,3 de 3,7 à 4, plus 6 de 4 à 10.',
    fleche([-14, 0], [298, 0]) + [[0, '3,64'], [76, '3,7'], [160, '4'], [276, '10']].map(([x, s]) => point([x, 0], C.rouge) + T(x, 24, s)).join('') + saut(0, 76, '+ 0,06') + saut(76, 160, '+ 0,3') + saut(160, 276, '+ 6'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N3'] || {};
  window.MATHS_COURSES['6N3'] = {
    title: '6N3 : Addition et soustraction de nombres décimaux',
    domain: 'Nombres et Calculs',
    intro: r`Le refuge est à $7{,}2$ km du parking. Nour a déjà marché $3{,}85$ km. Elle calcule ce qui reste : « $7 - 3 = 4$ et $85 - 2 = 83$, donc $4{,}83$ km. » Mais $3{,}85$ km et $4{,}83$ km, cela fait plus de $8$ km !

**La question du chapitre :** comment ajouter et soustraire des nombres à virgule sans se tromper de rang ?`,
    prerequis: [
      { id: '6N1', pour: 'connaître les dixièmes, les centièmes et les millièmes' },
      { id: '6N2', pour: 'comparer deux décimaux et arrondir' }
    ],
    objectives: [
      'Choisir entre une addition et une soustraction.',
      'Poser une addition ou une soustraction de décimaux.',
      'Calculer de tête, en passant par un nombre rond.',
      'Contrôler un résultat avec un ordre de grandeur.',
      'Retrouver un nombre manquant.',
      'Résoudre un problème : complément, écart, rendu de monnaie.'
    ],
    keyPoints: [
      {
        title: '1. Addition ou soustraction ?',
        content: r`:::idee
Avant de calculer, on dessine une bande. Elle montre un **tout** et ses **parties**.
:::

` + TOUT + r`

À gauche, on réunit les parties : on additionne. À droite, on enlève au tout la partie connue : on soustrait.

On peut aussi comparer deux grandeurs. L'**écart** est ce que l'une a de plus que l'autre.

` + ECART + r`

Zélie mesure $1{,}62 - 1{,}45 = 0{,}17$ m de plus que Noé.

| On cherche | On calcule |
|:--|:--|
| le tout | une addition |
| une partie, ce qui reste | une soustraction |
| l'écart entre deux nombres | une soustraction |

:::definition Somme, différence, termes
Le résultat d'une addition est une **somme**. Le résultat d'une soustraction est une **différence**. Les nombres que l'on ajoute ou que l'on soustrait sont les **termes**.
:::

:::question « De plus » annonce-t-il toujours une addition ?
Non. « Un sac pèse $5{,}2$ kg, soit $0{,}7$ kg **de plus** qu'une valise. » La valise est plus légère : elle pèse $5{,}2 - 0{,}7 = 4{,}5$ kg.
:::`
      },
      {
        title: '2. Poser une addition',
        content: r`On ajoute des dixièmes avec des dixièmes, des centièmes avec des centièmes. On aligne donc les **virgules**, et non les derniers chiffres.

:::exemple Calculer $27{,}8 + 5{,}63$
On écrit $27{,}8 = 27{,}80$. Le zéro ajouté à droite ne change pas le nombre.
:::

` + ADDITION + r`

On part de la droite.
• Centièmes : $0 + 3 = 3$.
• Dixièmes : $8 + 6 = 14$. Or $10$ dixièmes font $1$ unité. On écrit $4$ et on **retient** $1$.
• Unités : $7 + 5 + 1 = 13$. On écrit $3$ et on retient $1$.
• Dizaines : $2 + 1 = 3$.

La somme est $33{,}43$. Un entier se place aussi : $8 = 8{,}00$.

:::question $0{,}8 + 0{,}47$, est-ce $0{,}55$ ?
Non. $0{,}8$, c'est $80$ centièmes. $80 + 47 = 127$ centièmes, donc la somme est $1{,}27$.
:::`
      },
      {
        title: '3. Poser une soustraction',
        content: r`On écrit le plus grand nombre en haut. On aligne les virgules et on complète avec des zéros.

:::exemple Combien reste-t-il à marcher à Nour ? $7{,}20 - 3{,}85$
À $0$ centième, on ne peut pas enlever $5$ centièmes. On **échange** $1$ dixième contre $10$ centièmes.
:::

` + SOUSTRACTION + r`

Les nombres du haut montrent les échanges.
• Centièmes : $10 - 5 = 5$. Il ne reste que $1$ dixième.
• Dixièmes : $1 - 8$ est impossible. On échange $1$ unité contre $10$ dixièmes : $11 - 8 = 3$.
• Unités : il en reste $6$, et $6 - 3 = 3$.

Il reste $3{,}35$ km. On vérifie : $3{,}35 + 3{,}85 = 7{,}20$.

:::remarque Une autre façon d'écrire
On peut aussi ajouter $10$ en haut et retenir $1$ en bas, dans la colonne de gauche. L'écart ne change pas.
:::

:::exemple Avec un entier et des millièmes
$5 - 1{,}275 = 5{,}000 - 1{,}275 = 3{,}725$.
:::

:::question Aux centièmes, peut-on faire $5 - 0$ au lieu de $0 - 5$ ?
Non. On enlève toujours le chiffre du **bas** à celui du **haut**.
:::`
      },
      {
        title: '4. Calculer de tête',
        content: r`**Ajouter ou enlever un petit rang.** $4{,}93$, c'est $49$ dixièmes et $3$ centièmes. Avec $1$ dixième de plus, on a $50$ dixièmes : $4{,}93 + 0{,}1 = 5{,}03$.

**Trouver un complément.** C'est ce qu'il faut ajouter pour arriver à un nombre rond. On avance par sauts.

` + SAUTS + r`

De $3{,}64$ à $10$, il y a $0{,}06 + 0{,}3 + 6 = 6{,}36$.

**Regrouper.** Dans une addition, on peut changer l'ordre des termes. On cherche ceux qui font un nombre entier.

:::exemple
$$1{,}6 + 4{,}75 + 8{,}4 = 10 + 4{,}75 = 14{,}75$$
:::

**Passer par un nombre rond.** $9{,}9$, c'est $10 - 0{,}1$.

:::exemple
• $7{,}3 + 9{,}9 = 17{,}3 - 0{,}1 = 17{,}2$. On a ajouté $0{,}1$ de trop : on l'enlève.
• $32{,}5 - 9{,}9 = 22{,}5 + 0{,}1 = 22{,}6$. On a enlevé $0{,}1$ de trop : on le rend.
:::`
      },
      {
        title: '5. Contrôler avec un ordre de grandeur',
        content: r`:::definition Ordre de grandeur
Un **ordre de grandeur** est une valeur proche du résultat, facile à calculer. On l'obtient en arrondissant chaque terme.
:::

:::exemple Trois élèves calculent $48{,}7 + 6{,}15$
Ils trouvent $5{,}485$ ; $11{,}02$ et $54{,}85$. Or $48{,}7 \approx 49$ et $6{,}15 \approx 6$. La somme est proche de $49 + 6 = 55$. Seul $54{,}85$ est possible.
:::

Pour de grands nombres, on arrondit à la dizaine ou à la centaine : $612{,}4 - 287{,}9 \approx 600 - 300 = 300$.

:::question Le résultat est proche de l'ordre de grandeur. Est-il juste ?
Pas forcément : une petite erreur passe inaperçue.
:::`
      },
      {
        title: '6. Remonter à un nombre manquant',
        content: r`L'addition et la soustraction se défont l'une l'autre.

| Égalité à compléter | On calcule |
|:--|:--|
| $2{,}4 + \ldots = 9{,}1$ | $9{,}1 - 2{,}4 = 6{,}7$ |
| $\ldots - 2{,}4 = 9{,}1$ | $9{,}1 + 2{,}4 = 11{,}5$ |

:::methode Plusieurs opérations
Avec seulement des $+$ et des $-$, on calcule **de gauche à droite** :
$$12{,}5 - 4{,}2 + 3 = 8{,}3 + 3 = 11{,}3$$
:::

:::question Peut-on commencer par $4{,}2 + 3$ ?
Non : on enlèverait $7{,}2$, alors qu'il faut enlever $4{,}2$ seulement, puis **ajouter** $3$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Choisir entre une addition et une soustraction',
        example: r`Un ruban de $6{,}5$ m est coupé en deux. Un morceau mesure $2{,}85$ m. Combien mesure l'autre ?`,
        steps: [
          r`**Chercher le tout.** C'est le ruban entier : $6{,}5$ m.`,
          r`**Placer les parties.** L'une mesure $2{,}85$ m. L'autre est inconnue.`,
          r`**Conclure.** On cherche une partie, donc on soustrait : $6{,}5 - 2{,}85 = 3{,}65$ m.`
        ]
      },
      {
        title: 'Méthode : Calculer une différence de décimaux',
        example: r`Calculer $41{,}3 - 6{,}58$.`,
        steps: [
          r`**Prévoir.** $41 - 7 = 34$ : le résultat est proche de $34$.`,
          r`**Aligner les virgules.** On complète avec un zéro : $41{,}30 - 6{,}58$.`,
          r`**Soustraire de droite à gauche.** Centièmes : $10 - 8 = 2$. Dixièmes : $12 - 5 = 7$. Unités : $10 - 6 = 4$. Il reste $3$ dizaines.`,
          r`**Contrôler.** $41{,}3 - 6{,}58 = 34{,}72$, et $34{,}72 + 6{,}58 = 41{,}30$.`
        ]
      },
      {
        title: 'Méthode : Trouver un complément',
        example: r`Combien faut-il ajouter à $4{,}28$ pour obtenir $10$ ?`,
        steps: [
          r`**Aller au dixième suivant.** $4{,}28 + 0{,}02 = 4{,}3$.`,
          r`**Aller à l'unité, puis au nombre rond.** $4{,}3 + 0{,}7 = 5$, puis $5 + 5 = 10$.`,
          r`**Ajouter les sauts et vérifier.** $0{,}02 + 0{,}7 + 5 = 5{,}72$. C'est aussi $10 - 4{,}28$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème de rendu de monnaie',
        example: r`Malik achète une lampe à $14{,}60$ € et des piles à $5{,}85$ €. Il paie avec un billet de $50$ €. Combien lui rend-on ?`,
        steps: [
          r`**Calculer le total des achats.** $14{,}60 + 5{,}85 = 20{,}45$ €.`,
          r`**Soustraire du billet.** $50 - 20{,}45 = 29{,}55$ €.`,
          r`**Contrôler.** $20 + 30 = 50$ : c'est cohérent. On rend $29{,}55$ €.`
        ]
      },
      {
        title: 'Méthode : Calculer astucieusement une somme',
        example: r`Calculer $3{,}4 + 7{,}85 + 6{,}6 + 2{,}15$.`,
        steps: [
          r`**Regarder les derniers chiffres.** $4$ et $6$ dixièmes font $1$ unité. $85$ et $15$ centièmes aussi.`,
          r`**Regrouper.** $3{,}4 + 6{,}6 = 10$ et $7{,}85 + 2{,}15 = 10$.`,
          r`**Conclure.** La somme est $10 + 10 = 20$.`
        ]
      },
      {
        title: 'Méthode : Compléter un carré magique',
        example: r`Une ligne complète contient $1{,}8$ ; $4{,}3$ et $2{,}9$. Une autre contient $3{,}1$ ; $1{,}7$ et une case vide.`,
        steps: [
          r`**Trouver la somme commune.** $1{,}8 + 4{,}3 + 2{,}9 = 9$.`,
          r`**Ajouter les nombres connus de l'autre ligne.** $3{,}1 + 1{,}7 = 4{,}8$.`,
          r`**Soustraire.** $9 - 4{,}8 = 4{,}2$. Un ticket de caisse taché se complète de la même façon.`
        ]
      },
      {
        title: 'Méthode : Trouver deux nombres avec leur somme et leur écart',
        example: r`Une corde de $8{,}6$ m est coupée en deux. Un morceau mesure $1{,}4$ m de plus que l'autre.`,
        steps: [
          r`**Enlever l'écart.** $8{,}6 - 1{,}4 = 7{,}2$ m. C'est deux fois le petit morceau.`,
          r`**Prendre la moitié.** Le petit morceau mesure $3{,}6$ m.`,
          r`**Revenir au grand et contrôler.** $3{,}6 + 1{,}4 = 5$ m, et $5 + 3{,}6 = 8{,}6$ m. Dans une pyramide de nombres, la brique centrale du bas compte aussi **deux fois** : on enlève du sommet ses deux voisines, puis on prend la moitié.`
        ]
      }
    ],
    traps: [
      r`Aligner les derniers chiffres. Dans $4{,}5 + 2{,}36$, on aligne les **virgules** : $4{,}50 + 2{,}36 = 6{,}86$.`,
      r`Répondre $0{,}13$ à $0{,}9 + 0{,}4$. En fait, $13$ dixièmes font $1$ unité et $3$ dixièmes : $1{,}3$.`,
      r`Oublier la retenue. Dans $6{,}7 + 2{,}8$, on n'a pas $8{,}5$ : les $15$ dixièmes donnent une unité de plus, soit $9{,}5$.`,
      r`Soustraire toujours le plus petit chiffre du plus grand. $5{,}2 - 1{,}8$ n'est pas $4{,}6$, car $1{,}8 + 4{,}6 = 6{,}4$. La différence est $3{,}4$.`
    ],
    recap: [
      r`On cherche le tout : on additionne. On cherche une partie ou un écart : on soustrait.`,
      r`On aligne les **virgules** et on complète avec des zéros : $8 = 8{,}00$.`,
      r`On calcule de droite à gauche. $10$ dixièmes font $1$ unité, $10$ centièmes font $1$ dixième.`,
      r`On vérifie une soustraction par une addition.`,
      r`Un ordre de grandeur repère une virgule mal placée.`,
      r`Somme : on peut changer l'ordre des termes. Différence : on ne peut pas.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
