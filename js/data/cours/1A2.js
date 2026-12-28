/**
 * Cours 1A2 : nombre dérivé, taux de variation et tangente. Format : README, « Cours ». Contenu original.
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

  // Sécantes à la courbe de x² passant par A(1 ; 1), pour h = 2, 1 et 0,5 ; la tangente en rouge
  const S = plan(16, 16, [-1, 3.5], [-2, 10], 56, 21);
  const SECANTES = fig(332, 290, 'Courbe de la fonction carré, en bleu, et point A (1 ; 1). Trois sécantes orange partent de A : vers le point (3 ; 9), pour h = 2, de pente 4 ; vers le point (2 ; 4), pour h = 1, de pente 3 ; vers le point (1,5 ; 2,25), pour h = 0,5, de pente 2,5. La tangente en A, en rouge, a pour pente 2.',
    S.grille(2) + S.axes + S.courbe((x) => x * x)
    + [[4, 3.25, 10], [3, 3.5, 8.5], [2.5, 3.5, 7.25]].map(([m, x, y]) => S.droite(1 - 1.5 / m, -0.5, x, y, C.orange, 1.7) + S.texte(3.5, y, 7, 5, `pente ${String(m).replace('.', ',')}`, C.orange, 'start')).join('')
    + S.droite(-0.5, -2, 3.5, 6, C.rouge, 2.6) + S.nombres(2) + S.texte(3.5, 6, 7, 5, 'pente 2', C.rouge, 'start')
    + [[3, 9, 'h = 2'], [2, 4, 'h = 1'], [1.5, 2.25, 'h = 0,5']].map(([x, y, t]) => S.point(x, y, C.orange) + S.texte(x, y, -10, -3, t, C.orange, 'end')).join('')
    + S.point(1, 1, C.rouge) + S.texte(1, 1, 13, 14, 'A', C.rouge));

  // Pente lue avec un pas de 2 : f(2) = 1 et f'(2) = 3/2 ; la courbe est au-dessus de sa tangente
  const E = plan(14, 16, [-2, 5], [-2, 5], 42, 40);
  const LECTURE = fig(328, 314, 'Courbe d’une fonction f, en bleu, passant par le point A (2 ; 1). La tangente en A, en rouge, passe aussi par le point (4 ; 4). Deux flèches vertes vont de A à ce point : on avance de 2, puis on monte de 3.',
    E.grille() + E.axes + E.courbe((x) => 1 + 1.5 * (x - 2) + 0.25 * (x - 2) * (x - 2)) + E.droite(0, -2, 14 / 3, 5, C.rouge, 2.4) + E.nombres()
    + fleche(E.X(2), E.Y(1), E.X(4), E.Y(1), C.vert, 2.2) + fleche(E.X(4), E.Y(1), E.X(4), E.Y(4), C.vert, 2.2) + E.texte(3, 1, 0, 17, '+ 2', C.vert) + E.texte(4, 2.5, 7, 5, '+ 3', C.vert, 'start')
    + E.point(2, 1, C.rouge) + E.texte(2, 1, -9, -6, 'A', C.rouge, 'end') + E.point(4, 4, C.rouge));

  // Position : x² et sa tangente en 1 ; x³ et sa tangente en 0
  const U = plan(8, 16, [-1.5, 2.5], [-2, 5], 36, 24), V = plan(178, 16, [-1.6, 1.6], [-3, 3], 45, 28);
  const POSITION = fig(340, 214, 'Deux courbes en bleu, chacune avec une tangente en rouge. À gauche, la courbe de la fonction carré et sa tangente en A (1 ; 1) : la courbe reste au-dessus. À droite, la courbe de la fonction cube et sa tangente en O (0 ; 0), qui est l’axe des abscisses : la courbe est en dessous à gauche de O, au-dessus à droite.',
    U.axes + U.droite(-0.5, -2, 2.5, 4, C.rouge, 2.4) + U.courbe((x) => x * x) + U.point(1, 1, C.rouge) + U.texte(1, 1, 12, 14, 'A', C.rouge) + T(80, 206, 'reste au-dessus')
    + V.axes + V.droite(-1.6, 0, 1.6, 0, C.rouge, 2.4) + V.courbe((x) => x * x * x) + V.point(0, 0, C.rouge) + V.texte(0, 0, 12, 18, 'O', C.rouge) + T(252, 206, 'traverse la tangente'));

  // Racine carrée et cube, avec leurs points à coordonnées entières
  const Q = plan(10, 42, [-0.5, 4.5], [-3, 3], 30, 28), K = plan(192, 42, [-1.75, 1.75], [-3, 3], 38, 28);
  const RACINE_CUBE = fig(340, 226, 'Deux courbes en bleu. À gauche, la fonction racine carrée : la courbe part de l’origine, passe par (1 ; 1) et (4 ; 2), et monte de moins en moins vite. Il n’y a rien à gauche de 0. À droite, la fonction cube : la courbe monte toujours, passe par (−1 ; −1), (0 ; 0) et (1 ; 1), et elle est aplatie à l’origine.',
    [[Q, Math.sqrt, [0, 1, 4], 85, 'racine carrée'], [K, (x) => x * x * x, [-1, 0, 1], 258, 'cube']].map(([p, f, l, x, nom]) =>
      p.grille() + p.axes + p.nombres().replace(/( y=")[\d.]+(" text-anchor="middle"[^>]*>−1<)/, `$1${R(p.Y(0) - 7)}$2`) + p.courbe(f) + l.map((t) => p.point(t, f(t), C.rouge)).join('') + T(x, 14, nom, C.bleu)).join(''));

  // Valeur absolue : deux demi-droites de pentes -1 et 1
  const W = plan(16, 16, [-4, 4], [-1, 4], 37, 37);
  const ABSOLUE = fig(334, 218, 'Courbe de la fonction valeur absolue : deux demi-droites qui partent de l’origine. Celle de gauche descend, avec la pente −1. Celle de droite monte, avec la pente 1. Elles forment un angle à l’origine.',
    W.grille() + W.axes + W.nombres() + W.courbe(Math.abs) + W.texte(-2, 2, -10, 12, 'pente -1', C.orange, 'end') + W.texte(2, 2, 10, 12, 'pente 1', C.orange, 'start') + W.point(0, 0, C.rouge));

  const PENTES = '\n\n' + ['```python', 'def f(x):', '    return x ** 2', '', 'def pentes(a, n):', '    L = []', '    h = 1', '    for k in range(n):', '        L.append((f(a + h) - f(a)) / h)', '        h = h / 10', '    return L', '```'].join('\n') + '\n\n';

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1A2'] || {};
  window.MATHS_COURSES['1A2'] = {
    title: '1A2 : Nombre dérivé, taux de variation et tangente à une courbe',
    domain: 'Analyse et Fonctions',
    intro: r`Le compteur d'une voiture affiche $50$ km/h. Pourtant, en un instant, la voiture ne parcourt aucune distance. Que mesure donc ce compteur ? La vitesse moyenne sur une durée très courte : un dixième de seconde, un centième…

**La question du chapitre :** comment passer d'une variation **entre deux points** à une variation **en un seul point** ? La réponse est le **nombre dérivé**. Il donne une vitesse à un instant précis, et la pente d'une courbe en un point.`,
    prerequis: [
      { id: '2G3', pour: 'calculer la pente d\'une droite, écrire son équation réduite' },
      { id: '2A3', pour: 'courbes des fonctions carré, inverse et valeur absolue' },
      { id: '2N2', pour: 'développer un carré, réduire au même dénominateur' }
    ],
    objectives: [
      'Calculer un taux de variation, la pente d\'une sécante.',
      'Comprendre le nombre dérivé : la limite du taux de variation.',
      'Lire un nombre dérivé sur un graphique, et tracer une tangente.',
      'Déterminer l\'équation d\'une tangente.',
      'Connaître les fonctions racine carrée et cube : courbe et variations.',
      'Utiliser les nombres dérivés des fonctions usuelles.',
      'Calculer une valeur approchée grâce à la tangente.',
      'Interpréter un nombre dérivé : vitesse instantanée, coût marginal.'
    ],
    keyPoints: [
      {
        title: '1. Le taux de variation : la pente d\'une sécante',
        content: r`:::idee
Entre deux points d'une courbe, de combien monte-t-on en moyenne quand on avance de $1$ ?
:::

:::definition Taux de variation
Soit $f$ une fonction définie sur un intervalle $I$, de courbe $\mathcal{C}_f$. On prend dans $I$ deux nombres $a$ et $b$, avec $a \neq b$. Le **taux de variation** de $f$ entre $a$ et $b$ est :
$$\frac{f(b) - f(a)}{b - a}$$
C'est la pente (le coefficient directeur) de la **sécante** $(AB)$, la droite qui coupe la courbe en $A(a ; f(a))$ et en $B(b ; f(b))$.
:::

:::exemple
Pour $f(x) = x^2$, entre $1$ et $3$ :
$$\frac{f(3) - f(1)}{3 - 1} = \frac{9 - 1}{2} = 4$$
Quand $x$ augmente de $1$, $f(x)$ augmente de $4$ en moyenne.
:::

On note souvent $h$ l'écart entre les abscisses : $b = a + h$, avec $h \neq 0$. Le taux de variation s'écrit alors :
$$\frac{f(a + h) - f(a)}{h}$$

:::question Si le taux de variation est nul, la fonction est-elle constante ?
Pas toujours. Pour $f(x) = x^2$, entre $-1$ et $1$, il est nul car $f(-1) = f(1)$. Pourtant, la courbe descend, puis remonte.
:::`
      },
      {
        title: '2. Le nombre dérivé : quand h se rapproche de 0',
        content: r`:::idee
On garde $A$ fixe et on rapproche $B$ de $A$. Que devient la pente de la sécante ?
:::

Pour $f(x) = x^2$, voici le taux de variation entre $1$ et $1 + h$ :

| $h$ | $-0{,}1$ | $-0{,}01$ | $0{,}01$ | $0{,}1$ |
| --- | --- | --- | --- | --- |
| taux | $1{,}9$ | $1{,}99$ | $2{,}01$ | $2{,}1$ |

Il se rapproche de $2$. Le calcul explique pourquoi : $(1 + h)^2 = 1 + 2h + h^2$, donc, pour $h \neq 0$ :
$$\frac{(1 + h)^2 - 1}{h} = \frac{2h + h^2}{h} = 2 + h$$
Quand $h$ se rapproche de $0$, on dit que $h$ **tend vers** $0$. Alors $2 + h$ tend vers $2$.

:::definition Nombre dérivé
On dit que $f$ est **dérivable en $a$** si son taux de variation entre $a$ et $a + h$ tend vers un seul nombre réel quand $h$ tend vers $0$. Ce nombre, la **limite** du taux, est le **nombre dérivé** de $f$ en $a$, noté $f'(a)$ (« $f$ prime de $a$ ») :
$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
:::

Ainsi, pour $f(x) = x^2$, on a $f'(1) = 2$.

Ce programme donne les pentes des sécantes pour $h = 1$ ; $0{,}1$ ; $0{,}01$…` + PENTES + 'L\'appel `pentes(1, 4)` renvoie, aux erreurs d\'arrondi près, `[3, 2.1, 2.01, 2.001]`.' + r`

:::question Pourquoi ne pas remplacer tout de suite $h$ par $0$ ?
On obtiendrait $\dfrac{0}{0}$, qui n'a pas de sens. On simplifie d'abord par $h$.
:::`
      },
      {
        title: '3. La tangente : la limite des sécantes',
        content: r`Voici la courbe de $f(x) = x^2$ et trois sécantes passant par $A(1 ; 1)$.

` + SECANTES + r`

Quand $h$ diminue, les sécantes tournent autour de $A$. Leurs pentes, $4$, puis $3$, puis $2{,}5$, se rapprochent de $2$. La droite rouge est leur position limite.

:::definition Tangente
Si $f$ est dérivable en $a$, la **tangente** à la courbe au point $A(a ; f(a))$ est la droite qui passe par $A$ et qui a pour pente $f'(a)$.
:::

Voici une autre courbe et sa tangente en $A$.

` + LECTURE + r`

:::methode Lire une pente, ou tracer une tangente
• **Lire** : de $A(2 ; 1)$ à $(4 ; 4)$, deux points de la tangente, on avance de $2$ et on monte de $3$. Donc $f'(2) = \dfrac{3}{2}$.
• **Tracer** : on connaît $A(2 ; 1)$ et $f'(2) = \dfrac{3}{2}$. À partir de $A$, on avance de $2$ et on monte de $3$. On joint $A$ au point obtenu.
:::

:::propriete Le signe de $f'(a)$
• $f'(a) > 0$ : la tangente monte.
• $f'(a) < 0$ : la tangente descend.
• $f'(a) = 0$ : la tangente est **horizontale**.
:::

:::question Sur cette figure, que valent $f(2)$ et $f'(2)$ ?
$f(2) = 1$ est l'**ordonnée** du point $A$. $f'(2) = \dfrac{3}{2}$ est la **pente** de la tangente.
:::`
      },
      {
        title: '4. L\'équation de la tangente',
        content: r`:::propriete
Si $f$ est dérivable en $a$, la tangente à la courbe au point d'abscisse $a$ a pour équation :
$$y = f'(a)(x - a) + f(a)$$
Si $f'(a) = 0$, elle est horizontale : $y = f(a)$.
:::

:::exemple
Pour $f(x) = x^2$ et $a = 1$ : $f(1) = 1$ et $f'(1) = 2$. L'équation est $y = 2(x - 1) + 1$, soit $y = 2x - 1$.
:::

:::demonstration
1. La tangente a pour pente $f'(a)$ : son équation est de la forme $y = f'(a)\,x + p$.
2. Elle passe par $A(a ; f(a))$, donc $f(a) = f'(a) \times a + p$.
3. On en tire $p = f(a) - f'(a) \times a$.
4. Ainsi $y = f'(a)\,x - f'(a) \times a + f(a)$, soit $y = f'(a)(x - a) + f(a)$.
:::

:::question On sait que $f(2) = 3$ et $f'(2) = -1$. Quelle est l'équation de la tangente au point d'abscisse $2$ ?
$y = -(x - 2) + 3$, soit $y = -x + 5$. On contrôle : pour $x = 2$, on trouve bien $y = 3$.
:::`
      },
      {
        title: '5. Deux nouvelles fonctions : la racine carrée et le cube',
        content: r`:::definition
• La fonction **racine carrée** associe à chaque nombre $x \geqslant 0$ le nombre $\sqrt{x}$ : le nombre positif ou nul dont le carré est $x$.
• La fonction **cube** associe à chaque réel $x$ le nombre $x^3 = x \times x \times x$.
:::

` + RACINE_CUBE + r`

:::propriete Variations
• La fonction racine carrée est strictement **croissante** sur $[0 ; +\infty[$.
• La fonction cube est strictement **croissante** sur $\mathbb{R}$.
:::

:::exemple Comparer sans calculatrice
Ces fonctions sont croissantes : les images sont rangées comme les nombres.
• $50 < 53$, donc $\sqrt{50} < \sqrt{53}$.
• $-2{,}4 < -2{,}1$, donc $(-2{,}4)^3 < (-2{,}1)^3$.
:::

:::question $\sqrt{x}$ peut-il être négatif ? Et $x^3$ ?
$\sqrt{x}$, jamais. Mais $x^3$ a le signe de $x$ : $(-2)^3 = -8$.
:::`
      },
      {
        title: '6. Calculer un nombre dérivé',
        content: r`Deux démonstrations à connaître. Le même calcul pour d'autres fonctions : **pour aller plus loin**.

:::demonstration Fonction carré : $f'(a) = 2a$
1. Pour $h \neq 0$, le taux de variation est :
$$\frac{(a + h)^2 - a^2}{h} = \frac{2ah + h^2}{h} = 2a + h$$
2. Quand $h$ tend vers $0$, il tend vers $2a$. Donc $f'(a) = 2a$, pour tout réel $a$.
:::

:::demonstration Fonction inverse : $f'(a) = -\dfrac{1}{a^2}$
1. Soit $a \neq 0$, et $h \neq 0$ assez petit pour que $a + h \neq 0$. On réduit au même dénominateur :
$$\begin{aligned} \frac{1}{a + h} - \frac{1}{a} &= \frac{a - (a + h)}{a(a + h)} \\ &= \frac{-h}{a(a + h)} \end{aligned}$$
2. On divise par $h$ : le taux de variation est $\dfrac{-1}{a(a + h)}$.
3. Quand $h$ tend vers $0$, $a(a + h)$ tend vers $a^2$. Donc $f'(a) = -\dfrac{1}{a^2}$.
:::

Résultats à connaître, où $f'(x)$ est le nombre dérivé en $x$ :

| $f(x)$ | $f'(x)$ | pour |
| --- | --- | --- |
| $mx + p$ | $m$ | tout réel $x$ |
| $x^2$ | $2x$ | tout réel $x$ |
| $x^3$ | $3x^2$ | tout réel $x$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $x \neq 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |

Pour le cube, le taux de variation est $3a^2 + 3ah + h^2$, qui tend vers $3a^2$. Pour la racine carrée, la formule est admise.

:::propriete Somme et multiple (admis)
Si $f(x) = k \times u(x) + v(x)$, où $k$ est un nombre fixé, alors $f'(x) = k \times u'(x) + v'(x)$.
:::

:::exemple
Pour $f(x) = 2x^3 - x + 5$ : $f'(x) = 2 \times 3x^2 - 1 = 6x^2 - 1$. Donc $f'(2) = 6 \times 4 - 1 = 23$.
:::`
      },
      {
        title: '7. Près du point, la tangente remplace la courbe',
        content: r`:::propriete Approximation affine (ou linéaire)
Si $f$ est dérivable en $a$, alors, pour $h$ proche de $0$ :
$$f(a + h) \approx f(a) + f'(a) \times h$$
On remplace $f$ par la **fonction affine tangente** $x \mapsto f(a) + f'(a)(x - a)$.
:::

:::methode Estimer $\sqrt{1{,}02}$ sans calculatrice
1. On choisit $f(x) = \sqrt{x}$, puis $a = 1$, car on connaît $\sqrt{1}$. L'écart est $h = 0{,}02$.
2. On calcule $f(1) = 1$ et $f'(1) = \dfrac{1}{2}$.
3. On applique la formule :
$$\sqrt{1{,}02} \approx 1 + \frac{1}{2} \times 0{,}02 = 1{,}01$$
La calculatrice donne $1{,}00995\ldots$
:::

De même, $\dfrac{1}{1{,}02} \approx 1 - 0{,}02 = 0{,}98$ et $1{,}02^2 \approx 1 + 2 \times 0{,}02 = 1{,}04$.

La courbe est-elle au-dessus ou en dessous de sa tangente ? On étudie le signe de la **différence**.

` + POSITION + r`

:::exemple La courbe de $x^2$ et sa tangente $y = 2x - 1$
$$\begin{aligned} x^2 - (2x - 1) &= x^2 - 2x + 1 \\ &= (x - 1)^2 \end{aligned}$$
Un carré n'est jamais négatif : la courbe est **au-dessus** de sa tangente. En $1{,}02$, l'écart est de $0{,}02^2 = 0{,}0004$.
:::

:::question Une tangente peut-elle traverser la courbe ?
Oui, comme à droite de la figure. Pour $f(x) = x^3$, on a $f'(0) = 0$ : la tangente en $O$ est l'axe des abscisses. Or $x^3$ est négatif avant $0$ et positif après.
:::`
      },
      {
        title: '8. Un point sans tangente : la valeur absolue en 0',
        content: r`Voici la courbe de $f(x) = |x|$.

` + ABSOLUE + r`

:::exemple Pourquoi elle n'est pas dérivable en $0$
Le taux de variation entre $0$ et $h$ est $\dfrac{|h| - 0}{h}$ :
• si $h > 0$, alors $|h| = h$ et il vaut $1$ ;
• si $h < 0$, alors $|h| = -h$ et il vaut $-1$.

Il ne se rapproche pas d'un **seul** nombre : il n'a pas de limite. La courbe se trace sans lever le crayon, mais elle a un **point anguleux** à l'origine, sans tangente.
:::

:::question Cette fonction est-elle dérivable en $3$ ?
Oui. Près de $3$, on a $|x| = x$ : le taux de variation vaut $1$, et le nombre dérivé aussi.
:::

:::demonstration La racine carrée n'est pas dérivable en $0$
1. Pour $h > 0$, son taux de variation entre $0$ et $h$ est $\dfrac{\sqrt{h}}{h} = \dfrac{1}{\sqrt{h}}$.
2. Quand $h$ tend vers $0$, $\sqrt{h}$ aussi : ce quotient devient aussi grand que l'on veut. Il n'a pas de limite réelle.
:::`
      },
      {
        title: '9. Donner un sens au nombre dérivé',
        content: r`| Fonction | Taux de variation | Nombre dérivé |
| --- | --- | --- |
| distance $d(t)$ | vitesse moyenne | **vitesse instantanée** |
| coût $C(q)$ | coût moyen d'un objet de plus | **coût marginal** |

L'unité de $f'(a)$ est celle de $f(x)$ **par** unité de $x$ : des mètres par seconde, des euros par objet.

:::exemple Une bille qui tombe
En $t$ secondes, elle parcourt $d(t) = 5t^2$ mètres. Entre $1$ et $1 + h$, sa vitesse moyenne est :
$$\begin{aligned} \frac{5(1 + h)^2 - 5}{h} &= \frac{10h + 5h^2}{h} \\ &= 10 + 5h \end{aligned}$$
Quand $h$ tend vers $0$, elle tend vers $10$. À l'instant $t = 1$ s, la vitesse est $d'(1) = 10$ m/s.
:::

:::exemple Un objet de plus
Le coût de $q$ objets est $C(q) = 0{,}5q^2 + 10q$ euros, donc $C'(q) = q + 10$. Après $20$ objets, en produire un de plus coûte environ $C'(20) = 30$ €. Le coût exact est $C(21) - C(20) = 30{,}5$ €.
:::

:::question Une cuve contient $V(t)$ litres au bout de $t$ minutes, et $V'(10) = -3$. Que se passe-t-il ?
À cet instant, la cuve se vide, à la vitesse de $3$ litres par minute.
:::

:::remarque En physique
Si $y = f(x)$, on écrit $\dfrac{\Delta y}{\Delta x}$ pour un taux de variation et $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ pour $f'(x)$.
:::

:::remarque Pour l'épreuve anticipée
Elle est **sans calculatrice** : les questions repliées y préparent.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un nombre dérivé à partir du taux de variation (pour aller plus loin)',
        example: r`Soit $f(x) = x^2 - 3x + 1$. Démontrer que $f$ est dérivable en $2$ et calculer $f'(2)$.`,
        steps: [
          r`**Calculer $f(2)$.** $f(2) = 4 - 6 + 1 = -1$.`,
          r`**Développer $f(2 + h)$.** $(2 + h)^2 - 3(2 + h) + 1 = 4 + 4h + h^2 - 6 - 3h + 1 = h^2 + h - 1$.`,
          r`**Écrire le taux, puis simplifier par $h$.** Pour $h \neq 0$ : $\dfrac{h^2 + h - 1 - (-1)}{h} = \dfrac{h^2 + h}{h} = h + 1$.`,
          r`**Faire tendre $h$ vers $0$.** $h + 1$ tend vers $1$ : $f$ est dérivable en $2$ et $f'(2) = 1$.`
        ]
      },
      {
        title: 'Méthode : Lire graphiquement un nombre dérivé',
        example: r`Sur un graphique, la tangente à la courbe de $f$ en $A(1 ; 2)$ passe aussi par $B(3 ; -2)$. Déterminer $f(1)$, $f'(1)$ et l'équation de cette tangente.`,
        steps: [
          r`**Lire l'ordonnée du point.** $A(1 ; 2)$ est sur la courbe, donc $f(1) = 2$.`,
          r`**Calculer la pente avec deux points de la tangente.** $f'(1) = \dfrac{y_B - y_A}{x_B - x_A} = \dfrac{-2 - 2}{3 - 1} = -2$. La tangente descend : ce signe convient.`,
          r`**Écrire l'équation.** $y = -2(x - 1) + 2$, soit $y = -2x + 4$. Pour $x = 3$, on retrouve l'ordonnée de $B$ : $-6 + 4 = -2$.`
        ]
      },
      {
        title: 'Méthode : Déterminer l\'équation de la tangente en un point',
        example: r`Soit $f(x) = x^2 - 3x + 1$. Déterminer l'équation de la tangente à la courbe de $f$ au point d'abscisse $2$.`,
        steps: [
          r`**Calculer $f(a)$.** $f(2) = -1$ : la tangente passe par $A(2 ; -1)$.`,
          r`**Calculer $f'(a)$.** $f'(x) = 2x - 3$, donc $f'(2) = 1$ : c'est sa pente.`,
          r`**Remplacer dans la formule.** $y = f'(2)(x - 2) + f(2)$ devient $y = (x - 2) - 1$, soit $y = x - 3$.`,
          r`**Contrôler avec le point.** Pour $x = 2$, on trouve $y = 2 - 3 = -1$ : la droite passe bien par $A$.`
        ]
      },
      {
        title: 'Méthode : Trouver le point où la tangente a une pente donnée',
        example: r`En quel point de la courbe de $f(x) = x^2$ la tangente est-elle parallèle à la droite d'équation $y = 4x - 1$ ?`,
        steps: [
          r`**Traduire par une équation.** Deux droites parallèles ont la même pente : on cherche $a$ tel que $f'(a) = 4$. (Pour une tangente horizontale, on résout $f'(a) = 0$.)`,
          r`**Résoudre.** $2a = 4$, donc $a = 2$.`,
          r`**Conclure.** $f(2) = 4$ : le point est $A(2 ; 4)$. La tangente y a pour équation $y = 4(x - 2) + 4$, soit $y = 4x - 4$ : elle est bien parallèle à la droite donnée.`
        ]
      }
    ],
    traps: [
      r`**Confondre $f(a)$ et $f'(a)$.** $f(a)$ est l'ordonnée du point ; $f'(a)$, la pente de la tangente.`,
      r`**Inverser la pente.** On divise la variation des ordonnées par celle des abscisses, en tenant compte des graduations. La droite qui passe par $(0 ; 2)$ et $(3 ; 0)$ a pour pente $-\dfrac{2}{3}$.`,
      r`**Oublier $- a$ dans l'équation.** La droite $y = f'(a)\,x + f(a)$ a la bonne pente, mais en général, elle ne passe pas par $A$.`,
      r`**Croire que $f'(a) = 0$ signifie $f(a) = 0$.** Pour $f(x) = x^2 + 1$, $f'(0) = 0$, mais $f(0) = 1$.`,
      r`**Croire qu'une tangente ne touche la courbe qu'une fois.** Elle peut la recouper plus loin. Ce qui la définit : le point $A$ et la pente $f'(a)$.`
    ],
    recap: [
      r`**Taux de variation** entre $a$ et $a + h$ : $\dfrac{f(a + h) - f(a)}{h}$. C'est la pente d'une sécante.`,
      r`**Nombre dérivé** $f'(a)$ : la limite de ce taux quand $h$ tend vers $0$. C'est la pente de la tangente, une vitesse instantanée, un coût marginal.`,
      r`**Tangente** au point d'abscisse $a$ : $$y = f'(a)(x - a) + f(a)$$`,
      r`**Nombres dérivés usuels** : $m$ pour $mx + p$ ; $2x$ pour $x^2$ ; $3x^2$ pour $x^3$ ; $-\dfrac{1}{x^2}$ pour $\dfrac{1}{x}$ ; $\dfrac{1}{2\sqrt{x}}$ pour $\sqrt{x}$.`,
      r`**Racine carrée et cube** : croissantes, l'une sur $[0 ; +\infty[$, l'autre sur $\mathbb{R}$.`,
      r`**Valeur approchée** : $f(a + h) \approx f(a) + f'(a) \times h$, pour $h$ proche de $0$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
