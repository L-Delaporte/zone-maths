/**
 * Cours Org4 : probabilités et expériences aléatoires (3e). Format : README, « Cours ». Contenu original.
 * Fil rouge : deux stands de kermesse, un dé ou deux. Les séries de lancers des figures viennent de simulations faites une fois, recopiées ici.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, L, T, rect, polygone, ligne, point, cercle, repere } = window.MathsGenerators.atelierFigures;
  const S = (...lignes) => window.MathsGenerators.atelier.programme(lignes, 'scratch').trim();

  // Échelle de 0 à 1, avec les trois écritures d'une même probabilité
  const E = 200, REPERES = [['0', '0', '0 %', 'impossible'], ['1/4', '0,25', '25 %'], ['1/2', '0,5', '50 %', '1 chance sur 2'], ['3/4', '0,75', '75 %'], ['1', '1', '100 %', 'certain']];
  const ECHELLE = fig('Échelle des probabilités, de 0 à 1. À gauche, 0 : impossible. Au milieu, 1/2 : 1 chance sur 2. À droite, 1 : certain. Sous chaque repère, trois écritures du même nombre : 0, 0, 0 % ; puis 1/4, 0,25, 25 % ; puis 1/2, 0,5, 50 % ; puis 3/4, 0,75, 75 % ; puis 1, 1, 100 %.',
    L(0, 0, E, 0, { w: 3 }) + REPERES.map(([f, d, p, mot], i) => { const x = E * i / 4; return L(x, -8, x, 8) + T(x, 28, f, { c: C.bleu }) + T(x, 50, d, { c: C.vert }) + T(x, 72, p, { c: C.violet }) + (mot ? T(x, -17, mot, { t: 13 }) : ''); }).join('')
    + [['fraction', 28, C.bleu], ['décimal', 50, C.vert], ['pourcentage', 72, C.violet]].map(([s, y, c]) => T(-26, y, s, { a: 'end', t: 12, c })).join(''));

  // Roue de dix secteurs égaux : 5 bleus, 3 rouges, 2 verts
  const SECTEURS = ['B', 'R', 'B', 'V', 'B', 'R', 'B', 'V', 'B', 'R'], TEINTE = { B: C.bleu, R: C.rouge, V: C.vert };
  const surCercle = (ray, a) => [ray * Math.sin(a), -ray * Math.cos(a)];
  const ROUE = fig('Roue partagée en dix secteurs égaux : cinq bleus (B), trois rouges (R) et deux verts (V), mélangés. Une flèche fixe, en haut, désigne un secteur.',
    SECTEURS.map((s, i) => { const a = 2 * Math.PI * i / 10, b = a + 2 * Math.PI / 10, arc = Array.from({ length: 9 }, (_, k) => surCercle(84, a + (b - a) * k / 8)), M = surCercle(58, (a + b) / 2); return polygone([[0, 0], ...arc], { fond: TEINTE[s], f: 0.3, w: 1.6 }) + T(M[0], M[1] + 6, s, { t: 16, g: 700 }); }).join('')
    + polygone([[0, -80], [-7, -100], [7, -100]], { fond: C.encre, f: 1, w: 1 }));

  // Deux dés : 36 cases, au moins un 6
  const u = 32;
  const DEUX_DES = fig('Tableau à double entrée de deux dés : six lignes pour le premier dé, six colonnes pour le second, 36 cases. La ligne du 6 est coloriée en bleu, la colonne du 6 en rouge. La case où elles se croisent, (6 ; 6), est en violet : 11 cases coloriées en tout.',
    [0, 1, 2, 3, 4, 5].flatMap((i) => [0, 1, 2, 3, 4, 5].map((j) => { const c = i === 5 && j === 5 ? C.violet : i === 5 ? C.bleu : j === 5 ? C.rouge : null; return rect(j * u, i * u, u, u, { fond: c || undefined, f: c === C.violet ? 0.65 : 0.32, w: 1.3 }); })).join('')
    + [1, 2, 3, 4, 5, 6].map((n, i) => T(-13, i * u + 21, n, { c: C.bleu, g: 700 }) + T(i * u + 16, -9, n, { c: C.rouge, g: 700 })).join('')
    + T(-30, 92, 'premier', { a: 'end', t: 13, c: C.bleu }) + T(-30, 109, 'dé', { a: 'end', t: 13, c: C.bleu }) + T(3 * u, -30, 'second dé', { t: 13, c: C.rouge }));

  // Fréquence du 6 au fil de 1 000 lancers : nombre de 6 après 10, 20, …, 100, puis 125, 150, …, 1 000 lancers
  const SERIE_A = [3, 5, 10, 12, 14, 17, 20, 21, 23, 25, 28, 32, 37, 41, 44, 51, 55, 63, 69, 72, 80, 84, 86, 91, 94, 95, 100, 107, 108, 113, 115, 123, 124, 126, 131, 134, 137, 145, 149, 151, 153, 156, 159, 161, 162, 167];
  const SERIE_B = [0, 1, 2, 5, 7, 8, 12, 12, 13, 14, 19, 22, 25, 29, 31, 37, 42, 47, 50, 55, 61, 65, 70, 72, 75, 80, 82, 84, 90, 94, 103, 106, 108, 114, 119, 128, 130, 133, 135, 143, 148, 155, 159, 164, 171, 177];
  const lancers = (i) => (i < 10 ? 10 * (i + 1) : 100 + 25 * (i - 9));
  const FREQUENCES = repere({ x: [0, 1000], y: [0, 0.4], pasX: 200, pasY: 0.1,
    dit: 'Fréquence du 6 en fonction du nombre de lancers, de 0 à 1 000, pour deux séries de lancers d\'un dé équilibré. La courbe bleue part de 0,3, la courbe orange part de 0. Elles varient beaucoup au début, puis se rapprochent toutes deux de la droite rouge en pointillés, à la hauteur 1/6. Après 1 000 lancers, elles sont à 0,167 et 0,177.',
    plus: ({ X, Y }) => L(X(0), Y(1 / 6), X(1000), Y(1 / 6), { c: C.rouge, d: '6 5', w: 2 }) + [[SERIE_A, C.bleu], [SERIE_B, C.orange]].map(([l, c]) => ligne(l.map((k, i) => [X(lancers(i)), Y(k / lancers(i))]), { c, w: 2.4 })).join('')
      + T(X(1000) - 4, Y(1 / 6) + 24, 'probabilité 1/6', { a: 'end', t: 13, c: C.rouge, h: 1 }) + T(X(0) + 10, Y(0.4) - 2, 'fréquence du 6', { a: 'start', t: 13, h: 1 }) + T(X(1000) + 6, Y(0) + 34, 'nombre de lancers', { a: 'end', t: 13 }) });

  // Vingt simulations de 600 lancers d'un dé équilibré, et le dé observé
  const VINGT = [85, 88, 88, 92, 93, 97, 97, 97, 99, 99, 100, 102, 103, 104, 105, 106, 106, 109, 109, 113], P = (n) => (n - 70) * 3.3, rangs = [];
  const POINTS = fig('Droite graduée de 70 à 160 : le nombre de 6 obtenus sur 600 lancers. Vingt points bleus, un par simulation d\'un dé équilibré, vont de 85 à 113, groupés autour de 100. Un point rouge, le dé observé, est loin à droite, à 148.',
    L(-6, 0, P(160) + 6, 0, { w: 2 }) + [70, 80, 90, 100, 110, 120, 130, 140, 150, 160].map((n) => L(P(n), -5, P(n), 5, { w: 1.6 }) + (n % 20 ? '' : T(P(n), 22, n, { t: 13 }))).join('')
    + VINGT.map((n) => { let k = 0; while (rangs[k] !== undefined && P(n) - rangs[k] < 8.6) k++; rangs[k] = P(n); return point([P(n), -11 - 9 * k], C.bleu); }).join('')
    + cercle(P(148), -11, 5, { fond: C.rouge, f: 1, c: C.rouge }) + T(P(100), -62, '20 simulations', { t: 13, c: C.bleu }) + T(P(148), -26, 'dé observé', { t: 13, c: C.rouge }) + T(P(115), 42, 'nombre de 6 sur 600 lancers', { t: 13 }));

  // Jeu de paires : deux étoiles, deux lunes, sans remise
  const ARBRE = window.MathsGenerators.atelierTableaux.arbre([{ nom: 'E', p: '1/2', suites: [{ nom: 'E', p: '1/3' }, { nom: 'L', p: '2/3' }] }, { nom: 'L', p: '1/2', suites: [{ nom: 'E', p: '2/3' }, { nom: 'L', p: '1/3' }] }]);

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['Org4'] || {};
  window.MATHS_COURSES['Org4'] = {
    title: 'Org4 : Probabilités et Expériences aléatoires',
    domain: 'Organisation et Fonctions',
    intro: r`Deux stands à la kermesse. Au premier, on lance **un** dé : on gagne avec un $6$. Au second, on lance **deux** dés : on gagne avec au moins un $6$. Avec deux dés, a-t-on deux fois plus de chances de gagner ?

**La question du chapitre :** comment calculer une probabilité, et que faire quand aucun calcul n'est possible ?`,
    prerequis: [
      { id: '4D2', pour: 'calculer une probabilité simple, utiliser l\'événement contraire' },
      { id: '4N2', pour: 'additionner, soustraire et simplifier des fractions' },
      { id: 'Org2', pour: 'calculer une fréquence' },
      { id: '4A1', pour: 'lire un script Scratch avec une variable et une condition' }
    ],
    objectives: [
      'Décrire une expérience aléatoire : issues, événements, contraire.',
      'Calculer une probabilité en comptant des issues qui ont la même chance.',
      'L\'écrire en fraction, en décimal ou en pourcentage.',
      'Dresser un tableau à double entrée, avec ou sans remise.',
      'Estimer une probabilité par une fréquence, lire une simulation.',
      'Juger un modèle : ce dé est-il équilibré ou truqué ?',
      'Pour aller plus loin (utile en seconde) : lire un arbre pondéré.'
    ],
    keyPoints: [
      {
        title: '1. Issues et événements : les mots du hasard',
        content: r`:::definition Expérience aléatoire
Une expérience est **aléatoire** quand :
• on connaît tous ses résultats possibles, appelés les **issues** ;
• on ne peut pas prévoir lequel se produira.
:::

:::definition Événement
Un **événement** est une phrase que le hasard rend vraie ou fausse. Les issues qui la rendent vraie sont les issues **favorables** : elles **réalisent** l'événement.
:::

:::exemple On tire une carte parmi neuf, numérotées de $1$ à $9$
• Il y a neuf issues : $1$, $2$, $3$, …, $9$.
• « Obtenir un multiple de $4$ » est réalisé par deux issues : $4$ et $8$.
• « Obtenir un nombre plus petit que $10$ » est un événement **certain** : toujours réalisé.
• « Obtenir $12$ » est un événement **impossible** : jamais réalisé.
:::`
      },
      {
        title: '2. La probabilité, un nombre de 0 à 1',
        content: r`:::definition
La **probabilité** d'un événement $A$, notée $P(A)$, est un nombre qui mesure la chance que $A$ se réalise.
:::

` + ECHELLE + r`

:::propriete
• Une probabilité est toujours comprise entre $0$ et $1$ : $0 \le P(A) \le 1$.
• Un événement impossible a pour probabilité $0$ ; un événement certain a pour probabilité $1$.
• La somme des probabilités de **toutes** les issues est égale à $1$.
:::

Les trois écritures d'une même probabilité sont au même endroit de l'échelle.

:::exemple Trois billets gagnants sur huit
$$\frac{3}{8} = 3 \div 8 = 0{,}375 = 37{,}5\,\%$$
:::`
      },
      {
        title: '3. Compter les issues, si elles ont toutes la même chance',
        content: r`:::definition
Il y a **équiprobabilité** quand toutes les issues ont la même probabilité.
:::

:::propriete
En situation d'équiprobabilité, et **seulement** dans ce cas :
$$P(A) = \frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}$$
:::

` + ROUE + r`

:::exemple Une roue de dix secteurs égaux
Les dix **secteurs** ont la même chance. Les trois **couleurs**, non.
• Bleu : cinq secteurs sur dix, donc $P(\text{bleu}) = \dfrac{5}{10} = 0{,}5$.
• Rouge : $P(\text{rouge}) = \dfrac{3}{10} = 0{,}3$.
• Vert : $P(\text{vert}) = \dfrac{2}{10} = 0{,}2$.

**Contrôle :** $0{,}5 + 0{,}3 + 0{,}2 = 1$.
:::

Des mots de l'énoncé annoncent l'équiprobabilité : « dé équilibré », « boules indiscernables au toucher », « secteurs de même taille », « au hasard ».

:::question Un tir au but est marqué ou manqué. La probabilité de marquer est-elle $\dfrac{1}{2}$ ?
Non. Il y a deux issues, mais rien ne dit qu'elles ont la même chance : les professionnels marquent environ trois fois sur quatre.
:::`
      },
      {
        title: '4. L\'événement contraire',
        content: r`:::propriete
L'**événement contraire** de $A$, noté $\bar{A}$ (« $A$ barre » ou « non $A$ »), est réalisé quand $A$ ne l'est pas. Sa probabilité est :
$$P(\bar{A}) = 1 - P(A)$$
:::

En effet, chaque issue réalise soit $A$, soit $\bar{A}$ : ensemble, leurs probabilités font $1$.

:::exemple
La probabilité qu'un train soit en retard est $0{,}12$. La probabilité qu'il ne soit pas en retard est $1 - 0{,}12 = 0{,}88$, soit $88\,\%$.
:::

| Événement | Contraire |
| --- | --- |
| « plus de $4$ » | « $4$ ou moins » |
| « au moins un $6$ » | « aucun $6$ » |
| « tous ont gagné » | « au moins un a perdu » |

:::question On tire deux boules. Le contraire de « deux rouges » est-il « aucune rouge » ?
Non : avec une seule rouge, aucune des deux phrases n'est vraie. Le contraire est « au moins une boule n'est pas rouge ».
:::`
      },
      {
        title: '5. Deux épreuves : le tableau à double entrée',
        content: r`Au second stand, on lance deux dés. Une issue est un **couple** : (résultat du premier dé ; résultat du second).

:::methode
Les résultats de la première épreuve sont en lignes, ceux de la seconde en colonnes : **chaque case est une issue**. Si les cases ont toutes la même chance :
$$P(A) = \frac{\text{nombre de cases favorables}}{\text{nombre total de cases}}$$
Les deux épreuves peuvent être différentes : une pièce puis un dé, c'est $2 \times 6 = 12$ cases.
:::

` + DEUX_DES + r`

:::exemple Au moins un $6$ avec deux dés
Il y a $6 \times 6 = 36$ cases. La ligne du $6$ (en bleu) en a six, la colonne du $6$ (en rouge) aussi. La case violette, $(6 ; 6)$, est dans les deux : on ne la compte qu'une fois. Il y a donc $6 + 6 - 1 = 11$ cases favorables.
$$P(\text{au moins un } 6) = \frac{11}{36} \approx 0{,}31$$
:::

Avec un seul dé, on gagne avec la probabilité $\dfrac{1}{6} \approx 0{,}17$. Deux dés donnent **presque** deux fois plus de chances.

:::question Pourquoi ne pas calculer $\dfrac{1}{6} + \dfrac{1}{6}$ ?
La case $(6 ; 6)$ serait comptée deux fois. D'ailleurs, avec sept dés, on trouverait $\dfrac{7}{6}$, plus que $1$ : impossible.
:::`
      },
      {
        title: '6. Deux tirages : avec ou sans remise',
        content: r`:::idee
Des objets qui se ressemblent restent différents. On les **numérote**, et on écrit une ligne et une colonne **par objet**.
:::

:::exemple Un jeu de paires
Quatre cartes sont posées face cachée : deux étoiles ($E_1$, $E_2$) et deux lunes ($L_1$, $L_2$). On en retourne deux au hasard, l'une après l'autre. Quelle est la probabilité d'obtenir une paire ?

| 1re \ 2e | $E_1$ | $E_2$ | $L_1$ | $L_2$ |
|:---:|:---:|:---:|:---:|:---:|
| $E_1$ | × | **paire** | non | non |
| $E_2$ | **paire** | × | non | non |
| $L_1$ | non | non | × | **paire** |
| $L_2$ | non | non | **paire** | × |

On ne retourne pas deux fois la même carte : on **barre la diagonale**. Il reste $4 \times 4 - 4 = 12$ cases, dont quatre paires :
$$P(\text{paire}) = \frac{4}{12} = \frac{1}{3}$$
:::

Ce tirage est **sans remise**. **Avec remise**, on remettrait la première carte avant de choisir la seconde : on garderait la diagonale, soit quatre paires de plus, et $P = \dfrac{8}{16} = \dfrac{1}{2}$.`
      },
      {
        title: '7. Fréquence et probabilité',
        content: r`:::definition
La **fréquence** d'un événement est le quotient du nombre de fois où il s'est réalisé par le nombre d'essais.
:::

Un ordinateur lance $1\,000$ fois un dé équilibré et note, au fur et à mesure, la fréquence du $6$. Puis il recommence.

` + FREQUENCES + r`

Après $10$ lancers, les fréquences sont $0{,}3$ (en bleu) et $0$ (en orange) : très différentes. Après $1\,000$ lancers, elles valent $0{,}167$ et $0{,}177$ : toutes deux sont proches de $\dfrac{1}{6} \approx 0{,}167$.

:::propriete
Quand on répète une expérience un **grand nombre** de fois, la fréquence d'un événement se stabilise autour de sa probabilité.
:::

On peut donc **estimer** ainsi une probabilité qu'on ne sait pas calculer : graine qui germe, tir au but.

:::question Après quatre « face » de suite, « pile » a-t-il plus de chances ?
Non. La pièce n'a pas de mémoire : au lancer suivant, la probabilité de « pile » est toujours $\dfrac{1}{2}$.
:::`
      },
      {
        title: '8. Simuler, puis juger un modèle',
        content: r`:::idee
**Simuler**, c'est faire répéter l'expérience par un ordinateur, des milliers de fois.
:::

• Dans un tableur, la formule ` + '`=ALEA.ENTRE.BORNES(1;6)`' + r` donne un entier au hasard de $1$ à $6$, comme un dé équilibré.
• Dans Scratch, « nombre aléatoire entre 1 et 6 » joue le même rôle.

:::exemple Mille parties au second stand

` + S('quand drapeau cliqué', 'mettre [gains] à 0', 'répéter 1000 fois', '    mettre [a] à (nombre aléatoire entre 1 et 6)', '    mettre [b] à (nombre aléatoire entre 1 et 6)', '    si (a = 6) ou (b = 6) alors', '        ajouter 1 à [gains]', 'dire (gains / 1000)') + r`

Le lutin dit une fréquence, par exemple $0{,}311$. Elle change à chaque exécution, mais reste proche de $\dfrac{11}{36} \approx 0{,}306$.
:::

:::exemple Un dé est-il truqué ?
Un dé est lancé $600$ fois : le $6$ sort $148$ fois. S'il est équilibré, on en attend environ $600 \times \dfrac{1}{6} = 100$. Est-ce l'effet du hasard ? On simule vingt fois $600$ lancers d'un dé équilibré.

` + POINTS + r`

Les simulations (en bleu) donnent de $85$ à $113$ fois le $6$. Le résultat observé (en rouge) est très loin : le modèle « dé équilibré » ne convient pas, ce dé semble **truqué**.
:::

:::question Une pièce donne $58\,\%$ de « pile ». Est-elle truquée ?
Cela dépend du nombre de lancers. Sur $50$, un tel écart est banal. Sur $500$, il est très rare avec une pièce équilibrée.
:::`
      },
      {
        title: '9. Pour aller plus loin : l\'arbre pondéré',
        content: r`Utile en seconde (chapitre 2S2), l'**arbre pondéré** résume deux épreuves : chaque branche porte une probabilité. Voici le jeu de paires, $E$ pour étoile et $L$ pour lune.

` + ARBRE + r`

Après une première étoile, il reste une étoile et deux lunes : d'où $\dfrac{1}{3}$ et $\dfrac{2}{3}$.

:::propriete Trois règles
• Les probabilités des branches issues d'un même point ont pour somme $1$.
• La probabilité d'un chemin est le **produit** des probabilités de ses branches.
• La probabilité d'un événement est la **somme** des probabilités de ses chemins.
:::

:::exemple
Une paire, c'est le chemin $E$ puis $E$, ou le chemin $L$ puis $L$ :
$$\begin{aligned} P(\text{paire}) &= \frac{1}{2} \times \frac{1}{3} + \frac{1}{2} \times \frac{1}{3} \\ &= \frac{1}{6} + \frac{1}{6} = \frac{1}{3} \end{aligned}$$
On retrouve le résultat du tableau.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Rédiger avec un tableau à double entrée (type brevet)',
        example: r`Quatre piles se ressemblent : trois sont chargées, une est vide. On en prend deux au hasard, l'une après l'autre, sans remettre la première. Quelle est la probabilité d'avoir deux piles chargées ?`,
        steps: [
          r`**Numéroter les objets.** On note $C_1$, $C_2$, $C_3$ les piles chargées et $V$ la pile vide.`,
          r`**Dresser le tableau, barrer la diagonale.** On ne peut pas prendre deux fois la même pile.

| 1re \ 2e | $C_1$ | $C_2$ | $C_3$ | $V$ |
|:---:|:---:|:---:|:---:|:---:|
| $C_1$ | × | **oui** | **oui** | non |
| $C_2$ | **oui** | × | **oui** | non |
| $C_3$ | **oui** | **oui** | × | non |
| $V$ | non | non | non | × |`,
          r`**Compter les cases.** Il reste $4 \times 4 - 4 = 12$ cases qui ont la même chance, dont $3 \times 2 = 6$ avec deux piles chargées.`,
          r`**Conclure par une phrase.** La probabilité d'avoir deux piles chargées est $\dfrac{6}{12} = \dfrac{1}{2}$.`
        ]
      },
      {
        title: 'Méthode : Passer par le contraire pour « au moins un »',
        example: r`Dans un jeu vidéo, chaque coffre a une chance sur cinq de contenir un objet rare. On ouvre deux coffres. Quelle est la probabilité d'obtenir au moins un objet rare ?`,
        steps: [
          r`**Dire le contraire.** Le contraire de « au moins un objet rare » est « aucun objet rare ».`,
          r`**Compter les cases.** Pour chaque coffre, on imagine cinq cas qui ont la même chance : un rare et quatre ordinaires. Le tableau a $5 \times 5 = 25$ cases, dont $4 \times 4 = 16$ sans objet rare.`,
          r`**Soustraire à $1$.** $P(\text{au moins un rare}) = 1 - \dfrac{16}{25} = \dfrac{9}{25}$, soit $36\,\%$.`,
          r`**Contrôler.** C'est plus qu'avec un seul coffre ($20\,\%$), mais moins que le double ($40\,\%$).`
        ]
      },
      {
        title: 'Méthode : Estimer une probabilité par une fréquence',
        example: r`Un jardinier sème $250$ graines de radis : $215$ germent. Estimer la probabilité qu'une graine germe, puis prévoir combien vont germer s'il en sème $1\,200$.`,
        steps: [
          r`**Calculer la fréquence.** « Germer » et « ne pas germer » n'ont pas la même chance : on utilise les essais. $f = \dfrac{215}{250} = 0{,}86$.`,
          r`**Estimer la probabilité.** Les essais sont nombreux : elle est proche de $0{,}86$, soit $86\,\%$.`,
          r`**Prévoir.** $1\,200 \times 0{,}86 = 1\,032$ : on attend environ $1\,030$ graines germées.`,
          r`**Rester prudent.** Une autre série donnerait une fréquence un peu différente. Plus il y a d'essais, plus l'estimation est sûre.`
        ]
      }
    ],
    traps: [
      r`Faire une ligne par couleur. Avec quatre boules rouges et une verte, « rouge » et « verte » n'ont pas la même chance : on écrit cinq lignes, une par boule.`,
      r`Ajouter les probabilités de deux épreuves. Obtenir un $6$ **et encore** un $6$ est plus rare qu'un seul $6$ : une case sur $36$, et non $\dfrac{1}{6} + \dfrac{1}{6}$.`,
      r`Oublier un ordre. « Une rouge et une verte » s'obtient de deux façons : rouge puis verte, ou verte puis rouge.`,
      r`Croire que les onze sommes de deux dés ont la même chance. La somme $2$ n'a qu'une case, $(1 ; 1)$ ; d'autres en ont plusieurs.`,
      r`Prendre une fréquence pour la probabilité. Une pièce équilibrée donne $57$ « pile » sur $100$ lancers : la fréquence est $0{,}57$, la probabilité reste $0{,}5$.`
    ],
    recap: [
      r`$0 \le P(A) \le 1$. Impossible : $0$. Certain : $1$. La somme des probabilités de toutes les issues est $1$.`,
      r`Si toutes les issues ont la même chance : $P(A) = \dfrac{\text{issues favorables}}{\text{issues possibles}}$.`,
      r`$P(\bar{A}) = 1 - P(A)$. Le contraire de « au moins un » est « aucun ».`,
      r`**Deux épreuves** : un tableau à double entrée, une ligne par objet. **Sans remise**, on barre la diagonale.`,
      r`Sur un grand nombre d'essais, la **fréquence** se stabilise autour de la **probabilité**.`,
      r`**De tête** : $\dfrac{1}{4} = 0{,}25 = 25\,\%$. Si $P(A) = 0{,}4$, alors $P(\bar{A}) = 0{,}6$. Un événement réalisé $30$ fois sur $200$ a pour fréquence $0{,}15$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
