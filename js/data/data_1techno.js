/**
 * Données pédagogiques : Première technologique (tronc commun de mathématiques)
 * Programme de mathématiques de 1re et épreuve anticipée de mathématiques.
 * Chapitres déclarés dans js/data/chapters_lycee.js (niveau '1techno'). Format : voir js/data/data_1ere.js.
 */

window.MATHS_COURSES_1TECHNO = {
  "1T1": { // cours : js/data/cours/1T1.js
    "flashcards": [
      {
        "q": "Coefficient multiplicateur associé à une baisse de $8\\,\\%$ ?",
        "a": "$1 - 0{,}08 = 0{,}92$."
      },
      {
        "q": "Comment obtient-on le taux d'évolution global de plusieurs évolutions successives ?",
        "a": "On multiplie les coefficients multiplicateurs, puis on retranche $1$."
      },
      {
        "q": "Coefficient de l'évolution réciproque d'une évolution de coefficient $CM$ ?",
        "a": "L'inverse $\\frac{1}{CM}$."
      },
      {
        "q": "Que contient $A \\cap B$ ? et $A \\cup B$ ?",
        "a": "$A \\cap B$ : les éléments de $A$ et de $B$ à la fois ; $A \\cup B$ : les éléments de $A$ ou de $B$ (ou des deux)."
      },
      {
        "q": "Formule du cardinal d'une réunion ?",
        "a": "$\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$."
      },
      {
        "q": "Cardinal de $A \\times B$ si $A$ a $3$ éléments et $B$ en a $4$ ?",
        "a": "$3 \\times 4 = 12$ couples."
      },
      {
        "q": "Le « ou » mathématique est-il inclusif ou exclusif ?",
        "a": "Inclusif : « $P$ ou $Q$ » est vraie lorsque l'une au moins des deux est vraie."
      },
      {
        "q": "Réciproque de « si $P$, alors $Q$ » ?",
        "a": "« si $Q$, alors $P$ »."
      },
      {
        "q": "Contraposée de « si $P$, alors $Q$ » ?",
        "a": "« si non $Q$, alors non $P$ » ; elle a la même valeur de vérité que l'implication."
      },
      {
        "q": "Si « $P$ implique $Q$ » est vraie, que dit-on de $Q$ ?",
        "a": "$Q$ est une condition nécessaire pour $P$ (et $P$ est une condition suffisante pour $Q$)."
      },
      {
        "q": "Que faut-il pour prouver qu'une affirmation générale est fausse ?",
        "a": "Un seul contre-exemple suffit."
      },
      {
        "q": "Identité ou équation : $(x - 1)(x + 1) = x^2 - 1$ ?",
        "a": "Une identité : elle est vraie pour tout réel $x$."
      }
    ]
  },
  "1T2": { // cours : js/data/cours/1T2.js
    "flashcards": [
      {
        "q": "Indice du premier élément d'une liste ?",
        "a": "$0$."
      },
      {
        "q": "Valeurs prises par `k` dans `for k in range(4)` ?",
        "a": "$0$, $1$, $2$ et $3$."
      },
      {
        "q": "Que fait `L.append(x)` ?",
        "a": "Elle ajoute `x` à la fin de la liste `L`."
      },
      {
        "q": "Que donne `[2 * k for k in range(4)]` ?",
        "a": "`[0, 2, 4, 6]`."
      },
      {
        "q": "Valeur initiale d'un accumulateur de somme ? de produit ?",
        "a": "$0$ pour une somme, $1$ pour un produit."
      },
      {
        "q": "À quoi sert un compteur ?",
        "a": "À compter le nombre de fois qu'une condition est réalisée : on l'initialise à $0$ et on ajoute $1$ à chaque fois."
      },
      {
        "q": "Quand utiliser `while` plutôt que `for` ?",
        "a": "Lorsque le nombre de tours n'est pas connu à l'avance, par exemple pour chercher un seuil."
      },
      {
        "q": "Comment simuler une épreuve de Bernoulli de paramètre $0{,}3$ ?",
        "a": "Avec le test `random() < 0.3`, vrai avec la probabilité $0{,}3$."
      },
      {
        "q": "Différence entre `=` et `==` ?",
        "a": "`=` affecte une valeur à une variable ; `==` teste l'égalité et renvoie `True` ou `False`."
      },
      {
        "q": "Comment calculer la moyenne des éléments d'une liste `L` ?",
        "a": "On calcule la somme avec un accumulateur, puis on la divise par `len(L)`."
      }
    ]
  },
  "1T3": { // cours : js/data/cours/1T3.js
    "flashcards": [
      {
        "q": "Terme général d'une suite arithmétique de premier terme $u(0)$ et de raison $r$ ?",
        "a": "$u(n) = u(0) + nr$."
      },
      {
        "q": "Terme général d'une suite géométrique de premier terme $u(0)$ et de raison $q$ ?",
        "a": "$u(n) = u(0) \\times q^n$."
      },
      {
        "q": "Raison associée à une hausse de $4\\,\\%$ par an ?",
        "a": "$q = 1{,}04$."
      },
      {
        "q": "Raison associée à une baisse de $15\\,\\%$ par an ?",
        "a": "$q = 0{,}85$."
      },
      {
        "q": "Sens de variation d'une suite arithmétique de raison $-2$ ?",
        "a": "Décroissante, car $r < 0$."
      },
      {
        "q": "Sens de variation d'une suite géométrique de premier terme positif et de raison $0{,}8$ ?",
        "a": "Décroissante, car $0 < q < 1$."
      },
      {
        "q": "Comment démontrer qu'une suite est arithmétique ?",
        "a": "On montre que $u(n + 1) - u(n)$ est une constante, indépendante de $n$."
      },
      {
        "q": "Que vaut $1 + 2 + \\dots + 100$ ?",
        "a": "$1 + 100 = 2 + 99 = \\dots = 50 + 51 = 101$ : $50$ paires de $101$, soit $5\\,050$."
      },
      {
        "q": "Comment calculer $u(0) + u(1) + \\dots + u(n)$ avec Python ?",
        "a": "Avec un accumulateur : `s = 0`, puis, dans une boucle, `s = s + u` et passage au terme suivant (attention : $n + 1$ termes)."
      },
      {
        "q": "Croissance linéaire ou exponentielle : quelle suite correspond à chacune ?",
        "a": "Linéaire : suite arithmétique ; exponentielle : suite géométrique."
      },
      {
        "q": "Combien de termes entre $u(0)$ et $u(9)$ inclus ?",
        "a": "$10$ termes."
      }
    ]
  },
  "1T4": { // cours : js/data/cours/1T4.js
    "flashcards": [
      {
        "q": "Formule du taux de variation de $f$ entre $a$ et $b$ ?",
        "a": "$\\frac{f(b) - f(a)}{b - a}$, la pente de la sécante."
      },
      {
        "q": "Allure de la parabole de $f(x) = ax^2 + bx + c$ si $a < 0$ ?",
        "a": "Tournée vers le bas : $f$ admet un maximum."
      },
      {
        "q": "Sommet de la parabole de $f(x) = ax^2 + c$ ?",
        "a": "Le point $(0 ; c)$."
      },
      {
        "q": "Racines de $f(x) = a(x - x_1)(x - x_2)$ ?",
        "a": "$x_1$ et $x_2$."
      },
      {
        "q": "Axe de symétrie de la parabole de $a(x - x_1)(x - x_2)$ ?",
        "a": "La droite d'équation $x = \\frac{x_1 + x_2}{2}$."
      },
      {
        "q": "Si $f(-1) = f(7)$, quel est l'axe de symétrie de la parabole ?",
        "a": "La droite d'équation $x = 3$."
      },
      {
        "q": "Comment vérifier que $x_1$ est une racine de $f$ ?",
        "a": "On calcule $f(x_1)$ et l'on vérifie que le résultat est $0$."
      },
      {
        "q": "Connaissant une racine $x_1$ de $ax^2 + bx + c$, comment trouver l'autre ?",
        "a": "On écrit $a \\times x_1 \\times x_2 = c$ et l'on résout en $x_2$."
      },
      {
        "q": "Signe de $a(x - x_1)(x - x_2)$ à l'extérieur des racines ?",
        "a": "Le signe de $a$."
      },
      {
        "q": "Variations de $f(x) = 2(x - 1)(x - 3)$ ?",
        "a": "Décroissante sur $]-\\infty ; 2]$, croissante sur $[2 ; +\\infty[$ ; minimum $f(2) = -2$."
      }
    ]
  },
  "1T5": { // cours : js/data/cours/1T5.js
    "flashcards": [
      {
        "q": "Que vaut la dérivée de $x^3$ ?",
        "a": "$3x^2$."
      },
      {
        "q": "Dérivée de $5x^2 - 7x + 2$ ?",
        "a": "$10x - 7$ (la constante disparaît)."
      },
      {
        "q": "Équation de la tangente au point d'abscisse $a$ ?",
        "a": "$y = f'(a)(x - a) + f(a)$."
      },
      {
        "q": "Que représente géométriquement $f'(a)$ ?",
        "a": "Le coefficient directeur de la tangente à la courbe au point d'abscisse $a$."
      },
      {
        "q": "Que représente le taux de variation $\\frac{f(a + h) - f(a)}{h}$ ?",
        "a": "Le coefficient directeur de la sécante entre les points d'abscisses $a$ et $a + h$."
      },
      {
        "q": "Que signifie $f'(x) > 0$ sur un intervalle ?",
        "a": "$f$ est strictement croissante sur cet intervalle."
      },
      {
        "q": "À quelle condition la tangente au point d'abscisse $a$ est-elle horizontale ?",
        "a": "Lorsque $f'(a) = 0$."
      },
      {
        "q": "Quand $f$ admet-elle un maximum local en $a$ ?",
        "a": "Quand $f'$ s'annule en $a$ en passant du signe $+$ au signe $-$."
      },
      {
        "q": "En quelle abscisse la dérivée de $ax^2 + bx + c$ s'annule-t-elle ?",
        "a": "En $x = -\\frac{b}{2a}$, puisque $f'(x) = 2ax + b$."
      },
      {
        "q": "Si $d(t)$ est la distance parcourue à l'instant $t$, que représente $d'(t)$ ?",
        "a": "La vitesse instantanée à l'instant $t$."
      }
    ]
  },
  "1T6": { // cours : js/data/cours/1T6.js
    "flashcards": [
      {
        "q": "Coordonnées du point moyen ?",
        "a": "$G(\\bar{x} ; \\bar{y})$ : moyenne des $x_i$ et moyenne des $y_i$."
      },
      {
        "q": "Qu'est-ce qu'un nuage de points ?",
        "a": "L'ensemble des points $M_i(x_i ; y_i)$ d'une série à deux variables."
      },
      {
        "q": "Quand peut-on envisager un ajustement affine ?",
        "a": "Quand les points du nuage sont à peu près alignés (nuage de forme allongée)."
      },
      {
        "q": "Par quel point passe la droite d'ajustement donnée par la calculatrice ?",
        "a": "Par le point moyen $G$."
      },
      {
        "q": "Comment obtenir $b$ si l'on connaît $a$ et $G$ ?",
        "a": "$b = \\bar{y} - a\\bar{x}$."
      },
      {
        "q": "Qu'est-ce qu'une interpolation ?",
        "a": "Une estimation pour une valeur située à l'intérieur de la plage des données."
      },
      {
        "q": "Qu'est-ce qu'une extrapolation ?",
        "a": "Une prévision pour une valeur située en dehors de la plage des données."
      },
      {
        "q": "Coefficient directeur de la droite passant par $A$ et $B$ ?",
        "a": "$a = \\frac{y_B - y_A}{x_B - x_A}$."
      },
      {
        "q": "Fréquence conditionnelle de $B$ parmi $A$ ?",
        "a": "Effectif de $A \\cap B$ divisé par l'effectif de $A$."
      },
      {
        "q": "Une forte corrélation prouve-t-elle un lien de cause à effet ?",
        "a": "Non : elle constate une tendance commune, sans prouver de causalité."
      }
    ]
  },
  "1T7": { // cours : js/data/cours/1T7.js
    "flashcards": [
      {
        "q": "Formule de $P_A(B)$ ?",
        "a": "$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$, avec $P(A) \\neq 0$."
      },
      {
        "q": "Probabilité d'un chemin dans un arbre pondéré ?",
        "a": "Le produit des probabilités inscrites sur ses branches."
      },
      {
        "q": "Formule des probabilités totales avec $A$ et $\\bar{A}$ ?",
        "a": "$P(B) = P(A) P_A(B) + P(\\bar{A}) P_{\\bar{A}}(B)$."
      },
      {
        "q": "Quand $A$ et $B$ sont-ils indépendants ?",
        "a": "Quand $P(A \\cap B) = P(A) \\times P(B)$, autrement dit $P_A(B) = P(B)$."
      },
      {
        "q": "Formule de l'espérance d'une variable aléatoire ?",
        "a": "$E(X) = x_1 p_1 + x_2 p_2 + \\dots + x_k p_k$."
      },
      {
        "q": "Quand dit-on qu'un jeu est équitable ?",
        "a": "Quand l'espérance du gain algébrique est nulle."
      },
      {
        "q": "Qu'est-ce qu'une épreuve de Bernoulli ?",
        "a": "Une expérience aléatoire à deux issues : succès (probabilité $p$) et échec ($1 - p$)."
      },
      {
        "q": "Probabilité d'au moins un succès en $n$ épreuves de Bernoulli indépendantes ?",
        "a": "$1 - (1 - p)^n$."
      },
      {
        "q": "Quelle proportion des fréquences simulées se trouve dans $[p - 2s ; p + 2s]$ ?",
        "a": "Environ $95\\,\\%$."
      },
      {
        "q": "Comment diviser par $2$ la dispersion des fréquences d'échantillonnage ?",
        "a": "En multipliant la taille de l'échantillon par $4$."
      }
    ]
  }};

