/**
 * Cours TA8 : fonctions composées et dérivée seconde. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, point, ligne, fleche, repere } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];

  // Deux machines, dans un ordre puis dans l'autre
  const MACHINES = (() => {
    const rang = (y, titre, [a, m1, b, m2, c]) => {
      const nb = (x, s, col) => T(x, y + 6, s, { g: 700, t: 17, c: col }), boite = (x, [n, t, col]) => rect(x, y - 24, 84, 48, { fond: col, f: 0.14, c: col, w: 2 }) + T(x + 42, y - 4, n, { g: 700, c: col, t: 15 }) + T(x + 42, y + 15, t, { t: 14 });
      return T(0, y - 36, titre, { a: 'start', t: 14, g: 700 }) + nb(8, a) + fleche([18, y], [40, y]) + boite(43, m1) + fleche([129, y], [151, y]) + nb(161, b) + fleche([171, y], [193, y]) + boite(196, m2) + fleche([282, y], [304, y]) + nb(315, c, C.rouge);
    };
    const u = ['u', 'carré, + 3', C.bleu], g = ['g', 'racine', C.vert];
    return fig('Deux rangées de machines. En haut, u puis g : on entre 1, la machine u (carré, puis + 3) donne 4, et la machine g (racine carrée) donne 2. En bas, g puis u : on entre 1, la machine g donne 1, et la machine u donne 4.',
      rang(46, 'u, puis g', ['1', u, '4', g, '2']) + rang(140, 'g, puis u', ['1', g, '1', u, '4']));
  })();

  // f(x) = x^3/3 - x^2 : cinq tangentes et leurs pentes
  const PENTES = (() => {
    const X = (x) => 100 + 53 * x, Y = (y) => 62 - 34 * y, f = (x) => x ** 3 / 3 - x * x, d = (x) => x * x - 2 * x;
    const tg = (x) => { const m = d(x), k = 0.62 / Math.hypot(1, m * 0.62); return L(X(x - k), Y(f(x) - k * m), X(x + k), Y(f(x) + k * m), { c: C.orange, w: 3 }); };
    return fig('Courbe d\'une fonction f pour x entre −1,3 et 3,4, avec cinq morceaux de tangentes. Les pentes valent 3 en −1, 0 en 0, −1 en 1, 0 en 2 et 3 en 3. Une droite verticale en pointillés passe par l\'abscisse 1. À gauche, la dérivée seconde est négative et les pentes diminuent. À droite, elle est positive et les pentes augmentent.',
      L(X(1), 4, X(1), 136, { c: C.gris, w: 1.4, d: '5 4' }) + L(X(1), 186, X(1), 214, { c: C.gris, w: 1.4, d: '5 4' }) + ligne(range(61).map((i) => -1.3 + (i * 4.7) / 60).map((x) => [X(x), Y(f(x))]), { c: C.bleu, w: 2.6 })
      + [-1, 0, 1, 2, 3].map((x) => tg(x) + point([X(x), Y(f(x))]) + T(X(x), 152, (x < 0 ? '−1' : String(x)), { t: 14, h: 1 }) + T(X(x), 176, ({ 3: '3', 0: '0', '-1': '−1' })[d(x)], { t: 16, g: 700, c: C.orange, h: 1 })).join('')
      + T(0, 152, 'x', { a: 'start', t: 14 }) + T(0, 176, 'pente', { a: 'start', t: 14, c: C.orange })
      + T(X(1) - 10, 206, 'f\'\' < 0', { a: 'end', g: 700, t: 15, c: C.violet }) + T(X(1) + 10, 206, 'f\'\' > 0', { a: 'start', g: 700, t: 15, c: C.violet }));
  })();

  const DERIVEE = repere({
    x: [-1, 5], y: [-3, 3], l: 270, courbes: [{ f: (x) => (x - 2) ** 2 / 2 - 2, nom: 'f\'', c: C.vert, de: 0, a: 5, passe: [0, 2, 4, 5] }],
    dit: 'Courbe de la dérivée f\' sur l\'intervalle [0 ; 5]. Elle part de (0 ; 0), descend jusqu\'à (2 ; −2), remonte en passant par (4 ; 0) et finit en (5 ; 2,5).'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA8'] || {};
  window.MATHS_COURSES['TA8'] = {
    title: 'TA8 : Compléments sur la dérivation',
    domain: 'Analyse et Fonctions',
    intro: r`Un caillou tombe dans un lac. Le rayon du rond formé augmente de $0{,}5$ m par seconde. L'aire du disque dépend du rayon, qui dépend du temps.

**La question du chapitre :** comment dériver quand deux fonctions s'enchaînent ? Et à quoi sert de dériver **deux fois** ?`,
    prerequis: [
      { id: '1A3', pour: 'dériver une somme, un produit, un quotient ; signe de $f\'$ ; tangente' },
      { id: '1A4', pour: 'l\'exponentielle : $e^x > 0$ et sa dérivée' },
      { id: '1A1', pour: 'signe d\'une expression du second degré' }
    ],
    objectives: [
      'Reconnaître une fonction composée et trouver où elle est définie.',
      'Dériver $u^n$, $\\sqrt{u}$, $\\frac{1}{u}$, $e^u$, $\\ln(u)$ et $x \\mapsto g(ax + b)$.',
      'Étudier les variations d\'une composée, écrire l\'équation d\'une tangente.',
      'Calculer $f\'\'$ et utiliser son signe pour trouver les variations de $f\'$.'
    ],
    keyPoints: [
      {
        title: '1. Enchaîner deux fonctions',
        content: r`:::definition Fonction composée
Soit $u$ définie sur $I$, à valeurs dans $J$, et $g$ définie sur $J$. La **composée** de $u$ suivie de $g$, notée $g \circ u$ (« g rond u »), est définie sur $I$ par
$$(g \circ u)(x) = g\big(u(x)\big)$$
:::

La fonction **intérieure** $u$ agit en premier. Voici les deux ordres :

` + MACHINES + r`

:::exemple
Avec $u(x) = x^2 + 3$ et $g(x) = \sqrt{x}$ :
• $(g \circ u)(x) = \sqrt{x^2 + 3}$ pour tout réel $x$ ;
• $(u \circ g)(x) = (\sqrt{x})^2 + 3 = x + 3$ pour $x \ge 0$.
:::

**L'ordre compte** : en général, $g \circ u \neq u \circ g$.`
      },
      {
        title: '2. Décomposer, puis trouver où la fonction existe',
        content: r`:::methode Trouver la fonction intérieure
La **dernière** opération du calcul de $f(x)$ est $g$ ; ce qui la précède est $u$.
:::

La fonction existe en $x$ si $u(x)$ existe et si l'on peut lui appliquer $g$.

:::exemple
$f(x) = \sqrt{10 - 2x}$ : la racine vient en dernier, donc $u(x) = 10 - 2x$. Il faut $10 - 2x \ge 0$ : $f$ est définie sur $]-\infty ; 5]$. Avec $\ln$, il faudrait $u(x) > 0$.
:::

:::question $x\,e^{x}$ est-elle de la forme $e^{u}$ ?
Non. La dernière opération est une multiplication : c'est un **produit**.
:::`
      },
      {
        title: '3. Dériver une fonction composée',
        content: r`:::idee Les vitesses se multiplient
Si $u$ varie $3$ fois plus vite que $x$, et $g$ deux fois plus vite que $u$, alors $g$ varie $6$ fois plus vite que $x$.
:::

:::theoreme Dérivée d'une composée (admis)
Si $u$ est dérivable sur $I$, à valeurs dans $J$, et $g$ dérivable sur $J$, alors $g \circ u$ est dérivable sur $I$ et
$$(g \circ u)'(x) = u'(x) \times g'\big(u(x)\big)$$
**Cas particulier** : $x \mapsto g(ax + b)$ a pour dérivée $x \mapsto a\,g'(ax + b)$.
:::

:::exemple Le rond dans l'eau
L'aire est $\pi\,r(t)^2$, avec $r'(t) = 0{,}5$. Sa vitesse est donc $0{,}5 \times 2\pi\,r(t) = \pi\,r(t)$. Quand le rayon vaut $3$ m, c'est $3\pi \approx 9{,}4$ m² par seconde.
:::`
      },
      {
        title: '4. Les formes à reconnaître',
        content: r`$u$ est dérivable sur $I$, et la condition est vraie sur tout $I$.

| Forme | Dérivée | Condition |
|---|---|---|
| $u^n$ | $n\,u'\,u^{n-1}$ | $u \neq 0$ si $n < 0$ |
| $\dfrac{1}{u}$ | $-\dfrac{u'}{u^2}$ | $u \neq 0$ |
| $\sqrt{u}$ | $\dfrac{u'}{2\sqrt{u}}$ | $u > 0$ |
| $e^{u}$ | $u'\,e^{u}$ | aucune |
| $\ln(u)$ (TA5) | $\dfrac{u'}{u}$ | $u > 0$ |

$n$ est un entier non nul. Le facteur $u'$ est présent **partout**.

:::exemple
$\big((7x + 2)^3\big)' = 3 \times 7 \times (7x + 2)^2 = 21(7x + 2)^2$.
:::

:::question La dérivée de $u^2$ est-elle $2u$ ?
Non, c'est $2u'u$. Avec $u(x) = 3x$, $u(x)^2 = 9x^2$ a pour dérivée $18x$, et non $2u(x) = 6x$.
:::`
      },
      {
        title: '5. Variations d\'une fonction composée',
        content: r`:::propriete Sens de variation, sans dériver
• Si $g$ est **croissante**, $g \circ u$ varie **comme** $u$ : c'est le cas de $e^u$, $\sqrt{u}$ et $\ln(u)$, là où elles sont définies.
• Si $g$ est **décroissante**, $g \circ u$ varie **en sens contraire** : c'est le cas de $\dfrac{1}{u}$ quand $u$ garde un signe constant.
:::

:::exemple
$x^2 - 2x + 8$ est positive, décroissante jusqu'en $1$, puis croissante. $\sqrt{x^2 - 2x + 8}$ aussi : son minimum est $\sqrt{7}$, atteint en $1$.
:::`
      },
      {
        title: '6. La dérivée seconde',
        content: r`:::definition
Si $f'$ est elle-même dérivable sur $I$, $f$ est **deux fois dérivable**. La dérivée de $f'$ est la **dérivée seconde** de $f$ : $f'' = (f')'$.
:::

:::exemple
$f(x) = x^4 - 5x^2 + x$ donne $f'(x) = 4x^3 - 10x + 1$, puis $f''(x) = 12x^2 - 10$.
:::

:::exemple En physique
$d(t)$ est une distance, $d'(t)$ la **vitesse**, $d''(t)$ l'**accélération**. Avec $d(t) = 2t^2$ (en m), la vitesse est $4t$ (en m/s) et l'accélération $4$ m/s².
:::`
      },
      {
        title: '7. Ce que dit le signe de $f\'\'$',
        content: r`$f''$ est la dérivée de $f'$ : son signe donne les variations de $f'$, donc de la **pente** des tangentes.

:::propriete
• Si $f'' \ge 0$ sur $I$, alors $f'$ est **croissante** sur $I$.
• Si $f'' \le 0$ sur $I$, alors $f'$ est **décroissante** sur $I$.
:::

:::exemple
$f(x) = \dfrac{x^3}{3} - x^2$ donne $f'(x) = x^2 - 2x$ et $f''(x) = 2x - 2$.

` + PENTES + r`

Avant $1$, $f''(x) < 0$ : les pentes diminuent. Après $1$, elles augmentent. La plus petite pente est $f'(1) = -1$.
:::

:::question Si $f''$ est positive, $f$ est-elle croissante ?
Pas forcément : c'est $f'$ qui l'est. Sur la figure, entre $1$ et $2$, $f''$ est positive et $f$ descend encore.
:::

Le chapitre TA4 relie $f''$ à la forme de la courbe (convexité).`
      }
    ],
    methods: [
      {
        title: 'Méthode : Dériver une fonction composée',
        example: r`Dériver $f(x) = (x^2 - 3x + 4)^5$ et $g(x) = \sqrt{5x^2 + 2}$ sur $\mathbb{R}$.`,
        steps: [
          r`**Reconnaître la forme.** $f = u^5$ et $g = \sqrt{v}$, avec $v(x) = 5x^2 + 2 > 0$.`,
          r`**Dériver la fonction intérieure.** $u'(x) = 2x - 3$ et $v'(x) = 10x$.`,
          r`**Appliquer la formule.** On garde la fonction intérieure :
$$\begin{gathered} f'(x) = 5(2x - 3)(x^2 - 3x + 4)^4 \\ g'(x) = \frac{10x}{2\sqrt{5x^2 + 2}} = \frac{5x}{\sqrt{5x^2 + 2}} \end{gathered}$$`
        ]
      },
      {
        title: 'Méthode : Étudier les variations d\'une fonction composée',
        example: r`Étudier les variations de $f(x) = e^{-2x^2 + 8x}$ sur $\mathbb{R}$.`,
        steps: [
          r`**Dériver.** $f = e^u$ et $f' = u'e^u$, donc $f'(x) = (-4x + 8)e^{-2x^2 + 8x}$.`,
          r`**Étudier le signe.** $e^{u(x)} > 0$ : $f'(x)$ a le signe de $-4x + 8$, qui s'annule en $2$.`,
          r`**Dresser le tableau.**

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | | ↗ | $e^{8}$ | ↘ | |`,
          r`**Conclure.** $f$ est croissante sur $]-\infty ; 2]$, puis décroissante. Son maximum est $e^8$.`
        ]
      },
      {
        title: 'Méthode : Calculer et exploiter une dérivée seconde',
        example: r`Soit $f(x) = (x + 3)e^{-x}$ sur $\mathbb{R}$. Calculer $f''(x)$ et étudier les variations de $f'$.`,
        steps: [
          r`**Dériver une première fois.** C'est un produit, et $(e^{-x})' = -e^{-x}$ :
$$f'(x) = e^{-x} - (x + 3)e^{-x} = (-x - 2)e^{-x}$$`,
          r`**Dériver l'expression simplifiée.**
$$f''(x) = -e^{-x} - (-x - 2)e^{-x} = (x + 1)e^{-x}$$`,
          r`**Étudier son signe.** $e^{-x} > 0$, donc $f''(x)$ a le signe de $x + 1$.`,
          r`**Conclure sur $f'$.** $f'$ est décroissante sur $]-\infty ; -1]$, croissante sur $[-1 ; +\infty[$. Son minimum est $f'(-1) = -e$.`
        ]
      },
      {
        title: 'Méthode : Déterminer une tangente à la courbe d\'une composée',
        example: r`Déterminer l'équation de la tangente à la courbe de $f(x) = \sqrt{x^2 + 16}$ au point d'abscisse $3$.`,
        steps: [
          r`**Calculer l'image.** $f(3) = \sqrt{25} = 5$.`,
          r`**Calculer le nombre dérivé.** $f'(x) = \dfrac{2x}{2\sqrt{x^2 + 16}} = \dfrac{x}{\sqrt{x^2 + 16}}$, donc $f'(3) = \dfrac{3}{5}$.`,
          r`**Écrire $y = f'(a)(x - a) + f(a)$.** $y = \dfrac{3}{5}(x - 3) + 5$, soit $y = \dfrac{3}{5}x + \dfrac{16}{5}$.`
        ]
      },
      {
        title: 'Méthode : Dériver une composée avec des valeurs lues',
        example: r`On lit $u(2) = 9$ et $u'(2) = -3$. Calculer $f'(2)$ pour $f = \sqrt{u}$, puis $h'(2)$ pour $h = g \circ u$, sachant que $g'(9) = 4$.`,
        steps: [
          r`**Écrire la formule.** $f'(2) = \dfrac{u'(2)}{2\sqrt{u(2)}}$ et $h'(2) = u'(2) \times g'\big(u(2)\big)$.`,
          r`**Remplacer.** $f'(2) = \dfrac{-3}{2\sqrt{9}} = -\dfrac{1}{2}$ et $h'(2) = -3 \times g'(9) = -12$.`,
          r`**Contrôler.** On prend $g'$ en $9$, pas en $2$.`
        ]
      },
      {
        title: 'Méthode : Lire le signe de $f\'\'$ sur un graphique',
        example: r`Voici la courbe de la **dérivée** $f'$ d'une fonction $f$. Quel est le signe de $f''$ ?

` + DERIVEE,
        steps: [
          r`**Repérer la courbe donnée.** C'est $f'$ : on regarde si elle monte ou descend.`,
          r`**Traduire.** $f'$ descend sur $[0 ; 2]$ : $f'' \le 0$. Elle monte sur $[2 ; 5]$ : $f'' \ge 0$.`,
          r`**Ne pas lire le signe de $f'$.** Il ne dit rien de $f''$.`,
          r`**Avec la courbe de $f''$, lire son signe.** $f'$ a un maximum local là où $f''$ passe de $+$ à $-$, un minimum local là où elle passe de $-$ à $+$.`
        ]
      },
      {
        title: 'Méthode : Contrôler une dérivée avec Python',
        example: r`Contrôler que $f'(3) = 0{,}6$ pour $f(x) = \sqrt{x^2 + 16}$.

` + '```python\nfrom math import sqrt\ndef f(x):\n    return sqrt(x**2 + 16)\nh = 0.0001\nprint((f(3 + h) - f(3 - h))/(2*h))\n```',
        steps: [
          r`**Comprendre.** C'est la pente entre deux points très proches : elle est voisine de $f'(3)$.`,
          r`**Comparer.** On obtient environ $0{,}6$. Ce contrôle n'est pas une preuve.`
        ]
      }
    ],
    traps: [
      r`Oublier $u'$ : la dérivée de $\ln(5x)$ est $\dfrac{5}{5x} = \dfrac{1}{x}$, et non $\dfrac{1}{5x}$.`,
      r`Dériver partout à la fois : $(v \circ u)' \neq v' \circ u'$. Pour $e^{x^3}$, on trouve $3x^2e^{x^3}$, et non $e^{3x^2}$.`,
      r`Pour $x > 0$, $\ln(x^2)$ a pour dérivée $\dfrac{2}{x}$, mais $(\ln x)^2$ a pour dérivée $\dfrac{2 \ln x}{x}$.`,
      r`La dérivée de $\sqrt{u}$ demande $u > 0$, et non $u \ge 0$.`
    ],
    recap: [
      r`$(g \circ u)(x) = g\big(u(x)\big)$ : on calcule d'abord $u(x)$.`,
      r`$(g \circ u)' = u' \times (g' \circ u)$ : on dérive l'extérieur, on garde l'intérieur, on multiplie par $u'$.`,
      r`$(u^n)' = n\,u'\,u^{n-1}$, $\left(\dfrac{1}{u}\right)' = -\dfrac{u'}{u^2}$, $(\sqrt{u})' = \dfrac{u'}{2\sqrt{u}}$, $(e^u)' = u'e^u$, $(\ln u)' = \dfrac{u'}{u}$.`,
      r`$e^u$, $\sqrt{u}$ et $\ln(u)$ varient comme $u$.`,
      r`$f'' = (f')'$ : son signe donne les **variations de $f'$**.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
