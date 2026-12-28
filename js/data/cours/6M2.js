/**
 * Cours 6M2 : aires. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, polygone, ligne, fleche } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  /** Quadrillage de l colonnes et h lignes, de côté u, dont le coin en haut à gauche est en (x, y) */
  const quad = (x, y, l, h, u) => range(l + 1).map((i) => L(x + i * u, y, x + i * u, y + h * u, { c: C.gris, w: 0.8 })).join('') + range(h + 1).map((i) => L(x, y + i * u, x + l * u, y + i * u, { c: C.gris, w: 0.8 })).join('');

  // Une figure penchée : le triangle de gauche se recolle à droite et donne un rectangle
  const RECOLLE = fig('À gauche, une figure penchée de quatre côtés, coupée par un pointillé vertical en un triangle orange et un grand morceau bleu. À droite, les deux mêmes morceaux : le triangle orange a été recollé de l\'autre côté du morceau bleu. On obtient un rectangle.',
    polygone([[36, 0], [36, 70], [0, 70]], { fond: C.orange, f: 0.35, c: C.orange }) + polygone([[36, 0], [126, 0], [90, 70], [36, 70]], { fond: C.bleu, f: 0.2, c: C.bleu }) + L(36, 0, 36, 70, { d: '5 4', w: 1.8 })
    + fleche([140, 35], [172, 35], { c: C.gris })
    + polygone([[188, 0], [278, 0], [242, 70], [188, 70]], { fond: C.bleu, f: 0.2, c: C.bleu }) + polygone([[278, 0], [278, 70], [242, 70]], { fond: C.orange, f: 0.35, c: C.orange }) + L(278, 0, 242, 70, { d: '5 4', w: 1.8 }));

  // Une maison : 8 + 2 carreaux entiers et 2 moitiés
  const u = 30;
  const MAISON = fig('Sur un quadrillage, une figure colorée en forme de maison. En bas, 2 lignes de 4 carreaux entiers, en bleu. Au-dessus, une ligne avec 2 carreaux entiers en bleu au milieu, et une moitié de carreau en orange à chaque bout.',
    rect(u, 2 * u, 4 * u, 2 * u, { fond: C.bleu, f: 0.25, w: 0 }) + rect(2 * u, u, 2 * u, u, { fond: C.bleu, f: 0.25, w: 0 }) + polygone([[u, 2 * u], [2 * u, u], [2 * u, 2 * u]], { fond: C.orange, f: 0.45, w: 0 }) + polygone([[4 * u, u], [5 * u, 2 * u], [4 * u, 2 * u]], { fond: C.orange, f: 0.45, w: 0 })
    + quad(0, 0, 6, 5, u) + polygone([[u, 4 * u], [u, 2 * u], [2 * u, u], [4 * u, u], [5 * u, 2 * u], [5 * u, 4 * u]], { c: C.encre, w: 2.2 }));

  // Trois figures : un carreau en moins, et trois effets sur le tour
  const v = 21, bleu = { fond: C.bleu, f: 0.2, c: C.bleu, w: 2.6 };
  const place = (x, P) => polygone(P.map(([a, b]) => [x + a * v, b * v]), bleu);
  const TOURS = fig('Trois figures sur un quadrillage. Figure 1 : un rectangle de 4 carreaux sur 3. Figure 2 : le même rectangle, sans un carreau dans un coin. Figure 3 : le même rectangle, sans un carreau au milieu du côté du haut.',
    [0, 5.5 * v, 11 * v].map((x) => quad(x, 0, 4, 3, v)).join('')
    + place(0, [[0, 0], [4, 0], [4, 3], [0, 3]]) + place(5.5 * v, [[0, 0], [3, 0], [3, 1], [4, 1], [4, 3], [0, 3]]) + place(11 * v, [[0, 0], [1, 0], [1, 1], [2, 1], [2, 0], [4, 0], [4, 3], [0, 3]])
    + [0, 1, 2].map((i) => T(i * 5.5 * v + 2 * v, 3 * v + 19, `Figure ${i + 1}`, { t: 13 })).join(''));

  // 1 m² pavé par des carrés de 1 dm de côté
  const w = 20;
  const METRE = fig('Un carré de 1 m de côté, pavé par 10 rangées de 10 petits carrés. La rangée du haut est en bleu : elle contient 10 petits carrés. Un seul petit carré, en bas à gauche, est en orange : son côté mesure 1 dm.',
    rect(0, 0, 10 * w, w, { fond: C.bleu, f: 0.35, w: 0 }) + rect(0, 9 * w, w, w, { fond: C.orange, f: 0.7, w: 0 }) + quad(0, 0, 10, 10, w) + rect(0, 0, 10 * w, 10 * w, { w: 2.4 })
    + T(5 * w, -9, '1 m = 10 dm') + T(10 * w + 9, 5 * w + 5, '1 m = 10 dm', { a: 'start' }) + T(0.5 * w, 10 * w + 19, '1 dm²', { c: C.orange, g: 700 }) + T(10 * w + 9, 0.5 * w + 5, '10 carrés', { a: 'start', c: C.bleu }));

  const RANGEES = fig('Rectangle de 7 cm sur 3 cm, pavé par des carrés de 1 cm de côté : 3 rangées de 7 carrés. La rangée du haut est en bleu.',
    rect(0, 0, 7 * 28, 28, { fond: C.bleu, f: 0.35, w: 0 }) + quad(0, 0, 7, 3, 28) + rect(0, 0, 7 * 28, 3 * 28, { w: 2.4 }) + T(98, 3 * 28 + 20, '7 cm') + T(7 * 28 + 9, 47, '3 cm', { a: 'start' }));

  // Une figure en L de 9 cm sur 7 cm, sans un coin de 4 cm sur 3 cm
  const k = 14, enL = [[0, 0], [5 * k, 0], [5 * k, 3 * k], [9 * k, 3 * k], [9 * k, 7 * k], [0, 7 * k]], X = 13 * k;
  const DEUX = fig('La même figure en L, dessinée deux fois. À gauche, un pointillé la découpe en deux rectangles : l\'un de 5 cm sur 7 cm, en bleu, l\'autre de 4 cm sur 4 cm, en vert. À droite, on la voit comme un rectangle de 9 cm sur 7 cm auquel il manque un coin de 4 cm sur 3 cm, en pointillés.',
    rect(0, 0, 5 * k, 7 * k, { fond: C.bleu, f: 0.22, w: 0 }) + rect(5 * k, 3 * k, 4 * k, 4 * k, { fond: C.vert, f: 0.28, w: 0 }) + polygone(enL, { w: 2.2 }) + L(5 * k, 3 * k, 5 * k, 7 * k, { d: '5 4', w: 1.8 })
    + T(2.5 * k, 3.5 * k + 5, '5 × 7', { c: C.bleu }) + T(7 * k, 5 * k + 5, '4 × 4', { c: C.vert }) + T(4.5 * k, 7 * k + 20, 'on additionne', { t: 13 })
    + polygone(enL.map(([a, b]) => [X + a, b]), { fond: C.bleu, f: 0.22, w: 2.2 }) + ligne([[X + 5 * k, 0], [X + 9 * k, 0], [X + 9 * k, 3 * k]], { c: C.rouge, d: '5 4', w: 1.8 }) + T(X + 7 * k, 1.5 * k + 5, '4 × 3', { c: C.rouge }) + T(X + 3.4 * k, 5 * k + 5, '9 × 7', { c: C.bleu }) + T(X + 4.5 * k, 7 * k + 20, 'on soustrait', { t: 13 }));

  const TRIANGLE = fig('Rectangle de 8 cm sur 5 cm partagé par une diagonale en deux triangles rectangles identiques. L\'un des deux est en bleu.',
    polygone([[0, 0], [0, 80], [128, 80]], { fond: C.bleu, f: 0.25, w: 2 }) + rect(0, 0, 128, 80, { w: 2 }) + T(64, 100, '8 cm') + T(-8, 45, '5 cm', { a: 'end' }));

  // Méthode : figure en L de 12 m sur 7 m
  const m = 15;
  const JARDIN = fig('Figure en L dont tous les angles sont droits. Côté du bas : 12 m. Côté gauche : 7 m. Côté du haut : 5 m. Côté droit : 3 m. Un pointillé vertical la découpe en deux rectangles.',
    polygone([[0, 0], [5 * m, 0], [5 * m, 4 * m], [12 * m, 4 * m], [12 * m, 7 * m], [0, 7 * m]], { fond: C.bleu, f: 0.18, w: 2.2 }) + L(5 * m, 4 * m, 5 * m, 7 * m, { d: '5 4', w: 1.8 }) + T(2.5 * m, -8, '5 m') + T(-8, 3.5 * m + 5, '7 m', { a: 'end' }) + T(12 * m + 8, 5.5 * m + 5, '3 m', { a: 'start' }) + T(6 * m, 7 * m + 20, '12 m'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6M2'] || {};
  window.MATHS_COURSES['6M2'] = {
    title: '6M2 : Aires : unités, carré, rectangle et figures composées',
    domain: 'Grandeurs et Mesures',
    intro: r`Une chambre mesure $4$ m sur $3$ m. Pour poser une moquette, on doit savoir quelle surface couvrir. Pour poser une plinthe au bas des murs, on doit connaître la longueur du tour. Ce n'est pas le même nombre, ni la même unité.

**La question du chapitre :** comment mesurer une surface, et avec quelle unité ?`,
    prerequis: [
      { id: '6M1', pour: 'calculer un périmètre, convertir des longueurs' },
      { id: '6N4', pour: r`multiplier des nombres décimaux, multiplier par $100$` },
      { id: '6N5', pour: r`diviser, en particulier par $100$` }
    ],
    objectives: [
      'Comparer des aires sans les mesurer.',
      'Trouver une aire en comptant des carreaux.',
      'Distinguer l\'aire et le périmètre.',
      'Choisir une unité d\'aire et convertir.',
      'Calculer l\'aire d\'un carré et d\'un rectangle.',
      'Retrouver une longueur à partir d\'une aire.',
      'Calculer l\'aire d\'une figure composée.'
    ],
    keyPoints: [
      {
        title: '1. Comparer des aires sans les mesurer',
        content: r`:::definition
L'**aire** d'une figure mesure la **surface** qu'elle occupe : la place à peindre ou à recouvrir.
:::

:::propriete Deux façons de comparer
• **Superposer** : si une figure tient dans une autre sans la remplir, son aire est plus petite.
• **Découper et recoller** : si on recolle tous les morceaux, sans trou ni chevauchement, l'aire ne change pas.
:::

:::exemple
On coupe le triangle orange, puis on le recolle de l'autre côté.
:::

` + RECOLLE + r`

La figure penchée et le rectangle ont **la même aire** : ce sont les mêmes morceaux.`
      },
      {
        title: '2. Mesurer une aire avec des carreaux',
        content: r`On choisit un carreau : c'est l'**unité**. On **pave** la figure, c'est-à-dire qu'on la recouvre de carreaux identiques, sans trou ni chevauchement. L'aire est le **nombre de carreaux**.

:::exemple
Un carreau coupé selon sa diagonale donne deux **moitiés**. Deux moitiés font un carreau.
:::

` + MAISON + r`

On compte ligne par ligne : $2 + 4 + 4 = 10$ carreaux entiers. Les deux moitiés orange font $1$ carreau. L'aire est $10 + 1 = 11$ carreaux.`
      },
      {
        title: '3. Aire et périmètre ne varient pas ensemble',
        content: r`L'**aire** mesure la surface. Le **périmètre** mesure la longueur du **contour**. On enlève un carreau à la figure 1 :

` + TOURS + r`

| Figure | 1 | 2 | 3 |
|---|---|---|---|
| Aire, en carreaux | $12$ | $11$ | $11$ |
| Périmètre, en côtés de carreau | $14$ | $14$ | $16$ |

Les figures 2 et 3 ont une aire plus petite que la figure 1. Pourtant, le périmètre de la figure 2 n'a pas changé, et celui de la figure 3 a **augmenté**. Les figures 2 et 3 ont la même aire, mais pas le même périmètre.

:::question Deux rectangles de même périmètre ont-ils la même aire ?
Pas toujours. Un rectangle de $6$ cm sur $1$ cm et un rectangle de $4$ cm sur $3$ cm ont un périmètre de $14$ cm. Leurs aires sont $6$ cm² et $12$ cm².
:::

:::question On découpe une figure, puis on recolle les morceaux. Le périmètre reste-t-il le même ?
Pas toujours. L'aire est conservée, mais des bords disparaissent quand on les colle, et d'autres apparaissent quand on coupe.
:::`
      },
      {
        title: '4. Les unités d\'aire',
        content: r`:::definition
$1$ cm² (« un centimètre carré ») est l'aire d'un **carré de $1$ cm de côté**.
:::

Les autres unités se définissent de la même façon : $1$ m² est l'aire d'un carré de $1$ m de côté.

| Unité | Un repère, à peu près |
|:---|:---|
| $1$ mm² | la tête d'une épingle |
| $1$ cm² | un ongle |
| $1$ dm² | la paume d'une main d'adulte |
| $1$ m² | un peu plus de la moitié d'une porte |
| $1$ km² | un petit village |

:::exemple
Une feuille de cahier se mesure en cm², le sol d'une pièce en m², une ville en km².
:::`
      },
      {
        title: '5. Convertir : pourquoi 100 et pas 10 ?',
        content: r`Un carré de $1$ m de côté a des côtés de $10$ dm. On le pave avec des carrés de $1$ dm de côté.

` + METRE + r`

Il y a $10$ rangées de $10$ petits carrés, donc $10 \times 10 = 100$ petits carrés.

:::propriete À savoir par cœur
• $1$ m² $= 100$ dm², donc $1$ dm² $= \dfrac{1}{100}$ m² $= 0{,}01$ m².
• $1$ dm² $= 100$ cm², donc $1$ cm² $= \dfrac{1}{100}$ dm² $= 0{,}01$ dm².
:::

:::exemple
• $2{,}6$ m² $= 2{,}6 \times 100$ dm² $= 260$ dm².
• $830$ cm² $= 830 \div 100$ dm² $= 8{,}3$ dm².
:::

Pour comparer deux aires, on les écrit d'abord dans la **même unité** : $0{,}7$ m² $= 70$ dm², c'est plus que $65$ dm².

:::question Combien de cm² dans $1$ m² ?
Pas $100$. Il y a $100$ dm² dans $1$ m², et $100$ cm² dans chaque dm². Donc $1$ m² $= 100 \times 100$ cm² $= 10\,000$ cm².
:::`
      },
      {
        title: '6. Aire du rectangle et du carré',
        content: r`On pave un rectangle de $7$ cm sur $3$ cm avec des carrés de $1$ cm de côté.

` + RANGEES + r`

Il y a $3$ rangées de $7$ carrés : $7 \times 3 = 21$. L'aire est $21$ cm².

:::propriete Deux formules
• Rectangle de longueur $L$ et de largeur $\ell$ : $\mathcal{A} = L \times \ell$.
• Carré de côté $c$ : $\mathcal{A} = c \times c$.
Les longueurs sont dans la **même unité**. Avec des m, on obtient des m².
:::

:::exemple Retrouver une longueur
• Un rectangle a une aire de $45$ cm² et une longueur de $9$ cm. Sa largeur est $45 \div 9 = 5$ cm.
• Un carré a une aire de $64$ cm². Son côté mesure $8$ cm, car $8 \times 8 = 64$.
• Un carré a un périmètre de $12$ cm. Son côté mesure $12 \div 4 = 3$ cm, donc son aire est $3 \times 3 = 9$ cm².
:::

:::question On double le côté d'un carré. Son aire double-t-elle ?
Non : on peut y ranger $2$ rangées de $2$ carrés de départ. L'aire est multipliée par $2 \times 2 = 4$. Si on multiplie la longueur d'un rectangle par $5$ et sa largeur par $2$, son aire est multipliée par $5 \times 2 = 10$.
:::`
      },
      {
        title: '7. Figures composées',
        content: r`:::methode Deux façons de faire
• **Additionner** : on découpe la figure en rectangles, puis on ajoute leurs aires.
• **Soustraire** : on complète la figure en un grand rectangle, puis on enlève la partie en trop.
:::

` + DEUX + r`

:::exemple
• On additionne : $5 \times 7 + 4 \times 4 = 35 + 16 = 51$ cm².
• On soustrait : $9 \times 7 - 4 \times 3 = 63 - 12 = 51$ cm².
:::

Pour un cadre ou une allée, on soustrait aussi : grand rectangle moins rectangle intérieur.

:::attention Une bande tout autour
Une allée de $1$ m de large fait le tour d'un bassin de $6$ m de long. Elle ajoute $1$ m **à chaque bout** : la longueur totale est $6 + 2 \times 1 = 8$ m.
:::

:::remarque Pour aller plus loin : le triangle rectangle
Une diagonale partage un rectangle en deux triangles rectangles identiques. L'aire de chacun est la **moitié** de celle du rectangle : ici, $8 \times 5 \div 2 = 20$ cm².
:::

` + TRIANGLE
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer une aire en comptant des carreaux',
        example: r`Chaque carreau a une aire de $1$ cm². Une figure a $2$ colonnes de $5$ carreaux, $3$ colonnes de $2$ carreaux et $4$ moitiés de carreau. Quelle est son aire ?`,
        steps: [
          r`**Compter les carreaux entiers.** Colonne par colonne : $2 \times 5 + 3 \times 2 = 16$.`,
          r`**Regrouper les moitiés.** $4$ moitiés font $2$ carreaux.`,
          r`**Conclure avec l'unité.** $16 + 2 = 18$ carreaux, donc $18$ cm².`
        ]
      },
      {
        title: 'Méthode : Convertir une aire',
        example: r`Convertir $4{,}2$ m² en dm², puis $690$ cm² en dm².`,
        steps: [
          r`**Écrire l'égalité entre les deux unités.** $1$ m² $= 100$ dm², et $1$ dm² $= 100$ cm².`,
          r`**Vers une unité plus petite, multiplier.** Il en faut davantage : $4{,}2 \times 100 = 420$, donc $4{,}2$ m² $= 420$ dm².`,
          r`**Vers une unité plus grande, diviser.** Il en faut moins : $690 \div 100 = 6{,}9$, donc $690$ cm² $= 6{,}9$ dm².`
        ]
      },
      {
        title: 'Méthode : Calculer l’aire d’un rectangle avec conversion',
        example: r`Une étagère mesure $1{,}5$ m de long et $24$ cm de large. Calculer son aire en cm².`,
        steps: [
          r`**Mettre les longueurs dans la même unité.** $1{,}5$ m $= 150$ cm.`,
          r`**Appliquer la formule.** $150 \times 24 = 3\,600$, donc l'aire est $3\,600$ cm².`,
          r`**Contrôler.** $3\,600$ cm² $= 36$ dm² : c'est possible pour une étagère.`
        ]
      },
      {
        title: 'Méthode : Aire d’une figure en L par découpage',
        example: r`Tous les angles de ce jardin sont droits. Quelle est son aire ?

` + JARDIN,
        steps: [
          r`**Découper en rectangles.** À gauche : $5$ m sur $7$ m. À droite : la hauteur est $3$ m.`,
          r`**Chercher la longueur manquante.** Le rectangle de droite mesure $12 - 5 = 7$ m de long.`,
          r`**Additionner les aires.** $5 \times 7 + 7 \times 3 = 35 + 21 = 56$ m².`,
          r`**Contrôler par soustraction.** Le coin vide mesure $7$ m sur $7 - 3 = 4$ m. On retrouve $12 \times 7 - 7 \times 4 = 84 - 28 = 56$ m².`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème de carrelage',
        example: r`Un sol mesure $3{,}6$ m sur $2{,}4$ m. On le recouvre de carreaux de $40$ cm de côté, vendus par boîtes de $10$. Combien de boîtes faut-il ?`,
        steps: [
          r`**Choisir une seule unité.** $3{,}6$ m $= 360$ cm et $2{,}4$ m $= 240$ cm.`,
          r`**Compter les carreaux par rangée, puis les rangées.** $360 \div 40 = 9$ et $240 \div 40 = 6$.`,
          r`**Multiplier.** $9 \times 6 = 54$ carreaux.`,
          r`**Acheter assez.** $5$ boîtes ne donnent que $50$ carreaux : il faut $6$ boîtes. Pour des pots de peinture, on fait de même.`
        ]
      }
    ],
    traps: [
      r`Confondre aire et périmètre. Pour un rectangle de $7$ cm sur $3$ cm, l'aire est $7 \times 3 = 21$ cm². Le périmètre est $2 \times (7 + 3) = 20$ cm.`,
      r`Écrire $1$ dm² $= 10$ cm². C'est $1$ dm qui vaut $10$ cm. Un carré de $10$ cm de côté contient $10$ rangées de $10$ carrés : $1$ dm² $= 100$ cm².`,
      r`Multiplier des mètres par des centimètres. On écrit d'abord les deux longueurs dans la même unité.`,
      r`Penser qu'une aire plus grande donne un périmètre plus grand. Les deux grandeurs se calculent séparément.`
    ],
    recap: [
      r`**Aire** : la surface (en cm², en m²). **Périmètre** : le contour (en cm, en m).`,
      r`Découper et recoller, sans trou ni chevauchement, ne change pas l'aire.`,
      r`$1$ m² $= 100$ dm² et $1$ dm² $= 100$ cm².`,
      r`**Rectangle** : $\mathcal{A} = L \times \ell$. **Carré** : $\mathcal{A} = c \times c$.`,
      r`**Figure composée** : on additionne des rectangles, ou on soustrait la partie en trop.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
