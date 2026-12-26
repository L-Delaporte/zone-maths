/**
 * Cours N3 : puissances et notation scientifique. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, ligne, fleche } = window.MathsGenerators.atelierFigures;
  /** 10⁻⁶ dans une figure, où le texte est brut */
  const haut = (n) => String(n).replace(/-/g, '⁻').replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);

  // De 2³ à 2⁻³ : on divise par 2 à chaque pas
  const PAS = fig('Sept cases, de gauche à droite : 2 exposant 3 vaut 8, 2 exposant 2 vaut 4, 2 exposant 1 vaut 2, 2 exposant 0 vaut 1, 2 exposant −1 vaut 1/2, 2 exposant −2 vaut 1/4, 2 exposant −3 vaut 1/8. D\'une case à la suivante, une flèche indique : divisé par 2.',
    [3, 2, 1, 0, -1, -2, -3].map((n, i) => {
      const x = i * 48, c = n > 0 ? C.bleu : n ? C.orange : C.vert;
      return rect(x, 0, 42, 60, { fond: c, f: 0.14, c, w: 1.8 }) + T(x + 21, 24, `2${haut(n)}`, { t: 17, g: 700, c }) + T(x + 21, 48, n < 0 ? `1/${2 ** -n}` : 2 ** n, { t: 16, g: 700 })
        + (i ? ligne([[x - 27, -5], [x - 20, -13], [x - 6, -15], [x + 8, -13]], { c: C.gris, w: 1.6 }) + fleche([x + 8, -13], [x + 15, -4], { c: C.gris, w: 1.6 }) + T(x - 3, -22, '÷ 2', { t: 13, c: C.gris }) : '');
    }).join(''));

  // 0,000 53 : la virgule avance de quatre rangs
  const VIRGULE = fig('Le nombre 0,000 53 écrit chiffre par chiffre. Quatre arcs, numérotés de 1 à 4, font passer la virgule vers la droite, jusqu\'à la place située entre le 5 et le 3. On lit alors 5,3.',
    ['0', '0', '0', '0', '5', '3'].map((d, i) => T(i * 44, 0, d, { t: 28, g: 700, c: i > 3 ? C.bleu : C.gris })).join('')
    + T(22, 2, ',', { t: 30, g: 800, c: C.gris }) + T(198, 2, ',', { t: 30, g: 800, c: C.rouge })
    + [0, 1, 2, 3].map((i) => {
      const x = 22 + 44 * i;
      return ligne([0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => [x + 2 + 40 * k / 8, 12 + 16 * Math.sin(Math.PI * k / 8)]), { c: C.rouge, w: 2 }) + T(x + 22, 46, i + 1, { t: 14, c: C.rouge });
    }).join(''));

  // Échelle des longueurs : une graduation, un facteur 10 ; chaque objet à son ordre de grandeur
  const OBJETS = { 11: 'distance Terre-Soleil', 9: 'diamètre du Soleil', 8: 'distance Terre-Lune', 7: 'diamètre de la Terre', 6: 'France, du nord au sud', 4: 'hauteur de l\'Everest', 2: 'terrain de football', 0: 'taille d\'un enfant', [-2]: 'largeur d\'un doigt', [-3]: 'tête d\'épingle', [-4]: 'épaisseur d\'un cheveu', [-5]: 'globule rouge', [-6]: 'bactérie', [-7]: 'virus', [-10]: 'atome' };
  const UNITES = { 9: '1 Gm', 6: '1 Mm', 3: '1 km', 0: '1 m', [-3]: '1 mm', [-6]: '1 µm', [-9]: '1 nm' };
  const rangs = [...Array(22).keys()].map((i) => 11 - i), Y = (e) => (11 - e) * 18;
  const ECHELLE = fig(`Échelle verticale des longueurs en mètres, graduée de 10 exposant −10, en bas, à 10 exposant 11, en haut. On multiplie par 10 à chaque graduation. ${rangs.filter((e) => OBJETS[e] !== undefined).map((e) => `10 exposant ${e} : ${OBJETS[e]}`).join(' ; ')}. Les unités sont repérées toutes les trois graduations : nanomètre, micromètre, millimètre, mètre, kilomètre, mégamètre, gigamètre.`,
    [9, 3, -3].map((e) => rect(54, Y(e), 88, 54, { fond: C.bleu, f: 0.12, c: 'none', w: 0 })).join('')
    + L(62, Y(11) - 8, 62, Y(-10) + 8, { w: 2.4 })
    + rangs.map((e) => L(56, Y(e), 68, Y(e), { w: UNITES[e] ? 2.6 : 1.5 }) + T(50, Y(e) + 5, `10${haut(e)}`, { a: 'end', t: 15, g: UNITES[e] ? 700 : 500 })
      + (UNITES[e] ? T(76, Y(e) + 5, UNITES[e], { a: 'start', t: 14, g: 700, c: C.bleu }) : '')
      + (OBJETS[e] === undefined ? '' : L(126, Y(e), 144, Y(e), { c: C.gris, w: 1.2 }) + T(150, Y(e) + 5, OBJETS[e], { a: 'start', t: 14, g: 500 }))).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['N3'] || {};
  window.MATHS_COURSES['N3'] = {
    title: 'N3 : Puissances et Notation scientifique',
    domain: 'Nombres et Calculs',
    intro: r`En une seconde, la lumière parcourt environ $300\,000\,000$ m. Un atome mesure environ $0{,}000\,000\,000\,1$ m.

**La question du chapitre :** comment écrire, comparer et calculer avec des nombres immenses ou minuscules, sans se perdre dans les zéros ?`,
    prerequis: [
      { id: '4N3', pour: 'puissances d\'exposant positif, puissances de 10' },
      { id: '4N1', pour: 'trouver le signe d\'un produit' },
      { id: '4N2', pour: 'inverse d\'un nombre, simplifier une fraction' }
    ],
    objectives: [
      'Calculer une puissance d\'exposant positif, nul ou négatif.',
      'Écrire un produit ou un quotient comme une seule puissance.',
      'Donner une écriture scientifique, s\'en servir pour comparer et calculer.',
      'Utiliser les préfixes, de nano à giga.',
      'Contrôler un résultat avec un ordre de grandeur.'
    ],
    keyPoints: [
      {
        title: '1. Une puissance est un produit',
        content: r`:::definition
Pour un entier $n \geq 2$, $a^n$ est le **produit de $n$ facteurs égaux à $a$**. Le nombre $n$ est l'**exposant**. On convient que $a^1 = a$.
:::

:::exemple
• $2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$, et non $2 \times 5$.
• $(-6)^2 = (-6) \times (-6) = 36$ : l'exposant porte sur $-6$.
• $-6^2 = -(6 \times 6) = -36$ : sans parenthèses, l'exposant ne porte que sur $6$.
:::

:::propriete Signe et priorité
• Si $a$ est négatif, $a^n$ est positif quand $n$ est pair, négatif quand $n$ est impair.
• Une puissance se calcule **avant** une multiplication ou une addition.
:::

:::question $5 \times 2^3$ est-il égal à $10^3$ ?
Non : $5 \times 2^3 = 5 \times 8 = 40$, alors que $10^3 = 1\,000$.
:::`
      },
      {
        title: '2. Exposant nul, exposant négatif',
        content: r`:::idee
De $2^3$ à $2^2$, puis de $2^2$ à $2^1$, on divise par $2$. Et si on continue ?
:::

` + PAS + r`

On trouve $2^0 = 1$. Plus loin, $2^{-3} = \dfrac{1}{8}$ est l'inverse de $2^3 = 8$.

:::definition
Pour un nombre $a$ **non nul** et un entier positif $n$ :
$$a^0 = 1 \qquad a^{-n} = \frac{1}{a^n}$$
:::

:::exemple
• $7^{-2} = \dfrac{1}{7^2} = \dfrac{1}{49}$
• $5^{-1} = \dfrac{1}{5} = 0{,}2$ : c'est l'inverse de $5$.
:::

:::question $10^{-5}$ est-il un nombre négatif ?
Non : $10^{-5} = \dfrac{1}{10^5} = 0{,}000\,01$ est **positif**. Le signe $-$ de l'exposant annonce un inverse.
:::`
      },
      {
        title: '3. Produits et quotients : compter les facteurs',
        content: r`Pas de formule à apprendre : on écrit les facteurs, puis on les compte.

:::exemple
• $4^2 \times 4^3 = {(4 \times 4)} \times {(4 \times 4 \times 4)} = 4^5$ : $2 + 3$ facteurs.
• $\dfrac{6^5}{6^3} = \dfrac{6 \times 6 \times 6 \times 6 \times 6}{6 \times 6 \times 6} = 6^2$ : on en simplifie $3$, il en reste $2$.
• $(8^2)^3 = 8^2 \times 8^2 \times 8^2 = 8^6$ : $3$ groupes de $2$ facteurs.
• $4^2 \times 25^2 = {(4 \times 25)} \times {(4 \times 25)} = 100^2$ : $2$ paires.
:::

:::methode Avec un exposant négatif
On fait apparaître un inverse, puis on compte :
$$10^3 \times 10^{-7} = \frac{10^3}{10^7} = \frac{1}{10^4} = 10^{-4}$$
Diviser par $10^{-2}$, c'est multiplier par son inverse, $10^2$ : $\dfrac{10^4}{10^{-2}} = 10^4 \times 10^2 = 10^6$.
:::

:::question $2^3 + 2^4$ est-il égal à $2^7$ ?
Non : $2^3 + 2^4 = 8 + 16 = 24$, et $2^7 = 128$. On compte les facteurs d'un **produit**, pas d'une somme.
:::

:::remarque Pour aller plus loin
Au lycée, pour $a \neq 0$, $m$ et $n$ entiers : $a^m \times a^n = a^{m+n}$, $\dfrac{a^m}{a^n} = a^{m-n}$ et $(a^m)^n = a^{m \times n}$.
:::`
      },
      {
        title: '4. Les puissances de 10 décalent la virgule',
        content: r`:::propriete Pour un entier $n \geq 1$
• $10^n$ s'écrit $1$ suivi de $n$ zéros : $10^4 = 10\,000$.
• $10^{-n}$ s'écrit avec $n$ zéros en tout avant le $1$ : $10^{-4} = 0{,}000\,1$.
• Multiplier par $10^n$ décale la virgule de $n$ rangs vers la **droite**.
• Multiplier par $10^{-n}$, c'est diviser par $10^n$ : $n$ rangs vers la **gauche**.
:::

:::exemple
$6{,}04 \times 10^3 = 6\,040$ et $6{,}04 \times 10^{-2} = 0{,}060\,4$.
:::

Deux puissances de $10$ égales ont le même exposant : si $10^x = 10^6$, alors $x = 6$.`
      },
      {
        title: '5. L\'écriture scientifique',
        content: r`:::idee
$53 \times 10^{-5}$ et $0{,}53 \times 10^{-3}$ sont égaux. Pour comparer, on choisit une forme unique.
:::

:::definition
L'**écriture scientifique** (ou notation scientifique) d'un nombre décimal non nul est $a \times 10^n$, où $n$ est un entier relatif et où $a$ a **un seul chiffre avant la virgule, différent de $0$**. Pour un nombre positif, $1 \leq a < 10$.
:::

Pour $0{,}000\,53$, la virgule avance de $4$ rangs :

` + VIRGULE + r`

On a multiplié par $10^4$. On compense avec $10^{-4}$, donc $0{,}000\,53 = 5{,}3 \times 10^{-4}$.

:::exemple
• $68\,500 = 6{,}85 \times 10^4$
• $-0{,}029 = -2{,}9 \times 10^{-2}$ : le signe ne change pas.
• $25 \times 10^6 = 2{,}5 \times 10 \times 10^6 = 2{,}5 \times 10^7$
:::

:::methode Comparer deux nombres positifs
En écriture scientifique, on compare d'abord les **exposants** : $9{,}1 \times 10^4 < 1{,}2 \times 10^5$ car $4 < 5$.
S'ils sont égaux, on compare les facteurs.
:::

:::question $8 \times 10^{-5}$ est-il plus grand que $3 \times 10^{-4}$ ?
Non, car $-5 < -4$. On vérifie : $0{,}000\,08 < 0{,}000\,3$.
:::`
      },
      {
        title: '6. Les préfixes des unités',
        content: r`| Préfixe | Symbole | Signifie |
|---|---|---|
| téra (complément) | T | $10^{12}$ (mille milliards) |
| giga | G | $10^9$ (milliard) |
| méga | M | $10^6$ (million) |
| kilo | k | $10^3$ (mille) |
| milli | m | $10^{-3}$ (millième) |
| micro | µ | $10^{-6}$ (millionième) |
| nano | n | $10^{-9}$ (milliardième) |

:::exemple
$30$ µm $= 30 \times 10^{-6}$ m $= 3 \times 10 \times 10^{-6}$ m $= 3 \times 10^{-5}$ m.
:::

Chaque graduation multiplie par $10$. Les objets sont placés à peu près :

` + ECHELLE + r`

:::question Combien de terrains de football, bout à bout, du nord au sud de la France ?
Quatre graduations d'écart : environ $10^4 = 10\,000$ terrains, et non $40$.
:::`
      },
      {
        title: '7. L\'ordre de grandeur',
        content: r`:::definition
Un **ordre de grandeur** d'un nombre est une valeur simple, proche de ce nombre. Il sert à estimer ou à contrôler un calcul.
:::

:::methode Sous la forme d'une puissance de 10
On part de l'écriture scientifique $a \times 10^n$ d'un nombre positif.
• Si $a < 5$, l'ordre de grandeur est $10^n$.
• Si $a \geq 5$, c'est $10^{n+1}$.
:::

:::exemple
• Distance Terre-Lune : environ $3{,}8 \times 10^8$ m. Comme $3{,}8 < 5$, elle est de l'ordre de $10^8$ m.
• Rayon de la Terre : environ $6{,}4 \times 10^6$ m. Comme $6{,}4 \geq 5$, il est de l'ordre de $10^7$ m.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Donner une écriture scientifique',
        example: r`Donner l'écriture scientifique de $A = 90\,700\,000$, $B = 0{,}000\,006\,2$ et $C = 340 \times 10^{-7}$.`,
        steps: [
          r`**Placer la virgule après le premier chiffre non nul.** On lit $9{,}07$ ; $6{,}2$ ; $3{,}4$.`,
          r`**Compter les rangs.** $7$ vers la gauche : $A = 9{,}07 \times 10^7$. $6$ vers la droite : $B = 6{,}2 \times 10^{-6}$.`,
          r`**Regrouper les puissances de 10.** $340 = 3{,}4 \times 10^2$, donc $C = {3{,}4 \times 10^2 \times 10^{-7}} = 3{,}4 \times 10^{-5}$.`,
          r`**Contrôler l'exposant.** Positif pour $A$, plus grand que $10$. Négatif pour $B$ et $C$, plus petits que $1$.`
        ]
      },
      {
        title: 'Méthode : Simplifier en comptant les facteurs',
        example: r`Écrire sous la forme d'une seule puissance $A = \dfrac{(3^2)^3 \times 3^{-8}}{3^{-4}}$.`,
        steps: [
          r`**Écrire la puissance de puissance comme un produit.** $(3^2)^3 = 3^2 \times 3^2 \times 3^2 = 3^6$.`,
          r`**Remplacer les exposants négatifs par des inverses.** $3^{-8} = \dfrac{1}{3^8}$ et $\dfrac{1}{3^{-4}} = 3^4$, donc $A = \dfrac{3^6 \times 3^4}{3^8}$.`,
          r`**Compter les facteurs, puis simplifier.** $6 + 4 = 10$ facteurs en haut et $8$ en bas : il en reste $2$ en haut. $A = 3^2 = 9$.`
        ]
      },
      {
        title: 'Méthode : Calculer un quotient avec des puissances de 10',
        example: r`Calculer $C = \dfrac{6 \times 10^{-3} \times 8 \times 10^{9}}{4 \times 10^{4}}$ en écriture scientifique.`,
        steps: [
          r`**Séparer les nombres et les puissances de 10.** $C = \dfrac{6 \times 8}{4} \times \dfrac{10^{-3} \times 10^9}{10^4}$.`,
          r`**Calculer avec les nombres.** $\dfrac{6 \times 8}{4} = 12$.`,
          r`**Calculer avec les puissances de 10.** $10^{-3} \times 10^9 = \dfrac{10^9}{10^3} = 10^6$, puis $\dfrac{10^6}{10^4} = 10^2$.`,
          r`**Revenir à l'écriture scientifique.** $C = 12 \times 10^2 = 1{,}2 \times 10 \times 10^2 = {1{,}2 \times 10^3}$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux longueurs avec des préfixes',
        example: r`Un cheveu est large de $60$ µm et une molécule d'ADN de $2$ nm. Combien de fois le cheveu est-il plus large ?`,
        steps: [
          r`**Convertir dans la même unité.** $60$ µm $= 60 \times 10^{-6}$ m et $2$ nm $= 2 \times 10^{-9}$ m.`,
          r`**Diviser la plus grande par la plus petite.** $\dfrac{60 \times 10^{-6}}{2 \times 10^{-9}} = \dfrac{60}{2} \times \dfrac{10^9}{10^6} = 30 \times 10^3 = 3 \times 10^4$.`,
          r`**Conclure.** Le cheveu est environ $30\,000$ fois plus large.`
        ]
      },
      {
        title: 'Méthode : Contrôler un résultat avec un ordre de grandeur',
        example: r`Un élève écrit $0{,}003\,8 \times 52\,000 = 1\,976$. Est-ce possible ?`,
        steps: [
          r`**Remplacer chaque nombre par une valeur simple.** $0{,}003\,8 \approx 4 \times 10^{-3}$ et $52\,000 \approx 5 \times 10^4$.`,
          r`**Calculer de tête.** $4 \times 5 = 20$ et $10^{-3} \times 10^4 = 10$ : on attend environ $200$.`,
          r`**Comparer.** $1\,976$ est dix fois trop grand : la virgule est mal placée. Le résultat est $197{,}6$.`
        ]
      }
    ],
    traps: [
      r`$10^{-4}$ n'est pas négatif : c'est l'inverse de $10^4$, soit $0{,}000\,1$.`,
      r`On n'ajoute pas les exposants d'une somme : $10^3 + 10^3 = 2 \times 10^3$, et non $10^6$.`,
      r`$25 \times 10^4$ n'est pas une écriture scientifique. On divise $25$ par $10$, donc l'exposant **augmente** de $1$ : $2{,}5 \times 10^5$.`,
      r`$6^3 \times 6^2$ contient $3 + 2$ facteurs : c'est $6^5$. Mais $(6^3)^2$ en contient $3 + 3$ : c'est $6^6$.`
    ],
    recap: [
      r`$a^n$ est le **produit** de $n$ facteurs égaux à $a$.`,
      r`Si $a \neq 0$, $a^0 = 1$ et $a^{-n} = \dfrac{1}{a^n}$ : c'est un **inverse**.`,
      r`Produit, quotient : on **compte** les facteurs. Somme : on calcule chaque puissance.`,
      r`**Écriture scientifique** : $a \times 10^n$, un seul chiffre avant la virgule, différent de $0$.`,
      r`**Comparer** deux nombres positifs : écriture scientifique, puis exposants, puis facteurs.`,
      r`**Préfixes** : k, M, G pour $10^3$, $10^6$, $10^9$ ; m, µ, n pour $10^{-3}$, $10^{-6}$, $10^{-9}$.`,
      r`**Ordre de grandeur** de $a \times 10^n$ : $10^n$ si $a < 5$, sinon $10^{n+1}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
