/**
 * Données pédagogiques universitaires de Licence 3 de Mathématiques (S5 & S6)
 * Synthétisant les enseignements de Théorie des Groupes/Anneaux, Topologie, Mesure & Intégration et Analyse Harmonique
 */

// Cours : un fichier par chapitre, js/data/cours/<id>.js

window.MATHS_EXERCISES_L3 = {
  "L3-GRP1": [
    {
      "id": "L3-GRP1-1",
      "tier": 1,
      "type": "exact",
      "title": "Théorème de Lagrange pour les groupes finis",
      "skill": "Appliquer la divisibilité des ordres",
      "statement": "Soit $G$ un groupe d'ordre $24$ et $H$ un sous-groupe de $G$, différent de $G$. On suppose que $H$ contient un élément d'ordre $8$.\n\n**Quel est l'ordre de $H$ ?**",
      "answer": "8",
      "placeholder": "Un entier",
      "hint1": "Applique le théorème de Lagrange deux fois : à $H$ dans $G$, puis au sous-groupe engendré par l'élément d'ordre $8$.",
      "hint2": "$|H|$ divise $24$ et $8$ divise $|H|$. Écris la liste des diviseurs de $24$ et élimine.",
      "solution": "**Première condition.** $H$ est un sous-groupe de $G$, donc $|H|$ divise $24$ : $|H| \\in \\{1, 2, 3, 4, 6, 8, 12, 24\\}$.\n\n**Deuxième condition.** Soit $x \\in H$ d'ordre $8$. Le sous-groupe $\\langle x \\rangle$ est contenu dans $H$ et a $8$ éléments, donc $8$ divise $|H|$. Il reste $|H| = 8$ ou $|H| = 24$.\n\n**Conclusion.** Comme $H \\neq G$, $|H| = 8$. On en déduit même que $H = \\langle x \\rangle$ : $H$ est cyclique.\n\n**Exemple.** Dans $\\mathbb{Z}/24\\mathbb{Z}$, $H = \\langle \\bar{3} \\rangle$ convient."
    },
    {
      "id": "L3-GRP1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Sous-groupes distingués et quotient",
      "skill": "Reconnaître un sous-groupe distingué pour former un groupe quotient",
      "statement": "Dans le groupe symétrique $\\mathfrak{S}_3$, lequel des sous-groupes suivants est distingué, de sorte que l'ensemble quotient correspondant soit un groupe ?",
      "options": [
        "$\\mathfrak{A}_3 = \\{\\text{id}, (1\\,2\\,3), (1\\,3\\,2)\\}$",
        "$\\{\\text{id}, (1\\,2)\\}$",
        "$\\{\\text{id}, (1\\,3)\\}$",
        "$\\{\\text{id}, (2\\,3)\\}$"
      ],
      "correctIndex": 0,
      "answer": "$\\mathfrak{A}_3 = \\{\\text{id}, (1\\,2\\,3), (1\\,3\\,2)\\}$",
      "hint1": "$H$ est distingué si $gHg^{-1} = H$ pour tout $g \\in G$ ; un sous-groupe d'indice $2$ l'est toujours.",
      "hint2": "Calcule $(1\\,3)(1\\,2)(1\\,3)^{-1}$ : est-ce encore un élément de $\\{\\text{id}, (1\\,2)\\}$ ?",
      "solution": "$\\mathfrak{A}_3$ est le noyau de la signature (il est aussi d'indice $2$), donc il est distingué et $\\mathfrak{S}_3/\\mathfrak{A}_3 \\simeq \\mathbb{Z}/2\\mathbb{Z}$. En revanche $(1\\,3)(1\\,2)(1\\,3)^{-1} = (2\\,3) \\notin \\{\\text{id}, (1\\,2)\\}$ : ce sous-groupe n'est pas distingué, et il en va de même des deux autres sous-groupes d'ordre $2$, conjugués du premier. Pour eux, la loi $(xH)(yH) = xyH$ n'est pas bien définie."
    },
    {
      "id": "L3-GRP1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Premier théorème d'isomorphisme",
      "skill": "Identifier le quotient $G / \\text{Ker}\\,\\varphi$ pour un morphisme explicite",
      "statement": "Soit $\\varphi : \\mathbb{Z}/12\\mathbb{Z} \\to \\mathbb{Z}/12\\mathbb{Z}$, $\\bar{x} \\mapsto \\overline{3x}$. Que fournit le premier théorème d'isomorphisme ?",
      "options": [
        "$\\text{Ker}\\,\\varphi = \\{\\bar{0}, \\bar{4}, \\bar{8}\\}$ et $(\\mathbb{Z}/12\\mathbb{Z})/\\text{Ker}\\,\\varphi \\simeq \\mathbb{Z}/4\\mathbb{Z}$",
        "$\\text{Ker}\\,\\varphi = \\{\\bar{0}, \\bar{3}, \\bar{6}, \\bar{9}\\}$ et $(\\mathbb{Z}/12\\mathbb{Z})/\\text{Ker}\\,\\varphi \\simeq \\mathbb{Z}/3\\mathbb{Z}$",
        "$\\text{Ker}\\,\\varphi = \\{\\bar{0}, \\bar{3}, \\bar{6}, \\bar{9}\\}$ et $(\\mathbb{Z}/12\\mathbb{Z})/\\text{Ker}\\,\\varphi \\simeq \\mathbb{Z}/4\\mathbb{Z}$",
        "$\\text{Ker}\\,\\varphi = \\{\\bar{0}\\}$, donc $\\varphi$ est un isomorphisme"
      ],
      "correctIndex": 0,
      "answer": "$\\text{Ker}\\,\\varphi = \\{\\bar{0}, \\bar{4}, \\bar{8}\\}$ et $(\\mathbb{Z}/12\\mathbb{Z})/\\text{Ker}\\,\\varphi \\simeq \\mathbb{Z}/4\\mathbb{Z}$",
      "hint1": "Détermine le noyau (les $\\bar{x}$ tels que $12$ divise $3x$) et l'image de $\\varphi$ ; le théorème donne $G / \\text{Ker}\\,\\varphi \\simeq \\text{Im}\\,\\varphi$.",
      "hint2": "$12 \\mid 3x$ équivaut à $4 \\mid x$ : le noyau a $3$ éléments. Combien d'éléments l'image possède-t-elle, et par quoi est-elle engendrée ?",
      "solution": "$\\bar{x} \\in \\text{Ker}\\,\\varphi \\iff 12 \\mid 3x \\iff 4 \\mid x$, donc $\\text{Ker}\\,\\varphi = \\{\\bar{0}, \\bar{4}, \\bar{8}\\}$. L'image est $\\{\\bar{0}, \\bar{3}, \\bar{6}, \\bar{9}\\}$, sous-groupe cyclique d'ordre $4$ engendré par $\\bar{3}$. Le premier théorème d'isomorphisme donne $(\\mathbb{Z}/12\\mathbb{Z})/\\text{Ker}\\,\\varphi \\simeq \\text{Im}\\,\\varphi \\simeq \\mathbb{Z}/4\\mathbb{Z}$, en accord avec $12 = 3 \\times 4$. Le noyau n'étant pas trivial, $\\varphi$ n'est pas injective."
    },
    {
      "id": "L3-GRP1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Groupes d'ordre premier",
      "skill": "Utiliser le théorème de Lagrange dans un groupe d'ordre premier",
      "statement": "Soit $G$ un groupe d'ordre $35$, et $H$, $K$ deux sous-groupes de $G$ d'ordres respectifs $5$ et $7$. Quelle affirmation est juste ?",
      "options": [
        "$H \\cap K = \\{e\\}$, et tout élément de $H$ différent de $e$ engendre $H$",
        "$H \\cap K$ peut être d'ordre $5$",
        "$H \\cap K = \\{e\\}$, mais $H$ n'est pas forcément cyclique",
        "$H$ est cyclique, mais un seul de ses éléments l'engendre"
      ],
      "correctIndex": 0,
      "answer": "$H \\cap K = \\{e\\}$, et tout élément de $H$ différent de $e$ engendre $H$",
      "hint1": "Applique le théorème de Lagrange à $H \\cap K$, sous-groupe à la fois de $H$ et de $K$, puis à $\\langle x \\rangle$ pour $x \\in H$, $x \\neq e$.",
      "hint2": "$|H \\cap K|$ divise à la fois $5$ et $7$ ; et $|\\langle x \\rangle|$ divise $5$ sans valoir $1$.",
      "solution": "L'ordre de $H \\cap K$ divise $5$ et $7$, qui sont premiers entre eux : il vaut $1$, donc $H \\cap K = \\{e\\}$. Dans $H$, d'ordre premier $5$, tout $x \\neq e$ engendre un sous-groupe dont l'ordre divise $5$ et dépasse $1$ : c'est $H$ tout entier. Ainsi $H \\simeq \\mathbb{Z}/5\\mathbb{Z}$, et ses $4$ éléments différents de $e$ en sont des générateurs."
    }
  ],
  "L3-GRP2": [
    {
      "id": "L3-GRP2-1",
      "tier": 1,
      "type": "exact",
      "title": "Formule orbite-stabilisateur",
      "skill": "Calculer le cardinal d'une orbite",
      "statement": "Un groupe $G$ d'ordre $60$ agit sur un ensemble $X$. L'orbite d'un point $x$ a $12$ éléments. Soit $y$ un autre point de cette orbite.\n\n**Quel est l'ordre du stabilisateur de $y$ ?**",
      "answer": "5",
      "placeholder": "Un entier",
      "hint1": "Quelle est l'orbite de $y$ ? Tu peux ensuite raisonner directement sur $y$.",
      "hint2": "Formule orbite-stabilisateur : $|G| = |\\mathcal{O}_y| \\times |G_y|$.",
      "solution": "**Orbite de $y$.** $y$ est dans l'orbite de $x$, donc $\\mathcal{O}_y = \\mathcal{O}_x$ : elle a $12$ éléments.\n\n**Formule orbite-stabilisateur.** L'application $gG_y \\mapsto g \\cdot y$ est une bijection de $G/G_y$ sur $\\mathcal{O}_y$. Donc $|G| = |\\mathcal{O}_y| \\times |G_y|$, et $|G_y| = \\frac{60}{12} = 5$.\n\n**Remarque.** Si $y = g \\cdot x$, alors $G_y = gG_x\\,g^{-1}$. Deux points d'une même orbite ont des stabilisateurs conjugués, donc de même ordre, mais pas toujours égaux."
    },
    {
      "id": "L3-GRP2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Équation aux classes et centre d'un p-groupe",
      "skill": "Utiliser l'équation aux classes pour un groupe d'ordre $p^k$",
      "statement": "Soit $G$ un groupe d'ordre $81 = 3^4$. L'équation aux classes s'écrit $81 = |Z(G)| + \\sum_i |\\Omega_i|$, où les $\\Omega_i$ sont les classes de conjugaison non réduites à un point. Qu'en déduit-on ?",
      "options": [
        "Chaque $|\\Omega_i|$ est un multiple de $3$, donc $3$ divise $|Z(G)|$ et $Z(G) \\neq \\{e\\}$",
        "$|Z(G)| = 1$ est possible, puisque chaque $|\\Omega_i|$ divise $81$",
        "$G$ est nécessairement abélien, puisque son centre n'est pas trivial",
        "Chaque $|\\Omega_i|$ vaut $3$, donc $|Z(G)|$ peut valoir n'importe quel entier de la forme $81 - 3k$"
      ],
      "correctIndex": 0,
      "answer": "Chaque $|\\Omega_i|$ est un multiple de $3$, donc $3$ divise $|Z(G)|$ et $Z(G) \\neq \\{e\\}$",
      "hint1": "Le cardinal d'une classe de conjugaison est l'indice d'un centralisateur, donc un diviseur de $|G|$.",
      "hint2": "Une classe non réduite à un point a un cardinal $3^j$ avec $j \\geq 1$ : regarde l'équation aux classes modulo $3$.",
      "solution": "Chaque $|\\Omega_i| = [G : C_G(x_i)]$ divise $81$ et dépasse $1$ : c'est un multiple de $3$. Modulo $3$, l'équation donne $|Z(G)| \\equiv 81 \\equiv 0$, et comme $e \\in Z(G)$, on obtient $|Z(G)| \\geq 3$ : le centre n'est pas trivial. Cela ne rend pas $G$ abélien : le produit d'un groupe non abélien d'ordre $27$ par $\\mathbb{Z}/3\\mathbb{Z}$ est un groupe non abélien d'ordre $81$. Les classes peuvent aussi avoir $9$ ou $27$ éléments."
    },
    {
      "id": "L3-GRP2-3",
      "tier": 3,
      "type": "exact",
      "title": "Formule de Burnside",
      "skill": "Dénombrer des orbites avec la formule de Burnside",
      "statement": "On colorie les $4$ sommets d'un carré avec $3$ couleurs, qui ne sont pas toutes obligatoirement utilisées. On identifie deux coloriages qui se déduisent l'un de l'autre par une rotation du carré (groupe cyclique d'ordre $4$).\n\n**Combien de coloriages distincts obtient-on ?**",
      "answer": "24",
      "placeholder": "Un entier",
      "hint1": "Formule de Burnside : le nombre d'orbites est la moyenne, sur les éléments du groupe, du nombre de coloriages fixés, $N = \\frac{1}{|G|}\\sum_{g \\in G} |\\text{Fix}(g)|$.",
      "hint2": "L'identité fixe les $3^4 = 81$ coloriages et chaque rotation d'un quart de tour n'en fixe que $3$ ; compte ceux que fixe le demi-tour.",
      "solution": "On compte les coloriages fixés par chacune des quatre rotations.\n\n- **Identité** : tous les coloriages, soit $3^4 = 81$.\n- **Quarts de tour** (il y en a deux) : les quatre sommets doivent avoir la même couleur, soit $3$ coloriages pour chacun.\n- **Demi-tour** : les sommets opposés ont la même couleur, soit $3^2 = 9$ coloriages.\n\nLa formule de Burnside donne $N = \\frac{81 + 3 + 9 + 3}{4} = \\frac{96}{4} = 24$.\n\n**Contrôle.** $\\frac{81}{4}$ n'est pas entier : on ne peut pas diviser simplement par $4$, car les orbites n'ont pas toutes $4$ éléments."
    },
    {
      "id": "L3-GRP2-4",
      "tier": 4,
      "type": "exact",
      "title": "Théorèmes de Sylow",
      "skill": "Déterminer le nombre de sous-groupes de Sylow",
      "statement": "Soit $G$ un groupe d'ordre $45 = 3^2 \\times 5$. On note $n_3$ le nombre de ses $3$-Sylow et $n_5$ le nombre de ses $5$-Sylow.\n\n**Déterminer le couple $(n_3 ; n_5)$, et en déduire si $G$ peut être simple.**\n\n*Écrire le couple, par exemple (4 ; 6).*",
      "answer": "(1;1)",
      "placeholder": "(… ; …)",
      "hint1": "Le premier théorème de Sylow donne l'existence des $p$-Sylow ; leur nombre $n_p$ vérifie $n_p \\equiv 1 \\pmod{p}$ et divise $\\frac{|G|}{p^k}$.",
      "hint2": "$n_3$ divise $5$ et $n_5$ divise $9$ : teste les congruences modulo $3$ et modulo $5$.",
      "solution": "**$3$-Sylow.** Ils sont d'ordre $9$. $n_3$ divise $5$ et $n_3 \\equiv 1 \\pmod{3}$. Comme $5 \\equiv 2 \\pmod{3}$, seul $n_3 = 1$ convient.\n\n**$5$-Sylow.** Ils sont d'ordre $5$. $n_5$ divise $9$ et $n_5 \\equiv 1 \\pmod{5}$. Parmi $1$, $3$ et $9$, seul $1$ convient : $n_5 = 1$.\n\n**Conclusion.** Le couple est $(1 ; 1)$. Un $p$-Sylow unique est stable par conjugaison, donc distingué : $G$ a un sous-groupe distingué d'ordre $9$ et un autre d'ordre $5$. Il n'est pas simple.\n\n**Pour aller plus loin.** Ces deux sous-groupes n'ont que $e$ en commun : $G$ est isomorphe à leur produit direct. Un groupe d'ordre $9 = 3^2$ étant abélien, $G$ est abélien."
    }
  ],
  "L3-ANN": [
    {
      "id": "L3-ANN-1",
      "tier": 1,
      "type": "mcq",
      "title": "Idéal maximal et corps quotient",
      "skill": "Caractériser les idéaux maximaux d'un anneau commutatif unitaire",
      "statement": "Soit $A$ un anneau commutatif unitaire et $I$ un idéal de $A$. L'anneau quotient $A/I$ est un corps si et seulement si $I$ est :",
      "options": [
        "Un idéal maximal",
        "Un idéal premier",
        "L'idéal nul $\\{0\\}$",
        "Principal"
      ],
      "correctIndex": 0,
      "answer": "Un idéal maximal",
      "hint1": "Si $I$ est maximal, il n'y a aucun idéal intermédiaire entre $I$ et $A$.",
      "hint2": "Dans le quotient, cela signifie que tout élément non nul engendre l'anneau entier, donc est inversible.",
      "solution": "**Si $I$ est maximal, $A/I$ est un corps.** $I \\neq A$, donc $A/I$ n'est pas nul. Soit $\\bar{a} \\neq \\bar{0}$, c'est-à-dire $a \\notin I$. L'idéal $I + (a)$ contient strictement $I$, donc il est égal à $A$. On peut écrire $1 = i + ab$ avec $i \\in I$ et $b \\in A$, d'où $\\bar{a}\\,\\bar{b} = \\bar{1}$ : $\\bar{a}$ est inversible.\n\n**Si $A/I$ est un corps, $I$ est maximal.** Soit $J$ un idéal qui contient strictement $I$, et $a \\in J \\setminus I$. Il existe $b$ tel que $\\bar{a}\\,\\bar{b} = \\bar{1}$, donc $1 - ab \\in I \\subset J$. Comme $ab \\in J$, on obtient $1 \\in J$, donc $J = A$.\n\n**Les autres propositions.** $A/I$ est intègre si et seulement si $I$ est premier : c'est plus faible. Dans $\\mathbb{Z}$, l'idéal nul est premier et principal, mais $\\mathbb{Z}/\\{0\\} \\simeq \\mathbb{Z}$ n'est pas un corps."
    },
    {
      "id": "L3-ANN-2",
      "tier": 2,
      "type": "exact",
      "title": "Construction des nombres complexes par quotient",
      "skill": "Calculer dans le quotient $\\mathbb{R}[X] / (X^2 + 1)$",
      "statement": "Dans l'anneau $\\mathbb{R}[X] / (X^2 + 1)$, on note $x$ la classe de $X$.\n\n**Écrire $(2 + x)(1 - 3x)$ sous la forme $a + bx$ avec $a$ et $b$ réels, et donner le couple $(a ; b)$.**\n\n*Écrire le couple, par exemple (4 ; -2).*",
      "answer": "(5;-5)",
      "placeholder": "(… ; …)",
      "hint1": "Dans le quotient, $x^2 + 1 = 0$, c'est-à-dire $x^2 = -1$ ; l'application qui envoie $x$ sur $i$ induit un isomorphisme avec $\\mathbb{C}$.",
      "hint2": "Développe : $(2 + x)(1 - 3x) = 2 - 5x - 3x^2$, puis remplace $x^2$.",
      "solution": "$(2 + x)(1 - 3x) = 2 - 6x + x - 3x^2 = 2 - 5x - 3x^2$, et $x^2 = -1$ dans le quotient, d'où $2 - 5x + 3 = 5 - 5x$. On retrouve le calcul dans $\\mathbb{C}$ : $(2 + i)(1 - 3i) = 5 - 5i$, puisque $\\mathbb{R}[X] / (X^2 + 1) \\simeq \\mathbb{C}$ par $x \\mapsto i$."
    },
    {
      "id": "L3-ANN-3",
      "tier": 3,
      "type": "exact",
      "title": "Anneaux principaux",
      "skill": "Trouver un générateur d'un idéal de $K[X]$",
      "statement": "Dans l'anneau principal $\\mathbb{R}[X]$, l'idéal $I = (X^2 - 1) + (X^2 - 3X + 2)$ est engendré par un seul polynôme.\n\n**Donner son générateur unitaire.**\n\n*Écrire un polynôme en $X$, par exemple X^2+3X.*",
      "answer": "X-1",
      "acceptedAnswers": [
        "-1+X",
        "(X-1)"
      ],
      "placeholder": "Ex. : X^2+3X",
      "hint1": "L'idéal engendré par $A$ et $B$ est engendré par un plus grand commun diviseur de $A$ et $B$ ; une combinaison $UA + VB$ permet de le faire apparaître.",
      "hint2": "$(X^2 - 1) - (X^2 - 3X + 2) = 3X - 3$ appartient à $I$ ; factorise aussi les deux polynômes.",
      "solution": "$X^2 - 1 = (X - 1)(X + 1)$ et $X^2 - 3X + 2 = (X - 1)(X - 2)$ sont des multiples de $X - 1$, donc $I \\subset (X - 1)$. Inversement, $3X - 3 = (X^2 - 1) - (X^2 - 3X + 2) \\in I$, et $3$ est inversible dans $\\mathbb{R}$, donc $X - 1 \\in I$. Ainsi $I = (X - 1)$ : ce n'est pas $\\mathbb{R}[X]$, car $1$ n'est pas multiple de $X - 1$."
    },
    {
      "id": "L3-ANN-4",
      "tier": 4,
      "type": "exact",
      "title": "Théorème des restes chinois",
      "skill": "Résoudre un système de congruences",
      "statement": "On cherche les entiers $x$ tels que $x \\equiv 2 \\pmod{5}$ et $x \\equiv 3 \\pmod{7}$.\n\n**Donner la solution comprise entre $0$ et $34$.**",
      "answer": "17",
      "placeholder": "Un entier",
      "hint1": "Comme $5 \\wedge 7 = 1$, l'application $\\mathbb{Z}/35\\mathbb{Z} \\to \\mathbb{Z}/5\\mathbb{Z} \\times \\mathbb{Z}/7\\mathbb{Z}$ est un isomorphisme d'anneaux : le système a une unique solution modulo $35$.",
      "hint2": "Parcours les entiers $x \\equiv 3 \\pmod{7}$ : $3, 10, 17, \\dots$, jusqu'à en trouver un de reste $2$ modulo $5$.",
      "solution": "**Existence et unicité.** $5$ et $7$ sont premiers entre eux, donc $\\mathbb{Z}/35\\mathbb{Z} \\simeq \\mathbb{Z}/5\\mathbb{Z} \\times \\mathbb{Z}/7\\mathbb{Z}$. Le système a une unique solution modulo $35$, donc une seule entre $0$ et $34$.\n\n**Calcul.** De $x = 3 + 7k$, on tire $3 + 7k \\equiv 2 \\pmod{5}$, soit $2k \\equiv -1 \\equiv 4 \\pmod{5}$. Comme $2$ est inversible modulo $5$, $k \\equiv 2 \\pmod{5}$, et $x = 3 + 14 = 17$.\n\n**Contrôle.** $17 = 3 \\times 5 + 2$ et $17 = 2 \\times 7 + 3$. Les solutions sont les entiers $17 + 35k$, avec $k \\in \\mathbb{Z}$."
    }
  ],
  "L3-MET": [
    {
      "id": "L3-MET-1",
      "tier": 1,
      "type": "mcq",
      "title": "Équivalence des normes en dimension finie",
      "skill": "Théorème fondamental de topologie vectorielle",
      "statement": "Sur un espace vectoriel réel de dimension finie $E$, que peut-on affirmer sur les normes ?",
      "options": [
        "Toutes les normes sont équivalentes",
        "Seules les normes issues d'un produit scalaire sont équivalentes entre elles",
        "Deux normes quelconques sont proportionnelles",
        "Elles sont équivalentes uniquement si $\\dim E \\le 2$"
      ],
      "correctIndex": 0,
      "answer": "Toutes les normes sont équivalentes",
      "hint1": "En dimension finie, la sphère unité pour une norme de référence (par exemple $\\|\\cdot\\|_\\infty$ dans une base) est compacte : une fonction continue y est bornée et atteint ses bornes.",
      "hint2": "Une norme $N$ quelconque est continue pour $\\|\\cdot\\|_\\infty$ et ne s'annule pas sur la sphère unité : que donnent son minimum $\\alpha > 0$ et son maximum $\\beta$ sur cette sphère pour comparer $N$ et $\\|\\cdot\\|_\\infty$ ?",
      "solution": "Soit $(e_1, \\dots, e_n)$ une base de $E$, $\\|x\\|_\\infty = \\max |x_i|$ et $N$ une norme quelconque.\n\n**Majoration.** $N(x) \\le \\sum |x_i|\\,N(e_i) \\le \\beta\\|x\\|_\\infty$ avec $\\beta = \\sum N(e_i)$. Donc $|N(x) - N(y)| \\le N(x - y) \\le \\beta\\|x - y\\|_\\infty$ : $N$ est continue pour $\\|\\cdot\\|_\\infty$.\n\n**Minoration.** La sphère unité de $\\|\\cdot\\|_\\infty$ est compacte, car $E$ est de dimension finie. $N$ y atteint donc son minimum $\\alpha$, et $\\alpha > 0$ car $N$ ne s'annule qu'en $0$. Par homogénéité, $\\alpha\\|x\\|_\\infty \\le N(x)$ pour tout $x$.\n\n**Conclusion.** Toute norme est équivalente à $\\|\\cdot\\|_\\infty$, donc deux normes quelconques sont équivalentes.\n\n**En dimension infinie, c'est faux.** Sur $\\mathcal{C}([0 ; 1], \\mathbb{R})$, $f_n(t) = t^n$ vérifie $\\|f_n\\|_\\infty = 1$, mais $\\|f_n\\|_1 = \\frac{1}{n + 1} \\to 0$."
    },
    {
      "id": "L3-MET-2",
      "tier": 2,
      "type": "mcq",
      "title": "Intérieur et adhérence d'un ensemble",
      "skill": "Calculer l'intérieur et l'adhérence dans $\\mathbb{R}$",
      "statement": "Dans $\\mathbb{R}$ muni de la topologie usuelle, que valent respectivement l'intérieur $\\overset{\\circ}{\\mathbb{Q}}$ et l'adhérence $\\overline{\\mathbb{Q}}$ de $\\mathbb{Q}$ ?",
      "options": [
        "$\\overset{\\circ}{\\mathbb{Q}} = \\emptyset$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$",
        "$\\overset{\\circ}{\\mathbb{Q}} = \\mathbb{Q}$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$",
        "$\\overset{\\circ}{\\mathbb{Q}} = \\emptyset$ et $\\overline{\\mathbb{Q}} = \\mathbb{Q}$",
        "$\\overset{\\circ}{\\mathbb{Q}} = \\mathbb{R}$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$"
      ],
      "correctIndex": 0,
      "answer": "$\\overset{\\circ}{\\mathbb{Q}} = \\emptyset$ et $\\overline{\\mathbb{Q}} = \\mathbb{R}$",
      "hint1": "Tout intervalle ouvert non vide contient des irrationnels, donc $\\mathbb{Q}$ ne contient aucun ouvert non vide.",
      "hint2": "$\\mathbb{Q}$ est dense dans $\\mathbb{R}$.",
      "solution": "**Intérieur.** Un point intérieur à $\\mathbb{Q}$ serait le centre d'un intervalle ouvert contenu dans $\\mathbb{Q}$. Or tout intervalle ouvert non vide contient un irrationnel. Donc $\\overset{\\circ}{\\mathbb{Q}} = \\emptyset$.\n\n**Adhérence.** Soit $x \\in \\mathbb{R}$. Tout intervalle ouvert de centre $x$ contient un rationnel, donc $x$ est adhérent à $\\mathbb{Q}$. Ainsi $\\overline{\\mathbb{Q}} = \\mathbb{R}$.\n\n**Conséquence.** $\\mathbb{Q}$ n'est ni ouvert (il est différent de son intérieur) ni fermé (il est différent de son adhérence). Sa frontière est $\\mathbb{R}$ tout entier."
    },
    {
      "id": "L3-MET-3",
      "tier": 3,
      "type": "mcq",
      "title": "Frontière de l'ensemble des inverses d'entiers",
      "skill": "Calculer adhérence, intérieur et frontière d'une partie",
      "statement": "Dans $\\mathbb{R}$ muni de sa topologie usuelle, on pose $A = \\left\\{\\frac{1}{n} \\; ; \\; n \\in \\mathbb{N}^*\\right\\}$. Quelle est la frontière $\\mathrm{Fr}(A) = \\overline{A} \\setminus \\mathring{A}$ ?",
      "options": [
        "$A \\cup \\{0\\}$",
        "$A$",
        "$\\{0\\}$",
        "$\\emptyset$"
      ],
      "correctIndex": 0,
      "answer": "$A \\cup \\{0\\}$",
      "hint1": "Cherche les limites des suites d'éléments de $A$ : elles donnent l'adhérence.",
      "hint2": "Chaque point de $A$ est isolé dans $A$ : un intervalle centré en $\\frac{1}{n}$ peut-il être inclus dans $A$ ?",
      "solution": "1. Adhérence : $\\frac{1}{n} \\to 0$, donc $0 \\in \\overline{A}$. Réciproquement, si $x \\notin A \\cup \\{0\\}$, un petit intervalle centré en $x$ évite $A$ : c'est clair si $x < 0$ ou $x > 1$, et si $0 < x < 1$, seul un nombre fini d'éléments de $A$ sont $\\ge \\frac{x}{2}$. Donc $\\overline{A} = A \\cup \\{0\\}$.\n2. Intérieur : tout intervalle ouvert non vide est indénombrable, alors que $A$ est dénombrable. Donc $\\mathring{A} = \\emptyset$.\n3. Frontière : $\\mathrm{Fr}(A) = (A \\cup \\{0\\}) \\setminus \\emptyset = A \\cup \\{0\\}$.\nChaque $\\frac{1}{n}$ est un point isolé de $A$, et $0$ est adhérent à $A$ sans lui appartenir : $A$ n'est ni ouvert ni fermé."
    },
    {
      "id": "L3-MET-4",
      "tier": 4,
      "type": "mcq",
      "title": "Applications lipschitziennes et suites de Cauchy",
      "skill": "Reconnaître une application qui conserve les suites de Cauchy",
      "statement": "Laquelle des applications suivantes, définies sur $]0 ; 1]$ muni de la distance usuelle, transforme toute suite de Cauchy en une suite de Cauchy de $\\mathbb{R}$ ?",
      "options": [
        "$x \\mapsto 3x + \\sin x$",
        "$x \\mapsto \\frac{1}{x}$",
        "$x \\mapsto \\ln x$",
        "$x \\mapsto \\sin\\left(\\frac{1}{x}\\right)$"
      ],
      "correctIndex": 0,
      "answer": "$x \\mapsto 3x + \\sin x$",
      "hint1": "Une application $k$-lipschitzienne vérifie $|f(x_n) - f(x_p)| \\leq k\\,|x_n - x_p|$ : elle transforme les suites de Cauchy en suites de Cauchy.",
      "hint2": "Teste une suite de Cauchy qui tend vers $0$, par exemple $x_n = \\frac{1}{n}$, sur $\\frac{1}{x}$ et $\\ln x$. Pour $3x + \\sin x$, majore la dérivée.",
      "solution": "$f(x) = 3x + \\sin x$ vérifie $|f'(x)| = |3 + \\cos x| \\leq 4$, donc $f$ est $4$-lipschitzienne et conserve les suites de Cauchy.\n\nPour $\\frac{1}{x}$ et $\\ln x$, la suite de Cauchy $x_n = \\frac{1}{n}$ donne $n$ et $-\\ln n$, qui ne sont pas de Cauchy.\n\nPour $\\sin\\left(\\frac{1}{x}\\right)$, la suite de Cauchy $x_n = \\frac{1}{\\pi/2 + n\\pi}$ donne $(-1)^n$, qui n'est pas de Cauchy.\n\nCes trois applications sont continues mais non uniformément continues sur $]0 ; 1]$."
    }
  ],
  "L3-BAN": [
    {
      "id": "L3-BAN-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème du point fixe de Picard-Banach",
      "skill": "Énoncer le théorème de point fixe contractant",
      "statement": "Soit $(E, d)$ un espace métrique complet non vide et $f : E \\to E$ une application strictement contractante ($k < 1$). Que garantit le théorème de Banach ?",
      "options": [
        "$f$ admet un unique point fixe",
        "$f$ admet au moins un point fixe, mais il peut y en avoir plusieurs",
        "$f$ admet au plus un point fixe, mais il peut ne pas y en avoir",
        "$f$ est bijective de $E$ dans $E$"
      ],
      "correctIndex": 0,
      "answer": "$f$ admet un unique point fixe",
      "hint1": "Considère la suite $x_{n+1} = f(x_n)$ : montre que $d(x_{n+1}, x_n) \\le k^n d(x_1, x_0)$, puis que la suite est de Cauchy.",
      "hint2": "La limite $\\ell$ existe par complétude et vérifie $f(\\ell) = \\ell$ par continuité. Si $a$ et $b$ sont deux points fixes, compare $d(a, b)$ et $k\\,d(a, b)$.",
      "solution": "Soit $x_0 \\in E$ et $x_{n+1} = f(x_n)$.\n\n**La suite est de Cauchy.** Par récurrence, $d(x_{n+1}, x_n) \\le k^n d(x_1, x_0)$. Pour $p \\ge 1$, l'inégalité triangulaire donne $d(x_{n+p}, x_n) \\le (k^n + \\dots + k^{n+p-1})\\,d(x_1, x_0) \\le \\frac{k^n}{1 - k}\\,d(x_1, x_0)$, qui tend vers $0$.\n\n**Elle converge.** $E$ est complet, donc $x_n \\to \\ell$. Comme $f$ est lipschitzienne, elle est continue : en passant à la limite dans $x_{n+1} = f(x_n)$, on obtient $\\ell = f(\\ell)$.\n\n**Unicité.** Si $a$ et $b$ sont deux points fixes, $d(a, b) = d(f(a), f(b)) \\le k\\,d(a, b)$. Comme $k < 1$, $d(a, b) = 0$.\n\nSi $E$ n'est pas complet, il reste l'unicité, mais il peut ne pas y avoir de point fixe : $x \\mapsto \\frac{x}{2}$ sur $]0 ; 1]$. Une contraction n'est pas toujours bijective : une application constante est contractante."
    },
    {
      "id": "L3-BAN-2",
      "tier": 2,
      "type": "mcq",
      "title": "Espace de Banach",
      "skill": "Reconnaître un espace complet",
      "statement": "Lequel des espaces vectoriels normés suivants est un espace de Banach ?",
      "options": [
        "$\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\|f\\|_\\infty = \\sup_{[0 ; 1]} |f|$",
        "$\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\|f\\|_1 = \\int_0^1 |f(t)|\\,dt$",
        "$\\mathbb{R}[X]$ muni de $\\|P\\|_\\infty = \\sup_{[0 ; 1]} |P|$",
        "L'espace des suites réelles nulles à partir d'un certain rang, muni de $\\|u\\|_\\infty = \\sup_n |u_n|$"
      ],
      "correctIndex": 0,
      "answer": "$\\mathcal{C}([0 ; 1], \\mathbb{R})$ muni de $\\|f\\|_\\infty = \\sup_{[0 ; 1]} |f|$",
      "hint1": "Un espace est de Banach si toute suite de Cauchy y converge ; pour montrer qu'il ne l'est pas, exhibe une suite de Cauchy dont la limite sort de l'espace.",
      "hint2": "Pense aux sommes partielles de $\\sum \\frac{X^k}{k!}$ dans $\\mathbb{R}[X]$, et aux suites $(1, \\frac{1}{2}, \\dots, \\frac{1}{n}, 0, 0, \\dots)$.",
      "solution": "Une suite de Cauchy pour $\\|\\cdot\\|_\\infty$ converge uniformément, et une limite uniforme de fonctions continues est continue : $(\\mathcal{C}([0 ; 1]), \\|\\cdot\\|_\\infty)$ est complet. Les trois autres ne le sont pas : des fonctions continues affines par morceaux approchant une fonction en escalier forment une suite de Cauchy pour $\\|\\cdot\\|_1$ sans limite continue ; les sommes partielles de $\\sum \\frac{X^k}{k!}$ convergent uniformément sur $[0 ; 1]$ vers $e^x$, qui n'est pas polynomiale ; les suites $(1, \\frac{1}{2}, \\dots, \\frac{1}{n}, 0, \\dots)$ convergent vers $\\left(\\frac{1}{k}\\right)_{k \\geq 1}$, qui n'est pas nulle à partir d'un certain rang."
    },
    {
      "id": "L3-BAN-3",
      "tier": 3,
      "type": "mcq",
      "title": "Un espace vectoriel normé non complet",
      "skill": "Montrer qu'un espace normé n'est pas complet",
      "statement": "On munit $E = \\mathcal{C}([0 ; 1], \\mathbb{R})$ de la norme $\\|f\\|_1 = \\int_0^1 |f(t)|\\,dt$. L'espace $(E, \\|\\cdot\\|_1)$ est-il un espace de Banach ?",
      "options": [
        "Non : une suite de fonctions continues qui approche une fonction échelon est de Cauchy pour $\\|\\cdot\\|_1$ mais n'a pas de limite continue",
        "Oui : $\\mathcal{C}([0 ; 1], \\mathbb{R})$ est complet pour toute norme",
        "Oui : car $[0 ; 1]$ est compact",
        "Non : car $\\|\\cdot\\|_1$ n'est pas une norme sur $E$"
      ],
      "correctIndex": 0,
      "answer": "Non : une suite de fonctions continues qui approche une fonction échelon est de Cauchy pour $\\|\\cdot\\|_1$ mais n'a pas de limite continue",
      "hint1": "Pense, pour $n \\ge 2$, à $f_n$ valant $0$ sur $[0 ; \\frac12]$, $1$ sur $[\\frac12 + \\frac1n ; 1]$ et affine entre les deux.",
      "hint2": "Majore $\\|f_n - f_m\\|_1$ par l'aire d'un petit triangle, puis montre qu'une limite continue $f$ devrait valoir $0$ sur $[0 ; \\frac12]$ et $1$ sur $]\\frac12 ; 1]$.",
      "solution": "Pour $n \\ge 2$, soit $f_n$ nulle sur $[0 ; \\frac12]$, égale à $1$ sur $[\\frac12 + \\frac1n ; 1]$ et affine sur $[\\frac12 ; \\frac12 + \\frac1n]$. Pour $m \\ge n$, $f_n$ et $f_m$ ne diffèrent que sur $[\\frac12 ; \\frac12 + \\frac1n]$, où $|f_n - f_m| \\le 1$ : donc $\\|f_n - f_m\\|_1 \\le \\frac1n$, et la suite est de Cauchy.\nSi $f_n \\to f$ dans $(E, \\|\\cdot\\|_1)$ avec $f$ continue, alors $\\int_0^{1/2} |f| \\le \\|f_n - f\\|_1 \\to 0$, donc $f = 0$ sur $[0 ; \\frac12]$ ; et pour tout $a > \\frac12$, $\\int_a^1 |f - 1| \\le \\|f_n - f\\|_1$ dès que $\\frac12 + \\frac1n \\le a$, donc $f = 1$ sur $]\\frac12 ; 1]$. C'est incompatible avec la continuité de $f$ en $\\frac12$.\nConclusion : $(E, \\|\\cdot\\|_1)$ n'est pas complet (son complété est $L^1([0 ; 1])$). En revanche, $(E, \\|\\cdot\\|_\\infty)$ est un Banach : la complétude dépend de la norme, ce qui n'est pas contradictoire car en dimension infinie les normes ne sont pas toutes équivalentes."
    },
    {
      "id": "L3-BAN-4",
      "tier": 4,
      "type": "mcq",
      "title": "Théorème de Baire",
      "skill": "Appliquer le théorème de Baire",
      "statement": "Pourquoi l'espace $\\mathbb{R}[X]$, muni de n'importe quelle norme, n'est-il jamais un espace de Banach ?",
      "options": [
        "Il est réunion dénombrable des sous-espaces $\\mathbb{R}_n[X]$, fermés et d'intérieur vide, ce que le théorème de Baire interdit dans un espace complet",
        "Parce qu'il est de dimension infinie, et qu'aucun espace vectoriel normé de dimension infinie n'est complet",
        "Parce que $\\|P\\|_\\infty = \\sup_{[0 ; 1]} |P|$ n'est pas une norme sur $\\mathbb{R}[X]$",
        "L'affirmation est fausse : il est complet pour la norme somme des valeurs absolues des coefficients"
      ],
      "correctIndex": 0,
      "answer": "Il est réunion dénombrable des sous-espaces $\\mathbb{R}_n[X]$, fermés et d'intérieur vide, ce que le théorème de Baire interdit dans un espace complet",
      "hint1": "Théorème de Baire : dans un espace complet, une réunion dénombrable de fermés d'intérieur vide est d'intérieur vide.",
      "hint2": "Les $\\mathbb{R}_n[X]$ sont de dimension finie, donc fermés ; un sous-espace strict ne contient aucune boule.",
      "solution": "$\\mathbb{R}[X] = \\bigcup_{n \\geq 0} \\mathbb{R}_n[X]$. Chaque $\\mathbb{R}_n[X]$ est de dimension finie, donc complet et fermé ; c'est un sous-espace strict, donc d'intérieur vide (un sous-espace qui contient une boule contient tout l'espace, par homothétie). Si $\\mathbb{R}[X]$ était complet, le théorème de Baire rendrait cette réunion d'intérieur vide, alors qu'elle est l'espace entier. L'argument vaut pour toute norme, alors que $\\mathcal{C}([0 ; 1])$ muni de $\\|\\cdot\\|_\\infty$, de dimension infinie, est complet."
    }
  ],
  "L3-CMP": [
    {
      "id": "L3-CMP-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème de Heine-Borel en dimension finie",
      "skill": "Caractériser les compacts de $\\mathbb{R}^n$",
      "statement": "Dans l'espace euclidien $\\mathbb{R}^n$ muni de sa topologie usuelle, une partie $K$ est compacte si et seulement si elle est :",
      "options": [
        "Fermée et bornée",
        "Ouverte et bornée",
        "Fermée et convexe",
        "Bornée"
      ],
      "correctIndex": 0,
      "answer": "Fermée et bornée",
      "hint1": "C'est le théorème de Heine-Borel, valable en dimension finie.",
      "hint2": "Attention : cette équivalence est fausse en dimension infinie d'après le théorème de Riesz !",
      "solution": "**Une partie compacte est fermée et bornée.** C'est vrai dans tout espace métrique. Si $K$ n'était pas bornée, on trouverait $x_n \\in K$ avec $\\|x_n\\| \\ge n$, et aucune sous-suite ne convergerait. Si $x_n \\in K$ et $x_n \\to x$, une sous-suite converge dans $K$, vers $x$ par unicité de la limite : $x \\in K$, donc $K$ est fermée.\n\n**Réciproque dans $\\mathbb{R}^n$.** Soit $(x_k)$ une suite de $K$, fermée et bornée. Les premières coordonnées forment une suite réelle bornée : on en extrait une sous-suite convergente (Bolzano-Weierstrass). On recommence avec la deuxième coordonnée, puis les suivantes. Après $n$ extractions, on a une sous-suite qui converge dans $\\mathbb{R}^n$. Sa limite est dans $K$, car $K$ est fermée.\n\n**Les autres propositions.** $]0 ; 1[$ est bornée et ouverte, mais pas compacte. $\\mathbb{R}$ est fermé et convexe, mais pas compact.\n\nEn dimension infinie, la boule unité fermée est fermée et bornée, mais jamais compacte (théorème de Riesz)."
    },
    {
      "id": "L3-CMP-2",
      "tier": 2,
      "type": "mcq",
      "title": "Théorème de Heine et continuité uniforme",
      "skill": "Déduire la continuité uniforme sur un compact",
      "statement": "Parmi les fonctions suivantes, laquelle est uniformément continue sur l'ensemble indiqué ?",
      "options": [
        "$x \\mapsto \\sqrt{x}$ sur $[0 ; 1]$",
        "$x \\mapsto x^2$ sur $\\mathbb{R}$",
        "$x \\mapsto \\frac{1}{x}$ sur $]0 ; 1]$",
        "$x \\mapsto \\sin\\left(\\frac{1}{x}\\right)$ sur $]0 ; 1]$"
      ],
      "correctIndex": 0,
      "answer": "$x \\mapsto \\sqrt{x}$ sur $[0 ; 1]$",
      "hint1": "Le théorème de Heine s'applique à une fonction continue sur un compact. Lequel des quatre ensembles est compact ?",
      "hint2": "Pour les trois autres, cherche deux suites $(x_n)$ et $(y_n)$ avec $|x_n - y_n| \\to 0$ mais $|f(x_n) - f(y_n)|$ qui ne tend pas vers $0$.",
      "solution": "$[0 ; 1]$ est fermé et borné, donc compact, et $\\sqrt{\\cdot}$ y est continue : par le théorème de Heine, elle est uniformément continue (sans être lipschitzienne, à cause de la tangente verticale en $0$). Les trois autres ne le sont pas : pour $x^2$, $x_n = n + \\frac{1}{n}$ et $y_n = n$ donnent $x_n^2 - y_n^2 = 2 + \\frac{1}{n^2} \\geq 2$ ; pour $\\frac{1}{x}$, $x_n = \\frac{1}{n}$ et $y_n = \\frac{1}{2n}$ donnent $|f(x_n) - f(y_n)| = n$ ; pour $\\sin\\left(\\frac{1}{x}\\right)$, $x_n = \\frac{1}{2n\\pi}$ et $y_n = \\frac{1}{2n\\pi + \\pi/2}$ donnent $|f(x_n) - f(y_n)| = 1$. Dans chaque cas $|x_n - y_n| \\to 0$ : les ensembles $\\mathbb{R}$ et $]0 ; 1]$ ne sont pas compacts et Heine ne s'applique pas."
    },
    {
      "id": "L3-CMP-3",
      "tier": 3,
      "type": "mcq",
      "title": "Propriété de Bolzano-Weierstrass",
      "skill": "Caractériser la compacité séquentielle",
      "statement": "Dans $\\mathbb{R}$, on considère $L = \\left\\{\\frac{1}{n} : n \\geq 1\\right\\}$ et $K = L \\cup \\{0\\}$. Quelle affirmation est vraie ?",
      "options": [
        "$K$ est compact, mais pas $L$ : la suite $\\left(\\frac{1}{n}\\right)$ n'a aucune sous-suite convergeant dans $L$",
        "$K$ et $L$ sont tous deux compacts, car ils sont bornés",
        "$L$ est compact, mais pas $K$",
        "Ni $K$ ni $L$ n'est compact, car ils sont infinis"
      ],
      "correctIndex": 0,
      "answer": "$K$ est compact, mais pas $L$ : la suite $\\left(\\frac{1}{n}\\right)$ n'a aucune sous-suite convergeant dans $L$",
      "hint1": "Dans un espace métrique, $K$ est compact si et seulement si toute suite de $K$ admet une sous-suite convergeant dans $K$ (Bolzano-Weierstrass).",
      "hint2": "Vers quoi converge toute sous-suite de $\\left(\\frac{1}{n}\\right)$ ? Ce point appartient-il à $L$ ? à $K$ ?",
      "solution": "Toute sous-suite de $\\left(\\frac{1}{n}\\right)$ converge vers $0$, qui n'est pas dans $L$ : $L$ ne vérifie pas la propriété de Bolzano-Weierstrass, il n'est pas compact (bien que borné). Pour $K$ : une suite de $K$ prend soit une infinité de fois une même valeur (sous-suite constante, donc convergente dans $K$), soit une infinité de valeurs distinctes $\\frac{1}{n_k}$ avec $n_k \\to +\\infty$ quitte à extraire, d'où une sous-suite qui tend vers $0 \\in K$. Donc $K$ est compact (c'est aussi un fermé borné de $\\mathbb{R}$). Être infini n'empêche pas d'être compact."
    },
    {
      "id": "L3-CMP-4",
      "tier": 4,
      "type": "mcq",
      "title": "Connexité et TVI généralisé",
      "skill": "Comprendre l'image continue d'un espace connexe",
      "statement": "Laquelle des parties suivantes de $\\mathbb{R}$ peut être l'image $f(\\mathbb{R}^2)$ d'une application continue $f : \\mathbb{R}^2 \\to \\mathbb{R}$ ?",
      "options": [
        "$]0 ; 1]$",
        "$\\{0 ; 1\\}$",
        "$[0 ; 1] \\cup [2 ; 3]$",
        "$\\mathbb{Z}$"
      ],
      "correctIndex": 0,
      "answer": "$]0 ; 1]$",
      "hint1": "$\\mathbb{R}^2$ est connexe (et même connexe par arcs), et l'image continue d'un connexe est connexe.",
      "hint2": "Les parties connexes de $\\mathbb{R}$ sont les intervalles. Pour l'intervalle proposé, cherche une fonction explicite, par exemple de la forme $\\frac{1}{1 + \\dots}$.",
      "solution": "$\\mathbb{R}^2$ est connexe, donc $f(\\mathbb{R}^2)$ est une partie connexe de $\\mathbb{R}$, c'est-à-dire un intervalle. $\\{0 ; 1\\}$, $[0 ; 1] \\cup [2 ; 3]$ et $\\mathbb{Z}$ ne sont pas des intervalles : ils sont exclus. En revanche $]0 ; 1]$ est atteint : $f(x, y) = \\frac{1}{1 + x^2 + y^2}$ est continue, vaut $1$ en $(0, 0)$, prend des valeurs strictement positives, et tend vers $0$ quand $x \\to +\\infty$ ; par le théorème des valeurs intermédiaires sur $t \\mapsto f(t, 0)$, son image est exactement $]0 ; 1]$."
    }
  ],
  "L3-SDF": [
    {
      "id": "L3-SDF-1",
      "tier": 1,
      "type": "mcq",
      "title": "Convergence simple vs uniforme",
      "skill": "Distinguer les modes de convergence d'une suite de fonctions",
      "statement": "Soit la suite de fonctions $f_n(x) = x^n$ définies sur $[0 ; 1]$. Quelle affirmation est exacte ?",
      "options": [
        "$(f_n)$ converge simplement sur $[0 ; 1]$, mais pas uniformément car la limite est discontinue",
        "$(f_n)$ converge uniformément sur $[0 ; 1]$ vers la fonction nulle",
        "$(f_n)$ converge normalement sur $[0 ; 1]$",
        "$(f_n)$ ne converge simplement en aucun point de $[0 ; 1]$"
      ],
      "correctIndex": 0,
      "answer": "$(f_n)$ converge simplement sur $[0 ; 1]$, mais pas uniformément car la limite est discontinue",
      "hint1": "Calcule la limite simple pour $x \\in [0 ; 1[$ puis pour $x = 1$.",
      "hint2": "Si la convergence était uniforme, la limite d'une suite de fonctions continues serait continue.",
      "solution": "La limite simple est $f(x) = 0$ si $x \\in [0 ; 1[$ et $f(1) = 1$. Comme les $f_n$ sont continues et la limite $f$ est discontinue en 1, la convergence ne peut pas être uniforme sur $[0 ; 1]$."
    },
    {
      "id": "L3-SDF-2",
      "tier": 2,
      "type": "mcq",
      "title": "Critère de convergence normale",
      "skill": "Montrer la convergence normale d'une série de fonctions",
      "statement": "La série de fonctions $\\sum_{n=1}^\\infty \\frac{\\cos(nx)}{n^2}$ converge-t-elle normalement sur $\\mathbb{R}$ ?",
      "options": [
        "Oui, car $\\|u_n\\|_\\infty = \\frac{1}{n^2}$ et $\\sum \\frac{1}{n^2}$ converge (Riemann $\\alpha=2$)",
        "Non, elle converge seulement simplement",
        "Non, le cosinus oscille donc la série diverge",
        "Oui, mais uniquement sur $[-1 ; 1]$"
      ],
      "correctIndex": 0,
      "answer": "Oui, car $\\|u_n\\|_\\infty = \\frac{1}{n^2}$ et $\\sum \\frac{1}{n^2}$ converge (Riemann $\\alpha=2$)",
      "hint1": "Majore $|u_n(x)|$ indépendamment de $x$.",
      "hint2": "$|\\cos(nx)| \\le 1$ pour tout $x \\in \\mathbb{R}$.",
      "solution": "Pour tout $x \\in \\mathbb{R}$, $|u_n(x)| \\le \\frac{1}{n^2}$, donc $\\|u_n\\|_\\infty = \\frac{1}{n^2}$. Comme la série de Riemann $\\sum \\frac{1}{n^2}$ converge ($\\alpha = 2 > 1$), la série converge normalement sur $\\mathbb{R}$."
    },
    {
      "id": "L3-SDF-3",
      "tier": 3,
      "type": "mcq",
      "title": "Continuité de la somme d'une série de fonctions",
      "skill": "Utiliser la continuité de la somme pour exclure la convergence uniforme",
      "statement": "On considère la série de fonctions continues $\\sum_{n \\geq 0} x^n(1 - x)$ sur $[0 ; 1]$. Que peut-on affirmer ?",
      "options": [
        "Sa somme vaut $1$ sur $[0 ; 1[$ et $0$ en $1$ : elle n'est pas continue, donc la convergence n'est pas uniforme sur $[0 ; 1]$",
        "Elle converge uniformément sur $[0 ; 1]$, donc sa somme est continue",
        "Elle diverge en $x = 1$",
        "Sa somme vaut $\\frac{1}{1 - x}$ sur $[0 ; 1[$"
      ],
      "correctIndex": 0,
      "answer": "Sa somme vaut $1$ sur $[0 ; 1[$ et $0$ en $1$ : elle n'est pas continue, donc la convergence n'est pas uniforme sur $[0 ; 1]$",
      "hint1": "Calcule la somme : pour $x \\in [0 ; 1[$, c'est une série géométrique ; traite $x = 1$ à part.",
      "hint2": "Pour $x \\in [0 ; 1[$, $(1 - x)\\sum_{n \\geq 0} x^n = (1 - x) \\times \\frac{1}{1 - x}$. Une limite uniforme de fonctions continues est continue : conclus.",
      "solution": "Pour $x \\in [0 ; 1[$, $\\sum_{n \\geq 0} x^n(1 - x) = (1 - x) \\times \\frac{1}{1 - x} = 1$ ; en $x = 1$, tous les termes sont nuls et la somme vaut $0$. La somme est donc discontinue en $1$. Si la convergence était uniforme sur $[0 ; 1]$, la somme de cette série de fonctions continues serait continue : la convergence n'est pas uniforme (elle l'est en revanche sur tout segment $[0 ; a]$ avec $a < 1$)."
    },
    {
      "id": "L3-SDF-4",
      "tier": 4,
      "type": "mcq",
      "title": "Dérivation terme à terme",
      "skill": "Justifier une dérivation terme à terme",
      "statement": "Soit $S(x) = \\sum_{n \\geq 1} \\frac{\\sin(nx)}{n^3}$ pour $x \\in \\mathbb{R}$. Que peut-on affirmer ?",
      "options": [
        "$S$ est de classe $\\mathcal{C}^1$ et $S'(x) = \\sum_{n \\geq 1} \\frac{\\cos(nx)}{n^2}$",
        "On ne peut pas dériver terme à terme, car $\\sum \\frac{\\cos(nx)}{n^2}$ ne converge pas uniformément sur $\\mathbb{R}$",
        "$S$ est de classe $\\mathcal{C}^1$ et $S'(x) = \\sum_{n \\geq 1} \\frac{\\cos(nx)}{n^3}$",
        "$S$ est de classe $\\mathcal{C}^1$ et $S'(0) = 0$"
      ],
      "correctIndex": 0,
      "answer": "$S$ est de classe $\\mathcal{C}^1$ et $S'(x) = \\sum_{n \\geq 1} \\frac{\\cos(nx)}{n^2}$",
      "hint1": "Théorème : si $\\sum u_n$ converge en un point et si $\\sum u_n'$ converge uniformément sur $I$, alors la somme est $\\mathcal{C}^1$ et se dérive terme à terme.",
      "hint2": "$|u_n'(x)| = \\frac{|\\cos(nx)|}{n^2} \\leq \\frac{1}{n^2}$ : quelle convergence obtiens-tu pour $\\sum u_n'$ ?",
      "solution": "Les $u_n(x) = \\frac{\\sin(nx)}{n^3}$ sont $\\mathcal{C}^1$, $\\sum u_n$ converge (normalement) et $|u_n'(x)| = \\frac{|\\cos(nx)|}{n^2} \\leq \\frac{1}{n^2}$ : $\\sum u_n'$ converge normalement, donc uniformément, sur $\\mathbb{R}$. Ainsi $S$ est $\\mathcal{C}^1$ et $S'(x) = \\sum_{n \\geq 1} \\frac{\\cos(nx)}{n^2}$. En particulier $S'(0) = \\sum_{n \\geq 1} \\frac{1}{n^2} = \\frac{\\pi^2}{6} \\neq 0$."
    }
  ],
  "L3-SER": [
    {
      "id": "L3-SER-1",
      "tier": 1,
      "type": "exact",
      "title": "Rayon de convergence par la règle de d'Alembert",
      "skill": "Calculer le rayon de convergence d'une série entière",
      "statement": "Calculer le rayon de convergence $R$ de la série entière $\\sum_{n=1}^\\infty \\frac{n}{3^n} z^n$.\n\n*Écrire un nombre, ou +inf si le rayon est infini.*",
      "answer": "3",
      "placeholder": "Un nombre",
      "hint1": "Calcule le rapport $|a_{n+1}/a_n|$ avec $a_n = \\frac{n}{3^n}$.",
      "hint2": "$\\frac{a_{n+1}}{a_n} = \\frac{n+1}{3^{n+1}} \\frac{3^n}{n} = \\frac{n+1}{3n} \\to \\frac{1}{3}$. Comment en déduit-on le rayon ?",
      "solution": "On pose $a_n = \\frac{n}{3^n}$. Alors $\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{n+1}{n} \\cdot \\frac{1}{3} \\xrightarrow[n\\to+\\infty]{} \\frac{1}{3} = \\ell$. Par la règle de d'Alembert, le rayon de convergence est $R = \\frac{1}{\\ell} = 3$."
    },
    {
      "id": "L3-SER-2",
      "tier": 2,
      "type": "exact",
      "title": "Développement en série entière géométrique",
      "skill": "Déterminer la somme d'une série entière géométrique dérivée",
      "statement": "On considère la série entière $\\sum_{n=1}^\\infty n x^{n-1}$, de rayon de convergence $1$. Exprimer sa somme sans signe $\\sum$ pour $x \\in ]-1 ; 1[$, puis **donner sa valeur en $x = \\frac{3}{5}$**.\n\n*Entier, décimal ou fraction irréductible.*",
      "answer": "25/4",
      "placeholder": "Ex. : 8/3",
      "hint1": "Remarque que $n x^{n-1} = (x^n)'$.",
      "hint2": "Dérive terme à terme la série géométrique $\\sum_{n=0}^\\infty x^n = \\frac{1}{1-x}$.",
      "solution": "Sur $]-1 ; 1[$, $\\sum_{n=0}^\\infty x^n = \\frac{1}{1-x}$. Par dérivation terme à terme d'une série entière sur son disque ouvert de convergence : $\\sum_{n=1}^\\infty n x^{n-1} = \\left(\\frac{1}{1-x}\\right)' = \\frac{1}{(1-x)^2}$. En $x = \\frac{3}{5}$, $1 - x = \\frac{2}{5}$ et la somme vaut $\\left(\\frac{5}{2}\\right)^2 = \\frac{25}{4}$."
    },
    {
      "id": "L3-SER-3",
      "tier": 3,
      "type": "mcq",
      "title": "Théorème de la limite radiale d'Abel",
      "skill": "Calculer la somme d'une série numérique avec le théorème d'Abel",
      "statement": "Pour $x \\in ]-1 ; 1[$, $\\ln(1 + x) = \\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n} x^n$ (rayon de convergence $1$). Qu'apporte le théorème radial d'Abel ?",
      "options": [
        "$\\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n} = \\ln 2$",
        "$\\sum_{n \\geq 1} \\frac{1}{n} = \\ln 2$",
        "$\\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n} = -\\ln 2$",
        "Rien, car la série $\\sum \\frac{(-1)^{n+1}}{n}$ ne converge pas absolument"
      ],
      "correctIndex": 0,
      "answer": "$\\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n} = \\ln 2$",
      "hint1": "Le théorème d'Abel demande seulement la convergence de $\\sum a_n$ ; il donne alors $\\lim_{x \\to 1^-} \\sum a_n x^n = \\sum a_n$.",
      "hint2": "$\\sum \\frac{(-1)^{n+1}}{n}$ converge par le critère des séries alternées, et $\\ln(1 + x) \\to \\ln 2$ quand $x \\to 1^-$.",
      "solution": "La série $\\sum \\frac{(-1)^{n+1}}{n}$ converge (critère des séries alternées), sans converger absolument : cela suffit pour appliquer le théorème d'Abel. Il donne $\\sum_{n \\geq 1} \\frac{(-1)^{n+1}}{n} = \\lim_{x \\to 1^-} \\ln(1 + x) = \\ln 2$. La série harmonique $\\sum \\frac{1}{n}$, elle, diverge."
    },
    {
      "id": "L3-SER-4",
      "tier": 4,
      "type": "exact",
      "title": "Produit de Cauchy de deux séries entières",
      "skill": "Calculer les coefficients d'un produit de Cauchy",
      "statement": "Les séries entières $\\sum_{n \\geq 0} x^n$ et $\\sum_{n \\geq 0} (-1)^n x^n$ ont pour rayon $1$. On note $\\sum_{n \\geq 0} c_n x^n$ leur produit de Cauchy. **Calculer $c_{10}$ et $c_{11}$.**\n\n*Écrire le couple, par exemple (4 ; -2).*",
      "answer": "(1;0)",
      "placeholder": "(… ; …)",
      "hint1": "Produit de Cauchy : $c_n = \\sum_{k=0}^n a_k b_{n-k}$.",
      "hint2": "Ici $c_n = \\sum_{k=0}^n (-1)^{n-k}$, somme alternée de $n + 1$ termes égaux à $\\pm 1$ ; tu peux contrôler avec $\\frac{1}{1 - x} \\times \\frac{1}{1 + x}$.",
      "solution": "$c_n = \\sum_{k=0}^n 1 \\times (-1)^{n-k}$ : les termes valent alternativement $1$ et $-1$, en commençant et en finissant par $(-1)^n$ et $1$. La somme vaut $1$ si $n + 1$ est impair, c'est-à-dire si $n$ est pair, et $0$ sinon. Donc $c_{10} = 1$ et $c_{11} = 0$. On retrouve $\\frac{1}{1 - x} \\times \\frac{1}{1 + x} = \\frac{1}{1 - x^2} = \\sum_{p \\geq 0} x^{2p}$ pour $|x| < 1$."
    }
  ],
  "L3-FOU": [
    {
      "id": "L3-FOU-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème de Dirichlet pour les séries de Fourier",
      "skill": "Convergence ponctuelle de la série de Fourier",
      "statement": "Soit $f$ une fonction $2\\pi$-périodique, continue par morceaux et de classe $\\mathcal{C}^1$ par morceaux. Vers quoi converge sa série de Fourier en tout point $x$ ?",
      "options": [
        "$\\frac{f(x^+) + f(x^-)}{2}$",
        "$f'(x)$",
        "$0$",
        "$\\int_{-\\pi}^\\pi f(t) dt$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{f(x^+) + f(x^-)}{2}$",
      "hint1": "En un point où $f$ est continue, la série de Fourier converge vers $f(x)$ : quelles options redonnent bien $f(x)$ dans ce cas ?",
      "hint2": "Teste sur le créneau impair ($f = -1$ sur $]-\\pi ; 0[$, $f = 1$ sur $]0 ; \\pi[$) : sa série de Fourier ne contient que des sinus. Que vaut-elle en $x = 0$ ?",
      "solution": "D'après le théorème de Dirichlet, sous ces hypothèses de régularité, la série de Fourier converge en tout point $x$ vers la moyenne des limites à droite et à gauche : $\\frac{f(x^+) + f(x^-)}{2}$. En un point où $f$ est continue, les deux limites sont égales à $f(x)$ : la série converge vers $f(x)$. En un point de saut, elle converge vers le milieu du saut, même si $f(x)$ a une autre valeur. Pour le créneau impair, la somme vaut donc $0$ en $x = 0$, ce que l'on voit directement : tous les sinus y sont nuls."
    },
    {
      "id": "L3-FOU-2",
      "tier": 2,
      "type": "exact",
      "title": "Coefficients de Fourier d'une fonction paire",
      "skill": "Exploiter la parité pour calculer des coefficients de Fourier",
      "statement": "Soit $f$ la fonction $2\\pi$-périodique telle que $f(t) = t^2$ sur $[-\\pi ; \\pi]$. On pose $a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\cos(nt)\\,dt$ et $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\sin(nt)\\,dt$. **Calculer $a_2$, $a_3$ et $b_3$.**\n\n*Écrire le triplet dans cet ordre, par exemple (2 ; -1/5 ; 3).*",
      "answer": "(1;-4/9;0)",
      "placeholder": "(… ; … ; …)",
      "hint1": "$f$ est paire, donc $t \\mapsto f(t)\\sin(nt)$ est impaire et son intégrale sur $[-\\pi ; \\pi]$ est nulle ; pour $a_n$, utilise la parité puis intègre par parties.",
      "hint2": "$a_n = \\frac{2}{\\pi}\\int_0^\\pi t^2\\cos(nt)\\,dt$ ; une première intégration par parties donne $-\\frac{2}{n}\\int_0^\\pi t\\sin(nt)\\,dt$ pour l'intégrale.",
      "solution": "$f$ est paire, donc $b_n = 0$. Ensuite $\\int_0^\\pi t^2\\cos(nt)\\,dt = -\\frac{2}{n}\\int_0^\\pi t\\sin(nt)\\,dt$ et $\\int_0^\\pi t\\sin(nt)\\,dt = \\left[-\\frac{t\\cos(nt)}{n}\\right]_0^\\pi + \\frac{1}{n}\\int_0^\\pi \\cos(nt)\\,dt = -\\frac{\\pi(-1)^n}{n}$. D'où $a_n = \\frac{2}{\\pi} \\times \\frac{2\\pi(-1)^n}{n^2} = \\frac{4(-1)^n}{n^2}$. Pour $n = 2$, $a_2 = \\frac{4}{4} = 1$. Pour $n = 3$, $a_3 = -\\frac{4}{9}$ et $b_3 = 0$."
    },
    {
      "id": "L3-FOU-3",
      "tier": 3,
      "type": "mcq",
      "title": "Formule de Parseval pour séries de Fourier",
      "skill": "Calculer la somme de séries d'inverses de carrés via Parseval",
      "statement": "Soit $f$ réelle, $2\\pi$-périodique et continue par morceaux. On pose, pour $n \\ge 0$, $a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\cos(nt)\\,dt$ et, pour $n \\ge 1$, $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(t)\\sin(nt)\\,dt$. Attention : avec cette convention, $a_0$ est le double de la moyenne de $f$, alors que dans le cours $a_0$ désigne la moyenne. L'égalité de Parseval s'écrit :",
      "options": [
        "$\\frac{1}{2\\pi} \\int_{-\\pi}^\\pi |f(t)|^2 dt = \\frac{a_0^2}{4} + \\frac{1}{2} \\sum_{n=1}^\\infty (a_n^2 + b_n^2)$",
        "$\\int_{-\\pi}^\\pi |f(t)|^2 dt = \\sum_{n=1}^\\infty a_n b_n$",
        "$\\frac{1}{2\\pi} \\int_{-\\pi}^\\pi |f(t)|^2 dt = a_0^2 + \\frac{1}{2} \\sum_{n=1}^\\infty (a_n^2 + b_n^2)$",
        "$\\sum (a_n + b_n) = 0$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{1}{2\\pi} \\int_{-\\pi}^\\pi |f(t)|^2 dt = \\frac{a_0^2}{4} + \\frac{1}{2} \\sum_{n=1}^\\infty (a_n^2 + b_n^2)$",
      "hint1": "Teste avec $f(t) = \\cos t$ (donc $a_1 = 1$, tous les autres coefficients nuls) : calcule $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} \\cos^2 t\\,dt$ et compare aux options.",
      "hint2": "Teste aussi $f = 1$ : ici $a_0 = 2$ et le membre de gauche vaut $1$. Quelle formule redonne $1$ ?",
      "solution": "La formule de Parseval assure l'égalité des normes $L^2$ et $\\ell^2$ : $\\frac{1}{2\\pi}\\int_{-\\pi}^\\pi |f(t)|^2 dt = \\frac{a_0^2}{4} + \\frac{1}{2}\\sum_{n=1}^\\infty (a_n^2 + b_n^2)$. Si $a_0$ désigne la moyenne de $f$, comme dans le cours, le premier terme s'écrit $a_0^2$. **Vérification.** Les fonctions $1$, $\\cos(nt)$ et $\\sin(nt)$ sont orthogonales pour le produit scalaire $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} fg$. La constante $1$ a pour norme au carré $1$, et chaque cosinus ou sinus a pour norme au carré $\\frac{1}{2}$ : c'est l'origine du facteur $\\frac{1}{2}$. Comme $f$ a pour terme constant $\\frac{a_0}{2}$, celui-ci contribue pour $\\frac{a_0^2}{4}$. Avec $f = 1$, $a_0 = 2$ et les deux membres valent bien $1$."
    },
    {
      "id": "L3-FOU-4",
      "tier": 4,
      "type": "exact",
      "title": "Lemme de Riemann-Lebesgue",
      "skill": "Appliquer le lemme de Riemann-Lebesgue à une fonction intégrable non bornée",
      "statement": "Calculer $\\lim_{n \\to +\\infty} \\int_{-\\pi}^{\\pi} \\frac{\\cos(nt)}{\\sqrt{|t|}}\\,dt$.\n\n*Écrire un nombre, ou +inf.*",
      "answer": "0",
      "placeholder": "Un nombre",
      "hint1": "Lemme de Riemann-Lebesgue : pour $f$ intégrable sur $[-\\pi ; \\pi]$, $\\int_{-\\pi}^{\\pi} f(t)\\cos(nt)\\,dt \\to 0$.",
      "hint2": "Vérifie que $t \\mapsto \\frac{1}{\\sqrt{|t|}}$ est intégrable sur $[-\\pi ; \\pi]$ : calcule $\\int_0^\\pi t^{-1/2}\\,dt$.",
      "solution": "$\\int_0^\\pi t^{-1/2}\\,dt = 2\\sqrt{\\pi}$ est fini, donc $f(t) = |t|^{-1/2}$ est intégrable sur $[-\\pi ; \\pi]$ (d'intégrale $4\\sqrt{\\pi}$), bien qu'elle ne soit pas bornée. Le lemme de Riemann-Lebesgue s'applique : $\\int_{-\\pi}^{\\pi} f(t)\\cos(nt)\\,dt \\to 0$. La valeur $4\\sqrt{\\pi}$ est l'intégrale pour $n = 0$, pas la limite."
    }
  ],
  "L3-GPR": [
    {
      "id": "L3-GPR-1",
      "tier": 1,
      "type": "mcq",
      "title": "Coordonnées homogènes dans le plan projectif",
      "skill": "Manipuler les points du plan projectif $\\mathbb{P}^2(K)$",
      "statement": "Dans $\\mathbb{P}^2(\\mathbb{R})$, les coordonnées homogènes $(2 : 4 : 6)$ et $(1 : 2 : 3)$ représentent :",
      "options": [
        "Le même point projectif",
        "Deux points distincts",
        "Une droite projective",
        "Le point à l'infini uniquement"
      ],
      "correctIndex": 0,
      "answer": "Le même point projectif",
      "hint1": "Dans l'espace projectif, deux triplets non nuls proportionnels définissent la même droite vectorielle.",
      "hint2": "$(2, 4, 6) = 2(1, 2, 3)$.",
      "solution": "Les coordonnées homogènes sont définies à un scalaire non nul près : $(2 : 4 : 6) = 2 \\cdot (1 : 2 : 3) = (1 : 2 : 3)$. Il s'agit du même point projectif."
    },
    {
      "id": "L3-GPR-2",
      "tier": 2,
      "type": "exact",
      "title": "Intersection de deux droites projectives",
      "skill": "Calculer le point commun de deux droites du plan projectif",
      "statement": "Dans $\\mathbb{P}^2(\\mathbb{R})$, en coordonnées homogènes $[x : y : z]$, on considère les droites d'équations $x - 2y + 4z = 0$ et $2x + y - 7z = 0$. **Donner les coordonnées de leur point commun, en choisissant $z = 1$.**\n\n*Écrire un triplet, par exemple (5 ; -2 ; 1).*",
      "answer": "(2;3;1)",
      "placeholder": "(… ; … ; 1)",
      "hint1": "Deux droites distinctes de $\\mathbb{P}^2$ se coupent en exactement un point ; ses coordonnées forment un vecteur non nul orthogonal aux deux vecteurs de coefficients, par exemple leur produit vectoriel.",
      "hint2": "Calcule $(1, -2, 4) \\wedge (2, 1, -7)$ : la première coordonnée vaut $(-2) \\times (-7) - 4 \\times 1 = 10$. Divise ensuite par la troisième coordonnée.",
      "solution": "$(1, -2, 4) \\wedge (2, 1, -7) = (10, 15, 5)$, donc le point commun est $[10 : 15 : 5] = [2 : 3 : 1]$. Vérification : $2 - 6 + 4 = 0$ et $4 + 3 - 7 = 0$. Dans la carte affine $z = 1$, c'est le point $(2, 3)$. Les triplets $[1 : -2 : 4]$ et $[2 : 1 : -7]$ sont les coefficients des droites, pas des points de leur intersection."
    },
    {
      "id": "L3-GPR-3",
      "tier": 3,
      "type": "exact",
      "title": "Birapport de quatre points alignés",
      "skill": "Calculer le birapport $[A, B, C, D]$",
      "statement": "Pour quatre points d'abscisses respectives $a=0, b=1, c=2, d=3$, calculer le birapport $[a, b, c, d] = \\frac{c - a}{c - b} : \\frac{d - a}{d - b}$.\n\n*Entier, décimal ou fraction irréductible.*",
      "answer": "4/3",
      "placeholder": "Ex. : 5/2",
      "hint1": "$\\frac{c - a}{c - b} = \\frac{2 - 0}{2 - 1} = 2$.",
      "hint2": "Calcule de même $\\frac{d - a}{d - b} = \\frac{3 - 0}{3 - 1}$, puis divise le premier rapport par celui-ci.",
      "solution": "$[a, b, c, d] = \\frac{2 - 0}{2 - 1} / \\frac{3 - 0}{3 - 1} = \\frac{2}{1} / \\frac{3}{2} = \\frac{4}{3}$. Le birapport ne dépend pas du repère affine choisi sur la droite : quatre points régulièrement espacés ont toujours ce birapport."
    },
    {
      "id": "L3-GPR-4",
      "tier": 4,
      "type": "mcq",
      "title": "Théorème de Desargues",
      "skill": "Interpréter le théorème de Desargues dans le complété projectif",
      "statement": "Dans le plan affine réel, $A'B'C'$ est l'image du triangle $ABC$ par l'homothétie de centre $O$ et de rapport $2$, où $O$ n'est sur aucune des droites $(AB)$, $(BC)$, $(CA)$ ; les deux triangles sont donc en perspective depuis $O$. Où se coupent les côtés correspondants $(AB)$ et $(A'B')$, $(BC)$ et $(B'C')$, $(CA)$ et $(C'A')$ dans le plan projectif complété ?",
      "options": [
        "Sur la droite à l'infini : les côtés correspondants sont parallèles, et cette droite est l'axe de Desargues",
        "Tous en $O$",
        "Nulle part, si bien que le théorème de Desargues ne s'applique pas",
        "En trois points non alignés"
      ],
      "correctIndex": 0,
      "answer": "Sur la droite à l'infini : les côtés correspondants sont parallèles, et cette droite est l'axe de Desargues",
      "hint1": "Une homothétie transforme une droite en une droite parallèle ; dans le complété projectif, deux droites parallèles distinctes se coupent en un point de la droite à l'infini.",
      "hint2": "$(AB)$ et $(A'B')$ sont parallèles. Elles sont distinctes, car $O \\notin (AB)$ et le rapport $2$ est différent de $1$ : leur point commun est le point à l'infini de direction $\\overrightarrow{AB}$.",
      "solution": "$\\overrightarrow{A'B'} = 2\\overrightarrow{AB}$, et de même pour les autres côtés : les côtés correspondants sont parallèles. Ils sont distincts, car $O$ n'est sur aucun d'eux et le rapport est différent de $1$. Ils se coupent donc dans le complété projectif aux points à l'infini de directions $\\overrightarrow{AB}$, $\\overrightarrow{BC}$ et $\\overrightarrow{CA}$. Ces trois points sont sur la droite à l'infini, donc alignés, comme l'affirme le théorème de Desargues pour deux triangles en perspective depuis un point. Aucun des côtés ne passe par $O$ : ils ne se coupent pas en $O$."
    }
  ],
  "L3-GDF": [
    {
      "id": "L3-GDF-1",
      "tier": 1,
      "type": "exact",
      "title": "Sous-variété définie par submersion",
      "skill": "Théorème des sous-variétés implicites",
      "statement": "Soit $f : \\mathbb{R}^7 \\to \\mathbb{R}^3$ une application de classe $\\mathcal{C}^1$. On suppose que $M = f^{-1}(\\{0\\})$ n'est pas vide et que $0$ est une valeur régulière de $f$.\n\n**Quelle est la dimension de la sous-variété $M$ ?**",
      "answer": "4",
      "placeholder": "Un entier",
      "hint1": "Que dit l'hypothèse « $0$ est une valeur régulière » sur le rang de $df_x$, pour $x \\in M$ ?",
      "hint2": "$df_x$ est surjective et $T_x M = \\text{Ker}(df_x)$. Applique le théorème du rang.",
      "solution": "**Rang.** $0$ est une valeur régulière : pour tout $x \\in M$, $df_x : \\mathbb{R}^7 \\to \\mathbb{R}^3$ est surjective, donc de rang $3$.\n\n**Dimension.** $M$ est une sous-variété, et son espace tangent en $x$ est $T_x M = \\text{Ker}(df_x)$. D'après le théorème du rang, $\\dim T_x M = 7 - 3 = 4$. Donc $\\dim M = 4$.\n\n**Cas général.** Pour $f : \\mathbb{R}^n \\to \\mathbb{R}^p$, on obtient $\\dim M = n - p$ : chaque équation indépendante diminue la dimension de $1$.\n\n**Exemple.** La sphère de $\\mathbb{R}^3$ est donnée par une équation : sa dimension est $3 - 1 = 2$."
    },
    {
      "id": "L3-GDF-2",
      "tier": 2,
      "type": "exact",
      "title": "Espace tangent à la sphère unité",
      "skill": "Décrire le plan tangent à une sous-variété définie par une équation",
      "statement": "Soit $S^2 = \\{x \\in \\mathbb{R}^3 \\mid \\|x\\|^2 = 1\\}$ la sphère unité, et $x = \\left(\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$ un de ses points.\n\n**Pour quelle valeur de $t$ le vecteur $(2, t, 0)$ appartient-il au plan tangent $T_x S^2$ ?**",
      "answer": "-1",
      "placeholder": "Un nombre",
      "hint1": "La sphère est définie par l'équation $F(x) = 1$, avec $F(x) = \\|x\\|^2$. Son plan tangent en $x$ est le noyau de $dF_x$ : calcule $dF_x(v)$.",
      "hint2": "Écris $\\langle x, v \\rangle = 0$ avec $v = (2, t, 0)$ : c'est une équation du premier degré en $t$.",
      "solution": "**Plan tangent.** $S^2 = F^{-1}(\\{1\\})$ avec $F(x) = \\|x\\|^2$, et $dF_x(v) = 2\\langle x, v \\rangle$. Cette forme linéaire n'est pas nulle, donc $T_x S^2 = \\text{Ker}\\,dF_x = x^\\perp$.\n\n**Condition.** $\\langle x, (2, t, 0) \\rangle = \\frac{2}{3} + \\frac{2t}{3} = 0$ équivaut à $t = -1$.\n\n**Contrôle.** $1 \\times 2 + 2 \\times (-1) = 0$ : le vecteur $(2, -1, 0)$ est orthogonal à $3x = (1, 2, 2)$, qui est normal à la sphère."
    },
    {
      "id": "L3-GDF-3",
      "tier": 3,
      "type": "exact",
      "title": "Première forme fondamentale d'un cylindre",
      "skill": "Calculer la première forme fondamentale d'une surface paramétrée",
      "statement": "On paramètre le cylindre de révolution de rayon $5$ par $\\varphi(\\theta, z) = (5\\cos\\theta, 5\\sin\\theta, z)$. Sa première forme fondamentale s'écrit $I = E\\,d\\theta^2 + 2F\\,d\\theta\\,dz + G\\,dz^2$.\n\n**Calculer $E$, $F$ et $G$.**\n\n*Écrire le triplet $(E ; F ; G)$, par exemple (2 ; -1 ; 3).*",
      "answer": "(25;0;1)",
      "placeholder": "(E ; F ; G)",
      "hint1": "$E = \\|\\varphi_\\theta\\|^2$, $F = \\langle \\varphi_\\theta, \\varphi_z \\rangle$, $G = \\|\\varphi_z\\|^2$.",
      "hint2": "$\\varphi_\\theta = (-5\\sin\\theta, 5\\cos\\theta, 0)$ et $\\varphi_z = (0, 0, 1)$.",
      "solution": "**Dérivées partielles.** $\\varphi_\\theta = (-5\\sin\\theta, 5\\cos\\theta, 0)$ et $\\varphi_z = (0, 0, 1)$.\n\n**Coefficients.** $E = \\|\\varphi_\\theta\\|^2 = 25(\\sin^2\\theta + \\cos^2\\theta) = 25$, $F = \\langle \\varphi_\\theta, \\varphi_z \\rangle = 0$ et $G = \\|\\varphi_z\\|^2 = 1$. Donc $I = 25\\,d\\theta^2 + dz^2$.\n\n**Interprétation.** Avec $u = 5\\theta$, on obtient $I = du^2 + dz^2$ : c'est la métrique du plan. Le cylindre est donc localement isométrique au plan (on peut le « dérouler »), et sa courbure de Gauss est nulle, conformément au Theorema Egregium."
    },
    {
      "id": "L3-GDF-4",
      "tier": 4,
      "type": "mcq",
      "title": "Courbure de Gauss de la sphère et Theorema Egregium",
      "skill": "Calculer la courbure de Gauss d'une sphère et en tirer une conséquence",
      "statement": "Quelle est la courbure de Gauss $K$ de la sphère de rayon $3$ dans $\\mathbb{R}^3$, et qu'en déduit-on grâce au Theorema Egregium ?",
      "options": [
        "$K = \\frac{1}{9}$ en tout point ; aucune carte d'un ouvert de cette sphère dans le plan ne conserve les longueurs",
        "$K = \\frac{1}{3}$ en tout point ; aucune carte d'un ouvert de cette sphère dans le plan ne conserve les longueurs",
        "$K = 9$ en tout point ; une projection bien choisie conserve les longueurs",
        "$K = \\frac{1}{9}$ en tout point ; une projection bien choisie conserve les longueurs"
      ],
      "correctIndex": 0,
      "answer": "$K = \\frac{1}{9}$ en tout point ; aucune carte d'un ouvert de cette sphère dans le plan ne conserve les longueurs",
      "hint1": "Pour la sphère de rayon $R$, les deux courbures principales valent $\\frac{1}{R}$ en tout point et $K$ est leur produit ; le Theorema Egregium affirme que $K$ est invariante par isométrie locale.",
      "hint2": "Ici $K = \\frac{1}{3} \\times \\frac{1}{3}$ ; le plan a une courbure de Gauss nulle.",
      "solution": "Les courbures principales valent $\\frac{1}{3}$, donc $K = \\frac{1}{9}$ en tout point. Le Theorema Egregium montre que $K$ ne dépend que de la première forme fondamentale : une isométrie locale conserve $K$. Comme le plan a une courbure nulle, aucun ouvert de la sphère n'est isométrique à un ouvert du plan, et aucune carte plane ne conserve les longueurs."
    }
  ],
  "L3-NUM": [
    {
      "id": "L3-NUM-1",
      "tier": 1,
      "type": "mcq",
      "title": "Décomposition de Cholesky",
      "skill": "Conditions d'application de la factorisation $A = L \\,{}^t L$",
      "statement": "Une matrice réelle $A \\in \\mathcal{M}_n(\\mathbb{R})$ admet une factorisation de Cholesky $A = L \\,{}^t L$ (avec $L$ triangulaire inférieure à diagonale strictement positive) si et seulement si $A$ est :",
      "options": [
        "Symétrique définie positive",
        "Inversible quelconque",
        "Orthogonale",
        "Diagonale"
      ],
      "correctIndex": 0,
      "answer": "Symétrique définie positive",
      "hint1": "Si $A = L\\,{}^tL$, calcule ${}^tA$ puis ${}^tx A x$ pour $x \\ne 0$ : quelles propriétés de $A$ en découlent ?",
      "hint2": "${}^tx A x = \\|{}^tL x\\|^2$, et ${}^tL$ est inversible car sa diagonale est strictement positive. Réciproquement, l'algorithme de Cholesky demande des pivots strictement positifs : pour quelle classe de matrices est-ce garanti ?",
      "solution": "**Condition nécessaire.** Si $A = L\\,{}^tL$, alors $\\,{}^tA = A$. De plus, pour $x \\neq 0$, $\\,{}^tx A x = \\|{}^tL x\\|^2 > 0$, car $\\,{}^tL$ est inversible. Donc $A$ est symétrique définie positive.\n\n**Condition suffisante.** Si $A$ est symétrique définie positive, ses mineurs principaux dominants sont strictement positifs. L'élimination de Gauss se fait donc sans échange de lignes, avec des pivots strictement positifs, ce qui permet de prendre leurs racines carrées sur la diagonale de $L$. La factorisation est alors unique.\n\nUne matrice inversible, ou même symétrique inversible, ne suffit pas : $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ donne au second pivot $1 - 4 = -3$."
    },
    {
      "id": "L3-NUM-2",
      "tier": 2,
      "type": "exact",
      "title": "Conditionnement et propagation d'une erreur",
      "skill": "Majorer l'erreur relative à l'aide du conditionnement",
      "statement": "Soit $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$. On résout $Ax = b$ avec un second membre $b + \\delta b$ entaché d'une erreur relative $\\frac{\\|\\delta b\\|_\\infty}{\\|b\\|_\\infty} \\le 10^{-3}$. **Quel majorant de l'erreur relative $\\frac{\\|\\delta x\\|_\\infty}{\\|x\\|_\\infty}$ le conditionnement $\\text{cond}_\\infty(A)$ donne-t-il ?**\n\n*Écrire un nombre décimal.*",
      "answer": "0,009",
      "placeholder": "Ex. : 0,02",
      "hint1": "On a $\\frac{\\|\\delta x\\|}{\\|x\\|} \\le \\text{cond}(A) \\frac{\\|\\delta b\\|}{\\|b\\|}$ avec $\\text{cond}_\\infty(A) = \\|A\\|_\\infty \\|A^{-1}\\|_\\infty$, où $\\|M\\|_\\infty$ est le maximum des sommes des modules des coefficients d'une ligne.",
      "hint2": "$\\det A = 1$ et $A^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$ : calcule $\\|A\\|_\\infty$ et $\\|A^{-1}\\|_\\infty$.",
      "solution": "$\\|A\\|_\\infty = \\max(2 + 1, 1 + 1) = 3$ et $A^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$, donc $\\|A^{-1}\\|_\\infty = \\max(2, 3) = 3$. Ainsi $\\text{cond}_\\infty(A) = 9$ et $\\frac{\\|\\delta x\\|_\\infty}{\\|x\\|_\\infty} \\le 9 \\times 10^{-3}$ : l'erreur relative sur la solution peut être jusqu'à $9$ fois celle sur les données (on a toujours $\\text{cond}(A) \\ge 1$)."
    },
    {
      "id": "L3-NUM-3",
      "tier": 3,
      "type": "mcq",
      "title": "Gauss-Seidel : vérifier une hypothèse de convergence",
      "skill": "Reconnaître une matrice pour laquelle la méthode de Gauss-Seidel converge",
      "statement": "Pour laquelle de ces matrices $A$ la méthode de Gauss-Seidel appliquée à $Ax = b$ converge-t-elle pour tout vecteur initial ?",
      "options": [
        "$A = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 4 & 2 \\\\ 1 & 1 & 3 \\end{pmatrix}$",
        "$A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$",
        "$A = \\begin{pmatrix} 1 & 3 \\\\ 1 & 2 \\end{pmatrix}$",
        "$A = \\begin{pmatrix} 2 & 1 \\\\ 3 & 1 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$A = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 4 & 2 \\\\ 1 & 1 & 3 \\end{pmatrix}$",
      "hint1": "Cherche une matrice à diagonale strictement dominante ($|a_{ii}| > \\sum_{j \\neq i} |a_{ij}|$ pour chaque ligne) ou symétrique définie positive : la méthode converge alors. Pour exclure les autres, calcule le rayon spectral de la matrice d'itération.",
      "hint2": "Pour $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, la matrice d'itération de Gauss-Seidel a pour valeurs propres $0$ et $\\frac{bc}{ad}$ : calcule ce quotient pour chacune des matrices $2 \\times 2$.",
      "solution": "La matrice $3 \\times 3$ est à diagonale strictement dominante ($3 > 1 + 1$, $4 > 1 + 2$, $3 > 1 + 1$), donc Gauss-Seidel converge pour tout vecteur initial. Pour une matrice $2 \\times 2$, le rayon spectral de la matrice d'itération est $\\left|\\frac{bc}{ad}\\right|$ : il vaut $4$ pour $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ (symétrique mais non positive : valeurs propres $3$ et $-1$), et $\\frac{3}{2}$ pour les deux autres. Ces trois rayons spectraux sont $> 1$ : la méthode diverge pour presque tout vecteur initial."
    },
    {
      "id": "L3-NUM-4",
      "tier": 4,
      "type": "exact",
      "title": "Valeurs singulières d'une matrice 2 × 2",
      "skill": "Calculer les valeurs singulières d'une matrice",
      "statement": "Calculer les valeurs singulières de $A = \\begin{pmatrix} 3 & 0 \\\\ 4 & 5 \\end{pmatrix}$.\n\n*Écrire le couple, la plus grande d'abord, avec des racines simplifiées, par exemple (2√3 ; √2). On peut écrire sqrt(3) pour √3.*",
      "answer": "(3sqrt(5);sqrt(5))",
      "placeholder": "(… ; …)",
      "hint1": "Les valeurs singulières de $A$ sont les racines carrées des valeurs propres de la matrice symétrique positive $\\,{}^tA A$ (et non les valeurs propres de $A$).",
      "hint2": "$\\,{}^tA A = \\begin{pmatrix} 25 & 20 \\\\ 20 & 25 \\end{pmatrix}$ : teste les vecteurs $(1, 1)$ et $(1, -1)$.",
      "solution": "$\\,{}^tA A = \\begin{pmatrix} 3 & 4 \\\\ 0 & 5 \\end{pmatrix} \\begin{pmatrix} 3 & 0 \\\\ 4 & 5 \\end{pmatrix} = \\begin{pmatrix} 25 & 20 \\\\ 20 & 25 \\end{pmatrix}$, de valeurs propres $45$ (vecteur $(1, 1)$) et $5$ (vecteur $(1, -1)$). Les valeurs singulières sont donc $\\sqrt{45} = 3\\sqrt{5}$ et $\\sqrt{5}$. Contrôle : leur produit vaut $15 = |\\det A|$. Les valeurs propres de $A$, $3$ et $5$, sont différentes car $A$ n'est pas normale."
    }
  ],
  "L3-PROG": [
    {
      "id": "L3-PROG-1",
      "tier": 1,
      "type": "mcq",
      "title": "Forme standard d'un programme linéaire et variables d'écart",
      "skill": "Mettre un programme linéaire sous forme standard",
      "statement": "Pour mettre la contrainte d'inégalité $2x_1 + 3x_2 \\le 12$ sous forme standard d'égalité avec des variables positives, quelle transformation effectue-t-on ?",
      "options": [
        "On introduit une variable d'écart $s \\ge 0$ telle que $2x_1 + 3x_2 + s = 12$",
        "On remplace simplement $\\le$ par $=$ sans rien ajouter",
        "On introduit une variable $s \\le 0$ telle que $2x_1 + 3x_2 = 12 + s$",
        "On élève la contrainte au carré"
      ],
      "correctIndex": 0,
      "answer": "On introduit une variable d'écart $s \\ge 0$ telle que $2x_1 + 3x_2 + s = 12$",
      "hint1": "Une contrainte $\\le$ signifie que le membre de gauche est inférieur au membre de droite.",
      "hint2": "Pour obtenir une égalité sans perdre l'information « $2x_1 + 3x_2$ est au plus $12$ », quelle quantité faut-il ajouter au membre de gauche, et quel est son signe ?",
      "solution": "Dans la mise sous forme standard, toute contrainte d'inégalité $\\le$ est transformée en égalité par l'addition d'une variable d'écart positive ($s \\ge 0$) : $2x_1 + 3x_2 + s = 12$."
    },
    {
      "id": "L3-PROG-2",
      "tier": 2,
      "type": "mcq",
      "title": "Premier pivot du simplexe : variable entrante et sortante",
      "skill": "Appliquer la règle de Dantzig puis le test du ratio",
      "statement": "On maximise $Z = 4x_1 + 7x_2 + 2x_3$ sous les contraintes $x_1 + 2x_2 + x_3 \\le 10$, $3x_1 + x_2 \\le 15$, $x_2 + x_3 \\le 4$ et $x_1, x_2, x_3 \\ge 0$. On part de la base des variables d'écart $e_1, e_2, e_3$ (une par contrainte, dans cet ordre). Avec la règle de Dantzig, quelle variable entre dans la base et laquelle en sort ?",
      "options": [
        "$x_2$ entre et $e_3$ sort",
        "$x_2$ entre et $e_1$ sort",
        "$x_2$ entre et $e_2$ sort",
        "$x_1$ entre et $e_2$ sort"
      ],
      "correctIndex": 0,
      "answer": "$x_2$ entre et $e_3$ sort",
      "hint1": "La variable entrante est celle de plus grand coefficient strictement positif dans $Z$. La variable sortante est donnée par le plus petit rapport $\\frac{b_i}{a_{i,e}}$ parmi les lignes où le coefficient $a_{i,e}$ de la variable entrante est strictement positif.",
      "hint2": "$x_2$ entre (coefficient $7$). Ses coefficients dans les contraintes sont $2$, $1$ et $1$ : calcule les rapports $\\frac{10}{2}$, $\\frac{15}{1}$ et $\\frac{4}{1}$.",
      "solution": "Le plus grand coefficient de $Z$ est $7$ : $x_2$ entre. Les rapports sont $\\frac{10}{2} = 5$, $\\frac{15}{1} = 15$ et $\\frac{4}{1} = 4$ : le minimum, $4$, est atteint sur la troisième contrainte, donc $e_3$ sort. On peut augmenter $x_2$ jusqu'à $4$ ; au-delà, $e_3 = 4 - x_2 - x_3$ deviendrait négative. Le nouveau sommet est $(x_1, x_2, x_3) = (0, 4, 0)$, avec $Z = 28$."
    },
    {
      "id": "L3-PROG-3",
      "tier": 3,
      "type": "mcq",
      "title": "Simplexe : reconnaître un problème non borné",
      "skill": "Interpréter une colonne pivot sans coefficient positif",
      "statement": "On maximise $Z = 2x_1 + 3x_2$ sous les contraintes $x_1 - x_2 \\le 4$, $x_1 - 2x_2 \\le 3$ et $x_1, x_2 \\ge 0$. Partant de la base des variables d'écart, la règle de Dantzig fait entrer $x_2$. Que peut-on conclure ?",
      "options": [
        "Le problème est non borné : $Z$ peut être rendu arbitrairement grand",
        "$x_2$ entre et la première variable d'écart sort, avec le rapport $4$",
        "L'optimum est atteint en $(0, 0)$ car aucun rapport n'est positif",
        "Le problème n'a aucune solution admissible"
      ],
      "correctIndex": 0,
      "answer": "Le problème est non borné : $Z$ peut être rendu arbitrairement grand",
      "hint1": "Le test du ratio ne porte que sur les lignes où le coefficient de la variable entrante est strictement positif. Si aucune ligne ne convient, la variable entrante peut croître sans limite.",
      "hint2": "Les coefficients de $x_2$ dans les contraintes sont $-1$ et $-2$. Teste les points $(0, t)$ avec $t \\ge 0$ : sont-ils admissibles ? que vaut $Z$ ?",
      "solution": "Les coefficients de $x_2$ dans les deux contraintes, $-1$ et $-2$, sont négatifs : augmenter $x_2$ ne fait qu'augmenter les variables d'écart, aucune ne s'annule et aucune variable ne sort. Concrètement, pour tout $t \\ge 0$, le point $(0, t)$ est admissible ($-t \\le 4$, $-2t \\le 3$) et $Z = 3t \\to +\\infty$. Le problème est non borné ; il est pourtant admissible, puisque $(0, 0)$ convient."
    },
    {
      "id": "L3-PROG-4",
      "tier": 4,
      "type": "exact",
      "title": "Écarts complémentaires : retrouver la solution duale",
      "skill": "Déduire une solution duale optimale des écarts complémentaires",
      "statement": "On maximise $Z = 3x_1 + 2x_2$ sous $x_1 + x_2 \\le 4$, $x_1 + 3x_2 \\le 6$, $x \\ge 0$. Le dual est : minimiser $4y_1 + 6y_2$ sous $y_1 + y_2 \\ge 3$, $y_1 + 3y_2 \\ge 2$, $y \\ge 0$. On admet que $x^* = (4, 0)$ est optimal. **À l'aide des écarts complémentaires, déterminer la solution duale optimale $y^* = (y_1, y_2)$.**\n\n*Écrire un couple, par exemple (1 ; 4).*",
      "answer": "(3;0)",
      "placeholder": "(… ; …)",
      "hint1": "Écarts complémentaires : si une contrainte du primal n'est pas saturée en $x^*$, la variable duale associée est nulle ; si $x_j^* > 0$, la $j$-ième contrainte du dual est saturée en $y^*$.",
      "hint2": "En $x^* = (4, 0)$ : $x_1 + 3x_2 = 4 < 6$, donc $y_2^* = 0$ ; et $x_1^* = 4 > 0$, donc $y_1^* + y_2^* = 3$.",
      "solution": "En $x^* = (4, 0)$, la seconde contrainte n'est pas saturée ($4 < 6$), donc $y_2^* = 0$. Comme $x_1^* > 0$, la première contrainte duale est saturée : $y_1^* + y_2^* = 3$, d'où $y_1^* = 3$. On vérifie que $y^* = (3, 0)$ est admissible ($y_1 + 3y_2 = 3 \\ge 2$) et que les valeurs coïncident : $4 \\times 3 + 6 \\times 0 = 12 = 3 \\times 4 + 2 \\times 0$. Le vecteur $(2, 1)$ est admissible pour le dual mais donne $14 > 12$ : il n'est pas optimal."
    },
    {
      "id": "L3-PROG-5",
      "tier": 3,
      "type": "exact",
      "title": "Conditions KKT : multiplicateur et conclusion",
      "skill": "Calculer un multiplicateur de Karush-Kuhn-Tucker et conclure dans le cas convexe",
      "statement": "On considère le problème : minimiser $f(x, y) = x^2 + y^2$ sous la contrainte $g(x, y) = 2 - x - y \\le 0$. **Calculer le multiplicateur $\\mu$ des conditions de Karush-Kuhn-Tucker au point admissible $(1, 1)$.** Dire ensuite, sur une feuille, si ce point est un minimum global.\n\n*Écrire la valeur de μ.*",
      "answer": "2",
      "placeholder": "Un nombre",
      "hint1": "Écris la condition de stationnarité $\\nabla f(x^{\\ast}) + \\mu \\nabla g(x^{\\ast}) = 0$ et calcule les deux gradients au point considéré.",
      "hint2": "En $(1, 1)$, $\\nabla g = (-1, -1)$ et la contrainte est saturée. Calcule $\\nabla f(1, 1)$, puis regarde quelle hypothèse sur $f$ et $g$ rend les conditions KKT suffisantes.",
      "solution": "On a $\\nabla f(1, 1) = (2, 2)$ et $\\nabla g(1, 1) = (-1, -1)$. La stationnarité donne $2 - \\mu = 0$, soit $\\mu = 2 \\ge 0$. La contrainte est active ($g(1, 1) = 0$), donc $\\mu\\, g(1, 1) = 0$ : les conditions KKT sont vérifiées. Comme $f$ est convexe et $g$ affine, ces conditions sont suffisantes : $(1, 1)$ est un minimum global, de valeur $2$."
    }
  ],
  "L3-MES": [
    {
      "id": "L3-MES-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème de convergence dominée de Lebesgue",
      "skill": "Énoncer le théorème de convergence dominée",
      "statement": "Soit $(f_n)$ une suite de fonctions mesurables convergeant presque partout vers $f$. Quelle hypothèse garantit $\\lim \\int f_n = \\int f$ ?",
      "options": [
        "Il existe $g \\in L^1$ positive telle que $|f_n| \\le g$ presque partout",
        "$f_n$ est continue",
        "$f_n$ est strictement positive",
        "L'espace de mesure est borné"
      ],
      "correctIndex": 0,
      "answer": "Il existe $g \\in L^1$ positive telle que $|f_n| \\le g$ presque partout",
      "hint1": "Teste $f_n = n\\,\\mathbf{1}_{]0 ; 1/n[}$ sur $[0 ; 1]$ : elle tend vers $0$ presque partout sur un espace de mesure finie. Que vaut $\\int f_n$ ? Quelles options ce contre-exemple élimine-t-il ?",
      "hint2": "Dans ce contre-exemple, $\\sup_n f_n(x)$ est de l'ordre de $\\frac{1}{x}$ : cette enveloppe est-elle intégrable sur $[0 ; 1]$ ? Quelle hypothèse sur une enveloppe des $|f_n|$ empêcherait ce phénomène ?",
      "solution": "Le théorème de convergence dominée demande deux choses : la convergence presque partout des $f_n$ vers $f$, et une fonction $g$ intégrable, **indépendante de $n$**, telle que $|f_n| \\le g$ presque partout. On en déduit que $f$ est intégrable et que $\\int |f_n - f| \\to 0$, donc $\\int f_n \\to \\int f$.\n\nLes autres hypothèses ne suffisent pas. Les fonctions $f_n = n\\,\\mathbf{1}_{]0 ; 1/n[}$ sont positives, sur un espace de mesure finie, et tendent vers $0$ partout, mais $\\int f_n = 1$ pour tout $n$. En remplaçant chaque créneau par un triangle de même base et de même hauteur, on obtient un contre-exemple avec des fonctions continues. En ajoutant $\\frac{1}{n}$ à ces fonctions, on les rend en plus strictement positives."
    },
    {
      "id": "L3-MES-2",
      "tier": 2,
      "type": "exact",
      "title": "Lemme de Fatou sur un exemple",
      "skill": "Appliquer l'inégalité de Fatou",
      "statement": "Sur $\\mathbb{R}$ muni de la mesure de Lebesgue, on pose $f_n = \\mathbf{1}_{[n ; n+1]}$ pour $n \\ge 1$. **Calculer les deux membres de l'inégalité de Fatou** $\\int \\liminf_{n \\to \\infty} f_n \\le \\liminf_{n \\to \\infty} \\int f_n$.\n\n*Écrire le couple (membre de gauche ; membre de droite), par exemple (2 ; 5).*",
      "answer": "(0;1)",
      "placeholder": "(… ; …)",
      "hint1": "Calcule séparément les deux membres : la limite inférieure ponctuelle $\\liminf f_n(x)$ pour $x$ fixé, puis la suite des intégrales $\\int f_n$.",
      "hint2": "Pour $x$ fixé, $f_n(x) = 0$ dès que $n > x$ ; et $\\int f_n$ est la longueur de $[n ; n+1]$.",
      "solution": "Pour tout $x \\in \\mathbb{R}$, $f_n(x) = 0$ dès que $n > x$, donc $\\liminf f_n = 0$ et $\\int \\liminf f_n = 0$. Pour tout $n$, $\\int f_n = \\lambda([n ; n+1]) = 1$, donc $\\liminf \\int f_n = 1$. L'inégalité de Fatou $0 \\le 1$ est stricte : la masse « s'échappe à l'infini ». Aucune fonction intégrable ne domine les $f_n$ (une telle fonction vaudrait au moins $1$ sur $[1 ; +\\infty[$), ce qui explique que le théorème de convergence dominée ne s'applique pas. Fatou, lui, ne demande que la positivité : il n'est jamais en défaut."
    },
    {
      "id": "L3-MES-3",
      "tier": 3,
      "type": "exact",
      "title": "Convergence monotone : intégrer une série terme à terme",
      "skill": "Permuter série et intégrale pour des fonctions positives",
      "statement": "Pour $x \\in [0 ; 1[$, on a $-\\ln(1 - x) = \\sum_{n \\ge 1} \\frac{x^n}{n}$. On admet que $\\sum_{n \\ge 1} \\frac{1}{n^2} = \\frac{\\pi^2}{6}$. **Calculer $I = \\int_0^1 \\frac{-\\ln(1 - x)}{x} \\, dx$.**\n\n*Écrire la valeur exacte. On peut écrire pi pour π.*",
      "answer": "π^2/6",
      "placeholder": "Ex. : 2pi/3",
      "hint1": "Écris $\\frac{-\\ln(1 - x)}{x}$ comme une série de fonctions **positives** sur $]0 ; 1[$ : le théorème de convergence monotone (appliqué aux sommes partielles) permet alors d'intégrer terme à terme, sans hypothèse de domination.",
      "hint2": "On a $\\frac{-\\ln(1 - x)}{x} = \\sum_{n \\ge 1} \\frac{x^{n-1}}{n}$, et $\\int_0^1 \\frac{x^{n-1}}{n} \\, dx = \\frac{1}{n^2}$.",
      "solution": "Pour $x \\in ]0 ; 1[$, $\\frac{-\\ln(1 - x)}{x} = \\sum_{n \\ge 1} \\frac{x^{n-1}}{n}$, série de fonctions mesurables positives. Les sommes partielles forment une suite croissante de fonctions positives, donc par convergence monotone $I = \\sum_{n \\ge 1} \\int_0^1 \\frac{x^{n-1}}{n} \\, dx = \\sum_{n \\ge 1} \\frac{1}{n^2} = \\frac{\\pi^2}{6}$. En particulier, $I$ est finie : la singularité logarithmique en $1$ est intégrable."
    },
    {
      "id": "L3-MES-4",
      "tier": 4,
      "type": "exact",
      "title": "Inégalité de Hölder : comparer deux normes Lp",
      "skill": "Choisir des exposants conjugués pour comparer des normes",
      "statement": "Sur $[0 ; 2]$ muni de la mesure de Lebesgue, on note $C$ la plus petite constante telle que $\\|f\\|_2 \\le C \\|f\\|_4$ pour toute $f \\in L^4([0 ; 2])$. Elle s'écrit $C = 2^r$, où $r$ est un rationnel. **Déterminer $r$.**\n\n*Entier, décimal ou fraction irréductible.*",
      "answer": "1/4",
      "placeholder": "Ex. : 2/3",
      "hint1": "Écris $\\int |f|^2 = \\int |f|^2 \\times 1$ et applique l'inégalité de Hölder avec des exposants conjugués bien choisis ; puis cherche un cas d'égalité pour montrer que la constante obtenue est la meilleure.",
      "hint2": "Avec les exposants $2$ et $2$ : $\\int_0^2 |f|^2 \\le \\left(\\int_0^2 |f|^4\\right)^{1/2} \\left(\\int_0^2 1\\right)^{1/2}$. Teste ensuite une fonction constante.",
      "solution": "Par Hölder (exposants $2$ et $2$, appliqué à $|f|^2$ et $1$) : $\\|f\\|_2^2 = \\int_0^2 |f|^2 \\le \\left(\\int_0^2 |f|^4\\right)^{1/2} \\sqrt{2} = \\sqrt{2}\\,\\|f\\|_4^2$, d'où $\\|f\\|_2 \\le 2^{1/4} \\|f\\|_4$. Pour $f = 1$ : $\\|f\\|_2 = \\sqrt{2}$ et $\\|f\\|_4 = 2^{1/4}$, donc l'égalité est atteinte et $C = 2^{1/4}$ est optimale : $r = \\frac{1}{4}$. Plus généralement, sur un espace de mesure finie, $\\|f\\|_p \\le \\mu(X)^{\\frac{1}{p} - \\frac{1}{q}} \\|f\\|_q$ pour $p \\le q$, d'où $L^q \\subset L^p$."
    }
  ],
  "L3-PRC": [
    {
      "id": "L3-PRC-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème Central Limite (TCL)",
      "skill": "Énoncer la convergence en loi vers la loi normale",
      "statement": "Soit $(X_n)$ une suite de variables i.i.d. d'espérance $\\mu$ et de variance $\\sigma^2 > 0$. Vers quelle loi converge $Z_n = \\frac{\\sum_{i=1}^n X_i - n\\mu}{\\sigma \\sqrt{n}}$ ?",
      "options": [
        "La loi normale centrée réduite $\\mathcal{N}(0, 1)$",
        "La loi de Cauchy",
        "La loi uniforme $\\mathcal{U}(0, 1)$",
        "La constante $\\mu$"
      ],
      "correctIndex": 0,
      "answer": "La loi normale centrée réduite $\\mathcal{N}(0, 1)$",
      "hint1": "Calcule $\\mathbb{E}[Z_n]$ et $\\text{Var}(Z_n)$ : cela rend déjà invraisemblables la constante $\\mu$ et la loi $\\mathcal{U}(0, 1)$ (d'espérance $\\frac12$).",
      "hint2": "Avec $Y_i = \\frac{X_i - \\mu}{\\sigma}$, on a $\\varphi_{Z_n}(t) = \\left(\\varphi_{Y_1}\\!\\left(\\frac{t}{\\sqrt{n}}\\right)\\right)^n = \\left(1 - \\frac{t^2}{2n} + o\\left(\\frac{1}{n}\\right)\\right)^n$. Quelle est sa limite, et de quelle loi est-ce la fonction caractéristique ?",
      "solution": "C'est le théorème central limite : $Z_n$ converge en loi vers $\\mathcal{N}(0, 1)$, quelle que soit la loi des $X_i$, dès que leur variance est finie et non nulle.\n\n**Idée de la preuve.** On pose $Y_i = \\frac{X_i - \\mu}{\\sigma}$, d'espérance $0$ et de variance $1$. Par indépendance, la fonction caractéristique de $Z_n$ est $\\varphi_{Y_1}\\left(\\frac{t}{\\sqrt{n}}\\right)^n = \\left(1 - \\frac{t^2}{2n} + o\\left(\\frac{1}{n}\\right)\\right)^n$. Elle tend vers $e^{-t^2/2}$, qui est la fonction caractéristique de $\\mathcal{N}(0, 1)$. Le théorème de Lévy permet de conclure.\n\nC'est $\\overline{X}_n$, et non $Z_n$, qui tend vers la constante $\\mu$."
    },
    {
      "id": "L3-PRC-2",
      "tier": 2,
      "type": "exact",
      "title": "Fonction caractéristique d'une combinaison de gaussiennes",
      "skill": "Identifier une loi à l'aide des fonctions caractéristiques",
      "statement": "Soient $X \\sim \\mathcal{N}(1, 4)$ et $Y \\sim \\mathcal{N}(-2, 5)$ indépendantes (le second paramètre est la variance). En calculant la fonction caractéristique de $X + 2Y$, **déterminer sa loi $\\mathcal{N}(m, v)$**, où $v$ est la variance.\n\n*Écrire le couple (m ; v), par exemple (4 ; 7).*",
      "answer": "(-3;24)",
      "placeholder": "(m ; v)",
      "hint1": "Par indépendance, $\\varphi_{X + 2Y}(t) = \\varphi_X(t)\\,\\varphi_Y(2t)$, et pour $Z \\sim \\mathcal{N}(m, s^2)$, $\\varphi_Z(t) = e^{imt - \\frac{s^2 t^2}{2}}$. Une fonction caractéristique détermine la loi.",
      "hint2": "$\\varphi_X(t) = e^{it - 2t^2}$ et $\\varphi_Y(2t) = e^{-4it - 10t^2}$ : fais le produit et identifie.",
      "solution": "$\\varphi_{X + 2Y}(t) = \\varphi_X(t)\\,\\varphi_Y(2t) = e^{it - 2t^2} \\, e^{-4it - 10t^2} = e^{-3it - \\frac{24 t^2}{2}}$. On reconnaît la fonction caractéristique de $\\mathcal{N}(-3, 24)$, et la fonction caractéristique caractérise la loi. On retrouve $\\mathbb{E}[X + 2Y] = 1 - 4 = -3$ et $\\text{Var}(X + 2Y) = 4 + 4 \\times 5 = 24$ : le coefficient $2$ est élevé au carré dans la variance."
    },
    {
      "id": "L3-PRC-3",
      "tier": 3,
      "type": "exact",
      "title": "Vecteur gaussien : rendre deux variables indépendantes",
      "skill": "Utiliser la caractérisation de l'indépendance dans un vecteur gaussien",
      "statement": "Soient $X$ et $Z$ indépendantes de loi $\\mathcal{N}(0, 1)$, et $Y = 2X + Z$. Pour quel réel $a$ les variables $Y$ et $X - aY$ sont-elles indépendantes ?\n\n*Entier, décimal ou fraction irréductible.*",
      "answer": "2/5",
      "placeholder": "Ex. : 3/4",
      "hint1": "$(Y, X - aY)$ est l'image du vecteur gaussien $(X, Z)$ par une application linéaire : c'est un vecteur gaussien, donc ses composantes sont indépendantes si et seulement si leur covariance est nulle.",
      "hint2": "$\\text{Cov}(Y, X) = 2$ et $\\text{Var}(Y) = 4 + 1 = 5$ : écris $\\text{Cov}(Y, X - aY) = \\text{Cov}(Y, X) - a\\,\\text{Var}(Y)$.",
      "solution": "$(Y, X - aY)$ est l'image linéaire du vecteur gaussien $(X, Z)$, donc c'est un vecteur gaussien : ses composantes sont indépendantes si et seulement si $\\text{Cov}(Y, X - aY) = 0$. Or $\\text{Cov}(Y, X) = 2\\,\\text{Var}(X) = 2$ et $\\text{Var}(Y) = 4 + 1 = 5$, d'où $\\text{Cov}(Y, X - aY) = 2 - 5a$, nul pour $a = \\frac{2}{5}$. C'est la décomposition $X = \\frac{2}{5} Y + \\left(X - \\frac{2}{5} Y\\right)$ en une partie expliquée par $Y$ et un résidu indépendant de $Y$."
    },
    {
      "id": "L3-PRC-4",
      "tier": 4,
      "type": "exact",
      "title": "Loi forte des grands nombres et méthode de Monte-Carlo",
      "skill": "Appliquer la loi forte des grands nombres à une fonction de variables uniformes",
      "statement": "Soit $(U_i)_{i \\ge 1}$ une suite de variables i.i.d. de loi uniforme sur $[0 ; 1]$, et $M_n = \\frac{1}{n} \\sum_{i=1}^n \\frac{4}{1 + U_i^2}$. **Quelle est la limite presque sûre de $M_n$ ?**\n\n*Écrire la valeur exacte.*",
      "answer": "π",
      "placeholder": "Un nombre",
      "hint1": "Pose $X_i = \\frac{4}{1 + U_i^2}$ : vérifie que ces variables sont i.i.d. et intégrables, puis applique la loi forte des grands nombres. La limite est $\\mathbb{E}[X_1]$.",
      "hint2": "Pour $U$ de densité $\\mathbf{1}_{[0 ; 1]}$, $\\mathbb{E}[h(U)] = \\int_0^1 h(u) \\, du$ : ici, $\\mathbb{E}[X_1] = \\int_0^1 \\frac{4}{1 + u^2} \\, du$.",
      "solution": "Les $X_i = \\frac{4}{1 + U_i^2}$ sont i.i.d. (fonctions des $U_i$) et bornées par $4$, donc intégrables. Par la loi forte des grands nombres, $M_n \\to \\mathbb{E}[X_1] = \\int_0^1 \\frac{4}{1 + u^2} \\, du = 4 \\arctan 1 = \\pi$ presque sûrement. Le théorème central limite précise la vitesse : $\\sqrt{n}(M_n - \\pi)$ converge en loi vers une gaussienne centrée, ce qui ne contredit pas la convergence presque sûre de $M_n$ vers $\\pi$."
    }
  ]
};

window.MATHS_WORKSHEETS_L3 = {
  "L3-GRP1": [
    {
      "id": "L3-GRP1-fiche_td",
      "title": "Feuille de TD L3 : Morphismes de groupes et Théorèmes d'isomorphisme",
      "filename": "TD_L3_Groupes_Quotients.md",
      "statement": `## Travaux Dirigés L3 : Théorie des Groupes et Sous-groupes Distingués

### Exercice 1 : Centre d'un groupe et quotients (6 points)
Soit $G$ un groupe d'élément neutre $e$. Le centre de $G$ est défini par $Z(G) = \\{z \\in G \\mid \\forall g \\in G, zg = gz\\}$.
1. Démontrer que $Z(G)$ est un sous-groupe distingué de $G$.
2. Démontrer que si le groupe quotient $G/Z(G)$ est cyclique, alors $G$ est abélien (et donc $G = Z(G)$).`,
      "solution": `### Correction Exercice 1
1. On vérifie les trois points d'un sous-groupe, puis qu'il est distingué.
- **Neutre.** Pour tout $g \\in G$, $eg = g = ge$, donc $e \\in Z(G)$.
- **Produit.** Soient $z, z' \\in Z(G)$ et $g \\in G$. Alors $(zz')g = z(gz') = (zg)z' = g(zz')$, donc $zz' \\in Z(G)$.
- **Inverse.** Soient $z \\in Z(G)$ et $g \\in G$. On a $zg = gz$. En multipliant à gauche et à droite par $z^{-1}$, on obtient $gz^{-1} = z^{-1}g$, donc $z^{-1} \\in Z(G)$.
- **Distingué.** Pour $z \\in Z(G)$ et $g \\in G$, $gzg^{-1} = zgg^{-1} = z \\in Z(G)$, donc $Z(G)$ est distingué dans $G$.

2. Supposons $G/Z(G)$ cyclique engendré par la classe $a Z(G)$.
Tout élément $x \\in G$ s'écrit $x = a^n z_1$ avec $n \\in \\mathbb{Z}$ et $z_1 \\in Z(G)$.
De même, $y \\in G$ s'écrit $y = a^m z_2$.
Alors $xy = (a^n z_1)(a^m z_2) = a^n a^m z_1 z_2 = a^{n+m} z_1 z_2 = a^{m+n} z_2 z_1 = yx$.
Le groupe $G$ est abélien.`
    }
  ],
  "L3-MET": [
    {
      "id": "L3-MET-fiche_td",
      "title": "Feuille de TD L3 : Topologie des Espaces Métriques et Normés",
      "filename": "TD_L3_Topologie_Metrique.md",
      "statement": `## Travaux Dirigés L3 : Topologie des Espaces Métriques et Normés

### Exercice 1 : Équivalence des normes en dimension finie et contre-exemple (8 points)
1. Énoncer le théorème d'équivalence des normes sur un espace vectoriel de dimension finie.
2. Soit $E = \\mathcal{C}([0 ; 1], \\mathbb{R})$. On considère les normes $\\|f\\|_1 = \\int_0^1 |f(t)| dt$ et $\\|f\\|_\\infty = \\sup_{t \\in [0 ; 1]} |f(t)|$.
   a. Montrer que $\\|f\\|_1 \\le \\|f\\|_\\infty$ pour tout $f \\in E$.
   b. En considérant la suite de fonctions $f_n(t) = t^n$ pour $n \\ge 1$, montrer que ces deux normes ne sont pas équivalentes sur $E$.
   c. En déduire que $E$ est de dimension infinie.

### Exercice 2 : Compacité et Théorème de Heine (12 points)
Soit $(K, d_K)$ un espace métrique compact et $(F, d_F)$ un espace métrique quelconque. Soit $f : K \\to F$ une application continue.
1. Rappeler la définition de la compacité par la propriété de Borel-Lebesgue (recouvrement d'ouverts).
2. Pour $\\varepsilon > 0$ fixé, et pour chaque $x \\in K$, justifier qu'il existe $r_x > 0$ tel que :
$$\\forall y \\in B(x, r_x), \\quad d_F(f(x), f(y)) < \\frac{\\varepsilon}{2}$$
3. En considérant le recouvrement ouvert $K \\subset \\bigcup_{x \\in K} B(x, \\frac{r_x}{2})$, démontrer que $f$ est uniformément continue sur $K$ (Théorème de Heine).`,
      "solution": `### Correction Exercice 1
1. Sur un $\\mathbb{R}$-espace vectoriel de dimension finie, toutes les normes sont équivalentes : pour toutes normes $N_1, N_2$, $\\exists \\alpha, \\beta > 0$ tels que $\\alpha N_1(x) \\le N_2(x) \\le \\beta N_1(x)$.
2. a. Pour tout $t \\in [0 ; 1]$, $|f(t)| \\le \\|f\\|_\\infty$, d'où en intégrant : $\\|f\\|_1 = \\int_0^1 |f(t)| dt \\le \\int_0^1 \\|f\\|_\\infty dt = \\|f\\|_\\infty$.
b. Pour $f_n(t) = t^n$ : $\\|f_n\\|_\\infty = \\sup_{t \\in [0 ; 1]} t^n = 1$.
En revanche, $\\|f_n\\|_1 = \\int_0^1 t^n dt = \\left[ \\frac{t^{n+1}}{n+1} \\right]_0^1 = \\frac{1}{n+1}$.
S'il existait $C > 0$ tel que $\\|f\\|_\\infty \\le C \\|f\\|_1$ pour tout $f$, on aurait $1 \\le \\frac{C}{n+1}$ pour tout $n \\ge 1$, ce qui est absurde quand $n \\to \\infty$. Les normes ne sont pas équivalentes.
c. Comme deux normes ne sont pas équivalentes sur $E$, d'après le théorème d'équivalence en dimension finie, $E$ est nécessairement de dimension infinie.

### Correction Exercice 2
1. Un espace métrique $K$ est compact ssi de tout recouvrement ouvert $K = \\bigcup_{i \\in I} U_i$, on peut extraire un sous-recouvrement fini : $\\exists i_1, \\dots, i_N \\in I$ tels que $K = \\bigcup_{k=1}^N U_{i_k}$.
2. Par continuité de $f$ en $x$, pour tout $\\varepsilon' = \\frac{\\varepsilon}{2} > 0$, il existe $r_x > 0$ tel que $d_K(x, y) < r_x \\implies d_F(f(x), f(y)) < \\frac{\\varepsilon}{2}$.
3. La famille des boules ouvertes $\\left( B(x, \\frac{r_x}{2}) \\right)_{x \\in K}$ forme un recouvrement ouvert du compact $K$.
Par compacité, il existe un nombre fini de points $x_1, \\dots, x_N \\in K$ tels que :
$$K \\subset \\bigcup_{k=1}^N B\\left(x_k, \\frac{r_{x_k}}{2}\\right)$$
Posons $\\delta = \\min_{1 \\le k \\le N} \\frac{r_{x_k}}{2} > 0$.
Soient $y, z \\in K$ tels que $d_K(y, z) < \\delta$.
Comme $y \\in K$, il existe un indice $k \\in \\{1, \\dots, N\\}$ tel que $y \\in B(x_k, \\frac{r_{x_k}}{2})$, c'est-à-dire $d_K(y, x_k) < \\frac{r_{x_k}}{2}$.
Alors par inégalité triangulaire :
$$d_K(z, x_k) \\le d_K(z, y) + d_K(y, x_k) < \\delta + \\frac{r_{x_k}}{2} \\le \\frac{r_{x_k}}{2} + \\frac{r_{x_k}}{2} = r_{x_k}$$
Ainsi, $y \\in B(x_k, r_{x_k})$ et $z \\in B(x_k, r_{x_k})$.
Il en résulte :
$$d_F(f(y), f(z)) \\le d_F(f(y), f(x_k)) + d_F(f(x_k), f(z)) < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon$$
Le réel $\\delta > 0$ ne dépend que de $\\varepsilon$ et non des points choisis : $f$ est uniformément continue sur $K$.`
    }
  ],
  "L3-PROG": [
    {
      "id": "L3-PROG-fiche_td",
      "title": "Feuille de TD L3 : Programmation Linéaire, Simplexe et Dualité",
      "filename": "TD_L3_Simplexe_Dualite.md",
      "statement": `## Travaux Dirigés L3 : Programmation Linéaire et Dualité

### Exercice 1 : Résolution complète par l'Algorithme du Simplexe (12 points)
On considère le problème linéaire suivant :
$$\\max Z = 5 x_1 + 4 x_2$$
sous les contraintes :
$$\\begin{cases} x_1 + 2 x_2 \\le 6 \\\\ 3 x_1 + 2 x_2 \\le 12 \\\\ x_1 \\ge 0, \\; x_2 \\ge 0 \\end{cases}$$
1. Mettre le problème sous forme standard en introduisant des variables d'écart positives $s_1, s_2 \\ge 0$.
2. Identifier la solution de base admissible (SBA) initiale et la valeur de la fonction objectif correspondante.
3. Déterminer la variable entrante selon la règle de Dantzig.
4. Effectuer le test du ratio minimum pour déterminer la variable sortante et le pivot.
5. Effectuer l'opération de pivotage de Gauss-Jordan.
6. Effectuer la deuxième itération du simplexe jusqu'à ce que tous les coûts réduits soient négatifs ou nuls.
7. Conclure sur la solution optimale $(x_1^*, x_2^*)$ et la valeur optimale $Z^*$.

### Exercice 2 : Problème Dual et Écarts Complémentaires (8 points)
1. Écrire le problème dual $(D)$ associé au programme linéaire précédent.
2. En utilisant le théorème des écarts complémentaires et la solution optimale trouvée à l'exercice 1, déterminer la solution optimale duale $(y_1^*, y_2^*)$.
3. Vérifier que la valeur optimale du dual coïncide avec la valeur optimale du primal (Théorème de Dualité Forte).`,
      "solution": `### Correction Exercice 1
1. Forme standard avec $s_1, s_2 \\ge 0$ :
$$\\max Z = 5x_1 + 4x_2 + 0s_1 + 0s_2$$
sous :
$$\\begin{cases} x_1 + 2x_2 + s_1 = 6 \\\\ 3x_1 + 2x_2 + s_2 = 12 \\end{cases}$$
2. Base initiale $B = (s_1, s_2)$. Variables hors-base : $x_1 = 0, x_2 = 0$.
Valeurs de base : $s_1 = 6, s_2 = 12$. La solution est admissible car $s_1, s_2 \\ge 0$. Valeur initiale $Z = 0$.
3. Coûts réduits : $\\bar{c}_1 = 5$ et $\\bar{c}_2 = 4$. Comme $\\max(5, 4) = 5 > 0$, la variable $x_1$ entre en base.
4. Ratios $\\frac{b_i}{a_{i, 1}}$ :
- Ligne 1 ($s_1$) : $6 / 1 = 6$.
- Ligne 2 ($s_2$) : $12 / 3 = 4$.
Le ratio minimal est $4$ sur la ligne 2. Donc $s_2$ quitte la base. Le pivot est $a_{2, 1} = 3$.
5. Pivotage :
Nouvelle ligne 2 : $L_2 \\leftarrow \\frac{1}{3} L_2 \\iff x_1 + \\frac{2}{3} x_2 + \\frac{1}{3} s_2 = 4$.
Nouvelle ligne 1 : $L_1 \\leftarrow L_1 - L_2' \\iff \\frac{4}{3} x_2 + s_1 - \\frac{1}{3} s_2 = 2$.
Fonction objectif : $Z = 5(4 - \\frac{2}{3} x_2 - \\frac{1}{3} s_2) + 4 x_2 = 20 + \\frac{2}{3} x_2 - \\frac{5}{3} s_2$.
Nouvelle base $B = (s_1, x_1)$ avec $x_1 = 4, s_1 = 2, Z = 20$.
6. Deuxième itération :
Le coût réduit de $x_2$ est $\\bar{c}_2 = \\frac{2}{3} > 0$. Donc $x_2$ entre en base.
Test des ratios :
- Ligne 1 ($s_1$) : $\\frac{2}{4/3} = \\frac{3}{2} = 1{,}5$.
- Ligne 2 ($x_1$) : $\\frac{4}{2/3} = 6$.
Le ratio minimal est $1{,}5$ sur la ligne 1. Donc $s_1$ sort de la base. Le pivot est $\\frac{4}{3}$.
Nouvelle ligne 1 : $L_1 \\leftarrow \\frac{3}{4} L_1 \\iff x_2 + \\frac{3}{4} s_1 - \\frac{1}{4} s_2 = \\frac{3}{2}$.
Nouvelle ligne 2 : $L_2 \\leftarrow L_2 - \\frac{2}{3} L_1' \\iff x_1 - \\frac{1}{2} s_1 + \\frac{1}{2} s_2 = 3$.
Fonction objectif : $Z = 20 + \\frac{2}{3}\\left(\\frac{3}{2} - \\frac{3}{4} s_1 + \\frac{1}{4} s_2\\right) - \\frac{5}{3} s_2 = 21 - \\frac{1}{2} s_1 - \\frac{3}{2} s_2$.
7. Les coûts réduits sont désormais $-\\frac{1}{2} \\le 0$ et $-\\frac{3}{2} \\le 0$. L'algorithme s'arrête à l'optimum :
$x_1^* = 3, \\; x_2^* = \\frac{3}{2} = 1{,}5, \\quad Z^* = 5 \\times 3 + 4 \\times 1{,}5 = 21$.

### Correction Exercice 2
1. Problème dual $(D)$ :
$$\\min W = 6 y_1 + 12 y_2$$
sous les contraintes :
$$\\begin{cases} y_1 + 3 y_2 \\ge 5 \\\\ 2 y_1 + 2 y_2 \\ge 4 \\\\ y_1 \\ge 0, \\; y_2 \\ge 0 \\end{cases}$$
2. Écarts complémentaires :
À l'optimum primal, les variables d'écart sont $s_1^* = 0$ et $s_2^* = 0$ (les deux contraintes primales sont saturées : $3 + 2 \\times 1{,}5 = 6$ et $3 \\times 3 + 2 \\times 1{,}5 = 12$).
De plus, les variables de décision sont strictement positives : $x_1^* = 3 > 0$ et $x_2^* = 1{,}5 > 0$.
D'après les relations d'exclusion :
$x_1^* > 0 \\implies y_1^* + 3 y_2^* = 5$
$x_2^* > 0 \\implies 2 y_1^* + 2 y_2^* = 4 \\iff y_1^* + y_2^* = 2$.
Soustraction des équations : $2 y_2^* = 3 \\implies y_2^* = \\frac{3}{2} = 1{,}5$.
Puis $y_1^* = 2 - 1{,}5 = 0{,}5 = \\frac{1}{2}$.
Comme $y_1^* \\ge 0$ et $y_2^* \\ge 0$, la solution duale admissible et optimale est $(y_1^*, y_2^*) = (\\frac{1}{2}, \\frac{3}{2})$.
Remarque : les valeurs optimales des variables duales sont les opposés des coefficients des variables d'écart dans la dernière expression de $Z$ ($Z = 21 - \\frac{1}{2} s_1 - \\frac{3}{2} s_2$).
3. Valeur duale optimale :
$W^* = 6 y_1^* + 12 y_2^* = 6 \\times 0{,}5 + 12 \\times 1{,}5 = 3 + 18 = 21 = Z^*$.
La dualité forte est parfaitement vérifiée : $\\max (P) = \\min (D) = 21$.`
    }
  ],
  "L3-NUM": [
    {
      "id": "L3-NUM-fiche_td",
      "title": "Feuille de TD L3 : Analyse Numérique Matricielle et Interpolation",
      "filename": "TD_L3_Analyse_Numerique.md",
      "statement": `## Travaux Dirigés L3 : Analyse Numérique Matricielle et Interpolation

### Exercice 1 : Factorisation de Cholesky $A = L {}^tL$ (10 points)
Soit la matrice symétrique réelle suivante :
$$A = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 10 & 5 \\\\ -2 & 5 & 14 \\end{pmatrix}$$
1. Rappeler la définition d'une matrice symétrique définie positive et énoncer le critère de Sylvester (mineurs dominants).
2. Vérifier que $A$ est symétrique définie positive en calculant ses mineurs principaux dominants (critère de Sylvester).
3. Calculer pas à pas les coefficients de la matrice triangulaire inférieure $L = \\begin{pmatrix} \\ell_{11} & 0 & 0 \\\\ \\ell_{21} & \\ell_{22} & 0 \\\\ \\ell_{31} & \\ell_{32} & \\ell_{33} \\end{pmatrix}$ à diagonale strictement positive telle que $A = L {}^tL$.
4. Expliquer comment cette factorisation permet de résoudre efficacement le système linéaire $A x = b$.

### Exercice 2 : Interpolation Polynomiale de Lagrange et Erreur (10 points)
Soient trois points d'interpolation distincts $x_0 = 0, x_1 = 1, x_2 = 2$ et les valeurs associées $y_0 = 1, y_1 = 3, y_2 = 2$.
1. Écrire les trois polynômes élémentaires de Lagrange $L_0(x), L_1(x), L_2(x)$ associés à ces nœuds.
2. En déduire le polynôme d'interpolation de Lagrange $P_2(x) = \\sum_{i=0}^2 y_i L_i(x)$ sous forme développée.
3. On suppose que ces données proviennent d'une fonction $f$ de classe $\\mathcal{C}^3([0 ; 2])$ vérifiant $|f^{(3)}(t)| \\le M_3$ pour tout $t \\in [0 ; 2]$.
   Rappeler la formule de l'erreur d'interpolation et donner une majoration uniforme de $|f(x) - P_2(x)|$ sur $[0 ; 2]$ en fonction de $M_3$.`,
      "solution": `### Correction Exercice 1
1. Une matrice symétrique $A \\in \\mathcal{S}_n(\\mathbb{R})$ est définie positive si pour tout $x \\in \\mathbb{R}^n \\setminus \\{0\\}$, $\\,{}^tx\\,A x > 0$.
Critère de Sylvester : $A$ est définie positive ssi tous ses mineurs principaux dominants $\\Delta_k = \\det(A_{1..k, 1..k})$ sont strictement positifs pour $k = 1, \\dots, n$.
2. Mineurs dominants :
$\\Delta_1 = 4 > 0$.
$\\Delta_2 = \\begin{vmatrix} 4 & 2 \\\\ 2 & 10 \\end{vmatrix} = 40 - 4 = 36 > 0$.
$\\Delta_3 = \\det(A) = 4(140 - 25) - 2(28 - (-10)) + (-2)(10 - (-20)) = 4(115) - 2(38) - 2(30) = 460 - 76 - 60 = 324 > 0$.
Tous les mineurs étant strictement positifs, $A$ est symétrique définie positive.
3. Formules de Cholesky :
- Colonne 1 :
  $\\ell_{11} = \\sqrt{a_{11}} = \\sqrt{4} = 2$.
  $\\ell_{21} = \\frac{a_{21}}{\\ell_{11}} = \\frac{2}{2} = 1$.
  $\\ell_{31} = \\frac{a_{31}}{\\ell_{11}} = \\frac{-2}{2} = -1$.
- Colonne 2 :
  $\\ell_{22} = \\sqrt{a_{22} - \\ell_{21}^2} = \\sqrt{10 - 1} = \\sqrt{9} = 3$.
  $\\ell_{32} = \\frac{a_{32} - \\ell_{31}\\ell_{21}}{\\ell_{22}} = \\frac{5 - (-1)(1)}{3} = \\frac{6}{3} = 2$.
- Colonne 3 :
  $\\ell_{33} = \\sqrt{a_{33} - (\\ell_{31}^2 + \\ell_{32}^2)} = \\sqrt{14 - (1 + 4)} = \\sqrt{9} = 3$.
D'où la matrice $L = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 3 & 0 \\\\ -1 & 2 & 3 \\end{pmatrix}$.
Vérification : $L {}^tL = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 3 & 0 \\\\ -1 & 2 & 3 \\end{pmatrix} \\begin{pmatrix} 2 & 1 & -1 \\\\ 0 & 3 & 2 \\\\ 0 & 0 & 3 \\end{pmatrix} = \\begin{pmatrix} 4 & 2 & -2 \\\\ 2 & 10 & 5 \\\\ -2 & 5 & 14 \\end{pmatrix} = A$.
4. Résolution de $Ax = b \\iff L ({}^tL\\,x) = b$ :
- Résolution du système triangulaire inférieur par descente : $L y = b$ (coût en $O(n^2/2)$).
- Résolution du système triangulaire supérieur par remontée : $\\,{}^tL\\,x = y$ (coût en $O(n^2/2)$).
Cette méthode évite le calcul de $A^{-1}$, et la factorisation de Cholesky est stable sans pivotage.

### Correction Exercice 2
1. Base de Lagrange :
$L_0(x) = \\frac{(x-1)(x-2)}{(0-1)(0-2)} = \\frac{(x-1)(x-2)}{2} = \\frac{x^2 - 3x + 2}{2}$.
$L_1(x) = \\frac{(x-0)(x-2)}{(1-0)(1-2)} = \\frac{x(x-2)}{-1} = -x^2 + 2x$.
$L_2(x) = \\frac{(x-0)(x-1)}{(2-0)(2-1)} = \\frac{x(x-1)}{2} = \\frac{x^2 - x}{2}$.
2. Polynôme interpolateur :
$P_2(x) = 1 \\cdot L_0(x) + 3 \\cdot L_1(x) + 2 \\cdot L_2(x)$
$P_2(x) = \\frac{x^2 - 3x + 2}{2} + 3(-x^2 + 2x) + 2\\frac{x^2 - x}{2} = \\left(\\frac{1}{2} - 3 + 1\\right) x^2 + \\left(-\\frac{3}{2} + 6 - 1\\right) x + 1 = -\\frac{3}{2} x^2 + \\frac{7}{2} x + 1$.
Vérification : $P_2(0) = 1$, $P_2(1) = -1{,}5 + 3{,}5 + 1 = 3$, $P_2(2) = -6 + 7 + 1 = 2$.
3. Formule d'erreur de Cauchy :
Pour tout $x \\in [0 ; 2]$, il existe $\\xi_x \\in ]0 ; 2[$ tel que :
$$f(x) - P_2(x) = \\frac{f^{(3)}(\\xi_x)}{3!} (x-0)(x-1)(x-2)$$
Posons $\\omega(x) = x(x-1)(x-2) = x^3 - 3x^2 + 2x$.
Sa dérivée $\\omega'(x) = 3x^2 - 6x + 2$ s'annule pour $x = \\frac{6 \\pm \\sqrt{12}}{6} = 1 \\pm \\frac{\\sqrt{3}}{3}$.
Pour $x = 1 - \\frac{1}{\\sqrt{3}}$ :
$\\omega(x) = \\left(1 - \\frac{1}{\\sqrt{3}}\\right)\\left(-\\frac{1}{\\sqrt{3}}\\right)\\left(-1 - \\frac{1}{\\sqrt{3}}\\right) = -\\frac{1}{\\sqrt{3}}\\left(\\frac{1}{3} - 1\\right) = \\frac{2}{3\\sqrt{3}}$.
Donc $\\max_{x \\in [0 ; 2]} |\\omega(x)| = \\frac{2}{3\\sqrt{3}} = \\frac{2\\sqrt{3}}{9} \\approx 0{,}385$.
D'où la majoration uniforme sur $[0 ; 2]$ :
$$\\sup_{x \\in [0 ; 2]} |f(x) - P_2(x)| \\le \\frac{M_3}{6} \\cdot \\frac{2\\sqrt{3}}{9} = \\frac{M_3 \\sqrt{3}}{27}$$`
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_L3);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_L3);

