/**
 * Cours 5N5 : calcul littéral et équations. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, cercle, polygone, bande } = window.MathsGenerators.atelierFigures;
  const suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // Croix de jetons : un jeton au centre, quatre branches de n jetons
  const croix = (cx, n) => cercle(cx, 0, 6, { fond: C.orange, f: 0.8, c: C.orange })
    + suite(1, n).map((k) => [[k, 0], [-k, 0], [0, k], [0, -k]].map(([x, y]) => cercle(cx + 14 * x, 14 * y, 6, { fond: C.bleu, f: 0.45, c: C.bleu })).join('')).join('') + T(cx, 70, `étape ${n}`, { t: 14 });
  const MOTIF = fig('Trois croix faites de jetons. Chacune a un jeton orange au centre et quatre branches de jetons bleus. Étape 1 : une branche a 1 jeton, soit 5 jetons en tout. Étape 2 : 2 jetons par branche, soit 9. Étape 3 : 3 jetons par branche, soit 13.',
    croix(0, 1) + croix(82, 2) + croix(192, 3));

  // x au carré et 2x : deux aires différentes
  const CARRE = fig('À gauche, un carré de côté x : son aire est x au carré. À droite, un rectangle de longueur x et de largeur 2 : son aire est 2x. Le carré est plus grand que le rectangle.',
    rect(0, 0, 90, 90, { fond: C.bleu, f: 0.2, c: C.bleu }) + T(45, 50, 'x²', { t: 18 }) + T(45, -8, 'x', { t: 15 }) + T(-12, 50, 'x', { t: 15 })
    + rect(160, 30, 90, 60, { fond: C.orange, f: 0.2, c: C.orange }) + T(205, 65, '2x', { t: 18 }) + T(205, 22, 'x', { t: 15 }) + T(148, 65, '2', { t: 15 }));

  const BANDE = bande([{ v: 3, t: 'x', c: C.bleu }, { v: 3, t: 'x', c: C.bleu }, { v: 1, t: '1', c: C.orange }, { v: 1, t: '1', c: C.orange }, { v: 1, t: '1', c: C.orange }],
    { dit: 'Bande formée de deux morceaux de longueur x, suivis de trois petits morceaux de longueur 1.' });

  const AIRE = fig('Un grand rectangle de largeur k est partagé en deux rectangles accolés. Le premier a pour longueur a et pour aire ka. Le second a pour longueur b et pour aire kb. La longueur totale est a + b.',
    rect(0, 0, 150, 70, { fond: C.bleu, f: 0.2, c: C.bleu }) + rect(150, 0, 90, 70, { fond: C.orange, f: 0.2, c: C.orange })
    + T(75, 41, 'ka', { t: 17 }) + T(195, 41, 'kb', { t: 17 }) + T(75, -8, 'a', { t: 16 }) + T(195, -8, 'b', { t: 16 }) + T(-14, 41, 'k', { t: 16 })
    + L(0, 84, 240, 84, { w: 1.5 }) + L(0, 79, 0, 89, { w: 1.5 }) + L(240, 79, 240, 89, { w: 1.5 }) + T(120, 104, 'a + b', { t: 16 }));

  const BALANCE = fig('Balance en équilibre. Sur le plateau de gauche : une boîte de masse x et un poids de 3 kilogrammes. Sur le plateau de droite : un poids de 8 kilogrammes.',
    L(-130, 0, -30, 0, { w: 4 }) + L(30, 0, 130, 0, { w: 4 }) + L(-80, 0, -80, 22, { w: 2.5 }) + L(80, 0, 80, 22, { w: 2.5 }) + L(-80, 22, 80, 22, { w: 3 })
    + polygone([[0, 22], [-20, 58], [20, 58]], { fond: C.gris, f: 0.25 })
    + rect(-124, -40, 40, 38, { fond: C.bleu, f: 0.25, c: C.bleu }) + T(-104, -15, 'x', { t: 17 }) + rect(-78, -32, 44, 30, { fond: C.orange, f: 0.2, c: C.orange }) + T(-56, -12, '3 kg', { t: 14 })
    + rect(52, -44, 56, 42, { fond: C.orange, f: 0.2, c: C.orange }) + T(80, -18, '8 kg', { t: 14 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5N5'] || {};
  window.MATHS_COURSES['5N5'] = {
    title: '5N5 : Calcul littéral et initiation aux équations',
    domain: 'Nombres et Calculs',
    intro: r`Un magicien demande à Zoé de penser à un nombre, de lui ajouter $6$, de multiplier par $2$, puis d'enlever $12$. Elle annonce son résultat. Il en prend la moitié : c'est toujours le nombre de Zoé !

**La question du chapitre :** comment être sûr qu'un calcul marche pour **tous** les nombres, alors qu'on ne peut pas tous les essayer ? On remplace le nombre par une lettre.`,
    prerequis: [
      { id: '5N1', pour: 'priorités opératoires, somme et produit, distributivité avec des nombres' },
      { id: '5N4', pour: 'carré et cube d\'un nombre' },
      { id: '5N2', pour: 'additionner et soustraire des nombres relatifs' }
    ],
    objectives: [
      'Écrire une formule avec une lettre : programme de calcul, périmètre, motif.',
      'Utiliser les conventions d\'écriture : $3x$, $x^2$, $x^3$.',
      'Calculer la valeur d\'une expression pour un nombre donné.',
      'Dire si une expression est une somme, une différence ou un produit.',
      'Réduire une expression.',
      'Développer et factoriser avec $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$.',
      'Tester si une égalité est vraie pour un nombre donné.',
      'Traduire un problème par une équation $x + b = c$ ou $ax = c$, et la résoudre.',
      'Démontrer une propriété, ou la réfuter avec un contre-exemple.'
    ],
    keyPoints: [
      {
        title: '1. Une lettre pour désigner un nombre',
        content: r`:::idee
Voici un motif fait de jetons. Combien de jetons y a-t-il à l'étape $50$, sans tout dessiner ?
:::

` + MOTIF + r`

Le jeton du centre ne change pas. À l'étape $3$, chaque branche a $3$ jetons : $4 \times 3 + 1 = 13$. À l'étape $50$, il y en a $4 \times 50 + 1 = 201$.

À l'étape $n$, il y a donc $4 \times n + 1$ jetons. Cette formule sert pour **toutes** les étapes.

:::definition Expression littérale
C'est un calcul qui contient une ou plusieurs lettres. Chaque lettre désigne un nombre.
:::

| En mots | Avec une lettre |
|---|---|
| le double de $n$, le triple de $n$ | $2 \times n$, $3 \times n$ |
| le carré de $n$ | $n \times n$ |
| le successeur de l'entier $n$ (juste après) | $n + 1$ |
| son prédécesseur (juste avant) | $n - 1$ |
| le périmètre d'un carré de côté $c$ | $4 \times c$ |
| l'aire d'un rectangle | $L \times \ell$ |

:::exemple Un programme de calcul
« Choisir un nombre, lui ajouter $7$, multiplier le résultat par $2$. » Avec $x$ au départ, on obtient $x + 7$, puis $(x + 7) \times 2$. Avec les parenthèses, on ajoute d'abord.
:::`
      },
      {
        title: '2. Écrire plus court',
        content: r`:::propriete Conventions d'écriture
On peut supprimer le signe $\times$ devant une lettre ou devant une parenthèse. Le nombre s'écrit devant.
• $6 \times a = 6a$ et $a \times 6 = 6a$
• $a \times b = ab$
• $2 \times (x + 7) = 2(x + 7)$
• $1 \times x = x$
• $x \times x = x^2$ (« $x$ au carré »)
• $x \times x \times x = x^3$ (« $x$ au cube »)
:::

On garde toujours le signe $\times$ entre deux nombres : $4 \times 5$ n'est pas $45$.

:::question $x^2$ et $2x$, est-ce la même chose ?
Non. $x^2 = x \times x$, alors que $2x = 2 \times x = x + x$. Pour $x = 5$, $x^2 = 25$ et $2x = 10$.
:::

Avec des aires, on voit la différence.

` + CARRE + r`

L'aire du carré est $x^2$, celle du rectangle est $2x$.`
      },
      {
        title: '3. Calculer la valeur d\'une expression',
        content: r`:::methode Remplacer la lettre
1. On réécrit les signes $\times$ cachés.
2. On remplace la lettre par le nombre.
3. On calcule, en respectant les priorités.
:::

:::exemple
Pour $x = 3$ :
$$\begin{aligned} 2x^2 + 5 &= 2 \times 3^2 + 5 \\ &= 2 \times 9 + 5 = 23 \end{aligned}$$
Pour $a = 6$ et $b = 4$ :
$$\begin{aligned} 5a - ab &= 5 \times 6 - 6 \times 4 \\ &= 30 - 24 = 6 \end{aligned}$$
:::

:::question Pour $x = 7$, combien vaut $4x$ ?
$4x$ vaut $4 \times 7 = 28$, et non $47$ : un signe $\times$ est caché entre $4$ et $x$.
:::`
      },
      {
        title: '4. Somme ou produit ?',
        content: r`:::propriete La dernière opération
Une expression porte le nom de la **dernière opération** que l'on fait quand on la calcule.
:::

| Expression | Dernière opération | Nom |
|---|---|---|
| $4x + 9$ | ajouter $9$ | somme, de termes $4x$ et $9$ |
| $6x - 5$ | soustraire $5$ | différence |
| $4(x + 9)$ | multiplier par $4$ | produit, de facteurs $4$ et $x + 9$ |

:::exemple
Dans $x^2 + 8$, on calcule le carré, puis on ajoute $8$ : c'est une somme. Dans $7x(x - 1)$, on termine par une multiplication : c'est un produit.
:::`
      },
      {
        title: '5. Réduire une expression',
        content: r`:::definition Réduire
**Réduire**, c'est regrouper les termes qui contiennent la même lettre, et regrouper les nombres seuls.
:::

:::exemple
• $6x + 3x = (6 + 3)x = 9x$
• $8a - 3a = 5a$
• $x + 4x = 1x + 4x = 5x$, car $x = 1 \times x$.
• $2{,}5x + 1{,}2x = 3{,}7x$
• $5 \times 3x = 15x$ : on multiplie les nombres.
:::

Peut-on réduire $2x + 3$ ? On dessine cette longueur :

` + BANDE + r`

On ne connaît pas $x$ : on ne peut pas regrouper les morceaux $x$ et les morceaux $1$. $2x + 3$ est déjà réduit.

:::question Pourquoi $2x + 3$ n'est-il pas égal à $5x$ ?
On essaie avec $x = 10$ : $2 \times 10 + 3 = 23$, alors que $5 \times 10 = 50$.
:::`
      },
      {
        title: '6. Développer et factoriser',
        content: r`:::idee
On calcule de deux façons l'aire du grand rectangle.
:::

` + AIRE + r`

En une fois : largeur $k$, longueur $a + b$, donc $k(a + b)$. En deux morceaux : $ka + kb$. C'est la même aire.

:::propriete Distributivité
Pour tous les nombres $k$, $a$ et $b$ :
$$\begin{gathered} k(a + b) = ka + kb \\ k(a - b) = ka - kb \end{gathered}$$
:::

:::definition Dans les deux sens
**Développer**, c'est transformer un produit en somme ou en différence. **Factoriser**, c'est faire le contraire.
:::

:::exemple Développer
• $5(x + 8) = 5 \times x + 5 \times 8 = 5x + 40$
• $4(3x - 2) = 4 \times 3x - 4 \times 2 = 12x - 8$
:::

:::exemple Factoriser
On cherche un nombre qui multiplie **tous** les termes : c'est le facteur commun.
• $8x + 20 = 4 \times 2x + 4 \times 5 = 4(2x + 5)$
• $3x + 3 = 3 \times x + 3 \times 1 = 3(x + 1)$
:::

La factorisation est **complète** quand les nombres de la parenthèse n'ont plus de diviseur commun autre que $1$. Ainsi, $8x + 20 = 2(4x + 10)$ est juste, mais pas complet.`
      },
      {
        title: '7. Le signe = et les égalités à tester',
        content: r`:::idee
Le signe $=$ ne veut pas dire « ça donne ». Il dit que les deux côtés sont le **même nombre**.
:::

Ces deux côtés s'appellent les **membres** de l'égalité.

:::attention Le signe = n'est pas une flèche
Pour « multiplier $6$ par $3$, puis ajouter $4$ », on n'écrit pas « $6 \times 3$ = $18 + 4$ = $22$ », car $6 \times 3$ n'est pas égal à $22$. On écrit $6 \times 3 = 18$, puis $18 + 4 = 22$.
:::

:::methode Tester une égalité
On remplace la lettre par le nombre. On calcule chaque membre **séparément**. On compare.
:::

:::exemple L'égalité $5x = 2x + 6$
• Avec $x = 2$, on trouve $5 \times 2 = 10$ et $2 \times 2 + 6 = 10$. Elle est vraie.
• Avec $x = 4$, on trouve $5 \times 4 = 20$ et $2 \times 4 + 6 = 14$. Elle est fausse.
:::

Certaines égalités sont vraies pour tous les nombres, comme $2(x + 1) = 2x + 2$. D'autres ne le sont que pour certains nombres.`
      },
      {
        title: '8. Résoudre une équation',
        content: r`:::definition Équation, inconnue, solution
Une **équation** est une égalité où l'on cherche la valeur d'une lettre, l'**inconnue**. Une **solution** est un nombre qui rend l'égalité vraie. **Résoudre**, c'est trouver toutes les solutions.
:::

Cette balance est en équilibre : $x + 3 = 8$.

` + BALANCE + r`

On enlève $3$ kg de chaque côté : elle reste en équilibre. La boîte pèse donc $8 - 3 = 5$ kg.

:::propriete L'opération inverse
On défait ce qui a été fait à $x$ avec l'opération inverse.

| Équation | Opération inverse | Solution |
|---|---|---|
| $x + 7 = 12$ | soustraire $7$ | $12 - 7 = 5$ |
| $x - 4 = 9$ | ajouter $4$ | $9 + 4 = 13$ |
| $6x = 15$ | diviser par $6$ | $15 \div 6 = 2{,}5$ |
| $\dfrac{x}{3} = 8$ | multiplier par $3$ | $8 \times 3 = 24$ |
:::

:::exemple Quand le second membre est nul
• $8x = 0$ donne $x = 0 \div 8 = 0$.
• $x + 6 = 0$ donne $x = 0 - 6 = -6$ : l'opposé de $6$.
:::

:::question Pour $4x = 12$, faut-il calculer $12 - 4$ ?
Non. Le nombre $x$ est **multiplié** par $4$ : on divise, $x = 12 \div 4 = 3$.
:::

:::remarque Pour aller plus loin (4e)
• $5x + 2 = 17$ : on soustrait $2$ à chaque membre, $5x = 15$. On divise par $5$ : $x = 3$.
• $6x - 4 = 2x + 8$ : on soustrait $2x$ à chaque membre, $4x - 4 = 8$. On ajoute $4$, d'où $4x = 12$ et $x = 3$.
:::`
      },
      {
        title: '9. Conjecturer, réfuter, démontrer',
        content: r`:::definition Trois mots pour raisonner
• Une **conjecture** est une phrase qui semble vraie après quelques essais (à la main, au tableur, avec Scratch). Elle n'est pas encore prouvée.
• Un **contre-exemple** est un cas où la phrase est fausse. Un seul suffit pour la **réfuter**.
• **Démontrer**, c'est prouver qu'elle est vraie dans **tous** les cas.
:::

:::exemple Réfuter
« Pour tout nombre $x$, $x^2$ est plus grand que $x$. » C'est vrai pour $2$, $3$ et $10$. Mais pour $x = 0{,}5$, on a $x^2 = 0{,}25$ : c'est plus petit. La phrase est fausse.
:::

:::propriete Écrire un entier avec une lettre
Ici, $n$ désigne un entier.
• Un nombre pair s'écrit $2n$, un nombre impair $2n + 1$.
• Un multiple de $5$ s'écrit $5n$.
• Des entiers consécutifs (qui se suivent) s'écrivent $n$, $n + 1$, $n + 2$…
:::

:::exemple Démontrer
La somme de deux entiers consécutifs est toujours impaire. On note $n$ le premier ; le suivant est $n + 1$.
$$n + (n + 1) = 2n + 1$$
C'est l'écriture d'un nombre impair, quel que soit $n$.
:::

:::question Le tour du début : pourquoi marche-t-il toujours ?
On note $x$ le nombre pensé : $2(x + 6) - 12 = 2x + 12 - 12 = 2x$. Le résultat est toujours le double de $x$.
:::

:::attention
Pour deux nombres pairs quelconques, on prend deux lettres : $2n$ et $2p$. Avec $2n$ deux fois, ils seraient égaux.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Trouver la formule d\'un motif',
        example: r`Un motif a $7$ allumettes à l'étape $1$. On en ajoute $4$ à chaque étape. Combien y en a-t-il à l'étape $n$ ? À quelle étape y en a-t-il $43$ ?`,
        steps: [
          r`**Repérer ce qui s'ajoute.** On ajoute $4$ à chaque étape : à l'étape $n$, il y a $n$ groupes de $4$, soit $4n$.`,
          r`**Trouver ce qui ne change pas.** À l'étape $1$, il y a $7 - 4 = 3$ allumettes fixes.`,
          r`**Écrire la formule et contrôler.** La formule est $4n + 3$. À l'étape $2$, elle donne $4 \times 2 + 3 = 11$, et $7 + 4 = 11$.`,
          r`**Chercher une étape.** On retire la partie fixe : $43 - 3 = 40$. Puis $40 \div 4 = 10$ : c'est l'étape $10$.`
        ]
      },
      {
        title: 'Méthode : Calculer la valeur d\'une expression',
        example: r`Calculer $B = 3a^2 - 4a + 2$ pour $a = 6$.`,
        steps: [
          r`**Réécrire les signes $\times$ et remplacer.** $B = 3 \times 6^2 - 4 \times 6 + 2$.`,
          r`**Calculer le carré.** $6^2 = 36$. Seul $a$ est au carré, pas $3a$.`,
          r`**Calculer les produits.** $B = 108 - 24 + 2$.`,
          r`**Finir de gauche à droite.** $B = 84 + 2 = 86$.`
        ]
      },
      {
        title: 'Méthode : Réduire une expression',
        example: r`Réduire $C = 5x + 7 + 2x - 3$.`,
        steps: [
          r`**Repérer les deux sortes de termes.** Avec $x$ : $5x$ et $2x$. Nombres seuls : $+7$ et $-3$.`,
          r`**Regrouper chaque sorte.** $5x + 2x = 7x$ et $7 - 3 = 4$.`,
          r`**Conclure.** $C = 7x + 4$. On s'arrête là.`,
          r`**Contrôler avec un nombre.** Pour $x = 1$, on trouve $5 + 7 + 2 - 3 = 11$ et $7 + 4 = 11$.`
        ]
      },
      {
        title: 'Méthode : Développer, puis réduire',
        example: r`Développer et réduire $D = 3(x + 5) + 4x$.`,
        steps: [
          r`**Multiplier chaque terme de la parenthèse.** $3(x + 5) = 3 \times x + 3 \times 5 = 3x + 15$.`,
          r`**Réduire.** $D = 3x + 15 + 4x = 7x + 15$.`,
          r`**Contrôler avec un nombre.** Pour $x = 1$, on trouve $3 \times 6 + 4 = 22$ et $7 + 15 = 22$.`
        ]
      },
      {
        title: 'Méthode : Factoriser avec l\'aire de rectangles accolés',
        example: r`Factoriser complètement $14x + 21$.`,
        steps: [
          r`**Chercher le plus grand facteur commun.** $14x = 7 \times 2x$ et $21 = 7 \times 3$.`,
          r`**Imaginer les rectangles.** Deux rectangles de largeur $7$ et de longueurs $2x$ et $3$, côte à côte, forment un rectangle de longueur $2x + 3$.`,
          r`**Écrire le produit.** $14x + 21 = 7(2x + 3)$.`,
          r`**Contrôler en développant.** $7(2x + 3) = 14x + 21$. Et $2$ et $3$ n'ont plus de diviseur commun autre que $1$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une somme, une différence ou un produit',
        example: r`Quelle est la nature de $A = 5(x - 2) + 1$ ?`,
        steps: [
          r`**Suivre le calcul.** On soustrait $2$ à $x$, on multiplie par $5$, puis on ajoute $1$.`,
          r`**Regarder la dernière opération.** C'est une addition.`,
          r`**Conclure.** $A$ est une somme, de termes $5(x - 2)$ et $1$.`
        ]
      },
      {
        title: 'Méthode : Tester si un nombre est solution d\'une égalité',
        example: r`Le nombre $4$ est-il solution de $3x + 1 = 5x - 7$ ?`,
        steps: [
          r`**Calculer le membre de gauche.** $3 \times 4 + 1 = 13$.`,
          r`**Calculer le membre de droite.** $5 \times 4 - 7 = 13$.`,
          r`**Comparer et conclure.** Les deux membres sont égaux : $4$ est solution.`
        ]
      },
      {
        title: 'Méthode : Trouver une inconnue avec l\'opération inverse',
        example: r`Résoudre $8x = 20$, puis $x - 1{,}4 = 3$.`,
        steps: [
          r`**Dire ce qui arrive à $x$.** Dans $8x = 20$, il est multiplié par $8$.`,
          r`**Faire l'opération inverse.** On divise : $x = 20 \div 8 = 2{,}5$. On contrôle : $8 \times 2{,}5 = 20$.`,
          r`**Recommencer avec l'autre équation.** On enlève $1{,}4$ à $x$, donc on ajoute : $x = 3 + 1{,}4 = 4{,}4$. On contrôle : $4{,}4 - 1{,}4 = 3$.`
        ]
      },
      {
        title: 'Méthode : Traduire un problème par une équation',
        example: r`Cinq places de cinéma identiques coûtent $32{,}50$ €. Quel est le prix d'une place ?`,
        steps: [
          r`**Nommer l'inconnue.** On note $x$ le prix d'une place, en euros.`,
          r`**Traduire la phrase.** Cinq places coûtent $5x$, donc $5x = 32{,}5$.`,
          r`**Résoudre.** $x = 32{,}5 \div 5 = 6{,}5$.`,
          r`**Conclure.** Une place coûte $6{,}50$ €. On contrôle : $5 \times 6{,}5 = 32{,}5$.`
        ]
      },
      {
        title: 'Méthode : Démontrer ou réfuter une affirmation',
        example: r`La somme de cinq entiers consécutifs est-elle toujours un multiple de $5$ ?`,
        steps: [
          r`**Essayer.** $1 + 2 + 3 + 4 + 5 = 15$ et $4 + 5 + 6 + 7 + 8 = 30$. Pas de contre-exemple : on essaie de démontrer.`,
          r`**Écrire avec une lettre.** Les nombres sont $n$, $n + 1$, $n + 2$, $n + 3$ et $n + 4$.`,
          r`**Réduire, puis factoriser.** La somme est $5n + 10 = 5(n + 2)$.`,
          r`**Conclure.** C'est $5$ fois un entier : la somme est toujours un multiple de $5$.`
        ]
      },
      {
        title: 'Méthode : Résoudre $ax + b = c$ (pour aller plus loin, étudié en 4e)',
        example: r`Trouver la valeur de $x$ telle que $4x + 3 = 31$.`,
        steps: [
          r`**Soustraire $3$ aux deux membres.** $4x = 31 - 3 = 28$.`,
          r`**Diviser les deux membres par $4$.** $x = 28 \div 4 = 7$.`,
          r`**Contrôler.** $4 \times 7 + 3 = 28 + 3 = 31$.`
        ]
      }
    ],
    traps: [
      r`$4x + 2$ n'est pas égal à $6x$ : on ne regroupe pas des $x$ avec un nombre seul.`,
      r`$x + x = 2x$, mais $x \times x = x^2$.`,
      r`Dans $5x^2$, seul $x$ est au carré. Pour $x = 2$ : $5 \times 4 = 20$, et non $10^2$.`,
      r`$6(x + 2)$ n'est pas égal à $6x + 2$ : le $6$ multiplie aussi le $2$. On trouve $6x + 12$.`,
      r`En factorisant $7x + 7$, on n'oublie pas le $1$ : $7x + 7 = 7(x + 1)$.`,
      r`Le signe $=$ n'annonce pas l'étape suivante : il relie deux nombres égaux.`,
      r`Dix exemples ne prouvent pas qu'une phrase est toujours vraie.`
    ],
    recap: [
      r`$5x$ veut dire $5 \times x$, et $x^2$ veut dire $x \times x$.`,
      r`**Calculer une valeur** : remettre les signes $\times$, remplacer la lettre, respecter les priorités.`,
      r`La **dernière opération** donne le nom : somme, différence ou produit.`,
      r`**Réduire** : les $x$ avec les $x$, les nombres avec les nombres.`,
      r`**Développer** : $k(a + b) = ka + kb$. **Factoriser** : la même égalité, lue de droite à gauche.`,
      r`**Tester une égalité** : calculer chaque membre séparément, puis comparer.`,
      r`**Résoudre** $x + b = c$ ou $ax = c$ : faire l'opération inverse, puis contrôler.`,
      r`Un **contre-exemple** réfute. Un calcul avec des lettres démontre.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
