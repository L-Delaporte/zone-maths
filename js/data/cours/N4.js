/**
 * Cours N4 : équations (premier degré, produit nul, x² = a) et mise en équation d'un problème. Format : README, « Cours ». Contenu original.
 * Sur les schémas en barres : en bleu l'inconnue x, en orange les nombres connus, en rouge ce qu'on enlève.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, droite } = window.MathsGenerators.atelierFigures;
  /** Un morceau de barre : x, y, largeur, texte, couleur */
  const part = (x, y, w, s, c, f = 0.2) => rect(x, y, w, 28, { fond: c, f, c, w: 1.6 }) + T(x + w / 2, y + 19, s, { t: 15 });

  // 3x + 2 = x + 10 : deux barres de même longueur, à l'échelle (x = 4, 20 px par unité)
  const X = (y, k, c = C.bleu, f) => part(80 * k, y, 80, 'x', c, f), dit = (y, s) => T(0, y - 9, s, { a: 'start', t: 13 });
  const BARRES = fig('Trois étapes, chacune avec deux barres de même longueur. Étape 1 : x, x, x et 2 en haut ; x et 10 en bas ; on enlève x à chaque barre. Étape 2 : x, x et 2 en haut ; 10 en bas ; on enlève 2 à chaque barre. Étape 3 : x et x en haut ; 8 en bas.',
    dit(0, '3x + 2 = x + 10 : on enlève x à chaque barre') + X(0, 0, C.rouge) + X(0, 1) + X(0, 2) + part(240, 0, 40, '2', C.orange) + X(32, 0, C.rouge) + part(80, 32, 200, '10', C.orange)
    + dit(98, '2x + 2 = 10 : on enlève 2 à chaque barre') + X(98, 1) + X(98, 2) + part(240, 98, 40, '2', C.rouge) + part(80, 130, 200, '10', C.orange) + rect(240, 130, 40, 28, { fond: C.rouge, f: 0.25, c: C.rouge, w: 1.6, d: '4 3' })
    + dit(196, '2x = 8 : chaque x vaut 4') + X(196, 1) + X(196, 2) + part(80, 228, 160, '8', C.orange));

  // 4(x + 3) = 6x : deux rectangles de même aire, à l'échelle (x = 6, 15 px par unité)
  const RECTANGLES = fig('Deux rectangles de même aire. Le premier a pour côtés 4 et x + 3 : il est partagé en deux parties, d\'aires 4x et 12. Le second a pour côtés 6 et x : son aire est 6x.',
    rect(0, 30, 90, 60, { fond: C.bleu, c: C.bleu }) + rect(90, 30, 45, 60, { fond: C.orange, c: C.orange }) + T(45, 65, '4x') + T(112, 65, '12') + T(45, 22, 'x') + T(112, 22, '3') + T(-12, 65, '4')
    + T(162, 66, '=', { t: 22 }) + rect(210, 0, 90, 90, { fond: C.bleu, c: C.bleu }) + T(255, 50, '6x') + T(255, -8, 'x') + T(198, 50, '6'));

  // Partage de 64 € : schéma en barres à l'échelle (x = 15, 5 px par euro)
  const nomBarre = (y, s) => T(0, y + 19, s, { a: 'start' });
  const PARTAGE = fig('Schéma en barres. Sami : une barre x. Nour : deux barres x. Lina : une barre x et une barre 4. Les trois lignes réunies : 64 €.',
    nomBarre(0, 'Sami') + part(54, 0, 75, 'x', C.bleu) + nomBarre(38, 'Nour') + part(54, 38, 75, 'x', C.bleu) + part(129, 38, 75, 'x', C.bleu) + nomBarre(76, 'Lina') + part(54, 76, 75, 'x', C.bleu) + part(129, 76, 20, '4', C.orange)
    + L(218, 0, 218, 104, { c: C.gris }) + L(212, 0, 218, 0, { c: C.gris }) + L(212, 104, 218, 104, { c: C.gris }) + T(228, 57, '64 €', { a: 'start' }));

  const RACINES = droite({ min: -4, max: 4, points: [[-Math.sqrt(10), '−√10'], [Math.sqrt(10), '√10']], dit: 'Droite graduée de -4 à 4. Les points −√10 et √10, un peu après -3 et 3, sont à la même distance de 0, de part et d\'autre.' });

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['N4'] || {};
  window.MATHS_COURSES['N4'] = {
    title: 'N4 : Résolution d\'équations',
    domain: 'Nombres et Calculs',
    intro: r`Sami, Nour et Lina se partagent $64$ €. Nour reçoit le double de Sami, et Lina $4$ € de plus que Sami. Combien reçoit chacun ? On peut essayer des nombres, ou écrire une égalité où $x$ est la part de Sami.

**La question du chapitre :** comment passer d'un problème à une équation, et comment être sûr de trouver **toutes** ses solutions ?`,
    prerequis: [
      { id: '4N5', pour: 'résoudre une équation comme $3x + 2 = 11$' },
      { id: '4N4', pour: 'la racine carrée d\'un nombre positif' },
      { id: 'N2', pour: 'développer et réduire' },
      { id: 'N2bis', pour: 'factoriser, en particulier $a^2 - b^2$' }
    ],
    objectives: [
      'Tester si un nombre est solution d\'une équation.',
      'Résoudre une équation du premier degré, même avec des parenthèses ou des fractions.',
      'Mettre un problème en équation, la résoudre et répondre à la question.',
      'Démontrer et utiliser la propriété du produit nul.',
      'Résoudre une équation du type $x^2 = a$.'
    ],
    keyPoints: [
      {
        title: '1. Équation, inconnue, solution',
        content: r`:::definition
Une **équation** est une égalité où une lettre, l'**inconnue**, remplace un nombre qu'on cherche. Une **solution** est un nombre qui rend l'égalité vraie. **Résoudre**, c'est trouver toutes les solutions.
:::

:::exemple Tester des nombres dans $x^2 = 10 - 3x$
On calcule séparément les deux **membres**, de chaque côté du signe $=$.
• $x = 2$ donne $2^2 = 4$ et $10 - 3 \times 2 = 4$. Vrai : $2$ est solution.
• $x = 1$ donne $1^2 = 1$ et $10 - 3 \times 1 = 7$. Faux : $1$ n'est pas solution.
• $x = -5$ donne $(-5)^2 = 25$ et $10 - 3 \times (-5) = 25$. Vrai : $-5$ est aussi solution.
:::

:::remarque Équation ou identité ?
$x + x = 10$ n'est vraie que pour $x = 5$. Mais $x + x = 2x$ est vraie pour **tous** les nombres : c'est une **identité**. La lettre $x$ s'appelle alors une **indéterminée**.
:::`
      },
      {
        title: '2. Premier degré : la même opération aux deux membres',
        content: r`:::idee
Deux barres ont la même longueur. Si on enlève le même morceau à chacune, elles restent égales.
:::

` + BARRES + r`

À la fin, il reste des $x$ sur une barre, un nombre sur l'autre.

:::propriete
Une équation garde les mêmes solutions quand :
• on ajoute ou on soustrait un même nombre, ou un même terme en $x$, aux deux membres ;
• on multiplie ou on divise les deux membres par un même nombre **différent de $0$**.
:::

:::exemple Avec des nombres négatifs
$$\begin{aligned} 2x - 7 &= 5x + 8 & & \\ -3x - 7 &= 8 & & \text{on soustrait } 5x \\ -3x &= 15 & & \text{on ajoute } 7 \\ x &= -5 & & \text{on divise par } {-3} \end{aligned}$$
On vérifie : $2 \times (-5) - 7 = -17$ et $5 \times (-5) + 8 = -17$.
:::

:::question Et si les $x$ disparaissent ?
• $2x + 5 = 2x + 1$ donne $5 = 1$, toujours faux : il n'y a **aucune** solution.
• $2(x + 1) = 2x + 2$ donne $2 = 2$, toujours vrai : **tous** les nombres sont solutions.
:::`
      },
      {
        title: '3. Avec des parenthèses ou des fractions',
        content: r`Pour quelle valeur de $x$ ces deux rectangles ont-ils la même aire ?

` + RECTANGLES + r`

:::exemple Parenthèses : on développe
$4(x + 3) = 6x$ devient $4x + 12 = 6x$. On soustrait $4x$, il reste $12 = 2x$, donc $x = 6$. On vérifie : $4 \times 9 = 36$ et $6 \times 6 = 36$.
:::

:::exemple Fractions : on multiplie par un multiple commun
Dans $\dfrac{x}{3} + 2 = \dfrac{x}{2} - 1$, on multiplie les deux membres par $6$ : $2x + 12 = 3x - 6$. On soustrait $2x$, on ajoute $6$, il reste $18 = x$.
:::

:::question De $\dfrac{x}{4} + 1 = 3$, un élève passe à $x + 1 = 12$. Où est l'erreur ?
Il n'a pas multiplié le $1$. **Chaque terme** est multiplié par $4$, donc $x + 4 = 12$ et $x = 8$.
:::

:::remarque Quand $x^2$ disparaît
$(x + 1)(x + 2) = x^2 + 11$ devient $x^2 + 3x + 2 = x^2 + 11$. On soustrait $x^2$, il reste $3x + 2 = 11$, donc $x = 3$.
:::`
      },
      {
        title: '4. Mettre un problème en équation',
        content: r`:::idee
Écrire une équation, c'est écrire **une même quantité de deux façons**.
:::

Voici le partage de l'introduction :

` + PARTAGE + r`

:::exemple Le partage des $64$ €
• **Inconnue :** $x$ est la part de Sami, en euros.
• **Autres parts :** Nour reçoit $2x$, et Lina $x + 4$.
• **Équation :** le total s'écrit de deux façons, $x + 2x + (x + 4) = 64$.
• **Résolution :** $4x + 4 = 64$, donc $4x = 60$ et $x = 15$.
• **Réponse :** Sami reçoit $15$ €, Nour $30$ € et Lina $19$ €. On vérifie : $15 + 30 + 19 = 64$.
:::

:::attention
$x$ désigne un **nombre inconnu**, avec son unité : ni « Sami », ni le total, qui est déjà donné.
:::

:::question Peut-on appeler $x$ la part de Nour ?
Oui, mais Sami reçoit alors $\dfrac{x}{2}$, et Lina $\dfrac{x}{2} + 4$. On trouve $x = 30$, donc les mêmes parts. Le plus simple est d'appeler $x$ la quantité à laquelle on compare les autres.
:::`
      },
      {
        title: '5. Équation produit nul',
        content: r`:::propriete
Un produit est nul **si et seulement si** l'un au moins de ses facteurs est nul. Autrement dit, $A \times B = 0$ équivaut à « $A = 0$ ou $B = 0$ ».
:::

:::demonstration
Si $A = 0$ ou $B = 0$, le produit est nul. Inversement, supposons que $A \times B = 0$. Il y a deux cas :
• soit $A = 0$ : un des facteurs est nul ;
• soit $A \neq 0$ : on divise les deux membres par $A$, et on trouve $B = 0$.
:::

:::exemple Résoudre $(x - 5)(2x + 3) = 0$
C'est un produit nul : l'un au moins des facteurs vaut $0$.
• Soit $x - 5 = 0$, donc $x = 5$.
• Soit $2x + 3 = 0$, donc $2x = -3$ et $x = -\dfrac{3}{2}$.
Les solutions sont $-\dfrac{3}{2}$ et $5$.
:::

:::attention Le second membre doit être $0$
Un produit peut valoir $10$ sans qu'aucun facteur ne vaille $10$, comme $2 \times 5$.
:::

:::question Pour résoudre $x(x - 7) = 0$, peut-on diviser par $x$ ?
Non : $x$ peut valoir $0$, et on perdrait cette solution. Soit $x = 0$, soit $x - 7 = 0$ : les solutions sont $0$ et $7$.
:::`
      },
      {
        title: '6. Équation $x^2 = a$',
        content: r`:::idee
$7^2 = 49$, et $(-7)^2 = 49$ aussi. Deux nombres opposés ont le même carré.
:::

| Nombre $a$ | Solutions de $x^2 = a$ |
|:---|:---|
| $a > 0$ | deux : $-\sqrt{a}$ et $\sqrt{a}$ |
| $a = 0$ | une : $0$ |
| $a < 0$ | aucune, car un carré n'est jamais négatif |

:::exemple Résoudre $x^2 = 10$
$10$ est positif : les solutions sont $-\sqrt{10}$ et $\sqrt{10}$, avec $\sqrt{10} \approx 3{,}16$.
:::

` + RACINES + r`

:::demonstration Pourquoi pas d'autre solution ?
$x^2 = 10$ s'écrit $x^2 - (\sqrt{10})^2 = 0$, puis $(x - \sqrt{10})(x + \sqrt{10}) = 0$ : c'est un produit nul.
:::

:::question Un carré a une aire de $10$ cm². Combien mesure son côté ?
Une longueur est positive : on garde seulement $\sqrt{10}$ cm, soit environ $3{,}2$ cm.
:::`
      },
      {
        title: '7. Se ramener à un produit nul',
        content: r`:::methode
1. On met tous les termes dans un seul membre. L'autre vaut $0$.
2. On factorise, avec un facteur commun ou avec $a^2 - b^2$.
3. On résout l'équation produit nul.
:::

:::exemple Facteur commun : $x^2 = 8x$
$x^2 - 8x = 0$, donc $x(x - 8) = 0$. Les solutions sont $0$ et $8$.
:::

:::exemple Différence de deux carrés : $4x^2 = (x + 6)^2$
$$\begin{aligned} (2x)^2 - (x + 6)^2 &= 0 \\ (2x - x - 6)(2x + x + 6) &= 0 \\ (x - 6)(3x + 6) &= 0 \end{aligned}$$
Les solutions sont $-2$ et $6$.
:::

:::remarque Pour aller plus loin : les inéquations
En seconde, on résout aussi $-2x < 6$. Diviser par un nombre négatif change le sens : $x > -3$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Mettre un problème en équation',
        example: r`Au réfectoire, avec $3$ élèves par table, $4$ élèves restent debout. Avec $4$ élèves par table, $3$ tables restent vides. Combien y a-t-il d'élèves ?`,
        steps: [
          r`**Choisir l'inconnue.** On note $x$ le nombre de tables.`,
          r`**Écrire une quantité de deux façons.** Le nombre d'élèves est $3x + 4$. C'est aussi $4(x - 3)$.`,
          r`**Résoudre l'équation.** $3x + 4 = 4x - 12$, donc $16 = x$.`,
          r`**Répondre à la question.** Il y a $16$ tables, donc $3 \times 16 + 4 = 52$ élèves.`,
          r`**Vérifier dans l'énoncé.** $16 - 3 = 13$ tables de $4$ élèves : $13 \times 4 = 52$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation produit-nul',
        example: r`Résoudre $(3x - 4)(x + 6) = 0$.`,
        steps: [
          r`**Reconnaître la forme.** C'est un produit, et le second membre est $0$.`,
          r`**Citer la propriété.** Un produit est nul si et seulement si l'un au moins de ses facteurs est nul.`,
          r`**Résoudre deux équations.** $3x - 4 = 0$ donne $x = \dfrac{4}{3}$, et $x + 6 = 0$ donne $x = -6$.`,
          r`**Conclure.** Les solutions sont $-6$ et $\dfrac{4}{3}$. Chacune annule bien un facteur.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation du type $x^2 = a$',
        example: r`Résoudre $3x^2 + 5 = 80$.`,
        steps: [
          r`**Isoler $x^2$.** $3x^2 = 75$, donc $x^2 = 25$.`,
          r`**Regarder le signe.** $25$ est positif : il y a deux solutions.`,
          r`**Conclure.** Les solutions sont $-5$ et $5$. On vérifie : $3 \times 25 + 5 = 80$.`
        ]
      }
    ],
    traps: [
      r`Perdre une solution : $x^2 = 36$ a deux solutions, $-6$ et $6$. Si on divise $x^2 = 8x$ par $x$, on perd $0$.`,
      r`Soustraire au lieu de diviser : $-3x = 15$ donne $x = 15 \div (-3) = -5$, et non $x = 18$.`,
      r`S'arrêter à $x$ : on relit la question. Si $x$ est la part de Sami, celle de Lina reste à calculer.`,
      r`Garder une solution impossible : une longueur n'est pas négative, un nombre d'élèves est entier.`
    ],
    recap: [
      r`**Résoudre**, c'est trouver toutes les solutions. On vérifie en calculant les deux membres.`,
      r`**Premier degré** : la même opération aux deux membres, jusqu'à isoler $x$.`,
      r`**Problème** : choisir l'inconnue, écrire une quantité de deux façons, résoudre, répondre, vérifier.`,
      r`**Produit nul** : $A \times B = 0$ si et seulement si $A = 0$ ou $B = 0$.`,
      r`**$x^2 = a$** : deux solutions, $-\sqrt{a}$ et $\sqrt{a}$, si $a > 0$ ; une, $0$, si $a = 0$ ; aucune si $a < 0$.`,
      r`**Autres équations** : tout dans un membre, factoriser, puis produit nul. Ne jamais diviser par $x$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
