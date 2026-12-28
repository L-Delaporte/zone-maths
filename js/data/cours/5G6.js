/**
 * Cours 5G6 : prismes droits, cylindres de révolution et volumes. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, polygone, ligne, cercle, ellipse, point, fleche, cote } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()], N = (v) => Math.round(v * 10) / 10, CACHE = { d: '5 4', w: 1.5, c: C.gris };
  const dec = (P, v) => P.map((p) => [p[0] + v[0], p[1] + v[1]]);
  /** Prisme : P base vue en entier (devant ou dessus), v décalage vers l'autre base, c couleur des arêtes latérales. */
  const prisme = (P, v, c = C.encre) => {
    const n = P.length, Q = dec(P, v), S = (i) => P[(i + 1) % n], t = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
    const s = Math.sign(P.reduce((x, p, i) => x + p[0] * S(i)[1] - S(i)[0] * p[1], 0));
    const vu = P.map((p, i) => s * ((S(i)[1] - p[1]) * v[0] - (S(i)[0] - p[0]) * v[1]) > 1e-6), I = range(n), lat = (i) => vu[i] || vu[(i + n - 1) % n];
    return I.map((i) => (vu[i] ? '' : t(Q[i], Q[(i + 1) % n], CACHE)) + (lat(i) ? '' : t(P[i], Q[i], Object.assign({}, CACHE, c === C.encre ? {} : { c })))).join('')
      + polygone(P, { fond: C.bleu, f: 0.22 }) + I.map((i) => (vu[i] ? t(Q[i], Q[(i + 1) % n]) : '') + (lat(i) ? t(P[i], Q[i], { c, w: c === C.encre ? 2 : 2.6 }) : '')).join('');
  };
  const arc = (A, B, rx, ry, s, o = {}) => `<path d="M ${N(A[0])} ${N(A[1])} A ${N(rx)} ${N(ry)} 0 0${s} ${N(B[0])} ${N(B[1])}" fill="none" stroke="${o.c || C.encre}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  /** Cylindre debout (centre du haut en x ; y) et cylindre couché (centre du disque avant en x ; y) */
  const debout = (x, y, a, h) => { const e = a * 0.3; return arc([x - a, y + h], [x + a, y + h], a, e, 1, CACHE) + arc([x - a, y + h], [x + a, y + h], a, e, 0) + L(x, y + h + e, x, y + h + e, { w: 0.1 }) + ellipse(x, y, a, e, { fond: C.bleu, f: 0.22 }) + L(x - a, y, x - a, y + h) + L(x + a, y, x + a, y + h); };
  const couche = (x, y, a, v) => {
    const l = Math.hypot(v[0], v[1]), n = [-v[1] / l * a, v[0] / l * a], A = [x + n[0], y + n[1]], B = [x - n[0], y - n[1]], [A2, B2] = dec([A, B], v);
    return arc(A2, B2, a, a, 1, CACHE) + arc(A2, B2, a, a, 0) + L(x + v[0] + a, y + v[1] - a, x + v[0] + a, y + v[1] - a, { w: 0.1 }) + cercle(x, y, a, { fond: C.bleu, f: 0.22 }) + L(A[0], A[1], A2[0], A2[1]) + L(B[0], B[1], B2[0], B2[1]);
  };

  const DEUX = fig('Le même prisme droit à base triangulaire, dessiné deux fois. À gauche, il est debout : ses bases coloriées sont en haut et en bas, sa hauteur en rouge est verticale. À droite, il est couché : une base coloriée est face à nous, sa hauteur en rouge part vers l\'arrière.',
    prisme([[0, 26], [84, 26], [48, 0]], [0, 104], C.rouge) + T(42, 156, 'debout') + T(96, 88, 'hauteur', { c: C.rouge, a: 'start' })
    + prisme([[160, 130], [244, 130], [196, 62]], [48, -34], C.rouge) + T(202, 156, 'couché') + T(270, 133, 'hauteur', { c: C.rouge, a: 'start' }));

  const TOURNE = fig('À gauche, un rectangle colorié et l\'axe de rotation, en pointillés, le long d\'un de ses côtés. À droite, le cylindre obtenu en faisant tourner ce rectangle : son rayon R est la largeur du rectangle, sa hauteur h en est la longueur.',
    rect(40, 20, 44, 100, { fond: C.orange, f: 0.3 }) + L(40, 0, 40, 142, { d: '7 5', c: C.rouge }) + T(62, 138, 'R') + T(98, 75, 'h') + T(40, 160, 'axe', { c: C.rouge }) + fleche([118, 72], [166, 72], { c: C.gris })
    + debout(236, 20, 44, 100) + polygone([[236, 20], [280, 20], [280, 120], [236, 120]], { fond: C.orange, f: 0.3, w: 0 }) + L(236, 0, 236, 142, { d: '7 5', c: C.rouge }) + L(236, 20, 280, 20, { c: C.orange }) + T(258, 38, 'R') + T(294, 75, 'h'));

  const PAVE = fig('Pavé droit en perspective cavalière. La face avant, coloriée, est un rectangle. Les quatre fuyantes, en rouge, sont parallèles et montent vers la droite. Trois arêtes sont en pointillés : celles qui partent du sommet caché, à l\'arrière, en bas, à gauche.',
    prisme([[0, 134], [150, 134], [150, 44], [0, 44]], [60, -44], C.rouge) + T(75, 154, 'face avant') + T(196, 126, 'fuyante', { c: C.rouge, a: 'start' }));

  const CYLINDRES = fig('Deux cylindres de révolution en perspective cavalière. À gauche, il est debout : ses bases sont des ovales, et la moitié arrière de l\'ovale du bas est en pointillés. À droite, il est couché : le disque avant est en vraie grandeur, le disque arrière est décalé, et sa partie cachée est en pointillés.',
    debout(50, 16, 48, 96) + T(50, 150, 'debout') + couche(200, 82, 42, [62, -40]) + T(214, 150, 'couché'));

  const u = 17;
  const PATRON = fig('Patron d\'un prisme droit. Trois rectangles côte à côte, de largeurs 5 cm, 6 cm et 5 cm et de hauteur 7 cm, forment un grand rectangle. Deux triangles de côtés 5 cm, 5 cm et 6 cm sont collés au rectangle du milieu, l\'un au-dessus et l\'autre en dessous.',
    rect(0, 68, 16 * u, 7 * u) + L(5 * u, 68, 5 * u, 68 + 7 * u, { d: '6 4' }) + L(11 * u, 68, 11 * u, 68 + 7 * u, { d: '6 4' })
    + [[68, -68], [68 + 7 * u, 68]].map(([y, k]) => polygone([[5 * u, y], [11 * u, y], [8 * u, y + k]], { fond: C.bleu, f: 0.22 }) + cote([5 * u, y], [8 * u, y + k], '5 cm', [8 * u, y]) + cote([11 * u, y], [8 * u, y + k], '5 cm', [8 * u, y])).join('')
    + [['5 cm', 2.5], ['6 cm', 8], ['5 cm', 13.5]].map(([t, x]) => T(x * u, 133, t)).join('') + L(16 * u + 8, 68, 16 * u + 8, 68 + 7 * u, { c: C.rouge, w: 2.6 }) + T(16 * u + 14, 133, '7 cm', { c: C.rouge, a: 'start' }));

  const DEROULE = fig('À gauche, un cylindre de rayon R et de hauteur h. À droite, son patron : un rectangle de hauteur h, dont la longueur est le tour du disque, 2 × π × R, et deux disques de rayon R, au-dessus et en dessous.',
    debout(30, 82, 27, 76) + T(66, 126, 'h', { a: 'start' }) + fleche([84, 120], [118, 120], { c: C.gris })
    + rect(130, 82, 170, 76, { fond: C.orange, f: 0.2 }) + cercle(172, 53, 27, { fond: C.bleu, f: 0.22 }) + cercle(172, 187, 27, { fond: C.bleu, f: 0.22 }) + L(172, 53, 199, 53) + point([172, 53]) + T(186, 47, 'R') + T(215, 126, '2 × π × R', { c: C.rouge }) + L(130, 158, 300, 158, { c: C.rouge, w: 3 }) + T(310, 126, 'h', { a: 'start' }));

  const ray = 52, part = (x, y, a) => polygone([[x, y]].concat(range(5).map((k) => { const t = a + (k / 4 - 0.5) * Math.PI / 6; return [x + ray * Math.cos(t), y + ray * Math.sin(t)]; })), { fond: C.bleu, w: 1.2 });
  const part2 = (x, y, a) => part(x, y, a).replace(new RegExp(C.bleu.replace(/[()#,]/g, '\\$&'), 'g'), C.orange), pas = ray * Math.sin(Math.PI / 12), ht = ray * Math.cos(Math.PI / 12);
  const PARTS = fig('À gauche, un disque de rayon R découpé en 12 parts égales, six bleues et six orange. À droite, les 12 parts sont rangées tête-bêche : elles forment presque un rectangle de hauteur R et de longueur π × R, la moitié du tour du disque.',
    range(12).map((k) => (k % 2 ? part2 : part)(ray, ray, (k + 0.5) * Math.PI / 6)).join('') + T(ray, 124, 'disque')
    + range(12).map((k) => (k % 2 ? part2(148 + k * pas, ht, -Math.PI / 2) : part(148 + k * pas, 0, Math.PI / 2))).join('') + L(136, 64, 148 + 11 * pas, 64, { c: C.rouge }) + T(214, 84, 'π × R', { c: C.rouge }) + T(148 + 12 * pas + 6, 32, 'R', { a: 'start' }));

  /** Pavé de a × b × c petits cubes ; les « bas » premières couches sont coloriées. */
  const cubes = (a, b, c, k, v, bas) => {
    const F = (x, y) => [x * k, (c - y) * k], G = (x, y, z) => { const p = F(x, y); return [p[0] + z * v[0], p[1] + z * v[1]]; }, t = (A, B) => L(A[0], A[1], B[0], B[1], { w: k > 20 ? 1.6 : 1 });
    return polygone([F(0, 0), F(a, 0), G(a, 0, b), G(a, bas, b), F(a, bas), F(0, bas)], { fond: C.bleu, f: 0.3, w: 0 })
      + range(c + 1).map((y) => t(F(0, y), F(a, y)) + t(F(a, y), G(a, y, b))).join('') + range(a + 1).map((x) => t(F(x, 0), F(x, c)) + t(F(x, c), G(x, c, b))).join('')
      + range(b).map((z) => t(G(0, c, z + 1), G(a, c, z + 1)) + t(G(a, 0, z + 1), G(a, c, z + 1))).join('');
  };
  const COUCHES = fig('Pavé droit formé de petits cubes de 1 cm d\'arête : 5 cubes en longueur, 3 en profondeur, 4 en hauteur. La couche du bas, coloriée, compte 15 cubes.', cubes(5, 3, 4, 28, [14, -10], 1) + T(192, 108, '15 cubes', { a: 'start' }) + T(192, 54, '4 couches', { a: 'start' }));
  const DM3 = fig('Cube de 1 dm d\'arête, partagé en petits cubes de 1 cm d\'arête : 10 en longueur, 10 en profondeur et 10 en hauteur.', cubes(10, 10, 10, 12, [5, -4], 1) + T(60, 140, '10 cm') + T(-8, 64, '10 cm', { a: 'end' }));

  const EN_L = fig('Prisme droit couché. Sa base, coloriée, est face à nous. Elle a la forme d\'un L : un rectangle de 8 cm sur 6 cm auquel il manque, en haut à droite, un rectangle de 5 cm sur 4 cm. La hauteur du prisme mesure 10 cm.',
    prisme([[0, 120], [160, 120], [160, 80], [60, 80], [60, 0], [0, 0]], [46, -30]) + L(60, 0, 160, 0, CACHE) + L(160, 0, 160, 80, CACHE) + T(80, 140, '8 cm') + T(-8, 64, '6 cm', { a: 'end' }) + T(136, -6, '5 cm') + T(166, 32, '4 cm', { a: 'start' }) + T(190, 118, '10 cm', { a: 'start', c: C.rouge }) + L(160, 120, 206, 90, { c: C.rouge, w: 2.6 }));

  const PAVE_COTES = fig('Pavé droit en perspective cavalière : la face avant mesure 5 cm sur 3 cm, chaque fuyante mesure 2 cm sur le dessin. Les trois arêtes qui partent du sommet caché, à l\'arrière, en bas, à gauche, sont en pointillés.',
    prisme([[0, 133], [150, 133], [150, 43], [0, 43]], [42, -42], C.rouge) + T(75, 153, '5 cm') + T(-8, 93, '3 cm', { a: 'end' }) + T(178, 124, '2 cm', { c: C.rouge, a: 'start' }));
  const CYL_COTES = fig('Cylindre de révolution debout, dessiné en perspective cavalière : ses ovales ont 3 cm de large, sa hauteur mesure 5 cm. La moitié arrière de l\'ovale du bas est en pointillés.',
    debout(45, 16, 42, 140) + T(100, 92, '5 cm', { a: 'start' }) + L(3, 16, 87, 16, { c: C.rouge }) + T(100, 21, '3 cm', { c: C.rouge, a: 'start' }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5G6'] || {};
  window.MATHS_COURSES['5G6'] = {
    title: '5G6 : Prismes droits, cylindres de révolution et volumes',
    domain: 'Espace et Géométrie',
    intro: r`Deux gourdes ont la même hauteur. L'une a un fond carré de $7$ cm de côté, l'autre un fond rond de $8$ cm de diamètre. Laquelle contient le plus d'eau ? À l'œil, on ne sait pas.

