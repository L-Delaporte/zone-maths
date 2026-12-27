/**
 * Cours 4G4 : pyramides, cônes de révolution et volumes. Format : README, « Cours ». Contenu original.
 * Sur les figures : hauteur en vert, rayon en rouge, arête latérale ou génératrice en orange, longueurs qui se recollent codées.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, cercle, L, T, point, code, droit, milieu, fleche } = window.MathsGenerators.atelierFigures;
  const CACHE = { c: C.gris, w: 1.4, d: '5 4' }, HAUT = { c: C.vert, w: 2, d: '5 4' }, FIN = { c: C.gris, w: 1.2 };
  const t = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  const N = (P, dx, dy, s, c) => T(P[0] + dx, P[1] + dy, s, { g: 700, h: 1, c: c || C.encre });
  const depuis = (P, ang, d) => [P[0] + d * Math.cos(ang), P[1] + d * Math.sin(ang)];
  /** Ovale d'une base de cône : moitié avant en trait plein, moitié arrière en pointillés (inverse : cône pointe en bas, tout l'ovale se voit) */
  const ovale = (x, y, a, tout) => {
    const e = a * 0.28, arc = (s, o) => `<path d="M ${x - a} ${y} A ${a} ${e.toFixed(1)} 0 0 ${s} ${x + a} ${y}" fill="none" stroke="${o.c}" stroke-width="${o.w}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
    return arc(0, { c: C.encre, w: 2 }) + arc(1, tout ? { c: C.encre, w: 2 } : CACHE) + L(x, y + e, x, y + e, { w: 0.1 });
  };

  // 1. La pyramide et son vocabulaire
  const PYRAMIDE = (() => {
    const A = [0, 160], B = [140, 160], Cc = [205, 116], D = [65, 116], O = milieu(A, Cc), S = [O[0], 0];
    return fig('Pyramide SABCD dont la base ABCD est un carré, dessinée en perspective. S est le sommet principal, en haut. En pointillés verts, la hauteur [SO] : elle descend de S jusqu\'au centre O de la base, avec un angle droit en O. En orange, l\'arête latérale [SC].',
      polygone([A, B, Cc, D], { fond: C.bleu, f: 0.2, w: 0 }) + t(A, D, CACHE) + t(D, Cc, CACHE) + t(S, D, CACHE) + t(S, O, HAUT) + droit(O, S, milieu(B, Cc), { c: C.vert })
      + t(A, B) + t(B, Cc) + t(S, A) + t(S, B) + t(S, Cc, { c: C.orange, w: 2.8 }) + point(O, C.vert)
      + N(A, -10, 8, 'A') + N(B, 4, 18, 'B') + N(Cc, 12, 8, 'C') + N(D, -10, -4, 'D') + N(S, 0, -9, 'S') + N(O, -11, 14, 'O', C.vert)
      + T(162, 40, 'arête latérale', { a: 'start', c: C.orange }) + T(-8, 60, 'hauteur', { c: C.vert }) + L(22, 56, 98, 70, { c: C.vert, w: 1 }) + T(72, 184, 'base'));
  })();

  // 2. Un triangle rectangle qui tourne
  const CONE = (() => {
    const S = [0, 0], O = [0, 140], M = [78, 140];
    return fig('Cône de révolution de sommet S. Le triangle SOM, rectangle en O, est colorié : en tournant autour de la droite (SO), il engendre le cône. En vert, la hauteur [SO]. En rouge, le rayon [OM] de la base. En orange, la génératrice [SM].',
      polygone([S, O, M], { fond: C.bleu, f: 0.22, w: 0 }) + ovale(0, 140, 78) + L(0, 0, -78, 140) + t(S, M, { c: C.orange, w: 2.8 }) + t(S, O, HAUT) + t(O, M, { c: C.rouge, w: 2.4 }) + droit(O, S, M, { c: C.vert })
      + N(S, 0, -9, 'S') + N(O, -12, 4, 'O') + N(M, 14, 6, 'M') + T(-8, 82, 'h', { a: 'end', c: C.vert, h: 1 }) + T(40, 134, 'r', { c: C.rouge, h: 1 }) + T(52, 66, 'g, la génératrice', { a: 'start', c: C.orange }));
  })();

  // 3. Dessiner une pyramide en trois étapes
  const ETAPES = (() => {
    const dessin = (x, n) => {
      const A = [x, 118], B = [x + 62, 118], Cc = [x + 92, 96], D = [x + 30, 96], O = milieu(A, Cc), S = [O[0], 22];
      let s = t(A, B) + t(B, Cc) + t(A, D, CACHE) + t(D, Cc, CACHE) + T(x + 46, 146, `étape ${n}`, { c: C.gris });
      if (n > 1) s += t(A, Cc, FIN) + t(B, D, FIN) + t(O, S, HAUT) + point(O, C.vert);
      if (n > 2) s += t(S, A) + t(S, B) + t(S, Cc) + t(S, D, CACHE);
      return s;
    };
    return fig('Trois dessins successifs. Étape 1 : la base, un parallélogramme dont les deux côtés de derrière sont en pointillés. Étape 2 : on ajoute les deux diagonales, puis la hauteur verticale à partir de leur point d\'intersection. Étape 3 : on relie le sommet aux quatre sommets de la base ; l\'arête de derrière est en pointillés.', dessin(0, 1) + dessin(114, 2) + dessin(228, 3));
  })();

  // 4. Patron d'une pyramide à base carrée
  const PATRON_PYR = (() => {
    const c = 74, h = 66, A = [0, 0], B = [c, 0], Cc = [c, c], D = [0, c], H = [c / 2, -h], E = [c + h, c / 2], Ba = [c / 2, c + h], G = [-h, c / 2];
    return fig('Patron d\'une pyramide à base carrée : un carré au centre et un triangle isocèle sur chacun de ses quatre côtés. Les huit côtés extérieurs des triangles portent le même codage : ils ont la même longueur, celle d\'une arête latérale.',
      polygone([A, B, Cc, D], { fond: C.bleu, f: 0.2 }) + [[A, H, B], [B, E, Cc], [Cc, Ba, D], [D, G, A]].map(([P, S, Q]) => ligne([P, S, Q], { c: C.orange, w: 2.4 }) + code(P, S, 1, { c: C.encre }) + code(Q, S, 1, { c: C.encre })).join('') + T(c / 2, c / 2 + 5, 'base'));
  })();

  // 5. Patron d'un cône : r = 1, g = 3, angle de 120°
  const PATRON_CONE = (() => {
    const g = 132, S = [0, 0], a = Math.PI / 6, arc = (d) => Array.from({ length: 41 }, (_, i) => depuis(S, a + (Math.PI - 2 * a) * i / 40, d)), W = arc(g), P = W[0], Q = W[40];
    const M = depuis(S, 0.86, g);
    return fig('Patron d\'un cône. En haut, une portion de disque de centre S et de rayon g, avec un angle alpha en S. En dessous, un disque de rayon r qui touche l\'arc en un seul point. L\'arc et le cercle du disque sont tracés en rouge : ils ont la même longueur.',
      polygone([S].concat(W), { fond: C.bleu, f: 0.16, w: 0 }) + ligne(W, { c: C.rouge, w: 3 })
      + t(S, P, { c: C.orange, w: 2.4 }) + t(S, Q, { c: C.orange, w: 2.4 }) + ligne(arc(26), { w: 1.6 })
      + cercle(0, g + g / 3, g / 3, { fond: C.bleu, f: 0.16, c: C.rouge, w: 3 }) + point([0, g + g / 3]) + L(0, g + g / 3, g / 3, g + g / 3, { c: C.rouge, w: 1.6 }) + T(20, g + g / 3 - 7, 'r', { c: C.rouge })
      + point(S) + N(S, 0, -10, 'S') + T(0, 46, 'α') + T(66, 26, 'g', { c: C.orange }) + T(-66, 26, 'g', { c: C.orange }) + T(M[0] + 14, M[1] + 14, 'même longueur', { a: 'start', c: C.rouge }) + T(M[0] + 14, M[1] + 32, 'que le cercle', { a: 'start', c: C.rouge }));
  })();

  // 6. Un cube partagé en trois pyramides de même sommet
  const TROIS = (() => {
    const c = 62, d = 24, V = (X, x, y, z) => [X + x * c + z * d, (1 - y) * c - z * d * 0.8];
    const cube = (X, base, coul, nom) => {
      const P = (q) => V(X, ...q), F = base.map(P), S = P([0, 1, 0]);
      const A = [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 1, 0], [0, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]]];
      const K = [[[0, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1]]];
      return A.map(([p, q]) => t(P(p), P(q), FIN)).join('') + K.map(([p, q]) => t(P(p), P(q), Object.assign({}, CACHE, { w: 1 }))).join('')
        + F.map((p, i) => polygone([S, p, F[(i + 1) % 4]], { fond: coul, f: 0.12, c: coul, w: 1.6 })).join('') + polygone(F, { fond: coul, f: 0.45, c: coul, w: 2.2 }) + point(S) + T(S[0] - 9, S[1] - 6, 'S', { g: 700 }) + T(X + 42, 86, nom, { c: coul });
    };
    return fig('Le même cube, dessiné trois fois. Chaque fois, une pyramide a pour sommet le même sommet S du cube, en haut à gauche. Sa base, coloriée plus fort, est la face du bas, puis la face de droite, puis la face du fond. Les trois pyramides ont une face entière du cube pour base.',
      cube(0, [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], C.bleu, 'face du bas') + cube(114, [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], C.orange, 'de droite') + cube(228, [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], C.vert, 'du fond'));
  })();

  // 8. Un cornet rempli à mi-hauteur
  const CORNET = (() => {
    const a = 74, H = 150;
    return fig('Un cornet en forme de cône, pointe en bas. Le liquide, colorié, monte jusqu\'à la moitié de la hauteur. La surface du liquide est un disque deux fois moins large que l\'ouverture du cornet.',
      polygone([[-a / 2, H / 2], [a / 2, H / 2], [0, H]], { fond: C.bleu, f: 0.4, w: 0 }) + ovale(0, 0, a, true) + ovale(0, H / 2, a / 2, true) + L(-a, 0, 0, H) + L(a, 0, 0, H)
      + fleche([a + 14, H / 2], [a + 14, H], { c: C.bleu }) + fleche([a + 14, H], [a + 14, H / 2], { c: C.bleu }) + T(a + 24, H * 0.75 + 5, 'moitié de la hauteur', { a: 'start', c: C.bleu, t: 13 }));
  })();

  // 9. Repérage : le chemin de A à G
  const PAVE = (() => {
    const P = (x, y, z) => [x * 34 + y * 19, -y * 16 - z * 36], A = P(0, 0, 0), B = P(5, 0, 0), Cc = P(5, 3, 0), D = P(0, 3, 0), E = P(0, 0, 2), F = P(5, 0, 2), G = P(5, 3, 2), H = P(0, 3, 2);
    const cran = (Q, dx, dy) => L(Q[0] - dx, Q[1] - dy, Q[0] + dx, Q[1] + dy, { w: 1.6 });
    return fig('Pavé droit ABCDEFGH en perspective, gradué à partir de A : 5 unités le long de [AB], 3 le long de [AD], 2 le long de [AE]. Un chemin fléché va de A à G : 5 unités vers la droite jusqu\'à B, en rouge ; 3 unités vers le fond jusqu\'à C, en orange ; 2 unités vers le haut jusqu\'à G, en vert.',
      [[A, E], [E, F], [B, F], [F, G], [G, H], [H, E]].map(([p, q]) => t(p, q, { w: 1.6 })).join('') + t(A, D, CACHE) + t(D, Cc, CACHE) + t(D, H, CACHE)
      + fleche(A, B, { c: C.rouge, w: 3 }) + fleche(B, Cc, { c: C.orange, w: 3 }) + fleche(Cc, G, { c: C.vert, w: 3 })
      + [1, 2, 3, 4].map((k) => cran(P(k, 0, 0), 0, 4)).join('') + [1, 2].map((k) => cran(P(0, k, 0), 3, 3)).join('') + cran(P(0, 0, 1), 4, 0)
      + N(A, -10, 12, 'A') + N(B, 6, 17, 'B') + N(Cc, 13, 8, 'C') + N(D, -9, -4, 'D') + N(E, -11, 0, 'E') + N(F, -10, 17, 'F') + N(G, 10, -6, 'G') + N(H, -6, -8, 'H')
      + T(85, 24, 'abscisse 5', { c: C.rouge }) + T(211, -14, 'ordonnée 3', { a: 'start', c: C.orange }) + T(236, -78, 'altitude 2', { a: 'start', c: C.vert }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4G4'] || {};
  window.MATHS_COURSES['4G4'] = {
    title: '4G4 : Espace : pyramides, cônes de révolution et volumes',
    domain: 'Espace et Géométrie',
    intro: r`Au cinéma, le pop-corn est vendu dans un pot cylindrique à $6$ €, ou dans un cornet à $3$ €. Les deux ont la même ouverture et la même hauteur. Le cornet est-il une bonne affaire ?

**La question du chapitre :** comment décrire, dessiner et mesurer les solides qui finissent en pointe ?`,
    prerequis: [
      { id: '5G6', pour: 'volume d\'un prisme droit et d\'un cylindre, perspective cavalière' },
      { id: '5G7', pour: 'aire d\'un rectangle, d\'un triangle, d\'un disque' },
      { id: '4G1', pour: 'théorème de Pythagore' },
      { id: '4N3', pour: 'carré et cube d\'un nombre' }
    ],
    objectives: [
      'Décrire une pyramide et un cône de révolution : base, sommet principal, hauteur, arêtes, génératrice.',
      'Les représenter en perspective cavalière.',
      'Reconnaître et construire leurs patrons.',
      'Calculer leur volume, et le convertir en litres.',
      'Retrouver une longueur manquante.',
      'Agrandir ou réduire : effet sur les longueurs, les aires et les volumes.',
      'Se repérer dans un pavé droit : abscisse, ordonnée, altitude.'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître une pyramide',
        content: r`:::definition Pyramide
Une **pyramide** a une **base**, qui est un polygone. Ses autres faces, les **faces latérales**, sont des triangles qui ont un sommet commun : le **sommet principal**.
:::

` + PYRAMIDE + r`

:::definition Hauteur
La **hauteur** est le segment qui part du sommet principal et qui est **perpendiculaire** à la base. Le mot désigne aussi sa longueur.
:::

Les segments $[SA]$, $[SB]$, $[SC]$ et $[SD]$ sont les **arêtes latérales** : ils sont penchés, donc plus longs que la hauteur.

:::propriete Compter les éléments
Si la base a $n$ côtés, la pyramide a :
• $n + 1$ faces : la base et $n$ triangles ;
• $n + 1$ sommets : ceux de la base et le sommet principal ;
• $2n$ arêtes : $n$ autour de la base et $n$ arêtes latérales.
:::

:::exemple
Une pyramide à base pentagonale a $5 + 1 = 6$ faces, $6$ sommets et $2 \times 5 = 10$ arêtes.
:::

• Un **tétraèdre** est une pyramide à base triangulaire.
• Une pyramide est **régulière** quand sa base est un polygone régulier (un carré, un triangle équilatéral…) et que sa hauteur arrive au centre de la base. Ses arêtes latérales ont alors toutes la même longueur.

:::question La hauteur arrive-t-elle toujours au milieu de la base ?
Non. Si le sommet principal est juste au-dessus d'un sommet de la base, la hauteur est même une arête latérale ! Le seul test sûr : elle est perpendiculaire à la base.
:::`
      },
      {
        title: '2. Reconnaître un cône de révolution',
        content: r`:::definition Cône de révolution
On fait tourner un **triangle rectangle** autour d'un des côtés de son angle droit. Le solide obtenu est un **cône de révolution**. Sa base est un **disque**.
:::

` + CONE + r`

Le triangle $SOM$ tourne autour de $(SO)$. Ses côtés donnent :
• $[SO]$ est la **hauteur** $h$ ;
• $[OM]$ est un **rayon** $r$ de la base ;
• $[SM]$ est une **génératrice** $g$ : elle joint le sommet à un point du cercle de base.

:::propriete Rayon, hauteur et génératrice
Le triangle $SOM$ est rectangle en $O$. D'après le théorème de Pythagore :
$$g^2 = r^2 + h^2$$
:::

:::exemple
Un cône a pour rayon $8$ cm et pour hauteur $15$ cm. Alors $g^2 = 8^2 + 15^2 = 64 + 225 = 289$, donc $g = \sqrt{289} = 17$ cm. La génératrice est l'hypoténuse : elle est toujours plus longue que la hauteur.
:::`
      },
      {
        title: '3. Les dessiner en perspective cavalière',
        content: r`:::idee Rappel de 5e
La face avant est dessinée en vraie grandeur. Les **fuyantes**, qui s'enfoncent, sont parallèles et **réduites**. Les arêtes cachées sont en pointillés.
:::

:::methode Pyramide à base carrée ou rectangulaire, posée sur une table
1. Dessiner la base : c'est un **parallélogramme**, car deux de ses côtés sont des fuyantes.
2. Tracer ses diagonales. De leur point d'intersection, tracer la hauteur : **verticale**, en vraie grandeur.
3. Relier le sommet aux quatre coins de la base.
:::

` + ETAPES + r`

Pour un **cône**, la base est un **ovale** aussi large que le diamètre. On trace la hauteur à partir du centre, puis on relie le sommet aux deux extrémités de l'ovale.

:::exemple
La base d'une pyramide est un rectangle de $10$ cm sur $6$ cm. Le côté de $10$ cm, de face, garde sa longueur. Celui de $6$ cm est sur une fuyante réduite avec le coefficient $0{,}7$ : il mesure $6 \times 0{,}7 = 4{,}2$ cm sur le dessin.
:::

:::attention
On ne mesure rien sur un dessin en perspective : on lit les données de l'énoncé.
:::`
      },
      {
        title: '4. Le patron d\'une pyramide',
        content: r`:::definition Patron
Un **patron** est une figure plane, en un seul morceau, qui redonne le solide quand on la plie.
:::

Le patron d'une pyramide montre sa base et un triangle par côté de la base.

` + PATRON_PYR + r`

:::propriete Des côtés qui se recollent
Deux triangles voisins se recollent le long d'une arête latérale. Ces deux côtés ont donc la **même longueur** (même codage sur la figure).
:::

:::exemple Calculer l'aire d'un patron
La base est un carré de côté $12$ cm, et les arêtes latérales mesurent $10$ cm. Chaque face latérale est un triangle isocèle. Sa hauteur $a$ coupe le côté de $12$ cm en son milieu :
$$a^2 = 10^2 - 6^2 = 64 \quad \text{donc} \quad a = 8 \text{ cm}$$
L'aire d'une face est $\dfrac{12 \times 8}{2} = 48$ cm². Avec la base, l'aire du patron est $12^2 + 4 \times 48 = 336$ cm².
:::`
      },
      {
        title: '5. Le patron d\'un cône',
        content: r`:::idee
On découpe un chapeau pointu le long d'une génératrice, puis on l'aplatit. Quelle figure obtient-on ?
:::

` + PATRON_CONE + r`

:::propriete
Le patron d'un cône est formé :
• d'un **disque** : la base, de rayon $r$ ;
• d'une **portion de disque**, appelée **secteur**, de rayon $g$, la **génératrice**.
L'arc du secteur s'enroule autour de la base : il a la même longueur que le cercle de base, $2\pi r$.
:::

:::propriete Angle du secteur
$$\alpha = 360^\circ \times \frac{r}{g}$$
:::

:::demonstration D'où vient cette formule ?
1. Le tour complet d'un cercle de rayon $g$ correspond à $360^\circ$ et mesure $2\pi g$.
2. La longueur d'un arc est proportionnelle à son angle. L'arc de longueur $2\pi r$ a donc pour angle :
$$\alpha = 360^\circ \times \frac{2\pi r}{2\pi g} = 360^\circ \times \frac{r}{g}$$
:::

:::exemple Dans les deux sens
• Si $r = 5$ cm et $g = 8$ cm, alors $\alpha = 360^\circ \times \dfrac{5}{8} = 225^\circ$.
• Si le secteur a pour rayon $20$ cm et pour angle $90^\circ$, alors $\dfrac{r}{20} = \dfrac{90}{360} = \dfrac{1}{4}$, donc $r = 5$ cm.
:::`
      },
      {
        title: '6. Le volume : un tiers',
        content: r`:::idee
On place une pyramide dans un cube, avec la même base et la même hauteur. Quelle part du cube remplit-elle ?
:::

` + TROIS + r`

Ces trois pyramides ont la même forme et la même taille. Assemblées, elles remplissent exactement le cube : chacune en occupe **le tiers**. On admet que c'est vrai pour toutes les pyramides et tous les cônes.

:::propriete Volume d'une pyramide ou d'un cône
$$V = \frac{1}{3} \times \mathcal{B} \times h = \frac{\mathcal{B} \times h}{3}$$
où $\mathcal{B}$ est l'aire de la base et $h$ la hauteur, **dans la même unité** : cm² et cm, ou m² et m.
Pour un cône de rayon $r$ :
$$V = \frac{\pi \times r^2 \times h}{3}$$
:::

:::exemple
• Une pyramide a pour base un rectangle de $7$ cm sur $6$ cm, et pour hauteur $5$ cm : $V = \dfrac{42 \times 5}{3} = 70$ cm³.
• Un cône a pour diamètre $10$ cm et pour hauteur $6$ cm. Son rayon est $5$ cm : $V = \dfrac{\pi \times 5^2 \times 6}{3} = 50\pi$ cm³, soit environ $157$ cm³.
:::

:::attention
Si la base est un triangle, on divise par $2$ pour l'aire du triangle, **puis** par $3$ pour le volume.
:::

:::question Alors, ce cornet de pop-corn ?
Le pot est un cylindre de même base et de même hauteur : il contient **trois fois plus** que le cornet. Pour autant de pop-corn, il faudrait trois cornets, soit $9$ € au lieu de $6$ € !
:::`
      },
      {
        title: '7. Choisir la bonne formule et la bonne unité',
        content: r`:::methode Un tiers ou pas ?
On regarde si le solide finit en pointe.
:::

| Solide | Forme | Volume |
|---|---|---|
| Cube, pavé droit, prisme droit | deux bases identiques | $\mathcal{B} \times h$ |
| Cylindre | deux disques identiques | $\pi r^2 \times h$ |
| Pyramide | une base et une pointe | $\dfrac{\mathcal{B} \times h}{3}$ |
| Cône | un disque et une pointe | $\dfrac{\pi r^2 \times h}{3}$ |

:::propriete Volumes et contenances
$$1 \text{ L} = 1 \text{ dm}^3 = 1\,000 \text{ cm}^3 \qquad 1 \text{ m}^3 = 1\,000 \text{ L}$$
Un centilitre vaut donc $10$ cm³, et un millilitre $1$ cm³.
:::

:::exemple Une tente
Une tente en forme de pyramide a une base carrée de côté $3$ m et une hauteur de $2$ m. Son volume est $\dfrac{3^2 \times 2}{3} = 6$ m³, soit $6\,000$ L d'air.
:::`
      },
      {
        title: '8. Agrandir ou réduire',
        content: r`:::definition
Agrandir ou réduire une figure, c'est multiplier **toutes** ses longueurs par un même nombre positif $k$, appelé **rapport**.
• Si $k > 1$, c'est un **agrandissement**.
• Si $0 < k < 1$, c'est une **réduction**.
On trouve $k$ en divisant une longueur de l'image par la longueur correspondante au départ.
:::

:::propriete Ce qui change, ce qui ne change pas
• Les **longueurs** sont multipliées par $k$.
• Les **aires** sont multipliées par $k^2$.
• Les **volumes** sont multipliés par $k^3$.
• Les **angles** ne changent pas : la forme reste la même.
:::

:::demonstration Pourquoi $k^3$ ? L'exemple d'un pavé
Les dimensions $a$, $b$, $c$ deviennent $ka$, $kb$, $kc$. Chacune apporte un facteur $k$ :
$$ka \times kb \times kc = k^3 \times abc$$
Une aire n'a que deux dimensions : on obtient $k^2$.
:::

:::exemple
On réduit une pyramide de volume $250$ cm³ avec le rapport $k = \dfrac{2}{5}$. Son volume devient :
$$250 \times \left(\frac{2}{5}\right)^3 = 250 \times \frac{8}{125} = 16 \text{ cm}^3$$
**Dans l'autre sens.** Un volume passe de $4$ cm³ à $108$ cm³. Alors $k^3 = \dfrac{108}{4} = 27$. Or $3^3 = 27$, donc $k = 3$.
:::

Voici un cornet rempli jusqu'à la moitié de sa hauteur. Le cône de liquide est une réduction du cornet, de rapport $\dfrac{1}{2}$.

` + CORNET + r`

:::question Ce cornet est-il à moitié plein ?
Non : le volume est multiplié par $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$. Il est rempli au **huitième** !
:::

:::attention
Si on double seulement la hauteur, le volume est multiplié par $2$, et non par $8$.
:::`
      },
      {
        title: '9. Se repérer dans un pavé droit',
        content: r`Pour repérer un point, on choisit un sommet comme **origine**, ici $A$. Les trois arêtes qui en partent portent les axes.

` + PAVE + r`

:::definition Coordonnées dans l'espace
Un point est repéré par trois nombres, **toujours dans cet ordre** : l'**abscisse** le long de $(AB)$, l'**ordonnée** le long de $(AD)$, l'**altitude** le long de $(AE)$.
:::

:::exemple
Sur la figure, $AB = 5$, $AD = 3$ et $AE = 2$. Pour aller de $A$ à $G$, on suit les flèches : $G(5 ; 3 ; 2)$. De même, $A(0 ; 0 ; 0)$, $D(0 ; 3 ; 0)$ et $F(5 ; 0 ; 2)$.
:::

:::remarque Pour aller plus loin : la longueur $AG$
On utilise deux fois le théorème de Pythagore. Dans $ABC$, rectangle en $B$ : $AC^2 = 5^2 + 3^2 = 34$. Dans $ACG$, rectangle en $C$ (admis) : $AG^2 = 34 + 2^2 = 38$, donc $AG \approx 6{,}2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer le volume d\'une pyramide',
        example: r`Une pyramide a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $5$ cm et $8$ cm. Sa hauteur est $9$ cm. Calculer son volume, puis le convertir en centilitres.`,
        steps: [
          r`**Calculer l'aire de la base.** C'est un triangle rectangle : $\mathcal{B} = \dfrac{5 \times 8}{2} = 20$ cm².`,
          r`**Appliquer la formule.** $V = \dfrac{\mathcal{B} \times h}{3} = \dfrac{20 \times 9}{3} = \dfrac{180}{3} = 60$ cm³.`,
          r`**Convertir.** $1$ cL $= 10$ cm³, donc $V = 6$ cL.`
        ]
      },
      {
        title: 'Méthode : Calculer le volume d\'un cône de révolution',
        example: r`Un cône a une base de **diamètre** $8$ cm et une hauteur de $12$ cm. Calculer son volume : valeur exacte, puis arrondi au cm³.`,
        steps: [
          r`**Trouver le rayon.** $r = 8 \div 2 = 4$ cm.`,
          r`**Calculer l'aire de la base.** $\mathcal{B} = \pi \times 4^2 = 16\pi$ cm². On garde $\pi$.`,
          r`**Appliquer la formule.** $V = \dfrac{16\pi \times 12}{3} = 64\pi$ cm³ : c'est la valeur exacte.`,
          r`**Arrondir à la fin seulement.** $V \approx 201$ cm³.`
        ]
      },
      {
        title: 'Méthode : Trouver la hauteur d\'un cône avec Pythagore, puis son volume',
        example: r`Un cône a pour rayon $10$ cm et pour génératrice $26$ cm. Calculer son volume exact.`,
        steps: [
          r`**Repérer le triangle rectangle.** La hauteur et le rayon forment l'angle droit. La génératrice est l'hypoténuse.`,
          r`**Appliquer le théorème de Pythagore.** $h^2 = 26^2 - 10^2 = 676 - 100 = 576$, donc $h = \sqrt{576} = 24$ cm.`,
          r`**Calculer le volume.** $V = \dfrac{\pi \times 10^2 \times 24}{3} = 800\pi$ cm³.`
        ]
      },
      {
        title: 'Méthode : Retrouver une hauteur à partir du volume',
        example: r`Une pyramide à base carrée de côté $5$ cm a un volume de $150$ cm³. Calculer sa hauteur.`,
        steps: [
          r`**Calculer l'aire de la base.** $\mathcal{B} = 5^2 = 25$ cm².`,
          r`**Écrire la formule.** $\dfrac{25 \times h}{3} = 150$.`,
          r`**Multiplier par 3.** $25 \times h = 450$. Pour un prisme ou un cylindre, on saute cette étape.`,
          r`**Diviser par l'aire de la base.** $h = 450 \div 25 = 18$ cm.`,
          r`**Contrôler.** $\dfrac{25 \times 18}{3} = 150$ : c'est bien le volume donné.`
        ]
      },
      {
        title: 'Méthode : Construire le patron d\'une pyramide',
        example: r`Construire le patron d'une pyramide à base carrée de côté $3$ cm, dont les arêtes latérales mesurent $6$ cm.`,
        steps: [
          r`**Tracer la base.** C'est un carré de côté $3$ cm.`,
          r`**Construire un triangle.** Sur un côté du carré, à l'extérieur, tracer au compas deux arcs de rayon $6$ cm, centrés aux deux extrémités. Ils se coupent au sommet du triangle.`,
          r`**Recommencer.** On fait de même sur les trois autres côtés. Les côtés à recoller mesurent tous $6$ cm.`
        ]
      },
      {
        title: 'Méthode : Construire le patron d\'un cône de révolution',
        example: r`Construire le patron d'un cône de rayon $r = 3$ cm et de génératrice $g = 8$ cm.`,
        steps: [
          r`**Calculer l'angle du secteur.** $\alpha = 360^\circ \times \dfrac{3}{8} = 135^\circ$.`,
          r`**Tracer le secteur.** Au compas, un arc de rayon $8$ cm. Au rapporteur, un angle de $135^\circ$ au centre.`,
          r`**Ajouter la base.** Tracer un cercle de rayon $3$ cm qui touche l'arc en un seul point.`,
          r`**Contrôler.** L'arc mesure $\dfrac{135}{360} \times 2\pi \times 8 = 6\pi$ cm, et le cercle $2\pi \times 3 = 6\pi$ cm.`
        ]
      },
      {
        title: 'Méthode : Trouver un rapport et l\'utiliser',
        example: r`Une pyramide a une hauteur de $8$ cm, une base d'aire $30$ cm² et un volume de $80$ cm³. On l'agrandit : sa hauteur devient $12$ cm. Calculer l'aire de la nouvelle base et le nouveau volume.`,
        steps: [
          r`**Calculer le rapport.** $k = \dfrac{12}{8} = \dfrac{3}{2}$ : on a bien $k > 1$.`,
          r`**Multiplier l'aire par $k^2$.** $30 \times \left(\dfrac{3}{2}\right)^2 = 30 \times \dfrac{9}{4} = 67{,}5$ cm².`,
          r`**Multiplier le volume par $k^3$.** $80 \times \left(\dfrac{3}{2}\right)^3 = 80 \times \dfrac{27}{8} = 270$ cm³.`,
          r`**Contrôler avec la formule.** $\dfrac{67{,}5 \times 12}{3} = 270$ cm³.`
        ]
      },
      {
        title: 'Méthode : Lire les coordonnées d\'un point dans un pavé droit',
        example: r`Dans un pavé droit de base $ABCD$, les points $E$, $F$, $G$, $H$ sont au-dessus de $A$, $B$, $C$, $D$. On a $AB = 8$, $AD = 5$ et $AE = 4$. L'origine est $A$, les axes sont $(AB)$, $(AD)$ et $(AE)$. Donner les coordonnées de $F$ et du milieu $M$ de $[AG]$.`,
        steps: [
          r`**Suivre les arêtes de $A$ à $F$.** On avance de $8$ le long de $(AB)$, puis on monte de $4$ : $F(8 ; 0 ; 4)$.`,
          r`**Faire la moyenne des extrémités.** $A(0 ; 0 ; 0)$ et $G(8 ; 5 ; 4)$ donnent $\dfrac{0 + 8}{2} = 4$, puis $\dfrac{0 + 5}{2} = 2{,}5$ et $\dfrac{0 + 4}{2} = 2$.`,
          r`**Conclure dans l'ordre.** $M(4 ; 2{,}5 ; 2)$ : abscisse, ordonnée, altitude.`
        ]
      }
    ],
    traps: [
      r`Oublier de diviser par $3$ : $\mathcal{B} \times h$ est le volume du prisme ou du cylindre, trois fois plus grand.`,
      r`Prendre une arête penchée ou une génératrice pour la hauteur. La hauteur est **perpendiculaire** à la base.`,
      r`Utiliser le diamètre à la place du rayon : l'aire du disque, donc le volume, devient quatre fois trop grande.`,
      r`Multiplier un volume par $k$ : une aire est multipliée par $k^2$, un volume par $k^3$.`,
      r`Prendre le rayon de la base pour celui du secteur : dans le patron d'un cône, le secteur a pour rayon la **génératrice**.`
    ],
    recap: [
      r`La **hauteur** est perpendiculaire à la base. Dans un cône, $g^2 = r^2 + h^2$.`,
      r`Pyramide et cône : $V = \dfrac{\mathcal{B} \times h}{3}$. Pour le cône, $V = \dfrac{\pi r^2 h}{3}$.`,
      r`Patron du cône : un disque et un secteur de rayon $g$, d'angle $360^\circ \times \dfrac{r}{g}$.`,
      r`Rapport $k$ : longueurs $\times\, k$, aires $\times\, k^2$, volumes $\times\, k^3$, angles inchangés.`,
      r`$1$ L $= 1$ dm³ $= 1\,000$ cm³ et $1$ m³ $= 1\,000$ L.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
