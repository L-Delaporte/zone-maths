/**
 * Données pédagogiques officielles de la classe de Première Spécialité Mathématiques
 * Conforme aux programmes officiels de l'Éducation nationale
 */

window.MATHS_COURSES_1ERE = {
  "1A1": { // cours : js/data/cours/1A1.js
    "flashcards": [
      {
        "q": "Quelle est la formule du discriminant $\\Delta$ d'un trinôme $ax^2 + bx + c$ ?",
        "a": "$\\Delta = b^2 - 4ac$."
      },
      {
        "q": "Quel est le signe d'un trinôme lorsque $\\Delta < 0$ ?",
        "a": "Il est du signe de $a$ sur $\\mathbb{R}$ tout entier (il ne s'annule jamais)."
      },
      {
        "q": "Que valent la somme et le produit des racines de $ax^2 + bx + c$ (lorsque $\\Delta \\ge 0$) ?",
        "a": "$x_1 + x_2 = -\\frac{b}{a}$ et $x_1 x_2 = \\frac{c}{a}$."
      },
      {
        "q": "(Pour aller plus loin) Quelles sont les coordonnées du sommet de la parabole d'équation $y = x^2 - 4x + 1$ ?",
        "a": "$\\alpha = -\\frac{-4}{2} = 2$ et $\\beta = 4 - 8 + 1 = -3$, donc $S(2 ; -3)$."
      },
      {
        "q": "Factoriser $x^2 - x - 6$.",
        "a": "$\\Delta = 1 + 24 = 25$, racines $-2$ et $3$ : $x^2 - x - 6 = (x + 2)(x - 3)$."
      },
      {
        "q": "Comment démontre-t-on les formules des racines d'un trinôme ?",
        "a": "On écrit $ax^2 + bx + c = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2}\\right]$, puis on discute selon le signe de $\\Delta$ (si $\\Delta > 0$, on factorise une différence de deux carrés)."
      },
      {
        "q": "Donner une fonction du second degré qui s'annule en $1$ et en $5$.",
        "a": "Par exemple $f(x) = (x - 1)(x - 5)$ ; plus généralement $a(x - 1)(x - 5)$ avec $a \\neq 0$."
      }
    ]
  },

  "1A2": { // cours : js/data/cours/1A2.js
    "flashcards": [
      {
        "q": "Quelle est l'équation réduite de la tangente à $\\mathcal{C}_f$ au point d'abscisse $a$ ?",
        "a": "$y = f'(a)(x - a) + f(a)$."
      },
      {
        "q": "Que vaut le nombre dérivé $f'(a)$ si la tangente en $a$ est horizontale ?",
        "a": "$f'(a) = 0$."
      },
      {
        "q": "Pour $f(x) = x^2$, que vaut $f'(3)$ ?",
        "a": "$f'(a) = 2a$, donc $f'(3) = 6$."
      },
      {
        "q": "Pour $f(x) = \\frac{1}{x}$ et $a \\neq 0$, simplifier le taux de variation entre $a$ et $a+h$ et en déduire $f'(a)$.",
        "a": "$\\frac{\\frac{1}{a+h} - \\frac{1}{a}}{h} = \\frac{-1}{a(a+h)}$, qui tend vers $-\\frac{1}{a^2}$ : $f'(a) = -\\frac{1}{a^2}$."
      },
      {
        "q": "Pourquoi la fonction valeur absolue n'est-elle pas dérivable en $0$ ?",
        "a": "Son taux de variation en $0$ vaut $1$ pour $h > 0$ et $-1$ pour $h < 0$ : il n'a pas de limite quand $h$ tend vers $0$."
      },
      {
        "q": "Comment démontre-t-on l'équation de la tangente en $a$ ?",
        "a": "On cherche une équation $y = f'(a)\\,x + p$ ; le point $A(a ; f(a))$ donne $p = f(a) - f'(a)\\,a$, d'où $y = f'(a)(x - a) + f(a)$."
      },
      {
        "q": "On sait que $f(3) = 5$ et $f'(3) = -2$. Donner une valeur approchée de $f(3{,}1)$.",
        "a": "$f(3{,}1) \\approx f(3) + f'(3) \\times 0{,}1 = 5 - 0{,}2 = 4{,}8$."
      }
    ]
  },

  "1A3": { // cours : js/data/cours/1A3.js
    "flashcards": [
      {
        "q": "Quelle est la dérivée de $f(x) = x^4$ ?",
        "a": "$f'(x) = 4x^3$."
      },
      {
        "q": "Quelle est la formule de dérivation d'un produit $(u \\times v)'$ ?",
        "a": "$(uv)' = u'v + uv'$."
      },
      {
        "q": "Quelle est la dérivée de $\\frac{1}{v}$ ?",
        "a": "$\\left(\\frac{1}{v}\\right)' = -\\frac{v'}{v^2}$ (là où $v$ ne s'annule pas)."
      },
      {
        "q": "**Pour aller plus loin** (formule de terminale) : dériver $f(x) = (5x - 2)^3$.",
        "a": "$f'(x) = 5 \\times 3(5x - 2)^2 = 15(5x - 2)^2$."
      },
      {
        "q": "Quand $f(c)$ est-il un maximum local pour $f$ dérivable ?",
        "a": "Lorsque $f'$ s'annule en $c$ en passant du signe $+$ au signe $-$."
      },
      {
        "q": "Pourquoi la fonction racine carrée n'est-elle pas dérivable en $0$ ?",
        "a": "Pour $h > 0$, son taux de variation entre $0$ et $h$ vaut $\\frac{1}{\\sqrt{h}}$, qui devient aussi grand que l'on veut quand $h$ tend vers $0$ : il n'a pas de limite finie."
      },
      {
        "q": "Quelle relation définit la méthode de Newton pour résoudre $f(x) = 0$ ?",
        "a": "$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ (abscisse du point où la tangente en $x_n$ coupe l'axe des abscisses)."
      }
    ]
  },

  "1A4": { // cours : js/data/cours/1A4.js
    "flashcards": [
      {
        "q": "Simplifier $\\frac{e^5 \\times e^{-2}}{e^4}$.",
        "a": "$\\frac{e^{5-2}}{e^4} = \\frac{e^3}{e^4} = e^{3-4} = e^{-1} = \\frac{1}{e}$."
      },
      {
        "q": "Quelle est la dérivée de $f(x) = e^{-3x + 1}$ ?",
        "a": "$f'(x) = -3e^{-3x + 1}$ (formule $(e^{ax+b})' = a\\,e^{ax+b}$ avec $a = -3$)."
      },
      {
        "q": "Quelle est l'équation de la tangente à la courbe de $\\exp$ au point d'abscisse $0$ ?",
        "a": "$y = x + 1$."
      },
      {
        "q": "Quelle est la dérivée de $t \\mapsto e^{kt}$ ?",
        "a": "$t \\mapsto k\\,e^{kt}$."
      },
      {
        "q": "La suite $u_n = e^{-2n}$ est-elle géométrique ? Si oui, de quelle raison ?",
        "a": "Oui : $u_{n+1} = e^{-2n} \\times e^{-2}$, raison $e^{-2}$ (comprise entre $0$ et $1$, donc suite décroissante)."
      },
      {
        "q": "Pourquoi la fonction exponentielle ne s'annule-t-elle jamais ?",
        "a": "Car $\\exp(x) \\times \\exp(-x) = 1$ pour tout $x$ (la dérivée de $x \\mapsto \\exp(x)\\exp(-x)$ est nulle et cette fonction vaut $1$ en $0$) : un produit égal à $1$ n'a pas de facteur nul."
      },
      {
        "q": "Un capital est modélisé par $C(t) = 1000\\,e^{0{,}02t}$. Par quel nombre est-il multiplié chaque année ?",
        "a": "Par $e^{0{,}02}$, car $C(t + 1) = C(t) \\times e^{0{,}02}$."
      }
    ]
  },

  "1A5": { // cours : js/data/cours/1A5.js
    "flashcards": [
      {
        "q": "Comment étudie-t-on généralement le sens de variation d'une suite $(u_n)$ ?",
        "a": "On étudie le signe de la différence $u_{n+1} - u_n$ pour tout $n$."
      },
      {
        "q": "Si $u_0 = 3$ et $u_{n+1} = 2u_n - 1$, que vaut $u_1$ puis $u_2$ ?",
        "a": "$u_1 = 2(3) - 1 = 5$ et $u_2 = 2(5) - 1 = 9$."
      },
      {
        "q": "Si $u_n = 2n^2 + 1$, exprimer $u_{n+1}$ en fonction de $n$.",
        "a": "$u_{n+1} = 2(n + 1)^2 + 1 = 2n^2 + 4n + 3$."
      },
      {
        "q": "À quelle condition peut-on utiliser la comparaison de $\\frac{u_{n+1}}{u_n}$ à $1$ ?",
        "a": "Lorsque tous les termes $u_n$ sont strictement positifs."
      },
      {
        "q": "Vers quoi semble tendre la suite $u_n = \\frac{1}{n + 1}$ ?",
        "a": "Vers $0$ : ses termes deviennent aussi proches de $0$ que l'on veut."
      },
      {
        "q": "Combien d'allumettes faut-il pour une rangée de $10$ carrés accolés ($u_n = 3n + 1$) ?",
        "a": "$u_{10} = 3 \\times 10 + 1 = 31$ allumettes."
      }
    ]
  },

  "1A6": { // cours : js/data/cours/1A6.js
    "flashcards": [
      {
        "q": "Que vaut la somme $1 + 2 + 3 + \\dots + n$ ?",
        "a": "$\\frac{n(n + 1)}{2}$."
      },
      {
        "q": "Que vaut la somme $1 + q + q^2 + \\dots + q^n$ pour $q \\neq 1$ ?",
        "a": "$\\frac{1 - q^{n+1}}{1 - q}$."
      },
      {
        "q": "Une population augmente de $2\\,\\%$ par an. Quelle est la raison de la suite géométrique associée ?",
        "a": "$q = 1 + \\frac{2}{100} = 1{,}02$."
      },
      {
        "q": "$(u_n)$ est arithmétique avec $u_5 = 20$ et $r = 3$. Que vaut $u_{12}$ ?",
        "a": "$u_{12} = u_5 + (12 - 5) \\times 3 = 20 + 21 = 41$."
      },
      {
        "q": "Que vaut $1 + 2 + 3 + \\dots + 100$ ?",
        "a": "$\\frac{100 \\times 101}{2} = 5050$."
      },
      {
        "q": "Comment démontre-t-on que $1 + q + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q}$ ?",
        "a": "On calcule $S - qS$ : tous les termes se simplifient sauf $1$ et $-q^{n+1}$, donc $(1 - q)S = 1 - q^{n+1}$, puis on divise par $1 - q \\neq 0$."
      },
      {
        "q": "Un prix baisse de $20\\,\\%$ puis augmente de $20\\,\\%$. Quelle est l'évolution globale ?",
        "a": "$0{,}8 \\times 1{,}2 = 0{,}96$ : une baisse de $4\\,\\%$."
      }
    ]
  },

  "1G1": { // cours : js/data/cours/1G1.js
    "flashcards": [
      {
        "q": "Que vaut $\\sin\\left(\\frac{\\pi}{6}\\right)$ et $\\cos\\left(\\frac{\\pi}{6}\\right)$ ?",
        "a": "$\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$ et $\\cos\\left(\\frac{\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2}$."
      },
      {
        "q": "Que vaut $\\cos(-x)$ ?",
        "a": "$\\cos(-x) = \\cos(x)$ : les points du cercle associés à $x$ et à $-x$ sont symétriques par rapport à l'axe des abscisses, ils ont donc la même abscisse."
      },
      {
        "q": "Que vaut $\\cos\\left(\\frac{5\\pi}{6}\\right)$ ?",
        "a": "$\\cos\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\cos\\left(\\frac{\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2}$."
      },
      {
        "q": "(Pour aller plus loin) Quelle est la mesure principale de $\\frac{25\\pi}{4}$ ?",
        "a": "$\\frac{25\\pi}{4} = 6\\pi + \\frac{\\pi}{4}$, donc la mesure principale est $\\frac{\\pi}{4}$."
      },
      {
        "q": "Convertir $\\frac{2\\pi}{5}$ rad en degrés.",
        "a": "$\\frac{2\\pi}{5} \\times \\frac{180}{\\pi} = 72^\\circ$."
      },
      {
        "q": "Pourquoi $\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$ ?",
        "a": "Le triangle $OIM$ ($M$ image de $\\frac{\\pi}{3}$) est équilatéral ; le projeté de $M$ sur $(OI)$ est donc le milieu de $[OI]$, d'abscisse $\\frac{1}{2}$."
      }
    ]
  },

  "1G2": { // cours : js/data/cours/1G2.js
    "flashcards": [
      {
        "q": "À quelle condition deux vecteurs non nuls $\\vec{u}$ et $\\vec{v}$ sont-ils orthogonaux ?",
        "a": "$\\vec{u} \\cdot \\vec{v} = 0$ (produit scalaire nul)."
      },
      {
        "q": "Calculer le produit scalaire de $\\vec{u}(2 ; -5)$ et $\\vec{v}(3 ; 1)$ dans un repère orthonormé.",
        "a": "$2 \\times 3 + (-5) \\times 1 = 6 - 5 = 1$."
      },
      {
        "q": "On sait que $\\|\\vec{u}\\| = 3$, $\\|\\vec{v}\\| = 2$ et $\\vec{u} \\cdot \\vec{v} = -1$. Calculer $\\|\\vec{u} + 2\\vec{v}\\|^2$.",
        "a": "$\\|\\vec{u}\\|^2 + 4\\,\\vec{u} \\cdot \\vec{v} + 4\\|\\vec{v}\\|^2 = 9 - 4 + 16 = 21$."
      },
      {
        "q": "Exprimer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ à l'aide des seules longueurs du triangle $ABC$.",
        "a": "$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{1}{2}\\left(AB^2 + AC^2 - BC^2\\right)$."
      },
      {
        "q": "Quel est le signe de $\\vec{u} \\cdot \\vec{v}$ si l'angle entre $\\vec{u}$ et $\\vec{v}$ est obtus ?",
        "a": "Négatif (car le cosinus d'un angle obtus est négatif)."
      },
      {
        "q": "Dans une base orthonormée $(\\vec{\\imath}, \\vec{\\jmath})$, que vaut $\\vec{u} \\cdot \\vec{\\imath}$ ?",
        "a": "L'abscisse $x$ de $\\vec{u}$ (et $\\vec{u} \\cdot \\vec{\\jmath}$ est son ordonnée $y$)."
      }
    ]
  },

  "1G3": { // cours : js/data/cours/1G3.js
    "flashcards": [
      {
        "q": "Énoncer la formule d'Al-Kashi pour le côté $a = BC$ dans un triangle $ABC$.",
        "a": "$BC^2 = AB^2 + AC^2 - 2 AB \\times AC \\cos(\\widehat{A})$."
      },
      {
        "q": "Quel est un vecteur normal à la droite d'équation $5x - 3y + 4 = 0$ ?",
        "a": "$\\vec{n}\\begin{pmatrix} 5 \\\\ -3 \\end{pmatrix}$."
      },
      {
        "q": "Donner le centre et le rayon du cercle d'équation $(x + 1)^2 + (y - 2)^2 = 5$.",
        "a": "Centre $\\Omega(-1 ; 2)$, rayon $\\sqrt{5}$."
      },
      {
        "q": "Quel est l'ensemble des points $M$ tels que $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ ?",
        "a": "Le cercle de diamètre $[AB]$."
      },
      {
        "q": "Comment calculer $\\cos(\\widehat{A})$ connaissant les trois côtés $a$, $b$, $c$ ?",
        "a": "$\\cos(\\widehat{A}) = \\frac{b^2 + c^2 - a^2}{2bc}$."
      },
      {
        "q": "Comment démontre-t-on la formule d'Al-Kashi ?",
        "a": "On écrit $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$, d'où $BC^2 = AC^2 - 2\\,\\overrightarrow{AB} \\cdot \\overrightarrow{AC} + AB^2$, puis $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\times \\cos\\left(\\widehat{A}\\right)$."
      }
    ]
  },

  "1S1": { // cours : js/data/cours/1S1.js
    "flashcards": [
      {
        "q": "Quelle est la définition de $P_A(B)$ ?",
        "a": "$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$."
      },
      {
        "q": "À quelle condition deux événements $A$ et $B$ sont-ils indépendants ?",
        "a": "$P(A \\cap B) = P(A) \\times P(B)$."
      },
      {
        "q": "Si $P_A(B) = 0{,}35$, que vaut $P_A(\\overline{B})$ ?",
        "a": "$P_A(\\overline{B}) = 1 - 0{,}35 = 0{,}65$."
      },
      {
        "q": "$A$ et $B$ sont indépendants avec $P(A) = 0{,}3$ et $P(B) = 0{,}5$. Calculer $P(A \\cup B)$.",
        "a": "$P(A \\cap B) = 0{,}15$, donc $P(A \\cup B) = 0{,}3 + 0{,}5 - 0{,}15 = 0{,}65$."
      },
      {
        "q": "Dans un lycée de $400$ élèves, $200$ sont des filles, dont $140$ demi-pensionnaires. Quelle est la probabilité qu'un élève soit demi-pensionnaire sachant que c'est une fille ?",
        "a": "$P_F(D) = \\frac{140}{200} = 0{,}7$."
      },
      {
        "q": "Comment démontre-t-on la formule des probabilités totales avec $A$ et $\\overline{A}$ ?",
        "a": "$B$ est la réunion des événements incompatibles $A \\cap B$ et $\\overline{A} \\cap B$, donc $P(B) = P(A \\cap B) + P(\\overline{A} \\cap B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$."
      },
      {
        "q": "On répète trois fois de façon indépendante une épreuve de succès $p = 0{,}5$. Probabilité d'au moins un succès ?",
        "a": "$1 - 0{,}5^3 = 1 - 0{,}125 = 0{,}875$."
      }
    ]
  },

  "1S2": { // cours : js/data/cours/1S2.js
    "flashcards": [
      {
        "q": "Énoncer la formule de König-Huygens pour la variance.",
        "a": "$V(X) = E(X^2) - (E(X))^2$."
      },
      {
        "q": "Si $E(X) = 4$, que vaut $E(3X - 5)$ ?",
        "a": "$E(3X - 5) = 3 E(X) - 5 = 3(4) - 5 = 7$."
      },
      {
        "q": "(Pour aller plus loin) Si $V(X) = 5$, que vaut $V(-2X + 3)$ ?",
        "a": "$V(-2X + 3) = (-2)^2 \\times 5 = 20$."
      },
      {
        "q": "On lance deux pièces équilibrées ; $X$ est le nombre de « Pile ». Calculer $E(X)$ et $V(X)$.",
        "a": "$E(X) = 0 \\times \\frac{1}{4} + 1 \\times \\frac{1}{2} + 2 \\times \\frac{1}{4} = 1$ ; $E(X^2) = \\frac{1}{2} + 1 = 1{,}5$, donc $V(X) = 1{,}5 - 1 = 0{,}5$."
      },
      {
        "q": "Que signifie « jeu équitable » ?",
        "a": "L'espérance du gain algébrique du joueur est nulle : $E(X) = 0$."
      },
      {
        "q": "On lance deux dés équilibrés. Quelle est l'espérance de la somme des deux résultats ?",
        "a": "Par linéarité, $E(X + Y) = E(X) + E(Y) = 3{,}5 + 3{,}5 = 7$."
      },
      {
        "q": "Avec $\\mu = E(X)$, comment démontre-t-on $V(X) = E(X^2) - \\mu^2$ ?",
        "a": "On développe $\\sum (x_i - \\mu)^2 p_i = \\sum x_i^2 p_i - 2\\mu \\sum x_i p_i + \\mu^2 \\sum p_i = E(X^2) - 2\\mu^2 + \\mu^2$."
      }
    ]
  },

  "1S3": { // cours : js/data/cours/1S3.js
    "flashcards": [
      {
        "q": "Que vaut `[k * k for k in range(1, 5)]` ?",
        "a": "`[1, 4, 9, 16]`."
      },
      {
        "q": "Si `L = [4, 7, 1, 9]`, que valent `L[1]`, `L[-1]` et `len(L)` ?",
        "a": "$7$, $9$ et $4$."
      },
      {
        "q": "Comment ajouter la valeur `x` à la fin de la liste `L` ?",
        "a": "Avec l'instruction `L.append(x)`."
      },
      {
        "q": "Quelle boucle utilise-t-on pour un algorithme de seuil, et pourquoi ?",
        "a": "Une boucle `while`, car on ne connaît pas à l'avance le nombre de répétitions."
      },
      {
        "q": "Que renvoie `randint(1, 6)` ?",
        "a": "Un entier aléatoire entre $1$ et $6$, bornes incluses (simulation d'un dé équilibré)."
      },
      {
        "q": "Pour $N$ grand, de quoi la moyenne de $N$ gains simulés est-elle proche ?",
        "a": "De l'espérance du gain (loi des grands nombres)."
      },
      {
        "q": "Que renvoie `factorielle(4)` ?",
        "a": "$4! = 1 \\times 2 \\times 3 \\times 4 = 24$."
      }
    ]
  }};