**La question du chapitre :** comment décrire, dessiner et mesurer un prisme droit ou un cylindre ? Une seule idée suffit pour tous les volumes : aire de la base $\times$ hauteur.`,
    prerequis: [
      { id: '6G5', pour: 'reconnaître les solides : faces, arêtes, sommets' },
      { id: '6M3', pour: 'volume d\'un pavé droit et d\'un cube' },
      { id: '6M1', pour: 'périmètre d\'un cercle' },
      { id: '5G4', pour: 'aire d\'un triangle' },
      { id: '5N4', pour: 'carré d\'un nombre' }
    ],
    objectives: [
      'Reconnaître un prisme droit et un cylindre de révolution, trouver leurs bases et leur hauteur.',
      'Les dessiner en perspective cavalière.',
      'Reconnaître et construire leur patron.',
      'Calculer l\'aire d\'un disque.',
      'Calculer le volume d\'un pavé droit, d\'un prisme droit et d\'un cylindre.',
      'Convertir des unités de volume et de contenance.',
      'Retrouver une hauteur à partir d\'un volume.'
    ],
    keyPoints: [
      {
        title: '1. Le prisme droit',
        content: r`:::definition
Un **prisme droit** est un solide qui a :
• deux **bases** : des polygones superposables et parallèles ;
• des **faces latérales** : des rectangles, un par côté de la base.

