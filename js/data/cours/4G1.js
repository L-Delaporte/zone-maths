/**
 * Cours 4G1 (4e) : théorème de Pythagore et réciproque. Format : README, « Cours ». Contenu original.
 * Sur toutes les figures : l'hypoténuse en rouge, les côtés de l'angle droit en bleu et en orange.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, polygone, rect, L, T, cote, droit, code } = window.MathsGenerators.atelierFigures;
  const trait = (P, Q, c, w = 3) => L(P[0], P[1], Q[0], Q[1], { c, w });
  const gras = (P, s) => T(P[0], P[1], s, { g: 700 });
  /** Triangle rectangle en S : [SP] bleu, [SQ] orange, [PQ] rouge */
  const rectangle = (S, P, Q, f = 0.08) => polygone([S, P, Q], { fond: C.gris, f, c: C.gris, w: 1 }) + droit(S, P, Q) + trait(S, P, C.bleu) + trait(S, Q, C.orange) + trait(P, Q, C.rouge, 3.5);
  const long = (P, Q, s, dedans, c) => cote(P, Q, s, dedans, { c, g: 700 });

  // L'hypoténuse, dans deux positions
  const a = [16, 100], b = [16, 20], c = [126, 100], d = [250, 24], e = [190, 78], f = [313, 94];
  const HYPOTENUSE = fig('Deux triangles rectangles. Le triangle ABC est rectangle en A : son hypoténuse [BC], en rouge, est en face de l\'angle droit. Le triangle DEF, tourné, est rectangle en D : son hypoténuse [EF], en rouge, est en face de l\'angle droit.',
    rectangle(a, b, c) + gras([8, 118], 'A') + gras([16, 12], 'B') + gras([134, 118], 'C')
    + rectangle(d, e, f) + gras([250, 14], 'D') + gras([178, 88], 'E') + gras([326, 104], 'F'));

  // Triangle de côtés 3, 4 et 5, avec un carré quadrillé sur chaque côté
  const u = 21, pt = (x, y) => [(x + 3) * u, (7 - y) * u];
  const carre = (O, I, J, n, couleur) => {
    const p = (i, j) => pt(O[0] + I[0] * i / n + J[0] * j / n, O[1] + I[1] * i / n + J[1] * j / n);
    let s = polygone([p(0, 0), p(n, 0), p(n, n), p(0, n)], { fond: couleur, f: 0.18, c: couleur, w: 2 });
    for (let k = 1; k < n; k++) s += trait(p(k, 0), p(k, n), couleur, 0.8) + trait(p(0, k), p(n, k), couleur, 0.8);
    return s;
  };
  const CARRES = fig('Triangle rectangle dont les côtés mesurent 3, 4 et 5 carreaux. Un carré quadrillé est construit sur chaque côté, à l\'extérieur. Le carré bleu contient 9 carreaux, le carré orange 16 carreaux, et le carré rouge, construit sur l\'hypoténuse, 25 carreaux.',
    carre([0, 0], [0, 3], [-3, 0], 3, C.bleu) + carre([0, 0], [4, 0], [0, -4], 4, C.orange) + carre([4, 0], [-4, 3], [3, 4], 5, C.rouge)
    + rectangle(pt(0, 0), pt(0, 3), pt(4, 0), 0.05)
    + T(...pt(-1.5, 1.25), '9', { g: 700, t: 20, c: C.bleu, h: 1 }) + T(...pt(2, -2.3), '16', { g: 700, t: 20, c: C.orange, h: 1 }) + T(...pt(3.5, 3.2), '25', { g: 700, t: 20, c: C.rouge, h: 1 }));

  // Deux carrés de côté a + b, découpés de deux façons
  const m = 50, n = 90, s = m + n, x = s + 28, tri = (...P) => polygone(P, { fond: C.gris, f: 0.2, c: C.gris, w: 1.4 });
  const bleu = { c: C.bleu, g: 700 }, orange = { c: C.orange, g: 700 }, rouge = { c: C.rouge, g: 700 };
  const DECOUPAGE = fig('Deux carrés de côté a + b. À gauche, quatre triangles rectangles identiques gris occupent les coins ; il reste au centre un carré rouge de côté c. À droite, les quatre mêmes triangles gris forment deux rectangles ; il reste un carré bleu de côté a et un carré orange de côté b.',
    polygone([[m, 0], [s, m], [n, s], [0, n]], { fond: C.rouge, f: 0.18, c: C.rouge, w: 2.4 })
    + tri([0, 0], [m, 0], [0, n]) + tri([s, 0], [s, m], [m, 0]) + tri([s, s], [n, s], [s, m]) + tri([0, s], [0, n], [n, s])
    + T(s / 2, s / 2 + 6, 'c²', { ...rouge, t: 20 }) + T(m / 2, -7, 'a', bleu) + T(m + n / 2, -7, 'b', orange) + T(-10, n / 2, 'b', orange) + T(-10, n + m / 2 + 4, 'a', bleu)
    + rect(x, 0, m, m, { fond: C.bleu, f: 0.18, c: C.bleu, w: 2.4 }) + rect(x + m, m, n, n, { fond: C.orange, f: 0.18, c: C.orange, w: 2.4 })
    + tri([x + m, 0], [x + s, 0], [x + m, m]) + tri([x + s, 0], [x + s, m], [x + m, m]) + tri([x, m], [x + m, m], [x, s]) + tri([x + m, m], [x + m, s], [x, s])
    + T(x + m / 2, m / 2 + 6, 'a²', { ...bleu, t: 20 }) + T(x + m + n / 2, m + n / 2 + 6, 'b²', { ...orange, t: 20 }) + T(x + m / 2, -7, 'a', bleu) + T(x + m + n / 2, -7, 'b', orange));

  // Deux côtés de 3 et 4, écartés de trois façons (1 unité vaut 20 px)
  const ouvre = (X, cos, texte, signe, couleur) => {
    const O = [X, 92], P = [X + 80, 92], Q = [X + 60 * cos, 92 - 60 * Math.sqrt(1 - cos * cos)];
    return polygone([O, P, Q], { fond: C.gris, f: 0.08, c: C.gris, w: 1 }) + trait(O, Q, C.bleu) + trait(O, P, C.orange) + trait(P, Q, C.rouge, 3.5) + (cos ? '' : droit(O, P, Q))
      + long(O, Q, '3', P, C.bleu) + T(X + 40, 110, '4', orange) + long(P, Q, texte, O, C.rouge) + T(X + 36, 136, signe, { g: 700, c: couleur, t: 15 });
  };
  const OUVERTURE = fig('Trois triangles qui ont un côté de 3 et un côté de 4. Si le troisième côté mesure 4, l\'angle est fermé et 4² est inférieur à 25. S\'il mesure 5, l\'angle est droit et 5² est égal à 25. S\'il mesure 6, l\'angle est ouvert et 6² est supérieur à 25.',
    ouvre(0, 9 / 24, '4', '16 < 25', C.encre) + ouvre(108, 0, '5', '25 = 25', C.vert) + ouvre(240, -11 / 24, '6', '36 > 25', C.encre));

  // Trois situations : l'échelle, l'écran, le triangle isocèle
  const hachures = (x0, y0) => [0, 1, 2, 3, 4, 5, 6].map((k) => L(x0, y0 + 14 * k, x0 - 8, y0 + 8 + 14 * k, { c: C.gris, w: 1.2 })).join('');
  const SITUATIONS = fig('Trois situations. Une échelle appuyée contre un mur : l\'angle droit est entre le mur et le sol, l\'échelle est l\'hypoténuse. Un écran rectangulaire : l\'angle droit est dans un coin, la diagonale est l\'hypoténuse. Un triangle isocèle et sa hauteur : l\'angle droit est au pied de la hauteur, un des deux côtés égaux est l\'hypoténuse.',
    hachures(12, 2) + L(12, 0, 12, 100, { c: C.gris, w: 2 }) + rectangle([12, 100], [12, 18], [62, 100]) + T(36, 122, 'Échelle', { t: 14, g: 700 })
    + rect(84, 36, 108, 64, { c: C.gris, w: 2 }) + rectangle([192, 100], [192, 36], [84, 100]) + T(138, 122, 'Écran', { t: 14, g: 700 })
    + polygone([[216, 100], [308, 100], [262, 16]], { c: C.gris, w: 2 }) + rectangle([262, 100], [262, 16], [308, 100]) + code([216, 100], [262, 16], 2) + code([308, 100], [262, 16], 2) + T(262, 122, 'Triangle isocèle', { t: 14, g: 700 }));

  // Figures des méthodes
  const mS = [20, 110], M1 = fig('Triangle RST rectangle en S : RS = 12 cm, ST = 35 cm, RT est cherché.', rectangle(mS, [20, 42], [218, 110]) + gras([10, 122], 'S') + gras([14, 34], 'R') + gras([230, 118], 'T') + long(mS, [20, 42], '12 cm', [218, 110], C.bleu) + T(119, 129, '35 cm', orange) + long([20, 42], [218, 110], '?', mS, C.rouge));
  const M2 = fig('Triangle KLM rectangle en L : l\'hypoténuse KM mesure 39 cm, LM = 15 cm, KL est cherché.', rectangle([20, 100], [20, 25], [200, 100]) + gras([10, 113], 'L') + gras([12, 18], 'M') + gras([212, 108], 'K') + long([20, 100], [20, 25], '15 cm', [200, 100], C.bleu) + T(110, 120, '?', orange) + long([20, 25], [200, 100], '39 cm', [20, 100], C.rouge));
  const M4 = fig('Une échelle [HP] est appuyée contre un mur vertical. H est en haut, P est sur le sol et S est au pied du mur. HP = 3 m, SP = 0,9 m, la hauteur SH est cherchée.', hachures(40, 6) + L(40, 0, 40, 134, { c: C.gris, w: 2 }) + L(40, 134, 130, 134, { c: C.gris, w: 2 }) + rectangle([40, 134], [40, 16], [77, 134]) + gras([30, 146], 'S') + gras([52, 13], 'H') + gras([88, 150], 'P') + long([40, 134], [40, 16], '?', [77, 134], C.bleu) + T(60, 151, '0,9 m', orange) + long([40, 16], [77, 134], '3 m', [40, 134], C.rouge));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4G1'] || {};
  window.MATHS_COURSES['4G1'] = {
    title: '4G1 : Théorème de Pythagore, réciproque et contraposée',
    domain: 'Espace et Géométrie',
    intro: r`On veut relever une armoire couchée sur le sol. Elle mesure $2{,}40$ m de haut et $0{,}80$ m de profondeur. Le plafond est à $2{,}50$ m. Va-t-elle le toucher en basculant ?

**La question du chapitre :** comment calculer une longueur sans la mesurer, grâce à un angle droit ? Et comment prouver qu'un angle est droit, avec trois longueurs ?`,
    prerequis: [
      { id: '5N4', pour: 'calculer le carré d\'un nombre' },
      { id: '4N4', pour: 'connaître les carrés parfaits et la racine carrée' },
      { id: '5G3', pour: 'utiliser la somme des angles d\'un triangle' }
    ],
    objectives: [
      'Repérer l\'hypoténuse d\'un triangle rectangle.',
      'Calculer une longueur, exacte ou arrondie, avec le théorème de Pythagore.',
      'Démontrer qu\'un triangle est rectangle avec la réciproque.',
      'Reconnaître un triangle rectangle dans une situation concrète.',
      'Pour aller plus loin : démontrer qu\'un triangle n\'est pas rectangle.'
    ],
    keyPoints: [
      {
        title: '1. Repérer l\'hypoténuse',
        content: r`:::definition Hypoténuse
Dans un triangle **rectangle**, l'hypoténuse est le côté situé **en face de l'angle droit**. C'est le plus long des trois côtés.
:::

` + HYPOTENUSE + r`

L'hypoténuse est en rouge. Les deux autres côtés sont les **côtés de l'angle droit**.

:::methode Avec les lettres
$ABC$ est rectangle en $A$ : le nom de l'hypoténuse s'écrit avec les **deux autres** lettres, $[BC]$.
:::

:::question L'hypoténuse est-elle le côté « penché » ?
Pas toujours : dans $DEF$, les trois côtés sont penchés. L'hypoténuse est le côté qui ne touche pas $D$ : c'est $[EF]$.
:::`
      },
      {
        title: '2. Le théorème de Pythagore',
        content: r`:::idee
On construit un carré sur chaque côté d'un triangle rectangle. Quel lien y a-t-il entre les trois aires ?
:::

` + CARRES + r`

Le carré rouge a $25$ carreaux. Les deux autres en ont $9 + 16 = 25$ : autant à eux deux.

:::theoreme Théorème de Pythagore
**Si** un triangle est rectangle, **alors** le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.

Pour un triangle $ABC$ rectangle en $A$ :
$$BC^2 = AB^2 + AC^2$$
:::

:::exemple
$IJK$ est rectangle en $K$. L'hypoténuse est $[IJ]$, donc $IJ^2 = KI^2 + KJ^2$.
:::

:::question Peut-on dire que l'hypoténuse mesure $3 + 4 = 7$ ?
Non : ce sont les **carrés** qui s'ajoutent, pas les longueurs. Ici, $3^2 + 4^2 = 25$, alors que $7^2 = 49$. L'hypoténuse mesure $5$, car $5^2 = 25$.
:::`
      },
      {
        title: '3. Pourquoi est-ce toujours vrai ?',
        content: r`On prend un triangle rectangle quelconque, de côtés $a$, $b$ et d'hypoténuse $c$. On en place quatre copies dans deux grands carrés de côté $a + b$.

` + DECOUPAGE + r`

:::idee
Les deux grands carrés ont la même aire. On retire à chacun les quatre mêmes triangles. Ce qui reste a donc la même aire :
$$c^2 = a^2 + b^2$$
:::

:::demonstration La partie rouge est-elle vraiment un carré ?
1. Ses quatre côtés sont des hypoténuses : ils mesurent tous $c$.
2. Les deux angles aigus d'un triangle rectangle ont pour somme $180^\circ - 90^\circ = 90^\circ$.
3. En chaque sommet, ces deux angles aigus et l'angle rouge forment un angle plat, de $180^\circ$. L'angle rouge mesure donc $90^\circ$.
4. Quatre côtés égaux et des angles droits : c'est un carré, d'aire $c^2$.
:::`
      },
      {
        title: '4. Calculer une longueur',
        content: r`:::exemple On cherche l'hypoténuse : on ajoute
$ABC$ est rectangle en $A$, avec $AB = 4$ cm et $AC = 6$ cm.
$$\begin{aligned} BC^2 &= AB^2 + AC^2 \\ &= 4^2 + 6^2 \\ &= 16 + 36 = 52 \end{aligned}$$
$BC$ est positif et son carré vaut $52$ : $BC = \sqrt{52}$ cm.
:::

:::exemple On cherche un autre côté : on soustrait
$DEF$ est rectangle en $D$, avec $EF = 7$ cm et $DE = 3$ cm. L'hypoténuse est $[EF]$ :
$$\begin{aligned} EF^2 &= DE^2 + DF^2 \\ 7^2 &= 3^2 + DF^2 \\ DF^2 &= 49 - 9 = 40 \end{aligned}$$
Donc $DF = \sqrt{40}$ cm.
:::

:::definition Valeur exacte, valeur arrondie
• $\sqrt{52}$ est la **valeur exacte**. On la garde pour la suite des calculs.
• La calculatrice affiche $7{,}2111\ldots$ : la **valeur arrondie** au dixième est $7{,}2$. On écrit $BC \approx 7{,}2$ cm.
:::

:::question Comment contrôler le résultat sans refaire le calcul ?
L'hypoténuse est plus longue que chaque autre côté, mais plus courte que leur somme. Ici, $7{,}2$ est compris entre $6$ et $4 + 6 = 10$.
:::`
      },
      {
        title: '5. La réciproque : prouver qu\'un angle est droit',
        content: r`:::idee
On écarte plus ou moins deux côtés, de longueurs $3$ et $4$. Quand l'angle est-il droit ?
:::

` + OUVERTURE + r`

On compare le carré du plus grand côté avec $3^2 + 4^2 = 25$. L'angle est droit quand les deux nombres sont **égaux**.

:::theoreme Réciproque du théorème de Pythagore (admise)
**Si**, dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, **alors** ce triangle est rectangle. L'angle droit est en face du plus grand côté.
:::

:::exemple
On donne $EF = 3$ cm, $FG = 3{,}4$ cm et $EG = 1{,}6$ cm. Le plus grand côté est $[FG]$.
• $FG^2 = 3{,}4^2 = 11{,}56$.
• $EF^2 + EG^2 = 9 + 2{,}56 = 11{,}56$.

Les deux nombres sont égaux. D'après la réciproque, $EFG$ est rectangle en $E$.
:::

:::attention
On calcule les deux nombres **séparément**. Écrire l'égalité dès le début, c'est supposer ce qu'on veut prouver.
:::`
      },
      {
        title: '6. Quand l\'égalité est fausse',
        content: r`:::exemple
Un triangle a des côtés de $4$ cm, $5$ cm et $6{,}5$ cm : $6{,}5^2 = 42{,}25$ et $4^2 + 5^2 = 41$. Ces nombres sont différents : il n'est **pas rectangle**.
:::

:::remarque Pour aller plus loin : la contraposée
S'il était rectangle, son hypoténuse serait le plus grand côté, et le théorème donnerait l'égalité. Or elle est fausse. C'est la **contraposée** du théorème de Pythagore. Son nom n'est pas exigé en 4e.
:::

| On sait | On conclut | On cite |
|:---|:---|:---|
| triangle rectangle | une longueur | le théorème |
| trois longueurs, égalité vraie | triangle rectangle | la réciproque |
| trois longueurs, égalité fausse | triangle non rectangle | la contraposée |

:::question On demande si un triangle est rectangle. Pourquoi ne pas citer le théorème de Pythagore ?
Le théorème part d'un triangle qu'on **sait déjà** rectangle. Ici, c'est ce qu'on cherche.
:::`
      },
      {
        title: '7. Trouver le triangle rectangle caché',
        content: r`On cherche d'abord **où est l'angle droit**.

` + SITUATIONS + r`

L'hypoténuse, en rouge, est en face.

:::exemple L'armoire du début
Vue de côté, c'est un rectangle de $2{,}40$ m sur $0{,}80$ m. Pour basculer, il lui faut la hauteur de sa diagonale $d$, hypoténuse d'un triangle rectangle.
$$\begin{aligned} d^2 &= 2{,}4^2 + 0{,}8^2 \\ &= 5{,}76 + 0{,}64 = 6{,}4 \end{aligned}$$
$d = \sqrt{6{,}4} \approx 2{,}53$ m : c'est plus que $2{,}50$ m. L'armoire touche le plafond.
:::

:::question Et pour un segment penché, sur un quadrillage ?
C'est l'hypoténuse d'un triangle rectangle dont les autres côtés suivent les lignes.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Modèle de rédaction : Calculer l\'hypoténuse',
        example: r`Le triangle $RST$ est rectangle en $S$, avec $RS = 12$ cm et $ST = 35$ cm. Calculer $RT$.

` + M1,
        steps: [
          r`**Dire que le triangle est rectangle.** $RST$ est rectangle en $S$, d'hypoténuse $[RT]$.`,
          r`**Citer le théorème.** D'après le théorème de Pythagore : $RT^2 = RS^2 + ST^2$.`,
          r`**Remplacer et calculer.** $RT^2 = 12^2 + 35^2 = 144 + 1\,225 = 1\,369$.`,
          r`**Conclure avec la racine carrée.** $RT$ est positif, donc $RT = \sqrt{1\,369} = 37$ cm.`
        ]
      },
      {
        title: 'Méthode : Calculer un côté de l\'angle droit',
        example: r`Le triangle $KLM$ est rectangle en $L$, avec $KM = 39$ cm et $LM = 15$ cm. Calculer $KL$.

` + M2,
        steps: [
          r`**Dire que le triangle est rectangle.** $KLM$ est rectangle en $L$, d'hypoténuse $[KM]$.`,
          r`**Citer le théorème.** D'après le théorème de Pythagore : $KM^2 = KL^2 + LM^2$.`,
          r`**Remplacer les longueurs connues.** $1\,521 = KL^2 + 225$.`,
          r`**Soustraire.** $KL^2 = 1\,521 - 225 = 1\,296$.`,
          r`**Conclure et contrôler.** $KL = \sqrt{1\,296} = 36$ cm. C'est moins que l'hypoténuse.`
        ]
      },
      {
        title: 'Méthode : Savoir si un triangle est rectangle',
        example: r`On donne $EF = 2{,}4$ cm, $EG = 2{,}5$ cm et $FG = 0{,}7$ cm. Le triangle $EFG$ est-il rectangle ?`,
        steps: [
          r`**Repérer le plus grand côté.** C'est $[EG]$.`,
          r`**Calculer son carré.** D'une part, $EG^2 = 2{,}5^2 = 6{,}25$.`,
          r`**Calculer séparément l'autre somme.** D'autre part, $EF^2 + FG^2 = 5{,}76 + 0{,}49 = 6{,}25$.`,
          r`**Comparer et conclure.** $EG^2 = EF^2 + FG^2$. D'après la réciproque du théorème de Pythagore, $EFG$ est rectangle en $F$. Si les nombres étaient différents, il ne le serait pas.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème concret',
        example: r`Une échelle de $3$ m est appuyée contre un mur vertical. Son pied est à $0{,}9$ m du mur, sur un sol horizontal. À quelle hauteur touche-t-elle le mur, au centimètre près ?

` + M4,
        steps: [
          r`**Trouver l'angle droit.** Le mur est vertical, le sol horizontal : $HSP$ est rectangle en $S$.`,
          r`**Repérer l'hypoténuse.** C'est l'échelle $[HP]$.`,
          r`**Appliquer le théorème.** $3^2 = SH^2 + 0{,}9^2$, donc $SH^2 = 9 - 0{,}81 = 8{,}19$.`,
          r`**Arrondir à la fin, puis répondre.** $SH = \sqrt{8{,}19} \approx 2{,}86$ m. L'échelle touche le mur à environ $2{,}86$ m du sol.`
        ]
      }
    ],
    traps: [
      r`**Écrire l'égalité sans chercher l'hypoténuse.** Si $EFG$ est rectangle en $F$, on écrit $EG^2 = EF^2 + FG^2$, et non $FG^2 = EF^2 + EG^2$.`,
      r`**Ajouter les longueurs au lieu des carrés.** $2^2 + 3^2 = 13$, alors que $(2 + 3)^2 = 25$.`,
      r`**Toujours ajouter.** Pour un côté de l'angle droit, on soustrait. Si le résultat dépasse l'hypoténuse, il est faux.`,
      r`**Oublier la racine carrée, ou diviser par 2.** Si $BC^2 = 49$, alors $BC = 7$, et non $49$ ou $24{,}5$.`,
      r`**Utiliser le théorème dans n'importe quel triangle.** On dit d'abord pourquoi il est rectangle.`
    ],
    recap: [
      r`L'**hypoténuse** est en face de l'angle droit. C'est le plus long côté.`,
      r`**Théorème** : si $ABC$ est rectangle en $A$, alors $BC^2 = AB^2 + AC^2$.`,
      r`Pour l'hypoténuse, on **ajoute** les carrés. Pour un côté de l'angle droit, on **soustrait**. On finit par la **racine carrée**.`,
      r`**Réciproque** : si le carré du plus grand côté est égal à la somme des deux autres carrés, le triangle est rectangle.`,
      r`On calcule ces deux nombres **séparément**. S'ils sont différents, le triangle n'est pas rectangle.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
