/**
 * Agrégation, chapitre 09 : géométrie affine, convexité, angles, coniques et quadriques.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-09';

  // Figures : enveloppe convexe d'un nuage de points ; ellipse (a = 5, b = 3) avec un foyer et sa directrice
  const FIG_HULL = `<svg viewBox="0 0 260 150" width="260" role="img" aria-label="Enveloppe convexe d'un nuage de neuf points : un pentagone dont les cinq sommets sont les points extrémaux" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="30,95 75,20 190,15 235,85 120,135" fill="currentColor" fill-opacity="0.08"/><g fill="currentColor" stroke="none"><circle cx="30" cy="95" r="4"/><circle cx="75" cy="20" r="4"/><circle cx="190" cy="15" r="4"/><circle cx="235" cy="85" r="4"/><circle cx="120" cy="135" r="4"/></g><g><circle cx="95" cy="70" r="3"/><circle cx="140" cy="50" r="3"/><circle cx="170" cy="85" r="3"/><circle cx="115" cy="105" r="3"/></g></svg>`;
  const FIG_ELLIPSE = `<svg viewBox="-125 -80 290 160" width="290" role="img" aria-label="Ellipse, foyer F, directrice D et point M : la distance de M à F est égale à e fois la distance de M à D" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="0" cy="0" rx="100" ry="60"/><line x1="-115" y1="0" x2="150" y2="0" stroke-width="0.7"/><line x1="0" y1="-70" x2="0" y2="70" stroke-width="0.7"/><line x1="125" y1="-75" x2="125" y2="75"/><line x1="50" y1="-52" x2="80" y2="0"/><line x1="50" y1="-52" x2="125" y2="-52" stroke-dasharray="4 3"/><g fill="currentColor" stroke="none" font-size="13"><circle cx="80" cy="0" r="3"/><circle cx="-80" cy="0" r="3"/><circle cx="50" cy="-52" r="3"/><text x="74" y="16">F</text><text x="-88" y="16">F'</text><text x="38" y="-58">M</text><text x="131" y="-62">D</text><text x="4" y="14">O</text></g></svg>`;

  const COURSE = {
    title: 'AG-09 : Géométrie affine, convexité, angles, coniques et quadriques',
    domain: 'Algèbre et géométrie',
    scope: 'both',
    objectives: [
      r`Utiliser les barycentres et les applications affines pour ramener un problème à une figure simple.`,
      r`Démontrer et appliquer le théorème de Carathéodory ; étudier les points extrémaux d'un convexe compact (externe).`,
      r`Caractériser la cocyclicité par les angles, par la puissance d'un point ou par le birapport.`,
      r`Relier les définitions d'une conique et réduire son équation dans un repère orthonormé.`,
      r`Reconnaître une quadrique à partir de la signature de sa partie quadratique.`
    ],
    keyPoints: [
      {
        title: '1. Espaces affines et barycentres',
        content: r`Un **espace affine** $\mathcal{E}$ de direction $E$ est un ensemble non vide sur lequel le groupe $(E, +)$ agit librement et transitivement : pour $A, B \in \mathcal{E}$, il existe un unique vecteur $\overrightarrow{AB}$ tel que $B = A + \overrightarrow{AB}$. Un sous-espace affine est une partie $A + F$, avec $F$ sous-espace vectoriel de $E$. Deux sous-espaces de directions $F$ et $G$ telles que $F + G = E$ se rencontrent toujours.
**Barycentre.** Si $\sum_i \lambda_i \neq 0$, il existe un unique point $G$ tel que $\sum_i \lambda_i\overrightarrow{GA_i} = \vec 0$. Pour tout point $O$, $\big(\sum_i\lambda_i\big)\overrightarrow{OG} = \sum_i\lambda_i\overrightarrow{OA_i}$. Si $\sum_i\lambda_i = 0$, le vecteur $\sum_i\lambda_i\overrightarrow{OA_i}$ ne dépend pas de $O$, et il n'y a pas de barycentre.
• **Associativité** : on peut remplacer des points, dont la somme des poids est non nulle, par leur barycentre affecté de cette somme.
• Des points $A_0, \dots, A_k$ sont **affinement indépendants** si les vecteurs $\overrightarrow{A_0A_1}, \dots, \overrightarrow{A_0A_k}$ sont libres. En dimension $n$, $n + 1$ points affinement indépendants forment un repère affine. Tout point y a des **coordonnées barycentriques**, uniques si leur somme vaut $1$.
• Dans le plan, celles de $M$ dans $(A, B, C)$ sont proportionnelles aux aires algébriques des triangles $MBC$, $MCA$ et $MAB$. Trois points sont alignés si et seulement si le déterminant de leurs coordonnées barycentriques est nul.`
      },
      {
        title: '2. Applications affines',
        content: r`$f : \mathcal{E} \to \mathcal{E}'$ est **affine** s'il existe une application linéaire $\vec f$ telle que $f(A + \vec u) = f(A) + \vec f(\vec u)$. C'est équivalent à : $f$ conserve les barycentres. Une application affine est déterminée par l'image d'un repère affine.
• $f$ est bijective si et seulement si $\vec f$ l'est. Le **groupe affine** $GA(\mathcal{E})$ opère simplement transitivement sur les repères affines. Le stabilisateur d'un point est isomorphe à $GL(E)$, et les translations forment un sous-groupe distingué.
• Une bijection affine conserve alignement, parallélisme, rapports de mesures algébriques sur une droite, convexité et contact (tangence). Elle multiplie les volumes par $|\det \vec f|$. Elle ne conserve en général ni les distances, ni les angles, ni l'orthogonalité.
• **Point fixe** (dimension finie) : si $1$ n'est pas valeur propre de $\vec f$, alors $f$ a un unique point fixe. Plus généralement, l'ensemble des points fixes est vide ou est un sous-espace affine de direction $\ker(\vec f - \mathrm{id})$.
• Les homothéties de rapport non nul et les translations forment un groupe : ce sont les applications affines dont la partie linéaire est une homothétie non nulle. La composée de deux homothéties de rapports $k$ et $k'$ est une homothétie si $kk' \neq 1$, une translation si $kk' = 1$.`
      },
      {
        title: '3. Convexité',
        content: r`Une partie $C$ d'un espace affine réel est **convexe** si elle contient tout segment dont elle contient les extrémités. Toute intersection de convexes est convexe ; les images directe et réciproque d'un convexe par une application **affine** le sont aussi. L'intérieur et l'adhérence d'un convexe sont convexes. Les convexes de $\mathbb{R}$ sont les intervalles.
**Enveloppe convexe.** $\operatorname{conv}(A)$, plus petit convexe contenant $A$, est l'ensemble des barycentres à coefficients positifs de familles finies de points de $A$.
**Théorème de Carathéodory.** En dimension $n$, tout point de $\operatorname{conv}(A)$ est barycentre à coefficients positifs d'**au plus $n + 1$ points** de $A$. Conséquence : l'enveloppe convexe d'un compact est compacte. L'enveloppe convexe d'un fermé n'est pas toujours fermée.

${FIG_HULL}

**Exemples.** L'enveloppe convexe de trois points non alignés est le triangle plein. $\mathcal{S}_n^{+}(\mathbb{R})$ est un cône convexe fermé. Si $P \in \mathbb{C}[X]$ n'est pas constant, les racines de $P'$ appartiennent à l'enveloppe convexe des racines de $P$ (Gauss-Lucas).
**Lien avec les fonctions.** $f : C \to \mathbb{R}$ est convexe si et seulement si son épigraphe $\{(x, y) : x \in C,\ y \geq f(x)\}$ est convexe.`
      },
      {
        title: '4. Projection, séparation et points extrémaux',
        scope: 'externe',
        content: r`**Projection.** Soit $C$ un convexe fermé non vide de $\mathbb{R}^n$ euclidien. Tout $x$ a un unique projeté $p(x)$, point de $C$ le plus proche de $x$, caractérisé par $p(x) \in C$ et $\langle x - p(x), y - p(x) \rangle \leq 0$ pour tout $y \in C$. L'application $p$ est $1$-lipschitzienne.
**Séparation.** Si $x \notin C$, il existe un vecteur $u$ tel que $\langle u, x \rangle > \sup_{y \in C}\langle u, y \rangle$. Un convexe fermé est donc l'intersection des demi-espaces fermés qui le contiennent. En un point de la frontière d'un convexe fermé passe au moins un hyperplan d'appui.
**Points extrémaux.** $e \in C$ est extrémal si l'égalité $e = \frac{1}{2}(y + z)$ avec $y, z \in C$ impose $y = z = e$.
**Théorème (Minkowski, Krein-Milman en dimension finie).** Tout convexe **compact** de $\mathbb{R}^n$ est l'enveloppe convexe de ses points extrémaux. Une fonction convexe continue y atteint donc son maximum en un point extrémal.
**Exemples.** Les points extrémaux de la boule unité euclidienne sont tous ceux de la sphère ; ceux d'un polygone sont ses sommets. Dans $\mathcal{L}(E)$, avec $E$ euclidien, ceux de la boule unité pour la norme subordonnée sont les éléments de $O(E)$. Ceux de l'ensemble des matrices bistochastiques sont les matrices de permutation (Birkhoff).
**Théorème de Helly.** Si des convexes $C_1, \dots, C_m$ de $\mathbb{R}^n$, avec $m \geq n + 1$, sont tels que $n + 1$ quelconques d'entre eux ont un point commun, alors ils ont tous un point commun.`
      },
      {
        title: '5. Angles, cocyclicité, puissance d\'un point',
        content: r`Dans un plan euclidien orienté, on distingue l'angle de **vecteurs** $(\vec u, \vec v)$, défini modulo $2\pi$, et l'angle de **droites** $(D, D')$, défini modulo $\pi$.
**Angle inscrit.** Si $A$, $B$, $M$ sont trois points distincts d'un cercle de centre $O$, alors $(\overrightarrow{OA}, \overrightarrow{OB}) \equiv 2(\overrightarrow{MA}, \overrightarrow{MB}) \pmod{2\pi}$.
**Cocyclicité.** Quatre points distincts $A, B, C, D$ sont cocycliques ou alignés si et seulement si $(CA, CB) \equiv (DA, DB) \pmod \pi$ (angles de droites).
**Puissance.** Si une droite passant par $M$ coupe un cercle de centre $O$ et de rayon $R$ en $A$ et $B$, alors $\overline{MA} \cdot \overline{MB} = OM^2 - R^2$. Réciproquement, si deux droites distinctes sécantes en $M$ portent des points $A, B$ et $C, D$, tous distincts de $M$, avec $A \neq B$, $C \neq D$ et $\overline{MA} \cdot \overline{MB} = \overline{MC} \cdot \overline{MD}$, alors ces quatre points sont cocycliques.
L'ensemble des points ayant même puissance par rapport à deux cercles non concentriques est une droite, l'**axe radical**, perpendiculaire à la droite des centres. Deux cercles sont orthogonaux si et seulement si $OO'^2 = R^2 + R'^2$.`
      },
      {
        title: '6. Nombres complexes et triangle',
        content: r`• Similitudes directes : $z \mapsto az + b$ ; indirectes : $z \mapsto a\bar z + b$ ($a \neq 0$, rapport $|a|$). Une application $\mathbb{R}$-linéaire du plan s'écrit $z \mapsto \alpha z + \beta\bar z$, de déterminant $|\alpha|^2 - |\beta|^2$.
• $A, B, C$ sont alignés si et seulement si $\frac{c - a}{b - a} \in \mathbb{R}$. L'aire algébrique du triangle $ABC$ est $\frac{1}{2}\operatorname{Im}\big(\overline{(b - a)}(c - a)\big)$.
• $ABC$ est équilatéral direct si et seulement si $a + jb + j^2c = 0$, avec $j = e^{2i\pi/3}$ (les trois points étant distincts).
• **Birapport** : $[a, b, c, d] = \dfrac{c - a}{c - b} : \dfrac{d - a}{d - b}$. Il est réel si et seulement si les quatre points distincts sont cocycliques ou alignés.
**Triangle.** Avec les notations usuelles, $a^2 = b^2 + c^2 - 2bc\cos\widehat A$, $\frac{a}{\sin \widehat A} = 2R$, et l'aire vaut $\frac{1}{2}bc\sin\widehat A = \frac{abc}{4R} = \sqrt{s(s - a)(s - b)(s - c)}$, où $s$ est le demi-périmètre.
Coordonnées barycentriques : $(1, 1, 1)$ pour le centre de gravité, $(a, b, c)$ pour le centre du cercle inscrit, $(\sin 2\widehat A, \sin 2\widehat B, \sin 2\widehat C)$ pour celui du cercle circonscrit, $(\tan\widehat A, \tan\widehat B, \tan\widehat C)$ pour l'orthocentre d'un triangle non rectangle. Le centre de gravité est une notion affine ; les trois autres sont métriques.`
      },
      {
        title: '7. Coniques : définitions géométriques',
        content: r`**Foyer et directrice.** Soit $F$ un point, $D$ une droite ne passant pas par $F$ et $e > 0$. La conique de foyer $F$, de directrice $D$ et d'**excentricité** $e$ est $\{M : MF = e\,d(M, D)\}$.

${FIG_ELLIPSE}

| | Ellipse | Parabole | Hyperbole |
| --- | --- | --- | --- |
| Excentricité | $0 < e < 1$ | $e = 1$ | $e > 1$ |
| Équation réduite | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $a > b$ | $y^2 = 2px$ | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
| Foyers | $(\pm c, 0)$, $c^2 = a^2 - b^2$ | $\left(\frac{p}{2}, 0\right)$ | $(\pm c, 0)$, $c^2 = a^2 + b^2$ |
| Directrices | $x = \pm\frac{a^2}{c}$ | $x = -\frac{p}{2}$ | $x = \pm\frac{a^2}{c}$ |
| Définition bifocale | $MF + MF' = 2a$ | aucune | $\lvert MF - MF' \rvert = 2a$ |

Dans les deux cas à centre, $e = \frac{c}{a}$. Le **cercle** n'a pas de définition par foyer et directrice : c'est le cas limite $e = 0$.
**Équation polaire**, le pôle étant un foyer : $\rho = \dfrac{p}{1 + e\cos\theta}$, avec $p = e\,d(F, D)$. C'est la forme utile pour le mouvement des planètes.
**Tangentes.** La tangente en $M$ à une ellipse est la bissectrice extérieure de l'angle $\widehat{FMF'}$ ; à une hyperbole, la bissectrice intérieure. En $(x_0, y_0)$, elle s'obtient en dédoublant l'équation : $\frac{xx_0}{a^2} + \frac{yy_0}{b^2} = 1$.`
      },
      {
        title: r`8. Équation du second degré dans le plan`,
        content: r`Dans un repère orthonormé, soit $\Gamma$ d'équation $ax^2 + 2bxy + cy^2 + 2\alpha x + 2\beta y + f = 0$, avec $(a, b, c) \neq (0, 0, 0)$. On pose
$$A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}, \qquad \delta = \det A = ac - b^2, \qquad \Delta = \begin{vmatrix} a & b & \alpha \\ b & c & \beta \\ \alpha & \beta & f \end{vmatrix}.$$
Les nombres $\delta$, $\Delta$ et $a + c$ sont inchangés par un changement de repère orthonormé.
• **$\Delta \neq 0$ (conique propre).** $\delta > 0$ : ellipse si $(a + c)\Delta < 0$, ensemble vide si $(a + c)\Delta > 0$. $\delta < 0$ : hyperbole, équilatère ($e = \sqrt 2$) si et seulement si $a + c = 0$. $\delta = 0$ : parabole.
• **$\Delta = 0$ (cas dégénérés).** $\delta > 0$ : un point. $\delta < 0$ : deux droites sécantes. $\delta = 0$ : deux droites parallèles, une droite double ou l'ensemble vide.
Si $\delta \neq 0$, le centre annule les deux dérivées partielles, et l'équation réduite est $\lambda X^2 + \mu Y^2 = -\frac{\Delta}{\delta}$, où $\lambda$ et $\mu$ sont les valeurs propres de $A$.
**Classification affine** : toutes les ellipses sont images les unes des autres par des bijections affines ; de même pour les paraboles et pour les hyperboles. **Classification euclidienne** : deux coniques propres sont semblables si et seulement si elles ont la même excentricité.`
      },
      {
        title: r`9. Quadriques de l'espace`,
        content: r`On réduit la partie quadratique $q$ dans une base **orthonormée** (théorème spectral), puis on supprime les termes de degré $1$ par translation dans les directions où $q$ est non dégénérée.

| Partie quadratique | Équation réduite | Nom |
| --- | --- | --- |
| signature $(3, 0)$ | $\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1$ | ellipsoïde |
| signature $(2, 1)$ | $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1$ | hyperboloïde à une nappe |
| signature $(1, 2)$ | $\frac{x^2}{a^2} - \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1$ | hyperboloïde à deux nappes |
| signature $(2, 1)$ | $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 0$ | cône |
| rang $2$, $(2, 0)$ | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = z$ | paraboloïde elliptique |
| rang $2$, $(1, 1)$ | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = z$ | paraboloïde hyperbolique |

S'y ajoutent les cylindres (une variable absente de l'équation réduite) et les cas dégénérés. L'hyperboloïde à une nappe et le paraboloïde hyperbolique sont **doublement réglés** : par chaque point passent deux droites contenues dans la surface.
**Attention au second membre** : une même signature $(2, 1)$ donne un hyperboloïde à une nappe, un cône ou un hyperboloïde à deux nappes selon le signe de la constante.
La section d'une quadrique par un plan est une conique, éventuellement dégénérée, ou vide, ou le plan entier. Les sections planes d'un cône de révolution par un plan ne passant pas par le sommet donnent les trois genres de coniques propres.`
      }
    ],
    methods: [
      {
        title: 'Réduire complètement l\'équation d\'une conique',
        example: r`$5x^2 + 4xy + 8y^2 - 32x - 56y + 80 = 0$ dans un repère orthonormé.`,
        steps: [
          r`**1. Genre.** $A = \begin{pmatrix} 5 & 2 \\ 2 & 8 \end{pmatrix}$, $\delta = 36 > 0$ : genre ellipse. $\chi_A = X^2 - 13X + 36 = (X - 4)(X - 9)$.`,
          r`**2. Centre.** On annule les dérivées partielles : $10x + 4y = 32$ et $4x + 16y = 56$, d'où $\Omega = (2, 3)$.`,
          r`**3. Équation réduite.** La valeur du premier membre en $\Omega$ est $20 + 24 + 72 - 64 - 168 + 80 = -36$. Dans un repère orthonormé d'origine $\Omega$ porté par les vecteurs propres, l'équation devient $4X^2 + 9Y^2 = 36$, soit $\frac{X^2}{9} + \frac{Y^2}{4} = 1$ : ellipse avec $a = 3$ et $b = 2$.`,
          r`**4. Axes.** L'axe focal est dirigé par un vecteur propre associé à la **plus petite** valeur propre, $4$ : $x + 2y = 0$, soit $\vec I = \frac{1}{\sqrt 5}(2, -1)$.`,
          r`**5. Éléments métriques.** $c = \sqrt{a^2 - b^2} = \sqrt 5$, $e = \frac{\sqrt 5}{3}$. Les foyers sont $\Omega \pm \sqrt 5\,\vec I$, c'est-à-dire $(4, 2)$ et $(0, 4)$.`
        ]
      },
      {
        title: 'Démontrer une cocyclicité de trois façons',
        example: r`$A(1 ; 0)$, $B(6 ; 0)$, $C(0 ; 2)$, $D(0 ; 3)$ dans un repère orthonormé.`,
        steps: [
          r`**Puissance d'un point.** Les droites $(AB)$ et $(CD)$ se coupent en $O$, avec $\overline{OA} \cdot \overline{OB} = 6 = \overline{OC} \cdot \overline{OD}$. Les quatre points sont donc cocycliques. C'est la méthode la plus rapide quand les droites sont visibles.`,
          r`**Birapport.** Avec les affixes $1$, $6$, $2i$, $3i$ : $\frac{c - a}{c - b} = \frac{-1 + 2i}{-6 + 2i} = \frac{1 - i}{4}$ et $\frac{d - a}{d - b} = \frac{-1 + 3i}{-6 + 3i} = \frac{1 - i}{3}$. Le quotient vaut $\frac{3}{4}$, réel. Les points ne sont pas alignés : ils sont cocycliques.`,
          r`**Équation du cercle.** On cherche $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$. Sur l'axe des abscisses, les racines sont $1$ et $6$ : $\alpha = -7$, $\gamma = 6$. Sur l'axe des ordonnées, $2$ et $3$ : $\beta = -5$, $\gamma = 6$. Les deux valeurs de $\gamma$ coïncident : le cercle existe, de centre $\left(\frac{7}{2} ; \frac{5}{2}\right)$.`,
          r`**À retenir.** Pour les angles, utiliser les angles de **droites** modulo $\pi$ : avec des angles géométriques, il faut distinguer les cas selon la position des points sur les arcs.`
        ]
      },
      {
        title: 'Ramener un problème affine à une figure simple',
        example: r`Trouver l'aire maximale d'un triangle inscrit dans l'ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.`,
        steps: [
          r`**1. Transformer.** L'affinité $\varphi : (x, y) \mapsto (ax, by)$ envoie le cercle unité sur l'ellipse. Elle induit une bijection entre triangles inscrits dans le cercle et triangles inscrits dans l'ellipse.`,
          r`**2. Suivre la quantité étudiée.** $\varphi$ multiplie toutes les aires par $|\det| = ab$. Il suffit donc de résoudre le problème pour le cercle.`,
          r`**3. Résoudre pour le cercle.** À corde $[AB]$ fixée, l'aire est maximale quand le troisième sommet est au milieu du grand arc : le triangle est isocèle. Un maximum existe par compacité, et il doit être isocèle en chaque sommet : c'est un triangle équilatéral, d'aire $\frac{3\sqrt 3}{4}$.`,
          r`**4. Revenir.** L'aire maximale est $\frac{3\sqrt 3}{4}ab$. Elle est atteinte pour une infinité de triangles : ceux dont le centre de gravité est le centre de l'ellipse.`,
          r`**5. Limite de la méthode.** Elle ne s'applique pas au **périmètre**, qui n'est pas une notion affine.`
        ]
      }
    ],
    developments: [
      {
        title: r`Théorème de Carathéodory, enveloppe convexe d'un compact et formules de quadrature`,
        lessons: agregLecons([181, 203], [124, 325, 432]),
        statement: r`Soit $A$ une partie non vide de $\mathbb{R}^n$, $n \geq 1$.
1. Tout point de $\operatorname{conv}(A)$ est barycentre à coefficients positifs d'au plus $n + 1$ points de $A$.
2. Si $A$ est compacte, $\operatorname{conv}(A)$ est compacte. En revanche, l'enveloppe convexe d'un fermé peut ne pas être fermée.
3. Soit $f_1, \dots, f_n$ des fonctions continues de $[0 ; 1]$ dans $\mathbb{R}$. Il existe des points $x_0, \dots, x_n$ de $[0 ; 1]$ et des réels positifs $w_0, \dots, w_n$ de somme $1$ tels que
$$\int_0^1 f_i(t)\,\mathrm{d}t = \sum_{j=0}^n w_jf_i(x_j) \qquad \text{pour tout } i \in \{1, \dots, n\}.$$`,
        proof: r`Rappelons que $\operatorname{conv}(A)$ est l'ensemble des $\sum_{i=1}^m t_ia_i$ avec $m \geq 1$, $a_i \in A$, $t_i \geq 0$ et $\sum_i t_i = 1$.

**1.** Soit $x \in \operatorname{conv}(A)$. Parmi toutes les écritures $x = \sum_{i=1}^m t_ia_i$ de ce type, choisissons-en une où $m$ est **minimal**. Alors $t_i > 0$ pour tout $i$. Supposons $m \geq n + 2$. Les $m - 1 \geq n + 1$ vecteurs $a_2 - a_1, \dots, a_m - a_1$ de $\mathbb{R}^n$ sont liés : il existe $\mu_2, \dots, \mu_m$ non tous nuls tels que $\sum_{i=2}^m\mu_i(a_i - a_1) = 0$. En posant $\mu_1 = -\sum_{i=2}^m\mu_i$, on obtient
$$\sum_{i=1}^m\mu_ia_i = 0, \qquad \sum_{i=1}^m\mu_i = 0, \qquad (\mu_i) \neq 0.$$
La somme des $\mu_i$ étant nulle sans qu'ils le soient tous, l'un au moins est strictement positif. Posons $\tau = \min\left\{\frac{t_i}{\mu_i} : \mu_i > 0\right\} > 0$, atteint en un indice $k$. Alors
$$x = \sum_{i=1}^m t_ia_i - \tau\sum_{i=1}^m\mu_ia_i = \sum_{i=1}^m(t_i - \tau\mu_i)a_i.$$
Les coefficients $t_i - \tau\mu_i$ ont pour somme $1$. Ils sont positifs ou nuls : c'est clair si $\mu_i \leq 0$, et cela résulte du choix de $\tau$ si $\mu_i > 0$. Enfin celui d'indice $k$ est nul. On a écrit $x$ avec $m - 1$ points, ce qui contredit la minimalité de $m$. Donc $m \leq n + 1$.

**2.** Soit $\Sigma = \{(t_0, \dots, t_n) \in \mathbb{R}_+^{n+1} : \sum t_i = 1\}$, compact (fermé et borné). L'application
$$\Psi : \Sigma \times A^{n+1} \to \mathbb{R}^n, \quad (t, a_0, \dots, a_n) \mapsto \sum_{i=0}^n t_ia_i$$
est continue. D'après 1, quitte à compléter une écriture trop courte par des coefficients nuls, son image est exactement $\operatorname{conv}(A)$. Si $A$ est compacte, $\Sigma \times A^{n+1}$ l'est aussi, donc $\operatorname{conv}(A)$ est compacte.

*Cas d'un fermé.* Soit, dans $\mathbb{R}^2$, $A = (\mathbb{R} \times \{0\}) \cup \{(0, 1)\}$, qui est fermé. Les points de $\operatorname{conv}(A)$ sont les $\big((1 - t)x, t\big)$ avec $x \in \mathbb{R}$ et $t \in [0 ; 1]$, donc $\operatorname{conv}(A) = (\mathbb{R} \times [0 ; 1[) \cup \{(0, 1)\}$. Le point $(1, 1)$ est adhérent à cet ensemble sans lui appartenir.

**3.** Posons $\gamma = (f_1, \dots, f_n) : [0 ; 1] \to \mathbb{R}^n$, continue, et $A = \gamma([0 ; 1])$, compact. Pour $N \geq 1$, la somme de Riemann
$$S_N = \frac{1}{N}\sum_{k=1}^N\gamma\left(\frac{k}{N}\right)$$
est un isobarycentre de points de $A$ : elle appartient à $\operatorname{conv}(A)$. Or $S_N \to \int_0^1\gamma(t)\,\mathrm{d}t$ (intégrale calculée composante par composante), et $\operatorname{conv}(A)$ est fermée d'après 2. Donc $\int_0^1\gamma \in \operatorname{conv}(A)$. D'après 1, il existe $x_0, \dots, x_n \in [0 ; 1]$ et $w \in \Sigma$ tels que $\int_0^1\gamma(t)\,\mathrm{d}t = \sum_{j=0}^nw_j\gamma(x_j)$, ce qui est l'énoncé annoncé. $\blacksquare$`,
        tips: [
          r`L'entier $n + 1$ est optimal : l'isobarycentre de $n + 1$ points affinement indépendants ne s'écrit pas avec moins de points.`,
          r`Avec $f_i(t) = t^i$, le point 3 donne une formule de quadrature à $n + 1$ nœuds et à poids positifs, exacte sur $\mathbb{R}_n[X]$.`,
          r`Faire un dessin dans le plan pour la réduction de $m = 4$ à $m = 3$ points : on déplace les poids jusqu'à ce que l'un d'eux s'annule.`
        ]
      },
      {
        title: r`Un convexe compact est l'enveloppe convexe de ses points extrémaux`,
        scope: 'externe',
        lessons: agregLecons([181, 219, 253], []),
        statement: r`Soit $K$ un convexe compact non vide de $\mathbb{R}^n$ et $\operatorname{Ext}(K)$ l'ensemble de ses points extrémaux.
1. $K = \operatorname{conv}(\operatorname{Ext}(K))$ ; en particulier $\operatorname{Ext}(K) \neq \varnothing$.
2. Toute fonction $f : K \to \mathbb{R}$ convexe et continue atteint son maximum sur $K$ en un point extrémal.`,
        proof: r`On munit $\mathbb{R}^n$ de sa structure euclidienne.

**Lemme (hyperplan d'appui).** Soit $x$ un point de la frontière de $K$. Il existe $u \neq 0$ tel que $\langle u, y \rangle \leq \langle u, x \rangle$ pour tout $y \in K$.
*Preuve.* Comme $K$ est fermé, $x \in K$, et il existe une suite $(x_k)$ de points n'appartenant pas à $K$ qui converge vers $x$. Soit $p_k$ le projeté de $x_k$ sur le convexe fermé $K$. On a $\|x_k - p_k\| \leq \|x_k - x\| \to 0$, donc $p_k \to x$. Posons $u_k = \frac{x_k - p_k}{\|x_k - p_k\|}$. La caractérisation du projeté donne $\langle u_k, y - p_k \rangle \leq 0$ pour tout $y \in K$. La sphère unité est compacte : une suite extraite de $(u_k)$ converge vers un vecteur unitaire $u$. À la limite, $\langle u, y - x \rangle \leq 0$ pour tout $y \in K$. $\square$

**1.** Raisonnons par récurrence sur la dimension $d$ du sous-espace affine $\mathcal{V}$ engendré par $K$. Si $d = 0$, $K$ est réduit à un point, qui est extrémal.

Soit $d \geq 1$ ; supposons le résultat acquis pour les dimensions strictement inférieures. On identifie $\mathcal{V}$ à $\mathbb{R}^d$ (les notions en jeu ne dépendent que de $\mathcal{V}$). Soit $x \in K$.

*Premier cas : $x$ est sur la frontière de $K$ dans $\mathcal{V}$.* Le lemme donne $u \neq 0$ (dans la direction de $\mathcal{V}$) tel que $K$ soit contenu dans $\{y : \langle u, y \rangle \leq \langle u, x \rangle\}$. Soit $H = \{y \in \mathcal{V} : \langle u, y \rangle = \langle u, x \rangle\}$ et $K' = K \cap H$. C'est un convexe compact contenant $x$, et il engendre un sous-espace affine de dimension au plus $d - 1$. Par hypothèse de récurrence, $x \in \operatorname{conv}(\operatorname{Ext}(K'))$.
Montrons que $\operatorname{Ext}(K') \subset \operatorname{Ext}(K)$. Soit $e \in \operatorname{Ext}(K')$ et $y, z \in K$ tels que $e = \frac{1}{2}(y + z)$. Les nombres $\langle u, y \rangle$ et $\langle u, z \rangle$ sont au plus égaux à $\langle u, x \rangle$, et leur moyenne est $\langle u, e \rangle = \langle u, x \rangle$ : ils lui sont tous deux égaux. Donc $y, z \in K'$ et, $e$ étant extrémal dans $K'$, $y = z = e$. Ainsi $x \in \operatorname{conv}(\operatorname{Ext}(K))$.

*Second cas : $x$ est intérieur à $K$ dans $\mathcal{V}$.* Soit $D$ une droite de $\mathcal{V}$ passant par $x$. L'ensemble $K \cap D$ est un convexe compact d'une droite : c'est un segment $[y ; z]$ contenant $x$. Ses extrémités sont sur la frontière de $K$ dans $\mathcal{V}$, sinon on pourrait prolonger le segment. D'après le premier cas, $y$ et $z$ appartiennent à $\operatorname{conv}(\operatorname{Ext}(K))$, qui est convexe : $x$ aussi.

Donc $K \subset \operatorname{conv}(\operatorname{Ext}(K))$. L'inclusion inverse vient de la convexité de $K$.

**2.** Par compacité, $f$ atteint son maximum $M$ en un point $x_0 \in K$. D'après 1, $x_0 = \sum_{i=1}^mt_ie_i$, avec $e_i \in \operatorname{Ext}(K)$, $t_i > 0$ et $\sum t_i = 1$. Par l'inégalité de Jensen,
$$M = f(x_0) \leq \sum_{i=1}^mt_if(e_i) \leq \sum_{i=1}^mt_iM = M.$$
Les inégalités sont des égalités : $\sum_i t_i(M - f(e_i)) = 0$, somme de termes positifs ou nuls, donc $f(e_i) = M$ pour tout $i$. $\blacksquare$`,
        tips: [
          r`Exemple à avoir en tête : sur un polygone, il suffit de comparer les valeurs d'une fonction convexe aux sommets. C'est le principe de la programmation linéaire.`,
          r`La compacité est indispensable : un demi-plan fermé n'a aucun point extrémal.`,
          r`Le jury peut demander si $\operatorname{Ext}(K)$ est fermé : oui en dimension $2$, non en général à partir de la dimension $3$.`
        ]
      },
      {
        title: 'Coniques propres : du foyer à l\'équation, et de l\'équation au foyer',
        lessons: agregLecons([171, 191], [127, 321, 323]),
        statement: r`Le plan est affine euclidien.
1. Soit $F$ un point, $D$ une droite ne passant pas par $F$, $d = d(F, D)$, $e > 0$ et $\Gamma = \{M : MF = e\,d(M, D)\}$. Il existe un repère orthonormé où $\Gamma$ a pour équation
$$\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 1 \ (e < 1), \qquad Y^2 = 2dX \ (e = 1), \qquad \frac{X^2}{a^2} - \frac{Y^2}{b^2} = 1 \ (e > 1),$$
avec $a = \frac{ed}{|1 - e^2|}$ et $b = \frac{ed}{\sqrt{|1 - e^2|}}$.
2. Réciproquement, soit $\Gamma$ une courbe non vide d'équation $ax^2 + 2bxy + cy^2 + 2\alpha x + 2\beta y + f = 0$ dans un repère orthonormé, avec $(a, b, c) \neq (0, 0, 0)$ et $\Delta = \begin{vmatrix} a & b & \alpha \\ b & c & \beta \\ \alpha & \beta & f \end{vmatrix} \neq 0$. Alors $\Gamma$ est un cercle, ou bien une conique définie par un foyer, une directrice et une excentricité.`,
        proof: r`**1.** Choisissons un repère orthonormé d'origine $F$, dont l'axe des abscisses est perpendiculaire à $D$, orienté de sorte que $D$ ait pour équation $x = -d$. Les deux membres étant positifs, $M(x, y) \in \Gamma$ équivaut à $MF^2 = e^2d(M, D)^2$, soit $x^2 + y^2 = e^2(x + d)^2$, ou encore
$$(1 - e^2)x^2 - 2e^2dx + y^2 = e^2d^2. \qquad (*)$$

• Si $e = 1$, $(*)$ s'écrit $y^2 = 2dx + d^2 = 2d\left(x + \frac{d}{2}\right)$. On pose $X = x + \frac{d}{2}$, $Y = y$.
• Si $e \neq 1$, on met $(*)$ sous forme canonique. Avec $X = x - \frac{e^2d}{1 - e^2}$ et $Y = y$,
$$(1 - e^2)X^2 + Y^2 = e^2d^2 + \frac{e^4d^2}{1 - e^2} = \frac{e^2d^2}{1 - e^2}, \qquad \text{d'où} \qquad \frac{(1 - e^2)^2}{e^2d^2}X^2 + \frac{1 - e^2}{e^2d^2}Y^2 = 1.$$
Le coefficient de $X^2$ est $\frac{1}{a^2}$. Celui de $Y^2$ est $\frac{1}{b^2}$ si $e < 1$, et $-\frac{1}{b^2}$ si $e > 1$.

**2.** *Invariance de $\Delta$.* Notons $\widetilde M$ la matrice symétrique de taille $3$ dont $\Delta$ est le déterminant : le premier membre de l'équation est $V^{\mathsf T}\widetilde MV$ avec $V = (x, y, 1)^{\mathsf T}$. Un changement de repère orthonormé s'écrit $V = PV'$ avec $P = \begin{pmatrix} O & T \\ 0 & 1 \end{pmatrix}$, $O$ orthogonale, et remplace $\widetilde M$ par $P^{\mathsf T}\widetilde MP$. Comme $\det P = \pm 1$, $\Delta$ est inchangé.

*Réduction.* D'après le théorème spectral, il existe une base orthonormée où la matrice $\begin{pmatrix} a & b \\ b & c \end{pmatrix}$ devient $\operatorname{diag}(\lambda, \mu)$, avec $(\lambda, \mu) \neq (0, 0)$. L'équation devient $\lambda x^2 + \mu y^2 + 2\alpha'x + 2\beta'y + f = 0$.

*Cas $\lambda\mu \neq 0$.* Une translation supprime les termes de degré $1$ : l'équation est $\lambda X^2 + \mu Y^2 = k$. Alors $\Delta = -\lambda\mu k$, donc $k \neq 0$. En divisant par $k$, on obtient $\lambda'X^2 + \mu'Y^2 = 1$. Comme $\Gamma$ n'est pas vide, $\lambda'$ et $\mu'$ ne sont pas tous deux négatifs.
– S'ils sont positifs et égaux, $\Gamma$ est un cercle.
– S'ils sont positifs et distincts, quitte à échanger les axes, $\Gamma$ a pour équation $\frac{X^2}{a_0^2} + \frac{Y^2}{b_0^2} = 1$ avec $a_0 > b_0 > 0$. Posons $c_0 = \sqrt{a_0^2 - b_0^2} > 0$, $e = \frac{c_0}{a_0} \in\ ]0 ; 1[$ et $d = \frac{b_0^2}{c_0}$. Alors $1 - e^2 = \frac{b_0^2}{a_0^2}$, donc $\frac{ed}{1 - e^2} = \frac{c_0}{a_0} \times \frac{b_0^2}{c_0} \times \frac{a_0^2}{b_0^2} = a_0$ et $\frac{e^2d^2}{1 - e^2} = \frac{b_0^4}{a_0^2} \times \frac{a_0^2}{b_0^2} = b_0^2$.
– S'ils sont de signes contraires, quitte à échanger les axes, $\Gamma$ a pour équation $\frac{X^2}{a_0^2} - \frac{Y^2}{b_0^2} = 1$. On pose $c_0 = \sqrt{a_0^2 + b_0^2}$, $e = \frac{c_0}{a_0} > 1$ et $d = \frac{b_0^2}{c_0}$. Cette fois $e^2 - 1 = \frac{b_0^2}{a_0^2}$, et le même calcul donne $\frac{ed}{e^2 - 1} = a_0$ et $\frac{e^2d^2}{e^2 - 1} = b_0^2$.
Dans ces deux derniers cas, la courbe associée par le point 1 au couple $(e, d)$ a la même équation réduite que $\Gamma$. Les coordonnées de son foyer et l'équation de sa directrice, lues dans le repère réduit de $\Gamma$, donnent donc un foyer et une directrice de $\Gamma$.

*Cas $\lambda\mu = 0$.* Quitte à échanger les axes, $\lambda \neq 0$ et $\mu = 0$. Une translation selon $x$ donne $\lambda X^2 + 2\beta'y + f' = 0$, et $\Delta = \begin{vmatrix} \lambda & 0 & 0 \\ 0 & 0 & \beta' \\ 0 & \beta' & f' \end{vmatrix} = -\lambda\beta'^2$. Donc $\beta' \neq 0$. En posant $Y = y + \frac{f'}{2\beta'}$, l'équation devient $X^2 = -\frac{2\beta'}{\lambda}Y$ : quitte à changer $Y$ en $-Y$, c'est $X^2 = 2dY$ avec $d = \left|\frac{\beta'}{\lambda}\right| > 0$, parabole du point 1. $\blacksquare$`,
        tips: [
          r`Dire à quel moment le caractère **orthonormé** du repère sert : l'excentricité et les foyers ne sont pas des notions affines.`,
          r`Traiter en illustration $xy = 1$ : $\lambda = \frac{1}{2}$, $\mu = -\frac{1}{2}$, donc $a_0 = b_0 = \sqrt 2$ et $e = \sqrt 2$.`,
          r`Pour gagner du temps, ne détailler que le cas de l'ellipse et indiquer ce qui change pour l'hyperbole.`
        ]
      },
      {
        title: 'Birapport, cocyclicité et inégalité de Ptolémée',
        lessons: agregLecons([191], [130, 324]),
        statement: r`Soit $A, B, C, D$ quatre points distincts du plan complexe, d'affixes $a, b, c, d$, et $[a, b, c, d] = \dfrac{c - a}{c - b} : \dfrac{d - a}{d - b}$.
1. Les points $A, B, C, D$ sont alignés ou cocycliques si et seulement si $[a, b, c, d] \in \mathbb{R}$.
2. $AC \cdot BD \leq AB \cdot CD + BC \cdot AD$. S'ils ne sont pas alignés, il y a égalité si et seulement si $A, B, C, D$ sont, dans cet ordre, sur un même cercle.
3. Application : soit $ABC$ un triangle équilatéral et $M$ un point du plan. Alors $MA \leq MB + MC$, avec égalité si et seulement si $M$ appartient à l'arc $BC$ du cercle circonscrit qui ne contient pas $A$ (extrémités comprises).`,
        proof: r`Une translation ne change ni les distances, ni le birapport, ni l'alignement, ni la cocyclicité : on suppose $d = 0$. Alors $a, b, c$ sont non nuls et distincts. On pose $a' = \frac{1}{a}$, $b' = \frac{1}{b}$, $c' = \frac{1}{c}$.

**Lemme.** Les points d'affixes $0, a, b, c$ sont alignés ou cocycliques si et seulement si les points d'affixes $a', b', c'$ sont alignés.
*Preuve.* Les droites et les cercles passant par $0$ sont exactement les ensembles d'équation
$$\alpha z\bar z + \bar\beta z + \beta\bar z = 0, \qquad \alpha \in \mathbb{R},\ \beta \in \mathbb{C}^*,$$
($\alpha = 0$ pour les droites ; pour $\alpha \neq 0$, c'est $\left|z + \frac{\beta}{\alpha}\right| = \left|\frac{\beta}{\alpha}\right|$). Pour $z \neq 0$ et $w = \frac{1}{z}$, on divise par $z\bar z$ : l'équation équivaut à $\alpha + \bar\beta\bar w + \beta w = 0$. C'est l'équation d'une droite, et toute droite du plan a une équation de cette forme avec $\beta \neq 0$. Les deux conditions du lemme s'écrivent donc avec les mêmes couples $(\alpha, \beta)$. $\square$

**1.** Les points $a', b', c'$, distincts, sont alignés si et seulement si $\frac{a' - c'}{b' - c'} \in \mathbb{R}$. Or
$$\frac{a' - c'}{b' - c'} = \frac{\frac{c - a}{ac}}{\frac{c - b}{bc}} = \frac{c - a}{c - b} \times \frac{b}{a} = \frac{c - a}{c - b} : \frac{0 - a}{0 - b} = [a, b, c, 0].$$
Le lemme conclut.

**2.** L'inégalité triangulaire donne $|a' - c'| \leq |a' - b'| + |b' - c'|$. Or $|a' - b'| = \frac{|a - b|}{|a||b|}$, et de même pour les autres. En multipliant par $|a||b||c| > 0$,
$$|a - c|\,|b| \leq |a - b|\,|c| + |b - c|\,|a|,$$
c'est-à-dire $AC \cdot BD \leq AB \cdot CD + BC \cdot AD$, puisque $D$ est l'origine.

*Égalité.* Elle a lieu si et seulement si $b'$ appartient au segment $[a', c']$. En particulier $a', b', c'$ sont alignés, donc $A, B, C, D$ sont alignés ou cocycliques. Supposons-les sur un cercle $\mathcal{C}$. D'après le lemme, l'application $z \mapsto \frac{1}{z}$ envoie $\mathcal{C} \setminus \{D\}$ dans une droite $\Delta$. C'est un homéomorphisme de $\mathcal{C} \setminus \{D\}$ sur $\Delta$ : comme $\Delta$ ne passe pas par $0$ (car $\alpha \neq 0$), sa réciproque est encore $w \mapsto \frac{1}{w}$. Un homéomorphisme envoie connexe sur connexe : l'arc de $\mathcal{C} \setminus \{D\}$ d'extrémités $A$ et $C$ a pour image le segment $[a', c']$. Il y a donc égalité si et seulement si $B$ est sur l'arc $AC$ qui ne contient pas $D$, c'est-à-dire si $A, B, C, D$ se succèdent dans cet ordre sur le cercle.

**3.** Si $M$ est un sommet, on vérifie directement : pour $M = B$ ou $M = C$, il y a égalité ; pour $M = A$, l'inégalité est stricte. Sinon, on applique 2 aux points distincts $A, B, M, C$, dans cet ordre :
$$AM \cdot BC \leq AB \cdot MC + BM \cdot AC.$$
Comme $AB = BC = AC$, on obtient $MA \leq MB + MC$. Les points $A, B, M, C$ ne sont pas alignés, puisque $ABC$ est un vrai triangle : l'égalité a lieu si et seulement s'ils se succèdent dans cet ordre sur un cercle, c'est-à-dire si $M$ est sur l'arc $BC$ du cercle circonscrit ne contenant pas $A$. $\blacksquare$`,
        tips: [
          r`Présenter $z \mapsto \frac{1}{z}$ comme la composée d'une inversion et d'une réflexion : c'est la transformation qui « redresse » les cercles passant par l'origine.`,
          r`Ne pas oublier de traiter à part les points confondus avec un sommet dans l'application.`,
          r`Prolongement : pour un quadrilatère inscrit convexe, l'égalité $AC \cdot BD = AB \cdot CD + BC \cdot AD$ redonne les formules d'addition du sinus.`
        ]
      }
    ],
    trueFalse: [
      { q: r`L'enveloppe convexe d'une partie fermée de $\mathbb{R}^2$ est fermée.`, v: false, a: r`Pour la réunion de l'axe des abscisses et du point $(0, 1)$, l'enveloppe convexe est $(\mathbb{R} \times [0 ; 1[) \cup \{(0, 1)\}$, qui n'est pas fermée. C'est vrai pour une partie **compacte**, par le théorème de Carathéodory.` },
      { q: r`Une application affine du plan sans point fixe est une translation.`, v: false, a: r`$(x, y) \mapsto (x + 1, 2y)$ n'a pas de point fixe et n'est pas une translation. L'absence de point fixe impose seulement que $1$ soit valeur propre de la partie linéaire. Autre exemple : une symétrie glissée.` },
      { q: r`L'intérieur d'une partie convexe de $\mathbb{R}^n$ est convexe.`, v: true, a: r`Soit $x, y$ intérieurs à $C$, avec $B(x, \rho) \subset C$ et $B(y, \rho) \subset C$. Pour $t \in [0 ; 1]$ et $\|h\| < \rho$, le point $(1 - t)x + ty + h = (1 - t)(x + h) + t(y + h)$ est dans $C$. Donc $B((1-t)x + ty, \rho) \subset C$.` },
      { q: r`L'image d'une ellipse par une bijection affine du plan est une ellipse.`, v: true, a: r`Une ellipse est l'image du cercle unité par une bijection affine $\varphi$. Son image par $f$ est l'image du cercle unité par $f \circ \varphi$, dont l'équation est du second degré, propre, bornée et non vide : c'est une ellipse ou un cercle (cas particulier d'ellipse, ici). L'excentricité, elle, change en général.` },
      { q: r`Si $b^2 - ac > 0$, la courbe d'équation $ax^2 + 2bxy + cy^2 + 2\alpha x + 2\beta y + f = 0$ est une hyperbole.`, v: false, a: r`$xy = 0$ est la réunion de deux droites. La condition donne seulement le **genre** ; il faut aussi que le déterminant $\Delta$ de taille $3$ soit non nul.` },
      { q: r`Par quatre points non coplanaires de l'espace passe une unique sphère.`, v: true, a: r`Un centre $\Omega$ vérifie $\Omega A = \Omega B = \Omega C = \Omega D$, soit trois équations linéaires (plans médiateurs de $[AB]$, $[AC]$, $[AD]$), de vecteurs normaux $\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}$ indépendants : la solution existe et est unique.` },
      { q: r`L'ensemble des points extrémaux d'un convexe compact de $\mathbb{R}^3$ est fermé. (externe)`, v: false, a: r`Soit $K$ l'enveloppe convexe du cercle $\{(x, y, 0) : (x - 1)^2 + y^2 = 1\}$ et des points $(0, 0, 1)$ et $(0, 0, -1)$. Le point $(0, 0, 0)$ du cercle est le milieu de ces deux points, donc n'est pas extrémal. Tous les autres points du cercle le sont, et ils s'accumulent en $(0, 0, 0)$.` }
    ],
    traps: [
      r`Parler du barycentre d'un système dont la somme des poids est nulle, ou oublier d'exiger des coefficients **positifs** pour décrire une enveloppe convexe.`,
      r`Croire que l'image réciproque d'un convexe par une application **continue** est convexe : c'est vrai pour une application affine. Pour $f(x) = x^2$, l'image réciproque de $[1 ; 4]$ est une réunion de deux segments. (Confusion avec la connexité, qui passe à l'image **directe**.)`,
      r`Lire des éléments métriques (foyers, axes, excentricité) sur une réduction obtenue par la méthode de Gauss : la base trouvée n'est pas orthonormée. Il faut une réduction en base **orthonormée**.`,
      r`Prendre $b$ au lieu de $\frac{b}{2}$ hors de la diagonale quand l'équation est écrite $ax^2 + bxy + cy^2$.`,
      r`Associer l'axe focal d'une ellipse à la plus grande valeur propre : le demi-axe est $\sqrt{k/\lambda}$, il est le plus grand quand $\lambda$ est la plus **petite**.`
    ],
    juryQuestions: [
      { q: r`Comment reconnaître, à partir des coordonnées, qu'un point est à l'intérieur d'un triangle ?`, a: r`Ses trois coordonnées barycentriques normalisées sont strictement positives. En pratique, on compare les signes des trois déterminants $\det(\overrightarrow{MA}, \overrightarrow{MB})$, $\det(\overrightarrow{MB}, \overrightarrow{MC})$, $\det(\overrightarrow{MC}, \overrightarrow{MA})$ : ils doivent être non nuls et de même signe.` },
      { q: r`Combien de points faut-il pour déterminer une conique ?`, a: r`Une équation du second degré a six coefficients, à un facteur près : cinq points donnent cinq équations linéaires homogènes, donc toujours au moins une solution non nulle. Elle est unique (à un facteur près) si quatre quelconques de ces points ne sont pas alignés.` },
      { q: r`Quel est le groupe des isométries du plan qui conservent une ellipse d'axes $a > b$ ?`, a: r`Une telle isométrie fixe le centre (unique centre de symétrie de l'ellipse) et conserve la paire de points les plus éloignés du centre, donc les axes. Il y a quatre éléments : l'identité, les réflexions d'axes les deux axes de l'ellipse et la symétrie centrale. Ce groupe est isomorphe à $(\mathbb{Z}/2\mathbb{Z})^2$.` },
      { q: r`Donner une propriété affine et une propriété métrique du parallélogramme et du rectangle.`, a: r`« Les diagonales se coupent en leur milieu » est une propriété affine, qui caractérise les parallélogrammes (non aplatis). « Les diagonales ont la même longueur » est métrique : parmi les parallélogrammes, elle caractérise les rectangles. Toute bijection affine conserve la première, pas la seconde.` },
      { q: r`Quelles courbes obtient-on en coupant un cône de révolution par un plan ne passant pas par le sommet ?`, a: r`Soit $\alpha$ le demi-angle au sommet et $\beta$ l'angle du plan avec l'axe. L'excentricité est $e = \frac{\cos\beta}{\cos\alpha}$ : cercle si $\beta = \frac{\pi}{2}$, ellipse si $\alpha < \beta < \frac{\pi}{2}$, parabole si $\beta = \alpha$, hyperbole si $\beta < \alpha$.` },
      { q: r`Pourquoi une fonction linéaire sur un polygone convexe atteint-elle son maximum en un sommet ?`, a: r`Tout point du polygone est barycentre à coefficients positifs des sommets, donc la valeur en ce point est une moyenne pondérée des valeurs aux sommets : elle ne dépasse pas la plus grande d'entre elles. L'argument vaut pour toute fonction convexe, par l'inégalité de Jensen.` }
    ],
    flashcards: [
      { q: 'Énoncé du théorème de Carathéodory ?', a: r`En dimension $n$, tout point de $\operatorname{conv}(A)$ est barycentre à coefficients positifs d'au plus $n + 1$ points de $A$.` },
      { q: 'Quand une application affine a-t-elle un unique point fixe ?', a: r`Si et seulement si $1$ n'est pas valeur propre de sa partie linéaire (en dimension finie).` },
      { q: 'Effet d\'une application affine sur les volumes ?', a: r`Ils sont multipliés par $|\det \vec f|$.` },
      { q: r`Condition de cocyclicité de quatre points distincts par les affixes ?`, a: r`Le birapport $\dfrac{c - a}{c - b} : \dfrac{d - a}{d - b}$ est réel, et les points ne sont pas alignés.` },
      { q: 'Définition d\'une conique par foyer et directrice ?', a: r`$\{M : MF = e\,d(M, D)\}$ avec $F \notin D$ : ellipse si $e < 1$, parabole si $e = 1$, hyperbole si $e > 1$.` },
      { q: 'Demi-distance focale : ellipse et hyperbole ?', a: r`Ellipse : $c^2 = a^2 - b^2$. Hyperbole : $c^2 = a^2 + b^2$. Dans les deux cas, $e = \frac{c}{a}$ et la directrice associée est $x = \frac{a^2}{c}$.` },
      { q: r`Genre de la conique $ax^2 + 2bxy + cy^2 + \dots = 0$ ?`, a: r`Signe de $\delta = ac - b^2$ : ellipse si $\delta > 0$, hyperbole si $\delta < 0$, parabole si $\delta = 0$, à condition que $\Delta \neq 0$ (et que l'ensemble ne soit pas vide).` },
      { q: r`Signature $(1, 2)$ et équation $q(x, y, z) = 1$ : quelle quadrique ?`, a: r`Un hyperboloïde à **deux** nappes. Avec la signature $(2, 1)$, c'est l'hyperboloïde à une nappe.` },
      { q: r`Définition d'un point extrémal d'un convexe ? (externe)`, a: r`$e \in C$ tel que $e = \frac{1}{2}(y + z)$ avec $y, z \in C$ impose $y = z$. Un convexe compact de $\mathbb{R}^n$ est l'enveloppe convexe de ses points extrémaux.` }
    ]
  };

  // ----- Exercices rédigés : X = réponse à saisir, Q = choix parmi quatre -----
  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, extra) => Object.assign({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  }, extra || {});
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });

  const EXERCISES = [
    X(1, 1, 'Associativité du barycentre', 'Utiliser les barycentres',
      r`Dans un triangle $ABC$, soit $G$ le barycentre de $(A, 2)$, $(B, -1)$, $(C, 3)$. La droite $(AG)$ coupe la droite $(BC)$ en $K$. Donnez le réel $t$ tel que $\overrightarrow{BK} = t\,\overrightarrow{BC}$.`, '3/2',
      r`Quel barycentre partiel de $B$ et $C$ se trouve sur la droite $(AG)$ ?`,
      r`$K$ est le barycentre de $(B, -1)$ et $(C, 3)$.`,
      r`Par associativité, $G$ est le barycentre de $(A, 2)$ et $(K', 2)$, où $K'$ est le barycentre de $(B, -1)$, $(C, 3)$. Donc $K'$ est sur $(AG)$ et sur $(BC)$ : $K' = K$. Alors $2\overrightarrow{BK} = -\overrightarrow{BB} + 3\overrightarrow{BC}$, soit $\overrightarrow{BK} = \frac{3}{2}\overrightarrow{BC}$ : $t =$ **3/2**.`),
    Q(2, 1, 'Nature d\'une conique', 'Réduire l\'équation d\'une conique',
      r`Quelle est la nature de la courbe d'équation $x^2 + 4xy + 4y^2 - 2x + y = 0$ dans un repère orthonormé ?`,
      ['Une parabole', 'Une ellipse', 'Une hyperbole', 'La réunion de deux droites parallèles'], 0,
      r`Factorisez la partie de degré $2$.`,
      r`La partie quadratique est $(x + 2y)^2$, de rang $1$ : il reste à voir si la partie linéaire est proportionnelle à $x + 2y$.`,
      r`$x^2 + 4xy + 4y^2 = (x + 2y)^2$ : la partie quadratique est de rang $1$. Le vecteur $(2, -1)$ engendre son noyau, et la partie linéaire $-2x + y$ y vaut $-5 \neq 0$. En posant $X = \frac{x + 2y}{\sqrt 5}$ et $Y = \frac{2x - y}{\sqrt 5}$, l'équation devient $5X^2 = \sqrt 5\,Y$ : c'est une parabole.`),
    X(3, 1, 'Excentricité d\'une ellipse', 'Connaître les éléments d\'une conique',
      r`Quelle est l'excentricité de l'ellipse d'équation $9x^2 + 25y^2 = 225$ dans un repère orthonormé ? Donnez la valeur exacte.`, '4/5',
      r`Écrivez l'équation sous forme réduite.`,
      r`$a = 5$ et $b = 3$ : calculez $c$, puis $\frac{c}{a}$.`,
      r`L'équation s'écrit $\frac{x^2}{25} + \frac{y^2}{9} = 1$, donc $a = 5$, $b = 3$ et $c = \sqrt{25 - 9} = 4$. L'excentricité est $\frac{c}{a} =$ **4/5**.`),
    X(4, 2, 'Composée de deux homothéties', 'Utiliser les applications affines',
      r`Sur une droite graduée, $A$ a pour abscisse $0$ et $B$ pour abscisse $7$. Soit $h$ l'homothétie de centre $A$ et de rapport $2$, et $h'$ l'homothétie de centre $B$ et de rapport $-3$. Quelle est l'abscisse du centre de l'homothétie $h \circ h'$ ?`, '8',
      r`Exprimez $h \circ h'$ sur les abscisses ; son centre est son point fixe.`,
      r`$h'(x) = 7 - 3(x - 7)$ et $h(x) = 2x$.`,
      r`$h(h'(x)) = 2(28 - 3x) = 56 - 6x$. Le rapport est $-6 \neq 1$ : c'est une homothétie, dont le centre vérifie $x = 56 - 6x$, soit $x =$ **8**.`),
    X(5, 2, 'Quatrième point cocyclique', 'Démontrer une cocyclicité',
      r`Dans un repère orthonormé, on donne $A(2 ; 0)$, $B(9 ; 0)$ et $C(0 ; 3)$. Le cercle circonscrit au triangle $ABC$ recoupe l'axe des ordonnées en $D(0 ; t)$. Donnez $t$.`, '6',
      r`Calculez de deux façons la puissance de l'origine par rapport au cercle.`,
      r`$\overline{OA} \cdot \overline{OB} = \overline{OC} \cdot \overline{OD}$.`,
      r`La puissance de l'origine vaut $2 \times 9 = 18$ sur l'axe des abscisses, et $3t$ sur l'axe des ordonnées. Donc $t =$ **6**.`),
    Q(6, 2, 'Reconnaître une partie convexe', 'Étudier la convexité',
      r`Une seule de ces parties est convexe quel que soit $n \geq 2$. Laquelle ?`,
      [r`L'ensemble des matrices symétriques positives de $\mathcal{M}_n(\mathbb{R})$`, r`Le groupe $GL_n(\mathbb{R})$`, r`L'ensemble des matrices de $\mathcal{M}_n(\mathbb{R})$ de rang au plus $1$`, r`Le groupe $O_n(\mathbb{R})$`], 0,
      r`Testez le milieu de deux matrices simples, par exemple $I_n$ et $-I_n$.`,
      r`Une condition de la forme « pour tout $x$, $x^{\mathsf T}Mx \geq 0$ » est une intersection de conditions affines.`,
      r`$\mathcal{S}_n^{+}(\mathbb{R})$ est l'intersection des demi-espaces $\{M \in \mathcal{S}_n(\mathbb{R}) : x^{\mathsf T}Mx \geq 0\}$ : elle est convexe. Le milieu de $I_n$ et $-I_n$ est $0$, ce qui exclut $GL_n(\mathbb{R})$ et $O_n(\mathbb{R})$. Le milieu de $E_{11}$ et $E_{22}$ est de rang $2$, ce qui exclut les matrices de rang au plus $1$.`),
    X(7, 3, 'Paramètre d\'une parabole', 'Réduire l\'équation d\'une conique',
      r`Dans un repère orthonormé, la courbe d'équation $9x^2 + 24xy + 16y^2 - 200x + 150y = 0$ est une parabole. Quelle est la distance de son foyer à sa directrice ?`, '5',
      r`La partie quadratique est le carré d'une forme linéaire. Prenez cette forme, normalisée, comme nouvelle coordonnée.`,
      r`Posez $Y = \frac{3x + 4y}{5}$ et $X = \frac{4x - 3y}{5}$ : c'est un changement de repère orthonormé.`,
      r`$9x^2 + 24xy + 16y^2 = (3x + 4y)^2 = 25Y^2$ et $-200x + 150y = -50(4x - 3y) = -250X$. L'équation devient $Y^2 = 10X$, de la forme $Y^2 = 2pX$ avec $p = 5$. La distance du foyer à la directrice est $p =$ **5**.`),
    Q(8, 3, 'Nature d\'une quadrique', 'Reconnaître une quadrique',
      r`Quelle est la nature de la surface d'équation $xy + yz + zx = 1$ dans un repère orthonormé de l'espace ?`,
      ['Un hyperboloïde à deux nappes', 'Un hyperboloïde à une nappe', 'Un ellipsoïde', 'Un cône'], 0,
      r`Déterminez les valeurs propres de la matrice de la partie quadratique.`,
      r`La matrice est $\frac{1}{2}(J - I_3)$, où tous les coefficients de $J$ valent $1$.`,
      r`La matrice $\frac{1}{2}(J - I_3)$ a pour valeurs propres $1$ (simple) et $-\frac{1}{2}$ (double). L'équation réduite est $X^2 - \frac{1}{2}Y^2 - \frac{1}{2}Z^2 = 1$ : un seul carré positif, donc deux nappes ($|X| \geq 1$). C'est un hyperboloïde à deux nappes, de révolution autour de la droite $x = y = z$.`),
    X(9, 3, 'Point sur le cercle circonscrit', 'Utiliser le théorème de Ptolémée',
      r`Soit $ABC$ un triangle équilatéral et $M$ un point de l'arc $BC$ de son cercle circonscrit qui ne contient pas $A$. On donne $MB = 3$ et $MC = 5$. Quelle est la longueur du côté du triangle ?`, '7',
      r`Que vaut l'angle $\widehat{BMC}$ ?`,
      r`$A$ et $M$ sont de part et d'autre de $(BC)$, donc $\widehat{BMC} = \pi - \widehat{BAC}$.`,
      r`Le quadrilatère $ABMC$ est inscrit et convexe, donc $\widehat{BMC} = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$. Alors $BC^2 = 3^2 + 5^2 - 2 \times 3 \times 5 \times \left(-\frac{1}{2}\right) = 9 + 25 + 15 = 49$ : le côté mesure **7**. (On a aussi $MA = MB + MC = 8$.)`),
    X(10, 4, 'Quadrilatère inscrit d\'aire maximale', 'Utiliser les applications affines',
      r`Quelle est l'aire maximale d'un quadrilatère convexe dont les sommets sont sur l'ellipse d'équation $\frac{x^2}{9} + \frac{y^2}{4} = 1$ (repère orthonormé) ?`, '12',
      r`Transformez l'ellipse en cercle par une application affine et suivez les aires.`,
      r`Dans un cercle de rayon $1$, l'aire d'un quadrilatère convexe est $\frac{1}{2}d_1d_2\sin\theta$, où $d_1, d_2$ sont ses diagonales.`,
      r`L'affinité $(x, y) \mapsto (3x, 2y)$ envoie le cercle unité sur l'ellipse et multiplie les aires par $6$. Dans le cercle unité, l'aire vaut $\frac{1}{2}d_1d_2\sin\theta \leq \frac{1}{2} \times 2 \times 2 = 2$, avec égalité pour un carré. L'aire maximale est $6 \times 2 =$ **12**.`),
    X(11, 4, 'Compter des points extrémaux (externe)', 'Étudier les points extrémaux d\'un convexe',
      r`Soit $K = \{x \in \mathbb{R}^5 : |x_i| \leq 1 \text{ pour tout } i \text{ et } x_1 + x_2 + x_3 + x_4 + x_5 = 0\}$. Un point $e \in K$ est extrémal si $e = \frac{1}{2}(y + z)$ avec $y, z \in K$ impose $y = z$. Combien $K$ a-t-il de points extrémaux ?`, '30',
      r`Si deux coordonnées sont strictement comprises entre $-1$ et $1$, peut-on les modifier en sens contraires ?`,
      r`Un point extrémal a au plus une coordonnée différente de $1$ et de $-1$. Quelle est alors sa valeur, compte tenu de la somme nulle ?`,
      r`Si deux coordonnées $x_i, x_j$ sont dans $]-1 ; 1[$, les points $x \pm \varepsilon(e_i - e_j)$ sont dans $K$ pour $\varepsilon$ petit et $x$ est leur milieu : il n'est pas extrémal. Un point extrémal a donc au moins quatre coordonnées égales à $\pm 1$. La cinquième est l'opposé de leur somme, qui est paire, donc elle vaut $0$ : il y a deux $1$, deux $-1$ et un $0$. Réciproquement, un tel point est extrémal : si $x = \frac{1}{2}(y + z)$, les coordonnées $\pm 1$ sont les mêmes pour $y$ et $z$, et la dernière est imposée par la somme. Il y en a $5 \times \binom{4}{2} =$ **30**.`),
    X(12, 4, 'Volume d\'un tétraèdre équifacial', 'Calculer un volume par une construction affine',
      r`Un tétraèdre $ABCD$ vérifie $AB = CD = 5$, $AC = BD = 6$ et $AD = BC = 7$. On note $V$ son volume. Calculez $V^2$.`, '380',
      r`Un tel tétraèdre s'inscrit dans un parallélépipède rectangle, ses arêtes étant des diagonales des faces.`,
      r`Si $x, y, z$ sont les dimensions du pavé, $x^2 + y^2$, $y^2 + z^2$ et $z^2 + x^2$ sont les carrés des trois longueurs, et le volume du tétraèdre est le tiers de celui du pavé.`,
      r`Les plans parallèles menés par les arêtes opposées délimitent un parallélépipède dont chaque face a des diagonales de même longueur : c'est un pavé droit, de dimensions $x, y, z$, avec $x^2 + y^2 = 25$, $x^2 + z^2 = 36$ et $y^2 + z^2 = 49$. Donc $x^2 = 6$, $y^2 = 19$ et $z^2 = 30$. Le tétraèdre s'obtient en retirant du pavé quatre coins, chacun de volume $\frac{xyz}{6}$ : $V = xyz - \frac{4xyz}{6} = \frac{xyz}{3}$. Donc $V^2 = \frac{6 \times 19 \times 30}{9} =$ **380**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-09-ds-01', title: 'Vrai ou faux justifié : géométrie affine et euclidienne', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si une application affine du plan dans lui-même fixe deux points distincts $A$ et $B$, elle fixe tous les points de la droite $(AB)$.
2. Une partie convexe et dense de $\mathbb{R}^n$ est égale à $\mathbb{R}^n$.
3. Étant donné quatre points distincts du plan, on peut toujours les répartir en deux paires de sorte que les deux segments obtenus se rencontrent.
4. La surface d'équation $x^2 + y^2 + z^2 + 4xy = 1$ de l'espace euclidien (repère orthonormé) est bornée.
5. Il existe exactement quatre isométries du plan qui conservent globalement une ellipse donnée, distincte d'un cercle.`,
      solution: r`**1. Vrai.** Un point $M$ de $(AB)$ est barycentre de $(A, 1 - t)$ et $(B, t)$ pour un réel $t$. Une application affine conserve les barycentres : $f(M)$ est le barycentre de $(f(A), 1 - t) = (A, 1 - t)$ et $(f(B), t) = (B, t)$, donc $f(M) = M$.

**2. Vrai.** Soit $C$ convexe et dense, et $x \in \mathbb{R}^n$. Choisissons $n + 1$ points $s_0, \dots, s_n$ affinement indépendants d'isobarycentre $x$. Dans ce repère affine, $x$ a toutes ses coordonnées barycentriques égales à $\frac{1}{n+1} > 0$. Si l'on remplace les $s_i$ par des points $s'_i$ assez proches, ils restent affinement indépendants (un déterminant reste non nul) et les coordonnées barycentriques de $x$, données par les formules de Cramer, dépendent continûment des $s'_i$ : elles restent strictement positives. Par densité, on peut choisir $s'_i \in C$. Alors $x$ est barycentre à coefficients positifs de points de $C$, donc $x \in C$.

**3. Faux.** Soit $A, B, C$ les sommets d'un triangle et $D$ son centre de gravité. Le segment $[AD]$ ne rencontre pas $[BC]$, car $D$ est strictement à l'intérieur du triangle, et $[AD]$ ne contient aucun point de la droite $(BC)$. Il en est de même des deux autres répartitions, par symétrie des rôles.

**4. Faux.** La matrice de la partie quadratique est $\begin{pmatrix} 1 & 2 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, de valeurs propres $3$, $-1$ et $1$. L'équation réduite est $3X^2 - Y^2 + Z^2 = 1$ : c'est un hyperboloïde à une nappe, non borné. On le voit aussi directement : pour tout $t$, le point $(t, -t, z)$ avec $z^2 = 1 + 2t^2$ appartient à la surface.

**5. Vrai.** Soit $\mathcal{E}$ d'équation $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $a > b > 0$, dans un repère orthonormé, et $f$ une isométrie telle que $f(\mathcal{E}) = \mathcal{E}$. Le diamètre de $\mathcal{E}$ est $2a$, et le seul couple non ordonné de points de $\mathcal{E}$ à distance $2a$ est formé des sommets $S(a, 0)$ et $S'(-a, 0)$ : si $M, N \in \mathcal{E}$, alors $MN \leq OM + ON \leq 2a$, avec égalité seulement si $OM = ON = a$. Donc $f$ conserve $\{S, S'\}$, et fixe leur milieu $O$. Une isométrie fixant $O$ et $S$ est l'identité ou la réflexion d'axe $(Ox)$ ; si elle échange $S$ et $S'$, c'est la symétrie centrale ou la réflexion d'axe $(Oy)$. Ces quatre isométries conservent bien $\mathcal{E}$.`
    },
    {
      id: 'agreg-09-ds-02', title: 'Théorèmes de Radon et de Helly', difficulty: 3, points: 8,
      statement: r`Soit $n \geq 1$. On travaille dans $\mathbb{R}^n$.

1. **(Radon)** Soit $x_1, \dots, x_{n+2}$ des points de $\mathbb{R}^n$. Montrer qu'il existe une partition $\{1, \dots, n+2\} = I \cup J$ en deux parties disjointes non vides telle que $\operatorname{conv}(x_i)_{i \in I} \cap \operatorname{conv}(x_j)_{j \in J} \neq \varnothing$.
2. Soit $C_1, \dots, C_{n+2}$ des convexes de $\mathbb{R}^n$ tels que $n + 1$ quelconques d'entre eux aient un point commun. Montrer que $C_1 \cap \dots \cap C_{n+2} \neq \varnothing$.
3. **(Helly)** Soit $m \geq n + 1$ et $C_1, \dots, C_m$ des convexes de $\mathbb{R}^n$ tels que $n + 1$ quelconques d'entre eux aient un point commun. Montrer que leur intersection est non vide.
4. Étendre ce résultat à une famille infinie de convexes **compacts**. Montrer que l'hypothèse de compacité ne peut pas être supprimée.
5. Montrer, par des exemples, que l'on ne peut pas remplacer $n + 1$ par $n$ dans le plan, ni supprimer l'hypothèse de convexité.
6. **Application 1.** Soit $m \geq 3$ points du plan euclidien tels que trois quelconques d'entre eux soient contenus dans un disque fermé de rayon $1$. Montrer qu'ils sont tous contenus dans un même disque fermé de rayon $1$.
7. **Application 2.** On donne $m \geq 3$ segments du plan, tous parallèles à l'axe des ordonnées et d'abscisses deux à deux distinctes. On suppose que, pour trois quelconques de ces segments, il existe une droite qui les rencontre tous les trois. Montrer qu'il existe une droite qui rencontre tous les segments.`,
      solution: r`**1.** Les $n + 1$ vecteurs $x_i - x_1$, $2 \leq i \leq n + 2$, sont liés dans $\mathbb{R}^n$. Il existe donc des réels $\mu_i$ non tous nuls tels que $\sum_{i=1}^{n+2}\mu_i = 0$ et $\sum_{i=1}^{n+2}\mu_ix_i = 0$. Posons $I = \{i : \mu_i > 0\}$ et $J = \{i : \mu_i \leq 0\}$. Comme la somme des $\mu_i$ est nulle et qu'ils ne sont pas tous nuls, il y en a de strictement positifs et de strictement négatifs : $I$ et $J$ sont non vides. Soit $s = \sum_{i \in I}\mu_i = \sum_{j \in J}(-\mu_j) > 0$. Alors
$$\sum_{i \in I}\frac{\mu_i}{s}x_i = \sum_{j \in J}\frac{-\mu_j}{s}x_j,$$
et ce point appartient aux deux enveloppes convexes.

**2.** Pour chaque $i$, soit $x_i \in \bigcap_{k \neq i}C_k$. Le théorème de Radon donne une partition $I \cup J$ et un point $y$ commun à $\operatorname{conv}(x_i)_{i \in I}$ et $\operatorname{conv}(x_j)_{j \in J}$. Soit $k \in \{1, \dots, n+2\}$. Si $k \in J$, tous les $x_i$ avec $i \in I$ vérifient $i \neq k$, donc appartiennent à $C_k$, qui est convexe : $y \in C_k$. Si $k \in I$, on raisonne de même avec les $x_j$, $j \in J$. Donc $y \in \bigcap_kC_k$.

**3.** Par récurrence sur $m$. Le cas $m = n + 1$ est l'hypothèse, et $m = n + 2$ la question 2. Supposons le résultat vrai pour $m \geq n + 2$ et soit $C_1, \dots, C_{m+1}$ vérifiant l'hypothèse. Considérons les $m$ convexes $C_1, \dots, C_{m-1}, C_m \cap C_{m+1}$. Prenons-en $n + 1$. Si $C_m \cap C_{m+1}$ n'y figure pas, ils ont un point commun par hypothèse. Sinon, leur intersection est celle de $n + 2$ des convexes de départ, non vide d'après la question 2. L'hypothèse de récurrence s'applique.

**4.** Soit $(C_i)_{i \in \mathcal{I}}$ une famille infinie de convexes compacts vérifiant l'hypothèse. D'après la question 3, toute sous-famille finie a une intersection non vide. Fixons $i_0$. Si $\bigcap_iC_i$ était vide, les complémentaires des $C_i$ formeraient un recouvrement ouvert du compact $C_{i_0}$ ; on en extrairait un recouvrement fini, et une intersection finie serait vide : contradiction.
La compacité est nécessaire : dans $\mathbb{R}$, les convexes fermés $[k ; +\infty[$, $k \in \mathbb{N}$, ont des intersections finies non vides, mais aucun point commun.

**5.** Dans le plan ($n = 2$), les trois droites portant les côtés d'un triangle se rencontrent deux à deux, sans point commun : on ne peut pas remplacer $3$ par $2$. Sans convexité, dans $\mathbb{R}$ ($n = 1$), les parties $\{0, 1\}$, $\{1, 2\}$ et $\{0, 2\}$ se rencontrent deux à deux, sans point commun.

**6.** Soit $x_1, \dots, x_m$ les points et $C_i$ le disque fermé de centre $x_i$ et de rayon $1$, convexe. Un point $\omega$ appartient à $C_i$ si et seulement si $x_i$ appartient au disque fermé de centre $\omega$ et de rayon $1$. L'hypothèse signifie donc que trois quelconques des $C_i$ ont un point commun. D'après le théorème de Helly avec $n = 2$, ils ont tous un point commun $\omega$ : le disque de centre $\omega$ et de rayon $1$ contient tous les points.

**7.** Notons $\{x_i\} \times [a_i ; b_i]$ les segments. Une droite qui rencontre trois segments d'abscisses distinctes n'est pas verticale : elle a une équation $y = px + q$. Elle rencontre le $i$-ième segment si et seulement si $a_i \leq px_i + q \leq b_i$. Posons $C_i = \{(p, q) \in \mathbb{R}^2 : a_i \leq px_i + q \leq b_i\}$. C'est une bande, image réciproque d'un intervalle par une application linéaire, donc un convexe. L'hypothèse dit que trois quelconques des $C_i$ se rencontrent ; par le théorème de Helly, ils ont un point commun $(p, q)$, et la droite $y = px + q$ rencontre tous les segments.`
    },
    {
      id: 'agreg-09-ds-03', title: 'Ellipse inscrite dans un triangle et polynôme dérivé', difficulty: 4, points: 10,
      statement: r`On identifie le plan euclidien à $\mathbb{C}$ et on pose $j = e^{2i\pi/3}$. Pour $\alpha, \beta \in \mathbb{C}$, on note $\varphi_{\alpha,\beta} : z \mapsto \alpha z + \beta\bar z$. On convient qu'un cercle est une ellipse dont les deux foyers sont confondus avec le centre.

**Partie A : applications linéaires du plan**
1. Montrer que toute application $\mathbb{R}$-linéaire de $\mathbb{C}$ dans $\mathbb{C}$ s'écrit de façon unique sous la forme $\varphi_{\alpha,\beta}$, et qu'elle est bijective si et seulement si $|\alpha| \neq |\beta|$.
2. On suppose $|\alpha| \neq |\beta|$. Montrer que l'image du cercle de centre $0$ et de rayon $\rho > 0$ par $\varphi_{\alpha,\beta}$ est une ellipse de centre $0$, de demi-axes $\rho(|\alpha| + |\beta|)$ et $\rho\big||\alpha| - |\beta|\big|$, et que les affixes de ses foyers sont les deux racines carrées de $4\rho^2\alpha\beta$.

**Partie B : ellipse tangente aux côtés en leurs milieux**
Soit $T$ un triangle non aplati dont les sommets ont pour affixes $a, b, c$, avec $a + b + c = 0$.
3. Montrer qu'il existe un unique couple $(\alpha, \beta)$ tel que $a = \alpha + \beta$, $b = \alpha j + \beta j^2$ et $c = \alpha j^2 + \beta j$, et que $|\alpha| \neq |\beta|$.
4. Montrer qu'il existe une ellipse $\mathcal{E}$ tangente aux trois côtés de $T$ en leurs milieux, et donner les affixes de ses foyers en fonction de $\alpha\beta$.
5. Soit $P = (X - a)(X - b)(X - c)$. Exprimer $P$ en fonction de $\alpha$ et $\beta$, et montrer que les foyers de $\mathcal{E}$ sont les racines de $P'$.

**Partie C : conséquences**
6. En déduire que les racines de $P'$ sont strictement à l'intérieur du triangle $T$. Étendre ce résultat à un triangle non aplati quelconque.
7. Montrer que $T$ est équilatéral si et seulement si $P'$ a une racine double.
8. Traiter l'exemple $P = X^3 - 6X - 9$ : sommets, foyers, demi-axes de $\mathcal{E}$, rapport des aires de l'ellipse et du triangle.`,
      solution: r`**1.** L'espace des applications $\mathbb{R}$-linéaires de $\mathbb{C}$ dans $\mathbb{C}$ est de dimension réelle $4$. L'application $(\alpha, \beta) \mapsto \varphi_{\alpha,\beta}$, de $\mathbb{C}^2$ (dimension réelle $4$) dans cet espace, est $\mathbb{R}$-linéaire et injective : si $\alpha z + \beta\bar z = 0$ pour tout $z$, alors $\alpha + \beta = 0$ ($z = 1$) et $\alpha - \beta = 0$ ($z = i$). Elle est donc bijective.
Si $\varphi_{\alpha,\beta}(z) = 0$ avec $z \neq 0$, alors $|\alpha| = |\beta|$. Réciproquement, si $|\alpha| = |\beta|$, ou bien $\alpha = \beta = 0$, ou bien $-\frac{\beta}{\alpha}$ est de module $1$ ; en choisissant $z$ de module $1$ tel que $z^2 = -\frac{\beta}{\alpha}$, on a $\alpha z = -\frac{\beta}{z} = -\beta\bar z$, donc $z$ est dans le noyau. Ainsi $\varphi_{\alpha,\beta}$ est bijective si et seulement si $|\alpha| \neq |\beta|$.

**2.** Écrivons $\alpha = |\alpha|e^{iu}$, $\beta = |\beta|e^{iv}$, et $\sigma = \frac{u + v}{2}$, $\tau = \frac{u - v}{2}$. Pour $z = \rho e^{i\theta}$,
$$\varphi_{\alpha,\beta}(z) = \rho e^{i\sigma}\big(|\alpha|e^{i(\theta + \tau)} + |\beta|e^{-i(\theta + \tau)}\big) = \rho e^{i\sigma}\big((|\alpha| + |\beta|)\cos(\theta + \tau) + i(|\alpha| - |\beta|)\sin(\theta + \tau)\big).$$
Quand $\theta$ décrit $\mathbb{R}$, on obtient l'image, par la rotation d'angle $\sigma$, de l'ellipse de demi-axes $A = \rho(|\alpha| + |\beta|)$ sur l'axe réel et $B = \rho\big||\alpha| - |\beta|\big| > 0$. On a $A^2 - B^2 = 4\rho^2|\alpha||\beta|$. Les foyers sont donc $\pm 2\rho\sqrt{|\alpha\beta|}\,e^{i\sigma}$, dont le carré est $4\rho^2|\alpha\beta|e^{i(u + v)} = 4\rho^2\alpha\beta$. Si $\alpha\beta = 0$, c'est un cercle, et les deux foyers valent $0$, conformément à la convention.

**3.** Le système $\alpha + \beta = a$, $j\alpha + j^2\beta = b$ a pour déterminant $j^2 - j \neq 0$ : il a une unique solution. La troisième égalité est alors automatique : $\alpha j^2 + \beta j = -\alpha(1 + j) - \beta(1 + j^2) = -(a + b) = c$. De plus $\varphi_{\alpha,\beta}(1) = a$ et $\varphi_{\alpha,\beta}(j) = \alpha j + \beta j^2 = b$, car $\bar j = j^2$. Les complexes $a$ et $b$ sont $\mathbb{R}$-linéairement indépendants : sinon $c = -a - b$ serait sur la même droite passant par $0$, et le triangle serait aplati. Donc $\varphi_{\alpha,\beta}$ envoie la base $(1, j)$ sur une base : elle est bijective et $|\alpha| \neq |\beta|$.

**4.** Soit $T_0$ le triangle équilatéral de sommets $1, j, j^2$. Son cercle inscrit $\mathcal{C}$, de centre $0$ et de rayon $\frac{1}{2}$, est tangent aux côtés en leurs milieux. L'application linéaire bijective $\varphi = \varphi_{\alpha,\beta}$ envoie $T_0$ sur $T$, conserve les milieux et les tangentes. L'image $\mathcal{E} = \varphi(\mathcal{C})$ convient. D'après la question 2 avec $\rho = \frac{1}{2}$, c'est une ellipse, et les affixes de ses foyers sont les racines carrées de $\alpha\beta$.

**5.** La somme des racines de $P$ est nulle. En développant et en utilisant $1 + j + j^2 = 0$ et $j^3 = 1$ :
$$a^2 + b^2 + c^2 = \alpha^2(1 + j^2 + j^4) + \beta^2(1 + j^4 + j^2) + 2\alpha\beta(1 + 1 + 1) = 6\alpha\beta,$$
donc $ab + bc + ca = \frac{1}{2}\big(0 - 6\alpha\beta\big) = -3\alpha\beta$. D'autre part, $abc = (\alpha + \beta)(\alpha j + \beta j^2)(\alpha j^2 + \beta j) = (\alpha + \beta)\big(\alpha^2 + \beta^2 + \alpha\beta(j^2 + j^4)\big) = (\alpha + \beta)(\alpha^2 - \alpha\beta + \beta^2) = \alpha^3 + \beta^3$. Ainsi
$$P = X^3 - 3\alpha\beta X - (\alpha^3 + \beta^3), \qquad P' = 3(X^2 - \alpha\beta).$$
Les racines de $P'$ sont les racines carrées de $\alpha\beta$ : ce sont les foyers de $\mathcal{E}$.

**6.** Le disque ouvert $\Delta$ bordé par $\mathcal{C}$ est contenu dans l'intérieur de $T_0$. Son image par $\varphi$, intérieur de l'ellipse $\mathcal{E}$, est contenue dans l'intérieur de $T$. Or les foyers d'une ellipse sont à son intérieur, car $\sqrt{A^2 - B^2} < A$. Les racines de $P'$ sont donc strictement intérieures à $T$.
Dans le cas général, soit $g = \frac{a + b + c}{3}$. Le polynôme $Q(X) = P(X + g)$ a pour racines $a - g$, $b - g$, $c - g$, de somme nulle, et $Q'(X) = P'(X + g)$. On applique ce qui précède à $Q$, puis on translate de $g$.

**7.** $P' = 3(X^2 - \alpha\beta)$ a une racine double si et seulement si $\alpha\beta = 0$. Si $\beta = 0$, les sommets sont $\alpha, \alpha j, \alpha j^2$ : le triangle est équilatéral. De même si $\alpha = 0$. Réciproquement, si $T$ est équilatéral de centre $0$, alors $(a, b, c) = (a, ja, j^2a)$ ou $(a, j^2a, ja)$ ; par unicité dans la question 3, $\beta = 0$ dans le premier cas et $\alpha = 0$ dans le second.

**8.** On cherche $\alpha\beta = 2$ et $\alpha^3 + \beta^3 = 9$ : $\alpha = 2$ et $\beta = 1$ conviennent. Les sommets sont $a = 3$, $b = 2j + j^2 = \frac{-3 + i\sqrt 3}{2}$ et $c = \bar b = \frac{-3 - i\sqrt 3}{2}$. Les foyers sont $\pm\sqrt 2$. Les demi-axes sont $\frac{1}{2}(2 + 1) = \frac{3}{2}$ et $\frac{1}{2}(2 - 1) = \frac{1}{2}$. L'aire de l'ellipse est $\pi \times \frac{3}{2} \times \frac{1}{2} = \frac{3\pi}{4}$. Le triangle a pour base $|b - c| = \sqrt 3$ et pour hauteur $3 + \frac{3}{2} = \frac{9}{2}$, donc pour aire $\frac{9\sqrt 3}{4}$. Le rapport vaut $\frac{\pi}{3\sqrt 3}$, le même que pour un triangle équilatéral et son cercle inscrit, puisque $\varphi$ multiplie toutes les aires par la même constante. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
