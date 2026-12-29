/**
 * Cours 1T8 : géométrie et arts appliqués (première technologique, série STD2A). Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, polygone, ligne, cercle, point, fleche, nom, droit } = window.MathsGenerators.atelierFigures;
  const rad = (t) => t * Math.PI / 180, suite = (n) => Array.from({ length: n }, (_, k) => k);
  const tirets = { d: '5 4', c: C.gris, w: 1.6 }, gras = { g: 700, h: 1 };
  /** Point d'un cercle : angle en degrés, compté depuis le haut dans le sens des aiguilles d'une montre */
  const pol = (cx, cy, R, t) => [cx + R * Math.sin(rad(t)), cy - R * Math.cos(rad(t))];

  // ------------------------------------------------------------------ Géométrie plane
  /** Polygone régulier : le côté [AB] est en bas, H est son milieu */
  const regulier = (n, dit, texte = '') => {
    const R = 92, d = 180 / n, P = suite(n).map((k) => pol(0, 0, R, 180 + d + 2 * k * d)), A = P[0], B = pol(0, 0, R, 180 - d), H = [0, A[1]];
    return fig(dit, cercle(0, 0, R, { c: C.gris, w: 1 }) + polygone(P, { c: C.bleu, w: 2.4 }) + polygone([[0, 0], A, B], { fond: C.bleu, f: 0.22, w: 1.8 })
      + L(0, 0, 0, H[1], { c: C.rouge }) + droit(H, [0, 0], A) + [[0, 0], A, B].map((p) => point(p)).join('')
      + T(0, -10, 'O', gras) + T(A[0] - 9, A[1] + 18, 'A', gras) + T(B[0] + 9, B[1] + 18, 'B', gras) + T(0, H[1] + 19, 'H', { ...gras, c: C.rouge }) + (texte ? T(0, 132, texte) : ''));
  };
  const HUIT = regulier(8, 'Octogone régulier de centre O, inscrit dans un cercle. A et B sont deux sommets consécutifs. Le triangle OAB est colorié. H est le milieu de [AB] et l\'angle en H est droit.');
  const SEIZE = regulier(16, 'Polygone régulier à 16 côtés, de centre O, inscrit dans un cercle de rayon 30 cm. A et B sont deux sommets consécutifs, H est le milieu de [AB].', 'OA = 30 cm');

  const carreaux = (nx, ny, u) => suite(nx + 1).map((x) => L(x * u, 0, x * u, ny * u, { c: C.gris, w: 0.5 })).join('') + suite(ny + 1).map((y) => L(0, y * u, nx * u, y * u, { c: C.gris, w: 0.5 })).join('');
  const frise = (dit, M, w, h, pas, autre) => {
    const nx = 3 * pas + w + 2, u = 334 / nx;
    return fig(dit, carreaux(nx, h + 2, u) + suite(4).map((k) => polygone(M.map((p) => (k % 2 ? autre(p) : p)).map(([x, y]) => [(x + 1 + k * pas) * u, (h + 1 - y) * u]), { fond: k % 2 ? C.orange : C.bleu, c: k % 2 ? C.orange : C.bleu, f: 0.35, w: 1.8 })).join(''), 2);
  };
  const MIROIR = frise('Frise sur un quadrillage. Un triangle rectangle de 4 carreaux de large commence aux graduations 1 et 15. Le même triangle, retourné par un miroir horizontal, commence aux graduations 8 et 22.',
    [[0, 0], [4, 0], [0, 2]], 4, 2, 7, ([x, y]) => [x, 2 - y]);
  const DEMITOUR = frise('Frise sur un quadrillage. Un motif en forme de potence, avec la barre en haut et le pied à gauche, commence aux graduations 1 et 17. Le même motif, avec la barre en bas et le pied à droite, commence aux graduations 9 et 25.',
    [[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [0, 3]], 3, 3, 8, ([x, y]) => [3 - x, 3 - y]);

  // Deux miroirs verticaux distants de 5 carreaux
  const DEUX = (() => {
    const u = 19, M = [[0, 0], [3, 0], [0, 2]], place = (f) => M.map((p) => { const [x, y] = f(p); return [x * u, (3 - y) * u]; }), mot = (f, s, c) => { const P = place(f); return polygone(P, { fond: c, c, f: 0.35 }) + T((P[0][0] * 2 + P[1][0] + P[2][0]) / 4, P[0][1] - 6, s, gras); };
    return fig('Deux miroirs verticaux d1 et d2, distants de 5 carreaux. Le triangle 1 est à gauche de d1. Son image par d1 est le triangle 2, retourné. L\'image du triangle 2 par d2 est le triangle 3, dans la même position que le triangle 1, 10 carreaux plus à droite.',
      carreaux(16, 4, u) + mot(([x, y]) => [x + 1, y], '1', C.bleu) + mot(([x, y]) => [9 - x, y], '2', C.orange) + mot(([x, y]) => [x + 11, y], '3', C.bleu)
      + [[5, 'd₁'], [10, 'd₂']].map(([x, s]) => L(x * u, -6, x * u, 4 * u + 6, { c: C.rouge, d: '6 4', w: 2.4 }) + T(x * u, -13, s, { c: C.rouge, g: 700 })).join(''));
  })();

  const PAVAGE = (() => {
    const a = [70, 0], b = [24, -48], P = (i, j) => [i * a[0] + j * b[0], i * a[1] + j * b[1]];
    return fig('Pavage par des parallélogrammes identiques, chacun partagé en deux triangles par une diagonale. Un parallélogramme est colorié : deux flèches, le long de deux de ses côtés, montrent les deux translations.',
      polygone([P(1, 1), P(2, 1), P(2, 2), P(1, 2)], { fond: C.bleu, f: 0.3, w: 1 })
      + suite(4).map((j) => L(...P(0, j), ...P(3.6, j), { c: C.gris, w: 1.5 })).join('') + suite(4).map((i) => L(...P(i, 0), ...P(i, 3), { c: C.gris, w: 1.5 })).join('')
      + suite(3).flatMap((i) => suite(3).map((j) => L(...P(i + 1, j), ...P(i, j + 1), { c: C.gris, w: 1.2 }))).join('') + fleche(P(1, 1), P(2, 1), { c: C.rouge, w: 3 }) + fleche(P(1, 1), P(1, 2), { c: C.rouge, w: 3 }));
  })();

  const TANGENTE = (() => { // OT = 20, MT = 21, OM = 29
    const u = 4.4, M = [29 * u, 0], N = [400 / 29 * u, -420 / 29 * u];
    return fig('Cercle de centre O et de rayon 20 cm. Le point M est à 29 cm de O. La droite (MT) touche le cercle en T, où elle est perpendiculaire au rayon [OT].',
      cercle(0, 0, 20 * u, { c: C.bleu, w: 2.4 }) + L(0, 0, ...N) + L(0, 0, ...M) + L(...M, ...N, { c: C.rouge, w: 2.6 }) + droit(N, [0, 0], M, { c: C.encre }) + point([0, 0]) + point(M) + point(N)
      + T(-10, 16, 'O', gras) + T(M[0] + 12, 5, 'M', gras) + T(N[0] + 6, N[1] - 10, 'T', gras) + T(18, -40, '20 cm', { h: 1 }) + T(60, 18, '29 cm', { h: 1 }));
  })();

  // Deux raccordements d'arcs : en S (à gauche), puis en crosse (à droite)
  const arc = (cx, cy, R, t1, t2, o) => ligne(suite(31).map((i) => pol(cx, cy, R, t1 + (t2 - t1) * i / 30)), o);
  const ARCS = fig('À gauche, deux arcs forment un S : leur point commun T est entre les centres O et P. À droite, deux arcs tournent du même côté : le centre P du petit arc est entre O et T. Dans les deux cas, O, P et T sont alignés.',
    [[0, 52, 23, 1], [180, 63, 28, -1]].map(([x, R1, R2, s]) => {
      const O = [x + R1, 0], N = [x + 2 * R1, 0], P = [N[0] + s * R2, 0];
      return cercle(...O, R1, { c: C.gris, w: 0.8, d: '3 4' }) + cercle(...P, R2, { c: C.gris, w: 0.8, d: '3 4' }) + L(...O, ...(s > 0 ? P : N), { d: '5 4', w: 1.5, c: C.rouge })
        + arc(...O, R1, -90, 90, { c: C.bleu, w: 3.4 }) + arc(...P, R2, s > 0 ? 270 : 90, s > 0 ? 90 : 270, { c: C.orange, w: 3.4 })
        + point(O) + point(N) + point(P) + T(O[0] - (s > 0 ? 2 : 5), s > 0 ? 20 : -9, 'O', gras) + T(P[0] + (s > 0 ? 0 : 4), s > 0 ? 17 : -9, 'P', gras) + T(N[0] + (s > 0 ? 9 : 13), s > 0 ? -7 : 5, 'T', gras);
    }).join(''));

  // ------------------------------------------------------------------ Espace
  const S = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
  const DEC = { A: [-11, 14], B: [6, 18], C: [14, 6], D: [-11, -5], E: [-13, 2], F: [-9, -8], G: [13, -2], H: [-5, -9] };
  /** Pavé en perspective cavalière ; k : [largeur, [décalage de la fuyante], hauteur] ; section : points en coordonnées de 0 à 1 */
  const pave = (dit, { k = [128, [62, 46], 128], section = [], points = [], plus = () => '' } = {}) => {
    const pos = ([x, y, z]) => [k[0] * x + k[1][0] * y, -k[2] * z - k[1][1] * y], ar = (s, o) => L(...pos(S[s[0]]), ...pos(S[s[1]]), o);
    const vu = (p, q) => (p[1] === 0 && q[1] === 0) || (p[0] === 1 && q[0] === 1) || (p[2] === 1 && q[2] === 1);
    return fig(dit, (section.length ? polygone(section.map(pos), { fond: C.bleu, f: 0.25, w: 0 }) : '') + ['AD', 'DC', 'DH'].map((s) => ar(s, tirets)).join('') + ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((s) => ar(s)).join('')
      + section.map((p, i) => { const q = section[(i + 1) % section.length]; return L(...pos(p), ...pos(q), { c: C.bleu, w: 3, d: vu(p, q) ? '' : '6 4' }); }).join('') + plus(pos)
      + Object.keys(S).map((n) => T(pos(S[n])[0] + DEC[n][0], pos(S[n])[1] + DEC[n][1], n, gras)).join('') + points.map(([n, p, dx, dy]) => point(pos(p), C.rouge) + T(pos(p)[0] + dx, pos(p)[1] + dy, n, { ...gras, c: C.rouge })).join(''));
  };
  const PAVE = pave('Pavé droit ABCDEFGH en perspective cavalière, de base ABCD, avec E au-dessus de A. AB = 12, AD = 4 et AE = 6. La diagonale [AG] est tracée.',
    { k: [168, [40, 30], 84], plus: (pos) => L(...pos(S.A), ...pos(S.G), { c: C.rouge, d: '6 4', w: 2.2 }) + T(90, 20, '12', { c: C.bleu, g: 700 }) + T(200, -6, '4', { c: C.bleu, g: 700 }) + T(-14, -38, '6', { c: C.bleu, g: 700 }) });
  const CUBE = pave('Cube ABCDEFGH en perspective cavalière. La face avant ABFE est un carré. Les arêtes fuyantes [AD], [BC], [EH] et [FG] sont parallèles et plus courtes sur le dessin. Les arêtes cachées [AD], [DC] et [DH] sont en tirets.', {});
  const QUATRE = pave('Cube ABCDEFGH. M est sur [BF], près de B. N est sur [DH]. P est sur [CG], plus haut que M et N. La section est le parallélogramme AMPN.',
    { section: [S.A, [1, 0, 0.3], [1, 1, 0.75], [0, 1, 0.45]], points: [['M', [1, 0, 0.3], 14, 16], ['P', [1, 1, 0.75], 14, 5], ['N', [0, 1, 0.45], -13, -3]] });
  const TRAPEZE = pave('Cube ABCDEFGH. M est sur [EF] et N est sur [FG], tous deux près de F. La section par le plan (ACM) est le trapèze ACNM.',
    { section: [S.A, S.C, [1, 1 / 3, 1], [2 / 3, 0, 1]], points: [['M', [2 / 3, 0, 1], -3, -9], ['N', [1, 1 / 3, 1], 13, 11]] });

  // Point M(2 ; 1 ; 1) placé sur un quadrillage : I(5 ; 0), J(2 ; 1), K(0 ; 5)
  const PLACER = (() => {
    const u = 19, P = (x, y) => [x * u, -y * u];
    return fig('Quadrillage. Depuis O, le point I est à 5 carreaux à droite. J est à 2 carreaux à droite et 1 vers le haut. K est à 5 carreaux au-dessus. Trois flèches mènent de O à M : 10 carreaux à droite, puis 2 à droite et 1 vers le haut, puis 5 vers le haut.',
      suite(15).map((x) => L(...P(x, 0), ...P(x, 7), { c: C.gris, w: 0.5 })).join('') + suite(8).map((y) => L(...P(0, y), ...P(14, y), { c: C.gris, w: 0.5 })).join('')
      + L(...P(0, 0), ...P(0, 7)) + L(...P(0, 0), ...P(6, 3)) + fleche(P(0, 0), P(10, 0), { c: C.bleu, w: 3 }) + fleche(P(10, 0), P(12, 1), { c: C.vert, w: 3 }) + fleche(P(12, 1), P(12, 6), { c: C.orange, w: 3 })
      + [[5, 0, 'I', 0, 18], [2, 1, 'J', -4, -8], [0, 5, 'K', -12, 5], [0, 0, 'O', -10, 14], [12, 6, 'M', 12, -4]].map(([x, y, n, dx, dy]) => point(P(x, y)) + T(P(x, y)[0] + dx, P(x, y)[1] + dy, n, gras)).join(''));
  })();

  /** Cylindre d'axe vertical ; z(t) : hauteur de la section, de 0 à 1 */
  const cylindre = (cx, rx, ry, h) => {
    const at = (t, z) => [cx + rx * Math.cos(rad(t)), -h * z - ry * Math.sin(rad(t))], tour = (a, b, z, o) => ligne(suite(37).map((i) => at(a + (b - a) * i / 36, z(a + (b - a) * i / 36))), o);
    return { at, tour, corps: tour(0, 180, () => 0, tirets) + tour(180, 360, () => 0) + tour(0, 360, () => 1) + L(cx - rx, 0, cx - rx, -h) + L(cx + rx, 0, cx + rx, -h) };
  };
  const coupe = (c, z) => polygone(suite(60).map((i) => c.at(6 * i, z(6 * i))), { fond: C.bleu, f: 0.25, w: 0 }) + c.tour(0, 180, z, { c: C.bleu, w: 2.4, d: '6 4' }) + c.tour(180, 360, z, { c: C.bleu, w: 3 });
  const COUPES = (() => {
    const [a, b, c] = [50, 168, 286].map((x) => cylindre(x, 44, 12, 108)), R = [b.at(215, 1), b.at(330, 1), b.at(330, 0), b.at(215, 0)];
    return fig('Trois cylindres identiques. Le premier est coupé perpendiculairement à son axe : la section est un cercle. Le deuxième est coupé parallèlement à son axe : la section est un rectangle. Le troisième est coupé en biais, sans toucher les bases : la section est une ellipse.',
      a.corps + coupe(a, () => 0.55) + polygone(R, { fond: C.bleu, f: 0.25, w: 0 }) + b.corps + ligne([R[3], R[0], R[1], R[2]], { c: C.bleu, w: 2.6 }) + L(...R[2], ...R[3], { c: C.bleu, w: 2.2, d: '6 4' }) + c.corps + coupe(c, (t) => 0.5 + 0.25 * Math.cos(rad(t)))
      + [[50, 'cercle'], [168, 'rectangle'], [286, 'ellipse']].map(([x, s]) => T(x, 34, s, { c: C.bleu, g: 700 })).join(''));
  })();
  const OBLIQUE = (() => { // vue de profil : 9 cm de large, P à 4 cm, Q à 16 cm
    const u = 9, x = 9 * u, P = [0, -4 * u], Q = [x, -16 * u], K = [x, -4 * u];
    return fig('Le tube vu de profil est un rectangle de 9 cm de large. P est sur le bord gauche, à 4 cm du sol. Q est sur le bord droit, à 16 cm du sol. Le triangle PKQ est rectangle en K, avec PK = 9 cm et KQ = 12 cm.',
      polygone([[0, 0], [x, 0], [x, -19 * u], [0, -19 * u]], { w: 2 }) + L(...P, ...K, { c: C.vert, d: '5 4' }) + L(...K, ...Q, { c: C.vert, w: 3 }) + L(...P, ...Q, { c: C.bleu, w: 3 }) + droit(K, P, Q)
      + point(P) + point(Q) + point(K) + T(-13, P[1] + 5, 'P', gras) + T(x + 13, Q[1] + 5, 'Q', gras) + T(x + 13, K[1] + 9, 'K', gras) + T(x / 2, P[1] + 18, '9 cm', { c: C.vert }) + T(x + 28, -10 * u, '12 cm', { c: C.vert }));
  })();

  /** Ellipse inscrite dans un parallélogramme de centre O et de demi-côtés u et v */
  const inscrite = (dit, u, v, suiteDessin) => {
    const P = (a, b) => [a * u[0] + b * v[0], a * u[1] + b * v[1]];
    return fig(dit, polygone([P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)], {}) + suiteDessin(P) + polygone(suite(72).map((i) => P(Math.cos(rad(5 * i)), Math.sin(rad(5 * i)))), { fond: C.bleu, f: 0.14, c: C.bleu, w: 2.6 }) + point([0, 0]));
  };
  const marque = (P, liste, c = C.encre) => liste.map(([a, b, n, dx, dy]) => (n && a * a + b * b < 1.5 ? point(P(a, b), C.rouge) : '') + (n ? T(P(a, b)[0] + dx, P(a, b)[1] + dy, n, { ...gras, c }) : point(P(a, b), C.rouge))).join('');
  const d = Math.SQRT1_2;
  const ROND = inscrite('Parallélogramme ABCD de centre O, dessin d\'un carré vu en perspective. L\'ellipse touche les quatre côtés en leurs milieux. Elle coupe les deux diagonales en quatre points. Les huit points sont marqués.', [84, 0], [44, -44],
    (P) => L(...P(-1, -1), ...P(1, 1), { c: C.gris, w: 1.4 }) + L(...P(1, -1), ...P(-1, 1), { c: C.gris, w: 1.4 }) + marque(P, [[1, 0], [-1, 0], [0, 1], [0, -1], [d, d], [-d, d], [d, -d], [-d, -d]]) + marque(P, [[-1, -1, 'A', -10, 12], [1, -1, 'B', 6, 17], [1, 1, 'C', 11, 0], [-1, 1, 'D', -8, -7]]) + T(0, 20, 'O', gras));
  const CIRCONSCRIT = inscrite('Ellipse de centre O. Deux diamètres [RS] et [UV] se coupent en O. Les tangentes en R et S sont parallèles à (UV). Les tangentes en U et V sont parallèles à (RS). Ces quatre tangentes forment un parallélogramme.', [88, -20], [30, 50],
    (P) => L(...P(0, -1), ...P(0, 1), { c: C.rouge, d: '5 4' }) + L(...P(-1, 0), ...P(1, 0), { c: C.vert, d: '5 4' }) + marque(P, [[0, -1, 'R', -5, -9], [0, 1, 'S', 5, 19], [-1, 0, 'U', -13, 8], [1, 0, 'V', 14, 4]]) + T(-4, 21, 'O', gras));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1T8'] || {};
  window.MATHS_COURSES['1T8'] = {
    title: '1T8 : Géométrie et arts appliqués (série STD2A)',
    domain: 'Géométrie',
    intro: r`Une rosace, un tissu imprimé, un logo, une table dessinée en perspective : derrière chacun, il y a quelques règles de géométrie.

**La question du chapitre :** comment construire un décor à partir d'un seul motif, et comment lire les vraies mesures d'un objet sur son dessin ?`,
    prerequis: [
      { id: 'G6', pour: 'image d\'une figure par une rotation' },
      { id: 'G2', pour: 'cosinus, sinus et tangente dans un triangle rectangle' },
      { id: '2G1', pour: 'distance entre deux points, théorème de Pythagore' },
      { id: 'G5', pour: 'sections d\'un pavé droit et d\'un cylindre' }
    ],
    objectives: [
      'Construire un polygone régulier, calculer ses angles, ses longueurs et son aire.',
      'Trouver le motif d\'une frise ou d\'un pavage, et ses transformations.',
      'Raccorder sans angle un segment et un arc, ou deux arcs.',
      'Repérer un point dans l\'espace et calculer une distance.',
      'Dessiner en perspective cavalière et retrouver les vraies mesures.',
      'Construire une section plane d\'un cube ou d\'un cylindre.',
      'Dessiner un cercle en perspective, circonscrire un parallélogramme à une ellipse.'
    ],
    keyPoints: [
      {
        title: '1. Polygones réguliers',
        content: r`:::definition
Un **polygone régulier** a tous ses côtés de même longueur et tous ses angles égaux. Ses sommets sont sur un cercle de centre $O$.
:::

` + HUIT + r`

Le triangle isocèle $OAB$ est un **motif élémentaire** : une rotation de centre $O$, répétée, donne tout l'octogone. $OH$ est l'**apothème**, la distance du centre à un côté.

:::propriete Avec $n$ côtés
• Angle au centre : $\widehat{AOB} = \dfrac{360^\circ}{n}$, donc $n = \dfrac{360^\circ}{\widehat{AOB}}$.
• Angle entre deux côtés : $180^\circ - \dfrac{360^\circ}{n}$.
• Périmètre : $n \times AB$. Aire : $n \times \dfrac{AB \times OH}{2}$.
:::

:::exemple Avec $16$ côtés
Angle au centre : $360^\circ \div 16 = 22{,}5^\circ$. Angle entre deux côtés : $180^\circ - 22{,}5^\circ = 157{,}5^\circ$.
:::

:::exemple Aire exacte, sans l'apothème
On prend $[OA]$ pour base de $OAB$. La hauteur issue de $B$ mesure $OB \times \sin(\widehat{AOB})$. Avec $12$ côtés, $\sin(30^\circ) = \dfrac{1}{2}$ : la hauteur est la moitié du rayon, et l'aire de $OAB$ est $\dfrac{R^2}{4}$, où $R$ est le rayon.
:::

:::question Pourquoi retire-t-on l'angle au centre à $180^\circ$ ?
Dans $OAB$, les deux angles à la base font ensemble $180^\circ - \widehat{AOB}$. En $A$, deux triangles se touchent : l'angle du polygone réunit deux angles à la base.
:::

:::propriete Hexagone
L'hexagone régulier est formé de $6$ triangles équilatéraux : son côté est égal au rayon.

Triangle équilatéral de côté $c$ : hauteur $\dfrac{\sqrt{3}}{2}\,c$, aire $\dfrac{\sqrt{3}}{4}\,c^2$.
:::`
      },
      {
        title: '2. Transformations et frises',
        content: r`Translations, symétries et rotations conservent longueurs, angles et aires. On les reconnaît à ce qui est échangé.

| Transformation | Ce qui est échangé |
|---|---|
| Translation (glissement) | rien |
| Symétrie d'axe vertical | la gauche et la droite |
| Symétrie d'axe horizontal | le haut et le bas |
| Symétrie centrale (demi-tour) | les deux |

:::definition Frise
Une **frise** est une bande qu'une translation superpose à elle-même.
:::

` + MIROIR + r`

:::exemple
Un seul triangle rectangle suffit : c'est le motif élémentaire. Un miroir horizontal et un glissement de $7$ carreaux donnent le suivant.
:::

:::question Quelle est la plus petite translation qui superpose cette frise à elle-même ?
$14$ carreaux, et non $7$ : il faut retrouver un triangle **dans la même position**.
:::

:::propriete Enchaîner deux symétries
• Axes parallèles distants de $d$ : translation de longueur $2d$.
• Axes perpendiculaires : demi-tour autour de leur point commun.
:::

` + DEUX + r`

Ici, $d = 5$ : du triangle $1$ au triangle $3$, on avance de $10$ carreaux.`
      },
      {
        title: '3. Pavages',
        content: r`:::definition
Un **pavage** recouvre le plan avec des pièces identiques, ou de quelques formes, sans trou ni superposition.
:::

` + PAVAGE + r`

**N'importe quel triangle** pave le plan : avec son image par un demi-tour autour du milieu d'un côté, il forme un parallélogramme, que **deux translations** répètent.

:::propriete Autour d'un sommet
Les angles des pièces ont pour somme $360^\circ$. Parmi les polygones réguliers, seuls le triangle, le carré et l'hexagone pavent le plan à eux seuls.
:::

:::question Un panneau de $84$ cm sur $48$ cm : combien de rectangles de $12$ cm sur $8$ cm ?
$84 \div 12 = 7$ et $48 \div 8 = 6$ : on en place $7 \times 6 = 42$. Coupés en deux par une diagonale, cela fait $84$ triangles.
:::

:::question Pourquoi les pentagones réguliers ne pavent-ils pas le plan ?
Autour d'un sommet, trois pentagones font $3 \times 108^\circ = 324^\circ$. Il reste un trou de $36^\circ$, trop petit pour un quatrième.
:::

:::question Combien de types de frises et de pavages ?
**Pour aller plus loin.** Selon leurs symétries, il existe $7$ types de frises et $17$ types de pavages.
:::`
      },
      {
        title: '4. Tangente et raccordements',
        content: r`:::propriete
La **tangente** à un cercle en $T$ est la droite qui passe par $T$ et qui est **perpendiculaire au rayon** $[OT]$. Elle ne touche le cercle qu'en $T$.
:::

:::idee Raccorder sans angle
Un segment et un arc se raccordent bien si le segment est **tangent** à l'arc, et si le tracé continue dans le même sens. Le centre de l'arc est donc sur la perpendiculaire au segment au point de contact.
:::

**Deux arcs** se raccordent s'ils ont la même tangente en $T$. Leurs centres et $T$ sont alors **alignés**.

` + ARCS + r`

:::exemple
Rayons $9$ cm et $4$ cm. À gauche, un S : $OP = 9 + 4 = 13$ cm. À droite, les arcs tournent du même côté : $OP = 9 - 4 = 5$ cm.
:::

:::propriete Longueur d'un arc, aire d'un secteur
Un arc d'angle $\alpha$ (en degrés) est la fraction $\dfrac{\alpha}{360}$ du cercle.
• Longueur de l'arc : $\dfrac{\alpha}{360} \times 2\pi R$.
• Aire du secteur : $\dfrac{\alpha}{360} \times \pi R^2$.
:::

:::question Quelle est la longueur d'un quart de cercle de rayon $7$ cm ?
$\dfrac{2\pi \times 7}{4} = 3{,}5\pi$ cm.
:::`
      },
      {
        title: '5. Se repérer dans l\'espace',
        content: r`:::definition
Dans un **repère orthonormal**, les trois axes sont perpendiculaires deux à deux et ont la même unité. Un point a trois coordonnées : $M(x ; y ; z)$ (abscisse, ordonnée, cote).
:::

` + PAVE + r`

L'origine est $A$ et les axes portent $[AB)$, $[AD)$ et $[AE)$. Donc $B(12 ; 0 ; 0)$, $C(12 ; 4 ; 0)$ et $G(12 ; 4 ; 6)$.

:::propriete Distance
$$MN^2 = (x_N - x_M)^2 + (y_N - y_M)^2 + (z_N - z_M)^2$$
:::

:::exemple
$AG^2 = 12^2 + 4^2 + 6^2 = 196$, donc $AG = \sqrt{196} = 14$.
:::`
      },
      {
        title: '6. Perspective cavalière',
        content: r`:::definition
En **perspective cavalière**, on projette chaque point sur la feuille parallèlement à une même droite, oblique.
:::

` + CUBE + r`

| Conservé | Non conservé en général |
|---|---|
| alignement, parallélisme, contacts | longueurs |
| milieux, rapports de longueurs sur une même droite | angles |

• Une face **parallèle à la feuille**, comme $ABFE$, garde sa forme.
• Les **fuyantes** représentent les perpendiculaires à la feuille. Leurs longueurs sont multipliées par un **coefficient**, souvent $0{,}5$ ou $0{,}7$.

:::exemple Une profondeur
Meuble de $48$ cm de profondeur, échelle $1/10$, coefficient $0{,}5$.
• Du réel au dessin : $48 \div 10 \times 0{,}5 = 2{,}4$ cm.
• Du dessin au réel : $2{,}4 \div 0{,}5 \times 10 = 48$ cm.
:::

:::question Deux droites se croisent sur le dessin. Se coupent-elles dans l'espace ?
Pas forcément. $(BF)$ et $(CD)$ se croisent sur le dessin du cube, mais $[BF]$ est devant et $[CD]$ derrière.
:::

:::exemple Placer $M(2 ; 1 ; 1)$ sur un quadrillage
On fait $2$ fois le trajet de $O$ à $I$, $1$ fois celui de $O$ à $J$, $1$ fois celui de $O$ à $K$.
:::

` + PLACER + r`

On avance de $2 \times 5 + 2 = 12$ carreaux et on monte de $1 + 5 = 6$.`
      },
      {
        title: '7. Sections d\'un cube',
        content: r`:::definition
La **section** d'un cube par un plan est la figure commune au cube et au plan. Chacun de ses côtés est dans une face.
:::

:::propriete La règle utile
Un plan coupe deux faces parallèles selon deux segments **parallèles**.
:::

| Position du plan | Section |
|---|---|
| parallèle à une face | carré |
| parallèle à une arête | rectangle (parfois carré) |
| autres cas | de 3 à 6 côtés |

` + QUATRE + r`

:::exemple Le quatrième sommet
Le plan passe par $A$, $M$ et $N$. Les faces opposées donnent $(AM) \parallel (NP)$ et $(AN) \parallel (MP)$ : $AMPN$ est un parallélogramme. On monte autant de $A$ à $M$ que de $N$ à $P$. Si $BM = 2$ cm et $DN = 3$ cm, alors $CP = 3 + 2 = 5$ cm.
:::

Pour dessiner une section **en vraie grandeur**, on calcule ses longueurs réelles, sans les mesurer sur la perspective.`
      },
      {
        title: '8. Sections d\'un cylindre',
        content: COUPES + r`

:::propriete
• Plan **perpendiculaire à l'axe** : un cercle de même rayon que la base.
• Plan **parallèle à l'axe** : un rectangle, qui a pour côtés la hauteur et une corde de la base.
• Plan **incliné** qui évite les bases : une **ellipse**. Son petit axe est égal au **diamètre**.
:::

:::exemple Calculer la corde
Rayon $6{,}5$ cm, plan à $2{,}5$ cm de l'axe. Avec Pythagore, vu de dessus, la demi-corde mesure $\sqrt{6{,}5^2 - 2{,}5^2} = 6$ cm. La corde mesure $12$ cm.
:::

**Dérouler un cylindre.** Sa surface courbe, mise à plat, est un rectangle : un côté est le tour, $2\pi R$, l'autre est la hauteur.

:::question Quelle est l'aire d'une ellipse ?
**Pour aller plus loin.** Une ellipse dont les axes mesurent $2a$ et $2b$ a pour aire $\pi a b$.
:::`
      },
      {
        title: '9. Le cercle en perspective : une ellipse',
        content: r`:::idee
Pour dessiner un cercle en perspective, on commence par le **carré circonscrit**, qui touche le cercle en quatre points.
:::

:::propriete
Le carré devient un parallélogramme et le cercle une **ellipse**, sauf dans une face parallèle à la feuille.
• L'ellipse touche les côtés en leurs **milieux**.
• Elle coupe chaque demi-diagonale à $\dfrac{1}{\sqrt{2}} \approx 0{,}7$ de sa longueur, en partant du centre.
:::

:::demonstration D'où vient ce $0{,}7$ ?
1. Dans le vrai carré, soit $R$ le rayon du cercle. La demi-diagonale est l'hypoténuse d'un triangle rectangle de côtés $R$ et $R$ : elle mesure $R\sqrt{2}$.
2. Le cercle la coupe à la distance $R$ du centre. Le rapport est $\dfrac{R}{R\sqrt{2}} = \dfrac{1}{\sqrt{2}}$.
3. Le dessin conserve les rapports de longueurs sur une même droite.
:::

:::question Où est le grand axe de l'ellipse ?
En général, il n'est ni sur une diagonale du parallélogramme, ni parallèle à un côté.
:::

:::question Sur le dessin, une demi-diagonale mesure $5{,}5$ cm. Où passe l'ellipse ?
Le point de l'ellipse est à $5{,}5 \times 0{,}707 \approx 3{,}9$ cm du centre.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer dans un polygone régulier',
        example: r`Le plateau d'un guéridon a $16$ côtés égaux. Il est inscrit dans un cercle de rayon $30$ cm. Calculer son périmètre et son aire.
` + SEIZE,
        steps: [
          r`**Trouver les angles.** $\widehat{AOB} = 360^\circ \div 16 = 22{,}5^\circ$ et $\widehat{AOH} = 11{,}25^\circ$, la moitié.`,
          r`**Calculer le côté.** Dans $OHA$ rectangle en $H$ : $AH = 30 \times \sin(11{,}25^\circ)$, donc $AB = 60 \times \sin(11{,}25^\circ) \approx 11{,}7$ cm.`,
          r`**Calculer l'apothème.** $OH = 30 \times \cos(11{,}25^\circ) \approx 29{,}4$ cm.`,
          r`**Multiplier par le nombre de côtés.** Périmètre : $16 \times AB \approx 187{,}3$ cm. Aire : $16 \times \dfrac{AB \times OH}{2} \approx 2\,755$ cm². On n'arrondit qu'à la fin. L'aire du disque, environ $2\,827$ cm², est bien un peu plus grande.`
        ]
      },
      {
        title: 'Méthode : Analyser une frise',
        example: r`Trouver un motif élémentaire, une transformation et la plus petite translation de cette frise.
` + DEMITOUR,
        steps: [
          r`**Comparer deux pièces voisines.** Le motif élémentaire est une potence. Le haut et le bas, la gauche et la droite sont échangés : c'est un demi-tour.`,
          r`**Chercher la même position.** La troisième potence est placée comme la première, $16$ carreaux plus loin.`,
          r`**Conclure.** Une potence, un demi-tour, puis des translations de $16$ carreaux.`
        ]
      },
      {
        title: 'Méthode : Raccorder un segment à un cercle',
        example: r`Un cercle a pour centre $O$ et pour rayon $20$ cm, et $OM = 29$ cm. Construire une tangente passant par $M$, puis calculer $MT$.
` + TANGENTE,
        steps: [
          r`**Placer le point de contact.** On trace le cercle de diamètre $[OM]$. Il coupe le premier cercle en deux points ; $T$ est l'un d'eux.`,
          r`**Justifier.** $T$ est sur le cercle de diamètre $[OM]$, donc $OTM$ est rectangle en $T$ : $(MT)$ est perpendiculaire au rayon.`,
          r`**Calculer.** L'hypoténuse est $[OM]$ : $MT^2 = 29^2 - 20^2 = 441$, donc $MT = 21$ cm.`,
          r`**Poursuivre le tracé.** En $T$, on continue sur l'arc dans le même sens. Une goutte : deux tangentes $[MT]$ et $[MU]$, puis le **grand** arc de $T$ à $U$.`
        ]
      },
      {
        title: 'Méthode : Calculer une distance dans l\'espace',
        example: r`Dans un repère orthonormal d'unité $1$ cm, on donne $M(2 ; 11 ; 1)$ et $N(8 ; 1 ; 16)$. Calculer $MN$.`,
        steps: [
          r`**Calculer les trois différences.** $8 - 2 = 6$ ; $1 - 11 = -10$ ; $16 - 1 = 15$.`,
          r`**Ajouter les carrés.** $MN^2 = 6^2 + (-10)^2 + 15^2 = 36 + 100 + 225 = 361$.`,
          r`**Prendre la racine carrée.** $MN = \sqrt{361} = 19$ cm.`
        ]
      },
      {
        title: 'Méthode : Construire la section d\'un cube',
        example: r`Cube d'arête $9$ cm ; $M$ est sur $[EF]$, avec $FM = 3$ cm. Construire la section par le plan $(ACM)$.
` + TRAPEZE,
        steps: [
          r`**Relier les points d'une même face.** $A$ et $M$ sont dans la face avant : on trace $[AM]$. $A$ et $C$ sont dans la face du dessous : on trace $[AC]$, en tirets.`,
          r`**Utiliser les faces parallèles.** Sur la face du dessus, on trace la parallèle à $(AC)$ passant par $M$. Elle coupe $[FG]$ en $N$, avec $FN = FM = 3$ cm.`,
          r`**Fermer la figure.** On trace $[NC]$, dans la face de droite. La section est le trapèze $ACNM$.`,
          r`**Passer en vraie grandeur.** Avec Pythagore dans chaque face : $AC = 9\sqrt{2}$ cm, $MN = 3\sqrt{2}$ cm et $AM = CN = \sqrt{9^2 + 6^2} = \sqrt{117}$ cm.`
        ]
      },
      {
        title: 'Méthode : Étudier la section oblique d\'un cylindre',
        example: r`Un tube de diamètre $9$ cm est coupé en biais. Le point le plus bas $P$ est à $4$ cm du sol, le plus haut $Q$ à $16$ cm. Décrire la section.
` + OBLIQUE,
        steps: [
          r`**Reconnaître l'ellipse.** Le plan est incliné et évite les bases. Le petit axe est le diamètre : $9$ cm.`,
          r`**Dessiner le profil.** Le grand axe $[PQ]$ est l'hypoténuse d'un triangle rectangle de côtés $9$ cm et $16 - 4 = 12$ cm.`,
          r`**Calculer le grand axe.** $PQ = \sqrt{9^2 + 12^2} = \sqrt{225} = 15$ cm.`,
          r`**Trouver l'inclinaison.** L'angle $\alpha$ avec la base vérifie $\tan(\alpha) = \dfrac{12}{9}$, ou $\cos(\alpha) = \dfrac{9}{15}$ : $\alpha \approx 53^\circ$.`
        ]
      },
      {
        title: 'Méthode : Dessiner un cercle en perspective',
        example: r`Un cercle touche les quatre côtés de la face horizontale $ABCD$ d'un cube. Dessiner son image.
` + ROND,
        steps: [
          r`**Dessiner le cadre.** On trace le parallélogramme $ABCD$ et ses diagonales. Elles se coupent en $O$.`,
          r`**Placer les quatre contacts.** Ce sont les milieux des côtés.`,
          r`**Placer quatre autres points.** Sur chaque demi-diagonale, on prend $0{,}7$ fois sa longueur, en partant de $O$.`,
          r`**Tracer l'ellipse.** La courbe passe par les huit points et touche les côtés sans les traverser.`
        ]
      },
      {
        title: 'Méthode : Circonscrire un parallélogramme à une ellipse',
        example: r`Une ellipse de centre $O$ est tracée. Construire un parallélogramme dont elle touche les quatre côtés.
` + CIRCONSCRIT,
        steps: [
          r`**Tracer un diamètre.** On choisit une droite passant par $O$. Elle coupe l'ellipse en $R$ et $S$.`,
          r`**Tracer deux tangentes.** En $R$ et en $S$, elles sont parallèles.`,
          r`**Tracer le second diamètre.** La parallèle à ces tangentes passant par $O$ donne $U$ et $V$.`,
          r`**Fermer le cadre.** Les tangentes en $U$ et en $V$ sont parallèles à $(RS)$ : elles donnent les deux autres côtés.`
        ]
      }
    ],
    traps: [
      r`**Confondre les deux angles.** Dans un octogone, $45^\circ$ au centre, mais $135^\circ$ entre deux côtés.`,
      r`**S'arrêter au motif voisin.** Si un motif sur deux est retourné, la translation en saute un.`,
      r`**Mesurer sur la perspective.** Longueurs et angles y sont faux, sauf dans une face parallèle à la feuille.`,
      r`**Relier deux points au hasard.** Un côté de section joint deux points d'une **même face** du cube.`
    ],
    recap: [
      r`Angle au centre : $\dfrac{360^\circ}{n}$. Angle entre deux côtés : $180^\circ - \dfrac{360^\circ}{n}$. Hexagone : côté = rayon.`,
      r`Un miroir échange gauche et droite, ou haut et bas ; un demi-tour échange les deux.`,
      r`Autour d'un sommet de pavage : $360^\circ$.`,
      r`Tangente en $T$ : perpendiculaire au rayon $[OT]$.`,
      r`$MN^2$ : somme des carrés des trois différences de coordonnées.`,
      r`Perspective cavalière : milieux et parallèles conservés, longueurs et angles non.`,
      r`Un plan coupe deux faces parallèles selon deux segments parallèles.`,
      r`Cylindre coupé : cercle, rectangle ou ellipse.`
    ],
    flashcards: avant.flashcards
  };
})();
