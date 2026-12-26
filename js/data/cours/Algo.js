/**
 * Cours Algo : algorithmique et programmation avec Scratch (3e). Format : README, « Cours ». Contenu original.
 * S(…) écrit un script, une instruction par ligne ; le tracé des figures est celui que produit le script voisin.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, ligne, polygone, fleche, point, angle, L, T } = window.MathsGenerators.atelierFigures;
  const S = (...lignes) => window.MathsGenerators.atelier.programme(lignes, 'scratch').trim();
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);

  // La scène, 1 pixel pour 2 pas, le trajet de l'exemple et les quatre directions
  const O = [120, 90], A = [180, 90], B = [180, 50];
  const SCENE = fig('À gauche, la scène de Scratch : les abscisses vont de -240 à 240 et les ordonnées de -180 à 180, le centre est (0 ; 0). Un trajet y est tracé : du centre au point (120 ; 0), puis vers le haut jusqu\'au point (120 ; 80). À droite, les directions du lutin : 0 vers le haut, 90 vers la droite, 180 vers le bas, -90 vers la gauche.',
    rect(0, 0, 240, 180, { fond: C.bleu, f: 0.06, c: C.gris, w: 1.4 }) + [30, 60, 90, 150, 180, 210].map((x) => L(x, 0, x, 180, { c: C.gris, w: 0.4 })).join('') + [30, 60, 120, 150].map((y) => L(0, y, 240, y, { c: C.gris, w: 0.4 })).join('')
    + L(0, 90, 240, 90, { w: 1.4 }) + L(120, 0, 120, 180, { w: 1.4 })
    + [[4, 105, '-240', 'start'], [236, 105, '240', 'end'], [114, 14, '180', 'end'], [114, 176, '-180', 'end'], [114, 105, '0', 'end']].map(([x, y, s, a]) => T(x, y, s, { a, t: 12, h: 1 })).join('')
    + trait(O, A, { c: C.bleu, w: 3.4 }) + fleche(A, B, { c: C.bleu, w: 3.4 }) + point(O, C.bleu) + T(180, 41, '(120 ; 80)', { c: C.bleu, t: 13, h: 1 })
    + [[0, -23], [23, 0], [0, 23], [-23, 0]].map(([x, y]) => fleche([302, 98], [302 + x, 98 + y], { c: C.rouge, w: 2 })).join('')
    + [[302, 68, '0'], [336, 103, '90'], [302, 137, '180'], [264, 103, '-90']].map(([x, y, s]) => T(x, y, s, { c: C.rouge, g: 700 })).join('') + T(302, 40, 's\'orienter à…', { t: 12 }));

  // Tourner de 120° : le triangle se ferme. Tourner de 60° : trois côtés d'un hexagone
  const h = 78, I = [0, h], J = [90, h], K = [45, 0], hexa = [[196, h], [241, h], [263.5, h - 39], [241, h - 78]];
  const ROTATION = fig('Deux tracés de trois côtés égaux. À gauche, le lutin tourne de 120° à chaque sommet : le triangle équilatéral se referme. Au premier sommet, sa ligne droite est prolongée en pointillés ; l\'angle du triangle vaut 60°, la rotation vaut 120°. À droite, il tourne de 60° : trois côtés d\'un hexagone, le tracé reste ouvert.',
    polygone([I, J, K], { fond: C.bleu, f: 0.08, c: C.bleu, w: 1 }) + trait(J, [146, h], { c: C.gris, d: '5 5' }) + trait(I, J, { c: C.bleu, w: 3 }) + trait(J, K, { c: C.bleu, w: 3 }) + trait(K, I, { c: C.bleu, w: 3 })
    + angle(J, I, K, '60°', { c: C.bleu, r: 20 }) + angle(J, [146, h], K, '120°', { r: 26 }) + point(I, C.bleu)
    + ligne(hexa, { c: C.rouge, w: 3 }) + point(hexa[0], C.rouge) + T(60, h + 26, 'tourner de 120°', { t: 13, c: C.bleu, g: 700 }) + T(230, h + 26, 'tourner de 60°', { t: 13, c: C.rouge, g: 700 }));

  // Frise de quatre dents de côté 40 pas ; la première en rouge
  const c = 68, dents = (k) => [[c * k, 60], [c * k + c / 2, 60 - c * 0.866], [c * k + c, 60]], cotes = (x0, x1, y, s) => L(x0, y, x1, y, { w: 1.4 }) + L(x0, y - 5, x0, y + 5, { w: 1.4 }) + L(x1, y - 5, x1, y + 5, { w: 1.4 }) + T((x0 + x1) / 2, y + 17, s, { t: 13 });
  const FRISE = fig('Frise de quatre dents identiques, posées côte à côte. Chaque dent est faite de deux côtés de 40 pas et occupe 40 pas de large ; la première est en rouge. La frise mesure 4 fois 40, soit 160 pas de large.',
    [1, 2, 3].map((k) => ligne(dents(k), { c: C.bleu, w: 3 })).join('') + trait([0, 60], [c, 60], { c: C.gris, d: '5 5', w: 1.6 }) + ligne(dents(0), { c: C.rouge, w: 3 }) + point([0, 60], C.rouge) + T(7, 28, '40', { c: C.rouge, a: 'end' }) + T(61, 28, '40', { c: C.rouge, a: 'start' }) + cotes(0, 4 * c, 78, '4 × 40 = 160 pas'));

  // Deux scripts en parallèle, 33 pixels par seconde
  const s = 33, barre = (a, b, y, t, k) => rect(s * a, y, s * (b - a), 26, { fond: k, f: 0.2, c: k, w: 1.4 }) + T(s * a + 6, y + 18, t, { t: 13, a: 'start' });
  const TEMPS = fig('Frise du temps, de 0 à 8 secondes. Premier script : quatre passages de 2 secondes, le lutin avance de 20 pas aux instants 0, 2, 4 et 6. Second script : il attend 3 secondes. À l\'instant 3, le lutin dit « Attention ! » et le premier script a déjà fait avancer le lutin deux fois.',
    T(0, 0, 'Premier script', { a: 'start', t: 13, c: C.bleu }) + [0, 2, 4, 6].map((a) => barre(a, a + 2, 8, '+20', C.bleu)).join('') + T(0, 58, 'Second script', { a: 'start', t: 13, c: C.orange }) + barre(0, 3, 66, 'attendre 3 s', C.orange)
    + L(3 * s, 2, 3 * s, 112, { c: C.rouge, d: '4 4' }) + T(3 * s + 8, 85, '« Attention ! »', { a: 'start', c: C.rouge }) + L(0, 112, 8 * s, 112, { w: 1.6 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((a) => L(s * a, 108, s * a, 116, { w: 1.6 }) + T(s * a, 131, a === 8 ? '8 s' : a, { t: 13 })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['Algo'] || {};
  window.MATHS_COURSES['Algo'] = {
    title: 'Algo : Algorithmique et programmation avec Scratch',
    domain: 'Algorithmique et Outils',
    intro: r`Un petit robot trace les lignes blanches d'un terrain de sport. Il avance, tourne, recommence, exactement comme le dit son programme. Un seul angle faux, et les lignes sont à refaire.

**La question du chapitre :** comment prévoir ce que fera un programme sans le lancer, et comment corriger celui qui ne fait pas ce qu'on voulait ?`,
    prerequis: [
      { id: '5A1', pour: 'lire un script, répéter des instructions un nombre connu de fois' },
      { id: '4A1', pour: 'utiliser une variable et l\'instruction « si … alors … sinon »' },
      { id: 'N2', pour: 'développer et réduire une expression littérale' },
      { id: 'N4', pour: 'résoudre une équation' }
    ],
    objectives: [
      'Prévoir ce que fait un script : variables, conditions, boucles.',
      'Traduire un programme de calcul par une expression, puis prouver une conjecture.',
      'Programmer un polygone régulier, une frise, son propre bloc.',
      'Mettre au point un programme : le tester, puis le corriger.'
    ],
    keyPoints: [
      {
        title: '1. De l\'algorithme au programme',
        content: r`:::definition
Un **algorithme** est une suite finie d'instructions précises, à exécuter dans l'ordre, pour résoudre un problème.

Un **programme** est un algorithme écrit dans un langage que l'ordinateur sait exécuter : ici, Scratch.
:::

:::exemple Le même calcul, en français puis en blocs
Demander un nombre, le doubler, ajouter $1$, annoncer le résultat :

` + S('quand drapeau cliqué', 'demander [Un nombre ?] et attendre', 'dire ((réponse * 2) + 1)') + r`

On tape $3$ : « réponse » vaut $3$ et le lutin dit $3 \times 2 + 1 = 7$. **L'ordre compte** : ajouter $1$, puis doubler, donnerait $(3 + 1) \times 2 = 8$.
:::

Un **script** est une pile de blocs, exécutés un par un, de haut en bas. Le premier dit quel **événement** le lance : « quand drapeau cliqué », « quand la touche espace est pressée », « quand ce lutin est cliqué ».`
      },
      {
        title: '2. Les variables : mettre ou ajouter',
        content: r`:::definition
Une **variable** est une case de la mémoire. Elle a un nom et contient une valeur, qui peut changer pendant le programme.
:::

| Bloc | Ce qu'il fait | Si $x$ vaut $5$ |
|:---|:---|:---:|
| « mettre x à 3 » | remplace | $x = 3$ |
| « ajouter 3 à x » | augmente de $3$ | $x = 8$ |
| « mettre x à x × 3 » | calcule, puis remplace | $x = 15$ |

On **initialise** chaque variable au début du script, avec « mettre ». Sinon, elle garde la valeur de l'exécution précédente.

:::exemple Un tableau de suivi

` + S('mettre [a] à 4', 'mettre [b] à (a + 3)', 'mettre [a] à (a * b)', 'dire (regrouper [b = ] et b)') + r`

| Après le bloc | $a$ | $b$ |
|:---|:---:|:---:|
| « mettre a à 4 » | $4$ | |
| « mettre b à a + 3 » | $4$ | $7$ |
| « mettre a à a × b » | $28$ | $7$ |

Le lutin dit « b = 7 » : « regrouper » colle un texte et une valeur.
:::

:::question À la fin, $a$ vaut $28$. Pourquoi $b$ ne vaut-il pas $28 + 3 = 31$ ?
« mettre b à a + 3 » calcule **une seule fois**, avec la valeur de $a$ à ce moment-là. Quand $a$ change ensuite, $b$ ne change pas.
:::`
      },
      {
        title: '3. Un programme de calcul devient une expression',
        content: r`:::idee
Un essai donne **un** résultat. Avec $x$, on les a **tous** à la fois.
:::

` + S('quand drapeau cliqué', 'demander [Choisis un nombre] et attendre', 'mettre [x] à (réponse)', 'mettre [y] à (x + 3)', 'mettre [y] à (y * 2)', 'ajouter -6 à [y]', 'dire (y)') + r`

| Valeur de $y$ après | si $x = 5$ | pour tout $x$ |
|:---|:---:|:---:|
| « x + 3 » | $8$ | $x + 3$ |
| « y × 2 » | $16$ | $2(x + 3)$ |
| « ajouter −6 » | $10$ | $2(x + 3) - 6$ |

:::exemple Conjecturer, puis prouver
$5$ donne $10$, et $1$ donne $2$. **Conjecture :** le lutin dit le double du nombre choisi.

**Preuve**, pour tout nombre $x$ :

$$2(x + 3) - 6 = 2x + 6 - 6 = 2x$$
:::

:::question Pourquoi écrire $2(x + 3)$, et non $x + 3 \times 2$ ?
« y × 2 » double **toute** la valeur de $y$. Sans parenthèses, seul le $3$ serait doublé.
:::`
      },
      {
        title: '4. Si … alors … sinon : choisir',
        content: r`:::propriete
• **Condition vraie** : seuls les blocs placés après « alors » sont exécutés.
• **Condition fausse** : seuls ceux placés après « sinon » le sont. Sans « sinon », on passe à la suite.
:::

:::exemple Le prix d'une place de cinéma

` + S('demander [Quel âge ?] et attendre', 'si (réponse < 14) alors', '    dire [5 euros]', 'sinon', '    dire [8 euros]') + r`

À $10$ ans, le lutin dit « 5 euros » ; à $30$ ans, « 8 euros ».
:::

:::question Que dit le lutin à $14$ ans exactement ?
« 14 < 14 » est faux : il dit « 8 euros ». On teste toujours la valeur limite.
:::

| On veut | On écrit |
|:---|:---|
| $n$ au plus égal à $14$ | non (n > 14) |
| $n$ strictement entre $10$ et $20$ | (n > 10) **et** (n < 20) |
| $n$ égal à $1$ ou à $6$ | (n = 1) **ou** (n = 6) |
| $n$ pair | (n modulo 2) = 0 |

« a **modulo** b » est le **reste** de la division euclidienne de $a$ par $b$ : « 17 modulo 5 » vaut $2$, car $17 = 3 \times 5 + 2$.`
      },
      {
        title: '5. Répéter : un nombre de fois, ou jusqu\'à ce que',
        content: r`:::propriete Deux boucles
• « répéter 4 fois » : le nombre de passages est connu.
• « répéter jusqu'à ce que … » : on connaît la condition d'arrêt. Elle est testée **avant chaque passage**. Fausse, on fait un passage complet ; vraie, on sort.
:::

:::exemple En combien de semaines dépasse-t-on $60$ € ?
On a $20$ €. On met $15$ € de côté chaque semaine.

` + S('mettre [e] à 20', 'mettre [s] à 0', 'répéter jusqu\'à ce que (e > 60)', '    ajouter 15 à [e]', '    ajouter 1 à [s]', 'dire (s)') + r`

| Test | $e$ | $s$ | « e > 60 » |
|:---|:---:|:---:|:---|
| 1er | $20$ | $0$ | faux : un passage |
| 2e | $35$ | $1$ | faux : un passage |
| 3e | $50$ | $2$ | faux : un passage |
| 4e | $65$ | $3$ | vrai : on sort |

Il faut $3$ semaines.
:::

:::question Répète-t-on **tant que** $e$ dépasse $60$ ?
Non, c'est l'inverse : on répète tant que la condition est **fausse**. Si $e$ valait $70$ au départ, la boucle ne serait pas exécutée du tout.
:::`
      },
      {
        title: '6. Mettre au point : tester, puis corriger',
        content: r`:::definition
**Mettre au point** un programme, c'est le tester sur un cas dont on connaît le résultat, trouver l'erreur, la corriger, puis tester de nouveau.
:::

:::exemple Une boucle qui oublie
On veut calculer $5 + 6 + 7 = 18$. Ce script dit $7$ :

` + S('mettre [n] à 5', 'répéter 3 fois', '    mettre [S] à 0', '    ajouter (n) à [S]', '    ajouter 1 à [n]', 'dire (S)') + r`

$S$ revient à $0$ à chaque passage : seul le dernier nombre reste. On place « mettre S à 0 » **avant** la boucle : $S$ vaut $5$, puis $11$, puis $18$.
:::

| Place du bloc | Exécuté | Pour |
|:---|:---|:---|
| avant la boucle | une fois | initialiser |
| dans la boucle | à chaque passage | compter, additionner |
| après la boucle | une fois | annoncer le résultat |

:::question Et si, dans le script corrigé, « ajouter 1 à n » était après la boucle ?
$n$ resterait à $5$ : le lutin dirait $5 + 5 + 5 = 15$.
:::`
      },
      {
        title: '7. La scène et les polygones réguliers',
        content: r`:::propriete La scène est un repère
• Les abscisses vont de $-240$ à $240$, les ordonnées de $-180$ à $180$. « aller à x : 0 y : 0 » place le lutin au centre.
• « s'orienter à 90 » tourne le lutin vers la droite. « tourner ↻ de 90 degrés » le fait pivoter **à partir de** sa direction actuelle.
• Il ne trace que si le stylo est en position d'écriture.
:::

` + SCENE + r`

:::exemple Où arrive le lutin ?
Il part du centre, orienté à $90$. Il avance de $120$ pas, tourne ↺ de $90$ degrés, avance de $80$ pas. Il arrive en $(120\,;\,80)$, tourné vers le haut.
:::

:::propriete Polygone régulier à $n$ côtés
Répéter $n$ fois : avancer, puis tourner de $\dfrac{360^\circ}{n}$.
:::

**Pourquoi ?** À la fin, le lutin regarde comme au départ : il a tourné de $360^\circ$ en tout, en $n$ fois.

| Côtés | $3$ | $4$ | $5$ | $6$ | $8$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| Rotation | $120^\circ$ | $90^\circ$ | $72^\circ$ | $60^\circ$ | $45^\circ$ |

` + ROTATION + r`

:::question Pour un triangle équilatéral, pourquoi $120^\circ$ et non $60^\circ$ ?
$60^\circ$ est l'angle du triangle. Le lutin, lui, irait tout droit, en pointillés : il doit dévier de $180^\circ - 60^\circ = 120^\circ$. Avec $60^\circ$, il trace trois côtés d'un hexagone.
:::`
      },
      {
        title: '8. Créer son bloc : du motif à la frise',
        content: r`:::definition
On découpe un problème en tâches simples. Chaque tâche devient un **bloc personnalisé** (catégorie « Mes blocs ») : on le définit **une fois**, puis on l'utilise autant de fois qu'on veut. Il peut recevoir une valeur, son **paramètre**.
:::

:::exemple Une frise de dents

` + S('définir dent (c)', 'tourner à gauche de 60 degrés', 'avancer de (c) pas', 'tourner à droite de 120 degrés', 'avancer de (c) pas', 'tourner à gauche de 60 degrés') + '\n\n' + S('quand drapeau cliqué', 'stylo en position d\'écriture', 'répéter 4 fois', '    dent (40)') + r`

Avec « dent (40) », $c$ vaut $40$.
:::

` + FRISE + r`

La frise a $160$ pas de large, mais le lutin en a parcouru $4 \times 2 \times 40 = 320$.

:::question À quoi sert la dernière rotation du motif ?
À regarder comme au début, pour que la dent suivante parte dans la bonne direction.
:::`
      },
      {
        title: '9. Plusieurs scripts : messages et parallèle',
        content: r`:::propriete
• « envoyer à tous [alerte] » lance tous les scripts « quand je reçois [alerte] », même ceux d'un autre lutin.
• Des scripts lancés par le même événement démarrent en même temps, **en parallèle** : on n'ajoute pas leurs durées.
:::

:::exemple Que se passe-t-il au bout de $3$ secondes ?
On considère que seul « attendre » prend du temps.

` + S('quand drapeau cliqué', 'répéter 4 fois', '    avancer de 20 pas', '    attendre 2 secondes') + '\n\n' + S('quand drapeau cliqué', 'attendre 3 secondes', 'envoyer à tous [alerte]') + '\n\n' + S('quand je reçois [alerte]', 'dire [Attention !]') + r`
:::

` + TEMPS + r`

À l'instant $3$, le lutin a déjà avancé deux fois : $40$ pas. Le programme dure $8$ secondes, et non $8 + 3 = 11$.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Suivre une boucle « répéter jusqu\'à ce que »',
        example: r`Que dit le lutin ?

` + S('mettre [n] à 1', 'mettre [S] à 0', 'répéter jusqu\'à ce que (S > 15)', '    ajouter (n) à [S]', '    ajouter 2 à [n]', 'dire (S)'),
        steps: [
          r`**Noter les valeurs de départ.** $n = 1$ et $S = 0$. « S > 15 » est faux : on entre dans la boucle.`,
          r`**Remplir une ligne par passage.**

| Passage | $S$ | $n$ | « S > 15 » |
|:---:|:---:|:---:|:---:|
| 1 | $1$ | $3$ | faux |
| 2 | $1 + 3 = 4$ | $5$ | faux |
| 3 | $4 + 5 = 9$ | $7$ | faux |
| 4 | $9 + 7 = 16$ | $9$ | vrai |`,
          r`**S'arrêter au premier « vrai ».** Après $4$ passages, le lutin dit $16$. Contrôle : la valeur d'avant, $9$, ne dépassait pas $15$.`
        ]
      },
      {
        title: 'Méthode : Prouver ce que dit un programme de calcul',
        example: r`Conjecturer ce que dit le lutin, puis le prouver.

` + S('demander [Un nombre ?] et attendre', 'mettre [x] à (réponse)', 'mettre [a] à (x + 2)', 'mettre [b] à (x - 2)', 'dire ((a * b) - (x * x))'),
        steps: [
          r`**Tester deux nombres.** Avec $5$ : $7 \times 3 - 5 \times 5 = -4$. Avec $10$ : $12 \times 8 - 10 \times 10 = -4$.`,
          r`**Écrire une conjecture.** Le lutin semble toujours dire $-4$.`,
          r`**Traduire avec $x$.** $a = x + 2$ et $b = x - 2$ : le lutin dit $(x + 2)(x - 2) - x^2$.`,
          r`**Développer et conclure.** $x^2 - 4 - x^2 = -4$ : la conjecture est vraie pour tous les nombres.`
        ]
      },
      {
        title: 'Méthode : Retrouver le nombre de départ',
        example: r`Le lutin dit $35$. Quel nombre a-t-on tapé ?

` + S('demander [Un nombre ?] et attendre', 'mettre [x] à (réponse)', 'mettre [x] à (x * 4)', 'ajouter 7 à [x]', 'dire (x)'),
        steps: [
          r`**Traduire.** Si on tape $x$, le lutin dit $4x + 7$.`,
          r`**Résoudre l'équation.** $4x + 7 = 35$ donne $4x = 28$, donc $x = 7$.`,
          r`**Vérifier.** $7 \times 4 = 28$, puis $28 + 7 = 35$. On a tapé $7$.`
        ]
      },
      {
        title: 'Méthode : Tracer un polygone régulier',
        example: r`Écrire la boucle qui trace un pentagone régulier de côté $60$ pas.`,
        steps: [
          r`**Calculer la rotation.** Un pentagone a $5$ côtés : $360^\circ \div 5 = 72^\circ$. On ne tourne pas de $108^\circ$, l'angle du pentagone.`,
          r`**Écrire la boucle.**

` + S('stylo en position d\'écriture', 'répéter 5 fois', '    avancer de 60 pas', '    tourner à droite de 72 degrés'),
          r`**Contrôler.** $5 \times 72 = 360$ : le tour est complet. Longueur du tracé : $5 \times 60 = 300$ pas.`
        ]
      }
    ],
    traps: [
      r`Tourner de l'angle du polygone, au lieu de $360^\circ \div n$.`,
      r`Lire « jusqu'à ce que » comme « tant que » : on répète quand la condition est **fausse**.`,
      r`Initialiser dans la boucle, ou pas du tout : la variable repart de $0$ à chaque passage, ou garde son ancienne valeur.`,
      r`Taper « 0,9 » dans Scratch : il faut un point, « 0.9 ». Les blocs « * » et « / » multiplient et divisent.`
    ],
    recap: [
      r`« mettre » remplace la valeur, « ajouter » l'augmente.`,
      r`**Tableau de suivi** : une ligne par bloc ou par passage.`,
      r`Programme de calcul : on le traduit par une expression, puis on la développe pour prouver.`,
      r`« répéter jusqu'à ce que » : on teste avant chaque passage, on s'arrête quand c'est vrai.`,
      r`Dans la boucle : à chaque passage. Après : une seule fois.`,
      r`Polygone régulier à $n$ côtés : tourner de $360^\circ \div n$.`,
      r`Bloc personnalisé : défini une fois, utilisé autant de fois qu'on veut.`,
      r`Même événement : les scripts s'exécutent en parallèle.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
