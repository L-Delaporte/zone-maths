/**
 * Cours 1A3 : fonction dérivée, règles de dérivation, variations, parité, optimisation. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  // Dessin : couleurs et règles de js/atelier.js. Ces quelques fonctions sont ici, car les pages publiques et les tests chargent les cours sans les générateurs.
  const C = { encre: 'var(--text-main, #0f172a)', gris: 'var(--text-muted, #64748b)', fond: 'var(--bg-surface, #ffffff)', bleu: 'var(--fig-bleu, #2563eb)', rouge: 'var(--fig-rouge, #dc2626)', vert: 'var(--fig-vert, #047857)', orange: 'var(--fig-orange, #b45309)' };
  const R = (v) => Math.round(v * 10) / 10;
  const fig = (w, h, dit, dessin) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${dit}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${dessin}</svg>`;
  /** Texte bordé de la couleur du fond, pour rester lisible sur un trait. a : start, middle ou end */
  const T = (x, y, s, c = C.encre, a = 'middle', t = 13) => `<text x="${R(x)}" y="${R(y)}" text-anchor="${a}" font-size="${t}" font-weight="600" fill="${c}" stroke="${C.fond}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${String(s).replace(/-(?=[\dx])/, '−')}</text>`;
  const L = (x1, y1, x2, y2, c = C.encre, w = 2, d = '') => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  const point = (x, y, c) => `<circle cx="${R(x)}" cy="${R(y)}" r="4" fill="${c}"/>`;
  const fleche = (x1, y1, x2, y2, c = C.encre, w = 1.6) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R(x2 - 9 * Math.cos(a + t))},${R(y2 - 9 * Math.sin(a + t))}`;
    return L(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), c, w) + `<polygon points="${R(x2)},${R(y2)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
  };
  /** Repère dont le coin haut gauche est en (dx ; dy) ; ux et uy : pixels par unité */
  const plan = (dx, dy, [x0, x1], [y0, y1], ux, uy) => {
    const X = (x) => dx + (x - x0) * ux, Y = (y) => dy + (y1 - y) * uy;
    return {
      X, Y,
      axes: fleche(X(x0), Y(0), X(x1) + 11, Y(0)) + fleche(X(0), Y(y0), X(0), Y(y1) - 11),
      courbe: (f, a = x0, b = x1, c = C.bleu) => {
        const P = [];
        for (let k = 0; k <= 120; k++) { const x = a + (b - a) * k / 120, y = f(x); if (y >= y0 - 0.01 && y <= y1 + 0.01) P.push(`${R(X(x))},${R(Y(y))}`); }
        return `<polyline points="${P.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
      },
      seg: (xa, ya, xb, yb, c, w, d) => L(X(xa), Y(ya), X(xb), Y(yb), c, w, d),
      point: (x, y, c) => point(X(x), Y(y), c),
      texte: (x, y, dx2, dy2, s, c, a, t) => T(X(x) + dx2, Y(y) + dy2, s, c, a, t)
    };
  };

  // Courbe de x³ - 6x² + 9x - 1 sur [0 ; 4], signe de la dérivée et sens de variation en regard
  const V = plan(56, 24, [0, 4], [-1.6, 3], 64, 33), f1 = (x) => x * x * x - 6 * x * x + 9 * x - 1;
  const REGARD = fig(334, 268, 'Courbe de f sur [0 ; 4], en bleu. Elle monte de (0 ; −1) à (1 ; 3), descend jusqu’à (3 ; −1), puis remonte jusqu’à (4 ; 3). Les tangentes en (1 ; 3) et (3 ; −1), en rouge, sont horizontales. Sous la courbe, le signe de f′(x) : plus entre 0 et 1, zéro en 1, moins entre 1 et 3, zéro en 3, plus entre 3 et 4. Puis une flèche monte, une flèche descend, une flèche monte.',
    V.axes + [1, 3].map((x) => L(V.X(x), V.Y(f1(x)), V.X(x), 252, C.gris, 1.3, '5 4')).join('') + V.courbe(f1)
    + [1, 3].map((x) => V.seg(x - 0.55, f1(x), x + 0.55, f1(x), C.rouge, 2.6) + V.point(x, f1(x), C.rouge)).join('')
    + V.texte(1, 3, 0, -10, 'maximum local 3', C.rouge, 'middle', 12) + V.texte(3, -1, 0, 18, 'minimum local -1', C.rouge, 'middle', 12)
    + [[1, 0, 16], [2, 0, 16], [3, 0, -8], [4, 0, 16]].map(([x, y, d]) => V.texte(x, y, x === 1 ? 8 : 0, d, x, C.gris, 'middle', 12)).join('')
    + T(6, 214, 'f′(x)', C.encre, 'start') + T(6, 246, 'f(x)', C.encre, 'start')
    + [[0.5, '+', C.vert], [1, '0', C.rouge], [2, '-', C.orange], [3, '0', C.rouge], [3.5, '+', C.vert]].map(([x, s, c]) => T(V.X(x), 215, s === '-' ? '−' : s, c, 'middle', 16)).join('')
    + [[0.15, 0.85, 1], [1.2, 2.8, 0], [3.15, 3.85, 1]].map(([a, b, m]) => fleche(V.X(a), m ? 252 : 232, V.X(b), m ? 232 : 252, m ? C.vert : C.orange, 2.2)).join(''));

  // Dérivée nulle : avec, puis sans changement de signe
  const A = plan(14, 22, [-0.3, 2.9], [-0.4, 3], 45, 42), B = plan(186, 22, [-0.4, 2.8], [-0.4, 3], 45, 42);
  const NULLE = fig(342, 202, 'Deux courbes en bleu, chacune avec une tangente horizontale en rouge. À gauche, la courbe monte puis descend : le point de la tangente est un maximum local. À droite, la courbe monte, s’aplatit au point (1 ; 1,5), puis monte encore : ce n’est pas un extremum.',
    A.axes + A.courbe((x) => 2.4 - 1.1 * (x - 1.3) * (x - 1.3)) + A.seg(0.6, 2.4, 2, 2.4, C.rouge, 2.6) + A.point(1.3, 2.4, C.rouge) + T(84, 186, 'f′ passe de + à −') + A.texte(1.3, 2.4, 0, -10, 'maximum local', C.rouge, 'middle', 12)
    + B.axes + B.courbe((x) => 1.5 + (x - 1) ** 3) + B.seg(0.3, 1.5, 1.7, 1.5, C.rouge, 2.6) + B.point(1, 1.5, C.rouge) + T(258, 186, 'f′ ne change pas de signe') + B.texte(1, 1.5, 6, 20, 'pas d’extremum', C.rouge, 'start', 12));

  // Parité : une courbe paire, une courbe impaire
  const P = plan(12, 22, [-1.8, 1.8], [-1.5, 2], 41, 40), Q = plan(180, 22, [-1.8, 1.8], [-1.75, 1.75], 41, 40);
  const pa = (x) => 1.7 - x * x, im = (x) => (3.2 * x - x * x * x) / 1.5;
  const PARITE = fig(338, 206, 'Deux courbes en bleu. À gauche, fonction paire : les points d’abscisses −x et x ont la même hauteur, la courbe est symétrique par rapport à l’axe des ordonnées. À droite, fonction impaire : les points d’abscisses −x et x ont des ordonnées opposées, la courbe est symétrique par rapport à l’origine O.',
    P.axes + P.courbe(pa) + P.seg(-0.9, pa(0.9), 0.9, pa(0.9), C.orange, 1.6, '5 4') + [-0.9, 0.9].map((x) => P.seg(x, 0, x, pa(x), C.gris, 1.3, '4 4') + P.point(x, pa(x), C.orange) + P.texte(x, 0, 0, 16, x < 0 ? '-x' : 'x', C.gris)).join('') + T(86, 200, 'paire')
    + Q.axes + Q.courbe(im, -1.8, 1.8) + Q.seg(-0.7, im(-0.7), 0.7, im(0.7), C.orange, 1.6, '5 4') + [-0.7, 0.7].map((x) => Q.seg(x, 0, x, im(x), C.gris, 1.3, '4 4') + Q.point(x, im(x), C.orange) + Q.texte(x, 0, 0, x < 0 ? -7 : 16, x < 0 ? '-x' : 'x', C.gris)).join('') + Q.point(0, 0, C.encre) + Q.texte(0, 0, 11, 17, 'O') + T(254, 200, 'impaire'));

  // Patron de la boîte : feuille de 18 cm, coins de côté x
  const c0 = 24, cote = 168, k = 38;
  const BOITE = fig(330, 222, 'Carré de 18 cm de côté. Aux quatre coins, un carré de côté x est hachuré : il est découpé. Au centre, le fond de la boîte est un carré de côté 18 − 2x.',
    `<rect x="${c0}" y="12" width="${cote}" height="${cote}" fill="none" stroke="${C.encre}" stroke-width="2"/><rect x="${c0 + k}" y="${12 + k}" width="${cote - 2 * k}" height="${cote - 2 * k}" fill="${C.bleu}" fill-opacity="0.16" stroke="${C.bleu}" stroke-width="1.6" stroke-dasharray="5 4"/>`
    + [[c0, 12], [c0 + cote - k, 12], [c0, 12 + cote - k], [c0 + cote - k, 12 + cote - k]].map(([x, y]) => `<rect x="${x}" y="${y}" width="${k}" height="${k}" fill="none" stroke="${C.orange}" stroke-width="2"/>` + [1, 2, 3].map((i) => L(x, y + i * k / 4, x + i * k / 4, y, C.orange, 1) + L(x + i * k / 4, y + k, x + k, y + i * k / 4, C.orange, 1)).join('')).join('')
    + T(c0 + cote / 2, 12 + cote / 2 + 5, '18 − 2x', C.bleu) + T(c0 + k / 2, 72, 'x', C.orange, 'middle', 15) + T(c0 + k + 10, 36, 'x', C.orange, 'middle', 15)
    + fleche(c0 + cote / 2, 200, c0, 200) + fleche(c0 + cote / 2, 200, c0 + cote, 200) + T(c0 + cote / 2, 218, '18 cm') + T(206, 40, 'coin découpé', C.orange, 'start') + T(206, 101, 'fond de la boîte', C.bleu, 'start'));

  // Newton : tangente au point d'abscisse 2 de la courbe de x² - 2
  const N = plan(20, 18, [-0.2, 2.4], [-1.5, 3], 112, 42);
  const NEWTON = fig(334, 222, 'Courbe de f(x) = x² − 2, en bleu. Elle coupe l’axe des abscisses en racine de 2. La tangente au point d’abscisse 2, en rouge, coupe cet axe en 1,5, plus près de racine de 2.',
    N.axes + N.courbe((x) => x * x - 2) + N.seg(2, 0, 2, 2, C.gris, 1.3, '4 4') + N.seg(1.2, -1.2, 2.24, 2.96, C.rouge, 2.4) + N.point(2, 2, C.rouge) + N.point(1.5, 0, C.rouge) + N.point(Math.SQRT2, 0, C.bleu)
    + N.texte(2, 0, 0, 17, 'x₀ = 2', C.gris) + N.texte(1.5, 0, 8, 17, 'x₁ = 1,5', C.rouge, 'start').replace(/x="[\d.]+" y="[\d.]+"/, `x="${R(N.X(1.5) - 2)}" y="${R(N.Y(0) + 36)}"`) + N.texte(Math.SQRT2, 0, -4, -9, '√2', C.bleu, 'end') + N.texte(2, 2, -10, -2, 'tangente', C.rouge, 'end'));

  const CODE = '\n\n' + ['```python', 'def newton(x, n):', '    for k in range(n):', '        f = x ** 2 - 2', '        x = x - f / (2 * x)', '    return x', '```'].join('\n') + '\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1A3'] || {};
  window.MATHS_COURSES['1A3'] = {
    title: "1A3 : Fonction dérivée, règles de dérivation et variations d'une fonction",
    domain: 'Analyse et Fonctions',
    intro: r`On découpe un carré à chaque coin d'une feuille, puis on relève les bords : voilà une boîte. Avec de petits coins, elle est trop plate. Avec de grands coins, son fond est minuscule. Quelle découpe donne le plus grand volume ?

**La question du chapitre :** comment trouver, par le calcul, où une fonction monte, où elle descend, et où elle atteint son maximum ? Le **signe de la dérivée** répond.`,
    prerequis: [
      { id: '1A2', pour: 'nombre dérivé, pente de la tangente, nombres dérivés usuels' },
      { id: '1A1', pour: 'racines, factorisation et signe d\'un trinôme' },
      { id: '2N4', pour: 'tableau de signes d\'un produit et d\'un quotient' },
      { id: '2A2', pour: 'sens de variation, maximum et minimum, tableau de variations' }
    ],
    objectives: [
      'Connaître les dérivées des fonctions usuelles.',
      'Dériver une somme, un produit, un inverse, un quotient.',
      'Passer du signe de la dérivée aux variations, et inversement.',
      'Déterminer les extremums d\'une fonction.',
      'Étudier une fonction du second degré avec sa dérivée.',
      'Reconnaître une fonction paire ou impaire, et s\'en servir.',
      'Résoudre un problème d\'optimisation.',
      'Établir une inégalité, comparer deux courbes.'
    ],
    keyPoints: [
      {
        title: '1. La fonction dérivée et les dérivées usuelles',
        content: r`:::idee
Au chapitre 1A2, on calculait $f'(a)$ pour **un** nombre $a$. Ici, on le calcule pour tous à la fois : on obtient une nouvelle fonction.
:::

:::definition Fonction dérivée
Si $f$ est dérivable en tout nombre d'un intervalle $I$, on dit que $f$ est **dérivable sur $I$**. Sa **fonction dérivée** $f'$ associe à chaque $x$ de $I$ le nombre dérivé $f'(x)$.
:::

| $f(x)$ | $f'(x)$ | pour |
| --- | --- | --- |
| $k$ (constante) | $0$ | tout réel $x$ |
| $mx + p$ | $m$ | tout réel $x$ |
| $x^2$ | $2x$ | tout réel $x$ |
| $x^3$ | $3x^2$ | tout réel $x$ |
| $x^n$, $n \geqslant 1$ | $nx^{n-1}$ | tout réel $x$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $x \neq 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |

La formule $(x^n)' = nx^{n-1}$ reste vraie pour un exposant $n$ entier **négatif**, si $x \neq 0$.

:::exemple
• $(x^5)' = 5x^4$.
• $\dfrac{1}{x^3} = x^{-3}$, donc sa dérivée est $-3x^{-4} = -\dfrac{3}{x^4}$. L'exposant $-3$ diminue de $1$ : il devient $-4$.
:::

Le chapitre 1A2 démontre ces formules pour $x^2$ et $\dfrac{1}{x}$. Il montre aussi que la racine carrée n'est **pas dérivable en $0$**.

:::demonstration Racine carrée, pour $a > 0$
1. On multiplie le taux de variation, en haut et en bas, par $\sqrt{a + h} + \sqrt{a}$ :
$$\begin{aligned} \frac{\sqrt{a + h} - \sqrt{a}}{h} &= \frac{(a + h) - a}{h(\sqrt{a + h} + \sqrt{a})} \\ &= \frac{1}{\sqrt{a + h} + \sqrt{a}} \end{aligned}$$
2. Quand $h$ tend vers $0$, ce quotient tend vers $\dfrac{1}{2\sqrt{a}}$.
:::

:::question Pour $f(x) = x^2$, on a $f(3) = 9$, et la dérivée de $9$ est $0$. Donc $f'(3) = 0$ ?
Non. On dérive **d'abord**, on remplace **ensuite** : $f'(x) = 2x$, donc $f'(3) = 6$.
:::`
      },
      {
        title: '2. Dériver une somme, un produit',
        content: r`Dans toute la suite, $u$ et $v$ sont dérivables sur un intervalle $I$, et $k$ est un nombre fixé.

:::propriete
$$(u + v)' = u' + v'$$
$$(ku)' = ku'$$
$$(uv)' = u'v + uv'$$
:::

:::exemple Une somme : terme par terme
Pour $f(x) = 4x^3 - 5x^2 + x - 9$ :
$$\begin{aligned} f'(x) &= 4 \times 3x^2 - 5 \times 2x + 1 - 0 \\ &= 12x^2 - 10x + 1 \end{aligned}$$
Un nombre **ajouté** disparaît. Un nombre qui **multiplie** reste.
:::

:::exemple Un produit
Pour $f(x) = (x^2 + 3)\sqrt{x}$, avec $x > 0$ : $u(x) = x^2 + 3$ et $v(x) = \sqrt{x}$, donc $u'(x) = 2x$ et $v'(x) = \dfrac{1}{2\sqrt{x}}$.
$$\begin{aligned} f'(x) &= 2x\sqrt{x} + \frac{x^2 + 3}{2\sqrt{x}} \\ &= \frac{4x^2 + x^2 + 3}{2\sqrt{x}} = \frac{5x^2 + 3}{2\sqrt{x}} \end{aligned}$$
On a réduit au même dénominateur, avec $\sqrt{x} \times \sqrt{x} = x$.
:::

:::demonstration Dérivée d'un produit
1. Au numérateur du taux de variation, on retranche puis on ajoute $u(a)v(a + h)$. Il devient :
$$\big(u(a + h) - u(a)\big)v(a + h)$$
$$+\ u(a)\big(v(a + h) - v(a)\big)$$
2. On divise par $h$. Quand $h$ tend vers $0$, $\dfrac{u(a + h) - u(a)}{h}$ tend vers $u'(a)$ et $\dfrac{v(a + h) - v(a)}{h}$ tend vers $v'(a)$.
3. De plus, $v(a + h)$ tend vers $v(a)$ (admis).
4. Le taux tend donc vers $u'(a)v(a) + u(a)v'(a)$.
:::

:::question Pourquoi pas $(uv)' = u'v'$ ?
On essaie avec $x^2 \times x^3 = x^5$. Sa dérivée est $5x^4$. Or le produit des dérivées est $2x \times 3x^2 = 6x^3$ : ce n'est pas la même fonction.
:::`
      },
      {
        title: '3. Dériver un inverse, un quotient',
        content: r`:::propriete
Si $v$ ne s'annule pas sur $I$ :
$$\left(\frac{1}{v}\right)' = -\frac{v'}{v^2}$$
$$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$
:::

:::exemple
• Inverse : pour $f(x) = \dfrac{1}{x^2 + 3}$, on a $v'(x) = 2x$, donc $f'(x) = -\dfrac{2x}{(x^2 + 3)^2}$.
• Quotient : pour $f(x) = \dfrac{4x - 1}{x + 2}$, sur $]-2 ; +\infty[$ :
$$\begin{aligned} f'(x) &= \frac{4(x + 2) - (4x - 1) \times 1}{(x + 2)^2} \\ &= \frac{4x + 8 - 4x + 1}{(x + 2)^2} = \frac{9}{(x + 2)^2} \end{aligned}$$
On garde le dénominateur sous la forme d'un carré : son signe est connu.
:::

:::demonstration Du produit au quotient
On écrit $\dfrac{u}{v} = u \times \dfrac{1}{v}$, puis on dérive ce produit :
$$u' \times \frac{1}{v} + u \times \left(-\frac{v'}{v^2}\right) = \frac{u'v - uv'}{v^2}$$
:::

