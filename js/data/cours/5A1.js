/**
 * Cours 5A1 : algorithmique et pensée informatique avec Scratch (5e). Format : README, « Cours ». Contenu original.
 * S(…) écrit un script, une instruction par ligne ; le tracé de chaque figure est celui que produit le script voisin.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, ligne, polygone, fleche, point, angle, L, T } = window.MathsGenerators.atelierFigures;
  const S = (...lignes) => window.MathsGenerators.atelier.programme(lignes, 'scratch').trim();
  const trait = (A, B, o) => L(A[0], A[1], B[0], B[1], o);

  // La scène, 1 pixel pour 2 pas, avec le trajet de l'exemple ; à droite, les quatre directions
  const O = [120, 90], A = [190, 90], B = [190, 120];
  const SCENE = fig('À gauche, la scène de Scratch : les abscisses vont de -240 à 240, les ordonnées de -180 à 180. Un trajet part du centre (0 ; 0), va vers la droite jusqu\'au point (140 ; 0), puis vers le bas jusqu\'au point (140 ; -60). À droite, les directions du lutin : 0 vers le haut, 90 vers la droite, 180 vers le bas, -90 vers la gauche.',
    rect(0, 0, 240, 180, { fond: C.bleu, f: 0.06, c: C.gris, w: 1.4 }) + [30, 60, 90, 150, 180, 210].map((x) => L(x, 0, x, 180, { c: C.gris, w: 0.4 })).join('') + [30, 60, 120, 150].map((y) => L(0, y, 240, y, { c: C.gris, w: 0.4 })).join('')
    + L(0, 90, 240, 90, { w: 1.4 }) + L(120, 0, 120, 180, { w: 1.4 })
    + [[4, 106, '-240', 'start'], [236, 82, '240', 'end'], [114, 14, '180', 'end'], [114, 176, '-180', 'end'], [114, 106, '0', 'end']].map(([x, y, s, a]) => T(x, y, s, { a, t: 12, h: 1 })).join('')
    + trait(O, A, { c: C.bleu, w: 3.4 }) + fleche(A, B, { c: C.bleu, w: 3.4 }) + point(O, C.bleu) + T(190, 138, '(140 ; -60)', { c: C.bleu, t: 13, h: 1 })
    + [[0, -23], [23, 0], [0, 23], [-23, 0]].map(([x, y]) => fleche([302, 98], [302 + x, 98 + y], { c: C.rouge, w: 2 })).join('')
    + [[302, 68, '0'], [336, 103, '90'], [302, 137, '180'], [264, 103, '-90']].map(([x, y, s]) => T(x, y, s, { c: C.rouge, g: 700 })).join('') + T(302, 40, 's\'orienter à…', { t: 12 }));

  // Frise en créneaux : 4 motifs, 1,2 pixel par pas ; motif 40, 30, 20, 30 ; le premier passage en rouge
  const u = 1.2, motif = (k) => [[0, 0], [40, 0], [40, 30], [60, 30], [60, 0]].map(([x, y]) => [(60 * k + x) * u, 60 - y * u]);
  const CRENEAUX = fig('Frise de quatre motifs identiques, tracée de gauche à droite. Le premier motif est en rouge : 40 pas vers la droite, 30 pas vers le haut, 20 pas vers la droite, 30 pas vers le bas. Il mesure 60 pas de large.',
    [1, 2, 3].map((k) => ligne(motif(k), { c: C.bleu, w: 3 })).join('') + ligne(motif(0), { c: C.rouge, w: 3 }) + point([0, 60], C.rouge)
    + T(18 * u, 54, '40', { c: C.rouge }) + T(40 * u - 6, 32, '30', { c: C.rouge, a: 'end' }) + T(50 * u, 17, '20', { c: C.rouge })
    + L(0, 78, 60 * u, 78, { w: 1.4 }) + [0, 60 * u].map((x) => L(x, 73, x, 83, { w: 1.4 })).join('') + T(30 * u, 98, 'un motif : 60 pas', { t: 13 }));

  // Tourner de 120° : le triangle se ferme. Tourner de 60° : trois côtés d'un hexagone
  const h = 78, I = [0, h], J = [90, h], K = [45, 0], hexa = [[196, h], [241, h], [263.5, h - 39], [241, h - 78]];
  const ROTATION = fig('Deux tracés de trois côtés égaux. À gauche, le lutin tourne de 120° à chaque sommet : le triangle équilatéral se referme. Au premier sommet, sa route est prolongée en pointillés ; l\'angle du triangle vaut 60°, la rotation vaut 120°. À droite, le lutin tourne de 60° : le tracé reste ouvert.',
    polygone([I, J, K], { fond: C.bleu, f: 0.08, c: C.bleu, w: 1 }) + trait(J, [146, h], { c: C.gris, d: '5 5' }) + trait(I, J, { c: C.bleu, w: 3 }) + trait(J, K, { c: C.bleu, w: 3 }) + trait(K, I, { c: C.bleu, w: 3 })
    + angle(J, I, K, '60°', { c: C.bleu, r: 20 }) + angle(J, [146, h], K, '120°', { r: 26 }) + point(I, C.bleu)
    + ligne(hexa, { c: C.rouge, w: 3 }) + point(hexa[0], C.rouge) + T(60, h + 26, 'tourner de 120°', { t: 13, c: C.bleu, g: 700 }) + T(230, h + 26, 'tourner de 60°', { t: 13, c: C.rouge, g: 700 }));

  // Étoile : répéter 8 fois avancer, tourner de 135°
  const etoile = [[0, 130]]; for (let k = 0; k < 8; k++) { const [x, y] = etoile[k], t = 135 * k * Math.PI / 180; etoile.push([x + 130 * Math.cos(t), y + 130 * Math.sin(t)]); }
  const ETOILE = fig('Étoile à huit branches formée de huit traits égaux qui se croisent.', ligne(etoile, { c: C.bleu, w: 2.4 }) + point(etoile[0], C.rouge));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5A1'] || {};
  window.MATHS_COURSES['5A1'] = {
    title: '5A1 : Algorithmique et pensée informatique avec Scratch',
    domain: 'Algorithmique et Programmation',
    intro: r`Une machine à broder dessine une frise sur un tissu. Elle fait exactement ce que dit son programme, même s'il contient une erreur.

**La question du chapitre :** comment prévoir ce que fera un programme avant de le lancer, et comment le corriger ?`,
    prerequis: [
      { id: '5G1', pour: 'lire les coordonnées d\'un point' },
      { id: '5N1', pour: 'commencer un calcul par les parenthèses' },
      { id: '6G3', pour: 'mesurer un angle' }
    ],
    objectives: [
      'Exécuter un script à la main, dans l\'ordre.',
      'Utiliser une boucle « répéter … fois ».',
      'Prévoir ou programmer un tracé : frise, polygone régulier.',
      'Reconnaître l\'entrée et la sortie d\'un programme.',
      'Écrire un calcul avec des blocs, et prévoir son résultat.',
      'Modifier les paramètres d\'un programme pour le corriger.'
    ],
    keyPoints: [
      {
        title: '1. Des instructions dans l\'ordre',
        content: r`:::definition
Un **algorithme** est une suite d'instructions précises, à exécuter dans l'ordre. Un **script** est un algorithme écrit avec des blocs Scratch.
:::

Un **événement** lance le script. Puis les blocs s'exécutent un par un, de haut en bas.

:::exemple

` + S('quand drapeau cliqué', 'dire [Bonjour] pendant 2 secondes', 'attendre 3 secondes', 'dire [Au revoir] pendant 2 secondes') + r`

Le personnage s'appelle le **lutin**. Le script dure $2 + 3 + 2 = 7$ secondes.
:::`
      },
      {
        title: '2. Déplacer le lutin sur la scène',
        content: r`:::propriete
• La scène est un repère : $x$ va de $-240$ à $240$ et $y$ de $-180$ à $180$. Son centre est $(0\,;\,0)$.
• « avancer » déplace le lutin **vers où il regarde**.
• « tourner » change sa direction. Il pivote sur place, sans avancer.
• Il trace un trait seulement si le stylo est en position d'écriture.
:::

` + SCENE + r`

:::exemple Le trajet de la figure
Départ au centre, le lutin regarde vers la droite (90).

` + S('avancer de 140 pas', 'tourner à droite de 90 degrés', 'avancer de 60 pas') + r`

Il va vers la droite, puis vers le bas. Il arrive en $(140\,;\,-60)$.
:::

La flèche ↻ fait tourner à droite, comme les aiguilles d'une montre. La flèche ↺ fait tourner à gauche.

:::question Le lutin regarde vers le bas et tourne à gauche de 90 degrés. Vers où regarde-t-il ?
Vers la droite de l'écran. La gauche et la droite sont celles **du lutin**, pas les tiennes. Tourne la feuille !
:::`
      },
      {
        title: '3. Répéter : la boucle',
        content: r`:::definition
« répéter $n$ fois » est une **boucle**. Tous les blocs qu'elle contient sont exécutés, dans l'ordre, puis on recommence : il y a $n$ **passages**.
:::

:::exemple Dans la boucle ou après ?

` + S('répéter 6 fois', '    avancer de 12 pas', 'avancer de 50 pas') + r`

• **Dans** la boucle, le lutin avance de $6 \times 12 = 72$ pas.
• Le bloc placé **après** est exécuté une seule fois : $50$ pas.

En tout : $72 + 50 = 122$ pas.
:::

:::question « répéter 2 fois : dire [Hip], dire [Hop] ». Le lutin dit-il « Hip Hip Hop Hop » ?
Non. À chaque passage, il exécute **toute** la boucle : il dit « Hip Hop Hip Hop ».
:::`
      },
      {
        title: '4. Dessiner une frise',
        content: r`:::idee
Un passage dans la boucle trace un **motif**. La boucle le recopie.
:::

` + CRENEAUX + r`

:::exemple Le script de cette frise

` + S('répéter 4 fois', '    avancer de 40 pas', '    tourner à gauche de 90 degrés', '    avancer de 30 pas', '    tourner à droite de 90 degrés', '    avancer de 20 pas', '    tourner à droite de 90 degrés', '    avancer de 30 pas', '    tourner à gauche de 90 degrés') + r`

• **Largeur** d'un motif : $40 + 20 = 60$ pas. Pour la frise : $4 \times 60 = 240$ pas.
• **Longueur tracée** pour un motif : $40 + 30 + 20 + 30 = 120$ pas. Pour la frise : $4 \times 120 = 480$ pas.
:::

À la fin d'un passage, le lutin regarde de nouveau vers la droite. Le motif suivant se place donc à côté.

Après « relever le stylo », il avance **sans tracer** : on peut dessiner des pointillés.`
      },
      {
        title: '5. Tracer un polygone régulier',
        content: r`Dans un polygone **régulier**, tous les côtés sont égaux et tous les angles aussi. Quand le lutin en a fait le tour, il a tourné de $360^\circ$ en tout.

:::propriete
Pour tracer un polygone régulier à $n$ côtés, on répète $n$ fois : avancer, puis tourner de $360^\circ \div n$.
:::

| Polygone régulier | Côtés | Rotation |
|:---|:---:|:---:|
| triangle équilatéral | $3$ | $120^\circ$ |
| carré | $4$ | $90^\circ$ |
| pentagone | $5$ | $72^\circ$ |
| hexagone | $6$ | $60^\circ$ |
| octogone | $8$ | $45^\circ$ |

:::attention Rotation et angle de la figure
Les angles d'un triangle équilatéral mesurent $60^\circ$. Mais le lutin tourne de $120^\circ$ : il part de sa route, en pointillés. Les deux angles forment un angle plat : $60^\circ + 120^\circ = 180^\circ$.
:::

` + ROTATION + r`

:::exemple Retrouver le nombre de côtés
Le lutin tourne de $24^\circ$ à chaque sommet. $360 \div 24 = 15$ : le polygone a $15$ côtés.
:::

:::question « répéter 4 fois : avancer de 50, tourner de 72 degrés » trace-t-il un polygone ?
Non. $4 \times 72 = 288$ : le tour n'est pas fini, le tracé reste ouvert.
:::

:::remarque Pour aller plus loin : une étoile
` + ETOILE + r`

Ici, le lutin tourne $8$ fois de $135^\circ$. $8 \times 135 = 1\,080 = 3 \times 360$ : il fait **trois** tours.
:::`
      },
      {
        title: '6. Calculer avec un nombre saisi',
        content: r`Après « demander », le bloc « réponse » contient le nombre tapé.

:::definition
L'**entrée** d'un programme est ce qu'on lui donne. La **sortie** est ce qu'il donne en retour.
:::

:::propriete
Quand des blocs sont emboîtés, le bloc **le plus à l'intérieur** est calculé en premier.
:::

:::exemple Une entrée, une sortie

` + S('demander [Un nombre ?] et attendre', 'dire ((réponse * 6) + 4)') + r`

Pour l'entrée $3$, on calcule $3 \times 6 = 18$, puis $18 + 4 = 22$. La sortie est $22$.
:::

Dans Scratch, l'étoile * est le signe $\times$ et / le signe $\div$. On note $x$ le nombre saisi :

| On veut | Bloc | Expression |
|:---|:---|:---|
| multiplier par $6$, puis ajouter $4$ | (réponse × 6) + 4 | $x \times 6 + 4$ |
| ajouter $4$, puis multiplier par $6$ | (réponse + 4) × 6 | $(x + 4) \times 6$ |

L'ordre compte : avec $3$, le second bloc donne $(3 + 4) \times 6 = 42$.`
      },
      {
        title: '7. Modifier, tester, corriger',
        content: r`:::definition
Les **paramètres** sont les nombres écrits dans les blocs. En changer un, c'est changer la sortie ou le dessin.
:::

:::exemple Le prix d'une location
Un vélo coûte $5$ € par heure, plus $8$ € de casque. On saisit le nombre d'heures :

` + S('dire ((réponse * 5) + 8)') + r`

Si l'heure passe à $6$ €, on remplace $5$ par $6$.
:::

:::methode Tester un programme
On choisit une entrée, on calcule soi-même la sortie attendue, puis on compare.
:::

:::question Un seul test suffit-il ?
Non. Avec $2$, « réponse + 2 » et « réponse × 2 » donnent tous les deux $4$. Avec $5$, ils donnent $7$ et $10$.
:::`
      },
      {
        title: '8. Pour aller plus loin : ce qu\'on verra en 4e',
        content: r`:::remarque Une variable
C'est une case qui porte un nom et contient une valeur. On commence par « mettre » : sinon, elle garde la valeur de la fois d'avant.
:::

:::exemple

` + S('mettre [score] à 10', 'répéter 3 fois', '    ajouter 5 à [score]') + r`

Le score vaut $10$, puis $15$, $20$ et $25$.
:::

:::remarque Une condition
« si … alors … sinon … » exécute **une seule** des deux parties, selon que la condition est vraie ou fausse.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer l\'angle de rotation d\'un polygone régulier',
        example: r`Quel angle programmer pour tracer un polygone régulier à $24$ côtés ?`,
        steps: [
          r`**Compter les côtés.** Il y en a $24$ : le lutin tourne $24$ fois du même angle.`,
          r`**Partager un tour complet.** $360 \div 24 = 15$ : il tourne de $15^\circ$ à chaque sommet.`,
          r`**Contrôler.** $24 \times 15 = 360$ : le lutin a bien fait un tour.`
        ]
      },
      {
        title: 'Méthode : Prévoir le résultat d\'un programme de calcul',
        example: r`Que dit le lutin avec « ((réponse − 4) × 6) + 7 » si on tape $9$ ?`,
        steps: [
          r`**Trouver le bloc le plus à l'intérieur.** C'est « réponse − 4 » : $9 - 4 = 5$.`,
          r`**Passer au bloc qui l'entoure.** $5 \times 6 = 30$.`,
          r`**Finir par le bloc extérieur.** $30 + 7 = 37$ : le lutin dit $37$.`
        ]
      },
      {
        title: 'Méthode : Retrouver l\'entrée d\'un programme',
        example: r`Le bloc « (réponse × 7) + 5 » a donné $61$. Quel nombre a été tapé ?`,
        steps: [
          r`**Partir de la sortie.** La dernière opération est « $+\,5$ ».`,
          r`**Faire les opérations inverses, en remontant.** $61 - 5 = 56$, puis $56 \div 7 = 8$.`,
          r`**Contrôler.** $8 \times 7 + 5 = 61$ : on a tapé $8$.`
        ]
      },
      {
        title: 'Méthode : Retrouver un paramètre effacé',
        example: r`« (réponse × ?) + 9 » donne $33$ pour l'entrée $4$. Quel nombre est effacé ?`,
        steps: [
          r`**Écrire le calcul du programme.** $4 \times {?} + 9 = 33$.`,
          r`**Remonter.** $33 - 9 = 24$, puis $24 \div 4 = 6$.`,
          r`**Tester.** $4 \times 6 + 9 = 33$ : le nombre effacé est $6$.`
        ]
      }
    ],
    traps: [
      r`Tourner de l'angle de la figure. Pour un triangle équilatéral, on n'écrit pas $60$ : le lutin tourne à partir de sa route, donc de $120^\circ$.`,
      r`Répéter un bloc placé **après** la boucle. Il est exécuté une seule fois.`,
      r`Croire que « tourner » fait avancer. Le lutin pivote sur place : les degrés ne s'ajoutent jamais aux pas.`,
      r`Oublier de remettre la scène en ordre. Au début : « relever le stylo », « aller à x : 0 y : 0 », « effacer tout ».`
    ],
    recap: [
      r`Un script : un événement, puis des blocs exécutés de haut en bas.`,
      r`« répéter $n$ fois » exécute $n$ fois **tous** les blocs qu'elle contient.`,
      r`Polygone régulier à $n$ côtés : tourner de $360^\circ \div n$.`,
      r`« réponse » contient le nombre tapé : c'est l'entrée du programme.`,
      r`Dans un calcul, le bloc le plus à l'intérieur est calculé en premier.`
    ],
    flashcards: avant.flashcards
  };
})();
