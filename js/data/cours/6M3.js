/**
 * Cours 6M3 : volumes, centimètre cube, pavés et cubes. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, polygone } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const COS = 0.866;
  /** Point (i, j, k) en perspective : i vers la droite, j vers la gauche, k vers le haut ; u = arête d'un cube, (x, y) = coin du fond */
  const P3 = (x, y, u) => (i, j, k) => [x + (i - j) * u * COS, y + (i + j) * u / 2 - k * u];
  const face = (pts, c, f, w = 1) => polygone(pts, { fond: C.fond, f: 1, c: C.encre, w }) + polygone(pts, { fond: c, f, c: C.encre, w });
  /** Assemblage de cubes : h[i][j] = hauteur de la pile ; seules les faces découvertes sont dessinées */
  const cubes = (h, x, y, u, couleur = () => C.bleu) => {
    const p = P3(x, y, u), haut = (i, j) => (h[i] && h[i][j]) || 0, l = [];
    h.forEach((li, i) => li.forEach((n, j) => range(n).forEach((k) => l.push([i, j, k]))));
    return l.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]).map(([i, j, k]) => {
      const c = couleur(i, j, k);
      return (haut(i, j) === k + 1 ? face([p(i, j, k + 1), p(i + 1, j, k + 1), p(i + 1, j + 1, k + 1), p(i, j + 1, k + 1)], c, 0.16) : '')
        + (haut(i + 1, j) <= k ? face([p(i + 1, j, k), p(i + 1, j + 1, k), p(i + 1, j + 1, k + 1), p(i + 1, j, k + 1)], c, 0.62) : '')
        + (haut(i, j + 1) <= k ? face([p(i, j + 1, k), p(i + 1, j + 1, k), p(i + 1, j + 1, k + 1), p(i, j + 1, k + 1)], c, 0.38) : '');
    }).join('');
  };
  const plein = (a, b, c) => range(a).map(() => Array(b).fill(c));

  // Un cube unité, puis trois solides de quatre cubes
  const QUATRE = fig('À gauche, un seul cube de 1 cm d\'arête : son volume est 1 cm³. À droite, trois solides de formes différentes, formés chacun de 4 cubes : quatre cubes alignés, un carré de deux cubes sur deux, et une pile de 2 cubes entourée de deux cubes. Le volume de chacun est 4 cm³.',
    cubes([[1]], 4, 40, 22, () => C.orange) + T(-14, 72, '1 cm', { t: 13 }) + T(4, 104, '1 cm³', { c: C.orange, t: 14 })
    + cubes(plein(4, 1, 1), 66, 24, 18) + cubes(plein(2, 2, 1), 184, 42, 18) + cubes([[2, 1], [1, 0]], 268, 50, 18)
    + [[93, '4 cm³'], [184, '4 cm³'], [268, '4 cm³']].map(([x, s]) => T(x, 104, s, { c: C.bleu, t: 14 })).join(''));

  // Rangée, couche, pavé
  const COUCHES = fig('Trois dessins. Une rangée de 6 cubes. Une couche formée de 3 rangées de 6 cubes, soit 18 cubes. Un pavé formé de 2 couches de 18 cubes, soit 36 cubes.',
    cubes(plein(6, 1, 1), 12, 44, 14, () => C.orange) + cubes(plein(6, 3, 1), 133, 30, 14, (i, j) => (j === 2 ? C.orange : C.bleu)) + cubes(plein(6, 3, 2), 253, 30, 14, (i, j, k) => (k ? C.vert : j === 2 ? C.orange : C.bleu))
    + T(42, 114, '1 rangée', { t: 13 }) + T(42, 132, '6 cubes', { t: 13, c: C.orange }) + T(151, 114, '3 rangées', { t: 13 }) + T(151, 132, '18 cubes', { t: 13, c: C.bleu }) + T(271, 114, '2 couches', { t: 13 }) + T(271, 132, '36 cubes', { t: 13, c: C.vert }));

  // Assemblage de trois étages, et hauteur de chaque pile
  const H = [[3, 2, 1], [2, 2, 1], [1, 1, 0]], q = P3(248, 32, 27);
  const PILES = fig('À gauche, un assemblage de cubes à trois étages : 8 cubes en bas, 4 cubes au milieu, 1 cube en haut. À droite, le même assemblage vu de dessus : dans chaque case, on a écrit la hauteur de la pile. On lit 3, 2, 1, puis 2, 2, 1, puis 1, 1. Une case est vide.',
    cubes(H, 74, 60, 25, (i, j, k) => [C.bleu, C.vert, C.orange][k])
    + H.map((l, i) => l.map((n, j) => (n ? polygone([q(i, j, 0), q(i + 1, j, 0), q(i + 1, j + 1, 0), q(i, j + 1, 0)], { c: C.encre, w: 1.4 }) + T(q(i, j, 0)[0], q(i, j, 0)[1] + 18.5, n, { t: 14, g: 700, c: [C.bleu, C.vert, C.orange][n - 1] }) : '')).join('')).join('')
    + T(74, 158, 'l\'assemblage', { t: 13 }) + T(248, 158, 'hauteur des piles', { t: 13 }));

  // Le décimètre cube : dix couches de dix rangées de dix cubes
  const v = 11, p = P3(120, 118, v), trait = (A, B) => L(...A, ...B, { w: 0.6 });
  const DM3 = fig('Grand cube de 10 cm d\'arête, quadrillé en petits cubes de 1 cm d\'arête. La couche du bas est en orange : elle contient 100 petits cubes. Il y a 10 couches.',
    face([p(0, 0, 10), p(10, 0, 10), p(10, 10, 10), p(0, 10, 10)], C.bleu, 0.12, 1.6) + face([p(10, 0, 0), p(10, 10, 0), p(10, 10, 10), p(10, 0, 10)], C.bleu, 0.4, 1.6) + face([p(0, 10, 0), p(10, 10, 0), p(10, 10, 10), p(0, 10, 10)], C.bleu, 0.25, 1.6)
    + face([p(10, 0, 0), p(10, 10, 0), p(10, 10, 1), p(10, 0, 1)], C.orange, 0.7) + face([p(0, 10, 0), p(10, 10, 0), p(10, 10, 1), p(0, 10, 1)], C.orange, 0.5)
    + range(9).map((n) => n + 1).map((n) => trait(p(n, 0, 10), p(n, 10, 10)) + trait(p(0, n, 10), p(10, n, 10)) + trait(p(n, 10, 0), p(n, 10, 10)) + trait(p(10, n, 0), p(10, n, 10)) + trait(p(0, 10, n), p(10, 10, n)) + trait(p(10, 0, n), p(10, 10, n))).join('')
    + T(18, 118, '10 cm', { t: 13, a: 'end' }) + T(62, 218, '10 cm', { t: 13, a: 'end' }) + T(178, 218, '10 cm', { t: 13, a: 'start' })
    + T(222, 122, '10 couches', { t: 13, a: 'start' }) + T(222, 142, 'de 100 cubes', { t: 13, a: 'start' }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6M3'] || {};
  window.MATHS_COURSES['6M3'] = {
    title: '6M3 : Volumes : centimètre cube, pavés et cubes',
    domain: 'Grandeurs et Mesures',
    intro: r`Une boîte est remplie de petits cubes. De l'extérieur, on n'en voit que quelques-uns. Pourtant, on peut savoir combien il y en a, sans vider la boîte.

**La question du chapitre :** comment mesurer la place qu'occupe un solide, même quand une partie est cachée ?`,
    prerequis: [
      { id: '6M2', pour: 'compter les carreaux d\'un rectangle : rangées et colonnes' },
      { id: '6N4', pour: r`multiplier, en particulier par $10$, $100$ ou $1\,000$` },
      { id: '6N5', pour: 'chercher combien de fois un nombre est contenu dans un autre' }
    ],
    objectives: [
      'Connaître le centimètre cube et choisir une unité adaptée.',
      'Compter les cubes d\'un pavé couche par couche.',
      'Compter les cubes d\'un assemblage, y compris ceux qui sont cachés.',
      'Comparer des volumes.',
      'Retrouver un nombre de couches ou l\'arête d\'un grand cube.',
      'Convertir des contenances, de l\'hectolitre au millilitre.',
      'Pour aller plus loin (programme de 5e) : formule du volume, litre et décimètre cube.'
    ],
    keyPoints: [
      {
        title: '1. Qu\'est-ce qu\'un volume ?',
        content: r`:::definition Volume
Le **volume** d'un solide mesure la place qu'il occupe. On le mesure avec des **cubes unités**, tous identiques.
:::

:::definition Centimètre cube
Le **centimètre cube**, noté $\text{cm}^3$, est le volume d'un cube de $1$ cm d'arête.
:::

` + QUATRE + r`

:::exemple
Les trois solides bleus ont le même volume, $4$ cm³ : chacun contient $4$ cubes. Dans le dernier, un cube est caché sous celui du haut.
:::

:::methode Choisir l'unité
| On mesure | Unités |
|---|---|
| une longueur | cm, m |
| une aire (une surface) | cm², m² |
| un volume (une place) | cm³ |
| une contenance (un liquide) | L, cL, mL |
:::

:::remarque Des repères
Un dé à jouer : environ $4$ cm³. Une pomme : environ $200$ cm³. Une brique de lait : environ $1\,000$ cm³.
:::`
      },
      {
        title: '2. Compter les cubes d\'un pavé',
        content: r`:::idee
Un pavé rempli de cubes se découpe en **couches** identiques. Une couche se découpe en **rangées** identiques.
:::

` + COUCHES + r`

:::propriete
$$(\text{cubes d'une couche}) \times (\text{nombre de couches})$$
donne le nombre de cubes du pavé.
:::

:::exemple
Le pavé dessiné a $6$ cubes de long, $3$ de large et $2$ de haut.
• Une couche : $6 \times 3 = 18$ cubes.
• Deux couches : $18 \times 2 = 36$ cubes.
Avec des cubes de $1$ cm³, son volume est $36$ cm³.
:::

:::question Un grand cube a $5$ petits cubes sur chaque arête. En contient-il $25$ ?
Non : $5 \times 5 = 25$ est le nombre de cubes d'**une seule** couche. Il y a $5$ couches, donc $25 \times 5 = 125$ petits cubes.
:::

:::remarque Où sont les petits cubes d'un grand cube ?
Un grand cube a $8$ sommets, $12$ arêtes et $6$ faces. Avec $10$ petits cubes par arête, il y en a :
• $8$ aux sommets ;
• $12 \times 8 = 96$ sur les arêtes, sans les sommets ;
• $6 \times (8 \times 8) = 384$ sur les faces, sans leur bord ;
• $8 \times 8 \times 8 = 512$ à l'intérieur, invisibles.
Total : $8 + 96 + 384 + 512 = 1\,000$.
:::`
      },
      {
        title: '3. Compter les cubes d\'un assemblage',
        content: r`Un cube posé en hauteur a d'autres cubes dessous. On les compte, même si on ne les voit pas.

` + PILES + r`

:::methode Deux façons de compter
• **Étage par étage** : $8$ en bas, $4$ au milieu, $1$ en haut. $8 + 4 + 1 = 13$.
• **Pile par pile** : $(3 + 2 + 1) + (2 + 2 + 1) + (1 + 1) = 13$.
Le volume est $13$ cm³.
:::

:::question On ne voit que $8$ cubes sur ce dessin. Où sont les $5$ autres ?
Sous les cubes des étages du haut, ou derrière d'autres cubes.
:::

:::exemple Découper, ou retirer
• Un pavé de $6 \times 2 \times 2 = 24$ cubes porte un pavé de $2 \times 2 \times 3 = 12$ cubes. En tout : $24 + 12 = 36$ cubes.
• D'un pavé de $30$ cubes haut de $3$ couches, on retire $4$ colonnes entières. Une colonne a $3$ cubes : il reste $30 - 4 \times 3 = 18$ cubes.
:::

Pour un escalier, on compte une **tranche** verticale, puis on multiplie par le nombre de tranches. Pour $4$ marches et $5$ cubes de large : $1 + 2 + 3 + 4 = 10$, puis $10 \times 5 = 50$.`
      },
      {
        title: '4. Comparer des volumes, retrouver une dimension',
        content: r`:::propriete
Si on démonte un solide et qu'on réutilise **tous** ses cubes, le volume ne change pas. Seule la forme change.
:::

:::exemple Comparer
Un pavé de $16 \times 8 \times 4$ cubes et un grand cube de $8 \times 8 \times 8$ cubes contiennent chacun $512$ cubes : ils ont le même volume.
:::

:::exemple Retrouver le nombre de couches
Un pavé contient $90$ cubes, et chaque couche en contient $18$. On calcule $90 \div 18 = 5$ : il y a $5$ couches.
:::

:::exemple Retrouver l'arête d'un grand cube
Un grand cube contient $343$ petits cubes. On essaie : $6 \times 6 \times 6 = 216$, trop petit ; $7 \times 7 \times 7 = 343$. Il y a $7$ petits cubes par arête.
:::

:::question Si on double l'arête d'un cube, son volume double-t-il ?
Non. Le grand cube contient $2$ petits cubes en longueur, $2$ en largeur et $2$ en hauteur. Son volume est multiplié par $2 \times 2 \times 2 = 8$.
:::`
      },
      {
        title: '5. Les contenances',
        content: r`:::definition
La **contenance** d'un récipient est la quantité de liquide qu'il peut recevoir. L'unité est le **litre** (L).
:::

| hL | daL | L | dL | cL | mL |
|---|---|---|---|---|---|
| $100$ L | $10$ L | $1$ L | $0{,}1$ L | $0{,}01$ L | $0{,}001$ L |

Dans ce tableau, chaque unité vaut dix fois la suivante :
$$1 \text{ L} = 10 \text{ dL} = 100 \text{ cL} = 1\,000 \text{ mL}$$

:::exemple
• $2{,}4$ L en cL : $2{,}4 \times 100 = 240$, donc $240$ cL.
• $65$ cL en L : $65 \div 100 = 0{,}65$, donc $0{,}65$ L.
:::

L'unité d'arrivée est plus petite ? Il en faut plus : le nombre augmente.`
      },
      {
        title: '6. Pour aller plus loin : formule et litres',
        content: r`:::propriete Volume d'un pavé droit (admis)
Longueur $L$, largeur $\ell$, hauteur $h$, dans la **même unité** :
$$\mathcal{V} = L \times \ell \times h$$
$L \times \ell$ est l'aire du fond. Pour un cube d'arête $a$ : $\mathcal{V} = a \times a \times a$. La formule marche aussi avec des nombres décimaux.
:::

:::exemple
$2{,}5$ m sur $4$ m sur $2$ m : $\mathcal{V} = 2{,}5 \times 4 \times 2 = 20$ m³.
:::

` + DM3 + r`

Ce cube de $1$ dm ($10$ cm) d'arête contient $10$ couches de $100$ cubes, soit $1\,000$ cm³. Rempli d'eau, il contient exactement $1$ litre.

:::propriete Volume et contenance (admis)
$$\begin{gathered} 1 \text{ dm}^3 = 1\,000 \text{ cm}^3 = 1 \text{ L} \\ 1 \text{ cm}^3 = 1 \text{ mL} \end{gathered}$$
:::

:::question $1$ m³ est-il égal à $100$ dm³ ?
Non. $1$ m $= 10$ dm : il faut $10 \times 10 \times 10 = 1\,000$ cubes de $1$ dm d'arête. Donc $1 \text{ m}^3 = 1\,000 \text{ dm}^3$.
:::

:::exemple Hauteur d'eau
On verse $6$ L d'eau, soit $6\,000$ cm³, sur un fond de $30$ cm sur $20$ cm. L'aire du fond est $600$ cm². L'eau monte de $6\,000 \div 600 = 10$ cm. Un objet entièrement plongé dans l'eau la fait monter de la même façon : il prend la place de l'eau.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Compter les cubes d’un pavé couche par couche',
        example: r`Un pavé est formé de cubes de $1$ cm³ : $7$ en longueur, $4$ en largeur et $3$ en hauteur. Quel est son volume ?`,
        steps: [
          r`**Compter une couche.** $7 \times 4 = 28$ cubes.`,
          r`**Multiplier par le nombre de couches.** $28 \times 3 = 84$ cubes.`,
          r`**Conclure avec l'unité.** Le volume est $84$ cm³.`
        ]
      },
      {
        title: 'Méthode : Dénombrer un assemblage irrégulier',
        example: r`Un assemblage de cubes de $1$ cm³ est vu de dessus. Chaque case donne la hauteur d'une pile. Quel est son volume ?

| gauche | milieu | droite |
|---|---|---|
| $3$ | $2$ | $1$ |
| $2$ | $1$ | $1$ |`,
        steps: [
          r`**Compter l'étage du bas.** Chacune des $6$ piles y a un cube : $6$ cubes.`,
          r`**Compter les étages suivants.** Au deuxième, il y a les piles d'au moins $2$ cubes : $3$ cubes. Au troisième, $1$ cube.`,
          r`**Additionner.** $6 + 3 + 1 = 10$ : le volume est $10$ cm³.`,
          r`**Contrôler pile par pile.** $3 + 2 + 1 + 2 + 1 + 1 = 10$.`
        ]
      },
      {
        title: 'Méthode : Ranger des cubes dans une boîte',
        example: r`Une boîte mesure $20$ cm sur $13$ cm sur $8$ cm. Combien de cubes de $4$ cm d'arête peut-on y ranger ?`,
        steps: [
          r`**Chercher combien tiennent sur chaque dimension.** $20 = 5 \times 4$ : $5$ cubes. $13 = 3 \times 4 + 1$ : $3$ cubes, et $1$ cm reste vide. $8 = 2 \times 4$ : $2$ cubes.`,
          r`**Compter par couches.** $5 \times 3 = 15$ cubes par couche, et $2$ couches : $15 \times 2 = 30$.`,
          r`**Conclure.** On range $30$ cubes. Le vide est perdu.`
        ]
      },
      {
        title: 'Méthode : Calculer une contenance en litres (pour aller plus loin)',
        example: r`Un bac mesure $60$ cm sur $30$ cm, et $20$ cm de haut. Quelle est sa contenance en litres ?`,
        steps: [
          r`**Calculer le volume en cm³.** $60 \times 30 \times 20 = 36\,000$ cm³.`,
          r`**Convertir.** $1$ L $= 1\,000$ cm³, donc on divise par $1\,000$ : $36$ L.`,
          r`**Contrôler.** C'est $36$ briques de lait : possible pour un bac.`
        ]
      }
    ],
    traps: [
      r`Ne compter que les cubes visibles : il en manque. Les cubes cachés prennent aussi de la place.`,
      r`Additionner les dimensions : pour $6$, $5$ et $2$ cubes, $6 + 5 + 2 = 13$ ne compte pas les cubes. On calcule $6 \times 5 \times 2 = 60$.`,
      r`Confondre cm² et cm³ : une aire compte des carrés, un volume compte des cubes.`,
      r`Compter plusieurs fois le cube où des files se croisent : il ne compte qu'une fois.`
    ],
    recap: [
      r`$1$ **cm³** est le volume d'un cube de $1$ cm d'arête.`,
      r`Pavé : (cubes d'une couche) $\times$ (nombre de couches).`,
      r`Assemblage : on compte **étage par étage** ou **pile par pile**, sans oublier les cubes cachés.`,
      r`Des solides de formes différentes peuvent avoir le même volume.`,
      r`$1$ L $= 10$ dL $= 100$ cL $= 1\,000$ mL.`,
      r`**Pour aller plus loin** : $\mathcal{V} = L \times \ell \times h$, et $1 \text{ L} = 1 \text{ dm}^3$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