Les arêtes qui relient les deux bases ont toutes la même longueur. C'est la **hauteur** du prisme.
:::

Voici le même prisme, debout puis couché. Ses bases sont coloriées.

` + DEUX + r`

:::attention Un prisme peut être couché
La base n'est pas toujours la face posée sur la table. La hauteur est la distance entre les deux bases : elle n'est pas toujours verticale.
:::

:::propriete Compter
Si la base a $n$ côtés, le prisme droit a $n + 2$ faces, $2 \times n$ sommets et $3 \times n$ arêtes.
:::

:::exemple Base à $6$ côtés (hexagone)
• Faces : $6$ rectangles et $2$ bases, donc $8$.
• Sommets : $6$ sur chaque base, donc $12$.
• Arêtes : $6$ sur chaque base et $6$ entre les bases, donc $18$.
:::

Le **pavé droit** est un prisme droit dont la base est un rectangle. Le **cube** est un pavé droit dont toutes les arêtes ont la même longueur.

:::question Une rampe a deux faces en forme de triangle et trois faces rectangulaires. Elle est posée sur un rectangle. Quelle est sa base ?
Un des deux triangles. Les bases sont les deux faces parallèles et superposables reliées par des rectangles. Ici, la rampe est un prisme couché.
:::`
      },
      {
        title: '2. Le cylindre de révolution',
        content: r`:::definition
