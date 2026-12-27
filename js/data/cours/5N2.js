/**
 * Cours 5N2 : nombres relatifs (repérage, comparaison, additions et soustractions). Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, fleche, point, repere } = window.MathsGenerators.atelierFigures;
  const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  /** Droite horizontale graduée de 1 en 1, d'unité u pixels */
  const axe = (a, b, u, ecrits) => fleche([(a - 0.6) * u, 0], [(b + 0.8) * u, 0])
    + suite(a, b).map((v) => L(v * u, -6, v * u, 6, { w: v ? 1.4 : 2.6 }) + (!ecrits || ecrits.includes(v) ? T(v * u, 24, v, { t: 14 }) : '')).join('');

  const OPPOSES = fig('Droite graduée de −4 à 4. Le point A a pour abscisse −2,5 et le point B a pour abscisse 2,5. Deux flèches de même longueur partent de 0, l\'une vers A, l\'autre vers B : elles mesurent 2,5.',
    axe(-4, 4, 34) + point([-85, 0], C.rouge) + point([85, 0], C.bleu) + T(-85, -12, 'A', { c: C.rouge }) + T(85, -12, 'B', { c: C.bleu })
    + fleche([-2, -32], [-85, -32], { c: C.rouge }) + fleche([2, -32], [85, -32], { c: C.bleu }) + T(-42, -40, '2,5', { c: C.rouge }) + T(42, -40, '2,5', { c: C.bleu }));

  const PLAN = repere({ x: [-4, 4], y: [-3, 3], l: 270, points: [[3, 2, 'A'], [-3, 1, 'B'], [1, -2, 'D']] });

  const Y = (v) => -v * 11;
  const THERMO = fig('Thermomètre vertical gradué de −10 à 5. Trois températures sont repérées : 3 en haut, −2 plus bas, −8 tout en bas.',
    L(0, Y(-11), 0, Y(6), { w: 2 }) + suite(-10, 5).map((v) => L(v % 5 ? -4 : -8, Y(v), v % 5 ? 4 : 8, Y(v), { w: v ? 1.3 : 2.4 }) + (v % 5 ? '' : T(-14, Y(v) + 5, v, { t: 14, a: 'end' }))).join('')
    + [[3, C.rouge, '3 °C'], [-2, C.bleu, '−2 °C'], [-8, C.bleu, '−8 °C : le plus froid']].map(([v, c, t]) => point([0, Y(v)], c) + T(16, Y(v) + 5, t, { t: 14, a: 'start', c })).join(''));

  const SAUT = fig('Droite graduée de −6 à 4. Une flèche part de −5 et avance de 8 vers la droite : elle arrive à 3.',
    axe(-6, 4, 27, [-5, 0, 3]) + point([-135, 0], C.bleu) + point([81, 0], C.bleu) + fleche([-135, -22], [81, -22], { c: C.bleu }) + T(-27, -31, '+8', { c: C.bleu, t: 15 }));

  const ECART = fig('Droite graduée de −4 à 7. Le point A est à −3, le point B à 6. De A à 0, il y a 3 unités. De 0 à B, il y a 6 unités.',
    axe(-4, 7, 25, [-3, 0, 6]) + point([-75, 0], C.rouge) + point([150, 0], C.bleu) + T(-75, -40, 'A', { c: C.rouge }) + T(150, -40, 'B', { c: C.bleu })
    + L(-75, -20, -2, -20, { c: C.rouge, w: 4 }) + L(2, -20, 150, -20, { c: C.bleu, w: 4 }) + T(-38, -28, '3', { c: C.rouge }) + T(76, -28, '6', { c: C.bleu }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5N2'] || {};
  window.MATHS_COURSES['5N2'] = {
    title: '5N2 : Nombres relatifs : repérage, comparaison et calculs',
    domain: 'Nombres et Calculs',
    intro: r`L'ascenseur d'un immeuble est au 3ᵉ étage. Il descend de $5$ étages. Où arrive-t-il ? Au deuxième sous-sol, noté $-2$. On vient de calculer $3 - 5$.

**La question du chapitre :** comment ranger, ajouter et soustraire des nombres quand certains sont plus petits que zéro ?`,
    prerequis: [
      { id: '6N2', pour: 'comparer des nombres décimaux' },
      { id: '6N3', pour: 'additionner et soustraire des nombres décimaux' },
      { id: '5N1', pour: 'calculer d\'abord ce qui est entre parenthèses' }
    ],
    objectives: [
      'Connaître les mots : relatif, positif, négatif, opposé, distance à zéro.',
      'Lire une abscisse, ou les coordonnées d\'un point.',
      'Comparer et ranger des nombres relatifs.',
      'Additionner et soustraire des nombres relatifs.',
      'Calculer une expression qui a plusieurs termes.',
      'Résoudre des problèmes.'
    ],
    keyPoints: [
      {
        title: '1. Des nombres plus petits que zéro',
        content: r`:::definition Nombre relatif
Un **nombre relatif** est formé d'un **signe**, $+$ ou $-$, et d'une **distance à zéro**, aussi appelée **valeur absolue**.
:::

:::exemple
• $-4{,}5$ est négatif. Sa distance à zéro est $4{,}5$.
• $+3$ est positif. Sa distance à zéro est $3$. On écrit souvent $3$.
:::

:::definition Le cas de zéro
Le nombre $0$ est à la fois positif et négatif. **Strictement positif** veut dire positif et différent de $0$. **Strictement négatif** veut dire négatif et différent de $0$.
:::

:::question Une altitude de $-30$ m, est-ce une distance négative ?
Non. On est à $30$ m du niveau de la mer, et le signe $-$ dit qu'on est **en dessous**.
:::`
      },
      {
        title: '2. La droite graduée et l\'opposé',
        content: r`Un point d'une droite graduée est repéré par un nombre relatif, son **abscisse**. Les négatifs sont à gauche de $0$.

` + OPPOSES + r`

$A$ et $B$ sont à la même distance de $0$, de part et d'autre : leurs abscisses, $-2{,}5$ et $2{,}5$, sont **opposées**.

:::definition Opposé
Deux nombres sont **opposés** si leur somme est égale à $0$. Ils ont la même distance à zéro et des signes contraires. $0$ est son propre opposé.
:::

L'opposé d'un nombre $a$ se note $-a$.

:::exemple
L'opposé de $8$ est $-8$, car $8 + (-8) = 0$. L'opposé de $-1{,}2$ est $1{,}2$ : on écrit $-(-1{,}2) = 1{,}2$.
:::

:::question Le nombre $-a$ est-il toujours négatif ?
Non. Si $a = -9$, l'opposé de $a$ est $9$ : dans ce cas, $-a$ est positif.
:::`
      },
      {
        title: '3. Repérer un point dans le plan',
        content: r`Un **repère** a deux axes gradués perpendiculaires, qui se coupent à l'**origine**. Un point y est repéré par deux nombres, ses **coordonnées** (voir le chapitre 5G1).

` + PLAN + r`

:::methode Lire des coordonnées
On lit d'abord l'**abscisse**, sur l'axe horizontal, puis l'**ordonnée**, sur l'axe vertical. À gauche de l'origine, l'abscisse est négative. En dessous, l'ordonnée est négative.
:::

:::exemple Sur la figure
On lit $A(3 ; 2)$, $B(-3 ; 1)$ et $D(1 ; -2)$.
:::`
      },
      {
        title: '4. Comparer deux nombres relatifs',
        content: r`:::idee
Sur un thermomètre, plus on descend, plus la température est petite. Sur une droite graduée, le plus petit est **à gauche**.
:::

` + THERMO + r`

$-8$ est plus bas que $-2$, donc $-8 < -2$. Pourtant, $8 > 2$ : avec les nombres négatifs, l'ordre s'inverse.

:::propriete
• Un nombre strictement négatif est plus petit que tout nombre strictement positif.
• De deux nombres négatifs, le **plus petit** est le **plus loin de zéro**.
:::

:::exemple
$-20 < 0{,}5$, et $-6{,}4 < -6{,}1$, car $6{,}4 > 6{,}1$.
:::

:::question Entre $-3{,}5$ et $-3{,}15$, lequel est le plus grand ?
C'est $-3{,}15$. Comme $3{,}15 < 3{,}50$, il est plus proche de zéro.
:::`
      },
      {
        title: '5. Additionner deux nombres relatifs',
        content: r`:::idee
Ajouter un nombre positif, c'est **avancer** vers la droite. Ajouter un nombre négatif, c'est **reculer** vers la gauche.
:::

` + SAUT + r`

On part de $-5$ et on avance de $8$ : $(-5) + 8 = 3$. Les $5$ premiers pas ramènent à $0$. Il en reste $8 - 5 = 3$.

:::propriete Règle d'addition
• **Même signe** : on additionne les distances à zéro et on garde ce signe.
• **Signes contraires** : on soustrait les distances à zéro et on prend le signe du nombre le **plus loin de zéro**.
:::

:::exemple
• $(-6) + (-3) = -9$ : deux pertes s'ajoutent.
• $(-10) + 4 = -6$ : la perte l'emporte.
• $(-2{,}5) + 7 = 4{,}5$ : le gain l'emporte.
:::

:::demonstration Pourquoi soustraire les distances à zéro ?
Sur un exemple : on fait apparaître deux nombres opposés, dont la somme est $0$.
$$\begin{aligned} (-10) + 4 &= (-6) + (-4) + 4 \\ &= (-6) + 0 = -6 \end{aligned}$$
:::`
      },
      {
        title: '6. Soustraire un nombre relatif',
        content: r`:::propriete Règle de soustraction
Soustraire un nombre, c'est **ajouter son opposé** :
$$a - b = a + (-b)$$
:::

:::exemple
• $2 - 9 = 2 + (-9) = -7$
• $(-4) - 3 = (-4) + (-3) = -7$
• $1 - (-6) = 1 + 6 = 7$
:::

Enlever une perte, c'est gagner : un joueur a $1$ point, on annule sa pénalité de $6$ points, il a alors $7$ points.

:::demonstration Pourquoi ajouter l'opposé ?
Sur un exemple : calculer $1 - (-6)$, c'est chercher le nombre qui, ajouté à $-6$, donne $1$. Le nombre $1 + 6$ convient, car $(-6) + 1 + 6 = 1$.
:::

:::question Une soustraction donne-t-elle toujours un résultat plus petit ?
Non : $1 - (-6) = 7$. Soustraire un nombre strictement négatif **augmente** le résultat.
:::`
      },
      {
        title: '7. Plusieurs termes, avec ou sans parenthèses',
        content: r`On n'écrit jamais deux signes à la suite : $4 - (-6)$, et non $4 - -6$. Pour enlever ces parenthèses, on remplace les deux signes par un seul.

| Écriture | Devient | Exemple |
|---|---|---|
| $+\,(+a)$ | $+\,a$ | $4 + (+6) = 4 + 6$ |
| $+\,(-a)$ | $-\,a$ | $4 + (-6) = 4 - 6$ |
| $-\,(+a)$ | $-\,a$ | $4 - (+6) = 4 - 6$ |
| $-\,(-a)$ | $+\,a$ | $4 - (-6) = 4 + 6$ |

:::attention Des parenthèses indispensables
Les parenthèses et les crochets se calculent en premier. Sans eux, le résultat peut changer :
$$\begin{gathered} 9 - (2 - 6) = 9 - (-4) = 13 \\ 9 - 2 - 6 = 1 \end{gathered}$$
:::

:::remarque Les trois sens du signe $-$
Un nombre négatif ($-7$), l'opposé d'un nombre ($-a$), ou une soustraction ($5 - 8$).
:::`
      },
      {
        title: '8. Distance, écart et variation',
        content: r`Quelle est la **distance** entre les points $A$ et $B$ ?

` + ECART + r`

De $A$ à $B$, il y a $3$ unités jusqu'à zéro, puis $6$ : $AB = 9$. Par le calcul : $6 - (-3) = 6 + 3 = 9$.

:::propriete
• **Distance** ou écart : le plus grand $-$ le plus petit. Le résultat est positif.
• **Variation** : arrivée $-$ départ. Elle est négative pour une baisse.
:::

:::exemple
Un sous-marin passe de l'altitude $-40$ m à $-65$ m. Variation : $-65 - (-40) = -65 + 40 = -25$. Il est descendu de $25$ m.
:::

:::question L'écart entre $-5$ et $-2$ est-il $7$ ou $3$ ?
C'est $3$, car $-2 - (-5) = 3$. Les deux nombres sont du **même côté** de zéro : on n'additionne pas leurs distances à zéro.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Lire une abscisse sur une droite graduée',
        example: r`Entre $0$ et $6$, il y a $3$ intervalles. Le point $M$ est $4$ graduations à gauche de $0$. Quelle est son abscisse ?`,
        steps: [
          r`**Trouver la valeur d'une graduation.** $6 \div 3 = 2$.`,
          r`**Compter à partir de zéro.** $4 \times 2 = 8$.`,
          r`**Choisir le signe.** $M$ est à gauche de $0$ : son abscisse est $-8$.`
        ]
      },
      {
        title: 'Méthode : Ranger des nombres relatifs',
        example: r`Ranger dans l'ordre croissant : $4$ ; $-3{,}5$ ; $-9$ ; $0$ ; $-3{,}05$.`,
        steps: [
          r`**Ranger les négatifs.** Le plus loin de zéro est le plus petit. Comme $9 > 3{,}5 > 3{,}05$, on a $-9 < -3{,}5 < -3{,}05$.`,
          r`**Ajouter les autres, et conclure.** $-9 < -3{,}5 < -3{,}05 < 0 < 4$.`
        ]
      },
      {
        title: 'Méthode : Transformer une soustraction en addition',
        example: r`Calculer $B = -7 - (-16)$.`,
        steps: [
          r`**Ajouter l'opposé de $-16$.** $B = -7 + 16$. Le premier nombre ne change pas.`,
          r`**Calculer la somme.** Signes contraires : $16 - 7 = 9$, donc $B = 9$.`,
          r`**Contrôler.** $9 + (-16) = -7$ : on retrouve le nombre de départ.`
        ]
      },
      {
        title: 'Méthode : Calculer une suite d\'additions et de soustractions',
        example: r`Calculer $C = 6 - (+13) + 5 - (-2) - 8$.`,
        steps: [
          r`**Simplifier l'écriture.** $C = 6 - 13 + 5 + 2 - 8$.`,
          r`**Regrouper.** Termes positifs : $6 + 5 + 2 = 13$. Termes négatifs : $-13 - 8 = -21$.`,
          r`**Conclure.** $C = 13 - 21 = -8$.`
        ]
      },
      {
        title: 'Méthode : Calculer un écart de températures',
        example: r`Il fait $-3$ °C à 6 h et $8$ °C à 14 h. De combien de degrés la température a-t-elle augmenté ?`,
        steps: [
          r`**Calculer arrivée moins départ.** $8 - (-3) = 8 + 3 = 11$.`,
          r`**Contrôler et conclure.** $3$ degrés jusqu'à $0$, puis $8$ : la température a augmenté de $11$ degrés.`
        ]
      },
      {
        title: 'Méthode : Trouver un nombre manquant',
        example: r`Trouver $x$ tel que $(-6) + x = -10$, puis $y$ tel que $4 - y = 7$.`,
        steps: [
          r`**Pour une somme, soustraire le terme connu.** $x = -10 - (-6) = -10 + 6 = -4$.`,
          r`**Pour une différence, chercher ce qu'on a enlevé.** $y = 4 - 7 = -3$.`,
          r`**Vérifier.** $(-6) + (-4) = -10$ et $4 - (-3) = 7$.`
        ]
      }
    ],
    traps: [
      r`$-15$ n'est pas plus grand que $-6$ : il est plus loin de zéro, donc $-15 < -6$.`,
      r`$-3 + 5$ ne vaut pas $-8$ : les signes sont contraires, on soustrait. $-3 + 5 = 2$.`,
      r`$-3 - 5$ ne vaut pas $2$ : on part de $-3$ et on recule encore. $-3 - 5 = -8$.`,
      r`$7 - (-2)$ ne vaut pas $5$ : soustraire $-2$, c'est ajouter $2$. $7 - (-2) = 9$.`
    ],
    recap: [
      r`Deux nombres **opposés** ont une somme égale à $0$.`,
      r`De deux nombres négatifs, le plus petit est le **plus loin de zéro**.`,
      r`**Même signe** : on additionne les distances à zéro, on garde le signe.`,
      r`**Signes contraires** : on soustrait les distances, on prend le signe du plus loin de zéro.`,
      r`**Soustraire** un nombre, c'est ajouter son opposé.`,
      r`**Coordonnées** : l'abscisse d'abord, l'ordonnée ensuite.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
