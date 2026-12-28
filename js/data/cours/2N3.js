/**
 * Cours 2N3 : ordre, intervalles et valeur absolue. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, L, T, fig, point, fleche } = window.MathsGenerators.atelierFigures;

  /** Axe horizontal fléché, de x1 à x2, avec un trait et un nombre par graduation */
  const axe = (y, x1, x2, X, vs) => fleche([x1, y], [x2, y], { c: C.encre, w: 1.5 }) + vs.map((v) => L(X(v), y - 5, X(v), y + 5, { w: 1.3 }) + T(X(v), y + 25, String(v).replace('-', '−'), { t: 14 })).join('');
  /** Crochet en x ; s = 1 : ouvert vers la droite, comme « [ » ; s = -1 : comme « ] » */
  const crochet = (x, y, s, c) => L(x, y - 10, x, y + 10, { c, w: 3 }) + L(x - 0.5 * s, y - 10, x + 7 * s, y - 10, { c, w: 3 }) + L(x - 0.5 * s, y + 10, x + 7 * s, y + 10, { c, w: 3 });
  const trait = (x1, x2, y, c) => L(x1, y, x2, y, { c, w: 5 });

  // Deux intervalles : [-2 ; 3[ et ]1 ; +∞[
  const X1 = (v) => 110 + 30 * v;
  const INTERVALLES = fig('Deux droites graduées de −3 à 6. En haut, la partie de −2 à 3 est en trait épais : le crochet en −2 est tourné vers la droite, le crochet en 3 aussi. En bas, la partie à droite de 1 est en trait épais, jusqu\'au bout de la flèche : le crochet en 1 est tourné vers la gauche.',
    [[30, -2, 3, '[−2 ; 3[', C.bleu], [115, 1, 7, ']1 ; +∞[', C.rouge]].map(([y, a, b, nom, c]) => trait(X1(a), b === 7 ? 312 : X1(b), y, c) + axe(y, 5, 320, X1, [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6])
      + crochet(X1(a), y, a === 1 ? -1 : 1, c) + (b === 7 ? '' : crochet(X1(b), y, 1, c)) + T((X1(a) + (b === 7 ? 312 : X1(b))) / 2, y - 14, nom, { c, g: 700 })).join(''));

  // I = [-3 ; 4], J = ]1 ; 6[, intersection et réunion
  const X2 = (v) => 118 + 25 * v;
  const LIGNES = [['I', -3, 1, 4, -1, C.bleu], ['J', 1, -1, 6, 1, C.orange], ['I ∩ J', 1, -1, 4, -1, C.vert], ['I ∪ J', -3, 1, 6, 1, C.violet]];
  const OPERATIONS = fig('Quatre lignes au-dessus d\'une droite graduée de −4 à 7. I va de −3 inclus à 4 inclus. J va de 1 exclu à 6 exclu. I ∩ J, la partie commune, va de 1 exclu à 4 inclus. I ∪ J, tout ce qui est couvert, va de −3 inclus à 6 exclu.',
    [[-3, 0, 148], [1, 34, 148], [4, 0, 148], [6, 34, 148]].map(([v, h, b]) => L(X2(v), 20 + h, X2(v), b, { c: C.gris, w: 1, d: '3 4' })).join('')
    + LIGNES.map(([nom, a, s, b, t, c], i) => T(-18, 25 + 34 * i, nom, { a: 'start', c, g: 700 }) + trait(X2(a), X2(b), 20 + 34 * i, c) + crochet(X2(a), 20 + 34 * i, s, c) + crochet(X2(b), 20 + 34 * i, t, c)).join('')
    + axe(153, 5, 312, X2, [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7]));

  // a, a², a³ pour a = 0,6 puis pour a = 1,3
  const X3 = (v) => 10 + 130 * v;
  const PUISSANCES = fig('Deux droites graduées. En haut, a = 0,6 : de gauche à droite, 0, a³, a², a, puis 1. En bas, a = 1,3 : de gauche à droite, 0, 1, a, a², puis a³.',
    [[50, 0.6, 'a = 0,6', C.bleu], [145, 1.3, 'a = 1,3', C.rouge]].map(([y, a, nom, c]) => axe(y, 0, 325, X3, [0, 1, 2]) + T(0, y - 32, nom, { a: 'start', c, g: 700 })
      + [[a, 'a'], [a * a, 'a²'], [a * a * a, 'a³']].map(([v, s]) => point([X3(v), y], c) + T(X3(v), y - 13, s, { c, g: 700 })).join('')).join(''));

  // |2 − (−3)| = 5, |−3| = 3, |2| = 2
  const X4 = (v) => 130 + 34 * v;
  const double = (x1, x2, y, s, c) => fleche([(x1 + x2) / 2, y], [x1 + 1, y], { c }) + fleche([(x1 + x2) / 2, y], [x2 - 1, y], { c }) + T((x1 + x2) / 2, y - 8, s, { c, g: 700 });
  const DISTANCES = fig('Droite graduée de −4 à 4. Le point A est en −3 et le point B en 2. Trois distances : de −3 à 0, |−3| = 3 ; de 0 à 2, |2| = 2 ; de −3 à 2, |2 − (−3)| = 5.',
    [-3, 0, 2].map((v) => L(X4(v), v ? 22 : 62, X4(v), 100, { c: C.gris, w: 1, d: '3 4' })).join('') + double(X4(-3), X4(2), 26, '|2 − (−3)| = 5', C.violet) + double(X4(-3), X4(0), 68, '|−3| = 3', C.bleu) + double(X4(0), X4(2), 68, '|2| = 2', C.rouge)
    + axe(100, -22, 282, X4, [-4, -3, -2, -1, 0, 1, 2, 3, 4]) + point([X4(-3), 100], C.bleu) + point([X4(2), 100], C.rouge) + T(X4(-3), 146, 'A', { c: C.bleu, g: 700 }) + T(X4(2), 146, 'B', { c: C.rouge, g: 700 }));

  // |x − 4| ≤ 3
  const X5 = (v) => 40 + 30 * v;
  const RAYON = fig('Droite graduée de −1 à 9. L\'intervalle [1 ; 7] est en trait épais. Son centre 4 est marqué d\'un point. Une flèche de longueur 3 va du centre jusqu\'à 1, une autre du centre jusqu\'à 7.',
    trait(X5(1), X5(7), 62, C.bleu) + axe(62, 0, 325, X5, [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) + crochet(X5(1), 62, 1, C.bleu) + crochet(X5(7), 62, -1, C.bleu) + point([X5(4), 62], C.rouge)
    + [1, 7].map((v) => fleche([X5(4), 32], [X5(v), 32], { c: C.rouge }) + T(X5((v + 4) / 2), 23, 'rayon 3', { c: C.rouge })).join('') + T(X5(4), 105, 'centre', { c: C.rouge }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['2N3'] || {};
  window.MATHS_COURSES['2N3'] = {
    title: '2N3 : Ordre, intervalles et valeur absolue',
    domain: 'Nombres et Calculs',
    intro: r`Un four est réglé sur $180$ °C. Sa température réelle s'en écarte de $5$ °C au plus. Elle peut donc valoir $176$ °C, $183{,}2$ °C… et une infinité d'autres nombres.

**La question du chapitre :** comment décrire d'un coup tous les nombres compris entre deux bornes, ou proches d'une valeur ? Et comment comparer deux nombres sans calculatrice ?`,
    prerequis: [
      { id: '2N1', pour: 'nombres réels, droite graduée, notations d\'ensembles' },
      { id: 'N3', pour: 'résoudre une inéquation' },
      { id: '4N1', pour: 'calculer avec des nombres négatifs' }
    ],
    objectives: [
      'Traduire une inégalité par un intervalle, et le représenter sur une droite.',
      'Déterminer l\'intersection et la réunion de deux intervalles.',
      'Additionner des inégalités, les multiplier par un nombre positif ou négatif.',
      'Comparer deux nombres par leur différence ou par leur quotient.',
      'Interpréter une valeur absolue comme une distance.',
      'Résoudre $|x - a| = r$ et $|x - a| \\leqslant r$.',
      'Encadrer un nombre réel, arrondir avec des chiffres significatifs.'
    ],
    keyPoints: [
      {
        title: '1. Décrire des nombres par un intervalle',
        content: r`:::definition Intervalle
Soit $a$ et $b$ deux réels tels que $a < b$. L'intervalle $[a ; b[$ est l'ensemble des réels $x$ tels que $a \leqslant x < b$. Les nombres $a$ et $b$ sont ses **bornes**.
:::

:::methode Choisir le sens d'un crochet
• Borne **incluse** ($\leqslant$ ou $\geqslant$) : le crochet est tourné vers l'intérieur.
• Borne **exclue** ($<$ ou $>$) : le crochet est tourné vers l'extérieur.
• Du côté de $+\infty$ et de $-\infty$, il est toujours vers l'extérieur : l'infini n'est pas un nombre.
:::

` + INTERVALLES + r`

:::exemple
• En haut : $x \in [-2 ; 3[$ signifie $-2 \leqslant x < 3$. Le nombre $-2$ est dedans, $3$ n'y est pas.
• En bas : $x \in \,]1 ; +\infty[$ signifie $x > 1$.
:::

| Inégalité | Intervalle |
|---|---|
| $a \leqslant x \leqslant b$ | $[a ; b]$ (fermé) |
| $a < x < b$ | $]a ; b[$ (ouvert) |
| $a < x \leqslant b$ | $]a ; b]$ |
| $x \geqslant a$ | $[a ; +\infty[$ |
| $x < b$ | $]-\infty ; b[$ |

L'ensemble de tous les réels est $\mathbb{R} = \,]-\infty ; +\infty[$.

:::question Quel est le plus petit nombre de $]1 ; +\infty[$ ?
Il n'y en a pas. $1$ est exclu, et $1{,}1$ n'est pas le plus petit : $1{,}01$ est dedans aussi, puis $1{,}001$, et ainsi de suite.
:::`
      },
      {
        title: '2. Intersection et réunion',
        content: r`:::definition
• L'**intersection** $I \cap J$ est l'ensemble des réels qui sont dans $I$ **et** dans $J$.
• La **réunion** $I \cup J$ est l'ensemble des réels qui sont dans $I$ **ou** dans $J$, c'est-à-dire dans au moins l'un des deux.
:::

Voici $I = [-3 ; 4]$ et $J = \,]1 ; 6[$, dessinés l'un sous l'autre.

` + OPERATIONS + r`

:::exemple
La partie couverte deux fois donne $I \cap J = \,]1 ; 4]$. Tout ce qui est couvert donne $I \cup J = [-3 ; 6[$.
:::

:::remarque Intervalles sans nombre commun
Si $I = [0 ; 2]$ et $J = [5 ; 8]$, alors $I \cap J = \varnothing$ (**ensemble vide**). La réunion s'écrit en deux morceaux : $[0 ; 2] \cup [5 ; 8]$.
:::

:::question Le nombre $1$ est-il dans $I \cap J$ ? Dans $I \cup J$ ?
$1$ est dans $I$, mais pas dans $J$ (borne exclue). Il n'est donc pas dans $I \cap J$. Il est dans $I \cup J$ : être dans l'un des deux convient.
:::`
      },
      {
        title: '3. Calculer avec des inégalités',
        content: r`:::propriete Ordre et opérations
Soit $a$, $b$, $c$ et $d$ des réels.
• **Ajouter** un même nombre garde le sens : si $a < b$, alors $a + c < b + c$.
• **Multiplier par $c > 0$** garde le sens : si $a < b$, alors $ac < bc$.
• **Multiplier par $c < 0$** change le sens : si $a < b$, alors $ac > bc$.
• **Additionner** deux inégalités de même sens est permis : si $a < b$ et $c < d$, alors $a + c < b + d$.
:::

Diviser par $c$, c'est multiplier par $\dfrac{1}{c}$ : les mêmes règles s'appliquent.

:::exemple
• $-4x \leqslant 20$ équivaut à $x \geqslant -5$ : on a divisé par $-4$, négatif.
• Si $2 < x < 3$ et $1 < y < 4$, alors $3 < x + y < 7$.
:::

:::demonstration Pourquoi un nombre négatif change le sens
1. On suppose $a < b$ et $c < 0$. Alors $b - a > 0$.
2. $bc - ac = c(b - a)$ est le produit d'un nombre négatif par un nombre positif : il est négatif.
3. $bc - ac < 0$, donc $bc < ac$.
:::

:::attention Ni soustraire, ni multiplier deux inégalités
$2 < 5$ et $1 < 10$, mais $2 - 1$ n'est pas inférieur à $5 - 10$. Pour encadrer $x - y$, on encadre d'abord $-y$, puis on **additionne**. On ne multiplie membre à membre que des inégalités entre nombres **positifs**.
:::

:::question Si $x > 3$, que peut-on dire de $-x$ ?
$-x < -3$. Essai avec $x = 5$ : $-5 < -3$ est vrai.
:::`
      },
      {
        title: '4. Comparer deux nombres',
        content: r`:::propriete Trois outils
• **Différence** : $a < b$ équivaut à $a - b < 0$.
• **Quotient**, si $a > 0$ et $b > 0$ : $a < b$ équivaut à $\dfrac{a}{b} < 1$.
• **Carrés**, si $a \geqslant 0$ et $b \geqslant 0$ : $a < b$ équivaut à $a^2 < b^2$, et aussi à $\sqrt{a} < \sqrt{b}$.
:::

:::exemple
• $\dfrac{5}{7} - \dfrac{7}{10} = \dfrac{50 - 49}{70} = \dfrac{1}{70} > 0$, donc $\dfrac{5}{7} > \dfrac{7}{10}$.
• $\dfrac{7}{8} \div \dfrac{8}{9} = \dfrac{63}{64} < 1$, donc $\dfrac{7}{8} < \dfrac{8}{9}$.
• Un salaire passe de $1\,600$ € à $2\,000$ €. L'**écart** est $400$ €. Le **rapport** est $\dfrac{2\,000}{1\,600} = 1{,}25$ : le salaire a été multiplié par $1{,}25$.
:::

:::propriete Pour aller plus loin : un nombre, son carré, son cube
• Si $0 < a < 1$, alors $a^3 < a^2 < a$.
• Si $a > 1$, alors $a < a^2 < a^3$.
:::

` + PUISSANCES + r`

Élever au carré un nombre compris entre $0$ et $1$ le rapproche de $0$.

:::demonstration Pour aller plus loin : le cas $0 < a < 1$
1. On multiplie $a < 1$ par $a$, qui est positif : $a^2 < a$.
2. On multiplie encore par $a$ : $a^3 < a^2$.
3. Donc $a^3 < a^2 < a$. Pour $a > 1$, on part de $1 < a$ : tous les sens sont inversés.
:::

:::propriete Inverses
Si $0 < a < b$, alors $\dfrac{1}{b} < \dfrac{1}{a}$.
:::

On le démontre en divisant $a < b$ par $ab$, qui est positif. Exemple : $4 < 5$ donne $\dfrac{1}{5} < \dfrac{1}{4}$.

:::demonstration Pour aller plus loin : deux moyennes
Si $a > 0$ et $b > 0$, alors $\sqrt{ab} \leqslant \dfrac{a + b}{2}$ : la moyenne **géométrique** ne dépasse pas la moyenne **arithmétique**. On calcule la différence :
$$\frac{a + b}{2} - \sqrt{ab} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} \geqslant 0$$
Il y a égalité seulement si $a = b$.
:::

:::question A-t-on toujours $a < a^2$ ?
Non : $0{,}5^2 = 0{,}25$. Et pour $a = 0$ ou $a = 1$, les deux nombres sont égaux.
:::`
      },
      {
        title: '5. La valeur absolue est une distance',
        content: r`:::definition Valeur absolue
La **valeur absolue** de $x$, notée $|x|$, est la distance entre $x$ et $0$ sur la droite graduée :
• si $x \geqslant 0$, alors $|x| = x$ ;
• si $x < 0$, alors $|x| = -x$.
:::

:::propriete Distance entre deux réels
La distance entre les nombres $a$ et $b$ est $|a - b|$. Elle est égale à $|b - a|$.
:::

` + DISTANCES + r`

:::exemple
La distance entre $-3$ et $2$ est $|2 - (-3)| = |5| = 5$. Dans l'autre ordre, $|{-3} - 2| = |{-5}| = 5$.
:::

:::question $|x| = -x$ peut-il être vrai, alors qu'une distance n'est jamais négative ?
Oui. Si $x = -7$, alors $-x = 7$ : le nombre $-x$ est positif quand $x$ est négatif. C'est pourquoi $\sqrt{x^2} = |x|$ pour tout réel $x$.
:::`
      },
      {
        title: '6. Les nombres proches d\'une valeur',
        content: r`:::idee
Quels sont les nombres dont la distance au nombre $4$ est inférieure ou égale à $3$ ? On part de $4$ et on avance de $3$ de chaque côté.
:::

` + RAYON + r`

:::propriete Centre et rayon
Soit $a$ un réel et $r > 0$.
• $|x - a| \leqslant r$ équivaut à $x \in [a - r ; a + r]$, l'intervalle de **centre** $a$ et de **rayon** $r$. Avec $<$, les bornes sont exclues.
• $|x - a| = r$ a deux solutions : $a - r$ et $a + r$.
:::

:::exemple
• $|x - 4| \leqslant 3$ équivaut à $x \in [1 ; 7]$.
• $|x - 4| = 3$ a pour solutions $S = \{1 ; 7\}$. Avec des accolades, il n'y a que ces deux nombres.
• Le four de l'introduction : $|T - 180| \leqslant 5$, donc $T \in [175 ; 185]$.
:::

:::question $|x - 6| < 2$ veut-il dire $x < 8$ ?
Non. $x = 0$ vérifie $x < 8$, mais $|0 - 6| = 6$. Il faut limiter **des deux côtés** : $4 < x < 8$.
:::`
      },
      {
        title: '7. Encadrer et arrondir',
        content: r`:::definition Amplitude
L'**amplitude** d'un encadrement est l'écart entre ses deux bornes.
:::

:::exemple
$2{,}64 < \sqrt{7} < 2{,}65$ est un encadrement d'amplitude $0{,}01 = 10^{-2}$. Le nombre $2{,}64$ est une valeur approchée de $\sqrt{7}$ **par défaut** à $10^{-2}$ près ; $2{,}65$, **par excès**.
:::

:::definition Chiffres significatifs
On les compte à partir du **premier chiffre non nul**.
:::

:::exemple
• $0{,}004\,567 \approx 0{,}004\,6$ avec $2$ chiffres significatifs.
• $12\,345 \approx 12\,300$ avec $3$ chiffres significatifs : $1{,}23 \times 10^4$.
:::

:::methode Adapter la précision d'un résultat
Un produit ou un quotient de mesures ne peut pas être plus précis qu'elles. On l'arrondit avec autant de chiffres significatifs que la mesure qui en a le **moins**.
:::

:::question Un champ mesure $52{,}3$ m sur $9{,}6$ m. Faut-il annoncer $502{,}08$ m² ?
Non : $9{,}6$ n'a que deux chiffres significatifs. On annonce environ $500$ m².
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre une inéquation avec valeur absolue',
        example: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x + 5| < 3$.`,
        steps: [
          r`**Faire apparaître une différence.** $|x + 5| = |x - (-5)|$ : c'est la distance entre $x$ et $-5$.`,
          r`**Calculer les bornes.** $-5 - 3 = -8$ et $-5 + 3 = -2$.`,
          r`**Conclure.** L'inégalité est stricte, les bornes sont exclues : $S = \,]-8 ; -2[$.`
        ]
      },
      {
        title: r`Méthode : Écrire un intervalle avec une valeur absolue`,
        example: r`Traduire $x \in [-9 ; 1]$ par une inégalité de la forme $|x - c| \leqslant r$.`,
        steps: [
          r`**Calculer le centre.** C'est la moyenne des bornes : $c = \dfrac{-9 + 1}{2} = -4$.`,
          r`**Calculer le rayon.** C'est la moitié de la longueur : $r = \dfrac{1 - (-9)}{2} = 5$.`,
          r`**Conclure.** $|x - (-4)| \leqslant 5$, c'est-à-dire $|x + 4| \leqslant 5$.`
        ]
      },
      {
        title: 'Méthode : Intersection et réunion d\'intervalles définis par des inégalités',
        example: r`$I$ est l'ensemble des réels $x$ tels que $-2 < x \leqslant 5$, et $J$ celui des réels $x$ tels que $x \geqslant 3$. Déterminer $I \cap J$ et $I \cup J$.`,
        steps: [
          r`**Traduire en intervalles.** $I = \,]-2 ; 5]$ et $J = [3 ; +\infty[$.`,
          r`**Dessiner.** On place $-2$, $3$ et $5$ sur une droite, puis on trace $I$ et $J$ l'un sous l'autre.`,
          r`**Lire la partie commune.** Elle va de $3$ à $5$, inclus tous les deux : $I \cap J = [3 ; 5]$.`,
          r`**Lire tout ce qui est couvert.** $I \cup J = \,]-2 ; +\infty[$.`
        ]
      },
      {
        title: 'Méthode : Encadrer une expression',
        example: r`On sait que $1 \leqslant x \leqslant 4$. Encadrer $-3x + 2$.`,
        steps: [
          r`**Multiplier d'abord.** $-3$ est négatif, le sens change : $-3 \geqslant -3x \geqslant -12$.`,
          r`**Remettre dans l'ordre croissant.** $-12 \leqslant -3x \leqslant -3$.`,
          r`**Ajouter ensuite.** $-10 \leqslant -3x + 2 \leqslant -1$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux expressions par le signe de leur différence',
        example: r`Montrer que $(x + 1)^2 \geqslant 2x + 1$ pour tout réel $x$.`,
        steps: [
          r`**Calculer la différence.** $(x + 1)^2 - (2x + 1) = x^2 + 2x + 1 - 2x - 1 = x^2$.`,
          r`**Trouver son signe.** Un carré est positif ou nul : $x^2 \geqslant 0$.`,
          r`**Conclure.** $(x + 1)^2 \geqslant 2x + 1$, avec égalité seulement pour $x = 0$.`
        ]
      },
      {
        title: 'Méthode : Encadrer une racine carrée par balayage',
        example: r`Encadrer $\sqrt{7}$ avec une amplitude de $0{,}1$.`,
        steps: [
          r`**Encadrer par deux entiers.** $2^2 = 4$ et $3^2 = 9$, donc $2 < \sqrt{7} < 3$.`,
          r`**Avancer de $0{,}1$ en $0{,}1$.** $2{,}6^2 = 6{,}76 < 7$, mais $2{,}7^2 = 7{,}29 > 7$.`,
          r`**Conclure.** $2{,}6 < \sqrt{7} < 2{,}7$. Pour plus de précision, on recommence entre ces deux nombres.`
        ]
      },
      {
        title: r`Méthode : Résoudre une inéquation du type $|x - a| > r$ (pour aller plus loin)`,
        example: r`Résoudre dans $\mathbb{R}$ l'inéquation $|x + 1| > 4$.`,
        steps: [
          r`**Interpréter.** On cherche les réels dont la distance à $-1$ est strictement supérieure à $4$.`,
          r`**Calculer les bornes.** $-1 - 4 = -5$ et $-1 + 4 = 3$.`,
          r`**Conclure.** Les solutions sont à l'extérieur :
$$S = \,]-\infty ; -5[ \,\cup\, ]3 ; +\infty[$$`
        ]
      }
    ],
    traps: [
      r`Multiplier ou diviser par un nombre **négatif** change le sens : $-3x \leqslant 12$ équivaut à $x \geqslant -4$.`,
      r`$|x + 4|$ est la distance à $-4$, et non à $4$ : $|x + 4| = |x - (-4)|$.`,
      r`$|x - 6| < 2$ limite $x$ des deux côtés : $4 < x < 8$, et pas seulement $x < 8$.`,
      r`Une distance n'est jamais négative : $|x - 2| = -3$ n'a aucune solution.`,
      r`Un crochet n'enferme jamais l'infini : $[2 ; +\infty[$, et non $[2 ; +\infty]$.`,
      r`$|a + b|$ n'est pas toujours égal à $|a| + |b|$ : $|3 + (-5)| = 2$, mais $|3| + |{-5}| = 8$.`
    ],
    recap: [
      r`**Crochet** vers l'intérieur : borne incluse. Vers l'extérieur : borne exclue.`,
      r`$I \cap J$ : dans $I$ **et** dans $J$. $I \cup J$ : dans au moins l'un des deux.`,
      r`Multiplier par un nombre **négatif** change le sens de l'inégalité.`,
      r`**Comparer** : signe de $a - b$, ou quotient $\dfrac{a}{b}$ comparé à $1$ (nombres positifs).`,
      r`**Pour aller plus loin** : si $0 < a < 1$, alors $a^3 < a^2 < a$. Si $a > 1$, alors $a < a^2 < a^3$.`,
      r`$|a - b|$ est la **distance** entre $a$ et $b$.`,
      r`$|x - a| \leqslant r$ équivaut à $x \in [a - r ; a + r]$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