Un **cylindre de révolution** est le solide obtenu en faisant tourner un rectangle autour d'un de ses côtés.
:::

` + TOURNE + r`

• Ses deux **bases** sont des disques superposables et parallèles, de rayon $R$.
• Sa **surface latérale** est courbe.
• Sa **hauteur** $h$ est la distance entre les centres des deux disques.

:::exemple
On fait tourner un rectangle de $4$ cm sur $9$ cm autour d'un côté de $9$ cm. Le cylindre a pour hauteur $9$ cm et pour **rayon** $4$ cm. Son diamètre est donc $8$ cm.
:::`
      },
      {
        title: '3. Dessiner en perspective cavalière',
        content: r`:::idee
La **perspective cavalière** montre un solide sur une feuille plate, avec des règles simples.
:::

` + PAVE + r`

:::methode Les règles du dessin
• La **face avant** est en **vraie grandeur** : ses longueurs et ses angles sont conservés.
• Les **fuyantes** représentent les arêtes perpendiculaires à la face avant. Elles sont **parallèles**, inclinées, et **réduites** par un même coefficient, souvent $0{,}5$.
• Les arêtes **cachées** sont en **pointillés**.
:::

Deux arêtes parallèles du solide restent parallèles sur le dessin.

:::exemple
Avec un coefficient $0{,}5$, une arête de $7$ cm qui part vers l'arrière est dessinée par une fuyante de $7 \times 0{,}5 = 3{,}5$ cm. Pour retrouver la longueur réelle, on divise : $3{,}5 \div 0{,}5 = 7$ cm.
:::

