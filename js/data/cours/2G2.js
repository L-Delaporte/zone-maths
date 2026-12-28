/**
 * Cours 2G2 : vecteurs du plan, translation, colinéarité. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Écritures abrégées, remplacées par la fonction V : @AB (vecteur AB), @u (vecteur u), #(3|-2) (coordonnées en colonne).
 */
(function () {
  const { C, fig, repere, T, L, fleche, polygone, point, nom } = window.MathsGenerators.atelierFigures;
  const V = (s) => s.replace(/@([A-Z]'?[A-Z]'?)/g, (_, n) => `\\overrightarrow{${n}}`).replace(/@([a-z])/g, (_, n) => `\\vec{${n}}`)
    .replace(/#\(([^|]*)\|([^)]*)\)/g, (_, x, y) => `\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}`);
  const r = (...a) => V(String.raw(...a));

  const BLEU = { c: C.bleu, w: 2.6 }, VERT = { c: C.vert, w: 2.6 }, ROUGE = { c: C.rouge, w: 2.6 }, AIDE = { c: C.gris, w: 1.5, d: '5 4' };
  const centre = (P) => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  const carreaux = (n, m, u) => { let s = ''; for (let i = 0; i <= n; i++) s += L(i * u, 0, i * u, m * u, { c: C.gris, w: 0.4 }); for (let j = 0; j <= m; j++) s += L(0, j * u, n * u, j * u, { c: C.gris, w: 0.4 }); return s; };
  /** Nom d'un vecteur : la lettre, surmontée d'une petite flèche */
  const vn = (x, y, s, c) => { const w = 4 + 3.6 * s.length; return T(x, y, s, { c, g: 700, h: 1 }) + L(x - w, y - 14, x + w, y - 14, { c, w: 1.4 }) + polygone([[x + w + 3, y - 14], [x + w - 2, y - 17], [x + w - 2, y - 11]], { fond: c, f: 1, c, w: 0.5 }); };

  // M' est l'image de M : ABM'M est un parallélogramme
  const TRANSLATION = (() => {
    const u = 30, p = (x, y) => [x * u, (6 - y) * u], A = p(1, 4), B = p(6, 5), M = p(3, 1), N = p(8, 2), g = centre([A, B, M, N]);
    return fig('Sur un quadrillage, deux flèches bleues : l\'une va de A à B, l\'autre de M à M\'. Chacune avance de 5 carreaux vers la droite et de 1 carreau vers le haut. En pointillés, les segments [AM] et [BM\'] : le quadrilatère ABM\'M est un parallélogramme.',
      carreaux(10, 6, u) + trait(A, M, AIDE) + trait(B, N, AIDE) + fleche(A, B, BLEU) + fleche(M, N, BLEU) + [A, B, M].map((q) => point(q)).join('') + point(N, C.rouge)
      + nom(A, 'A', g) + nom(B, 'B', g) + nom(M, 'M', g) + nom(N, 'M\'', g, { c: C.rouge }));
  })();

  // Même direction, même sens, même norme : il faut les trois
  const REPRESENTANTS = (() => {
    const u = 28, p = (x, y) => [x * u, (8 - y) * u];
    const F = [[1, 6, 3, 1, 'u', C.bleu, 0], [6, 6, 3, 1, '1', C.bleu], [1, 4, 3, -1, '2', C.orange], [5, 3, 6, 2, '3', C.orange], [4, 2, -3, -1, '4', C.orange]];
    return fig('Sur un quadrillage, cinq flèches. Celle du vecteur u avance de 3 carreaux vers la droite et de 1 carreau vers le haut. La flèche 1 fait le même déplacement. La flèche 2 a la même longueur, mais elle descend. La flèche 3 est parallèle à u, de même sens, mais deux fois plus longue. La flèche 4 est parallèle à u et de même longueur, mais de sens contraire.',
      carreaux(11, 8, u) + F.map(([x, y, a, b, n, c]) => { const A = p(x, y), B = p(x + a, y + b); return fleche(A, B, { c, w: 2.6 }) + (n === 'u' ? vn((A[0] + B[0]) / 2 - 4, (A[1] + B[1]) / 2 - 9, 'u', c) : T((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 9, n, { c, g: 700, h: 1 })); }).join(''));
  })();

  // Bout à bout
  const CHASLES = (() => {
    const A = [0, 90], B = [120, 20], K = [270, 74], g = [130, 60];
    return fig('Trois points A, B et C. Une flèche bleue va de A à B, une flèche verte va de B à C. Une flèche rouge va directement de A à C.',
      fleche(A, B, BLEU) + fleche(B, K, VERT) + fleche(A, K, ROUGE) + point(A) + point(B) + point(K) + nom(A, 'A', g) + nom(B, 'B', g) + nom(K, 'C', g)
      + vn(48, 42, 'u', C.bleu) + vn(204, 36, 'v', C.vert) + T(140, 108, 'u + v', { c: C.rouge, g: 700, h: 1 }));
  })();

  // Même origine
  const REGLE = (() => {
    const A = [0, 110], B = [170, 90], D = [70, 10], K = [240, -10], g = centre([A, K]);
    return fig('Parallélogramme ABCD. Une flèche bleue va de A à B, une flèche verte de A à D. La flèche rouge va de A au sommet opposé C : c\'est la diagonale. Les côtés [BC] et [DC] sont en pointillés.',
      trait(B, K, AIDE) + trait(D, K, AIDE) + fleche(A, B, BLEU) + fleche(A, D, VERT) + fleche(A, K, ROUGE) + [A, B, D, K].map((q) => point(q)).join('')
      + nom(A, 'A', g) + nom(B, 'B', g) + nom(K, 'C', g) + nom(D, 'D', g));
  })();

  // k fois u
  const PRODUIT = (() => {
    const u = 28, p = (x, y) => [x * u, (6 - y) * u], f = (x, y, a, b, c, s) => fleche(p(x, y), p(x + a, y + b), { c, w: 2.6 }) + s(p(x + a / 2, y + b / 2));
    const n = (k, c) => ([x, y]) => T(x - 26, y - 13, k, { c, g: 700, h: 1 }) + vn(x - 6 + 3 * (k.length - 1), y - 13, 'u', c);
    return fig('Sur un quadrillage, trois flèches parallèles. Le vecteur u avance de 2 carreaux vers la droite et de 1 carreau vers le haut. Le vecteur 3u avance de 6 carreaux vers la droite et de 3 carreaux vers le haut. Le vecteur −2u avance de 4 carreaux vers la gauche et de 2 carreaux vers le bas.',
      carreaux(11, 6, u) + f(1, 4, 2, 1, C.bleu, ([x, y]) => vn(x - 5, y - 9, 'u', C.bleu)) + f(4, 2, 6, 3, C.vert, n('3', C.vert)) + f(5, 2, -4, -2, C.orange, n('−2', C.orange)));
  })();

  // AF en fonction de AB et AD
  const DECOMPOSER = (() => {
    const A = [0, 120], B = [200, 120], D = [50, 0], K = [250, 0], F = [B[0] + 0.4 * 50, B[1] - 0.4 * 120], g = [125, 60];
    return fig('Parallélogramme ABCD. Le point F est sur le côté [BC], aux deux cinquièmes en partant de B. Une flèche bleue va de A à B, une flèche verte de B à F, une flèche rouge de A à F.',
      polygone([A, B, K, D], { w: 1.6, c: C.gris }) + fleche(A, B, BLEU) + fleche(B, F, VERT) + fleche(A, F, ROUGE) + [A, B, K, D].map((q) => point(q)).join('') + point(F, C.rouge)
      + nom(A, 'A', g) + nom(B, 'B', g) + nom(K, 'C', g) + nom(D, 'D', g) + nom(F, 'F', g, { c: C.rouge }));
  })();

  // Arrivée moins départ
  const COORDONNEES = repere({ x: [-3, 5], y: [-1, 4], l: 280, pasX: 1, pasY: 1, norme: true, points: [[-2, 3, 'A', C.bleu], [4, 1, 'B', C.bleu]], vecteurs: [[[-2, 3], [4, 1], '', C.bleu]],
    plus: ({ X, Y }) => L(X(-2), Y(3), X(4), Y(3), AIDE) + L(X(4), Y(3), X(4), Y(1), AIDE) + T(X(1.6), Y(3) - 7, '+6', { c: C.vert, g: 700, h: 1 }) + T(X(4) + 15, Y(2) + 5, '−2', { c: C.vert, g: 700, h: 1 }),
    dit: 'Repère orthonormé. Une flèche va du point A de coordonnées (−2 ; 3) au point B de coordonnées (4 ; 1). En pointillés : de A à B, on avance de 6 vers la droite, puis on descend de 2.' });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2G2'] || {};
  window.MATHS_COURSES['2G2'] = {
    title: '2G2 : Vecteurs du plan, translation et déterminant (colinéarité)',
    domain: 'Géométrie',
    intro: r`Un kayakiste pagaie droit vers l'autre rive, mais le courant le pousse de côté. Où arrive-t-il ?

**La question du chapitre :** comment décrire un déplacement, en additionner plusieurs, et s'en servir pour **prouver** que des droites sont parallèles ou des points alignés ?`,
    prerequis: [
      { id: '4G3', pour: 'construire l\'image d\'un point par une translation' },
      { id: '2G1', pour: 'coordonnées, milieu et distance dans un repère' },
      { id: '2N4', pour: 'résoudre une équation du premier degré' }
    ],
    objectives: [
      'Décrire un vecteur par sa direction, son sens et sa norme.',
      'Construire un représentant ou une somme de vecteurs.',
      'Simplifier une somme avec la relation de Chasles.',
      'Traduire un parallélogramme ou un milieu par une égalité de vecteurs.',
      'Exprimer un vecteur en fonction de deux autres.',
      'Calculer avec des coordonnées ; calculer une norme.',
      'Prouver un alignement ou un parallélisme avec le déterminant.'
    ],
    keyPoints: [
      {
        title: '1. Translation et vecteur',
        content: r`:::idee
Pour décrire un glissement, il faut une direction, un sens et une distance.
:::

:::definition Translation
La **translation** qui transforme $A$ en $B$ associe à tout point $M$ le point $M'$ tel que $ABM'M$ soit un parallélogramme (éventuellement aplati). On l'appelle la **translation de vecteur** $@AB$.
:::

` + TRANSLATION + r`

:::exemple
De $A$ à $B$, on avance de $5$ carreaux vers la droite et de $1$ vers le haut. Le même déplacement mène de $M$ à $M'$.
:::

:::definition Vecteur
Pour $A \neq B$, le vecteur $@AB$ est caractérisé par :
• sa **direction** : celle de la droite $(AB)$ ;
• son **sens** : de $A$ vers $B$ ;
• sa **norme**, notée $\|@AB\|$ : la longueur $AB$.
:::

:::remarque Vecteur nul
Si $A = B$, rien ne bouge. $@AA$ est le **vecteur nul**, noté $\vec{0}$. Sa norme vaut $0$ ; il n'a ni direction ni sens.
:::

:::question Le vecteur $@AB$ et le segment $[AB]$, est-ce la même chose ?
Non. $@AB$ et $@BA$ sont de sens contraires, alors que $[AB] = [BA]$. Et un vecteur peut se dessiner à partir de n'importe quel point.
:::`
      },
      {
        title: '2. Quand deux vecteurs sont-ils égaux ?',
        content: r`:::definition
Deux vecteurs non nuls sont **égaux** s'ils ont même direction, même sens **et** même norme. Chaque flèche qui dessine $@u$ est un **représentant** de $@u$.
:::

` + REPRESENTANTS + r`

:::exemple
Seule la flèche $1$ est un représentant de $@u$. La $2$ n'a pas la même direction, la $3$ pas la même norme, la $4$ pas le même sens.
:::

Pour tout point $M$, il existe un seul point $N$ tel que $@MN = @u$ : c'est l'image de $M$ par la translation de vecteur $@u$.

L'**opposé** de $@AB$ est $-@AB = @BA$ : même direction, même norme, sens contraire.

:::propriete Égalité et parallélogramme
$@AB = @DC$ équivaut à : $ABCD$ est un parallélogramme (éventuellement aplati).
:::

:::question Dans le parallélogramme $ABCD$, pourquoi pas $@AB = @CD$ ?
On nomme les sommets en faisant le tour : de $C$ à $D$, on repart en sens inverse. $@CD$ est l'opposé de $@AB$.
:::`
      },
      {
        title: '3. Additionner deux vecteurs',
        content: r`:::definition Somme
$@u + @v$ est le vecteur du déplacement obtenu en enchaînant la translation de vecteur $@u$, puis celle de vecteur $@v$.
:::

` + CHASLES + r`

:::propriete Relation de Chasles
Pour tous points $A$, $B$, $C$ :
$$@AB + @BC = @AC$$
L'**extrémité** du premier vecteur est l'**origine** du second.
:::

:::exemple
• $@RT + @TS = @RS$ : on passe par $T$.
• $@TS + @RT = @RS$ aussi : l'ordre ne compte pas.
• Soustraire, c'est ajouter l'opposé : $@PR - @PQ = @QP + @PR = @QR$.
:::

:::propriete Règle du parallélogramme
Pour deux vecteurs de **même origine** : $@AB + @AD = @AC$ équivaut à $ABCD$ parallélogramme (éventuellement aplati).
:::

` + REGLE + r`

La somme suit la **diagonale** qui part de l'origine commune. En effet, $@AD = @BC$.

:::question $AB = 5$ et $BC = 3$. La norme de $@AB + @BC$ est-elle $8$ ?
Pas forcément. Cette somme est $@AC$, sa norme est la longueur $AC$. Elle vaut $8$ seulement si $B$ est sur $[AC]$ ; sinon, elle est plus petite.
:::`
      },
      {
        title: '4. Multiplier un vecteur par un nombre',
        content: r`:::definition Produit par un réel
Si $@u \neq \vec{0}$ et $k \neq 0$, le vecteur $k@u$ a :
• la même direction que $@u$ ;
• le même sens si $k > 0$, le sens contraire si $k < 0$ ;
• pour norme $|k| \times \|@u\|$.

Si $k = 0$ ou $@u = \vec{0}$, alors $k@u = \vec{0}$.
:::

` + PRODUIT + r`

:::exemple
$3@u$ est trois fois plus long que $@u$, de même sens. $-2@u$ est deux fois plus long, de sens contraire.
:::

On développe et on factorise comme avec des nombres : $k(@u + @v) = k@u + k@v$ et $k@u + k'@u = (k + k')@u$.

:::definition Vecteurs colinéaires
$@u$ et $@v$, non nuls, sont **colinéaires** s'ils ont la même direction, c'est-à-dire s'il existe un réel $k$ tel que $@v = k@u$. Le vecteur nul est colinéaire à tous les vecteurs.
:::

:::propriete Milieu
$I$ est le milieu de $[AB]$ équivaut à $@AI = @IB$, ou encore à $@AI = \dfrac{1}{2}@AB$. En coordonnées, on retrouve la formule du milieu.
:::

:::question $@AB = 3@AC$ : où est le point $C$ ?
$@AC = \dfrac{1}{3}@AB$ : $C$ est sur $[AB]$, au tiers en partant de $A$.
:::`
      },
      {
        title: '5. Exprimer un vecteur avec deux autres',
        content: r`:::propriete Décomposition (admise)
Si $@a$ et $@b$ ne sont pas colinéaires, tout vecteur du plan s'écrit d'une seule façon $x@a + y@b$.
:::

$ABCD$ est un parallélogramme et $F$ est le point de $[BC]$ tel que $@BF = \dfrac{2}{5}@BC$.

` + DECOMPOSER + r`

:::exemple Exprimer $@AF$, puis $@DF$, avec $@AB$ et $@AD$
On passe par des sommets, puis on remplace $@BC$ par $@AD$ :
$$@AF = @AB + @BF = @AB + \frac{2}{5}@AD$$
De même, $@DF = @DA + @AF$. Comme $@DA = -@AD$ et $-1 + \dfrac{2}{5} = -\dfrac{3}{5}$ :
$$@DF = @AB - \frac{3}{5}@AD$$
:::`
      },
      {
        title: '6. Coordonnées et norme d\'un vecteur',
        content: r`:::definition
• $(@i, @j)$ est une **base orthonormée** si $@i$ et $@j$ ont des directions perpendiculaires et pour norme $1$. Le repère $(O ; @i, @j)$ est alors orthonormé.
• $@u$ a pour **coordonnées** $#(x|y)$, ou $(x ; y)$, si $@u = x@i + y@j$.
:::

:::propriete Coordonnées de $@AB$ : arrivée moins départ
$$@AB#(x_B - x_A|y_B - y_A)$$
Dans une base orthonormée, $\|@u\| = \sqrt{x^2 + y^2}$.
:::

` + COORDONNEES + r`

:::exemple Avec $A(-2 ; 3)$ et $B(4 ; 1)$
$4 - (-2) = 6$ et $1 - 3 = -2$, donc $@AB#(6|-2)$ : on avance de $6$ et on descend de $2$.
$$\|@AB\| = \sqrt{6^2 + (-2)^2} = \sqrt{40} = 2\sqrt{10}$$
:::

:::remarque En physique
$@AB$ est le **vecteur déplacement** de $A$ à $B$. $@OM$ est le **vecteur position** de $M$ : il a les coordonnées de $M$. Vu de la rive, un kayak a pour vitesse la somme de sa vitesse dans l'eau et de celle du courant.
:::

:::question On connaît $A$ et $@AB$. Comment trouver $B$ ?
On part de $A$ et on ajoute le déplacement : $x_B = x_A + x$ et $y_B = y_A + y$.
:::`
      },
      {
        title: '7. Calculer avec les coordonnées',
        content: r`:::propriete
Pour $@u#(x|y)$ et $@v#(x'|y')$ :
• $@u = @v$ équivaut à $x = x'$ et $y = y'$ ;
• $@u + @v$ a pour coordonnées $#(x + x'|y + y')$ ;
• $k@u$ a pour coordonnées $#(kx|ky)$.
:::

:::exemple Calculer $2@u - 3@v$ avec $@u#(5|-2)$ et $@v#(1|4)$
$2 \times 5 - 3 \times 1 = 7$ et $2 \times (-2) - 3 \times 4 = -16$ : les coordonnées sont $#(7|-16)$.
:::`
      },
      {
        title: '8. Le déterminant : un test de colinéarité',
        content: r`:::definition
Dans une base orthonormée, le **déterminant** de $@u#(x|y)$ et $@v#(x'|y')$ est le nombre
$$\det(@u, @v) = xy' - yx'$$
:::

:::theoreme Critère de colinéarité
$@u$ et $@v$ sont colinéaires si et seulement si $\det(@u, @v) = 0$.
:::

:::exemple
• $@u#(4|-10)$ et $@v#(-6|15)$ : $4 \times 15 - (-10) \times (-6) = 60 - 60 = 0$. Ils sont colinéaires. Comme $-6 \div 4 = -1{,}5$, on a $@v = -1{,}5@u$.
• $@u#(2|3)$ et $@w#(5|7)$ : $2 \times 7 - 3 \times 5 = -1 \neq 0$. Ils ne sont pas colinéaires.
:::

:::demonstration Trois phrases équivalentes, pour $@u$ et $@v$ non nuls
**(1)** $@u$ et $@v$ sont colinéaires ; **(2)** leurs coordonnées sont proportionnelles ; **(3)** $xy' - yx' = 0$.

1. (1) équivaut à (2) : $@v = k@u$ s'écrit $x' = kx$ et $y' = ky$.
2. (2) entraîne (3) : $xy' - yx' = x(ky) - y(kx) = 0$.
3. (3) entraîne (2), si $x \neq 0$ : on pose $k = \dfrac{x'}{x}$. Alors $x' = kx$, et $xy' = yx'$ donne $y' = \dfrac{yx'}{x} = ky$.
4. (3) entraîne (2), si $x = 0$ : $@u$ n'est pas nul, donc $y \neq 0$. L'égalité devient $yx' = 0$, donc $x' = 0$. On pose $k = \dfrac{y'}{y}$ : alors $x' = kx$ et $y' = ky$.
:::`
      },
      {
        title: '9. Prouver un alignement ou un parallélisme',
        content: r`:::propriete
• $A$, $B$, $C$ sont alignés si et seulement si $@AB$ et $@AC$ sont colinéaires.
• $(AB)$ et $(CD)$ sont parallèles si et seulement si $@AB$ et $@CD$ sont colinéaires.
:::

:::exemple Placer $C$ sur la droite $(AB)$
Si $@AC = k@AB$, les trois points sont alignés. Pour $k = 0{,}7$, $C$ est entre $A$ et $B$ ; pour $k = 4$, au-delà de $B$ ; pour $k = -2$, de l'autre côté de $A$.
:::

Ce programme teste un alignement :

` + String.raw`~~~python
def alignes(xA, yA, xB, yB, xC, yC):
    x, y = xB - xA, yB - yA
    z, t = xC - xA, yC - yA
    return x * t - y * z == 0

print(alignes(0, 1, 2, 4, 6, 10))
~~~`.replace(/~~~/g, '\u0060\u0060\u0060') + r`

Il affiche ${'`True`'}, car $2 \times 9 - 3 \times 6 = 0$.

Avec des nombres à virgule, l'ordinateur arrondit : on teste plutôt ${'`abs(x * t - y * z) < 1e-9`'}.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Simplifier une somme avec la relation de Chasles',
        example: r`Simplifier $@AB + @CA - @CB$.`,
        steps: [
          r`**Remplacer les soustractions.** $-@CB = @BC$ : on calcule $@AB + @CA + @BC$.`,
          r`**Mettre bout à bout.** On change l'ordre : $@CA + @AB + @BC$.`,
          r`**Appliquer la relation de Chasles.** $@CA + @AB = @CB$, puis $@CB + @BC = @CC$.`,
          r`**Conclure.** La somme est égale à $\vec{0}$.`
        ]
      },
      {
        title: 'Méthode : Construire un représentant d\'un vecteur, puis une somme, sur un quadrillage',
        example: r`$@u$ : $3$ carreaux vers la droite et $1$ vers le haut. $@v$ : $1$ vers la droite et $2$ vers le bas. Construire à partir de $M$ un représentant de $@u$, puis de $@u + @v$.`,
        steps: [
          r`**Reporter le premier déplacement.** À partir de $M$, on fait le déplacement de $@u$. On arrive en $N$, et $@MN = @u$.`,
          r`**Enchaîner le second.** À partir de $N$, on fait celui de $@v$. On arrive en $P$, et $@NP = @v$.`,
          r`**Relier le départ à l'arrivée.** $@MP = @MN + @NP = @u + @v$.`,
          r`**Contrôler.** Au total : $4$ carreaux vers la droite et $1$ vers le bas.`
        ]
      },
      {
        title: 'Méthode : Démontrer l\'alignement de trois points avec la colinéarité',
        example: r`Les points $A(-3 ; 2)$, $B(1 ; 4)$ et $C(7 ; 7)$ sont-ils alignés ?`,
        steps: [
          r`**Calculer deux vecteurs de même origine.** $@AB#(4|2)$ et $@AC#(10|5)$.`,
          r`**Calculer le déterminant.** $\det(@AB, @AC) = 4 \times 5 - 2 \times 10 = 0$.`,
          r`**Conclure.** Les vecteurs sont colinéaires et partent du même point $A$ : $A$, $B$ et $C$ sont alignés.`
        ]
      },
      {
        title: 'Méthode : Trouver une coordonnée pour que des points soient alignés',
        example: r`$A(2 ; -1)$, $B(5 ; 3)$ et $C(8 ; y)$. Pour quelle valeur de $y$ les points sont-ils alignés ?`,
        steps: [
          r`**Écrire les deux vecteurs.** $@AB#(3|4)$ et $@AC#(6|y + 1)$.`,
          r`**Traduire par une équation.** $\det(@AB, @AC) = 0$ donne $3(y + 1) - 4 \times 6 = 0$.`,
          r`**Résoudre.** $3y + 3 - 24 = 0$, donc $3y = 21$ et $y = 7$.`,
          r`**Contrôler.** $@AC#(6|8)$ est bien égal à $2@AB$.`
        ]
      },
      {
        title: 'Méthode : Calculer les coordonnées d\'un point défini par une égalité vectorielle',
        example: r`$A(1 ; 2)$, $B(4 ; -1)$ et $C(-2 ; 3)$. Trouver $D$ tel que $@AD = @AB + 2@AC$.`,
        steps: [
          r`**Calculer les vecteurs connus.** On trouve $@AB#(3|-3)$ et $@AC#(-3|1)$.`,
          r`**Calculer le second membre.** $3 + 2 \times (-3) = -3$ et $-3 + 2 \times 1 = -1$.`,
          r`**Écrire le vecteur inconnu.** $@AD#(x_D - 1|y_D - 2)$, donc $x_D - 1 = -3$ et $y_D - 2 = -1$.`,
          r`**Conclure.** $D(-2 ; 1)$. Pour un parallélogramme $ABCD$, on part de $@AB = @DC$. Pour $@MA + 3@MB = \vec{0}$, on remplace $@MB$ par $@MA + @AB$.`
        ]
      },
      {
        title: 'Méthode : Démontrer que deux droites sont parallèles',
        example: r`$A(0 ; 3)$, $B(2 ; 7)$, $C(-1 ; -2)$, $D(3 ; 6)$. $(AB)$ et $(CD)$ sont-elles parallèles ?`,
        steps: [
          r`**Calculer un vecteur par droite.** $@AB#(2|4)$ et $@CD#(4|8)$.`,
          r`**Calculer le déterminant.** $2 \times 8 - 4 \times 4 = 0$ : les droites sont parallèles.`,
          r`**Regarder si elles sont confondues.** $@AC#(-1|-5)$ et $2 \times (-5) - 4 \times (-1) = -6$ : $C$ n'est pas sur $(AB)$.`,
          r`**Conclure.** $(AB)$ et $(CD)$ sont **strictement parallèles**. Ici $@CD = 2@AB$ : $ABDC$ est un trapèze. Avec $@AB = @CD$, ce serait un parallélogramme.`
        ]
      }
    ],
    traps: [
      r`« Départ moins arrivée » donne $@BA$, pas $@AB$. On calcule $x_B - x_A$ : l'extrémité moins l'origine.`,
      r`$@AB + @AC$ n'est pas égal à $@BC$ : ces vecteurs ne sont pas bout à bout. En revanche, $@BA + @AC = @BC$.`,
      r`Dans $xy' - yx'$, on garde les parenthèses : $3 \times 2 - (-5) \times 4 = 6 + 20 = 26$.`
    ],
    recap: [
      r`Vecteurs **égaux** : même direction, même sens, même norme.`,
      r`**Relation de Chasles** : $@AB + @BC = @AC$. **Opposé** : $-@AB = @BA$.`,
      r`$ABCD$ **parallélogramme** : $@AB = @DC$ (éventuellement aplati).`,
      r`$I$ **milieu** de $[AB]$ : $@AI = @IB$.`,
      r`$@AB$ a pour coordonnées $(x_B - x_A ; y_B - y_A)$ : **arrivée moins départ**.`,
      r`**Norme**, en base orthonormée : $\|@u\| = \sqrt{x^2 + y^2}$.`,
      r`**Colinéaires** : $@v = k@u$, ou $xy' - yx' = 0$. Sert à prouver un alignement ou un parallélisme.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
