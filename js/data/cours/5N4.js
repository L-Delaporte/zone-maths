/**
 * Cours 5N4 : carré et cube d'un nombre. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, L, T, polygone, cercle, cote } = window.MathsGenerators.atelierFigures;
  const range = (n) => Array.from({ length: n }, (_, k) => k);
  /** Quadrillage de l lignes et c colonnes, carreaux de côté u */
  const carreaux = (x, y, l, c, u, fond) => range(l).map((i) => range(c).map((j) => rect(x + j * u, y + i * u, u, u, { fond, w: 1.3 })).join('')).join('');

  const DEUX = fig('À gauche, 5 rangées de 5 carreaux bleus : 25 carreaux, c\'est 5 au carré. À droite, 2 rangées de 5 carreaux orange : 10 carreaux, c\'est 5 fois 2.',
    carreaux(0, 0, 5, 5, 24, C.bleu) + T(60, 142, '5² = 5 × 5 = 25', { c: C.bleu, g: 700 }) + carreaux(180, 72, 2, 5, 24, C.orange) + T(240, 142, '5 × 2 = 10', { c: C.orange, g: 700 }));

  /** Cube de 5 petits cubes d'arête, la couche du dessus en bleu */
  const CUBE = (() => {
    const n = 5, u = 26, d = 11, P = (x, y, z) => [x * u + z * d, y * u - z * d];
    let s = '';
    range(n).forEach((i) => range(n).forEach((j) => {
      s += polygone([P(j, i, 0), P(j + 1, i, 0), P(j + 1, i + 1, 0), P(j, i + 1, 0)], { fond: i ? C.gris : C.bleu, w: 1.2 })
        + polygone([P(j, 0, i), P(j + 1, 0, i), P(j + 1, 0, i + 1), P(j, 0, i + 1)], { fond: C.bleu, w: 1.2 })
        + polygone([P(n, i, j), P(n, i, j + 1), P(n, i + 1, j + 1), P(n, i + 1, j)], { fond: i ? C.gris : C.bleu, w: 1.2 });
    }));
    return fig('Grand cube formé de petits cubes, 5 le long de chaque arête. La couche du dessus est en bleu : elle contient 5 rangées de 5 petits cubes. Il y a 5 couches en tout.',
      s + T(206, -20, '1 couche :', { a: 'start', c: C.bleu, g: 700 }) + T(206, 0, '5 × 5 = 25', { a: 'start', c: C.bleu, g: 700 }) + T(206, 76, '5 couches', { a: 'start', g: 700 }));
  })();

  const CENTIEMES = fig('Grand carré de côté 1, partagé en 10 lignes et 10 colonnes, soit 100 petits carreaux. Dans un coin, un carré bleu de côté 0,3 contient 3 lignes de 3 carreaux.',
    range(10).map((i) => range(10).map((j) => rect(j * 17, i * 17, 17, 17, { fond: i > 6 && j < 3 ? C.bleu : undefined, f: 0.45, w: 0.8, c: C.gris })).join('')).join('')
    + rect(0, 0, 170, 170, { w: 2 }) + rect(0, 119, 51, 51, { w: 2, c: C.bleu }) + cote([0, 170], [51, 170], '0,3', [25, 100], { c: C.bleu }) + cote([0, 119], [0, 170], '0,3', [60, 140], { c: C.bleu }) + cote([170, 0], [170, 170], '1', [80, 80]));

  const SOMME = fig('Carré de côté 5 + 2 partagé en quatre morceaux. En haut à gauche, un carré bleu de côté 5, d\'aire 25. En bas à droite, un carré vert de côté 2, d\'aire 4. Les deux autres morceaux sont des rectangles orange de 5 sur 2, d\'aire 10 chacun.',
    rect(0, 0, 120, 120, { fond: C.bleu }) + rect(120, 0, 48, 120, { fond: C.orange }) + rect(0, 120, 120, 48, { fond: C.orange }) + rect(120, 120, 48, 48, { fond: C.vert })
    + T(60, 65, '25', { g: 700 }) + T(144, 65, '10', { g: 700 }) + T(60, 149, '10', { g: 700 }) + T(144, 149, '4', { g: 700 })
    + cote([0, 0], [120, 0], '5', [60, 60]) + cote([120, 0], [168, 0], '2', [144, 60]) + cote([0, 0], [0, 120], '5', [60, 60]) + cote([0, 120], [0, 168], '2', [60, 144]));

  const ARBRE = (() => {
    const X = (k, i) => 128 * (2 * i + 1) / 2 ** k, Y = (k) => 46 * k, c = [C.encre, C.bleu, C.orange, C.vert];
    let traits = '', points = '';
    range(4).forEach((k) => {
      range(2 ** k).forEach((i) => { points += cercle(X(k, i), Y(k), 7, { fond: c[k], f: 1, c: c[k] }); if (k) traits += L(X(k - 1, Math.floor(i / 2)), Y(k - 1), X(k, i), Y(k), { c: C.gris, w: 1.5 }); });
      points += T(276, Y(k) + 5, 2 ** k, { a: 'start', c: c[k], g: 700 });
    });
    return fig('Arbre qui double. En haut, 1 bactérie. Elle en donne 2, puis chacune en donne 2 : il y en a 4, puis 8.', traits + points);
  })();

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['5N4'] || {};
  window.MATHS_COURSES['5N4'] = {
    title: '5N4 : Puissances (carré et cube d\'un nombre)',
    domain: 'Nombres et Calculs',
    intro: r`On range de petits cubes dans une grande boîte cubique. On peut en aligner $5$ sur chaque arête. Combien de petits cubes la boîte contient-elle : $15$, $25$ ou $125$ ?

**La question du chapitre :** comment écrire et calculer un produit où le même nombre se répète ?`,
    prerequis: [
      { id: '6N4', pour: 'multiplier des nombres décimaux' },
      { id: '5N1', pour: 'calculer dans le bon ordre' }
    ],
    objectives: [
      'Comprendre les écritures $a^2$ (carré) et $a^3$ (cube).',
      'Connaître par cœur les carrés de $0$ à $12$ et le cube de $10$.',
      'Écrire un nombre comme un carré ou un cube.',
      'Calculer le carré ou le cube d\'un nombre décimal.',
      'Calculer une expression avec des carrés et des cubes, y compris pour une valeur donnée de la lettre.'
    ],
    keyPoints: [
      {
        title: '1. Le carré d\'un nombre',
        content: r`:::definition
Le **carré** d'un nombre $a$ est le produit de **deux** facteurs égaux à $a$ :
$$a^2 = a \times a$$
On lit « $a$ au carré ». **Élever** $a$ **au carré**, c'est calculer $a^2$. Dans $a^2$, le nombre $a$ est la **base** et $2$ est l'**exposant**.
:::

:::exemple Carré ou double ?

` + DEUX + r`

À gauche, un vrai carré : $5$ rangées de $5$ carreaux. À droite, seulement $2$ rangées de $5$ : c'est le **double** de $5$.
:::

L'aire d'un carré de côté $c$ est donc $c^2$. Un carré de côté $5$ cm a une aire de $25$ cm² (centimètres carrés).

:::question $9^2$ est-il égal à $18$ ?
Non. $9^2 = 9 \times 9 = 81$. Le nombre $18$ est le double de $9$. L'exposant n'est pas un facteur : il **compte** les facteurs.
:::`
      },
      {
        title: '2. Le cube d\'un nombre',
        content: r`:::definition
Le **cube** d'un nombre $a$ est le produit de **trois** facteurs égaux à $a$ :
$$a^3 = a \times a \times a$$
On lit « $a$ au cube ». Les carrés et les cubes sont des **puissances**.
:::

:::exemple La grande boîte

` + CUBE + r`

Une couche contient $5 \times 5 = 25$ petits cubes. Il y a $5$ couches, donc $25 \times 5 = 125$ petits cubes :
$$5^3 = 5 \times 5 \times 5 = 125$$
:::

Le volume d'un cube d'arête $a$ est donc $a^3$. On calcule en deux fois : d'abord $a \times a$, puis encore $\times\, a$.

:::question $2^3$ et $3^2$ sont-ils égaux ?
Non. $2^3 = 2 \times 2 \times 2 = 8$, mais $3^2 = 3 \times 3 = 9$. Et aucun des deux ne vaut $6$.
:::`
      },
      {
        title: '3. Les carrés à connaître par cœur',
        content: r`| Nombre | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| Carré | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ |

| Nombre | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
|---|---|---|---|---|---|---|
| Carré | $49$ | $64$ | $81$ | $100$ | $121$ | $144$ |

Le cube de $10$ est aussi à connaître : $10^3 = 1\,000$.

Quelques cubes utiles : $1^3 = 1$, $2^3 = 8$, $3^3 = 27$, $4^3 = 64$, $5^3 = 125$.`
      },
      {
        title: '4. Retrouver le nombre de départ',
        content: r`:::idee
On connaît l'aire d'un carré : $49$ cm². Quel est son côté ? On cherche le nombre positif dont le carré est $49$.
:::

:::exemple
• $49 = 7 \times 7 = 7^2$ : le côté mesure $7$ cm.
• $125 = 5 \times 5 \times 5 = 5^3$ : $125$ est le cube de $5$.
• $64$ est dans les deux listes : $64 = 8^2$ et $64 = 4^3$.
:::

Beaucoup d'entiers ne sont pas dans la liste des carrés. On les place alors **entre deux carrés qui se suivent** :
$$7^2 < 53 < 8^2 \quad \text{car} \quad 49 < 53 < 64$$

:::question $20$ est-il le carré d'un nombre entier ?
Non. $4^2 = 16$ est trop petit et $5^2 = 25$ est trop grand. Aucun entier ne se trouve entre $4$ et $5$.
:::`
      },
      {
        title: '5. Avec des nombres décimaux',
        content: r`:::exemple Pourquoi $0{,}3^2$ ne vaut pas $0{,}9$

` + CENTIEMES + r`

Le grand carré a une aire de $1$. Il contient $100$ carreaux : chacun vaut $0{,}01$. Le carré bleu a pour côté $0{,}3$ et contient $9$ carreaux :
$$0{,}3^2 = 0{,}3 \times 0{,}3 = 0{,}09$$
:::

:::methode Placer la virgule
On calcule sans la virgule. Puis on compte les chiffres après la virgule de **tous** les facteurs.
• $1{,}2^2$ : $12 \times 12 = 144$, avec $1 + 1 = 2$ décimales, donc $1{,}44$.
• $0{,}2^3$ : $2 \times 2 \times 2 = 8$, avec $1 + 1 + 1 = 3$ décimales, donc $0{,}008$.
:::

:::question Le carré d'un nombre est-il toujours plus grand que ce nombre ?
Non : $0{,}3^2 = 0{,}09$ est plus petit que $0{,}3$. C'est le cas de tous les nombres situés entre $0$ et $1$. Et $0$ et $1$ sont égaux à leur carré.
:::`
      },
      {
        title: '6. Dans quel ordre calculer ?',
        content: r`:::propriete Priorités
1. Les **parenthèses**.
2. Les **carrés et les cubes**.
3. Les multiplications et les divisions.
4. Les additions et les soustractions.
:::

L'exposant ne porte que sur le nombre qu'il touche. Pour qu'il porte sur tout un calcul, il faut des parenthèses.

:::exemple
| Sans parenthèses | Avec parenthèses |
|---|---|
| $2 \times 3^2 = 2 \times 9 = 18$ | $(2 \times 3)^2 = 6^2 = 36$ |
| $1 + 3^2 = 1 + 9 = 10$ | $(1 + 3)^2 = 4^2 = 16$ |
:::

:::exemple Avec une lettre
$2x^2$ signifie $2 \times x^2$. Pour $x = 6$ : $2 \times 6^2 = 2 \times 36 = 72$.
:::`
      },
      {
        title: '7. Le carré d\'une somme',
        content: r`:::attention
$(5 + 2)^2 = 7^2 = 49$, alors que $5^2 + 2^2 = 25 + 4 = 29$. On ne calcule donc pas un carré morceau par morceau.
:::

La figure montre ce qui manque dans $5^2 + 2^2$ :

` + SOMME + r`

Le carré de côté $5 + 2$ contient les deux petits carrés, **et aussi** deux rectangles d'aire $10$ : $25 + 4 + 10 + 10 = 49$.`
      },
      {
        title: '8. Quand une quantité double plusieurs fois',
        content: r`:::exemple
Une bactérie se partage en deux toutes les $20$ minutes.

` + ARBRE + r`

À chaque étape, on multiplie par $2$. Après $3$ étapes, il y a $2 \times 2 \times 2 = 2^3 = 8$ bactéries, et non $2 \times 3 = 6$. Si on recule d'une étape, on divise par $2$.
:::

:::remarque Pour aller plus loin (programme de 4e)
On peut continuer : $2^4 = 2 \times 2 \times 2 \times 2 = 16$, puis $2^5 = 32$, $2^6 = 64$. Chaque puissance de $2$ est le double de la précédente. De même, $3^4 = 81$ et $3^5 = 243$. L'exposant compte toujours les facteurs. Avec un seul facteur : $2^1 = 2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer avec des carrés et des cubes',
        example: r`Calculer $B = 3 \times (6 - 2)^2 - 2^3$.`,
        steps: [
          r`**Calculer la parenthèse.** $6 - 2 = 4$, donc $B = 3 \times 4^2 - 2^3$.`,
          r`**Calculer les carrés et les cubes.** $4^2 = 16$ et $2^3 = 8$, donc $B = 3 \times 16 - 8$.`,
          r`**Multiplier.** $3 \times 16 = 48$.`,
          r`**Terminer.** $B = 48 - 8 = 40$.`
        ]
      },
      {
        title: 'Méthode : Écrire un nombre comme un carré ou un cube',
        example: r`Écrire $36$ comme un carré, puis $27$ comme un cube.`,
        steps: [
          r`**Chercher deux facteurs égaux.** Dans la table des carrés : $36 = 6 \times 6 = 6^2$.`,
          r`**Essayer des cubes.** $2^3 = 8$ est trop petit. $3^3 = 3 \times 3 \times 3 = 27$ convient.`,
          r`**Conclure.** $36 = 6^2$ et $27 = 3^3$.`
        ]
      },
      {
        title: 'Méthode : Comparer un carré et un cube',
        example: r`Comparer $4^3$ et $9^2$.`,
        steps: [
          r`**Calculer chaque nombre.** $4^3 = 4 \times 4 \times 4 = 64$ et $9^2 = 81$.`,
          r`**Comparer les résultats.** $64 < 81$.`,
          r`**Conclure avec les écritures de départ.** $4^3 < 9^2$. Un cube n'est donc pas toujours plus grand qu'un carré.`
        ]
      },
      {
        title: 'Méthode : Calculer une expression pour une valeur de la lettre',
        example: r`Calculer $A = 4x^2 - 3$ pour $x = 5$.`,
        steps: [
          r`**Remplacer la lettre.** On remet le signe $\times$ : $A = 4 \times 5^2 - 3$.`,
          r`**Calculer le carré.** $5^2 = 25$. Il ne porte que sur $5$, pas sur $4$.`,
          r`**Terminer le calcul.** $A = 4 \times 25 - 3 = 97$.`
        ]
      },
      {
        title: 'Méthode : Placer un nombre entre deux carrés',
        example: r`On a $75$ carreaux. Quel est le plus grand carré qu'on peut former ?`,
        steps: [
          r`**Chercher les carrés voisins.** $8^2 = 64$ et $9^2 = 81$.`,
          r`**Encadrer.** $64 < 75 < 81$, donc $8^2 < 75 < 9^2$.`,
          r`**Conclure.** Le plus grand carré a $8$ carreaux de côté. Il reste $75 - 64 = 11$ carreaux.`
        ]
      },
      {
        title: 'Méthode : Remonter un calcul',
        example: r`On élève un nombre positif au carré, on multiplie par $2$, puis on ajoute $5$. On obtient $77$. Quel est ce nombre ?`,
        steps: [
          r`**Partir de la fin.** Avant d'ajouter $5$, on avait $77 - 5 = 72$.`,
          r`**Défaire la multiplication.** Avant de multiplier par $2$, on avait $72 \div 2 = 36$.`,
          r`**Défaire le carré.** Le nombre positif dont le carré est $36$ est $6$.`,
          r`**Vérifier.** $2 \times 6^2 + 5 = 2 \times 36 + 5 = 77$.`
        ]
      }
    ],
    traps: [
      r`$3^2$ n'est pas $3 \times 2$ : $3^2 = 3 \times 3 = 9$.`,
      r`$2^3$ n'est pas $2 \times 3$ : $2^3 = 2 \times 2 \times 2 = 8$.`,
      r`$4 \times 2^3$ n'est pas $8^3$ : le cube passe avant. $4 \times 2^3 = 4 \times 8 = 32$.`,
      r`$6^2 + 8^2$ n'est pas $14^2$ : $36 + 64 = 100$, alors que $14^2 = 196$.`,
      r`$0{,}4^2$ n'est pas $1{,}6$ : on compte les décimales des deux facteurs, $0{,}4 \times 0{,}4 = 0{,}16$.`
    ],
    recap: [
      r`$a^2 = a \times a$ et $a^3 = a \times a \times a$. L'exposant compte les facteurs.`,
      r`**Carrés de $0$ à $12$** : $0$, $1$, $4$, $9$, $16$, $25$, $36$, $49$, $64$, $81$, $100$, $121$, $144$.`,
      r`$10^3 = 1\,000$.`,
      r`Aire d'un carré de côté $c$ : $c^2$. Volume d'un cube d'arête $a$ : $a^3$.`,
      r`**Ordre des calculs** : parenthèses, carrés et cubes, $\times$ et $\div$, puis $+$ et $-$.`,
      r`Le carré d'une somme n'est pas la somme des carrés.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