Pour un cylindre, tout dépend de sa position :

` + CYLINDRES + r`

• **Debout** : les bases sont vues de biais. On dessine deux **ovales**, dont la largeur est le diamètre.
• **Couché**, une base face à nous : le disque avant est en vraie grandeur. Le disque arrière est décalé le long d'une fuyante.

:::question Sur le dessin d'un cube, la face du dessus est-elle un carré ?
Non : c'est un parallélogramme. Dans la réalité, c'est bien un carré. On ne mesure donc ni les fuyantes ni les angles des faces de côté pour connaître le solide.
:::`
      },
      {
        title: '4. Les patrons',
        content: r`:::definition
Un **patron** est une figure plane, en un seul morceau, qui donne le solide quand on la plie.
:::

` + PATRON + r`

:::propriete Patron d'un prisme droit
Il contient les deux bases et les faces latérales. Mises côte à côte, les faces latérales forment un grand rectangle. Un de ses côtés est la **hauteur** du prisme, l'autre est le **périmètre de la base**.
:::

:::exemple
Ici, la hauteur du prisme est $7$ cm. Le grand rectangle a pour longueur $5 + 6 + 5 = 16$ cm, le périmètre du triangle.
:::

On déroule aussi un cylindre :

` + DEROULE + r`

:::propriete Patron d'un cylindre
Il contient deux disques de rayon $R$ et un rectangle. Ce rectangle fait le tour du disque : ses côtés mesurent $h$ et $2 \times \pi \times R$.
:::

:::exemple
Pour $R = 2$ cm, la longueur du rectangle est $2 \times \pi \times 2 = 4\pi$ cm, soit environ $12{,}6$ cm.
:::

L'aire totale d'un solide est l'aire de son patron.

:::question Le rectangle a-t-il pour longueur le diamètre du disque ?
Non. Il doit faire tout le tour du disque, donc un peu plus de trois fois le diamètre.
:::`
      },
      {
        title: '5. L\'aire d\'un disque',
        content: r`:::propriete
L'aire d'un disque de rayon $R$ est :
$$\mathcal{A} = \pi \times R^2 = \pi \times R \times R$$
:::

:::exemple
Pour $R = 7$ cm, $\mathcal{A} = \pi \times 7^2 = 49\pi$ cm². C'est la valeur **exacte**. La calculatrice donne environ $153{,}9$ cm².
:::

**D'où vient cette formule ?** On coupe le disque en parts égales, puis on les range tête-bêche.

` + PARTS + r`

