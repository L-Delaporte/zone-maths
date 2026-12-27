/**
 * Cours 4N4 : racines carrées et carrés parfaits. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, polygone, L, T, fleche, point } = window.MathsGenerators.atelierFigures;
  const suite = (n) => [...Array(n).keys()];

  // Carrés de 1, 4, 9 et 16 carreaux
  const CARREAUX = fig('Quatre carrés formés de carreaux. Le premier a 1 carreau par côté, donc 1 carreau. Le deuxième a 2 carreaux par côté, donc 4 carreaux. Le troisième en a 3 par côté, donc 9. Le quatrième en a 4 par côté, donc 16.',
    [1, 2, 3, 4].map((n) => {
      const u = 19, x0 = [0, 48, 116, 203][n - 1];
      return suite(n * n).map((i) => rect(x0 + u * (i % n), u * (4 - n + Math.floor(i / n)), u, u, { fond: C.bleu, f: 0.2, w: 1.3 })).join('')
        + T(x0 + u * n / 2, 98, `${n}² = ${n * n}`, { t: 15 });
    }).join(''));

  // Du côté à l'aire, et retour
  const RETOUR = fig('Un carré dont le côté mesure 6 cm et dont l\'aire est 36 cm². Une flèche « au carré » va du côté, 6, vers l\'aire, 36. Une flèche « racine carrée » revient de l\'aire, 36, vers le côté, 6.',
    rect(0, 0, 96, 96, { fond: C.bleu, f: 0.18 }) + T(48, 53, '36 cm²', { t: 16, c: C.bleu, g: 700 }) + T(48, 116, '6 cm', { t: 15, c: C.orange })
    + T(150, 54, '6', { t: 22, c: C.orange, g: 700 }) + T(300, 54, '36', { t: 22, c: C.bleu, g: 700 })
    + fleche([168, 38], [280, 38]) + fleche([280, 58], [168, 58]) + T(224, 28, 'au carré', { t: 14 }) + T(224, 79, 'racine carrée', { t: 14 }));

  // Deux carrés d'aire 1 découpés, réassemblés en un carré d'aire 2
  const a = 74, g = a * Math.SQRT2, X = 212, Y = -15;
  const piece = (P, c, n) => polygone(P, { fond: c, f: 0.25, w: 1.6 }) + T((P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3 + 5, n, { t: 15 });
  const M = [X + g / 2, Y + g / 2], S = [[X, Y], [X + g, Y], [X + g, Y + g], [X, Y + g]];
  const DECOUPE = fig('À gauche, deux carrés de côté 1, coupés chacun le long d\'une diagonale : cela donne quatre triangles, numérotés de 1 à 4. À droite, les quatre triangles sont assemblés en un seul grand carré. Les diagonales des petits carrés sont devenues les côtés du grand carré, notés c.',
    piece([[0, 0], [a, 0], [0, a]], C.bleu, 1) + piece([[a, 0], [a, a], [0, a]], C.bleu, 2)
    + piece([[90, 0], [90 + a, 0], [90, a]], C.orange, 3) + piece([[90 + a, 0], [90 + a, a], [90, a]], C.orange, 4)
    + T(a / 2, a + 20, '1', { t: 15 }) + T(90 + a / 2, a + 20, '1', { t: 15 }) + fleche([173, 37], [203, 37])
    + piece([S[0], S[1], M], C.bleu, 1) + piece([S[1], S[2], M], C.orange, 3) + piece([S[2], S[3], M], C.bleu, 2) + piece([S[3], S[0], M], C.orange, 4)
    + T(X + g / 2, Y + g + 20, 'c = ?', { t: 15, g: 700 }));

  // Encadrement de racine de 60 sur une droite graduée
  const x = (v) => 18 + 97 * (v - 6);
  const DROITE = fig('Droite graduée de 6 à 9. Au-dessus de 6, 7, 8 et 9 sont écrits √36, √49, √64 et √81. Le point √60 est placé entre 7 et 8, un peu avant 8.',
    L(4, 50, 326, 50) + polygone([[332, 50], [322, 45], [322, 55]], { fond: C.encre, f: 1, w: 0 })
    + [6, 7, 8, 9].map((v) => L(x(v), 44, x(v), 56) + T(x(v), 76, v, { t: 15 }) + T(x(v), 34, '√' + v * v, { t: 15, c: C.bleu })).join('')
    + point([x(Math.sqrt(60)), 50], C.rouge) + T(x(Math.sqrt(60)) - 7, 34, '√60', { t: 15, c: C.rouge, g: 700 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4N4'] || {};
  window.MATHS_COURSES['4N4'] = {
    title: '4N4 : Racines carrées et carrés parfaits',
    domain: 'Nombres et Calculs',
    intro: r`On a deux feuilles carrées de $1$ dm de côté. On les découpe, puis on assemble les morceaux en un seul grand carré, sans rien perdre. Combien mesure le côté de ce grand carré ?

**La question du chapitre :** quand on connaît l'aire d'un carré, comment trouver la longueur de son côté ?`,
    prerequis: [
      { id: '4N3', pour: 'connaître la notation $a^2$' },
      { id: '4N1', pour: 'trouver le signe d\'un produit' },
      { id: '5N1', pour: 'respecter les priorités opératoires' }
    ],
    objectives: [
      'Connaître par cœur les carrés parfaits de 0 à 144.',
      'Connaître la définition de la racine carrée d\'un nombre positif.',
      'Encadrer une racine carrée entre deux entiers consécutifs.',
      'Distinguer valeur exacte et valeur arrondie.',
      'Calculer avec des racines carrées, trouver le côté d\'un carré.'
    ],
    keyPoints: [
      {
        title: '1. Les carrés parfaits',
        content: r`:::definition Carré d'un nombre
Le **carré** d'un nombre $a$ est le produit de ce nombre par lui-même : $a^2 = a \times a$.
:::

:::definition Carré parfait
Un **carré parfait** est le carré d'un nombre entier.
:::

Avec $1$, $4$, $9$ ou $16$ carreaux, on peut former un carré plein :

` + CARREAUX + r`

Ces carrés sont à connaître **par cœur** :

| $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| $n^2$ | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ |

| $n$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
|---|---|---|---|---|---|---|
| $n^2$ | $49$ | $64$ | $81$ | $100$ | $121$ | $144$ |

Trois autres servent souvent : $13^2 = 169$, $14^2 = 196$ et $15^2 = 225$.

:::exemple D'autres carrés
• Une dizaine : $110^2 = 11^2 \times 10^2 = 121 \times 100 = 12\,100$.
• Un décimal : $1{,}3^2 = 1{,}3 \times 1{,}3 = 1{,}69$.
• Un négatif : $(-1)^2 = (-1) \times (-1) = 1$.
:::

:::question $24$ est-il un carré parfait ?
Non. $4^2 = 16$ et $5^2 = 25$. Or $4$ et $5$ sont **consécutifs** : ils se suivent, et il n'y a aucun entier entre les deux. Aucun entier n'a donc pour carré $24$.
:::`
      },
      {
        title: '2. La racine carrée d\'un nombre positif',
        content: r`:::idee
Un carré a une aire de $36$ cm². Quel nombre positif, multiplié par lui-même, donne $36$ ? C'est $6$ : le côté mesure $6$ cm.
:::

` + RETOUR + r`

:::definition Racine carrée
Soit $a$ un nombre positif ou nul. La **racine carrée** de $a$, notée $\sqrt{a}$, est le nombre **positif ou nul** dont le carré est égal à $a$.
:::

:::exemple
• $\sqrt{36} = 6$, car $6$ est positif et $6^2 = 36$.
• $\sqrt{1{,}69} = 1{,}3$, car $1{,}3^2 = 1{,}69$.
• $\sqrt{0} = 0$ et $\sqrt{1} = 1$.
:::

:::propriete Conséquences de la définition
Pour tout nombre $a$ positif ou nul :
$$(\sqrt{a})^2 = a \qquad \text{et} \qquad \sqrt{a^2} = a$$
:::

Par exemple, $(\sqrt{5})^2 = 5$.

:::question La racine carrée de $36$ est-elle $18$, la moitié de $36$ ?
Non : $18^2 = 324$. Pour contrôler une racine carrée, on calcule le **carré** du résultat.
:::`
      },
      {
        title: '3. Quels nombres ont une racine carrée ?',
        content: r`:::propriete
Le carré d'un nombre est toujours positif ou nul : $4 \times 4 = 16$ et $(-4) \times (-4) = 16$.
Un nombre strictement négatif n'a donc **pas** de racine carrée.
:::

:::exemple
• $\sqrt{-100}$ n'existe pas : aucun nombre n'a pour carré $-100$.
• $-\sqrt{100}$ existe : c'est l'opposé de $\sqrt{100}$, donc $-10$.
• $\sqrt{(-3)^2}$ existe : $\sqrt{(-3)^2} = \sqrt{9} = 3$.
:::

:::question $10$ et $-10$ ont le même carré, $100$. Pourquoi écrit-on seulement $\sqrt{100} = 10$ ?
La définition choisit le nombre **positif**.
:::`
      },
      {
        title: '4. Le carré d\'aire 2 : une racine carrée qui n\'est pas entière',
        content: r`Voici les deux feuilles du début. On coupe chacune le long d'une diagonale, puis on assemble les quatre triangles.

` + DECOUPE + r`

C'est un carré : ses côtés sont égaux et ses angles sont droits ($45° + 45°$). Il a une aire de $1 + 1 = 2$ dm². Son côté $c$ est donc le nombre positif tel que $c^2 = 2$. C'est $\sqrt{2}$ dm.

$1^2 = 1$ est trop petit et $2^2 = 4$ est trop grand : $\sqrt{2}$ est entre $1$ et $2$. Ce n'est pas un entier.

:::propriete Propriété admise
Si un entier positif n'est **pas** un carré parfait, sa racine carrée n'est ni un entier, ni un nombre décimal.
:::

:::definition Valeur exacte, valeur arrondie
• La **valeur exacte** n'est pas arrondie. Ici, elle garde le symbole racine carrée, appelé **radical**.
• Une **valeur arrondie** se lit à la calculatrice et s'écrit avec $\approx$.
:::

:::exemple
Un carré a une aire de $60$ cm².
• Valeur exacte du côté : $\sqrt{60}$ cm.
• La calculatrice affiche $7{,}7459\ldots$ : l'arrondi au dixième est $7{,}7$ cm.
:::

:::question A-t-on $\sqrt{60} = 7{,}7$ ?
Non : $7{,}7^2 = 59{,}29$, et non $60$. On écrit $\sqrt{60} \approx 7{,}7$.
:::`
      },
      {
        title: '5. Encadrer et comparer des racines carrées',
        content: r`:::idee
De deux carrés, celui qui a la plus grande aire a aussi le plus grand côté.
:::

:::propriete
Deux nombres positifs sont rangés dans le **même ordre** que leurs carrés, et que leurs racines carrées.
:::

:::exemple Entre quels entiers consécutifs se trouve $\sqrt{60}$ ?
On place $60$ entre deux carrés parfaits consécutifs :
$$\begin{gathered} 49 < 60 < 64 \\ \sqrt{49} < \sqrt{60} < \sqrt{64} \\ 7 < \sqrt{60} < 8 \end{gathered}$$
:::

` + DROITE + r`

Au milieu, il y a $7{,}5$. Or $7{,}5^2 = 56{,}25 < 60$ : $\sqrt{60}$ est plus près de $8$.`
      },
      {
        title: '6. Calculer avec des racines carrées',
        content: r`:::propriete Priorités
• Le trait du radical joue le rôle de **parenthèses** : on calcule d'abord ce qui est dessous.
• $2\sqrt{25}$ signifie $2 \times \sqrt{25}$ : cette multiplication passe avant les additions.
:::

:::exemple
$$\begin{aligned} A &= \sqrt{17^2 - 15^2} + 2\sqrt{25} \\ &= \sqrt{289 - 225} + 2 \times 5 \\ &= \sqrt{64} + 10 \\ &= 8 + 10 = 18 \end{aligned}$$
:::

:::attention Racine d'une somme, somme de racines
Ce sont deux calculs différents :
$$\begin{gathered} \sqrt{25 + 144} = \sqrt{169} = 13 \\ \sqrt{25} + \sqrt{144} = 5 + 12 = 17 \end{gathered}$$
En général, $\sqrt{a + b}$ n'est **pas** égal à $\sqrt{a} + \sqrt{b}$. Avec une soustraction non plus.
:::`
      },
      {
        title: '7. Pour aller plus loin (non exigible en 4e)',
        content: r`:::remarque L'équation $x^2 = a$, étudiée en 3e
Si $a > 0$, il y a deux solutions : $\sqrt{a}$ et $-\sqrt{a}$. Pour $x^2 = 36$, ce sont $6$ et $-6$. Si $a = 0$, la seule solution est $0$. Si $a < 0$, il n'y en a aucune.
:::

:::remarque Produit et quotient
• pour $a \ge 0$ et $b \ge 0$, $\sqrt{a} \times \sqrt{b} = \sqrt{a \times b}$ ;
• pour $a \ge 0$ et $b > 0$, $\dfrac{\sqrt{a}}{\sqrt{b}} = \sqrt{\dfrac{a}{b}}$.
:::

:::exemple
• $\sqrt{4} \times \sqrt{9} = 2 \times 3 = 6$, et $\sqrt{4 \times 9} = \sqrt{36} = 6$.
• $\dfrac{\sqrt{28}}{\sqrt{7}} = \sqrt{4} = 2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Encadrer une racine carrée entre deux entiers consécutifs',
        example: r`Encadrer $\sqrt{75}$ entre deux entiers consécutifs.`,
        steps: [
          r`**Réciter les carrés parfaits.** $\ldots$ ; $49$ ; $64$ ; $81$ ; $\ldots$ On s'arrête dès qu'on dépasse $75$.`,
          r`**Encadrer le nombre.** $64 < 75 < 81$.`,
          r`**Passer aux racines carrées.** L'ordre ne change pas : $\sqrt{64} < \sqrt{75} < \sqrt{81}$.`,
          r`**Conclure.** $8 < \sqrt{75} < 9$.`
        ]
      },
      {
        title: 'Méthode : Encadrer une racine carrée au dixième et l\'arrondir',
        example: r`Encadrer $\sqrt{11}$ au dixième, puis donner son arrondi au dixième.`,
        steps: [
          r`**Encadrer entre deux entiers.** $9 < 11 < 16$, donc $3 < \sqrt{11} < 4$.`,
          r`**Essayer les dixièmes.** $3{,}3^2 = 10{,}89$ est trop petit. $3{,}4^2 = 11{,}56$ est trop grand.`,
          r`**Écrire l'encadrement.** $3{,}3 < \sqrt{11} < 3{,}4$.`,
          r`**Arrondir avec la calculatrice.** Elle affiche $3{,}316\ldots$ Le chiffre des centièmes est $1$, donc $\sqrt{11} \approx 3{,}3$.`
        ]
      },
      {
        title: 'Méthode : Comparer une racine carrée et un autre nombre',
        example: r`Comparer $\sqrt{70}$ et $8{,}5$ sans calculer de racine carrée.`,
        steps: [
          r`**Vérifier les signes.** Les deux nombres sont positifs : ils sont rangés comme leurs carrés.`,
          r`**Calculer les carrés.** $(\sqrt{70})^2 = 70$ et $8{,}5^2 = 72{,}25$.`,
          r`**Conclure.** $70 < 72{,}25$, donc $\sqrt{70} < 8{,}5$.`
        ]
      },
      {
        title: 'Méthode : Passer de l\'aire d\'un carré à son côté, puis à son périmètre',
        example: r`Un carré a une aire de $90$ cm². Calculer son périmètre, arrondi au dixième de centimètre.`,
        steps: [
          r`**Traduire l'aire.** Le côté $c$ est positif et $c^2 = 90$.`,
          r`**Donner la valeur exacte du côté.** $c = \sqrt{90}$ cm.`,
          r`**Écrire le périmètre exact.** $P = 4 \times \sqrt{90}$ cm.`,
          r`**Arrondir à la fin seulement.** La calculatrice affiche $37{,}947\ldots$, donc $P \approx 37{,}9$ cm. Partir du côté arrondi, $9{,}5$ cm, donnerait $38$ cm.`
        ]
      }
    ],
    traps: [
      r`La racine carrée n'est pas la moitié : $\sqrt{16}$ vaut $4$, et non $8$, car $4^2 = 16$.`,
      r`$\sqrt{9 + 16}$ ne vaut pas $3 + 4$ : c'est $\sqrt{25} = 5$.`,
      r`La racine carrée d'un nombre négatif n'existe pas : on n'écrit pas $\sqrt{-4} = -2$, car $(-2)^2 = 4$.`,
      r`$\sqrt{0{,}4}$ ne vaut pas $0{,}2$, car $0{,}2^2 = 0{,}04$. C'est $\sqrt{0{,}04}$ qui vaut $0{,}2$.`,
      r`Sans parenthèses, seul $5$ est au carré : $-5^2 = -25$, alors que $(-5)^2 = 25$.`
    ],
    recap: [
      r`Carrés parfaits : $0$, $1$, $4$, $9$, $16$, $25$, $36$, $49$, $64$, $81$, $100$, $121$, $144$.`,
      r`Pour $a \ge 0$, $\sqrt{a}$ est le nombre **positif ou nul** dont le carré est $a$.`,
      r`Pour encadrer $\sqrt{a}$, on encadre $a$ entre deux carrés parfaits qui se suivent.`,
      r`$\sqrt{60}$ est une valeur exacte ; $7{,}7$ est une valeur arrondie : $\sqrt{60} \approx 7{,}7$.`,
      r`On calcule d'abord sous le radical : $\sqrt{a + b}$ n'est pas $\sqrt{a} + \sqrt{b}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
  if (avant.level) window.MATHS_COURSES['4N4'].level = avant.level;
})();
