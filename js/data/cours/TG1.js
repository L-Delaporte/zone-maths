/**
 * Cours TG1 : vecteurs, droites et plans de l'espace. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, ligne, polygone, point, fleche, nom } = window.MathsGenerators.atelierFigures;

  // Cube ABCDEFGH en perspective : coordonnées dans le repère (A ; AB, AD, AE), même vue que dans les exercices
  const S = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
  const pos = ([x, y, z]) => [40 + 130 * x + 62 * y, 206 - 130 * z - 46 * y], P = (k) => pos(S[k]);
  const NOMS = { A: [-12, 14], B: [6, 18], C: [14, 6], D: [13, -7], E: [-13, 0], F: [-10, -8], G: [12, -4], H: [-6, -9] };
  const cube = (dit, plus, derriere = '') => fig(dit,
    ['AD', 'DC', 'DH'].map((e) => L(...P(e[0]), ...P(e[1]), { d: '5 4', c: C.gris, w: 1.6 })).join('') + derriere
    + ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'GH', 'HE'].map((e) => L(...P(e[0]), ...P(e[1]))).join('') + plus
    + Object.keys(S).map((k) => T(P(k)[0] + NOMS[k][0], P(k)[1] + NOMS[k][1], k, { h: 1 })).join(''));
  const FL = (a, b, c) => fleche(P(a), P(b), { c, w: 3 });

  const CHEMIN = cube('Cube ABCDEFGH, vu en perspective. ABCD est la face du dessous, EFGH celle du dessus, et E est au-dessus de A. Trois flèches se suivent, de A à B, de B à C, puis de C à G. Une quatrième flèche va directement de A à G.',
    FL('A', 'B', C.bleu) + FL('B', 'C', C.vert) + FL('C', 'G', C.orange) + FL('A', 'G', C.rouge));

  // Trois droites comparées à (AB)
  const long = (a, b, c, d) => { const [p, q] = [P(a), P(b)], e = 0.14, u = [q[0] - p[0], q[1] - p[1]]; return L(p[0] - e * u[0], p[1] - e * u[1], q[0] + e * u[0], q[1] + e * u[1], { c, w: 3.4, ...(d && { d }) }); };
  const POSITIONS = cube('Cube ABCDEFGH en perspective, avec quatre droites prolongées : (AB), en bas devant ; (HG), en haut derrière ; (BF), verticale devant à droite ; (DH), verticale derrière à gauche, en pointillés. Sur le dessin, (DH) croise le segment [EF], qui passe devant elle.',
    long('A', 'B', C.bleu) + long('H', 'G', C.vert) + long('B', 'F', C.orange), long('D', 'H', C.rouge, '9 4'));

  // Droite repérée par le paramètre t
  const X = (t) => [70 + 68 * t, 100 - 24 * t];
  const PARAMETRE = fig('Droite d. Le point A correspond à t = 0. Le vecteur u part de A et s\'arrête au point de paramètre t = 1. On lit aussi les points de paramètres t = 2, plus loin, et t = −1, de l\'autre côté de A.',
    L(...X(-1.5), ...X(3), { c: C.gris }) + fleche(X(0), X(1), { c: C.rouge, w: 3 })
    + [-1, 0, 1, 2].map((t) => point(X(t), t ? C.bleu : C.encre) + T(X(t)[0] + 6, X(t)[1] + 22, 't = ' + t, { t: 13, c: C.bleu })).join('') + T(X(0)[0] - 4, X(0)[1] - 10, 'A') + T(X(0.5)[0] - 6, X(0.5)[1] - 12, 'u', { c: C.rouge }) + T(X(2.9)[0], X(2.9)[1] - 10, 'd', { c: C.gris }));

  // Tétraèdre et point du plan (ABC)
  const Q = { A: [20, 150], B: [150, 190], C: [250, 128], D: [130, 20] }, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], I = m(Q.B, Q.C), J = m(Q.D, I);
  const TETRAEDRE = fig('Tétraèdre ABCD en perspective, D est en haut. L\'arête [AC], cachée, est en pointillés. I est le milieu de [BC] et J est le milieu de [DI].',
    L(...Q.A, ...Q.C, { d: '5 4', c: C.gris, w: 1.6 }) + ['AB', 'BC', 'AD', 'BD', 'CD'].map((e) => L(...Q[e[0]], ...Q[e[1]])).join('') + L(...Q.D, ...I, { c: C.bleu }) + fleche(Q.A, J, { c: C.rouge, w: 3 })
    + point(I, C.bleu) + point(J, C.bleu) + Object.keys(Q).map((k) => nom(Q[k], k, [140, 115])).join('') + T(I[0] + 8, I[1] + 18, 'I', { c: C.bleu }) + T(J[0] + 13, J[1] + 2, 'J', { c: C.bleu, h: 1 }));

  // Théorème du toit
  const TOIT = fig('Toit à deux pans, vu en perspective. Le pan de devant contient la droite d1, le long de la gouttière de devant. Le pan de derrière contient la droite d2, le long de l\'autre gouttière. Les deux pans se coupent suivant le faîtage, noté Δ. Les trois droites sont parallèles.',
    polygone([[95, 95], [285, 95], [245, 35], [55, 35]], { fond: C.orange, f: 0.15, c: C.gris, w: 1.2, d: '5 4' }) + polygone([[20, 145], [210, 145], [245, 35], [55, 35]], { fond: C.bleu, f: 0.2, c: C.gris, w: 1.2 })
    + L(20, 145, 210, 145, { c: C.bleu, w: 3.4 }) + L(95, 95, 285, 95, { c: C.orange, w: 3.4 }) + L(55, 35, 245, 35, { c: C.rouge, w: 3.4 })
    + T(115, 165, 'd₁', { c: C.bleu }) + T(298, 100, 'd₂', { c: C.orange }) + T(150, 24, 'Δ', { c: C.rouge }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TG1'] || {};
  window.MATHS_COURSES['TG1'] = {
    title: 'TG1 : Vecteurs, droites et plans dans l\'espace',
    domain: 'Géométrie de l\'Espace',
    intro: r`Deux drones volent en ligne droite. Vues du sol, leurs trajectoires se croisent. Se coupent-elles vraiment ?

**La question du chapitre :** comment décrire une droite ou un plan de l'espace par le calcul, et savoir s'ils se rencontrent ?`,
    prerequis: [
      { id: '2G2', pour: 'relation de Chasles, coordonnées d\'un vecteur, vecteurs colinéaires' },
      { id: '2G3', pour: 'vecteur directeur d\'une droite, système de deux équations' }
    ],
    objectives: [
      'Utiliser les vecteurs et les translations de l\'espace.',
      'Décomposer un vecteur, sur une figure ou avec des coordonnées.',
      'Reconnaître des vecteurs coplanaires, une base.',
      'Écrire et exploiter une représentation paramétrique de droite.',
      'Étudier la position relative de droites et de plans.'
    ],
    keyPoints: [
      {
        title: '1. Vecteurs de l\'espace et translations',
        content: r`Un vecteur a une direction, un sens et une longueur (sa **norme**). Les règles du plan restent vraies.

:::definition Translation
La **translation** de vecteur $\vec{u}$ associe à tout point $M$ l'unique point $M'$ tel que $\overrightarrow{MM'} = \vec{u}$.
:::

:::propriete
• $\overrightarrow{AB} = \overrightarrow{CD}$ si et seulement si $ABDC$ est un parallélogramme, éventuellement aplati.
• **Relation de Chasles :** $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.
:::

` + CHEMIN + r`

:::exemple
On suit les arêtes : $\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$.

La translation de vecteur $\overrightarrow{AD}$ transforme $F$ en $G$, car $\overrightarrow{FG} = \overrightarrow{AD}$.
:::`
      },
      {
        title: '2. Vecteurs colinéaires, vecteurs coplanaires',
        content: r`Une **combinaison linéaire** de $\vec{u}$ et $\vec{v}$ est un vecteur $a\vec{u} + b\vec{v}$, avec $a$ et $b$ réels.

:::definition
• Deux vecteurs sont **colinéaires** si l'un est le produit de l'autre par un réel.
• Trois vecteurs sont **coplanaires** si, tracés à partir d'un même point, ils sont dans un même plan.
:::

:::propriete
Si $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires, alors $\vec{u}$, $\vec{v}$, $\vec{w}$ sont coplanaires si et seulement s'il existe des réels $a$ et $b$ tels que $\vec{w} = a\vec{u} + b\vec{v}$.
:::

:::exemple
Dans le cube, $\overrightarrow{BG} = \overrightarrow{AD} + \overrightarrow{AE}$. Ces trois vecteurs sont donc coplanaires, bien que non colinéaires deux à deux.
:::

Trois points $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.`
      },
      {
        title: '3. Bases, repères et coordonnées',
        content: r`:::definition
Trois vecteurs $\vec{\imath}$, $\vec{\jmath}$, $\vec{k}$ **non coplanaires** forment une **base** de l'espace. Avec un point $O$, on obtient un **repère**.
:::

:::propriete Admise
Tout vecteur s'écrit d'une seule façon $x\vec{\imath} + y\vec{\jmath} + z\vec{k}$. Ses coordonnées sont $(x ; y ; z)$.
:::

Un point $M$ a les coordonnées de $\overrightarrow{OM}$ : abscisse, ordonnée et **cote**.
• $\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$ ;
• image par la translation de vecteur $\vec{u}$ : on ajoute les coordonnées de $\vec{u}$ à celles du point ;
• milieu de $[AB]$ : on prend la moyenne des coordonnées de $A$ et de $B$.

` + TETRAEDRE + r`

:::exemple Lire une décomposition
$I$ est le milieu de $[BC]$ : $\overrightarrow{AI} = \dfrac{1}{2}\overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AC}$.

$J$ est le milieu de $[DI]$ : $\overrightarrow{AJ} = \dfrac{1}{2}\overrightarrow{AD} + \dfrac{1}{2}\overrightarrow{AI}$. Dans la base $(\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD})$, $\overrightarrow{AJ}$ a donc pour coordonnées $\left(\dfrac{1}{4} ; \dfrac{1}{4} ; \dfrac{1}{2}\right)$.
:::`
      },
      {
        title: '4. Décrire un plan',
        content: r`:::propriete
Soit $\vec{u}$ et $\vec{v}$ deux vecteurs **non colinéaires**. Le plan passant par $A$ et dirigé par $\vec{u}$ et $\vec{v}$ est formé des points $M$ tels que $\overrightarrow{AM} = s\vec{u} + t\vec{v}$, avec $s$ et $t$ réels.
:::

$\vec{u}$ et $\vec{v}$ donnent la **direction** du plan. Trois points $A$, $B$, $C$ non alignés définissent le plan $(ABC)$, dirigé par $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

:::exemple
Le plan passant par $A(1 ; 1 ; 0)$ et dirigé par $\vec{u}(1 ; 0 ; 2)$ et $\vec{v}(0 ; 1 ; 1)$ contient $M(3 ; 0 ; 3)$ : on vérifie que $\overrightarrow{AM} = 2\vec{u} - \vec{v}$.
:::

:::remarque Pour aller plus loin
Une représentation paramétrique de ce plan est $x = 1 + s$, $y = 1 + t$, $z = 2s + t$.
:::`
      },
      {
        title: '5. Représentation paramétrique d\'une droite',
        content: r`On part de $A$ et on avance de $t$ fois $\vec{u}$.

` + PARAMETRE + r`

:::propriete
La droite passant par $A(x_A ; y_A ; z_A)$ et de vecteur directeur $\vec{u}(a ; b ; c)$ est formée des points $M$ tels que $\overrightarrow{AM} = t\vec{u}$ :
$$\begin{cases} x = x_A + at \\ y = y_A + bt \\ z = z_A + ct \end{cases} \quad (t \in \mathbb{R})$$
:::

:::exemple
Soit $d$ : $x = 5 - 2t$, $y = 3$, $z = -4 + t$.
• $d$ passe par $A(5 ; 3 ; -4)$ et est dirigée par $\vec{u}(-2 ; 0 ; 1)$ : il n'y a pas de $t$ dans $y$, donc $b = 0$.
• Le plan $(xOy)$ est formé des points de cote nulle. $-4 + t = 0$ donne $t = 4$ : $d$ le coupe en $(-3 ; 3 ; 0)$.
:::

:::question Une droite a-t-elle une seule représentation paramétrique ?
Non, une infinité : on peut changer de point de départ, ou de vecteur directeur ($-2\vec{u}$ par exemple).
:::`
      },
      {
        title: '6. Deux droites : trois situations',
        content: r`` + POSITIONS + r`

| Dans ce cube | Un point commun ? | Position |
|---|---|---|
| $(AB)$ et $(HG)$ | aucun | parallèles |
| $(AB)$ et $(BF)$ | un seul, $B$ | sécantes |
| $(AB)$ et $(DH)$ | aucun | non coplanaires |

:::propriete
• Vecteurs directeurs **colinéaires** : droites **parallèles** (strictement, ou confondues).
• Vecteurs directeurs **non colinéaires** : droites **sécantes** si elles ont un point commun, sinon **non coplanaires** : aucun plan ne les contient toutes les deux.
:::

:::question Sur le dessin, $(DH)$ et $(EF)$ se croisent. Sont-elles sécantes ?
Non : $(DH)$ est derrière, $(EF)$ est devant.
:::

:::attention Deux droites, deux paramètres
Deux drones peuvent passer au même endroit à des instants différents. Un point commun peut donc avoir deux paramètres différents, $t$ et $s$.
:::`
      },
      {
        title: '7. Une droite et un plan',
        content: r`:::propriete
Une droite dirigée par $\vec{w}$ est **parallèle** au plan dirigé par $\vec{u}$ et $\vec{v}$ si et seulement si $\vec{u}$, $\vec{v}$, $\vec{w}$ sont coplanaires. Sinon, elle le coupe en **un seul point**.
:::

Une droite parallèle au plan est **incluse** dedans si l'un de ses points y est. Sinon, elle est **strictement parallèle** : aucun point commun.

:::exemple Dans le cube, avec la face $ABCD$
• $(BD)$ est incluse dans le plan $(ABC)$.
• $(FH)$ est strictement parallèle à $(ABC)$, car $\overrightarrow{FH} = \overrightarrow{BD}$ et $F$ n'est pas dans ce plan.
• $(BH)$ coupe $(ABC)$ en $B$.
:::`
      },
      {
        title: '8. Deux plans, et le théorème du toit',
        content: r`:::propriete
• Deux plans dirigés par les mêmes vecteurs non colinéaires $\vec{u}$ et $\vec{v}$ sont **parallèles**. Deux plans non parallèles sont **sécants** suivant une droite.
• Un plan coupe deux plans parallèles suivant deux droites parallèles.
:::

:::theoreme Théorème du toit
Si deux plans sécants contiennent respectivement deux droites parallèles $d_1$ et $d_2$, alors leur droite d'intersection $\Delta$ est parallèle à $d_1$ et à $d_2$.
:::

` + TOIT + r`

:::demonstration
1. Soit $\vec{u}$ un vecteur directeur de $d_1$ et de $d_2$, et $\vec{w}$ un vecteur directeur de $\Delta$.
2. Chaque plan contient $\Delta$ et une droite dirigée par $\vec{u}$. Si $\vec{u}$ et $\vec{w}$ n'étaient pas colinéaires, ils dirigeraient les deux plans, qui seraient parallèles : impossible.
3. Donc $\vec{u}$ et $\vec{w}$ sont colinéaires, et les trois droites sont parallèles.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Écrire la représentation paramétrique d\'une droite $(AB)$',
        example: r`Soit $A(2 ; 5 ; -1)$ et $B(4 ; 1 ; 5)$. Donner une représentation paramétrique de $(AB)$. Le point $C(1 ; 7 ; -4)$ est-il sur $(AB)$ ?`,
        steps: [
          r`**Calculer un vecteur directeur.** $\overrightarrow{AB}(2 ; -4 ; 6)$, ou plus simple $\vec{u}(1 ; -2 ; 3)$.`,
          r`**Écrire le système.** Le point $A$, puis $\vec{u}$ devant $t$ :
$$\begin{cases} x = 2 + t \\ y = 5 - 2t \\ z = -1 + 3t \end{cases} \quad (t \in \mathbb{R})$$`,
          r`**Tester le point.** $2 + t = 1$ donne $t = -1$. Alors $5 - 2t = 7$ et $-1 + 3t = -4$ : les trois coordonnées conviennent, donc $C \in (AB)$.`
        ]
      },
      {
        title: 'Méthode : Étudier la position relative de deux droites',
        example: r`Soit $d_1$ : $x = 1 + t$, $y = 2t$, $z = 2 - t$ et $d_2$ : $x = -2 + 2s$, $y = 2$, $z = -1 + s$. Étudier leur position.`,
        steps: [
          r`**Comparer les vecteurs directeurs.** $\vec{u}(1 ; 2 ; -1)$ et $\vec{v}(2 ; 0 ; 1)$ ne sont pas colinéaires : les droites ne sont pas parallèles. (Sinon, on testerait un point de $d_1$ dans $d_2$.)`,
          r`**Chercher un point commun, avec deux paramètres.** $1 + t = -2 + 2s$, $2t = 2$ et $2 - t = -1 + s$.`,
          r`**Résoudre deux équations.** La 2e donne $t = 1$, puis la 1re donne $s = 2$.`,
          r`**Tester la troisième, puis conclure.** $2 - t = 1$ et $-1 + s = 1$ : elle est vraie. Les droites sont sécantes en $(2 ; 2 ; 1)$. Si elle était fausse, elles seraient non coplanaires.`
        ]
      },
      {
        title: 'Méthode : Démontrer que quatre points sont coplanaires',
        example: r`Soit $A(1 ; 0 ; 0)$, $B(0 ; 1 ; 0)$, $C(0 ; 0 ; 1)$ et $D(1 ; 1 ; -1)$. Sont-ils coplanaires ?`,
        steps: [
          r`**Calculer trois vecteurs de même origine.** $\overrightarrow{AB}(-1 ; 1 ; 0)$, $\overrightarrow{AC}(-1 ; 0 ; 1)$, $\overrightarrow{AD}(0 ; 1 ; -1)$. Les deux premiers ne sont pas colinéaires.`,
          r`**Chercher une combinaison linéaire.** $\overrightarrow{AD} = a\overrightarrow{AB} + b\overrightarrow{AC}$ donne $0 = -a - b$, $1 = a$ et $-1 = b$.`,
          r`**Vérifier l'équation restante.** $-a - b = -1 + 1 = 0$ : c'est vrai.`,
          r`**Conclure.** Les trois vecteurs sont coplanaires, donc les quatre points aussi. (Une coordonnée inconnue $m$ se calcule avec l'équation restante.)`
        ]
      },
      {
        title: 'Méthode : Montrer que trois vecteurs forment une base et décomposer un vecteur',
        example: r`On donne $\vec{u}(1 ; 0 ; 1)$, $\vec{v}(0 ; 1 ; 1)$, $\vec{w}(1 ; 1 ; 0)$ et $\vec{e}(3 ; 1 ; 2)$. Montrer que $(\vec{u}, \vec{v}, \vec{w})$ est une base, puis y décomposer $\vec{e}$.`,
        steps: [
          r`**Montrer qu'ils ne sont pas coplanaires.** $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. $\vec{w} = a\vec{u} + b\vec{v}$ donnerait $a = 1$, $b = 1$ et $a + b = 0$ : impossible.`,
          r`**Écrire le système.** $\vec{e} = x\vec{u} + y\vec{v} + z\vec{w}$ donne $x + z = 3$, $y + z = 1$ et $x + y = 2$.`,
          r`**Résoudre.** $x - y = 2$ (1re ligne moins la 2e) et $x + y = 2$, donc $x = 2$, $y = 0$ et $z = 1$.`,
          r`**Conclure et vérifier.** $\vec{e} = 2\vec{u} + \vec{w}$. On contrôle les trois coordonnées.`
        ]
      },
      {
        title: 'Méthode : Trouver le point commun d\'une droite et d\'un plan',
        example: r`Le plan $\mathcal{P}$ passe par $A(0 ; 1 ; 0)$ et est dirigé par $\vec{u}(1 ; 1 ; 0)$ et $\vec{v}(0 ; 1 ; 1)$. Soit $d$ : $x = t$, $y = 0$, $z = 1 + t$. Où $d$ coupe-t-elle $\mathcal{P}$ ?`,
        steps: [
          r`**Prendre un point $M$ de $d$.** $M(t ; 0 ; 1 + t)$, donc $\overrightarrow{AM}(t ; -1 ; 1 + t)$.`,
          r`**Traduire $M \in \mathcal{P}$.** $\overrightarrow{AM} = a\vec{u} + b\vec{v}$ donne $t = a$, $-1 = a + b$ et $1 + t = b$.`,
          r`**Résoudre.** $-1 = t + (1 + t)$, donc $t = -1$.`,
          r`**Conclure.** $d$ coupe $\mathcal{P}$ en $(-1 ; 0 ; 0)$. Sans solution, $d$ serait strictement parallèle à $\mathcal{P}$ ; si tout réel $t$ convenait, elle serait incluse dans $\mathcal{P}$.`
        ]
      }
    ],
    traps: [
      r`Deux droites qui ne se coupent pas ne sont pas forcément parallèles : dans l'espace, elles peuvent être **non coplanaires**.`,
      r`Deux équations vérifiées sur trois ne suffisent pas : il faut vérifier **les trois**.`,
      r`Un croisement sur un dessin ne prouve pas que deux droites sont sécantes.`
    ],
    recap: [
      r`Trois vecteurs **coplanaires** : $\vec{w} = a\vec{u} + b\vec{v}$, si $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. Non coplanaires, ils forment une **base**.`,
      r`**Droite** : un point et un vecteur directeur, $\overrightarrow{AM} = t\vec{u}$.`,
      r`**Plan** : un point et deux vecteurs non colinéaires, $\overrightarrow{AM} = s\vec{u} + t\vec{v}$.`,
      r`**Deux droites** : parallèles, sécantes ou non coplanaires.`,
      r`**Droite et plan** : parallèles, ou un point commun. **Deux plans** : parallèles, ou une droite commune.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
