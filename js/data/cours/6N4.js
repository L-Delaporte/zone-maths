/**
 * Cours 6N4 : multiplication de nombres décimaux. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];

  // 0,3 × 0,4 dans un carré de cent cases
  const CENT = fig('Carré de côté 1, partagé en 10 lignes et 10 colonnes : 100 petites cases égales. Un rectangle est colorié en bleu en haut à gauche : il a 0,4 de large, soit 4 colonnes, et 0,3 de haut, soit 3 lignes. Il contient 12 cases.',
    rect(0, 0, 88, 66, { fond: C.bleu, f: 0.45, w: 0 }) + range(9).map((i) => L(22 * (i + 1), 0, 22 * (i + 1), 220, { c: C.gris, w: 1 }) + L(0, 22 * (i + 1), 220, 22 * (i + 1), { c: C.gris, w: 1 })).join('')
    + rect(0, 0, 220, 220, { w: 2 }) + rect(0, 0, 88, 66, { c: C.bleu, w: 3 }) + T(44, -9, '0,4', { c: C.bleu, g: 700 }) + T(-20, 38, '0,3', { c: C.bleu, g: 700 }) + T(110, 240, '1') + T(235, 115, '1'));

  // 2,3 × 1,4 : quatre morceaux
  const u = 108, MORCEAUX = fig('Rectangle de 2,3 de long sur 1,4 de large, découpé en quatre morceaux. En haut : un morceau de 2 sur 1, d\'aire 2, et un morceau de 0,3 sur 1, d\'aire 0,3. En bas : un morceau de 2 sur 0,4, d\'aire 0,8, et un morceau de 0,3 sur 0,4, d\'aire 0,12.',
    rect(0, 0, 2 * u, u, { fond: C.bleu, f: 0.3 }) + rect(2 * u, 0, 0.3 * u, u, { fond: C.vert, f: 0.3 }) + rect(0, u, 2 * u, 0.4 * u, { fond: C.vert, f: 0.3 }) + rect(2 * u, u, 0.3 * u, 0.4 * u, { fond: C.orange, f: 0.35 })
    + T(u, 0.5 * u + 5, '2', { g: 700 }) + T(2.15 * u, 0.5 * u + 5, '0,3', { t: 14, g: 700 }) + T(u, 1.2 * u + 5, '0,8', { g: 700 }) + T(2.15 * u, 1.2 * u + 5, '0,12', { t: 13, g: 700 })
    + T(u, -9, '2') + T(2.15 * u, -9, '0,3') + T(-14, 0.5 * u + 5, '1') + T(-18, 1.2 * u + 5, '0,4'));

  // Opération posée : 5,7 × 0,38
  const chiffres = (s, y, o) => [...s].reverse().map((c, i) => (c === ' ' ? '' : T(130 - 24 * i, y, c, Object.assign({ t: 18 }, o)))).join('');
  const POSE = fig('Multiplication posée sans les virgules : 57 fois 38. Première ligne : 456, c\'est 57 fois 8. Deuxième ligne : 1 710, c\'est 57 fois 30. Total : 2 166.',
    chiffres('57', 0) + chiffres('38', 26) + T(40, 26, '×', { t: 18 }) + L(24, 36, 144, 36) + chiffres('456', 60) + chiffres('1710', 86) + T(16, 86, '+', { t: 18 }) + L(24, 96, 144, 96) + chiffres('2166', 122, { c: C.bleu, g: 700 })
    + T(162, 60, '57 × 8', { a: 'start', t: 14, c: C.gris }) + T(162, 86, '57 × 30', { a: 'start', t: 14, c: C.gris }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N4'] || {};
  window.MATHS_COURSES['6N4'] = {
    title: '6N4 : Multiplication de nombres décimaux',
    domain: 'Nombres et Calculs',
    intro: r`Au marché, le raisin coûte $4$ € le kilogramme. La balance indique $0{,}6$ kg. On paie $4 \times 0{,}6$, donc **moins** de $4$ €. Pourtant, c'est une multiplication !

**La question du chapitre :** que veut dire « multiplier par $0{,}6$ », et où placer la virgule dans le résultat ?`,
    prerequis: [
      { id: '6N1', pour: 'connaître les dixièmes, les centièmes et les millièmes' },
      { id: '6N2', pour: 'comparer et arrondir des nombres décimaux' },
      { id: '6N3', pour: 'additionner et soustraire des nombres décimaux' }
    ],
    objectives: [
      'Multiplier et diviser par $10$, $100$, $1\\,000$.',
      'Multiplier par $0{,}1$ ; $0{,}01$ ; $0{,}001$.',
      'Comprendre le produit de deux décimaux avec une aire.',
      'Calculer un produit de décimaux, posé ou de tête.',
      'Contrôler un produit avec un ordre de grandeur.',
      'Prévoir si un produit dépasse le nombre de départ.',
      'Résoudre des problèmes de prix, d\'aire ou de consommation.'
    ],
    keyPoints: [
      {
        title: '1. Multiplier ou diviser par 10, 100, 1 000',
        content: r`:::idee
Dans $5{,}28 \times 10$, chaque chiffre vaut $10$ fois plus. Les unités deviennent des dizaines, les dixièmes deviennent des unités.
:::

| | $100$ | $10$ | $1$ | $0{,}1$ | $0{,}01$ | $0{,}001$ |
|:-:|---|---|---|---|---|---|
| $5{,}28$ | | | $5$ | $2$ | $8$ | |
| $\times 10$ | | $5$ | $2$ | $8$ | | |
| $\times 100$ | $5$ | $2$ | $8$ | | | |
| $\div 10$ | | | $0$ | $5$ | $2$ | $8$ |

Donc $5{,}28 \times 10 = 52{,}8$ ; $5{,}28 \times 100 = 528$ et $5{,}28 \div 10 = 0{,}528$.

:::propriete
• Multiplier par $10$, $100$, $1\,000$ : les chiffres avancent de $1$, $2$, $3$ rangs vers la gauche.
• Diviser par $10$, $100$, $1\,000$ : ils reculent de $1$, $2$, $3$ rangs vers la droite.
:::

On écrit des zéros dans les rangs vides : $6{,}4 \times 1\,000 = 6\,400$.`
      },
      {
        title: '2. Multiplier par 0,1 ; 0,01 ; 0,001',
        content: r`Multiplier par $0{,}1$, c'est prendre **un dixième** du nombre. On le partage donc en $10$.

:::propriete
Multiplier par $0{,}1$, c'est diviser par $10$. Par $0{,}01$, c'est diviser par $100$. Par $0{,}001$, c'est diviser par $1\,000$.
:::

:::exemple
• $63 \times 0{,}1 = 63 \div 10 = 6{,}3$
• $63 \times 0{,}01 = 63 \div 100 = 0{,}63$
• $63 \times 0{,}001 = 63 \div 1\,000 = 0{,}063$
:::`
      },
      {
        title: '3. Que veut dire 0,3 × 0,4 ?',
        content: r`L'aire d'un rectangle est le produit de sa longueur par sa largeur. On dessine donc un rectangle de $0{,}4$ sur $0{,}3$ dans un carré de côté $1$.

` + CENT + r`

Le grand carré a pour aire $1$. Il contient $100$ cases : une case vaut $0{,}01$. Or une case a pour côté $0{,}1$. Donc :
$$0{,}1 \times 0{,}1 = 0{,}01$$
La partie bleue contient $3 \times 4 = 12$ cases, soit $12$ centièmes :
$$0{,}3 \times 0{,}4 = 0{,}12$$

:::question Pourquoi $0{,}3 \times 0{,}4$ ne vaut-il pas $1{,}2$ ?
Parce que $1{,}2$ dépasse l'aire du grand carré. Or la partie bleue n'en est qu'un morceau.
:::`
      },
      {
        title: '4. Un rectangle de 2,3 sur 1,4',
        content: r`On découpe le rectangle, puis on additionne les aires des quatre morceaux.

` + MORCEAUX + r`

$$2 + 0{,}3 + 0{,}8 + 0{,}12 = 3{,}22$$

:::exemple Avec des unités
Le rectangle mesure $2{,}3$ dm sur $1{,}4$ dm (aires : chapitre 6M2).
• En centimètres : $23 \times 14 = 322$, donc $322\text{ cm}^2$.
• Un carré de $1$ dm de côté contient $10$ rangées de $10$ carrés de $1$ cm de côté : $1\text{ dm}^2 = 100\text{ cm}^2$. L'aire est donc $3{,}22\text{ dm}^2$.
On retrouve $2{,}3 \times 1{,}4 = 3{,}22$. De même, $1\text{ m}^2 = 10\,000\text{ cm}^2$.
:::`
      },
      {
        title: '5. La règle de la virgule',
        content: r`:::definition
Les nombres qu'on multiplie sont les **facteurs**. Le résultat est leur **produit**.
:::

:::propriete
On peut changer l'ordre des facteurs et les regrouper : le produit ne change pas.
:::

:::exemple
$2{,}3 = 23 \times 0{,}1$ et $1{,}4 = 14 \times 0{,}1$. On regroupe les entiers :
$$\begin{aligned} 2{,}3 \times 1{,}4 &= (23 \times 14) \times (0{,}1 \times 0{,}1) \\ &= 322 \times 0{,}01 = 3{,}22 \end{aligned}$$
Avec des centièmes, on utilise $0{,}1 \times 0{,}01 = 0{,}001$.
:::

:::methode La règle
1. On multiplie **sans les virgules**.
2. On compte les chiffres après la virgule dans les deux facteurs. Le produit en a autant **en tout**.
:::

Exemple : $5{,}7 \times 0{,}38$. On pose $57 \times 38$.

` + POSE + r`

Il faut $1 + 2 = 3$ chiffres après la virgule : $5{,}7 \times 0{,}38 = 2{,}166$.

:::attention Les zéros
• $0{,}2 \times 0{,}03$ : $2 \times 3 = 6$, avec $3$ chiffres après la virgule. On ajoute des zéros **devant** : $0{,}006$.
• $2{,}5 \times 0{,}6$ : $25 \times 6 = 150$, donc $1{,}50$. On enlève le zéro inutile **après** avoir placé la virgule : $1{,}5$.
:::

:::question Quel nombre, multiplié par lui-même, donne $0{,}0025$ ?
$5 \times 5 = 25$, et il faut $4$ chiffres après la virgule : $2$ dans chaque facteur. C'est $0{,}05$.
:::`
      },
      {
        title: '6. Contrôler avec un ordre de grandeur',
        content: r`:::methode
On remplace chaque facteur par un nombre proche et simple, puis on calcule de tête.
:::

:::exemple
Pour $5{,}7 \times 0{,}38$, on calcule $6 \times 0{,}4 = 2{,}4$. Le résultat $2{,}166$ est proche. Avec $21{,}66$ ou $0{,}2166$, on verrait l'erreur.
:::

:::question Une calculatrice affiche $4{,}5 \times 2{,}4 = 10{,}8$. Il manque un chiffre après la virgule ?
Non : $45 \times 24 = 1\,080$, donc $10{,}80 = 10{,}8$.
:::`
      },
      {
        title: '7. Multiplier agrandit-il toujours ?',
        content: r`Non ! Prendre $0{,}7$ fois $20$, c'est prendre **moins d'une fois** $20$.

| On multiplie $20$ par | Exemple | Le produit est |
|:--|:-:|:--|
| un nombre plus grand que $1$ | $20 \times 1{,}3 = 26$ | plus grand que $20$ |
| $1$ | $20 \times 1 = 20$ | égal à $20$ |
| un nombre entre $0$ et $1$ | $20 \times 0{,}7 = 14$ | plus petit que $20$ |

C'est vrai pour tout nombre de départ plus grand que $0$. On compare donc des produits **sans les calculer** : comme $0{,}7 < 1{,}3$, on a $20 \times 0{,}7 < 20 \times 1{,}3$.

:::question $0{,}9 \times 0{,}8$ est-il plus grand que $0{,}9$ ?
Non : on multiplie $0{,}9$ par un nombre plus petit que $1$. Le produit est $0{,}72$.
:::`
      },
      {
        title: '8. Calculer de tête',
        content: r`| Multiplier par | C'est | Exemple |
|:-:|:--|:-:|
| $0{,}5$ | prendre la moitié | $26 \times 0{,}5 = 13$ |
| $0{,}25$ | prendre le quart | $28 \times 0{,}25 = 7$ |
| $1{,}5$ | ajouter la moitié | $8 \times 1{,}5 = 8 + 4 = 12$ |

:::exemple Découper un facteur
• $11$ fois $3{,}6$, c'est $10$ fois $3{,}6$ **plus** une fois $3{,}6$ : $36 + 3{,}6 = 39{,}6$.
• $99$ fois $3{,}6$, c'est $100$ fois $3{,}6$ **moins** une fois $3{,}6$ : $360 - 3{,}6 = 356{,}4$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un produit de décimaux',
        example: r`Calculer $6{,}4 \times 0{,}85$.`,
        steps: [
          r`**Prévoir.** Ordre de grandeur : $6 \times 0{,}9 = 5{,}4$.`,
          r`**Multiplier sans les virgules.** $64 \times 85 = 5\,440$.`,
          r`**Placer la virgule.** Il faut $1 + 2 = 3$ chiffres après la virgule : $5{,}440$.`,
          r`**Conclure et contrôler.** $6{,}4 \times 0{,}85 = 5{,}44$. C'est proche de $5{,}4$.`
        ]
      },
      {
        title: 'Méthode : Calcul astucieux',
        example: r`Calculer de tête $0{,}4 \times 8{,}7 \times 25$.`,
        steps: [
          r`**Chercher deux facteurs qui vont bien ensemble.** $0{,}4 \times 25 = 10$.`,
          r`**Changer l'ordre.** $0{,}4 \times 25 \times 8{,}7 = 10 \times 8{,}7$.`,
          r`**Conclure.** Le produit est $87$.`
        ]
      },
      {
        title: 'Méthode : Utiliser un produit connu',
        example: r`On sait que $34 \times 16 = 544$. Compléter $3{,}4 \times \ldots = 0{,}544$.`,
        steps: [
          r`**Comparer les facteurs connus.** De $34$ à $3{,}4$, on divise par $10$.`,
          r`**Comparer les produits.** De $544$ à $0{,}544$, on divise par $1\,000$. Il reste à diviser par $100$.`,
          r`**Trouver l'autre facteur.** $16 \div 100 = 0{,}16$.`,
          r`**Contrôler.** $3{,}4 \times 0{,}16$ a $1 + 2 = 3$ chiffres après la virgule : c'est bien $0{,}544$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème avec un produit de décimaux',
        example: r`Le raisin coûte $4{,}20$ € le kilogramme. Combien paie-t-on pour $650$ g ?`,
        steps: [
          r`**Choisir l'opération.** Pour $3$ kg, on calculerait $4{,}20 \times 3$. Pour une partie de kilogramme, c'est la même opération.`,
          r`**Utiliser la bonne unité.** Le prix est donné pour $1$ kg, et $650$ g $= 0{,}65$ kg.`,
          r`**Calculer.** $42 \times 65 = 2\,730$, donc $4{,}2 \times 0{,}65 = 2{,}73$.`,
          r`**Contrôler et répondre.** On achète moins d'un kilogramme : on paie moins de $4{,}20$ €. Le prix est $2{,}73$ €.`
        ]
      },
      {
        title: 'Méthode : Calculer une consommation',
        example: r`Une voiture consomme $6{,}2$ L d'essence pour $100$ km. Combien consomme-t-elle pour $450$ km ?`,
        steps: [
          r`**Compter les centaines de kilomètres.** $450 \div 100 = 4{,}5$.`,
          r`**Multiplier.** $4{,}5 \times 6{,}2 = 27{,}9$.`,
          r`**Contrôler et répondre.** $4{,}5 \times 6 = 27$ : c'est cohérent. La voiture consomme $27{,}9$ L.`
        ]
      }
    ],
    traps: [
      r`Multiplier par $10$, ce n'est pas « ajouter un zéro » : $4{,}7 \times 10 = 47$, et non $4{,}70$.`,
      r`$0{,}2 \times 0{,}4$ ne vaut pas $0{,}8$, mais $0{,}08$ : on obtient des centièmes.`,
      r`On n'aligne pas les virgules dans une multiplication posée : c'est la règle de l'addition.`,
      r`$17 \times 12$ n'est pas $17 \times 10 + 2$ : on ajoute $2$ **fois** $17$.`
    ],
    recap: [
      r`$\times 10$, $\times 100$, $\times 1\,000$ : les chiffres avancent de $1$, $2$, $3$ rangs.`,
      r`$\times 0{,}1$, c'est $\div 10$.`,
      r`$0{,}1 \times 0{,}1 = 0{,}01$ : un dixième d'un dixième, c'est un centième.`,
      r`On multiplie sans les virgules. Le produit a autant de chiffres après la virgule que les deux facteurs **réunis**. On enlève ensuite les zéros inutiles.`,
      r`Un **ordre de grandeur** permet de vérifier la place de la virgule.`,
      r`Multiplier un nombre positif par un nombre entre $0$ et $1$ donne un résultat **plus petit**.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
