/**
 * Cours 4G3 : translations. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans toutes les figures : en bleu la figure de départ, en rouge son image, en vert le glissement.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, ligne, rect, L, T, point, nom, cote, code, angle, fleche, repere } = window.MathsGenerators.atelierFigures;
  const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, V = { c: C.vert, w: 2.2 };
  const suite = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join('');
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  /** Quadrillage de c colonnes et l lignes, carreaux de u pixels */
  const carreaux = (c, l, u) => suite(c + 1, (i) => L(i * u, 0, i * u, l * u, { c: C.gris, w: 0.5 })) + suite(l + 1, (j) => L(0, j * u, c * u, j * u, { c: C.gris, w: 0.5 }));
  const centre = (P) => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  const noms = (P, l, c) => P.map((p, i) => nom(p, l[i], centre(P), { c })).join('');

  // Un triangle glisse : trois flèches identiques
  const GLISSE = (() => {
    const u = 27, P = [[1, 5], [3, 6], [2, 3]].map(([x, y]) => [x * u, y * u]), Q = P.map(([x, y]) => [x + 7 * u, y - 2 * u]);
    return fig('Sur un quadrillage, un triangle bleu ABC et son image, le triangle rouge A\'B\'C\'. Trois flèches vertes relient A à A\', B à B\' et C à C\' : elles sont parallèles, de même sens et de même longueur. Chacune avance de 7 carreaux vers la droite et de 2 carreaux vers le haut.',
      carreaux(12, 7, u) + polygone(P, DEPART) + polygone(Q, IMAGE) + P.map((p, i) => fleche(p, Q[i], V)).join('') + noms(P, ['A', 'B', 'C'], C.bleu) + nom(Q[0], 'A\'', Q[1], { c: C.rouge }) + nom(Q[1], 'B\'', centre(Q), { c: C.rouge }) + nom(Q[2], 'C\'', centre(Q), { c: C.rouge }));
  })();

  // Le déplacement se compte d'un point à son image, pas d'un bord à l'autre
  const COMPTER = (() => {
    const u = 30, M = [[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]], pose = (dx) => M.map(([x, y]) => [(x + 1 + dx) * u, (4 - y) * u]), P = pose(0), Q = pose(5);
    return fig('Sur un quadrillage, un motif bleu en forme de L, large de 3 carreaux, et son image rouge. Une flèche verte va du coin en bas à gauche du motif au même coin de l\'image : 5 carreaux. Entre le bord droit du motif et le bord gauche de l\'image, il n\'y a que 2 carreaux vides.',
      carreaux(10, 5, u) + polygone(P, DEPART) + polygone(Q, IMAGE) + point(P[0], C.vert) + point(Q[0], C.vert) + fleche([P[0][0], P[0][1] + 15], [Q[0][0], Q[0][1] + 15], V)
      + T(3.5 * u, 5 * u + 14, 'glissement : 5 carreaux', { c: C.vert }) + L(4 * u, 3.6 * u, 6 * u, 3.6 * u, { c: C.orange, w: 2.2 }) + T(5 * u, 3.6 * u - 8, 'vide : 2', { c: C.orange, h: 1 }));
  })();

  // ABDC est un parallélogramme
  const PARA = (() => {
    const A = [0, 110], B = [150, 74], K = [58, 26], D = [208, -10], g = centre([A, B, K, D]);
    return fig('Quatre points A, B, C et D. Une flèche verte va de A à B, une autre va de C à D : elles sont parallèles, de même sens et de même longueur. En pointillés, les segments [AC] et [BD]. Le quadrilatère ABDC est un parallélogramme.',
      polygone([A, B, D, K], { fond: C.vert, f: 0.08, w: 0 }) + trait(A, K, AIDE) + trait(B, D, AIDE) + fleche(A, B, V) + fleche(K, D, V)
      + point(A) + point(B) + point(K, C.bleu) + point(D, C.rouge) + nom(A, 'A', g) + nom(B, 'B', g) + nom(K, 'C', g, { c: C.bleu }) + nom(D, 'D', g, { c: C.rouge }));
  })();

  const PLAN = repere({
    x: [-4, 5], y: [-3, 4], l: 280, points: [[-3, 1, 'A', C.vert], [1, 3, 'B', C.vert], [-1, -2, 'M', C.bleu], [3, 0, 'M\'', C.rouge]], vecteurs: [[[-3, 1], [1, 3], '', C.vert], [[-1, -2], [3, 0], '', C.vert]],
    dit: 'Repère. Une flèche va de A(-3 ; 1) à B(1 ; 3) : 4 unités vers la droite et 2 vers le haut. La même flèche, partant de M(-1 ; -2), arrive en M\'(3 ; 0).'
  });

  // Ce qui ne change pas
  const CONSERVE = (() => {
    const P = [[0, 84], [104, 84], [66, 6]], Q = P.map(([x, y]) => [x + 172, y + 24]);
    const trio = (S, o, n) => { const g = centre(S); return polygone(S, o) + code(S[1], S[2], 2, V) + code(S[2], S[0], 3, V) + angle(S[0], S[1], S[2], '50°', { r: 20, c: C.vert }) + cote(S[0], S[1], '4 cm', g) + noms(S, n, o.c); };
    return fig('Un triangle bleu ABC et son image, le triangle rouge A\'B\'C\', plus à droite et un peu plus bas. AB et A\'B\' mesurent 4 cm. Les angles en A et en A\' mesurent 50°. BC et B\'C\' portent le même codage, AC et A\'C\' aussi.',
      trio(P, DEPART, ['A', 'B', 'C']) + trio(Q, IMAGE, ['A\'', 'B\'', 'C\'']));
  })();

  // Translation, symétrie axiale, symétrie centrale : le même fanion
  const TROIS = (() => {
    const F = [[0, 0], [30, 12], [0, 24]], drapeau = (f, o) => polygone(F.map(f), o) + ligne([[0, 0], [0, 50]].map(f), { c: o.c, w: 3 });
    const cas = (x, f, aide, s, t) => drapeau(([a, b]) => [x + a, b], DEPART) + drapeau(([a, b]) => { const p = f([a, b]); return [x + p[0], p[1]]; }, IMAGE) + aide(x) + T(x + 43, 118, s, { t: 13 }) + T(x + 43, 134, t, { t: 13, c: C.gris });
    return fig('Trois dessins. Dans chacun, un drapeau bleu et son image rouge. Translation : l\'image a la même position, plus loin. Symétrie axiale : l\'image est retournée, de l\'autre côté d\'un axe en pointillés. Symétrie centrale : l\'image a la tête en bas, de l\'autre côté d\'un point.',
      cas(0, ([a, b]) => [a + 56, b + 38], (x) => fleche([x, 0], [x + 56, 38], V), 'translation', 'elle glisse')
      + cas(108, ([a, b]) => [86 - a, b], (x) => L(x + 43, -6, x + 43, 92, AIDE), 'symétrie axiale', 'elle se retourne')
      + cas(226, ([a, b]) => [86 - a, 94 - b], (x) => point([x + 43, 47], C.vert), 'symétrie centrale', 'elle pivote'));
  })();

  // Frise : quatre motifs, trois glissements
  const FRISE = (() => {
    const u = 80, m = (x) => polygone([[x, 46], [x, 0], [x + 46, 46]], { fond: C.bleu, f: 0.3, c: C.bleu, w: 2 });
    return fig('Frise de quatre triangles identiques, numérotés de 1 à 4. Trois flèches vertes identiques vont du coin gauche de chaque triangle au coin gauche du suivant : 5 cm chacune. Chaque triangle a une largeur de 3 cm.',
      suite(4, (k) => m(k * u) + T(k * u + 14, 38, k + 1, { t: 13 })) + suite(3, (k) => fleche([k * u, 58], [(k + 1) * u, 58], V) + T(k * u + 40, 76, '5 cm', { t: 13, c: C.vert })) + L(3 * u, 58, 3 * u + 46, 58, { c: C.orange, w: 2.2 }) + T(3 * u + 23, 76, '3 cm', { t: 13, c: C.orange }));
  })();

  // Pavage de parallélogrammes
  const PAVAGE = (() => {
    const b = 64, h = 36, i = 20, S = (x, y) => [x * b + y * i, 108 - y * h];
    let s = '';
    for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) s += polygone([S(x, y), S(x + 1, y), S(x + 1, y + 1), S(x, y + 1)], { fond: x || y ? C.gris : C.bleu, f: x || y ? 0.06 : 0.3, w: 1.6 });
    return fig('Pavage de douze parallélogrammes identiques, sur trois rangées de quatre. Le parallélogramme ABCD, colorié, est en bas à gauche : A en bas à gauche, B en bas à droite, C en haut à droite, D en haut à gauche. Une flèche verte va de A à B, une flèche orange va de A à D.',
      s + fleche(S(0, 0), S(1, 0), { c: C.vert, w: 3 }) + fleche(S(0, 0), S(0, 1), { c: C.orange, w: 3 }) + T(-8, 122, 'A', { g: 700 }) + T(70, 125, 'B', { g: 700 }) + T(74, 87, 'C', { g: 700, h: 1 }) + T(10, 67, 'D', { g: 700, h: 1 }));
  })();

  // Construction au compas
  const COMPAS = (() => {
    const A = [0, 92], B = [128, 64], K = [40, 14], D = [168, -14], g = centre([A, B, K, D]);
    const arc = (O, P) => { const R = Math.hypot(P[0] - O[0], P[1] - O[1]), a = Math.atan2(P[1] - O[1], P[0] - O[0]); return ligne(Array.from({ length: 13 }, (_, k) => [O[0] + R * Math.cos(a + (k - 6) * 0.06 * 128 / R), O[1] + R * Math.sin(a + (k - 6) * 0.06 * 128 / R)]), { c: C.violet, w: 1.8 }); };
    return fig('Une flèche va de A à B. Deux arcs de cercle se coupent en D : l\'un a pour centre C et pour rayon AB, l\'autre a pour centre B et pour rayon AC. Les pointillés tracent le parallélogramme ABDC.',
      polygone([A, B, D, K], AIDE) + fleche(A, B, V) + arc(K, D) + arc(B, D) + point(A) + point(B) + point(K, C.bleu) + point(D, C.rouge) + nom(A, 'A', g) + nom(B, 'B', g) + nom(K, 'C', g, { c: C.bleu }) + T(186, -20, 'D', { c: C.rouge, g: 700, h: 1 }));
  })();

  // Image d'un quadrilatère sur quadrillage
  const GRILLE = (() => {
    const u = 27, pt = ([x, y]) => [x * u, (7 - y) * u], P = [[6, 5], [9, 5], [8, 2]].map(pt), Q = [[2, 4], [5, 4], [4, 1]].map(pt), A = pt([10, 3]), B = pt([6, 2]);
    return fig('Quadrillage. Une flèche verte va de A à B : 4 carreaux vers la gauche et 1 vers le bas. Le triangle bleu PQR est à droite. Son image, le triangle rouge P\'Q\'R\', est 4 carreaux plus à gauche et 1 carreau plus bas.',
      carreaux(11, 7, u) + polygone(P, DEPART) + polygone(Q, IMAGE) + fleche(A, B, V) + point(A, C.vert) + point(B, C.vert) + T(A[0] + 11, A[1] - 7, 'A', { c: C.vert, h: 1 }) + T(B[0] - 4, B[1] + 20, 'B', { c: C.vert, h: 1 }) + noms(P, ['P', 'Q', 'R'], C.bleu) + noms(Q, ['P\'', 'Q\'', 'R\''], C.rouge));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4G3'] || {};
  window.MATHS_COURSES['4G3'] = {
    title: '4G3 : Translations et transformations du plan',
    domain: 'Espace et Géométrie',
    intro: r`On ouvre une porte coulissante. On fait défiler une page sur un téléphone. À chaque fois, un objet glisse tout droit, sans tourner.

**La question du chapitre :** quand une figure glisse, où arrive-t-elle, et qu'est-ce qui ne change pas ? On s'en servira pour construire des **frises** et des **pavages**.`,
    prerequis: [
      { id: '5G5', pour: 'propriétés du parallélogramme' },
      { id: '6G2', pour: 'symétrie axiale' },
      { id: '5G2', pour: 'symétrie centrale' },
      { id: '5G1', pour: 'lire et placer des points dans un repère' }
    ],
    objectives: [
      'Décrire une translation : direction, sens et longueur du glissement.',
      'Construire l\'image d\'un point ou d\'une figure, au compas ou sur un quadrillage.',
      'Calculer les coordonnées d\'une image dans un repère.',
      'Utiliser le lien entre translation et parallélogramme.',
      'Trouver une longueur, un angle ou une aire sans mesurer.',
      'Distinguer une translation d\'une symétrie.',
      'Reconnaître et construire une frise ou un pavage.'
    ],
    keyPoints: [
      {
        title: '1. Une translation est un glissement',
        content: r`:::idee
Une figure glisse tout droit. Elle ne tourne pas, elle ne se retourne pas, elle ne change pas de taille.
:::

:::definition Translation qui transforme $A$ en $B$
Elle déplace **tous** les points comme on va de $A$ à $B$ :
• dans la même **direction** : parallèlement à la droite $(AB)$ ;
• dans le même **sens** : de $A$ vers $B$ ;
• de la même **longueur** : la longueur $AB$.
:::

:::exemple
La translation qui transforme $A$ en $A'$ transforme aussi $B$ en $B'$ et $C$ en $C'$.

` + GLISSE + r`

Les trois flèches vertes sont identiques. Le triangle $A'B'C'$ est l'**image** du triangle $ABC$.
:::

:::question Direction et sens, est-ce la même chose ?
Non. Une direction est donnée par une droite, par exemple l'horizontale. Sur cette droite, il y a **deux** sens : vers la gauche ou vers la droite.
:::

:::remarque Pour aller plus loin
En 2nde, on dira « translation de vecteur $\overrightarrow{AB}$ ». C'est la translation qui transforme $A$ en $B$.
:::`
      },
      {
        title: '2. Compter le glissement sur un quadrillage',
        content: r`:::idee
De combien de carreaux ce motif a-t-il glissé ?
:::

` + COMPTER + r`

On choisit un point du motif, ici le coin en bas à gauche. On compte jusqu'au **même** coin de l'image : le motif a glissé de $5$ carreaux vers la droite.

:::attention On ne compte pas le vide
Entre les deux motifs, il y a $2$ carreaux vides. Mais un glissement se mesure **d'un point à son image**, jamais d'un bord à l'autre.
:::

:::question Le résultat change-t-il si on choisit un autre coin ?
Non. Tous les points glissent de la même longueur : chaque coin est à $5$ carreaux de son image.
:::`
      },
      {
        title: '3. Translation et parallélogramme',
        content: PARA + r`

:::propriete
• Si la translation qui transforme $A$ en $B$ transforme $C$ en $D$, alors $ABDC$ est un **parallélogramme**.
• Si $ABDC$ est un parallélogramme, alors la translation qui transforme $A$ en $B$ transforme $C$ en $D$.
:::

Cas particulier : si $C$ est sur la droite $(AB)$, les quatre points sont alignés. On dit que le parallélogramme est **aplati**.

:::exemple
Avec $AB = 7$ cm et $AC = 3$ cm, on obtient $CD = 7$ cm et $BD = 3$ cm : les côtés opposés d'un parallélogramme ont la même longueur.
:::

:::question Pourquoi écrit-on $ABDC$, et non $ABCD$ ?
On nomme les sommets en faisant le tour : $A$, $B$, $D$, $C$. Dans l'ordre $A$, $B$, $C$, $D$, les côtés $[BC]$ et $[DA]$ se croisent.
:::`
      },
      {
        title: '4. Translation dans un repère',
        content: r`:::propriete
Une translation ajoute le même nombre à toutes les abscisses, et le même nombre à toutes les ordonnées.
:::

:::exemple Image de $M(-1 ; -2)$ par la translation qui transforme $A$ en $B$
` + PLAN + r`

De $A(-3 ; 1)$ à $B(1 ; 3)$ : $1 - (-3) = 4$ et $3 - 1 = 2$. On ajoute $4$ à l'abscisse et $2$ à l'ordonnée.
Donc $M'(-1 + 4 ; -2 + 2)$, soit $M'(3 ; 0)$.
:::

• **Revenir en arrière** : pour retrouver $M$ à partir de $M'$, on soustrait $4$, puis $2$.
• **Enchaîner deux translations** : on additionne les déplacements. « $4$ à droite, puis $6$ à gauche » revient à « $2$ à gauche ». Deux translations de suite donnent encore une translation.`
      },
      {
        title: '5. Ce qui ne change pas',
        content: CONSERVE + r`

:::propriete
Une figure et son image sont **superposables**. Une translation conserve donc les **longueurs**, les **angles**, les **périmètres** et les **aires**. Elle conserve aussi l'alignement, les milieux et le parallélisme.
:::

:::propriete Droites et cercles
• L'image d'une droite est une droite **parallèle**.
• L'image d'un cercle est un cercle de **même rayon**. Son centre est l'image du centre.
:::

:::exemple
Un triangle de $30$ cm² glisse de $12$ cm : son image a encore une aire de $30$ cm².
:::

:::demonstration Pourquoi $A'B' = AB$ ?
1. $A'$ et $B'$ sont les images de $A$ et de $B$ par la même translation.
2. Donc $AA'B'B$ est un parallélogramme (on suppose ici que $A'$ n'est pas sur $(AB)$).
3. Ses côtés opposés $[AB]$ et $[A'B']$ ont la même longueur et sont parallèles.
:::

:::question Une droite peut-elle être sa propre image ?
Oui, si elle a la direction du glissement. La translation qui transforme $A$ en $B$ fait glisser la droite $(AB)$ sur elle-même : les deux droites sont confondues.
:::`
      },
      {
        title: '6. Translation ou symétrie ?',
        content: TROIS + r`

| Transformation | Mouvement | Ce qui la définit |
|:---|:---|:---|
| Translation | glisser | un point et son image |
| Symétrie axiale | plier le long d'une droite | un axe |
| Symétrie centrale | faire un demi-tour | un centre |

:::methode Les distinguer
On regarde un détail de la figure, par exemple la pointe du drapeau. S'il est du **même côté** sur la figure et sur son image, et si rien n'est à l'envers, c'est une translation.
:::

:::question Une lettre « O » bien ronde et sa copie, un peu plus loin : est-ce forcément une translation ?
Non, on ne peut pas savoir. Ce « O » a des axes de symétrie et un centre de symétrie : les trois transformations peuvent donner la même image.
:::`
      },
      {
        title: '7. Les frises',
        content: r`:::definition
Une **frise** est une bande où un **motif** est répété par une même translation.
:::

` + FRISE + r`

Le motif $2$ est l'image du motif $1$, le motif $3$ est l'image du motif $2$, et ainsi de suite. Tous gardent la **même orientation** : aucun n'est tourné ni retourné.

:::exemple Avec $4$ motifs
• Du motif $1$ au motif $4$, il y a $3$ glissements : $3 \times 5 = 15$ cm.
• Pour la longueur de la frise, on ajoute la largeur du dernier motif : $15 + 3 = 18$ cm.
:::

:::attention
On compte les glissements, pas les motifs : il y en a **un de moins**.
:::`
      },
      {
        title: '8. Les pavages',
        content: r`:::definition
Un **pavage** recouvre le plan avec des motifs, **sans trou ni chevauchement**.
:::

` + PAVAGE + r`

:::exemple Paver avec un parallélogramme $ABCD$
• La translation qui transforme $A$ en $B$ (en vert) remplit une rangée.
• La translation qui transforme $A$ en $D$ (en orange) donne la rangée suivante.
:::

Tout parallélogramme permet ainsi de paver le plan.

:::question Peut-on paver avec un triangle, en le faisant seulement glisser ?
Non : il reste des trous, en forme de triangle à l'envers. Pour les remplir, il faut aussi un demi-tour.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Construire l\'image d\'un point par translation à la règle et au compas',
        example: r`Construire $D$, image de $C$ par la translation qui transforme $A$ en $B$.` + COMPAS,
        steps: [
          r`**Penser au parallélogramme.** On cherche $D$ tel que $ABDC$ soit un parallélogramme : $CD = AB$ et $BD = AC$.`,
          r`**Reporter $AB$.** On prend l'écartement $AB$. On pique en $C$ et on trace un arc.`,
          r`**Reporter $AC$.** On prend l'écartement $AC$. On pique en $B$ et on trace un second arc, qui coupe le premier.`,
          r`**Contrôler.** Le bon point $D$ est celui qui donne un parallélogramme, et non un quadrilatère croisé : de $C$ à $D$, on va dans le même sens que de $A$ à $B$.`
        ]
      },
      {
        title: 'Méthode : Construire l\'image d\'une figure sur un quadrillage',
        example: r`Construire l'image du triangle $PQR$ par la translation qui transforme $A$ en $B$.` + GRILLE,
        steps: [
          r`**Lire le glissement.** De $A$ à $B$ : $4$ carreaux vers la gauche et $1$ vers le bas.`,
          r`**Déplacer chaque sommet.** On part de $P$ et on compte $4$ carreaux à gauche, puis $1$ vers le bas : on place $P'$. On recommence pour $Q$ et $R$.`,
          r`**Relier.** On trace $P'Q'R'$ dans le même ordre que $PQR$.`,
          r`**Contrôler.** L'image a la même taille et la même orientation.`
        ]
      },
      {
        title: 'Méthode : Calculer les coordonnées d\'une image',
        example: r`On donne $A(2 ; -1)$, $B(-3 ; 3)$ et $C(4 ; 0)$. Calculer les coordonnées de $D$, image de $C$ par la translation qui transforme $A$ en $B$.`,
        steps: [
          r`**Calculer le déplacement.** « Arrivée moins départ » : $-3 - 2 = -5$ en abscisse et $3 - (-1) = 4$ en ordonnée.`,
          r`**L'ajouter au point de départ.** $4 + (-5) = -1$ et $0 + 4 = 4$, donc $D(-1 ; 4)$.`,
          r`**Contrôler le sens.** De $A$ à $B$, on va vers la gauche et vers le haut. De $C$ à $D$ aussi.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une translation dans un parallélogramme',
        example: r`$EFGH$ est un parallélogramme. Quelle est l'image de $E$ par la translation qui transforme $H$ en $G$ ?`,
        steps: [
          r`**Repérer le côté donné.** Le glissement suit le côté $[HG]$, de $H$ vers $G$.`,
          r`**Chercher le côté opposé.** C'est $[EF]$ : il est parallèle à $[HG]$ et de même longueur.`,
          r`**Vérifier le sens.** De $E$ vers $F$, on avance comme de $H$ vers $G$.`,
          r`**Conclure.** L'image de $E$ est $F$.`
        ]
      },
      {
        title: 'Méthode : Trouver une longueur ou un périmètre sans mesurer',
        example: r`Une translation transforme $A$ en $A'$ et $B$ en $B'$. On sait que $AB = 6$ cm, $AA' = 11$ cm, et que $A'$ n'est pas sur $(AB)$. Quel est le périmètre de $AA'B'B$ ?`,
        steps: [
          r`**Reconnaître le parallélogramme.** $A$ et $B$ glissent de la même façon : $AA'B'B$ est un parallélogramme.`,
          r`**Trouver les quatre côtés.** $BB' = AA' = 11$ cm et $A'B' = AB = 6$ cm.`,
          r`**Conclure.** Le périmètre est $2 \times (11 + 6) = 34$ cm.`
        ]
      },
      {
        title: 'Méthode : Construire une frise ou un pavage par translation',
        example: r`Un motif de $4$ cm de large glisse de $6$ cm vers la droite. Combien de motifs peut-on placer au plus sur une bande de $30$ cm ?`,
        steps: [
          r`**Placer le premier motif.** Il occupe $4$ cm. Il reste $30 - 4 = 26$ cm.`,
          r`**Compter les glissements.** $4 \times 6 = 24$ et $5 \times 6 = 30$ : on peut en faire $4$.`,
          r`**Ajouter le premier motif.** $4 + 1 = 5$ : on place $5$ motifs au plus.`,
          r`**Passer au pavage.** Pour un pavage, on construit une rangée, puis on la fait glisser tout entière avec une seconde translation. On contrôle qu'il n'y a ni trou ni chevauchement.`
        ]
      }
    ],
    traps: [
      r`Placer l'image trop près, en comptant le vide entre les deux figures. Le glissement se compte d'un point à **son** image.`,
      r`Écrire $ABCD$ au lieu de $ABDC$ quand $A$ va en $B$ et $C$ en $D$ : on nomme les sommets en faisant le tour.`,
      r`Retourner la figure, comme dans un miroir : c'est une symétrie axiale.`,
      r`Ajouter la longueur du glissement à un côté, à un périmètre ou à une aire. Une figure qui glisse garde ses mesures.`
    ],
    recap: [
      r`**Translation** : tous les points glissent dans la même direction, dans le même sens et de la même longueur.`,
      r`Un glissement se mesure **d'un point à son image**, pas d'un bord à l'autre.`,
      r`Si la translation qui transforme $A$ en $B$ transforme $C$ en $D$, alors $ABDC$ est un **parallélogramme**, et réciproquement.`,
      r`Dans un repère, on ajoute le même nombre à toutes les abscisses, et le même nombre à toutes les ordonnées.`,
      r`Longueurs, angles, périmètres et aires sont **conservés**. L'image d'une droite est une droite parallèle.`,
      r`**Frise** : un motif répété par une même translation. Pour $n$ motifs, il y a $n - 1$ glissements.`,
      r`**Pavage** : le plan recouvert sans trou ni chevauchement, par exemple avec deux translations.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
