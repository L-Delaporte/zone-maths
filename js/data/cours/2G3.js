/**
 * Cours 2G3 : droites du plan, équations réduites et cartésiennes. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Écritures abrégées, remplacées par la fonction V : @AB (vecteur AB), @u (vecteur u), #(3|-2) (coordonnées en colonne).
 */
(function () {
  const { C, repere, T, L } = window.MathsGenerators.atelierFigures;
  const V = (s) => s.replace(/@([A-Z]'?[A-Z]'?)/g, (_, n) => `\\overrightarrow{${n}}`).replace(/@([a-z])/g, (_, n) => `\\vec{${n}}`)
    .replace(/#\(([^|]*)\|([^)]*)\)/g, (_, x, y) => `\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}`);
  const r = (...a) => V(String.raw(...a));
  const AIDE = { c: C.orange, w: 2, d: '5 4' };

  // Une droite, deux vecteurs directeurs
  const DIRECTEUR = repere({ x: [-3, 6], y: [-3, 4], l: 280, norme: true, pasX: 1, pasY: 1,
    courbes: [{ f: (x) => (2 * x - 1) / 3, nom: 'd', c: C.gris }], points: [[-1, -1, 'A'], [2, 1, 'B']], vecteurs: [[[-1, -1], [2, 1], 'u', C.bleu], [[5, 0], [2, -2], 'v', C.vert]],
    dit: 'Repère orthonormé. La droite d passe par A(−1 ; −1) et B(2 ; 1). Le vecteur u va de A à B : il avance de 3 et monte de 2. Le vecteur v est dessiné à côté de la droite, de (5 ; 0) à (2 ; −2) : il recule de 3 et descend de 2. Il est parallèle à d.' });

  // Pente et ordonnée à l'origine
  const PENTE = repere({ x: [-2, 6], y: [-3, 4], l: 280, norme: true, pasX: 1, pasY: 1,
    courbes: [{ f: (x) => 3 * x / 4 - 1, nom: 'd', c: C.bleu }], points: [[0, -1, 'E'], [4, 2, 'F']],
    plus: ({ X, Y }) => L(X(0), Y(-1), X(4), Y(-1), AIDE) + L(X(4), Y(-1), X(4), Y(2), AIDE) + T(X(2), Y(-1) + 17, '+4', { c: C.orange, g: 700, h: 1 }) + T(X(4) + 15, Y(0.5) + 5, '+3', { c: C.orange, g: 700, h: 1 }),
    dit: 'Repère orthonormé. La droite d passe par E(0 ; −1) et F(4 ; 2). En pointillés : de E à F, on avance de 4 vers la droite, puis on monte de 3.' });

  // Deux droites sécantes
  const CROISEMENT = repere({ x: [-2, 6], y: [-3, 4], l: 280, norme: true, pasX: 1, pasY: 1,
    courbes: [{ f: (x) => 2 * x - 2, nom: 'd', c: C.bleu }, { f: (x) => 3 - x / 2, nom: 'd\'', c: C.vert }], points: [[2, 2, 'K', C.rouge]],
    dit: 'Repère orthonormé. La droite d passe par (0 ; −2) et (1 ; 0) : elle monte. La droite d\' passe par (0 ; 3) et (4 ; 1) : elle descend. Elles se coupent au point K(2 ; 2).' });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2G3'] || {};
  window.MATHS_COURSES['2G3'] = {
    title: '2G3 : Droites du plan, équations cartésiennes et réduites',
    domain: 'Géométrie',
    intro: r`Deux tours de guet aperçoivent la même fumée. Chacune connaît seulement la direction dans laquelle elle la voit. Sur la carte, deux droites se croisent : le feu est là.

**La question du chapitre :** comment décrire une droite par une équation, puis trouver par le calcul où deux droites se coupent ?`,
    prerequis: [
      { id: 'Org3', pour: 'fonctions affines et droites' },
      { id: '2G2', pour: 'vecteurs colinéaires et déterminant' },
      { id: '2N4', pour: 'résoudre une équation du premier degré' }
    ],
    objectives: [
      'Donner un vecteur directeur et la pente d\'une droite.',
      'Lire une équation réduite sur un graphique.',
      'Déterminer une équation de droite avec deux points, un point et un vecteur directeur, ou un point et la pente.',
      'Tracer une droite à partir de son équation.',
      'Dire si un point est sur une droite, si trois points sont alignés.',
      'Dire si deux droites sont parallèles, confondues ou sécantes.',
      'Calculer un point d\'intersection et le vérifier.'
    ],
    keyPoints: [
      {
        title: '1. Donner la direction d\'une droite : le vecteur directeur',
        content: r`:::idee
Pour décrire une droite, un point et une direction suffisent. Un vecteur donne la direction.
:::

:::definition Vecteur directeur
$A$ et $B$ sont deux points distincts d'une droite $d$. Un **vecteur directeur** de $d$ est un vecteur **non nul** colinéaire à $@AB$.
:::

` + DIRECTEUR + r`

:::exemple
$@u = @AB$ a pour coordonnées $#(3|2)$ : il dirige $d$. $@v#(-3|-2)$ aussi, car $@v = -@u$. Le sens et la longueur ne comptent pas.
:::

:::question Une droite a-t-elle un seul vecteur directeur ?
Non, une infinité : $#(3|2)$, $#(6|4)$, $#(-3|-2)$… Ils sont tous colinéaires.
:::`
      },
      {
        title: '2. Mesurer l\'inclinaison : la pente',
        content: r`:::definition Pente, ou coefficient directeur
$A$ et $B$ sont deux points distincts d'une droite $d$ **non verticale** (non parallèle à l'axe des ordonnées). La **pente** de $d$ est
$$m = \frac{y_B - y_A}{x_B - x_A}$$
C'est la variation de $y$ quand $x$ augmente de $1$.
:::

` + PENTE + r`

:::exemple
De $E$ à $F$, on avance de $4$ et on monte de $3$ : $m = \dfrac{3}{4}$. Quand $x$ augmente de $1$, $y$ augmente de $0{,}75$.
:::

:::propriete Pente et vecteur directeur
• Si $#(\alpha|\beta)$ dirige $d$, avec $\alpha \neq 0$, alors $m = \dfrac{\beta}{\alpha}$.
• Si $d$ a pour pente $m$, alors $#(1|m)$ dirige $d$.
:::

Les vecteurs directeurs sont proportionnels : leur quotient $\dfrac{\beta}{\alpha}$ est toujours le même. On trouve donc $m$ avec deux points **quelconques** de $d$.

• $m > 0$ : la droite monte ; $m < 0$ : elle descend ; $m = 0$ : elle est horizontale.
• Une pente de $6\,\%$ signifie $m = 0{,}06$ : $6$ m de dénivelé pour $100$ m à l'horizontale.

:::question $#(2|10)$ dirige $d$. La pente est-elle $\dfrac{2}{10}$ ?
Non : $m = \dfrac{10}{2} = 5$. Le déplacement vertical est en haut.
:::`
      },
      {
        title: '3. L\'équation réduite $y = mx + p$',
        content: r`:::theoreme
Toute droite non verticale a une **unique** équation de la forme $y = mx + p$ : son **équation réduite**.
• $m$ est la pente ;
• $p$ est l'**ordonnée à l'origine** : la droite coupe l'axe des ordonnées en $(0 ; p)$.
:::

:::exemple Lire l'équation sur la figure précédente
La droite coupe l'axe des ordonnées en $E(0 ; -1)$, donc $p = -1$. On a lu $m = \dfrac{3}{4}$. Donc $d : y = \dfrac{3}{4}x - 1$.
:::

Un point est sur la droite si, et seulement si, ses coordonnées **vérifient** l'équation. $F(4 ; 2)$ est sur $d$, car $\dfrac{3}{4} \times 4 - 1 = 2$.

| Droite | Équation | Pente |
|---|---|---|
| parallèle à l'axe des abscisses | $y = k$ | $0$ |
| parallèle à l'axe des ordonnées | $x = k$ | aucune |
| les autres | $y = mx + p$ | $m \neq 0$ |

Avec un point $A$ de $d$ et la pente, on obtient $y = m(x - x_A) + y_A$. Ainsi, quel que soit $m$, la droite $y = m(x - 5) + 4$ passe par $(5 ; 4)$.

:::question Pourquoi une droite verticale n'a-t-elle pas de pente ?
Tous ses points ont la même abscisse : $x_B - x_A = 0$, et on ne divise pas par $0$.
:::`
      },
      {
        title: '4. L\'équation cartésienne $ax + by + c = 0$',
        content: r`Cette forme convient à **toutes** les droites, même verticales.

:::theoreme
• Toute droite a une équation $ax + by + c = 0$, avec $(a ; b) \neq (0 ; 0)$.
• Réciproquement, une telle équation est celle d'une droite, de vecteur directeur $@u#(-b|a)$.
:::

:::exemple
$d : 2x + 7y - 3 = 0$. Ici $a = 2$ et $b = 7$ : $@u#(-7|2)$ dirige $d$.
:::

:::demonstration avec le déterminant
**Sens direct.** $d$ passe par $A$ et a pour vecteur directeur $@u#(\alpha|\beta)$.

1. $M(x ; y)$ est sur $d$ si, et seulement si, $@AM$ et $@u$ sont colinéaires.
2. Cela équivaut à $\det(@AM, @u) = 0$, soit $\beta(x - x_A) - \alpha(y - y_A) = 0$.
3. On développe : $\beta x - \alpha y + (\alpha y_A - \beta x_A) = 0$.
4. C'est la forme voulue, avec $a = \beta$ et $b = -\alpha$. Comme $@u \neq \vec{0}$, $a$ et $b$ ne sont pas tous deux nuls.

**Réciproque.** On part de $ax + by + c = 0$.

1. Un point $A$ vérifie l'équation : $\left(0 ; -\dfrac{c}{b}\right)$ si $b \neq 0$, sinon $\left(-\dfrac{c}{a} ; 0\right)$. Donc $c = -ax_A - by_A$.
2. L'équation devient $a(x - x_A) + b(y - y_A) = 0$.
3. C'est $\det(@AM, @u) = 0$ avec $@u#(-b|a)$ : c'est la droite passant par $A$ et dirigée par $@u$.
:::

:::question Pourquoi $(-b ; a)$ et pas $(a ; b)$ ?
La droite $x - 2y = 0$ passe par $(0 ; 0)$ et $(2 ; 1)$. Elle est dirigée par $#(2|1)$ : c'est $#(-b|a)$, et non $#(1|-2)$.
:::`
      },
      {
        title: '5. Passer d\'une forme à l\'autre',
        content: r`:::propriete
Si $b \neq 0$, on isole $y$ : la pente de la droite $ax + by + c = 0$ est $m = -\dfrac{a}{b}$.
:::

:::exemple
$5x + 2y - 8 = 0$ donne $2y = -5x + 8$, puis $y = -\dfrac{5}{2}x + 4$ : $m = -\dfrac{5}{2}$ et $p = 4$.
:::

Multiplier une équation par un nombre non nul ne change pas ses solutions. Une droite a donc une **infinité** d'équations cartésiennes, toutes proportionnelles : $x - 3y + 2 = 0$ et $-2x + 6y - 4 = 0$ décrivent la même droite.

:::question $x - 3y + 2 = 0$ et $2x - 6y + 2 = 0$ : la même droite ?
Non. On a doublé $a$ et $b$, mais pas $c$. Le point $(1 ; 1)$ vérifie la première équation, pas la seconde.
:::`
      },
      {
        title: '6. Deux droites : parallèles ou sécantes ?',
        content: r`:::propriete
$d : ax + by + c = 0$ et $d' : a'x + b'y + c' = 0$ sont parallèles si, et seulement si, $ab' - a'b = 0$. Sinon, elles sont **sécantes** : elles ont un seul point commun.
:::

Parallèles veut dire : $#(-b|a)$ et $#(-b'|a')$ sont colinéaires. Pour $x - 3y + 2 = 0$ et $2x - 6y + 2 = 0$ :
$$1 \times (-6) - 2 \times (-3) = 0$$

Avec les équations réduites $y = mx + p$ et $y = m'x + p'$ :

| Pentes | Ordonnées à l'origine | Position |
|---|---|---|
| $m \neq m'$ | quelconques | sécantes |
| $m = m'$ | $p \neq p'$ | strictement parallèles |
| $m = m'$ | $p = p'$ | confondues |

:::exemple Trouver $k$ pour que $y = (3k - 1)x + 2$ soit parallèle à $y = 5x$
Il faut la même pente : $3k - 1 = 5$, donc $k = 2$.
:::`
      },
      {
        title: '7. Où deux droites se coupent-elles ?',
        content: r`` + CROISEMENT + r`

Le point d'intersection $K$ est sur les deux droites : ses coordonnées vérifient les **deux** équations. On lit $K(2 ; 2)$. Le calcul le confirme :

:::exemple $d : y = 2x - 2$ et $d' : y = -\dfrac{1}{2}x + 3$
Au point $K$, les ordonnées sont égales : $2x - 2 = -\dfrac{1}{2}x + 3$. Donc $\dfrac{5}{2}x = 5$, d'où $x = 2$, puis $y = 2 \times 2 - 2 = 2$.
:::

**Avec les axes.** Sur l'axe des ordonnées, $x = 0$ ; sur l'axe des abscisses, $y = 0$. La droite $d$ coupe donc l'axe des abscisses quand $2x - 2 = 0$, au point $(1 ; 0)$.

:::remarque Pour aller plus loin : les systèmes
Chercher les couples $(x ; y)$ qui vérifient deux équations à la fois, c'est résoudre un **système**. Il a une solution si les droites sont sécantes, aucune si elles sont strictement parallèles, une infinité si elles sont confondues.
:::`
      },
      {
        title: '8. Avec Python',
        content: r`Cette fonction donne $m$ et $p$ pour la droite $(AB)$ :

` + String.raw`~~~python
def reduite(xA, yA, xB, yB):
    if xA == xB:
        return "verticale"
    m = (yB - yA) / (xB - xA)
    p = yA - m * xA
    return m, p

print(reduite(2, 1, 6, 11))
~~~`.replace(/~~~/g, '\u0060\u0060\u0060') + r`

Elle affiche ${'`(2.5, -4.0)`'} : la droite a pour équation $y = 2{,}5x - 4$. Le test évite de diviser par $0$.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver l\'équation réduite d\'une droite passant par deux points',
        example: r`$A(-2 ; 7)$ et $B(4 ; -2)$. Déterminer l'équation réduite de $(AB)$.`,
        steps: [
          r`**Regarder les abscisses.** $-2 \neq 4$ : la droite n'est pas verticale. Si elles étaient égales à $k$, l'équation serait $x = k$.`,
          r`**Calculer la pente.** $m = \dfrac{-2 - 7}{4 - (-2)} = \dfrac{-9}{6} = -\dfrac{3}{2}$.`,
          r`**Utiliser un point pour trouver $p$.** $A$ est sur la droite : $7 = -\dfrac{3}{2} \times (-2) + p$, soit $7 = 3 + p$. Donc $p = 4$.`,
          r`**Contrôler avec l'autre point.** $y = -\dfrac{3}{2}x + 4$ et, pour $x = 4$, $y = -6 + 4 = -2$ : c'est bien l'ordonnée de $B$.`
        ]
      },
      {
        title: 'Méthode : Équation réduite avec un point et la pente (ou une parallèle)',
        example: r`Déterminer l'équation réduite de la droite $d$ parallèle à $y = -\dfrac{2}{3}x + 1$ et passant par $A(6 ; -1)$.`,
        steps: [
          r`**Donner la pente.** Deux droites parallèles ont la même pente : $m = -\dfrac{2}{3}$, donc $d : y = -\dfrac{2}{3}x + p$.`,
          r`**Utiliser le point.** $-1 = -\dfrac{2}{3} \times 6 + p = -4 + p$, donc $p = 3$.`,
          r`**Conclure.** $d : y = -\dfrac{2}{3}x + 3$. Un vecteur directeur est $#(3|-2)$.`
        ]
      },
      {
        title: 'Méthode : Équation cartésienne avec un point et un vecteur directeur',
        example: r`$d$ passe par $A(3 ; -2)$ et a pour vecteur directeur $@u#(5|4)$. Déterminer une équation cartésienne de $d$.`,
        steps: [
          r`**Traduire.** $M(x ; y)$ est sur $d$ si, et seulement si, $@AM#(x - 3|y + 2)$ et $@u$ sont colinéaires, c'est-à-dire $\det(@AM, @u) = 0$.`,
          r`**Calculer.** $4(x - 3) - 5(y + 2) = 0$, soit $4x - 5y - 22 = 0$.`,
          r`**Autre voie.** $-b = 5$ et $a = 4$ : l'équation est $4x - 5y + c = 0$. Avec $A$ : $12 + 10 + c = 0$, donc $c = -22$.`,
          r`**Contrôler.** $4 \times 3 - 5 \times (-2) - 22 = 0$ : $A$ est bien sur $d$.`
        ]
      },
      {
        title: 'Méthode : Tracer une droite à partir de son équation',
        example: r`Tracer $d_1 : y = -2x + 5$, $d_2 : 3x + 4y - 12 = 0$ et $d_3 : x = -3$.`,
        steps: [
          r`**Avec une équation réduite.** On place $(0 ; 5)$. La pente est $-2$ : on avance de $1$, on descend de $2$, et on place $(1 ; 3)$.`,
          r`**Avec une équation cartésienne.** On cherche deux points simples. Pour $x = 0$ : $4y = 12$, d'où $(0 ; 3)$. Pour $y = 0$ : $3x = 12$, d'où $(4 ; 0)$.`,
          r`**Avec $x = k$ ou $y = k$.** $d_3$ est parallèle à l'axe des ordonnées ; elle passe par $(-3 ; 0)$.`,
          r`**Contrôler avec un troisième point.** Pour $d_1$ et $x = 3$ : $y = -1$. Le point $(3 ; -1)$ est-il sur le tracé ?`
        ]
      },
      {
        title: 'Méthode : Dire si trois points sont alignés',
        example: r`$A(-4 ; 1)$, $B(2 ; 4)$ et $C(8 ; 6)$ sont-ils alignés ?`,
        steps: [
          r`**Calculer deux pentes, avec un point commun.** Pente de $(AB)$ : $\dfrac{4 - 1}{2 - (-4)} = \dfrac{3}{6} = \dfrac{1}{2}$. Pente de $(AC)$ : $\dfrac{6 - 1}{8 - (-4)} = \dfrac{5}{12}$.`,
          r`**Comparer.** $\dfrac{1}{2} \neq \dfrac{5}{12}$ : $(AB)$ et $(AC)$ n'ont pas la même direction.`,
          r`**Conclure.** Les points ne sont pas alignés. On peut aussi écrire l'équation de $(AB)$ et tester $C$.`
        ]
      },
      {
        title: 'Méthode : Calculer le point d\'intersection de deux droites',
        example: r`$d : y = 3x - 5$ et $d' : 2x + y - 10 = 0$.`,
        steps: [
          r`**Vérifier qu'elles sont sécantes.** $d'$ s'écrit $y = -2x + 10$. Les pentes $3$ et $-2$ sont différentes.`,
          r`**Remplacer $y$.** Dans l'équation de $d'$ : $2x + (3x - 5) - 10 = 0$, soit $5x = 15$ et $x = 3$.`,
          r`**Calculer l'autre coordonnée.** $y = 3 \times 3 - 5 = 4$.`,
          r`**Contrôler dans l'autre équation.** $2 \times 3 + 4 - 10 = 0$ : le point est $(3 ; 4)$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un système par combinaison (pour aller plus loin)',
        example: r`Résoudre le système $\begin{cases} 3x + 4y = 2 \\ 5x - 2y = 12 \end{cases}$`,
        steps: [
          r`**Préparer.** On multiplie la seconde équation par $2$ : $10x - 4y = 24$. Les termes en $y$ sont opposés.`,
          r`**Additionner.** $3x + 10x = 2 + 24$, soit $13x = 26$ et $x = 2$.`,
          r`**Remplacer.** $3 \times 2 + 4y = 2$, donc $4y = -4$ et $y = -1$.`,
          r`**Contrôler dans l'autre équation.** $5 \times 2 - 2 \times (-1) = 12$. La solution est le couple $(2 ; -1)$.`
        ]
      }
    ],
    traps: [
      r`Pente à l'envers : $\dfrac{x_B - x_A}{y_B - y_A}$ est faux. Les ordonnées sont **en haut**. Et on garde le même ordre des points en haut et en bas.`,
      r`Le vecteur directeur de $ax + by + c = 0$ est $(-b ; a)$, pas $(a ; b)$. Pour $4x - 3y + 1 = 0$, $b = -3$ : c'est $(3 ; 4)$.`,
      r`$x = 3$ est une droite **verticale**, pas horizontale : tous ses points ont pour abscisse $3$. Elle n'a ni pente ni équation réduite.`,
      r`Dans $2x + 3y - 6 = 0$, la pente n'est pas $2$ : ce $a$ n'est pas celui de $f(x) = ax + b$. On isole $y$ : $m = -\dfrac{2}{3}$.`
    ],
    recap: [
      r`**Vecteur directeur** de $(AB)$ : tout vecteur non nul colinéaire à $@AB$.`,
      r`**Pente** : $m = \dfrac{y_B - y_A}{x_B - x_A}$. Le vecteur $(1 ; m)$ dirige la droite.`,
      r`**Équation réduite** : $y = mx + p$, unique. Droite verticale : $x = k$, sans pente.`,
      r`**Équation cartésienne** : $ax + by + c = 0$, vecteur directeur $(-b ; a)$.`,
      r`**Parallèles** : même pente, ou $ab' - a'b = 0$.`,
      r`**Intersection** : on égale les ordonnées, puis on contrôle dans les deux équations.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
