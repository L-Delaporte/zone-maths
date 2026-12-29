/**
 * Cours 1T4 : taux de variation et second degré (première technologique). Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, repere, L, T } = window.MathsGenerators.atelierFigures;
  const pointilles = { d: '5 4', w: 1.8 };

  // Sécante (AB) à la courbe de x²
  const SECANTE = repere({
    x: [-3, 4], y: [0, 10], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => x * x, nom: 'f', c: C.bleu }, { f: (x) => 2 * x + 3, c: C.rouge }],
    points: [[-1, 1, 'A'], [3, 9, 'B']],
    plus: ({ X, Y }) => L(X(-1), Y(1), X(3), Y(1), { c: C.vert, ...pointilles }) + L(X(3), Y(1), X(3), Y(9), { c: C.vert, ...pointilles })
      + T(X(2.2), Y(1) - 7, '+ 4', { c: C.vert, g: 700, h: 1 }) + T(X(3) + 15, Y(4.4), '+ 8', { c: C.vert, g: 700, h: 1 }),
    dit: 'Parabole de la fonction carré f, tournée vers le haut. La droite (AB) coupe la courbe en A(−1 ; 1) et en B(3 ; 9). En pointillés, on va de A à B en avançant de 4, puis en montant de 8.'
  });

  // Deux paraboles d'axe x = 0
  const ALLURES = repere({
    x: [-4, 4], y: [-4, 5], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => x * x - 3, nom: 'f', c: C.bleu }, { f: (x) => -x * x / 2 + 4, nom: 'g', c: C.rouge }],
    points: [[0, -3, '', C.bleu], [0, 4, '', C.rouge]],
    dit: 'Deux paraboles qui ont pour axe de symétrie l\'axe des ordonnées. Celle de f est tournée vers le haut, son sommet est (0 ; −3). Celle de g est tournée vers le bas, son sommet est (0 ; 4).'
  });

  // Racines, axe, sommet : (x + 1)(x − 3)
  const RACINES = repere({
    x: [-3, 5], y: [-5, 5], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => (x + 1) * (x - 3), nom: 'f', c: C.bleu }],
    points: [[-1, 0, '', C.rouge], [3, 0, '', C.rouge], [1, -4, 'S', C.vert]],
    plus: ({ X, Y }) => L(X(1), Y(-5), X(1), Y(5), { c: C.vert, ...pointilles }) + T(X(1) + 6, Y(4.4), 'x = 1', { c: C.vert, a: 'start', h: 1 }),
    dit: 'Parabole tournée vers le haut. Elle coupe l\'axe des abscisses aux points d\'abscisses −1 et 3. L\'axe de symétrie, en pointillés, est la droite d\'équation x = 1. Le sommet est S(1 ; −4).'
  });

  // Méthode « retrouver l'expression » : 2(x + 2)(x − 1), qui passe par (0 ; −4)
  const LECTURE = repere({
    x: [-4, 3], y: [-5, 5], pasX: 1, pasY: 1, l: 240,
    courbes: [{ f: (x) => 2 * (x + 2) * (x - 1), nom: 'f', c: C.bleu }],
    points: [[-2, 0, '', C.rouge], [1, 0, '', C.rouge], [0, -4, 'B', C.vert]],
    dit: 'Parabole tournée vers le haut, qui coupe l\'axe des abscisses aux points d\'abscisses −2 et 1, et l\'axe des ordonnées au point B(0 ; −4).'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T4'] || {};
  window.MATHS_COURSES['1T4'] = {
    title: '1T4 : Fonctions : taux de variation et second degré',
    domain: 'Analyse et Fonctions',
    intro: r`Un camion-restaurant vend ses menus $8$ €. S'il augmente le prix, chaque menu rapporte plus, mais il en vend moins. À quel prix sa recette est-elle maximale ?

**La question du chapitre :** comment mesurer une variation, et trouver le maximum, les racines et le signe d'une fonction du second degré ?`,
    prerequis: [
      { id: '2A2', pour: 'sens de variation, maximum et minimum' },
      { id: '2G3', pour: 'coefficient directeur d\'une droite' },
      { id: '2N2', pour: 'développer, factoriser' },
      { id: '2N4', pour: 'produit nul et tableau de signes' }
    ],
    objectives: [
      'Calculer un taux de variation et l\'interpréter comme la pente d\'une sécante.',
      'Relier le signe du taux de variation au sens de variation.',
      'Reconnaître une parabole, trouver son sommet et dresser le tableau de variations.',
      'Vérifier une racine, factoriser, puis étudier le signe.',
      'Trouver un maximum dans un problème.'
    ],
    keyPoints: [
      {
        title: '1. Le taux de variation : une pente',
        content: r`:::definition
Le **taux de variation** de $f$ entre $a$ et $b$ (avec $a \neq b$) est :
$$\frac{f(b) - f(a)}{b - a}$$
C'est la **pente** (coefficient directeur) de la **sécante** : la droite qui coupe la courbe aux points d'abscisses $a$ et $b$.
:::

` + SECANTE + r`

De $A$ à $B$, on avance de $3 - (-1) = 4$ et on monte de $9 - 1 = 8$. Le taux de variation de $f$ entre $-1$ et $3$ est $\dfrac{8}{4} = 2$.

:::exemple Avec des unités
Une cuve contient $500$ L à $2$ h et $380$ L à $6$ h.
$$\frac{380 - 500}{6 - 2} = \frac{-120}{4} = -30$$
La cuve perd **en moyenne** $30$ L par heure.
:::

:::remarque
Pour une fonction affine $x \mapsto mx + p$, le taux de variation vaut toujours $m$.
:::`
      },
      {
        title: '2. Signe du taux et sens de variation',
        content: r`:::propriete
Sur un intervalle :
• $f$ est strictement **croissante** quand **tous** ses taux de variation sont strictement positifs ;
• $f$ est strictement **décroissante** quand ils sont tous strictement négatifs.
:::

:::demonstration La fonction carré est strictement croissante sur $[0 ; +\infty[$
1. On prend deux nombres $x_1 < x_2$ dans $[0 ; +\infty[$.
2. On calcule le taux, en factorisant :
$$\begin{aligned} \frac{x_2^2 - x_1^2}{x_2 - x_1} &= \frac{(x_2 - x_1)(x_2 + x_1)}{x_2 - x_1} \\ &= x_2 + x_1 \end{aligned}$$
3. Comme $x_1 \geqslant 0$ et $x_2 > 0$, ce taux est strictement positif.
:::

:::question Le taux de $x^2$ entre $-1$ et $2$ vaut $1$. Est-elle croissante sur $[-1 ; 2]$ ?
Non : elle descend de $-1$ à $0$. Ce taux positif dit seulement que $2^2 > (-1)^2$.
:::`
      },
      {
        title: '3. Reconnaître une parabole',
        content: r`:::definition
Une fonction **polynôme du second degré** s'écrit $f(x) = ax^2 + bx + c$, avec $a \neq 0$. Sa courbe est une **parabole**. Son **axe de symétrie** passe par son **sommet**.
:::

` + ALLURES + r`

:::propriete
• Si $a > 0$, la parabole est tournée vers le **haut** : $f$ a un **minimum**.
• Si $a < 0$, elle est tournée vers le **bas** : $f$ a un **maximum**.
• Pour $ax^2$, le sommet est $(0 ; 0)$. Pour $ax^2 + c$, c'est $(0 ; c)$. L'axe est la droite $x = 0$.
:::

:::exemple
Sur la figure, $f(x) = x^2 - 3$ a pour sommet $(0 ; -3)$, et $g(x) = -0{,}5x^2 + 4$ a pour sommet $(0 ; 4)$.
:::`
      },
      {
        title: '4. Trouver l\'axe et le sommet',
        content: r`:::propriete Même hauteur, donc symétriques
Si $f(x_1) = f(x_2)$ avec $x_1 \neq x_2$, le sommet a pour abscisse $\alpha = \dfrac{x_1 + x_2}{2}$, et pour ordonnée $\beta = f(\alpha)$.
:::

:::methode Avec la forme $ax^2 + bx + c$ (et $b \neq 0$)
On résout $f(x) = c$ : on trouve $0$ et un autre nombre.
:::

:::exemple $f(x) = 2x^2 - 12x + 7$
$f(x) = 7$ équivaut à $2x^2 - 12x = 0$, soit $2x(x - 6) = 0$. Donc $x = 0$ ou $x = 6$.

L'axe est la droite $x = 3$. Et $f(3) = 18 - 36 + 7 = -11$ : le sommet est $S(3 ; -11)$. Comme $a = 2 > 0$ :

| $x$ | $-\infty$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f(x)$ | | ↘ | $-11$ | ↗ | |
:::`
      },
      {
        title: '5. La forme factorisée montre les racines',
        content: r`:::definition
Une **racine** de $f$ est un nombre $x_1$ tel que $f(x_1) = 0$. La parabole y coupe l'axe des abscisses. Mais $x^2 + 5$ n'a aucune racine.
:::

:::propriete
$f(x) = a(x - x_1)(x - x_2)$ a pour racines $x_1$ et $x_2$. Son axe est la droite $x = \dfrac{x_1 + x_2}{2}$.
:::

` + RACINES + r`

:::exemple $f(x) = (x + 1)(x - 3)$
Un produit est nul si l'un de ses facteurs est nul : $x + 1 = 0$ ou $x - 3 = 0$. Les racines sont $-1$ et $3$.
:::

:::question Pourquoi $x + 1$ donne-t-il la racine $-1$, et non $1$ ?
On cherche le nombre qui **annule** la parenthèse : $-1 + 1 = 0$.
:::`
      },
      {
        title: '6. Factoriser quand on connaît une racine',
        content: r`:::propriete
Si $x_1$ est une racine de $ax^2 + bx + c$, alors $f(x) = a(x - x_1)(x - x_2)$. Si $x_1 \neq 0$, le terme constant donne $x_2$ :
$$a \times x_1 \times x_2 = c$$
:::

:::demonstration D'où vient cette égalité ?
On remplace $x$ par $0$ : $c = f(0) = a \times (-x_1) \times (-x_2) = a \times x_1 \times x_2$.
:::

:::exemple $f(x) = 3x^2 + 3x - 18$
$f(2) = 12 + 6 - 18 = 0$ : $2$ est une racine. Puis $3 \times 2 \times x_2 = -18$ donne $x_2 = -3$. Donc $f(x) = 3(x - 2)(x + 3)$.
:::

:::remarque
Sans terme constant, on met $x$ en facteur : $x^2 - 7x = x(x - 7)$, de racines $0$ et $7$.
:::`
      },
      {
        title: '7. Le signe d\'une forme factorisée',
        content: r`:::propriete
$a(x - x_1)(x - x_2)$ est **du signe de $a$ à l'extérieur des racines**, et du signe contraire entre les racines.
:::

:::exemple $f(x) = -2(x + 3)(x - 1)$

| $x$ | $-\infty$ | | $-3$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $-2$ | | $-$ | | $-$ | | $-$ | |
| $x + 3$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 1$ | | $-$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

$f(x) \geqslant 0$ sur $[-3 ; 1]$. Et $f(x) < 0$ sur $]-\infty ; -3[ \cup ]1 ; +\infty[$.
:::

:::remarque
Sur un graphique, $f(x) > k$ se lit au-dessus de la droite $y = k$. Par le calcul, on étudie le signe de $f(x) - k$.
:::`
      },
      {
        title: '8. Une valeur approchée par balayage',
        content: r`:::exemple $f(x) = x^2 + 2x - 10$
On avance depuis $0$ jusqu'au **changement de signe**. $f(2) = -2$ et $f(3) = 5$ : une racine est entre $2$ et $3$, puis, avec un pas de $0{,}1$, entre $2{,}3$ et $2{,}4$.

En Python, la boucle ~while f(x) < 0:~ avec ~x = x + 1~ s'arrête à $3$, la **première** valeur où $f(x) \geqslant 0$.
:::`.replace(/~/g, '`')
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un taux de variation',
        example: r`Soit $f(x) = x^2 - 5x$. Calculer le taux de variation de $f$ entre $-1$ et $4$.`,
        steps: [
          r`**Calculer les deux images.** $f(-1) = (-1)^2 - 5 \times (-1) = 6$ et $f(4) = 16 - 20 = -4$.`,
          r`**Écrire le quotient, dans le même ordre en haut et en bas.** $\dfrac{f(4) - f(-1)}{4 - (-1)} = \dfrac{-4 - 6}{5} = -2$.`,
          r`**Interpréter.** En moyenne, $f(x)$ baisse de $2$ quand $x$ augmente de $1$.`
        ]
      },
      {
        title: 'Méthode : Sommet et tableau de variations d\'une forme factorisée',
        example: r`Soit $f(x) = -(x + 2)(x - 6)$. Déterminer le sommet et le tableau de variations.`,
        steps: [
          r`**Prendre le milieu des racines.** Ce sont $-2$ et $6$ : $\alpha = \dfrac{-2 + 6}{2} = 2$.`,
          r`**Calculer l'image.** $f(2) = -4 \times (-4) = 16$. Le sommet est $S(2 ; 16)$.`,
          r`**Conclure avec le signe de $a$.** $a = -1 < 0$ : $f$ a un maximum, $16$.

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f(x)$ | | ↗ | $16$ | ↘ | |`
        ]
      },
      {
        title: 'Méthode : Factoriser connaissant une racine, puis étudier le signe',
        example: r`Soit $f(x) = x^2 + 3x - 10$. Vérifier que $2$ est une racine, factoriser, puis résoudre $f(x) < 0$.`,
        steps: [
          r`**Vérifier la racine.** $f(2) = 4 + 6 - 10 = 0$.`,
          r`**Trouver l'autre racine.** $1 \times 2 \times x_2 = -10$, donc $x_2 = -5$ et $f(x) = (x - 2)(x + 5)$.`,
          r`**Étudier le signe.** $a = 1 > 0$ : $f(x)$ est positif à l'extérieur des racines, négatif entre $-5$ et $2$.`,
          r`**Conclure.** $S = ]-5 ; 2[$ : inégalité stricte, racines exclues.`
        ]
      },
      {
        title: 'Méthode : Retrouver l\'expression à partir de la courbe',
        example: r`La parabole de $f$ passe par $B(0 ; -4)$. Déterminer la forme factorisée de $f(x)$.

` + LECTURE,
        steps: [
          r`**Lire les racines.** $-2$ et $1$, donc $f(x) = a(x + 2)(x - 1)$.`,
          r`**Utiliser un autre point.** $f(0) = -4$ donne $a \times 2 \times (-1) = -4$, soit $a = 2$.`,
          r`**Contrôler.** $a > 0$ et la parabole est tournée vers le haut : $f(x) = 2(x + 2)(x - 1)$.`
        ]
      },
      {
        title: 'Méthode : Trouver un maximum dans un problème',
        example: r`Au prix de $x$ €, un camion-restaurant vend $200 - 10x$ menus par jour, avec $0 \leqslant x \leqslant 20$. Quel prix donne la plus grande recette ?`,
        steps: [
          r`**Traduire par une fonction.** Recette $=$ prix $\times$ quantité, donc $R(x) = x(200 - 10x) = -10x(x - 20)$.`,
          r`**Trouver le sommet.** Les racines sont $0$ et $20$ : $\alpha = \dfrac{0 + 20}{2} = 10$ et $R(10) = 10 \times 100 = 1\,000$.`,
          r`**Conclure.** $a = -10 < 0$ : c'est un maximum. Le meilleur prix est $10$ €.`
        ]
      }
    ],
    traps: [
      r`**Confondre taux et différence.** Après $f(b) - f(a)$, il reste à diviser par $b - a$.`,
      r`**Oublier les parenthèses.** $(-3)^2 = 9$, mais $-3^2 = -9$.`,
      r`**Lire les racines avec le mauvais signe.** $(x + 3)(x - 1)$ a pour racines $-3$ et $1$.`,
      r`**Oublier $a$.** $2x^2 - 8 = 2(x - 2)(x + 2)$.`,
      r`**Donner $\alpha$ pour le maximum.** Le maximum est $f(\alpha)$, atteint **en** $\alpha$.`
    ],
    recap: [
      r`**Taux de variation** entre $a$ et $b$ : $\dfrac{f(b) - f(a)}{b - a}$, la pente de la sécante.`,
      r`$a > 0$ : parabole vers le haut, minimum. $a < 0$ : vers le bas, maximum.`,
      r`**Axe** : au milieu de deux nombres qui ont la même image. **Sommet** : $(\alpha ; f(\alpha))$.`,
      r`$a(x - x_1)(x - x_2)$ a pour **racines** $x_1$ et $x_2$, avec $a \times x_1 \times x_2 = c$.`,
      r`**Signe** : celui de $a$ à l'extérieur des racines.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
