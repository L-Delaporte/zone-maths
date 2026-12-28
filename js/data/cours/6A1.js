/**
 * Cours 6A1 : initiation à la pensée informatique (6e). Format : README, « Cours ». Contenu original.
 * S(…) écrit un programme, une instruction par ligne ; les trajets des figures sont ceux des programmes voisins.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, ligne, polygone, fleche, cercle, L, T } = window.MathsGenerators.atelierFigures;
  const S = (...lignes) => window.MathsGenerators.atelier.programme(lignes, 'scratch').trim();

  /** Quadrillage de c colonnes et l lignes, cases de côté u, coin en (x0 ; y0) ; noms : lettres et numéros */
  const quadrillage = (x0, y0, c, l, u, noms = true) => {
    let s = '';
    for (let i = 0; i <= c; i++) s += L(x0 + i * u, y0, x0 + i * u, y0 + l * u, { c: C.gris, w: 0.9 }) + (noms && i < c ? T(x0 + (i + 0.5) * u, y0 + l * u + 17, 'ABCDEFGH'[i], { t: 13, g: 700 }) : '');
    for (let j = 0; j <= l; j++) s += L(x0, y0 + j * u, x0 + c * u, y0 + j * u, { c: C.gris, w: 0.9 }) + (noms && j < l ? T(x0 - 11, y0 + (l - j - 0.5) * u + 5, j + 1, { t: 13, g: 700 }) : '');
    return { s, M: ([x, y]) => [x0 + (x - 0.5) * u, y0 + (l - y + 0.5) * u] };
  };
  /** Robot vu de dessus : la pointe montre où il regarde (0 haut, 1 droite, 2 bas, 3 gauche) */
  const robot = ([x, y], d, k = 10) => {
    const t = d * Math.PI / 2, P = [[0, -1], [0.8, 0.85], [0, 0.4], [-0.8, 0.85]].map(([a, b]) => [x + k * (a * Math.cos(t) - b * Math.sin(t)), y + k * (a * Math.sin(t) + b * Math.cos(t))]);
    return polygone(P, { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
  };
  const depart = (P) => cercle(P[0], P[1], 5, { fond: C.rouge, f: 1, c: C.rouge, w: 1 });
  const route = (pts, c) => ligne(pts.slice(0, -1), { c, w: 3 }) + fleche(pts[pts.length - 2], pts[pts.length - 1], { c, w: 3 });

  // 1. Le programme ↑ → → → ↑ ↑ ←, avec la case atteinte après chaque instruction
  const G1 = quadrillage(20, 0, 5, 5, 32), CASES = [[2, 1], [2, 2], [3, 2], [4, 2], [5, 2], [5, 3], [5, 4], [4, 4]];
  const TRAJET = fig('À gauche, un quadrillage : colonnes A à E, lignes 1 à 5 de bas en haut. Le trajet part de B1, monte en B2, va à droite jusqu\'en E2, monte en E4, puis va à gauche en D4. À droite, la liste des instructions, avec la case atteinte : ↑ B2, → C2, → D2, → E2, ↑ E3, ↑ E4, ← D4.',
    G1.s + route([[2, 1], [2, 2], [5, 2], [5, 4], [4, 4]].map(G1.M), C.bleu) + depart(G1.M([2, 1]))
    + T(214, 14, 'Départ : B1', { a: 'start', t: 14, g: 700, c: C.rouge })
    + [...'↑→→→↑↑←'].map((f, i) => T(220, 38 + 22 * i, `${i + 1}.`, { a: 'middle', t: 13, c: C.gris }) + T(244, 38 + 22 * i, f, { t: 17, g: 700, c: C.bleu }) + T(262, 38 + 22 * i, 'ABCDE'[CASES[i + 1][0] - 1] + CASES[i + 1][1], { a: 'start', t: 14 })).join(''));

  // 2. Avancer change de case, tourner change de direction
  const mini = (k, titre, P, d) => { const g = quadrillage(110 * k, 24, 3, 3, 30, false); return g.s + robot(g.M(P), d, 11) + T(110 * k + 45, 14, titre, { t: 13, g: 700 }); };
  const DEUX = fig('Trois petits quadrillages de 3 cases sur 3. Au départ, le robot est dans la case du milieu et regarde vers le haut. Après « avancer de 1 case », il est dans la case juste au-dessus et regarde toujours vers le haut. Après « tourner à droite », il est toujours dans la case du milieu, mais il regarde vers la droite.',
    mini(0, 'départ', [2, 2], 0) + mini(1, 'avancer', [2, 3], 0) + mini(2, 'tourner à droite', [2, 2], 1));

  // 3. Un robot qui tourne : avancer 3, tourner à droite, avancer 2
  const G3 = quadrillage(20, 0, 5, 5, 32);
  const VIRAGES = fig('Quadrillage : colonnes A à E, lignes 1 à 5 de bas en haut. Le robot part de B1 et regarde vers le haut. Il monte en B4, puis va à droite en D4.',
    G3.s + route([[2, 1], [2, 4], [4, 4]].map(G3.M), C.bleu) + robot(G3.M([2, 1]), 0));

  // 4. répéter 3 fois (monter de 1, aller à droite de 2), puis monter de 1 : une teinte par passage
  const G4 = quadrillage(20, 0, 7, 5, 32), M4 = G4.M;
  const BOUCLE = fig('Quadrillage : colonnes A à G, lignes 1 à 5 de bas en haut. Le trajet part de A1. Passage 1 : A2, puis C2. Passage 2 : C3, puis E3. Passage 3 : E4, puis G4. Enfin, en pointillés, une dernière case vers le haut : G5.',
    G4.s + [C.bleu, C.orange, C.vert].map((c, k) => route([[1 + 2 * k, 1 + k], [1 + 2 * k, 2 + k], [3 + 2 * k, 2 + k]].map(M4), c) + T(M4([2 + 2 * k, 0])[0], M4([0, 2 + k])[1] - 8, `passage ${k + 1}`, { t: 12, g: 700, c, h: 1 })).join('')
    + L(...M4([7, 4]), ...M4([7, 5]), { c: C.encre, w: 3, d: '5 4' }) + depart(M4([1, 1])) + cercle(...M4([7, 5]), 5, { fond: C.encre, f: 1, c: C.encre, w: 1 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6A1'] || {};
  window.MATHS_COURSES['6A1'] = {
    title: '6A1 : Initiation à la pensée informatique : instructions, séquences et boucles',
    domain: 'Pensée Informatique',
    intro: r`Un robot aspirateur avance, tourne, recommence. Il fait exactement ce qu'on lui dit, même si c'est une erreur.

**La question du chapitre :** comment lui donner des ordres clairs, dans le bon ordre, sans tout écrire cent fois ?`,
    prerequis: [
      { id: '6N4', pour: 'calculer un produit' },
      { id: '6N5', pour: 'trouver un quotient et un reste' },
      { id: '6G3', pour: 'reconnaître un angle droit : $90^\\circ$' }
    ],
    objectives: [
      'Identifier une instruction, une séquence d\'instructions.',
      'Exécuter une séquence à la main, en écrire une.',
      'Répéter une séquence avec une boucle « répéter ».',
      'Programmer un chemin, sur un quadrillage ou dans Scratch.',
      'Reconnaître l\'entrée et la sortie d\'un programme.',
      'Trouver et corriger une erreur dans un programme.'
    ],
    keyPoints: [
      {
        title: '1. Des instructions, dans l\'ordre',
        content: r`:::definition
• Une **instruction** est un ordre simple : « avancer de 1 case », « ajouter 3 ».
• Une **séquence** est une suite d'instructions, exécutées **l'une après l'autre, dans l'ordre**.
• Un **programme** (ou **script**) est une séquence écrite pour faire une tâche. L'**exécuter**, c'est faire ce qu'il dit.
:::

:::exemple L'ordre compte
« Mettre ses chaussettes, puis ses chaussures ». Essaie dans l'autre ordre !
:::`
      },
      {
        title: '2. Se déplacer avec des flèches',
        content: r`Une case porte le nom de sa colonne, puis de sa ligne : B1, D4. Chaque flèche fait avancer d'**une case**, dans le sens indiqué.

:::exemple Le programme ↑ → → → ↑ ↑ ←

` + TRAJET + r`

Le robot part de B1 et arrive en D4. Il a parcouru $7$ cases. Il est $2$ cases à droite et $3$ cases au-dessus du départ : la flèche ← annule une flèche →.
:::

:::question Le robot va de B1 à E1. Lui faut-il $4$ flèches ?
Non, $3$ : C1, D1, E1. On compte les **déplacements**, pas la case de départ.
:::`
      },
      {
        title: '3. Avancer ou tourner ?',
        content: r`D'autres robots avancent **vers où ils regardent**.

` + DEUX + r`

:::propriete
• « avancer » change la case, pas le regard.
• « tourner » change le regard, pas la case : le robot pivote **sur place**, d'un quart de tour.
:::

:::exemple Départ en B1, le robot regarde vers le haut

` + VIRAGES + r`

| Instruction | Case | Il regarde |
|:---|:---:|:---|
| avancer de 3 cases | B4 | vers le haut |
| tourner à droite | B4 | vers la droite |
| avancer de 2 cases | D4 | vers la droite |
:::

:::question Il regarde vers le bas et tourne à droite. Vers où regarde-t-il ?
Vers la gauche du quadrillage. La droite est celle **du robot** : on se met à sa place.
:::`
      },
      {
        title: '4. Répéter : la boucle',
        content: r`:::definition
« répéter 3 fois » est une **boucle**. **Toutes** les instructions placées dedans sont exécutées, dans l'ordre, puis on recommence. Chaque tour s'appelle un **passage**.
:::

:::exemple Dans la boucle, ou après ?

` + S('répéter 3 fois', '    avancer de 1 case ↑', '    avancer de 2 cases →', 'avancer de 1 case ↑') + BOUCLE + r`

Ce qui est **après** la boucle n'est exécuté qu'une fois (en pointillés).

Un passage fait $1 + 2 = 3$ cases. En tout : $3 \times 3 + 1 = 10$ cases.
:::

:::question « répéter 2 fois : → ↑ ». Le robot fait-il → → ↑ ↑ ?
Non. Il finit un passage avant de commencer le suivant : → ↑ → ↑.
:::`
      },
      {
        title: '5. Raccourcir un programme',
        content: r`:::methode
On cherche le **motif**, la partie qui se répète, et on compte combien de fois il est écrit. Le reste va hors de la boucle.
:::

:::exemple ↑ ↑ → ↑ ↑ → ↑ ↑ → →
Le motif ↑ ↑ → est écrit $3$ fois, et il reste une flèche. On écrit : « répéter 3 fois [ ↑ ↑ → ], puis → ».
:::

Combien de passages faut-il ? On divise. Pour $12$ cases, à $3$ cases par passage : $12 \div 3 = 4$ passages.`
      },
      {
        title: '6. Premiers pas dans Scratch',
        content: r`Dans Scratch, un **lutin** exécute des **blocs** emboîtés, de haut en bas.

• « quand le drapeau vert est cliqué » est un **événement** : il lance le script.
• ↻ fait tourner vers la droite, ↺ vers la gauche. Un quart de tour mesure $90$ degrés.
• Après « relever le stylo », le lutin avance sans tracer.

:::exemple Un carré de côté 70 pas

` + S('quand drapeau cliqué', 'stylo en position d\'écriture', 'répéter 4 fois', '    avancer de 70 pas', '    tourner ↻ de 90 degrés') + r`

Le tracé mesure $4 \times 70 = 280$ pas : tourner n'ajoute aucune longueur.
:::`
      },
      {
        title: '7. L\'entrée et la sortie',
        content: r`:::definition
L'**entrée** est ce que le programme reçoit au départ. La **sortie** est ce qu'il donne à la fin.
:::

Un **programme de calcul** s'écrit avec des cartes. Chaque carte s'applique au **dernier nombre obtenu**.

:::exemple Entrée : 5
• « ajouter $12$ », puis « multiplier par $3$ » : $5 + 12 = 17$, puis $17 \times 3 = 51$. La sortie est $51$.
• Dans l'autre ordre : $5 \times 3 = 15$, puis $15 + 12 = 27$.
:::

:::exemple Avec une boucle
Entrée : $6$. « répéter 4 fois : ajouter $7$ ».
On obtient $13$, $20$, $27$, puis $34$. Autre calcul : $6 + 4 \times 7 = 34$. L'entrée ne compte qu'une fois.
:::`
      },
      {
        title: '8. Pour aller plus loin',
        content: r`:::remarque Au-delà du programme de 6e
• Une boucle peut en contenir une autre. À chaque passage de la grande, la petite est exécutée **en entier**.
• Pour tracer un polygone régulier, le lutin fait un tour complet, $360$ degrés, partagé entre les sommets. Pour $6$ côtés : $360 \div 6 = 60$ degrés.
• Une **variable** garde un nombre, qui peut changer. N vaut $3$ ; « répéter 2 fois : multiplier N par $5$ » : N vaut $15$, puis $75$.
• « si … alors … sinon » : une seule des deux parties est exécutée, selon que la condition est vraie ou fausse.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Exécuter un programme à la main',
        example: r`Le robot part de B2. Il exécute : 4 cases →, 3 cases ↑, 1 case ←. Où arrive-t-il ?`,
        steps: [
          r`**Noter la case après chaque instruction.** B2, puis F2, puis F5, puis E5.`,
          r`**Changer la bonne partie du nom.** → et ← changent la lettre. ↑ et ↓ changent le numéro.`,
          r`**Contrôler.** $4 - 1 = 3$ cases à droite et $3$ en haut : c'est bien E5.`
        ]
      },
      {
        title: 'Méthode : Suivre un robot qui tourne',
        example: r`Le robot est en A3 et regarde vers la droite. Il exécute : avancer de 2 cases, tourner à droite, avancer de 1 case. Où arrive-t-il ?`,
        steps: [
          r`**Noter deux choses.** La case, et la direction du regard : A3, vers la droite.`,
          r`**Avancer vers où il regarde.** Il va en C3.`,
          r`**Tourner sans bouger.** Il reste en C3 et regarde vers le bas.`,
          r`**Conclure.** Il descend de $1$ case : il arrive en C2.`
        ]
      },
      {
        title: 'Méthode : Programmer un chemin',
        example: r`Le robot va de A1 à D2. La case C1 est un mur. Écrire un programme avec des flèches.`,
        steps: [
          r`**Compter les déplacements utiles.** De A à D : $3$ flèches →. De 1 à 2 : $1$ flèche ↑.`,
          r`**Choisir un ordre qui évite le mur.** → → → passe par C1 : impossible. On monte plus tôt : ↑ → → →.`,
          r`**Tester case par case.** A2, B2, C2, D2 : aucun mur, but atteint.`
        ]
      },
      {
        title: 'Méthode : Écrire une boucle',
        example: r`Écrire un script court qui trace un rectangle de $90$ pas sur $40$ pas.`,
        steps: [
          r`**Repérer le motif.** Le lutin trace une longueur, une largeur, puis recommence : $2$ passages. Il tourne après chaque côté.`,
          r`**Écrire la boucle.** « répéter 2 fois : avancer de 90 pas ; tourner de 90 degrés ; avancer de 40 pas ; tourner de 90 degrés ».`,
          r`**Contrôler.** $4$ côtés et $4$ quarts de tour : le rectangle est fermé.`
        ]
      },
      {
        title: 'Méthode : Exécuter un programme de calcul à cartes',
        example: r`On donne $8$ en entrée. Les cartes sont « multiplier par $4$ », puis « retirer $7$ ». Quelle est la sortie ?`,
        steps: [
          r`**Appliquer la première carte à l'entrée.** $8 \times 4 = 32$.`,
          r`**Appliquer la suivante au résultat.** $32 - 7 = 25$.`,
          r`**Conclure.** La sortie est $25$.`
        ]
      },
      {
        title: 'Méthode : Remonter un programme',
        example: r`Après « ajouter $9$ », puis « multiplier par $2$ », la sortie est $32$. Quelle était l'entrée ?`,
        steps: [
          r`**Partir de la fin.** On défait la **dernière** carte : $32 \div 2 = 16$.`,
          r`**Défaire la précédente.** $16 - 9 = 7$ : l'entrée était $7$.`,
          r`**Vérifier dans le bon sens.** $7 + 9 = 16$ et $16 \times 2 = 32$.`,
          r`**Pour un robot, faire de même.** ← défait →, et ↓ défait ↑.`
        ]
      },
      {
        title: 'Méthode : Trouver et corriger une erreur',
        example: r`Le robot doit aller de A1 à E3. Le programme « 3 cases →, 2 cases ↑ » ne marche pas.`,
        steps: [
          r`**Exécuter pas à pas.** A1, puis D1, puis D3.`,
          r`**Comparer avec ce qu'on voulait.** E3 : la ligne est bonne, pas la colonne.`,
          r`**Corriger l'instruction fausse.** Il faut $4$ cases →.`,
          r`**Tester de nouveau.** A1, E1, E3 : c'est juste. On a **débogué** le programme.`
        ]
      },
      {
        title: 'Méthode : Se repérer dans une longue boucle',
        example: r`Une machine répète : « poser une tuile rouge, une bleue, une bleue ». Elle a posé $20$ tuiles. Combien sont bleues ?`,
        steps: [
          r`**Compter les passages complets.** $20 = 3 \times 6 + 2$ : $6$ passages de $3$ tuiles, et $2$ tuiles de plus.`,
          r`**Compter dans ces passages.** $2$ bleues par passage : $6 \times 2 = 12$.`,
          r`**Ajouter le passage commencé.** Les $2$ dernières sont une rouge et une bleue. En tout : $12 + 1 = 13$ bleues.`
        ]
      }
    ],
    traps: [
      r`L'ordre compte : « tourner, puis avancer » ne mène pas à la même case que « avancer, puis tourner ».`,
      r`Dans « répéter 5 fois », **toutes** les instructions de la boucle sont exécutées $5$ fois, pas seulement la première.`,
      r`Une carte s'applique au résultat de la carte précédente, pas au nombre donné en entrée.`
    ],
    recap: [
      r`Une **séquence** s'exécute dans l'ordre.`,
      r`**Avancer** change la case. **Tourner** change le regard, sur place.`,
      r`« répéter $n$ fois » exécute $n$ fois **tout** ce que la boucle contient. Ce qui est après n'est exécuté qu'une fois.`,
      r`**Entrée** : ce que le programme reçoit. **Sortie** : ce qu'il donne.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