:::question Faut-il la formule du quotient pour $\dfrac{x^2 + 5}{4}$ ?
Non. Le dénominateur est un nombre : c'est $\dfrac{1}{4}(x^2 + 5)$, de dérivée $\dfrac{1}{4} \times 2x = \dfrac{x}{2}$. De même, $\dfrac{3}{v}$ se dérive comme $3 \times \dfrac{1}{v}$.
:::

:::remarque Pour aller plus loin
En terminale, on verra que $x \mapsto g(ax + b)$ a pour dérivée $x \mapsto a\,g'(ax + b)$. Ainsi, la dérivée de $(3x - 1)^4$ est $3 \times 4(3x - 1)^3 = 12(3x - 1)^3$.
:::`
      },
      {
        title: '4. Le signe de la dérivée donne les variations',
        content: r`:::idee
$f'(x)$ est la pente de la tangente. Si toutes les pentes sont positives, la courbe monte.
:::

:::theoreme Signe et variations (admis)
Soit $f$ dérivable sur un **intervalle** $I$.
• Si $f' > 0$ sur $I$, alors $f$ est strictement **croissante** sur $I$.
• Si $f' < 0$ sur $I$, alors $f$ est strictement **décroissante** sur $I$.
• Si $f' = 0$ sur tout $I$, alors $f$ est **constante** sur $I$.

