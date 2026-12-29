/**
 * Cours TX5 : matrices, graphes et chaînes de Markov. Format : README, « Cours ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const { C, fig, T, L, rect, cercle, ligne, polygone, point } = window.MathsGenerators.atelierFigures;

  /** Pointe de flèche en B, dans la direction de A vers B */
  const pointe = (A, B, c) => { const a = Math.atan2(B[1] - A[1], B[0] - A[0]), p = (t) => [B[0] - 10 * Math.cos(a + t), B[1] - 10 * Math.sin(a + t)]; return polygone([B, p(0.42), p(-0.42)], { fond: c, f: 1, c, w: 1 }); };
  /** Graphe orienté. S : [nom, x, y] ; F : [départ, arrivée, poids ou '', couleur] ; les boucles sont tournées vers l'extérieur */
  const RAYON = 17;
  const oriente = (S, F) => {
    const O = [S.reduce((s, p) => s + p[1], 0) / S.length, S.reduce((s, p) => s + p[2], 0) / S.length], suite = (n, f) => Array.from({ length: n + 1 }, (_, k) => f(k / n));
    return F.map(([i, j, t, c = C.encre]) => {
      const A = S[i].slice(1), B = S[j].slice(1), loin = (P, Q, d) => Math.hypot(P[0] - Q[0], P[1] - Q[1]) > d; let P, M;
      if (i === j) {
        const a = Math.atan2(A[1] - O[1], A[0] - O[0]), u = [Math.cos(a), Math.sin(a)], K = [A[0] + 28 * u[0], A[1] + 28 * u[1]];
        P = suite(40, (t2) => [K[0] + 16 * Math.cos(a + Math.PI + 2 * Math.PI * t2), K[1] + 16 * Math.sin(a + Math.PI + 2 * Math.PI * t2)]).filter((p) => loin(p, A, RAYON + 1));
        M = [A[0] + (58 + 4 * Math.abs(u[0])) * u[0], A[1] + 58 * u[1]];
      } else {
        const l = Math.hypot(B[0] - A[0], B[1] - A[1]), b = F.some((f) => f[0] === j && f[1] === i) ? 46 : 0, K = [(A[0] + B[0]) / 2 + b * (B[1] - A[1]) / l, (A[1] + B[1]) / 2 - b * (B[0] - A[0]) / l];
        const q = (t2) => [0, 1].map((k) => (1 - t2) ** 2 * A[k] + 2 * t2 * (1 - t2) * K[k] + t2 * t2 * B[k]);
        P = suite(60, q).filter((p) => loin(p, A, RAYON) && loin(p, B, RAYON + 1)); M = q(0.5);
      }
      const z = P[P.length - 1];
      return ligne(P.slice(0, -2), { c, w: 2 }) + pointe(P[P.length - 5], z, c) + (t ? T(M[0], M[1] + 5, t, { c, h: 1 }) : '');
    }).join('') + S.map(([n, x, y]) => cercle(x, y, RAYON, { fond: C.fond, f: 1, w: 2 }) + T(x, y + 5, n, { g: 700 })).join('');
  };

  // Ligne 1 de A, colonne 2 de B
  const paren = (x, y, h, s) => ligne(Array.from({ length: 13 }, (_, k) => { const t = -1 + k / 6; return [x + s * 7 * t * t, y + h * t]; }), { w: 1.8 });
  const table = (x, y, M) => M.map((l, i) => l.map((v, j) => T(x + 34 * j, y + 32 * i + 5, v, { t: 17 })).join('')).join('') + paren(x - 24, y + 16, 32, 1) + paren(x + 58, y + 16, 32, -1);
  const PRODUIT = fig('Produit de deux matrices. La ligne 1 de A, formée de 2 et 1, est encadrée. La colonne 2 de B, formée de 3 et 2, est encadrée. Le coefficient ligne 1, colonne 2 du produit AB est encadré : il vaut 8.',
    rect(-16, -16, 66, 32, { fond: C.bleu, c: C.bleu }) + rect(142, -16, 32, 64, { fond: C.orange, c: C.orange }) + rect(260, -16, 32, 32, { fond: C.vert, c: C.vert })
    + table(0, 0, [[2, 1], [0, 3]]) + T(81, 21, '×', { t: 17 }) + table(124, 0, [[4, 3], [5, 2]]) + T(205, 21, '=', { t: 17 }) + table(242, 0, [[13, 8], [15, 6]])
    + T(17, 70, 'A') + T(141, 70, 'B') + T(259, 70, 'AB') + T(141, 98, '2 × 3 + 1 × 2 = 8', { c: C.vert, t: 15 }));

  // Graphe non orienté : AB, AC, AD, BD, DE
  const N = { A: [70, 20], B: [20, 95], C: [160, 20], D: [130, 95], E: [230, 95] }, O5 = { A: [-14, -4], B: [-14, 5], C: [14, -4], D: [0, 23], E: [15, 5] };
  const GRAPHE = fig('Graphe non orienté. Sommets : A, B, C, D, E. Arêtes : AB, AC, AD, BD, DE.',
    ['AB', 'AC', 'AD', 'BD', 'DE'].map((e) => L(...N[e[0]], ...N[e[1]], { c: C.bleu, w: 2.4 })).join('') + Object.keys(N).map((k) => point(N[k]) + T(N[k][0] + O5[k][0], N[k][1] + O5[k][1], k, { g: 700 })).join(''));

  const ORIENTE = fig('Graphe orienté. Sommets : A, B, C. Flèches : de A vers B, de A vers C, de C vers A, de B vers C, et une boucle de B vers B.',
    oriente([['A', 30, 130], ['B', 125, 45], ['C', 220, 130]], [[0, 1, ''], [0, 2, ''], [2, 0, ''], [1, 2, ''], [1, 1, '']]));

  const VELOS = fig('Graphe probabiliste à deux états, G pour la gare et C pour le campus. De G vers G : 0,7. De G vers C : 0,3. De C vers G : 0,2. De C vers C : 0,8.',
    oriente([['G', 90, 60], ['C', 230, 60]], [[0, 0, '0,7', C.bleu], [0, 1, '0,3', C.bleu], [1, 0, '0,2', C.orange], [1, 1, '0,8', C.orange]]));

  // Probabilité d'être à la gare, pour deux départs
  const X = (n) => 40 + 34 * n, Y = (p) => 170 - 150 * p, serie = (v0) => Array.from({ length: 9 }, (_, n) => [X(n), Y(0.4 + (v0 - 0.4) * 0.5 ** n)]);
  const trace = (v0, c) => ligne(serie(v0), { c, w: 1.5, d: '3 4' }) + serie(v0).map(([x, y]) => cercle(x, y, 4, { fond: c, f: 1, c, w: 1 })).join('');
  const EVOLUTION = fig('Probabilité que le vélo soit à la gare le jour n, pour n de 0 à 8. Un vélo parti de la gare : 1, puis 0,7, puis 0,55, puis 0,475, etc. Un vélo parti du campus : 0, puis 0,2, puis 0,3, puis 0,35, etc. Les deux suites de points se rapprochent de la droite horizontale 0,4.',
    L(X(0), Y(0.4), X(8) + 8, Y(0.4), { c: C.vert, w: 2, d: '7 5' }) + L(X(0), Y(0), X(8) + 12, Y(0)) + L(X(0), Y(0), X(0), Y(1) - 8)
    + [0, 2, 4, 6, 8].map((n) => L(X(n), Y(0), X(n), Y(0) + 5) + T(X(n), Y(0) + 20, n, { t: 13 })).join('') + [[0, '0'], [0.4, '0,4'], [1, '1']].map(([p, t]) => L(X(0) - 5, Y(p), X(0), Y(p)) + T(X(0) - 9, Y(p) + 5, t, { a: 'end', t: 13 })).join('')
    + trace(1, C.bleu) + trace(0, C.orange) + T(X(1) + 12, Y(0.75), 'départ de la gare', { a: 'start', c: C.bleu }) + T(X(2) + 4, Y(0.13), 'départ du campus', { a: 'start', c: C.orange }) + T(X(8) + 4, Y(0) + 38, 'jour n', { a: 'end', t: 13 }));

  window.MATHS_COURSES = window.MATHS_COURSES || {};
  const avant = window.MATHS_COURSES['TX5'] || {};
  window.MATHS_COURSES['TX5'] = {
    title: 'TX5 : Calcul matriciel, graphes et chaînes de Markov',
    domain: 'Mathématiques Expertes',
    intro: r`Une ville a deux parcs de vélos : la gare et le campus. Chaque jour, $30\,\%$ des vélos de la gare finissent au campus, et $20\,\%$ de ceux du campus à la gare.

**La question du chapitre :** l'un des deux parcs va-t-il se vider, ou la répartition se stabilise-t-elle ?`,
    prerequis: [
      { id: '1S1', pour: 'probabilités conditionnelles, arbres, formule des probabilités totales' },
      { id: 'TA1', pour: 'rédiger une démonstration par récurrence' },
      { id: 'TA2', pour: r`limite de $q^n$ quand $-1 < q < 1$` },
      { id: 'TX2', pour: r`rotation de centre $O$ et d'angle $\theta$` }
    ],
    objectives: [
      'Calculer avec des matrices : somme, produit, inverse, puissances.',
      'Résoudre un système, étudier une suite de matrices.',
      'Associer une matrice à une transformation du plan.',
      'Décrire un graphe et compter ses chemins.',
      'Décrire une chaîne de Markov, prévoir son évolution, trouver sa distribution invariante.'
    ],
    keyPoints: [
      {
        title: '1. Lire une matrice, additionner',
        content: r`:::definition
Une **matrice** de format $n \times p$ est un tableau de réels à $n$ lignes et $p$ colonnes. Le **coefficient** $a_{ij}$ est à la ligne $i$ et à la colonne $j$ : la **ligne** d'abord.
:::

Une matrice **carrée** d'ordre $n$ a $n$ lignes et $n$ colonnes. Une matrice **ligne** n'a qu'une ligne, une matrice **colonne** qu'une colonne.

:::propriete Somme et produit par un réel
Pour deux matrices de **même format**, on additionne les coefficients de même place. Pour $kA$, on multiplie chaque coefficient par $k$.
:::

:::exemple
$$2\begin{pmatrix} 1 & -3 \\ 0 & 4 \end{pmatrix} + \begin{pmatrix} 5 & 1 \\ 2 & 0 \end{pmatrix} = \begin{pmatrix} 7 & -5 \\ 2 & 8 \end{pmatrix}$$
:::`
      },
      {
        title: '2. Multiplier deux matrices',
        content: r`:::idee
Un cahier coûte $2$ €, un classeur $3$ €. Léo achète $3$ cahiers et $2$ classeurs, Inès $1$ et $4$. Leurs dépenses, en euros :
$$\begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}\begin{pmatrix} 2 \\ 3 \end{pmatrix} = \begin{pmatrix} 3 \times 2 + 2 \times 3 \\ 1 \times 2 + 4 \times 3 \end{pmatrix} = \begin{pmatrix} 12 \\ 14 \end{pmatrix}$$
:::

:::definition Produit « ligne par colonne »
Le produit $AB$ existe si $A$ a autant de **colonnes** que $B$ a de **lignes**. Format : $(n \times p)$ par $(p \times q)$ donne $n \times q$. Le coefficient $(i, j)$ de $AB$ est :
$$c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{ip}b_{pj}$$
:::

` + PRODUIT + r`

On ne multiplie jamais case par case.

:::propriete Règles de calcul (quand les produits existent)
$(AB)C = A(BC)$, $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$.
:::

:::attention L'ordre compte
En général, $AB \neq BA$. On dit que $A$ et $B$ **commutent** quand $AB = BA$.
:::

:::question Que donne $BA$ avec les matrices de la figure ?
$$BA = \begin{pmatrix} 4 & 3 \\ 5 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} = \begin{pmatrix} 8 & 13 \\ 10 & 11 \end{pmatrix}$$
Ce n'est pas $AB$.
:::

:::question A-t-on $(A + B)^2 = A^2 + 2AB + B^2$ ?
Pas en général : $(A + B)^2 = A^2 + AB + BA + B^2$. On n'obtient $2AB$ que si $AB = BA$.
:::`
      },
      {
        title: '3. Inverser une matrice, résoudre un système',
        content: r`:::definition Matrice identité, matrice inverse
La **matrice identité** $I_n$ a des $1$ sur la diagonale et des $0$ ailleurs : $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. Pour $A$ carrée d'ordre $n$, $AI_n = I_nA = A$.

$A$ est **inversible** s'il existe une matrice $B$ telle que $AB = BA = I_n$. Cette matrice, unique, est l'**inverse** de $A$, notée $A^{-1}$.
:::

:::theoreme Inverse d'une matrice d'ordre 2
Le **déterminant** de $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ est $\det(A) = ad - bc$. $A$ est inversible si et seulement si $\det(A) \neq 0$, et alors :
$$A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
:::

:::exemple
$A = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$ a pour déterminant $3 \times 2 - 1 \times 4 = 2$, donc $A^{-1} = \dfrac{1}{2}\begin{pmatrix} 2 & -1 \\ -4 & 3 \end{pmatrix}$.

$\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ n'est pas inversible : $1 \times 4 - 2 \times 2 = 0$.
:::

:::question Comment trouver $A^{-1}$ si l'on sait seulement que $A^2 = 4A - 3I$ ?
On met $A$ en facteur : $A(4I - A) = 3I$. Donc $A^{-1} = \dfrac{1}{3}(4I - A)$.
:::

:::propriete Résoudre un système linéaire
Un système s'écrit $AX = B$, où $X$ est la colonne des inconnues. Si $A$ est inversible, l'unique solution est $X = A^{-1}B$.
:::`
      },
      {
        title: '4. Puissances d\'une matrice',
        content: r`:::definition
Pour une matrice carrée $A$ d'ordre $n$ : $A^0 = I_n$ et $A^{k+1} = A^k \times A$.
:::

:::propriete Matrice diagonale
$\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix}^n = \begin{pmatrix} a^n & 0 \\ 0 & b^n \end{pmatrix}$
:::

:::question L'énoncé donne $A = QDQ^{-1}$, avec $D$ diagonale. Que vaut $A^n$ ?
$A^n = QD^nQ^{-1}$. Par exemple, $A^2 = QDQ^{-1}QDQ^{-1} = QD^2Q^{-1}$, car $Q^{-1}Q = I$.
:::`
      },
      {
        title: '5. Suites de matrices colonnes',
        content: r`:::idee
Comme pour $u_{n+1} = au_n + b$, on cherche une solution constante, puis on étudie l'écart à cette constante.
:::

:::propriete
• Si $U_{n+1} = AU_n$, alors $U_n = A^nU_0$ (par récurrence).
• Si $U_{n+1} = AU_n + B$, on cherche une colonne $C$ telle que $C = AC + B$. Alors $V_n = U_n - C$ vérifie $V_{n+1} = AV_n$, donc $U_n = A^n(U_0 - C) + C$.
:::

:::exemple
$U_{n+1} = \begin{pmatrix} 0{,}5 & 0 \\ 0 & 0{,}2 \end{pmatrix}U_n + \begin{pmatrix} 3 \\ 4 \end{pmatrix}$ et $U_0 = \begin{pmatrix} 10 \\ 0 \end{pmatrix}$.
$C = AC + B$ donne $x = 0{,}5x + 3$ et $y = 0{,}2y + 4$, donc $C = \begin{pmatrix} 6 \\ 5 \end{pmatrix}$ et $U_0 - C = \begin{pmatrix} 4 \\ -5 \end{pmatrix}$ :
$$U_n = \begin{pmatrix} 6 + 4 \times 0{,}5^n \\ 5 - 5 \times 0{,}2^n \end{pmatrix}$$
:::`
      },
      {
        title: '6. Transformer le plan avec une matrice',
        content: r`:::definition
La matrice $A$ représente la transformation qui envoie le point $(x ; y)$ sur le point $(x' ; y')$ tel que $\begin{pmatrix} x' \\ y' \end{pmatrix} = A\begin{pmatrix} x \\ y \end{pmatrix}$.
:::

| Transformation | Matrice |
|---|---|
| Rotation de centre $O$ et d'angle $\theta$ | $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ |
| Homothétie de centre $O$ et de rapport $k$ | $\begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}$ |
| Symétrie d'axe $(Ox)$ | $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ |
| Symétrie d'axe $(Oy)$ | $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$ |

:::methode Reconnaître une matrice
La première colonne donne l'image de $(1 ; 0)$, la seconde celle de $(0 ; 1)$.
:::

:::question On applique la transformation de matrice $A$, puis celle de matrice $B$. Quelle matrice utiliser ?
$BA$, et non $AB$. L'image de $X$ est d'abord $AX$, puis $B(AX) = (BA)X$ : la première transformation est écrite à **droite**.
:::`
      },
      {
        title: '7. Décrire un graphe',
        content: r`:::definition
• Un **graphe** est formé de sommets, reliés par des **arêtes**. Deux sommets reliés sont **adjacents**.
• L'**ordre** du graphe est son nombre de sommets. Le **degré** d'un sommet est le nombre d'arêtes qui y aboutissent.
• Une **chaîne** est une suite d'arêtes qui se suivent. Sa **longueur** est son nombre d'arêtes. Elle peut repasser par un même sommet.
• Un graphe est **connexe** si deux sommets quelconques sont toujours reliés par une chaîne, et **complet** si ses sommets sont adjacents deux à deux.
:::

` + GRAPHE + r`

:::exemple
Ce graphe est connexe, d'ordre $5$. $A$ est de degré $3$. Il n'est pas complet : $B$ et $C$ ne sont pas adjacents.
:::

:::propriete Compter les arêtes
• La somme des degrés est le **double** du nombre d'arêtes. Ici, $3 + 2 + 1 + 3 + 1 = 10 = 2 \times 5$.
• Un graphe complet d'ordre $n$ a $\dfrac{n(n - 1)}{2}$ arêtes.
:::

:::question Un graphe est en $k$ morceaux séparés. Combien d'arêtes ajouter pour le rendre connexe ?
Au moins $k - 1$ : chaque nouvelle arête relie au mieux deux morceaux.
:::`
      },
      {
        title: '8. Compter des chemins avec la matrice d\'adjacence',
        content: r`Dans un graphe **orienté**, les arêtes sont des flèches. Un **chemin** suit leur sens. Une **boucle** relie un sommet à lui-même.

:::definition
Les sommets sont rangés dans un ordre fixé. La **matrice d'adjacence** $M$ a pour coefficient $(i, j)$ le nombre d'arêtes qui vont **de** $i$ **vers** $j$. Elle est symétrique si le graphe n'est pas orienté.
:::

` + ORIENTE + r`

Dans l'ordre $A$, $B$, $C$, départs en ligne et arrivées en colonne :
$$M = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \end{pmatrix} \qquad M^3 = \begin{pmatrix} 1 & 2 & 2 \\ 1 & 2 & 2 \\ 1 & 1 & 1 \end{pmatrix}$$

:::theoreme Nombre de chemins
Pour $n \geqslant 1$, le coefficient $(i, j)$ de $M^n$ est le nombre de chemins de longueur $n$ allant de $i$ à $j$ (de chaînes dans un graphe non orienté).
:::

:::exemple
Ligne $A$, colonne $C$ de $M^3$, on lit $2$ : il y a deux chemins de longueur $3$ de $A$ à $C$.
:::

:::question Quels sont ces deux chemins ?
$A \to B \to B \to C$, avec la boucle, et $A \to C \to A \to C$.
:::

:::demonstration Par récurrence sur $n$
1. **Initialisation.** Un chemin de longueur $1$ est une arête : il y en a $m_{ij}$ de $i$ à $j$.
2. **Hérédité.** On suppose la propriété vraie au rang $n$. Un chemin de longueur $n + 1$ de $i$ à $j$ est formé d'un chemin de longueur $n$ de $i$ à un sommet $k$, puis d'une arête de $k$ à $j$.
3. Pour $k$ fixé, on multiplie leurs nombres : coefficient $(i, k)$ de $M^n$ et $m_{kj}$. On additionne sur tous les $k$ : c'est le coefficient $(i, j)$ de $M^nM = M^{n+1}$.
:::`
      },
      {
        title: '9. Décrire une chaîne de Markov',
        content: r`:::definition
Une **chaîne de Markov** est une suite de variables aléatoires $(X_n)$, à valeurs dans un ensemble fini d'**états**. La probabilité de passer de l'état $i$ à l'état $j$, $p_{ij} = P_{\{X_n = i\}}(X_{n+1} = j)$, ne dépend ni de $n$, ni des états d'avant.
:::

Pour les vélos, avec $G$ pour la gare et $C$ pour le campus :

` + VELOS + r`

C'est un **graphe probabiliste** : les probabilités des flèches qui **partent** d'un sommet ont pour somme $1$.

La **matrice de transition** $P = (p_{ij})$ se lit « **de** la ligne **vers** la colonne » :

| de ↓ vers → | $G$ | $C$ |
|---|---|---|
| $G$ | $0{,}7$ | $0{,}3$ |
| $C$ | $0{,}2$ | $0{,}8$ |

Elle est **stochastique** : coefficients positifs, et somme $1$ sur chaque **ligne**.

:::exemple Probabilité d'une trajectoire
On multiplie. Partant de $G$, la trajectoire $G \to C \to C$ a pour probabilité $0{,}3 \times 0{,}8 = 0{,}24$.
:::

:::question Que signifie le coefficient $0{,}2$ ?
Si le vélo est au campus aujourd'hui, il sera à la gare demain avec la probabilité $0{,}2$ : on part de la ligne $C$.
:::`
      },
      {
        title: '10. Prévoir l\'évolution',
        content: r`La **distribution** (ou loi) de $X_n$ est la matrice **ligne** $\pi_n = (P(X_n = G) \quad P(X_n = C))$. On note $\pi_n(G)$ son premier coefficient. $\pi_0$ est la distribution **initiale**.

:::theoreme
$\pi_{n+1} = \pi_nP$ et $\pi_n = \pi_0P^n$. Le coefficient $(i, j)$ de $P^n$ est la probabilité de passer de l'état $i$ à l'état $j$ en $n$ transitions.
:::

:::exemple
Un vélo est à la gare : $\pi_0 = (1 \quad 0)$. Alors $\pi_1 = (0{,}7 \quad 0{,}3)$, puis
$$\pi_2(G) = 0{,}7 \times 0{,}7 + 0{,}3 \times 0{,}2 = 0{,}55$$
:::

:::demonstration
1. D'après la formule des probabilités totales, $P(X_{n+1} = j)$ est la somme sur $i$ des $P(X_n = i) \times p_{ij}$ : c'est le coefficient $j$ de $\pi_nP$.
2. $\pi_0 = \pi_0P^0$ et, si $\pi_n = \pi_0P^n$, alors $\pi_{n+1} = \pi_0P^nP = \pi_0P^{n+1}$.
3. Si on part de l'état $i$, $\pi_0$ a un $1$ en place $i$ et des $0$ ailleurs : $\pi_n$ est la ligne $i$ de $P^n$.
:::`
      },
      {
        title: '11. Vers un état stable ?',
        content: r`Voici $\pi_n(G)$, la probabilité d'être à la gare, pour deux départs différents :

` + EVOLUTION + r`

Les deux suites se rapprochent de $0{,}4$.

:::definition Distribution invariante (ou état stable)
C'est une matrice ligne $\pi$, à coefficients positifs et de somme $1$, telle que $\pi P = \pi$.
:::

:::propriete Deux états
Si $P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$ avec $0 < a + b < 2$, il y a une seule distribution invariante :
$$\pi = \left(\frac{b}{a + b} \quad \frac{a}{a + b}\right)$$
Quel que soit $\pi_0$, $(\pi_n)$ converge vers $\pi$.
:::

:::exemple Réponse à la question du chapitre
Ici $a = 0{,}3$ et $b = 0{,}2$, donc $\pi = (0{,}4 \quad 0{,}6)$. À long terme, $40\,\%$ des vélos sont à la gare : aucun parc ne se vide.
:::

:::question Y a-t-il toujours convergence ?
Non. Avec $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, un départ en $G$ donne tour à tour $(1 \quad 0)$ et $(0 \quad 1)$. Pourtant, $(0{,}5 \quad 0{,}5)$ est invariante. Avec deux états, l'écart à $\pi$ est multiplié par $1 - a - b$ à chaque étape : ici, par $-1$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre un système linéaire par inversion matricielle',
        example: r`Résoudre le système $\begin{cases} 3x + 2y = 7 \\ 5x + 4y = 11 \end{cases}$.`,
        steps: [
          r`**Écrire le système sous la forme $AX = B$.** $A = \begin{pmatrix} 3 & 2 \\ 5 & 4 \end{pmatrix}$, $X = \begin{pmatrix} x \\ y \end{pmatrix}$, $B = \begin{pmatrix} 7 \\ 11 \end{pmatrix}$.`,
          r`**Inverser $A$.** $\det(A) = 3 \times 4 - 2 \times 5 = 2 \neq 0$, donc $A^{-1} = \dfrac{1}{2}\begin{pmatrix} 4 & -2 \\ -5 & 3 \end{pmatrix}$.`,
          r`**Multiplier à gauche par $A^{-1}$.** $X = A^{-1}B = \dfrac{1}{2}\begin{pmatrix} 28 - 22 \\ -35 + 33 \end{pmatrix} = \begin{pmatrix} 3 \\ -1 \end{pmatrix}$.`,
          r`**Contrôler.** $5 \times 3 + 4 \times (-1) = 11$. La solution est $(3 ; -1)$.`
        ]
      },
      {
        title: 'Méthode : Compter des chemins dans un graphe',
        example: r`Un graphe non orienté a pour sommets $A$, $B$, $C$, $D$ et pour arêtes $A$–$B$, $A$–$C$, $A$–$D$, $B$–$C$, $C$–$D$. Combien y a-t-il de chaînes de longueur $3$ entre $B$ et $D$ ?`,
        steps: [
          r`**Écrire la matrice d'adjacence.** Dans l'ordre $A$, $B$, $C$, $D$ : $$M = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$$`,
          r`**Calculer la puissance.** $$M^3 = \begin{pmatrix} 4 & 5 & 5 & 5 \\ 5 & 2 & 5 & 2 \\ 5 & 5 & 4 & 5 \\ 5 & 2 & 5 & 2 \end{pmatrix}$$`,
          r`**Lire le coefficient, puis contrôler.** Ligne $B$, colonne $D$, on lit $2$ : $B$–$A$–$C$–$D$ et $B$–$C$–$A$–$D$.`
        ]
      },
      {
        title: 'Méthode : Étudier une chaîne de Markov à deux états',
        example: r`Un abonné du service $A$ le garde le lendemain avec la probabilité $0{,}9$. S'il utilise $B$, il passe à $A$ avec la probabilité $0{,}3$. Déterminer la distribution invariante.`,
        steps: [
          r`**Écrire la matrice de transition.** $P = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}3 & 0{,}7 \end{pmatrix}$.`,
          r`**Résoudre $\pi P = \pi$ avec $\pi = (x \quad y)$.** La première coordonnée donne $0{,}9x + 0{,}3y = x$, soit $0{,}3y = 0{,}1x$, donc $x = 3y$.`,
          r`**Utiliser $x + y = 1$.** $4y = 1$, donc $\pi = (0{,}75 \quad 0{,}25)$. À long terme : $A$ trois jours sur quatre.`
        ]
      },
      {
        title: 'Méthode : Déterminer une distribution invariante à trois états',
        example: r`Chaque minute, un robot se déplace entre trois zones $A$, $B$, $C$ selon la matrice $P = \begin{pmatrix} 0{,}6 & 0{,}4 & 0 \\ 0{,}2 & 0{,}6 & 0{,}2 \\ 0 & 0{,}2 & 0{,}8 \end{pmatrix}$. Déterminer la distribution invariante.`,
        steps: [
          r`**Écrire $\pi P = \pi$ avec $\pi = (x \quad y \quad z)$.** Première colonne de $P$ : $0{,}6x + 0{,}2y = x$. Troisième colonne : $0{,}2y + 0{,}8z = z$.`,
          r`**Exprimer $y$ et $z$ en fonction de $x$.** $0{,}2y = 0{,}4x$, donc $y = 2x$. Puis $0{,}2y = 0{,}2z$, donc $z = y = 2x$.`,
          r`**Utiliser $x + y + z = 1$.** $5x = 1$, donc $\pi = (0{,}2 \quad 0{,}4 \quad 0{,}4)$. On contrôle avec la deuxième colonne : $0{,}08 + 0{,}24 + 0{,}08 = 0{,}4$.`
        ]
      },
      {
        title: 'Méthode : Calculer les puissances d\'une matrice et en déduire une suite',
        example: r`Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$. Déterminer $A^n$, puis $U_n$ si $U_{n+1} = AU_n$ et $U_0 = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$.`,
        steps: [
          r`**Conjecturer.** $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ et $A^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$ : on conjecture $A^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$.`,
          r`**Démontrer par récurrence.** Vrai pour $n = 0$. Si c'est vrai au rang $k$, alors $A^{k+1} = A^kA = \begin{pmatrix} 1 & 2 + 2k \\ 0 & 1 \end{pmatrix}$, vrai au rang $k + 1$.`,
          r`**Calculer $U_n = A^nU_0$, puis contrôler.** $U_n = \begin{pmatrix} 1 + 2n \times 3 \\ 3 \end{pmatrix} = \begin{pmatrix} 1 + 6n \\ 3 \end{pmatrix}$. Pour $n = 0$, on retrouve $U_0$.`
        ]
      }
    ],
    traps: [
      r`On ne divise pas par une matrice. Si $AX = B$, alors $X = A^{-1}B$, et non $BA^{-1}$.`,
      r`$AB = 0$ n'entraîne pas $A = 0$ ou $B = 0$ : $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$.`,
      r`$\pi_n$ est une matrice **ligne**, placée à gauche : on écrit $\pi_nP$, et non $P\pi_n$.`
    ],
    recap: [
      r`**Produit** : ligne de $A$ par colonne de $B$. Format : $(n \times p)$ par $(p \times q)$ donne $n \times q$.`,
      r`**Système** : si $AX = B$ et $\det(A) \neq 0$, alors $X = A^{-1}B$.`,
      r`**Graphe** : le coefficient $(i, j)$ de $M^n$ compte les chemins de longueur $n$ de $i$ à $j$.`,
      r`**Transition** : **de** la ligne **vers** la colonne. Chaque ligne a pour somme $1$.`,
      r`**Évolution** : $\pi_{n+1} = \pi_nP$ et $\pi_n = \pi_0P^n$.`,
      r`**Distribution invariante** : $\pi P = \pi$, avec une somme égale à $1$.`
    ],
    flashcards: avant.flashcards // cartes d'origine, dans le même ordre : la progression des élèves est enregistrée par rang
  };
})();
