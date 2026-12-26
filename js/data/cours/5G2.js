/**
 * Cours 5G2 : symétrie centrale et demi-tour. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans toutes les figures : en bleu la figure de départ, en rouge son image, en vert les codages, les trajets et le mouvement.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, cercle, rect, L, T, point, nom, cote, code, angle, droit, fleche, vers } = window.MathsGenerators.atelierFigures;
  const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, V = { c: C.vert };
  const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  /** Image du point P par le demi-tour de centre O */
  const demi = (P, O) => [2 * O[0] - P[0], 2 * O[1] - P[1]];
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const cercleEn = (P, R, o) => cercle(P[0], P[1], R, o);

  // Le drapeau tourne autour de O : deux positions intermédiaires, puis l'image
  const tourne = (P, d) => { const t = d * Math.PI / 180; return [P[0] * Math.cos(t) - P[1] * Math.sin(t), P[0] * Math.sin(t) + P[1] * Math.cos(t)]; };
  const MAT = [[-78, 36], [-78, -36]], TOILE = [[-78, -36], [-36, -20], [-78, -4]];
  const drapeau = (d, o) => polygone(TOILE.map((P) => tourne(P, d)), o) + ligne(MAT.map((P) => tourne(P, d)), { c: o.c, w: o.d ? 1.4 : 3, d: o.d });
  const CHEMIN = suite(25, (k) => tourne([-104, 0], 20 + 140 * k / 24));
  const DEMI_TOUR = fig('Un drapeau bleu, debout à gauche d\'un point O. Une flèche verte passe au-dessus de O : un demi-tour, 180°. En pointillés, deux positions du drapeau pendant le mouvement. En rouge, à droite de O, le drapeau à l\'arrivée : il a la tête en bas.',
    drapeau(0, DEPART) + drapeau(60, AIDE) + drapeau(120, AIDE) + drapeau(180, IMAGE)
    + ligne(CHEMIN, V) + fleche(CHEMIN[23], CHEMIN[24], V) + T(0, -114, 'un demi-tour : 180°', V) + point([0, 0]) + T(0, 23, 'O', { g: 700 }));

  // O est le milieu de [AA']
  const POINT = (() => {
    const A = [0, 66], O = [125, 36], B = demi(A, O), bas = [125, 160];
    return fig('Segment dont les extrémités sont le point A, en bleu, et le point A\', en rouge. Le point O est au milieu. De A à O : 3 cm. De O à A\' : 3 cm. Les deux moitiés portent le même codage.',
      trait(A, B, { w: 1.8 }) + code(A, O, 1, V) + code(O, B, 1, V) + cote(A, O, '3 cm', bas) + cote(O, B, '3 cm', bas)
      + point(A, C.bleu) + point(O) + point(B, C.rouge) + nom(A, 'A', O, { c: C.bleu }) + T(128, 58, 'O', { g: 700 }) + nom(B, 'A\'', O, { c: C.rouge }));
  })();

  // Image d'une droite, avec deux points
  const DROITES = (() => {
    const A = [60, 62], B = [130, 22], O = [165, 75], A2 = demi(A, O), B2 = demi(B, O), P = [18, 86], Q = [165, 2];
    return fig('Une droite (d) bleue passe par A et B. Le point O n\'est pas sur (d). Les pointillés relient A à A\' et B à B\' : ils se coupent en O, leur milieu. La droite rouge (d\') passe par A\' et B\'. Elle est parallèle à (d).',
      trait(A, A2, AIDE) + trait(B, B2, AIDE) + trait(P, Q, { c: C.bleu, w: 2.4 }) + trait(demi(P, O), demi(Q, O), { c: C.rouge, w: 2.4 })
      + [A, B].map((X) => point(X, C.bleu)).join('') + [A2, B2].map((X) => point(X, C.rouge)).join('') + point(O)
      + T(53, 53, 'A', { c: C.bleu }) + T(120, 17, 'B', { c: C.bleu }) + T(280, 108, 'A\'', { c: C.rouge }) + T(212, 147, 'B\'', { c: C.rouge }) + T(183, 68, 'O', { g: 700 })
      + T(18, 72, '(d)', { c: C.bleu }) + T(314, 87, '(d\')', { c: C.rouge }));
  })();

  // Image d'un cercle : le centre, puis le même rayon
  const CERCLES = (() => {
    const K = [44, 54], O = [150, 64], K2 = demi(K, O), M = [70, 30], M2 = demi(M, O), R = Math.hypot(26, 24);
    return fig('Un cercle bleu de centre C. Le point O est le milieu de [CC\']. Le cercle rouge de centre C\' a le même rayon que le cercle bleu : les deux rayons tracés portent le même codage.',
      trait(K, K2, AIDE) + cercleEn(K, R, DEPART) + cercleEn(K2, R, IMAGE) + trait(K, M, { c: C.bleu, w: 1.8 }) + trait(K2, M2, { c: C.rouge, w: 1.8 }) + code(K, M, 2, V) + code(K2, M2, 2, V)
      + point(K, C.bleu) + point(K2, C.rouge) + point(O) + T(34, 72, 'C', { c: C.bleu }) + T(270, 66, 'C\'', { c: C.rouge }) + T(150, 53, 'O', { g: 700 }));
  })();

  // Ce qui ne change pas : même codage sur la figure et sur son image
  const CONSERVE = (() => {
    const A = [0, 78], B = [104, 78], K = [65.5, 0], O = [150, 62], P = [A, B, K], Q = P.map((X) => demi(X, O)), n = ['A', 'B', 'C'];
    const trio = (S, o, ap) => { const g = [(S[0][0] + S[1][0] + S[2][0]) / 3, (S[0][1] + S[1][1] + S[2][1]) / 3]; return polygone(S, o) + code(S[1], S[2], 2, V) + code(S[2], S[0], 3, V) + angle(S[0], S[1], S[2], '50°', { r: 20, c: C.vert }) + cote(S[0], S[1], '4 cm', g) + S.map((X, i) => nom(X, n[i] + ap, g, { c: o.c })).join(''); };
    return fig('Un triangle bleu ABC, un point O et le triangle rouge A\'B\'C\', image de ABC par le demi-tour de centre O. AB et A\'B\' mesurent 4 cm. Les angles en A et en A\' mesurent 50°. BC et B\'C\' ont le même codage, AC et A\'C\' aussi.',
      trio(P, DEPART, '') + trio(Q, IMAGE, '\'') + point(O) + T(150, 84, 'O', { g: 700 }));
  })();

  // Figures qui ont un centre de symétrie
  const AVEC = (() => {
    const hexa = suite(6, (k) => [230 + 31 * Math.cos(k * Math.PI / 3), 28 + 31 * Math.sin(k * Math.PI / 3)]), dit = (x, s) => T(x, 78, s, { t: 12 });
    return fig('Quatre figures avec un point rouge au centre : un parallélogramme et ses diagonales, un cercle, un hexagone régulier et ses diagonales, la lettre Z.',
      polygone([[0, 56], [70, 56], [96, 0], [26, 0]], DEPART) + L(0, 56, 96, 0, AIDE) + L(70, 56, 26, 0, AIDE) + cercle(150, 28, 28, DEPART) + polygone(hexa, DEPART) + suite(3, (k) => trait(hexa[k], hexa[k + 3], AIDE)).join('')
      + ligne([[284, 2], [320, 2], [284, 54], [320, 54]], { c: C.bleu, w: 5 }) + [48, 150, 230, 302].map((x) => point([x, 28], C.rouge)).join('') + dit(48, 'parallélogramme') + dit(150, 'cercle') + dit(230, 'hexagone') + dit(302, 'lettre Z'));
  })();

  // Figures sans centre de symétrie : leur image par un demi-tour ne les recouvre pas
  const SANS = (() => {
    const poly = (n, x, R) => suite(n, (k) => [x + R * Math.cos(2 * Math.PI * k / n - Math.PI / 2), 40 + R * Math.sin(2 * Math.PI * k / n - Math.PI / 2)]), dit = (x, s) => T(x, 100, s, { t: 12 });
    const deux = (P, x) => polygone(P, DEPART) + polygone(P.map((X) => demi(X, [x, 40])), { c: C.rouge, w: 1.8, d: '5 4' }), A = [[[242, 70], [264, 10], [286, 70]], [[250, 48], [278, 48]]];
    return fig('Trois figures bleues, chacune avec son image par un demi-tour en pointillés rouges : un triangle équilatéral, un pentagone régulier et la lettre A. La figure bleue pointe vers le haut, son image pointe vers le bas : elles ne se recouvrent pas.',
      deux(poly(3, 44, 38), 44) + deux(poly(5, 154, 36), 154) + A.map((t) => ligne(t, { c: C.bleu, w: 5 }) + ligne(t.map((X) => demi(X, [264, 40])), { c: C.rouge, w: 1.8, d: '5 4' })).join('')
      + dit(44, 'triangle') + dit(154, 'pentagone') + dit(264, 'lettre A'));
  })();

  // Le même drapeau et ses deux images
  const COMPARE = (() => {
    const f = (P, o) => polygone([P[0], P[1], P[2]], o) + trait(P[0], P[3], { c: o.c, w: 3 }), D = [[22, 14], [58, 28], [22, 42], [22, 84]], M = D.map(([x, y]) => [156 - x, y]);
    const E = D.map(([x, y]) => [x + 182, y]), O = [260, 49], F = E.map((P) => demi(P, O));
    return fig('À gauche, une symétrie axiale : un drapeau bleu, un axe vertical (d) et l\'image rouge, comme dans un miroir. L\'axe coupe le segment [AA\'] en son milieu, à angle droit. À droite, une symétrie centrale : le même drapeau, un point O et l\'image rouge, la tête en bas. O est le milieu du segment [AA\'].',
      L(78, -4, 78, 92, { d: '9 5' }) + T(92, 90, '(d)') + f(D, DEPART) + f(M, IMAGE) + trait(D[0], M[0], AIDE) + droit([78, 14], [78, 60], [134, 14]) + code(D[0], [78, 14], 1, V) + code([78, 14], M[0], 1, V)
      + T(10, 16, 'A', { c: C.bleu }) + T(148, 16, 'A\'', { c: C.rouge }) + T(78, 116, 'symétrie axiale', { t: 13 })
      + f(E, DEPART) + f(F, IMAGE) + trait(E[0], F[0], AIDE) + code(E[0], O, 1, V) + code(O, F[0], 1, V) + point(O) + T(262, 72, 'O', { g: 700 })
      + T(192, 16, 'A', { c: C.bleu }) + T(329, 92, 'A\'', { c: C.rouge }) + T(260, 116, 'symétrie centrale', { t: 13 }));
  })();

  // Une frise de triangles, prolongée en pavage
  const PAVAGE = (() => {
    const b = 52, d = 20, h = 46; let s = '';
    for (const i of [2, 1, 0]) for (let k = 0; k < 5; k++) {
      const x = b * k - d * i, y = h * (i + 1), f = i ? 0.1 : 0.34;
      s += polygone([[x, y], [x + b, y], [x + d, y - h]], { fond: C.bleu, f, c: i ? C.gris : C.encre, w: 1.4 }) + polygone([[x + b, y], [x + d, y - h], [x + d + b, y - h]], { fond: C.orange, f, c: i ? C.gris : C.encre, w: 1.4 });
    }
    return fig('Trois lignes de triangles identiques, sans trou ni chevauchement. Sur chaque ligne, un triangle bleu pointe vers le haut, le suivant, orange, pointe vers le bas, et ainsi de suite. Sur la première ligne, trois points I, J et K marquent les milieux des trois premiers côtés communs à deux triangles.',
      s + ['I', 'J', 'K'].map((t, k) => { const P = [(b + d) / 2 + b / 2 * k, h / 2]; return point(P) + T(P[0] + 1, k % 2 ? h - 3 : 13, t, { t: 13, g: 700, h: 1 }); }).join(''));
  })();

  // Construction sur papier blanc, en trois vignettes
  const VIGNETTES = (() => {
    const A = [14, 76], O = [52, 62], B = demi(A, O), R = Math.hypot(38, 14), bout = vers(A, B, 2 * R + 11), arc = suite(13, (k) => { const t = -0.8 + 0.9 * k / 12; return [O[0] + R * Math.cos(t), O[1] + R * Math.sin(t)]; });
    return fig('Trois vignettes. 1, la règle : la demi-droite part de A, passe par O et continue. 2, le compas : un cercle de centre O passe par A et coupe la demi-droite de l\'autre côté de O, un petit arc rouge marque ce point. 3, le codage : le point est nommé A\', OA et OA\' portent le même codage.',
      ['1. Règle', '2. Compas', '3. Codage'].map((titre, k) => {
        const g = (P) => [P[0] + 113 * k, P[1]], a = g(A), o = g(O), b = g(B);
        return rect(a[0] - 16, 12, 106, 100, { c: C.gris, w: 1 }) + T(o[0], 4, titre, { t: 13 }) + trait(a, g(bout), { w: 1.8 })
          + (k === 1 ? cercleEn(o, R, AIDE) + ligne(arc.map(g), { c: C.rouge, w: 2.6 }) : '') + (k === 2 ? code(a, o, 1, V) + code(o, b, 1, V) + point(b, C.rouge) + T(b[0] + 5, b[1] - 10, 'A\'', { c: C.rouge }) : '')
          + point(a, C.bleu) + point(o) + T(a[0] - 5, a[1] + 19, 'A', { c: C.bleu }) + T(o[0] + 4, o[1] + 20, 'O', { g: 700 });
      }).join(''));
  })();

  // Le même trajet, deux fois, sur un quadrillage
  const QUADRILLAGE = (() => {
    const u = 22, p = (x, y) => [u * x, -u * y], O = p(0, 0), P = [p(-3, -2), p(-6, -1), p(-4, 2)], Q = P.map((X) => demi(X, O)), n = ['A', 'B', 'C'], e = Object.assign({ w: 2.2 }, V); let s = '';
    for (let x = -7; x <= 7; x++) s += trait(p(x, -3), p(x, 3), { c: C.gris, w: 0.5 });
    for (let y = -3; y <= 3; y++) s += trait(p(-7, y), p(7, y), { c: C.gris, w: 0.5 });
    const g = (S) => [(S[0][0] + S[1][0] + S[2][0]) / 3, (S[0][1] + S[1][1] + S[2][1]) / 3];
    s += polygone(P, DEPART) + polygone(Q, IMAGE) + fleche(P[0], p(0, -2), e) + fleche(p(0, -2), p(0, -0.15), e) + fleche(O, p(3, 0), e) + fleche(p(3, 0), p(3, 1.85), e);
    s += T(u * -1.4, u * 2.75, '3', V) + T(u * 0.4, u * 1.2, '2', V) + T(u * 1.5, -u * 0.35, '3', V) + T(u * 2.6, -u * 0.85, '2', V);
    return fig('Quadrillage avec un triangle bleu ABC et un point O. Des flèches vertes vont de A à O : 3 carreaux vers la droite, puis 2 vers le haut. Les deux mêmes flèches, à partir de O, mènent au point A\'. Le triangle rouge A\'B\'C\' est l\'image du triangle ABC par le demi-tour de centre O.',
      s + P.map((X, i) => point(X, C.bleu) + nom(X, n[i], g(P), { c: C.bleu })).join('') + Q.map((X, i) => point(X, C.rouge) + nom(X, n[i] + '\'', g(Q), { c: C.rouge })).join('') + point(O) + T(-10, -7, 'O', { g: 700, h: 1 }));
  })();

  // Le centre retrouvé avec deux segments
  const CENTRE = (() => {
    const P = [[20, 14], [20, 84], [76, 84]], O = [152, 58], Q = P.map((X) => demi(X, O)), n = ['D', 'E', 'F'], g = [39, 61], g2 = demi(g, O);
    return fig('Un triangle rectangle bleu DEF et son image rouge D\'E\'F\', la tête en bas. Des pointillés relient D à D\' et F à F\'. Ils se coupent en leur milieu, le point O.',
      trait(P[0], Q[0], AIDE) + trait(P[2], Q[2], AIDE) + polygone(P, DEPART) + polygone(Q, IMAGE) + P.map((X, i) => nom(X, n[i], g, { c: C.bleu })).join('') + Q.map((X, i) => nom(X, n[i] + '\'', g2, { c: C.rouge })).join('')
      + code(P[0], O, 1, V) + code(O, Q[0], 1, V) + code(P[2], O, 2, V) + code(O, Q[2], 2, V) + point(O) + T(152, 82, 'O', { g: 700 }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5G2'] || {};
  window.MATHS_COURSES['5G2'] = {
    title: '5G2 : Symétrie centrale et demi-tour',
    domain: 'Espace et Géométrie',
    intro: r`Sur une carte à jouer, le roi est dessiné deux fois : une fois à l'endroit, une fois la tête en bas. On tourne la carte d'un demi-tour sur la table : on ne voit aucune différence.

**La question du chapitre :** comment construire l'image d'une figure par un demi-tour, et que sait-on de cette image sans la mesurer ?`,
    prerequis: [
      { id: '6G1', pour: 'placer le milieu d\'un segment, reporter une longueur au compas' },
      { id: '6G2', pour: 'construire une image par symétrie axiale' },
      { id: '5G1', pour: 'lire les coordonnées d\'un point dans un repère' }
    ],
    objectives: [
      'Reconnaître un demi-tour et le distinguer d\'une symétrie axiale.',
      'Construire l\'image d\'un point, d\'une droite, d\'un cercle ou d\'un polygone.',
      'Utiliser ce que le demi-tour conserve pour calculer et justifier.',
      'Trouver le centre de symétrie d\'une figure.',
      'Construire une frise ou un pavage avec des demi-tours.'
    ],
    keyPoints: [
      {
        title: '1. Tourner d\'un demi-tour',
        content: r`:::idee
On décalque le drapeau bleu. On pique une punaise en $O$. On fait tourner le calque d'un demi-tour.
:::

` + DEMI_TOUR + r`

Le drapeau rouge est l'**image** du drapeau bleu. Il a la même forme et la même taille, mais la tête en bas.

:::definition Symétrie centrale
La **symétrie centrale** de centre $O$ est le demi-tour autour du point $O$ : la figure tourne de $180^\circ$.
L'image d'une figure s'appelle aussi sa **symétrique** par rapport à $O$.
:::

:::exemple Sur une horloge
En 30 minutes, la grande aiguille fait un demi-tour : du 12 au 6, ou du 2 au 8. Le 2 et le 8 sont symétriques par rapport au centre du cadran.
:::

:::question Tourner vers la gauche ou vers la droite, est-ce pareil ?
Oui, pour un demi-tour : dans les deux sens, on arrive au même endroit.
:::`
      },
      {
        title: '2. Le symétrique d\'un point',
        content: r`Où arrive le point $A$ après un demi-tour autour de $O$ ? Juste en face, et à la même distance.

` + POINT + r`

:::definition Symétrique d'un point
Le point $A'$ est le **symétrique** de $A$ par rapport à $O$ quand $O$ est le **milieu** du segment $[AA']$.
Le centre $O$ ne bouge pas : il est son propre symétrique.
:::

:::exemple
Sur la figure, $OA = 3$ cm. Le point $O$ est le milieu de $[AA']$, donc $OA' = 3$ cm et $AA' = 2 \times 3 = 6$ cm.
:::

:::exemple Dans un repère
De $A(-2 ; 5)$ au centre $K(1 ; 3)$ : $3$ vers la droite, $2$ vers le bas. On refait **le même trajet** à partir de $K$ : c'est $A'(4 ; 1)$.
Si le centre est l'origine, on prend l'opposé de chaque coordonnée.
:::

:::question Si $OA = OB$, les points $A$ et $B$ sont-ils symétriques par rapport à $O$ ?
Pas forcément : $A$, $O$ et $B$ doivent aussi être **alignés**. Sur un cercle de centre $O$, un seul point est le symétrique de $A$ : celui d'en face.
:::`
      },
      {
        title: '3. L\'image d\'une droite, d\'un cercle, d\'un polygone',
        content: r`Pour construire l'image d'une droite, **deux** de ses points suffisent.

` + DROITES + r`

:::propriete Image d'une droite
L'image d'une droite par une symétrie centrale est une droite qui lui est **parallèle**.
Si la droite passe par le centre $O$, elle tourne sur elle-même : son image est la même droite.
:::

Un stylo garde sa direction après un demi-tour : seule la pointe change de côté.

Pour un cercle, on construit le symétrique $C'$ du centre, et on garde le même rayon.

` + CERCLES + r`

:::methode Quels points faut-il construire ?
| Figure | On construit | Son image |
| --- | --- | --- |
| segment | ses deux extrémités | un segment de même longueur |
| droite | deux de ses points | une droite parallèle |
| cercle | son centre | un cercle de même rayon |
| polygone | tous ses sommets | un polygone identique |
:::`
      },
      {
        title: '4. Ce qu\'un demi-tour ne change pas',
        content: r`Un calque qui tourne ne se déforme pas. L'image est donc superposable à la figure de départ.

` + CONSERVE + r`

:::propriete Conservation
La symétrie centrale conserve :
• les **longueurs**, donc aussi les périmètres ;
• les **angles** et les **aires** ;
• l'**alignement** : des points alignés restent alignés ;
• le **parallélisme** : deux droites parallèles ont pour images deux droites parallèles.
:::

:::exemple
L'aire du triangle $ABC$ est $6$ cm². Sans mesurer le triangle rouge, on sait que $A'B' = 4$ cm, que $\widehat{B'A'C'} = 50^\circ$ et que son aire est $6$ cm².
:::`
      },
      {
        title: '5. Le centre de symétrie d\'une figure',
        content: r`On tourne la carte à jouer autour de son milieu : elle semble inchangée.

:::definition Centre de symétrie
Le point $O$ est le **centre de symétrie** d'une figure si, après un demi-tour autour de $O$, la figure se retrouve exactement à la même place.
:::

` + AVEC + r`

:::exemple Où est le centre ?
• Segment : son milieu.
• Cercle : son centre.
• Parallélogramme, rectangle, losange ou carré : le point où ses diagonales se coupent.
• Lettres N, S, Z, H, I, O et X : le milieu de la lettre.
:::

Ces trois figures ont au moins un axe de symétrie, mais aucun centre :

` + SANS + r`

:::question Pourquoi un triangle n'a-t-il jamais de centre de symétrie ?
Un demi-tour échange les sommets **deux par deux**. Un triangle en a trois : il en reste un tout seul. C'est pareil pour tout polygone qui a un nombre impair de côtés.
:::`
      },
      {
        title: '6. Symétrie axiale ou symétrie centrale ?',
        content: r`Le même drapeau a ici deux images.

` + COMPARE + r`

| | Symétrie axiale | Symétrie centrale |
| --- | --- | --- |
| Définie par | une droite, l'axe $(d)$ | un point, le centre $O$ |
| Le geste | plier le long de $(d)$ | tourner d'un demi-tour |
| De $A$ à $A'$ | $(d)$ est la **médiatrice** de $[AA']$ | $O$ est le **milieu** de $[AA']$ |
| Image d'une droite | pas toujours parallèle | toujours parallèle |

Les deux symétries conservent les longueurs, les angles et les aires.

:::methode Reconnaître une symétrie centrale
On tourne la feuille d'un demi-tour. Si la figure et son image ont juste échangé leurs places, la symétrie est centrale.
:::`
      },
      {
        title: '7. Frises, pavages et rosaces',
        content: r`Une **frise** est une bande où le même motif se répète. Un seul triangle et des demi-tours suffisent pour construire la première ligne :

` + PAVAGE + r`

:::exemple Construire cette frise
Un demi-tour autour de $I$, milieu d'un côté, donne le premier triangle orange. Les deux triangles forment un parallélogramme. Un demi-tour autour de $J$ donne le triangle bleu suivant. On continue avec $K$.
:::

En continuant vers le bas, on recouvre la feuille sans trou ni chevauchement : c'est un **pavage**. N'importe quel triangle convient.

:::remarque Pour aller plus loin
Une **rosace** répète un motif autour d'un point. Un flocon de neige a six branches identiques : après un demi-tour, il a retrouvé sa place.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Construire le symétrique d\'un point au compas',
        example: r`Construire $A'$, le symétrique de $A$ par rapport à $O$, sur papier blanc.` + VIGNETTES,
        steps: [
          r`**Tracer la demi-droite $[AO)$.** Elle part de $A$, passe par $O$ et continue de l'autre côté.`,
          r`**Reporter la distance $OA$.** On pique le compas en $O$, avec le crayon sur $A$. Sans changer l'écartement, on coupe la demi-droite de l'autre côté de $O$ : c'est le point $A'$.`,
          r`**Coder et contrôler.** On code $OA = OA'$ : $O$ est bien le milieu de $[AA']$.`
        ]
      },
      {
        title: 'Méthode : Construire le symétrique d\'une figure sur un quadrillage',
        example: r`Construire le symétrique du triangle $ABC$ par rapport à $O$.` + QUADRILLAGE,
        steps: [
          r`**Lire le trajet de $A$ jusqu'à $O$.** Ici, $3$ carreaux vers la droite, puis $2$ vers le haut.`,
          r`**Refaire le même trajet à partir de $O$.** On arrive au point $A'$.`,
          r`**Recommencer avec les autres sommets.** De $B$ à $O$ : $6$ à droite, $1$ en haut. De $C$ à $O$ : $4$ à droite, $2$ en bas.`,
          r`**Relier, puis contrôler.** On relie $A'$, $B'$ et $C'$. On tourne la feuille d'un demi-tour : les deux triangles ont échangé leurs places.`
        ]
      },
      {
        title: 'Méthode : Retrouver le centre d\'une symétrie',
        example: r`Le triangle $D'E'F'$ est l'image de $DEF$ par un demi-tour. Retrouver le centre.` + CENTRE,
        steps: [
          r`**Choisir un point et son image.** Par exemple $D$ et $D'$.`,
          r`**Placer le milieu.** Le centre $O$ est le milieu de $[DD']$. Sur un quadrillage, il est à mi-chemin en largeur et en hauteur.`,
          r`**Contrôler avec un autre couple.** Le milieu de $[FF']$ doit être le même point $O$. Sinon, ce n'est pas une symétrie centrale.`
        ]
      },
      {
        title: 'Méthode : Rédiger une justification',
        example: r`Le segment $[M'N']$ est le symétrique de $[MN]$ par rapport à $O$, et $MN = 5{,}2$ cm. Donner la longueur $M'N'$ en justifiant.`,
        steps: [
          r`**Écrire ce que l'on sait.** « On sait que $[M'N']$ est le symétrique de $[MN]$ par rapport à $O$. »`,
          r`**Citer la propriété.** « Or, la symétrie centrale conserve les longueurs. »`,
          r`**Conclure.** « Donc $M'N' = MN = 5{,}2$ cm. »`
        ]
      }
    ],
    traps: [
      r`S'arrêter au centre. Le symétrique de $A$ est **de l'autre côté** de $O$ : $AA'$ est le double de $OA$.`,
      r`Changer le sens d'un seul déplacement. Après « $3$ à droite, $2$ en haut », refaire « $3$ à droite, $2$ en bas » donne une symétrie axiale.`,
      r`Confondre pliage et demi-tour. Après un pliage, l'image est comme dans un miroir. Après un demi-tour, elle a la tête en bas.`,
      r`Croire qu'une figure régulière a toujours un centre de symétrie. Le triangle équilatéral a trois axes, mais aucun centre.`
    ],
    recap: [
      r`**Symétrie centrale** de centre $O$ : demi-tour ($180^\circ$) autour de $O$.`,
      r`$A'$ est le symétrique de $A$ par rapport à $O$ quand $O$ est le **milieu** de $[AA']$.`,
      r`Sur un quadrillage : on refait, à partir de $O$, le trajet qui va de $A$ à $O$.`,
      r`Longueurs, angles, aires, alignement et parallélisme sont **conservés**.`,
      r`Une droite et son image sont **parallèles**.`,
      r`Une figure a un **centre de symétrie** si un demi-tour la remet exactement à la même place.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
