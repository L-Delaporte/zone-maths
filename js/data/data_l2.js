/**
 * Données pédagogiques universitaires de Licence 2 de Mathématiques (S3 & S4)
 * Synthétisant les enseignements d'Algèbre linéaire euclidienne, Analyse approfondie et Calcul différentiel
 */

// Cours : un fichier par chapitre, js/data/cours/<id>.js

window.MATHS_EXERCISES_L2 = {
  "L2-DET": [
    {
      "id": "L2-DET-1",
      "tier": 1,
      "type": "exact",
      "title": "Déterminant et dilatation d'une matrice nxn",
      "skill": "Comprendre l'homogénéité du déterminant",
      "statement": "Soit $A \\in \\mathcal{M}_4(\\mathbb{R})$ telle que $\\det(A) = 3$. Calculer $\\det(-2A)$.",
      "answer": "48",
      "placeholder": "Un nombre",
      "hint1": "Multiplier $A$ par $-2$, c'est multiplier par $-2$ chacune de ses lignes. Combien y en a-t-il ?",
      "hint2": "Le déterminant est linéaire par rapport à chaque ligne : pour $A \\in \\mathcal{M}_n(\\mathbb{R})$, $\\det(\\lambda A) = \\lambda^n \\det(A)$.",
      "solution": "Le déterminant est linéaire par rapport à chaque ligne. Dans $-2A$, les $4$ lignes sont multipliées par $-2$ : on sort donc $4$ fois le facteur $-2$.\n$\\det(-2A) = (-2)^4 \\det(A) = 16 \\times 3 = 48$.\nContrôle sur un cas simple : $\\det(-2I_4) = (-2)^4 = 16$, le produit des quatre coefficients diagonaux. L'erreur courante est de sortir le facteur une seule fois et d'écrire $-2 \\times 3 = -6$."
    },
    {
      "id": "L2-DET-2",
      "tier": 2,
      "type": "exact",
      "title": "Développement d'un déterminant 3x3",
      "skill": "Calculer un déterminant par développement selon une colonne",
      "statement": "Calculer le déterminant de $A = \\begin{pmatrix} 2 & 0 & 1 \\\\ 3 & 4 & 5 \\\\ 0 & 0 & 3 \\end{pmatrix}$.",
      "answer": "24",
      "placeholder": "Un nombre",
      "hint1": "Choisis la ligne ou la colonne qui contient le plus de zéros.",
      "hint2": "Sur la troisième ligne, seul le coefficient en position $(3, 3)$ n'est pas nul. Son cofacteur a le signe $(-1)^{3+3} = +1$.",
      "solution": "On développe selon la troisième ligne, qui n'a qu'un coefficient non nul : $\\det(A) = 3 \\times \\det\\begin{pmatrix} 2 & 0 \\\\ 3 & 4 \\end{pmatrix} = 3 \\times (8 - 0) = 24$.\nContrôle selon la deuxième colonne, où seul le $4$ n'est pas nul (position $(2, 2)$, signe $+$) : $4 \\times \\det\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix} = 4 \\times 6 = 24$."
    },
    {
      "id": "L2-DET-3",
      "tier": 3,
      "type": "exact",
      "title": "Formule de Cramer pour un système 2x2",
      "skill": "Résoudre un système linéaire par la méthode de Cramer",
      "statement": "Soit le système $\\begin{cases} 3x + 2y = 8 \\\\ x + 4y = 6 \\end{cases}$. Calculer $x$ à l'aide des formules de Cramer.",
      "answer": "2",
      "placeholder": "x = …",
      "hint1": "Calcule d'abord le déterminant de la matrice $A$ du système. Pourquoi doit-il être non nul ?",
      "hint2": "$\\det A_x$ s'obtient en remplaçant la 1re colonne par le second membre : $\\det\\begin{pmatrix} 8 & 2 \\\\ 6 & 4 \\end{pmatrix} = 32 - 12 = 20$. Puis $x = \\frac{\\det A_x}{\\det A}$.",
      "solution": "$\\det(A) = \\begin{vmatrix} 3 & 2 \\\\ 1 & 4 \\end{vmatrix} = 12 - 2 = 10 \\neq 0$ : le système a une unique solution et les formules de Cramer s'appliquent.\nOn remplace la première colonne par le second membre : $\\det(A_x) = \\begin{vmatrix} 8 & 2 \\\\ 6 & 4 \\end{vmatrix} = 32 - 12 = 20$. Donc $x = \\frac{20}{10} = 2$.\nContrôle : la première équation donne alors $y = 1$, et $2 + 4 \\times 1 = 6$ : la seconde est vérifiée."
    },
    {
      "id": "L2-DET-4",
      "tier": 4,
      "type": "mcq",
      "title": "Déterminant de Vandermonde 3x3",
      "skill": "Calculer et factoriser un déterminant de Vandermonde",
      "statement": "Que vaut le déterminant de Vandermonde $V(a, b, c) = \\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix}$ ?",
      "options": [
        "$(c - b)(c - a)(b - a)$",
        "$(a - b)(b - c)(a - c)$",
        "$(a + b + c)(ab + bc + ca)$",
        "$abc$"
      ],
      "correctIndex": 0,
      "answer": "$(c - b)(c - a)(b - a)$",
      "hint1": "Le déterminant de Vandermonde est le produit $\\prod_{1 \\le i < j \\le n} (x_j - x_i)$.",
      "hint2": "Pour $n = 3$, avec $x_1 = a$, $x_2 = b$, $x_3 = c$, les couples $(i, j)$ tels que $i < j$ sont $(1,2)$, $(1,3)$ et $(2,3)$.",
      "solution": "On soustrait la première ligne aux deux autres, puis on développe selon la première colonne : $V(a, b, c) = \\begin{vmatrix} b - a & b^2 - a^2 \\\\ c - a & c^2 - a^2 \\end{vmatrix}$.\nOn factorise $b - a$ dans la première ligne et $c - a$ dans la seconde : $V(a, b, c) = (b - a)(c - a)\\begin{vmatrix} 1 & b + a \\\\ 1 & c + a \\end{vmatrix} = (b - a)(c - a)(c - b)$.\nContrôle : pour $a = 0$, $b = 1$, $c = 2$, le déterminant est $1 \\times 4 - 1 \\times 2 = 2$ et le produit est $1 \\times 2 \\times 1 = 2$. Le produit $(a - b)(b - c)(a - c)$ donnerait $(-1) \\times (-1) \\times (-2) = -2$ : attention aux signes."
    },
    {
      "id": "L2-DET-5",
      "tier": 3,
      "type": "exact",
      "title": "Matrice à paramètre non inversible",
      "skill": "Calculer un déterminant 3x3 à paramètre et l'utiliser pour l'inversibilité",
      "statement": "Soit $m \\in \\mathbb{R}$ et $A_m = \\begin{pmatrix} 1 & 2 & m \\\\ 0 & 1 & 3 \\\\ 2 & 1 & 0 \\end{pmatrix}$. Déterminer l'unique valeur de $m$ pour laquelle $A_m$ n'est pas inversible.",
      "answer": "9/2",
      "hint1": "Une matrice carrée est inversible si et seulement si son déterminant est non nul : calcule $\\det(A_m)$ en fonction de $m$.",
      "hint2": "En développant selon la première ligne, le terme en $m$ vaut $m \\begin{vmatrix} 0 & 1 \\\\ 2 & 1 \\end{vmatrix}$. Calcule les deux autres termes, puis résous $\\det(A_m) = 0$.",
      "solution": "En développant selon la première ligne :\n$\\det(A_m) = 1 \\cdot \\begin{vmatrix} 1 & 3 \\\\ 1 & 0 \\end{vmatrix} - 2 \\begin{vmatrix} 0 & 3 \\\\ 2 & 0 \\end{vmatrix} + m \\begin{vmatrix} 0 & 1 \\\\ 2 & 1 \\end{vmatrix} = -3 - 2 \\times (-6) + m \\times (-2) = 9 - 2m$.\n$A_m$ est inversible si et seulement si $\\det(A_m) \\neq 0$, c'est-à-dire $m \\neq \\frac{9}{2}$. La seule valeur cherchée est $m = \\frac{9}{2}$."
    }
  ],
  "L2-RED1": [
    {
      "id": "L2-RED1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Condition suffisante de diagonalisabilité",
      "skill": "Connaître le critère des valeurs propres distinctes",
      "statement": "Soit $A \\in \\mathcal{M}_n(\\mathbb{R})$. Laquelle de ces conditions garantit à coup sûr que $A$ est diagonalisable sur $\\mathbb{R}$ ?",
      "options": [
        "$A$ possède $n$ valeurs propres réelles deux à deux distinctes",
        "$\\det(A) \\ne 0$",
        "$\\text{Tr}(A) = 0$",
        "$A$ est nilpotente"
      ],
      "correctIndex": 0,
      "answer": "$A$ possède $n$ valeurs propres réelles deux à deux distinctes",
      "hint1": "Pour chaque condition, cherche une matrice $2 \\times 2$ non diagonalisable qui la vérifie : pense à $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ et à $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$.",
      "hint2": "$A$ est diagonalisable si et seulement si la somme des dimensions de ses sous-espaces propres est égale à $n$. Chacun est de dimension au moins $1$, et leur somme est directe.",
      "solution": "Si $A$ a $n$ valeurs propres réelles distinctes, chacun de ses $n$ sous-espaces propres est de dimension au moins $1$. Leur somme est directe, donc sa dimension est au moins $n$ : elle est égale à $n$, et $A$ est diagonalisable sur $\\mathbb{R}$.\nLes autres conditions ne suffisent pas : $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ a un déterminant non nul, $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ est nilpotente et de trace nulle, et aucune des deux n'est diagonalisable.\nLa condition est suffisante, mais pas nécessaire : $I_n$ est diagonale et n'a qu'une valeur propre."
    },
    {
      "id": "L2-RED1-2",
      "tier": 2,
      "type": "exact",
      "title": "Valeurs propres d'une matrice 2x2",
      "skill": "Calculer le polynôme caractéristique et ses racines",
      "statement": "Déterminer les valeurs propres de $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$. Les écrire dans l'ordre croissant, sous la forme $(a ; b)$.",
      "answer": "(2;5)",
      "placeholder": "(a ; b)",
      "hint1": "Les valeurs propres sont les racines du polynôme caractéristique. Pour une matrice $2 \\times 2$, il s'écrit avec la trace et le déterminant.",
      "hint2": "$\\chi_A(X) = X^2 - \\text{Tr}(A)X + \\det(A)$. Les deux racines ont donc pour somme la trace et pour produit le déterminant.",
      "solution": "$\\text{Tr}(A) = 7$ et $\\det(A) = 12 - 2 = 10$, donc $\\chi_A(X) = X^2 - 7X + 10 = (X - 2)(X - 5)$. Les valeurs propres sont $2$ et $5$ : la réponse est $(2 ; 5)$.\nContrôle : leur somme est $7 = \\text{Tr}(A)$ et leur produit est $10 = \\det(A)$."
    },
    {
      "id": "L2-RED1-3",
      "tier": 3,
      "type": "exact",
      "title": "Dimension du sous-espace propre",
      "skill": "Vérifier la multiplicité géométrique d'une valeur propre",
      "statement": "Soit $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$. Quelle est la dimension du sous-espace propre $E_2(A)$ ?",
      "answer": "1",
      "placeholder": "Un entier",
      "hint1": "$E_2(A) = \\text{Ker}(A - 2I_2)$.",
      "hint2": "Écris la matrice $A - 2I_2$ et détermine son rang, puis applique le théorème du rang.",
      "solution": "$E_2(A) = \\text{Ker}(A - 2I_2)$ et $A - 2I_2 = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ est de rang $1$. Par le théorème du rang, $\\dim E_2(A) = 2 - 1 = 1$ : c'est la droite dirigée par $(1, 0)$.\nOr $2$ est racine double de $\\chi_A = (X - 2)^2$. La dimension du sous-espace propre est strictement inférieure à cette multiplicité, donc $A$ n'est pas diagonalisable."
    },
    {
      "id": "L2-RED1-4",
      "tier": 4,
      "type": "exact",
      "title": "Puissance de matrice par diagonalisation",
      "skill": "Calculer $A^k$ à l'aide de la décomposition $P D P^{-1}$",
      "statement": "Soit $A = P \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix} P^{-1}$, où $P$ est une matrice inversible que l'on ne connaît pas. Calculer la trace de $A^{10}$.",
      "answer": "1025",
      "placeholder": "Un entier",
      "hint1": "On note $D$ la matrice diagonale. Écris $A^2$, puis $A^k$, en fonction de $P$, $D$ et $P^{-1}$.",
      "hint2": "$A^k = PD^kP^{-1}$ : $A^k$ et $D^k$ sont semblables, donc elles ont la même trace. La matrice $P$ n'intervient pas.",
      "solution": "On note $D = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}$. Les facteurs $P^{-1}P$ se simplifient dans le produit, donc $A^k = PD^kP^{-1}$ pour tout $k \\in \\mathbb{N}$.\n$A^k$ est semblable à $D^k = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2^k \\end{pmatrix}$, et deux matrices semblables ont la même trace : $\\text{Tr}(A^k) = 1 + 2^k$.\nPour $k = 10$ : $\\text{Tr}(A^{10}) = 1 + 1\\,024 = 1\\,025$. Ce n'est pas $\\text{Tr}(A)^{10} = 3^{10}$ : la trace d'un produit n'est pas le produit des traces."
    },
    {
      "id": "L2-RED1-5",
      "tier": 4,
      "type": "exact",
      "title": "Suite récurrente linéaire par diagonalisation",
      "skill": "Appliquer la diagonalisation au calcul d'un terme d'une suite récurrente vectorielle",
      "statement": "On définit deux suites par $u_0 = 1$, $v_0 = 0$ et, pour tout $k \\in \\mathbb{N}$, $u_{k+1} = 2u_k + v_k$ et $v_{k+1} = u_k + 2v_k$. En diagonalisant la matrice $A$ telle que $X_{k+1} = A X_k$ avec $X_k = \\begin{pmatrix} u_k \\\\ v_k \\end{pmatrix}$, calculer $u_6$.",
      "answer": "365",
      "hint1": "Écris $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, cherche ses valeurs propres et des vecteurs propres associés, puis utilise $X_k = A^k X_0 = P D^k P^{-1} X_0$.",
      "hint2": "Les vecteurs $(1, 1)$ et $(1, -1)$ sont propres pour $A$. Décompose $X_0 = (1, 0)$ sur ces deux vecteurs, puis applique $A^k$ à chaque composante.",
      "solution": "$A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ a pour polynôme caractéristique $(X - 2)^2 - 1 = (X - 3)(X - 1)$ : deux valeurs propres distinctes, donc $A$ est diagonalisable. On a $A(1, 1) = 3(1, 1)$ et $A(1, -1) = (1, -1)$.\nComme $X_0 = (1, 0) = \\frac{1}{2}(1, 1) + \\frac{1}{2}(1, -1)$, on obtient $X_k = A^k X_0 = \\frac{3^k}{2}(1, 1) + \\frac{1}{2}(1, -1)$, soit $u_k = \\frac{3^k + 1}{2}$ et $v_k = \\frac{3^k - 1}{2}$.\nContrôle : $u_1 = 2$ et $v_1 = 1$, conformes à la récurrence. Donc $u_6 = \\frac{729 + 1}{2} = 365$."
    }
  ],
  "L2-RED2": [
    {
      "id": "L2-RED2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème de Cayley-Hamilton",
      "skill": "Appliquer l'annulation du polynôme caractéristique",
      "statement": "Pour toute matrice carrée $A$, que vaut l'évaluation de son polynôme caractéristique $\\chi_A$ en $A$ ?",
      "options": [
        "La matrice nulle $0$",
        "La matrice identité $I$",
        "$\\det(A) I$",
        "$\\text{Tr}(A) A$"
      ],
      "correctIndex": 0,
      "answer": "La matrice nulle $0$",
      "hint1": "Pense au théorème de Cayley-Hamilton, qui relie une matrice à son polynôme caractéristique.",
      "hint2": "Vérifie sur un exemple : pour $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}$, $\\chi_A(X) = (X - 1)(X - 2)$ ; calcule $(A - I_2)(A - 2I_2)$.",
      "solution": "D'après le théorème de Cayley-Hamilton, $\\chi_A(A)$ est la matrice nulle, pour toute matrice carrée $A$.\nExemple : pour $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}$, $\\chi_A(A) = (A - I_2)(A - 2I_2) = \\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} -1 & 0 \\\\ 0 & 0 \\end{pmatrix} = 0$.\nEn pratique, cette relation permet de réduire les puissances de $A$ et, si $A$ est inversible, d'exprimer $A^{-1}$ comme un polynôme en $A$."
    },
    {
      "id": "L2-RED2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Polynôme minimal et diagonalisabilité",
      "skill": "Caractériser la diagonalisabilité par le polynôme minimal",
      "statement": "Une matrice $A \\in \\mathcal{M}_n(K)$ est diagonalisable sur $K$ si et seulement si son polynôme minimal $\\pi_A$ :",
      "options": [
        "Est scindé à racines simples sur $K$",
        "Est de degré $n$",
        "N'admet que des racines positives",
        "Est irréductible"
      ],
      "correctIndex": 0,
      "answer": "Est scindé à racines simples sur $K$",
      "hint1": "Pense au lemme des noyaux : si $\\pi_A = \\prod_i (X - \\lambda_i)$ avec des $\\lambda_i$ deux à deux distincts, alors $K^n = \\bigoplus_i \\text{Ker}(A - \\lambda_i I_n)$.",
      "hint2": "Les racines de $\\pi_A$ sont exactement les valeurs propres.",
      "solution": "Si $\\pi_A = \\prod_i (X - \\lambda_i)$ avec des $\\lambda_i$ deux à deux distincts, le lemme des noyaux donne $K^n = \\bigoplus_i \\text{Ker}(A - \\lambda_i I_n)$ : l'espace est somme directe de sous-espaces propres, donc $A$ est diagonalisable.\nRéciproquement, si $A$ est diagonalisable et si $\\lambda_1, \\dots, \\lambda_p$ sont ses valeurs propres distinctes, $\\prod_i (X - \\lambda_i)$ annule $A$ : on le vérifie sur une base de vecteurs propres. $\\pi_A$ divise ce polynôme, donc il est scindé à racines simples.\nLe degré ne décide de rien : $\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ a un polynôme minimal de degré $2$, $X^2$, et elle n'est pas diagonalisable."
    },
    {
      "id": "L2-RED2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Décomposition de Dunford",
      "skill": "Propriétés de la décomposition $A = D + N$",
      "statement": "Dans la décomposition de Dunford $A = D + N$ avec $D$ diagonalisable et $N$ nilpotente, quelle condition essentielle doivent vérifier $D$ et $N$ ?",
      "options": [
        "$DN = ND$",
        "$D + N = I$",
        "$\\det(D) = \\det(N)$",
        "$N^2 = D$"
      ],
      "correctIndex": 0,
      "answer": "$DN = ND$",
      "hint1": "La décomposition n'est unique que sous une condition reliant $D$ et $N$ : c'est celle qui permet de développer $(D + N)^k$ par la formule du binôme de Newton.",
      "hint2": "Sans cette condition, l'unicité tombe : $\\begin{pmatrix} 1 & 1 \\\\ 0 & 2 \\end{pmatrix}$ est diagonalisable (donc $D = A$, $N = 0$) mais s'écrit aussi $\\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix} + \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$.",
      "solution": "Si $\\chi_A$ est scindé, il existe un unique couple $(D, N)$ tel que $A = D + N$, avec $D$ diagonalisable, $N$ nilpotente et $DN = ND$.\nCette dernière condition assure l'unicité. Elle sert aussi dans les calculs : comme $D$ et $N$ commutent, $(D + N)^k = \\sum_{j=0}^{k} \\binom{k}{j} D^{k-j}N^j$, et $\\exp(A) = \\exp(D)\\exp(N)$.\nSans elle, $\\begin{pmatrix} 1 & 1 \\\\ 0 & 2 \\end{pmatrix}$ aurait deux décompositions : $A + 0$, car $A$ est diagonalisable, et $\\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix} + \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$."
    },
    {
      "id": "L2-RED2-4",
      "tier": 4,
      "type": "exact",
      "title": "Calcul d'exponentielle d'une matrice nilpotente",
      "skill": "Calculer $\\exp(N)$ pour $N^2 = 0$",
      "statement": "Soit $N = \\begin{pmatrix} 0 & 3 \\\\ 0 & 0 \\end{pmatrix}$. On écrit $\\exp(N) = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$. Donner $(a ; b ; c ; d)$.",
      "answer": "(1;3;0;1)",
      "placeholder": "(a ; b ; c ; d)",
      "hint1": "Calcule $N^2$. Que deviennent les termes suivants de la série $\\sum_{k \\ge 0} \\frac{N^k}{k!}$ ?",
      "hint2": "Il ne reste que les termes d'indices $0$ et $1$. N'oublie pas que $N^0 = I_2$.",
      "solution": "$N^2 = 0$, donc tous les termes $\\frac{N^k}{k!}$ avec $k \\ge 2$ sont nuls. Il reste $\\exp(N) = I_2 + N = \\begin{pmatrix} 1 & 3 \\\\ 0 & 1 \\end{pmatrix}$, soit $(1 ; 3 ; 0 ; 1)$.\nOn ne prend pas l'exponentielle de chaque coefficient : cela donnerait $e^3$ à la place de $3$.\nContrôle : $\\det(\\exp(N)) = 1 = e^{\\text{Tr}(N)}$, car $\\text{Tr}(N) = 0$."
    },
    {
      "id": "L2-RED2-5",
      "tier": 3,
      "type": "mcq",
      "title": "Une fausse décomposition de Dunford",
      "skill": "Vérifier les hypothèses de la décomposition de Dunford sur un exemple",
      "statement": "Soit $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 2 \\end{pmatrix}$. On écrit $A = D + N$ avec $D = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}$ et $N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Est-ce la décomposition de Dunford de $A$ ?",
      "options": [
        "Non : $DN \\neq ND$ ; comme $A$ a deux valeurs propres distinctes, elle est diagonalisable et sa décomposition de Dunford est $D = A$, $N = 0$",
        "Oui : $D$ est diagonale et $N$ est nilpotente",
        "Non : $N$ n'est pas nilpotente",
        "Non : $A$ n'a pas de décomposition de Dunford, car son polynôme caractéristique n'est pas scindé"
      ],
      "correctIndex": 0,
      "answer": "Non : $DN \\neq ND$ ; comme $A$ a deux valeurs propres distinctes, elle est diagonalisable et sa décomposition de Dunford est $D = A$, $N = 0$",
      "hint1": "La décomposition de Dunford demande trois conditions : $D$ diagonalisable, $N$ nilpotente et $DN = ND$. Vérifie la troisième en calculant les deux produits.",
      "hint2": "On trouve $DN = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$. Calcule $ND$, puis regarde les valeurs propres de $A$ : que peut-on dire d'une matrice $2 \\times 2$ à deux valeurs propres distinctes ?",
      "solution": "$D$ est diagonale et $N^2 = 0$, mais $DN = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ et $ND = \\begin{pmatrix} 0 & 2 \\\\ 0 & 0 \\end{pmatrix}$ : $D$ et $N$ ne commutent pas, donc ce n'est pas la décomposition de Dunford.\n$A$ est triangulaire, de valeurs propres $1$ et $2$ distinctes : son polynôme caractéristique $(X - 1)(X - 2)$ est scindé à racines simples, donc $A$ est diagonalisable. Par unicité de la décomposition, $D = A$ et $N = 0$.\nÀ retenir : « diagonale plus nilpotente » ne suffit pas, la commutation est indispensable."
    }
  ],
  "L2-DUA": [
    {
      "id": "L2-DUA-1",
      "tier": 1,
      "type": "exact",
      "title": "Dimension du dual d'un espace vectoriel",
      "skill": "Connaître la dimension de $E^*$",
      "statement": "Soit $E = \\mathbb{R}_4[X]$, l'espace des polynômes de degré inférieur ou égal à $4$. Quelle est la dimension de son dual $E^* = \\mathcal{L}(E, \\mathbb{R})$ ?",
      "answer": "5",
      "placeholder": "Un entier",
      "hint1": "Quelle est la dimension de $E$ ? Écris une base.",
      "hint2": "En dimension finie, $\\dim \\mathcal{L}(E, F) = \\dim E \\times \\dim F$. Ici, $F = \\mathbb{R}$.",
      "solution": "$(1, X, X^2, X^3, X^4)$ est une base de $E$, donc $\\dim(E) = 5$, et non $4$.\n$\\dim(E^*) = \\dim \\mathcal{L}(E, \\mathbb{R}) = \\dim(E) \\times \\dim(\\mathbb{R}) = 5 \\times 1 = 5$. En dimension finie, un espace et son dual ont toujours la même dimension.\nOn peut même donner une base de $E^*$ : les cinq formes qui à un polynôme associent chacun de ses coefficients."
    },
    {
      "id": "L2-DUA-2",
      "tier": 2,
      "type": "exact",
      "title": "Orthogonal dual d'un sous-espace",
      "skill": "Calculer la dimension de l'orthogonal dual $F^\\circ$",
      "statement": "Soit $F$ un sous-espace vectoriel de dimension $2$ dans un espace $E$ de dimension $5$. Quelle est la dimension de $F^\\circ = \\{\\varphi \\in E^* \\mid \\varphi|_F = 0\\}$ ?",
      "answer": "3",
      "placeholder": "Un entier",
      "hint1": "Prends une base $(e_1, e_2)$ de $F$ et complète-la en une base de $E$. Que valent $\\varphi(e_1)$ et $\\varphi(e_2)$ si $\\varphi \\in F^\\circ$ ?",
      "hint2": "En dimension finie, $\\dim F + \\dim F^\\circ = \\dim E$.",
      "solution": "En dimension finie, $\\dim(F) + \\dim(F^\\circ) = \\dim(E)$, donc $\\dim(F^\\circ) = 5 - 2 = 3$.\nOn le retrouve avec une base. Soit $(e_1, e_2)$ une base de $F$, complétée en une base $(e_1, \\dots, e_5)$ de $E$. Une forme $\\varphi$ est dans $F^\\circ$ si et seulement si $\\varphi(e_1) = \\varphi(e_2) = 0$. Il reste à choisir librement $\\varphi(e_3)$, $\\varphi(e_4)$ et $\\varphi(e_5)$ : $(e_3^*, e_4^*, e_5^*)$ est une base de $F^\\circ$."
    },
    {
      "id": "L2-DUA-3",
      "tier": 3,
      "type": "exact",
      "title": "Base duale d'une base de R^2",
      "skill": "Calculer les formes coordonnées de la base duale",
      "statement": "Soit $\\mathcal{B} = (e_1, e_2)$ la base de $\\mathbb{R}^2$ avec $e_1 = (1, 1)$ et $e_2 = (1, -1)$. La première forme de la base duale s'écrit $e_1^*(u, v) = au + bv$. Donner $(a ; b)$.",
      "answer": "(1/2;1/2)",
      "placeholder": "(a ; b)",
      "hint1": "Écris $(u, v) = c_1 e_1 + c_2 e_2$. Lequel des deux nombres est $e_1^*(u, v)$ ?",
      "hint2": "Tu peux aussi écrire les deux conditions qui définissent $e_1^*$ : $e_1^*(e_1) = 1$ et $e_1^*(e_2) = 0$.",
      "solution": "Si $(u, v) = c_1(1, 1) + c_2(1, -1)$, alors $c_1 + c_2 = u$ et $c_1 - c_2 = v$. En ajoutant : $2c_1 = u + v$.\n$e_1^*$ associe à un vecteur sa première coordonnée dans la base $\\mathcal{B}$ : $e_1^*(u, v) = c_1 = \\frac{1}{2}u + \\frac{1}{2}v$. Donc $(a ; b) = \\left(\\frac{1}{2} ; \\frac{1}{2}\\right)$.\nContrôle : $e_1^*(1, 1) = 1$ et $e_1^*(1, -1) = 0$. La forme $e_1^*$ dépend aussi de $e_2$ : avec un autre second vecteur, elle serait différente."
    },
    {
      "id": "L2-DUA-4",
      "tier": 4,
      "type": "mcq",
      "title": "Équation d'un hyperplan vectoriel",
      "skill": "Caractériser les hyperplans par les formes linéaires",
      "statement": "Tout hyperplan $H$ d'un espace vectoriel $E$ est le noyau :",
      "options": [
        "D'une forme linéaire non nulle $\\varphi \\in E^*$, unique à scalaire non nul près",
        "D'un projecteur bijectif",
        "De l'application nulle uniquement",
        "D'une forme bilinéaire symétrique dégénérée"
      ],
      "correctIndex": 0,
      "answer": "D'une forme linéaire non nulle $\\varphi \\in E^*$, unique à scalaire non nul près",
      "hint1": "Un hyperplan est défini par une seule équation linéaire. Vers quel espace arrive une application qui a ce noyau ?",
      "hint2": "Si $H$ est un hyperplan, choisis $a \\notin H$ : $E = H \\oplus Ka$. Considère la forme $\\varphi$ qui à $x = h + \\lambda a$ associe $\\lambda$ : quel est son noyau ?",
      "solution": "Soit $a \\notin H$. Comme $H$ est un hyperplan, $E = H \\oplus Ka$ : tout $x$ s'écrit de façon unique $x = h + \\lambda a$. L'application $\\varphi : x \\mapsto \\lambda$ est une forme linéaire non nulle, de noyau $H$.\nSi $\\psi$ est une autre forme de noyau $H$, alors $\\psi(x) = \\lambda\\psi(a) = \\psi(a)\\varphi(x)$, avec $\\psi(a) \\neq 0$ : $\\psi$ est proportionnelle à $\\varphi$.\nUn projecteur bijectif est l'identité, de noyau $\\{0_E\\}$, et l'application nulle a pour noyau $E$ : aucun des deux ne convient en général."
    },
    {
      "id": "L2-DUA-5",
      "tier": 4,
      "type": "exact",
      "title": "Équation d'un hyperplan donné par une base",
      "skill": "Déterminer une forme linéaire de noyau un hyperplan donné",
      "statement": "Dans $\\mathbb{R}^3$, soit $H = \\mathrm{Vect}(u, v)$ avec $u = (1, 0, 1)$ et $v = (0, 1, 2)$. Il existe une unique forme linéaire $\\varphi(x, y, z) = x + by + cz$ dont $H$ est le noyau. Déterminer le couple $(b ; c)$, à saisir sous la forme $(b;c)$.",
      "answer": "(2;-1)",
      "hint1": "Comme $u$ et $v$ ne sont pas colinéaires, $H$ est un plan, donc un hyperplan de $\\mathbb{R}^3$. Une forme linéaire non nulle s'annule sur $H$ si et seulement si elle s'annule sur $u$ et sur $v$.",
      "hint2": "La condition $\\varphi(u) = 0$ s'écrit $1 + c = 0$. Écris de même $\\varphi(v) = 0$ et déduis-en $b$.",
      "solution": "$u$ et $v$ ne sont pas colinéaires, donc $H$ est de dimension $2$ : c'est un hyperplan de $\\mathbb{R}^3$.\n$\\varphi(u) = 1 + c = 0$ donne $c = -1$, puis $\\varphi(v) = b + 2c = 0$ donne $b = 2$.\nLa forme $\\varphi(x, y, z) = x + 2y - z$ est non nulle, donc son noyau est de dimension $2$ ; il contient $u$ et $v$, donc il est égal à $H$. Les formes de noyau $H$ sont les $\\lambda \\varphi$ avec $\\lambda \\neq 0$ : imposer le coefficient $1$ devant $x$ fixe $\\lambda = 1$. Réponse : $(b ; c) = (2 ; -1)$."
    }
  ],
  "L2-PRE": [
    {
      "id": "L2-PRE-1",
      "tier": 1,
      "type": "mcq",
      "title": "Inégalité de Cauchy-Schwarz",
      "skill": "Énoncer l'inégalité de Cauchy-Schwarz",
      "statement": "Pour tous vecteurs $x, y$ d'un espace préhilbertien réel muni du produit scalaire $\\langle \\cdot, \\cdot \\rangle$, que dit l'inégalité de Cauchy-Schwarz ?",
      "options": [
        "$|\\langle x, y \\rangle| \\le \\|x\\| \\|y\\|$",
        "$\\langle x, y \\rangle \\ge \\|x\\| + \\|y\\|$",
        "$\\|x + y\\| = \\|x\\| + \\|y\\|$",
        "$|\\langle x, y \\rangle| = \\|x\\|^2 \\|y\\|^2$"
      ],
      "correctIndex": 0,
      "answer": "$|\\langle x, y \\rangle| \\le \\|x\\| \\|y\\|$",
      "hint1": "Considère le polynôme $t \\mapsto \\|x + ty\\|^2$, positif pour tout réel $t$ : que dit le signe de son discriminant ?",
      "hint2": "Un trinôme toujours positif a un discriminant négatif ou nul : $4\\langle x, y \\rangle^2 - 4\\|x\\|^2\\|y\\|^2 \\le 0$.",
      "solution": "Pour $y \\neq 0$, $P(t) = \\|x + ty\\|^2 = \\|y\\|^2t^2 + 2\\langle x, y \\rangle t + \\|x\\|^2$ est un trinôme positif pour tout réel $t$. Son discriminant est donc négatif ou nul, ce qui donne $|\\langle x, y \\rangle| \\le \\|x\\| \\|y\\|$. Pour $y = 0$, les deux membres sont nuls.\nIl y a égalité si et seulement si la famille $(x, y)$ est liée.\nContrôle : avec $x = (1, 0)$ et $y = (1, 1)$ dans $\\mathbb{R}^2$, $|\\langle x, y \\rangle| = 1$ et $\\|x\\| \\|y\\| = \\sqrt{2}$."
    },
    {
      "id": "L2-PRE-2",
      "tier": 2,
      "type": "exact",
      "title": "Procédé de Gram-Schmidt",
      "skill": "Orthonormaliser une famille de vecteurs",
      "statement": "Dans $\\mathbb{R}^2$ muni du produit scalaire usuel, on applique le procédé de Gram-Schmidt à $v_1 = (1, 0)$ et $v_2 = (1, 1)$, avec $u_1 = v_1$. Donner les coordonnées du deuxième vecteur $u_2$, sans le normaliser.",
      "answer": "(0;1)",
      "placeholder": "(a ; b)",
      "hint1": "Retire à $v_2$ son projeté orthogonal sur la droite dirigée par $u_1$.",
      "hint2": "$u_2 = v_2 - \\frac{\\langle v_2, u_1 \\rangle}{\\|u_1\\|^2} u_1$. Calcule d'abord $\\langle v_2, u_1 \\rangle$ et $\\|u_1\\|^2$.",
      "solution": "$\\langle v_2, u_1 \\rangle = 1$ et $\\|u_1\\|^2 = 1$, donc $u_2 = v_2 - \\frac{1}{1} u_1 = (1, 1) - (1, 0) = (0, 1)$.\nContrôle : $\\langle u_1, u_2 \\rangle = 0$, et $u_2 = v_2 - v_1$ est bien dans $\\text{Vect}(v_1, v_2)$."
    },
    {
      "id": "L2-PRE-3",
      "tier": 3,
      "type": "mcq",
      "title": "Distance à un sous-espace et projection",
      "skill": "Calculer la distance d'un point à un sous-espace vectoriel",
      "statement": "Si $p_F(x)$ désigne le projeté orthogonal de $x$ sur un sous-espace de dimension finie $F$, quelle relation caractérise la distance $d(x, F)$ ?",
      "options": [
        "$d(x, F) = \\|x - p_F(x)\\| = \\min_{y \\in F} \\|x - y\\|$",
        "$d(x, F) = \\|p_F(x)\\|$",
        "$d(x, F) = \\|x\\| + \\|p_F(x)\\|$",
        "$d(x, F) = 0$ pour tout $x$"
      ],
      "correctIndex": 0,
      "answer": "$d(x, F) = \\|x - p_F(x)\\| = \\min_{y \\in F} \\|x - y\\|$",
      "hint1": "Pour $y \\in F$, écris $x - y = (x - p_F(x)) + (p_F(x) - y)$ : ces deux vecteurs sont orthogonaux, applique le théorème de Pythagore.",
      "hint2": "$\\|x - y\\|^2 = \\|x - p_F(x)\\|^2 + \\|p_F(x) - y\\|^2$ : pour quel $y \\in F$ cette somme est-elle la plus petite ?",
      "solution": "Pour $y \\in F$, le vecteur $x - p_F(x)$ est dans $F^{\\perp}$ et $p_F(x) - y$ est dans $F$ : ils sont orthogonaux. D'après Pythagore, $\\|x - y\\|^2 = \\|x - p_F(x)\\|^2 + \\|p_F(x) - y\\|^2 \\ge \\|x - p_F(x)\\|^2$.\nIl y a égalité si et seulement si $y = p_F(x)$. Le projeté est donc l'unique point de $F$ le plus proche de $x$, et $d(x, F) = \\|x - p_F(x)\\|$.\nNe confonds pas avec $\\|p_F(x)\\|$ : pour $x \\in F$, la distance est $0$, alors que $\\|p_F(x)\\| = \\|x\\|$."
    },
    {
      "id": "L2-PRE-4",
      "tier": 4,
      "type": "mcq",
      "title": "Identité du parallélogramme",
      "skill": "Caractériser les normes issues d'un produit scalaire",
      "statement": "Une norme $\\|\\cdot\\|$ découle d'un produit scalaire réel si et seulement si elle satisfait l'identité du parallélogramme :",
      "options": [
        "$\\|x + y\\|^2 + \\|x - y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$",
        "$\\|x + y\\| \\le \\|x\\| + \\|y\\|$",
        "$\\|x - y\\|^2 = \\|x\\|^2 - \\|y\\|^2$",
        "$\\|x + y\\|^2 = \\|x\\|^2 + \\|y\\|^2$"
      ],
      "correctIndex": 0,
      "answer": "$\\|x + y\\|^2 + \\|x - y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$",
      "hint1": "Dans un parallélogramme construit sur $x$ et $y$, les diagonales sont $x + y$ et $x - y$. Quelle relation lie leurs longueurs à celles des côtés ?",
      "hint2": "Pour une norme issue d'un produit scalaire, développe $\\|x + y\\|^2$ et $\\|x - y\\|^2$ puis additionne : les doubles produits $2\\langle x, y \\rangle$ disparaissent.",
      "solution": "Si la norme provient d'un produit scalaire, $\\|x + y\\|^2 = \\|x\\|^2 + 2\\langle x, y \\rangle + \\|y\\|^2$ et $\\|x - y\\|^2 = \\|x\\|^2 - 2\\langle x, y \\rangle + \\|y\\|^2$. En ajoutant, les doubles produits disparaissent : $\\|x + y\\|^2 + \\|x - y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$.\nLa réciproque est le théorème de Fréchet, von Neumann et Jordan : si cette identité est vraie pour tous $x$ et $y$, on obtient un produit scalaire en posant $\\langle x, y \\rangle = \\frac{1}{4}\\left(\\|x + y\\|^2 - \\|x - y\\|^2\\right)$.\nL'inégalité triangulaire est vraie pour toute norme, et $\\|x + y\\|^2 = \\|x\\|^2 + \\|y\\|^2$ n'est vraie que pour des vecteurs orthogonaux."
    },
    {
      "id": "L2-PRE-5",
      "tier": 3,
      "type": "exact",
      "title": "Distance d'un vecteur à une droite",
      "skill": "Calculer une distance à un sous-espace par projection orthogonale",
      "statement": "Dans $\\mathbb{R}^3$ muni du produit scalaire usuel, soit $F = \\mathrm{Vect}(u)$ avec $u = (1, 2, 2)$ et $x = (3, 3, 0)$. Calculer la distance $d(x, F)$.",
      "answer": "3",
      "hint1": "Le projeté orthogonal sur la droite $F = \\mathrm{Vect}(u)$ est $p_F(x) = \\frac{\\langle x, u \\rangle}{\\|u\\|^2}\\, u$, et $d(x, F) = \\|x - p_F(x)\\|$.",
      "hint2": "Ici $\\|u\\|^2 = 9$. Calcule $\\langle x, u \\rangle$, puis $p_F(x)$ et enfin la norme de $x - p_F(x)$.",
      "solution": "$\\langle x, u \\rangle = 3 + 6 + 0 = 9$ et $\\|u\\|^2 = 1 + 4 + 4 = 9$, donc $p_F(x) = u = (1, 2, 2)$.\n$x - p_F(x) = (2, 1, -2)$, qui est bien orthogonal à $u$ : $2 + 2 - 4 = 0$.\n$d(x, F) = \\|(2, 1, -2)\\| = \\sqrt{4 + 1 + 4} = 3$."
    },
    {
      "id": "L2-PRE-6",
      "tier": 4,
      "type": "mcq",
      "title": "Une norme qui ne vient pas d'un produit scalaire",
      "skill": "Utiliser l'identité du parallélogramme comme contre-exemple",
      "statement": "Sur $\\mathbb{R}^2$, on considère la norme $\\|(a, b)\\|_1 = |a| + |b|$, et $x = (1, 0)$, $y = (0, 1)$. Que peut-on conclure ?",
      "options": [
        "$\\|x + y\\|_1^2 + \\|x - y\\|_1^2 = 8$ et $2\\|x\\|_1^2 + 2\\|y\\|_1^2 = 4$ : l'identité du parallélogramme est fausse, donc $\\|\\cdot\\|_1$ ne provient d'aucun produit scalaire",
        "Les deux membres de l'identité du parallélogramme valent $4$ : $\\|\\cdot\\|_1$ provient d'un produit scalaire",
        "$\\|x + y\\|_1 = \\sqrt{2}$, donc l'identité du parallélogramme est vérifiée",
        "On ne peut rien conclure : l'identité du parallélogramme ne concerne que les normes euclidiennes"
      ],
      "correctIndex": 0,
      "answer": "$\\|x + y\\|_1^2 + \\|x - y\\|_1^2 = 8$ et $2\\|x\\|_1^2 + 2\\|y\\|_1^2 = 4$ : l'identité du parallélogramme est fausse, donc $\\|\\cdot\\|_1$ ne provient d'aucun produit scalaire",
      "hint1": "Si une norme provient d'un produit scalaire, en développant $\\|x + y\\|^2$ et $\\|x - y\\|^2$ on obtient $\\|x + y\\|^2 + \\|x - y\\|^2 = 2\\|x\\|^2 + 2\\|y\\|^2$ pour tous $x, y$. Un seul couple qui la met en défaut suffit.",
      "hint2": "Ici $x + y = (1, 1)$ et $x - y = (1, -1)$ : calcule leurs normes $\\|\\cdot\\|_1$, puis compare les deux membres.",
      "solution": "Si $\\|z\\|^2 = \\langle z, z \\rangle$, on a $\\|x \\pm y\\|^2 = \\|x\\|^2 \\pm 2\\langle x, y \\rangle + \\|y\\|^2$, et la somme donne l'identité du parallélogramme.\nPour la norme $\\|\\cdot\\|_1$ : $\\|x + y\\|_1 = |1| + |1| = 2$ et $\\|x - y\\|_1 = |1| + |-1| = 2$, donc le premier membre vaut $4 + 4 = 8$ ; le second vaut $2 \\times 1 + 2 \\times 1 = 4$.\nL'identité est fausse pour ce couple, donc $\\|\\cdot\\|_1$ ne provient d'aucun produit scalaire."
    },
    {
      "id": "L2-PRE-7",
      "tier": 3,
      "type": "exact",
      "title": "Droite de régression par les moindres carrés",
      "skill": "Calculer un ajustement affine comme une projection orthogonale",
      "statement": "On considère la série statistique double suivante : pour $x_i = 0, 1, 2, 3, 4$, on a relevé respectivement $y_i = 0, 4, 5, 8, 8$. Déterminer le couple $(a ; b)$ tel que la droite d'équation $y = ax + b$ soit la droite de régression de $y$ en $x$ par la méthode des moindres carrés. Saisir sous la forme $(a;b)$.",
      "answer": "(2;1)",
      "hint1": "La droite des moindres carrés a pour coefficient directeur $a = \\frac{\\text{Cov}(x, y)}{V(x)}$ et passe par le point moyen $(\\bar{x}, \\bar{y})$, donc $b = \\bar{y} - a\\bar{x}$.",
      "hint2": "Ici $\\bar{x} = 2$ et $\\bar{y} = 5$, et les écarts $x_i - \\bar{x}$ valent $-2, -1, 0, 1, 2$, d'où $V(x) = \\frac{4 + 1 + 0 + 1 + 4}{5} = 2$. Calcule les écarts $y_i - \\bar{y}$, puis $\\text{Cov}(x, y)$.",
      "solution": "$\\bar{x} = \\frac{10}{5} = 2$ et $\\bar{y} = \\frac{25}{5} = 5$. Les écarts valent $-2, -1, 0, 1, 2$ pour $x$ et $-5, -1, 0, 3, 3$ pour $y$.\n$V(x) = \\frac{4 + 1 + 0 + 1 + 4}{5} = 2$ et $\\text{Cov}(x, y) = \\frac{10 + 1 + 0 + 3 + 6}{5} = 4$, donc $a = \\frac{4}{2} = 2$ et $b = 5 - 2 \\times 2 = 1$ : la droite de régression a pour équation $y = 2x + 1$.\nContrôle : les résidus $y_i - (2x_i + 1)$ valent $-1, 1, 0, 1, -1$ ; ils sont de somme nulle et orthogonaux à $(x_i)$, puisque $0 + 1 + 0 + 3 - 4 = 0$. Le coefficient de corrélation vaut $r = \\frac{4}{\\sqrt{2} \\times \\sqrt{\\frac{44}{5}}} = \\frac{20}{\\sqrt{440}} \\approx 0{,}95$ : l'ajustement affine est pertinent."
    }
  ],
  "L2-SYM": [
    {
      "id": "L2-SYM-1",
      "tier": 1,
      "type": "mcq",
      "title": "Spectre d'une matrice symétrique réelle",
      "skill": "Propriétés spectrales fondamentales de $\\mathcal{S}_n(\\mathbb{R})$",
      "statement": "Toute matrice symétrique réelle $A \\in \\mathcal{S}_n(\\mathbb{R})$ a toutes ses valeurs propres :",
      "options": [
        "Réelles",
        "Strictement positives",
        "Imaginaires pures",
        "De module 1"
      ],
      "correctIndex": 0,
      "answer": "Réelles",
      "hint1": "Teste sur les matrices diagonales, qui sont symétriques : quelles valeurs propres peuvent-elles avoir ?",
      "hint2": "Si $Ax = \\lambda x$, alors ${}^t\\bar{x} A x = \\lambda \\,{}^t\\bar{x} x$ montre que $\\bar{\\lambda} = \\lambda$.",
      "solution": "Soit $X \\neq 0$ dans $\\mathbb{C}^n$ tel que $AX = \\lambda X$. Alors $\\,{}^t\\bar{X}AX = \\lambda\\,{}^t\\bar{X}X$. Comme $A$ est réelle et symétrique, on a aussi $\\,{}^t\\bar{X}AX = \\bar{\\lambda}\\,{}^t\\bar{X}X$. Or $\\,{}^t\\bar{X}X = \\sum |x_i|^2 > 0$, donc $\\lambda = \\bar{\\lambda}$ : $\\lambda$ est réelle.\nLes autres réponses sont fausses : $\\begin{pmatrix} -2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ est symétrique, avec une valeur propre négative, et ses valeurs propres ne sont pas de module $1$."
    },
    {
      "id": "L2-SYM-2",
      "tier": 2,
      "type": "mcq",
      "title": "Théorème spectral",
      "skill": "Diagonalisation dans une base orthonormée",
      "statement": "D'après le théorème spectral, si $A \\in \\mathcal{S}_n(\\mathbb{R})$, il existe une matrice orthogonale $P \\in \\mathcal{O}_n(\\mathbb{R})$ telle que :",
      "options": [
        "$A = P D \\,{}^t P$ avec $D$ diagonale réelle",
        "$A = P D P^{-1}$ avec $D$ à diagonale imaginaire",
        "$A = P + D$",
        "$A^2 = I_n$"
      ],
      "correctIndex": 0,
      "answer": "$A = P D \\,{}^t P$ avec $D$ diagonale réelle",
      "hint1": "Pour une matrice orthogonale, $P^{-1} = {}^t P$.",
      "hint2": "Les vecteurs propres associés à des valeurs propres distinctes sont deux à deux orthogonaux.",
      "solution": "Le théorème spectral donne une base orthonormée de vecteurs propres de $A$. On les écrit en colonnes dans une matrice $P$ : elle est orthogonale, donc $P^{-1} = {}^t P$, et $A = P D \\,{}^t P$, où $D$ est la matrice diagonale des valeurs propres, toutes réelles.\nExemple : $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix} = P\\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix}{}^t P$ avec $P = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$.\nL'égalité $A^2 = I_n$ n'est vraie que si toutes les valeurs propres sont $1$ ou $-1$."
    },
    {
      "id": "L2-SYM-3",
      "tier": 3,
      "type": "mcq",
      "title": "Matrices orthogonales et déterminant",
      "skill": "Propriétés du groupe orthogonal $\\mathcal{O}(n)$",
      "statement": "Quel est le déterminant possible d'une matrice orthogonale $P \\in \\mathcal{O}_n(\\mathbb{R})$ ?",
      "options": [
        "$\\pm 1$",
        "$1$ uniquement",
        "$0$",
        "N'importe quel réel non nul"
      ],
      "correctIndex": 0,
      "answer": "$\\pm 1$",
      "hint1": "Écris l'égalité matricielle qui définit une matrice orthogonale, puis prends le déterminant des deux membres.",
      "hint2": "$\\det({}^t P) = \\det(P)$, donc $(\\det P)^2 = 1$.",
      "solution": "Par définition, $\\,{}^t P P = I_n$. En prenant le déterminant : $\\det({}^t P)\\det(P) = (\\det P)^2 = 1$, donc $\\det(P) = 1$ ou $\\det(P) = -1$.\nLes deux valeurs sont possibles : dans le plan, une rotation a pour déterminant $1$ et une réflexion $-1$, par exemple $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.\nLa réciproque est fausse : $\\begin{pmatrix} 2 & 0 \\\\ 0 & \\frac{1}{2} \\end{pmatrix}$ a pour déterminant $1$ et n'est pas orthogonale."
    },
    {
      "id": "L2-SYM-4",
      "tier": 4,
      "type": "exact",
      "title": "Loi d'inertie de Sylvester",
      "skill": "Comprendre la signature d'une forme quadratique",
      "statement": "Soit $q(x, y) = x^2 - 4xy + 5y^2$. Déterminer la signature $(s ; t)$ de cette forme quadratique sur $\\mathbb{R}^2$ : $s$ est le nombre de carrés à coefficient strictement positif et $t$ le nombre de carrés à coefficient strictement négatif.",
      "answer": "(2;0)",
      "placeholder": "(s ; t)",
      "hint1": "Applique la méthode de Gauss : regroupe tous les termes qui contiennent $x$ dans un seul carré.",
      "hint2": "$x^2 - 4xy = (x - 2y)^2 - 4y^2$. Remplace dans $q$ et réduis les termes en $y^2$.",
      "solution": "$q(x, y) = (x - 2y)^2 - 4y^2 + 5y^2 = (x - 2y)^2 + y^2$.\nLes formes linéaires $x - 2y$ et $y$ sont indépendantes, et les deux coefficients sont strictement positifs : la signature est $(2 ; 0)$ et $q$ est définie positive.\nD'après la loi d'inertie de Sylvester, ce résultat ne dépend pas de la décomposition choisie. Contrôle : la matrice $\\begin{pmatrix} 1 & -2 \\\\ -2 & 5 \\end{pmatrix}$ a pour déterminant $1$ et pour trace $6$, donc ses deux valeurs propres sont strictement positives."
    },
    {
      "id": "L2-SYM-5",
      "tier": 3,
      "type": "exact",
      "title": "Déterminant d'une matrice orthogonale donnée",
      "skill": "Vérifier qu'une matrice est orthogonale et calculer son déterminant",
      "statement": "Soit $P = \\frac{1}{3}\\begin{pmatrix} 1 & 2 & 2 \\\\ 2 & 1 & -2 \\\\ 2 & -2 & 1 \\end{pmatrix}$. Vérifier que $P$ est orthogonale, puis calculer $\\det(P)$.",
      "answer": "-1",
      "hint1": "$P$ est orthogonale si ses colonnes forment une famille orthonormée. Son déterminant vaut alors $1$ ou $-1$ : il reste à trouver le signe par le calcul.",
      "hint2": "Le facteur $\\frac{1}{3}$ multiplie chacune des trois lignes, donc $\\det(P) = \\frac{1}{27} \\det(M)$ avec $M = \\begin{pmatrix} 1 & 2 & 2 \\\\ 2 & 1 & -2 \\\\ 2 & -2 & 1 \\end{pmatrix}$. Développe $\\det(M)$ selon la première ligne.",
      "solution": "Les colonnes de $3P$ sont $(1, 2, 2)$, $(2, 1, -2)$ et $(2, -2, 1)$, de norme $3$, et deux à deux orthogonales : $2 + 2 - 4 = 0$, $2 - 4 + 2 = 0$, $4 - 2 - 2 = 0$. Les colonnes de $P$ forment donc une base orthonormée : $P \\in \\mathcal{O}_3(\\mathbb{R})$.\n$\\det(M) = 1 \\times (1 - 4) - 2 \\times (2 + 4) + 2 \\times (-4 - 2) = -3 - 12 - 12 = -27$, donc $\\det(P) = \\frac{-27}{27} = -1$.\nComme $P$ est de plus symétrique, $P^2 = P\\,{}^tP = I_3$ : ses valeurs propres valent $\\pm 1$, et la trace $1$ et le déterminant $-1$ donnent $1, 1, -1$. $P$ est la réflexion par rapport au plan orthogonal à $(1, -1, -1)$."
    }
  ],
  "L2-SER": [
    {
      "id": "L2-SER-1",
      "tier": 1,
      "type": "mcq",
      "title": "Série de Riemann",
      "skill": "Connaître le critère de convergence de Riemann",
      "statement": "Pour quelle condition sur le réel $\\alpha$ la série $\\sum_{n=1}^\\infty \\frac{1}{n^\\alpha}$ converge-t-elle ?",
      "options": [
        "$\\alpha > 1$",
        "$\\alpha \\ge 1$",
        "$\\alpha > 0$",
        "Pour tout $\\alpha \\in \\mathbb{R}$"
      ],
      "correctIndex": 0,
      "answer": "$\\alpha > 1$",
      "hint1": "Quel est le cas limite, celui de la série harmonique $\\sum \\frac{1}{n}$ ? Converge-t-elle ?",
      "hint2": "Pour $\\alpha > 0$, compare la série à l'intégrale $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ ; pour $\\alpha \\le 0$, le terme général ne tend pas vers $0$.",
      "solution": "Si $\\alpha \\le 0$, le terme général ne tend pas vers $0$ : la série diverge grossièrement.\nSi $\\alpha > 0$, $t \\mapsto \\frac{1}{t^\\alpha}$ est positive et décroissante : la série a la même nature que $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$. Pour $\\alpha \\neq 1$, $\\int_1^X \\frac{dt}{t^\\alpha} = \\frac{X^{1-\\alpha} - 1}{1 - \\alpha}$ a une limite finie si et seulement si $\\alpha > 1$. Pour $\\alpha = 1$, on trouve $\\ln(X) \\to +\\infty$.\nLa série converge donc si et seulement si $\\alpha > 1$. L'inégalité est stricte : la série harmonique diverge."
    },
    {
      "id": "L2-SER-2",
      "tier": 2,
      "type": "exact",
      "title": "Règle de d'Alembert pour les séries numériques",
      "skill": "Appliquer le critère du quotient",
      "statement": "Pour $u_n = \\frac{2^n}{n!}$, quelle est la limite de $\\frac{u_{n+1}}{u_n}$ quand $n \\to +\\infty$ ?",
      "answer": "0",
      "placeholder": "Un nombre",
      "hint1": "Écris le quotient $\\frac{2^{n+1}}{(n+1)!} \\times \\frac{n!}{2^n}$ et simplifie : $(n+1)! = (n+1) \\times n!$.",
      "hint2": "Le quotient vaut $\\frac{2}{n+1}$. Sa limite se compare ensuite à $1$ dans la règle de d'Alembert.",
      "solution": "Pour tout $n$, $u_n > 0$ et\n$\\frac{u_{n+1}}{u_n} = \\frac{2^{n+1}}{(n+1)!} \\times \\frac{n!}{2^n} = \\frac{2}{n+1}$, qui tend vers $0$.\nComme $0 < 1$, la règle de d'Alembert montre que la série $\\sum \\frac{2^n}{n!}$ converge. En particulier, $\\frac{2^n}{n!} \\to 0$ : la factorielle l'emporte sur la puissance."
    },
    {
      "id": "L2-SER-3",
      "tier": 3,
      "type": "mcq",
      "title": "Critère des séries alternées de Leibniz",
      "skill": "Majorer le reste d'une série alternée",
      "statement": "Pour la série alternée $S = \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n}$, quelle majoration du reste $R_N = \\sum_{n=N+1}^\\infty \\frac{(-1)^{n-1}}{n}$ est vraie pour tout entier $N \\ge 1$ ?",
      "options": [
        "$|R_N| \\le \\frac{1}{N+1}$",
        "$|R_N| \\le \\frac{1}{N^2}$",
        "$|R_N| \\le \\frac{1}{2^N}$",
        "$|R_N| \\le \\frac{1}{N!}$"
      ],
      "correctIndex": 0,
      "answer": "$|R_N| \\le \\frac{1}{N+1}$",
      "hint1": "D'après le critère de Leibniz, la valeur absolue du reste est majorée par la valeur absolue du premier terme négligé.",
      "hint2": "Le premier terme négligé est $\\frac{(-1)^N}{N+1}$.",
      "solution": "Le critère spécial des séries alternées garantit que le reste d'ordre $N$ vérifie $|R_N| \\le |u_{N+1}| = \\frac{1}{N+1}$, et $R_N$ a le même signe que $u_{N+1}$.\nLes trois autres majorations sont trop optimistes. Pour $N = 4$, $R_4 = \\ln 2 - \\left(1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4}\\right) \\approx 0{,}110$, alors que $\\frac{1}{4^2} = \\frac{1}{2^4} = 0{,}0625$ et $\\frac{1}{4!} \\approx 0{,}042$."
    },
    {
      "id": "L2-SER-4",
      "tier": 4,
      "type": "mcq",
      "title": "Comparaison série-intégrale et constante d'Euler",
      "skill": "Déterminer un équivalent asymptotique des sommes partielles harmoniques",
      "statement": "Quel est le comportement asymptotique de $H_n = \\sum_{k=1}^n \\frac{1}{k}$ quand $n \\to +\\infty$ ?",
      "options": [
        "$H_n = \\ln(n) + \\gamma + o(1)$",
        "$H_n = n + o(1)$",
        "$H_n = \\sqrt{n} + o(1)$",
        "$H_n = \\frac{\\pi^2}{6} + o(1)$"
      ],
      "correctIndex": 0,
      "answer": "$H_n = \\ln(n) + \\gamma + o(1)$",
      "hint1": "Compare la somme à l'intégrale $\\int_1^n \\frac{dt}{t} = \\ln(n)$.",
      "hint2": "$\\gamma \\approx 0{,}5772$ est la constante d'Euler-Mascheroni.",
      "solution": "Pour $k \\ge 1$, $t \\mapsto \\frac{1}{t}$ est décroissante, donc $\\frac{1}{k+1} \\le \\int_k^{k+1} \\frac{dt}{t} \\le \\frac{1}{k}$.\nPosons $u_n = H_n - \\ln(n)$. D'une part, $u_{n+1} - u_n = \\frac{1}{n+1} - \\int_n^{n+1} \\frac{dt}{t} \\le 0$ : la suite est décroissante. D'autre part, en additionnant l'inégalité de droite, $H_n \\ge \\ln(n+1) \\ge \\ln(n)$ : la suite est minorée par $0$.\nElle converge donc. Sa limite est notée $\\gamma \\approx 0{,}577$ (constante d'Euler), et $H_n = \\ln(n) + \\gamma + o(1)$."
    },
    {
      "id": "L2-SER-5",
      "tier": 4,
      "type": "mcq",
      "title": "Équivalents et séries de signe non constant",
      "skill": "Utiliser un développement limité quand le critère d'équivalence ne s'applique pas",
      "statement": "Quelle est la nature de la série $\\sum_{n \\ge 2} \\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right)$ ?",
      "options": [
        "Elle diverge, alors que son terme général est équivalent à $\\frac{(-1)^n}{\\sqrt{n}}$, terme d'une série convergente",
        "Elle converge, car son terme général est équivalent à $\\frac{(-1)^n}{\\sqrt{n}}$",
        "Elle converge d'après le critère des séries alternées",
        "Elle diverge grossièrement, car son terme général ne tend pas vers $0$"
      ],
      "correctIndex": 0,
      "answer": "Elle diverge, alors que son terme général est équivalent à $\\frac{(-1)^n}{\\sqrt{n}}$, terme d'une série convergente",
      "hint1": "Le terme général change de signe : le critère d'équivalence ne s'applique pas. Pousse le développement limité de $\\ln(1 + x)$ à l'ordre $2$ en $x = \\frac{(-1)^n}{\\sqrt{n}}$.",
      "hint2": "On obtient $\\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right) = \\frac{(-1)^n}{\\sqrt{n}} - \\frac{1}{2n} + w_n$ avec $w_n = O\\left(\\frac{1}{n^{3/2}}\\right)$. Étudie séparément la nature des trois séries.",
      "solution": "Comme $\\frac{(-1)^n}{\\sqrt{n}} \\to 0$, on a $\\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right) = \\frac{(-1)^n}{\\sqrt{n}} - \\frac{1}{2n} + w_n$ avec $|w_n| \\le \\frac{C}{n^{3/2}}$.\n• $\\sum \\frac{(-1)^n}{\\sqrt{n}}$ converge (critère des séries alternées) ;\n• $\\sum w_n$ converge absolument (Riemann, $\\frac{3}{2} > 1$) ;\n• $\\sum \\frac{1}{2n}$ diverge.\nLa somme d'une série divergente et de séries convergentes diverge : la série étudiée diverge (vers $-\\infty$). Pourtant son terme général est équivalent à $\\frac{(-1)^n}{\\sqrt{n}}$ : le critère d'équivalence exige des termes de signe constant. Le critère des séries alternées ne s'applique pas non plus, car la valeur absolue du terme général n'est pas décroissante ($\\frac{1}{\\sqrt{n}} \\mp \\frac{1}{2n}$ selon la parité de $n$, à $O(n^{-3/2})$ près)."
    }
  ],
  "L2-RIE": [
    {
      "id": "L2-RIE-1",
      "tier": 1,
      "type": "exact",
      "title": "Somme de Riemann et calcul de limite de suite",
      "skill": "Calculer la limite d'une suite à l'aide d'une somme de Riemann",
      "statement": "Quelle est la limite quand $n \\to +\\infty$ de la suite $S_n = \\frac{1}{n} \\sum_{k=1}^n \\sqrt{\\frac{k}{n}}$ ?",
      "answer": "2/3",
      "placeholder": "Une fraction",
      "hint1": "$S_n$ est une somme de Riemann pour la fonction $f(x) = \\sqrt{x}$ sur $[0 ; 1]$.",
      "hint2": "La limite est $\\int_0^1 \\sqrt{x}\\, dx$. Écris $\\sqrt{x} = x^{1/2}$ pour trouver une primitive.",
      "solution": "$S_n$ est la somme de Riemann associée à la fonction continue $f(x) = \\sqrt{x}$ sur $[0 ; 1]$ avec un pas de $1/n$. Par le théorème des sommes de Riemann, $\\lim_{n \\to +\\infty} S_n = \\int_0^1 \\sqrt{x} \\, dx = \\left[\\frac{2}{3} x^{3/2}\\right]_0^1 = \\frac{2}{3}$."
    },
    {
      "id": "L2-RIE-2",
      "tier": 2,
      "type": "mcq",
      "title": "Sommes de Darboux et critère d'intégrabilité",
      "skill": "Caractériser l'intégrabilité de Riemann par les sommes de Darboux",
      "statement": "Soit $f : [a ; b] \\to \\mathbb{R}$ une fonction bornée. $f$ est intégrable au sens de Riemann sur $[a ; b]$ si et seulement si :",
      "options": [
        "$\\forall \\varepsilon > 0$, il existe une subdivision $\\sigma$ telle que $S(f, \\sigma) - s(f, \\sigma) < \\varepsilon$",
        "$f$ est strictement croissante sur $[a ; b]$",
        "$f$ est de classe $\\mathcal{C}^1$",
        "L'ensemble des points de discontinuité de $f$ est vide"
      ],
      "correctIndex": 0,
      "answer": "$\\forall \\varepsilon > 0$, il existe une subdivision $\\sigma$ telle que $S(f, \\sigma) - s(f, \\sigma) < \\varepsilon$",
      "hint1": "$s(f, \\sigma)$ est la somme de Darboux inférieure et $S(f, \\sigma)$ est la somme supérieure.",
      "hint2": "Le critère de Darboux équivaut à l'égalité de l'intégrale inférieure et de l'intégrale supérieure.",
      "solution": "On a toujours $s(f, \\sigma) \\le \\int_* f \\le \\int^* f \\le S(f, \\sigma)$, où $\\int_* f$ et $\\int^* f$ sont les intégrales inférieure et supérieure.\nSi l'écart $S(f, \\sigma) - s(f, \\sigma)$ peut être rendu plus petit que tout $\\varepsilon > 0$, ces deux intégrales sont égales : $f$ est intégrable. Réciproquement, si elles sont égales, on trouve des subdivisions dont les sommes s'en approchent à $\\frac{\\varepsilon}{2}$ près, et leur réunion convient.\nLes autres conditions ne sont pas nécessaires : une fonction en escalier est intégrable sans être strictement monotone, ni de classe $\\mathcal{C}^1$, ni continue."
    },
    {
      "id": "L2-RIE-3",
      "tier": 3,
      "type": "mcq",
      "title": "Intégration des fonctions réglées",
      "skill": "Propriétés des fonctions réglées et continues par morceaux",
      "statement": "Dans l'espace vectoriel $\\mathcal{B}([a ; b], \\mathbb{R})$ muni de la norme uniforme $\\|\\cdot\\|_\\infty$, quelle est la caractérisation fondamentale des fonctions réglées ?",
      "options": [
        "Elles forment l'adhérence de l'ensemble des fonctions en escalier",
        "Elles sont toutes dérivables sauf en un nombre fini de points",
        "Elles sont toutes lipschitziennes",
        "Leur intégrale de Riemann est toujours nulle"
      ],
      "correctIndex": 0,
      "answer": "Elles forment l'adhérence de l'ensemble des fonctions en escalier",
      "hint1": "Quelles sont les fonctions dont l'intégrale est la plus simple à définir ? Que se passe-t-il par passage à la limite uniforme ?",
      "hint2": "L'adhérence d'un ensemble, pour la norme uniforme, est l'ensemble des limites uniformes de suites de cet ensemble.",
      "solution": "Une fonction est réglée sur un segment $[a ; b]$ ssi elle est limite uniforme d'une suite de fonctions en escalier. Toute fonction continue par morceaux est réglée, et toute fonction réglée est intégrable au sens de Riemann."
    },
    {
      "id": "L2-RIE-4",
      "tier": 4,
      "type": "mcq",
      "title": "Première formule de la moyenne",
      "skill": "Appliquer la formule de la moyenne pour les intégrales",
      "statement": "Soient $f, g : [a ; b] \\to \\mathbb{R}$ continues avec $g \\ge 0$ ne s'annulant pas identiquement. Que garantit la première formule de la moyenne ?",
      "options": [
        "$\\exists c \\in [a ; b], \\quad \\int_a^b f(t) g(t) \\, dt = f(c) \\int_a^b g(t) \\, dt$",
        "$\\int_a^b f(t) g(t) \\, dt = \\left(\\int_a^b f(t) dt\\right) \\left(\\int_a^b g(t) dt\\right)$",
        "$\\exists c \\in [a ; b], \\quad f(c) = g(c)$",
        "$\\int_a^b f(t) g(t) \\, dt \\le \\frac{f(a) + f(b)}{2}$"
      ],
      "correctIndex": 0,
      "answer": "$\\exists c \\in [a ; b], \\quad \\int_a^b f(t) g(t) \\, dt = f(c) \\int_a^b g(t) \\, dt$",
      "hint1": "Comme $m \\le f(t) \\le M$, en multipliant par $g(t) \\ge 0$, on encadre l'intégrale.",
      "hint2": "Par le TVI, $f$ atteint la valeur moyenne $\\frac{\\int_a^b fg}{\\int_a^b g}$.",
      "solution": "Comme $g \\ge 0$, on a $m \\int_a^b g \\le \\int_a^b fg \\le M \\int_a^b g$ où $m = \\min f$ et $M = \\max f$. Par le théorème des valeurs intermédiaires appliqué à la fonction continue $f$, il existe $c \\in [a ; b]$ tel que $\\int_a^b f(t)g(t)dt = f(c)\\int_a^b g(t)dt$."
    },
    {
      "id": "L2-RIE-5",
      "tier": 3,
      "type": "exact",
      "title": "Limite d'une somme par les sommes de Riemann",
      "skill": "Reconnaître une somme de Riemann et calculer sa limite",
      "statement": "Calculer $\\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{n}{(n + k)^2}$.",
      "answer": "1/2",
      "hint1": "Mets $n^2$ en facteur dans $(n + k)^2$ pour faire apparaître $\\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$ avec $f$ continue sur $[0 ; 1]$.",
      "hint2": "On a $\\frac{n}{(n + k)^2} = \\frac{1}{n} \\cdot \\frac{1}{(1 + k/n)^2}$. La limite est donc l'intégrale sur $[0 ; 1]$ de $f(x) = \\frac{1}{(1 + x)^2}$ : cherche une primitive de $f$.",
      "solution": "$\\sum_{k=1}^{n} \\frac{n}{(n + k)^2} = \\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$ avec $f(x) = \\frac{1}{(1 + x)^2}$, continue sur $[0 ; 1]$.\nPar le théorème des sommes de Riemann, la limite vaut $\\int_0^1 \\frac{dx}{(1 + x)^2} = \\left[-\\frac{1}{1 + x}\\right]_0^1 = -\\frac{1}{2} + 1 = \\frac{1}{2}$."
    },
    {
      "id": "L2-RIE-6",
      "tier": 4,
      "type": "mcq",
      "title": "Reconnaître une fonction non réglée",
      "skill": "Appliquer la caractérisation des fonctions réglées par les limites latérales",
      "statement": "Parmi les fonctions suivantes, définies sur $[0 ; 1]$ et prolongées par $0$ en $0$, laquelle n'est **pas** réglée ?",
      "options": [
        "$f(x) = \\sin\\left(\\frac{1}{x}\\right)$ pour $x > 0$",
        "$g(x) = x \\sin\\left(\\frac{1}{x}\\right)$ pour $x > 0$",
        "$h(x) = \\frac{1}{n}$ pour $x \\in \\left]\\frac{1}{n + 1} ; \\frac{1}{n}\\right]$, $n \\in \\mathbb{N}^*$",
        "$k(x) = 1$ pour $x \\in \\left]0 ; \\frac{1}{2}\\right]$ et $k(x) = 0$ pour $x \\in \\left]\\frac{1}{2} ; 1\\right]$"
      ],
      "correctIndex": 0,
      "answer": "$f(x) = \\sin\\left(\\frac{1}{x}\\right)$ pour $x > 0$",
      "hint1": "Une fonction est réglée sur $[0 ; 1]$ si et seulement si elle admet une limite finie à droite en tout point de $[0 ; 1[$ et une limite finie à gauche en tout point de $]0 ; 1]$. Le point à examiner en priorité est $0$.",
      "hint2": "Une fonction continue, monotone ou en escalier est réglée : classe chacune des quatre fonctions. Pour celle qui n'entre dans aucune de ces catégories, compare ses valeurs le long de deux suites qui tendent vers $0$ par la droite.",
      "solution": "• $g$ est continue sur $[0 ; 1]$ (car $|g(x)| \\le x$), donc réglée.\n• $h$ est croissante sur $[0 ; 1]$ (si $x \\le x'$, l'entier $n$ associé à $x$ est supérieur ou égal à celui de $x'$), donc réglée.\n• $k$ est en escalier, donc réglée.\n• $f$ n'a pas de limite à droite en $0$ : $f(x_p) = 1$ et $f(y_p) = 0$ avec $x_p \\to 0^+$ et $y_p \\to 0^+$. Par la caractérisation, $f$ n'est pas réglée, bien qu'elle soit bornée et continue sur $]0 ; 1]$."
    }
  ],
  "L2-ING": [
    {
      "id": "L2-ING-1",
      "tier": 1,
      "type": "mcq",
      "title": "Critère de convergence des intégrales de Riemann en $+\\infty$",
      "skill": "Maîtriser les intégrales de référence de Riemann en l'infini",
      "statement": "Pour quelle condition sur le paramètre réel $\\alpha$ l'intégrale impropre $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ converge-t-elle ?",
      "options": [
        "$\\alpha > 1$",
        "$\\alpha \\ge 1$",
        "$\\alpha < 1$",
        "$\\alpha > 0$"
      ],
      "correctIndex": 0,
      "answer": "$\\alpha > 1$",
      "hint1": "Calculer la primitive pour $\\alpha \\ne 1$ : $[\\frac{t^{1-\\alpha}}{1-\\alpha}]_1^X$.",
      "hint2": "Pour que $X^{1-\\alpha}$ admette une limite finie quand $X \\to +\\infty$, il faut $1 - \\alpha < 0$.",
      "solution": "Pour $\\alpha \\ne 1$, $\\int_1^X t^{-\\alpha} dt = \\frac{X^{1-\\alpha} - 1}{1 - \\alpha}$. Cette quantité admet une limite finie quand $X \\to +\\infty$ si et seulement si $1 - \\alpha < 0 \\iff \\alpha > 1$. Pour $\\alpha = 1$, l'intégrale vaut $\\ln(X) \\to +\\infty$ (divergence)."
    },
    {
      "id": "L2-ING-2",
      "tier": 2,
      "type": "mcq",
      "title": "Convergence par équivalence au voisinage de $+\\infty$",
      "skill": "Appliquer la règle des équivalents pour fonctions positives",
      "statement": "Quelle est la nature de l'intégrale impropre $I = \\int_1^{+\\infty} \\frac{1}{\\sqrt{t^3 + 2t + 5}} \\, dt$ ?",
      "options": [
        "Elle converge car l'intégrande est équivalent à $\\frac{1}{t^{3/2}}$ avec $\\frac{3}{2} > 1$",
        "Elle diverge car l'intégrande est équivalent à $\\frac{1}{t^3}$",
        "Elle diverge car $\\sqrt{t^3} \\to +\\infty$",
        "Elle est semi-convergente mais pas absolument convergente"
      ],
      "correctIndex": 0,
      "answer": "Elle converge car l'intégrande est équivalent à $\\frac{1}{t^{3/2}}$ avec $\\frac{3}{2} > 1$",
      "hint1": "Quel terme domine sous la racine quand $t \\to +\\infty$ ? Déduis-en un équivalent de la fonction.",
      "hint2": "Compare avec l'intégrale de Riemann de référence $\\int_1^{+\\infty} \\frac{dt}{t^\\alpha}$ : pour quelles valeurs de $\\alpha$ converge-t-elle ?",
      "solution": "La fonction $t \\mapsto \\frac{1}{\\sqrt{t^3 + 2t + 5}}$ est continue et strictement positive sur $[1 ; +\\infty[$. Au voisinage de $+\\infty$, $\\frac{1}{\\sqrt{t^3 + 2t + 5}} \\sim \\frac{1}{t^{3/2}}$. Comme l'intégrale de Riemann de référence $\\int_1^{+\\infty} \\frac{dt}{t^{3/2}}$ converge ($\\alpha = 3/2 > 1$), l'intégrale $I$ converge."
    },
    {
      "id": "L2-ING-3",
      "tier": 3,
      "type": "mcq",
      "title": "Intégrales de Bertrand",
      "skill": "Maîtriser les critères d'intégrabilité de Bertrand",
      "statement": "À quelle condition sur le couple $(\\alpha, \\beta) \\in \\mathbb{R}^2$ l'intégrale de Bertrand $\\int_2^{+\\infty} \\frac{dt}{t^\\alpha (\\ln t)^\\beta}$ converge-t-elle ?",
      "options": [
        "$\\alpha > 1$, ou ($\\alpha = 1$ et $\\beta > 1$)",
        "$\\alpha > 1$ et $\\beta > 1$",
        "$\\alpha + \\beta > 1$",
        "$\\alpha \\ge 1$ pour tout $\\beta$"
      ],
      "correctIndex": 0,
      "answer": "$\\alpha > 1$, ou ($\\alpha = 1$ et $\\beta > 1$)",
      "hint1": "Si $\\alpha > 1$, la puissance $t^\\alpha$ suffit à faire converger l'intégrale.",
      "hint2": "Si $\\alpha = 1$, le changement de variable $u = \\ln t$ ramène à $\\int \\frac{du}{u^\\beta}$.",
      "solution": "Pour $\\alpha > 1$, $t^\\alpha (\\ln t)^\\beta$ croît plus vite que $t^{\\frac{\\alpha + 1}{2}}$ donc l'intégrale converge pour tout $\\beta$. Pour $\\alpha = 1$, par le changement de variable $u = \\ln t$, $\\int_2^X \\frac{dt}{t(\\ln t)^\\beta} = \\int_{\\ln 2}^{\\ln X} \\frac{du}{u^\\beta}$ converge ssi $\\beta > 1$. Pour $\\alpha < 1$, $\\frac{t^{1 - \\alpha}}{(\\ln t)^\\beta} \\to +\\infty$, donc $\\frac{1}{t^\\alpha (\\ln t)^\\beta} \\ge \\frac{1}{t}$ pour $t$ assez grand ; comme $\\int_2^{+\\infty} \\frac{dt}{t}$ diverge, l'intégrale diverge par comparaison de fonctions positives, quel que soit $\\beta$."
    },
    {
      "id": "L2-ING-4",
      "tier": 4,
      "type": "mcq",
      "title": "Intégrale semi-convergente de Dirichlet",
      "skill": "Démontrer la convergence non absolue par intégration par parties",
      "statement": "Que peut-on affirmer au sujet de l'intégrale impropre $\\int_0^{+\\infty} \\frac{\\sin t}{t} \\, dt$ ?",
      "options": [
        "Elle est semi-convergente (convergente mais non absolument convergente)",
        "Elle est absolument convergente",
        "Elle diverge grossièrement vers $+\\infty$",
        "Elle n'est pas prolongeable par continuité en $0$"
      ],
      "correctIndex": 0,
      "answer": "Elle est semi-convergente (convergente mais non absolument convergente)",
      "hint1": "En 0, $\\lim_{t \\to 0} \\frac{\\sin t}{t} = 1$, pas de problème d'intégrabilité en 0.",
      "hint2": "En $+\\infty$, intégrer par parties : $\\int_1^X \\frac{\\sin t}{t} dt = [-\\frac{\\cos t}{t}]_1^X - \\int_1^X \\frac{\\cos t}{t^2} dt$.",
      "solution": "En $0$, la fonction se prolonge par continuité par $1$. En $+\\infty$, une intégration par parties montre que $\\int_1^X \\frac{\\sin t}{t} dt = -\\frac{\\cos X}{X} + \\cos(1) - \\int_1^X \\frac{\\cos t}{t^2} dt$, qui converge car $\\frac{|\\cos t|}{t^2} \\le \\frac{1}{t^2}$ intégrable. Cependant, $\\int_0^{+\\infty} \\frac{|\\sin t|}{t} dt = +\\infty$, l'intégrale est donc semi-convergente."
    },
    {
      "id": "L2-ING-5",
      "tier": 3,
      "type": "exact",
      "title": "Calcul d'une intégrale de Bertrand",
      "skill": "Calculer une intégrale généralisée par changement de variable",
      "statement": "Justifier la convergence de $I = \\int_e^{+\\infty} \\frac{dt}{t (\\ln t)^3}$, puis calculer sa valeur.",
      "answer": "1/2",
      "hint1": "C'est une intégrale de Bertrand avec $\\alpha = 1$ et $\\beta = 3 > 1$. Pour la calculer, travaille sur $[e ; X]$ et remarque que $\\frac{1}{t}$ est la dérivée de $\\ln t$.",
      "hint2": "Une primitive de $\\frac{1}{t (\\ln t)^3}$ sur $]1 ; +\\infty[$ est $-\\frac{1}{2 (\\ln t)^2}$. Calcule l'intégrale sur $[e ; X]$, puis fais tendre $X$ vers $+\\infty$.",
      "solution": "L'intégrande est continue et positive sur $[e ; +\\infty[$. Pour $X > e$, comme $\\frac{d}{dt}\\left(-\\frac{1}{2 (\\ln t)^2}\\right) = \\frac{1}{t (\\ln t)^3}$ :\n$\\int_e^X \\frac{dt}{t (\\ln t)^3} = \\left[-\\frac{1}{2 (\\ln t)^2}\\right]_e^X = \\frac{1}{2} - \\frac{1}{2 (\\ln X)^2}$.\nCette expression tend vers $\\frac{1}{2}$ quand $X \\to +\\infty$ : l'intégrale converge (ce qui est cohérent avec Bertrand, $\\alpha = 1$ et $\\beta = 3 > 1$) et $I = \\frac{1}{2}$."
    },
    {
      "id": "L2-ING-6",
      "tier": 4,
      "type": "mcq",
      "title": "Intégrale convergente, intégrande sans limite",
      "skill": "Connaître un contre-exemple à une fausse analogie avec les séries",
      "statement": "Soit $f$ continue sur $[0 ; +\\infty[$ telle que $\\int_0^{+\\infty} f(t)\\, dt$ converge. Peut-on en déduire que $f(t) \\to 0$ quand $t \\to +\\infty$ ?",
      "options": [
        "Non : $\\int_0^{+\\infty} \\sin(t^2)\\, dt$ converge, alors que $\\sin(t^2)$ n'a pas de limite en $+\\infty$",
        "Oui : c'est la condition nécessaire de convergence, comme pour les séries",
        "Oui, dès que $f$ est continue",
        "Oui, car $\\int_x^{x+1} f(t)\\, dt \\to 0$ entraîne $f(x) \\to 0$"
      ],
      "correctIndex": 0,
      "answer": "Non : $\\int_0^{+\\infty} \\sin(t^2)\\, dt$ converge, alors que $\\sin(t^2)$ n'a pas de limite en $+\\infty$",
      "hint1": "Cherche un contre-exemple : une fonction qui oscille de plus en plus vite, de sorte que les aires positives et négatives se compensent.",
      "hint2": "Pour $\\int_1^{X} \\sin(t^2)\\, dt$, pose $u = t^2$ : on obtient $\\int_1^{X^2} \\frac{\\sin u}{2\\sqrt{u}}\\, du$. Une intégration par parties montre que cette intégrale a une limite finie.",
      "solution": "Contre-exemple : $f(t) = \\sin(t^2)$, continue sur $[0 ; +\\infty[$.\nPour $X > 1$, le changement de variable $u = t^2$ donne $\\int_1^X \\sin(t^2)\\, dt = \\int_1^{X^2} \\frac{\\sin u}{2\\sqrt{u}}\\, du$. Par intégration par parties,\n$\\int_1^{Y} \\frac{\\sin u}{2\\sqrt{u}}\\, du = \\left[-\\frac{\\cos u}{2\\sqrt{u}}\\right]_1^{Y} - \\int_1^{Y} \\frac{\\cos u}{4 u^{3/2}}\\, du$,\noù le crochet a une limite finie et la dernière intégrale converge absolument ($\\left|\\frac{\\cos u}{4 u^{3/2}}\\right| \\le \\frac{1}{4 u^{3/2}}$). L'intégrale converge donc.\nPourtant $\\sin(t^2)$ vaut $1$ en $t = \\sqrt{\\pi/2 + 2p\\pi}$ et $0$ en $t = \\sqrt{p\\pi}$ : elle n'a pas de limite. La condition « terme général tendant vers $0$ » des séries n'a pas d'analogue pour les intégrales généralisées."
    }
  ],
  "L2-EDO": [
    {
      "id": "L2-EDO-1",
      "tier": 1,
      "type": "exact",
      "title": "Équation caractéristique du second ordre",
      "skill": "Résoudre une EDO linéaire homogène à coefficients constants",
      "statement": "Les solutions réelles de $y'' - 5y' + 6y = 0$ s'écrivent $y(x) = A e^{r_1 x} + B e^{r_2 x}$, avec $r_1 < r_2$ et $A, B \\in \\mathbb{R}$. Donner le couple $(r_1 ; r_2)$.",
      "answer": "(2;3)",
      "placeholder": "Ex. : (-1;4)",
      "hint1": "Cherche les solutions de la forme $e^{rx}$ : quelle équation du second degré $r$ doit-il vérifier ?",
      "hint2": "L'équation caractéristique est $r^2 - 5r + 6 = 0$. Son discriminant vaut $1$.",
      "solution": "En remplaçant $y$ par $e^{rx}$, on obtient $(r^2 - 5r + 6)e^{rx} = 0$, donc l'équation caractéristique $r^2 - 5r + 6 = (r - 2)(r - 3) = 0$.\nSes racines sont réelles et distinctes : $r_1 = 2$ et $r_2 = 3$. Les solutions réelles sont $y(x) = A e^{2x} + B e^{3x}$, avec $A, B \\in \\mathbb{R}$. Réponse : $(2 ; 3)$.\nContrôle pour $e^{2x}$ : $4 - 5 \\times 2 + 6 = 0$."
    },
    {
      "id": "L2-EDO-2",
      "tier": 2,
      "type": "exact",
      "title": "Variation de la constante pour EDO d'ordre 1",
      "skill": "Résoudre une équation avec second membre",
      "statement": "Les solutions de $y' - 2y = 3x^2 e^{2x}$ sur $\\mathbb{R}$ sont les fonctions $y(x) = (a x^n + K) e^{bx}$, où $K$ est une constante réelle quelconque. Donner le triplet $(a ; n ; b)$.",
      "answer": "(1;3;2)",
      "placeholder": "Ex. : (3;2;-1)",
      "hint1": "Résous d'abord $y' - 2y = 0$, puis remplace la constante par une fonction de $x$.",
      "hint2": "Pose $y(x) = C(x) e^{2x}$ et calcule $y' - 2y$ : les termes en $C(x)$ se simplifient, il reste une équation sur $C'(x)$.",
      "solution": "Équation homogène : les solutions de $y' - 2y = 0$ sont les $K e^{2x}$, avec $K \\in \\mathbb{R}$.\nVariation de la constante : avec $y(x) = C(x) e^{2x}$, $y'(x) = C'(x) e^{2x} + 2C(x) e^{2x}$, donc $y' - 2y = C'(x) e^{2x}$.\nL'équation devient $C'(x) e^{2x} = 3x^2 e^{2x}$, soit $C'(x) = 3x^2$ et $C(x) = x^3 + K$, où $K$ est une constante.\nSolution générale : $y(x) = (x^3 + K) e^{2x}$. Réponse : $(a ; n ; b) = (1 ; 3 ; 2)$. La constante $K$ est multipliée elle aussi par $e^{2x}$."
    },
    {
      "id": "L2-EDO-3",
      "tier": 3,
      "type": "exact",
      "title": "Oscillateur harmonique libre",
      "skill": "Identifier la solution d'une équation différentielle oscillante",
      "statement": "Le problème de Cauchy $y'' + 4y = 0$, $y(0) = 1$, $y'(0) = 2$ a une unique solution, de la forme $y(x) = A\\cos(2x) + B\\sin(2x)$. Donner le couple $(A ; B)$.",
      "answer": "(1;1)",
      "placeholder": "Ex. : (3;-1)",
      "hint1": "Remplace $x$ par $0$ dans $y(x)$, puis dans $y'(x)$. Attention à la dérivée de $\\sin(2x)$.",
      "hint2": "$y'(x) = -2A\\sin(2x) + 2B\\cos(2x)$, donc $y'(0) = 2B$.",
      "solution": "L'équation caractéristique $r^2 + 4 = 0$ a pour racines $2i$ et $-2i$, d'où la forme $y(x) = A\\cos(2x) + B\\sin(2x)$.\n• $y(0) = A$, donc $A = 1$.\n• $y'(x) = -2A\\sin(2x) + 2B\\cos(2x)$, donc $y'(0) = 2B = 2$ et $B = 1$.\nLa solution est $y(x) = \\cos(2x) + \\sin(2x)$. Réponse : $(1 ; 1)$."
    },
    {
      "id": "L2-EDO-4",
      "tier": 4,
      "type": "mcq",
      "title": "Système différentiel linéaire et exponentielle de matrice",
      "skill": "Résoudre $X' = AX$",
      "statement": "Pour le système $X' = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix} X$, que vaut la matrice de transition $\\exp(tA)$ ?",
      "options": [
        "$\\begin{pmatrix} \\cos t & \\sin t \\\\ -\\sin t & \\cos t \\end{pmatrix}$",
        "$\\begin{pmatrix} e^t & 0 \\\\ 0 & e^{-t} \\end{pmatrix}$",
        "$\\begin{pmatrix} 1 & t \\\\ -t & 1 \\end{pmatrix}$",
        "$\\begin{pmatrix} \\cosh t & \\sinh t \\\\ \\sinh t & \\cosh t \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\begin{pmatrix} \\cos t & \\sin t \\\\ -\\sin t & \\cos t \\end{pmatrix}$",
      "hint1": "Remarque que $A^2 = -I_2$. $A$ joue le rôle de $i$.",
      "hint2": "Sépare la série $\\sum_k \\frac{t^k A^k}{k!}$ en termes pairs ($A^{2p} = (-1)^p I_2$) et impairs ($A^{2p+1} = (-1)^p A$) : reconnais les développements de $\\cos t$ et $\\sin t$.",
      "solution": "Comme $A^2 = -I_2$, on a $\\exp(tA) = \\sum_{k=0}^\\infty \\frac{t^k A^k}{k!} = \\cos(t) I_2 + \\sin(t) A = \\begin{pmatrix} \\cos t & \\sin t \\\\ -\\sin t & \\cos t \\end{pmatrix}$."
    },
    {
      "id": "L2-EDO-5",
      "tier": 4,
      "type": "exact",
      "title": "Problème de Cauchy avec second membre polynomial",
      "skill": "Résoudre un problème de Cauchy d'ordre 2 à coefficients constants avec second membre",
      "statement": "On considère le problème de Cauchy $y'' - 3y' + 2y = 4t$, $y(0) = 3$, $y'(0) = 3$. Son unique solution s'écrit $y(t) = \\alpha e^{t} + \\beta e^{2t} + at + b$. Déterminer le couple $(\\alpha ; \\beta)$, à saisir sous la forme $(\\alpha;\\beta)$.",
      "answer": "(-1;1)",
      "hint1": "Résous l'équation homogène par l'équation caractéristique, cherche une solution particulière polynomiale de degré $1$ (car $0$ n'est pas racine de l'équation caractéristique), puis utilise les conditions initiales.",
      "hint2": "L'équation caractéristique $r^2 - 3r + 2 = 0$ a pour racines $1$ et $2$. Pour $y_p(t) = at + b$, on obtient $-3a + 2(at + b) = 4t$ : identifie les coefficients, puis écris $y(0) = 3$ et $y'(0) = 3$.",
      "solution": "Équation homogène : $r^2 - 3r + 2 = (r - 1)(r - 2)$, d'où les solutions $\\alpha e^{t} + \\beta e^{2t}$.\nSolution particulière : avec $y_p(t) = at + b$, $y_p'' - 3y_p' + 2y_p = 2at + 2b - 3a = 4t$, donc $a = 2$ et $b = 3$.\nConditions initiales : $y(0) = \\alpha + \\beta + 3 = 3$ et $y'(0) = \\alpha + 2\\beta + 2 = 3$, soit $\\alpha + \\beta = 0$ et $\\alpha + 2\\beta = 1$, d'où $\\beta = 1$ et $\\alpha = -1$.\nLa solution est $y(t) = -e^{t} + e^{2t} + 2t + 3$ ; on vérifie $y(0) = 3$ et $y'(0) = -1 + 2 + 2 = 3$. Réponse : $(\\alpha ; \\beta) = (-1 ; 1)$."
    },
    {
      "id": "L2-EDO-6",
      "tier": 4,
      "type": "exact",
      "title": "Variation des constantes à l'ordre 2",
      "skill": "Écrire et résoudre le système de la variation des constantes à l'ordre 2",
      "statement": "Sur $]0 ; +\\infty[$, on cherche les solutions de $y'' - 2y' + y = \\frac{e^x}{x^2}$ sous la forme $y(x) = c_1(x)\\, e^x + c_2(x)\\, x e^x$, en imposant $c_1'(x)\\, e^x + c_2'(x)\\, x e^x = 0$. Déterminer $c_1'$ et $c_2'$, puis donner le couple $(c_1'(2) ; c_2'(2))$.",
      "answer": "(-1/2;1/4)",
      "hint1": "La seconde équation du système est $c_1'(x)\\, y_1'(x) + c_2'(x)\\, y_2'(x) = \\frac{e^x}{x^2}$, avec $y_1(x) = e^x$ et $y_2(x) = x e^x$. Calcule $y_1'$ et $y_2'$.",
      "hint2": "Après simplification par $e^x$, le système est $c_1' + x c_2' = 0$ et $c_1' + (1 + x) c_2' = \\frac{1}{x^2}$. Soustrais les deux équations.",
      "solution": "L'équation homogène $y'' - 2y' + y = 0$ a pour racine caractéristique double $1$ : $y_1(x) = e^x$ et $y_2(x) = x e^x$ forment une base de solutions, avec $y_1'(x) = e^x$ et $y_2'(x) = (1 + x) e^x$.\nLe système s'écrit, après division par $e^x \\neq 0$ : $c_1' + x c_2' = 0$ et $c_1' + (1 + x) c_2' = \\frac{1}{x^2}$.\nPar soustraction, $c_2'(x) = \\frac{1}{x^2}$, puis $c_1'(x) = -x c_2'(x) = -\\frac{1}{x}$. En $x = 2$ : $(c_1'(2) ; c_2'(2)) = \\left(-\\frac{1}{2} ; \\frac{1}{4}\\right)$.\nEn intégrant, $c_1(x) = -\\ln x + A$ et $c_2(x) = -\\frac{1}{x} + B$. Les solutions sont $y(x) = (A - 1 + Bx - \\ln x) e^x$, ou plus simplement $y(x) = (K + Bx - \\ln x) e^x$ avec $K, B \\in \\mathbb{R}$."
    }
  ],
  "L2-PAR": [
    {
      "id": "L2-PAR-1",
      "tier": 1,
      "type": "mcq",
      "title": "Continuité sous le signe intégrale et domination",
      "skill": "Vérifier l'hypothèse de domination intégrable pour la continuité",
      "statement": "Soit $F(x) = \\int_0^{+\\infty} \\frac{\\sin(xt)}{1 + t^2} \\, dt$. Pour prouver la continuité de $F$ sur $\\mathbb{R}$, quelle hypothèse de domination intégrable utilise-t-on ?",
      "options": [
        "$\\forall x \\in \\mathbb{R}, \\forall t \\ge 0, \\quad \\left|\\frac{\\sin(xt)}{1 + t^2}\\right| \\le \\frac{1}{1 + t^2}$ avec $\\int_0^{+\\infty} \\frac{dt}{1 + t^2} = \\frac{\\pi}{2} < +\\infty$",
        "$\\forall x \\in \\mathbb{R}, \\quad \\lim_{t \\to +\\infty} \\frac{\\sin(xt)}{1 + t^2} = 0$",
        "$\\forall t \\ge 0, \\quad x \\mapsto \\sin(xt)$ est bornée par $x$",
        "Il n'est pas nécessaire d'avoir une fonction dominante indépendante de $x$"
      ],
      "correctIndex": 0,
      "answer": "$\\forall x \\in \\mathbb{R}, \\forall t \\ge 0, \\quad \\left|\\frac{\\sin(xt)}{1 + t^2}\\right| \\le \\frac{1}{1 + t^2}$ avec $\\int_0^{+\\infty} \\frac{dt}{1 + t^2} = \\frac{\\pi}{2} < +\\infty$",
      "hint1": "Pour tout $u \\in \\mathbb{R}$, $|\\sin u| \\le 1$ : majore l'intégrande par une fonction de $t$ seul.",
      "hint2": "La fonction dominante doit remplir trois conditions : majorer pour tous les $x$, ne pas dépendre de $x$, être intégrable sur $[0 ; +\\infty[$.",
      "solution": "Comme $|\\sin(xt)| \\le 1$, l'intégrande est dominé par $\\varphi(t) = \\frac{1}{1+t^2}$ qui est indépendante de $x$ et intégrable sur $[0 ; +\\infty[$. D'après le théorème de continuité sous le signe intégrale, $F$ est continue sur $\\mathbb{R}$."
    },
    {
      "id": "L2-PAR-2",
      "tier": 2,
      "type": "mcq",
      "title": "Règle de Leibniz de dérivation sous le signe intégrale",
      "skill": "Dériver une intégrale à paramètre",
      "statement": "Pour $F(x) = \\int_0^1 e^{-x t^2} \\, dt$ ($x \\in \\mathbb{R}$), quelle est l'expression exacte de la dérivée $F'(x)$ ?",
      "options": [
        "$-\\int_0^1 t^2 e^{-x t^2} \\, dt$",
        "$\\int_0^1 e^{-x t^2} \\, dt$",
        "$-x \\int_0^1 t e^{-x t^2} \\, dt$",
        "$e^{-x} - 1$"
      ],
      "correctIndex": 0,
      "answer": "$-\\int_0^1 t^2 e^{-x t^2} \\, dt$",
      "hint1": "Dérive $e^{-xt^2}$ par rapport à $x$, à $t$ fixé : $t^2$ est alors une constante.",
      "hint2": "L'intervalle d'intégration $[0 ; 1]$ est compact, la domination est directe sur tout segment.",
      "solution": "À $t$ fixé, $\\frac{\\partial}{\\partial x}(e^{-xt^2}) = -t^2 e^{-xt^2}$, continue sur $\\mathbb{R} \\times [0 ; 1]$.\nDomination : pour $x \\in [-A ; A]$ et $t \\in [0 ; 1]$, $\\left|-t^2 e^{-xt^2}\\right| \\le e^{A}$, constante, donc intégrable sur $[0 ; 1]$. Par le théorème de dérivation sous le signe intégrale, $F$ est dérivable et\n$F'(x) = -\\int_0^1 t^2 e^{-xt^2} \\, dt$.\nLe facteur $t^2$ reste dans l'intégrale : il dépend de la variable d'intégration."
    },
    {
      "id": "L2-PAR-3",
      "tier": 3,
      "type": "exact",
      "title": "Propriétés de la fonction Gamma d'Euler",
      "skill": "Maîtriser la fonction Gamma $\\Gamma(x) = \\int_0^\\infty t^{x-1} e^{-t} dt$",
      "statement": "Que vaut $\\Gamma(5)$ pour la fonction Gamma d'Euler $\\Gamma(x) = \\int_0^{+\\infty} t^{x-1} e^{-t} \\, dt$ ?",
      "answer": "24",
      "placeholder": "Un entier",
      "hint1": "Utilise plusieurs fois $\\Gamma(x + 1) = x\\,\\Gamma(x)$, en partant de $\\Gamma(1) = 1$.",
      "hint2": "$\\Gamma(5) = 4\\,\\Gamma(4) = 4 \\times 3\\,\\Gamma(3)$, et ainsi de suite. Attention au décalage : $\\Gamma(5)$ n'est pas $5!$.",
      "solution": "Par intégration par parties, $\\Gamma(x+1) = x \\Gamma(x)$ pour tout $x > 0$. Pour tout entier $n \\ge 1$, $\\Gamma(n) = (n-1)!$. En particulier, $\\Gamma(5) = 4! = 4 \\times 3 \\times 2 \\times 1 = 24$."
    },
    {
      "id": "L2-PAR-4",
      "tier": 4,
      "type": "exact",
      "title": "Calcul d'intégrale par dérivation sous le signe intégrale",
      "skill": "Résoudre une intégrale à paramètre en dérivant par rapport au paramètre",
      "statement": "Soit $F(x) = \\int_0^{+\\infty} \\frac{e^{-t} - e^{-xt}}{t} \\, dt$ pour $x > 0$. On admet que l'on peut dériver sous le signe intégrale. Calculer $F'(x)$ et $F(1)$, en déduire $F(x)$, puis donner le nombre $q$ tel que $F(6) - F(2) = \\ln(q)$.",
      "answer": "3",
      "placeholder": "Un nombre",
      "hint1": "Dérive $\\frac{e^{-t} - e^{-xt}}{t}$ par rapport à $x$ : le facteur $\\frac{1}{t}$ disparaît.",
      "hint2": "$F'(x) = \\int_0^{+\\infty} e^{-xt}\\, dt = \\frac{1}{x}$. Quelle primitive de $\\frac{1}{x}$ sur $]0 ; +\\infty[$ s'annule en $1$ ?",
      "solution": "En dérivant sous l'intégrale (domination par $e^{-at}$ sur $[a ; +\\infty[$, avec $a > 0$) : $F'(x) = \\int_0^{+\\infty} e^{-xt}\\, dt = \\left[-\\frac{e^{-xt}}{x}\\right]_0^{+\\infty} = \\frac{1}{x}$.\nDonc $F(x) = \\ln(x) + K$ sur $]0 ; +\\infty[$. Comme $F(1) = \\int_0^{+\\infty} 0\\, dt = 0$, on a $K = 0$ et $F(x) = \\ln(x)$ (intégrale de Frullani).\nEnfin, $F(6) - F(2) = \\ln(6) - \\ln(2) = \\ln(3)$, donc $q = 3$."
    },
    {
      "id": "L2-PAR-5",
      "tier": 3,
      "type": "exact",
      "title": "Une intégrale obtenue en dérivant par rapport au paramètre",
      "skill": "Justifier une dérivation sous le signe intégrale par domination locale et l'exploiter",
      "statement": "Pour $x > -1$, on pose $F(x) = \\int_0^1 t^x\\, dt = \\frac{1}{x + 1}$. En justifiant la dérivation sous le signe intégrale, calculer $\\int_0^1 t^2 \\ln t\\, dt$.",
      "answer": "-1/9",
      "hint1": "La dérivée de $x \\mapsto t^x = e^{x \\ln t}$ est $t^x \\ln t$. Domine-la sur tout intervalle $[a ; +\\infty[$ avec $a > -1$, en remarquant que $t^x \\le t^a$ pour $t \\in ]0 ; 1]$ et $x \\ge a$.",
      "hint2": "Sur $[a ; +\\infty[$, $|t^x \\ln t| \\le t^a |\\ln t|$, qui est intégrable sur $]0 ; 1]$ car $a > -1$. On obtient $F'(x) = \\int_0^1 t^x \\ln t\\, dt$ : dérive aussi $\\frac{1}{x + 1}$ et choisis la bonne valeur de $x$.",
      "solution": "Pour $t \\in ]0 ; 1]$, $\\frac{\\partial}{\\partial x}(t^x) = t^x \\ln t$, continue en $(x, t)$. Fixons $a > -1$ : pour $x \\ge a$ et $t \\in ]0 ; 1]$, $t^x \\le t^a$, donc $|t^x \\ln t| \\le t^a |\\ln t|$. Cette fonction est intégrable sur $]0 ; 1]$ : avec $-1 < c < a$, $t^a |\\ln t| = t^c \\cdot t^{a - c} |\\ln t|$ et $t^{a - c}|\\ln t| \\to 0$ en $0$, donc $t^a |\\ln t| = O(t^c)$, intégrable. La domination valant sur tout $[a ; +\\infty[$, $F$ est de classe $\\mathcal{C}^1$ sur $]-1 ; +\\infty[$ et $F'(x) = \\int_0^1 t^x \\ln t\\, dt$.\nOr $F(x) = \\frac{1}{x + 1}$, donc $F'(x) = -\\frac{1}{(x + 1)^2}$. Pour $x = 2$ : $\\int_0^1 t^2 \\ln t\\, dt = -\\frac{1}{9}$.\nContrôle par intégration par parties : $\\left[\\frac{t^3}{3} \\ln t\\right]_0^1 - \\int_0^1 \\frac{t^2}{3}\\, dt = 0 - \\frac{1}{9}$."
    }
  ],
  "L2-MUL": [
    {
      "id": "L2-MUL-1",
      "tier": 1,
      "type": "exact",
      "title": "Théorème de Fubini sur un rectangle",
      "skill": "Calculer une intégrale double par produit d'intégrales",
      "statement": "Que vaut l'intégrale double $I = \\iint_{[0 ; 1] \\times [0 ; 2]} x y^2 dx dy$ ?",
      "answer": "4/3",
      "placeholder": "Une fraction",
      "hint1": "Par Fubini, $I = \\left( \\int_0^1 x dx \\right) \\times \\left( \\int_0^2 y^2 dy \\right)$.",
      "hint2": "Calcule séparément $\\int_0^1 x \\, dx$ et $\\int_0^2 y^2 \\, dy$ (primitives $\\frac{x^2}{2}$ et $\\frac{y^3}{3}$), puis fais le produit.",
      "solution": "Par séparation des variables : $I = \\left[ \\frac{x^2}{2} \\right]_0^1 \\times \\left[ \\frac{y^3}{3} \\right]_0^2 = \\frac{1}{2} \\times \\frac{8}{3} = \\frac{4}{3}$."
    },
    {
      "id": "L2-MUL-2",
      "tier": 2,
      "type": "mcq",
      "title": "Passage en coordonnées polaires",
      "skill": "Appliquer le changement de variables avec jacobien",
      "statement": "Quel est le jacobien $J$ de la transformation en coordonnées polaires $(x, y) = (r\\cos\\theta, r\\sin\\theta)$ ?",
      "options": [
        "$r$",
        "$r^2$",
        "$1$",
        "$r\\cos\\theta$"
      ],
      "correctIndex": 0,
      "answer": "$r$",
      "hint1": "$dx dy = |J| dr d\\theta$.",
      "hint2": "Calcule le déterminant de la matrice jacobienne $\\begin{pmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{pmatrix}$.",
      "solution": "La matrice jacobienne est $\\begin{pmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{pmatrix}$. Son déterminant vaut $r(\\cos^2\\theta + \\sin^2\\theta) = r$."
    },
    {
      "id": "L2-MUL-3",
      "tier": 3,
      "type": "exact",
      "title": "Intégrale de Gauss",
      "skill": "Calculer l'intégrale de Gauss par passage au plan",
      "statement": "Quelle est la valeur exacte de l'intégrale $I = \\int_{-\\infty}^{+\\infty} e^{-x^2} dx$ ?",
      "answer": "√π",
      "acceptedAnswers": [
        "sqrt(π)",
        "sqrt(pi)",
        "racine(π)"
      ],
      "placeholder": "Ex. : 2√3, π/4",
      "hint1": "Calcule $I^2 = \\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)} dx dy$ en coordonnées polaires.",
      "hint2": "En polaires, $I^2 = \\int_0^{2\\pi} d\\theta \\int_0^{+\\infty} r e^{-r^2} dr$ ; une primitive de $r e^{-r^2}$ est $-\\frac{1}{2} e^{-r^2}$. N'oublie pas que $I > 0$.",
      "solution": "La fonction $(x, y) \\mapsto e^{-(x^2+y^2)}$ étant positive, le théorème de Fubini-Tonelli donne $I^2 = \\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)} dx dy$, et le passage en polaires sur tout le plan se justifie par l'encadrement entre disques et carrés vu dans le cours. Ainsi $I^2 = \\int_0^{2\\pi} d\\theta \\int_0^{+\\infty} r e^{-r^2} dr = 2\\pi \\left[ -\\frac{e^{-r^2}}{2} \\right]_0^{+\\infty} = 2\\pi \\left(0 - \\left(-\\frac{1}{2}\\right)\\right) = \\pi$. Comme $I > 0$, on conclut que $I = \\sqrt{\\pi}$."
    },
    {
      "id": "L2-MUL-4",
      "tier": 4,
      "type": "mcq",
      "title": "Élément de volume en coordonnées sphériques",
      "skill": "Connaître et retrouver l'élément de volume sphérique",
      "statement": "En coordonnées sphériques $x = r\\sin\\varphi\\cos\\theta$, $y = r\\sin\\varphi\\sin\\theta$, $z = r\\cos\\varphi$, où $\\varphi \\in [0 ; \\pi]$ est l'angle avec l'axe $Oz$, quel est l'élément de volume $dV$ ?",
      "options": [
        "$r^2 \\sin\\varphi \\, dr d\\theta d\\varphi$",
        "$r \\sin\\varphi \\, dr d\\theta d\\varphi$",
        "$r^2 \\, dr d\\theta d\\varphi$",
        "$r^3 \\cos\\varphi \\, dr d\\theta d\\varphi$"
      ],
      "correctIndex": 0,
      "answer": "$r^2 \\sin\\varphi \\, dr d\\theta d\\varphi$",
      "hint1": "Calcule la valeur absolue du jacobien de $(r, \\theta, \\varphi) \\mapsto (r\\sin\\varphi\\cos\\theta, r\\sin\\varphi\\sin\\theta, r\\cos\\varphi)$, ou raisonne sur le petit pavé de côtés $dr$, $r\\,d\\varphi$ et $r\\sin\\varphi\\,d\\theta$.",
      "hint2": "Vérification : en intégrant $dV$ sur la boule de rayon $R$, tu dois retrouver $\\frac{4}{3}\\pi R^3$.",
      "solution": "Pour la transformation sphérique $(x=r\\sin\\varphi\\cos\\theta, y=r\\sin\\varphi\\sin\\theta, z=r\\cos\\varphi)$, on trouve $|\\det J| = r^2 \\sin\\varphi$ ($\\sin\\varphi \\ge 0$ car $\\varphi \\in [0 ; \\pi]$), d'où $dV = r^2 \\sin\\varphi \\, dr d\\theta d\\varphi$."
    },
    {
      "id": "L2-MUL-5",
      "tier": 3,
      "type": "exact",
      "title": "Intégrale double sur un disque en polaires",
      "skill": "Calculer une intégrale double par passage en coordonnées polaires",
      "statement": "Soit $D$ le disque $\\{(x, y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 \\le 4\\}$. Calculer la valeur exacte de $\\iint_D (x^2 + y^2)\\, dx\\, dy$.",
      "answer": "8π",
      "hint1": "Passe en coordonnées polaires $x = r\\cos\\theta$, $y = r\\sin\\theta$ : le disque devient $r \\in [0 ; 2]$, $\\theta \\in [0 ; 2\\pi]$, et $dx\\, dy = r\\, dr\\, d\\theta$.",
      "hint2": "L'intégrale devient $\\int_0^{2\\pi} \\int_0^2 r^2 \\cdot r\\, dr\\, d\\theta$ : calcule d'abord $\\int_0^2 r^3\\, dr$.",
      "solution": "En polaires, $x^2 + y^2 = r^2$ et $dx\\, dy = r\\, dr\\, d\\theta$, donc\n$\\iint_D (x^2 + y^2)\\, dx\\, dy = \\int_0^{2\\pi} \\int_0^2 r^3\\, dr\\, d\\theta = 2\\pi \\left[\\frac{r^4}{4}\\right]_0^2 = 2\\pi \\times 4 = 8\\pi$."
    },
    {
      "id": "L2-MUL-6",
      "tier": 4,
      "type": "exact",
      "title": "Intégrale triple sur la boule unité en sphériques",
      "skill": "Calculer une intégrale triple en coordonnées sphériques",
      "statement": "Soit $B$ la boule unité fermée de $\\mathbb{R}^3$. Calculer la valeur exacte de $\\iiint_B z^2\\, dx\\, dy\\, dz$.",
      "answer": "4π/15",
      "hint1": "Passe en coordonnées sphériques avec $\\varphi \\in [0 ; \\pi]$ l'angle avec l'axe $Oz$ : $z = r\\cos\\varphi$ et $dx\\, dy\\, dz = r^2 \\sin\\varphi\\, dr\\, d\\theta\\, d\\varphi$, avec $r \\in [0 ; 1]$ et $\\theta \\in [0 ; 2\\pi]$.",
      "hint2": "L'intégrale se sépare en $\\left(\\int_0^1 r^4\\, dr\\right)\\left(\\int_0^{2\\pi} d\\theta\\right)\\left(\\int_0^\\pi \\cos^2\\varphi \\sin\\varphi\\, d\\varphi\\right)$. Pour le dernier facteur, pose $w = \\cos\\varphi$.",
      "solution": "En sphériques, $z^2 = r^2\\cos^2\\varphi$ et $dx\\, dy\\, dz = r^2\\sin\\varphi\\, dr\\, d\\theta\\, d\\varphi$. Par Fubini, l'intégrande étant un produit de fonctions de chaque variable :\n$\\iiint_B z^2 = \\int_0^1 r^4\\, dr \\times \\int_0^{2\\pi} d\\theta \\times \\int_0^\\pi \\cos^2\\varphi \\sin\\varphi\\, d\\varphi = \\frac{1}{5} \\times 2\\pi \\times \\left[-\\frac{\\cos^3\\varphi}{3}\\right]_0^\\pi = \\frac{1}{5} \\times 2\\pi \\times \\frac{2}{3} = \\frac{4\\pi}{15}$.\nContrôle : par symétrie, les intégrales de $x^2$, $y^2$ et $z^2$ sont égales, et leur somme $\\iiint_B r^2 = 4\\pi \\int_0^1 r^4\\, dr = \\frac{4\\pi}{5}$ vaut bien $3 \\times \\frac{4\\pi}{15}$."
    }
  ],
  "L2-CRB": [
    {
      "id": "L2-CRB-1",
      "tier": 1,
      "type": "mcq",
      "title": "Vecteur vitesse et point régulier",
      "skill": "Caractériser la régularité d'un point sur un arc paramétré",
      "statement": "Soit une courbe paramétrée $\\vec{r}(t) = (x(t), y(t))$ de classe $\\mathcal{C}^1$. À quelle condition le point $M(t_0)$ est-il dit régulier ?",
      "options": [
        "$\\vec{r}'(t_0) \\neq \\vec{0}$",
        "$\\vec{r}''(t_0) = \\vec{0}$",
        "$\\vec{r}(t_0) = \\vec{0}$",
        "$\\|\\vec{r}'(t_0)\\| = 1$"
      ],
      "correctIndex": 0,
      "answer": "$\\vec{r}'(t_0) \\neq \\vec{0}$",
      "hint1": "Quel vecteur dirige la tangente à la courbe en $M(t_0)$ ? Que faut-il pour qu'il donne une direction ?",
      "hint2": "Un vecteur dirige une droite si et seulement s'il n'est pas nul.",
      "solution": "Un point $M(t_0)$ d'un arc paramétré est régulier si le vecteur vitesse $\\vec{r}'(t_0) = (x'(t_0), y'(t_0)) \\neq \\vec{0}$. La tangente à la courbe en ce point est alors dirigée par $\\vec{r}'(t_0)$."
    },
    {
      "id": "L2-CRB-2",
      "tier": 2,
      "type": "mcq",
      "title": "Repère de Frenet et première formule de dérivation",
      "skill": "Connaître les formules de Frenet dans le plan",
      "statement": "Pour une courbe plane orientée paramétrée par son abscisse curviligne $s$, munie du repère mobile orthonormé direct $(\\vec{T}(s), \\vec{N}(s))$, quelle est l'expression de $\\frac{d\\vec{T}}{ds}$ en fonction de la courbure $\\kappa(s)$ ?",
      "options": [
        "$\\frac{d\\vec{T}}{ds} = \\kappa(s) \\vec{N}(s)$",
        "$\\frac{d\\vec{T}}{ds} = -\\kappa(s) \\vec{N}(s)$",
        "$\\frac{d\\vec{T}}{ds} = \\kappa(s) \\vec{T}(s)$",
        "$\\frac{d\\vec{T}}{ds} = \\vec{0}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{d\\vec{T}}{ds} = \\kappa(s) \\vec{N}(s)$",
      "hint1": "Comme $\\|\\vec{T}\\| = 1$, sa dérivée est orthogonale à $\\vec{T}$, donc colinéaire à $\\vec{N}$.",
      "hint2": "La première formule de Frenet relie la variation de la tangente au vecteur normal unitaire.",
      "solution": "$\\langle \\vec{T}, \\vec{T} \\rangle = 1$. En dérivant, $2\\left\\langle \\frac{d\\vec{T}}{ds}, \\vec{T} \\right\\rangle = 0$ : la dérivée de $\\vec{T}$ est orthogonale à $\\vec{T}$, donc colinéaire à $\\vec{N}$. La courbure algébrique $\\kappa(s)$ est le coefficient : $\\frac{d\\vec{T}}{ds} = \\kappa(s) \\vec{N}(s)$.\nLe signe moins apparaît dans la seconde formule de Frenet : $\\frac{d\\vec{N}}{ds} = -\\kappa(s) \\vec{T}(s)$.\nLa dérivée de $\\vec{T}$ n'est nulle partout que pour une droite."
    },
    {
      "id": "L2-CRB-3",
      "tier": 3,
      "type": "exact",
      "title": "Calcul de la courbure d'un cercle",
      "skill": "Appliquer la formule de la courbure $\\kappa = \\frac{x'y'' - x''y'}{(x'^2 + y'^2)^{3/2}}$",
      "statement": "Un cercle de rayon $R > 0$ est paramétré par $x(t) = R\\cos t$ et $y(t) = R\\sin t$. Exprimer sa courbure $\\kappa(t)$ en fonction de $R$.",
      "answer": "1/R",
      "placeholder": "Une expression en R",
      "hint1": "Calcule $x'$, $y'$, puis $x''$, $y''$.",
      "hint2": "Calcule séparément $x'y'' - x''y'$ et la norme $\\|\\vec{r}\\,'(t)\\| = \\sqrt{x'^2 + y'^2}$, puis applique $\\kappa = \\frac{x'y'' - x''y'}{(x'^2 + y'^2)^{3/2}}$.",
      "solution": "$x'(t) = -R\\sin t$ et $y'(t) = R\\cos t$, donc $x'^2 + y'^2 = R^2$ et $(x'^2 + y'^2)^{3/2} = R^3$.\n$x''(t) = -R\\cos t$ et $y''(t) = -R\\sin t$, donc $x'y'' - x''y' = R^2\\sin^2 t + R^2\\cos^2 t = R^2$.\nPar conséquent, $\\kappa = \\frac{R^2}{R^3} = \\frac{1}{R}$. Le rayon de courbure est $\\frac{1}{|\\kappa|} = R$ : plus le cercle est petit, plus sa courbure est grande."
    },
    {
      "id": "L2-CRB-4",
      "tier": 4,
      "type": "mcq",
      "title": "Classification locale d'un point stationnaire",
      "skill": "Déterminer la nature d'un point singulier via les ordres des premières dérivées non nulles et indépendantes",
      "statement": "Soit la courbe paramétrée par $x(t) = t^2$ et $y(t) = t^3$. En $t=0$, le point est singulier car $\\vec{r}'(0) = (0,0)$. Quelle est sa nature géométrique ?",
      "options": [
        "Point de rebroussement de première espèce",
        "Point ordinaire",
        "Point d'inflexion",
        "Point de rebroussement de deuxième espèce"
      ],
      "correctIndex": 0,
      "answer": "Point de rebroussement de première espèce",
      "hint1": "Calcule les dérivées successives $\\vec{r}''(0)$ et $\\vec{r}'''(0)$.",
      "hint2": "Trouve les ordres $p$ (premier vecteur non nul) et $q$ (premier vecteur indépendant de $\\vec{r}^{(p)}$).",
      "solution": "On a $\\vec{r}'(t) = (2t, 3t^2) \\implies \\vec{r}'(0) = (0,0)$. Ensuite, $\\vec{r}''(t) = (2, 6t) \\implies \\vec{r}''(0) = (2, 0) \\neq \\vec{0}$, donc $p = 2$ (ordre pair). Enfin, $\\vec{r}^{(3)}(t) = (0, 6) \\implies \\vec{r}^{(3)}(0) = (0, 6)$, qui est linéairement indépendant de $\\vec{r}''(0)$, donc $q = 3$ (ordre impair). Le couple $(p=2 \\text{ pair}, q=3 \\text{ impair})$ définit un point de rebroussement de première espèce."
    },
    {
      "id": "L2-CRB-5",
      "tier": 3,
      "type": "exact",
      "title": "Longueur d'un arc avec un point stationnaire",
      "skill": "Calculer la longueur d'un arc paramétré",
      "statement": "Calculer la longueur de l'arc $\\gamma(t) = \\left(t^2, \\frac{2}{3}t^3\\right)$ pour $t \\in [0 ; \\sqrt{3}]$.",
      "answer": "14/3",
      "hint1": "La longueur vaut $L = \\int_0^{\\sqrt{3}} \\|\\gamma'(t)\\|\\, dt$ : calcule $\\gamma'(t)$ puis sa norme, en factorisant sous la racine.",
      "hint2": "$\\gamma'(t) = (2t, 2t^2)$, donc $\\|\\gamma'(t)\\| = 2t\\sqrt{1 + t^2}$ pour $t \\ge 0$. Reconnais la dérivée de $u = 1 + t^2$ pour trouver une primitive.",
      "solution": "$\\gamma'(t) = (2t, 2t^2)$, donc $\\|\\gamma'(t)\\| = \\sqrt{4t^2 + 4t^4} = 2|t|\\sqrt{1 + t^2} = 2t\\sqrt{1 + t^2}$ sur $[0 ; \\sqrt{3}]$.\n$L = \\int_0^{\\sqrt{3}} 2t\\sqrt{1 + t^2}\\, dt = \\left[\\frac{2}{3}(1 + t^2)^{3/2}\\right]_0^{\\sqrt{3}} = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$.\nLe point $t = 0$ est stationnaire ($\\gamma'(0) = \\vec{0}$) : cela n'empêche pas le calcul, l'intégrande étant continue sur le segment."
    }
  ],
  "L2-PRB": [
    {
      "id": "L2-PRB-1",
      "tier": 1,
      "type": "mcq",
      "title": "Espérance d'une loi géométrique",
      "skill": "Connaître les moments d'une loi discrète usuelle",
      "statement": "Soit $X \\sim \\mathcal{G}(p)$ une variable aléatoire suivant la loi géométrique de paramètre $p \\in ]0 ; 1]$, c'est-à-dire le **rang** du premier succès dans une suite d'épreuves indépendantes de même probabilité de succès $p$ (valeurs dans $\\mathbb{N}^*$). Quelle est son espérance $E(X)$ ?",
      "options": [
        "$\\frac{1}{p}$",
        "$\\frac{1-p}{p}$",
        "$p$",
        "$\\frac{1}{p^2}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{1}{p}$",
      "hint1": "Pour $k \\ge 1$, $X = k$ signifie $k - 1$ échecs puis un succès : $P(X = k) = p(1-p)^{k-1}$.",
      "hint2": "$E(X) = \\sum_{k \\ge 1} k p (1-p)^{k-1}$ : utilise $\\sum_{k \\ge 1} k q^{k-1} = \\frac{1}{(1-q)^2}$ pour $|q| < 1$.",
      "solution": "Avec $q = 1 - p$ : $E(X) = p\\sum_{k \\ge 1} k q^{k-1} = \\frac{p}{(1-q)^2} = \\frac{p}{p^2} = \\frac{1}{p}$.\nLa valeur $\\frac{1-p}{p} = \\frac{1}{p} - 1$ est l'espérance de $X - 1$, le nombre d'échecs avant le premier succès."
    },
    {
      "id": "L2-PRB-2",
      "tier": 2,
      "type": "exact",
      "title": "Formule des probabilités totales",
      "skill": "Décomposer une probabilité sur un système complet d'événements",
      "statement": "Soit $(A_1, A_2)$ une partition de l'univers avec $P(A_1) = 0{,}4$, $P(A_2) = 0{,}6$. Si $P(B \\mid A_1) = 0{,}5$ et $P(B \\mid A_2) = 0{,}1$, que vaut $P(B)$ ?",
      "answer": "0,26",
      "placeholder": "Un nombre décimal",
      "hint1": "$P(B) = P(B \\mid A_1)P(A_1) + P(B \\mid A_2)P(A_2)$.",
      "hint2": "Calcule $0{,}5 \\times 0{,}4$ et $0{,}1 \\times 0{,}6$, puis additionne.",
      "solution": "Par la formule des probabilités totales : $P(B) = 0{,}5 \\times 0{,}4 + 0{,}1 \\times 0{,}6 = 0{,}20 + 0{,}06 = 0{,}26$."
    },
    {
      "id": "L2-PRB-3",
      "tier": 3,
      "type": "mcq",
      "title": "Approximation de Poisson",
      "skill": "Convergence de la loi binomiale vers la loi de Poisson",
      "statement": "Quand $n \\to +\\infty$ avec $np = \\lambda$ constant, la loi binomiale $\\mathcal{B}(n, p)$ converge en loi vers :",
      "options": [
        "La loi de Poisson $\\mathcal{P}(\\lambda)$",
        "La loi normale $\\mathcal{N}(0, 1)$",
        "La loi exponentielle $\\mathcal{E}(\\lambda)$",
        "La loi géométrique $\\mathcal{G}(\\lambda)$"
      ],
      "correctIndex": 0,
      "answer": "La loi de Poisson $\\mathcal{P}(\\lambda)$",
      "hint1": "Ici $p = \\frac{\\lambda}{n} \\to 0$ : on compte des succès rares parmi un très grand nombre d'épreuves indépendantes.",
      "hint2": "$\\binom{n}{k} p^k (1-p)^{n-k} \\to e^{-\\lambda} \\frac{\\lambda^k}{k!}$.",
      "solution": "Avec $p = \\frac{\\lambda}{n}$, pour $k$ fixé :\n$P(X_n = k) = \\binom{n}{k}\\left(\\frac{\\lambda}{n}\\right)^k\\left(1 - \\frac{\\lambda}{n}\\right)^{n-k} = \\frac{\\lambda^k}{k!} \\times \\frac{n(n-1)\\cdots(n-k+1)}{n^k} \\times \\left(1 - \\frac{\\lambda}{n}\\right)^{n} \\times \\left(1 - \\frac{\\lambda}{n}\\right)^{-k}$.\nQuand $n \\to +\\infty$, le deuxième facteur tend vers $1$ ($k$ facteurs qui tendent vers $1$), le troisième vers $e^{-\\lambda}$ et le dernier vers $1$. Donc $P(X_n = k) \\to e^{-\\lambda}\\frac{\\lambda^k}{k!}$ : c'est la loi de Poisson $\\mathcal{P}(\\lambda)$, dite « loi des événements rares »."
    },
    {
      "id": "L2-PRB-4",
      "tier": 4,
      "type": "exact",
      "title": "Formule de Bayes",
      "skill": "Calculer une probabilité a posteriori",
      "statement": "Un test médical a une sensibilité de $99\\,\\%$ (il est positif chez $99\\,\\%$ des malades) et une spécificité de $99\\,\\%$ (il est négatif chez $99\\,\\%$ des non-malades). Une maladie touche une personne sur $1\\,000$ ($p = 0{,}001$). Un patient est testé positif. Quelle est la probabilité, en pourcentage arrondi à l'unité, qu'il soit réellement malade ? Écrire seulement le nombre.",
      "answer": "9",
      "acceptedAnswers": [
        "9%",
        "9 %"
      ],
      "placeholder": "Un entier (en %)",
      "hint1": "Applique la formule de Bayes : $P(M \\mid +) = \\frac{P(+ \\mid M)P(M)}{P(+)}$.",
      "hint2": "Numérateur : $0{,}99 \\times 0{,}001 = 0{,}00099$. Dénominateur : $P(+) = 0{,}00099 + 0{,}01 \\times 0{,}999$ (faux positifs). Fais le quotient.",
      "solution": "Par la formule de Bayes : $P(M \\mid +) = \\frac{0{,}99 \\times 0{,}001}{0{,}99 \\times 0{,}001 + 0{,}01 \\times 0{,}999} = \\frac{0{,}00099}{0{,}00099 + 0{,}00999} = \\frac{0{,}00099}{0{,}01098} \\approx 0{,}0902$, soit environ $9\\,\\%$.\nCe résultat surprend, mais la maladie est rare. Sur $100\\,000$ personnes, il y a en moyenne $99$ vrais positifs parmi les $100$ malades, et $999$ faux positifs parmi les $99\\,900$ autres : la plupart des tests positifs sont des erreurs."
    },
    {
      "id": "L2-PRB-5",
      "tier": 3,
      "type": "exact",
      "title": "Approximation de Poisson en pratique",
      "skill": "Appliquer l'approximation d'une loi binomiale par une loi de Poisson",
      "statement": "Une machine produit $1000$ pièces ; chacune est défectueuse avec probabilité $0{,}002$, indépendamment des autres. Soit $X$ le nombre de pièces défectueuses. L'approximation de Poisson donne $P(X \\le 1) \\approx c\\,e^{-2}$. Que vaut $c$ ?",
      "answer": "3",
      "placeholder": "Un nombre",
      "hint1": "$X$ suit la loi $\\mathcal{B}(1000 ; 0{,}002)$ : $n$ est grand et $p$ petit, on l'approche par la loi de Poisson de paramètre $\\lambda = np$.",
      "hint2": "Ici $np = 2$. Écris $P(X \\le 1) = P(X = 0) + P(X = 1)$, avec $P(X = k) \\approx e^{-\\lambda} \\frac{\\lambda^k}{k!}$, puis mets $e^{-2}$ en facteur.",
      "solution": "$X \\sim \\mathcal{B}(1000 ; 0{,}002)$, et $\\lambda = np = 2$. Avec la loi $\\mathcal{P}(2)$ :\n$P(X \\le 1) \\approx e^{-2} + 2e^{-2} = 3e^{-2} \\approx 0{,}406$, donc $c = 3$.\nLa valeur exacte $0{,}998^{1000} + 1000 \\times 0{,}002 \\times 0{,}998^{999} \\approx 0{,}406$ confirme la qualité de l'approximation."
    }
  ],
  "L2-CAL": [
    {
      "id": "L2-CAL-1",
      "tier": 1,
      "type": "exact",
      "title": "Calcul de gradient et dérivées partielles",
      "skill": "Calculer les dérivées partielles premières d'une fonction de deux variables",
      "statement": "Pour $f(x, y) = x^2 y + 3xy^2$, calculer le gradient $\\nabla f(1, 2)$. Écrire le couple de ses coordonnées.",
      "answer": "(16;13)",
      "placeholder": "Ex. : (5;-2)",
      "hint1": "Pour $\\frac{\\partial f}{\\partial x}$, traite $y$ comme une constante. Pour $\\frac{\\partial f}{\\partial y}$, traite $x$ comme une constante.",
      "hint2": "$\\frac{\\partial f}{\\partial x} = 2xy + 3y^2$ et $\\frac{\\partial f}{\\partial y} = x^2 + 6xy$. Remplace $x$ par $1$ et $y$ par $2$.",
      "solution": "$\\frac{\\partial f}{\\partial x}(1, 2) = 2(1)(2) + 3(2^2) = 4 + 12 = 16$. $\\frac{\\partial f}{\\partial y}(1, 2) = 1^2 + 6(1)(2) = 13$. Donc $\\nabla f(1, 2) = (16, 13)$."
    },
    {
      "id": "L2-CAL-2",
      "tier": 2,
      "type": "exact",
      "title": "Règle de la chaîne pour une fonction composée",
      "skill": "Dériver une fonction composée multivariable le long d'un arc",
      "statement": "Soit $f(x, y) = x^2 + y^2$ et $\\gamma(t) = (\\cos t, \\sin t)$. La dérivée $\\frac{d}{dt}[f(\\gamma(t))]$ est constante. Que vaut-elle ?",
      "answer": "0",
      "placeholder": "Un nombre",
      "hint1": "Règle de la chaîne : $\\frac{d}{dt}[f(\\gamma(t))] = \\langle \\nabla f(\\gamma(t)), \\gamma'(t) \\rangle$. Commence par $\\nabla f(x, y)$ et $\\gamma'(t)$.",
      "hint2": "$\\nabla f(x, y) = (2x, 2y)$ et $\\gamma'(t) = (-\\sin t, \\cos t)$. Remplace $(x, y)$ par $\\gamma(t)$, puis calcule le produit scalaire.",
      "solution": "$\\nabla f(\\gamma(t)) = (2\\cos t, 2\\sin t)$ et $\\gamma'(t) = (-\\sin t, \\cos t)$, donc $\\frac{d}{dt}[f(\\gamma(t))] = -2\\cos t \\sin t + 2\\sin t \\cos t = 0$.\nContrôle : $f(\\gamma(t)) = \\cos^2 t + \\sin^2 t = 1$ est constante. La courbe $\\gamma$ décrit une ligne de niveau de $f$ : le gradient est orthogonal à sa tangente."
    },
    {
      "id": "L2-CAL-3",
      "tier": 3,
      "type": "mcq",
      "title": "Matrice hessienne et nature d'un point critique",
      "skill": "Classifier un point critique à l'aide des valeurs propres de la hessienne",
      "statement": "Pour $f(x, y) = x^2 - y^2$, le point $(0, 0)$ est un point critique. Quelle est sa nature géométrique ?",
      "options": [
        "Point col (point selle)",
        "Minimum local strict",
        "Maximum local strict",
        "Extremum global"
      ],
      "correctIndex": 0,
      "answer": "Point col (point selle)",
      "hint1": "Calcule les dérivées partielles secondes de $f$ et écris la matrice hessienne en $(0, 0)$.",
      "hint2": "La hessienne est diagonale : ses valeurs propres se lisent sur la diagonale. Regarde leurs signes.",
      "solution": "La hessienne en $(0,0)$ est $\\begin{pmatrix} 2 & 0 \\\\ 0 & -2 \\end{pmatrix}$, de valeurs propres $2$ et $-2$. Comme elles sont de signes strictement opposés, $(0,0)$ est un point col (point selle).\nOn le voit aussi directement : $f(x, 0) = x^2 > 0$ et $f(0, y) = -y^2 < 0$ pour $x, y \\neq 0$, alors que $f(0, 0) = 0$."
    },
    {
      "id": "L2-CAL-4",
      "tier": 4,
      "type": "mcq",
      "title": "Théorème de Schwarz et symétrie hessienne",
      "skill": "Appliquer le théorème de Schwarz aux dérivées partielles croisées",
      "statement": "Que garantit le théorème de Schwarz pour une fonction $f : U \\subset \\mathbb{R}^2 \\to \\mathbb{R}$ de classe $\\mathcal{C}^2$ ?",
      "options": [
        "$\\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}$",
        "$\\Delta f = 0$",
        "$\\frac{\\partial f}{\\partial x} = \\frac{\\partial f}{\\partial y}$",
        "La matrice hessienne est toujours de trace nulle"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}$",
      "hint1": "Compare ce que l'on obtient en dérivant d'abord par rapport à $x$, puis à $y$, et dans l'autre ordre. Teste sur $f(x, y) = x^2y^3$.",
      "hint2": "Quelle propriété de la matrice hessienne utilise-t-on pour la diagonaliser dans une base orthonormée ?",
      "solution": "Le théorème de Schwarz affirme que, pour toute fonction de classe $\\mathcal{C}^2$, l'ordre des dérivations ne compte pas : $\\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}$.\nExemple : pour $f(x, y) = x^2y^3$, les deux ordres donnent $6xy^2$.\nConséquence : la matrice hessienne est symétrique. En revanche, sa trace $\\Delta f$ n'a aucune raison d'être nulle : pour $f(x, y) = x^2$, elle vaut $2$. L'hypothèse $\\mathcal{C}^2$ est utile : l'exercice « Dérivées croisées différentes » montre un cas où les deux dérivées croisées diffèrent en un point."
    },
    {
      "id": "L2-CAL-5",
      "tier": 4,
      "type": "exact",
      "title": "Dérivées croisées différentes : un contre-exemple à Schwarz",
      "skill": "Calculer des dérivées partielles secondes en un point par taux d'accroissement",
      "statement": "Soit $f(x, y) = \\frac{x^3 y - 3 x y^3}{x^2 + y^2}$ pour $(x, y) \\neq (0, 0)$ et $f(0, 0) = 0$. Calculer $\\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial x}\\right)(0, 0)$.",
      "answer": "-3",
      "hint1": "En un point où la formule ne s'applique pas, on revient aux taux d'accroissement. Calcule d'abord $\\frac{\\partial f}{\\partial x}(0, y)$ pour tout $y$, comme limite de $\\frac{f(h, y) - f(0, y)}{h}$ quand $h \\to 0$.",
      "hint2": "Pour $y \\neq 0$, $f(0, y) = 0$ et $\\frac{f(h, y)}{h} = \\frac{h^2 y - 3y^3}{h^2 + y^2}$. Fais tendre $h$ vers $0$, puis dérive la fonction de $y$ obtenue en $y = 0$.",
      "solution": "Pour $y \\neq 0$ : $\\frac{f(h, y) - f(0, y)}{h} = \\frac{h^2 y - 3y^3}{h^2 + y^2} \\xrightarrow[h \\to 0]{} \\frac{-3y^3}{y^2} = -3y$. Pour $y = 0$ : $f(h, 0) = 0$, donc $\\frac{\\partial f}{\\partial x}(0, 0) = 0$. Ainsi $\\frac{\\partial f}{\\partial x}(0, y) = -3y$ pour tout $y$, et $\\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial x}\\right)(0, 0) = -3$.\nDe même, $\\frac{f(x, k)}{k} = \\frac{x^3 - 3xk^2}{x^2 + k^2} \\to x$, donc $\\frac{\\partial f}{\\partial y}(x, 0) = x$ et $\\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial y}\\right)(0, 0) = 1$.\nLes dérivées croisées en $(0, 0)$ diffèrent ($-3 \\neq 1$) : d'après le théorème de Schwarz, $f$ n'est pas de classe $\\mathcal{C}^2$ au voisinage de $(0, 0)$."
    }
  ]
};

window.MATHS_WORKSHEETS_L2 = {
  "L2-RED1": [
    {
      "id": "L2-RED1-fiche_td",
      "title": "Feuille de TD L2 : Réduction des endomorphismes et Diagonalisation",
      "filename": "TD_L2_Diagonalisation.md",
      "statement": `## Travaux Dirigés L2 : Réduction des Endomorphismes

### Exercice 1 : Diagonalisation complète (10 points)
Soit la matrice $A \\in \\mathcal{M}_3(\\mathbb{R})$ définie par :
$$A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$$
1. Calculer le polynôme caractéristique $\\chi_A(X) = \\det(X I_3 - A)$ et factoriser ce polynôme.
2. En déduire les valeurs propres de $A$ et leur multiplicité algébrique.
3. Déterminer une base de chaque sous-espace propre.
4. Conclure sur la diagonalisabilité de $A$ et expliciter la matrice de passage $P$ et la matrice diagonale $D$.
5. En déduire une expression de $A^n$ pour tout entier $n \\ge 1$.`,
      "solution": `### Correction Exercice 1
1. $X I_3 - A = \\begin{pmatrix} X-2 & -1 & -1 \\\\ -1 & X-2 & -1 \\\\ -1 & -1 & X-2 \\end{pmatrix}$.
En additionnant toutes les colonnes sur $C_1$ : $C_1 \\leftarrow C_1 + C_2 + C_3$ :
$\\chi_A(X) = (X - 4) \\begin{vmatrix} 1 & -1 & -1 \\\\ 1 & X-2 & -1 \\\\ 1 & -1 & X-2 \\end{vmatrix}$.
Opérations $L_2 \\leftarrow L_2 - L_1$ et $L_3 \\leftarrow L_3 - L_1$ :
$\\chi_A(X) = (X - 4) \\begin{vmatrix} 1 & -1 & -1 \\\\ 0 & X-1 & 0 \\\\ 0 & 0 & X-1 \\end{vmatrix} = (X - 4)(X - 1)^2$ (déterminant d'une matrice triangulaire).
2. Valeurs propres : $\\lambda_1 = 4$ (multiplicité 1) et $\\lambda_2 = 1$ (multiplicité 2).
3. Pour $\\lambda = 1$ : $(A - I_3)X = 0 \\iff x + y + z = 0$ (équation d'un plan vectoriel de dimension 2). Base : $u_1(1; -1; 0)$ et $u_2(1; 0; -1)$. $\\dim(E_1) = 2 = m_1$.
Pour $\\lambda = 4$ : $A - 4I_3$ donne $x = y = z$, base $u_3(1; 1; 1)$. $\\dim(E_4) = 1$.
4. $\\dim(E_1) + \\dim(E_4) = 3 = \\dim(\\mathbb{R}^3)$, donc $A$ est diagonalisable avec :
$P = \\begin{pmatrix} 1 & 1 & 1 \\\\ -1 & 0 & 1 \\\\ 0 & -1 & 1 \\end{pmatrix}$ et $D = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 4 \\end{pmatrix}$.
5. $A^n = P D^n P^{-1}$ avec $D^n = \\text{diag}(1, 1, 4^n) = I_3 + (4^n - 1)\\,\\text{diag}(0, 0, 1)$.
Donc $A^n = I_3 + (4^n - 1)\\,\\Pi$, où $\\Pi = P\\,\\text{diag}(0, 0, 1)\\,P^{-1}$ ne dépend pas de $n$.
Pour $n = 1$ : $A = I_3 + 3\\,\\Pi$, donc $\\Pi = \\frac{1}{3}(A - I_3) = \\frac{1}{3} J$, où $J$ est la matrice dont tous les coefficients valent $1$. Il n'a pas été nécessaire de calculer $P^{-1}$.
Conclusion : $A^n = I_3 + \\frac{4^n - 1}{3}\\, J$. Les coefficients diagonaux de $A^n$ valent $\\frac{4^n + 2}{3}$ et les autres $\\frac{4^n - 1}{3}$.
Contrôle : pour $n = 1$, on trouve $2$ sur la diagonale et $1$ ailleurs.`
    }
  ],
  "L2-DET": [
    {
      "id": "L2-DET-fiche_td",
      "title": "Feuille de TD L2 : Déterminants, Comatrice et Systèmes Linéaires",
      "filename": "TD_L2_Determinants.md",
      "statement": `## Travaux Dirigés L2 : Déterminants et Systèmes Linéaires

### Exercice 1 : Calcul de déterminants par opérations élémentaires (10 points)
Soit la matrice $M_a \\in \\mathcal{M}_3(\\mathbb{R})$ dépendant d'un paramètre $a \\in \\mathbb{R}$ :
$$M_a = \\begin{pmatrix} 1 & a & a^2 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\end{pmatrix}$$
1. Reconnaître le déterminant de Vandermonde. Exprimer $\\det(M_a)$ sous forme entièrement factorisée en effectuant des opérations élémentaires sur les lignes et colonnes.
2. Pour quelles valeurs du paramètre $a$ la matrice $M_a$ est-elle inversible ?
3. Calculer la matrice des cofacteurs $\\text{Com}(M_0)$ pour $a = 0$.
4. En déduire la matrice inverse $M_0^{-1}$ à l'aide de la formule de la comatrice.

### Exercice 2 : Règle de Cramer et résolution de système (10 points)
Considérons le système linéaire suivant à inconnues réelles $(x, y, z)$ :
$$\\begin{cases} x + y + z = 1 \\\\ 2x + 3y + z = 2 \\\\ x - y + 2z = 3 \\end{cases}$$
1. Déterminer la matrice du système $A$ et calculer son déterminant $\\det(A)$.
2. Vérifier que le système est de Cramer.
3. Résoudre le système par les formules de Cramer en explicitant $\\det(A_x)$, $\\det(A_y)$ et $\\det(A_z)$.`,
      "solution": `### Correction Exercice 1
1. Opérations élémentaires sur les lignes : $L_2 \\leftarrow L_2 - L_1$ et $L_3 \\leftarrow L_3 - L_1$ :
$$\\det(M_a) = \\begin{vmatrix} 1 & a & a^2 \\\\ 0 & 2-a & 4-a^2 \\\\ 0 & 3-a & 9-a^2 \\end{vmatrix} = \\begin{vmatrix} 2-a & (2-a)(2+a) \\\\ 3-a & (3-a)(3+a) \\end{vmatrix}$$
En factorisant $(2-a)$ sur la première ligne et $(3-a)$ sur la deuxième :
$$\\det(M_a) = (2-a)(3-a) \\begin{vmatrix} 1 & 2+a \\\\ 1 & 3+a \\end{vmatrix} = (2-a)(3-a)((3+a) - (2+a)) = (2-a)(3-a) = (a-2)(a-3)$$
2. La matrice $M_a$ est inversible si et seulement si son déterminant est non nul, soit $a \\in \\mathbb{R} \\setminus \\{2, 3\\}$.
3. Pour $a=0$, $\\det(M_0) = 6$.
La matrice est $M_0 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 1 & 2 & 4 \\\\ 1 & 3 & 9 \\end{pmatrix}$.
Calcul des cofacteurs $C_{i,j} = (-1)^{i+j} \\Delta_{i,j}$, où $\\Delta_{i,j}$ est le déterminant obtenu en supprimant la ligne $i$ et la colonne $j$ de $M_0$ :
$C_{1,1} = +(18 - 12) = 6$, $C_{1,2} = -(9 - 4) = -5$, $C_{1,3} = +(3 - 2) = 1$.
$C_{2,1} = -(0) = 0$, $C_{2,2} = +(9) = 9$, $C_{2,3} = -(3) = -3$.
$C_{3,1} = +(0) = 0$, $C_{3,2} = -(4) = -4$, $C_{3,3} = +(2) = 2$.
D'où $\\text{Com}(M_0) = \\begin{pmatrix} 6 & -5 & 1 \\\\ 0 & 9 & -3 \\\\ 0 & -4 & 2 \\end{pmatrix}$.
4. D'après la formule de la comatrice :
$$M_0^{-1} = \\frac{1}{\\det(M_0)} {}^t\\text{Com}(M_0) = \\frac{1}{6} \\begin{pmatrix} 6 & 0 & 0 \\\\ -5 & 9 & -4 \\\\ 1 & -3 & 2 \\end{pmatrix}$$

### Correction Exercice 2
1. Matrice associée : $A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 1 \\\\ 1 & -1 & 2 \\end{pmatrix}$.
Développement suivant la première ligne :
$$\\det(A) = 1(6 - (-1)) - 1(4 - 1) + 1(-2 - 3) = 7 - 3 - 5 = -1$$
2. Comme $\\det(A) = -1 \\neq 0$, le système est de Cramer et admet une unique solution.
3. Formules de Cramer :
$$\\det(A_x) = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 1 \\\\ 3 & -1 & 2 \\end{vmatrix} = 1(6+1) - 1(4-3) + 1(-2-9) = 7 - 1 - 11 = -5 \\implies x = \\frac{-5}{-1} = 5$$
$$\\det(A_y) = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 2 & 1 \\\\ 1 & 3 & 2 \\end{vmatrix} = 1(4-3) - 1(4-1) + 1(6-2) = 1 - 3 + 4 = 2 \\implies y = \\frac{2}{-1} = -2$$
$$\\det(A_z) = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 2 \\\\ 1 & -1 & 3 \\end{vmatrix} = 1(9+2) - 1(6-2) + 1(-2-3) = 11 - 4 - 5 = 2 \\implies z = \\frac{2}{-1} = -2$$
La solution unique est $(x, y, z) = (5, -2, -2)$.`
    }
  ],
  "L2-SER": [
    {
      "id": "L2-SER-fiche_td",
      "title": "Feuille de TD L2 : Séries numériques réelles et complexes",
      "filename": "TD_L2_Series_Numeriques.md",
      "statement": `## Travaux Dirigés L2 : Séries Numériques

### Exercice 1 : Séries à termes positifs et critères de convergence (10 points)
Étudier la nature (convergence ou divergence) des séries numériques de terme général :
1. $u_n = \\frac{n^2 + 1}{2^n}$ pour $n \\ge 1$.
2. $v_n = \\left(\\frac{2n+1}{3n-1}\\right)^n$ pour $n \\ge 1$.
3. $w_n = \\frac{1}{n \\ln(n)}$ pour $n \\ge 2$.
4. $z_n = \\ln\\left(1 + \\frac{1}{n}\\right) - \\frac{1}{n}$ pour $n \\ge 1$.

### Exercice 2 : Séries alternées et pièges d'équivalents (10 points)
Soit la série de terme général $a_n = \\frac{(-1)^n}{\\sqrt{n} + (-1)^n}$ pour $n \\ge 2$.
1. Rappeler le critère spécial des séries alternées (CSSA).
2. Vérifier que $b_n = \\frac{(-1)^n}{\\sqrt{n}}$ satisfait le CSSA et préciser si $\\sum b_n$ est absolument convergente.
3. Établir le développement asymptotique : $a_n = \\frac{(-1)^n}{\\sqrt{n}} - \\frac{1}{n} + O\\left(\\frac{1}{n^{3/2}}\\right)$.
4. En déduire la nature de la série $\\sum a_n$. Quel enseignement fondamental en tire-t-on concernant les équivalents ?`,
      "solution": `### Correction Exercice 1
1. Pour $u_n = \\frac{n^2+1}{2^n} > 0$, règle de d'Alembert :
$$\\frac{u_{n+1}}{u_n} = \\frac{(n+1)^2+1}{n^2+1} \\frac{2^n}{2^{n+1}} \\xrightarrow[n\\to+\\infty]{} 1 \\times \\frac{1}{2} = \\frac{1}{2} < 1$$
La série $\\sum u_n$ converge.
2. Pour $v_n = \\left(\\frac{2n+1}{3n-1}\\right)^n > 0$, règle de Cauchy :
$$\\sqrt[n]{v_n} = \\frac{2n+1}{3n-1} \\xrightarrow[n\\to+\\infty]{} \\frac{2}{3} < 1$$
La série $\\sum v_n$ converge.
3. Pour $w_n = \\frac{1}{n\\ln n} > 0$, la fonction $f(t) = \\frac{1}{t\\ln t}$ est continue, décroissante et positive sur $[2 ; +\\infty[$.
Par comparaison série-intégrale :
$$\\int_2^X \\frac{dt}{t\\ln t} = [\\ln(\\ln t)]_2^X \\xrightarrow[X\\to+\\infty]{} +\\infty$$
L'intégrale divergeant, la série de Bertrand $\\sum w_n$ diverge.
4. Développement asymptotique en $0$ : $\\ln(1+u) = u - \\frac{u^2}{2} + o(u^2)$ avec $u = \\frac{1}{n}$ :
$$z_n = \\left(\\frac{1}{n} - \\frac{1}{2n^2} + o\\left(\\frac{1}{n^2}\\right)\\right) - \\frac{1}{n} = -\\frac{1}{2n^2} + o\\left(\\frac{1}{n^2}\\right)$$
Le terme général est de signe constant négatif pour $n$ grand et $-z_n \\sim \\frac{1}{2n^2}$. Par comparaison à une série de Riemann convergente ($\\alpha = 2 > 1$), $\\sum z_n$ converge absolument.

### Correction Exercice 2
1. Si $(c_n)$ est une suite positive décroissante tendant vers $0$, alors la série alternée $\\sum (-1)^n c_n$ converge et le reste vérifie $|R_n| \\le c_{n+1}$.
2. Avec $c_n = \\frac{1}{\\sqrt{n}}$, $(c_n)$ est strictement décroissante et tend vers $0$, donc $\\sum b_n$ converge d'après le CSSA. Cependant, $|b_n| = \\frac{1}{n^{1/2}}$ est une série de Riemann divergente ($\\alpha = 1/2 \\le 1$), donc $\\sum b_n$ est semi-convergente.
3. On factorise le dénominateur :
$$a_n = \\frac{(-1)^n}{\\sqrt{n}\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right)} = \\frac{(-1)^n}{\\sqrt{n}} \\left(1 - \\frac{(-1)^n}{\\sqrt{n}} + \\frac{1}{n} + O\\left(\\frac{1}{n^{3/2}}\\right)\\right) = \\frac{(-1)^n}{\\sqrt{n}} - \\frac{1}{n} + O\\left(\\frac{1}{n^{3/2}}\\right)$$
4. $\\sum \\frac{(-1)^n}{\\sqrt{n}}$ converge (CSSA) et $\\sum O\\left(\\frac{1}{n^{3/2}}\\right)$ converge absolument (Riemann $\\alpha = 3/2 > 1$). Mais $-\\sum \\frac{1}{n}$ diverge vers $-\\infty$ (série harmonique).
Donc la série $\\sum a_n$ diverge vers $-\\infty$.
Bien que $a_n \\sim \\frac{(-1)^n}{\\sqrt{n}}$, elles n'ont pas la même nature : on ne peut jamais sommer des équivalents si les termes ne sont pas de signe constant !`
    }
  ],
  "L2-EDO": [
    {
      "id": "L2-EDO-fiche_td",
      "title": "Feuille de TD L2 : Équations Différentielles Ordinaires et Systèmes Linéaires",
      "filename": "TD_L2_Equations_Differentielles.md",
      "statement": `## Travaux Dirigés L2 : Équations Différentielles Ordinaires

### Exercice 1 : Équation différentielle scalaire d'ordre 1 et raccordement (8 points)
On considère l'équation différentielle :
$$(E_1) \\quad x y' - 2 y = x^3 \\cos(x)$$
1. Résoudre $(E_1)$ sur $]0 ; +\\infty[$ puis sur $]-\\infty ; 0[$.
2. Existe-t-il des solutions de classe $\\mathcal{C}^1$ sur $\\mathbb{R}$ tout entier ? Si oui, les expliciter.

### Exercice 2 : Oscillateur harmonique et résonance (6 points)
Résoudre sur $\\mathbb{R}$ l'équation du second ordre :
$$(E_2) \\quad y'' + 4 y = \\cos(2x)$$
avec les conditions initiales $y(0) = 0$ et $y'(0) = 1$.

### Exercice 3 : Système différentiel linéaire et exponentielle de matrice (6 points)
On considère le système différentiel $\\vec{X}'(t) = A \\vec{X}(t)$ où $\\vec{X}(t) = \\begin{pmatrix} x(t) \\\\ y(t) \\end{pmatrix}$ et :
$$A = \\begin{pmatrix} 1 & 1 \\\\ 4 & -2 \\end{pmatrix}$$
1. Déterminer les valeurs propres et les sous-espaces propres de $A$.
2. Calculer l'exponentielle de matrice $\\exp(tA)$.
3. Donner la solution générale du système, puis la solution vérifiant $x(0) = 1$ et $y(0) = 0$.`,
      "solution": `### Correction Exercice 1
1. Sur un intervalle $I \\subset \\mathbb{R}^*$, l'équation normalisée s'écrit $y' - \\frac{2}{x}y = x^2\\cos x$.
L'équation homogène $y' - \\frac{2}{x}y = 0$ donne $y_h(x) = C x^2$.
Par la méthode de variation de la constante avec $y(x) = C(x) x^2$ :
$$x(C'(x)x^2 + 2x C(x)) - 2C(x)x^2 = x^3 \\cos x \\iff C'(x) x^3 = x^3 \\cos x \\iff C'(x) = \\cos x$$
D'où $C(x) = \\sin x + K$.
Sur $]0 ; +\\infty[$, $y_+(x) = (\\sin x + K_1)x^2$, et sur $]-\\infty ; 0[$, $y_-(x) = (\\sin x + K_2)x^2$.
2. En $x=0$, $y_+(0) = y_-(0) = 0$.
Taux d'accroissement en $0$ : $\\frac{y(x) - 0}{x} = x(\\sin x + K) \\xrightarrow[x\\to 0]{} 0$, donc $y'(0) = 0$.
Dérivée pour $x \\neq 0$ : $y'(x) = x^2 \\cos x + 2x(\\sin x + K) \\xrightarrow[x\\to 0]{} 0 = y'(0)$.
La dérivée est continue en 0 pour tout choix de $(K_1, K_2) \\in \\mathbb{R}^2$.
Les solutions $\\mathcal{C}^1$ sur $\\mathbb{R}$ sont de la forme $y(x) = (\\sin x + K_1)x^2$ si $x > 0$, $y(0) = 0$, et $y(x) = (\\sin x + K_2)x^2$ si $x < 0$.

### Correction Exercice 2
1. Équation homogène $y'' + 4y = 0$ : équation caractéristique $r^2 + 4 = 0 \\implies r = \\pm 2i$.
Solution homogène : $y_h(x) = c_1 \\cos(2x) + c_2 \\sin(2x)$.
2. Second membre résonant : $2i$ est racine de l'équation caractéristique. On cherche une solution particulière sous la forme $y_p(x) = x(A\\cos(2x) + B\\sin(2x))$.
En calculant $y_p'' + 4y_p = -4A\\sin(2x) + 4B\\cos(2x)$, on identifie avec $\\cos(2x)$ :
$$-4A = 0 \\implies A = 0 \\quad \\text{et} \\quad 4B = 1 \\implies B = \\frac{1}{4}$$
D'où $y_p(x) = \\frac{x}{4}\\sin(2x)$.
3. Solution générale : $y(x) = c_1\\cos(2x) + c_2\\sin(2x) + \\frac{x}{4}\\sin(2x)$.
Conditions initiales : $y(0) = c_1 = 0$.
$y'(x) = 2c_2\\cos(2x) + \\frac{1}{4}\\sin(2x) + \\frac{x}{2}\\cos(2x) \\implies y'(0) = 2c_2 = 1 \\implies c_2 = \\frac{1}{2}$.
Solution unique : $y(x) = \\left(\\frac{1}{2} + \\frac{x}{4}\\right)\\sin(2x)$.

### Correction Exercice 3
1. Polynôme caractéristique : $\\chi_A(X) = \\det(X I_2 - A) = (X-1)(X+2) - 4 = X^2 + X - 6 = (X-2)(X+3)$.
Valeurs propres distinctes : $\\lambda_1 = 2$ et $\\lambda_2 = -3$.
Vecteurs propres associés : $V_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ pour $\\lambda_1=2$, et $V_2 = \\begin{pmatrix} 1 \\\\ -4 \\end{pmatrix}$ pour $\\lambda_2=-3$.
2. Matrice de passage $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -4 \\end{pmatrix}$ et son inverse $P^{-1} = \\frac{1}{5} \\begin{pmatrix} 4 & 1 \\\\ 1 & -1 \\end{pmatrix}$.
$$\\exp(tA) = P \\begin{pmatrix} e^{2t} & 0 \\\\ 0 & e^{-3t} \\end{pmatrix} P^{-1} = \\frac{1}{5} \\begin{pmatrix} 4e^{2t} + e^{-3t} & e^{2t} - e^{-3t} \\\\ 4e^{2t} - 4e^{-3t} & e^{2t} + 4e^{-3t} \\end{pmatrix}$$
3. Solution générale : $\\vec{X}(t) = \\alpha e^{2t} \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + \\beta e^{-3t} \\begin{pmatrix} 1 \\\\ -4 \\end{pmatrix}$.
Pour $\\vec{X}(0) = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$, on a $\\vec{X}(t) = \\exp(tA)\\vec{X}(0) = \\frac{1}{5} \\begin{pmatrix} 4e^{2t} + e^{-3t} \\\\ 4e^{2t} - 4e^{-3t} \\end{pmatrix}$.`
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_L2);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_L2);