Les deux premiers résultats restent vrais si $f'$ s'annule en quelques points isolés.
Réciproquement, si $f$ est croissante sur $I$, alors $f' \geqslant 0$ sur $I$ ; si $f$ est décroissante, alors $f' \leqslant 0$.
:::

:::exemple Étudier $f(x) = x^3 - 6x^2 + 9x - 1$ sur $[0 ; 4]$
$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$. Ce trinôme est positif à l'extérieur de ses racines $1$ et $3$, négatif entre elles.

| $x$ | $0$ | | $1$ | | $3$ | | $4$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-1$ | ↗ | $3$ | ↘ | $-1$ | ↗ | $3$ |
:::

Voici la courbe, le signe de $f'(x)$ et les variations de $f$ en dessous.

` + REGARD + r`

:::methode Si on donne la courbe de $f'$
On regarde si cette courbe est au-dessus ou en dessous de l'axe des abscisses, et non si elle monte. Au-dessus : $f' > 0$, donc $f$ est croissante.
:::

:::question On sait que $f'(2) < 0$. A-t-on $f(2) < 0$ ?
Pas forcément. Dans l'exemple, $f'(2) = -3$, mais $f(2) = 1$. Le signe de $f'$ donne le **sens** de la courbe, pas sa hauteur.
:::`
      },
      {
        title: '5. Les extremums : quand la dérivée s\'annule',
        content: r`:::definition Extremum local
