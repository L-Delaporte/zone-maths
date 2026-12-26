/**
 * Banque d'exercices de devoirs — Véto (BCPST) : questions ouvertes, corrigés rédigés.
 * Cinq exercices par chapitre, dans l'esprit des deux écrits du concours agro-véto, sans calculatrice.
 * Schéma : voir scripts/tests/test_ds_banks.js
 */
window.MATHS_DS_BANK = window.MATHS_DS_BANK || {};
Object.assign(window.MATHS_DS_BANK, {
  "veto-01": [
    {
      id: "veto-01-ds-01",
      title: "Nier, contraposer, raisonner par l'absurde",
      difficulty: 1,
      points: 4,
      statement: `1. Écrire la négation de chacune des propositions suivantes.
   a) « Tout chien du refuge est vacciné et pucé. »
   b) « $\\forall x \\in \\mathbb{R},\\ x^2 \\ge x$ »
   c) « $\\exists M \\in \\mathbb{R},\\ \\forall n \\in \\mathbb{N},\\ u_n \\le M$ », où $(u_n)$ est une suite réelle.
2. La proposition b) est-elle vraie ? Justifier.
3. Soit $n$ un entier naturel. Démontrer par contraposition : « si $n^2$ est un multiple de $3$, alors $n$ est un multiple de $3$ ».
4. En déduire, par l'absurde, que $\\sqrt 3$ n'est pas le quotient de deux entiers.`,
      solution: `**1. a)** « Il existe un chien du refuge qui n'est pas vacciné ou qui n'est pas pucé. »

**b)** « $\\exists x \\in \\mathbb{R},\\ x^2 < x$ ».

**c)** « $\\forall M \\in \\mathbb{R},\\ \\exists n \\in \\mathbb{N},\\ u_n > M$ » : la suite n'est pas majorée.

**2.** Elle est fausse, car sa négation est vraie : pour $x = \\dfrac12$, on a $x^2 = \\dfrac14 < \\dfrac12 = x$. Un seul contre-exemple suffit.

**3.** La contraposée est : « si $n$ n'est pas un multiple de $3$, alors $n^2$ n'est pas un multiple de $3$ ». Soit $n$ un entier non multiple de $3$. Il existe un entier $k$ tel que $n = 3k + 1$ ou $n = 3k + 2$.
Si $n = 3k + 1$ : $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$.
Si $n = 3k + 2$ : $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$.
Dans les deux cas, le reste de $n^2$ dans la division par $3$ est $1$ : $n^2$ n'est pas un multiple de $3$. La contraposée est vraie, donc la proposition l'est aussi.

**4.** Supposons que $\\sqrt 3 = \\dfrac pq$ avec $p$ et $q$ entiers naturels non nuls. On peut supposer la fraction irréductible.
Alors $p^2 = 3q^2$, donc $p^2$ est un multiple de $3$. D'après la question 3, $p$ aussi : $p = 3k$ avec $k$ entier.
On reporte : $9k^2 = 3q^2$, donc $q^2 = 3k^2$. De même, $q$ est un multiple de $3$.
Les entiers $p$ et $q$ sont tous deux divisibles par $3$ : la fraction n'est pas irréductible. C'est une contradiction, donc $\\sqrt 3$ n'est pas le quotient de deux entiers.

**Erreur fréquente.** Nier « vacciné et pucé » par « non vacciné et non pucé ». Il suffit qu'une des deux conditions manque.`
    },
    {
      id: "veto-01-ds-02",
      title: "Deux sommes avec des factorielles",
      difficulty: 2,
      points: 5,
      statement: `Pour tout entier $n \\ge 1$, on pose
$$S_n = \\sum_{k=1}^{n} k \\times k! \\qquad T_n = \\sum_{k=1}^{n} \\frac{k}{(k+1)!}$$

1. Calculer $S_1$, $S_2$ et $S_3$. Comparer ces nombres à $2!$, $3!$ et $4!$, puis conjecturer une formule pour $S_n$.
2. Démontrer cette formule par récurrence.
3. La retrouver sans récurrence, en écrivant $k \\times k!$ comme une différence de deux factorielles.
4. Démontrer que $\\dfrac{k}{(k+1)!} = \\dfrac{1}{k!} - \\dfrac{1}{(k+1)!}$ pour tout $k \\ge 1$. En déduire une expression simple de $T_n$.
5. Justifier que la suite $(T_n)$ converge vers $1$. Déterminer le plus petit entier $n$ tel que $1 - T_n \\le 10^{-3}$.`,
      solution: `**1.** $S_1 = 1$, $S_2 = 1 + 2 \\times 2 = 5$ et $S_3 = 5 + 3 \\times 6 = 23$.
Or $2! = 2$, $3! = 6$ et $4! = 24$. On conjecture que $S_n = (n+1)! - 1$.

**2.** Pour $n \\ge 1$, soit $P(n)$ la proposition « $S_n = (n+1)! - 1$ ».

*Initialisation.* $S_1 = 1 = 2! - 1$ : $P(1)$ est vraie.

*Hérédité.* Soit $n \\ge 1$ tel que $P(n)$ soit vraie. Alors
$$S_{n+1} = S_n + (n+1)(n+1)! = (n+1)! - 1 + (n+1)(n+1)!$$
$$S_{n+1} = (n+1)!\\,(1 + n + 1) - 1 = (n+2)! - 1$$
Donc $P(n+1)$ est vraie.

*Conclusion.* Pour tout $n \\ge 1$, $S_n = (n+1)! - 1$.

**3.** $k \\times k! = (k + 1 - 1) \\times k! = (k+1)! - k!$. La somme est télescopique :
$$S_n = \\sum_{k=1}^{n} \\left((k+1)! - k!\\right) = (n+1)! - 1! = (n+1)! - 1.$$

**4.** Comme $(k+1)! = (k+1) \\times k!$, on a
$$\\frac{1}{k!} - \\frac{1}{(k+1)!} = \\frac{k + 1 - 1}{(k+1)!} = \\frac{k}{(k+1)!}.$$
Par télescopage, $T_n = \\dfrac{1}{1!} - \\dfrac{1}{(n+1)!} = 1 - \\dfrac{1}{(n+1)!}$.

**5.** $(n+1)! \\to +\\infty$, donc $\\dfrac{1}{(n+1)!} \\to 0$ et $T_n \\to 1$.
De plus, $1 - T_n = \\dfrac{1}{(n+1)!}$. La condition équivaut à $(n+1)! \\ge 1\\,000$. Or $6! = 720$ et $7! = 5\\,040$. La suite des factorielles est croissante, donc il faut et il suffit que $n + 1 \\ge 7$. Le plus petit entier est $n = 6$.

**Erreur fréquente.** Écrire $k \\times k! = (k^2)!$ ou $(k+1)! = k! + 1$. Il faut revenir à la définition : $(k+1)! = (k+1) \\times k!$.`
    },
    {
      id: "veto-01-ds-03",
      title: "Compter des séquences d'ADN",
      difficulty: 3,
      points: 6,
      statement: `Une séquence d'ADN de longueur $n$ est une suite ordonnée de $n$ bases, choisies parmi A, C, G et T. Une même base peut servir plusieurs fois.

1. Soit $n \\ge 1$.
   a) Combien y a-t-il de séquences de longueur $n$ ? Combien ne contiennent aucun A ?
   b) Soit $k$ un entier compris entre $0$ et $n$. Combien de séquences contiennent exactement $k$ fois la base A ?
   c) En déduire, sans calcul, la valeur de $\\sum_{k=0}^{n} \\binom nk 3^{n-k}$. Quel théorème donne le même résultat ?
2. Combien de séquences de longueur $6$ contiennent exactement deux A, un C et trois T ?
3. On note $a_n$ le nombre de séquences de longueur $n$ dans lesquelles deux A ne sont jamais voisins. On convient que $a_0 = 1$.
   a) Calculer $a_1$ et $a_2$.
   b) En distinguant les cas selon la dernière base, démontrer que, pour tout $n \\ge 0$, $a_{n+2} = 3a_{n+1} + 3a_n$.
   c) Calculer $a_4$.
4. Recopier et compléter la fonction suivante, qui doit renvoyer $a_n$. Donner les valeurs successives du couple (a, b) lors de l'appel sans_AA(3).
\`\`\`python
def sans_AA(n):
    a, b = 1, 4
    for k in range(n):
        a, b = ......
    return a
\`\`\``,
      solution: `**1. a)** On choisit une base parmi $4$ pour chacune des $n$ positions, avec ordre et répétition : il y a $4^n$ séquences. Sans la base A, il reste $3$ choix par position : $3^n$ séquences.

**b)** On choisit d'abord les $k$ positions des A : $\\dbinom nk$ choix. On remplit ensuite les $n - k$ autres positions avec C, G ou T : $3^{n-k}$ choix. Il y a donc $\\dbinom nk 3^{n-k}$ séquences.

**c)** Chaque séquence contient un nombre de A compris entre $0$ et $n$, et un seul. En additionnant les cas, on obtient toutes les séquences :
$$\\sum_{k=0}^{n} \\binom nk 3^{n-k} = 4^n.$$
C'est la formule du binôme appliquée à $(1 + 3)^n$.

**2.** On place les deux A parmi $6$ positions : $\\dbinom62 = 15$ choix. On place le C parmi les $4$ positions restantes : $4$ choix. Les trois T occupent les dernières positions. Il y a $15 \\times 4 = 60$ séquences.

**3. a)** Toute séquence de longueur $1$ convient : $a_1 = 4$. Parmi les $16$ séquences de longueur $2$, seule AA est exclue : $a_2 = 15$.

**b)** Soit une séquence de longueur $n + 2$ sans deux A voisins.
Si elle finit par C, G ou T, ses $n + 1$ premières bases forment une séquence quelconque sans deux A voisins : cela fait $3a_{n+1}$ séquences.
Si elle finit par A, l'avant-dernière base est C, G ou T, et les $n$ premières forment une séquence quelconque sans deux A voisins : cela fait $3a_n$ séquences.
Ces deux cas s'excluent et couvrent tout. Donc $a_{n+2} = 3a_{n+1} + 3a_n$. Pour $n = 0$, on retrouve bien $3 \\times 4 + 3 \\times 1 = 15$.

**c)** $a_3 = 3 \\times 15 + 3 \\times 4 = 57$ et $a_4 = 3 \\times 57 + 3 \\times 15 = 216$.

**4.** Au début du tour $k$, a contient $a_k$ et b contient $a_{k+1}$. La ligne à compléter est :
\`\`\`python
        a, b = b, 3 * b + 3 * a
\`\`\`
Pour sans_AA(3), le couple (a, b) vaut $(1, 4)$ avant la boucle, puis $(4, 15)$, $(15, 57)$ et $(57, 216)$. La fonction renvoie $57 = a_3$.

**Erreur fréquente.** Écrire a = b puis b = 3 * b + 3 * a sur deux lignes : l'ancienne valeur de a est alors perdue. L'affectation simultanée calcule les deux membres de droite avant de modifier les variables.`
    },
    {
      id: "veto-01-ds-04",
      title: "Retrouver l'espérance et la variance d'une loi binomiale",
      difficulty: 3,
      points: 7,
      statement: `Soit $n \\ge 2$ un entier, $p \\in \\,]0 ; 1[$ et $q = 1 - p$.

1. Démontrer que, pour tout entier $k$ tel que $1 \\le k \\le n$, $k\\dbinom nk = n\\dbinom{n-1}{k-1}$.
2. En déduire que, pour tout entier $k$ tel que $2 \\le k \\le n$, $k(k-1)\\dbinom nk = n(n-1)\\dbinom{n-2}{k-2}$.
3. Soit $X$ une variable aléatoire de loi $\\mathcal B(n, p)$.
   a) Écrire $E(X)$ sous la forme d'une somme. À l'aide de la question 1 et d'un changement d'indice, démontrer que $E(X) = np$.
   b) Démontrer de même que $E(X(X-1)) = n(n-1)p^2$.
   c) En déduire que $V(X) = npq$.
4. *Application.* Dans un élevage, chaque poussin est atteint d'une malformation bénigne avec la probabilité $\\dfrac15$, indépendamment des autres. Le coût des soins pour $k$ poussins atteints dans une même couvée est de $k^2$ euros. Quel est le coût moyen pour une couvée de $10$ poussins ?
5. Calculer la somme double $\\displaystyle\\sum_{k=1}^{n}\\sum_{i=1}^{k} \\binom nk$.`,
      solution: `**1.** Pour $1 \\le k \\le n$, on simplifie $k! = k \\times (k-1)!$ :
$$k\\binom nk = \\frac{k \\times n!}{k!\\,(n-k)!} = \\frac{n!}{(k-1)!\\,(n-k)!}$$
On écrit $n! = n \\times (n-1)!$ et $n - k = (n-1) - (k-1)$ :
$$k\\binom nk = n \\times \\frac{(n-1)!}{(k-1)!\\,\\left((n-1)-(k-1)\\right)!} = n\\binom{n-1}{k-1}.$$

**2.** Soit $2 \\le k \\le n$. On multiplie l'égalité précédente par $k - 1$, puis on l'applique à nouveau avec $n - 1$ et $k - 1$, ce qui est permis car $1 \\le k - 1 \\le n - 1$ :
$$k(k-1)\\binom nk = n(k-1)\\binom{n-1}{k-1} = n(n-1)\\binom{n-2}{k-2}.$$

**3. a)** $X$ prend un nombre fini de valeurs, donc $E(X)$ existe. Le terme $k = 0$ est nul :
$$E(X) = \\sum_{k=1}^{n} k\\binom nk p^kq^{n-k} = np\\sum_{k=1}^{n} \\binom{n-1}{k-1}p^{k-1}q^{n-k}.$$
On pose $j = k - 1$ :
$$E(X) = np\\sum_{j=0}^{n-1} \\binom{n-1}{j}p^jq^{n-1-j} = np(p+q)^{n-1} = np,$$
d'après la formule du binôme et l'égalité $p + q = 1$.

**b)** D'après le théorème de transfert, et comme les termes $k = 0$ et $k = 1$ sont nuls :
$$E(X(X-1)) = \\sum_{k=2}^{n} k(k-1)\\binom nk p^kq^{n-k}$$
$$E(X(X-1)) = n(n-1)p^2\\sum_{k=2}^{n} \\binom{n-2}{k-2}p^{k-2}q^{n-k}.$$
Avec $j = k - 2$, la dernière somme vaut $(p + q)^{n-2} = 1$. Donc $E(X(X-1)) = n(n-1)p^2$.

**c)** Par linéarité, $E(X^2) = E(X(X-1)) + E(X) = n(n-1)p^2 + np$. D'après la formule de König-Huygens :
$$V(X) = n(n-1)p^2 + np - n^2p^2 = np - np^2 = np(1-p) = npq.$$

**4.** Soit $X$ le nombre de poussins atteints. Les $10$ poussins sont des épreuves indépendantes de même probabilité $\\dfrac15$ : $X \\sim \\mathcal B\\left(10, \\dfrac15\\right)$. Le coût moyen est $E(X^2) = V(X) + E(X)^2$ :
$$E(X^2) = 10 \\times \\frac15 \\times \\frac45 + 2^2 = 1{,}6 + 4 = 5{,}6.$$
Le coût moyen est de $5{,}60$ €.

**5.** Dans la somme intérieure, le terme ne dépend pas de $i$ : on additionne $k$ fois $\\dbinom nk$. Donc
$$\\sum_{k=1}^{n}\\sum_{i=1}^{k} \\binom nk = \\sum_{k=1}^{n} k\\binom nk = n\\sum_{k=1}^{n} \\binom{n-1}{k-1} = n \\, 2^{n-1}.$$

**Erreur fréquente.** Répondre $E(X)^2 = 4$ € à la question 4 : la moyenne des carrés n'est pas le carré de la moyenne.`
    },
    {
      id: "veto-01-ds-05",
      title: "Répartir des animaux sans laisser d'enclos vide",
      difficulty: 4,
      points: 8,
      statement: `On répartit $n$ animaux numérotés dans $p$ enclos numérotés, avec $n \\ge 1$ et $p \\ge 1$. Un enclos peut recevoir plusieurs animaux ou rester vide. Une répartition est donc une application $f$ de l'ensemble des animaux dans l'ensemble des enclos.

On note $S(n, p)$ le nombre de répartitions qui ne laissent **aucun enclos vide**.

1. a) Combien y a-t-il de répartitions en tout ?
   b) Traduire « aucun enclos n'est vide » par une propriété de l'application $f$.
   c) Que vaut $S(n, p)$ si $p > n$ ? Si $p = n$ ? Justifier.
2. Démontrer que $S(n, 1) = 1$ et que $S(n, 2) = 2^n - 2$.
3. On prend $p = 3$ et $n \\ge 3$. En classant toutes les répartitions selon le nombre d'enclos occupés, démontrer que
$$S(n, 3) = 3^n - 3 \\times 2^n + 3.$$
4. Soit $n \\ge 2$ et $p \\ge 2$. En distinguant deux cas selon que le dernier animal est seul ou non dans son enclos, démontrer que
$$S(n, p) = p\\left(S(n-1, p) + S(n-1, p-1)\\right).$$
5. Calculer $S(4, 3)$ par les deux méthodes. Que vaut $S(5, 4)$ ?
6. On place maintenant chaque animal au hasard dans l'un des $3$ enclos. Exprimer la probabilité $q_n$ que les trois enclos soient occupés. Quelle est sa limite quand $n \\to +\\infty$ ? Interpréter.`,
      solution: `**1. a)** Chaque animal a $p$ enclos possibles, avec répétition : il y a $p^n$ répartitions.

**b)** Aucun enclos n'est vide si et seulement si chaque enclos a au moins un antécédent par $f$, c'est-à-dire si $f$ est **surjective**.

**c)** Si $p > n$, les $n$ animaux occupent au plus $n$ enclos : l'un d'eux au moins est vide, donc $S(n, p) = 0$.
Si $p = n$, il faut exactement un animal par enclos : on range les $n$ animaux dans un ordre. Donc $S(n, n) = n!$.

**2.** S'il y a un seul enclos, tous les animaux y vont, et il n'est pas vide : $S(n, 1) = 1$.
Avec deux enclos, il y a $2^n$ répartitions. Celles qui laissent un enclos vide sont celles où tous les animaux sont dans l'enclos $1$, ou tous dans l'enclos $2$ : il y en a deux. Donc $S(n, 2) = 2^n - 2$.

**3.** Les $3^n$ répartitions se classent en trois catégories, deux à deux disjointes :

• trois enclos occupés : $S(n, 3)$ répartitions ;
• exactement deux enclos occupés : on choisit ces deux enclos, $\\dbinom32 = 3$ choix, puis on les occupe tous les deux : $3(2^n - 2)$ répartitions ;
• exactement un enclos occupé : $3$ répartitions.

Donc $3^n = S(n, 3) + 3(2^n - 2) + 3$, soit $S(n, 3) = 3^n - 3 \\times 2^n + 3$.

**4.** On considère une répartition sans enclos vide. Le dernier animal est dans l'un des $p$ enclos : $p$ choix. Cet enclos étant fixé, deux cas s'excluent.

• Le dernier animal n'est pas seul. Alors les $n - 1$ autres occupent déjà les $p$ enclos : $S(n-1, p)$ possibilités.
• Le dernier animal est seul. Alors les $n - 1$ autres occupent exactement les $p - 1$ autres enclos : $S(n-1, p-1)$ possibilités.

On additionne les deux cas et on multiplie par les $p$ choix d'enclos : $S(n, p) = p\\left(S(n-1, p) + S(n-1, p-1)\\right)$.

**5.** Avec la question 3 : $S(4, 3) = 81 - 3 \\times 16 + 3 = 36$.
Avec la question 4 : $S(4, 3) = 3\\left(S(3, 3) + S(3, 2)\\right) = 3(3! + 2^3 - 2) = 3(6 + 6) = 36$. Les deux résultats concordent.
Enfin, $S(5, 4) = 4\\left(S(4, 4) + S(4, 3)\\right) = 4(24 + 36) = 240$.

**6.** Les $3^n$ répartitions sont équiprobables, donc, pour $n \\ge 3$ :
$$q_n = \\frac{S(n, 3)}{3^n} = 1 - 3\\left(\\frac23\\right)^n + \\frac{3}{3^n}.$$
Comme $0 < \\dfrac23 < 1$ et $0 < \\dfrac13 < 1$, on a $q_n \\to 1$. Avec beaucoup d'animaux placés au hasard, il est presque certain qu'aucun enclos ne reste vide.

**Erreur fréquente.** Compter les surjections en choisissant d'abord un animal pour chaque enclos, puis en plaçant les autres librement : $3!\\dbinom n3 3^{n-3}$ compte plusieurs fois la même répartition. Pour $n = 4$, on trouverait $72$ au lieu de $36$.`
    }
  ],
  "veto-02": [
    {
      id: "veto-02-ds-01",
      title: "Deux écritures d'un même produit",
      difficulty: 1,
      points: 4,
      statement: `On pose $z = \\sqrt 3 + i$ et $w = 1 + i$.

1. Déterminer le module et un argument de $z$ et de $w$. Écrire $z$ et $w$ sous forme exponentielle.
2. Écrire le produit $zw$ sous forme algébrique, puis sous forme exponentielle.
3. En déduire les valeurs exactes de $\\cos\\dfrac{5\\pi}{12}$ et de $\\sin\\dfrac{5\\pi}{12}$.
4. Calculer $z^6$ et $w^8$.
5. Pour quels entiers naturels $n$ le nombre $z^n$ est-il réel ?`,
      solution: `**1.** $|z| = \\sqrt{3 + 1} = 2$ et $z = 2\\left(\\dfrac{\\sqrt 3}{2} + \\dfrac i2\\right)$ : un argument est $\\dfrac{\\pi}{6}$. Donc $z = 2e^{i\\pi/6}$.
$|w| = \\sqrt 2$ et $w = \\sqrt 2\\left(\\dfrac{\\sqrt 2}{2} + i\\dfrac{\\sqrt 2}{2}\\right)$ : un argument est $\\dfrac{\\pi}{4}$. Donc $w = \\sqrt 2\\,e^{i\\pi/4}$.

**2.** Forme algébrique : $zw = (\\sqrt 3 + i)(1 + i) = \\sqrt 3 + i\\sqrt 3 + i - 1 = (\\sqrt 3 - 1) + i(\\sqrt 3 + 1)$.
Forme exponentielle : on multiplie les modules et on additionne les arguments. Comme $\\dfrac{\\pi}{6} + \\dfrac{\\pi}{4} = \\dfrac{5\\pi}{12}$, on a $zw = 2\\sqrt 2\\,e^{5i\\pi/12}$.

**3.** On identifie les parties réelles, puis les parties imaginaires :
$$\\cos\\frac{5\\pi}{12} = \\frac{\\sqrt 3 - 1}{2\\sqrt 2} = \\frac{\\sqrt 6 - \\sqrt 2}{4}$$
$$\\sin\\frac{5\\pi}{12} = \\frac{\\sqrt 3 + 1}{2\\sqrt 2} = \\frac{\\sqrt 6 + \\sqrt 2}{4}$$
Contrôle : la somme des carrés vaut $\\dfrac{(8 - 2\\sqrt{12}) + (8 + 2\\sqrt{12})}{16} = 1$.

**4.** $z^6 = 2^6e^{6i\\pi/6} = 64e^{i\\pi} = -64$ et $w^8 = (\\sqrt 2)^8e^{8i\\pi/4} = 16e^{2i\\pi} = 16$.

**5.** $z^n = 2^ne^{in\\pi/6}$ a pour partie imaginaire $2^n\\sin\\dfrac{n\\pi}{6}$. Elle est nulle si et seulement si $\\dfrac{n\\pi}{6}$ est un multiple entier de $\\pi$, c'est-à-dire si et seulement si $n$ est un multiple de $6$.

**Erreur fréquente.** Développer $(\\sqrt 3 + i)^6$ : c'est long et risqué. La forme exponentielle est faite pour les puissances.`
    },
    {
      id: "veto-02-ds-02",
      title: "Linéariser pour intégrer",
      difficulty: 2,
      points: 5,
      statement: `1. À l'aide des formules d'Euler, démontrer que, pour tout réel $x$ :
$$\\cos^4 x = \\frac{\\cos(4x) + 4\\cos(2x) + 3}{8}.$$
2. Vérifier cette égalité pour $x = 0$ et pour $x = \\dfrac{\\pi}{2}$.
3. Calculer $I = \\displaystyle\\int_0^{\\pi/2} \\cos^4 x\\,dx$.
4. À l'aide du changement de variable $t = \\dfrac{\\pi}{2} - x$, démontrer que $\\displaystyle\\int_0^{\\pi/2} \\sin^4 x\\,dx = I$.
5. On pose $J = \\displaystyle\\int_0^{\\pi/2} \\cos^2 x\\,\\sin^2 x\\,dx$. En développant $(\\cos^2 x + \\sin^2 x)^2$, calculer $J$ sans nouvelle linéarisation.`,
      solution: `**1.** D'après une formule d'Euler, $\\cos x = \\dfrac{e^{ix} + e^{-ix}}{2}$. La formule du binôme donne
$$\\cos^4 x = \\frac{1}{16}\\left(e^{4ix} + 4e^{2ix} + 6 + 4e^{-2ix} + e^{-4ix}\\right).$$
On regroupe les exponentielles conjuguées : $e^{4ix} + e^{-4ix} = 2\\cos(4x)$ et $e^{2ix} + e^{-2ix} = 2\\cos(2x)$. Donc
$$\\cos^4 x = \\frac{2\\cos(4x) + 8\\cos(2x) + 6}{16} = \\frac{\\cos(4x) + 4\\cos(2x) + 3}{8}.$$

**2.** Pour $x = 0$ : $\\dfrac{1 + 4 + 3}{8} = 1 = \\cos^4 0$. Pour $x = \\dfrac{\\pi}{2}$ : $\\dfrac{1 - 4 + 3}{8} = 0 = \\cos^4\\dfrac{\\pi}{2}$.

**3.** La fonction est continue sur le segment $\\left[0 ; \\dfrac{\\pi}{2}\\right]$, et une primitive est immédiate :
$$I = \\frac18\\left[\\frac{\\sin(4x)}{4} + 2\\sin(2x) + 3x\\right]_0^{\\pi/2} = \\frac18 \\times \\frac{3\\pi}{2} = \\frac{3\\pi}{16}.$$

**4.** On pose $t = \\dfrac{\\pi}{2} - x$, de classe $C^1$, avec $dt = -dx$. Quand $x$ va de $0$ à $\\dfrac{\\pi}{2}$, $t$ va de $\\dfrac{\\pi}{2}$ à $0$. De plus $\\sin x = \\sin\\left(\\dfrac{\\pi}{2} - t\\right) = \\cos t$. Donc
$$\\int_0^{\\pi/2} \\sin^4 x\\,dx = \\int_{\\pi/2}^{0} \\cos^4 t \\times (-1)\\,dt = \\int_0^{\\pi/2} \\cos^4 t\\,dt = I.$$

**5.** Pour tout réel $x$, $1 = (\\cos^2 x + \\sin^2 x)^2 = \\cos^4 x + 2\\cos^2 x\\sin^2 x + \\sin^4 x$. On intègre sur $\\left[0 ; \\dfrac{\\pi}{2}\\right]$, par linéarité :
$$\\frac{\\pi}{2} = I + 2J + I, \\quad \\text{donc} \\quad J = \\frac{\\pi}{4} - \\frac{3\\pi}{16} = \\frac{\\pi}{16}.$$
Contrôle : $J > 0$, ce qui est attendu pour une fonction continue, positive et non nulle.

**Erreur fréquente.** Dans le changement de variable, oublier le signe de $dt = -dx$ ou l'échange des bornes.`
    },
    {
      id: "veto-02-ds-03",
      title: "Température d'une vache au cours de la journée",
      difficulty: 3,
      points: 6,
      statement: `La température (en °C) d'une vache en bonne santé varie au cours de la journée. On la modélise, $t$ heures après minuit, par
$$T(t) = 38{,}5 - \\frac14\\cos\\left(\\frac{\\pi t}{12}\\right) - \\frac{\\sqrt 3}{4}\\sin\\left(\\frac{\\pi t}{12}\\right).$$

1. Quelle est la période de $T$ ?
2. Déterminer un réel $\\varphi$ de $[0 ; 2\\pi]$ tel que, pour tout $t$, $T(t) = 38{,}5 + \\dfrac12\\cos\\left(\\dfrac{\\pi t}{12} - \\varphi\\right)$.
3. En déduire la température maximale, la température minimale, et les heures où elles sont atteintes.
4. Pendant quelle partie de la journée la température est-elle supérieure ou égale à $38{,}75$ °C ?
5. Un capteur relève la température $n$ fois par jour, à intervalles réguliers, à partir de minuit. La fonction T est supposée programmée. Compléter la fonction suivante, qui doit renvoyer l'heure du relevé le plus élevé. Quelle heure obtient-on pour $n = 24$ ? Obtient-on toujours l'heure du maximum réel ?
\`\`\`python
def heure_max(n):
    t_max = 0
    for k in range(n):
        t = 24 * k / n
        if ...... :
            t_max = t
    return t_max
\`\`\`
6. Pour une seconde vache, on a $T_2(t) = 38{,}5 + \\dfrac12\\cos\\left(\\dfrac{\\pi t}{12} - \\dfrac{5\\pi}{3}\\right)$. À l'aide des nombres complexes, démontrer que $T(t) - T_2(t) = -\\dfrac12\\cos\\left(\\dfrac{\\pi t}{12}\\right)$. Quel est le plus grand écart entre les deux températures ?`,
      solution: `**1.** Les fonctions $t \\mapsto \\cos\\dfrac{\\pi t}{12}$ et $t \\mapsto \\sin\\dfrac{\\pi t}{12}$ ont pour période $\\dfrac{2\\pi}{\\pi/12} = 24$. La période de $T$ est $24$ heures.

**2.** On a $\\cos\\left(\\dfrac{\\pi t}{12} - \\varphi\\right) = \\cos\\varphi\\cos\\dfrac{\\pi t}{12} + \\sin\\varphi\\sin\\dfrac{\\pi t}{12}$. Il suffit donc que $\\dfrac12\\cos\\varphi = -\\dfrac14$ et $\\dfrac12\\sin\\varphi = -\\dfrac{\\sqrt 3}{4}$, soit
$$\\cos\\varphi = -\\frac12 \\quad \\text{et} \\quad \\sin\\varphi = -\\frac{\\sqrt 3}{2}.$$
Le réel $\\varphi = \\dfrac{4\\pi}{3}$ convient.

**3.** Le cosinus varie entre $-1$ et $1$ : $T$ varie entre $38$ et $39$.
Le maximum, $39$ °C, est atteint quand $\\dfrac{\\pi t}{12} = \\dfrac{4\\pi}{3}$, soit $t = 16$ : à $16$ h.
Le minimum, $38$ °C, est atteint une demi-période plus tôt, à $4$ h.

**4.** $T(t) \\ge 38{,}75 \\iff \\cos\\left(\\dfrac{\\pi t}{12} - \\dfrac{4\\pi}{3}\\right) \\ge \\dfrac12$.
Pour $t \\in [0 ; 24]$, l'angle $\\dfrac{\\pi t}{12} - \\dfrac{4\\pi}{3}$ décrit $\\left[-\\dfrac{4\\pi}{3} ; \\dfrac{2\\pi}{3}\\right]$. Sur cet intervalle, le cosinus est supérieur ou égal à $\\dfrac12$ si et seulement si l'angle est dans $\\left[-\\dfrac{\\pi}{3} ; \\dfrac{\\pi}{3}\\right]$. Donc
$$\\pi \\le \\frac{\\pi t}{12} \\le \\frac{5\\pi}{3}, \\quad \\text{soit} \\quad 12 \\le t \\le 20.$$
La température est d'au moins $38{,}75$ °C de midi à $20$ h.

**5.** On retient l'heure $t$ si le relevé dépasse le meilleur relevé précédent :
\`\`\`python
        if T(t) > T(t_max):
\`\`\`
Pour $n = 24$, les relevés ont lieu à chaque heure entière. L'heure $16$ en fait partie, et la fonction renvoie $16$.
En général, le maximum réel peut tomber entre deux relevés. Pour $n = 4$, les relevés sont faits à $0$ h, $6$ h, $12$ h et $18$ h : le plus élevé est celui de $18$ h, et la fonction renvoie $18$.

**6.** On pose $u = e^{i\\pi t/12}$. Alors $T(t) - T_2(t)$ est la partie réelle de
$$\\frac12u\\left(e^{-4i\\pi/3} - e^{-5i\\pi/3}\\right).$$
Or $e^{-4i\\pi/3} = -\\dfrac12 + i\\dfrac{\\sqrt 3}{2}$ et $e^{-5i\\pi/3} = \\dfrac12 + i\\dfrac{\\sqrt 3}{2}$. Leur différence est $-1$. Donc
$$T(t) - T_2(t) = \\text{Re}\\left(-\\frac12e^{i\\pi t/12}\\right) = -\\frac12\\cos\\left(\\frac{\\pi t}{12}\\right).$$
Le plus grand écart est $0{,}5$ °C. Il est atteint à midi, où la première vache est la plus chaude, et à minuit, où c'est la seconde.

**Erreur fréquente.** Donner $\\varphi = \\arctan\\sqrt 3 = \\dfrac{\\pi}{3}$ : la tangente est bonne, mais le cosinus et le sinus sont négatifs. Il faut placer l'angle sur le cercle.`
    },
    {
      id: "veto-02-ds-04",
      title: "Un polynôme de degré 4 à racine double",
      difficulty: 3,
      points: 7,
      statement: `On considère le polynôme $P = X^4 + 2X^2 - 8X + 5$.

1. Vérifier que $1$ est racine de $P$ et de $P'$. Que peut-on en déduire ?
2. Déterminer un polynôme $Q$ tel que $P = (X-1)^2Q$. Quel est l'ordre de multiplicité de la racine $1$ ?
3. Déterminer toutes les racines complexes de $P$, puis factoriser $P$ dans $\\mathbb{C}[X]$.
4. a) Étudier le signe de $P(x)$ pour $x$ réel.
   b) En déduire que, pour tout $t > 0$, $t^3 + 2t + \\dfrac5t \\ge 8$. Pour quelle valeur de $t$ y a-t-il égalité ?
5. Soit $A = \\begin{pmatrix} 1 & -4 \\\\ 2 & -3 \\end{pmatrix}$. Démontrer que les valeurs propres complexes de $A$ sont racines de $P$. La matrice $A$ est-elle diagonalisable dans $\\mathcal M_2(\\mathbb{C})$ ? Dans $\\mathcal M_2(\\mathbb{R})$ ?
6. Déterminer la fonction $y$ deux fois dérivable sur $\\mathbb{R}$ telle que $y'' + 2y' + 5y = 0$, $y(0) = 0$ et $y'(0) = 2$.`,
      solution: `**1.** $P(1) = 1 + 2 - 8 + 5 = 0$. De plus $P' = 4X^3 + 4X - 8$, donc $P'(1) = 0$. La racine $1$ est donc multiple : son ordre est au moins $2$, et on peut factoriser $P$ par $(X-1)^2$.

**2.** $(X-1)^2 = X^2 - 2X + 1$. On cherche $Q = X^2 + bX + c$, car le coefficient dominant de $P$ est $1$. On développe :
$$(X^2 - 2X + 1)(X^2 + bX + c) = X^4 + (b-2)X^3 + (c - 2b + 1)X^2 + (b - 2c)X + c.$$
On identifie : $b - 2 = 0$ et $c = 5$. On contrôle les deux autres coefficients : $c - 2b + 1 = 5 - 4 + 1 = 2$ et $b - 2c = 2 - 10 = -8$. Donc $Q = X^2 + 2X + 5$.
Comme $Q(1) = 8 \\neq 0$, la racine $1$ est d'ordre exactement $2$.

**3.** Le discriminant de $Q$ est $4 - 20 = -16$. Ses racines sont $\\dfrac{-2 \\pm 4i}{2} = -1 \\pm 2i$. Les racines de $P$ sont $1$ (double), $-1 + 2i$ et $-1 - 2i$. Donc
$$P = (X-1)^2(X + 1 - 2i)(X + 1 + 2i).$$

**4. a)** Pour $x$ réel, $x^2 + 2x + 5 = (x+1)^2 + 4 > 0$ et $(x-1)^2 \\ge 0$. Donc $P(x) \\ge 0$, avec égalité si et seulement si $x = 1$.

**b)** Pour $t > 0$, $P(t) \\ge 0$ s'écrit $t^4 + 2t^2 + 5 \\ge 8t$. On divise par $t > 0$ : $t^3 + 2t + \\dfrac5t \\ge 8$. Il y a égalité si et seulement si $t = 1$.

**5.** $\\lambda$ est valeur propre de $A$ si et seulement si $(1 - \\lambda)(-3 - \\lambda) + 8 = 0$, soit $\\lambda^2 + 2\\lambda + 5 = 0$. C'est l'équation $Q(\\lambda) = 0$ : les valeurs propres complexes de $A$ sont $-1 \\pm 2i$, racines de $P$.
Dans $\\mathcal M_2(\\mathbb{C})$, $A$ est de taille $2$ et a deux valeurs propres distinctes : elle est diagonalisable.
Dans $\\mathcal M_2(\\mathbb{R})$, elle n'a aucune valeur propre : elle n'est pas diagonalisable.

**6.** L'équation caractéristique est $r^2 + 2r + 5 = 0$, de racines $-1 \\pm 2i$. Les solutions sont
$$y(t) = e^{-t}\\left(\\lambda\\cos(2t) + \\mu\\sin(2t)\\right).$$
$y(0) = \\lambda = 0$. Alors $y(t) = \\mu e^{-t}\\sin(2t)$ et $y'(t) = \\mu e^{-t}\\left(2\\cos(2t) - \\sin(2t)\\right)$, donc $y'(0) = 2\\mu = 2$ et $\\mu = 1$. L'unique solution est $y(t) = e^{-t}\\sin(2t)$.

**Erreur fréquente.** Conclure que la racine est double dès que $P(1) = P'(1) = 0$. Ces égalités prouvent seulement que l'ordre est **au moins** $2$.`
    },
    {
      id: "veto-02-ds-05",
      title: "Exprimer cos(nθ) avec cos θ",
      difficulty: 4,
      points: 8,
      statement: `On définit une suite de polynômes par $T_0 = 1$, $T_1 = X$ et, pour tout $n \\in \\mathbb{N}$, $T_{n+2} = 2XT_{n+1} - T_n$.

1. Calculer $T_2$, $T_3$ et $T_4$.
2. Démontrer que, pour tout $n \\ge 1$, $T_n$ est de degré $n$ et a pour coefficient dominant $2^{n-1}$.
3. a) Pour $a$ et $b$ réels, exprimer $\\cos(a + b) + \\cos(a - b)$ à l'aide de $\\cos a$ et de $\\cos b$.
   b) Démontrer que, pour tout $n \\in \\mathbb{N}$ et tout réel $\\theta$, $T_n(\\cos\\theta) = \\cos(n\\theta)$.
4. Soit $n \\ge 1$. Pour $k$ entier de $0$ à $n-1$, on pose $x_k = \\cos\\left(\\dfrac{(2k+1)\\pi}{2n}\\right)$.
   a) Démontrer que $x_0, x_1, \\dots, x_{n-1}$ sont $n$ racines distinctes de $T_n$.
   b) En déduire la factorisation de $T_n$ dans $\\mathbb{R}[X]$.
5. En résolvant l'équation $T_4(x) = 0$, déterminer la valeur exacte de $\\cos\\dfrac{\\pi}{8}$.
6. Soit $n \\ge 1$. Déterminer le maximum de $|T_n(x)|$ quand $x$ décrit $[-1 ; 1]$. En combien de points est-il atteint ?`,
      solution: `**1.** $T_2 = 2X^2 - 1$ ; $T_3 = 2X(2X^2 - 1) - X = 4X^3 - 3X$ ; $T_4 = 2X(4X^3 - 3X) - (2X^2 - 1) = 8X^4 - 8X^2 + 1$.

**2.** Pour $n \\ge 1$, soit $H(n)$ : « $T_n$ est de degré $n$, de coefficient dominant $2^{n-1}$ ». La relation utilise les deux rangs précédents : la récurrence porte sur deux rangs.

*Initialisation.* $T_1 = X$ et $T_2 = 2X^2 - 1$ : $H(1)$ et $H(2)$ sont vraies.

*Hérédité.* Soit $n \\ge 1$ tel que $H(n)$ et $H(n+1)$ soient vraies. Alors $2XT_{n+1}$ est de degré $n + 2$, de coefficient dominant $2 \\times 2^n = 2^{n+1}$. Comme $T_n$ est de degré $n < n + 2$, il ne modifie pas ce terme. Donc $H(n+2)$ est vraie.

*Conclusion.* $H(n)$ est vraie pour tout $n \\ge 1$.

**3. a)** On additionne les formules d'addition : $\\cos(a+b) + \\cos(a-b) = 2\\cos a\\cos b$.

**b)** Soit $\\theta$ réel. Au rang $0$ : $T_0(\\cos\\theta) = 1 = \\cos 0$. Au rang $1$ : $T_1(\\cos\\theta) = \\cos\\theta$.
Soit $n \\in \\mathbb{N}$ tel que l'égalité soit vraie aux rangs $n$ et $n + 1$. Alors
$$T_{n+2}(\\cos\\theta) = 2\\cos\\theta\\cos((n+1)\\theta) - \\cos(n\\theta).$$
La question a), avec $a = (n+1)\\theta$ et $b = \\theta$, donne $2\\cos\\theta\\cos((n+1)\\theta) = \\cos((n+2)\\theta) + \\cos(n\\theta)$. Il reste $T_{n+2}(\\cos\\theta) = \\cos((n+2)\\theta)$. L'égalité est donc vraie pour tout $n$.

**4. a)** Pour $\\theta_k = \\dfrac{(2k+1)\\pi}{2n}$, $T_n(x_k) = \\cos(n\\theta_k) = \\cos\\left(k\\pi + \\dfrac{\\pi}{2}\\right) = 0$. Donc $x_k$ est racine de $T_n$.
De plus, $0 < \\theta_0 < \\theta_1 < \\dots < \\theta_{n-1} = \\dfrac{(2n-1)\\pi}{2n} < \\pi$, et le cosinus est strictement décroissant sur $[0 ; \\pi]$. Les $x_k$ sont donc deux à deux distincts.

**b)** $T_n$ est de degré $n$ : il a au plus $n$ racines distinctes. On les a donc toutes, et elles sont simples. Avec le coefficient dominant :
$$T_n = 2^{n-1}\\prod_{k=0}^{n-1}(X - x_k).$$

**5.** Les racines de $T_4$ sont les $\\cos\\dfrac{(2k+1)\\pi}{8}$ pour $k$ de $0$ à $3$. La plus grande est $x_0 = \\cos\\dfrac{\\pi}{8}$.
On pose $u = x^2$. L'équation $8u^2 - 8u + 1 = 0$ a pour discriminant $64 - 32 = 32$, donc $u = \\dfrac{8 \\pm 4\\sqrt 2}{16} = \\dfrac{2 \\pm \\sqrt 2}{4}$. La plus grande racine de $T_4$ est positive et correspond à la plus grande valeur de $u$ :
$$\\cos\\frac{\\pi}{8} = \\frac{\\sqrt{2 + \\sqrt 2}}{2}.$$

**6.** Tout $x \\in [-1 ; 1]$ s'écrit $x = \\cos\\theta$ avec un unique $\\theta \\in [0 ; \\pi]$. Alors $|T_n(x)| = |\\cos(n\\theta)| \\le 1$, et $T_n(1) = \\cos 0 = 1$ : le maximum vaut $1$.
Il est atteint quand $n\\theta$ est un multiple entier de $\\pi$, soit $\\theta = \\dfrac{j\\pi}{n}$ avec $j$ entier de $0$ à $n$. Cela donne $n + 1$ points distincts, les $\\cos\\dfrac{j\\pi}{n}$.

**Erreur fréquente.** À la question 4, montrer que les $x_k$ sont racines sans prouver qu'elles sont **distinctes** : on ne pourrait pas conclure qu'on les a toutes.`
    }
  ],
  "veto-03": [
    {
      id: "veto-03-ds-01",
      title: "Une colonie de chauves-souris",
      difficulty: 1,
      points: 4,
      statement: `Une colonie compte $50$ chauves-souris. Chaque année, $20\\,\\%$ des individus meurent ou quittent le site, puis $30$ nouveaux individus s'y installent. On note $u_n$ l'effectif modélisé au bout de $n$ années : $u_0 = 50$ et $u_{n+1} = 0{,}8u_n + 30$.

1. Calculer $u_1$ et $u_2$.
2. a) Déterminer le réel $\\ell$ tel que $\\ell = 0{,}8\\ell + 30$.
   b) On pose $v_n = u_n - \\ell$. Démontrer que la suite $(v_n)$ est géométrique. En déduire $u_n$ en fonction de $n$.
3. Étudier le sens de variation et la limite de $(u_n)$. Interpréter.
4. Compléter la fonction suivante, qui doit renvoyer le premier entier $n$ tel que $u_n > 120$.
\`\`\`python
def premier_rang():
    u = 50
    n = 0
    while ...... :
        u = ......
        n = n + 1
    return n
\`\`\`
5. Déterminer par le calcul la valeur renvoyée. On donne $0{,}8^5 = 0{,}32768$.`,
      solution: `**1.** $u_1 = 0{,}8 \\times 50 + 30 = 70$ et $u_2 = 0{,}8 \\times 70 + 30 = 86$.

**2. a)** $\\ell = 0{,}8\\ell + 30 \\iff 0{,}2\\ell = 30 \\iff \\ell = 150$.

**b)** $v_{n+1} = u_{n+1} - 150 = 0{,}8u_n + 30 - 150 = 0{,}8u_n - 120 = 0{,}8(u_n - 150) = 0{,}8v_n$.
La suite $(v_n)$ est géométrique de raison $0{,}8$ et de premier terme $v_0 = 50 - 150 = -100$. Donc $v_n = -100 \\times 0{,}8^n$ et $u_n = 150 - 100 \\times 0{,}8^n$.

**3.** La suite $(0{,}8^n)$ est strictement décroissante, donc $(u_n)$ est strictement croissante. Comme $-1 < 0{,}8 < 1$, $0{,}8^n \\to 0$ et $u_n \\to 150$.
La colonie grandit chaque année et se stabilise vers $150$ individus : à ce niveau, les $20\\,\\%$ de départs, soit $30$ individus, sont exactement compensés par les arrivées.

**4.** On continue **tant que** le seuil n'est pas dépassé :
\`\`\`python
    while u <= 120:
        u = 0.8 * u + 30
        n = n + 1
\`\`\`

**5.** $u_n > 120 \\iff 100 \\times 0{,}8^n < 30 \\iff 0{,}8^n < 0{,}3$.
Or $0{,}8^5 = 0{,}32768 > 0{,}3$ et $0{,}8^6 = 0{,}8 \\times 0{,}32768 \\approx 0{,}262 < 0{,}3$. La suite $(0{,}8^n)$ est décroissante, donc le premier rang est $n = 6$. La fonction renvoie $6$.

**Erreur fréquente.** Écrire « while u > 120 » : la condition est fausse dès le départ, la boucle n'est jamais exécutée et la fonction renvoie $0$.`
    },
    {
      id: "veto-03-ds-02",
      title: "Nature et somme de quelques séries",
      difficulty: 2,
      points: 5,
      statement: `1. Déterminer la nature de chacune des séries suivantes, en citant le critère utilisé.
   a) $\\displaystyle\\sum_{n \\ge 0} \\frac{n+2}{n^3+1}$
   b) $\\displaystyle\\sum_{n \\ge 0} \\frac{n}{2n+1}$
   c) $\\displaystyle\\sum_{n \\ge 0} \\frac{(-1)^n}{n^2+3}$
   d) $\\displaystyle\\sum_{n \\ge 1} \\frac{1}{n + \\sqrt n}$
2. On considère la série de terme général $u_n = \\dfrac{n^2}{3^n}$, pour $n \\ge 0$.
   a) Vérifier que $n^2 = n(n-1) + n$.
   b) En déduire que la série $\\sum u_n$ converge, et calculer sa somme.
3. Démontrer que la série $\\displaystyle\\sum_{n \\ge 0} \\frac{2^n + n}{n!}$ converge, et calculer sa somme.`,
      solution: `**1. a)** Le terme général est positif et $\\dfrac{n+2}{n^3+1} \\sim \\dfrac{n}{n^3} = \\dfrac{1}{n^2}$. La série $\\sum\\dfrac{1}{n^2}$ converge. Par le critère d'équivalence pour les séries à termes positifs, la série converge.

**b)** $\\dfrac{n}{2n+1} \\to \\dfrac12 \\neq 0$ : le terme général ne tend pas vers $0$. La série diverge grossièrement.

**c)** Le signe du terme général varie : on étudie sa valeur absolue. Pour $n \\ge 1$, $0 \\le \\left|\\dfrac{(-1)^n}{n^2+3}\\right| \\le \\dfrac{1}{n^2}$. Par comparaison, $\\sum\\dfrac{1}{n^2+3}$ converge. La série converge absolument, donc elle converge.

**d)** Le terme général est positif et $\\dfrac{1}{n + \\sqrt n} \\sim \\dfrac1n$, car $\\dfrac{n + \\sqrt n}{n} = 1 + \\dfrac{1}{\\sqrt n} \\to 1$. La série harmonique diverge, donc la série diverge.

**2. a)** $n(n-1) + n = n^2 - n + n = n^2$.

**b)** Avec $q = \\dfrac13$, on a $|q| < 1$ et
$$u_n = n(n-1)q^n + nq^n = q^2 \\times n(n-1)q^{n-2} + q \\times nq^{n-1}.$$
Les séries de référence $\\sum n(n-1)q^{n-2}$ et $\\sum nq^{n-1}$ convergent. Une combinaison linéaire de séries convergentes converge, donc $\\sum u_n$ converge et
$$\\sum_{n=0}^{+\\infty} u_n = q^2 \\times \\frac{2}{(1-q)^3} + q \\times \\frac{1}{(1-q)^2} = \\frac19 \\times \\frac{2}{8/27} + \\frac13 \\times \\frac{1}{4/9}.$$
On trouve $\\dfrac34 + \\dfrac34 = \\dfrac32$.

**3.** Pour tout réel $x$, $\\sum\\dfrac{x^n}{n!}$ converge, de somme $e^x$. Pour $x = 2$, la somme est $e^2$.
Pour $n \\ge 1$, $\\dfrac{n}{n!} = \\dfrac{1}{(n-1)!}$, et le terme $n = 0$ est nul. Avec $j = n - 1$, $\\displaystyle\\sum_{n=1}^{+\\infty}\\frac{1}{(n-1)!} = \\sum_{j=0}^{+\\infty}\\frac{1}{j!} = e$.
Les deux séries convergent, donc la série étudiée converge et sa somme est $e^2 + e$.

**Erreur fréquente.** À la question 1. c), appliquer directement un critère d'équivalence. Ce critère exige des termes positifs à partir d'un certain rang : on passe d'abord à la valeur absolue.`
    },
    {
      id: "veto-03-ds-03",
      title: "Une suite qui tourne autour de sa limite",
      difficulty: 3,
      points: 6,
      statement: `On pose $f(x) = \\dfrac{2}{1+x}$ pour $x \\ge 0$. La suite $(u_n)$ est définie par $u_0 = 0$ et $u_{n+1} = f(u_n)$.

<svg class="geo-svg-figure" viewBox="0 0 380 330" width="380" height="330" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe décroissante de la fonction f, qui à x associe 2 divisé par 1 plus x, et droite d'équation y égale x. Elles se coupent au point d'abscisse 1. La ligne brisée construite à partir de u0 égal à 0 passe par u1 égal à 2, puis tourne autour de ce point en s'en rapprochant." xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="300" x2="367" y2="300" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="376,300 367,304.5 367,295.5" fill="var(--text-muted, #64748b)"/><line x1="40" y1="304" x2="40" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="40,4 44.5,13 35.5,13" fill="var(--text-muted, #64748b)"/><line x1="40" y1="297" x2="40" y2="303" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="40" y="318" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">u₀</text><line x1="320" y1="297" x2="320" y2="303" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="320" y="318" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">u₁</text><line x1="180" y1="297" x2="180" y2="303" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="180" y="318" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1</text><line x1="37" y1="176.5" x2="43" y2="176.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="181" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">1</text><line x1="37" y1="53" x2="43" y2="53" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="57.5" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">2</text><polyline points="40,300 43.9,296.6 47.7,293.2 51.6,289.8 55.4,286.4 59.3,283 63.1,279.6 67,276.2 70.8,272.8 74.7,269.4 78.5,266 82.4,262.6 86.2,259.3 90.1,255.9 93.9,252.5 97.8,249.1 101.6,245.7 105.5,242.3 109.3,238.9 113.2,235.5 117,232.1 120.9,228.7 124.7,225.3 128.6,221.9 132.4,218.5 136.3,215.1 140.1,211.7 144,208.3 147.8,204.9 151.7,201.5 155.5,198.1 159.4,194.7 163.2,191.3 167.1,187.9 170.9,184.5 174.8,181.2 178.6,177.8 182.5,174.4 186.3,171 190.2,167.6 194,164.2 197.9,160.8 201.7,157.4 205.6,154 209.4,150.6 213.3,147.2 217.1,143.8 221,140.4 224.8,137 228.7,133.6 232.5,130.2 236.4,126.8 240.2,123.4 244.1,120 247.9,116.6 251.8,113.2 255.6,109.8 259.5,106.4 263.3,103.1 267.2,99.7 271,96.3 274.9,92.9 278.7,89.5 282.6,86.1 286.4,82.7 290.3,79.3 294.1,75.9 298,72.5 301.8,69.1 305.7,65.7 309.5,62.3 313.4,58.9 317.2,55.5 321.1,52.1 324.9,48.7 328.8,45.3 332.6,41.9 336.5,38.5 340.3,35.1 344.2,31.7 348,28.3" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-linejoin="round"/><polyline points="40,53 43.9,59.7 47.7,65.9 51.6,71.9 55.4,77.5 59.3,82.9 63.1,88 67,92.9 70.8,97.6 74.7,102 78.5,106.3 82.4,110.4 86.2,114.3 90.1,118.1 93.9,121.7 97.8,125.2 101.6,128.5 105.5,131.7 109.3,134.8 113.2,137.8 117,140.7 120.9,143.5 124.7,146.1 128.6,148.7 132.4,151.2 136.3,153.7 140.1,156 144,158.3 147.8,160.5 151.7,162.6 155.5,164.7 159.4,166.7 163.2,168.6 167.1,170.5 170.9,172.4 174.8,174.2 178.6,175.9 182.5,177.6 186.3,179.2 190.2,180.8 194,182.4 197.9,183.9 201.7,185.4 205.6,186.8 209.4,188.3 213.3,189.6 217.1,191 221,192.3 224.8,193.6 228.7,194.8 232.5,196 236.4,197.2 240.2,198.4 244.1,199.5 247.9,200.6 251.8,201.7 255.6,202.8 259.5,203.8 263.3,204.8 267.2,205.8 271,206.8 274.9,207.8 278.7,208.7 282.6,209.6 286.4,210.5 290.3,211.4 294.1,212.3 298,213.1 301.8,214 305.7,214.8 309.5,215.6 313.4,216.4 317.2,217.1 321.1,217.9 324.9,218.6 328.8,219.4 332.6,220.1 336.5,220.8 340.3,221.5 344.2,222.2 348,222.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><polyline points="40,300 40,53 320,53 320,217.7 133.3,217.7 133.3,151.8 208,151.8 208,187.7 167.3,187.7 167.3,170.6 186.7,170.6 186.7,179.4 176.7,179.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="180" cy="176.5" r="4.5" fill="var(--fig-vert, #047857)"/><text x="336.8" y="23.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">y = x</text><text x="82" y="80.2" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-style="italic">f</text></svg>

1. a) Étudier le sens de variation de $f$ sur $[0 ; 2]$. Démontrer que, si $x \\in [0 ; 2]$, alors $f(x) \\in [0 ; 2]$.
   b) En déduire que $u_n \\in [0 ; 2]$ pour tout $n$.
2. Résoudre l'équation $f(x) = x$ sur $[0 ; 2]$. Si la suite converge, quelle est sa limite ?
3. On pose $v_n = \\dfrac{u_n - 1}{u_n + 2}$. Démontrer que $(v_n)$ est géométrique, puis exprimer $v_n$ en fonction de $n$.
4. Exprimer $u_n$ en fonction de $v_n$. En déduire que $(u_n)$ converge et donner sa limite.
5. a) Quel est le signe de $u_n - 1$ selon la parité de $n$ ? Faire le lien avec la figure.
   b) Démontrer que, pour tout $n$, $|u_n - 1| \\le \\dfrac{1}{2^{n-1}}$.
   c) Déterminer un rang à partir duquel $u_n$ est une valeur approchée de $1$ à $10^{-3}$ près.`,
      solution: `**1. a)** Sur $[0 ; 2]$, $x \\mapsto 1 + x$ est strictement croissante et strictement positive, donc $f$ est strictement décroissante. Pour $0 \\le x \\le 2$ : $f(2) \\le f(x) \\le f(0)$, soit $\\dfrac23 \\le f(x) \\le 2$. Donc $f(x) \\in [0 ; 2]$.

**b)** Par récurrence. $u_0 = 0 \\in [0 ; 2]$. Si $u_n \\in [0 ; 2]$, alors $u_{n+1} = f(u_n) \\in [0 ; 2]$ d'après a). La propriété est vraie pour tout $n$.

**2.** Pour $x \\in [0 ; 2]$ : $f(x) = x \\iff x^2 + x - 2 = 0 \\iff (x-1)(x+2) = 0 \\iff x = 1$.
Si $(u_n)$ converge vers $\\ell$, alors $\\ell \\in [0 ; 2]$ par passage à la limite dans l'encadrement. Comme $f$ est continue sur $[0 ; 2]$, on a $f(\\ell) = \\ell$, donc $\\ell = 1$. À ce stade, la convergence n'est pas prouvée.

**3.** Le quotient est bien défini, car $u_n + 2 > 0$. On calcule :
$$u_{n+1} - 1 = \\frac{2 - 1 - u_n}{1 + u_n} = \\frac{1 - u_n}{1 + u_n} \\qquad u_{n+1} + 2 = \\frac{2 + 2 + 2u_n}{1 + u_n} = \\frac{2(u_n + 2)}{1 + u_n}$$
Donc $v_{n+1} = \\dfrac{1 - u_n}{2(u_n + 2)} = -\\dfrac12v_n$. La suite $(v_n)$ est géométrique de raison $-\\dfrac12$, avec $v_0 = -\\dfrac12$. Ainsi $v_n = \\left(-\\dfrac12\\right)^{n+1}$.

**4.** $v_n(u_n + 2) = u_n - 1 \\iff u_n(1 - v_n) = 1 + 2v_n$. Comme $|v_n| \\le \\dfrac12$, on a $1 - v_n \\neq 0$ et
$$u_n = \\frac{1 + 2v_n}{1 - v_n}.$$
Or $v_n \\to 0$, car $\\left|-\\dfrac12\\right| < 1$. Donc $(u_n)$ converge vers $1$.

**5. a)** $u_n + 2 > 0$, donc $u_n - 1$ a le signe de $v_n = \\left(-\\dfrac12\\right)^{n+1}$ : négatif si $n$ est pair, positif si $n$ est impair. Les termes passent alternativement d'un côté à l'autre de $1$ : c'est la spirale de la figure.

**b)** $u_n - 1 = \\dfrac{1 + 2v_n - 1 + v_n}{1 - v_n} = \\dfrac{3v_n}{1 - v_n}$.
De plus, $v_n \\le \\dfrac14$ pour tout $n$ : c'est clair si $n$ est pair, car $v_n < 0$ ; si $n$ est impair, $n + 1 \\ge 2$ et $v_n = \\dfrac{1}{2^{n+1}} \\le \\dfrac14$. Donc $1 - v_n \\ge \\dfrac34$ et
$$|u_n - 1| \\le \\frac{3|v_n|}{3/4} = 4|v_n| = \\frac{4}{2^{n+1}} = \\frac{1}{2^{n-1}}.$$

**c)** Il suffit que $2^{n-1} \\ge 1\\,000$. Comme $2^{10} = 1\\,024$, tous les rangs $n \\ge 11$ conviennent.

**Erreur fréquente.** Dire que $(u_n)$ est décroissante parce que $f$ est décroissante. Ici, la suite n'est pas monotone.`
    },
    {
      id: "veto-03-ds-04",
      title: "Une population d'insectes à générations séparées",
      difficulty: 3,
      points: 7,
      statement: `Chez certains insectes, les adultes meurent avant l'éclosion des œufs : les générations ne se mélangent pas. On note $x_n$ l'effectif de la génération $n$, mesuré en prenant pour unité la capacité d'accueil du milieu. On adopte le modèle
$$x_0 = \\frac14 \\qquad x_{n+1} = \\frac{2x_n}{1 + x_n}$$

1. Calculer $x_1$ et $x_2$.
2. Soit $f(x) = \\dfrac{2x}{1+x}$. Démontrer que, si $0 < x < 1$, alors $x < f(x) < 1$.
3. En déduire que $(x_n)$ est croissante et converge, puis déterminer sa limite. Interpréter.
4. On pose $y_n = \\dfrac{1}{x_n}$.
   a) Démontrer que $y_{n+1} = \\dfrac12y_n + \\dfrac12$.
   b) En déduire que $x_n = \\dfrac{2^n}{2^n + 3}$ pour tout $n$.
5. Écrire une fonction Python qui renvoie le plus petit $n$ tel que $x_n \\ge 0{,}9$. Déterminer ce rang par le calcul.
6. On considère le modèle logistique $N' = rN(1 - N)$, avec $N(0) = \\dfrac14$. On rappelle que $N(t) = \\dfrac{1}{1 + 3e^{-rt}}$. Pour quelle valeur de $r$ a-t-on $N(n) = x_n$ pour tout entier $n$ ?
7. Chaque année, on détruit une proportion $p$ des insectes nés, avec $0 < p < 1$. Le modèle devient $x_{n+1} = \\dfrac{2(1-p)x_n}{1 + x_n}$. À quelle condition sur $p$ existe-t-il un effectif strictement positif qui reste constant ? Quel est-il ?`,
      solution: `**1.** $x_1 = \\dfrac{2 \\times 1/4}{5/4} = \\dfrac25$ et $x_2 = \\dfrac{4/5}{7/5} = \\dfrac47$.

**2.** Pour $0 < x < 1$ :
$$f(x) - x = \\frac{2x - x - x^2}{1+x} = \\frac{x(1-x)}{1+x} > 0 \\qquad 1 - f(x) = \\frac{1 + x - 2x}{1+x} = \\frac{1-x}{1+x} > 0$$
Donc $x < f(x) < 1$.

**3.** Montrons par récurrence que $0 < x_n < 1$. C'est vrai pour $x_0 = \\dfrac14$. Si $0 < x_n < 1$, la question 2 donne $0 < x_n < x_{n+1} < 1$. La propriété est vraie pour tout $n$, et on obtient en même temps $x_n < x_{n+1}$.
La suite est croissante et majorée par $1$ : d'après le théorème de la limite monotone, elle converge vers un réel $\\ell$, avec $\\dfrac14 \\le \\ell \\le 1$.
$f$ est continue en $\\ell$, donc $f(\\ell) = \\ell$, soit $\\ell(1 - \\ell) = 0$. Comme $\\ell \\ge \\dfrac14$, on a $\\ell = 1$.
À long terme, la population atteint la capacité d'accueil du milieu.

**4. a)** $y_{n+1} = \\dfrac{1 + x_n}{2x_n} = \\dfrac{1}{2x_n} + \\dfrac12 = \\dfrac12y_n + \\dfrac12$.

**b)** Le réel $\\ell$ tel que $\\ell = \\dfrac12\\ell + \\dfrac12$ est $1$. On pose $w_n = y_n - 1$ : $w_{n+1} = \\dfrac12y_n - \\dfrac12 = \\dfrac12w_n$. Comme $y_0 = 4$, $w_0 = 3$ et $w_n = \\dfrac{3}{2^n}$. Donc
$$y_n = 1 + \\frac{3}{2^n} = \\frac{2^n + 3}{2^n} \\quad \\text{et} \\quad x_n = \\frac{2^n}{2^n + 3}.$$
Contrôle : $x_1 = \\dfrac25$ et $x_2 = \\dfrac47$.

**5.**
\`\`\`python
def rang():
    x = 1 / 4
    n = 0
    while x < 0.9:
        x = 2 * x / (1 + x)
        n = n + 1
    return n
\`\`\`
$x_n \\ge 0{,}9 \\iff 2^n \\ge 0{,}9 \\times 2^n + 2{,}7 \\iff 2^n \\ge 27$. Or $2^4 = 16$ et $2^5 = 32$ : le plus petit rang est $n = 5$. La boucle s'arrête, car $x_n \\to 1$.

**6.** On divise par $2^n$ : $x_n = \\dfrac{1}{1 + 3 \\times 2^{-n}}$. On compare avec $N(n) = \\dfrac{1}{1 + 3e^{-rn}}$ : il suffit que $e^{-r} = \\dfrac12$, soit $r = \\ln 2$. Cette condition est nécessaire, comme on le voit pour $n = 1$. Le modèle étudié est donc le modèle logistique, observé une fois par génération.

**7.** On cherche $x > 0$ tel que $x = \\dfrac{2(1-p)x}{1+x}$. On divise par $x \\neq 0$ : $1 + x = 2 - 2p$, soit $x = 1 - 2p$.
Cet effectif est strictement positif si et seulement si $p < \\dfrac12$. Il vaut alors $1 - 2p$. Si l'on détruit au moins la moitié des insectes, aucune population non nulle ne peut se maintenir.

**Erreur fréquente.** Résoudre $f(\\ell) = \\ell$ sans avoir prouvé que la suite converge, ou oublier d'écarter la solution $\\ell = 0$.`
    },
    {
      id: "veto-03-ds-05",
      title: "Encadrer e et prouver qu'il est irrationnel",
      difficulty: 4,
      points: 8,
      statement: `Pour tout entier $n \\ge 1$, on pose
$$u_n = \\sum_{k=0}^{n} \\frac{1}{k!} \\qquad v_n = u_n + \\frac{1}{n \\times n!}$$

1. a) Étudier le sens de variation de $(u_n)$.
   b) Démontrer que $v_{n+1} - v_n = \\dfrac{-1}{n(n+1)(n+1)!}$ pour tout $n \\ge 1$.
   c) En déduire que les suites $(u_n)$ et $(v_n)$ sont adjacentes.
2. Justifier que leur limite commune est le nombre $e$, puis que $u_n < e < v_n$ pour tout $n \\ge 1$.
3. Calculer $u_5$ sous forme de fraction. En déduire que $2{,}716 < e < 2{,}719$. On donne $\\dfrac{163}{60} \\approx 2{,}71667$.
4. Compléter la fonction suivante, qui doit renvoyer une valeur approchée de $e$ avec une erreur inférieure à eps. Expliquer le rôle de la variable t.
\`\`\`python
def approche_e(eps):
    n = 1
    t = 1
    u = 2
    while t / n > eps:
        n = n + 1
        t = ......
        u = ......
    return u
\`\`\`
5. On suppose que $e = \\dfrac pq$, avec $p$ et $q$ entiers strictement positifs.
   a) Démontrer que $q!\\,u_q$ et $q!\\,e$ sont des entiers.
   b) En utilisant l'encadrement de la question 2 pour $n = q$, aboutir à une contradiction. Conclure.`,
      solution: `**1. a)** $u_{n+1} - u_n = \\dfrac{1}{(n+1)!} > 0$ : la suite $(u_n)$ est strictement croissante.

**b)** On met tout au même dénominateur, sachant que $(n+1)! = (n+1) \\times n!$ :
$$v_{n+1} - v_n = \\frac{1}{(n+1)!} + \\frac{1}{(n+1)(n+1)!} - \\frac{1}{n \\times n!}$$
$$v_{n+1} - v_n = \\frac{n(n+1) + n - (n+1)^2}{n(n+1)(n+1)!} = \\frac{-1}{n(n+1)(n+1)!}$$
En effet, $n^2 + n + n - n^2 - 2n - 1 = -1$.

**c)** $(u_n)$ est croissante et, d'après b), $(v_n)$ est strictement décroissante. De plus $v_n - u_n = \\dfrac{1}{n \\times n!} \\to 0$. Les deux suites sont adjacentes.

**2.** Deux suites adjacentes convergent vers une même limite. Or $u_n$ est une somme partielle de la série $\\sum\\dfrac{1}{k!}$, qui converge vers $e^1 = e$. La limite commune est donc $e$.
On sait alors que $u_n \\le e \\le v_n$ pour tout $n$. Les inégalités sont strictes : $u_n < u_{n+1} \\le e$ et $e \\le v_{n+1} < v_n$.

**3.** $u_5 = 1 + 1 + \\dfrac12 + \\dfrac16 + \\dfrac{1}{24} + \\dfrac{1}{120} = \\dfrac{120 + 120 + 60 + 20 + 5 + 1}{120} = \\dfrac{326}{120} = \\dfrac{163}{60}$.
De plus $v_5 - u_5 = \\dfrac{1}{5 \\times 120} = \\dfrac{1}{600} < 0{,}0017$. Donc
$$2{,}716 < u_5 < e < v_5 < 2{,}7167 + 0{,}0017 < 2{,}719.$$

**4.** La variable t contient $\\dfrac{1}{n!}$, et u contient $u_n$. On passe de $\\dfrac{1}{(n-1)!}$ à $\\dfrac{1}{n!}$ en divisant par $n$ :
\`\`\`python
        t = t / n
        u = u + t
\`\`\`
L'erreur commise est $e - u_n < v_n - u_n = \\dfrac{1}{n \\times n!}$, c'est-à-dire t / n. La boucle continue tant que cette quantité dépasse eps. Mettre t à jour évite de recalculer chaque factorielle depuis le début.

**5. a)** $q!\\,e = q! \\times \\dfrac pq = (q-1)!\\,p$ est un entier.
$q!\\,u_q = \\displaystyle\\sum_{k=0}^{q} \\frac{q!}{k!}$. Pour $k \\le q$, $\\dfrac{q!}{k!} = (k+1)(k+2)\\cdots q$ est un entier (égal à $1$ si $k = q$). Donc $q!\\,u_q$ est une somme d'entiers : c'est un entier.

**b)** On multiplie $u_q < e < v_q$ par $q! > 0$ :
$$q!\\,u_q < q!\\,e < q!\\,u_q + \\frac1q \\le q!\\,u_q + 1.$$
Le nombre entier $q!\\,e$ serait strictement compris entre les deux entiers consécutifs $q!\\,u_q$ et $q!\\,u_q + 1$ : c'est impossible.
L'hypothèse est donc fausse : $e$ n'est pas le quotient de deux entiers, il est irrationnel.

**Erreur fréquente.** Se contenter de l'encadrement large $u_n \\le e \\le v_n$. À la question 5, il n'y a de contradiction que si les inégalités sont strictes.`
    }
  ],
  "veto-04": [
    {
      id: "veto-04-ds-01",
      title: "Lever des formes indéterminées",
      difficulty: 1,
      points: 4,
      statement: `Calculer les limites suivantes, en justifiant la méthode.

1. $\\displaystyle\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$
2. $\\displaystyle\\lim_{x \\to 0} \\frac{\\ln(1+x) - \\sin x}{x^2}$
3. $\\displaystyle\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + x} - x\\right)$
4. $\\displaystyle\\lim_{x \\to +\\infty} \\left(1 + \\frac2x\\right)^x$
5. $\\displaystyle\\lim_{x \\to +\\infty} \\frac{x^3 + \\ln x}{e^{x/2}}$`,
      solution: `**1.** Forme $\\dfrac00$. En $0$, $e^x = 1 + x + \\dfrac{x^2}{2} + o(x^2)$, donc $\\dfrac{e^x - 1 - x}{x^2} = \\dfrac12 + o(1)$. La limite est $\\dfrac12$.

**2.** Forme $\\dfrac00$. On développe à l'ordre $2$ : $\\ln(1+x) = x - \\dfrac{x^2}{2} + o(x^2)$ et $\\sin x = x + o(x^2)$. Le numérateur vaut $-\\dfrac{x^2}{2} + o(x^2)$ : la limite est $-\\dfrac12$.

**3.** Forme $\\infty - \\infty$. Pour $x > 0$, on multiplie par la quantité conjuguée :
$$\\sqrt{x^2 + x} - x = \\frac{x}{\\sqrt{x^2+x} + x} = \\frac{1}{\\sqrt{1 + \\frac1x} + 1}.$$
La limite est $\\dfrac12$.

**4.** L'exposant varie : on écrit $\\left(1 + \\dfrac2x\\right)^x = \\exp\\left(x\\ln\\left(1 + \\dfrac2x\\right)\\right)$. Avec $h = \\dfrac2x \\to 0$ :
$$x\\ln\\left(1 + \\frac2x\\right) = 2 \\times \\frac{\\ln(1+h)}{h} \\to 2.$$
L'exponentielle est continue en $2$ : la limite est $e^2$.

**5.** On sépare : $\\dfrac{x^3}{e^{x/2}} + \\dfrac{\\ln x}{e^{x/2}}$. Le premier terme tend vers $0$ par croissances comparées. Le second aussi, car pour $x \\ge 1$, $0 \\le \\dfrac{\\ln x}{e^{x/2}} \\le \\dfrac{x}{e^{x/2}} \\to 0$. La limite est $0$.

**Erreur fréquente.** À la question 4, répondre $1$ parce que « $1$ puissance quelque chose vaut $1$ ». La base tend vers $1$, mais l'exposant tend vers $+\\infty$ : on passe toujours à l'exponentielle.`
    },
    {
      id: "veto-04-ds-02",
      title: "Quand a puissance b égale b puissance a",
      difficulty: 2,
      points: 5,
      statement: `On considère la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = \\dfrac{\\ln x}{x}$.

1. Déterminer les limites de $f$ en $0$ et en $+\\infty$.
2. Étudier les variations de $f$ et dresser son tableau de variations.
3. Soit $m$ un réel. Déterminer, selon la valeur de $m$, le nombre de solutions de l'équation $\\ln x = mx$ sur $]0 ; +\\infty[$.
4. Soit $a$ et $b$ deux réels strictement positifs. Démontrer que $a^b = b^a$ équivaut à $f(a) = f(b)$.
5. Déterminer tous les couples d'entiers $(a, b)$ tels que $1 \\le a < b$ et $a^b = b^a$.
6. Comparer $e^{\\pi}$ et $\\pi^e$ sans les calculer.`,
      solution: `**1.** En $0^+$ : $\\ln x \\to -\\infty$ et $\\dfrac1x \\to +\\infty$, donc $f(x) \\to -\\infty$. En $+\\infty$ : $f(x) \\to 0$ par croissances comparées.

**2.** $f$ est dérivable sur $]0 ; +\\infty[$ comme quotient, et
$$f'(x) = \\frac{\\frac1x \\times x - \\ln x}{x^2} = \\frac{1 - \\ln x}{x^2}.$$
$f'(x)$ a le signe de $1 - \\ln x$ : strictement positif sur $]0 ; e[$, nul en $e$, strictement négatif sur $]e ; +\\infty[$. De plus $f(e) = \\dfrac1e$.

| $x$ | $0$ | | $e$ | | $+\\infty$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $f'(x)$ | $\\Vert$ | $+$ | $0$ | $-$ | |
| $f(x)$ | $\\Vert -\\infty$ | $\\nearrow$ | $\\dfrac1e$ | $\\searrow$ | $0$ |

**3.** Pour $x > 0$, $\\ln x = mx \\iff f(x) = m$. La fonction $f$ est continue et strictement monotone sur chacun des intervalles $]0 ; e]$ et $[e ; +\\infty[$. D'après le théorème de la bijection, elle réalise une bijection de $]0 ; e]$ sur $\\left]-\\infty ; \\dfrac1e\\right]$, et de $[e ; +\\infty[$ sur $\\left]0 ; \\dfrac1e\\right]$. Donc :

• si $m > \\dfrac1e$ : aucune solution ;
• si $m = \\dfrac1e$ : une seule solution, $x = e$ ;
• si $0 < m < \\dfrac1e$ : deux solutions, une dans $]0 ; e[$ et une dans $]e ; +\\infty[$ ;
• si $m \\le 0$ : une seule solution, dans $]0 ; 1]$.

**4.** $a^b = b^a \\iff e^{b\\ln a} = e^{a\\ln b} \\iff b\\ln a = a\\ln b \\iff \\dfrac{\\ln a}{a} = \\dfrac{\\ln b}{b}$. On a utilisé l'injectivité de l'exponentielle, puis divisé par $ab \\neq 0$.

**5.** On cherche $a < b$ tels que $f(a) = f(b)$. Comme $f$ est injective sur $]0 ; e]$ et sur $[e ; +\\infty[$, il faut $a < e < b$. Donc $a = 1$ ou $a = 2$.
Si $a = 1$ : $f(1) = 0$, alors que $f(b) > 0$ pour $b > 1$. C'est impossible.
Si $a = 2$ : l'équation $f(b) = f(2)$ a une seule solution dans $]e ; +\\infty[$ d'après la question 3. Or $f(4) = \\dfrac{2\\ln 2}{4} = \\dfrac{\\ln 2}{2} = f(2)$. Donc $b = 4$.
Le seul couple est $(2, 4)$ : on a bien $2^4 = 4^2 = 16$.

**6.** $f$ atteint son maximum seulement en $e$, donc $f(\\pi) < f(e)$, soit $\\dfrac{\\ln\\pi}{\\pi} < \\dfrac1e$. On multiplie par $\\pi e > 0$ : $e\\ln\\pi < \\pi$. L'exponentielle est strictement croissante : $\\pi^e < e^{\\pi}$.

**Erreur fréquente.** À la question 3, utiliser seulement le théorème des valeurs intermédiaires : il donne l'existence, mais pas le **nombre** de solutions. Il faut la stricte monotonie.`
    },
    {
      id: "veto-04-ds-03",
      title: "Durée d'efficacité d'un traitement",
      difficulty: 3,
      points: 6,
      statement: `Après l'administration d'un médicament à un chien, la concentration dans le sang (en mg/L) est modélisée, $t$ heures plus tard, par $C(t) = te^{1-t}$. Le traitement est efficace tant que $C(t) \\ge 0{,}5$.

<svg class="geo-svg-figure" viewBox="0 0 400 230" width="400" height="230" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la concentration en fonction du temps : elle part de 0, atteint son maximum 1 au temps 1, puis redescend vers 0. La droite horizontale de hauteur 0,5 la coupe en deux points d'abscisses alpha, avant 1, et bêta, entre 2 et 3." xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="200" x2="387" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="396,200 387,204.5 387,195.5" fill="var(--text-muted, #64748b)"/><line x1="40" y1="204" x2="40" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="40,4 44.5,13 35.5,13" fill="var(--text-muted, #64748b)"/><line x1="94.3" y1="197" x2="94.3" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="94.3" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1</text><line x1="148.6" y1="197" x2="148.6" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="148.6" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><line x1="202.9" y1="197" x2="202.9" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="202.9" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">3</text><line x1="257.1" y1="197" x2="257.1" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="257.1" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">4</text><line x1="311.4" y1="197" x2="311.4" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="311.4" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">5</text><line x1="365.7" y1="197" x2="365.7" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="365.7" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">t</text><line x1="37" y1="120" x2="43" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="124.5" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">0,5</text><line x1="37" y1="40" x2="43" y2="40" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="44.5" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">1</text><line x1="40" y1="120" x2="365.7" y2="120" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="52.6" y1="120" x2="52.6" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="3 3"/><line x1="185.4" y1="120" x2="185.4" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="3 3"/><polyline points="40,200 44.1,169.7 48.1,143.8 52.2,121.9 56.3,103.3 60.4,87.9 64.4,75.2 68.5,64.9 72.6,56.8 76.6,50.5 80.7,45.9 84.8,42.8 88.9,40.9 92.9,40.1 97,40.2 101.1,41.2 105.1,42.8 109.2,45 113.3,47.8 117.4,50.9 121.4,54.4 125.5,58.2 129.6,62.2 133.6,66.3 137.7,70.6 141.8,74.9 145.9,79.3 149.9,83.7 154,88.2 158.1,92.5 162.1,96.9 166.2,101.1 170.3,105.3 174.4,109.4 178.4,113.4 182.5,117.3 186.6,121.1 190.6,124.7 194.7,128.3 198.8,131.7 202.9,135 206.9,138.2 211,141.3 215.1,144.2 219.1,147.1 223.2,149.8 227.3,152.4 231.4,154.8 235.4,157.2 239.5,159.5 243.6,161.6 247.6,163.7 251.7,165.7 255.8,167.5 259.9,169.3 263.9,171 268,172.6 272.1,174.1 276.1,175.6 280.2,177 284.3,178.3 288.4,179.5 292.4,180.7 296.5,181.8 300.6,182.8 304.6,183.8 308.7,184.8 312.8,185.6 316.9,186.5 320.9,187.3 325,188 329.1,188.7 333.1,189.4 337.2,190 341.3,190.6 345.4,191.2 349.4,191.7 353.5,192.2 357.6,192.7 361.6,193.1 365.7,193.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="52.6" cy="120" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="185.4" cy="120" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="61.6" y="190.4" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-rouge, #dc2626)" text-anchor="start">α</text><text x="191.4" y="190.4" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-rouge, #dc2626)" text-anchor="start">β</text></svg>

On donne $e \\approx 2{,}718$.

1. Étudier les variations de $C$ sur $[0 ; +\\infty[$ et sa limite en $+\\infty$. Quelle est la concentration maximale ?
2. Démontrer que l'équation $C(t) = 0{,}5$ a exactement deux solutions $\\alpha$ et $\\beta$, avec $\\alpha < 1 < \\beta$. Vérifier que $2 < \\beta < 3$.
3. Déterminer l'équation de la tangente à la courbe en $0$. La concentration réelle est-elle au-dessus ou au-dessous de cette tangente près de $0$ ?
4. Compléter la fonction suivante, qui cherche $\\beta$ par dichotomie sur $[2 ; 3]$. La fonction C est supposée programmée.
\`\`\`python
def cherche_beta(eps):
    a, b = 2, 3
    while ...... :
        m = (a + b) / 2
        if C(m) >= 0.5:
            ......
        else:
            ......
    return a, b
\`\`\`
5. Combien de tours de boucle faut-il pour connaître $\\beta$ avec un écart d'au plus une minute ?
6. L'exposition totale au médicament est $\\displaystyle\\int_0^{+\\infty} C(t)\\,dt$. Démontrer que cette intégrale converge et la calculer.`,
      solution: `**1.** $C$ est dérivable et $C'(t) = e^{1-t} - te^{1-t} = (1-t)e^{1-t}$, du signe de $1 - t$. Donc $C$ est strictement croissante sur $[0 ; 1]$ et strictement décroissante sur $[1 ; +\\infty[$. Le maximum est $C(1) = 1$ mg/L, atteint au bout d'une heure.
En $+\\infty$ : $C(t) = e \\times te^{-t} \\to 0$ par croissances comparées.

**2.** $C$ est continue. Sur $[0 ; 1]$, elle est strictement croissante, avec $C(0) = 0$ et $C(1) = 1$ : d'après le théorème de la bijection, $0{,}5$ a un unique antécédent $\\alpha$ dans $]0 ; 1[$.
Sur $[1 ; +\\infty[$, elle est strictement décroissante de $1$ vers $0$ (limite non atteinte) : $0{,}5$ a un unique antécédent $\\beta$ dans $]1 ; +\\infty[$. Il y a donc exactement deux solutions.
$C(2) = \\dfrac2e \\approx 0{,}74 > 0{,}5$. Comme $e^2 > 7$, $C(3) = \\dfrac{3}{e^2} < \\dfrac37 < 0{,}5$. Donc $2 < \\beta < 3$.

**3.** $C(0) = 0$ et $C'(0) = e$ : la tangente a pour équation $y = et$.
Près de $0$, $C(t) = et\\,e^{-t} = et(1 - t + o(t)) = et - et^2 + o(t^2)$. L'écart $C(t) - et$ est équivalent à $-et^2 < 0$ : la courbe est au-dessous de sa tangente.

**4.** On garde l'intervalle tant qu'il est trop long. Sur $[2 ; 3]$, $C$ est décroissante : si $C(m) \\ge 0{,}5$, alors $\\beta \\ge m$, et on remplace $a$ par $m$.
\`\`\`python
    while b - a > eps:
        m = (a + b) / 2
        if C(m) >= 0.5:
            a = m
        else:
            b = m
\`\`\`

**5.** Après $n$ tours, la longueur de l'intervalle est $\\dfrac{1}{2^n}$ heure. On veut $\\dfrac{1}{2^n} \\le \\dfrac{1}{60}$, soit $2^n \\ge 60$. Or $2^5 = 32$ et $2^6 = 64$ : il faut $6$ tours.

**6.** Soit $x > 0$. On intègre par parties sur $[0 ; x]$ avec $u'(t) = e^{1-t}$, $u(t) = -e^{1-t}$ et $v(t) = t$, de classe $C^1$ :
$$\\int_0^x te^{1-t}\\,dt = \\left[-te^{1-t}\\right]_0^x + \\int_0^x e^{1-t}\\,dt = -xe^{1-x} - e^{1-x} + e.$$
Quand $x \\to +\\infty$, $xe^{1-x} \\to 0$ et $e^{1-x} \\to 0$. L'intégrale converge et vaut $e$, soit environ $2{,}72$ mg·h/L.

**Erreur fréquente.** Recopier la dichotomie d'une fonction croissante. Ici $C$ décroît sur $[2 ; 3]$ : quand $C(m)$ est encore au-dessus du seuil, la solution est à **droite** de $m$.`
    },
    {
      id: "veto-04-ds-04",
      title: "Prolonger une fonction et étudier sa courbe",
      difficulty: 3,
      points: 7,
      statement: `On considère la fonction $f$ définie pour $x \\neq 0$ par $f(x) = \\dfrac{x}{1 - e^{-x}}$.

1. Démontrer que $f$ se prolonge par continuité en $0$. On note encore $f$ la fonction prolongée ; préciser $f(0)$.
2. Démontrer que, lorsque $x$ tend vers $0$, $f(x) = 1 + \\dfrac x2 + \\dfrac{x^2}{12} + o(x^2)$.
3. En déduire que $f$ est dérivable en $0$. Donner l'équation de la tangente à la courbe en $0$ et la position de la courbe par rapport à cette tangente au voisinage de $0$.
4. a) Démontrer que, pour tout réel $x$, $e^x \\ge 1 + x$, avec égalité seulement pour $x = 0$.
   b) En déduire que $f$ est strictement croissante sur $\\mathbb{R}$.
5. Démontrer que, pour tout réel $x$, $f(x) - f(-x) = x$.
6. Déterminer la limite de $f$ en $-\\infty$, puis démontrer que la droite d'équation $y = x$ est asymptote à la courbe en $+\\infty$.`,
      solution: `**1.** En $0$, $\\dfrac{e^{h} - 1}{h} \\to 1$. Avec $h = -x$ : $\\dfrac{1 - e^{-x}}{x} = \\dfrac{e^{-x} - 1}{-x} \\to 1$, donc $f(x) \\to 1$. Cette limite est finie : $f$ se prolonge par continuité en posant $f(0) = 1$.

**2.** $e^{-x} = 1 - x + \\dfrac{x^2}{2} - \\dfrac{x^3}{6} + o(x^3)$, donc $1 - e^{-x} = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{6} + o(x^3)$ et
$$f(x) = \\frac{1}{1 - \\frac x2 + \\frac{x^2}{6} + o(x^2)} = \\frac{1}{1 - u}, \\quad \\text{avec } u = \\frac x2 - \\frac{x^2}{6} + o(x^2).$$
Comme $u \\to 0$, $\\dfrac{1}{1-u} = 1 + u + u^2 + o(u^2)$, avec $u^2 = \\dfrac{x^2}{4} + o(x^2)$. Donc
$$f(x) = 1 + \\frac x2 + \\left(-\\frac16 + \\frac14\\right)x^2 + o(x^2) = 1 + \\frac x2 + \\frac{x^2}{12} + o(x^2).$$

**3.** $f(x) = 1 + \\dfrac x2 + o(x)$ : $f$ est dérivable en $0$ et $f'(0) = \\dfrac12$. La tangente a pour équation $y = 1 + \\dfrac x2$.
Près de $0$, $f(x) - \\left(1 + \\dfrac x2\\right)$ est équivalent à $\\dfrac{x^2}{12}$, positif : la courbe est au-dessus de sa tangente.

**4. a)** Soit $g(x) = e^x - 1 - x$. Alors $g'(x) = e^x - 1$, strictement négatif sur $]-\\infty ; 0[$ et strictement positif sur $]0 ; +\\infty[$. Donc $g$ atteint son minimum seulement en $0$, et $g(0) = 0$. D'où $g(x) \\ge 0$, avec égalité seulement en $0$.

**b)** Pour $x \\neq 0$ :
$$f'(x) = \\frac{1 - e^{-x} - xe^{-x}}{(1 - e^{-x})^2} = \\frac{e^{-x}\\left(e^x - 1 - x\\right)}{(1 - e^{-x})^2} > 0.$$
De plus $f'(0) = \\dfrac12 > 0$. La fonction $f$ est dérivable sur l'intervalle $\\mathbb{R}$, de dérivée strictement positive : elle est strictement croissante sur $\\mathbb{R}$.

**5.** Pour $x = 0$, l'égalité est évidente. Pour $x \\neq 0$, on multiplie en haut et en bas par $e^{-x}$ :
$$f(-x) = \\frac{-x}{1 - e^x} = \\frac{-xe^{-x}}{e^{-x} - 1} = \\frac{xe^{-x}}{1 - e^{-x}}.$$
Donc $f(x) - f(-x) = \\dfrac{x - xe^{-x}}{1 - e^{-x}} = x$.

**6.** Avec $t = -x \\to +\\infty$, $f(-t) = \\dfrac{te^{-t}}{1 - e^{-t}}$. Le numérateur tend vers $0$ par croissances comparées et le dénominateur vers $1$. Donc $f(x) \\to 0$ quand $x \\to -\\infty$.
D'après la question 5, $f(x) - x = f(-x)$. Quand $x \\to +\\infty$, $-x \\to -\\infty$, donc $f(x) - x \\to 0$ : la droite d'équation $y = x$ est asymptote à la courbe en $+\\infty$.

**Erreur fréquente.** Développer $1 - e^{-x}$ à l'ordre $2$ seulement. On divise ensuite par $x$, ce qui fait perdre un ordre : il faut partir de l'ordre $3$ pour obtenir le terme en $x^2$.`
    },
    {
      id: "veto-04-ds-05",
      title: "Quelle part d'un troupeau sera touchée par une épidémie ?",
      difficulty: 4,
      points: 8,
      statement: `Un virus se propage dans un grand troupeau. Un animal malade en contamine en moyenne $R$ au début de l'épidémie, avec $R > 0$. On admet que la proportion $z$ du troupeau touchée à la fin de l'épidémie vérifie $0 \\le z < 1$ et
$$(E) : z = 1 - e^{-Rz}.$$

**Partie A. Étude de l'équation**

1. Vérifier que $z = 0$ est solution de $(E)$. Démontrer qu'un réel $z$ de $]0 ; 1[$ est solution de $(E)$ si et seulement si $\\varphi(z) = R$, où $\\varphi(z) = \\dfrac{-\\ln(1-z)}{z}$.
2. a) Étudier le signe sur $]0 ; 1[$ de $\\psi(z) = \\dfrac{z}{1-z} + \\ln(1-z)$.
   b) En déduire que $\\varphi$ est strictement croissante sur $]0 ; 1[$.
3. Déterminer les limites de $\\varphi$ en $0$ et en $1$. En déduire que $(E)$ a une solution dans $]0 ; 1[$ si et seulement si $R > 1$, et qu'elle est alors unique. On la note $z_R$. Interpréter la condition.
4. Calculer $\\varphi\\left(\\dfrac12\\right)$. Pour quelle valeur de $R$ la moitié du troupeau est-elle touchée ?

**Partie B. Calcul approché pour $R = 2$**

On pose $g(x) = 1 - e^{-2x}$, $x_0 = \\dfrac12$ et $x_{n+1} = g(x_n)$. On note $\\ell = z_2$ et on donne $\\dfrac1e \\approx 0{,}368$.

5. Démontrer que, si $x \\in \\left[\\dfrac12 ; 1\\right]$, alors $g(x) \\in \\left[\\dfrac12 ; 1\\right]$. Justifier que $\\ell \\in \\left[\\dfrac12 ; 1\\right]$.
6. À l'aide de l'égalité des accroissements finis, démontrer que, pour tout $n$, $|x_{n+1} - \\ell| \\le \\dfrac34|x_n - \\ell|$, puis que $|x_n - \\ell| \\le \\dfrac12\\left(\\dfrac34\\right)^n$. Conclure.
7. Écrire une fonction Python qui reçoit l'entier n et renvoie $x_n$.`,
      solution: `**1.** $1 - e^0 = 0$ : $z = 0$ est solution. Soit $z \\in \\,]0 ; 1[$. Alors $1 - z > 0$, et
$$z = 1 - e^{-Rz} \\iff e^{-Rz} = 1 - z \\iff -Rz = \\ln(1-z) \\iff R = \\frac{-\\ln(1-z)}{z} = \\varphi(z).$$

**2. a)** $\\psi$ est dérivable sur $[0 ; 1[$ et
$$\\psi'(z) = \\frac{1}{(1-z)^2} - \\frac{1}{1-z} = \\frac{z}{(1-z)^2} > 0 \\text{ pour } z \\in \\,]0 ; 1[.$$
$\\psi$ est strictement croissante et $\\psi(0) = 0$ : $\\psi(z) > 0$ sur $]0 ; 1[$.

**b)** $\\varphi'(z) = \\dfrac{\\frac{1}{1-z} \\times z + \\ln(1-z)}{z^2} = \\dfrac{\\psi(z)}{z^2} > 0$. Donc $\\varphi$ est strictement croissante sur $]0 ; 1[$.

**3.** En $0$ : $\\dfrac{\\ln(1+h)}{h} \\to 1$ avec $h = -z$, donc $\\varphi(z) \\to 1$. En $1$ : $-\\ln(1-z) \\to +\\infty$ et $\\dfrac1z \\to 1$, donc $\\varphi(z) \\to +\\infty$.
$\\varphi$ est continue et strictement croissante sur l'intervalle $]0 ; 1[$ : d'après le théorème de la bijection, elle réalise une bijection de $]0 ; 1[$ sur $]1 ; +\\infty[$. L'équation $\\varphi(z) = R$ a donc une solution dans $]0 ; 1[$ si et seulement si $R > 1$, et elle est unique.
Si un malade contamine en moyenne au plus un animal, l'épidémie s'éteint sans toucher une part visible du troupeau. Si $R > 1$, une proportion $z_R > 0$ est touchée.

**4.** $\\varphi\\left(\\dfrac12\\right) = -2\\ln\\dfrac12 = 2\\ln 2$. La moitié du troupeau est touchée pour $R = 2\\ln 2$, soit environ $1{,}39$.

**5.** $g'(x) = 2e^{-2x} > 0$ : $g$ est croissante. Pour $\\dfrac12 \\le x \\le 1$, $g\\left(\\dfrac12\\right) \\le g(x) < 1$. Or $g\\left(\\dfrac12\\right) = 1 - \\dfrac1e \\approx 0{,}632 \\ge \\dfrac12$. Donc $g(x) \\in \\left[\\dfrac12 ; 1\\right]$.
De plus $\\varphi\\left(\\dfrac12\\right) = 2\\ln 2 < 2 = \\varphi(\\ell)$, car $\\ln 2 < \\ln e = 1$. Comme $\\varphi$ est strictement croissante, $\\dfrac12 < \\ell < 1$.

**6.** Par récurrence, avec la question 5, $x_n \\in \\left[\\dfrac12 ; 1\\right]$ pour tout $n$.
Si $x_n = \\ell$, l'inégalité est évidente. Sinon, $g$ est continue et dérivable entre $x_n$ et $\\ell$ : il existe $c$ strictement compris entre eux tel que $g(x_n) - g(\\ell) = g'(c)(x_n - \\ell)$. Or $c \\ge \\dfrac12$, donc $0 < g'(c) = 2e^{-2c} \\le \\dfrac2e \\approx 0{,}736 < \\dfrac34$. Comme $g(\\ell) = \\ell$ :
$$|x_{n+1} - \\ell| = g'(c)|x_n - \\ell| \\le \\frac34|x_n - \\ell|.$$
Au rang $0$, $x_0$ et $\\ell$ sont dans $\\left[\\dfrac12 ; 1\\right]$, donc $|x_0 - \\ell| \\le \\dfrac12$. Si $|x_n - \\ell| \\le \\dfrac12\\left(\\dfrac34\\right)^n$, alors $|x_{n+1} - \\ell| \\le \\dfrac12\\left(\\dfrac34\\right)^{n+1}$. La majoration est vraie pour tout $n$ par récurrence.
Comme $\\left(\\dfrac34\\right)^n \\to 0$, le théorème d'encadrement donne $x_n \\to \\ell$.

**7.**
\`\`\`python
from math import exp

def terme(n):
    x = 1 / 2
    for k in range(n):
        x = 1 - exp(-2 * x)
    return x
\`\`\`
On trouve $\\ell \\approx 0{,}80$ : pour $R = 2$, environ $80\\,\\%$ du troupeau est touché.

**Erreur fréquente.** Citer une « inégalité des accroissements finis » : elle n'est pas au programme. On écrit l'**égalité**, puis on majore $g'(c)$.`
    }
  ],
  "veto-05": [
    {
      id: "veto-05-ds-01",
      title: "Quatre intégrales, quatre méthodes",
      difficulty: 1,
      points: 4,
      statement: `Calculer les intégrales suivantes, en indiquant la méthode utilisée.

1. $A = \\displaystyle\\int_0^1 \\frac{x}{1+x^2}\\,dx$
2. $B = \\displaystyle\\int_0^1 xe^{-x}\\,dx$
3. $C = \\displaystyle\\int_1^e \\frac{\\ln x}{x}\\,dx$
4. $D = \\displaystyle\\int_0^4 \\frac{dx}{1+\\sqrt x}$, à l'aide du changement de variable $x = t^2$, avec $t \\in [0 ; 2]$.
5. Calculer la valeur moyenne de la fonction $x \\mapsto \\sin^2 x$ sur $[0 ; \\pi]$.`,
      solution: `Toutes les fonctions intégrées sont continues sur le segment considéré.

**1.** On reconnaît $\\dfrac{u'}{u}$ à un facteur près, avec $u(x) = 1 + x^2 > 0$ :
$$A = \\frac12\\int_0^1 \\frac{2x}{1+x^2}\\,dx = \\frac12\\left[\\ln(1+x^2)\\right]_0^1 = \\frac{\\ln 2}{2}.$$

**2.** On intègre par parties : $v(x) = x$ et $u'(x) = e^{-x}$, donc $v'(x) = 1$ et $u(x) = -e^{-x}$. Ces fonctions sont de classe $C^1$ sur $[0 ; 1]$ :
$$B = \\left[-xe^{-x}\\right]_0^1 + \\int_0^1 e^{-x}\\,dx = -e^{-1} + \\left(1 - e^{-1}\\right) = 1 - \\frac2e.$$

**3.** On reconnaît $u'u$ avec $u(x) = \\ln x$ :
$$C = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^e = \\frac12.$$

**4.** La fonction $t \\mapsto t^2$ est de classe $C^1$ sur $[0 ; 2]$, $dx = 2t\\,dt$ et $\\sqrt x = t$ car $t \\ge 0$. Les bornes $0$ et $4$ deviennent $0$ et $2$ :
$$D = \\int_0^2 \\frac{2t}{1+t}\\,dt = \\int_0^2 \\left(2 - \\frac{2}{1+t}\\right)dt = \\left[2t - 2\\ln(1+t)\\right]_0^2 = 4 - 2\\ln 3.$$

**5.** $\\sin^2 x = \\dfrac{1 - \\cos(2x)}{2}$. La valeur moyenne est
$$\\mu = \\frac1\\pi\\int_0^{\\pi} \\frac{1 - \\cos(2x)}{2}\\,dx = \\frac1\\pi\\left[\\frac x2 - \\frac{\\sin(2x)}{4}\\right]_0^{\\pi} = \\frac12.$$

**Erreur fréquente.** À la question 4, remplacer $dx$ par $dt$ sans le facteur $2t$, ou garder les bornes $0$ et $4$.`
    },
    {
      id: "veto-05-ds-02",
      title: "Justifier avant de calculer",
      difficulty: 2,
      points: 5,
      statement: `Pour chacune des intégrales suivantes, dire en quelle borne il y a un problème, démontrer la convergence, puis calculer la valeur quand elle est demandée.

1. $\\displaystyle\\int_1^{+\\infty} \\frac{\\ln x}{x^2}\\,dx$. Calculer sa valeur.
2. $\\displaystyle\\int_0^1 \\ln x\\,dx$. Calculer sa valeur.
3. $\\displaystyle\\int_0^{+\\infty} e^{-x}\\cos x\\,dx$.
   a) Démontrer la convergence sans chercher de primitive.
   b) Vérifier que $F(x) = \\dfrac{e^{-x}(\\sin x - \\cos x)}{2}$ définit une primitive de la fonction intégrée. En déduire la valeur.
4. $\\displaystyle\\int_1^{+\\infty} \\frac{1 + \\sin x}{x^2 + \\sqrt x}\\,dx$. On ne demande pas la valeur.
5. $\\displaystyle\\int_1^{+\\infty} \\left(\\frac1x - \\frac{1}{x+1}\\right)dx$.
   a) Calculer sa valeur.
   b) Une copie écrit : « cette intégrale est égale à $\\displaystyle\\int_1^{+\\infty} \\frac{dx}{x} - \\int_1^{+\\infty} \\frac{dx}{x+1}$ ». Pourquoi est-ce faux ?`,
      solution: `**1.** La fonction est continue sur $[1 ; +\\infty[$ : le seul problème est en $+\\infty$. Soit $X \\ge 1$. On intègre par parties sur $[1 ; X]$, avec $v(x) = \\ln x$ et $u(x) = -\\dfrac1x$, de classe $C^1$ :
$$\\int_1^X \\frac{\\ln x}{x^2}\\,dx = \\left[-\\frac{\\ln x}{x}\\right]_1^X + \\int_1^X \\frac{dx}{x^2} = -\\frac{\\ln X}{X} + 1 - \\frac1X.$$
Par croissances comparées, cela tend vers $1$ quand $X \\to +\\infty$. L'intégrale converge et vaut $1$.

**2.** La fonction est continue sur $]0 ; 1]$ : le problème est en $0$. Une primitive de $\\ln$ est $x \\mapsto x\\ln x - x$. Pour $0 < X \\le 1$ :
$$\\int_X^1 \\ln x\\,dx = -1 - X\\ln X + X.$$
Or $X\\ln X \\to 0$ quand $X \\to 0^+$. L'intégrale converge et vaut $-1$.

**3. a)** La fonction est continue sur $[0 ; +\\infty[$. Pour tout $x \\ge 0$, $|e^{-x}\\cos x| \\le e^{-x}$. Or $\\displaystyle\\int_0^X e^{-x}\\,dx = 1 - e^{-X} \\to 1$ : cette intégrale converge. Par comparaison, l'intégrale étudiée converge absolument, donc elle converge.

**b)** $F'(x) = \\dfrac{e^{-x}}{2}\\big(-(\\sin x - \\cos x) + (\\cos x + \\sin x)\\big) = e^{-x}\\cos x$. Donc
$$\\int_0^X e^{-x}\\cos x\\,dx = F(X) - F(0) = F(X) + \\frac12.$$
Comme $|F(X)| \\le e^{-X} \\to 0$, la valeur est $\\dfrac12$.

**4.** La fonction est continue et positive sur $[1 ; +\\infty[$, et $0 \\le \\dfrac{1 + \\sin x}{x^2 + \\sqrt x} \\le \\dfrac{2}{x^2}$. De plus $\\displaystyle\\int_1^X \\frac{2}{x^2}\\,dx = 2 - \\frac2X \\to 2$. Par comparaison de fonctions positives, l'intégrale converge.

**5. a)** La fonction est continue sur $[1 ; +\\infty[$ : la seule borne à étudier est $+\\infty$. Pour $X \\ge 1$ :
$$\\int_1^X \\left(\\frac1x - \\frac{1}{x+1}\\right)dx = \\left[\\ln\\frac{x}{x+1}\\right]_1^X = \\ln\\frac{X}{X+1} + \\ln 2.$$
Comme $\\dfrac{X}{X+1} \\to 1$, l'intégrale converge et vaut $\\ln 2$.

**b)** On ne peut utiliser la linéarité que si les deux intégrales convergent. Or $\\displaystyle\\int_1^X \\frac{dx}{x} = \\ln X \\to +\\infty$ : les deux intégrales écrites divergent. L'expression « $+\\infty - (+\\infty)$ » n'a pas de sens.

**Erreur fréquente.** Écrire $[F(x)]_0^{+\\infty}$ sans passer par une borne $X$. La limite est le cœur de la démonstration : il faut la montrer.`
    },
    {
      id: "veto-05-ds-03",
      title: "Mesurer l'exposition à un médicament",
      difficulty: 3,
      points: 6,
      statement: `Un cheval reçoit un médicament par voie orale. La concentration dans le sang (en mg/L), $t$ heures après la prise, est modélisée par
$$C(t) = 12\\left(e^{-t/4} - e^{-t}\\right).$$

<svg class="geo-svg-figure" viewBox="0 0 400 230" width="400" height="230" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la concentration : elle part de 0, monte jusqu'à environ 5,7 un peu avant 2 heures, puis redescend lentement vers 0. Cinq mesures sont marquées aux heures 0, 1, 2, 4 et 8, et quatre trapèzes coloriés s'appuient sur elles." xmlns="http://www.w3.org/2000/svg"><polygon points="40,200 40,200 67.1,63.4 94.3,41.1 148.6,82.9 257.1,155.4 257.1,200" fill="var(--fig-vert, #047857)" fill-opacity="0.18"/><line x1="36" y1="200" x2="387" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="396,200 387,204.5 387,195.5" fill="var(--text-muted, #64748b)"/><line x1="40" y1="204" x2="40" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="40,4 44.5,13 35.5,13" fill="var(--text-muted, #64748b)"/><line x1="94.3" y1="197" x2="94.3" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="94.3" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><line x1="148.6" y1="197" x2="148.6" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="148.6" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">4</text><line x1="202.9" y1="197" x2="202.9" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="202.9" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">6</text><line x1="257.1" y1="197" x2="257.1" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="257.1" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">8</text><line x1="311.4" y1="197" x2="311.4" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="311.4" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">10</text><line x1="365.7" y1="197" x2="365.7" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="365.7" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">t</text><line x1="37" y1="144.2" x2="43" y2="144.2" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="148.7" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">2</text><line x1="37" y1="88.5" x2="43" y2="88.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="93" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">4</text><line x1="37" y1="32.7" x2="43" y2="32.7" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="37.2" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">6</text><line x1="67.1" y1="200" x2="67.1" y2="63.4" stroke="var(--fig-vert, #047857)" stroke-width="1.3"/><line x1="94.3" y1="200" x2="94.3" y2="41.1" stroke="var(--fig-vert, #047857)" stroke-width="1.3"/><line x1="148.6" y1="200" x2="148.6" y2="82.9" stroke="var(--fig-vert, #047857)" stroke-width="1.3"/><line x1="257.1" y1="200" x2="257.1" y2="155.4" stroke="var(--fig-vert, #047857)" stroke-width="1.3"/><polyline points="40,200 44.1,165.2 48.3,136.6 52.4,113.3 56.6,94.5 60.7,79.6 64.8,67.9 69,58.9 73.1,52.2 77.3,47.4 81.4,44.3 85.5,42.6 89.7,41.9 93.8,42.3 97.9,43.4 102.1,45.1 106.2,47.4 110.4,50.1 114.5,53.1 118.6,56.3 122.8,59.8 126.9,63.4 131.1,67.1 135.2,70.8 139.3,74.6 143.5,78.4 147.6,82.2 151.8,85.9 155.9,89.6 160,93.3 164.2,96.9 168.3,100.4 172.5,103.8 176.6,107.1 180.7,110.4 184.9,113.5 189,116.6 193.2,119.6 197.3,122.4 201.4,125.2 205.6,127.9 209.7,130.6 213.9,133.1 218,135.5 222.1,137.9 226.3,140.2 230.4,142.4 234.5,144.5 238.7,146.6 242.8,148.5 247,150.4 251.1,152.3 255.2,154 259.4,155.8 263.5,157.4 267.7,159 271.8,160.5 275.9,162 280.1,163.4 284.2,164.8 288.4,166.1 292.5,167.3 296.6,168.6 300.8,169.7 304.9,170.9 309.1,171.9 313.2,173 317.3,174 321.5,175 325.6,175.9 329.8,176.8 333.9,177.7 338,178.5 342.2,179.3 346.3,180.1 350.4,180.8 354.6,181.5 358.7,182.2 362.9,182.9 367,183.5 371.1,184.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="40" cy="200" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="67.1" cy="63.4" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="94.3" cy="41.1" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="148.6" cy="82.9" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="257.1" cy="155.4" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="192" y="71.8" font-family="system-ui, sans-serif" font-size="15" fill="var(--fig-bleu, #2563eb)" text-anchor="start">C(t)</text></svg>

1. Justifier que $C(t) \\ge 0$ pour $t \\ge 0$. Démontrer que $C$ est maximale à l'instant $t_m = \\dfrac83\\ln 2$.
2. L'exposition totale est $S = \\displaystyle\\int_0^{+\\infty} C(t)\\,dt$. Démontrer que cette intégrale converge et calculer $S$.
3. a) Soit $a > 0$. Démontrer que $\\displaystyle\\int_0^{+\\infty} te^{-at}\\,dt$ converge et vaut $\\dfrac{1}{a^2}$.
   b) En déduire le temps moyen de séjour du médicament : $M = \\dfrac1S\\displaystyle\\int_0^{+\\infty} tC(t)\\,dt$.
4. En pratique, on ne connaît que quelques mesures, faites à des instants irréguliers. Compléter la fonction suivante : elle doit renvoyer la somme des aires des trapèzes de la figure. T est la liste des instants et Y celle des concentrations.
\`\`\`python
def aire(T, Y):
    s = 0
    for i in range(len(T) - 1):
        s = s + ......
    return s
\`\`\`
5. a) Quelle valeur renvoie cette fonction pour T = [0, 1, 2, 4, 8] et Y = [0, 4.9, 5.7, 4.2, 1.6] ?
   b) Calculer $\\displaystyle\\int_8^{+\\infty} C(t)\\,dt$. On donne $e^{-2} \\approx 0{,}135$, et on néglige $e^{-8}$. Que devient l'estimation de $S$ ? La comparer à la valeur exacte.`,
      solution: `**1.** Pour $t \\ge 0$, $-\\dfrac t4 \\ge -t$, donc $e^{-t/4} \\ge e^{-t}$ et $C(t) \\ge 0$.
$C$ est dérivable et $C'(t) = 12\\left(e^{-t} - \\dfrac14e^{-t/4}\\right) = 3e^{-t}\\left(4 - e^{3t/4}\\right)$. Cette dérivée a le signe de $4 - e^{3t/4}$ : elle est positive si et seulement si $\\dfrac{3t}{4} \\le \\ln 4 = 2\\ln 2$, soit $t \\le \\dfrac83\\ln 2$. La fonction croît jusqu'à $t_m = \\dfrac83\\ln 2$, puis décroît : le maximum est atteint en $t_m$, soit environ $1$ h $51$ min.

**2.** $C$ est continue sur $[0 ; +\\infty[$. Pour $X \\ge 0$ :
$$\\int_0^X C(t)\\,dt = 12\\left[-4e^{-t/4} + e^{-t}\\right]_0^X = 12\\left(-4e^{-X/4} + e^{-X} + 3\\right).$$
Quand $X \\to +\\infty$, cela tend vers $36$. L'intégrale converge et $S = 36$ mg·h/L.

**3. a)** Soit $X \\ge 0$. On intègre par parties sur $[0 ; X]$, avec $v(t) = t$ et $u(t) = -\\dfrac{e^{-at}}{a}$, de classe $C^1$ :
$$\\int_0^X te^{-at}\\,dt = \\left[-\\frac{te^{-at}}{a}\\right]_0^X + \\frac1a\\int_0^X e^{-at}\\,dt = -\\frac{Xe^{-aX}}{a} + \\frac{1 - e^{-aX}}{a^2}.$$
Par croissances comparées, $Xe^{-aX} \\to 0$. L'intégrale converge et vaut $\\dfrac{1}{a^2}$.

**b)** Avec $a = \\dfrac14$, puis $a = 1$, les deux intégrales convergent. Par linéarité :
$$\\int_0^{+\\infty} tC(t)\\,dt = 12(16 - 1) = 180, \\quad \\text{donc} \\quad M = \\frac{180}{36} = 5 \\text{ heures}.$$

**4.** Le trapèze numéro $i$ a pour largeur la durée entre deux mesures, et pour bases les deux concentrations :
\`\`\`python
        s = s + (T[i + 1] - T[i]) * (Y[i] + Y[i + 1]) / 2
\`\`\`

**5. a)** Les quatre aires sont $1 \\times \\dfrac{0 + 4{,}9}{2} = 2{,}45$ ; $1 \\times \\dfrac{4{,}9 + 5{,}7}{2} = 5{,}3$ ; $2 \\times \\dfrac{5{,}7 + 4{,}2}{2} = 9{,}9$ et $4 \\times \\dfrac{4{,}2 + 1{,}6}{2} = 11{,}6$. La fonction renvoie $29{,}25$, aux arrondis de l'ordinateur près.

**b)** D'après le calcul de la question 2, $\\displaystyle\\int_8^{+\\infty} C(t)\\,dt = 12\\left(4e^{-2} - e^{-8}\\right) \\approx 48 \\times 0{,}135 = 6{,}48$.
L'estimation devient $29{,}25 + 6{,}48 = 35{,}73$, très proche de la valeur exacte $36$. Sans ce complément, on sous-estimerait l'exposition de près de $20\\,\\%$.

**Erreur fréquente.** Utiliser un même pas $h$ pour tous les trapèzes. Les instants de mesure ne sont pas régulièrement espacés : chaque trapèze a sa propre largeur.`
    },
    {
      id: "veto-05-ds-04",
      title: "Une famille d'intégrales et des lois de probabilité",
      difficulty: 3,
      points: 7,
      statement: `Pour tout $n \\in \\mathbb{N}$, on pose $I_n = \\displaystyle\\int_0^{+\\infty} t^ne^{-t}\\,dt$.

1. Démontrer que $t^ne^{-t} \\le \\dfrac{1}{t^2}$ pour $t$ assez grand. En déduire que $I_n$ converge.
2. Calculer $I_0$. Démontrer que $I_{n+1} = (n+1)I_n$ pour tout $n$, puis que $I_n = n!$.
3. Pour $n \\in \\mathbb{N}$, on définit $f_n$ par $f_n(t) = \\dfrac{t^ne^{-t}}{n!}$ si $t \\ge 0$ et $f_n(t) = 0$ si $t < 0$.
   a) Vérifier que $f_n$ est une densité de probabilité. Quelle loi reconnaît-on pour $n = 0$ ?
   b) Soit $X_n$ une variable aléatoire de densité $f_n$. Calculer $E(X_n)$ et $V(X_n)$.
4. Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$ et tout $x \\ge 0$,
$$P(X_n > x) = e^{-x}\\sum_{k=0}^{n} \\frac{x^k}{k!}.$$
Quelle loi discrète reconnaît-on dans le membre de droite ?
5. Soit $U$ et $V$ deux variables indépendantes, de loi exponentielle de paramètre $1$. On rappelle que $U + V$ a pour densité $g(x) = \\displaystyle\\int_{-\\infty}^{+\\infty} f_0(t)f_0(x - t)\\,dt$. Démontrer que $U + V$ suit la même loi que $X_1$.`,
      solution: `**1.** $t^2 \\times t^ne^{-t} = t^{n+2}e^{-t} \\to 0$ quand $t \\to +\\infty$, par croissances comparées. Il existe donc $A \\ge 1$ tel que, pour $t \\ge A$, $t^{n+2}e^{-t} \\le 1$, c'est-à-dire $0 \\le t^ne^{-t} \\le \\dfrac{1}{t^2}$.
Or $\\displaystyle\\int_A^X \\frac{dt}{t^2} = \\frac1A - \\frac1X \\to \\frac1A$ : cette intégrale converge. Par comparaison de fonctions positives, $\\displaystyle\\int_A^{+\\infty} t^ne^{-t}\\,dt$ converge. Comme la fonction est continue sur $[0 ; A]$, $I_n$ converge.

**2.** $\\displaystyle\\int_0^X e^{-t}\\,dt = 1 - e^{-X} \\to 1$, donc $I_0 = 1$.
Soit $X > 0$. On intègre par parties avec $v(t) = t^{n+1}$ et $u(t) = -e^{-t}$, de classe $C^1$ sur $[0 ; X]$ :
$$\\int_0^X t^{n+1}e^{-t}\\,dt = -X^{n+1}e^{-X} + (n+1)\\int_0^X t^ne^{-t}\\,dt.$$
Quand $X \\to +\\infty$, $X^{n+1}e^{-X} \\to 0$, d'où $I_{n+1} = (n+1)I_n$.
Par récurrence : $I_0 = 1 = 0!$ et, si $I_n = n!$, alors $I_{n+1} = (n+1) \\times n! = (n+1)!$. Donc $I_n = n!$ pour tout $n$.

**3. a)** $f_n$ est positive, continue sauf peut-être en $0$, et $\\displaystyle\\int_{-\\infty}^{+\\infty} f_n(t)\\,dt = \\frac{I_n}{n!} = 1$. C'est une densité. Pour $n = 0$, $f_0(t) = e^{-t}$ pour $t \\ge 0$ : c'est la loi exponentielle de paramètre $1$.

**b)** Les intégrales convergent d'après la question 1, et leurs termes sont positifs :
$$E(X_n) = \\frac{1}{n!}\\int_0^{+\\infty} t^{n+1}e^{-t}\\,dt = \\frac{(n+1)!}{n!} = n + 1.$$
D'après le théorème de transfert, $E(X_n^2) = \\dfrac{(n+2)!}{n!} = (n+2)(n+1)$. Donc
$$V(X_n) = (n+1)(n+2) - (n+1)^2 = n + 1.$$

**4.** *Initialisation.* $P(X_0 > x) = e^{-x}$ : la formule est vraie au rang $0$.

*Hérédité.* On suppose la formule vraie au rang $n$. Pour $0 \\le x \\le X$, on intègre par parties :
$$\\int_x^X \\frac{t^{n+1}e^{-t}}{(n+1)!}\\,dt = \\left[-\\frac{t^{n+1}e^{-t}}{(n+1)!}\\right]_x^X + \\int_x^X \\frac{t^ne^{-t}}{n!}\\,dt.$$
Quand $X \\to +\\infty$ : $P(X_{n+1} > x) = \\dfrac{x^{n+1}}{(n+1)!}e^{-x} + P(X_n > x)$. Avec l'hypothèse de récurrence, on obtient la formule au rang $n + 1$.

*Conclusion.* La formule est vraie pour tout $n$. Le membre de droite est $P(N \\le n)$, où $N$ suit la loi de Poisson de paramètre $x$.

**5.** $f_0(t)f_0(x-t)$ est non nul seulement si $t \\ge 0$ et $x - t \\ge 0$, soit $0 \\le t \\le x$.
Si $x < 0$, c'est impossible et $g(x) = 0$. Si $x \\ge 0$ :
$$g(x) = \\int_0^x e^{-t}e^{-(x-t)}\\,dt = \\int_0^x e^{-x}\\,dt = xe^{-x} = f_1(x).$$
$U + V$ a pour densité $f_1$ : elle suit la même loi que $X_1$. Contrôle : $E(U) + E(V) = 2 = E(X_1)$.

**Erreur fréquente.** À la question 5, garder des bornes infinies. Le produit des deux densités est nul en dehors de $[0 ; x]$ : trouver ces bornes est l'essentiel du calcul.`
    },
    {
      id: "veto-05-ds-05",
      title: "Les intégrales de Wallis et le tirage équilibré",
      difficulty: 4,
      points: 8,
      statement: `Pour tout $n \\in \\mathbb{N}$, on pose $W_n = \\displaystyle\\int_0^{\\pi/2} \\cos^n x\\,dx$.

1. Calculer $W_0$ et $W_1$.
2. a) Démontrer que la suite $(W_n)$ est décroissante.
   b) Démontrer que $W_n > 0$ pour tout $n$.
3. a) À l'aide d'une intégration par parties, démontrer que, pour tout $n$, $W_{n+2} = \\dfrac{n+1}{n+2}W_n$.
   b) En déduire que, pour tout $n$, $W_{2n} = \\dfrac{\\pi}{2} \\times \\dfrac{1}{4^n}\\dbinom{2n}{n}$.
4. On pose $a_n = (n+1)W_{n+1}W_n$. Démontrer que la suite $(a_n)$ est constante et donner sa valeur.
5. a) Démontrer que $\\dfrac{n+1}{n+2} \\le \\dfrac{W_{n+1}}{W_n} \\le 1$. Que peut-on en déduire pour $W_{n+1}$ et $W_n$ ?
   b) En déduire que $W_n \\sim \\sqrt{\\dfrac{\\pi}{2n}}$.
6. *Application.* Dans une espèce, chaque petit est un mâle avec la probabilité $\\dfrac12$, indépendamment des autres. On note $p_n$ la probabilité d'avoir exactement $n$ mâles parmi $2n$ petits.
   a) Exprimer $p_n$ à l'aide de $W_{2n}$, puis démontrer que $p_n \\sim \\dfrac{1}{\\sqrt{\\pi n}}$.
   b) Donner un ordre de grandeur de $p_{100}$. On donne $\\sqrt\\pi \\approx 1{,}77$. Commenter.`,
      solution: `**1.** $W_0 = \\dfrac{\\pi}{2}$ et $W_1 = \\left[\\sin x\\right]_0^{\\pi/2} = 1$.

**2. a)** Pour $x \\in \\left[0 ; \\dfrac{\\pi}{2}\\right]$, $0 \\le \\cos x \\le 1$, donc $\\cos^{n+1}x \\le \\cos^n x$. Par croissance de l'intégrale, $W_{n+1} \\le W_n$.

**b)** La fonction $x \\mapsto \\cos^n x$ est continue et positive sur $\\left[0 ; \\dfrac{\\pi}{2}\\right]$. Si son intégrale était nulle, la fonction serait nulle sur tout le segment, ce qui est faux, car elle vaut $1$ en $0$. Donc $W_n > 0$.

**3. a)** On écrit $\\cos^{n+2}x = \\cos^{n+1}x \\times \\cos x$. On intègre par parties avec $v(x) = \\cos^{n+1}x$ et $u(x) = \\sin x$, de classe $C^1$ :
$$W_{n+2} = \\left[\\sin x\\cos^{n+1}x\\right]_0^{\\pi/2} + (n+1)\\int_0^{\\pi/2} \\sin^2 x\\cos^n x\\,dx.$$
Le crochet est nul. Avec $\\sin^2 x = 1 - \\cos^2 x$, on obtient $W_{n+2} = (n+1)(W_n - W_{n+2})$, donc $(n+2)W_{n+2} = (n+1)W_n$.

**b)** Par récurrence. Au rang $0$ : $\\dfrac{\\pi}{2} \\times 1 \\times 1 = W_0$. Si la formule est vraie au rang $n$, alors
$$W_{2n+2} = \\frac{2n+1}{2n+2}W_{2n} = \\frac{\\pi}{2} \\times \\frac{1}{4^n} \\times \\frac{2n+1}{2n+2}\\binom{2n}{n}.$$
Or $\\dbinom{2n+2}{n+1} = \\dfrac{(2n+2)(2n+1)}{(n+1)^2}\\dbinom{2n}{n} = 4 \\times \\dfrac{2n+1}{2n+2}\\dbinom{2n}{n}$, car $(n+1)^2 = \\dfrac{(2n+2)^2}{4}$. Donc $W_{2n+2} = \\dfrac{\\pi}{2} \\times \\dfrac{1}{4^{n+1}}\\dbinom{2n+2}{n+1}$ : la formule est vraie au rang $n + 1$.

**4.** $a_{n+1} = (n+2)W_{n+2}W_{n+1} = (n+1)W_nW_{n+1} = a_n$ : la suite est constante. Donc $a_n = a_0 = W_1W_0 = \\dfrac{\\pi}{2}$.

**5. a)** La suite est décroissante : $W_{n+2} \\le W_{n+1} \\le W_n$. On divise par $W_n > 0$ et on utilise la question 3 : $\\dfrac{n+1}{n+2} \\le \\dfrac{W_{n+1}}{W_n} \\le 1$.
Par encadrement, $\\dfrac{W_{n+1}}{W_n} \\to 1$, donc $W_{n+1} \\sim W_n$.

**b)** D'après la question 4, $(n+1)W_{n+1}W_n = \\dfrac{\\pi}{2}$. On peut multiplier des équivalents : $(n+1)W_{n+1}W_n \\sim nW_n^2$. Donc $W_n^2 \\sim \\dfrac{\\pi}{2n}$. On élève à la puissance $\\dfrac12$, avec $W_n > 0$ : $W_n \\sim \\sqrt{\\dfrac{\\pi}{2n}}$.

**6. a)** Le nombre de mâles suit la loi $\\mathcal B\\left(2n, \\dfrac12\\right)$, donc
$$p_n = \\binom{2n}{n}\\left(\\frac12\\right)^{2n} = \\frac{1}{4^n}\\binom{2n}{n} = \\frac2\\pi W_{2n}.$$
Ainsi $p_n \\sim \\dfrac2\\pi\\sqrt{\\dfrac{\\pi}{4n}} = \\dfrac{1}{\\sqrt{\\pi n}}$.

**b)** $p_{100} \\approx \\dfrac{1}{10\\sqrt\\pi} \\approx \\dfrac{1}{17{,}7} \\approx 0{,}056$. Sur $200$ naissances, un partage exact entre mâles et femelles est possible, mais il se produit rarement : environ $5{,}6$ fois sur $100$. Pourtant, c'est la valeur la plus probable.

**Erreur fréquente.** Croire que $p_n \\to 1$ à cause de la loi des grands nombres. Cette loi dit que la **proportion** de mâles se rapproche de $\\dfrac12$, pas que le nombre de mâles est exactement $n$.`
    }
  ],
  "veto-06": [
    {
      id: "veto-06-ds-01",
      title: "Équations du premier ordre",
      difficulty: 1,
      points: 4,
      statement: `1. Résoudre sur $\\mathbb{R}$ l'équation $y' + 2y = 4$, puis déterminer la solution telle que $y(0) = 5$. Quelle est sa limite en $+\\infty$ ?
2. Résoudre sur $]0 ; +\\infty[$ l'équation $y' + \\dfrac1x y = x$, puis déterminer la solution telle que $y(1) = 1$.
3. On considère l'équation $(E) : y' + y = e^{-t} + 2$ sur $\\mathbb{R}$.
   a) Vérifier que $t \\mapsto te^{-t}$ est solution de $y' + y = e^{-t}$.
   b) En déduire toutes les solutions de $(E)$, puis celle qui s'annule en $0$.
4. Pour résoudre $y' = 3y - 6$, un élève écrit : « les solutions sont $y(t) = 2 + \\lambda e^{-3t}$ ». Corriger son erreur.`,
      solution: `**1.** L'équation homogène $y' + 2y = 0$ a pour solutions $t \\mapsto \\lambda e^{-2t}$. La constante $\\dfrac42 = 2$ est une solution particulière. Les solutions sont $y(t) = 2 + \\lambda e^{-2t}$, avec $\\lambda$ réel.
$y(0) = 5$ donne $\\lambda = 3$ : $y(t) = 2 + 3e^{-2t}$, qui tend vers $2$ en $+\\infty$.

**2.** Sur $]0 ; +\\infty[$, une primitive de $x \\mapsto \\dfrac1x$ est $\\ln$. Les solutions homogènes sont $x \\mapsto \\lambda e^{-\\ln x} = \\dfrac\\lambda x$.
On cherche une solution particulière $y_p(x) = \\dfrac{\\lambda(x)}{x}$. En reportant, il reste $\\dfrac{\\lambda'(x)}{x} = x$, soit $\\lambda'(x) = x^2$. On prend $\\lambda(x) = \\dfrac{x^3}{3}$, donc $y_p(x) = \\dfrac{x^2}{3}$.
Les solutions sont $y(x) = \\dfrac{x^2}{3} + \\dfrac\\lambda x$. La condition $y(1) = 1$ donne $\\lambda = \\dfrac23$ :
$$y(x) = \\frac{x^2}{3} + \\frac{2}{3x}.$$

**3. a)** Si $y(t) = te^{-t}$, alors $y'(t) = e^{-t} - te^{-t}$ et $y'(t) + y(t) = e^{-t}$.

**b)** La constante $2$ est solution de $y' + y = 2$. D'après le principe de superposition, $t \\mapsto te^{-t} + 2$ est solution de $(E)$. Les solutions homogènes sont $t \\mapsto \\lambda e^{-t}$. Les solutions de $(E)$ sont donc
$$y(t) = 2 + (t + \\lambda)e^{-t}, \\quad \\lambda \\in \\mathbb{R}.$$
$y(0) = 0$ donne $\\lambda = -2$ : $y(t) = 2 + (t - 2)e^{-t}$.

**4.** Sous la forme standard, l'équation est $y' - 3y = -6$ : le coefficient $a$ vaut $-3$. Les solutions homogènes sont donc $\\lambda e^{3t}$, et non $\\lambda e^{-3t}$. La solution constante $2$ est juste. Les solutions sont $y(t) = 2 + \\lambda e^{3t}$.

**Erreur fréquente.** Appliquer la condition initiale à la seule solution homogène. Elle s'applique à la solution complète.`
    },
    {
      id: "veto-06-ds-02",
      title: "Second ordre et superposition",
      difficulty: 2,
      points: 5,
      statement: `1. On considère l'équation $y'' + 2y' + 5y = 10$ sur $\\mathbb{R}$.
   a) Résoudre l'équation homogène associée.
   b) Déterminer la solution telle que $y(0) = 2$ et $y'(0) = 4$. Quelle est sa limite en $+\\infty$ ?
2. On considère l'équation $(E_1) : y'' - 3y' + 2y = e^t$.
   a) Résoudre l'équation homogène associée.
   b) Pourquoi ne peut-on pas trouver de solution particulière de la forme $t \\mapsto Ae^t$ ?
   c) Déterminer une solution particulière de la forme $t \\mapsto Ate^t$.
3. Déterminer toutes les solutions de $(E_2) : y'' - 3y' + 2y = e^t + 4$.
4. Déterminer la solution $y$ de $(E_2)$ telle que $y(0) = 2$ et $y'(0) = 0$. Donner sa limite et un équivalent simple en $+\\infty$.`,
      solution: `**1. a)** L'équation caractéristique $r^2 + 2r + 5 = 0$ a pour discriminant $-16$ et pour racines $-1 \\pm 2i$. Les solutions homogènes sont $t \\mapsto e^{-t}\\left(\\lambda\\cos(2t) + \\mu\\sin(2t)\\right)$.

**b)** La constante $\\dfrac{10}{5} = 2$ est une solution particulière. Donc $y(t) = 2 + e^{-t}\\left(\\lambda\\cos(2t) + \\mu\\sin(2t)\\right)$.
$y(0) = 2 + \\lambda = 2$, donc $\\lambda = 0$. Alors $y'(t) = \\mu e^{-t}\\left(2\\cos(2t) - \\sin(2t)\\right)$ et $y'(0) = 2\\mu = 4$, donc $\\mu = 2$.
La solution est $y(t) = 2 + 2e^{-t}\\sin(2t)$. Comme $|y(t) - 2| \\le 2e^{-t} \\to 0$, elle tend vers $2$.

**2. a)** $r^2 - 3r + 2 = (r-1)(r-2)$ : les solutions homogènes sont $t \\mapsto \\lambda e^t + \\mu e^{2t}$.

**b)** $t \\mapsto Ae^t$ est solution de l'équation homogène : le premier membre vaut $0$, et jamais $e^t$.

**c)** Si $y(t) = Ate^t$, alors $y'(t) = A(1+t)e^t$ et $y''(t) = A(2+t)e^t$. On reporte :
$$A\\left(2 + t - 3 - 3t + 2t\\right)e^t = -Ae^t.$$
Il faut $-A = 1$, donc $A = -1$ : $t \\mapsto -te^t$ est solution de $(E_1)$.

**3.** La constante $2$ est solution de $y'' - 3y' + 2y = 4$. Par superposition, $t \\mapsto -te^t + 2$ est solution de $(E_2)$. Les solutions de $(E_2)$ sont
$$y(t) = \\lambda e^t + \\mu e^{2t} - te^t + 2, \\quad (\\lambda, \\mu) \\in \\mathbb{R}^2.$$

**4.** $y(0) = \\lambda + \\mu + 2 = 2$, donc $\\mu = -\\lambda$. De plus $y'(t) = \\lambda e^t + 2\\mu e^{2t} - (1+t)e^t$, donc $y'(0) = \\lambda + 2\\mu - 1 = 0$. On obtient $\\mu = 1$ et $\\lambda = -1$ :
$$y(t) = e^{2t} - (1+t)e^t + 2.$$
On factorise : $y(t) = e^{2t}\\left(1 - (1+t)e^{-t} + 2e^{-2t}\\right)$. La parenthèse tend vers $1$ par croissances comparées. Donc $y(t) \\sim e^{2t}$ et $y(t) \\to +\\infty$.

**Erreur fréquente.** Déterminer $\\lambda$ et $\\mu$ avant d'avoir ajouté la solution particulière.`
    },
    {
      id: "veto-06-ds-03",
      title: "Quel quota de pêche une population supporte-t-elle ?",
      difficulty: 3,
      points: 6,
      statement: `L'effectif d'une population de poissons, rapporté à la capacité d'accueil du lac, est noté $y(t)$. Sans pêche, il suit le modèle logistique. On pêche une quantité constante $h > 0$ par unité de temps. Avec des unités bien choisies, le modèle devient
$$y' = y(1 - y) - h.$$

<svg class="geo-svg-figure" viewBox="0 0 400 230" width="400" height="230" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la croissance naturelle y facteur de 1 moins y, pour y entre 0 et 1 : elle vaut 0 en 0 et en 1, et son maximum est un quart. La droite horizontale de hauteur deux neuvièmes, qui représente la pêche, coupe la courbe aux points d'abscisses un tiers et deux tiers." xmlns="http://www.w3.org/2000/svg"><line x1="42" y1="200" x2="387" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="396,200 387,204.5 387,195.5" fill="var(--text-muted, #64748b)"/><line x1="46" y1="204" x2="46" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="46,4 50.5,13 41.5,13" fill="var(--text-muted, #64748b)"/><line x1="146" y1="197" x2="146" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="146" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1/3</text><line x1="246" y1="197" x2="246" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="246" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2/3</text><line x1="346" y1="197" x2="346" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="346" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1</text><line x1="43" y1="59" x2="49" y2="59" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="39" y="63.5" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">2/9</text><line x1="46" y1="59" x2="370" y2="59" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="146" y1="59" x2="146" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="3 3"/><line x1="246" y1="59" x2="246" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="3 3"/><polyline points="46,200 49.8,192.2 53.5,184.5 57.3,177.1 61,169.9 64.8,162.8 68.5,156 72.3,149.3 76,142.9 79.8,136.7 83.5,130.6 87.3,124.8 91,119.1 94.8,113.7 98.5,108.4 102.3,103.3 106,98.5 109.7,93.8 113.5,89.4 117.2,85.1 121,81 124.8,77.2 128.5,73.5 132.3,70 136,66.8 139.8,63.7 143.5,60.8 147.3,58.1 151,55.7 154.8,53.4 158.5,51.3 162.3,49.4 166,47.7 169.8,46.2 173.5,44.9 177.2,43.9 181,43 184.8,42.3 188.5,41.8 192.2,41.5 196,41.4 199.7,41.5 203.5,41.8 207.3,42.3 211,43 214.7,43.9 218.5,44.9 222.3,46.2 226,47.7 229.8,49.4 233.5,51.3 237.2,53.4 241,55.7 244.7,58.1 248.5,60.8 252.3,63.7 256,66.8 259.8,70 263.5,73.5 267.3,77.2 271,81 274.7,85.1 278.5,89.4 282.3,93.8 286,98.5 289.8,103.3 293.5,108.4 297.3,113.7 301,119.1 304.8,124.8 308.5,130.6 312.2,136.7 316,142.9 319.8,149.3 323.5,156 327.3,162.8 331,169.9 334.7,177.1 338.5,184.5 342.3,192.2 346,200" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="146" cy="59" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="246" cy="59" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="334" y="50.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">pêche</text><text x="196" y="33.8" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">croissance</text></svg>

1. Déterminer, selon la valeur de $h$, le nombre d'équilibres du modèle. Quel est le plus grand quota $h$ pour lequel un équilibre existe ?
2. On prend $h = \\dfrac29$.
   a) Vérifier que les équilibres sont $\\dfrac13$ et $\\dfrac23$, et que $y' = \\left(y - \\dfrac13\\right)\\left(\\dfrac23 - y\\right)$.
   b) On admet qu'une solution qui ne part pas d'un équilibre n'en atteint jamais un. Étudier le sens de variation de $y$ selon la valeur de $y(0)$. Quel équilibre est stable ?
3. On prend toujours $h = \\dfrac29$, avec $y(0) = \\dfrac12$. On pose $z = \\dfrac{y - \\frac13}{\\frac23 - y}$.
   a) Démontrer que $z' = \\dfrac13z$.
   b) En déduire $z(t)$, puis $y(t)$ et la limite de $y$ en $+\\infty$.
4. Compléter la fonction suivante, fondée sur la méthode d'Euler de pas p. Elle doit renvoyer la date approchée de disparition de la population, ou $-1$ si la population existe encore après n pas.
\`\`\`python
def disparition(y0, h, p, n):
    y = y0
    for k in range(n):
        y = ......
        if y <= 0:
            return ......
    return -1
\`\`\`
5. Le quota est fixé à $h = \\dfrac14$. Démontrer que $y$ est décroissante, quel que soit $y(0)$. Pourquoi ce quota est-il dangereux ?`,
      solution: `**1.** Un équilibre est une solution de $y(1-y) = h$, soit $y^2 - y + h = 0$, de discriminant $1 - 4h$.

• Si $h < \\dfrac14$ : deux équilibres, $\\dfrac{1 \\pm \\sqrt{1 - 4h}}{2}$, strictement positifs car leur produit $h$ et leur somme $1$ le sont.
• Si $h = \\dfrac14$ : un seul équilibre, $\\dfrac12$.
• Si $h > \\dfrac14$ : aucun équilibre.

Le plus grand quota pour lequel un équilibre existe est $h = \\dfrac14$. C'est la croissance naturelle maximale, atteinte en $y = \\dfrac12$.

**2. a)** $\\left(y - \\dfrac13\\right)\\left(\\dfrac23 - y\\right) = \\dfrac23y - y^2 - \\dfrac29 + \\dfrac13y = y(1-y) - \\dfrac29$. Le second membre s'annule bien en $\\dfrac13$ et en $\\dfrac23$ seulement.

**b)** $y'$ est strictement positif pour $\\dfrac13 < y < \\dfrac23$ et strictement négatif en dehors de $\\left[\\dfrac13 ; \\dfrac23\\right]$.

• Si $y(0) = \\dfrac13$ ou $y(0) = \\dfrac23$, $y$ est constante.
• Si $y(0) > \\dfrac23$, $y$ décroît, en restant au-dessus de $\\dfrac23$.
• Si $\\dfrac13 < y(0) < \\dfrac23$, $y$ croît, en restant dans cet intervalle.
• Si $y(0) < \\dfrac13$, $y$ décroît : la population va vers la disparition.

Les solutions voisines de $\\dfrac23$ s'en rapprochent : cet équilibre est stable. Celles qui partent près de $\\dfrac13$ s'en éloignent : il est instable.

**3. a)** $y(t)$ reste dans $\\left]\\dfrac13 ; \\dfrac23\\right[$, donc $z$ est définie et dérivable. On dérive le quotient :
$$z' = \\frac{y'\\left(\\frac23 - y\\right) + \\left(y - \\frac13\\right)y'}{\\left(\\frac23 - y\\right)^2} = \\frac{\\frac13y'}{\\left(\\frac23 - y\\right)^2} = \\frac13 \\times \\frac{y - \\frac13}{\\frac23 - y} = \\frac13z.$$

**b)** $z(0) = \\dfrac{1/6}{1/6} = 1$, donc $z(t) = e^{t/3}$. On isole $y$ : $z\\left(\\dfrac23 - y\\right) = y - \\dfrac13$, donc $y(1 + z) = \\dfrac13 + \\dfrac23z$ et
$$y(t) = \\frac{1 + 2e^{t/3}}{3\\left(1 + e^{t/3}\\right)} = \\frac{e^{-t/3} + 2}{3\\left(e^{-t/3} + 1\\right)} \\to \\frac23.$$
Contrôle : $y(0) = \\dfrac36 = \\dfrac12$.

**4.** Un pas d'Euler ajoute p fois la dérivée. À la fin du tour k, on a fait k + 1 pas :
\`\`\`python
        y = y + p * (y * (1 - y) - h)
        if y <= 0:
            return (k + 1) * p
\`\`\`

**5.** $y' = y - y^2 - \\dfrac14 = -\\left(y - \\dfrac12\\right)^2 \\le 0$ : $y$ est décroissante.
Si $y(0) > \\dfrac12$, la population descend vers $\\dfrac12$. Mais dès que l'effectif passe un peu au-dessous de $\\dfrac12$, à cause d'une maladie ou d'une erreur de comptage, il s'éloigne de cet équilibre et décroît jusqu'à la disparition. Avec un quota plus faible, comme $\\dfrac29$, une petite perturbation autour de $\\dfrac23$ se corrige d'elle-même.

**Erreur fréquente.** Conclure qu'une population est en sécurité parce qu'un équilibre existe. Il faut qu'il soit stable, et que l'effectif de départ soit du bon côté de l'équilibre instable.`
    },
    {
      id: "veto-06-ds-04",
      title: "Du forçage à la résonance",
      difficulty: 3,
      points: 7,
      statement: `Un système oscillant est soumis à une excitation périodique de pulsation $\\omega > 0$. On étudie, sur $\\mathbb{R}$, l'équation $(E_\\omega) : y'' + y = \\cos(\\omega t)$, avec les conditions $y(0) = 0$ et $y'(0) = 0$.

1. Résoudre l'équation homogène $y'' + y = 0$.
2. On suppose $\\omega \\neq 1$. Chercher une solution particulière de la forme $t \\mapsto A\\cos(\\omega t)$. En déduire que la solution cherchée est
$$y_\\omega(t) = \\frac{\\cos(\\omega t) - \\cos t}{1 - \\omega^2}.$$
Démontrer que cette fonction est bornée sur $\\mathbb{R}$.
3. On suppose $\\omega = 1$.
   a) Déterminer une solution particulière de la forme $t \\mapsto At\\cos t + Bt\\sin t$.
   b) En déduire que la solution cherchée est $y_1(t) = \\dfrac{t\\sin t}{2}$. Démontrer qu'elle n'est pas bornée sur $[0 ; +\\infty[$.
4. Soit $t$ un réel fixé. Démontrer que $y_\\omega(t) \\to y_1(t)$ quand $\\omega \\to 1$.
5. On ajoute un frottement : $y'' + 2y' + y = \\cos t$. Déterminer toutes les solutions, en cherchant une solution particulière de la forme $t \\mapsto A\\cos t + B\\sin t$. Sont-elles bornées sur $[0 ; +\\infty[$ ? Quel est l'effet du frottement ?`,
      solution: `**1.** L'équation caractéristique $r^2 + 1 = 0$ a pour racines $\\pm i$. Les solutions sont $t \\mapsto \\lambda\\cos t + \\mu\\sin t$.

**2.** Si $y(t) = A\\cos(\\omega t)$, alors $y''(t) + y(t) = A(1 - \\omega^2)\\cos(\\omega t)$. Comme $\\omega > 0$ et $\\omega \\neq 1$, $1 - \\omega^2 \\neq 0$ et $A = \\dfrac{1}{1 - \\omega^2}$ convient. Les solutions sont
$$y(t) = \\frac{\\cos(\\omega t)}{1 - \\omega^2} + \\lambda\\cos t + \\mu\\sin t.$$
$y(0) = 0$ donne $\\lambda = -\\dfrac{1}{1 - \\omega^2}$. $y'(0) = \\mu = 0$. On obtient la formule annoncée.
Pour tout $t$, $|y_\\omega(t)| \\le \\dfrac{2}{|1 - \\omega^2|}$ : la fonction est bornée.

**3. a)** Soit $y(t) = At\\cos t + Bt\\sin t$. On dérive deux fois :
$$y'(t) = A\\cos t + B\\sin t - At\\sin t + Bt\\cos t$$
$$y''(t) = -2A\\sin t + 2B\\cos t - At\\cos t - Bt\\sin t$$
Donc $y''(t) + y(t) = -2A\\sin t + 2B\\cos t$. Il suffit que $A = 0$ et $B = \\dfrac12$ : $t \\mapsto \\dfrac{t\\sin t}{2}$ convient.

**b)** Les solutions sont $\\dfrac{t\\sin t}{2} + \\lambda\\cos t + \\mu\\sin t$. $y(0) = \\lambda = 0$. La dérivée de $\\dfrac{t\\sin t}{2}$ est $\\dfrac{\\sin t + t\\cos t}{2}$, nulle en $0$, donc $y'(0) = \\mu = 0$. D'où $y_1(t) = \\dfrac{t\\sin t}{2}$.
Pour $t_n = \\dfrac{\\pi}{2} + 2n\\pi$, $\\sin t_n = 1$ et $y_1(t_n) = \\dfrac{t_n}{2} \\to +\\infty$ : $y_1$ n'est pas bornée.

**4.** On fixe $t$ et on pose $c(\\omega) = \\cos(\\omega t)$, dérivable, avec $c'(\\omega) = -t\\sin(\\omega t)$. Pour $\\omega \\neq 1$ :
$$y_\\omega(t) = \\frac{c(\\omega) - c(1)}{(1 - \\omega)(1 + \\omega)} = -\\frac{1}{1 + \\omega} \\times \\frac{c(\\omega) - c(1)}{\\omega - 1}.$$
Quand $\\omega \\to 1$, le taux d'accroissement tend vers $c'(1) = -t\\sin t$, et $\\dfrac{1}{1+\\omega} \\to \\dfrac12$. Donc $y_\\omega(t) \\to \\dfrac{t\\sin t}{2} = y_1(t)$.

**5.** L'équation caractéristique $r^2 + 2r + 1 = (r+1)^2 = 0$ a une racine double, $-1$. Les solutions homogènes sont $t \\mapsto (\\lambda + \\mu t)e^{-t}$.
On cherche une solution particulière $A\\cos t + B\\sin t$. On reporte : $y'' + y = 0$, et il reste $2y' = -2A\\sin t + 2B\\cos t = \\cos t$. Donc $A = 0$ et $B = \\dfrac12$.
Les solutions sont $y(t) = (\\lambda + \\mu t)e^{-t} + \\dfrac{\\sin t}{2}$.
La fonction $t \\mapsto (\\lambda + \\mu t)e^{-t}$ est continue et tend vers $0$ en $+\\infty$ : elle est bornée sur $[0 ; +\\infty[$. Toutes les solutions sont donc bornées.
Le frottement empêche l'amplitude de croître sans fin : après un régime transitoire, l'oscillation a une amplitude voisine de $\\dfrac12$.

**Erreur fréquente.** À la question 3, chercher $A\\cos t + B\\sin t$ : c'est déjà une solution homogène, et le premier membre est toujours nul.`
    },
    {
      id: "veto-06-ds-05",
      title: "Échanges entre le sang et les tissus",
      difficulty: 4,
      points: 8,
      statement: `On injecte dans le sang d'un animal une dose de $3$ mg d'un médicament. On note $x(t)$ la quantité présente dans le sang et $y(t)$ la quantité présente dans les tissus, en mg, $t$ heures après l'injection. Chaque heure :

• le sang cède aux tissus une quantité au taux $1$, et les tissus en cèdent au sang au taux $2$ ;
• les reins éliminent le médicament du sang au taux $2$.

Le modèle s'écrit donc
$$x'(t) = -3x(t) + 2y(t) \\qquad y'(t) = x(t) - 2y(t) \\qquad x(0) = 3 \\qquad y(0) = 0$$

1. Expliquer le coefficient $-3$ de la première équation. Que vaut $x'(t) + y'(t)$ ? Interpréter.
2. On pose $p = x + 2y$ et $q = x - y$.
   a) Démontrer que $p' = -p$ et que $q' = -4q$.
   b) En déduire $p(t)$ et $q(t)$, puis démontrer que
$$x(t) = e^{-t} + 2e^{-4t} \\qquad y(t) = e^{-t} - e^{-4t}.$$
3. a) À quel instant la quantité présente dans les tissus est-elle maximale ?
   b) Démontrer que $x(t) > y(t)$ pour tout $t \\ge 0$, puis que $\\dfrac{x(t)}{y(t)} \\to 1$ quand $t \\to +\\infty$.
4. Calculer $\\displaystyle\\int_0^{+\\infty} 2x(t)\\,dt$ et interpréter le résultat.
5. Soit $A = \\begin{pmatrix} -3 & 2 \\\\ 1 & -2 \\end{pmatrix}$. Déterminer les valeurs propres de $A$. Quel lien observe-t-on avec les solutions du système ?
6. La fonction suivante doit renvoyer les valeurs approchées de $x$ et de $y$ après n pas de la méthode d'Euler, avec un pas h.
\`\`\`python
def euler(h, n):
    x, y = 3, 0
    for k in range(n):
        x = x + h * (-3 * x + 2 * y)
        y = y + h * (x - 2 * y)
    return x, y
\`\`\`
Elle contient une erreur. Laquelle ? La corriger.`,
      solution: `**1.** Le sang perd du médicament de deux façons : vers les tissus (taux $1$) et par les reins (taux $2$). Le taux total de perte est $1 + 2 = 3$.
$x'(t) + y'(t) = -2x(t)$ : les échanges internes se compensent. La quantité totale dans l'animal ne diminue que par l'élimination rénale.

**2. a)** $p' = x' + 2y' = -3x + 2y + 2x - 4y = -x - 2y = -p$.
$q' = x' - y' = -3x + 2y - x + 2y = -4x + 4y = -4q$.

**b)** $p(0) = 3$ et $q(0) = 3$. Donc $p(t) = 3e^{-t}$ et $q(t) = 3e^{-4t}$.
On retrouve $x$ et $y$ : $p - q = 3y$ et $p + 2q = 3x$. Donc
$$x = \\frac{p + 2q}{3} = e^{-t} + 2e^{-4t} \\qquad y = \\frac{p - q}{3} = e^{-t} - e^{-4t}.$$

**3. a)** $y'(t) = -e^{-t} + 4e^{-4t} = e^{-4t}\\left(4 - e^{3t}\\right)$, positif si et seulement si $3t \\le \\ln 4$. La fonction $y$ croît jusqu'à $t = \\dfrac{\\ln 4}{3}$, puis décroît. La quantité dans les tissus est maximale au bout de $\\dfrac{2\\ln 2}{3}$ heure, soit environ $28$ minutes.

**b)** $x(t) - y(t) = q(t) = 3e^{-4t} > 0$. Et, pour $t > 0$,
$$\\frac{x(t)}{y(t)} = \\frac{1 + 2e^{-3t}}{1 - e^{-3t}} \\to 1.$$

**4.** Pour $X \\ge 0$ :
$$\\int_0^X 2x(t)\\,dt = \\left[-2e^{-t} - e^{-4t}\\right]_0^X = 3 - 2e^{-X} - e^{-4X} \\to 3.$$
L'intégrale converge et vaut $3$. C'est la quantité totale éliminée par les reins : on retrouve la dose injectée.

**5.** $\\lambda$ est valeur propre si et seulement si $(-3-\\lambda)(-2-\\lambda) - 2 = 0$, soit $\\lambda^2 + 5\\lambda + 4 = 0$. Les valeurs propres sont $-1$ et $-4$ : ce sont les coefficients de $t$ dans les exponentielles des solutions.

**6.** À la dernière ligne de la boucle, y est mis à jour avec la **nouvelle** valeur de x, déjà modifiée à la ligne précédente. Dans la méthode d'Euler, les deux dérivées se calculent avec les valeurs du pas précédent. Il faut une affectation simultanée :
\`\`\`python
        x, y = x + h * (-3 * x + 2 * y), y + h * (x - 2 * y)
\`\`\`

**Erreur fréquente.** À la question 3, comparer seulement les limites : $x$ et $y$ tendent tous deux vers $0$, ce qui ne dit rien de leur quotient. Il faut factoriser par $e^{-t}$.`
    }
  ],
  "veto-07": [
    {
      id: "veto-07-ds-01",
      title: "Dérivées partielles et petites variations",
      difficulty: 1,
      points: 4,
      statement: `On considère la fonction $f$ définie sur $\\mathbb{R}^2$ par $f(x, y) = x^2y - xy^2 + 3x$.

1. Calculer les dérivées partielles de $f$.
2. Déterminer le gradient de $f$ au point $(1, 2)$.
3. En déduire une valeur approchée de $f(1{,}01 ; 1{,}98)$. On ne demande pas d'estimer l'erreur.
4. Calculer les dérivées partielles d'ordre $2$ de $f$ et vérifier l'égalité des dérivées croisées.
5. Démontrer que $f$ n'a aucun point critique sur l'ouvert $U = \\{(x, y) \\in \\mathbb{R}^2 : x > 0 \\text{ et } y < 0\\}$.
6. On pose $g(t) = f(t, t)$. Calculer $g'(t)$ de deux façons : directement, puis avec les dérivées partielles.`,
      solution: `**1.** Pour dériver par rapport à $x$, on traite $y$ comme une constante, et inversement :
$$\\frac{\\partial f}{\\partial x}(x, y) = 2xy - y^2 + 3 \\qquad \\frac{\\partial f}{\\partial y}(x, y) = x^2 - 2xy.$$

**2.** $\\nabla f(1, 2) = (4 - 4 + 3,\\ 1 - 4) = (3, -3)$.

**3.** $f$ est de classe $C^1$ (c'est un polynôme) et $f(1, 2) = 2 - 4 + 3 = 1$. Avec $h = 0{,}01$ et $k = -0{,}02$ :
$$f(1{,}01 ; 1{,}98) \\approx 1 + 0{,}01 \\times 3 + (-0{,}02) \\times (-3) = 1{,}09.$$

**4.** $\\dfrac{\\partial^2 f}{\\partial x^2} = 2y$ ; $\\dfrac{\\partial^2 f}{\\partial y^2} = -2x$ ; $\\dfrac{\\partial^2 f}{\\partial y\\,\\partial x} = 2x - 2y$ ; $\\dfrac{\\partial^2 f}{\\partial x\\,\\partial y} = 2x - 2y$. Les dérivées croisées sont égales, comme l'annonce le théorème de Schwarz pour une fonction de classe $C^2$.

**5.** Au point critique, on aurait $x^2 - 2xy = x(x - 2y) = 0$. Sur $U$, $x > 0$ et $x - 2y > 0$ car $y < 0$ : le produit est strictement positif. Le gradient ne s'annule donc jamais sur $U$.

**6.** Directement : $g(t) = t^3 - t^3 + 3t = 3t$, donc $g'(t) = 3$.
Avec les dérivées partielles, ici $x(t) = y(t) = t$ et $x'(t) = y'(t) = 1$ :
$$g'(t) = \\frac{\\partial f}{\\partial x}(t, t) + \\frac{\\partial f}{\\partial y}(t, t) = (2t^2 - t^2 + 3) + (t^2 - 2t^2) = 3.$$

**Erreur fréquente.** Dans la dérivée par rapport à $x$, garder le terme $x^2$ : la dérivée de $x^2y$ par rapport à $x$ est $2xy$, et rien d'autre.`
    },
    {
      id: "veto-07-ds-02",
      title: "Minimum ou point col ?",
      difficulty: 2,
      points: 5,
      statement: `On considère les fonctions définies sur $\\mathbb{R}^2$ par
$$f(x, y) = x^2 + xy + y^2 - 3y \\qquad g(x, y) = x^2 + 3xy + y^2$$

1. a) Démontrer que $f$ a un unique point critique $A$, que l'on déterminera. Calculer $f(A)$.
   b) Pour $h$ et $k$ réels, calculer $D(h, k) = f(-1 + h, 2 + k) - f(-1, 2)$.
   c) Vérifier que $h^2 + hk + k^2 = \\left(h + \\dfrac k2\\right)^2 + \\dfrac34k^2$. En déduire que $f$ a en $A$ un minimum global.
2. a) Démontrer que $g$ a pour seul point critique $(0, 0)$.
   b) Étudier les fonctions $x \\mapsto g(x, 0)$ et $y \\mapsto g(0, y)$. Que pourrait-on croire ?
   c) Calculer $g(h, -h)$. Conclure.
3. Une fonction de classe $C^1$ sur un ouvert, qui a un unique point critique, a-t-elle toujours un extremum en ce point ?`,
      solution: `**1. a)** $f$ est de classe $C^1$ sur l'ouvert $\\mathbb{R}^2$. On résout
$$\\frac{\\partial f}{\\partial x} = 2x + y = 0 \\qquad \\frac{\\partial f}{\\partial y} = x + 2y - 3 = 0.$$
La première équation donne $y = -2x$. On reporte : $x - 4x = 3$, donc $x = -1$ et $y = 2$. Le seul point critique est $A(-1, 2)$, et $f(A) = 1 - 2 + 4 - 6 = -3$.

**b)** $f(-1+h, 2+k) = (h-1)^2 + (h-1)(k+2) + (k+2)^2 - 3(k+2)$. On développe :
$$h^2 - 2h + 1 + hk + 2h - k - 2 + k^2 + 4k + 4 - 3k - 6 = h^2 + hk + k^2 - 3.$$
Donc $D(h, k) = h^2 + hk + k^2$. Les termes de degré $1$ ont disparu, ce qui est normal en un point critique.

**c)** $\\left(h + \\dfrac k2\\right)^2 + \\dfrac34k^2 = h^2 + hk + \\dfrac{k^2}{4} + \\dfrac34k^2 = h^2 + hk + k^2$.
C'est une somme de deux carrés : $D(h, k) \\ge 0$ pour **tous** $h$ et $k$. Donc $f(x, y) \\ge -3$ sur $\\mathbb{R}^2$ : $f$ a en $A$ un minimum global, égal à $-3$.

**2. a)** $2x + 3y = 0$ et $3x + 2y = 0$. En multipliant la première équation par $3$ et la seconde par $2$, on obtient $9y - 4y = 0$, donc $y = 0$, puis $x = 0$.

**b)** $g(x, 0) = x^2$ et $g(0, y) = y^2$ : ces deux fonctions ont un minimum en $0$. On pourrait croire que $g$ a un minimum en $(0, 0)$.

**c)** $g(h, -h) = h^2 - 3h^2 + h^2 = -h^2 < 0$ pour $h \\neq 0$, alors que $g(h, 0) = h^2 > 0$ et $g(0, 0) = 0$. Aussi près qu'on veut de $(0, 0)$, $g$ prend des valeurs strictement positives et strictement négatives : il n'y a pas d'extremum. C'est un point col.

**3.** Non : $g$ est un contre-exemple. L'annulation du gradient est nécessaire, mais pas suffisante.

**Erreur fréquente.** Conclure à un minimum en étudiant $g$ seulement le long des deux axes. Il faut examiner tous les couples $(h, k)$.`
    },
    {
      id: "veto-07-ds-03",
      title: "Peser un bovin avec un mètre ruban",
      difficulty: 3,
      points: 6,
      statement: `Quand il n'a pas de balance, un vétérinaire estime la masse $m$ d'un bovin (en kg) à partir de son tour de poitrine $C$ et de sa longueur $L$ (en mètres). On utilise ici le modèle
$$m(C, L) = 80C^2L, \\quad \\text{avec } C > 0 \\text{ et } L > 0.$$
Pour une vache, on mesure $C = 2$ et $L = 1{,}5$.

1. Calculer la masse estimée de cette vache.
2. a) Calculer les dérivées partielles de $m$, puis leur valeur au point $(2 ; 1{,}5)$.
   b) Estimer l'erreur commise sur la masse si l'on surestime $C$ de $2$ cm. Même question pour $L$. Quelle mesure faut-il soigner le plus ?
3. On note $\\Delta C$ et $\\Delta L$ de petites erreurs, et $\\Delta m$ la variation approchée de la masse. Démontrer que
$$\\frac{\\Delta m}{m} = 2\\frac{\\Delta C}{C} + \\frac{\\Delta L}{L}.$$
En déduire l'erreur relative sur $m$ quand $C$ et $L$ sont toutes deux surestimées de $1\\,\\%$.
4. La figure montre trois lignes de niveau de $m$.

<svg class="geo-svg-figure" viewBox="0 0 360 300" width="360" height="300" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois lignes de niveau de la masse, dans le plan où l'abscisse est le tour de poitrine C et l'ordonnée la longueur L. Ce sont des courbes décroissantes, pour 400, 480 et 560 kilogrammes, la plus haute correspondant à la plus grande masse. Le point de coordonnées 2 et 1,5 est sur la courbe 480." xmlns="http://www.w3.org/2000/svg"><line x1="44" y1="270" x2="347" y2="270" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="356,270 347,274.5 347,265.5" fill="var(--text-muted, #64748b)"/><line x1="48" y1="274" x2="48" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="48,4 52.5,13 43.5,13" fill="var(--text-muted, #64748b)"/><line x1="71.5" y1="267" x2="71.5" y2="273" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="71.5" y="288" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1,5</text><line x1="189.1" y1="267" x2="189.1" y2="273" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="189.1" y="288" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><line x1="306.7" y1="267" x2="306.7" y2="273" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="306.7" y="288" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2,5</text><line x1="45" y1="252.5" x2="51" y2="252.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="41" y="257" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">1</text><line x1="45" y1="164.9" x2="51" y2="164.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="41" y="169.4" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">1,5</text><line x1="45" y1="77.3" x2="51" y2="77.3" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="41" y="81.8" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">2</text><polyline points="71.5,38.4 73.9,43.5 76.2,48.6 78.6,53.5 80.9,58.3 83.3,63.1 85.6,67.8 88,72.3 90.3,76.8 92.7,81.2 95,85.5 97.4,89.8 99.7,93.9 102.1,98 104.4,102 106.8,105.9 109.2,109.8 111.5,113.6 113.9,117.3 116.2,121 118.6,124.6 120.9,128.1 123.3,131.6 125.6,135 128,138.4 130.3,141.7 132.7,144.9 135,148.1 137.4,151.2 139.7,154.3 142.1,157.3 144.4,160.3 146.8,163.2 149.1,166.1 151.5,169 153.8,171.7 156.2,174.5 158.5,177.2 160.9,179.8 163.2,182.5 165.6,185 168,187.6 170.3,190.1 172.7,192.5 175,194.9 177.4,197.3 179.7,199.7 182.1,202 184.4,204.2 186.8,206.5 189.1,208.7 191.5,210.9 193.8,213 196.2,215.1 198.5,217.2 200.9,219.2 203.2,221.3 205.6,223.2 207.9,225.2 210.3,227.1 212.6,229 215,230.9 217.3,232.8 219.7,234.6 222,236.4 224.4,238.2 226.8,239.9 229.1,241.7 231.5,243.4 233.8,245 236.2,246.7 238.5,248.3 240.9,249.9 243.2,251.5 245.6,253.1 247.9,254.6 250.3,256.2 252.6,257.7 255,259.2 257.3,260.6 259.7,262.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="99.7,27.2 102.3,32.6 104.9,37.8 107.5,43 110.1,48.1 112.7,53 115.3,57.9 117.9,62.7 120.4,67.4 123,72 125.6,76.5 128.2,80.9 130.8,85.2 133.4,89.5 136,93.7 138.6,97.8 141.1,101.8 143.7,105.8 146.3,109.7 148.9,113.5 151.5,117.2 154.1,120.9 156.7,124.5 159.2,128.1 161.8,131.5 164.4,135 167,138.3 169.6,141.7 172.2,144.9 174.8,148.1 177.4,151.2 179.9,154.3 182.5,157.4 185.1,160.4 187.7,163.3 190.3,166.2 192.9,169.1 195.5,171.8 198.1,174.6 200.6,177.3 203.2,180 205.8,182.6 208.4,185.2 211,187.7 213.6,190.2 216.2,192.7 218.8,195.1 221.3,197.5 223.9,199.9 226.5,202.2 229.1,204.5 231.7,206.7 234.3,208.9 236.9,211.1 239.5,213.2 242,215.4 244.6,217.4 247.2,219.5 249.8,221.5 252.4,223.5 255,225.5 257.6,227.4 260.2,229.3 262.7,231.2 265.3,233.1 267.9,234.9 270.5,236.7 273.1,238.5 275.7,240.2 278.3,241.9 280.8,243.7 283.4,245.3 286,247 288.6,248.6 291.2,250.2 293.8,251.8 296.4,253.4 299,255 301.5,256.5 304.1,258 306.7,259.5" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><polyline points="132.7,31.8 135,36.2 137.3,40.5 139.6,44.8 142,49 144.3,53.1 146.6,57.2 148.9,61.2 151.3,65.1 153.6,68.9 155.9,72.7 158.2,76.5 160.5,80.2 162.9,83.8 165.2,87.4 167.5,90.9 169.8,94.3 172.2,97.7 174.5,101.1 176.8,104.4 179.1,107.6 181.4,110.9 183.8,114 186.1,117.1 188.4,120.2 190.7,123.2 193.1,126.2 195.4,129.1 197.7,132 200,134.8 202.4,137.6 204.7,140.4 207,143.1 209.3,145.8 211.6,148.5 214,151.1 216.3,153.7 218.6,156.2 220.9,158.7 223.3,161.2 225.6,163.6 227.9,166 230.2,168.4 232.5,170.7 234.9,173 237.2,175.3 239.5,177.6 241.8,179.8 244.2,182 246.5,184.1 248.8,186.2 251.1,188.3 253.4,190.4 255.8,192.5 258.1,194.5 260.4,196.5 262.7,198.5 265.1,200.4 267.4,202.3 269.7,204.2 272,206.1 274.4,207.9 276.7,209.8 279,211.6 281.3,213.3 283.6,215.1 286,216.8 288.3,218.6 290.6,220.3 292.9,221.9 295.3,223.6 297.6,225.2 299.9,226.8 302.2,228.4 304.5,230 306.9,231.6 309.2,233.1 311.5,234.6 313.8,236.1 316.2,237.6 318.5,239.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="189.1" cy="164.9" r="4.5" fill="var(--text-main, #0f172a)"/><text x="262" y="264.7" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-bleu, #2563eb)" text-anchor="start">400</text><text x="309.1" y="262.1" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-rouge, #dc2626)" text-anchor="start">480</text><text x="320.8" y="236.7" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-vert, #047857)" text-anchor="start">560</text><text x="337.3" y="288" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">C</text><text x="58" y="16" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="start">L</text></svg>

   a) Donner l'équation de la ligne de niveau $480$, sous la forme $L = \\varphi(C)$. Calculer le coefficient directeur de sa tangente au point $(2 ; 1{,}5)$.
   b) Vérifier que le gradient de $m$ en ce point est orthogonal à cette tangente.
5. Une génisse grandit : à un instant donné, $C = 2$, $L = 1{,}5$, le tour de poitrine augmente de $1$ cm par mois et la longueur de $0{,}5$ cm par mois. À quelle vitesse sa masse augmente-t-elle ?`,
      solution: `**1.** $m(2 ; 1{,}5) = 80 \\times 4 \\times 1{,}5 = 480$ kg.

**2. a)** $\\dfrac{\\partial m}{\\partial C}(C, L) = 160CL$ et $\\dfrac{\\partial m}{\\partial L}(C, L) = 80C^2$. Au point $(2 ; 1{,}5)$, elles valent $480$ et $320$, en kg par mètre.

**b)** Pour $\\Delta C = 0{,}02$ m : l'erreur est d'environ $480 \\times 0{,}02 = 9{,}6$ kg. Pour $\\Delta L = 0{,}02$ m : environ $320 \\times 0{,}02 = 6{,}4$ kg. Il faut surtout soigner la mesure du tour de poitrine.

**3.** $m$ est de classe $C^1$, donc $\\Delta m = 160CL\\,\\Delta C + 80C^2\\,\\Delta L$. On divise par $m = 80C^2L \\neq 0$ :
$$\\frac{\\Delta m}{m} = \\frac{160CL}{80C^2L}\\Delta C + \\frac{80C^2}{80C^2L}\\Delta L = 2\\frac{\\Delta C}{C} + \\frac{\\Delta L}{L}.$$
Avec $1\\,\\%$ sur chaque mesure, l'erreur relative sur la masse est d'environ $2 \\times 1\\,\\% + 1\\,\\% = 3\\,\\%$.

**4. a)** $80C^2L = 480 \\iff L = \\dfrac{6}{C^2}$. Alors $\\varphi'(C) = -\\dfrac{12}{C^3}$ et $\\varphi'(2) = -\\dfrac{12}{8} = -\\dfrac32$.

**b)** La tangente est dirigée par le vecteur $\\left(1, -\\dfrac32\\right)$. Le gradient est $(480, 320)$. Leur produit scalaire est $480 - \\dfrac32 \\times 320 = 480 - 480 = 0$ : ils sont orthogonaux.

**5.** On dérive le long de la trajectoire $t \\mapsto (C(t), L(t))$ :
$$\\frac{d}{dt}m(C(t), L(t)) = C'(t)\\,\\frac{\\partial m}{\\partial C} + L'(t)\\,\\frac{\\partial m}{\\partial L} = 0{,}01 \\times 480 + 0{,}005 \\times 320 = 4{,}8 + 1{,}6 = 6{,}4.$$
La masse augmente de $6{,}4$ kg par mois.

**Erreur fréquente.** Oublier l'une des deux contributions à la question 5, ou garder les longueurs en centimètres alors que le modèle est écrit en mètres.`
    },
    {
      id: "veto-07-ds-04",
      title: "Ajuster une droite à trois mesures",
      difficulty: 3,
      points: 7,
      statement: `On a relevé le nombre $y$ de tiques (en centaines) sur une parcelle à trois dates $x$ (en semaines). On cherche la droite d'équation $y = ax + b$ la plus proche des points.

| $x_i$ | $0$ | $1$ | $2$ |
|:---:|:---:|:---:|:---:|
| $y_i$ | $1$ | $2$ | $6$ |

On pose $f(a, b) = \\displaystyle\\sum_{i=1}^{3} (y_i - ax_i - b)^2$.

1. Écrire $f(a, b)$ comme une somme de trois carrés. Que mesure ce nombre ?
2. Calculer les dérivées partielles de $f$, puis démontrer que $f$ a un unique point critique $(a_0, b_0)$. Vérifier que $a_0 = \\dfrac52$ et $b_0 = \\dfrac12$.
3. Calculer $f(a_0, b_0)$.
4. a) Démontrer que, pour tous réels $h$ et $k$,
$$f(a_0 + h, b_0 + k) - f(a_0, b_0) = k^2 + (h+k)^2 + (2h+k)^2.$$
   b) En déduire que $f$ a en $(a_0, b_0)$ un minimum global, et qu'il n'est atteint qu'en ce point.
5. Retrouver $a_0$ et $b_0$ avec les formules de la covariance et de la variance.
6. On impose maintenant à la droite de passer par le point $(0, 1)$, premier relevé jugé très sûr. Déterminer le réel $a$ qui rend minimale la somme $f(a, 1)$. Comparer cette somme minimale à $f(a_0, b_0)$ : le résultat était-il prévisible ?`,
      solution: `**1.** $f(a, b) = (1 - b)^2 + (2 - a - b)^2 + (6 - 2a - b)^2$. C'est la somme des carrés des écarts verticaux entre les points et la droite.

**2.** $f$ est de classe $C^1$ sur l'ouvert $\\mathbb{R}^2$ :
$$\\frac{\\partial f}{\\partial a}(a, b) = -2(2 - a - b) - 4(6 - 2a - b) = 10a + 6b - 28$$
$$\\frac{\\partial f}{\\partial b}(a, b) = -2(1 - b) - 2(2 - a - b) - 2(6 - 2a - b) = 6a + 6b - 18$$
Un point critique vérifie $10a + 6b = 28$ et $6a + 6b = 18$. Par différence, $4a = 10$, donc $a_0 = \\dfrac52$, puis $b_0 = 3 - \\dfrac52 = \\dfrac12$. Le point critique est unique.

**3.** Les écarts sont $1 - \\dfrac12 = \\dfrac12$ ; $2 - 3 = -1$ ; $6 - \\dfrac{11}{2} = \\dfrac12$. Donc $f(a_0, b_0) = \\dfrac14 + 1 + \\dfrac14 = \\dfrac32$.

**4. a)** Les écarts deviennent $\\dfrac12 - k$ ; $-1 - (h+k)$ ; $\\dfrac12 - (2h+k)$. On développe les trois carrés :
$$f(a_0+h, b_0+k) = \\frac32 - k + 2(h+k) - (2h+k) + k^2 + (h+k)^2 + (2h+k)^2.$$
Les termes de degré $1$ se compensent : $-k + 2h + 2k - 2h - k = 0$. On obtient l'égalité annoncée.

**b)** Une somme de carrés est positive : $f(a_0+h, b_0+k) \\ge f(a_0, b_0)$ pour tous $h$ et $k$. Le minimum est global.
Il y a égalité si et seulement si les trois carrés sont nuls : $k = 0$ et $h + k = 0$, donc $h = k = 0$. Le minimum n'est atteint qu'en $(a_0, b_0)$.

**5.** $\\overline x = 1$ et $\\overline y = 3$. La covariance est $\\dfrac{(-1)(-2) + 0 \\times (-1) + 1 \\times 3}{3} = \\dfrac53$ et la variance de $x$ est $\\dfrac{1 + 0 + 1}{3} = \\dfrac23$. Donc $a_0 = \\dfrac{5/3}{2/3} = \\dfrac52$ et $b_0 = 3 - \\dfrac52 \\times 1 = \\dfrac12$.

**6.** $f(a, 1) = 0 + (1 - a)^2 + (5 - 2a)^2 = 5a^2 - 22a + 26$. Ce trinôme est minimal pour $a = \\dfrac{22}{10} = \\dfrac{11}{5}$. La somme vaut alors
$$\\left(-\\frac65\\right)^2 + \\left(\\frac35\\right)^2 = \\frac{36 + 9}{25} = \\frac95.$$
$\\dfrac95 > \\dfrac32$ : c'était prévisible, car $\\dfrac32$ est le minimum de $f$ sur **tous** les couples $(a, b)$. Une contrainte ne peut pas améliorer l'ajustement.

**Erreur fréquente.** Dériver par rapport à $x$ et à $y$. Ici, les $x_i$ et les $y_i$ sont des nombres connus ; les variables sont $a$ et $b$.`
    },
    {
      id: "veto-07-ds-05",
      title: "Descendre vers un minimum pas à pas",
      difficulty: 4,
      points: 8,
      statement: `On considère la fonction $f$ définie sur $\\mathbb{R}^2$ par $f(x, y) = x^4 + y^4 - 4xy$.

**Partie A. Recherche des extremums**

1. Calculer les dérivées partielles de $f$. Démontrer que ses points critiques sont $(0, 0)$, $(1, 1)$ et $(-1, -1)$.
2. En étudiant $f(h, h)$ et $f(h, -h)$ pour $h$ petit, démontrer que $f$ n'a pas d'extremum en $(0, 0)$.
3. Démontrer que, pour tous réels $x$ et $y$,
$$f(x, y) + 2 = (x^2 - 1)^2 + (y^2 - 1)^2 + 2(x - y)^2.$$
En déduire le minimum de $f$ et les points où il est atteint.

**Partie B. Une méthode de calcul**

Pour approcher un minimum, un programme part d'un point et avance par petits pas dans la direction opposée au gradient :
\`\`\`python
def descente(x, y, h, n):
    for k in range(n):
        gx = ......
        gy = ......
        x = x - h * gx
        y = y - h * gy
    return x, y
\`\`\`

4. Compléter les deux lignes manquantes. Pourquoi se déplacer dans la direction **opposée** au gradient ? Pourquoi calcule-t-on gx et gy avant de modifier x et y ?
5. On part du point $\\left(\\dfrac12, \\dfrac12\\right)$ avec un pas $h = \\dfrac18$. On note $(x_n, y_n)$ le point obtenu après $n$ étapes. Démontrer que $x_n = y_n$ pour tout $n$, et que $x_{n+1} = \\varphi(x_n)$, avec $\\varphi(x) = \\dfrac{3x - x^3}{2}$.
6. a) Étudier les variations de $\\varphi$ sur $[0 ; 1]$ et le signe de $\\varphi(x) - x$.
   b) Démontrer que la suite $(x_n)$ est croissante, qu'elle converge, et que sa limite est $1$. Conclure.
7. Que renvoie le programme si l'on part du point $(0, 0)$ ? Commenter.`,
      solution: `**1.** $\\dfrac{\\partial f}{\\partial x}(x, y) = 4x^3 - 4y$ et $\\dfrac{\\partial f}{\\partial y}(x, y) = 4y^3 - 4x$.
Un point critique vérifie $y = x^3$ et $x = y^3$, donc $x = x^9$, soit $x(x^8 - 1) = 0$. Les solutions réelles sont $x = 0$, $x = 1$ et $x = -1$. Avec $y = x^3$, on obtient $(0, 0)$, $(1, 1)$ et $(-1, -1)$, et ces trois points vérifient bien les deux équations.

**2.** $f(0, 0) = 0$. Pour $0 < h < 1$ : $f(h, h) = 2h^4 - 4h^2 = 2h^2(h^2 - 2) < 0$ et $f(h, -h) = 2h^4 + 4h^2 > 0$.
Aussi près qu'on veut de $(0, 0)$, $f$ prend des valeurs strictement négatives et strictement positives : pas d'extremum.

**3.** On développe le membre de droite :
$$x^4 - 2x^2 + 1 + y^4 - 2y^2 + 1 + 2x^2 - 4xy + 2y^2 = x^4 + y^4 - 4xy + 2 = f(x, y) + 2.$$
C'est une somme de termes positifs, donc $f(x, y) \\ge -2$ pour tous $x$ et $y$. Il y a égalité si et seulement si $x^2 = 1$, $y^2 = 1$ et $x = y$, c'est-à-dire aux points $(1, 1)$ et $(-1, -1)$. Le minimum global de $f$ est $-2$, atteint en ces deux points.

**4.**
\`\`\`python
        gx = 4 * x ** 3 - 4 * y
        gy = 4 * y ** 3 - 4 * x
\`\`\`
Le gradient indique la direction où $f$ augmente le plus vite. Pour diminuer $f$, on part dans la direction opposée.
Les deux dérivées doivent être calculées au même point $(x, y)$. Si l'on modifiait x avant de calculer gy, on mélangerait l'ancien point et le nouveau.

**5.** Par récurrence. $x_0 = y_0 = \\dfrac12$. Si $x_n = y_n$, les deux dérivées partielles en $(x_n, y_n)$ valent $4x_n^3 - 4x_n$, donc $x_{n+1} = y_{n+1}$, et
$$x_{n+1} = x_n - \\frac18\\left(4x_n^3 - 4x_n\\right) = x_n - \\frac{x_n^3 - x_n}{2} = \\frac{3x_n - x_n^3}{2} = \\varphi(x_n).$$

**6. a)** $\\varphi'(x) = \\dfrac{3 - 3x^2}{2} \\ge 0$ sur $[0 ; 1]$, nulle seulement en $1$ : $\\varphi$ est strictement croissante, de $\\varphi(0) = 0$ à $\\varphi(1) = 1$.
$\\varphi(x) - x = \\dfrac{x - x^3}{2} = \\dfrac{x(1 - x^2)}{2} \\ge 0$ sur $[0 ; 1]$, avec égalité seulement en $0$ et en $1$.

**b)** Comme $\\varphi$ envoie $[0 ; 1]$ dans $[0 ; 1]$ et que $x_0 \\in [0 ; 1]$, une récurrence donne $x_n \\in [0 ; 1]$ pour tout $n$. Alors $x_{n+1} - x_n = \\varphi(x_n) - x_n \\ge 0$ : la suite est croissante.
Croissante et majorée par $1$, elle converge vers un réel $\\ell$ avec $\\dfrac12 \\le \\ell \\le 1$. Comme $\\varphi$ est continue, $\\varphi(\\ell) = \\ell$, donc $\\ell = 0$ ou $\\ell = 1$ sur cet intervalle. Seul $\\ell = 1$ convient.
Les points $(x_n, y_n)$ se rapprochent de $(1, 1)$, où $f$ atteint son minimum : la méthode réussit.

**7.** En $(0, 0)$, le gradient est nul : le programme ne bouge pas et renvoie $(0, 0)$. Ce point est critique sans être un minimum. La méthode trouve un point où le gradient s'annule ; elle ne garantit pas que ce soit un minimum. Il faut changer de point de départ.

**Erreur fréquente.** À la question 1, simplifier $x = x^9$ par $x$ et perdre la solution $x = 0$.`
    }
  ],
  "veto-08": [
    {
      id: "veto-08-ds-01",
      title: "Composer une ration équilibrée",
      difficulty: 1,
      points: 4,
      statement: `On prépare une ration de $10$ kg en mélangeant $x$ kg de foin, $y$ kg de céréales et $z$ kg de tourteau. Avec des unités bien choisies, l'apport en protéines d'un kilogramme vaut $1$ pour le foin, $2$ pour les céréales et $4$ pour le tourteau. L'apport en fibres d'un kilogramme vaut respectivement $3$, $1$ et $2$.

La ration doit apporter $19$ unités de protéines et $22$ unités de fibres.

1. Traduire ces contraintes par un système linéaire. L'écrire sous la forme $AX = B$.
2. Résoudre ce système par la méthode du pivot de Gauss. Vérifier le résultat.
3. Quel est le rang de $A$ ? La matrice $A$ est-elle inversible ? Que peut-on en déduire pour d'autres besoins en protéines et en fibres ?
4. On demande maintenant $10$ unités de protéines et $25$ unités de fibres, toujours pour $10$ kg. Résoudre le système. Une telle ration est-elle réalisable ?`,
      solution: `**1.** Les contraintes sur la masse, les protéines et les fibres donnent
$$\\begin{cases} x + y + z = 10 \\\\ x + 2y + 4z = 19 \\\\ 3x + y + 2z = 22 \\end{cases}$$
c'est-à-dire $AX = B$ avec
$$A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 3 & 1 & 2 \\end{pmatrix} \\qquad X = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} \\qquad B = \\begin{pmatrix} 10 \\\\ 19 \\\\ 22 \\end{pmatrix}$$

**2.** On effectue $L_2 \\leftarrow L_2 - L_1$ et $L_3 \\leftarrow L_3 - 3L_1$, puis $L_3 \\leftarrow L_3 + 2L_2$ :
$$\\begin{cases} x + y + z = 10 \\\\ y + 3z = 9 \\\\ -2y - z = -8 \\end{cases} \\iff \\begin{cases} x + y + z = 10 \\\\ y + 3z = 9 \\\\ 5z = 10 \\end{cases}$$
On remonte : $z = 2$, $y = 9 - 6 = 3$, $x = 10 - 3 - 2 = 5$. La ration contient $5$ kg de foin, $3$ kg de céréales et $2$ kg de tourteau.
Vérification : $5 + 3 + 2 = 10$ ; $5 + 6 + 8 = 19$ ; $15 + 3 + 4 = 22$.

**3.** Le système échelonné a trois pivots ($1$, $1$ et $5$) : $A$ est de rang $3$. Elle est carrée de taille $3$, donc inversible. Pour n'importe quel second membre, le système a une solution et une seule.

**4.** Avec les mêmes opérations sur le second membre $(10, 10, 25)$ :
$$\\begin{cases} x + y + z = 10 \\\\ y + 3z = 0 \\\\ -2y - z = -5 \\end{cases} \\iff \\begin{cases} x + y + z = 10 \\\\ y + 3z = 0 \\\\ 5z = -5 \\end{cases}$$
On trouve $z = -1$, $y = 3$ et $x = 8$. Le système a bien une solution unique, mais une masse de $-1$ kg de tourteau n'a pas de sens : cette ration n'est pas réalisable.

**Erreur fréquente.** S'arrêter à la solution mathématique sans vérifier qu'elle a un sens. Ici, les trois masses doivent être positives.`
    },
    {
      id: "veto-08-ds-02",
      title: "Inversibilité selon un paramètre",
      difficulty: 2,
      points: 5,
      statement: `Pour tout réel $m$, on considère la matrice
$$A_m = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & m \\end{pmatrix}$$

1. Déterminer le rang de $A_m$ selon la valeur de $m$. Pour quelles valeurs de $m$ la matrice $A_m$ est-elle inversible ?
2. On prend $m = 1$. En résolvant le système $A_1X = Y$ pour une colonne $Y$ quelconque, déterminer $A_1^{-1}$. Vérifier le résultat par un produit.
3. On prend $m = -1$.
   a) Déterminer toutes les colonnes $X$ telles que $A_{-1}X = 0$.
   b) Soit $c$ un réel. À quelle condition sur $c$ le système $A_{-1}X = \\begin{pmatrix} 1 \\\\ 2 \\\\ c \\end{pmatrix}$ a-t-il des solutions ? Les donner dans ce cas.
4. Sans calcul supplémentaire, dire si $A_{-1}$ admet $0$ pour valeur propre.`,
      solution: `**1.** On échelonne : $L_3 \\leftarrow L_3 - L_1$, puis $L_3 \\leftarrow L_3 + L_2$ :
$$\\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & -1 & m \\end{pmatrix} \\quad \\text{puis} \\quad \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & m+1 \\end{pmatrix}$$
Si $m \\neq -1$, il y a trois pivots : $A_m$ est de rang $3$, donc inversible.
Si $m = -1$, il y a deux pivots : $A_{-1}$ est de rang $2$, donc non inversible.

**2.** Soit $Y = \\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$. Le système $A_1X = Y$ s'écrit $x + y = a$, $y + z = b$, $x + z = c$.
Avec les mêmes opérations : $x + y = a$, $y + z = b$, $2z = c - a + b$. On remonte :
$$z = \\frac{-a + b + c}{2} \\qquad y = b - z = \\frac{a + b - c}{2} \\qquad x = a - y = \\frac{a - b + c}{2}$$
$$\\text{Donc } A_1^{-1} = \\frac12\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{pmatrix}.$$
Vérification : la première ligne de $A_1A_1^{-1}$ est $\\dfrac12(1 + 1,\\ -1 + 1,\\ 1 - 1) = (1, 0, 0)$. Les deux autres lignes donnent de même $(0, 1, 0)$ et $(0, 0, 1)$.

**3. a)** Le système équivaut à $x + y = 0$ et $y + z = 0$, avec $z$ inconnue secondaire : $y = -z$ et $x = z$. Les solutions sont les colonnes $z\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$, avec $z$ réel.

**b)** Avec le second membre $(1, 2, c)$, les opérations donnent pour troisième ligne $0 = c - 1 + 2 = c + 1$. Le système a des solutions si et seulement si $c = -1$.
Dans ce cas, il équivaut à $x + y = 1$ et $y + z = 2$ : $y = 2 - z$ et $x = 1 - y = z - 1$. Les solutions sont les colonnes $\\begin{pmatrix} z - 1 \\\\ 2 - z \\\\ z \\end{pmatrix}$, avec $z$ réel.

**4.** Oui : $A_{-1}$ n'est pas inversible, donc $A_{-1} - 0 \\times I_3$ non plus, et $0$ est valeur propre. La question 3. a) donne un vecteur propre associé.

**Erreur fréquente.** À la question 1, diviser par $m + 1$ avant d'avoir traité à part le cas $m = -1$.`
    },
    {
      id: "veto-08-ds-03",
      title: "Trois suites en cascade",
      difficulty: 3,
      points: 6,
      statement: `On considère les suites $(x_n)$, $(y_n)$ et $(z_n)$ définies par $x_0 = 1$, $y_0 = 2$, $z_0 = 8$ et, pour tout $n \\in \\mathbb{N}$ :
$$x_{n+1} = 2x_n + y_n \\qquad y_{n+1} = 2y_n + z_n \\qquad z_{n+1} = 2z_n$$
On pose $U_n = \\begin{pmatrix} x_n \\\\ y_n \\\\ z_n \\end{pmatrix}$.

1. Déterminer la matrice $A$ telle que $U_{n+1} = AU_n$. Justifier que $U_n = A^nU_0$.
2. On écrit $A = 2I_3 + N$. Calculer $N$, $N^2$ et $N^3$.
3. Pourquoi peut-on appliquer la formule du binôme à $(2I_3 + N)^n$ ? En déduire que, pour tout $n \\ge 2$ :
$$A^n = 2^nI_3 + n2^{n-1}N + n(n-1)2^{n-3}N^2.$$
Vérifier que cette formule reste vraie pour $n = 0$ et $n = 1$.
4. En déduire $x_n$, $y_n$ et $z_n$ en fonction de $n$.
5. a) Justifier que $A$ est inversible.
   b) Écrire la matrice donnée par la formule de la question 3 pour $n = -1$. Vérifier que c'est $A^{-1}$.
6. Étudier la nature de la série de terme général $\\dfrac{x_n}{3^n}$ et calculer sa somme.`,
      solution: `**1.** $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 2 \\end{pmatrix}$. Par récurrence : $U_0 = A^0U_0$ et, si $U_n = A^nU_0$, alors $U_{n+1} = AU_n = A^{n+1}U_0$.

**2.**
$$N = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix} \\qquad N^2 = \\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix} \\qquad N^3 = 0$$

**3.** $2I_3$ commute avec toutes les matrices de taille $3$, donc avec $N$. La formule du binôme donne
$$A^n = \\sum_{j=0}^{n}\\binom nj N^j(2I_3)^{n-j}.$$
Comme $N^j = 0$ pour $j \\ge 3$, il reste, pour $n \\ge 2$ :
$$A^n = 2^nI_3 + n2^{n-1}N + \\frac{n(n-1)}{2}2^{n-2}N^2,$$
et $\\dfrac{n(n-1)}{2}2^{n-2} = n(n-1)2^{n-3}$.
Pour $n = 0$, la formule donne $I_3 = A^0$. Pour $n = 1$, elle donne $2I_3 + N = A$. Elle est donc vraie pour tout $n \\in \\mathbb{N}$.

**4.** Avec $NU_0 = \\begin{pmatrix} 2 \\\\ 8 \\\\ 0 \\end{pmatrix}$ et $N^2U_0 = \\begin{pmatrix} 8 \\\\ 0 \\\\ 0 \\end{pmatrix}$ :
$$x_n = 2^n + 2n2^{n-1} + 8n(n-1)2^{n-3} = 2^n\\left(1 + n + n(n-1)\\right) = 2^n(n^2 + 1)$$
$$y_n = 2 \\times 2^n + 8n2^{n-1} = 2^{n+1}(1 + 2n) \\qquad z_n = 8 \\times 2^n = 2^{n+3}$$
Contrôle pour $n = 1$ : $x_1 = 2 \\times 1 + 2 = 4 = 2 \\times 2$ et $y_1 = 2 \\times 2 + 8 = 12 = 4 \\times 3$.

**5. a)** $A$ est triangulaire et ses coefficients diagonaux, égaux à $2$, sont non nuls : elle est inversible.

**b)** Pour $n = -1$, la formule donne $C = \\dfrac12I_3 - \\dfrac14N + \\dfrac18N^2$, car $(-1)(-2)2^{-4} = \\dfrac18$. On vérifie :
$$AC = (2I_3 + N)\\left(\\frac12I_3 - \\frac14N + \\frac18N^2\\right) = I_3 - \\frac12N + \\frac14N^2 + \\frac12N - \\frac14N^2 + \\frac18N^3 = I_3.$$
Donc $C = A^{-1} = \\dfrac18\\begin{pmatrix} 4 & -2 & 1 \\\\ 0 & 4 & -2 \\\\ 0 & 0 & 4 \\end{pmatrix}$.

**6.** Avec $q = \\dfrac23$, $\\dfrac{x_n}{3^n} = (n^2 + 1)q^n = n(n-1)q^n + nq^n + q^n$. Comme $|q| < 1$, on reconnaît trois séries de référence convergentes. La série converge et sa somme est
$$\\frac{2q^2}{(1-q)^3} + \\frac{q}{(1-q)^2} + \\frac{1}{1-q} = \\frac{8/9}{1/27} + \\frac{2/3}{1/9} + 3 = 24 + 6 + 3 = 33.$$

**Erreur fréquente.** Appliquer la formule du binôme sans dire que les deux matrices commutent : c'est l'hypothèse qui la rend vraie.`
    },
    {
      id: "veto-08-ds-04",
      title: "De la pelouse à la forêt",
      difficulty: 3,
      points: 7,
      statement: `Une parcelle abandonnée est d'abord une pelouse (P), puis se couvre de buissons (B), puis devient une forêt (F). On l'observe tous les dix ans. D'une observation à la suivante, elle change d'état avec les probabilités indiquées sur le graphe. À la première observation (étape $0$), c'est une pelouse.

<svg class="geo-svg-figure" viewBox="0 0 420 150" width="420" height="150" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Graphe à trois états : P pour pelouse, B pour buissons, F pour forêt. De P, on reste en P avec la probabilité un demi ou on passe en B avec la probabilité un demi. De B, on reste en B avec la probabilité un demi ou on passe en F avec la probabilité un demi. De F, on reste en F avec la probabilité 1." xmlns="http://www.w3.org/2000/svg"><circle cx="70" cy="84" r="27" fill="var(--fig-vert, #047857)" fill-opacity="0.18"/><text x="70" y="90" font-family="system-ui, sans-serif" font-size="18" fill="var(--fig-vert, #047857)" text-anchor="middle" font-weight="600">P</text><circle cx="210" cy="84" r="27" fill="var(--fig-orange, #b45309)" fill-opacity="0.18"/><text x="210" y="90" font-family="system-ui, sans-serif" font-size="18" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-weight="600">B</text><circle cx="350" cy="84" r="27" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18"/><text x="350" y="90" font-family="system-ui, sans-serif" font-size="18" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="600">F</text><path d="M60,58 C32,14 108,14 81,55" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><polygon points="79,59 79.5,48.5 88,53" fill="var(--text-main, #0f172a)"/><path d="M200,58 C172,14 248,14 221,55" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><polygon points="219,59 219.5,48.5 228,53" fill="var(--text-main, #0f172a)"/><path d="M340,58 C312,14 388,14 361,55" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><polygon points="359,59 359.5,48.5 368,53" fill="var(--text-main, #0f172a)"/><line x1="99" y1="84" x2="172" y2="84" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><polygon points="181,84 172,88.5 172,79.5" fill="var(--text-main, #0f172a)"/><line x1="239" y1="84" x2="312" y2="84" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><polygon points="321,84 312,88.5 312,79.5" fill="var(--text-main, #0f172a)"/><text x="140" y="76" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1/2</text><text x="280" y="76" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1/2</text><text x="70" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1/2</text><text x="210" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1/2</text><text x="350" y="18" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text></svg>

On note $p_n$, $b_n$ et $f_n$ les probabilités que la parcelle soit dans l'état P, B ou F à l'étape $n$, et $U_n = \\begin{pmatrix} p_n \\\\ b_n \\\\ f_n \\end{pmatrix}$.

1. À l'aide de la formule des probabilités totales, déterminer la matrice $M$ telle que $U_{n+1} = MU_n$. Que vaut la somme de chaque colonne ?
2. Démontrer que, pour tout $n$, $p_n = \\dfrac{1}{2^n}$ et $b_n = \\dfrac{n}{2^n}$. En déduire $f_n$ et sa limite.
3. On note $T$ l'étape où la parcelle devient une forêt.
   a) Justifier que $P(T \\le n) = f_n$. En déduire que $P(T = n) = \\dfrac{n-1}{2^n}$ pour tout $n \\ge 1$.
   b) Démontrer que $T$ a une espérance et la calculer. Interpréter.
4. On tient maintenant compte des incendies : à chaque étape, une forêt redevient une pelouse avec la probabilité $\\dfrac14$ et reste une forêt avec la probabilité $\\dfrac34$.
   a) Écrire la nouvelle matrice $M'$. Déterminer son état stable.
   b) Compléter la fonction suivante, qui simule n étapes avec incendies et renvoie la proportion d'étapes passées en forêt. Les états P, B et F sont codés 0, 1 et 2. De quel nombre le résultat est-il proche quand n est très grand ?
\`\`\`python
from random import random

def part_foret(n):
    etat = 0
    total = 0
    for k in range(n):
        u = random()
        if etat < 2:
            if u < ...... :
                etat = etat + 1
        else:
            if u < ...... :
                etat = ......
        if etat == 2:
            total = total + 1
    return total / n
\`\`\``,
      solution: `**1.** Les événements « la parcelle est en P, en B, en F à l'étape $n$ » forment un système complet. La formule des probabilités totales donne
$$p_{n+1} = \\frac12p_n \\qquad b_{n+1} = \\frac12p_n + \\frac12b_n \\qquad f_{n+1} = \\frac12b_n + f_n$$
$$\\text{donc } M = \\begin{pmatrix} \\frac12 & 0 & 0 \\\\ \\frac12 & \\frac12 & 0 \\\\ 0 & \\frac12 & 1 \\end{pmatrix}$$
La somme de chaque colonne vaut $1$ : depuis un état donné, la parcelle va forcément quelque part.

**2.** La suite $(p_n)$ est géométrique de raison $\\dfrac12$ avec $p_0 = 1$, donc $p_n = \\dfrac{1}{2^n}$.
Pour $b_n$, on raisonne par récurrence. $b_0 = 0$. Si $b_n = \\dfrac{n}{2^n}$, alors
$$b_{n+1} = \\frac12 \\times \\frac{1}{2^n} + \\frac12 \\times \\frac{n}{2^n} = \\frac{n+1}{2^{n+1}}.$$
La formule est vraie pour tout $n$. Enfin, $p_n + b_n + f_n = 1$ donne $f_n = 1 - \\dfrac{n+1}{2^n}$. Par croissances comparées, $\\dfrac{n+1}{2^n} \\to 0$, donc $f_n \\to 1$.

**3. a)** Sans incendie, une forêt reste une forêt. La parcelle est donc en F à l'étape $n$ si et seulement si elle l'est devenue à l'étape $n$ ou avant : $P(T \\le n) = f_n$.
Pour $n \\ge 1$ :
$$P(T = n) = f_n - f_{n-1} = \\frac{n}{2^{n-1}} - \\frac{n+1}{2^n} = \\frac{2n - n - 1}{2^n} = \\frac{n-1}{2^n}.$$
La somme de ces probabilités est $\\lim f_n = 1$ : $T$ est bien définie presque sûrement.

**b)** $n \\times P(T = n) = n(n-1)\\left(\\dfrac12\\right)^n = \\dfrac14 \\times n(n-1)\\left(\\dfrac12\\right)^{n-2}$. C'est, à un facteur près, une série de référence convergente à termes positifs. Donc $T$ a une espérance :
$$E(T) = \\frac14 \\times \\frac{2}{\\left(1 - \\frac12\\right)^3} = \\frac14 \\times 16 = 4.$$
Il faut en moyenne $4$ étapes, soit $40$ ans, pour passer de la pelouse à la forêt.

**4. a)** $M' = \\begin{pmatrix} \\frac12 & 0 & \\frac14 \\\\ \\frac12 & \\frac12 & 0 \\\\ 0 & \\frac12 & \\frac34 \\end{pmatrix}$. On cherche $U = \\begin{pmatrix} p \\\\ b \\\\ f \\end{pmatrix}$ tel que $M'U = U$ et $p + b + f = 1$.
La première ligne donne $\\dfrac12p = \\dfrac14f$, donc $p = \\dfrac f2$. La deuxième donne $\\dfrac12b = \\dfrac12p$, donc $b = p$. La troisième, $\\dfrac12b = \\dfrac14f$, est alors vérifiée.
Avec $p + b + f = 2f = 1$, on obtient $f = \\dfrac12$ et $p = b = \\dfrac14$.

**b)** De P ou de B, on avance d'un état avec la probabilité $\\dfrac12$. De F, on revient en P avec la probabilité $\\dfrac14$ :
\`\`\`python
        if etat < 2:
            if u < 0.5:
                etat = etat + 1
        else:
            if u < 0.25:
                etat = 0
\`\`\`
Sur une très longue simulation, la proportion d'étapes en forêt est proche de $\\dfrac12$, la valeur donnée par l'état stable.

**Erreur fréquente.** Ranger les probabilités de transition en lignes alors que l'énoncé écrit $U_{n+1} = MU_n$. La colonne « P » contient les probabilités de départ **depuis** P.`
    },
    {
      id: "veto-08-ds-05",
      title: "L'autofécondation, génération après génération",
      difficulty: 4,
      points: 8,
      statement: `Une plante se reproduit par autofécondation. Un gène possède deux allèles A et a. Une plante AA ne donne que des plantes AA, une plante aa que des plantes aa. Une plante Aa donne des plantes AA, Aa et aa avec les probabilités $\\dfrac14$, $\\dfrac12$ et $\\dfrac14$.

On note $x_n$, $h_n$ et $y_n$ les proportions de plantes AA, Aa et aa à la génération $n$, et $U_n = \\begin{pmatrix} x_n \\\\ h_n \\\\ y_n \\end{pmatrix}$.

1. Déterminer la matrice $M$ telle que $U_{n+1} = MU_n$.
2. a) Calculer $M^2$, puis vérifier que $M^2 = \\dfrac32M - \\dfrac12I_3$.
   b) En déduire que $M$ est inversible et exprimer $M^{-1}$ à l'aide de $M$ et de $I_3$.
3. a) Démontrer que, pour tout $n \\in \\mathbb{N}$, il existe des réels $\\alpha_n$ et $\\beta_n$ tels que $M^n = \\alpha_nM + \\beta_nI_3$, avec
$$\\alpha_{n+1} = \\frac32\\alpha_n + \\beta_n \\qquad \\beta_{n+1} = -\\frac12\\alpha_n.$$
   b) Vérifier que $\\alpha_{n+2} = \\dfrac32\\alpha_{n+1} - \\dfrac12\\alpha_n$. En déduire $\\alpha_n$, puis $\\beta_n$, en fonction de $n$.
4. Écrire $M^n$, puis exprimer $x_n$, $h_n$ et $y_n$ en fonction de $n$, $x_0$, $h_0$ et $y_0$.
5. a) Déterminer les limites des trois suites. Interpréter.
   b) On part d'une population entièrement hétérozygote ($h_0 = 1$). À partir de quelle génération y a-t-il moins de $1\\,\\%$ d'hétérozygotes ?
   c) Démontrer que la proportion d'allèles A, égale à $x_n + \\dfrac{h_n}{2}$, ne change pas au cours du temps.`,
      solution: `**1.** On applique la formule des probabilités totales, avec le système complet formé par le génotype de la plante mère :
$$x_{n+1} = x_n + \\frac14h_n \\qquad h_{n+1} = \\frac12h_n \\qquad y_{n+1} = \\frac14h_n + y_n$$
$$\\text{donc } M = \\begin{pmatrix} 1 & \\frac14 & 0 \\\\ 0 & \\frac12 & 0 \\\\ 0 & \\frac14 & 1 \\end{pmatrix}$$

**2. a)** $M^2 = \\begin{pmatrix} 1 & \\frac38 & 0 \\\\ 0 & \\frac14 & 0 \\\\ 0 & \\frac38 & 1 \\end{pmatrix}$. D'autre part,
$$\\frac32M - \\frac12I_3 = \\begin{pmatrix} \\frac32 - \\frac12 & \\frac38 & 0 \\\\ 0 & \\frac34 - \\frac12 & 0 \\\\ 0 & \\frac38 & \\frac32 - \\frac12 \\end{pmatrix} = \\begin{pmatrix} 1 & \\frac38 & 0 \\\\ 0 & \\frac14 & 0 \\\\ 0 & \\frac38 & 1 \\end{pmatrix} = M^2.$$

**b)** L'égalité s'écrit $3M - 2M^2 = I_3$, soit $M(3I_3 - 2M) = I_3$. Donc $M$ est inversible et $M^{-1} = 3I_3 - 2M$.

**3. a)** Par récurrence. $M^0 = I_3$ : $\\alpha_0 = 0$ et $\\beta_0 = 1$ conviennent. Si $M^n = \\alpha_nM + \\beta_nI_3$, alors
$$M^{n+1} = \\alpha_nM^2 + \\beta_nM = \\alpha_n\\left(\\frac32M - \\frac12I_3\\right) + \\beta_nM = \\left(\\frac32\\alpha_n + \\beta_n\\right)M - \\frac12\\alpha_nI_3.$$
Les réels $\\alpha_{n+1} = \\dfrac32\\alpha_n + \\beta_n$ et $\\beta_{n+1} = -\\dfrac12\\alpha_n$ conviennent.

**b)** $\\alpha_{n+2} = \\dfrac32\\alpha_{n+1} + \\beta_{n+1} = \\dfrac32\\alpha_{n+1} - \\dfrac12\\alpha_n$.
L'équation caractéristique $r^2 - \\dfrac32r + \\dfrac12 = 0$ a pour racines $1$ et $\\dfrac12$. Donc $\\alpha_n = \\lambda + \\dfrac{\\mu}{2^n}$. Avec $\\alpha_0 = 0$ et $\\alpha_1 = 1$ : $\\lambda + \\mu = 0$ et $\\lambda + \\dfrac\\mu2 = 1$, donc $\\lambda = 2$ et $\\mu = -2$. Ainsi
$$\\alpha_n = 2 - \\frac{2}{2^n}.$$
Pour $n \\ge 1$, $\\beta_n = -\\dfrac12\\alpha_{n-1} = -1 + \\dfrac{2}{2^n}$. Cette formule donne aussi $\\beta_0 = 1$.

**4.** Les coefficients de $\\alpha_nM + \\beta_nI_3$ sont : en première ligne, $\\alpha_n + \\beta_n = 1$ et $\\dfrac{\\alpha_n}{4} = \\dfrac12\\left(1 - \\dfrac{1}{2^n}\\right)$ ; au centre, $\\dfrac{\\alpha_n}{2} + \\beta_n = \\dfrac{1}{2^n}$. Donc
$$M^n = \\begin{pmatrix} 1 & \\frac12\\left(1 - \\frac{1}{2^n}\\right) & 0 \\\\ 0 & \\frac{1}{2^n} & 0 \\\\ 0 & \\frac12\\left(1 - \\frac{1}{2^n}\\right) & 1 \\end{pmatrix}$$
et, comme $U_n = M^nU_0$ :
$$x_n = x_0 + \\frac{h_0}{2}\\left(1 - \\frac{1}{2^n}\\right) \\qquad h_n = \\frac{h_0}{2^n} \\qquad y_n = y_0 + \\frac{h_0}{2}\\left(1 - \\frac{1}{2^n}\\right).$$

**5. a)** $h_n \\to 0$, $x_n \\to x_0 + \\dfrac{h_0}{2}$ et $y_n \\to y_0 + \\dfrac{h_0}{2}$. Les hétérozygotes disparaissent peu à peu : l'autofécondation conduit à des lignées pures AA et aa.

**b)** $h_n = \\dfrac{1}{2^n} < \\dfrac{1}{100} \\iff 2^n > 100$. Or $2^6 = 64$ et $2^7 = 128$ : à partir de la génération $7$.

**c)** $x_{n+1} + \\dfrac{h_{n+1}}{2} = x_n + \\dfrac{h_n}{4} + \\dfrac{h_n}{4} = x_n + \\dfrac{h_n}{2}$ : cette quantité est constante. L'autofécondation change la répartition des génotypes, mais pas la fréquence des allèles.

**Erreur fréquente.** À la question 2. b), écrire $M(3 - 2M)$ : on ne peut pas soustraire une matrice à un nombre. Il faut faire apparaître $I_3$.`
    }
  ],
  "veto-09": [
    {
      id: "veto-09-ds-01",
      title: "Un plan, une application linéaire",
      difficulty: 1,
      points: 4,
      statement: `On se place dans $\\mathbb{R}^3$. On pose $F = \\{(x, y, z) \\in \\mathbb{R}^3 : x + y - 2z = 0\\}$.

1. Démontrer que $F$ est un sous-espace vectoriel de $\\mathbb{R}^3$. En donner une base et la dimension.
2. Vérifier que $u = (4, 2, 3)$ appartient à $F$ et donner ses coordonnées dans la base trouvée.
3. On considère l'application $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ définie par
$$f(x, y, z) = (x + y - 2z,\\ x - y,\\ 2x - 2z).$$
   a) Justifier que $f$ est linéaire et écrire sa matrice dans la base canonique.
   b) Déterminer le noyau de $f$. L'application $f$ est-elle injective ?
   c) En déduire le rang de $f$, puis une base de son image.
4. Le vecteur $(1, 2, 3)$ appartient-il à l'image de $f$ ? Si oui, déterminer tous ses antécédents.`,
      solution: `**1.** $(x, y, z) \\in F \\iff x = -y + 2z \\iff (x, y, z) = y(-1, 1, 0) + z(2, 0, 1)$ avec $y$ et $z$ réels.
Donc $F = \\text{Vect}\\left((-1, 1, 0), (2, 0, 1)\\right)$ : c'est un sous-espace vectoriel, engendré par ces deux vecteurs. Ils ne sont pas colinéaires, donc la famille est libre. C'est une base de $F$, et $\\dim F = 2$.

**2.** $4 + 2 - 2 \\times 3 = 0$, donc $u \\in F$. D'après la question 1, ses coordonnées dans la base sont $y = 2$ et $z = 3$. Vérification : $2(-1, 1, 0) + 3(2, 0, 1) = (4, 2, 3)$.

**3. a)** Chaque coordonnée de $f(x, y, z)$ est une combinaison linéaire de $x$, $y$ et $z$ : $f$ est linéaire. Les colonnes de sa matrice sont les images des vecteurs de la base canonique :
$$A = \\begin{pmatrix} 1 & 1 & -2 \\\\ 1 & -1 & 0 \\\\ 2 & 0 & -2 \\end{pmatrix}$$

**b)** $f(x, y, z) = 0 \\iff x + y - 2z = 0,\\ x = y \\text{ et } x = z$. Les deux dernières équations donnent $x = y = z$, et la première est alors vérifiée. Donc $\\text{Ker} f = \\text{Vect}\\left((1, 1, 1)\\right)$. Il n'est pas réduit au vecteur nul : $f$ n'est pas injective.

**c)** Le théorème du rang donne $\\text{rg} f = 3 - 1 = 2$. L'image est engendrée par les colonnes de $A$. Les deux premières, $(1, 1, 2)$ et $(1, -1, 0)$, ne sont pas colinéaires : elles forment une famille libre de $2$ vecteurs dans un espace de dimension $2$. C'est une base de $\\text{Im} f$.

**4.** On résout $f(x, y, z) = (1, 2, 3)$ : $x + y - 2z = 1$, $x - y = 2$, $2x - 2z = 3$. La troisième équation est la somme des deux premières, donc elle n'apporte rien. On garde $z$ comme inconnue secondaire :
$$x = z + \\frac32 \\qquad y = x - 2 = z - \\frac12.$$
Le vecteur est dans l'image. Ses antécédents sont les $\\left(\\dfrac32, -\\dfrac12, 0\\right) + z(1, 1, 1)$, avec $z$ réel : un antécédent particulier, plus un vecteur du noyau.

**Erreur fréquente.** Donner trois vecteurs comme base de l'image, parce que la matrice a trois colonnes. Il faut une famille **libre**.`
    },
    {
      id: "veto-09-ds-02",
      title: "Diagonaliser une matrice de taille 3",
      difficulty: 2,
      points: 5,
      statement: `On considère la matrice $A = \\begin{pmatrix} 3 & -1 & 1 \\\\ 0 & 2 & 0 \\\\ 1 & -1 & 3 \\end{pmatrix}$.

1. Soit $\\lambda$ un réel. En échelonnant $A - \\lambda I_3$, démontrer que les valeurs propres de $A$ sont $2$ et $4$.
2. Déterminer une base de chaque sous-espace propre de $A$.
3. La matrice $A$ est-elle diagonalisable ? Si oui, donner une matrice inversible $P$ et une matrice diagonale $D$ telles que $A = PDP^{-1}$.
4. On pose $B = A - 2I_3$.
   a) Vérifier que $B^2 = 2B$. En déduire $B^j$ pour tout $j \\ge 1$.
   b) À l'aide de la formule du binôme, démontrer que, pour tout $n \\in \\mathbb{N}$, $A^n = 2^nI_3 + \\dfrac{4^n - 2^n}{2}B$.
5. Retrouver, à l'aide de la formule de la question 4, l'image par $A^n$ du vecteur propre associé à la valeur propre $4$.`,
      solution: `**1.** On échange les lignes $1$ et $3$ de $A - \\lambda I_3$, puis on effectue $L_3 \\leftarrow L_3 - (3 - \\lambda)L_1$ :
$$\\begin{pmatrix} 1 & -1 & 3 - \\lambda \\\\ 0 & 2 - \\lambda & 0 \\\\ 0 & 2 - \\lambda & 1 - (3-\\lambda)^2 \\end{pmatrix}$$
Avec $L_3 \\leftarrow L_3 - L_2$, et comme $1 - (3-\\lambda)^2 = (1 - 3 + \\lambda)(1 + 3 - \\lambda) = (\\lambda - 2)(4 - \\lambda)$ :
$$\\begin{pmatrix} 1 & -1 & 3 - \\lambda \\\\ 0 & 2 - \\lambda & 0 \\\\ 0 & 0 & (\\lambda-2)(4-\\lambda) \\end{pmatrix}$$
Cette matrice triangulaire n'est pas inversible si et seulement si l'un de ses coefficients diagonaux est nul, c'est-à-dire si $\\lambda = 2$ ou $\\lambda = 4$. Les valeurs propres de $A$ sont $2$ et $4$.

**2.** Pour $\\lambda = 2$, il reste une seule équation : $x - y + z = 0$, soit $y = x + z$. Les solutions sont $x(1, 1, 0) + z(0, 1, 1)$. Ces deux vecteurs ne sont pas colinéaires : ils forment une base de $E_2$, de dimension $2$.
Pour $\\lambda = 4$, le système devient $x - y - z = 0$ et $-2y = 0$ : $y = 0$ et $x = z$. Donc $E_4$ a pour base $\\left((1, 0, 1)\\right)$, de dimension $1$.

**3.** La somme des dimensions des sous-espaces propres est $2 + 1 = 3$, la taille de $A$ : $A$ est diagonalisable. On range les vecteurs propres en colonnes, dans l'ordre des valeurs propres :
$$P = \\begin{pmatrix} 1 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 1 & 1 \\end{pmatrix} \\qquad D = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 4 \\end{pmatrix}$$

**4. a)** $B = \\begin{pmatrix} 1 & -1 & 1 \\\\ 0 & 0 & 0 \\\\ 1 & -1 & 1 \\end{pmatrix}$ et $B^2 = \\begin{pmatrix} 2 & -2 & 2 \\\\ 0 & 0 & 0 \\\\ 2 & -2 & 2 \\end{pmatrix} = 2B$.
Par récurrence, $B^j = 2^{j-1}B$ pour tout $j \\ge 1$ : c'est vrai pour $j = 1$, et $B^{j+1} = 2^{j-1}B^2 = 2^jB$.

**b)** $A = 2I_3 + B$, et $2I_3$ commute avec $B$. La formule du binôme donne
$$A^n = 2^nI_3 + \\sum_{j=1}^{n}\\binom nj 2^{n-j} \\times 2^{j-1}B = 2^nI_3 + 2^{n-1}\\left(\\sum_{j=1}^{n}\\binom nj\\right)B.$$
La somme vaut $2^n - 1$, et $2^{n-1}(2^n - 1) = \\dfrac{4^n - 2^n}{2}$. On obtient la formule annoncée. Pour $n = 0$, elle donne bien $I_3$.

**5.** Soit $X$ la colonne associée à $(1, 0, 1)$. On a $BX = 2X$, donc $A^nX = 2^nX + \\dfrac{4^n - 2^n}{2} \\times 2X = 4^nX$. C'est ce qu'on attend pour un vecteur propre associé à $4$.

**Erreur fréquente.** Conclure que $A$ n'est pas diagonalisable parce qu'elle n'a que deux valeurs propres. On compare la **somme des dimensions** des sous-espaces propres à $3$.`
    },
    {
      id: "veto-09-ds-03",
      title: "Jeunes et adultes : prévoir une population",
      difficulty: 3,
      points: 6,
      statement: `Dans une population de rongeurs, on compte seulement les femelles. On note $j_n$ le nombre de jeunes et $a_n$ le nombre d'adultes l'année $n$. Chaque année :

• chaque adulte donne naissance en moyenne à $3$ jeunes ;
• la moitié des jeunes survivent et deviennent adultes ;
• la moitié des adultes survivent.

On pose $U_n = \\begin{pmatrix} j_n \\\\ a_n \\end{pmatrix}$. La première année, $j_0 = 50$ et $a_0 = 0$.

1. Déterminer la matrice $M$ telle que $U_{n+1} = MU_n$. Calculer $U_1$ et $U_2$.
2. Déterminer les valeurs propres de $M$ et un vecteur propre pour chacune. La matrice $M$ est-elle diagonalisable ?
3. a) Décomposer $U_0$ sur ces vecteurs propres.
   b) En déduire que $j_n = 20\\left(\\dfrac32\\right)^n + 30(-1)^n$ et $a_n = 10\\left(\\dfrac32\\right)^n - 10(-1)^n$. Contrôler avec $U_2$.
4. À long terme, comment évoluent l'effectif total et le rapport $\\dfrac{j_n}{a_n}$ ?
5. On considère la fonction suivante.
\`\`\`python
def rapport(n):
    j, a = 50, 0
    for k in range(n):
        j, a = 3 * a, 0.5 * j + 0.5 * a
    return j / a
\`\`\`
   a) Que calcule-t-elle ? Pour quelle valeur de n provoque-t-elle une erreur ?
   b) Les appels pour n = 1, 2, 3 et 4 renvoient, à $10^{-2}$ près, $0$ ; $6$ ; $0{,}86$ et $3{,}23$. Expliquer ces oscillations.
6. Une maladie réduit la survie des jeunes : seule une proportion $s$ d'entre eux devient adulte. À partir de quelle valeur de $s$ la plus grande valeur propre de la matrice est-elle supérieure ou égale à $1$ ? Interpréter.`,
      solution: `**1.** $j_{n+1} = 3a_n$ et $a_{n+1} = \\dfrac12j_n + \\dfrac12a_n$, donc
$$M = \\begin{pmatrix} 0 & 3 \\\\ \\frac12 & \\frac12 \\end{pmatrix} \\qquad U_1 = \\begin{pmatrix} 0 \\\\ 25 \\end{pmatrix} \\qquad U_2 = \\begin{pmatrix} 75 \\\\ 12{,}5 \\end{pmatrix}$$
Les effectifs du modèle sont des moyennes : ils ne sont pas toujours entiers.

**2.** $\\lambda$ est valeur propre si et seulement si $-\\lambda\\left(\\dfrac12 - \\lambda\\right) - \\dfrac32 = 0$, soit $\\lambda^2 - \\dfrac12\\lambda - \\dfrac32 = 0$. Le discriminant est $\\dfrac14 + 6 = \\dfrac{25}{4}$, et les racines sont $\\dfrac32$ et $-1$.
Pour $\\lambda = \\dfrac32$ : $3a = \\dfrac32j$, soit $j = 2a$. Le vecteur $X_1 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ convient.
Pour $\\lambda = -1$ : $3a = -j$. Le vecteur $X_2 = \\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ convient.
$M$ est de taille $2$ et a deux valeurs propres distinctes : elle est diagonalisable.

**3. a)** On cherche $c$ et $d$ tels que $2c + 3d = 50$ et $c - d = 0$ : $c = d = 10$. Donc $U_0 = 10X_1 + 10X_2$.

**b)** $U_n = M^nU_0 = 10\\left(\\dfrac32\\right)^nX_1 + 10(-1)^nX_2$. On lit les coordonnées :
$$j_n = 20\\left(\\frac32\\right)^n + 30(-1)^n \\qquad a_n = 10\\left(\\frac32\\right)^n - 10(-1)^n.$$
Pour $n = 2$ : $j_2 = 20 \\times \\dfrac94 + 30 = 75$ et $a_2 = 22{,}5 - 10 = 12{,}5$. C'est bien $U_2$.

**4.** $j_n + a_n = 30\\left(\\dfrac32\\right)^n + 20(-1)^n \\sim 30\\left(\\dfrac32\\right)^n \\to +\\infty$ : l'effectif total augmente d'environ $50\\,\\%$ par an.
On divise en haut et en bas par $\\left(\\dfrac32\\right)^n$ :
$$\\frac{j_n}{a_n} = \\frac{20 + 30\\left(-\\frac23\\right)^n}{10 - 10\\left(-\\frac23\\right)^n} \\to 2.$$
À long terme, il y a deux jeunes pour un adulte : ce sont les proportions du vecteur propre $X_1$, associé à la plus grande valeur propre.

**5. a)** Elle calcule $\\dfrac{j_n}{a_n}$. Pour n = 0, $a_0 = 0$ : il y a une division par zéro.

**b)** Le terme $\\left(-\\dfrac23\\right)^n$ change de signe à chaque année : le rapport passe alternativement au-dessous et au-dessus de $2$. Comme ce terme tend vers $0$, les oscillations s'amortissent. Les écarts viennent de la population de départ, formée uniquement de jeunes.

**6.** La matrice devient $\\begin{pmatrix} 0 & 3 \\\\ s & \\frac12 \\end{pmatrix}$, de valeurs propres solutions de $\\lambda^2 - \\dfrac12\\lambda - 3s = 0$. La plus grande est $\\lambda_1 = \\dfrac{\\frac12 + \\sqrt{\\frac14 + 12s}}{2}$.
$$\\lambda_1 \\ge 1 \\iff \\sqrt{\\frac14 + 12s} \\ge \\frac32 \\iff \\frac14 + 12s \\ge \\frac94 \\iff s \\ge \\frac16.$$
Si moins d'un jeune sur six survit, les deux valeurs propres sont de valeur absolue strictement inférieure à $1$, et la population finit par disparaître.

**Erreur fréquente.** Croire que l'état stable a une somme de coordonnées égale à $1$. Ici, $M$ n'est pas une matrice de transition : elle suit des effectifs, pas des probabilités.`
    },
    {
      id: "veto-09-ds-04",
      title: "Un endomorphisme sur les polynômes",
      difficulty: 3,
      points: 7,
      statement: `Pour tout polynôme $P$ de $\\mathbb{R}_2[X]$, on pose $\\varphi(P) = (X + 1)P'$.

1. Démontrer que $\\varphi$ est un endomorphisme de $\\mathbb{R}_2[X]$.
2. Écrire la matrice $A$ de $\\varphi$ dans la base canonique $(1, X, X^2)$.
3. a) Quelles sont les valeurs propres de $\\varphi$ ? Justifier que $\\varphi$ est diagonalisable.
   b) Calculer $\\varphi(1)$, $\\varphi(X+1)$ et $\\varphi\\left((X+1)^2\\right)$. En déduire une base de $\\mathbb{R}_2[X]$ formée de vecteurs propres.
4. L'endomorphisme $\\varphi$ est-il bijectif ? Déterminer son noyau et son image.
5. a) Décomposer $X^2$ dans la base de vecteurs propres.
   b) En déduire $\\varphi^n(X^2)$ pour tout $n \\ge 1$, où $\\varphi^n$ désigne $\\varphi$ appliquée $n$ fois.
6. Soit $g$ un endomorphisme de $\\mathbb{R}_2[X]$ tel que $g \\circ \\varphi = \\varphi \\circ g$. Démontrer que tout vecteur propre de $\\varphi$ est aussi un vecteur propre de $g$.
7. Résoudre sur $]-1 ; +\\infty[$ l'équation différentielle $(x + 1)y' = 2y$. Faire le lien avec la question 3.`,
      solution: `**1.** Si $P$ est de degré au plus $2$, $P'$ est de degré au plus $1$ et $(X+1)P'$ de degré au plus $2$ : $\\varphi(P) \\in \\mathbb{R}_2[X]$. Pour $P$, $Q$ dans $\\mathbb{R}_2[X]$ et $\\lambda$, $\\mu$ réels, la dérivation étant linéaire :
$$\\varphi(\\lambda P + \\mu Q) = (X+1)(\\lambda P' + \\mu Q') = \\lambda\\varphi(P) + \\mu\\varphi(Q).$$
Donc $\\varphi$ est un endomorphisme de $\\mathbb{R}_2[X]$.

**2.** $\\varphi(1) = 0$, $\\varphi(X) = 1 + X$ et $\\varphi(X^2) = 2X(X+1) = 2X + 2X^2$. On range les coordonnées en colonnes :
$$A = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 2 \\end{pmatrix}$$

**3. a)** $A$ est triangulaire : ses valeurs propres sont ses coefficients diagonaux, $0$, $1$ et $2$. Elles sont distinctes et $\\dim\\mathbb{R}_2[X] = 3$ : $\\varphi$ est diagonalisable.

**b)** $\\varphi(1) = 0$ ; $\\varphi(X+1) = X + 1$ ; $\\varphi\\left((X+1)^2\\right) = (X+1) \\times 2(X+1) = 2(X+1)^2$.
Les polynômes $1$, $X+1$ et $(X+1)^2$ sont non nuls : ce sont des vecteurs propres associés à $0$, $1$ et $2$. Leurs degrés sont distincts, donc la famille est libre. Elle a $3$ vecteurs, comme la dimension : c'est une base.

**4.** $0$ est valeur propre, donc $\\varphi$ n'est pas injective, et pas bijective.
$\\varphi(P) = 0 \\iff (X+1)P' = 0 \\iff P' = 0$ : $\\text{Ker}\\varphi$ est l'ensemble des polynômes constants, $\\text{Vect}(1)$. Le théorème du rang donne $\\text{rg}\\varphi = 2$. L'image contient $X + 1$ et $(X+1)^2$ (image de $\\dfrac12(X+1)^2$), qui forment une famille libre. Donc $\\text{Im}\\varphi = \\text{Vect}\\left(X+1, (X+1)^2\\right)$ : ce sont les polynômes de $\\mathbb{R}_2[X]$ qui s'annulent en $-1$.

**5. a)** $X^2 = \\left((X+1) - 1\\right)^2 = (X+1)^2 - 2(X+1) + 1$.

**b)** $\\varphi^n$ multiplie chaque vecteur propre par la puissance $n$-ième de sa valeur propre. Pour $n \\ge 1$, $0^n = 0$ et
$$\\varphi^n(X^2) = 2^n(X+1)^2 - 2(X+1).$$
Contrôle pour $n = 1$ : $2(X^2 + 2X + 1) - 2X - 2 = 2X^2 + 2X = \\varphi(X^2)$.

**6.** Soit $P$ un vecteur propre de $\\varphi$, associé à $\\lambda$. Alors $\\varphi(g(P)) = g(\\varphi(P)) = g(\\lambda P) = \\lambda g(P)$. Donc $g(P)$ appartient à $E_\\lambda$, le sous-espace propre de $\\varphi$ associé à $\\lambda$.
Comme $\\varphi$ a trois valeurs propres distinctes en dimension $3$, chaque sous-espace propre est de dimension $1$ : $E_\\lambda = \\text{Vect}(P)$. Il existe donc un réel $\\mu$ tel que $g(P) = \\mu P$. Comme $P \\neq 0$, $P$ est un vecteur propre de $g$.

**7.** Sur $]-1 ; +\\infty[$, $x + 1 > 0$ et l'équation s'écrit $y' - \\dfrac{2}{x+1}y = 0$. Une primitive de $x \\mapsto -\\dfrac{2}{x+1}$ est $x \\mapsto -2\\ln(x+1)$. Les solutions sont $y(x) = \\lambda e^{2\\ln(x+1)} = \\lambda(x+1)^2$, avec $\\lambda$ réel.
Pour un polynôme $P$, l'équation est $\\varphi(P) = 2P$ : on retrouve le sous-espace propre associé à la valeur propre $2$, $\\text{Vect}\\left((X+1)^2\\right)$.

**Erreur fréquente.** À la question 6, conclure directement de $\\varphi(g(P)) = \\lambda g(P)$ que $g(P) = \\lambda P$. Il faut l'argument de dimension, et le coefficient $\\mu$ n'a pas de raison d'être égal à $\\lambda$.`
    },
    {
      id: "veto-09-ds-05",
      title: "Différence de polynômes et sommes de puissances",
      difficulty: 4,
      points: 8,
      statement: `Pour tout polynôme $P$ de $\\mathbb{R}_3[X]$, on pose $\\Delta(P) = P(X + 1) - P(X)$. On admet que $\\Delta$ est un endomorphisme de $\\mathbb{R}_3[X]$.

1. Calculer $\\Delta(1)$, $\\Delta(X)$, $\\Delta(X^2)$ et $\\Delta(X^3)$. Écrire la matrice $N$ de $\\Delta$ dans la base $(1, X, X^2, X^3)$.
2. Déterminer le rang de $\\Delta$, son noyau et son image.
3. a) Quelles sont les valeurs propres de $\\Delta$ ? Est-il diagonalisable ?
   b) Démontrer que, si $P$ n'est pas constant, $\\deg\\Delta(P) = \\deg P - 1$. En déduire que $N^4 = 0$.
4. a) Justifier qu'il existe un polynôme $Q$ de $\\mathbb{R}_3[X]$ tel que $\\Delta(Q) = X^2$, et que l'on peut choisir $Q(0) = 0$. Déterminer ce polynôme $Q$.
   b) En déduire, par télescopage, la valeur de $\\displaystyle\\sum_{k=1}^{n} k^2$ pour tout $n \\ge 1$.
5. On pose $T(P) = P(X + 1)$ et on note $\\text{Id}$ l'application identité. On a donc $T = \\text{Id} + \\Delta$.
   a) Pour $n \\in \\mathbb{N}$, que vaut $T^n(P)$, où $T^n$ désigne $T$ appliquée $n$ fois ?
   b) Démontrer que, pour tout $P \\in \\mathbb{R}_3[X]$ et tout $n \\in \\mathbb{N}$,
$$P(X + n) = P + n\\,\\Delta(P) + \\binom n2\\Delta^2(P) + \\binom n3\\Delta^3(P).$$
   c) En prenant $P = X^3$ et la valeur en $0$, exprimer $n^3$ à l'aide de $n$, $\\dbinom n2$ et $\\dbinom n3$.
6. En déduire que $\\displaystyle\\sum_{k=0}^{n} k^3 = \\binom{n+1}{2} + 6\\binom{n+1}{3} + 6\\binom{n+1}{4}$. On admet que $\\displaystyle\\sum_{k=0}^{n}\\binom kp = \\binom{n+1}{p+1}$.`,
      solution: `**1.** $\\Delta(1) = 0$ ; $\\Delta(X) = 1$ ; $\\Delta(X^2) = 2X + 1$ ; $\\Delta(X^3) = 3X^2 + 3X + 1$. En colonnes :
$$N = \\begin{pmatrix} 0 & 1 & 1 & 1 \\\\ 0 & 0 & 2 & 3 \\\\ 0 & 0 & 0 & 3 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}$$

**2.** $N$ a trois pivots ($1$, $2$ et $3$) : $\\text{rg}\\Delta = 3$. D'après le théorème du rang, $\\dim\\text{Ker}\\Delta = 4 - 3 = 1$. Comme $\\Delta(1) = 0$, le noyau est $\\text{Vect}(1)$, l'ensemble des polynômes constants.
L'image est engendrée par $1$, $2X + 1$ et $3X^2 + 3X + 1$, tous dans $\\mathbb{R}_2[X]$. Donc $\\text{Im}\\Delta \\subset \\mathbb{R}_2[X]$, et ces deux espaces sont de dimension $3$ : $\\text{Im}\\Delta = \\mathbb{R}_2[X]$.

**3. a)** $N$ est triangulaire et tous ses coefficients diagonaux sont nuls : la seule valeur propre est $0$. Le sous-espace propre associé est le noyau, de dimension $1 < 4$ : $\\Delta$ n'est pas diagonalisable.

**b)** Soit $P$ de degré $d \\ge 1$, de coefficient dominant $a$. Les termes en $X^d$ de $P(X+1)$ et de $P(X)$ se compensent. Dans $\\Delta(P)$, les termes de $P$ de degré strictement inférieur à $d$ donnent des termes de degré strictement inférieur à $d - 1$, et $a\\left((X+1)^d - X^d\\right)$ a pour terme dominant $adX^{d-1}$. Donc $\\deg\\Delta(P) = d - 1$.
Chaque application de $\\Delta$ fait perdre un degré, et l'image d'une constante est nulle. Pour $P$ de degré au plus $3$, $\\Delta^3(P)$ est constant et $\\Delta^4(P) = 0$. Donc $N^4 = 0$.

**4. a)** $X^2 \\in \\mathbb{R}_2[X] = \\text{Im}\\Delta$ : il existe $Q$ tel que $\\Delta(Q) = X^2$. En ajoutant une constante à $Q$, on ne change pas $\\Delta(Q)$ : on peut donc imposer $Q(0) = 0$.
On cherche $Q = aX^3 + bX^2 + cX$. Alors $\\Delta(Q) = 3aX^2 + (3a + 2b)X + (a + b + c)$. On identifie avec $X^2$ : $a = \\dfrac13$, $b = -\\dfrac12$, $c = -a - b = \\dfrac16$. Donc
$$Q = \\frac{X^3}{3} - \\frac{X^2}{2} + \\frac X6 = \\frac{X(X-1)(2X-1)}{6}.$$

**b)** Pour tout entier $k$, $k^2 = Q(k+1) - Q(k)$. La somme est télescopique :
$$\\sum_{k=1}^{n} k^2 = Q(n+1) - Q(1) = \\frac{(n+1)n(2n+1)}{6},$$
car $Q(1) = 0$. On retrouve la formule connue.

**5. a)** Par récurrence, $T^n(P) = P(X + n)$.

**b)** $\\text{Id}$ commute avec $\\Delta$. On applique la formule du binôme aux matrices de ces endomorphismes :
$$T^n = (\\text{Id} + \\Delta)^n = \\sum_{k=0}^{n}\\binom nk\\Delta^k.$$
Comme $\\Delta^k = 0$ pour $k \\ge 4$, il ne reste que les termes $k = 0$, $1$, $2$ et $3$ (si $n < 3$, les coefficients $\\binom nk$ avec $k > n$ sont nuls). On applique à $P$ : c'est l'égalité demandée.

**c)** Pour $P = X^3$ : $\\Delta(P) = 3X^2 + 3X + 1$, puis $\\Delta^2(P) = 3(2X + 1) + 3 = 6X + 6$ et $\\Delta^3(P) = 6$. Les valeurs en $0$ de $P$, $\\Delta(P)$, $\\Delta^2(P)$, $\\Delta^3(P)$ sont $0$, $1$, $6$ et $6$. Donc
$$n^3 = n + 6\\binom n2 + 6\\binom n3.$$
Contrôle pour $n = 3$ : $3 + 18 + 6 = 27$.

**6.** On additionne ces égalités pour $k$ de $0$ à $n$, avec $k = \\dbinom k1$ :
$$\\sum_{k=0}^{n} k^3 = \\sum_{k=0}^{n}\\binom k1 + 6\\sum_{k=0}^{n}\\binom k2 + 6\\sum_{k=0}^{n}\\binom k3 = \\binom{n+1}{2} + 6\\binom{n+1}{3} + 6\\binom{n+1}{4}.$$
Contrôle pour $n = 3$ : $6 + 24 + 6 = 36 = 1 + 8 + 27$.

**Erreur fréquente.** Croire que $\\Delta$ est nul parce que sa seule valeur propre est $0$. Ce serait vrai s'il était diagonalisable, et il ne l'est pas.`
    }
  ],
  "veto-10": [
    {
      id: "veto-10-ds-01",
      title: "Plan, distance et tétraèdre",
      difficulty: 1,
      points: 4,
      statement: `L'espace est muni d'un repère orthonormé d'origine $O$. On considère les points $A(1, 0, 0)$, $B(0, 2, 0)$ et $C(0, 0, 2)$.

1. Démontrer que les points $A$, $B$ et $C$ définissent un plan, puis vérifier que ce plan a pour équation $2x + y + z = 2$.
2. Donner un vecteur normal à ce plan. En déduire les coordonnées du projeté orthogonal $H$ de $O$ sur le plan $(ABC)$, puis la distance de $O$ à ce plan.
3. Démontrer que $(AH)$ est orthogonale à $(BC)$ et que $(BH)$ est orthogonale à $(AC)$. Que représente $H$ pour le triangle $ABC$ ?
4. Calculer le volume du tétraèdre $OABC$. En déduire l'aire du triangle $ABC$.

*On rappelle que le volume d'un tétraèdre est* $\\dfrac13 \\times \\text{aire de la base} \\times \\text{hauteur}$.`,
      solution: `**1.** $\\overrightarrow{AB} = (-1, 2, 0)$ et $\\overrightarrow{AC} = (-1, 0, 2)$ ne sont pas colinéaires : les trois points ne sont pas alignés et définissent un plan.
L'ensemble d'équation $2x + y + z = 2$ est un plan. Il contient $A$ ($2 + 0 + 0 = 2$), $B$ ($0 + 2 + 0 = 2$) et $C$ ($0 + 0 + 2 = 2$). C'est donc le plan $(ABC)$.

**2.** $\\vec n(2, 1, 1)$ est normal au plan. Le vecteur $\\overrightarrow{OH}$ est colinéaire à $\\vec n$ : $H(2t, t, t)$. Comme $H$ est dans le plan, $4t + t + t = 2$, donc $t = \\dfrac13$ et $H\\left(\\dfrac23, \\dfrac13, \\dfrac13\\right)$.
La distance de $O$ au plan est $OH = \\dfrac13\\|\\vec n\\| = \\dfrac{\\sqrt 6}{3}$.

**3.** $\\overrightarrow{AH} = \\left(-\\dfrac13, \\dfrac13, \\dfrac13\\right)$ et $\\overrightarrow{BC} = (0, -2, 2)$ : $\\langle\\overrightarrow{AH}, \\overrightarrow{BC}\\rangle = 0 - \\dfrac23 + \\dfrac23 = 0$.
$\\overrightarrow{BH} = \\left(\\dfrac23, -\\dfrac53, \\dfrac13\\right)$ et $\\overrightarrow{AC} = (-1, 0, 2)$ : $\\langle\\overrightarrow{BH}, \\overrightarrow{AC}\\rangle = -\\dfrac23 + 0 + \\dfrac23 = 0$.
$H$ est dans le plan $(ABC)$ et appartient à deux hauteurs du triangle : c'est l'orthocentre de $ABC$.

**4.** Les arêtes $[OA]$, $[OB]$ et $[OC]$ sont deux à deux perpendiculaires. On prend pour base le triangle $OAB$, d'aire $\\dfrac{1 \\times 2}{2} = 1$, et pour hauteur $OC = 2$ : le volume est $\\dfrac13 \\times 1 \\times 2 = \\dfrac23$.
Avec la base $ABC$ et la hauteur $OH$ : $\\dfrac23 = \\dfrac13 \\times \\text{aire}(ABC) \\times \\dfrac{\\sqrt 6}{3}$. Donc $\\text{aire}(ABC) = \\dfrac{6}{\\sqrt 6} = \\sqrt 6$.

**Erreur fréquente.** Prendre $(2, 1, 1)$ pour un vecteur du plan. Les coefficients de l'équation donnent un vecteur **normal**.`
    },
    {
      id: "veto-10-ds-02",
      title: "Quatre inégalités, une seule idée",
      difficulty: 2,
      points: 5,
      statement: `1. Rappeler l'inégalité de Cauchy-Schwarz dans $\\mathbb{R}^n$ et son cas d'égalité.
2. Soit $x$, $y$ et $z$ trois réels tels que $x + y + z = 1$. Démontrer que $x^2 + y^2 + z^2 \\ge \\dfrac13$. Dans quel cas y a-t-il égalité ?
3. Soit $a$, $b$ et $c$ trois réels strictement positifs. En utilisant les vecteurs $\\left(\\sqrt a, \\sqrt b, \\sqrt c\\right)$ et $\\left(\\dfrac{1}{\\sqrt a}, \\dfrac{1}{\\sqrt b}, \\dfrac{1}{\\sqrt c}\\right)$, démontrer que
$$(a + b + c)\\left(\\frac1a + \\frac1b + \\frac1c\\right) \\ge 9.$$
4. Déterminer le minimum de $x^2 + 2y^2 + 3z^2$ parmi les réels $x$, $y$, $z$ tels que $x + 2y + 3z = 6$. En quel point est-il atteint ?
5. *Application.* On a pesé $n$ animaux : $x_1, \\dots, x_n$ sont leurs masses et $\\overline x$ leur moyenne. Démontrer que $\\overline x^2 \\le \\dfrac1n\\displaystyle\\sum_{i=1}^{n} x_i^2$. Que dit ce résultat sur la variance de la série ?`,
      solution: `**1.** Pour tous vecteurs $u$ et $v$ de $\\mathbb{R}^n$, $|\\langle u, v\\rangle| \\le \\|u\\|\\,\\|v\\|$, avec égalité si et seulement si $u$ et $v$ sont colinéaires. En élevant au carré, $\\langle u, v\\rangle^2 \\le \\|u\\|^2\\|v\\|^2$.

**2.** Avec $u = (x, y, z)$ et $v = (1, 1, 1)$ : $(x + y + z)^2 \\le 3(x^2 + y^2 + z^2)$. Comme $x + y + z = 1$, on obtient $x^2 + y^2 + z^2 \\ge \\dfrac13$.
Il y a égalité si et seulement si $u$ est colinéaire à $(1, 1, 1)$, soit $x = y = z = \\dfrac13$.

**3.** Le produit scalaire des deux vecteurs est $1 + 1 + 1 = 3$. Les carrés de leurs normes sont $a + b + c$ et $\\dfrac1a + \\dfrac1b + \\dfrac1c$. L'inégalité donne $9 \\le (a + b + c)\\left(\\dfrac1a + \\dfrac1b + \\dfrac1c\\right)$.

**4.** On choisit $u = \\left(x, \\sqrt 2\\,y, \\sqrt 3\\,z\\right)$ et $v = \\left(1, \\sqrt 2, \\sqrt 3\\right)$. Alors $\\langle u, v\\rangle = x + 2y + 3z = 6$, $\\|u\\|^2 = x^2 + 2y^2 + 3z^2$ et $\\|v\\|^2 = 6$. Donc
$$36 \\le 6(x^2 + 2y^2 + 3z^2), \\quad \\text{soit} \\quad x^2 + 2y^2 + 3z^2 \\ge 6.$$
Il y a égalité si et seulement si $u = kv$, c'est-à-dire $x = y = z = k$. La contrainte donne $6k = 6$, donc $k = 1$. Le point $(1, 1, 1)$ vérifie bien la contrainte et donne la valeur $6$ : le minimum est $6$, atteint seulement en $(1, 1, 1)$.

**5.** Avec $u = (x_1, \\dots, x_n)$ et $v = (1, \\dots, 1)$ : $\\left(\\displaystyle\\sum_{i=1}^{n} x_i\\right)^2 \\le n\\sum_{i=1}^{n} x_i^2$. On divise par $n^2$ : $\\overline x^2 \\le \\dfrac1n\\displaystyle\\sum_{i=1}^{n} x_i^2$.
D'après la formule de König-Huygens, la différence est la variance : elle est positive, et nulle si et seulement si tous les $x_i$ sont égaux.

**Erreur fréquente.** À la question 4, annoncer un minimum sans vérifier qu'il est **atteint**. Une minoration ne suffit pas : il faut un point où l'égalité a lieu et qui respecte la contrainte.`
    },
    {
      id: "veto-10-ds-03",
      title: "Centrer des données, c'est projeter",
      difficulty: 3,
      points: 6,
      statement: `On a mesuré une grandeur sur $n$ animaux ($n \\ge 2$). On range les mesures dans un vecteur $x = (x_1, \\dots, x_n)$ de $\\mathbb{R}^n$. On note $\\overline x$ leur moyenne, $u = (1, 1, \\dots, 1)$ et $D = \\text{Vect}(u)$.

<svg class="geo-svg-figure" viewBox="0 0 380 210" width="380" height="210" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Triangle rectangle. Depuis l'origine, le vecteur x monte vers la droite. Son projeté orthogonal, noté x barre fois u, est sur la droite D engendrée par u. Le segment qui joint ce projeté à l'extrémité de x est perpendiculaire à D : c'est le vecteur centré x prime." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="170" x2="365" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><text x="356" y="192" font-family="system-ui, sans-serif" font-size="15" fill="var(--text-muted, #64748b)" text-anchor="middle">D</text><line x1="40" y1="170" x2="251" y2="170" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><polygon points="260,170 251,174.5 251,165.5" fill="var(--fig-vert, #047857)"/><line x1="40" y1="170" x2="252.3" y2="44.6" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><polygon points="260,40 254.5,48.5 250,40.7" fill="var(--fig-bleu, #2563eb)"/><line x1="260" y1="170" x2="260" y2="49" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><polygon points="260,40 264.5,49 255.5,49" fill="var(--fig-rouge, #dc2626)"/><line x1="246" y1="170" x2="246" y2="156" stroke="var(--text-main, #0f172a)" stroke-width="1.3"/><line x1="246" y1="156" x2="260" y2="156" stroke="var(--text-main, #0f172a)" stroke-width="1.3"/><circle cx="40" cy="170" r="3.5" fill="var(--text-main, #0f172a)"/><text x="34" y="192" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="140" y="95" font-family="system-ui, sans-serif" font-size="17" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="600">x</text><text x="272" y="110" font-family="system-ui, sans-serif" font-size="15" fill="var(--fig-rouge, #dc2626)" text-anchor="start">x′ (écarts)</text><text x="150" y="192" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="middle">projeté de x</text></svg>

1. Démontrer que le projeté orthogonal de $x$ sur $D$ est $\\overline x\\,u$.
2. On pose $x' = x - \\overline x\\,u$ : c'est le vecteur des écarts à la moyenne.
   a) Que vaut la somme des coordonnées de $x'$ ? Interpréter avec un produit scalaire.
   b) Exprimer $\\|x'\\|^2$ à l'aide de la variance $s_x^2$ de la série.
   c) Retrouver la formule de König-Huygens à l'aide du théorème de Pythagore.
3. Pour quel réel $c$ la somme $\\displaystyle\\sum_{i=1}^{n}(x_i - c)^2$ est-elle minimale ? Justifier sans dériver.
4. On mesure une seconde grandeur sur les mêmes animaux : $y = (y_1, \\dots, y_n)$ et $y' = y - \\overline y\\,u$. On suppose que ni les $x_i$ ni les $y_i$ ne sont tous égaux.
   a) Démontrer que le coefficient de corrélation est $r = \\dfrac{\\langle x', y'\\rangle}{\\|x'\\|\\,\\|y'\\|}$.
   b) En déduire que $|r| \\le 1$. À quelle condition a-t-on $|r| = 1$ ? Traduire cette condition pour les points $(x_i, y_i)$.
5. On prend $n = 3$. Écrire la matrice $K$ de l'application $x \\mapsto x'$ dans la base canonique de $\\mathbb{R}^3$. Sans calcul, donner $K^2$ et les valeurs propres de $K$.`,
      solution: `**1.** $D$ est engendrée par $u$. Le projeté de $x$ sur $D$ est
$$\\frac{\\langle x, u\\rangle}{\\|u\\|^2}u = \\frac{x_1 + \\dots + x_n}{n}u = \\overline x\\,u.$$

**2. a)** La somme des coordonnées de $x'$ est $\\displaystyle\\sum_{i=1}^{n}(x_i - \\overline x) = n\\overline x - n\\overline x = 0$. C'est $\\langle x', u\\rangle = 0$ : le vecteur $x'$ est orthogonal à $D$.

**b)** $\\|x'\\|^2 = \\displaystyle\\sum_{i=1}^{n}(x_i - \\overline x)^2 = n\\,s_x^2$.

**c)** $x = \\overline x\\,u + x'$, et ces deux vecteurs sont orthogonaux. Le théorème de Pythagore donne $\\|x\\|^2 = \\overline x^2\\|u\\|^2 + \\|x'\\|^2$, soit $\\displaystyle\\sum_{i=1}^{n} x_i^2 = n\\overline x^2 + n s_x^2$. On divise par $n$ :
$$s_x^2 = \\frac1n\\sum_{i=1}^{n} x_i^2 - \\overline x^2.$$

**3.** Cette somme est $\\|x - cu\\|^2$, le carré de la distance de $x$ au vecteur $cu$ de $D$. La distance de $x$ aux vecteurs de $D$ est minimale pour le projeté orthogonal, et seulement pour lui : $cu = \\overline x\\,u$, donc $c = \\overline x$. La moyenne est le nombre le plus proche des données, au sens des carrés des écarts.

**4. a)** $\\langle x', y'\\rangle = \\displaystyle\\sum_{i=1}^{n}(x_i - \\overline x)(y_i - \\overline y) = n\\,s_{xy}$. De plus $\\|x'\\| = \\sqrt n\\,s_x$ et $\\|y'\\| = \\sqrt n\\,s_y$, non nuls par hypothèse. Donc
$$\\frac{\\langle x', y'\\rangle}{\\|x'\\|\\,\\|y'\\|} = \\frac{n\\,s_{xy}}{n\\,s_xs_y} = r.$$

**b)** L'inégalité de Cauchy-Schwarz donne $|\\langle x', y'\\rangle| \\le \\|x'\\|\\,\\|y'\\|$, donc $|r| \\le 1$.
$|r| = 1$ si et seulement si $x'$ et $y'$ sont colinéaires. Comme $x'$ et $y'$ ne sont pas nuls, cela signifie qu'il existe un réel $a \\neq 0$ tel que $y' = ax'$, c'est-à-dire $y_i - \\overline y = a(x_i - \\overline x)$ pour tout $i$ : tous les points sont alignés sur une droite de pente $a$, qui passe par le point moyen.

**5.** $x' = x - \\overline x\\,u$. La première coordonnée est $x_1 - \\dfrac{x_1 + x_2 + x_3}{3}$, et de même pour les autres :
$$K = \\frac13\\begin{pmatrix} 2 & -1 & -1 \\\\ -1 & 2 & -1 \\\\ -1 & -1 & 2 \\end{pmatrix}$$
$x \\mapsto x'$ est la projection orthogonale sur $D^\\perp$ (le plan d'équation $x_1 + x_2 + x_3 = 0$). Projeter deux fois revient à projeter une fois : $K^2 = K$.
Si $x \\in D$, alors $x' = 0$ : $0$ est valeur propre, et $E_0 = D$, de dimension $1$. Si $x \\in D^\\perp$, alors $x' = x$ : $1$ est valeur propre, et $E_1 = D^\\perp$, de dimension $2$. La somme des dimensions est $3$ : il n'y a pas d'autre valeur propre.

**Erreur fréquente.** Diviser par $\\|u\\| = \\sqrt n$ au lieu de $\\|u\\|^2 = n$ dans la formule du projeté.`
    },
    {
      id: "veto-10-ds-04",
      title: "Une courbe de croissance par projection",
      difficulty: 3,
      points: 7,
      statement: `On a pesé un chevreau à cinq dates régulièrement espacées, codées $t = -2, -1, 0, 1, 2$. Les masses (en kg) sont $9$, $19$, $22$, $23$ et $27$. On cherche une fonction de la forme
$$g(t) = \\alpha + \\beta t + \\gamma(t^2 - 2)$$
qui rende minimale la somme des carrés des écarts $S = \\displaystyle\\sum_{i=1}^{5}(y_i - g(t_i))^2$.

Dans $\\mathbb{R}^5$, on pose
$$y = (9, 19, 22, 23, 27) \\qquad u = (1, 1, 1, 1, 1)$$
$$v = (-2, -1, 0, 1, 2) \\qquad w = (2, -1, -2, -1, 2)$$

1. Démontrer que $(u, v, w)$ est une famille orthogonale. En déduire qu'elle est libre. Quelle est la dimension de $F = \\text{Vect}(u, v, w)$ ?
2. a) Vérifier que $S = \\|y - (\\alpha u + \\beta v + \\gamma w)\\|^2$.
   b) Quel théorème du cours assure que $S$ a un minimum ? Que représente alors $\\alpha u + \\beta v + \\gamma w$ ?
3. Démontrer que le minimum est atteint pour $\\alpha = \\dfrac{\\langle y, u\\rangle}{\\|u\\|^2}$, $\\beta = \\dfrac{\\langle y, v\\rangle}{\\|v\\|^2}$ et $\\gamma = \\dfrac{\\langle y, w\\rangle}{\\|w\\|^2}$. Calculer ces trois nombres.
4. Écrire $g(t)$ sous la forme d'un trinôme et calculer la valeur minimale de $S$.
5. Compléter la fonction suivante, qui renvoie le coefficient du projeté de y sur un vecteur u non nul. Les deux arguments sont des listes de même longueur.
\`\`\`python
def coefficient(y, u):
    p = 0
    n = 0
    for i in range(len(u)):
        p = p + ......
        n = n + ......
    return p / n
\`\`\`
6. a) Quelle fonction affine $t \\mapsto \\alpha' + \\beta't$ s'ajuste le mieux à ces données ? Répondre sans refaire de calcul. Quelle est alors la somme des carrés des écarts ?
   b) Un élève utilise $g$ pour prévoir la masse à $t = 5$. Calculer cette prévision et la commenter.`,
      solution: `**1.** $\\langle u, v\\rangle = -2 - 1 + 0 + 1 + 2 = 0$ ; $\\langle u, w\\rangle = 2 - 1 - 2 - 1 + 2 = 0$ ; $\\langle v, w\\rangle = -4 + 1 + 0 - 1 + 4 = 0$. Les trois vecteurs sont deux à deux orthogonaux et non nuls : la famille est libre. C'est une base de $F$, et $\\dim F = 3$.

**2. a)** Les coordonnées de $\\alpha u + \\beta v + \\gamma w$ sont les $\\alpha + \\beta t_i + \\gamma(t_i^2 - 2) = g(t_i)$, car $w$ a pour coordonnées les $t_i^2 - 2$. Donc $\\|y - (\\alpha u + \\beta v + \\gamma w)\\|^2 = \\displaystyle\\sum_{i=1}^{5}(y_i - g(t_i))^2 = S$.

**b)** Quand $\\alpha$, $\\beta$ et $\\gamma$ varient, $\\alpha u + \\beta v + \\gamma w$ décrit $F$. Le théorème de la plus courte distance dit que $\\|y - z\\|$, pour $z \\in F$, est minimale en un seul point : le projeté orthogonal de $y$ sur $F$.

**3.** Le projeté $z = \\alpha u + \\beta v + \\gamma w$ est caractérisé par $y - z \\in F^\\perp$, c'est-à-dire $\\langle y - z, u\\rangle = \\langle y - z, v\\rangle = \\langle y - z, w\\rangle = 0$. Comme la famille est orthogonale, $\\langle z, u\\rangle = \\alpha\\|u\\|^2$. Donc $\\langle y, u\\rangle = \\alpha\\|u\\|^2$, et de même pour $\\beta$ et $\\gamma$. On calcule :
$$\\alpha = \\frac{9 + 19 + 22 + 23 + 27}{5} = \\frac{100}{5} = 20$$
$$\\beta = \\frac{-18 - 19 + 0 + 23 + 54}{4 + 1 + 0 + 1 + 4} = \\frac{40}{10} = 4$$
$$\\gamma = \\frac{18 - 19 - 44 - 23 + 54}{4 + 1 + 4 + 1 + 4} = \\frac{-14}{14} = -1$$

**4.** $g(t) = 20 + 4t - (t^2 - 2) = -t^2 + 4t + 22$. Les valeurs prévues sont $10$, $17$, $22$, $25$ et $26$, et les écarts $-1$, $2$, $0$, $-2$ et $1$. Donc $S = 1 + 4 + 0 + 4 + 1 = 10$.

**5.** On accumule le produit scalaire de y et u dans p, et le carré de la norme de u dans n :
\`\`\`python
        p = p + y[i] * u[i]
        n = n + u[i] ** 2
\`\`\`

**6. a)** On projette $y$ sur $\\text{Vect}(u, v)$. La base est encore orthogonale, donc les coefficients ne changent pas : $\\alpha' = 20$ et $\\beta' = 4$. La fonction est $t \\mapsto 20 + 4t$.
L'écart devient $y - 20u - 4v = (y - z) - w$. Les vecteurs $y - z$ et $w$ sont orthogonaux. D'après le théorème de Pythagore, la somme des carrés vaut $10 + \\|w\\|^2 = 10 + 14 = 24$.

**b)** $g(5) = -25 + 20 + 22 = 17$ kg : le chevreau maigrirait de $10$ kg, ce qui n'a pas de sens biologique. Le trinôme décrit correctement les données sur $[-2 ; 2]$, mais $t = 5$ est une extrapolation, loin du domaine observé.

**Erreur fréquente.** Utiliser les formules de la question 3 avec les vecteurs $(1, \\dots, 1)$, $(t_i)$ et $(t_i^2)$ : le premier et le troisième ne sont pas orthogonaux, et les formules sont alors fausses.`
    },
    {
      id: "veto-10-ds-05",
      title: "La combinaison de mesures la plus dispersée",
      difficulty: 4,
      points: 8,
      statement: `On considère la matrice $S = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$. Pour $X = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$, on pose $q(X) = X^{T}SX$ et $\\|X\\|^2 = X^{T}X$.

1. Justifier, sans calcul, que $S$ est diagonalisable et qu'il existe une base orthonormée de vecteurs propres.
2. a) Calculer $S\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$ et déterminer $\\text{Ker}(S - I_3)$. En déduire toutes les valeurs propres de $S$.
   b) Déterminer une base orthonormée de vecteurs propres. Écrire une matrice orthogonale $P$ et une matrice diagonale $D$ telles que $S = PDP^{T}$.
3. a) Démontrer que $q(X) = \\|X\\|^2 + (x + y + z)^2$.
   b) En déduire que $\\|X\\|^2 \\le q(X) \\le 4\\|X\\|^2$ pour toute colonne $X$. Dans quels cas y a-t-il égalité à droite ?
4. *Application.* Sur les animaux d'un élevage, on mesure trois grandeurs, modélisées par des variables aléatoires $X_1$, $X_2$, $X_3$. Chacune a pour variance $2$ et la covariance de deux d'entre elles vaut $1$. Pour des réels $a$, $b$, $c$, on admet que
$$V(aX_1 + bX_2 + cX_3) = a^2V(X_1) + b^2V(X_2) + c^2V(X_3) + 2ab\\,c_{12} + 2ac\\,c_{13} + 2bc\\,c_{23},$$
où $c_{ij} = \\text{Cov}(X_i, X_j)$.
   a) Exprimer cette variance à l'aide de $q$.
   b) Parmi les combinaisons telles que $a^2 + b^2 + c^2 = 1$, laquelle a la plus grande variance ? Quelle est cette variance ? Interpréter.
5. On cherche une matrice symétrique $R$ telle que $R^2 = S$.
   a) Démontrer que $R = P\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}P^{T}$ convient, si la première colonne de $P$ est associée à la valeur propre $4$.
   b) Vérifier que $R = I_3 + \\dfrac13J$, où $J$ est la matrice dont tous les coefficients valent $1$.`,
      solution: `**1.** $S$ est symétrique à coefficients réels : le théorème spectral s'applique.

**2. a)** $S\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 4 \\\\ 4 \\end{pmatrix}$ : $4$ est valeur propre.
$S - I_3$ a tous ses coefficients égaux à $1$. Son noyau est l'ensemble des colonnes telles que $x + y + z = 0$, de dimension $2$ : $1$ est valeur propre et $\\dim E_1 = 2$.
La somme des dimensions des sous-espaces propres est au plus $3$, donc $\\dim E_4 = 1$ et il n'y a pas d'autre valeur propre. Les valeurs propres sont $1$ et $4$.

**b)** $E_4 = \\text{Vect}\\left((1, 1, 1)\\right)$. Dans $E_1$, d'équation $x + y + z = 0$, on choisit $(1, -1, 0)$, puis un vecteur orthogonal au premier : $(1, 1, -2)$. On vérifie : $1 - 1 + 0 = 0$ et $1 + 1 - 2 = 0$. On divise chaque vecteur par sa norme, $\\sqrt 3$, $\\sqrt 2$ et $\\sqrt 6$ :
$$P = \\begin{pmatrix} \\frac{1}{\\sqrt 3} & \\frac{1}{\\sqrt 2} & \\frac{1}{\\sqrt 6} \\\\ \\frac{1}{\\sqrt 3} & -\\frac{1}{\\sqrt 2} & \\frac{1}{\\sqrt 6} \\\\ \\frac{1}{\\sqrt 3} & 0 & -\\frac{2}{\\sqrt 6} \\end{pmatrix} \\qquad D = \\begin{pmatrix} 4 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$$
Les colonnes de $P$ forment une base orthonormée, donc $P^{-1} = P^{T}$ et $S = PDP^{T}$.

**3. a)** $q(X) = 2x^2 + 2y^2 + 2z^2 + 2xy + 2xz + 2yz$. Or $(x+y+z)^2 = x^2 + y^2 + z^2 + 2xy + 2xz + 2yz$. Donc $q(X) = \\|X\\|^2 + (x+y+z)^2$.

**b)** Le carré est positif : $q(X) \\ge \\|X\\|^2$.
D'après l'inégalité de Cauchy-Schwarz avec le vecteur $(1, 1, 1)$, $(x+y+z)^2 \\le 3\\|X\\|^2$. Donc $q(X) \\le 4\\|X\\|^2$.
Il y a égalité à droite si et seulement si $X$ est colinéaire à $(1, 1, 1)$, c'est-à-dire si $X \\in E_4$.

**4. a)** La variance vaut $2a^2 + 2b^2 + 2c^2 + 2ab + 2ac + 2bc = q\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$.

**b)** Pour $a^2 + b^2 + c^2 = 1$, la question 3 donne une variance d'au plus $4$, avec égalité si et seulement si $a = b = c$. La condition impose alors $a = b = c = \\pm\\dfrac{1}{\\sqrt 3}$.
La combinaison la plus dispersée est donc $\\dfrac{X_1 + X_2 + X_3}{\\sqrt 3}$ (ou son opposée), de variance $4$. Les trois grandeurs varient ensemble : leur somme mesure une « taille générale » de l'animal, et c'est elle qui distingue le mieux les individus. Elle est plus dispersée que chaque mesure prise seule, de variance $2$.

**5. a)** On note $D'$ la matrice diagonale de coefficients $2$, $1$, $1$. Alors $D'^2 = D$. Comme $P^{T}P = I_3$ :
$$R^2 = PD'P^{T}PD'P^{T} = PD'^2P^{T} = PDP^{T} = S.$$
De plus $R^{T} = \\left(P^{T}\\right)^{T}D'^{T}P^{T} = PD'P^{T} = R$ : $R$ est symétrique.

**b)** On note $R_1 = I_3 + \\dfrac13J$ et $c_1$, $c_2$, $c_3$ les colonnes de $P$. On a $Jc_1 = 3c_1$, donc $R_1c_1 = 2c_1$. Pour $c_2$ et $c_3$, de somme nulle, $Jc_j = 0$ et $R_1c_j = c_j$. Donc $R_1P = PD'$, puis $R_1 = PD'P^{T} = R$.
Contrôle : $J^2 = 3J$, donc $R_1^2 = I_3 + \\dfrac23J + \\dfrac19 \\times 3J = I_3 + J = S$.

**Erreur fréquente.** Prendre $(1, -1, 0)$ et $(1, 0, -1)$ comme base de $E_1$ : ces vecteurs ne sont pas orthogonaux entre eux, et la matrice $P$ obtenue ne vérifie pas $P^{-1} = P^{T}$.`
    }
  ],
  "veto-11": [
    {
      id: "veto-11-ds-01",
      title: "Une portée de cinq chiots",
      difficulty: 1,
      points: 4,
      statement: `Dans une race de chiens, un croisement donne un chiot à robe tachetée avec la probabilité $\\dfrac14$, indépendamment des autres chiots. Une portée compte $5$ chiots. On note $X$ le nombre de chiots tachetés de la portée.

1. Quelle est la loi de $X$ ? Donner son espérance et sa variance.
2. Calculer la probabilité qu'il y ait au moins un chiot tacheté.
3. On sait qu'il y a au moins un chiot tacheté dans la portée. Quelle est la probabilité qu'il y en ait exactement un ?
4. L'éleveur note maintenant les naissances les unes après les autres, portée après portée. On note $G$ le rang du premier chiot tacheté.
   a) Quelle est la loi de $G$ ? Quel est le rang moyen ?
   b) Calculer $P(G = 3)$ et $P(G > 4)$.
   c) Les quatre premiers chiots n'étaient pas tachetés. Quelle est la probabilité que les quatre suivants ne le soient pas non plus ?`,
      solution: `**1.** Les $5$ naissances sont des épreuves indépendantes, de même probabilité de succès $\\dfrac14$, et $X$ compte les succès : $X \\sim \\mathcal B\\left(5, \\dfrac14\\right)$. Donc $E(X) = \\dfrac54$ et $V(X) = 5 \\times \\dfrac14 \\times \\dfrac34 = \\dfrac{15}{16}$.

**2.** On passe par l'événement contraire :
$$P(X \\ge 1) = 1 - P(X = 0) = 1 - \\left(\\frac34\\right)^5 = 1 - \\frac{243}{1\\,024} = \\frac{781}{1\\,024}.$$

**3.** On cherche $P_{(X \\ge 1)}(X = 1)$. Comme $(X = 1) \\subset (X \\ge 1)$ :
$$P_{(X \\ge 1)}(X = 1) = \\frac{P(X = 1)}{P(X \\ge 1)}, \\quad P(X = 1) = 5 \\times \\frac14 \\times \\left(\\frac34\\right)^4 = \\frac{405}{1\\,024}.$$
La probabilité est $\\dfrac{405}{781}$, soit un peu plus d'une chance sur deux.

**4. a)** $G$ est le rang du premier succès dans une suite d'épreuves indépendantes de même probabilité $\\dfrac14$ : $G \\sim \\mathcal G\\left(\\dfrac14\\right)$. Le rang moyen est $E(G) = \\dfrac{1}{1/4} = 4$.

**b)** $P(G = 3) = \\left(\\dfrac34\\right)^2 \\times \\dfrac14 = \\dfrac{9}{64}$.
$(G > 4)$ signifie que les quatre premiers chiots ne sont pas tachetés : $P(G > 4) = \\left(\\dfrac34\\right)^4 = \\dfrac{81}{256}$.

**c)** On cherche $P_{(G > 4)}(G > 8)$. La loi géométrique est sans mémoire, donc cette probabilité est $P(G > 4) = \\dfrac{81}{256}$. Les quatre échecs passés ne changent rien pour la suite.

**Erreur fréquente.** À la question 3, répondre $P(X = 1)$. Savoir qu'il y a au moins un chiot tacheté change la probabilité : on divise par $P(X \\ge 1)$.`
    },
    {
      id: "veto-11-ds-02",
      title: "Ce chien est-il porteur du gène ?",
      difficulty: 2,
      points: 5,
      statement: `Une maladie génétique est due à un allèle récessif a : les chiens aa sont malades, les chiens AA et Aa sont sains. Un chien Aa est dit porteur. Chaque parent transmet l'un de ses deux allèles, avec la même probabilité.

Un mâle sain est né de deux parents porteurs.

1. Démontrer que la probabilité que ce mâle soit porteur est $\\dfrac23$.
2. On accouple ce mâle avec une femelle porteuse. On note $C$ l'événement « le mâle est porteur » et $S_i$ l'événement « le $i$-ème petit est sain ». Quand le génotype du mâle est connu, les petits sont indépendants entre eux.
   a) Déterminer $P_C(S_1)$ et $P_{\\overline C}(S_1)$, puis $P(S_1)$.
   b) Calculer $P(S_1 \\cap S_2)$. Les événements $S_1$ et $S_2$ sont-ils indépendants ? Expliquer ce résultat.
3. La femelle a eu $n$ petits, tous sains. On note $c_n$ la probabilité que le mâle soit porteur, sachant cette information.
   a) Démontrer que $c_n = \\dfrac{2\\left(\\frac34\\right)^n}{1 + 2\\left(\\frac34\\right)^n}$. Que vaut $c_2$ ?
   b) Quelle est la limite de $c_n$ ? Interpréter.
   c) À partir de combien de petits sains peut-on affirmer que $c_n < 0{,}1$ ? On donne $\\left(\\dfrac34\\right)^{10} \\approx 0{,}0563$.
4. Finalement, un petit malade naît. Que devient la probabilité que le mâle soit porteur ?`,
      solution: `**1.** Pour un petit de deux parents Aa, les génotypes AA, Aa et aa ont pour probabilités $\\dfrac14$, $\\dfrac12$ et $\\dfrac14$. La probabilité d'être sain est $\\dfrac34$, et
$$P_{\\text{sain}}(\\text{Aa}) = \\frac{1/2}{3/4} = \\frac23.$$

**2. a)** Si le mâle est porteur, le petit est malade avec la probabilité $\\dfrac12 \\times \\dfrac12 = \\dfrac14$ : $P_C(S_1) = \\dfrac34$. Si le mâle est AA, tous les petits reçoivent un allèle A : $P_{\\overline C}(S_1) = 1$.
La formule des probabilités totales, avec le système complet $(C, \\overline C)$, donne
$$P(S_1) = \\frac23 \\times \\frac34 + \\frac13 \\times 1 = \\frac56.$$

**b)** De même, avec l'indépendance sachant $C$ et sachant $\\overline C$ :
$$P(S_1 \\cap S_2) = \\frac23 \\times \\left(\\frac34\\right)^2 + \\frac13 = \\frac38 + \\frac13 = \\frac{17}{24}.$$
Or $P(S_1)P(S_2) = \\dfrac{25}{36}$, et $\\dfrac{17}{24} = \\dfrac{51}{72} \\neq \\dfrac{50}{72}$. Les événements ne sont pas indépendants : la naissance d'un premier petit sain rend un peu plus probable que le mâle soit AA, donc que le deuxième soit sain. L'indépendance n'est vraie que lorsque le génotype du mâle est fixé.

**3. a)** Soit $A_n = S_1 \\cap \\dots \\cap S_n$. On a $P_C(A_n) = \\left(\\dfrac34\\right)^n$ et $P_{\\overline C}(A_n) = 1$. D'après la formule de Bayes :
$$c_n = \\frac{\\frac23\\left(\\frac34\\right)^n}{\\frac23\\left(\\frac34\\right)^n + \\frac13} = \\frac{2\\left(\\frac34\\right)^n}{1 + 2\\left(\\frac34\\right)^n}.$$
Pour $n = 2$ : $c_2 = \\dfrac{9/8}{17/8} = \\dfrac{9}{17}$.

**b)** $\\left(\\dfrac34\\right)^n \\to 0$, donc $c_n \\to 0$. Plus il naît de petits sains, moins il est vraisemblable que le mâle soit porteur. Mais $c_n > 0$ pour tout $n$ : on n'a jamais de certitude.

**c)** On pose $x = \\left(\\dfrac34\\right)^n$. Comme $1 + 2x > 0$ :
$$\\frac{2x}{1 + 2x} < 0{,}1 \\iff 2x < 0{,}1 + 0{,}2x \\iff 1{,}8x < 0{,}1 \\iff x < \\frac{1}{18} \\approx 0{,}0556.$$
Or $\\left(\\dfrac34\\right)^{10} \\approx 0{,}0563$ ne convient pas, et $\\left(\\dfrac34\\right)^{11} \\approx 0{,}042$ convient. La suite est décroissante : il faut au moins $11$ petits sains.

**4.** Si le mâle était AA, aucun petit ne pourrait être malade. Il est donc porteur de façon certaine : la probabilité devient $1$.

**Erreur fréquente.** Répondre $\\dfrac12$ à la question 1. On sait que le mâle est sain : le génotype aa est exclu, et il faut diviser par $\\dfrac34$.`
    },
    {
      id: "veto-11-ds-03",
      title: "Une lignée va-t-elle s'éteindre ?",
      difficulty: 3,
      points: 6,
      statement: `Un animal d'une espèce menacée est introduit dans une réserve. On suppose que chaque individu, indépendamment des autres, laisse à la génération suivante $0$, $1$ ou $2$ descendants, avec les probabilités $\\dfrac16$, $\\dfrac12$ et $\\dfrac13$, puis meurt. On note $u_n$ la probabilité que la lignée soit éteinte à la génération $n$. À la génération $0$, il y a un seul individu, donc $u_0 = 0$.

1. Calculer le nombre moyen de descendants d'un individu. Que semble-t-il annoncer ?
2. En raisonnant sur le nombre de descendants du premier individu, démontrer que $u_{n+1} = f(u_n)$, avec $f(x) = \\dfrac16 + \\dfrac x2 + \\dfrac{x^2}{3}$. Calculer $u_1$ et $u_2$.
3. a) Résoudre $f(x) = x$ sur $[0 ; 1]$.
   b) Démontrer que $(u_n)$ est croissante et majorée par $\\dfrac12$. En déduire sa limite. Interpréter.
4. Si l'on introduit $5$ individus au lieu d'un seul, quelle est la limite de la probabilité d'extinction ?
5. La fonction suivante simule une lignée et renvoie True si elle est éteinte à la génération n. La compléter, puis expliquer comment l'utiliser pour estimer $u_{10}$.
\`\`\`python
from random import random

def eteinte(n):
    effectif = 1
    for g in range(n):
        suivants = 0
        for i in range(effectif):
            u = random()
            if u < 1 / 3:
                suivants = suivants + ......
            elif u < ...... :
                suivants = suivants + 1
        effectif = ......
    return effectif == 0
\`\`\`
6. On change de modèle : les probabilités sont maintenant $\\dfrac14$, $\\dfrac12$ et $\\dfrac14$. Démontrer que la probabilité d'extinction tend vers $1$, alors que le nombre moyen de descendants est égal à $1$.`,
      solution: `**1.** $0 \\times \\dfrac16 + 1 \\times \\dfrac12 + 2 \\times \\dfrac13 = \\dfrac76 > 1$. En moyenne, l'effectif augmente : on pourrait croire que la lignée est à l'abri.

**2.** Soit $D$ le nombre de descendants du premier individu. Les événements $(D = 0)$, $(D = 1)$ et $(D = 2)$ forment un système complet.
Si $D = 0$, la lignée est éteinte. Si $D = 1$, elle est éteinte à la génération $n + 1$ si la lignée de ce descendant s'éteint en $n$ générations : probabilité $u_n$. Si $D = 2$, il faut que les deux lignées, indépendantes, s'éteignent : probabilité $u_n^2$. La formule des probabilités totales donne
$$u_{n+1} = \\frac16 + \\frac12u_n + \\frac13u_n^2 = f(u_n).$$
$u_1 = \\dfrac16$ et $u_2 = \\dfrac16 + \\dfrac{1}{12} + \\dfrac{1}{108} = \\dfrac{28}{108} = \\dfrac{7}{27}$.

**3. a)** $f(x) = x \\iff 2x^2 - 3x + 1 = 0 \\iff x = \\dfrac12$ ou $x = 1$.

**b)** $f$ est croissante sur $[0 ; 1]$, car $f'(x) = \\dfrac12 + \\dfrac{2x}{3} > 0$.
Montrons par récurrence que $0 \\le u_n \\le u_{n+1} \\le \\dfrac12$. Au rang $0$ : $0 \\le 0 \\le \\dfrac16 \\le \\dfrac12$. Si la propriété est vraie au rang $n$, on applique $f$, croissante : $f(0) \\le u_{n+1} \\le u_{n+2} \\le f\\left(\\dfrac12\\right) = \\dfrac12$, avec $f(0) = \\dfrac16 \\ge 0$. Elle est donc vraie pour tout $n$.
La suite est croissante et majorée : elle converge vers un réel $\\ell \\in \\left[0 ; \\dfrac12\\right]$. Comme $f$ est continue, $f(\\ell) = \\ell$, donc $\\ell = \\dfrac12$.
Malgré une croissance moyenne de l'effectif, la lignée a une chance sur deux de s'éteindre : les premières générations, très peu nombreuses, sont fragiles.

**4.** Les cinq lignées sont indépendantes. Toutes doivent s'éteindre : la probabilité à la génération $n$ est $u_n^5$, qui tend vers $\\left(\\dfrac12\\right)^5 = \\dfrac{1}{32}$. Introduire quelques individus de plus change beaucoup le résultat.

**5.** L'événement u < 1/3 a la probabilité $\\dfrac13$ : deux descendants. L'événement $\\dfrac13 \\le u < \\dfrac13 + \\dfrac12 = \\dfrac56$ a la probabilité $\\dfrac12$ : un descendant. Sinon, aucun.
\`\`\`python
            if u < 1 / 3:
                suivants = suivants + 2
            elif u < 5 / 6:
                suivants = suivants + 1
        effectif = suivants
\`\`\`
Pour estimer $u_{10}$, on appelle eteinte(10) un grand nombre de fois et on calcule la proportion de résultats égaux à True. La loi des grands nombres justifie cette méthode.

**6.** La relation devient $u_{n+1} = f_1(u_n)$, avec $f_1(x) = \\dfrac14 + \\dfrac x2 + \\dfrac{x^2}{4} = \\left(\\dfrac{1+x}{2}\\right)^2$. Cette fonction est croissante sur $[0 ; 1]$ et $f_1(1) = 1$. Comme $u_0 \\le u_1 \\le 1$, la même récurrence montre que $(u_n)$ est croissante et majorée par $1$. Elle converge vers un point fixe de $f_1$ dans $[0 ; 1]$.
Or $f_1(x) = x \\iff x^2 - 2x + 1 = 0 \\iff (x-1)^2 = 0 \\iff x = 1$. La limite est $1$ : l'extinction est presque sûre, alors que le nombre moyen de descendants est $\\dfrac12 + 2 \\times \\dfrac14 = 1$.

**Erreur fréquente.** Choisir la limite entre $\\dfrac12$ et $1$ sans argument. C'est la majoration par $\\dfrac12$ qui permet d'écarter $1$.`
    },
    {
      id: "veto-11-ds-04",
      title: "Combien d'œufs donneront un adulte ?",
      difficulty: 3,
      points: 7,
      statement: `Le nombre $N$ d'œufs pondus par un insecte suit la loi de Poisson de paramètre $\\lambda > 0$. Chaque œuf donne un adulte avec la probabilité $p \\in \\,]0 ; 1[$, indépendamment des autres. On note $q = 1 - p$, $X$ le nombre d'œufs qui donnent un adulte et $Y = N - X$ le nombre d'œufs perdus.

1. Soit $n \\in \\mathbb{N}$. Quelle est la loi de $X$ sachant $(N = n)$ ?
2. Démontrer que $X$ suit la loi de Poisson de paramètre $\\lambda p$. Donner sans calcul la loi de $Y$.
3. a) Soit $i$ et $j$ deux entiers naturels. Calculer $P(X = i, Y = j)$.
   b) En déduire que $X$ et $Y$ sont indépendantes. Pourquoi ce résultat est-il surprenant ?
4. a) Calculer $\\text{Cov}(X, N)$. Les variables $X$ et $N$ sont-elles indépendantes ?
   b) On a observé $k$ adultes. Déterminer la loi de $N$ sachant $(X = k)$, puis le nombre moyen d'œufs qui avaient été pondus.
5. On prend $\\lambda = 20$ et $p = 0{,}15$.
   a) Quelle est la probabilité que l'insecte n'ait aucun descendant adulte ? On donne $e^{-3} \\approx 0{,}05$.
   b) On dispose d'une fonction poisson(lam) qui simule une loi de Poisson. Écrire une fonction Python simule_X(lam, p) qui simule $X$ en suivant l'énoncé, sans utiliser le résultat de la question 2.`,
      solution: `**1.** Sachant $(N = n)$, $X$ compte les succès parmi $n$ épreuves indépendantes de probabilité $p$ : c'est la loi $\\mathcal B(n, p)$ (pour $n = 0$, $X = 0$).

**2.** Soit $k \\in \\mathbb{N}$. Les événements $(N = n)$, pour $n \\in \\mathbb{N}$, forment un système complet. La formule des probabilités totales donne, comme $P_{(N=n)}(X = k) = 0$ si $n < k$ :
$$P(X = k) = \\sum_{n=k}^{+\\infty} e^{-\\lambda}\\frac{\\lambda^n}{n!}\\binom nk p^kq^{n-k} = e^{-\\lambda}\\frac{(\\lambda p)^k}{k!}\\sum_{n=k}^{+\\infty}\\frac{(\\lambda q)^{n-k}}{(n-k)!}.$$
On a utilisé $\\dfrac{1}{n!}\\dbinom nk = \\dfrac{1}{k!\\,(n-k)!}$ et $\\lambda^n = \\lambda^k\\lambda^{n-k}$. Avec $m = n - k$, la dernière somme est une série exponentielle, égale à $e^{\\lambda q}$. Or $-\\lambda + \\lambda q = -\\lambda p$, donc
$$P(X = k) = e^{-\\lambda p}\\frac{(\\lambda p)^k}{k!}.$$
$X \\sim \\mathcal P(\\lambda p)$. Un œuf est perdu avec la probabilité $q$ : en échangeant les rôles, $Y \\sim \\mathcal P(\\lambda q)$.

**3. a)** $(X = i, Y = j) = (X = i) \\cap (N = i + j)$. D'après la formule des probabilités composées :
$$P(X = i, Y = j) = e^{-\\lambda}\\frac{\\lambda^{i+j}}{(i+j)!}\\binom{i+j}{i}p^iq^j = e^{-\\lambda}\\frac{(\\lambda p)^i(\\lambda q)^j}{i!\\,j!}.$$

**b)** Comme $e^{-\\lambda} = e^{-\\lambda p}e^{-\\lambda q}$, ce produit est $P(X = i)P(Y = j)$, pour tous $i$ et $j$ : $X$ et $Y$ sont indépendantes.
C'est surprenant, car à $N$ fixé, plus il y a d'adultes, moins il y a d'œufs perdus. C'est le hasard sur $N$, de loi de Poisson, qui compense exactement ce lien.

**4. a)** $N = X + Y$, donc $E(XN) = E(X^2) + E(XY)$ et $E(X)E(N) = E(X)^2 + E(X)E(Y)$. Par différence :
$$\\text{Cov}(X, N) = V(X) + \\text{Cov}(X, Y) = \\lambda p + 0 = \\lambda p.$$
Cette covariance n'est pas nulle : $X$ et $N$ ne sont pas indépendantes.

**b)** Soit $n \\ge k$. $(X = k) \\cap (N = n) = (X = k) \\cap (Y = n - k)$. Par indépendance de $X$ et $Y$ :
$$P_{(X=k)}(N = n) = P(Y = n - k) = e^{-\\lambda q}\\frac{(\\lambda q)^{n-k}}{(n-k)!}.$$
Sachant $(X = k)$, $N - k$ suit la loi $\\mathcal P(\\lambda q)$. Le nombre moyen d'œufs pondus est donc $k + \\lambda q$.

**5. a)** $X \\sim \\mathcal P(3)$, donc $P(X = 0) = e^{-3} \\approx 0{,}05$.

**b)** On tire d'abord le nombre d'œufs, puis le sort de chacun :
\`\`\`python
from random import random

def simule_X(lam, p):
    n = poisson(lam)
    x = 0
    for k in range(n):
        if random() < p:
            x = x + 1
    return x
\`\`\`

**Erreur fréquente.** À la question 2, garder $n$ dans le résultat, ou sommer à partir de $n = 0$ avec des coefficients binomiaux qui n'ont pas de sens. La loi de $X$ ne dépend que de $k$, de $\\lambda$ et de $p$.`
    },
    {
      id: "veto-11-ds-05",
      title: "Combien de captures pour voir toutes les espèces ?",
      difficulty: 4,
      points: 8,
      statement: `Un étang abrite $n$ espèces de tritons ($n \\ge 2$), aussi abondantes les unes que les autres. On capture un triton, on note son espèce et on le relâche, puis on recommence. Les captures sont indépendantes. On note $T$ le nombre de captures nécessaires pour avoir observé les $n$ espèces.

1. Pour $k$ de $1$ à $n$, on note $T_k$ le nombre de captures nécessaires pour passer de $k - 1$ à $k$ espèces observées. Ainsi $T = T_1 + T_2 + \\dots + T_n$.
   a) Démontrer que $T_k$ suit la loi géométrique de paramètre $\\dfrac{n-k+1}{n}$.
   b) On note $H_n = \\displaystyle\\sum_{j=1}^{n}\\frac1j$. En déduire que $E(T) = nH_n$.
2. On admet que les variables $T_k$ sont indépendantes. Démontrer que
$$V(T) = n^2\\sum_{j=1}^{n}\\frac{1}{j^2} - nH_n.$$
3. On prend $n = 4$.
   a) Calculer $E(T)$ et vérifier que $V(T) = \\dfrac{130}{9}$.
   b) Calculer $P(T = 4)$.
   c) À l'aide de l'inégalité de Bienaymé-Tchebychev, majorer la probabilité que $T$ s'écarte de son espérance d'au moins $10$ captures.
4. a) Démontrer que, pour tout entier $j \\ge 1$, $\\dfrac{1}{j+1} \\le \\displaystyle\\int_j^{j+1}\\frac{dt}{t} \\le \\frac1j$.
   b) En déduire que $\\ln(n+1) \\le H_n \\le 1 + \\ln n$, puis un équivalent de $E(T)$ quand $n \\to +\\infty$.
5. Compléter la fonction suivante, qui simule $T$. Les espèces sont numérotées de $0$ à $n - 1$.
\`\`\`python
from random import random

def captures(n):
    vue = [False] * n
    nb_vues = 0
    t = 0
    while ...... :
        e = int(n * random())
        t = t + 1
        if ...... :
            vue[e] = True
            nb_vues = nb_vues + 1
    return t
\`\`\``,
      solution: `**1. a)** Quand $k - 1$ espèces ont été observées, il en reste $n - k + 1$. À chaque capture, on obtient une espèce nouvelle avec la probabilité $p_k = \\dfrac{n-k+1}{n}$, indépendamment des captures précédentes. $T_k$ est le rang du premier succès : $T_k \\sim \\mathcal G(p_k)$. Pour $k = 1$, $p_1 = 1$ et $T_1 = 1$.

**b)** Par linéarité de l'espérance, avec $j = n - k + 1$ :
$$E(T) = \\sum_{k=1}^{n}\\frac{1}{p_k} = \\sum_{k=1}^{n}\\frac{n}{n-k+1} = n\\sum_{j=1}^{n}\\frac1j = nH_n.$$

**2.** $V(T_k) = \\dfrac{1 - p_k}{p_k^2}$. Avec $p_k = \\dfrac jn$ : $V(T_k) = \\left(1 - \\dfrac jn\\right)\\dfrac{n^2}{j^2} = \\dfrac{n^2}{j^2} - \\dfrac nj$. Les $T_k$ sont indépendantes, donc les variances s'ajoutent :
$$V(T) = \\sum_{j=1}^{n}\\left(\\frac{n^2}{j^2} - \\frac nj\\right) = n^2\\sum_{j=1}^{n}\\frac{1}{j^2} - nH_n.$$

**3. a)** $H_4 = 1 + \\dfrac12 + \\dfrac13 + \\dfrac14 = \\dfrac{25}{12}$, donc $E(T) = \\dfrac{25}{3} \\approx 8{,}3$ captures.
$V(T) = 16\\left(1 + \\dfrac14 + \\dfrac19 + \\dfrac{1}{16}\\right) - \\dfrac{25}{3} = 16 + 4 + \\dfrac{16}{9} + 1 - \\dfrac{75}{9} = \\dfrac{189 + 16 - 75}{9} = \\dfrac{130}{9}$.

**b)** $(T = 4)$ signifie que les quatre premières captures donnent quatre espèces différentes. Parmi les $4^4$ listes équiprobables, $4!$ conviennent :
$$P(T = 4) = \\frac{24}{256} = \\frac{3}{32}.$$

**c)** $P\\left(\\left|T - \\dfrac{25}{3}\\right| \\ge 10\\right) \\le \\dfrac{V(T)}{10^2} = \\dfrac{130}{900} = \\dfrac{13}{90}$, soit moins de $15\\,\\%$.

**4. a)** Pour $t \\in [j ; j+1]$, $\\dfrac{1}{j+1} \\le \\dfrac1t \\le \\dfrac1j$. On intègre sur cet intervalle de longueur $1$ : l'encadrement en résulte, par croissance de l'intégrale.

**b)** On additionne l'inégalité de droite pour $j$ de $1$ à $n$. D'après la relation de Chasles, $\\ln(n+1) = \\displaystyle\\int_1^{n+1}\\frac{dt}{t} \\le H_n$.
On additionne l'inégalité de gauche pour $j$ de $1$ à $n - 1$ : $H_n - 1 = \\displaystyle\\sum_{j=1}^{n-1}\\frac{1}{j+1} \\le \\int_1^n\\frac{dt}{t} = \\ln n$. D'où $H_n \\le 1 + \\ln n$.
On divise par $\\ln n > 0$ : $\\dfrac{\\ln(n+1)}{\\ln n} \\le \\dfrac{H_n}{\\ln n} \\le 1 + \\dfrac{1}{\\ln n}$. De plus, $\\dfrac{\\ln(n+1)}{\\ln n} = 1 + \\dfrac{\\ln\\left(1 + \\frac1n\\right)}{\\ln n} \\to 1$. Par encadrement, $H_n \\sim \\ln n$, donc $E(T) \\sim n\\ln n$.

**5.** On continue tant que toutes les espèces n'ont pas été vues, et on ne compte une espèce que la première fois :
\`\`\`python
    while nb_vues < n:
        e = int(n * random())
        t = t + 1
        if not vue[e]:
            vue[e] = True
            nb_vues = nb_vues + 1
\`\`\`

**Erreur fréquente.** Additionner les variances sans citer l'indépendance. Pour l'espérance, en revanche, la linéarité suffit : aucune hypothèse d'indépendance n'est nécessaire.`
    }
  ],
  "veto-12": [
    {
      id: "veto-12-ds-01",
      title: "Une densité pour une proportion",
      difficulty: 1,
      points: 4,
      statement: `La proportion de prairie broutée dans une parcelle, au bout d'une semaine, est modélisée par une variable aléatoire $X$. Elle admet pour densité la fonction $f$ définie par $f(x) = c\\,x(1-x)$ si $x \\in [0 ; 1]$ et $f(x) = 0$ sinon, où $c$ est une constante.

<svg class="geo-svg-figure" viewBox="0 0 360 230" width="360" height="230" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la densité f sur l'intervalle de 0 à 1 : une parabole symétrique par rapport à la droite d'abscisse un demi, qui vaut 0 en 0 et en 1 et 1,5 en un demi. L'aire sous la courbe entre 0 et un quart est coloriée." xmlns="http://www.w3.org/2000/svg"><polygon points="40,200 40,200 43.4,192 46.7,184.2 50.1,176.6 53.5,169.2 56.9,161.9 60.2,154.9 63.6,148.1 67,141.6 70.3,135.2 73.7,129 77.1,123 80.4,117.2 83.8,111.6 87.2,106.2 90.6,101.1 93.9,96.1 97.3,91.3 100.7,86.8 104,82.4 107.4,78.2 107.4,200" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.25"/><line x1="36" y1="200" x2="347" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="356,200 347,204.5 347,195.5" fill="var(--text-muted, #64748b)"/><line x1="40" y1="204" x2="40" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="40,4 44.5,13 35.5,13" fill="var(--text-muted, #64748b)"/><line x1="107.4" y1="197" x2="107.4" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="107.4" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1/4</text><line x1="174.8" y1="197" x2="174.8" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="174.8" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1/2</text><line x1="309.6" y1="197" x2="309.6" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="309.6" y="218" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1</text><line x1="37" y1="91.8" x2="43" y2="91.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="96.3" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">1</text><line x1="37" y1="37.6" x2="43" y2="37.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="42.1" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">1,5</text><line x1="107.4" y1="78.2" x2="107.4" y2="200" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><polyline points="40,200 43.4,192 46.7,184.2 50.1,176.6 53.5,169.2 56.9,161.9 60.2,154.9 63.6,148.1 67,141.6 70.3,135.2 73.7,129 77.1,123 80.4,117.2 83.8,111.6 87.2,106.2 90.6,101.1 93.9,96.1 97.3,91.3 100.7,86.8 104,82.4 107.4,78.2 110.8,74.3 114.2,70.5 117.5,67 120.9,63.6 124.3,60.5 127.6,57.5 131,54.8 134.4,52.3 137.7,49.9 141.1,47.8 144.5,45.9 147.9,44.1 151.2,42.6 154.6,41.3 158,40.2 161.3,39.3 164.7,38.6 168.1,38.1 171.5,37.7 174.8,37.6 178.2,37.7 181.6,38.1 184.9,38.6 188.3,39.3 191.7,40.2 195,41.3 198.4,42.6 201.8,44.1 205.2,45.9 208.5,47.8 211.9,49.9 215.3,52.3 218.6,54.8 222,57.5 225.4,60.5 228.7,63.6 232.1,67 235.5,70.5 238.9,74.3 242.2,78.2 245.6,82.4 249,86.8 252.3,91.3 255.7,96.1 259.1,101.1 262.5,106.2 265.8,111.6 269.2,117.2 272.6,123 275.9,129 279.3,135.2 282.7,141.6 286,148.1 289.4,154.9 292.8,161.9 296.2,169.2 299.5,176.6 302.9,184.2 306.3,192 309.6,200" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><text x="255.7" y="70.1" font-family="system-ui, sans-serif" font-size="17" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-style="italic">f</text></svg>

1. Démontrer que $c = 6$.
2. Déterminer la fonction de répartition $F$ de $X$.
3. Calculer $P\\left(X \\le \\dfrac14\\right)$, représentée par l'aire coloriée. En déduire $P\\left(X \\le \\dfrac34\\right)$ à l'aide d'une symétrie.
4. On sait que plus de la moitié de la parcelle est broutée. Quelle est la probabilité que la proportion broutée ne dépasse pas $\\dfrac34$ ?
5. Calculer $E(X)$ et $V(X)$.`,
      solution: `**1.** $f$ est positive si et seulement si $c \\ge 0$, et elle est continue sur $\\mathbb{R}$. Il faut que son intégrale vaille $1$ :
$$\\int_0^1 c(x - x^2)\\,dx = c\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\frac c6 = 1, \\quad \\text{donc } c = 6.$$

**2.** Si $x < 0$, $F(x) = 0$ ; si $x > 1$, $F(x) = 1$. Si $0 \\le x \\le 1$ :
$$F(x) = \\int_0^x 6(t - t^2)\\,dt = 3x^2 - 2x^3.$$
Contrôle : $F(0) = 0$ et $F(1) = 1$.

**3.** $P\\left(X \\le \\dfrac14\\right) = F\\left(\\dfrac14\\right) = \\dfrac{3}{16} - \\dfrac{2}{64} = \\dfrac{5}{32}$.
Pour tout $x$, $f(1 - x) = f(x)$ : la courbe est symétrique par rapport à la droite d'équation $x = \\dfrac12$. Donc $P\\left(X \\ge \\dfrac34\\right) = P\\left(X \\le \\dfrac14\\right) = \\dfrac{5}{32}$ et $P\\left(X \\le \\dfrac34\\right) = \\dfrac{27}{32}$.

**4.** Par symétrie, $P\\left(X > \\dfrac12\\right) = \\dfrac12$. On cherche
$$P_{\\left(X > \\frac12\\right)}\\left(X \\le \\frac34\\right) = \\frac{P\\left(\\frac12 < X \\le \\frac34\\right)}{P\\left(X > \\frac12\\right)} = \\frac{\\frac{27}{32} - \\frac12}{\\frac12} = \\frac{11}{16}.$$

**5.** $X$ ne prend que des valeurs de $[0 ; 1]$ : l'espérance et la variance existent. La densité est symétrique par rapport à $\\dfrac12$, ce qui annonce $E(X) = \\dfrac12$. Le calcul le confirme :
$$E(X) = \\int_0^1 6(x^2 - x^3)\\,dx = 6\\left(\\frac13 - \\frac14\\right) = \\frac12.$$
D'après le théorème de transfert, $E(X^2) = \\displaystyle\\int_0^1 6(x^3 - x^4)\\,dx = 6\\left(\\frac14 - \\frac15\\right) = \\frac{3}{10}$. Donc
$$V(X) = \\frac{3}{10} - \\frac14 = \\frac{1}{20}.$$

**Erreur fréquente.** Donner $F(x) = 3x^2 - 2x^3$ sans préciser que cette expression n'est valable que sur $[0 ; 1]$.`
    },
    {
      id: "veto-12-ds-02",
      title: "Des truites calibrées",
      difficulty: 2,
      points: 5,
      statement: `Dans une pisciculture, la masse d'une truite (en grammes) est modélisée par une variable $X$ de loi $\\mathcal N(250, 400)$. Les masses des truites sont supposées indépendantes.

On note $\\Phi$ la fonction de répartition de la loi normale centrée réduite. On donne $\\Phi(0{,}5) \\approx 0{,}691$, $\\Phi(1) \\approx 0{,}841$ et $\\Phi(1{,}96) \\approx 0{,}975$.

1. Quel est l'écart-type de $X$ ? Calculer $P(X > 270)$ et $P(230 \\le X \\le 270)$.
2. Déterminer la masse $a$ telle que $97{,}5\\,\\%$ des truites pèsent plus de $a$ grammes.
3. Un filet contient $4$ truites prises au hasard. Quelle est la loi de la masse totale $S$ ? Calculer la probabilité que le filet pèse au moins $980$ g.
4. On pèse $n$ truites et on note $\\overline X_n$ la moyenne de leurs masses.
   a) Quelle est la loi de $\\overline X_n$ ?
   b) Déterminer le plus petit $n$ tel que $P(|\\overline X_n - 250| \\le 5) \\ge 0{,}95$.
   c) Quel nombre de truites obtient-on avec l'inégalité de Bienaymé-Tchebychev ? Comparer et expliquer.`,
      solution: `**1.** Le second paramètre est la variance : $\\sigma = \\sqrt{400} = 20$ g. On centre et on réduit : $Z = \\dfrac{X - 250}{20} \\sim \\mathcal N(0, 1)$.
$P(X > 270) = P(Z > 1) = 1 - \\Phi(1) \\approx 0{,}159$.
$P(230 \\le X \\le 270) = P(-1 \\le Z \\le 1) = 2\\Phi(1) - 1 \\approx 0{,}682$.

**2.** $P(X > a) = 0{,}975 \\iff P\\left(Z > \\dfrac{a - 250}{20}\\right) = 0{,}975$. Par symétrie, $P(Z > -1{,}96) = P(Z < 1{,}96) \\approx 0{,}975$. Donc $\\dfrac{a - 250}{20} \\approx -1{,}96$ et $a \\approx 250 - 39{,}2 = 210{,}8$ g.

**3.** $S$ est une somme de $4$ variables normales **indépendantes** : elle suit une loi normale, d'espérance $4 \\times 250 = 1\\,000$ et de variance $4 \\times 400 = 1\\,600$. Donc $S \\sim \\mathcal N(1\\,000, 1\\,600)$, d'écart-type $40$ g.
$$P(S \\ge 980) = P\\left(Z \\ge \\frac{980 - 1\\,000}{40}\\right) = P(Z \\ge -0{,}5) = \\Phi(0{,}5) \\approx 0{,}691.$$

**4. a)** $\\overline X_n = \\dfrac1n(X_1 + \\dots + X_n)$ suit une loi normale, d'espérance $250$ et de variance $\\dfrac{400}{n}$, donc d'écart-type $\\dfrac{20}{\\sqrt n}$.

**b)** Avec $Z = \\dfrac{\\overline X_n - 250}{20/\\sqrt n}$ :
$$P(|\\overline X_n - 250| \\le 5) = P\\left(|Z| \\le \\frac{\\sqrt n}{4}\\right) = 2\\Phi\\left(\\frac{\\sqrt n}{4}\\right) - 1.$$
Cette probabilité est supérieure ou égale à $0{,}95$ si et seulement si $\\Phi\\left(\\dfrac{\\sqrt n}{4}\\right) \\ge 0{,}975$. Comme $\\Phi$ est strictement croissante, cela équivaut à $\\dfrac{\\sqrt n}{4} \\ge 1{,}96$, soit $\\sqrt n \\ge 7{,}84$ et $n \\ge 61{,}5$ environ. Le plus petit entier est $n = 62$.

**c)** L'inégalité donne $P(|\\overline X_n - 250| \\ge 5) \\le \\dfrac{400/n}{25} = \\dfrac{16}{n}$. Il suffit que $\\dfrac{16}{n} \\le 0{,}05$, soit $n \\ge 320$.
C'est beaucoup plus que $62$. L'inégalité de Bienaymé-Tchebychev est valable pour toutes les lois : elle ne tient pas compte de la forme de la loi normale, et sa majoration est large.

**Erreur fréquente.** Diviser par $400$ au lieu de $20$, ou additionner les écarts-types : l'écart-type de $S$ est $40$, et non $80$.`
    },
    {
      id: "veto-12-ds-03",
      title: "Jusqu'où l'animal s'éloigne-t-il ?",
      difficulty: 3,
      points: 6,
      statement: `La distance $X$ (en kilomètres) entre un animal suivi par balise et son terrier, relevée à un instant au hasard, admet pour densité
$$f(x) = \\begin{cases} xe^{-x^2/2} & \\text{si } x \\ge 0 \\\\ 0 & \\text{si } x < 0 \\end{cases}$$

1. Vérifier que $f$ est une densité de probabilité et déterminer la fonction de répartition $F$ de $X$.
2. Déterminer la médiane de $X$, c'est-à-dire le réel $m$ tel que $P(X \\le m) = \\dfrac12$.
3. On rappelle que $\\displaystyle\\int_{-\\infty}^{+\\infty} e^{-x^2/2}\\,dx = \\sqrt{2\\pi}$. À l'aide d'une intégration par parties, démontrer que $X$ a une espérance et que $E(X) = \\sqrt{\\dfrac{\\pi}{2}}$.
4. On pose $Y = X^2$. Démontrer que $Y$ suit une loi exponentielle, dont on donnera le paramètre. En déduire $V(X)$.
5. Soit $U$ une variable de loi uniforme sur $[0 ; 1[$. Démontrer que $\\sqrt{-2\\ln(1 - U)}$ a la même loi que $X$. En déduire une fonction Python qui simule $X$.
6. On suit $n$ animaux indépendants, dont les distances $X_1, \\dots, X_n$ ont toutes la loi de $X$. On note $D_n$ la plus petite de ces distances. Démontrer que $\\sqrt n\\,D_n$ a la même loi que $X$. En déduire $E(D_n)$.`,
      solution: `**1.** $f$ est positive et continue sur $\\mathbb{R}$. Pour $x \\ge 0$, on reconnaît la forme $-u'e^u$ avec $u(t) = -\\dfrac{t^2}{2}$ :
$$\\int_0^x te^{-t^2/2}\\,dt = \\left[-e^{-t^2/2}\\right]_0^x = 1 - e^{-x^2/2} \\to 1.$$
L'intégrale de $f$ converge et vaut $1$ : $f$ est une densité. De plus $F(x) = 1 - e^{-x^2/2}$ si $x \\ge 0$, et $F(x) = 0$ si $x < 0$.

**2.** $F(m) = \\dfrac12 \\iff e^{-m^2/2} = \\dfrac12 \\iff m^2 = 2\\ln 2$. Comme $m \\ge 0$, $m = \\sqrt{2\\ln 2}$, soit environ $1{,}18$ km.

**3.** On étudie $\\displaystyle\\int_0^A x \\times xe^{-x^2/2}\\,dx$ pour $A > 0$. On intègre par parties avec $v(x) = x$ et $u(x) = -e^{-x^2/2}$, de classe $C^1$ :
$$\\int_0^A x^2e^{-x^2/2}\\,dx = -Ae^{-A^2/2} + \\int_0^A e^{-x^2/2}\\,dx.$$
Par croissances comparées, $Ae^{-A^2/2} \\to 0$. La fonction $x \\mapsto e^{-x^2/2}$ est paire, donc $\\displaystyle\\int_0^{+\\infty} e^{-x^2/2}\\,dx = \\dfrac{\\sqrt{2\\pi}}{2}$. L'intégrale converge ; comme $xf(x) \\ge 0$, elle converge absolument, et
$$E(X) = \\frac{\\sqrt{2\\pi}}{2} = \\sqrt{\\frac{\\pi}{2}}.$$

**4.** $Y$ est positive : $F_Y(y) = 0$ si $y < 0$. Si $y \\ge 0$, comme $X \\ge 0$ :
$$F_Y(y) = P(X^2 \\le y) = P(X \\le \\sqrt y) = 1 - e^{-y/2}.$$
C'est la fonction de répartition de la loi exponentielle de paramètre $\\dfrac12$. Donc $E(X^2) = E(Y) = 2$ et
$$V(X) = E(X^2) - E(X)^2 = 2 - \\frac{\\pi}{2}.$$

**5.** On pose $W = \\sqrt{-2\\ln(1-U)}$. Comme $1 - U \\in \\,]0 ; 1]$, $W$ est bien définie et positive. Pour $x \\ge 0$ :
$$W \\le x \\iff -2\\ln(1-U) \\le x^2 \\iff 1 - U \\ge e^{-x^2/2} \\iff U \\le 1 - e^{-x^2/2}.$$
Donc $P(W \\le x) = 1 - e^{-x^2/2} = F(x)$, et $P(W \\le x) = 0$ si $x < 0$ : $W$ a la même loi que $X$.
\`\`\`python
from random import random
from math import log, sqrt

def distance():
    return sqrt(-2 * log(1 - random()))
\`\`\`

**6.** Pour $x \\ge 0$, par indépendance :
$$P(D_n > x) = P(X_1 > x)\\cdots P(X_n > x) = \\left(e^{-x^2/2}\\right)^n = e^{-nx^2/2}.$$
Donc $P(\\sqrt n\\,D_n > x) = P\\left(D_n > \\dfrac{x}{\\sqrt n}\\right) = e^{-x^2/2} = P(X > x)$. Pour $x < 0$, les deux probabilités valent $1$. Les fonctions de répartition sont égales : $\\sqrt n\\,D_n$ a la même loi que $X$.
Par linéarité, $\\sqrt n\\,E(D_n) = E(X)$, donc $E(D_n) = \\sqrt{\\dfrac{\\pi}{2n}}$.

**Erreur fréquente.** Chercher la loi de $Y = X^2$ en remplaçant $x$ par $\\sqrt y$ dans la **densité**. Il faut passer par la fonction de répartition, puis dériver.`
    },
    {
      id: "veto-12-ds-04",
      title: "Un nouveau traitement est-il plus efficace ?",
      difficulty: 3,
      points: 7,
      statement: `Un traitement de référence guérit $60\\,\\%$ des animaux malades. On essaie un nouveau traitement sur $n$ animaux, supposés indépendants. On note $p$ sa probabilité de guérison et $F_n$ la proportion d'animaux guéris. On veut tester $H_0 : p = 0{,}6$ contre $H_1 : p \\neq 0{,}6$ au seuil de $5\\,\\%$.

1. Sous $H_0$, donner la loi de $nF_n$, puis l'espérance et la variance de $F_n$.
2. a) Démontrer que $\\sqrt{p(1-p)} \\le \\dfrac12$ pour tout $p \\in [0 ; 1]$.
   b) À l'aide du théorème de Moivre-Laplace, justifier la règle suivante, pour $n$ grand : on rejette $H_0$ si $|F_n - 0{,}6| > \\dfrac{0{,}98}{\\sqrt n}$. On rappelle que $P(|Z| > 1{,}96) \\approx 0{,}05$ si $Z \\sim \\mathcal N(0, 1)$.
3. Un premier essai porte sur $100$ animaux, et $69$ guérissent. Un second porte sur $400$ animaux, et $276$ guérissent. Quelle est la conclusion de chaque test ? Commenter.
4. Combien d'animaux faut-il au minimum pour qu'un écart observé de $0{,}05$ avec la valeur $0{,}6$ conduise à rejeter $H_0$ ?
5. On veut contrôler le seuil par simulation. Compléter le programme. De quel nombre le résultat est-il proche pour n = 400 et N = 10 000 ?
\`\`\`python
from random import random
from math import sqrt

def frequence_rejet(n, N):
    rejets = 0
    for k in range(N):
        gueris = 0
        for i in range(n):
            if random() < ...... :
                gueris = gueris + 1
        if abs(......) > 0.98 / sqrt(n):
            rejets = rejets + 1
    return ......
\`\`\`
6. On suppose que la vraie probabilité de guérison est $p = 0{,}7$. À l'aide d'une approximation normale, estimer la probabilité que le test rejette $H_0$ quand $n = 100$, puis quand $n = 400$. On négligera les cas où $F_n$ est inférieure à $0{,}6$. On donne $\\sqrt{0{,}21} \\approx 0{,}458$, $\\Phi(0{,}04) \\approx 0{,}516$ et $\\Phi(2{,}23) \\approx 0{,}987$. Quelle leçon en tirer ?`,
      solution: `**1.** $nF_n$ compte les guérisons parmi $n$ épreuves indépendantes de probabilité $0{,}6$ : $nF_n \\sim \\mathcal B(n ; 0{,}6)$. Donc $E(F_n) = 0{,}6$ et $V(F_n) = \\dfrac{0{,}6 \\times 0{,}4}{n} = \\dfrac{0{,}24}{n}$.

**2. a)** $\\dfrac14 - p(1-p) = p^2 - p + \\dfrac14 = \\left(p - \\dfrac12\\right)^2 \\ge 0$. Donc $p(1-p) \\le \\dfrac14$ et $\\sqrt{p(1-p)} \\le \\dfrac12$.

**b)** D'après le théorème de Moivre-Laplace, sous $H_0$ et pour $n$ grand, $Z_n = \\dfrac{F_n - 0{,}6}{\\sqrt{0{,}24}/\\sqrt n}$ suit à peu près la loi $\\mathcal N(0, 1)$. Donc $P(|Z_n| > 1{,}96) \\approx 0{,}05$, c'est-à-dire
$$P\\left(|F_n - 0{,}6| > \\frac{1{,}96\\sqrt{0{,}24}}{\\sqrt n}\\right) \\approx 0{,}05.$$
On majore l'écart-type par $\\dfrac12$ : le nombre $\\dfrac{1{,}96 \\times 0{,}5}{\\sqrt n} = \\dfrac{0{,}98}{\\sqrt n}$ est un peu plus grand. La probabilité de le dépasser sous $H_0$ est donc un peu plus petite que $5\\,\\%$ : la règle est prudente.

**3.** Dans les deux essais, la fréquence observée est $0{,}69$ et l'écart est $0{,}09$.
Pour $n = 100$, le seuil de rejet est $0{,}098$. Comme $0{,}09 \\le 0{,}098$, on ne rejette pas $H_0$ : les données sont compatibles avec une efficacité de $60\\,\\%$.
Pour $n = 400$, il est de $\\dfrac{0{,}98}{20} = 0{,}049$. Comme $0{,}09 > 0{,}049$, on rejette $H_0$ au seuil de $5\\,\\%$ : l'efficacité du nouveau traitement est différente de $60\\,\\%$, et l'observation suggère qu'elle est meilleure.
Le même écart peut être dû au hasard sur un petit échantillon, et ne plus l'être de façon plausible sur un grand.

**4.** Il faut $\\dfrac{0{,}98}{\\sqrt n} < 0{,}05$, soit $\\sqrt n > 19{,}6$ et $n > 384{,}16$. Il faut au moins $385$ animaux.

**5.** On simule des essais où $H_0$ est vraie, donc avec la probabilité $0{,}6$ :
\`\`\`python
            if random() < 0.6:
                gueris = gueris + 1
        if abs(gueris / n - 0.6) > 0.98 / sqrt(n):
            rejets = rejets + 1
    return rejets / N
\`\`\`
Le résultat estime la probabilité de rejeter $H_0$ à tort. Il est proche de $0{,}05$, un peu au-dessous à cause de la majoration de l'écart-type.

**6.** Avec $p = 0{,}7$, $F_n$ suit à peu près la loi $\\mathcal N\\left(0{,}7 ; \\dfrac{0{,}21}{n}\\right)$. On rejette $H_0$ si $F_n > 0{,}6 + \\dfrac{0{,}98}{\\sqrt n}$.
Pour $n = 100$, l'écart-type est $0{,}0458$ et on rejette si $F_n > 0{,}698$ :
$$P(F_n > 0{,}698) \\approx P\\left(Z > \\frac{-0{,}002}{0{,}0458}\\right) \\approx \\Phi(0{,}04) \\approx 0{,}52.$$
Pour $n = 400$, l'écart-type est $0{,}0229$ et on rejette si $F_n > 0{,}649$ :
$$P(F_n > 0{,}649) \\approx P\\left(Z > \\frac{-0{,}051}{0{,}0229}\\right) \\approx \\Phi(2{,}23) \\approx 0{,}987.$$
Avec $100$ animaux, on a une chance sur deux de passer à côté d'un progrès réel de $10$ points. Avec $400$ animaux, on le détecte presque toujours. Ne pas rejeter $H_0$ ne prouve donc pas que le traitement est inutile : l'échantillon est peut-être trop petit.

**Erreur fréquente.** Conclure du premier essai que « le nouveau traitement a une efficacité de $60\\,\\%$ ». Le test ne prouve jamais $H_0$.`
    },
    {
      id: "veto-12-ds-05",
      title: "Retrouver une durée maximale inconnue",
      difficulty: 4,
      points: 8,
      statement: `La durée d'incubation d'une maladie (en jours) est modélisée par une variable aléatoire $X$ de loi uniforme sur $[0 ; \\theta]$, où $\\theta > 0$ est inconnu. On observe $n$ animaux indépendants, de durées d'incubation $X_1, \\dots, X_n$. On cherche à approcher $\\theta$ de deux façons.

**Partie A. Avec la moyenne.** On pose $A_n = 2\\overline X_n$, où $\\overline X_n$ est la moyenne empirique.

1. Démontrer que $E(A_n) = \\theta$ et que $V(A_n) = \\dfrac{\\theta^2}{3n}$.

**Partie B. Avec le maximum.** On note $M_n$ la plus grande des durées observées.

2. Déterminer la fonction de répartition de $M_n$, puis une densité de $M_n$.
3. Démontrer que $E(M_n) = \\dfrac{n}{n+1}\\theta$ et que $V(M_n) = \\dfrac{n\\theta^2}{(n+1)^2(n+2)}$.
4. On pose $B_n = \\dfrac{n+1}{n}M_n$. Calculer $E(B_n)$ et $V(B_n)$. Expliquer l'intérêt du facteur $\\dfrac{n+1}{n}$.
5. a) Comparer $V(A_n)$ et $V(B_n)$. Quelle méthode préférer ? Application numérique pour $n = 10$.
   b) Démontrer que, pour tout $\\varepsilon > 0$, $P(|B_n - \\theta| \\ge \\varepsilon) \\to 0$ quand $n \\to +\\infty$.

**Partie C. Loi de l'écart.** On pose $Z_n = \\dfrac{n(\\theta - M_n)}{\\theta}$.

6. a) Démontrer que, pour $0 \\le t \\le n$, $P(Z_n > t) = \\left(1 - \\dfrac tn\\right)^n$.
   b) En déduire que $(Z_n)$ converge en loi vers une variable de loi usuelle à préciser.
7. Écrire une fonction Python estimations(theta, n) qui simule $n$ durées d'incubation et renvoie les valeurs observées de $A_n$ et de $B_n$.`,
      solution: `**1.** Pour la loi uniforme sur $[0 ; \\theta]$, $E(X) = \\dfrac\\theta2$ et $V(X) = \\dfrac{\\theta^2}{12}$. Donc $E(\\overline X_n) = \\dfrac\\theta2$ et, par indépendance, $V(\\overline X_n) = \\dfrac{\\theta^2}{12n}$. Ainsi
$$E(A_n) = 2 \\times \\frac\\theta2 = \\theta \\qquad V(A_n) = 4 \\times \\frac{\\theta^2}{12n} = \\frac{\\theta^2}{3n}.$$

**2.** Pour $0 \\le x \\le \\theta$, $P(X_i \\le x) = \\dfrac x\\theta$. Le maximum est inférieur ou égal à $x$ si et seulement si toutes les durées le sont. Par indépendance :
$$P(M_n \\le x) = \\left(\\frac x\\theta\\right)^n.$$
De plus, $P(M_n \\le x) = 0$ si $x < 0$ et $1$ si $x > \\theta$. Cette fonction est continue sur $\\mathbb{R}$, et de classe $C^1$ sauf peut-être en $0$ et en $\\theta$ : $M_n$ admet une densité, obtenue en dérivant,
$$g_n(x) = \\frac{nx^{n-1}}{\\theta^n} \\text{ si } x \\in [0 ; \\theta], \\quad g_n(x) = 0 \\text{ sinon.}$$

**3.** Les intégrales portent sur un segment, donc tout converge :
$$E(M_n) = \\int_0^\\theta \\frac{nx^n}{\\theta^n}\\,dx = \\frac{n}{\\theta^n} \\times \\frac{\\theta^{n+1}}{n+1} = \\frac{n}{n+1}\\theta \\qquad E(M_n^2) = \\int_0^\\theta \\frac{nx^{n+1}}{\\theta^n}\\,dx = \\frac{n}{n+2}\\theta^2$$
$$V(M_n) = n\\theta^2\\left(\\frac{1}{n+2} - \\frac{n}{(n+1)^2}\\right) = n\\theta^2 \\times \\frac{(n+1)^2 - n(n+2)}{(n+1)^2(n+2)} = \\frac{n\\theta^2}{(n+1)^2(n+2)}.$$

**4.** $E(B_n) = \\dfrac{n+1}{n} \\times \\dfrac{n}{n+1}\\theta = \\theta$ et
$$V(B_n) = \\frac{(n+1)^2}{n^2} \\times \\frac{n\\theta^2}{(n+1)^2(n+2)} = \\frac{\\theta^2}{n(n+2)}.$$
Le maximum observé est toujours inférieur ou égal à $\\theta$ : en moyenne, il le sous-estime. Le facteur corrige exactement ce défaut.

**5. a)** $\\dfrac{V(B_n)}{V(A_n)} = \\dfrac{3n}{n(n+2)} = \\dfrac{3}{n+2} \\le 1$. Les deux variables ont la même espérance $\\theta$, mais $B_n$ est moins dispersée dès que $n \\ge 2$ : la seconde méthode est préférable.
Pour $n = 10$, $V(A_{10}) = \\dfrac{\\theta^2}{30}$ et $V(B_{10}) = \\dfrac{\\theta^2}{120}$ : la variance est quatre fois plus petite, donc l'écart-type deux fois plus petit.

**b)** $B_n$ a pour espérance $\\theta$. L'inégalité de Bienaymé-Tchebychev donne, pour $\\varepsilon > 0$ :
$$0 \\le P(|B_n - \\theta| \\ge \\varepsilon) \\le \\frac{V(B_n)}{\\varepsilon^2} = \\frac{\\theta^2}{n(n+2)\\varepsilon^2} \\to 0.$$
On conclut par encadrement.

**6. a)** Soit $t \\in [0 ; n]$. $Z_n > t \\iff \\theta - M_n > \\dfrac{t\\theta}{n} \\iff M_n < \\theta\\left(1 - \\dfrac tn\\right)$. Ce nombre est dans $[0 ; \\theta]$, et $M_n$ est une variable à densité, donc l'inégalité stricte ne change rien :
$$P(Z_n > t) = \\left(1 - \\frac tn\\right)^n.$$

**b)** On a $Z_n \\ge 0$, donc $P(Z_n \\le t) = 0$ pour $t < 0$. Soit $t \\ge 0$ fixé. Pour $n > t$ :
$$\\left(1 - \\frac tn\\right)^n = \\exp\\left(n\\ln\\left(1 - \\frac tn\\right)\\right), \\quad n\\ln\\left(1 - \\frac tn\\right) \\to -t,$$
car $\\ln(1+h) \\sim h$ en $0$. L'exponentielle est continue, donc $P(Z_n \\le t) \\to 1 - e^{-t}$. C'est la fonction de répartition de la loi exponentielle de paramètre $1$ : $(Z_n)$ converge en loi vers une variable de loi $\\mathcal E(1)$.

**7.**
\`\`\`python
from random import random

def estimations(theta, n):
    s = 0
    m = 0
    for k in range(n):
        x = theta * random()
        s = s + x
        if x > m:
            m = x
    return 2 * s / n, (n + 1) / n * m
\`\`\`

**Erreur fréquente.** Écrire que la densité de $M_n$ est le produit des densités. Ce sont les fonctions de répartition que l'on multiplie, et on dérive ensuite.`
    }
  ],
  "veto-13": [
    {
      id: "veto-13-ds-01",
      title: "Résumer le nombre de petits par portée",
      difficulty: 1,
      points: 4,
      statement: `Un vétérinaire a noté le nombre de petits de $20$ portées de chattes.

| Nombre de petits $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ | $8$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| Effectif $n_i$ | $2$ | $5$ | $6$ | $4$ | $2$ | $1$ |

1. Quel est le type du caractère étudié ? Quel est le mode de la série ?
2. Calculer la moyenne et la variance de la série.
3. Déterminer la médiane, puis les quartiles $Q_1$ et $Q_3$. On prendra pour $Q_1$ la plus petite valeur telle qu'au moins $25\\,\\%$ des valeurs lui soient inférieures ou égales, et de même pour $Q_3$ avec $75\\,\\%$.
4. Une vérification montre que la portée de $8$ petits était en réalité une portée de $4$. Que deviennent la moyenne, la variance et la médiane ? Commenter.
5. Compléter la fonction suivante, qui renvoie la moyenne d'une série donnée par la liste V des valeurs et la liste E des effectifs.
\`\`\`python
def moyenne(V, E):
    s = 0
    n = 0
    for i in range(len(V)):
        s = s + ......
        n = n + ......
    return ......
\`\`\``,
      solution: `**1.** Le nombre de petits est un caractère quantitatif discret. Le mode est $3$, valeur de plus grand effectif ($6$).

**2.** La somme des valeurs est $2 + 10 + 18 + 16 + 10 + 8 = 64$, donc $\\overline x = \\dfrac{64}{20} = 3{,}2$ petits par portée.
La somme des carrés est $2 \\times 1 + 5 \\times 4 + 6 \\times 9 + 4 \\times 16 + 2 \\times 25 + 1 \\times 64 = 254$. La formule de König-Huygens donne
$$s_x^2 = \\frac{254}{20} - 3{,}2^2 = 12{,}7 - 10{,}24 = 2{,}46.$$

**3.** Les effectifs cumulés croissants sont $2$, $7$, $13$, $17$, $19$ et $20$.
Il y a $20$ valeurs : la médiane est la moyenne de la $10^{\\text e}$ et de la $11^{\\text e}$. Ces deux valeurs sont $3$, donc la médiane est $3$.
$25\\,\\%$ de $20$ font $5$ : $Q_1$ est la $5^{\\text e}$ valeur, $2$. $75\\,\\%$ de $20$ font $15$ : $Q_3$ est la $15^{\\text e}$ valeur, $4$.

**4.** La somme devient $64 - 8 + 4 = 60$ : la moyenne est $3$. La somme des carrés devient $254 - 64 + 16 = 206$ : la variance est $\\dfrac{206}{20} - 9 = 1{,}3$.
Les effectifs cumulés sont maintenant $2$, $7$, $13$, $18$ et $20$ : la $10^{\\text e}$ et la $11^{\\text e}$ valeur sont toujours $3$, et la médiane ne change pas.
Une seule valeur extrême a presque doublé la variance et a tiré la moyenne vers le haut. La médiane y est insensible.

**5.**
\`\`\`python
        s = s + E[i] * V[i]
        n = n + E[i]
    return s / n
\`\`\`

**Erreur fréquente.** Calculer la moyenne des six valeurs $1, 2, 3, 4, 5, 8$ sans tenir compte des effectifs.`
    },
    {
      id: "veto-13-ds-02",
      title: "Masse des agneaux : histogramme et quartiles",
      difficulty: 2,
      points: 5,
      statement: `On a pesé $80$ agneaux à la naissance. Les masses, en kilogrammes, sont regroupées en classes.

| Classe | $[2 ; 3[$ | $[3 ; 4[$ | $[4 ; 5[$ | $[5 ; 7[$ |
|:---|:---:|:---:|:---:|:---:|
| Effectif | $8$ | $24$ | $32$ | $16$ |

1. On veut tracer l'histogramme. Si l'on choisit une hauteur de $4$ cm pour la classe $[4 ; 5[$, quelles sont les hauteurs des autres rectangles ? Attention à la dernière classe.
2. Calculer les fréquences, puis les fréquences cumulées croissantes. Expliquer la construction du polygone suivant.

<svg class="geo-svg-figure" viewBox="0 0 400 260" width="400" height="260" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Polygone des fréquences cumulées croissantes. Il joint les points d'abscisses 2, 3, 4, 5 et 7 kilogrammes et d'ordonnées 0, 0,1, 0,4, 0,8 et 1. Trois droites horizontales en pointillés sont tracées aux hauteurs 0,25, 0,5 et 0,75." xmlns="http://www.w3.org/2000/svg"><line x1="44" y1="230" x2="387" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="396,230 387,234.5 387,225.5" fill="var(--text-muted, #64748b)"/><line x1="48" y1="234" x2="48" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="48,4 52.5,13 43.5,13" fill="var(--text-muted, #64748b)"/><line x1="81.4" y1="227" x2="81.4" y2="233" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="81.4" y="248" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><line x1="137.1" y1="227" x2="137.1" y2="233" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="137.1" y="248" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">3</text><line x1="192.7" y1="227" x2="192.7" y2="233" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="192.7" y="248" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">4</text><line x1="248.4" y1="227" x2="248.4" y2="233" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="248.4" y="248" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">5</text><line x1="304.1" y1="227" x2="304.1" y2="233" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="304.1" y="248" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">6</text><line x1="359.7" y1="227" x2="359.7" y2="233" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="359.7" y="248" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">7</text><line x1="45" y1="182.2" x2="51" y2="182.2" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="41" y="186.7" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">0,25</text><line x1="45" y1="134.5" x2="51" y2="134.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="41" y="139" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">0,5</text><line x1="45" y1="86.7" x2="51" y2="86.7" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="41" y="91.2" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">0,75</text><line x1="45" y1="38.9" x2="51" y2="38.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="41" y="43.4" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">1</text><line x1="48" y1="182.2" x2="365.3" y2="182.2" stroke="var(--text-muted, #64748b)" stroke-width="1.1" stroke-dasharray="4 4"/><line x1="48" y1="134.5" x2="365.3" y2="134.5" stroke="var(--text-muted, #64748b)" stroke-width="1.1" stroke-dasharray="4 4"/><line x1="48" y1="86.7" x2="365.3" y2="86.7" stroke="var(--text-muted, #64748b)" stroke-width="1.1" stroke-dasharray="4 4"/><polyline points="81.4,230 137.1,210.9 192.7,153.6 248.4,77.1 359.7,38.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="81.4" cy="230" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="137.1" cy="210.9" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="192.7" cy="153.6" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="248.4" cy="77.1" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="359.7" cy="38.9" r="4" fill="var(--fig-rouge, #dc2626)"/></svg>

3. Déterminer par interpolation la médiane et les quartiles $Q_1$ et $Q_3$.
4. Quelle proportion des agneaux pèse moins de $3{,}5$ kg ? On suppose que la répartition est régulière à l'intérieur des classes.
5. a) Estimer la masse moyenne, en remplaçant chaque classe par son centre.
   b) La balance indiquait $0{,}1$ kg de trop pour chaque agneau. Que deviennent la moyenne, la médiane et l'écart interquartile ?`,
      solution: `**1.** Dans un histogramme, c'est l'**aire** qui est proportionnelle à l'effectif. La hauteur est donc proportionnelle à l'effectif divisé par la largeur : $8$, $24$, $32$ et $\\dfrac{16}{2} = 8$.
On prend $4$ cm pour $32$, soit $1$ cm pour $8$. Les hauteurs sont $1$ cm, $3$ cm, $4$ cm et $1$ cm.

**2.** On divise les effectifs par $80$. Les fréquences sont $0{,}1$ ; $0{,}3$ ; $0{,}4$ ; $0{,}2$. Les fréquences cumulées sont $0{,}1$ ; $0{,}4$ ; $0{,}8$ ; $1$.
On part du point $(2 ; 0)$, puis on place chaque fréquence cumulée à la borne **supérieure** de sa classe : $(3 ; 0{,}1)$, $(4 ; 0{,}4)$, $(5 ; 0{,}8)$, $(7 ; 1)$. On relie ces points par des segments.

**3.** Sur chaque segment, les accroissements sont proportionnels.
$Q_1$ : la fréquence $0{,}25$ est atteinte dans $[3 ; 4[$, où elle passe de $0{,}1$ à $0{,}4$ :
$$Q_1 = 3 + \\frac{0{,}25 - 0{,}1}{0{,}4 - 0{,}1} \\times 1 = 3 + 0{,}5 = 3{,}5 \\text{ kg}.$$
Médiane : la fréquence $0{,}5$ est atteinte dans $[4 ; 5[$, où elle passe de $0{,}4$ à $0{,}8$ :
$$\\text{Me} = 4 + \\frac{0{,}5 - 0{,}4}{0{,}8 - 0{,}4} \\times 1 = 4{,}25 \\text{ kg}.$$
De même, $Q_3 = 4 + \\dfrac{0{,}75 - 0{,}4}{0{,}4} = 4{,}875$ kg.

**4.** On a trouvé $Q_1 = 3{,}5$ kg : la fréquence cumulée en $3{,}5$ est $0{,}25$. Un quart des agneaux pèse moins de $3{,}5$ kg, soit $20$ agneaux.

**5. a)** Les centres sont $2{,}5$ ; $3{,}5$ ; $4{,}5$ et $6$ :
$$\\overline x \\approx 0{,}1 \\times 2{,}5 + 0{,}3 \\times 3{,}5 + 0{,}4 \\times 4{,}5 + 0{,}2 \\times 6 = 0{,}25 + 1{,}05 + 1{,}8 + 1{,}2 = 4{,}3 \\text{ kg}.$$

**b)** On retranche $0{,}1$ à toutes les valeurs. La moyenne devient $4{,}2$ kg et la médiane $4{,}15$ kg. $Q_1$ et $Q_3$ diminuent tous deux de $0{,}1$, donc l'écart interquartile reste $4{,}875 - 3{,}5 = 1{,}375$ kg : un décalage ne change pas la dispersion.

**Erreur fréquente.** Donner à la dernière classe la hauteur $2$ cm. Elle est deux fois plus large : sa hauteur doit être divisée par deux.`
    },
    {
      id: "veto-13-ds-03",
      title: "Métabolisme et masse : une loi d'allométrie",
      difficulty: 3,
      points: 6,
      statement: `On a mesuré la masse $m$ (en kg) et le métabolisme de base $B$ (en kcal par jour) d'un animal de chacune de cinq espèces de mammifères. On pose $t = \\log m$ et $z = \\log B$, où $\\log$ est le logarithme décimal.

| $m$ (kg) | $0{,}1$ | $1$ | $10$ | $100$ | $1\\,000$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| $t = \\log m$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| $z = \\log B$ | $1{,}1$ | $1{,}8$ | $2{,}6$ | $3{,}4$ | $4{,}1$ |

1. On cherche un modèle de la forme $B = km^{\\alpha}$, avec $k > 0$. Démontrer qu'il équivaut à une relation affine entre $z$ et $t$.
2. Calculer $\\overline t$, $\\overline z$, la variance $s_t^2$ et la covariance $s_{tz}$.
3. Déterminer l'équation de la droite des moindres carrés de $z$ en $t$.
4. a) On donne $s_z^2 = 1{,}156$. Vérifier que $r^2 = \\dfrac{2{,}3104}{2{,}312}$, où $r$ est le coefficient de corrélation. Commenter.
   b) En déduire le modèle $B = km^{\\alpha}$. On donne $10^{1{,}84} \\approx 69$.
5. D'après ce modèle, par combien le métabolisme est-il multiplié quand la masse est multipliée par $100$ ? On donne $10^{0{,}52} \\approx 3{,}3$. Un élève attendait un facteur $100$. Que dire du métabolisme **par kilogramme** des grands animaux ?
6. Compléter la fonction suivante, qui reçoit la liste M des masses et la liste B des métabolismes et renvoie l'exposant $\\alpha$. On dispose de deux fonctions moyenne(L) et covariance(X, Y).
\`\`\`python
from math import log10

def exposant(M, B):
    T = [log10(m) for m in M]
    Z = ......
    return ......
\`\`\``,
      solution: `**1.** $m$, $B$ et $k$ sont strictement positifs. Le logarithme décimal est une bijection, donc
$$B = km^{\\alpha} \\iff \\log B = \\log k + \\alpha\\log m \\iff z = \\alpha t + \\log k.$$
C'est une relation affine, de pente $\\alpha$ et d'ordonnée à l'origine $\\log k$.

**2.** $\\overline t = \\dfrac{-1 + 0 + 1 + 2 + 3}{5} = 1$ et $\\overline z = \\dfrac{1{,}1 + 1{,}8 + 2{,}6 + 3{,}4 + 4{,}1}{5} = \\dfrac{13}{5} = 2{,}6$.
Les écarts sont $-2, -1, 0, 1, 2$ pour $t$ et $-1{,}5$ ; $-0{,}8$ ; $0$ ; $0{,}8$ ; $1{,}5$ pour $z$. Donc
$$s_t^2 = \\frac{4 + 1 + 0 + 1 + 4}{5} = 2 \\qquad s_{tz} = \\frac{3 + 0{,}8 + 0 + 0{,}8 + 3}{5} = \\frac{7{,}6}{5} = 1{,}52.$$

**3.** La pente est $\\alpha = \\dfrac{1{,}52}{2} = 0{,}76$ et l'ordonnée à l'origine est $2{,}6 - 0{,}76 \\times 1 = 1{,}84$. La droite a pour équation $z = 0{,}76t + 1{,}84$.

**4. a)** $r^2 = \\dfrac{s_{tz}^2}{s_t^2s_z^2} = \\dfrac{1{,}52^2}{2 \\times 1{,}156} = \\dfrac{2{,}3104}{2{,}312}$, très proche de $1$. Les points $(t ; z)$ sont presque alignés : le modèle affine entre $z$ et $t$ est bien adapté à ces données.

**b)** $B = 10^{0{,}76t + 1{,}84} = 10^{1{,}84} \\times \\left(10^t\\right)^{0{,}76} \\approx 69\\,m^{0{,}76}$.

**5.** Si $m$ est multipliée par $100$, $B$ est multiplié par $100^{0{,}76} = 10^{1{,}52} = 10 \\times 10^{0{,}52} \\approx 33$.
Un facteur $100$ supposerait que le métabolisme est proportionnel à la masse, c'est-à-dire $\\alpha = 1$. Ici, $\\dfrac Bm \\approx 69\\,m^{-0{,}24}$ : l'exposant est négatif. Un kilogramme d'un grand animal dépense donc moins d'énergie qu'un kilogramme d'un petit animal. Pour une masse $100$ fois plus grande, cette dépense par kilogramme est divisée par $3$ environ.

**6.**
\`\`\`python
    Z = [log10(b) for b in B]
    return covariance(T, Z) / covariance(T, T)
\`\`\`
La variance de T est la covariance de T avec elle-même.

**Erreur fréquente.** Revenir aux variables de départ en écrivant $B = 0{,}76m + 1{,}84$, ou $B = 10^{1{,}84} + m^{0{,}76}$. L'exponentielle d'une somme est un **produit**.`
    },
    {
      id: "veto-13-ds-04",
      title: "Que mesure le carré de la corrélation ?",
      difficulty: 3,
      points: 7,
      statement: `**Partie A. Un exemple.** On a relevé, pour cinq vaches, le nombre $x$ de semaines de traitement et le gain $y$ de production (en litres par jour).

| $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $y_i$ | $2$ | $3$ | $5$ | $4$ | $6$ |

<svg class="geo-svg-figure" viewBox="0 0 360 270" width="360" height="270" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage des cinq points de coordonnées (1 ; 2), (2 ; 3), (3 ; 5), (4 ; 4) et (5 ; 6), avec une droite croissante qui passe par le point moyen G de coordonnées 3 et 4. Des segments verticaux relient chaque point à la droite." xmlns="http://www.w3.org/2000/svg"><line x1="36" y1="240" x2="347" y2="240" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="356,240 347,244.5 347,235.5" fill="var(--text-muted, #64748b)"/><line x1="40" y1="244" x2="40" y2="13" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><polygon points="40,4 44.5,13 35.5,13" fill="var(--text-muted, #64748b)"/><line x1="88.7" y1="237" x2="88.7" y2="243" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="88.7" y="258" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">1</text><line x1="137.4" y1="237" x2="137.4" y2="243" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="137.4" y="258" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">2</text><line x1="186.1" y1="237" x2="186.1" y2="243" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="186.1" y="258" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">3</text><line x1="234.8" y1="237" x2="234.8" y2="243" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="234.8" y="258" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">4</text><line x1="283.5" y1="237" x2="283.5" y2="243" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="283.5" y="258" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">5</text><line x1="332.3" y1="237" x2="332.3" y2="243" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="332.3" y="258" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="middle">6</text><line x1="37" y1="177.8" x2="43" y2="177.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="182.3" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">2</text><line x1="37" y1="115.6" x2="43" y2="115.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="120.1" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">4</text><line x1="37" y1="53.3" x2="43" y2="53.3" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="33" y="57.8" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)" text-anchor="end">6</text><polyline points="49.7,194 53.2,192 56.6,190 60,188.1 63.4,186.1 66.8,184.2 70.2,182.2 73.6,180.2 77,178.3 80.4,176.3 83.8,174.4 87.2,172.4 90.7,170.4 94.1,168.5 97.5,166.5 100.9,164.6 104.3,162.6 107.7,160.6 111.1,158.7 114.5,156.7 117.9,154.8 121.3,152.8 124.8,150.8 128.2,148.9 131.6,146.9 135,145 138.4,143 141.8,141 145.2,139.1 148.6,137.1 152,135.2 155.4,133.2 158.9,131.2 162.3,129.3 165.7,127.3 169.1,125.4 172.5,123.4 175.9,121.4 179.3,119.5 182.7,117.5 186.1,115.6 189.5,113.6 192.9,111.6 196.4,109.7 199.8,107.7 203.2,105.8 206.6,103.8 210,101.8 213.4,99.9 216.8,97.9 220.2,96 223.6,94 227,92 230.5,90.1 233.9,88.1 237.3,86.2 240.7,84.2 244.1,82.2 247.5,80.3 250.9,78.3 254.3,76.4 257.7,74.4 261.1,72.4 264.6,70.5 268,68.5 271.4,66.6 274.8,64.6 278.2,62.6 281.6,60.7 285,58.7 288.4,56.8 291.8,54.8 295.2,52.8 298.6,50.9 302.1,48.9 305.5,47 308.9,45 312.3,43 315.7,41.1 319.1,39.1 322.5,37.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><line x1="88.7" y1="177.8" x2="88.7" y2="171.6" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="137.4" y1="146.7" x2="137.4" y2="143.6" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="186.1" y1="84.4" x2="186.1" y2="115.6" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="234.8" y1="115.6" x2="234.8" y2="87.6" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="283.5" y1="53.3" x2="283.5" y2="59.6" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><circle cx="88.7" cy="177.8" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="137.4" cy="146.7" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="186.1" cy="84.4" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="234.8" cy="115.6" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="283.5" cy="53.3" r="4" fill="var(--fig-rouge, #dc2626)"/><circle cx="186.1" cy="115.6" r="3.5" fill="var(--text-main, #0f172a)"/><text x="196.1" y="131.6" font-family="system-ui, sans-serif" font-size="15" fill="var(--text-main, #0f172a)" text-anchor="start">G</text></svg>

1. Calculer $\\overline x$, $\\overline y$, $s_x^2$, $s_y^2$ et $s_{xy}$, puis le coefficient de corrélation $r$.
2. Déterminer la droite des moindres carrés de $y$ en $x$. Calculer les cinq résidus $e_i = y_i - (ax_i + b)$, leur moyenne et la moyenne de leurs carrés.

**Partie B. Le cas général.** On considère $n$ points $(x_i, y_i)$, avec $s_x \\neq 0$ et $s_y \\neq 0$. On note $y = ax + b$ la droite des moindres carrés de $y$ en $x$ et $e_i = y_i - ax_i - b$.

3. Démontrer que $e_i = (y_i - \\overline y) - a(x_i - \\overline x)$, puis que la moyenne des résidus est nulle.
4. Démontrer que
$$\\frac1n\\sum_{i=1}^{n} e_i^2 = s_y^2(1 - r^2).$$
Vérifier cette formule sur l'exemple.
5. En déduire que $|r| \\le 1$, et interpréter le nombre $1 - r^2$.
6. On note $x = a'y + b'$ la droite des moindres carrés de $x$ en $y$. Démontrer que $aa' = r^2$. Dans l'exemple, pour prévoir la durée de traitement qui donne un gain de $7$ litres, un élève résout $7 = ax + b$. Quelle valeur obtient-il ? Quelle valeur donne la bonne droite ?`,
      solution: `**1.** $\\overline x = 3$ et $\\overline y = \\dfrac{20}{5} = 4$. Les écarts sont $-2, -1, 0, 1, 2$ pour $x$ et $-2, -1, 1, 0, 2$ pour $y$. Donc
$$s_x^2 = \\frac{4+1+0+1+4}{5} = 2 \\qquad s_y^2 = \\frac{4+1+1+0+4}{5} = 2$$
$$s_{xy} = \\frac{4+1+0+0+4}{5} = \\frac95 \\qquad r = \\frac{1{,}8}{\\sqrt 2 \\times \\sqrt 2} = 0{,}9.$$

**2.** $a = \\dfrac{1{,}8}{2} = 0{,}9$ et $b = 4 - 0{,}9 \\times 3 = 1{,}3$ : la droite a pour équation $y = 0{,}9x + 1{,}3$.
Les valeurs prévues sont $2{,}2$ ; $3{,}1$ ; $4$ ; $4{,}9$ ; $5{,}8$. Les résidus sont $-0{,}2$ ; $-0{,}1$ ; $1$ ; $-0{,}9$ ; $0{,}2$. Leur somme est nulle, donc leur moyenne aussi. La moyenne de leurs carrés est
$$\\frac{0{,}04 + 0{,}01 + 1 + 0{,}81 + 0{,}04}{5} = \\frac{1{,}9}{5} = 0{,}38.$$

**3.** $b = \\overline y - a\\overline x$, donc $e_i = y_i - ax_i - \\overline y + a\\overline x = (y_i - \\overline y) - a(x_i - \\overline x)$.
La moyenne des $y_i - \\overline y$ est nulle, celle des $x_i - \\overline x$ aussi. Par linéarité, la moyenne des $e_i$ est nulle.

**4.** On développe $e_i^2 = (y_i - \\overline y)^2 - 2a(x_i - \\overline x)(y_i - \\overline y) + a^2(x_i - \\overline x)^2$, puis on prend la moyenne :
$$\\frac1n\\sum_{i=1}^{n} e_i^2 = s_y^2 - 2as_{xy} + a^2s_x^2.$$
Or $a = \\dfrac{s_{xy}}{s_x^2}$, donc $2as_{xy} = \\dfrac{2s_{xy}^2}{s_x^2}$ et $a^2s_x^2 = \\dfrac{s_{xy}^2}{s_x^2}$. Il reste
$$s_y^2 - \\frac{s_{xy}^2}{s_x^2} = s_y^2\\left(1 - \\frac{s_{xy}^2}{s_x^2s_y^2}\\right) = s_y^2(1 - r^2).$$
Sur l'exemple : $2 \\times (1 - 0{,}81) = 0{,}38$, comme à la question 2.

**5.** Le membre de gauche est une moyenne de carrés, donc il est positif. Comme $s_y^2 > 0$, on a $1 - r^2 \\ge 0$, donc $|r| \\le 1$.
La variance des résidus est la part de $s_y^2$ qui reste quand on a utilisé la droite. Le nombre $1 - r^2$ est donc la proportion de la dispersion de $y$ que la droite n'explique pas. Dans l'exemple, elle est de $19\\,\\%$, et la droite rend compte de $81\\,\\%$ de la variance.

**6.** On échange les rôles de $x$ et $y$ : $a' = \\dfrac{s_{xy}}{s_y^2}$. Donc $aa' = \\dfrac{s_{xy}^2}{s_x^2s_y^2} = r^2$.
L'élève résout $7 = 0{,}9x + 1{,}3$ et trouve $x = \\dfrac{5{,}7}{0{,}9} = \\dfrac{19}{3} \\approx 6{,}3$ semaines.
La bonne droite est $x = a'y + b'$, avec $a' = \\dfrac{1{,}8}{2} = 0{,}9$ et $b' = 3 - 0{,}9 \\times 4 = -0{,}6$. Pour $y = 7$, elle donne $x = 6{,}3 - 0{,}6 = 5{,}7$ semaines.
Dans les deux cas, la valeur $7$ est hors du domaine observé : c'est une extrapolation, à prendre avec prudence.

**Erreur fréquente.** Croire que les deux droites sont confondues. Elles ne le sont que si $a' = \\dfrac1a$, c'est-à-dire si $r^2 = 1$ : tous les points sont alors alignés.`
    },
    {
      id: "veto-13-ds-05",
      title: "Où installer la clinique vétérinaire ?",
      difficulty: 4,
      points: 8,
      statement: `Le long d'une route rectiligne se trouvent $n$ fermes, aux abscisses $x_1 \\le x_2 \\le \\dots \\le x_n$ (en kilomètres). On veut installer une clinique à l'abscisse $a$. On étudie deux critères :
$$G(a) = \\sum_{i=1}^{n}(x_i - a)^2 \\qquad H(a) = \\sum_{i=1}^{n}|x_i - a|$$
$H(a)$ est la distance totale des fermes à la clinique. On note $\\overline x$ la moyenne et $s$ l'écart-type de la série.

**Partie A. Un exemple.** Les fermes sont aux abscisses $1$, $2$, $3$, $6$ et $8$.

1. Calculer la moyenne, la médiane et la variance de la série.
2. Calculer $H(3)$ et $H(4)$. Lequel des deux emplacements donne la plus petite distance totale ?

**Partie B. Le critère des carrés.**

3. Démontrer que $G(a) = ns^2 + n(\\overline x - a)^2$ pour tout réel $a$. En quel point $G$ est-elle minimale ?

**Partie C. Le critère des distances.** On suppose les $x_i$ deux à deux distincts.

4. a) Soit $k$ un entier de $1$ à $n - 1$. Démontrer que, sur $]x_k ; x_{k+1}[$, $H$ est une fonction affine de pente $2k - n$. Quelle est sa pente à gauche de $x_1$ ? À droite de $x_n$ ?
   b) En admettant que $H$ est continue, en déduire que $H$ est minimale en la médiane de la série. Distinguer les cas $n$ impair et $n$ pair.
5. Compléter la fonction suivante, qui renvoie la valeur de la liste L pour laquelle la distance totale est la plus petite.
\`\`\`python
def H(L, a):
    s = 0
    for x in L:
        s = s + ......
    return s

def emplacement(L):
    m = L[0]
    for a in L:
        if ...... :
            m = a
    return m
\`\`\`

**Partie D. Moyenne et médiane ne sont jamais très éloignées.** Les $x_i$ sont toujours deux à deux distincts. On note $m$ la médiane.

6. a) Démontrer que $|\\overline x - m| \\le \\dfrac1nH(m)$.
   b) À l'aide de l'inégalité de Cauchy-Schwarz, démontrer que $\\dfrac1nH(\\overline x) \\le s$.
   c) En déduire que $|\\overline x - m| \\le s$. Vérifier sur l'exemple.`,
      solution: `**1.** $\\overline x = \\dfrac{20}{5} = 4$. La médiane est la troisième valeur : $3$. La somme des carrés est $1 + 4 + 9 + 36 + 64 = 114$, donc $s^2 = \\dfrac{114}{5} - 16 = \\dfrac{34}{5} = 6{,}8$.

**2.** $H(3) = 2 + 1 + 0 + 3 + 5 = 11$ km et $H(4) = 3 + 2 + 1 + 2 + 4 = 12$ km. La médiane fait mieux que la moyenne pour ce critère.

**3.** On écrit $x_i - a = (x_i - \\overline x) + (\\overline x - a)$ et on développe :
$$G(a) = \\sum_{i=1}^{n}(x_i - \\overline x)^2 + 2(\\overline x - a)\\sum_{i=1}^{n}(x_i - \\overline x) + n(\\overline x - a)^2.$$
La somme du milieu est nulle, et la première vaut $ns^2$. Donc $G(a) = ns^2 + n(\\overline x - a)^2$. Cette quantité est supérieure ou égale à $ns^2$, avec égalité si et seulement si $a = \\overline x$ : $G$ est minimale en la moyenne, et seulement là.

**4. a)** Soit $a \\in \\,]x_k ; x_{k+1}[$. Pour $i \\le k$, $x_i < a$ et $|x_i - a| = a - x_i$, de pente $1$. Pour $i \\ge k + 1$, $|x_i - a| = x_i - a$, de pente $-1$. Il y a $k$ termes du premier type et $n - k$ du second : $H$ est affine de pente $k - (n - k) = 2k - n$.
À gauche de $x_1$, tous les termes ont la pente $-1$ : la pente est $-n$. À droite de $x_n$, elle est $n$.

**b)** Les pentes augmentent de $2$ à chaque ferme. $H$ est continue ; elle décroît tant que la pente est strictement négative, puis croît quand elle est strictement positive.

• Si $n = 2q + 1$ est impair, $2k - n$ est strictement négatif pour $k \\le q$ et strictement positif pour $k \\ge q + 1$. Le minimum est atteint seulement en $x_{q+1}$, la valeur centrale : c'est la médiane.
• Si $n = 2q$ est pair, la pente est nulle pour $k = q$. $H$ est constante et minimale sur $[x_q ; x_{q+1}]$. La médiane, milieu de cet intervalle, réalise le minimum, comme tous les autres points de l'intervalle.

**5.**
\`\`\`python
        s = s + abs(x - a)
\`\`\`
\`\`\`python
        if H(L, a) < H(L, m):
\`\`\`
D'après la question 4, le minimum de $H$ est toujours atteint en l'un des $x_i$ : il suffit de comparer ces $n$ positions. Sur l'exemple, la fonction renvoie $3$.

**6. a)** $\\overline x - m = \\dfrac1n\\displaystyle\\sum_{i=1}^{n}(x_i - m)$. L'inégalité triangulaire donne
$$|\\overline x - m| \\le \\frac1n\\sum_{i=1}^{n}|x_i - m| = \\frac1nH(m).$$

**b)** On applique l'inégalité de Cauchy-Schwarz aux vecteurs $\\left(|x_1 - \\overline x|, \\dots, |x_n - \\overline x|\\right)$ et $(1, \\dots, 1)$ de $\\mathbb{R}^n$ :
$$H(\\overline x) = \\sum_{i=1}^{n}|x_i - \\overline x| \\times 1 \\le \\sqrt{\\sum_{i=1}^{n}(x_i - \\overline x)^2} \\times \\sqrt n = \\sqrt{ns^2} \\times \\sqrt n = ns.$$
On divise par $n$ : $\\dfrac1nH(\\overline x) \\le s$.

**c)** D'après la question 4, $H(m) \\le H(\\overline x)$, car $m$ rend $H$ minimale. En enchaînant :
$$|\\overline x - m| \\le \\frac1nH(m) \\le \\frac1nH(\\overline x) \\le s.$$
Sur l'exemple, $|\\overline x - m| = 1$ et $s = \\sqrt{6{,}8} \\approx 2{,}6$ : l'inégalité est bien vérifiée.

**Erreur fréquente.** Dériver $H$ comme un polynôme. La valeur absolue n'est pas dérivable en $0$, donc $H$ ne l'est pas aux points $x_i$ : on raisonne par intervalles.`
    }
  ]
});