window.MATHS_EXERCISES_1TECHNO = {
  "1T1": [
    {
      "id": "1T1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Cardinal d'une réunion",
      "skill": "Dénombrer une réunion d'ensembles",
      "statement": "Dans une classe de $30$ élèves, $18$ suivent l'option anglais renforcé, $12$ l'option espagnol renforcé et $5$ suivent les deux. Combien d'élèves suivent au moins l'une des deux options ?",
      "options": [
        "$25$",
        "$30$",
        "$35$",
        "$20$"
      ],
      "correctIndex": 0,
      "answer": "$25$",
      "hint1": "Les éléments de l'intersection sont comptés deux fois quand on additionne les deux effectifs : on utilise $\\text{Card}(A \\cup B) = \\text{Card}(A) + \\text{Card}(B) - \\text{Card}(A \\cap B)$.",
      "hint2": "Ici $\\text{Card}(A) + \\text{Card}(B) = 18 + 12$ ; il reste à retrancher l'effectif de ceux qui suivent les deux options.",
      "solution": "$\\text{Card}(A \\cup B) = 18 + 12 - 5 = 25$. Donc $25$ élèves suivent au moins une des deux options (et $5$ n'en suivent aucune)."
    },
    {
      "id": "1T1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Contre-exemple",
      "skill": "Réfuter une affirmation par un contre-exemple",
      "statement": "Quelle valeur de $x$ est un contre-exemple à l'affirmation « pour tout réel $x$, $x^2 \\geqslant x$ » ?",
      "options": [
        "$x = 0{,}5$",
        "$x = 2$",
        "$x = -1$",
        "$x = 0$"
      ],
      "correctIndex": 0,
      "answer": "$x = 0{,}5$",
      "hint1": "Un contre-exemple est une valeur pour laquelle l'affirmation est fausse : ici, une valeur pour laquelle le carré est strictement plus petit que le nombre.",
      "hint2": "Pour $x = 2$, on a $x^2 = 4 \\geqslant 2$ : ce n'est pas un contre-exemple. Teste de même les autres valeurs.",
      "solution": "Pour $x = 0{,}5$ : $x^2 = 0{,}25$ et $0{,}25 < 0{,}5$. L'inégalité est fausse pour cette valeur, donc l'affirmation est fausse. (Pour $2$, $-1$ et $0$, l'inégalité est vraie.)"
    },
    {
      "id": "1T1-3",
      "tier": 1,
      "type": "mcq",
      "title": "Appliquer un pourcentage",
      "skill": "Calculer un pourcentage d'une quantité",
      "statement": "Un festival a accueilli $240$ bénévoles, dont $35\\,\\%$ venaient pour la première fois. Combien de bénévoles venaient pour la première fois ?",
      "options": [
        "$84$",
        "$8{,}4$",
        "$156$",
        "$96$"
      ],
      "correctIndex": 0,
      "answer": "$84$",
      "hint1": "Prendre $t\\,\\%$ d'une quantité revient à la multiplier par $\\frac{t}{100}$.",
      "hint2": "On calcule $240 \\times 0{,}35$, par exemple comme $240 \\times 0{,}3 + 240 \\times 0{,}05$.",
      "solution": "$240 \\times 0{,}35 = 72 + 12 = 84$. Donc $84$ bénévoles venaient pour la première fois (et $156$ étaient déjà venus)."
    },
    {
      "id": "1T1-4",
      "tier": 2,
      "type": "mcq",
      "title": "Complémentaire et intersection",
      "skill": "Déterminer une intersection avec un complémentaire",
      "statement": "On considère $E = \\{1 ; 2 ; 3 ; 4 ; 5 ; 6 ; 7 ; 8 ; 9 ; 10\\}$, $A$ l'ensemble des nombres pairs de $E$ et $B = \\{1 ; 2 ; 3 ; 4\\}$. Déterminer $\\overline{A} \\cap B$.",
      "options": [
        "$\\{1 ; 3\\}$",
        "$\\{2 ; 4\\}$",
        "$\\{1 ; 2 ; 3 ; 4 ; 5 ; 7 ; 9\\}$",
        "$\\{5 ; 7 ; 9\\}$"
      ],
      "correctIndex": 0,
      "answer": "$\\{1 ; 3\\}$",
      "hint1": "On écrit d'abord le complémentaire (les éléments de $E$ qui ne sont pas dans $A$), puis on ne garde que ceux qui sont aussi dans $B$.",
      "hint2": "$\\overline{A}$ est l'ensemble des nombres impairs de $E$ : $\\{1 ; 3 ; 5 ; 7 ; 9\\}$.",
      "solution": "$\\overline{A} = \\{1 ; 3 ; 5 ; 7 ; 9\\}$ et $B = \\{1 ; 2 ; 3 ; 4\\}$. Les éléments communs sont $1$ et $3$, donc $\\overline{A} \\cap B = \\{1 ; 3\\}$. ($\\{1 ; 2 ; 3 ; 4 ; 5 ; 7 ; 9\\}$ est la réunion, pas l'intersection.)"
    },
    {
      "id": "1T1-5",
      "tier": 3,
      "type": "mcq",
      "title": "Évolution réciproque",
      "skill": "Calculer un taux d'évolution réciproque",
      "statement": "Le prix d'un vélo a augmenté de $25\\,\\%$. Quelle baisse, en pourcentage, ramènerait le prix à sa valeur initiale ?",
      "options": [
        "Une baisse de $20\\,\\%$",
        "Une baisse de $25\\,\\%$",
        "Une baisse de $75\\,\\%$",
        "Une baisse de $80\\,\\%$"
      ],
      "correctIndex": 0,
      "answer": "Une baisse de $20\\,\\%$",
      "hint1": "Le coefficient de l'évolution réciproque est l'inverse du coefficient multiplicateur de l'évolution de départ.",
      "hint2": "La hausse correspond au coefficient $1{,}25 = \\frac{5}{4}$ ; calcule son inverse.",
      "solution": "Le coefficient réciproque est $\\frac{1}{1{,}25} = \\frac{4}{5} = 0{,}8$, et $0{,}8 - 1 = -0{,}2$. Il faut donc une baisse de $20\\,\\%$. Une baisse de $25\\,\\%$ donnerait $1{,}25 \\times 0{,}75 = 0{,}9375$ : on ne reviendrait pas au prix initial."
    },
    {
      "id": "1T1-6",
      "tier": 3,
      "type": "mcq",
      "title": "Contraposée",
      "skill": "Formuler la contraposée d'une implication",
      "statement": "On considère l'implication : « si un entier est un multiple de $6$, alors il est pair ». Quelle est sa contraposée ?",
      "options": [
        "Si un entier n'est pas pair, alors il n'est pas un multiple de $6$.",
        "Si un entier est pair, alors il est un multiple de $6$.",
        "Si un entier n'est pas un multiple de $6$, alors il n'est pas pair.",
        "Si un entier est un multiple de $6$, alors il n'est pas pair."
      ],
      "correctIndex": 0,
      "answer": "Si un entier n'est pas pair, alors il n'est pas un multiple de $6$.",
      "hint1": "La contraposée de « si $P$, alors $Q$ » est « si non $Q$, alors non $P$ » : on nie les deux propositions et on échange leurs places.",
      "hint2": "Ici $P$ : « l'entier est un multiple de $6$ » et $Q$ : « l'entier est pair ». Écris non $Q$ puis non $P$.",
      "solution": "La contraposée est « si un entier n'est pas pair, alors il n'est pas un multiple de $6$ ». Elle est vraie, comme l'implication de départ. La phrase « si un entier est pair, alors il est un multiple de $6$ » est la réciproque, qui est fausse ($4$ est un contre-exemple)."
    },
    {
      "id": "1T1-7",
      "tier": 4,
      "type": "mcq",
      "title": "Évolutions successives",
      "skill": "Calculer un taux d'évolution global",
      "statement": "Le nombre d'abonnés d'une médiathèque augmente de $20\\,\\%$ la première année, baisse de $10\\,\\%$ la deuxième, puis augmente de $5\\,\\%$ la troisième. Quel est le taux d'évolution global sur les trois ans ?",
      "options": [
        "$+13{,}4\\,\\%$",
        "$+15\\,\\%$",
        "$+11{,}4\\,\\%$",
        "$+3{,}4\\,\\%$"
      ],
      "correctIndex": 0,
      "answer": "$+13{,}4\\,\\%$",
      "hint1": "Pour des évolutions successives, on multiplie les coefficients multiplicateurs, puis on retranche $1$ pour obtenir le taux global.",
      "hint2": "Les coefficients sont $1{,}2$, $0{,}9$ et $1{,}05$ ; commence par $1{,}2 \\times 0{,}9$.",
      "solution": "$1{,}2 \\times 0{,}9 = 1{,}08$, puis $1{,}08 \\times 1{,}05 = 1{,}134$. Le coefficient global est $1{,}134$, soit un taux de $+13{,}4\\,\\%$. Additionner les pourcentages ($20 - 10 + 5 = 15$) est une erreur."
    },
    {
      "id": "1T1-8",
      "tier": 4,
      "type": "mcq",
      "title": "Condition nécessaire, condition suffisante",
      "skill": "Reconnaître une condition nécessaire ou suffisante",
      "statement": "Pour un réel $x$, la condition « $x > 3$ » est-elle nécessaire, suffisante, les deux ou aucune des deux pour avoir « $x^2 > 9$ » ?",
      "options": [
        "Suffisante, mais pas nécessaire",
        "Nécessaire, mais pas suffisante",
        "Nécessaire et suffisante",
        "Ni nécessaire ni suffisante"
      ],
      "correctIndex": 0,
      "answer": "Suffisante, mais pas nécessaire",
      "hint1": "On étudie l'implication « si $P$, alors $Q$ » (vraie : $P$ est suffisante), puis sa réciproque (vraie : $P$ est aussi nécessaire). Un contre-exemple suffit à réfuter l'une d'elles.",
      "hint2": "Si $x > 3$, alors $x^2 > 9$ car les deux membres sont positifs. Cherche ensuite un réel négatif dont le carré dépasse $9$.",
      "solution": "Si $x > 3$, alors $x^2 > 9$ : la condition est suffisante. Mais pour $x = -4$, on a $x^2 = 16 > 9$ alors que $x < 3$ : la réciproque est fausse, la condition n'est pas nécessaire. Elle est donc suffisante, mais pas nécessaire."
    }
  ],
  "1T2": [
    {
      "id": "1T2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Indice dans une liste",
      "skill": "Accéder à un élément d'une liste par son indice",
      "statement": "Qu'affiche le programme suivant ?\n```python\nL = [4, 7, 1, 9, 3]\nprint(L[2])\n```",
      "options": [
        "$1$",
        "$7$",
        "$9$",
        "$3$"
      ],
      "correctIndex": 0,
      "answer": "$1$",
      "hint1": "En Python, les indices d'une liste commencent à $0$ : le premier élément a l'indice $0$, le suivant a l'indice suivant, et ainsi de suite.",
      "hint2": "`L[0]` vaut $4$ et `L[1]` vaut $7$ ; continue d'un rang.",
      "solution": "Les indices sont $0$, $1$, $2$, … : `L[0] = 4`, `L[1] = 7`, `L[2] = 1`. Le programme affiche $1$. Répondre $7$ revient à oublier que l'on commence à $0$."
    },
    {
      "id": "1T2-2",
      "tier": 1,
      "type": "mcq",
      "title": "Affectations successives",
      "skill": "Suivre des affectations successives",
      "statement": "Que vaut la variable `a` à la fin du programme ?\n```python\na = 5\nb = a + 2\na = b * 3\n```",
      "options": [
        "$21$",
        "$15$",
        "$7$",
        "$17$"
      ],
      "correctIndex": 0,
      "answer": "$21$",
      "hint1": "On exécute les lignes dans l'ordre ; une affectation utilise les valeurs des variables au moment où elle est exécutée.",
      "hint2": "Après la deuxième ligne, `b` vaut $7$ ; la troisième ligne utilise cette valeur.",
      "solution": "`a` vaut $5$, puis `b = 5 + 2 = 7`, puis `a = 7 * 3 = 21`. À la fin, `a` vaut $21$."
    },
    {
      "id": "1T2-3",
      "tier": 2,
      "type": "mcq",
      "title": "Accumulateur de somme",
      "skill": "Programmer un accumulateur",
      "statement": "Que vaut `s` à la fin du programme ?\n```python\ns = 0\nfor k in range(1, 5):\n    s = s + k * k\n```",
      "options": [
        "$30$",
        "$14$",
        "$55$",
        "$10$"
      ],
      "correctIndex": 0,
      "answer": "$30$",
      "hint1": "`range(a, b)` va de $a$ à $b - 1$ ; à chaque tour, on ajoute la quantité calculée à l'accumulateur.",
      "hint2": "`k` prend les valeurs $1$, $2$, $3$, $4$ ; on ajoute successivement $1$, $4$, …",
      "solution": "`k` prend les valeurs $1$, $2$, $3$ et $4$, donc `s = 1 + 4 + 9 + 16 = 30`. ($55$ correspondrait à aller jusqu'à $5$ et $10$ à la somme des `k` sans les élever au carré.)"
    },
    {
      "id": "1T2-4",
      "tier": 2,
      "type": "mcq",
      "title": "Liste en compréhension",
      "skill": "Construire une liste en compréhension",
      "statement": "Quelle liste est construite par l'instruction `L = [2 * k + 1 for k in range(4)]` ?",
      "options": [
        "`[1, 3, 5, 7]`",
        "`[3, 5, 7, 9]`",
        "`[1, 3, 5, 7, 9]`",
        "`[0, 2, 4, 6]`"
      ],
      "correctIndex": 0,
      "answer": "`[1, 3, 5, 7]`",
      "hint1": "La liste contient la valeur de l'expression pour chaque valeur de `k` parcourue, dans l'ordre.",
      "hint2": "`range(4)` donne $0$, $1$, $2$, $3$ ; pour $k = 0$, l'expression vaut $1$.",
      "solution": "Pour $k = 0, 1, 2, 3$ : $2k + 1$ vaut $1$, $3$, $5$, $7$. Donc `L = [1, 3, 5, 7]` : la liste a $4$ éléments, car `range(4)` s'arrête à $3$."
    },
    {
      "id": "1T2-5",
      "tier": 3,
      "type": "mcq",
      "title": "Compteur conditionnel",
      "skill": "Programmer un compteur",
      "statement": "Que vaut `c` à la fin du programme ?\n```python\nL = [12, 5, 18, 7, 20, 9]\nc = 0\nfor x in L:\n    if x >= 10:\n        c = c + 1\n```",
      "options": [
        "$3$",
        "$2$",
        "$50$",
        "$6$"
      ],
      "correctIndex": 0,
      "answer": "$3$",
      "hint1": "Un compteur augmente de $1$ seulement lorsque la condition est vraie ; il ne cumule pas les valeurs.",
      "hint2": "Parcours la liste : `12` vérifie la condition, `5` non, …",
      "solution": "Les éléments supérieurs ou égaux à $10$ sont $12$, $18$ et $20$ : `c` vaut $3$. ($50$ serait leur somme, et $6$ le nombre total d'éléments.)"
    },
    {
      "id": "1T2-6",
      "tier": 3,
      "type": "mcq",
      "title": "Fonction et accumulateur de produit",
      "skill": "Écrire et utiliser une fonction",
      "statement": "On considère la fonction suivante. Que renvoie `f(5)` ?\n```python\ndef f(n):\n    p = 1\n    for k in range(n):\n        p = p * 2\n    return p\n```",
      "options": [
        "$32$",
        "$10$",
        "$16$",
        "$64$"
      ],
      "correctIndex": 0,
      "answer": "$32$",
      "hint1": "La boucle s'exécute autant de fois que l'indique `range` ; à chaque tour, l'accumulateur est multiplié par le même nombre.",
      "hint2": "Pour `n = 5`, la boucle fait $5$ tours et `p` part de $1$.",
      "solution": "`p` est multiplié $5$ fois par $2$ : à la fin, `p` vaut $2^5 = 32$. La fonction renvoie $2^n$ ; ici, `f(5)` vaut $32$."
    },
    {
      "id": "1T2-7",
      "tier": 4,
      "type": "mcq",
      "title": "Boucle de seuil",
      "skill": "Déterminer un seuil avec une boucle while",
      "statement": "Une somme de $100$ euros augmente de $10\\,\\%$ par an. Que vaut `n` à la fin du programme ?\n```python\nu = 100\nn = 0\nwhile u < 200:\n    u = u * 1.1\n    n = n + 1\n```",
      "options": [
        "$8$",
        "$7$",
        "$10$",
        "$9$"
      ],
      "correctIndex": 0,
      "answer": "$8$",
      "hint1": "La boucle s'arrête au premier tour où la condition devient fausse ; `n` compte les tours effectués.",
      "hint2": "Calcule les valeurs successives de `u` : $110$ ; $121$ ; $133{,}1$ ; …",
      "solution": "On trouve successivement $110$ ; $121$ ; $133{,}1$ ; $146{,}41$ ; $161{,}05$ ; $177{,}16$ ; $194{,}87$ (pour $n = 7$), puis $214{,}36$ pour $n = 8$. La somme double donc au bout de $8$ ans, et `n` vaut $8$. Avec $10$ ans, on aurait ajouté $10\\,\\%$ de $100$ chaque année, ce qui est un raisonnement arithmétique."
    },
    {
      "id": "1T2-8",
      "tier": 4,
      "type": "mcq",
      "title": "Simulation de Bernoulli",
      "skill": "Simuler une expérience aléatoire",
      "statement": "On exécute le programme suivant. De quelle valeur le nombre affiché est-il probablement proche ?\n```python\nfrom random import random\nc = 0\nfor i in range(1000):\n    if random() < 0.3:\n        c = c + 1\nprint(c / 1000)\n```",
      "options": [
        "$0{,}3$",
        "$0{,}7$",
        "$300$",
        "$3$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}3$",
      "hint1": "Le test `random() < p` est vrai avec la probabilité $p$ ; sur un grand nombre de répétitions, la fréquence des succès est proche de $p$.",
      "hint2": "`c` compte les succès sur $1000$ essais ; le programme affiche `c / 1000`, une fréquence.",
      "solution": "À chaque tour, le succès a la probabilité $0{,}3$. `c` est en général proche de $300$, donc la fréquence `c / 1000` affichée est proche de $0{,}3$. Le résultat change d'une exécution à l'autre."
    }
  ],
  "1T3": [
    {
      "id": "1T3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Terme d'une suite arithmétique",
      "skill": "Calculer un terme d'une suite arithmétique",
      "statement": "La suite $u$ est arithmétique, de premier terme $u(0) = 7$ et de raison $3$. Calculer $u(10)$.",
      "options": [
        "$37$",
        "$40$",
        "$30$",
        "$21$"
      ],
      "correctIndex": 0,
      "answer": "$37$",
      "hint1": "Le terme général d'une suite arithmétique est $u(n) = u(0) + nr$.",
      "hint2": "On remplace : $u(10) = 7 + 10 \\times 3$.",
      "solution": "$u(10) = 7 + 10 \\times 3 = 7 + 30 = 37$. ($40$ correspond à $11$ ajouts de la raison au lieu de $10$.)"
    },
    {
      "id": "1T3-2",
      "tier": 1,
      "type": "mcq",
      "title": "Terme d'une suite géométrique",
      "skill": "Calculer un terme d'une suite géométrique",
      "statement": "La suite $v$ est géométrique, de premier terme $v(0) = 5$ et de raison $2$. Calculer $v(4)$.",
      "options": [
        "$80$",
        "$40$",
        "$160$",
        "$13$"
      ],
      "correctIndex": 0,
      "answer": "$80$",
      "hint1": "Le terme général d'une suite géométrique est $v(n) = v(0) \\times q^n$.",
      "hint2": "On remplace : $v(4) = 5 \\times 2^4$.",
      "solution": "$v(4) = 5 \\times 2^4 = 5 \\times 16 = 80$. On vérifie de proche en proche : $5$ ; $10$ ; $20$ ; $40$ ; $80$. ($13 = 5 + 4 \\times 2$ serait le résultat d'une suite arithmétique.)"
    },
    {
      "id": "1T3-3",
      "tier": 2,
      "type": "mcq",
      "title": "Nature d'une suite",
      "skill": "Reconnaître une suite arithmétique",
      "statement": "La suite $u$ est définie pour tout entier naturel $n$ par $u(n) = 3n + 2$. Que peut-on dire de $u$ ?",
      "options": [
        "Elle est arithmétique de raison $3$.",
        "Elle est arithmétique de raison $2$.",
        "Elle est géométrique de raison $3$.",
        "Elle n'est ni arithmétique ni géométrique."
      ],
      "correctIndex": 0,
      "answer": "Elle est arithmétique de raison $3$.",
      "hint1": "On calcule la différence $u(n + 1) - u(n)$ : si elle ne dépend pas de $n$, la suite est arithmétique et cette différence est la raison.",
      "hint2": "$u(n + 1) = 3(n + 1) + 2 = 3n + 5$ ; soustrais $u(n)$.",
      "solution": "$u(n + 1) - u(n) = (3n + 5) - (3n + 2) = 3$ pour tout $n$. La suite est arithmétique de raison $3$ et de premier terme $u(0) = 2$."
    },
    {
      "id": "1T3-4",
      "tier": 2,
      "type": "mcq",
      "title": "Modéliser une évolution à taux constant",
      "skill": "Exprimer une suite géométrique en fonction de n",
      "statement": "Une association compte $2000$ adhérents en 2025, et ce nombre augmente de $4\\,\\%$ par an. On note $u(n)$ le nombre d'adhérents en $2025 + n$. Quelle expression convient ?",
      "options": [
        "$u(n) = 2000 \\times 1{,}04^n$",
        "$u(n) = 2000 + 0{,}04n$",
        "$u(n) = 2000 \\times 0{,}04^n$",
        "$u(n) = 2000 + 80n$"
      ],
      "correctIndex": 0,
      "answer": "$u(n) = 2000 \\times 1{,}04^n$",
      "hint1": "Augmenter de $t\\,\\%$, c'est multiplier par $1 + \\frac{t}{100}$ ; une multiplication répétée par le même nombre donne une suite géométrique.",
      "hint2": "Chaque année, on multiplie par $1{,}04$ : $u(n + 1) = 1{,}04 \\times u(n)$.",
      "solution": "$u$ est géométrique de premier terme $u(0) = 2000$ et de raison $1{,}04$, donc $u(n) = 2000 \\times 1{,}04^n$. L'expression $2000 + 80n$ ajoute toujours $4\\,\\%$ de l'effectif de 2025 : elle décrit une croissance linéaire, pas une évolution à taux constant."
    },
    {
      "id": "1T3-5",
      "tier": 3,
      "type": "mcq",
      "title": "Seuil d'une suite arithmétique",
      "skill": "Déterminer un seuil",
      "statement": "Un réservoir contient $1200$ litres et perd $45$ litres par jour. On note $u(n)$ le volume, en litres, au bout de $n$ jours, avec $u(n) = 1200 - 45n$. À partir de combien de jours le volume est-il inférieur à $500$ litres ?",
      "options": [
        "$16$",
        "$15$",
        "$27$",
        "$11$"
      ],
      "correctIndex": 0,
      "answer": "$16$",
      "hint1": "On résout l'inéquation obtenue avec la formule explicite, puis on prend le plus petit entier qui convient et l'on vérifie avec deux termes consécutifs.",
      "hint2": "$1200 - 45n < 500$ équivaut à $45n > 700$.",
      "solution": "$45n > 700 \\iff n > \\frac{700}{45} \\approx 15{,}6$. Le plus petit entier qui convient est $16$. Vérification : $u(15) = 525$ et $u(16) = 480$. Le volume passe sous $500$ litres au bout de $16$ jours."
    },
    {
      "id": "1T3-6",
      "tier": 3,
      "type": "mcq",
      "title": "Sens de variation",
      "skill": "Déterminer le sens de variation d'une suite géométrique",
      "statement": "La suite $u$ est définie pour tout entier naturel $n$ par $u(n) = 50 \\times 0{,}9^n$. Quel est son sens de variation ?",
      "options": [
        "Elle est décroissante.",
        "Elle est croissante.",
        "Elle est constante.",
        "Elle n'est ni croissante ni décroissante."
      ],
      "correctIndex": 0,
      "answer": "Elle est décroissante.",
      "hint1": "Une suite géométrique de premier terme strictement positif est croissante si sa raison est supérieure à $1$ et décroissante si sa raison est comprise entre $0$ et $1$.",
      "hint2": "Le premier terme est $50$ et la raison est $0{,}9$ ; compare la raison à $1$.",
      "solution": "$u$ est géométrique de premier terme $50 > 0$ et de raison $q = 0{,}9$, avec $0 < q < 1$ : elle est décroissante. On le vérifie : $u(0) = 50$, $u(1) = 45$, $u(2) = 40{,}5$."
    },
    {
      "id": "1T3-7",
      "tier": 4,
      "type": "mcq",
      "title": "Somme de termes arithmétiques",
      "skill": "Calculer une somme de termes consécutifs",
      "statement": "La suite $u$ est arithmétique de premier terme $u(0) = 4$ et de raison $3$. Calculer $S = u(0) + u(1) + \\dots + u(9)$.",
      "options": [
        "$175$",
        "$144$",
        "$190$",
        "$35$"
      ],
      "correctIndex": 0,
      "answer": "$175$",
      "hint1": "Regroupe le premier et le dernier terme, le deuxième et l'avant-dernier, etc. : ces paires ont toutes la même somme. On peut aussi écrire les termes et les additionner.",
      "hint2": "De $u(0)$ à $u(9)$, il y a $10$ termes, donc $5$ paires ; calcule d'abord $u(9) = 4 + 9 \\times 3$.",
      "solution": "Les termes sont $4$, $7$, $10$, …, $u(9) = 4 + 27 = 31$ : il y en a $10$. Les paires $4 + 31$, $7 + 28$, … valent toutes $35$ et il y en a $5$, donc $S = 5 \\times 35 = 175$. ($144$ correspond à $9$ termes seulement.)"
    },
    {
      "id": "1T3-8",
      "tier": 4,
      "type": "mcq",
      "title": "Somme de termes géométriques",
      "skill": "Calculer une somme de termes d'une suite géométrique",
      "statement": "On admet que, pour tout réel $q \\neq 1$ et tout entier naturel $n$, $1 + q + q^2 + \\dots + q^n = \\frac{q^{n + 1} - 1}{q - 1}$. Calculer $S = 1 + 2 + 2^2 + \\dots + 2^9$.",
      "options": [
        "$1023$",
        "$1024$",
        "$511$",
        "$2047$"
      ],
      "correctIndex": 0,
      "answer": "$1023$",
      "hint1": "Applique la formule admise dans l'énoncé : repère la valeur de $q$ et celle du dernier exposant $n$.",
      "hint2": "Ici $q = 2$ et le dernier exposant est $9$ ; calcule $2^{10}$.",
      "solution": "$S = \\frac{2^{10} - 1}{2 - 1} = 2^{10} - 1$. Comme $2^{10} = 1024$, on obtient $S = 1023$. ($511 = 2^9 - 1$ oublie le dernier terme.)"
    }
  ],
  "1T4": [
    {
      "id": "1T4-1",
      "tier": 1,
      "type": "mcq",
      "title": "Taux de variation",
      "skill": "Calculer un taux de variation",
      "statement": "Soit $f$ la fonction carré : $f(x) = x^2$. Calculer le taux de variation de $f$ entre $1$ et $4$.",
      "options": [
        "$5$",
        "$15$",
        "$3$",
        "$6$"
      ],
      "correctIndex": 0,
      "answer": "$5$",
      "hint1": "Le taux de variation entre $a$ et $b$ est $\\frac{f(b) - f(a)}{b - a}$ : la variation des images divisée par la variation des abscisses.",
      "hint2": "$f(4) = 16$ et $f(1)$ se calcule de même ; le dénominateur vaut $4 - 1$.",
      "solution": "$\\frac{f(4) - f(1)}{4 - 1} = \\frac{16 - 1}{3} = \\frac{15}{3} = 5$. La sécante passant par les points $(1 ; 1)$ et $(4 ; 16)$ a pour pente $5$. ($15$ est la variation des images, sans division.)"
    },
    {
      "id": "1T4-2",
      "tier": 1,
      "type": "mcq",
      "title": "Allure d'une parabole",
      "skill": "Déterminer l'allure et le sommet d'une parabole",
      "statement": "Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = -2x^2 + 8$. Quelle affirmation est exacte ?",
      "options": [
        "La parabole est tournée vers le bas et son sommet est $(0 ; 8)$.",
        "La parabole est tournée vers le haut et son sommet est $(0 ; 8)$.",
        "La parabole est tournée vers le bas et son sommet est $(8 ; 0)$.",
        "La parabole est tournée vers le haut et son sommet est $(0 ; -2)$."
      ],
      "correctIndex": 0,
      "answer": "La parabole est tournée vers le bas et son sommet est $(0 ; 8)$.",
      "hint1": "Pour $f(x) = ax^2 + c$, l'allure dépend du signe de $a$ et le sommet est le point d'abscisse $0$ et d'ordonnée $c$.",
      "hint2": "Ici le coefficient de $x^2$ est $-2$ et le terme constant est $8$.",
      "solution": "$a = -2 < 0$ : la parabole est tournée vers le bas. Le sommet a pour abscisse $0$ et pour ordonnée $f(0) = 8$ : c'est le point $(0 ; 8)$, et $8$ est le maximum de $f$."
    },
    {
      "id": "1T4-3",
      "tier": 2,
      "type": "mcq",
      "title": "Racines d'une forme factorisée",
      "skill": "Lire les racines d'une forme factorisée",
      "statement": "Soit $f(x) = 3(x - 2)(x + 5)$. Quel est l'ensemble des solutions de l'équation $f(x) = 0$ ?",
      "options": [
        "$\\{-5 ; 2\\}$",
        "$\\{-2 ; 5\\}$",
        "$\\{2 ; 5\\}$",
        "$\\{-5 ; 2 ; 3\\}$"
      ],
      "correctIndex": 0,
      "answer": "$\\{-5 ; 2\\}$",
      "hint1": "Un produit est nul si et seulement si l'un au moins de ses facteurs est nul ; un coefficient non nul ne s'annule jamais.",
      "hint2": "On résout $x - 2 = 0$ d'une part, puis l'équation donnée par le second facteur.",
      "solution": "$f(x) = 0 \\iff x - 2 = 0$ ou $x + 5 = 0 \\iff x = 2$ ou $x = -5$. L'ensemble des solutions est $\\{-5 ; 2\\}$ ; le coefficient $3$ n'est pas une solution."
    },
    {
      "id": "1T4-4",
      "tier": 2,
      "type": "mcq",
      "title": "Sommet d'une parabole",
      "skill": "Déterminer le sommet à partir des racines",
      "statement": "Soit $f(x) = (x - 1)(x - 7)$. Quelles sont les coordonnées du sommet de la parabole ?",
      "options": [
        "$(4 ; -9)$",
        "$(4 ; 9)$",
        "$(-4 ; -9)$",
        "$(3 ; -9)$"
      ],
      "correctIndex": 0,
      "answer": "$(4 ; -9)$",
      "hint1": "L'axe de symétrie passe par le milieu des racines ; l'ordonnée du sommet est l'image de cette abscisse.",
      "hint2": "Les racines sont $1$ et $7$ : calcule leur moyenne, puis son image.",
      "solution": "$\\alpha = \\frac{1 + 7}{2} = 4$ et $f(4) = (4 - 1)(4 - 7) = 3 \\times (-3) = -9$. Le sommet est $(4 ; -9)$ ; comme $a = 1 > 0$, c'est le minimum de $f$."
    },
    {
      "id": "1T4-5",
      "tier": 3,
      "type": "mcq",
      "title": "Factoriser connaissant une racine",
      "skill": "Factoriser complètement un polynôme du second degré",
      "statement": "Soit $f(x) = 2x^2 - 2x - 12$. On admet que $3$ est une racine de $f$. Quelle est la forme complètement factorisée de $f(x)$ ?",
      "options": [
        "$2(x - 3)(x + 2)$",
        "$(x - 3)(x + 2)$",
        "$2(x + 3)(x - 2)$",
        "$2(x - 3)(x - 2)$"
      ],
      "correctIndex": 0,
      "answer": "$2(x - 3)(x + 2)$",
      "hint1": "Si $x_1$ est une racine, $f(x) = a(x - x_1)(x - x_2)$ et le terme constant vaut $a \\times x_1 \\times x_2$.",
      "hint2": "Ici $a = 2$ et $x_1 = 3$ : résous $2 \\times 3 \\times x_2 = -12$.",
      "solution": "$f(3) = 18 - 6 - 12 = 0$. Puis $6x_2 = -12$ donne $x_2 = -2$, donc $f(x) = 2(x - 3)(x + 2)$. Vérification : $2(x^2 - x - 6) = 2x^2 - 2x - 12$. Oublier le coefficient $2$ donne une expression qui n'est pas égale à $f(x)$."
    },
    {
      "id": "1T4-6",
      "tier": 3,
      "type": "mcq",
      "title": "Tableau de variations",
      "skill": "Dresser le tableau de variations d'une fonction du second degré",
      "statement": "Soit $f(x) = -(x - 1)(x - 5)$. Quelle affirmation est exacte ?",
      "options": [
        "$f$ est croissante sur $]-\\infty ; 3]$, décroissante sur $[3 ; +\\infty[$, et son maximum vaut $4$.",
        "$f$ est décroissante sur $]-\\infty ; 3]$, croissante sur $[3 ; +\\infty[$, et son minimum vaut $4$.",
        "$f$ est croissante sur $]-\\infty ; 3]$, décroissante sur $[3 ; +\\infty[$, et son maximum vaut $3$.",
        "$f$ est croissante sur $[1 ; 5]$ et décroissante ailleurs."
      ],
      "correctIndex": 0,
      "answer": "$f$ est croissante sur $]-\\infty ; 3]$, décroissante sur $[3 ; +\\infty[$, et son maximum vaut $4$.",
      "hint1": "Le sommet est sur l'axe de symétrie, au milieu des racines ; si $a < 0$, la fonction croît puis décroît.",
      "hint2": "L'abscisse du sommet est $\\frac{1 + 5}{2}$ et le coefficient $a$ vaut $-1$.",
      "solution": "$\\alpha = 3$ et $f(3) = -(3 - 1)(3 - 5) = -2 \\times (-2) = 4$. Comme $a = -1 < 0$, $f$ est croissante sur $]-\\infty ; 3]$ puis décroissante sur $[3 ; +\\infty[$ : son maximum vaut $4$, atteint en $x = 3$."
    },
    {
      "id": "1T4-7",
      "tier": 4,
      "type": "mcq",
      "title": "Inéquation du second degré",
      "skill": "Résoudre une inéquation à l'aide d'une forme factorisée",
      "statement": "Résoudre dans $\\mathbb{R}$ l'inéquation $-2(x + 1)(x - 4) \\geqslant 0$.",
      "options": [
        "$S = [-1 ; 4]$",
        "$S = ]-\\infty ; -1] \\cup [4 ; +\\infty[$",
        "$S = ]-1 ; 4[$",
        "$S = [-4 ; 1]$"
      ],
      "correctIndex": 0,
      "answer": "$S = [-1 ; 4]$",
      "hint1": "Une expression $a(x - x_1)(x - x_2)$ a le signe de $a$ à l'extérieur des racines et le signe contraire entre elles.",
      "hint2": "Les racines sont $-1$ et $4$, et $a = -2$ est négatif.",
      "solution": "Comme $a = -2 < 0$, l'expression est négative à l'extérieur des racines $-1$ et $4$, et positive entre elles. L'inégalité est large : les racines sont incluses. Donc $S = [-1 ; 4]$."
    },
    {
      "id": "1T4-8",
      "tier": 4,
      "type": "mcq",
      "title": "Optimisation d'une aire",
      "skill": "Résoudre un problème d'optimisation",
      "statement": "Un éleveur dispose de $40$ m de grillage pour fermer un enclos rectangulaire adossé à un mur : le grillage forme deux côtés de largeur $x$ et un côté de longueur $40 - 2x$. L'aire est $A(x) = x(40 - 2x) = -2x(x - 20)$ pour $0 < x < 20$. Quelle est l'aire maximale de l'enclos ?",
      "options": [
        "$200$ m²",
        "$400$ m²",
        "$100$ m²",
        "$10$ m²"
      ],
      "correctIndex": 0,
      "answer": "$200$ m²",
      "hint1": "Pour $a < 0$, le maximum d'une fonction $a(x - x_1)(x - x_2)$ est atteint au milieu des racines.",
      "hint2": "Les racines de $A$ sont $0$ et $20$ : calcule l'abscisse du milieu puis son image par $A$.",
      "solution": "$\\alpha = \\frac{0 + 20}{2} = 10$ et $A(10) = 10 \\times (40 - 20) = 200$. Comme $a = -2 < 0$, c'est un maximum : l'aire maximale est $200$ m², pour un enclos de $10$ m sur $20$ m."
    }
  ],
  "1T5": [
    {
      "id": "1T5-1",
      "tier": 1,
      "type": "mcq",
      "title": "Dérivée d'un polynôme",
      "skill": "Calculer la dérivée d'un polynôme",
      "statement": "Quelle est la dérivée de $f(x) = x^3 - 4x^2 + 5$ ?",
      "options": [
        "$f'(x) = 3x^2 - 8x$",
        "$f'(x) = 3x^2 - 8x + 5$",
        "$f'(x) = 3x^2 - 4x$",
        "$f'(x) = x^2 - 8x$"
      ],
      "correctIndex": 0,
      "answer": "$f'(x) = 3x^2 - 8x$",
      "hint1": "On dérive terme à terme : $(x^3)' = 3x^2$, $(x^2)' = 2x$, on garde le coefficient multiplicatif devant chaque terme et un terme constant disparaît.",
      "hint2": "Le premier terme donne $3x^2$ et le deuxième donne $-4 \\times 2x$ ; il reste à traiter la constante $5$.",
      "solution": "$(x^3)' = 3x^2$, $(-4x^2)' = -4 \\times 2x = -8x$ et la dérivée de la constante $5$ est nulle. Donc $f'(x) = 3x^2 - 8x$."
    },
    {
      "id": "1T5-3",
      "tier": 1,
      "type": "mcq",
      "title": "Nombre dérivé lu sur une tangente",
      "skill": "Lire graphiquement un nombre dérivé",
      "statement": "La tangente à la courbe d'une fonction $f$ au point $A(2 ; 1)$ passe aussi par le point $B(4 ; 7)$. Que vaut $f'(2)$ ?",
      "options": [
        "$3$",
        "$\\frac{1}{3}$",
        "$1$",
        "$6$"
      ],
      "correctIndex": 0,
      "answer": "$3$",
      "hint1": "Le nombre dérivé en un point est le coefficient directeur de la tangente en ce point : différence des ordonnées divisée par la différence des abscisses de deux points de cette droite.",
      "hint2": "Entre $A$ et $B$ : $\\Delta y = 7 - 1$ et $\\Delta x = 4 - 2$.",
      "solution": "$f'(2)$ est le coefficient directeur de la tangente $(AB)$ : $f'(2) = \\frac{7 - 1}{4 - 2} = \\frac{6}{2} = 3$."
    },
    {
      "id": "1T5-2",
      "tier": 2,
      "type": "mcq",
      "title": "Équation de tangente",
      "skill": "Déterminer l'équation d'une tangente",
      "statement": "Soit $f(x) = x^2 + 1$. Quelle est l'équation de la tangente à sa courbe au point d'abscisse $1$ ?",
      "options": [
        "$y = 2x$",
        "$y = 2x + 2$",
        "$y = x + 1$",
        "$y = 2x - 1$"
      ],
      "correctIndex": 0,
      "answer": "$y = 2x$",
      "hint1": "Calcule l'image $f(a)$ et le nombre dérivé $f'(a)$, puis remplace-les dans $y = f'(a)(x - a) + f(a)$ et développe.",
      "hint2": "$f(1) = 1^2 + 1$ et $f'(x) = 2x$, donc $f'(1) = 2 \\times 1$ ; il reste à développer $f'(1)(x - 1) + f(1)$.",
      "solution": "$f(1) = 2$ et $f'(x) = 2x$, donc $f'(1) = 2$. La tangente a pour équation $y = 2(x - 1) + 2$, soit $y = 2x - 2 + 2 = 2x$."
    },
    {
      "id": "1T5-4",
      "tier": 2,
      "type": "mcq",
      "title": "Vitesse instantanée",
      "skill": "Interpréter un nombre dérivé comme une vitesse",
      "statement": "Un mobile a parcouru $d(t) = 2t^2 + 3t$ mètres au bout de $t$ secondes. Quelle est sa vitesse instantanée à l'instant $t = 4$ ?",
      "options": [
        "$19$ m/s",
        "$44$ m/s",
        "$11$ m/s",
        "$16$ m/s"
      ],
      "correctIndex": 0,
      "answer": "$19$ m/s",
      "hint1": "La vitesse instantanée à un instant donné est le nombre dérivé de la fonction distance à cet instant : on dérive $d$, puis on remplace $t$.",
      "hint2": "$d'(t) = 2 \\times 2t + 3 = 4t + 3$ ; remplace $t$ par $4$.",
      "solution": "$d'(t) = 4t + 3$, donc $d'(4) = 16 + 3 = 19$. La vitesse instantanée est $19$ m/s. (La valeur $44$ est la distance $d(4)$, et $11$ m/s est la vitesse moyenne $\\frac{44}{4}$ sur les $4$ premières secondes.)"
    },
    {
      "id": "1T5-5",
      "tier": 3,
      "type": "mcq",
      "title": "Intervalle de décroissance",
      "skill": "Déduire les variations du signe de la dérivée",
      "statement": "Soit $f(x) = x^2 - 6x + 2$ définie sur $\\mathbb{R}$. Quel est le plus grand intervalle sur lequel $f$ est décroissante ?",
      "options": [
        "$]-\\infty ; 3]$",
        "$[3 ; +\\infty[$",
        "$]-\\infty ; -3]$",
        "$]-\\infty ; 2]$"
      ],
      "correctIndex": 0,
      "answer": "$]-\\infty ; 3]$",
      "hint1": "Calcule la dérivée, puis cherche où elle est négative : une fonction est décroissante là où sa dérivée est négative.",
      "hint2": "$f'(x) = 2x - 6$ ; résous l'inéquation $2x - 6 \\le 0$.",
      "solution": "$f'(x) = 2x - 6$. On a $2x - 6 \\le 0 \\iff x \\le 3$. La dérivée est négative sur $]-\\infty ; 3]$ (nulle seulement en $3$), donc $f$ est décroissante sur $]-\\infty ; 3]$, puis croissante sur $[3 ; +\\infty[$."
    },
    {
      "id": "1T5-6",
      "tier": 3,
      "type": "mcq",
      "title": "Maximum local d'une fonction de degré 3",
      "skill": "Déterminer un extremum à l'aide du signe de la dérivée",
      "statement": "Soit $f(x) = x^3 - 12x + 5$ définie sur $\\mathbb{R}$. On admet que $f'(x) = 3(x - 2)(x + 2)$. Quelle est la valeur du maximum local de $f$ ?",
      "options": [
        "$21$",
        "$-11$",
        "$-2$",
        "$5$"
      ],
      "correctIndex": 0,
      "answer": "$21$",
      "hint1": "Dresse le tableau de signes de la dérivée factorisée : le maximum local est atteint là où $f'$ passe du signe $+$ au signe $-$ ; sa valeur est l'image de ce point.",
      "hint2": "Le produit $3(x - 2)(x + 2)$ est positif avant $-2$, négatif entre $-2$ et $2$, positif après $2$ ; calcule donc $f(-2) = (-2)^3 - 12 \\times (-2) + 5$.",
      "solution": "$f'$ est positive sur $]-\\infty ; -2[$, négative sur $]-2 ; 2[$, positive sur $]2 ; +\\infty[$. Le maximum local est atteint en $-2$ : $f(-2) = -8 + 24 + 5 = 21$. (En $2$, on a un minimum local $f(2) = 8 - 24 + 5 = -11$.)"
    },
    {
      "id": "1T5-7",
      "tier": 4,
      "type": "mcq",
      "title": "Bénéfice maximal",
      "skill": "Résoudre un problème d'optimisation",
      "statement": "Une entreprise fabrique $x$ centaines de pièces par jour, avec $x \\in [0 ; 15]$. Son bénéfice, en milliers d'euros, est $B(x) = -5x^2 + 80x - 120$. Quel est le bénéfice maximal ?",
      "options": [
        "$200$ milliers d'euros",
        "$8$ milliers d'euros",
        "$520$ milliers d'euros",
        "$-120$ milliers d'euros"
      ],
      "correctIndex": 0,
      "answer": "$200$ milliers d'euros",
      "hint1": "Dérive $B$, étudie le signe de $B'$ sur l'intervalle d'étude pour repérer où $B$ passe de croissante à décroissante, puis calcule l'image de ce point.",
      "hint2": "$B'(x) = -10x + 80$ s'annule pour $x = 8$ ; calcule $B(8) = -5 \\times 8^2 + 80 \\times 8 - 120$.",
      "solution": "$B'(x) = -10x + 80$, positive sur $[0 ; 8[$ et négative sur $]8 ; 15]$ : $B$ est croissante puis décroissante, donc maximale en $x = 8$. $B(8) = -320 + 640 - 120 = 200$. Le bénéfice maximal est de $200$ milliers d'euros, pour $800$ pièces par jour."
    },
    {
      "id": "1T5-8",
      "tier": 4,
      "type": "mcq",
      "title": "Boîte de volume maximal",
      "skill": "Optimiser un volume à l'aide de la dérivée",
      "statement": "Dans un carré de carton de $12$ cm de côté, on découpe aux quatre coins un carré de côté $x$ cm ($0 < x < 6$), puis on replie pour former une boîte sans couvercle de volume $V(x) = 4x^3 - 48x^2 + 144x$ (en cm³). On admet que $V'(x) = 12(x - 2)(x - 6)$. Pour quelle valeur de $x$ le volume est-il maximal, et que vaut-il ?",
      "options": [
        "$x = 2$ et $V = 128$ cm³",
        "$x = 6$ et $V = 0$ cm³",
        "$x = 2$ et $V = 64$ cm³",
        "$x = 3$ et $V = 108$ cm³"
      ],
      "correctIndex": 0,
      "answer": "$x = 2$ et $V = 128$ cm³",
      "hint1": "Étudie le signe de la dérivée factorisée sur l'intervalle imposé par la situation : le volume est maximal là où la dérivée passe du positif au négatif.",
      "hint2": "Sur $]0 ; 6[$, le facteur $x - 6$ est négatif ; le signe de $V'(x)$ dépend donc de $x - 2$. Calcule ensuite $V(2) = 4 \\times 2^3 - 48 \\times 2^2 + 144 \\times 2$.",
      "solution": "Sur $]0 ; 6[$, $x - 6 < 0$ : $V'(x) > 0$ pour $x < 2$ et $V'(x) < 0$ pour $2 < x < 6$. Le volume est maximal pour $x = 2$ : $V(2) = 32 - 192 + 288 = 128$ cm³ (boîte de base $8 \\times 8$ et de hauteur $2$)."
    }
  ],
  "1T6": [
    {
      "id": "1T6-1",
      "tier": 1,
      "type": "mcq",
      "title": "Fréquence marginale",
      "skill": "Calculer une fréquence marginale",
      "statement": "Sur $400$ personnes interrogées, $140$ préfèrent le train. Quelle est la fréquence de ce choix ?",
      "options": [
        "$0{,}35$",
        "$0{,}14$",
        "$0{,}4$",
        "$0{,}26$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}35$",
      "hint1": "Une fréquence marginale se calcule en divisant l'effectif concerné par l'effectif total de la population interrogée.",
      "hint2": "Calcule $\\frac{140}{400}$ en simplifiant d'abord par $20$.",
      "solution": "$\\frac{140}{400} = \\frac{7}{20} = 0{,}35$ : $35\\,\\%$ des personnes interrogées préfèrent le train."
    },
    {
      "id": "1T6-3",
      "tier": 1,
      "type": "mcq",
      "title": "Point moyen d'un nuage",
      "skill": "Calculer les coordonnées du point moyen",
      "statement": "On donne la série à deux variables : $x$ : $2$, $4$, $6$, $8$ et $y$ : $10$, $13$, $15$, $22$. Quel est le point moyen $G$ du nuage ?",
      "options": [
        "$G(5 ; 15)$",
        "$G(20 ; 60)$",
        "$G(15 ; 5)$",
        "$G(5 ; 13)$"
      ],
      "correctIndex": 0,
      "answer": "$G(5 ; 15)$",
      "hint1": "L'abscisse du point moyen est la moyenne des valeurs de $x$, son ordonnée la moyenne des valeurs de $y$.",
      "hint2": "Somme des $x_i$ : $2 + 4 + 6 + 8 = 20$ ; somme des $y_i$ : $10 + 13 + 15 + 22$. Divise chaque somme par le nombre de points.",
      "solution": "$\\bar{x} = \\frac{20}{4} = 5$ et $\\bar{y} = \\frac{60}{4} = 15$, donc $G(5 ; 15)$. (Attention : $20$ et $60$ sont les sommes, qu'il faut encore diviser par le nombre de points.)"
    },
    {
      "id": "1T6-2",
      "tier": 2,
      "type": "mcq",
      "title": "Prévision par ajustement",
      "skill": "Utiliser un ajustement affine",
      "statement": "Une droite d'ajustement d'une série est $y = 1{,}5x + 12$. Quelle valeur de $y$ prévoit-elle pour $x = 10$ ?",
      "options": [
        "$27$",
        "$22$",
        "$13{,}5$",
        "$150$"
      ],
      "correctIndex": 0,
      "answer": "$27$",
      "hint1": "Pour faire une prévision avec une droite d'ajustement, on remplace $x$ par la valeur donnée dans son équation.",
      "hint2": "$1{,}5 \\times 10 = 15$ ; il reste à ajouter l'ordonnée à l'origine.",
      "solution": "$y = 1{,}5 \\times 10 + 12 = 15 + 12 = 27$."
    },
    {
      "id": "1T6-4",
      "tier": 2,
      "type": "mcq",
      "title": "Droite d'ajustement passant par G",
      "skill": "Déterminer une droite d'ajustement passant par le point moyen",
      "statement": "Une droite d'ajustement de coefficient directeur $2$ passe par le point moyen $G(4 ; 15)$ du nuage. Quelle est son équation ?",
      "options": [
        "$y = 2x + 7$",
        "$y = 2x + 15$",
        "$y = 2x - 7$",
        "$y = 2x + 11$"
      ],
      "correctIndex": 0,
      "answer": "$y = 2x + 7$",
      "hint1": "La droite $y = ax + b$ passe par $G$ : les coordonnées de $G$ vérifient l'équation, ce qui donne $b = \\bar{y} - a\\bar{x}$.",
      "hint2": "Remplace dans $15 = 2 \\times 4 + b$ et isole $b$.",
      "solution": "$15 = 2 \\times 4 + b$, soit $15 = 8 + b$, donc $b = 7$. La droite d'ajustement a pour équation $y = 2x + 7$."
    },
    {
      "id": "1T6-5",
      "tier": 3,
      "type": "mcq",
      "title": "Année de dépassement d'un seuil",
      "skill": "Résoudre une inéquation à l'aide d'un ajustement",
      "statement": "Un ajustement du nombre d'abonnés $y$ (en milliers) d'un service en fonction du rang $x$ de l'année ($x = 0$ en 2020) est $y = 3{,}2x + 18$. En quelle année le nombre d'abonnés dépassera-t-il $60$ milliers pour la première fois, si la tendance se maintient ?",
      "options": [
        "2034",
        "2033",
        "2014",
        "2039"
      ],
      "correctIndex": 0,
      "answer": "2034",
      "hint1": "Écris l'inéquation « valeur de l'ajustement > seuil », résous-la, prends le premier rang entier qui convient puis convertis ce rang en année.",
      "hint2": "$3{,}2x + 18 > 60 \\iff 3{,}2x > 42$ ; divise par $3{,}2$.",
      "solution": "$3{,}2x > 42 \\iff x > \\frac{42}{3{,}2} = 13{,}125$. Le premier rang entier est $x = 14$, soit l'année $2020 + 14 = 2034$. (Au rang $13$ : $3{,}2 \\times 13 + 18 = 59{,}6 < 60$.)"
    },
    {
      "id": "1T6-6",
      "tier": 3,
      "type": "mcq",
      "title": "Donnée manquante",
      "skill": "Utiliser le point moyen pour retrouver une donnée",
      "statement": "On donne $x$ : $1$, $2$, $3$, $4$, $5$ et $y$ : $12$, $15$, $y_3$, $21$, $25$. Le point moyen du nuage est $G(3 ; 18)$. Que vaut $y_3$ ?",
      "options": [
        "$17$",
        "$18$",
        "$19$",
        "$90$"
      ],
      "correctIndex": 0,
      "answer": "$17$",
      "hint1": "Si la moyenne de $n$ valeurs est connue, leur somme vaut $n$ fois cette moyenne ; on retire ensuite la somme des valeurs connues.",
      "hint2": "La somme des cinq $y_i$ vaut $5 \\times 18 = 90$ ; calcule $12 + 15 + 21 + 25$.",
      "solution": "La somme des $y_i$ vaut $5 \\times 18 = 90$ et $12 + 15 + 21 + 25 = 73$, donc $y_3 = 90 - 73 = 17$."
    },
    {
      "id": "1T6-7",
      "tier": 4,
      "type": "mcq",
      "title": "Ajustement au jugé et prévision",
      "skill": "Construire un ajustement par deux points et extrapoler",
      "statement": "Le stock $y$ (en tonnes) d'un entrepôt au mois de rang $x$ est ajusté par la droite passant par $A(1 ; 40)$ et $B(5 ; 28)$. Quel stock cet ajustement prévoit-il au mois de rang $9$ ?",
      "options": [
        "$16$ tonnes",
        "$64$ tonnes",
        "$19$ tonnes",
        "$4$ tonnes"
      ],
      "correctIndex": 0,
      "answer": "$16$ tonnes",
      "hint1": "Calcule le coefficient directeur à partir des deux points, déduis l'ordonnée à l'origine avec l'un d'eux, puis remplace $x$ par le rang voulu.",
      "hint2": "$a = \\frac{28 - 40}{5 - 1}$ ; ensuite $b = 40 - a \\times 1$.",
      "solution": "$a = \\frac{-12}{4} = -3$ et $b = 40 - (-3) \\times 1 = 43$ : $y = -3x + 43$. Au rang $9$ : $y = -27 + 43 = 16$ tonnes. C'est une extrapolation (rang $9$ hors de la plage $1$ à $5$) : on suppose que la baisse reste régulière."
    },
    {
      "id": "1T6-8",
      "tier": 4,
      "type": "mcq",
      "title": "Croisement de deux ajustements",
      "skill": "Comparer deux ajustements affines",
      "statement": "Les ventes mensuelles de deux magasins sont ajustées par $y = 4x + 30$ (magasin A) et $y = 7x + 12$ (magasin B), où $x$ est le rang du mois. À partir de quel rang entier les ventes de B dépassent-elles celles de A ?",
      "options": [
        "Rang $7$",
        "Rang $6$",
        "Rang $3$",
        "Rang $14$"
      ],
      "correctIndex": 0,
      "answer": "Rang $7$",
      "hint1": "Écris l'inéquation « ajustement de B > ajustement de A », regroupe les termes en $x$ d'un côté et les constantes de l'autre, puis prends le premier entier qui convient.",
      "hint2": "$7x + 12 > 4x + 30 \\iff 7x - 4x > 30 - 12$.",
      "solution": "$7x + 12 > 4x + 30 \\iff 3x > 18 \\iff x > 6$. Au rang $6$, les deux ajustements donnent la même valeur ($54$) ; les ventes de B dépassent donc celles de A à partir du rang $7$ ($61 > 58$)."
    }
  ],
  "1T7": [
    {
      "id": "1T7-1",
      "tier": 1,
      "type": "mcq",
      "title": "Espérance",
      "skill": "Calculer une espérance",
      "statement": "Une variable aléatoire $X$ prend la valeur $4$ avec probabilité $0{,}25$ et la valeur $0$ sinon. Que vaut $E(X)$ ?",
      "options": [
        "$1$",
        "$2$",
        "$0{,}25$",
        "$4$"
      ],
      "correctIndex": 0,
      "answer": "$1$",
      "hint1": "L'espérance est la somme des produits « valeur prise × probabilité de cette valeur », sur toutes les valeurs de la loi.",
      "hint2": "La valeur $0$ a pour probabilité $1 - 0{,}25 = 0{,}75$ ; calcule $4 \\times 0{,}25 + 0 \\times 0{,}75$.",
      "solution": "$E(X) = 4 \\times 0{,}25 + 0 \\times 0{,}75 = 1 + 0 = 1$."
    },
    {
      "id": "1T7-3",
      "tier": 1,
      "type": "mcq",
      "title": "Probabilité conditionnelle dans un tableau",
      "skill": "Calculer une probabilité conditionnelle à partir d'effectifs",
      "statement": "Dans un lycée de $500$ élèves, $200$ sont internes et, parmi les internes, $50$ pratiquent un sport en club. On choisit un élève au hasard parmi les internes. Quelle est la probabilité qu'il pratique un sport en club ?",
      "options": [
        "$0{,}25$",
        "$0{,}1$",
        "$0{,}4$",
        "$0{,}5$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}25$",
      "hint1": "Sachant que l'élève appartient à un groupe, on divise l'effectif de l'intersection par l'effectif de ce groupe, et non par l'effectif total.",
      "hint2": "Ici le groupe de référence compte $200$ élèves : calcule $\\frac{50}{200}$.",
      "solution": "En notant $I$ « interne » et $S$ « sport en club », $P_I(S) = \\frac{50}{200} = \\frac{1}{4} = 0{,}25$. (La valeur $0{,}1$ correspond à $\\frac{50}{500} = P(I \\cap S)$.)"
    },
    {
      "id": "1T7-2",
      "tier": 2,
      "type": "mcq",
      "title": "Probabilité conditionnelle",
      "skill": "Calculer une probabilité conditionnelle",
      "statement": "On sait que $P(A) = 0{,}5$ et $P(A \\cap B) = 0{,}2$. Que vaut $P_A(B)$ ?",
      "options": [
        "$0{,}4$",
        "$0{,}1$",
        "$0{,}7$",
        "$2{,}5$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}4$",
      "hint1": "La probabilité de $B$ sachant $A$ est le quotient de la probabilité de l'intersection par la probabilité de l'événement de référence.",
      "hint2": "$P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0{,}2}{0{,}5}$.",
      "solution": "$P_A(B) = \\frac{0{,}2}{0{,}5} = \\frac{2}{5} = 0{,}4$."
    },
    {
      "id": "1T7-4",
      "tier": 2,
      "type": "mcq",
      "title": "Probabilités totales",
      "skill": "Utiliser la formule des probabilités totales",
      "statement": "On sait que $P(A) = 0{,}6$, $P_A(B) = 0{,}5$ et $P_{\\bar{A}}(B) = 0{,}2$. Que vaut $P(B)$ ?",
      "options": [
        "$0{,}38$",
        "$0{,}7$",
        "$0{,}3$",
        "$0{,}1$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}38$",
      "hint1": "Dessine l'arbre pondéré : $B$ est atteint par deux chemins ; on multiplie les probabilités le long de chaque chemin, puis on additionne.",
      "hint2": "$P(\\bar{A}) = 1 - 0{,}6 = 0{,}4$ ; les deux chemins donnent $0{,}6 \\times 0{,}5$ et $0{,}4 \\times 0{,}2$.",
      "solution": "$P(B) = P(A) P_A(B) + P(\\bar{A}) P_{\\bar{A}}(B) = 0{,}6 \\times 0{,}5 + 0{,}4 \\times 0{,}2 = 0{,}3 + 0{,}08 = 0{,}38$."
    },
    {
      "id": "1T7-5",
      "tier": 3,
      "type": "mcq",
      "title": "Exactement deux succès sur trois",
      "skill": "Calculer une probabilité dans une répétition d'épreuves de Bernoulli",
      "statement": "Un joueur réussit un tir avec probabilité $0{,}7$. Il effectue $3$ tirs, de façon indépendante. Quelle est la probabilité qu'il en réussisse exactement $2$ ?",
      "options": [
        "$0{,}441$",
        "$0{,}147$",
        "$0{,}343$",
        "$0{,}49$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}441$",
      "hint1": "Dans l'arbre des trois épreuves, repère tous les chemins comportant le nombre de succès voulu : ils ont tous la même probabilité, produit des probabilités des branches.",
      "hint2": "Trois chemins conviennent (RRÉ, RÉR, ÉRR), chacun de probabilité $0{,}7^2 \\times 0{,}3$.",
      "solution": "Chaque chemin à deux réussites a pour probabilité $0{,}7 \\times 0{,}7 \\times 0{,}3 = 0{,}147$. Il y en a $3$, donc la probabilité cherchée vaut $3 \\times 0{,}147 = 0{,}441$."
    },
    {
      "id": "1T7-6",
      "tier": 3,
      "type": "mcq",
      "title": "Mise équitable",
      "skill": "Utiliser l'espérance pour rendre un jeu équitable",
      "statement": "Pour jouer, on paie une mise de $m$ euros. On gagne alors $20$ € avec probabilité $0{,}1$, $5$ € avec probabilité $0{,}3$, et rien sinon. Pour quelle mise $m$ le jeu est-il équitable ?",
      "options": [
        "$3{,}5$ €",
        "$25$ €",
        "$12{,}5$ €",
        "$0$ €"
      ],
      "correctIndex": 0,
      "answer": "$3{,}5$ €",
      "hint1": "Le jeu est équitable lorsque l'espérance du gain algébrique (somme gagnée moins mise) est nulle, c'est-à-dire lorsque la mise est égale à l'espérance de la somme gagnée.",
      "hint2": "Espérance de la somme gagnée : $20 \\times 0{,}1 + 5 \\times 0{,}3 + 0 \\times 0{,}6$.",
      "solution": "La somme gagnée a pour espérance $20 \\times 0{,}1 + 5 \\times 0{,}3 + 0 = 2 + 1{,}5 = 3{,}5$ €. Le gain algébrique a pour espérance $3{,}5 - m$, nulle pour $m = 3{,}5$ €."
    },
    {
      "id": "1T7-7",
      "tier": 4,
      "type": "mcq",
      "title": "Origine d'une pièce défectueuse",
      "skill": "Inverser un conditionnement à l'aide des probabilités totales",
      "statement": "Une usine produit $30\\,\\%$ de ses pièces sur la machine $A$ et le reste sur la machine $B$. Une pièce de $A$ est défectueuse avec probabilité $0{,}05$, une pièce de $B$ avec probabilité $0{,}02$. On prélève une pièce au hasard : elle est défectueuse. Quelle est la probabilité qu'elle provienne de $A$ ?",
      "options": [
        "$\\frac{15}{29}$",
        "$\\frac{14}{29}$",
        "$0{,}05$",
        "$0{,}015$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{15}{29}$",
      "hint1": "Construis l'arbre (machine, puis état de la pièce), calcule la probabilité qu'une pièce soit défectueuse par les probabilités totales, puis divise la probabilité du chemin passant par $A$ par ce total.",
      "hint2": "$P(A \\cap D) = 0{,}3 \\times 0{,}05 = 0{,}015$ et $P(\\bar{A} \\cap D) = 0{,}7 \\times 0{,}02 = 0{,}014$.",
      "solution": "$P(D) = 0{,}015 + 0{,}014 = 0{,}029$, donc $P_D(A) = \\frac{P(A \\cap D)}{P(D)} = \\frac{0{,}015}{0{,}029} = \\frac{15}{29} \\approx 0{,}52$. Une pièce défectueuse provient un peu plus souvent de $A$, alors que $A$ ne produit que $30\\,\\%$ des pièces."
    },
    {
      "id": "1T7-8",
      "tier": 4,
      "type": "mcq",
      "title": "Taille d'échantillon et dispersion",
      "skill": "Relier la taille d'un échantillon à la fluctuation",
      "statement": "On simule $1\\,000$ échantillons de taille $n = 100$ d'une épreuve de Bernoulli de paramètre $p = 0{,}5$ : l'écart type des fréquences observées vaut $s \\approx 0{,}05$. On admet que $s$ est de l'ordre de $\\frac{1}{\\sqrt{n}}$. Quelle taille d'échantillon faut-il choisir pour diviser cette dispersion par $2$ ?",
      "options": [
        "$400$",
        "$200$",
        "$50$",
        "$10\\,000$"
      ],
      "correctIndex": 0,
      "answer": "$400$",
      "hint1": "Si l'écart type est proportionnel à l'inverse de la racine carrée de la taille, diviser l'écart type par un nombre $k$ demande de multiplier la taille par $k^2$.",
      "hint2": "Ici on veut diviser par $2$ : la taille $100$ doit être multipliée par $2^2$.",
      "solution": "$\\frac{1}{\\sqrt{4n}} = \\frac{1}{2} \\times \\frac{1}{\\sqrt{n}}$ : il faut multiplier $n$ par $4$, soit $n = 400$ (on aurait alors $s \\approx 0{,}025$). Doubler la taille ($200$) ne divise l'écart type que par $\\sqrt{2} \\approx 1{,}41$."
    }
  ]
};

window.MATHS_WORKSHEETS_1TECHNO = {};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_COURSES, window.MATHS_COURSES_1TECHNO);
Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_1TECHNO);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_1TECHNO);
