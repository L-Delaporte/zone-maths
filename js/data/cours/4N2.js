/**
 * Cours 4N2 : fractions et nombres rationnels. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const INK = 'var(--text-main, #0f172a)', GRIS = 'var(--text-muted, #64748b)', BLEU = 'var(--fig-bleu, #2563eb)', ROUGE = 'var(--fig-rouge, #dc2626)', VERT = 'var(--fig-vert, #047857)', ORANGE = 'var(--fig-orange, #b45309)';
  const fig = (w, h, label, body) => `<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">${body}</svg>`;
  const T = (x, y, s, c = INK, plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="15" fill="${c}"${plus}>${s}</text>`;
  const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
  const range = (n) => [...Array(n).keys()];

  // Les 2/3 de 4/5 : 5 colonnes, 3 lignes, 8 cases sur 15
  const PRODUIT = fig(330, 190, 'Rectangle partagé en 5 colonnes et 3 lignes égales, soit 15 cases. Les 4 premières colonnes sont teintées en bleu : ce sont les 4/5 du rectangle. Dans ces colonnes, les 2 premières lignes sont marquées d\'un point : 8 cases sur 15.',
    `<rect x="40" y="20" width="176" height="120" fill="${BLEU}" fill-opacity="0.18"/>`
    + range(4).map((c) => range(2).map((l) => `<circle cx="${62 + 44 * c}" cy="${40 + 40 * l}" r="8" fill="${BLEU}"/>`).join('')).join('')
    + `<rect x="40" y="20" width="220" height="120" fill="none" stroke="${INK}" stroke-width="2"/>`
    + range(4).map((c) => L(84 + 44 * c, 20, 84 + 44 * c, 140, GRIS, 1.2)).join('') + range(2).map((l) => L(40, 60 + 40 * l, 260, 60 + 40 * l, GRIS, 1.2)).join('')
    + L(40, 152, 216, 152, BLEU, 2.5) + T(128, 172, '4/5 du rectangle', BLEU) + L(272, 20, 272, 100, BLEU, 2.5) + T(298, 65, '2/3', BLEU));

  // 3 : 3/4 = 4, une bande de longueur 3 découpée en morceaux de 3/4
  const QUOTIENT = fig(330, 118, 'Bande de longueur 3 graduée de 0 à 3. Elle est découpée en quatre morceaux de longueur 3/4, qui la remplissent exactement.',
    range(4).map((k) => `<rect x="${30 + 67.5 * k}" y="24" width="67.5" height="38" fill="${k % 2 ? ORANGE : BLEU}" fill-opacity="0.2" stroke="${INK}" stroke-width="1.5"/>` + T(63.75 + 67.5 * k, 48, '3/4')).join('')
    + L(30, 78, 300, 78) + range(4).map((k) => L(30 + 90 * k, 73, 30 + 90 * k, 83) + T(30 + 90 * k, 102, k)).join(''));

  // Ordre des opposés sur une droite graduée
  const X = (v) => 170 + 140 * v;
  const DROITE = fig(340, 100, 'Droite graduée de −1 à 1. De gauche à droite : −1, −3/4, −1/3, 0, 1/3, 3/4, 1. Les points −3/4 et −1/3 sont dans l\'ordre inverse de leurs opposés 1/3 et 3/4.',
    L(10, 50, 328, 50) + `<path d="M328 50 l-9 -5 v10 z" fill="${INK}"/>`
    + [-1, 0, 1].map((v) => L(X(v), 44, X(v), 56) + T(X(v), 76, String(v).replace('-', '−'))).join('')
    + [[-3 / 4, '−3/4', ROUGE], [-1 / 3, '−1/3', ORANGE], [1 / 3, '1/3', ORANGE], [3 / 4, '3/4', ROUGE]].map(([v, s, c]) => `<circle cx="${Math.round(X(v) * 10) / 10}" cy="50" r="5.5" fill="${c}"/>` + T(Math.round(X(v) * 10) / 10, 32, s, c)).join(''));

  // Les nombres premiers inférieurs à 100
  const premier = (n) => n > 1 && range(n).slice(2).every((d) => n % d);
  const GRILLE = fig(330, 330, 'Tableau des entiers de 1 à 100, dix par ligne. Les 25 nombres premiers sont sur fond bleu : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89 et 97.',
    range(100).map((i) => i + 1).filter(premier).map((n) => `<rect x="${6 + 32 * ((n - 1) % 10)}" y="${6 + 32 * Math.floor((n - 1) / 10)}" width="30" height="30" rx="6" fill="${BLEU}"/>`).join('')
    + `<g text-anchor="middle" font-size="14">` + range(100).map((i) => i + 1).map((n) => `<text x="${21 + 32 * ((n - 1) % 10)}" y="${26 + 32 * Math.floor((n - 1) / 10)}" fill="${premier(n) ? '#ffffff' : GRIS}"${premier(n) ? ' font-weight="700"' : ''}>${n}</text>`).join('') + '</g>');

  // Divisions successives de 252
  const ETAPES = [[252, 2], [126, 2], [63, 3], [21, 3], [7, 7], [1, '']];
  const DIVISIONS = fig(220, 172, 'Divisions successives, un trait vertical sépare deux colonnes. À gauche : 252, 126, 63, 21, 7, 1. À droite, les diviseurs premiers : 2, 2, 3, 3, 7.',
    L(110, 8, 110, 164, GRIS) + ETAPES.map(([n, d], i) => `<text x="98" y="${26 + 27 * i}" text-anchor="end" font-size="16" fill="${INK}">${n}</text>` + (d ? `<text x="124" y="${26 + 27 * i}" font-size="16" font-weight="700" fill="${BLEU}">${d}</text>` : '')).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4N2'] || {};
  window.MATHS_COURSES['4N2'] = {
    title: '4N2 : Fractions et nombres rationnels : 4 opérations',
    domain: 'Nombres et Calculs',
    intro: r`Un pâtissier garde les $\dfrac{4}{5}$ d'une plaque de chocolat. Il utilise les $\dfrac{2}{3}$ de ce morceau. Quelle part de la plaque a-t-il utilisée ?

**La question du chapitre :** comment multiplier, diviser, additionner et comparer des fractions, y compris avec des nombres négatifs ? On découvre aussi les **nombres premiers** : ils permettent de simplifier n'importe quelle fraction.`,
    prerequis: [
      { id: '5N3', pour: 'reconnaître des fractions égales, additionner deux fractions' },
      { id: '4N1', pour: 'trouver le signe d\'un produit ou d\'un quotient' },
      { id: '5N1', pour: 'priorités opératoires, critères de divisibilité' }
    ],
    objectives: [
      'Multiplier des fractions en simplifiant avant de calculer.',
      'Donner l\'inverse d\'un nombre, et diviser en multipliant par l\'inverse.',
      'Additionner et soustraire des fractions avec un dénominateur commun.',
      'Enchaîner plusieurs opérations en respectant les priorités.',
      'Comparer, ranger et encadrer des nombres rationnels.',
      'Reconnaître un nombre premier inférieur à 100.',
      'Décomposer un entier en produit de facteurs premiers, pour simplifier une fraction ou résoudre un problème de partage.'
    ],
    keyPoints: [
      {
        title: '1. Qu\'est-ce qu\'un nombre rationnel ?',
        content: r`:::idee
Une fraction est un nombre : c'est le résultat **exact** d'une division.
:::

:::definition Quotient
$\dfrac{a}{b}$ (avec $b \neq 0$) est le nombre qui, multiplié par $b$, donne $a$ :
$$\frac{a}{b} \times b = a$$
:::

:::definition Nombre rationnel
Un **nombre rationnel** est un nombre qui peut s'écrire comme le quotient de deux entiers relatifs.
:::

:::exemple
• $\dfrac{-3}{7}$ est un nombre rationnel.
• $5 = \dfrac{5}{1}$ : tout entier est un nombre rationnel.
• $-0{,}25 = \dfrac{-25}{100}$ : tout nombre décimal aussi.
• $\dfrac{1{,}2}{0{,}7} = \dfrac{1{,}2 \times 10}{0{,}7 \times 10} = \dfrac{12}{7}$ : on multiplie en haut et en bas par $10$ pour obtenir des entiers.
:::

:::attention Un nombre rationnel n'est pas toujours décimal
Quand on divise $1$ par $3$, le reste vaut toujours $1$ : la division ne s'arrête jamais. Le nombre $\dfrac{1}{3}$ n'est donc pas décimal.
:::

:::methode Savoir si un quotient est décimal
On le simplifie, puis on cherche à l'écrire avec un dénominateur $10$, $100$ ou $1\,000$. Sinon, on pose la division.
• $\dfrac{6}{15} = \dfrac{2}{5} = \dfrac{4}{10} = 0{,}4$ est décimal.
• $5 \div 6 = 0{,}8333\ldots$ ne s'arrête pas : $\dfrac{5}{6}$ n'est pas décimal.
:::

:::question A-t-on le droit d'écrire $\dfrac{1}{3} = 0{,}33$ ?
Non : $0{,}33 \times 3 = 0{,}99$, et non $1$. On écrit $\dfrac{1}{3} \approx 0{,}33$, et on garde la fraction dans les calculs.
:::

:::remarque Pour aller plus loin
Une fraction qu'on ne peut plus simplifier est décimale seulement si son dénominateur n'a pas d'autre facteur premier que $2$ et $5$.
:::`
      },
      {
        title: '2. Multiplier deux fractions',
        content: r`:::idee
« Prendre les $\dfrac{2}{3}$ **de** $\dfrac{4}{5}$ », c'est calculer $\dfrac{2}{3} \times \dfrac{4}{5}$.
:::

Voici la plaque du pâtissier. Il garde les $\dfrac{4}{5}$ (en bleu), et en utilise les $\dfrac{2}{3}$ (cases marquées d'un point).

` + PRODUIT + r`

Il y a $3 \times 5 = 15$ cases, dont $2 \times 4 = 8$ sont marquées : il a utilisé $\dfrac{8}{15}$ de la plaque.

:::propriete Produit de deux fractions
On multiplie les numérateurs entre eux et les dénominateurs entre eux :
$$\frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d} \qquad (b \neq 0,\ d \neq 0)$$
:::

:::methode Dans cet ordre
1. On trouve le **signe** du résultat.
2. On **décompose** les nombres pour simplifier.
3. On multiplie **à la fin**, avec de petits nombres.
:::

:::exemple
Deux nombres négatifs : le produit est positif.
$$\begin{aligned} \frac{-15}{14} \times \frac{21}{-25} &= \frac{15 \times 21}{14 \times 25} \\ &= \frac{(3 \times 5) \times (3 \times 7)}{(2 \times 7) \times (5 \times 5)} \\ &= \frac{3 \times 3}{2 \times 5} = \frac{9}{10} \end{aligned}$$
On a divisé en haut et en bas par $5$, puis par $7$.
:::

:::demonstration Pourquoi cette règle est vraie
1. Par définition du quotient, $\dfrac{a}{b} \times b = a$ et $\dfrac{c}{d} \times d = c$.
2. On peut changer l'ordre des facteurs d'un produit :
$$\left(\frac{a}{b} \times \frac{c}{d}\right) \times (b \times d) = \left(\frac{a}{b} \times b\right) \times \left(\frac{c}{d} \times d\right) = a \times c$$
3. Le nombre $\dfrac{a}{b} \times \dfrac{c}{d}$ est donc celui qui, multiplié par $b \times d$, donne $a \times c$. Par définition du quotient, c'est $\dfrac{a \times c}{b \times d}$.
:::

:::question Multiplier un nombre positif le rend-il toujours plus grand ?
Non. $\dfrac{2}{3} \times \dfrac{4}{5}$ est plus petit que $\dfrac{4}{5}$ : on n'en prend qu'une partie. Multiplier par un nombre compris entre $0$ et $1$ donne un résultat plus petit.
:::`
      },
      {
        title: '3. L\'inverse d\'un nombre',
        content: r`:::definition
Deux nombres sont **inverses** si leur produit est égal à $1$.
:::

:::propriete
• L'inverse de $a$ (avec $a \neq 0$) est $\dfrac{1}{a}$.
• L'inverse de $\dfrac{a}{b}$ (avec $a \neq 0$ et $b \neq 0$) est $\dfrac{b}{a}$, car $\dfrac{a}{b} \times \dfrac{b}{a} = \dfrac{a \times b}{b \times a} = 1$.
:::

:::exemple
• L'inverse de $\dfrac{4}{11}$ est $\dfrac{11}{4}$.
• L'inverse de $-7$ est $-\dfrac{1}{7}$, car $(-7) \times \left(-\dfrac{1}{7}\right) = 1$.
• L'inverse de $0{,}25$ est $4$, car $0{,}25 \times 4 = 1$.
:::

:::attention Inverse et opposé, deux mots différents
L'**opposé** de $3$ est $-3$ : leur **somme** vaut $0$. L'**inverse** de $3$ est $\dfrac{1}{3}$ : leur **produit** vaut $1$. Un nombre et son inverse ont le **même signe**.
:::

:::question Tous les nombres ont-ils un inverse ?
Tous sauf $0$ : un produit par $0$ vaut toujours $0$, jamais $1$.
:::`
      },
      {
        title: '4. Diviser par une fraction',
        content: r`:::idee
Combien de morceaux de longueur $\dfrac{3}{4}$ faut-il pour remplir une bande de longueur $3$ ?
:::

` + QUOTIENT + r`

Il en faut $4$, donc $3 \div \dfrac{3}{4} = 4$. On trouve le même résultat en multipliant par l'inverse : $3 \times \dfrac{4}{3} = 4$.

:::propriete Quotient de deux fractions
Diviser par un nombre non nul, c'est **multiplier par son inverse** :
$$\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c} \qquad (b,\ c,\ d \neq 0)$$
Le quotient s'écrit aussi avec un grand trait de fraction :
$$\frac{\ \dfrac{a}{b}\ }{\dfrac{c}{d}} = \frac{a}{b} \times \frac{d}{c}$$
:::

:::exemple
$$\begin{aligned} -\frac{5}{6} \div \frac{10}{9} &= -\frac{5}{6} \times \frac{9}{10} \\ &= -\frac{5 \times 3 \times 3}{2 \times 3 \times 2 \times 5} = -\frac{3}{4} \end{aligned}$$
:::

:::attention
Seule la **deuxième** fraction, celle par laquelle on divise, est inversée. On ne simplifie rien avant d'avoir écrit la multiplication.
:::

:::demonstration Pourquoi multiplier par l'inverse ?
Le quotient de $\dfrac{a}{b}$ par $\dfrac{c}{d}$ est le nombre qui, multiplié par $\dfrac{c}{d}$, donne $\dfrac{a}{b}$. Le nombre $\dfrac{a}{b} \times \dfrac{d}{c}$ convient :
$$\left(\frac{a}{b} \times \frac{d}{c}\right) \times \frac{c}{d} = \frac{a}{b} \times \left(\frac{d}{c} \times \frac{c}{d}\right) = \frac{a}{b} \times 1 = \frac{a}{b}$$
:::

:::question Sans calculer : $6 \div \dfrac{1}{2}$ est-il plus petit ou plus grand que $6$ ?
Plus grand : il y a $12$ demis dans $6$. Diviser par un nombre compris entre $0$ et $1$ donne un résultat plus grand.
:::`
      },
      {
        title: '5. Additionner et soustraire',
        content: r`:::idee
On n'additionne que des parts **de même taille**. Il faut donc un dénominateur commun.
:::

:::propriete
On additionne (ou on soustrait) les numérateurs, et on **garde** le dénominateur :
$$\begin{gathered} \frac{a}{d} + \frac{b}{d} = \frac{a + b}{d} \\ \frac{a}{d} - \frac{b}{d} = \frac{a - b}{d} \end{gathered}$$
:::

:::exemple Dénominateurs différents
Un multiple commun de $6$ et $4$ est $12$.
$$\begin{aligned} \frac{5}{6} - \frac{7}{4} &= \frac{5 \times 2}{6 \times 2} - \frac{7 \times 3}{4 \times 3} \\ &= \frac{10}{12} - \frac{21}{12} = -\frac{11}{12} \end{aligned}$$
:::

:::remarque
Le produit des dénominateurs est toujours un multiple commun. Le plus petit multiple commun donne des calculs plus simples.
:::

:::question Pourquoi $\dfrac{1}{2} + \dfrac{1}{3}$ ne vaut-il pas $\dfrac{2}{5}$ ?
$\dfrac{2}{5}$ est plus petit que $\dfrac{1}{2}$ : c'est impossible, on a ajouté quelque chose. Le résultat juste est $\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$.
:::`
      },
      {
        title: '6. Comparer, ranger, encadrer',
        content: r`:::methode Comparer deux fractions
On les écrit avec un même dénominateur **positif**. La plus grande est celle qui a le plus grand numérateur.
:::

:::exemple
Pour $\dfrac{5}{6}$ et $\dfrac{7}{9}$, le dénominateur $18$ convient :
$$\frac{5}{6} = \frac{15}{18} \quad \text{et} \quad \frac{7}{9} = \frac{14}{18}$$
Comme $14 < 15$, on a $\dfrac{7}{9} < \dfrac{5}{6}$.
:::

Avec des nombres négatifs, l'ordre s'inverse :

` + DROITE + r`

$\dfrac{1}{3} < \dfrac{3}{4}$, mais $-\dfrac{3}{4} < -\dfrac{1}{3}$ : le plus petit est le plus à gauche.

:::exemple Encadrer entre deux entiers qui se suivent
$17 = 3 \times 5 + 2$, donc $\dfrac{17}{5} = 3 + \dfrac{2}{5}$, avec $\dfrac{2}{5}$ compris entre $0$ et $1$ :
$$\begin{gathered} 3 < \frac{17}{5} < 4 \\ -4 < -\frac{17}{5} < -3 \end{gathered}$$
On peut encadrer plus finement : $3 \times 0{,}66 = 1{,}98$ et $3 \times 0{,}67 = 2{,}01$, donc $0{,}66 < \dfrac{2}{3} < 0{,}67$.
:::

:::question Comment comparer très vite $\dfrac{8}{7}$ et $\dfrac{11}{12}$ ?
On les compare à $1$ : $\dfrac{8}{7} > 1$ et $\dfrac{11}{12} < 1$, donc $\dfrac{11}{12} < \dfrac{8}{7}$. Aucun calcul n'est nécessaire.
:::`
      },
      {
        title: '7. Les nombres premiers',
        content: r`:::definition
Un **nombre premier** est un entier naturel qui a **exactement deux diviseurs** : $1$ et lui-même.
:::

Le nombre $1$ n'est pas premier : il n'a qu'un seul diviseur. Le nombre $2$ est le seul nombre premier pair.

Voici les $25$ nombres premiers inférieurs à $100$ :

` + GRILLE + r`

:::methode Un entier inférieur à 100 est-il premier ?
On teste s'il est divisible par $2$, $3$, $5$ ou $7$. S'il ne l'est par aucun de ces nombres (et si ce n'est pas l'un d'eux), il est premier.
:::

:::exemple
• $91 = 7 \times 13$ : $91$ n'est pas premier.
• $89$ n'est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$ : il est premier.
:::

:::demonstration Pourquoi s'arrêter à $7$ ?
Supposons qu'un entier ne soit divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, et qu'il ne soit pas premier. Il s'écrit $a \times b$, avec $a$ et $b$ au moins égaux à $11$. Il vaut donc au moins $11 \times 11 = 121$ : il n'est pas inférieur à $100$.
:::

:::question $51$ est impair : est-il premier ?
Non. $5 + 1 = 6$ est un multiple de $3$, donc $51$ est divisible par $3$ : $51 = 3 \times 17$.
:::`
      },
      {
        title: '8. Décomposer un entier en facteurs premiers',
        content: r`:::propriete Décomposition (admise)
Tout entier supérieur ou égal à $2$ est premier, ou s'écrit comme un **produit de nombres premiers**. Cette écriture est unique, à l'ordre des facteurs près.
:::

:::methode Diviser, encore et encore
On divise par le plus petit nombre premier possible, puis on recommence avec le quotient, jusqu'à obtenir $1$.
:::

` + DIVISIONS + r`

:::exemple
On lit les facteurs dans la colonne de droite :
$$252 = 2 \times 2 \times 3 \times 3 \times 7 = 2^2 \times 3^2 \times 7$$
:::

:::question $252 = 4 \times 63$ est-il une décomposition en facteurs premiers ?
Non : l'égalité est juste, mais $4$ et $63$ ne sont pas premiers. Il faut continuer : $4 = 2 \times 2$ et $63 = 3 \times 3 \times 7$.
:::`
      },
      {
        title: '9. Utiliser une décomposition',
        content: r`:::exemple Simplifier une fraction
On décompose, puis on divise en haut et en bas par les facteurs communs.
$$\frac{126}{210} = \frac{2 \times 3 \times 3 \times 7}{2 \times 3 \times 5 \times 7} = \frac{3}{5}$$
:::

:::exemple Résoudre un problème de partage
On répartit $168$ crayons et $252$ gommes en lots identiques, sans reste. Combien de lots peut-on faire **au plus** ?

Le nombre de lots divise à la fois $168$ et $252$.
$$\begin{aligned} 168 &= 2^3 \times 3 \times 7 \\ 252 &= 2^2 \times 3^2 \times 7 \end{aligned}$$
On garde les facteurs communs, avec le **plus petit** exposant : $2^2 \times 3 \times 7 = 84$.

On peut faire $84$ lots, avec chacun $168 \div 84 = 2$ crayons et $252 \div 84 = 3$ gommes.
:::

:::question Pourquoi prendre le plus petit exposant ?
$2^3$ divise $168$, mais pas $252$, qui ne contient que deux facteurs $2$. Le nombre de lots doit diviser les **deux** nombres.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Enchaînement d\'opérations avec fractions',
        example: r`Calculer $B = \dfrac{2}{3} - \dfrac{5}{3} \times \dfrac{6}{25}$.`,
        steps: [
          r`**Repérer la priorité.** La multiplication passe avant la soustraction.`,
          r`**Calculer le produit.** $\dfrac{5 \times 6}{3 \times 25} = \dfrac{5 \times 3 \times 2}{3 \times 5 \times 5} = \dfrac{2}{5}$.`,
          r`**Réduire au même dénominateur.** $B = \dfrac{2}{3} - \dfrac{2}{5} = \dfrac{10}{15} - \dfrac{6}{15}$.`,
          r`**Conclure.** $B = \dfrac{4}{15}$. On vérifie qu'on ne peut plus simplifier.`
        ]
      },
      {
        title: 'Méthode : Calculer un quotient de fractions',
        example: r`Calculer $C = \left(\dfrac{2}{3} - \dfrac{1}{4}\right) \div \dfrac{5}{6}$.`,
        steps: [
          r`**Commencer par les parenthèses.** $\dfrac{2}{3} - \dfrac{1}{4} = \dfrac{8}{12} - \dfrac{3}{12} = \dfrac{5}{12}$.`,
          r`**Multiplier par l'inverse.** $C = \dfrac{5}{12} \div \dfrac{5}{6} = \dfrac{5}{12} \times \dfrac{6}{5}$.`,
          r`**Simplifier avant de multiplier.** $C = \dfrac{5 \times 6}{2 \times 6 \times 5} = \dfrac{1}{2}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème de « fraction d\'une fraction »',
        example: r`Léa dépense les $\dfrac{2}{5}$ de son argent pour un livre, puis le $\dfrac{1}{3}$ **du reste** au cinéma. Quelle fraction de son argent lui reste-t-il ?`,
        steps: [
          r`**Calculer le premier reste.** $1 - \dfrac{2}{5} = \dfrac{3}{5}$.`,
          r`**Traduire « du reste » par une multiplication.** Cinéma : $\dfrac{1}{3} \times \dfrac{3}{5} = \dfrac{1}{5}$ de son argent.`,
          r`**Calculer le reste final.** $\dfrac{3}{5} - \dfrac{1}{5} = \dfrac{2}{5}$ de son argent.`,
          r`**Contrôler avec un nombre.** Avec $30$ € : livre $12$ €, cinéma $6$ €, reste $12$ €. Et $\dfrac{2}{5} \times 30 = 12$.`
        ]
      },
      {
        title: 'Méthode : Simplifier une fraction grâce aux facteurs premiers',
        example: r`Simplifier $\dfrac{150}{330}$.`,
        steps: [
          r`**Décomposer.** $150 = 2 \times 3 \times 5^2$ et $330 = 2 \times 3 \times 5 \times 11$.`,
          r`**Repérer les facteurs communs.** $2$, $3$ et $5$ sont dans les deux.`,
          r`**Diviser par ces facteurs.** $\dfrac{150}{330} = \dfrac{2 \times 3 \times 5 \times 5}{2 \times 3 \times 5 \times 11} = \dfrac{5}{11}$.`,
          r`**Contrôler par un produit en croix.** $5 \times 330 = 1\,650$ et $11 \times 150 = 1\,650$.`
        ]
      },
      {
        title: 'Méthode : Ranger des fractions dans l\'ordre croissant',
        example: r`Ranger $\dfrac{3}{4}$, $-\dfrac{1}{2}$ et $\dfrac{1}{3}$ dans l'ordre croissant.`,
        steps: [
          r`**Mettre les négatifs à part.** $-\dfrac{1}{2}$ est le plus petit.`,
          r`**Réduire les autres au même dénominateur.** $\dfrac{3}{4} = \dfrac{9}{12}$ et $\dfrac{1}{3} = \dfrac{4}{12}$.`,
          r`**Conclure avec les fractions de départ.** $-\dfrac{1}{2} < \dfrac{1}{3} < \dfrac{3}{4}$.`
        ]
      }
    ],
    traps: [
      r`On n'additionne jamais les dénominateurs : $\dfrac{2}{5} + \dfrac{1}{5} = \dfrac{3}{5}$, et non $\dfrac{3}{10}$.`,
      r`Dans une division, seule la **deuxième** fraction est inversée : $\dfrac{3}{4} \div \dfrac{5}{7} = \dfrac{3}{4} \times \dfrac{7}{5}$.`,
      r`On ne simplifie pas à travers un signe $\div$ : on écrit d'abord la multiplication par l'inverse.`,
      r`Entre deux nombres négatifs, le plus petit est le plus loin de zéro : $-\dfrac{5}{6} < -\dfrac{7}{9}$.`,
      r`$0{,}33$ n'est qu'une valeur approchée de $\dfrac{1}{3}$.`,
      r`$1$ n'est pas un nombre premier : il n'a qu'un seul diviseur.`,
      r`Un nombre impair n'est pas toujours premier : $51 = 3 \times 17$ et $91 = 7 \times 13$.`,
      r`Dans $60 = 4 \times 15$, les facteurs ne sont pas premiers. La décomposition est $60 = 2^2 \times 3 \times 5$.`
    ],
    recap: [
      r`**Multiplier** : numérateurs entre eux, dénominateurs entre eux. On simplifie avant de calculer.`,
      r`**Inverse** de $\dfrac{a}{b}$ : $\dfrac{b}{a}$. Leur produit vaut $1$, et ils ont le même signe.`,
      r`**Diviser** par une fraction, c'est multiplier par son inverse.`,
      r`**Additionner, soustraire, comparer** : avec un dénominateur commun.`,
      r`« Prendre une fraction **de** » se traduit par une multiplication.`,
      r`Un **nombre premier** a exactement deux diviseurs : $1$ et lui-même.`,
      r`**Décomposer** en facteurs premiers sert à simplifier une fraction et à trouver un diviseur commun.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
