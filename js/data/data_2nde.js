/**
 * Données pédagogiques officielles de la classe de Seconde (Lycée Général et Technologique)
 * Conforme aux programmes officiels de l'Éducation nationale
 */

window.MATHS_COURSES_2NDE = {
  "2N1": { // cours : js/data/cours/2N1.js
    "flashcards": [
      {
        "q": "Quelle est la chaîne d'inclusion des cinq grands ensembles de nombres ?",
        "a": "$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$."
      },
      {
        "q": "À quel ensemble appartient $\\frac{3}{8}$ ?",
        "a": "$\\frac{3}{8} = 0{,}375 = \\frac{375}{1000} \\in \\mathbb{D}$ (nombre décimal)."
      },
      {
        "q": "Simplifier l'expression $\\sqrt{50}$.",
        "a": "$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$."
      },
      {
        "q": "(Pour aller plus loin) Le nombre $91$ est-il premier ?",
        "a": "Non : $91 = 7 \\times 13$."
      },
      {
        "q": "**Pour aller plus loin** : écrire $x = 0{,}272727\\dots$ sous forme de fraction irréductible.",
        "a": "$100x = 27{,}2727\\dots$ donc $100x - x = 27$, soit $99x = 27$ et $x = \\frac{27}{99} = \\frac{3}{11}$."
      },
      {
        "q": "**Pour aller plus loin** : pourquoi $\\frac{7}{40}$ est-il un nombre décimal ?",
        "a": "La fraction est irréductible et $40 = 2^3 \\times 5$ n'a que $2$ et $5$ comme facteurs premiers : $\\frac{7}{40} = 0{,}175$."
      },
      {
        "q": "Comment démontrer que $\\frac{1}{3}$ n'est pas décimal ?",
        "a": "Par l'absurde : si $\\frac{1}{3} = \\frac{a}{10^n}$, alors $10^n = 3a$ serait multiple de $3$ ; or la somme des chiffres de $10^n$ vaut $1$, contradiction."
      },
      {
        "q": "Quelle est la contraposée de « si $n$ est impair, alors $n^2$ est impair » ?",
        "a": "« Si $n^2$ est pair, alors $n$ est pair. » Elle est vraie, comme l'implication de départ."
      },
      {
        "q": "Pourquoi a-t-on $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ pour $a, b \\ge 0$ ?",
        "a": "$\\sqrt{a}\\sqrt{b}$ est positif et son carré vaut $(\\sqrt{a})^2(\\sqrt{b})^2 = ab$ : c'est donc la racine carrée de $ab$."
      }
    ]
  },

  "2N2": { // cours : js/data/cours/2N2.js
    "flashcards": [
      {
        "q": "Développer $(2x - 5)^2$.",
        "a": "$(2x - 5)^2 = 4x^2 - 20x + 25$."
      },
      {
        "q": "Factoriser $16x^2 - 49$.",
        "a": "$16x^2 - 49 = (4x - 7)(4x + 7)$."
      },
      {
        "q": "Factoriser $x^2 + 10x + 25$.",
        "a": "$x^2 + 10x + 25 = x^2 + 2 \\times x \\times 5 + 5^2 = (x + 5)^2$."
      },
      {
        "q": "Simplifier $\\frac{5^4 \\times 5^{-1}}{5^2}$.",
        "a": "$5^{4 - 1 - 2} = 5^1 = 5$."
      },
      {
        "q": "Développer et réduire $(2x + 3)(x - 4)$.",
        "a": "$2x^2 - 8x + 3x - 12 = 2x^2 - 5x - 12$."
      },
      {
        "q": "Calculer $\\frac{2}{3} \\div \\frac{4}{9}$.",
        "a": "$\\frac{2}{3} \\times \\frac{9}{4} = \\frac{18}{12} = \\frac{3}{2}$."
      },
      {
        "q": "Factoriser $5x^2 + 15x$.",
        "a": "$5x^2 + 15x = 5x(x + 3)$."
      },
      {
        "q": "Développer $-(4 - x)$.",
        "a": "$-(4 - x) = x - 4$."
      }
    ]
  },

  "2N3": { // cours : js/data/cours/2N3.js
    "flashcards": [
      {
        "q": "Que vaut $|-7{,}8|$ ?",
        "a": "$|-7{,}8| = 7{,}8$."
      },
      {
        "q": "Résoudre dans $\\mathbb{R}$ l'inéquation $|x - 5| \\le 3$.",
        "a": "$x \\in [5 - 3 ; 5 + 3] = [2 ; 8]$."
      },
      {
        "q": "Écrire sous forme d'intervalle l'ensemble des réels $x$ tels que $x > -2$.",
        "a": "$]-2 ; +\\infty[$."
      },
      {
        "q": "Résoudre dans $\\mathbb{R}$ l'équation $|x + 1| = 3$.",
        "a": "La distance entre $x$ et $-1$ vaut $3$ : $x = -4$ ou $x = 2$."
      },
      {
        "q": "Si $0 < a < 1$, comparer $a$ et $a^2$.",
        "a": "$a^2 < a$ (par exemple $0{,}5^2 = 0{,}25 < 0{,}5$)."
      },
      {
        "q": "Si $1 \\le a \\le 3$ et $-2 \\le b \\le 5$, encadrer $a + b$.",
        "a": "On additionne les inégalités : $-1 \\le a + b \\le 8$."
      },
      {
        "q": "Comparer $\\frac{12}{13}$ et $\\frac{13}{14}$ par le quotient.",
        "a": "$\\frac{12}{13} \\div \\frac{13}{14} = \\frac{168}{169} < 1$, donc $\\frac{12}{13} < \\frac{13}{14}$."
      }
    ]
  },

  "2N4": { // cours : js/data/cours/2N4.js
    "flashcards": [
      {
        "q": "Où s'annule l'expression $3x - 12$ et quel est son signe après cette valeur ?",
        "a": "Elle s'annule en $x = 4$ et elle est positive ($+$) pour $x > 4$ car $a = 3 > 0$."
      },
      {
        "q": "Quelle est la valeur interdite de $\\frac{x + 1}{2x - 8}$ ?",
        "a": "$2x - 8 = 0 \\iff x = 4$."
      },
      {
        "q": "Énoncer le théorème du produit nul.",
        "a": "Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul : $AB = 0 \\iff A = 0$ ou $B = 0$."
      },
      {
        "q": "Quel est le signe de $-2x + 6$ pour $x > 3$ ?",
        "a": "Négatif : l'expression s'annule en $3$ et $a = -2 < 0$, donc elle est négative à droite de $3$."
      },
      {
        "q": "Résoudre $3 - 2x \\ge 7$.",
        "a": "$-2x \\ge 4 \\iff x \\le -2$ (on divise par $-2 < 0$, le sens change). $S = ]-\\infty ; -2]$."
      },
      {
        "q": "Exprimer $R$ en fonction de $U$ et $I$ dans $U = RI$ ($I \\neq 0$).",
        "a": "$R = \\frac{U}{I}$."
      },
      {
        "q": "Résoudre $\\frac{x + 4}{x - 1} = 3$.",
        "a": "$x \\neq 1$ ; $x + 4 = 3x - 3 \\iff x = 3{,}5$. Comme $3{,}5 \\neq 1$, $S = \\{3{,}5\\}$."
      }
    ]
  },

  "2A1": { // cours : js/data/cours/2A1.js
    "flashcards": [
      {
        "q": "Combien d'images un réel $x$ peut-il avoir au maximum par une fonction $f$ ?",
        "a": "Une seule image (par définition même d'une fonction)."
      },
      {
        "q": "Comment résout-on graphiquement l'équation $f(x) = 2$ ?",
        "a": "On trace la droite horizontale d'équation $y = 2$ et on lit les abscisses $x$ des points d'intersection avec la courbe $\\mathcal{C}_f$."
      },
      {
        "q": "Le point $A(2 ; 5)$ appartient-il à la courbe de $f(x) = 3x - 1$ ?",
        "a": "Oui, car $f(2) = 3 \\times 2 - 1 = 5$."
      },
      {
        "q": "Quel est l'ensemble de définition de $x \\mapsto \\sqrt{x - 4}$ ?",
        "a": "$x - 4 \\ge 0 \\iff x \\ge 4$, donc $[4 ; +\\infty[$."
      },
      {
        "q": "Comment lit-on graphiquement l'image de $3$ par $f$ ?",
        "a": "On repère le point de $\\mathcal{C}_f$ d'abscisse $3$ et on lit son **ordonnée**."
      },
      {
        "q": "La fonction $f(x) = 4 - 2x$ est-elle affine ? linéaire ?",
        "a": "Affine ($m = -2$, $p = 4$) mais pas linéaire car $p \\neq 0$. Sa courbe est une droite qui passe par $(0 ; 4)$."
      }
    ]
  },

  "2A2": { // cours : js/data/cours/2A2.js
    "flashcards": [
      {
        "q": "Si $f$ est strictement décroissante et $a < b$, que peut-on dire de $f(a)$ et $f(b)$ ?",
        "a": "$f(a) > f(b)$ (l'ordre est inversé)."
      },
      {
        "q": "Où se lit le maximum d'une fonction dans un tableau de variations ?",
        "a": "Sur la ligne des valeurs de $f(x)$ : au sommet d'une flèche montante ou à une extrémité du tableau (il faut comparer ces valeurs)."
      },
      {
        "q": "Quel est le sens de variation de $f(x) = -2x + 7$ sur $\\mathbb{R}$ ?",
        "a": "Strictement décroissante, car le coefficient directeur $m = -2$ est négatif."
      },
      {
        "q": "$f$ est strictement croissante sur $[0 ; 10]$. Comparer $f(3)$ et $f(7)$.",
        "a": "$3 < 7$ et $f$ conserve l'ordre, donc $f(3) < f(7)$."
      },
      {
        "q": "Une fonction définie sur un intervalle ouvert admet-elle toujours un maximum ?",
        "a": "Non : $x \\mapsto x$ sur $]0 ; 1[$ n'a pas de maximum."
      },
      {
        "q": "Que représente $m$ pour la fonction affine $f(x) = mx + p$ ?",
        "a": "Le taux d'accroissement : $\\frac{f(b) - f(a)}{b - a} = m$ ; quand $x$ augmente de $1$, $f(x)$ varie de $m$."
      }
    ]
  },

  "2A3": { // cours : js/data/cours/2A3.js
    "flashcards": [
      {
        "q": "Pour aller plus loin : quelle symétrie présente la courbe d'une fonction paire ?",
        "a": "Une symétrie axiale par rapport à l'axe des ordonnées $(Oy)$."
      },
      {
        "q": "Quel est l'ensemble de définition de la fonction racine carrée ?",
        "a": "(Pour aller plus loin.) $[0 ; +\\infty[$ (les réels positifs ou nuls)."
      },
      {
        "q": "Résoudre $\\sqrt{x} = 5$.",
        "a": "(Pour aller plus loin.) $x = 5^2 = 25$."
      },
      {
        "q": "Pour $x \\ge 1$, ranger $x$, $x^2$ et $x^3$ dans l'ordre croissant.",
        "a": "(Pour aller plus loin.) $x \\le x^2 \\le x^3$."
      },
      {
        "q": "Résoudre $\\sqrt{x} \\ge 3$.",
        "a": "(Pour aller plus loin.) La fonction racine est croissante sur $[0 ; +\\infty[$ : $\\sqrt{x} \\ge \\sqrt{9} \\iff x \\ge 9$. $S = [9 ; +\\infty[$."
      },
      {
        "q": "Quelles sont les variations de la fonction valeur absolue ?",
        "a": "Décroissante sur $]-\\infty ; 0]$, croissante sur $[0 ; +\\infty[$, minimum $0$ en $0$."
      },
      {
        "q": "Comparer $(-5)^2$ et $(-2)^2$ à l'aide des variations.",
        "a": "La fonction carré est décroissante sur $]-\\infty ; 0]$ et $-5 < -2$, donc $(-5)^2 > (-2)^2$ ($25 > 4$)."
      }
    ]
  },

  "2G1": { // cours : js/data/cours/2G1.js
    "flashcards": [
      {
        "q": "Quelle est la formule des coordonnées du milieu d'un segment $[AB]$ ?",
        "a": "$M\\left(\\frac{x_A + x_B}{2} ; \\frac{y_A + y_B}{2}\\right)$."
      },
      {
        "q": "Calculer la distance $AB$ entre $A(1 ; 2)$ et $B(4 ; 6)$ dans un repère orthonormé.",
        "a": "$AB = \\sqrt{(4-1)^2 + (6-2)^2} = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$."
      },
      {
        "q": "Coordonnées du symétrique $A'$ de $A(2 ; -1)$ par rapport à $B(4 ; 3)$ ?",
        "a": "$x_{A'} = 2 \\times 4 - 2 = 6$ et $y_{A'} = 2 \\times 3 - (-1) = 7$ : $A'(6 ; 7)$."
      },
      {
        "q": "Qu'est-ce qu'un repère orthonormé ?",
        "a": "Un repère dont les axes sont perpendiculaires et qui a la même unité de longueur sur les deux axes ($OI = OJ = 1$)."
      },
      {
        "q": "Dans un repère orthonormé, $M(3 ; 4)$ appartient-il au cercle de centre $O$ et de rayon $5$ ?",
        "a": "Oui : $OM = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$."
      },
      {
        "q": "Dans un triangle rectangle, que vaut $\\cos^2 \\alpha + \\sin^2 \\alpha$ pour un angle aigu $\\alpha$ ?",
        "a": "$1$ (conséquence du théorème de Pythagore)."
      }
    ]
  },

  "2G2": { // cours : js/data/cours/2G2.js
    "flashcards": [
      {
        "q": "Quelle est la condition nécessaire et suffisante pour que $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x' \\\\ y' \\end{pmatrix}$ soient colinéaires ?",
        "a": "$xy' - yx' = 0$ (déterminant nul)."
      },
      {
        "q": "Énoncer la relation de Chasles pour les vecteurs.",
        "a": "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$."
      },
      {
        "q": "$\\vec{u}\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} -2 \\\\ 5 \\end{pmatrix}$. Coordonnées de $2\\vec{u} - \\vec{v}$ ?",
        "a": "$(2 \\times 3 - (-2) ; 2 \\times (-1) - 5) = (8 ; -7)$."
      },
      {
        "q": "Les vecteurs $\\vec{u}\\begin{pmatrix} 6 \\\\ -4 \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} -9 \\\\ 6 \\end{pmatrix}$ sont-ils colinéaires ?",
        "a": "Oui : $\\det(\\vec{u}, \\vec{v}) = 6 \\times 6 - (-4) \\times (-9) = 36 - 36 = 0$ (et $\\vec{v} = -1{,}5\\,\\vec{u}$)."
      },
      {
        "q": "Dans un repère orthonormé, norme de $\\vec{u}\\begin{pmatrix} -5 \\\\ 12 \\end{pmatrix}$ ?",
        "a": "$\\|\\vec{u}\\| = \\sqrt{25 + 144} = \\sqrt{169} = 13$."
      },
      {
        "q": "Quelles sont les coordonnées de $\\vec{u} = -\\vec{i} + 4\\vec{j}$ ?",
        "a": "$\\vec{u}\\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix}$."
      },
      {
        "q": "Pourquoi la proportionnalité des coordonnées entraîne-t-elle un déterminant nul ?",
        "a": "Si $x' = kx$ et $y' = ky$, alors $xy' - yx' = kxy - kxy = 0$."
      }
    ]
  },

  "2G3": { // cours : js/data/cours/2G3.js
    "flashcards": [
      {
        "q": "Quel est un vecteur directeur de la droite d'équation $3x - 2y + 7 = 0$ ?",
        "a": "$\\vec{u}\\begin{pmatrix} -(-2) \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$."
      },
      {
        "q": "À quelle condition deux droites d'équations réduites $y = mx + p$ et $y = m'x + p'$ sont-elles strictement parallèles ?",
        "a": "Elles ont le même coefficient directeur ($m = m'$) et des ordonnées à l'origine distinctes ($p \\neq p'$)."
      },
      {
        "q": "Quel est le coefficient directeur de la droite $6x + 2y - 5 = 0$ ?",
        "a": "$y = -3x + \\frac{5}{2}$, donc $m = -3$."
      },
      {
        "q": "Le point $A(1 ; 4)$ appartient-il à la droite $y = 3x + 1$ ?",
        "a": "Oui : $3 \\times 1 + 1 = 4$."
      },
      {
        "q": "(Pour aller plus loin) Combien de solutions a un système dont les deux droites associées sont strictement parallèles ?",
        "a": "Aucune : les droites n'ont pas de point commun."
      },
      {
        "q": "Donner l'équation réduite de la droite de pente $4$ passant par $A(1 ; -2)$.",
        "a": "$y = 4x + p$ avec $-2 = 4 + p$, donc $p = -6$ : $y = 4x - 6$."
      }
    ]
  },

  "2S1": { // cours : js/data/cours/2S1.js
    "flashcards": [
      {
        "q": "Quel pourcentage minimal des données se situe entre $Q_1$ et $Q_3$ ?",
        "a": "Au moins 50% des données."
      },
      {
        "q": "Comment calcule-t-on l'écart interquartile ?",
        "a": "$Q_3 - Q_1$."
      },
      {
        "q": "On ajoute 2 points à toutes les notes d'une série. Que deviennent la moyenne et l'écart type ?",
        "a": "La moyenne augmente de 2 ; l'écart type ne change pas."
      },
      {
        "q": "Quelle est la définition de l'écart type $\\sigma$ ?",
        "a": "La racine carrée de la variance, moyenne des carrés des écarts à la moyenne : $\\sigma = \\sqrt{V}$."
      },
      {
        "q": "Quelles sont les cinq valeurs représentées par un diagramme en boîte ?",
        "a": "Le minimum, $Q_1$, la médiane, $Q_3$ et le maximum."
      },
      {
        "q": "Qu'est-ce que la classe médiane d'une série regroupée en classes ?",
        "a": "La classe dans laquelle l'effectif cumulé croissant atteint ou dépasse la moitié de l'effectif total $\\frac{N}{2}$."
      },
      {
        "q": "Dans un tableau croisé, comment calcule-t-on la fréquence de $A$ parmi $B$ ?",
        "a": "$\\frac{\\text{effectif de } A \\text{ et } B}{\\text{effectif de } B}$ : c'est une fréquence conditionnelle."
      },
      {
        "q": "On supprime une valeur très élevée d'une série. Qui change le plus : la moyenne ou la médiane ?",
        "a": "La moyenne : elle est sensible aux valeurs extrêmes, la médiane beaucoup moins."
      }
    ]
  },

  "2S2": { // cours : js/data/cours/2S2.js
    "flashcards": [
      {
        "q": "Si $P(A) = 0{,}35$, quelle est la probabilité de l'événement contraire $\\overline{A}$ ?",
        "a": "$P(\\overline{A}) = 1 - 0{,}35 = 0{,}65$."
      },
      {
        "q": "Énoncer la formule reliant $P(A \\cup B)$, $P(A)$, $P(B)$ et $P(A \\cap B)$.",
        "a": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$."
      },
      {
        "q": "$A$ et $B$ sont incompatibles avec $P(A) = 0{,}4$ et $P(B) = 0{,}5$. Que vaut $P(A \\cup B)$ ?",
        "a": "$P(A \\cup B) = 0{,}4 + 0{,}5 = 0{,}9$ car $P(A \\cap B) = 0$."
      },
      {
        "q": "Deux événements incompatibles sont-ils forcément contraires ?",
        "a": "Non. Avec un dé : $\\{1\\}$ et $\\{2\\}$ sont incompatibles, mais pas contraires."
      },
      {
        "q": "On lance deux dés équilibrés. Probabilité que la somme fasse $8$ ?",
        "a": "$(2;6), (3;5), (4;4), (5;3), (6;2)$ : $\\frac{5}{36}$."
      },
      {
        "q": "Définition de $P_A(B)$ (avec $P(A) \\neq 0$) ?",
        "a": "$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ : probabilité de $B$ sachant que $A$ est réalisé."
      },
      {
        "q": "Dans un arbre, $P(A) = 0{,}4$ et $P_A(B) = 0{,}3$. Que vaut $P(A \\cap B)$ ?",
        "a": "$P(A \\cap B) = 0{,}4 \\times 0{,}3 = 0{,}12$ (règle du chemin)."
      },
      {
        "q": "Que vaut $P_A(\\overline{B})$ si $P_A(B) = 0{,}35$ ?",
        "a": "$1 - 0{,}35 = 0{,}65$ (règle des nœuds)."
      }
    ]
  },

  "2S3": { // cours : js/data/cours/2S3.js
    "flashcards": [
      {
        "q": "(Pour aller plus loin) Quelle est la formule approchée de l'intervalle de fluctuation à 95% pour un échantillon de taille $n$ et de proportion $p$ ?",
        "a": "$\\left[p - \\frac{1}{\\sqrt{n}} ; p + \\frac{1}{\\sqrt{n}}\\right]$."
      },
      {
        "q": "(Pour aller plus loin) Si on multiplie la taille d'un échantillon par 4, par combien est divisée la largeur de l'intervalle de fluctuation ?",
        "a": "Par $\\sqrt{4} = 2$ (elle est divisée par 2)."
      },
      {
        "q": "(Pour aller plus loin) Pour $n = 400$ et $p = 0{,}3$, donner l'intervalle $\\left[p - \\frac{1}{\\sqrt{n}} ; p + \\frac{1}{\\sqrt{n}}\\right]$.",
        "a": "$\\frac{1}{\\sqrt{400}} = 0{,}05$, d'où $[0{,}25 ; 0{,}35]$."
      },
      {
        "q": "Que renvoie l'instruction Python `random()` du module `random` ?",
        "a": "Un nombre décimal aléatoire de l'intervalle $[0 ; 1[$."
      },
      {
        "q": "(Pour aller plus loin) Quelle taille minimale d'échantillon donne un intervalle d'amplitude au plus $0{,}1$ ?",
        "a": "$\\frac{2}{\\sqrt{n}} \\le 0{,}1 \\iff \\sqrt{n} \\ge 20 \\iff n \\ge 400$."
      },
      {
        "q": "Énoncer la loi des grands nombres (version vulgarisée).",
        "a": "Lorsque $n$ est grand, sauf exception, la fréquence observée est proche de la probabilité."
      },
      {
        "q": "Que renvoie `randint(1, 6)` ?",
        "a": "Un entier aléatoire entre $1$ et $6$, bornes incluses (simulation d'un dé équilibré)."
      }
    ]
  },

  "2N5": { // cours : js/data/cours/2N5.js
    "flashcards": [
      {
        "q": "Quel coefficient multiplicateur correspond à une baisse de $12\\,\\%$ ?",
        "a": "$CM = 1 - 0{,}12 = 0{,}88$."
      },
      {
        "q": "Formule du taux d'évolution entre $V_D$ et $V_A$ ?",
        "a": "$t = \\frac{V_A - V_D}{V_D}$, et $CM = 1 + t = \\frac{V_A}{V_D}$."
      },
      {
        "q": "Quel est le taux global d'une hausse de $10\\,\\%$ suivie d'une hausse de $10\\,\\%$ ?",
        "a": "$CM = 1{,}1^2 = 1{,}21$ : hausse globale de $21\\,\\%$."
      },
      {
        "q": "Après une baisse de $20\\,\\%$, quelle hausse permet de revenir à la valeur initiale ?",
        "a": "$\\frac{1}{0{,}8} = 1{,}25$ : une hausse de $25\\,\\%$."
      },
      {
        "q": "$30\\,\\%$ des élèves sont internes et $40\\,\\%$ des internes sont en seconde. Quelle proportion des élèves sont des internes de seconde ?",
        "a": "$0{,}4 \\times 0{,}3 = 0{,}12$, soit $12\\,\\%$."
      },
      {
        "q": "Un prix vaut $63$ € après une hausse de $5\\,\\%$. Quel était le prix initial ?",
        "a": "$\\frac{63}{1{,}05} = 60$ €."
      },
      {
        "q": "Un taux passe de $20\\,\\%$ à $25\\,\\%$. Variation absolue et taux d'évolution ?",
        "a": "$+5$ points de pourcentage ; taux d'évolution $\\frac{25 - 20}{20} = 0{,}25$, soit $+25\\,\\%$."
      }
    ]
  },

  "2S4": { // cours : js/data/cours/2S4.js
    "flashcards": [
      {
        "q": "Quelles valeurs prend `i` dans `for i in range(2, 6):` ?",
        "a": "$2$, $3$, $4$ et $5$ (la borne $6$ est exclue)."
      },
      {
        "q": "Que valent `17 // 5` et `17 % 5` ?",
        "a": "$3$ et $2$, car $17 = 5 \\times 3 + 2$."
      },
      {
        "q": "Quand utilise-t-on une boucle `while` plutôt qu'une boucle `for` ?",
        "a": "Quand on ne connaît pas à l'avance le nombre de répétitions : on répète tant qu'une condition est vraie (recherche de seuil)."
      },
      {
        "q": "Quelle est la différence entre `return` et `print` dans une fonction ?",
        "a": "`return` renvoie une valeur réutilisable (et termine la fonction) ; `print` se contente de l'afficher à l'écran."
      },
      {
        "q": "Quel est le type de la valeur de `3 < 5` ?",
        "a": "Un booléen (`bool`) : ici `True`."
      },
      {
        "q": "Comment tester en Python qu'un entier `n` est pair ?",
        "a": "Avec la condition `n % 2 == 0` (le reste de la division par 2 est nul)."
      },
      {
        "q": "Traduire en Python « Pour $i$ allant de $1$ à $n$ ».",
        "a": "`for i in range(1, n + 1):` (la borne de droite de `range` est exclue)."
      }
    ]
  }};

