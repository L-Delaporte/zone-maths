/**
 * Cours TA6 : primitives et équations différentielles. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const INK = 'var(--text-main, #0f172a)', GRIS = 'var(--text-muted, #64748b)', FOND = 'var(--bg-surface, #ffffff)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', ORANGE = 'var(--fig-orange, #b45309)';
  const n1 = (v) => Math.round(v * 10) / 10;
  const fig = (w, h, label, body) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${body}</svg>`;
  /** Texte avec un contour de la couleur du fond : il reste lisible sur un trait. a : start, middle ou end */
  const T = (x, y, s, c = INK, a = 'middle', t = 14) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${a}" font-size="${t}" font-weight="700" fill="${c}" stroke="${FOND}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${String(s).replace(/-(?=\d)/g, '−')}</text>`;
  const L = (x1, y1, x2, y2, c = INK, w = 2, d = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''} stroke-linecap="round"/>`;
  const trait = (P, c) => `<polyline points="${P.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
  const point = (x, y, c) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="4" fill="${c}"/>`;
  const axeX = (x1, x2, y) => L(x1, y, x2 - 4, y, INK, 1.6) + `<path d="M ${n1(x2 + 4)} ${n1(y)} l -9 -4.5 v 9 z" fill="${INK}"/>`;
  const axeY = (x, y1, y2) => L(x, y1, x, y2 + 4, INK, 1.6) + `<path d="M ${n1(x)} ${n1(y2 - 4)} l -4.5 9 h 9 z" fill="${INK}"/>`;
  /** Repère : x de x0 à x1, y de y0 à y1, un trait tous les px et py ; graduations de y au bord gauche, pour qu'aucune courbe ne les barre */
  const repere = ([x0, x1], [y0, y1], [px, py], h, label, dessin) => {
    const l = 290, X = (x) => 30 + (x - x0) * l / (x1 - x0), Y = (y) => 16 + (y1 - y) * h / (y1 - y0), ox = X(Math.max(0, x0)), oy = Y(Math.max(0, y0)), fr = (v) => String(v).replace('.', ',');
    const courbe = (f, c, a = x0, b = x1) => trait([...Array(61).keys()].map((i) => a + (b - a) * i / 60).filter((x) => f(x) >= y0 - 1e-9 && f(x) <= y1 + 1e-9).map((x) => [X(x), Y(f(x))]), c);
    let s = '', g = '';
    for (let x = Math.ceil(x0 / px) * px; x <= x1; x += px) { s += L(X(x), Y(y0), X(x), Y(y1), GRIS, 0.4); if (Math.abs(x) > 1e-9) g += T(X(x), oy + 17, fr(n1(x)), GRIS, 'middle', 12); }
    for (let y = Math.ceil(y0 / py) * py; y <= y1; y += py) { s += L(X(x0), Y(y), X(x1), Y(y), GRIS, 0.4); g += T(X(x0) - 7, Y(y) + 4, fr(y), GRIS, 'end', 12); }
    return fig(330, h + 40, label, s + axeX(X(x0), X(x1), oy) + axeY(ox, Y(y0), Y(y1)) + dessin({ X, Y, courbe }) + g);
  };

  // Trois primitives de 2x : décalage vertical, tangentes parallèles en une même abscisse
  const PRIMITIVES = repere([-2.5, 3.7], [-3, 7], [1, 1], 290, 'Trois paraboles de même forme, décalées verticalement : y = x² + 2 en rouge, y = x² et y = x² − 2 en bleu. La courbe rouge passe par le point A(1 ; 3). À l\'abscisse 1, les tangentes aux trois courbes sont parallèles : leur pente est 2.',
    ({ X, Y, courbe }) => L(X(1), Y(-2.4), X(1), Y(4.6), GRIS, 1.4, '4 4') + [2, 0, -2].map((k) => courbe((x) => x * x + k, k > 1 ? ROUGE : BLEU, -2.2, 2.2) + L(X(0.4), Y(k - 0.2), X(1.6), Y(k + 2.2), VERT, 2.4) + T(X(2.3), Y(4.84 + k) + 5, k ? `x² ${k < 0 ? '−' : '+'} 2` : 'x²', k > 1 ? ROUGE : BLEU, 'start')).join('')
      + point(X(1), Y(3), ROUGE) + T(X(1) - 9, Y(3) - 5, 'A', ROUGE, 'end'));

  // Allure des solutions de y' = ay, selon les signes de a et de C
  const allure = (dx, a) => {
    const X = (x) => dx + 75 + 32 * x, Y = (y) => 118 - 19 * y, cote = X(a > 0 ? -1.25 : 1.35);
    const courbe = (k) => trait([...Array(41).keys()].map((i) => -2 + i / 10).filter((x) => Math.abs(k) * Math.exp(a * x) <= 4.4).map((x) => [X(x), Y(k * Math.exp(a * x))]), k > 0 ? BLEU : ORANGE);
    return axeX(X(-2.2), X(2.2), Y(0)) + axeY(X(0), Y(-4.6), Y(4.6)) + [1, 2.2, -1, -2.2].map(courbe).join('') + T(X(0), 14, a > 0 ? 'a &gt; 0' : 'a &lt; 0') + T(cote, Y(3.1), 'C &gt; 0', BLEU) + T(cote, Y(-3.5), 'C &lt; 0', ORANGE);
  };
  const ALLURES = fig(330, 212, 'Deux repères côte à côte, avec des courbes de fonctions C fois exponentielle de ax. À gauche, a est positif : les courbes partent très près de l\'axe des abscisses, puis s\'en éloignent, vers le haut si C est positif, vers le bas si C est négatif. À droite, a est négatif : les courbes se rapprochent de l\'axe des abscisses.', allure(5, 0.8) + allure(175, -0.8));

  // Solutions de y' = -y + 2 autour de la solution constante
  const FAISCEAU = repere([-0.7, 5], [-2, 6], [1, 1], 230, 'Cinq solutions de y\' = −y + 2. La solution constante y = 2 est une droite horizontale en pointillés verts. Deux courbes sont au-dessus et descendent vers elle : la plus haute, en rouge, passe par le point (0 ; 5). Deux courbes sont au-dessous et montent vers elle. Aucune ne traverse la droite.',
    ({ X, Y, courbe }) => L(X(-0.7), Y(2), X(5), Y(2), VERT, 2.4, '7 5') + [3, 1.4, -1.4, -3].map((k) => courbe((x) => k * Math.exp(-x) + 2, k > 2 ? ROUGE : BLEU)).join('') + point(X(0), Y(5), ROUGE) + T(X(0) + 10, Y(5) + 1, 'y(0) = 5', ROUGE, 'start') + T(X(4.4), Y(2) - 14, 'y = 2', VERT));

  // Méthode d'Euler pour y' = y, y(0) = 1, pas 0,5
  const PAS = [[0, 1], [0.5, 1.5], [1, 2.25], [1.5, 3.375], [2, 5.0625]];
  const EULER = repere([0, 2.3], [0, 8], [0.5, 1], 230, 'Courbe de la solution exacte de y\' = y avec y(0) = 1, en bleu, et ligne brisée de la méthode d\'Euler avec un pas de 0,5, en orange. La ligne brisée passe par (0 ; 1), (0,5 ; 1,5), (1 ; 2,25), (1,5 ; 3,375) et (2 ; 5,0625). Elle part du même point que la courbe, puis s\'en écarte de plus en plus, par le dessous.',
    ({ X, Y, courbe }) => courbe(Math.exp, BLEU) + trait(PAS.map(([x, y]) => [X(x), Y(y)]), ORANGE) + PAS.map(([x, y]) => point(X(x), Y(y), ORANGE)).join('') + T(X(1.68), Y(6.3), 'solution exacte', BLEU, 'end') + T(X(1.8), Y(2), 'Euler, h = 0,5', ORANGE));

  const PYTHON = '\n\n```python\n' + [
    'def euler(a, b, x0, y0, h, n):',
    '    x, y = x0, y0',
    '    for i in range(n):',
    '        y = y + h * (a * y + b)',
    '        x = x + h',
    '    return x, y',
    '',
    'print(euler(3, 6, 0, 5, 0.001, 1000))'
  ].join('\n') + '\n```\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TA6'] || {};
  window.MATHS_COURSES['TA6'] = {
    title: 'TA6 : Primitives et équations différentielles linéaires',
    domain: 'Analyse et Fonctions',
    intro: r`Un train freine. Quelle distance parcourt-il avant de s'arrêter ? On connaît sa vitesse à chaque instant : c'est la dérivée de la distance. Il faut donc **remonter** de la dérivée à la fonction.

Parfois, on connaît seulement un lien entre les deux. Un café chaud refroidit vite, un café tiède refroidit lentement.

**La question du chapitre :** comment retrouver une fonction à partir de sa dérivée, ou d'une égalité qui les relie ?`,
    prerequis: [
      { id: '1A3', pour: 'dériver une fonction, lire ses variations dans le signe de sa dérivée' },
      { id: '1A4', pour: 'calculer avec l\'exponentielle, dériver $e^{ax+b}$' },
      { id: 'TA5', pour: 'propriétés et dérivée du logarithme' },
      { id: 'TA8', pour: 'dériver une fonction composée' },
      { id: 'TA9', pour: 'dérivées de sinus et de cosinus' }
    ],
    objectives: [
      'Contrôler une primitive en dérivant, et trouver celle qui vérifie une condition.',
      'Donner les primitives des fonctions usuelles et des formes composées.',
      'Résoudre $y\' = ay$, $y\' = ay + b$ et $y\' = ay + f$.',
      'Modéliser une évolution par une équation différentielle.',
      'Démontrer que deux primitives diffèrent d\'une constante, et résoudre $y\' = ay$.',
      'Programmer la méthode d\'Euler.'
    ],
    keyPoints: [
      {
        title: '1. Qu\'est-ce qu\'une primitive ?',
        content: r`:::idee
Chercher une primitive, c'est dériver **à l'envers** : quelle fonction a pour dérivée $2x$ ?
:::

:::definition
Une **primitive** de $f$ sur un intervalle $I$ est une fonction $F$, dérivable sur $I$, telle que $F' = f$. C'est une solution de l'équation $y' = f$.
:::

:::exemple
$F(x) = x^2$ est une primitive de $f(x) = 2x$ sur $\mathbb{R}$, car $F'(x) = 2x$. La fonction $x \mapsto x^2 + 5$ en est une autre.
:::

:::theoreme Existence (admis)
Toute fonction **continue** sur un intervalle y admet des primitives. On ne peut pas toujours les écrire avec les fonctions usuelles : c'est impossible pour $x \mapsto e^{-x^2}$.
:::

:::question $\dfrac{x^2}{2}e^x$ est-elle une primitive de $xe^x$ ?
Non : sa dérivée est $xe^x + \dfrac{x^2}{2}e^x$. Une primitive d'un produit n'est **pas** le produit des primitives.
:::`
      },
      {
        title: '2. Toutes les primitives d\'une même fonction',
        content: r`:::propriete
Soit $F$ une primitive de $f$ sur un intervalle $I$.
• Les primitives de $f$ sur $I$ sont les fonctions $x \mapsto F(x) + C$, avec $C$ réel.
• Une seule prend une valeur donnée $y_0$ en un point donné $x_0$ de $I$.
:::

Voici trois primitives de $x \mapsto 2x$.

` + PRIMITIVES + r`

On passe d'une courbe à l'autre par un décalage vertical : à une même abscisse, les tangentes ont la même pente. Une seule courbe passe par $A(1 ; 3)$.

:::exemple Une condition fixe la constante
Les primitives de $2x$ sont $F(x) = x^2 + C$. Si $F(1) = 3$, alors $1 + C = 3$, donc $C = 2$ et $F(x) = x^2 + 2$.
:::

:::demonstration Deux primitives diffèrent d'une constante
1. Soient $F$ et $G$ deux primitives de $f$ sur $I$. On pose $H = G - F$.
2. $H$ est dérivable sur $I$ et $H' = G' - F' = f - f = 0$.
3. Sur un **intervalle**, une fonction de dérivée nulle est constante : $H = C$, donc $G = F + C$.
4. Réciproquement, $(F + C)' = F' = f$ : toute fonction $F + C$ est une primitive de $f$.
:::

:::question Pourquoi faut-il un intervalle ?
Sur $]-\infty ; 0[ \, \cup \, ]0 ; +\infty[$, on peut ajouter $1$ à gauche de $0$ et $5$ à droite : la dérivée ne change pas, mais la constante n'est pas la même partout.
:::`
      },
      {
        title: '3. Les primitives à connaître',
        content: r`C'est le tableau des dérivées, lu à l'envers.

| Fonction | Une primitive | Sur |
|:-:|:-:|:-:|
| $x^n$, $n \in \mathbb{N}$ | $\dfrac{x^{n+1}}{n+1}$ | $\mathbb{R}$ |
| $\dfrac{1}{x^n}$, $n \ge 2$ | $-\dfrac{1}{(n-1)x^{n-1}}$ | $]0 ; +\infty[$ |
| $\dfrac{1}{x}$ | $\ln(x)$ | $]0 ; +\infty[$ |
| $\dfrac{1}{\sqrt{x}}$ | $2\sqrt{x}$ | $]0 ; +\infty[$ |
| $e^{ax+b}$, $a \neq 0$ | $\dfrac{1}{a}e^{ax+b}$ | $\mathbb{R}$ |
| $\cos(x)$ | $\sin(x)$ | $\mathbb{R}$ |
| $\sin(x)$ | $-\cos(x)$ | $\mathbb{R}$ |

• Sur $]-\infty ; 0[$, la deuxième ligne vaut aussi, et une primitive de $\dfrac{1}{x}$ est $\ln(-x)$.
• Pour $\dfrac{1}{x} = x^{-1}$, la formule de $x^n$ ne marche pas : on diviserait par $0$.

:::propriete
Si $F' = f$ et $G' = g$, alors $F + G$ est une primitive de $f + g$, et $kF$ une primitive de $kf$ ($k$ réel).
:::

:::exemple
Sur $]0 ; +\infty[$, une primitive de $6x^2 + \dfrac{3}{x}$ est $6 \times \dfrac{x^3}{3} + 3\ln(x) = 2x^3 + 3\ln(x)$.
:::`
      },
      {
        title: '4. Reconnaître une forme composée',
        content: r`:::idee
La dérivée de $v(u(x))$ est $u'(x) \times v'(u(x))$. À l'envers, une primitive de $u' \times (v' \circ u)$ est $v \circ u$ : on cherche une expression $u(x)$ **et** sa dérivée $u'(x)$ en facteur.
:::

| Forme | Une primitive | Condition |
|:-:|:-:|:-:|
| $u'u^n$, $n \in \mathbb{N}$ | $\dfrac{u^{n+1}}{n+1}$ | |
| $u'e^u$ | $e^u$ | |
| $\dfrac{u'}{u}$ | $\ln(u)$ | $u > 0$ |
| $\dfrac{u'}{\sqrt{u}}$ | $2\sqrt{u}$ | $u > 0$ |

:::exemple
Pour $xe^{x^2}$, on pose $u(x) = x^2$. Alors $u'(x) = 2x$ : il manque le **nombre** $2$. On le fait apparaître : $xe^{x^2} = \dfrac{1}{2} \times 2xe^{x^2}$ a pour primitive $\dfrac{1}{2}e^{x^2}$.
:::

:::question Peut-on corriger de la même façon $e^{x^2}$ ?
Non : il manque $2x$, et ce n'est pas un nombre. En dérivant $\dfrac{1}{2x}e^{x^2}$, on ne retrouve pas $e^{x^2}$.
:::

:::remarque
Si $u$ ne s'annule pas sur l'intervalle, la première ligne vaut aussi pour $n \le -2$, et $\dfrac{u'}{u}$ a pour primitive $\ln(\lvert u \rvert)$.
:::`
      },
      {
        title: '5. L\'équation $y\' = ay$',
        content: r`:::idee
Plus une population est nombreuse, plus elle augmente vite. Le modèle le plus simple : sa vitesse $y'$ est **proportionnelle** à son effectif $y$.
:::

L'inconnue de cette **équation différentielle** est une fonction, notée $y$. L'égalité doit être vraie pour tout $x$.

:::theoreme
Soit $a$ un réel. Les solutions sur $\mathbb{R}$ de $y' = ay$ sont les fonctions $x \mapsto Ce^{ax}$, avec $C$ réel. Une seule vérifie $y(x_0) = y_0$.
:::

:::exemple
Les solutions de $y' = 2y$ sont $y(x) = Ce^{2x}$. Si $y(0) = 3$, alors $C = 3$ et $y(x) = 3e^{2x}$.
:::

` + ALLURES + r`

Le signe de $C$ dit de quel côté de l'axe des abscisses est la courbe. Le signe de $a$ dit si elle s'en éloigne ou s'en rapproche quand $x$ augmente.

:::demonstration Pourquoi il n'y a pas d'autre solution
1. $f(x) = Ce^{ax}$ convient : $f'(x) = aCe^{ax} = af(x)$.
2. Soit $f$ une solution. On pose $g(x) = f(x)e^{-ax}$.
3. $g'(x) = f'(x)e^{-ax} - af(x)e^{-ax}$. Or $f'(x) = af(x)$, donc $g'(x) = 0$.
4. $g$ est donc constante : $f(x)e^{-ax} = C$. On multiplie par $e^{ax}$ : $f(x) = Ce^{ax}$.
:::

La somme de deux solutions est une solution. Le produit d'une solution par un nombre aussi.

:::question Résout-on $y' = 2x$ comme $y' = 2y$ ?
Non. Dans $y' = 2x$, la dérivée est connue : on cherche des primitives, $y = x^2 + C$. Dans $y' = 2y$, elle dépend de $y$ : $y = Ce^{2x}$.
:::`
      },
      {
        title: '6. L\'équation $y\' = ay + b$',
        content: r`:::idee
On cherche d'abord une solution **constante**. Sa dérivée est nulle : $0 = ay + b$, donc $y = -\dfrac{b}{a}$.
:::

:::theoreme
Soit $a \neq 0$. Les solutions sur $\mathbb{R}$ de $y' = ay + b$ sont les fonctions $x \mapsto Ce^{ax} - \dfrac{b}{a}$, avec $C$ réel. Une seule vérifie $y(x_0) = y_0$.
:::

:::exemple
Pour $y' = -y + 2$, la solution constante est $2$. Les solutions sont $y(x) = Ce^{-x} + 2$. Si $y(0) = 5$, alors $C + 2 = 5$, donc $C = 3$.
:::

` + FAISCEAU + r`

Ici $a < 0$ : les solutions se rapprochent de la solution constante. Leur limite en $+\infty$ est $2$, quelle que soit la valeur initiale.

:::demonstration
1. On note $p = -\dfrac{b}{a}$, donc $b = -ap$. L'égalité $f' = af + b$ s'écrit $f' = a(f - p)$.
2. Comme $p$ est constant, $f' = (f - p)'$. Donc $f$ est solution si et seulement si $f - p$ est solution de $y' = ay$ : $f(x) - p = Ce^{ax}$.
:::

:::question Si $y(0) = 5$, a-t-on toujours $C = 5$ ?
Seulement pour $y' = ay$. La condition porte sur la solution **complète** : ici, $y(0) = C + 2$.
:::`
      },
      {
        title: '7. L\'équation $y\' = ay + f$',
        content: r`Ici, $f$ est une fonction continue sur un intervalle. L'énoncé donne une solution particulière, ou dit sous quelle forme la chercher.

:::propriete
Si $g$ est **une** solution de $y' = ay + f$, les solutions sont les fonctions $x \mapsto Ce^{ax} + g(x)$, avec $C$ réel.
:::

:::exemple
Soit $(E) : y' = y - x$ et $g(x) = x + 1$. On vérifie : $g'(x) = 1$ et $g(x) - x = 1$, donc $g$ est solution. Les solutions de $(E)$ sont $y(x) = Ce^x + x + 1$.
:::

On le démontre comme dans la partie 6 : $h$ est solution si et seulement si $h - g$ est solution de $y' = ay$.`
      },
      {
        title: '8. Approcher une solution : la méthode d\'Euler',
        content: r`:::idee
Près d'un point, une courbe est presque confondue avec sa tangente. On avance donc par petits pas, en suivant la tangente.
:::

:::methode
On choisit un pas $h$. À chaque étape :
$$y(x + h) \approx y(x) + h \times y'(x)$$
L'équation donne $y'(x)$ : c'est $ay(x) + b$ pour $y' = ay + b$, et $f(x)$ pour $y' = f$.
:::

` + EULER + r`

:::exemple
Ici, $y' = y$, $y(0) = 1$ et $h = 0{,}5$.
• Premier pas : $1 + 0{,}5 \times 1 = 1{,}5$.
• Deuxième pas : $1{,}5 + 0{,}5 \times 1{,}5 = 2{,}25$, donc $y(1) \approx 2{,}25$. La valeur exacte est $e \approx 2{,}72$.
:::

En Python, pour $y' = 3y + 6$ et $y(0) = 5$ :` + PYTHON + r`On obtient $y(1) \approx 137{,}97$. La valeur exacte est $7e^3 - 2 \approx 138{,}60$. Un pas plus petit donne un résultat plus précis, avec plus d'étapes.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver la primitive qui vérifie une condition',
        example: r`Soit $f(x) = 3x^2 - \dfrac{4}{x^2}$ sur $]0 ; +\infty[$. Déterminer la primitive $F$ de $f$ telle que $F(1) = 2$.`,
        steps: [
          r`**Chercher une primitive de chaque terme, puis ajouter $C$.** $F(x) = x^3 + \dfrac{4}{x} + C$.`,
          r`**Utiliser la condition.** $F(1) = 1 + 4 + C = 2$, donc $C = -3$.`,
          r`**Conclure et contrôler.** $F(x) = x^3 + \dfrac{4}{x} - 3$. En dérivant, on retrouve $f(x)$.`
        ]
      },
      {
        title: 'Méthode : Trouver une primitive d\'une forme composée',
        example: r`Déterminer une primitive sur $\mathbb{R}$ de $f(x) = \dfrac{x}{x^2 + 1}$ et de $h(x) = 3x(x^2 + 1)^4$.`,
        steps: [
          r`**Choisir $u$.** C'est souvent le dénominateur, l'exposant ou la parenthèse.`,
          r`**Traiter $f$, forme $\dfrac{u'}{u}$.** $u(x) = x^2 + 1 > 0$ et $u'(x) = 2x$, donc $f = \dfrac{1}{2} \times \dfrac{u'}{u}$ et $F(x) = \dfrac{1}{2}\ln(x^2 + 1)$.`,
          r`**Traiter $h$, forme $u'u^n$.** $u(x) = x^2 + 1$, donc $h = \dfrac{3}{2}u'u^4$ et $H(x) = \dfrac{3}{2} \times \dfrac{(x^2 + 1)^5}{5} = \dfrac{3(x^2 + 1)^5}{10}$.`,
          r`**Contrôler en dérivant.** $H'(x) = \dfrac{3 \times 5 \times 2x(x^2 + 1)^4}{10} = h(x)$.`
        ]
      },
      {
        title: 'Méthode : Résoudre $y\' = ay + b$ avec une condition initiale',
        example: r`Résoudre $y' - 3y = 6$ avec $y(0) = 5$.`,
        steps: [
          r`**Isoler $y'$.** $y' = 3y + 6$.`,
          r`**Chercher la solution constante.** $0 = 3y + 6$ donne $y = -2$.`,
          r`**Écrire toutes les solutions.** $y(x) = Ce^{3x} - 2$.`,
          r`**Utiliser la condition.** $y(0) = C - 2 = 5$, donc $C = 7$.`,
          r`**Conclure et contrôler.** $y(x) = 7e^{3x} - 2$. On a bien $y'(x) = 21e^{3x} = 3y(x) + 6$.`
        ]
      },
      {
        title: 'Méthode : Résoudre $y\' = ay + f$ avec une solution affine',
        example: r`Soit $(E) : y' = 3y - 9x$. Trouver une solution affine, puis la solution telle que $y(0) = 5$.`,
        steps: [
          r`**Remplacer $y$ par $mx + p$.** On obtient $m = 3(mx + p) - 9x$, soit $m = (3m - 9)x + 3p$.`,
          r`**Identifier.** C'est vrai pour tout $x$ : $3m - 9 = 0$ et $3p = m$. Donc $m = 3$ et $p = 1$.`,
          r`**Écrire toutes les solutions.** $y(x) = Ce^{3x} + 3x + 1$.`,
          r`**Utiliser la condition et conclure.** $y(0) = C + 1 = 5$, donc $C = 4$ et $y(x) = 4e^{3x} + 3x + 1$.`
        ]
      },
      {
        title: 'Méthode : Modéliser un refroidissement',
        example: r`Un café à $70$ °C est posé dans une pièce à $20$ °C. Sa température $\theta(t)$, en °C ($t$ en minutes), vérifie $\theta' = -0{,}05(\theta - 20)$. Quand atteint-il $45$ °C ?`,
        steps: [
          r`**Développer.** $\theta' = -0{,}05\theta + 1$ : la solution constante est $20$.`,
          r`**Écrire la solution.** $\theta(t) = Ce^{-0{,}05t} + 20$ et $\theta(0) = 70$, donc $C = 50$.`,
          r`**Résoudre $\theta(t) = 45$.** $50e^{-0{,}05t} = 25$, donc $e^{-0{,}05t} = \dfrac{1}{2}$ et $t = 20\ln(2) \approx 13{,}86$.`,
          r`**Conclure.** Il faut environ $14$ minutes. La température tend ensuite vers celle de la pièce.`
        ]
      }
    ],
    traps: [
      r`La solution constante de $y' = ay + b$ est $-\dfrac{b}{a}$, et non $\dfrac{b}{a}$ : elle vérifie $0 = ay + b$.`,
      r`Une primitive de $e^{3x}$ est $\dfrac{1}{3}e^{3x}$, et non $3e^{3x}$ : c'est en dérivant qu'on multiplie par $3$.`,
      r`Une primitive de $\sin(x)$ est $-\cos(x)$, et non $\cos(x)$ : on contrôle le signe en dérivant.`
    ],
    recap: [
      r`$F$ est une primitive de $f$ si $F' = f$ : on contrôle en dérivant.`,
      r`Sur un intervalle, deux primitives de $f$ diffèrent d'une **constante**. Une condition en choisit une seule.`,
      r`$u'u^n$, $u'e^u$ et $\dfrac{u'}{u}$ ont pour primitives $\dfrac{u^{n+1}}{n+1}$, $e^u$ et $\ln(u)$ (si $u > 0$).`,
      r`$y' = ay$ a pour solutions $Ce^{ax}$.`,
      r`Pour $y' = ay + b$, on **ajoute** la solution constante, $-\dfrac{b}{a}$. Pour $y' = ay + f$, on ajoute une solution particulière.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
