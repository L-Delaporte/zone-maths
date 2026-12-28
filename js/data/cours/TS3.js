/**
 * Cours TS3 : dénombrement et combinatoire. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, rect, T, L, cercle, ligne, point, nom } = window.MathsGenerators.atelierFigures;
  const py = (...l) => '\n\n```python\n' + l.join('\n') + '\n```\n\n';

  // Arbre de choix : 3 tailles, puis 2 couleurs
  const ARBRE = fig('Arbre de choix. Du départ partent trois branches : S, M et L. De chacune partent deux branches : noir et blanc. L\'arbre a six chemins : S noir, S blanc, M noir, M blanc, L noir, L blanc.',
    ['S', 'M', 'L'].map((t, i) => {
      const y = 26 + 58 * i;
      return L(6, 84, 78, y, { w: 1.6, c: C.gris }) + T(92, y + 5, t, { t: 15, g: 700, c: C.bleu })
        + ['noir', 'blanc'].map((c, j) => { const z = y - 14 + 28 * j; return L(106, y, 176, z, { w: 1.6, c: C.gris }) + T(184, z + 5, c, { t: 15, a: 'start', c: C.orange }) + T(238, z + 5, `${t} ${c}`, { t: 14, a: 'start' }); }).join('');
    }).join('') + T(92, 186, '3 choix', { t: 14, c: C.bleu }) + T(200, 186, '× 2 choix', { t: 14, c: C.orange }) + T(264, 186, '= 6', { t: 14 }));

  // Couples d'éléments de {1 ; 2 ; 3 ; 4 ; 5}
  const u = 34, GRILLE = fig('Grille de cinq lignes et cinq colonnes numérotées de 1 à 5. Chaque case est un couple formé du premier numéro, en ligne, et du second, en colonne. Les cinq cases de la diagonale, de (1 ; 1) à (5 ; 5), portent un signe égal. Les dix cases au-dessus de la diagonale sont colorées en bleu. Les dix cases en dessous portent un point orange.',
    [0, 1, 2, 3, 4].map((i) => T(-12, u * i + 22, i + 1, { t: 14 }) + T(u * i + 17, -8, i + 1, { t: 14 })
      + [0, 1, 2, 3, 4].map((j) => rect(u * j, u * i, u, u, { w: 1.2, c: C.gris, fond: j > i ? C.bleu : undefined, f: 0.4 }) + (i === j ? T(u * j + 17, u * i + 22, '=', { t: 16 }) : j < i ? cercle(u * j + 17, u * i + 17, 5, { fond: C.orange, f: 1, c: C.orange, w: 1 }) : '')).join('')).join('')
    + T(85, -28, 'second numéro', { t: 13, c: C.gris }) + T(-24, 90, 'premier', { t: 13, c: C.gris, a: 'end' }) + T(-24, 106, 'numéro', { t: 13, c: C.gris, a: 'end' }));

  // Triangle de Pascal, lignes 0 à 5 : 4 + 6 = 10
  const LIGNES = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]];
  const PASCAL = fig('Triangle de Pascal, lignes n de 0 à 5, colonnes k de 0 à 5. Ligne 0 : 1. Ligne 1 : 1, 1. Ligne 2 : 1, 2, 1. Ligne 3 : 1, 3, 3, 1. Ligne 4 : 1, 4, 6, 4, 1. Ligne 5 : 1, 5, 10, 10, 5, 1. Le 4 et le 6 de la ligne 4, colonnes 1 et 2, sont encadrés ; leur somme est le 10 de la ligne 5, colonne 2, coloré.',
    rect(80, 150, 80, 28, { c: C.bleu, w: 2, fond: C.bleu, f: 0.12 }) + rect(121, 184, 38, 28, { c: C.orange, w: 2, fond: C.orange, f: 0.2 })
    + T(10, 6, 'n \\ k', { t: 14, c: C.gris }) + L(32, -8, 32, 214, { c: C.gris, w: 1 }) + L(-12, 14, 276, 14, { c: C.gris, w: 1 })
    + LIGNES.map((l, i) => T(10, 34 + 34 * i, i, { t: 14, c: C.gris }) + T(60 + 40 * i, 6, i, { t: 14, c: C.gris }) + l.map((v, k) => T(60 + 40 * k, 34 + 34 * i, v, { t: 16, g: i === 4 && (k === 1 || k === 2) || i === 5 && k === 2 ? 800 : 500 })).join('')).join(''));

  // Un chemin de O(0 ; 0) à B(4 ; 2)
  const c = 52, P = (x, y) => [c * x, c * (2 - y)];
  const CHEMIN = fig('Quadrillage de quatre unités de large et deux de haut. O est en bas à gauche, B en haut à droite. Le chemin tracé va de O à B : droite, droite, haut, droite, haut, droite.',
    [0, 1, 2, 3, 4].map((x) => L(...P(x, 0), ...P(x, 2), { c: C.gris, w: 1 })).join('') + [0, 1, 2].map((y) => L(...P(0, y), ...P(4, y), { c: C.gris, w: 1 })).join('')
    + ligne([[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [4, 2]].map((p) => P(...p)), { c: C.bleu, w: 4 }) + point(P(0, 0)) + point(P(4, 2)) + nom(P(0, 0), 'O', P(2, 1)) + nom(P(4, 2), 'B', P(2, 1)));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TS3'] || {};
  window.MATHS_COURSES['TS3'] = {
    title: 'TS3 : Dénombrement et combinatoire',
    domain: 'Combinatoire et Dénombrement',
    intro: r`Le code d'un téléphone a $6$ chiffres : il y a un million de codes. Mais des traces de doigts marquent $6$ touches. Il ne reste que $720$ codes possibles.

**La question du chapitre :** comment compter sans tout écrire, sans rien oublier et sans compter deux fois ?`,
    prerequis: [
      { id: '2S2', pour: 'arbre, événement contraire, équiprobabilité' },
      { id: '1A1', pour: 'résoudre une équation du second degré' },
      { id: '1S3', pour: 'parcourir et construire une liste en Python' }
    ],
    objectives: [
      'Choisir entre additionner et multiplier.',
      'Reconnaître les objets à compter : listes, listes sans répétition, parties.',
      r`Calculer $n^k$, $n!$, un nombre d'arrangements, un coefficient binomial.`,
      'Démontrer et utiliser la relation de Pascal.',
      r`Démontrer qu'un ensemble à $n$ éléments a $2^n$ parties.`,
      'Compter avec une condition : « au moins », « côte à côte ».',
      'Calculer une probabilité par dénombrement.'
    ],
    keyPoints: [
      {
        title: '1. Additionner ou multiplier ?',
        content: r`Le nombre d'éléments d'un ensemble fini $A$ se note $\text{Card}(A)$. Deux ensembles **disjoints** n'ont aucun élément commun.

:::propriete Principe additif
Si $A$ et $B$ sont disjoints :
$$\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B)$$
On additionne des **cas** séparés : « ou bien… ou bien ».
:::

:::propriete Principe multiplicatif
Le **produit cartésien** $A \times B$ est l'ensemble des couples $(a ; b)$, avec $a \in A$ et $b \in B$ :
$$\text{Card}(A \times B) = \text{Card}(A) \times \text{Card}(B)$$
On multiplie des **choix successifs** : « puis ».
:::

:::exemple Un tee-shirt : une taille, puis une couleur
Chaque chemin est un tee-shirt.
:::

` + ARBRE + r`

On peut multiplier car **chaque** taille offre le même nombre de couleurs. Si une taille n'existait qu'en noir, on additionnerait : $2 + 2 + 1 = 5$.

:::propriete Passer par le contraire
Si $A$ est une partie de $E$, alors $\text{Card}(\overline{A}) = \text{Card}(E) - \text{Card}(A)$.
:::

:::question Dans un club, $14$ membres jouent aux échecs et $9$ au go. Y a-t-il $23$ joueurs ?
Pas forcément. Si $5$ membres jouent aux deux, on les compte deux fois : il y a $14 + 9 - 5 = 18$ joueurs.
:::`
      },
      {
        title: '2. Listes avec répétitions',
        content: r`:::definition
Un **$k$-uplet** (ou $k$-liste) de $E$ est une liste **ordonnée** de $k$ éléments de $E$. Un élément peut y figurer plusieurs fois. Ces listes forment l'ensemble $E^k$.
:::

$(2 ; 5)$ et $(5 ; 2)$ sont deux couples différents. $(3 ; 3 ; 1)$ est un triplet.

:::propriete
Avec $n$ éléments, on forme $n^k$ $k$-uplets : on fait $k$ choix successifs, avec $n$ possibilités à chaque fois.
:::

:::exemple En génétique
Un codon est une suite de $3$ molécules prises parmi A, C, G et U. Il y a $4^3 = 64$ codons.
:::

:::question Pourquoi $4^3$, et non $3^4$ ?
L'exposant est le nombre de choix : un par place, soit $3$.
:::`
      },
      {
        title: '3. Listes sans répétition',
        content: r`:::definition Factorielle
Pour $n \geqslant 1$, $n! = 1 \times 2 \times \dots \times n$. Par convention, $0! = 1$.
:::

:::definition
• Un **arrangement** de $k$ éléments de $E$ est un $k$-uplet d'éléments **tous différents**.
• Une **permutation** de $E$ est une liste de **tous** ses éléments, chacun une fois.
:::

:::propriete
Pour un ensemble à $n$ éléments et $1 \leqslant k \leqslant n$, on compte les arrangements par un produit de $k$ facteurs, car il reste à chaque choix un élément de moins :
$$n(n-1) \cdots (n-k+1) = \frac{n!}{(n-k)!}$$
Avec $k = n$ : il y a $n!$ permutations.
:::

:::exemple
• Les $3$ premières places d'une régate de $24$ voiliers : $24 \times 23 \times 22 = 12\,144$ possibilités.
• Le code de l'introduction utilise les $6$ touches, une fois chacune : $6! = 720$ codes.
:::

:::question Comment calculer $\dfrac{30!}{28!}$ sans calculatrice ?
$30! = 30 \times 29 \times 28!$. On simplifie par $28!$ : il reste $30 \times 29 = 870$.
:::`
      },
      {
        title: '4. Choisir sans ordre : les combinaisons',
        content: r`:::definition
Une **combinaison** de $k$ éléments de $E$ est une **partie** de $E$ à $k$ éléments : un groupe, sans ordre ni répétition. Leur nombre se note $\binom{n}{k}$, lu « $k$ parmi $n$ ».
:::

:::idee
Voici toutes les listes de $3$ lettres différentes prises parmi A, B, C et D. Dans une colonne, c'est toujours le même groupe.
:::

| A, B, C | A, B, D | A, C, D | B, C, D |
|---|---|---|---|
| ABC ACB | ABD ADB | ACD ADC | BCD BDC |
| BAC BCA | BAD BDA | CAD CDA | CBD CDB |
| CAB CBA | DAB DBA | DAC DCA | DBC DCB |

Il y a $4 \times 3 \times 2 = 24$ listes, et chaque groupe est écrit $3! = 6$ fois : $24 \div 6 = 4$ groupes.

:::propriete
Pour $0 \leqslant k \leqslant n$ :
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$
Si $k \geqslant 1$, on calcule plutôt :
$$\binom{n}{k} = \frac{n(n-1) \cdots (n-k+1)}{k!}$$
$\binom{n}{0} = \binom{n}{n} = 1$ (la partie vide, $E$ tout entier), $\binom{n}{1} = n$ et $\binom{n}{2} = \dfrac{n(n-1)}{2}$.
:::

:::demonstration
1. En ordonnant les $k$ éléments d'une partie, on obtient $k!$ arrangements. Chaque arrangement vient d'une seule partie.
2. Donc $\binom{n}{k} \times k! = \dfrac{n!}{(n-k)!}$.
:::

:::exemple
Emporter $3$ livres parmi $13$ :
$$\binom{13}{3} = \frac{13 \times 12 \times 11}{3 \times 2 \times 1} = \frac{1\,716}{6} = 286$$
:::`
      },
      {
        title: '5. Choisir le bon modèle',
        content: r`**Avant** tout calcul, deux questions :

| Ordre ? | Répétition ? | On compte | Nombre |
|---|---|---|---|
| oui | oui | des $k$-uplets | $n^k$ |
| oui | non | des arrangements | $\dfrac{n!}{(n-k)!}$ |
| non | non | des parties | $\binom{n}{k}$ |

:::exemple Deux numéros pris parmi $5$
Chaque case de la grille est un couple.
:::

` + GRILLE + r`

• **Avec remise** : toute la grille, $5^2 = 25$ couples.
• **Sans remise, l'un après l'autre** : on retire la diagonale (=), il reste $5 \times 4 = 20$ couples.
• **En même temps** : $(2 ; 5)$ et $(5 ; 2)$ forment le même groupe. On garde la moitié bleue : $\binom{5}{2} = 10$ groupes.

:::question Comment savoir si l'ordre compte ?
On échange deux éléments. Si le résultat change, l'ordre compte.
:::`
      },
      {
        title: '6. Symétrie et triangle de Pascal',
        content: r`:::propriete Symétrie
$$\binom{n}{k} = \binom{n}{n-k}$$
Choisir les $k$ éléments que l'on prend, c'est choisir les $n - k$ que l'on laisse.
:::

:::exemple
$\binom{100}{98} = \binom{100}{2} = \dfrac{100 \times 99}{2} = 4\,950$.
:::

:::theoreme Relation de Pascal
Pour $1 \leqslant k \leqslant n - 1$ :
$$\binom{n-1}{k-1} + \binom{n-1}{k} = \binom{n}{k}$$
:::

` + PASCAL + r`

Chaque nombre est la somme de celui du dessus et de son voisin de gauche. Ici, $\binom{4}{1} + \binom{4}{2} = \binom{5}{2} = 10$.

:::demonstration Par dénombrement
1. On fixe un élément $a$ de $E$, qui a $n$ éléments.
2. Une partie à $k$ éléments qui **contient** $a$ se complète avec $k - 1$ des $n - 1$ autres éléments : $\binom{n-1}{k-1}$ parties.
3. Une partie qui **ne contient pas** $a$ prend ses $k$ éléments parmi les $n - 1$ autres : $\binom{n-1}{k}$ parties.
4. Ces cas sont disjoints et couvrent tout : on additionne.
:::

:::demonstration Par le calcul
1. On écrit les deux coefficients :
$$\frac{(n-1)!}{(k-1)!\,(n-k)!} + \frac{(n-1)!}{k!\,(n-1-k)!}$$
2. On multiplie en haut et en bas la première fraction par $k$, la seconde par $n - k$. Le dénominateur commun est $k!\,(n-k)!$ :
$$\frac{(n-1)! \times k + (n-1)! \times (n-k)}{k!\,(n-k)!}$$
3. Le numérateur vaut $(n-1)! \times n = n!$. On obtient $\binom{n}{k}$.
:::`
      },
      {
        title: '7. Compter toutes les parties',
        content: r`:::theoreme
Un ensemble à $n$ éléments a $2^n$ parties, et :
$$\sum_{k=0}^{n} \binom{n}{k} = 2^n$$
:::

:::exemple
Pour $E = \{a ; b ; c\}$, on écrit $1$ si l'élément est pris, $0$ sinon. La partie $\{a ; c\}$ devient $(1 ; 0 ; 1)$.
• Il y a $2^3 = 8$ parties.
• Par taille : $1 + 3 + 3 + 1 = 8$.
:::

:::demonstration
1. On numérote les éléments de $E$. À chaque partie correspond un seul $n$-uplet de $0$ et de $1$, et réciproquement.
2. Il y a donc autant de parties que de $n$-uplets de $\{0 ; 1\}$ : $2^n$.
3. On compte autrement, selon la taille $k$ : il y a $\binom{n}{k}$ parties à $k$ éléments.
4. Ces cas sont disjoints : leur somme est $2^n$.
:::

:::question Combien de parties ont au moins deux éléments ?
On enlève la partie vide et les $n$ parties à un élément : $2^n - 1 - n$.
:::`
      },
      {
        title: '8. Des mots et des chemins',
        content: r`:::propriete
Un mot de $n$ lettres écrit avec $k$ lettres D et $n - k$ lettres H est déterminé par les **places** des D. Il y a $\binom{n}{k}$ mots de ce type.
:::

:::exemple Se déplacer sur un quadrillage
On va de $O(0 ; 0)$ à $B(4 ; 2)$ par des pas d'une unité, vers la droite (D) ou vers le haut (H).
:::

` + CHEMIN + r`

Ce chemin s'écrit DDHDHD. Tout chemin a $6$ pas, dont $2$ vers le haut : il y a $\binom{6}{2} = 15$ chemins.

Même calcul pour $2$ piles en $6$ lancers, ou $2$ succès en $6$ épreuves de Bernoulli (chapitre TS1).

:::question Et si le chemin doit passer par un point $K$ ?
On multiplie le nombre de chemins de $O$ à $K$ par celui de $K$ à $B$.
:::`
      },
      {
        title: '9. Énumérer avec Python',
        content: r`:::exemple Une ligne du triangle de Pascal` + py('def pascal(n):', '    L = [1]', '    for i in range(n):', '        M = [1]', '        for k in range(1, len(L)):', '            M.append(L[k-1] + L[k])', '        M.append(1)', '        L = M', '    return L').trimEnd() + r`

` + '`pascal(3)`' + r` renvoie [1, 3, 3, 1], la ligne $3$ du triangle.
:::

:::exemple Parties à $2$ éléments de E, à $3$ éléments de $\{0 ; \dots ; n-1\}$` + py('def parties_2(E):', '    n, L = len(E), []', '    for i in range(n):', '        for j in range(i+1, n):', '            L.append([E[i], E[j]])', '    return L', '', 'def parties_3(n):', '    L = []', '    for i in range(n):', '        for j in range(i+1, n):', '            for k in range(j+1, n):', '                L.append([i, j, k])', '    return L').trimEnd() + r`

Imposer $i < j < k$ évite d'écrire deux fois le même groupe.
:::

:::exemple Toutes les permutations` + py('def permutations(E):', '    L = [[]]', '    for x in E:', '        M = []', '        for p in L:', '            for i in range(len(p)+1):', '                q = p[:i]+[x]+p[i:]', '                M.append(q)', '        L = M', '    return L').trimEnd() + r`

On insère chaque élément à toutes les places.
:::

Le module ` + '`math`' + r` fournit ` + '`factorial(n)`' + r` et ` + '`comb(n, k)`' + r`. Avec ` + '`shuffle`' + r`, le module ` + '`random`' + r` mélange une liste.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Choisir le bon modèle de dénombrement',
        example: r`On dispose de $6$ couleurs. Compter : (a) les drapeaux à $3$ bandes, une couleur pouvant servir plusieurs fois ; (b) les drapeaux à $3$ bandes de couleurs différentes ; (c) les façons d'emporter $3$ pots de couleurs différentes.`,
        steps: [
          r`**Tester l'ordre.** Échanger deux bandes change le drapeau : l'ordre compte en (a) et (b). Il ne compte pas en (c).`,
          r`**Tester la répétition.** Elle n'est permise qu'en (a).`,
          r`**Calculer.** (a) $6^3 = 216$. (b) $6 \times 5 \times 4 = 120$. (c) $\binom{6}{3} = \dfrac{120}{3!} = 20$.`,
          r`**Contrôler.** Moins on distingue, moins on compte : $20 < 120 < 216$.`
        ]
      },
      {
        title: 'Méthode : Dénombrer avec une condition « exactement » ou « au moins »',
        example: r`Un club compte $9$ joueuses et $6$ joueurs. On choisit une équipe de $4$ personnes. Combien d'équipes ont exactement $2$ joueuses ? au moins une ? au plus une ?`,
        steps: [
          r`**« Exactement » : choisir dans chaque groupe.** $2$ joueuses parmi $9$, puis $2$ joueurs parmi $6$ : $\binom{9}{2} \times \binom{6}{2} = 36 \times 15 = 540$.`,
          r`**« Au moins une » : passer par le contraire.** Au total, $\binom{15}{4} = 1\,365$ équipes. Sans joueuse : $\binom{6}{4} = 15$. Donc $1\,365 - 15 = 1\,350$.`,
          r`**« Au plus une » : additionner les cas.** Aucune ou une seule : $15 + 9 \times \binom{6}{3} = 195$.`,
          r`**Éviter de compter deux fois.** Choisir une joueuse, puis $3$ autres personnes, donne $9 \times \binom{14}{3} = 3\,276$, plus que le total. Une équipe de $2$ joueuses est comptée deux fois.`
        ]
      },
      {
        title: 'Méthode : Dénombrer les anagrammes d\'un mot',
        example: r`Combien de mots, avec ou sans sens, s'écrivent avec les lettres de KAYAK ? Ce sont ses **anagrammes**.`,
        steps: [
          r`**Distinguer toutes les lettres.** Avec $5$ lettres différentes, on aurait $5! = 120$ permutations.`,
          r`**Repérer les lettres répétées.** Échanger les deux K, ou les deux A, ne change pas le mot. Chaque mot est compté $2! \times 2! = 4$ fois.`,
          r`**Diviser.** $\dfrac{5!}{2! \times 2!} = \dfrac{120}{4} = 30$ anagrammes.`,
          r`**Contrôler par les places.** Les K, puis les A : $\binom{5}{2} \times \binom{3}{2} = 10 \times 3 = 30$.`
        ]
      },
      {
        title: 'Méthode : Calculer une probabilité par dénombrement',
        example: r`Un sac contient $9$ jetons, dont $4$ gagnants. On en tire $3$ simultanément et au hasard. Quelle est la probabilité d'obtenir exactement $2$ gagnants ?`,
        steps: [
          r`**Compter les issues.** Ce sont les groupes de $3$ jetons, équiprobables : $\binom{9}{3} = 84$.`,
          r`**Compter les cas favorables, avec le même modèle.** $2$ gagnants parmi $4$ et $1$ perdant parmi $5$ : $\binom{4}{2} \times \binom{5}{1} = 30$.`,
          r`**Diviser.** $P = \dfrac{30}{84} = \dfrac{5}{14}$.`,
          r`**Adapter aux listes.** Avec $2$ lancers d'un dé à $12$ faces, il y a $12^2$ couples, dont $12 \times 11$ sans répétition : $P = \dfrac{132}{144} = \dfrac{11}{12}$.`
        ]
      },
      {
        title: 'Méthode : Dénombrer avec une place imposée ou des voisins',
        example: r`(a) Combien de nombres de $3$ chiffres différents s'écrivent avec $0$, $1$, $2$, $3$ et $4$ ? (b) On aligne $6$ personnes. Combien d'alignements mettent Ana et Tom côte à côte ? Combien les séparent ?`,
        steps: [
          r`**Commencer par la place contrainte.** (a) Le premier chiffre n'est pas $0$ : $4$ choix. Il reste $4$ chiffres pour le deuxième, puis $3$ : $4 \times 4 \times 3 = 48$ nombres.`,
          r`**Former un bloc.** (b) Ana et Tom forment un seul objet. On range $5$ objets : $5! = 120$ façons.`,
          r`**Ordonner l'intérieur du bloc.** Ana-Tom ou Tom-Ana : $2 \times 120 = 240$ alignements côte à côte.`,
          r`**Passer au contraire.** Séparés : $6! - 240 = 720 - 240 = 480$ alignements.`
        ]
      },
      {
        title: 'Méthode : Compter des paires, retrouver un effectif',
        example: r`Dans un tournoi, chaque équipe rencontre une fois chacune des autres. (a) Combien de matchs pour $14$ équipes ? (b) Il y a eu $78$ matchs : combien d'équipes ?`,
        steps: [
          r`**Reconnaître des paires.** Un match est une partie à $2$ éléments. (a) $\binom{14}{2} = \dfrac{14 \times 13}{2} = 91$ matchs.`,
          r`**Écrire une équation.** (b) $\dfrac{n(n-1)}{2} = 78$, donc $n^2 - n - 156 = 0$.`,
          r`**Résoudre.** $\Delta = 1 + 624 = 625 = 25^2$. Les solutions sont $13$ et $-12$ : il y a $13$ équipes.`,
          r`**Adapter.** En aller-retour, on compte des couples : $n(n-1)$. Pour les diagonales d'un polygone, on retire les $n$ côtés des $\binom{n}{2}$ segments.`
        ]
      }
    ],
    traps: [
      r`Une équipe, un tirage simultané : pas d'ordre. Un classement, un code, des rôles : l'ordre compte.`,
      r`$n^k$ et $k^n$ sont différents : $3$ lancers d'un dé donnent $6^3$ listes, et non $3^6$.`,
      r`« Au moins un » : en choisir un, puis compléter librement, compte plusieurs fois le même groupe. On passe par le contraire.`,
      r`$\dfrac{10!}{5!}$ n'est pas $2!$. Il reste $10 \times 9 \times 8 \times 7 \times 6$.`
    ],
    recap: [
      r`Des cas disjoints s'**additionnent**, des choix successifs se **multiplient**.`,
      r`Ordre et répétitions : $n^k$ listes.`,
      r`Ordre, sans répétition : $\dfrac{n!}{(n-k)!}$ arrangements ; $n!$ permutations.`,
      r`Ni ordre ni répétition : $\binom{n}{k} = \dfrac{n!}{k!\,(n-k)!}$ parties.`,
      r`Symétrie : $\binom{n}{k} = \binom{n}{n-k}$. Pascal : $\binom{n-1}{k-1} + \binom{n-1}{k} = \binom{n}{k}$.`,
      r`Un ensemble à $n$ éléments a $2^n$ parties. « Au moins un » : total moins « aucun ».`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
