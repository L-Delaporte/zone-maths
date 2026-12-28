/**
 * Cours TG2 : produit scalaire dans l'espace, équations cartésiennes de plans. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, ligne, polygone, point, fleche } = window.MathsGenerators.atelierFigures;

  // Cube ABCDEFGH en perspective, même vue que dans les exercices
  const S = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
  const P = (k) => { const [x, y, z] = S[k]; return [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y]; };
  const NOMS = { A: [-12, 14], B: [6, 18], C: [14, 6], D: [15, 13], E: [-13, 0], F: [-10, -8], G: [12, -4], H: [-6, -9] };
  const CUBE = fig('Cube ABCDEFGH, vu en perspective. ABCD est la face du dessous, EFGH celle du dessus, et E est au-dessus de A. Une flèche va de B à E, une autre de B à G. Le segment [EG] est tracé : le triangle EBG a pour côtés trois diagonales de faces.',
    ['AD', 'DC', 'DH'].map((e) => L(...P(e[0]), ...P(e[1]), { d: '5 4', c: C.gris, w: 1.6 })).join('')
    + polygone([P('E'), P('B'), P('G')], { fond: C.bleu, f: 0.14, w: 0 }) + ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((e) => L(...P(e[0]), ...P(e[1]))).join('')
    + L(...P('E'), ...P('G'), { c: C.vert, w: 2.4 }) + fleche(P('B'), P('E'), { c: C.bleu, w: 3 }) + fleche(P('B'), P('G'), { c: C.rouge, w: 3 })
    + Object.keys(S).map((k) => T(P(k)[0] + NOMS[k][0], P(k)[1] + NOMS[k][1], k, { h: 1 })).join(''));

  // Angle droit en perspective, au point A, entre les directions u et v (vecteurs déjà à la bonne taille)
  const coin = (A, u, v) => ligne([[A[0] + u[0], A[1] + u[1]], [A[0] + u[0] + v[0], A[1] + u[1] + v[1]], [A[0] + v[0], A[1] + v[1]]], { w: 1.5 });
  const sol = (y) => polygone([[14, y + 62], [226, y + 62], [312, y], [100, y]], { fond: C.bleu, f: 0.14, c: C.bleu, w: 1.4 });

  const NORMAL = fig('Plan P vu en perspective. Deux droites du plan, d1 et d2, se coupent au point A. Un vecteur n, vertical, part de A : il fait un angle droit avec d1 et avec d2. Une droite d3 du plan, plus loin, ne passe pas par A : le vecteur n lui est aussi orthogonal.',
    sol(100) + L(100, 131, 226, 131, { c: C.vert, w: 2.4 }) + L(122, 157, 204, 105, { c: C.vert, w: 2.4 }) + L(236, 112, 270, 127, { c: C.orange, w: 2.4 })
    + fleche([163, 131], [163, 34], { c: C.rouge, w: 3 }) + coin([163, 131], [14, 0], [0, -14]) + coin([163, 131], [-13, 8.2], [0, -14]) + point([163, 131])
    + T(177, 40, 'n', { c: C.rouge }) + T(174, 150, 'A') + T(90, 135, 'd₁', { c: C.vert }) + T(215, 100, 'd₂', { c: C.vert, h: 1 }) + T(279, 120, 'd₃', { c: C.orange, h: 1 }) + T(56, 153, 'P', { c: C.bleu }));

  const PROJETE = fig('Plan P vu en perspective et point M au-dessus. H est le point du plan situé à la verticale de M : (MH) est orthogonale au plan. N est un autre point du plan. Le triangle MHN est rectangle en H et [MN] est son hypoténuse. Un vecteur normal n est tracé à gauche, parallèle à (MH).',
    sol(112) + fleche([68, 156], [68, 106], { c: C.orange, w: 3 }) + T(80, 112, 'n', { c: C.orange, h: 1 })
    + L(160, 30, 160, 143, { c: C.rouge, w: 3 }) + L(160, 143, 244, 132, { c: C.vert, w: 2.6 }) + L(160, 30, 244, 132, { c: C.gris, w: 2.2 }) + coin([160, 143], [14, -1.8], [0, -14])
    + point([160, 30], C.rouge) + point([160, 143], C.rouge) + point([244, 132], C.vert) + T(146, 30, 'M') + T(148, 158, 'H') + T(257, 137, 'N', { h: 1 }) + T(46, 168, 'P', { c: C.bleu }));

  const MEDIATEUR = fig('Plan vu en perspective, coupé en I par le segment [AB]. A est au-dessus, B au-dessous, et I est le milieu de [AB]. La droite (AB) est orthogonale au plan. M est un point du plan : les segments [MA] et [MB] portent le même codage, ils ont la même longueur.',
    sol(86) + L(160, 28, 160, 117, { c: C.rouge, w: 2.8 }) + L(160, 117, 160, 148, { c: C.rouge, w: 2, d: '5 4' }) + L(160, 148, 160, 206, { c: C.rouge, w: 2.8 })
    + L(250, 106, 160, 28, { c: C.vert, w: 2.4 }) + L(250, 106, 212.2, 148, { c: C.vert, w: 2, d: '5 4' }) + L(212.2, 148, 160, 206, { c: C.vert, w: 2.4 })
    + [[205, 67, 5, -6], [188, 175, 6, 5]].map(([x, y, a, b]) => L(x - a - 2, y - b, x + a - 2, y + b, { w: 1.8 }) + L(x - a + 3, y - b + (b < 0 ? 4 : -5), x + a + 3, y + b + (b < 0 ? 4 : -5), { w: 1.8 })).join('')
    + coin([160, 117], [-14, 0], [0, -14]) + point([160, 28], C.rouge) + point([160, 206], C.rouge) + point([160, 117]) + point([250, 106], C.vert)
    + T(146, 28, 'A') + T(146, 211, 'B') + T(172, 124, 'I', { h: 1 }) + T(264, 111, 'M', { h: 1 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TG2'] || {};
  window.MATHS_COURSES['TG2'] = {
    title: 'TG2 : Produit scalaire dans l\'espace et équations cartésiennes de plans',
    domain: 'Géométrie de l\'Espace',
    intro: r`Un drone vole au-dessus d'un toit incliné. À quelle distance du toit se trouve-t-il ?

**La question du chapitre :** comment prouver une orthogonalité, décrire un plan par une équation et calculer une distance ?`,
    prerequis: [
      { id: '1G2', pour: 'produit scalaire dans le plan' },
      { id: 'TG1', pour: 'coordonnées, vecteurs directeurs, représentation paramétrique d\'une droite' }
    ],
    objectives: [
      'Calculer un produit scalaire, une longueur et un angle dans l\'espace.',
      'Démontrer que deux droites, ou une droite et un plan, sont orthogonaux.',
      'Trouver un vecteur normal et une équation cartésienne d\'un plan.',
      'Étudier la position relative de droites et de plans.',
      'Calculer un projeté orthogonal, une distance à un plan ou à une droite.',
      'Déterminer un plan médiateur.'
    ],
    keyPoints: [
      {
        title: '1. Le produit scalaire de deux vecteurs',
        content: r`:::idee
Tracés d'un même point, deux vecteurs sont dans un même plan : on y calcule comme en Première.
:::

:::definition
Si $\vec{u}$ et $\vec{v}$ sont non nuls :
$$\vec{u} \cdot \vec{v} = \|\vec{u}\| \times \|\vec{v}\| \times \cos(\widehat{\vec{u}, \vec{v}})$$
Si l'un des deux est nul, $\vec{u} \cdot \vec{v} = 0$.
:::

C'est un **nombre** : positif si l'angle est aigu, négatif s'il est obtus.

:::propriete Orthogonalité
$\vec{u}$ et $\vec{v}$ sont **orthogonaux** si et seulement si $\vec{u} \cdot \vec{v} = 0$.
:::

` + CUBE + r`

:::exemple Dans un cube d'arête 10
$BE = BG = EG = 10\sqrt{2}$ : le triangle $EBG$ est équilatéral, donc $\widehat{EBG} = 60^\circ$.
$$\overrightarrow{BE} \cdot \overrightarrow{BG} = 10\sqrt{2} \times 10\sqrt{2} \times \frac{1}{2} = 100$$
:::`
      },
      {
        title: '2. Calculer avec des vecteurs',
        content: r`:::propriete
Pour tout réel $k$ :
• **symétrie** : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$ ;
• **bilinéarité** : $\vec{u} \cdot (\vec{v} + k\vec{w}) = \vec{u} \cdot \vec{v} + k\,\vec{u} \cdot \vec{w}$ ;
• **carré scalaire** : $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$.
:::

:::exemple Décomposer le long des arêtes
Dans le même cube, on développe $(\overrightarrow{BA} + \overrightarrow{AE}) \cdot (\overrightarrow{BC} + \overrightarrow{CG})$. Trois produits sont nuls (arêtes orthogonales). Il reste $\overrightarrow{AE} \cdot \overrightarrow{CG} = 10^2 = 100$.
:::

On développe aussi un carré : $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$. Avec $\vec{u} - \vec{v}$, seul le double produit change de signe.

:::propriete Formules de polarisation
On isole $\vec{u} \cdot \vec{v}$, ou on soustrait les deux carrés :
$$\begin{aligned} \vec{u} \cdot \vec{v} &= \tfrac{1}{2}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right) \\ \vec{u} \cdot \vec{v} &= \tfrac{1}{2}\left(\|\vec{u}\|^2 + \|\vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2\right) \\ \vec{u} \cdot \vec{v} &= \tfrac{1}{4}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2\right) \end{aligned}$$
:::`
      },
      {
        title: '3. Calculer avec des coordonnées',
        content: r`:::definition Repère orthonormé
Les vecteurs de base sont orthogonaux deux à deux et de norme $1$. Tous les repères du chapitre le sont.
:::

:::propriete
Pour $\vec{u}(x ; y ; z)$ et $\vec{v}(x' ; y' ; z')$ :
$$\begin{gathered} \vec{u} \cdot \vec{v} = xx' + yy' + zz' \\ \|\vec{u}\| = \sqrt{x^2 + y^2 + z^2} \end{gathered}$$
La distance $AB$ est la norme de $\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$.
:::

:::exemple
Soit $\vec{u}(4 ; -1 ; 3)$ et $\vec{v}(2 ; 5 ; -1)$.
• $\vec{u} \cdot \vec{v} = 4 \times 2 + (-1) \times 5 + 3 \times (-1) = 0$ : ils sont orthogonaux.
• $\|\vec{u}\| = \sqrt{4^2 + (-1)^2 + 3^2} = \sqrt{26}$.
:::

Pour un **angle**, voir la méthode : on calcule d'abord son cosinus.`
      },
      {
        title: '4. Droites et plans orthogonaux',
        content: r`:::definition Deux droites
Deux droites sont **orthogonales** si leurs vecteurs directeurs le sont. Elles sont **perpendiculaires** si, en plus, elles sont sécantes.
:::

Dans le cube, $(AB)$ et $(CG)$ sont orthogonales sans se couper.

:::definition Une droite et un plan
Une droite est **orthogonale à un plan** si elle est orthogonale à toutes les droites de ce plan.
:::

:::theoreme
Une droite orthogonale à **deux droites sécantes** d'un plan est orthogonale à ce plan.
:::

:::demonstration
1. La droite est dirigée par $\vec{n}$, les deux droites sécantes par $\vec{u}$ et $\vec{v}$. Toute droite du plan est dirigée par un vecteur $a\vec{u} + b\vec{v}$.
2. $\vec{n} \cdot (a\vec{u} + b\vec{v}) = a \times 0 + b \times 0 = 0$.
:::

:::exemple
Dans le cube, l'arête étant l'unité, on prend le repère $(A ; \overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$ : $\overrightarrow{AG}(1 ; 1 ; 1)$, $\overrightarrow{BD}(-1 ; 1 ; 0)$ et $\overrightarrow{BE}(-1 ; 0 ; 1)$.

$\overrightarrow{AG} \cdot \overrightarrow{BD} = 0$ et $\overrightarrow{AG} \cdot \overrightarrow{BE} = 0$ : la droite $(AG)$ est orthogonale au plan $(BDE)$.
:::`
      },
      {
        title: '5. Vecteur normal à un plan',
        content: r`:::definition
Un vecteur **normal** à un plan est un vecteur **non nul** qui dirige une droite orthogonale à ce plan.
:::

` + NORMAL + r`

$\vec{n}$ est orthogonal à $d_1$ et $d_2$, qui se coupent, donc à toutes les droites du plan, même à $d_3$.

:::propriete
$\vec{n}$ non nul est normal au plan $(ABC)$ dès que $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$.
:::

:::propriete Un point et un vecteur normal
Le plan passant par $A$ et de vecteur normal $\vec{n}$ est formé des points $M$ tels que $\overrightarrow{AM} \cdot \vec{n} = 0$.
:::

:::question Un vecteur normal dirige-t-il une droite du plan ?
Jamais : il « sort » du plan. Un vecteur directeur $\vec{w}$ du plan vérifie $\vec{w} \cdot \vec{n} = 0$.
:::`
      },
      {
        title: '6. Équation cartésienne d\'un plan',
        content: r`:::theoreme
• Un plan de vecteur normal $\vec{n}(a ; b ; c)$ a une équation de la forme $ax + by + cz + d = 0$.
• Réciproquement, si $a$, $b$, $c$ ne sont pas tous nuls, cette équation est celle d'un plan, de vecteur normal $\vec{n}(a ; b ; c)$.
:::

:::demonstration
**Sens direct.** Soit $A(x_A ; y_A ; z_A)$ un point du plan.
1. $M(x ; y ; z)$ est dans le plan si et seulement si $\overrightarrow{AM} \cdot \vec{n} = 0$.
2. Cela s'écrit $a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$.
3. On développe : $ax + by + cz + d = 0$, avec $d = -(ax_A + by_A + cz_A)$.

**Réciproque.** Si $a \neq 0$, le point $A\left(-\dfrac{d}{a} ; 0 ; 0\right)$ vérifie l'équation, qui s'écrit $\overrightarrow{AM} \cdot \vec{n} = 0$. (De même avec $b$ ou $c$.)
:::

:::exemple Plan passant par $A(3 ; 0 ; -2)$, de vecteur normal $\vec{n}(1 ; 5 ; 4)$
Les coefficients sont ceux de $\vec{n}$ : $x + 5y + 4z + d = 0$. Avec $A$ : $3 + 0 - 8 + d = 0$, donc $d = 5$.
:::

**Tester un point** : on remplace $x$, $y$, $z$, on doit obtenir $0$.

Multiplier **toute** l'équation par un nombre non nul, constante comprise, ne change pas le plan.

:::question Dans l'espace, $2x + 7y - 14 = 0$ est-elle l'équation d'une droite ?
Non, celle d'un plan, de vecteur normal $(2 ; 7 ; 0)$. La cote $z$ est libre : il est parallèle à l'axe $(Oz)$. De même, $x = 3$ est un plan orthogonal à l'axe $(Ox)$.
:::`
      },
      {
        title: '7. Positions relatives',
        content: r`| Vecteurs comparés | Colinéaires | Orthogonaux |
|---|---|---|
| droites (vecteurs directeurs) | parallèles | orthogonales |
| plans (vecteurs normaux) | parallèles | perpendiculaires |
| droite et plan ($\vec{u}$ et $\vec{n}$) | **orthogonaux** | **parallèles** |

Dernière ligne inversée : $\vec{n}$ n'est pas une direction du plan.

:::exemple Avec $\mathcal{P} : x - 3y + z - 2 = 0$ et $\vec{n}(1 ; -3 ; 1)$
• Droite passant par $O$, dirigée par $\vec{u}(2 ; 1 ; 1)$ : $\vec{u} \cdot \vec{n} = 0$, elle est parallèle à $\mathcal{P}$. Strictement, car $O$ n'est pas dans $\mathcal{P}$.
• Plan $2x - 6y + 2z + 5 = 0$ : $\vec{n}\,' = 2\vec{n}$, il est parallèle à $\mathcal{P}$. Strictement, car $5 \neq 2 \times (-2)$.
• Plan $3x + y - 4 = 0$ : $3 - 3 + 0 = 0$, il est perpendiculaire à $\mathcal{P}$.
:::

Si $\vec{u} \cdot \vec{n} \neq 0$, la droite coupe le plan en **un seul point** (voir la méthode).

:::remarque Pour aller plus loin : droite commune à deux plans
Pour $x + y - 3 = 0$ et $y - z + 1 = 0$, on pose $y = t$ : $x = 3 - t$ et $z = 1 + t$. On obtient leur droite commune.
:::`
      },
      {
        title: '8. Projeté orthogonal et distance',
        content: r`:::definition
Soit $H$ le **projeté orthogonal** de $M$.
• Sur un plan : la droite passant par $M$ et orthogonale au plan le coupe en $H$.
• Sur une droite dirigée par $\vec{u}$ : $H$ est le point de cette droite tel que $\overrightarrow{MH} \cdot \vec{u} = 0$.
:::

` + PROJETE + r`

:::theoreme
$H$ est le point du plan **le plus proche** de $M$. La longueur $MH$ est la **distance** de $M$ au plan.
:::

:::demonstration
Soit $N$ un point quelconque du plan.
1. $\overrightarrow{MH}$ est orthogonal au plan, qui contient $H$ et $N$ : $\overrightarrow{MH} \cdot \overrightarrow{HN} = 0$.
2. $MN^2 = \|\overrightarrow{MH} + \overrightarrow{HN}\|^2 = MH^2 + 0 + HN^2$.
3. Donc $MN \geqslant MH$, et $MN = MH$ seulement si $N = H$.
:::

Même résultat et même preuve pour une droite.

:::exemple
Le projeté orthogonal de $M(2 ; 5 ; -4)$ sur le plan $(xOy)$ est $H(2 ; 5 ; 0)$. La distance de $M$ à ce plan est $4$.
:::

:::question $N$ est un point du plan et $MN = 7$. La distance de $M$ au plan est-elle $7$ ?
Pas toujours : elle est au plus égale à $7$.
:::

• **Volume** : la hauteur $SH$ d'un tétraèdre $SABC$ est la distance de $S$ au plan $(ABC)$, et $V = \dfrac{1}{3} \times \mathcal{A}_{ABC} \times SH$.
• **Reflet** : le symétrique $M'$ de $M$ par rapport au plan est tel que $H$ est le milieu de $[MM']$.`
      },
      {
        title: '9. Le plan médiateur d\'un segment',
        content: r`:::definition
Le **plan médiateur** de $[AB]$ passe par le milieu $I$ de $[AB]$ et est orthogonal à la droite $(AB)$.
:::

` + MEDIATEUR + r`

:::propriete
Le plan médiateur de $[AB]$ est formé des points $M$ de l'espace tels que $MA = MB$.
:::

:::demonstration
1. $MA^2 - MB^2 = (\overrightarrow{MA} - \overrightarrow{MB}) \cdot (\overrightarrow{MA} + \overrightarrow{MB})$.
2. $\overrightarrow{MA} - \overrightarrow{MB} = \overrightarrow{BA}$ et $\overrightarrow{MA} + \overrightarrow{MB} = 2\overrightarrow{MI}$, donc $MA^2 - MB^2 = 2\,\overrightarrow{AB} \cdot \overrightarrow{IM}$.
3. Cette différence est nulle si et seulement si $M$ est dans le plan médiateur.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver l\'équation cartésienne d\'un plan défini par trois points',
        example: r`Déterminer une équation du plan $(ABC)$ avec $A(1 ; 1 ; 2)$, $B(2 ; 3 ; 2)$ et $C(2 ; 1 ; 0)$.`,
        steps: [
          r`**Calculer deux vecteurs du plan.** $\overrightarrow{AB}(1 ; 2 ; 0)$ et $\overrightarrow{AC}(1 ; 0 ; -2)$. Ils ne sont pas colinéaires.`,
          r`**Chercher un vecteur normal $\vec{n}(a ; b ; c)$.** $\vec{n} \cdot \overrightarrow{AB} = a + 2b = 0$ et $\vec{n} \cdot \overrightarrow{AC} = a - 2c = 0$. On choisit une valeur : $a = 2$ donne $b = -1$ et $c = 1$.`,
          r`**Calculer $d$ avec un point.** $2x - y + z + d = 0$ et $A$ est dans le plan : $2 - 1 + 2 + d = 0$, donc $d = -3$.`,
          r`**Contrôler avec les autres points.** $2x - y + z - 3 = 0$ : pour $B$, $4 - 3 + 2 - 3 = 0$ ; pour $C$, $4 - 1 + 0 - 3 = 0$.`
        ]
      },
      {
        title: 'Méthode : Trouver le point commun d\'une droite et d\'un plan',
        example: r`Soit $\mathcal{P} : 3x - y + z - 4 = 0$ et $\Delta$ : $x = 1 + t$, $y = 2 - t$, $z = -3 + 2t$. Où $\Delta$ coupe-t-elle $\mathcal{P}$ ?`,
        steps: [
          r`**Vérifier qu'il y a un seul point.** $\vec{u}(1 ; -1 ; 2)$ et $\vec{n}(3 ; -1 ; 1)$ : $\vec{u} \cdot \vec{n} = 3 + 1 + 2 = 6 \neq 0$.`,
          r`**Remplacer dans l'équation.** $3(1 + t) - (2 - t) + (-3 + 2t) - 4 = 0$, soit $6t - 6 = 0$.`,
          r`**Résoudre, puis revenir au point.** $t = 1$ : le point est $(2 ; 1 ; -1)$.`,
          r`**Contrôler.** $3 \times 2 - 1 - 1 - 4 = 0$. (Équation en $t$ sans solution : $\Delta$ est strictement parallèle au plan. Vraie pour tout $t$ : elle est incluse.)`
        ]
      },
      {
        title: 'Méthode : Déterminer le projeté orthogonal d\'un point sur un plan',
        example: r`Soit $\mathcal{P} : 2x + y + 2z - 3 = 0$ et $M(5 ; 3 ; 4)$. Déterminer le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$, puis $MH$.`,
        steps: [
          r`**Écrire la droite orthogonale au plan passant par $M$.** Elle est dirigée par $\vec{n}(2 ; 1 ; 2)$ : $x = 5 + 2t$, $y = 3 + t$, $z = 4 + 2t$.`,
          r`**Couper cette droite par le plan.** $2(5 + 2t) + (3 + t) + 2(4 + 2t) - 3 = 0$, soit $18 + 9t = 0$, donc $t = -2$.`,
          r`**Calculer $H$, puis contrôler.** $H(1 ; 1 ; 0)$, et $2 + 1 + 0 - 3 = 0$.`,
          r`**Calculer la distance.** $\overrightarrow{MH}(-4 ; -2 ; -4)$, donc $MH = \sqrt{16 + 4 + 16} = 6$.`
        ]
      },
      {
        title: 'Méthode : Déterminer le projeté orthogonal d\'un point sur une droite',
        example: r`Soit $\Delta$ la droite passant par $A(1 ; 0 ; 2)$ et dirigée par $\vec{u}(1 ; 1 ; 0)$, et $M(3 ; 4 ; -1)$. Déterminer le projeté orthogonal $H$ de $M$ sur $\Delta$, puis $MH$.`,
        steps: [
          r`**Écrire $H$ avec le paramètre.** $H(1 + t ; t ; 2)$, donc $\overrightarrow{MH}(t - 2 ; t - 4 ; 3)$.`,
          r`**Traduire l'orthogonalité.** $\overrightarrow{MH} \cdot \vec{u} = (t - 2) + (t - 4) = 2t - 6 = 0$, donc $t = 3$.`,
          r`**Calculer $H$.** $H(4 ; 3 ; 2)$ et $\overrightarrow{MH}(1 ; -1 ; 3)$.`,
          r`**Calculer la distance.** $MH = \sqrt{1 + 1 + 9} = \sqrt{11}$.`
        ]
      },
      {
        title: 'Méthode : Calculer un angle géométrique',
        example: r`Soit $A(1 ; 1 ; 1)$, $B(2 ; 2 ; 1)$ et $C(2 ; 1 ; 2)$. Calculer l'angle $\widehat{BAC}$.`,
        steps: [
          r`**Calculer les deux vecteurs issus du sommet.** $\overrightarrow{AB}(1 ; 1 ; 0)$ et $\overrightarrow{AC}(1 ; 0 ; 1)$.`,
          r`**Calculer le produit scalaire et les normes.** $\overrightarrow{AB} \cdot \overrightarrow{AC} = 1$, et $AB = AC = \sqrt{2}$.`,
          r`**En déduire le cosinus.** $\cos\widehat{BAC} = \dfrac{\overrightarrow{AB} \cdot \overrightarrow{AC}}{AB \times AC} = \dfrac{1}{\sqrt{2} \times \sqrt{2}} = \dfrac{1}{2}$.`,
          r`**Conclure.** $\widehat{BAC} = 60^\circ$ (à la calculatrice : $\arccos$, en degrés).`
        ]
      },
      {
        title: 'Méthode : Déterminer le plan médiateur d\'un segment',
        example: r`Soit $A(1 ; 0 ; 3)$ et $B(3 ; 4 ; -1)$. Déterminer une équation du plan médiateur de $[AB]$.`,
        steps: [
          r`**Calculer le milieu.** $I(2 ; 2 ; 1)$.`,
          r`**Choisir un vecteur normal.** $\overrightarrow{AB}(2 ; 4 ; -4)$, ou plus simple $\vec{n}(1 ; 2 ; -2)$. L'équation s'écrit $x + 2y - 2z + d = 0$.`,
          r`**Calculer $d$ avec le milieu.** $2 + 4 - 2 + d = 0$, donc $d = -4$ : l'équation est $x + 2y - 2z - 4 = 0$.`
        ]
      }
    ],
    traps: [
      r`Un vecteur normal n'est pas un vecteur directeur du plan. Si $\vec{u}$ et $\vec{n}$ sont colinéaires, la droite est **orthogonale** au plan.`,
      r`Dans l'espace, $ax + by + c = 0$ est un **plan**. Une droite se décrit avec un paramètre.`,
      r`Orthogonale à **une seule** droite d'un plan ne suffit pas : dans un cube, $(BC)$ est orthogonale à $(AB)$, mais incluse dans $(ABC)$.`,
    ],
    recap: [
      r`$\vec{u} \cdot \vec{v} = xx' + yy' + zz'$, nul si $\vec{u} \perp \vec{v}$, et $\|\vec{u}\| = \sqrt{x^2 + y^2 + z^2}$, en repère orthonormé.`,
      r`Droite orthogonale à un plan : il suffit de **deux droites sécantes** de ce plan.`,
      r`$ax + by + cz + d = 0$ est un plan de **vecteur normal** $\vec{n}(a ; b ; c)$. On trouve $d$ avec un point.`,
      r`Droite et plan : $\vec{u} \cdot \vec{n} = 0$ veut dire **parallèles**.`,
      r`**Projeté orthogonal** $H$ sur un plan : on suit $\vec{n}$ depuis $M$. La distance est $MH$.`,
      r`**Plan médiateur** de $[AB]$ : par le milieu, orthogonal à $(AB)$ ; $MA = MB$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
