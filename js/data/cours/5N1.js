/**
 * Cours 5N1 : organisation d'un calcul et priorités opératoires. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 * Dans les arbres : en bleu les calculs intermédiaires, en rouge la dernière opération.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, cote } = window.MathsGenerators.atelierFigures;

  /** Arbre d'un calcul : un nombre, ou [signe, gauche, droite, résultat]. Les nombres sont en haut, la dernière opération en bas. */
  const arbre = (n, x0 = 0) => {
    let k = 0, traits = '', cases = '';
    const pose = (m) => {
      if (!Array.isArray(m)) { const x = x0 + 62 * k++; cases += T(x, 5, m, { t: 18, g: 700 }); return [x, 0, 12]; }
      const a = pose(m[1]), b = pose(m[2]), x = (a[0] + b[0]) / 2, y = Math.max(a[1], b[1]) + 58, c = m === n ? C.rouge : C.bleu;
      traits += [a, b].map((p) => L(p[0], p[1] + p[2] + 2, x + (p[0] < x ? -7 : 7), y - 15, { c: C.gris, w: 1.6 })).join('');
      cases += rect(x - 16, y - 15, 32, 30, { fond: c, c, w: 2 }) + T(x, y + 6, m[0], { t: 18, g: 700 }) + T(x + 22, y + 6, '= ' + m[3], { c, a: 'start', g: 700 });
      return [x, y, 15];
    };
    pose(n);
    return traits + cases;
  };
  const DEUX_ARBRES = fig('Deux arbres de calcul. À gauche, le calcul 4 + 3 × 2 : une case × relie 3 et 2, elle donne 6 ; puis une case + relie 4 et ce 6, elle donne 10. À droite, le calcul (4 + 3) × 2 : une case + relie 4 et 3, elle donne 7 ; puis une case × relie ce 7 et 2, elle donne 14.',
    T(62, -30, '4 + 3 × 2') + arbre(['+', 4, ['×', 3, 2, 6], 10]) + T(242, -30, '(4 + 3) × 2') + arbre(['×', ['+', 4, 3, 7], 2, 14], 180));

  const AIRE = fig('Rectangle de hauteur 6 coupé en deux par un trait vertical. La partie bleue a pour largeur 10 et pour aire 60. La partie orange a pour largeur 3 et pour aire 18.',
    rect(0, 0, 180, 84, { fond: C.bleu, w: 2 }) + rect(180, 0, 54, 84, { fond: C.orange, w: 2 }) + T(90, 40, '6 × 10', { c: C.bleu }) + T(90, 60, '60', { c: C.bleu, g: 700 }) + T(207, 40, '6 × 3', { c: C.orange }) + T(207, 60, '18', { c: C.orange, g: 700 })
    + cote([0, 0], [180, 0], '10', [90, 40]) + cote([180, 0], [234, 0], '3', [207, 40]) + cote([0, 0], [0, 84], '6', [90, 40]));

  const RUBAN = fig('Bande de 3 m, graduée en mètres de 0 à 3. Elle est coupée en 6 morceaux de 0,5 m.',
    Array.from({ length: 6 }, (_, k) => rect(46 * k, 0, 46, 32, { fond: k % 2 ? C.orange : C.bleu, w: 1.5 }) + T(46 * k + 23, 21, '0,5', { t: 14 })).join('')
    + Array.from({ length: 4 }, (_, k) => L(92 * k, 38, 92 * k, 46) + T(92 * k, 63, k + ' m', { t: 14 })).join(''));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5N1'] || {};
  window.MATHS_COURSES['5N1'] = {
    title: '5N1 : Opérations et priorités opératoires',
    domain: 'Nombres et Calculs',
    intro: r`À la patinoire, louer des patins coûte $4$ €. Il faut ensuite payer $3$ € par heure. Maya reste $2$ heures. Elle écrit $4 + 3 \times 2$ : doit-elle payer $14$ € ou $10$ € ?

**La question du chapitre :** dans un calcul à plusieurs opérations, laquelle faire en premier ? Et comment écrire un problème en un seul calcul ?`,
    prerequis: [
      { id: '6N4', pour: 'multiplier des nombres décimaux' },
      { id: '6N5', pour: 'diviser, trouver un quotient et un reste' }
    ],
    objectives: [
      'Calculer dans le bon ordre, avec ou sans parenthèses.',
      'Nommer un calcul : somme, différence, produit ou quotient.',
      'Traduire une phrase, un programme ou un problème par une seule expression.',
      'Utiliser la distributivité pour calculer de tête.',
      'Utiliser la division euclidienne, les multiples et les diviseurs.',
      'Diviser par un nombre décimal.'
    ],
    keyPoints: [
      {
        title: '1. Le nom des opérations',
        content: r`:::definition
| Calcul | Son résultat | Les nombres |
|---|---|---|
| $9 + 5$ | une **somme** | les **termes** |
| $9 - 5$ | une **différence** | les **termes** |
| $9 \times 5$ | un **produit** | les **facteurs** |
| $45 \div 5$ | un **quotient** | $45$ est le **dividende**, $5$ le **diviseur** |
:::

:::exemple Choisir l'opération
• Réunir : on **additionne**.
• Retirer, comparer : on **soustrait**.
• Répéter la même quantité : on **multiplie**.
• Partager en parts égales : on **divise**.
:::`
      },
      {
        title: '2. Sans parenthèses : × et ÷ d\'abord',
        content: r`:::idee
Maya paie $4$ € de patins, et **deux fois** $3$ € d'heures. On compte donc d'abord les heures : $3 \times 2 = 6$. Puis on ajoute les patins : $4 + 6 = 10$. Elle paie $10$ €.
:::

:::propriete Priorités opératoires
1. On effectue d'abord les **multiplications** et les **divisions**.
2. On effectue ensuite les **additions** et les **soustractions**.
3. À priorité égale, on calcule **de gauche à droite**.
:::

:::exemple
On recopie à chaque ligne ce qui n'est pas encore calculé.
$$\begin{aligned} A &= 30 - 4 \times 6 + 5 \\ &= 30 - 24 + 5 \\ &= 6 + 5 \\ &= 11 \end{aligned}$$
:::

:::question Combien vaut $12 - 3 + 2$ ?
$11$, et non $7$. L'addition ne passe pas avant la soustraction : on lit de gauche à droite. De même, $36 \div 6 \times 2 = 6 \times 2 = 12$.
:::`
      },
      {
        title: '3. Avec des parenthèses',
        content: r`:::propriete
On calcule d'abord ce qui est **entre parenthèses**. S'il y en a plusieurs, on commence par les plus intérieures.
:::

Un **arbre** montre l'ordre des calculs, de haut en bas. Voici deux calculs voisins :

` + DEUX_ARBRES + r`

À gauche, on multiplie d'abord. À droite, les parenthèses obligent à additionner d'abord. La dernière opération est en rouge, tout en bas.

:::exemple Des crochets
Les **crochets** $[\;]$ sont de grandes parenthèses.
$$\begin{aligned} B &= 5 \times [20 - (7 + 4)] \\ &= 5 \times [20 - 11] \\ &= 5 \times 9 = 45 \end{aligned}$$
:::

:::exemple Un trait de fraction
Il regroupe comme des parenthèses : on calcule le haut, puis le bas, puis on divise.
$$\begin{aligned} \frac{17 + 13}{2 \times 3} &= (17 + 13) \div (2 \times 3) \\ &= 30 \div 6 = 5 \end{aligned}$$
:::

:::question Peut-on enlever les parenthèses de $15 - (6 + 2)$ ?
Non. $15 - (6 + 2) = 15 - 8 = 7$ : on retire $6$ **et** $2$. Mais $15 - 6 + 2 = 11$ : on retire $6$, puis on **ajoute** $2$.
:::`
      },
      {
        title: '4. Nommer un calcul',
        content: r`:::propriete
Un calcul porte le nom de l'opération effectuée **en dernier**.
:::

:::exemple
• $4 + 3 \times 2$ est une **somme** : on finit par l'addition. Ses termes sont $4$ et $3 \times 2$.
• $(4 + 3) \times 2$ est un **produit** : on finit par la multiplication. Ses facteurs sont $4 + 3$ et $2$.
:::

:::attention
La dernière opération **effectuée** n'est pas toujours la dernière **écrite**.
:::`
      },
      {
        title: '5. Écrire une seule expression',
        content: r`:::idee
Une phrase se lit en commençant par son **premier mot** : il donne la dernière opération.
:::

:::exemple Trois phrases
• « La somme de $8$ et du produit de $5$ par $3$ » : $8 + 5 \times 3$.
• « Le produit de $8$ par la somme de $5$ et de $3$ » : $8 \times (5 + 3)$.
• « Le double de la différence entre $9$ et $4$ » : $2 \times (9 - 4)$.
:::

Un **programme de calcul** est une suite d'instructions à suivre dans l'ordre.

:::exemple Un programme
« Choisir $6$. Ajouter $4$. Multiplier **le résultat** par $5$. »

On multiplie le résultat entier : $(6 + 4) \times 5 = 50$.
:::

:::methode Faut-il des parenthèses ?
On cherche l'opération à faire en premier. Si les priorités la font **déjà** passer en premier, les parenthèses sont inutiles. Sinon, il en faut.
:::`
      },
      {
        title: '6. Distribuer pour calculer de tête',
        content: r`Quelle est l'aire de ce grand rectangle ?

` + AIRE + r`

Il a pour largeur $10 + 3$. On peut aussi ajouter les deux morceaux :
$$6 \times (10 + 3) = 6 \times 10 + 6 \times 3 = 78$$

:::propriete Distributivité
Pour tous nombres $k$, $a$ et $b$ :
$$\begin{gathered} k \times (a + b) = k \times a + k \times b \\ k \times (a - b) = k \times a - k \times b \end{gathered}$$
:::

:::exemple
• $15 \times 102 = 15 \times 100 + 15 \times 2 = 1\,530$
• $12 \times 98 = 12 \times 100 - 12 \times 2 = 1\,176$
• Dans l'autre sens, on **factorise** : $17 \times 6 + 17 \times 4 = 17 \times (6 + 4) = 170$.
:::`
      },
      {
        title: '7. Division euclidienne, multiples et diviseurs',
        content: r`:::definition Division euclidienne
Diviser $a$ par $b$ (entiers, $b \neq 0$), c'est trouver le **quotient** $q$ et le **reste** $r$ :
$$a = b \times q + r \quad \text{avec} \quad r < b$$
:::

:::exemple
$50 = 8 \times 6 + 2$ et $2 < 8$. Le quotient de $50$ par $8$ est $6$, le reste est $2$.
:::

:::definition Multiple et diviseur
Si le reste est $0$, alors $a$ est un **multiple** de $b$, et $b$ est un **diviseur** de $a$. On dit aussi que $a$ est **divisible** par $b$.
:::

:::exemple Trouver tous les diviseurs de $20$
$20 = 1 \times 20 = 2 \times 10 = 4 \times 5$. Ses diviseurs sont $1$, $2$, $4$, $5$, $10$ et $20$.
:::

:::propriete Critères de divisibilité
Un entier est divisible :
• par $2$ si son dernier chiffre est $0$, $2$, $4$, $6$ ou $8$ ;
• par $5$ si son dernier chiffre est $0$ ou $5$, par $10$ si c'est $0$ ;
• par $3$ si la **somme de ses chiffres** est divisible par $3$ ;
• par $9$ si la **somme de ses chiffres** est divisible par $9$.
:::

:::question $573$ est-il divisible par $3$ ? Et par $9$ ?
$5 + 7 + 3 = 15$. $15$ est divisible par $3$, mais pas par $9$. Donc $573$ est divisible par $3$, mais pas par $9$.
:::

:::remarque Pour aller plus loin : les nombres premiers
Un **nombre premier** a exactement deux diviseurs : $1$ et lui-même. $13$ est premier. $1$ ne l'est pas : il a un seul diviseur. $57$ non plus : $5 + 7 = 12$, donc $57$ est divisible par $3$.
:::`
      },
      {
        title: '8. Diviser par un nombre décimal',
        content: r`:::idee
Dans un ruban de $3$ m, combien de morceaux de $0{,}5$ m ? On calcule $3 \div 0{,}5$.
:::

` + RUBAN + r`

On compte $6$ morceaux : $3 \div 0{,}5 = 6$. C'est aussi $30 \div 5$, en décimètres.

:::propriete
On ne change pas un quotient en multipliant le dividende **et** le diviseur par un même nombre non nul.
:::

:::exemple
On choisit $10$ ou $100$ pour que le diviseur devienne entier.
• $5{,}6 \div 0{,}7 = 56 \div 7 = 8$ (les deux nombres $\times 10$)
• $0{,}9 \div 0{,}15 = 90 \div 15 = 6$ (les deux nombres $\times 100$)
:::

:::question Un quotient est-il toujours plus petit que le dividende ?
Non : $3 \div 0{,}5 = 6$. Diviser par un nombre entre $0$ et $1$ agrandit.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Respecter les priorités opératoires',
        example: r`Calculer $A = 40 - 3 \times (5 + 4) + 6 \div 2$.`,
        steps: [
          r`**Calculer les parenthèses.** $5 + 4 = 9$, donc $A = 40 - 3 \times 9 + 6 \div 2$.`,
          r`**Effectuer les × et les ÷.** $A = 40 - 27 + 3$.`,
          r`**Finir de gauche à droite.** $40 - 27 = 13$, puis $13 + 3 = 16$. Donc $A = 16$.`
        ]
      },
      {
        title: 'Méthode : Traduire un problème par une expression',
        example: r`Un club a $90$ €. Il achète $4$ ballons à $12$ € et un filet à $25$ €. Combien lui reste-t-il ?`,
        steps: [
          r`**Chercher le dernier calcul.** Ce qui reste, c'est $90$ moins la dépense : une différence.`,
          r`**Écrire la partie manquante.** La dépense est $4 \times 12 + 25$.`,
          r`**Placer les parenthèses.** On retire **toute** la dépense : $90 - (4 \times 12 + 25)$.`,
          r`**Calculer.** $90 - (48 + 25) = 90 - 73 = 17$. Il reste $17$ €.`,
          r`**Contrôler.** $48 + 25 + 17 = 90$.`
        ]
      },
      {
        title: 'Méthode : Placer des parenthèses',
        example: r`Placer des parenthèses dans $2 + 6 \times 5 - 1$ pour obtenir $26$.`,
        steps: [
          r`**Calculer sans parenthèses.** $2 + 30 - 1 = 31$ : ce n'est pas $26$.`,
          r`**Entourer une addition ou une soustraction.** $(2 + 6) \times 5 - 1 = 40 - 1 = 39$ : non.`,
          r`**Essayer ailleurs.** $2 + 6 \times (5 - 1) = 2 + 6 \times 4 = 26$ : oui.`
        ]
      },
      {
        title: 'Méthode : Retrouver un nombre caché',
        example: r`Trouver $\square$ dans $8 + 5 \times (\square - 3) = 38$. On remonte les calculs en partant de la fin.`,
        steps: [
          r`**Défaire la dernière opération.** On avait ajouté $8$, on le retire : $5 \times (\square - 3) = 30$.`,
          r`**Défaire la multiplication.** $\square - 3 = 30 \div 5 = 6$.`,
          r`**Défaire la soustraction.** $\square = 6 + 3 = 9$.`,
          r`**Vérifier.** $8 + 5 \times (9 - 3) = 8 + 30 = 38$.`
        ]
      },
      {
        title: 'Méthode : Utiliser une division euclidienne',
        example: r`On range $75$ balles dans des tubes de $4$. Combien faut-il de tubes ?`,
        steps: [
          r`**Écrire la division euclidienne.** $75 = 4 \times 18 + 3$.`,
          r`**Donner du sens.** $18$ tubes sont pleins, et il reste $3$ balles.`,
          r`**Répondre à la question.** Les $3$ balles ont besoin d'un tube : il en faut $19$.`
        ]
      },
      {
        title: 'Méthode : Diviser par un nombre décimal',
        example: r`Calculer $4{,}2 \div 0{,}12$.`,
        steps: [
          r`**Compter les décimales du diviseur.** $0{,}12$ en a deux : on multiplie par $100$.`,
          r`**Multiplier les deux nombres.** $4{,}2 \div 0{,}12 = 420 \div 12$.`,
          r`**Calculer.** $420 \div 12 = 35$.`,
          r`**Contrôler.** $0{,}12 \times 35 = 4{,}2$.`
        ]
      }
    ],
    traps: [
      r`Calculer dans l'ordre d'écriture : $2 + 4 \times 5$ vaut $2 + 20 = 22$, et non $6 \times 5$.`,
      r`Additionner avant de soustraire : $18 - 6 + 4 = 12 + 4 = 16$. On ne retire pas $6 + 4$.`,
      r`Ne multiplier qu'un terme : $5 \times (20 + 3) = 5 \times 20 + 5 \times 3$, et non $5 \times 20 + 3$.`,
      r`Laisser un reste trop grand : $29 = 6 \times 3 + 11$ est vrai, mais $11 > 6$. Le quotient de $29$ par $6$ est $4$, le reste est $5$.`,
      r`Changer un seul nombre : $8 \div 0{,}4 = 80 \div 4 = 20$, et non $8 \div 4$.`
    ],
    recap: [
      r`**Ordre des calculs** : parenthèses, puis × et ÷, puis + et −. À priorité égale, de gauche à droite.`,
      r`Un calcul porte le nom de la **dernière opération** effectuée.`,
      r`On additionne des **termes**, on multiplie des **facteurs**.`,
      r`$k \times (a + b) = k \times a + k \times b$`,
      r`**Division euclidienne** : $a = b \times q + r$, avec $r < b$.`,
      r`**Par $3$ ou par $9$** : on regarde la somme des chiffres.`,
      r`**Diviser par un décimal** : on multiplie les **deux** nombres par $10$ ou $100$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
