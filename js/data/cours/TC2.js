/**
 * Cours TC2 : statistiques à deux variables, courbe de Lorenz et indice de Gini. Format : README, « Cours ». Contenu original.
 * Textes en String.raw : une seule barre oblique inverse dans les formules ; le signe ~ y remplace l'accent grave qui entoure le code.
 */
(function () {
  const r = (...a) => String.raw(...a).replace(/~/g, '`');
  const { C, fig, rect, polygone, ligne, point, T, L } = window.MathsGenerators.atelierFigures;

  // Les cinq plants de tomates : droite y = 1,6x + 2,2 et carrés des écarts
  const PLANTS = [[1, 3], [2, 7], [3, 5], [4, 11], [5, 9]], U = 24;
  const px = (x) => U * x, py = (y) => 290 - U * y, d = (x) => 1.6 * x + 2.2;
  const axes = (gx, gy) => L(0, 290, px(7.2), 290, { w: 1.5 }) + L(0, 290, 0, py(12), { w: 1.5 })
    + gx.map((x) => L(px(x), 287, px(x), 293, { w: 1.5 }) + T(px(x), 308, String(x), { t: 13 })).join('') + gy.map((y) => L(-3, py(y), 3, py(y), { w: 1.5 }) + T(-8, py(y) + 5, String(y), { t: 13, a: 'end' })).join('');
  const COTE = { 1: -1, 2: -1, 3: 1, 4: -1, 5: 1 };
  const CARRES = fig('Nuage de cinq points : (1 ; 3), (2 ; 7), (3 ; 5), (4 ; 11) et (5 ; 9). La droite d\'équation y = 1,6x + 2,2 monte entre les points et passe par le point moyen G(3 ; 7). Pour chaque point, un carré est colorié : son côté est l\'écart vertical entre le point et la droite. Les aires des carrés sont 0,64 ; 2,56 ; 4 ; 5,76 et 1,44.',
    axes([1, 2, 3, 4, 5], [2, 4, 6, 8, 10])
    + PLANTS.map(([x, y]) => { const e = Math.abs(y - d(x)), g = COTE[x] < 0 ? x - e : x; return rect(px(g), py(Math.max(y, d(x))), U * e, U * e, { fond: C.orange, f: 0.28, c: C.orange, w: 1.4 }); }).join('')
    + L(px(0), py(d(0)), px(6.1), py(d(6.1)), { c: C.bleu, w: 2.6 })
    + PLANTS.map(([x, y]) => point([px(x), py(y)], C.rouge)).join('') + point([px(3), py(7)], C.vert) + T(px(3) - 13, py(7) - 5, 'G', { t: 16, g: 700, c: C.vert, h: 1 })
    + T(px(2) - 19, py(6.2) + 5, '2,56', { t: 13, h: 1 }) + T(px(4), py(6) + 5, '4', { t: 14, h: 1 }) + T(px(4) - 29, py(9.8) + 5, '5,76', { t: 13, h: 1 })
    + T(px(5) + 34, py(9.6) + 5, '1,44', { t: 13, a: 'start' }) + T(px(1) - 1, py(2.6) + 17, '0,64', { t: 13, h: 1 })
    + T(px(7.1), 283, 'x', { t: 15 }) + T(12, py(12) + 6, 'y', { t: 15 }));

  // Quatre nuages et leur coefficient de corrélation
  const N = [
    [[[0.5, 1.2], [1.5, 1.9], [2.5, 3.1], [3.5, 3.6], [4.5, 5], [5.5, 5.4]], 'r ≈ 0,99'],
    [[[0.5, 4.6], [1.5, 5.4], [2.5, 2.4], [3.5, 3.8], [4.5, 1.2], [5.5, 2.2]], 'r ≈ −0,78'],
    [[[0.6, 4.6], [1.4, 1.2], [2.6, 5.2], [3.4, 2.2], [4.6, 4.9], [5.4, 1.9]], 'r ≈ −0,11'],
    [[[0.5, 5.4], [1.5, 2.6], [2.5, 1], [3.5, 1], [4.5, 2.6], [5.5, 5.4]], 'r = 0']
  ];
  const NUAGES = fig('Quatre nuages de six points. En haut à gauche, les points montent, presque alignés : r environ 0,99. En haut à droite, ils descendent, dispersés : r environ −0,78. En bas à gauche, ils sont dispersés sans ordre : r environ −0,11. En bas à droite, ils suivent une parabole : r = 0.',
    N.map(([P, s], i) => { const x0 = 164 * (i % 2), y0 = 140 * Math.floor(i / 2); return rect(x0, y0, 146, 104, { w: 1.2, c: C.gris }) + P.map(([x, y]) => point([x0 + 7 + 22 * x, y0 + 98 - 16 * y], C.bleu)).join('') + T(x0 + 73, y0 + 124, s, { t: 15, g: 700 }); }).join(''));

  // Mousse : hauteur y, puis ln y
  const M = [14, 9.4, 6.3, 4.2, 2.8];
  const cadre = (x0, Y, noms, titre) => L(x0, 130, x0 + 130, 130, { w: 1.5 }) + L(x0, 130, x0, 0, { w: 1.5 }) + [0, 1, 2, 3, 4].map((t) => T(x0 + 10 + 28 * t, 146, String(t), { t: 13 })).join('')
    + noms.map((v) => L(x0 - 3, Y(v), x0 + 3, Y(v), { w: 1.5 }) + T(x0 - 7, Y(v) + 5, String(v), { t: 13, a: 'end' })).join('') + T(x0 + 78, 8, titre, { t: 15, g: 700 });
  const YA = (v) => 130 - 8 * v, YB = (v) => 130 - 42 * v;
  const MOUSSE = fig('Deux nuages de cinq points, pour t de 0 à 4. À gauche, la hauteur y : 14 ; 9,4 ; 6,3 ; 4,2 et 2,8. Les points descendent en suivant une courbe. À droite, z = ln y : environ 2,64 ; 2,24 ; 1,84 ; 1,44 et 1,03. Les points sont presque alignés, et une droite passe près de tous.',
    cadre(0, YA, [5, 10, 15], 'hauteur y') + ligne([...Array(21).keys()].map((k) => [10 + 5.6 * k, YA(14 * Math.exp(-0.08 * k))]), { c: C.gris, w: 1.6, d: '5 4' }) + M.map((y, t) => point([10 + 28 * t, YA(y)], C.rouge)).join('')
    + cadre(172, YB, [1, 2, 3], 'z = ln y') + L(182, YB(2.64), 294, YB(1.04), { c: C.bleu, w: 2.4 }) + M.map((y, t) => point([182 + 28 * t, YB(Math.log(y))], C.rouge)).join(''));

  // Courbe de Lorenz des cinq personnes
  const K = [0, 9, 22, 40, 64, 100], lx = (x) => 2.2 * x, ly = (y) => 220 - 2.2 * y, P = K.map((v, i) => [lx(20 * i), ly(v)]);
  const LORENZ = fig('Courbe de Lorenz : ligne polygonale qui relie les points (0 % ; 0 %), (20 % ; 9 %), (40 % ; 22 %), (60 % ; 40 %), (80 % ; 64 %) et (100 % ; 100 %). La première bissectrice est tracée en pointillés, au-dessus. La zone comprise entre les deux est coloriée.',
    polygone(P, { fond: C.orange, f: 0.25, c: 'none', w: 0 }) + rect(0, 0, 220, 220, { w: 1.2, c: C.gris }) + L(0, 220, 220, 0, { d: '6 4', w: 1.8 }) + ligne(P, { c: C.bleu, w: 2.6 }) + P.map((p) => point(p, C.bleu)).join('')
    + [0, 20, 40, 60, 80, 100].map((v) => T(lx(v), 238, String(v), { t: 13 }) + (v ? T(-7, ly(v) + 5, String(v), { t: 13, a: 'end' }) : '')).join('') + T(110, 258, 'population la moins riche (%)', { t: 13 }) + T(-28, -12, 'part du total (%)', { t: 13, a: 'start' }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TC2'] || {};
  window.MATHS_COURSES['TC2'] = {
    title: 'TC2 : Statistiques à deux variables et inégalités de répartition (maths complémentaires)',
    domain: 'Probabilités et Statistiques',
    intro: r`Les jours où l'on vend le plus de glaces à la plage sont aussi ceux où l'on compte le plus de noyades. Faut-il interdire les glaces ?

**La question du chapitre :** comment mesurer le lien entre deux grandeurs, sans lui faire dire plus qu'il ne dit ? La fin du chapitre mesure autre chose : le partage d'une richesse.`,
    prerequis: [
      { id: '2S1', pour: 'moyenne et écart type d\'une série' },
      { id: 'TA4', pour: 'fonction convexe, position de la courbe et des sécantes' },
      { id: 'TA5', pour: 'passer de $\\ln y$ à $y$, résoudre une inéquation' },
      { id: 'TA7', pour: 'calculer une aire avec une intégrale' }
    ],
    objectives: [
      'Représenter un nuage de points et calculer son point moyen.',
      'Déterminer la droite des moindres carrés, et expliquer ces mots.',
      'Interpréter un coefficient de corrélation, sans confondre corrélation et causalité.',
      'Interpoler, extrapoler, et critiquer le résultat.',
      'Changer de variable pour se ramener à une droite.',
      'Lire et modéliser une courbe de Lorenz, calculer un indice de Gini.'
    ],
    keyPoints: [
      {
        title: '1. Le nuage de points et son point moyen',
        content: r`:::definition
Une **série statistique à deux variables** associe à chaque individu deux nombres $x_i$ et $y_i$. Son **nuage** est formé des points $M_i(x_i ; y_i)$. Son **point moyen** est $G(\bar{x} ; \bar{y})$, où $\bar{x}$ et $\bar{y}$ sont les moyennes.
:::

:::exemple Cinq plants de tomates (données fictives)
Chaque plant reçoit $x$ litres d'eau par jour. On pèse sa récolte $y$, en kg.

| $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $y_i$ | $3$ | $7$ | $5$ | $11$ | $9$ |

$\bar{x} = \dfrac{15}{5} = 3$ et $\bar{y} = \dfrac{35}{5} = 7$, donc $G(3 ; 7)$.
:::

Le nuage peut être presque aligné, courbé, ou sans ordre.

:::question On ajoute un sixième point. Le nouveau point moyen est-il le milieu de $G$ et de ce point ?
Non : $G$ représente déjà cinq points. On repasse par les sommes. Avec le point $(9 ; 1)$, on obtient $\dfrac{15 + 9}{6} = 4$ et $\dfrac{35 + 1}{6} = 6$ : le point moyen devient $(4 ; 6)$.
:::`
      },
      {
        title: '2. Que veut dire « moindres carrés » ?',
        content: r`:::idee
Quelle droite passe au plus près de tous les points ? Tout dépend de la façon de mesurer « près ».
:::

Une droite $y = ax + b$ prévoit $ax_i + b$, alors qu'on a observé $y_i$. L'**écart vertical** est $y_i - (ax_i + b)$ : observé moins prévu.

:::definition Droite des moindres carrés
C'est la droite $y = ax + b$ qui rend la plus petite possible la somme des carrés de ces écarts :
$$S(a ; b) = \sum_{i=1}^{n}\big(y_i - (ax_i + b)\big)^2$$
On l'appelle aussi droite de régression de $y$ en $x$.
:::

Pour les tomates, c'est la droite $y = 1{,}6x + 2{,}2$. Chaque écart est le côté d'un carré.

` + CARRES + r`

$S$ est la somme des aires des cinq carrés : $0{,}64 + 2{,}56 + 4 + 5{,}76 + 1{,}44 = 14{,}4$. Toute autre droite donne plus.

:::question Pourquoi mettre les écarts au carré avant de les additionner ?
Sans les carrés, les écarts positifs et négatifs se compenseraient. Ici, leur somme vaut $-0{,}8 + 1{,}6 - 2 + 2{,}4 - 1{,}2 = 0$, alors qu'aucun point n'est sur la droite.
:::`
      },
      {
        title: '3. Calculer la droite des moindres carrés',
        content: r`:::definition Variance et covariance
$$\begin{aligned} V(x) &= \frac{1}{n}\sum (x_i - \bar{x})^2 \\ \mathrm{cov}(x ; y) &= \frac{1}{n}\sum (x_i - \bar{x})(y_i - \bar{y}) \end{aligned}$$
La covariance est aussi la moyenne des produits moins le produit des moyennes : $\mathrm{cov}(x ; y) = \overline{xy} - \bar{x}\,\bar{y}$.
:::

:::theoreme
Si les $x_i$ ne sont pas tous égaux, la droite des moindres carrés de $y$ en $x$ est unique :
$$a = \frac{\mathrm{cov}(x ; y)}{V(x)} \qquad\text{et}\qquad b = \bar{y} - a\bar{x}$$
Elle passe donc **toujours par le point moyen** $G$.
:::

:::exemple Les tomates
$V(x) = \dfrac{4 + 1 + 0 + 1 + 4}{5} = 2$ et $\mathrm{cov}(x ; y) = \dfrac{8 + 0 + 0 + 4 + 4}{5} = 3{,}2$.

Donc $a = \dfrac{3{,}2}{2} = 1{,}6$ et $b = 7 - 1{,}6 \times 3 = 2{,}2$. Quand $x$ augmente de $1$ litre par jour, le modèle prévoit $1{,}6$ kg de plus.
:::

:::demonstration
On pose $X_i = x_i - \bar{x}$, $Y_i = y_i - \bar{y}$ et $c = \bar{y} - a\bar{x} - b$.
1. Chaque écart s'écrit $y_i - ax_i - b = (Y_i - aX_i) + c$.
2. On développe les carrés. Comme $\sum X_i = 0$ et $\sum Y_i = 0$, le terme $2c\sum (Y_i - aX_i)$ est nul :
$$S(a ; b) = \sum (Y_i - aX_i)^2 + nc^2$$
3. Pour $a$ fixé, $S$ est minimale quand $c = 0$, c'est-à-dire $b = \bar{y} - a\bar{x}$.
4. Il reste $n\big(a^2\,V(x) - 2a\,\mathrm{cov}(x ; y) + V(y)\big)$. C'est un trinôme en $a$, de coefficient dominant positif. Il est minimal pour $a = \dfrac{2\,\mathrm{cov}(x ; y)}{2\,V(x)} = \dfrac{\mathrm{cov}(x ; y)}{V(x)}$.
:::

:::question Et si la droite doit passer par l'origine ?
On cherche $y = ax$. La somme $\sum (y_i - ax_i)^2$ est un trinôme en $a$. Elle est minimale pour $a = \dfrac{\sum x_iy_i}{\sum x_i^2}$.
:::

:::question Comment programmer ce calcul en Python ?
Ce programme renvoie $a$ et $b$ à partir de deux listes :

~~~python
def droite(x, y):
    n = len(x)
    mx = sum(x) / n
    my = sum(y) / n
    c, v = 0, 0
    for i in range(n):
        dx = x[i] - mx
        c = c + dx * (y[i] - my)
        v = v + dx**2
    a = c / v
    return a, my - a * mx
~~~
:::`
      },
      {
        title: '4. Le coefficient de corrélation',
        content: r`:::idee
Les points sont-ils presque alignés ? Un seul nombre répond.
:::

:::definition
Si les $x_i$ ne sont pas tous égaux, et les $y_i$ non plus :
$$r = \frac{\mathrm{cov}(x ; y)}{\sigma(x)\,\sigma(y)}$$
où $\sigma(x) = \sqrt{V(x)}$ et $\sigma(y) = \sqrt{V(y)}$ sont les écarts types.
:::

:::propriete Lire $r$
• $r$ n'a pas d'unité, et $-1 \le r \le 1$.
• $r$ a le **même signe** que la pente $a$.
• Plus $r$ est proche de $1$ **ou de** $-1$, plus les points sont proches d'une droite. Ils sont tous alignés exactement quand $r = 1$ ou $r = -1$.
:::

` + NUAGES + r`

Dans le dernier nuage, $r = 0$ : aucune **droite** ne convient, mais les points suivent une parabole.

:::exemple
Pour les tomates, $V(y) = 8$, donc $r = \dfrac{3{,}2}{\sqrt{2} \times \sqrt{8}} = \dfrac{3{,}2}{4} = 0{,}8$ : la récolte tend à augmenter, mais les points restent dispersés.
:::

:::demonstration Pour aller plus loin : pourquoi $-1 \le r \le 1$ ?
1. En remplaçant $a$ par $\dfrac{\mathrm{cov}(x ; y)}{V(x)}$ dans le trinôme de la partie 3, la plus petite somme des carrés est $S_{\min} = n\,V(y)\,(1 - r^2)$.
2. Une somme de carrés est positive ou nulle, donc $r^2 \le 1$.
3. Si $r^2 = 1$, alors $S_{\min} = 0$ : tous les points sont sur la droite.
:::`
      },
      {
        title: '5. Corrélation n\'est pas causalité',
        content: r`:::attention
Un $r$ proche de $1$ ou de $-1$ dit que deux grandeurs **varient ensemble**. Il ne dit pas pourquoi.
:::

:::exemple Trois explications possibles
• **Une cause** : quand on augmente la tension aux bornes d'une lampe, l'intensité du courant augmente.
• **Une troisième variable** : quand il fait chaud, on vend plus de glaces, et plus de gens se baignent, d'où plus de noyades.
• **Une coïncidence** : parmi des milliers de séries, certaines se ressemblent par hasard.
:::

:::question Comment prouver qu'une grandeur agit sur l'autre ?
Par une expérience : on fait varier **soi-même** la première grandeur, sur des groupes tirés au sort, et tout le reste est identique. Un mécanisme connu et des études répétées renforcent la preuve.
:::`
      },
      {
        title: '6. Prévoir : interpoler ou extrapoler',
        content: r`:::definition
On estime $y$ pour une nouvelle valeur de $x$.
• **Interpoler** : elle est **entre** les valeurs observées.
• **Extrapoler** : elle est **en dehors**.
:::

:::exemple Encore les tomates
On a observé des arrosages de $1$ à $5$ litres par jour.
• Pour $2{,}5$ litres : $y = 1{,}6 \times 2{,}5 + 2{,}2 = 6{,}2$ kg (interpolation).
• Pour $20$ litres : $y = 1{,}6 \times 20 + 2{,}2 = 34{,}2$ kg (extrapolation). C'est absurde : le plant serait noyé.
:::

L'interpolation est fiable si les points sont proches de la droite. L'extrapolation suppose que la tendance continue. Plus on s'éloigne des données, plus c'est risqué : c'est la difficulté des prévisions sur le climat.

:::question La droite d'ajustement donne-t-elle la valeur exacte de $y$ ?
Non. Pour $x = 2$, elle prévoit $5{,}4$ kg, alors qu'on a pesé $7$ kg. Elle donne une tendance.
:::`
      },
      {
        title: '7. Nuage courbé : changer de variable',
        content: r`:::idee
Les points suivent une courbe ? On transforme $y$ (ou $x$) pour les aligner. On ajuste, puis on **revient** à la variable de départ.
:::

On mesure la hauteur $y$ de la mousse d'un bain, en cm, au bout de $t$ minutes (données fictives) :

| $t$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $14$ | $9{,}4$ | $6{,}3$ | $4{,}2$ | $2{,}8$ |

` + MOUSSE + r`

Avec $\ln y$ à la place de $y$, les points sont presque alignés.

:::exemple Revenir à $y$
La calculatrice donne la droite $z = -0{,}4t + 2{,}64$, avec $z = \ln y$. Donc
$$y = e^{-0{,}4t + 2{,}64} = e^{2{,}64} \times e^{-0{,}4t}$$
Comme $e^{2{,}64} \approx 14$, le modèle est $y = 14e^{-0{,}4t}$.
:::

:::propriete Modèle exponentiel
Si $\ln y = at + b$, alors $y = e^b \times e^{at}$. Quand $t$ augmente de $1$, $y$ est **multiplié** par $e^a$.
:::

Ici, $e^{-0{,}4} \approx 0{,}67$ : la mousse baisse d'environ $33\,\%$ par minute.

:::question Quand la mousse a-t-elle perdu la moitié de sa hauteur ?
Quand $e^{-0{,}4t} = \dfrac{1}{2}$, soit $t = \dfrac{\ln 2}{0{,}4} \approx 1{,}7$ minute. On procède de même pour un temps de doublement.
:::

Changements de variable usuels :

| On a posé | Droite obtenue | Retour |
|---|---|---|
| $z = \ln y$ | $z = ax + b$ | $y = e^{ax + b}$ |
| $z = \dfrac{1}{y}$ | $z = ax + b$ | $y = \dfrac{1}{ax + b}$ |
| $z = \sqrt{y}$ | $z = ax + b$ | $y = (ax + b)^2$ |
| $t = x^2$ | $y = at + b$ | $y = ax^2 + b$ |
| $t = \ln x$ | $y = at + b$ | $y = a\ln x + b$ |

:::question Un modèle donne $r = -0{,}99$, un autre $r = 0{,}95$. Lequel aligne le mieux les points ?
Le premier : $-0{,}99$ est plus près de $-1$ que $0{,}95$ ne l'est de $1$. On compare les valeurs absolues, et on vérifie que le modèle a du sens.
:::`
      },
      {
        title: '8. Partage des richesses : la courbe de Lorenz',
        content: r`:::idee
Les $20\,\%$ les moins riches ont-ils $20\,\%$ du total ? On range la population **du moins riche au plus riche**, et on additionne les parts.
:::

:::exemple Cinq personnes (données fictives)
Elles gagnent $900$, $1\,300$, $1\,800$, $2\,400$ et $3\,600$ € par mois.

| Les moins riches | $20\,\%$ | $40\,\%$ | $60\,\%$ | $80\,\%$ | $100\,\%$ |
|---|---|---|---|---|---|
| Somme (€) | $900$ | $2\,200$ | $4\,000$ | $6\,400$ | $10\,000$ |
| Part du total | $9\,\%$ | $22\,\%$ | $40\,\%$ | $64\,\%$ | $100\,\%$ |
:::

On relie ces points par une **ligne polygonale** :

` + LORENZ + r`

:::definition Courbe de Lorenz
Pour $x \in [0 ; 1]$, $L(x)$ est la part du total que possède la proportion $x$ la **moins riche** de la population. Les plus riches ont le reste : $1 - L(x)$.
:::

Ici, $L(0{,}8) = 0{,}64$ : les $20\,\%$ les plus riches ont $36\,\%$ du total.

:::propriete Modéliser par une fonction
$L$ est continue, **croissante** et **convexe** sur $[0 ; 1]$, avec $L(0) = 0$ et $L(1) = 1$. Sa courbe est **sous la première bissectrice** : $L(x) \le x$.
:::

:::demonstration Pourquoi sous la bissectrice ?
1. La bissectrice joint les points $(0 ; 0)$ et $(1 ; 1)$ de la courbe : c'est une sécante.
2. Entre deux de ses points, la courbe d'une fonction convexe est en dessous de la sécante. Donc $L(x) \le x$.
:::

Si tous possèdent autant, $L(x) = x$. Plus la courbe s'éloigne de la bissectrice, plus la répartition est inégale.

:::definition Rapport interdécile
Le décile $D_1$ est le plus petit revenu tel qu'au moins $10\,\%$ de la population gagne autant ou moins. De même pour $D_9$, avec $90\,\%$. Le **rapport interdécile** est $\dfrac{D_9}{D_1}$.
:::

:::question Comment lire $D_1$ et $D_9$ sur une liste de $10$ salaires ?
On range les salaires : $D_1$ est le 1er, $D_9$ le 9e. Si $D_1 = 1\,400$ € et $D_9 = 3\,500$ €, le rapport interdécile vaut $2{,}5$.
:::`
      },
      {
        title: '9. L\'indice de Gini : l\'inégalité en un nombre',
        content: r`:::definition
L'**indice de Gini** est le **double de l'aire** comprise entre la première bissectrice et la courbe de Lorenz :
$$G = 2\int_0^1 \big(x - L(x)\big)\,dx = 1 - 2\int_0^1 L(x)\,dx$$
:::

L'aire sous la bissectrice vaut $\dfrac{1}{2}$. Grâce au facteur $2$, l'indice est compris entre $0$ (égalité parfaite) et $1$ (presque tout pour une infime minorité).

:::exemple Avec une fonction
Si $L(x) = 0{,}25x + 0{,}75x^2$, alors
$$\int_0^1 L(x)\,dx = \frac{0{,}25}{2} + \frac{0{,}75}{3} = 0{,}375$$
et $G = 1 - 2 \times 0{,}375 = 0{,}25$.
:::

:::propriete Avec une ligne polygonale
On additionne des trapèzes. Entre $x_1$ et $x_2$, l'aire est $(x_2 - x_1) \times \dfrac{L(x_1) + L(x_2)}{2}$.
:::

:::question Et si $L(x) = x^{\alpha}$, avec $\alpha \ge 1$ ?
$$G = 1 - 2 \times \frac{1}{\alpha + 1} = \frac{\alpha - 1}{\alpha + 1}$$
On peut donc retrouver $\alpha$ : si $G = 0{,}2$, alors $\dfrac{2}{\alpha + 1} = 0{,}8$, donc $\alpha + 1 = 2{,}5$ et $\alpha = 1{,}5$.
:::

:::methode Comparer deux pays, ou un pays à deux dates
• Une courbe partout **en dessous** de l'autre : répartition plus inégale.
• Des courbes qui se croisent : on compare les indices, mais aussi les courbes. Deux répartitions différentes peuvent avoir le même indice.
:::

:::question Tous les revenus doublent. L'indice de Gini change-t-il ?
Non : chacun garde la même **part** du total, donc la courbe ne change pas. L'indice mesure le partage, pas la richesse.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer la droite des moindres carrés à la main',
        example: r`On donne les points $(1 ; 9)$, $(2 ; 8)$, $(3 ; 5)$ et $(4 ; 2)$. Déterminer la droite des moindres carrés de $y$ en $x$.`,
        steps: [
          r`**Calculer le point moyen.** $\bar{x} = \dfrac{10}{4} = 2{,}5$ et $\bar{y} = \dfrac{24}{4} = 6$.`,
          r`**Écrire les écarts aux moyennes.** Pour $x$ : $-1{,}5$ ; $-0{,}5$ ; $0{,}5$ ; $1{,}5$. Pour $y$ : $3$ ; $2$ ; $-1$ ; $-4$.`,
          r`**Calculer la variance de $x$.** $V(x) = \dfrac{2{,}25 + 0{,}25 + 0{,}25 + 2{,}25}{4} = 1{,}25$.`,
          r`**Calculer la covariance.** $\mathrm{cov}(x ; y) = \dfrac{-4{,}5 - 1 - 0{,}5 - 6}{4} = -3$.`,
          r`**En déduire $a$, puis $b$.** $a = \dfrac{-3}{1{,}25} = -2{,}4$ et $b = 6 - (-2{,}4) \times 2{,}5 = 12$.`,
          r`**Conclure et contrôler.** $y = -2{,}4x + 12$. Elle passe par $G$, car $-2{,}4 \times 2{,}5 + 12 = 6$.`
        ]
      },
      {
        title: 'Méthode : Utiliser la calculatrice et faire une estimation',
        example: r`La masse $y$ d'un plant, en g, selon son âge $x$, en jours : $(2 ; 5{,}1)$, $(4 ; 8{,}8)$, $(6 ; 13{,}2)$, $(8 ; 16{,}9)$. Estimer sa masse à $5$ jours, puis à $30$ jours.`,
        steps: [
          r`**Saisir les deux listes.** On demande ensuite la régression linéaire.`,
          r`**Lire $a$, $b$ et $r$.** $a \approx 1{,}99$, $b \approx 1{,}05$ et $r \approx 0{,}999$. L'ajustement affine convient.`,
          r`**Remplacer $x$ par $5$.** $y \approx 1{,}99 \times 5 + 1{,}05 = 11$, soit $11$ g.`,
          r`**Dire si c'est fiable.** $5$ est entre $2$ et $8$ : c'est une interpolation. Pour $30$ jours, environ $61$ g : une extrapolation lointaine, peu fiable.`
        ]
      },
      {
        title: r`Méthode : Ajuster avec un changement de variable $z = \ln y$`,
        example: r`En posant $z = \ln y$, la calculatrice donne $z = 0{,}2x + 3$. Exprimer $y$ en fonction de $x$, estimer $y$ pour $x = 6$, puis trouver quand $y$ atteint $200$.`,
        steps: [
          r`**Revenir à $y$.** $\ln y = 0{,}2x + 3$, donc $y = e^{0{,}2x + 3} = e^3 \times e^{0{,}2x}$.`,
          r`**Estimer.** Pour $x = 6$, $z = 0{,}2 \times 6 + 3 = 4{,}2$, donc $y = e^{4{,}2} \approx 66{,}7$.`,
          r`**Résoudre avec le logarithme.** $0{,}2x + 3 = \ln 200$ donne $x = \dfrac{\ln 200 - 3}{0{,}2} \approx 11{,}5$.`
        ]
      },
      {
        title: 'Méthode : Étudier une fonction de Lorenz et calculer l\'indice de Gini',
        example: r`Soit $L(x) = 0{,}35x + 0{,}65x^3$ sur $[0 ; 1]$. Vérifier que $L$ peut modéliser une courbe de Lorenz. Calculer la part des $10\,\%$ les plus riches, puis l'indice de Gini.`,
        steps: [
          r`**Vérifier les bornes.** $L(0) = 0$ et $L(1) = 0{,}35 + 0{,}65 = 1$.`,
          r`**Vérifier les variations et la convexité.** $L'(x) = 0{,}35 + 1{,}95x^2 > 0$ et $L''(x) = 3{,}9x \ge 0$ sur $[0 ; 1]$ : $L$ est continue, croissante et convexe.`,
          r`**Passer par les moins riches.** $L(0{,}9) = 0{,}315 + 0{,}47385 = 0{,}78885$. Les $10\,\%$ les plus riches ont donc $1 - 0{,}78885 \approx 0{,}211$, soit environ $21{,}1\,\%$.`,
          r`**Intégrer.** $\displaystyle\int_0^1 L(x)\,dx = \frac{0{,}35}{2} + \frac{0{,}65}{4} = 0{,}3375$.`,
          r`**Conclure.** $G = 1 - 2 \times 0{,}3375 = 0{,}325$.`
        ]
      },
      {
        title: 'Méthode : Calculer un indice de Gini à partir de données',
        example: r`Dans une ville, les $25\,\%$, $50\,\%$ et $75\,\%$ des ménages les moins riches reçoivent $10\,\%$, $28\,\%$ et $54\,\%$ des revenus. Calculer l'indice de Gini de la ligne polygonale.`,
        steps: [
          r`**Écrire les points.** $(0 ; 0)$, $(0{,}25 ; 0{,}1)$, $(0{,}5 ; 0{,}28)$, $(0{,}75 ; 0{,}54)$ et $(1 ; 1)$.`,
          r`**Calculer la moyenne des deux hauteurs de chaque trapèze.** On trouve $0{,}05$ ; $0{,}19$ ; $0{,}41$ et $0{,}77$.`,
          r`**Additionner les aires.** Chaque trapèze a pour largeur $0{,}25$. L'aire est $0{,}25 \times (0{,}05 + 0{,}19 + 0{,}41 + 0{,}77) = 0{,}355$.`,
          r`**Conclure.** $G = 1 - 2 \times 0{,}355 = 0{,}29$.`
        ]
      }
    ],
    traps: [
      r`**Conclure à une cause.** Même avec $r = 0{,}99$, on écrit seulement « $x$ et $y$ varient ensemble ».`,
      r`**Confondre $r$ et $a$.** $a$ est une pente, qui dépend des unités. $r$ mesure l'alignement.`,
      r`**Diviser par $V(y)$.** Pour la droite de $y$ en $x$, on divise la covariance par la variance de $x$.`,
      r`**Lire la courbe de Lorenz à l'envers.** $L(0{,}9)$ est la part des $90\,\%$ les **moins** riches. Les $10\,\%$ les plus riches ont $1 - L(0{,}9)$.`,
      r`**Oublier le facteur $2$.** L'aire entre la bissectrice et la courbe vaut $\dfrac{G}{2}$, et non $G$.`
    ],
    recap: [
      r`Point moyen : $G(\bar{x} ; \bar{y})$. La droite des moindres carrés passe toujours par $G$.`,
      r`Pente : $a = \dfrac{\mathrm{cov}(x ; y)}{V(x)}$. Ensuite, $b = \bar{y} - a\bar{x}$.`,
      r`Corrélation : $r = \dfrac{\mathrm{cov}(x ; y)}{\sigma(x)\,\sigma(y)}$, entre $-1$ et $1$. Points presque alignés : $r$ proche de $1$ ou de $-1$.`,
      r`Une corrélation ne prouve pas une cause.`,
      r`Interpoler : entre les données. Extrapoler : en dehors, plus risqué.`,
      r`Si $\ln y = ax + b$, alors $y = e^b \times e^{ax}$.`,
      r`$L(x)$ : part du total que possède la proportion $x$ la **moins** riche.`,
      r`Indice de Gini : $G = 1 - 2\displaystyle\int_0^1 L(x)\,dx$. Plus $G$ est grand, plus c'est inégal.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
