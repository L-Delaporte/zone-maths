/**
 * Cours 6G4 : triangles. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans toutes les figures : en bleu le triangle, en vert les codages et les tracés au compas, en violet les médiatrices.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, cercle, L, T, point, code, droit, angle, cote, nom, fleche } = window.MathsGenerators.atelierFigures;
  const BLEU = { fond: C.bleu, c: C.bleu, w: 2.2 }, V = { c: C.vert }, ARC = { c: C.vert, w: 2 };
  const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const mil = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  /** Point à la distance d de S, angle t en degrés compté depuis la droite, y vers le bas */
  const pol = (S, d, t) => [S[0] + d * Math.cos(t * Math.PI / 180), S[1] + d * Math.sin(t * Math.PI / 180)];
  const arc = (S, R, a, b, o = ARC) => ligne(suite(13, (k) => pol(S, R, a + (b - a) * k / 12)), o);
  const G7 = { g: 700 };
  const noms = (P, l) => { const c = [0, 1].map((i) => P.reduce((s, p) => s + p[i], 0) / P.length); return P.map((p, i) => nom(p, l[i], c)).join(''); };

  // Triangles particuliers, posés de travers
  const FAMILLES = (() => {
    const tri = (S, t, a, d1, d2) => [S, pol(S, d1, t), pol(S, d2, t + a)], dit = (x, y, s) => T(x, y, s, { t: 13 });
    const A = tri([42, 78], -72, 90, 72, 52), B = tri([128, 26], 20, 42, 88, 88), D = tri([252, 74], -40, 60, 72, 72);
    return fig('Trois triangles posés de travers. Le premier a un angle droit codé : il est rectangle. Le deuxième a deux côtés qui portent le même codage : il est isocèle. Le troisième a trois côtés qui portent le même codage : il est équilatéral.',
      polygone(A, BLEU) + droit(A[0], A[1], A[2], V) + polygone(B, BLEU) + code(B[0], B[1], 1, V) + code(B[0], B[2], 1, V)
      + polygone(D, BLEU) + code(D[0], D[1], 2, V) + code(D[1], D[2], 2, V) + code(D[0], D[2], 2, V)
      + dit(62, 136, 'rectangle') + dit(172, 136, 'isocèle') + dit(290, 136, 'équilatéral'));
  })();

  // Construction au compas, AB = 8, AC = 6, BC = 5
  const COMPAS = (() => {
    const u = 11, x = (64 + 36 - 25) / 16 * u, y = Math.sqrt((6 * u) ** 2 - x * x), t = Math.atan2(y, x) * 180 / Math.PI, s = Math.atan2(y, 8 * u - x) * 180 / Math.PI;
    const dessin = (X, k) => {
      const A = [X, 90], B = [X + 8 * u, 90], D = [X + x, 90 - y];
      return (k === 3 ? polygone([A, B, D], BLEU) : trait(A, B)) + (k > 1 ? arc(A, 6 * u, -t - 16, -t + 16) + arc(B, 5 * u, 180 + s - 18, 180 + s + 18) + point(D) + T(D[0], D[1] - 12, 'C', G7) : '')
        + point(A) + point(B) + T(X - 4, 108, 'A', G7) + T(X + 8 * u + 4, 108, 'B', G7) + T(X + 4 * u, 132, ['', '1. un côté', '2. deux arcs', '3. on relie'][k], { t: 13 });
    };
    return fig('Trois dessins. Dessin 1 : le segment [AB]. Dessin 2 : un arc de centre A et un arc de centre B se coupent en C, au-dessus de [AB]. Dessin 3 : le triangle ABC est tracé.',
      dessin(0, 1) + dessin(113, 2) + dessin(226, 3));
  })();

  // Avec 4 cm et 3 cm : trop court pour 9 cm, tout juste pour 7 cm
  const TROP_COURT = (() => {
    const u = 15, dessin = (X, n, mot) => {
      const A = [X, 50], B = [X + n * u, 50];
      return trait(A, B) + arc(A, 4 * u, -48, 48) + arc(B, 3 * u, 132, 228) + point(A) + point(B) + T(X - 4, 70, 'A', G7) + T(X + n * u + 4, 70, 'B', G7) + T(X + n * u / 2, 122, mot, { t: 13 });
    };
    return fig('Deux dessins, avec un arc de centre A et de rayon 4 cm et un arc de centre B et de rayon 3 cm. À gauche, AB = 9 cm : les arcs ne se rejoignent pas. À droite, AB = 7 cm : les arcs se touchent en un seul point, sur le segment [AB].',
      dessin(0, 9, 'AB = 9 cm : trop loin') + dessin(200, 7, 'AB = 7 cm : aplati'));
  })();

  // Constructions avec des angles
  const AVEC_ANGLES = (() => {
    const A = [0, 100], B = [110, 100], D = pol(A, 84, -50), E = [172, 100], F = [292, 100], k = 120 * Math.sin(35 * Math.PI / 180) / Math.sin(85 * Math.PI / 180), H = pol(E, k, -60);
    return fig('Deux dessins. À gauche, le triangle ABC : AB = 6 cm, AC = 4,5 cm, et l\'angle en A, entre ces deux côtés, mesure 50 degrés. À droite, le triangle EFG : EF = 6 cm, l\'angle en E mesure 60 degrés et l\'angle en F mesure 35 degrés.',
      polygone([A, B, D], BLEU) + angle(A, B, D, '50°', V) + cote(A, B, '6 cm', D) + cote(A, D, '4,5 cm', B) + noms([A, B, D], 'ABC')
      + polygone([E, F, H], BLEU) + angle(E, F, H, '60°', V) + angle(F, H, E, '35°', V) + cote(E, F, '6 cm', H) + noms([E, F, H], 'EFG'));
  })();

  // Les trois coins découpés forment un angle plat
  const DECOUPAGE = (() => {
    const A = [0, 104], B = [138, 104], D = [50, 10], deg = (P, Q) => Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180 / Math.PI;
    const a = -deg(A, D), b = 180 + deg(B, D), O = [262, 104], coin = (S, t1, t2, c, R) => polygone([S, ...suite(9, (k) => pol(S, R, t1 + (t2 - t1) * k / 8))], { fond: c, f: 0.4, c, w: 1.6 });
    const dans = (S, t, s, c, R = 24) => { const p = pol(S, R, t); return T(p[0], p[1] + 5, s, { g: 700, c }); };
    return fig('À gauche, un triangle dont les trois coins sont coloriés : coin 1 en bleu, coin 2 en rouge, coin 3 en vert. À droite, les trois coins découpés sont posés côte à côte, sommet contre sommet. Leurs bords forment une ligne droite.',
      polygone([A, B, D], { w: 2 }) + coin(A, 0, -a, C.bleu, 38) + coin(B, -180, -180 + b, C.rouge, 38) + coin(D, a > 0 ? 180 - a : 0, deg(D, B), C.vert, 38)
      + fleche([152, 66], [192, 66], { c: C.gris }) + coin(O, 0, -a, C.bleu, 56) + coin(O, -a, -180 + b, C.vert, 56) + coin(O, -180 + b, -180, C.rouge, 56) + L(196, 104, 328, 104, { d: '6 4' })
      + dans(A, -a / 2, '1', C.encre) + dans(B, -180 + b / 2, '2', C.encre, 26) + dans(D, (180 - a + deg(D, B)) / 2, '3', C.encre) + dans(O, -a / 2, '1', C.encre, 36) + dans(O, (-a - 180 + b) / 2, '3', C.encre, 36) + dans(O, -180 + b / 2, '2', C.encre, 40));
  })();

  // Triangle isocèle penché : sommet principal, base, angles égaux
  const ISOCELE = (() => {
    const A = [20, 20], B = pol(A, 150, 6), D = pol(A, 150, 54), I = mil(B, D), Z = pol(A, 172, 30), Y = pol(A, -16, 30);
    return fig('Triangle ABC posé de travers. AB et AC portent le même codage : il est isocèle en A. Les angles en B et en C sont marqués de la même façon. L\'axe de symétrie, en pointillés, passe par A et par le milieu de la base [BC].',
      polygone([A, B, D], BLEU) + code(A, B, 1, V) + code(A, D, 1, V) + angle(B, A, D, '', { ...V, r: 22 }) + angle(D, A, B, '', { ...V, r: 22 }) + trait(Y, Z, { d: '7 5', c: C.gris, w: 1.8 }) + point(I)
      + T(4, 34, 'A', G7) + T(B[0] + 12, B[1] + 2, 'B', G7) + T(D[0] - 4, D[1] + 18, 'C', G7) + T(I[0] + 42, I[1] + 32, 'base [BC]', { t: 13 }) + T(62, 4, 'sommet principal', { t: 13 }));
  })();

  // Les trois médiatrices et le cercle circonscrit
  const CIRCONSCRIT = (() => {
    const O = [110, 100], R = 82, A = pol(O, R, 155), B = pol(O, R, 32), D = pol(O, R, -72);
    const med = (P, Q, n) => { const I = mil(P, Q), d = Math.hypot(I[0] - O[0], I[1] - O[1]), u = [(I[0] - O[0]) / d, (I[1] - O[1]) / d]; return trait([O[0] - 34 * u[0], O[1] - 34 * u[1]], [O[0] + (R + 10) * u[0], O[1] + (R + 10) * u[1]], { c: C.violet, w: 2 }) + code(P, I, n, V) + code(I, Q, n, V) + droit(I, Q, O, V); };
    return fig('Triangle ABC et les médiatrices de ses trois côtés. Elles se coupent au point O. Le cercle de centre O qui passe par A passe aussi par B et par C.',
      cercle(O[0], O[1], R, { c: C.rouge, w: 2.2 }) + polygone([A, B, D], BLEU) + med(A, B, 1) + med(B, D, 2) + med(A, D, 3) + point(O) + [A, B, D].map((P) => point(P)).join('') + noms([A, B, D], 'ABC') + T(O[0] + 21, O[1] + 3, 'O', { g: 700, h: 1 }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6G4'] || {};
  window.MATHS_COURSES['6G4'] = {
    title: '6G4 : Triangles : constructions, triangles particuliers et somme des angles',
    domain: 'Espace et Géométrie',
    intro: r`On a trois baguettes de $9$ cm, $4$ cm et $3$ cm. On veut former un triangle. Impossible ! Avec $9$ cm, $7$ cm et $5$ cm, on y arrive.

**La question du chapitre :** quand un triangle existe-t-il ? Comment le construire, et que peut-on dire de ses angles sans les mesurer ?`,
    prerequis: [
      { id: '6G1', pour: 'cercle, rayon, points à deux distances données' },
      { id: '6G2', pour: 'médiatrice d\'un segment, axe de symétrie' },
      { id: '6G3', pour: 'mesurer et construire un angle, angle plat' }
    ],
    objectives: [
      'Reconnaître un triangle particulier dans toutes les positions.',
      'Construire un triangle avec des longueurs et des angles donnés.',
      'Savoir si trois longueurs donnent un triangle.',
      'Calculer un angle avec la somme des angles d\'un triangle.',
      'Utiliser les angles des triangles particuliers.',
      'Construire le cercle circonscrit et expliquer pourquoi il existe.'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître les triangles particuliers',
        content: r`:::definition
• Un triangle **rectangle** a un angle droit.
• Un triangle **isocèle** a **au moins** deux côtés de même longueur.
• Un triangle **équilatéral** a trois côtés de même longueur.
:::

` + FAMILLES + r`

Penchés ou non, on regarde le **codage**, pas la position.

:::definition Dans un triangle isocèle
Le **sommet principal** est le point commun aux deux côtés égaux. La **base** est le côté en face.
:::

:::exemple
$KLM$ est isocèle en $L$. Son sommet principal est $L$, donc $LK = LM$. Sa base est $[KM]$.
:::

Dans un triangle rectangle, le côté en face de l'angle droit s'appelle l'**hypoténuse**.

:::question La base d'un triangle isocèle est-elle toujours en bas ?
Non. Elle est en face du sommet principal, où qu'il soit.
:::`
      },
      {
        title: '2. Construire avec trois longueurs',
        content: r`On veut $AB = 8$ cm, $AC = 6$ cm et $BC = 5$ cm.
• $C$ est à $6$ cm de $A$ : il est sur le cercle de centre $A$ et de rayon $6$ cm.
• $C$ est à $5$ cm de $B$ : il est sur le cercle de centre $B$ et de rayon $5$ cm.

` + COMPAS + r`

Les deux arcs se coupent en $C$.`
      },
      {
        title: '3. Trois longueurs donnent-elles toujours un triangle ?',
        content: r`Non. Voici deux essais avec $AC = 4$ cm et $BC = 3$ cm.

` + TROP_COURT + r`

À gauche, $4 + 3 < 9$ : les arcs ne se rejoignent pas. À droite, $4 + 3 = 7$ : les points sont **alignés**, le triangle est aplati.

:::propriete Inégalité triangulaire
Un triangle non aplati existe si la plus grande longueur est **strictement plus petite** que la somme des deux autres.
:::`
      },
      {
        title: '4. Construire avec des angles',
        content: AVEC_ANGLES + r`

:::methode Deux longueurs et l'angle entre ces deux côtés
On trace $[AB]$. En $A$, on construit l'angle au rapporteur. Sur le côté de l'angle, on place $C$ à la bonne distance. On relie.
:::

:::methode Une longueur et deux angles
On trace $[EF]$, puis une demi-droite pour l'angle en $E$, une autre pour l'angle en $F$, du même côté. Elles se coupent en $G$.
:::

Un angle droit se trace à l'équerre.`
      },
      {
        title: '5. La somme des angles',
        content: r`:::idee
On découpe les trois coins d'un triangle en papier. On les pose côte à côte, sommet contre sommet.
:::

` + DECOUPAGE + r`

Les trois coins forment un **angle plat** : $180^\circ$. On **admet** que c'est vrai pour tous les triangles : un découpage ne le démontre pas.

:::propriete
Dans **tout** triangle $ABC$, petit ou grand, la somme des trois angles vaut $180^\circ$ :
$$\widehat{A} + \widehat{B} + \widehat{C} = 180^\circ$$
:::

:::exemple
Si $\widehat{A} = 48^\circ$ et $\widehat{B} = 75^\circ$, alors $48 + 75 = 123$ et $180 - 123 = 57$. Donc $\widehat{C} = 57^\circ$.

$D$ est sur la demi-droite $[BC)$, après $C$. Alors $\widehat{BCD}$ est plat. Or $180 - 57 = 123$, donc $\widehat{ACD} = 123^\circ$.
:::

:::question Et dans un quadrilatère ?
Une diagonale intérieure le coupe en deux triangles : la somme vaut $2 \times 180^\circ = 360^\circ$.
:::`
      },
      {
        title: '6. Les angles des triangles rectangles et isocèles',
        content: r`:::propriete Triangle rectangle
Ses deux angles aigus ont pour somme $180^\circ - 90^\circ = 90^\circ$. Réciproquement, si deux angles ont pour somme $90^\circ$, le troisième est droit.
:::

:::propriete Triangle isocèle
Ses deux **angles à la base** ont la même mesure. Réciproquement, un triangle qui a deux angles de même mesure est isocèle.
:::

` + ISOCELE + r`

Pourquoi ? Si on plie le long de l'axe, $B$ vient sur $C$. Les angles $\widehat{B}$ et $\widehat{C}$ se superposent.

:::exemple Un triangle à la fois rectangle et isocèle
Ses deux angles aigus sont égaux, et leur somme vaut $90^\circ$. Chacun mesure $90^\circ \div 2 = 45^\circ$.
:::

:::question $ABC$ est isocèle en $A$ et $\widehat{A} = 50^\circ$. A-t-on $\widehat{B} = 50^\circ$ ?
Non : les angles égaux sont $\widehat{B}$ et $\widehat{C}$. Ils mesurent $130^\circ \div 2 = 65^\circ$.
:::`
      },
      {
        title: '7. Les angles du triangle équilatéral',
        content: r`:::propriete
Chaque angle d'un triangle équilatéral mesure $60^\circ$. Réciproquement, un triangle qui a trois angles de même mesure est équilatéral.
:::

:::demonstration Pourquoi $60^\circ$ ?
1. Le triangle est isocèle en chacun de ses sommets.
2. Ses trois angles ont donc la même mesure.
3. Leur somme vaut $180^\circ$ : chacun mesure $180^\circ \div 3 = 60^\circ$.
:::

Deux angles de $60^\circ$ suffisent : il reste $180^\circ - 120^\circ = 60^\circ$ pour le troisième.`
      },
      {
        title: '8. Médiatrices et cercle circonscrit',
        content: r`:::idee
Où creuser un puits à la même distance de trois maisons $A$, $B$ et $C$ ?
:::

` + CIRCONSCRIT + r`

:::propriete
Les médiatrices des trois côtés d'un triangle sont **concourantes** : elles se coupent en un même point $O$. C'est le centre du **cercle circonscrit**, qui passe par les trois sommets.
:::

:::demonstration Pourquoi la troisième passe aussi par $O$
$O$ est le point où se coupent les médiatrices de $[AB]$ et de $[BC]$.
1. $O$ est sur la médiatrice de $[AB]$, donc $OA = OB$.
2. $O$ est sur la médiatrice de $[BC]$, donc $OB = OC$.
3. Donc $OA = OC$. À égale distance de $A$ et de $C$, $O$ est sur la médiatrice de $[AC]$.
:::

:::exemple
Si $OA = 5$ cm, alors $OB = OC = 5$ cm. Le diamètre est $10$ cm.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Construire un triangle connaissant ses trois côtés',
        example: r`Construire $RST$ tel que $RS = 7$ cm, $RT = 5$ cm et $ST = 4$ cm.`,
        steps: [
          r`**Vérifier.** $5 + 4 = 9$ et $7 < 9$ : le triangle existe.`,
          r`**Tracer un côté.** $[RS]$ mesure $7$ cm.`,
          r`**Tracer deux arcs.** Centre $R$ et rayon $5$ cm, puis centre $S$ et rayon $4$ cm. Ils se coupent en $T$.`,
          r`**Relier et contrôler.** On mesure $[RT]$ et $[ST]$.`
        ]
      },
      {
        title: 'Méthode : Trouver les longueurs possibles du troisième côté',
        example: r`$AB = 10$ cm et $BC = 6$ cm. Quelles sont les longueurs entières possibles pour $AC$ ?`,
        steps: [
          r`**Chercher la limite du haut.** Si $[AC]$ est le plus grand côté : $AC < 10 + 6$, donc $AC < 16$.`,
          r`**Chercher la limite du bas.** Si $[AB]$ est le plus grand : $10 < 6 + AC$, donc $AC > 4$.`,
          r`**Conclure.** $AC$ va de $5$ cm à $15$ cm.`
        ]
      },
      {
        title: 'Méthode : Calculer un angle dans un triangle isocèle',
        example: r`$ABC$ est isocèle en $A$. Calculer $\widehat{B}$ si $\widehat{A} = 32^\circ$, puis $\widehat{A}$ si $\widehat{B} = 32^\circ$.`,
        steps: [
          r`**Repérer les angles égaux.** Isocèle en $A$ : $\widehat{B} = \widehat{C}$.`,
          r`**Si on connaît $\widehat{A}$.** Il reste $180^\circ - 32^\circ = 148^\circ$ pour deux angles égaux : $\widehat{B} = 148^\circ \div 2 = 74^\circ$.`,
          r`**Si on connaît $\widehat{B}$.** On a aussi $\widehat{C} = 32^\circ$, donc $\widehat{A} = 180^\circ - 2 \times 32^\circ = 116^\circ$.`,
          r`**Contrôler.** $32 + 74 + 74 = 180$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître un triangle à ses angles',
        example: r`Dans le triangle $RST$, $\widehat{R} = 24^\circ$ et $\widehat{S} = 132^\circ$. Quelle est sa nature ?`,
        steps: [
          r`**Calculer le troisième angle.** $\widehat{T} = 180^\circ - 24^\circ - 132^\circ = 24^\circ$.`,
          r`**Comparer.** Un angle de $90^\circ$ : rectangle. Deux angles égaux : isocèle. Trois angles de $60^\circ$ : équilatéral.`,
          r`**Conclure.** $\widehat{R} = \widehat{T}$ : le triangle est isocèle en $S$.`
        ]
      },
      {
        title: 'Méthode : Partager 180° en parts égales',
        example: r`Dans $ABC$, $\widehat{B}$ est le double de $\widehat{A}$ et $\widehat{C}$ vaut $6$ fois $\widehat{A}$. Calculer les trois angles.`,
        steps: [
          r`**Compter les parts.** $\widehat{A}$ est une part. En tout : $1 + 2 + 6 = 9$ parts.`,
          r`**Calculer une part.** $180^\circ \div 9 = 20^\circ$.`,
          r`**Conclure.** On trouve $20^\circ$, $40^\circ$ et $120^\circ$ : $20 + 40 + 120 = 180$.`
        ]
      },
      {
        title: 'Méthode : Construire le cercle circonscrit',
        example: r`Construire le cercle circonscrit à $ABC$.`,
        steps: [
          r`**Tracer deux médiatrices.** Au compas, celle de $[AB]$ et celle de $[BC]$. Elles se coupent en $O$.`,
          r`**Tracer le cercle.** Centre $O$, rayon $OA$.`,
          r`**Contrôler.** Le cercle passe aussi par $B$ et par $C$.`
        ]
      }
    ],
    traps: [
      r`« $ABC$ est isocèle en $A$, donc $\widehat{A} = \widehat{B}$ » : faux. Les angles à la base sont $\widehat{B}$ et $\widehat{C}$.`,
      r`« $2$, $6$ et $8$ cm conviennent, car $2 + 6 = 8$ » : faux. Le triangle est aplati. Il faut $8$ **strictement plus petit** que la somme.`,
      r`« Les angles à la base mesurent $60^\circ$ » : faux, sauf si le triangle est équilatéral.`
    ],
    recap: [
      r`Isocèle en $A$ : $AB = AC$ et $\widehat{B} = \widehat{C}$.`,
      r`Un triangle existe si le plus grand côté est strictement plus petit que la somme des deux autres.`,
      r`Dans tout triangle, la somme des angles vaut $180^\circ$.`,
      r`Rectangle : angles aigus de somme $90^\circ$.`,
      r`Équilatéral : trois angles de $60^\circ$.`,
      r`Les trois médiatrices se coupent au centre du cercle circonscrit.`
    ],
    flashcards: avant.flashcards
  };
})();
