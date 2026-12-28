/**
 * Cours 1G3 : applications du produit scalaire, formule d'Al-Kashi, droites et cercles. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Écritures abrégées, remplacées par la fonction V : @AB (vecteur AB), @u (vecteur u).
 */
(function () {
  const { C, fig, repere, T, L, polygone, point, nom, droit, angle, cote, cercle } = window.MathsGenerators.atelierFigures;
  const V = (s) => s.replace(/@O([A-Z])/g, '\\overrightarrow{\\Omega $1}').replace(/@([A-Z][A-Z])/g, (_, n) => `\\overrightarrow{${n}}`).replace(/@([a-z])/g, (_, n) => `\\vec{${n}}`);
  const r = (...a) => V(String.raw(...a));
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o), AIDE = { c: C.gris, w: 1.6, d: '5 4' };

  // Triangle quelconque : l'angle A et le côté opposé a de la même couleur
  const KASHI = (() => {
    const A = [20, 150], B = [240, 150], K = [95, 24], g = [118, 108];
    return fig('Triangle ABC. L\'angle en A est marqué par un arc. Le côté [BC], en face de A, est noté a. Le côté [AC] est noté b et le côté [AB] est noté c : ce sont les deux côtés de l\'angle A.',
      polygone([A, B, K], { w: 2 }) + trait(B, K, { c: C.rouge, w: 3.4 }) + angle(A, B, K, '', { c: C.rouge }) + cote(B, K, 'a', A, { c: C.rouge, g: 700 }) + cote(A, K, 'b', B, { c: C.bleu, g: 700 }) + cote(A, B, 'c', K, { c: C.bleu, g: 700 })
      + nom(A, 'A', g, { c: C.rouge }) + nom(B, 'B', g) + nom(K, 'C', g));
  })();

  // M sur le cercle de diamètre [AB]
  const DIAMETRE = (() => {
    const I = [130, 120], R = 95, t = 65 * Math.PI / 180, A = [I[0] - R, I[1]], B = [I[0] + R, I[1]], M = [I[0] + R * Math.cos(t), I[1] - R * Math.sin(t)];
    return fig('Cercle de diamètre [AB] et de centre I, milieu de [AB]. M est un point du cercle. Les segments [MA] et [MB] forment un angle droit en M. Le rayon [IM] est tracé en pointillés.',
      cercle(I[0], I[1], R, { c: C.bleu, w: 2.4 }) + trait(A, B) + trait(M, A) + trait(M, B) + trait(I, M, AIDE) + droit(M, A, B, { c: C.rouge }) + point(I) + point(A) + point(B) + point(M, C.rouge)
      + T(I[0], I[1] + 20, 'I', { g: 700 }) + nom(A, 'A', I) + nom(B, 'B', I) + nom(M, 'M', I, { c: C.rouge }));
  })();

  const NORMAL = repere({ x: [-1, 6], y: [-1, 5], l: 280, norme: true, pasX: 1, pasY: 1, courbes: [{ f: (x) => 2 - x / 2, nom: 'd', c: C.encre }], points: [[2, 1, 'A']],
    vecteurs: [[[2, 1], [3, 3], 'n', C.rouge], [[2, 1], [4, 0], 'u', C.bleu]],
    dit: 'Repère orthonormé. La droite d passe par A(2 ; 1). Deux flèches partent de A : le vecteur u(2 ; −1), porté par la droite, et le vecteur n(1 ; 2), perpendiculaire à la droite.' });

  const PROJETE = repere({ x: [-2, 6], y: [-3, 4], l: 290, norme: true, pasX: 1, pasY: 1, courbes: [{ f: (x) => 2 - 2 * x, nom: 'd', c: C.bleu }], points: [[5, 2, 'A'], [1, 0, 'H'], [0, 2, 'M']],
    plus: ({ X, Y }) => { const P = (x, y) => [X(x), Y(y)]; return trait(P(5, 2), P(1, 0), { c: C.rouge, w: 2.4 }) + trait(P(5, 2), P(0, 2), AIDE) + droit(P(1, 0), P(5, 2), P(0, 2), { c: C.rouge }); },
    dit: 'Repère orthonormé. La droite d a pour équation 2x + y − 2 = 0. H(1 ; 0) est le projeté orthogonal de A(5 ; 2) sur d : le segment [AH] est perpendiculaire à d. M(0 ; 2) est un autre point de d, et le segment [AM], en pointillés, est plus long que [AH].' });

  const CERCLE = repere({ x: [-4, 8], y: [-5, 7], l: 290, norme: true, pasX: 2, pasY: 2, points: [[2, 1, 'Ω'], [5, 5, 'A']],
    plus: ({ X, Y }) => cercle(X(2), Y(1), X(5) - X(0), { c: C.bleu, w: 2.4 }) + L(X(2), Y(1), X(5), Y(5), { c: C.rouge, w: 2.2 }) + L(X(2), Y(1), X(5), Y(1), AIDE) + L(X(5), Y(1), X(5), Y(5), AIDE) + T(X(3.5), Y(1) + 16, '3', { h: 1 }) + T(X(5) + 11, Y(3) + 5, '4', { h: 1 }),
    dit: 'Repère orthonormé. Cercle de centre Ω(2 ; 1) et de rayon 5. Le point A(5 ; 5) est sur le cercle. Le rayon [ΩA] est l\'hypoténuse d\'un triangle rectangle dont les côtés de l\'angle droit mesurent 3 et 4.' });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1G3'] || {};
  window.MATHS_COURSES['1G3'] = {
    title: '1G3 : Applications du produit scalaire, formule d\'Al-Kashi et droites',
    domain: 'Géométrie',
    intro: r`Un étang sépare deux arbres. D'un même point, on mesure la distance à chaque arbre et l'angle entre les deux directions, qui n'est pas droit. Comment trouver la distance entre les arbres ?

**La question du chapitre :** comment le produit scalaire donne-t-il des longueurs, des angles, et l'équation d'une droite ou d'un cercle ?`,
    prerequis: [
      { id: '1G2', pour: 'produit scalaire, norme, vecteurs orthogonaux' },
      { id: '1G1', pour: 'cosinus de 30°, 45°, 60°, 120°' },
      { id: '2G3', pour: 'équation cartésienne et vecteur directeur' },
      { id: '1A1', pour: 'forme canonique : compléter un carré' }
    ],
    objectives: [
      r`Calculer une longueur ou un angle avec Al-Kashi.`,
      r`Transformer $@MA \cdot @MB$, reconnaître le cercle de diamètre $[AB]$.`,
      r`Trouver l'équation d'une droite avec un point et un vecteur normal.`,
      r`Déterminer le projeté orthogonal d'un point sur une droite, et la distance.`,
      r`Écrire ou reconnaître l'équation d'un cercle.`,
      r`Choisir un repère pour étudier une figure.`
    ],
    keyPoints: [
      {
        title: '1. Al-Kashi : calculer une longueur',
        content: r`On note $a = BC$, $b = AC$ et $c = AB$ : chaque côté porte la lettre du sommet **opposé**.

` + KASHI + r`

:::theoreme Formule d'Al-Kashi
Dans tout triangle $ABC$ :
$$a^2 = b^2 + c^2 - 2bc\cos(\widehat{A})$$
Avec les noms des points :
$$\begin{aligned} BC^2 = {}& AB^2 + AC^2 \\ & - 2 \times AB \times AC \times \cos(\widehat{BAC}) \end{aligned}$$
:::

L'angle est **en face** du côté cherché, et **entre** les deux côtés connus. De même, $b^2 = a^2 + c^2 - 2ac\cos(\widehat{B})$.

Si le côté inconnu touche l'angle connu, on obtient une équation du second degré.

:::exemple
$AB = 6$, $AC = 4$ et $\widehat{BAC} = 60^\circ$ :
$$BC^2 = 36 + 16 - 2 \times 6 \times 4 \times \frac{1}{2} = 28$$
Donc $BC = \sqrt{28} = 2\sqrt{7} \approx 5{,}3$.
:::

:::demonstration
1. Avec la relation de Chasles, $@BC = @AC - @AB$.
2. On développe le carré de la norme :
$$BC^2 = AC^2 - 2\,@AB \cdot @AC + AB^2$$
3. On remplace $@AB \cdot @AC$ par $AB \times AC \times \cos(\widehat{BAC})$.
:::

:::question Que devient la formule si l'angle $\widehat{A}$ est droit ?
$\cos(90^\circ) = 0$ : il reste $a^2 = b^2 + c^2$. C'est le théorème de Pythagore.
:::`
      },
      {
        title: '2. Al-Kashi : calculer un angle',
        content: r`Quand on connaît les **trois côtés**, on isole le cosinus.

:::propriete
$$\cos(\widehat{A}) = \frac{b^2 + c^2 - a^2}{2bc}$$
On soustrait le carré du côté **opposé** à l'angle cherché.
:::

:::exemple
$AB = 5$, $AC = 6$ et $BC = 9$ :
$$\cos(\widehat{BAC}) = \frac{25 + 36 - 81}{2 \times 5 \times 6} = \frac{-20}{60} = -\frac{1}{3}$$
Donc $\widehat{BAC} \approx 109^\circ$.
:::

:::propriete Aigu, droit ou obtus ?
Comme $2bc > 0$, le cosinus a le signe de $b^2 + c^2 - a^2$ :
• $a^2 < b^2 + c^2$ : l'angle $\widehat{A}$ est aigu ;
• $a^2 = b^2 + c^2$ : il est droit ;
• $a^2 > b^2 + c^2$ : il est obtus.
:::

:::question Faut-il tester les trois angles pour trouver un angle obtus ?
Non. Le plus grand angle est en face du plus grand côté : on teste celui-là.
:::`
      },
      {
        title: '3. Le cercle de diamètre [AB]',
        content: r`Où sont les points $M$ d'où l'on voit $[AB]$ sous un angle droit ?

` + DIAMETRE + r`

:::propriete Transformer $@MA \cdot @MB$
Soit $I$ le milieu de $[AB]$. Pour tout point $M$ du plan :
$$@MA \cdot @MB = MI^2 - \frac{AB^2}{4}$$
:::

:::demonstration
1. Avec la relation de Chasles, $@MA = @MI + @IA$ et $@MB = @MI + @IB$.
2. $I$ est le milieu de $[AB]$, donc $@IB = -@IA$ et $IA = \dfrac{AB}{2}$.
3. Le produit devient $(@MI + @IA) \cdot (@MI - @IA) = MI^2 - IA^2$. Et $IA^2 = \dfrac{AB^2}{4}$.
:::

:::theoreme
L'ensemble des points $M$ tels que $@MA \cdot @MB = 0$ est le **cercle de diamètre $[AB]$**.
:::

:::demonstration
1. D'après la propriété, $@MA \cdot @MB = 0 \iff MI^2 = \dfrac{AB^2}{4}$.
2. Une longueur est positive, donc cela équivaut à $MI = \dfrac{AB}{2}$ : c'est le cercle de centre $I$ et de rayon $\dfrac{AB}{2}$.
:::

Pour $M$ distinct de $A$ et $B$, $M$ est sur ce cercle si et seulement si $AMB$ est rectangle en $M$.

:::exemple Une autre valeur que zéro
$AB = 10$. Quels sont les points $M$ tels que $@MA \cdot @MB = 11$ ? On écrit $MI^2 - 25 = 11$, donc $MI^2 = 36$ : c'est le cercle de centre $I$ et de rayon $6$.

Pour $MI^2 = 0$, on trouve le seul point $I$ ; si $MI^2$ devait être négatif, l'ensemble est vide.
:::

:::question Si $M$ est à l'intérieur du cercle, hors de $[AB]$, l'angle $\widehat{AMB}$ est-il aigu ?
Non. $MI < \dfrac{AB}{2}$, donc $@MA \cdot @MB < 0$ : l'angle est obtus.
:::`
      },
      {
        title: '4. Vecteur normal à une droite',
        content: r`À partir d'ici, le repère est **orthonormé**.

:::definition
Un **vecteur normal** à une droite $d$ est un vecteur non nul orthogonal aux vecteurs directeurs de $d$.
:::

` + NORMAL + r`

$@u(2 ; -1)$ dirige $d$ et $@n(1 ; 2)$ est normal à $d$ : $@n \cdot @u = 1 \times 2 + 2 \times (-1) = 0$.

:::propriete
• La droite d'équation $ax + by + c = 0$ a pour vecteur normal $@n(a ; b)$.
• La droite passant par $A$ et de vecteur normal $@n(a ; b)$ a une équation de la forme $ax + by + c = 0$.
:::

:::demonstration
1. La droite d'équation $ax + by + c = 0$ est dirigée par $@u(-b ; a)$. Or $@n \cdot @u = -ab + ba = 0$.
2. $M(x ; y)$ est sur la droite passant par $A$ et de vecteur normal $@n$ si et seulement si $@AM \cdot @n = 0$.
3. On obtient $a(x - x_A) + b(y - y_A) = 0$. En développant, on pose $c = -ax_A - by_A$.
:::

:::exemple
Sur la figure, $A(2 ; 1)$ et $@n(1 ; 2)$ : $1(x - 2) + 2(y - 1) = 0$, soit $x + 2y - 4 = 0$.
:::

:::propriete Droites perpendiculaires
Deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux.
:::

:::exemple
$5x - 2y + 1 = 0$ et $4x + 10y - 3 = 0$ : $5 \times 4 + (-2) \times 10 = 0$. Ces droites sont perpendiculaires.
:::

Une perpendiculaire à la droite $ax + by + c = 0$ a donc pour vecteur normal $(-b ; a)$.

:::question $@v(4 ; 3)$ est-il normal à la droite d'équation $3x - 4y + 7 = 0$ ?
Non : il la **dirige**. Un vecteur normal est $@n(3 ; -4)$, ou $(-6 ; 8)$, qui lui est colinéaire.
:::`
      },
      {
        title: '5. Projeté orthogonal et distance à une droite',
        content: r`Le **projeté orthogonal** de $A$ sur $d$ est le point $H$ de $d$ tel que $(AH) \perp d$. Si $A$ est sur $d$, alors $H = A$.

` + PROJETE + r`

:::propriete Le plus court chemin
$H$ est le point de $d$ le plus proche de $A$. La longueur $AH$ est la **distance du point $A$ à la droite $d$**.
:::

:::demonstration
Si $A$ n'est pas sur $d$, pour tout autre point $M$ de $d$, le triangle $AHM$ est rectangle en $H$ : $AM^2 = AH^2 + HM^2 > AH^2$.
:::

$H$ vérifie **deux** conditions : $H$ est sur $d$, et $@AH$ est colinéaire au vecteur normal $@n$.

:::exemple Sur la figure, $d : 2x + y - 2 = 0$ et $A(5 ; 2)$
• $H(1 ; 0)$ est sur $d$ : $2 \times 1 + 0 - 2 = 0$.
• $@AH(-4 ; -2)$ est égal à $-2\,@n$, avec $@n(2 ; 1)$ normal à $d$.
La distance de $A$ à $d$ est $AH = \sqrt{16 + 4} = 2\sqrt{5}$.
:::

Pour calculer $H$, on écrit $@AH = t\,@n$ (voir la méthode), ou on cherche l'intersection de $d$ et de sa perpendiculaire passant par $A$.`
      },
      {
        title: '6. Équation d\'un cercle',
        content: r`:::propriete
Le cercle de centre $\Omega(a ; b)$ et de rayon $R > 0$ a pour équation :
$$(x - a)^2 + (y - b)^2 = R^2$$
En effet, $M(x ; y)$ est sur le cercle si et seulement si $\Omega M^2 = R^2$.
:::

` + CERCLE + r`

:::exemple
Ce cercle a pour équation $(x - 2)^2 + (y - 1)^2 = 25$. Il passe par $A(5 ; 5)$, car $3^2 + 4^2 = 25$.
:::

:::question Quelle est l'abscisse du centre quand on lit $(x + 3)^2$ ?
$-3$, car $x + 3 = x - (-3)$.
:::

:::methode Reconnaître un cercle
Dans $x^2 + y^2 + px + qy + s = 0$, on complète les deux carrés pour obtenir $(x - a)^2 + (y - b)^2 = K$.
:::

| Valeur de $K$ | Ensemble des points |
|---|---|
| $K > 0$ | cercle de centre $\Omega(a ; b)$, de rayon $\sqrt{K}$ |
| $K = 0$ | le seul point $\Omega$ |
| $K < 0$ | ensemble vide |

:::exemple
$x^2 + y^2 + 2x - 8y + 8 = 0$ s'écrit $(x + 1)^2 + (y - 4)^2 = 1 + 16 - 8 = 9$ : cercle de centre $\Omega(-1 ; 4)$ et de rayon $3$.
:::

:::definition Tangente à un cercle
La **tangente** au cercle en $A$ est la droite passant par $A$ et perpendiculaire au rayon $[\Omega A]$. Le vecteur $@OA$ lui est **normal**.
:::

:::exemple
Sur la figure, $@OA(3 ; 4)$. La tangente en $A$ a pour équation $3(x - 5) + 4(y - 5) = 0$, soit $3x + 4y - 35 = 0$.
:::

:::remarque Droite et cercle
Une droite à la distance $h < R$ du centre coupe le cercle en deux points. D'après le théorème de Pythagore, la moitié de cette **corde** mesure $\sqrt{R^2 - h^2}$.
:::`
      },
      {
        title: '7. Choisir un repère',
        content: r`Pour une figure sans coordonnées, on **choisit** un repère orthonormé : l'origine en un point utile, les axes le long d'un angle droit.

:::exemple Un ensemble de points
$A$ et $B$ sont deux points tels que $AB = 6$. Où sont les points $M$ tels que $MA^2 - MB^2 = 12$ ?
1. Origine en $A$, axe des abscisses sur $(AB)$ : $A(0 ; 0)$ et $B(6 ; 0)$.
2. Pour $M(x ; y)$, on a $MA^2 = x^2 + y^2$ et $MB^2 = (x - 6)^2 + y^2$.
3. La différence vaut $12x - 36$. Elle vaut $12$ pour $x = 4$.

C'est la perpendiculaire à $(AB)$ passant par le point de $[AB]$ situé à $4$ de $A$.
:::

:::remarque Aire d'un triangle
La hauteur issue de $C$ mesure $AC \times \sin(\widehat{A})$. L'aire de $ABC$ vaut donc $\dfrac{1}{2} \times AB \times AC \times \sin(\widehat{A})$.
:::

:::remarque Pour aller plus loin : théorème de la médiane
Si $I$ est le milieu de $[BC]$, alors $AB^2 + AC^2 = 2AI^2 + \dfrac{BC^2}{2}$. On développe les carrés de $@AI + @IB$ et de $@AI - @IB$ : les doubles produits s'annulent.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une longueur avec Al-Kashi',
        example: r`Dans un triangle $ABC$, $AB = 6$, $AC = 9$ et $\widehat{BAC} = 120^\circ$. Calculer $BC$.`,
        steps: [
          r`**Placer l'angle.** Il est entre les côtés connus, en face de $[BC]$.`,
          r`**Écrire la formule.** $BC^2 = AB^2 + AC^2 - 2 \times AB \times AC \times \cos(\widehat{BAC})$`,
          r`**Remplacer.** $\cos(120^\circ) = -\dfrac{1}{2}$, donc $BC^2 = 36 + 81 - 108 \times \left(-\dfrac{1}{2}\right) = 117 + 54 = 171$.`,
          r`**Conclure.** $BC = \sqrt{171} = 3\sqrt{19} \approx 13{,}1$. L'angle est obtus : $BC^2$ dépasse bien $AB^2 + AC^2$.`
        ]
      },
      {
        title: 'Méthode : Calculer un angle avec Al-Kashi',
        example: r`Dans un triangle $ABC$, $AB = 8$, $AC = 9$ et $BC = 11$. Calculer l'angle $\widehat{BAC}$, au degré près.`,
        steps: [
          r`**Repérer le côté opposé.** L'angle $\widehat{BAC}$ est en face de $[BC]$ : c'est $BC^2$ que l'on soustrait.`,
          r`**Isoler le cosinus.** $\cos(\widehat{BAC}) = \dfrac{64 + 81 - 121}{144} = \dfrac{24}{144} = \dfrac{1}{6}$.`,
          r`**Conclure.** La touche $\cos^{-1}$, en mode degrés, donne $\widehat{BAC} \approx 80^\circ$.`
        ]
      },
      {
        title: 'Méthode : Trouver l\'équation d\'une droite connaissant un point et un vecteur normal',
        example: r`Déterminer une équation cartésienne de la droite $d$ passant par $A(2 ; -3)$ et de vecteur normal $@n(4 ; -1)$.`,
        steps: [
          r`**Traduire.** $M(x ; y)$ est sur $d$ si et seulement si $@AM \cdot @n = 0$.`,
          r`**Écrire le produit scalaire.** $@AM(x - 2 ; y + 3)$, donc $4(x - 2) - 1(y + 3) = 0$.`,
          r`**Développer.** $d : 4x - y - 11 = 0$.`,
          r`**Contrôler avec le point.** $4 \times 2 - (-3) - 11 = 0$.`
        ]
      },
      {
        title: 'Méthode : Déterminer le projeté orthogonal d\'un point sur une droite',
        example: r`Soit $A(5 ; -4)$ et $d : 3x - y + 1 = 0$. Déterminer le projeté orthogonal $H$ de $A$ sur $d$, puis la distance de $A$ à $d$.`,
        steps: [
          r`**Suivre le vecteur normal.** $@n(3 ; -1)$ est normal à $d$, donc $@AH = t\,@n$ et $H(5 + 3t ; -4 - t)$.`,
          r`**Écrire que $H$ est sur $d$.** $3(5 + 3t) - (-4 - t) + 1 = 0$, soit $10t + 20 = 0$ et $t = -2$.`,
          r`**Remplacer $t$.** $H(-1 ; -2)$. Contrôle : $3 \times (-1) - (-2) + 1 = 0$.`,
          r`**Calculer la distance.** $@AH(-6 ; 2)$, donc $AH = \sqrt{36 + 4} = 2\sqrt{10}$.`
        ]
      },
      {
        title: 'Méthode : Déterminer le centre et le rayon d\'un cercle',
        example: r`Montrer que $x^2 + y^2 - 10x + 4y + 13 = 0$ est l'équation d'un cercle. Donner son centre et son rayon.`,
        steps: [
          r`**Compléter le carré en $x$.** $x^2 - 10x = (x - 5)^2 - 25$.`,
          r`**Compléter le carré en $y$.** $y^2 + 4y = (y + 2)^2 - 4$.`,
          r`**Regrouper les nombres à droite.** $(x - 5)^2 + (y + 2)^2 = 25 + 4 - 13 = 16$.`,
          r`**Conclure.** $16 > 0$ : c'est le cercle de centre $\Omega(5 ; -2)$ et de rayon $\sqrt{16} = 4$.`
        ]
      },
      {
        title: 'Méthode : Déterminer une équation du cercle de diamètre $[AB]$',
        example: r`Soit $A(-3 ; 1)$ et $B(5 ; 7)$. Déterminer une équation du cercle de diamètre $[AB]$.`,
        steps: [
          r`**Trouver le centre.** C'est le milieu de $[AB]$ : $\Omega(1 ; 4)$.`,
          r`**Trouver le carré du rayon.** $AB^2 = 8^2 + 6^2 = 100$, donc $R^2 = \dfrac{AB^2}{4} = 25$.`,
          r`**Conclure.** $(x - 1)^2 + (y - 4)^2 = 25$.`,
          r`**Contrôler.** $@MA \cdot @MB = 0$, une fois développé, donne la même équation.`
        ]
      }
    ],
    traps: [
      r`Pour $ax + by + c = 0$, le vecteur $(a ; b)$ est **normal** et $(-b ; a)$ est **directeur**.`,
      r`Le membre de droite est le **carré** du rayon : avec $R^2 = 49$, le rayon est $7$.`,
      r`Dans $52 - 48 \times 0{,}5$, la multiplication passe d'abord : $52 - 24 = 28$.`,
      r`$x^2 + y^2 + \ldots = 0$ n'est pas toujours un cercle : $x^2 + y^2 + 6x + 12 = 0$ s'écrit $(x + 3)^2 + y^2 = -3$, impossible.`
    ],
    recap: [
      r`**Al-Kashi** : $a^2 = b^2 + c^2 - 2bc\cos(\widehat{A})$, avec $\widehat{A}$ en face de $a$.`,
      r`$@MA \cdot @MB = 0$ : **cercle de diamètre** $[AB]$.`,
      r`$ax + by + c = 0$ : vecteur **normal** $(a ; b)$, vecteur directeur $(-b ; a)$.`,
      r`**Projeté** $H$ de $A$ sur $d$ : $H \in d$ et $@AH = t\,@n$. La distance de $A$ à $d$ est $AH$.`,
      r`**Cercle** de centre $\Omega(a ; b)$ et de rayon $R$ : $(x - a)^2 + (y - b)^2 = R^2$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
