/**
 * Cours G7 (3e) : triangles semblables. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures, un angle garde sa couleur et son nombre d'arcs : un arc rouge, deux arcs bleus, trois arcs verts.
 * Un côté colorié porte la couleur de l'angle qui lui fait face : deux côtés de même couleur sont homologues.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, rect, cercle, L, T, point, nom, cote, droit, angle, fleche } = window.MathsGenerators.atelierFigures;
  const TEINTES = [C.encre, C.rouge, C.bleu, C.vert], AIDE = { c: C.gris, w: 1.5, d: '5 4' }, LEGENDE = { t: 13, c: C.gris };
  const rad = (d) => d * Math.PI / 180;
  const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  const centre = (P) => [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  /** Triangle d'angles a et b (en degrés) à ses deux premiers sommets, distants de c pixels ; y vers le haut */
  const gabarit = (a, b, c) => { const u = c * Math.sin(rad(b)) / Math.sin(rad(a + b)); return [[0, 0], [c, 0], [u * Math.cos(rad(a)), u * Math.sin(rad(a))]]; };
  /** Le même, multiplié par k, retourné ou non, tourné de t degrés, puis posé : x du bord gauche, y du bord bas (y vers le bas) */
  const pose = (P, k, t, miroir, x, y) => {
    const s = Math.sin(rad(t)), c = Math.cos(rad(t)), Q = P.map(([a, b]) => { const u = (miroir ? -a : a) * k, v = b * k; return [u * c - v * s, -u * s - v * c]; });
    const dx = x - Math.min(...Q.map((p) => p[0])), dy = y - Math.max(...Q.map((p) => p[1]));
    return Q.map((p) => [p[0] + dx, p[1] + dy]);
  };
  /** Angle marqué de n arcs, avec sa couleur */
  const marque = (S, A, B, n, R) => {
    const a = Math.atan2(A[1] - S[1], A[0] - S[0]); let e = Math.atan2(B[1] - S[1], B[0] - S[0]) - a, s = '';
    while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI;
    const P = [S]; for (let i = 0; i <= 10; i++) P.push([S[0] + R * Math.cos(a + e * i / 10), S[1] + R * Math.sin(a + e * i / 10)]);
    for (let i = 0; i < n; i++) s += angle(S, A, B, '', { c: TEINTES[n], r: R - 4 * i });
    return polygone(P, { fond: TEINTES[n], f: 0.25, w: 0 }) + s;
  };
  /** Triangle dont les angles aux sommets 0, 1, 2 portent un, deux et trois arcs */
  const code3 = (P, R, noms) => polygone(P, { fond: C.gris, f: 0.07, w: 2.2 }) + [0, 1, 2].map((i) => marque(P[i], P[(i + 1) % 3], P[(i + 2) % 3], i + 1, R)).join('') + (noms ? P.map((S, i) => nom(S, noms[i], centre(P))).join('') : '');
  /** Côtés coloriés comme l'angle qui leur fait face */
  const cotes3 = (P) => [0, 1, 2].map((i) => trait(P[(i + 1) % 3], P[(i + 2) % 3], { c: TEINTES[i + 1], w: 3.4 })).join('');
  const sous = (P, y, s) => T((Math.min(...P.map((p) => p[0])) + Math.max(...P.map((p) => p[0]))) / 2, y, s, LEGENDE);

  // Trois triangles semblables : départ, plus petit et tourné, plus grand et retourné
  const TROIS = (() => {
    const G = gabarit(30, 50, 102), D = pose(G, 1, 0, false, 0, 88), P = pose(G, 0.8, 105, false, 119, 88), M = pose(G, 1.45, 0, true, 180, 88);
    return fig('Trois triangles de tailles différentes. Dans chacun, un angle de 30° est marqué d\'un arc rouge, un angle de 50° de deux arcs bleus et un angle de 100° de trois arcs verts. Par rapport au premier, le deuxième est plus petit et il a tourné ; le troisième est plus grand et il est retourné, comme dans un miroir.',
      code3(D, 20) + code3(P, 17) + code3(M, 24) + sous(D, 110, 'départ') + sous(P, 110, 'tourné') + sous(M, 110, 'retourné'));
  })();

  // Un seul angle de même mesure
  const UN_SEUL = (() => {
    const P = pose(gabarit(40, 60, 128), 1, 0, false, 0, 84), Q = pose(gabarit(40, 110, 74), 1, 0, false, 186, 84);
    return fig('Deux triangles de formes différentes. Chacun a un angle de 40°, en bas à gauche. Les autres angles sont différents : le second triangle est bien plus penché que le premier.',
      [P, Q].map((S) => polygone(S, { fond: C.gris, f: 0.07, w: 2.2 }) + marque(S[0], S[1], S[2], 1, 24) + angle(S[0], S[1], S[2], '40°', { r: 24 })).join(''));
  })();

  // Sommets et côtés homologues : le côté du bas n'est pas le même
  const HOMOLOGUES = (() => {
    const G = gabarit(35, 60, 134), P = pose(G, 1, 0, false, 0, 94), Q = pose(G, 0.9, 145, false, 186, 94);
    return fig('Deux triangles aux angles deux à deux égaux. Un arc rouge en A et en E, deux arcs bleus en B et en F, trois arcs verts en C et en D. Les côtés [BC] et [FD] sont rouges, [AC] et [ED] sont bleus, [AB] et [EF] sont verts. En bas, on voit [AB] pour le premier triangle, mais [ED] pour le second.',
      code3(P, 22) + cotes3(P) + P.map((S, i) => nom(S, 'ABC'[i], centre(P))).join('') + code3(Q, 21) + cotes3(Q) + Q.map((S, i) => nom(S, 'EFD'[i], centre(Q))).join(''));
  })();

  // Pourquoi les côtés sont proportionnels : on glisse le petit triangle dans un coin du grand
  const GLISSER = (() => {
    const G = gabarit(35, 60, 180), k = 0.55, P = pose(G, 1, 0, false, 126, 110), q = [P[0], P[1], P[2]].map((S) => [P[0][0] + k * (S[0] - P[0][0]), P[0][1] + k * (S[1] - P[0][1])]), Q = pose(G, k, 145, false, 0, 86);
    return fig('À gauche, le petit triangle EFD. Une flèche montre qu\'on le glisse dans le coin A du grand triangle ABC : E vient sur A, F sur le côté [AB] et D sur le côté [AC]. Les angles en F et en B, marqués de deux arcs, sont égaux ; les droites (FD) et (BC) sont parallèles.',
      polygone(Q, { fond: C.orange, f: 0.25, w: 2 }) + marque(Q[1], Q[2], Q[0], 2, 16) + marque(Q[0], Q[1], Q[2], 1, 20) + Q.map((S, i) => nom(S, 'EFD'[i], centre(Q))).join('')
      + polygone(P, { fond: C.gris, f: 0.07, w: 2.2 }) + polygone(q, { fond: C.orange, f: 0.25, w: 2 }) + marque(P[0], P[1], P[2], 1, 22) + marque(P[1], P[2], P[0], 2, 20) + marque(q[1], q[2], q[0], 2, 18)
      + trait(q[1], q[2], { c: C.violet, w: 3.4 }) + trait(P[1], P[2], { c: C.violet, w: 3.4 }) + fleche([78, 54], [142, 74], { c: C.gris, w: 2 })
      + T(P[0][0] - 4, P[0][1] + 18, 'A = E', { g: 700, h: 1 }) + T(q[1][0], q[1][1] + 18, 'F', { g: 700, h: 1 }) + T(P[1][0] + 4, P[1][1] + 18, 'B', { g: 700, h: 1 }) + T(q[2][0] - 8, q[2][1] - 7, 'D', { g: 700, h: 1 }) + T(P[2][0], P[2][1] - 8, 'C', { g: 700, h: 1 }));
  })();

  // La bouée : le petit triangle dessiné sur une feuille et le vrai
  const BOUEE = (() => {
    const F = pose(gabarit(80, 60, 58), 1, 0, false, 22, 122), V = pose(gabarit(80, 60, 108), 1, 0, false, 172, 150);
    return fig('À gauche, sur une feuille, un petit triangle : sa base mesure 5 cm, un autre côté 7,7 cm. À droite, la situation réelle : deux piquets P et Q, distants de 50 m sur la plage, et une bouée au large. Les angles sont les mêmes : 80° en P, marqué d\'un arc, et 60° en Q, marqué de deux arcs. La distance de Q à la bouée est cherchée. Les deux dessins ne sont pas à la même échelle.',
      rect(0, 22, 112, 128, { fond: C.fond, f: 1, c: C.gris, w: 1.4 }) + T(56, 14, 'sur la feuille', LEGENDE) + polygone(F, { fond: C.gris, f: 0.07, w: 2 }) + marque(F[0], F[1], F[2], 1, 15) + marque(F[1], F[2], F[0], 2, 15)
      + T(51, 141, '5 cm', { g: 700, t: 13 }) + T(66, 82, '7,7 cm', { a: 'start', t: 13, g: 700, h: 1 })
      + rect(140, 0, 190, 118, { fond: C.bleu, f: 0.12, w: 0 }) + rect(140, 118, 190, 56, { fond: C.orange, f: 0.18, w: 0 }) + polygone(V, { fond: C.gris, f: 0.07, w: 2 }) + marque(V[0], V[1], V[2], 1, 20) + marque(V[1], V[2], V[0], 2, 20)
      + cercle(V[2][0], V[2][1], 6, { fond: C.orange, f: 1, c: C.rouge, w: 2 }) + T(V[2][0] + 12, V[2][1] + 6, 'bouée', { a: 'start', t: 13, g: 700 }) + point(V[0]) + point(V[1]) + T(V[0][0] - 12, 164, 'P', { g: 700 }) + T(V[1][0] + 12, 164, 'Q', { g: 700 })
      + T((V[0][0] + V[1][0]) / 2, 168, '50 m', { g: 700 }) + cote(V[1], V[2], '?', V[0], { c: C.rouge, g: 700, t: 17 }));
  })();

  // La hauteur d'un triangle rectangle : trois triangles semblables
  const HAUTEUR = (() => {
    const B = [0, 130], S = [262, 130], b = rad(54), A = [262 * Math.cos(b) ** 2, 130 - 262 * Math.cos(b) * Math.sin(b)], H = [A[0], 130];
    return fig('Triangle ABC rectangle en A. H est le pied de la hauteur issue de A, sur le côté [BC]. Les angles en B et en A du triangle ACH sont marqués d\'un arc rouge. Les angles en C et en A du triangle ABH sont marqués de deux arcs bleus.',
      polygone([A, B, H], { fond: C.orange, f: 0.2, w: 0 }) + polygone([A, H, S], { fond: C.violet, f: 0.16, w: 0 }) + polygone([A, B, S], { w: 2.2 }) + trait(A, H, { w: 2.2 }) + droit(H, A, S, { c: C.gris })
      + marque(B, A, S, 1, 24) + marque(S, B, A, 2, 28) + marque(A, B, H, 2, 26) + marque(A, H, S, 1, 26)
      + T(A[0], A[1] - 9, 'A', { g: 700 }) + T(-9, 145, 'B', { g: 700 }) + T(271, 145, 'C', { g: 700 }) + T(H[0], 149, 'H', { g: 700 }));
  })();

  // Un grand triangle de coefficient 4 : 16 petits triangles
  const PAVAGE = (() => {
    const u = 40, h = 33, n = 4, O = [230, 12], S = (l, j) => [O[0] - l * u / 2 + j * u, O[1] + l * h]; let s = '';
    for (let l = 0; l < n; l++) for (let j = 0; j <= l; j++) {
      s += polygone([S(l, j), S(l + 1, j), S(l + 1, j + 1)], { fond: l ? C.bleu : C.rouge, f: l ? 0.16 : 0.45, w: 1.3 });
      if (j < l) s += polygone([S(l, j), S(l, j + 1), S(l + 1, j + 1)], { fond: C.bleu, f: 0.05, w: 1.3 });
    }
    return fig('À gauche, un petit triangle rouge. À droite, un triangle de même forme dont les côtés sont quatre fois plus longs. Il est partagé en quatre rangées de 1, 3, 5 et 7 petits triangles identiques au premier, soit 16.',
      polygone([[60, 111], [40, 144], [80, 144]], { fond: C.rouge, f: 0.45, w: 1.8 }) + s + polygone([S(0, 0), S(4, 0), S(4, 4)], { w: 2.4 }) + T(60, 164, 'côtés : 1', { t: 13 }) + T(230, 164, 'côtés : 4', { t: 13 }));
  })();

  // Méthode 1 : par les angles (angles et longueurs à l'échelle)
  const PAR_ANGLES = (() => {
    const G = gabarit(42, 75, 6), P = pose(G, 16.5, 0, false, 0, 98), Q = pose(G, 16.5 * 1.4, 180, false, 152, 114), a = (S, i, s, c) => angle(S[i], S[(i + 1) % 3], S[(i + 2) % 3], s, { c, r: 18 });
    return fig('Triangle ABC : angle de 42° en A, angle de 75° en B, AB = 6 cm et AC = 6,5 cm. Triangle MNP, tourné d\'un demi-tour : angle de 42° en N, angle de 63° en M, NP = 8,4 cm ; la longueur MN est cherchée.',
      polygone(P, { fond: C.gris, f: 0.07, w: 2.2 }) + polygone(Q, { fond: C.gris, f: 0.07, w: 2.2 }) + a(P, 0, '42°', C.rouge) + a(P, 1, '75°', C.bleu) + a(Q, 0, '42°', C.rouge) + a(Q, 2, '63°', C.vert)
      + cote(P[0], P[1], '6 cm', P[2]) + cote(P[0], P[2], '6,5 cm', P[1]) + cote(Q[0], Q[1], '8,4 cm', Q[2]) + cote(Q[0], Q[2], '?', Q[1], { c: C.rouge, g: 700, t: 17 })
      + P.map((S, i) => nom(S, 'ABC'[i], centre(P))).join('') + Q.map((S, i) => nom(S, 'NPM'[i], centre(Q))).join(''));
  })();

  // Méthode 3 : un angle commun ; à droite, les deux triangles redessinés dans le même sens
  const COMMUN = (() => {
    const e = Math.acos((14 * 14 + 10 * 10 - 81) / 280), u = 10.4, F = [14 * u, 0], g = [10 * u * Math.cos(e), -10 * u * Math.sin(e)], K = [6 * u, 0], H = [g[0] * 0.84, g[1] * 0.84], dy = 80;
    const bas = (P) => [P[0], P[1] + dy], E = bas([0, 0]), [f, G, k, h] = [F, g, K, H].map(bas), v = 6.2, x0 = 196;
    const gE = [x0, 58], gG = [x0 + 10 * v, 58], gF = [x0 + 14 * v * Math.cos(e), 58 - 14 * v * Math.sin(e)], pE = [x0, 122], pK = [x0 + 6 * v, 122], pH = [x0 + 8.4 * v * Math.cos(e), 122 - 8.4 * v * Math.sin(e)];
    const N = { g: 700, h: 1, t: 13 }, m = { t: 12, h: 1 };
    return fig('À gauche, le triangle EFG : K est sur [EF] et H sur [EG]. Les angles en K, dans le triangle EKH, et en G, dans le triangle EGF, sont marqués de deux arcs. À droite, les triangles EGF et EKH sont redessinés séparément, dans le même sens. Dans EGF : EG = 10 cm, EF = 14 cm, GF = 9 cm. Dans EKH : EK = 6 cm, EH et KH sont cherchées.',
      polygone([E, f, G], { fond: C.gris, f: 0.07, w: 2.2 }) + polygone([E, k, h], { fond: C.orange, f: 0.28, w: 2.2 }) + marque(k, h, E, 2, 18) + marque(G, E, f, 2, 18) + marque(E, f, G, 1, 22)
      + T(-9, dy + 9, 'E', N) + T(f[0] + 5, dy + 16, 'F', N) + T(G[0], G[1] - 8, 'G', N) + T(k[0], dy + 17, 'K', N) + T(h[0] - 9, h[1] - 6, 'H', N)
      + polygone([gE, gG, gF], { fond: C.gris, f: 0.07, w: 2 }) + polygone([pE, pK, pH], { fond: C.orange, f: 0.28, w: 2 }) + marque(gE, gG, gF, 1, 18) + marque(gG, gF, gE, 2, 13) + marque(pE, pK, pH, 1, 18) + marque(pK, pH, pE, 2, 12)
      + T(gE[0] - 8, 63, 'E', N) + T(gG[0] + 6, 72, 'G', N) + T(gF[0] + 9, gF[1] + 4, 'F', N) + T(pE[0] - 8, 127, 'E', N) + T(pK[0] + 9, 133, 'K', N) + T(pH[0] + 10, pH[1] + 6, 'H', N)
      + T(x0 + 5 * v, 74, '10', m) + T(gE[0] + 5.2 * v, gF[1] + 14, '14', m) + T(gG[0] + 13, 40, '9', m) + T(x0 + 3 * v, 138, '6', m));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES.G7 || {};
  window.MATHS_COURSES.G7 = {
    title: 'G7 : Triangles semblables',
    domain: 'Espace et Géométrie',
    intro: r`Depuis la plage, on voit une bouée au large. À quelle distance est-elle ? On plante deux piquets dans le sable et, depuis chacun, on mesure l'angle entre l'autre piquet et la bouée. Puis on dessine sur une feuille un petit triangle qui a les mêmes angles.

**La question du chapitre :** quand deux triangles ont les mêmes angles, que sait-on de leurs côtés ?`,
    prerequis: [
      { id: '5G3', pour: 'calculer le troisième angle d\'un triangle' },
      { id: '4G2', pour: 'reconnaître deux triangles égaux' },
      { id: 'G1', pour: 'écrire l\'égalité de Thalès' },
      { id: 'G3', pour: 'utiliser le rapport $k$ d\'un agrandissement' }
    ],
    objectives: [
      'Démontrer que deux triangles sont semblables, par les angles ou par les côtés.',
      'Associer les sommets et les côtés homologues.',
      'Calculer une longueur avec le coefficient $k$.',
      'Trouver des triangles semblables sans droites parallèles.',
      'Passer des longueurs aux aires, et des aires aux longueurs.'
    ],
    keyPoints: [
      {
        title: '1. La même forme, pas toujours la même taille',
        content: r`On agrandit un triangle, on le tourne, on le retourne. Qu'est-ce qui ne change pas ? Ses **angles**.

:::definition Triangles semblables
Deux triangles sont **semblables** quand leurs angles sont deux à deux de même mesure.
:::

` + TROIS + r`

Un arc marque $30^\circ$, deux arcs $50^\circ$, trois arcs $100^\circ$ : ces trois triangles sont semblables.

:::remarque Semblables ou égaux ?
Deux triangles **égaux** (4G2) ont les mêmes angles **et** les mêmes longueurs : ils sont semblables. L'inverse est faux : la taille peut changer.
:::`
      },
      {
        title: '2. Deux angles suffisent',
        content: r`La somme des angles d'un triangle vaut $180^\circ$. Quand on en connaît deux, le troisième est fixé.

:::propriete
Si **deux** angles d'un triangle ont les mêmes mesures que deux angles d'un autre, alors ces triangles sont semblables.
:::

:::exemple
Un triangle a des angles de $37^\circ$ et $85^\circ$, un autre de $85^\circ$ et $58^\circ$.
Dans le premier, le troisième angle mesure $180 - 37 - 85 = 58$ degrés. Les deux triangles ont donc des angles de $85^\circ$ et $58^\circ$ : ils sont semblables.
:::

Un seul angle ne suffit pas :

` + UN_SEUL + r`

:::question Deux triangles rectangles ont chacun un angle de $28^\circ$. Sont-ils semblables ?
Oui : ils ont aussi chacun un angle de $90^\circ$. Cela fait deux angles.
:::`
      },
      {
        title: '3. Associer les sommets, puis les côtés',
        content: r`:::definition Homologues
Deux sommets sont **homologues** quand leurs angles ont la même mesure. Deux côtés homologues joignent des sommets homologues : ils sont **en face** d'angles de même mesure.
:::

` + HOMOLOGUES + r`

:::methode Écrire les noms dans le même ordre
• Un arc : $A$ et $E$. Deux arcs : $B$ et $F$. Trois arcs : $C$ et $D$. On écrit $ABC$ et $EFD$.
• On lit les côtés dans les noms : $[AB]$ et $[EF]$ ; $[BC]$ et $[FD]$ ; $[AC]$ et $[ED]$.
:::

:::attention
La place ne compte pas : les deux côtés du bas, $[AB]$ et $[ED]$, ne sont pas homologues.
:::`
      },
      {
        title: '4. Des côtés proportionnels',
        content: r`:::propriete
Si deux triangles sont semblables, alors les longueurs de leurs côtés homologues sont **proportionnelles**. On passe de l'un à l'autre en **multipliant** par un même nombre $k$, le **coefficient**.
:::

Dans l'ordre des sommets homologues, $ABC$ et $EFD$ :
$$\frac{EF}{AB} = \frac{FD}{BC} = \frac{ED}{AC} = k$$

On divise une longueur de $EFD$ (arrivée) par son homologue dans $ABC$ (départ). Si $k > 1$, c'est un agrandissement ; si $k < 1$, une réduction ; si $k = 1$, les triangles sont égaux.

` + GLISSER + r`

**Pourquoi ?** On glisse le petit triangle dans un coin du grand, $E$ sur $A$, en le retournant si besoin. Les angles en $F$ et en $B$ sont égaux, donc $(FD)$ et $(BC)$ sont parallèles. On applique le théorème de Thalès (G1).

:::exemple La bouée
` + BOUEE + r`

Mêmes angles : les triangles sont semblables. La base passe de $5$ cm à $50$ m, soit $5\,000$ cm. Donc $k = 1\,000$. De $Q$ à la bouée, il y a environ $7{,}7 \times 1\,000 = 7\,700$ cm, soit $77$ m.
:::

:::question Un côté passe de $5$ cm à $8$ cm. Un côté de $10$ cm passe-t-il à $13$ cm ?
Non : on multiplie, on n'ajoute pas. $k = 8 \div 5 = 1{,}6$ et $10 \times 1{,}6 = 16$ cm.
:::`
      },
      {
        title: '5. Reconnaître avec les trois côtés',
        content: r`Sans angle, on compare les longueurs.

:::propriete Réciproque (admise)
Si les longueurs des côtés de deux triangles sont proportionnelles, alors ces triangles sont semblables.
:::

:::exemple
On range les longueurs et on calcule **trois** quotients.

| | petit | moyen | grand |
|---|---|---|---|
| 1er triangle | $6$ cm | $7$ cm | $10$ cm |
| 2e triangle | $9$ cm | $10{,}5$ cm | $15$ cm |
| quotient | $1{,}5$ | $1{,}5$ | $1{,}5$ |

Ils sont égaux : les triangles sont semblables.
:::

:::contre-exemple On ajoute $3$ cm à chaque côté
Côtés $6$, $7$, $10$, puis $9$, $10$, $13$ : $\dfrac{9}{6} = 1{,}5$ mais $\dfrac{10}{7} \approx 1{,}43$. Les triangles ne sont pas semblables.
:::`
      },
      {
        title: '6. Avec ou sans droites parallèles',
        content: r`**Avec des parallèles**, deux cas déjà connus :
• les deux triangles d'une configuration de **Thalès** (G1) ;
• un triangle et son image par une **homothétie** (G3).

**Sans parallèles**, on cherche deux paires d'angles égaux : un angle commun, des angles droits, des angles opposés par le sommet.

:::exemple La hauteur d'un triangle rectangle
` + HAUTEUR + r`

$ABC$ est rectangle en $A$.
• $HBA$ est rectangle en $H$ et partage l'angle en $B$ avec $ABC$.
• $HAC$ est rectangle en $H$ et partage l'angle en $C$ avec $ABC$.
Ces trois triangles sont donc semblables.
:::`
      },
      {
        title: '7. Périmètre, aire, volume',
        content: r`On multiplie les côtés d'un triangle par $4$ :

` + PAVAGE + r`

Le grand contient $1 + 3 + 5 + 7 = 16$ petits triangles : l'aire est multipliée par $4^2$, pas par $4$.

:::propriete
Quand les longueurs sont multipliées par $k$, le périmètre aussi. L'aire est multipliée par $k^2$, et le volume d'un solide par $k^3$ (G3).
:::

:::exemple
Un triangle a un périmètre de $16$ cm et une aire de $12$ cm². Avec $k = 1{,}5$, on obtient $16 \times 1{,}5 = 24$ cm et $12 \times 1{,}5^2 = 27$ cm².
:::

:::methode Des aires aux longueurs
Deux triangles semblables ont des aires de $25$ et $36$ cm². On calcule $k^2 = \dfrac{36}{25} = 1{,}44$, puis $k = \sqrt{1{,}44} = 1{,}2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Modèle de rédaction (brevet) : Démontrer que deux triangles sont semblables par les angles et calculer une longueur',
        example: r`Démontrer que les triangles $ABC$ et $MNP$ sont semblables, puis calculer $MN$.

` + PAR_ANGLES,
        steps: [
          r`**Calculer le troisième angle.** Dans $MNP$ : $180 - 42 - 63 = 75$, donc $\widehat{P} = 75^\circ$.`,
          r`**Citer deux paires d'angles égaux.** $\widehat{A} = \widehat{N}$ et $\widehat{B} = \widehat{P}$. Les triangles $ABC$ et $MNP$ ont deux angles de même mesure : ils sont semblables.`,
          r`**Écrire les sommets dans le même ordre.** $A$ avec $N$, $B$ avec $P$, $C$ avec $M$ : $ABC$ et $NPM$.`,
          r`**Écrire l'égalité des quotients.** On la lit dans les noms :
$$\frac{NP}{AB} = \frac{PM}{BC} = \frac{NM}{AC}$$`,
          r`**Calculer.** $k = \dfrac{NP}{AB} = \dfrac{8{,}4}{6} = 1{,}4$, donc $MN = 1{,}4 \times 6{,}5 = 9{,}1$ cm.`,
          r`**Contrôler.** $MNP$ est le plus grand, et $9{,}1 > 6{,}5$.`
        ]
      },
      {
        title: 'Méthode : Modèle de rédaction (brevet) : Démontrer que deux triangles sont semblables grâce aux côtés',
        example: r`$AB = 7$ cm, $BC = 5$ cm, $AC = 8$ cm ; $RS = 6{,}4$ cm, $ST = 5{,}6$ cm, $RT = 4$ cm. Les triangles $ABC$ et $RST$ sont-ils semblables ? Si oui, quel angle a la même mesure que $\widehat{B}$ ?`,
        steps: [
          r`**Ranger les longueurs.** Dans $ABC$ : $5 < 7 < 8$. Dans $RST$ : $4 < 5{,}6 < 6{,}4$.`,
          r`**Calculer les trois quotients.** $\dfrac{RT}{BC} = \dfrac{4}{5} = 0{,}8$ ; $\dfrac{ST}{AB} = \dfrac{5{,}6}{7} = 0{,}8$ ; $\dfrac{RS}{AC} = \dfrac{6{,}4}{8} = 0{,}8$.`,
          r`**Conclure.** Les trois quotients sont égaux : les longueurs sont proportionnelles, donc les triangles sont semblables.`,
          r`**Associer les angles.** $\widehat{B}$ est en face de $[AC]$, le plus grand côté. Dans $RST$, l'angle en face du plus grand côté est $\widehat{T}$. Donc $\widehat{B} = \widehat{T}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une longueur avec un angle commun',
        example: r`$K$ est sur $[EF]$ et $H$ sur $[EG]$, avec $\widehat{EKH} = \widehat{EGF}$. On donne $EF = 14$ cm, $EG = 10$ cm, $GF = 9$ cm et $EK = 6$ cm. Calculer $EH$ et $KH$.

` + COMMUN,
        steps: [
          r`**Chercher deux angles égaux.** L'angle en $E$ est commun, et $\widehat{EKH} = \widehat{EGF}$. Les triangles $EKH$ et $EGF$ sont semblables.`,
          r`**Redessiner les deux triangles dans le même sens.** $[EK]$ correspond à $[EG]$, pas à $[EF]$.`,
          r`**Écrire l'égalité des quotients.**
$$\frac{EK}{EG} = \frac{EH}{EF} = \frac{KH}{GF}$$`,
          r`**Calculer.** $k = \dfrac{6}{10} = 0{,}6$. Donc $EH = 0{,}6 \times 14 = 8{,}4$ cm et $KH = 0{,}6 \times 9 = 5{,}4$ cm.`,
          r`**Contrôler.** $H$ est bien entre $E$ et $G$, car $8{,}4 < 10$.`
        ]
      }
    ],
    traps: [
      r`**Conclure avec un seul angle.** Il ne fixe pas la forme : il en faut deux.`,
      r`**Ajouter au lieu de multiplier.** Ajouter $3$ cm à chaque côté change la forme. On multiplie chaque côté par $k$.`,
      r`**Écrire l'égalité de Thalès sans droites parallèles.** Elle est fausse. On écrit les quotients de deux triangles semblables, dans l'ordre des sommets.`
    ],
    recap: [
      r`Semblables : même forme. Égaux : même forme **et** même taille.`,
      r`Pour conclure : deux angles de même mesure, ou trois côtés proportionnels.`,
      r`Noms écrits dans l'ordre des sommets homologues, $ABC$ et $EFD$ : $\,{\dfrac{EF}{AB} = \dfrac{FD}{BC} = \dfrac{ED}{AC} = k}$.`,
      r`Thalès, homothétie : triangles semblables.`,
      r`Longueurs $\times\,k$ ; aires $\times\,k^2$ ; volumes $\times\,k^3$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
