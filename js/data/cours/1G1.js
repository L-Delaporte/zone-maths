/**
 * Cours 1G1 : trigonométrie, cercle trigonométrique, radian, cosinus et sinus d'un réel. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, T, L, ligne, polygone, cercle, point, fleche, nom, droit, angle, code, fig } = window.MathsGenerators.atelierFigures;
  const PI = Math.PI;
  /** Point du cercle de centre [x, y] et de rayon R, associé au réel t */
  const pt = (x, y, R, t) => [x + R * Math.cos(t), y - R * Math.sin(t)];
  const arc = (x, y, R, a, b, o) => ligne([...Array(41).keys()].map((k) => pt(x, y, R, a + (b - a) * k / 40)), o);
  const fin = { c: C.gris, w: 1.3 }, tirets = (c) => ({ c, w: 1.6, d: '5 4' });
  /** Axes gradués en O, avec I et J */
  const axes = (x, y, R, d = 24) => fleche([x - R - d, y], [x + R + d, y], fin) + fleche([x, y + R + d], [x, y - R - d], fin);
  const petitArc = (x, y, R, a, b, c) => arc(x, y, R, a, b - (b > a ? 0.12 : -0.12), { c, w: 2.4 }) + fleche(pt(x, y, R, b - (b > a ? 0.16 : -0.16)), pt(x, y, R, b), { c, w: 2.4 });

  // La droite des réels, tangente en I, et son enroulement : 1, 2, 3 et -1
  const ENROULE = (() => {
    const x = 90, y = 215, R = 62, X = x + R, P = (t) => pt(x, y, R, t);
    let s = cercle(x, y, R, { w: 2 }) + fleche([X, y + 1.65 * R], [X, y - 3.45 * R], { c: C.bleu, w: 2 });
    for (const t of [-1, 1, 2, 3]) {
      const c = t < 0 ? C.rouge : C.bleu;
      // chemin d'un point de la droite pendant l'enroulement : le fil encore tendu est tangent au cercle
      s += ligne([...Array(31).keys()].map((k) => { const u = t * k / 30, [a, b] = P(u); return [a - (t - u) * R * Math.sin(u), b - (t - u) * R * Math.cos(u)]; }), { c: C.gris, w: 1.2, d: '3 4' });
      s += L(X - 5, y - t * R, X + 5, y - t * R, { c, w: 2 }) + T(X + 18, y - t * R + 5, t, { c }) + point(P(t), c);
      const Q = pt(x, y, R - 15, t); s += T(Q[0], Q[1] + 5, t, { c });
    }
    return fig('Cercle de rayon 1 et droite graduée verticale qui le touche au point I. Le 0 de la droite est en I. On enroule la droite : ses graduations 1, 2 et 3 arrivent sur le cercle en tournant dans le sens direct, la graduation −1 en tournant dans l\'autre sens. Le point 3 est presque à l\'opposé de I.',
      s + point([X, y]) + T(X + 18, y + 5, '0') + T(X - 13, y + 5, 'I', { g: 700 }) + point([x, y], C.gris) + T(x - 11, y + 5, 'O', { g: 700 }));
  })();

  // Un radian : l'arc a la longueur du rayon
  const RADIAN = (() => {
    const x = 120, y = 110, R = 90, A = [x + R, y], B = pt(x, y, R, 1);
    return fig('Cercle de centre O et de rayon R. L\'arc de A à B a pour longueur R, comme le rayon. L\'angle au centre AOB mesure alors 1 radian, soit environ 57 degrés.',
      cercle(x, y, R, { c: C.gris, w: 1.4 }) + L(x, y, ...A) + L(x, y, ...B) + arc(x, y, R, 0, 1, { c: C.bleu, w: 4 }) + point([x, y]) + point(A) + point(B)
      + T(x - 11, y + 14, 'O', { g: 700 }) + T(x + R + 12, y + 5, 'A', { g: 700 }) + T(B[0] + 5, B[1] - 9, 'B', { g: 700 }) + T(x + R / 2 + 8, y + 18, 'R') + T(x + 14, y - 46, 'R')
      + T(pt(x, y, R + 38, 0.5)[0] + 6, pt(x, y, R + 38, 0.5)[1] + 5, 'longueur R', { c: C.bleu }) + angle([x, y], A, B, '1 rad'));
  })();

  // Seize réels remarquables
  const SEIZE = (() => {
    const x = 160, y = 150, R = 100;
    const l = [[0, '0'], [1 / 6, 'π/6'], [1 / 4, 'π/4'], [1 / 3, 'π/3'], [1 / 2, 'π/2'], [2 / 3, '2π/3'], [3 / 4, '3π/4'], [5 / 6, '5π/6'], [1, 'π'], [-5 / 6, '−5π/6'], [-3 / 4, '−3π/4'], [-2 / 3, '−2π/3'], [-1 / 2, '−π/2'], [-1 / 3, '−π/3'], [-1 / 4, '−π/4'], [-1 / 6, '−π/6']];
    const coul = (k) => (Number.isInteger(k * 2) ? C.encre : Number.isInteger(k * 4) ? C.rouge : Number.isInteger(k * 3) ? C.vert : C.bleu);
    let s = cercle(x, y, R, { w: 1.8 }) + L(x - R, y, x + R, y, fin) + L(x, y - R, x, y + R, fin);
    for (const [k, t] of l) { const [a, b] = pt(x, y, R, k * PI), d = R + (Math.abs(Math.cos(k * PI)) > 0.8 ? 27 : 20), [u, v] = pt(x, y, d, k * PI); s += (Number.isInteger(k * 2) ? '' : L(x, y, a, b, { c: coul(k), w: 0.9, d: '2 4' })) + point([a, b], coul(k)) + T(u, v + 5, t, { c: coul(k) }); }
    return fig('Cercle trigonométrique avec seize points remarquables. Moitié du haut, dans le sens direct : 0, π/6, π/4, π/3, π/2, 2π/3, 3π/4, 5π/6, π. Moitié du bas : les opposés, de −π/6, juste sous 0, à −5π/6, juste sous π.', s);
  })();

  // Coordonnées du point M associé à x
  const COORD = (() => {
    const x = 130, y = 125, R = 95, t = 0.85, M = pt(x, y, R, t), H = [M[0], y], K = [x, M[1]];
    return fig('Cercle trigonométrique de centre O, avec I(1 ; 0) et J(0 ; 1). Le point M est associé au réel x. H est son projeté sur l\'axe des abscisses, K son projeté sur l\'axe des ordonnées. OH vaut cos(x), OK vaut sin(x). Le triangle OHM est rectangle en H.',
      axes(x, y, R) + cercle(x, y, R, { w: 1.8 }) + arc(x, y, R, 0, t, { c: C.orange, w: 4 }) + L(x, y, ...M) + L(...M, ...H, tirets(C.rouge)) + L(...M, ...K, tirets(C.bleu)) + L(x, y, ...H, { c: C.bleu, w: 4 }) + L(x, y, ...K, { c: C.rouge, w: 4 }) + droit(H, M, [x, y], { c: C.gris })
      + point(M) + T(M[0] + 10, M[1] - 7, 'M', { g: 700 }) + T(H[0], y + 17, 'H', { g: 700 }) + T(x - 11, K[1] + 5, 'K', { g: 700 }) + T(x - 10, y + 16, 'O', { g: 700 }) + T(x + R + 11, y + 16, 'I', { g: 700 }) + T(x - 11, y - R - 7, 'J', { g: 700 })
      + T(x + 30, y + 17, 'cos(x)', { c: C.bleu, t: 13 }) + T(x - 26, y - 28, 'sin(x)', { c: C.rouge, t: 13 }) + T(pt(x, y, R + 13, t / 2)[0], pt(x, y, R + 13, t / 2)[1] + 5, 'x', { c: C.orange, t: 16 }));
  })();

  // Premier quart de cercle : les trois points et leurs coordonnées
  const QUART = (() => {
    const x = 46, y = 232, R = 205; let s = fleche([x - 12, y], [x + R + 26, y], fin) + fleche([x, y + 12], [x, y - R - 24], fin) + arc(x, y, R, 0, PI / 2, { w: 2 });
    [[PI / 6, 'π/6', '√3/2', '1/2', C.bleu], [PI / 4, 'π/4', '√2/2', '√2/2', C.rouge], [PI / 3, 'π/3', '1/2', '√3/2', C.vert]].forEach(([t, n, a, b, c]) => { const M = pt(x, y, R, t), N = pt(x, y, R + 20, t); s += L(M[0], M[1], M[0], y, tirets(c)) + L(M[0], M[1], x, M[1], tirets(c)) + point(M, c) + T(N[0] + 2, N[1] + 5, n, { c, t: 15 }) + T(M[0], y + 18, a, { c, t: 13 }) + T(x - 21, M[1] + 5, b, { c, t: 13 }); });
    return fig('Premier quart du cercle trigonométrique. Le point associé à π/6 a pour abscisse √3/2 et pour ordonnée 1/2. Celui de π/4 a pour abscisse √2/2 et pour ordonnée √2/2. Celui de π/3 a pour abscisse 1/2 et pour ordonnée √3/2.',
      s + point([x + R, y]) + T(x + R + 4, y + 18, '1', { t: 13 }) + point([x, y - R]) + T(x - 11, y - R + 5, '1', { t: 13 }) + T(x - 11, y + 16, 'O', { g: 700 }));
  })();

  // Le triangle équilatéral OIM
  const EQUI = (() => {
    const x = 30, y = 165, R = 150, I = [x + R, y], M = pt(x, y, R, PI / 3), H = [x + R / 2, y], O = [x, y];
    return fig('Triangle OIM équilatéral de côté 1 : M est le point associé à π/3. La hauteur issue de M coupe [OI] en son milieu H.',
      arc(x, y, R, 0, PI / 2.4, { c: C.gris, w: 1.3 }) + polygone([O, I, M], { fond: C.bleu, f: 0.12 }) + L(...M, ...H, tirets(C.rouge)) + droit(H, M, I) + code(O, M, 1) + code(M, I, 1) + angle(O, I, M, 'π/3', { r: 26 })
      + point(M) + point(H, C.rouge) + T(x - 11, y + 8, 'O', { g: 700 }) + T(x + R + 11, y + 8, 'I', { g: 700 }) + T(M[0] + 6, M[1] - 10, 'M', { g: 700 }) + T(H[0], y + 19, 'H', { g: 700 }));
  })();

  // Réels associés : -x, π - x, π + x
  const RECT = (() => {
    const x = 160, y = 125, R = 92, t = 0.6, P = [t, PI - t, PI + t, -t].map((u) => pt(x, y, R, u));
    return fig('Cercle trigonométrique. Les points associés à x, π − x, π + x et −x sont les quatre sommets d\'un rectangle de centre O. π − x est le symétrique de x par rapport à l\'axe des ordonnées, −x par rapport à l\'axe des abscisses, π + x par rapport à O.',
      axes(x, y, R) + cercle(x, y, R, { w: 1.8 }) + polygone(P, { c: C.gris, w: 1.4, d: '5 4' }) + L(...P[0], ...P[2], { c: C.gris, w: 1, d: '2 4' }) + arc(x, y, R, 0, t, { c: C.bleu, w: 4 }) + arc(x, y, R, PI - t, PI, { c: C.vert, w: 4 }) + arc(x, y, R, PI, PI + t, { c: C.rouge, w: 4 }) + arc(x, y, R, -t, 0, { c: C.orange, w: 4 })
      + [C.bleu, C.vert, C.rouge, C.orange].map((c, i) => point(P[i], c)).join('') + T(P[0][0] + 9, P[0][1] - 4, 'x', { c: C.bleu, a: 'start', t: 16 }) + T(P[1][0] - 9, P[1][1] - 4, 'π − x', { c: C.vert, a: 'end' }) + T(P[2][0] - 9, P[2][1] + 14, 'π + x', { c: C.rouge, a: 'end' }) + T(P[3][0] + 9, P[3][1] + 14, '−x', { c: C.orange, a: 'start' }));
  })();

  // π/2 - x et π/2 + x
  const DIAG = (() => {
    const x = 130, y = 125, R = 92, t = 0.42, A = pt(x, y, R, t), B = pt(x, y, R, PI / 2 - t), D = pt(x, y, R, PI / 2 + t), u = 1.2 * R * Math.SQRT1_2;
    return fig('Cercle trigonométrique. Les points associés à x et à π/2 − x sont symétriques par rapport à la droite d\'équation y = x. Le point associé à π/2 + x est symétrique de celui de π/2 − x par rapport à l\'axe des ordonnées.',
      axes(x, y, R) + cercle(x, y, R, { w: 1.8 }) + L(x - u, y + u, x + u, y - u, { c: C.gris, w: 1.4, d: '6 4' }) + L(...A, ...B, { c: C.gris, w: 1.2, d: '3 4' }) + L(...B, ...D, { c: C.gris, w: 1.2, d: '3 4' }) + arc(x, y, R, 0, t, { c: C.bleu, w: 4 }) + arc(x, y, R, PI / 2 - t, PI / 2, { c: C.vert, w: 4 }) + arc(x, y, R, PI / 2, PI / 2 + t, { c: C.rouge, w: 4 })
      + point(A, C.bleu) + point(B, C.vert) + point(D, C.rouge) + T(A[0] + 9, A[1], 'x', { c: C.bleu, a: 'start', t: 16 }) + T(B[0] + 6, B[1] - 9, 'π/2 − x', { c: C.vert, a: 'start' }) + T(D[0] - 6, D[1] - 9, 'π/2 + x', { c: C.rouge, a: 'end' }) + T(x - u - 4, y + u + 14, 'y = x', { c: C.gris, a: 'end', t: 13 }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1G1'] || {};
  window.MATHS_COURSES['1G1'] = {
    title: '1G1 : Trigonométrie : cercle trigonométrique, radian, cosinus et sinus d\'un réel',
    domain: 'Géométrie',
    intro: r`On marche au bord d'un bassin rond de rayon $5$ m. On part du point le plus à l'est et on parcourt $10$ m. De quel angle a-t-on tourné autour du centre ? Où se trouve-t-on ?

**La question du chapitre :** comment repérer un point d'un cercle avec un seul nombre, puis calculer ses coordonnées ?`,
    prerequis: [
      { id: 'G2', pour: 'cosinus et sinus d\'un angle aigu dans un triangle rectangle' },
      { id: '2G1', pour: 'coordonnées, points symétriques, distance dans un repère' },
      { id: '2N1', pour: 'calculer avec des racines carrées' }
    ],
    objectives: [
      'Placer sur le cercle trigonométrique le point associé à un réel.',
      'Convertir degrés et radians, calculer une longueur d\'arc.',
      'Lire le cosinus et le sinus d\'un réel, avec leur signe.',
      'Connaître les valeurs remarquables, démontrer celles de $\\frac{\\pi}{4}$ et de $\\frac{\\pi}{3}$.',
      'Utiliser $\\cos^2(x) + \\sin^2(x) = 1$.',
      'Lire par symétrie ceux des réels associés.',
      'Approcher $\\pi$ comme Archimède.'
    ],
    keyPoints: [
      {
        title: '1. Enrouler la droite des réels sur un cercle',
        content: r`:::definition Cercle trigonométrique
Dans un repère orthonormé $(O ; I, J)$, c'est le cercle de centre $O$ et de rayon $1$, parcouru dans le **sens direct** : le sens inverse des aiguilles d'une montre.
:::

:::idee
On pose le $0$ de la droite des réels au point $I(1 ; 0)$, puis on enroule la droite autour du cercle, comme un fil.
:::

` + ENROULE + r`

:::definition Point associé à un réel
Chaque réel $x$ arrive sur un seul point $M$ du cercle : son **image**, ou **point associé** à $x$. On part de $I$ et on parcourt un arc de longueur $|x|$, dans le sens direct si $x > 0$, dans l'autre sens (**indirect**) si $x < 0$.
:::

:::exemple
Le cercle a pour longueur $2\pi \approx 6{,}28$.
• Un tour mesure $2\pi$ : on revient en $I$.
• Un demi-tour mesure $\pi$ : on arrive en $(-1 ; 0)$.
• Un quart de tour mesure $\frac{\pi}{2}$ : on arrive en $J(0 ; 1)$. Dans le sens indirect, $-\frac{\pi}{2}$ mène en $(0 ; -1)$.
:::`
      },
      {
        title: '2. Le radian : mesurer un angle avec une longueur',
        content: r`:::definition Radian
Un angle au centre mesure **$1$ radian** lorsque l'arc qu'il découpe a la même longueur que le rayon.
:::

` + RADIAN + r`

:::propriete Longueur d'arc
Sur un cercle de rayon $R$, un angle de $\theta$ **radians** découpe un arc de longueur
$$\ell = R\,\theta$$
On en déduit $\theta = \dfrac{\ell}{R}$ et $R = \dfrac{\ell}{\theta}$.
:::

Sur le cercle trigonométrique, $R = 1$ : l'angle en radians **est** la longueur de l'arc.

:::exemple La marche autour du bassin
On a parcouru $10$ m sur un cercle de rayon $5$ m : $\theta = \dfrac{10}{5} = 2$ radians.
:::

:::propriete Degrés et radians
$180^\circ$ correspondent à $\pi$ radians, et les deux mesures sont **proportionnelles**.
• Degrés vers radians : on multiplie par $\dfrac{\pi}{180}$.
• Radians vers degrés : on remplace $\pi$ par $180^\circ$.
:::

:::exemple
$36^\circ = 36 \times \dfrac{\pi}{180} = \dfrac{\pi}{5}$ rad. Et $\dfrac{5\pi}{9}$ rad $= \dfrac{5 \times 180^\circ}{9} = 100^\circ$.
:::

:::question Un angle de $3$ radians est-il petit ?
Non : $3$ est proche de $\pi$, c'est presque un demi-tour. Un angle de $3^\circ$, lui, est minuscule. Sans le signe $^\circ$, une mesure est en radians.
:::`
      },
      {
        title: '3. Placer les réels remarquables',
        content: r`On partage le demi-tour, de longueur $\pi$, en $6$, $4$ ou $3$ arcs égaux.

` + SEIZE + r`

En haut, on compte dans le sens direct à partir de $I$ ; en bas, dans l'autre sens.

:::exemple Placer $\dfrac{5\pi}{4}$
Ce sont $5$ arcs de longueur $\frac{\pi}{4}$. Quatre arcs font un demi-tour, il en reste un : on arrive en bas à gauche. C'est aussi le point de $-\frac{3\pi}{4}$.
:::

:::methode Dans quel quart du cercle ?
On compare le réel à $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$ et $2\pi$. Ainsi $\frac{3\pi}{7} < \frac{\pi}{2}$ : le point est en haut à droite. Pour un nombre sans $\pi$, on compare à $1{,}57$, $3{,}14$, $4{,}71$ et $6{,}28$.
:::`
      },
      {
        title: '4. Un même point, une infinité de réels',
        content: r`:::propriete
Ajouter ou retirer un tour ramène au même point : $x$ et $x + 2k\pi$, avec $k$ entier relatif, ont le **même point associé**. Réciproquement, deux réels qui ont le même point associé diffèrent d'un multiple de $2\pi$.
:::

:::exemple Retirer un tour
$\frac{7\pi}{3} = \frac{6\pi}{3} + \frac{\pi}{3} = 2\pi + \frac{\pi}{3}$ : les réels $\frac{7\pi}{3}$ et $\frac{\pi}{3}$ ont le même point associé.
:::

Chaque point est associé à un seul réel de $]-\pi ; \pi]$. (Pour aller plus loin : on l'appelle la **mesure principale**.)

:::question $\dfrac{\pi}{4}$ et $\dfrac{5\pi}{4}$ ont-ils le même point associé ?
Non : leur différence est $\pi$, un **demi**-tour. Les deux points sont diamétralement opposés.
:::`
      },
      {
        title: '5. Cosinus et sinus d\'un réel',
        content: r`:::definition
Soit $M$ le point du cercle trigonométrique associé au réel $x$. Le **cosinus** de $x$ est l'**abscisse** de $M$. Le **sinus** de $x$ est l'**ordonnée** de $M$. On les note $\cos(x)$ et $\sin(x)$.
:::

` + COORD + r`

:::propriete Pour tout réel $x$ et tout entier relatif $k$
• $-1 \leqslant \cos(x) \leqslant 1$ et $-1 \leqslant \sin(x) \leqslant 1$, car le rayon est $1$.
• $\cos(x + 2k\pi) = \cos(x)$ et $\sin(x + 2k\pi) = \sin(x)$, car c'est le même point.
:::

:::exemple
Le point associé à $\pi$ est $(-1 ; 0)$ : $\cos(\pi) = -1$ et $\sin(\pi) = 0$.
:::

**Les signes.** Le cosinus est positif à droite du cercle, négatif à gauche. Le sinus est positif en haut, négatif en bas.

:::propriete Lien avec le triangle rectangle
Si $0 < x < \dfrac{\pi}{2}$, le triangle $OHM$ est rectangle en $H$, avec $OM = 1$. On retrouve le collège :
• côté adjacent sur hypoténuse : $\dfrac{OH}{OM} = \cos(x)$ ;
• côté opposé sur hypoténuse : $\dfrac{HM}{OM} = \sin(x)$.
:::

Sur un cercle de rayon $R$, on multiplie les coordonnées par $R$. Pour le bassin, $x = 2$ et $R = 5$ : $5\cos(2) \approx -2{,}1$ et $5\sin(2) \approx 4{,}5$. On est à $2{,}1$ m à l'ouest du centre et $4{,}5$ m au nord.

:::question Un cosinus peut-il être négatif ?
Oui, dès que $M$ est à gauche de l'axe des ordonnées. Avec l'angle aigu d'un triangle rectangle, cela n'arrive jamais.
:::`
      },
      {
        title: '6. La relation entre cosinus et sinus',
        content: r`:::propriete
Pour tout réel $x$, en notant $\cos^2(x)$ le carré de $\cos(x)$ :
$$\cos^2(x) + \sin^2(x) = 1$$
:::

:::demonstration
Dans un repère orthonormé, $OM^2 = \cos^2(x) + \sin^2(x)$. Or $M$ est sur le cercle de centre $O$ et de rayon $1$, donc $OM^2 = 1$.
:::

:::exemple
Si $\cos(x) = 0{,}8$, alors $\sin^2(x) = 1 - 0{,}64 = 0{,}36$ : $\sin(x)$ vaut $0{,}6$ si $M$ est en haut du cercle, $-0{,}6$ s'il est en bas.
:::`
      },
      {
        title: '7. Les valeurs remarquables',
        content: r`` + QUART + r`

| $x$ | degrés | $\cos(x)$ | $\sin(x)$ |
|---|---|---|---|
| $0$ | $0^\circ$ | $1$ | $0$ |
| $\dfrac{\pi}{6}$ | $30^\circ$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ |
| $\dfrac{\pi}{4}$ | $45^\circ$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ |
| $\dfrac{\pi}{3}$ | $60^\circ$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $\dfrac{\pi}{2}$ | $90^\circ$ | $0$ | $1$ |

De haut en bas du tableau, le point monte sur le cercle : les sinus grandissent. Les cosinus sont les mêmes nombres, dans l'ordre inverse.

:::demonstration Valeurs de $\dfrac{\pi}{4}$
1. $\frac{\pi}{4}$ est la moitié d'un quart de tour : $M$ est sur la droite d'équation $y = x$. Son abscisse et son ordonnée sont égales à un même nombre $c$.
2. La relation $\cos^2 + \sin^2 = 1$ donne $2c^2 = 1$, donc $c^2 = \frac{1}{2}$.
3. $M$ est en haut à droite, donc $c > 0$ et $c = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.
:::

` + EQUI + r`

:::demonstration Valeurs de $\dfrac{\pi}{3}$, avec le point associé $M$
1. $OI = OM = 1$ : le triangle $OIM$ est isocèle en $O$.
2. L'angle en $O$ mesure $60^\circ$. Les deux autres sont égaux : ils mesurent aussi $60^\circ$. Le triangle est **équilatéral**.
3. La hauteur issue de $M$ est donc aussi une médiane : son pied $H$ est le milieu de $[OI]$, et $\cos\left(\frac{\pi}{3}\right) = OH = \frac{1}{2}$.
4. Alors $\sin^2\left(\frac{\pi}{3}\right) = 1 - \frac{1}{4} = \frac{3}{4}$. Le sinus est positif : il vaut $\frac{\sqrt{3}}{2}$.
:::`
      },
      {
        title: '8. Les réels associés : lire par symétrie',
        content: r`Un point en donne d'autres par symétrie. Leurs coordonnées sont les mêmes nombres, parfois avec un autre signe.

` + RECT + r`

Les quatre arcs épais ont la même longueur. Pour $\pi - x$, on fait un demi-tour, puis on recule de $x$ : on est à la même hauteur que pour $x$, de l'autre côté.

` + DIAG + r`

Pour $\frac{\pi}{2} - x$, on part de $J$ et on recule de $x$ : l'abscisse et l'ordonnée sont échangées.

:::propriete Pour tout réel $x$

| Réel $t$ | $\cos(t)$ | $\sin(t)$ | Symétrie |
|---|---|---|---|
| $-x$ | $\cos(x)$ | $-\sin(x)$ | axe des abscisses |
| $\pi - x$ | $-\cos(x)$ | $\sin(x)$ | axe des ordonnées |
| $\pi + x$ | $-\cos(x)$ | $-\sin(x)$ | centre $O$ |
| $\frac{\pi}{2} - x$ | $\sin(x)$ | $\cos(x)$ | droite $y = x$ |
| $\frac{\pi}{2} + x$ | $-\sin(x)$ | $\cos(x)$ | (quart de tour) |

:::

Pour le retrouver, on place $x$ sur un cercle, en haut à droite, près de $I$, et on lit.

:::exemple Cosinus et sinus de $-\dfrac{3\pi}{4}$
Le point est à l'opposé de celui de $\frac{\pi}{4}$, en bas à gauche. Son cosinus et son sinus valent tous les deux $-\frac{\sqrt{2}}{2}$.
:::

:::question A-t-on $\sin(\pi - x) = -\sin(x)$ ?
Non, sauf si $\sin(x) = 0$. Les points de $x$ et de $\pi - x$ sont à la même hauteur : $\sin(\pi - x) = \sin(x)$.
:::

:::remarque Pour aller plus loin
Les **fonctions** cosinus et sinus sont étudiées en Terminale (TA9). Elles sont **périodiques** : leur courbe se répète tous les $2\pi$. Comme $\cos(-x) = \cos(x)$, le cosinus est **pair** ; comme $\sin(-x) = -\sin(x)$, le sinus est **impair**.
:::`
      },
      {
        title: '9. Approcher π comme Archimède',
        content: r`:::idee
Un cercle de rayon $1$ a pour longueur $2\pi$. On le remplace par un polygone régulier dont les sommets sont sur le cercle : plus il a de côtés, plus il colle au cercle.
:::

:::propriete Côté d'un polygone régulier à $n$ côtés
Dans un cercle de centre $O$ et de rayon $R$, si $H$ est le milieu du côté $[AB]$, le triangle $OAH$ est rectangle en $H$ et $\widehat{AOH} = \dfrac{\pi}{n}$. Donc
$$AB = 2AH = 2R\sin\left(\frac{\pi}{n}\right)$$
:::

Archimède part de l'hexagone, puis double plusieurs fois le nombre de côtés. On admet que, dans le cercle de rayon $1$, un côté $c$ devient $\sqrt{2 - \sqrt{4 - c^2}}$.

` + '```python\n' + r`from math import sqrt

def archimede(k):
    n = 6
    c = 1
    for i in range(k):
        c = sqrt(2 - sqrt(4 - c * c))
        n = 2 * n
    return n * c / 2
` + '```' + r`

La fonction renvoie la **moitié** du périmètre, qui approche $\pi$. Avec $k = 3$, il y a $6 \times 2^3 = 48$ côtés et le résultat est environ $3{,}139$.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Convertir un angle et calculer une longueur d\'arc',
        example: r`Un portail pivote de $80^\circ$. Son extrémité est à $1{,}8$ m de l'axe. Quelle longueur parcourt-elle ?`,
        steps: [
          r`**Convertir l'angle en radians.** $80 \times \dfrac{\pi}{180} = \dfrac{4\pi}{9}$.`,
          r`**Appliquer la formule.** $\ell = R\,\theta = 1{,}8 \times \dfrac{4\pi}{9} = 0{,}8\pi \approx 2{,}5$ m.`,
          r`**Adapter si la question est inverse.** Pour l'angle, $\theta = \dfrac{\ell}{R}$. Pour le rayon, $R = \dfrac{\ell}{\theta}$.`,
          r`**Contrôler.** Le tour complet mesure $3{,}6\pi \approx 11{,}3$ m : pour un peu moins d'un quart de tour, c'est plausible.`
        ]
      },
      {
        title: 'Méthode : Placer un réel en retirant des tours',
        example: r`Trouver le réel de $]-\pi ; \pi]$ associé au même point que $\dfrac{27\pi}{4}$, puis placer ce point.`,
        steps: [
          r`**Écrire un tour avec le même dénominateur.** $2\pi = \dfrac{8\pi}{4}$.`,
          r`**Chercher le multiple de $8$ le plus proche de $27$.** C'est $24$, soit trois tours.`,
          r`**Retirer les tours.** $\dfrac{27\pi}{4} = 3 \times 2\pi + \dfrac{3\pi}{4}$. Le réel $\dfrac{3\pi}{4}$ est compris entre $-\pi$ et $\pi$.`,
          r`**Placer le point.** On compte trois arcs de longueur $\dfrac{\pi}{4}$ dans le sens direct : il est en haut à gauche.`
        ]
      },
      {
        title: 'Méthode : Calculer un cosinus connaissant le sinus',
        example: r`On sait que $\sin(x) = -\dfrac{1}{3}$ et que $x \in \left[-\pi ; -\dfrac{\pi}{2}\right]$. Calculer $\cos(x)$.`,
        steps: [
          r`**Utiliser la relation.** $\cos^2(x) = 1 - \sin^2(x) = 1 - \dfrac{1}{9} = \dfrac{8}{9}$.`,
          r`**Écrire les deux valeurs possibles.** $\sqrt{8} = 2\sqrt{2}$, donc $\cos(x) = \dfrac{2\sqrt{2}}{3}$ ou $\cos(x) = -\dfrac{2\sqrt{2}}{3}$.`,
          r`**Choisir le signe sur le cercle.** De $-\pi$ à $-\dfrac{\pi}{2}$, le point est à **gauche** : son abscisse est négative.`,
          r`**Conclure.** $\cos(x) = -\dfrac{2\sqrt{2}}{3} \approx -0{,}94$.`
        ]
      },
      {
        title: 'Méthode : Calculer des valeurs exactes avec les angles associés',
        example: r`Calculer le cosinus et le sinus de $\dfrac{20\pi}{3}$.`,
        steps: [
          r`**Retirer les tours.** $\dfrac{20\pi}{3} = \dfrac{18\pi}{3} + \dfrac{2\pi}{3}$ : le point est celui de $\dfrac{2\pi}{3}$.`,
          r`**Trouver le réel de référence.** Le dénominateur est $3$ : c'est $\dfrac{\pi}{3}$, et $\dfrac{2\pi}{3} = \pi - \dfrac{\pi}{3}$.`,
          r`**Lire les signes.** Le point est en haut à gauche : cosinus négatif, sinus positif.`,
          r`**Conclure.** Le cosinus vaut $-\cos\left(\dfrac{\pi}{3}\right) = -\dfrac{1}{2}$, le sinus vaut $\sin\left(\dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation $\\cos(x) = a$ ou $\\sin(x) = a$ (pour aller plus loin)',
        example: r`Résoudre dans $]-\pi ; \pi]$ l'équation $\sin(x) = -\dfrac{\sqrt{3}}{2}$.`,
        steps: [
          r`**Trouver un premier réel.** C'est possible seulement si $-1 \leqslant a \leqslant 1$. Ici, $\sin\left(\dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2}$, donc $-\dfrac{\pi}{3}$ convient.`,
          r`**Trouver le second point.** Même ordonnée : c'est le point de $\pi - x$, soit $\pi + \dfrac{\pi}{3} = \dfrac{4\pi}{3}$. Pour un cosinus, ce serait le point de $-x$.`,
          r`**Revenir dans l'intervalle.** $\dfrac{4\pi}{3} - 2\pi = -\dfrac{2\pi}{3}$. Les solutions sont $-\dfrac{2\pi}{3}$ et $-\dfrac{\pi}{3}$.`
        ]
      }
    ],
    traps: [
      r`**Calculatrice mal réglée.** Pour un réel, on la règle en **radians**. Contrôle rapide : $\cos(\pi)$ doit afficher $-1$.`,
      r`**Longueur d'arc avec un angle en degrés.** $\ell = R\,\theta$ n'est vraie qu'en radians. Pour $90^\circ$, on prend $\theta = \frac{\pi}{2}$.`,
      r`**Échanger cosinus et sinus.** Le cosinus est l'abscisse, le sinus l'ordonnée.`,
      r`**« Distribuer » le cosinus.** $\cos(2x)$ n'est pas $2\cos(x)$. Pour $x = \pi$ : $\cos(2\pi) = 1$, mais $2\cos(\pi) = -2$.`
    ],
    recap: [
      r`Un tour mesure $2\pi$, un demi-tour $\pi$ : $180^\circ$ correspondent à $\pi$ rad.`,
      r`Longueur d'arc : $\ell = R\,\theta$, avec $\theta$ en radians.`,
      r`$x$ et $x + 2k\pi$ ($k$ entier relatif) ont le même point associé.`,
      r`Le point associé à $x$ a pour coordonnées $(\cos(x) ; \sin(x))$.`,
      r`Pour tout réel $x$ : $\cos^2(x) + \sin^2(x) = 1$.`,
      r`Sinus de $\frac{\pi}{6}$, $\frac{\pi}{4}$, $\frac{\pi}{3}$ : $\frac{1}{2}$, $\frac{\sqrt{2}}{2}$, $\frac{\sqrt{3}}{2}$. Pour les cosinus, c'est l'ordre inverse.`,
      r`$-x$ : même cosinus, sinus opposés. $\pi - x$ : même sinus, cosinus opposés. $\pi + x$ : les deux changent de signe. $\frac{\pi}{2} - x$ : cosinus et sinus sont échangés.`
    ],
    flashcards: avant.flashcards
  };
})();