$f(c)$ est un **maximum local** si $f(x) \leqslant f(c)$ pour tout $x$ d'un intervalle ouvert contenant $c$. C'est un **minimum local** si $f(x) \geqslant f(c)$. Un **extremum** est un maximum ou un minimum.
:::

:::propriete
Soit $f$ dérivable sur un intervalle ouvert contenant $c$.
• Si $f(c)$ est un extremum local, alors $f'(c) = 0$ : la tangente est horizontale.
• Si $f'$ s'annule en $c$ **en changeant de signe**, alors $f(c)$ est un extremum local : un maximum si $f'$ passe de $+$ à $-$, un minimum si elle passe de $-$ à $+$.
:::

` + NULLE + r`

À droite, la tangente est horizontale, mais la courbe continue de monter.

:::contre-exemple Dérivée nulle, sans extremum
Pour $f(x) = x^3 - 3x^2 + 3x + 1$, on a $f'(x) = 3x^2 - 6x + 3 = 3(x - 1)^2$. Donc $f'(1) = 0$. Pourtant, $f'$ est positive avant et après $1$ : $f$ est croissante sur $\mathbb{R}$.
:::

:::question La fonction de la partie 4, étudiée sur $[0 ; 5]$, a-t-elle pour maximum $3$ ?
Non : $f(5) = 19$. Le nombre $3$ est un maximum **local**. Sur un intervalle fermé, on compare les extremums locaux **et** les valeurs aux bornes.
:::`
      },
      {
        title: '6. Étudier une fonction du second degré',
        content: r`:::propriete
