/**
 * Cours 6G2 : médiatrice et symétrie axiale. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans toutes les figures : en bleu la figure de départ, en rouge son symétrique, en vert les codages, l'axe en pointillés.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, cercle, rect, L, T, point, code, droit, angle, fleche, vers } = window.MathsGenerators.atelierFigures;
  const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, V = { c: C.vert }, AXE = { d: '8 5', w: 2.2 };
  const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  /** Arc de centre S et de rayon R, angles en degrés, y vers le bas */
  const arc = (S, R, a, b, o) => ligne(suite(13, (k) => { const t = (a + (b - a) * k / 12) * Math.PI / 180; return [S[0] + R * Math.cos(t), S[1] + R * Math.sin(t)]; }), o);
  const quad = (x, y, n, m, u) => suite(n + 1, (i) => L(x + i * u, y, x + i * u, y + m * u, { c: C.gris, w: 0.6 })).join('') + suite(m + 1, (j) => L(x, y + j * u, x + n * u, y + j * u, { c: C.gris, w: 0.6 })).join('');

  // La médiatrice : perpendiculaire, au milieu
  const MEDIATRICE = (() => {
    const A = [0, 78], B = [220, 48], I = [110, 63], u = [30 / 222, 220 / 222], P = (t) => [I[0] + t * u[0], I[1] + t * u[1]];
    return fig('Segment [AB] et droite (d). La droite (d) coupe [AB] au point I, avec un angle droit. AI et IB portent le même codage : I est le milieu de [AB].',
      trait(A, B) + trait(P(-62), P(66), { c: C.violet, w: 2.4 }) + code(A, I, 1, V) + code(I, B, 1, V) + droit(I, P(-60), B, V) + point(A) + point(B) + point(I)
      + T(-3, 68, 'A', { g: 700 }) + T(226, 40, 'B', { g: 700 }) + T(100, 82, 'I', { g: 700 }) + T(136, 126, '(d)', { c: C.violet }));
  })();

  // Tous les points de la médiatrice sont à égale distance de A et de B
  const DISTANCES = (() => {
    const A = [0, 90], B = [200, 90], M = [100, 0], N = [100, 134];
    return fig('Segment [AB] et sa médiatrice (d), verticale. Deux points M et N sont sur (d). MA et MB portent un trait. NA et NB portent deux traits. MA et MB sont égales, NA et NB aussi.',
      trait(A, B) + L(100, -16, 100, 156, { c: C.violet, w: 2.4 }) + [[M, 1], [N, 2]].map(([P, n]) => trait(P, A, { c: C.vert, w: 1.8 }) + trait(P, B, { c: C.vert, w: 1.8 }) + code(P, A, n, V) + code(P, B, n, V)).join('') + [A, B, M, N].map((P) => point(P)).join('')
      + T(-12, 95, 'A', { g: 700 }) + T(212, 95, 'B', { g: 700 }) + T(116, 2, 'M', { g: 700 }) + T(114, 148, 'N', { g: 700 }) + T(84, -8, '(d)', { c: C.violet }));
  })();

  // Construction au compas en trois dessins
  const COMPAS = (() => {
    const R = 46, S = { c: C.vert, w: 2 }, dessin = (x, k) => {
      const A = [x, 66], B = [x + 68, 66];
      return trait(A, B) + point(A) + point(B) + T(x - 4, 84, 'A', { g: 700 }) + T(x + 74, 84, 'B', { g: 700 }) + arc(A, R, -62, -22, S) + arc(A, R, 22, 62, S)
        + (k > 1 ? arc(B, R, -158, -118, S) + arc(B, R, 118, 158, S) : '') + (k > 2 ? L(x + 34, 10, x + 34, 122, { c: C.violet, w: 2.4 }) : '') + T(x + 34, 146, ['', '1. centre A', '2. centre B', '3. la droite'][k], { t: 13 });
    };
    return fig('Trois dessins. Dessin 1 : deux arcs de centre A, un au-dessus et un au-dessous de [AB]. Dessin 2 : deux arcs de centre B et de même rayon, qui coupent les premiers en deux points. Dessin 3 : la droite qui passe par ces deux points est la médiatrice de [AB].',
      dessin(0, 1) + dessin(120, 2) + dessin(240, 3));
  })();

  // Le symétrique d'un point : l'axe est la médiatrice de [AA']
  const POINT = (() => {
    const H = [120, 70], n = [0.94, -0.342], t = [0.342, 0.94], A = [H[0] - 82 * n[0], H[1] - 82 * n[1]], B = [H[0] + 82 * n[0], H[1] + 82 * n[1]], P = (k) => [H[0] + k * t[0], H[1] + k * t[1]], K = P(-52);
    return fig('Une droite (d) en pointillés. Le point A est à gauche, son symétrique A\' à droite. Le segment [AA\'] coupe (d) au point H, avec un angle droit. HA et HA\' portent le même codage. Le point K est sur (d) : il est son propre symétrique.',
      trait(P(-72), P(76), AXE) + trait(A, B, { c: C.gris, w: 1.8 }) + code(A, H, 1, V) + code(H, B, 1, V) + droit(H, P(60), B, V) + point(A, C.bleu) + point(B, C.rouge) + point(H) + point(K)
      + T(A[0] - 12, A[1] + 5, 'A', { g: 700, c: C.bleu }) + T(B[0] + 14, B[1] + 5, 'A\'', { g: 700, c: C.rouge }) + T(106, 62, 'H', { g: 700 }) + T(K[0] + 16, K[1] + 5, 'K', { g: 700 }) + T(164, 142, '(d)'));
  })();

  // Quadrillage : axe vertical, puis diagonale
  const QUADRILLAGE = (() => {
    const u = 24, x = 172, a = [0, 2 * u], c = [6 * u, 2 * u], b = [x + u, 2 * u], h = [x + 4 * u, 2 * u], e = [x + 4 * u, 5 * u];
    return fig('Deux quadrillages de 6 carreaux sur 6. À gauche, l\'axe (d) est vertical. Le point A est à 3 carreaux à gauche de l\'axe, A\' à 3 carreaux à droite, sur la même ligne. À droite, l\'axe (d) est une diagonale du quadrillage, qui monte vers la droite. De B, une flèche avance de 3 carreaux vers la droite jusqu\'à l\'axe, puis une flèche descend de 3 carreaux jusqu\'à B\'.',
      quad(0, 0, 6, 6, u) + quad(x, 0, 6, 6, u) + L(3 * u, -8, 3 * u, 152, AXE) + L(x - 6, 150, x + 150, -6, AXE)
      + fleche([3, 2 * u], [3 * u + 3, 2 * u], V) + fleche([3 * u + 3, 2 * u], [6 * u, 2 * u], V) + fleche(b, h, V) + fleche(h, e, V)
      + point(a, C.bleu) + point(c, C.rouge) + point(b, C.bleu) + point(e, C.rouge)
      + T(12, 38, 'A', { g: 700, c: C.bleu, h: 1 }) + T(130, 38, 'A\'', { g: 700, c: C.rouge, h: 1 }) + T(x + 12, 40, 'B', { g: 700, c: C.bleu, h: 1 }) + T(e[0] + 16, e[1] + 16, 'B\'', { g: 700, c: C.rouge, h: 1 })
      + T(36, 42, '3', V) + T(103, 42, '3', V) + T(x + 62, 42, '3', V) + T(h[0] + 11, 88, '3', V));
  })();

  // Retournée ou glissée
  const RETOURNE = (() => {
    const F = [[0, 0], [36, 0], [36, 14], [14, 14], [14, 28], [28, 28], [28, 42], [14, 42], [14, 70], [0, 70]], pose = (x, s) => F.map((p) => [x + s * p[0], p[1]]);
    const duo = (x, s, mot) => polygone(pose(x, 1), DEPART) + polygone(pose(s < 0 ? x + 116 : x + 80, s), IMAGE) + L(x + 58, -10, x + 58, 82, AXE) + T(x + 58, 104, mot, { t: 13 });
    return fig('Deux dessins de la lettre F, en bleu à gauche d\'un axe vertical. Premier dessin, juste : la lettre rouge est retournée, ses barres pointent vers l\'axe. Deuxième dessin, faux : la lettre rouge a glissé, ses barres s\'éloignent de l\'axe.',
      duo(0, -1, 'Juste : retournée') + duo(180, 1, 'Faux : glissée'));
  })();

  // Le triangle et son image : ce qui ne change pas
  const CONSERVE = (() => {
    const A = [0, 92], B = [100, 70], D = [42, 0], m = (P) => [264 - P[0], P[1]], P = [A, B, D], Q = P.map(m);
    const trio = (S, o) => polygone(S, o) + code(S[0], S[1], 1, V) + code(S[1], S[2], 2, V) + code(S[2], S[0], 3, V) + angle(S[0], S[1], S[2], '', { r: 20, c: C.vert }), t = (X, s, c) => T(X[0], X[1], s, { g: 700, c });
    return fig('Un triangle bleu ABC, à gauche d\'un axe vertical, et son symétrique rouge A\'B\'C\', à droite. Les côtés qui se correspondent portent le même codage. Les angles en A et en A\' sont marqués de la même façon.',
      L(132, -14, 132, 108, AXE) + trio(P, DEPART) + trio(Q, IMAGE) + t([-6, 110], 'A', C.bleu) + t([112, 76], 'B', C.bleu) + t([40, -8], 'C', C.bleu) + t([272, 110], 'A\'', C.rouge) + t([150, 76], 'B\'', C.rouge) + t([226, -8], 'C\'', C.rouge));
  })();

  // Axes des figures usuelles
  const AXES = (() => {
    const F = { ...DEPART }, A = { c: C.rouge, w: 1.7, d: '6 4' }, dit = (x, y, s, n) => T(x, y, s, { t: 12 }) + T(x, y + 16, n, { t: 12, c: C.rouge });
    const tri = (x, y, R) => suite(3, (k) => [x + R * Math.sin(2 * k * Math.PI / 3), y - R * Math.cos(2 * k * Math.PI / 3)]);
    const E = tri(170, 168, 34);
    return fig('Six figures bleues et leurs axes de symétrie en pointillés rouges. Carré : 4 axes, les deux diagonales et les médiatrices des côtés. Rectangle : 2 axes, les médiatrices des côtés. Losange : 2 axes, les diagonales. Triangle isocèle : 1 axe, la médiatrice de la base. Triangle équilatéral : 3 axes, les médiatrices des côtés. Cercle : une infinité d\'axes, quatre sont tracés.',
      rect(24, 12, 52, 52, F) + L(50, 2, 50, 74, A) + L(14, 38, 86, 38, A) + L(17, 5, 83, 71, A) + L(17, 71, 83, 5, A) + dit(50, 92, 'carré', '4 axes')
      + rect(130, 18, 80, 40, F) + L(170, 6, 170, 70, A) + L(120, 38, 220, 38, A) + dit(170, 92, 'rectangle', '2 axes')
      + polygone([[250, 38], [290, 12], [330, 38], [290, 64]], F) + L(290, 2, 290, 74, A) + L(240, 38, 340, 38, A) + dit(290, 92, 'losange', '2 axes')
      + polygone([[50, 132], [72, 188], [28, 188]], F) + L(50, 122, 50, 198, A) + dit(50, 218, 'isocèle', '1 axe')
      + polygone(E, F) + E.map((P) => trait([170 + 1.25 * (P[0] - 170), 168 + 1.25 * (P[1] - 168)], [170 - 0.8 * (P[0] - 170), 168 - 0.8 * (P[1] - 168)], A)).join('') + dit(170, 218, 'équilatéral', '3 axes')
      + cercle(290, 160, 28, F) + suite(4, (k) => { const a = k * Math.PI / 4, c = 36 * Math.cos(a), s = 36 * Math.sin(a); return L(290 - c, 160 - s, 290 + c, 160 + s, A); }).join('') + dit(290, 218, 'cercle', 'une infinité'));
  })();

  // Rectangle plié le long d'une diagonale : les coins ne se superposent pas
  const DIAGONALE = (() => {
    const A = [0, 90], B = [170, 90], D = [170, 0], E = [0, 0], w = 170, h = 90, k = 2 * w * h / (w * w + h * h), X = [w - k * h, 90 - k * w];
    return fig('Un rectangle bleu et sa diagonale. On le plie le long de la diagonale : en pointillés rouges, le coin du bas à droite n\'arrive pas sur le coin du haut à gauche.',
      polygone([A, B, D, E], DEPART) + trait(A, D, AXE) + ligne([A, X, D], { c: C.rouge, w: 1.8, d: '5 4' }) + fleche(vers(B, X, 14), vers(X, B, 8), { c: C.gris, w: 1.6 }) + point(B, C.bleu) + point(X, C.rouge) + point(E, C.bleu));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6G2'] || {};
  window.MATHS_COURSES['6G2'] = {
    title: '6G2 : Médiatrice et symétrie axiale',
    domain: 'Espace et Géométrie',
    intro: r`On dépose une goutte d'encre sur une feuille. On plie, on appuie, on déplie : une deuxième tache est apparue.

**La question du chapitre :** où se trouve cette deuxième tache ? Comment la placer sans plier ?`,
    prerequis: [
      { id: '6G1', pour: 'droites perpendiculaires, milieu d\'un segment, cercle' },
      { id: '6M1', pour: 'calculer un périmètre' }
    ],
    objectives: [
      'Reconnaître une médiatrice et la construire au compas.',
      'Trouver des points à égale distance de deux points.',
      'Construire le symétrique d\'un point, d\'une droite, d\'un cercle ou d\'une figure, sur papier uni ou quadrillé.',
      'Utiliser ce que la symétrie conserve : longueurs, angles, alignement, aires.',
      'Trouver les axes de symétrie d\'une figure.'
    ],
    keyPoints: [
      {
        title: '1. Qu\'est-ce que la médiatrice d\'un segment ?',
        content: r`:::definition
La **médiatrice** d'un segment est la droite qui est **perpendiculaire** à ce segment et qui passe par son **milieu**.
:::

` + MEDIATRICE + r`

La droite $(d)$ coupe $[AB]$ en son milieu $I$, à angle droit : c'est sa médiatrice.

:::exemple
Si $AB = 9$ cm, alors $AI = 9 \div 2 = 4{,}5$ cm.
:::

:::question Une droite coupe $[AB]$ en son milieu. Est-ce forcément sa médiatrice ?
Non, elle peut être penchée. Il faut **deux** conditions : le milieu **et** l'angle droit.
:::`
      },
      {
        title: '2. À égale distance de deux points',
        content: r`:::idee
Deux amis habitent en $A$ et en $B$. Où se retrouver pour que chacun fasse la même distance ?
:::

` + DISTANCES + r`

$M$ et $N$ conviennent. Si on plie le long de $(d)$, $A$ vient sur $B$, et $[MA]$ se superpose à $[MB]$.

:::propriete
• Si un point $M$ est sur la médiatrice de $[AB]$, alors $MA = MB$.
• Si $MA = MB$, alors $M$ est sur la médiatrice de $[AB]$.
:::

La médiatrice est donc formée de **tous** les points à égale distance (ou **équidistants**) de $A$ et de $B$.

:::exemple
• $M$ est sur la médiatrice de $[AB]$ et $MA = 7$ cm. Donc $MB = 7$ cm.
• $RE = 4$ cm et $RF = 4$ cm. Donc $R$ est sur la médiatrice de $[EF]$.
• $S$ est sur les médiatrices de $[AB]$ et de $[BC]$. Alors $SA = SB$ et $SB = SC$ : les trois distances sont égales.
:::

:::remarque
Du côté de $A$, tous les points sont plus près de $A$ que de $B$.
:::

:::question Si $MA = MB$, le point $M$ est-il le milieu de $[AB]$ ?
Pas toujours : tous les points de la médiatrice conviennent.
:::`
      },
      {
        title: '3. Pourquoi le compas donne la médiatrice',
        content: r`Pour tracer une droite, deux points suffisent. On cherche donc deux points à égale distance de $A$ et de $B$.

` + COMPAS + r`

Tous les arcs ont le **même rayon**. Les points où ils se coupent sont donc à égale distance de $A$ et de $B$ : ils sont sur la médiatrice.

:::exemple
Pour un segment de $8$ cm, un rayon de $5$ cm convient. Avec $3$ cm, les arcs ne se coupent pas.
:::`
      },
      {
        title: '4. Le symétrique d\'un point',
        content: r`:::idee
En pliant le long de $(d)$, le point $A$ vient se poser sur $A'$.
:::

:::definition
Le **symétrique** d'un point $A$ par rapport à une droite $(d)$ est le point $A'$ tel que $(d)$ soit la **médiatrice** de $[AA']$.

Si $A$ est sur $(d)$, il ne bouge pas : son symétrique est $A$ lui-même. La droite $(d)$ s'appelle l'**axe**.
:::

` + POINT + r`

Le segment $[AA']$ coupe l'axe en $H$, son milieu, à angle droit. Le point $K$ est sur l'axe : il ne bouge pas.

:::exemple
Si $HA = 3$ cm, alors $AA' = 6$ cm. Le point $A$ est à $3$ cm de l'axe : la **moitié** de $AA'$.
:::

:::question L'axe est penché. Le symétrique est-il à la même hauteur que le point ?
Non. On se déplace **perpendiculairement à l'axe**, pas horizontalement. Sur la figure, $A'$ est plus haut que $A$.
:::`
      },
      {
        title: '5. Sur un quadrillage',
        content: r`` + QUADRILLAGE + r`

:::methode
• **Axe vertical ou horizontal** : on compte les carreaux du point jusqu'à l'axe, tout droit. On en compte autant de l'autre côté. Sur papier pointé, on compte les intervalles.
• **Axe en diagonale** : on avance le long d'une ligne jusqu'à l'axe. On tourne d'un quart de tour pour passer de l'autre côté, puis on avance d'autant.
:::

:::exemple
À droite, de $B$ : $3$ carreaux jusqu'à l'axe, puis $3$ carreaux vers le bas. On arrive en $B'$.
:::`
      },
      {
        title: '6. Le symétrique d\'une figure',
        content: r`On construit le symétrique de chaque sommet, puis on les relie dans le même ordre.

` + RETOURNE + r`

:::attention
Un miroir **retourne** la figure. Ce qui est près de l'axe le reste.
:::

:::propriete Ce que la symétrie conserve
La figure et son symétrique se superposent par pliage. La symétrie conserve les **longueurs**, les **angles**, l'**alignement**, les **périmètres** et les **aires**.
:::

` + CONSERVE + r`

| Figure | Son symétrique |
|---|---|
| segment $[AB]$ | segment $[A'B']$, de même longueur |
| droite $(AB)$ | droite $(A'B')$ |
| demi-droite $[AB)$ | demi-droite $[A'B')$ |
| cercle de centre $O$ | cercle de centre $O'$, de **même rayon** |

:::exemple
Une demi-droite part de l'axe et fait avec lui un angle de $30^\circ$. Son symétrique aussi : les deux forment un angle de $60^\circ$.

Angle manquant : la somme des angles d'un triangle est $180^\circ$ (chapitre 6G4).
:::

:::exemple Un trou dans une feuille pliée
On découpe un triangle dont un côté est sur le pli. Les ciseaux coupent les deux autres côtés : $4$ cm et $3$ cm.

On déplie : chaque coupe apparaît deux fois. Le bord du trou mesure $2 \times (4 + 3) = 14$ cm. Le côté posé sur le pli ne compte pas.
:::`
      },
      {
        title: '7. Les axes de symétrie d\'une figure',
        content: r`:::definition
Une droite est un **axe de symétrie** d'une figure quand, en pliant le long de cette droite, les deux parties se superposent exactement.
:::

` + AXES + r`

:::exemple Autres figures
• Un cercle : toute droite qui passe par son centre est un axe.
• Un segment a $2$ axes : sa médiatrice et la droite qui le porte.
• Un parallélogramme qui n'est ni un rectangle ni un losange n'a **aucun** axe.
• Un polygone est **régulier** si tous ses côtés sont égaux et tous ses angles aussi. Il a autant d'axes que de côtés : $6$ pour un hexagone régulier.
:::

:::question Les diagonales d'un rectangle sont-elles des axes de symétrie ?
Non, sauf pour un carré. En pliant, les coins ne se superposent pas :

` + DIAGONALE + r`
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Construire la médiatrice au compas',
        example: r`Construire la médiatrice d'un segment $[AB]$.`,
        steps: [
          r`**Choisir l'écartement.** On ouvre le compas plus que la moitié de $AB$. On ne le change plus.`,
          r`**Tracer les arcs de centre $A$.** Un de chaque côté du segment.`,
          r`**Tracer les arcs de centre $B$.** Ils coupent les deux premiers.`,
          r`**Tracer la droite.** Elle passe par les deux points où les arcs se coupent. C'est la médiatrice.`
        ]
      },
      {
        title: 'Méthode : Utiliser la propriété caractéristique',
        example: r`$M$ est sur la médiatrice de $[AB]$, avec $MA = 6{,}3$ cm et $AB = 4$ cm. Quel est le périmètre du triangle $MAB$ ?`,
        steps: [
          r`**Citer la propriété.** Un point de la médiatrice est à égale distance de $A$ et de $B$.`,
          r`**En déduire une longueur.** $MB = MA = 6{,}3$ cm.`,
          r`**Répondre.** $6{,}3 + 6{,}3 + 4 = 16{,}6$ : le périmètre est $16{,}6$ cm.`
        ]
      },
      {
        title: 'Méthode : Construire le symétrique d\'un point par rapport à une droite',
        example: r`Construire le symétrique $A'$ du point $A$ par rapport à la droite $(d)$.`,
        steps: [
          r`**Tracer la perpendiculaire.** Avec l'équerre, on trace la perpendiculaire à $(d)$ qui passe par $A$. Elle coupe $(d)$ en $H$.`,
          r`**Reporter la distance.** Pointe du compas en $H$, écartement $HA$ : on place $A'$ de l'autre côté de $(d)$.`,
          r`**Coder.** Angle droit en $H$, et $HA = HA'$.`,
          r`**Sans équerre.** On choisit deux points $E$ et $F$ sur $(d)$. On trace les arcs de centres $E$ et $F$ qui passent par $A$. Ils se recoupent en $A'$.`
        ]
      },
      {
        title: 'Méthode : Construire le symétrique d\'une demi-droite ou d\'un cercle',
        example: r`Construire les symétriques, par rapport à $(d)$, d'une demi-droite $[AB)$ et d'un cercle de centre $O$ et de rayon $3$ cm.`,
        steps: [
          r`**Pour la demi-droite.** On construit $A'$ et $B'$, puis on trace $[A'B')$, d'origine $A'$.`,
          r`**Pour le cercle.** On construit $O'$, puis on trace le cercle de centre $O'$ et de rayon $3$ cm : la symétrie conserve les longueurs.`
        ]
      },
      {
        title: 'Méthode : Trouver un trajet avec un symétrique',
        example: r`Une bille part de $A$, touche un bord, puis va en $B$. Où viser sur le bord ?`,
        steps: [
          r`**Construire un symétrique.** $A'$ est le symétrique de $A$ par rapport au bord.`,
          r`**Tracer un trait droit.** $[A'B]$ coupe le bord en $M$ : c'est le point à viser.`,
          r`**Contrôler.** $M$ est sur l'axe, donc $MA = MA'$. Le trajet est aussi long que $[A'B]$ : c'est le plus court.`
        ]
      },
      {
        title: 'Méthode : Trouver les axes de symétrie d\'une figure',
        example: r`Trouver les axes d'un losange non carré.`,
        steps: [
          r`**Essayer les diagonales.** Par pliage, les deux moitiés se superposent : $2$ axes.`,
          r`**Essayer les médiatrices des côtés.** Les sommets ne se superposent pas. Il y a donc $2$ axes en tout.`
        ]
      }
    ],
    traps: [
      r`La médiatrice passe par le milieu **et** fait un **angle droit** avec le segment.`,
      r`Le symétrique n'est pas une copie glissée : la figure est **retournée**.`,
      r`Les diagonales d'un rectangle non carré ne sont pas des axes.`
    ],
    recap: [
      r`**Médiatrice** de $[AB]$ : la droite perpendiculaire à $[AB]$ en son milieu.`,
      r`$M$ est sur la médiatrice de $[AB]$ quand $MA = MB$, et seulement dans ce cas.`,
      r`$A'$ est le **symétrique** de $A$ par rapport à $(d)$ : $(d)$ est la médiatrice de $[AA']$.`,
      r`Un point de l'axe est son propre symétrique.`,
      r`La symétrie conserve longueurs, angles, alignement, périmètres et aires.`,
      r`**Axes** : carré $4$, rectangle $2$, losange $2$, équilatéral $3$, isocèle $1$, cercle une infinité.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