Plus les parts sont fines, plus la figure ressemble à un rectangle. Sa hauteur est $R$. Sa longueur est la moitié du tour du disque, $\pi \times R$. Son aire est donc $\pi \times R \times R$. C'est une explication en images, pas une démonstration complète.

:::question Un disque a un rayon deux fois plus grand qu'un autre. Son aire est-elle deux fois plus grande ?
Non, quatre fois ! Avec $R = 3$, l'aire est $9\pi$. Avec $R = 6$, elle est $36\pi$.
:::`
      },
      {
        title: '6. Le volume : aire de la base fois hauteur',
        content: r`:::idee
Le volume d'un solide est la place qu'il occupe. On compte combien de cubes de $1$ cm d'arête il contient.
:::

` + COUCHES + r`

La base mesure $5$ cm sur $3$ cm : une couche contient $15$ cubes. La hauteur est $4$ cm : il y a $4$ couches. Le volume est $15 \times 4 = 60$ cm³.

:::propriete
Pour un prisme droit et pour un cylindre, si $\mathcal{B}$ est l'**aire de la base** et $h$ la hauteur :
$$\mathcal{V} = \mathcal{B} \times h$$
:::

| Solide | Aire de la base | Volume |
|---|---|---|
| Cube d'arête $c$ | $c \times c$ | $c \times c \times c$ |
| Pavé droit | $L \times \ell$ | $L \times \ell \times h$ |
| Prisme à base triangulaire | aire du triangle | $\mathcal{B} \times h$ |
| Cylindre | $\pi \times R^2$ | $\pi \times R^2 \times h$ |

:::exemple Les gourdes du début
Elles ont la même hauteur. Il reste à comparer leurs bases. Le carré a une aire de $7 \times 7 = 49$ cm². Le disque a un rayon de $4$ cm, donc une aire de $\pi \times 4 \times 4 \approx 50{,}3$ cm². La gourde ronde contient un peu plus d'eau.
:::

:::attention Deux hauteurs à ne pas confondre
Dans un prisme à base triangulaire, la hauteur du **triangle** sert à calculer l'aire de la base. La hauteur du **prisme** sert ensuite à calculer le volume.
:::`
      },
      {
        title: '7. Unités de volume et de contenance',
        content: r`:::idee
La **contenance** (ou capacité) d'un récipient est la quantité de liquide qu'il peut contenir. On la mesure en litres.
:::

` + DM3 + r`

Un cube de $1$ dm d'arête contient $10 \times 10 \times 10 = 1\,000$ cubes de $1$ cm d'arête.

:::propriete
$$\begin{gathered} 1\text{ m}^3 = 1\,000\text{ dm}^3 \\ 1\text{ dm}^3 = 1\,000\text{ cm}^3 \end{gathered}$$
:::

| Volume | Contenance | Pour s'en souvenir |
|---|---|---|
| $1$ m³ | $1\,000$ L | une grande cuve |
| $1$ dm³ | $1$ L | une brique de lait |
| $1$ cm³ | $1$ mL | un petit dé |

On sait aussi que $1$ L $= 100$ cL $= 1\,000$ mL.

:::exemple
• $2{,}5$ m³ $= 2\,500$ dm³ $= 2\,500$ L.
• $640$ cm³ $= 0{,}64$ dm³ $= 0{,}64$ L.
• $75$ cL $= 0{,}75$ L $= 750$ cm³.
:::