Pour $f(x) = ax^2 + bx + c$, avec $a \neq 0$, on a $f'(x) = 2ax + b$. Elle s'annule en changeant de signe en $\alpha = -\dfrac{b}{2a}$.
• Si $a > 0$ : $f$ est décroissante puis croissante, et $f(\alpha)$ est son **minimum**.
• Si $a < 0$ : $f$ est croissante puis décroissante, et $f(\alpha)$ est son **maximum**.
:::

On retrouve le sommet de la parabole (chapitre 1A1).

:::exemple
Pour $f(x) = -2x^2 + 8x - 3$, on a $f'(x) = -4x + 8$, qui s'annule en $2$. Avant $2$, elle est positive ; après, négative.

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | | ↗ | $5$ | ↘ | |

Le maximum est $f(2) = -8 + 16 - 3 = 5$.
:::`
      },
      {
        title: '7. Fonctions paires, fonctions impaires',
        content: r`:::definition
Soit $f$ définie sur un ensemble $D$ **symétrique par rapport à $0$** : si $x$ est dans $D$, alors $-x$ aussi.
• $f$ est **paire** si, pour tout $x$ de $D$, $f(-x) = f(x)$.
• $f$ est **impaire** si, pour tout $x$ de $D$, $f(-x) = -f(x)$.
:::

