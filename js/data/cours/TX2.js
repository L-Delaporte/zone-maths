/**
 * Cours TX2 : nombres complexes et géométrie. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, T, L, ligne, polygone, cercle, point, fleche, angle, droit, code, fig } = window.MathsGenerators.atelierFigures;
  const PI = Math.PI, fin = { c: C.gris, w: 1.3 }, tirets = (c) => ({ c, w: 1.6, d: '5 4' });
  const pt = (x, y, R, t) => [x + R * Math.cos(t), y - R * Math.sin(t)];
  const arc = (x, y, R, a, b, o) => ligne([...Array(41).keys()].map((k) => pt(x, y, R, a + (b - a) * k / 40)), o);
  const G7 = { g: 700 };

  // Module, argument, conjugué
  const PLAN = (() => {
    const O = [70, 118], M = [230, 38], N = [230, 198], t = Math.atan2(80, 160);
    return fig('Plan complexe. Le point M d\'affixe z = a + ib est en haut à droite. Le segment OM a pour longueur le module de z. L\'angle θ entre l\'axe des réels et OM est un argument de z. Des pointillés relient M à son abscisse a et à son ordonnée b. Le point M\', d\'affixe le conjugué de z, est le symétrique de M par rapport à l\'axe des réels.',
      fleche([30, O[1]], [318, O[1]], fin) + fleche([O[0], 214], [O[0], 16], fin) + L(M[0], M[1], N[0], N[1], tirets(C.gris)) + L(O[0], M[1], M[0], M[1], tirets(C.gris))
      + L(...O, ...N, { c: C.gris, w: 1.6 }) + L(...O, ...M, { c: C.bleu, w: 3 }) + arc(...O, 54, 0, t, { c: C.rouge, w: 2.4 }) + point(M, C.bleu) + point(N)
      + T(132, 72, '|z|', { c: C.bleu }) + T(138, 108, 'θ', { c: C.rouge }) + T(244, 34, 'M(z)', { ...G7, a: 'start' }) + T(244, 206, 'M\' (conjugué)', { a: 'start' })
      + T(240, 136, 'a', { a: 'start' }) + T(58, 43, 'b') + T(58, 134, 'O'));
  })();

  // Même quotient b/a, deux arguments
  const TANGENTE = (() => {
    const O = [165, 100], u = PI / 6, A = pt(...O, 104, u), B = pt(...O, 104, u + PI);
    return fig('Deux points opposés sur une même droite passant par O. A, en haut à droite, a pour affixe racine de 3 plus i et pour argument π/6. B, en bas à gauche, a pour affixe moins racine de 3 moins i et pour argument −5π/6.',
      fleche([30, O[1]], [310, O[1]], fin) + fleche([O[0], 186], [O[0], 14], fin) + L(...B, ...A, { c: C.gris, w: 1.6, d: '5 4' })
      + L(...O, ...A, { c: C.bleu, w: 3 }) + L(...O, ...B, { c: C.rouge, w: 3 }) + arc(...O, 50, 0, u, { c: C.bleu, w: 2.4 }) + arc(...O, 34, 0, u - PI, { c: C.rouge, w: 2.4 })
      + point(A, C.bleu) + point(B, C.rouge) + T(A[0] + 6, A[1] - 11, '√3 + i', { c: C.bleu }) + T(B[0] - 4, B[1] + 21, '−√3 − i', { c: C.rouge }) + T(232, 90, 'π/6', { c: C.bleu }) + T(212, 140, '−5π/6', { c: C.rouge }) + T(153, 90, 'O'));
  })();

  // Tourner autour de A
  const TOURNER = (() => {
    const A = [70, 176], t = 0.28, B = pt(...A, 165, t), D = pt(...A, 165, t + PI / 3);
    return fig('Rotation de centre A. Le point M tourne autour de A dans le sens direct, d\'un angle θ, et arrive en M\'. Les segments AM et AM\' ont la même longueur.',
      arc(...A, 165, t - 0.15, t + PI / 3 + 0.15, { c: C.gris, w: 1.4, d: '5 4' }) + L(...A, ...B, { c: C.bleu, w: 2.6 }) + L(...A, ...D, { c: C.bleu, w: 2.6 }) + code(A, B, 2) + code(A, D, 2)
      + arc(...A, 46, t, t + PI / 3 - 0.12, { c: C.rouge, w: 2.4 }) + fleche(pt(...A, 46, t + PI / 3 - 0.2), pt(...A, 46, t + PI / 3), { c: C.rouge, w: 2.4 })
      + point(A) + point(B) + point(D) + T(A[0] - 14, A[1] + 6, 'A', G7) + T(B[0] + 16, B[1] + 6, 'M', G7) + T(D[0] + 4, D[1] - 12, 'M\'', G7) + T(...pt(...A, 64, t + PI / 6), 'θ', { c: C.rouge }));
  })();

  // Cercle et médiatrice
  const LIEUX = (() => {
    const O = [84, 82], M = pt(...O, 58, 0.9), A = [206, 118], B = [298, 82], I = [252, 100], d = [36 / 98.8, 92 / 98.8], N = [I[0] - 62 * d[0], I[1] - 62 * d[1]];
    return fig('À gauche, le cercle de centre A et de rayon r : le point M est à la distance r de A. À droite, la médiatrice du segment AB : le point M est à la même distance de A et de B.',
      cercle(...O, 58, { c: C.bleu, w: 2.4 }) + L(...O, ...M, { c: C.rouge, w: 2 }) + point(O) + point(M) + T(O[0] - 10, O[1] + 16, 'A', G7) + T(M[0] + 13, M[1] - 5, 'M', G7) + T(O[0] + 10, O[1] - 27, 'r', { c: C.rouge })
      + L(I[0] - 80 * d[0], I[1] - 80 * d[1], I[0] + 58 * d[0], I[1] + 58 * d[1], { c: C.bleu, w: 2.4 }) + L(...A, ...B, { c: C.gris, w: 1.6 }) + L(...A, ...N, { c: C.rouge, w: 2, d: '5 4' }) + L(...B, ...N, { c: C.rouge, w: 2, d: '5 4' })
      + point(A) + point(B) + point(N) + T(A[0] - 4, A[1] + 19, 'A', G7) + T(B[0] + 4, B[1] + 20, 'B', G7) + T(N[0] + 17, N[1] - 1, 'M', G7) + T(O[0], 166, '|z − a| = r') + T(252, 178, '|z − a| = |z − b|'));
  })();

  // Racines sixièmes, et parmi elles les racines cubiques
  const RACINES = (() => {
    const O = [165, 112], R = 80, P = [...Array(6).keys()].map((k) => pt(...O, R, k * PI / 3)), noms = ['1', 'ω', 'ω² = j', 'ω³ = −1', 'ω⁴ = j²', 'ω⁵'], dx = [12, 8, -8, -11, -8, 8], dy = [-8, -9, -9, -9, 22, 22], a = ['start', 'start', 'end', 'end', 'end', 'start'];
    return fig('Cercle trigonométrique et hexagone régulier inscrit. Ses sommets sont les images des racines sixièmes de l\'unité : 1, ω, ω² = j, ω³ = −1, ω⁴ = j² et ω⁵. Le triangle équilatéral de sommets 1, j et j² est tracé en pointillés.',
      fleche([O[0] - 118, O[1]], [O[0] + 128, O[1]], fin) + fleche([O[0], 210], [O[0], 12], fin) + cercle(...O, R, { c: C.gris, w: 1.4 }) + polygone(P, { fond: C.bleu, f: 0.1, c: C.bleu, w: 2.4 }) + polygone([P[0], P[2], P[4]], { c: C.rouge, w: 2, d: '6 4' })
      + P.map((M, k) => point(M, k % 2 ? C.bleu : C.rouge) + T(M[0] + dx[k], M[1] + dy[k], noms[k], { a: a[k], c: k % 2 ? C.bleu : C.rouge })).join(''));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TX2'] || {};
  window.MATHS_COURSES['TX2'] = {
    title: 'TX2 : Nombres complexes et géométrie : forme trigonométrique et exponentielle',
    domain: 'Mathématiques Expertes',
    intro: r`Dans un jeu vidéo, un vaisseau est au point $(4 ; 2)$. Il tourne de $60°$ autour de l'origine. Où se trouve-t-il maintenant ?

**La question du chapitre :** comment une simple multiplication fait-elle tourner un point, et comment lire une distance ou un angle dans un nombre complexe ?`,
    prerequis: [
      { id: 'TX1', pour: 'calculer avec la forme algébrique, le conjugué, le binôme' },
      { id: '1G1', pour: 'radian, cercle trigonométrique, valeurs remarquables' },
      { id: '1G2', pour: 'produit scalaire de deux vecteurs' }
    ],
    objectives: [
      r`Associer une affixe à un point ou à un vecteur, calculer un module et un argument.`,
      r`Passer d'une forme à l'autre : algébrique, trigonométrique, exponentielle.`,
      r`Utiliser les formules de Moivre et d'Euler.`,
      r`Traduire une distance, un angle, une rotation, un ensemble de points.`,
      r`Connaître les racines $n$-ièmes de l'unité et leur polygone.`
    ],
    keyPoints: [
      {
        title: '1. Un nombre, un point, un vecteur',
        content: r`Le plan est muni d'un repère orthonormé direct $(O ; \vec{u}, \vec{v})$ : c'est le **plan complexe**.

:::definition Image et affixe
Soit $z = a + ib$, avec $a$ et $b$ réels.
• Le point $M(a ; b)$ est l'**image** de $z$, et $z$ est l'**affixe** de $M$.
• $z$ est aussi l'affixe du vecteur $\vec{w}(a ; b)$.
:::

:::propriete
Le vecteur $\overrightarrow{AB}$ a pour affixe $z_B - z_A$. L'affixe d'une somme de vecteurs est la somme de leurs affixes.
:::`
      },
      {
        title: '2. Le module : une distance',
        content: r`:::definition
Le **module** de $z = a + ib$ est la distance $OM$ :
$$|z| = \sqrt{a^2 + b^2}$$
:::

` + PLAN + r`

$M'$ a pour affixe $\bar{z}$ : on lit $|\bar{z}| = |z|$.

:::propriete
• $z\bar{z} = |z|^2$.
• Distance : $AB = |z_B - z_A|$.
:::

:::exemple
Pour $z_A = 2 - i$ et $z_B = -1 + 4i$, le vecteur $\overrightarrow{AB}$ a pour affixe $-3 + 5i$. Donc $AB = |-3 + 5i| = \sqrt{9 + 25} = \sqrt{34}$.
:::

:::demonstration
$z\bar{z} = (a + ib)(a - ib) = a^2 - (ib)^2 = a^2 + b^2 = |z|^2$.
:::

:::question Le module d'une somme est-il la somme des modules ?
Non. $|8 + 6i| = 10$, alors que $|8| + |6i| = 14$. On a seulement l'**inégalité triangulaire** $|z + z'| \le |z| + |z'|$ : le trajet direct est le plus court. L'argument d'une somme n'est pas non plus la somme des arguments.
:::`
      },
      {
        title: '3. L\'argument : un angle',
        content: r`:::definition Argument et forme trigonométrique
Soit $z \neq 0$, d'image $M$. Un **argument** de $z$ est une mesure $\theta$ de l'angle orienté $(\vec{u}, \overrightarrow{OM})$. On note $\arg(z) = \theta$, modulo $2\pi$. Avec $r = |z|$ :
$$z = r(\cos\theta + i\sin\theta)$$
:::

On a $a = r\cos\theta$ et $b = r\sin\theta$. On trouve donc $\theta$ avec **deux** valeurs :
$$\cos\theta = \frac{a}{|z|} \qquad \sin\theta = \frac{b}{|z|}$$

:::exemple
$z = 7 - 7i$ : $|z| = 7\sqrt{2}$, $\cos\theta = \dfrac{\sqrt{2}}{2}$ et $\sin\theta = -\dfrac{\sqrt{2}}{2}$, donc $\theta = -\dfrac{\pi}{4}$.
:::

Une seule valeur ne suffit pas, et le quotient $\dfrac{b}{a}$ non plus. Ci-dessous, deux points opposés ont le même quotient $\dfrac{1}{\sqrt{3}}$, donc la même tangente :

` + TANGENTE + r`

Leurs arguments diffèrent de $\pi$. On regarde toujours dans quel quart du plan se trouve le point.`
      },
      {
        title: '4. La forme exponentielle',
        content: r`:::definition
Pour tout réel $\theta$, on pose $e^{i\theta} = \cos\theta + i\sin\theta$. Son module est $1$ : son image est sur le cercle trigonométrique.
Tout $z \neq 0$ a une **forme exponentielle** : $z = re^{i\theta}$, avec $r = |z| > 0$.
:::

:::exemple De la forme exponentielle à la forme algébrique
$$\begin{aligned} 8e^{i\frac{2\pi}{3}} &= 8\left(-\frac{1}{2} + i\frac{\sqrt{3}}{2}\right) \\ &= -4 + 4i\sqrt{3} \end{aligned}$$
:::

:::propriete Relation fonctionnelle
$$e^{i\theta} \times e^{i\theta'} = e^{i(\theta + \theta')}$$
Elle vient des **formules d'addition** :
$$\begin{aligned} \cos(a - b) &= \cos a\cos b + \sin a\sin b \\ \cos(a + b) &= \cos a\cos b - \sin a\sin b \\ \sin(a + b) &= \sin a\cos b + \cos a\sin b \end{aligned}$$
:::

:::demonstration Les formules d'addition, par le produit scalaire
1. Soient $\vec{s}(\cos a ; \sin a)$ et $\vec{t}(\cos b ; \sin b)$, de norme $1$. L'angle $(\vec{t}, \vec{s})$ mesure $a - b$.
2. Donc $\vec{s} \cdot \vec{t} = \cos(a - b)$. Avec les coordonnées, $\vec{s} \cdot \vec{t} = \cos a\cos b + \sin a\sin b$ : c'est la première formule.
3. On remplace $b$ par $-b$ pour la deuxième.
4. On applique la première à $\cos\left(\left(\dfrac{\pi}{2} - a\right) - b\right) = \sin(a + b)$ pour la troisième.
5. On développe $(\cos a + i\sin a)(\cos b + i\sin b)$ : on reconnaît $\cos(a + b) + i\sin(a + b)$.
:::`
      },
      {
        title: '5. Produits, quotients et puissances',
        content: r`:::propriete Les modules se multiplient, les arguments s'ajoutent
Pour $z = re^{i\theta}$, $z' = r'e^{i\theta'}$ et $n$ entier :

| | Module | Argument (modulo $2\pi$) |
|---|---|---|
| $zz'$ | $rr'$ | $\theta + \theta'$ |
| $\dfrac{z}{z'}$ | $\dfrac{r}{r'}$ | $\theta - \theta'$ |
| $z^n$ | $r^n$ | $n\theta$ |
| $\bar{z}$ | $r$ | $-\theta$ |
| $-z$ | $r$ | $\theta + \pi$ |
:::

:::exemple
$$6e^{i\frac{\pi}{5}} \times 2e^{i\frac{3\pi}{5}} = 12e^{i\frac{4\pi}{5}}$$
:::

:::theoreme Formule de Moivre
Pour $\theta$ réel et $n$ entier :
$$(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$$
:::

Pour $n = 2$, on développe le carré : $\cos(2\theta) = \cos^2\theta - \sin^2\theta$ et $\sin(2\theta) = 2\sin\theta\cos\theta$.

:::exemple Un angle double sans connaître l'angle
Si $\theta$ est un argument de $z = 3 + 2i$, alors $2\theta$ est un argument de $z^2 = 5 + 12i$, de module $13$. Donc $\cos(2\theta) = \dfrac{5}{13}$.
:::

:::demonstration Module d'un produit, d'une puissance
1. $|zz'|^2 = zz'\,\overline{zz'} = (z\bar{z})(z'\bar{z'}) = |z|^2|z'|^2$. Les modules sont positifs, donc $|zz'| = |z||z'|$.
2. Récurrence : $|z^0| = 1$ et, si $|z^k| = |z|^k$, $|z^{k+1}| = |z^k| \times |z| = |z|^{k+1}$.
:::

:::remarque L'ensemble $\mathbb{U}$
Ce sont les complexes de module $1$, donc les $e^{i\theta}$. Leurs produits et leurs inverses sont encore dans $\mathbb{U}$.
:::`
      },
      {
        title: '6. Les formules d\'Euler',
        content: r`:::propriete
$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2} \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$$
:::

:::demonstration
On ajoute, puis on soustrait $e^{i\theta} = \cos\theta + i\sin\theta$ et $e^{-i\theta} = \cos\theta - i\sin\theta$.
:::

**Linéariser**, c'est écrire une puissance de cosinus ou de sinus comme une somme, sans puissance. On peut alors trouver une primitive.

:::exemple
$$\begin{aligned} \sin^2(5x) &= \left(\frac{e^{5ix} - e^{-5ix}}{2i}\right)^2 \\ &= \frac{2\cos(10x) - 2}{-4} \\ &= \frac{1 - \cos(10x)}{2} \end{aligned}$$
:::`
      },
      {
        title: '7. Angles, alignement, perpendiculaires',
        content: r`:::propriete
Soient $A$, $B$, $C$ d'affixes $a$, $b$, $c$, avec $B$ et $C$ distincts de $A$. On pose $q = \dfrac{c - a}{b - a}$ :
$$|q| = \frac{AC}{AB} \qquad \arg(q) = (\overrightarrow{AB}, \overrightarrow{AC})$$
:::

| $q$ | Conclusion |
|---|---|
| est réel | $A$, $B$, $C$ sont alignés |
| est imaginaire pur | $(AB) \perp (AC)$ |
| a pour module $1$ | $AB = AC$ |
| vaut $e^{i\frac{\pi}{3}}$ ou $e^{-i\frac{\pi}{3}}$ | $ABC$ est équilatéral |

Les réciproques sont vraies. De même, $(\overrightarrow{AB}, \overrightarrow{CD}) = \arg\left(\dfrac{d - c}{b - a}\right)$.

:::exemple
Pour $a = 1$, $b = 3 + i$ et $c = 7 + 3i$ : $q = \dfrac{6 + 3i}{2 + i} = 3$. Les trois points sont alignés.
:::`
      },
      {
        title: '8. Tourner, et décrire un ensemble de points',
        content: r`:::idee
Multiplier par $e^{i\theta}$ garde le module et ajoute $\theta$ à l'argument : le point **tourne** autour de $O$.
:::

:::propriete Rotation de centre $A$ et d'angle $\theta$
Le point $M$ d'affixe $z$ a pour image $M'$ d'affixe $z'$, avec :
$$z' - a = e^{i\theta}(z - a)$$
:::

` + TOURNER + r`

Pour un quart de tour, on multiplie par $i$ (sens direct) ou par $-i$ (sens indirect).

:::exemple Le vaisseau du début
Le centre est $O$ et l'angle $\dfrac{\pi}{3}$ :
$$\begin{aligned} z' &= \left(\frac{1}{2} + i\frac{\sqrt{3}}{2}\right)(4 + 2i) \\ &= (2 - \sqrt{3}) + (1 + 2\sqrt{3})i \end{aligned}$$
:::

Une condition sur $z$ décrit un **ensemble de points** $M$ :

` + LIEUX + r`

| Condition | Traduction | Ensemble |
|---|---|---|
| $\lvert z - a \rvert = r$ | $AM = r$ | cercle de centre $A$, de rayon $r$ |
| $\lvert z - a \rvert = \lvert z - b \rvert$ | $AM = BM$ | médiatrice de $[AB]$ |
| $\arg(z - a) = \theta$ | $(\vec{u}, \overrightarrow{AM}) = \theta$ | demi-droite d'origine $A$, sans $A$ |`
      },
      {
        title: '9. Les racines n-ièmes de l\'unité',
        content: r`:::theoreme
Soit $n \ge 2$. L'équation $z^n = 1$ a exactement $n$ solutions dans $\mathbb{C}$, les **racines $n$-ièmes de l'unité** :
$$\omega_k = e^{i\frac{2k\pi}{n}} \quad (0 \le k \le n - 1)$$
On note $\mathbb{U}_n$ leur ensemble. Pour $n \ge 3$, leurs images sont les sommets d'un **polygone régulier** inscrit dans le cercle trigonométrique.
:::

` + RACINES + r`

Ici $n = 6$ et $\omega = e^{i\frac{\pi}{3}}$. Un sommet sur deux donne $\mathbb{U}_3 = \{1 ; j ; j^2\}$, avec $j = e^{i\frac{2\pi}{3}}$ et $j^2 = \bar{j}$. De même, $\mathbb{U}_2 = \{1 ; -1\}$ et $\mathbb{U}_4 = \{1 ; i ; -1 ; -i\}$.

:::demonstration L'ensemble $\mathbb{U}_n$
1. $0$ n'est pas solution. On cherche $z = re^{i\theta}$ avec $r > 0$.
2. $r^ne^{in\theta} = 1$ équivaut à $r^n = 1$ et $n\theta = 2k\pi$ ($k$ entier relatif), donc à $r = 1$ et $\theta = \dfrac{2k\pi}{n}$.
3. Ajouter $n$ à $k$ ajoute $2\pi$ à l'argument : on garde $k$ de $0$ à $n - 1$. Ces $n$ arguments sont distincts dans $[0 ; 2\pi[$.
:::

:::propriete Somme des racines
$1 + \omega_1 + \dots + \omega_{n-1} = 0$. C'est une somme géométrique de raison $\omega_1 \neq 1$ : elle vaut $\dfrac{1 - \omega_1^n}{1 - \omega_1}$.
:::

:::exemple Pour aller plus loin : une équation $z^n = a$
$z^4 = -4$ s'écrit $r^4e^{4i\theta} = 4e^{i\pi}$, donc $r = \sqrt{2}$ et $\theta = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Les quatre solutions, $\pm 1 \pm i$, forment un carré.
:::

:::question Combien de racines de l'unité sont réelles ?
Les seuls réels de module $1$ sont $1$, toujours solution, et $-1$, solution si $n$ est pair.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Écrire sous forme exponentielle',
        example: r`Mettre $z = -6 + 6i\sqrt{3}$ sous forme exponentielle.`,
        steps: [
          r`**Calculer le module.** $|z| = \sqrt{(-6)^2 + (6\sqrt{3})^2} = \sqrt{36 + 108} = \sqrt{144} = 12$.`,
          r`**Calculer le cosinus et le sinus.** $\cos\theta = \dfrac{-6}{12} = -\dfrac{1}{2}$ et $\sin\theta = \dfrac{6\sqrt{3}}{12} = \dfrac{\sqrt{3}}{2}$.`,
          r`**Trouver l'angle.** Le point est en haut à gauche, donc $\theta = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.`,
          r`**Conclure.** $z = 12e^{i\frac{2\pi}{3}}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une puissance grâce à la forme exponentielle',
        example: r`Calculer $(-1 + i)^7$. Pour quels entiers $n$ le nombre $(-1 + i)^n$ est-il réel ?`,
        steps: [
          r`**Écrire la forme exponentielle.** $-1 + i = \sqrt{2}\,e^{i\frac{3\pi}{4}}$.`,
          r`**Élever à la puissance.** $(-1 + i)^7 = \left(\sqrt{2}\right)^7e^{i\frac{21\pi}{4}} = 8\sqrt{2}\,e^{i\frac{21\pi}{4}}$.`,
          r`**Réduire l'argument.** $\dfrac{21\pi}{4} - 6\pi = -\dfrac{3\pi}{4}$. On a retiré trois tours.`,
          r`**Revenir à la forme algébrique.** $8\sqrt{2}\left(-\dfrac{\sqrt{2}}{2} - i\dfrac{\sqrt{2}}{2}\right) = -8 - 8i$.`,
          r`**Chercher les puissances réelles.** L'argument doit être un multiple de $\pi$. Pour $\dfrac{3n\pi}{4}$, il faut que $n$ soit un multiple de $4$.`
        ]
      },
      {
        title: 'Méthode : Déterminer la nature d\'un triangle avec les complexes',
        example: r`Soient $A$, $B$, $C$ d'affixes $a = 2 - i$, $b = 6$ et $c = 1 + 3i$. Quelle est la nature du triangle $ABC$ ?`,
        steps: [
          r`**Former le quotient.** On part du même point $A$ : $\dfrac{c - a}{b - a} = \dfrac{-1 + 4i}{4 + i}$.`,
          r`**Le mettre sous forme algébrique.** On multiplie par $\dfrac{4 - i}{4 - i}$ : $\dfrac{(-1 + 4i)(4 - i)}{17} = \dfrac{-4 + i + 16i + 4}{17} = i$.`,
          r`**Lire le module et l'argument.** $|i| = 1$, donc $AC = AB$. $\arg(i) = \dfrac{\pi}{2}$, donc l'angle $(\overrightarrow{AB}, \overrightarrow{AC})$ est droit.`,
          r`**Conclure.** Le triangle $ABC$ est rectangle et isocèle en $A$.`
        ]
      },
      {
        title: 'Méthode : Construire un point avec une rotation',
        example: r`$A$ et $B$ ont pour affixes $a = 5 + 2i$ et $b = 10 + 3i$. Trouver $C$ et $D$ pour que $ABCD$ soit un carré, dans le sens direct.`,
        steps: [
          r`**Traduire la figure.** $D$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\dfrac{\pi}{2}$, donc $d - a = i(b - a)$.`,
          r`**Calculer.** $b - a = 5 + i$, donc $d - a = 5i + i^2 = -1 + 5i$, puis $d = 4 + 7i$.`,
          r`**Terminer avec un vecteur.** $\overrightarrow{BC} = \overrightarrow{AD}$, donc $c = b + (d - a) = 9 + 8i$.`,
          r`**Contrôler.** $AB = AD = \sqrt{26}$. Si $a$ est inconnu, on résout la même équation.`
        ]
      },
      {
        title: 'Méthode : Linéariser une puissance de cosinus avec les formules d\'Euler',
        example: r`Exprimer $\cos^3(2x)$ sans puissance.`,
        steps: [
          r`**Remplacer avec la formule d'Euler.** $\cos^3(2x) = \left(\dfrac{e^{2ix} + e^{-2ix}}{2}\right)^3$. Pour un sinus, le dénominateur serait $2i$.`,
          r`**Développer avec le binôme.** $\left(e^{2ix} + e^{-2ix}\right)^3 = e^{6ix} + 3e^{2ix} + 3e^{-2ix} + e^{-6ix}$.`,
          r`**Regrouper les exposants opposés.** $e^{6ix} + e^{-6ix} = 2\cos(6x)$ et $3\left(e^{2ix} + e^{-2ix}\right) = 6\cos(2x)$.`,
          r`**Diviser.** Par $2^3 = 8$ : $\cos^3(2x) = \dfrac{\cos(6x) + 3\cos(2x)}{4}$.`
        ]
      }
    ],
    traps: [
      r`Donner un argument à $0$ : il n'en a pas.`,
      r`Calculer $\dfrac{b - a}{c - a}$ pour $(\overrightarrow{AB}, \overrightarrow{AC})$ : cela donne l'angle dans l'autre sens, l'opposé.`,
      r`Prendre $-2e^{i\theta}$ pour une forme exponentielle : le module est positif. On écrit $2e^{i(\theta + \pi)}$.`,
      r`Écrire $|z^n| = n|z|$ : l'argument est multiplié par $n$, mais le module est élevé à la puissance $n$.`,
      r`Lire $|z + 3| = 2$ comme un cercle de centre d'affixe $3$ : $z + 3 = z - (-3)$, le centre a pour affixe $-3$.`
    ],
    recap: [
      r`$|z| = \sqrt{a^2 + b^2}$, $z\bar{z} = |z|^2$ et $AB = |z_B - z_A|$.`,
      r`$z = r(\cos\theta + i\sin\theta) = re^{i\theta}$, avec $r = |z| > 0$ et $\theta = \arg(z)$.`,
      r`Dans un produit, les modules se multiplient et les arguments s'ajoutent : $z^n = r^ne^{in\theta}$.`,
      r`Euler : $e^{i\theta} + e^{-i\theta} = 2\cos\theta$ et $e^{i\theta} - e^{-i\theta} = 2i\sin\theta$.`,
      r`$\dfrac{c - a}{b - a}$ a pour module $\dfrac{AC}{AB}$ et pour argument $(\overrightarrow{AB}, \overrightarrow{AC})$.`,
      r`Rotation de centre $A$ et d'angle $\theta$ : $z' - a = e^{i\theta}(z - a)$.`,
      r`Les $n$ racines $n$-ièmes de l'unité sont les $e^{i\frac{2k\pi}{n}}$ ; leur somme est nulle.`
    ],
    flashcards: avant.flashcards
  };
})();