:::question $1$ m vaut $10$ dm. Pourquoi $1$ m³ ne vaut-il pas $10$ dm³ ?
Un mètre cube mesure $10$ dm dans **trois** directions. Il contient $10 \times 10 \times 10$ cubes de $1$ dm d'arête, donc $1\,000$ dm³.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Représenter un pavé droit ou un prisme droit en perspective cavalière',
        example: r`Dessiner un pavé droit de longueur $5$ cm, de hauteur $3$ cm et de profondeur $4$ cm. Fuyantes à $45°$ vers la droite, coefficient $0{,}5$.

` + PAVE_COTES,
        steps: [
          r`**Tracer la face avant.** Elle est en vraie grandeur : un rectangle de $5$ cm sur $3$ cm. Pour un prisme, on place une base à l'avant.`,
          r`**Tracer les fuyantes.** Depuis chaque sommet, un segment incliné de $4 \times 0{,}5 = 2$ cm. Les fuyantes sont toutes parallèles.`,
          r`**Relier les extrémités.** On retrouve la forme de la face avant, décalée.`,
          r`**Repérer les arêtes cachées.** Les fuyantes montent vers la droite : le sommet caché est à l'arrière, en bas, à gauche. Ses trois arêtes sont en pointillés.`
        ]
      },
      {
        title: 'Méthode : Représenter un cylindre de révolution en perspective cavalière',
        example: r`Dessiner debout un cylindre de rayon $1{,}5$ cm et de hauteur $5$ cm.

` + CYL_COTES,
        steps: [
          r`**Tracer la base du haut.** Un ovale large comme le diamètre : $2 \times 1{,}5 = 3$ cm.`,
          r`**Tracer la base du bas.** Le même ovale, $5$ cm plus bas.`,
          r`**Relier les bords.** Deux segments verticaux, à gauche et à droite.`,
          r`**Marquer la partie cachée.** La moitié arrière de l'ovale du bas est en pointillés.`
        ]
      },
      {
        title: 'Méthode : Construire le patron d\'un prisme droit',
        example: r`La base est un triangle de côtés $3$ cm, $4$ cm et $6$ cm. La hauteur du prisme est $8$ cm.`,
        steps: [
          r`**Tracer le grand rectangle.** Il mesure $3 + 4 + 6 = 13$ cm sur $8$ cm.`,
          r`**Tracer les plis.** On le partage en trois faces, larges de $3$ cm, $4$ cm et $6$ cm.`,
          r`**Ajouter les bases.** Au-dessus et en dessous de la face de $4$ cm, on construit un triangle au compas. Son côté de $3$ cm est vers la face de $3$ cm.`,
          r`**Contrôler.** Deux segments qui se recollent ont la même longueur.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'aire d\'un disque',
        example: r`Calculer l'aire d'un disque de diamètre $16$ cm : valeur exacte, puis arrondi au dixième.`,
        steps: [
          r`**Trouver le rayon.** $R = 16 \div 2 = 8$ cm.`,
          r`**Écrire la valeur exacte.** $\mathcal{A} = \pi \times 8^2 = 64\pi$ cm². Seul le rayon est au carré.`,
          r`**Arrondir à la fin.** La touche $\pi$ de la calculatrice donne $64\pi \approx 201{,}1$ cm².`,
          r`**Faire le chemin inverse.** Si on connaît l'aire $64\pi$ cm², on cherche le nombre dont le carré est $64$ : le rayon est $8$ cm.`
        ]
      },
      {
        title: 'Méthode : Calculer le volume d\'un prisme droit à base triangulaire',
        example: r`La base est un triangle rectangle. Les côtés de l'angle droit mesurent $7$ cm et $4$ cm. La hauteur du prisme est $9$ cm.`,
        steps: [
          r`**Repérer la base.** C'est l'un des deux triangles, même si le prisme est couché.`,
          r`**Calculer l'aire de la base.** $\mathcal{B} = \dfrac{7 \times 4}{2} = 14$ cm².`,
          r`**Multiplier par la hauteur du prisme.** $\mathcal{V} = 14 \times 9 = 126$ cm³.`,
          r`**Contrôler l'unité.** Des cm² multipliés par des cm donnent des cm³.`
        ]
      },
      {
        title: 'Méthode : Calculer le volume d\'un cylindre',
        example: r`Un cylindre a un diamètre de $12$ cm et une hauteur de $7$ cm. Calculer son volume : valeur exacte, puis arrondi au dixième.`,
        steps: [
          r`**Trouver le rayon.** $R = 12 \div 2 = 6$ cm.`,
          r`**Calculer l'aire de la base.** $\mathcal{B} = \pi \times 6^2 = 36\pi$ cm².`,
          r`**Multiplier par la hauteur.** $\mathcal{V} = 36\pi \times 7 = 252\pi$ cm³.`,
          r`**Arrondir à la fin.** $252\pi \approx 791{,}7$ cm³.`
        ]
      },
      {
        title: 'Méthode : Calculer une contenance en litres',
        example: r`Un bac en forme de pavé droit mesure $80$ cm sur $50$ cm sur $35$ cm. Combien de litres contient-il ? Combien de temps faut-il pour le remplir, à $7$ L par minute ?`,
        steps: [
          r`**Vérifier les unités.** Toutes les longueurs sont en cm. Sinon, on les convertit d'abord.`,
          r`**Calculer le volume.** $80 \times 50 \times 35 = 140\,000$ cm³.`,
          r`**Convertir en litres.** $1$ L $= 1\,000$ cm³, donc $140\,000 \div 1\,000 = 140$ L.`,
          r`**Calculer la durée.** $140 \div 7 = 20$ : il faut $20$ minutes.`
        ]
      },
      {
        title: 'Méthode : Retrouver une hauteur à partir d\'un volume',
        example: r`On verse $0{,}9$ L d'eau dans un vase. Son fond est un rectangle de $12$ cm sur $10$ cm. Jusqu'à quelle hauteur l'eau monte-t-elle ?`,
        steps: [
          r`**Reconnaître le solide.** L'eau forme un pavé droit de base $12$ cm sur $10$ cm.`,
          r`**Convertir le volume.** $0{,}9$ L $= 900$ cm³.`,
          r`**Calculer l'aire de la base.** $12 \times 10 = 120$ cm².`,
          r`**Diviser.** $120 \times h = 900$, donc $h = 900 \div 120 = 7{,}5$ cm.`,
          r`**Vérifier.** $120 \times 7{,}5 = 900$.`
        ]
      },
      {
        title: 'Méthode : Calculer le volume d\'un solide composé',
        example: r`Calculer le volume de ce prisme couché, dont la base a la forme d'un L.

` + EN_L,
        steps: [
          r`**Choisir : ajouter ou enlever.** Ici, on part du grand rectangle et on enlève le coin.`,
          r`**Calculer l'aire de la base.** $8 \times 6 - 5 \times 4 = 48 - 20 = 28$ cm².`,
          r`**Multiplier par la hauteur.** $28 \times 10 = 280$ cm³.`,
          r`**Contrôler.** Le grand pavé a un volume de $48 \times 10 = 480$ cm³ : le résultat est bien plus petit.`
        ]
      }
    ],
    traps: [
      r`La base d'un prisme n'est pas toujours la face posée sur la table. On cherche les deux faces superposables et parallèles.`,
      r`Dans $\pi \times R^2$, on utilise le **rayon**. Si l'énoncé donne le diamètre, on le divise d'abord par $2$.`,
      r`$R^2$ veut dire $R \times R$, et non $2 \times R$ : pour $R = 9$, $R^2 = 81$, et non $18$.`,
      r`$2 \times \pi \times R$ est la **longueur** du cercle, en cm. $\pi \times R^2$ est l'**aire** du disque, en cm².`,
      r`Pour l'aire d'un triangle, on n'oublie pas de diviser par $2$ avant de multiplier par la hauteur du prisme.`,
      r`On ne multiplie pas des mètres par des centimètres : toutes les longueurs doivent avoir la même unité.`,
      r`$1$ m³ vaut $1\,000$ L, et non $100$ L.`
    ],
    recap: [
      r`**Prisme droit** : deux bases superposables et parallèles, des faces latérales rectangulaires.`,
      r`**Cylindre** : deux disques et une surface courbe, qui se déroule en un rectangle de côtés $h$ et $2 \times \pi \times R$.`,
      r`**Perspective cavalière** : face avant en vraie grandeur, fuyantes parallèles et réduites, arêtes cachées en pointillés.`,
      r`**Aire d'un disque** : $\pi \times R^2$.`,
      r`**Volume** d'un prisme droit ou d'un cylindre : aire de la base $\times$ hauteur.`,
      r`Volume d'un **cylindre** : $\pi \times R^2 \times h$.`,
      r`$1\text{ dm}^3 = 1\text{ L}$ ; $1\text{ cm}^3 = 1\text{ mL}$ ; $1\text{ m}^3 = 1\,000\text{ L}$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
