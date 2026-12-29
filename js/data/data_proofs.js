/**
 * DATA_PROOFS - Modules et banques d'entraînement dédiés aux Démonstrations Formelles
 * Niveaux Licence 1 (L1-PRF), Licence 2 (L2-PRF) et Licence 3 (L3-PRF)
 * Exercices rédigés, par paliers. Les cours sont dans js/data/cours/L1-PRF.js, L2-PRF.js et L3-PRF.js.
 */

(function () {
  'use strict';

  // =========================================================================
  // 2. BANQUES D'ENTRAÎNEMENTS PROGRESSIFS SUR LES PREUVES (L1, L2, L3)
  // =========================================================================

  const PROOF_EXERCISES = {
    'L1-PRF': [
      // Palier 1 : Socle - Hypothèses fondamentales
      {
        id: 'L1-PRF-1',
        chapterId: 'L1-PRF',
        tier: 1,
        title: "TVI : Hypothèse indispensable de continuité",
        statement: "Dans le Théorème des Valeurs Intermédiaires (TVI), quelle hypothèse sur la fonction $f : [a ; b] \\to \\mathbb{R}$ est **indispensable** pour garantir l'existence d'une racine lorsque $f(a)f(b) < 0$ ?",
        type: "mcq",
        options: [
          "La continuité de $f$ sur le segment $[a ; b]$",
          "La dérivabilité de $f$ sur l'intervalle ouvert $]a ; b[$",
          "La stricte monotonie de $f$ sur $[a ; b]$",
          "La convexité de $f$ sur $[a ; b]$"
        ],
        explanations: [
          "",
          "La dérivabilité sur $]a ; b[$ demande trop à l'intérieur, et elle ne dit rien aux bornes, où $f$ pourrait faire un saut.",
          "La monotonie stricte assure que la racine est unique, pas qu'elle existe : une fonction croissante peut sauter par-dessus $0$.",
          "La convexité ne joue aucun rôle : $\\sin$ n'est pas convexe sur $[-1 ; 2]$ et s'y annule. Qu'est-ce qui empêche une fonction de sauter par-dessus $0$ ?"
        ],
        correctIndex: 0,
        answer: "La continuité de $f$ sur le segment $[a ; b]$",
        hint1: "Si une fonction fait un « saut » sans être continue (par exemple $f(x) = -1$ si $x < 0$ et $f(x) = 1$ si $x \\ge 0$, sur $[-1 ; 1]$), elle peut passer du négatif au positif sans jamais s'annuler.",
        hint2: "Relis la preuve par dichotomie : quelle propriété de $f$ permet de passer à la limite dans $f(a_n) \\le 0 \\le f(b_n)$ ?",
        solution: "La continuité est indispensable : la fonction définie par $f(x) = -1$ sur $[0 ; 1[$ et $f(1) = 1$ vérifie $f(0)f(1) = -1 < 0$, mais ne s'annule jamais sur $[0 ; 1]$ car elle n'est pas continue en 1."
      },
      {
        id: 'L1-PRF-2',
        chapterId: 'L1-PRF',
        tier: 1,
        title: "Bolzano-Weierstrass : Condition sur la suite",
        statement: "Le théorème de Bolzano-Weierstrass affirme que de toute suite réelle $(u_n)$, on peut extraire une sous-suite convergente, sous réserve que $(u_n)$ soit :",
        type: "mcq",
        options: [
          "Bornée",
          "Monotone",
          "À termes strictement positifs",
          "À termes entiers"
        ],
        explanations: [
          "",
          "Une suite monotone peut partir à l'infini, comme $u_n = n$ : aucune de ses sous-suites ne converge.",
          "Le signe ne retient pas la suite : $u_n = n + 1$ est à termes strictement positifs et tend vers $+\\infty$, comme toutes ses sous-suites.",
          "$u_n = n$ est à termes entiers, et toutes ses sous-suites tendent vers $+\\infty$. Qu'est-ce qui empêcherait une suite de partir à l'infini ?"
        ],
        correctIndex: 0,
        answer: "Bornée",
        hint1: "La suite $u_n = n$ ne possède aucune sous-suite convergente car elle n'est pas bornée.",
        hint2: "La preuve commence par enfermer tous les termes de la suite dans un même segment $[a_0 ; b_0]$ : quelle propriété de la suite le permet ?",
        solution: "L'hypothèse essentielle est que $(u_n)$ soit bornée. Cela garantit qu'elle est confinée dans un segment compact $[a ; b]$, sur lequel la méthode de dichotomie s'applique. La suite $u_n = n + 1$ est monotone, à termes entiers et strictement positifs, mais elle n'a aucune sous-suite convergente : ces hypothèses ne suffisent pas."
      },
      // Palier 2 : Guidé - Lemmes d'articulation
      {
        id: 'L1-PRF-3',
        chapterId: 'L1-PRF',
        tier: 2,
        title: "TVI par dichotomie : Vitesse de convergence de la longueur",
        statement: "Dans la démonstration du TVI par dichotomie sur le segment initial $[a ; b]$, quelle est la longueur du segment $[a_n ; b_n]$ à l'étape $n$ ?",
        type: "mcq",
        options: [
          "$$\\frac{b - a}{2^n}$$",
          "$$\\frac{b - a}{n}$$",
          "$$\\frac{b - a}{n^2}$$",
          "$$\\frac{b - a}{\\sqrt{n}}$$"
        ],
        explanations: [
          "",
          "Avec cette formule, l'étape 2 donnerait la moitié de $b - a$, mais l'étape 3 le tiers. Or chaque étape coupe le segment en deux.",
          "Avec cette formule, passer de l'étape 1 à l'étape 2 diviserait la longueur par $4$. Or chaque étape coupe le segment en deux.",
          "Avec cette formule, il faudrait aller de l'étape 1 à l'étape 4 pour diviser la longueur par $2$. Que fait la dichotomie à chaque étape ?"
        ],
        correctIndex: 0,
        answer: "$$\\frac{b - a}{2^n}$$",
        hint1: "À chaque étape, on coupe le segment en deux moitiés égales.",
        hint2: "Exprime $b_{n+1} - a_{n+1}$ en fonction de $b_n - a_n$ : quelle est la nature de la suite $(b_n - a_n)$ ?",
        solution: "À chaque étape, la longueur est divisée par 2 : $b_n - a_n = \\frac{b-a}{2^n}$. Comme $2^n \\to +\\infty$, cette longueur tend géométriquement vers 0, ce qui démontre que $(a_n)$ et $(b_n)$ sont adjacentes."
      },
      {
        id: 'L1-PRF-4',
        chapterId: 'L1-PRF',
        tier: 2,
        title: "Théorème du rang : Dimension de l'image de la base incomplète",
        statement: "Soit $u \\in \\mathcal{L}(E, F)$ avec $\\dim(E) = n$ et $(e_1, \\dots, e_k)$ une base de $\\ker(u)$ complétée en une base $(e_1, \\dots, e_n)$ de $E$. Pourquoi la famille $(u(e_{k+1}), \\dots, u(e_n))$ est-elle libre ?",
        type: "mcq",
        options: [
          "Car si $\\sum_{i=k+1}^n \\lambda_i u(e_i) = 0$, alors $\\sum_{i=k+1}^n \\lambda_i e_i \\in \\ker(u)$, ce qui impose $\\lambda_i = 0$ par indépendance de la base de $E$",
          "Car l'application $u$ est injective sur $E$ tout entier",
          "Car $\\dim(F)$ est nécessairement supérieure ou égale à $n$",
          "Car $u$ est un isomorphisme"
        ],
        explanations: [
          "",
          "Si $u$ était injective, son noyau serait réduit à $0_E$. Ici, $e_1, \\dots, e_k$ sont dans le noyau : la preuve doit valoir aussi pour $k \\ge 1$.",
          "$F$ peut être plus petit que $E$, par exemple si $u$ est nulle. Et une inégalité entre dimensions ne montre pas qu'une famille est libre.",
          "Un isomorphisme a un noyau nul, ce qui n'est pas supposé ici. Pars d'une combinaison linéaire nulle des $u(e_i)$ et utilise la linéarité."
        ],
        correctIndex: 0,
        answer: "Car si $\\sum_{i=k+1}^n \\lambda_i u(e_i) = 0$, alors $\\sum_{i=k+1}^n \\lambda_i e_i \\in \\ker(u)$, ce qui impose $\\lambda_i = 0$ par indépendance de la base de $E$",
        hint1: "Si $\\sum_{i>k} \\lambda_i u(e_i) = 0$, la linéarité donne $u\\left(\\sum_{i>k} \\lambda_i e_i\\right) = 0$ : où se trouve alors $\\sum_{i>k} \\lambda_i e_i$, et que donne son écriture dans la base $(e_1, \\dots, e_k)$ ?",
        hint2: "Écris $\\sum_{i>k} \\lambda_i e_i = \\sum_{j \\le k} \\nu_j e_j$, puis fais tout passer dans un même membre : quelle propriété de $(e_1, \\dots, e_n)$ peux-tu alors utiliser ?",
        solution: "Par linéarité, $\\sum_{i=k+1}^n \\lambda_i u(e_i) = u(\\sum_{i=k+1}^n \\lambda_i e_i) = 0$, donc $v = \\sum_{i=k+1}^n \\lambda_i e_i \\in \\ker(u) = \\mathrm{Vect}(e_1, \\dots, e_k)$. On peut donc écrire $v = \\sum_{j \\le k} \\nu_j e_j$. Comme $(e_1, \\dots, e_n)$ est libre, tous les coefficients de la relation $\\sum_{i > k} \\lambda_i e_i - \\sum_{j \\le k} \\nu_j e_j = 0$ sont nuls : en particulier, $\\lambda_i = 0$ pour tout $i$."
      },
      // Palier 3 : Examen - Détection de sophismes
      {
        id: 'L1-PRF-5',
        chapterId: 'L1-PRF',
        tier: 3,
        title: "Chasse aux sophismes : Passage à la limite sans continuité",
        statement: "Un étudiant écrit : *« Comme $a_n \\to c$ avec $f(a_n) < 0$ pour tout $n$, on a nécessairement $f(c) < 0$ »*. Quels sont les **deux sophismes** commis dans cette déduction ?",
        type: "mcq",
        options: [
          "Le passage à la limite préserve les inégalités larges ($\\le 0$ et non $< 0$) et suppose que $f$ est continue en $c$",
          "Le théorème des suites adjacentes n'autorise pas la convergence vers $c$",
          "La suite $(a_n)$ ne peut pas être croissante",
          "Il est interdit d'appliquer la fonction $f$ aux termes de la suite"
        ],
        explanations: [
          "",
          "La convergence $a_n \\to c$ est donnée : ce n'est pas elle qui est en cause, mais ce qu'on en tire pour $f(c)$.",
          "Le sens de variation de $(a_n)$ n'intervient pas dans la phrase. Regarde ce que devient l'inégalité quand $n \\to +\\infty$.",
          "Écrire $f(a_n)$ est permis : les $a_n$ sont dans l'ensemble de définition. Regarde plutôt le passage de $f(a_n)$ à $f(c)$."
        ],
        correctIndex: 0,
        answer: "Le passage à la limite préserve les inégalités larges ($\\le 0$ et non $< 0$) et suppose que $f$ est continue en $c$",
        hint1: "Pense à la suite $u_n = -\\frac{1}{n} < 0$ : sa limite est $0$, une inégalité stricte peut donc devenir large à la limite. Et l'égalité $\\lim f(a_n) = f(\\lim a_n)$ demande une hypothèse sur $f$ : laquelle ?",
        hint2: "Prends $f = -1$ sur $[0 ; 1[$, $f(1) = 1$ et $a_n = 1 - \\frac{1}{n+1}$ : compare les signes de $f(a_n)$ et de $f(1)$.",
        solution: "1. Le passage à la limite change les inégalités strictes en inégalités larges : $x_n < 0 \\implies \\lim x_n \\le 0$.\n2. On ne peut écrire $\\lim f(a_n) = f(c)$ que si $f$ est continue en $c$."
      },
      // Palier 4 : Rigueur - Reconstitution complète
      {
        id: 'L1-PRF-6',
        chapterId: 'L1-PRF',
        tier: 4,
        title: "Reconstitution : Ordre des étapes de Bolzano-Weierstrass",
        statement: "Pour prouver le théorème de Bolzano-Weierstrass par dichotomie, quel est l'enchaînement logique rigoureux ?\n\n1. Extraction d'une sous-suite d'indices $\\varphi(k+1) > \\varphi(k)$\n2. Encadrement dans un segment initial borné $[a_0 ; b_0]$\n3. Division par deux et application du principe des tiroirs\n4. Conclusion par le théorème des suites adjacentes appliqué aux bornes $(a_k)$ et $(b_k)$ ($u_{\\varphi(k)} \\to \\ell$)",
        type: "order",
        orderSteps: ["Extraction d'une sous-suite d'indices $\\varphi(k+1) > \\varphi(k)$", "Encadrement dans un segment initial borné $[a_0 ; b_0]$", "Division par deux et application du principe des tiroirs", "Conclusion par le théorème des suites adjacentes appliqué aux bornes $(a_k)$ et $(b_k)$ ($u_{\\varphi(k)} \\to \\ell$)"],
        options: [
          "Étape 2 → Étape 3 → Étape 1 → Étape 4",
          "Étape 1 → Étape 2 → Étape 3 → Étape 4",
          "Étape 3 → Étape 1 → Étape 2 → Étape 4",
          "Étape 4 → Étape 2 → Étape 3 → Étape 1"
        ],
        correctIndex: 0,
        answer: "Étape 2 → Étape 3 → Étape 1 → Étape 4",
        hint1: "Demande-toi ce dont chaque étape a besoin : peut-on couper un segment en deux avant de l'avoir construit ? peut-on choisir $\\varphi(k+1)$ avant de connaître le segment de l'étape $k+1$ ?",
        hint2: "Commence par l'étape qui utilise l'hypothèse « suite bornée » ; demande-toi ensuite quel objet doit déjà exister pour choisir un indice au rang $k+1$.",
        solution: "L'ordre logique canonique est :\n1. Confinement initial dans $[a_0 ; b_0]$ car la suite est bornée (Étape 2).\n2. Construction des segments emboîtés par dichotomie et tiroirs (Étape 3).\n3. Choix itératif des indices croissants $\\varphi(k)$ (Étape 1).\n4. Les suites $(a_k)$ et $(b_k)$ des bornes sont adjacentes : elles convergent vers une même limite $\\ell$, et $a_k \\le u_{\\varphi(k)} \\le b_k$ donne $u_{\\varphi(k)} \\to \\ell$ (Étape 4)."
      },
      // Compléments : démonstrations classiques de L1 (paliers 1 à 4)
      {
        id: 'L1-PRF-7',
        chapterId: 'L1-PRF',
        tier: 1,
        title: "Unicité de la limite : le bon choix de ε",
        statement: "On suppose qu'une suite $(u_n)$ converge vers $\\ell$ et vers $\\ell'$ avec $\\ell \\ne \\ell'$, et l'on cherche une contradiction. Pour quel choix de $\\varepsilon > 0$ l'inégalité $|\\ell - \\ell'| \\le |\\ell - u_n| + |u_n - \\ell'|$ fournit-elle une contradiction pour $n$ assez grand ?",
        type: "mcq",
        options: [
          "$\\varepsilon = \\frac{|\\ell - \\ell'|}{2}$",
          "$\\varepsilon = |\\ell - \\ell'|$",
          "$\\varepsilon = 1$",
          "$\\varepsilon = 2|\\ell - \\ell'|$"
        ],
        explanations: [
          "",
          "On obtiendrait $|\\ell - \\ell'| < 2|\\ell - \\ell'|$, ce qui est vrai : aucune contradiction. Il y a deux écarts, et ils s'ajoutent.",
          "On obtiendrait $|\\ell - \\ell'| < 2$, ce qui n'est absurde que si les deux limites sont assez éloignées. Le choix doit dépendre de $\\ell$ et de $\\ell'$.",
          "On obtiendrait $|\\ell - \\ell'| < 4|\\ell - \\ell'|$, qui est toujours vrai. Faut-il prendre $\\varepsilon$ plus grand ou plus petit ?"
        ],
        correctIndex: 0,
        answer: "$\\varepsilon = \\frac{|\\ell - \\ell'|}{2}$",
        hint1: "Pour $n$ assez grand, chacun des deux termes du membre de droite est strictement inférieur à $\\varepsilon$ : quelle majoration stricte de $|\\ell - \\ell'|$ obtient-on ?",
        hint2: "La contradiction cherchée est de la forme $|\\ell - \\ell'| < |\\ell - \\ell'|$ : il faut que $2\\varepsilon$ ne dépasse pas la distance entre les deux limites.",
        solution: "Posons $\\varepsilon = \\frac{|\\ell - \\ell'|}{2} > 0$. Il existe $N_1$ tel que $|u_n - \\ell| < \\varepsilon$ pour $n \\ge N_1$, et $N_2$ tel que $|u_n - \\ell'| < \\varepsilon$ pour $n \\ge N_2$. Pour $n \\ge \\max(N_1, N_2)$, l'inégalité triangulaire donne $|\\ell - \\ell'| < 2\\varepsilon = |\\ell - \\ell'|$, ce qui est absurde. Donc **$\\ell = \\ell'$**.\nAvec $\\varepsilon = |\\ell - \\ell'|$, on obtiendrait seulement $|\\ell - \\ell'| < 2|\\ell - \\ell'|$, qui est vrai ; avec $\\varepsilon = 1$, la contradiction n'apparaît que si $|\\ell - \\ell'| \\ge 2$.",
        skill: "Raisonner"
      },
      {
        id: 'L1-PRF-8',
        chapterId: 'L1-PRF',
        tier: 1,
        title: "Irrationalité de √2 : le lemme de parité",
        statement: "Dans la preuve de l'irrationalité de $\\sqrt{2}$, on écrit $\\sqrt{2} = \\frac{p}{q}$ avec $p, q$ entiers premiers entre eux, d'où $p^2 = 2q^2$. On en déduit que $p^2$ est pair. Quel argument justifie alors que **$p$ est pair** ?",
        type: "mcq",
        options: [
          "Par contraposée : si $p = 2k + 1$, alors $p^2 = 2(2k^2 + 2k) + 1$ est impair",
          "Car tout carré d'entier est pair",
          "Car $p^2 = 2q^2$ entraîne $p = \\sqrt{2}\\, q$",
          "Car $p$ et $q$ sont premiers entre eux"
        ],
        explanations: [
          "",
          "$3^2 = 9$ est impair : un carré n'est pas toujours pair. De quoi dépend la parité de $p^2$ ?",
          "L'égalité $p = \\sqrt{2}\\,q$ est l'hypothèse de départ réécrite : comme $\\sqrt{2}$ n'est pas entier, elle ne dit rien de la parité de $p$.",
          "Cette hypothèse sert à la fin, pour obtenir la contradiction. Elle ne dit pas si $p$ est pair."
        ],
        correctIndex: 0,
        answer: "Par contraposée : si $p = 2k + 1$, alors $p^2 = 2(2k^2 + 2k) + 1$ est impair",
        hint1: "Il est plus simple de montrer que le carré d'un entier impair est impair que de montrer directement l'implication demandée.",
        hint2: "Écris un entier impair sous la forme $2k + 1$ et développe son carré.",
        solution: "On démontre la contraposée : si $p$ est impair, $p = 2k + 1$ et $p^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$ est impair. Donc **$p^2$ pair implique $p$ pair**.\nSuite de la preuve : $p = 2k$ donne $4k^2 = 2q^2$, soit $q^2 = 2k^2$ ; le même lemme montre que $q$ est pair, ce qui contredit le fait que $p$ et $q$ sont premiers entre eux.\nL'argument « $p = \\sqrt{2}\\, q$ » est circulaire : il ne dit rien de la parité de $p$.",
        skill: "Raisonner"
      },
      {
        id: 'L1-PRF-9',
        chapterId: 'L1-PRF',
        tier: 1,
        title: "Infinité des nombres premiers : l'argument d'Euclide",
        statement: "On suppose qu'il n'existe qu'un nombre fini de nombres premiers $p_1, \\dots, p_n$, et l'on pose $N = p_1 p_2 \\cdots p_n + 1$. L'entier $N \\ge 2$ admet un diviseur premier $p$. Pourquoi $p$ ne peut-il être aucun des $p_i$ ?",
        type: "mcq",
        options: [
          "Si $p = p_i$, alors $p$ divise $N$ et $p_1 \\cdots p_n$, donc il divise leur différence $1$, ce qui est impossible",
          "Car $N$ est plus grand que chacun des $p_i$",
          "Car $N$ est forcément un nombre premier",
          "Car $N$ est impair"
        ],
        explanations: [
          "",
          "Cela montre que $N$ n'est pas dans la liste, mais la question porte sur son diviseur $p$, qui peut être bien plus petit que $N$.",
          "$N$ n'est pas toujours premier : $2 \\times 3 \\times 5 \\times 7 \\times 11 \\times 13 + 1 = 59 \\times 509$. Et la question porte sur son diviseur $p$.",
          "L'imparité de $N$ n'écarte que $p = 2$. Il faut un argument qui vaille pour tous les $p_i$ à la fois."
        ],
        correctIndex: 0,
        answer: "Si $p = p_i$, alors $p$ divise $N$ et $p_1 \\cdots p_n$, donc il divise leur différence $1$, ce qui est impossible",
        hint1: "Un entier qui divise deux entiers divise aussi leur différence.",
        hint2: "Calcule $N - p_1 p_2 \\cdots p_n$.",
        solution: "Si $p$ était l'un des $p_i$, il diviserait le produit $p_1 \\cdots p_n$ ainsi que $N$, donc leur différence $N - p_1 \\cdots p_n = 1$. Or un nombre premier est au moins égal à $2$ : contradiction. Le diviseur premier $p$ de $N$ n'est donc pas dans la liste, qui n'était pas complète : **il existe une infinité de nombres premiers**.\nL'existence de $p$ repose sur le fait que tout entier $N \\ge 2$ admet un diviseur premier (son plus petit diviseur supérieur ou égal à $2$).",
        skill: "Raisonner"
      },
      {
        id: 'L1-PRF-10',
        chapterId: 'L1-PRF',
        tier: 2,
        title: "Somme géométrique : la méthode du décalage",
        statement: "Soit $q \\in \\mathbb{R} \\setminus \\{1\\}$ et $S_n = 1 + q + q^2 + \\dots + q^n$. En calculant $S_n - q S_n$, quelle formule obtient-on ?",
        type: "mcq",
        options: [
          "$S_n = \\frac{1 - q^{n+1}}{1 - q}$",
          "$S_n = \\frac{1 - q^{n}}{1 - q}$",
          "$S_n = \\frac{1 - q^{n+1}}{1 + q}$",
          "$S_n = \\frac{q^{n+1}}{q - 1}$"
        ],
        explanations: [
          "",
          "Teste avec $n = 1$ : $S_1 = 1 + q$, alors que cette formule donne $1$. Quel est le dernier terme de $q S_n$ ?",
          "En factorisant $S_n - q S_n$ par $S_n$, quel signe apparaît devant $q$ ? Vérifie avec $n = 0$ : la somme vaut $1$.",
          "Le terme $1$ du début de $S_n$ a disparu, alors qu'il ne se simplifie avec aucun terme de $q S_n$. Vérifie avec $n = 0$ : la somme vaut $1$."
        ],
        correctIndex: 0,
        answer: "$S_n = \\frac{1 - q^{n+1}}{1 - q}$",
        hint1: "Écris $q S_n = q + q^2 + \\dots + q^{n+1}$ sous $S_n$ en alignant les puissances égales : presque tous les termes disparaissent dans la différence.",
        hint2: "Il reste le premier terme de $S_n$ et le dernier terme de $q S_n$ ; pour diviser par $1 - q$, l'hypothèse $q \\ne 1$ est nécessaire.",
        solution: "$S_n - q S_n = (1 + q + \\dots + q^n) - (q + q^2 + \\dots + q^{n+1}) = 1 - q^{n+1}$ (somme télescopique).\nDonc $(1 - q) S_n = 1 - q^{n+1}$ et, comme $q \\ne 1$, **$S_n = \\frac{1 - q^{n+1}}{1 - q}$**. La somme comporte $n + 1$ termes, d'où l'exposant $n + 1$. Pour $q = 1$, $S_n = n + 1$.\nConséquence : si $|q| < 1$, $q^{n+1} \\to 0$ et $S_n \\to \\frac{1}{1 - q}$.",
        skill: "Calculer"
      },
      {
        id: 'L1-PRF-11',
        chapterId: 'L1-PRF',
        tier: 2,
        title: "Inégalité triangulaire : preuve par les carrés",
        statement: "Pour démontrer que $|x + y| \\le |x| + |y|$ pour tous réels $x, y$, on compare les carrés des deux membres. Quel enchaînement est correct et complet ?",
        type: "mcq",
        options: [
          "$(|x| + |y|)^2 - |x + y|^2 = 2(|xy| - xy) \\ge 0$, puis on conclut car les deux membres sont positifs et la racine carrée est croissante sur $[0 ; +\\infty[$",
          "$|x + y|^2 = x^2 + y^2$, donc $|x + y| \\le |x| + |y|$",
          "$(|x| + |y|)^2 - |x + y|^2 = 2(|xy| - xy) \\ge 0$, donc l'inégalité est vraie, sans autre justification",
          "$|x + y| = |x| + |y|$ pour tous réels, d'où l'inégalité"
        ],
        explanations: [
          "",
          "Le double produit $2xy$ a été oublié : avec $x = y = 1$, $|x + y|^2 = 4$ et $x^2 + y^2 = 2$.",
          "Le calcul est juste, mais passer de $a^2 \\le b^2$ à $a \\le b$ demande un argument : avec $a = 2$ et $b = -3$, c'est faux.",
          "Avec $x = 1$ et $y = -1$, $|x + y| = 0$ et $|x| + |y| = 2$ : l'égalité n'est pas vraie pour tous réels."
        ],
        correctIndex: 0,
        answer: "$(|x| + |y|)^2 - |x + y|^2 = 2(|xy| - xy) \\ge 0$, puis on conclut car les deux membres sont positifs et la racine carrée est croissante sur $[0 ; +\\infty[$",
        hint1: "Développe $|x + y|^2 = (x + y)^2$ et $(|x| + |y|)^2$, en utilisant $|x|^2 = x^2$ et $|x||y| = |xy|$.",
        hint2: "De $a^2 \\le b^2$, on ne peut déduire $a \\le b$ que sous une condition de signe : laquelle ?",
        solution: "$(|x| + |y|)^2 = x^2 + 2|xy| + y^2$ et $|x + y|^2 = x^2 + 2xy + y^2$, donc leur différence vaut $2(|xy| - xy) \\ge 0$ puisque $xy \\le |xy|$.\nAinsi $|x + y|^2 \\le (|x| + |y|)^2$. Les nombres $|x + y|$ et $|x| + |y|$ étant **positifs**, la croissance de la racine carrée sur $[0 ; +\\infty[$ donne **$|x + y| \\le |x| + |y|$**. Sans l'argument de signe, l'implication $a^2 \\le b^2 \\Rightarrow a \\le b$ est fausse : $a = 2$ et $b = -3$ vérifient $a^2 \\le b^2$ mais $a > b$.\nCas d'égalité : $xy \\ge 0$.",
        skill: "Raisonner"
      },
      {
        id: 'L1-PRF-12',
        chapterId: 'L1-PRF',
        tier: 2,
        title: "Limite monotone : rôle de la borne supérieure",
        statement: "Soit $(u_n)$ une suite croissante et majorée, et $\\ell = \\sup \\{u_n \\mid n \\in \\mathbb{N}\\}$. Dans la preuve de $u_n \\to \\ell$, on fixe $\\varepsilon > 0$. Pourquoi existe-t-il un rang $N$ tel que $u_N > \\ell - \\varepsilon$ ?",
        type: "mcq",
        options: [
          "Car $\\ell$ est le plus petit des majorants : $\\ell - \\varepsilon < \\ell$ n'est donc pas un majorant de la suite",
          "Car la suite est croissante",
          "Car la suite est majorée par $\\ell$",
          "Car $\\ell$ est atteint par la suite"
        ],
        explanations: [
          "",
          "La croissance sert ensuite, pour rester au-dessus de $\\ell - \\varepsilon$ après le rang $N$. Elle ne dit pas qu'un terme s'approche de $\\ell$.",
          "La suite est aussi majorée par $\\ell + 1$, sans jamais s'en approcher. Qu'a de particulier $\\ell$ parmi les majorants ?",
          "$\\ell$ n'est pas forcément atteint : pour $u_n = 1 - \\frac{1}{n + 1}$, la borne supérieure $1$ n'est la valeur d'aucun terme."
        ],
        correctIndex: 0,
        answer: "Car $\\ell$ est le plus petit des majorants : $\\ell - \\varepsilon < \\ell$ n'est donc pas un majorant de la suite",
        hint1: "Rappelle-toi la caractérisation de la borne supérieure : c'est un majorant, et c'est le plus petit d'entre eux.",
        hint2: "Écris la négation de la propriété « $\\ell - \\varepsilon$ est un majorant de $\\{u_n\\}$ ».",
        solution: "La borne supérieure existe car l'ensemble des termes est non vide et majoré (propriété de la borne supérieure de $\\mathbb{R}$). Comme $\\ell - \\varepsilon < \\ell$ et que $\\ell$ est le plus petit majorant, **$\\ell - \\varepsilon$ n'est pas un majorant** : il existe $N$ tel que $u_N > \\ell - \\varepsilon$.\nLa croissance intervient ensuite : pour $n \\ge N$, $\\ell - \\varepsilon < u_N \\le u_n \\le \\ell$, donc $|u_n - \\ell| < \\varepsilon$. La borne $\\ell$ n'est pas forcément atteinte (exemple : $u_n = 1 - \\frac{1}{n + 1}$, de borne supérieure $1$).",
        skill: "Raisonner"
      },
      {
        id: 'L1-PRF-13',
        chapterId: 'L1-PRF',
        tier: 3,
        title: "Chasse aux sophismes : « N = p₁⋯pₙ + 1 est premier », une étape non justifiée",
        statement: "Un étudiant rédige ainsi la preuve d'Euclide : *« Supposons qu'il n'y ait qu'un nombre fini de premiers $p_1, \\dots, p_n$. Alors $N = p_1 \\cdots p_n + 1$ n'est divisible par aucun $p_i$, donc $N$ est un nombre premier, différent des $p_i$ : contradiction. »* Que penser de cette rédaction ?",
        type: "mcq",
        options: [
          "L'étape « $N$ est premier » n'est pas justifiée : elle repose sur l'existence d'un diviseur premier de $N$, qui ne peut être aucun des $p_i$ ; hors de l'hypothèse, l'affirmation est d'ailleurs fausse ($2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 59 \\times 509$)",
          "La rédaction est parfaitement correcte",
          "L'erreur est que $N$ peut être divisible par l'un des $p_i$",
          "L'erreur est qu'il faudrait poser $N = p_1 \\cdots p_n - 1$"
        ],
        explanations: [
          "",
          "Relis le passage de « n'est divisible par aucun $p_i$ » à « est un nombre premier » : quel résultat faudrait-il citer ?",
          "Si $p_i$ divisait $N$, il diviserait aussi $N - p_1 \\cdots p_n = 1$ : l'étudiant a raison sur ce point.",
          "Le signe n'est pas en cause : avec $p_1 \\cdots p_n - 1$, le raisonnement serait le même, avec la même étape à examiner."
        ],
        correctIndex: 0,
        answer: "L'étape « $N$ est premier » n'est pas justifiée : elle repose sur l'existence d'un diviseur premier de $N$, qui ne peut être aucun des $p_i$ ; hors de l'hypothèse, l'affirmation est d'ailleurs fausse ($2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 59 \\times 509$)",
        hint1: "Demande-toi quel résultat permet de passer de « aucun $p_i$ ne divise $N$ » à « $N$ est premier » : est-il énoncé dans la rédaction ?",
        hint2: "Tout entier $N \\ge 2$ admet un diviseur premier : sous l'hypothèse absurde, où ce diviseur devrait-il se trouver ? Hors de l'hypothèse, teste l'affirmation avec $N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1$.",
        solution: "Sous l'hypothèse absurde, la conclusion « $N$ est premier » est en fait vraie : si $N$ était composé, il aurait un diviseur premier, forcément dans la liste, ce qui est exclu. Le défaut est que la rédaction **ne le justifie pas** : tout repose sur le fait que $N \\ge 2$ admet un diviseur premier, argument qui n'est jamais énoncé. Et prise hors de l'hypothèse, comme un fait général, l'affirmation est **fausse** : $2 \\times 3 \\times 5 \\times 7 \\times 11 \\times 13 + 1 = 30\\,031 = 59 \\times 509$ ; ce contre-exemple ne réfute donc que la généralisation, pas le raisonnement par l'absurde.\nUne rédaction rigoureuse dit : **$N \\ge 2$ admet un diviseur premier $p$, et $p$ n'est aucun des $p_i$, sinon $p$ diviserait $N - p_1 \\cdots p_n = 1$**. C'est cette version qui s'adapte aussi en preuve directe : toute liste finie de premiers peut être complétée.",
        skill: "Analyser une erreur"
      },
      {
        id: 'L1-PRF-14',
        chapterId: 'L1-PRF',
        tier: 3,
        title: "Chasse aux sophismes : la récurrence des chevaux",
        statement: "On « démontre » par récurrence que $\\mathcal{P}(n)$ : « dans tout ensemble de $n$ chevaux, tous ont la même couleur » est vraie pour tout $n \\ge 1$.\n*Initialisation* : un seul cheval a la couleur de lui-même.\n*Hérédité* : dans un ensemble de $n + 1$ chevaux, les $n$ premiers ont la même couleur, les $n$ derniers aussi ; les deux groupes ont des chevaux en commun, donc tous ont la même couleur.\nOù est l'erreur ?",
        type: "mcq",
        options: [
          "L'hérédité est fausse pour $n = 1$ : les deux groupes d'un seul cheval n'ont aucun cheval en commun",
          "L'initialisation est fausse",
          "Une récurrence ne peut pas porter sur des ensembles",
          "L'hérédité doit être démontrée de $n$ à $n + 2$"
        ],
        explanations: [
          "",
          "Un ensemble d'un seul cheval n'a qu'une couleur : $\\mathcal{P}(1)$ est vraie. Le problème vient après.",
          "Une récurrence porte sur l'entier $n$, ici la taille de l'ensemble : c'est permis. Teste plutôt le raisonnement sur de petites valeurs de $n$.",
          "Passer de $n$ à $n + 1$ est la forme normale d'une récurrence. L'argument vaut-il pour toutes les valeurs de $n$, même les plus petites ?"
        ],
        correctIndex: 0,
        answer: "L'hérédité est fausse pour $n = 1$ : les deux groupes d'un seul cheval n'ont aucun cheval en commun",
        hint1: "L'hérédité doit être valable pour **tout** $n \\ge 1$ : teste l'argument pour la plus petite valeur, avec deux chevaux.",
        hint2: "Pour $n + 1 = 2$, que sont « les $n$ premiers » et « les $n$ derniers » chevaux ?",
        solution: "L'argument d'hérédité suppose que les groupes $\\{1, \\dots, n\\}$ et $\\{2, \\dots, n + 1\\}$ ont une intersection non vide, c'est-à-dire $n \\ge 2$. Pour $n = 1$, les groupes sont $\\{1\\}$ et $\\{2\\}$, **disjoints** : on ne peut pas transmettre la couleur. L'implication $\\mathcal{P}(1) \\Rightarrow \\mathcal{P}(2)$ n'est pas démontrée (et elle est fausse), donc toute la chaîne s'effondre.\nLeçon : une hérédité doit être vérifiée pour **tous** les rangs à partir de l'initialisation, y compris le premier passage.",
        skill: "Analyser une erreur"
      },
      {
        id: 'L1-PRF-15',
        chapterId: 'L1-PRF',
        tier: 4,
        title: "Cauchy-Schwarz : la justification par le discriminant",
        statement: "Dans $\\mathbb{R}^n$ muni du produit scalaire usuel, on fixe $x$ et $y$ et l'on pose $P(t) = \\|x + t y\\|^2 = \\|x\\|^2 + 2t \\langle x, y \\rangle + t^2 \\|y\\|^2$. Quelle justification de $\\langle x, y \\rangle^2 \\le \\|x\\|^2 \\|y\\|^2$ est **complète et correcte** ?",
        type: "mcq",
        options: [
          "Si $y = 0$, l'inégalité est une égalité ; sinon $P$ est un trinôme du second degré positif sur $\\mathbb{R}$, il a au plus une racine réelle, donc son discriminant est négatif ou nul",
          "$P$ n'a aucune racine réelle, donc son discriminant est strictement négatif",
          "$P(t) \\ge 0$ pour tout $t$, donc le discriminant est négatif ou nul, quel que soit $y$",
          "$P(0) = \\|x\\|^2 \\ge 0$, ce qui donne directement l'inégalité"
        ],
        explanations: [
          "",
          "$P$ peut avoir une racine : si $x = -y$ avec $y \\neq 0$, alors $P(1) = 0$. C'est un cas d'égalité.",
          "Si $y = 0$, $P$ est constant : ce n'est plus un trinôme du second degré, et parler de son discriminant n'a pas de sens.",
          "$\\|x\\|^2 \\ge 0$ ne fait intervenir ni $y$ ni $\\langle x, y \\rangle$ : il faut utiliser le signe de $P(t)$ pour tous les $t$."
        ],
        correctIndex: 0,
        answer: "Si $y = 0$, l'inégalité est une égalité ; sinon $P$ est un trinôme du second degré positif sur $\\mathbb{R}$, il a au plus une racine réelle, donc son discriminant est négatif ou nul",
        hint1: "La notion de discriminant n'a de sens que pour un polynôme de degré exactement $2$ : que vaut le coefficient de $t^2$ ?",
        hint2: "Pense au cas où $x$ et $y$ sont colinéaires : $P$ peut-il s'annuler ?",
        solution: "• Si $y = 0$ : les deux membres sont nuls.\n• Si $y \\ne 0$ : $\\|y\\|^2 > 0$, donc $P$ est un trinôme du second degré. Il est positif sur $\\mathbb{R}$ (carré d'une norme), donc il ne change pas de signe et possède au plus une racine réelle : $\\Delta = 4\\langle x, y \\rangle^2 - 4\\|x\\|^2\\|y\\|^2 \\le 0$, d'où **$\\langle x, y \\rangle^2 \\le \\|x\\|^2\\|y\\|^2$**.\nAffirmer « aucune racine, donc $\\Delta < 0$ » est faux : si $x = -t_0 y$, $P(t_0) = 0$ et l'on a égalité. Ce cas d'égalité caractérise d'ailleurs la colinéarité de $x$ et $y$.",
        skill: "Raisonner"
      },
      {
        id: 'L1-PRF-16',
        chapterId: 'L1-PRF',
        tier: 4,
        title: "Composée injective : que peut-on en déduire ?",
        statement: "Soient $f : E \\to F$ et $g : F \\to G$ deux applications telles que $g \\circ f$ soit **injective**. Quelle affirmation est démontrée correctement ?",
        type: "mcq",
        options: [
          "$f$ est injective (si $f(a) = f(b)$, alors $g(f(a)) = g(f(b))$, donc $a = b$), mais $g$ ne l'est pas forcément : $f = \\exp$ et $g : x \\mapsto x^2$ sur $\\mathbb{R}$",
          "$f$ et $g$ sont toutes deux injectives",
          "$g$ est injective, mais $f$ ne l'est pas forcément",
          "Ni $f$ ni $g$ n'est forcément injective"
        ],
        explanations: [
          "",
          "L'injectivité de $g \\circ f$ ne contrôle $g$ que sur l'ensemble des images $f(E)$ : ailleurs, $g$ peut prendre deux fois la même valeur.",
          "Teste l'injectivité de $f$ : si $f(a) = f(b)$, que peux-tu dire de $g(f(a))$ et de $g(f(b))$ ?",
          "Suppose $f(a) = f(b)$ et applique $g$ : l'injectivité de $g \\circ f$ dit alors quelque chose de $a$ et de $b$."
        ],
        correctIndex: 0,
        answer: "$f$ est injective (si $f(a) = f(b)$, alors $g(f(a)) = g(f(b))$, donc $a = b$), mais $g$ ne l'est pas forcément : $f = \\exp$ et $g : x \\mapsto x^2$ sur $\\mathbb{R}$",
        hint1: "Pars de deux éléments $a, b \\in E$ ayant la même image par $f$, et applique $g$.",
        hint2: "Pour $g$, l'injectivité de $g \\circ f$ ne porte que sur les éléments de $F$ qui sont des images par $f$ : cherche un $g$ non injectif mais injectif sur $f(E)$.",
        solution: "• **$f$ est injective** : si $f(a) = f(b)$, alors $(g \\circ f)(a) = (g \\circ f)(b)$, et l'injectivité de $g \\circ f$ donne $a = b$.\n• **$g$ ne l'est pas forcément** : avec $f = \\exp : \\mathbb{R} \\to \\mathbb{R}$ et $g : x \\mapsto x^2$, la composée $x \\mapsto e^{2x}$ est injective, mais $g(-1) = g(1)$. L'injectivité de la composée n'impose rien à $g$ en dehors de $f(E) = ]0 ; +\\infty[$.\nRésultat dual : si $g \\circ f$ est surjective, alors $g$ est surjective.",
        skill: "Raisonner"
      }
    ],

    'L2-PRF': [
      // Palier 1 : Socle - Théorème Spectral
      {
        id: 'L2-PRF-1',
        chapterId: 'L2-PRF',
        tier: 1,
        title: "Théorème Spectral : Réalité des valeurs propres",
        statement: "Dans la démonstration du Théorème Spectral, pourquoi une valeur propre complexe $\\lambda \\in \\mathbb{C}$ d'une matrice symétrique réelle $A \\in \\mathcal{S}_n(\\mathbb{R})$ est-elle obligatoirement **réelle** ?",
        type: "mcq",
        options: [
          "Car ${}^t \\bar{X} A X = \\lambda \\|X\\|^2 = \\bar{\\lambda} \\|X\\|^2$ avec $\\|X\\|^2 > 0$",
          "Car le déterminant de $A$ est toujours strictement positif",
          "Car toute matrice carrée admet uniquement des valeurs propres réelles",
          "Car la trace de $A$ est nulle"
        ],
        explanations: [
          "",
          "Le déterminant peut être négatif ou nul, par exemple pour $\\mathrm{diag}(1, -1)$, et son signe ne dit pas si chaque valeur propre est réelle.",
          "La matrice $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ a pour valeurs propres $\\pm i$ : il faut utiliser que $A$ est symétrique et réelle.",
          "La trace n'est pas nulle en général (pense à $I_n$), et une somme de nombres complexes peut être réelle sans que chacun le soit."
        ],
        correctIndex: 0,
        answer: "Car ${}^t \\bar{X} A X = \\lambda \\|X\\|^2 = \\bar{\\lambda} \\|X\\|^2$ avec $\\|X\\|^2 > 0$",
        hint1: "Multiplie $AX = \\lambda X$ par le transposé conjugué ${}^t \\bar{X}$ à gauche, puis utilise la symétrie ${}^t A = A = \\bar{A}$.",
        hint2: "Calcule $\\,{}^t \\bar{X} A X$ de deux façons : une fois avec $AX = \\lambda X$, une fois avec l'égalité conjuguée puis transposée.",
        solution: "Soit $X \\ne 0$ tel que $AX = \\lambda X$. Alors ${}^t \\bar{X} A X = \\lambda {}^t \\bar{X} X = \\lambda \\|X\\|^2$. D'autre part, comme $A$ est réelle et symétrique, ${}^t \\bar{X} A X = {}^t (A \\bar{X}) X = {}^t (\\bar{\\lambda} \\bar{X}) X = \\bar{\\lambda} \\|X\\|^2$. Comme $\\|X\\|^2 > 0$, on a $\\lambda = \\bar{\\lambda}$, donc $\\lambda \\in \\mathbb{R}$.",
        skill: "Justifier une étape du théorème spectral"
      },
      // Palier 2 : Guidé - Lemme d'Abel
      {
        id: 'L2-PRF-2',
        chapterId: 'L2-PRF',
        tier: 2,
        title: "Lemme d'Abel : Majoration géométrique clé",
        statement: "Dans la preuve du lemme d'Abel, si $|a_n z_0^n| \\le M$ pour tout $n$, quelle majoration permet de conclure à la convergence absolue de $\\sum a_n z^n$ pour $|z| < |z_0|$ ?",
        type: "mcq",
        options: [
          "$|a_n z^n| \\le M \\cdot \\left|\\frac{z}{z_0}\\right|^n$ avec $\\left|\\frac{z}{z_0}\\right| < 1$",
          "$|a_n z^n| \\le \\frac{M}{n}$",
          "$|a_n z^n| \\le M \\cdot \\left|\\frac{z_0}{z}\\right|^n$",
          "$|a_n z^n| \\le M \\cdot |z - z_0|^n$"
        ],
        explanations: [
          "",
          "Rien ne donne une majoration en $\\frac{1}{n}$, et elle ne permettrait pas de conclure : $\\sum \\frac{1}{n}$ diverge.",
          "Le quotient est inversé : comme $|z| < |z_0|$, on a $\\left|\\frac{z_0}{z}\\right| > 1$, et cette série géométrique diverge.",
          "Fais apparaître $a_n z_0^n$ dans $a_n z^n$ : c'est un quotient qui apparaît, pas une différence."
        ],
        correctIndex: 0,
        answer: "$|a_n z^n| \\le M \\cdot \\left|\\frac{z}{z_0}\\right|^n$ avec $\\left|\\frac{z}{z_0}\\right| < 1$",
        hint1: "On multiplie et divise par $z_0^n$ dans le terme général.",
        hint2: "On cherche à comparer à une série géométrique : quelle doit être sa raison pour qu'elle converge ?",
        solution: "On écrit $|a_n z^n| = |a_n z_0^n| \\cdot |z/z_0|^n \\le M q^n$ avec $q = |z/z_0| < 1$. C'est le terme général d'une série géométrique convergente, ce qui entraîne la convergence absolue de la série entière.",
        skill: "Choisir la bonne majoration"
      },
      // Palier 3 : Examen - Cayley-Hamilton & Comatrice
      {
        id: 'L2-PRF-3',
        chapterId: 'L2-PRF',
        tier: 3,
        title: "Cayley-Hamilton : une preuve trop courte",
        statement: "Pourquoi l'argument *« $\\chi_A(A) = \\det(A \\cdot I_n - A) = \\det(0) = 0$ »* est-il un **sophisme mathématique grossier** rejeté aux examens ?",
        type: "mcq",
        options: [
          "Car $\\det(X I_n - A)$ est un polynôme en l'indéterminée $X$ : on y substitue $A$ après développement, et non à l'intérieur du déterminant",
          "Car $\\det(0)$ est différent de $0$ pour les matrices carrées",
          "Car le polynôme caractéristique n'admet jamais de racine",
          "Car Cayley-Hamilton ne s'applique qu'aux matrices nilpotentes"
        ],
        explanations: [
          "",
          "Le déterminant de la matrice nulle vaut bien $0$. Demande-toi plutôt ce que doit être $\\chi_A(A)$ : un nombre ou une matrice ?",
          "Sur $\\mathbb{C}$, le polynôme caractéristique a toujours des racines, les valeurs propres de $A$. L'erreur est ailleurs.",
          "Le théorème vaut pour toute matrice carrée. C'est la preuve proposée qui est en cause, pas le résultat."
        ],
        correctIndex: 0,
        answer: "Car $\\det(X I_n - A)$ est un polynôme en l'indéterminée $X$ : on y substitue $A$ après développement, et non à l'intérieur du déterminant",
        hint1: "$\\chi_A(X)$ est un polynôme à coefficients scalaires $P(X) = X^n + \\dots$. $P(A)$ est une matrice, alors que $\\det(0)$ est le nombre zéro !",
        hint2: "Teste l'argument avec la trace : si on remplace $X$ par $A$ dans $\\text{Tr}(X I_n - A)$, on trouve $0$. Mais le polynôme $nX - \\text{Tr}(A)$, évalué en $A$, donne $nA - \\text{Tr}(A) I_n$, qui n'est pas nul en général.",
        solution: "Le polynôme caractéristique $\\chi_A(X) = \\det(X I_n - A)$ est un polynôme à coefficients scalaires en l'indéterminée $X$. Évaluer $\\chi_A(A)$ consiste à remplacer l'indéterminée $X$ par la matrice $A$ dans l'expression développée $\\sum a_k X^k$, ce qui donne une matrice $n \\times n$. Remplacer $X$ par $A$ à l'intérieur du déterminant ne calcule pas $\\chi_A(A)$ (on obtiendrait un scalaire $\\det(0) = 0$ et non la matrice nulle $0_{\\mathcal{M}_n}$).",
        skill: "Repérer un raisonnement faux"
      },
      // Palier 4 : Rigueur - Dérivation sous l'intégrale
      {
        id: 'L2-PRF-4',
        chapterId: 'L2-PRF',
        tier: 4,
        title: "Intégrales à paramètres : Hypothèse d'accroissements finis",
        statement: "Soit $f$ une fonction à valeurs **réelles**. Dans la démonstration de la dérivabilité de $F(x) = \\int_I f(x, t) dt$ sous l'hypothèse de domination $|\\frac{\\partial f}{\\partial x}(x, t)| \\le g(t)$ avec $g$ intégrable sur $I$, quel théorème fondamental applique-t-on au taux d'accroissement $\\frac{f(x+h, t) - f(x, t)}{h}$ ?",
        type: "mcq",
        options: [
          "Le Théorème des Accroissements Finis (TAF) par rapport à la variable $x$ pour $t$ fixé",
          "Le Théorème de Fubini sur le produit $I \\times [x ; x+h]$",
          "La formule d'inversion de Fourier",
          "Le Théorème de Weierstrass de densité polynomiale"
        ],
        explanations: [
          "",
          "Le théorème de Fubini échange deux intégrales. Ici, on veut majorer un taux d'accroissement à l'aide de la dérivée, à $t$ fixé.",
          "Aucune transformée de Fourier n'intervient. Quel théorème relie $\\frac{f(x+h, t) - f(x, t)}{h}$ à une valeur de $\\frac{\\partial f}{\\partial x}$ ?",
          "Ce théorème approche une fonction continue par des polynômes. Ici, il faut relier un taux d'accroissement à une dérivée."
        ],
        correctIndex: 0,
        answer: "Le Théorème des Accroissements Finis (TAF) par rapport à la variable $x$ pour $t$ fixé",
        hint1: "On cherche à majorer le taux d'accroissement par $g(t)$, alors que l'hypothèse porte sur la dérivée partielle. Quel théorème relie les deux ?",
        hint2: "Pour $t$ fixé, $x \\mapsto f(x, t)$ est dérivable et à valeurs réelles : le taux d'accroissement entre $x$ et $x + h$ est égal à la dérivée en un point intermédiaire.",
        solution: "Soit $h \\neq 0$. Pour chaque $t$ fixé, la fonction $u \\mapsto f(u, t)$ est dérivable et à valeurs réelles. D'après le TAF, il existe $\\theta$ strictement compris entre $x$ et $x+h$ (et dépendant de $t$ et de $h$) tel que $\\frac{f(x+h, t) - f(x, t)}{h} = \\frac{\\partial f}{\\partial x}(\\theta, t)$. La domination donne alors $\\left|\\frac{f(x+h, t) - f(x, t)}{h}\\right| \\le g(t)$, ce qui autorise le passage à la limite par convergence dominée.\nSi $f$ est à valeurs complexes, l'égalité du TAF n'est plus vraie en général : on utilise l'**inégalité** des accroissements finis, qui donne la même majoration.",
        skill: "Identifier le théorème utilisé"
      },
      // Palier 3 : Contre-exemple - Théorème spectral sur C
      {
        id: 'L2-PRF-5',
        chapterId: 'L2-PRF',
        tier: 3,
        title: "Théorème spectral : l'hypothèse « réelle » est indispensable",
        statement: "Soit $A = \\begin{pmatrix} 1 & i \\\\ i & -1 \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{C})$, symétrique ($ {}^t A = A$) mais à coefficients complexes. Que montre le calcul de $A^2$ ?",
        type: "mcq",
        options: [
          "$A^2 = 0$ et $A \\neq 0$ : $A$ est nilpotente non nulle, donc non diagonalisable ; le théorème spectral ne s'étend pas aux matrices symétriques complexes",
          "$A^2 = I_2$ : $A$ est diagonalisable, comme le prévoit le théorème spectral",
          "$A^2 = 2A$ : $A$ est un multiple d'un projecteur, donc diagonalisable",
          "$A^2 = -I_2$ : les valeurs propres de $A$ sont $\\pm i$, non réelles, mais $A$ reste diagonalisable dans une base orthonormée"
        ],
        explanations: [
          "",
          "On a $i^2 = -1$, pas $1$ : reprends le premier coefficient de $A^2$, égal à $1 \\times 1 + i \\times i$.",
          "Calcule le premier coefficient de $A^2$ : $1 + i^2$. Est-il égal à $2$, celui de $2A$ ?",
          "Le premier coefficient de $A^2$ est $1 + i^2$ : est-il égal à $-1$ ? N'oublie pas le terme $1 \\times 1$."
        ],
        correctIndex: 0,
        answer: "$A^2 = 0$ et $A \\neq 0$ : $A$ est nilpotente non nulle, donc non diagonalisable ; le théorème spectral ne s'étend pas aux matrices symétriques complexes",
        hint1: "Calcule $A^2$ coefficient par coefficient, en utilisant $i^2 = -1$.",
        hint2: "Le coefficient en position $(1, 1)$ de $A^2$ vaut $1 \\cdot 1 + i \\cdot i = 0$. Si tous les coefficients sont nuls, quelle est la seule valeur propre possible de $A$, et quelle serait alors la matrice diagonale semblable à $A$ ?",
        solution: "$A^2 = \\begin{pmatrix} 1 + i^2 & i - i \\\\ i - i & i^2 + 1 \\end{pmatrix} = 0$. Donc $A$ est nilpotente : sa seule valeur propre est $0$. Si $A$ était diagonalisable, elle serait semblable à la matrice nulle, donc nulle, ce qui est faux.\nAinsi une matrice symétrique ($ {}^t A = A$) à coefficients complexes peut ne pas être diagonalisable. Dans la preuve du théorème spectral, l'étape « les valeurs propres sont réelles » utilise $\\,{}^t \\bar{X} A X = \\bar{\\lambda}\\|X\\|^2$, qui repose sur $\\bar{A} = A$ : c'est exactement ce qui manque ici. Le bon analogue complexe concerne les matrices hermitiennes ($\\,{}^t \\bar{A} = A$).",
        skill: "Raisonner"
      }
    ],

    'L3-PRF': [
      // Palier 1 : Socle - Hypothèse de domination (convergence dominée)
      {
        id: 'L3-PRF-1',
        chapterId: 'L3-PRF',
        tier: 1,
        title: "Convergence dominée : pourquoi la domination intégrable est indispensable",
        statement: "Considérons sur $[0 ; 1]$ la suite de fonctions $f_n(x) = n \\mathbf{1}_{]0 ; 1/n]}(x)$. On a $f_n(x) \\to 0$ simplement pour tout $x \\in [0 ; 1]$. Pourquoi $\\int_0^1 f_n(x) dx$ ne tend-elle pas vers $\\int_0^1 0 dx = 0$ ?",
        type: "mcq",
        options: [
          "Car aucune fonction intégrable $g$ ne majore toutes les $f_n$ : la plus petite majorante, $x \\mapsto \\lfloor 1/x \\rfloor$, n'est pas intégrable sur $]0 ; 1]$",
          "Car $f_n(1/n) = n$, donc $(f_n)$ ne converge pas vers $0$ presque partout",
          "Car chaque $f_n$ prend de trop grandes valeurs pour être intégrable",
          "Car la convergence n'est pas uniforme, et sans convergence uniforme on ne peut jamais échanger limite et intégrale"
        ],
        explanations: [
          "",
          "$f_n(1/n) = n$ concerne un point qui change avec $n$. À $x$ fixé, $f_n(x) = 0$ dès que $n > \\frac{1}{x}$ : la convergence simple a bien lieu.",
          "Chaque $f_n$ est bornée sur $[0 ; 1]$, donc intégrable, d'intégrale $n \\times \\frac{1}{n} = 1$.",
          "La convergence uniforme suffit, mais n'est pas nécessaire : $x^n$ ne converge pas uniformément sur $[0 ; 1]$, et pourtant $\\int_0^1 x^n\\,dx \\to 0$."
        ],
        correctIndex: 0,
        answer: "Car aucune fonction intégrable $g$ ne majore toutes les $f_n$ : la plus petite majorante, $x \\mapsto \\lfloor 1/x \\rfloor$, n'est pas intégrable sur $]0 ; 1]$",
        hint1: "Calcule $\\int_0^1 f_n(x)\\,dx$, puis relis les hypothèses du théorème de convergence dominée : laquelle n'est pas vérifiée ?",
        hint2: "Pour $x$ fixé, cherche la plus grande valeur de $f_n(x)$ quand $n$ varie : $f_n(x) = n$ tant que $n \\le \\frac{1}{x}$.",
        solution: "**Les intégrales.** Pour tout $n$, $\\int_0^1 f_n = n \\times \\frac{1}{n} = 1$ : elles ne tendent pas vers $0$.\n\n**La domination manque.** Une fonction $g$ qui majore toutes les $f_n$ vérifie $g(x) \\ge \\sup_n f_n(x) = \\lfloor 1/x \\rfloor \\ge \\frac{1}{x} - 1$ sur $]0 ; 1]$. Or $\\frac{1}{x} - 1$ n'est pas intégrable sur $]0 ; 1]$, donc $g$ non plus. Le théorème de convergence dominée ne s'applique pas.\n\n**Les autres propositions.** La suite converge vers $0$ en tout point, car $f_n(x) = 0$ dès que $n > \\frac{1}{x}$. Chaque $f_n$ est bornée, donc intégrable sur $[0 ; 1]$. Enfin, la convergence uniforme n'est pas nécessaire : $x^n$ ne converge pas uniformément sur $[0 ; 1]$, mais $\\int_0^1 x^n\\,dx \\to 0$, avec la domination par $1$."
      },
      // Palier 2 : Guidé - Lemme de Fatou
      {
        id: 'L3-PRF-2',
        chapterId: 'L3-PRF',
        tier: 2,
        title: "Preuve de la convergence dominée : rôle du lemme de Fatou",
        statement: "Le cours démontre le théorème de convergence dominée en appliquant le lemme de Fatou à $2g - |f_n - f|$. Dans une variante de la preuve, pour quelle raison applique-t-on le lemme de Fatou à la suite $h_n = g + f_n$ ?",
        type: "mcq",
        options: [
          "Car le lemme de Fatou exige des fonctions positives, et $|f_n| \\le g$ entraîne $g + f_n \\ge 0$",
          "Car le lemme de Fatou exige des fonctions d'intégrales bornées, et $\\int (g + f_n) \\le 2\\int g$",
          "Car la suite $(g + f_n)$ est croissante, ce que demande le lemme de Fatou",
          "Car $g + f_n$ converge uniformément vers $g + f$, ce que demande le lemme de Fatou"
        ],
        explanations: [
          "",
          "Cette majoration est vraie, mais le lemme de Fatou ne demande pas d'intégrales bornées. Pourquoi ne pas l'appliquer directement à $f_n$ ?",
          "Rien ne dit que $(f_n)$ est croissante. La monotonie est l'hypothèse du théorème de convergence monotone, pas du lemme de Fatou.",
          "On ne suppose qu'une convergence simple presque partout, et le lemme de Fatou ne demande aucune convergence uniforme."
        ],
        correctIndex: 0,
        answer: "Car le lemme de Fatou exige des fonctions positives, et $|f_n| \\le g$ entraîne $g + f_n \\ge 0$",
        hint1: "Écris l'énoncé du lemme de Fatou. Quelle est sa seule condition sur les fonctions mesurables ?",
        hint2: "$|f_n| \\le g$ s'écrit aussi $-g \\le f_n \\le g$. Que peut-on dire du signe de $g + f_n$ ? et de $f_n$ seule ?",
        solution: "**L'hypothèse à vérifier.** Le lemme de Fatou s'applique aux suites de fonctions mesurables **positives**. Les $f_n$ peuvent changer de signe : on ne peut pas l'appliquer directement.\n\n**Ce que donne la domination.** $-g \\le f_n \\le g$ presque partout, donc $g + f_n \\ge 0$ et $g - f_n \\ge 0$.\n\n**La suite de la preuve.** Fatou appliqué à $g + f_n$ donne $\\int g + \\int f \\le \\int g + \\liminf \\int f_n$. Comme $\\int g$ est finie, $\\int f \\le \\liminf \\int f_n$. Avec $g - f_n$, on obtient $\\limsup \\int f_n \\le \\int f$. Donc $\\int f_n \\to \\int f$.\n\n**Comparaison avec le cours.** La suite $2g - |f_n - f|$ est positive elle aussi, car $|f_n - f| \\le |f_n| + |f| \\le 2g$ presque partout. Elle donne directement $\\int |f_n - f| \\to 0$, ce qui est plus fort.\n\nLe lemme de Fatou ne demande ni croissance, ni convergence uniforme, ni intégrales bornées."
      },
      // Palier 3 : Examen - Banach-Steinhaus & Baire
      {
        id: 'L3-PRF-3',
        chapterId: 'L3-PRF',
        tier: 3,
        title: "Banach-Steinhaus : Rôle de la complétude de l'espace de départ",
        statement: "Dans la démonstration du théorème de Banach-Steinhaus, à quel endroit précis intervient le fait que l'espace de départ $E$ soit un espace de **Banach** (espace vectoriel normé complet) ?",
        type: "mcq",
        options: [
          "Pour appliquer le théorème de Baire à la réunion dénombrable de fermés $E = \\bigcup_{n \\ge 1} F_n$, qui assure qu'un des fermés est d'intérieur non vide",
          "Pour montrer que chaque $F_n = \\{x \\in E \\mid \\forall i, \\|T_i(x)\\| \\le n\\}$ est fermé",
          "Pour montrer que tout $x \\in E$ appartient à l'un des $F_n$",
          "Pour affirmer que la boule unité de $E$ est compacte"
        ],
        explanations: [
          "",
          "Les $F_n$ sont fermés parce que les $T_i$ sont continues : la complétude de $E$ n'y joue aucun rôle.",
          "C'est l'hypothèse « famille bornée en chaque point » qui donne cette propriété, que $E$ soit complet ou non.",
          "La boule unité fermée n'est compacte qu'en dimension finie (théorème de Riesz), même si $E$ est complet."
        ],
        correctIndex: 0,
        answer: "Pour appliquer le théorème de Baire à la réunion dénombrable de fermés $E = \\bigcup_{n \\ge 1} F_n$, qui assure qu'un des fermés est d'intérieur non vide",
        hint1: "Écris les étapes de la preuve : définition des fermés $F_n$, réunion, boule contenue dans l'un d'eux, majoration des normes. Laquelle utilise un théorème sur les espaces complets ?",
        hint2: "Le théorème de Baire dit qu'un espace métrique complet non vide n'est pas une réunion dénombrable de fermés d'intérieur vide.",
        solution: "**Étape 1.** $F_n = \\{x \\in E \\mid \\forall i, \\|T_i(x)\\| \\le n\\}$ est fermé : on utilise ici la **continuité** des $T_i$.\n\n**Étape 2.** $E = \\bigcup_{n \\ge 1} F_n$ : c'est l'hypothèse « famille **bornée en chaque point** ».\n\n**Étape 3.** $E$ est **complet** : d'après le théorème de Baire, l'un des fermés, $F_{n_0}$, contient une boule fermée $B_f(x_0, \\rho)$ avec $\\rho > 0$.\n\n**Étape 4.** Par **linéarité**, pour $\\|u\\| \\le 1$, $\\rho\\,\\|T_i(u)\\| = \\|T_i(x_0 + \\rho u) - T_i(x_0)\\| \\le 2n_0$. Donc $\\|T_i\\| \\le \\frac{2n_0}{\\rho}$ pour tout $i$.\n\nLa complétude sert donc à l'étape 3, et seulement là. La boule unité de $E$ n'est compacte qu'en dimension finie."
      },
      // Palier 4 : Rigueur - Théorème d'Inversion Locale
      {
        id: 'L3-PRF-4',
        chapterId: 'L3-PRF',
        tier: 4,
        title: "Inversion locale : pourquoi la différentielle inversible donne une contraction",
        statement: "Dans la preuve du théorème d'inversion locale pour $f(0) = 0$ et $df(0) = \\mathrm{Id}$, pourquoi l'application $\\varphi_y(x) = x - f(x) + y$ est-elle une contraction stricte de rapport $1/2$ sur une petite boule $B_f(0, r)$ ?",
        type: "mcq",
        options: [
          "Car $d\\varphi_y(0) = \\mathrm{Id} - df(0) = 0$, donc par continuité de $df$ en $0$, $\\|d\\varphi_y(x)\\| \\le 1/2$ sur $B_f(0, r)$, et l'inégalité des accroissements finis conclut",
          "Car $\\varphi_y(0) = y$ est petit, donc $\\varphi_y$ et sa différentielle sont petites près de $0$",
          "Car $f$ est de classe $\\mathcal{C}^1$, donc $1/2$-lipschitzienne sur une boule assez petite, et $\\varphi_y$ aussi",
          "Car $d\\varphi_y(0) = 0$, ce qui suffit pour que $\\varphi_y$ soit $1/2$-lipschitzienne près de $0$, même si $df$ n'est pas continue"
        ],
        explanations: [
          "",
          "Une fonction petite peut avoir une grande différentielle. Et $y$ est une constante : elle disparaît quand on dérive $\\varphi_y$.",
          "Près de $0$, $f$ ressemble à l'identité, dont le rapport de Lipschitz vaut $1$. C'est $x - f(x)$ qu'il faut étudier.",
          "La valeur de la différentielle en $0$ ne contrôle pas les points voisins : il faut que $\\|d\\varphi_y(x)\\|$ reste petite sur toute une boule."
        ],
        correctIndex: 0,
        answer: "Car $d\\varphi_y(0) = \\mathrm{Id} - df(0) = 0$, donc par continuité de $df$ en $0$, $\\|d\\varphi_y(x)\\| \\le 1/2$ sur $B_f(0, r)$, et l'inégalité des accroissements finis conclut",
        hint1: "Calcule la différentielle de $\\varphi_y$ en un point $x$. Que vaut-elle en $0$ ? Dépend-elle de $y$ ?",
        hint2: "Pour majorer $\\|\\varphi_y(x) - \\varphi_y(x')\\|$, il faut majorer $\\|d\\varphi_y\\|$ sur tout le segment $[x ; x']$, et pas seulement en $0$.",
        solution: "**En $0$.** $d\\varphi_y(x) = \\mathrm{Id} - df(x)$, donc $d\\varphi_y(0) = \\mathrm{Id} - \\mathrm{Id} = 0$. Le terme $y$ est constant : il ne joue aucun rôle ici.\n\n**Sur une boule.** $f$ est de classe $\\mathcal{C}^1$, donc $x \\mapsto df(x)$ est continue. Il existe $r > 0$ tel que $\\|d\\varphi_y(x)\\| \\le \\frac{1}{2}$ pour tout $x \\in B_f(0, r)$.\n\n**Conclusion.** La boule est convexe : le segment $[x ; x']$ y reste. L'inégalité des accroissements finis donne $\\|\\varphi_y(x) - \\varphi_y(x')\\| \\le \\frac{1}{2}\\|x - x'\\|$.\n\n**Les autres propositions.** $f$ elle-même est proche de l'identité : elle n'est pas $\\frac{1}{2}$-lipschitzienne. Et l'égalité $d\\varphi_y(0) = 0$ ne suffit pas : $f(x) = x + 2x^2\\sin\\left(\\frac{1}{x}\\right)$, avec $f(0) = 0$, vérifie $f'(0) = 1$, mais $f'(x) - 1$ prend des valeurs proches de $2$ aussi près de $0$ que l'on veut."
      }
    ]
  };

  // Fusion automatique dans les registres globaux
  if (typeof window !== 'undefined') {
    if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};

    Object.assign(window.MATHS_EXERCISES, PROOF_EXERCISES);

    window.PROOF_EXERCISES = PROOF_EXERCISES;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PROOF_EXERCISES };
  }
})();
