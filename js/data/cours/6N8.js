/**
 * Cours 6N8 : nombres inconnus, programmes de calcul, schémas en barres et motifs. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, polygone, fleche } = window.MathsGenerators.atelierFigures;
  const range = (n) => [...Array(n).keys()];

  /** Plateau de largeur 120 centré en x : objets posés côte à côte, [texte, couleur, largeur] */
  const plateau = (x, objets) => {
    const l = objets.reduce((s, o) => s + o[2] + 4, -4); let g = x - l / 2, s = L(x - 62, 40, x + 62, 40, { w: 3 }) + L(x, 40, x, 66);
    for (const [t, c, w] of objets) { s += rect(g, 6, w, 33, { fond: c, f: 0.22, c, w: 1.8 }) + T(g + w / 2, 28, t, { c }); g += w + 4; }
    return s;
  };
  const balance = (dit, gauche, droite) => fig(dit, plateau(66, gauche) + plateau(230, droite) + L(66, 66, 230, 66, { w: 3 }) + polygone([[148, 66], [132, 96], [164, 96]], { fond: C.gris, c: C.gris }));

  const EQUILIBRE = balance('Balance en équilibre. Sur le plateau de gauche : 8 kg et 4 kg. Sur le plateau de droite : une boîte de masse inconnue, marquée d\'un point d\'interrogation, et 5 kg.',
    [['8 kg', C.gris, 48], ['4 kg', C.gris, 40]], [['?', C.bleu, 40], ['5 kg', C.gris, 42]]);

  const caseN = (x, t, c) => rect(x, 34, 50, 34, { fond: c, f: 0.18, c }) + T(x + 25, 57, t, { t: 16, c });
  const ALLER = fig('Trois cases : 7, puis 35, puis 31. Au-dessus, les flèches vont vers la droite : multiplier par 5, puis soustraire 4. En dessous, les flèches vont vers la gauche : ajouter 4, puis diviser par 5.',
    caseN(0, '7', C.bleu) + caseN(125, '35', C.gris) + caseN(250, '31', C.orange)
    + [[0, '× 5', '÷ 5'], [125, '− 4', '+ 4']].map(([x, a, b]) => fleche([x + 55, 42], [x + 120, 42], { c: C.orange }) + T(x + 87, 28, a, { c: C.orange }) + fleche([x + 120, 60], [x + 55, 60], { c: C.bleu }) + T(x + 87, 84, b, { c: C.bleu })).join('')
    + T(25, 90, 'départ', { t: 13, c: C.gris }) + T(275, 90, 'résultat', { t: 13, c: C.gris }));

  const part = (x, y, l, t, c) => rect(x, y, l, 30, { fond: c, f: 0.22, c, w: 1.8 }) + T(x + l / 2, y + 20, t, { c });
  const accolade = (x, y1, y2, t) => L(x, y1, x, y2, { c: C.gris }) + L(x - 6, y1, x, y1, { c: C.gris }) + L(x - 6, y2, x, y2, { c: C.gris }) + T(x + 8, (y1 + y2) / 2 + 5, t, { a: 'start' });
  const FOIS = fig('Schéma en barres. Nino a une part, marquée d\'un point d\'interrogation. Rosa a trois parts de la même longueur. Les deux barres ensemble valent 36.',
    T(38, 20, 'Nino', { a: 'end' }) + part(48, 0, 54, '?', C.bleu) + T(38, 62, 'Rosa', { a: 'end' }) + range(3).map((i) => part(48 + 54 * i, 42, 54, '?', C.bleu)).join('') + accolade(226, 0, 72, '36 en tout'));
  const PLUS = fig('Schéma en barres. La petite planche est une barre marquée d\'un point d\'interrogation. La grande planche est la même barre, prolongée par un morceau de 14 cm. Les deux ensemble valent 90 cm.',
    T(48, 20, 'petite', { a: 'end' }) + part(58, 0, 100, '?', C.bleu) + T(48, 62, 'grande', { a: 'end' }) + part(58, 42, 100, '?', C.bleu) + part(158, 42, 52, '14', C.orange) + accolade(224, 0, 72, '90 cm'));

  /** Motif en forme de H : 3 carreaux au milieu et 4 bras de n carreaux */
  const H = (x, bas, n) => { const u = 14, y = bas - n * u - u, k = (i, j, c) => rect(x + i * u, y + j * u, u, u, { fond: c, f: 0.35, w: 1.2 }); return range(3).map((i) => k(i, 0, C.orange)).join('') + range(n).map((i) => [[0, i + 1], [0, -i - 1], [2, i + 1], [2, -i - 1]].map(([a, b]) => k(a, b, C.bleu)).join('')).join(''); };
  const MOTIF = fig('Trois étapes d\'un motif en forme de H. Au milieu, toujours 3 carreaux en ligne. Quatre bras, deux vers le haut et deux vers le bas, comptent chacun 1 carreau à l\'étape 1, 2 à l\'étape 2 et 3 à l\'étape 3. En tout : 7, 11 et 15 carreaux.',
    [1, 2, 3].map((n) => H(100 * (n - 1), 98 - (3 - n) * 14, n) + T(100 * (n - 1) + 21, 122, `étape ${n}`, { t: 13 }) + T(100 * (n - 1) + 21, 140, [7, 11, 15][n - 1], { c: C.bleu })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['6N8'] || {};
  window.MATHS_COURSES['6N8'] = {
    title: '6N8 : Pensée algébrique : nombres inconnus, égalités à trou et motifs',
    domain: 'Nombres et Calculs',
    intro: r`« Pense à un nombre. Multiplie-le par $5$, puis enlève $4$. Tu trouves $31$ ? Tu avais pensé à $7$ ! » Ce n'est pas de la magie.

**La question du chapitre :** comment retrouver un nombre que l'on ne connaît pas ?`,
    prerequis: [
      { id: '6N3', pour: 'additionner, soustraire, trouver un nombre manquant' },
      { id: '6N4', pour: 'multiplier des nombres décimaux' },
      { id: '6N5', pour: 'diviser, trouver le reste d\'une division' }
    ],
    objectives: [
      'Comprendre le signe = : les deux côtés ont la même valeur.',
      'Trouver le nombre caché dans une égalité à trou.',
      'Suivre un programme de calcul, puis le remonter.',
      'Résoudre un problème avec un schéma en barres.',
      'Prévoir une étape lointaine d\'un motif, ou retrouver son numéro.',
      'Trouver la règle d\'une suite de nombres.'
    ],
    keyPoints: [
      {
        title: '1. Que veut dire le signe = ?',
        content: r`:::definition Égalité
Le signe $=$ veut dire : « a la **même valeur** que ». Une égalité ressemble à une balance en équilibre.
:::

` + EQUILIBRE + r`

Cette balance se traduit par $8 + 4 = \square + 5$. La case $\square$ cache un nombre : c'est une **égalité à trou**. Une lettre peut remplacer la case.

:::exemple
À gauche : $8 + 4 = 12$. Le côté droit doit aussi valoir $12$. Donc $\square = 12 - 5 = 7$.
On vérifie : $8 + 4 = 12$ et $7 + 5 = 12$.
:::

:::question Pourquoi ne pas écrire $12$ dans la case ?
Le signe $=$ ne veut pas dire « ça donne ». Avec $12$, le côté droit vaudrait $12 + 5 = 17$ : la balance pencherait.
:::

:::remarque Une fois, ou toujours ?
• $\square + 3 = 10$ n'est vraie que pour $7$.
• $\square + \square = 2 \times \square$ est vraie pour **tous** les nombres. La même case cache toujours le même nombre.
:::`
      },
      {
        title: '2. Trouver le nombre caché',
        content: r`:::propriete Défaire une opération
• L'addition et la soustraction se défont l'une l'autre.
• La multiplication et la division aussi.
On les appelle des opérations **inverses**, ou **contraires**.
:::

| Égalité | On calcule |
|:-:|:-:|
| $\square + 16 = 50$ | $50 - 16 = 34$ |
| $\square - 16 = 50$ | $50 + 16 = 66$ |
| $\square \times 4 = 60$ | $60 \div 4 = 15$ |
| $\square \div 4 = 60$ | $60 \times 4 = 240$ |

Les nombres d'une addition sont ses **termes**. Ceux d'une multiplication sont ses **facteurs**.

:::attention La case après le signe −
Dans $50 - \square = 16$, on ne fait **pas** une addition. On a enlevé un morceau de $50$, il reste $16$. Le morceau vaut $50 - 16 = 34$.
:::

:::exemple Deux opérations
Dans $3 \times \square + 2 = 14$, on enlève d'abord $2$ de chaque côté. L'équilibre est gardé : $3 \times \square = 12$. On partage ensuite en $3$ : $\square = 4$.
:::

:::exemple Des cases des deux côtés
Dans $3 \times \square = \square + 8$, on enlève une case de chaque côté : $2 \times \square = 8$. Donc $\square = 4$.
:::`
      },
      {
        title: '3. Suivre et remonter un programme de calcul',
        content: r`:::definition
Un **programme de calcul** est une liste d'instructions. Chacune s'applique au résultat de la **précédente**.
:::

:::exemple
« Choisir un nombre. Le multiplier par $5$. Soustraire $4$. » Avec $7$ : $7 \times 5 = 35$, puis $35 - 4 = 31$.
:::

` + ALLER + r`

Pour revenir au départ, on suit les flèches du bas. On défait d'abord la **dernière** instruction : $31 + 4 = 35$, puis $35 \div 5 = 7$.

:::question Pourquoi commencer par la fin ?
Le matin, on met ses chaussettes, puis ses chaussures. Le soir, on enlève d'abord les chaussures.
:::`
      },
      {
        title: '4. Dessiner un schéma en barres',
        content: r`:::idee
On dessine une barre pour chaque quantité. Des barres de **même longueur** cachent le même nombre.
:::

:::exemple « Trois fois plus »
Nino et Rosa ont $36$ coquillages en tout. Rosa en a trois fois plus que Nino.
:::

` + FOIS + r`

Il y a $1 + 3 = 4$ parts égales. Une part vaut $36 \div 4 = 9$. Nino a $9$ coquillages, et Rosa $3 \times 9 = 27$.

Si on connaît seulement l'**écart**, on compte les parts en plus. Ici, Rosa a $2$ parts de plus que Nino : $18$ coquillages pour $2$ parts, donc $9$ pour une part.

:::exemple « De plus »
Deux planches mesurent $90$ cm en tout. La grande mesure $14$ cm de plus que la petite.
:::

` + PLUS + r`

On enlève les $14$ cm : $90 - 14 = 76$. Il reste **deux** barres égales : $76 \div 2 = 38$. La petite mesure $38$ cm, et la grande $38 + 14 = 52$ cm.

:::question « $3$ de plus » et « $3$ fois plus », est-ce pareil ?
Non. À partir de $10$, « $3$ de plus » donne $13$. « $3$ fois plus » donne $30$.
:::`
      },
      {
        title: '5. Prévoir un motif qui grandit',
        content: r`Dans un **motif évolutif**, on passe d'une étape à la suivante avec toujours la même règle.

` + MOTIF + r`

Le milieu ne change pas. Chaque bras gagne un carreau : on ajoute $4$ carreaux par étape.

:::exemple L'étape 10, de deux façons
• **On compte les ajouts.** De l'étape $1$ à l'étape $10$, il y a $9$ ajouts : $7 + 9 \times 4 = 43$.
• **On regarde la forme.** Il y a $3$ carreaux au milieu et $4$ bras de $10$ carreaux : $3 + 4 \times 10 = 43$. Cette façon sert aussi quand l'ajout change.
:::

:::remarque Et pour n'importe quelle étape ?
Une lettre peut aussi remplacer un numéro. De l'étape $1$ à l'étape $n$, il y a $n - 1$ ajouts.
:::

:::question L'étape $10$ a-t-elle deux fois plus de carreaux que l'étape $5$ ?
Non. L'étape $5$ en a $3 + 4 \times 5 = 23$, et $2 \times 23 = 46$, pas $43$. Doubler compte deux fois le milieu.
:::`
      },
      {
        title: '6. Trouver la règle d\'une suite',
        content: r`On compare chaque nombre au suivant. Deux nombres placés côte à côte sont **consécutifs**.

| Suite | Règle |
|:-:|:-:|
| $5$ ; $8$ ; $11$ ; $14$ | ajouter $3$ |
| $10$ ; $40$ ; $160$ ; $640$ | multiplier par $4$ |
| $20$ ; $26$ ; $23$ ; $29$ ; $26$ | ajouter $6$, puis soustraire $3$ |

Au **tableur**, on écrit $5$ dans A1 et la formule =A1+3 dans A2. On la recopie vers le bas : chaque cellule ajoute $3$ à celle du dessus. A10 contient $5 + 9 \times 3 = 32$.

:::exemple Une frise qui se répète
La frise « rond, carré, triangle » recommence tous les $3$ dessins. Comme $20 = 6 \times 3 + 2$, le $20$e dessin est le $2$e d'un groupe : un carré.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Compléter une égalité à trou',
        example: r`Trouver le nombre caché dans $6 \times \square + 7 = 40 + 15$.`,
        steps: [
          r`**Calculer le côté connu.** $40 + 15 = 55$. Donc $6 \times \square + 7 = 55$.`,
          r`**Défaire l'addition.** $6 \times \square = 55 - 7 = 48$.`,
          r`**Défaire la multiplication.** $\square = 48 \div 6 = 8$.`,
          r`**Vérifier les deux côtés.** $6 \times 8 + 7 = 55$ et $40 + 15 = 55$.`
        ]
      },
      {
        title: 'Méthode : Retrouver le nombre de départ d\'un programme de calcul',
        example: r`« Choisir un nombre. Ajouter $6$. Multiplier par $3$. » On obtient $51$. Quel était le nombre de départ ?`,
        steps: [
          r`**Défaire la dernière instruction.** $51 \div 3 = 17$.`,
          r`**Défaire celle d'avant.** $17 - 6 = 11$.`,
          r`**Vérifier dans le bon sens.** $11 + 6 = 17$, puis $17 \times 3 = 51$. Le nombre de départ est $11$.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème avec des barres',
        example: r`Un film et un documentaire durent $150$ minutes en tout. Le film dure quatre fois plus longtemps que le documentaire. Combien dure chacun ?`,
        steps: [
          r`**Dessiner la plus petite quantité.** Documentaire : une part. Film : quatre parts de même longueur.`,
          r`**Compter les parts.** $1 + 4 = 5$ parts pour $150$ minutes.`,
          r`**Calculer une part.** $150 \div 5 = 30$. Le documentaire dure $30$ minutes.`,
          r`**Vérifier.** Le film dure $4 \times 30 = 120$ minutes, et $30 + 120 = 150$.`
        ]
      },
      {
        title: 'Méthode : Prévoir une étape d\'un motif',
        example: r`L'étape $1$ compte $8$ jetons. On ajoute $6$ jetons à chaque étape. Combien de jetons à l'étape $20$ ?`,
        steps: [
          r`**Compter les ajouts.** De l'étape $1$ à l'étape $20$ : $19$ ajouts.`,
          r`**Calculer ce qu'on ajoute.** $19 \times 6 = 114$.`,
          r`**Ajouter l'étape 1.** $8 + 114 = 122$ jetons.`,
          r`**Contrôler la règle sur un petit cas.** Étape $2$ : $8 + 1 \times 6 = 14$.`
        ]
      },
      {
        title: 'Méthode : Retrouver le numéro d\'une étape',
        example: r`L'étape $1$ compte $8$ jetons. On ajoute $6$ jetons à chaque étape. Quelle étape compte $80$ jetons ?`,
        steps: [
          r`**Enlever l'étape 1.** $80 - 8 = 72$ jetons ajoutés.`,
          r`**Compter les ajouts.** $72 \div 6 = 12$ ajouts.`,
          r`**Conclure.** Après $12$ ajouts, on est à l'étape $12 + 1 = 13$.`
        ]
      },
      {
        title: 'Méthode : Comparer deux programmes par essais',
        example: r`A : multiplier par $5$, puis ajouter $1$. B : multiplier par $3$, puis ajouter $9$. Quel nombre donne le même résultat ?`,
        steps: [
          r`**Essayer dans l'ordre.** On note l'écart entre les résultats.

| Départ | $0$ | $1$ | $2$ |
|:-:|:-:|:-:|:-:|
| A | $1$ | $6$ | $11$ |
| B | $9$ | $12$ | $15$ |
| Écart | $8$ | $6$ | $4$ |`,
          r`**Observer l'écart.** Il diminue de $2$ à chaque fois. Il sera nul pour $8 \div 2 = 4$.`,
          r`**Vérifier.** Avec $4$ : $5 \times 4 + 1 = 21$ et $3 \times 4 + 9 = 21$.`
        ]
      }
    ],
    traps: [
      r`Dans $9 + 6 = \square + 4$, on n'écrit pas $15$. Le côté droit doit valoir $15$ **en entier** : la case cache $11$.`,
      r`Dans $\square - 15 = 40$, on ajoute : $40 + 15 = 55$. Dans $40 - \square = 15$, on soustrait : $40 - 15 = 25$.`,
      r`« Deux fois plus » : il y a $1 + 2 = 3$ parts en tout. On divise le total par $3$, et non par $2$.`,
      r`De l'étape $1$ à l'étape $10$, il y a $9$ ajouts, et non $10$.`
    ],
    recap: [
      r`Le signe $=$ : les deux côtés ont la **même valeur**.`,
      r`Pour trouver un nombre caché, on **défait** les opérations, puis on vérifie.`,
      r`Dans $50 - \square = 16$, on calcule $50 - 16$.`,
      r`Pour remonter un programme, on commence par la **dernière** instruction.`,
      r`Schéma en barres : on cherche ce que vaut **une** part.`,
      r`Motif : étape $1$, plus tous les ajouts. Il y a un ajout de moins que le numéro de l'étape.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
