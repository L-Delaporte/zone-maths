/**
 * Cours 6G5 : vision dans l'espace, assemblages de cubes et solides. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, polygone, ligne, cercle, fleche, point } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const COS = 0.866, CACHE = { d: '5 4', w: 1.6 };

  /** Assemblage en perspective : h[rangée][colonne], rangée 0 au fond, colonne 0 à gauche ; u = arête d'un cube ; teinte(c, l, k) = [dessus, face, droite] */
  const P3 = (x, y, u) => (c, l, k) => [x + (c - l) * u * COS, y + (c + l) * u / 2 - k * u];
  const face = (pts, c, f) => polygone(pts, { fond: C.fond, f: 1, w: 1.2 }) + polygone(pts, { fond: c, f, w: 1.2 });
  const cubes = (h, x, y, u, teinte = () => [C.bleu, C.bleu, C.bleu], F = [0.16, 0.38, 0.62]) => {
    const p = P3(x, y, u), haut = (c, l) => (h[l] && h[l][c]) || 0, tout = [];
    h.forEach((li, l) => li.forEach((n, c) => range(n).forEach((k) => tout.push([c, l, k]))));
    return tout.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]).map(([c, l, k]) => {
      const t = teinte(c, l, k);
      return (haut(c, l) === k + 1 ? face([p(c, l, k + 1), p(c + 1, l, k + 1), p(c + 1, l + 1, k + 1), p(c, l + 1, k + 1)], t[0], F[0]) : '')
        + (haut(c, l + 1) <= k ? face([p(c, l + 1, k), p(c + 1, l + 1, k), p(c + 1, l + 1, k + 1), p(c, l + 1, k + 1)], t[1], F[1]) : '')
        + (haut(c + 1, l) <= k ? face([p(c + 1, l, k), p(c + 1, l + 1, k), p(c + 1, l + 1, k + 1), p(c + 1, l, k + 1)], t[2], F[2]) : '');
    }).join('');
  };
  /** Vue en colonnes de carrés, posée sur un trait */
  const vue = (H, x, bas, u, c) => H.map((n, i) => range(n).map((k) => rect(x + i * u, bas - (k + 1) * u, u, u, { fond: c, f: 0.38, w: 1.3 })).join('')).join('') + L(x - 5, bas, x + H.length * u + 5, bas, { w: 1.6 });

  // Les sept solides à reconnaître
  const arc = (x, y, a, e, de, a2, o) => ligne(range(19).map((i) => { const t = de + (a2 - de) * i / 18; return [x + a * Math.cos(t), y + e * Math.sin(t)]; }), o);
  const pi = Math.PI, plan = (pts) => polygone(pts, { fond: C.bleu, f: 0.14 }), cachee = (...pts) => ligne(pts, { d: '4 4', w: 1.3, c: C.gris });
  const boite = (x, y, w, h, d) => plan([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) + plan([[x, y], [x + d, y - d / 2], [x + w + d, y - d / 2], [x + w, y]]) + plan([[x + w, y], [x + w + d, y - d / 2], [x + w + d, y + h - d / 2], [x + w, y + h]])
    + cachee([x, y + h], [x + d, y + h - d / 2], [x + d, y - d / 2]) + cachee([x + d, y + h - d / 2], [x + w + d, y + h - d / 2]);
  const nomme = (x, y, s) => T(x, y, s, { t: 13 });
  const SOLIDES = fig('Sept solides dessinés en perspective, avec leur nom. Le cube : six faces carrées. Le pavé droit : six faces rectangulaires. Le prisme droit : ici, deux triangles superposables reliés par trois rectangles. La pyramide : une base et des triangles qui se rejoignent en un sommet. Le cylindre : deux disques et une surface courbe. Le cône : un disque et une surface courbe qui finit en pointe. La boule : une seule surface courbe.',
    boite(6, 20, 36, 36, 18) + nomme(33, 78, 'cube')
    + boite(82, 26, 52, 30, 18) + nomme(117, 78, 'pavé droit')
    + plan([[170, 56], [214, 56], [192, 20]]) + plan([[192, 20], [218, 8], [240, 44], [214, 56]]) + cachee([170, 56], [196, 44], [240, 44]) + cachee([196, 44], [218, 8]) + nomme(205, 78, 'prisme droit')
    + plan([[290, 4], [262, 56], [308, 56]]) + plan([[290, 4], [308, 56], [326, 42]]) + cachee([262, 56], [280, 42], [326, 42]) + cachee([280, 42], [290, 4]) + nomme(294, 78, 'pyramide')
    + rect(40, 104, 44, 46, { fond: C.bleu, f: 0.14, w: 0 }) + arc(62, 104, 22, 7, 0, 2 * pi) + arc(62, 150, 22, 7, 0, pi) + arc(62, 150, 22, 7, pi, 2 * pi, { d: '4 4', w: 1.3, c: C.gris }) + L(40, 104, 40, 150) + L(84, 104, 84, 150) + nomme(62, 178, 'cylindre')
    + polygone([[142, 150], [166, 96], [190, 150]], { fond: C.bleu, f: 0.14, w: 0 }) + arc(166, 150, 24, 7, 0, pi) + arc(166, 150, 24, 7, pi, 2 * pi, { d: '4 4', w: 1.3, c: C.gris }) + L(142, 150, 166, 96) + L(190, 150, 166, 96) + nomme(166, 178, 'cône')
    + cercle(272, 128, 28, { fond: C.bleu, f: 0.14 }) + arc(272, 128, 28, 8, 0, pi, { w: 1.3 }) + arc(272, 128, 28, 8, pi, 2 * pi, { d: '4 4', w: 1.3, c: C.gris }) + nomme(272, 178, 'boule'));

  // Pavé droit en perspective cavalière : une couleur par direction, trois arêtes cachées
  const S = { A: [0, 100], B: [150, 100], C: [150, 20], D: [0, 20], E: [52, 70], F: [202, 70], G: [202, -10], H: [52, -10] };
  const arete = (n, c) => L(...S[n[0]], ...S[n[1]], Object.assign({ c, w: 2.4 }, n.includes('E') ? CACHE : {}));
  const PAVE = fig('Pavé droit ABCDEFGH en perspective. La face de devant est le rectangle ABCD. Les quatre arêtes [AB], [CD], [EF] et [GH] sont en bleu, les quatre arêtes [AD], [BC], [EH] et [FG] en rouge, les quatre arêtes obliques [AE], [BF], [CG] et [DH] en vert. Les trois arêtes qui partent du sommet caché E sont en pointillés.',
    ['AB', 'CD', 'EF', 'GH'].map((n) => arete(n, C.bleu)).join('') + ['AD', 'BC', 'EH', 'FG'].map((n) => arete(n, C.rouge)).join('') + ['AE', 'BF', 'CG', 'DH'].map((n) => arete(n, C.vert)).join('')
    + [['A', -10, 14], ['B', 6, 18], ['C', -12, 17], ['D', -12, 4], ['E', 12, -7], ['F', 12, 6], ['G', 12, -2], ['H', -4, -8]].map(([n, x, y]) => T(S[n][0] + x, S[n][1] + y, n, { g: 700 })).join('') + point(S.E));

  // Un assemblage, puis ses trois étages séparés
  const H1 = [[3, 2, 2], [2, 1, 0]], TE = [C.bleu, C.vert, C.orange], etage = (k) => H1.map((l) => l.map((n) => (n > k ? 1 : 0)));
  const mono = (c) => () => [c, c, c];
  const ETAGES = fig('À gauche, un assemblage de cubes à trois étages. À droite, ses étages séparés. Étage du bas : 5 cubes, étage du milieu : 4 cubes, étage du haut : 1 cube.',
    cubes(H1, 42, 66, 24, (c, l, k) => [TE[k], TE[k], TE[k]])
    + cubes(etage(0), 166, 72, 15, mono(C.bleu)) + cubes(etage(1), 238, 72, 15, mono(C.vert)) + cubes(etage(2), 302, 72, 15, mono(C.orange))
    + [[172, 'en bas', '5 cubes', 0], [244, 'au milieu', '4 cubes', 1], [302, 'en haut', '1 cube', 2]].map(([x, a, b, k]) => T(x, 132, a, { t: 13 }) + T(x, 150, b, { t: 13, c: TE[k] })).join(''));

  // Un assemblage et ses quatre vues : une couleur par point de vue
  const H2 = [[3, 1, 1], [2, 1, 0]];
  const VUES = fig('En haut, un assemblage de cubes : au fond, des piles de 3, 1 et 1 cubes ; devant, des piles de 2 et 1 cubes, puis une place vide. Quatre flèches indiquent d\'où l\'on regarde. En bas, les quatre vues. De dessus : 3 carrés au fond et 2 devant. De face : des colonnes de 3, 1 et 1 carrés. De gauche : des colonnes de 3 et 2 carrés. De droite : des colonnes de 2 et 3 carrés.',
    cubes(H2, 158, 92, 26, () => [C.bleu, C.orange, C.vert], [0.4, 0.4, 0.4])
    + fleche([172, -14], [172, 4], { c: C.bleu, w: 2.4 }) + T(172, -20, 'de dessus', { c: C.bleu })
    + fleche([88, 176], [112, 160], { c: C.orange, w: 2.4 }) + T(82, 192, 'de face', { c: C.orange })
    + fleche([264, 176], [240, 160], { c: C.vert, w: 2.4 }) + T(270, 192, 'de droite', { c: C.vert })
    + fleche([70, 44], [96, 58], { c: C.violet, w: 2.4 }) + T(56, 38, 'de gauche', { c: C.violet })
    + H2.map((l, i) => l.map((n, c) => (n ? rect(14 + 19 * c, 248 + 19 * i, 19, 19, { fond: C.bleu, f: 0.38, w: 1.3 }) : '')).join('')).join('')
    + vue([3, 1, 1], 112, 286, 19, C.orange) + vue([3, 2], 206, 286, 19, C.violet) + vue([2, 3], 282, 286, 19, C.vert)
    + [[42, 'de dessus', C.bleu], [140, 'de face', C.orange], [225, 'de gauche', C.violet], [301, 'de droite', C.vert]].map(([x, s, c]) => T(x, 308, s, { t: 13, c })).join(''));

  // Pliage d'un patron en croix : pli(angle) donne les six faces dans l'espace
  const PAIRE = [C.bleu, C.orange, C.vert];
  const sur = (O, a, U, b = 0, V = U) => O.map((x, i) => x + a * U[i] + b * V[i]);
  const comb = (a, U, b, V) => U.map((x, i) => a * x + b * V[i]);
  const CROIX = [[1, 1, 0], [0, 1, 1], [2, 1, 1], [3, 1, 0], [1, 0, 2], [1, 2, 2]]; // colonne, ligne, paire de faces opposées
  const pli = (deg, x, y, u) => {
    const c = Math.cos(deg * pi / 180), s = Math.sin(deg * pi / 180), vus = {}, file = [[1, 1, [1, 1, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]]];
    const la = (i, j) => CROIX.find((q) => q[0] === i && q[1] === j);
    while (file.length) {
      const [i, j, O, U, V, N] = file.shift(), k = `${i},${j}`;
      if (vus[k] || !la(i, j)) continue;
      vus[k] = [O, sur(O, 1, U), sur(O, 1, U, 1, V), sur(O, 1, V)];
      const D = comb(c, U, s, N), G = comb(c, U, -s, N), B = comb(c, V, s, N), H = comb(c, V, -s, N);
      file.push([i + 1, j, sur(O, 1, U), D, V, comb(c, N, -s, U)], [i - 1, j, sur(O, -1, G), G, V, comb(c, N, s, U)], [i, j + 1, sur(O, 1, V), U, B, comb(c, N, -s, V)], [i, j - 1, sur(O, -1, H), U, H, comb(c, N, s, V)]);
    }
    const E = ([a, b, z]) => [x + (a - 0.35 * b) * u, y + (0.5 * b - 0.9 * z) * u];
    return CROIX.map(([i, j, p]) => [vus[`${i},${j}`], PAIRE[p]]).sort((a, b) => a[0].reduce((t, q) => t + q[1] + 0.2 * q[2] + 0.1 * q[0], 0) - b[0].reduce((t, q) => t + q[1] + 0.2 * q[2] + 0.1 * q[0], 0)).map(([P, col]) => polygone(P.map(E), { fond: col, f: 0.34, w: 1.6 })).join('');
  };
  const PLIAGE = fig('Le même patron de cube à trois moments. À gauche, il est à plat : une bande de quatre carrés, avec un carré de chaque côté du deuxième. Au milieu, on relève les faces. À droite, le cube est fermé. Deux faces opposées ont la même couleur : le premier et le troisième carré de la bande, le deuxième et le quatrième, et les deux carrés hors de la bande.',
    pli(0, 12, 10, 27) + pli(38, 142, 24, 28) + pli(90, 238, 30, 36)
    + [[52, 'à plat'], [176, 'on plie'], [282, 'fermé']].map(([x, s]) => T(x, 84, s, { t: 13 })).join(''));

  // Les onze patrons du cube : [colonne, ligne, paire de faces opposées]
  const bande = (a, b) => [[0, 1, 0], [1, 1, 1], [2, 1, 0], [3, 1, 1], [a, 0, 2], [b, 2, 2]];
  const ONZE = [bande(0, 0), bande(0, 1), bande(0, 2), bande(0, 3), bande(1, 1), bande(1, 2),
    [[0, 0, 0], [1, 0, 1], [1, 1, 2], [2, 1, 0], [3, 1, 2], [1, 2, 1]], [[0, 0, 0], [1, 0, 1], [1, 1, 2], [2, 1, 0], [3, 1, 2], [2, 2, 1]], [[0, 0, 0], [1, 0, 1], [1, 1, 2], [2, 1, 0], [3, 1, 2], [3, 2, 1]],
    [[0, 0, 0], [1, 0, 1], [1, 1, 2], [2, 1, 0], [2, 2, 1], [3, 2, 2]], [[0, 0, 0], [1, 0, 1], [2, 0, 0], [2, 1, 2], [3, 1, 1], [4, 1, 2]]];
  const PATRONS = fig('Les onze patrons du cube. Six d\'entre eux ont une bande de quatre carrés, avec un carré de chaque côté de la bande. Quatre ont une bande de trois carrés, avec deux carrés accrochés d\'un côté et un de l\'autre, ou une forme d\'escalier. Le dernier est formé de deux bandes de trois carrés décalées. Dans chaque patron, deux carrés de même couleur deviennent deux faces opposées.',
    ONZE.map((n, i) => n.map(([a, b, p]) => rect((i % 4) * 82 + a * 14 + (i === 10 ? -2 : 4), Math.floor(i / 4) * 62 + b * 14, 14, 14, { fond: PAIRE[p], f: 0.4, w: 1.3 })).join('')).join(''));

  // Patron d'un pavé droit de 7 cm sur 4 cm sur 2 cm
  const v = 14, q = (x, y, w, h, k, s) => rect(x * v, y * v, w * v, h * v, { fond: PAIRE[k], f: 0.24, w: 1.6 }) + (s ? T((x + w / 2) * v, (y + h / 2) * v + 5, s, { t: 13 }) : '');
  const PATRON = fig('Patron d\'un pavé droit de 7 cm sur 4 cm sur 2 cm. Une colonne de quatre rectangles : 7 cm sur 4 cm, puis 7 cm sur 2 cm, puis 7 cm sur 4 cm, puis 7 cm sur 2 cm. À gauche et à droite du premier, un rectangle de 2 cm sur 4 cm. Les faces opposées ont la même couleur.',
    q(2, 0, 7, 4, 0, '7 × 4') + q(2, 4, 7, 2, 1, '7 × 2') + q(2, 6, 7, 4, 0, '7 × 4') + q(2, 10, 7, 2, 1, '7 × 2') + q(0, 0, 2, 4, 2, '') + q(9, 0, 2, 4, 2, '')
    + T(5.5 * v, -7, '7 cm', { t: 13 }) + T(-8, 2 * v + 5, '4 cm', { t: 13, a: 'end' }) + T(v - 6, 4 * v + 18, '2 cm', { t: 13 }) + T(10 * v + 6, 4 * v + 18, '2 cm', { t: 13 }));

  // Dessiner un pavé : trois étapes
  const pas = (x, n) => rect(x, 24, 58, 36, { w: 2 }) + (n > 0 ? L(x, 24, x + 24, 10, { c: C.vert }) + L(x + 58, 24, x + 82, 10, { c: C.vert }) + L(x + 58, 60, x + 82, 46, { c: C.vert }) : '')
    + (n > 1 ? L(x + 24, 10, x + 82, 10) + L(x + 82, 10, x + 82, 46) + L(x, 60, x + 24, 46, Object.assign({ c: C.rouge }, CACHE)) + L(x + 24, 46, x + 24, 10, Object.assign({ c: C.rouge }, CACHE)) + L(x + 24, 46, x + 82, 46, Object.assign({ c: C.rouge }, CACHE)) : '');
  const DESSIN = fig('Trois étapes du dessin d\'un pavé droit. D\'abord un rectangle : la face de devant. Puis trois traits obliques parallèles, tracés à partir de trois sommets du rectangle. Enfin les arêtes du fond : deux en trait plein, et trois arêtes cachées en pointillés.', pas(0, 0) + pas(92, 1) + pas(206, 2));

  // Vue de dessus codée et vue de face
  const CODE = [[1, 3, 1], [2, 1, 1]];
  const CODEE = fig('À gauche, une vue de dessus codée. Rangée du fond : 1, 3, 1. Rangée de devant : 2, 1, 1. On regarde depuis le bas. À droite, la vue de face : des colonnes de 2, 3 et 1 carrés.',
    CODE.map((l, i) => l.map((n, c) => rect(28 * c, 22 + 28 * i, 28, 28, { w: 1.5 }) + T(28 * c + 14, 41 + 28 * i, n, { g: 700 })).join('')).join('')
    + T(42, 12, 'vue de dessus', { t: 13 }) + fleche([42, 104], [42, 86], { c: C.orange, w: 2.4 }) + T(42, 122, 'on regarde d\'ici', { t: 13, c: C.orange })
    + vue([2, 3, 1], 160, 86, 22, C.orange) + T(193, 12, 'vue de face', { t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6G5'] || {};
  window.MATHS_COURSES['6G5'] = {
    title: '6G5 : Vision dans l’espace : assemblages de cubes et solides',
    domain: 'Espace et Géométrie',
    intro: r`Une notice de jeu de construction est imprimée à plat. Pourtant, l'objet est en relief, et certaines pièces sont cachées.

**La question du chapitre :** comment comprendre un solide à partir d'un dessin ?`,
    prerequis: [
      { id: '6G1', pour: 'nommer un segment, reconnaître des droites parallèles' },
      { id: '6M2', pour: 'calculer l\'aire d\'un rectangle' },
      { id: '6M3', pour: 'compter les cubes d\'un pavé, couche par couche' }
    ],
    objectives: [
      'Reconnaître et décrire les solides usuels : faces, arêtes, sommets.',
      'Lire et dessiner à main levée un pavé droit en perspective cavalière.',
      'Compter les cubes d\'un assemblage, même cachés.',
      'Associer un assemblage à ses vues : de dessus, de face, de gauche, de droite.',
      'Reconnaître un patron de cube ou de pavé droit.'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître les solides',
        content: r`Deux questions : le solide a-t-il une surface **courbe** ? Combien a-t-il de **bases** ?

` + SOLIDES + r`

| Solide | Ce qui le distingue |
|---|---|
| **prisme droit** | deux bases superposables, reliées par des rectangles |
| **pyramide** | une base, des triangles qui se rejoignent au **sommet** |
| **cylindre** | deux disques et une surface courbe |
| **cône** | un disque et une surface courbe qui finit en pointe |
| **boule** | une seule surface courbe : la **sphère** |

Sans surface courbe, c'est un **polyèdre** : cube, pavé, prisme, pyramide.

:::question Une boîte a deux bouts triangulaires et trois faces rectangulaires. Est-ce une pyramide ?
Non : elle a **deux** bases, c'est un prisme droit.
:::`
      },
      {
        title: '2. Faces, arêtes et sommets',
        content: r`:::definition
Une **face** est une surface plane. Une **arête** est un segment commun à deux faces. Un **sommet** est un point où des arêtes se rejoignent.
:::

:::propriete Pavé droit et cube
Un **pavé droit** a $6$ faces rectangulaires, $12$ arêtes et $8$ sommets. Deux faces opposées sont superposables.
Un **cube** est un pavé droit dont toutes les faces sont des carrés : ses arêtes ont la même longueur.
:::

` + PAVE + r`

Les arêtes d'une même couleur sont parallèles et de même longueur : $3$ directions, $4$ arêtes chacune.

:::exemple Avec $AB = 9$ cm, $BC = 5$ cm et $BF = 4$ cm
• Longueur totale des arêtes : $4 \times 9 + 4 \times 5 + 4 \times 4 = 72$ cm.
• Trajet de $A$ à $G$ par $B$ et $C$ : $9 + 5 + 4 = 18$ cm.
• Ruban en croix, dessous compris : $2 \times 9 + 2 \times 4 + 4 \times 5 = 46$ cm.
:::

:::exemple Un prisme à base triangulaire
Il a $2$ triangles et $3$ rectangles : $5$ faces. Il a $3 + 3 + 3 = 9$ arêtes et $3 + 3 = 6$ sommets.
:::`
      },
      {
        title: '3. La perspective cavalière',
        content: r`:::definition Perspective cavalière
• La face de devant garde sa vraie forme.
• Les arêtes parallèles restent parallèles.
• Celles qui partent vers l'arrière sont obliques et raccourcies.
• Les arêtes cachées sont en **pointillés**.
:::

:::exemple
Sur le pavé de la partie 2, le sommet $E$ est caché. Les $3$ arêtes qui en partent sont en pointillés, les $9$ autres en traits pleins.
:::

:::question Une arête oblique paraît plus courte que les autres. L'est-elle vraiment ?
Pas forcément : sur le dessin, les arêtes obliques sont raccourcies.
:::`
      },
      {
        title: '4. Compter les cubes d\'un assemblage',
        content: r`Sous un cube posé en hauteur, il y a d'autres cubes, parfois cachés.

` + ETAGES + r`

:::methode Deux façons de compter
• **Par étages** : $5 + 4 + 1 = 10$ cubes.
• **Par piles** : $(3 + 2 + 2) + (2 + 1) = 10$ cubes.
:::

Pour un pavé **plein**, on multiplie. Avec $5$ cubes en longueur, $4$ en largeur et $2$ étages : $5 \times 4 \times 2 = 40$ cubes.

:::exemple Des cubes retirés
Dans ce pavé, on retire une file de $5$ cubes et une file de $4$ cubes qui se croisent. Un cube est dans les deux files : on a retiré $5 + 4 - 1 = 8$ cubes. Il en reste $32$.
:::`
      },
      {
        title: '5. Les vues d\'un assemblage',
        content: r`Une **vue** montre l'assemblage sans relief : seulement des carrés.

` + VUES + r`

:::propriete Lire une vue
• **De dessus** : un carré par pile.
• **De face** : la pile la plus haute de chaque colonne.
• **De gauche**, **de droite** : la pile la plus haute de chaque rangée.
:::

:::exemple
La rangée de devant a des piles de $2$ et $1$ cubes. Vue de droite, elle montre $2$ carrés, placés **à gauche** : quand on se met à droite, on a le devant à sa gauche.
:::

Les vues de gauche et de droite sont **symétriques** l'une de l'autre. La vue de dessus ne montre pas la hauteur des piles. Si on l'écrit dans chaque case, la vue est **codée**.`
      },
      {
        title: '6. Les patrons du cube',
        content: r`:::definition Patron
Un **patron** d'un solide est une figure plane qui, une fois pliée, forme le solide : aucune face ne manque, aucune n'est en double.
:::

` + PLIAGE + r`

:::propriete Faces opposées
Dans une bande, deux carrés **séparés par un seul carré** deviennent des faces opposées. Si la bande a quatre carrés, les deux autres carrés sont opposés entre eux.
:::

Il existe $11$ patrons du cube :

` + PATRONS + r`

:::exemple Le dé
Deux faces opposées ont pour somme $7$. En face du $4$, il y a $7 - 4 = 3$.
:::

:::question Une bande de quatre carrés, et deux carrés du **même** côté de la bande : est-ce un patron de cube ?
Non : ces deux carrés se rabattent sur la même face, et la face opposée manque.
:::`
      },
      {
        title: '7. Le patron d\'un pavé droit',
        content: r`Ses $6$ rectangles sont superposables deux à deux.

` + PATRON + r`

:::exemple Aire du patron
$$\begin{aligned} & 2 \times 28 + 2 \times 14 + 2 \times 8 \\ &= 56 + 28 + 16 = 100 \end{aligned}$$
L'aire est $100$ cm².
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Compter les cubes par colonnes',
        example: r`Hauteurs des piles : $4$, $2$, $2$ au fond ; $3$, $1$, $0$ devant. Combien de cubes ?`,
        steps: [
          r`**Lire les piles.** $0$ : la place est vide.`,
          r`**Additionner rangée par rangée.** $(4 + 2 + 2) + (3 + 1) = 12$ cubes.`,
          r`**Contrôler par étages.** De bas en haut : $5 + 4 + 2 + 1 = 12$.`
        ]
      },
      {
        title: 'Méthode : Compléter un assemblage en cube',
        example: r`Un pavé plein a $5$ cubes de long, $3$ de large et $2$ de haut. Combien en ajouter, au minimum, pour obtenir un cube plein ?`,
        steps: [
          r`**Choisir le grand cube.** La plus grande dimension est $5$ : il a $5$ cubes par arête.`,
          r`**Compter ses petits cubes.** $5 \times 5 \times 5 = 125$.`,
          r`**Retirer ceux qui sont déjà là.** Le pavé en a $5 \times 3 \times 2 = 30$. Il en manque $125 - 30 = 95$.`
        ]
      },
      {
        title: 'Méthode : Trouver les vues de face, de gauche et de droite',
        example: r`Voici une vue de dessus codée et la vue de face. Comment trouver les vues de face et de côté ?` + CODEE,
        steps: [
          r`**De face : regarder les colonnes.** Les plus hautes piles : $2$, $3$ et $1$. On voit $2 + 3 + 1 = 6$ carrés.`,
          r`**De côté : regarder les rangées.** Les plus hautes piles : $3$ au fond, $2$ devant.`,
          r`**Se placer à gauche.** On a le fond à sa gauche : des colonnes de $3$, puis $2$ carrés.`,
          r`**Se placer à droite.** C'est l'inverse : $2$, puis $3$ carrés.`
        ]
      },
      {
        title: 'Méthode : Trouver le plus grand nombre de cubes avec deux vues',
        example: r`De dessus : un rectangle plein, $3$ colonnes et $2$ rangées. De face : $1$, $3$ et $2$ carrés. De droite : $2$ carrés devant, $3$ au fond. Combien de cubes au plus ?`,
        steps: [
          r`**Faire un tableau.** Une case par pile, les hauteurs des vues au bord.

| | $1$ | $3$ | $2$ |
|---|---|---|---|
| fond : $3$ | $1$ | $3$ | $2$ |
| devant : $2$ | $1$ | $2$ | $2$ |`,
          r`**Remplir chaque case.** Une pile ne dépasse aucune des deux hauteurs : on écrit **la plus petite**.`,
          r`**Additionner.** $(1 + 3 + 2) + (1 + 2 + 2) = 11$ cubes au plus.`,
          r`**Chercher ce qui est caché.** De face, seule la pile la plus haute de chaque colonne compte. Les autres peuvent descendre à $1$ cube.`
        ]
      },
      {
        title: 'Méthode : Dessiner un pavé droit en perspective cavalière',
        example: r`Dessiner à main levée un pavé droit vu un peu d'en haut et par la droite.` + DESSIN,
        steps: [
          r`**Dessiner la face de devant.** C'est un rectangle.`,
          r`**Tracer trois traits obliques.** Parallèles et de même longueur, ils partent des deux sommets du haut et de celui en bas à droite.`,
          r`**Relier leurs extrémités.** On obtient les autres faces visibles.`,
          r`**Ajouter les $3$ arêtes cachées.** Elles partent du sommet caché, en pointillés. On contrôle : $9 + 3 = 12$.`
        ]
      },
      {
        title: 'Méthode : Compter les faces peintes ou visibles',
        example: r`On peint l'extérieur d'un pavé plein de $5$ cubes sur $5$ sur $3$. Combien de petits cubes ont $3$, $2$, $1$ ou $0$ faces peintes ?`,
        steps: [
          r`**Compter aux sommets.** $3$ faces peintes : $8$ cubes.`,
          r`**Compter sur les arêtes, sans les coins.** $2$ faces peintes : $4 \times (3 + 3 + 1) = 28$ cubes.`,
          r`**Compter sur les faces, sans leur bord.** $1$ face peinte : $2 \times (3 \times 3) + 4 \times (3 \times 1) = 30$ cubes.`,
          r`**Compter à l'intérieur.** Sans la couche extérieure : $3 \times 3 \times 1 = 9$.`,
          r`**Contrôler.** $8 + 28 + 30 + 9 = 75$ et $5 \times 5 \times 3 = 75$. Une tour de $20$ cubes montre $4 \times 20 + 1 = 81$ faces : $4$ par cube, $1$ en haut.`
        ]
      }
    ],
    traps: [
      r`Ne compter que les cubes visibles : un cube en hauteur repose sur un autre.`,
      r`Croire que six carrés font toujours un patron de cube : avec cinq carrés alignés ou un bloc de $2$ sur $2$, deux faces se recouvrent.`,
      r`Additionner les piles d'une colonne pour la vue de face : la plus haute cache les autres.`
    ],
    recap: [
      r`Cube et pavé droit : $6$ faces, $12$ arêtes, $8$ sommets.`,
      r`Prisme droit : **deux** bases. Pyramide : **une** base.`,
      r`Perspective cavalière : arêtes parallèles conservées, arêtes cachées en pointillés.`,
      r`On compte les cubes par étages ou par piles, **cubes cachés compris**.`,
      r`Vue de face : la pile la plus haute de chaque colonne. Vues de gauche et de droite : symétriques.`,
      r`Il existe $11$ patrons du cube.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
