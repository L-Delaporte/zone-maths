/**
 * Cours 1A1 : polynôme du second degré. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (...l) => '\n\n' + ['```python', ...l, '```'].join('\n') + '\n\n';
  const { C, L, T, fig, rect, ligne, point, repere } = window.MathsGenerators.atelierFigures;

  // La parabole de f(x) = x² − 2x − 3 : racines, sommet, axe de symétrie
  const PARABOLE = repere({
    x: [-2, 4], y: [-5, 3], pasX: 1, pasY: 1,
    courbes: [{ f: (x) => x * x - 2 * x - 3, nom: 'f' }],
    points: [[-1, 0, '', C.rouge], [3, 0, '', C.rouge], [1, -4, 'S', C.vert], [0, -3, '', C.encre]],
    plus: ({ X, Y }) => L(X(1), Y(-5), X(1), Y(3), { c: C.vert, d: '6 4', w: 1.8 }),
    dit: 'Parabole de la fonction f, tournée vers le haut. Elle coupe l\'axe des abscisses en −1 et en 3, et l\'axe des ordonnées en −3. Son point le plus bas est le sommet S(1 ; −4). La droite verticale d\'équation x = 1, en pointillés, est son axe de symétrie.'
  });

  // Compléter le carré : x² + 6x est un carré de côté x + 3 auquel il manque un coin d'aire 9
  const CARRE = fig('Grand carré de côté x + 3, partagé en quatre morceaux : un carré d\'aire x², deux rectangles d\'aire 3x, et un petit carré d\'aire 9, en pointillés, qui manque dans le coin.',
    rect(40, 30, 110, 110, { fond: C.bleu, f: 0.18, w: 1.6 }) + rect(150, 30, 48, 110, { fond: C.orange, f: 0.2, w: 1.6 }) + rect(40, 140, 110, 48, { fond: C.orange, f: 0.2, w: 1.6 }) + rect(150, 140, 48, 48, { d: '5 4', c: C.rouge, w: 1.8 })
    + T(95, 90, 'x²', { t: 18, c: C.bleu }) + T(174, 90, '3x', { t: 16, c: C.orange }) + T(95, 169, '3x', { t: 16, c: C.orange }) + T(174, 169, '9', { t: 16, c: C.rouge })
    + T(95, 20, 'x', { t: 16 }) + T(174, 20, '3', { t: 16 }) + T(26, 90, 'x', { t: 16 }) + T(26, 169, '3', { t: 16 }));

  // Six positions : une colonne par signe de Δ, une ligne par signe de a. Bleu au-dessus de l'axe, rouge au-dessous
  const volet = (x0, y0, a, s) => {
    const cx = x0 + 50, k = 0.036, up = a > 0 ? 1 : -1, axe = y0 + (a > 0 ? 40 : 22), Y = (t) => axe + up * (s - k * t * t), m = Math.sqrt((s + 40) / k), n = 40, pas = Array.from({ length: 2 * n + 1 }, (_, i) => m * (i - n) / n);
    const z = s > 0 ? Math.sqrt(s / k) : 0, arc = (l, c) => ligne(l.map((t) => [cx + t, Y(t)]), { c, w: 2.6 }), ext = a > 0 ? C.bleu : C.rouge, int = a > 0 ? C.rouge : C.bleu, g = a > 0 ? '+' : '−', i = a > 0 ? '−' : '+';
    const sg = (x, y, t, c) => T(x, y, t, { t: 18, g: 700, c }), h = axe + (a > 0 ? -8 : 20);
    return L(x0 + 2, axe, x0 + 98, axe, { c: C.encre, w: 1.6 })
      + (z ? arc(pas.filter((t) => t < -z).concat(-z), ext) + arc([-z].concat(pas.filter((t) => Math.abs(t) < z), z), int) + arc([z].concat(pas.filter((t) => t > z)), ext) + point([cx - z, axe], C.encre) + point([cx + z, axe], C.encre) + sg(cx, axe + (a > 0 ? -6 : 17), i, int) : arc(pas, ext) + (s === 0 ? point([cx, axe], C.encre) : ''))
      + sg(x0 + 8, h, g, ext) + sg(x0 + 92, h, g, ext);
  };
  const SIX = fig('Six paraboles. Première ligne, a positif, paraboles tournées vers le haut. Si Δ est positif, la courbe est au-dessus de l\'axe à l\'extérieur des deux racines et en dessous entre elles. Si Δ est nul, elle touche l\'axe en un point et reste au-dessus. Si Δ est négatif, elle est toujours au-dessus. Deuxième ligne, a négatif, paraboles tournées vers le bas : les signes sont tous contraires.',
    [[1, 0], [-1, 108]].map(([a, y]) => [18, 0, -14].map((s, i) => T(50 + 112 * i, y + 14, `a ${a > 0 ? '>' : '<'} 0, Δ ${'>=<'[i]} 0`, { t: 14, g: 700 }) + volet(112 * i, y + 22, a, s)).join('')).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['1A1'] || {};
  window.MATHS_COURSES['1A1'] = {
    title: '1A1 : Polynôme du second degré : forme canonique, racines et signe',
    domain: 'Analyse et Fonctions',
    intro: r`Un jet d'eau sort du sol, monte, puis retombe. À $x$ mètres de la buse, l'eau est à la hauteur $h(x) = -0{,}5x^2 + 3x$, en mètres. Où retombe-t-elle ? Jusqu'où monte-t-elle ?

La même hauteur s'écrit aussi $-0{,}5x(x - 6)$, et $-0{,}5(x - 3)^2 + 4{,}5$. La deuxième écriture montre que l'eau retombe à $6$ m. La troisième montre qu'elle monte à $4{,}5$ m.

**La question du chapitre :** comment passer d'une écriture à l'autre, et laquelle choisir pour répondre sans effort ?`,
    prerequis: [
      { id: '2N2', pour: 'développer, factoriser, identités remarquables' },
      { id: '2N4', pour: 'équation produit nul, tableau de signes d\'un produit' },
      { id: '2A2', pour: 'sens de variation, maximum et minimum' },
      { id: '2A3', pour: 'la fonction carré et sa courbe' }
    ],
    objectives: [
      'Lire les racines et le signe d\'un trinôme donné sous forme factorisée.',
      'Retrouver un trinôme à partir de ses racines, ou de son extremum, et d\'un point.',
      'Factoriser sans discriminant : facteur commun, identité remarquable, somme et produit, racine évidente.',
      'Compléter un carré pour obtenir une forme canonique, et en déduire l\'extremum.',
      'Calculer le discriminant et résoudre une équation du second degré.',
      'Donner le signe d\'un trinôme et résoudre une inéquation.',
      'Choisir la forme adaptée à la question posée.',
      'Employer contraposée, réciproque, condition nécessaire ou suffisante, négation.',
      'Raisonner par contraposée, par disjonction des cas, par l\'absurde.'
    ],
    keyPoints: [
      {
        title: '1. Un trinôme, trois écritures',
        content: r`:::definition Fonction polynôme du second degré
C'est une fonction qui s'écrit $f(x) = ax^2 + bx + c$, avec $a \neq 0$. L'expression $ax^2 + bx + c$ s'appelle un **trinôme**. Une **racine** de $f$ est une solution de l'équation $f(x) = 0$.
:::

Sa courbe est une **parabole**. Voici celle de $f(x) = x^2 - 2x - 3$.

` + PARABOLE + r`

Chaque écriture de $f(x)$ montre une partie de la figure.

| Forme | Écriture | Ce qu'on lit |
|---|---|---|
| développée | $x^2 - 2x - 3$ | $f(0) = -3$ |
| factorisée | $(x + 1)(x - 3)$ | racines $-1$ et $3$ |
| canonique | $(x - 1)^2 - 4$ | minimum $-4$, atteint en $1$ |

:::propriete Allure de la parabole
• Si $a > 0$, elle est tournée vers le haut. Si $a < 0$, elle est tournée vers le bas.
• Elle coupe l'axe des ordonnées à la hauteur $c$, car $f(0) = c$.
:::

:::remarque Pour aller plus loin : sommet et axe de symétrie
Le point le plus bas (ou le plus haut) s'appelle le **sommet** $S$. La droite verticale qui passe par $S$ est l'**axe de symétrie** : deux points de même hauteur sont à la même distance de cet axe.
:::

:::question Les trois écritures donnent-elles la même fonction ?
Oui. On le vérifie en développant : $(x + 1)(x - 3) = x^2 - 2x - 3$ et $(x - 1)^2 - 4 = x^2 - 2x + 1 - 4$.
:::`
      },
      {
        title: '2. Forme factorisée : racines et signe',
        content: r`:::propriete Racines
Si $f(x) = a(x - x_1)(x - x_2)$, les racines de $f$ sont $x_1$ et $x_2$ : un produit est nul si et seulement si l'un de ses facteurs est nul.
:::

:::exemple Signe de $f(x) = -2(x + 1)(x - 3)$
On étudie chaque facteur, puis on multiplie les signes.

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $-2$ | | $-$ | | $-$ | | $-$ | |
| $x + 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 3$ | | $-$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |
:::

À l'extérieur des racines, les deux parenthèses ont le même signe : $f(x)$ a le signe de $a$. Entre les racines, elles sont de signes contraires : $f(x)$ a le signe de $-a$.

:::propriete Trinômes de racines données
Les fonctions polynômes du second degré qui s'annulent en deux réels distincts $x_1$ et $x_2$ sont exactement les fonctions $x \mapsto a(x - x_1)(x - x_2)$, avec $a \neq 0$. Un point de plus sur la courbe donne $a$.
:::

:::question Quelles sont les racines de $(x - 4)(3x + 2)$ ?
$4$ et $-\dfrac{2}{3}$. On résout $x - 4 = 0$ et $3x + 2 = 0$ : inutile de développer.
:::`
      },
      {
        title: '3. Factoriser sans formule',
        content: r`:::methode Regarder avant de calculer
• **Pas de constante** : $x$ est en facteur. $3x^2 - 12x = 3x(x - 4)$.
• **Pas de terme en $x$** : différence de deux carrés. $x^2 - 49 = (x - 7)(x + 7)$.
• **Identité remarquable** : $x^2 - 10x + 25 = (x - 5)^2$.
:::

:::propriete Somme et produit des racines
Si $ax^2 + bx + c$ a deux racines $x_1$ et $x_2$ (distinctes ou égales) :
$$x_1 + x_2 = -\frac{b}{a} \qquad x_1x_2 = \frac{c}{a}$$
:::

:::demonstration On développe et on compare
1. $a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + ax_1x_2$.
2. On compare avec $ax^2 + bx + c$ : $b = -a(x_1 + x_2)$ et $c = ax_1x_2$.
3. On divise par $a$, qui n'est pas nul.
:::

:::exemple Racines entières trouvées de tête
Pour $x^2 - 9x + 14$, on cherche deux nombres de somme $9$ et de produit $14$ : ce sont $2$ et $7$. Donc $x^2 - 9x + 14 = (x - 2)(x - 7)$.
:::

:::exemple Racine évidente
On essaie $1$, $-1$, $2$, $-2$. Pour $3x^2 + 4x - 7$, on a $3 + 4 - 7 = 0$ : $1$ est racine. Le produit des racines vaut $-\dfrac{7}{3}$, donc l'autre racine est $-\dfrac{7}{3}$ :
$$3x^2 + 4x - 7 = 3(x - 1)\left(x + \frac{7}{3}\right)$$
:::

:::remarque Pour aller plus loin
• Deux nombres de somme $s$ et de produit $p$ sont les racines de $x^2 - sx + p$. On retrouve ainsi les côtés d'un rectangle dont on connaît le périmètre et l'aire.
• Un polynôme de degré $3$ qui s'annule en $1$ se factorise par $x - 1$. Par exemple, $x^3 - 7x + 6 = (x - 1)(x^2 + x - 6)$, et on termine avec le second degré. De même, $x^3 - 1 = (x - 1)(x^2 + x + 1)$, et $x^n - 1$ se factorise par $x - 1$.
:::`
      },
      {
        title: '4. Forme canonique : extremum et variations',
        content: r`:::idee
$x^2 + 6x$ est presque un carré. Que manque-t-il ?
:::

` + CARRE + r`

Il manque le coin d'aire $9$ pour former le carré de côté $x + 3$. Donc $x^2 + 6x = (x + 3)^2 - 9$. De même, pour tout réel $k$ :
$$x^2 + 2kx = (x + k)^2 - k^2$$

:::exemple Compléter le carré
$$\begin{aligned} 2x^2 - 8x + 3 &= 2(x^2 - 4x) + 3 \\ &= 2\left[(x - 2)^2 - 4\right] + 3 \\ &= 2(x - 2)^2 - 5 \end{aligned}$$
Le $-4$ est dans le crochet : il est multiplié par $2$.
:::

:::propriete Forme canonique
Tout trinôme s'écrit $f(x) = a(x - \alpha)^2 + \beta$, avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$. **Pour aller plus loin** : le sommet est $S(\alpha ; \beta)$, l'axe a pour équation $x = \alpha$.
:::

Un carré est positif ou nul. Si $a > 0$, $f(x)$ est donc toujours supérieur ou égal à $\beta$ : c'est un **minimum**. Si $a < 0$, c'est un **maximum**.

| $x$ | $-\infty$ | | $\alpha$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f(x)$ si $a > 0$ | | ↘ | $\beta$ | ↗ | |
| $f(x)$ si $a < 0$ | | ↗ | $\beta$ | ↘ | |

La dérivée donnera le même tableau (chapitre 1A3).

:::question Quel est le minimum de $f(x) = 3(x + 5)^2 - 2$ ?
$-2$, atteint en $-5$. On écrit $x + 5 = x - (-5)$, donc $\alpha = -5$. Le carré s'annule pour $x = -5$, pas pour $x = 5$.
:::

:::remarque Une parabole qui se déplace
La courbe de $x \mapsto f(x - m)$ s'obtient en décalant celle de $f$ de $m$ unités horizontalement, vers la droite si $m > 0$. La parabole d'équation $y = a(x - \alpha)^2 + \beta$ est donc celle de $y = ax^2$, déplacée pour que son sommet soit en $S(\alpha ; \beta)$.
:::`
      },
      {
        title: '5. Le discriminant : résoudre dans tous les cas',
        content: r`:::definition Discriminant
Le **discriminant** du trinôme $ax^2 + bx + c$ est le nombre $\Delta = b^2 - 4ac$.
:::

:::theoreme Racines et forme factorisée
• Si $\Delta > 0$, il y a **deux racines** :
$$x_1 = \frac{-b - \sqrt{\Delta}}{2a} \qquad x_2 = \frac{-b + \sqrt{\Delta}}{2a}$$
et le trinôme est égal à $a(x - x_1)(x - x_2)$.
• Si $\Delta = 0$, il y a **une seule racine**, dite double : $x_0 = -\dfrac{b}{2a}$. Le trinôme est égal à $a(x - x_0)^2$.
• Si $\Delta < 0$, il n'y a **aucune racine réelle**, et pas de forme factorisée dans $\mathbb{R}$.
:::

:::exemple Résoudre $2x^2 + 3x - 9 = 0$
$\Delta = 3^2 - 4 \times 2 \times (-9) = 9 + 72 = 81 > 0$ et $\sqrt{81} = 9$.
$$x_1 = \frac{-3 - 9}{4} = -3 \qquad x_2 = \frac{-3 + 9}{4} = \frac{3}{2}$$
Donc $2x^2 + 3x - 9 = 2(x + 3)\left(x - \dfrac{3}{2}\right)$.
:::

:::demonstration D'où viennent ces formules ?
1. On met $a$ en facteur, puis on complète le carré :
$$\begin{gathered} ax^2 + bx + c = a\left[x^2 + \frac{b}{a}x + \frac{c}{a}\right] \\ x^2 + \frac{b}{a}x = \left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} \end{gathered}$$
Or $\dfrac{c}{a} = \dfrac{4ac}{4a^2}$. Le trinôme est donc égal à :
$$a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right]$$
2. Comme $a \neq 0$, l'équation équivaut à $\left(x + \dfrac{b}{2a}\right)^2 = \dfrac{\Delta}{4a^2}$.
3. Si $\Delta < 0$, le membre de droite est négatif : un carré ne peut pas lui être égal. Aucune solution.
4. Si $\Delta = 0$, le carré est nul : $x = -\dfrac{b}{2a}$.
5. Si $\Delta > 0$, $\dfrac{\Delta}{4a^2}$ est le carré de $\dfrac{\sqrt{\Delta}}{2a}$. L'identité $A^2 - B^2 = (A - B)(A + B)$ donne :
$$a\left(x + \frac{b - \sqrt{\Delta}}{2a}\right)\left(x + \frac{b + \sqrt{\Delta}}{2a}\right)$$
Ce produit est nul pour $x = x_2$ et pour $x = x_1$. C'est aussi la forme factorisée.
:::

En Python, une fonction peut compter les racines :` + py('def nb_racines(a, b, c):', '    delta = b**2 - 4*a*c', '    if delta > 0:', '        return 2', '    elif delta == 0:', '        return 1', '    else:', '        return 0') + r`:::question Si $a$ et $c$ sont de signes contraires, combien y a-t-il de racines ?
Toujours deux. Le produit $ac$ est négatif, donc $-4ac > 0$ et $\Delta = b^2 - 4ac > 0$.
:::`
      },
      {
        title: '6. Signe d\'un trinôme et inéquations',
        content: r`Le signe de $f(x)$ se voit sur la parabole : positif au-dessus de l'axe des abscisses, négatif en dessous. Il n'y a que six positions possibles.

` + SIX + r`

:::theoreme Signe de $ax^2 + bx + c$
• Si $\Delta > 0$ : du signe de $a$ **à l'extérieur** des racines, du signe contraire **entre** les racines.
• Si $\Delta = 0$ : du signe de $a$, et nul en $x_0$ seulement.
• Si $\Delta < 0$ : du signe de $a$ pour tout réel $x$.
:::

:::exemple $\Delta < 0$ : un signe toujours le même
Pour $f(x) = -x^2 + 2x - 5$, $\Delta = 4 - 20 = -16 < 0$. Comme $a = -1$, $f(x) < 0$ pour tout réel $x$. L'inéquation $f(x) \leqslant 0$ a pour solutions tous les réels, et $f(x) > 0$ n'a aucune solution.
:::

:::question Si $\Delta$ est négatif, le trinôme est-il négatif ?
Pas toujours : c'est $a$ qui décide. $x^2 + 4$ a un discriminant négatif ($-16$), et il est toujours positif.
:::

:::exemple Comparer une parabole et une droite
Pour savoir quand $x^2 - 1 \leqslant 2x + 7$, on ramène tout d'un côté : $x^2 - 2x - 8 \leqslant 0$. Les racines sont $-2$ et $4$, et $a > 0$. Les solutions sont les réels de $[-2 ; 4]$. La parabole est sous la droite entre les abscisses de leurs deux points communs.
:::`
      },
      {
        title: '7. Choisir la forme utile',
        content: r`| Question | Forme à choisir |
|---|---|
| Image de $0$, résoudre $f(x) = c$ | développée |
| Racines, signe, $f(x) \geqslant 0$ | factorisée |
| Extremum, variations, résoudre $f(x) = k$ | canonique |

:::exemple Une fonction, quatre questions
Soit $f(x) = x^2 - 6x + 8 = (x - 2)(x - 4) = (x - 3)^2 - 1$.
• $f(x) = 8$ : avec la forme développée, $x^2 - 6x = 0$, soit $x(x - 6) = 0$. Solutions : $0$ et $6$.
• $f(x) = 3$ : avec la forme canonique, $(x - 3)^2 = 4$, donc $x - 3 = -2$ ou $x - 3 = 2$. Solutions : $1$ et $5$.
• $f(x) < 0$ : avec la forme factorisée, $S = ]2 ; 4[$.
• Plus petite valeur : avec la forme canonique, $-1$, atteinte en $3$.
:::

:::methode De tête, pour l'épreuve sans calculatrice
• $x^2 = 7$ a deux solutions : $-\sqrt{7}$ et $\sqrt{7}$. $x^2 = -7$ n'en a aucune.
• $x^2 < 16$ équivaut à $-4 < x < 4$.
• $x^2 \geqslant 7$ équivaut à $x \leqslant -\sqrt{7}$ ou $x \geqslant \sqrt{7}$.
:::

:::question Les racines sont $-3$ et $5$. Où l'extremum est-il atteint ?
En $\alpha = -\dfrac{b}{2a}$, la moitié de la somme des racines : $\dfrac{-3 + 5}{2} = 1$. L'extremum est $f(1)$.
:::`
      },
      {
        title: '8. Logique : dire exactement ce qui est vrai',
        content: r`:::definition Identité, équation, paramètre
• $x^2 - 6x + 8 = (x - 3)^2 - 1$ est une **identité** : elle est vraie pour tout réel $x$.
• $x^2 - 6x + 8 = 0$ est une **équation** : $x$ est l'**inconnue**, on cherche les valeurs qui conviennent.
• Dans $ax^2 + bx + c$, $x$ est la **variable** ; $a$, $b$ et $c$ sont des **paramètres**.
:::

:::definition Réciproque et contraposée
À partir de l'implication « si $A$, alors $B$ », on forme :
• la **réciproque** « si $B$, alors $A$ », qui peut être fausse ;
• la **contraposée** « si non $B$, alors non $A$ », toujours **équivalente** à l'implication.
:::

:::exemple
« Si $x > 5$, alors $x^2 > 25$ » est vraie.
• Contraposée, vraie aussi : « si $x^2 \leqslant 25$, alors $x \leqslant 5$ ».
• Réciproque, fausse : « si $x^2 > 25$, alors $x > 5$ ». Contre-exemple : $x = -6$.
:::

:::definition Condition suffisante, condition nécessaire
Quand « si $A$, alors $B$ » est vraie, $A$ est une condition **suffisante** pour $B$ ($A$ suffit), et $B$ est une condition **nécessaire** pour $A$ ($A$ est impossible sans $B$).
:::

:::exemple
« $c < 0$ » est suffisante pour que $x^2 + bx + c$ ait deux racines (partie 5). Elle n'est pas nécessaire : $x^2 - 6x + 8$ en a deux aussi. « $\Delta > 0$ » est nécessaire **et** suffisante.
:::

:::propriete Nier une proposition
• Le contraire de « **pour tout** réel $x$, $P(x)$ » est « **il existe** un réel $x$ tel que non $P(x)$ ».
• Le contraire de « **il existe** un réel $x$ tel que $P(x)$ » est « **pour tout** réel $x$, non $P(x)$ ».
Le contraire de « $> 0$ » est « $\leqslant 0$ ».
:::

:::question Que cache la phrase « si $x > 5$, alors $x^2 > 25$ » ?
Un « **pour tout** réel $x$ », sous-entendu. Un seul contre-exemple rendrait la phrase fausse.
:::`
      },
      {
        title: '9. Trois façons de raisonner',
        content: r`:::exemple Par contraposée
Montrons : si $x^2 + bx + 9$ a une racine réelle, alors $b \leqslant -6$ ou $b \geqslant 6$. On démontre la contraposée : si $-6 < b < 6$, alors $b^2 < 36$. Donc $\Delta = b^2 - 36 < 0$, et le trinôme n'a pas de racine réelle.

Cette propriété montre, sans calcul, que $x^2 + 2x + 9$ n'a pas de racine. Pour $x^2 + 7x + 9$, elle ne permet pas de conclure : il faudrait la réciproque.
:::

:::exemple Par disjonction des cas
Résolvons $x^2 - 3|x| - 4 = 0$.
• Cas $x \geqslant 0$ : $x^2 - 3x - 4 = 0$, de racines $-1$ et $4$. Seule $4$ convient.
• Cas $x < 0$ : $x^2 + 3x - 4 = 0$, de racines $-4$ et $1$. Seule $-4$ convient.
Les deux cas couvrent tous les réels : $S = \{-4 ; 4\}$.
:::

:::exemple Par l'absurde
Montrons qu'il n'existe pas deux réels de somme $4$ et de produit $7$. Supposons qu'il en existe : $x$ et $4 - x$. Alors $x(4 - x) = 7$, soit $x^2 - 4x + 7 = 0$. Or $\Delta = 16 - 28 = -12 < 0$ : ce trinôme n'a pas de racine réelle. C'est une contradiction, donc ces réels n'existent pas.
:::

:::demonstration $\sqrt{2}$ est irrationnel
1. **Par contraposée** : si un entier $n$ est impair, $n = 2k + 1$ et $n^2 = 2(2k^2 + 2k) + 1$ est impair. Donc si $n^2$ est pair, $n$ est pair.
2. **Par l'absurde** : supposons $\sqrt{2} = \dfrac{p}{q}$, fraction irréductible. Alors $p^2 = 2q^2$ est pair, donc $p$ est pair : $p = 2m$.
3. On obtient $4m^2 = 2q^2$, soit $q^2 = 2m^2$ : $q$ est pair aussi.
4. La fraction se simplifie par $2$. C'est une contradiction : $\sqrt{2}$ est irrationnel.
:::

:::question Peut-on prouver « si $A$, alors $B$ » en prouvant « si $B$, alors $A$ » ?
Non : c'est la réciproque, une autre phrase. On peut démontrer l'implication elle-même, ou sa contraposée.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Mettre un trinôme sous forme canonique',
        example: r`Écrire $P(x) = 3x^2 + 12x + 9$ sous forme canonique, puis en déduire son extremum.`,
        steps: [
          r`**Mettre $a$ en facteur dans les termes en $x$.** $P(x) = 3(x^2 + 4x) + 9$.`,
          r`**Compléter le carré.** La moitié de $4$ est $2$, donc $x^2 + 4x = (x + 2)^2 - 4$.`,
          r`**Remplacer et réduire.** $P(x) = 3(x + 2)^2 - 12 + 9 = 3(x + 2)^2 - 3$.`,
          r`**Contrôler.** $\alpha = -\dfrac{12}{2 \times 3} = -2$ et $P(-2) = 12 - 24 + 9 = -3$.`,
          r`**Conclure.** $a = 3 > 0$ : le minimum est $-3$, atteint en $-2$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation du second degré',
        example: r`Résoudre $3x^2 = 5x + 2$.`,
        steps: [
          r`**Tout ramener à gauche.** $3x^2 - 5x - 2 = 0$.`,
          r`**Chercher un raccourci.** Pas de facteur commun ni d'identité. Une racine évidente ? $2$ convient : $12 - 10 - 2 = 0$. On peut finir par le produit, ou par $\Delta$.`,
          r`**Calculer le discriminant.** $\Delta = (-5)^2 - 4 \times 3 \times (-2) = 25 + 24 = 49 > 0$.`,
          r`**Appliquer les formules.** $\dfrac{5 - 7}{6} = -\dfrac{1}{3}$ et $\dfrac{5 + 7}{6} = 2$.`,
          r`**Contrôler.** Produit : $-\dfrac{1}{3} \times 2 = -\dfrac{2}{3} = \dfrac{c}{a}$. Donc $S = \left\{-\dfrac{1}{3} ; 2\right\}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une inéquation du second degré',
        example: r`Résoudre dans $\mathbb{R}$ l'inéquation $2x^2 \leqslant 3x + 14$.`,
        steps: [
          r`**Ramener à une comparaison avec $0$.** $2x^2 - 3x - 14 \leqslant 0$.`,
          r`**Chercher les racines.** $\Delta = 9 + 112 = 121$ et $\sqrt{121} = 11$. Racines : $\dfrac{3 - 11}{4} = -2$ et $\dfrac{3 + 11}{4} = \dfrac{7}{2}$.`,
          r`**Dresser le tableau de signes.** $a = 2 > 0$ : positif à l'extérieur des racines.

| $x$ | $-\infty$ | | $-2$ | | $\frac{7}{2}$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $2x^2 - 3x - 14$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |`,
          r`**Conclure.** On veut « négatif ou nul » : $S = \left[-2 ; \dfrac{7}{2}\right]$. Les racines sont comprises, car l'inégalité est large.`
        ]
      },
      {
        title: 'Méthode : Retrouver un trinôme lu sur une parabole',
        example: r`Une parabole coupe l'axe des abscisses en $-2$ et en $4$, et passe par $B(0 ; 16)$. Une autre a pour point le plus bas $S(2 ; -3)$ et passe par $A(4 ; 5)$. Trouver les deux expressions.`,
        steps: [
          r`**Choisir la forme.** Racines connues : forme factorisée $a(x + 2)(x - 4)$. Extremum connu : forme canonique $a(x - 2)^2 - 3$.`,
          r`**Utiliser le point restant.** Première : $a \times 2 \times (-4) = 16$, donc $a = -2$. Seconde : $a \times 2^2 - 3 = 5$, donc $a = 2$.`,
          r`**Conclure et contrôler.** $-2(x + 2)(x - 4)$ et $2(x - 2)^2 - 3$. Le signe de $a$ correspond au sens de chaque parabole.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème conduisant au second degré',
        example: r`La longueur d'un jardin rectangulaire dépasse sa largeur de $3$ m. Son aire est de $40$ m². Quelles sont ses dimensions ?`,
        steps: [
          r`**Choisir l'inconnue.** $x$ est la largeur, en mètres. La longueur est $x + 3$, et $x > 0$.`,
          r`**Mettre en équation.** $x(x + 3) = 40$, soit $x^2 + 3x - 40 = 0$.`,
          r`**Résoudre.** $\Delta = 9 + 160 = 169 = 13^2$. Racines : $\dfrac{-3 - 13}{2} = -8$ et $\dfrac{-3 + 13}{2} = 5$.`,
          r`**Revenir au problème.** Une longueur est positive : on écarte $-8$. Le jardin mesure $5$ m sur $8$ m, et $5 \times 8 = 40$.`
        ]
      },
      {
        title: 'Méthode : Discuter selon un paramètre',
        example: r`Pour quelles valeurs de $m$ a-t-on $x^2 + mx + 25 > 0$ pour tout réel $x$ ?`,
        steps: [
          r`**Traduire avec $\Delta$ et $a$.** $a = 1 > 0$ : le trinôme est toujours strictement positif si et seulement si $\Delta < 0$.`,
          r`**Calculer $\Delta$ en fonction de $m$.** $\Delta = m^2 - 100$.`,
          r`**Résoudre en $m$.** $m^2 < 100$ équivaut à $-10 < m < 10$.`,
          r`**Conclure.** Il faut et il suffit que $m \in ]-10 ; 10[$. Pour $m = -10$ ou $m = 10$, il y a une racine double.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation par changement de variable (pour aller plus loin)',
        example: r`Résoudre dans $\mathbb{R}$ l'équation $x^4 - 8x^2 - 9 = 0$.`,
        steps: [
          r`**Poser $X = x^2$.** Alors $X \geqslant 0$ et $X^2 - 8X - 9 = 0$.`,
          r`**Résoudre en $X$.** $-1$ est racine évidente, le produit vaut $-9$ : l'autre est $9$.`,
          r`**Revenir à $x$.** $x^2 = -1$ est impossible. $x^2 = 9$ donne $x = -3$ ou $x = 3$.`,
          r`**Conclure.** $S = \{-3 ; 3\}$.`
        ]
      }
    ],
    traps: [
      r`$(-5)^2 = 25$, et non $-25$. Dans $\Delta$, $b^2$ n'est jamais négatif.`,
      r`$-4 \times 3 \times (-2) = +24$ : si $a$ et $c$ sont de signes contraires, on ajoute.`,
      r`$\Delta < 0$ ne veut pas dire « négatif » : le trinôme a alors toujours le signe de $a$.`,
      r`Dans $2(x + 3)^2 - 1$, $\alpha = -3$, et non $3$.`,
      r`La somme des racines est $-\dfrac{b}{a}$, avec un signe moins. Le produit est $\dfrac{c}{a}$, sans signe moins.`,
      r`Ne pas oublier $a$ dans la forme factorisée : $2x^2 - 2 = 2(x - 1)(x + 1)$.`,
      r`Pour $x^2 > 4x$, on ne divise pas par $x$, de signe inconnu. On écrit $x(x - 4) > 0$.`,
      r`$x^2 = 7$ a **deux** solutions : ne pas oublier $-\sqrt{7}$.`
    ],
    recap: [
      r`**Développée** $ax^2 + bx + c$ : image de $0$. **Factorisée** $a(x - x_1)(x - x_2)$ : racines et signe. **Canonique** $a(x - \alpha)^2 + \beta$ : extremum $\beta$, atteint en $\alpha$.`,
      r`$\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$ : minimum si $a > 0$, maximum si $a < 0$.`,
      r`$\Delta = b^2 - 4ac$ : deux racines si $\Delta > 0$, une si $\Delta = 0$, aucune si $\Delta < 0$.`,
      r`Racines : $\dfrac{-b - \sqrt{\Delta}}{2a}$ et $\dfrac{-b + \sqrt{\Delta}}{2a}$. Somme $-\dfrac{b}{a}$, produit $\dfrac{c}{a}$.`,
      r`**Signe** : celui de $a$, sauf entre les racines quand il y en a deux.`,
      r`**Contraposée** de « si $A$, alors $B$ » : « si non $B$, alors non $A$ ». Elles sont équivalentes.`,
      r`Le contraire de « la propriété est vraie pour tout $x$ » est « il existe un $x$ pour lequel elle est fausse ».`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
