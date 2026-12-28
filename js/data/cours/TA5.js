/**
 * Cours TA5 : la fonction logarithme népérien. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, repere, L } = window.MathsGenerators.atelierFigures;
  const E = Math.E;

  // exp et ln, symétriques par rapport à y = x
  const SYMETRIE = repere({
    x: [-3, 6], y: [-3, 6], pasX: 1, pasY: 1, norme: true,
    courbes: [{ f: Math.exp, nom: 'exp', c: C.bleu }, { f: Math.log, nom: 'ln', c: C.vert, de: 0.001 }],
    points: [[1, E, 'A'], [E, 1, 'B']],
    plus: ({ X, Y }) => L(X(-3), Y(-3), X(6), Y(6), { c: C.orange, w: 2, d: '6 4' }) + L(X(1), Y(E), X(E), Y(1), { c: C.gris, w: 1.5, d: '3 3' }),
    dit: 'Courbes des fonctions exp et ln dans un même repère, avec la droite y = x en pointillés. La courbe de exp passe par (0 ; 1) et par A(1 ; e). La courbe de ln passe par (1 ; 0) et par B(e ; 1). Les deux courbes sont symétriques par rapport à la droite, et un segment en pointillés relie A et B. La courbe de ln est tout entière à droite de l\'axe des ordonnées.'
  });

  // ln et sa tangente en 1
  const TANGENTE = repere({
    x: [-1, 6], y: [-3, 4], pasX: 1, pasY: 1, norme: true,
    courbes: [{ f: Math.log, nom: 'ln', c: C.vert, de: 0.001 }, { f: (x) => x - 1, c: C.orange }],
    points: [[1, 0, 'A']],
    dit: 'Courbe de la fonction ln et droite d\'équation y = x − 1. La droite touche la courbe au point A(1 ; 0) et reste au-dessus d\'elle partout ailleurs. La courbe se rapproche de l\'axe des ordonnées vers le bas, et monte de plus en plus lentement vers la droite.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA5'] || {};
  window.MATHS_COURSES['TA5'] = {
    title: 'TA5 : La fonction logarithme népérien',
    domain: 'Analyse et Fonctions',
    intro: r`Une tasse de café apporte $80$ mg de caféine. Le corps en élimine environ $13\,\%$ par heure : après $n$ heures, il en reste $80 \times 0{,}87^n$ mg. Quand passe-t-on sous $20$ mg ? L'inconnue $n$ est en **exposant**.

**La question du chapitre :** quelle fonction « défait » l'exponentielle et permet de trouver un exposant ?`,
    prerequis: [
      { id: '1A4', pour: 'propriétés de l\'exponentielle' },
      { id: '1A3', pour: 'dérivée d\'un produit, d\'un quotient, variations' },
      { id: 'TA3', pour: 'limites, valeurs intermédiaires, croissances comparées de l\'exponentielle' }
    ],
    objectives: [
      r`Passer de $e^y = x$ à $y = \ln(x)$, et utiliser les deux courbes.`,
      'Transformer une écriture avec les propriétés du logarithme.',
      'Résoudre une équation ou une inéquation, en commençant par le domaine.',
      r`Trouver le plus petit entier $n$ tel que $q^n \le A$.`,
      r`Dériver et étudier une fonction qui contient $\ln$.`,
      'Calculer une limite avec les croissances comparées.',
      r`Démontrer la dérivée de $\ln$ et la limite de $x\ln(x)$ en $0$.`
    ],
    keyPoints: [
      {
        title: r`1. $\ln$ défait l'exponentielle`,
        content: r`:::idee
$\ln(x)$ répond à la question : « $e$ à quelle puissance donne $x$ ? »
:::

L'exponentielle est continue et strictement croissante, de $0$ (limite en $-\infty$) à $+\infty$. D'après le corollaire du théorème des valeurs intermédiaires, pour tout $x > 0$, l'équation $e^y = x$ a une unique solution $y$.

:::definition Logarithme népérien
Pour tout réel $x > 0$, $\ln(x)$ est l'unique réel $y$ tel que $e^y = x$ :
$$\text{pour } x > 0, \qquad y = \ln(x) \iff e^y = x$$
:::

:::propriete Conséquences
• $\ln(1) = 0$ et $\ln(e) = 1$.
• Pour tout $x > 0$, $e^{\ln(x)} = x$. Pour tout réel $x$, $\ln(e^x) = x$.
:::

` + SYMETRIE + r`

$A(1 ; e)$ est sur la courbe de $\exp$, donc $B(e ; 1)$ est sur celle de $\ln$. Échanger les coordonnées, c'est la symétrie par rapport à la droite $y = x$.

:::exemple
• $e^x = 7 \iff x = \ln(7)$.
• $e^4 \approx 54{,}6$ et $e^5 \approx 148{,}4$, donc $4 < \ln(100) < 5$.
:::

:::question $\ln(-3)$ existe-t-il ? Et $\ln(x) = -3$ est-il possible ?
$\ln(-3)$ n'existe pas : $e^y$ n'est jamais négatif. Mais un logarithme **peut** être négatif : $\ln(x) = -3$ pour $x = e^{-3}$, qui est positif.
:::`
      },
      {
        title: '2. Variations, signe et limites',
        content: r`:::propriete Variations
$\ln$ est **strictement croissante** sur $]0 ; +\infty[$. Pour tous $a, b > 0$ :
$$\begin{gathered} \ln(a) = \ln(b) \iff a = b \\ \ln(a) < \ln(b) \iff a < b \end{gathered}$$
:::

| $x$ | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $\ln(x)$ | $\Vert -\infty$ | ↗ | $0$ | ↗ | $+\infty$ |

**Signe** : $\ln(x) < 0$ si $0 < x < 1$, et $\ln(x) > 0$ si $x > 1$.

**Limites** : $\lim\limits_{x \to 0^+} \ln(x) = -\infty$, donc l'axe des ordonnées est asymptote. En $+\infty$, $\ln(x) \to +\infty$, car $\ln(x) > A$ dès que $x > e^A$.

:::exemple Lire $a$ et $b$ sur une courbe
La courbe de $f(x) = a\ln(x) + b$ passe par $(1 ; b)$ et par $(e ; a + b)$. Si elle passe par $(1 ; 5)$ et $(e ; 1)$, alors $b = 5$ et $a + b = 1$, donc $a = -4$.
Ensuite, $f(x) \ge 0$ s'écrit $-4\ln(x) \ge -5$. On divise par $-4$, le sens change : $\ln(x) \le \dfrac{5}{4}$. Donc $0 < x \le e^{\frac{5}{4}}$.
:::`
      },
      {
        title: '3. Le logarithme transforme les produits en sommes',
        content: r`:::theoreme Relation fonctionnelle
Pour tous réels $a > 0$ et $b > 0$ : $\ln(ab) = \ln(a) + \ln(b)$.
:::

:::demonstration
1. $e^{\ln(a) + \ln(b)} = e^{\ln(a)} \times e^{\ln(b)} = ab$, et $e^{\ln(ab)} = ab$.
2. L'exponentielle est strictement croissante : deux réels qui ont la même exponentielle sont égaux.
:::

:::corollaire Pour $a > 0$, $b > 0$ et $n$ entier relatif
• $\ln\left(\dfrac{1}{b}\right) = -\ln(b)$ et $\ln\left(\dfrac{a}{b}\right) = \ln(a) - \ln(b)$.
• $\ln(a^n) = n\ln(a)$ et $\ln(\sqrt{a}) = \dfrac{1}{2}\ln(a)$.
:::

:::exemple
• $\ln(75) = \ln(3 \times 5^2) = \ln(3) + 2\ln(5)$.
• $2\ln(6) - \ln(4) = \ln(36) - \ln(4) = \ln(9)$.
• $e^{2\ln(7)} = e^{\ln(49)} = 49$.
:::

:::question $\ln(a + b)$ est-il égal à $\ln(a) + \ln(b)$ ?
Non : $\ln(1) + \ln(1) = 0$, mais $\ln(1 + 1) = \ln(2) \neq 0$.
:::

:::exemple Poser $X = \ln(x)$
$(\ln x)^2 - 7\ln x + 10 = 0$ devient $X^2 - 7X + 10 = 0$, donc $X = 2$ ou $X = 5$. On revient à $x$ : $x = e^2$ ou $x = e^5$.
:::`
      },
      {
        title: r`4. Dérivée de $\ln$`,
        content: r`:::theoreme
$\ln$ est dérivable sur $]0 ; +\infty[$ (admis) et, pour tout $x > 0$ : $\ln'(x) = \dfrac{1}{x}$.
:::

:::demonstration
1. Pour tout $x > 0$, $e^{\ln(x)} = x$.
2. On dérive les deux membres. À gauche, $(e^u)' = u'e^u$ avec $u = \ln$ : $\ln'(x) \times e^{\ln(x)} = 1$.
3. Donc $\ln'(x) \times x = 1$, soit $\ln'(x) = \dfrac{1}{x}$.
:::

` + TANGENTE + r`

La tangente en $1$ a pour pente $\ln'(1) = 1$ et pour équation $y = x - 1$.

:::propriete
Pour tout $x > 0$, $\ln(x) \le x - 1$. L'égalité n'a lieu que pour $x = 1$.
:::

:::demonstration
Soit $f(x) = x - 1 - \ln(x)$. Alors $f'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$ a le signe de $x - 1$ : $f$ décroît strictement sur $]0 ; 1]$ et croît strictement sur $[1 ; +\infty[$. Son minimum est $f(1) = 0$.
:::

:::exemple Produit et quotient
• Si $f(x) = (7x + 2)\ln(x)$, alors $f'(x) = 7\ln(x) + \dfrac{7x + 2}{x} = 7\ln(x) + 7 + \dfrac{2}{x}$.
• Si $g(x) = \dfrac{\ln(x)}{x^2}$, alors $g'(x) = \dfrac{\frac{1}{x} \times x^2 - \ln(x) \times 2x}{x^4} = \dfrac{1 - 2\ln(x)}{x^3}$.
:::`
      },
      {
        title: '5. Croissances comparées',
        content: r`:::theoreme Les puissances l'emportent sur le logarithme
Pour tout entier $n \ge 1$ :
$$\lim_{x \to +\infty} \frac{\ln(x)}{x^n} = 0 \qquad \lim_{x \to 0^+} x^n\ln(x) = 0$$
:::

:::demonstration Limite de $x\ln(x)$ en $0$
1. On pose $X = \ln(x)$, donc $x = e^X$ et $x\ln(x) = Xe^X$.
2. Quand $x \to 0^+$, $X \to -\infty$.
3. Or $\lim\limits_{X \to -\infty} Xe^X = 0$ (TA3). Donc $\lim\limits_{x \to 0^+} x\ln(x) = 0$.

De même, en $+\infty$, $\dfrac{\ln(x)}{x} = \dfrac{X}{e^X} \to 0$. Si $n \ge 2$, on multiplie par $x^{n-1}$ ou $\dfrac{1}{x^{n-1}}$, qui tend vers $0$.
:::

:::propriete Nombre dérivé en $1$
$\lim\limits_{h \to 0} \dfrac{\ln(1 + h)}{h} = \ln'(1) = 1$.
:::

:::exemple Trois limites
• $7x - 3\ln(x) = x\left(7 - 3\,\dfrac{\ln(x)}{x}\right) \to +\infty$ en $+\infty$.
• En $0^+$, $\dfrac{\ln(x)}{x} = \ln(x) \times \dfrac{1}{x} \to -\infty$ : ce n'est **pas** une forme indéterminée.
• En $+\infty$, avec $h = \dfrac{6}{x} \to 0$ : $x\ln\left(1 + \dfrac{6}{x}\right) = 6 \times \dfrac{\ln(1 + h)}{h} \to 6$.
:::`
      },
      {
        title: r`6. Fonctions $\ln(u)$`,
        content: r`:::propriete Domaine, dérivée, variations
$\ln(u(x))$ n'existe que si $u(x) > 0$. Sur un intervalle où $u$ est dérivable et strictement positive (voir TA8) :
$$(\ln u)' = \frac{u'}{u}$$
Comme $u > 0$, cette dérivée a le signe de $u'$ : $\ln(u)$ a **les mêmes variations** que $u$.
:::

:::exemple
$f(x) = \ln(9 - x^2)$ existe si $9 - x^2 > 0$, soit $-3 < x < 3$. Alors $f'(x) = \dfrac{-2x}{9 - x^2}$ a le signe de $-x$ : $f$ croît sur $]-3 ; 0]$, puis décroît sur $[0 ; 3[$.
De même, $\ln(x^2 - 4)$ existe sur $]-\infty ; -2[ \cup ]2 ; +\infty[$.
:::

:::remarque Pour aller plus loin : logarithme décimal
$\log(x) = \dfrac{\ln(x)}{\ln(10)}$, donc $\log(10^n) = n$. Il sert pour le pH, égal à $-\log(c)$, et les décibels : multiplier l'intensité d'un son par $10$ ajoute $10$ dB.
:::`
      },
      {
        title: '7. Calculer un logarithme : la méthode de Briggs',
        content: r`On prend $k$ fois de suite la racine carrée de $x$. Le résultat $y$ est très proche de $1$, et $\ln(y) = \dfrac{\ln(x)}{2^k}$. Or, près de $1$, la courbe est proche de sa tangente : $\ln(y) \approx y - 1$. Donc $\ln(x) \approx 2^k(y - 1)$.

` + '```python\nfrom math import sqrt\n\ndef briggs(x, k):\n    y = x\n    for i in range(k):\n        y = sqrt(y)\n    return 2**k * (y - 1)\n```' + r`

:::exemple
$\texttt{briggs(2, 20)}$ renvoie environ $0{,}693147$ : c'est $\ln(2)$ à $10^{-6}$ près.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre une équation avec des logarithmes',
        example: r`Résoudre dans $\mathbb{R}$ l'équation $\ln(x) + \ln(x - 2) = \ln(3)$.`,
        steps: [
          r`**Chercher le domaine.** Il faut $x > 0$ **et** $x - 2 > 0$, donc $x > 2$.`,
          r`**Regrouper en un seul logarithme.** L'équation devient $\ln(x(x - 2)) = \ln(3)$, soit $\ln(x^2 - 2x) = \ln(3)$.`,
          r`**Enlever les logarithmes et résoudre.** $x^2 - 2x = 3 \iff (x - 3)(x + 1) = 0$, donc $x = 3$ ou $x = -1$.`,
          r`**Trier avec le domaine.** $-1$ n'est pas dans $]2 ; +\infty[$. Donc $\mathcal{S} = \{3\}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation avec des logarithmes',
        example: r`Résoudre dans $\mathbb{R}$ l'inéquation $\ln(2x - 7) \le \ln(5)$.`,
        steps: [
          r`**Chercher le domaine.** $2x - 7 > 0 \iff x > \dfrac{7}{2}$.`,
          r`**Enlever les logarithmes.** $\ln$ est strictement croissante, le sens est gardé : $2x - 7 \le 5 \iff x \le 6$.`,
          r`**Réunir les deux conditions.** $\mathcal{S} = \left]\dfrac{7}{2} ; 6\right]$. Un second membre comme $2$ s'écrit d'abord $\ln(e^2)$.`
        ]
      },
      {
        title: r`Méthode : Résoudre une inéquation du type $q^n \le A$`,
        example: r`Au bout de combien d'heures entières reste-t-il au plus $20$ mg de caféine sur $80$ mg ? On résout $0{,}87^n \le 0{,}25$.`,
        steps: [
          r`**Appliquer $\ln$, strictement croissante.** $\ln(0{,}87^n) \le \ln(0{,}25)$, soit $n\ln(0{,}87) \le \ln(0{,}25)$.`,
          r`**Diviser en regardant le signe.** $0{,}87 < 1$, donc $\ln(0{,}87) < 0$ : le sens **change**. Si $q > 1$, il ne change pas.
$$n \ge \frac{\ln(0{,}25)}{\ln(0{,}87)} \approx 9{,}95$$`,
          r`**Conclure par un entier.** Il faut $10$ heures. En effet, $0{,}87^9 \approx 0{,}286$ et $0{,}87^{10} \approx 0{,}248$.

Même démarche pour $e^{-\lambda t} \le A$. Si la demi-vie est $T$, $e^{-\lambda T} = \dfrac{1}{2}$ donne $\lambda = \dfrac{\ln(2)}{T}$.`
        ]
      },
      {
        title: r`Méthode : Étudier une fonction avec $\ln$`,
        example: r`Étudier $f(x) = x\ln(x)$ sur $]0 ; +\infty[$.`,
        steps: [
          r`**Dériver.** $f'(x) = 1 \times \ln(x) + x \times \dfrac{1}{x} = \ln(x) + 1$.`,
          r`**Étudier le signe de $f'$.** $\ln(x) + 1 > 0 \iff \ln(x) > -1 \iff x > e^{-1}$.`,
          r`**Chercher les limites.** En $0^+$, $f(x) \to 0$ par croissances comparées. En $+\infty$, $f(x) \to +\infty$ par produit.`,
          r`**Dresser le tableau.** Le minimum est $f(e^{-1}) = e^{-1} \times (-1) = -e^{-1}$.

| $x$ | $0$ | | $e^{-1}$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | $\Vert$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $\Vert\ 0$ | ↘ | $-e^{-1}$ | ↗ | $+\infty$ |

Si $-e^{-1} < k < 0$, l'équation $f(x) = k$ a donc deux solutions.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité par l\'étude d\'une fonction',
        example: r`Démontrer que, pour tout $x > 0$, $x > 2\ln(x)$.`,
        steps: [
          r`**Étudier la différence.** Soit $f(x) = x - 2\ln(x)$. Alors $f'(x) = 1 - \dfrac{2}{x} = \dfrac{x - 2}{x}$ a le signe de $x - 2$.`,
          r`**Trouver le minimum.** $f$ décroît sur $]0 ; 2]$, puis croît : son minimum est $f(2) = 2 - 2\ln(2)$.`,
          r`**Conclure par son signe.** $2 < e$, donc $\ln(2) < 1$ et $f(2) > 0$. Pour tout $x > 0$, $f(x) > 0$, soit $x > 2\ln(x)$.`
        ]
      }
    ],
    traps: [
      r`$\ln(a + b)$ n'est pas $\ln(a) + \ln(b)$, et $\dfrac{\ln(a)}{\ln(b)}$ n'est pas $\ln(a) - \ln(b)$ : ce sont $\ln(ab)$ et $\ln\left(\dfrac{a}{b}\right)$ qui se transforment.`,
      r`$\ln(0{,}9)$ est négatif : diviser par ce nombre change le sens d'une inégalité.`,
      r`Oublier le domaine : $\ln(x - 4) \le 0$ donne $x \le 5$, mais il faut aussi $x > 4$. La solution est $]4 ; 5]$.`,
      r`$\ln(x^2) = 2\ln(x)$ seulement si $x > 0$. Pour $x < 0$, $\ln(x^2) = 2\ln(-x)$.`,
      r`$(\ln u)'$ n'est pas $\dfrac{1}{u}$ : on n'oublie pas $u'$ au numérateur.`
    ],
    recap: [
      r`Pour $x > 0$ : $y = \ln(x) \iff e^y = x$. $\ln(1) = 0$, $\ln(e) = 1$.`,
      r`$\ln(ab) = \ln(a) + \ln(b)$, $\ln\left(\dfrac{a}{b}\right) = \ln(a) - \ln(b)$, $\ln(a^n) = n\ln(a)$.`,
      r`$\ln$ est strictement croissante, négative sur $]0 ; 1[$, positive sur $]1 ; +\infty[$.`,
      r`Limites : $-\infty$ en $0^+$ et $+\infty$ en $+\infty$.`,
      r`$\ln'(x) = \dfrac{1}{x}$ et $(\ln u)' = \dfrac{u'}{u}$.`,
      r`**Croissances comparées** : $\dfrac{\ln(x)}{x^n} \to 0$ en $+\infty$ et $x^n\ln(x) \to 0$ en $0^+$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
