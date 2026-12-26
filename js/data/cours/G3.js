/**
 * Cours G3 (3e) : homothéties, agrandissements, réductions, échelles. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures : en bleu la figure de départ, en rouge son image, en gris pointillé les droites qui passent par le centre O.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, L, T, point, fleche, cote } = window.MathsGenerators.atelierFigures;
  const DEPART = { fond: C.bleu, c: C.bleu, w: 2.2 }, IMAGE = { fond: C.rouge, c: C.rouge, w: 2.2 }, AIDE = { c: C.gris, w: 1.4, d: '4 4' }, FIN = { c: C.gris, w: 0.5 };
  const B = { c: C.bleu, g: 700, h: 1 }, R = { c: C.rouge, g: 700, h: 1 }, N = { g: 700, h: 1 };
  const trait = (P, Q, o) => L(P[0], P[1], Q[0], Q[1], o);
  const suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  /** Quadrillage de u pixels par carreau, et la fonction qui y place un point (ordonnées vers le haut) */
  const quadrillage = (x0, x1, y0, y1, u) => [
    suite(x1 - x0 + 1, (i) => L(i * u, 0, i * u, (y1 - y0) * u, FIN)) + suite(y1 - y0 + 1, (i) => L(0, i * u, (x1 - x0) * u, i * u, FIN)),
    ([x, y]) => [(x - x0) * u, (y1 - y) * u]
  ];
  /** Une figure et son image par l'homothétie de centre O (origine) et de rapport k ; places : décalage de chaque nom, en pixels */
  const homothetie = (dit, cadre, S, k, noms, places, placesImage, o) => {
    const [fond, P] = quadrillage(...cadre), O = P([0, 0]), D = S.map(P), I = S.map(([x, y]) => P([k * x, k * y]));
    const nomme = (X, i, d, ap, c) => T(X[0] + d[i][0], X[1] + d[i][1], noms[i] + ap, c);
    return fig(dit, fond + S.map((_, i) => trait(k > 0 ? O : D[i], k > 1 || k < 0 ? I[i] : D[i], AIDE)).join('') + polygone(D, DEPART) + polygone(I, IMAGE)
      + D.map((X) => point(X, C.bleu)).join('') + I.map((X) => point(X, C.rouge)).join('') + point(O)
      + D.map((X, i) => nomme(X, i, places, '', B)).join('') + I.map((X, i) => nomme(X, i, placesImage, '\'', R)).join('') + T(O[0] + o[0], O[1] + o[1], 'O', N));
  };

  const DOUBLE = homothetie('Quadrillage. Le triangle bleu ABC : de O à A, 4 carreaux vers la droite et 1 vers le haut ; [AB] mesure 3 carreaux, [AC] mesure 2 carreaux. Son image, le triangle rouge A\'B\'C\' : de O à A\', 8 carreaux vers la droite et 2 vers le haut ; [A\'B\'] mesure 6 carreaux, [A\'C\'] mesure 4 carreaux. Trois droites en pointillés partent de O et passent par A et A\', B et B\', C et C\'.',
    [-1, 14, -1, 7, 20], [[4, 1], [7, 1], [4, 3]], 2, ['A', 'B', 'C'], [[-10, -6], [2, 18], [-9, -7]], [[-11, -6], [5, 18], [-6, -8]], [-1, 17]);

  const MOITIE = homothetie('Quadrillage. Le quadrilatère bleu DEFG est loin de O. Son image, le quadrilatère rouge D\'E\'F\'G\', est deux fois plus petite et deux fois plus proche de O. Chaque point de l\'image est au milieu du segment qui joint O au point de départ.',
    [-1, 14, -1, 7, 20], [[8, 2], [14, 2], [12, 6], [8, 6]], 0.5, ['D', 'E', 'F', 'G'], [[-10, -6], [5, 18], [4, -8], [-6, -8]], [[1, 26], [2, 18], [6, -7], [-9, -7]], [-1, 17]);

  const DEMI_TOUR = homothetie('Quadrillage, avec O au centre. À droite, le triangle bleu ABC : de O à A, 2 carreaux vers la droite et 1 vers le haut. À gauche, son image, le triangle rouge A\'B\'C\' : de O à A\', 2 carreaux vers la gauche et 1 vers le bas. Les deux triangles ont la même taille ; le rouge a fait un demi-tour autour de O.',
    [-7, 7, -4, 4, 22], [[2, 1], [6, 1], [2, 3]], -1, ['A', 'B', 'C'], [[-10, -6], [6, 18], [-4, -8]], [[12, 17], [-6, -8], [4, 19]], [-9, -7]);

  // Translation et homothétie côte à côte
  const COMPARE = (() => {
    const S = [[8, 112], [48, 112], [8, 82]], V = S.map(([x, y]) => [x + 82, y - 52]), O = [184, 122], E = [[26, -12], [56, -12], [26, -36]], k = 2.4;
    const D = E.map(([x, y]) => [O[0] + x, O[1] + y]), I = E.map(([x, y]) => [O[0] + k * x, O[1] + k * y]), TRAJET = { c: C.gris, w: 1.6 };
    return fig('Deux figures. À gauche, une translation : les trois flèches qui vont du triangle bleu au triangle rouge sont parallèles et de même longueur ; les deux triangles ont la même taille. À droite, une homothétie : les trois flèches suivent des droites qui se coupent en O, elles n\'ont pas la même longueur ; le triangle rouge est plus grand.',
      polygone(S, DEPART) + polygone(V, IMAGE) + S.map((X, i) => fleche(X, V[i], TRAJET)).join('') + T(70, 150, 'Translation', { g: 700 })
      + D.map((X) => trait(O, X, AIDE)).join('') + polygone(D, DEPART) + polygone(I, IMAGE) + D.map((X, i) => fleche(X, I[i], TRAJET)).join('') + point(O) + T(O[0] - 4, O[1] - 9, 'O', N) + T(254, 150, 'Homothétie', { g: 700 }));
  })();

  // Rapport 3 : un carreau devient 9 carreaux
  const AIRES = (() => {
    const u = 25, CASES = [[0, 0], [1, 0], [0, 1]], carre = (x, y, c, f) => polygone([[x, y], [x + 1, y], [x + 1, y - 1], [x, y - 1]].map(([a, b]) => [a * u, b * u]), { fond: c, f, c, w: 1.4 });
    const grands = CASES.map(([x, y], i) => suite(9, (n) => carre(4 + 3 * x + n % 3, -3 * y - Math.floor(n / 3), C.rouge, i ? 0.1 : 0.45))).join('');
    return fig('À gauche, une figure bleue en forme de L : 3 carreaux, dont un plus foncé. À droite, son image rouge de rapport 3 : 27 carreaux. Le carreau foncé est devenu un carré foncé de 3 carreaux sur 3, soit 9 carreaux.',
      CASES.map(([x, y], i) => carre(x, -y, C.bleu, i ? 0.1 : 0.45)).join('') + grands + T(u, 20, '3 carreaux', { c: C.bleu, g: 700 }) + T(7 * u, 20, '27 carreaux', { c: C.rouge, g: 700 }));
  })();

  // Rapport 3 : un cube devient 27 cubes
  const VOLUMES = (() => {
    const cube = (x, n, u, c) => {
      const d = [0.42 * u, -0.36 * u], A = [x, 0], o = { c, w: 1.1 }, P = (a, b, p) => [A[0] + a * u + p * d[0], A[1] - b * u + p * d[1]], tout = { fond: c, c, w: 2.2 };
      return polygone([P(0, 0, 0), P(n, 0, 0), P(n, n, 0), P(0, n, 0)], Object.assign({ f: 0.12 }, tout)) + polygone([P(0, n, 0), P(n, n, 0), P(n, n, n), P(0, n, n)], Object.assign({ f: 0.24 }, tout)) + polygone([P(n, 0, 0), P(n, n, 0), P(n, n, n), P(n, 0, n)], Object.assign({ f: 0.36 }, tout))
        + suite(n - 1, (i) => trait(P(i + 1, 0, 0), P(i + 1, n, 0), o) + trait(P(0, i + 1, 0), P(n, i + 1, 0), o) + trait(P(i + 1, n, 0), P(i + 1, n, n), o) + trait(P(0, n, i + 1), P(n, n, i + 1), o) + trait(P(n, i + 1, 0), P(n, i + 1, n), o) + trait(P(n, 0, i + 1), P(n, n, i + 1), o));
    };
    return fig('À gauche, un petit cube bleu. À droite, son image rouge de rapport 3 : un grand cube formé de 3 étages de 3 sur 3 petits cubes, soit 27 petits cubes.',
      cube(20, 1, 32, C.bleu) + cube(130, 3, 32, C.rouge) + T(42, 22, '1 cube', { c: C.bleu, g: 700 }) + T(190, 22, '27 cubes', { c: C.rouge, g: 700 }));
  })();

  // Les deux configurations de Thalès
  const THALES = (() => {
    const E = [[-32, 44], [22, 44]], duo = (O, k) => { const A = E.map(([x, y]) => [O[0] + x, O[1] + y]), I = E.map(([x, y]) => [O[0] + k * x, O[1] + k * y]); return [polygone([O, ...I], IMAGE) + polygone([O, ...A], DEPART) + point(O), A, I]; };
    const [s1, a, i] = duo([72, 12], 2.1), [s2, b, j] = duo([250, 68], -1.15), t = (P, x, y, s, o) => T(P[0] + x, P[1] + y, s, o);
    return fig('Deux figures. À gauche, rapport positif : le triangle bleu OAB est à l\'intérieur du triangle rouge OA\'B\', A est sur [OA\'] et B sur [OB\']. À droite, rapport négatif : le triangle bleu OAB est sous le point O, le triangle rouge OA\'B\' est au-dessus ; O est entre A et A\', et entre B et B\'. Dans les deux cas, (AB) et (A\'B\') sont parallèles.',
      s1 + s2 + T(72, 3, 'O', N) + t(a[0], -11, 4, 'A', B) + t(a[1], 12, 4, 'B', B) + t(i[0], -4, 18, 'A\'', R) + t(i[1], 6, 18, 'B\'', R)
      + T(268, 73, 'O', N) + t(b[0], -3, 18, 'A', B) + t(b[1], 5, 18, 'B', B) + t(j[0], 6, -7, 'A\'', R) + t(j[1], -4, -7, 'B\'', R)
      + T(66, 146, 'k > 0 : emboîtés', { g: 700 }) + T(246, 146, 'k < 0 : papillon', { g: 700 }));
  })();

  // Méthode 1 : rapport −1,5 à la règle ; 1 cm vaut 30 pixels, OA = 2 cm, OA' = 3 cm
  const CONSTRUIRE = (() => {
    const O = [165, 72], E = [[55, -24], [112, 6], [66, 44]], D = E.map(([x, y]) => [O[0] + x, O[1] + y]), I = E.map(([x, y]) => [O[0] - 1.5 * x, O[1] - 1.5 * y]);
    return fig('Le triangle bleu ABC est à droite de O. Son image rouge A\'B\'C\' est à gauche de O, plus grande et tournée d\'un demi-tour. Les droites (AA\'), (BB\') et (CC\') se coupent en O. OA = 2 cm et OA\' = 3 cm.',
      D.map((X, i) => trait(X, I[i], AIDE)).join('') + polygone(D, DEPART) + polygone(I, IMAGE) + point(O) + D.map((X) => point(X, C.bleu)).join('') + I.map((X) => point(X, C.rouge)).join('')
      + cote(O, D[0], '2 cm', [O[0], 200], { c: C.vert, t: 13 }) + cote(O, I[0], '3 cm', [O[0], 0], { c: C.vert, t: 13 }) + T(O[0], O[1] - 10, 'O', N)
      + T(D[0][0] + 3, D[0][1] - 8, 'A', B) + T(D[1][0] + 12, D[1][1] + 5, 'B', B) + T(D[2][0] + 3, D[2][1] + 18, 'C', B) + T(I[0][0] - 3, I[0][1] + 18, 'A\'', R) + T(I[1][0] - 2, I[1][1] + 19, 'B\'', R) + T(I[2][0] + 2, I[2][1] + 1, 'C\'', Object.assign({ a: 'start' }, R)));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES.G3 || {};
  window.MATHS_COURSES.G3 = {
    title: 'G3 : Homothéties et Effets d\'échelle',
    domain: 'Espace et Géométrie',
    intro: r`Sur l'écran d'un téléphone, on écarte deux doigts : la photo devient trois fois plus large. Les visages gardent leur forme. Mais la photo prend-elle trois fois plus de place ?

**La question du chapitre :** comment agrandir ou réduire une figure sans la déformer ? Que deviennent alors ses longueurs, ses aires et ses volumes ?`,
    prerequis: [
      { id: 'G1', pour: 'reconnaître des triangles emboîtés et un papillon' },
      { id: '5G2', pour: 'faire faire un demi-tour à une figure' },
      { id: '4N4', pour: 'trouver un nombre positif dont on connaît le carré' },
      { id: '5G6', pour: 'calculer un volume et convertir des unités' }
    ],
    objectives: [
      'Construire l\'image d\'une figure par une homothétie.',
      'Dire où est l\'image, et si elle est agrandie ou réduite.',
      'Reconnaître une homothétie, une translation, une symétrie.',
      'Calculer les longueurs, les aires et les volumes de l\'image.',
      'Retrouver le rapport ou le centre d\'une homothétie.',
      'Utiliser l\'échelle d\'un plan ou d\'une maquette.'
    ],
    keyPoints: [
      {
        title: '1. Agrandir ou réduire à partir d\'un point',
        content: r`:::idee
Quand on zoome, un point reste fixe. Tous les autres s'en éloignent, en ligne droite. Ce zoom est une **homothétie**.
:::

On agrandit le triangle bleu à partir de $O$, avec le rapport $2$ :

` + DOUBLE + r`

De $O$ à $A$ : $4$ carreaux vers la droite et $1$ vers le haut. On **double** ce déplacement : $8$ vers la droite et $2$ vers le haut. On arrive en $A'$, l'**image** de $A$.

:::propriete Homothétie de centre $O$ et de rapport $k$ positif
L'image $M'$ d'un point $M$ est sur la demi-droite $[OM)$, à la distance :
$$OM' = k \times OM$$
:::

• Si $k > 1$, c'est un **agrandissement**.
• Si $0 < k < 1$, c'est une **réduction**.
• Si $k = 1$, rien ne bouge.

Avec le rapport $\dfrac{1}{2}$, chaque image est à mi-chemin entre $O$ et le point de départ :

` + MOITIE + r`

:::question Où est l'image du point $O$ lui-même ?
En $O$, car $k \times 0 = 0$. Le centre ne bouge pas.
:::`
      },
      {
        title: '2. Quand le rapport est négatif',
        content: r`:::idee
Avec un rapport négatif, l'image passe **de l'autre côté** du centre.
:::

` + DEMI_TOUR + r`

De $O$ à $A$ : $2$ carreaux vers la droite et $1$ vers le haut. On multiplie par $-1$ : $2$ vers la **gauche** et $1$ vers le **bas**. La figure a fait un demi-tour : c'est la **symétrie centrale** de centre $O$.

On note $|k|$ le nombre $k$ **sans son signe** : $|{-2{,}5}| = 2{,}5$ et $|3| = 3$. On lit « valeur absolue de $k$ ».

:::propriete
L'image $M'$ est sur la droite $(OM)$, à la distance $OM' = |k| \times OM$.
• Le **signe** de $k$ donne le côté.
• Le nombre $|k|$ donne la taille.
• Si $O$ est l'origine d'un repère, $M(x ; y)$ a pour image $M'(kx ; ky)$.
:::

| Rapport | Côté de $O$ | Taille |
| --- | --- | --- |
| $2$ | le même | agrandie |
| $0{,}5$ | le même | réduite |
| $-0{,}5$ | l'autre | réduite |
| $-1$ | l'autre | la même |
| $-2$ | l'autre | agrandie |

:::question $-2$ est plus petit que $1$. Est-ce le rapport d'une réduction ?
Non. On compare $|{-2}| = 2$ à $1$ : c'est un agrandissement.
:::

:::remarque Deux homothéties de même centre, à la suite
On multiplie les rapports : $4$, puis $-0{,}5$, cela revient à $4 \times (-0{,}5) = -2$.
:::`
      },
      {
        title: '3. Ce qui ne change pas : la forme',
        content: r`:::propriete
• Les **angles** gardent la même mesure.
• Des points alignés restent **alignés**.
• Une droite et son image sont **parallèles**.
:::

Une translation (chapitre 4G3) conserve aussi tout cela. Comment les distinguer ?

` + COMPARE + r`

• **Translation** : tous les points font le même trajet. La taille ne change pas.
• **Homothétie** : les trajets suivent des droites passant par $O$. Plus on est loin de $O$, plus le trajet est long.

:::question On ajoute $2$ cm à chaque côté d'un rectangle de $2$ cm sur $4$ cm. Est-ce un agrandissement ?
Non. On obtient $4$ cm sur $6$ cm : un côté a doublé, pas l'autre.
:::`
      },
      {
        title: '4. Longueurs et aires',
        content: r`On compte les carreaux d'une figure et de son image, de rapport $3$ :

` + AIRES + r`

Chaque carreau devient un carré de $3$ sur $3$, donc $9$ carreaux : l'aire est multipliée par $3^2$, pas par $3$. On admet la règle pour tout $k$.

:::propriete Homothétie de rapport $k$
• Les **longueurs** des deux figures (côtés, périmètre, rayon…) sont **proportionnelles** : on multiplie par $|k|$.
• Les **aires** sont multipliées par $k^2$.
:::

:::exemple
Un triangle a un périmètre de $14$ cm et une aire de $8$ cm². On lui applique une homothétie de rapport $-1{,}5$.
• Nouveau périmètre : $1{,}5 \times 14 = 21$ cm.
• Nouvelle aire : $(-1{,}5)^2 \times 8 = 2{,}25 \times 8 = 18$ cm².
:::

:::question Le diamètre d'une pizza double. Faut-il deux fois plus de garniture ?
Non, quatre fois plus : la garniture recouvre une aire, et $2^2 = 4$.
:::`
      },
      {
        title: '5. Volumes',
        content: r`Voici un cube et son image de rapport $3$ :

` + VOLUMES + r`

Le grand cube a $3$ étages de $3 \times 3$ petits cubes, soit $27$ : le volume est multiplié par $3^3$.

:::propriete Homothétie de rapport $k$
Les **volumes** sont multipliés par $|k|^3$. Les masses aussi, si la matière est la même.
:::

:::exemple
Un aquarium contient $250$ L. Sa maquette, de rapport $\dfrac{1}{5}$, contient $250 \times \left(\dfrac{1}{5}\right)^3 = \dfrac{250}{125} = 2$ L.
:::

:::remarque Couper une pyramide ou un cône
Un plan parallèle à la base coupe en haut un petit solide, **réduction** du grand (chapitre G5). Le reste est un **tronc**.
:::`
      },
      {
        title: '6. Retrouver le rapport ou le centre',
        content: r`:::methode Le rapport
On divise une longueur de l'image par la longueur de départ : c'est $|k|$. Le côté où se trouve l'image donne le signe.
:::

:::exemple Avec deux aires
Une figure de $12$ cm² a une image de $27$ cm², du même côté de $O$.
On a $k^2 = \dfrac{27}{12} = 2{,}25$. Comme $1{,}5^2 = 2{,}25$, on trouve $k = 1{,}5$.
:::

:::propriete Le centre
Un point, son image et le centre sont alignés. Le centre est donc le point où se coupent les droites $(AA')$ et $(BB')$, si elles sont distinctes.
:::

:::question $OA = 8$ cm et $OA' = 2$ cm, du même côté. Le rapport est-il $4$ ?
Non. On divise l'image par le départ : $k = \dfrac{2}{8} = 0{,}25$. C'est une réduction.
:::`
      },
      {
        title: '7. Homothétie et théorème de Thalès',
        content: r`Quand $O$, $A$ et $B$ ne sont pas alignés, on retrouve une **configuration de Thalès** (chapitre G1), car $(A'B')$ est parallèle à $(AB)$.

` + THALES + r`

$$\frac{OA'}{OA} = \frac{OB'}{OB} = \frac{A'B'}{AB} = |k|$$

:::exemple
$OA = 5$ cm, $OA' = 8$ cm et $AB = 4$ cm. Alors $|k| = \dfrac{8}{5} = 1{,}6$ et $A'B' = 1{,}6 \times 4 = 6{,}4$ cm.
:::`
      },
      {
        title: '8. Cartes, plans et maquettes',
        content: r`:::definition Échelle
À l'échelle $\dfrac{1}{n}$, $1$ cm représente $n$ cm en réalité. Le plan est une réduction de rapport $\dfrac{1}{n}$. Du plan à la réalité, le rapport est $n$.
:::

:::exemple Sur une carte à l'échelle $\dfrac{1}{25\,000}$
• $6$ cm représentent $6 \times 25\,000 = 150\,000$ cm, soit $1{,}5$ km.
• $1$ cm représente $250$ m. Donc $1$ cm² représente un carré de $250$ m de côté, soit $62\,500$ m².
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Construire l\'image d\'une figure',
        example: r`Construire l'image du triangle $ABC$ par l'homothétie de centre $O$ et de rapport $-1{,}5$.

` + CONSTRUIRE,
        steps: [
          r`**Tracer la droite $(OA)$.** Elle contient aussi l'image de $A$.`,
          r`**Calculer la distance au centre.** On mesure $OA = 2$ cm, donc $OA' = 1{,}5 \times 2 = 3$ cm.`,
          r`**Placer l'image du bon côté.** Le rapport est négatif : $A'$ est de l'autre côté de $O$.`,
          r`**Recommencer avec $B$ et $C$.** Puis relier les images.`,
          r`**Contrôler.** Chaque côté de $A'B'C'$ est parallèle au côté de départ.`
        ]
      },
      {
        title: 'Méthode : Trouver les coordonnées d\'une image',
        example: r`$I(1 ; 2)$ et $A(4 ; 3)$. Trouver l'image $A'$ de $A$ par l'homothétie de centre $I$ et de rapport $-2$.`,
        steps: [
          r`**Lire le déplacement du centre au point.** De $I$ à $A$ : $4 - 1 = 3$ en abscisse et $3 - 2 = 1$ en ordonnée.`,
          r`**Multiplier par le rapport.** $-2 \times 3 = -6$ et $-2 \times 1 = -2$.`,
          r`**Repartir du centre.** $1 + (-6) = -5$ et $2 + (-2) = 0$, donc $A'(-5 ; 0)$.`,
          r`**Contrôler.** Le rapport est négatif : $I$ est bien entre $A$ et $A'$.`
        ]
      },
      {
        title: 'Méthode : Passer d\'une maquette à la réalité',
        example: r`Une maquette de piscine est à l'échelle $\dfrac{1}{40}$. La surface de l'eau y mesure $200$ cm² et le volume d'eau $800$ cm³. Quels sont l'aire et le volume réels ?`,
        steps: [
          r`**Trouver le rapport, dans le bon sens.** De la maquette à la réalité, on agrandit : $k = 40$.`,
          r`**Choisir la puissance.** Pour une aire : $40^2 = 1\,600$. Pour un volume : $40^3 = 64\,000$.`,
          r`**Calculer l'aire.** $200 \times 1\,600 = 320\,000$ cm², soit $32$ m².`,
          r`**Calculer le volume.** $800 \times 64\,000 = 51\,200\,000$ cm³, soit $51{,}2$ m³.`,
          r`**Contrôler.** $51{,}2 \div 32 = 1{,}6$ : une profondeur de $1{,}6$ m est plausible.`
        ]
      }
    ],
    traps: [
      r`Une distance n'est jamais négative. Avec $k = -2$ et $OM = 7$ cm, on a $OM' = 14$ cm.`,
      r`Une aire est multipliée par $k^2$, pas par $k$. Et $5^2 = 25$, pas $10$ ; $0{,}3^2 = 0{,}09$, pas $0{,}9$.`,
      r`Les angles ne sont pas multipliés : un angle de $35^\circ$ mesure encore $35^\circ$ sur l'image.`
    ],
    recap: [
      r`$M'$ est sur la droite $(OM)$, à la distance $OM' = |k| \times OM$.`,
      r`$k > 0$ : même côté de $O$ que $M$. $k < 0$ : de l'autre côté.`,
      r`$|k| > 1$ : agrandissement. $|k| < 1$ : réduction. $k = -1$ : symétrie centrale.`,
      r`Longueurs $\times\,|k|$ ; aires $\times\,k^2$ ; volumes $\times\,|k|^3$.`,
      r`Les angles, l'alignement et le parallélisme sont conservés.`,
      r`$|k| = \dfrac{\text{longueur de l'image}}{\text{longueur de départ}}$ ; avec deux aires, on obtient $k^2$.`,
      r`Échelle $\dfrac{1}{n}$ : $1$ cm représente $n$ cm en réalité.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
