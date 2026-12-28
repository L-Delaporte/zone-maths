/**
 * Cours 1A4 : la fonction exponentielle. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  // Dessin : couleurs et règles de js/atelier.js. Ces quelques fonctions sont ici, car les pages publiques et les tests chargent les cours sans les générateurs.
  const C = { encre: 'var(--text-main, #0f172a)', gris: 'var(--text-muted, #64748b)', fond: 'var(--bg-surface, #ffffff)', bleu: 'var(--fig-bleu, #2563eb)', rouge: 'var(--fig-rouge, #dc2626)', vert: 'var(--fig-vert, #047857)', orange: 'var(--fig-orange, #b45309)' };
  const R = (v) => Math.round(v * 10) / 10;
  const fig = (w, h, dit, dessin) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${dit}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${dessin}</svg>`;
  /** Texte bordé de la couleur du fond, pour rester lisible sur un trait. a : start, middle ou end */
  const T = (x, y, s, c = C.encre, a = 'middle', t = 13) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${a}" font-size="${t}" font-weight="600" fill="${c}" stroke="${C.fond}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${String(s).replace(/-(?=\d)/, '−')}</text>`;
  const L = (x1, y1, x2, y2, c = C.encre, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const point = (x, y, c) => `<circle cx="${R(x)}" cy="${R(y)}" r="4" fill="${c}"/>`;
  const fleche = (x1, y1, x2, y2, c = C.encre, w = 1.6) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R(x2 - 9 * Math.cos(a + t))},${R(y2 - 9 * Math.sin(a + t))}`;
    return L(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c, w) + `<polygon points="${R(x2)},${R(y2)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
  };
  /** Repère dont le coin haut gauche est en (dx ; dy) ; ux et uy : pixels par unité */
  const plan = (dx, dy, [x0, x1], [y0, y1], ux, uy) => {
    const X = (x) => dx + (x - x0) * ux, Y = (y) => dy + (y1 - y) * uy, entiers = (a, b, pas) => { const l = []; for (let k = Math.ceil(a / pas) * pas; k <= b; k += pas) l.push(k); return l; };
    return {
      X, Y,
      axes: fleche(X(x0), Y(0), X(x1) + 11, Y(0)) + fleche(X(0), Y(y0), X(0), Y(y1) - 11),
      grille: (py = 1) => entiers(x0, x1, 1).map((x) => L(X(x), Y(y0), X(x), Y(y1), C.gris, 0.4)).join('') + entiers(y0, y1, py).map((y) => L(X(x0), Y(y), X(x1), Y(y), C.gris, 0.4)).join(''),
      nombres: (py = 1) => entiers(x0, x1, 1).filter((x) => x).map((x) => T(X(x), Y(0) + 16, x, C.gris, 'middle', 12)).join('') + entiers(y0, y1, py).filter((y) => y).map((y) => T(X(0) - 7, Y(y) + 4, y, C.gris, 'end', 12)).join(''),
      courbe: (f, c = C.bleu) => {
        const P = [];
        for (let k = 0; k <= 160; k++) { const x = x0 + (x1 - x0) * k / 160, y = f(x); if (y >= y0 && y <= y1) P.push(`${R(X(x))},${R(Y(y))}`); }
        return `<polyline points="${P.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
      },
      droite: (xa, ya, xb, yb, c, w) => L(X(xa), Y(ya), X(xb), Y(yb), c, w),
      point: (x, y, c) => point(X(x), Y(y), c),
      texte: (x, y, dx2, dy2, s, c, a) => T(X(x) + dx2, Y(y) + dy2, s, c, a)
    };
  };

  const E = Math.exp;

  // La courbe et sa tangente en 0
  const A = plan(16, 16, [-3, 2], [-2, 7], 60, 32);
  const TANGENTE = fig(332, 326, 'Courbe de la fonction exponentielle, en bleu, et sa tangente au point A (0 ; 1), en rouge, d’équation y = x + 1. La courbe passe aussi par le point B (1 ; e). À gauche, elle se rapproche de l’axe des abscisses sans le toucher. À droite, elle monte de plus en plus vite. Elle reste au-dessus de la tangente.',
    A.grille() + A.axes + A.droite(-3, -2, 2, 3, C.rouge, 2.2) + A.courbe(E) + A.nombres()
    + A.point(0, 1, C.encre) + A.texte(0, 1, -9, -12, 'A', C.encre, 'end') + A.point(1, Math.E, C.encre) + A.texte(1, Math.E, -9, -6, 'B', C.encre, 'end')
    + A.texte(1.25, 5.6, 0, 0, 'y = exp(x)', C.bleu, 'end') + A.texte(0.95, 1.4, 0, 4, 'y = x + 1', C.rouge, 'start'));

  // Les quatre allures de t -> e^(kt)
  const K = plan(20, 16, [-3, 3], [0, 6], 48, 36);
  const ALLURES = fig(328, 262, 'Quatre courbes qui passent toutes par le point (0 ; 1). En bleu, k = 1 et, moins raide, k = 0,5 : elles montent. En orange, k = −1 et, moins raide, k = −0,5 : elles descendent. Toutes restent au-dessus de l’axe des abscisses.',
    K.grille() + K.axes + [[1, C.bleu], [0.5, C.bleu], [-1, C.orange], [-0.5, C.orange]].map(([k, c]) => K.courbe((x) => E(k * x), c)).join('') + K.nombres()
    + K.point(0, 1, C.encre) + K.texte(1.35, 5.2, 0, 0, 'k = 1', C.bleu, 'end') + K.texte(2.45, 2.7, 6, 6, 'k = 0,5', C.bleu, 'middle') + K.texte(-1.35, 5.2, 0, 0, 'k = -1', C.orange, 'start') + K.texte(-2.45, 2.7, -6, 6, 'k = -0,5', C.orange, 'middle'));

  // Points de la suite e^(0,5n) sur la courbe
  const S = plan(22, 16, [0, 4], [0, 8], 70, 30);
  const SUITE = fig(330, 290, 'Courbe de la fonction qui à t associe e puissance 0,5t, en bleu, et cinq points orange d’abscisses 0, 1, 2, 3 et 4. Leurs ordonnées sont environ 1 ; 1,65 ; 2,72 ; 4,48 et 7,39. Entre deux points voisins, l’ordonnée est multipliée par 1,65.',
    S.grille() + S.axes + S.courbe((x) => E(x / 2)) + S.nombres() + [0, 1, 2, 3, 4].map((n) => S.point(n, E(n / 2), C.orange)).join('')
    + [0, 1, 2, 3].map((n) => S.texte(n + 0.5, E((n + 0.5) / 2), -10, -10, '× 1,65', C.orange, n ? 'end' : 'middle')).join(''));

  // Méthode d'Euler de pas 0,4
  const U = plan(22, 16, [0, 2], [0, 8], 138, 30);
  const EULER = fig(330, 290, 'Courbe de l’exponentielle entre 0 et 2, en bleu, et ligne brisée orange obtenue par la méthode d’Euler avec un pas de 0,4. Les points ont pour ordonnées 1 ; 1,4 ; 1,96 ; environ 2,74 ; 3,84 et 5,38. La ligne brisée reste sous la courbe et s’en écarte peu à peu.',
    U.grille() + U.axes + U.courbe(E) + [0, 1, 2, 3, 4].map((k) => U.droite(0.4 * k, 1.4 ** k, 0.4 * (k + 1), 1.4 ** (k + 1), C.orange, 2.2)).join('') + U.nombres()
    + [0, 1, 2, 3, 4, 5].map((k) => U.point(0.4 * k, 1.4 ** k, C.orange)).join('') + U.texte(1.6, 6.3, 0, 0, 'exponentielle', C.bleu, 'end') + U.texte(1.35, 2.2, 0, 6, 'Euler, h = 0,4', C.orange, 'start'));

  const PROGRAMME = '\n\n' + ['```python', 'def euler(h, n):', '    x, y = 0, 1', '    L = [(x, y)]', '    for k in range(n):', '        y = y + h * y', '        x = x + h', '        L.append((x, y))', '    return L', '```'].join('\n') + '\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1A4'] || {};
  window.MATHS_COURSES['1A4'] = {
    title: '1A4 : La fonction exponentielle : définition, propriétés et étude',
    domain: 'Analyse et Fonctions',
    intro: r`Des algues envahissent un étang. Plus il y en a, plus elles se multiplient vite : la vitesse de croissance dépend de la quantité déjà présente. Un médicament qui s'élimine, un capital placé à taux fixe suivent la même règle.

**La question du chapitre :** existe-t-il une fonction **égale à sa propre dérivée** ? Oui, et c'est elle qui décrit toutes ces situations.`,
    prerequis: [
      { id: '1A2', pour: 'écrire l\'équation d\'une tangente, utiliser l\'approximation affine' },
      { id: '1A3', pour: 'dériver un produit, relier signe de la dérivée et variations' },
      { id: '1A1', pour: 'résoudre une équation du second degré' }
    ],
    objectives: [
      'Connaître la définition de la fonction exponentielle et le nombre $e$.',
      'Calculer avec $e^{a+b}$, $e^{-a}$, $e^{a-b}$ et $(e^a)^n$.',
      'Utiliser le signe, les variations et la courbe de l\'exponentielle.',
      'Résoudre des équations et des inéquations avec des exponentielles.',
      'Dériver $t \\mapsto e^{at}$ et étudier des fonctions qui en contiennent.',
      'Modéliser une croissance ou une décroissance exponentielle, en lien avec les suites géométriques.',
      'Construire l\'exponentielle par la méthode d\'Euler et approcher $e$.'
    ],
    keyPoints: [
      {
        title: '1. Une fonction égale à sa dérivée',
        content: r`:::definition Fonction exponentielle
Il existe une **unique** fonction $f$, dérivable sur $\mathbb{R}$, telle que $f' = f$ et $f(0) = 1$ (résultat admis). C'est la **fonction exponentielle**, notée $\exp$ :
$$\exp' = \exp \quad \text{et} \quad \exp(0) = 1$$
:::

En chaque point, la pente de la courbe est donc égale à l'ordonnée : plus la courbe est haute, plus elle monte vite.

:::definition Le nombre $e$
On note $e = \exp(1)$, avec $e \approx 2{,}718$. Pour tout réel $x$, on écrit $\exp(x) = e^x$.
:::

:::exemple
$e^0 = 1$ et $e^1 = e$. La calculatrice donne $e^2 \approx 7{,}389$ et $e^{-1} \approx 0{,}368$.
:::

:::question Une fonction égale à sa dérivée est-elle forcément l'exponentielle ?
Non. La fonction $g : x \mapsto 5e^x$ vérifie aussi $g' = g$, mais $g(0) = 5$. La condition $f(0) = 1$ est indispensable.
:::`
      },
      {
        title: '2. Calculer avec des exponentielles',
        content: r`:::propriete Règles de calcul
Pour tous réels $a$ et $b$, et pour tout entier relatif $n$ :

| Règle | Exemple |
| --- | --- |
| $e^{a} \times e^{b} = e^{a+b}$ | $e^{2} \times e^{5} = e^{7}$ |
| $\dfrac{e^{a}}{e^{b}} = e^{a-b}$ | $\dfrac{e^{x}}{e^{3x}} = e^{-2x}$ |
| $e^{-a} = \dfrac{1}{e^{a}}$ | $e^{-2} = \dfrac{1}{e^{2}}$ |
| $\left(e^{a}\right)^n = e^{na}$ | $\left(e^{4x}\right)^2 = e^{8x}$ |
:::

Ce sont les règles des puissances de $10$. L'exponentielle transforme une **somme** en **produit**. Aussi, $\left(e^{\frac{1}{2}}\right)^2 = e$, donc $e^{\frac{1}{2}} = \sqrt{e}$.

:::methode Passer d'une valeur connue à une autre
On sait que $e^{0{,}4} \approx 1{,}5$. Alors :
• $e^{0{,}8} = \left(e^{0{,}4}\right)^2 \approx 1{,}5^2 = 2{,}25$ ;
• $e^{-0{,}4} = \dfrac{1}{e^{0{,}4}} \approx \dfrac{1}{1{,}5} \approx 0{,}67$.
:::

:::question Peut-on simplifier $e^{2} + e^{5}$ ?
Pas en une seule puissance de $e$ : aucune règle ne porte sur une somme. En effet, $e^{2} + e^{5} \approx 156$, alors que $e^{7} \approx 1\,097$.
:::

:::demonstration $\exp(a + b) = \exp(a) \times \exp(b)$ (pour aller plus loin)
On utilise deux résultats admis : la dérivée de $x \mapsto \exp(-x)$ est $x \mapsto -\exp(-x)$, et une fonction de dérivée nulle sur $\mathbb{R}$ est constante.
1. On pose $\varphi(x) = \exp(x)\exp(-x)$. Alors $\varphi'(x) = \exp(x)\exp(-x) - \exp(x)\exp(-x) = 0$.
2. Donc $\varphi$ est constante, égale à $\varphi(0) = 1$ : $\exp(x)\exp(-x) = 1$. Ainsi $\exp(x)$ n'est jamais nul, et $\exp(-x) = \dfrac{1}{\exp(x)}$.
3. On fixe $b$ et on pose $h(x) = \exp(x + b)\exp(-x)$. La dérivée de $x \mapsto \exp(x + b)$ est $x \mapsto \exp(x + b)$ : ses taux de variation sont ceux de $\exp$, pris en $x + b$.
4. Donc $h'(x) = \exp(x + b)\exp(-x) - \exp(x + b)\exp(-x) = 0$ : $h$ est constante, égale à $h(0) = \exp(b)$.
5. On multiplie $\exp(x + b)\exp(-x) = \exp(b)$ par $\exp(x)$ : $\exp(x + b) = \exp(x)\exp(b)$. On remplace $x$ par $a$.
6. **Unicité.** Si $f' = f$ et $f(0) = 1$, on montre de même que $f(x)\exp(-x)$ est constant, égal à $1$. Donc $f(x) = \dfrac{1}{\exp(-x)} = \exp(x)$.
:::`
      },
      {
        title: '3. Signe, variations et courbe',
        content: r`:::propriete
Pour tout réel $x$, $e^x > 0$. La fonction exponentielle est **strictement croissante** sur $\mathbb{R}$.
:::

:::demonstration
1. $e^x = e^{\frac{x}{2} + \frac{x}{2}} = \left(e^{\frac{x}{2}}\right)^2$ : c'est un carré, donc $e^x \geqslant 0$.
2. $e^x \times e^{-x} = e^0 = 1$. Un produit égal à $1$ n'a aucun facteur nul, donc $e^x \neq 0$. Ainsi $e^x > 0$.
3. La dérivée de $\exp$ est $\exp$, strictement positive : la fonction est strictement croissante.
:::

Voici sa courbe et sa tangente au point $A(0 ; 1)$.

` + TANGENTE + r`

Au point $A$, la pente est $\exp'(0) = e^0 = 1$ : la tangente a pour équation $y = x + 1$. La courbe reste au-dessus. À gauche, elle se rapproche de l'axe des abscisses **sans jamais le toucher**.

En $x = a$, la tangente a pour équation $y = e^a(x - a) + e^a$.

:::methode Trouver le signe d'une expression
• $e^x > 1$ si $x > 0$, et $e^x < 1$ si $x < 0$, car $e^0 = 1$. On en déduit le signe de $e^x - 1$.
• $(5 - x)e^x$ a le signe de $5 - x$, car $e^x > 0$ : positif si $x < 5$, négatif si $x > 5$.
:::

:::question Le nombre $e^{-3}$ est-il négatif ?
Non. C'est $\dfrac{1}{e^3}$, l'inverse d'un nombre positif : environ $0{,}05$. Mais $-e^{3}$ est négatif.
:::`
      },
      {
        title: '4. Équations et inéquations',
        content: r`:::propriete
Pour tous réels $a$ et $b$ :
• $e^a = e^b$ équivaut à $a = b$ ;
• $e^a < e^b$ équivaut à $a < b$.
:::

L'exponentielle est strictement croissante : elle **conserve l'ordre**. On compare donc les exposants, après avoir écrit chaque membre comme une puissance de $e$ : $1 = e^0$ et $\dfrac{1}{e} = e^{-1}$.

:::exemple
• $e^{x - 6} = 1$ équivaut à $x - 6 = 0$, soit $x = 6$.
• $e^{4x} < e$ équivaut à $4x < 1$, soit $x < \dfrac{1}{4}$.
:::

:::question Quelles sont les solutions de $e^x = -4$ ?
Il n'y en a aucune, car $e^x$ est toujours strictement positif.
:::`
      },
      {
        title: '5. La fonction $t \\mapsto e^{at}$ et sa dérivée',
        content: r`:::propriete Dérivée (admis)
Pour tout réel $a$, la fonction $t \mapsto e^{at}$ est dérivable sur $\mathbb{R}$ et :
$$\left(e^{at}\right)' = a\,e^{at}$$
:::

:::exemple
• La dérivée de $t \mapsto e^{4t}$ est $t \mapsto 4e^{4t}$.
• La dérivée de $t \mapsto 6e^{-0{,}5t}$ est $t \mapsto 6 \times (-0{,}5)e^{-0{,}5t} = -3e^{-0{,}5t}$.
• $e^{2x + 5} = e^5 \times e^{2x}$, où $e^5$ est un nombre fixe. Sa dérivée est $e^5 \times 2e^{2x} = 2e^{2x + 5}$.
:::

Comme $e^{at} > 0$, la dérivée a le **signe de $a$**.

` + ALLURES + r`

Pour $k > 0$, $t \mapsto e^{kt}$ est strictement croissante et $t \mapsto e^{-kt}$ strictement décroissante. Toutes ces courbes passent par $(0 ; 1)$. Plus $k$ est grand, plus la courbe est raide.

:::methode Lire $k$ sur un graphique
Si $f(t) = A\,e^{kt}$, alors $f'(0) = kA$ : c'est la **pente de la tangente** au point $(0 ; A)$. On la divise par $A$ pour trouver $k$.
:::`
      },
      {
        title: '6. Le lien avec les suites géométriques',
        content: r`Une suite est **géométrique** quand on passe d'un terme au suivant en multipliant toujours par le même nombre, la **raison** (chapitre 1A6).

:::propriete
Pour tout réel $a$, la suite $(e^{na})$ est géométrique de raison $e^a$ :
$$e^{(n+1)a} = e^{na + a} = e^{na} \times e^a$$
:::

:::exemple
Pour $a = 0{,}5$, la raison est $e^{0{,}5} \approx 1{,}65$. Les points de la suite sont sur la courbe de $t \mapsto e^{0{,}5t}$ :

` + SUITE + r`

La suite avance par **étapes** : $n = 0$, $1$, $2$… La fonction décrit aussi ce qui se passe **entre** les étapes.
:::

Une quantité $N_0$ qui augmente de $8\,\%$ par an est multipliée par $1{,}08$ chaque année : après $n$ années, elle vaut $N_0 \times 1{,}08^n$. C'est aussi une évolution exponentielle.`
      },
      {
        title: '7. Croissance et décroissance exponentielles',
        content: r`:::propriete Modèle exponentiel
On modélise souvent une quantité par $f(t) = A\,e^{at}$, avec $A > 0$.
• $A$ est la quantité de **départ** : $f(0) = A\,e^0 = A$.
• Si $a > 0$, elle augmente (population, capital). Si $a < 0$, elle diminue et se rapproche de $0$ (médicament, radioactivité).
• En une durée $T$, elle est **multipliée par $e^{aT}$**, à n'importe quel moment :
$$f(t + T) = A\,e^{at + aT} = f(t) \times e^{aT}$$
:::

:::exemple Un médicament
Il en reste $Q(t) = 60e^{-0{,}3t}$ mg dans le sang après $t$ heures.
• Au départ : $Q(0) = 60$ mg.
• En $1$ heure, la quantité est multipliée par $e^{-0{,}3} \approx 0{,}74$ : elle baisse de $26\,\%$ environ.
• $Q'(t) = -18e^{-0{,}3t}$, donc $Q'(0) = -18$ : au départ, elle baisse de $18$ mg par heure.
:::

:::exemple Un plat qui refroidit
Sa température est $T(t) = 18 + 50e^{-0{,}2t}$ degrés, $t$ minutes après la sortie du four. Au départ, $T(0) = 18 + 50 = 68$. Puis $50e^{-0{,}2t}$ se rapproche de $0$ : la température se rapproche de $18$ degrés, celle de la pièce.
:::

:::question En $5$ heures, une quantité est divisée par $2$. Que devient-elle en $10$ heures ?
Elle est divisée par $2$ deux fois, donc par $4$. On multiplie, on ne soustrait pas.
:::`
      },
      {
        title: '8. Construire la courbe : la méthode d\'Euler',
        content: r`Pour un petit pas $h$, l'approximation affine donne $\exp(x + h) \approx \exp(x) + h\exp'(x)$. Or $\exp' = \exp$. On part donc de $(0 ; 1)$ et on répète :
$$x_{k+1} = x_k + h \qquad y_{k+1} = y_k + h\,y_k$$` + PROGRAMME + r`Voici le résultat pour $h = 0{,}4$ et $n = 5$.

` + EULER + r`

À chaque pas, $y$ est multiplié par $1 + h$ : les ordonnées $1$ ; $1{,}4$ ; $1{,}96$… forment une suite géométrique, et $y_k = (1 + h)^k$. Avec un pas plus petit, la ligne brisée se rapproche de la courbe.

:::propriete Approcher $e$ (admis)
Pour aller de $0$ à $1$ en $n$ pas, on prend $h = \dfrac{1}{n}$. Le dernier point donne :
$$e \approx \left(1 + \frac{1}{n}\right)^n$$
Plus $n$ est grand, meilleure est l'approximation.
:::

:::exemple
Pour $n = 10$, on trouve $1{,}1^{10} \approx 2{,}594$. Pour $n = 1\,000$, on trouve environ $2{,}717$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Dériver un produit contenant $e^{at}$',
        example: r`Dériver la fonction $g(x) = (3x - 2)e^{-2x}$.`,
        steps: [
          r`**Reconnaître un produit $uv$.** $u(x) = 3x - 2$, donc $u'(x) = 3$. $v(x) = e^{-2x}$, donc $v'(x) = -2e^{-2x}$.`,
          r`**Appliquer $(uv)' = u'v + uv'$.** $g'(x) = 3e^{-2x} + (3x - 2) \times (-2)e^{-2x}$.`,
          r`**Factoriser par $e^{-2x}$.** $g'(x) = (3 - 6x + 4)e^{-2x} = (-6x + 7)e^{-2x}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation ou une inéquation avec des exponentielles',
        example: r`Résoudre dans $\mathbb{R}$ : (1) $e^{x^2} = e^{2x + 8}$ ; (2) $e^{1 - 2x} \leqslant e^{5}$.`,
        steps: [
          r`**(1) Comparer les exposants.** L'équation équivaut à $x^2 = 2x + 8$, soit $x^2 - 2x - 8 = 0$.`,
          r`**Résoudre.** $\Delta = 4 + 32 = 36$ : les solutions sont $\dfrac{2 - 6}{2} = -2$ et $\dfrac{2 + 6}{2} = 4$. Donc $S_1 = \{-2 ; 4\}$.`,
          r`**(2) Conserver l'ordre.** L'exponentielle est strictement croissante : l'inéquation équivaut à $1 - 2x \leqslant 5$, soit $-2x \leqslant 4$.`,
          r`**Diviser par un nombre négatif.** Le sens change : $x \geqslant -2$. Donc $S_2 = [-2 ; +\infty[$.`
        ]
      },
      {
        title: 'Méthode : Étudier les variations d\'une fonction avec exponentielle',
        example: r`Étudier les variations de $f(x) = x\,e^{-x}$ sur $\mathbb{R}$.`,
        steps: [
          r`**Dériver le produit et factoriser.** $f'(x) = 1 \times e^{-x} + x \times (-e^{-x}) = (1 - x)e^{-x}$.`,
          r`**Chercher le signe.** $e^{-x} > 0$, donc $f'(x)$ a le signe de $1 - x$ : positif avant $1$, négatif après.`,
          r`**Calculer l'extremum.** $f(1) = 1 \times e^{-1} = \dfrac{1}{e} \approx 0{,}37$.`,
          r`**Dresser le tableau.**

| $x$ | $-\infty$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | | ↗ | $\dfrac{1}{e}$ | ↘ | |`,
          r`**Conclure.** $f$ admet un maximum, $\dfrac{1}{e}$, atteint en $1$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité avec l\'exponentielle',
        example: r`Démontrer que, pour tout réel $x$, $e^x \geqslant e\,x$.`,
        steps: [
          r`**Étudier la différence.** On pose $g(x) = e^x - e\,x$. Le nombre $e$ est fixé, donc $g'(x) = e^x - e$.`,
          r`**Trouver le signe de $g'$.** $e^x > e^1$ équivaut à $x > 1$ : $g'(x)$ est négatif avant $1$, positif après.`,
          r`**Trouver le minimum.** $g$ décroît sur $]-\infty ; 1]$, puis croît sur $[1 ; +\infty[$. Son minimum est $g(1) = e - e = 0$.`,
          r`**Conclure.** $g(x) \geqslant 0$ pour tout réel $x$, donc $e^x \geqslant e\,x$. On prouve de même que la courbe est au-dessus de sa tangente en $0$.`
        ]
      },
      {
        title: 'Méthode : Exploiter un modèle exponentiel',
        example: r`Une ville a $P(t) = 20\,000e^{0{,}03t}$ habitants après $t$ années. Quand dépassera-t-elle $25\,000$ habitants ? On donne $e^{0{,}21} \approx 1{,}23$ et $e^{0{,}24} \approx 1{,}27$.`,
        steps: [
          r`**Isoler l'exponentielle.** $20\,000e^{0{,}03t} > 25\,000$ équivaut à $e^{0{,}03t} > 1{,}25$.`,
          r`**Encadrer avec les valeurs données.** $0{,}03 \times 7 = 0{,}21$ et $0{,}03 \times 8 = 0{,}24$. Donc $e^{0{,}03t}$ vaut environ $1{,}23$ pour $t = 7$, et $1{,}27$ pour $t = 8$.`,
          r`**Conclure grâce aux variations.** La fonction est croissante : le seuil est franchi entre $7$ et $8$ ans. En années entières, c'est à partir de $8$ ans.`
        ]
      }
    ],
    traps: [
      r`**Écrire $e^{a+b} = e^a + e^b$.** C'est un produit : $e^{a+b} = e^a \times e^b$. Avec $a = b = 0$, on aurait $1 = 2$.`,
      r`**Croire que $e^x$ peut être négatif ou nul.** Ni $e^x = 0$ ni $e^x = -2$ n'ont de solution.`,
      r`**Oublier le facteur $a$ en dérivant $e^{ax}$.** La dérivée de $e^{3x}$ est $3e^{3x}$, et non $e^{3x}$.`,
      r`**Confondre $\left(e^x\right)^2$ et $e^{x^2}$.** On multiplie les exposants : $\left(e^x\right)^2 = e^{2x}$.`,
      r`**Remplacer $e^0$ par $0$.** $e^0 = 1$ : dans $20 + 30e^{-t}$, la valeur en $0$ est $50$.`
    ],
    recap: [
      r`$\exp' = \exp$ et $\exp(0) = 1$. On note $\exp(x) = e^x$, avec $e \approx 2{,}718$.`,
      r`**Calcul** : $e^{a+b} = e^a \times e^b$ ; $e^{a-b} = \dfrac{e^a}{e^b}$ ; $e^{-a} = \dfrac{1}{e^a}$ ; $\left(e^a\right)^n = e^{na}$.`,
      r`**Signe et variations** : $e^x > 0$ pour tout réel $x$, et l'exponentielle est strictement croissante. Donc $e^a < e^b$ équivaut à $a < b$.`,
      r`**Dérivée** : $\left(e^{at}\right)' = a\,e^{at}$, du signe de $a$.`,
      r`**Suite** $(e^{na})$ : géométrique de raison $e^a$.`,
      r`**Modèle** $A\,e^{at}$ : départ $A$ ; en une durée $T$, on multiplie par $e^{aT}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