` + PARITE + r`

:::propriete Symétrie de la courbe
Dans un repère orthogonal, la courbe d'une fonction paire est symétrique par rapport à l'**axe des ordonnées**. Celle d'une fonction impaire est symétrique par rapport à l'**origine**.
:::

Il suffit alors d'étudier $f$ pour $x \geqslant 0$, puis de compléter par symétrie.

:::exemple
• $f(x) = x^4 - 3x^2$ : $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2 = f(x)$. Elle est paire.
• $g(x) = \dfrac{x}{x^2 + 4}$ : $g(-x) = \dfrac{-x}{x^2 + 4} = -g(x)$. Elle est impaire, comme $x^3$ et $\dfrac{1}{x}$.
• $h(x) = x^2 + x$ : $h(1) = 2$ et $h(-1) = 0$. Ces nombres ne sont ni égaux ni opposés : $h$ n'est ni paire ni impaire.
:::

:::question La fonction racine carrée est-elle paire ?
Ni paire ni impaire : $[0 ; +\infty[$ n'est pas symétrique par rapport à $0$.
:::`
      },
      {
        title: '8. Se servir des variations',
        content: r`| But | Fonction à étudier |
|---|---|
| Rendre une grandeur maximale ou minimale | cette grandeur, écrite avec **une seule** variable |
| Démontrer que $f(x) \geqslant g(x)$ | la différence $f(x) - g(x)$ : son minimum est-il positif ou nul ? |
| Comparer deux courbes | la différence $f(x) - g(x)$ : quel est son signe ? |

:::exemple Clôturer $36$ m² au moindre coût
Un jardin rectangulaire de $36$ m² a pour côtés $x$ et $\dfrac{36}{x}$, en mètres. Son périmètre est $P(x) = 2x + \dfrac{72}{x}$, avec $x > 0$.
$$P'(x) = 2 - \frac{72}{x^2} = \frac{2(x - 6)(x + 6)}{x^2}$$
Comme $x^2 > 0$ et $x + 6 > 0$, $P'(x)$ a le signe de $x - 6$. Donc $P$ décroît jusqu'à $6$, puis croît. La clôture la plus courte mesure $P(6) = 24$ m : le jardin est un carré.
:::

:::exemple Courbes de $x^2$ et de $x + 2$
$x^2 - (x + 2) = x^2 - x - 2 = (x + 1)(x - 2)$. Cette différence est négative entre $-1$ et $2$ : sur $]-1 ; 2[$, la courbe de $x^2$ est **au-dessous** de la droite. À l'extérieur, elle est au-dessus.
:::`
      },
      {
        title: '9. Approcher une solution : la méthode de Newton',
        content: r`On part d'un nombre $x_0$, proche d'une solution de $f(x) = 0$. On remplace la courbe par sa tangente, qui coupe l'axe des abscisses en $x_1$. Puis on recommence à partir de $x_1$.

` + NEWTON + r`

:::propriete
La tangente au point d'abscisse $x_n$ a pour équation $y = f'(x_n)(x - x_n) + f(x_n)$. Pour $y = 0$, si $f'(x_n) \neq 0$, on trouve :
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$
:::

:::exemple Approcher $\sqrt{2}$, solution positive de $x^2 - 2 = 0$
$f'(x) = 2x$ et $x_0 = 2$, donc $x_1 = 2 - \dfrac{2}{4} = 1{,}5$. Puis $x_2 \approx 1{,}4167$ et $x_3 \approx 1{,}414216$. Or $\sqrt{2} \approx 1{,}414214$.
:::` + CODE + r`L'appel ` + '`newton(2, 3)`' + r` calcule $x_3$. La méthode peut échouer si $f'(x_n)$ est nul ou très petit.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Dresser le tableau de variations d\'un polynôme de degré 3',
        example: r`Étudier les variations de $f(x) = x^3 + 3x^2 - 24x + 10$ sur $\mathbb{R}$, et préciser ses extremums locaux.`,
        steps: [
          r`**Dériver et factoriser.** $f'(x) = 3x^2 + 6x - 24 = 3(x^2 + 2x - 8)$. Le trinôme a pour discriminant $4 + 32 = 36$ et pour racines $\dfrac{-2 - 6}{2} = -4$ et $\dfrac{-2 + 6}{2} = 2$.`,
          r`**Trouver le signe de $f'(x)$.** Le coefficient de $x^2$ est positif : $f'(x)$ est positive à l'extérieur des racines, négative entre elles.`,
          r`**Calculer les images.** $f(-4) = -64 + 48 + 96 + 10 = 90$ et $f(2) = 8 + 12 - 48 + 10 = -18$.`,
          r`**Dresser le tableau et conclure.**

| $x$ | $-\infty$ | | $-4$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | | ↗ | $90$ | ↘ | $-18$ | ↗ | |

Maximum local $90$, atteint en $-4$ ; minimum local $-18$, atteint en $2$.`
        ]
      },
      {
        title: 'Méthode : Étudier les variations d\'une fonction quotient',
        example: r`Étudier les variations de $f(x) = \dfrac{x^2 + 5}{x + 2}$ sur $]-2 ; +\infty[$.`,
        steps: [
          r`**Poser $u$ et $v$.** $u(x) = x^2 + 5$ et $v(x) = x + 2$, donc $u'(x) = 2x$ et $v'(x) = 1$. Sur l'intervalle, $v$ ne s'annule pas.`,
          r`**Calculer $f'(x)$.** On trouve : $$\begin{aligned} f'(x) &= \frac{2x(x + 2) - (x^2 + 5)}{(x + 2)^2} \\ &= \frac{x^2 + 4x - 5}{(x + 2)^2} \end{aligned}$$`,
          r`**Trouver le signe.** $(x + 2)^2 > 0$ : $f'(x)$ a le signe du numérateur, $x^2 + 4x - 5 = (x + 5)(x - 1)$. Sur $]-2 ; +\infty[$, $x + 5 > 0$ : il reste le signe de $x - 1$.`,
          r`**Conclure.** $f$ est décroissante sur $]-2 ; 1]$ et croissante sur $[1 ; +\infty[$. Son minimum est $f(1) = \dfrac{6}{3} = 2$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème d\'optimisation',
        example: r`Aux coins d'une feuille carrée de $18$ cm de côté, on découpe quatre carrés de côté $x$ cm, puis on relève les bords. Pour quel $x$ la boîte a-t-elle le plus grand volume ?`,
        steps: [
          r`**Écrire la grandeur avec une seule variable.** Le fond est un carré de côté $18 - 2x$, la hauteur est $x$ : $V(x) = x(18 - 2x)^2$, avec $0 < x < 9$.

` + BOITE,
          r`**Dériver.** $V(x) = 4x^3 - 72x^2 + 324x$, donc : $$\begin{aligned} V'(x) &= 12x^2 - 144x + 324 \\ &= 12(x - 3)(x - 9) \end{aligned}$$`,
          r`**Trouver le signe sur l'intervalle.** Si $0 < x < 9$, alors $x - 9 < 0$. Donc $V'(x) > 0$ avant $3$ et $V'(x) < 0$ après $3$.`,
          r`**Répondre à la question.** Le volume est maximal pour $x = 3$ cm. Il vaut $V(3) = 3 \times 12^2 = 432$ cm³.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité en étudiant une fonction',
        example: r`Démontrer que, pour tout $x \geqslant 0$, $x^3 + 16 \geqslant 12x$.`,
        steps: [
          r`**Étudier la différence.** On pose $g(x) = x^3 - 12x + 16$. On veut montrer que $g(x) \geqslant 0$.`,
          r`**Dériver.** $g'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$. Pour $x \geqslant 0$, $x + 2 > 0$ : $g'(x)$ a le signe de $x - 2$.`,
          r`**Trouver le minimum.** $g$ décroît sur $[0 ; 2]$, puis croît sur $[2 ; +\infty[$. Son minimum est $g(2) = 8 - 24 + 16 = 0$.`,
          r`**Conclure.** Pour tout $x \geqslant 0$, $g(x) \geqslant 0$, soit $x^3 + 16 \geqslant 12x$. L'égalité a lieu pour $x = 2$.`
        ]
      },
      {
        title: 'Méthode : Étudier la position d\'une courbe et d\'une tangente',
        example: r`Soit $f(x) = x^3$. Étudier la position de sa courbe par rapport à sa tangente $T$ au point d'abscisse $-1$. (Pour deux courbes : mêmes étapes avec $f(x) - g(x)$.)`,
        steps: [
          r`**Écrire l'équation de la tangente.** $f(-1) = -1$ et $f'(-1) = 3$, donc $y = 3(x + 1) - 1 = 3x + 2$.`,
          r`**Factoriser la différence.** $d(x) = x^3 - 3x - 2$. Elle s'annule deux fois en $-1$, au point de contact : on cherche $(x + 1)^2(x + p)$. Le terme constant donne $p = -2$. On développe pour vérifier : $(x^2 + 2x + 1)(x - 2) = x^3 - 3x - 2$.`,
          r`**Étudier son signe.** $(x + 1)^2 > 0$ pour $x \neq -1$ : $d(x)$ a le signe de $x - 2$.`,
          r`**Conclure.** La courbe est au-dessous de $T$ sur $]-\infty ; -1[$ et sur $]-1 ; 2[$, au-dessus sur $]2 ; +\infty[$.`
        ]
      }
    ],
    traps: [
      r`**Écrire $(uv)' = u'v'$.** Un produit donne **deux** termes : $u'v + uv'$. De même, $\left(\dfrac{u}{v}\right)'$ n'est pas $\dfrac{u'}{v'}$.`,
      r`**Échanger les termes du quotient.** C'est $u'v - uv'$, dans cet ordre. On met $u$ entre parenthèses : le signe $-$ porte sur tout le terme.`,
      r`**Croire que $f'(c) = 0$ suffit pour un extremum.** Il faut aussi que $f'$ change de signe en $c$.`,
      r`**Confondre le signe de $f$ et celui de $f'$.** Le premier dit si la courbe est au-dessus de l'axe des abscisses ; le second, si elle monte.`,
      r`**Réunir deux intervalles.** La dérivée de $\dfrac{1}{x}$ est négative pour tout $x \neq 0$. Pourtant, la fonction n'est pas décroissante sur la réunion : elle passe de $-1$, pour $x = -1$, à $1$, pour $x = 1$.`
    ],
    recap: [
      r`**Dérivées usuelles** : $(x^n)' = nx^{n-1}$ ; $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$ ; $(\sqrt{x})' = \dfrac{1}{2\sqrt{x}}$.`,
      r`**Produit** : $(uv)' = u'v + uv'$.`,
      r`**Inverse et quotient** : $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$ et $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.`,
      r`**Variations** : $f' > 0$ sur un intervalle, $f$ y est croissante ; $f' < 0$, $f$ y est décroissante.`,
      r`**Extremum local** : $f'$ s'annule **en changeant de signe**.`,
      r`**Paire** : $f(-x) = f(x)$. **Impaire** : $f(-x) = -f(x)$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