window.MATHS_EXERCISES_2NDE = {
  "2N1": [
    {
      "id": "2N1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Ensemble d'appartenance",
      "skill": "Identifier les ensembles de nombres",
      "statement": "Quel est le plus petit ensemble de nombres auquel appartient le nombre $A = -\\frac{18}{6}$ ?",
      "options": [
        "$\\mathbb{N}$",
        "$\\mathbb{Z}$",
        "$\\mathbb{D}$",
        "$\\mathbb{Q}$"
      ],
      "correctIndex": 1,
      "answer": "$\\mathbb{Z}$",
      "hint1": "Simplifie d'abord la fraction.",
      "hint2": "$-\\frac{18}{6} = -3$. C'est un entier relatif négatif.",
      "solution": "$-\\frac{18}{6} = -3 \\in \\mathbb{Z}$ mais $-3 \\notin \\mathbb{N}$. Le plus petit ensemble est donc $\\mathbb{Z}$."
    },
    {
      "id": "2N1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Simplification de racines carrées",
      "skill": "Simplifier une racine carrée",
      "statement": "Écrire $\\sqrt{108}$ sous la forme $a\\sqrt{b}$, où $a$ et $b$ sont des entiers naturels et $b$ est le plus petit possible.",
      "options": [
        "$3\\sqrt{12}$",
        "$6\\sqrt{3}$",
        "$18\\sqrt{3}$",
        "$36\\sqrt{3}$"
      ],
      "correctIndex": 1,
      "answer": "$6\\sqrt{3}$",
      "hint1": "Remarque que $108 = 36 \\times 3$.",
      "hint2": "$\\sqrt{36 \\times 3} = \\sqrt{36} \\times \\sqrt{3} = 6\\sqrt{3}$.",
      "solution": "$108 = 36 \\times 3 = 6^2 \\times 3$, donc $\\sqrt{108} = 6\\sqrt{3}$."
    },
    {
      "id": "2N1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Nombres décimaux et fractions",
      "skill": "Caractériser les nombres décimaux",
      "statement": "**Pour aller plus loin** : laquelle de ces fractions représente un nombre décimal (élément de $\\mathbb{D}$) ?",
      "options": [
        "$\\frac{7}{12}$",
        "$\\frac{9}{40}$",
        "$\\frac{5}{14}$",
        "$\\frac{1}{6}$"
      ],
      "correctIndex": 1,
      "answer": "$\\frac{9}{40}$",
      "hint1": "Une fraction irréductible est décimale si son dénominateur est de la forme $2^p \\times 5^q$.",
      "hint2": "$40 = 2^3 \\times 5$, tandis que 12, 14 et 6 ont des facteurs premiers autres que 2 et 5 (3 ou 7).",
      "solution": "$40 = 2^3 \\times 5^1$. Le dénominateur ne contient que les facteurs 2 et 5. $\\frac{9}{40} = 0{,}225 \\in \\mathbb{D}$."
    },
    {
      "id": "2N1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Irrationalité et parité",
      "skill": "Raisonnement par l'absurde sur les réels",
      "statement": "On suppose par l'absurde qu'il existe deux entiers $p$ et $q$ non nuls tels que $(p/q)^2 = 2$. Que peut-on déduire immédiatement sur la parité de $p$ ?",
      "options": [
        "$p$ est obligatoirement pair",
        "$p$ est obligatoirement impair",
        "$p$ est premier",
        "$p$ est un multiple de 4"
      ],
      "correctIndex": 0,
      "answer": "$p$ est obligatoirement pair",
      "hint1": "$p^2 = 2q^2$, ce qui signifie que $p^2$ est pair.",
      "hint2": "Si le carré d'un entier est pair, alors cet entier lui-même est pair.",
      "solution": "De $p^2 = 2q^2$, on déduit que $p^2$ est divisible par 2, donc pair. Le carré d'un nombre impair étant impair, $p$ est nécessairement pair."
    }
  ],
  "2N2": [
    {
      "id": "2N2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Identité remarquable élémentaire",
      "skill": "Développer une expression avec $(a-b)^2$",
      "statement": "Développer l'expression $A(x) = (2x - 5)^2$.",
      "options": [
        "$4x^2 - 20x + 25$",
        "$4x^2 - 25$",
        "$4x^2 + 20x + 25$",
        "$2x^2 - 10x + 25$"
      ],
      "correctIndex": 0,
      "answer": "$4x^2 - 20x + 25$",
      "hint1": "$(a - b)^2 = a^2 - 2ab + b^2$ avec $a=2x$ et $b=5$.",
      "hint2": "$a^2 = 4x^2$, $2ab = 2 \\times 2x \\times 5 = 20x$, $b^2 = 25$.",
      "solution": "$(2x - 5)^2 = (2x)^2 - 2(2x)(5) + 5^2 = 4x^2 - 20x + 25$."
    },
    {
      "id": "2N2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Factorisation avec facteur commun",
      "skill": "Factoriser une somme algébrique",
      "statement": "Factoriser au maximum l'expression $B(x) = (3x + 1)(x - 4) + (3x + 1)(2x + 7)$.",
      "options": [
        "$(3x + 1)(3x + 11)$",
        "$(3x + 1)(x + 11)$",
        "$(3x + 1)(-x - 11)$",
        "$3(3x + 1)(x + 1)$"
      ],
      "correctIndex": 3,
      "answer": "$3(3x + 1)(x + 1)$",
      "hint1": "Le facteur commun évident est $(3x + 1)$.",
      "hint2": "$(3x + 1)[(x - 4) + (2x + 7)] = (3x + 1)(3x + 3) = 3(3x + 1)(x + 1)$.",
      "solution": "$B(x) = (3x + 1)[(x - 4) + (2x + 7)] = (3x + 1)(3x + 3) = 3(3x + 1)(x + 1)$."
    },
    {
      "id": "2N2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Différence de deux carrés",
      "skill": "Factoriser avec $a^2 - b^2$",
      "statement": "Factoriser complètement $C(x) = (2x - 3)^2 - (x + 4)^2$.",
      "options": [
        "$(3x + 1)(x - 7)$",
        "$(x - 7)(3x - 1)$",
        "$(3x + 1)(x + 1)$",
        "$(x - 1)(3x + 7)$"
      ],
      "correctIndex": 0,
      "answer": "$(3x + 1)(x - 7)$",
      "hint1": "Utiliser $a^2 - b^2 = (a + b)(a - b)$ avec $a = 2x-3$ et $b = x+4$.",
      "hint2": "$a+b = (2x-3)+(x+4) = 3x+1$ et $a-b = (2x-3)-(x+4) = x-7$.",
      "solution": "$a^2 - b^2 = [(2x - 3) + (x + 4)][(2x - 3) - (x + 4)] = (3x + 1)(x - 7)$."
    },
    {
      "id": "2N2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Calcul sur les puissances",
      "skill": "Règles de calcul sur les puissances",
      "statement": "Écrire $A = \\frac{6^3 \\times 2^{-2}}{3^4 \\times 9^{-1}}$ sous la forme d'un entier.",
      "options": [
        "$6$",
        "$18$",
        "$2$",
        "$\\frac{3}{2}$"
      ],
      "correctIndex": 0,
      "answer": "$6$",
      "hint1": "Écris $6 = 2 \\times 3$ et $9 = 3^2$, puis utilise $(ab)^n = a^n b^n$, $(a^n)^m = a^{nm}$, $a^n \\times a^m = a^{n+m}$ et $\\frac{a^n}{a^m} = a^{n-m}$.",
      "hint2": "Numérateur : $2^3 \\times 3^3 \\times 2^{-2}$. Dénominateur : $3^4 \\times 3^{-2}$. Regroupe les puissances de même base.",
      "solution": "Numérateur : $6^3 \\times 2^{-2} = 2^3 \\times 3^3 \\times 2^{-2} = 2 \\times 3^3$. Dénominateur : $3^4 \\times 9^{-1} = 3^4 \\times 3^{-2} = 3^2$. Donc $A = \\frac{2 \\times 3^3}{3^2} = 2 \\times 3 = 6$."
    }
  ],
  "2N3": [
    {
      "id": "2N3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Inéquation avec valeur absolue",
      "skill": "Interpréter la distance sur la droite réelle",
      "statement": "Résoudre dans $\\mathbb{R}$ l'inéquation $|x - 3| \\le 2$.",
      "options": [
        "$x \\in [1 ; 5]$",
        "$x \\in [-5 ; -1]$",
        "$x \\in ]1 ; 5[$",
        "$x \\in [2 ; 3]$"
      ],
      "correctIndex": 0,
      "answer": "$x \\in [1 ; 5]$",
      "hint1": "$|x - a| \\le r \\iff x \\in [a - r ; a + r]$.",
      "hint2": "Ici $a = 3$ et $r = 2$, d'où $[3 - 2 ; 3 + 2]$.",
      "solution": "La distance de $x$ à 3 est inférieure ou égale à 2 : $3 - 2 \\le x \\le 3 + 2 \\iff 1 \\le x \\le 5$, soit $S = [1 ; 5]$."
    },
    {
      "id": "2N3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Intersection et réunion d'intervalles",
      "skill": "Manipuler les intervalles de réels",
      "statement": "Déterminer l'intersection $I \\cap J$ où $I = ]-4 ; 3]$ et $J = [-1 ; 7[$.",
      "options": [
        "$[-1 ; 3]$",
        "$]-4 ; 7[$",
        "$]-1 ; 3[$",
        "$[3 ; 7[$"
      ],
      "correctIndex": 0,
      "answer": "$[-1 ; 3]$",
      "hint1": "L'intersection contient les réels qui appartiennent à la fois à $I$ et à $J$.",
      "hint2": "$-1 \\in I$ et $3 \\in J$, donc l'intervalle commun va de $-1$ inclus à $3$ inclus.",
      "solution": "$x \\in I \\iff -4 < x \\le 3$ et $x \\in J \\iff -1 \\le x < 7$. Les deux conditions sont satisfaites pour $-1 \\le x \\le 3$, soit $[-1 ; 3]$."
    },
    {
      "id": "2N3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Encadrement et inverse",
      "skill": "Encadrer une fonction inverse",
      "statement": "Si $x \\in [2 ; 5]$, quel est l'encadrement exact de $\\frac{1}{x}$ ?",
      "options": [
        "$\\left[\\frac{1}{5} ; \\frac{1}{2}\\right]$",
        "$\\left[\\frac{1}{2} ; \\frac{1}{5}\\right]$",
        "$[0{,}2 ; 0{,}4]$",
        "$[-5 ; -2]$"
      ],
      "correctIndex": 0,
      "answer": "$\\left[\\frac{1}{5} ; \\frac{1}{2}\\right]$",
      "hint1": "Ici $x > 0$. Diviser les deux membres d'une inégalité par un nombre strictement positif conserve son sens.",
      "hint2": "Divise $2 \\le x$ par $2x > 0$ : tu obtiens $\\frac{1}{x} \\le \\frac{1}{2}$. Fais de même avec $x \\le 5$, en divisant par $5x > 0$.",
      "solution": "Comme $x \\ge 2$, on a $2x > 0$ et $5x > 0$. En divisant $2 \\le x$ par $2x$, on obtient $\\frac{1}{x} \\le \\frac{1}{2}$ ; en divisant $x \\le 5$ par $5x$, on obtient $\\frac{1}{5} \\le \\frac{1}{x}$. Donc $\\frac{1}{5} \\le \\frac{1}{x} \\le \\frac{1}{2}$, soit $\\frac{1}{x} \\in \\left[\\frac{1}{5} ; \\frac{1}{2}\\right]$. Ce résultat sera repris au chapitre 2A3 : la fonction inverse est strictement décroissante sur $]0 ; +\\infty[$."
    },
    {
      "id": "2N3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Inéquation et distance",
      "skill": "Inéquation du type |x - a| < r",
      "statement": "Résoudre dans $\\mathbb{R}$ l'inéquation $|x + 2| < 3$.",
      "options": [
        "$x \\in ]-5 ; 1[$",
        "$x \\in ]-1 ; 5[$",
        "$x \\in [-5 ; 1]$",
        "$x \\in ]-\\infty ; 1[$"
      ],
      "correctIndex": 0,
      "answer": "$x \\in ]-5 ; 1[$",
      "hint1": "$|x + 2| = |x - (-2)|$ est la distance entre $x$ et $-2$.",
      "hint2": "On cherche les réels à une distance strictement inférieure à $3$ de $-2$ : entre $-2 - 3$ et $-2 + 3$, bornes exclues.",
      "solution": "$|x + 2| < 3 \\iff -2 - 3 < x < -2 + 3 \\iff -5 < x < 1$. Les bornes sont exclues car l'inégalité est stricte : $S = ]-5 ; 1[$."
    }
  ],
  "2N4": [
    {
      "id": "2N4-1",
      "tier": 1,
      "type": "mcq",
      "title": "Résolution d'équation du premier degré",
      "skill": "Résoudre une équation linéaire $ax+b = cx+d$",
      "statement": "Résoudre dans $\\mathbb{R}$ l'équation $4x - 7 = 2x + 9$.",
      "options": [
        "$x = 8$",
        "$x = 1$",
        "$x = 16$",
        "$x = -8$"
      ],
      "correctIndex": 0,
      "answer": "$x = 8$",
      "hint1": "Regroupe les termes en $x$ à gauche et les constantes à droite.",
      "hint2": "$4x - 2x = 9 + 7 \\implies 2x = 16$.",
      "solution": "$4x - 2x = 9 + 7 \\iff 2x = 16 \\iff x = 8$."
    },
    {
      "id": "2N4-2",
      "tier": 2,
      "type": "mcq",
      "title": "Équation produit-nul",
      "skill": "Résoudre $(ax+b)(cx+d) = 0$",
      "statement": "Quelles sont les solutions de $(2x - 3)(5 - x) = 0$ ?",
      "options": [
        "$S = \\left\\{\\frac{3}{2} ; 5\\right\\}$",
        "$S = \\left\\{-\\frac{3}{2} ; 5\\right\\}$",
        "$S = \\{3 ; 5\\}$",
        "$S = \\left\\{\\frac{2}{3} ; -5\\right\\}$"
      ],
      "correctIndex": 0,
      "answer": "$S = \\left\\{\\frac{3}{2} ; 5\\right\\}$",
      "hint1": "Un produit est nul si et seulement si au moins un des facteurs est nul.",
      "hint2": "$2x - 3 = 0 \\implies x = 3/2$ ; $5 - x = 0 \\implies x = 5$.",
      "solution": "$2x - 3 = 0 \\iff x = \\frac{3}{2}$ ou $5 - x = 0 \\iff x = 5$. $S = \\{3/2 ; 5\\}$."
    },
    {
      "id": "2N4-3",
      "tier": 3,
      "type": "mcq",
      "title": "Tableau de signes d'un produit",
      "skill": "Résoudre une inéquation produit",
      "statement": "Résoudre dans $\\mathbb{R}$ l'inéquation $(3 - x)(2x + 4) \\ge 0$.",
      "options": [
        "$x \\in [-2 ; 3]$",
        "$x \\in ]-\\infty ; -2] \\cup [3 ; +\\infty[$",
        "$x \\in [-3 ; 2]$",
        "$x \\in ]-2 ; 3[$"
      ],
      "correctIndex": 0,
      "answer": "$x \\in [-2 ; 3]$",
      "hint1": "Cherche les valeurs qui annulent chaque facteur : $3 - x = 0$ et $2x + 4 = 0$.",
      "hint2": "Dans un tableau de signes : $3 - x$ est positif avant $3$, $2x + 4$ est positif après $-2$. Le produit est positif là où les deux facteurs ont le même signe.",
      "solution": "Les zéros sont $-2$ et $3$. Pour $x < -2$ : $(+)(-) = -$. Pour $-2 \\le x \\le 3$ : $(+)(+) = +$. Pour $x > 3$ : $(-)(+) = -$. Donc $S = [-2 ; 3]$."
    },
    {
      "id": "2N4-4",
      "tier": 4,
      "type": "mcq",
      "title": "Inéquation quotient et valeur interdite",
      "skill": "Résoudre une inéquation quotient",
      "statement": "Résoudre dans $\\mathbb{R}$ : $\\frac{2x - 6}{x + 1} \\le 0$.",
      "options": [
        "$x \\in ]-1 ; 3]$",
        "$x \\in [-1 ; 3]$",
        "$x \\in ]-\\infty ; -1[ \\cup [3 ; +\\infty[$",
        "$x \\in ]-1 ; 3[$"
      ],
      "correctIndex": 0,
      "answer": "$x \\in ]-1 ; 3]$",
      "hint1": "Attention à la valeur interdite qui annule le dénominateur : $x = -1$.",
      "hint2": "$x = -1$ doit être exclu (crochet ouvert). Le numérateur s'annule en $x = 3$ (crochet fermé).",
      "solution": "Valeur interdite : $x = -1$. Numérateur nul pour $x = 3$. Le quotient est négatif pour $x \\in ]-1 ; 3]$."
    }
  ],
  "2A1": [
    {
      "id": "2A1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Calcul d'image par une fonction",
      "skill": "Évaluer une fonction en un point",
      "statement": "Soit $f(x) = 3x^2 - 4x + 1$. Quelle est l'image de $-2$ par $f$ ?",
      "options": [
        "$21$",
        "$5$",
        "$-3$",
        "$17$"
      ],
      "correctIndex": 0,
      "answer": "$21$",
      "hint1": "Remplace $x$ par $(-2)$ dans l'expression.",
      "hint2": "$3(-2)^2 - 4(-2) + 1 = 3(4) + 8 + 1$.",
      "solution": "$f(-2) = 3(-2)^2 - 4(-2) + 1 = 12 + 8 + 1 = 21$."
    },
    {
      "id": "2A1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Détermination des antécédents",
      "skill": "Résoudre $f(x) = k$",
      "statement": "Quels sont les antécédents de $5$ par la fonction $g(x) = x^2 + 1$ ?",
      "options": [
        "$-2$ et $2$",
        "Seulement $2$",
        "$\\sqrt{6}$",
        "Aucun antécédent"
      ],
      "correctIndex": 0,
      "answer": "$-2$ et $2$",
      "hint1": "Résoudre $g(x) = 5 \\iff x^2 + 1 = 5$.",
      "hint2": "$x^2 = 4 \\iff x = 2$ ou $x = -2$.",
      "solution": "$x^2 + 1 = 5 \\iff x^2 = 4 \\iff x = 2$ ou $x = -2$."
    },
    {
      "id": "2A1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Ensemble de définition avec radical et quotient",
      "skill": "Déterminer le domaine de validité d'une fonction",
      "statement": "Quel est l'ensemble de définition de $h(x) = \\frac{\\sqrt{x - 3}}{x - 7}$ ?",
      "options": [
        "$[3 ; 7[ \\cup ]7 ; +\\infty[$",
        "$[3 ; +\\infty[$",
        "$]3 ; 7[ \\cup ]7 ; +\\infty[$",
        "$[0 ; +\\infty[ \\setminus \\{7\\}$"
      ],
      "correctIndex": 0,
      "answer": "$[3 ; 7[ \\cup ]7 ; +\\infty[$",
      "hint1": "Deux contraintes : l'expression sous la racine doit être positive ou nulle, et le dénominateur non nul.",
      "hint2": "$x - 3 \\ge 0 \\implies x \\ge 3$ et $x - 7 \\ne 0 \\implies x \\ne 7$.",
      "solution": "Condition racine : $x \\ge 3$. Condition quotient : $x \\ne 7$. D'où $D_h = [3 ; 7[ \\cup ]7 ; +\\infty[$."
    },
    {
      "id": "2A1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Appartenance d'un point à une courbe",
      "skill": "Exploiter une équation de courbe",
      "statement": "Soit $f(x) = x^2 - 3x$ et $\\mathcal{C}_f$ sa courbe représentative. Lequel de ces points appartient à $\\mathcal{C}_f$ ?",
      "options": [
        "$A(-2 ; 10)$",
        "$B(-2 ; -2)$",
        "$C(3 ; 9)$",
        "$D(1 ; 2)$"
      ],
      "correctIndex": 0,
      "answer": "$A(-2 ; 10)$",
      "hint1": "$M(a ; b) \\in \\mathcal{C}_f \\iff f(a) = b$ : calcule $f$ en l'abscisse de chaque point.",
      "hint2": "$f(-2) = (-2)^2 - 3 \\times (-2)$, $f(3) = 9 - 9$ et $f(1) = 1 - 3$.",
      "solution": "$f(-2) = 4 + 6 = 10$ : $A \\in \\mathcal{C}_f$ (et donc $B \\notin \\mathcal{C}_f$). $f(3) = 0 \\neq 9$ et $f(1) = -2 \\neq 2$ : $C$ et $D$ n'appartiennent pas à la courbe."
    }
  ],
  "2A2": [
    {
      "id": "2A2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Sens de variation d'une fonction affine",
      "skill": "Interpréter le coefficient directeur",
      "statement": "Quel est le sens de variation de la fonction affine $f(x) = -3x + 8$ sur $\\mathbb{R}$ ?",
      "options": [
        "Strictement décroissante",
        "Strictement croissante",
        "Constante",
        "D'abord croissante puis décroissante"
      ],
      "correctIndex": 0,
      "answer": "Strictement décroissante",
      "hint1": "Le coefficient directeur est $m = -3$.",
      "hint2": "Comme $m < 0$, la fonction est strictement décroissante.",
      "solution": "$m = -3 < 0$, donc la fonction est strictement décroissante sur $\\mathbb{R}$."
    },
    {
      "id": "2A2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Lire un extremum dans un tableau de variations",
      "skill": "Lire un tableau de variations",
      "statement": "Une fonction $f$ est définie sur $[-3 ; 5]$. Elle est croissante sur $[-3 ; 1]$ avec $f(-3) = -2$ et $f(1) = 4$, puis décroissante sur $[1 ; 5]$ avec $f(5) = 0$.\nQuel est le maximum de $f$ sur $[-3 ; 5]$ ?",
      "options": [
        "$4$, atteint en $x = 1$",
        "$1$, atteint en $x = 4$",
        "$5$, atteint en $x = 0$",
        "$0$, atteint en $x = 5$"
      ],
      "correctIndex": 0,
      "answer": "$4$, atteint en $x = 1$",
      "hint1": "Dresse le tableau de variations : la fonction « monte » jusqu'en $x = 1$ puis « descend ».",
      "hint2": "Le maximum est une valeur de $f(x)$ (une ordonnée), atteinte en une valeur de $x$.",
      "solution": "Sur $[-3 ; 1]$, $f$ croît de $-2$ à $4$ ; sur $[1 ; 5]$, elle décroît de $4$ à $0$. Donc pour tout $x \\in [-3 ; 5]$, $f(x) \\le f(1) = 4$.\nLe maximum de $f$ est $4$, atteint en $x = 1$ (et le minimum est $-2$, atteint en $x = -3$).\nErreur fréquente : confondre le maximum ($4$, une image) et l'endroit où il est atteint ($x = 1$)."
    },
    {
      "id": "2A2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Comparer des images grâce au sens de variation",
      "skill": "Utiliser la monotonie pour comparer des images",
      "statement": "La fonction $f$ est strictement décroissante sur $[0 ; 10]$. Sans autre information, comment se comparent $f(2{,}7)$ et $f(3{,}1)$ ?",
      "options": [
        "$f(2{,}7) > f(3{,}1)$",
        "$f(2{,}7) < f(3{,}1)$",
        "$f(2{,}7) = f(3{,}1)$",
        "On ne peut pas les comparer"
      ],
      "correctIndex": 0,
      "answer": "$f(2{,}7) > f(3{,}1)$",
      "hint1": "Une fonction strictement décroissante « renverse » l'ordre : si $a < b$ alors $f(a) > f(b)$.",
      "hint2": "$2{,}7$ et $3{,}1$ appartiennent tous deux à $[0 ; 10]$ et $2{,}7 < 3{,}1$.",
      "solution": "$2{,}7$ et $3{,}1$ appartiennent à $[0 ; 10]$, intervalle sur lequel $f$ est strictement décroissante.\nComme $2{,}7 < 3{,}1$, on en déduit $f(2{,}7) > f(3{,}1)$ : une fonction décroissante change l'ordre.\n(Pour une fonction croissante, l'ordre serait conservé.)"
    },
    {
      "id": "2A2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Maximum d'une fonction écrite avec un carré",
      "skill": "Démontrer qu'un réel est un maximum",
      "statement": "On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = 5 - 2(x - 3)^2$. Que peut-on affirmer ?",
      "options": [
        "$f$ admet un maximum égal à $5$, atteint en $x = 3$",
        "$f$ admet un maximum égal à $3$, atteint en $x = 5$",
        "$f$ admet un minimum égal à $5$, atteint en $x = 3$",
        "$f$ n'admet ni maximum ni minimum"
      ],
      "correctIndex": 0,
      "answer": "$f$ admet un maximum égal à $5$, atteint en $x = 3$",
      "hint1": "Un carré est toujours positif : $(x - 3)^2 \\ge 0$ pour tout réel $x$.",
      "hint2": "Multiplie par $-2$ (l'inégalité change de sens), puis ajoute $5$.",
      "solution": "Pour tout réel $x$ : $(x - 3)^2 \\ge 0$, donc $-2(x - 3)^2 \\le 0$, donc $f(x) = 5 - 2(x - 3)^2 \\le 5$.\nDe plus $f(3) = 5 - 0 = 5$. Ainsi, pour tout $x$, $f(x) \\le f(3)$ : $f$ admet un **maximum égal à 5, atteint en $x = 3$**.\n$f$ n'a pas de minimum : $f(x)$ prend des valeurs aussi négatives que l'on veut quand $x$ s'éloigne de $3$."
    }
  ],
  "2A3": [
    {
      "id": "2A3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Ordre et fonction carré",
      "skill": "Comparer des carrés de nombres de même signe",
      "statement": "Sachant que $-5 < x < -2$, quel est l'encadrement de $x^2$ ?",
      "options": [
        "$4 < x^2 < 25$",
        "$25 < x^2 < 4$",
        "$-25 < x^2 < -4$",
        "$0 \\le x^2 < 25$"
      ],
      "correctIndex": 0,
      "answer": "$4 < x^2 < 25$",
      "hint1": "La fonction carré est strictement décroissante sur $]-\\infty ; 0]$.",
      "hint2": "$-5 < x < -2 \\implies (-2)^2 < x^2 < (-5)^2$, soit $4 < x^2 < 25$.",
      "solution": "La fonction carré inverse l'ordre pour les réels négatifs : $(-2)^2 = 4 < x^2 < (-5)^2 = 25$."
    },
    {
      "id": "2A3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Fonction racine carrée et comparaison",
      "skill": "Appliquer la croissance de la racine carrée",
      "statement": "Classer dans l'ordre croissant : $\\sqrt{7}$, $\\sqrt{5}$ et $2$.",
      "options": [
        "$2 < \\sqrt{5} < \\sqrt{7}$",
        "$\\sqrt{5} < 2 < \\sqrt{7}$",
        "$2 < \\sqrt{7} < \\sqrt{5}$",
        "$\\sqrt{7} < \\sqrt{5} < 2$"
      ],
      "correctIndex": 0,
      "answer": "$2 < \\sqrt{5} < \\sqrt{7}$",
      "hint1": "Écris 2 sous forme de racine carrée : $2 = \\sqrt{4}$.",
      "hint2": "Des nombres positifs sont rangés dans le même ordre que leurs carrés : $4 < 5 < 7$, donc $\\sqrt{4} < \\sqrt{5} < \\sqrt{7}$.",
      "solution": "$2 = \\sqrt{4}$. Des nombres positifs sont rangés dans le même ordre que leurs carrés : $4 < 5 < 7 \\implies 2 < \\sqrt{5} < \\sqrt{7}$."
    },
    {
      "id": "2A3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Position relative de $x, x^2, x^3$",
      "skill": "Comparer $x, x^2, x^3$ selon l'intervalle",
      "statement": "**Pour aller plus loin** : pour $x \\in ]0 ; 1[$, quel est le rangement correct ?",
      "options": [
        "$x^3 < x^2 < x$",
        "$x < x^2 < x^3$",
        "$x^2 < x^3 < x$",
        "$x^2 < x < x^3$"
      ],
      "correctIndex": 0,
      "answer": "$x^3 < x^2 < x$",
      "hint1": "Teste avec $x = 0{,}5$ : $x^2 = 0{,}25$ et $x^3 = 0{,}125$.",
      "hint2": "Pour tout $x \\in ]0 ; 1[$, multiplier par $x$ diminue la valeur.",
      "solution": "Sur $]0 ; 1[$, on a $x^3 < x^2 < x$. (À l'inverse, sur $]1 ; +\\infty[$, on a $x < x^2 < x^3$)."
    },
    {
      "id": "2A3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Fonction inverse et encadrement contenant 0",
      "skill": "Analyser les variations de l'inverse sur deux intervalles",
      "statement": "Si $x \\in [-3 ; 4] \\setminus \\{0\\}$, quel est l'ensemble des valeurs prises par $\\frac{1}{x}$ ?",
      "options": [
        "$\\left]-\\infty ; -\\frac{1}{3}\\right] \\cup \\left[\\frac{1}{4} ; +\\infty\\right[$",
        "$\\left[-\\frac{1}{3} ; \\frac{1}{4}\\right]$",
        "$]-\\infty ; +\\infty[$",
        "$[-3 ; 4]$"
      ],
      "correctIndex": 0,
      "answer": "$\\left]-\\infty ; -\\frac{1}{3}\\right] \\cup \\left[\\frac{1}{4} ; +\\infty\\right[$",
      "hint1": "Sépare en deux intervalles : $[-3 ; 0[$ et $]0 ; 4]$.",
      "hint2": "Pour $x \\in [-3 ; 0[$, $1/x \\le -1/3$. Pour $x \\in ]0 ; 4]$, $1/x \\ge 1/4$.",
      "solution": "Pour $x \\in [-3 ; 0[$, $1/x \\in ]-\\infty ; -1/3]$. Pour $x \\in ]0 ; 4]$, $1/x \\in [1/4 ; +\\infty[$. L'image est donc $]-\\infty ; -1/3] \\cup [1/4 ; +\\infty[$."
    }
  ],
  "2G1": [
    {
      "id": "2G1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Coordonnées du milieu",
      "skill": "Calculer les coordonnées d'un milieu dans un repère",
      "statement": "Dans un repère, on donne $A(2 ; -4)$ et $B(6 ; 8)$. Quelles sont les coordonnées du milieu $M$ du segment $[AB]$ ?",
      "options": [
        "$M(4 ; 2)$",
        "$M(8 ; 4)$",
        "$M(2 ; 6)$",
        "$M(4 ; 6)$"
      ],
      "correctIndex": 0,
      "answer": "$M(4 ; 2)$",
      "hint1": "$x_M = \\frac{x_A + x_B}{2}$ et $y_M = \\frac{y_A + y_B}{2}$.",
      "hint2": "$x_M = \\frac{2+6}{2} = 4$ et $y_M = \\frac{-4+8}{2} = 2$.",
      "solution": "$M\\left(\\frac{2+6}{2} ; \\frac{-4+8}{2}\\right) = M(4 ; 2)$."
    },
    {
      "id": "2G1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Distance entre deux points",
      "skill": "Calculer une distance dans un repère orthonormé",
      "statement": "Dans un repère orthonormé, on donne $E(-1 ; 3)$ et $F(2 ; -1)$. Quelle est la longueur $EF$ ?",
      "options": [
        "$5$",
        "$\\sqrt{7}$",
        "$25$",
        "$\\sqrt{13}$"
      ],
      "correctIndex": 0,
      "answer": "$5$",
      "hint1": "$EF = \\sqrt{(x_F - x_E)^2 + (y_F - y_E)^2}$.",
      "hint2": "$(2 - (-1))^2 + (-1 - 3)^2 = 3^2 + (-4)^2 = 9 + 16 = 25$.",
      "solution": "$EF = \\sqrt{(2 - (-1))^2 + (-1 - 3)^2} = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$."
    },
    {
      "id": "2G1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Nature d'un triangle par les longueurs",
      "skill": "Appliquer la réciproque de Pythagore dans un repère",
      "statement": "Dans un repère orthonormé, on donne $A(1 ; 2)$, $B(4 ; 6)$ et $C(-3 ; 5)$. Quelle est la nature exacte du triangle $ABC$ ?",
      "options": [
        "Rectangle isocèle en $A$",
        "Rectangle en $B$",
        "Équilatéral",
        "Isocèle non rectangle"
      ],
      "correctIndex": 0,
      "answer": "Rectangle isocèle en $A$",
      "hint1": "Calcule $AB^2$, $AC^2$ et $BC^2$.",
      "hint2": "$AB^2 = 3^2 + 4^2 = 25$, $AC^2 = (-4)^2 + 3^2 = 25$, $BC^2 = (-7)^2 + (-1)^2 = 50$.",
      "solution": "$AB^2 = 25$, $AC^2 = 25$ et $BC^2 = 50$. Comme $AB^2 + AC^2 = 50 = BC^2$, le triangle est rectangle (et isocèle) en $A$."
    },
    {
      "id": "2G1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Quatrième sommet d'un parallélogramme",
      "skill": "Caractériser un parallélogramme par les milieux des diagonales",
      "statement": "Soit $A(1 ; 3)$, $B(4 ; 5)$ et $C(2 ; 8)$. Quelles sont les coordonnées du point $D$ pour que $ABCD$ soit un parallélogramme ?",
      "options": [
        "$D(-1 ; 6)$",
        "$D(5 ; 10)$",
        "$D(3 ; 6)$",
        "$D(1 ; 10)$"
      ],
      "correctIndex": 0,
      "answer": "$D(-1 ; 6)$",
      "hint1": "$ABCD$ est un parallélogramme $\\iff [AC]$ et $[BD]$ ont le même milieu.",
      "hint2": "$x_A + x_C = x_B + x_D \\implies 1 + 2 = 4 + x_D \\implies x_D = -1$. De même $y_D = 3+8-5 = 6$.",
      "solution": "Les diagonales $[AC]$ et $[BD]$ ont le même milieu : $x_D = x_A + x_C - x_B = 1 + 2 - 4 = -1$ et $y_D = y_A + y_C - y_B = 3 + 8 - 5 = 6$. D'où $D(-1 ; 6)$."
    }
  ],
  "2G2": [
    {
      "id": "2G2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Coordonnées d'un vecteur",
      "skill": "Calculer les coordonnées du vecteur AB",
      "statement": "Soit $A(3 ; -2)$ et $B(-1 ; 5)$. Quelles sont les coordonnées de $\\overrightarrow{AB}$ ?",
      "options": [
        "$\\overrightarrow{AB}\\begin{pmatrix} -4 \\\\ 7 \\end{pmatrix}$",
        "$\\overrightarrow{AB}\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$",
        "$\\overrightarrow{AB}\\begin{pmatrix} 4 \\\\ -7 \\end{pmatrix}$",
        "$\\overrightarrow{AB}\\begin{pmatrix} -4 \\\\ 3 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\overrightarrow{AB}\\begin{pmatrix} -4 \\\\ 7 \\end{pmatrix}$",
      "hint1": "$\\overrightarrow{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}$.",
      "hint2": "$x_B - x_A = -1 - 3 = -4$ et $y_B - y_A = 5 - (-2) = 7$.",
      "solution": "$\\overrightarrow{AB}\\begin{pmatrix} -1 - 3 \\\\ 5 - (-2) \\end{pmatrix} = \\overrightarrow{AB}\\begin{pmatrix} -4 \\\\ 7 \\end{pmatrix}$."
    },
    {
      "id": "2G2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Colinéarité de deux vecteurs",
      "skill": "Appliquer la condition de colinéarité $xy' - x'y = 0$",
      "statement": "Les vecteurs $\\vec{u}\\begin{pmatrix} 4 \\\\ -6 \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} k \\\\ 9 \\end{pmatrix}$ sont colinéaires. Quelle est la valeur de $k$ ?",
      "options": [
        "$k = -6$",
        "$k = 6$",
        "$k = -4$",
        "$k = 13{,}5$"
      ],
      "correctIndex": 0,
      "answer": "$k = -6$",
      "hint1": "Condition de colinéarité : $x y' - x' y = 0$.",
      "hint2": "$4 \\times 9 - (-6) \\times k = 0 \\iff 36 + 6k = 0$.",
      "solution": "$4(9) - (-6)(k) = 0 \\iff 36 + 6k = 0 \\iff 6k = -36 \\iff k = -6$."
    },
    {
      "id": "2G2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Combinaison linéaire de vecteurs",
      "skill": "Calculer les coordonnées de a.u + b.v",
      "statement": "On donne $\\vec{u}\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} -3 \\\\ 4 \\end{pmatrix}$. Quelles sont les coordonnées du vecteur $\\vec{w} = 3\\vec{u} - 2\\vec{v}$ ?",
      "options": [
        "$\\vec{w}\\begin{pmatrix} 12 \\\\ -11 \\end{pmatrix}$",
        "$\\vec{w}\\begin{pmatrix} 0 \\\\ 5 \\end{pmatrix}$",
        "$\\vec{w}\\begin{pmatrix} 12 \\\\ 5 \\end{pmatrix}$",
        "$\\vec{w}\\begin{pmatrix} -12 \\\\ 11 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\vec{w}\\begin{pmatrix} 12 \\\\ -11 \\end{pmatrix}$",
      "hint1": "$x_w = 3(2) - 2(-3)$ et $y_w = 3(-1) - 2(4)$.",
      "hint2": "$x_w = 6 + 6 = 12$ et $y_w = -3 - 8 = -11$.",
      "solution": "$\\vec{w}\\begin{pmatrix} 3 \\times 2 - 2(-3) \\\\ 3(-1) - 2(4) \\end{pmatrix} = \\vec{w}\\begin{pmatrix} 6 + 6 \\\\ -3 - 8 \\end{pmatrix} = \\vec{w}\\begin{pmatrix} 12 \\\\ -11 \\end{pmatrix}$."
    },
    {
      "id": "2G2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Alignement de trois points",
      "skill": "Démontrer l'alignement de points via la colinéarité",
      "statement": "Soit $A(-2 ; 1)$, $B(2 ; 3)$ et $C(8 ; y)$. Pour quelle valeur de $y$ les points $A, B$ et $C$ sont-ils alignés ?",
      "options": [
        "$y = 6$",
        "$y = 5$",
        "$y = 7$",
        "$y = 4$"
      ],
      "correctIndex": 0,
      "answer": "$y = 6$",
      "hint1": "$A, B, C$ alignés $\\iff \\overrightarrow{AB}$ et $\\overrightarrow{AC}$ colinéaires.",
      "hint2": "$\\overrightarrow{AB}\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 10 \\\\ y - 1 \\end{pmatrix}$. On applique $xy' - x'y = 0$.",
      "solution": "$\\overrightarrow{AB}\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 10 \\\\ y - 1 \\end{pmatrix}$. Colinéarité : $4(y - 1) - 2(10) = 0 \\iff 4y - 4 - 20 = 0 \\iff 4y = 24 \\iff y = 6$."
    },
    {
      "id": "2G2-5",
      "tier": 2,
      "type": "mcq",
      "title": "Relation de Chasles",
      "skill": "Simplifier une somme de vecteurs avec la relation de Chasles",
      "statement": "Simplifier la somme $\\overrightarrow{AB} + \\overrightarrow{CA}$.",
      "options": [
        "$\\overrightarrow{CB}$",
        "$\\overrightarrow{BC}$",
        "$\\overrightarrow{AC}$",
        "$\\vec{0}$"
      ],
      "correctIndex": 0,
      "answer": "$\\overrightarrow{CB}$",
      "hint1": "La relation de Chasles s'applique quand l'extrémité d'un vecteur est l'origine du suivant. L'ordre d'une somme ne compte pas.",
      "hint2": "Écris la somme sous la forme $\\overrightarrow{CA} + \\overrightarrow{AB}$ : le point $A$ est l'extrémité du premier vecteur et l'origine du second.",
      "solution": "$\\overrightarrow{AB} + \\overrightarrow{CA} = \\overrightarrow{CA} + \\overrightarrow{AB} = \\overrightarrow{CB}$ d'après la relation de Chasles."
    },
    {
      "id": "2G2-6",
      "tier": 3,
      "type": "mcq",
      "title": "Vecteurs égaux dans un parallélogramme",
      "skill": "Reconnaître des vecteurs égaux dans un parallélogramme",
      "statement": "$ABCD$ est un parallélogramme de centre $O$. Quel vecteur est égal à $\\overrightarrow{OA}$ ?",
      "options": [
        "$\\overrightarrow{CO}$",
        "$\\overrightarrow{OC}$",
        "$\\overrightarrow{DO}$",
        "$\\overrightarrow{BO}$"
      ],
      "correctIndex": 0,
      "answer": "$\\overrightarrow{CO}$",
      "hint1": "Les diagonales d'un parallélogramme se coupent en leur milieu : $O$ est le milieu de $[AC]$ et de $[BD]$.",
      "hint2": "Un vecteur égal à $\\overrightarrow{OA}$ a la même direction que $(AC)$, le même sens (vers $A$) et la norme $OA$.",
      "solution": "$O$ est le milieu de $[AC]$, donc $\\overrightarrow{AO} = \\overrightarrow{OC}$. En prenant les vecteurs opposés, $\\overrightarrow{OA} = \\overrightarrow{CO}$."
    }
  ],
  "2G3": [
    {
      "id": "2G3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Coefficient directeur d'une droite",
      "skill": "Calculer la pente d'une droite passant par deux points",
      "statement": "Quel est le coefficient directeur de la droite passant par $A(1 ; 3)$ et $B(5 ; 11)$ ?",
      "options": [
        "$2$",
        "$\\frac{1}{2}$",
        "$4$",
        "$-2$"
      ],
      "correctIndex": 0,
      "answer": "$2$",
      "hint1": "$m = \\frac{y_B - y_A}{x_B - x_A}$.",
      "hint2": "$m = \\frac{11 - 3}{5 - 1} = \\frac{8}{4} = 2$.",
      "solution": "$m = \\frac{11 - 3}{5 - 1} = \\frac{8}{4} = 2$."
    },
    {
      "id": "2G3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Vecteur directeur d'une équation cartésienne",
      "skill": "Lire un vecteur directeur de ax + by + c = 0",
      "statement": "Un vecteur directeur de la droite d'équation $3x - 5y + 7 = 0$ est :",
      "options": [
        "$\\vec{u}\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$",
        "$\\vec{u}\\begin{pmatrix} -5 \\\\ 3 \\end{pmatrix}$",
        "$\\vec{u}\\begin{pmatrix} 3 \\\\ -5 \\end{pmatrix}$",
        "$\\vec{u}\\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\vec{u}\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$",
      "hint1": "Pour une droite $ax + by + c = 0$, un vecteur directeur est $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$.",
      "hint2": "Ici $a = 3$ et $b = -5$, donc $-b = 5$ et $a = 3$.",
      "solution": "Pour $ax + by + c = 0$, un vecteur directeur est $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix} = \\vec{u}\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$."
    },
    {
      "id": "2G3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Équation réduite et point donné",
      "skill": "Déterminer l'équation d'une droite avec point et pente",
      "statement": "Quelle est l'équation réduite de la droite $d$ passant par $A(3 ; -1)$ et de coefficient directeur $-2$ ?",
      "options": [
        "$y = -2x + 5$",
        "$y = -2x - 7$",
        "$y = -2x - 1$",
        "$y = 2x - 7$"
      ],
      "correctIndex": 0,
      "answer": "$y = -2x + 5$",
      "hint1": "$y = -2x + p$. Remplace $(x, y)$ par les coordonnées de $A$.",
      "hint2": "$-1 = -2(3) + p \\implies -1 = -6 + p \\implies p = 5$.",
      "solution": "$y = -2x + p$. En $A(3 ; -1)$ : $-1 = -2(3) + p \\iff p = 5$. Donc $y = -2x + 5$."
    },
    {
      "id": "2G3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Droites parallèles et paramètres",
      "skill": "Appliquer la condition de parallélisme",
      "statement": "La droite $d_1 : 2x - 3y + 1 = 0$ est parallèle à $d_2 : kx + 6y - 5 = 0$. Que vaut $k$ ?",
      "options": [
        "$k = -4$",
        "$k = 4$",
        "$k = -1$",
        "$k = 9$"
      ],
      "correctIndex": 0,
      "answer": "$k = -4$",
      "hint1": "Deux droites sont parallèles si leurs vecteurs directeurs sont colinéaires.",
      "hint2": "$\\vec{u}_1(3 ; 2)$ et $\\vec{u}_2(-6 ; k)$. Colinéarité : $3k - 2(-6) = 0$.",
      "solution": "$\\vec{u}_1(3 ; 2)$ et $\\vec{u}_2(-6 ; k)$. Colinéarité : $3k - 2(-6) = 0 \\iff 3k + 12 = 0 \\iff k = -4$."
    }
  ],
  "2S1": [
    {
      "id": "2S1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Médiane d'une série statistique",
      "skill": "Déterminer la médiane d'une série discrète",
      "statement": "Quelle est la médiane de la série ordonnée de notes : 7 ; 9 ; 11 ; 12 ; 15 ; 18 ; 20 ?",
      "options": [
        "$12$",
        "$11$",
        "$13{,}1$",
        "$11{,}5$"
      ],
      "correctIndex": 0,
      "answer": "$12$",
      "hint1": "L'effectif total est $N = 7$ (impair).",
      "hint2": "La médiane est la 4e valeur : $\\frac{7+1}{2} = 4$.",
      "solution": "L'effectif est 7 (impair). $\\frac{7 + 1}{2} = 4$ : la médiane est la 4e valeur de la série rangée, soit $12$."
    },
    {
      "id": "2S1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Moyenne pondérée",
      "skill": "Calculer la moyenne d'une série avec effectifs",
      "statement": "Un élève a obtenu les notes 10 (coef 2), 14 (coef 3) et 18 (coef 1). Quelle est sa moyenne pondérée, arrondie au centième ?",
      "options": [
        "$13{,}33$",
        "$14{,}00$",
        "$13{,}00$",
        "$12{,}50$"
      ],
      "correctIndex": 0,
      "answer": "$13{,}33$",
      "hint1": "Somme des coefficients $= 2 + 3 + 1 = 6$.",
      "hint2": "$\\frac{10 \\times 2 + 14 \\times 3 + 18 \\times 1}{6} = \\frac{20 + 42 + 18}{6} = \\frac{80}{6} \\approx 13{,}33$.",
      "solution": "Moyenne $= \\frac{20 + 42 + 18}{6} = \\frac{80}{6} \\approx 13{,}33$."
    },
    {
      "id": "2S1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Quartiles et écart interquartile",
      "skill": "Calculer Q1, Q3 et l'écart interquartile",
      "statement": "Pour une série d'effectif $N = 20$, à quels rangs se situent le premier quartile $Q_1$ et le troisième quartile $Q_3$ ?",
      "options": [
        "5e et 15e valeurs",
        "5e et 16e valeurs",
        "4e et 15e valeurs",
        "6e et 14e valeurs"
      ],
      "correctIndex": 0,
      "answer": "5e et 15e valeurs",
      "hint1": "$Q_1$ est la valeur dont le rang est le plus petit entier supérieur ou égal à $\\frac{N}{4}$ ; même principe pour $Q_3$ avec $\\frac{3N}{4}$.",
      "hint2": "Ici $\\frac{20}{4} = 5$ et $\\frac{3 \\times 20}{4} = 15$ sont des entiers : on prend exactement ces rangs.",
      "solution": "$\\frac{N}{4} = 5$ : $Q_1$ est la 5e valeur de la série rangée. $\\frac{3N}{4} = 15$ : $Q_3$ est la 15e."
    },
    {
      "id": "2S1-5",
      "tier": 2,
      "type": "exact",
      "title": "Moyenne d'une série regroupée en classes",
      "skill": "Calculer la moyenne d'une série regroupée en classes",
      "statement": "On a relevé le temps de trajet, en minutes, de $40$ élèves :\n\n| Temps de trajet | $[0 ; 10[$ | $[10 ; 20[$ | $[20 ; 30[$ | $[30 ; 40[$ |\n|---|---|---|---|---|\n| Effectif | $8$ | $20$ | $10$ | $2$ |\n\nEn remplaçant chaque classe par son centre, calculer la moyenne de cette série, en minutes.",
      "answer": "16,5",
      "hint1": "Le centre d'une classe est la demi-somme de ses bornes. Calcule ensuite une moyenne pondérée par les effectifs.",
      "hint2": "Les centres sont $5$, $15$, $25$ et $35$. Le numérateur commence par $8 \\times 5 + 20 \\times 15$, et tu divises à la fin par l'effectif total.",
      "solution": "Les centres des classes sont $5$, $15$, $25$ et $35$. La moyenne vaut\n$$8 \\times 5 + 20 \\times 15 + 10 \\times 25 + 2 \\times 35 = 660$$\n$$\\overline{x} = \\frac{660}{40} = 16{,}5$$\nLe temps de trajet moyen est estimé à $16{,}5$ minutes."
    },
    {
      "id": "2S1-6",
      "tier": 3,
      "type": "exact",
      "title": "Écart type d'une série",
      "skill": "Calculer l'écart type d'une série",
      "statement": "On considère la série statistique suivante :\n\n| Valeur | $2$ | $4$ | $5$ | $7$ | $9$ |\n|---|---|---|---|---|---|\n| Effectif | $1$ | $3$ | $2$ | $1$ | $1$ |\n\nCalculer son écart type $\\sigma$.",
      "answer": "2",
      "hint1": "Calcule d'abord la moyenne $\\overline{x}$, puis la variance $V$ : c'est la moyenne des carrés des écarts à la moyenne, pondérée par les effectifs. Enfin, $\\sigma = \\sqrt{V}$.",
      "hint2": "L'effectif total est $8$ et la moyenne vaut $\\frac{40}{8} = 5$. Le numérateur de la variance commence par $1 \\times (2 - 5)^2 + 3 \\times (4 - 5)^2$.",
      "solution": "L'effectif total est $N = 8$. La moyenne vaut\n$$1 \\times 2 + 3 \\times 4 + 2 \\times 5 + 1 \\times 7 + 1 \\times 9 = 40$$\n$$\\overline{x} = \\frac{40}{8} = 5$$\nLa variance vaut\n$$1 \\times (-3)^2 + 3 \\times (-1)^2 + 2 \\times 0^2 + 1 \\times 2^2 + 1 \\times 4^2 = 32$$\n$$V = \\frac{32}{8} = 4$$\nDonc $\\sigma = \\sqrt{4} = 2$. (Attention : $4$ est la variance, pas l'écart type.)"
    },
    {
      "id": "2S1-7",
      "tier": 3,
      "type": "exact",
      "title": "Fréquence conditionnelle dans un tableau croisé",
      "skill": "Compléter un tableau croisé et calculer une fréquence conditionnelle",
      "statement": "Dans un lycée de $250$ élèves, on a recensé ceux qui pratiquent un sport en club. Certaines cases du tableau ne sont pas remplies :\n\n| | Sport en club | Pas de sport en club | Total |\n|---|---|---|---|\n| Filles | $60$ | $\\ldots$ | $150$ |\n| Garçons | $\\ldots$ | $\\ldots$ | $\\ldots$ |\n| Total | $130$ | $\\ldots$ | $250$ |\n\nCalculer la fréquence des élèves qui pratiquent un sport en club **parmi les garçons**. Donner le résultat sous forme décimale.",
      "answer": "0,7",
      "hint1": "Une fréquence conditionnelle se calcule à l'intérieur d'une sous-population : ici, le dénominateur est le nombre total de garçons, et non $250$.",
      "hint2": "Le nombre de garçons est $250 - 150 = 100$. Utilise la colonne « Sport en club » pour trouver combien d'entre eux pratiquent un sport en club.",
      "solution": "Le nombre de garçons est $250 - 150 = 100$. Le nombre de garçons pratiquant un sport en club est $130 - 60 = 70$. La fréquence cherchée est donc $\\frac{70}{100} = 0{,}7$."
    },
    {
      "id": "2S1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Linéarité de la moyenne",
      "skill": "Linéarité de la moyenne",
      "statement": "La moyenne des notes d'une classe est $11$. Toutes les notes sont multipliées par $1{,}1$, puis augmentées de $2$ points. Quelle est la nouvelle moyenne ?",
      "options": [
        "$14{,}1$",
        "$12{,}1$",
        "$14{,}3$",
        "$13$"
      ],
      "correctIndex": 0,
      "answer": "$14{,}1$",
      "hint1": "Si chaque valeur $x_i$ devient $a x_i + b$, la moyenne $\\overline{x}$ devient $a\\overline{x} + b$.",
      "hint2": "Ici $a = 1{,}1$ et $b = 2$ : calcule $1{,}1 \\times 11 + 2$.",
      "solution": "Par linéarité de la moyenne : $1{,}1 \\times 11 + 2 = 12{,}1 + 2 = 14{,}1$. (Attention à l'ordre : on multiplie d'abord, on ajoute ensuite ; $1{,}1 \\times (11 + 2) = 14{,}3$ correspondrait à l'ordre inverse.)"
    }
  ],
  "2S2": [
    {
      "id": "2S2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Formule de la réunion de probabilités",
      "skill": "Calculer P(A U B) avec P(A) + P(B) - P(A inter B)",
      "statement": "On donne $P(A) = 0{,}4$, $P(B) = 0{,}5$ et $P(A \\cap B) = 0{,}2$. Que vaut $P(A \\cup B)$ ?",
      "options": [
        "$0{,}7$",
        "$0{,}9$",
        "$0{,}3$",
        "$0{,}1$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}7$",
      "hint1": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
      "hint2": "Remplace chaque terme par sa valeur. Quel signe y a-t-il devant $P(A \\cap B)$ ?",
      "solution": "$P(A \\cup B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$."
    },
    {
      "id": "2S2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Événement contraire",
      "skill": "Utiliser P(non A) = 1 - P(A)",
      "statement": "On lance un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir au moins une fois un 6 en deux lancers ?",
      "options": [
        "$\\frac{11}{36}$",
        "$\\frac{1}{36}$",
        "$\\frac{25}{36}$",
        "$\\frac{1}{3}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{11}{36}$",
      "hint1": "Pense à l'événement contraire : « n'obtenir aucun 6 en deux lancers ».",
      "hint2": "Chaque dé a $5$ faces sans $6$ : sur les $36$ couples possibles, combien ne contiennent aucun $6$ ?",
      "solution": "L'événement contraire est « n'obtenir aucun $6$ » : $5 \\times 5 = 25$ couples sur $36$, donc une probabilité de $\\frac{25}{36}$.\n\nLa probabilité cherchée est $1 - \\frac{25}{36} = \\frac{11}{36}$."
    },
    {
      "id": "2S2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Réunion d'événements dans un club",
      "skill": "Utiliser la formule de la réunion et l'événement contraire",
      "statement": "Dans un club de 100 membres, 60 font du tennis, 50 de la natation et 20 pratiquent les deux. Quelle est la probabilité qu'un membre choisi au hasard ne pratique aucun de ces deux sports ?",
      "options": [
        "$0{,}10$",
        "$0{,}20$",
        "$0{,}30$",
        "$0{,}40$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}10$",
      "hint1": "Calcule d'abord le nombre de membres qui pratiquent au moins un sport : $T \\cup N$.",
      "hint2": "$60 + 50 - 20 = 90$ membres pratiquent au moins un sport. Combien en reste-t-il ?",
      "solution": "$P(T \\cup N) = \\frac{60 + 50 - 20}{100} = 0{,}90$. La probabilité de ne pratiquer aucun des deux est $1 - 0{,}90 = 0{,}10$."
    },
    {
      "id": "2S2-5",
      "tier": 3,
      "type": "exact",
      "title": "Probabilité conditionnelle dans un tableau croisé",
      "skill": "Calculer une probabilité conditionnelle à partir d'un tableau croisé",
      "statement": "Le tableau suivant répartit les $300$ élèves d'un lycée :\n\n| | Option théâtre | Pas d'option théâtre | Total |\n|---|---|---|---|\n| Internes | $30$ | $50$ | $80$ |\n| Externes | $90$ | $130$ | $220$ |\n| Total | $120$ | $180$ | $300$ |\n\nOn choisit un élève au hasard. On note $I$ l'événement « l'élève est interne » et $T$ l'événement « l'élève suit l'option théâtre ». Calculer $P_I(T)$. Donner le résultat sous forme décimale.",
      "answer": "0,375",
      "hint1": "$P_I(T)$ est la probabilité de $T$ sachant que $I$ est réalisé : on se restreint à la ligne des internes.",
      "hint2": "Le dénominateur est le nombre d'internes, soit $80$. Cherche dans cette ligne le nombre d'élèves qui suivent l'option théâtre.",
      "solution": "On se restreint aux $80$ internes, parmi lesquels $30$ suivent l'option théâtre :\n$$P_I(T) = \\frac{30}{80} = 0{,}375.$$\n(Attention : $\\frac{30}{120} = 0{,}25$ est $P_T(I)$, la proportion d'internes parmi les élèves de l'option.)"
    },
    {
      "id": "2S2-6",
      "tier": 4,
      "type": "exact",
      "title": "Inverser une probabilité conditionnelle",
      "skill": "Distinguer P_A(B) et P_B(A)",
      "statement": "Dans un lycée, on choisit un élève au hasard. On note $A$ l'événement « l'élève est inscrit à l'association sportive » et $B$ l'événement « l'élève fait du sport chaque semaine ». On sait que $P(A) = 0{,}4$, $P_A(B) = 0{,}75$ et $P(B) = 0{,}5$.\n\nCalculer $P_B(A)$. Donner le résultat sous forme décimale.",
      "answer": "0,6",
      "hint1": "$P_A(B)$ et $P_B(A)$ sont deux nombres différents. Passe par $P(A \\cap B)$, qui se calcule avec $P(A \\cap B) = P(A) \\times P_A(B)$.",
      "hint2": "$P(A \\cap B) = 0{,}4 \\times 0{,}75 = 0{,}3$. Il te reste à appliquer la définition de $P_B(A)$.",
      "solution": "On a $P(A \\cap B) = P(A) \\times P_A(B) = 0{,}4 \\times 0{,}75 = 0{,}3$. Donc\n$$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}3}{0{,}5} = 0{,}6.$$"
    },
    {
      "id": "2S2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Événements incompatibles et partition",
      "skill": "Caractériser des événements disjoints",
      "statement": "Soit $A$ et $B$ deux événements tels que $P(A) = 0{,}6$ et $P(B) = 0{,}5$. Les événements $A$ et $B$ peuvent-ils être incompatibles ?",
      "options": [
        "Non, car leur somme $0{,}6 + 0{,}5 = 1{,}1 > 1$",
        "Oui, si $A \\cap B = \\emptyset$",
        "Oui, si l'univers a plus de 100 éléments",
        "On ne peut pas savoir"
      ],
      "correctIndex": 0,
      "answer": "Non, car leur somme $0{,}6 + 0{,}5 = 1{,}1 > 1$",
      "hint1": "Si $A$ et $B$ sont incompatibles, $P(A \\cup B) = P(A) + P(B)$.",
      "hint2": "Une probabilité ne peut jamais dépasser 1.",
      "solution": "Si $A$ et $B$ étaient incompatibles, on aurait $P(A \\cup B) = P(A) + P(B) = 1{,}1$, ce qui est impossible car une probabilité est $\\le 1$. Donc $A \\cap B \\ne \\emptyset$."
    }
  ],
  "2S3": [
    {
      "id": "2S3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Loi des grands nombres",
      "skill": "Observer la loi des grands nombres",
      "statement": "On simule $10\\,000$ lancers d'un dé équilibré et on calcule la fréquence d'apparition du $6$. De quelle valeur cette fréquence est-elle très probablement proche ?",
      "options": [
        "$0{,}167$",
        "$0{,}6$",
        "$0{,}5$",
        "$0{,}06$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}167$",
      "hint1": "Pour un grand nombre de lancers, la fréquence observée est, sauf exception, proche de la probabilité.",
      "hint2": "Avec un dé équilibré, la probabilité d'obtenir $6$ vaut $\\frac{1}{6}$.",
      "solution": "D'après la loi des grands nombres (version vulgarisée), pour $n = 10\\,000$ la fréquence observée est très probablement proche de $P(6) = \\frac{1}{6} \\approx 0{,}167$."
    },
    {
      "id": "2S3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Simuler une pièce en Python",
      "skill": "Fonction renvoyant un nombre aléatoire",
      "statement": "Avec `from random import randint`, quelle instruction simule le lancer d'une pièce équilibrée, en codant Pile par $1$ et Face par $0$ ?",
      "options": [
        "randint(0, 1)",
        "randint(0, 2)",
        "randint(1, 2) / 2",
        "range(0, 1)"
      ],
      "correctIndex": 0,
      "answer": "randint(0, 1)",
      "hint1": "`randint(a, b)` renvoie un entier aléatoire entre $a$ et $b$, les deux bornes étant **incluses**.",
      "hint2": "On veut deux valeurs possibles, $0$ et $1$, de même probabilité.",
      "solution": "`randint(0, 1)` renvoie $0$ ou $1$ avec la même probabilité $\\frac{1}{2}$. `randint(0, 2)` a trois issues, `randint(1, 2) / 2` renvoie $0{,}5$ ou $1$, et `range(0, 1)` n'est pas un nombre aléatoire."
    },
    {
      "id": "2S3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Lire une fonction de simulation",
      "skill": "Fonction renvoyant le résultat d'une expérience aléatoire",
      "statement": "On considère la fonction Python suivante (`random()` renvoie un nombre aléatoire de $[0 ; 1[$) :\n```python\nfrom random import random\n\ndef experience():\n    if random() < 0.3:\n        return 1\n    return 0\n```\nQuelle est la probabilité que `experience()` renvoie $1$ ?",
      "options": [
        "$0{,}3$",
        "$0{,}7$",
        "$0{,}5$",
        "$1$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}3$",
      "hint1": "La fonction renvoie $1$ exactement lorsque le nombre aléatoire tiré est strictement inférieur au seuil écrit dans le test.",
      "hint2": "`random()` est réparti uniformément sur $[0 ; 1[$ : la probabilité de tomber dans $[0 ; 0{,}3[$ est la longueur de cet intervalle.",
      "solution": "`random() < 0.3` est vrai avec la probabilité $0{,}3$ (longueur de $[0 ; 0{,}3[$) : la fonction renvoie $1$ avec la probabilité $0{,}3$ et $0$ avec la probabilité $0{,}7$."
    },
    {
      "id": "2S3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Construire un modèle à partir de fréquences",
      "skill": "Loi des grands nombres et choix d'un modèle",
      "statement": "On lance $5\\,000$ fois une punaise : elle tombe $3\\,100$ fois sur la pointe. Quelle probabilité est-il raisonnable de choisir, dans le modèle, pour l'événement « la punaise tombe sur la pointe » ?",
      "options": [
        "$0{,}62$",
        "$0{,}5$",
        "$0{,}31$",
        "$3\\,100$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}62$",
      "hint1": "Pour un phénomène réel, on peut construire le modèle à partir de la fréquence observée sur un grand nombre d'essais.",
      "hint2": "Calcule la fréquence $\\frac{3\\,100}{5\\,000}$.",
      "solution": "La fréquence observée vaut $\\frac{3\\,100}{5\\,000} = 0{,}62$. Le nombre d'essais étant grand, on choisit le modèle $P(\\text{pointe}) = 0{,}62$. Rien ne justifie l'équiprobabilité ($0{,}5$) ; ce choix reste une **hypothèse** de modèle."
    }
  ],
  "2N5": [
    {
      "id": "2N5-1",
      "tier": 1,
      "type": "mcq",
      "title": "Coefficient multiplicateur d'une baisse",
      "skill": "Associer un taux d'évolution à son coefficient multiplicateur",
      "statement": "Le prix d'un vélo baisse de $18\\,\\%$. Par quel nombre est multiplié son prix ?",
      "options": [
        "$0{,}82$",
        "$0{,}18$",
        "$1{,}18$",
        "$0{,}982$"
      ],
      "correctIndex": 0,
      "answer": "$0{,}82$",
      "hint1": "Diminuer de $t\\,\\%$ revient à multiplier par $1 - \\frac{t}{100}$.",
      "hint2": "$1 - 0{,}18 = \\dots$",
      "solution": "Une baisse de $18\\,\\%$ correspond au taux $t = -0{,}18$, donc au coefficient multiplicateur $CM = 1 + t = 1 - 0{,}18 = 0{,}82$."
    },
    {
      "id": "2N5-2",
      "tier": 2,
      "type": "mcq",
      "title": "Proportion de proportion",
      "skill": "Calculer la proportion d'une sous-population emboîtée",
      "statement": "Dans un lycée, $45\\,\\%$ des élèves sont demi-pensionnaires et, parmi eux, $60\\,\\%$ sont en classe de seconde. Quelle proportion des élèves du lycée sont des demi-pensionnaires de seconde ?",
      "options": [
        "$27\\,\\%$",
        "$105\\,\\%$",
        "$15\\,\\%$",
        "$52{,}5\\,\\%$"
      ],
      "correctIndex": 0,
      "answer": "$27\\,\\%$",
      "hint1": "Les demi-pensionnaires de seconde forment une partie des demi-pensionnaires, qui forment une partie des élèves.",
      "hint2": "On multiplie les proportions : $0{,}6 \\times 0{,}45$.",
      "solution": "La proportion cherchée est une proportion de proportion : $p = 0{,}6 \\times 0{,}45 = 0{,}27$, soit $27\\,\\%$ des élèves du lycée."
    },
    {
      "id": "2N5-3",
      "tier": 2,
      "type": "mcq",
      "title": "Taux d'évolution",
      "skill": "Calculer un taux d'évolution entre deux valeurs",
      "statement": "La population d'une commune passe de $2\\,500$ à $2\\,350$ habitants. Quel est le taux d'évolution ?",
      "options": [
        "$-6\\,\\%$",
        "$-150\\,\\%$",
        "$+6\\,\\%$",
        "$-6{,}38\\,\\%$"
      ],
      "correctIndex": 0,
      "answer": "$-6\\,\\%$",
      "hint1": "$t = \\frac{V_A - V_D}{V_D}$ avec $V_D = 2\\,500$.",
      "hint2": "$V_A - V_D = -150$.",
      "solution": "$t = \\frac{2\\,350 - 2\\,500}{2\\,500} = \\frac{-150}{2\\,500} = -0{,}06$. La population a baissé de $6\\,\\%$. (Diviser par $2\\,350$ au lieu de $2\\,500$ donnerait à tort environ $-6{,}38\\,\\%$.)"
    },
    {
      "id": "2N5-4",
      "tier": 3,
      "type": "mcq",
      "title": "Évolutions successives",
      "skill": "Calculer le taux global de deux évolutions successives",
      "statement": "Le chiffre d'affaires d'une entreprise augmente de $30\\,\\%$ une année, puis diminue de $30\\,\\%$ l'année suivante. Quelle est l'évolution globale sur les deux ans ?",
      "options": [
        "Une baisse de $9\\,\\%$",
        "Aucune évolution",
        "Une hausse de $9\\,\\%$",
        "Une baisse de $30\\,\\%$"
      ],
      "correctIndex": 0,
      "answer": "Une baisse de $9\\,\\%$",
      "hint1": "Calcule les deux coefficients multiplicateurs et multiplie-les.",
      "hint2": "$1{,}3 \\times 0{,}7 = 0{,}91$.",
      "solution": "$CM_1 = 1{,}3$ et $CM_2 = 0{,}7$, donc $CM = 1{,}3 \\times 0{,}7 = 0{,}91$ et $t = 0{,}91 - 1 = -0{,}09$ : le chiffre d'affaires a globalement baissé de $9\\,\\%$."
    },
    {
      "id": "2N5-5",
      "tier": 4,
      "type": "mcq",
      "title": "Évolution réciproque",
      "skill": "Déterminer le taux d'évolution réciproque",
      "statement": "Pendant les soldes, un article est vendu avec une remise de $40\\,\\%$. Après les soldes, de quel pourcentage faut-il augmenter le prix soldé pour retrouver le prix initial (arrondi à $0{,}1\\,\\%$ près) ?",
      "options": [
        "$66{,}7\\,\\%$",
        "$40\\,\\%$",
        "$60\\,\\%$",
        "$140\\,\\%$"
      ],
      "correctIndex": 0,
      "answer": "$66{,}7\\,\\%$",
      "hint1": "Le coefficient de la remise est $0{,}6$ ; le coefficient réciproque est son inverse.",
      "hint2": "$\\frac{1}{0{,}6} \\approx 1{,}6667$.",
      "solution": "La remise de $40\\,\\%$ correspond à $CM = 0{,}6$. L'évolution réciproque a pour coefficient $CM' = \\frac{1}{0{,}6} = \\frac{5}{3} \\approx 1{,}6667$, soit une hausse d'environ $66{,}7\\,\\%$."
    }
  ],
  "2S4": [
    {
      "id": "2S4-1",
      "tier": 1,
      "type": "mcq",
      "title": "Suivre des affectations",
      "skill": "Exécuter à la main une suite d'affectations",
      "statement": "Qu'affiche le programme Python suivant ?\n```python\na = 5\nb = 2\na = a * b\nb = a - b\nprint(a, b)\n```",
      "options": [
        "« 10 8 »",
        "« 10 3 »",
        "« 5 2 »",
        "« 10 2 »"
      ],
      "correctIndex": 0,
      "answer": "« 10 8 »",
      "hint1": "Chaque affectation utilise les valeurs **actuelles** des variables.",
      "hint2": "Après la ligne `a = a * b`, la variable `a` vaut $10$.",
      "solution": "`a = 5 × 2 = 10`, puis `b = a - b = 10 - 2 = 8` (on utilise la nouvelle valeur de `a`). Le programme affiche « 10 8 »."
    },
    {
      "id": "2S4-2",
      "tier": 2,
      "type": "mcq",
      "title": "Boucle bornée et accumulateur",
      "skill": "Exécuter une boucle for avec range",
      "statement": "Qu'affiche le programme Python suivant ?\n```python\ns = 0\nfor i in range(1, 6):\n    s = s + 2 * i\nprint(s)\n```",
      "options": [
        "$30$",
        "$42$",
        "$20$",
        "$15$"
      ],
      "correctIndex": 0,
      "answer": "$30$",
      "hint1": "`range(1, 6)` parcourt les entiers de $1$ à $5$.",
      "hint2": "On ajoute successivement $2$, $4$, $6$, $8$ et $10$.",
      "solution": "`i` prend les valeurs $1, 2, 3, 4, 5$ (la borne $6$ est exclue). Donc $s = 2 + 4 + 6 + 8 + 10 = 30$."
    },
    {
      "id": "2S4-3",
      "tier": 3,
      "type": "mcq",
      "title": "Boucle while et seuil",
      "skill": "Déterminer le nombre de tours d'une boucle non bornée",
      "statement": "Un capital de $500$ euros augmente de $10$ euros par mois. Le programme ci-dessous détermine au bout de combien de mois il dépasse strictement $600$ euros. Qu'affiche-t-il ?\n```python\nc = 500\nm = 0\nwhile c <= 600:\n    c = c + 10\n    m = m + 1\nprint(m)\n```",
      "options": [
        "$11$",
        "$10$",
        "$12$",
        "$610$"
      ],
      "correctIndex": 0,
      "answer": "$11$",
      "hint1": "La boucle continue tant que `c <= 600`.",
      "hint2": "Après $10$ mois, `c` vaut exactement $600$ : la condition est encore vraie.",
      "solution": "Après $m$ tours, `c` vaut $500 + 10m$. Pour $m = 10$, `c = 600` et `c <= 600` est encore vrai : on fait un tour de plus. Pour $m = 11$, `c = 610` : la boucle s'arrête. Le programme affiche $11$."
    },
    {
      "id": "2S4-4",
      "tier": 4,
      "type": "mcq",
      "title": "Fonction booléenne",
      "skill": "Comprendre une fonction renvoyant un booléen",
      "statement": "On considère la fonction Python suivante.\n```python\ndef mystere(n):\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n```\nPour aller plus loin (la notion de nombre premier est un rappel du collège). Pour un entier $n \\ge 2$, que teste cette fonction ?",
      "options": [
        "Si $n$ est un nombre premier",
        "Si $n$ est un nombre pair",
        "Si $n$ est un carré parfait",
        "Si $n$ est divisible par tous les entiers de $2$ à $n - 1$"
      ],
      "correctIndex": 0,
      "answer": "Si $n$ est un nombre premier",
      "hint1": "`n % d == 0` signifie que $d$ divise $n$.",
      "hint2": "La fonction renvoie `False` dès qu'elle trouve un diviseur $d$ compris entre $2$ et $n - 1$.",
      "solution": "La fonction cherche un diviseur de $n$ parmi $2, 3, \\dots, n - 1$. Si elle en trouve un, elle renvoie `False` ; sinon elle renvoie `True`. Elle renvoie donc `True` exactement lorsque $n$ n'a pas d'autre diviseur que $1$ et lui-même : elle teste si $n$ est premier (rappel du collège : un nombre premier possède exactement deux diviseurs positifs, $1$ et lui-même)."
    },
    {
      "id": "2S4-5",
      "tier": 4,
      "type": "mcq",
      "title": "Fonction et boucle",
      "skill": "Calculer la valeur renvoyée par une fonction",
      "statement": "Que renvoie l'appel `f(4)` ?\n```python\ndef f(n):\n    p = 1\n    for k in range(1, n + 1):\n        p = p * k\n    return p\n```",
      "options": [
        "$24$",
        "$6$",
        "$10$",
        "$120$"
      ],
      "correctIndex": 0,
      "answer": "$24$",
      "hint1": "`range(1, n + 1)` parcourt les entiers de $1$ à $n$ inclus.",
      "hint2": "La variable `p` est multipliée successivement par $1$, $2$, $3$ et $4$.",
      "solution": "$p = 1 \\times 1 \\times 2 \\times 3 \\times 4 = 24$. La fonction calcule le produit des entiers de $1$ à $n$ (appelé factorielle de $n$, notée $n!$)."
    },
    {
      "id": "2S4-6",
      "tier": 1,
      "type": "mcq",
      "title": "Déterminer un type",
      "skill": "Déterminer le type d'une variable",
      "statement": "Quel est le type de la variable `x` après l'instruction suivante ?\n```python\nx = 6 / 2\n```",
      "options": [
        "`float`",
        "`int`",
        "`str`",
        "`bool`"
      ],
      "correctIndex": 0,
      "answer": "`float`",
      "hint1": "Le type de `x` est celui de la valeur rangée à droite du signe `=` : regarde l'opérateur utilisé.",
      "hint2": "Rappelle-toi la différence entre `/` et `//`, même lorsque la division tombe juste.",
      "solution": "L'opérateur `/` donne toujours un flottant, même lorsque la division tombe juste : `6 / 2` vaut `3.0`. La variable `x` est donc de type `float`. Avec `6 // 2`, on aurait obtenu l'entier `3`, de type `int`."
    },
    {
      "id": "2S4-7",
      "tier": 2,
      "type": "mcq",
      "title": "Écrire une condition",
      "skill": "Écrire la condition d'une instruction if",
      "statement": "On veut calculer la somme des entiers pairs de $1$ à $10$. Le programme doit afficher $30$.\nQuelle condition faut-il écrire à la place de `___` ?\n```python\ns = 0\nfor i in range(1, 11):\n    if ___:\n        s = s + i\nprint(s)\n```",
      "options": [
        "`i % 2 == 0`",
        "`i % 2 == 1`",
        "`i // 2 == 0`",
        "`i / 2 == 0`"
      ],
      "correctIndex": 0,
      "answer": "`i % 2 == 0`",
      "hint1": "`i % 2` est le reste de la division de `i` par $2$.",
      "hint2": "Quel est ce reste lorsque `i` est pair ?",
      "solution": "Un entier est pair lorsque le reste de sa division par $2$ est nul : la condition est `i % 2 == 0`. On ajoute alors $2 + 4 + 6 + 8 + 10 = 30$. Avec `i % 2 == 1`, on ajouterait les entiers impairs (somme $25$) ; avec `i // 2 == 0`, seul $1$ serait ajouté ; avec `i / 2 == 0`, aucun entier ne conviendrait."
    },
    {
      "id": "2S4-8",
      "tier": 3,
      "type": "mcq",
      "title": "Écrire la condition d'un while",
      "skill": "Écrire la condition d'une boucle non bornée",
      "statement": "On part de $1$ et on double le nombre `p` jusqu'à ce qu'il dépasse strictement $64$. Le programme compte les doublements et doit afficher $7$.\nQuelle condition faut-il écrire à la place de `___` ?\n```python\np = 1\nn = 0\nwhile ___:\n    p = 2 * p\n    n = n + 1\nprint(n)\n```",
      "options": [
        "`p <= 64`",
        "`p < 64`",
        "`p > 64`",
        "`p == 64`"
      ],
      "correctIndex": 0,
      "answer": "`p <= 64`",
      "hint1": "La condition écrite après `while` est celle pour **continuer**, pas celle pour s'arrêter.",
      "hint2": "Lorsque `p` vaut exactement $64$, le seuil est-il strictement dépassé ?",
      "solution": "La boucle doit continuer tant que `p` n'a pas strictement dépassé $64$, c'est-à-dire tant que `p <= 64`. Les valeurs de `p` sont $2, 4, 8, 16, 32, 64, 128$ : il y a bien $7$ doublements. Avec `p < 64`, on s'arrêterait à $64$, soit $6$ doublements ; avec `p > 64` ou `p == 64`, la boucle ne démarrerait pas."
    },
    {
      "id": "2S4-9",
      "tier": 4,
      "type": "mcq",
      "title": "Corriger une fonction",
      "skill": "Corriger une erreur dans une fonction",
      "statement": "Ce programme doit calculer le triple de $5$ augmenté de $1$. Il doit afficher $16$, mais il provoque une erreur.\nQuelle correction faut-il faire ?\n```python\ndef triple(x):\n    print(3 * x)\n\ny = triple(5) + 1\nprint(y)\n```",
      "options": [
        "Remplacer `print(3 * x)` par `return 3 * x`",
        "Remplacer `print(3 * x)` par `return 3 + x`",
        "Remplacer `print(3 * x)` par `print(3 * x + 1)`",
        "Remplacer `y = triple(5) + 1` par `y = triple(5)`"
      ],
      "correctIndex": 0,
      "answer": "Remplacer `print(3 * x)` par `return 3 * x`",
      "hint1": "Suis ce que renvoie la fonction lors de l'appel, puis ce qu'en fait le programme.",
      "hint2": "Une fonction qui se contente d'afficher ne renvoie aucune valeur utilisable dans un calcul.",
      "solution": "`print` affiche la valeur mais ne la renvoie pas : `triple(5)` ne vaut rien et on ne peut pas lui ajouter $1$. Il faut renvoyer le résultat avec `return 3 * x`. Alors `triple(5)` vaut $15$, `y` vaut $16$ et le programme affiche $16$."
    }
  ]
};

window.MATHS_WORKSHEETS_2NDE = {
  "2N1": [
    {
      "id": "2N1-fiche_td",
      "title": "Fiche Seconde : Ensembles de nombres et arithmétique",
      "filename": "Fiche_2N1_Arithmetique.md",
      "statement": `## Fiche d'entraînement 2N1 : Ensembles de nombres et Arithmétique

### Exercice 1 : Classification de nombres (4 points)
Pour chacun des nombres suivants, donner le plus petit ensemble auquel il appartient ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}$ ou $\\mathbb{R}$) :
1. $a = -\\frac{42}{7}$
2. $b = \\frac{3}{16}$
3. $c = \\sqrt{72} \\div \\sqrt{2}$
4. $d = \\pi - 3{,}14$

### Exercice 2 : Simplification de radicaux et fractions (4 points)
1. Écrire le nombre $A = \\sqrt{75} - 2\\sqrt{48} + \\sqrt{300}$ sous la forme $k\\sqrt{3}$ où $k$ est un entier relatif.
2. Pour aller plus loin (rappel du collège) : décomposer 252 et 420 en produit de facteurs premiers, puis simplifier la fraction $\\frac{252}{420}$ pour la rendre irréductible.`,
      "solution": `### Correction Exercice 1
1. $a = -6 \\in \\mathbb{Z}$.
2. $b = \\frac{3}{2^4} = \\frac{3 \\times 5^4}{10^4} = 0{,}1875 \\in \\mathbb{D}$.
3. $c = \\sqrt{\\frac{72}{2}} = \\sqrt{36} = 6 \\in \\mathbb{N}$.
4. $d$ est irrationnel car $\\pi$ est irrationnel et $3{,}14$ est rationnel : $d \\in \\mathbb{R}$.

### Correction Exercice 2
1. $A = \\sqrt{25 \\times 3} - 2\\sqrt{16 \\times 3} + \\sqrt{100 \\times 3} = 5\\sqrt{3} - 8\\sqrt{3} + 10\\sqrt{3} = 7\\sqrt{3}$.
2. $252 = 2^2 \\times 3^2 \\times 7$ et $420 = 2^2 \\times 3 \\times 5 \\times 7$.
On simplifie par le PGCD $= 2^2 \\times 3 \\times 7 = 84$ : $\\frac{252}{420} = \\frac{3}{5}$.`
    }
  ],
  "2N4": [
    {
      "id": "2N4-fiche_td",
      "title": "Fiche Seconde : Équations, inéquations et tableaux de signes",
      "filename": "Fiche_2N4_Equations_Inequations.md",
      "statement": `## Fiche d'entraînement 2N4 : Équations, inéquations et tableaux de signes

### Exercice 1 : Premier degré (3 points)
Résoudre dans $\\mathbb{R}$ :
1. $5x - 7 = 3x + 9$
2. $-4x + 6 > 18$ (donner l'ensemble des solutions sous forme d'intervalle)
3. $\\frac{2x - 3}{4} = \\frac{x + 1}{3}$

### Exercice 2 : Équations produit nul (4 points)
Résoudre dans $\\mathbb{R}$, en factorisant complètement le membre de gauche quand c'est nécessaire :
1. $(3x - 6)(x + 5) = 0$
2. $x^2 - 7x = 0$
3. $(x - 4)^2 - 25 = 0$

### Exercice 3 : Tableau de signes d'un produit (5 points)
1. Dresser le tableau de signes de $A(x) = (2x - 5)(-x + 3)$ sur $\\mathbb{R}$.
2. En déduire les solutions de l'inéquation $(2x - 5)(-x + 3) \\ge 0$.

### Exercice 4 : Quotients (4 points)
1. Résoudre l'équation $\\frac{3x + 1}{x - 1} = 2$ après avoir précisé la valeur interdite.
2. Résoudre l'inéquation $\\frac{x + 4}{x - 2} \\le 0$ à l'aide d'un tableau de signes.

### Exercice 5 : Modéliser par une inéquation (4 points)
Une piscine propose deux tarifs :
- tarif A : $2{,}50$ € la séance, sans abonnement ;
- tarif B : un abonnement annuel de $18$ €, puis $1{,}30$ € la séance.

On note $n$ le nombre de séances dans l'année.
1. Exprimer en fonction de $n$ le coût annuel avec chaque tarif.
2. À partir de combien de séances le tarif B est-il strictement plus avantageux ? Justifier par une inéquation.`,
      "solution": `### Correction Exercice 1
1. $5x - 3x = 9 + 7 \\iff 2x = 16 \\iff x = 8$. $S = \\{8\\}$.
2. $-4x > 18 - 6 \\iff -4x > 12 \\iff x < \\frac{12}{-4}$ : on divise par un nombre négatif, donc le sens de l'inégalité change. $x < -3$ et $S = ]-\\infty ; -3[$.
3. On multiplie les deux membres par $12$ : $3(2x - 3) = 4(x + 1) \\iff 6x - 9 = 4x + 4 \\iff 2x = 13 \\iff x = \\frac{13}{2}$. $S = \\left\\{\\frac{13}{2}\\right\\}$.

### Correction Exercice 2
1. Un produit est nul si et seulement si l'un de ses facteurs est nul : $3x - 6 = 0$ ou $x + 5 = 0$, soit $x = 2$ ou $x = -5$. $S = \\{-5 ; 2\\}$.
2. $x^2 - 7x = x(x - 7)$, donc $x = 0$ ou $x = 7$. $S = \\{0 ; 7\\}$.
3. On reconnaît $a^2 - b^2$ avec $a = x - 4$ et $b = 5$ : $(x - 4)^2 - 25 = (x - 4 - 5)(x - 4 + 5) = (x - 9)(x + 1)$. Donc $x = 9$ ou $x = -1$. $S = \\{-1 ; 9\\}$.

### Correction Exercice 3
1. $2x - 5 = 0 \\iff x = \\frac{5}{2}$ et $2x - 5$ est positif pour $x > \\frac{5}{2}$ (coefficient $2 > 0$).
$-x + 3 = 0 \\iff x = 3$ et $-x + 3$ est positif pour $x < 3$ (coefficient $-1 < 0$).

| $x$ | $-\\infty$ | | $\\frac{5}{2}$ | | $3$ | | $+\\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $2x - 5$ | | $-$ | $0$ | $+$ | | $+$ | |
| $-x + 3$ | | $+$ | | $+$ | $0$ | $-$ | |
| $A(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

2. $A(x) \\ge 0$ entre les deux valeurs qui l'annulent, bornes comprises : $S = \\left[\\frac{5}{2} ; 3\\right]$.

### Correction Exercice 4
1. Valeur interdite : $x = 1$. Pour $x \\neq 1$ : $\\frac{3x + 1}{x - 1} = 2 \\iff 3x + 1 = 2(x - 1) \\iff 3x + 1 = 2x - 2 \\iff x = -3$. Comme $-3 \\neq 1$, $S = \\{-3\\}$.
Vérification : $\\frac{3 \\times (-3) + 1}{-3 - 1} = \\frac{-8}{-4} = 2$.
2. Valeur interdite : $x = 2$. Le numérateur s'annule en $x = -4$.

| $x$ | $-\\infty$ | | $-4$ | | $2$ | | $+\\infty$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $x + 4$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 2$ | | $-$ | | $-$ | $0$ | $+$ | |
| $\\frac{x + 4}{x - 2}$ | | $+$ | $0$ | $-$ | ‖ | $+$ | |

Le quotient est négatif ou nul pour $-4 \\le x < 2$ ; la valeur $2$ est exclue car interdite. $S = [-4 ; 2[$.

### Correction Exercice 5
1. Tarif A : $2{,}5n$ euros. Tarif B : $18 + 1{,}3n$ euros.
2. Le tarif B est strictement plus avantageux lorsque $18 + 1{,}3n < 2{,}5n \\iff 18 < 1{,}2n \\iff n > \\frac{18}{1{,}2} = 15$.
Pour $15$ séances, les deux tarifs coûtent $37{,}50$ € ; le tarif B devient strictement plus avantageux à partir de $16$ séances.`
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_COURSES, window.MATHS_COURSES_2NDE);
Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_2NDE);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_2NDE);
