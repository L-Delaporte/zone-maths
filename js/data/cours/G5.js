/**
 * Cours G5 (3e) : solides et volumes, sections planes, réductions, troncs, patrons, vues, repérage dans un pavé droit. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures : le solide en bleu, la section en rouge, les hauteurs et les distances en vert, ce qui est caché en gris pointillé.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, L, T, rect, cercle, ellipse, point, fleche, droit } = window.MathsGenerators.atelierFigures;
  const CACHE = { c: C.gris, w: 1.5, d: '5 4' }, GUIDE = { c: C.gris, w: 1, d: '3 4' }, COUPE = { fond: C.rouge, f: 0.34, c: C.rouge, w: 2.2 }, PLAT = { fond: C.bleu, f: 0.12, w: 2 }, VERT = { c: C.vert, w: 1.8 };
  const EN = (c, o) => Object.assign({ c, g: 700, t: 13 }, o), rouge = EN(C.rouge), vert = EN(C.vert), TITRE = { t: 13, g: 700 }, N = { g: 700, h: 1 };
  const plein = (f) => ({ fond: C.bleu, f, w: 0 }), trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  /** Perspective cavalière, u pixels par unité : x vers la droite, y vers le haut, z vers le fond ; (X, Y) : image de l'origine */
  const espace = (X, Y, u) => (x, y, z) => [X + u * (x + 0.44 * z), Y - u * (y + 0.3 * z)];
  /** Arc d'ellipse de centre (x, y), de l'angle d à l'angle f en degrés : 0 à droite, 90 en bas */
  const arc = (x, y, a, b, d, f) => Array.from({ length: 17 }, (_, i) => { const t = (d + (f - d) * i / 16) * Math.PI / 180; return [x + a * Math.cos(t), y + b * Math.sin(t)]; });
  /** Pavé droit : a de large, c de haut, b de profondeur ; section : ses sommets */
  const pave = (P, a, c, b, section) => {
    const S = (...t) => t.map((s) => P(...s));
    return polygone(S([0, 0, 0], [a, 0, 0], [a, c, 0], [0, c, 0]), plein(0.1)) + polygone(S([a, 0, 0], [a, 0, b], [a, c, b], [a, c, 0]), plein(0.22)) + polygone(S([0, c, 0], [a, c, 0], [a, c, b], [0, c, b]), plein(0.05))
      + ligne(S([0, 0, 0], [0, 0, b], [a, 0, b]), CACHE) + ligne(S([0, 0, b], [0, c, b]), CACHE) + (section ? polygone(S(...section), COUPE) : '')
      + ligne(S([0, 0, 0], [a, 0, 0], [a, 0, b], [a, c, b], [0, c, b], [0, c, 0], [0, 0, 0])) + ligne(S([0, c, 0], [a, c, 0], [a, 0, 0])) + ligne(S([a, c, 0], [a, c, b]));
  };
  /** Cylindre, cône : centre de la base (x, y), rayon a, hauteur h ; dedans : ce qui se voit à travers */
  const cylindre = (x, y, a, h, dedans = '', e = a * 0.3) => polygone([...arc(x, y, a, e, 0, 180), ...arc(x, y - h, a, e, 180, 360)], plein(0.12)) + ligne(arc(x, y, a, e, 180, 360), CACHE) + dedans
    + ligne(arc(x, y, a, e, 0, 180)) + ellipse(x, y - h, a, e, { fond: C.bleu, f: 0.12 }) + L(x - a, y, x - a, y - h) + L(x + a, y, x + a, y - h);
  const cone = (x, y, a, h, dedans = '', e = a * 0.28) => {
    const s = Math.asin(e / h) * 180 / Math.PI, avant = arc(x, y, a, e, -s, 180 + s), S = [x, y - h];
    return polygone([S, ...avant], plein(0.12)) + ligne(arc(x, y, a, e, 180 + s, 360 - s), CACHE) + dedans + ligne([S, ...avant, S]);
  };
  const pyramide = (P, a, b, h, dedans = '') => {
    const [A, Q, K, D, S] = [P(0, 0, 0), P(a, 0, 0), P(a, 0, b), P(0, 0, b), P(a / 2, h, b / 2)];
    return polygone([S, A, Q], plein(0.1)) + polygone([S, Q, K], plein(0.22)) + ligne([A, D, K], CACHE) + trait(S, D, CACHE) + dedans + ligne([A, Q, K, S, A]) + trait(S, Q);
  };
  /** Cote verticale verte de y1 à y2, avec son texte à gauche (cote < 0) ou à droite */
  const hauteur = (x, y1, y2, s, cote) => L(x, y1, x, y2, VERT) + L(x - 4, y1, x + 4, y1, VERT) + L(x - 4, y2, x + 4, y2, VERT) + T(x + 8 * cote, (y1 + y2) / 2 + 5, s, EN(C.vert, { a: cote < 0 ? 'end' : 'start' }));

  const SOLIDES = (() => {
    const P = espace(2, 76, 11), Q = espace(131, 76, 11), W = espace(0, 182, 11), base = [[0, 0], [4.6, 0], [3.6, 3.8]], bas = base.map(([x, z]) => Q(x, 0, z)), haut = base.map(([x, z]) => Q(x, 4.6, z));
    const prisme = polygone([bas[0], bas[1], haut[1], haut[0]], plein(0.1)) + polygone([bas[1], bas[2], haut[2], haut[1]], plein(0.22)) + trait(bas[0], bas[2], CACHE) + polygone(haut, { fond: C.bleu, f: 0.05 }) + ligne([haut[0], bas[0], bas[1], bas[2], haut[2]]) + trait(bas[1], haut[1]);
    const [S, O] = [W(3, 5, 2.5), W(3, 0, 2.5)], h = (x, y) => T(x, y, 'h', EN(C.vert, { h: 1 }));
    return fig('Six solides en perspective. Un pavé droit de longueur L, de profondeur l et de hauteur h. Un prisme droit posé sur sa base triangulaire, de hauteur h. Un cylindre de rayon r et de hauteur h. Une pyramide à base rectangulaire et un cône de rayon r : leur hauteur h va de la pointe au centre de la base. Une boule de rayon r.',
      pave(P, 6, 4, 4) + T(35, 91, 'L', TITRE) + T(85, 80, 'l', TITRE) + h(-8, 58) + prisme + h(121, 56)
      + cylindre(275, 72, 27, 48, '', 10) + L(275, 24, 302, 24, { w: 1.6 }) + T(287, 22, 'r', TITRE) + h(312, 53)
      + pyramide(W, 6, 5, 5, trait(S, O, { c: C.vert, w: 1.6, d: '5 4' })) + h(O[0] - 7, 160) + cone(160, 178, 28, 56, L(160, 122, 160, 178, { c: C.vert, w: 1.6, d: '5 4' }) + L(160, 178, 188, 178, { w: 1.6 })) + h(153, 162) + T(174, 174, 'r', { t: 13, g: 700, h: 1 })
      + cercle(275, 152, 29, { fond: C.bleu, f: 0.14 }) + ellipse(275, 152, 29, 8, { c: C.gris, w: 1.4, d: '5 4' }) + L(275, 152, 304, 152, { w: 1.6 }) + point([275, 152]) + T(290, 147, 'r', { t: 13, g: 700, h: 1 })
      + ['Pavé droit', 'Prisme droit', 'Cylindre', 'Pyramide', 'Cône', 'Boule'].map((s, i) => T(45 + 115 * (i % 3), i < 3 ? 109 : 208, s, TITRE)).join(''));
  })();

  const PAVE = (() => {
    const P = espace(0, 102, 17), Q = espace(180, 102, 17), I = Q(1.4, 4, 0), J = Q(5, 0, 0);
    return fig('En haut, deux pavés droits de 7 cm de large, 4 cm de haut et 3 cm de profondeur, avec leur section en rouge. À gauche, le plan est parallèle à la face de droite. À droite, le plan est parallèle à une arête de 3 cm : il coupe la face avant suivant le segment [IJ], qui descend en biais. En bas, les deux sections sans déformation : à gauche un rectangle de 3 cm sur 4 cm, à droite un rectangle dont les côtés sont 3 cm et IJ.',
      pave(P, 7, 4, 3, [[4.4, 0, 0], [4.4, 4, 0], [4.4, 4, 3], [4.4, 0, 3]]) + pave(Q, 7, 4, 3, [[1.4, 4, 0], [5, 0, 0], [5, 0, 3], [1.4, 4, 3]])
      + T(70, 4, 'parallèle à une face', TITRE) + T(250, 4, 'parallèle à une arête', TITRE) + T(59, 118, '7 cm', TITRE) + T(-7, 73, '4 cm', EN(C.encre, { a: 'end' })) + T(134, 104, '3 cm', EN(C.encre, { a: 'start' }))
      + point(I, C.rouge) + point(J, C.rouge) + T(I[0] - 9, I[1] + 17, 'I', rouge) + T(J[0], J[1] + 17, 'J', rouge)
      + T(160, 146, 'Les sections, sans déformation :', { t: 13, g: 600, c: C.gris }) + rect(44, 160, 51, 68, COUPE) + droit([44, 228], [95, 228], [44, 160]) + T(69, 245, '3 cm', rouge) + T(37, 199, '4 cm', EN(C.rouge, { a: 'end' }))
      + rect(212, 168, 91.5, 51, COUPE) + droit([212, 219], [303, 219], [212, 168]) + T(258, 236, 'IJ', rouge) + T(205, 198, '3 cm', EN(C.rouge, { a: 'end' })));
  })();

  const CYLINDRES = (() => {
    const X = [50, 160, 270], a = 34, h = 76, y = 134, ct = Math.cos(0.6), st = Math.sin(0.6), axe = (x) => L(x, y + 4, x, y - h - 4, { c: C.gris, w: 1.4, d: '8 3 2 3' });
    const long = (x, d) => { const w = Math.sqrt(1 - d * d) * a, c = [-d * a * st, d * a * ct], p = [-1, 1].map((s) => [x + c[0] + s * w * ct, y + 0.3 * (c[1] + s * w * st)]); return polygone([p[0], p[1], [p[1][0], p[1][1] - h], [p[0][0], p[0][1] - h]], COUPE); };
    return fig('En haut, trois cylindres de même rayon r et de même hauteur h, avec leur axe et leur section en rouge. Premier cylindre : plan perpendiculaire à l\'axe. Deuxième : plan qui contient l\'axe. Troisième : plan parallèle à l\'axe, mais qui passe à côté. En bas, les sections sans déformation : un disque de rayon r ; un rectangle de largeur 2r et de hauteur h ; un rectangle de même hauteur h, mais de largeur inférieure à 2r.',
      cylindre(X[0], y, a, h, axe(X[0]) + ellipse(X[0], y - h / 2, a, a * 0.3, COUPE)) + cylindre(X[1], y, a, h, axe(X[1]) + long(X[1], 0)) + cylindre(X[2], y, a, h, axe(X[2]) + long(X[2], 0.6))
      + [['perpendiculaire', 'à l\'axe'], ['contenant', 'l\'axe'], ['parallèle,', 'à côté de l\'axe']].map((t, i) => t.map((s, j) => T(X[i], 14 + 16 * j, s, TITRE)).join('')).join('')
      + cercle(X[0], 216, a, COUPE) + L(X[0], 216, X[0] + a, 216, { w: 1.6 }) + point([X[0], 216]) + T(X[0] + 17, 211, 'r', TITRE)
      + rect(X[1] - a, 174, 2 * a, h, COUPE) + T(X[1], 266, '2r', rouge) + T(X[1] - a - 6, 217, 'h', EN(C.rouge, { a: 'end' })) + rect(X[2] - 0.8 * a, 174, 1.6 * a, h, COUPE) + T(X[2], 266, '< 2r', rouge) + T(X[2] - 0.8 * a - 6, 217, 'h', EN(C.rouge, { a: 'end' })));
  })();

  const PYRAMIDE = (() => {
    const u = 9, k = 0.7, P = espace(56, 118, u), S = P(5, 9, 5), O = P(5, 0, 5), vers = (M) => [S[0] + k * (M[0] - S[0]), S[1] + k * (M[1] - S[1])], base = [P(0, 0, 0), P(10, 0, 0), P(10, 0, 10), P(0, 0, 10)], sec = base.map(vers), Op = vers(O), x0 = 252;
    return fig('À gauche, une pyramide de sommet S, dont la base est un carré de 10 cm de côté. O est le centre de la base et A l\'un de ses sommets. La hauteur SO mesure 9 cm. Un plan parallèle à la base la coupe à 6,3 cm de S : la section est un carré rouge, de centre O\', et A\' est sur l\'arête [SA]. À droite, la base et la section sans déformation : un carré de 10 cm de côté, et dedans un carré rouge de 7 cm de côté.',
      L(S[0], S[1], 46, S[1], GUIDE) + L(Op[0], Op[1], 46, Op[1], GUIDE) + L(S[0], S[1], 192, S[1], GUIDE) + L(O[0], O[1], 192, O[1], GUIDE)
      + pyramide(P, 10, 10, 9, trait(O, base[0], CACHE) + trait(S, O, { c: C.vert, w: 1.6, d: '5 4' }) + polygone(sec, COUPE) + trait(Op, sec[0], { c: C.rouge, w: 1.6 })) + hauteur(46, S[1], Op[1], '6,3 cm', -1) + hauteur(192, S[1], O[1], '9 cm', 1)
      + point(O) + point(Op, C.rouge) + T(S[0], S[1] - 8, 'S', N) + T(O[0] + 10, O[1] + 9, 'O', N) + T(Op[0] + 11, Op[1] - 3, 'O\'', N) + T(base[0][0] - 9, base[0][1] + 6, 'A', N) + T(sec[0][0] - 12, sec[0][1] + 2, 'A\'', EN(C.rouge, { h: 1, t: 14 }))
      + rect(x0, 28, 90, 90, PLAT) + rect(x0 + 13.5, 41.5, 63, 63, COUPE) + T(x0 + 45, 134, '10 cm', TITRE) + T(x0 + 45, 98, '7 cm', TITRE));
  })();

  const CONES = (() => {
    const [x1, x2, y, a, h, k] = [62, 250, 118, 40, 92, 0.6], ct = Math.cos(0.45) * a, st = Math.sin(0.45) * a * 0.28;
    return fig('En haut, deux cônes de révolution identiques avec leur section en rouge. À gauche, le plan est parallèle à la base. À droite, le plan contient l\'axe du cône. En bas, les sections sans déformation : à gauche un disque rouge, plus petit que le disque de base dessiné autour ; à droite un triangle isocèle rouge, dont la base est un diamètre et dont la hauteur est celle du cône.',
      cone(x1, y, a, h, ellipse(x1, y - h * (1 - k), k * a, k * a * 0.28, COUPE)) + cone(x2, y, a, h, polygone([[x2, y - h], [x2 + ct, y + st], [x2 - ct, y - st]], COUPE))
      + T(x1, 12, 'parallèle à la base', TITRE) + T(x2, 12, 'contenant l\'axe', TITRE)
      + cercle(x1, 188, a, PLAT) + cercle(x1, 188, k * a, COUPE) + polygone([[x2, 144], [x2 + a, 144 + h], [x2 - a, 144 + h]], COUPE));
  })();

  const PATRONS = (() => {
    const [a, h, g, b] = [17, 56, 88, 26], w = 2 * Math.PI * a, x = 24, S = [250, 12], t = 180 * b / g, bord = arc(S[0], S[1], g, g, 90 - t, 90 + t), BORD = { c: C.rouge, w: 3 }, DISQUE = { fond: C.bleu, f: 0.12, c: C.rouge, w: 3 }, m = x + w / 2;
    return fig('À gauche, le patron d\'un cylindre : un rectangle de hauteur h et de longueur 2πr, avec un disque de rayon r au-dessus et un autre au-dessous. À droite, le patron d\'un cône : un secteur de disque de rayon g, dont l\'arc mesure 2πr, et un disque de rayon r qui touche cet arc. En rouge, les bords qui se collent : les longs côtés du rectangle et les cercles, l\'arc du secteur et le cercle.',
      rect(x, 40, w, h, { fond: C.bleu, f: 0.12 }) + L(x, 40, x + w, 40, BORD) + L(x, 40 + h, x + w, 40 + h, BORD) + cercle(m, 40 - a, a, DISQUE) + cercle(m, 40 + h + a, a, DISQUE) + L(m, 40 - a, m + a, 40 - a) + T(m + a + 8, 40 - a + 5, 'r', TITRE) + T(x - 9, 40 + h / 2 + 5, 'h', TITRE) + T(m, 58, '2πr', rouge)
      + polygone([S, ...bord], { fond: C.bleu, f: 0.12 }) + ligne(bord, BORD) + cercle(S[0], S[1] + g + b, b, DISQUE) + L(S[0], S[1] + g + b, S[0] + b, S[1] + g + b) + T(S[0] + b + 8, S[1] + g + b + 5, 'r', TITRE) + T(S[0], S[1] + g - 9, '2πr', rouge) + T(S[0] - 47, S[1] + 26, 'g', TITRE)
      + T(m, 172, 'Cylindre', TITRE) + T(S[0], 172, 'Cône', TITRE));
  })();

  const VUES = (() => {
    const X = [40, 122, 204, 286], a = 26, h = 50, P = espace(X[2] - 34, 62, 8.6), y = 108, z = 214;
    return fig('Quatre solides posés sur une table, avec leur vue de face et leur vue de dessus. Cylindre : de face un rectangle, de dessus un disque. Cône : de face un triangle isocèle, de dessus un disque avec son centre. Pyramide à base carrée : de face un triangle isocèle, de dessus un carré avec ses deux diagonales. Boule : un disque de face et de dessus.',
      cylindre(X[0], 60, 19, h - 2) + cone(X[1], 60, a, h) + pyramide(P, 5.6, 5.6, 5.4) + cercle(X[3], 38, a, { fond: C.bleu, f: 0.14 }) + ellipse(X[3], 38, a, 7, { c: C.gris, w: 1.4, d: '5 4' })
      + T(163, 94, 'De face', TITRE) + rect(X[0] - 19, y, 38, h, PLAT) + polygone([[X[1], y], [X[1] + a, y + h], [X[1] - a, y + h]], PLAT) + polygone([[X[2], y], [X[2] + a, y + h], [X[2] - a, y + h]], PLAT) + cercle(X[3], y + 26, a, PLAT)
      + T(163, 184, 'De dessus', TITRE) + cercle(X[0], z + 10, 19, PLAT) + cercle(X[1], z + 10, a, PLAT) + point([X[1], z + 10]) + rect(X[2] - a, z - 16, 2 * a, 2 * a, PLAT) + L(X[2] - a, z - 16, X[2] + a, z + 36) + L(X[2] + a, z - 16, X[2] - a, z + 36) + cercle(X[3], z + 10, a, PLAT));
  })();

  const REPERE = (() => {
    const P = espace(30, 112, 19), S = { A: [0, 0, 0], B: [9, 0, 0], C: [9, 0, 5], D: [0, 0, 5], E: [0, 4, 0], F: [9, 4, 0], G: [9, 4, 5], H: [0, 4, 5] }, Q = (n) => P(...S[n]), ecart = { A: [-10, 12], B: [4, 18], C: [12, 8], D: [-10, -5], E: [-11, 0], F: [-9, 16], G: [12, -4], H: [-4, -9] };
    const chemin = (A, B, c, s, dx, dy, a) => trait(Q(A), Q(B), { c, w: 4 }) + T((Q(A)[0] + Q(B)[0]) / 2 + dx, (Q(A)[1] + Q(B)[1]) / 2 + dy, s, EN(c, { a }));
    return fig('Pavé droit ABCDEFGH en perspective, ABCD en bas, E au-dessus de A. L\'axe des abscisses part de A vers B, l\'axe des ordonnées part de A vers D, l\'axe des altitudes part de A vers E. AB = 9, AD = 5 et AE = 4. Un trajet en gras mène de A à G : 9 de A à B, puis 5 de B à C, puis 4 de C à G.',
      pave(P, 9, 4, 5) + fleche(P(0, 0, 0), P(10.2, 0, 0), { c: C.bleu, w: 1.6 }) + fleche(P(0, 0, 0), P(0, 0, 7.6), { c: C.vert, w: 1.6 }) + fleche(P(0, 0, 0), P(0, 6.6, 0), { c: C.rouge, w: 1.6 })
      + chemin('A', 'B', C.bleu, '9', 0, 18, 'middle') + chemin('B', 'C', C.vert, '5', 11, 7, 'start') + chemin('C', 'G', C.rouge, '4', 9, 5, 'start')
      + T(236, 134, 'abscisse', EN(C.bleu, { a: 'start' })) + T(P(0, 0, 7.6)[0] + 4, P(0, 0, 7.6)[1] - 5, 'ordonnée', EN(C.vert, { a: 'start', h: 1 })) + T(30, -20, 'altitude', EN(C.rouge))
      + Object.keys(S).map((n) => T(Q(n)[0] + ecart[n][0], Q(n)[1] + ecart[n][1], n, N)).join(''));
  })();

  // ------------------------------------------------------------------ figures des méthodes
  const POUTRE = (() => {
    const P = espace(0, 112, 4.4), I = P(12, 21, 0), J = P(32, 0, 0), K = P(12, 0, 0);
    return fig('Une poutre en forme de pavé droit, haute de 21 cm et large de 12 cm. Le plan de coupe est parallèle à l\'arête de 12 cm. Sur la face avant, le trait de scie va de I, en haut, à J, en bas. K est au pied de la verticale de I : IK = 21 cm et KJ = 20 cm, avec un angle droit en K.',
      pave(P, 48, 21, 12, [[12, 21, 0], [32, 0, 0], [32, 0, 12], [12, 21, 12]]) + trait(I, K, Object.assign({ d: '5 4' }, VERT)) + trait(K, J, { c: C.vert, w: 3 }) + droit(K, I, J, { c: C.vert })
      + [I, J, K].map((X) => point(X, C.rouge)).join('') + T(I[0] - 10, I[1] + 17, 'I', rouge) + T(J[0], J[1] + 17, 'J', rouge) + T(K[0], K[1] + 17, 'K', rouge) + T((K[0] + J[0]) / 2, K[1] + 17, '20 cm', vert) + T(K[0] - 6, 70, '21 cm', EN(C.vert, { a: 'end', h: 1 })) + T(229, 112, '12 cm', EN(C.encre, { a: 'start' })));
  })();
  const PLANCHE = fig('La section de la poutre, sans déformation : un rectangle de 29 cm sur 12 cm.', rect(0, 0, 145, 60, COUPE) + droit([0, 60], [145, 60], [0, 0]) + T(72, 78, '29 cm', rouge) + T(152, 35, '12 cm', EN(C.rouge, { a: 'start' })));

  const DESSUS = (() => {
    const O = [80, 80], u = 11.5, H = [80, 80 + 2.5 * u], M = [80 - 6 * u, H[1]], K = [80 + 6 * u, H[1]];
    return fig('Le cylindre vu de dessus : un disque de centre O et de rayon 6,5 cm. Le plan de coupe est vu par la tranche : c\'est le segment rouge [MN], dont les extrémités sont sur le cercle. H est le milieu de [MN]. OH = 2,5 cm, OM = 6,5 cm, et l\'angle en H est droit.',
      cercle(80, 80, 6.5 * u, PLAT) + trait(M, K, { c: C.rouge, w: 3 }) + trait(O, H, VERT) + trait(O, M) + droit(H, O, M) + point(O) + point(M, C.rouge) + point(K, C.rouge) + point(H, C.rouge)
      + T(O[0] + 4, O[1] - 9, 'O', N) + T(M[0] - 10, M[1] + 9, 'M', rouge) + T(K[0] + 10, K[1] + 9, 'N', rouge) + T(H[0], H[1] + 18, 'H', rouge) + T(H[0] + 7, 101, '2,5 cm', EN(C.vert, { a: 'start', h: 1 })) + T(40, 84, '6,5 cm', EN(C.encre, { h: 1 })));
  })();

  const SEAU = (() => {
    const [x, y, a, u] = [66, 22, 42, 2.8], h = 60 * u, S = [x, y + h], k = 0.6, y2 = S[1] - 36 * u, e = a * 0.24, seau = [...arc(x, y, a, e, 180, 360), ...arc(x, y2, k * a, k * e, 0, 180)];
    return fig('Un cône de sommet S, pointe en bas. Son ouverture, en haut, est un disque de rayon 15 cm. Le seau est la partie du haut, en bleu. La partie du bas, en pointillés, est le petit cône qui manque. Le fond du seau, en rouge, est à 36 cm de S. La hauteur du cône entier est 60 cm.',
      polygone(seau, plein(0.16)) + trait([x - k * a, y2], S, CACHE) + trait([x + k * a, y2], S, CACHE) + ellipse(x, y2, k * a, k * e, COUPE) + L(x - a, y, x - k * a, y2) + L(x + a, y, x + k * a, y2) + ellipse(x, y, a, e, { fond: C.bleu, f: 0.1 })
      + L(x, y, x + a, y, VERT) + point([x, y]) + T(x + 21, y - 4, '15 cm', EN(C.vert, { h: 1 })) + L(x + a, y, 178, y, GUIDE) + L(x + k * a, y2, 122, y2, GUIDE) + L(x, S[1], 178, S[1], GUIDE) + hauteur(122, y2, S[1], '36 cm', 1) + hauteur(178, y, S[1], '60 cm', 1) + point(S) + T(x - 12, S[1] + 5, 'S', N));
  })();

  const YOURTE = fig('Une yourte : un cylindre de rayon 3 m et de hauteur 1,5 m, surmonté d\'un cône de même base et de hauteur 1 m.',
    cylindre(80, 74, 66, 33, '', 10) + cone(80, 41, 66, 22, L(80, 41, 146, 41, VERT), 10) + T(108, 37, '3 m', EN(C.vert, { h: 1 })) + L(80, 19, 160, 19, GUIDE) + L(146, 41, 160, 41, GUIDE) + L(146, 74, 160, 74, GUIDE) + hauteur(162, 19, 41, '1 m', 1) + hauteur(162, 41, 74, '1,5 m', 1));
  const FACE = fig('Vue de face de la yourte : un rectangle de 6 m sur 1,5 m, surmonté d\'un triangle isocèle de base 6 m et de hauteur 1 m.',
    rect(0, 22, 132, 33, PLAT) + polygone([[66, 0], [132, 22], [0, 22]], PLAT) + T(66, 72, '6 m', TITRE) + L(66, 0, 142, 0, GUIDE) + hauteur(144, 0, 22, '1 m', 1) + hauteur(144, 22, 55, '1,5 m', 1));

  const CHAPEAU = fig('Un chapeau en forme de cône : le rayon de l\'ouverture mesure 7 cm, la hauteur 24 cm, et g est la longueur qui joint la pointe au bord.',
    cone(40, 112, 30, 103, L(40, 9, 40, 112, { c: C.vert, w: 1.6, d: '5 4' }) + L(40, 112, 70, 112, VERT)) + droit([40, 112], [70, 112], [40, 9], { c: C.vert }) + T(35, 80, '24 cm', EN(C.vert, { a: 'end', h: 1 })) + T(76, 118, '7 cm', EN(C.vert, { a: 'start' })) + T(66, 62, 'g', TITRE));
  const SECTEUR = (() => {
    const S = [96, 0], g = 96, bord = arc(S[0], S[1], g, g, 39.6, 140.4);
    return fig('Le patron du chapeau : un secteur de disque de rayon 25 cm et d\'angle 100,8°. L\'arc, en rouge, mesure environ 44 cm.', polygone([S, ...bord], { fond: C.bleu, f: 0.12 }) + ligne(bord, { c: C.rouge, w: 3 }) + ligne(arc(S[0], S[1], 22, 22, 39.6, 140.4), { c: C.rouge, w: 1.8 })
      + T(96, 41, '100,8°', rouge) + T(50, 26, '25 cm', EN(C.encre, { a: 'end' })) + T(96, 114, '44 cm', rouge));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES.G5 || {};
  window.MATHS_COURSES.G5 = {
    title: 'G5 : Géométrie dans l\'espace et Sections planes',
    domain: 'Espace et Géométrie',
    intro: r`À l'hôpital, un scanner ne montre pas le corps en entier. Il montre des **coupes** : des tranches très fines. Le médecin voit des figures plates et reconstruit le solide dans sa tête.

**La question du chapitre :** quelle figure obtient-on quand on coupe un solide par un plan ? Et quel volume reste-t-il de chaque côté ?`,
    prerequis: [
      { id: '5G6', pour: 'lire une perspective cavalière et convertir des unités de volume' },
      { id: '4G4', pour: 'reconnaître une pyramide et un cône de révolution' },
      { id: 'G0', pour: 'calculer une longueur dans un triangle rectangle' },
      { id: 'G3', pour: 'utiliser le rapport d\'une réduction' }
    ],
    objectives: [
      'Reconnaître un solide et calculer son volume.',
      'Dessiner une section et calculer ses dimensions.',
      'Utiliser k, k² et k³ dans une pyramide ou un cône coupé.',
      'Calculer le volume d\'un tronc ou d\'un solide composé.',
      'Construire le patron d\'un cylindre ou d\'un cône.',
      'Lire et dessiner les vues d\'un solide.',
      'Se repérer dans un pavé droit.'
    ],
    keyPoints: [
      {
        title: '1. Les solides et leur volume',
        content: r`:::idee
Un prisme ou un cylindre garde la même largeur jusqu'en haut. Une pyramide ou un cône finit en pointe : à base et hauteur égales, son volume est **trois fois plus petit**.
:::

` + SOLIDES + r`

| Solide | Sa surface | Son volume |
|---|---|---|
| Pavé droit | $6$ rectangles | $L \times l \times h$ |
| Cube | $6$ carrés | $c^3$ |
| Prisme droit | $2$ bases superposables, des rectangles | $\mathcal{B} \times h$ |
| Cylindre | $2$ disques, un tour courbe | $\pi r^2 \times h$ |
| Pyramide | $1$ base, des triangles | $\dfrac{\mathcal{B} \times h}{3}$ |
| Cône | $1$ disque, un tour courbe | $\dfrac{\pi r^2 \times h}{3}$ |
| Boule (chapitre G4) | une surface courbe | $\dfrac{4}{3}\pi r^3$ |

$\mathcal{B}$ est l'aire de la base. La hauteur $h$ est **perpendiculaire** à la base.

:::exemple Compter les faces, les sommets et les arêtes
La base a $9$ côtés.
• Prisme : $9 + 2 = 11$ faces, $2 \times 9 = 18$ sommets, $3 \times 9 = 27$ arêtes (en bas, en haut, sur les côtés).
• Pyramide : $9 + 1 = 10$ faces, $9 + 1 = 10$ sommets, $2 \times 9 = 18$ arêtes.
:::

:::exemple Une contenance
Une gourde cylindrique a pour rayon $3{,}5$ cm et pour hauteur $20$ cm.
$$V = \pi \times 3{,}5^2 \times 20 = 245\pi \approx 770 \text{ cm}^3$$
Or $1$ cm³ $= 1$ mL : elle contient environ $770$ mL.
De même, $1$ dm³ $= 1$ L et $1$ m³ $= 1\,000$ L.
:::`
      },
      {
        title: '2. Couper un pavé droit',
        content: r`:::idee
Un **plan** est comme une lame de scie très fine, bien plate et sans bord.
:::

:::definition Section d'un solide
La **section** d'un solide par un plan est la figure plate formée par tous leurs points communs.
:::

Sur les figures, le solide est en bleu et la section en rouge.

` + PAVE + r`

:::propriete Section d'un pavé droit
• Plan **parallèle à une face** : un rectangle de mêmes dimensions que cette face.
• Plan **parallèle à une arête** : un rectangle dont un côté a la longueur de cette arête.
:::

À gauche, la section mesure $3$ cm sur $4$ cm, comme la face de droite. À droite, un côté mesure $3$ cm. L'autre, $[IJ]$, se calcule avec le théorème de Pythagore (première méthode).

:::question Sur le solide, la section penche : est-ce vraiment un rectangle ?
Oui. La perspective déforme les angles. C'est pour cela qu'on redessine la section à part, **en vraie grandeur** : bien à plat, avec ses vraies longueurs.
:::`
      },
      {
        title: '3. Couper un cylindre ou un prisme',
        content: r`:::idee
Une bûche de fromage coupée en rondelles donne des disques, tous pareils. Fendue dans la longueur, elle montre un rectangle.
:::

` + CYLINDRES + r`

:::propriete Section d'un cylindre de révolution
• Plan **perpendiculaire à l'axe** : un **disque** de même rayon que les bases. Ce n'est pas un cercle : le cylindre est plein.
• Plan **parallèle à l'axe** : un **rectangle** dont un côté est la hauteur du cylindre.
:::

Si le plan contient l'axe, l'autre côté du rectangle est le diamètre, $2r$. Plus le plan s'éloigne de l'axe, plus le rectangle est étroit.

:::exemple
La bûche a pour rayon $2{,}5$ cm et pour longueur $14$ cm.
• En rondelles : un disque de rayon $2{,}5$ cm, d'aire $\pi \times 2{,}5^2 = 6{,}25\pi \approx 19{,}6$ cm².
• Fendue suivant l'axe : un rectangle de $5$ cm sur $14$ cm, d'aire $5 \times 14 = 70$ cm².
:::

Un **prisme droit** suit la même règle. Parallèlement aux bases, on retrouve la base. Parallèlement aux arêtes de côté, on obtient un rectangle.`
      },
      {
        title: '4. Couper une pyramide ou un cône',
        content: r`:::idee
Plus on coupe près de la pointe, plus la section est petite. Mais elle garde la **forme** de la base.
:::

Une pyramide a une base carrée de $10$ cm de côté et une hauteur de $9$ cm. On la coupe parallèlement à la base, à $6{,}3$ cm du sommet.

` + PYRAMIDE + r`

:::propriete Section parallèle à la base
La section est une **réduction** de la base. Le petit solide du haut est une réduction du grand, de même rapport :
$$k = \frac{\text{distance du sommet à la section}}{\text{hauteur du grand solide}}$$
:::

:::exemple
$k = \dfrac{6{,}3}{9} = 0{,}7$. Le côté de la section mesure $0{,}7 \times 10 = 7$ cm.
:::

:::demonstration D'où vient ce rapport ?
1. Le plan de coupe est parallèle à la base, donc $(O'A')$ est parallèle à $(OA)$.
2. Dans le triangle $SOA$, le théorème de Thalès (chapitre G1) donne $\dfrac{SO'}{SO} = \dfrac{O'A'}{OA} = k$.
3. C'est vrai pour chaque sommet de la base : toutes les longueurs sont multipliées par $k$.
:::

:::question On coupe à $2{,}7$ cm **de la base**. Que vaut $k$ ?
Pas $\dfrac{2{,}7}{9}$ : on mesure depuis le **sommet**. $9 - 2{,}7 = 6{,}3$ cm, donc $k = 0{,}7$ : c'est la même coupe.
:::

Un cône suit la même règle : la section est un disque plus petit. Mais si le plan contient l'axe, c'est un **triangle isocèle**.

` + CONES
      },
      {
        title: '5. Aires et volumes après une réduction',
        content: r`:::idee
Une aire se calcule avec **deux** longueurs, un volume avec **trois**. Et chaque longueur est multipliée par $k$.
:::

:::propriete Réduction de rapport $k$
Les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$.
:::

On reprend la pyramide précédente, avec $k = 0{,}7$ :

| | Grande | On multiplie par | Petite |
|---|---|---|---|
| Côté | $10$ cm | $0{,}7$ | $7$ cm |
| Aire de la base | $100$ cm² | $0{,}7^2 = 0{,}49$ | $49$ cm² |
| Volume | $300$ cm³ | $0{,}7^3 = 0{,}343$ | $102{,}9$ cm³ |

On vérifie avec la formule : $\dfrac{49 \times 6{,}3}{3} = 102{,}9$. La petite pyramide a $70\,\%$ de la hauteur, mais seulement un tiers du volume environ.

:::definition Tronc
Le morceau compris entre la base et la section est un **tronc** de pyramide ou de cône.
:::

Il n'a pas de pointe : ce n'est pas une réduction du grand solide. Son volume se calcule par **soustraction**. Ici, $300 - 102{,}9 = 197{,}1$ cm³.

**À l'envers**, une aire donne $k$. Si l'aire est multipliée par $0{,}81$, alors $k^2 = 0{,}81$, donc $k = 0{,}9$. Le volume est multiplié par $0{,}9^3 = 0{,}729$.`
      },
      {
        title: '6. Les patrons du cylindre et du cône',
        content: r`:::definition
Un **patron** est une figure plane. En la pliant ou en l'enroulant, on obtient le solide, sans rien superposer.
:::

` + PATRONS + r`

Les bords rouges se collent l'un sur l'autre. Ils ont donc la même longueur : $2\pi r$, le périmètre de la base.

• **Cylindre** : deux disques et un rectangle de côtés $h$ et $2\pi r$.
• **Cône** : un disque et un **secteur de disque**, c'est-à-dire une part de disque. Son rayon $g$ est la **génératrice** : la distance de la pointe au bord de la base.

:::propriete Patron d'un cône
$$g^2 = h^2 + r^2 \qquad \text{angle du secteur} = \frac{r}{g} \times 360^\circ$$
:::

En effet, l'arc mesure $2\pi r$ et le cercle entier $2\pi g$. L'arc est donc la fraction $\dfrac{r}{g}$ du cercle.

:::exemple L'étiquette d'une boîte de conserve
La boîte a pour rayon $3{,}7$ cm et pour hauteur $11$ cm. L'étiquette est un rectangle : un côté mesure $11$ cm, l'autre fait le tour, $2 \times \pi \times 3{,}7 = 7{,}4\pi \approx 23{,}2$ cm.
:::`
      },
      {
        title: '7. Les vues d\'un solide',
        content: r`:::definition
Une **vue** est ce qu'on voit en se plaçant bien en face du solide : **de face**, **de dessus** ou **de côté**.
:::

` + VUES + r`

Le point au centre du disque est la pointe du cône. Les diagonales du carré sont les arêtes de côté de la pyramide. Un pavé droit donne un rectangle dans chaque direction. De dessus, un cylindre et une boule peuvent donner le même disque : une seule vue ne suffit pas.

:::exemple
Un cône de chantier a pour rayon $14$ cm et pour hauteur $50$ cm. De face, on voit un triangle isocèle. Sa base est un **diamètre** : $28$ cm. Son aire est $\dfrac{28 \times 50}{2} = 700$ cm².
:::`
      },
      {
        title: '8. Se repérer dans un pavé droit',
        content: r`:::idee
Trois nombres suffisent pour trouver une lampe dans une pièce : longer un mur, longer l'autre mur, puis monter.
:::

` + REPERE + r`

:::definition Coordonnées dans l'espace
L'origine est un sommet du pavé, ici $A$. Un point est repéré par trois nombres, toujours dans cet ordre : son **abscisse**, son **ordonnée** et son **altitude**.
:::

:::exemple
Pour aller de $A$ à $G$, on avance de $9$, puis de $5$, puis on monte de $4$ : $G(9 ; 5 ; 4)$.
• $C$ est au sol, sous $G$ : $C(9 ; 5 ; 0)$.
• Le milieu de $[BC]$ a pour coordonnées $(9 ; 2{,}5 ; 0)$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer les dimensions d\'une section avec Pythagore',
        example: r`Une poutre est un pavé droit de $21$ cm de haut et $12$ cm de large. Un charpentier la scie en biais : en descendant, le trait de scie avance de $20$ cm. Quelles sont les dimensions de la section ?

` + POUTRE,
        steps: [
          r`**Reconnaître la forme.** Le plan est parallèle à l'arête de $12$ cm. La section est un rectangle dont un côté mesure $12$ cm.`,
          r`**Trouver un triangle rectangle.** L'autre côté est $[IJ]$. Sur la face avant, $IKJ$ est rectangle en $K$.`,
          r`**Appliquer le théorème de Pythagore.**
$$IJ^2 = 21^2 + 20^2 = 441 + 400 = 841$$
Donc $IJ = \sqrt{841} = 29$ cm.`,
          r`**Conclure.** La section est un rectangle de $29$ cm sur $12$ cm.

` + PLANCHE + r`

Même calcul si le plan passe par deux arêtes opposées : $[IJ]$ est alors la diagonale d'une face.`
        ]
      },
      {
        title: 'Méthode : Couper un cylindre à côté de son axe',
        example: r`Un cylindre a pour rayon $6{,}5$ cm et pour hauteur $8$ cm. On le coupe par un plan parallèle à son axe, à $2{,}5$ cm de cet axe. Quelles sont les dimensions de la section ?

` + DESSUS,
        steps: [
          r`**Reconnaître la forme.** Le plan est parallèle à l'axe : la section est un rectangle. Un côté est la hauteur, $8$ cm.`,
          r`**Regarder de dessus.** L'autre côté est $[MN]$, et $H$ est son milieu. $OM = 6{,}5$ cm est un rayon, $OH = 2{,}5$ cm est la distance à l'axe.`,
          r`**Calculer la moitié avec le théorème de Pythagore.** Le triangle $OHM$ est rectangle en $H$ :
$$HM^2 = 6{,}5^2 - 2{,}5^2 = 42{,}25 - 6{,}25 = 36$$
Donc $HM = 6$ cm.`,
          r`**Doubler, puis contrôler.** $MN = 2 \times 6 = 12$ cm, un peu moins que le diamètre, $13$ cm. La section est un rectangle de $12$ cm sur $8$ cm.`
        ]
      },
      {
        title: 'Méthode : Calculer le volume d\'un tronc',
        example: r`Un seau est un tronc de cône. Le cône entier aurait pour rayon $15$ cm et pour hauteur $60$ cm. Le fond du seau est à $36$ cm de la pointe. Combien de litres contient le seau ?

` + SEAU,
        steps: [
          r`**Trouver le rapport.** On mesure depuis la pointe : $k = \dfrac{36}{60} = 0{,}6$.`,
          r`**Calculer le volume du grand cône.**
$$\frac{\pi \times 15^2 \times 60}{3} = 4\,500\pi \text{ cm}^3$$`,
          r`**Calculer le volume du petit cône.** On multiplie par $k^3$ :
$$0{,}6^3 \times 4\,500\pi = 0{,}216 \times 4\,500\pi = 972\pi \text{ cm}^3$$`,
          r`**Soustraire, et arrondir à la fin seulement.**
$$4\,500\pi - 972\pi = 3\,528\pi \approx 11\,084 \text{ cm}^3$$`,
          r`**Conclure dans la bonne unité.** $1\,000$ cm³ $= 1$ L : le seau contient environ $11$ litres.`
        ]
      },
      {
        title: 'Méthode : Étudier un solide composé',
        example: r`Une yourte est formée d'un cylindre de rayon $3$ m et de hauteur $1{,}5$ m, surmonté d'un cône de même base et de hauteur $1$ m. Calculer son volume, puis l'aire de sa vue de face.

` + YOURTE,
        steps: [
          r`**Calculer le volume de chaque solide.** Cylindre : $\pi \times 3^2 \times 1{,}5 = 13{,}5\pi$ m³. Cône : $\dfrac{\pi \times 3^2 \times 1}{3} = 3\pi$ m³.`,
          r`**Additionner.** $13{,}5\pi + 3\pi = 16{,}5\pi \approx 51{,}8$ m³.`,
          r`**Dessiner la vue de face.** Un rectangle, surmonté d'un triangle isocèle. Leur largeur est le diamètre, $6$ m.

` + FACE + r`

De dessus, on verrait un disque de rayon $3$ m et son centre.`,
          r`**Calculer l'aire de la vue de face.** $6 \times 1{,}5 + \dfrac{6 \times 1}{2} = 9 + 3 = 12$ m².`
        ]
      },
      {
        title: 'Méthode : Construire le patron d\'un cône',
        example: r`Un chapeau pointu est un cône sans fond, de rayon $7$ cm et de hauteur $24$ cm. Quel secteur de disque faut-il découper ?

` + CHAPEAU,
        steps: [
          r`**Calculer la génératrice.** D'après le théorème de Pythagore :
$$g^2 = 24^2 + 7^2 = 576 + 49 = 625$$
Donc $g = 25$ cm : c'est le rayon du secteur.`,
          r`**Calculer l'arc.** Il fait le tour de l'ouverture : $2 \times \pi \times 7 = 14\pi \approx 44{,}0$ cm.`,
          r`**Calculer l'angle.** Le cercle entier mesure $2 \times \pi \times 25 = 50\pi$ cm. L'arc en représente $\dfrac{14\pi}{50\pi} = 0{,}28$. L'angle mesure $0{,}28 \times 360 = 100{,}8^\circ$.`,
          r`**Tracer.** On trace un angle d'environ $101^\circ$, puis l'arc de rayon $25$ cm.

` + SECTEUR + r`

Pour fermer le cône, on ajouterait un disque de rayon $7$ cm.`
        ]
      }
    ],
    traps: [
      r`Croire qu'un cylindre coupé donne toujours un disque. Si le plan est parallèle à l'axe, c'est un **rectangle**.`,
      r`Donner à la section d'une pyramide les dimensions de la base. Elle a la même forme, mais ses longueurs sont multipliées par $k$.`,
      r`Mesurer $k$ depuis la base. Les deux pyramides ont en commun le **sommet** : c'est de là qu'on mesure.`,
      r`Croire qu'une coupe à mi-hauteur partage le volume en deux. La hauteur est divisée par $2$, mais la longueur et la largeur aussi.`,
      r`Prendre la hauteur d'un cône pour rayon du secteur. Ce rayon est la génératrice $g$, plus longue que la hauteur.`,
      r`Prendre le diamètre pour le rayon. Un diamètre de $11$ cm donne $r = 5{,}5$ cm.`
    ],
    recap: [
      r`Volume d'un prisme ou d'un cylindre : $\mathcal{B} \times h$. D'une pyramide ou d'un cône : $\dfrac{\mathcal{B} \times h}{3}$.`,
      r`Pavé droit coupé parallèlement à une face ou à une arête : un rectangle.`,
      r`Cylindre coupé perpendiculairement à l'axe : un disque. Parallèlement à l'axe : un rectangle.`,
      r`Pyramide ou cône coupé parallèlement à la base : une réduction de la base. $k$ se mesure depuis le **sommet**.`,
      r`Réduction : longueurs $\times k$, aires $\times k^2$, volumes $\times k^3$.`,
      r`Volume d'un tronc $=$ grand solide $-$ petit solide.`,
      r`Dans un patron, le bord qui s'enroule autour de la base mesure $2\pi r$.`,
      r`Dans un pavé droit : (abscisse ; ordonnée ; altitude).`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
