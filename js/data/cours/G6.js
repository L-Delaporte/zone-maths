/**
 * Cours G6 (3e) : rotations, rosaces, frises, pavages, reconnaître une transformation. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures : en bleu la figure de départ, en rouge son image, en vert le mouvement et les mesures.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, cercle, L, T, point, fleche, angle, code, droit } = window.MathsGenerators.atelierFigures;
  const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, FIN = { c: C.gris, w: 0.5 }, V = { c: C.vert, w: 2 };
  const B = { c: C.bleu, g: 700, h: 1 }, R = { c: C.rouge, g: 700, h: 1 }, N = { g: 700, h: 1 }, G = { c: C.vert, g: 700, h: 1 };
  const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  const dessine = (n, f) => suite(n, f).join('');
  const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  /** Point à la distance d de O, dans la direction a (degrés, sens anti-horaire à partir de la droite) */
  const polaire = (d, a, O = [0, 0]) => [O[0] + d * Math.cos(a * Math.PI / 180), O[1] - d * Math.sin(a * Math.PI / 180)];
  /** Image de P par la rotation de centre O et d'angle a (degrés, sens anti-horaire) */
  const tourne = (P, a, O = [0, 0]) => { const t = a * Math.PI / 180, x = P[0] - O[0], y = P[1] - O[1]; return [O[0] + x * Math.cos(t) + y * Math.sin(t), O[1] - x * Math.sin(t) + y * Math.cos(t)]; };
  /** Arc de centre O, de la direction a à la direction b, avec une pointe de flèche */
  const arcFleche = (O, d, a, b, o = V) => { const P = suite(25, (k) => polaire(d, a + (b - a) * k / 24, O)); return ligne(P, o) + fleche(P[23], P[24], o); };
  const arc = (O, d, a, b, o) => ligne(suite(25, (k) => polaire(d, a + (b - a) * k / 24, O)), o);
  const place = (P, dx, dy, s, o) => T(P[0] + dx, P[1] + dy, s, o);

  // Un drapeau debout à droite de O : une hampe et une toile triangulaire
  const drapeau = (a, o) => { const f = (P) => tourne(P, a); return ligne([[92, 24], [92, -26]].map(f), { c: o.c, w: o.d ? 1.4 : 3, d: o.d }) + polygone([[92, -26], [118, -15], [92, -4]].map(f), o); };

  // Partie 1 : le drapeau tourne de 110° autour de O, deux positions intermédiaires
  const DRAPEAU = (() => {
    const pied = (a) => tourne([92, 24], a);
    return fig('Un point O et un drapeau bleu, debout à droite de O. Une flèche verte part du drapeau et tourne autour de O dans le sens inverse des aiguilles d\'une montre : 110°. En pointillés, deux positions du drapeau pendant le mouvement. En rouge, en haut à gauche de O, le drapeau à l\'arrivée : il est incliné, avec la même taille et la même forme.',
      trait([0, 0], pied(0), AIDE) + trait([0, 0], pied(110), AIDE) + drapeau(0, DEPART) + drapeau(36.7, AIDE) + drapeau(73.3, AIDE) + drapeau(110, IMAGE)
      + arcFleche([0, 0], 36, -13, 94) + T(30, -27, '110°', Object.assign({ a: 'start' }, G)) + point([0, 0]) + T(-3, 20, 'O', N));
  })();

  // Partie 1 : les deux sens, sur deux cadrans
  const SENS = (() => {
    const cadran = (x, sens) => cercle(x, 0, 46, { c: C.encre, w: 2 }) + dessine(12, (k) => trait(polaire(46, 30 * k, [x, 0]), polaire(k % 3 ? 41 : 37, 30 * k, [x, 0]), { w: k % 3 ? 1.2 : 2.2 }))
      + trait([x, 0], polaire(20, 45, [x, 0]), { w: 3 }) + trait([x, 0], polaire(31, 90, [x, 0]), { w: 2.2 }) + point([x, 0]) + arcFleche([x, 0], 60, sens > 0 ? 25 : 155, sens > 0 ? 155 : 25);
    return fig('Deux cadrans de montre. Autour du premier, une flèche verte tourne comme les aiguilles : sens horaire. Autour du second, la flèche tourne dans l\'autre sens : sens anti-horaire.',
      cadran(0, -1) + cadran(170, 1) + T(0, 70, 'sens horaire', { g: 700 }) + T(170, 70, 'sens anti-horaire', { g: 700 }));
  })();

  // Partie 2 : deux points tournent du même angle, sur deux cercles
  const POINTS = (() => {
    const O = [0, 0], a = -12, b = 33, A = polaire(95, a), K = polaire(190, a), A2 = polaire(95, b), K2 = polaire(190, b);
    return fig('Le point O et une demi-droite qui passe par A puis B, en bleu : OA = 2 cm et AB = 2 cm. Une rotation de 45° dans le sens anti-horaire amène A en A\' et B en B\', en rouge, sur une autre demi-droite d\'origine O. Les chemins de A et de B sont deux arcs de cercle verts de centre O. Celui de B est deux fois plus long.',
      trait(O, polaire(214, a), AIDE) + trait(O, polaire(214, b), AIDE) + arcFleche(O, 95, a + 2, b - 3) + arcFleche(O, 190, a + 1, b - 1.5) + arc(O, 42, a, b, { c: C.vert, w: 1.8 }) + place(polaire(42, 10), 21, 4, '45°', G)
      + code(O, A, 1, V) + code(A, K, 1, V) + code(O, A2, 1, V) + code(A2, K2, 1, V) + point(O) + point(A, C.bleu) + point(K, C.bleu) + point(A2, C.rouge) + point(K2, C.rouge)
      + place(polaire(47.5, a), -3, 22, '2 cm', { t: 13 }) + place(polaire(142, a), -3, 22, '2 cm', { t: 13 }) + T(-11, 5, 'O', N) + place(A, 0, 21, 'A', B) + place(K, 2, 21, 'B', B) + place(A2, -4, -11, 'A\'', R) + place(K2, -6, -11, 'B\'', R));
  })();

  // Partie 3 : un déplacement de 4 carreaux et 1 carreau, tourné trois fois d'un quart de tour
  const QUARTS = (() => {
    const u = 21, m = 5, P = ([x, y]) => [x * u, -y * u], fond = dessine(2 * m + 1, (i) => trait(P([i - m, -m]), P([i - m, m]), FIN) + trait(P([-m, i - m]), P([m, i - m]), FIN));
    const D = [[4, 0], [4, 1]], quart = ([x, y], k) => (k ? quart([-y, x], k - 1) : [x, y]), c = [C.bleu, C.rouge, C.violet, C.orange], noms = ['A', '90°', '180°', '270°'], d = [[0, -9], [0, -9], [0, 19], [0, 19]];
    return fig('Quadrillage, avec le point O au centre. En bleu, le chemin de O à A : 4 carreaux vers la droite, puis 1 vers le haut. On fait tourner ce chemin autour de O, dans le sens anti-horaire. Après 90°, en rouge : 4 vers le haut, puis 1 vers la gauche. Après 180°, en violet : 4 vers la gauche, puis 1 vers le bas. Après 270°, en orange : 4 vers le bas, puis 1 vers la droite.',
      fond + dessine(4, (k) => { const Q = D.map((X) => P(quart(X, k))); return ligne([P([0, 0]), ...Q], { c: c[k], w: 3.4 }) + point(Q[1], c[k]) + place(Q[1], d[k][0], d[k][1], noms[k], { c: c[k], g: 700, h: 1 }); })
      + arcFleche([0, 0], 32, 12, 78) + point([0, 0]) + T(-10, 17, 'O', N));
  })();

  /** Polygone régulier : n sommets nommés, le premier dans la direction dep, dans le sens sens (1 : anti-horaire) */
  const sommets = (n, d, dep, sens, O = [0, 0]) => suite(n, (k) => polaire(d, dep + sens * k * 360 / n, O));
  /** Pétale sans symétrie, à la distance d du centre, dans la direction a */
  const petale = (O, d, a, l, o) => polygone([[0.2, 0.08], [1, 0.12], [0.82, 0.92], [0.5, 0.62]].map(([x, y]) => polaire(x * d, a + y * l, O)), o);

  // Partie 5 : octogone régulier et rosace de neuf motifs
  const TOUR = (() => {
    const O = [0, 0], K = [178, 0], S = sommets(8, 66, 90, 1), num = (k) => polaire(80, 90 + 40 * k + 18, K);
    return fig('À gauche, un octogone régulier de centre O. Deux sommets voisins sont reliés à O : l\'angle entre les deux traits mesure 45°. À droite, une rosace : autour d\'un point, 9 motifs identiques, numérotés de 1 à 9 dans le sens anti-horaire. L\'angle entre le motif 1, en bleu, et le motif 2, en rouge, mesure 40°.',
      polygone(S, { c: C.encre, w: 2 }) + S.slice(2).map((P) => trait(O, P, FIN)).join('') + trait(O, S[0], { c: C.bleu, w: 2 }) + trait(O, S[1], { c: C.rouge, w: 2 }) + arc(O, 24, 90, 135, { c: C.vert, w: 2 }) + point(S[0], C.bleu) + point(S[1], C.rouge) + point(O) + T(4, 18, 'O', N) + T(-16, -30, '45°', Object.assign({ t: 13 }, G))
      + dessine(9, (k) => petale(K, 68, 90 + 40 * k, 38, k === 0 ? DEPART : k === 1 ? IMAGE : { fond: C.gris, c: C.gris, w: 1.4 }) + T(num(k)[0], num(k)[1] + 5, k + 1, { t: 13, g: 700, c: k === 0 ? C.bleu : k === 1 ? C.rouge : C.encre }))
      + point(K));
  })();

  // Parties 6 et 7 : le même fanion partout, dans le carré unité (y vers le haut)
  const FANION = [[0.22, 0.08], [0.36, 0.08], [0.36, 0.5], [0.86, 0.7], [0.22, 0.94]];
  const FRISES = (() => {
    const u = 50, noms = ['Frise 1', 'Frise 2', 'Frise 3'], tf = [([x, y]) => [x, y], ([x, y], k) => (k % 2 ? [1 - x, y] : [x, y]), ([x, y], k) => (k % 2 ? [1 - x, 1 - y] : [x, y])];
    return fig('Trois frises de cinq fanions, numérotés de 1 à 5. Frise 1 : tous les fanions sont dans la même position. Frise 2 : un fanion sur deux est retourné, comme dans un miroir vertical. Frise 3 : un fanion sur deux a la tête en bas, après un demi-tour.',
      dessine(3, (j) => { const y0 = j * 80; return T(-10, y0 + u / 2 + 5, noms[j], { a: 'end', g: 700 }) + trait([0, y0], [5 * u, y0], { c: C.gris, w: 1.2 }) + trait([0, y0 + u], [5 * u, y0 + u], { c: C.gris, w: 1.2 })
        + dessine(5, (k) => polygone(FANION.map((P) => { const [x, y] = tf[j](P, k); return [(k + x) * u, y0 + (1 - y) * u]; }), k % 2 ? IMAGE : DEPART) + T((k + 0.5) * u, y0 - 7, k + 1, { t: 13 })); }));
  })();

  // Partie 7 : quatre transformations, quatre petits dessins
  const QUATRE = (() => {
    const u = 46, F = FANION.map(([x, y]) => [x * u, -y * u]), en = (x, y) => (P) => [P[0] + x, P[1] + y], titre = (x, y, s) => T(x, y, s, { g: 700 });
    const glisse = (x, y) => { const f = en(x, y), g = en(x + 78, y - 26); return polygone(F.map(f), DEPART) + polygone(F.map(g), IMAGE) + fleche([x + 44, y - 26], [x + 86, y - 40], V) + titre(x + 66, y + 26, 'elle glisse'); };
    const pivote = (x, y) => { const O = [x + 62, y + 2], f = en(x, y), g = (P) => tourne(f(P), -90, O); return polygone(F.map(f), DEPART) + polygone(F.map(g), IMAGE) + arcFleche(O, 26, 165, 75) + point(O) + place(O, 14, 8, 'O', N) + titre(x + 66, y + 26, 'elle tourne'); };
    const miroir = (x, y) => { const f = en(x + 4, y), g = (P) => { const Q = f(P); return [2 * (x + 62) - Q[0], Q[1]]; }; return polygone(F.map(f), DEPART) + polygone(F.map(g), IMAGE) + trait([x + 62, y - 62], [x + 62, y + 6], { c: C.vert, w: 2, d: '6 4' }) + titre(x + 66, y + 26, 'elle se retourne'); };
    const grandit = (x, y) => { const O = [x + 2, y + 2], F2 = F.map(([a, b]) => [O[0] + 30 + 0.55 * a, O[1] - 4 + 0.55 * b]), H = F2.map((P) => [O[0] + 2.4 * (P[0] - O[0]), O[1] + 2.4 * (P[1] - O[1])]); return [0, 4].map((i) => trait(O, H[i], AIDE)).join('') + polygone(F2, DEPART) + polygone(H, IMAGE) + point(O) + place(O, -4, -9, 'O', N) + titre(x + 66, y + 26, 'elle change de taille'); };
    return fig('Quatre dessins, avec un fanion bleu et son image rouge. Premier dessin, elle glisse : une flèche va de l\'un à l\'autre. Deuxième dessin, elle tourne : l\'image a fait un quart de tour autour du point O. Troisième dessin, elle se retourne : l\'image est de l\'autre côté d\'un axe en pointillés, comme dans un miroir. Quatrième dessin, elle change de taille : l\'image est plus grande, à partir du point O.',
      glisse(0, 0) + pivote(172, 0) + miroir(0, 112) + grandit(172, 112));
  })();

  // Méthode 1 : construire l'image d'un triangle, quatre vignettes
  const VIGNETTES = (() => {
    const al = 70, S = [[48, 118], [82, 108], [74, 142]], n = ['A', 'B', 'C'], d1 = [[13, 11], [6, -8], [-9, -4]], d2 = [[-2, 19], [12, 5], [2, -8]];
    const vue = (x, y, num) => {
      const O = [x + 62, y + 88], D = S.map(([d, a]) => polaire(d, a, O)), I = S.map(([d, a]) => polaire(d, a - al, O)), [, a0] = S[0];
      let s = `${polygone([[x - 13, y - 12], [x + 151, y - 12], [x + 151, y + 112], [x - 13, y + 112]], { c: C.gris, w: 0.8 })}${T(x - 2, y + 7, num, { g: 700, c: C.vert, t: 15 })}`;
      if (num < 4) s += trait(O, polaire(num === 1 ? 82 : 66, a0, O), AIDE);
      if (num === 2 || num === 3) s += trait(O, polaire(82, a0 - al, O), AIDE) + arc(O, 20, a0, a0 - al, { c: C.vert, w: 1.8 }) + place(polaire(20, a0 - al / 2, O), 7, -7, '70°', Object.assign({ t: 13 }, G));
      if (num === 3) s += arcFleche(O, S[0][0], a0 - 3, a0 - al + 5) + code(O, I[0], 1, V) + code(O, D[0], 1, V);
      if (num === 4) s += S.map(([d, a]) => arc(O, d, a, a - al, { c: C.vert, w: 1.2, d: '3 3' })).join('') + polygone(I, IMAGE) + I.map((P, i) => point(P, C.rouge) + place(P, d2[i][0], d2[i][1], n[i] + '\'', R)).join('');
      s += polygone(D, DEPART) + D.map((P, i) => point(P, C.bleu) + (num === 4 || i === 0 ? place(P, d1[i][0], d1[i][1], n[i], B) : '')).join('');
      if (num === 3) s += point(I[0], C.rouge) + place(I[0], 12, 13, 'A\'', R);
      return s + point(O) + place(O, -12, 8, 'O', N);
    };
    return fig('Quatre étapes de la construction. 1 : un triangle bleu ABC, un point O et la demi-droite [OA). 2 : à partir de [OA), un angle de 70° de sommet O, dans le sens horaire. 3 : un arc de centre O passe par A et coupe la nouvelle demi-droite en A\', donc OA\' = OA. 4 : le triangle rouge A\'B\'C\', obtenu en recommençant avec B et C.',
      vue(0, 0, 1) + vue(164, 0, 2) + vue(0, 124, 3) + vue(164, 124, 4));
  })();

  // Méthode 2 : quart de tour horaire de centre I(1 ; 2)
  const REPERE = (() => {
    const u = 24, P = ([x, y]) => [x * u, -y * u], I = P([1, 2]), A = P([5, 3]), A2 = P([2, -2]);
    return fig('Repère avec quadrillage. Point I de coordonnées (1 ; 2). En bleu, le chemin de I à A : 4 carreaux vers la droite, puis 1 vers le haut, jusqu\'au point A (5 ; 3). En rouge, ce chemin après un quart de tour dans le sens horaire : 4 carreaux vers le bas, puis 1 vers la droite, jusqu\'au point A\' (2 ; -2).',
      dessine(9, (i) => trait(P([i - 2, -3]), P([i - 2, 4]), FIN)) + dessine(8, (i) => trait(P([-2, i - 3]), P([6, i - 3]), FIN)) + fleche(P([-2, 0]), P([6.5, 0]), { c: C.gris, w: 1.5 }) + fleche(P([0, -3]), P([0, 4.5]), { c: C.gris, w: 1.5 })
      + T(P([1, 0])[0] - 9, 15, '1', { t: 12, c: C.gris }) + T(-9, P([0, 1])[1] + 5, '1', { t: 12, c: C.gris })
      + ligne([I, P([5, 2]), A], { c: C.bleu, w: 3.2 }) + ligne([I, P([1, -2]), A2], { c: C.rouge, w: 3.2 }) + arcFleche(I, 34, -8, -76) + point(I) + point(A, C.bleu) + point(A2, C.rouge) + place(I, -10, -6, 'I', N) + place(A, 4, -9, 'A', B) + place(A2, 15, 6, 'A\'', R));
  })();

  // Méthode 3 : décagone régulier, sommets nommés dans le sens horaire
  const DECAGONE = (() => {
    const S = sommets(10, 92, 90, -1), n = 'ABCDEFGHIJ', O = [0, 0], i = 1, j = 8;
    return fig('Décagone régulier de centre O. Ses dix sommets se nomment A, B, C, D, E, F, G, H, I, J dans le sens horaire ; A est en haut. Le triangle bleu OBC et le triangle rouge OIJ sont coloriés. Une flèche verte va de B vers I, dans le sens anti-horaire, en passant devant A et J.',
      S.map((P) => trait(O, P, FIN)).join('') + polygone(S, { c: C.encre, w: 2 }) + polygone([O, S[1], S[2]], DEPART) + polygone([O, S[8], S[9]], IMAGE) + arcFleche(O, 56, 90 - 36 * i + 3, 90 - 36 * j + 360 - 5)
      + S.map((P, k) => point(P, k === 1 || k === 2 ? C.bleu : k > 7 ? C.rouge : C.encre) + place(polaire(107, 90 - 36 * k), 0, 5, n[k], k === 1 || k === 2 ? B : k > 7 ? R : N)).join('') + point(O) + T(0, 20, 'O', N));
  })();

  // Méthode 4 : pavage de carreaux carrés, numérotés
  const PAVAGE = (() => {
    const u = 54, M = [[0.14, 0.14], [0.6, 0.14], [0.6, 0.34], [0.34, 0.34], [0.34, 0.86], [0.14, 0.86]], quart = ([x, y], k) => (k ? quart([-y, x], k - 1) : [x, y]);
    const carreau = (cx, k, num, o) => { const f = (P) => { const [x, y] = quart(P, k); return [cx + x * u, -y * u]; }, c = f([0.74, 0.74]); return polygone([[0, 0], [1, 0], [1, 1], [0, 1]].map(f), { c: C.gris, w: 1 }) + polygone(M.map(f), o) + cercle(c[0], c[1], 10, { fond: C.fond, f: 1, c: C.gris, w: 1 }) + T(c[0], c[1] + 5, num, { t: 13, g: 700 }); };
    const GR = { fond: C.gris, c: C.gris, w: 1.6 };
    return fig('Pavage de huit carreaux carrés, sur deux lignes, décorés du même motif en forme de L. Les carreaux 1, 2, 3 et 4 se touchent au point O : 1 en haut à droite, 2 en haut à gauche, 3 en bas à gauche, 4 en bas à droite. Le motif fait un quart de tour autour de O d\'un carreau au suivant. Les carreaux 5, 6, 7 et 8 forment le même groupe, deux carreaux plus à droite : 5 est à deux carreaux à droite de 1.',
      suite(4, (k) => carreau(0, k, k + 1, k ? IMAGE : DEPART)).join('') + suite(4, (k) => carreau(2 * u, k, k + 5, k ? GR : IMAGE)).join('') + point([0, 0]) + cercle(0, 0, 9, { fond: C.fond, f: 1, c: C.encre, w: 1.4 }) + T(0, 5, 'O', { t: 13, g: 700 }));
  })();

  // Méthode 5 : le triangle OAA' est isocèle
  const ISOCELE = (() => {
    const O = [0, 0], A = polaire(118, 205), A2 = polaire(118, 335), I = [(A[0] + A2[0]) / 2, (A[1] + A2[1]) / 2];
    return fig('Triangle isocèle OAA\' : OA et OA\' mesurent 5 cm. L\'angle en O est celui de la rotation. I est le milieu de [AA\']. En pointillés, le segment [OI] : il est perpendiculaire à (AA\') et partage l\'angle en O en deux angles égaux.',
      polygone([A, O, A2], { fond: C.gris, f: 0.1, c: C.encre, w: 2 }) + trait(O, I, AIDE) + droit(I, O, A2, V) + arc(O, 24, 205, 335, { c: C.vert, w: 2 }) + code(O, A, 1, V) + code(O, A2, 1, V) + code(A, I, 2, V) + code(I, A2, 2, V)
      + point(A, C.bleu) + point(A2, C.rouge) + point(I) + point(O) + T(0, -10, 'O', N) + place(A, -10, 12, 'A', B) + place(A2, 13, 12, 'A\'', R) + place(I, 0, 21, 'I', N) + T(-64, 14, '5 cm', { h: 1 }) + T(64, 14, '5 cm', { h: 1 }));
  })();

  // Méthode 6 : un triangle équilatéral dans un ennéagone régulier
  const ENNEAGONE = (() => {
    const S = sommets(9, 88, 90, 1), n = 'ABCDEFGHI', O = [0, 0];
    return fig('Ennéagone régulier de centre O, neuf sommets nommés de A à I dans le sens anti-horaire ; A est en haut. Le triangle ADG est tracé en bleu.',
      polygone(S, { c: C.encre, w: 2 }) + polygone([S[0], S[3], S[6]], DEPART) + arcFleche(O, 34, 94, 204) + S.map((P, k) => point(P, k % 3 ? C.encre : C.bleu) + place(polaire(103, 90 + 40 * k), 0, 5, n[k], k % 3 ? N : B)).join('') + point(O) + T(9, 17, 'O', N));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES.G6 || {};
  window.MATHS_COURSES.G6 = {
    title: 'G6 : Rotations et Transformations du plan',
    domain: 'Espace et Géométrie',
    intro: r`Avec un seul pochoir, on décore un mur entier. On le fait glisser, on le tourne, on le retourne. Mais comment dire à quelqu'un, par téléphone, où poser le pochoir suivant ?

**La question du chapitre :** que faut-il préciser pour décrire une rotation ? Et comment reconnaître le mouvement qui fait passer d'une figure à une autre ?`,
    prerequis: [
      { id: '6G3', pour: 'mesurer et tracer un angle au rapporteur' },
      { id: '6G2', pour: 'reconnaître une symétrie axiale' },
      { id: '5G2', pour: 'reconnaître une symétrie centrale' },
      { id: '4G3', pour: 'reconnaître une translation' },
      { id: 'G3', pour: 'reconnaître une homothétie' },
      { id: 'G2', pour: 'calculer avec un sinus' }
    ],
    objectives: [
      'Décrire une rotation par son centre, son angle et son sens.',
      'Construire l\'image d\'une figure, au rapporteur ou sur un quadrillage.',
      'Calculer et démontrer avec ce qu\'une rotation conserve.',
      'Trouver l\'angle d\'une rotation dans un polygone régulier ou une rosace.',
      'Reconnaître une translation, une rotation, une symétrie ou une homothétie.'
    ],
    keyPoints: [
      {
        title: '1. Décrire une rotation',
        content: r`:::idee
On décalque une figure. On pique le calque en un point $O$ avec la pointe d'un compas. Puis on fait tourner le calque : c'est une **rotation**.
:::

` + DRAPEAU + r`

Le drapeau rouge est l'**image** du bleu.

:::definition Trois informations décrivent une rotation
• le **centre** : le point qui ne bouge pas ;
• l'**angle** : de combien on tourne ;
• le **sens** : de quel côté on tourne.
:::

` + SENS + r`

Le sens **horaire** est celui des aiguilles d'une montre. Le sens **anti-horaire** est le sens inverse.

:::exemple Pour le drapeau
Le centre est $O$, l'angle est $110^\circ$ et le sens est anti-horaire.
:::

:::question « La rotation de centre $O$ et d'angle $50^\circ$ » : a-t-on tout dit ?
Non, il manque le **sens**. D'un côté ou de l'autre, on n'arrive pas au même endroit.
:::`
      },
      {
        title: '2. L\'image d\'un point',
        content: r`Quand le calque tourne, chaque point suit un **cercle** de centre $O$. Il reste à la même distance de $O$.

` + POINTS + r`

:::propriete Image $M'$ d'un point $M$
Pour une rotation de centre $O$, d'angle $180^\circ$ au plus :
• $OM' = OM$ ;
• l'angle $\widehat{MOM'}$ est l'angle de la rotation.
:::

:::exemple Sur la figure
$OB = 4$ cm, donc $OB' = 4$ cm. L'angle $\widehat{BOB'}$ mesure $45^\circ$, comme l'angle $\widehat{AOA'}$.
:::

:::question $B$ est deux fois plus loin du centre que $A$. Tourne-t-il deux fois plus ?
Non, du **même angle**. C'est son chemin qui est deux fois plus long.
:::

:::methode Calculer la longueur du chemin
Comme $360 \div 45 = 8$, le point $B$ parcourt un huitième du cercle de rayon $4$ cm :
$$\frac{2 \times \pi \times 4}{8} = \pi \approx 3{,}1 \text{ cm}$$
:::`
      },
      {
        title: '3. Quart de tour, demi-tour, tour complet',
        content: r`:::propriete Trois angles à connaître
• $90^\circ$, un **quart de tour** : $(OM')$ est perpendiculaire à $(OM)$.
• $180^\circ$, un **demi-tour** : c'est la **symétrie centrale** de centre $O$. Le point $O$ est le milieu de $[MM']$.
• $360^\circ$, un **tour complet** : chaque point revient à sa place.
:::

Sur un quadrillage, un quart de tour se fait sans rapporteur : on fait tourner le chemin qui va du centre au point.

` + QUARTS + r`

:::exemple Un quart de tour dans le sens anti-horaire
De $O$ à $A$ : $4$ carreaux vers la **droite**, puis $1$ vers le **haut**.
« Droite » devient « haut », et « haut » devient « gauche ».
De $O$ à l'image de $A$ : $4$ vers le **haut**, puis $1$ vers la **gauche**.
:::

$270^\circ$ dans un sens ou $90^\circ$ dans l'autre : on arrive au même endroit, car $270 + 90 = 360$.

:::question Faut-il préciser le sens d'une rotation de $180^\circ$ ?
Non. Avec un demi-tour, on arrive au même endroit dans les deux sens.
:::`
      },
      {
        title: '4. Ce qu\'une rotation ne change pas',
        content: r`:::idee
Le calque tourne, mais le dessin du calque reste le même.
:::

:::propriete Une rotation conserve
• les **longueurs** : $A'B' = AB$ ;
• les **angles** et les **aires** ;
• l'**alignement** et le **parallélisme**.
Les translations et les symétries aussi.
:::

:::exemple
Un triangle a des côtés de $4$ cm, $5$ cm et $7$ cm. Son image par une rotation de $130^\circ$ aussi : elle a le même périmètre, $16$ cm, et la même aire.
:::

:::question Une figure tourne de $60^\circ$. Ses angles augmentent-ils de $60^\circ$ ?
Non. $60^\circ$, c'est de combien on tourne. Un angle droit de la figure reste un angle droit.
:::`
      },
      {
        title: '5. Polygones réguliers et rosaces',
        content: r`:::definition
• Un **polygone régulier** a des côtés de même longueur et des angles de même mesure. Ses sommets sont sur un cercle, dont le centre est celui du polygone.
• Une **rosace** s'obtient en faisant tourner un motif autour d'un point, toujours du même angle, jusqu'à revenir au départ.
:::

` + TOUR + r`

:::propriete Partager un tour complet
$n$ sommets, ou $n$ motifs, partagent le tour en $n$ angles égaux. Pour passer de l'un au suivant, on tourne de $\dfrac{360^\circ}{n}$.
:::

:::exemple
• Rosace de $9$ motifs : $360 \div 9 = 40$. On tourne de $40^\circ$ d'un motif au suivant.
• Du motif $1$ au motif $4$, il y a $3$ pas : $3 \times 40 = 120$, on tourne de $120^\circ$.
• Un motif tous les $24^\circ$ : $360 \div 24 = 15$ motifs.
• Avec Scratch, « répéter $10$ fois : tracer le motif, tourner de $36$ degrés » referme la rosace, car $10 \times 36 = 360$.
:::

:::question Du motif $1$ au motif $4$, pourquoi $3$ pas, et non $4$ ?
On compte les passages : de $1$ à $2$, de $2$ à $3$, de $3$ à $4$.
:::`
      },
      {
        title: '6. Frises et pavages',
        content: r`:::definition
• Une **frise** répète un motif le long d'une bande.
• Un **pavage** recouvre le plan avec un même motif, sans trou ni superposition.
:::

` + FRISES + r`

| | De $1$ à $2$ | De $1$ à $3$ |
|---|---|---|
| Frise 1 | translation | translation |
| Frise 2 | symétrie axiale | translation |
| Frise 3 | demi-tour | translation |

:::exemple Dans la frise 2
Du fanion $1$ au $3$, on retourne le motif deux fois : il reprend sa position. Il a donc glissé.
:::`
      },
      {
        title: '7. Quelle transformation fait passer d\'une figure à l\'autre ?',
        content: r`:::idee
On décalque la figure. Que faut-il faire du calque pour le poser sur l'image ?
:::

` + QUATRE + r`

| La figure… | Transformation | À préciser |
|---|---|---|
| glisse | translation | un point et son image |
| tourne | rotation | centre, angle, sens |
| se retourne | symétrie axiale | l'axe, médiatrice de $[MM']$ |
| change de taille | homothétie | centre et rapport |

:::methode Tournée ou retournée ?
On suit les sommets de la figure, puis ceux de l'image, **dans le même ordre**.
• On tourne dans le même sens : la figure a glissé ou tourné.
• On tourne en sens contraire : la figure est **retournée**.
:::

:::question La figure est tête en bas. Est-ce forcément un demi-tour ?
Non. Une symétrie d'axe horizontal met aussi la tête en bas, mais elle retourne la figure. Un demi-tour ne la retourne pas.
:::`
      },
      {
        title: '8. Enchaîner deux rotations de même centre',
        content: r`:::propriete
Deux rotations de même centre, à la suite, reviennent à une seule. Dans le même sens, on **additionne** les angles. Sinon, on les **soustrait**, et on garde le sens du plus grand.
:::

:::exemple
On tourne de $50^\circ$ dans le sens anti-horaire, puis de $125^\circ$ dans le sens horaire. Comme $125 - 50 = 75$, cela revient à tourner de $75^\circ$ dans le sens horaire.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Construire l\'image d\'une figure par une rotation',
        example: r`Construire l'image du triangle $ABC$ par la rotation de centre $O$ et d'angle $70^\circ$, dans le sens horaire.

` + VIGNETTES,
        steps: [
          r`**Tracer la demi-droite $[OA)$.** Tout part du centre : c'est en $O$ que l'on pose le rapporteur.`,
          r`**Marquer l'angle, du bon côté.** À partir de $[OA)$, on mesure $70^\circ$ en tournant comme une montre.`,
          r`**Reporter la distance au compas.** Pointe en $O$, écartement $OA$ : l'arc coupe la nouvelle demi-droite en $A'$.`,
          r`**Recommencer avec $B$ et $C$.** Même centre, même angle, même sens. Puis on relie $A'$, $B'$ et $C'$.`,
          r`**Contrôler.** Le triangle ne s'est pas déformé : $A'B' = AB$ et $B'C' = BC$.`
        ]
      },
      {
        title: 'Méthode : Faire un quart de tour dans un repère',
        example: r`$I(1 ; 2)$ et $A(5 ; 3)$. Trouver l'image $A'$ de $A$ par la rotation de centre $I$ et d'angle $90^\circ$, dans le sens horaire.

` + REPERE,
        steps: [
          r`**Lire le chemin du centre au point.** De $I$ à $A$ : $4$ vers la droite, puis $1$ vers le haut.`,
          r`**Faire tourner chaque déplacement.** Dans le sens horaire, « droite » devient « bas », et « haut » devient « droite ». On a donc $4$ vers le bas, puis $1$ vers la droite.`,
          r`**Repartir du centre.** Abscisse : $1 + 1 = 2$. Ordonnée : $2 - 4 = -2$. Donc $A'(2 ; -2)$.`,
          r`**Contrôler sur la figure.** $[IA]$ et $[IA']$ sont perpendiculaires et ont la même longueur.`
        ]
      },
      {
        title: 'Méthode : Se repérer dans un polygone régulier ou une rosace',
        example: r`$ABCDEFGHIJ$ est un décagone régulier de centre $O$. Quelle est l'image du triangle $OBC$ par la rotation de centre $O$ et d'angle $108^\circ$, dans le sens anti-horaire ?

` + DECAGONE,
        steps: [
          r`**Calculer l'angle d'un pas.** $360 \div 10 = 36$ : on tourne de $36^\circ$ d'un sommet au suivant.`,
          r`**Compter les pas.** $108 \div 36 = 3$ : on avance de $3$ sommets.`,
          r`**Avancer dans le bon sens.** Ici, les lettres se suivent dans le sens horaire. Dans l'autre sens, on lit à l'envers : $B$, $A$, $J$, $I$ et $C$, $B$, $A$, $J$.`,
          r`**Conclure.** $O$ ne bouge pas, $B$ va en $I$ et $C$ en $J$ : l'image est le triangle $OIJ$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une transformation dans une frise ou un pavage',
        example: r`Quelle transformation fait passer du carreau $1$ au carreau $2$ ? au carreau $3$ ? au carreau $5$ ?

` + PAVAGE,
        steps: [
          r`**Chercher un effet miroir.** On suit le contour du motif, dans le même ordre. Ici, il n'est jamais retourné : pas de symétrie axiale.`,
          r`**Regarder s'il a tourné.** Du $1$ au $2$, il a fait un quart de tour autour de $O$. Du $1$ au $3$, un demi-tour. Du $1$ au $5$, il a la même position : il a glissé.`,
          r`**Conclure, avec tous les éléments.** « Le carreau $2$ est l'image du carreau $1$ par la rotation de centre $O$ et d'angle $90^\circ$ dans le sens anti-horaire. » Le $3$ est son image par la symétrie de centre $O$, et le $5$ par une translation.`
        ]
      },
      {
        title: 'Méthode : Calculer la distance entre un point et son image',
        example: r`$OA = 5$ cm. Le point $A'$ est l'image de $A$ par une rotation de centre $O$. Calculer $AA'$ selon l'angle de la rotation.

` + ISOCELE,
        steps: [
          r`**Reconnaître un triangle isocèle.** $OA' = OA = 5$ cm, et l'angle en $O$ est celui de la rotation.`,
          r`**Angle de $180^\circ$ : doubler.** $O$ est le milieu de $[AA']$ : $AA' = 2 \times 5 = 10$ cm.`,
          r`**Angle de $60^\circ$ : triangle équilatéral.** $AA' = OA = 5$ cm.`,
          r`**Angle de $90^\circ$ : théorème de Pythagore.** $AA'^2 = 5^2 + 5^2 = 50$, donc $AA' = \sqrt{50} \approx 7{,}1$ cm.`,
          r`**Autre angle : trigonométrie.** Pour $130^\circ$, on coupe l'angle en deux. Le triangle $OAI$ est rectangle en $I$ :
$$AI = 5 \times \sin(65^\circ) \approx 4{,}53 \text{ cm}$$
Donc $AA' \approx 9{,}1$ cm.`
        ]
      },
      {
        title: 'Méthode : Démontrer avec une rotation',
        example: r`$ABCDEFGHI$ est un polygone régulier à $9$ côtés, de centre $O$. Démontrer que le triangle $ADG$ est équilatéral.

` + ENNEAGONE,
        steps: [
          r`**Choisir la rotation.** De $A$ à $D$, il y a $3$ pas de $360 \div 9 = 40$ degrés. On prend la rotation de centre $O$ et d'angle $120^\circ$, dans le sens anti-horaire.`,
          r`**Trouver les images.** $A$ va en $D$, $D$ en $G$, et $G$ en $A$.`,
          r`**Utiliser la conservation des longueurs.** $[AD]$ a pour image $[DG]$, et $[DG]$ a pour image $[GA]$. Donc $AD = DG = GA$.`,
          r`**Conclure.** Le triangle $ADG$ a trois côtés de même longueur : il est équilatéral.`
        ]
      }
    ],
    traps: [
      r`Tourner du mauvais côté. On imagine une montre posée sur le centre : ses aiguilles tournent dans le sens horaire.`,
      r`Oublier une information. « Rotation de $90^\circ$ » ne dit ni le centre, ni le sens.`,
      r`Mesurer l'angle à partir de l'horizontale. On part de la demi-droite $[OM)$, avec $O$ pour sommet.`,
      r`Échanger seulement les coordonnées. Après un quart de tour anti-horaire autour de l'origine, $(4 ; 1)$ ne devient pas $(1 ; 4)$, mais $(-1 ; 4)$.`
    ],
    recap: [
      r`Une **rotation** : un centre, un angle, un sens (horaire ou anti-horaire).`,
      r`$OM' = OM$ et $\widehat{MOM'}$ est l'angle de la rotation. Le centre ne bouge pas.`,
      r`$180^\circ$ : symétrie centrale. $360^\circ$ : chaque point revient à sa place.`,
      r`Même arrivée par l'autre sens : les deux angles font $360^\circ$.`,
      r`Une rotation conserve les longueurs, les angles, les aires, l'alignement et le parallélisme.`,
      r`$n$ sommets ou $n$ motifs réguliers : $\dfrac{360^\circ}{n}$ de l'un au suivant.`,
      r`Figure glissée : translation ; tournée : rotation ; retournée : symétrie axiale ; agrandie ou réduite : homothétie.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