window.MATHS_EXERCISES_1ERE = {
  "1A1": [
    {
      "id": "1A1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Calcul du discriminant",
      "skill": "Résoudre une équation du second degré",
      "statement": "Calculer le discriminant $\\Delta$ du trinôme $P(x) = 3x^2 - 5x + 2$.",
      "options": [
        "$\\Delta = 1$",
        "$\\Delta = -1$",
        "$\\Delta = 49$",
        "$\\Delta = 25$"
      ],
      "correctIndex": 0,
      "answer": "$\\Delta = 1$",
      "hint1": "$\\Delta = b^2 - 4ac$ avec $a=3, b=-5, c=2$.",
      "hint2": "Remplace dans la formule : $\\Delta = (-5)^2 - 4 \\times 3 \\times 2$. Attention : le carré d'un nombre négatif est positif.",
      "solution": "$\\Delta = (-5)^2 - 4(3)(2) = 25 - 24 = 1$. Comme $\\Delta > 0$, l'équation admet deux racines réelles distinctes."
    },
    {
      "id": "1A1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Racines et factorisation",
      "skill": "Factoriser un trinôme du second degré",
      "statement": "Quelle est la factorisation du trinôme $2x^2 - 7x + 3$ ?",
      "options": [
        "$(2x - 1)(x - 3)$",
        "$(2x + 1)(x - 3)$",
        "$2(x + 1)(x - 3)$",
        "$(x - 1)(2x - 3)$"
      ],
      "correctIndex": 0,
      "answer": "$(2x - 1)(x - 3)$",
      "hint1": "Calcule le discriminant : s'il est strictement positif, le trinôme a deux racines $x_1$ et $x_2$ et s'écrit $a(x - x_1)(x - x_2)$.",
      "hint2": "$\\Delta = (-7)^2 - 4 \\times 2 \\times 3 = 25 = 5^2$, donc les racines sont $\\frac{7 - 5}{4}$ et $\\frac{7 + 5}{4}$. Calcule-les, puis écris $2(x - x_1)(x - x_2)$.",
      "solution": "Les racines sont $1/2$ et $3$. Factorisation : $2(x - 1/2)(x - 3) = (2x - 1)(x - 3)$."
    },
    {
      "id": "1A1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Signe d'un trinôme et inéquation",
      "skill": "Dresser le tableau de signes d'un trinôme",
      "statement": "Résoudre dans $\\mathbb{R}$ l'inéquation $-x^2 + 4x - 3 > 0$.",
      "options": [
        "$x \\in ]1 ; 3[$",
        "$x \\in ]-\\infty ; 1[ \\cup ]3 ; +\\infty[$",
        "$x \\in [1 ; 3]$",
        "$x \\in ]-3 ; -1[$"
      ],
      "correctIndex": 0,
      "answer": "$x \\in ]1 ; 3[$",
      "hint1": "Cherche les racines du trinôme $-x^2 + 4x - 3$ (calcule $\\Delta$ ou repère une racine évidente), puis applique la règle du signe d'un trinôme.",
      "hint2": "$x = 1$ est une racine évidente ; le produit des racines vaut $\\frac{c}{a} = 3$. Le trinôme est du signe de $a = -1$ à l'extérieur des racines : où est-il strictement positif ?",
      "solution": "Le trinôme s'annule en 1 et 3. Comme $a = -1 < 0$, le trinôme est du signe de $a$ à l'extérieur des racines : il est donc strictement positif entre les racines, soit $]1 ; 3[$."
    },
    {
      "id": "1A1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Nombre de solutions selon un paramètre",
      "skill": "Discuter du nombre de solutions selon un paramètre réel",
      "statement": "Pour quelle(s) valeur(s) de $m$ l'équation $x^2 - mx + 4 = 0$ admet-elle une unique solution réelle ?",
      "options": [
        "$m = -4$ ou $m = 4$",
        "$m = 0$",
        "$m = 2$ ou $m = -2$",
        "$m = 16$"
      ],
      "correctIndex": 0,
      "answer": "$m = -4$ ou $m = 4$",
      "hint1": "Une unique solution réelle $\\iff \\Delta = 0$.",
      "hint2": "$\\Delta = (-m)^2 - 4(1)(4) = m^2 - 16 = 0 \\iff m^2 = 16$.",
      "solution": "$\\Delta = m^2 - 16$. L'équation admet une unique racine double si et seulement si $\\Delta = 0 \\iff m^2 = 16 \\iff m = 4$ ou $m = -4$."
    },
    {
      "id": "1A1-5",
      "tier": 3,
      "type": "mcq",
      "title": "Équation avec une valeur absolue : disjonction des cas",
      "skill": "Raisonner par disjonction des cas",
      "statement": "En distinguant les cas $x \\ge 0$ et $x < 0$, résoudre dans $\\mathbb{R}$ l'équation $x^2 - |x| - 6 = 0$.",
      "options": [
        "$S = \\{-3 ; 3\\}$",
        "$S = \\{-3 ; -2 ; 2 ; 3\\}$",
        "$S = \\{3\\}$",
        "$S = \\{-2 ; 3\\}$"
      ],
      "correctIndex": 0,
      "answer": "$S = \\{-3 ; 3\\}$",
      "hint1": "Si $x \\ge 0$, alors $|x| = x$ ; si $x < 0$, alors $|x| = -x$. Dans chaque cas, tu obtiens une équation du second degré : ne garde que les racines qui vérifient la condition du cas.",
      "hint2": "Si $x \\ge 0$, l'équation devient $x^2 - x - 6 = 0$, de racines $-2$ et $3$ : laquelle vérifie $x \\ge 0$ ? Traite de même le cas $x < 0$ avec $x^2 + x - 6 = 0$.",
      "solution": "**Cas $x \\ge 0$** : $|x| = x$ et l'équation devient $x^2 - x - 6 = 0$. Son discriminant vaut $1 + 24 = 25$, ses racines sont $\\frac{1 - 5}{2} = -2$ et $\\frac{1 + 5}{2} = 3$. Seule $3$ vérifie $x \\ge 0$.\n**Cas $x < 0$** : $|x| = -x$ et l'équation devient $x^2 + x - 6 = 0$, de racines $\\frac{-1 - 5}{2} = -3$ et $\\frac{-1 + 5}{2} = 2$. Seule $-3$ vérifie $x < 0$.\nLes deux cas couvrent tous les réels : $S = \\{-3 ; 3\\}$.\nPiège : garder $-2$ et $2$, qui sont racines de l'équation obtenue dans un cas mais ne vérifient pas la condition de ce cas (contrôle : $(-2)^2 - |-2| - 6 = -4 \\neq 0$)."
    },
    {
      "id": "1A1-6",
      "tier": 2,
      "type": "mcq",
      "title": "Raisonnement par contraposée",
      "skill": "Raisonner par contraposée",
      "statement": "Soit $n$ un entier. On veut démontrer par contraposée la propriété : « si $n^2$ est impair, alors $n$ est impair ». Quelle est la contraposée de cette propriété, qu'il suffit de démontrer ?",
      "options": [
        "Si $n$ est pair, alors $n^2$ est pair.",
        "Si $n$ est impair, alors $n^2$ est impair.",
        "Si $n^2$ est pair, alors $n$ est pair.",
        "Si $n$ est pair, alors $n^2$ est impair."
      ],
      "correctIndex": 0,
      "answer": "Si $n$ est pair, alors $n^2$ est pair.",
      "hint1": "La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ». Repère $A$ et $B$, puis écris leurs négations.",
      "hint2": "Ici, $A$ est « $n^2$ est impair » et $B$ est « $n$ est impair ». Pour un entier, « non impair » signifie « pair ».",
      "solution": "La contraposée de « si $n^2$ est impair, alors $n$ est impair » est « si $n$ est pair, alors $n^2$ est pair ». Elle se démontre directement : si $n = 2k$ avec $k$ entier, alors $n^2 = 4k^2 = 2 \\times 2k^2$ est pair. Une implication et sa contraposée étant équivalentes, la propriété est démontrée.\nPièges : « si $n$ est impair, alors $n^2$ est impair » est la **réciproque** (vraie ici, mais elle ne démontre pas la propriété) ; « si $n^2$ est pair, alors $n$ est pair » est la contraposée de cette réciproque ; « si $n$ est pair, alors $n^2$ est impair » est fausse ($n = 2$ donne $n^2 = 4$)."
    }
  ],
  "1A2": [
    {
      "id": "1A2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Nombre dérivé et tangente",
      "skill": "Calculer l'équation de la tangente à une courbe",
      "statement": "Soit $f$ une fonction dérivable en 2 telle que $f(2) = 5$ et $f'(2) = -3$. Quelle est l'équation de la tangente à $\\mathcal{C}_f$ au point d'abscisse 2 ?",
      "options": [
        "$y = -3x + 11$",
        "$y = -3x + 5$",
        "$y = 5x - 3$",
        "$y = -3x - 1$"
      ],
      "correctIndex": 0,
      "answer": "$y = -3x + 11$",
      "hint1": "Équation de la tangente : $y = f'(a)(x - a) + f(a)$.",
      "hint2": "Ici $a = 2$ : $y = -3(x - 2) + 5$. Développe et réduis.",
      "solution": "$y = f'(2)(x - 2) + f(2) = -3(x - 2) + 5 = -3x + 6 + 5 = -3x + 11$."
    },
    {
      "id": "1A2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Taux de variation et limite",
      "skill": "Calculer le nombre dérivé comme limite du taux de variation",
      "statement": "**Pour aller plus loin** : pour $f(x) = x^2$, calculer la limite quand $h \\to 0$ du taux $\\frac{f(3+h) - f(3)}{h}$.",
      "options": [
        "$6$",
        "$9$",
        "$3$",
        "$0$"
      ],
      "correctIndex": 0,
      "answer": "$6$",
      "hint1": "Calcule $f(3 + h) - f(3) = (3 + h)^2 - 9$ en développant, puis divise par $h$.",
      "hint2": "$(3 + h)^2 - 9 = 6h + h^2$, donc le taux vaut $6 + h$ pour $h \\neq 0$ ; cherche sa limite quand $h$ tend vers $0$.",
      "solution": "Par définition, $\\lim_{h \\to 0} \\frac{(3+h)^2 - 9}{h} = \\lim_{h \\to 0} \\frac{6h + h^2}{h} = \\lim_{h \\to 0} (6 + h) = 6 = f'(3)$."
    },
    {
      "id": "1A2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Tangente horizontale",
      "skill": "Trouver les abscisses où la dérivée s'annule",
      "statement": "En quel(s) point(s) la courbe de $f(x) = \\frac{1}{3}x^3 - 4x + 1$ admet-elle une tangente horizontale ?",
      "options": [
        "En $x = -2$ et $x = 2$",
        "En $x = 0$",
        "En $x = 4$",
        "En $x = -4$ et $x = 4$"
      ],
      "correctIndex": 0,
      "answer": "En $x = -2$ et $x = 2$",
      "hint1": "Une tangente horizontale correspond à un coefficient directeur nul, soit $f'(x) = 0$.",
      "hint2": "Les nombres dérivés usuels donnent $f'(x) = x^2 - 4$ ; il reste à résoudre $f'(x) = 0$.",
      "solution": "D'après les nombres dérivés usuels, $f'(x) = \\frac{1}{3} \\times 3x^2 - 4 = x^2 - 4$. Tangente horizontale $\\iff f'(x) = 0 \\iff x^2 = 4 \\iff x = 2$ ou $x = -2$."
    },
    {
      "id": "1A2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Tangente parallèle à une droite donnée",
      "skill": "Déterminer un point de contact de tangente par parallélisme",
      "statement": "En quel point de la courbe d'équation $y = x^2 - 2x + 3$ la tangente est-elle parallèle à la droite d'équation $y = 4x - 1$ ?",
      "options": [
        "$(3 ; 6)$",
        "$(2 ; 3)$",
        "$(1 ; 2)$",
        "$(4 ; 11)$"
      ],
      "correctIndex": 0,
      "answer": "$(3 ; 6)$",
      "hint1": "Deux droites sont parallèles si elles ont la même pente : $f'(x) = 4$.",
      "hint2": "Les nombres dérivés usuels donnent $f'(x) = 2x - 2$ ; résous $f'(x) = 4$, puis calcule l'ordonnée du point.",
      "solution": "D'après les nombres dérivés usuels, $f'(x) = 2x - 2$. On résout $2x - 2 = 4 \\iff 2x = 6 \\iff x = 3$. L'ordonnée est $y = 3^2 - 2 \\times 3 + 3 = 9 - 6 + 3 = 6$. Le point est $(3 ; 6)$."
    },
    {
      "id": "1A2-5",
      "tier": 3,
      "type": "mcq",
      "title": "Justifier qu'une droite est tangente",
      "skill": "Rédiger une justification complète avec le nombre dérivé",
      "statement": "Soit $f$ la fonction carré et $\\mathcal{C}$ sa courbe. On veut démontrer que la droite $D$ d'équation $y = 2x - 1$ est la tangente à $\\mathcal{C}$ au point d'abscisse $1$. Quelle justification est correcte et complète ?",
      "options": [
        "$f(1) = 1$ et $f'(1) = 2 \\times 1 = 2$, donc la tangente au point d'abscisse $1$ a pour équation $y = 2(x - 1) + 1$, soit $y = 2x - 1$ : c'est $D$.",
        "Le point $(1 ; 1)$ appartient à la fois à $\\mathcal{C}$ et à $D$, donc $D$ est tangente à $\\mathcal{C}$ en ce point.",
        "La droite $D$ et la courbe $\\mathcal{C}$ n'ont qu'un seul point commun, donc $D$ est tangente à $\\mathcal{C}$.",
        "Le coefficient directeur de $D$ vaut $2$, qui est égal à $f'(1)$, donc $D$ est tangente à $\\mathcal{C}$ au point d'abscisse $1$."
      ],
      "correctIndex": 0,
      "answer": "$f(1) = 1$ et $f'(1) = 2 \\times 1 = 2$, donc la tangente au point d'abscisse $1$ a pour équation $y = 2(x - 1) + 1$, soit $y = 2x - 1$ : c'est $D$.",
      "hint1": "La tangente au point d'abscisse $a$ est **la** droite qui passe par $(a ; f(a))$ et a pour coefficient directeur $f'(a)$ : une justification complète vérifie les deux conditions.",
      "hint2": "Calcule $f(1)$ et $f'(1)$, écris $y = f'(1)(x - 1) + f(1)$, puis compare avec l'équation de $D$. Pour chaque autre rédaction, cherche une droite qui la vérifie sans être tangente.",
      "solution": "La tangente à $\\mathcal{C}$ au point d'abscisse $1$ a pour équation $y = f'(1)(x - 1) + f(1)$. Ici $f(1) = 1$ et $f'(1) = 2 \\times 1 = 2$, d'où $y = 2(x - 1) + 1 = 2x - 1$ : c'est bien $D$.\nLes autres rédactions sont insuffisantes. Passer par le point $(1 ; 1)$ ne suffit pas : la droite $y = x$ y passe aussi sans être tangente. Avoir le bon coefficient directeur ne suffit pas non plus : la droite $y = 2x$ a pour coefficient directeur $2$, mais ne passe pas par $(1 ; 1)$. Enfin, « un seul point commun » n'est pas un critère de tangence : la droite verticale d'équation $x = 1$ n'a qu'un point commun avec $\\mathcal{C}$ et n'est pas tangente."
    }
  ],
  "1A3": [
    {
      "id": "1A3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Dérivée d'une fonction polynôme",
      "skill": "Dériver terme à terme une fonction polynôme",
      "statement": "Quelle est la dérivée sur $\\mathbb{R}$ de $f(x) = 3x^4 - 5x^2 + 2x - 7$ ?",
      "options": [
        "$f'(x) = 12x^3 - 10x + 2$",
        "$f'(x) = 3x^3 - 5x + 2$",
        "$f'(x) = 12x^4 - 10x^2 + 2$",
        "$f'(x) = 12x^3 - 10x + 2x$"
      ],
      "correctIndex": 0,
      "answer": "$f'(x) = 12x^3 - 10x + 2$",
      "hint1": "On dérive terme à terme : $(x^n)' = nx^{n-1}$, $(kx)' = k$, et la dérivée d'une constante est nulle.",
      "hint2": "Par exemple, $(3x^4)' = 3 \\times 4x^3 = 12x^3$ ; traite de même les autres termes.",
      "solution": "$f'(x) = 3 \\times 4x^3 - 5 \\times 2x + 2 + 0 = 12x^3 - 10x + 2$."
    },
    {
      "id": "1A3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée d'un produit",
      "skill": "Appliquer $(uv)' = u'v + uv'$",
      "statement": "Dériver la fonction $g(x) = (3x - 2)\\sqrt{x}$ pour $x > 0$.",
      "options": [
        "$\\frac{9x - 2}{2\\sqrt{x}}$",
        "$3\\sqrt{x} + \\frac{1}{2\\sqrt{x}}$",
        "$\\frac{3x - 2}{2\\sqrt{x}}$",
        "$\\frac{6x - 2}{\\sqrt{x}}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{9x - 2}{2\\sqrt{x}}$",
      "hint1": "C'est un produit $uv$ avec $u(x) = 3x - 2$ et $v(x) = \\sqrt{x}$ : $(uv)' = u'v + uv'$, et $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$.",
      "hint2": "$g'(x) = 3\\sqrt{x} + \\frac{3x - 2}{2\\sqrt{x}}$. Mets au même dénominateur $2\\sqrt{x}$ en écrivant $3\\sqrt{x} = \\frac{6x}{2\\sqrt{x}}$.",
      "solution": "$g'(x) = 3\\sqrt{x} + \\frac{3x - 2}{2\\sqrt{x}} = \\frac{3\\sqrt{x}(2\\sqrt{x}) + (3x - 2)}{2\\sqrt{x}} = \\frac{6x + 3x - 2}{2\\sqrt{x}} = \\frac{9x - 2}{2\\sqrt{x}}$."
    },
    {
      "id": "1A3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Tableau de variations et extremum",
      "skill": "Déterminer les extrema d'une fonction polynôme du 3ème degré",
      "statement": "Pour $f(x) = 2x^3 - 9x^2 + 12x + 1$ sur $]0 ; 3[$, quel est le maximum local ?",
      "options": [
        "$6$ (atteint en $x = 1$)",
        "$5$ (atteint en $x = 2$)",
        "$10$ (atteint en $x = 3$)",
        "$1$ (atteint en $x = 0$)"
      ],
      "correctIndex": 0,
      "answer": "$6$ (atteint en $x = 1$)",
      "hint1": "Calcule $f'(x)$, factorise-la, puis étudie son signe sur $]0 ; 3[$ : un maximum local correspond à un point où $f'$ s'annule en passant de $+$ à $-$.",
      "hint2": "$f'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2)$, et $1$ est racine évidente de $x^2 - 3x + 2$. Dresse le tableau de signes de $f'$, puis calcule $f$ en l'abscisse trouvée.",
      "solution": "$f'(x) = 6(x - 1)(x - 2)$. $f'$ passe de $+$ à $-$ en $x = 1$, donc $f(1) = 2 \\times 1^3 - 9 \\times 1^2 + 12 \\times 1 + 1 = 6$ est un maximum local."
    },
    {
      "id": "1A3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Problème d'optimisation",
      "skill": "Modéliser et optimiser une grandeur géométrique",
      "statement": "On dispose d'un grillage de 40 m pour entourer un enclos rectangulaire contre un mur (3 côtés à grillager). Quelle aire maximale peut-on obtenir ?",
      "options": [
        "$200\\text{ m}^2$",
        "$100\\text{ m}^2$",
        "$400\\text{ m}^2$",
        "$150\\text{ m}^2$"
      ],
      "correctIndex": 0,
      "answer": "$200\\text{ m}^2$",
      "hint1": "Si la largeur est $x$, la longueur est $40 - 2x$. L'aire est $A(x) = x(40 - 2x) = 40x - 2x^2$.",
      "hint2": "$A'(x) = 40 - 4x$ pour $x \\in ]0 ; 20[$. Étudie son signe pour savoir où $A$ atteint son maximum, puis calcule l'aire correspondante.",
      "solution": "Périmètre grillagé : $2x + y = 40 \\implies y = 40 - 2x$. L'aire est $A(x) = x(40 - 2x) = -2x^2 + 40x$, pour $0 < x < 20$. Sa dérivée $A'(x) = -4x + 40$ s'annule en $10$ ; elle est positive avant $10$ et négative après. L'aire est donc maximale pour $x = 10$ : $A(10) = 10 \\times 20 = 200\\text{ m}^2$."
    },
    {
      "id": "1A3-5",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée d'un quotient",
      "skill": "Appliquer la formule de dérivation $(u/v)'$",
      "statement": "Quelle est la dérivée de $f(x) = \\frac{2x + 1}{x - 3}$ sur $\\mathbb{R} \\setminus \\{3\\}$ ?",
      "options": [
        "$-\\frac{7}{(x - 3)^2}$",
        "$\\frac{7}{(x - 3)^2}$",
        "$\\frac{2}{(x - 3)^2}$",
        "$-7$"
      ],
      "correctIndex": 0,
      "answer": "$-\\frac{7}{(x - 3)^2}$",
      "hint1": "Formule : $(u/v)' = \\frac{u'v - uv'}{v^2}$ avec $u=2x+1$ et $v=x-3$.",
      "hint2": "$u'v - uv' = 2(x - 3) - (2x + 1)(1)$ : développe et réduis ce numérateur.",
      "solution": "$f'(x) = \\frac{2(x - 3) - 1(2x + 1)}{(x - 3)^2} = \\frac{2x - 6 - 2x - 1}{(x - 3)^2} = -\\frac{7}{(x - 3)^2}$."
    },
    {
      "id": "1A3-6",
      "tier": 4,
      "type": "mcq",
      "title": "Dérivée nulle et extremum : un contre-exemple",
      "skill": "Réfuter une affirmation à l'aide d'un contre-exemple",
      "statement": "Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = x^3$. Un élève affirme : « $f'(0) = 0$, donc $f$ admet un extremum en $0$. » Que faut-il en penser ?",
      "options": [
        "C'est faux : $f'(x)$ s'annule en $0$ sans changer de signe, donc $f(0)$ n'est pas un extremum.",
        "C'est vrai : une fonction dérivable admet un extremum en tout point où sa dérivée s'annule.",
        "C'est vrai : $f'(0) = 0$ et $f(0) = 0$, donc $f(0) = 0$ est un minimum de $f$.",
        "C'est faux, car $f$ n'est pas dérivable en $0$."
      ],
      "correctIndex": 0,
      "answer": "C'est faux : $f'(x)$ s'annule en $0$ sans changer de signe, donc $f(0)$ n'est pas un extremum.",
      "hint1": "Pour qu'il y ait un extremum en $c$, il faut que $f'$ s'annule **en changeant de signe** en $c$. Étudie donc le signe de $f'(x)$ de part et d'autre de $0$.",
      "hint2": "Ici $f'(x) = 3x^2$. Quel est son signe pour $x < 0$ et pour $x > 0$ ? Compare ensuite $f(-1)$, $f(0)$ et $f(1)$.",
      "solution": "$f$ est dérivable sur $\\mathbb{R}$ et $f'(x) = 3x^2$, donc $f'(0) = 0$. Mais $3x^2 > 0$ pour tout $x \\neq 0$ : $f'$ ne change pas de signe en $0$, et $f$ est strictement croissante sur $\\mathbb{R}$. Par exemple $f(-1) = -1 < f(0) = 0 < f(1) = 1$ : $f(0)$ n'est ni un maximum ni un minimum.\nL'affirmation est donc fausse, et $x \\mapsto x^3$ en est un contre-exemple : une dérivée nulle en $c$ ne suffit pas pour avoir un extremum en $c$."
    }
  ],
  "1A4": [
    {
      "id": "1A4-1",
      "tier": 1,
      "type": "mcq",
      "title": "Simplification d'exponentielles",
      "skill": "Appliquer les propriétés algébriques de la fonction exponentielle",
      "statement": "Simplifier l'expression $A = \\frac{e^{3x+1} \\times e^{-x+2}}{e^{2x-4}}$.",
      "options": [
        "$e^7$",
        "$e^{4x+7}$",
        "$e^{-1}$",
        "$e^{2x-1}$"
      ],
      "correctIndex": 0,
      "answer": "$e^7$",
      "hint1": "Utilise $e^a \\times e^b = e^{a+b}$ et $e^u / e^v = e^{u-v}$.",
      "hint2": "L'exposant du numérateur est $(3x + 1) + (-x + 2)$ ; retranche-lui ensuite l'exposant du dénominateur $2x - 4$, sans oublier les parenthèses.",
      "solution": "$A = \\frac{e^{(3x+1)+(-x+2)}}{e^{2x-4}} = \\frac{e^{2x+3}}{e^{2x-4}} = e^{(2x+3)-(2x-4)} = e^7$."
    },
    {
      "id": "1A4-2",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée de $t \\mapsto e^{at}$",
      "skill": "Dériver t ↦ e^(at)",
      "statement": "Quelle est la dérivée de la fonction $f$ définie sur $\\mathbb{R}$ par $f(t) = 5e^{-0{,}2t}$ ?",
      "options": [
        "$f'(t) = -e^{-0{,}2t}$",
        "$f'(t) = 5e^{-0{,}2t}$",
        "$f'(t) = -0{,}2e^{-0{,}2t}$",
        "$f'(t) = e^{-0{,}2t}$"
      ],
      "correctIndex": 0,
      "answer": "$f'(t) = -e^{-0{,}2t}$",
      "hint1": "Pour tout réel $a$, $(e^{at})' = a\\,e^{at}$ ; ici $a = -0{,}2$.",
      "hint2": "N'oublie pas le facteur $5$ : $(5u)' = 5u'$.",
      "solution": "$f'(t) = 5 \\times (-0{,}2)\\,e^{-0{,}2t} = -e^{-0{,}2t}$."
    },
    {
      "id": "1A4-3",
      "tier": 3,
      "type": "mcq",
      "title": "Étude de fonction avec exponentielle",
      "skill": "Dresser les variations de $(ax+b)e^x$",
      "statement": "Soit $g(x) = (x - 2)e^x$. Quel est le minimum de $g$ sur $\\mathbb{R}$ ?",
      "options": [
        "$-e$ (atteint en $x = 1$)",
        "$-2$ (atteint en $x = 0$)",
        "$0$ (atteint en $x = 2$)",
        "$-e^2$ (atteint en $x = -1$)"
      ],
      "correctIndex": 0,
      "answer": "$-e$ (atteint en $x = 1$)",
      "hint1": "Dérive en utilisant $(uv)' = u'v + uv'$, puis étudie le signe de $g'(x)$ en te rappelant que $e^x > 0$.",
      "hint2": "$g'(x) = 1 \\cdot e^x + (x - 2)e^x$ : factorise par $e^x$, dresse le tableau de variations et calcule $g$ là où $g'$ change de signe.",
      "solution": "$g'(x) = 1 \\cdot e^x + (x - 2)e^x = (x - 1)e^x$. Comme $e^x > 0$, $g'(x) = 0 \\iff x = 1$. $g(1) = (1 - 2)e^1 = -e$."
    },
    {
      "id": "1A4-4",
      "tier": 4,
      "type": "mcq",
      "title": "Équation avec des exponentielles",
      "skill": "Résoudre une équation e^a = e^b",
      "statement": "Résoudre dans $\\mathbb{R}$ l'équation $e^{x^2} = e^{5x - 6}$.",
      "options": [
        "$S = \\{2 ; 3\\}$",
        "$S = \\{-2 ; -3\\}$",
        "$S = \\{3\\}$",
        "$S = \\emptyset$"
      ],
      "correctIndex": 0,
      "answer": "$S = \\{2 ; 3\\}$",
      "hint1": "La fonction exponentielle est strictement croissante : $e^a = e^b \\iff a = b$.",
      "hint2": "On se ramène à $x^2 = 5x - 6$, soit $x^2 - 5x + 6 = 0$ ; cherche une racine évidente.",
      "solution": "$e^{x^2} = e^{5x - 6} \\iff x^2 - 5x + 6 = 0$. Le réel $2$ est racine évidente ($4 - 10 + 6 = 0$) et le produit des racines vaut $6$ : l'autre racine est $3$. $S = \\{2 ; 3\\}$."
    },
    {
      "id": "1A4-5",
      "tier": 3,
      "type": "mcq",
      "title": "L'exponentielle ne s'annule pas",
      "skill": "Rédiger un raisonnement par l'absurde",
      "statement": "On veut démontrer que, pour tout réel $x$, $e^x \\neq 0$. Quelle démonstration est correcte ?",
      "options": [
        "Pour tout réel $x$, $e^x \\times e^{-x} = e^0 = 1$. Supposons par l'absurde qu'il existe un réel $a$ tel que $e^a = 0$ : alors $e^a \\times e^{-a} = 0$, d'où $0 = 1$, ce qui est impossible. Donc $e^x \\neq 0$ pour tout réel $x$.",
        "$e^0 = 1 \\neq 0$, donc $e^x \\neq 0$ pour tout réel $x$.",
        "La fonction exponentielle est croissante sur $\\mathbb{R}$, donc elle ne s'annule pas.",
        "À la calculatrice, $e^{-10} \\approx 0{,}0000454$, qui n'est pas nul : donc $e^x \\neq 0$ pour tout réel $x$."
      ],
      "correctIndex": 0,
      "answer": "Pour tout réel $x$, $e^x \\times e^{-x} = e^0 = 1$. Supposons par l'absurde qu'il existe un réel $a$ tel que $e^a = 0$ : alors $e^a \\times e^{-a} = 0$, d'où $0 = 1$, ce qui est impossible. Donc $e^x \\neq 0$ pour tout réel $x$.",
      "hint1": "Un raisonnement par l'absurde suppose le contraire de ce qu'on veut démontrer (ici : il existe un réel $a$ tel que $e^a = 0$) et aboutit à une contradiction.",
      "hint2": "Utilise la relation $e^x \\times e^{-x} = 1$ du cours avec $x = a$. Pour les autres rédactions, demande-toi si un exemple, ou la seule croissance, peut prouver une propriété pour tous les réels.",
      "solution": "D'après la relation fonctionnelle, $e^x \\times e^{-x} = e^{x - x} = e^0 = 1$ pour tout réel $x$. Si l'on avait $e^a = 0$ pour un réel $a$, on obtiendrait $0 \\times e^{-a} = 1$, soit $0 = 1$ : c'est absurde. Donc $e^x \\neq 0$ pour tout réel $x$.\nLes autres rédactions ne démontrent rien : un ou deux exemples ($e^0$, $e^{-10}$) ne prouvent pas une propriété valable pour tous les réels, et une fonction croissante peut s'annuler (la fonction $x \\mapsto x$ est croissante et s'annule en $0$)."
    }
  ],
  "1A5": [
    {
      "id": "1A5-1",
      "tier": 1,
      "type": "mcq",
      "title": "Sens de variation d'une suite",
      "skill": "Étudier le signe de u_{n+1} - u_n",
      "statement": "Soit la suite $(u_n)$ définie par $u_n = 3n^2 - 2n + 5$. Quel est son sens de variation pour $n \\ge 1$ ?",
      "options": [
        "Strictement croissante",
        "Strictement décroissante",
        "Constante",
        "Non monotone"
      ],
      "correctIndex": 0,
      "answer": "Strictement croissante",
      "hint1": "Calcule $u_{n+1} - u_n$.",
      "hint2": "$u_{n+1} - u_n = 3(n+1)^2 - 2(n+1) + 5 - (3n^2 - 2n + 5)$ : développe, réduis, puis étudie le signe du résultat pour $n \\ge 1$.",
      "solution": "$u_{n+1} - u_n = 3(n^2 + 2n + 1) - 2n - 2 + 5 - 3n^2 + 2n - 5 = 6n + 1$. Pour tout $n \\ge 1$, $6n + 1 > 0$, donc la suite est strictement croissante."
    },
    {
      "id": "1A5-2",
      "tier": 2,
      "type": "mcq",
      "title": "Calculer les termes d'une suite définie par récurrence",
      "skill": "Calculer des termes d'une suite définie par une relation de récurrence",
      "statement": "La suite $(u_n)$ est définie par $u_0 = 2$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = u_n^2 - 1$. Que vaut $u_3$ ?",
      "options": [
        "$63$",
        "$8$",
        "$15$",
        "$3$"
      ],
      "correctIndex": 0,
      "answer": "$63$",
      "hint1": "Calcule les termes un par un : $u_1$ à partir de $u_0$, puis $u_2$, puis $u_3$.",
      "hint2": "$u_1 = 2^2 - 1 = 3$ et $u_2 = 3^2 - 1 = 8$.",
      "solution": "$u_1 = u_0^2 - 1 = 4 - 1 = 3$ ; $u_2 = u_1^2 - 1 = 9 - 1 = 8$ ; $u_3 = u_2^2 - 1 = 64 - 1 = 63$.\nRemarque : pour une suite définie par récurrence, on ne peut pas calculer $u_3$ directement « en remplaçant $n$ par 3 » ; il faut passer par les termes précédents. ($8$ et $3$ sont $u_2$ et $u_1$.)"
    },
    {
      "id": "1A5-3",
      "tier": 3,
      "type": "mcq",
      "title": "Sens de variation par le quotient de deux termes consécutifs",
      "skill": "Étudier le sens de variation d'une suite à termes positifs",
      "statement": "Soit la suite définie pour $n \\ge 1$ par $u_n = \\dfrac{3^n}{n}$. Quel est son sens de variation ?",
      "options": [
        "Strictement croissante, car $u_n > 0$ et $\\dfrac{u_{n+1}}{u_n} = \\dfrac{3n}{n+1} > 1$",
        "Strictement décroissante, car $\\dfrac{1}{n}$ est décroissante",
        "Strictement décroissante, car $\\dfrac{u_{n+1}}{u_n} = \\dfrac{3n}{n+1} < 1$",
        "Ni croissante ni décroissante"
      ],
      "correctIndex": 0,
      "answer": "Strictement croissante, car $u_n > 0$ et $\\dfrac{u_{n+1}}{u_n} = \\dfrac{3n}{n+1} > 1$",
      "hint1": "Les termes sont strictement positifs : on peut comparer $\\dfrac{u_{n+1}}{u_n}$ à $1$.",
      "hint2": "$\\dfrac{u_{n+1}}{u_n} = \\dfrac{3^{n+1}}{n+1} \\times \\dfrac{n}{3^n} = \\dfrac{3n}{n+1}$. Compare $3n$ et $n + 1$.",
      "solution": "Pour tout $n \\ge 1$, $u_n > 0$ et\n$$\\frac{u_{n+1}}{u_n} = \\frac{3^{n+1}}{n+1} \\times \\frac{n}{3^n} = \\frac{3n}{n+1}.$$\nOr $3n - (n + 1) = 2n - 1 > 0$ pour $n \\ge 1$, donc $\\dfrac{3n}{n+1} > 1$, d'où $u_{n+1} > u_n$.\nLa suite est **strictement croissante**.\nAttention : la méthode du quotient n'est valable que pour une suite à termes strictement positifs."
    },
    {
      "id": "1A5-4",
      "tier": 4,
      "type": "mcq",
      "title": "Suite récurrente et suite auxiliaire",
      "skill": "Étudier une suite récurrente u_{n+1} = a u_n + b et conjecturer son comportement",
      "statement": "Soit $u_0 = 2$ et $u_{n+1} = 0{,}5 u_n + 3$. On a $u_1 = 4$, $u_2 = 5$, $u_3 = 5{,}5$ et $u_4 = 5{,}75$. On pose $v_n = u_n - 6$. Quelle affirmation est exacte ?",
      "options": [
        "$v_{n+1} = 0{,}5\\,v_n$ et on peut conjecturer que $(u_n)$ tend vers $6$",
        "$v_{n+1} = v_n + 3$ et on peut conjecturer que $(u_n)$ tend vers $+\\infty$",
        "$v_{n+1} = 3\\,v_n$ et on peut conjecturer que $(u_n)$ tend vers $0$",
        "$v_{n+1} = 0{,}5\\,v_n$ et on peut conjecturer que $(u_n)$ n'a pas de limite"
      ],
      "correctIndex": 0,
      "answer": "$v_{n+1} = 0{,}5\\,v_n$ et on peut conjecturer que $(u_n)$ tend vers $6$",
      "hint1": "Exprime $v_{n+1}$ en fonction de $u_n$ en remplaçant $u_{n+1}$ par $0{,}5 u_n + 3$, puis fais apparaître $v_n$.",
      "hint2": "$v_{n+1} = u_{n+1} - 6 = 0{,}5 u_n - 3$ ; factorise par $0{,}5$. Observe ensuite les termes $u_1$, $u_2$, $u_3$, $u_4$ donnés dans l'énoncé.",
      "solution": "$v_{n+1} = u_{n+1} - 6 = 0{,}5 u_n - 3 = 0{,}5(u_n - 6) = 0{,}5\\,v_n$. Les termes $v_0 = -4$, $v_1 = -2$, $v_2 = -1$, $v_3 = -0{,}5$, $v_4 = -0{,}25$ sont divisés par $2$ à chaque rang : ils semblent se rapprocher de $0$. Comme $u_n = v_n + 6$, les termes $4$ ; $5$ ; $5{,}5$ ; $5{,}75$ semblent se rapprocher de $6$ : on peut conjecturer que $(u_n)$ tend vers $6$ (la démonstration relève de la Terminale)."
    },
    {
      "id": "1A5-5",
      "tier": 3,
      "type": "mcq",
      "title": "Sens de variation par disjonction des cas",
      "skill": "Raisonner par disjonction des cas selon la parité de n",
      "statement": "Soit la suite définie pour tout $n \\in \\mathbb{N}$ par $u_n = 2n + 3 \\times (-1)^n$. En distinguant les cas $n$ pair et $n$ impair, quelle affirmation est exacte ?",
      "options": [
        "Si $n$ est pair, $u_{n+1} - u_n = -4$ ; si $n$ est impair, $u_{n+1} - u_n = 8$ : la suite n'est ni croissante ni décroissante.",
        "Pour tout $n$, $u_{n+1} - u_n = 2$ : la suite est strictement croissante.",
        "Si $n$ est pair, $u_{n+1} - u_n = 8$ ; si $n$ est impair, $u_{n+1} - u_n = -4$ : la suite n'est ni croissante ni décroissante.",
        "Si $n$ est pair, $u_{n+1} - u_n = -4$ ; si $n$ est impair, $u_{n+1} - u_n = 8$ : la suite est croissante, car $8 > 4$."
      ],
      "correctIndex": 0,
      "answer": "Si $n$ est pair, $u_{n+1} - u_n = -4$ ; si $n$ est impair, $u_{n+1} - u_n = 8$ : la suite n'est ni croissante ni décroissante.",
      "hint1": "Si $n$ est pair, $(-1)^n = 1$ et $(-1)^{n+1} = -1$ ; si $n$ est impair, c'est l'inverse. Calcule $u_{n+1} - u_n$ dans chacun des deux cas.",
      "hint2": "Si $n$ est pair, $u_n = 2n + 3$ et $u_{n+1} = 2(n + 1) - 3$ : fais la différence, puis traite de même le cas $n$ impair.",
      "solution": "**Cas $n$ pair** : $u_n = 2n + 3$ et $u_{n+1} = 2(n + 1) - 3 = 2n - 1$, donc $u_{n+1} - u_n = -4 < 0$.\n**Cas $n$ impair** : $u_n = 2n - 3$ et $u_{n+1} = 2(n + 1) + 3 = 2n + 5$, donc $u_{n+1} - u_n = 8 > 0$.\nLa différence change de signe selon la parité de $n$ : la suite n'est **ni croissante ni décroissante** (contrôle : $u_0 = 3$, $u_1 = -1$, $u_2 = 7$, $u_3 = 3$).\nUne seule comparaison qui échoue suffit d'ailleurs : $u_1 < u_0$ montre que la suite n'est pas croissante, et $u_2 > u_1$ qu'elle n'est pas décroissante."
    },
    {
      "id": "1A5-6",
      "tier": 4,
      "type": "mcq",
      "title": "Raisonnement par l'absurde sur une suite",
      "skill": "Raisonner par l'absurde",
      "statement": "Soit $(u_n)$ une suite strictement croissante. On veut démontrer par l'absurde qu'elle n'a pas de plus grand terme. Quelle rédaction est correcte ?",
      "options": [
        "Supposons qu'il existe un rang $p$ tel que $u_n \\le u_p$ pour tout entier $n$. En particulier $u_{p+1} \\le u_p$. Or la suite est strictement croissante, donc $u_{p+1} > u_p$ : c'est une contradiction. La suite n'a donc pas de plus grand terme.",
        "On a $u_0 < u_1 < u_2$, donc aucun de ces trois termes n'est le plus grand : la suite n'a donc pas de plus grand terme.",
        "Supposons que la suite n'a pas de plus grand terme. Alors elle est strictement croissante, ce qui est vrai par hypothèse : la propriété est démontrée.",
        "Supposons qu'il existe un rang $p$ tel que $u_n \\le u_p$ pour tout entier $n$. Alors $u_{p+1} \\le u_p$, donc la suite est décroissante à partir du rang $p$ : elle n'a donc pas de plus grand terme."
      ],
      "correctIndex": 0,
      "answer": "Supposons qu'il existe un rang $p$ tel que $u_n \\le u_p$ pour tout entier $n$. En particulier $u_{p+1} \\le u_p$. Or la suite est strictement croissante, donc $u_{p+1} > u_p$ : c'est une contradiction. La suite n'a donc pas de plus grand terme.",
      "hint1": "Un raisonnement par l'absurde suppose le **contraire** de ce qu'on veut démontrer, puis aboutit à une contradiction avec une hypothèse ou un résultat connu.",
      "hint2": "Le contraire de « pas de plus grand terme » est « il existe un rang $p$ tel que $u_n \\le u_p$ pour tout $n$ ». Applique cette supposition à un terme bien choisi et compare avec l'hypothèse de stricte croissance.",
      "solution": "La bonne rédaction suppose le contraire de la conclusion (il existe un plus grand terme $u_p$), l'applique au terme suivant ($u_{p+1} \\le u_p$) et obtient une contradiction avec la stricte croissance ($u_{p+1} > u_p$). La supposition est donc fausse : la suite n'a pas de plus grand terme.\nLes autres rédactions sont fausses : vérifier sur trois termes ne démontre rien pour tous les rangs ; supposer la conclusion pour retrouver l'hypothèse ne prouve rien (c'est la réciproque, et elle est d'ailleurs fausse) ; enfin, $u_{p+1} \\le u_p$ ne prouve pas que la suite décroît à partir du rang $p$, et la conclusion ne découle pas d'une contradiction."
    }
  ],
  "1A6": [
    {
      "id": "1A6-1",
      "tier": 1,
      "type": "mcq",
      "title": "Somme d'une suite géométrique",
      "skill": "Calculer la somme 1 + q + q^2 + ... + q^n",
      "statement": "Calculer la somme $S = 1 + 2 + 4 + 8 + 16 + 32 + 64$.",
      "options": [
        "$127$",
        "$128$",
        "$63$",
        "$255$"
      ],
      "correctIndex": 0,
      "answer": "$127$",
      "hint1": "Formule : $\\frac{1 - q^{n+1}}{1 - q}$ avec $q = 2$.",
      "hint2": "Il y a 7 termes, de $2^0$ à $2^6$ : $S = \\frac{1 - 2^7}{1 - 2}$.",
      "solution": "$S = 1 + 2 + 2^2 + \\dots + 2^6 = \\frac{1 - 2^7}{1 - 2} = \\frac{1 - 128}{-1} = 127$."
    },
    {
      "id": "1A6-2",
      "tier": 2,
      "type": "mcq",
      "title": "Terme général d'une suite géométrique",
      "skill": "Calculer un terme lointain d'une suite géométrique",
      "statement": "Soit $(v_n)$ une suite géométrique de premier terme $v_1 = 3$ et de raison $q = \\frac{1}{2}$. Que vaut $v_5$ ?",
      "options": [
        "$\\frac{3}{16}$",
        "$\\frac{3}{32}$",
        "$\\frac{3}{8}$",
        "$\\frac{1}{16}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{3}{16}$",
      "hint1": "$v_n = v_1 \\times q^{n-1}$.",
      "hint2": "De $v_1$ à $v_5$, on multiplie $4$ fois par $q$ : $v_5 = 3 \\times \\left(\\frac{1}{2}\\right)^4$.",
      "solution": "$v_5 = v_1 \\times q^{5-1} = 3 \\times \\left(\\frac{1}{2}\\right)^4 = \\frac{3}{16}$."
    },
    {
      "id": "1A6-3",
      "tier": 3,
      "type": "mcq",
      "title": "Modélisation par une suite géométrique",
      "skill": "Appliquer un taux d'évolution répété",
      "statement": "Une ville compte 50 000 habitants en 2020. Sa population diminue de 2% chaque année. Quelle formule donne la population $P_n$ en $2020 + n$ ?",
      "options": [
        "$P_n = 50\\,000 \\times (0{,}98)^n$",
        "$P_n = 50\\,000 \\times (1{,}02)^n$",
        "$P_n = 50\\,000 - 1000n$",
        "$P_n = 50\\,000 \\times (0{,}02)^n$"
      ],
      "correctIndex": 0,
      "answer": "$P_n = 50\\,000 \\times (0{,}98)^n$",
      "hint1": "Une baisse de 2% correspond à multiplier par le coefficient multiplicateur $1 - 0{,}02 = 0{,}98$.",
      "hint2": "Il s'agit donc d'une suite géométrique de raison $q = 0{,}98$.",
      "solution": "Le coefficient multiplicateur associé à une baisse de 2% est $1 - 2/100 = 0{,}98$. D'où $P_n = 50\\,000 \\times (0{,}98)^n$."
    },
    {
      "id": "1A6-4",
      "tier": 4,
      "type": "mcq",
      "title": "Limite de la somme d'une suite géométrique",
      "skill": "Conjecturer la limite d'une somme géométrique",
      "statement": "On pose $S_n = 1 + \\frac{1}{3} + \\left(\\frac{1}{3}\\right)^2 + \\dots + \\left(\\frac{1}{3}\\right)^n$. En observant la formule de la somme quand $n$ devient grand, quelle limite de $(S_n)$ peut-on conjecturer ?",
      "options": [
        "$\\frac{3}{2}$",
        "$3$",
        "$1$",
        "$\\frac{2}{3}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{3}{2}$",
      "hint1": "$S_n = \\frac{1 - (1/3)^{n+1}}{1 - 1/3}$.",
      "hint2": "Les puissances $\\left(\\frac{1}{3}\\right)^{n+1}$ deviennent aussi proches de $0$ que l'on veut ($\\frac{1}{3^{10}} \\approx 0{,}000\\,017$) : $S_n$ se rapproche de $\\frac{1}{1 - \\frac{1}{3}}$.",
      "solution": "D'après la formule de la somme géométrique, $S_n = \\frac{1 - (1/3)^{n+1}}{1 - 1/3}$. Quand $n$ devient grand, les puissances $\\left(\\frac{1}{3}\\right)^{n+1}$ deviennent aussi proches de $0$ que l'on veut (par exemple $\\frac{1}{3^{10}} \\approx 0{,}000\\,017$). On peut donc conjecturer que $S_n$ se rapproche de $\\frac{1}{1 - 1/3} = \\frac{1}{2/3} = \\frac{3}{2}$."
    },
    {
      "id": "1A6-5",
      "tier": 2,
      "type": "mcq",
      "title": "Suite arithmétique et terme général",
      "skill": "Calculer un terme d'une suite arithmétique",
      "statement": "Soit $(u_n)$ une suite arithmétique de premier terme $u_0 = 4$ et de raison $r = -3$. Que vaut $u_{20}$ ?",
      "options": [
        "$-56$",
        "$-60$",
        "$-53$",
        "$64$"
      ],
      "correctIndex": 0,
      "answer": "$-56$",
      "hint1": "Formule : $u_n = u_0 + n \\times r$.",
      "hint2": "Ici $u_0 = 4$, $r = -3$ et $n = 20$ : $u_{20} = 4 + 20 \\times (-3)$.",
      "solution": "$u_{20} = u_0 + 20r = 4 + 20(-3) = 4 - 60 = -56$."
    },
    {
      "id": "1A6-6",
      "tier": 3,
      "type": "mcq",
      "title": "Somme des termes d'une suite arithmétique",
      "skill": "Appliquer la formule de la somme des termes consécutifs",
      "statement": "Calculer la somme $S = 5 + 8 + 11 + \\dots + 62$.",
      "options": [
        "$670$",
        "$603$",
        "$1340$",
        "$700$"
      ],
      "correctIndex": 0,
      "answer": "$670$",
      "hint1": "Les termes forment une suite arithmétique de raison $r = 3$. Somme de termes consécutifs : $S = (\\text{nombre de termes}) \\times \\frac{\\text{premier terme} + \\text{dernier terme}}{2}$.",
      "hint2": "Le nombre de termes $N$ vérifie $62 = 5 + (N - 1) \\times 3$ : résous cette équation, puis applique la formule de la somme.",
      "solution": "$u_n = 5 + 3n$. $62 = 5 + 3n \\iff 3n = 57 \\iff n = 19$, donc 20 termes de 0 à 19. $S = 20 \\times \\frac{5 + 62}{2} = 10 \\times 67 = 670$."
    },
    {
      "id": "1A6-7",
      "tier": 3,
      "type": "mcq",
      "title": "Montrer qu'une suite n'est pas géométrique",
      "skill": "Raisonner par l'absurde sur la nature d'une suite",
      "statement": "Soit $(u_n)$ la suite définie pour tout entier naturel $n$ par $u_n = 2n + 1$. La suite $(u_n)$ est-elle géométrique ? Quelle réponse est correctement justifiée ?",
      "options": [
        "Non. On a $u_0 = 1$, $u_1 = 3$ et $u_2 = 5$. Si $(u_n)$ était géométrique de raison $q$, on aurait $q = \\frac{u_1}{u_0} = 3$ et $q = \\frac{u_2}{u_1} = \\frac{5}{3}$, ce qui est contradictoire.",
        "Non, car elle est arithmétique de raison $2$, et une suite ne peut jamais être à la fois arithmétique et géométrique.",
        "Oui, car on passe toujours d'un terme au suivant de la même façon : $u_{n+1} = u_n + 2$.",
        "On ne peut pas conclure sans calculer tous les termes de la suite."
      ],
      "correctIndex": 0,
      "answer": "Non. On a $u_0 = 1$, $u_1 = 3$ et $u_2 = 5$. Si $(u_n)$ était géométrique de raison $q$, on aurait $q = \\frac{u_1}{u_0} = 3$ et $q = \\frac{u_2}{u_1} = \\frac{5}{3}$, ce qui est contradictoire.",
      "hint1": "Suppose que la suite est géométrique de raison $q$ : alors $u_{n+1} = q\\,u_n$ pour tout $n$. Calcule les premiers termes et cherche une contradiction.",
      "hint2": "Calcule $u_0$, $u_1$, $u_2$, puis les quotients $\\frac{u_1}{u_0}$ et $\\frac{u_2}{u_1}$ : que devraient-ils valoir tous les deux ?",
      "solution": "$u_0 = 1$, $u_1 = 3$, $u_2 = 5$. Supposons par l'absurde que $(u_n)$ est géométrique de raison $q$. Alors $u_1 = q\\,u_0$, d'où $q = 3$, et $u_2 = q\\,u_1$, d'où $q = \\frac{5}{3}$. On obtient $3 = \\frac{5}{3}$ : c'est absurde. La suite n'est donc pas géométrique.\nLes autres réponses sont fausses : $u_{n+1} = u_n + 2$ montre que la suite est **arithmétique**, pas géométrique ; une suite constante non nulle (par exemple $v_n = 4$) est à la fois arithmétique de raison $0$ et géométrique de raison $1$, l'argument « jamais les deux » est donc faux ; enfin, trois termes suffisent ici à obtenir une contradiction."
    }
  ],
  "1G1": [
    {
      "id": "1G1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Valeur trigonométrique remarquable",
      "skill": "Connaître le cosinus et le sinus des angles remarquables",
      "statement": "Quelle est la valeur exacte de $\\cos\\left(\\frac{5\\pi}{6}\\right)$ ?",
      "options": [
        "$-\\frac{\\sqrt{3}}{2}$",
        "$\\frac{\\sqrt{3}}{2}$",
        "$-\\frac{1}{2}$",
        "$\\frac{1}{2}$"
      ],
      "correctIndex": 0,
      "answer": "$-\\frac{\\sqrt{3}}{2}$",
      "hint1": "$\\frac{5\\pi}{6} = \\pi - \\frac{\\pi}{6}$.",
      "hint2": "Utilise $\\cos(\\pi - x) = -\\cos(x)$ avec $x = \\frac{\\pi}{6}$, et la valeur remarquable de $\\cos\\left(\\frac{\\pi}{6}\\right)$.",
      "solution": "$\\cos(5\\pi/6) = \\cos(\\pi - \\pi/6) = -\\cos(\\pi/6) = -\\frac{\\sqrt{3}}{2}$."
    },
    {
      "id": "1G1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Relation fondamentale de la trigonométrie",
      "skill": "Utiliser cos^2(x) + sin^2(x) = 1",
      "statement": "Sachant que $\\sin(x) = \\frac{3}{5}$ et que $x \\in \\left[\\frac{\\pi}{2} ; \\pi\\right]$, que vaut $\\cos(x)$ ?",
      "options": [
        "$-\\frac{4}{5}$",
        "$\\frac{4}{5}$",
        "$-\\frac{2}{5}$",
        "$\\frac{16}{25}$"
      ],
      "correctIndex": 0,
      "answer": "$-\\frac{4}{5}$",
      "hint1": "Utilise la relation $\\cos^2(x) + \\sin^2(x) = 1$ pour calculer $\\cos^2(x)$, puis détermine le signe de $\\cos(x)$.",
      "hint2": "$\\cos^2(x) = 1 - \\left(\\frac{3}{5}\\right)^2$. Sur $\\left[\\frac{\\pi}{2} ; \\pi\\right]$, quel est le signe du cosinus ?",
      "solution": "$\\cos^2(x) = 1 - (3/5)^2 = 16/25$. Comme $x \\in [\\pi/2 ; \\pi]$, $\\cos(x) \\le 0$, donc $\\cos(x) = -\\sqrt{16/25} = -\\frac{4}{5}$."
    },
    {
      "id": "1G1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Point associé à un réel",
      "skill": "Coordonnées du point image d'un réel",
      "statement": "Quelles sont les coordonnées du point $M$ du cercle trigonométrique associé au réel $\\frac{2\\pi}{3}$ ?",
      "options": [
        "$M\\left(-\\frac{1}{2} ; \\frac{\\sqrt{3}}{2}\\right)$",
        "$M\\left(\\frac{1}{2} ; \\frac{\\sqrt{3}}{2}\\right)$",
        "$M\\left(-\\frac{\\sqrt{3}}{2} ; \\frac{1}{2}\\right)$",
        "$M\\left(\\frac{\\sqrt{3}}{2} ; -\\frac{1}{2}\\right)$"
      ],
      "correctIndex": 0,
      "answer": "$M\\left(-\\frac{1}{2} ; \\frac{\\sqrt{3}}{2}\\right)$",
      "hint1": "Les coordonnées de $M$ sont $(\\cos x ; \\sin x)$, et $\\frac{2\\pi}{3} = \\pi - \\frac{\\pi}{3}$.",
      "hint2": "Le point est le symétrique de celui de $\\frac{\\pi}{3}$ par rapport à l'axe des ordonnées : même ordonnée, abscisse opposée.",
      "solution": "$\\cos\\left(\\frac{2\\pi}{3}\\right) = -\\cos\\left(\\frac{\\pi}{3}\\right) = -\\frac{1}{2}$ et $\\sin\\left(\\frac{2\\pi}{3}\\right) = \\sin\\left(\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$, d'où $M\\left(-\\frac{1}{2} ; \\frac{\\sqrt{3}}{2}\\right)$."
    },
    {
      "id": "1G1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Longueur d'arc",
      "skill": "Radian et longueur d'arc",
      "statement": "L'extrémité d'un essuie-glace pivote d'un angle de $150^\\circ$ autour de son axe et décrit un arc de cercle de longueur $25\\pi$ cm. Quelle est la distance entre l'axe et l'extrémité de l'essuie-glace ?",
      "options": [
        "$30$ cm",
        "$15$ cm",
        "$60$ cm",
        "$\\frac{\\pi}{6}$ cm"
      ],
      "correctIndex": 0,
      "answer": "$30$ cm",
      "hint1": "La formule $\\ell = R\\,\\theta$ exige un angle en radians : convertis d'abord l'angle, puis isole $R$.",
      "hint2": "$150^\\circ = \\frac{5\\pi}{6}$ rad, donc $25\\pi = R \\times \\frac{5\\pi}{6}$.",
      "solution": "En radians, $\\theta = 150 \\times \\frac{\\pi}{180} = \\frac{5\\pi}{6}$. Comme $\\ell = R\\theta$, on obtient $R = \\frac{\\ell}{\\theta} = 25\\pi \\times \\frac{6}{5\\pi} = 30$ cm."
    }
  ],
  "1G2": [
    {
      "id": "1G2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Produit scalaire analytique",
      "skill": "Calculer u.v dans un repère orthonormé avec xx' + yy'",
      "statement": "Dans un repère orthonormé, soit $\\vec{u}(3 ; -4)$ et $\\vec{v}(2 ; 5)$. Calculer le produit scalaire $\\vec{u} \\cdot \\vec{v}$.",
      "options": [
        "$-14$",
        "$26$",
        "$-13$",
        "$14$"
      ],
      "correctIndex": 0,
      "answer": "$-14$",
      "hint1": "$\\vec{u} \\cdot \\vec{v} = x x' + y y'$.",
      "hint2": "Ici $x = 3$, $y = -4$, $x' = 2$ et $y' = 5$ : $\\vec{u} \\cdot \\vec{v} = 3 \\times 2 + (-4) \\times 5$.",
      "solution": "$\\vec{u} \\cdot \\vec{v} = 3(2) + (-4)(5) = 6 - 20 = -14$."
    },
    {
      "id": "1G2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Produit scalaire géométrique",
      "skill": "Calculer ||u|| ||v|| cos(theta)",
      "statement": "Soit deux vecteurs de normes $\\|\\vec{u}\\| = 4$, $\\|\\vec{v}\\| = 5$ formant un angle de $\\frac{\\pi}{3}$. Que vaut $\\vec{u} \\cdot \\vec{v}$ ?",
      "options": [
        "$10$",
        "$10\\sqrt{3}$",
        "$20$",
        "$5$"
      ],
      "correctIndex": 0,
      "answer": "$10$",
      "hint1": "$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\theta)$.",
      "hint2": "$\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$ : remplace dans $4 \\times 5 \\times \\cos\\left(\\frac{\\pi}{3}\\right)$.",
      "solution": "$\\vec{u} \\cdot \\vec{v} = 4 \\times 5 \\times \\cos(\\pi/3) = 20 \\times \\frac{1}{2} = 10$."
    },
    {
      "id": "1G2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Orthogonalité et paramètre",
      "skill": "Appliquer la condition d'orthogonalité u.v = 0",
      "statement": "Pour quelle valeur de $k$ les vecteurs $\\vec{u}(2 ; k)$ et $\\vec{v}(k - 1 ; -3)$ sont-ils orthogonaux ?",
      "options": [
        "$k = -2$",
        "$k = 2$",
        "$k = 1$",
        "$k = -1$"
      ],
      "correctIndex": 0,
      "answer": "$k = -2$",
      "hint1": "$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.",
      "hint2": "$2(k - 1) + k(-3) = 0 \\iff 2k - 2 - 3k = 0$.",
      "solution": "$\\vec{u} \\cdot \\vec{v} = 2(k - 1) - 3k = -k - 2 = 0 \\iff k = -2$."
    },
    {
      "id": "1G2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Longueur d'un côté par le produit scalaire",
      "skill": "Calculer une longueur dans un triangle avec le carré scalaire d'une différence",
      "statement": "Dans un triangle $ABC$, on donne $AB = 5$, $AC = 8$ et $\\widehat{BAC} = 60^\\circ$. En remarquant que $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$, calculer $BC$.",
      "options": [
        "$7$",
        "$\\sqrt{89}$",
        "$\\sqrt{129}$",
        "$\\sqrt{69}$"
      ],
      "correctIndex": 0,
      "answer": "$7$",
      "hint1": "Développe $BC^2 = \\|\\overrightarrow{AC} - \\overrightarrow{AB}\\|^2$ avec $\\|\\vec{u} - \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 - 2\\,\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$.",
      "hint2": "$\\overrightarrow{AC} \\cdot \\overrightarrow{AB} = 8 \\times 5 \\times \\cos(60^\\circ) = 20$.",
      "solution": "$BC^2 = \\|\\overrightarrow{AC} - \\overrightarrow{AB}\\|^2 = AC^2 - 2\\,\\overrightarrow{AC} \\cdot \\overrightarrow{AB} + AB^2$. Or $\\overrightarrow{AC} \\cdot \\overrightarrow{AB} = 8 \\times 5 \\times \\cos(60^\\circ) = 20$, donc $BC^2 = 64 - 40 + 25 = 49$ et $BC = \\sqrt{49} = 7$. Cette relation, valable dans tout triangle, est la formule d'Al-Kashi du chapitre suivant."
    },
    {
      "id": "1G2-5",
      "tier": 4,
      "type": "mcq",
      "title": "Peut-on simplifier un produit scalaire ?",
      "skill": "Réfuter une affirmation à l'aide d'un contre-exemple",
      "statement": "Soient $\\vec{u}$, $\\vec{v}$ et $\\vec{w}$ trois vecteurs du plan, avec $\\vec{u} \\neq \\vec{0}$. Un élève affirme : « si $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$, alors $\\vec{v} = \\vec{w}$. » Que faut-il en penser ?",
      "options": [
        "C'est faux : $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$ équivaut à $\\vec{u} \\cdot (\\vec{v} - \\vec{w}) = 0$, c'est-à-dire à $\\vec{v} - \\vec{w}$ orthogonal à $\\vec{u}$. Contre-exemple : $\\vec{u}(1 ; 0)$, $\\vec{v}(0 ; 1)$, $\\vec{w}(0 ; 2)$.",
        "C'est vrai : comme $\\vec{u} \\neq \\vec{0}$, on peut « simplifier » par $\\vec{u}$ des deux côtés.",
        "C'est vrai, car le produit scalaire est bilinéaire.",
        "C'est faux, car le produit scalaire de deux vecteurs non nuls n'est jamais nul."
      ],
      "correctIndex": 0,
      "answer": "C'est faux : $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$ équivaut à $\\vec{u} \\cdot (\\vec{v} - \\vec{w}) = 0$, c'est-à-dire à $\\vec{v} - \\vec{w}$ orthogonal à $\\vec{u}$. Contre-exemple : $\\vec{u}(1 ; 0)$, $\\vec{v}(0 ; 1)$, $\\vec{w}(0 ; 2)$.",
      "hint1": "Par bilinéarité, ramène l'égalité à $\\vec{u} \\cdot (\\vec{v} - \\vec{w}) = 0$ et interprète-la. Pour réfuter une affirmation générale, un seul contre-exemple suffit.",
      "hint2": "Prends $\\vec{u}(1 ; 0)$ et cherche deux vecteurs $\\vec{v}$ et $\\vec{w}$ différents, tous deux orthogonaux à $\\vec{u}$ : calcule $\\vec{u} \\cdot \\vec{v}$ et $\\vec{u} \\cdot \\vec{w}$ avec $xx' + yy'$.",
      "solution": "Par bilinéarité, $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w} \\iff \\vec{u} \\cdot (\\vec{v} - \\vec{w}) = 0$ : cela signifie seulement que $\\vec{v} - \\vec{w}$ est orthogonal à $\\vec{u}$, pas qu'il est nul.\nContre-exemple : $\\vec{u}(1 ; 0)$, $\\vec{v}(0 ; 1)$ et $\\vec{w}(0 ; 2)$. On a $\\vec{u} \\cdot \\vec{v} = 1 \\times 0 + 0 \\times 1 = 0$ et $\\vec{u} \\cdot \\vec{w} = 1 \\times 0 + 0 \\times 2 = 0$, donc $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$, alors que $\\vec{v} \\neq \\vec{w}$. L'affirmation est fausse.\nOn ne « simplifie » pas un produit scalaire comme un produit de nombres, et deux vecteurs non nuls orthogonaux ont un produit scalaire nul : il est donc faux que le produit scalaire de deux vecteurs non nuls n'est jamais nul."
    }
  ],
  "1G3": [
    {
      "id": "1G3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Vecteur normal et droite",
      "skill": "Identifier un vecteur normal d'une droite",
      "statement": "Un vecteur normal à la droite d'équation cartésienne $4x - 7y + 1 = 0$ est :",
      "options": [
        "$\\vec{n}(4 ; -7)$",
        "$\\vec{n}(7 ; 4)$",
        "$\\vec{n}(-7 ; 4)$",
        "$\\vec{n}(4 ; 7)$"
      ],
      "correctIndex": 0,
      "answer": "$\\vec{n}(4 ; -7)$",
      "hint1": "Pour une droite d'équation $ax + by + c = 0$, un vecteur normal est $\\vec{n}(a ; b)$.",
      "hint2": "Ici $a = 4$ et $b = -7$.",
      "solution": "D'après le cours, les coefficients de $x$ et $y$ donnent les coordonnées d'un vecteur normal : $\\vec{n}(a ; b) = \\vec{n}(4 ; -7)$."
    },
    {
      "id": "1G3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Équation cartésienne de cercle",
      "skill": "Écrire l'équation d'un cercle connaissant centre et rayon",
      "statement": "Quelle est l'équation du cercle de centre $\\Omega(2 ; -3)$ et de rayon $R = 4$ ?",
      "options": [
        "$(x - 2)^2 + (y + 3)^2 = 16$",
        "$(x + 2)^2 + (y - 3)^2 = 16$",
        "$(x - 2)^2 + (y + 3)^2 = 4$",
        "$x^2 + y^2 = 16$"
      ],
      "correctIndex": 0,
      "answer": "$(x - 2)^2 + (y + 3)^2 = 16$",
      "hint1": "L'équation d'un cercle de centre $(x_0, y_0)$ et de rayon $R$ est $(x - x_0)^2 + (y - y_0)^2 = R^2$.",
      "hint2": "$R^2 = 4^2 = 16$.",
      "solution": "$(x - 2)^2 + (y - (-3))^2 = 4^2 \\iff (x - 2)^2 + (y + 3)^2 = 16$."
    },
    {
      "id": "1G3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Équation d'une droite perpendiculaire",
      "skill": "Déterminer la perpendiculaire à une droite passant par un point",
      "statement": "Quelle est l'équation cartésienne de la droite passant par $A(1 ; 2)$ et perpendiculaire à la droite d'équation $2x + 3y - 5 = 0$ ?",
      "options": [
        "$3x - 2y + 1 = 0$",
        "$2x + 3y - 8 = 0$",
        "$3x + 2y - 7 = 0$",
        "$-2x + 3y - 4 = 0$"
      ],
      "correctIndex": 0,
      "answer": "$3x - 2y + 1 = 0$",
      "hint1": "Un vecteur normal à la première droite est $(2 ; 3)$. Il sert de vecteur directeur à la droite perpendiculaire.",
      "hint2": "Un vecteur normal à la nouvelle droite est $(3 ; -2)$. Son équation est $3x - 2y + c = 0$.",
      "solution": "La droite cherchée a pour vecteur normal un vecteur orthogonal à $(2 ; 3)$, par exemple $(3 ; -2)$. Équation : $3x - 2y + c = 0$. En $A(1 ; 2)$ : $3(1) - 2(2) + c = 0 \\iff c = 1$. Donc $3x - 2y + 1 = 0$."
    },
    {
      "id": "1G3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Cercle défini par un diamètre",
      "skill": "Caractériser un cercle par le produit scalaire MA.MB = 0",
      "statement": "Soit $A(-1 ; 2)$ et $B(3 ; 6)$. Le cercle de diamètre $[AB]$ a pour équation :",
      "options": [
        "$(x - 1)^2 + (y - 4)^2 = 8$",
        "$(x + 1)^2 + (y + 4)^2 = 8$",
        "$(x - 1)^2 + (y - 4)^2 = 32$",
        "$(x - 2)^2 + (y - 3)^2 = 8$"
      ],
      "correctIndex": 0,
      "answer": "$(x - 1)^2 + (y - 4)^2 = 8$",
      "hint1": "$M(x ; y)$ appartient au cercle de diamètre $[AB]$ si et seulement si $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.",
      "hint2": "$\\overrightarrow{MA}\\begin{pmatrix} -1 - x \\\\ 2 - y \\end{pmatrix}$ et $\\overrightarrow{MB}\\begin{pmatrix} 3 - x \\\\ 6 - y \\end{pmatrix}$ : écris le produit scalaire, développe, puis complète les carrés.",
      "solution": "$M(x ; y)$ est sur le cercle si et seulement si $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$, c'est-à-dire $(-1 - x)(3 - x) + (2 - y)(6 - y) = 0$. En développant : $x^2 - 2x - 3 + y^2 - 8y + 12 = 0$, soit $x^2 + y^2 - 2x - 8y + 9 = 0$. On complète les carrés : $(x - 1)^2 - 1 + (y - 4)^2 - 16 + 9 = 0$, donc $(x - 1)^2 + (y - 4)^2 = 8$. Contrôle : le centre $\\Omega(1 ; 4)$ est bien le milieu de $[AB]$."
    },
    {
      "id": "1G3-5",
      "tier": 4,
      "type": "mcq",
      "title": "Justifier que deux droites sont perpendiculaires",
      "skill": "Justifier une perpendicularité avec des vecteurs normaux",
      "statement": "On considère les droites $d : 2x - 3y + 1 = 0$ et $d' : 3x + 2y - 5 = 0$. Quelle justification de « $d$ et $d'$ sont perpendiculaires » est correcte ?",
      "options": [
        "$\\vec{n}(2 ; -3)$ est normal à $d$ et $\\vec{n'}(3 ; 2)$ est normal à $d'$. Comme $\\vec{n} \\cdot \\vec{n'} = 2 \\times 3 + (-3) \\times 2 = 0$, les vecteurs normaux sont orthogonaux : les droites sont perpendiculaires.",
        "Les coefficients $2$ et $3$ sont échangés d'une équation à l'autre, donc les droites sont perpendiculaires.",
        "$\\vec{n}(2 ; -3)$ et $\\vec{n'}(3 ; 2)$ ne sont pas colinéaires, car $2 \\times 2 - (-3) \\times 3 = 13 \\neq 0$ : les droites sont donc perpendiculaires.",
        "Les deux droites se coupent en un point, donc elles sont perpendiculaires."
      ],
      "correctIndex": 0,
      "answer": "$\\vec{n}(2 ; -3)$ est normal à $d$ et $\\vec{n'}(3 ; 2)$ est normal à $d'$. Comme $\\vec{n} \\cdot \\vec{n'} = 2 \\times 3 + (-3) \\times 2 = 0$, les vecteurs normaux sont orthogonaux : les droites sont perpendiculaires.",
      "hint1": "Deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux. Lis un vecteur normal dans chaque équation $ax + by + c = 0$.",
      "hint2": "Un vecteur normal à $ax + by + c = 0$ est $\\vec{n}(a ; b)$. Calcule le produit scalaire des deux vecteurs normaux avec $xx' + yy'$. Pour les autres rédactions, demande-toi si elles prouvent la perpendicularité ou seulement que les droites sont sécantes.",
      "solution": "Un vecteur normal à $d$ est $\\vec{n}(2 ; -3)$, un vecteur normal à $d'$ est $\\vec{n'}(3 ; 2)$. On a $\\vec{n} \\cdot \\vec{n'} = 2 \\times 3 + (-3) \\times 2 = 6 - 6 = 0$ : les vecteurs normaux sont orthogonaux, donc $d$ et $d'$ sont perpendiculaires.\nLes autres justifications sont fausses ou insuffisantes. Des vecteurs normaux non colinéaires prouvent seulement que les droites sont sécantes, pas qu'elles sont perpendiculaires ; de même, se couper en un point ne suffit pas. Quant à l'échange des coefficients, il ne suffit pas : $2x + 3y = 0$ et $3x + 2y = 0$ ont des vecteurs normaux $(2 ; 3)$ et $(3 ; 2)$ de produit scalaire $12 \\neq 0$, et ne sont pas perpendiculaires."
    }
  ],
  "1S1": [
    {
      "id": "1S1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Formule des probabilités totales",
      "skill": "Calculer une probabilité totale avec un arbre pondéré",
      "statement": "On donne $P(A) = 0{,}3$, $P_A(B) = 0{,}8$ et $P_{\\overline{A}}(B) = 0{,}2$. Que vaut $P(B)$ ?",
      "options": [
        "$0{,}38$",
        "$0{,}50$",
        "$0{,}24$",
        "$0{,}42$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}38$",
      "hint1": "Formule : $P(B) = P(A) \\times P_A(B) + P(\\overline{A}) \\times P_{\\overline{A}}(B)$.",
      "hint2": "$P(\\overline{A}) = 1 - 0{,}3 = 0{,}7$, d'où $P(B) = 0{,}3 \\times 0{,}8 + 0{,}7 \\times 0{,}2$.",
      "solution": "$P(B) = P(A \\cap B) + P(\\overline{A} \\cap B) = 0{,}3 \\times 0{,}8 + 0{,}7 \\times 0{,}2 = 0{,}24 + 0{,}14 = 0{,}38$."
    },
    {
      "id": "1S1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Probabilité conditionnelle inverse",
      "skill": "Calculer P_B(A) avec P(A inter B) / P(B)",
      "statement": "Sachant que $P(A \\cap B) = 0{,}12$ et que $P(B) = 0{,}40$, calculer $P_B(A)$.",
      "options": [
        "$0{,}30$",
        "$0{,}048$",
        "$0{,}28$",
        "$0{,}52$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}30$",
      "hint1": "$P_B(A) = \\frac{P(A \\cap B)}{P(B)}$.",
      "hint2": "Ici $P_B(A) = \\frac{0{,}12}{0{,}40}$ : multiplie le numérateur et le dénominateur par $100$ pour simplifier.",
      "solution": "$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}12}{0{,}40} = 0{,}30$."
    },
    {
      "id": "1S1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Test d'indépendance de deux événements",
      "skill": "Vérifier si P(A inter B) = P(A) x P(B)",
      "statement": "On donne $P(A) = 0{,}4$, $P(B) = 0{,}5$ et $P(A \\cup B) = 0{,}7$. Les événements $A$ et $B$ sont-ils indépendants ?",
      "options": [
        "Oui, car $P(A \\cap B) = P(A) \\times P(B) = 0{,}2$",
        "Non, car $P(A \\cap B) = 0{,}7$ et $P(A) \\times P(B) = 0{,}2$",
        "Non, car $P(A) + P(B) \\neq 1$",
        "Oui, car $P(A \\cup B) = P(A) + P(B)$"
      ],
      "correctIndex": 0,
      "answer": "Oui, car $P(A \\cap B) = P(A) \\times P(B) = 0{,}2$",
      "hint1": "Retrouve $P(A \\cap B)$ à partir de $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
      "hint2": "$P(A \\cap B) = 0{,}4 + 0{,}5 - 0{,}7$. Compare ce résultat à $P(A) \\times P(B)$.",
      "solution": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ donne $P(A \\cap B) = 0{,}4 + 0{,}5 - 0{,}7 = 0{,}2$. Or $P(A) \\times P(B) = 0{,}4 \\times 0{,}5 = 0{,}2$. Comme $P(A \\cap B) = P(A) \\times P(B)$, les événements $A$ et $B$ sont indépendants."
    },
    {
      "id": "1S1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Diagnostic médical et formule de Bayes",
      "skill": "Appliquer la formule de Bayes en situation concrète",
      "statement": "Une maladie touche $1\\,\\%$ d'une population : $P(M) = 0{,}01$. Un test est positif chez $99\\,\\%$ des malades : $P_M(T) = 0{,}99$. Il est positif aussi, par erreur, chez $2\\,\\%$ des non-malades : $P_{\\overline{M}}(T) = 0{,}02$. Que vaut $P_T(M)$ ?",
      "options": [
        "Environ $33\\%$",
        "Environ $99\\%$",
        "Environ $1\\%$",
        "Environ $50\\%$"
      ],
      "correctIndex": 0,
      "answer": "Environ $33\\%$",
      "hint1": "Calcule $P(T)$ par la formule des probabilités totales (arbre : $M$ puis $T$), puis $P_T(M) = \\frac{P(M \\cap T)}{P(T)}$.",
      "hint2": "$P(M \\cap T) = 0{,}01 \\times 0{,}99 = 0{,}0099$ et $P(T) = 0{,}0099 + 0{,}99 \\times 0{,}02$.",
      "solution": "$P(T) = 0{,}01 \\times 0{,}99 + 0{,}99 \\times 0{,}02 = 0{,}0297$.\n\n$P_T(M) = \\frac{0{,}0099}{0{,}0297} = \\frac{1}{3}$, soit environ $33\\,\\%$.\n\nMalgré le test positif, cette personne a deux chances sur trois de ne pas être malade : les non-malades sont si nombreux que leurs $2\\,\\%$ de tests positifs dépassent les tests positifs des malades."
    },
    {
      "id": "1S1-5",
      "tier": 2,
      "type": "mcq",
      "title": "Cardinal et produit cartésien : deux dés",
      "skill": "Calculer une probabilité en situation d'équiprobabilité à l'aide de cardinaux",
      "statement": "On lance deux dés équilibrés à six faces. L'univers est le produit cartésien $\\Omega = E \\times E$, avec $E = \\{1 ; 2 ; 3 ; 4 ; 5 ; 6\\}$, et les issues sont équiprobables. On note $A$ l'événement « les deux résultats sont différents ». Que valent $\\text{Card}(A)$ et $P(A)$ ?",
      "options": [
        "$\\text{Card}(A) = 30$ et $P(A) = \\frac{5}{6}$",
        "$\\text{Card}(A) = 15$ et $P(A) = \\frac{5}{12}$",
        "$\\text{Card}(A) = 6$ et $P(A) = \\frac{1}{6}$",
        "$\\text{Card}(A) = 25$ et $P(A) = \\frac{25}{36}$"
      ],
      "correctIndex": 0,
      "answer": "$\\text{Card}(A) = 30$ et $P(A) = \\frac{5}{6}$",
      "hint1": "$\\text{Card}(E \\times E) = \\text{Card}(E) \\times \\text{Card}(E)$. Il est plus simple de compter les couples dont les deux résultats sont égaux : ils forment l'événement contraire $\\overline{A}$.",
      "hint2": "$\\overline{A} = \\{(1 ; 1) ; (2 ; 2) ; \\dots ; (6 ; 6)\\}$ et $A = \\Omega \\setminus \\overline{A}$, donc $\\text{Card}(A) = \\text{Card}(\\Omega) - \\text{Card}(\\overline{A})$.",
      "solution": "$\\text{Card}(\\Omega) = 6 \\times 6 = 36$. Les couples de résultats égaux sont $(1 ; 1)$, $(2 ; 2)$, $\\dots$, $(6 ; 6)$ : $\\text{Card}(\\overline{A}) = 6$. Donc $\\text{Card}(A) = 36 - 6 = 30$ et, les issues étant équiprobables, $P(A) = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)} = \\frac{30}{36} = \\frac{5}{6}$.\nPièges : compter $15$ paires sans tenir compte de l'ordre (dans $\\Omega$, les couples $(1 ; 2)$ et $(2 ; 1)$ sont deux issues distinctes) ; confondre $A$ avec son contraire ($6$ issues) ; ou compter $5 \\times 5 = 25$ couples au lieu de $6 \\times 5 = 30$ (le premier dé peut prendre $6$ valeurs, puis le second l'une des $5$ valeurs différentes de la première)."
    },
    {
      "id": "1S1-6",
      "tier": 4,
      "type": "mcq",
      "title": "Incompatibles ou indépendants ?",
      "skill": "Distinguer événements incompatibles et événements indépendants",
      "statement": "Soient $A$ et $B$ deux événements tels que $P(A) = 0{,}3$, $P(B) = 0{,}5$ et $A \\cap B = \\emptyset$. Un élève affirme : « $A$ et $B$ n'ont aucune issue commune, donc ils sont indépendants. » Que faut-il en penser ?",
      "options": [
        "C'est faux : $P(A \\cap B) = 0$, alors que $P(A) \\times P(B) = 0{,}15$. Comme $P(A \\cap B) \\neq P(A) \\times P(B)$, $A$ et $B$ ne sont pas indépendants.",
        "C'est vrai : deux événements incompatibles sont toujours indépendants.",
        "C'est vrai, car $P(A) + P(B) = 0{,}8 \\le 1$.",
        "On ne peut pas conclure sans connaître $P(A \\cup B)$."
      ],
      "correctIndex": 0,
      "answer": "C'est faux : $P(A \\cap B) = 0$, alors que $P(A) \\times P(B) = 0{,}15$. Comme $P(A \\cap B) \\neq P(A) \\times P(B)$, $A$ et $B$ ne sont pas indépendants.",
      "hint1": "Reviens à la définition : $A$ et $B$ sont indépendants si et seulement si $P(A \\cap B) = P(A) \\times P(B)$. Calcule séparément les deux membres.",
      "hint2": "Comme $A \\cap B = \\emptyset$, que vaut $P(A \\cap B)$ ? Calcule ensuite $P(A) \\times P(B)$ et compare.",
      "solution": "Comme $A \\cap B = \\emptyset$, $P(A \\cap B) = 0$. Or $P(A) \\times P(B) = 0{,}3 \\times 0{,}5 = 0{,}15 \\neq 0$. Donc $P(A \\cap B) \\neq P(A) \\times P(B)$ : $A$ et $B$ ne sont **pas** indépendants.\nIntuitivement, savoir que $A$ est réalisé apporte une information sur $B$ : $B$ ne peut alors plus se réaliser ($P_A(B) = 0 \\neq P(B)$). Incompatibles et indépendants sont deux notions différentes. La somme $P(A) + P(B)$ ne dit rien sur l'indépendance, et $P(A \\cup B) = 0{,}3 + 0{,}5 - 0 = 0{,}8$ se calcule de toute façon à partir des données."
    }
  ],
  "1S2": [
    {
      "id": "1S2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Espérance d'une variable aléatoire",
      "skill": "Calculer l'espérance E(X) = sum x_i p_i",
      "statement": "Soit $X$ prenant les valeurs $-2$ ($p = 0{,}2$), $1$ ($p = 0{,}5$) et $4$ ($p = 0{,}3$). Quelle est son espérance $E(X)$ ?",
      "options": [
        "$1{,}3$",
        "$1$",
        "$0{,}9$",
        "$2{,}1$"
      ],
      "correctIndex": 0,
      "answer": "$1{,}3$",
      "hint1": "$E(X) = \\sum x_i P(X = x_i)$.",
      "hint2": "$E(X) = (-2) \\times 0{,}2 + 1 \\times 0{,}5 + 4 \\times 0{,}3$.",
      "solution": "$E(X) = (-2)(0{,}2) + 1(0{,}5) + 4(0{,}3) = -0{,}4 + 0{,}5 + 1{,}2 = 1{,}3$."
    },
    {
      "id": "1S2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Linéarité de l'espérance",
      "skill": "Linéarité de l'espérance",
      "statement": "Une variable aléatoire $X$ vérifie $E(X) = 4$. On pose $Y = 3X - 5$. Que vaut $E(Y)$ ?",
      "options": [
        "$7$",
        "$12$",
        "$17$",
        "$-1$"
      ],
      "correctIndex": 0,
      "answer": "$7$",
      "hint1": "Par linéarité de l'espérance, $E(aX + b) = aE(X) + b$.",
      "hint2": "Ici $a = 3$ et $b = -5$.",
      "solution": "$E(Y) = 3E(X) - 5 = 3 \\times 4 - 5 = 7$."
    },
    {
      "id": "1S2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Calcul de variance par König-Huygens",
      "skill": "Utiliser V(X) = E(X^2) - (E(X))^2",
      "statement": "On donne $E(X) = 3$ et $E(X^2) = 13$. Quelle est la variance $V(X)$ ?",
      "options": [
        "$4$",
        "$10$",
        "$22$",
        "$2$"
      ],
      "correctIndex": 0,
      "answer": "$4$",
      "hint1": "Formule de König-Huygens : $V(X) = E(X^2) - [E(X)]^2$.",
      "hint2": "Ici $E(X^2) = 13$ et $E(X) = 3$ : $V(X) = 13 - 3^2$.",
      "solution": "$V(X) = E(X^2) - (E(X))^2 = 13 - 9 = 4$."
    },
    {
      "id": "1S2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Jeu équitable et mise d'un jeu de hasard",
      "skill": "Déterminer la mise pour rendre un jeu équitable",
      "statement": "On tire une carte dans un jeu de 32 cartes. On gagne 10 € si c'est un as (4 as), 5 € si c'est un roi (4 rois), et rien sinon. Quelle mise $m$ rend le jeu équitable ($E(\\text{gain net}) = 0$) ?",
      "options": [
        "$m = 1{,}875$ €",
        "$m = 2{,}50$ €",
        "$m = 1{,}50$ €",
        "$m = 3{,}00$ €"
      ],
      "correctIndex": 0,
      "answer": "$m = 1{,}875$ €",
      "hint1": "L'espérance du gain brut doit être égale à la mise : $m = E(G)$.",
      "hint2": "La probabilité de tirer un as est $\\frac{4}{32}$, de même pour un roi : $E(G) = 10 \\times \\frac{4}{32} + 5 \\times \\frac{4}{32}$.",
      "solution": "Le gain brut moyen est $10 \\times \\frac{1}{8} + 5 \\times \\frac{1}{8} = \\frac{15}{8} = 1{,}875$ €. Pour que le jeu soit équitable, la mise doit être égale à l'espérance du gain brut, soit $1{,}875$ €."
    },
    {
      "id": "1S2-5",
      "tier": 4,
      "type": "mcq",
      "title": "Une variance négative ?",
      "skill": "Contrôler un résultat par un raisonnement sur le signe",
      "statement": "Pour une variable aléatoire $X$, un élève obtient $E(X) = 3$ et $E(X^2) = 8$. Que peut-on en conclure ?",
      "options": [
        "Il a fait une erreur de calcul : la formule de König-Huygens donnerait $V(X) = 8 - 3^2 = -1 < 0$, alors qu'une variance, somme de termes $p_i\\,(x_i - E(X))^2$ positifs ou nuls, est toujours positive ou nulle.",
        "$V(X) = -1$, donc l'écart-type vaut $\\sigma(X) = -1$.",
        "$V(X) = E(X^2) - E(X) = 8 - 3 = 5$.",
        "$V(X) = -1$ : la variable $X$ prend surtout des valeurs négatives."
      ],
      "correctIndex": 0,
      "answer": "Il a fait une erreur de calcul : la formule de König-Huygens donnerait $V(X) = 8 - 3^2 = -1 < 0$, alors qu'une variance, somme de termes $p_i\\,(x_i - E(X))^2$ positifs ou nuls, est toujours positive ou nulle.",
      "hint1": "Applique la formule de König-Huygens, puis compare le résultat avec la définition $V(X) = \\sum p_i\\,(x_i - E(X))^2$ : quel est le signe de chaque terme de cette somme ?",
      "hint2": "Calcule $E(X^2) - (E(X))^2$ avec les valeurs de l'élève, puis demande-toi si une somme de termes positifs ou nuls peut avoir ce signe.",
      "solution": "D'après la formule de König-Huygens, on aurait $V(X) = E(X^2) - (E(X))^2 = 8 - 9 = -1$. Or, par définition, $V(X) = \\sum p_i\\,(x_i - E(X))^2$ est une somme de termes positifs ou nuls ($p_i \\ge 0$ et un carré est positif ou nul) : on a toujours $V(X) \\ge 0$. On aboutit à une contradiction : les deux valeurs $E(X) = 3$ et $E(X^2) = 8$ ne peuvent pas être justes ensemble, l'élève a fait une erreur.\nLes autres réponses sont fausses : un écart-type est une racine carrée, donc positif ou nul ; la formule de König-Huygens fait intervenir $(E(X))^2$ et non $E(X)$ ; une variance ne renseigne pas sur le signe des valeurs prises."
    }
  ],
  "1S3": [
    {
      "id": "1S3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Liste en compréhension",
      "skill": "Construire une liste en compréhension",
      "statement": "Qu'affiche le programme Python suivant ?\n```python\nL = [3 * k for k in range(1, 5)]\nprint(L)\n```",
      "options": [
        "« [3, 6, 9, 12] »",
        "« [0, 3, 6, 9, 12] »",
        "« [3, 6, 9, 12, 15] »",
        "« [0, 3, 6, 9] »"
      ],
      "correctIndex": 0,
      "answer": "« [3, 6, 9, 12] »",
      "hint1": "`range(1, 5)` parcourt les entiers $1$, $2$, $3$ et $4$.",
      "hint2": "Chaque élément est le triple de `k`.",
      "solution": "Pour $k = 1, 2, 3, 4$ (la borne $5$ est exclue), on calcule $3k$ : la liste est `[3, 6, 9, 12]`."
    },
    {
      "id": "1S3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Terme d'une suite récurrente",
      "skill": "Calculer un terme d'une suite avec une boucle",
      "statement": "On considère la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 3$. Qu'affiche le programme suivant ?\n```python\nu = 1\nfor k in range(4):\n    u = 2 * u + 3\nprint(u)\n```",
      "options": [
        "$61$",
        "$29$",
        "$125$",
        "$13$"
      ],
      "correctIndex": 0,
      "answer": "$61$",
      "hint1": "La boucle s'exécute $4$ fois : à la fin, `u` contient $u_4$.",
      "hint2": "$u_1 = 5$, $u_2 = 13$…",
      "solution": "$u_1 = 2 \\times 1 + 3 = 5$, $u_2 = 13$, $u_3 = 29$, $u_4 = 61$. Le programme affiche $61$."
    },
    {
      "id": "1S3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Algorithme de seuil",
      "skill": "Exécuter un algorithme de seuil",
      "statement": "Qu'affiche le programme Python suivant ?\n```python\nu = 3\nn = 0\nwhile u < 1000:\n    u = 2 * u\n    n = n + 1\nprint(n)\n```",
      "options": [
        "$9$",
        "$8$",
        "$10$",
        "$1536$"
      ],
      "correctIndex": 0,
      "answer": "$9$",
      "hint1": "Après $n$ tours, `u` vaut $3 \\times 2^n$.",
      "hint2": "Cherche le premier $n$ tel que $3 \\times 2^n \\ge 1000$.",
      "solution": "$3 \\times 2^8 = 768 < 1000$ et $3 \\times 2^9 = 1536 \\ge 1000$. La boucle s'arrête après $9$ tours : le programme affiche $9$."
    },
    {
      "id": "1S3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Simulation de deux dés",
      "skill": "Interpréter une fréquence simulée",
      "statement": "On exécute le programme suivant.\n```python\nfrom random import randint\n\ndef frequence(N):\n    c = 0\n    for i in range(N):\n        a = randint(1, 6)\n        b = randint(1, 6)\n        if a + b >= 10:\n            c = c + 1\n    return c / N\n\nprint(frequence(100000))\n```\nAutour de quelle valeur la valeur affichée fluctue-t-elle ?",
      "options": [
        "$\\frac{1}{6}$",
        "$\\frac{1}{12}$",
        "$\\frac{1}{4}$",
        "$\\frac{3}{11}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{1}{6}$",
      "hint1": "Pour $N$ grand, la fréquence est proche de la probabilité de l'événement « $a + b \\ge 10$ ».",
      "hint2": "Compte les couples $(a ; b)$ dont la somme vaut $10$, $11$ ou $12$ parmi les $36$ couples équiprobables.",
      "solution": "Somme $10$ : $3$ couples, somme $11$ : $2$ couples, somme $12$ : $1$ couple, soit $6$ couples favorables sur $36$. La probabilité vaut $\\frac{6}{36} = \\frac{1}{6}$ : d'après la loi des grands nombres, la fréquence affichée fluctue autour de $\\frac{1}{6}$."
    },
    {
      "id": "1S3-5",
      "tier": 3,
      "type": "mcq",
      "title": "Somme et ordre des instructions",
      "skill": "Calculer une somme de termes avec un accumulateur",
      "statement": "Qu'affiche le programme Python suivant ?\n```python\ns = 0\nu = 5\nfor k in range(4):\n    u = u + 2\n    s = s + u\nprint(s)\n```",
      "options": [
        "$40$",
        "$32$",
        "$44$",
        "$13$"
      ],
      "correctIndex": 0,
      "answer": "$40$",
      "hint1": "Ici, `u` est modifié **avant** d'être ajouté à `s`.",
      "hint2": "Les valeurs ajoutées sont $7$, $9$, $11$ et $13$.",
      "solution": "Au premier tour, `u` devient $7$ avant d'être ajouté : $s = 7 + 9 + 11 + 13 = 40$. La valeur initiale $5$ n'est jamais ajoutée (avec l'ordre inverse, on aurait obtenu $5 + 7 + 9 + 11 = 32$)."
    }
  ]
};

window.MATHS_WORKSHEETS_1ERE = {
  "1A1": [
    {
      "id": "1A1-fiche_td",
      "title": "Fiche Première Spé : Trinôme du second degré",
      "filename": "Fiche_1A1_Second_degre.md",
      "statement": `## Fiche d'entraînement 1A1 : Trinôme du second degré

### Exercice 1 : Équations du second degré (4 points)
Résoudre dans $\\mathbb{R}$ les équations suivantes :
1. $x^2 - 7x + 10 = 0$
2. $2x^2 + 3x + 5 = 0$
3. $4x^2 - 12x + 9 = 0$

### Exercice 2 : Inéquations et signe (4 points)
Dresser le tableau de signes et résoudre l'inéquation :
$$-3x^2 + 5x + 2 \\ge 0$$`,
      "solution": `### Correction Exercice 1
1. $\\Delta = (-7)^2 - 4(1)(10) = 49 - 40 = 9 = 3^2 > 0$. Deux racines : $x_1 = \\frac{7-3}{2} = 2$ et $x_2 = \\frac{7+3}{2} = 5$. $S = \\{2 ; 5\\}$.
2. $\\Delta = 3^2 - 4(2)(5) = 9 - 40 = -31 < 0$. Aucune racine réelle. $S = \\emptyset$.
3. $\\Delta = (-12)^2 - 4(4)(9) = 144 - 144 = 0$. Une racine double : $x_0 = -\\frac{-12}{2(4)} = \\frac{3}{2}$. $S = \\{1{,}5\\}$.

### Correction Exercice 2
Pour $-3x^2 + 5x + 2 = 0$, $\\Delta = 25 - 4(-3)(2) = 25 + 24 = 49 = 7^2$.
Racines : $x_1 = \\frac{-5 - 7}{-6} = 2$ et $x_2 = \\frac{-5 + 7}{-6} = -\\frac{1}{3}$.
Comme $a = -3 < 0$, le trinôme est du signe de $a$ à l'extérieur des racines : il est donc positif ou nul entre les racines.
$S = \\left[-\\frac{1}{3} ; 2\\right]$.`
    },
    {
      "id": "1A1-fiche_formes",
      "title": "Fiche Première Spé : Formes d'un trinôme et problèmes",
      "filename": "Fiche_1A1_Formes_Trinome.md",
      "statement": `## Fiche d'entraînement 1A1 : Choisir la forme adaptée d'un trinôme

### Exercice 1 : Trois formes d'un même trinôme (6 points)
Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = 2x^2 - 12x + 10$.
1. Montrer que pour tout réel $x$, $f(x) = 2(x - 3)^2 - 8$.
2. En déduire le tableau de variations de $f$, son extremum et, **pour aller plus loin**, les coordonnées du sommet $S$ de la parabole représentant $f$.
3. Vérifier que $1$ est racine de $f$. À l'aide du produit des racines, trouver l'autre racine, puis écrire $f(x)$ sous forme factorisée.
4. Dresser le tableau de signes de $f(x)$.

### Exercice 2 : Retrouver un trinôme (3 points)
Déterminer la fonction polynôme du second degré $g$ qui s'annule en $-2$ et en $3$ et dont la courbe passe par le point $A(0 ; 12)$. Donner sa forme développée.

### Exercice 3 : Somme et produit (4 points)
**Pour aller plus loin** : on cherche deux nombres réels dont la somme vaut $11$ et le produit vaut $28$.
1. Montrer que ces deux nombres sont solutions de l'équation $x^2 - 11x + 28 = 0$.
2. Déterminer ces deux nombres.

### Exercice 4 : Problème d'optimisation (7 points)
Un jardinier dispose de $40$ m de grillage pour clôturer un enclos rectangulaire adossé à un mur : le grillage ne couvre que trois côtés. On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur.
1. Exprimer en fonction de $x$ la longueur du côté parallèle au mur et justifier que $x \\in ]0 ; 20[$.
2. Montrer que l'aire de l'enclos, en m², est $\\mathcal{A}(x) = -2x^2 + 40x$.
3. Écrire $\\mathcal{A}(x)$ sous forme canonique et en déduire les dimensions de l'enclos d'aire maximale ainsi que cette aire.
4. Pour quelles valeurs de $x$ l'aire est-elle supérieure ou égale à $150$ m² ?`,
      "solution": `### Correction Exercice 1
1. $2(x - 3)^2 - 8 = 2(x^2 - 6x + 9) - 8 = 2x^2 - 12x + 18 - 8 = 2x^2 - 12x + 10 = f(x)$.
2. Comme $a = 2 > 0$, $f$ est décroissante sur $]-\\infty ; 3]$ et croissante sur $[3 ; +\\infty[$. Son minimum vaut $f(3) = -8$, atteint en $x = 3$ : le sommet est $S(3 ; -8)$.
3. $f(1) = 2 - 12 + 10 = 0$, donc $1$ est racine. Le produit des racines vaut $\\frac{c}{a} = \\frac{10}{2} = 5$, donc l'autre racine est $x_2 = \\frac{5}{1} = 5$. Ainsi $f(x) = 2(x - 1)(x - 5)$.
Vérification : $2(x - 1)(x - 5) = 2(x^2 - 6x + 5) = 2x^2 - 12x + 10$.
4. Un trinôme est du signe de $a$ à l'extérieur des racines :

| $x$ | $-\\infty$ | | $1$ | | $5$ | | $+\\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $f(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

### Correction Exercice 2
$g$ s'annule en $-2$ et en $3$, donc il existe un réel $a \\neq 0$ tel que $g(x) = a(x + 2)(x - 3)$.
$g(0) = 12 \\iff a \\times 2 \\times (-3) = 12 \\iff -6a = 12 \\iff a = -2$.
Donc $g(x) = -2(x + 2)(x - 3) = -2(x^2 - x - 6) = -2x^2 + 2x + 12$.

### Correction Exercice 3
1. Notons $x$ et $y$ ces deux nombres : $x + y = 11$ donc $y = 11 - x$, et $xy = 28$ donne $x(11 - x) = 28$, soit $-x^2 + 11x - 28 = 0$, c'est-à-dire $x^2 - 11x + 28 = 0$. Le même calcul vaut pour $y$.
2. $\\Delta = (-11)^2 - 4 \\times 1 \\times 28 = 121 - 112 = 9 = 3^2$. Les solutions sont $\\frac{11 - 3}{2} = 4$ et $\\frac{11 + 3}{2} = 7$.
Les deux nombres sont $4$ et $7$ : on vérifie que $4 + 7 = 11$ et $4 \\times 7 = 28$.

### Correction Exercice 4
1. Le grillage couvre deux côtés de longueur $x$ et le côté parallèle au mur, de longueur $40 - 2x$. Les longueurs sont strictement positives : $x > 0$ et $40 - 2x > 0$, soit $x < 20$. Donc $x \\in ]0 ; 20[$.
2. $\\mathcal{A}(x) = x(40 - 2x) = -2x^2 + 40x$.
3. $\\mathcal{A}(x) = -2(x^2 - 20x) = -2\\left[(x - 10)^2 - 100\\right] = -2(x - 10)^2 + 200$.
Comme $-2(x - 10)^2 \\le 0$, on a $\\mathcal{A}(x) \\le 200$, avec égalité pour $x = 10$. L'aire maximale est $200$ m², pour un enclos de $10$ m sur $40 - 20 = 20$ m (côté parallèle au mur).
4. $\\mathcal{A}(x) \\ge 150 \\iff -2x^2 + 40x - 150 \\ge 0 \\iff x^2 - 20x + 75 \\le 0$ (on a divisé par $-2 < 0$).
$\\Delta = 400 - 300 = 100$, racines $\\frac{20 - 10}{2} = 5$ et $\\frac{20 + 10}{2} = 15$. Le trinôme $x^2 - 20x + 75$ ($a = 1 > 0$) est négatif ou nul entre ses racines.
L'aire est supérieure ou égale à $150$ m² pour $x \\in [5 ; 15]$, intervalle contenu dans $]0 ; 20[$.`
    }
  ],
  "1A3": [
    {
      "id": "1A3-fiche_td",
      "title": "Fiche Première Spé : Dérivation et variations",
      "filename": "Fiche_1A3_Derivation_Variations.md",
      "statement": `## Fiche d'entraînement 1A3 : Fonction dérivée et variations

### Exercice 1 : Calculs de dérivées (5 points)
Calculer la dérivée de chacune des fonctions suivantes, dérivable sur l'intervalle indiqué :
1. $f_1(x) = 3x^3 - 5x^2 + 2x - 7$ sur $\\mathbb{R}$
2. $f_2(x) = \\frac{4}{x} + x^2$ sur $]0 ; +\\infty[$
3. $f_3(x) = (2x + 1)\\sqrt{x}$ sur $]0 ; +\\infty[$
4. $f_4(x) = \\frac{x - 1}{x + 2}$ sur $]-2 ; +\\infty[$
5. $f_5(x) = \\frac{1}{x^2 + 1}$ sur $\\mathbb{R}$

### Exercice 2 : Tangente et approximation (4 points)
Soit $f(x) = x^2 - 3x + 1$ sur $\\mathbb{R}$.
1. Calculer $f(2)$ et $f'(2)$.
2. Déterminer une équation de la tangente $T$ à la courbe de $f$ au point d'abscisse $2$.
3. En déduire une valeur approchée de $f(2{,}01)$, puis la comparer à la valeur exacte.

### Exercice 3 : Étude d'une fonction (6 points)
Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = x^3 - 3x^2 - 9x + 5$.
1. Calculer $f'(x)$ et montrer que $f'(x) = 3(x + 1)(x - 3)$.
2. Étudier le signe de $f'(x)$ et dresser le tableau de variations de $f$ (avec les valeurs des extremums locaux).
3. En déduire que pour tout $x \\in [0 ; +\\infty[$, $f(x) \\ge -22$.

### Exercice 4 : Optimisation d'un volume (5 points)
Dans une feuille carrée de $12$ cm de côté, on découpe aux quatre coins un carré de côté $x$ cm, puis on replie les bords pour obtenir une boîte sans couvercle.
1. Justifier que $x \\in ]0 ; 6[$ et que le volume de la boîte, en cm³, est $V(x) = x(12 - 2x)^2$.
2. Montrer que $V'(x) = 12(2 - x)(6 - x)$.
3. En déduire la valeur de $x$ qui rend le volume maximal, et ce volume.`,
      "solution": `### Correction Exercice 1
1. $f_1'(x) = 9x^2 - 10x + 2$.
2. $f_2'(x) = -\\frac{4}{x^2} + 2x$.
3. Produit $uv$ avec $u(x) = 2x + 1$, $u'(x) = 2$, $v(x) = \\sqrt{x}$, $v'(x) = \\frac{1}{2\\sqrt{x}}$ :
$f_3'(x) = 2\\sqrt{x} + \\frac{2x + 1}{2\\sqrt{x}} = \\frac{4x + 2x + 1}{2\\sqrt{x}} = \\frac{6x + 1}{2\\sqrt{x}}$.
4. Quotient $\\frac{u}{v}$ avec $u(x) = x - 1$, $v(x) = x + 2$, $u' = v' = 1$ :
$f_4'(x) = \\frac{1 \\times (x + 2) - (x - 1) \\times 1}{(x + 2)^2} = \\frac{3}{(x + 2)^2}$.
5. Inverse $\\frac{1}{v}$ avec $v(x) = x^2 + 1 > 0$ et $v'(x) = 2x$ : $f_5'(x) = -\\frac{v'(x)}{v(x)^2} = -\\frac{2x}{(x^2 + 1)^2}$.

### Correction Exercice 2
1. $f(2) = 4 - 6 + 1 = -1$. $f'(x) = 2x - 3$, donc $f'(2) = 1$.
2. $T : y = f'(2)(x - 2) + f(2) = 1 \\times (x - 2) - 1$, soit $y = x - 3$.
3. Près de $2$, $f(2 + h) \\approx f(2) + f'(2)h$. Avec $h = 0{,}01$ : $f(2{,}01) \\approx -1 + 0{,}01 = -0{,}99$.
Valeur exacte : $f(2{,}01) = 4{,}0401 - 6{,}03 + 1 = -0{,}9899$. L'écart est de $0{,}0001$, c'est-à-dire $h^2$.

### Correction Exercice 3
1. $f'(x) = 3x^2 - 6x - 9$ et $3(x + 1)(x - 3) = 3(x^2 - 2x - 3) = 3x^2 - 6x - 9$.
2. $f'(x)$ est un trinôme de coefficient $3 > 0$, de racines $-1$ et $3$ : positif à l'extérieur des racines.
$f(-1) = -1 - 3 + 9 + 5 = 10$ et $f(3) = 27 - 27 - 27 + 5 = -22$.

| $x$ | $-\\infty$ | | $-1$ | | $3$ | | $+\\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f$ | | croissante | $10$ | décroissante | $-22$ | croissante | |

$f$ admet un maximum local $10$ en $-1$ et un minimum local $-22$ en $3$.
3. Sur $[0 ; 3]$, $f$ est décroissante, donc $f(x) \\ge f(3) = -22$ ; sur $[3 ; +\\infty[$, $f$ est croissante, donc $f(x) \\ge f(3) = -22$. Ainsi $f(x) \\ge -22$ pour tout $x \\ge 0$.

### Correction Exercice 4
1. La longueur $12 - 2x$ du fond doit être strictement positive et $x > 0$, donc $x \\in ]0 ; 6[$. La boîte a pour fond un carré de côté $12 - 2x$ et pour hauteur $x$ : $V(x) = x(12 - 2x)^2$.
2. $V(x) = x(144 - 48x + 4x^2) = 4x^3 - 48x^2 + 144x$, donc $V'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12)$.
Or $(2 - x)(6 - x) = 12 - 8x + x^2$, donc $V'(x) = 12(2 - x)(6 - x)$.
3. Sur $]0 ; 6[$, $6 - x > 0$, donc $V'(x)$ a le signe de $2 - x$ : positif sur $]0 ; 2[$, négatif sur $]2 ; 6[$. $V$ est croissante sur $]0 ; 2]$ puis décroissante sur $[2 ; 6[$.
Le volume est maximal pour $x = 2$ cm : $V(2) = 2 \\times 8^2 = 128$ cm³.`
    }
  ],
  "1A4": [
    {
      "id": "1A4-fiche_td",
      "title": "Fiche Première Spé : La fonction exponentielle",
      "filename": "Fiche_1A4_Exponentielle.md",
      "statement": `## Fiche d'entraînement 1A4 : La fonction exponentielle

### Exercice 1 : Règles de calcul (4 points)
Écrire le plus simplement possible, pour tout réel $x$ :
1. $A = e^3 \\times e^{-5}$
2. $B = \\frac{\\left(e^{2x}\\right)^3}{e^{x - 1}}$
3. $C = e^x\\left(e^{-x} + e^x\\right)$
4. $D = \\left(e^x + e^{-x}\\right)^2 - \\left(e^x - e^{-x}\\right)^2$

### Exercice 2 : Équations et inéquations (4 points)
Résoudre dans $\\mathbb{R}$ :
1. $e^{2x - 1} = e^{x + 3}$
2. $e^{x^2} = e^{4x - 3}$
3. $e^{3x} \\le e^{x + 2}$
4. $e^{2x} - e = 0$

### Exercice 3 : Étude d'une fonction (6 points)
Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = (x - 2)e^x$.
1. Montrer que pour tout réel $x$, $f'(x) = (x - 1)e^x$.
2. Dresser le tableau de variations de $f$ et préciser son minimum.
3. Déterminer une équation de la tangente à la courbe de $f$ au point d'abscisse $0$.
4. Étudier le signe de $f(x)$ selon les valeurs de $x$.

### Exercice 4 : Élimination d'un médicament (6 points)
La concentration d'un médicament dans le sang, en mg/L, $t$ heures après l'injection, est modélisée par $C(t) = 8e^{-0{,}5t}$ pour $t \\ge 0$.
1. Quelle est la concentration au moment de l'injection ?
2. Calculer $C'(t)$ et en déduire le sens de variation de $C$.
3. Donner la concentration au bout de $2$ heures, arrondie au centième.
4. On pose $u_n = C(n)$ pour tout entier $n \\ge 0$. Montrer que $(u_n)$ est une suite géométrique dont on précisera la raison.
5. Interpréter cette raison : de quel pourcentage, arrondi à l'unité, la concentration baisse-t-elle chaque heure ?`,
      "solution": `### Correction Exercice 1
1. $A = e^{3 + (-5)} = e^{-2}$.
2. $\\left(e^{2x}\\right)^3 = e^{6x}$, donc $B = e^{6x - (x - 1)} = e^{5x + 1}$.
3. $C = e^x e^{-x} + e^x e^x = 1 + e^{2x}$.
4. Avec $(a + b)^2 - (a - b)^2 = 4ab$ : $D = 4e^x e^{-x} = 4$.

### Correction Exercice 2
La fonction exponentielle est strictement croissante sur $\\mathbb{R}$ : $e^a = e^b \\iff a = b$ et $e^a \\le e^b \\iff a \\le b$.
1. $2x - 1 = x + 3 \\iff x = 4$. $S = \\{4\\}$.
2. $x^2 = 4x - 3 \\iff x^2 - 4x + 3 = 0 \\iff (x - 1)(x - 3) = 0$. $S = \\{1 ; 3\\}$.
3. $3x \\le x + 2 \\iff 2x \\le 2 \\iff x \\le 1$. $S = ]-\\infty ; 1]$.
4. $e^{2x} = e^1 \\iff 2x = 1 \\iff x = \\frac{1}{2}$. $S = \\left\\{\\frac{1}{2}\\right\\}$.

### Correction Exercice 3
1. Produit $uv$ avec $u(x) = x - 2$, $u'(x) = 1$, $v(x) = v'(x) = e^x$ : $f'(x) = e^x + (x - 2)e^x = (x - 1)e^x$.
2. Comme $e^x > 0$, $f'(x)$ a le signe de $x - 1$. $f(1) = (1 - 2)e^1 = -e$.

| $x$ | $-\\infty$ | | $1$ | | $+\\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | $\\searrow$ | $-e$ | $\\nearrow$ | |

Le minimum de $f$ est $-e$, atteint en $x = 1$.
3. $f(0) = -2$ et $f'(0) = -1$. Tangente : $y = -1 \\times (x - 0) - 2$, soit $y = -x - 2$.
4. Comme $e^x > 0$, $f(x)$ a le signe de $x - 2$ : $f(x) < 0$ sur $]-\\infty ; 2[$, $f(2) = 0$ et $f(x) > 0$ sur $]2 ; +\\infty[$.

### Correction Exercice 4
1. $C(0) = 8e^0 = 8$ mg/L.
2. La dérivée de $t \\mapsto e^{at}$ est $t \\mapsto ae^{at}$, donc $C'(t) = 8 \\times (-0{,}5)e^{-0{,}5t} = -4e^{-0{,}5t}$. Comme $e^{-0{,}5t} > 0$, $C'(t) < 0$ : $C$ est strictement décroissante sur $[0 ; +\\infty[$.
3. $C(2) = 8e^{-1} \\approx 2{,}94$ mg/L.
4. $u_{n+1} = 8e^{-0{,}5(n + 1)} = 8e^{-0{,}5n} \\times e^{-0{,}5} = e^{-0{,}5} \\times u_n$. La suite $(u_n)$ est géométrique de raison $q = e^{-0{,}5} \\approx 0{,}61$ et de premier terme $u_0 = 8$.
5. Chaque heure, la concentration est multipliée par $e^{-0{,}5} \\approx 0{,}607$ : elle baisse d'environ $1 - 0{,}607 = 0{,}393$, soit $39$ % par heure.`
    }
  ],
  "1A6": [
    {
      "id": "1A6-fiche_td",
      "title": "Fiche Première Spé : Suites arithmétiques et géométriques",
      "filename": "Fiche_1A6_Suites_Arithmetiques_Geometriques.md",
      "statement": `## Fiche d'entraînement 1A6 : Suites arithmétiques et géométriques

### Exercice 1 : Suite arithmétique (4 points)
Soit $(u_n)$ la suite arithmétique de premier terme $u_0 = 7$ et de raison $r = -3$.
1. Exprimer $u_n$ en fonction de $n$.
2. Calculer $u_{20}$.
3. Calculer la somme $S = u_0 + u_1 + \\dots + u_{20}$.
4. Donner le sens de variation de $(u_n)$.

### Exercice 2 : Suite géométrique (4 points)
Soit $(v_n)$ une suite géométrique de raison $q > 0$ telle que $v_1 = 6$ et $v_3 = 54$.
1. Déterminer la raison $q$ et le premier terme $v_0$.
2. Exprimer $v_n$ en fonction de $n$.
3. Calculer $v_0 + v_1 + \\dots + v_5$.

### Exercice 3 : Reconnaître une suite (4 points)
Pour chacune des suites suivantes, définies pour tout $n \\in \\mathbb{N}$, dire si elle est arithmétique, géométrique ou ni l'une ni l'autre, en justifiant.
1. $a_n = 5 - 2n$
2. $w_n = 3 \\times 2^{n + 1}$
3. $t_n = n^2$

### Exercice 4 : Comparer deux placements (8 points)
On place $2\\,000$ € le 1er janvier d'une année. On note $n$ le nombre d'années écoulées.
- Placement A : intérêts composés à $3$ % par an ; on note $C_n$ le capital après $n$ années, avec $C_0 = 2\\,000$.
- Placement B : chaque année, $80$ € d'intérêts sont ajoutés au capital ; on note $D_n$ le capital après $n$ années, avec $D_0 = 2\\,000$.
1. Montrer que $(C_n)$ est géométrique et que $(D_n)$ est arithmétique ; exprimer $C_n$ et $D_n$ en fonction de $n$.
2. Calculer $C_5$, arrondi au centime.
3. On considère la fonction Python suivante :
\`\`\`python
def seuil(s):
    C = 2000
    n = 0
    while C < s:
        C = 1.03 * C
        n = n + 1
    return n
\`\`\`
Que renvoie \`seuil(3000)\` ? Interpréter ce résultat.
4. À l'aide de la calculatrice (mode tableau), déterminer à partir de combien d'années le capital du placement A dépasse celui du placement B.`,
      "solution": `### Correction Exercice 1
1. $u_n = u_0 + nr = 7 - 3n$.
2. $u_{20} = 7 - 60 = -53$.
3. La somme compte $21$ termes : $S = 21 \\times \\frac{u_0 + u_{20}}{2} = 21 \\times \\frac{7 + (-53)}{2} = 21 \\times (-23) = -483$.
4. La raison est négative, donc $(u_n)$ est strictement décroissante.

### Correction Exercice 2
1. $v_3 = v_1 \\times q^2$, donc $q^2 = \\frac{54}{6} = 9$ ; comme $q > 0$, $q = 3$. Puis $v_0 = \\frac{v_1}{q} = \\frac{6}{3} = 2$.
2. $v_n = v_0 \\times q^n = 2 \\times 3^n$.
3. $v_0 + \\dots + v_5 = v_0 \\times \\frac{1 - q^6}{1 - q} = 2 \\times \\frac{1 - 729}{1 - 3} = 2 \\times \\frac{-728}{-2} = 728$.
Vérification : $2 + 6 + 18 + 54 + 162 + 486 = 728$.

### Correction Exercice 3
1. $a_{n+1} - a_n = 5 - 2(n + 1) - (5 - 2n) = -2$ : la différence est constante, $(a_n)$ est arithmétique de raison $-2$.
2. $w_n = 6 \\times 2^n$, donc $w_{n+1} = 2 \\times w_n$ : $(w_n)$ est géométrique de raison $2$ et de premier terme $w_0 = 6$.
3. $t_0 = 0$, $t_1 = 1$, $t_2 = 4$. $t_1 - t_0 = 1 \\neq t_2 - t_1 = 3$ : la suite n'est pas arithmétique. Si elle était géométrique de raison $q$, on aurait $t_1 = q \\times t_0 = 0$, or $t_1 = 1$ : elle n'est pas géométrique.

### Correction Exercice 4
1. Augmenter de $3$ % revient à multiplier par $1{,}03$ : $C_{n+1} = 1{,}03\\,C_n$, donc $(C_n)$ est géométrique de raison $1{,}03$ et $C_n = 2\\,000 \\times 1{,}03^n$.
$D_{n+1} = D_n + 80$, donc $(D_n)$ est arithmétique de raison $80$ et $D_n = 2\\,000 + 80n$.
2. $C_5 = 2\\,000 \\times 1{,}03^5 \\approx 2\\,318{,}55$ €.
3. La fonction multiplie le capital par $1{,}03$ tant qu'il reste strictement inférieur à $s$ et compte les années. $C_{13} \\approx 2\\,937{,}07 < 3\\,000$ et $C_{14} \\approx 3\\,025{,}18 \\ge 3\\,000$, donc \`seuil(3000)\` renvoie $14$ : le capital du placement A atteint ou dépasse $3\\,000$ € pour la première fois au bout de $14$ ans.
4. $C_{19} \\approx 3\\,507{,}01 < D_{19} = 3\\,520$ et $C_{20} \\approx 3\\,612{,}22 > D_{20} = 3\\,600$. Pour $1 \\le n \\le 19$, le tableau montre $C_n < D_n$ : le placement A devient plus intéressant à partir de $20$ ans.`
    }
  ],
  "1S1": [
    {
      "id": "1S1-fiche_td",
      "title": "Fiche Première Spé : Probabilités conditionnelles et indépendance",
      "filename": "Fiche_1S1_Probabilites_Conditionnelles.md",
      "statement": `## Fiche d'entraînement 1S1 : Probabilités conditionnelles et indépendance

### Exercice 1 : Tableau croisé (5 points)
Un lycée compte $200$ élèves de première : $110$ filles et $90$ garçons. Parmi les filles, $66$ sont demi-pensionnaires ; parmi les garçons, $54$ le sont. On choisit un élève au hasard. On note $F$ « l'élève est une fille » et $D$ « l'élève est demi-pensionnaire ».
1. Compléter un tableau croisé des effectifs (filles, garçons ; demi-pensionnaires, externes).
2. Calculer $P(F)$, $P(D)$ et $P(F \\cap D)$.
3. Calculer $P_F(D)$ et $P_D(F)$.
4. Les événements $F$ et $D$ sont-ils indépendants ?

### Exercice 2 : Test de dépistage (6 points)
Une maladie touche $3$ % d'une population. Un test de dépistage est positif chez $90$ % des personnes malades et chez $4$ % des personnes non malades. On choisit une personne au hasard ; on note $M$ « la personne est malade » et $T$ « le test est positif ».
1. Construire un arbre pondéré décrivant la situation.
2. Calculer $P(M \\cap T)$.
3. Montrer que $P(T) = 0{,}065\\,8$.
4. Calculer $P_T(M)$, arrondie au millième, et interpréter.
5. Calculer $P_{\\overline{T}}(\\overline{M})$, arrondie au millième.

### Exercice 3 : Trois machines (4 points)
Une usine fabrique des pièces sur trois machines : $A$ produit $45$ % des pièces, $B$ $35$ % et $C$ $20$ %. Les proportions de pièces défectueuses sont $1$ % pour $A$, $2$ % pour $B$ et $6$ % pour $C$. On prélève une pièce au hasard ; on note $D$ « la pièce est défectueuse ».
1. Calculer $P(D)$.
2. La pièce prélevée est défectueuse. Quelle est la probabilité qu'elle provienne de la machine $C$ ? Arrondir au millième.

### Exercice 4 : Épreuves répétées (5 points)
Un archer atteint la cible avec une probabilité de $0{,}6$ à chaque tir. Il tire $3$ fois ; les tirs sont indépendants.
1. Représenter la situation par un arbre.
2. Calculer la probabilité qu'il atteigne la cible aux trois tirs.
3. Calculer la probabilité qu'il atteigne la cible exactement deux fois.
4. Calculer la probabilité qu'il atteigne la cible au moins une fois.`,
      "solution": `### Correction Exercice 1
1.

| | Filles | Garçons | Total |
| :--- | :---: | :---: | :---: |
| Demi-pensionnaires | $66$ | $54$ | $120$ |
| Externes | $44$ | $36$ | $80$ |
| Total | $110$ | $90$ | $200$ |

2. $P(F) = \\frac{110}{200} = 0{,}55$ ; $P(D) = \\frac{120}{200} = 0{,}6$ ; $P(F \\cap D) = \\frac{66}{200} = 0{,}33$.
3. $P_F(D) = \\frac{66}{110} = 0{,}6$ et $P_D(F) = \\frac{66}{120} = 0{,}55$.
4. $P(F) \\times P(D) = 0{,}55 \\times 0{,}6 = 0{,}33 = P(F \\cap D)$ : $F$ et $D$ sont indépendants. On le voit aussi avec $P_F(D) = P(D)$ : savoir que l'élève est une fille ne change pas la probabilité d'être demi-pensionnaire.

### Correction Exercice 2
1. Premier niveau : $P(M) = 0{,}03$ et $P(\\overline{M}) = 0{,}97$. Second niveau : $P_M(T) = 0{,}9$, $P_M(\\overline{T}) = 0{,}1$, $P_{\\overline{M}}(T) = 0{,}04$, $P_{\\overline{M}}(\\overline{T}) = 0{,}96$.
2. $P(M \\cap T) = P(M) \\times P_M(T) = 0{,}03 \\times 0{,}9 = 0{,}027$.
3. $(M, \\overline{M})$ est une partition de l'univers ; d'après la formule des probabilités totales :
$P(T) = 0{,}027 + 0{,}97 \\times 0{,}04 = 0{,}027 + 0{,}038\\,8 = 0{,}065\\,8$.
4. $P_T(M) = \\frac{P(M \\cap T)}{P(T)} = \\frac{0{,}027}{0{,}065\\,8} \\approx 0{,}410$. Environ $41$ % des personnes dont le test est positif sont malades, pas davantage : un test positif doit être confirmé par un autre examen.
5. $P(\\overline{T}) = 1 - 0{,}065\\,8 = 0{,}934\\,2$ et $P(\\overline{M} \\cap \\overline{T}) = 0{,}97 \\times 0{,}96 = 0{,}931\\,2$, donc $P_{\\overline{T}}(\\overline{M}) = \\frac{0{,}931\\,2}{0{,}934\\,2} \\approx 0{,}997$.

### Correction Exercice 3
1. $A$, $B$, $C$ forment une partition de l'univers ; d'après la formule des probabilités totales :
$P(D) = 0{,}45 \\times 0{,}01 + 0{,}35 \\times 0{,}02 + 0{,}2 \\times 0{,}06 = 0{,}004\\,5 + 0{,}007 + 0{,}012 = 0{,}023\\,5$.
2. $P_D(C) = \\frac{P(C \\cap D)}{P(D)} = \\frac{0{,}012}{0{,}023\\,5} = \\frac{24}{47} \\approx 0{,}511$.

### Correction Exercice 4
1. On note $S$ « la cible est atteinte » ($P(S) = 0{,}6$, $P(\\overline{S}) = 0{,}4$). L'arbre a trois niveaux et $2^3 = 8$ chemins ; à chaque nœud, les branches portent $0{,}6$ et $0{,}4$.
2. Un seul chemin $(S, S, S)$ : $0{,}6^3 = 0{,}216$.
3. Trois chemins comportent exactement deux succès : $(S, S, \\overline{S})$, $(S, \\overline{S}, S)$, $(\\overline{S}, S, S)$, chacun de probabilité $0{,}6^2 \\times 0{,}4 = 0{,}144$. La probabilité cherchée est $3 \\times 0{,}144 = 0{,}432$.
4. L'événement contraire est « aucun succès », de probabilité $0{,}4^3 = 0{,}064$. La probabilité cherchée est $1 - 0{,}064 = 0{,}936$.`
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_COURSES, window.MATHS_COURSES_1ERE);
Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_1ERE);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_1ERE);
