/**
 * Cours G4 (3e) : sphère, boule, latitude et longitude. Format : README, « Cours ». Contenu original.
 * Un méridien est ici un demi-cercle, d'un pôle à l'autre ; deux méridiens opposés forment un grand cercle.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, cercle, ellipse, ligne, polygone, rect, L, T, point, droit, angle, nom, cote, fleche } = window.MathsGenerators.atelierFigures;
  const cos = (a) => Math.cos(a * Math.PI / 180), sin = (a) => Math.sin(a * Math.PI / 180);
  const N = { g: 700, h: 1 }, B = { c: C.bleu, g: 700, h: 1 }, RO = { c: C.rouge, g: 700, h: 1 }, CACHE = { c: C.gris, w: 1.3, d: '4 4' }, O = [0, 0];
  const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  const suite = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  /** Point à la distance d de O, dans la direction a (en degrés, vers le haut) */
  const vers = (d, a) => [d * cos(a), -d * sin(a)];

  /** Globe de rayon R, vu en face de la latitude p0 et de la longitude l0 : place un point, trace une ligne (pointillée derrière) */
  const globe = (R, p0, l0) => {
    const P = (p, l) => [R * cos(p) * sin(l - l0), -R * (cos(p0) * sin(p) - sin(p0) * cos(p) * cos(l - l0)), sin(p0) * sin(p) + cos(p0) * cos(p) * cos(l - l0) > -1e-9];
    const trace = (f, o, derriere) => {
      const pts = suite(120, f).map((x) => P(...x)); let s = '', bout = [pts[0]];
      const pose = () => { if (bout.length > 1 && (bout[1][2] || derriere)) s += ligne(bout, bout[1][2] ? o : { c: o.c, w: 1.2, d: '4 4' }); };
      for (let i = 1; i < pts.length; i++) { if (i > 1 && pts[i][2] !== pts[i - 1][2]) { pose(); bout = [pts[i - 1]]; } bout.push(pts[i]); }
      pose(); return s;
    };
    return { P, trace, parallele: (p, o, derriere) => trace((t) => [p, l0 - 180 + 360 * t], o, derriere), meridien: (l, o, derriere) => trace((t) => [-90 + 180 * t, l], o, derriere) };
  };

  // Trois points à des distances différentes du centre ; 20 pixels par centimètre
  const POINTS = (() => {
    const A = vers(90, 50), I = vers(60, 165), E = vers(140, -14);
    return fig('Boule de centre O. Le point A est sur le bord de la boule, avec OA = 4,5 cm. Le point B est à l\'intérieur, avec OB = 3 cm. Le point C est à l\'extérieur, avec OC = 7 cm.',
      cercle(0, 0, 90, { fond: C.bleu, f: 0.1 }) + ellipse(0, 0, 90, 22, CACHE) + trait(O, A, { c: C.rouge }) + trait(O, I, { c: C.bleu }) + trait(O, E, { c: C.gris, w: 1.6 })
      + point(O) + point(A) + point(I) + point(E) + T(-3, 19, 'O', N) + nom(A, 'A', O) + nom(I, 'B', O) + nom(E, 'C', O)
      + cote(O, A, '4,5 cm', [90, 0], RO) + cote(O, I, '3 cm', [-40, 60], B) + cote(O, E, '7 cm', [60, -60]));
  })();

  // Section par un plan ; 15,4 pixels par centimètre : OH = 2,5 cm, OM = 6,5 cm
  const SECTION = (() => {
    const y = -38.5, H = [0, y], M = [92.3, y];
    return fig('Sphère de centre O coupée par un plan, dessiné comme un parallélogramme. La section est un cercle rouge de centre H, situé au-dessus de O. M est un point de ce cercle. Le triangle OHM est rectangle en H, avec OH = 2,5 cm et OM = 6,5 cm.',
      polygone([[-140, y + 32], [100, y + 32], [140, y - 32], [-100, y - 32]], { fond: C.gris, f: 0.14, c: C.gris, w: 1.2 }) + cercle(0, 0, 100, { fond: C.bleu, f: 0.08 }) + ellipse(0, y, 92.3, 23, { fond: C.rouge, f: 0.16, c: C.rouge })
      + trait(O, H, { c: C.bleu, w: 2.2 }) + trait(H, M, { c: C.rouge, w: 2.2 }) + trait(O, M, { w: 2.2 }) + droit(H, O, M) + point(O) + point(H) + point(M)
      + T(-3, 19, 'O', N) + T(-11, y - 5, 'H', N) + T(107, y + 1, 'M', N) + T(-8, y / 2 + 5, '2,5 cm', Object.assign({ a: 'end' }, B)) + T(66, y / 2 + 16, '6,5 cm', N));
  })();

  // Demi-boule, et cylindre creusé d'un cône, coupés à la même hauteur
  const ARCHIMEDE = (() => {
    const R = 66, h = 36, e = 0.26, x = 84, arc = (cx, cy, rx, ry, a, b) => suite(24, (t) => [cx + rx * cos(a + (b - a) * t), cy - ry * sin(a + (b - a) * t)]);
    const base = (cx) => ligne(arc(cx, 0, R, R * e, 180, 360)) + ligne(arc(cx, 0, R, R * e, 0, 180), CACHE), TR = { fond: C.rouge, f: 0.32, c: C.rouge };
    return fig('Deux solides posés sur le même plan. À gauche, une demi-boule de rayon R. À droite, un cylindre de rayon R et de hauteur R, dans lequel on a creusé un cône, la pointe en bas. On les coupe à la même hauteur h : à gauche, la tranche rouge est un disque ; à droite, c\'est un anneau.',
      polygone([...arc(-x, 0, R, R, 0, 180), ...arc(-x, 0, R, R * e, 180, 360)], { fond: C.bleu, f: 0.1, w: 0 }) + ligne(arc(-x, 0, R, R, 0, 180)) + base(-x) + ellipse(-x, -h, Math.sqrt(R * R - h * h), 55 * e, TR)
      + rect(x - R, -R, 2 * R, R, { fond: C.bleu, f: 0.1, w: 0 }) + L(x - R, 0, x - R, -R) + L(x + R, 0, x + R, -R) + base(x) + ellipse(x, -R, R, R * e)
      + ellipse(x, -h, R, R * e, TR) + ellipse(x, -h, h, h * e, { fond: C.fond, f: 1, c: C.rouge }) + trait([x, 0], [x - R, -R], CACHE) + trait([x, 0], [x + R, -R], CACHE)
      + fleche([7, 0], [7, -h], { w: 1.6 }) + L(1, 0, 13, 0, { w: 1.6 }) + T(0, -h / 2 + 6, 'h', { a: 'end', g: 700 }) + T(-x, 38, 'demi-boule') + T(x, 38, 'cylindre creusé') + T(x, 55, 'd\'un cône'));
  })();

  // Latitude et longitude du point M (40° N ; 50° E)
  const GLOBE = (() => {
    const g = globe(112, 22, 28), P = g.P, M = P(40, 50), No = P(90, 0), eq = suite(10, (t) => P(0, 50 * t)), me = suite(10, (t) => P(40 * t, 50));
    return fig('Globe de centre O. L\'équateur en trait plein, le méridien de Greenwich à gauche, le méridien rouge de M à droite, le parallèle bleu de M au nord de l\'équateur. L\'angle bleu, entre l\'équateur et M, mesure 40°. L\'angle rouge, entre le méridien de Greenwich et celui de M, mesure 50°.',
      cercle(0, 0, 112, { fond: C.bleu, f: 0.05 }) + g.parallele(0, { w: 2 }, true) + g.parallele(40, { c: C.bleu, w: 2 }, true) + g.meridien(0, { w: 2 }) + g.meridien(50, { c: C.rouge, w: 2 })
      + polygone([O, ...eq], { fond: C.rouge, f: 0.22, c: C.rouge, w: 1.2 }) + polygone([O, ...me], { fond: C.bleu, f: 0.22, c: C.bleu, w: 1.2 }) + L(No[0], No[1], No[0], No[1] - 14) + point(O) + point(M) + point(No)
      + T(6, No[1] - 12, 'pôle Nord', { a: 'start', g: 700 }) + T(-11, -3, 'O', N) + T(M[0] + 14, M[1] - 6, 'M', N) + T(me[5][0] * 0.72, me[5][1] * 0.72 + 5, '40°', B) + T(eq[5][0] * 0.62, eq[5][1] * 0.62 + 8, '50°', RO)
      + T(-76, 58, 'équateur', { h: 1, t: 13 }) + T(-24, 131, 'méridien de Greenwich', { t: 13 }));
  })();

  // Trois villes d'un même méridien, Terre vue en coupe
  const COUPE = (() => {
    const R = 82, S = vers(R, 60), K = vers(R, 30), D = vers(R, -30), part = (a, b, ray, c) => polygone([O, ...suite(8, (t) => vers(ray, a + (b - a) * t))], { fond: c, f: 0.25, c, w: 1.2 });
    const ville = (P, s) => T(P[0] + 11, P[1] + 4, s, { a: 'start', g: 700 });
    return fig('La Terre coupée le long d\'un méridien : un cercle de centre O, l\'équateur horizontal, l\'axe des pôles vertical. Trois villes sur le bord droit : Saint-Pétersbourg à 60° au nord de l\'équateur, Le Caire à 30° au nord, Durban à 30° au sud. L\'angle bleu entre les deux premières mesure 30°. L\'angle rouge entre Le Caire et Durban mesure 60°.',
      cercle(0, 0, R, { fond: C.bleu, f: 0.05 }) + L(0, -R - 8, 0, R + 8, CACHE) + L(-R, 0, R, 0, { w: 1.6 }) + part(30, 60, 58, C.bleu) + part(-30, 30, 40, C.rouge) + trait(O, S, { w: 1.4 }) + trait(O, K, { w: 1.4 }) + trait(O, D, { w: 1.4 })
      + point(O) + point(S) + point(K) + point(D) + T(-11, 17, 'O', N) + T(0, -R - 15, 'pôle Nord', { t: 13 }) + T(-R + 3, -7, 'équateur', { a: 'start', t: 13 }) + T(...vers(44, 45).map((v, i) => v + 5 * i), '30°', B) + T(24, 17, '60°', RO)
      + ville(S, 'Saint-Pétersbourg, 60° N') + ville(K, 'Le Caire, 30° N') + ville(D, 'Durban, 30° S'));
  })();

  // De Madrid à Pékin : le long du parallèle, ou d'un grand cercle
  const ROUTES = (() => {
    const g = globe(116, 59, 56), F = { c: C.gris, w: 0.8 }, M = g.P(40, -4), K = g.P(40, 116), V = g.P(56, 38), No = g.P(90, 0);
    const grand = (t) => { const l = -4 + 120 * t; return [Math.atan(Math.tan(40 * Math.PI / 180) / cos(60) * cos(l - 56)) * 180 / Math.PI, l]; };
    return fig('Globe vu du dessus de la Russie. Madrid à gauche et Pékin à droite sont sur le parallèle 40° N. Le chemin bleu suit ce parallèle et s\'incurve vers le sud. Le chemin rouge suit un grand cercle : il est droit sur la figure, plus court, et passe près de Moscou, bien plus au nord.',
      cercle(0, 0, 116, { fond: C.bleu, f: 0.05 }) + [0, 20, 40, 60, 80].map((p) => g.parallele(p, F)).join('') + Array.from({ length: 12 }, (_, i) => g.meridien(30 * i, F)).join('')
      + g.trace((t) => [40, -4 + 120 * t], { c: C.bleu, w: 3.4 }) + g.trace(grand, { c: C.rouge, w: 3.4 }) + point(M) + point(K) + point(V) + point(No)
      + T(M[0] - 10, M[1] + 21, 'Madrid', N) + T(K[0] + 2, K[1] + 21, 'Pékin', N) + T(V[0] + 2, V[1] + 19, 'Moscou', Object.assign({ t: 13 }, N)) + T(No[0], No[1] - 9, 'pôle Nord', Object.assign({ t: 13 }, N)));
  })();

  // La Terre vue du dessus du pôle Nord, quand il est midi au Soleil à Greenwich
  const HEURES = (() => {
    const R = 66, deux = (x, y, a, s, t, c) => T(x, y, s, { a, t: 13 }) + T(x, y + 17, t, { a, g: 700, c });
    return fig('La Terre vue du dessus du pôle Nord. Les rayons du Soleil arrivent par la droite. Le méridien de Greenwich est face au Soleil : il y est 12 h. En tournant vers l\'Est, dans le sens inverse des aiguilles d\'une montre : 18 h à la longitude 90° E, 0 h à 180°, du côté de la nuit, et 6 h à 90° O.',
      polygone(suite(24, (t) => vers(R, 90 + 180 * t)), { fond: C.gris, f: 0.4, w: 0 }) + cercle(0, 0, R) + Array.from({ length: 24 }, (_, i) => trait(O, vers(R, 15 * i), { c: C.gris, w: 0.7 })).join('') + L(-R, 0, R, 0, { w: 1.6 }) + L(0, -R, 0, R, { w: 1.6 })
      + ligne(suite(10, (t) => vers(34, 12 + 58 * t)), { c: C.rouge, w: 2.2 }) + fleche(vers(34, 62), vers(34, 78), { c: C.rouge, w: 2.2 }) + point(O) + [0, 90, 180, 270].map((a) => point(vers(R, a))).join('')
      + [-44, 44].map((y) => fleche([R + 74, y], [R + 24, y], { c: C.orange, w: 2.2 })).join('') + T(R + 84, 5, 'Soleil', { a: 'start', c: C.orange, g: 700 })
      + deux(R + 9, -4, 'start', 'Greenwich', '12 h', C.rouge) + deux(0, -R - 26, 'middle', '90° E', '18 h') + deux(-R - 9, -4, 'end', '180°', '0 h') + deux(0, R + 18, 'middle', '90° O', '6 h'));
  })();

  // Pavé droit : le chemin de A à G
  const PAVE = (() => {
    const p = (x, y, z) => [27 * x + 15 * y, -27 * z - 11.5 * y], S = { A: p(0, 0, 0), B: p(6, 0, 0), C: p(6, 4, 0), D: p(0, 4, 0), E: p(0, 0, 3), F: p(6, 0, 3), G: p(6, 4, 3), H: p(0, 4, 3) }, m = p(3, 2, 1.5);
    const t = (k, o) => trait(S[k[0]], S[k[1]], o), V = { c: C.vert, g: 700, h: 1 };
    return fig('Pavé droit ABCDEFGH : ABCD est la face du dessous, E est au-dessus de A, F au-dessus de B, G au-dessus de C, H au-dessus de D. Un chemin va de A à G : de A à B, longueur 6 ; de B à C, longueur 4 ; de C à G, longueur 3.',
      polygone([S.A, S.B, S.F, S.E], { fond: C.gris, f: 0.1, w: 1.6 }) + ['EH', 'HG', 'GF'].map((k) => t(k, { w: 1.6 })).join('') + ['AD', 'DC', 'DH'].map((k) => t(k, CACHE)).join('')
      + t('AB', { c: C.rouge, w: 3.4 }) + t('BC', { c: C.vert, w: 3.4 }) + t('CG', { c: C.bleu, w: 3.4 }) + point(S.A) + point(S.G) + Object.keys(S).map((k) => nom(S[k], k, m)).join('')
      + cote(S.A, S.B, '6', m, RO) + cote(S.B, S.C, '4', m, V) + cote(S.C, S.G, '3', m, B));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['G4'] || {};
  window.MATHS_COURSES['G4'] = {
    title: 'G4 : Sphère, Boule et Repérage terrestre',
    domain: 'Espace et Géométrie',
    intro: r`Sur une carte du monde, Pékin est droit à l'est de Madrid. Pourtant, le trajet le plus court entre ces deux villes passe près de Moscou, bien plus au nord. Pourquoi ?

**La question du chapitre :** comment se repérer et mesurer un trajet sur une sphère ? Et quel est le volume d'une boule ?`,
    prerequis: [
      { id: 'G0', pour: 'calculer une longueur avec le théorème de Pythagore' },
      { id: '4G4', pour: 'le volume d\'un cône, les coordonnées dans un pavé droit' },
      { id: '5G6', pour: 'le volume d\'un cylindre, les conversions en litres' },
      { id: '4P1', pour: 'la proportionnalité et la masse volumique' }
    ],
    objectives: [
      'Reconnaître une sphère et une boule.',
      'Calculer le rayon d\'une section de sphère.',
      'Calculer le volume d\'une boule et l\'aire d\'une sphère.',
      'Lire une latitude et une longitude.',
      'Calculer une distance le long d\'un méridien.',
      'Relier la longitude et l\'heure au Soleil.',
      'Se repérer dans un pavé droit.'
    ],
    keyPoints: [
      {
        title: '1. La sphère est vide, la boule est pleine',
        content: r`:::idee
Une bulle de savon n'est qu'une **surface**. Une bille est **pleine**.
:::

:::definition Sphère et boule de centre $O$ et de rayon $R$
• La **sphère** est formée des points $M$ de l'espace tels que $OM = R$.
• La **boule** est formée de ceux tels que $OM \leqslant R$.
:::

` + POINTS + r`

:::exemple
Cette boule a un **diamètre** de $9$ cm : son rayon est $4{,}5$ cm.
• $OA = 4{,}5$ cm : $A$ est sur la sphère, donc aussi dans la boule.
• $OB = 3$ cm : $B$ est dans la boule, mais pas sur la sphère.
• $OC = 7$ cm : $C$ est à l'extérieur, même si $7 < 9$.
:::

:::question Le centre $O$ est-il un point de la sphère ?
Non : sa distance à $O$ est $0$, pas $R$. C'est un point de la boule.
:::`
      },
      {
        title: '2. Couper une sphère par un plan',
        content: r`:::propriete Section d'une sphère
Un plan qui coupe une sphère la coupe suivant un **cercle**, et la boule suivant un **disque**. Soit $H$ le centre de ce cercle et $M$ un de ses points. Le triangle $OHM$ est **rectangle en $H$**, et $OM = R$.
:::

` + SECTION + r`

:::exemple
D'après le théorème de Pythagore :
$$\begin{aligned} HM^2 &= OM^2 - OH^2 \\ &= 6{,}5^2 - 2{,}5^2 = 36 \end{aligned}$$
Le cercle a un rayon de $6$ cm.
:::

| Distance $OH$ | Section de la sphère |
|---|---|
| $0$ | un **grand cercle**, de rayon $R$ |
| entre $0$ et $R$ | un cercle plus petit |
| $R$ | un seul point : le plan est **tangent** |
| plus de $R$ | rien |`
      },
      {
        title: '3. Le volume d\'une boule',
        content: r`:::propriete À connaître
Le volume d'une boule de rayon $R$ est :
$$\mathcal{V} = \frac{4}{3} \times \pi \times R^3$$
:::

:::exemple Une balle de tennis
Son diamètre est $6{,}6$ cm, donc $R = 3{,}3$ cm.
$$\mathcal{V} = \frac{4}{3} \times \pi \times 3{,}3^3 = 47{,}916\pi$$
Valeur exacte : $47{,}916\pi$ cm³. Valeur arrondie : $151$ cm³.
:::

:::demonstration D'où vient cette formule ?
On compare une demi-boule et un cylindre creusé d'un cône. Leurs rayons et leurs hauteurs valent $R$.

` + ARCHIMEDE + r`

1. À la hauteur $h$, le disque a pour aire $\pi \times (R^2 - h^2)$, d'après la partie 2. Le cône y a pour rayon $h$ : l'anneau a pour aire $\pi R^2 - \pi h^2$. C'est la même.
2. On admet que deux solides ont le même volume si leurs tranches ont toujours la même aire.
3. Demi-boule : $\pi R^3 - \dfrac{1}{3}\pi R^3 = \dfrac{2}{3}\pi R^3$. Boule : le double, $\dfrac{4}{3}\pi R^3$.
:::`
      },
      {
        title: '4. L\'aire d\'une sphère (complément)',
        content: r`:::propriete Formule rappelée dans l'énoncé
L'aire d'une sphère de rayon $R$ est celle de **quatre disques** de même rayon :
$$\mathcal{A} = 4 \times \pi \times R^2$$
:::

:::exemple
Pour la balle de tennis : $4 \times \pi \times 3{,}3^2 = 43{,}56\pi$, soit environ $137$ cm² de feutre.
:::

Pour de la peinture ou du cuir, on calcule une **aire** (cm²). Pour de l'eau ou de l'air, un **volume** (cm³).

:::question Si on double le rayon, l'aire et le volume doublent-ils ?
Non : l'aire est multipliée par $2^2 = 4$, le volume par $2^3 = 8$ (chapitre G3).
:::`
      },
      {
        title: '5. La latitude et la longitude',
        content: r`:::definition Les lignes du globe
• L'**équateur** est le grand cercle à égale distance des deux pôles.
• Un **parallèle** est un cercle parallèle à l'équateur.
• Un **méridien** est un demi-cercle qui joint les deux pôles. Celui d'origine passe à **Greenwich**, à Londres.
:::

:::definition Les coordonnées d'un point sont deux angles
• La **latitude** se mesure à partir de l'équateur, vers le Nord ou vers le Sud : de $0$ à $90$ degrés.
• La **longitude** se mesure à partir du méridien de Greenwich, vers l'Est ou vers l'Ouest : de $0$ à $180$ degrés.
:::

` + GLOBE + r`

:::exemple
On écrit la latitude en premier : $M$ (40° N ; 50° E).

Son **antipode**, le point diamétralement opposé, est (40° S ; 130° O). En effet, $180 - 50 = 130$.
:::

Quand les lignes sont tracées tous les $30$ degrés, on les compte : la 2e au-dessous de l'équateur est à 60° S, la 4e à droite de Greenwich à 120° E.

Sur un même **parallèle**, tous les points ont la même **latitude**. Sur un même **méridien**, ils ont la même **longitude**.

:::question Quelles sont les coordonnées du pôle Nord ?
90° N. Il n'a pas de longitude : tous les méridiens s'y rejoignent.
:::`
      },
      {
        title: '6. Mesurer un trajet sur la Terre',
        content: r`:::propriete
Un grand cercle de la Terre mesure environ $40\,000$ km, pour $360$ degrés. La longueur d'un arc est **proportionnelle** à son angle au centre.
:::

Deux méridiens opposés forment un grand cercle.

` + COUPE + r`

:::exemple Trois villes sur un même méridien
• De Saint-Pétersbourg au Caire, on **soustrait** : $60 - 30 = 30$ degrés, soit $\dfrac{30}{360} \times 40\,000 \approx 3\,333$ km.
• Du Caire à Durban, on traverse l'équateur. On **ajoute** : $30 + 30 = 60$ degrés, soit environ $6\,667$ km.
:::

:::propriete Le plus court chemin (admis)
Sur une sphère, le plus court chemin entre deux points suit un **grand cercle**.
:::

` + ROUTES + r`

Madrid et Pékin sont sur le parallèle 40° N, qui n'est pas un grand cercle. Suivre ce parallèle (en bleu) rallonge le trajet d'environ $1\,000$ km.

:::question Tous les parallèles ont-ils la même longueur ?
Non : ils raccourcissent vers les pôles. À la latitude $a$, le rayon du parallèle est $R \times \cos(a)$ (chapitre G2).
:::`
      },
      {
        title: '7. L\'heure dépend de la longitude',
        content: r`La Terre fait un tour en $24$ heures. En une heure, elle tourne de $360 \div 24 = 15$ degrés.

` + HEURES + r`

:::propriete L'heure au Soleil
Elle change d'une heure tous les $15$ degrés de longitude. Vers l'**Est**, il est plus tard. Vers l'**Ouest**, il est plus tôt.
:::

:::exemple
Il est midi au Soleil à Greenwich.
• À la longitude 45° E, $45 \div 15 = 3$ : il est $15$ h.
• À la longitude 30° O, $30 \div 15 = 2$ : il est $10$ h.
:::

L'heure des montres, fixée par chaque pays, est souvent différente.`
      },
      {
        title: '8. Se repérer dans un pavé droit (rappel)',
        content: r`Dans l'espace, il faut **trois** coordonnées : (abscisse ; ordonnée ; altitude). L'origine est ici le sommet $A$, et les axes suivent les trois arêtes qui en partent.

` + PAVE + r`

:::exemple
De $A$ à $G$, on avance de $6$ le long de $(AB)$, de $4$ le long de $(AD)$, puis on monte de $3$ : $G(6 ; 4 ; 3)$. De $A$ à $D$, on avance de $4$ : $D(0 ; 4 ; 0)$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer le volume d\'une boule',
        example: r`Un aquarium rond a un diamètre de $28$ cm. Combien de litres d'eau contient-il au plus ?`,
        steps: [
          r`**Trouver le rayon.** $R = 28 \div 2 = 14$ cm.`,
          r`**Appliquer la formule.** $\dfrac{4}{3} \times \pi \times 14^3 \approx 11\,494$ cm³, soit environ $11{,}5$ L.`,
          r`**Contrôler.** La boule tient dans un cube de $28$ cm de côté, de volume $21\,952$ cm³. Elle en occupe un peu plus de la moitié : c'est toujours le cas.`
        ]
      },
      {
        title: 'Méthode : Calculer le rayon d\'une section',
        example: r`Un plan passe à $4$ cm du centre $O$ d'une sphère de rayon $8{,}5$ cm. Quel est le rayon du cercle obtenu ?`,
        steps: [
          r`**Vérifier que le plan coupe la sphère.** $4 < 8{,}5$ : c'est un cercle. On note $H$ son centre et $M$ un de ses points.`,
          r`**Trouver le triangle rectangle.** $OHM$ est rectangle en $H$, avec $OH = 4$ cm et $OM = 8{,}5$ cm.`,
          r`**Appliquer le théorème de Pythagore.** $HM^2 = 8{,}5^2 - 4^2 = 56{,}25$.`,
          r`**Conclure.** $HM = \sqrt{56{,}25} = 7{,}5$ cm. C'est moins que $8{,}5$ cm.`
        ]
      },
      {
        title: 'Méthode : Calculer une distance le long d\'un méridien',
        example: r`Sur la Lune, un grand cercle mesure $10\,920$ km. Deux engins sont sur un même méridien, aux latitudes 14° N et 22° S. Quelle distance les sépare ?`,
        steps: [
          r`**Trouver l'angle au centre.** Ils sont de part et d'autre de l'équateur : on ajoute, $14 + 22 = 36$ degrés.`,
          r`**Utiliser la proportionnalité.** $\dfrac{36}{360} \times 10\,920 = 1\,092$ km.`,
          r`**Contrôler.** $36$ degrés, c'est un dixième de tour : $1\,092$ convient.`
        ]
      }
    ],
    traps: [
      r`Prendre le diamètre pour le rayon. Avec un diamètre de $10$ cm, on calcule avec $R = 5$ cm.`,
      r`Lire $R^3$ comme $3 \times R$ : $5^3 = 5 \times 5 \times 5 = 125$, et non $15$.`,
      r`Échanger latitude et longitude. La latitude vient en premier, avec N ou S.`,
      r`Soustraire les latitudes de deux villes situées de part et d'autre de l'équateur. Il faut les ajouter.`
    ],
    recap: [
      r`**Sphère** : les points à la distance $R$ du centre. **Boule** : la sphère et tout l'intérieur.`,
      r`**Section d'une sphère** : un cercle de centre $H$ ; $OHM$ est rectangle en $H$.`,
      r`**Volume d'une boule** : $\dfrac{4}{3}\pi R^3$. **Aire d'une sphère** (rappelée) : $4\pi R^2$.`,
      r`**Latitude** : Nord ou Sud, jusqu'à $90$ degrés. **Longitude** : Est ou Ouest, jusqu'à $180$ degrés.`,
      r`**Grand cercle de la Terre** : $360$ degrés, environ $40\,000$ km.`,
      r`**Heure au Soleil** : une heure pour $15$ degrés, plus tard vers l'Est.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
