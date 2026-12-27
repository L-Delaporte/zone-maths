/**
 * Cours 4A1 : variables et instructions conditionnelles avec Scratch (4e). Format : README, « Cours ». Contenu original.
 * S(…) écrit un script, une instruction par ligne ; les organigrammes montrent les scripts voisins.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, ligne, polygone, fleche, point, angle, L, T } = window.MathsGenerators.atelierFigures;
  const S = (...lignes) => window.MathsGenerators.atelier.programme(lignes, 'scratch').trim();

  /** Case arrondie et question en losange d'un organigramme, centrées en (x ; y) */
  const boite = (x, y, s, c = C.bleu, l = 74) => rect(x - l / 2, y - 15, l, 30, { fond: c, f: 0.14, c, w: 1.6 }) + T(x, y + 5, s, { t: 14 });
  const test = (x, y, s, l = 54) => polygone([[x - l, y], [x, y - 25], [x + l, y], [x, y + 25]], { fond: C.orange, f: 0.16, c: C.orange, w: 1.8 }) + T(x, y + 5, s, { t: 14, g: 700 });
  /** Chemin en ligne brisée, terminé par une flèche */
  const va = (P, o) => (P.length > 2 ? ligne(P.slice(0, -1), o) : '') + fleche(P[P.length - 2], P[P.length - 1], o);
  const pris = { c: C.rouge, w: 3 }, libre = { c: C.gris, w: 1.6 };

  // Une case de la mémoire : mettre remplace, ajouter augmente
  const casier = (x, y, v, c) => rect(x, y, 62, 40, { fond: c, f: 0.14, c, w: 2 }) + T(x + 31, y + 27, v, { t: 20, g: 700 }) + T(x + 31, y - 7, 'x', { t: 14, c });
  const VARIABLE = fig('Une case nommée x contient 5. Après « mettre x à 2 », elle contient 2. Après « ajouter 2 à x », elle contient 7.',
    casier(0, 48, '5', C.gris) + fleche([70, 58], [226, 24], { c: C.bleu, w: 2 }) + fleche([70, 78], [226, 112], { c: C.vert, w: 2 })
    + T(140, 22, 'mettre x à 2', { c: C.bleu, t: 14 }) + T(140, 124, 'ajouter 2 à x', { c: C.vert, t: 14 }) + casier(234, 4, '2', C.bleu) + casier(234, 92, '7', C.vert));

  // Une seule question, deux chemins
  const ORGANIGRAMME = fig('Organigramme. Question : m est-il plus petit que 20 ? Si oui, on va à gauche : mettre prix à 4. Si non, on va à droite : mettre prix à 6. Les deux chemins se rejoignent sur « dire prix ».',
    va([[140, -6], [140, 14]], libre) + test(140, 40, 'm < 20 ?', 58) + va([[82, 40], [52, 40], [52, 74]], libre) + va([[198, 40], [228, 40], [228, 74]], libre)
    + T(64, 32, 'oui', { t: 14 }) + T(216, 32, 'non', { t: 14 }) + boite(52, 90, 'prix : 4', C.bleu, 92) + boite(228, 90, 'prix : 6', C.vert, 92)
    + ligne([[52, 105], [52, 130], [228, 130], [228, 105]], libre) + va([[140, 130], [140, 146]], libre) + boite(140, 162, 'dire prix', C.gris, 92));

  // Même départ, n = 8 : à gauche « si … sinon », à droite deux « si » à la suite ; le chemin suivi est en rouge
  const COMPARER = fig('Deux organigrammes, suivis avec n égal à 8. À gauche, si … sinon : une seule question, n > 5 ? Oui, donc n − 6, et le lutin dit 2. À droite, deux « si » à la suite : n > 5 ? Oui, donc n − 6, ce qui donne 2. Puis seconde question : n plus petit que 5 ? Oui, donc n + 10, et le lutin dit 12.',
    T(76, 0, 'si … sinon', { g: 700 }) + T(76, 24, 'n = 8', { c: C.rouge, t: 14 }) + va([[76, 30], [76, 46]], pris) + test(76, 72, 'n > 5 ?')
    + va([[22, 72], [8, 72], [8, 110]], pris) + va([[130, 72], [144, 72], [144, 110]], libre) + T(8, 62, 'oui', { t: 13 }) + T(146, 62, 'non', { t: 13 })
    + boite(24, 126, 'n − 6', C.bleu, 60) + boite(128, 126, 'n + 10', C.vert, 60) + va([[24, 141], [24, 230], [40, 230]], pris) + va([[128, 141], [128, 230], [112, 230]], libre) + boite(76, 230, 'dire 2', C.gris, 72)
    + L(166, 0, 166, 250, { c: C.gris, d: '4 4', w: 1 })
    + T(244, 0, 'deux « si »', { g: 700 }) + T(226, 24, 'n = 8', { c: C.rouge, t: 14 }) + va([[226, 30], [226, 46]], pris) + test(226, 72, 'n > 5 ?') + va([[280, 72], [291, 72], [291, 90]], pris) + T(290, 62, 'oui', { t: 13 }) + boite(291, 106, 'n − 6', C.bleu, 60)
    + va([[291, 121], [291, 126], [226, 126], [226, 136]], pris) + L(226, 97, 226, 126, libre) + test(226, 162, 'n < 5 ?') + va([[280, 162], [291, 162], [291, 180]], pris) + T(290, 152, 'oui', { t: 13 }) + boite(291, 196, 'n + 10', C.vert, 60)
    + va([[291, 211], [291, 230], [266, 230]], pris) + L(226, 187, 226, 214, libre) + boite(226, 230, 'dire 12', C.gris, 72));

  // Octogone régulier : à chaque sommet, le lutin tourne de l'angle entre la ligne droite et le côté suivant
  const c = 62, O = [...Array(8).keys()].reduce((P, k) => { const [x, y] = P[k], a = k * Math.PI / 4; return [...P, [x + c * Math.cos(a), y - c * Math.sin(a)]]; }, [[0, 0]]);
  const OCTOGONE = fig('Octogone régulier tracé par le lutin. Le premier côté est prolongé en pointillés : au sommet, le lutin tourne de 45° entre cette ligne droite et le deuxième côté. L\'angle entre les deux côtés, à l\'intérieur, vaut 135°.',
    polygone(O.slice(0, 8), { fond: C.bleu, f: 0.08, c: C.bleu, w: 2.6 }) + L(c, 0, c + 78, 0, { c: C.gris, d: '5 5', w: 1.8 }) + angle(O[1], [c + 78, 0], O[2], '45°', { r: 30, c: C.rouge }) + angle(O[1], O[0], O[2], '135°', { r: 16, c: C.bleu })
    + point(O[0], C.rouge) + T(0, 22, 'départ', { c: C.rouge, t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4A1'] || {};
  window.MATHS_COURSES['4A1'] = {
    title: '4A1 : Algorithmique : conditions et variables Scratch',
    domain: 'Algorithmique et Programmation',
    intro: r`Dans un jeu, le score monte. Au-delà d'un certain total, on change de niveau ; sinon, on continue.

**La question du chapitre :** comment un programme retient-il un nombre, et comment choisit-il ce qu'il fait ? Comment prévoir son résultat sans le lancer ?`,
    prerequis: [
      { id: '5A1', pour: 'lire un script, répéter des instructions, utiliser « réponse »' },
      { id: '4N1', pour: 'calculer avec des nombres négatifs' }
    ],
    objectives: [
      'Créer une variable, lui donner une valeur, la modifier.',
      'Prévoir le résultat d\'un script avec un tableau de suivi.',
      'Utiliser « demander », « réponse » et des calculs emboîtés.',
      'Utiliser « si … alors … sinon », et ne pas le confondre avec deux « si ».',
      'Utiliser un compteur dans une boucle.',
      'Déclencher un script par un événement.',
      'Écrire un script, le tester, le corriger.'
    ],
    keyPoints: [
      {
        title: '1. Une variable : mettre ou ajouter',
        content: r`:::definition
Une **variable** est une case de la mémoire. Elle a un nom et contient une valeur, qui peut changer.
:::

` + VARIABLE + r`

• « **mettre** x à 2 » efface l'ancienne valeur et la remplace par $2$.
• « **ajouter** 2 à x » part de l'ancienne valeur : $5 + 2 = 7$. On peut ajouter un nombre négatif : « ajouter -1 à x ».

**Initialiser** une variable, c'est lui donner une valeur de départ avec « mettre ». Sinon, elle garde celle de l'exécution précédente.

:::question $x$ vaut $5$. Que fait « mettre [x] à (x * 3) » ?
Scratch calcule d'abord avec l'ancienne valeur, $5 \times 3 = 15$, puis range $15$ dans $x$. Le signe $*$ est celui de la multiplication.
:::`
      },
      {
        title: '2. Exécuter à la main : le tableau de suivi',
        content: r`:::idee
Pour prévoir un script, on joue le rôle de l'ordinateur : **un bloc à la fois**, de haut en bas.
:::

:::exemple

` + S('mettre [a] à 4', 'mettre [b] à (a + 3)', 'ajouter 10 à [a]', 'dire (b)') + r`

| Après le bloc | $a$ | $b$ |
|:---|:---:|:---:|
| mettre a à 4 | $4$ | |
| mettre b à a + 3 | $4$ | $7$ |
| ajouter 10 à a | $14$ | $7$ |

Le lutin dit $7$.
:::

:::question $a$ a changé. Pourquoi $b$ ne vaut-il pas $14 + 3$ ?
« mettre b à a + 3 » n'est exécuté **qu'une fois**, quand $a$ vaut $4$. Avec « ajouter 10 à a » placé avant, $b$ vaudrait $17$ : **l'ordre des blocs compte**.
:::`
      },
      {
        title: '3. Demander un nombre et calculer',
        content: r`• « demander [Un nombre ?] et attendre » pose une question et attend.
• « réponse » contient ensuite ce qui a été tapé. On le range souvent dans une variable : « mettre [n] à (réponse) ».
• « regrouper [Total : ] et (n) » colle un texte et une valeur.

:::propriete Calculs emboîtés
Le bloc **le plus à l'intérieur** est calculé en premier.
:::

:::exemple On a tapé $6$
• « ((réponse + 4) * 3) » vaut $(6 + 4) \times 3 = 30$.
• « (réponse + (4 * 3)) » vaut $6 + 12 = 18$.
:::`
      },
      {
        title: '4. Choisir : si … alors … sinon',
        content: r`:::propriete
Une **condition** est vraie ou fausse.
• **Vraie** : seuls les blocs placés après « alors » sont exécutés.
• **Fausse** : seuls ceux placés après « sinon » le sont.
:::

:::exemple Le prix d'une lettre, selon sa masse $m$ en grammes

` + S('si (m < 20) alors', '    mettre [prix] à 4', 'sinon', '    mettre [prix] à 6', 'dire (prix)') + r`

L'**organigramme** montre les deux chemins possibles :

` + ORGANIGRAMME + r`

Pour $15$ g, le lutin dit $4$. Pour $50$ g, il dit $6$.
:::

:::question Et pour $20$ g exactement ?
« 20 < 20 » est faux : le lutin dit $6$. On teste toujours la valeur limite.
:::

| On veut | On écrit |
|:---|:---|
| $n$ au moins égal à $20$ | **non** (n < 20) |
| $n$ entre $10$ et $20$, exclus | (n > 10) **et** (n < 20) |
| $n$ égal à $1$ ou à $6$ | (n = 1) **ou** (n = 6) |
| $n$ multiple de $4$ | (n modulo 4) = 0 |

« n **modulo** 4 » est le **reste** de la division euclidienne de $n$ par $4$ : « 23 modulo 4 » vaut $3$.`
      },
      {
        title: '5. Deux « si » à la suite, ce n\'est pas « si … sinon »',
        content: r`Au départ, $n$ vaut $8$. On compare :

` + S('si (n > 5) alors', '    ajouter -6 à [n]', 'sinon', '    ajouter 10 à [n]', 'dire (n)') + '\n\n' + S('si (n > 5) alors', '    ajouter -6 à [n]', 'si (n < 5) alors', '    ajouter 10 à [n]', 'dire (n)') + '\n\n' + COMPARER + r`

:::attention
Avec « sinon », il y a **une seule** question. Avec deux « si », il y en a **deux**, et la seconde utilise la **nouvelle** valeur : $8 - 6 = 2$, et « 2 < 5 » est vrai.
:::

:::methode Choisir entre trois cas
On place un second « si » **dans** le « sinon » : il n'est testé que si la première condition est fausse.

` + S('si (note < 8) alors', '    dire [À revoir]', 'sinon', '    si (note < 14) alors', '        dire [Bien]', '    sinon', '        dire [Très bien]') + r`

Pour $11$ : « 11 < 8 » est faux, puis « 11 < 14 » est vrai. Le lutin dit « Bien ».
:::`
      },
      {
        title: '6. Répéter et compter',
        content: r`:::exemple Compter les multiples de $3$ jusqu'à $7$

` + S('mettre [n] à 0', 'mettre [c] à 0', 'répéter 7 fois', '    ajouter 1 à [n]', '    si ((n modulo 3) = 0) alors', '        ajouter 1 à [c]', 'dire (c)') + r`

| Passage | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| $c$ | $0$ | $0$ | $1$ | $1$ | $1$ | $2$ | $2$ |

Le lutin dit $2$ : $c$ est un **compteur**. Sans « sinon », quand la condition est fausse, on ne fait rien.
:::

:::question Et si « mettre [c] à 0 » était dans la boucle ?
$c$ reviendrait à $0$ à chaque passage : le lutin dirait $0$. **Avant** la boucle, on initialise ; **dedans**, on compte ; **après**, on annonce.
:::

:::remarque Pour aller plus loin
En 3e, « répéter jusqu'à ce que (x > 50) » teste la condition **avant** chaque passage et s'arrête dès qu'elle est vraie. Si $x$ part de $0$ et augmente de $20$, il vaut $20$, $40$, puis $60$ : la boucle s'arrête après $3$ passages.
:::`
      },
      {
        title: '7. Déclencher un script : les événements',
        content: r`Le premier bloc d'un script dit quel **événement** le lance :
• « quand drapeau cliqué » : au lancement ;
• « quand la touche [espace] est pressée » : à **chaque** appui ;
• « quand ce lutin est cliqué » : à **chaque** clic sur lui.

:::exemple Un programme, deux scripts

` + S('quand drapeau cliqué', 'mettre [pos] à 0') + '\n\n' + S('quand la touche [d] est pressée', 'ajouter 30 à [pos]', 'si (pos > 100) alors', '    mettre [pos] à 100') + r`

Après $3$ appuis, pos vaut $90$. Au quatrième, pos passe à $120$, puis revient à $100$.
:::

:::question Pourquoi ne pas placer « mettre [pos] à 0 » dans le second script ?
pos repartirait de $0$ à chaque appui : elle vaudrait toujours $30$.
:::`
      },
      {
        title: '8. Déplacer le lutin et tracer',
        content: r`La scène est un repère, de centre $(0\,;\,0)$. « s'orienter à 90 » tourne le lutin vers la droite. « ajouter 30 à x » le déplace de $30$ pas vers la droite, « ajouter 30 à y » vers le haut. Sa gauche et sa droite changent quand il tourne : on se met à sa place. Il trace si le stylo est en position d'écriture.

:::propriete Polygone régulier à $n$ côtés
On répète $n$ fois : avancer, puis tourner de $\dfrac{360^\circ}{n}$.
:::

:::exemple Un octogone : $360 \div 8 = 45$

` + S('stylo en position d\'écriture', 'répéter 8 fois', '    avancer de 50 pas', '    tourner à gauche de 45 degrés') + '\n\n' + OCTOGONE + r`

Le lutin tourne à partir de la **ligne droite**, en pointillés. En $8$ fois, il fait un tour complet.
:::

:::question Pourquoi ne tourne-t-il pas de $135^\circ$ ?
C'est l'angle **entre deux côtés**. Le lutin, lui, dévie de $180^\circ - 135^\circ = 45^\circ$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Suivre pas à pas l\'évolution d\'une variable dans un script',
        example: r`Quelles sont les valeurs finales de $x$ et de $y$ ?

` + S('mettre [x] à 6', 'ajouter 4 à [x]', 'mettre [y] à (x * 3)', 'si (y > 25) alors', '    ajouter 2 à [x]', 'sinon', '    ajouter 5 à [y]'),
        steps: [
          r`**Remplir une ligne par bloc.**

| Après le bloc | $x$ | $y$ |
|:---|:---:|:---:|
| mettre x à 6 | $6$ | |
| ajouter 4 à x | $10$ | |
| mettre y à x * 3 | $10$ | $30$ |`,
          r`**Tester la condition.** « 30 > 25 » est vrai : on exécute « alors », on saute « sinon ».`,
          r`**Conclure.** $x = 10 + 2 = 12$ et $y = 30$.`
        ]
      },
      {
        title: 'Méthode : Suivre une boucle « répéter » avec un tableau de suivi',
        example: r`Que dit le lutin ?

` + S('mettre [n] à 2', 'mettre [S] à 0', 'répéter 4 fois', '    ajouter (n) à [S]', '    ajouter 3 à [n]', 'dire (S)'),
        steps: [
          r`**Noter le départ, puis une ligne par passage.**

| Passage | $S$ | $n$ |
|:---:|:---:|:---:|
| départ | $0$ | $2$ |
| 1 | $0 + 2 = 2$ | $5$ |
| 2 | $2 + 5 = 7$ | $8$ |
| 3 | $7 + 8 = 15$ | $11$ |
| 4 | $15 + 11 = 26$ | $14$ |`,
          r`**Conclure.** Le lutin dit $26$. Contrôle : $2 + 5 + 8 + 11 = 26$.`
        ]
      },
      {
        title: 'Méthode : Retrouver le nombre de départ',
        example: r`Le lutin dit $45$. Quel nombre a-t-on tapé ?

` + S('demander [Un nombre ?] et attendre', 'mettre [x] à (réponse + 4)', 'mettre [x] à (x * 5)', 'dire (x)'),
        steps: [
          r`**Remonter du dernier bloc au premier.** Le contraire de « multiplier par $5$ » est « diviser par $5$ » : $45 \div 5 = 9$. Puis $9 - 4 = 5$.`,
          r`**Vérifier dans le bon sens.** $5 + 4 = 9$ et $9 \times 5 = 45$. On a tapé $5$.`
        ]
      },
      {
        title: 'Méthode : Écrire ou remettre en ordre un script à partir d\'une consigne',
        example: r`Au lancement, une batterie vaut $100$. Chaque clic sur le lutin lui enlève $20$. Quand elle est strictement inférieure à $20$, le lutin dit « Recharge ! ».`,
        steps: [
          r`**Repérer les événements.** Le lancement et le clic : il faut deux scripts.`,
          r`**Initialiser au lancement.**

` + S('quand drapeau cliqué', 'mettre [batterie] à 100'),
          r`**Écrire le traitement, puis le test.**

` + S('quand ce lutin est cliqué', 'ajouter -20 à [batterie]', 'si (batterie < 20) alors', '    dire [Recharge !]'),
          r`**Tester à la limite.** Après $4$ clics, batterie vaut $20$ : « 20 < 20 » est faux, le lutin ne dit rien. Au cinquième, elle vaut $0$ : il dit « Recharge ! ».`,
          r`**Corriger si besoin.** Si un essai échoue, on suit le script bloc par bloc jusqu'à la première valeur fausse.`
        ]
      }
    ],
    traps: [
      r`Confondre « mettre x à 1 », qui remplace, et « ajouter 1 à x », qui augmente.`,
      r`Lire deux « si » à la suite comme « si … sinon » : le second est testé aussi, avec la nouvelle valeur.`,
      r`Croire que « n > 20 » est vrai pour $20$ : un nombre n'est pas plus grand que lui-même.`,
      r`Initialiser dans la boucle, ou sous un clic : la variable repart de $0$ à chaque fois.`,
      r`Tourner de l'angle entre deux côtés du polygone, au lieu de $360^\circ \div n$.`
    ],
    recap: [
      r`« mettre » **remplace** la valeur ; « ajouter » la **modifie**.`,
      r`**Tableau de suivi** : une ligne par bloc, ou par passage dans la boucle.`,
      r`« si … alors … sinon » : un seul des deux chemins est suivi.`,
      r`Deux « si » à la suite : deux tests, l'un après l'autre.`,
      r`Bloc le plus à l'intérieur : calculé en premier.`,
      r`Ordre d'un script : événement, valeurs de départ, traitement, résultat.`,
      r`Polygone régulier à $n$ côtés : tourner de $360^\circ \div n$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
