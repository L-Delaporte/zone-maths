/**
 * Cours TA3 : limites de fonctions, continuité, théorème des valeurs intermédiaires. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, repere, L, rect, cercle, point } = window.MathsGenerators.atelierFigures;
  const TIRETS = { c: C.orange, w: 2, d: '6 4' };

  /** Droites x = c et y = d en pointillés, coupées devant les nombres des axes */
  const vert = (X, Y, c, a, b) => L(X(c), Y(a), X(c), Y(0) + 17, TIRETS) + L(X(c), Y(0) + 3, X(c), Y(b), TIRETS);
  const hor = (X, Y, d, a, b) => L(X(a), Y(d), X(0) - 17, Y(d), TIRETS) + L(X(0) - 3, Y(d), X(b), Y(d), TIRETS);

  // f(x) = 1 + 4/x et la bande ]0,5 ; 1,5[
  const BANDE = repere({
    x: [0, 16], y: [-1, 5], pasX: 2, pasY: 1, courbes: [{ f: (x) => 1 + 4 / x, nom: 'f', c: C.bleu, de: 0.5 }],
    plus: ({ X, Y }) => rect(X(0), Y(1.5), X(16) - X(0), Y(0.5) - Y(1.5), { fond: C.vert, f: 0.18, c: 'none' }) + L(X(0), Y(1), X(16), Y(1), TIRETS),
    dit: 'Courbe de la fonction f définie par f(x) = 1 + 4/x, pour x entre 1 et 16. Elle descend en se rapprochant de la droite horizontale en pointillés, à la hauteur 1. Une bande horizontale est coloriée entre les hauteurs 0,5 et 1,5. La courbe entre dans la bande à l\'abscisse 8 et n\'en sort plus.'
  });

  // f(x) = 2x / (x - 1)
  const ASYMPTOTES = repere({
    x: [-5, 7], y: [-4, 8], pasX: 1, pasY: 2,
    courbes: [{ f: (x) => (2 * x) / (x - 1), c: C.bleu, a: 0.99 }, { f: (x) => (2 * x) / (x - 1), nom: 'f', c: C.bleu, de: 1.01 }],
    plus: ({ X, Y }) => vert(X, Y, 1, -4, 8) + hor(X, Y, 2, -5, 7),
    dit: 'Courbe de la fonction f définie par f(x) = 2x/(x − 1), en deux morceaux. La droite verticale x = 1 et la droite horizontale y = 2 sont en pointillés. À gauche de 1, la courbe part de la droite horizontale et plonge vers le bas en se rapprochant de la droite verticale. À droite de 1, elle descend depuis le haut, tout près de la droite verticale, puis se rapproche de la droite horizontale.'
  });

  // saut en 2 : x/2 + 1 puis x/2 + 3
  const SAUT = repere({
    x: [-1, 5], y: [-1, 6], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => x / 2 + 1, c: C.bleu, a: 2 }, { f: (x) => x / 2 + 3, c: C.bleu, de: 2 }],
    plus: ({ X, Y }) => hor(X, Y, 3, -1, 5) + cercle(X(2), Y(2), 4.5, { fond: C.fond, f: 1, c: C.bleu, w: 2 }) + point([X(2), Y(4)], C.bleu),
    dit: 'Courbe d\'une fonction en deux morceaux de droites. Le premier monte jusqu\'au point (2 ; 2), marqué d\'un rond vide. Le second part du point (2 ; 4), marqué d\'un rond plein. La droite horizontale en pointillés, à la hauteur 3, passe entre les deux morceaux sans toucher la courbe.'
  });

  // TVI : trois solutions de f(x) = 3 sur [0 ; 6]
  const G3 = (x) => 3 + 0.2 * (x - 1) * (x - 3) * (x - 5);
  const TVI = repere({
    x: [-1, 7], y: [-1, 7], pasX: 1, pasY: 1, courbes: [{ f: G3, nom: 'f', c: C.bleu, de: 0, a: 6 }],
    plus: ({ X, Y }) => hor(X, Y, 3, -1, 7) + [1, 3, 5].map((x) => L(X(x), Y(3), X(x), Y(0), { c: C.vert, w: 1.5, d: '3 3' }) + point([X(x), Y(3)], C.vert)).join('') + point([X(0), Y(0)], C.bleu) + point([X(6), Y(6)], C.bleu),
    dit: 'Courbe d\'une fonction f continue sur l\'intervalle [0 ; 6], du point (0 ; 0) au point (6 ; 6). Elle monte, redescend un peu, puis remonte. La droite horizontale en pointillés, à la hauteur 3, la coupe en trois points, d\'abscisses 1, 3 et 5.'
  });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA3'] || {};
  window.MATHS_COURSES['TA3'] = {
    title: 'TA3 : Limites de fonctions, continuité et TVI',
    domain: 'Analyse et Fonctions',
    intro: r`À 8 h, il fait $4$ °C. À 14 h, il fait $15$ °C. La température varie sans saut : à un moment, il a donc fait $10$ °C. Le prix d'un colis, lui, saute de $5$ € à $8$ € au-delà de $1$ kg : jamais $6$ €.

**La question du chapitre :** que fait une fonction au bord de son ensemble de définition, et comment être sûr qu'une équation a une solution sans savoir la résoudre ?`,
    prerequis: [
      { id: 'TA2', pour: 'limites de suites, opérations, formes indéterminées' },
      { id: '1A3', pour: 'dérivée et tableau de variations' },
      { id: '1A4', pour: 'fonction exponentielle' }
    ],
    objectives: [
      'Traduire une limite par des intervalles ou une asymptote.',
      'Calculer une limite, lever une forme indéterminée.',
      'Reconnaître une fonction continue.',
      'Démontrer qu\'une équation $f(x) = k$ a une solution, et une seule.',
      'Encadrer une solution par dichotomie.',
      'Démontrer les limites de $e^x$ et la croissance comparée.'
    ],
    keyPoints: [
      {
        title: '1. Limite en l\'infini et asymptote horizontale',
        content: r`:::idee
$f(x)$ est aussi proche de la limite qu'on le veut, **pourvu que $x$ soit assez grand**.
:::

:::definition Limite en $+\infty$
• $\lim\limits_{x \to +\infty} f(x) = \ell$ : tout intervalle ouvert contenant $\ell$ contient toutes les valeurs $f(x)$ pour $x$ assez grand.
• $\lim\limits_{x \to +\infty} f(x) = +\infty$ : de même avec tout intervalle $]M ; +\infty[$.

« Pour $x$ assez grand » signifie : pour tous les $x$ d'un intervalle $]A ; +\infty[$.
:::

Limite égale à $-\infty$ : on prend les intervalles $]-\infty ; M[$. Limite en $-\infty$ : on prend les $x$ d'un intervalle $]-\infty ; A[$.

:::definition Asymptote horizontale
Si $f(x) \to \ell$ en $+\infty$ (ou en $-\infty$), la droite d'équation $y = \ell$ est **asymptote horizontale** à la courbe en $+\infty$ (ou en $-\infty$).
:::

:::exemple
Soit $f(x) = 1 + \dfrac{4}{x}$ sur $]0 ; +\infty[$. L'écart entre $f(x)$ et $1$ est $\dfrac{4}{x}$.
Pour que $f(x)$ soit dans $]0{,}5 ; 1{,}5[$, il faut $\dfrac{4}{x} < 0{,}5$, soit $x > 8$.
:::

` + BANDE + r`

Après $8$, la courbe reste dans la bande. Pour une bande plus étroite, il faut aller plus loin, mais c'est toujours possible. Donc $f(x) \to 1$, et la droite $y = 1$ est asymptote.

Une limite, si elle existe, est **unique**. Mais $\sin(x)$, qui oscille sans fin, n'en a pas.

:::question Une courbe peut-elle couper son asymptote horizontale ?
Oui. $\dfrac{\sin(x)}{x}$ tend vers $0$ en $+\infty$ et s'annule pourtant une infinité de fois.
:::`
      },
      {
        title: '2. Limite en un réel et asymptote verticale',
        content: r`:::definition Limite en $a$
Le réel $a$ est dans l'ensemble de définition de $f$, ou au bord.
• $\lim\limits_{x \to a} f(x) = +\infty$ : tout intervalle $]M ; +\infty[$ contient toutes les valeurs $f(x)$ pour $x$ assez proche de $a$.
• De même pour $-\infty$ et pour un réel $\ell$.

« Pour $x$ assez proche de $a$ » signifie : pour tous les $x$ de l'ensemble de définition situés dans un intervalle $]a - r ; a + r[$, avec $r > 0$.
:::

**À droite de $a$** ($x \to a^+$), on ne regarde que les $x > a$. **À gauche** ($x \to a^-$), que les $x < a$.

:::definition Asymptote verticale
Si $f(x)$ tend vers $+\infty$ ou $-\infty$ en $a$, à gauche ou à droite, la droite d'équation $x = a$ est **asymptote verticale** à la courbe.
:::

:::exemple
$f(x) = \dfrac{2x}{x - 1}$. En $1$, le numérateur tend vers $2$, le dénominateur vers $0$.
• Si $x > 1$, le dénominateur est positif : $f(x) \to +\infty$ en $1^+$.
• Si $x < 1$, il est négatif : $f(x) \to -\infty$ en $1^-$.
:::

` + ASYMPTOTES + r`

Deux asymptotes : $x = 1$, verticale, et $y = 2$, horizontale.

:::question Pour quels $x$ a-t-on $\dfrac{1}{(x - 1)^2} > 100$ ?
Pour $0{,}9 < x < 1{,}1$, avec $x \neq 1$. On fait de même pour tout $M > 0$ : la limite en $1$ est $+\infty$.
:::`
      },
      {
        title: '3. Limites usuelles et opérations',
        content: r`:::propriete Limites à connaître
Pour tout entier $n \ge 1$ :

| | en $-\infty$ | en $+\infty$ |
|---|---|---|
| $x^n$ | $+\infty$ si $n$ est pair, $-\infty$ si $n$ est impair | $+\infty$ |
| $\dfrac{1}{x^n}$ | $0$ | $0$ |
| $\sqrt{x}$ | non définie | $+\infty$ |
| $e^x$ | $0$ | $+\infty$ |

De plus, $\dfrac{1}{x}$ tend vers $+\infty$ en $0^+$ et vers $-\infty$ en $0^-$.
:::

Les **opérations** (admises) suivent les règles des suites (TA2).

:::propriete Composition
Si $u(x) \to b$ quand $x \to a$, et si $g(X) \to c$ quand $X \to b$, alors $g(u(x)) \to c$ quand $x \to a$.
:::

:::exemple
En $+\infty$, $\dfrac{1 - 6x}{2x + 5} \to -3$, donc $e^{\frac{1 - 6x}{2x + 5}} \to e^{-3}$.
:::`
      },
      {
        title: '4. Lever une forme indéterminée',
        content: r`Quatre formes ne permettent pas de conclure : $\infty - \infty$, $0 \times \infty$, $\dfrac{\infty}{\infty}$ et $\dfrac{0}{0}$. On transforme alors l'écriture.

:::methode
• **Polynômes et quotients, à l'infini** : factoriser par la plus grande puissance de $x$. Seuls comptent les termes de plus haut degré.
• **Quotient avec $e^x$, en $+\infty$** : factoriser par $e^x$.
• **$\dfrac{0}{0}$ en un réel $a$** : factoriser par $x - a$, puis simplifier.
• **Différence avec une racine** : multiplier et diviser par la quantité conjuguée (TA2).
:::

:::exemple En $+\infty$
$$\frac{6x^2 - x}{3x^2 + 1} = \frac{6 - \frac{1}{x}}{3 + \frac{1}{x^2}} \to 2$$
:::

:::question Quelle est la limite de $\dfrac{2e^x - 7}{4e^x + 1}$ en $+\infty$ ?
On factorise par $e^x$ :
$$\frac{2 - 7e^{-x}}{4 + e^{-x}} \to \frac{1}{2}$$
:::

:::exemple Limite de $\dfrac{x^2 - x - 6}{x - 3}$ en $3$
C'est $\dfrac{0}{0}$. Pour $x \neq 3$ :
$$\frac{(x - 3)(x + 2)}{x - 3} = x + 2$$
La limite en $3$ est donc $5$.
:::

:::question Pour aller plus loin : qu'est-ce qu'une asymptote oblique ?
Si $f(x) - (mx + p) \to 0$ en $+\infty$, avec $m \neq 0$, la droite $y = mx + p$ est asymptote **oblique**.
:::`
      },
      {
        title: '5. Comparer et encadrer',
        content: r`:::theoreme Comparaison et gendarmes
En $+\infty$, en $-\infty$ ou en un réel :
• si $f(x) \ge g(x)$ et $g(x) \to +\infty$, alors $f(x) \to +\infty$ ;
• si $f(x) \le g(x)$ et $g(x) \to -\infty$, alors $f(x) \to -\infty$ ;
• si $g(x) \le f(x) \le h(x)$, et si $g$ et $h$ ont **la même** limite $\ell$, alors $f(x) \to \ell$.
:::

:::exemple
Pour $x > 0$, $5 - \dfrac{1}{x} \le 5 + \dfrac{\sin(x)}{x} \le 5 + \dfrac{1}{x}$. Les deux bornes tendent vers $5$ en $+\infty$, donc la limite est $5$.
:::

:::demonstration Limites de $e^x$ en $+\infty$ et en $-\infty$
1. Soit $g(x) = e^x - x$. Sa dérivée $e^x - 1$ est négative sur $]-\infty ; 0]$, positive sur $[0 ; +\infty[$. Le minimum de $g$ est $g(0) = 1$, donc $e^x > x$ pour tout réel $x$.
2. Par comparaison, $e^x \to +\infty$ en $+\infty$.
3. En $-\infty$, $e^x = \dfrac{1}{e^{-x}}$. Comme $-x \to +\infty$, on a $e^{-x} \to +\infty$, donc $e^x \to 0$.
:::`
      },
      {
        title: '6. Croissances comparées',
        content: r`:::idee
En $+\infty$, $e^x$ et $x^n$ tendent tous les deux vers $+\infty$. L'exponentielle l'emporte.
:::

:::propriete
Pour tout entier $n \ge 1$ :
$$\lim_{x \to +\infty} \frac{e^x}{x^n} = +\infty \qquad \lim_{x \to -\infty} x^n e^x = 0$$
Par inverse, $\dfrac{x^n}{e^x} = x^n e^{-x} \to 0$ en $+\infty$.
:::

:::demonstration
1. On sait que $e^t > t$ pour tout réel $t$. Soit $x > 0$ : on prend $t = \dfrac{x}{n + 1}$.
2. Les deux membres sont positifs. On les élève à la puissance $n + 1$ :
$$e^x > \left(\frac{x}{n + 1}\right)^{n+1} = \frac{x^{n+1}}{(n + 1)^{n+1}}$$
3. On divise par $x^n > 0$ : $\dfrac{e^x}{x^n} > \dfrac{x}{(n + 1)^{n+1}}$.
4. Le membre de droite tend vers $+\infty$, car $n$ est fixé. Par comparaison, $\dfrac{e^x}{x^n} \to +\infty$.
5. En $-\infty$, on pose $X = -x$ : $x^n e^x = (-1)^n \dfrac{X^n}{e^X} \to 0$.
:::`
      },
      {
        title: '7. Fonction continue',
        content: r`:::idee
La courbe d'une fonction continue se trace sans lever le crayon.
:::

:::definition
Soit $f$ une fonction définie sur un intervalle $I$, et $a$ un réel de $I$.
$f$ est **continue en $a$** si $\lim\limits_{x \to a} f(x) = f(a)$. Elle est continue sur $I$ si elle l'est en tout réel de $I$.
:::

` + SAUT + r`

:::contre-exemple
Pas de continuité en $2$ : à gauche, $f(x) \to 2$ (rond vide), mais $f(2) = 4$ (rond plein).
:::

:::propriete Fonctions usuelles
Polynômes, racine carrée, exponentielle, valeur absolue, sinus, cosinus, et leurs sommes, produits, quotients et composées, sont continus sur tout intervalle où ils sont définis.
:::

:::exemple Raccorder deux morceaux de courbe
Soit $f(x) = e^x + k$ si $x \le 0$, et $f(x) = 4 - x$ si $x > 0$. Pour quel $k$ est-elle continue en $0$ ?
$f(0) = 1 + k$, et la limite à droite est $4$. Donc $1 + k = 4$, soit $k = 3$.
:::

:::theoreme Dérivable, donc continue
Toute fonction dérivable sur $I$ est continue sur $I$. La réciproque est fausse : $|x|$ est continue en $0$, mais pas dérivable en $0$.
:::

:::question Quelle est la limite de $\dfrac{e^{4x} - 1}{x}$ en $0$ ?
C'est un nombre dérivé : $\dfrac{f(x) - f(0)}{x} \to f'(0)$, avec $f(x) = e^{4x}$. Comme $f'(x) = 4e^{4x}$, la limite est $4$.
:::

:::propriete Image d'une suite convergente
Si $u_n \to \ell$ et si $f$ est continue en $\ell$, alors $f(u_n) \to f(\ell)$. Si de plus $u_{n+1} = f(u_n)$, alors $f(\ell) = \ell$ (TA2).
:::

:::question Pour aller plus loin : comment prolonger une fonction par continuité ?
Si $f$ n'est pas définie en $a$ mais y a une limite finie $\ell$, poser $f(a) = \ell$ donne une fonction continue en $a$.
:::`
      },
      {
        title: '8. Le théorème des valeurs intermédiaires (TVI)',
        content: r`:::theoreme Valeurs intermédiaires (admis)
Soit $f$ une fonction **continue** sur $[a ; b]$. Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ a **au moins une** solution dans $[a ; b]$.
:::

` + TVI + r`

:::exemple
Ici $f(0) = 0$, $f(6) = 6$ et $3$ est entre les deux : l'équation $f(x) = 3$ a au moins une solution. La courbe en montre trois. Le théorème ne dit pas **combien**.
:::

:::question Et si $f$ n'est pas continue ?
Rien n'est garanti. Sur la figure de la partie 7, $f(0) = 1$ et $f(4) = 5$, mais $f(x) = 3$ n'a aucune solution.
:::

:::question $f$ est continue, $f(0) = 2$ et $f(5) = 7$. L'équation $f(x) = 9$ a-t-elle une solution dans $[0 ; 5]$ ?
On ne peut pas le savoir : $9$ n'est pas compris entre $2$ et $7$. La courbe peut dépasser $9$ puis redescendre, ou non.
:::`
      },
      {
        title: '9. Une seule solution : la stricte monotonie',
        content: r`:::corollaire Fonction strictement monotone
Si $f$ est **continue** et **strictement monotone** sur $[a ; b]$, alors pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ a **une unique** solution dans $[a ; b]$.
:::

La continuité donne l'existence, la stricte monotonie donne l'unicité.

:::propriete Intervalle ouvert ou non borné
Le résultat reste vrai en remplaçant $f(a)$ ou $f(b)$ par la **limite** de $f$ à cette borne, avec $k$ strictement compris entre les deux.
:::

:::exemple
$f(x) = e^x + 2x$ est continue et strictement croissante sur $\mathbb{R}$, car $f'(x) = e^x + 2 > 0$. Ses limites sont $-\infty$ et $+\infty$ : $f(x) = 10$ a une unique solution.
:::

Si $f$ change de sens, on raisonne flèche par flèche sur son tableau de variations.`
      },
      {
        title: '10. Encadrer une solution par dichotomie',
        content: r`On sait qu'une solution $\alpha$ existe dans $[a ; b]$. On coupe l'intervalle en deux, on garde la moitié qui contient $\alpha$, et on recommence.

:::propriete Nombre d'étapes
Après $n$ étapes, la longueur vaut $\dfrac{b - a}{2^n}$.
:::

:::question La longueur de départ est $1$. Combien d'étapes pour passer sous $0{,}01$ ?
Sept : $\dfrac{1}{2^6} \approx 0{,}016$ et $\dfrac{1}{2^7} \approx 0{,}008$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier une limite en un point et en déduire les asymptotes',
        example: r`Soit $f(x) = \dfrac{4x - 3}{x + 1}$, pour $x \neq -1$. Étudier ses limites en $-1$ et à l'infini.`,
        steps: [
          r`**Chercher la limite du numérateur en $-1$.** Il tend vers $-4 - 3 = -7$, négatif.`,
          r`**Étudier le signe du dénominateur.** $x + 1$ tend vers $0$, positif si $x > -1$, négatif si $x < -1$.`,
          r`**Conclure de chaque côté.** Par quotient, $\lim\limits_{x \to -1^+} f(x) = -\infty$ et $\lim\limits_{x \to -1^-} f(x) = +\infty$.`,
          r`**Étudier l'infini.** Pour $x \neq 0$, $f(x) = \dfrac{4 - \frac{3}{x}}{1 + \frac{1}{x}} \to 4$ en $+\infty$ et en $-\infty$.`,
          r`**Donner les asymptotes.** $x = -1$ (verticale) et $y = 4$ (horizontale).`
        ]
      },
      {
        title: 'Méthode : Lever une forme indéterminée par croissances comparées',
        example: r`Déterminer $\lim\limits_{x \to +\infty} (e^x - 5x^3)$.`,
        steps: [
          r`**Repérer la forme.** $e^x \to +\infty$ et $5x^3 \to +\infty$ : forme indéterminée $\infty - \infty$.`,
          r`**Factoriser par le terme le plus fort.** $e^x - 5x^3 = e^x\left(1 - \dfrac{5x^3}{e^x}\right)$.`,
          r`**Utiliser la croissance comparée.** $\dfrac{x^3}{e^x} \to 0$, donc la parenthèse tend vers $1$.`,
          r`**Conclure.** Par produit, la limite est $+\infty$.`
        ]
      },
      {
        title: 'Méthode : Justifier qu\'une équation a une unique solution',
        example: r`Soit $f(x) = x^3 + 2x$. Démontrer que $f(x) = 5$ a une unique solution $\alpha$ dans $[1 ; 2]$.`,
        steps: [
          r`**Dire que $f$ est continue.** $f$ est un polynôme.`,
          r`**Prouver la stricte monotonie.** $f'(x) = 3x^2 + 2 > 0$, donc $f$ est strictement croissante sur $[1 ; 2]$.`,
          r`**Situer $k$ entre les images des bornes.** $f(1) = 3 < 5 < 12 = f(2)$.`,
          r`**Conclure en citant le théorème.** D'après le corollaire du théorème des valeurs intermédiaires, $f(x) = 5$ a une unique solution $\alpha$ dans $[1 ; 2]$.`
        ]
      },
      {
        title: 'Méthode : Compter les solutions avec un tableau de variations',
        example: r`Combien de solutions l'équation $x + \dfrac{4}{x} = 5$ a-t-elle sur $]0 ; +\infty[$ ?`,
        steps: [
          r`**Dresser le tableau de $f(x) = x + \dfrac{4}{x}$.** $f'(x) = 1 - \dfrac{4}{x^2} = \dfrac{(x - 2)(x + 2)}{x^2}$ a le signe de $x - 2$, et $f(2) = 4$.

| $x$ | $0$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | $\Vert$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $\Vert +\infty$ | ↘ | $4$ | ↗ | $+\infty$ |`,
          r`**Raisonner flèche par flèche.** Sur $]0 ; 2]$, $f$ est continue, strictement décroissante, de $+\infty$ à $4$. Comme $5 > 4$, il y a une seule solution. De même sur $[2 ; +\infty[$.`,
          r`**Additionner et conclure.** L'équation a exactement deux solutions. On vérifie : ce sont $1$ et $4$.`
        ]
      },
      {
        title: 'Méthode : Encadrer une solution par dichotomie',
        example: r`$f(x) = x^3 + 2x$ est continue et strictement croissante. Encadrer la solution $\alpha$ de $f(x) = 5$ dans $[1 ; 2]$.`,
        steps: [
          r`**Calculer l'image du milieu, puis choisir une moitié.** $f$ est croissante : si $f(m) < 5$, alors $\alpha > m$ et on remplace $a$ par $m$ ; sinon, on remplace $b$ par $m$.

| $a$ | $b$ | $m$ | $f(m)$ |
|---|---|---|---|
| $1$ | $2$ | $1{,}5$ | $6{,}375$ |
| $1$ | $1{,}5$ | $1{,}25$ | $\approx 4{,}45$ |
| $1{,}25$ | $1{,}5$ | $1{,}375$ | $\approx 5{,}35$ |`,
          r`**Lire l'encadrement.** Trois étapes : $1{,}25 < \alpha < 1{,}375$.`,
          '**Continuer avec un programme.**\n```python\ndef f(x):\n    return x**3 + 2*x\n\na, b = 1, 2\nwhile b - a > 0.01:\n    m = (a + b) / 2\n    if f(m) < 5:\n        a = m\n    else:\n        b = m\nprint(a, b)\n```',
          r`**Conclure.** Il affiche $1{,}328125$ et $1{,}3359375$, donc $1{,}32 < \alpha < 1{,}34$. Si $f$ était **décroissante**, il faudrait écrire \`f(m) > 5\`.`.replace(/\\`/g, '`')
        ]
      }
    ],
    traps: [
      r`Une limite n'est pas toujours atteinte : $1 + \dfrac{4}{x}$ tend vers $1$ sans jamais valoir $1$.`,
      r`« $f(a) < 0 < f(b)$, donc $f$ s'annule » : il manque la **continuité**.`,
      r`Une fonction qui tend vers $+\infty$ n'est pas toujours croissante. $x + 3\sin(x) \ge x - 3$ tend vers $+\infty$, mais oscille.`
    ],
    recap: [
      r`Limite $\ell$ à l'infini : asymptote horizontale $y = \ell$. Limite infinie en $a$ : asymptote verticale $x = a$.`,
      r`**Croissances comparées** : $\dfrac{e^x}{x^n} \to +\infty$ en $+\infty$ et $x^n e^x \to 0$ en $-\infty$.`,
      r`**Continue en $a$** : $\lim\limits_{x \to a} f(x) = f(a)$. Dérivable, donc continue ; la réciproque est fausse.`,
      r`**TVI** : $f$ continue, $k$ entre $f(a)$ et $f(b)$ : au moins une solution. Avec la **stricte monotonie** : une seule.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
