/**
 * Cours 4D2 : probabilités, événement contraire, deux épreuves (4e). Format : README, « Cours ». Contenu original.
 * Les parties 7 et 8 (deux épreuves) dépassent la 4e : elles sont annoncées « Pour aller plus loin ».
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, L, T, rect, polygone } = window.MathsGenerators.atelierFigures;
  const suite = (n) => [...Array(n).keys()];

  // Un dé à huit faces : l'événement « plus de 5 » et son contraire se partagent les issues
  const CONTRAIRE = fig('Les huit issues d\'un dé, de 1 à 8, dans huit cases. Les cases 6, 7 et 8 sont en bleu : c\'est l\'événement A, trois issues. Les cases 1, 2, 3, 4 et 5 sont en orange : c\'est le contraire de A, cinq issues.',
    suite(8).map((i) => rect(38 * i, 0, 38, 38, { fond: i > 4 ? C.bleu : C.orange, f: 0.28, w: 1.4 }) + T(38 * i + 19, 25, i + 1, { t: 17 })).join('')
    + L(3, 48, 187, 48, { c: C.orange, w: 3 }) + L(193, 48, 301, 48, { c: C.bleu, w: 3 })
    + T(95, 70, 'non A : 5 issues sur 8', { c: C.orange }) + T(247, 70, 'A : 3 sur 8', { c: C.bleu }));

  // Roue à trois secteurs inégaux
  const cercleEn = (ray, a) => [ray * Math.sin(a * Math.PI / 180), -ray * Math.cos(a * Math.PI / 180)];
  const roue = (parts) => { let t = 0; return parts.map(([nom, a, c]) => { const de = t, M = cercleEn(52, de + a / 2); t += a; return polygone([[0, 0], ...suite(25).map((k) => cercleEn(88, de + a * k / 24))], { fond: c, f: 0.3, w: 1.6 }) + T(M[0], M[1], nom, { t: 14 }) + T(M[0], M[1] + 18, a + '°', { t: 14 }); }).join('') + polygone([[0, -84], [-7, -103], [7, -103]], { fond: C.encre, f: 1, w: 1 }); };
  const ROUE = fig('Roue partagée en trois secteurs de tailles différentes : rouge, 144 degrés ; vert, 90 degrés ; bleu, 126 degrés. Une flèche fixe, en haut, désigne un secteur.',
    roue([['rouge', 144, C.rouge], ['vert', 90, C.vert], ['bleu', 126, C.bleu]]));

  // Arbre des issues : pierre, feuille, ciseaux joués deux fois
  const PFC = ['P', 'F', 'C'], dy = 25;
  const ARBRE_ISSUES = fig('Arbre des issues. Trois branches partent du départ : P, F et C, le geste de Lina. De chacune partent trois branches : P, F et C, le geste de Tom. On lit neuf issues : (P ; P), (P ; F), (P ; C), (F ; P), (F ; F), (F ; C), (C ; P), (C ; F) et (C ; C). Les trois égalités, (P ; P), (F ; F) et (C ; C), sont en bleu.',
    T(78, -26, 'Lina', { t: 14, c: C.gris }) + T(176, -26, 'Tom', { t: 14, c: C.gris }) + T(254, -26, 'issue', { t: 14, c: C.gris })
    + PFC.map((g, i) => { const y = dy * (3 * i + 1); return L(0, 4 * dy, 66, y, { w: 1.6 }) + T(78, y + 5, g, { t: 16, g: 700 }) + PFC.map((h, j) => { const z = dy * (3 * i + j), eq = i === j; return L(90, y, 164, z, { w: eq ? 2.6 : 1.4, c: eq ? C.bleu : C.encre }) + T(176, z + 5, h, { t: 16, g: 700 }) + T(254, z + 5, `(${g} ; ${h})`, { t: 15, c: eq ? C.bleu : C.encre, g: eq ? 700 : 400 }); }).join(''); }).join(''));

  // Tableau à double entrée : sommes de deux dés, somme 4 en bleu
  const u = 33;
  const SOMMES = fig('Tableau à double entrée des sommes de deux dés. En lignes, le premier dé, de 1 à 6. En colonnes, le second dé, de 1 à 6. Chaque case contient la somme des deux nombres, de 2 à 12. Les trois cases où la somme vaut 4 sont en bleu : (1 ; 3), (2 ; 2) et (3 ; 1).',
    suite(6).flatMap((i) => suite(6).map((j) => { const s = i + j + 2, bon = s === 4; return rect(j * u, i * u, u, u, { fond: bon ? C.bleu : undefined, f: 0.35, w: 1.2 }) + T(j * u + u / 2, i * u + 22, s, { t: 15, g: bon ? 700 : 400 }); })).join('')
    + suite(6).map((i) => T(-13, i * u + 22, i + 1, { c: C.orange, g: 700 }) + T(i * u + u / 2, -9, i + 1, { c: C.vert, g: 700 })).join('')
    + T(-28, 95, 'premier', { a: 'end', t: 14, c: C.orange }) + T(-28, 113, 'dé', { a: 'end', t: 14, c: C.orange }) + T(3 * u, -30, 'second dé', { t: 14, c: C.vert }));

  const branches = (a, b) => [{ nom: 'R', p: a }, { nom: 'V', p: b }];
  const ARBRE = window.MathsGenerators.atelierTableaux.arbre([{ nom: 'R', p: '2/3', suites: branches('2/3', '1/3') }, { nom: 'V', p: '1/3', suites: branches('2/3', '1/3') }]);

  const CIBLE = fig('Cible carrée de 50 cm de côté. Elle contient une zone bleue rectangulaire de 20 cm sur 15 cm.',
    rect(0, 0, 150, 150, { w: 2 }) + rect(28, 54, 60, 45, { fond: C.bleu, f: 0.35, w: 1.6 }) + T(58, 47, '20 cm', { t: 14, c: C.bleu }) + T(94, 82, '15 cm', { t: 14, a: 'start', c: C.bleu }) + T(75, 170, '50 cm', { t: 14 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4D2'] || {};
  window.MATHS_COURSES['4D2'] = {
    title: '4D2 : Probabilités : événements contraires et 2 épreuves',
    domain: 'Organisation et Gestion de Données',
    intro: r`Une roue de loterie a trois couleurs : rouge, vert et bleu. On gagne sur le vert. Tom affirme : « Trois couleurs, donc une chance sur trois ! » Est-ce vrai ? Pas forcément : tout dépend de la **taille** des secteurs.

**La question du chapitre :** comment calculer les chances qu'un événement se produise, ou ne se produise pas, même quand les résultats n'ont pas tous la même chance ?`,
    prerequis: [
      { id: '5D2', pour: 'le vocabulaire du hasard, une probabilité dans un cas simple' },
      { id: '4N2', pour: 'additionner, soustraire et simplifier des fractions' },
      { id: '4D1', pour: 'calculer une fréquence' }
    ],
    objectives: [
      'Décrire une expérience aléatoire avec les mots du hasard.',
      'Calculer une probabilité quand toutes les issues ont la même chance.',
      'Reconnaître l\'événement contraire et calculer sa probabilité.',
      'Calculer une probabilité sur une roue à secteurs inégaux ou sur une cible.',
      'Estimer une probabilité par une fréquence, prévoir un nombre de réussites.',
      'Pour aller plus loin : étudier deux épreuves avec un arbre ou un tableau.'
    ],
    keyPoints: [
      {
        title: '1. Issues et événements',
        content: r`:::definition
• Une **expérience aléatoire** a plusieurs résultats possibles, et on ne peut pas prévoir lequel va se produire.
• Chaque résultat possible est une **issue**.
• Un **événement** est un ensemble d'issues, décrit par une phrase. Les issues qui le réalisent sont ses **issues favorables**.
:::

:::exemple
On lance un dé à huit faces, numérotées de $1$ à $8$. Il y a huit issues.
• « Obtenir plus de $5$ » est réalisé par les issues $6$, $7$ et $8$.
• « Obtenir $3$ » n'est réalisé que par une issue : c'est un événement **élémentaire**.
• « Obtenir moins de $9$ » est réalisé par toutes les issues : c'est un événement **certain**.
• « Obtenir $10$ » n'est réalisé par aucune issue : c'est un événement **impossible**.
:::

:::attention Les mots « au moins » et « au plus »
« Au moins $5$ » veut dire $5$ ou plus. « Au plus $5$ » veut dire $5$ ou moins. « Plus de $5$ » ne contient pas $5$.
:::`
      },
      {
        title: '2. La probabilité, un nombre de 0 à 1',
        content: r`La **probabilité** d'un événement mesure ses chances de se produire.

:::propriete
La probabilité d'un événement $A$, notée $P(A)$, est comprise entre $0$ (événement impossible) et $1$ (événement certain) :
$$0 \leqslant P(A) \leqslant 1$$
:::

:::exemple Trois écritures d'un même nombre
« Trois chances sur vingt » s'écrit :
$$\frac{3}{20} = \frac{15}{100} = 0{,}15 = 15\,\%$$
:::

:::question Une élève trouve une probabilité de $1{,}2$. Que peut-on lui dire ?
Il y a une erreur : une probabilité ne dépasse jamais $1$, soit $100\,\%$.
:::`
      },
      {
        title: '3. Quand toutes les issues ont la même chance',
        content: r`:::definition Équiprobabilité
Les issues sont **équiprobables** si elles ont toutes la même probabilité. C'est le cas avec un dé équilibré, ou des boules indiscernables au toucher.
:::

:::propriete
Si les issues sont équiprobables, alors :
$$P(A) = \frac{\text{issues favorables}}{\text{total des issues}}$$
On compte les issues qui réalisent $A$, puis toutes les issues.
:::

:::exemple
Un sac contient $5$ jetons rouges, $3$ verts et $4$ jaunes, soit $12$ jetons. On en tire un au hasard.
$$P(\text{vert}) = \frac{3}{12} = \frac{1}{4}$$
:::

:::question Dans ce sac, il y a trois couleurs. Pourquoi $P(\text{vert})$ ne vaut-elle pas $\dfrac{1}{3}$ ?
Ce sont les **jetons** qui ont la même chance, pas les couleurs. On compte donc les jetons : $3$ sur $12$.
:::`
      },
      {
        title: '4. L\'événement contraire',
        content: r`:::definition
L'**événement contraire** de $A$ se produit quand $A$ ne se produit pas. On le note $\bar{A}$, qui se lit « $A$ barre », ou « non $A$ ».
:::

Avec le dé à huit faces, $A$ est l'événement « obtenir plus de $5$ » :

` + CONTRAIRE + r`

Chaque issue est soit dans $A$, soit dans son contraire. Ensemble, ils contiennent toutes les issues.

:::propriete
$$P(A) + P(\bar{A}) = 1$$
Donc :
$$P(\bar{A}) = 1 - P(A)$$
:::

:::exemple
• Avec le dé : $P(A) = \dfrac{3}{8}$, donc $P(\bar{A}) = 1 - \dfrac{3}{8} = \dfrac{5}{8}$.
• La météo annonce $30\,\%$ de risque de pluie : la probabilité qu'il ne pleuve pas est $1 - 0{,}3 = 0{,}7$, soit $70\,\%$.
:::

| Événement | Événement contraire |
| --- | --- |
| « plus de $5$ » | « $5$ ou moins » |
| « une boule rouge » | « une boule d'une autre couleur » |
| « au moins une fois Pile » | « jamais Pile » |

:::question Le contraire de « obtenir plus de $5$ » est-il « obtenir moins de $5$ » ?
Non : si le dé donne $5$, aucune des deux phrases n'est vraie. Un événement et son contraire ne doivent oublier **aucune** issue.
:::`
      },
      {
        title: '5. Quand les issues n\'ont pas la même chance',
        content: r`Voici la roue de la loterie. On gagne sur le vert.

` + ROUE + r`

Les secteurs n'ont pas la même taille : les couleurs ne sont pas équiprobables.

:::propriete Deux règles toujours vraies
• La somme des probabilités de **toutes les issues** est égale à $1$.
• La probabilité d'un événement est la **somme** des probabilités des issues qui le réalisent.
:::

:::exemple Une roue : on compare les angles
Un tour complet mesure $360^\circ$, donc $P(\text{vert}) = \dfrac{90}{360} = 0{,}25$. Tom se trompait : c'est une chance sur quatre.

De même, $P(\text{rouge}) = \dfrac{144}{360} = 0{,}4$ et $P(\text{bleu}) = \dfrac{126}{360} = 0{,}35$. Leur somme vaut bien $1$.
:::

:::exemple Une cible : on compare les aires
Une fléchette atteint une cible en un point pris au hasard. La probabilité d'atteindre une zone est :
$$P(\text{zone}) = \frac{\text{aire de la zone}}{\text{aire de la cible}}$$
Une cible ronde a un rayon de $10$ cm, et son disque central un rayon de $4$ cm. Le nombre $\pi$ se simplifie :
$$P(\text{centre}) = \frac{\pi \times 4^2}{\pi \times 10^2} = \frac{16}{100} = 0{,}16$$
L'aire d'un **anneau** s'obtient en soustrayant les aires de deux disques.
:::

:::question Le rayon du centre est $\dfrac{4}{10}$ de celui de la cible. Pourquoi la probabilité n'est-elle pas $0{,}4$ ?
La fléchette tombe sur une **surface**. On compare donc les aires ($16$ sur $100$), pas les longueurs.
:::`
      },
      {
        title: '6. Fréquence et probabilité',
        content: r`:::propriete
Quand on répète une expérience un **très grand nombre de fois**, la fréquence d'un événement se rapproche de sa probabilité. Sur peu d'essais, elle peut en être loin.
:::

:::exemple Estimer une probabilité
Un **osselet** peut retomber sur quatre faces de formes différentes. Aucun calcul ne donne leurs probabilités. Sur $1\,000$ lancers, la face creuse sort $370$ fois : on estime sa probabilité à $\dfrac{370}{1\,000} = 0{,}37$.
:::

:::exemple Prévoir un nombre de réussites
La roue s'arrête sur le vert avec la probabilité $0{,}25$. Sur $400$ parties, on peut s'attendre à **environ** $400 \times 0{,}25 = 100$ parties gagnées.
:::

:::question Une pièce équilibrée vient de donner cinq fois Pile. Face a-t-il plus de chances de sortir maintenant ?
Non. La pièce n'a pas de mémoire : la probabilité de Face reste $\dfrac{1}{2}$ à chaque lancer.
:::`
      },
      {
        title: '7. Pour aller plus loin : compter les issues de deux épreuves',
        content: r`*Les parties 7 et 8 préparent la 3e (chapitre Org4) : elles dépassent la 4e.*

Lina et Tom jouent une fois à « pierre, feuille, ciseaux », chacun au hasard. Une issue est un **couple** : (geste de Lina ; geste de Tom). L'arbre les montre toutes.

` + ARBRE_ISSUES + r`

:::exemple
Il y a $3 \times 3 = 9$ issues équiprobables. Trois donnent une égalité (en bleu) :
$$P(\text{égalité}) = \frac{3}{9} = \frac{1}{3}$$
:::

Avec deux dés, il y a $6 \times 6 = 36$ issues. Voici les sommes, dans un **tableau à double entrée** :

` + SOMMES + r`

:::exemple
La somme $4$ apparaît dans trois cases, en bleu. Donc $P(\text{somme } 4) = \dfrac{3}{36} = \dfrac{1}{12}$.
:::

:::question Pourquoi compter $(1 ; 3)$ et $(3 ; 1)$, mais $(2 ; 2)$ une seule fois ?
Imagine un dé orange et un dé vert. « Orange $1$, vert $3$ » et « orange $3$, vert $1$ » sont deux résultats différents. « Orange $2$, vert $2$ » en est un seul.
:::`
      },
      {
        title: '8. Pour aller plus loin : l\'arbre pondéré',
        content: r`Une urne contient deux boules rouges et une verte. On tire une boule, on la **remet**, puis on en tire une autre. Sur chaque branche, on écrit sa probabilité.

` + ARBRE + r`

:::propriete Trois règles
• Les branches qui partent d'un même point ont des probabilités de somme $1$.
• Le long d'un chemin, on **multiplie**.
• Si plusieurs chemins réalisent l'événement, on **additionne** leurs probabilités.
:::

:::exemple
• Deux rouges, un seul chemin : $\dfrac{2}{3} \times \dfrac{2}{3} = \dfrac{4}{9}$.
• Une rouge et une verte, deux chemins : $\dfrac{2}{3} \times \dfrac{1}{3} + \dfrac{1}{3} \times \dfrac{2}{3} = \dfrac{4}{9}$.
:::

:::demonstration Pourquoi multiplier ?
On nomme les boules $R_1$, $R_2$ et $V$. Il y a $3 \times 3 = 9$ couples équiprobables. Deux rouges : $2 \times 2 = 4$ couples. Or $\dfrac{2 \times 2}{3 \times 3} = \dfrac{2}{3} \times \dfrac{2}{3}$.
:::

:::remarque Sans remise
Si on garde la première boule, l'urne change. Après une rouge, il reste une rouge et une verte : la probabilité d'une seconde rouge devient $\dfrac{1}{2}$.
:::

:::question Peut-on additionner $\dfrac{2}{3} + \dfrac{2}{3}$ pour obtenir « deux rouges » ?
Non : on trouverait $\dfrac{4}{3}$, plus que $1$. Réussir deux fois est **plus difficile** que réussir une fois : le résultat doit être plus petit que $\dfrac{2}{3}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer la probabilité d\'un événement avec l\'événement contraire',
        example: r`On tire au hasard une des $26$ lettres de l'alphabet. Quelle est la probabilité de ne pas tirer une voyelle (A, E, I, O, U, Y) ?`,
        steps: [
          r`**Nommer l'événement facile à compter.** $V$ : « tirer une voyelle ». On cherche $P(\bar{V})$.`,
          r`**Calculer sa probabilité.** Il y a $6$ voyelles sur $26$ lettres : $P(V) = \dfrac{6}{26} = \dfrac{3}{13}$.`,
          r`**Soustraire de $1$.** $P(\bar{V}) = 1 - \dfrac{3}{13} = \dfrac{13}{13} - \dfrac{3}{13} = \dfrac{10}{13}$.`,
          r`**Contrôler.** Il y a $26 - 6 = 20$ consonnes, et $\dfrac{20}{26} = \dfrac{10}{13}$.`
        ]
      },
      {
        title: 'Méthode : Probabilité sur une roue à secteurs inégaux',
        example: r`Une roue a trois secteurs : bleu ($54^\circ$), jaune ($126^\circ$) et gris ($180^\circ$). On gagne sur le bleu ou sur le jaune. Quelle est la probabilité de gagner ?`,
        steps: [
          r`**Regarder si les issues sont équiprobables.** Non : les angles sont différents.`,
          r`**Diviser chaque angle par $360^\circ$.** $P(\text{bleu}) = \dfrac{54}{360} = 0{,}15$ et $P(\text{jaune}) = \dfrac{126}{360} = 0{,}35$.`,
          r`**Additionner les issues favorables.** $P(\text{gagner}) = 0{,}15 + 0{,}35 = 0{,}5$.`,
          r`**Contrôler avec le contraire.** Perdre, c'est le gris : $\dfrac{180}{360} = 0{,}5$.`
        ]
      },
      {
        title: 'Méthode : Calculer une probabilité avec des aires (cible)',
        example: r`Une fléchette atteint cette cible carrée en un point pris au hasard. Quelle est la probabilité d'atteindre la zone bleue ?

` + CIBLE,
        steps: [
          r`**Calculer les deux aires.** Zone bleue : $20 \times 15 = 300$ cm². Cible entière : $50 \times 50 = 2\,500$ cm².`,
          r`**Diviser l'aire de la zone par l'aire totale.** $P(\text{bleue}) = \dfrac{300}{2\,500} = \dfrac{3}{25} = 0{,}12$.`,
          r`**Contrôler.** $0{,}12$, c'est un peu plus d'une chance sur dix : la zone est bien une petite partie de la cible.`
        ]
      },
      {
        title: 'Méthode : Trouver une probabilité grâce à la somme égale à 1',
        example: r`Un dé à six faces est truqué. La face $1$ a six fois plus de chances de sortir que chacune des autres, qui ont toutes la même chance. Quelle est la probabilité d'obtenir $1$ ?`,
        steps: [
          r`**Nommer la probabilité inconnue.** On note $p$ la probabilité d'une face ordinaire. La face $1$ a alors pour probabilité $6p$.`,
          r`**Écrire que la somme vaut $1$.** Cinq faces ordinaires et la face $1$ : $5p + 6p = 1$, donc $11p = 1$ et $p = \dfrac{1}{11}$.`,
          r`**Répondre à la question.** $P(1) = 6 \times \dfrac{1}{11} = \dfrac{6}{11}$.`,
          r`**Contrôler.** $\dfrac{5}{11} + \dfrac{6}{11} = 1$.`
        ]
      },
      {
        title: 'Méthode : Estimer une probabilité, puis prévoir',
        example: r`Une punaise lancée $250$ fois est retombée $145$ fois sur la tête. Environ combien de fois retombera-t-elle sur la tête en $2\,000$ lancers ?`,
        steps: [
          r`**Calculer la fréquence observée.** $\dfrac{145}{250} = 0{,}58$. C'est l'estimation de la probabilité.`,
          r`**Multiplier par le nombre d'essais prévus.** $2\,000 \times 0{,}58 = 1\,160$.`,
          r`**Conclure avec prudence.** On peut s'attendre à **environ** $1\,160$ fois, pas exactement.`
        ]
      },
      {
        title: 'Méthode : Retrouver un nombre à partir d\'une probabilité',
        example: r`Un sac contient $6$ boules vertes et des boules noires. La probabilité de tirer une verte est $\dfrac{2}{9}$. Combien y a-t-il de boules noires ?`,
        steps: [
          r`**Écrire la probabilité avec le nombre inconnu.** $\dfrac{6}{\text{total}} = \dfrac{2}{9}$.`,
          r`**Trouver le total.** On passe de $2$ à $6$ en multipliant par $3$, donc le total est $9 \times 3 = 27$ boules.`,
          r`**Répondre à la question.** $27 - 6 = 21$ boules noires.`,
          r`**Contrôler.** $\dfrac{6}{27} = \dfrac{2}{9}$.`
        ]
      },
      {
        title: 'Méthode : Pour aller plus loin, utiliser un tableau à double entrée',
        example: r`On lance deux dés équilibrés à quatre faces, numérotées de $1$ à $4$. Quelle est la probabilité que l'écart entre les deux nombres soit égal à $1$ ?`,
        steps: [
          r`**Dresser le tableau.** Premier dé en lignes, second en colonnes, écart dans la case.

| | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $1$ | $0$ | $1$ | $2$ | $3$ |
| $2$ | $1$ | $0$ | $1$ | $2$ |
| $3$ | $2$ | $1$ | $0$ | $1$ |
| $4$ | $3$ | $2$ | $1$ | $0$ |`,
          r`**Compter toutes les cases.** Il y a $4 \times 4 = 16$ issues équiprobables.`,
          r`**Compter les cases favorables.** L'écart $1$ apparaît $6$ fois.`,
          r`**Conclure.** $P(\text{écart } 1) = \dfrac{6}{16} = \dfrac{3}{8}$.`
        ]
      },
      {
        title: 'Méthode : Pour aller plus loin, traiter « au moins un » avec le contraire',
        example: r`Une roue s'arrête sur « gagné » avec la probabilité $\dfrac{1}{5}$. On la fait tourner deux fois. Quelle est la probabilité de gagner au moins une fois ?`,
        steps: [
          r`**Dire le contraire en français.** Le contraire de « gagner au moins une fois » est « perdre les deux fois ».`,
          r`**Suivre ce seul chemin.** On perd un tour avec la probabilité $1 - \dfrac{1}{5} = \dfrac{4}{5}$. On multiplie le long du chemin : $\dfrac{4}{5} \times \dfrac{4}{5} = \dfrac{16}{25}$.`,
          r`**Soustraire de $1$.** $1 - \dfrac{16}{25} = \dfrac{9}{25}$.`,
          r`**Contrôler.** $\dfrac{9}{25} = 0{,}36$ : c'est plus que $0{,}2$, la probabilité pour un seul tour.`
        ]
      }
    ],
    traps: [
      r`Le contraire de « au moins un » n'est pas « tous », c'est « **aucun** ».`,
      r`Sur une cible, on compare les **aires**, pas les longueurs : un rayon deux fois plus petit donne une aire quatre fois plus petite.`,
      r`$0{,}25 + 0{,}4$ ne vaut pas $0{,}29$ : on écrit $0{,}4 = 0{,}40$, et la somme est $0{,}65$.`,
      r`Pour aller plus loin : avec deux dés, $(1 ; 2)$ et $(2 ; 1)$ sont deux issues. Les sommes ne sont donc pas équiprobables.`
    ],
    recap: [
      r`Une probabilité est comprise entre $0$ (**impossible**) et $1$ (**certain**).`,
      r`Issues **équiprobables** : $P(A) = \dfrac{\text{issues favorables}}{\text{total des issues}}$.`,
      r`**Événement contraire** : $P(\bar{A}) = 1 - P(A)$.`,
      r`La somme des probabilités de **toutes les issues** vaut $1$.`,
      r`**Roue** : angle divisé par $360^\circ$. **Cible** : aire de la zone divisée par l'aire totale.`,
      r`Sur un très grand nombre d'essais, la **fréquence** se rapproche de la probabilité.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
