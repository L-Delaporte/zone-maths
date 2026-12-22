/**
 * Cours veto-08 : systèmes linéaires, matrices, matrices de transition. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-08'] = {
    title: 'VB-08 : Systèmes linéaires et calcul matriciel',
    domain: 'Algèbre linéaire et géométrie',
    intro: r`Un aliment doit apporter exactement tant de protéines, tant de fibres et tant de calcium. Combien de chaque ingrédient faut-il ? C'est un système linéaire. Un troupeau compte des animaux sains et des malades, et chaque semaine certains changent d'état. C'est une matrice.

**La question du chapitre :** comment résoudre un système sans se perdre, puis suivre une évolution avec un seul tableau de nombres ?

Tout le reste de l'algèbre linéaire s'appuie sur ces calculs.`,
    prerequis: [{ id: 'veto-01', pour: 'la récurrence et la formule du binôme' }, { pour: 'résoudre un système de deux équations à deux inconnues' }],
    objectives: [
      'Résoudre un système linéaire par le pivot de Gauss et décrire toutes ses solutions.',
      'Calculer le rang d\'un système ou d\'une matrice.',
      'Calculer des produits, des transposées et des puissances de matrices.',
      'Dire si une matrice est inversible et calculer son inverse.',
      'Modéliser une évolution entre plusieurs états par une matrice de transition, et la calculer en Python.'
    ],
    keyPoints: [
      {
        title: '1. Résoudre un système : le pivot de Gauss',
        content: r`:::definition Opérations élémentaires sur les lignes
• Échanger deux lignes : $L_i \leftrightarrow L_j$.
• Multiplier une ligne par un nombre **non nul** : $L_i \leftarrow \alpha L_i$.
• Ajouter à une ligne un multiple d'une **autre** : $L_i \leftarrow L_i + \beta L_j$.
:::

:::propriete
Ces opérations transforment un système en un système **équivalent** : il a exactement les mêmes solutions. En effet, chaque opération peut être défaite par une opération du même type.
:::

:::methode Le pivot de Gauss
1. On choisit une ligne où la première inconnue a un coefficient non nul : c'est le **pivot**.
2. Avec ce pivot, on élimine cette inconnue dans les lignes suivantes.
3. On recommence avec les lignes suivantes et l'inconnue suivante.
4. Le système devient **échelonné**, en escalier. On le résout en remontant.
:::

:::exemple
$$\begin{cases} x + 2y = 5 \\ 3x + y = 5 \end{cases}$$
$L_2 \leftarrow L_2 - 3L_1$ donne $-5y = -10$, donc $y = 2$, puis $x = 5 - 4 = 1$. Contrôle : $3 \times 1 + 2 = 5$.
:::

:::attention
$L_2 \leftarrow 0 \times L_2 + L_1$ n'est pas une opération élémentaire : la ligne $2$ a disparu. Le coefficient de la ligne modifiée doit être non nul.
:::

:::question Peut-on faire L₂ ← L₂ + L₁ et L₁ ← L₁ + L₂ en même temps ?
Non, pas avec les anciennes valeurs des deux lignes : on obtiendrait deux fois la même ligne. On fait les opérations l'une **après** l'autre.
:::`
      },
      {
        title: '2. Combien de solutions ? Le rang',
        content: r`:::definition Rang
Le rang $r$ d'un système est le nombre de pivots d'un système échelonné équivalent. Ce nombre ne dépend pas des calculs choisis.
:::

Les inconnues qui portent un pivot sont **principales**. Les autres sont **secondaires** : on les choisit librement.

:::theoreme
On échelonne un système à $p$ inconnues.

| Système échelonné | Solutions |
| --- | --- |
| une ligne $0 = c$ avec $c \neq 0$ | aucune |
| pas de telle ligne, $r = p$ | une seule |
| pas de telle ligne, $r < p$ | une infinité |

Dans le dernier cas, il y a $p - r$ inconnues secondaires.
:::

Un système **homogène** (second membre nul) a toujours au moins la solution nulle.

:::exemple Une infinité de solutions
$$\begin{cases} x + y + z = 3 \\ x + 2y - z = 4 \end{cases}$$
$L_2 \leftarrow L_2 - L_1$ donne $y - 2z = 1$. Il y a deux pivots ; $z$ est secondaire. Alors $y = 1 + 2z$ et $x = 2 - 3z$. Les solutions sont les $(2 - 3z,\ 1 + 2z,\ z)$ avec $z$ réel.
:::

:::exemple Un système avec paramètre
$$\begin{cases} x + my = 1 \\ mx + y = 1 \end{cases}$$
$L_2 \leftarrow L_2 - mL_1$ donne $(1 - m^2)y = 1 - m$.
• Si $m \neq 1$ et $m \neq -1$ : $y = \dfrac{1}{1 + m}$ et $x = \dfrac{1}{1 + m}$.
• Si $m = 1$ : $0 = 0$, une infinité de solutions $(1 - y, y)$.
• Si $m = -1$ : $0 = 2$, aucune solution.
:::

:::question Un système de 2 équations à 3 inconnues peut-il avoir une unique solution ?
Non : il y a au plus $2$ pivots, donc au moins une inconnue secondaire. Il a zéro ou une infinité de solutions.
:::`
      },
      {
        title: '3. Calculer avec des matrices',
        content: r`Une matrice de $\mathcal{M}_{n,p}(\mathbb{K})$ est un tableau de nombres à $n$ lignes et $p$ colonnes. On additionne deux matrices de même taille coefficient par coefficient.

:::definition Produit
Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{p,q}(\mathbb{K})$. Le produit $AB$ appartient à $\mathcal{M}_{n,q}(\mathbb{K})$ et
$$(AB)_{ij} = \sum_{k=1}^{p} a_{ik}b_{kj}$$
On parcourt la ligne $i$ de $A$ et la colonne $j$ de $B$.
:::

Le produit n'existe que si le nombre de colonnes de $A$ est le nombre de lignes de $B$. Il est associatif et distributif. La matrice identité $I_n$ vérifie $AI_n = I_nA = A$.

:::contre-exemple Le produit n'est pas commutatif
$$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \qquad B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$$
$$AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} \qquad BA = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$$
On voit aussi que $AB = 0$ n'entraîne ni $A = 0$ ni $B = 0$.
:::

:::definition Transposée
La transposée $A^{T}$ s'obtient en échangeant lignes et colonnes : $(A^{T})_{ij} = a_{ji}$. Une matrice carrée est **symétrique** si $A^{T} = A$.
:::

:::propriete
$(A + B)^{T} = A^{T} + B^{T}$ et $(AB)^{T} = B^{T}A^{T}$ : l'ordre s'inverse.
:::

:::definition Matrices diagonales et triangulaires
Une matrice carrée est **diagonale** si tous ses coefficients hors de la diagonale sont nuls. Elle est **triangulaire supérieure** si ses coefficients sous la diagonale sont nuls.
:::

**Écrire un système avec une matrice.** Un système de $n$ équations à $p$ inconnues s'écrit $AX = B$, où $A$ contient les coefficients, $X$ est la colonne des inconnues et $B$ celle des seconds membres.

:::exemple
Le système de la partie 1 s'écrit
$$\begin{pmatrix} 1 & 2 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ 5 \end{pmatrix}$$
:::`
      },
      {
        title: '4. Calculer une puissance de matrice',
        content: r`Pour $A$ carrée, $A^0 = I_n$ et $A^{k+1} = A^kA$. Voici trois façons d'obtenir $A^k$.

**1. Matrice diagonale.** On élève chaque coefficient diagonal à la puissance $k$. C'est le cas le plus simple, et le but du chapitre VB-09 sera de s'y ramener.

**2. Formule du binôme.**

:::theoreme
Si $A$ et $B$ **commutent** ($AB = BA$), alors
$$(A + B)^k = \sum_{j=0}^{k}\binom{k}{j}A^jB^{k-j}$$
:::

Cette formule est efficace quand $A = \lambda I_n + N$, avec une matrice $N$ dont une petite puissance est nulle : presque tous les termes disparaissent. Et $I_n$ commute avec toutes les matrices.

:::contre-exemple Sans commutation
Avec les matrices $A$ et $B$ de la partie 3, $(A + B)^2 = A^2 + AB + BA + B^2 = BA + B^2$. La formule $A^2 + 2AB + B^2$ donnerait seulement $B^2$ : c'est faux.
:::

**3. Récurrence.** On calcule $A^2$ et $A^3$, on devine la forme de $A^k$, puis on la démontre.

:::exemple
Pour $J = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, $J^2 = 2J$. Donc $J^k = 2^{k-1}J$ pour $k \ge 1$ : c'est vrai pour $k = 1$, et $J^{k+1} = 2^{k-1}J^2 = 2^kJ$.
:::

:::question Pourquoi exclure k = 0 dans cet exemple ?
$J^0 = I_2$, alors que la formule donnerait $\dfrac{1}{2}J$. La formule n'est vraie qu'à partir de $k = 1$.
:::`
      },
      {
        title: '5. Diviser par une matrice : l\'inverse',
        content: r`:::definition
$A \in \mathcal{M}_n(\mathbb{K})$ est **inversible** s'il existe $B$ telle que $AB = BA = I_n$. Alors $B$ est unique et se note $A^{-1}$.

Pour des matrices carrées, il suffit de vérifier $AB = I_n$.
:::

:::propriete
Si $A$ et $B$ sont inversibles, $(AB)^{-1} = B^{-1}A^{-1}$ et $(A^{T})^{-1} = (A^{-1})^{T}$.
:::

:::theoreme Caractérisations
Pour $A \in \mathcal{M}_n(\mathbb{K})$, il est équivalent de dire :
1. $A$ est inversible ;
2. pour toute colonne $Y$, le système $AX = Y$ a une unique solution ;
3. $AX = 0$ n'a que la solution $X = 0$ ;
4. $A$ est de rang $n$.
:::

:::definition Rang d'une matrice
On échelonne la matrice par des opérations sur les lignes : le rang est le nombre de pivots. On admet que $A$ et $A^{T}$ ont le même rang.
:::

On peut donc aussi travailler sur les colonnes. Une matrice **triangulaire** est inversible si et seulement si aucun coefficient diagonal n'est nul.

:::theoreme Matrices de taille 2
$\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ est inversible si et seulement si son déterminant $ad - bc$ est non nul. Alors
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
:::

:::demonstration
1. On calcule $\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = (ad - bc)I_2$.
2. Si $ad - bc \neq 0$, on divise : on lit l'inverse.
3. Si $ad - bc = 0$, le produit est nul. Si $A$ était inversible, on multiplierait par $A^{-1}$ : la seconde matrice serait nulle, donc $a = b = c = d = 0$ et $A = 0$, qui n'est pas inversible. Contradiction.
:::

:::exemple Inverse lu dans une relation
Si l'énoncé fait établir $A^2 = A + 2I_n$, alors $A(A - I_n) = 2I_n$, donc $A \times \dfrac{1}{2}(A - I_n) = I_n$. Ainsi $A$ est inversible et $A^{-1} = \dfrac{1}{2}(A - I_n)$.
:::

:::remarque Hors programme
Seul le déterminant de taille $2$ est au programme. Pour une taille plus grande, on échelonne.
:::`
      },
      {
        title: '6. Suivre une évolution : les matrices de transition',
        content: r`Un animal est sain (S) ou malade (M). D'une semaine à la suivante, il reste dans son état ou en change, avec des probabilités fixes.

<svg class="geo-svg-figure" viewBox="0 0 380 170" width="380" height="170" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Graphe à deux états, sain et malade. Depuis sain : on reste sain avec la probabilité 0,9 et on devient malade avec 0,1. Depuis malade : on guérit avec la probabilité 0,4 et on reste malade avec 0,6." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v08-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker></defs><circle cx="110" cy="85" r="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18"/><circle cx="270" cy="85" r="30" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.18"/><text x="110" y="91" font-family="system-ui, sans-serif" font-size="18" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">S</text><text x="270" y="91" font-family="system-ui, sans-serif" font-size="18" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">M</text><path d="M134,66 Q190,28 244,63" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#v08-g)"/><path d="M246,104 Q190,142 136,107" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#v08-g)"/><path d="M84,69 C36,40 36,130 83,102" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#v08-g)"/><path d="M296,69 C344,40 344,130 297,102" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8" marker-end="url(#v08-g)"/><text x="190" y="36" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">0,1</text><text x="190" y="144" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">0,4</text><text x="26" y="90" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">0,9</text><text x="354" y="90" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">0,6</text></svg>

On range les probabilités de l'étape $n$ dans une **colonne** $U_n = \begin{pmatrix} s_n \\ m_n \end{pmatrix}$. La formule des probabilités totales donne $s_{n+1} = 0{,}9s_n + 0{,}4m_n$ et $m_{n+1} = 0{,}1s_n + 0{,}6m_n$, c'est-à-dire
$$U_{n+1} = MU_n \qquad M = \begin{pmatrix} 0{,}9 & 0{,}4 \\ 0{,}1 & 0{,}6 \end{pmatrix}$$

:::definition Matrice de transition (en colonnes)
Le coefficient de la ligne $i$ et de la colonne $j$ est la probabilité de passer **de l'état $j$ à l'état $i$**. Les coefficients sont positifs et la somme de **chaque colonne** vaut $1$. Alors $U_n = M^nU_0$.
:::

:::attention Deux conventions
Certains énoncés rangent les probabilités en **ligne** $\pi_n$ : ils écrivent $\pi_{n+1} = \pi_nP$ avec $P = M^{T}$, et ce sont les lignes de $P$ qui ont pour somme $1$. Regarde toujours si l'énoncé écrit $MU_n$ ou $\pi_nP$.
:::

:::definition État stable
Un état stable (ou loi stationnaire) est une colonne $U$ de probabilités telle que $MU = U$. Si l'on y est, on y reste.
:::

:::exemple
$MU = U$ donne $0{,}9s + 0{,}4m = s$, soit $s = 4m$. Avec $s + m = 1$ : $s = 0{,}8$ et $m = 0{,}2$.

Avec $m_n = 1 - s_n$, on a $s_{n+1} = 0{,}5s_n + 0{,}4$, donc $s_n = 0{,}8 + (s_0 - 0{,}8) \times 0{,}5^n$. Quel que soit l'état de départ, $s_n \to 0{,}8$.
:::

**Des effectifs plutôt que des probabilités.** Le même calcul suit des classes d'âge. Alors les colonnes n'ont plus de raison d'avoir une somme égale à $1$.

:::exemple Jeunes et adultes
Chaque année, un adulte donne en moyenne $2$ jeunes, $30\,\%$ des jeunes deviennent adultes et $50\,\%$ des adultes survivent :
$$\begin{pmatrix} j_{n+1} \\ a_{n+1} \end{pmatrix} = \begin{pmatrix} 0 & 2 \\ 0{,}3 & 0{,}5 \end{pmatrix}\begin{pmatrix} j_n \\ a_n \end{pmatrix}$$
En partant de $10$ jeunes et $20$ adultes, on obtient $40$ jeunes et $13$ adultes.
:::

:::question Que représente la colonne « sain » de la matrice M ?
Ce que devient un animal **sain** : il reste sain avec la probabilité $0{,}9$ et devient malade avec $0{,}1$. La somme vaut $1$ car il va forcément quelque part.
:::`
      },
      {
        title: '7. Programmer l\'évolution en Python',
        content: r`On représente une matrice par une liste de lignes. Voici le produit d'une matrice par une colonne, puis la répétition de ce produit $n$ fois.` + py(`def produit(M, U):
    V = []
    for i in range(len(M)):
        s = 0
        for j in range(len(U)):
            s = s + M[i][j] * U[j]
        V.append(s)
    return V

def evolution(M, U, n):
    for k in range(n):
        U = produit(M, U)
    return U

M = [[0.9, 0.4], [0.1, 0.6]]
print(evolution(M, [1, 0], 2))`) + r`Le programme affiche, aux arrondis près, $0{,}85$ et $0{,}15$ : au bout de deux semaines, l'animal est sain avec la probabilité $0{,}85$.

**Simuler un animal.** On peut aussi tirer au hasard l'histoire d'un seul animal, semaine après semaine. L'état $0$ signifie sain, l'état $1$ malade.` + py(`from random import random

def trajectoire(n):
    etat = 0
    histoire = [etat]
    for k in range(n):
        if etat == 0:
            if random() < 0.1:
                etat = 1
        else:
            if random() < 0.4:
                etat = 0
        histoire.append(etat)
    return histoire`) + r`:::idee
La fonction random donne un nombre au hasard dans $[0 ; 1[$. Il est inférieur à $0{,}1$ avec la probabilité $0{,}1$ : c'est ainsi qu'on fait arriver un événement « une fois sur dix ».
:::

:::question Sur une très longue simulation, quelle proportion de semaines « malade » attends-tu ?
Environ $20\,\%$ : c'est la valeur $m = 0{,}2$ de l'état stable. La simulation permet de contrôler le calcul.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : résoudre un système par le pivot de Gauss',
        example: r`Résoudre $\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$`,
        steps: [
          r`**Éliminer $x$.** $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$ donnent $-3y - z = -9$ et $y - 2z = -4$.`,
          r`**Éliminer $y$.** $L_3 \leftarrow 3L_3 + L_2$ donne $-7z = -21$. Il y a trois pivots : la solution est unique.`,
          r`**Remonter.** $z = 3$, puis $y = -4 + 2z = 2$, puis $x = 6 - y - z = 1$.`,
          r`**Contrôler dans les équations de départ.** $1 + 2 + 3 = 6$, $2 - 2 + 3 = 3$, $1 + 4 - 3 = 2$. La solution est $(1, 2, 3)$.`
        ]
      },
      {
        title: r`Méthode : calculer un inverse en résolvant $AX = Y$`,
        example: r`Montrer que $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$ est inversible et calculer $A^{-1}$.`,
        steps: [
          r`**Écrire le système.** Avec $Y$ de coordonnées $a$, $b$, $c$ : $x + y = a$, $y + z = b$, $z = c$.`,
          r`**Résoudre.** $z = c$, $y = b - c$, $x = a - b + c$. La solution est unique pour tout $Y$ : $A$ est inversible.`,
          r`**Lire l'inverse.** $X = A^{-1}Y$ donne $A^{-1} = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$.`,
          r`**Contrôler.** On vérifie que $AA^{-1} = I_3$.`
        ]
      },
      {
        title: 'Méthode : calculer une puissance avec le binôme',
        example: r`Calculer $A^n$ pour $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ et $n \ge 1$.`,
        steps: [
          r`**Décomposer.** $A = 2I_2 + N$ avec $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$. On calcule $N^2 = 0$.`,
          r`**Vérifier la commutation.** $2I_2$ commute avec toute matrice, donc avec $N$.`,
          r`**Appliquer le binôme.** Seuls les termes $k = 0$ et $k = 1$ sont non nuls : $A^n = 2^nI_2 + n2^{n-1}N$.`,
          r`**Conclure et contrôler.** $A^n = \begin{pmatrix} 2^n & n2^{n-1} \\ 0 & 2^n \end{pmatrix}$ ; pour $n = 1$, on retrouve $A$.`
        ]
      },
      {
        title: 'Méthode : exploiter une matrice de transition',
        example: r`Un animal est chaque semaine sain ou malade, avec $M = \begin{pmatrix} 0{,}9 & 0{,}4 \\ 0{,}1 & 0{,}6 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. Calculer $U_2$ et l'état stable.`,
        steps: [
          r`**Itérer.** $U_1 = MU_0 = \begin{pmatrix} 0{,}9 \\ 0{,}1 \end{pmatrix}$, puis $U_2 = MU_1 = \begin{pmatrix} 0{,}81 + 0{,}04 \\ 0{,}09 + 0{,}06 \end{pmatrix} = \begin{pmatrix} 0{,}85 \\ 0{,}15 \end{pmatrix}$.`,
          r`**Contrôler.** La somme des coordonnées vaut $1$ à chaque étape.`,
          r`**Chercher l'état stable.** $MU = U$ donne $0{,}9s + 0{,}4m = s$, donc $s = 4m$. Avec $s + m = 1$, $U = \begin{pmatrix} 0{,}8 \\ 0{,}2 \end{pmatrix}$.`,
          r`**Interpréter.** À long terme, l'animal est malade une semaine sur cinq en moyenne.`
        ]
      }
    ],
    traps: [
      r`$AB \neq BA$ en général : $(A + B)^2 = A^2 + AB + BA + B^2$.`,
      r`On ne simplifie pas $AB = AC$ par $A$, sauf si $A$ est inversible.`,
      r`Dans un système à paramètre, diviser par $m - 1$ impose de traiter à part le cas $m = 1$.`,
      r`Seules les matrices **carrées** peuvent être inversibles, et l'inverse d'un produit inverse l'ordre.`,
      r`Il n'y a pas de fraction de matrices : écris $A^{-1}B$ ou $BA^{-1}$, ce n'est pas la même chose.`,
      r`Matrice de transition : vérifie si ce sont les colonnes ou les lignes qui ont pour somme $1$ avant d'écrire la relation.`
    ],
    recap: [
      r`Pivot de Gauss : éliminer vers le bas, puis remonter. Toujours vérifier la solution.`,
      r`Rang : nombre de pivots. $p - r$ inconnues secondaires.`,
      r`$(AB)^{T} = B^{T}A^{T}$ et $(AB)^{-1} = B^{-1}A^{-1}$.`,
      r`Puissance : diagonale, binôme (si les matrices commutent) ou récurrence.`,
      r`Inversible : $AX = 0$ n'a que la solution nulle ; rang $n$ ; en taille $2$, $ad - bc \neq 0$.`,
      r`Transition en colonnes : $U_{n+1} = MU_n$, donc $U_n = M^nU_0$. État stable : $MU = U$ et somme $1$.`
    ],
    flashcards: [
      { q: r`Les trois opérations élémentaires sur les lignes ?`, a: r`Échanger deux lignes, multiplier une ligne par un nombre non nul, ajouter à une ligne un multiple d'une autre.` },
      { q: r`Nombre de solutions d'un système compatible de rang $r < p$ ($p$ inconnues) ?`, a: r`Une infinité, avec $p - r$ inconnues secondaires.` },
      { q: r`Transposée d'un produit $AB$ ?`, a: r`$(AB)^{T} = B^{T}A^{T}$.` },
      { q: r`Inverse de $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ si $ad - bc \neq 0$ ?`, a: r`$\dfrac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.` },
      { q: r`Condition pour appliquer la formule du binôme à $(A + B)^n$ ?`, a: r`$AB = BA$.` },
      { q: r`Quand une matrice triangulaire est-elle inversible ?`, a: r`Quand tous ses coefficients diagonaux sont non nuls.` },
      { q: r`Rang de $A^{T}$ ?`, a: r`Le même que celui de $A$ (admis).` },
      { q: r`Évolution avec une matrice de transition $M$ en colonnes ?`, a: r`$U_{n+1} = MU_n$, donc $U_n = M^nU_0$.` },
      { q: r`Comment trouver l'état stable d'une matrice de transition $M$ ?`, a: r`On résout $MU = U$ avec des coordonnées de somme $1$.` }
    ]
  };
})();
