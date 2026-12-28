/**
 * Cours 1G2 : le produit scalaire dans le plan, définitions et propriétés. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Écritures abrégées, remplacées par la fonction V : @AB (vecteur AB), @u (vecteur u).
 */
(function () {
  const { C, fig, repere, T, L, fleche, polygone, point, nom, droit, angle } = window.MathsGenerators.atelierFigures;
  const V = (s) => s.replace(/@([A-Z][A-Z])/g, (_, n) => `\\overrightarrow{${n}}`).replace(/@i/g, '\\vec{\\imath}').replace(/@j/g, '\\vec{\\jmath}').replace(/@([a-zF0])/g, (_, n) => `\\vec{${n}}`);
  const r = (...a) => V(String.raw(...a));

  const BLEU = { c: C.bleu, w: 2.6 }, VERT = { c: C.vert, w: 2.6 }, AIDE = { c: C.gris, w: 1.5, d: '5 4' };
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);
  /** Nom d'un vecteur : la lettre, surmontée d'une petite flèche */
  const vn = (x, y, s, c) => { const w = 4 + 3.6 * s.length; return T(x, y, s, { c, g: 700, h: 1 }) + L(x - w, y - 14, x + w, y - 14, { c, w: 1.4 }) + polygone([[x + w + 3, y - 14], [x + w - 2, y - 17], [x + w - 2, y - 11]], { fond: c, f: 1, c, w: 0.5 }); };

  // Projeté de C sur (AB) : du côté de B, puis de l'autre côté
  const PROJETE = (() => {
    const cas = (A, B, K, titre) => {
      const H = [K[0], A[1]], g = [(A[0] + B[0]) / 2, 60], y = A[1] + 26;
      return trait([Math.min(H[0], A[0]) - 12, A[1]], [B[0] + 14, A[1]], { c: C.gris, w: 1.2 }) + trait(K, H, AIDE) + droit(H, K, A[0] < H[0] ? A : [H[0] - 10, A[1]]) + fleche(A, B, BLEU) + fleche(A, K, VERT)
        + L(Math.min(A[0], H[0]), y, Math.max(A[0], H[0]), y, { c: C.rouge, w: 3 }) + T((A[0] + H[0]) / 2, y + 17, 'AH', { c: C.rouge, g: 700 })
        + point(H, C.rouge) + T(A[0], A[1] + 18, 'A', { g: 700, h: 1 }) + T(B[0], B[1] + 18, 'B', { g: 700, h: 1 }) + T(H[0], H[1] + 18, 'H', { g: 700, c: C.rouge, h: 1 }) + nom(K, 'C', g) + T((A[0] + B[0] + H[0]) / 3, 188, titre, { t: 14 });
    };
    return fig('Deux figures. À gauche, le projeté orthogonal H du point C sur la droite (AB) est du même côté que B : les vecteurs AB et AH ont le même sens. À droite, l\'angle en A est obtus et H est de l\'autre côté de A : les vecteurs AB et AH sont de sens contraires. La longueur AH est reportée sous la droite.',
      cas([12, 110], [140, 110], [84, 24], 'même sens : +') + cas([240, 110], [312, 110], [200, 34], 'sens contraires : −'));
  })();

  // L'angle se lit au même point
  const ANGLE = (() => {
    const O = [6, 110], U = [126, 110], W = [70, 20], a = 178, B = [a + 80, 110], K = [a + 40, 41], E = [a + 138, 110];
    return fig('Deux figures. À gauche, deux flèches u et v partent du même point : l\'arc marque leur angle, noté thêta. À droite, une flèche va de A à B et une autre de B à C. Pour lire leur angle, on prolonge en pointillés la flèche AB à partir de B : l\'angle entre cette flèche et le vecteur BC est obtus. Ce n\'est pas l\'angle ABC du triangle, qui est aigu.',
      fleche(O, U, BLEU) + fleche(O, W, VERT) + angle(O, U, W, 'θ', { c: C.rouge }) + vn(84, 130, 'u', C.bleu) + vn(26, 56, 'v', C.vert)
      + fleche([a, 110], B, BLEU) + fleche(B, E, { c: C.bleu, w: 1.8, d: '5 4' }) + fleche(B, K, VERT) + angle(B, E, K, '', { c: C.rouge }) + T(a, 128, 'A', { g: 700 }) + T(B[0], 128, 'B', { g: 700 }) + T(K[0], 27, 'C', { g: 700 }));
  })();

  // Signe : trois positions
  const SIGNES = (() => {
    const cas = (x, d, s) => { const t = d * Math.PI / 180, O = [x, 90], M = [x + 66 * Math.cos(t), 90 - 66 * Math.sin(t)]; return fleche(O, [x + 68, 90], BLEU) + fleche(O, M, VERT) + (d === 90 ? droit(O, [x + 68, 90], M, { c: C.rouge }) : angle(O, [x + 68, 90], M, '', { c: C.rouge })) + vn(x + 40, 112, 'u', C.bleu) + vn(M[0] + (d > 100 ? -4 : 13), M[1] + (d > 100 ? -8 : 16), 'v', C.vert) + T(x + 26, 138, s, { t: 14 }); };
    return fig('Trois figures. À gauche, les vecteurs u et v forment un angle aigu : produit scalaire positif. Au milieu, ils forment un angle droit : produit scalaire nul. À droite, ils forment un angle obtus : produit scalaire négatif.',
      cas(6, 50, 'positif') + cas(122, 90, 'nul') + cas(262, 130, 'négatif'));
  })();

  const COORD = repere({ x: [-2, 6], y: [-1, 5], l: 280, norme: true, vecteurs: [[[0, 0], [5, 1], 'u', C.bleu], [[0, 0], [-1, 4], 'v', C.vert]],
    dit: 'Repère orthonormé. Deux flèches partent de l\'origine : le vecteur u a pour coordonnées (5 ; 1), le vecteur v a pour coordonnées (−1 ; 4). L\'angle entre les deux semble droit.' });

  // Somme et différence : les deux diagonales
  const DIAGONALES = (() => {
    const A = [0, 110], B = [170, 110], D = [60, 10], K = [230, 10], g = [115, 60];
    return fig('Parallélogramme ABCD. La flèche u va de A à B, la flèche v va de A à D. En pointillés, les deux diagonales : [AC], qui représente u + v, et [DB], qui représente u − v.',
      polygone([A, B, K, D], { w: 1.4, c: C.gris }) + fleche(A, K, { c: C.rouge, w: 2, d: '6 4' }) + fleche(D, B, { c: C.orange, w: 2, d: '6 4' }) + fleche(A, B, BLEU) + fleche(A, D, VERT)
      + [[A, 'A'], [B, 'B'], [K, 'C'], [D, 'D']].map(([P, s]) => nom(P, s, g)).join('') + vn(85, 132, 'u', C.bleu) + vn(16, 62, 'v', C.vert) + T(182, 52, 'u + v', { c: C.rouge, g: 700, h: 1 }) + T(118, 92, 'u − v', { c: C.orange, g: 700, h: 1 }));
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1G2'] || {};
  window.MATHS_COURSES['1G2'] = {
    title: '1G2 : Le produit scalaire dans le plan : définitions et propriétés',
    domain: 'Géométrie',
    intro: r`On tire une luge avec une corde inclinée. Quelle part de l'effort la fait avancer ?

**La question du chapitre :** quel **nombre** dit si deux vecteurs vont dans le même sens, s'ils sont perpendiculaires, et quel est leur angle ?`,
    prerequis: [
      { id: '2G2', pour: 'coordonnées, norme, somme de vecteurs, relation de Chasles' },
      { id: '1G1', pour: 'cosinus des angles remarquables, radians' },
      { id: '2G1', pour: 'théorème de Pythagore, repère orthonormé' }
    ],
    objectives: [
      r`Calculer un produit scalaire de quatre façons, et choisir la plus simple.`,
      r`Lire son signe sur une figure.`,
      r`Démontrer que deux vecteurs sont orthogonaux, ou trouver un nombre pour qu'ils le soient.`,
      r`Développer un produit scalaire et le carré d'une norme.`,
      r`Calculer un angle, une longueur ou des coordonnées.`
    ],
    keyPoints: [
      {
        title: '1. Projeter un vecteur sur un autre',
        content: r`:::definition Projeté orthogonal
Le **projeté orthogonal** de $C$ sur la droite $(AB)$ est le point $H$ de $(AB)$ tel que $(CH) \perp (AB)$.
:::

` + PROJETE + r`

:::definition Produit scalaire
Soit $H$ le projeté orthogonal de $C$ sur $(AB)$, avec $A \neq B$. Le **produit scalaire** de $@AB$ et $@AC$ est le nombre noté $@AB \cdot @AC$ :
• $AB \times AH$ si $@AB$ et $@AH$ ont le même sens ;
• $-AB \times AH$ s'ils sont de sens contraires ;
• $0$ si $H = A$.
Si l'un des vecteurs est nul, il vaut $0$.
Pour $@u \cdot @v$, on trace d'abord $@u$ et $@v$ à partir du même point $A$.
:::

:::exemple
Avec $AB = 6$ et $AH = 4$, on obtient $24$ sur la figure de gauche et $-24$ sur celle de droite.
:::

:::propriete Vecteurs colinéaires
Si $C$ est sur $(AB)$, alors $H = C$. Le produit scalaire vaut $AB \times AC$ ou $-AB \times AC$.
:::

:::question Le produit scalaire de deux vecteurs est-il un vecteur ?
Non, c'est un **nombre**. $@u \cdot @v + 3$ a un sens, mais $@u \cdot @v + @w$ n'en a pas. $(@u \cdot @v)\,@w$, un nombre fois un vecteur, est un vecteur.
:::`
      },
      {
        title: '2. Calculer avec les normes et l\'angle',
        content: r`:::definition Angle de deux vecteurs
On trace $@u$ et $@v$, non nuls, **à partir du même point**. Leur angle $\theta$, compris entre $0$ et $\pi$ (de $0^\circ$ à $180^\circ$), est noté ici $(@u, @v)$.
:::

` + ANGLE + r`

À droite, $@AB$ et $@BC$ ne partent pas du même point : leur angle est $180^\circ - \widehat{ABC}$.

:::propriete
$$@u \cdot @v = \|@u\| \times \|@v\| \times \cos(@u, @v)$$
:::

:::demonstration Avec $H$, projeté de $C$ sur $(AB)$, et $\theta = \widehat{BAC}$
1. Si $\theta$ est aigu, $AH = AC\cos(\theta)$ dans le triangle rectangle $AHC$. On multiplie par $AB$.
2. Si $\theta$ est obtus, $AH = AC\cos(\pi - \theta) = -AC\cos(\theta)$. On multiplie par $-AB$.
3. Si l'angle est nul, droit ou plat, le cosinus vaut $1$, $0$ ou $-1$.
:::

:::exemple La luge
Une force de norme $80$ N tire la luge sur $25$ m, avec un angle de $60^\circ$. Son **travail** est le produit scalaire de la force et du déplacement :
$$80 \times 25 \times \cos(60^\circ) = 1\,000$$
Soit $1\,000$ joules, contre $2\,000$ si la corde était horizontale.
:::

:::question Dans un triangle équilatéral de côté $20$, que vaut $@AB \cdot @BC$ ?
L'angle des deux vecteurs est $180^\circ - 60^\circ = 120^\circ$ : $20 \times 20 \times \left(-\dfrac{1}{2}\right) = -200$.
:::`
      },
      {
        title: '3. Le signe et l\'orthogonalité',
        content: r`Les normes sont positives : le signe du produit scalaire est celui du cosinus.

` + SIGNES + r`

:::propriete Pour deux vecteurs non nuls
• $@u \cdot @v > 0$ : l'angle est aigu (ou nul).
• $@u \cdot @v < 0$ : l'angle est obtus (ou plat).
:::

:::definition Vecteurs orthogonaux
Deux vecteurs non nuls sont **orthogonaux** si leurs directions sont perpendiculaires. Le vecteur nul est orthogonal à tout vecteur.
$$@u \perp @v \iff @u \cdot @v = 0$$
:::

:::question Si $@u \cdot @v = 0$, l'un des deux vecteurs est-il nul ?
Pas forcément : ils peuvent être orthogonaux. La règle du produit nul concerne les nombres.
:::`
      },
      {
        title: '4. Développer un produit scalaire',
        content: r`:::propriete Pour tous vecteurs $@u$, $@v$, $@w$ et tout réel $k$
• **Symétrie** : $@u \cdot @v = @v \cdot @u$.
• **Bilinéarité** (admise) : $@u \cdot (@v + @w) = @u \cdot @v + @u \cdot @w$ et $(k@u) \cdot @v = k(@u \cdot @v)$.
• **Carré scalaire** : $@u \cdot @u = \|@u\|^2$, car l'angle est nul.
:::

On développe comme avec des nombres.

:::exemple Rendre deux vecteurs orthogonaux
$\|@u\| = 3$ et $@u \cdot @v = -6$. Pour quel réel $k$ les vecteurs $@u + k@v$ et $@u$ sont-ils orthogonaux ?
$$(@u + k@v) \cdot @u = \|@u\|^2 + k\,@v \cdot @u = 9 - 6k$$
Ce nombre est nul pour $k = \dfrac{3}{2}$.
:::`
      },
      {
        title: '5. Calculer avec les coordonnées',
        content: r`Dans une base orthonormée $(@i, @j)$, on a $@i \cdot @i = @j \cdot @j = 1$ et $@i \cdot @j = 0$.

:::propriete Dans un repère orthonormé
Pour $@u(x ; y)$ et $@v(x' ; y')$ :
• $@u \cdot @v = xx' + yy'$ ;
• $\|@u\| = \sqrt{x^2 + y^2}$ ;
• $x = @u \cdot @i$ et $y = @u \cdot @j$.
:::

:::demonstration
1. $(x@i + y@j) \cdot @i = x \times 1 + y \times 0 = x$. De même avec $@j$.
2. $@u \cdot (x'@i + y'@j) = x'\,@u \cdot @i + y'\,@u \cdot @j = x'x + y'y$.
:::

` + COORD + r`

:::exemple Un angle droit ?
Sur la figure, $@u(5 ; 1)$ et $@v(-1 ; 4)$ semblent orthogonaux. Mais $@u \cdot @v = 5 \times (-1) + 1 \times 4 = -1$ : l'angle est un peu obtus.
:::`
      },
      {
        title: '6. Normes d\'une somme, longueurs d\'un triangle',
        content: r`:::propriete Identités remarquables
• $\|@u + @v\|^2 = \|@u\|^2 + 2\,@u \cdot @v + \|@v\|^2$
• $\|@u - @v\|^2 = \|@u\|^2 - 2\,@u \cdot @v + \|@v\|^2$
• $(@u + @v) \cdot (@u - @v) = \|@u\|^2 - \|@v\|^2$
:::

` + DIAGONALES + r`

On les démontre en développant.

:::exemple Calculer une norme, ou l'inverse
$\|@u\| = 4$ et $\|@v\| = 2$.
• Si $@u \cdot @v = 3$, alors $\|@u + @v\|^2 = 16 + 6 + 4$ et $\|@u + @v\| = \sqrt{26}$.
• Si $\|@u + @v\|^2 = 10$, alors $2\,@u \cdot @v = 10 - 16 - 4$ et $@u \cdot @v = -5$.
:::

:::corollaire Avec trois longueurs
$$@AB \cdot @AC = \frac{1}{2}\left(AB^2 + AC^2 - BC^2\right)$$
On l'obtient en développant le carré de la norme de $@BC = @AC - @AB$.
:::

:::exemple
Avec $AB = 6$, $AC = 5$ et $BC = 7$ : $@AB \cdot @AC = \dfrac{1}{2}(36 + 25 - 49) = 6$.
:::`
      },
      {
        title: '7. Quelle expression choisir ?',
        content: r`On choisit d'après les données.

| On connaît | On calcule $@AB \cdot @AC$ avec |
|---|---|
| un angle droit, un projeté $H$ | $\pm AB \times AH$ |
| deux longueurs et l'angle | $AB \times AC \times \cos(\widehat{BAC})$ |
| des coordonnées | $xx' + yy'$ |
| trois longueurs | $\frac{1}{2}(AB^2 + AC^2 - BC^2)$ |

Sinon : relation de Chasles, ou repère orthonormé.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un angle avec le produit scalaire analytique',
        example: r`Dans un repère orthonormé, $@u(3 ; 4)$ et $@v(1 ; 2)$. Calculer leur angle $\theta$, au degré près.`,
        steps: [
          r`**Calculer le produit scalaire.** $@u \cdot @v = 3 \times 1 + 4 \times 2 = 11$.`,
          r`**Calculer les normes.** $\|@u\| = \sqrt{9 + 16} = 5$ et $\|@v\| = \sqrt{1 + 4} = \sqrt{5}$.`,
          r`**Diviser.** $11 = 5 \times \sqrt{5} \times \cos(\theta)$, donc $\cos(\theta) = \dfrac{11}{5\sqrt{5}}$.`,
          r`**Conclure.** En mode degrés, la touche $\cos^{-1}$ donne $\theta \approx 10^\circ$.`
        ]
      },
      {
        title: 'Méthode : Calculer un produit scalaire par projection orthogonale',
        example: r`$ABCD$ est un rectangle avec $AB = 8$ et $AD = 5$. $I$ est le milieu de $[CD]$. Calculer $@AB \cdot @AI$.`,
        steps: [
          r`**Placer le projeté.** $I$ se projette sur $(AB)$ au milieu $J$ de $[AB]$, et $AJ = 4$.`,
          r`**Regarder le sens.** $@AB$ et $@AJ$ ont le même sens : $@AB \cdot @AI = 8 \times 4 = 32$.`,
          r`**Contrôler dans un repère d'origine $A$.** $8 \times 4 + 0 \times 5 = 32$.`
        ]
      },
      {
        title: 'Méthode : Démontrer qu\'un triangle est rectangle',
        example: r`Dans un repère orthonormé, $A(-2 ; 1)$, $B(2 ; 3)$ et $C(-3 ; 3)$. Le triangle $ABC$ est-il rectangle en $A$ ?`,
        steps: [
          r`**Partir du sommet étudié.** $@AB(4 ; 2)$ et $@AC(-1 ; 2)$.`,
          r`**Calculer le produit scalaire.** $@AB \cdot @AC = 4 \times (-1) + 2 \times 2 = 0$.`,
          r`**Conclure.** $@AB$ et $@AC$ sont orthogonaux : $ABC$ est rectangle en $A$. Sinon, on essaie les autres sommets.`
        ]
      },
      {
        title: 'Méthode : Trouver un nombre pour que deux vecteurs soient orthogonaux',
        example: r`Dans un repère orthonormé, trouver $m$ pour que $@u(m ; 5)$ et $@v(10 ; -4)$ soient orthogonaux.`,
        steps: [
          r`**Traduire.** $@u \perp @v \iff @u \cdot @v = 0$.`,
          r`**Écrire l'équation.** $10m + 5 \times (-4) = 0$, soit $10m = 20$.`,
          r`**Résoudre et vérifier.** $m = 2$, et $2 \times 10 + 5 \times (-4) = 0$.`
        ]
      },
      {
        title: 'Méthode : Calculer avec la bilinéarité',
        example: r`$\|@u\| = 4$, $\|@v\| = 3$ et $(@u, @v) = \dfrac{2\pi}{3}$. Calculer $(@u - 2@v) \cdot (3@u + @v)$.`,
        steps: [
          r`**Calculer $@u \cdot @v$.** $4 \times 3 \times \cos\left(\dfrac{2\pi}{3}\right) = 12 \times \left(-\dfrac{1}{2}\right) = -6$.`,
          r`**Développer et réduire.** On obtient $3\|@u\|^2 + (1 - 6)\,@u \cdot @v - 2\|@v\|^2$.`,
          r`**Remplacer, avec les normes au carré.** $3 \times 16 - 5 \times (-6) - 2 \times 9 = 60$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une perpendicularité sans repère',
        example: r`$ABCD$ est un carré, $I$ est le milieu de $[AB]$ et $J$ celui de $[BC]$. Démontrer que $(AJ) \perp (DI)$.`,
        steps: [
          r`**Choisir deux vecteurs.** Soit $@u = @AB$ et $@v = @AD$ : $@u \cdot @v = 0$ et $\|@u\| = \|@v\|$.`,
          r`**Décomposer.** $@AJ = @u + \dfrac{1}{2}@v$ et $@DI = \dfrac{1}{2}@u - @v$.`,
          r`**Développer.** $@AJ \cdot @DI = \dfrac{1}{2}\|@u\|^2 - \dfrac{1}{2}\|@v\|^2 = 0$ : les droites sont perpendiculaires.`
        ]
      }
    ],
    traps: [
      r`L'angle se lit entre deux flèches de **même origine** : pour $@AB$ et $@BC$, ce n'est pas $\widehat{ABC}$.`,
      r`$xy' - yx' = 0$ teste la **colinéarité** ; $xx' + yy' = 0$ teste l'**orthogonalité**.`,
      r`$xx' + yy'$ ne convient que dans un repère **orthonormé**.`
    ],
    recap: [
      r`**Projection** : $@AB \cdot @AC = \pm AB \times AH$.`,
      r`**Angle** : $@u \cdot @v = \|@u\| \times \|@v\| \times \cos(@u, @v)$.`,
      r`**Repère orthonormé** : $@u \cdot @v = xx' + yy'$.`,
      r`**Longueurs** : $@AB \cdot @AC = \dfrac{1}{2}(AB^2 + AC^2 - BC^2)$.`,
      r`**Orthogonaux** : produit scalaire nul. Angle aigu : positif. Angle obtus : négatif.`,
      r`$\|@u + @v\|^2 = \|@u\|^2 + 2\,@u \cdot @v + \|@v\|^2$`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
