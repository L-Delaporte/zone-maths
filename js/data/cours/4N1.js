/**
 * Cours 4N1 : opérations sur les nombres relatifs. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, ligne, fleche, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const m = (v) => String(v).replace('-', '−');

  // 4 × (−3) : quatre sauts de 3 vers la gauche
  const X = (v) => 300 + 21 * v;
  const arc = (a, b) => ligne(range(13).map((i) => { const t = Math.PI * i / 12; return [X(a) + (X(b) - X(a)) * (1 - Math.cos(t)) / 2, 58 - 24 * Math.sin(t)]; }), { c: C.bleu, w: 2 });
  const SAUTS = fig('Droite graduée de −13 à 1. En partant de 0, quatre sauts de 3 unités vers la gauche passent par −3, −6 et −9, et arrivent à −12.',
    fleche([X(-13.4), 64], [X(1.6), 64]) + range(14).map((i) => L(X(i - 12), 60, X(i - 12), 68, { c: C.gris, w: 1.2 })).join('')
    + [0, -3, -6, -9, -12].map((v) => T(X(v), 88, m(v), { t: 15, g: v === -12 ? 700 : 400 })).join('')
    + range(4).map((k) => arc(-3 * k, -3 * k - 3) + T(X(-3 * k - 1.5), 26, '−3', { c: C.bleu, t: 15 })).join('') + point([X(-12), 64], C.bleu));

  // La suite de produits qui augmente de 3 en 3
  const SUITE = fig('Six produits écrits l\'un sous l\'autre : 3 × (−3) = −9, 2 × (−3) = −6, 1 × (−3) = −3, 0 × (−3) = 0, (−1) × (−3) = 3, (−2) × (−3) = 6. À gauche, des flèches : le premier facteur diminue de 1 à chaque ligne. À droite, des flèches : le produit augmente de 3 à chaque ligne.',
    range(6).map((i) => {
      const a = 3 - i, y = 20 + 34 * i, neuf = a < 0;
      return T(150, y, (neuf ? `(${m(a)})` : a) + ' × (−3)', { a: 'end', t: 16, g: neuf ? 700 : 400 }) + T(166, y, '=', { t: 16 }) + T(206, y, m(-3 * a), { a: 'end', t: 16, g: neuf ? 700 : 400, c: neuf ? C.vert : C.encre })
        + (i < 5 ? fleche([58, y + 1], [58, y + 25], { c: C.orange }) + T(36, y + 18, '−1', { c: C.orange, t: 14 }) + fleche([232, y + 1], [232, y + 25], { c: C.bleu }) + T(254, y + 18, '+3', { c: C.bleu, t: 14 }) : '');
    }).join(''));

  // −2, son opposé et son inverse
  const U = (v) => 160 + 62 * v;
  const OPPOSE = fig('Droite graduée de −2 à 2. Le nombre −2 et son inverse −0,5 sont du même côté de 0. L\'opposé 2 est de l\'autre côté de 0, à la même distance que −2.',
    fleche([U(-2.4), 50], [U(2.5), 50]) + [-1, 0, 1].map((v) => L(U(v), 45, U(v), 55) + T(U(v), 76, m(v), { t: 13 })).join('')
    + [[-2, 'le nombre', C.encre, '−2'], [-0.5, 'son inverse', C.vert, '−0,5'], [2, 'son opposé', C.rouge, '2']].map(([v, s, c, n]) => point([U(v), 50], c) + T(U(v), 32, s, { c, t: 14 }) + T(U(v), 76, n, { c, t: 13, g: 700 })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4N1'] || {};
  window.MATHS_COURSES['4N1'] = {
    title: '4N1 : Opérations sur les nombres relatifs (règle des signes)',
    domain: 'Nombres et Calculs',
    intro: r`Un drone descend de $3$ mètres par seconde. Dans $4$ secondes, il sera $12$ mètres plus **bas**. Et il y a $2$ secondes, où était-il ? $6$ mètres plus **haut**.

Le premier résultat s'écrit $4 \times (-3) = -12$. Le second, $(-2) \times (-3) = 6$.

**La question du chapitre :** comment multiplier et diviser des nombres relatifs, et pourquoi le produit de deux nombres négatifs est-il positif ?`,
    prerequis: [
      { id: '5N2', pour: 'additionner et soustraire des nombres relatifs' },
      { id: '5N1', pour: 'connaître les priorités opératoires' },
      { id: '5N4', pour: 'calculer le carré et le cube d\'un nombre' }
    ],
    objectives: [
      'Multiplier et diviser deux nombres relatifs.',
      'Trouver le signe d\'un long produit.',
      r`Distinguer $(-5)^2$ et $-5^2$.`,
      'Distinguer l\'opposé et l\'inverse d\'un nombre.',
      'Enchaîner des opérations en respectant les priorités.'
    ],
    keyPoints: [
      {
        title: '1. Multiplier un nombre positif par un nombre négatif',
        content: r`:::idee
Multiplier par $4$, c'est ajouter quatre fois le même nombre.
:::

$$\begin{aligned} & 4 \times (-3) \\ &= (-3) + (-3) + (-3) + (-3) \\ &= -12 \end{aligned}$$

Sur une droite graduée, on part de $0$ : quatre sauts de $3$ vers la gauche.

` + SAUTS + r`

On peut échanger les facteurs : $(-3) \times 4$ est aussi égal à $-12$.

:::exemple
$5 \times (-7) = -35$ et $(-0{,}2) \times 3 = -0{,}6$
:::`
      },
      {
        title: '2. Multiplier deux nombres négatifs',
        content: r`:::idee
On ne peut pas « ajouter $-2$ fois » un nombre : on prolonge une suite connue.
:::

` + SUITE + r`

Le premier facteur diminue de $1$, le produit augmente de $3$. Après $0$, la suite continue : les produits deviennent positifs.

:::demonstration Une justification par le calcul, sur cet exemple
1. On additionne $(-2) \times (-3)$ et $2 \times (-3)$, avec $(-3)$ en facteur :
$$\begin{aligned} & (-2) \times (-3) + 2 \times (-3) \\ &= (-2 + 2) \times (-3) \\ &= 0 \times (-3) = 0 \end{aligned}$$
2. La somme vaut $0$ : ces deux produits sont opposés.
3. Or $2 \times (-3) = -6$, donc $(-2) \times (-3) = 6$.

On admet la mise en facteur et ce résultat pour tous les nombres négatifs.
:::

:::question « Moins et moins font plus » : est-ce toujours vrai ?
Non. C'est vrai pour un **produit** : $(-2) \times (-3) = 6$. C'est faux pour une **somme** : $(-2) + (-3) = -5$. Perdre $2$ points, puis $3$, c'est perdre $5$ points.
:::`
      },
      {
        title: '3. La règle des signes',
        content: r`:::propriete Signe d'un produit de deux nombres
• **Même signe** : le produit est **positif**.
• **Signes contraires** : le produit est **négatif**.
:::

:::methode En deux temps
On trouve le **signe**, puis on multiplie les **distances à zéro** (les nombres sans leur signe).
:::

:::exemple
• $(-9) \times (-5)$ : même signe, et $9 \times 5 = 45$. Le produit est $45$.
• $(-1{,}5) \times 4$ : signes contraires, et $1{,}5 \times 4 = 6$. Le produit est $-6$.
:::

La somme suit une autre règle :

| | $+$ | $\times$ |
|---|---|---|
| $(-8)$ et $(-2)$ | $-10$ | $16$ |
| $(-8)$ et $2$ | $-6$ | $-16$ |
| $8$ et $(-2)$ | $6$ | $-16$ |

Multiplier un nombre par $-1$, c'est prendre son opposé : $(-1) \times 9 = -9$.`
      },
      {
        title: '4. Diviser deux nombres relatifs',
        content: r`:::definition Quotient
Le quotient de $a$ par $b$ (avec $b \neq 0$) est le nombre qui, multiplié par $b$, donne $a$. On l'écrit $a \div b$ ou $\dfrac{a}{b}$.
:::

Par exemple, $\dfrac{-20}{-4} = 5$, car $5 \times (-4) = -20$.

:::propriete Signe d'un quotient
La règle est la même que pour un produit.
:::

:::exemple
• $\dfrac{-45}{9} = -5$ et $\dfrac{45}{-9} = -5$ : signes contraires.
• $(-3{,}6) \div (-4) = 0{,}9$ : même signe.
:::

:::question Peut-on calculer $\dfrac{0}{-6}$ ? Et $\dfrac{-6}{0}$ ?
$\dfrac{0}{-6} = 0$, car $0 \times (-6) = 0$. Mais aucun nombre multiplié par $0$ ne donne $-6$ : on ne divise **jamais** par $0$.
:::`
      },
      {
        title: '5. Multiplier plusieurs nombres',
        content: r`:::idee
Deux facteurs négatifs donnent ensemble un nombre positif. On les regroupe par paires.
:::

:::propriete Signe d'un produit
Si aucun facteur n'est nul, on compte les facteurs **négatifs** :
• leur nombre est **pair** : le produit est **positif** ;
• leur nombre est **impair** : le produit est **négatif**.
:::

:::exemple
• $(-2) \times 5 \times (-1) \times (-7)$ a trois facteurs négatifs. Trois est impair : le produit est $-70$.
• $(-2) \times (-2) \times (-3) \times (-5)$ a quatre facteurs négatifs. Quatre est pair : le produit est $60$.
:::

:::propriete Facteur nul
Si l'un des facteurs est $0$, le produit est égal à $0$. Un produit n'est nul que si l'un de ses facteurs est nul.
:::

:::question Un produit a $2$ facteurs négatifs et $7$ facteurs positifs. Son signe ?
Positif, car $2$ est pair. Les facteurs positifs ne changent pas le signe.
:::`
      },
      {
        title: '6. Carré, cube et signe moins',
        content: r`:::idee
Un exposant agit sur ce qui est juste à sa gauche : un nombre seul, ou toute une parenthèse.
:::

| | $(-5)^2$ | $-5^2$ |
|---|---|---|
| On met au carré | $-5$ | $5$ |
| Calcul | $(-5) \times (-5)$ | $-(5 \times 5)$ |
| Résultat | $25$ | $-25$ |

:::propriete
• Le **carré** d'un nombre n'est jamais négatif.
• Le **cube** d'un nombre négatif est négatif.
:::

:::exemple
• $(-10)^3 = -1\,000$ : trois facteurs négatifs.
• $(-1)^7 = -1$ : sept facteurs négatifs, nombre impair (suite au chapitre 4N3).
:::

:::question Combien vaut $-(-3)^2$ ?
$-9$. On calcule d'abord $(-3)^2 = 9$, et le signe $-$ placé devant reste.
:::`
      },
      {
        title: '7. Opposé ou inverse ?',
        content: r`:::definition
• Deux nombres sont **opposés** si leur **somme** est égale à $0$.
• Deux nombres sont **inverses** si leur **produit** est égal à $1$.
:::

:::exemple Avec le nombre $-2$
• Son opposé est $2$, car $-2 + 2 = 0$.
• Son inverse est $-\dfrac{1}{2} = -0{,}5$, car $(-2) \times (-0{,}5) = 1$.
:::

` + OPPOSE + r`

:::propriete
• L'inverse de $a$ est $\dfrac{1}{a}$, et celui de $\dfrac{a}{b}$ est $\dfrac{b}{a}$ ($a$ et $b$ non nuls).
• Un nombre et son inverse ont le **même signe**.
:::

L'inverse de $-\dfrac{3}{7}$ est donc $-\dfrac{7}{3}$. (Suite au chapitre 4N2.)

:::question $0$ a-t-il un opposé ? Un inverse ?
Son opposé est $0$. C'est le seul nombre **sans inverse** : un produit par $0$ ne vaut jamais $1$.
:::`
      },
      {
        title: '8. Enchaîner plusieurs opérations',
        content: r`:::propriete Ordre des calculs
1. Les parenthèses, de l'intérieur vers l'extérieur.
2. Les carrés et les cubes.
3. Les multiplications et les divisions, de gauche à droite.
4. Les additions et les soustractions, de gauche à droite.
:::

Un trait de fraction joue le rôle de parenthèses : on calcule le haut et le bas avant de diviser.

:::exemple
$$\begin{aligned} A &= 5 - 6 \times (-2) \\ &= 5 - (-12) \\ &= 5 + 12 = 17 \end{aligned}$$
Soustraire $-12$, c'est ajouter $12$.
:::

:::question Peut-on commencer par $5 - 6$ dans le calcul de $A$ ?
Non : la multiplication est prioritaire. $(5 - 6) \times (-2) = 2$ est un autre calcul.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une expression combinée avec relatifs',
        example: r`Calculer $A = -9 + 2 \times (-5) - \dfrac{-28}{-7} + (-5)^2$.`,
        steps: [
          r`**Calculer le carré.** $(-5)^2 = 25$.`,
          r`**Calculer le produit et le quotient.** $2 \times (-5) = -10$ et $\dfrac{-28}{-7} = 4$.`,
          r`**Réécrire l'expression.** $A = -9 + (-10) - 4 + 25$.`,
          r`**Regrouper les négatifs et conclure.** $A = -23 + 25 = 2$.`
        ]
      },
      {
        title: 'Méthode : Prévoir le signe puis calculer un quotient de produits',
        example: r`Calculer $B = \dfrac{(-8) \times 3 \times (-5)}{(-2) \times 6}$.`,
        steps: [
          r`**Compter les nombres négatifs, en haut et en bas.** Il y en a trois : $-8$, $-5$ et $-2$. Trois est impair, donc $B$ est négatif.`,
          r`**Calculer sans les signes.** $\dfrac{8 \times 3 \times 5}{2 \times 6} = \dfrac{120}{12} = 10$.`,
          r`**Conclure.** $B = -10$. On contrôle : $\dfrac{120}{-12} = -10$.`
        ]
      },
      {
        title: 'Méthode : Retrouver un facteur manquant',
        example: r`Trouver le nombre $x$ tel que $(-6) \times x = 54$.`,
        steps: [
          r`**Trouver le signe.** Le produit est positif : $x$ a le même signe que $-6$.`,
          r`**Diviser le produit par le facteur connu.** $x = \dfrac{54}{-6} = -9$.`,
          r`**Contrôler.** $(-6) \times (-9) = 54$.`
        ]
      },
      {
        title: r`Méthode : Remplacer $x$ par un nombre négatif`,
        example: r`Calculer $C = 3x^2 - 4x + 1$ pour $x = -2$.`,
        steps: [
          r`**Écrire des parenthèses.** $C = 3 \times (-2)^2 - 4 \times (-2) + 1$.`,
          r`**Calculer le carré, puis les produits.** $C = 3 \times 4 - (-8) + 1$.`,
          r`**Conclure.** $C = 12 + 8 + 1 = 21$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème avec des gains et des pertes',
        example: r`Une équipe gagne $6$ fois $3$ points et perd $4$ fois $5$ points. Quel est son score ?`,
        steps: [
          r`**Écrire chaque perte avec un nombre négatif.** « $4$ fois $-5$ » donne $4 \times (-5)$.`,
          r`**Calculer.** $6 \times 3 + 4 \times (-5) = 18 + (-20) = -2$.`,
          r`**Répondre.** Son score est $-2$.`
        ]
      }
    ],
    traps: [
      r`Utiliser la règle des signes dans une somme : $(-6) + (-3) = -9$, alors que $(-6) \times (-3) = 18$.`,
      r`Mettre le signe au carré sans parenthèses : $-7^2 = -49$, alors que $(-7)^2 = 49$.`,
      r`Confondre opposé et inverse : l'inverse de $-10$ est $-0{,}1$, et non $10$.`,
      r`Oublier les priorités : $-1 + 3 \times (-4) = -13$, et non $-8$.`
    ],
    recap: [
      r`Produit ou quotient : **même signe**, positif ; **signes contraires**, négatif. Cette règle ne sert **pas** à additionner.`,
      r`Plusieurs facteurs non nuls : positif si le nombre de facteurs négatifs est **pair**, négatif s'il est **impair**.`,
      r`Un facteur nul rend le produit nul. On ne divise jamais par $0$.`,
      r`$(-5)^2 = 25$ et $-5^2 = -25$.`,
      r`**Opposés** : leur somme vaut $0$. **Inverses** : leur produit vaut $1$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
