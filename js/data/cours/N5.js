/**
 * Cours N5 : arithmétique et nombres premiers. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, cercle } = window.MathsGenerators.atelierFigures;

  // Crible d'Ératosthène : chaque nombre barré l'est de la couleur du premier nombre premier qui le divise
  const COULEUR = { 2: C.vert, 3: C.orange, 5: C.violet, 7: C.rouge };
  let cases = '';
  for (let n = 1; n <= 100; n++) {
    const x = (n - 1) % 10 * 32, y = Math.floor((n - 1) / 10) * 32, p = [2, 3, 5, 7].find((d) => n % d === 0);
    const premier = n > 1 && (!p || p === n);
    cases += rect(x, y, 32, 32, Object.assign({ c: C.gris, w: 0.8 }, premier ? { fond: C.bleu, f: 0.3 } : {}))
      + (premier ? '' : L(x + 6, y + 27, x + 26, y + 5, { c: p ? COULEUR[p] : C.encre, w: 1.8 }))
      + T(x + 16, y + 21, n, premier ? { t: 15, g: 800 } : { t: 13, g: 500 });
  }
  const CRIBLE = fig('Tableau des nombres de 1 à 100, dix par ligne. 1 est barré. Sont barrés aussi, d\'une couleur différente, les multiples de 2, puis de 3, de 5 et de 7, sauf ces quatre nombres. Les 25 nombres non barrés, sur fond bleu, sont 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89 et 97.',
    cases + T(0, 345, 'Barrés : multiples de', { a: 'start', t: 13 })
    + [2, 3, 5, 7].map((p, i) => L(168 + 38 * i, 347, 180 + 38 * i, 335, { c: COULEUR[p], w: 2.4 }) + T(190 + 38 * i, 345, p, { t: 14, g: 700 })).join(''));

  // Arbres des facteurs de 90 et 54 : en vert, ce qui est commun
  const arbre = (x, n, enfants, feuilles) => enfants.map((e, i) => {
    const X = x + (i ? 42 : -42);
    return L(x, 7, X, 38, { c: C.gris, w: 1.8 }) + feuilles[i].map(([f, commun], j) => {
      const Y = X + (j ? 21 : -21), c = commun ? C.vert : C.bleu;
      return L(X, 64, Y, 92, { c: C.gris, w: 1.8 }) + cercle(Y, 106, 14, { fond: c, f: 0.22, c }) + T(Y, 111, f, { t: 15 });
    }).join('') + T(X, 57, e, { t: 16 });
  }).join('') + T(x, 0, n, { t: 18, g: 800 });
  const ARBRES = fig('Deux arbres de facteurs. 90 se partage en 9 et 10 ; 9 en 3 et 3 ; 10 en 2 et 5. 54 se partage en 6 et 9 ; 6 en 2 et 3 ; 9 en 3 et 3. Les nombres premiers, au bout des branches, sont entourés. En vert, ceux qui sont dans les deux arbres : 2, 3 et 3. En bleu, les autres : 5 pour 90, et 3 pour 54.',
    arbre(77, 90, [9, 10], [[[3, 1], [3, 1]], [[2, 1], [5, 0]]]) + arbre(250, 54, [6, 9], [[[2, 1], [3, 1]], [[3, 1], [3, 0]]]));

  // Carrelage d'un plateau de 40 sur 24 : carreaux de 10 (à couper), carreaux de 8 (juste)
  const u = 3.5;
  const carreaux = (x, c) => {
    let s = '';
    for (let j = 0; j * c < 24; j++) for (let i = 0; i * c < 40; i++) {
      const h = Math.min(c, 24 - j * c), coupe = h < c;
      s += rect(x + i * c * u, j * c * u, c * u, h * u, { fond: coupe ? C.rouge : C.bleu, f: coupe ? 0.35 : (i + j) % 2 ? 0.12 : 0.3, c: coupe ? C.rouge : C.bleu, w: 1.6 });
    }
    return s + T(x + 20 * u, -9, '40 cm', { t: 13 });
  };
  const CARRELAGE = fig('Deux plateaux de 40 cm sur 24 cm. À gauche, des carreaux de 10 cm : deux rangées de 4 carreaux, puis, en rouge, une rangée de carreaux coupés, de 4 cm de haut. À droite, des carreaux de 8 cm : trois rangées de 5 carreaux entiers.',
    carreaux(0, 10) + carreaux(186, 8) + T(163, 12 * u + 5, '24 cm', { t: 13 })
    + T(20 * u, 24 * u + 19, 'carreaux de 10 cm', { t: 13 }) + T(186 + 20 * u, 24 * u + 19, 'carreaux de 8 cm', { t: 13 }));

  // Deux feux : toutes les 6 s et toutes les 8 s
  const s0 = 11.4;
  const feux = (pas, y, yn, c) => { let s = L(0, y, 26 * s0, y, { c, w: 1.6 }); for (let t = 0; t <= 24; t += pas) s += cercle(t * s0, y, 6, { fond: c, f: 1, c }) + T(t * s0, yn, t, { t: 14, c, h: 1 }); return s; };
  const FEUX = fig('Frise du temps, de 0 à 24 secondes. En haut, le feu bleu s\'allume à 0, 6, 12, 18 et 24 secondes. En bas, le feu orange s\'allume à 0, 8, 16 et 24 secondes. Deux traits verticaux verts relient les feux à 0 et à 24 : ils s\'allument alors ensemble.',
    L(0, 0, 0, 40, { c: C.vert, w: 3 }) + L(24 * s0, 0, 24 * s0, 40, { c: C.vert, w: 3 }) + feux(6, 0, -14, C.bleu) + feux(8, 40, 64, C.orange)
    + T(12 * s0, 88, 'temps en secondes', { t: 12, c: C.gris }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['N5'] || {};
  window.MATHS_COURSES['N5'] = {
    title: 'N5 : Arithmétique et Nombres premiers',
    domain: 'Nombres et Calculs',
    intro: r`Une fleuriste a $90$ roses et $54$ lys. Elle veut faire des bouquets **tous identiques**, sans fleur de reste. Avec $6$ bouquets, cela marche : $15$ roses et $9$ lys dans chacun. Peut-elle en faire plus ?

**La question du chapitre :** comment trouver, sans tout essayer, le plus grand partage possible, ou le premier moment où deux signaux se retrouvent ?`,
    prerequis: [
      { id: '6N5', pour: 'poser une division euclidienne, reconnaître un multiple' },
      { id: '4N3', pour: 'écrire un produit répété avec un exposant' },
      { id: '4N2', pour: 'simplifier une fraction' }
    ],
    objectives: [
      'Reconnaître un multiple, un diviseur.',
      'Utiliser les critères par 2, 3, 5, 9 et 10.',
      'Reconnaître un nombre premier jusqu\'à 100.',
      'Décomposer un entier en produit de facteurs premiers.',
      'Rendre une fraction irréductible.',
      'Résoudre un problème de partage ou de rencontre.'
    ],
    keyPoints: [
      {
        title: '1. Multiples et diviseurs : quand le reste est nul',
        content: r`:::definition Division euclidienne
Diviser l'entier $a$ par l'entier $b$ (positifs, $b$ non nul), c'est trouver deux entiers, le **quotient** $q$ et le **reste** $r$ :

$$a = b \times q + r$$

avec $0 \leqslant r < b$ : le reste est plus petit que $b$.

Si $r = 0$, $a$ est **divisible** par $b$ : $a$ est un **multiple** de $b$, et $b$ un **diviseur** de $a$.
:::

:::exemple
• $50 = 8 \times 6 + 2$ : avec $50$ élèves, on forme $6$ équipes de $8$, et il en reste $2$.
• Diviseurs de $40$ : on cherche les produits, jusqu'à ce qu'ils se répètent : $1 \times 40$, $2 \times 20$, $4 \times 10$, $5 \times 8$. Ce sont donc $1$, $2$, $4$, $5$, $8$, $10$, $20$ et $40$.
:::

:::question $24$ est-il un multiple ou un diviseur de $6$ ?
Un multiple : $24 = 6 \times 4$. C'est $6$ qui est un diviseur de $24$.
:::`
      },
      {
        title: '2. Les critères : répondre sans poser la division',
        content: r`| Divisible par | On regarde |
| --- | --- |
| $2$ | chiffre des unités : $0$, $2$, $4$, $6$ ou $8$ |
| $5$ | chiffre des unités : $0$ ou $5$ |
| $10$ | chiffre des unités : $0$ |
| $3$ | **somme des chiffres** : multiple de $3$ |
| $9$ | **somme des chiffres** : multiple de $9$ |
| $4$ | (pour aller plus loin) les deux derniers chiffres forment un multiple de $4$ |

:::exemple
$4\,635$ finit par $5$ : il est divisible par $5$, pas par $2$ ni par $10$. Comme $4 + 6 + 3 + 5 = 18$, il est aussi divisible par $3$ et par $9$.
:::

:::demonstration D'où vient le critère par 9 ? (sur un exemple)
$475 = 4 \times 99 + 7 \times 9 + (4 + 7 + 5)$, car $100 = 99 + 1$ et $10 = 9 + 1$. Les deux produits sont des multiples de $9$ et de $3$ : tout dépend de $4 + 7 + 5$. L'idée marche pour tout entier.
:::`
      },
      {
        title: '3. Un nombre premier a exactement deux diviseurs',
        content: r`:::definition Nombre premier
C'est un entier positif qui a **exactement deux** diviseurs : $1$ et lui-même.
:::

• $7$ est premier ; $15 = 3 \times 5$ ne l'est pas.
• $1$ n'est pas premier : il n'a qu'**un seul** diviseur. $0$ non plus : il en a une infinité.
• $2$ est le seul nombre premier pair.

` + CRIBLE + r`

C'est le **crible d'Ératosthène** : on barre $1$, puis les multiples de $2$, $3$, $5$ et $7$, sauf ces quatre nombres. Les $25$ nombres sur fond bleu sont premiers.

:::idee Pourquoi s'arrêter à 7 ?
Si un nombre plus petit que $100$ est un produit de deux entiers autres que $1$, l'un est plus petit que $10$, car $10 \times 10 = 100$. Il est donc multiple de $2$, $3$, $5$ ou $7$ : le nombre est déjà barré.
:::

:::question $57$ est impair : est-il premier ?
Non : $5 + 7 = 12$, donc $3$ divise $57$. Jusqu'à $100$, on essaie $2$, $3$, $5$ **et** $7$ avant de conclure.
:::`
      },
      {
        title: '4. Décomposer jusqu\'aux nombres premiers',
        content: r`:::propriete Décomposition (admise)
Tout entier plus grand que $1$ est premier, ou s'écrit comme un produit de nombres premiers. Cette décomposition est **unique**, à l'ordre près.
:::

` + ARBRES + r`

On partage chaque nombre en un produit, jusqu'aux nombres premiers (en vert, les facteurs communs) :

$$90 = 2 \times 3^2 \times 5 \qquad 54 = 2 \times 3^3$$

:::exemple Sans arbre
On divise par $2$ tant que c'est possible, puis par $3$, par $5$… :
$90 = 2 \times 45 = 2 \times 3 \times 15 = {2 \times 3 \times 3 \times 5}$.
:::

Les diviseurs de $90$ s'y lisent : $15 = 3 \times 5$ en est un ; $4 = 2 \times 2$ non, car il n'y a qu'un facteur $2$.`
      },
      {
        title: '5. Partager sans reste : le plus grand diviseur commun',
        content: r`Le nombre de bouquets doit diviser $90$ **et** $54$ : c'est un **diviseur commun**. On cherche le plus grand.

:::propriete
Le plus grand diviseur commun est le produit de tous les facteurs premiers **communs** aux deux décompositions, répétitions comprises. S'il n'y en a aucun, c'est $1$.
:::

:::exemple Les bouquets
En vert dans les arbres : $2$, $3$ et $3$. On fait au plus $2 \times 3 \times 3 = 18$ bouquets, avec $90 \div 18 = 5$ roses et $54 \div 18 = 3$ lys dans chacun.
:::

Carreler un plateau sans découpe est le même problème :

` + CARRELAGE + r`

À gauche, $10$ ne divise pas $24$ : il faut couper. À droite, $8$ est le plus grand diviseur commun de $40$ et $24$ : on pose $5 \times 3 = 15$ carreaux.`
      },
      {
        title: '6. Rendre une fraction irréductible',
        content: r`Une fraction est **irréductible** quand son numérateur et son dénominateur n'ont aucun facteur premier commun.

:::exemple
$$\frac{54}{90} = \frac{2 \times 3 \times 3 \times 3}{2 \times 3 \times 3 \times 5} = \frac{3}{5}$$

On a divisé en haut et en bas par $18$, le plus grand diviseur commun : une étape suffit.
:::

:::question $\dfrac{54}{90} = \dfrac{27}{45}$ : est-ce terminé ?
Non : $9$ divise encore $27$ et $45$.
:::`
      },
      {
        title: '7. Se retrouver : le plus petit multiple commun',
        content: r`Un feu bleu s'allume toutes les $6$ s, un feu orange toutes les $8$ s. Ils s'allument ensemble à l'instant $0$.

` + FEUX + r`

Ils se retrouvent à $24$ s : c'est le **plus petit multiple commun** non nul de $6$ et $8$.

:::methode
Écrire les multiples du **plus grand** nombre, jusqu'au premier qui est aussi un multiple de l'autre : $8$ non, $16$ non, $24 = 6 \times 4$ oui.
:::

:::exemple Un engrenage
Une roue de $12$ dents entraîne une roue de $18$ dents. Les deux dents qui se touchent se retrouvent après le passage de $36$ dents : $3$ tours de la petite roue, $2$ de la grande.
:::

:::question Suffit-il de multiplier $6$ par $8$ ?
Non : $48$ est un multiple commun, mais $24$ aussi.
:::`
      },
      {
        title: '8. Partage ou rencontre : choisir le bon outil',
        content: r`| On veut… | On cherche… |
| --- | --- |
| partager **sans reste**, carreler sans découpe | un **diviseur** commun, au plus égal à chaque nombre |
| se retrouver **en même temps** | un **multiple** commun, au moins égal à chaque nombre |

:::remarque Pour aller plus loin
Plus tard, on note PGCD le plus grand diviseur commun, PPCM le plus petit multiple commun.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Rendre une fraction irréductible',
        example: r`Rendre $\dfrac{132}{210}$ irréductible.`,
        steps: [
          r`**Décomposer.** $132 = 2 \times 2 \times 3 \times 11$ et $210 = 2 \times 3 \times 5 \times 7$.`,
          r`**Supprimer les facteurs communs.** On enlève un $2$ et un $3$, en haut et en bas.`,
          r`**Multiplier ce qui reste.** $\dfrac{132}{210} = \dfrac{2 \times 11}{5 \times 7} = \dfrac{22}{35}$.`,
          r`**Contrôler.** $22$ et $35$ n'ont aucun facteur premier commun : c'est terminé.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème de partage',
        example: r`On a $140$ bouteilles d'eau et $105$ barres de céréales. Combien de sacs identiques peut-on faire au plus, sans reste ? Que contient chacun ?`,
        steps: [
          r`**Choisir l'outil.** Le nombre de sacs doit diviser $140$ et $105$ : on cherche leur plus grand diviseur commun.`,
          r`**Décomposer.** $140 = 2 \times 2 \times 5 \times 7$ et $105 = 3 \times 5 \times 7$.`,
          r`**Multiplier les facteurs communs.** $5 \times 7 = 35$ : on fait $35$ sacs.`,
          r`**Calculer le contenu.** $140 \div 35 = 4$ bouteilles et $105 \div 35 = 3$ barres.`,
          r`**Contrôler.** $4$ et $3$ n'ont aucun facteur premier commun : on ne peut pas faire plus de sacs.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème de rencontre',
        example: r`Deux cyclistes partent ensemble et tournent sur une piste. L'un fait un tour en $80$ s, l'autre en $100$ s. Quand repasseront-ils ensemble au départ ?`,
        steps: [
          r`**Choisir l'outil.** L'un repasse à chaque multiple de $80$ s, l'autre de $100$ s : on cherche le plus petit multiple commun.`,
          r`**Écrire les multiples du plus grand.** $100$, $200$ et $300$ ne sont pas des multiples de $80$, mais $400 = 80 \times 5$.`,
          r`**Répondre.** $400 = 60 \times 6 + 40$ : au bout de $6$ min $40$ s.`,
          r`**Contrôler.** $400 \div 80 = 5$ tours et $400 \div 100 = 4$ tours : deux nombres entiers.`
        ]
      }
    ],
    traps: [
      r`**Dire que $1$ est premier.** Il n'a qu'un seul diviseur.`,
      r`**Croire qu'un nombre impair est premier.** $77 = 7 \times 11$ ne l'est pas.`,
      r`**Tester $3$ ou $9$ sur le dernier chiffre.** $43$ n'est pas divisible par $3$, car $4 + 3 = 7$.`,
      r`**S'arrêter trop tôt.** $24 = 4 \times 6$, mais $4$ et $6$ ne sont pas premiers : $24 = 2^3 \times 3$.`,
      r`**Choisir l'outil au hasard.** On partage : un diviseur. On se retrouve : un multiple.`
    ],
    recap: [
      r`Si $a = b \times q$, $a$ est un multiple de $b$, et $b$ un diviseur de $a$.`,
      r`Critères : chiffre des unités pour $2$, $5$ et $10$ ; somme des chiffres pour $3$ et $9$.`,
      r`Un nombre premier a exactement deux diviseurs. Jusqu'à $30$ : $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$ et $29$.`,
      r`**Partager** : plus grand diviseur commun, le produit des facteurs premiers communs.`,
      r`**Se retrouver** : plus petit multiple commun, parmi les multiples du plus grand.`,
      r`Fraction irréductible : plus aucun facteur premier commun.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
