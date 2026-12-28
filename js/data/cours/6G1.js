/**
 * Cours 6G1 : droites, segments, distances, milieu et cercle. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, polygone, cercle, point, nom, cote, droit, code } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];
  const N = (x, y, s, c = C.encre) => T(x, y, s, { g: 700, c, h: 1 });

  const rang = (y, x1, x2, notation, mot) => L(x1, y, x2, y, { c: C.bleu, w: 3 }) + point([50, y]) + point([130, y]) + N(50, y - 11, 'A') + N(130, y - 11, 'B') + T(204, y + 1, notation, { a: 'start', c: C.bleu, t: 16, g: 700 }) + T(204, y + 19, mot, { a: 'start', t: 13, c: C.gris });
  const OBJETS = fig('Trois dessins avec deux points A et B. En haut, la droite (AB) dépasse A et dépasse B. Au milieu, la demi-droite [AB) commence en A, passe par B et continue. En bas, le segment [AB] commence en A et finit en B.',
    rang(0, 0, 184, '(AB)', 'droite') + rang(56, 50, 184, '[AB)', 'demi-droite') + rang(112, 50, 130, '[AB]', 'segment'));

  const APPARTIENT = fig('Une droite passe par les points R, T, S et U, dans cet ordre. T est entre R et S. U est après S. Le point V est au-dessus de la droite.',
    L(0, 0, 300, 0, { c: C.bleu }) + [[40, 0, 'R'], [110, 0, 'T'], [180, 0, 'S'], [260, 0, 'U'], [150, -46, 'V']].map(([x, y, s]) => point([x, y]) + N(x, y + (y ? -9 : 22), s)).join(''));

  const SOMME = fig('Segment [AB]. Le point M est sur ce segment. AM = 5 cm et MB = 3 cm.',
    L(0, 0, 240, 0) + [[0, 'A'], [150, 'M'], [240, 'B']].map(([x, s]) => point([x, 0]) + N(x, 23, s)).join('') + T(75, -10, '5 cm', { c: C.bleu }) + T(195, -10, '3 cm', { c: C.rouge }));

  const MILIEU = fig('Segment [AB] et son milieu I. Le même codage est placé sur [AI] et sur [IB]. Au-dessus, le point P est relié à A et à B en pointillés : un autre codage indique que PA = PB, mais P n\'est pas sur le segment [AB].',
    L(0, 0, 220, 0, { w: 2.5 }) + code([0, 0], [110, 0]) + code([110, 0], [220, 0]) + L(0, 0, 110, -80, { c: C.gris, d: '5 4' }) + L(220, 0, 110, -80, { c: C.gris, d: '5 4' }) + code([0, 0], [110, -80], 2) + code([110, -80], [220, 0], 2)
    + point([0, 0]) + point([220, 0]) + point([110, 0], C.bleu) + point([110, -80], C.orange) + N(-13, 6, 'A') + N(233, 6, 'B') + N(110, 23, 'I', C.bleu) + N(110, -92, 'P', C.orange));

  const PERP = fig('Une droite (d) horizontale. Deux droites (e) et (f) coupent (d) à angle droit : deux codages d\'angle droit sont dessinés. Les droites (e) et (f) sont parallèles.',
    L(0, 60, 250, 60) + L(70, 0, 70, 104, { c: C.bleu }) + L(170, 0, 170, 104, { c: C.bleu }) + droit([70, 60], [70, 0], [130, 60]) + droit([170, 60], [170, 0], [230, 60]) + T(266, 65, '(d)') + T(52, 10, '(e)', { c: C.bleu }) + T(152, 10, '(f)', { c: C.bleu }));

  const DISTANCE = fig('Un point K au-dessus d\'une droite (d). Le segment [KH] coupe (d) à angle droit en H. Deux autres segments en pointillés, plus longs, relient K à la droite (d).',
    L(0, 90, 260, 90) + L(110, 0, 40, 90, { c: C.gris, d: '5 4' }) + L(110, 0, 215, 90, { c: C.gris, d: '5 4' }) + L(110, 0, 110, 90, { c: C.rouge, w: 2.8 }) + droit([110, 90], [110, 0], [200, 90]) + point([110, 0]) + point([110, 90]) + N(110, -11, 'K') + N(110, 113, 'H') + T(276, 95, '(d)'));

  const quadri = (x, P, titre, n, m, angles) => { const Q = P.map(([a, b]) => [x + a, b]), [a, b, c, d] = Q, M = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; return polygone(Q, { w: 2.2 }) + L(...a, ...c, { c: C.bleu, w: 1.5 }) + L(...b, ...d, { c: C.bleu, w: 1.5 }) + code(a, b, n) + code(c, d, n) + code(b, c, m) + code(d, a, m) + (angles ? droit(a, b, d) + droit(b, a, c) + droit(c, b, d) + droit(d, c, a) : droit(M, a, b)) + T(x + 45, 118, titre, { t: 13 }); };
  const QUADRI = fig('Trois quadrilatères avec leurs diagonales. Le rectangle a quatre angles droits, et ses côtés opposés ont la même longueur. Le losange a quatre côtés de même longueur, et ses diagonales se coupent à angle droit. Le carré a quatre angles droits et quatre côtés de même longueur.',
    quadri(0, [[-4, 20], [94, 20], [94, 76], [-4, 76]], 'rectangle', 1, 2, true) + quadri(116, [[45, 0], [86, 48], [45, 96], [4, 48]], 'losange', 1, 1, false) + quadri(226, [[8, 11], [82, 11], [82, 85], [8, 85]], 'carré', 1, 1, true));

  const tour = (x, k) => range(k).map((i) => [x + 48 * Math.cos(2 * Math.PI * i / k + 0.3), 48 * Math.sin(2 * Math.PI * i / k + 0.3)]);
  const ENSEMBLE = fig('Trois dessins autour d\'un point O. À gauche, huit points placés à 3 cm de O. Au milieu, tous les points à 3 cm de O : ils forment un cercle. À droite, le cercle et tout son intérieur, colorié : c\'est un disque.',
    tour(0, 8).map((P) => point(P, C.bleu)).join('') + point([0, 0]) + T(0, 20, 'O') + cercle(110, 0, 48, { c: C.bleu, w: 3 }) + point([110, 0]) + T(110, 20, 'O') + L(110, 0, 144, -34, { c: C.gris, d: '4 3', w: 1.5 }) + T(110, -20, '3 cm', { t: 13 })
    + cercle(220, 0, 48, { c: C.bleu, w: 3, fond: C.bleu, f: 0.28 }) + point([220, 0]) + T(220, 20, 'O') + T(0, 72, 'huit points', { t: 13 }) + T(110, 72, 'cercle', { t: 13 }) + T(220, 72, 'disque', { t: 13 }));

  const PC = (deg) => [80 * Math.cos(deg * Math.PI / 180), -80 * Math.sin(deg * Math.PI / 180)];
  const VOCAB = fig('Cercle de centre O. [OM] est un rayon. [AB] passe par O : c\'est un diamètre. [EF] relie deux points du cercle sans passer par O : c\'est une corde.',
    cercle(0, 0, 80) + L(-80, 0, 80, 0, { c: C.bleu, w: 2.8 }) + L(0, 0, ...PC(60), { c: C.rouge, w: 2.8 }) + L(...PC(212), ...PC(328), { c: C.vert, w: 2.8 })
    + [[[-80, 0], 'A'], [[80, 0], 'B'], [PC(60), 'M'], [PC(212), 'E'], [PC(328), 'F']].map(([P, s]) => point(P) + nom(P, s, [0, 0])).join('') + point([0, 0]) + N(-3, 19, 'O') + T(-40, -9, 'diamètre', { t: 13, c: C.bleu }) + T(44, -28, 'rayon', { t: 13, c: C.rouge, h: 1 }) + T(0, 61, 'corde', { t: 13, c: C.vert }));

  // Deux disques : centres distants de 5, rayons 4 et 3 ; u pixels par centimètre
  const u = 23, arc = (x, R, a, b) => range(25).map((i) => { const t = a + (b - a) * i / 24; return [x + R * u * Math.cos(t), R * u * Math.sin(t)]; });
  const a1 = Math.acos(4 / 5), a2 = Math.acos(3 / 5), H = [3.2 * u, 2.4 * u];
  const ZONE = fig('Deux cercles qui se coupent en deux points, M en haut et N en bas. Le cercle de centre A a pour rayon 4 cm. Le cercle de centre B a pour rayon 3 cm. AB = 5 cm. La zone commune aux deux disques est coloriée.',
    polygone(arc(0, 4, -a1, a1).concat(arc(5 * u, 3, Math.PI - a2, Math.PI + a2)), { fond: C.violet, f: 0.35, w: 0 }) + cercle(0, 0, 4 * u, { c: C.bleu }) + cercle(5 * u, 0, 3 * u, { c: C.rouge }) + L(0, 0, -4 * u * 0.8, -4 * u * 0.6, { c: C.bleu, d: '5 4', w: 1.6 }) + T(-48, -16, '4 cm', { c: C.bleu, t: 13, a: 'end', h: 1 }) + L(5 * u, 0, 5 * u + 3 * u * 0.8, -3 * u * 0.6, { c: C.rouge, d: '5 4', w: 1.6 }) + T(5 * u + 21, -31, '3 cm', { c: C.rouge, t: 13, h: 1 })
    + point([0, 0]) + point([5 * u, 0]) + point([H[0], -H[1]]) + point(H) + N(0, 21, 'A') + N(5 * u, 21, 'B') + N(H[0] + 4, -H[1] - 13, 'M') + N(H[0] + 4, H[1] + 23, 'N'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6G1'] || {};
  window.MATHS_COURSES['6G1'] = {
    title: '6G1 : Droites, segments, distances, milieu et cercle',
    domain: 'Espace et Géométrie',
    intro: r`Dans la cour, le professeur annonce : « Tous à trois mètres de moi, exactement ! » Quelle figure les élèves vont-ils former ?

**La question du chapitre :** comment nommer une figure et trouver des points grâce aux distances ?`,
    prerequis: [
      { id: '6N3', pour: 'additionner et soustraire des nombres décimaux' },
      { id: '6N5', pour: 'calculer la moitié d\'un nombre' }
    ],
    objectives: [
      'Utiliser les notations $(AB)$, $[AB)$, $[AB]$, $AB$ et $\\in$.',
      'Calculer une longueur avec des points alignés ou un milieu.',
      'Reconnaître des droites perpendiculaires ou parallèles, un rectangle, un losange, un carré.',
      'Utiliser les mots du cercle : rayon, diamètre, corde.',
      'Trouver tous les points à une distance donnée.'
    ],
    keyPoints: [
      {
        title: '1. Droite, demi-droite, segment',
        content: OBJETS + r`

:::definition
• La **droite** $(AB)$ ne s'arrête ni en $A$, ni en $B$.
• La **demi-droite** $[AB)$ commence en $A$, son **origine**. Elle passe par $B$ et continue.
• Le **segment** $[AB]$ s'arrête en $A$ et en $B$, ses **extrémités**.
:::

Par deux points différents passe **une seule** droite. Des points sont **alignés** s'ils sont sur une même droite.

On lit $\in$ « appartient à », et $\notin$ « n'appartient pas à ».

` + APPARTIENT + r`

:::exemple
• $T \in [RS]$ : $T$ est entre $R$ et $S$.
• $U \notin [RS]$, mais $U \in [RS)$.
• $V \notin (RS)$ : $R$, $S$ et $V$ ne sont pas alignés.
:::

:::question $[AB)$ et $[BA)$ sont-elles la même demi-droite ?
Non : la première lettre est l'origine. Pour une droite ou un segment, l'ordre ne compte pas.
:::`
      },
      {
        title: '2. La distance entre deux points',
        content: r`:::definition
La **distance** entre $A$ et $B$ est la **longueur** du segment $[AB]$. On la note $AB$, sans crochets. Aucun chemin de $A$ à $B$ n'est plus court.
:::

` + SOMME + r`

:::propriete
Si $M \in [AB]$, alors $AM + MB = AB$.
:::

:::exemple
• On cherche le tout : $AB = 5 + 3 = 8$ cm.
• On cherche un morceau : $MB = 8 - 5 = 3$ cm.
:::

:::attention « Alignés » ne dit pas dans quel ordre
$EF = 6$ cm et $FG = 2$ cm. Si $F$ est entre $E$ et $G$, $EG = 6 + 2 = 8$ cm. Si $G$ est entre $E$ et $F$, $EG = 6 - 2 = 4$ cm.
:::`
      },
      {
        title: '3. Le milieu d\'un segment',
        content: r`:::definition
Le **milieu** de $[AB]$ est le point **du segment** situé **à la même distance** de $A$ et de $B$.
:::

` + MILIEU + r`

Les petits traits identiques codent des longueurs égales. $I$ est le milieu, pas $P$ : $PA = PB$, mais $P \notin [AB]$.

:::exemple
Si $AB = 20$ cm, alors $AI = 20 \div 2 = 10$ cm. Si $AI = 7$ cm, alors $AB = 2 \times 7 = 14$ cm.
:::

:::question Sur une règle, $A$ est à $4$ et $B$ à $9$. Où est le milieu ?
$AB = 9 - 4 = 5$ cm, et la moitié est $2{,}5$ cm. On part de $A$ : le milieu est à $4 + 2{,}5 = 6{,}5$.
:::`
      },
      {
        title: '4. Droites perpendiculaires, droites parallèles',
        content: r`:::definition
• Deux droites **perpendiculaires** se coupent en formant un **angle droit** : $(d) \perp (e)$.
• Deux droites **parallèles** ne se coupent jamais, ou sont confondues : $(e) \parallel (f)$.
:::

` + PERP + r`

:::propriete
• Deux droites perpendiculaires à une même droite sont **parallèles** entre elles.
• Deux droites parallèles à une même droite le sont aussi.
• Si deux droites sont parallèles, toute droite perpendiculaire à l'une est **perpendiculaire** à l'autre.
:::

:::exemple Rédiger
On sait que $(e) \perp (d)$ et $(f) \perp (d)$. D'après la première propriété, $(e) \parallel (f)$.
:::

:::definition Distance d'un point à une droite
C'est la distance entre ce point et le point de la droite **le plus proche**.
:::

` + DISTANCE + r`

Le plus proche est $H$, le **pied** de la perpendiculaire à $(d)$ passant par $K$. La distance est $KH$.`
      },
      {
        title: '5. Rectangle, losange, carré',
        content: r`:::definition Trois quadrilatères
• Un **rectangle** a quatre **angles droits**.
• Un **losange** a quatre **côtés de même longueur**.
• Un **carré** a les deux : c'est un rectangle et un losange.
:::

` + QUADRI + r`

Leurs côtés opposés sont parallèles et de même longueur. Leurs diagonales se coupent en leur **milieu**. Dans un rectangle, elles ont la **même longueur**. Dans un losange, elles sont **perpendiculaires**.

On trace un rectangle à l'équerre, un losange au compas.

:::exemple
$RSTU$ est un rectangle de diagonales $[RT]$ et $[SU]$, qui se coupent en $K$. Si $RT = 13$ cm, alors $SU = 13$ cm et $KS = 13 \div 2 = 6{,}5$ cm.
:::`
      },
      {
        title: '6. Cercle et disque : des ensembles de points',
        content: r`Revenons dans la cour. On dessine $1$ cm pour $1$ m.

` + ENSEMBLE + r`

:::definition
• Le **cercle** de centre $O$ et de rayon $3$ cm est formé de **tous** les points à **exactement** $3$ cm de $O$.
• Le **disque** de centre $O$ et de rayon $3$ cm est formé de **tous** les points à $3$ cm **ou moins** de $O$.
:::

Les élèves forment un cercle. Le disque, c'est le cercle et tout son intérieur.

:::exemple Comparer avec le rayon, 3 cm
• $OE = 2{,}9$ cm : $E$ est à l'intérieur du cercle.
• $OF = 3$ cm : $F$ est sur le cercle, et dans le disque.
• $OG = 3{,}4$ cm : $G$ est à l'extérieur du disque.
:::

:::question Le centre est-il un point du cercle ?
Non : il est à $0$ cm de lui-même. C'est un point du disque.
:::`
      },
      {
        title: '7. Rayon, corde, diamètre',
        content: VOCAB + r`

:::definition Trois sortes de segments
• Un **rayon** relie le centre à un point du cercle : $[OM]$. Sa longueur s'appelle aussi le rayon.
• Une **corde** relie deux points du cercle : $[EF]$.
• Un **diamètre** est une corde qui passe par le centre : $[AB]$.
:::

:::propriete
Un diamètre mesure le **double** du rayon. C'est la plus longue des cordes.
:::

:::exemple
• Rayon $3{,}5$ cm : diamètre $2 \times 3{,}5 = 7$ cm.
• Diamètre $15$ cm : rayon $15 \div 2 = 7{,}5$ cm.
• Un disque de rayon $4$ cm entre tout juste dans un carré de $8$ cm de côté.
:::

:::methode Compter toutes les cordes
On relie deux à deux cinq points d'un cercle. De chaque point partent $4$ cordes : $5 \times 4 = 20$. Mais chaque corde est comptée deux fois. Il y en a donc $20 \div 2 = 10$.
:::`
      },
      {
        title: '8. À la bonne distance de deux points',
        content: r`Les points à $4$ cm de $A$ **et** à $3$ cm de $B$ sont sur deux cercles à la fois : $M$ et $N$.

` + ZONE + r`

La zone coloriée est **commune aux deux disques** : à $4$ cm ou moins de $A$ **et** à $3$ cm ou moins de $B$.

:::propriete Nombre de points communs à deux cercles
La **somme** des rayons est ici $4 + 3 = 7$ cm, et leur **écart** $4 - 3 = 1$ cm.

| Distance $AB$ | Points communs |
|:-:|:-:|
| plus de $7$ cm | aucun |
| $7$ cm | un seul |
| entre $1$ et $7$ cm | deux |
| $1$ cm | un seul |
| moins de $1$ cm | aucun : l'un est dans l'autre |
:::

:::question Pourquoi aucun point si $AB = 9$ cm ?
Le chemin de $A$ à $B$ par ce point mesurerait $7$ cm. Or le plus court mesure $9$ cm.
:::

:::propriete Un cercle et une droite
Distance du centre à la droite plus petite que le rayon : **deux** points communs. Égale : **un** seul. Plus grande : **aucun**.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Savoir si un point appartient à un cercle',
        example: r`Un cercle de centre $O$ a pour diamètre $9$ cm. $OR = 4{,}5$ cm, $OS = 4{,}2$ cm et $OT = 9$ cm. Où sont $R$, $S$ et $T$ ?`,
        steps: [
          r`**Trouver le rayon.** $9 \div 2 = 4{,}5$ cm.`,
          r`**Comparer.** $OR = 4{,}5$ cm, $OS < 4{,}5$ cm et $OT > 4{,}5$ cm.`,
          r`**Conclure.** $R$ est sur le cercle. $S$ est à l'intérieur du cercle. $T$ est à l'extérieur du disque.`
        ]
      },
      {
        title: 'Méthode : Utiliser le milieu pour calculer une longueur',
        example: r`$E$, $F$ et $G$ sont alignés dans cet ordre. $EG = 11$ cm et $EF = 6{,}8$ cm. $K$ est le milieu de $[FG]$. Calculer $EK$.`,
        steps: [
          r`**Faire un schéma.** On place les points dans l'ordre.`,
          r`**Calculer morceau par morceau.** $FG = 11 - 6{,}8 = 4{,}2$ cm, puis $FK = 4{,}2 \div 2 = 2{,}1$ cm.`,
          r`**Additionner et contrôler.** $EK = 6{,}8 + 2{,}1 = 8{,}9$ cm : c'est bien entre $6{,}8$ et $11$.`
        ]
      },
      {
        title: 'Méthode : Construire le milieu d\'un segment',
        example: r`Placer le milieu $I$ d'un segment $[AB]$ de $8{,}6$ cm.`,
        steps: [
          r`**Utiliser la règle graduée.** $8{,}6 \div 2 = 4{,}3$ : on place $I$ sur $[AB]$, à $4{,}3$ cm de $A$.`,
          r`**Ou plier la feuille.** On amène $A$ sur $B$. Le pli coupe $[AB]$ en $I$.`,
          r`**Ou prendre le compas.** On trace deux cercles de même rayon, plus grand que la moitié de $AB$, de centres $A$ et $B$. La droite qui joint leurs deux points communs coupe $[AB]$ en $I$ : c'est la **médiatrice** (chapitre 6G2).`,
          r`**Contrôler.** $I \in [AB]$ et $AI = IB$.`
        ]
      },
      {
        title: 'Méthode : Trouver des points à deux distances données',
        example: r`$EF = 8$ cm. Où sont les points à $6$ cm de $E$ et à $5$ cm de $F$ ? Et à moins de $6$ cm de $E$, mais à plus de $5$ cm de $F$ ?`,
        steps: [
          r`**Traduire chaque distance par un cercle.** Centre $E$ et rayon $6$ cm, puis centre $F$ et rayon $5$ cm.`,
          r`**Marquer les points communs.** Il y en a deux, un de chaque côté de $(EF)$.`,
          r`**Trouver la zone.** « Moins de » : à l'intérieur. « Plus de » : à l'extérieur. On garde l'intérieur du premier cercle, sans le disque de centre $F$.`
        ]
      }
    ],
    traps: [
      r`$[AB]$ est un segment, $AB$ est sa longueur. On écrit $AB = 5$ cm, et non $[AB] = 5$ cm.`,
      r`Un point à la même distance de $A$ et de $B$ n'est le milieu de $[AB]$ que s'il est sur ce segment.`,
      r`Le compas s'ouvre du **rayon**. On divise d'abord un diamètre par $2$.`
    ],
    recap: [
      r`$(AB)$ droite, $[AB)$ demi-droite, $[AB]$ segment, $AB$ longueur.`,
      r`**Milieu** : le point du segment à la même distance des extrémités.`,
      r`**Cercle** : tous les points à la même distance du centre. **Disque** : le cercle et son intérieur.`,
      r`Le diamètre est le **double** du rayon.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
