/**
 * Cours 2G1 : repérage, milieu, distance. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, repere, T, L, fleche, polygone, cercle, triangle } = window.MathsGenerators.atelierFigures;

  // Trois repères : quelconque, orthogonal, orthonormé
  const axes = (x, titre, I, J, fin) => {
    const O = [x, 112], pt = ([a, b]) => [O[0] + a, O[1] - b], i = pt(I), j = pt(J), u = pt([86, 0]), v = pt(fin);
    const tic = ([a, b]) => cercle(a, b, 3.5, { fond: C.bleu, f: 1, c: C.bleu });
    return fleche(O, u, { w: 1.8 }) + fleche(O, v, { w: 1.8 }) + tic(O) + tic(i) + tic(j) + T(O[0] - 9, O[1] + 15, 'O', { t: 14 }) + T(i[0], i[1] + 19, 'I', { t: 14, c: C.bleu, g: 700 }) + T(j[0] - 12, j[1] + 5, 'J', { t: 14, c: C.bleu, g: 700 })
      + (I[2] ? L(O[0] + 10, O[1], O[0] + 10, O[1] - 10, { c: C.rouge, w: 1.6 }) + L(O[0], O[1] - 10, O[0] + 10, O[1] - 10, { c: C.rouge, w: 1.6 }) : '') + T(x + 36, 150, titre, { t: 14 });
  };
  const REPERES = fig('Trois repères d\'origine O. Le premier, quelconque : les axes ne sont pas perpendiculaires. Le deuxième, orthogonal : les axes sont perpendiculaires, mais OJ est plus long que OI. Le troisième, orthonormé : les axes sont perpendiculaires et OI = OJ.',
    axes(14, 'quelconque', [36, 0], [21, 36], [50, 86]) + axes(124, 'orthogonal', [30, 0, 1], [0, 58], [0, 90]) + axes(232, 'orthonormé', [40, 0, 1], [0, 40], [0, 90]));

  const trait = (X, Y, [a, b], [c, d], o) => L(X(a), Y(b), X(c), Y(d), o);
  const V = [-4, 3], P = [2, -1];
  const MILIEU = repere({ x: [-5, 4], y: [-2, 4], pasX: 1, pasY: 1, norme: true, points: [[...V, 'V', C.bleu], [...P, 'P', C.bleu], [-1, 1, 'M', C.rouge]],
    dit: 'Repère orthonormé. Le voilier V est en (−4 ; 3), le phare P en (2 ; −1). Le segment [VP] est tracé, son milieu M est en (−1 ; 1).',
    plus: ({ X, Y }) => trait(X, Y, V, P, { c: C.bleu, w: 2.2 }) + trait(X, Y, [-1, 1], [-1, 0], { c: C.rouge, w: 1.6, d: '4 3' }) + trait(X, Y, [-1, 1], [0, 1], { c: C.rouge, w: 1.6, d: '4 3' }) });
  const DISTANCE = repere({ x: [-5, 4], y: [-2, 4], pasX: 1, pasY: 1, norme: true, points: [[...V, 'V', C.bleu], [...P, 'P', C.bleu], [2, 3, 'H', C.orange]],
    dit: 'Repère orthonormé. V est en (−4 ; 3), P en (2 ; −1) et H en (2 ; 3). Le triangle VHP est rectangle en H, avec VH = 6 et HP = 4. Son hypoténuse est [VP].',
    plus: ({ X, Y }) => trait(X, Y, V, P, { c: C.bleu, w: 2.4 }) + trait(X, Y, V, [2, 3], { c: C.orange, w: 2, d: '5 4' }) + trait(X, Y, [2, 3], P, { c: C.orange, w: 2, d: '5 4' })
      + L(X(2) - 9, Y(3), X(2) - 9, Y(3) + 9, { c: C.rouge }) + L(X(2) - 9, Y(3) + 9, X(2), Y(3) + 9, { c: C.rouge }) + T(X(-1), Y(3) - 7, '6', { c: C.orange, g: 700, t: 15, h: 1 }) + T(X(2) + 13, Y(1) - 8, '4', { c: C.orange, g: 700, t: 15, h: 1 }) });

  const Q = [[-2, -1], [2, 0], [2, 4], [-2, 3]];
  const LOSANGE = repere({ x: [-4, 4], y: [-2, 5], pasX: 1, pasY: 1, norme: true, points: Q.map((p, i) => [...p, 'ABCD'[i], C.bleu]),
    dit: 'Repère orthonormé. Quadrilatère ABCD : A en (−2 ; −1), B en (2 ; 0), C en (2 ; 4), D en (−2 ; 3). Ses diagonales [AC] et [BD] sont tracées en pointillés.',
    plus: ({ X, Y }) => polygone(Q.map(([a, b]) => [X(a), Y(b)]), { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.2 }) + trait(X, Y, Q[0], Q[2], { c: C.rouge, w: 1.6, d: '5 4' }) + trait(X, Y, Q[1], Q[3], { c: C.rouge, w: 1.6, d: '5 4' }) });

  const CERCLE = repere({ x: [-5, 7], y: [-5, 7], pasX: 1, pasY: 1, norme: true, points: [[1, 1, 'Ω', C.rouge], [4, 5, 'A', C.bleu], [-2, 3, 'B', C.bleu], [6, -2, 'C', C.bleu]],
    dit: 'Repère orthonormé. Cercle de centre Ω (1 ; 1) et de rayon 5. Le point A (4 ; 5) est sur le cercle, B (−2 ; 3) est à l\'intérieur, C (6 ; −2) est à l\'extérieur. Le rayon [ΩA] est tracé.',
    plus: ({ X, Y }) => cercle(X(1), Y(1), X(6) - X(1), { c: C.rouge, w: 2 }) + trait(X, Y, [1, 1], [4, 5], { c: C.rouge, w: 1.6 }) });

  const RECTANGLE = triangle({ A: [0, 0], B: [6, 0], C: [0, 3.6] }, { droit: 'A', cotes: { AB: 'adjacent à B', BC: 'hypoténuse', AC: 'opposé à B' }, l: 190, h: 105, dit: 'Triangle ABC rectangle en A. Pour l\'angle B, [AB] est le côté adjacent, [AC] le côté opposé, [BC] l\'hypoténuse.' });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2G1'] || {};
  window.MATHS_COURSES['2G1'] = {
    title: '2G1 : Repérage cartésien, milieu d\'un segment et distance dans le plan',
    domain: 'Géométrie',
    intro: r`Sur une carte marine quadrillée, un voilier est en $V(-4 ; 3)$ et un phare en $P(2 ; -1)$. L'unité est le mille marin. À quelle distance est le phare ? Où est le milieu du trajet ?

**La question du chapitre :** comment calculer et **prouver**, en géométrie, avec des coordonnées ?`,
    prerequis: [
      { id: '4G1', pour: 'le théorème de Pythagore et sa réciproque' },
      { id: '5G5', pour: 'les propriétés des quadrilatères particuliers' },
      { id: '2N1', pour: 'simplifier une racine carrée' },
      { id: '2N2', pour: 'développer un carré' }
    ],
    objectives: [
      'Reconnaître un repère orthonormé.',
      'Calculer les coordonnées du milieu d\'un segment.',
      'Calculer la distance entre deux points dans un repère orthonormé.',
      'Prouver la nature d\'un triangle ou d\'un quadrilatère.',
      'Trouver un symétrique ou le quatrième sommet d\'un parallélogramme.',
      'Dire si un point est sur un cercle.',
      'Réinvestir Pythagore, Thalès, la trigonométrie, les volumes.'
    ],
    keyPoints: [
      {
        title: '1. Se repérer dans le plan',
        content: r`:::definition Repère
Trois points non alignés $O$, $I$, $J$ forment un repère : $O$ est l'**origine**, $(OI)$ l'axe des abscisses, $(OJ)$ l'axe des ordonnées. Tout point a un seul couple de coordonnées $(x ; y)$ : son **abscisse** $x$, puis son **ordonnée** $y$.
:::

` + REPERES + r`

:::definition
• Repère **orthogonal** : les axes sont perpendiculaires.
• Repère **orthonormé** : les axes sont perpendiculaires **et** $OI = OJ = 1$.
:::

:::exemple
Dans un repère orthonormé, $A(-3 ; 5)$ est à la distance $5$ de l'axe des abscisses et à la distance $3$ de l'axe des ordonnées.
:::`
      },
      {
        title: '2. Le milieu d\'un segment',
        content: r`:::idee
Le nombre à mi-chemin entre $-4$ et $2$ est leur **moyenne**, $-1$. On fait de même avec les ordonnées.
:::

` + MILIEU + r`

:::propriete Vraie dans tout repère (admise, voir 2G2)
Le milieu $M$ de $[AB]$ a pour coordonnées :
$$x_M = \frac{x_A + x_B}{2} \qquad y_M = \frac{y_A + y_B}{2}$$
:::

:::exemple Le voilier à mi-chemin
$$\begin{aligned} x_M &= \frac{-4 + 2}{2} = -1 \\ y_M &= \frac{3 + (-1)}{2} = 1 \end{aligned}$$
Le milieu est $M(-1 ; 1)$.
:::

:::question Pourquoi pas $\dfrac{x_B - x_A}{2}$ ?
Ici, on aurait $\dfrac{2 - (-4)}{2} = 3$, qui n'est pas entre $-4$ et $2$. C'est la moitié de l'**écart**, pas une position.
:::`
      },
      {
        title: '3. La distance entre deux points',
        content: r`:::idee
De $V$ à $P$ en suivant le quadrillage : $6$ unités vers la droite, puis $4$ vers le bas. Un **triangle rectangle** apparaît.
:::

` + DISTANCE + r`

:::propriete Dans un repère orthonormé seulement
$$AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$
:::

:::exemple Du voilier au phare
$$\begin{aligned} VP &= \sqrt{(2 - (-4))^2 + (-1 - 3)^2} \\ &= \sqrt{6^2 + (-4)^2} = \sqrt{52} \\ &= \sqrt{4 \times 13} = 2\sqrt{13} \end{aligned}$$
Environ $7{,}2$ milles.
:::

:::demonstration D'où vient la formule ?
Soit $H(x_B ; y_A)$.
1. $A$ et $H$ ont la même ordonnée, donc $AH = |x_B - x_A|$.
2. $H$ et $B$ ont la même abscisse, donc $HB = |y_B - y_A|$.
3. Les axes sont perpendiculaires, donc $AHB$ est rectangle en $H$.
4. D'après Pythagore ($|u|^2 = u^2$) :
$$AB^2 = (x_B - x_A)^2 + (y_B - y_A)^2$$
5. $AB$ est positif : c'est la racine carrée de ce nombre. Si $H = A$ ou $H = B$, un écart est nul et la formule reste vraie.
:::

Sur une parallèle à un axe, un écart suffit : de $(-2 ; 5)$ à $(6 ; 5)$, il y a $6 - (-2) = 8$ unités.

:::question A-t-on $\sqrt{6^2 + 4^2} = 6 + 4$ ?
Non : $6 + 4 = 10$ est le trajet par $H$. La ligne droite est plus courte.
:::`
      },
      {
        title: '4. Prouver la nature d\'un triangle',
        content: r`:::idee
On compare les **carrés** des trois longueurs : ils sont exacts.
:::

:::propriete
• $ABC$ est **isocèle en $A$** si $AB = AC$. Il est **équilatéral** si $AB = AC = BC$.
• Si $BC^2 = AB^2 + AC^2$, alors $ABC$ est **rectangle en $A$** (réciproque du théorème de Pythagore).
• Si le plus grand carré n'est pas la somme des deux autres, $ABC$ n'est pas rectangle.
:::

:::exemple
$AB^2 = 5$, $AC^2 = 20$ et $BC^2 = 25$. Comme $5 + 20 = 25$, $ABC$ est rectangle en $A$, le sommet opposé au plus grand côté. Son aire est la moitié du produit des côtés de l'angle droit :
$$\frac{\sqrt{5} \times \sqrt{20}}{2} = \frac{\sqrt{100}}{2} = 5$$
:::`
      },
      {
        title: '5. Symétrique et quatrième sommet',
        content: r`:::propriete Symétrique
$A'$ est le symétrique de $A$ par rapport à $B$ quand $B$ est le **milieu** de $[AA']$. Alors :
$$x_{A'} = 2x_B - x_A \qquad y_{A'} = 2y_B - y_A$$
:::

:::exemple
Symétrique du voilier $V(-4 ; 3)$ par rapport au phare $P(2 ; -1)$ :
• Abscisse : $2 \times 2 - (-4) = 8$.
• Ordonnée : $2 \times (-1) - 3 = -5$. C'est $(8 ; -5)$.
:::

:::propriete Quatrième sommet
Les diagonales de $ABCD$ joignent une lettre sur deux : $[AC]$ et $[BD]$. $ABCD$ est un parallélogramme si elles ont le même milieu $K$ : $D$ est alors le symétrique de $B$ par rapport à $K$.
:::
`
      },
      {
        title: '6. Conjecturer, puis prouver',
        content: r`:::definition Conjecture
Une **conjecture** est une propriété que la figure suggère. Le calcul la prouve, ou montre qu'elle est fausse.
:::

| $ABCD$ est… | On prouve que… |
| --- | --- |
| un parallélogramme | $[AC]$ et $[BD]$ ont le même milieu |
| un rectangle | c'est un parallélogramme, et $AC = BD$ |
| un losange | c'est un parallélogramme, et $AB = BC$ |
| un carré | c'est un rectangle et un losange |

` + LOSANGE + r`

:::exemple La figure suggère un losange
1. $[AC]$ et $[BD]$ ont le même milieu, $(0 ; 1{,}5)$ : $ABCD$ est un parallélogramme.
2. $AB^2 = 4^2 + 1^2 = 17$ et $BC^2 = 0^2 + 4^2 = 16$, donc $AB \neq BC$.

La conjecture est **fausse**.
:::

:::question Avec $AC = BD$ seulement, a-t-on un rectangle ?
Pas forcément : il faut d'abord un parallélogramme.
:::`
      },
      {
        title: '7. Cercle et points équidistants',
        content: r`:::propriete Dans un repère orthonormé
Le cercle de centre $\Omega$ et de rayon $r$ est formé des points $M$ tels que $\Omega M = r$. Si $\Omega M < r$, $M$ est à l'intérieur ; si $\Omega M > r$, il est à l'extérieur.
:::

` + CERCLE + r`

:::exemple Centre $\Omega(1 ; 1)$, rayon $5$
On compare les carrés des distances à $5^2 = 25$.
• $\Omega A^2 = 3^2 + 4^2 = 25$ : $A$ est sur le cercle.
• $\Omega B^2 = (-3)^2 + 2^2 = 13$ : $B$ est à l'intérieur.
• $\Omega C^2 = 5^2 + (-3)^2 = 34$ : $C$ est à l'extérieur.
:::

:::propriete Triangle rectangle
Le cercle **circonscrit**, qui passe par les trois sommets, a pour diamètre l'**hypoténuse** : son centre en est le milieu.
Inversement, si $C$ est sur le cercle de diamètre $[AB]$, distinct de $A$ et $B$, $ABC$ est rectangle en $C$.
:::

Un point $M$ est **équidistant** de $A$ et de $B$ quand $MA = MB$ : il est sur la médiatrice de $[AB]$.`
      },
      {
        title: '8. Pythagore, Thalès et trigonométrie',
        content: r`:::propriete Dans $ABC$ rectangle en $A$
• **Pythagore** : $BC^2 = AB^2 + AC^2$.
• **Trigonométrie** :
$$\begin{gathered} \cos \widehat{B} = \frac{AB}{BC} \qquad \sin \widehat{B} = \frac{AC}{BC} \\ \tan \widehat{B} = \frac{AC}{AB} \\ \cos^2 \widehat{B} + \sin^2 \widehat{B} = 1 \end{gathered}$$
:::

` + RECTANGLE + r`

:::demonstration Pour aller plus loin : la dernière égalité
D'après Pythagore :
$$\frac{AB^2}{BC^2} + \frac{AC^2}{BC^2} = \frac{BC^2}{BC^2} = 1$$
:::

:::exemple
• Si $BC = 10$ et $\widehat{B} = 30^\circ$, alors $AC = 10 \sin 30^\circ = 5$.
• Si $AB = 2$ et $BC = 5$, $\cos \widehat{B} = 0{,}4$ et $\widehat{B} \approx 66^\circ$.
:::

:::propriete Thalès
Si $M \in (AB)$, $N \in (AC)$ et $(MN) \parallel (BC)$, alors :
$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}$$
:::

:::exemple
$AM = 2$, $AB = 5$ et $MN = 3$ : $\dfrac{2}{5} = \dfrac{3}{BC}$, donc $BC = \dfrac{3 \times 5}{2} = 7{,}5$.
:::`
      },
      {
        title: '9. Automatismes : aires, volumes, agrandissement',
        content: r`| $\mathcal{B}$ : base, $h$ : hauteur | Formule |
| --- | --- |
| cercle, disque | périmètre $2\pi r$, aire $\pi r^2$ |
| triangle | aire $\dfrac{\text{base} \times \text{hauteur}}{2}$ |
| prisme droit, cylindre | volume $\mathcal{B} \times h$ |
| pyramide, cône | volume $\dfrac{1}{3}\,\mathcal{B} \times h$ |
| boule | volume $\dfrac{4}{3}\pi r^3$ |

:::propriete Agrandissement ou réduction de rapport $k$
Les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$.
:::

:::exemple
• Un cône de rayon $3$ cm et de hauteur $4$ cm a pour volume $\dfrac{1}{3}\pi \times 3^2 \times 4 = 12\pi$ cm³.
• Une aire passe de $7$ à $28$ cm² : $28 \div 7 = 4 = 2^2$, donc $k = 2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une distance sans se tromper de signe',
        example: r`Dans un repère orthonormé, $A(5 ; -2)$ et $B(-1 ; 1)$. Calculer $AB$.`,
        steps: [
          r`**Calculer les deux écarts.** $x_B - x_A = -1 - 5 = -6$ et $y_B - y_A = 1 - (-2) = 3$.`,
          r`**Élever au carré, puis additionner.** $AB^2 = (-6)^2 + 3^2 = 36 + 9 = 45$. `,
          r`**Prendre la racine et simplifier.** $AB = \sqrt{45} = \sqrt{9 \times 5} = 3\sqrt{5}$.`,
          r`**Contrôler.** $3\sqrt{5} \approx 6{,}7$ : plus que chaque écart, moins que leur somme.`
        ]
      },
      {
        title: 'Méthode : Prouver qu\'un quadrilatère est un parallélogramme (puis un rectangle)',
        example: r`Dans un repère orthonormé, $A(-1 ; 1)$, $B(3 ; 3)$, $C(2 ; 5)$ et $D(-2 ; 3)$. Quelle est la nature de $ABCD$ ?`,
        steps: [
          r`**Calculer le milieu de $[AC]$.** $\dfrac{-1 + 2}{2} = 0{,}5$ et $\dfrac{1 + 5}{2} = 3$.`,
          r`**Calculer le milieu de $[BD]$.** $\dfrac{3 + (-2)}{2} = 0{,}5$ et $\dfrac{3 + 3}{2} = 3$. Même point : $ABCD$ est un parallélogramme.`,
          r`**Comparer les diagonales.** $AC^2 = 3^2 + 4^2 = 25$ et $BD^2 = (-5)^2 + 0^2 = 25$. $ABCD$ est un rectangle.`,
          r`**Comparer deux côtés, puis conclure.** $AB^2 = 4^2 + 2^2 = 20$ et $BC^2 = (-1)^2 + 2^2 = 5$ : $ABCD$ est un rectangle, pas un carré.`
        ]
      },
      {
        title: 'Méthode : Démontrer qu\'un triangle est rectangle (et isocèle)',
        example: r`Dans un repère orthonormé, $A(-2 ; 1)$, $B(1 ; -1)$ et $C(3 ; 2)$. Quelle est la nature de $ABC$ ?`,
        steps: [
          r`**Calculer les trois carrés.** $AB^2 = 3^2 + (-2)^2 = 13$, $BC^2 = 2^2 + 3^2 = 13$ et $AC^2 = 5^2 + 1^2 = 26$.`,
          r`**Tester Pythagore avec le plus grand.** $AB^2 + BC^2 = 13 + 13 = 26 = AC^2$ : $ABC$ est rectangle en $B$.`,
          r`**Chercher des côtés égaux, puis conclure.** $AB = BC$ : $ABC$ est **rectangle isocèle en $B$**.`
        ]
      },
      {
        title: 'Méthode : Calculer le quatrième sommet d\'un parallélogramme',
        example: r`$A(-2 ; 1)$, $B(3 ; 2)$ et $C(4 ; -1)$. Trouver $D$ tel que $ABCD$ soit un parallélogramme.`,
        steps: [
          r`**Repérer les diagonales.** $[AC]$ et $[BD]$ doivent avoir le même milieu $K$.`,
          r`**Calculer $K$ avec la diagonale connue.** $x_K = \dfrac{-2 + 4}{2} = 1$ et $y_K = \dfrac{1 + (-1)}{2} = 0$.`,
          r`**Calculer le symétrique de $B$ par rapport à $K$.** $x_D = 2 \times 1 - 3 = -1$ et $y_D = 2 \times 0 - 2 = -2$ : $D(-1 ; -2)$.`
        ]
      },
      {
        title: 'Méthode : Cercle défini par un diamètre',
        example: r`Dans un repère orthonormé, $A(-1 ; 2)$ et $B(5 ; -6)$. Le point $C(5 ; 2)$ est-il sur le cercle de diamètre $[AB]$ ?`,
        steps: [
          r`**Trouver le centre.** C'est le milieu de $[AB]$ : $\Omega(2 ; -2)$.`,
          r`**Calculer le rayon.** $AB = \sqrt{6^2 + (-8)^2} = \sqrt{100} = 10$, donc $r = 5$.`,
          r`**Comparer $\Omega C$ au rayon.** $\Omega C = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$.`,
          r`**Conclure.** $\Omega C = r$ : $C$ est sur le cercle.`
        ]
      },
      {
        title: 'Méthode : Trouver un point équidistant de deux points',
        example: r`Dans un repère orthonormé, $A(-1 ; 2)$ et $B(3 ; 4)$. Trouver $M(x ; 0)$ tel que $MA = MB$.`,
        steps: [
          r`**Passer aux carrés.** Des distances sont positives : $MA = MB$ équivaut à $MA^2 = MB^2$.`,
          r`**Écrire l'équation.** $(x + 1)^2 + 2^2 = (x - 3)^2 + 4^2$.`,
          r`**Développer.** $x^2 + 2x + 5 = x^2 - 6x + 25$. Les $x^2$ s'éliminent.`,
          r`**Résoudre.** $8x = 20$, donc $x = 2{,}5$.`,
          r`**Contrôler.** $MA^2 = 3{,}5^2 + 4 = 16{,}25$ et $MB^2 = 0{,}5^2 + 16 = 16{,}25$.`
        ]
      }
    ],
    traps: [
      r`Soustraire pour un milieu : c'est une **moyenne**, on additionne.`,
      r`Oublier les parenthèses : $3 - (-2) = 3 + 2 = 5$, et non $1$. Et $(-4)^2 = 16$, et non $-16$.`,
      r`Calculer une distance dans un repère non **orthonormé** : la formule vient de Pythagore.`,
      r`Prendre $[AB]$ et $[CD]$ pour les diagonales de $ABCD$ : ce sont des côtés.`,
      r`Tester Pythagore avec des valeurs arrondies. On compare les **carrés exacts**.`
    ],
    recap: [
      r`Milieu de $[AB]$, dans tout repère : $\left(\dfrac{x_A + x_B}{2} ; \dfrac{y_A + y_B}{2}\right)$.`,
      r`Distance, en repère orthonormé : $AB^2 = (x_B - x_A)^2 + (y_B - y_A)^2$, puis la racine carrée.`,
      r`Parallélogramme : les diagonales ont le même milieu. Avec $AC = BD$, c'est un rectangle ; avec $AB = BC$, un losange.`,
      r`$M$ est sur le cercle de centre $\Omega$ et de rayon $r$ quand $\Omega M = r$.`
    ],
    flashcards: avant.flashcards
  };
})();
