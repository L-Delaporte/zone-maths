/**
 * Cours L1-MAT : matrices, systèmes linéaires, pivot de Gauss, inverse, petits déterminants. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-MAT'] = {
    title: r`L1-MAT : Calcul matriciel, systèmes linéaires et pivot de Gauss`,
    domain: 'Algèbre Linéaire',
    intro: r`Un système de trois équations à trois inconnues tient dans un tableau de nombres : une **matrice**. Résoudre le système revient alors à transformer ce tableau, toujours avec la même méthode.

**La question du chapitre :** un système a-t-il une solution, aucune ou une infinité, et comment les trouver toutes ? La réponse tient dans une seule méthode, le **pivot de Gauss**. Elle sert dans toute l'algèbre linéaire.`,
    prerequis: [
      { id: 'L1-LOG', pour: 'sommes, formule du binôme, vocabulaire des groupes et des anneaux' },
      { pour: 'résolution d\'un système de deux équations à deux inconnues' }
    ],
    objectives: [
      r`Calculer une somme, un produit, une transposée, une trace.`,
      r`Résoudre un système linéaire par le pivot de Gauss et écrire toutes ses solutions.`,
      r`Lire le rang d'une matrice et en déduire le nombre de solutions.`,
      r`Démontrer qu'une matrice est inversible et calculer son inverse.`,
      r`Calculer les puissances d'une matrice avec le binôme ou un polynôme annulateur.`,
      r`Calculer un déterminant de taille $2$ ou $3$.`
    ],
    keyPoints: [
      {
        title: r`1. Matrices : somme et produit`,
        content: r`Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

:::definition
Une **matrice** à $n$ lignes et $p$ colonnes est un tableau de nombres. On note $a_{ij}$ le coefficient de la **ligne $i$** et de la **colonne $j$**. L'ensemble de ces matrices se note $\mathcal{M}_{n,p}(\mathbb{K})$, ou $\mathcal{M}_n(\mathbb{K})$ si $n = p$ (matrices **carrées**).
:::

On additionne deux matrices de même taille, et on multiplie une matrice par un nombre, coefficient par coefficient. Le produit suit une autre règle.

:::definition Produit de deux matrices
Si $A$ a **autant de colonnes** que $B$ a de lignes ($p$), le produit $AB$ existe et
$$(AB)_{ij} = \sum_{k=1}^{p} a_{ik}\,b_{kj}.$$
On multiplie la ligne $i$ de $A$ par la colonne $j$ de $B$, terme à terme, puis on additionne.
:::

:::exemple
$$\begin{pmatrix} 1 & 2 & 0 \\ 3 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 5 & 2 \\ 3 & 4 \end{pmatrix}.$$
En haut à gauche : $1 \times 1 + 2 \times 2 + 0 \times 0 = 5$. Une matrice $2 \times 3$ fois une matrice $3 \times 2$ donne une matrice $2 \times 2$.
:::

:::propriete Règles de calcul
• $(AB)C = A(BC)$ et $A(B + C) = AB + AC$.
• La **matrice identité** $I_n$ (des $1$ sur la diagonale, des $0$ ailleurs) vérifie $AI_n = I_nA = A$.

Ainsi, $\mathcal{M}_n(\mathbb{K})$ est un anneau.
:::

:::attention Trois réflexes à perdre
• $AB \neq BA$ en général. Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ : $AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ et $BA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$.
• $AB = 0$ n'entraîne ni $A = 0$ ni $B = 0$ : ici, $A^2 = 0$.
• $AB = AC$ n'entraîne pas $B = C$, sauf si $A$ est inversible (partie 5).
:::

:::question A-t-on $(A + B)^2 = A^2 + 2AB + B^2$ ?
En général, non : $(A + B)^2 = A^2 + AB + BA + B^2$. La formule habituelle est vraie si $AB = BA$.
:::`
      },
      {
        title: r`2. Transposée, trace et puissances`,
        content: r`:::definition Transposée
La **transposée** de $A$, notée $A^\top$ ou $\,{}^tA$, s'obtient en échangeant lignes et colonnes : son coefficient $(i, j)$ est $a_{ji}$.
• $A$ est **symétrique** si $A^\top = A$.
• $A$ est **antisymétrique** si $A^\top = -A$ (sa diagonale est alors nulle).
:::

:::propriete
$(A + B)^\top = A^\top + B^\top$ et $(AB)^\top = B^\top A^\top$ : l'ordre du produit s'inverse.
:::

:::exemple
Toute matrice carrée est la somme d'une matrice symétrique et d'une matrice antisymétrique : $A = \dfrac{A + A^\top}{2} + \dfrac{A - A^\top}{2}$. Pour $A = \begin{pmatrix} 1 & 4 \\ 2 & 3 \end{pmatrix}$ :
$$A = \begin{pmatrix} 1 & 3 \\ 3 & 3 \end{pmatrix} + \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}.$$
:::

:::definition Trace
La **trace** d'une matrice carrée est la somme de ses coefficients diagonaux : $\text{tr}(A) = \displaystyle\sum_{i=1}^{n} a_{ii}$. Elle vérifie $\text{tr}(A + B) = \text{tr}(A) + \text{tr}(B)$ et $\text{tr}(AB) = \text{tr}(BA)$.
:::

:::demonstration de $\text{tr}(AB) = \text{tr}(BA)$
1. $\text{tr}(AB) = \displaystyle\sum_{i} \sum_{k} a_{ik}b_{ki}$.
2. On échange l'ordre des deux sommes : $\displaystyle\sum_{k} \sum_{i} b_{ki}a_{ik}$. C'est $\text{tr}(BA)$.
:::

:::propriete Binôme de Newton
Si $AB = BA$, alors $(A + B)^m = \displaystyle\sum_{k=0}^{m} \binom{m}{k} A^k B^{m-k}$.
:::

Cette formule est très efficace quand les puissances de l'une des matrices finissent par s'annuler.

:::definition Matrice nilpotente
$N$ est **nilpotente** s'il existe $p \ge 1$ tel que $N^p = 0$. Le plus petit de ces entiers est son **indice de nilpotence**.
:::

:::exemple
$N = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$ vérifie $N^2 = \begin{pmatrix} 0 & 0 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ et $N^3 = 0$ : son indice est $3$.
:::

:::propriete
Une matrice de taille $n$, triangulaire supérieure avec des $0$ sur la diagonale, vérifie $N^n = 0$.
:::

:::demonstration
1. On montre par récurrence sur $k$ que $(N^k)_{ij} = 0$ dès que $j < i + k$. Pour $k = 1$, c'est l'hypothèse.
2. On passe de $k$ à $k + 1$ avec $(N^{k+1})_{ij} = \displaystyle\sum_{l} (N^k)_{il}\,n_{lj}$. Un terme non nul exige $l \ge i + k$ et $j \ge l + 1$, donc $j \ge i + k + 1$.
3. Pour $k = n$, on a toujours $j \le n < i + n$ : tous les coefficients de $N^n$ sont nuls.
:::`
      },
      {
        title: r`3. Résoudre un système : le pivot de Gauss`,
        content: r`:::idee
Un système « en escalier » se résout sans effort, de bas en haut. Le pivot de Gauss transforme n'importe quel système en un système en escalier qui a les mêmes solutions.
:::

:::definition Écriture matricielle
Le système $\begin{cases} x + 2y = 5 \\ 3x + 4y = 11 \end{cases}$ s'écrit $AX = B$, avec $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $X = \begin{pmatrix} x \\ y \end{pmatrix}$ et $B = \begin{pmatrix} 5 \\ 11 \end{pmatrix}$. La matrice $(A \mid B)$ est la **matrice augmentée**.
:::

:::definition Opérations élémentaires sur les lignes
• Échanger deux lignes : $L_i \leftrightarrow L_j$.
• Multiplier une ligne par un nombre **non nul** : $L_i \leftarrow \lambda L_i$.
• Ajouter à une ligne un multiple d'une **autre** ligne : $L_i \leftarrow L_i + \mu L_j$.
:::

:::theoreme
Une opération élémentaire ne change pas l'ensemble des solutions du système.
:::

:::demonstration
1. Les nouvelles équations sont des combinaisons des anciennes. Toute solution de l'ancien système est donc solution du nouveau.
2. Chaque opération s'annule par une opération du même type : $L_i \leftrightarrow L_j$ par elle-même, $L_i \leftarrow \lambda L_i$ par $L_i \leftarrow \frac{1}{\lambda}L_i$, $L_i \leftarrow L_i + \mu L_j$ par $L_i \leftarrow L_i - \mu L_j$.
3. On peut donc revenir en arrière : toute solution du nouveau système est solution de l'ancien.
:::

:::definition Forme échelonnée
Une matrice est **échelonnée** si chaque ligne non nulle commence par strictement plus de zéros que la ligne précédente, et si les lignes nulles sont en bas. Le premier coefficient non nul de chaque ligne est un **pivot**.
:::

:::exemple
Pour $\begin{cases} x + 2y = 5 \\ 3x + 4y = 11 \end{cases}$, on fait $L_2 \leftarrow L_2 - 3L_1$ :
$$\left(\begin{array}{cc|c} 1 & 2 & 5 \\ 3 & 4 & 11 \end{array}\right) \longrightarrow \left(\begin{array}{cc|c} 1 & 2 & 5 \\ 0 & -2 & -4 \end{array}\right).$$
Les pivots sont $1$ et $-2$. En remontant : $y = 2$, puis $x = 5 - 2 \times 2 = 1$.
:::

:::attention Une opération à la fois
Faire **en même temps** $L_1 \leftarrow L_1 - L_2$ et $L_2 \leftarrow L_2 - L_1$ n'est pas permis. Avec $x + y = 2$ et $x - y = 0$, on obtiendrait $2y = 2$ et $-2y = -2$ : l'information sur $x$ est perdue.
:::

:::remarque
Chaque opération revient à multiplier $A$ **à gauche** par une matrice inversible, appelée matrice élémentaire.
:::`
      },
      {
        title: r`4. Le rang donne le nombre de solutions`,
        content: r`:::definition Rang
Le **rang** de $A$, noté $\text{rg}(A)$, est le nombre de pivots d'une forme échelonnée de $A$.
:::

:::exemple
Pour $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, l'opération $L_2 \leftarrow L_2 - 2L_1$ donne $\begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}$ : un seul pivot, donc $\text{rg}(A) = 1$.
:::

On peut échelonner une matrice de plusieurs façons. Heureusement, le nombre de pivots est toujours le même.

:::demonstration que le rang ne dépend pas des calculs
1. Les opérations sur les lignes ne changent pas les solutions de $AX = 0$. Elles ne changent donc pas les relations entre les colonnes de $A$ (par exemple $C_3 = C_1 + 2C_2$).
2. Sur une forme échelonnée, une colonne contient un pivot si et seulement si elle n'est pas combinaison des colonnes situées à sa gauche.
3. La position des pivots ne dépend donc que de $A$, et leur nombre aussi.
:::

:::theoreme Discussion d'un système
Soit $AX = B$ un système à $p$ inconnues.

| Situation | Solutions |
|:---|:---|
| $\text{rg}(A \mid B) > \text{rg}(A)$ | aucune (système **incompatible**) |
| $\text{rg}(A \mid B) = \text{rg}(A) = p$ | une seule |
| $\text{rg}(A \mid B) = \text{rg}(A) < p$ | une infinité, avec $p - \text{rg}(A)$ paramètres |
:::

Le premier cas se repère à une ligne « $0 = c$ » avec $c \neq 0$. Avec deux inconnues, chaque équation est une droite :

<svg class="geo-svg-figure" viewBox="0 0 460 190" width="460" height="190" style="width:100%; max-width:460px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois dessins de deux droites. Droites sécantes : une solution, le point commun. Droites parallèles : aucune solution. Droites confondues : une infinité de solutions." xmlns="http://www.w3.org/2000/svg"><path d="M6,8 L144,8 L144,138 L6,138 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="20" y1="118" x2="132" y2="34" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><line x1="20" y1="36" x2="132" y2="106" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5"/><circle cx="79.6" cy="73.3" r="4.5" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><path d="M161,8 L299,8 L299,138 L161,138 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="175" y1="100" x2="287" y2="30" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><line x1="175" y1="126" x2="287" y2="56" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5"/><path d="M316,8 L454,8 L454,138 L316,138 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="330" y1="113" x2="442" y2="38" stroke="var(--fig-bleu, #2563eb)" stroke-width="7" opacity="0.45"/><line x1="330" y1="113" x2="442" y2="38" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="75" y="160" fill="var(--text-main, #0f172a)" text-anchor="middle">sécantes</text><text x="75" y="179" fill="var(--text-muted, #64748b)" text-anchor="middle" font-weight="400">une solution</text><text x="230" y="160" fill="var(--text-main, #0f172a)" text-anchor="middle">parallèles</text><text x="230" y="179" fill="var(--text-muted, #64748b)" text-anchor="middle" font-weight="400">aucune solution</text><text x="385" y="160" fill="var(--text-main, #0f172a)" text-anchor="middle">confondues</text><text x="385" y="179" fill="var(--text-muted, #64748b)" text-anchor="middle" font-weight="400">une infinité</text></g></svg>

:::propriete Forme des solutions
Si $X_0$ est une solution de $AX = B$, toutes les solutions sont les $X_0 + Y$, où $AY = 0$.
:::

:::demonstration
$AX = B$ équivaut à $AX = AX_0$, c'est-à-dire $A(X - X_0) = 0$. On pose $Y = X - X_0$.
:::

:::propriete
Pour une matrice à $n$ lignes et $p$ colonnes, $\text{rg}(A) \le \min(n, p)$ : il y a au plus un pivot par ligne et par colonne. On admet ici que $\text{rg}(A^\top) = \text{rg}(A)$.
:::

:::remarque
Au chapitre L1-APP, on verra que le rang est aussi la dimension de l'espace engendré par les colonnes.
:::

:::question Un système de $3$ équations à $5$ inconnues peut-il avoir une seule solution ?
Non. Son rang est au plus $3$, donc $p - \text{rg}(A) \ge 5 - 3 = 2$. S'il est compatible, il a une infinité de solutions, avec au moins deux paramètres.
:::`
      },
      {
        title: r`5. Matrices inversibles`,
        content: r`Pour résoudre $3x = 7$, on multiplie par l'inverse de $3$. On cherche l'équivalent pour $AX = B$.

:::definition
$A \in \mathcal{M}_n(\mathbb{K})$ est **inversible** s'il existe une matrice $B$ telle que $AB = BA = I_n$. Cette matrice est unique et se note $A^{-1}$.
:::

Alors $AX = B$ équivaut à $X = A^{-1}B$.

:::propriete
Si $A$ et $B$ sont inversibles : $(AB)^{-1} = B^{-1}A^{-1}$ (l'ordre s'inverse) et $(A^\top)^{-1} = (A^{-1})^\top$. Les matrices inversibles de taille $n$ forment un groupe pour la multiplication, noté $GL_n(\mathbb{K})$.
:::

:::theoreme Reconnaître une matrice inversible
Pour $A \in \mathcal{M}_n(\mathbb{K})$, les affirmations suivantes sont équivalentes :
1. $A$ est inversible ;
2. la seule solution de $AX = 0$ est $X = 0$ ;
3. $\text{rg}(A) = n$ ;
4. pour tout $B$, le système $AX = B$ a une unique solution ;
5. il existe $B$ telle que $BA = I_n$.
:::

:::demonstration
On suit le cercle $1 \Rightarrow 5 \Rightarrow 2 \Rightarrow 3 \Rightarrow 4 \Rightarrow 1$.
1. $1 \Rightarrow 5$ : $B = A^{-1}$ convient.
2. $5 \Rightarrow 2$ : si $AX = 0$, alors $X = BAX = 0$.
3. $2 \Rightarrow 3$ : sans solution non nulle, il n'y a aucun paramètre, donc $n - \text{rg}(A) = 0$.
4. $3 \Rightarrow 4$ : avec $n$ pivots, aucune ligne n'est nulle. Le système est toujours compatible, sans paramètre.
5. $4 \Rightarrow 1$ : en résolvant $AX = e_j$ pour chaque colonne $e_j$ de $I_n$, on obtient $C$ telle que $AC = I_n$.
6. Il reste à voir que $CA = I_n$. Or $A(CA - I_n) = (AC)A - A = 0$. D'après 4, chaque colonne de $CA - I_n$ est nulle. Donc $CA = I_n$.
:::

La dernière condition est utile en pratique : **un seul des deux produits suffit** pour une matrice carrée.

:::exemple Une matrice donnée par une relation
Si $A^2 = 2A + 3I_n$, alors $A(A - 2I_n) = 3I_n$. Donc $A$ est inversible et $A^{-1} = \frac{1}{3}(A - 2I_n)$.
:::

:::propriete
Une matrice nilpotente n'est jamais inversible.
:::

:::demonstration
Si $N^p = 0$ et si $N$ était inversible, on multiplierait par $(N^{-1})^p$ et on obtiendrait $I_n = 0$ : impossible.
:::

:::question $AB$ est inversible et $A$, $B$ sont carrées. $A$ et $B$ sont-elles inversibles ?
Oui. Si $BX = 0$, alors $ABX = 0$, donc $X = 0$ : $B$ est inversible. Puis $A = (AB)B^{-1}$ est un produit de matrices inversibles.
:::`
      },
      {
        title: r`6. Calculer un inverse : la méthode de Gauss-Jordan`,
        content: r`:::methode
On écrit $A$ et $I_n$ côte à côte. On applique des opérations sur les lignes jusqu'à obtenir $I_n$ à gauche. On lit alors $A^{-1}$ à droite :
$$(A \mid I_n) \longrightarrow (I_n \mid A^{-1}).$$
Si une ligne nulle apparaît à gauche, $A$ n'est pas inversible.
:::

:::demonstration
1. Chaque opération est une multiplication à gauche par une matrice élémentaire. À la fin, $E_r \cdots E_1A = I_n$.
2. Donc $E_r \cdots E_1 = A^{-1}$.
3. Les mêmes opérations ont été appliquées à $I_n$. À droite, on lit $E_r \cdots E_1I_n = A^{-1}$.
:::

En taille $2$, une formule suffit.

:::propriete Inverse d'une matrice $2 \times 2$
Si $ad - bc \neq 0$ :
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}.$$
Si $ad - bc = 0$, la matrice n'est pas inversible.
:::

:::demonstration
1. On calcule $\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = (ad - bc)\,I_2$.
2. Si $ad - bc \neq 0$, on divise : la formule est démontrée.
3. Si $ad - bc = 0$, ce produit est nul. Si $A$ était inversible, la seconde matrice serait nulle, donc $a = b = c = d = 0$, et $A = 0$ : contradiction.
:::

:::exemple
$\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$, car $2 \times 3 - 1 \times 5 = 1$.
:::`
      },
      {
        title: r`7. Déterminants de taille 2 et 3`,
        content: r`:::idee
Le déterminant est un nombre qui dit, à lui seul, si une matrice carrée est inversible.
:::

:::definition
$$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc.$$
En taille $3$, on **développe selon la première ligne**. Chaque coefficient est multiplié par le déterminant $2 \times 2$ obtenu en rayant sa ligne et sa colonne, avec les signes $+$, $-$, $+$ :
$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}.$$
:::

:::exemple
$$\begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{vmatrix} = 1(0 - 24) - 2(0 - 20) + 3(0 - 5) = -24 + 40 - 15 = 1.$$
:::

:::theoreme
Une matrice de taille $2$ ou $3$ est inversible si et seulement si son déterminant est **non nul**.
:::

Ce théorème est vrai en toute taille $n$. Le déterminant d'ordre $n$ est défini au chapitre L2-DET, où les propriétés suivantes sont démontrées.

:::propriete Calculer plus vite ($n = 2$ ou $3$)
• $\det(AB) = \det(A)\det(B)$ et $\det(A^\top) = \det(A)$.
• $\det(\lambda A) = \lambda^n\det(A)$.
• Le déterminant d'une matrice **triangulaire** est le produit de ses coefficients diagonaux.
• Échanger deux lignes **change le signe** du déterminant.
• $L_i \leftarrow \lambda L_i$ le multiplie par $\lambda$.
• $L_i \leftarrow L_i + \mu L_j$ (avec $j \neq i$) ne le change pas.
:::

:::exemple Avec des opérations sur les lignes
Dans le calcul précédent, $L_3 \leftarrow L_3 - 5L_1$, puis $L_3 \leftarrow L_3 + 4L_2$ :
$$\begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 0 & -4 & -15 \end{vmatrix} = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 0 & 0 & 1 \end{vmatrix} = 1.$$
:::

:::attention
$\det(A + B) \neq \det(A) + \det(B)$ en général. Par exemple, $\det(I_2 + I_2) = 4$, alors que $\det(I_2) + \det(I_2) = 2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre un système linéaire par le pivot de Gauss',
        example: r`Résoudre dans $\mathbb{R}^3$ le système $\begin{cases} x + y + 2z = 3 \\ 2x + 3y + 5z = 7 \\ x + 2y + 3z = 4 \end{cases}$.`,
        steps: [
          r`**Éliminer $x$ des lignes 2 et 3.** $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$ donnent deux fois $y + z = 1$.`,
          r`**Éliminer $y$ de la ligne 3.** $L_3 \leftarrow L_3 - L_2$ donne $0 = 0$ : l'équation disparaît.`,
          r`**Compter les pivots.** Il reste $x + y + 2z = 3$ et $y + z = 1$ : deux pivots pour trois inconnues, donc $3 - 2 = 1$ paramètre.`,
          r`**Remonter.** On garde $z$ comme paramètre : $y = 1 - z$, puis $x = 3 - y - 2z = 2 - z$.`,
          r`**Conclure.** $\mathcal{S} = \{(2 - z,\ 1 - z,\ z) \mid z \in \mathbb{R}\}$. C'est la droite qui passe par $(2, 1, 0)$, dirigée par $(-1, -1, 1)$.`,
          r`**Contrôler.** Pour $z = 1$, $(1, 0, 1)$ donne bien $3$, $7$ et $4$.`
        ]
      },
      {
        title: 'Méthode : Discuter un système selon un paramètre',
        example: r`Résoudre, selon le réel $m$, le système $\begin{cases} mx + y = 1 \\ x + my = 1 \end{cases}$.`,
        steps: [
          r`**Choisir un pivot sans paramètre.** Diviser par $m$ obligerait à traiter $m = 0$ à part. On échange les deux lignes : $x + my = 1$ devient la première.`,
          r`**Éliminer.** $L_2 \leftarrow L_2 - mL_1$ donne $(1 - m^2)y = 1 - m$.`,
          r`**Cas $m \neq 1$ et $m \neq -1$.** Il y a deux pivots, donc une seule solution : $y = \dfrac{1 - m}{1 - m^2} = \dfrac{1}{1 + m}$, puis $x = 1 - my = \dfrac{1}{1 + m}$.`,
          r`**Cas $m = 1$.** La ligne devient $0 = 0$. Les solutions sont les couples $(1 - y,\ y)$, $y \in \mathbb{R}$.`,
          r`**Cas $m = -1$.** La ligne devient $0 = 2$ : aucune solution.`,
          r`**Contrôle.** Le déterminant $m^2 - 1$ s'annule exactement pour $m = 1$ et $m = -1$.`
        ]
      },
      {
        title: 'Méthode : Inverser une matrice 3 × 3 par Gauss-Jordan',
        example: r`Inverser $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$.`,
        steps: [
          r`**Matrice augmentée.** $\left(\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\ 0 & 1 & 4 & 0 & 1 & 0 \\ 5 & 6 & 0 & 0 & 0 & 1 \end{array}\right)$.`,
          r`**Descente.** $L_3 \leftarrow L_3 - 5L_1$, puis $L_3 \leftarrow L_3 + 4L_2$. La ligne 3 devient $(0,\ 0,\ 1 \mid -5,\ 4,\ 1)$. Il y a trois pivots : $A$ est inversible.`,
          r`**Remontée, colonne 3.** $L_2 \leftarrow L_2 - 4L_3$ donne $(0,\ 1,\ 0 \mid 20,\ -15,\ -4)$. $L_1 \leftarrow L_1 - 3L_3$ donne $(1,\ 2,\ 0 \mid 16,\ -12,\ -3)$.`,
          r`**Remontée, colonne 2.** $L_1 \leftarrow L_1 - 2L_2$ donne $(1,\ 0,\ 0 \mid -24,\ 18,\ 5)$.`,
          r`**Conclusion.** $A^{-1} = \begin{pmatrix} -24 & 18 & 5 \\ 20 & -15 & -4 \\ -5 & 4 & 1 \end{pmatrix}$.`,
          r`**Contrôle.** Première ligne de $A$ par première colonne de $A^{-1}$ : $-24 + 40 - 15 = 1$.`
        ]
      },
      {
        title: 'Méthode : Calculer une puissance avec le binôme',
        example: r`Calculer $A^n$ pour $A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$.`,
        steps: [
          r`**Décomposer.** $A = 2I_3 + N$ avec $N = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$.`,
          r`**Vérifier les hypothèses.** $2I_3$ commute avec toute matrice. De plus, $N^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ et $N^3 = 0$.`,
          r`**Appliquer le binôme.** Il ne reste que trois termes : $A^n = 2^nI_3 + n2^{n-1}N + \dfrac{n(n-1)}{2}2^{n-2}N^2$ (pour $n \ge 2$).`,
          r`**Contrôle.** Pour $n = 2$ : $A^2 = 4I_3 + 4N + N^2$, ce qui est bien $(2I_3 + N)^2$.`
        ]
      },
      {
        title: 'Méthode : Utiliser un polynôme annulateur',
        example: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$. Calculer $A^{-1}$ et $A^n$.`,
        steps: [
          r`**Trouver une relation.** $A^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix} = 2A + 3I_2$. Donc $A^2 - 2A - 3I_2 = 0$.`,
          r`**Inverse.** $A(A - 2I_2) = 3I_2$, donc $A^{-1} = \dfrac{1}{3}(A - 2I_2) = \dfrac{1}{3}\begin{pmatrix} -1 & 2 \\ 2 & -1 \end{pmatrix}$.`,
          r`**Puissances : diviser $X^n$.** $X^n = (X^2 - 2X - 3)Q + aX + b$. Les racines de $X^2 - 2X - 3$ sont $3$ et $-1$, donc $3a + b = 3^n$ et $-a + b = (-1)^n$.`,
          r`**Résoudre.** $a = \dfrac{3^n - (-1)^n}{4}$ et $b = \dfrac{3^n + 3(-1)^n}{4}$.`,
          r`**Remplacer $X$ par $A$.** Le premier terme s'annule : $A^n = aA + bI_2$.`,
          r`**Contrôle.** Pour $n = 1$ : $a = 1$ et $b = 0$, on retrouve $A$.`
        ]
      }
    ],
    traps: [
      r`Le produit n'est pas commutatif. On ne regroupe pas $AB$ et $BA$, et le binôme exige $AB = BA$.`,
      r`$AB = 0$ n'entraîne pas $A = 0$ ou $B = 0$. On ne simplifie par $A$ que si $A$ est inversible.`,
      r`$(AB)^{-1} = B^{-1}A^{-1}$ et $(AB)^\top = B^\top A^\top$ : l'ordre s'inverse.`,
      r`$\det(\lambda A) = \lambda^n\det(A)$, et non $\lambda\det(A)$ : chaque ligne est multipliée par $\lambda$.`,
      r`Ne pas modifier deux lignes en même temps en les utilisant l'une contre l'autre.`,
      r`Ne pas diviser par un paramètre avant d'avoir traité le cas où il est nul.`
    ],
    recap: [
      r`$(AB)_{ij}$ : ligne $i$ de $A$ par colonne $j$ de $B$. En général, $AB \neq BA$.`,
      r`Les opérations élémentaires sur les lignes ne changent pas les solutions.`,
      r`Le rang est le nombre de pivots d'une forme échelonnée.`,
      r`Un système compatible à $p$ inconnues a $p - \text{rg}(A)$ paramètres. Une ligne $0 = c$, $c \neq 0$ : aucune solution.`,
      r`$A$ est inversible $\iff$ $AX = 0$ n'a que la solution nulle $\iff$ $\text{rg}(A) = n$.`,
      r`Gauss-Jordan : $(A \mid I_n) \to (I_n \mid A^{-1})$.`,
      r`$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$. En taille $2$ ou $3$ : $A$ inversible $\iff \det(A) \neq 0$.`
    ],
    flashcards: [
      { q: r`Donner la formule du coefficient $(i, j)$ du produit $AB$.`, a: r`$(AB)_{ij} = \sum_{k=1}^{p} a_{ik}b_{kj}$ : ligne $i$ de $A$ par colonne $j$ de $B$.` },
      { q: r`Que vaut $(AB)^\top$ ? et $(AB)^{-1}$ si $A$ et $B$ sont inversibles ?`, a: r`$(AB)^\top = B^\top A^\top$ et $(AB)^{-1} = B^{-1}A^{-1}$.` },
      { q: r`Comment lit-on le rang d'une matrice sur une forme échelonnée ?`, a: r`C'est le nombre de pivots, c'est-à-dire de lignes non nulles.` },
      { q: r`Citer trois caractérisations de l'inversibilité de $A \in \mathcal{M}_n(\mathbb{K})$.`, a: r`$\text{rg}(A) = n$ ; $AX = 0 \implies X = 0$ ; il existe $B$ telle que $BA = I_n$ (et, avec le déterminant : $\det(A) \neq 0$).` },
      { q: r`Quand le système $AX = B$ est-il compatible ? Combien de paramètres pour les solutions ?`, a: r`Si et seulement si $\text{rg}(A \mid B) = \text{rg}(A)$. Il y a alors $p - \text{rg}(A)$ paramètres, où $p$ est le nombre d'inconnues.` },
      { q: r`Quel est l'effet de $L_i \leftarrow L_i + \mu L_j$ sur le déterminant ?`, a: r`Aucun. Un échange de lignes change le signe, et $L_i \leftarrow \lambda L_i$ multiplie par $\lambda$.` },
      { q: r`Qu'est-ce qu'une matrice nilpotente ? Peut-elle être inversible ?`, a: r`Une matrice dont une puissance est nulle. Elle n'est jamais inversible.` }
    ]
  };
})();
