/**
 * Cours 4G2 (4e) : Thalès dans un triangle, triangles égaux, cosinus ; pour aller plus loin, droite des milieux et cercle circonscrit.
 * Format : README, « Cours ». Contenu original.
 * Thalès : côté gauche en bleu, côté droit en orange, droites parallèles en rouge. Cosinus : adjacent bleu, opposé orange, hypoténuse rouge.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, L, T, cote, droit, angle, code, cercle, point, nom } = window.MathsGenerators.atelierFigures;
  const trait = (P, Q, c, w = 3, d) => L(P[0], P[1], Q[0], Q[1], { c, w, d });
  const sur = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
  const gras = (P, s) => T(P[0], P[1], s, { g: 700, h: 1 });
  const long = (P, Q, s, dedans, c) => cote(P, Q, s, dedans, { c, g: 700 });
  const gris = (...P) => polygone(P, { fond: C.gris, f: 0.1, c: C.gris, w: 1.4 });
  const mur = (x, y, h) => L(x, y, x, y + h, { c: C.gris, w: 2 });

  // L'arbre et son ombre
  const ARBRE = fig('Triangle vu de profil, pas à l\'échelle. Le point S est au bout des deux ombres, sur le sol. Inès, debout, mesure 1,60 m et ses pieds sont à 2 m de S. L\'arbre est à 12 m de S. Le même rayon de soleil passe par la tête d\'Inès et par le haut de l\'arbre.',
    gris([10, 150], [300, 150], [300, 20]) + trait([10, 150], [300, 20], C.orange, 2.4) + trait([10, 150], [300, 150], C.bleu, 2.4)
    + trait([110, 150], [110, 105.2], C.rouge, 4) + trait([300, 150], [300, 20], C.rouge, 4) + droit([110, 150], [300, 150], [110, 105]) + droit([300, 150], [10, 150], [300, 20])
    + gras([4, 168], 'S') + T(60, 168, '2 m', { c: C.bleu, g: 700 }) + L(10, 180, 300, 180, { c: C.bleu, w: 1.4 }) + T(170, 197, '12 m', { c: C.bleu, g: 700 })
    + T(146, 132, '1,60 m', { c: C.rouge, g: 700, h: 1 }) + T(318, 90, '?', { c: C.rouge, g: 700, t: 17 }));

  // Triangles emboîtés, puis la réduction seule
  const a = [80, 14], b = [16, 144], c = [206, 144], m = sur(a, b, 0.4), n = sur(a, c, 0.4), d = [243, 92];
  const em = ([x, y]) => [x + d[0] - m[0], y + 144 - m[1]];
  const trois = (S, P, Q, w = 3) => trait(S, P, C.bleu, w) + trait(S, Q, C.orange, w) + trait(P, Q, C.rouge, w);
  const THALES = fig('À gauche, un triangle ABC avec M sur le côté [AB], N sur le côté [AC] et (MN) parallèle à (BC). À droite, le petit triangle AMN dessiné seul : il a la même forme que ABC, en plus petit. Les côtés qui se correspondent ont la même couleur : AM et AB en bleu, AN et AC en orange, MN et BC en rouge.',
    gris(a, b, c) + trois(a, b, c) + trait(m, n, C.rouge) + gras([80, 6], 'A') + gras([6, 158], 'B') + gras([216, 158], 'C') + gras([42, 64], 'M') + gras([146, 64], 'N')
    + gris(em(a), em(m), em(n)) + trois(em(a), em(m), em(n)) + gras([em(a)[0], em(a)[1] - 8], 'A') + gras([238, 160], 'M') + gras([322, 160], 'N'));

  // Deux côtés partagés en cinq parts égales
  const e = [120, 14], f = [16, 154], g = [276, 154], tique = (P, Q, k) => { const X = sur(P, Q, k / 5), l = Math.hypot(Q[0] - P[0], Q[1] - P[1]), u = [(P[1] - Q[1]) / l * 5, (Q[0] - P[0]) / l * 5]; return L(X[0] - u[0], X[1] - u[1], X[0] + u[0], X[1] + u[1], { w: 1.6 }); };
  const RECIPROQUE = fig('Triangle ABC dont les côtés [AB] et [AC] sont partagés chacun en cinq parts égales. M est au deuxième repère de [AB] en partant de A, N au deuxième repère de [AC] : la droite (MN) est parallèle à (BC). P est au troisième repère de [AC] : la droite (MP), en pointillés, n\'est pas parallèle à (BC).',
    gris(e, f, g) + trait(e, f, C.bleu) + trait(e, g, C.orange) + trait(f, g, C.rouge) + [1, 2, 3, 4].map((k) => tique(e, f, k) + tique(e, g, k)).join('')
    + trait(sur(e, f, 0.4), sur(e, g, 0.4), C.rouge) + trait(sur(e, f, 0.4), sur(e, g, 0.6), C.gris, 2, '6 5')
    + gras([120, 6], 'A') + gras([6, 168], 'B') + gras([288, 168], 'C') + gras([62, 70], 'M') + gras([198, 67], 'N') + gras([230, 95], 'P'));

  // Les trois cas d'égalité : une paire codée par colonne
  const arc = (S, P, Q, k) => angle(S, P, Q, '', { r: 15 }) + (k > 1 ? angle(S, P, Q, '', { r: 19 }) : '');
  const paire = (x, cas, texte) => {
    const t1 = [[x + 4, 58], [x + 96, 58], [x + 34, 6]], t2 = [[x + 96, 136], [x + 4, 136], [x + 66, 84]];
    return [t1, t2].map(([P, Q, S]) => polygone([P, Q, S], { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 })
      + (cas === 1 ? code(P, Q, 1) + code(P, S, 2) + code(Q, S, 3) : cas === 2 ? code(P, Q, 1) + code(P, S, 2) + arc(P, Q, S, 1) : code(P, Q, 1) + arc(P, Q, S, 1) + arc(Q, P, S, 2))).join('')
      + T(x + 50, 160, texte, { t: 13 });
  };
  const EGALITE = fig('Trois paires de triangles égaux, codés. Première paire : les trois côtés sont égaux deux à deux. Deuxième paire : deux côtés sont égaux deux à deux, ainsi que l\'angle qu\'ils forment. Troisième paire : un côté est égal, ainsi que les deux angles placés à ses extrémités.',
    paire(0, 1, 'cas 1') + paire(116, 2, 'cas 2') + paire(232, 3, 'cas 3'));

  // Deux côtés et un angle non compris : deux triangles
  const h = [20, 130], i = [130, 20], j = [92, 130], k = [168, 130];
  const NON_COMPRIS = fig('Deux triangles ABC et ABD. Ils ont le côté [AB] et l\'angle en B en commun, et AC = AD. Les points C et D sont tous les deux sur la même demi-droite issue de B, mais D est plus loin que C.',
    polygone([h, i, k], { fond: C.orange, f: 0.12, c: C.gris, w: 1 }) + polygone([h, i, j], { fond: C.bleu, f: 0.18, c: C.gris, w: 1 }) + trait(h, i, C.encre) + trait(h, [206, 130], C.encre, 2) + trait(i, j, C.bleu) + trait(i, k, C.orange)
    + code(i, j, 2) + code(i, k, 2) + angle(h, i, k) + gras([130, 12], 'A') + gras([10, 144], 'B') + gras([92, 148], 'C') + gras([168, 148], 'D'));

  // Vocabulaire du cosinus
  const rect3 = (S, P, Q) => polygone([S, P, Q], { fond: C.gris, f: 0.08, c: C.gris, w: 1 }) + trait(S, P, C.bleu) + trait(P, Q, C.orange) + trait(S, Q, C.rouge, 3.5);
  const o = [14, 130], p = [204, 130], q = [204, 24];
  const COSINUS = fig('Triangle ABC rectangle en B. Pour l\'angle en A, marqué d\'un arc : [AB] est le côté adjacent, en bleu ; [BC] est le côté opposé, en orange ; [AC] est l\'hypoténuse, en rouge.',
    rect3(o, p, q) + droit(p, o, q, { c: C.encre }) + angle(o, p, q, '', { c: C.encre, r: 32 }) + gras([4, 144], 'A') + gras([214, 144], 'B') + gras([204, 16], 'C')
    + T(108, 150, 'côté adjacent', { c: C.bleu, g: 700 }) + T(212, 82, 'côté opposé', { c: C.orange, g: 700, a: 'start' }) + long(o, q, 'hypoténuse', p, C.rouge));

  // Le même angle dans deux triangles
  const s = [14, 162], t = [206, 162], u = [206, 18], v = sur(s, t, 2 / 3), w = sur(s, u, 2 / 3);
  const MEME_ANGLE = fig('Triangle ABC rectangle en B. D est sur [AB], E est sur [AC], et le triangle ADE est rectangle en D. Les deux triangles ont le même angle en A. AD = 4 cm, AE = 5 cm, AB = 6 cm et AC = 7,5 cm.',
    rect3(s, t, u) + trait(v, w, C.orange) + droit(t, s, u, { c: C.encre }) + droit(v, s, w, { c: C.encre }) + angle(s, t, u, '', { c: C.encre, r: 26 })
    + gras([4, 176], 'A') + gras([216, 176], 'B') + gras([206, 10], 'C') + gras([152, 152], 'D') + gras([132, 60], 'E')
    + T(78, 180, '4', { c: C.bleu, g: 700 }) + long(s, w, '5', t, C.rouge) + L(14, 190, 206, 190, { c: C.bleu, w: 1.4 }) + T(110, 207, '6', { c: C.bleu, g: 700 }) + T(62, 48, 'AC = 7,5', { c: C.rouge, g: 700 }));

  // Droite des milieux
  const milieux = (A, B, D, plus = '') => { const I = sur(A, B, 0.5), J = sur(A, D, 0.5); return gris(A, B, D) + trait(I, J, C.rouge) + trait(B, D, C.rouge) + code(A, I, 1, { c: C.encre }) + code(I, B, 1, { c: C.encre }) + code(A, J, 2, { c: C.encre }) + code(J, D, 2, { c: C.encre }) + point(I) + point(J) + plus; };
  const MILIEUX = fig('Triangle ABC. I est le milieu de [AB] et J est le milieu de [AC], d\'après le codage. Le segment [IJ] et le côté [BC] sont en rouge : ils sont parallèles, et [IJ] est deux fois plus court.',
    milieux([100, 14], [14, 140], [256, 140]) + gras([100, 6], 'A') + gras([4, 154], 'B') + gras([268, 154], 'C') + gras([42, 78], 'I') + gras([196, 76], 'J'));

  // Cercle circonscrit à un triangle rectangle
  const O = [96, 96], R = 80, K = (deg) => [O[0] + R * Math.cos(deg * Math.PI / 180), O[1] - R * Math.sin(deg * Math.PI / 180)];
  const CERCLE = fig('Cercle de centre O et de diamètre [BC]. A est un point du cercle : le triangle ABC est rectangle en A, et OA = OB = OC. En pointillés, le point D, symétrique de A par rapport à O, et les côtés [BD] et [CD] : ABDC est un rectangle.',
    cercle(O[0], O[1], R, { c: C.gris, w: 2 }) + trait(K(180), K(300), C.gris, 1.8, '6 5') + trait(K(300), K(0), C.gris, 1.8, '6 5') + trait(O, K(300), C.gris, 1.8, '6 5')
    + polygone([K(120), K(180), K(0)], { fond: C.bleu, f: 0.12, c: C.bleu, w: 2.4 }) + trait(K(180), K(0), C.rouge, 3.5) + trait(O, K(120), C.vert)
    + code(O, K(120), 1, { c: C.encre }) + code(O, K(180), 1, { c: C.encre }) + code(O, K(0), 1, { c: C.encre }) + droit(K(120), K(180), K(0), { c: C.encre }) + point(O)
    + nom(K(120), 'A', O) + nom(K(180), 'B', O) + nom(K(0), 'C', O) + nom(K(300), 'D', O) + gras([111, 88], 'O'));

  // Figures des méthodes
  const A1 = [86, 14], B1 = [16, 134], C1 = [226, 134], M1 = sur(A1, B1, 0.4), N1 = sur(A1, C1, 0.4);
  const F1 = fig('Triangle RST, avec U sur [RS], V sur [RT] et (UV) parallèle à (ST).', gris(A1, B1, C1) + trois(A1, B1, C1) + trait(M1, N1, C.rouge) + gras([86, 6], 'R') + gras([6, 148], 'S') + gras([236, 148], 'T') + gras([46, 64], 'U') + gras([154, 62], 'V'));
  const x1 = [16, 22], y1 = [214, 122], x2 = [44, 128], y2 = [186, 16], z = [115, 72];
  const F3 = fig('Les segments [AB] et [CD] se coupent en leur milieu O : OA = OB et OC = OD. Les triangles AOC et BOD sont colorés.',
    polygone([x1, z, x2], { fond: C.bleu, f: 0.18, c: C.bleu, w: 1.6 }) + polygone([y1, z, y2], { fond: C.orange, f: 0.18, c: C.orange, w: 1.6 }) + trait(x1, y1, C.encre, 2.2) + trait(x2, y2, C.encre, 2.2)
    + code(x1, z, 1) + code(z, y1, 1) + code(x2, z, 2) + code(z, y2, 2) + gras([6, 18], 'A') + gras([226, 134], 'B') + gras([34, 144], 'C') + gras([198, 14], 'D') + gras([115, 100], 'O'));
  const F4 = fig('Triangle PQR rectangle en Q. L\'angle en P mesure 37°, PR = 8 cm et PQ est cherché.', rect3([14, 124], [174, 124], [174, 14]) + droit([174, 124], [14, 124], [174, 14], { c: C.encre }) + angle([14, 124], [174, 124], [174, 14], '37°', { c: C.encre }) + gras([4, 138], 'P') + gras([184, 138], 'Q') + gras([184, 14], 'R') + T(94, 144, '?', { c: C.bleu, g: 700, t: 16 }) + long([14, 124], [174, 14], '8 cm', [174, 124], C.rouge));
  const F6 = fig('Triangle ABC. I est le milieu de [AB], d\'après le codage. La droite passant par I et parallèle à (BC) coupe [AC] en J.',
    gris([90, 14], [14, 130], [236, 130]) + trait([20, 72], [196, 72], C.rouge) + trait([14, 130], [236, 130], C.rouge) + code([90, 14], [52, 72], 1, { c: C.encre }) + code([52, 72], [14, 130], 1, { c: C.encre }) + point([52, 72]) + point([163, 72])
    + gras([90, 6], 'A') + gras([4, 144], 'B') + gras([246, 144], 'C') + gras([40, 62], 'I') + gras([174, 62], 'J'));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4G2'] || {};
  window.MATHS_COURSES['4G2'] = {
    title: '4G2 : Triangle rectangle, cercle circonscrit et droite des milieux',
    domain: 'Espace et Géométrie',
    intro: r`Inès veut connaître la hauteur d'un arbre sans y grimper. Elle se place pour que son ombre et celle de l'arbre finissent au même endroit. Sa taille et deux longueurs au sol vont lui donner la réponse.

**La question du chapitre :** comment calculer une longueur ou un angle qu'on ne peut pas mesurer, et comment **prouver** ce qu'on voit sur une figure ?`,
    prerequis: [
      { id: '4N2', pour: 'reconnaître des fractions égales avec un produit en croix' },
      { id: '4G1', pour: 'repérer l\'hypoténuse, utiliser le théorème de Pythagore' },
      { id: '5G3', pour: 'utiliser la somme des angles d\'un triangle' },
      { id: '5G4', pour: 'construire un triangle, connaître la médiane et le cercle circonscrit' }
    ],
    objectives: [
      'Calculer une longueur avec le théorème de Thalès, dans un triangle.',
      'Démontrer que deux droites sont parallèles, ou non.',
      'Démontrer que deux triangles sont égaux, puis en déduire des longueurs ou des angles.',
      'Calculer une longueur ou un angle avec le cosinus, dans un triangle rectangle.',
      'Pour aller plus loin (non exigible en 4e) : droite des milieux, triangle rectangle et cercle.',
    ],
    keyPoints: [
      {
        title: '1. Le théorème de Thalès : calculer une longueur',
        content: r`:::idee
On coupe un triangle par une droite **parallèle** à l'un de ses côtés. Le petit triangle est une **réduction** du grand : toutes ses longueurs sont multipliées par le même nombre.
:::

` + THALES + r`

Même couleur : côtés qui se correspondent.

:::theoreme Théorème de Thalès (admis)
**Si** $M$ est sur le côté $[AB]$ d'un triangle $ABC$, $N$ sur le côté $[AC]$, et si $(MN)$ est **parallèle** à $(BC)$, **alors** :
$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}$$
:::

En haut, le petit triangle $AMN$. En bas, le grand triangle $ABC$. « Est parallèle à » s'écrit $\parallel$ ou $//$.

:::exemple La hauteur de l'arbre
Inès et l'arbre sont verticaux, donc parallèles. Le sommet commun est $S$. Le dessin n'est pas à l'échelle.
:::

` + ARBRE + r`

$$\frac{2}{12} = \frac{1{,}60}{h} \quad \text{donc} \quad h = \frac{12 \times 1{,}60}{2} = 9{,}6$$

L'arbre mesure $9{,}6$ m.

:::question A-t-on aussi $\dfrac{AM}{MB} = \dfrac{MN}{BC}$ ?
Non. $[MB]$ n'est pas un côté du grand triangle. Pour comparer avec $\dfrac{MN}{BC}$, on part toujours du sommet commun : $\dfrac{AM}{AB}$.
:::`
      },
      {
        title: '2. La réciproque : prouver que des droites sont parallèles',
        content: r`:::idee
On ne sait pas si les droites sont parallèles. Pour le savoir, on compare deux quotients.
:::

` + RECIPROQUE + r`

• $M$ et $N$ sont aux $\dfrac{2}{5}$ de leur côté : $(MN) \parallel (BC)$.
• $P$ est aux $\dfrac{3}{5}$ : $(MP)$ et $(BC)$ ne sont pas parallèles.

:::theoreme Réciproque du théorème de Thalès (admise)
**Si** $M$ est sur $[AB]$, $N$ sur $[AC]$, et si $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, **alors** les droites $(MN)$ et $(BC)$ sont **parallèles**.
:::

:::propriete Si les deux quotients sont différents
Les droites ne sont **pas parallèles**. Sinon, le théorème de Thalès donnerait l'égalité.
:::

:::exemple
$AM = 3$ cm, $AB = 4$ cm, $AN = 5$ cm et $AC = 7$ cm.
$$\frac{AM}{AB} = 0{,}75 \quad \text{et} \quad \frac{AN}{AC} = \frac{5}{7} \approx 0{,}71$$
Les quotients sont différents : $(MN)$ et $(BC)$ ne sont pas parallèles.
:::

:::question Pourquoi ne pas calculer aussi $\dfrac{MN}{BC}$ ?
C'est inutile : les deux quotients pris sur les côtés $[AB]$ et $[AC]$ permettent de conclure.
:::`
      },
      {
        title: '3. Des triangles égaux',
        content: r`:::definition Triangles égaux
Deux triangles sont **égaux** quand on peut les superposer. Leurs côtés ont alors les mêmes longueurs, et leurs angles les mêmes mesures.
Les sommets, les côtés et les angles qui se superposent sont dits **homologues**.
:::

:::exemple
$ABC$ et $DEF$ sont égaux. L'ordre des lettres dit quels sommets se superposent : $A$ et $D$, $B$ et $E$, $C$ et $F$. Alors :
• $AB = DE$, $BC = EF$ et $AC = DF$ ;
• $\widehat{ABC} = \widehat{DEF}$, et de même pour les autres angles.
:::

Pour prouver que deux triangles sont égaux, **trois** égalités bien choisies suffisent.

:::propriete Les trois cas d'égalité (admis)
Deux triangles sont égaux s'ils ont :
1. **Trois côtés** égaux deux à deux.
2. Un angle égal, **compris entre** deux côtés égaux.
3. Un côté égal, **compris entre** deux angles égaux.
:::

` + EGALITE + r`

:::question Quel est le lien avec les constructions ?
Chaque cas donne juste ce qu'il faut pour construire un triangle. Deux élèves qui partent des mêmes données obtiennent des triangles superposables.
:::

:::question Trois angles égaux : les triangles sont-ils égaux ?
Pas forcément. Un triangle et son agrandissement ont les mêmes angles, mais pas les mêmes longueurs.
:::

:::attention « Compris entre » est indispensable
Ci-dessous, $ABC$ et $ABD$ ont en commun $[AB]$ et l'angle en $B$, et $AC = AD$. Ils ne sont pas égaux : l'angle en $B$ n'est pas **entre** les deux côtés égaux.
:::

` + NON_COMPRIS + r`

:::question Deux angles égaux, mais un côté égal ailleurs : que faire ?
La somme des angles d'un triangle vaut $180^\circ$ : les troisièmes angles sont donc égaux aussi. On se ramène ainsi au cas 3.
:::`
      },
      {
        title: '4. Le cosinus d\'un angle aigu',
        content: r`Dans un triangle rectangle, on nomme les côtés **par rapport à un angle aigu**.

` + COSINUS + r`

• **Hypoténuse** : en face de l'angle droit.
• **Côté adjacent** : il forme l'angle avec l'hypoténuse.
• **Côté opposé** : en face de l'angle.

:::definition Cosinus
Dans un triangle rectangle :
$$\cos(\text{angle aigu}) = \frac{\text{côté adjacent}}{\text{hypoténuse}}$$
Sur la figure : $\cos(\widehat{BAC}) = \dfrac{AB}{AC}$.
:::

:::propriete
Le côté adjacent est plus court que l'hypoténuse : le cosinus d'un angle aigu est **compris entre $0$ et $1$**. Il n'a pas d'unité.
:::

:::question Quel est le côté adjacent à l'**autre** angle aigu, $\widehat{ACB}$ ?
C'est $[BC]$. Le côté adjacent change avec l'angle : $\cos(\widehat{ACB}) = \dfrac{BC}{AC}$.
:::

**Un agrandissement change-t-il le cosinus ?** Ces deux triangles rectangles ont le même angle en $A$.

` + MEME_ANGLE + r`

:::exemple
Petit triangle : $\dfrac{4}{5} = 0{,}8$. Grand triangle : $\dfrac{6}{7{,}5} = 0{,}8$.
:::

:::propriete
Le cosinus dépend **seulement de la mesure de l'angle**, pas de la taille du triangle.
:::

:::demonstration Pourquoi est-ce toujours vrai ?
1. $(DE)$ et $(BC)$ sont perpendiculaires à $(AB)$ : elles sont parallèles.
2. D'après le théorème de Thalès, $\dfrac{AD}{AB} = \dfrac{AE}{AC}$.
3. Les produits en croix sont égaux : $AD \times AC = AE \times AB$.
4. On divise les deux membres par $AE \times AC$ : $\dfrac{AD}{AE} = \dfrac{AB}{AC}$.
:::`
      },
      {
        title: '5. Calculer avec le cosinus',
        content: r`On règle d'abord la calculatrice en **mode degré**.

| On cherche | Touche | Exemple |
|:---|:---|:---|
| une longueur | $\cos$ | $\cos(50^\circ) \approx 0{,}643$ |
| un angle | $\cos^{-1}$ ou Arccos | $\cos^{-1}(0{,}2) \approx 78^\circ$ |

:::exemple Un côté adjacent : on multiplie
$EFG$ est rectangle en $F$, $EG = 12$ cm et $\widehat{FEG} = 50^\circ$.
$$\cos(50^\circ) = \frac{EF}{12} \quad \text{donc} \quad EF = 12 \times \cos(50^\circ)$$
On obtient $EF \approx 7{,}7$ cm.
:::

:::exemple Une hypoténuse : on divise
$EFG$ est rectangle en $F$, $EF = 9$ cm et $\widehat{FEG} = 50^\circ$.
$$\cos(50^\circ) = \frac{9}{EG} \quad \text{donc} \quad EG = \frac{9}{\cos(50^\circ)}$$
On obtient $EG \approx 14{,}0$ cm.
:::

:::question Comment contrôler le résultat ?
L'hypoténuse doit être le plus long côté : $7{,}7 < 12$ et $14 > 9$. Et plus l'angle est petit, plus son cosinus est proche de $1$.
:::

:::attention
On n'arrondit qu'**à la fin**. La valeur exacte d'un cosinus s'écrit $\dfrac{2}{3}$, et non $0{,}67$.
:::

**Quel outil choisir ?**

| On a… | On utilise |
|:---|:---|
| des droites parallèles, une longueur cherchée | **Thalès** |
| des longueurs sur deux côtés, un parallélisme à prouver | **réciproque de Thalès** |
| un triangle rectangle, deux longueurs, sans angle | **Pythagore** |
| un triangle rectangle, un angle aigu connu ou cherché | **cosinus** |`
      },
      {
        title: '6. Pour aller plus loin : la droite des milieux',
        content: r`Les parties 6 et 7 ne sont **pas exigibles en 4e**.

` + MILIEUX + r`

:::theoreme Théorème de la droite des milieux
**Si** $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$ dans un triangle $ABC$, **alors** :
• $(IJ)$ est **parallèle** à $(BC)$ ;
• $IJ = \dfrac{BC}{2}$, donc $BC = 2 \times IJ$.
:::

:::demonstration C'est Thalès, avec le quotient $\dfrac{1}{2}$
1. $I$ et $J$ sont des milieux : $\dfrac{AI}{AB} = \dfrac{1}{2}$ et $\dfrac{AJ}{AC} = \dfrac{1}{2}$.
2. Réciproque de Thalès : $(IJ) \parallel (BC)$.
3. Théorème de Thalès : $\dfrac{IJ}{BC} = \dfrac{AI}{AB} = \dfrac{1}{2}$.
:::

:::propriete Dans l'autre sens : une parallèle passant par un milieu
**Si** une droite passe par le milieu d'un côté et est parallèle à un deuxième côté, **alors** elle coupe le troisième côté en son milieu.
:::

:::question On joint les milieux des trois côtés. Que devient le périmètre ?
Il est divisé par $2$, comme chaque côté. Avec des côtés de $5$ cm, $8$ cm et $11$ cm, on obtient $2{,}5$ cm, $4$ cm et $5{,}5$ cm : le périmètre passe de $24$ cm à $12$ cm.
:::

:::question On sait seulement que $I$ est le milieu de $[AB]$, et que $J$ est sur $[AC]$. Peut-on conclure ?
Non. $(IJ)$ peut avoir beaucoup de directions. Il faut une deuxième information : « $J$ est un milieu » ou « $(IJ)$ est parallèle à $(BC)$ ».
:::`
      },
      {
        title: '7. Pour aller plus loin : triangle rectangle et cercle',
        content: r`Le **cercle circonscrit** à un triangle passe par ses trois sommets. La **médiane** issue de $A$ joint $A$ au milieu du côté opposé.

` + CERCLE + r`

:::propriete Du triangle rectangle vers le cercle
**Si** $ABC$ est rectangle en $A$, **alors** le centre de son cercle circonscrit est le milieu $O$ de l'hypoténuse $[BC]$. La médiane $[OA]$ est donc un rayon :
$$OA = OB = OC = \frac{BC}{2}$$
:::

:::propriete Du cercle vers le triangle rectangle
**Si** $A$ est un point du cercle de diamètre $[BC]$, autre que $B$ et $C$, **alors** $ABC$ est rectangle **en $A$**.
C'est le cas dès que $O$ est le milieu de $[BC]$ et que $OA = \dfrac{BC}{2}$.
:::

:::demonstration Les deux propriétés avec un rectangle
1. $O$ est le milieu de $[BC]$. On place $D$, symétrique de $A$ par rapport à $O$. Les diagonales de $ABDC$ ont le même milieu : c'est un parallélogramme.
2. Si l'angle en $A$ est droit, c'est un rectangle. Ses diagonales ont la même longueur, donc $OA = OB = OC$.
3. Si $A$ est sur le cercle, alors $AD = BC$. Un parallélogramme dont les diagonales ont la même longueur est un rectangle : l'angle en $A$ est droit.
:::

:::question $[EF]$ est un diamètre, $EF = 9$ cm, et $G$ est un autre point du cercle. Que dire de $EFG$ ?
Il est rectangle en $G$, et la médiane issue de $G$ mesure $9 \div 2 = 4{,}5$ cm.
:::

:::question Un triangle a ses trois sommets sur un cercle. Est-il rectangle ?
Pas forcément : **tout** triangle a un cercle circonscrit. Il est rectangle seulement si l'un de ses côtés est un **diamètre**.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer des longueurs avec le théorème de Thalès',
        example: r`$U$ est sur $[RS]$, $V$ est sur $[RT]$ et $(UV) \parallel (ST)$. On donne $RU = 4$ cm, $US = 6$ cm, $RV = 3$ cm et $ST = 9$ cm. Calculer $RT$ et $UV$.

` + F1,
        steps: [
          r`**Citer les conditions.** Dans le triangle $RST$, $U \in [RS]$ et $V \in [RT]$ (le signe $\in$ se lit « appartient à »), et $(UV) \parallel (ST)$.`,
          r`**Écrire les trois quotients.** Petit triangle en haut, grand triangle en bas : $\dfrac{RU}{RS} = \dfrac{RV}{RT} = \dfrac{UV}{ST}$.`,
          r`**Remplacer.** Le côté entier est $RS = 4 + 6 = 10$ cm, donc $\dfrac{4}{10} = \dfrac{3}{RT} = \dfrac{UV}{9}$.`,
          r`**Faire les produits en croix.** $RT = \dfrac{10 \times 3}{4} = 7{,}5$ cm et $UV = \dfrac{4 \times 9}{10} = 3{,}6$ cm.`,
          r`**Contrôler.** Les côtés du petit triangle sont bien les plus courts.`
        ]
      },
      {
        title: 'Méthode : Savoir si deux droites sont parallèles',
        example: r`$M$ est sur le côté $[AB]$ d'un triangle $ABC$, et $N$ est sur le côté $[AC]$. On donne $AM = 6$ cm, $AB = 16$ cm, $AN = 4{,}5$ cm et $AC = 12$ cm. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?`,
        steps: [
          r`**Calculer le premier quotient.** $\dfrac{AM}{AB} = \dfrac{6}{16} = 0{,}375$.`,
          r`**Calculer le deuxième à part.** $\dfrac{AN}{AC} = \dfrac{4{,}5}{12} = 0{,}375$.`,
          r`**Conclure.** Les quotients sont égaux, avec $M \in [AB]$ et $N \in [AC]$. D'après la réciproque du théorème de Thalès, $(MN) \parallel (BC)$. S'ils étaient différents, les droites ne seraient pas parallèles.`
        ]
      },
      {
        title: 'Méthode : Démontrer que deux triangles sont égaux, puis en déduire une égalité',
        example: r`Les segments $[AB]$ et $[CD]$ se coupent en leur milieu $O$. Démontrer que $AC = BD$.

` + F3,
        steps: [
          r`**Choisir les triangles et associer les sommets.** $[AC]$ et $[BD]$ sont des côtés de $AOC$ et $BOD$. $A$ correspond à $B$, $O$ à $O$ et $C$ à $D$.`,
          r`**Rassembler trois égalités.** $OA = OB$ et $OC = OD$, car $O$ est un milieu. $\widehat{AOC} = \widehat{BOD}$, car ces angles sont opposés par le sommet.`,
          r`**Citer le cas.** L'angle en $O$ est compris entre les deux côtés : les triangles $AOC$ et $BOD$ sont égaux.`,
          r`**Conclure.** $[AC]$ et $[BD]$ sont homologues, donc $AC = BD$.`
        ]
      },
      {
        title: 'Méthode : Calculer une longueur avec le cosinus',
        example: r`$PQR$ est rectangle en $Q$, avec $PR = 8$ cm et $\widehat{QPR} = 37^\circ$. Calculer $PQ$, arrondi au dixième.

` + F4,
        steps: [
          r`**Repérer les côtés.** Pour l'angle en $P$, l'hypoténuse est $[PR]$ et le côté adjacent est $[PQ]$.`,
          r`**Écrire le cosinus.** $\cos(\widehat{QPR}) = \dfrac{PQ}{PR}$, donc $\cos(37^\circ) = \dfrac{PQ}{8}$.`,
          r`**Isoler la longueur.** $PQ = 8 \times \cos(37^\circ)$. Si l'on cherchait l'hypoténuse, on diviserait : $PR = \dfrac{PQ}{\cos(37^\circ)}$.`,
          r`**Calculer en mode degré, puis arrondir.** $PQ \approx 6{,}4$ cm. C'est moins que l'hypoténuse.`
        ]
      },
      {
        title: 'Méthode : Calculer un angle avec le cosinus',
        example: r`$KLM$ est rectangle en $L$, avec $KL = 7$ cm et $KM = 10$ cm. Calculer $\widehat{LKM}$, arrondi au degré.`,
        steps: [
          r`**Repérer les côtés.** L'hypoténuse est $[KM]$. Le côté adjacent à $\widehat{LKM}$ est $[KL]$. S'il manque l'un des deux, on le calcule d'abord avec Pythagore.`,
          r`**Écrire la valeur exacte du cosinus.** $\cos(\widehat{LKM}) = \dfrac{KL}{KM} = \dfrac{7}{10}$.`,
          r`**Utiliser la touche $\cos^{-1}$.** En mode degré, on obtient $\widehat{LKM} \approx 46^\circ$.`,
        ]
      },
      {
        title: 'Méthode : Utiliser un milieu et une parallèle (pour aller plus loin)',
        example: r`$I$ est le milieu de $[AB]$. La parallèle à $(BC)$ passant par $I$ coupe $[AC]$ en $J$. On donne $AC = 9$ cm et $BC = 13$ cm. Calculer $AJ$ et $IJ$.

` + F6,
        steps: [
          r`**Lister ce qu'on sait.** Un milieu, $I$, et une parallèle. Rien ne dit encore que $J$ est un milieu.`,
          r`**Prouver le deuxième milieu.** La droite passe par le milieu de $[AB]$ et est parallèle à $(BC)$ : elle coupe $[AC]$ en son milieu $J$. Donc $AJ = \dfrac{9}{2} = 4{,}5$ cm.`,
          r`**Appliquer le théorème de la droite des milieux.** $IJ = \dfrac{BC}{2} = 6{,}5$ cm.`,
        ]
      },
      {
        title: 'Méthode : Prouver un angle droit avec un cercle (pour aller plus loin)',
        example: r`$[BC]$ est un diamètre d'un cercle de centre $O$ et de rayon $12{,}5$ cm. $A$ est un point du cercle tel que $AB = 7$ cm. Calculer $OA$, puis $AC$.`,
        steps: [
          r`**Reconnaître un rayon.** $A$ est sur le cercle : $OA = 12{,}5$ cm.`,
          r`**Prouver l'angle droit.** $A$ est sur le cercle de diamètre $[BC]$, donc $ABC$ est rectangle en $A$.`,
          r`**Calculer l'hypoténuse.** $BC = 2 \times 12{,}5 = 25$ cm.`,
          r`**Continuer avec Pythagore.** $AC^2 = 25^2 - 7^2 = 625 - 49 = 576$, donc $AC = 24$ cm.`
        ]
      }
    ],
    traps: [
      r`**Mélanger petit et grand triangle.** Avec Thalès, le petit va toujours en haut, le grand en bas.`,
      r`**Prendre un morceau pour un côté.** On écrit $\dfrac{AM}{AB}$, et non $\dfrac{AM}{MB}$. Si $MB$ est donné, on calcule d'abord $AB = AM + MB$.`,
      r`**Confondre théorème et réciproque.** Le théorème donne une longueur ; la réciproque prouve un parallélisme.`,
      r`**Associer les sommets à vue d'œil.** On compare seulement des éléments homologues.`,
      r`**Écrire un cosinus sans angle droit.** Le triangle doit être rectangle, et l'hypoténuse va toujours en bas.`,
    ],
    recap: [
      r`**Thalès** : si $(MN) \parallel (BC)$, avec $M \in [AB]$ et $N \in [AC]$, alors $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$.`,
      r`**Réciproque** : avec $M \in [AB]$ et $N \in [AC]$, si $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, alors $(MN) \parallel (BC)$. Si ces quotients sont différents, les droites ne sont pas parallèles.`,
      r`**Triangles égaux** : trois côtés ; un angle **entre** deux côtés ; un côté **entre** deux angles.`,
      r`**Cosinus** d'un angle aigu, dans un triangle rectangle : côté adjacent divisé par hypoténuse. Il est compris entre $0$ et $1$.`,
      r`**Plus loin, droite des milieux** : parallèle au troisième côté ; le segment des milieux en mesure la moitié.`,
      r`**Plus loin, cercle** : un triangle est rectangle quand un de ses côtés est un diamètre de son cercle circonscrit.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
