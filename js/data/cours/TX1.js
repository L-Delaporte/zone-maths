/**
 * Cours TX1 : nombres complexes, forme algébrique et équations du second degré. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, L, T, repere, fig, fleche, cercle } = window.MathsGenerators.atelierFigures;

  // Un nombre complexe, son conjugué et son module
  const PLAN = repere({
    x: [-1, 5], y: [-3, 3], l: 270, pasX: 1, pasY: 1, norme: true, points: [[4, 2, 'M', C.bleu], [4, -2, 'N', C.rouge]],
    plus: ({ X, Y }) => L(X(0), Y(0), X(4), Y(2), { c: C.bleu, w: 2.4 }) + L(X(4), Y(2), X(4), Y(-2), { c: C.gris, w: 1.5, d: '5 4' }),
    dit: 'Plan complexe. Le point M(4 ; 2) est relié à l\'origine O par un segment. Le point N(4 ; −2) est son symétrique par rapport à l\'axe des abscisses. Le segment [MN] est en pointillés.'
  });

  // Affixe d'un vecteur, distance
  const VECTEUR = repere({
    x: [-3, 4], y: [-1, 5], l: 280, pasX: 1, pasY: 1, norme: true, points: [[-2, 1, 'A', C.bleu], [2, 4, 'B', C.bleu]], vecteurs: [[[-2, 1], [2, 4], '', C.bleu]],
    plus: ({ X, Y }) => L(X(-2), Y(1), X(2), Y(1), { c: C.orange, w: 2, d: '5 4' }) + L(X(2), Y(1), X(2), Y(4), { c: C.vert, w: 2, d: '5 4' }),
    dit: 'Plan complexe. Une flèche va du point A(−2 ; 1) au point B(2 ; 4). En pointillés, le déplacement : 4 unités vers la droite, puis 3 unités vers le haut.'
  });

  // Puissances de i : on tourne d'un quart de tour à chaque multiplication par i
  const c = 110, R = 62, arc = (k) => { const P = (t) => [c + (R + 0) * Math.cos(t), c - (R + 0) * Math.sin(t)], a = k * Math.PI / 2; return fleche(P(a + 0.62), P(a + 0.95), { c: C.orange, w: 2 }); };
  const CYCLE = fig('Cercle de centre O et de rayon 1. On y lit, en tournant dans le sens inverse des aiguilles d\'une montre : 1 à droite, i en haut, −1 à gauche, −i en bas. Quatre flèches indiquent le sens de rotation.',
    L(c - 88, c, c + 88, c, { c: C.gris, w: 1.2 }) + L(c, c - 88, c, c + 88, { c: C.gris, w: 1.2 }) + cercle(c, c, R, { c: C.gris, w: 1.5 }) + [0, 1, 2, 3].map(arc).join('')
    + [[c + R, c], [c, c - R], [c - R, c], [c, c + R]].map(([x, y]) => cercle(x, y, 5, { fond: C.bleu, f: 1, c: C.bleu })).join('')
    + T(c + R + 42, c - 9, 'i⁰ = 1', { c: C.bleu, t: 15 }) + T(c + 34, c - R - 10, 'i¹ = i', { c: C.bleu, t: 15 }) + T(c - R - 40, c - 9, 'i² = −1', { c: C.bleu, t: 15 }) + T(c + 40, c + R + 18, 'i³ = −i', { c: C.bleu, t: 15 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TX1'] || {};
  window.MATHS_COURSES['TX1'] = {
    title: 'TX1 : Nombres complexes : forme algébrique et équations du second degré',
    domain: 'Mathématiques Expertes',
    intro: r`L'équation $x^2 + 1 = 0$ n'a aucune solution réelle. Au XVIe siècle, des mathématiciens calculent pourtant avec un nombre « impossible », de carré $-1$.

**La question du chapitre :** comment calculer avec un nombre dont le carré vaut $-1$, et quelles équations permet-il de résoudre ?`,
    prerequis: [
      { id: '1A1', pour: 'calculer un discriminant, factoriser un trinôme' },
      { id: '2G2', pour: 'égalité de vecteurs, coordonnées et norme' },
      { id: 'TA1', pour: 'rédiger un raisonnement par récurrence' },
      { id: 'TS3', pour: 'coefficients binomiaux et triangle de Pascal' }
    ],
    objectives: [
      'Calculer avec des nombres complexes sous forme algébrique.',
      'Utiliser le conjugué pour calculer un inverse, un quotient, ou résoudre $az = b$.',
      'Résoudre une équation où figurent $z$ et $\\overline{z}$.',
      'Passer d\'un point à son affixe ; calculer un module, une distance.',
      'Résoudre une équation du second degré à coefficients réels.',
      'Factoriser un polynôme dont on connaît une racine.',
      'Développer avec la formule du binôme de Newton.'
    ],
    keyPoints: [
      {
        title: '1. Un nombre de carré −1',
        content: r`:::definition Nombres complexes
On admet qu'il existe un ensemble $\mathbb{C}$ qui contient tous les réels et un nombre $i$ tel que
$$i^2 = -1$$
On y calcule avec les mêmes règles que dans $\mathbb{R}$.
:::

:::propriete Forme algébrique
Tout nombre complexe $z$ s'écrit **d'une seule manière** $z = a + ib$, avec $a$ et $b$ **réels**.
• $a = \text{Re}(z)$ est la **partie réelle** de $z$.
• $b = \text{Im}(z)$ est sa **partie imaginaire**.
:::

:::exemple
Pour $z = 5 - 2i$ : $\text{Re}(z) = 5$ et $\text{Im}(z) = -2$.
:::

• Si $\text{Im}(z) = 0$, $z$ est un **réel**.
• Si $\text{Re}(z) = 0$, $z$ est un **imaginaire pur**, comme $-3i$.

:::methode Identifier
Deux nombres complexes sont égaux si et seulement s'ils ont la même partie réelle **et** la même partie imaginaire. Une égalité dans $\mathbb{C}$ en donne donc deux dans $\mathbb{R}$.
:::

:::question La partie imaginaire de $4 - 7i$ est-elle $-7i$ ?
Non, c'est $-7$, un nombre **réel** : le coefficient de $i$, avec son signe.
:::`
      },
      {
        title: '2. Additionner, multiplier, élever à une puissance',
        content: r`On calcule comme avec une lettre, puis on remplace $i^2$ par $-1$.

:::exemple
Avec $z = 4 + 3i$ et $w = 2 - 5i$ :
$$\begin{aligned} z - w &= (4 - 2) + (3 + 5)i = 2 + 8i \\ zw &= 8 - 20i + 6i - 15i^2 \\ &= 8 - 14i + 15 = 23 - 14i \\ z^2 &= 16 + 24i + 9i^2 = 7 + 24i \end{aligned}$$
:::

Multiplier par $i$ transforme $a + ib$ en $-b + ia$. En partant de $1$, on retrouve $1$ au bout de quatre multiplications :

` + CYCLE + r`

:::methode Calculer une puissance de $i$
On divise l'exposant par $4$ et on garde le **reste**. Comme $39 = 4 \times 9 + 3$ :
$$i^{39} = (i^4)^9 \times i^3 = 1 \times (-i) = -i$$
:::

:::attention
On ne range pas les nombres complexes : « $3i > 2i$ » n'a pas de sens.
:::
`
      },
      {
        title: '3. Le conjugué',
        content: r`:::definition
Le **conjugué** de $z = a + ib$ ($a$, $b$ réels) est $\overline{z} = a - ib$.
:::

:::propriete Produit par le conjugué
$$z\,\overline{z} = (a + ib)(a - ib) = a^2 + b^2$$
C'est un **réel positif**.
:::

:::propriete Somme et différence
$z + \overline{z} = 2\,\text{Re}(z)$ et $z - \overline{z} = 2i\,\text{Im}(z)$. Donc :
• $z$ est réel si et seulement si $\overline{z} = z$ ;
• $z$ est imaginaire pur si et seulement si $\overline{z} = -z$.
:::

:::propriete Conjugué et opérations
Pour tous complexes $z$ et $w$, et tout entier naturel $n$ :
• $\overline{z + w} = \overline{z} + \overline{w}$ et $\overline{zw} = \overline{z}\,\overline{w}$ ;
• $\overline{z^n} = \overline{z}^{\,n}$ ;
• si $w \neq 0$, $\overline{\left(\dfrac{z}{w}\right)} = \dfrac{\overline{z}}{\overline{w}}$.
:::

:::demonstration Produit, puissance, inverse
On pose $z = a + ib$ et $w = c + id$.
1. **Produit** : $zw = (ac - bd) + i(ad + bc)$.
2. $(a - ib)(c - id) = (ac - bd) - i(ad + bc)$ : c'est $\overline{zw}$.
3. **Puissance**, par récurrence : $\overline{z^0} = 1 = \overline{z}^{\,0}$. Si $\overline{z^n} = \overline{z}^{\,n}$, alors $\overline{z^{n+1}} = \overline{z^n}\,\overline{z} = \overline{z}^{\,n+1}$ d'après le point 2.
4. **Inverse** : on conjugue $w \times \dfrac{1}{w} = 1$. D'où $\overline{w} \times \overline{\left(\dfrac{1}{w}\right)} = 1$ et $\overline{\left(\dfrac{1}{w}\right)} = \dfrac{1}{\overline{w}}$.
:::

:::question Le conjugué de $3 + iz$ est-il $3 - iz$ ?
Non, on conjugue aussi $z$ : c'est $3 - i\overline{z}$.
:::`
      },
      {
        title: '4. Inverse, quotient, équation az = b',
        content: r`:::propriete Inverse
Tout nombre complexe $z$ non nul a un inverse :
$$\frac{1}{z} = \frac{\overline{z}}{z\,\overline{z}} = \frac{a - ib}{a^2 + b^2}$$
:::

:::exemple
$$\frac{1}{3 - 2i} = \frac{3 + 2i}{3^2 + 2^2} = \frac{3}{13} + \frac{2}{13}i$$
:::

:::propriete Produit nul
Un produit de nombres complexes est nul si et seulement si l'un des facteurs est nul.
:::

:::exemple Résoudre $(2 - i)z = 4 + 3i$
Comme $2 - i \neq 0$, on divise :
$$\begin{aligned} z &= \frac{(4 + 3i)(2 + i)}{(2 - i)(2 + i)} \\ &= \frac{5 + 10i}{5} = 1 + 2i \end{aligned}$$
:::
`
      },
      {
        title: '5. Le plan complexe et le module',
        content: r`On munit le plan d'un repère orthonormé d'origine $O$.

:::definition
Le nombre complexe $z = a + ib$ a pour **image** le point $M(a ; b)$, et $z$ est l'**affixe** de $M$. C'est aussi celle du vecteur de coordonnées $(a ; b)$.
:::

:::definition Module
Le **module** de $z$ est la distance $OM$ :
$$|z| = \sqrt{a^2 + b^2} \qquad \text{donc} \quad |z|^2 = z\,\overline{z}$$
:::

` + PLAN + r`

:::exemple
$M$ a pour affixe $z = 4 + 2i$. Son symétrique $N$ par rapport à l'axe des abscisses a pour affixe $\overline{z}$. $OM = |z| = \sqrt{4^2 + 2^2} = \sqrt{20} = 2\sqrt{5}$, et $|\overline{z}| = \sqrt{4^2 + (-2)^2}$ : on prend $-2$, sans $i$.
:::

:::propriete Vecteur, distance, milieu
Soit $A$ et $B$ d'affixes $z_A$ et $z_B$.
• Le vecteur $\overrightarrow{AB}$ a pour affixe $z_B - z_A$.
• $AB = |z_B - z_A|$.
• Le milieu de $[AB]$ a pour affixe $\dfrac{z_A + z_B}{2}$.
:::

` + VECTEUR + r`

:::exemple
Sur la figure, $z_B - z_A = (2 + 4i) - (-2 + i) = 4 + 3i$ et $AB = \sqrt{4^2 + 3^2} = 5$. Si $ABCD$ est un parallélogramme, $z_C - z_D$ vaut aussi $4 + 3i$.
:::

:::remarque Points à égale distance de $A$ et $B$
$|z - z_A| = |z - z_B|$ signifie $AM = BM$. Si $A \neq B$, les points $M$ forment la médiatrice de $[AB]$ (suite en TX2).
:::`
      },
      {
        title: '6. Équations du second degré à coefficients réels',
        content: r`:::theoreme
Soit $az^2 + bz + c = 0$, avec $a$, $b$, $c$ **réels** et $a \neq 0$. On pose $\Delta = b^2 - 4ac$.

| Signe de $\Delta$ | Solutions dans $\mathbb{C}$ |
|---|---|
| $\Delta > 0$ | deux réels : $\dfrac{-b \pm \sqrt{\Delta}}{2a}$ |
| $\Delta = 0$ | un réel : $\dfrac{-b}{2a}$ |
| $\Delta < 0$ | deux complexes conjugués : $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ |
:::

:::demonstration Le cas $\Delta < 0$
1. Forme canonique : l'équation équivaut à $\left(z + \dfrac{b}{2a}\right)^2 = \dfrac{\Delta}{4a^2}$.
2. Comme $\Delta < 0$, on a $\dfrac{\Delta}{4a^2} = \left(\dfrac{i\sqrt{-\Delta}}{2a}\right)^2$.
3. Or $A^2 = B^2$ équivaut à $(A - B)(A + B) = 0$, donc à $A = B$ ou $A = -B$.
:::

:::exemple
$z^2 + 6z + 34 = 0$ : $\Delta = 36 - 136 = -100$ et $\sqrt{-\Delta} = 10$.
$$z = \frac{-6 \pm 10i}{2} \quad \text{soit} \quad -3 - 5i \ \text{ou} \ -3 + 5i$$
:::

:::propriete Somme et produit des solutions
Si les solutions sont $z_1$ et $z_2$ (égales si $\Delta = 0$), alors $az^2 + bz + c = a(z - z_1)(z - z_2)$. En développant :
$$z_1 + z_2 = -\frac{b}{a} \qquad z_1 z_2 = \frac{c}{a}$$
:::

:::exemple Retrouver l'équation
$-4 + 7i$ et $-4 - 7i$ ont pour somme $-8$ et pour produit $16 + 49 = 65$. Ce sont les solutions de $z^2 + 8z + 65 = 0$.
:::

:::question Que répondre pour $z^2 = -5$ ?
Deux solutions : $i\sqrt{5}$ et $-i\sqrt{5}$. On n'écrit jamais $\sqrt{-5}$ : la racine carrée est réservée aux réels positifs.
:::`
      },
      {
        title: '7. Polynômes : racines et factorisation',
        content: r`:::definition
$a$ est une **racine** du polynôme $P$ si $P(a) = 0$.
:::

:::theoreme Factoriser grâce à une racine
Soit $P$ un polynôme de degré $n \geq 1$. Si $P(a) = 0$, alors $P(z) = (z - a)Q(z)$, où $Q$ est un polynôme de degré $n - 1$.
:::

:::exemple
$P(z) = z^3 - 5z^2 + 9z - 45$ a pour racine $5$, et $P(z) = (z - 5)(z^2 + 9)$. Ses racines sont $5$, $3i$ et $-3i$.
:::

:::demonstration Pourquoi on peut factoriser par $z - a$
1. Pour tout entier $k \geq 1$, en développant :
$$(z - a)(z^{k-1} + az^{k-2} + \dots + a^{k-1}) = z^k - a^k$$
2. On écrit $P(z) = c_nz^n + \dots + c_1z + c_0$. Comme $P(a) = 0$ :
$$P(z) = P(z) - P(a) = c_n(z^n - a^n) + \dots + c_1(z - a)$$
3. On met $z - a$ en facteur. Le terme dominant de $Q$ est $c_nz^{n-1}$.
:::

:::corollaire
Un polynôme de degré $n \geq 1$ a **au plus** $n$ racines.
:::

:::demonstration Récurrence sur le degré
1. Au degré $1$, il y a une seule racine.
2. On suppose le résultat vrai au degré $n$. Soit $P$ de degré $n + 1$. S'il a une racine $a$, alors $P(z) = (z - a)Q(z)$.
3. Toute autre racine de $P$ annule $Q$ (produit nul). Or $Q$ a au plus $n$ racines : $P$ en a au plus $n + 1$.
:::

:::propriete Racines conjuguées
Si $P$ est à coefficients **réels** et si $P(z_0) = 0$, alors $P(\overline{z_0}) = 0$.
:::

Chaque coefficient est égal à son conjugué, donc $P(\overline{z_0}) = \overline{P(z_0)} = \overline{0} = 0$.

:::question Un polynôme réel de degré $3$ peut-il avoir trois racines non réelles ?
Non : elles vont par deux, chacune avec sa conjuguée.
:::`
      },
      {
        title: '8. La formule du binôme de Newton',
        content: r`:::theoreme
Pour tous complexes $a$ et $b$, et tout entier naturel $n$ :
$$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^k b^{n-k}$$
:::

On lit les coefficients dans le triangle de Pascal : $1, 3, 3, 1$ pour $n = 3$ ; $1, 4, 6, 4, 1$ pour $n = 4$.

:::exemple
$$\begin{aligned} (z + 2i)^3 &= z^3 + 3z^2(2i) \\ &\quad + 3z(2i)^2 + (2i)^3 \\ &= z^3 + 6i\,z^2 - 12z - 8i \end{aligned}$$
:::

:::demonstration Par récurrence sur $n$
1. Pour $n = 0$ : $1 = 1$.
2. On suppose la formule vraie au rang $n$ et on multiplie par $a + b$ :
$$\sum_{k=0}^{n} \binom{n}{k} a^{k+1} b^{n-k} + \sum_{k=0}^{n} \binom{n}{k} a^k b^{n+1-k}$$
3. Pour $1 \leq j \leq n$, le coefficient de $a^jb^{n+1-j}$ est $\dbinom{n}{j-1} + \dbinom{n}{j} = \dbinom{n+1}{j}$ (relation de Pascal).
4. $a^{n+1}$ et $b^{n+1}$ ont pour coefficient $1$ : la formule est vraie au rang $n + 1$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Écrire un quotient de complexes sous forme algébrique',
        example: r`Mettre $Z = \dfrac{2 + 3i}{1 - 2i}$ sous forme algébrique.`,
        steps: [
          r`**Multiplier par le conjugué du dénominateur.** $Z = \dfrac{(2 + 3i)(1 + 2i)}{(1 - 2i)(1 + 2i)}$.`,
          r`**Calculer le dénominateur.** $1^2 + 2^2 = 5$.`,
          r`**Développer le numérateur.** $2 + 4i + 3i + 6i^2 = -4 + 7i$.`,
          r`**Conclure.** $Z = -\dfrac{4}{5} + \dfrac{7}{5}i$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation du second degré dans $\\mathbb{C}$',
        example: r`Résoudre $2z^2 - 6z + 17 = 0$.`,
        steps: [
          r`**Calculer le discriminant.** $\Delta = (-6)^2 - 4 \times 2 \times 17 = 36 - 136 = -100$.`,
          r`**Prendre la racine de son opposé.** $\Delta < 0$ et $\sqrt{-\Delta} = 10$.`,
          r`**Appliquer la formule.** $z = \dfrac{6 \pm 10i}{4}$, soit $\dfrac{3}{2} - \dfrac{5}{2}i$ et $\dfrac{3}{2} + \dfrac{5}{2}i$.`,
          r`**Contrôler la somme.** Elle vaut $3 = -\dfrac{b}{a}$.`
        ]
      },
      {
        title: 'Méthode : Factoriser un polynôme de degré 3 et le résoudre dans $\\mathbb{C}$',
        example: r`Soit $P(z) = z^3 - 8z^2 + 57z - 90$. Vérifier que $2$ est racine, puis résoudre $P(z) = 0$.`,
        steps: [
          r`**Vérifier la racine.** $P(2) = 8 - 32 + 114 - 90 = 0$, donc $P(z) = (z - 2)(z^2 + bz + c)$.`,
          r`**Identifier.** Le coefficient de $z^2$ est $b - 2 = -8$, donc $b = -6$. La constante est $-2c = -90$, donc $c = 45$. Contrôle : $c - 2b = 57$.`,
          r`**Résoudre le second degré.** Pour $z^2 - 6z + 45$, $\Delta = 36 - 180 = -144$, donc $z = \dfrac{6 \pm 12i}{2} = 3 \pm 6i$.`,
          r`**Conclure.** Solutions : $2$, $3 - 6i$ et $3 + 6i$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation avec $z$ et $\\overline{z}$',
        example: r`Résoudre $2z - i\overline{z} = 1 + 4i$.`,
        steps: [
          r`**Poser la forme algébrique.** $z = x + iy$ avec $x$, $y$ réels, donc $\overline{z} = x - iy$.`,
          r`**Développer et regrouper.** $2x + 2iy - ix + i^2y = (2x - y) + i(2y - x)$.`,
          r`**Identifier.** $2x - y = 1$ et $2y - x = 4$. Avec $x = 2y - 4$ : $3y - 8 = 1$, donc $y = 3$ et $x = 2$.`,
          r`**Vérifier.** $2(2 + 3i) - i(2 - 3i) = 4 + 6i - 2i - 3 = 1 + 4i$. Donc $z = 2 + 3i$.`
        ]
      },
      {
        title: 'Méthode : Trouver quand un nombre est réel ou imaginaire pur',
        example: r`Soit $z = (7 + mi)(2 - i)$, avec $m$ réel. Pour quel $m$ est-il réel ? imaginaire pur ?`,
        steps: [
          r`**Développer.** $z = (14 + m) + (2m - 7)i$.`,
          r`**Réel : partie imaginaire nulle.** $m = \dfrac{7}{2}$.`,
          r`**Imaginaire pur : partie réelle nulle.** $m = -14$.`
        ]
      },
      {
        title: 'Méthode : Développer une puissance avec le binôme de Newton',
        example: r`Calculer $\left(1 + i\sqrt{3}\right)^3$.`,
        steps: [
          r`**Écrire la formule.** $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, avec $a = 1$ et $b = i\sqrt{3}$.`,
          r`**Calculer les puissances de $b$.** $b^2 = -3$ et $b^3 = -3i\sqrt{3}$.`,
          r`**Remplacer et regrouper.** $1 + 3i\sqrt{3} - 9 - 3i\sqrt{3} = -8$.`
        ]
      }
    ],
    traps: [
      r`$(ib)^2 = -b^2$. Donc $(a + ib)^2 = a^2 - b^2 + 2iab$, mais $(a + ib)(a - ib) = a^2 + b^2$.`,
      r`$|z|^2$ n'est pas $z^2$ : pour $z = 2i$, $|z|^2 = 4$ et $z^2 = -4$.`,
      r`Les solutions sont conjuguées seulement si les coefficients sont **réels** : $z^2 = -18i$ a pour solutions $3 - 3i$ et $-3 + 3i$.`
    ],
    recap: [
      r`$i^2 = -1$, puis $i^3 = -i$ et $i^4 = 1$.`,
      r`$\overline{z} = a - ib$ et $z\,\overline{z} = a^2 + b^2 = |z|^2$.`,
      r`Quotient : on multiplie en haut et en bas par le conjugué du **dénominateur**.`,
      r`Si $\Delta < 0$ : $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$, conjuguées.`,
      r`Si $P(a) = 0$, on factorise $P(z)$ par $z - a$.`,
      r`$AB = |z_B - z_A|$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
