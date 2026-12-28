/**
 * Cours 5G4 : triangles, droites remarquables et aires. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans toutes les figures : en bleu les médiatrices et les bases, en rouge les hauteurs, en vert les médianes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, cercle, ligne, rect, L, T, point, nom, cote, code, angle, droit, milieu } = window.MathsGenerators.atelierFigures;
  const TRI = { fond: C.gris, f: 0.1, c: C.encre, w: 2 }, ROUGE = { c: C.rouge, w: 2.4 }, VERT = { c: C.vert, w: 2.4 }, BLEU = { c: C.bleu, w: 2 }, TIRETS = { c: C.gris, w: 1.5, d: '5 4' };
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const centre = (P) => [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  /** Pied de la perpendiculaire à (AB) passant par P */
  const pied = (P, A, B) => { const u = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * u[0] + (P[1] - A[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [A[0] + t * u[0], A[1] + t * u[1]]; };
  const noms = (P, n, o) => { const g = centre(P); return P.map((X, i) => nom(X, n[i], g, o)).join(''); };
  const arc = (O, R, a, b, o) => ligne(Array.from({ length: 21 }, (_, k) => { const t = (a + (b - a) * k / 20) * Math.PI / 180; return [O[0] + R * Math.cos(t), O[1] - R * Math.sin(t)]; }), o);

  // Trois constructions sur un segment de 7 cm (30 pixels pour 1 cm)
  const ARCS = (() => {
    const base = (y, t) => L(0, y, 210, y, { w: 2.4 }) + point([0, y]) + point([210, y]) + T(24, y + 21, '7 cm') + T(134, y + 21, t, { g: 700 });
    const S = [124.3, 100 - 83.9], y2 = 208, y3 = 324;
    return fig('Trois constructions sur un segment de 7 cm, avec un arc de cercle à chaque extrémité. En haut, rayons 5 cm et 4 cm : les arcs se coupent, on obtient un triangle. Au milieu, rayons 2 cm et 3 cm : les arcs ne se rejoignent pas. En bas, rayons 4 cm et 3 cm : les arcs se touchent en un point du segment.',
      polygone([[0, 100], [210, 100], S], TRI) + arc([0, 100], 150, 20, 48, BLEU) + arc([210, 100], 120, 118, 152, ROUGE) + cote([0, 100], S, '5 cm', [105, 100], { c: C.bleu }) + cote(S, [210, 100], '4 cm', [105, 100], { c: C.rouge }) + base(100, 'un triangle')
      + arc([0, y2], 60, 0, 65, BLEU) + arc([210, y2], 90, 125, 180, ROUGE) + T(28, y2 - 9, '2 cm', { c: C.bleu }) + T(166, y2 - 9, '3 cm', { c: C.rouge }) + base(y2, 'aucun triangle')
      + arc([0, y3], 120, 0, 40, BLEU) + arc([210, y3], 90, 125, 180, ROUGE) + T(54, y3 - 9, '4 cm', { c: C.bleu }) + T(170, y3 - 9, '3 cm', { c: C.rouge }) + point([120, y3]) + base(y3, 'trois points alignés'));
  })();

  // Une longueur et deux angles
  const ANGLES = (() => {
    const A = [0, 130], B = [200, 130], t = (d) => Math.tan(d * Math.PI / 180), x = 200 * t(65) / (t(40) + t(65)), K = [x, 130 - x * t(40)];
    const loin = (P, k) => [P[0] + (K[0] - P[0]) * k, P[1] + (K[1] - P[1]) * k];
    return fig('Segment [AB] de 6 cm. En A, une demi-droite fait un angle de 40° avec [AB]. En B, une autre fait un angle de 65° avec [BA]. Elles se coupent au point C.',
      polygone([A, B, K], TRI) + trait(A, loin(A, 1.2), BLEU) + trait(B, loin(B, 1.25), ROUGE) + trait(A, B) + angle(A, B, K, '40°', { c: C.bleu }) + angle(B, A, K, '65°', { c: C.rouge })
      + cote(A, B, '6 cm', K) + nom(A, 'A', K) + nom(B, 'B', K) + T(K[0] + 24, K[1] + 7, 'C', { g: 700 }));
  })();

  // Médiatrices et cercle circonscrit
  const CERCLE = (() => {
    const O = [0, 0], R = 92, P = [102, 208, 338].map((d) => [R * Math.cos(d * Math.PI / 180), -R * Math.sin(d * Math.PI / 180)]);
    const axe = (A, B, n) => { const I = milieu(A, B), d = Math.hypot(I[0], I[1]), u = [I[0] / d, I[1] / d]; return L(-34 * u[0], -34 * u[1], (d + 17) * u[0], (d + 17) * u[1], BLEU) + droit(I, A, O, { c: C.bleu }) + code(A, I, n) + code(I, B, n); };
    return fig('Triangle ABC et ses trois médiatrices, en bleu. Chacune est perpendiculaire à un côté en son milieu. Elles se coupent au point O. Le cercle de centre O passe par A, B et C.',
      cercle(0, 0, R, { c: C.bleu, w: 1.6, d: '6 4' }) + polygone(P, TRI) + axe(P[0], P[1], 1) + axe(P[1], P[2], 2) + axe(P[2], P[0], 3) + point(O) + T(24, 5, 'O', { g: 700 }) + noms(P, ['A', 'B', 'C']));
  })();

  // Les trois hauteurs, triangle aux angles aigus
  const HAUTEURS = (() => {
    const A = [78, 0], B = [0, 165], K = [215, 165], P = [A, B, K], F = [pied(A, B, K), pied(B, A, K), pied(K, A, B)], H = [78, 100];
    return fig('Triangle ABC dont les trois angles sont aigus. En rouge, ses trois hauteurs : chacune part d\'un sommet et arrive à angle droit sur le côté opposé. Elles se coupent en H, à l\'intérieur du triangle.',
      polygone(P, TRI) + trait(A, F[0], ROUGE) + trait(B, F[1], ROUGE) + trait(K, F[2], ROUGE) + droit(F[0], K, A) + droit(F[1], A, B) + droit(F[2], A, K) + point(H) + T(103, 107, 'H', { g: 700 }) + noms(P, ['A', 'B', 'C']));
  })();

  // Les trois hauteurs, angle obtus en A
  const OBTUS = (() => {
    const A = [90, 70], B = [0, 150], K = [250, 150], P = [A, B, K], F = [pied(A, B, K), pied(B, A, K), pied(K, A, B)], H = [90, -30];
    return fig('Triangle ABC dont l\'angle en A est obtus. En pointillés, les côtés [AB] et [AC] prolongés au-delà de A. En rouge, les hauteurs issues de B et de C arrivent à angle droit sur ces prolongements, à l\'extérieur du triangle. Les trois hauteurs, prolongées, se coupent en H, au-dessus du triangle.',
      polygone(P, TRI) + trait(A, F[1], TIRETS) + trait(A, F[2], TIRETS) + trait(F[1], H, { c: C.rouge, w: 1.5, d: '5 4' }) + trait(F[2], H, { c: C.rouge, w: 1.5, d: '5 4' }) + trait(A, H, { c: C.rouge, w: 1.5, d: '5 4' })
      + trait(A, F[0], ROUGE) + trait(B, F[1], ROUGE) + trait(K, F[2], ROUGE) + droit(F[0], K, A) + droit(F[1], A, B) + droit(F[2], A, K) + point(H) + T(108, -31, 'H', { g: 700 }) + T(113, 72, 'A', { g: 700 }) + nom(B, 'B', K) + nom(K, 'C', B));
  })();

  // Les trois médianes
  const MEDIANES = (() => {
    const A = [70, 0], B = [0, 140], K = [245, 140], P = [A, B, K], g = centre(P), m = (X, Y, Z, n) => { const I = milieu(Y, Z); return trait(X, I, VERT) + code(Y, I, n) + code(I, Z, n) + point(I, C.vert); };
    return fig('Triangle ABC et ses trois médianes, en vert. Chacune relie un sommet au milieu du côté opposé. Elles se coupent au point G, à l\'intérieur du triangle.',
      polygone(P, TRI) + m(A, B, K, 1) + m(B, A, K, 2) + m(K, A, B, 3) + point(g) + T(g[0] + 6, g[1] - 13, 'G', { g: 700 }) + noms(P, ['A', 'B', 'C']));
  })();

  // Triangle isocèle : une seule droite
  const ISOCELE = (() => {
    const A = [85, 0], B = [0, 140], K = [170, 140], H = [85, 140];
    return fig('Triangle ABC isocèle en A. Une droite rouge passe par A et coupe [BC] en son milieu H, à angle droit. Elle partage l\'angle en A en deux angles égaux.',
      polygone([A, B, K], TRI) + L(85, -22, 85, 164, ROUGE) + code(A, B, 1) + code(A, K, 1) + code(B, H, 2) + code(H, K, 2) + droit(H, K, A) + angle(A, B, H, '', { r: 30 }) + angle(A, H, K, '', { r: 30 }) + T(105, 3, 'A', { g: 700 }) + nom(B, 'B', K) + nom(K, 'C', B) + T(100, 159, 'H', { g: 700 }));
  })();

  // Le triangle est la moitié du rectangle
  const MOITIE = fig('Un rectangle de base b et de hauteur h. À l\'intérieur, un triangle colorié en bleu a la même base et son sommet sur le côté du haut. En rouge, sa hauteur partage le rectangle en deux petits rectangles. Chacun est partagé en deux moitiés par un côté du triangle.',
    rect(0, 0, 240, 120, { w: 2 }) + polygone([[90, 0], [0, 120], [240, 120]], { fond: C.bleu, f: 0.25, c: C.encre, w: 2 }) + L(90, 0, 90, 120, ROUGE) + droit([90, 120], [240, 120], [90, 0]) + T(104, 78, 'h', { c: C.rouge, g: 700 }) + T(120, 140, 'b', { c: C.bleu, g: 700 }) + L(0, 120, 240, 120, { c: C.bleu, w: 4 }));

  // Une base au choix : le même triangle trois fois
  const BASES = (() => {
    const S = [[38, 0], [0, 76], [92, 62]];
    const un = (dx, i) => { const P = S.map(([x, y]) => [x + dx, y]), X = P[i], [Y, Z] = P.filter((_, k) => k !== i), F = pied(X, Y, Z); return polygone(P, TRI) + trait(Y, Z, { c: C.bleu, w: 5 }) + trait(X, F, ROUGE) + droit(F, Y, X); };
    return fig('Le même triangle dessiné trois fois. Chaque fois, un autre côté est choisi comme base, en bleu. La hauteur correspondante, en rouge, part du sommet opposé et lui est perpendiculaire.',
      un(0, 0) + un(116, 1) + un(232, 2));
  })();

  // Même base, même hauteur
  const PARALLELES = (() => {
    const A = [100, 110], B = [200, 110], S = [[45, 0, C.bleu], [135, 0, C.vert], [285, 0, C.orange]];
    return fig('Trois triangles ont la même base [AB]. Leurs troisièmes sommets M, N et P sont sur une même droite parallèle à (AB). Les trois hauteurs ont donc la même longueur.',
      L(10, 0, 320, 0, TIRETS) + S.map(([x, y, c]) => polygone([A, B, [x, y]], { c, w: 2.2 }) + point([x, y], c)).join('') + L(100, 110, 200, 110, { w: 4 }) + S.map(([x, , c], i) => T(x, -11, 'MNP'[i], { c, g: 700 })).join('') + T(92, 128, 'A', { g: 700 }) + T(208, 128, 'B', { g: 700 }));
  })();

  // Une médiane partage le triangle en deux triangles de même aire
  const PARTAGE = (() => {
    const A = [40, 0], B = [0, 130], K = [260, 130], I = [130, 130];
    return fig('Triangle ABC. I est le milieu de [BC]. La médiane (AI), en vert, sépare un triangle ABI colorié en bleu et un triangle AIC colorié en orange. En rouge, la hauteur h issue de A est la même pour les deux.',
      polygone([A, B, I], { fond: C.bleu, f: 0.22, w: 2 }) + polygone([A, I, K], { fond: C.orange, f: 0.22, w: 2 }) + trait(A, I, { c: C.vert, w: 3 }) + trait(A, [40, 130], { c: C.rouge, w: 2, d: '5 4' }) + droit([40, 130], B, A) + T(27, 100, 'h', { c: C.rouge, g: 700 }) + code(B, I, 2) + code(I, K, 2) + nom(A, 'A', I) + nom(B, 'B', K) + nom(K, 'C', B) + T(130, 149, 'I', { g: 700 }));
  })();

  // Méthodes : figures propres
  const M_AIRE = (() => {
    const E = [150, 0], F = [0, 40], K = [176, 138], P = [E, F, K], H = pied(E, F, K);
    return fig('Triangle EFG posé de travers. Le côté [FG] mesure 7 cm. La hauteur issue de E, en rouge, mesure 4 cm. Le côté [EG] mesure 4,5 cm.',
      polygone(P, TRI) + trait(F, K, { c: C.bleu, w: 3 }) + trait(E, H, ROUGE) + droit(H, F, E) + cote(F, K, '7 cm', E, { c: C.bleu }) + cote(E, K, '4,5 cm', F) + T((E[0] + H[0]) / 2 - 24, (E[1] + H[1]) / 2 + 4, '4 cm', { c: C.rouge }) + noms(P, ['E', 'F', 'G']));
  })();
  const M_CONSTRUIRE = (() => {
    const A = [0, 135], B = [216, 135], x = (36 + 25 - 16) / 12 * 36, S = [x, 135 - Math.sqrt(180 * 180 - x * x)], d = (P) => Math.atan2(135 - S[1], S[0] - P[0]) * 180 / Math.PI;
    return fig('Segment [AB] de 6 cm. Un arc de centre A et de rayon 5 cm coupe un arc de centre B et de rayon 4 cm au point C. Les côtés [AC] et [BC] sont tracés.',
      polygone([A, B, S], TRI) + arc(A, 180, d(A) - 12, d(A) + 12, BLEU) + arc(B, 144, d(B) - 15, d(B) + 15, ROUGE) + cote(A, B, '6 cm', S) + cote(A, S, '5 cm', B, { c: C.bleu }) + cote(S, B, '4 cm', A, { c: C.rouge }) + nom(A, 'A', B) + nom(B, 'B', A) + T(S[0], S[1] - 20, 'C', { g: 700 }));
  })();
  const M_MAISON = fig('Un rectangle de 7 cm sur 4 cm, avec un triangle posé sur son côté de 7 cm. La hauteur du triangle, en rouge, mesure 3 cm.',
    rect(0, 80, 182, 104, { fond: C.gris, f: 0.1, w: 2 }) + polygone([[0, 80], [182, 80], [70, 2]], { fond: C.bleu, f: 0.2, w: 2 }) + L(70, 2, 70, 80, ROUGE) + droit([70, 80], [182, 80], [70, 2]) + T(96, 58, '3 cm', { c: C.rouge }) + T(91, 202, '7 cm') + T(208, 137, '4 cm'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5G4'] || {};
  window.MATHS_COURSES['5G4'] = {
    title: '5G4 : Triangles : constructions, droites remarquables et aires',
    domain: 'Espace et Géométrie',
    intro: r`Trois amis habitent trois maisons, placées en triangle. Ils veulent se retrouver en un point situé à la **même distance** des trois maisons. Où aller ?

**La question du chapitre :** quelles droites tracer dans un triangle, et à quoi servent-elles ? On apprend aussi à construire un triangle et à calculer son aire.`,
    prerequis: [
      { id: '6G4', pour: 'reconnaître un triangle isocèle, équilatéral ou rectangle' },
      { id: '6G2', pour: 'tracer la médiatrice d\'un segment' },
      { id: '6M2', pour: 'calculer l\'aire d\'un rectangle' },
      { id: '5G3', pour: 'savoir que la somme des angles d\'un triangle est 180°' }
    ],
    objectives: [
      'Savoir si trois longueurs permettent de construire un triangle.',
      'Construire un triangle à partir de longueurs et d\'angles.',
      'Construire le cercle circonscrit à un triangle.',
      'Définir et tracer les hauteurs et les médianes d\'un triangle.',
      'Utiliser ces droites dans un triangle isocèle ou équilatéral.',
      'Calculer l\'aire d\'un triangle, et retrouver une hauteur.',
      'Démontrer qu\'une médiane partage un triangle en deux triangles de même aire.'
    ],
    keyPoints: [
      {
        title: '1. Trois longueurs donnent-elles toujours un triangle ?',
        content: r`:::idee
On trace le plus grand côté. Puis on trace un arc de cercle à chaque extrémité. Les arcs vont-ils se couper ?
:::

` + ARCS + r`

:::propriete Trois cas
On met les deux petites longueurs **bout à bout**, et on compare avec la plus grande.
• Elles **dépassent** la plus grande : les arcs se coupent, on obtient un triangle.
• Elles sont **trop courtes** : les arcs ne se coupent pas, il n'y a aucun triangle.
• Elles ont **exactement** la même longueur que la plus grande : les trois points sont **alignés**. Le « triangle » est aplati.
:::

:::exemple
• $5$ cm, $4$ cm et $7$ cm : $5 + 4 = 9$ et $9 > 7$. Le triangle existe.
• $2$ cm, $3$ cm et $7$ cm : $2 + 3 = 5$ et $5 < 7$. Aucun triangle.
• $4$ cm, $3$ cm et $7$ cm : $4 + 3 = 7$. Les points sont alignés.
:::

:::remarque Pour aller plus loin
C'est l'**inégalité triangulaire** : dans un triangle, chaque côté est strictement plus court que la somme des deux autres.
:::

:::question Avec $6$ cm, $6$ cm et $1$ cm, le triangle existe-t-il ?
Oui : la plus grande longueur est $6$ cm, et $6 + 1 = 7$ dépasse $6$. Ce triangle isocèle est très fin.
:::`
      },
      {
        title: '2. Construire un triangle',
        content: r`On commence par un **schéma à main levée**, avec les longueurs et les angles connus.

| Ce qu'on connaît | Après le premier côté |
|---|---|
| trois longueurs | deux arcs au compas |
| deux longueurs et l'angle entre elles | l'angle au rapporteur, puis la deuxième longueur |
| une longueur et les deux angles à ses extrémités | les deux angles au rapporteur |

:::exemple
On veut $AB = 6$ cm, $\widehat{A} = 40^\circ$ et $\widehat{B} = 65^\circ$. On trace $[AB]$, puis les deux angles. Leurs côtés se coupent en $C$.
:::

` + ANGLES + r`

:::question Peut-on construire un triangle avec des angles de $100^\circ$ et $90^\circ$ ?
Non : $100 + 90 = 190$. La somme des **trois** angles vaut $180^\circ$, donc deux angles ont une somme plus petite que $180^\circ$.
:::`
      },
      {
        title: '3. Les médiatrices et le cercle circonscrit',
        content: r`:::definition Médiatrice d'un segment
C'est la droite **perpendiculaire** à ce segment en son **milieu**.
:::

:::propriete Points à égale distance
• Un point de la médiatrice de $[AB]$ est à la même distance de $A$ et de $B$.
• Un point à la même distance de $A$ et de $B$ est sur la médiatrice de $[AB]$.
:::

:::propriete Cercle circonscrit
Les trois médiatrices d'un triangle se coupent en un même point $O$ : elles sont **concourantes**. Ce point est le centre du **cercle circonscrit**, qui passe par les trois sommets.
:::

` + CERCLE + r`

C'est la réponse à la question des trois amis : ils se retrouvent en $O$.

:::demonstration Pourquoi un seul point ?
1. On note $O$ le point où se coupent les médiatrices de $[AB]$ et de $[BC]$.
2. $O$ est sur la première, donc $OA = OB$. Il est sur la deuxième, donc $OB = OC$.
3. Ainsi $OA = OC$ : $O$ est aussi sur la médiatrice de $[AC]$.
:::

:::exemple
Si $OA = 3$ cm, alors $OB = OC = 3$ cm. Le cercle circonscrit a pour rayon $3$ cm et pour diamètre $6$ cm.
:::

:::question Le point $O$ est-il toujours dans le triangle ?
Non. On l'observe en traçant des figures :
• trois angles aigus : $O$ est à l'intérieur ;
• un angle droit : $O$ est au milieu du plus grand côté ;
• un angle obtus : $O$ est à l'extérieur.
:::`
      },
      {
        title: '4. Les hauteurs',
        content: r`:::definition
La **hauteur** issue d'un sommet est la droite qui passe par ce sommet et qui est **perpendiculaire** au côté opposé.
:::

Le point où elle coupe ce côté (ou son prolongement) est le **pied** de la hauteur. On appelle aussi hauteur le segment qui va du sommet à ce pied, et sa longueur.

` + HAUTEURS + r`

:::propriete Orthocentre
Les trois hauteurs d'un triangle sont concourantes. Leur point commun $H$ est l'**orthocentre**.
:::

:::attention Une hauteur peut être en dehors du triangle
Quand un angle est **obtus**, deux des trois hauteurs sont à l'extérieur. On prolonge les côtés pour les tracer.
:::

` + OBTUS + r`

Ici, l'angle en $A$ est obtus. Les hauteurs issues de $B$ et de $C$ arrivent sur les côtés prolongés, en pointillés.

:::question Où sont les hauteurs d'un triangle rectangle en $A$ ?
Deux d'entre elles sont les côtés $[AB]$ et $[AC]$ : ils sont déjà perpendiculaires. L'orthocentre est donc le point $A$.
:::`
      },
      {
        title: '5. Les médianes',
        content: r`:::definition
La **médiane** issue d'un sommet est la droite qui passe par ce sommet et par le **milieu** du côté opposé.
:::

` + MEDIANES + r`

On observe que les trois médianes sont concourantes. Leur point commun $G$ est le **centre de gravité**. Un triangle en carton tient en équilibre sur la pointe d'un crayon placée en $G$.

:::methode Ne plus confondre les trois droites
| | passe par un sommet | passe par le milieu du côté | angle droit |
|---|---|---|---|
| médiatrice | en général non | **oui** | **oui** |
| hauteur | **oui** | en général non | **oui** |
| médiane | **oui** | **oui** | en général non |
:::

:::question Une droite passe par le milieu de $[BC]$. Est-ce la médiatrice de $[BC]$ ?
On ne peut pas l'affirmer : il faut aussi un angle droit. Si elle passe par $A$, c'est la médiane issue de $A$.
:::

:::remarque Pour aller plus loin
Le point $G$ est aux $\dfrac{2}{3}$ de chaque médiane, en partant du sommet.
:::`
      },
      {
        title: '6. Les triangles particuliers',
        content: r`:::propriete Triangle isocèle
Dans un triangle isocèle en $A$, une **seule droite** est à la fois :
• la hauteur et la médiane issues de $A$ ;
• la bissectrice de l'angle en $A$, qui le partage en deux angles égaux ;
• la médiatrice de $[BC]$.

C'est l'axe de symétrie du triangle.
:::

` + ISOCELE + r`

:::exemple
$ABC$ est isocèle en $A$, avec $BC = 14$ cm et $\widehat{BAC} = 50^\circ$.
• $H$ est le milieu de $[BC]$ : $BH = 14 \div 2 = 7$ cm.
• $(AH)$ coupe l'angle en deux : $\widehat{BAH} = 50 \div 2 = 25^\circ$.
• Dans le triangle $ABH$, rectangle en $H$ : $\widehat{ABH} = 180 - 90 - 25 = 65^\circ$.
:::

Un triangle **équilatéral** est isocèle en chaque sommet : il a trois axes de symétrie. Ses médiatrices, ses hauteurs et ses médianes sont ces trois mêmes droites : le centre du cercle circonscrit, l'orthocentre et le centre de gravité sont donc **le même point**.

:::propriete Dans l'autre sens
Si la hauteur issue de $A$ passe par le milieu de $[BC]$, alors $ABC$ est isocèle en $A$.
:::

En effet, cette droite est alors la médiatrice de $[BC]$. Comme $A$ est dessus, $AB = AC$.`
      },
      {
        title: '7. L\'aire d\'un triangle',
        content: r`:::idee
On place le triangle dans un rectangle de même base et de même hauteur. Quelle part du rectangle occupe-t-il ?
:::

` + MOITIE + r`

La hauteur, en rouge, forme deux petits rectangles. Dans chacun, un côté du triangle est une diagonale : le triangle en occupe **la moitié**. Il occupe donc la moitié du grand rectangle.

:::propriete
$$\mathcal{A} = \frac{\text{base} \times \text{hauteur}}{2}$$
La hauteur doit être celle qui est **perpendiculaire à la base choisie**. La formule reste vraie si cette hauteur est en dehors du triangle.
:::

:::exemple
• Base $9$ cm, hauteur $4$ cm : $\dfrac{9 \times 4}{2} = \dfrac{36}{2} = 18$ cm².
• Triangle rectangle, côtés de l'angle droit $3$ cm et $5$ cm : l'un est la base, l'autre la hauteur. L'aire est $\dfrac{3 \times 5}{2} = 7{,}5$ cm².
:::

:::remarque Ne pas confondre avec le périmètre
Le **périmètre** est la longueur du tour : on additionne les trois côtés, sans diviser par $2$. Pour $6$ cm, $7$ cm et $8$ cm, il mesure $6 + 7 + 8 = 21$ cm.
:::

:::attention La base n'est pas toujours « en bas »
On peut choisir n'importe quel côté comme base. Mais chaque base a **sa** hauteur, et les trois calculs donnent la même aire.
:::

` + BASES + r`

:::propriete Même base et même hauteur
Deux triangles qui ont des bases de même longueur et des hauteurs de même longueur ont la **même aire**, même si leurs formes sont différentes.
:::

` + PARALLELES + r`

:::question Pour un triangle de base $9$ cm et de hauteur $4$ cm, que représente $9 \times 4 = 36$ ?
C'est l'aire du **rectangle** entier. Le triangle en est la moitié : il ne faut pas oublier de diviser par $2$.
:::`
      },
      {
        title: '8. Une médiane partage l\'aire en deux',
        content: r`:::propriete
Une médiane partage un triangle en deux triangles de **même aire**.
:::

` + PARTAGE + r`

:::demonstration À savoir refaire
1. $I$ est le milieu de $[BC]$, donc $BI = IC$ : les deux bases ont la même longueur.
2. Ces bases sont sur la même droite $(BC)$. La hauteur $h$ issue de $A$ est donc la même pour les deux triangles.
3. Ainsi $\dfrac{BI \times h}{2} = \dfrac{IC \times h}{2}$ : les triangles $ABI$ et $AIC$ ont la même aire.
:::

:::question Les deux triangles sont-ils superposables ?
En général non : ils n'ont ni la même forme, ni le même périmètre. Seules leurs aires sont égales.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer l\'aire d\'un triangle',
        example: r`Calculer l'aire du triangle $EFG$.

` + M_AIRE,
        steps: [
          r`**Chercher l'angle droit.** La hauteur tracée, $4$ cm, est perpendiculaire à $[FG]$.`,
          r`**Choisir la base qui va avec.** C'est $[FG]$, qui mesure $7$ cm. La longueur $4{,}5$ cm ne sert pas.`,
          r`**Calculer.** $\dfrac{7 \times 4}{2} = \dfrac{28}{2} = 14$.`,
          r`**Conclure avec l'unité.** L'aire de $EFG$ est $14$ cm².`
        ]
      },
      {
        title: 'Méthode : Calculer une hauteur à partir de l\'aire',
        example: r`Un triangle a une aire de $45$ cm² et une base de $10$ cm. Combien mesure la hauteur correspondante ?`,
        steps: [
          r`**Doubler l'aire.** On trouve l'aire du rectangle : $2 \times 45 = 90$, donc $10 \times h = 90$.`,
          r`**Diviser par la base.** $h = 90 \div 10 = 9$ cm.`,
          r`**Vérifier.** $\dfrac{10 \times 9}{2} = 45$.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'aire d\'une figure composée',
        example: r`Calculer l'aire de cette figure.

` + M_MAISON,
        steps: [
          r`**Découper.** On voit un rectangle et un triangle.`,
          r`**Calculer chaque aire.** Rectangle : $7 \times 4 = 28$ cm². Triangle : $\dfrac{7 \times 3}{2} = 10{,}5$ cm².`,
          r`**Assembler.** $28 + 10{,}5 = 38{,}5$ cm². Pour un morceau **enlevé**, on soustrait.`
        ]
      },
      {
        title: 'Méthode : Savoir si trois longueurs donnent un triangle',
        example: r`Peut-on construire un triangle de côtés $6$ cm, $13$ cm et $8$ cm ?`,
        steps: [
          r`**Repérer la plus grande longueur.** C'est $13$ cm.`,
          r`**Additionner les deux autres.** $6 + 8 = 14$ cm.`,
          r`**Comparer et conclure.** $14 > 13$ : les arcs se coupent, le triangle existe. Avec une somme égale, les points seraient alignés. Avec une somme plus petite, il n'y aurait aucun triangle.`
        ]
      },
      {
        title: 'Méthode : Construire un triangle connaissant ses trois côtés',
        example: r`Construire $ABC$ avec $AB = 6$ cm, $AC = 5$ cm et $BC = 4$ cm.

` + M_CONSTRUIRE,
        steps: [
          r`**Tracer le plus grand côté.** On trace $[AB]$, de $6$ cm.`,
          r`**Tracer les deux arcs.** Centre $A$, rayon $5$ cm, car $AC = 5$ cm. Centre $B$, rayon $4$ cm, car $BC = 4$ cm.`,
          r`**Placer le troisième sommet.** Les arcs se coupent en $C$. On trace $[AC]$ et $[BC]$, et on garde les traits de construction.`
        ]
      },
      {
        title: 'Méthode : Tracer une hauteur ou une médiane',
        example: r`Dans un triangle $ABC$, tracer la hauteur et la médiane issues de $A$.`,
        steps: [
          r`**Repérer le côté opposé à $A$.** C'est $[BC]$ : il ne contient pas $A$. On le prolonge si l'angle en $B$ ou en $C$ est obtus.`,
          r`**Tracer la hauteur à l'équerre.** On pose un côté de l'angle droit sur $(BC)$. On fait glisser l'équerre jusqu'à $A$, puis on trace et on code l'angle droit.`,
          r`**Tracer la médiane à la règle.** On place le milieu $I$ de $[BC]$, on code $BI = IC$, puis on trace $(AI)$.`
        ]
      },
      {
        title: 'Méthode : Construire le cercle circonscrit',
        example: r`Construire le cercle qui passe par les trois sommets d'un triangle $ABC$.`,
        steps: [
          r`**Tracer deux médiatrices.** Par exemple celles de $[AB]$ et de $[BC]$ : deux suffisent, la troisième passe au même point.`,
          r`**Nommer le centre.** Elles se coupent en $O$, à la même distance de $A$, de $B$ et de $C$.`,
          r`**Tracer le cercle.** On pointe le compas en $O$ et on l'ouvre jusqu'à $A$. On contrôle que le cercle passe par $B$ et par $C$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une droite remarquable',
        example: r`Dans un triangle $RST$, une droite passe par $R$. Elle coupe $[ST]$ en $K$, et un codage indique $SK = KT$. Quelle est cette droite ?`,
        steps: [
          r`**Chercher un sommet.** La droite passe par $R$ : c'est une hauteur ou une médiane.`,
          r`**Chercher un milieu.** $SK = KT$, donc $K$ est le milieu de $[ST]$.`,
          r`**Chercher un angle droit.** Aucun n'est codé : rien ne dit que c'est une hauteur.`,
          r`**Conclure.** La droite $(RK)$ est la médiane issue de $R$.`
        ]
      },
      {
        title: 'Méthode : Calculer les angles d\'un triangle isocèle',
        example: r`$ABC$ est isocèle en $A$ et $\widehat{A} = 70^\circ$. Calculer $\widehat{C}$.`,
        steps: [
          r`**Repérer les angles égaux.** Ce sont les angles à la base : $\widehat{B} = \widehat{C}$.`,
          r`**Utiliser la somme des angles.** $\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$, donc $\widehat{B} + \widehat{C} = 180 - 70 = 110^\circ$.`,
          r`**Partager en deux.** $\widehat{C} = 110 \div 2 = 55^\circ$.`,
          r`**Vérifier.** $70 + 55 + 55 = 180$.`
        ]
      },
      {
        title: 'Méthode : Comparer des aires avec une médiane',
        example: r`Dans le triangle $RST$, $M$ est le milieu de $[ST]$. L'aire de $RSM$ est $13$ cm². Calculer l'aire de $RST$.`,
        steps: [
          r`**Comparer les bases.** $M$ est le milieu de $[ST]$, donc $SM = MT$.`,
          r`**Comparer les hauteurs.** $[SM]$ et $[MT]$ sont sur la même droite : la hauteur issue de $R$ est la même.`,
          r`**Conclure.** $RSM$ et $RMT$ ont la même aire, $13$ cm². L'aire de $RST$ est $2 \times 13 = 26$ cm².`
        ]
      }
    ],
    traps: [
      r`Oublier de diviser par $2$ : $\text{base} \times \text{hauteur}$ est l'aire du rectangle, pas celle du triangle.`,
      r`Prendre un côté pour la hauteur. La hauteur est perpendiculaire à la base : cherche le codage de l'angle droit.`,
      r`Confondre médiane et médiatrice. La médiane part d'un sommet ; la médiatrice est perpendiculaire au côté.`
    ],
    recap: [
      r`**Trois longueurs** donnent un triangle si les deux petites, bout à bout, dépassent la plus grande.`,
      r`**Médiatrice** : perpendiculaire à un côté en son milieu. Les trois se coupent au centre du **cercle circonscrit**.`,
      r`**Hauteur** : passe par un sommet, perpendiculaire au côté opposé. Les trois se coupent à l'**orthocentre**.`,
      r`**Médiane** : passe par un sommet et par le milieu du côté opposé. Les trois se coupent au **centre de gravité**.`,
      r`Dans un triangle **isocèle**, ces droites sont confondues pour le sommet principal.`,
      r`**Aire d'un triangle** : $\dfrac{\text{base} \times \text{hauteur}}{2}$.`,
      r`Même base et même hauteur : **même aire**. Une médiane partage l'aire en deux parts égales.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
