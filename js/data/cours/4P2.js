/**
 * Cours 4P2 : dépendance entre deux grandeurs et programmes de calcul. Format : README, « Cours ». Contenu original.
 * Fil du chapitre : un téléphone en charge, y = 2x + 20. Le vocabulaire de 3e (f(x), image, antécédent) reste dans la partie 8.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, fleche, L, T, repere } = window.MathsGenerators.atelierFigures;

  // Machine « × 2 » puis « + 20 » : à l'aller en haut, au retour en bas
  const boite = (x, y, s, c) => rect(x, y, 50, 34, { fond: c, f: 0.14 }) + T(x + 25, y + 22, s, { t: 15, g: 700 });
  const rang = (y, textes, ops, c, sens) => [10, 136, 268].map((x, i) => T(x, y + 22, textes[i], { t: 15, c, g: 700 })).join('') + boite(46, y, ops[0], c) + boite(176, y, ops[1], c)
    + [[22, 44], [98, 120], [152, 174], [228, 250]].map(([a, b]) => fleche([sens > 0 ? a : b, y + 17], [sens > 0 ? b : a, y + 17], { w: 1.8, c })).join('');
  const bouts = T(10, -8, 'entrée', { t: 12, c: C.gris }) + T(268, -8, 'sortie', { t: 12, c: C.gris });
  const MACHINE = fig('Machine à deux étapes : multiplier par 2, puis ajouter 20. Première ligne : 10 entre, devient 20, puis 40. Deuxième ligne : x entre, devient 2x, puis 2x + 20.',
    bouts + rang(4, ['10', '20', '40'], ['× 2', '+ 20'], C.bleu, 1) + rang(56, ['x', '2x', ''], ['× 2', '+ 20'], C.bleu, 1) + T(255, 78, '2x + 20', { a: 'start', t: 14, c: C.bleu, g: 700 }));
  const RETOUR = fig('La même machine dans les deux sens. À l\'aller, de gauche à droite : 25 est multiplié par 2, ce qui donne 50, puis on ajoute 20 et on obtient 70. Au retour, de droite à gauche : de 70, on soustrait 20, ce qui donne 50, puis on divise par 2 et on retrouve 25.',
    T(136, -8, 'aller', { t: 13, c: C.gris }) + rang(4, ['25', '50', '70'], ['× 2', '+ 20'], C.bleu, 1) + rang(56, ['25', '50', '70'], ['÷ 2', '− 20'], C.orange, -1) + T(136, 108, 'retour', { t: 13, c: C.gris }));

  const axes = (P, x0, x1, y0, y1, nx, ny) => T(P.X(x0) + 9, P.Y(y1) - 4, ny, { a: 'start', t: 12, c: C.gris }) + T(P.X(x1) + 8, P.Y(y0) + 33, nx, { a: 'end', t: 12, c: C.gris });
  const CHARGE = repere({ x: [0, 33], y: [0, 90], pasX: 10, pasY: 20, courbes: [{ f: (x) => 2 * x + 20, de: 0, a: 30, c: C.bleu }], points: [[0, 20, '', C.orange], [10, 40, '', C.orange], [20, 60, '', C.orange], [30, 80, '', C.orange]],
    dit: 'Repère : la durée en minutes sur l\'axe horizontal, la charge en pourcentage sur l\'axe vertical. Les points (0 ; 20), (10 ; 40), (20 ; 60) et (30 ; 80) sont alignés, un segment les relie. Des pointillés relient le point (10 ; 40) à 10 sur l\'axe horizontal et à 40 sur l\'axe vertical.',
    plus: (P) => axes(P, 0, 33, 0, 90, 'durée x (min)', 'charge y (%)') + L(P.X(10), P.Y(0), P.X(10), P.Y(40), { w: 1.6, d: '5 4', c: C.orange }) + L(P.X(10), P.Y(40), P.X(0), P.Y(40), { w: 1.6, d: '5 4', c: C.orange }) + T(P.X(10) + 12, P.Y(40) + 17, '(10 ; 40)', { a: 'start', c: C.orange, h: 1 }) });

  // Marée : hauteur d'eau 5 - 4 cos(pi x / 6), qui passe par (0 ; 1), (2 ; 3), (4 ; 7), (6 ; 9), (10 ; 3), (12 ; 1)
  const eau = (x) => 5 - 4 * Math.cos(Math.PI * x / 6);
  const MAREE = repere({ x: [0, 12.6], y: [0, 10], pasX: 2, pasY: 1, courbes: [{ f: eau, de: 0, a: 12, c: C.encre }], points: [[4, 7, '', C.bleu], [2, 3, '', C.orange], [10, 3, '', C.orange]],
    dit: 'Courbe de la hauteur d\'eau en mètres selon l\'heure, de 0 h à 12 h. Elle monte de 1 m à 0 h jusqu\'à 9 m à 6 h, puis redescend jusqu\'à 1 m à 12 h. Trait plein : une flèche monte de 4, sur l\'axe horizontal, jusqu\'à la courbe, puis une autre va jusqu\'à 7 sur l\'axe vertical. Pointillés : une ligne part de 3, sur l\'axe vertical, et rencontre la courbe en deux points ; on descend de ces points jusqu\'à 2 et 10 sur l\'axe horizontal.',
    plus: (P) => axes(P, 0, 12.6, 0, 10, 'heure x (h)', 'hauteur y (m)') + fleche([P.X(4), P.Y(0)], [P.X(4), P.Y(7) + 4], { c: C.bleu, w: 2.2 }) + fleche([P.X(4), P.Y(7)], [P.X(0), P.Y(7)], { c: C.bleu, w: 2.2 })
      + L(P.X(0), P.Y(3), P.X(10), P.Y(3), { c: C.orange, w: 2.2, d: '6 4' }) + [2, 10].map((x) => L(P.X(x), P.Y(3), P.X(x), P.Y(0) - 9, { c: C.orange, w: 2.2, d: '6 4' }) + fleche([P.X(x), P.Y(0) - 10], [P.X(x), P.Y(0)], { c: C.orange, w: 2.2 })).join('') });

  // Trajet avec un arrêt : (0 ; 0), (20 ; 6), (40 ; 6), (60 ; 12)
  const TRAJET = repere({ x: [0, 64], y: [0, 13], pasX: 10, pasY: 3, courbes: [{ f: (x) => (x < 20 ? 0.3 * x : x < 40 ? 6 : 6 + 0.3 * (x - 40)), de: 0, a: 60, c: C.bleu }],
    dit: 'Distance parcourue en kilomètres selon la durée en minutes. La ligne monte de (0 ; 0) à (20 ; 6), reste horizontale jusqu\'à (40 ; 6), puis monte jusqu\'à (60 ; 12).',
    plus: (P) => axes(P, 0, 64, 0, 13, 'durée (min)', 'distance (km)') });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['4P2'] || {};
  window.MATHS_COURSES['4P2'] = {
    title: '4P2 : Notion de fonction et programmes de calcul',
    domain: 'Organisation et Gestion de Données',
    intro: r`On branche une demi-heure un téléphone chargé à $20\,\%$. Chaque minute, l'écran affiche $2$ de plus : $22\,\%$, $24\,\%$… Où en est-il après $10$ minutes ? Quand atteint-il $70\,\%$ ?

**La question du chapitre :** quand un nombre dépend d'un autre, comment passer de l'un à l'autre, dans les deux sens ?`,
    prerequis: [
      { id: '5P2', pour: 'reconnaître deux grandeurs qui dépendent l\'une de l\'autre' },
      { id: '4N5', pour: 'développer, réduire, résoudre une équation' },
      { id: '4N1', pour: 'calculer avec des nombres négatifs' },
      { id: '5G1', pour: 'lire et placer un point dans un repère' }
    ],
    objectives: [
      'Distinguer la valeur de départ et la valeur obtenue.',
      'Traduire un programme de calcul par une formule.',
      'Calculer une valeur obtenue et remplir un tableau de valeurs.',
      'Retrouver une valeur de départ.',
      'Construire et lire un graphique, dans les deux sens.',
      'Prouver que deux programmes sont équivalents.'
    ],
    keyPoints: [
      {
        title: '1. Une grandeur qui dépend d\'une autre',
        content: r`:::idee
Un nombre entre dans une machine. Elle calcule, et **un seul** nombre en sort.
:::

` + MACHINE + r`

C'est le téléphone : $10$ minutes entrent, $40\,\%$ sortent.

:::definition
Une grandeur $y$ **dépend** d'une grandeur $x$ si chaque valeur de $x$ donne **une seule** valeur de $y$. On dit que $y$ est donné **en fonction de** $x$.
• La **valeur de départ** $x$ est celle que l'on choisit (l'entrée).
• La **valeur obtenue** $y$ est le résultat (la sortie).
:::

On la donne par un programme, une formule, un tableau ou un graphique.

:::contre-exemple
Connaître l'âge d'un élève ne donne pas sa taille : deux élèves du même âge peuvent avoir des tailles différentes.
:::

:::question Deux valeurs de départ peuvent-elles donner le même résultat ?
Oui. Avec $y = x^2$, les nombres $5$ et $-5$ donnent tous les deux $25$. Ce qui est interdit, c'est **une** entrée avec **deux** sorties.
:::`
      },
      {
        title: '2. Traduire un programme de calcul par une formule',
        content: r`:::methode
On appelle $x$ le nombre choisi, puis on écrit chaque étape.

| Étape | Résultat |
|---|---|
| Choisir un nombre | $x$ |
| Ajouter $4$ | $x + 4$ |
| Multiplier le résultat par $3$ | $3(x + 4)$ |
| Soustraire $5$ | $3(x + 4) - 5$ |

On développe et on réduit : $3x + 12 - 5 = 3x + 7$. La formule est $y = 3x + 7$.
:::

:::attention Les parenthèses
On multiplie **tout** le résultat précédent : $3(x + 4)$, et non $3x + 4$.
:::

« Multiplier par **le nombre de départ** » se traduit par $\times\, x$. Dans Scratch, « réponse » joue le rôle de $x$.

:::exemple Un motif qui grandit
Le motif $1$ a $6$ traits, et chaque motif en a $5$ de plus que le précédent. Le motif $n$ en a $6 + 5(n - 1) = 5n + 1$.
:::

:::question « Ajouter $4$ puis multiplier par $3$ », est-ce pareil que « multiplier par $3$ puis ajouter $4$ » ?
Non. Si on choisit $1$, le premier donne $5 \times 3 = 15$, le second donne $3 + 4 = 7$. L'ordre compte.
:::`
      },
      {
        title: '3. Calculer une valeur obtenue',
        content: r`On connaît $x$ : on le remplace par sa valeur dans la formule. $3x$ veut dire $3 \times x$.

:::exemple
Pour $y = x^2 + 3x$ et $x = -2$, on met $-2$ entre parenthèses :
$$\begin{aligned} y &= (-2)^2 + 3 \times (-2) \\ &= 4 - 6 = -2 \end{aligned}$$
:::

Un **tableau de valeurs** regroupe plusieurs calculs. Pour le téléphone :

| $x$ (min) | $0$ | $10$ | $20$ | $30$ |
|---|---|---|---|---|
| $y = 2x + 20$ | $20$ | $40$ | $60$ | $80$ |

:::question La formule $y = 20x + 20$ donne aussi $20$ pour $x = 0$. Convient-elle ?
Non : pour $x = 10$, elle donne $220$. Une formule doit convenir à **toutes** les colonnes.
:::`
      },
      {
        title: '4. Retrouver une valeur de départ',
        content: r`On connaît $y$, on cherche $x$. On **remonte** la machine : opérations inverses, dans l'ordre inverse.

` + RETOUR + r`

Le téléphone atteint $70\,\%$ au bout de $25$ minutes.

:::exemple Avec une équation
On cherche $x$ tel que $2x + 20 = 70$. Alors $2x = 50$, donc $x = 25$.
:::

:::question « Trouver $x$ pour que $y = 30$ » : faut-il calculer $2 \times 30 + 20$ ?
Non : $30$ est une valeur **obtenue**. On résout $2x + 20 = 30$, donc $x = 5$.
:::`
      },
      {
        title: '5. Construire un graphique',
        content: r`:::definition
Le **graphique** d'une formule est formé de tous les points $(x ; y)$ :
• abscisse $x$, sur l'axe **horizontal** : la valeur de départ ;
• ordonnée $y$, sur l'axe **vertical** : la valeur obtenue.
:::

Chaque colonne du tableau donne un point :

` + CHARGE + r`

:::propriete Admise
Le graphique d'une formule $y = ax + b$ est une **droite**. Elle passe par l'origine seulement si $b = 0$ : $y$ est alors proportionnel à $x$.
:::

Ici, la droite ne passe pas par l'origine : la charge n'est pas proportionnelle à la durée.

Les autres formules donnent souvent une courbe. Pour $y = x^2$, on place beaucoup de points et on les relie sans règle.`
      },
      {
        title: '6. Lire un graphique dans les deux sens',
        content: r`Voici la hauteur d'eau dans un port, en fonction de l'heure.

` + MAREE + r`

:::exemple De l'heure à la hauteur (trait plein)
À $4$ h, on part de l'axe **horizontal**, on rejoint la courbe, puis l'axe vertical : $7$ m. Il y a **une seule** réponse.
:::

:::exemple De la hauteur à l'heure (pointillés)
Quand y a-t-il $3$ m d'eau ? On part de l'axe **vertical**. L'horizontale coupe la courbe **deux fois** : à $2$ h et à $10$ h.
:::

L'eau monte quand la courbe monte, et baisse quand elle descend. Un morceau horizontal, appelé **palier**, montre une grandeur qui ne change pas.

:::question À quelle heure y a-t-il $10$ m d'eau ?
Jamais : cette horizontale ne rencontre pas la courbe.
:::`
      },
      {
        title: '7. Des programmes équivalents',
        content: r`:::definition
• Deux programmes sont **équivalents** s'ils donnent le même résultat pour **n'importe quel** nombre de départ.
• Une **conjecture** est une phrase que l'on croit vraie, mais que l'on n'a pas encore prouvée.
:::

:::propriete Prouver ou réfuter
• Des essais ne prouvent rien « pour tout nombre » : on le prouve par le calcul littéral.
• Un seul essai qui échoue, un **contre-exemple**, prouve que c'est faux.
:::

:::exemple
En développant $2(x + 5)$, on trouve $2x + 10$ : ces programmes sont équivalents.
:::

:::question $x^2$ et $2x$ donnent tous deux $4$ pour $x = 2$. Est-ce équivalent ?
Non. Pour $x = 3$, on trouve $9$ et $6$ : c'est un contre-exemple.
:::`
      },
      {
        title: '8. Et en 3e : la notation f(x)',
        content: r`:::remarque Pour aller plus loin
En 3e, la machine s'appelle une **fonction** $f$. Sa sortie se note $f(x)$ : on lit « $f$ de $x$ ». On écrit $f : x \longmapsto f(x)$.
• La valeur obtenue $f(x)$ s'appelle **l'image** de $x$. Elle est unique.
• La valeur de départ $x$ s'appelle **un antécédent** de $f(x)$. Un nombre peut en avoir plusieurs, ou aucun.
:::

:::exemple
Si $f(x) = x^2$, alors $f(6) = 36$ et $f(-6) = 36$. L'image de $6$ est $36$. Les antécédents de $36$ sont $6$ et $-6$.
:::

:::question $f(6)$, est-ce $f \times 6$ ?
Non : $f$ n'est pas un nombre, c'est le nom de la machine. $f(6)$ est ce qui sort quand $6$ entre.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une valeur obtenue et retrouver une valeur de départ',
        example: r`Avec $y = 4x - 6$, calculer $y$ pour $x = -2$, puis trouver $x$ pour que $y = 10$.`,
        steps: [
          r`**Repérer ce qui est donné.** D'abord $x$ : on calcule. Ensuite $y$ : on résout une équation.`,
          r`**Remplacer $x$ par $-2$.** $y = 4 \times (-2) - 6 = -8 - 6 = -14$.`,
          r`**Résoudre $4x - 6 = 10$.** $4x = 16$, donc $x = 4$.`,
          r`**Contrôler.** $4 \times 4 - 6 = 10$.`
        ]
      },
      {
        title: 'Méthode : Lire un tableau de valeurs et trouver sa formule',
        example: r`Quelle formule donne ce tableau : $y = x + 3$ ou $y = 2x + 1$ ?

| $x$ | $2$ | $5$ |
|---|---|---|
| $y$ | $5$ | $11$ |`,
        steps: [
          r`**Lire une colonne.** La valeur de départ $5$ donne $11$.`,
          r`**Tester une colonne.** Pour $x = 2$, les deux formules donnent $5$ : on ne peut pas choisir.`,
          r`**Tester une autre colonne.** Pour $x = 5$, la première donne $5 + 3 = 8$, la seconde $2 \times 5 + 1 = 11$.`,
          r`**Conclure.** La formule est $y = 2x + 1$.`
        ]
      },
      {
        title: 'Méthode : Lire un graphique dans les deux sens',
        example: r`Voici la distance parcourue par une cycliste. Où en est-elle à $10$ min ? Quand a-t-elle fait $9$ km ? Combien dure son arrêt ?

` + TRAJET,
        steps: [
          r`**Partir de l'axe horizontal.** De $10$ min, on rejoint la courbe, puis on lit à gauche : $3$ km.`,
          r`**Partir de l'axe vertical.** De $9$ km, on rejoint la courbe, puis on lit en dessous : $50$ min.`,
          r`**Repérer les paliers.** La distance ne change pas de $20$ à $40$ min : l'arrêt dure $40 - 20 = 20$ min.`,
          r`**Contrôler l'unité.** Durée en minutes, distance en kilomètres.`
        ]
      },
      {
        title: 'Méthode : Construire un graphique et tester un point',
        example: r`Construire le graphique de $y = 2x - 1$. Le point $(5 ; 8)$ en fait-il partie ?`,
        steps: [
          r`**Remplir un tableau.** $x = -1$ donne $-3$ ; $x = 0$ donne $-1$ ; $x = 2$ donne $3$.`,
          r`**Placer les points.** $(-1 ; -3)$, $(0 ; -1)$ et $(2 ; 3)$ : $x$ à l'horizontale, $y$ à la verticale.`,
          r`**Tracer.** Les points sont alignés : on trace la droite.`,
          r`**Tester $(5 ; 8)$.** Pour $x = 5$, $y = 2 \times 5 - 1 = 9$, et non $8$. Ce point n'en fait pas partie.`
        ]
      },
      {
        title: 'Méthode : Trouver la formule d\'une situation',
        example: r`Un club propose une carte à $24$ €, puis $5$ € la partie. Sans carte, une partie coûte $8$ €. Quand la carte est-elle avantageuse ?`,
        steps: [
          r`**Choisir la lettre.** On joue $n$ parties.`,
          r`**Séparer ce qui est fixe et ce qui se répète.** Avec la carte : $24 + 5n$. Sans : $8n$.`,
          r`**Écrire une équation.** $24 + 5n = 8n$, donc $24 = 3n$ et $n = 8$. Pour $8$ parties, les prix sont égaux.`,
          r`**Interpréter.** Pour $9$ parties : $69$ € avec, $72$ € sans. La carte est avantageuse à partir de $9$ parties.`
        ]
      },
      {
        title: 'Méthode : Prouver que deux programmes sont équivalents',
        example: r`A : ajouter $2$, puis multiplier par $6$. B : multiplier par $3$, ajouter $6$, puis multiplier par $2$. Sont-ils équivalents ?`,
        steps: [
          r`**Traduire.** A donne $6(x + 2)$ et B donne $2(3x + 6)$.`,
          r`**Développer.** $6(x + 2) = 6x + 12$ et $2(3x + 6) = 6x + 12$.`,
          r`**Conclure.** Même expression pour tout $x$ : ils sont équivalents.`
        ]
      },
      {
        title: 'Méthode : Prouver une conjecture sur un programme de calcul',
        example: r`Choisir un nombre. Soustraire $2$. Multiplier par le nombre de départ. Ajouter le double du nombre de départ. Que remarque-t-on ?`,
        steps: [
          r`**Essayer.** $5$ donne $3$, puis $15$, puis $25$. $4$ donne $2$, puis $8$, puis $16$.`,
          r`**Conjecturer.** On semble obtenir le carré du nombre.`,
          r`**Traduire.** $(x - 2) \times x + 2x$.`,
          r`**Développer et conclure.** $x^2 - 2x + 2x = x^2$ : c'est prouvé pour tout nombre.`
        ]
      },
      {
        title: 'Méthode : Calculer une image, chercher un antécédent (vers la 3e)',
        example: r`Soit $f(x) = 4x + 3$. Calculer l'image de $-1$, puis un antécédent de $23$.`,
        steps: [
          r`**Image : remplacer $x$.** $f(-1) = 4 \times (-1) + 3 = -1$.`,
          r`**Antécédent : résoudre.** $4x + 3 = 23$, donc $4x = 20$ et $x = 5$.`,
          r`**Contrôler.** $f(5) = 4 \times 5 + 3 = 23$.`
        ]
      }
    ],
    traps: [
      r`Échanger départ et arrivée. « Calculer $y$ pour $x = 5$ » : on remplace. « Trouver $x$ pour que $y = 5$ » : on résout une équation.`,
      r`Oublier le signe $\times$ : pour $x = 4$, $3x$ vaut $3 \times 4 = 12$, et non $34$.`,
      r`Croire qu'une courbe est un dessin du trajet : une courbe horizontale ne veut pas dire « route plate ».`
    ],
    recap: [
      r`À chaque valeur de départ correspond **une seule** valeur obtenue.`,
      r`On connaît $x$ : on le **remplace** dans la formule.`,
      r`On connaît $y$ : on **remonte** le programme, ou on résout une équation.`,
      r`Axe horizontal : valeurs de départ. Axe vertical : valeurs obtenues.`,
      r`$y = ax + b$ donne une droite.`,
      r`« Pour tout nombre » se prouve par le calcul littéral. Un contre-exemple suffit pour réfuter.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
