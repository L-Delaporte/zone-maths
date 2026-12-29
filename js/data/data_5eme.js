/**
 * Données pédagogiques officielles de la classe de 5ème (Cycle 4, 1ère année)
 * Conforme aux programmes officiels de l'Éducation nationale
 */

window.MATHS_COURSES_5E = {
  "5N1": { // cours : js/data/cours/5N1.js
    "flashcards": [
      { "q": "Quelle opération est prioritaire dans $7 + 3 \\times 4$ ?", "a": "La multiplication $3 \\times 4 = 12$, donc le résultat est $7 + 12 = 19$." },
      { "q": "Comment nomme-t-on l'expression $50 - 80 \\div 2$ (somme, différence, produit ou quotient) ?", "a": "Une différence, car on nomme toujours un calcul par l'opération effectuée en dernier (la division est prioritaire, on soustrait en dernier)." },
      { "q": "Comment s'appelle le résultat d'une multiplication ? Et d'une division ?", "a": "Le résultat d'une multiplication est un **produit**. Le résultat d'une division est un **quotient**." },
      { "q": "Dans $12 + 7$ et dans $6 \\times 9$, comment appelle-t-on les nombres $12$, $7$, $6$ et $9$ ?", "a": "$12$ et $7$ sont les **termes** de la somme ; $6$ et $9$ sont les **facteurs** du produit." },
      { "q": "Comment reconnaître si 471 est divisible par 3 ?", "a": "On calcule la somme des chiffres : $4 + 7 + 1 = 12$. Comme 12 est un multiple de 3, 471 est divisible par 3." },
      { "q": "Calculer $20 - 8 - 2$.", "a": "$10$ : à priorité égale, on calcule de gauche à droite ($20 - 8 = 12$, puis $12 - 2 = 10$)." },
      { "q": "Pour aller plus loin : qu'est-ce qu'un nombre premier ? Citer ceux inférieurs à $20$.", "a": "Un entier qui a exactement deux diviseurs, $1$ et lui-même : $2, 3, 5, 7, 11, 13, 17, 19$." },
      { "q": "Calculer mentalement $8 \\times 99$.", "a": "$8 \\times (100 - 1) = 800 - 8 = 792$." }
    ]
  },
  "5N2": { // cours : js/data/cours/5N2.js
    "flashcards": [
      { "q": "Quel nombre est à la fois positif ET négatif ?", "a": "Le nombre **0** est le seul nombre à la fois positif et négatif : il n'est ni strictement positif, ni strictement négatif." },
      { "q": "Quel est le résultat de $(-5) + (-7)$ ?", "a": "$-12$ (perte de 5 et perte de 7, le bilan est une perte de $5 + 7 = 12$)." },
      { "q": "Comment calculer $3 - (-8)$ ?", "a": "Soustraire $-8$, c'est ajouter son opposé, qui est $8$ : $3 - (-8) = 3 + 8 = 11$." },
      { "q": "Entre $-9$ et $-4$, quel est le plus grand nombre ?", "a": "$-4$, car entre deux négatifs, le plus grand est celui qui a la plus petite distance à zéro (le plus proche de 0)." },
      { "q": "Quel est l'opposé de $-6{,}3$ ?", "a": "$6{,}3$, car $-6{,}3 + 6{,}3 = 0$ (même distance à zéro, signe contraire)." },
      { "q": "Le nombre $-a$ est-il toujours négatif ?", "a": "Non : $-a$ désigne l'opposé de $a$. Si $a = -5$, alors $-a = 5$, qui est positif." },
      { "q": "Calculer $-9 + 4$.", "a": "$-5$ : signes contraires, $9 - 4 = 5$, et on garde le signe de $-9$." },
      { "q": "Il fait $-4^\\circ\\text{C}$ le matin et $9^\\circ\\text{C}$ l'après-midi. Quel est l'écart ?", "a": "$9 - (-4) = 9 + 4 = 13^\\circ\\text{C}$." }
    ]
  },
  "5N3": { // cours : js/data/cours/5N3.js
    "flashcards": [
      { "q": "Combien vaut le quart de 36 ?", "a": "$\\frac{1}{4} \\times 36 = \\frac{36}{4} = 9$." },
      { "q": "Écrire la fraction $\\frac{20}{25}$ avec des nombres plus petits.", "a": "On divise le numérateur et le dénominateur par 5 : $\\frac{20 \\div 5}{25 \\div 5} = \\frac{4}{5}$. (En 5e, simplifier est utile mais n'est pas exigé : $\\frac{20}{25}$ et $\\frac{4}{5}$ sont deux écritures du même nombre.)" },
      { "q": "Comment additionne-t-on deux fractions ayant le même dénominateur ?", "a": "On additionne les numérateurs et on **garde le dénominateur commun** : $$\\frac{a}{d} + \\frac{b}{d} = \\frac{a+b}{d}$$" },
      { "q": "Pourquoi la fraction $\\frac{8}{12}$ est-elle égale à $\\frac{2}{3}$ ?", "a": "Parce qu'on divise le numérateur et le dénominateur par un même nombre ($4$) : $$\\frac{8 \\div 4}{12 \\div 4} = \\frac{2}{3}$$" },
      { "q": "Entre $\\frac{5}{9}$ et $\\frac{7}{9}$, quelle fraction est la plus grande ?", "a": "$\\frac{7}{9}$, car deux fractions ayant le même dénominateur positif sont rangées dans l'ordre de leurs numérateurs ($7 > 5$)." },
      { "q": "Comparer $\\frac{3}{4}$ et $\\frac{5}{8}$.", "a": "$\\frac{3}{4} = \\frac{6}{8}$ et $\\frac{6}{8} > \\frac{5}{8}$, donc $\\frac{3}{4} > \\frac{5}{8}$." },
      { "q": "Calculer $1 - \\frac{2}{7}$.", "a": "$\\frac{7}{7} - \\frac{2}{7} = \\frac{5}{7}$." },
      { "q": "Calculer $\\frac{5}{6} + \\frac{3}{4}$.", "a": "$12$ est un multiple commun de $6$ et $4$ : $\\frac{10}{12} + \\frac{9}{12} = \\frac{19}{12}$." },
      { "q": "Calculer $\\frac{5}{9} - \\frac{1}{6}$.", "a": "$18$ est un multiple commun de $9$ et $6$ : $\\frac{10}{18} - \\frac{3}{18} = \\frac{7}{18}$." },
      { "q": "Écrire $\\frac{17}{5}$ avec sa partie entière.", "a": "$17 = 5 \\times 3 + 2$, donc $\\frac{17}{5} = 3 + \\frac{2}{5}$." },
      { "q": "Donner d'autres écritures de $1{,}2$.", "a": "$1{,}2 = \\frac{12}{10} = \\frac{6}{5} = 1 + \\frac{1}{5} = 120\\,\\%$." }
    ]
  },
  "5G1": { // cours : js/data/cours/5G1.js
    "flashcards": [
      { "q": "Quelles sont les coordonnées de l'origine d'un repère ?", "a": "$O(0 ; 0)$ : abscisse 0 et ordonnée 0." },
      { "q": "Dans les coordonnées d'un point $M(3 ; -4)$, quel nombre est l'abscisse ?", "a": "$3$ est l'**abscisse** (lu sur l'axe horizontal) et $-4$ est l'**ordonnée** (lu sur l'axe vertical)." },
      { "q": "Sur une droite graduée, où se situent les nombres négatifs par rapport à zéro ?", "a": "À **gauche** de l'origine 0 (ou vers le bas si la graduation est verticale)." },
      { "q": "Que peut-on dire de l'abscisse du milieu $M$ d'un segment $[AB]$ ?", "a": "L'abscisse de $M$ est la **moyenne** des abscisses de $A$ et $B$ : $$x_M = \\frac{x_A + x_B}{2}$$" },
      { "q": "Quel est le symétrique de $A(2 ; 5)$ par rapport à l'axe des abscisses ?", "a": "$A'(2 ; -5)$ : l'abscisse est conservée, l'ordonnée change de signe." },
      { "q": "Sur une droite graduée, quelle est la distance entre $A(-3)$ et $B(4)$ ?", "a": "$AB = 4 - (-3) = 7$ unités." }
    ]
  },
  "5G2": { // cours : js/data/cours/5G2.js
    "flashcards": [
      { "q": "Si $A'$ est le symétrique de $A$ par rapport à $O$, que vaut la distance $OA'$ ?", "a": "$OA' = OA$ car $O$ est le milieu de $[AA']$." },
      { "q": "Quel rôle joue le centre de symétrie $O$ pour tout point $M$ et son symétrique $M'$ ?", "a": "Le point $O$ est le **milieu du segment $[MM']$**." },
      { "q": "Quelle est l'image d'un angle de 50° par symétrie centrale ?", "a": "Un angle de **50°** (la symétrie centrale conserve la mesure des angles)." },
      { "q": "Quelle est l'image d'une droite $(d)$ par une symétrie centrale ?", "a": "Une droite $(d')$ qui est **parallèle** à $(d)$." },
      { "q": "À quel mouvement correspond une symétrie centrale ?", "a": "À un **demi-tour** autour du centre : la figure tourne de $180^\\circ$ autour de ce point." },
      { "q": "Que deviennent deux droites parallèles par un demi-tour ?", "a": "Elles ont pour images deux droites **parallèles**." },
      { "q": "Quel est le centre de symétrie d'un parallélogramme ?", "a": "Le point d'intersection de ses diagonales." },
      { "q": "Un triangle peut-il avoir un centre de symétrie ?", "a": "Non, jamais." }
    ]
  },
  "5G3": { // cours : js/data/cours/5G3.js
    "flashcards": [
      { "q": "Quelle est la somme des 3 angles d'un triangle ?", "a": "$180^\\circ$." },
      { "q": "Que peut-on dire de deux angles alternes-internes formés par deux droites parallèles coupées par une sécante ?", "a": "Ils ont **la même mesure**." },
      { "q": "Dans un triangle isocèle en A, l'angle au sommet mesure 40°. Que valent les deux autres angles ?", "a": "$$180 - 40 = 140 \\quad \\implies \\quad 140 \\div 2 = 70^\\circ \\text{ chacun}$$" },
      { "q": "Que valent les angles d'un triangle équilatéral ?", "a": "Chaque angle mesure exactement **60°** ($180^\\circ \\div 3 = 60^\\circ$)." },
      { "q": "Deux droites coupées par une sécante forment deux angles correspondants égaux. Que peut-on en déduire ?", "a": "Les deux droites sont **parallèles** (réciproque de la propriété des angles correspondants)." },
      { "q": "Quel est le complémentaire d'un angle de $35^\\circ$ ? Et son supplémentaire ?", "a": "Complémentaire : $90^\\circ - 35^\\circ = 55^\\circ$. Supplémentaire : $180^\\circ - 35^\\circ = 145^\\circ$." },
      { "q": "Comment démontre-t-on que la somme des angles d'un triangle $ABC$ vaut $180^\\circ$ ?", "a": "On trace la parallèle à $(BC)$ passant par $A$ : les angles **alternes-internes** reportent $\\widehat{ABC}$ et $\\widehat{ACB}$ de part et d'autre de $\\widehat{BAC}$, et les trois angles forment un **angle plat**." },
      { "q": "Un triangle a deux angles de même mesure. Que peut-on en déduire ?", "a": "Il est **isocèle** ; son sommet principal est le sommet du troisième angle." }
    ]
  },
  "5P1": { // cours : js/data/cours/5P1.js
    "flashcards": [
      { "q": "Que représente un graphique dont les points sont alignés avec l'origine ?", "a": "Une situation de proportionnalité." },
      { "q": "Calculer $25\\,\\%$ de $80$ €.", "a": "Prendre $25\\,\\%$, c'est prendre le quart : $80 \\div 4 = 20$ €." },
      { "q": "Comment calcule-t-on $20\\,\\%$ d'une somme de $60$ € ?", "a": "$\\frac{20}{100} \\times 60 = 0{,}2 \\times 60 = 12$ €." },
      { "q": "Que signifie une échelle $\\frac{1}{200}$ sur un plan d'architecte ?", "a": "$1\\text{ cm}$ sur le plan représente $200\\text{ cm}$, soit $2\\text{ m}$, dans la réalité." },
      { "q": "$4$ stylos coûtent $6$ €. Combien coûtent $10$ stylos ?", "a": "$1$ stylo coûte $1{,}50$ €, donc $10$ stylos coûtent $15$ €." },
      { "q": "Quel pourcentage représentent $7$ élèves sur $25$ ?", "a": "$\\frac{7}{25} = \\frac{28}{100} = 28\\,\\%$." }
    ]
  },
  "5N4": { // cours : js/data/cours/5N4.js
    "flashcards": [
      { "q": "Combien vaut $12^2$ de tête ?", "a": "$12 \\times 12 = 144$." },
      { "q": "Que vaut le cube de $10$ ?", "a": "$10^3 = 10 \\times 10 \\times 10 = 1\\,000$." },
      { "q": "Combien vaut $3^3$ ?", "a": "$3 \\times 3 \\times 3 = 27$." },
      { "q": "Dans $4 + 3 \\times 2^3$, quelle opération effectue-t-on en premier ?", "a": "La puissance $2^3 = 8$, puis la multiplication $3 \\times 8 = 24$, enfin l'addition : $4 + 24 = 28$." },
      { "q": "Écrire $64$ comme un carré, puis comme un cube.", "a": "$64 = 8 \\times 8 = 8^2$ et $64 = 4 \\times 4 \\times 4 = 4^3$." },
      { "q": "Quel nombre positif a pour carré $144$ ?", "a": "$12$, car $12^2 = 144$." },
      { "q": "Combien vaut $0^2$ ?", "a": "$0 \\times 0 = 0$." },
      { "q": "Calculer $0{,}5^2$.", "a": "$0{,}5 \\times 0{,}5 = 0{,}25$." }
    ]
  },
  "5N5": { // cours : js/data/cours/5N5.js
    "flashcards": [
      { "q": "Comment simplifier l'écriture $x \\times 5$ ?", "a": "On écrit $5x$ (le coefficient numérique se place devant la lettre)." },
      { "q": "Que vaut $2x + 3$ pour $x = 4$ ?", "a": "$2 \\times 4 + 3 = 8 + 3 = 11$." },
      { "q": "Comment simplifie-t-on l'écriture $3 \\times x + 5 \\times y$ ?", "a": "$$3x + 5y$$\n*(On omet le signe $\\times$ devant les lettres)*." },
      { "q": "Développer l'expression $4(x + 7)$.", "a": "$$4 \\times x + 4 \\times 7 = 4x + 28$$" },
      { "q": "Que signifie tester si $x = 3$ vérifie l'égalité $2x + 1 = 7$ ?", "a": "On remplace $x$ par 3 : $2 \\times 3 + 1 = 6 + 1 = 7$. Les deux membres sont égaux, donc l'égalité est vraie pour $x = 3$." },
      { "q": "Réduire $5a + 3a$.", "a": "$5a + 3a = (5 + 3)a = 8a$." },
      { "q": "Trouver $x$ tel que $7x = 56$.", "a": "$x = 56 \\div 7 = 8$ (vérification : $7 \\times 8 = 56$)." },
      { "q": "Factoriser complètement $6x + 15$.", "a": "$6x + 15 = 3 \\times 2x + 3 \\times 5 = 3(2x + 5)$." },
      { "q": "$3(x + 5)$ est-il une somme ou un produit ?", "a": "Un **produit** : la dernière opération effectuée est la multiplication par $3$." },
      { "q": "Comment prouver qu'une affirmation générale est fausse ?", "a": "Avec un **contre-exemple** : une seule valeur pour laquelle elle n'est pas vérifiée." },
      { "q": "Pourquoi la somme de deux nombres pairs est-elle paire ?", "a": "$2n + 2p = 2(n + p)$ : c'est le double d'un entier." }
    ]
  },
  "5G4": { // cours : js/data/cours/5G4.js
    "flashcards": [
      { "q": "Comment s'appelle le point d'intersection des trois hauteurs d'un triangle ?", "a": "L'**orthocentre**." },
      { "q": "Comment s'appelle le point de concours des trois médianes d'un triangle ?", "a": "Le **centre de gravité**." },
      { "q": "Pourquoi une médiane partage-t-elle un triangle en deux triangles de même aire ?", "a": "Les deux triangles ont des bases de même longueur (le milieu coupe le côté en deux) et la même hauteur, issue du sommet commun." },
      { "q": "Deux triangles ont des bases de même longueur et la même hauteur relative à ces bases. Que peut-on dire de leurs aires ?", "a": "Elles sont **égales**, même si les triangles n'ont pas la même forme." },
      { "q": "Que représente le point de concours des trois médiatrices d'un triangle ?", "a": "Le **centre du cercle circonscrit** au triangle (qui passe par les 3 sommets car il est équidistant de ceux-ci)." },
      { "q": "Un triangle de côtés 3 cm, 4 cm et 8 cm est-il constructible ?", "a": "Non : en traçant le segment de $8\\text{ cm}$, les arcs de rayons $3\\text{ cm}$ et $4\\text{ cm}$ ne se coupent pas, car $3 + 4 = 7$ est trop court." },
      { "q": "Que peut-on dire d'un point situé sur la médiatrice de $[AB]$ ?", "a": "Il est à égale distance de $A$ et de $B$." },
      { "q": "Aire d'un triangle rectangle dont les côtés de l'angle droit mesurent $6\\text{ cm}$ et $9\\text{ cm}$ ?", "a": "$\\frac{6 \\times 9}{2} = 27\\text{ cm}^2$." }
    ]
  },
  "5G5": { // cours : js/data/cours/5G5.js
    "flashcards": [
      { "q": "Quelle est la propriété des diagonales d'un parallélogramme ?", "a": "Elles se coupent en leur milieu." },
      { "q": "Qu'est-ce qu'un losange ?", "a": "Un parallélogramme qui a ses 4 côtés de même longueur (ou ses diagonales perpendiculaires)." },
      { "q": "Quelle est la formule de l'aire d'un parallélogramme de base b et de hauteur h ?", "a": "$$\\mathcal{A} = \\text{base} \\times \\text{hauteur} = b \\times h$$" },
      { "q": "Que sait-on des diagonales d'un rectangle ?", "a": "Elles se coupent en leur milieu et ont la même longueur." },
      { "q": "Un parallélogramme a un angle droit. Quelle est sa nature ?", "a": "C'est un **rectangle**." },
      { "q": "Aire d'un parallélogramme de base $6\\text{ cm}$ et de hauteur $3{,}5\\text{ cm}$ ?", "a": "$6 \\times 3{,}5 = 21\\text{ cm}^2$." }
    ]
  },
  "5G7": { // cours : js/data/cours/5G7.js
    "flashcards": [
      {
        "q": "Combien de $\\text{cm}^2$ dans $1\\text{ m}^2$ ?",
        "a": "$1\\text{ m}^2 = 100\\text{ dm}^2 = 10\\,000\\text{ cm}^2$."
      },
      {
        "q": "Combien de $\\text{m}^2$ dans un hectare ?",
        "a": "$1\\text{ ha} = 10\\,000\\text{ m}^2$ (un carré de $100\\text{ m}$ de côté)."
      },
      {
        "q": "Combien de $\\text{m}^2$ dans un are ?",
        "a": "$1\\text{ a} = 100\\text{ m}^2$ (un carré de $10\\text{ m}$ de côté)."
      },
      {
        "q": "Quelle est la formule de l'aire d'un triangle ?",
        "a": "$$\\mathcal{A} = \\dfrac{\\text{base} \\times \\text{hauteur}}{2}$$"
      },
      {
        "q": "Quelle est la formule de l'aire d'un disque de rayon $R$ ?",
        "a": "$$\\mathcal{A} = \\pi \\times R^2$$"
      },
      {
        "q": "Aire d'un disque de rayon $4\\text{ cm}$, valeur exacte ?",
        "a": "$\\pi \\times 4^2 = 16\\pi\\text{ cm}^2$, soit environ $50{,}3\\text{ cm}^2$."
      }
    ]
  },
  "5G6": { // cours : js/data/cours/5G6.js
    "flashcards": [
      { "q": "Quelle est la formule générale du volume d'un prisme droit ou d'un cylindre ?", "a": "$V = \\text{Aire de la base} \\times \\text{hauteur} = \\mathcal{B} \\times h$." },
      { "q": "Combien de faces latérales rectangulaires possède un prisme droit à base pentagonale (5 côtés) ?", "a": "5 faces latérales (autant que de côtés sur la base polygonale)." },
      { "q": "Combien de litres contient un volume de $12\\text{ dm}^3$ ?", "a": "$12\\text{ L}$, car $1\\text{ dm}^3 = 1\\text{ L}$." },
      { "q": "Comment obtient-on un cylindre de révolution ?", "a": "En faisant tourner un rectangle autour de l'un de ses côtés." },
      { "q": "Quelle est l'aire de la base d'un cylindre de rayon 4 cm ?", "a": "$\\pi \\times 4^2 = 16\\pi\\text{ cm}^2$." },
      { "q": "Combien d'arêtes possède un prisme droit à base triangulaire ?", "a": "$9$ arêtes ($3$ par base et $3$ arêtes latérales)." },
      { "q": "Combien de litres dans $1\\text{ m}^3$ ?", "a": "$1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L}$." },
      { "q": "Quelle est l'aire d'un disque de rayon $R$ ?", "a": "$\\mathcal{A} = \\pi \\times R^2$ (et le périmètre du cercle est $2 \\times \\pi \\times R$)." },
      { "q": "Quelle est l'aire exacte d'un disque de diamètre $10\\text{ cm}$ ?", "a": "$R = 5\\text{ cm}$, donc $\\mathcal{A} = \\pi \\times 5^2 = 25\\pi\\text{ cm}^2$." },
      { "q": "En perspective cavalière, comment dessine-t-on la face avant d'un solide ?", "a": "En vraie grandeur." },
      { "q": "En perspective cavalière, que sont les fuyantes ?", "a": "Des segments parallèles entre eux, inclinés et de longueur réduite, qui représentent les arêtes perpendiculaires à la face avant." },
      { "q": "En perspective cavalière, comment dessine-t-on les arêtes cachées ?", "a": "En pointillés." }
    ]
  },
  "5D1": { // cours : js/data/cours/5D1.js
    "flashcards": [
      { "q": "Comment convertir une fréquence de 0,35 en pourcentage ?", "a": "On multiplie par $100$ : $0{,}35 \\times 100 = 35$, donc $0{,}35 = 35\\,\\%$." },
      { "q": "Quel angle représente 25% dans un diagramme circulaire ?", "a": "$25\\,\\% \\times 360^\\circ = 90^\\circ$ (un quart de cercle)." },
      { "q": "Comment calcule-t-on la fréquence d'une valeur en statistique ?", "a": "$$\\text{Fréquence} = \\frac{\\text{Effectif de la valeur}}{\\text{Effectif total}}$$" },
      { "q": "Que vaut la somme de toutes les fréquences en pourcentage d'une série ?", "a": "Elle est **toujours égale à 100 %** (ou 1 sous forme décimale)." },
      { "q": "Comment calcule-t-on la moyenne des trois notes : 12, 14 et 16 ?", "a": "$$\\frac{12 + 14 + 16}{3} = \\frac{42}{3} = 14$$" },
      { "q": "Dans un diagramme circulaire représentant $20$ élèves, quel angle correspond à un élève ?", "a": "$360^\\circ \\div 20 = 18^\\circ$." },
      { "q": "Quelle représentation choisir pour montrer les parts d'un tout ?", "a": "Un **diagramme circulaire**." },
      { "q": "Quelle représentation choisir pour comparer plusieurs catégories ?", "a": "Un **diagramme en barres**." },
      { "q": "Quelle représentation choisir pour montrer une évolution au fil du temps ?", "a": "Un **graphique cartésien**." },
      { "q": "Pourquoi se méfier d'un diagramme en barres dont l'axe vertical ne part pas de $0$ ?", "a": "Les hauteurs des barres ne sont plus proportionnelles aux valeurs : une petite différence paraît énorme." },
      { "q": "Si on ajoute $2$ à toutes les valeurs d'une liste, que devient la moyenne ?", "a": "Elle augmente de $2$." },
      { "q": "Par quel signe commence toute formule dans un tableur ?", "a": "Par le signe `=`, comme dans `=SOMME(B2:E2)`." }
    ]
  },
  "5D2": { // cours : js/data/cours/5D2.js
    "flashcards": [
      { "q": "Quelle est la probabilité d'obtenir un 5 sur un dé équilibré à 6 faces ?", "a": "$\\frac{1}{6}$." },
      { "q": "Quelle est la probabilité d'un événement impossible ?", "a": "0." },
      { "q": "Quelle est la probabilité d'un événement certain ?", "a": "$1$ (il se produit à coup sûr)." },
      { "q": "Au lancer d'un dé cubique équilibré à 6 faces, quelle est la probabilité d'obtenir un nombre pair ?", "a": "$$\\frac{3}{6} = \\frac{1}{2} = 0{,}5 \\quad (\\text{issues favorables : } 2, 4, 6)$$" },
      { "q": "On choisit une lettre au hasard dans MATHEMATIQUES. Probabilité d'obtenir A ?", "a": "Il y a $2$ A sur $13$ lettres : $\\frac{2}{13}$." },
      { "q": "Qu'est-ce qu'une issue ?", "a": "Un résultat possible d'une expérience aléatoire (par exemple « obtenir $5$ » avec un dé)." }
    ]
  },
  "5P2": { // cours : js/data/cours/5P2.js
    "flashcards": [
      { "q": "Quelle est la formule liant distance, vitesse et temps ?", "a": "$d = v \\times t$." },
      { "q": "Comment convertir $15$ minutes en heure décimale ?", "a": "$\\frac{15}{60} = 0{,}25\\text{ h}$." },
      { "q": "Que signifie la phrase « la grandeur y dépend de la grandeur x » ?", "a": "Cela signifie qu'à chaque valeur choisie pour $x$, correspond une valeur déterminée pour $y$ (on dit que $y$ est fonction de $x$)." },
      { "q": "Dans un tableau de valeurs, quelle ligne contient la grandeur de départ ?", "a": "Généralement la **première ligne** (abscisses $x$), la deuxième ligne contient les valeurs dépendantes (ordonnées $y$)." },
      { "q": "Comment trace-t-on une courbe représentant une grandeur dépendante ?", "a": "On place dans un repère les points $(x ; y)$ issus du tableau de valeurs, puis on les relie à main levée avec un tracé soigné." },
      { "q": "Un train parcourt $150\\text{ km}$ en $2\\text{ h}$. Quelle est sa vitesse moyenne ?", "a": "$v = \\frac{150}{2} = 75\\text{ km/h}$." }
    ]
  },
  "5A1": { // cours : js/data/cours/5A1.js
    "flashcards": [
      { "q": "De quel angle doit-on tourner pour tracer un carré dans Scratch ?", "a": "$90^\\circ$ (car $\\frac{360^\\circ}{4} = 90^\\circ$)." },
      { "q": "De quel angle doit-on tourner pour tracer un triangle équilatéral ?", "a": "$120^\\circ$ (car $\\frac{360^\\circ}{3} = 120^\\circ$)." },
      { "q": "De quel angle le lutin doit-il tourner pour tracer un hexagone régulier ?", "a": "$360^\\circ \\div 6 = 60^\\circ$." },
      { "q": "Combien de fois est exécutée l'instruction située dans un bloc « répéter 5 fois » ?", "a": "Exactement **5 fois** de suite." },
      { "q": "Que fait le bloc « avancer de 50 » dans Scratch ?", "a": "Il déplace le lutin de 50 pas dans la direction vers laquelle il est orienté." },
      { "q": "Que contient le bloc « réponse » dans Scratch ?", "a": "Ce que l'utilisateur a saisi après le bloc « demander … et attendre »." },
      { "q": "Dans le calcul imbriqué « (réponse + 2) * 3 », quel calcul est effectué en premier ?", "a": "Le bloc le plus à l'intérieur : « réponse + 2 ». On multiplie ensuite le résultat par $3$." }
    ]
  }};

window.MATHS_EXERCISES_5E = {
  "5N1": [
    {
      "id": "5N1-1",
      "chapterId": "5N1",
      "tier": 1,
      "title": "Priorités opératoires simples",
      "statement": "Calculer la valeur de l'expression suivante :\n$$A = 7 + 4 \\times 5$$",
      "type": "exact",
      "answer": "27",
      "hint1": "La multiplication est prioritaire sur l'addition.",
      "hint2": "Effectue d'abord $4 \\times 5 = 20$, puis ajoute $7$.",
      "solution": "La multiplication est prioritaire :\n$$A = 7 + 20 = 27$$",
      "skill": "Calculer"
    },
    {
      "id": "5N1-2",
      "chapterId": "5N1",
      "tier": 2,
      "title": "Calcul avec parenthèses",
      "statement": "Calculer :\n$$B = (18 - 6) \\div 3 + 2 \\times 4$$",
      "type": "exact",
      "answer": "12",
      "hint1": "Effectue d'abord le calcul entre parenthèses, puis la division et la multiplication.",
      "hint2": "La division donne $(18 - 6) \\div 3 = 4$ et la multiplication $2 \\times 4 = 8$. Il reste à additionner.",
      "solution": "$$B = 12 \\div 3 + 8 = 4 + 8 = 12$$",
      "skill": "Calculer"
    },
    {
      "id": "5N1-3",
      "chapterId": "5N1",
      "tier": 3,
      "title": "Produit de deux parenthèses",
      "statement": "Calculer la valeur numérique de :\n$$C = (24 - 9) \\times (3 + 5)$$",
      "type": "exact",
      "answer": "120",
      "hint1": "Priorité aux parenthèses : calcule séparément le contenu de chacune.",
      "hint2": "$24 - 9 = 15$ et $3 + 5 = 8$. Il reste à effectuer le produit de ces deux résultats.",
      "solution": "$$C = 15 \\times 8 = 120$$",
      "skill": "Calculer"
    },
    {
      "id": "5N1-4",
      "chapterId": "5N1",
      "tier": 4,
      "title": "Défi : Crochets et parenthèses imbriquées",
      "statement": "Calculer la valeur exacte de l'expression :\n$$D = [48 - (3 \\times 7 - 5)] \\div 4 + 6 \\times (14 - 3 \\times 3)$$",
      "type": "exact",
      "answer": "38",
      "hint1": "Traite séparément les deux blocs : dans le crochet, commence par la parenthèse la plus intérieure ; dans la seconde parenthèse, le produit est prioritaire. Additionne seulement à la fin.",
      "hint2": "Première étape, dans le crochet : $3 \\times 7 - 5 = 16$, ce qui donne $[48 - 16]$.",
      "solution": "1. Crochet : $[48 - 16] \\div 4 = 32 \\div 4 = 8$.\n2. Produit : $6 \\times (14 - 9) = 6 \\times 5 = 30$.\n3. Total : $D = 8 + 30 = 38$.",
      "skill": "Calculer"
    }
  ],
  "5N2": [
    {
      "id": "5N2-1",
      "chapterId": "5N2",
      "tier": 1,
      "title": "Addition de deux négatifs",
      "statement": "Calculer la somme suivante :\n$$S = (-5) + (-8)$$",
      "type": "exact",
      "answer": "-13",
      "hint1": "Deux nombres négatifs s'additionnent en gardant le signe moins.",
      "hint2": "Additionne les distances à zéro, $5 + 8$, puis garde le signe commun.",
      "solution": "On additionne les distances à zéro et on garde le signe commun négatif :\n$$S = -(5 + 8) = -13$$",
      "skill": "Calculer"
    },
    {
      "id": "5N2-2",
      "chapterId": "5N2",
      "tier": 2,
      "title": "Addition de signes contraires",
      "statement": "Calculer :\n$$T = (-12) + 7$$",
      "type": "exact",
      "answer": "-5",
      "hint1": "Lequel des deux nombres est le plus loin de zéro ? Il donne son signe au résultat.",
      "hint2": "Le résultat sera négatif : $-(12 - 7)$.",
      "solution": "La plus grande distance à zéro est celle de $-12$, donc le résultat est négatif :\n$$T = -(12 - 7) = -5$$",
      "skill": "Calculer"
    },
    {
      "id": "5N2-3",
      "chapterId": "5N2",
      "tier": 3,
      "title": "Soustraction de nombres relatifs",
      "statement": "Calculer la différence :\n$$D = 15 - (-9)$$",
      "type": "exact",
      "answer": "24",
      "hint1": "Soustraire un nombre négatif revient à ajouter son opposé : $a - (-b) = a + b$.",
      "hint2": "Ici, $-(-9)$ devient $+9$ : il reste à calculer une somme de deux nombres positifs.",
      "solution": "$$D = 15 + 9 = 24$$",
      "skill": "Calculer"
    },
    {
      "id": "5N2-4",
      "chapterId": "5N2",
      "tier": 4,
      "title": "Défi : Chaîne de calculs de relatifs avec crochets",
      "statement": "Calculer la valeur exacte de l'expression :\n$$E = (-22) - [(-14) + 8 - (-9)] + (-11)$$",
      "type": "exact",
      "answer": "-36",
      "hint1": "Commence par l'intérieur du crochet ; soustraire un nombre revient à ajouter son opposé.",
      "hint2": "Première étape, dans le crochet : $(-14) + 8 = -6$. Il reste à soustraire $(-9)$, c'est-à-dire à ajouter son opposé.",
      "solution": "1. Intérieur du crochet : $(-14) + 8 + 9 = 3$.\n2. Remplacement : $E = (-22) - 3 + (-11) = -36$.",
      "skill": "Calculer"
    }
  ],
  "5N3": [
    {
      "id": "5N3-1",
      "chapterId": "5N3",
      "tier": 1,
      "title": "Fractions égales : numérateur manquant",
      "statement": "Compléter pour trouver le nombre manquant $x$ :\n$$\\frac{3}{7} = \\frac{x}{35}$$",
      "type": "exact",
      "answer": "15",
      "hint1": "Cherche par quel nombre multiplier le dénominateur 7 pour obtenir 35.",
      "hint2": "$7 \\times 5 = 35$. Multiplie aussi le numérateur 3 par le même nombre.",
      "solution": "$$\\frac{3 \\times 5}{7 \\times 5} = \\frac{15}{35} \\implies x = 15$$",
      "skill": "Calculer"
    },
    {
      "id": "5N3-2",
      "chapterId": "5N3",
      "tier": 2,
      "title": "Addition de fractions de même dénominateur",
      "statement": "Calculer sous forme de fraction :\n$$S = \\frac{4}{11} + \\frac{5}{11}$$",
      "type": "exact",
      "answer": "9/11",
      "acceptUnreduced": true,
      "hint1": "Les deux fractions ont le même dénominateur : que garde-t-on, qu'additionne-t-on ?",
      "hint2": "Garde le dénominateur 11 et additionne les numérateurs : $4 + 5$. Le dénominateur ne change pas.",
      "solution": "$$S = \\frac{4 + 5}{11} = \\frac{9}{11}$$",
      "skill": "Calculer"
    },
    {
      "id": "5N3-3",
      "chapterId": "5N3",
      "tier": 3,
      "title": "Addition avec dénominateurs multiples",
      "statement": "Calculer sous forme de fraction :\n$$A = \\frac{2}{3} + \\frac{5}{12}$$",
      "type": "exact",
      "answer": "13/12",
      "acceptUnreduced": true,
      "hint1": "Pour additionner, il faut un même dénominateur : cherche un multiple commun de 3 et de 12.",
      "hint2": "$12 = 3 \\times 4$ : multiplie le numérateur et le dénominateur de $\\frac{2}{3}$ par 4, puis additionne les numérateurs.",
      "solution": "$$A = \\frac{2 \\times 4}{3 \\times 4} + \\frac{5}{12} = \\frac{8}{12} + \\frac{5}{12} = \\frac{13}{12}$$",
      "skill": "Calculer"
    },
    {
      "id": "5N3-4",
      "chapterId": "5N3",
      "tier": 4,
      "title": "Défi : Enchaînement de 3 fractions avec parenthèses",
      "statement": "Calculer sous forme de fraction :\n$$F = \\frac{7}{4} - \\left(\\frac{1}{2} + \\frac{3}{8}\\right)$$",
      "type": "exact",
      "answer": "7/8",
      "acceptUnreduced": true,
      "hint1": "Commence par la parenthèse : écris les deux fractions avec un même dénominateur. Fais de même ensuite pour la soustraction.",
      "hint2": "Première étape, dans la parenthèse : $\\frac{1}{2} = \\frac{4}{8}$.",
      "solution": "$$F = \\frac{7}{4} - \\left(\\frac{1}{2} + \\frac{3}{8}\\right) = \\frac{7}{4} - \\left(\\frac{4}{8} + \\frac{3}{8}\\right) = \\frac{7}{4} - \\frac{7}{8} = \\frac{14}{8} - \\frac{7}{8} = \\frac{7}{8}.$$",
      "skill": "Calculer"
    },
    {
      "id": "5N3-5",
      "chapterId": "5N3",
      "tier": 3,
      "title": "Addition avec dénominateurs quelconques",
      "statement": "Calculer sous forme de fraction :\n$$A = \\frac{3}{10} + \\frac{5}{6}$$",
      "type": "exact",
      "answer": "17/15",
      "acceptUnreduced": true,
      "hint1": "Aucun dénominateur n'est multiple de l'autre : récite les multiples de 10 jusqu'à trouver un multiple de 6.",
      "hint2": "$30$ est un multiple commun de $10$ et $6$ : on a $\\frac{3}{10} = \\frac{9}{30}$. Transforme $\\frac{5}{6}$ de la même façon, additionne.",
      "solution": "$30 = 10 \\times 3 = 6 \\times 5$ est un multiple commun de $10$ et $6$.\n$$A = \\frac{3 \\times 3}{10 \\times 3} + \\frac{5 \\times 5}{6 \\times 5} = \\frac{9}{30} + \\frac{25}{30} = \\frac{34}{30} = \\frac{34 \\div 2}{30 \\div 2} = \\frac{17}{15}$$",
      "skill": "Calculer"
    },
    {
      "id": "5N3-6",
      "chapterId": "5N3",
      "tier": 2,
      "title": "Écrire une fraction avec sa partie entière",
      "statement": "Compléter avec l'entier $x$ manquant :\n$$\\frac{23}{4} = x + \\frac{3}{4}$$",
      "type": "exact",
      "answer": "5",
      "hint1": "Effectue la division euclidienne du numérateur par le dénominateur : le quotient est la partie entière.",
      "hint2": "Cherche combien de fois $4$ entre dans $23$ : il doit rester $3$.",
      "solution": "$23 = 4 \\times 5 + 3$, donc $$\\frac{23}{4} = \\frac{20}{4} + \\frac{3}{4} = 5 + \\frac{3}{4}$$ d'où $x = 5$.",
      "skill": "Calculer"
    }
  ],
  "5N4": [
    {
      "id": "5N4-1",
      "chapterId": "5N4",
      "tier": 1,
      "title": "Écriture sous la forme d'un carré ou d'un cube",
      "statement": "Écrire le produit suivant avec un exposant (écrire par exemple 2^3) :\n$$A = 6 \\times 6 \\times 6$$",
      "type": "exact",
      "answer": "6^3",
      "hint1": "Un carré ou un cube s'écrit avec un exposant : le nombre répété s'écrit en bas.",
      "hint2": "Compte combien de fois le facteur 6 apparaît dans le produit : ce nombre est l'exposant.",
      "solution": "$$6 \\times 6 \\times 6 = 6^3$$ (« $6$ au cube »).",
      "skill": "Calculer"
    },
    {
      "id": "5N4-2",
      "chapterId": "5N4",
      "tier": 2,
      "title": "Retrouver le nombre positif dont le carré est donné",
      "statement": "Retrouver le nombre positif $x$ dont le carré est $81$ :\n$$x^2 = 81$$",
      "type": "exact",
      "answer": "9",
      "hint1": "Quel nombre entier positif multiplié par lui-même donne 81 dans les tables de multiplication ?",
      "hint2": "$8 \\times 8 = 64$ est trop petit : essaie l'entier suivant.",
      "solution": "Comme $9 \\times 9 = 81$, le nombre positif dont le carré est 81 est **9**.",
      "skill": "Raisonner"
    },
    {
      "id": "5N4-3",
      "chapterId": "5N4",
      "tier": 3,
      "title": "Comparaison de deux puissances : 2³ et 3²",
      "statement": "Comparer $2^3$ et $3^2$. Choisir le bon symbole pour compléter :\n$$2^3 \\dots 3^2$$",
      "type": "mcq",
      "options": [
        "$<$",
        "$>$",
        "$=$"
      ],
      "correctIndex": 0,
      "answer": "$<$",
      "hint1": "Calcule séparément chaque puissance : $2^3 = 2 \\times 2 \\times 2$ et $3^2 = 3 \\times 3$.",
      "hint2": "On obtient $2 \\times 2 \\times 2 = 8$ d'un côté ; calcule l'autre de la même façon, puis compare les deux nombres.",
      "solution": "1. $2^3 = 2 \\times 2 \\times 2 = 8$.\n2. $3^2 = 3 \\times 3 = 9$.\nComme $8 < 9$, on conclut : **$2^3 < 3^2$**.",
      "skill": "Raisonner"
    },
    {
      "id": "5N4-4",
      "chapterId": "5N4",
      "tier": 4,
      "title": "Calcul complexe et priorités opératoires avec puissances",
      "statement": "Calculer la valeur exacte de l'expression suivante en respectant les priorités opératoires :\n$$A = 4 \\times (2 + 3)^2 - 3 \\times 2^3$$",
      "type": "exact",
      "answer": "76",
      "hint1": "Rappel des priorités : parenthèses, puis carrés et cubes, puis multiplications, enfin soustraction.",
      "hint2": "$(2 + 3)^2 = 5^2 = 25$ et $2^3 = 8$. Il reste $4 \\times 25 - 3 \\times 8$, à calculer en commençant par les multiplications.",
      "solution": "1. Parenthèses : $(2 + 3) = 5$.\n2. Carré et cube : $5^2 = 25$ et $2^3 = 8$.\n3. Multiplications : $4 \\times 25 = 100$ et $3 \\times 8 = 24$.\n4. Soustraction : $$A = 100 - 24 = 76$$",
      "skill": "Calculer"
    },
    {
      "id": "5N4-5",
      "chapterId": "5N4",
      "tier": 2,
      "title": "Écrire un nombre comme un cube",
      "statement": "Compléter avec le nombre entier positif $x$ :\n$$64 = x^3$$",
      "type": "exact",
      "answer": "4",
      "hint1": "Essaie les cubes connus : un cube, c'est un nombre multiplié trois fois par lui-même.",
      "hint2": "$3^3 = 27$ est trop petit : essaie l'entier suivant.",
      "solution": "$4 \\times 4 \\times 4 = 64$, donc $64 = 4^3$ et $x = 4$. On a aussi $64 = 8^2$ : $64$ est à la fois un carré et un cube.",
      "skill": "Calculer"
    },
    {
      "id": "5N4-6",
      "chapterId": "5N4",
      "tier": 3,
      "title": "Carré d'un nombre décimal",
      "statement": "Calculer :\n$$A = 1{,}5^2$$",
      "type": "exact",
      "answer": "2,25",
      "hint1": "Écris ce carré sous la forme d'un produit de deux facteurs égaux à $1{,}5$.",
      "hint2": "Calcule $15 \\times 15$, puis place la virgule : le résultat a deux chiffres après la virgule.",
      "solution": "$$A = 1{,}5^2 = 1{,}5 \\times 1{,}5 = 2{,}25$$",
      "skill": "Calculer"
    }
  ],
  "5P1": [
    {
      "id": "5P1-1",
      "chapterId": "5P1",
      "tier": 1,
      "title": "Coefficient de proportionnalité",
      "statement": "Le prix payé est proportionnel à la masse de cerises achetée.\n\n| Masse de cerises (kg) | $4$ |\n|:-:|:-:|\n| Prix (€) | $28$ |\n\nQuel est le coefficient de proportionnalité pour passer de la masse au prix, en € par kg ?",
      "type": "exact",
      "answer": "7",
      "hint1": "Le coefficient est le nombre par lequel on multiplie la masse (1re ligne) pour obtenir le prix (2e ligne).",
      "hint2": "Cherche ce nombre : $4 \\times \\dots = 28$.",
      "solution": "$$k = \\frac{28}{4} = 7$$\nLe coefficient de proportionnalité vaut $7$ € par kg : un kilogramme de cerises coûte $7$ €.",
      "skill": "Calculer"
    },
    {
      "id": "5P1-2",
      "chapterId": "5P1",
      "tier": 2,
      "title": "Quatrième proportionnelle",
      "statement": "Le prix de $3\\text{ kg}$ de fruits est de $6$ €.\nQuel est le prix de $7\\text{ kg}$ de ces mêmes fruits ?",
      "type": "exact",
      "answer": "14",
      "hint1": "Commence par chercher le prix d'un seul kilogramme.",
      "hint2": "Un kilogramme coûte $6 \\div 3 = 2$ €. Il reste à calculer le prix de 7 kg.",
      "solution": "**Étape 1** : prix d'un kilogramme : $6 \\div 3 = 2$ €.\n**Étape 2** : prix de $7\\text{ kg}$ : $7 \\times 2 = 14$ €.\n**Conclusion** : $7\\text{ kg}$ de ces fruits coûtent $14$ €.",
      "skill": "Calculer"
    },
    {
      "id": "5P1-3",
      "chapterId": "5P1",
      "tier": 3,
      "title": "Calcul d'un pourcentage d'une quantité",
      "statement": "Dans un collège de $180$ élèves, $20\\%$ des élèves sont externes.\nCombien d'élèves sont externes ?",
      "type": "exact",
      "answer": "36",
      "hint1": "Prendre $20\\%$ d'une quantité, c'est la multiplier par $\\frac{20}{100}$.",
      "hint2": "Astuce : $10\\%$ de 180, c'est $18$ ; or $20\\%$ est le double de $10\\%$.",
      "solution": "$$N = 180 \\times 0{,}20 = 36\\text{ élèves}$$",
      "skill": "Calculer"
    },
    {
      "id": "5P1-4",
      "chapterId": "5P1",
      "tier": 4,
      "title": "Défi : Calcul de distance réelle sur carte à l'échelle",
      "statement": "Sur une carte au $1 / 25\\,000$, la distance entre deux clochers est de $8\\text{ cm}$.\n**Quelle est la distance réelle sur le terrain en kilomètres ?**",
      "type": "exact",
      "answer": "2",
      "hint1": "Sur une carte au $1 / 25\\,000$, $1\\text{ cm}$ sur la carte représente $25\\,000\\text{ cm}$ en réalité.",
      "hint2": "Calcule la distance réelle en cm : $8 \\times 25\\,000$, puis convertis en km sachant que $1\\text{ km} = 100\\,000\\text{ cm}$.",
      "solution": "1. Distance en cm : $8 \\times 25\\,000 = 200\\,000\\text{ cm}$.\n2. En km : $200\\,000 / 100\\,000 = 2\\text{ km}$.",
      "skill": "Résoudre"
    }
  ],
  "5G3": [
    {
      "id": "5G3-1",
      "chapterId": "5G3",
      "tier": 1,
      "title": "Somme des angles d'un triangle",
      "statement": "Dans un triangle $ABC$, on donne $\\widehat{A} = 50^\\circ$ et $\\widehat{B} = 70^\\circ$.\nQuelle est la mesure de l'angle $\\widehat{C}$ en degrés ?",
      "type": "exact",
      "answer": "60",
      "hint1": "La somme des 3 angles vaut $180^\\circ$.",
      "hint2": "Additionne d'abord les deux angles connus, puis retire le résultat de $180^\\circ$.",
      "solution": "$$\\widehat{C} = 180^\\circ - (50^\\circ + 70^\\circ) = 180^\\circ - 120^\\circ = 60^\\circ$$",
      "skill": "Calculer"
    },
    {
      "id": "5G3-2",
      "chapterId": "5G3",
      "tier": 2,
      "title": "Angles dans un triangle isocèle",
      "statement": "Soit un triangle $EFG$ isocèle en $E$ tel que l'angle au sommet $\\widehat{E} = 70^\\circ$.\nQuelle est la mesure de l'angle à la base $\\widehat{EFG}$ en degrés ?",
      "type": "exact",
      "answer": "55",
      "hint1": "Dans un triangle isocèle, les deux angles à la base ont la même mesure, et les trois angles totalisent $180^\\circ$.",
      "hint2": "Retire d'abord l'angle au sommet : $180^\\circ - 70^\\circ = 110^\\circ$. Ce qui reste se partage à égalité entre les deux angles à la base.",
      "solution": "$$\\widehat{EFG} = \\frac{180^\\circ - 70^\\circ}{2} = \\frac{110^\\circ}{2} = 55^\\circ$$",
      "skill": "Calculer"
    },
    {
      "id": "5G3-3",
      "chapterId": "5G3",
      "tier": 3,
      "title": "Angles alternes-internes et parallélisme",
      "statement": "Deux droites $(d)$ et $(d')$ sont coupées par une sécante $(s)$. Les deux angles alternes-internes ainsi formés mesurent $72^\\circ$ et $74^\\circ$.\nLes droites $(d)$ et $(d')$ sont-elles parallèles ?",
      "type": "mcq",
      "options": [
        "Non, car si elles étaient parallèles, ces angles alternes-internes seraient égaux",
        "Oui, car $72^\\circ$ et $74^\\circ$ sont presque égaux",
        "Oui, car deux angles alternes-internes sont toujours égaux",
        "On ne peut rien conclure sans connaître les angles correspondants"
      ],
      "correctIndex": 0,
      "explanations": [
        "Exact ! Si deux droites parallèles sont coupées par une sécante, les angles alternes-internes ont la même mesure. Ici $72^\\circ \\neq 74^\\circ$ : les droites ne sont donc pas parallèles.",
        "Non : en mathématiques, « presque égaux » ne suffit pas. Une différence de $2^\\circ$ suffit à prouver que les droites ne sont pas parallèles.",
        "Non : les angles alternes-internes ne sont égaux que lorsque les droites sont parallèles.",
        "Non : les angles alternes-internes suffisent pour conclure."
      ],
      "hint1": "Propriété : si deux droites parallèles sont coupées par une sécante, alors les angles alternes-internes ont la même mesure.",
      "hint2": "Ici les deux angles n'ont pas la même mesure : que peut-on en déduire ?",
      "solution": "On sait que : si deux droites parallèles sont coupées par une sécante, alors elles forment des angles alternes-internes de même mesure.\nOr ici $72^\\circ \\neq 74^\\circ$. Donc les droites $(d)$ et $(d')$ **ne sont pas parallèles**.",
      "skill": "Raisonner"
    },
    {
      "id": "5G3-4",
      "chapterId": "5G3",
      "tier": 4,
      "title": "Défi : Déduction d'angle sur figure combinée",
      "statement": "<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:12px 0;\">\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 270 175\" width=\"270\" height=\"175\" style=\"max-width:270px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n  <polygon points=\"20,150 130,150 84.6,95.8\" fill=\"rgba(59, 130, 246, 0.04)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n  <polygon points=\"130,150 240,150 164.9,19.9\" fill=\"rgba(59, 130, 246, 0.08)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n  <path d=\"M 77.7,101.6 L 83.5,108.5 L 90.4,102.7\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.6\" />\n  <path d=\"M 46,150 A 26,26 0 0 0 39.9,133.3\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.6\" />\n  <path d=\"M 135.7,128.7 A 22,22 0 0 0 115.9,133.1\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.6\" />\n  <path d=\"M 158.7,43.1 A 24,24 0 0 0 176.9,40.7\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.6\" />\n  <path d=\"M 214,150 A 26,26 0 0 1 227,127.5\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.8\" />\n  <circle cx=\"20\" cy=\"150\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n  <circle cx=\"130\" cy=\"150\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n  <circle cx=\"240\" cy=\"150\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n  <circle cx=\"84.6\" cy=\"95.8\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n  <circle cx=\"164.9\" cy=\"19.9\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n  <text x=\"78\" y=\"88\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">A</text>\n  <text x=\"10\" y=\"158\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">B</text>\n  <text x=\"130\" y=\"168\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">C</text>\n  <text x=\"177\" y=\"20\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">D</text>\n  <text x=\"252\" y=\"158\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">E</text>\n  <text x=\"57\" y=\"141\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"var(--text-main, #0f172a)\">40°</text>\n  <text x=\"122\" y=\"123\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"var(--text-main, #0f172a)\">55°</text>\n  <text x=\"170\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"var(--text-main, #0f172a)\">45°</text>\n  <text x=\"209\" y=\"137\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">?</text>\n</svg>\n</div>\n\nLes points $B$, $C$ et $E$ sont alignés dans cet ordre. Le triangle $ABC$ est rectangle en $A$, avec $\\widehat{ABC} = 40^\\circ$. Le point $D$ est situé du même côté de la droite $(BE)$ que $A$, avec $\\widehat{ACD} = 55^\\circ$. Dans le triangle $CDE$, on a $\\widehat{CDE} = 45^\\circ$.\n**Quelle est la mesure de l'angle $\\widehat{CED}$ en degrés ?**",
      "type": "exact",
      "answer": "60",
      "hint1": "Les points $B$, $C$ et $E$ sont alignés : les trois angles de sommet $C$ forment un angle plat.",
      "hint2": "Calcule d'abord $\\widehat{ACB}$ dans le triangle rectangle, puis $\\widehat{DCE}$, avant de passer au triangle $CDE$.",
      "solution": "1. Dans le triangle $ABC$ rectangle en $A$ : $\\widehat{ACB} = 90^\\circ - 40^\\circ = 50^\\circ$.\n2. Les points $B$, $C$ et $E$ étant alignés : $\\widehat{DCE} = 180^\\circ - 50^\\circ - 55^\\circ = 75^\\circ$.\n3. Dans le triangle $CDE$ : $\\widehat{CED} = 180^\\circ - 75^\\circ - 45^\\circ = 60^\\circ$.",
      "skill": "Résoudre"
    }
  ],
  "5G4": [
    {
      "id": "5G4-1",
      "chapterId": "5G4",
      "tier": 1,
      "title": "Aire d'un triangle (base et hauteur)",
      "statement": "Dans un triangle $ABC$, le côté $[BC]$ mesure $10\\text{ cm}$ et la hauteur issue de $A$ mesure $6\\text{ cm}$.\nCalculer l'aire du triangle $ABC$ en $\\text{cm}^2$.",
      "type": "exact",
      "answer": "30",
      "hint1": "Aire d'un triangle : on multiplie une base par la hauteur qui lui correspond, puis on divise par $2$.",
      "hint2": "Ici la base est $BC = 10\\text{ cm}$ et la hauteur relative à $[BC]$ mesure $6\\text{ cm}$.",
      "solution": "$$\\mathcal{A} = \\frac{BC \\times h}{2} = \\frac{10 \\times 6}{2} = \\frac{60}{2} = 30\\text{ cm}^2$$",
      "skill": "Calculer"
    },
    {
      "id": "5G4-2",
      "chapterId": "5G4",
      "tier": 2,
      "title": "Droites remarquables : les médiatrices",
      "statement": "Dans un triangle, les trois médiatrices des côtés sont concourantes. Que représente leur point de concours ?",
      "type": "mcq",
      "options": [
        "Le centre du cercle circonscrit au triangle",
        "Le centre de gravité du triangle",
        "L'orthocentre du triangle",
        "Le milieu du plus grand côté"
      ],
      "correctIndex": 0,
      "explanations": [
        "Exact ! Chaque point de la médiatrice de $[AB]$ est à égale distance de $A$ et de $B$ : le point de concours est à la même distance des trois sommets, c'est le centre du cercle qui passe par $A$, $B$ et $C$.",
        "Non : le centre de gravité est le point de concours des trois médianes.",
        "Non : l'orthocentre est le point de concours des trois hauteurs.",
        "Non : ce n'est vrai que dans un triangle rectangle (le centre du cercle circonscrit est alors le milieu de l'hypoténuse)."
      ],
      "hint1": "La médiatrice d'un segment est l'ensemble des points situés à égale distance de ses deux extrémités.",
      "hint2": "Un point situé sur les trois médiatrices est donc à la même distance des trois sommets.",
      "solution": "Le point $O$ de concours des médiatrices vérifie $OA = OB$ (médiatrice de $[AB]$) et $OB = OC$ (médiatrice de $[BC]$). Donc $OA = OB = OC$ : $O$ est le **centre du cercle circonscrit** au triangle.\nÀ retenir : médiatrices → cercle circonscrit ; médianes → centre de gravité ; hauteurs → orthocentre.",
      "skill": "Raisonner"
    },
    {
      "id": "5G4-3",
      "chapterId": "5G4",
      "tier": 3,
      "title": "Construction d'un triangle : un cas limite",
      "statement": "On veut construire un triangle $ABC$ tel que $AB = 4\\text{ cm}$, $BC = 6\\text{ cm}$ et $AC = 10\\text{ cm}$. Que peut-on affirmer ?",
      "type": "mcq",
      "options": [
        "Le triangle est « aplati » : $AC = AB + BC$, donc $B$ appartient au segment $[AC]$",
        "On obtient un vrai triangle car $10 < 4 + 6 + 10$",
        "On obtient un vrai triangle car le plus grand côté est $[AC]$",
        "Aucune figure n'est possible car $10 > 4 + 6$"
      ],
      "correctIndex": 0,
      "explanations": [
        "Exact ! Comme $AB + BC = 4 + 6 = 10 = AC$, les points $A$, $B$, $C$ sont alignés, avec $B$ sur le segment $[AC]$.",
        "Non : il faut comparer le plus grand côté à la somme des **deux autres** côtés seulement.",
        "Non : connaître le plus grand côté ne suffit pas, il faut le comparer à la somme des deux autres.",
        "Non : $4 + 6 = 10$, donc $10$ n'est pas plus grand que $4 + 6$. Les deux petits côtés mis bout à bout ont exactement la longueur du grand : on obtient une figure, mais les trois points sont alignés."
      ],
      "hint1": "Compare la plus grande longueur ($10\\text{ cm}$) à la somme des deux autres.",
      "hint2": "$4 + 6 = 10$ : que se passe-t-il quand il y a égalité ?",
      "solution": "Le plus grand côté mesure $AC = 10\\text{ cm}$ et $AB + BC = 4 + 6 = 10\\text{ cm}$.\nPuisque $AC = AB + BC$, le point $B$ appartient au segment $[AC]$ : les trois points sont alignés et le triangle est **aplati**.\nRappel : trois longueurs ne permettent pas toujours de construire un triangle. Ici, les arcs de rayons $4\\text{ cm}$ et $6\\text{ cm}$ tracés aux extrémités du segment $[AC]$ se touchent en un seul point du segment.",
      "skill": "Raisonner"
    },
    {
      "id": "5G4-4",
      "chapterId": "5G4",
      "tier": 4,
      "title": "Défi : Calculer une hauteur grâce à l'aire",
      "statement": "Dans un triangle $ABC$, on a $BC = 12\\text{ cm}$ et la hauteur issue de $A$ mesure $5\\text{ cm}$. De plus, $AC = 10\\text{ cm}$.\n**Quelle est la longueur, en cm, de la hauteur issue de $B$ (relative au côté $[AC]$) ?**",
      "type": "exact",
      "answer": "6",
      "hint1": "Calcule d'abord l'aire du triangle avec la base $[BC]$ : $\\dfrac{12 \\times 5}{2}$.",
      "hint2": "L'aire est la même quelle que soit la base choisie : $\\dfrac{AC \\times h_B}{2} = 30$.",
      "solution": "1. Avec la base $[BC]$ : $\\mathcal{A} = \\dfrac{12 \\times 5}{2} = 30\\text{ cm}^2$.\n2. Avec la base $[AC]$ et la hauteur $h_B$ issue de $B$ : $\\dfrac{10 \\times h_B}{2} = 30$, donc $5 \\times h_B = 30$.\n3. $h_B = 30 \\div 5 = 6\\text{ cm}$.",
      "skill": "Résoudre"
    }
  ],
  "5G7": [
  {
    "id": "5G7-1",
    "chapterId": "5G7",
    "tier": 1,
    "title": "Aire d'un triangle",
    "statement": "Un triangle a une base de $9\\text{ cm}$ et une hauteur relative à cette base de $6\\text{ cm}$. Quelle est son aire, en $\\text{cm}^2$ ?",
    "type": "exact",
    "answer": "27",
    "hint1": "L'aire d'un triangle est la moitié du produit de la base par la hauteur.",
    "hint2": "Calcule $9 \\times 6$, puis divise par $2$.",
    "solution": "$$\\mathcal{A} = \\dfrac{9 \\times 6}{2} = \\dfrac{54}{2} = 27\\text{ cm}^2$$",
    "skill": "Calculer"
  },
  {
    "id": "5G7-2",
    "chapterId": "5G7",
    "tier": 2,
    "title": "Aire d'une figure composée",
    "statement": "Un panneau est formé d'un rectangle de $10\\text{ cm}$ sur $6\\text{ cm}$, surmonté d'un triangle de même base et de hauteur $4\\text{ cm}$. Quelle est l'aire du panneau, en $\\text{cm}^2$ ?",
    "type": "exact",
    "answer": "80",
    "hint1": "Découpe le panneau en deux figures simples, calcule l'aire de chacune, puis additionne.",
    "hint2": "Le rectangle a pour aire $10 \\times 6$ ; le triangle a pour base $10\\text{ cm}$ et pour hauteur $4\\text{ cm}$.",
    "solution": "**Étape 1** : rectangle : $10 \\times 6 = 60\\text{ cm}^2$.\n**Étape 2** : triangle : $\\dfrac{10 \\times 4}{2} = 20\\text{ cm}^2$.\n**Conclusion** : $60 + 20 = 80$ ; le panneau a une aire de $80\\text{ cm}^2$.",
    "skill": "Calculer"
  },
  {
    "id": "5G7-3",
    "chapterId": "5G7",
    "tier": 3,
    "title": "Convertir des m² en cm²",
    "statement": "Compléter : $2{,}5\\text{ m}^2 = \\ldots\\text{ cm}^2$ (donner le nombre seul).",
    "type": "exact",
    "answer": "25000",
    "hint1": "Chaque unité d'aire vaut 100 fois l'unité immédiatement inférieure. Compte les rangs entre le $\\text{m}^2$ et le $\\text{cm}^2$.",
    "hint2": "Du $\\text{m}^2$ au $\\text{cm}^2$, il y a deux rangs : on multiplie par $100 \\times 100$.",
    "solution": "Du $\\text{m}^2$ au $\\text{cm}^2$ : deux rangs, on multiplie par $10\\,000$.\n$$2{,}5\\text{ m}^2 = 2{,}5 \\times 10\\,000 = 25\\,000\\text{ cm}^2$$",
    "skill": "Calculer"
  },
  {
    "id": "5G7-4",
    "chapterId": "5G7",
    "tier": 4,
    "title": "Défi : une table ronde",
    "statement": "Le plateau d'une table ronde a un diamètre de $1{,}2\\text{ m}$. On veut le recouvrir d'une nappe qui dépasse de $10\\text{ cm}$ tout autour. Quelle est l'aire de la nappe, en $\\text{m}^2$, arrondie au centième ?",
    "type": "exact",
    "answer": "1,54",
    "hint1": "La nappe est un disque plus grand que le plateau : cherche d'abord son rayon, en mètres.",
    "hint2": "Le rayon du plateau est $1{,}2 \\div 2$ m ; la nappe a un rayon plus grand de $0{,}1$ m.",
    "solution": "**Étape 1** : rayon du plateau : $1{,}2 \\div 2 = 0{,}6\\text{ m}$ ; rayon de la nappe : $0{,}6 + 0{,}1 = 0{,}7\\text{ m}$.\n**Étape 2** : $\\mathcal{A} = \\pi \\times 0{,}7^2 = 0{,}49\\pi \\approx 1{,}539\\ldots$\n**Conclusion** : la nappe a une aire d'environ $1{,}54\\text{ m}^2$.",
    "skill": "Modéliser"
  },
  {
    "id": "5G7-5",
    "chapterId": "5G7",
    "tier": 4,
    "title": "L'hectare",
    "statement": "Un terrain rectangulaire mesure $250\\text{ m}$ sur $80\\text{ m}$. Quelle est son aire ?",
    "type": "mcq",
    "options": [
      "$2\\text{ ha}$",
      "$20\\text{ ha}$",
      "$0{,}2\\text{ ha}$",
      "$200\\text{ ha}$"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : $250 \\times 80 = 20\\,000\\text{ m}^2$ et $1\\text{ ha} = 10\\,000\\text{ m}^2$, donc $2\\text{ ha}$.",
      "Ce serait $200\\,000\\text{ m}^2$ : tu as divisé par $1\\,000$ au lieu de $10\\,000$.",
      "Ce serait $2\\,000\\text{ m}^2$ seulement.",
      "Ce serait $2\\text{ km}^2$ : beaucoup trop grand pour ce terrain."
    ],
    "hint1": "Calcule l'aire en $\\text{m}^2$, puis convertis en hectares.",
    "hint2": "Un hectare est un carré de $100\\text{ m}$ de côté : il vaut $100 \\times 100$ mètres carrés.",
    "solution": "$\\mathcal{A} = 250 \\times 80 = 20\\,000\\text{ m}^2$. Or $1\\text{ ha} = 10\\,000\\text{ m}^2$, donc l'aire est $2\\text{ ha}$.",
    "skill": "Calculer"
  }
  ],
  "5G6": [
    {
      "id": "5G6-1",
      "chapterId": "5G6",
      "tier": 1,
      "title": "Volume d'un prisme droit (aire de base donnée)",
      "statement": "Un prisme droit a une base d'aire $15\\text{ cm}^2$ et une hauteur de $8\\text{ cm}$.\nCalculer son volume en $\\text{cm}^3$.",
      "type": "exact",
      "answer": "120",
      "hint1": "Volume d'un prisme droit : $\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h$.",
      "hint2": "L'aire de la base et la hauteur sont déjà données : il reste à multiplier $15$ par $8$.",
      "solution": "$$\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h = 15 \\times 8 = 120\\text{ cm}^3$$",
      "skill": "Calculer"
    },
    {
      "id": "5G6-2",
      "chapterId": "5G6",
      "tier": 2,
      "title": "Volume d'un prisme à base triangulaire",
      "statement": "Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $3\\text{ cm}$ et $4\\text{ cm}$. Sa hauteur mesure $10\\text{ cm}$.\nCalculer son volume en $\\text{cm}^3$.",
      "type": "exact",
      "answer": "60",
      "hint1": "Commence par l'aire de la base : c'est un triangle rectangle, $\\mathcal{A} = \\dfrac{3 \\times 4}{2}$.",
      "hint2": "Multiplie ensuite l'aire de la base par la hauteur du prisme ($10\\text{ cm}$).",
      "solution": "1. Aire de la base : $\\mathcal{A}_{\\text{base}} = \\dfrac{3 \\times 4}{2} = 6\\text{ cm}^2$.\n2. Volume : $\\mathcal{V} = 6 \\times 10 = 60\\text{ cm}^3$.",
      "skill": "Calculer"
    },
    {
      "id": "5G6-3",
      "chapterId": "5G6",
      "tier": 3,
      "title": "Volume d'un cylindre de révolution (valeur exacte)",
      "statement": "Un cylindre de révolution a un rayon de base $r = 3\\text{ cm}$ et une hauteur $h = 10\\text{ cm}$.\nDonner la valeur exacte de son volume sous la forme $n\\pi\\text{ cm}^3$ (saisir le nombre $n$).",
      "type": "exact",
      "answer": "90",
      "hint1": "Volume d'un cylindre : $\\mathcal{V} = \\pi r^2 \\times h$ (aire du disque de base × hauteur).",
      "hint2": "$r^2 = 3^2 = 9$, puis multiplie par la hauteur.",
      "solution": "$$\\mathcal{V} = \\pi \\times r^2 \\times h = \\pi \\times 3^2 \\times 10 = \\pi \\times 9 \\times 10 = 90\\pi\\text{ cm}^3$$\n(soit environ $282{,}7\\text{ cm}^3$).",
      "skill": "Calculer"
    },
    {
      "id": "5G6-4",
      "chapterId": "5G6",
      "tier": 4,
      "title": "Défi : Contenance d'une citerne en litres",
      "statement": "Une citerne a la forme d'un cylindre de révolution de rayon $0{,}5\\text{ m}$ et de hauteur $2\\text{ m}$.\n**Quelle est sa contenance en litres, arrondie au litre ?**\n(Rappel : $1\\text{ m}^3 = 1\\,000\\text{ L}$.)",
      "type": "exact",
      "answer": "1571",
      "hint1": "Calcule le volume en $\\text{m}^3$ avec $\\mathcal{V} = \\pi \\times r^2 \\times h$, puis convertis-le en litres. N'arrondis qu'à la fin.",
      "hint2": "Première étape : $r^2 = 0{,}5^2 = 0{,}25$.",
      "solution": "1. Volume : $\\mathcal{V} = \\pi \\times 0{,}5^2 \\times 2 = \\pi \\times 0{,}25 \\times 2 = 0{,}5\\pi\\text{ m}^3 \\approx 1{,}5708\\text{ m}^3$.\n2. Conversion : $1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L}$, donc $\\mathcal{V} \\approx 1{,}5708 \\times 1\\,000 = 1\\,570{,}8\\text{ L}$.\n3. La citerne contient environ **1 571 litres**.",
      "skill": "Résoudre"
    }
  ],
  "5D1": [
    {
      "id": "5D1-1",
      "chapterId": "5D1",
      "tier": 1,
      "title": "Calcul de l'effectif total",
      "statement": "Dans un club, il y a 8 benjamins, 12 minimes et 5 cadets.\nQuel est l'effectif total ?",
      "type": "exact",
      "answer": "25",
      "hint1": "L'effectif total est le nombre de personnes de toutes les catégories réunies.",
      "hint2": "Additionne les trois effectifs : $8 + 12 + 5$. Commence par $8 + 12$.",
      "solution": "$$N = 8 + 12 + 5 = 25$$",
      "skill": "Calculer"
    },
    {
      "id": "5D1-2",
      "chapterId": "5D1",
      "tier": 2,
      "title": "Fréquence sous forme de fraction",
      "statement": "Sur 20 élèves, 6 font du théâtre. Quelle est la fréquence de ce groupe ? (Donner une fraction)",
      "type": "exact",
      "answer": "3/10",
      "acceptUnreduced": true,
      "hint1": "Une fréquence se calcule ainsi : effectif du groupe divisé par effectif total.",
      "hint2": "Repère bien les deux nombres : l'effectif du groupe se met au numérateur, l'effectif total au dénominateur.",
      "solution": "$$\\text{Fréquence} = \\frac{6}{20} = \\frac{3}{10}$$",
      "skill": "Calculer"
    },
    {
      "id": "5D1-3",
      "chapterId": "5D1",
      "tier": 3,
      "title": "Fréquence en pourcentage",
      "statement": "Dans une classe de 25 élèves, 7 portent des lunettes.\nQuel est le pourcentage d'élèves portant des lunettes ? (Nombre sans %)",
      "type": "exact",
      "answer": "28",
      "hint1": "Pour obtenir un pourcentage, calcule la fréquence puis multiplie-la par 100.",
      "hint2": "$\\frac{7}{25} \\times 100$ : remarque que $100 = 25 \\times 4$, donc il reste à calculer $7 \\times 4$.",
      "solution": "$$\\frac{7}{25} \\times 100 = 28$$\n$28\\,\\%$ des élèves portent des lunettes.",
      "skill": "Calculer"
    },
    {
      "id": "5D1-4",
      "chapterId": "5D1",
      "tier": 4,
      "title": "Défi : Angle dans un diagramme circulaire",
      "statement": "Dans une classe de 20 élèves, 5 élèves viennent à vélo.\n**Quelle doit être la mesure en degrés de l'angle du secteur circulaire représentant ce groupe ?**",
      "type": "exact",
      "answer": "90",
      "hint1": "L'angle du secteur est proportionnel à l'effectif : le cercle complet ($360^\\circ$) représente toute la classe.",
      "hint2": "Le groupe représente $\\frac{5}{20}$ de la classe, c'est-à-dire un quart : prends cette fraction de $360^\\circ$.",
      "solution": "$$\\text{Angle} = \\frac{5}{20} \\times 360^\\circ = 0{,}25 \\times 360^\\circ = 90^\\circ$$",
      "skill": "Résoudre"
    },
    {
      "id": "5D1-5",
      "chapterId": "5D1",
      "tier": 2,
      "title": "Moyenne d'une liste de valeurs",
      "statement": "Un cycliste parcourt $12$ km, $18$ km, $9$ km et $15$ km lors de ses quatre sorties.\n**Quelle est la distance moyenne d'une sortie, en km ?**",
      "type": "exact",
      "answer": "13,5",
      "hint1": "La moyenne est la somme des valeurs divisée par le nombre de valeurs. Elle n'est pas forcément entière.",
      "hint2": "La somme des quatre distances est $54$ km : il reste à la diviser par le nombre de sorties.",
      "solution": "$$\\text{Moyenne} = \\frac{12 + 18 + 9 + 15}{4} = \\frac{54}{4} = 13{,}5 \\text{ km}$$",
      "skill": "Calculer"
    },
    {
      "id": "5D1-6",
      "chapterId": "5D1",
      "tier": 2,
      "title": "Choisir une représentation",
      "statement": "Un club d'échecs a relevé son nombre d'inscrits chaque mois, de septembre à juin.\n**Quelle représentation est la plus adaptée pour montrer comment ce nombre a évolué ?**",
      "type": "mcq",
      "options": [
        "Un diagramme circulaire",
        "Un diagramme en barres",
        "Un graphique cartésien"
      ],
      "correctIndex": 2,
      "answer": "Un graphique cartésien",
      "hint1": "Demande-toi ce que l'on veut montrer : des parts d'un tout, une comparaison entre catégories ou une évolution.",
      "hint2": "Ici, on suit une même grandeur au fil des mois : il s'agit d'une évolution dans le temps.",
      "solution": "On suit le nombre d'inscrits au fil du temps : c'est une évolution.\n**Conclusion** : on choisit un graphique cartésien.",
      "skill": "Représenter"
    },
    {
      "id": "5D1-7",
      "chapterId": "5D1",
      "tier": 3,
      "title": "Tableur : calculer une moyenne",
      "statement": "Dans une feuille de tableur, les cellules `B2`, `C2` et `D2` contiennent trois notes.\n**Quelle formule permet d'afficher la moyenne de ces trois notes ?**",
      "type": "mcq",
      "options": [
        "=B2+C2+D2/3",
        "=SOMME(B2:D2)",
        "=SOMME(B2:D2)/3",
        "=SOMME(B2:D2)*3"
      ],
      "correctIndex": 2,
      "answer": "=SOMME(B2:D2)/3",
      "hint1": "La moyenne est la somme des valeurs divisée par leur nombre : la division doit porter sur toute la somme.",
      "hint2": "Dans une formule, la division passe avant l'addition, comme sur papier. Cherche la formule où la somme des trois cellules est calculée d'abord.",
      "solution": "La fonction SOMME additionne les trois cellules de la plage `B2:D2`, puis on divise le résultat par $3$.\nLa formule `=B2+C2+D2/3` est fausse, car seule `D2` y est divisée par $3$.\n**Conclusion** : on saisit `=SOMME(B2:D2)/3`.",
      "skill": "Calculer"
    },
    {
      "id": "5D1-8",
      "chapterId": "5D1",
      "tier": 3,
      "title": "Lecture critique : un diagramme trompeur",
      "statement": "Sur une affiche, un diagramme en barres indique $310$ abonnés pour le club A et $330$ abonnés pour le club B. L'axe vertical commence à $300$, si bien que la barre de B paraît $3$ fois plus haute que celle de A.\n**Le club B a-t-il vraiment $3$ fois plus d'abonnés que le club A ?**",
      "type": "mcq",
      "options": [
        "Oui, car la barre de B est $3$ fois plus haute que celle de A.",
        "Oui, car $330$ est plus grand que $310$.",
        "Non : B n'a que $20$ abonnés de plus, et l'axe qui ne part pas de $0$ fausse la comparaison des hauteurs.",
        "Non : le club A a plus d'abonnés que le club B."
      ],
      "correctIndex": 2,
      "answer": "Non : B n'a que $20$ abonnés de plus, et l'axe qui ne part pas de $0$ fausse la comparaison des hauteurs.",
      "hint1": "Compare les nombres d'abonnés par le calcul, sans te fier aux hauteurs des barres. Regarde aussi où commence l'axe vertical.",
      "hint2": "Calcule la différence entre les deux nombres d'abonnés, puis compare $330$ au triple de $310$.",
      "solution": "L'axe vertical commence à $300$ et non à $0$ : les hauteurs des barres ne sont pas proportionnelles aux nombres d'abonnés.\nÉcart : $330 - 310 = 20$ abonnés. Or $3 \\times 310 = 930$, bien plus que $330$.\n**Conclusion** : non, B n'a que $20$ abonnés de plus que A.",
      "skill": "Raisonner"
    }
  ],
  "5N5": [
  {
    "id": "5N5-1",
    "chapterId": "5N5",
    "tier": 1,
    "title": "Réduction d'écriture littérale",
    "statement": "Réduire l'expression littérale suivante :\n$$A = 4x + 7x$$",
    "type": "exact",
    "answer": "11x",
    "hint1": "Les deux termes contiennent $x$ : on peut les regrouper en additionnant leurs coefficients.",
    "hint2": "$4x + 7x = (4 + 7)x$ : calcule la somme dans la parenthèse.",
    "solution": "$$A = (4 + 7)x = 11x$$",
    "skill": "Calculer"
  },
  {
    "id": "5N5-2",
    "chapterId": "5N5",
    "tier": 2,
    "title": "Calcul de la valeur d'une expression",
    "statement": "Calculer la valeur numérique de l'expression $B = 3x - 5$ pour $x = 6$ :",
    "type": "exact",
    "answer": "13",
    "hint1": "Remplace $x$ par 6 dans l'expression, en rétablissant le signe $\\times$ entre 3 et $x$.",
    "hint2": "$B = 3 \\times 6 - 5$ : la multiplication est prioritaire, calcule-la avant de retirer 5.",
    "solution": "$$B = 3 \\times 6 - 5 = 18 - 5 = 13$$",
    "skill": "Calculer"
  },
  {
    "id": "5N5-2b",
    "chapterId": "5N5",
    "tier": 2,
    "title": "Factoriser une expression",
    "statement": "Factoriser complètement l'expression suivante :\n$$A = 6x + 15$$\nÉcris ta réponse sous la forme d'un produit, par exemple $2(3x+1)$.",
    "type": "exact",
    "answer": "3(2x+5)",
    "answerType": "factorisation",
    "hint1": "Cherche le plus grand nombre qui divise à la fois les deux coefficients : ce sera le facteur commun, à écrire devant la parenthèse.",
    "hint2": "Écris chaque terme sous la forme d'un produit par ce facteur : $6x = 3 \\times 2x$. Fais de même pour le second terme.",
    "solution": "$6x = 3 \\times 2x$ et $15 = 3 \\times 5$, donc :\n$$A = 3 \\times 2x + 3 \\times 5 = 3(2x + 5)$$\nVérification en développant : $3(2x + 5) = 6x + 15$.",
    "skill": "Calculer"
  },
  {
    "id": "5N5-2c",
    "chapterId": "5N5",
    "tier": 2,
    "title": "Somme ou produit ?",
    "statement": "Quelle est la nature de l'expression $A = 2(x + 1) + 3$ ?",
    "type": "mcq",
    "options": [
      "Une somme",
      "Un produit",
      "Une différence",
      "Un quotient"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : la dernière opération effectuée est l'addition de 3, donc A est une somme de termes 2(x + 1) et 3.",
      "Erreur : la multiplication par 2 est effectuée avant l'addition de 3, ce n'est pas la dernière opération.",
      "Il n'y a aucune soustraction dans cette expression.",
      "Il n'y a aucune division dans cette expression."
    ],
    "hint1": "Choisis une valeur de $x$ et suis les calculs en respectant les priorités : l'expression porte le nom de la dernière opération.",
    "hint2": "On calcule d'abord la parenthèse $x + 1$, puis on multiplie par 2. Quelle opération reste-t-il à faire ?",
    "solution": "On calcule $x + 1$, on multiplie par $2$, puis on ajoute $3$. La dernière opération est une addition : $A$ est une **somme**, de termes $2(x + 1)$ et $3$.",
    "skill": "Représenter"
  },
  {
    "id": "5N5-3",
    "chapterId": "5N5",
    "tier": 3,
    "title": "Tester une égalité : $2x + 7 = 19$",
    "statement": "On considère l'égalité $2x + 7 = 19$. Le nombre 6 en est-il une solution ?",
    "type": "mcq",
    "options": [
      "Oui, car $2 \\times 6 + 7 = 12 + 7 = 19$",
      "Non, car $2 \\times 6 + 7 = 26$",
      "Non, car $19 - 7 = 11$",
      "Oui, car $6 + 7 = 13$"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : en remplaçant x par 6, le membre de gauche vaut 19, égal au membre de droite.",
      "Erreur : 2x signifie 2 multiplié par x et non 2 collé à 6.",
      "Erreur de calcul : 19 - 7 = 12.",
      "Erreur d'inattention."
    ],
    "hint1": "Remplace $x$ par 6 dans le membre de gauche : $2 \\times 6 + 7$.",
    "hint2": "Effectue d'abord la multiplication, puis compare le résultat à 19 : si c'est le même nombre, 6 est solution.",
    "solution": "Pour $x = 6$, $2 \\times 6 + 7 = 12 + 7 = 19$. L'égalité est vérifiée, 6 est bien solution.",
    "skill": "Raisonner"
  },
  {
    "id": "5N5-3b",
    "chapterId": "5N5",
    "tier": 3,
    "title": "Réfuter avec un contre-exemple",
    "statement": "Léa affirme : « Pour n'importe quel nombre $x$, on a $x^2 = 2x$. » Elle l'a vérifié pour $x = 2$. Quelle réponse prouve qu'elle a tort ?",
    "type": "mcq",
    "options": [
      "Pour $x = 3$ : $3^2 = 9$ et $2 \\times 3 = 6$",
      "Pour $x = 2$ : $2^2 = 4$ et $2 \\times 2 = 4$",
      "Pour $x = 0$ : $0^2 = 0$ et $2 \\times 0 = 0$",
      "On ne peut pas le prouver sans essayer tous les nombres"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : pour x = 3, les deux membres sont différents. Un seul contre-exemple suffit à réfuter l'affirmation.",
      "Pour x = 2, les deux membres sont égaux : cette valeur ne contredit pas Léa.",
      "Pour x = 0, les deux membres sont égaux : cette valeur ne contredit pas Léa.",
      "Pour réfuter une affirmation générale, une seule valeur qui ne convient pas suffit."
    ],
    "hint1": "Un contre-exemple est une valeur de $x$ pour laquelle les deux membres ne sont pas égaux.",
    "hint2": "$x^2$ signifie $x \\times x$ et $2x$ signifie $2 \\times x$. Compare ces deux résultats dans chaque proposition.",
    "solution": "Pour $x = 3$, $x^2 = 9$ et $2x = 6$ : les deux membres sont différents. Ce **contre-exemple** suffit à prouver que l'affirmation de Léa est fausse, même si elle est vraie pour $x = 2$ et pour $x = 0$.",
    "skill": "Raisonner"
  },
  {
    "id": "5N5-3c",
    "chapterId": "5N5",
    "tier": 3,
    "title": "Tester une égalité : $3x + 4 = 30$",
    "statement": "On considère l'égalité $3x + 4 = 30$. Le nombre 6 en est-il une solution ?",
    "type": "mcq",
    "options": [
      "Non, car $3 \\times 6 + 4 = 18 + 4 = 22 \\neq 30$",
      "Oui, car $3 \\times (6 + 4) = 3 \\times 10 = 30$",
      "Non, car $3 + 6 + 4 = 13 \\neq 30$",
      "Non, car $36 + 4 = 40 \\neq 30$"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : le membre de gauche vaut 22 pour x = 6, ce qui est différent de 30.",
      "Erreur de priorité : la multiplication se fait avant l'addition, 3x + 4 ne se calcule pas comme 3(x + 4).",
      "Erreur : 3x signifie 3 multiplié par x, et non 3 + x.",
      "Erreur : 3x signifie 3 multiplié par x ; on ne colle pas le 3 et le 6."
    ],
    "hint1": "Remplace $x$ par 6 dans le membre de gauche, en rétablissant le signe $\\times$ entre 3 et $x$.",
    "hint2": "Effectue d'abord la multiplication $3 \\times 6$, puis ajoute 4 et compare le résultat à 30.",
    "solution": "Pour $x = 6$, $3 \\times 6 + 4 = 18 + 4 = 22$. Comme $22 \\neq 30$, l'égalité n'est pas vérifiée : 6 n'est pas solution.",
    "skill": "Raisonner"
  },
  {
    "id": "5N5-3d",
    "chapterId": "5N5",
    "tier": 3,
    "title": "Démontrer : somme de deux nombres pairs",
    "statement": "On veut démontrer que la somme de deux nombres pairs est toujours un nombre pair. On note $2n$ et $2p$ ces deux nombres, où $n$ et $p$ sont des nombres entiers. Quel raisonnement est correct ?",
    "type": "mcq",
    "options": [
      "$2n + 2p = 2(n + p)$ : c'est $2$ multiplié par un entier, donc un nombre pair",
      "$2 + 4 = 6$ et $6$ est pair, donc c'est toujours vrai",
      "$2n + 2p = 4np$ : c'est un multiple de $4$, donc un nombre pair",
      "$2n + 2p = 2np$ : c'est $2$ multiplié par un entier, donc un nombre pair"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : on met 2 en facteur et n + p est un entier, ce qui vaut pour tous les nombres pairs.",
      "Un exemple ne prouve pas qu'une propriété est vraie dans tous les cas.",
      "Erreur : on ne peut pas transformer cette somme en produit de cette façon. Pour n = 1 et p = 2, 2n + 2p = 6 et 4np = 8.",
      "Erreur : une somme de termes en n et en p ne se réduit pas ainsi. Pour n = 1 et p = 2, 2n + 2p = 6 et 2np = 4."
    ],
    "hint1": "Un nombre pair est le double d'un entier. Cherche à écrire la somme sous la forme $2 \\times$ (un entier).",
    "hint2": "$2n$ et $2p$ ont un facteur commun : mets-le devant une parenthèse. Attention, un exemple isolé ne démontre rien.",
    "solution": "$2n$ et $2p$ ont pour facteur commun $2$ : $2n + 2p = 2(n + p)$. Comme $n + p$ est un nombre entier, la somme est le double d'un entier : c'est un nombre pair, quels que soient les deux nombres pairs choisis.",
    "skill": "Raisonner"
  },
  {
    "id": "5N5-4",
    "chapterId": "5N5",
    "tier": 4,
    "title": "Pour aller plus loin : inconnue dans les deux membres",
    "statement": "**Pour aller plus loin** (notion étudiée en 4e, voir la fin de la partie 8 du cours). Trouver la valeur de $x$ telle que :\n$$7x - 5 = 3x + 19$$",
    "type": "exact",
    "answer": "6",
    "hint1": "On peut ajouter ou soustraire un même nombre, ou un même terme en $x$, aux deux membres : regroupe les termes en $x$ dans un membre et les nombres dans l'autre.",
    "hint2": "En soustrayant $3x$ aux deux membres puis en ajoutant 5 : $4x = 24$.",
    "solution": "On soustrait $3x$ aux deux membres : $4x - 5 = 19$. On ajoute $5$ aux deux membres : $4x = 24$. On divise les deux membres par $4$ :\n$$x = \\frac{24}{4} = 6$$\nVérification : $7 \\times 6 - 5 = 37$ et $3 \\times 6 + 19 = 37$.",
    "skill": "Résoudre"
  },
  {
    "id": "5N5-4b",
    "chapterId": "5N5",
    "tier": 4,
    "title": "Démontrer avec un programme de calcul",
    "statement": "On considère le programme de calcul : choisir un nombre, lui ajouter $4$, multiplier le résultat par $3$, puis soustraire $12$. On note $x$ le nombre choisi. Pour démontrer ce qu'on obtient à la fin, écrire le résultat en fonction de $x$, sous forme réduite.",
    "type": "exact",
    "answer": "3x",
    "hint1": "Traduis le programme étape par étape avec $x$, puis développe avec la distributivité simple.",
    "hint2": "Le programme donne $3(x + 4) - 12$. Développe d'abord le produit, puis réduis.",
    "solution": "Le programme donne $3(x + 4) - 12 = 3x + 12 - 12 = 3x$.\nQuel que soit le nombre choisi, le résultat est son triple : c'est démontré pour tous les nombres, et non sur un seul exemple.",
    "skill": "Raisonner"
  }
],
  "5G1": [
  {
    "id": "5G1-1",
    "chapterId": "5G1",
    "tier": 1,
    "title": "Abscisse sur une droite graduée",
    "statement": "Sur une droite graduée d'origine $O$, le point $A$ a pour abscisse $-4$. Quelle est la distance $OA$ ?",
    "type": "exact",
    "answer": "4",
    "hint1": "La distance à zéro d'un nombre est toujours positive.",
    "hint2": "Compte le nombre de graduations entre 0 et le point $A$, sans tenir compte du signe.",
    "solution": "La distance entre l'origine et le point d'abscisse $-4$ est égale à $4$ unités.",
    "skill": "Représenter"
  },
  {
    "id": "5G1-2",
    "chapterId": "5G1",
    "tier": 2,
    "title": "Lecture de coordonnées dans le plan",
    "statement": "Dans un repère orthogonal, le point $M$ a pour coordonnées $(3 ; -5)$. Quelle est l'ordonnée de ce point ?",
    "type": "exact",
    "answer": "-5",
    "hint1": "Les coordonnées s'écrivent sous la forme $(\\text{abscisse} ; \\text{ordonnée})$.",
    "hint2": "L'ordonnée est le nombre écrit en deuxième position, après le point-virgule.",
    "solution": "L'abscisse est 3 (axe horizontal) et l'ordonnée est $-5$ (axe vertical).",
    "skill": "Représenter"
  },
  {
    "id": "5G1-3",
    "chapterId": "5G1",
    "tier": 3,
    "title": "Symétrie par rapport aux axes",
    "statement": "Dans un repère orthogonal, le point $A$ a pour coordonnées $(2 ; 5)$. Quelles sont les coordonnées de son symétrique $A'$ par rapport à l'axe des abscisses ?",
    "type": "mcq",
    "options": [
      "(2 ; -5)",
      "(-2 ; 5)",
      "(-2 ; -5)",
      "(5 ; 2)"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : la symétrie par rapport à l'axe des abscisses conserve l'abscisse et change le signe de l'ordonnée.",
      "Ceci est le symétrique par rapport à l'axe des ordonnées.",
      "Ceci est le symétrique par rapport à l'origine.",
      "Ceci est une permutation des coordonnées."
    ],
    "hint1": "Par la symétrie d'axe des abscisses, le point reste sur la même verticale (même abscisse) et passe de l'autre côté de l'axe : que devient son ordonnée ?",
    "hint2": "L'abscisse ne change pas. L'ordonnée est remplacée par son opposée : quel est l'opposé de 5 ?",
    "solution": "L'abscisse reste $x = 2$ et l'ordonnée devient l'opposée : $y = -5$, donc $A'(2 ; -5)$.",
    "skill": "Raisonner"
  },
  {
    "id": "5G1-4",
    "chapterId": "5G1",
    "tier": 4,
    "title": "Défi : Milieu d'un segment",
    "statement": "Dans un repère, on donne $A(2 ; 4)$ et $B(8 ; 10)$. Quelle est l'abscisse du milieu $I$ du segment $[AB]$ ?",
    "type": "exact",
    "answer": "5",
    "hint1": "Place les abscisses 2 et 8 sur une droite graduée : le milieu est à égale distance des deux.",
    "hint2": "Entre 2 et 8, il y a 6 unités. Le milieu est à 3 unités de chaque extrémité : ajoute-les à 2.",
    "solution": "$$x_I = \\frac{2 + 8}{2} = \\frac{10}{2} = 5$$",
    "skill": "Calculer"
  }
],
  "5G2": [
  {
    "id": "5G2-1",
    "chapterId": "5G2",
    "tier": 1,
    "title": "Définition de la symétrie centrale",
    "statement": "Si le point $B$ est le symétrique du point $A$ par rapport au point $O$, que peut-on affirmer ?",
    "type": "mcq",
    "options": [
      "Le point O est le milieu du segment [AB]",
      "Le point A est le milieu du segment [OB]",
      "Les droites (AB) et (AO) sont perpendiculaires",
      "Le segment [AB] mesure la moitié de [OA]"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : par définition de la symétrie de centre O, O est le milieu du segment formé par le point et son image.",
      "Après un demi-tour autour de O, le point A arrive de l'autre côté de O. Le point A n'est donc pas entre O et B.",
      "Faux, les points A, O et B sont alignés.",
      "Faux, AB mesure le double de OA."
    ],
    "hint1": "La symétrie centrale est un demi-tour autour du centre O.",
    "hint2": "Après le demi-tour, $A$ et $B$ sont à la même distance de $O$, de part et d'autre de $O$ : où se trouve $O$ sur le segment qui les relie ?",
    "solution": "Par définition, $O$ est le milieu du segment $[AB]$.",
    "skill": "Raisonner"
  },
  {
    "id": "5G2-2",
    "chapterId": "5G2",
    "tier": 2,
    "title": "Conservation des longueurs",
    "statement": "Un segment $[AB]$ mesure $7{,}5\\text{ cm}$. Par la symétrie centrale de centre $O$, quelle est la longueur de son symétrique $[A'B']$ en cm ?",
    "type": "exact",
    "answer": "7,5",
    "hint1": "La symétrie centrale conserve les longueurs.",
    "hint2": "Un segment et son symétrique ont exactement la même longueur : relis la longueur donnée dans l'énoncé.",
    "solution": "La symétrie centrale conserve les longueurs, donc $A'B' = AB = 7{,}5\\text{ cm}$.",
    "skill": "Raisonner"
  },
  {
    "id": "5G2-3",
    "chapterId": "5G2",
    "tier": 3,
    "title": "Conservation des angles et des aires",
    "statement": "Un triangle a une aire de $18\\text{ cm}^2$ et un angle de $52^\\circ$. On construit son symétrique par rapport à un point. Quelle est l'aire du triangle image, et combien mesure l'image de cet angle ?",
    "type": "mcq",
    "options": [
      "Aire = 18 cm² et angle = 52°",
      "Aire = 36 cm² et angle = 104°",
      "Aire = 9 cm² et angle = 26°",
      "Aire = 18 cm² et angle = 128°"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : la symétrie centrale conserve les angles et les aires.",
      "Faux : il n'y a pas d'agrandissement.",
      "Faux : il n'y a pas de réduction.",
      "Faux : l'angle n'est pas modifié."
    ],
    "hint1": "La symétrie centrale ne déforme pas les figures.",
    "hint2": "Une figure et sa symétrique sont superposables : que peux-tu en déduire pour l'aire ? pour un angle ?",
    "solution": "La symétrie centrale conserve les mesures d'angles et les aires, donc l'aire reste $18\\text{ cm}^2$ et l'angle $52^\\circ$.",
    "skill": "Raisonner"
  },
  {
    "id": "5G2-4",
    "chapterId": "5G2",
    "tier": 4,
    "title": "Défi : Centre de symétrie d'un quadrilatère",
    "statement": "Un quadrilatère a un centre de symétrie : le point d'intersection de ses diagonales. Quelle est sa nature, dans tous les cas ?",
    "type": "mcq",
    "options": [
      "Parallélogramme",
      "Trapèze quelconque",
      "Cerf-volant",
      "Rectangle"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : tout quadrilatère ayant un centre de symétrie est un parallélogramme.",
      "Un trapèze n'a pas de centre de symétrie en général.",
      "Un cerf-volant a un axe de symétrie mais, en général, pas de centre.",
      "Un rectangle a bien un centre de symétrie, mais un parallélogramme sans angle droit en a un aussi."
    ],
    "hint1": "Un centre de symétrie échange les côtés opposés : qu'en déduis-tu sur ces côtés ?",
    "hint2": "Ces côtés opposés sont donc parallèles et de même longueur. Mais on ne sait rien sur les angles : quel nom convient dans tous les cas ?",
    "solution": "La symétrie échange les côtés opposés. Or, un segment et son image sont parallèles et de même longueur. Un quadrilatère qui a un centre de symétrie est donc toujours un parallélogramme.",
    "skill": "Raisonner"
  },
  {
    "id": "5G2-5",
    "chapterId": "5G2",
    "tier": 2,
    "title": "Aire d'une frise de triangles",
    "statement": "Une frise est formée de $12$ triangles qui ne se chevauchent pas : chaque triangle est l'image du précédent par un demi-tour. Le premier triangle a une aire de $4{,}5\\text{ cm}^2$. Quelle est l'aire totale de la frise en $\\text{cm}^2$ ?",
    "type": "exact",
    "answer": "54",
    "hint1": "Un demi-tour conserve les aires : que peux-tu dire de l'aire de chaque triangle de la frise ?",
    "hint2": "Les $12$ triangles ont tous la même aire que le premier : il reste à additionner ces $12$ aires égales.",
    "solution": "Le demi-tour conserve les aires : les $12$ triangles ont tous une aire de $4{,}5\\text{ cm}^2$. L'aire totale est donc $12 \\times 4{,}5 = 54\\text{ cm}^2$.",
    "skill": "Calculer"
  }
],
  "5G5": [
  {
    "id": "5G5-1",
    "chapterId": "5G5",
    "tier": 1,
    "title": "Propriété des côtés d'un parallélogramme",
    "statement": "Dans un parallélogramme $ABCD$, on sait que $AB = 9\\text{ cm}$ et $BC = 5\\text{ cm}$. Quelle est la longueur du côté $CD$ en cm ?",
    "type": "exact",
    "answer": "9",
    "hint1": "Dans un parallélogramme, les côtés opposés ont la même longueur.",
    "hint2": "Dans $ABCD$, le côté opposé à $[CD]$ est $[AB]$.",
    "solution": "Les côtés opposés $[AB]$ et $[CD]$ ont la même longueur, donc $CD = AB = 9\\text{ cm}$.",
    "skill": "Calculer"
  },
  {
    "id": "5G5-2",
    "chapterId": "5G5",
    "tier": 2,
    "title": "Aire d'un parallélogramme",
    "statement": "Calculer l'aire d'un parallélogramme de base $b = 8\\text{ cm}$ et de hauteur relative $h = 4{,}5\\text{ cm}$ en $\\text{cm}^2$ :",
    "type": "exact",
    "answer": "36",
    "hint1": "Formule : $\\text{Aire} = \\text{base} \\times \\text{hauteur}$.",
    "hint2": "Multiplie la base $8$ par la hauteur $4{,}5$. Astuce : $8 \\times 4{,}5 = 4 \\times 9$.",
    "solution": "$$\\text{Aire} = 8 \\times 4{,}5 = 36\\text{ cm}^2$$",
    "skill": "Calculer"
  },
  {
    "id": "5G5-3",
    "chapterId": "5G5",
    "tier": 3,
    "title": "Reconnaître un losange",
    "statement": "Un parallélogramme dont les diagonales sont perpendiculaires est un...",
    "type": "mcq",
    "options": [
      "Losange",
      "Rectangle",
      "Trapèze",
      "Carré"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : les diagonales perpendiculaires caractérisent le losange parmi les parallélogrammes.",
      "Le rectangle a des diagonales de même longueur.",
      "Un trapèze n'est pas forcément un parallélogramme.",
      "Un carré est un losange particulier : il faudrait en plus des diagonales de même longueur."
    ],
    "hint1": "Passe en revue les parallélogrammes particuliers : lequel est caractérisé par des diagonales perpendiculaires (et non par des diagonales de même longueur) ?",
    "hint2": "Un rectangle a des diagonales de même longueur. Un parallélogramme dont les diagonales sont perpendiculaires a ses quatre côtés de même longueur : quel nom porte ce quadrilatère ?",
    "solution": "Si un parallélogramme a ses diagonales perpendiculaires, alors c'est un losange.",
    "skill": "Raisonner"
  },
  {
    "id": "5G5-4",
    "chapterId": "5G5",
    "tier": 4,
    "title": "Défi : Diagonales du rectangle",
    "statement": "Dans un rectangle $ABCD$ de centre $O$, la diagonale $[AC]$ mesure $10\\text{ cm}$. Que vaut la longueur $OB$ en cm ?",
    "type": "exact",
    "answer": "5",
    "hint1": "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu.",
    "hint2": "$[BD]$ mesure donc autant que $[AC]$, et $O$ est son milieu : $OB$ est la moitié de $BD$.",
    "solution": "Les diagonales ont même longueur ($BD = AC = 10\\text{ cm}$) et se coupent en leur milieu $O$, donc $OB = \\frac{10}{2} = 5\\text{ cm}$.",
    "skill": "Calculer"
  }
],
  "5D2": [
  {
    "id": "5D2-1",
    "chapterId": "5D2",
    "tier": 1,
    "title": "Probabilité d'une issue avec un dé",
    "statement": "On lance un dé équilibré à 6 faces numérotées de 1 à 6. Quelle est la probabilité d'obtenir le chiffre 4 ?",
    "type": "mcq",
    "options": [
      "1/6",
      "4/6",
      "1/4",
      "1/2"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : il y a 1 face avec le 4 sur 6 faces au total.",
      "Erreur : 4 est la valeur sur la face, pas le nombre d'issues favorables.",
      "Erreur de dénominateur.",
      "Erreur."
    ],
    "hint1": "Compte les issues favorables (faces portant le chiffre 4) et le nombre total d'issues, toutes équiprobables.",
    "hint2": "Probabilité = nombre d'issues favorables ÷ nombre total d'issues. Combien de faces portent le chiffre 4 ?",
    "solution": "$$P(4) = \\frac{1}{6}$$",
    "skill": "Calculer"
  },
  {
    "id": "5D2-2",
    "chapterId": "5D2",
    "tier": 2,
    "title": "Tirage dans une urne",
    "statement": "Une boîte contient 3 jetons rouges, 5 jetons verts et 2 jetons jaunes. On tire un jeton au hasard. Quelle est la probabilité de tirer un jeton vert sous forme décimale ?",
    "type": "exact",
    "answer": "0,5",
    "hint1": "Une probabilité se calcule ainsi : nombre d'issues favorables ÷ nombre total d'issues.",
    "hint2": "Il y a $3 + 5 + 2 = 10$ jetons en tout, dont 5 verts : écris la fraction, puis donne son écriture décimale.",
    "solution": "$$P(\\text{Vert}) = \\frac{5}{10} = 0{,}5$$",
    "skill": "Calculer"
  },
  {
    "id": "5D2-3",
    "chapterId": "5D2",
    "tier": 1,
    "title": "Événement certain et impossible",
    "statement": "On lance un dé à 6 faces numérotées de 1 à 6. Quelle est la probabilité d'obtenir un nombre strictement supérieur à 6 ?",
    "type": "exact",
    "answer": "0",
    "hint1": "Compte les faces du dé qui portent un nombre strictement supérieur à 6 : que vaut la probabilité d'un événement qui ne peut jamais se produire ?",
    "hint2": "Aucune des faces ne convient : un tel événement est dit impossible.",
    "solution": "Aucune face ne porte un nombre supérieur à 6, c'est un événement impossible : $P = 0$.",
    "skill": "Raisonner"
  },
  {
    "id": "5D2-4",
    "chapterId": "5D2",
    "tier": 4,
    "title": "Défi : Nombre pair sur un dé",
    "statement": "Un dé équilibré a $20$ faces numérotées de $1$ à $20$. Avant de le lancer, on remplace chaque multiple de $3$ par son double. Quelle est la probabilité, en pourcentage, d'obtenir un nombre pair ? *(Indiquer uniquement le nombre)*",
    "type": "exact",
    "answer": "65",
    "acceptedAnswers": ["65%"],
    "hint1": "Le dé n'est plus le même après le remplacement. Quelles faces ont changé ? Lesquelles sont devenues paires ?",
    "hint2": "Compte les faces paires du départ, puis les faces impaires qui sont devenues paires. Écris ensuite la probabilité avec le dénominateur $100$.",
    "solution": "**Étape 1** : au départ, $10$ faces portent un nombre pair. Le double d'un nombre pair est pair : ces $10$ faces restent paires.\n\n**Étape 2** : les multiples de $3$ impairs sont $3$, $9$ et $15$. Ils sont remplacés par $6$, $18$ et $30$ : ces $3$ faces deviennent paires.\n\n**Conclusion** : $10 + 3 = 13$ faces sur $20$ portent un nombre pair. $$P(\\text{pair}) = \\frac{13}{20} = \\frac{65}{100} = 65\\,\\%$$",
    "skill": "Calculer"
  },
  {
    "id": "5D2-5",
    "chapterId": "5D2",
    "tier": 3,
    "title": "Compter les issues d'une roue de loterie",
    "statement": "Une roue de loterie est partagée en 20 secteurs identiques : 7 sont rouges, 5 sont bleus et tous les autres sont verts. On suppose que l'aiguille a la même chance de s'arrêter sur chaque secteur. Quelle est la probabilité que l'aiguille s'arrête sur un secteur vert ? Donne le résultat sous forme de fraction.",
    "type": "exact",
    "answer": "2/5",
    "acceptUnreduced": true,
    "hint1": "Commence par compter les secteurs verts : ce sont ceux qui ne sont ni rouges ni bleus.",
    "hint2": "Retire des 20 secteurs les 7 rouges et les 5 bleus, puis écris la fraction : nombre de secteurs verts ÷ 20.",
    "solution": "On suppose que chaque secteur a la même chance d'être désigné : c'est une situation d'équiprobabilité. Il y a $20 - 7 - 5 = 8$ secteurs verts sur $20$, donc $$P(\\text{Vert}) = \\frac{8}{20} = \\frac{2}{5}$$",
    "skill": "Calculer"
  }
],
  "5P2": [
  {
    "id": "5P2-1",
    "chapterId": "5P2",
    "tier": 1,
    "title": "Calcul de distance à vitesse constante",
    "statement": "Un cycliste roule à la vitesse constante de $20\\text{ km/h}$. Quelle distance en km parcourt-il en $3\\text{ heures}$ ?",
    "type": "exact",
    "answer": "60",
    "hint1": "Formule : $d = v \\times t$.",
    "hint2": "À $20\\text{ km/h}$, il parcourt $20\\text{ km}$ chaque heure : combien en 3 heures ?",
    "solution": "$$d = 20 \\times 3 = 60\\text{ km}$$",
    "skill": "Calculer"
  },
  {
    "id": "5P2-2",
    "chapterId": "5P2",
    "tier": 2,
    "title": "Périmètre d'un rectangle en fonction de sa longueur",
    "statement": "Un rectangle a une largeur fixe de $4\\text{ cm}$ et une longueur notée $L$. Quelle est l'expression de son périmètre en fonction de $L$ ?",
    "type": "mcq",
    "options": [
      "2L + 8",
      "4L",
      "L + 8",
      "2L + 4"
    ],
    "correctIndex": 0,
    "explanations": [
      "Exact : $P = 2 \\times (L + 4) = 2L + 8$.",
      "Ceci est l'aire.",
      "Erreur de formule de périmètre.",
      "Erreur de distributivité."
    ],
    "hint1": "Le périmètre est $2 \\times (\\text{longueur} + \\text{largeur})$.",
    "hint2": "Ici $P = 2 \\times (L + 4)$ : développe en multipliant chaque terme de la parenthèse par 2.",
    "solution": "$$P = 2 \\times (L + 4) = 2L + 8$$",
    "skill": "Modéliser"
  },
  {
    "id": "5P2-3",
    "chapterId": "5P2",
    "tier": 3,
    "title": "Tarif avec partie fixe et variable",
    "statement": "Un artisan facture un forfait fixe de déplacement de $30$ € plus $25$ € par heure travaillée $t$. Quel est le montant de la facture en € pour une intervention de $4\\text{ heures}$ ?",
    "type": "exact",
    "answer": "130",
    "hint1": "Prix $= 30 + 25 \\times t$.",
    "hint2": "Remplace $t$ par 4 : la multiplication est prioritaire sur l'addition.",
    "solution": "$$\\text{Prix} = 30 + 25 \\times 4 = 30 + 100 = 130\\text{ euros}$$",
    "skill": "Calculer"
  },
  {
    "id": "5P2-4",
    "chapterId": "5P2",
    "tier": 4,
    "title": "Défi : Vitesse moyenne avec conversion",
    "statement": "Une voiture parcourt $45\\text{ km}$ en $30\\text{ minutes}$. Quelle est sa vitesse moyenne en $\\text{km/h}$ ?",
    "type": "exact",
    "answer": "90",
    "hint1": "La vitesse demandée est en km/h : commence par exprimer la durée en heures.",
    "hint2": "$30\\text{ minutes} = 0{,}5\\text{ h}$. Divise la distance par cette durée, ou double la distance parcourue en une demi-heure.",
    "solution": "$$v = \\frac{45}{0{,}5} = 90\\text{ km/h}$$",
    "skill": "Calculer"
  }
],
  "5A1": [
  {
    "id": "5A1-1",
    "chapterId": "5A1",
    "tier": 1,
    "title": "Tracé d'un carré dans Scratch",
    "statement": "Le stylo du lutin est en position d'écriture. On veut tracer un carré avec le script suivant :\n\n```scratch\nquand drapeau cliqué\nrépéter 4 fois\n    avancer de 50\n    tourner de ? degrés\n```\n\n**Par quel angle, en degrés, faut-il remplacer le point d'interrogation ?**",
    "type": "exact",
    "answer": "90",
    "hint1": "La somme des 4 rotations fait $360^\\circ$.",
    "hint2": "Les 4 rotations sont identiques : partage $360^\\circ$ en 4 parts égales.",
    "solution": "$$\\text{Angle} = \\frac{360^\\circ}{4} = 90^\\circ$$",
    "skill": "Représenter"
  },
  {
    "id": "5A1-2",
    "chapterId": "5A1",
    "tier": 2,
    "title": "Distance totale parcourue",
    "statement": "Un lutin exécute le script suivant :\n\n```scratch\nquand drapeau cliqué\nrépéter 6 fois\n    avancer de 15\n```\n\n**Quelle distance totale, en pas, a-t-il parcourue ?**",
    "type": "exact",
    "answer": "90",
    "hint1": "À chaque répétition, le lutin avance du même nombre de pas.",
    "hint2": "Le lutin avance 6 fois de 15 pas : calcule $6 \\times 15$, par exemple $6 \\times 10 + 6 \\times 5$.",
    "solution": "$$6 \\times 15 = 90\\text{ pas}$$",
    "skill": "Calculer"
  },
  {
    "id": "5A1-3",
    "chapterId": "5A1",
    "tier": 3,
    "title": "Triangle équilatéral dans Scratch",
    "statement": "Pour faire tracer un triangle équilatéral à un lutin avec le bloc « répéter 3 fois », quel doit être l'angle de rotation extérieur en degrés ?",
    "type": "exact",
    "answer": "120",
    "hint1": "En traçant la figure, le lutin fait un tour complet : la somme de ses rotations vaut $360^\\circ$.",
    "hint2": "Il tourne 3 fois du même angle : partage $360^\\circ$ en 3. Attention, ce n'est pas l'angle intérieur du triangle.",
    "solution": "$$\\text{Angle} = \\frac{360^\\circ}{3} = 120^\\circ$$",
    "skill": "Raisonner"
  },
  {
    "id": "5A1-4",
    "chapterId": "5A1",
    "tier": 4,
    "title": "Défi : Programme de calcul Scratch multi-étapes",
    "statement": "Un lutin exécute le programme de calcul Scratch suivant :\n\n```scratch\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\ndire ((((réponse + 4) * 5) - 15) / 2)\n```\n\n**Si l'on choisit le nombre $7$ au départ, quel nombre affiche le lutin à la fin ?**",
    "type": "exact",
    "answer": "20",
    "hint1": "Commence par le bloc le plus à l'intérieur, puis remonte bloc par bloc vers l'extérieur.",
    "hint2": "Étape 1 : $7 + 4 = 11$. Étape 2 : $11 \\times 5 = 55$. Étape 3 : $55 - 15 = 40$. Il reste à appliquer le dernier bloc.",
    "solution": "$$((7 + 4) \\times 5 - 15) \\div 2 = (11 \\times 5 - 15) \\div 2 = (55 - 15) \\div 2 = \\frac{40}{2} = 20$$",
    "skill": "Raisonner"
  }
]
};

window.MATHS_WORKSHEETS_5E = {
  "5N1": [
    {
      "id": "5N1-devoir_maison",
      "filename": "Fiche_5e_Priorites_Operatoires.md",
      "type": "devoir_entrainement",
      "title": "Fiche 5ème : Priorités opératoires",
      "statement": "# Classe de 5ème — Mathématiques\n## Fiche d'entraînement : Priorités opératoires et divisibilité\n\n### Exercice 1 : Calculs sans calculatrice (6 points)\nCalculer en détaillant les étapes :\n1. $A = 12 + 3 \\times 7$\n2. $B = 35 - 5 \\times (4 + 2)$\n3. $C = 48 \\div 6 + 3 \\times 4 - 2$\n\n### Exercice 2 : Problème concret (4 points)\nLucas achète 3 classeurs à 4,50 € l'un et 5 stylos à 1,20 € l'un. Il paye avec un billet de 50 €.\n1. Écrire une seule expression numérique permettant de calculer la monnaie rendue à Lucas.\n2. Effectuer le calcul.\n",
      "solution": "## Corrigé détaillé\n\n### Exercice 1\n1. $A = 12 + 21 = 33$.\n2. $B = 35 - 5 \\times 6 = 35 - 30 = 5$.\n3. $C = 8 + 12 - 2 = 20 - 2 = 18$.\n\n### Exercice 2\n1. Expression : $M = 50 - (3 \\times 4{,}50 + 5 \\times 1{,}20)$.\n2. $M = 50 - (13{,}50 + 6{,}00) = 50 - 19{,}50 = 30{,}50$ €."
    }
  ],
  "5N2": [
    {
      "id": "5N2-devoir_relatifs",
      "filename": "Fiche_5e_Nombres_Relatifs.md",
      "type": "devoir_entrainement",
      "title": "Fiche 5ème : Nombres relatifs et repérage",
      "statement": "# Classe de 5ème — Mathématiques\n## Fiche d'entraînement : Nombres relatifs et opérations\n\n### Exercice 1 : Comparaison et repérage (4 points)\n1. Ranger par ordre croissant : $-5$ ; $+3{,}2$ ; $-8{,}5$ ; $0$ ; $-1{,}2$ ; $+4$.\n2. Donner l'opposé de chacun des nombres $-7{,}4$ et $+5$. Lequel de ces deux nombres est le plus proche de zéro ? Justifier à l'aide de leurs distances à zéro.\n\n### Exercice 2 : Additions et soustractions (6 points)\nCalculer en détaillant les étapes de calcul :\n1. $A = (-8) + (+15)$\n2. $B = (-12) + (-9)$\n3. $C = (+7) - (-11)$\n4. $D = (-14) - (+6)$\n",
      "solution": "## Corrigé détaillé\n\n### Exercice 1\n1. Ordre croissant : $-8{,}5 < -5 < -1{,}2 < 0 < +3{,}2 < +4$.\n2. L'opposé de $-7{,}4$ est $+7{,}4$ ; l'opposé de $+5$ est $-5$.\nLes distances à zéro sont $7{,}4$ et $5$ ; comme $5 < 7{,}4$, c'est $+5$ qui est le plus proche de zéro.\n\n### Exercice 2\n1. $A = +(15 - 8) = 7$.\n2. $B = -(12 + 9) = -21$.\n3. $C = 7 + 11 = 18$.\n4. $D = -14 + (-6) = -20$."
    }
  ],
  "5G3": [
    {
      "id": "5G3-devoir_angles",
      "filename": "Fiche_5e_Angles_Triangles.md",
      "type": "devoir_entrainement",
      "title": "Fiche 5ème : Angles et triangles",
      "statement": "# Classe de 5ème — Mathématiques\n## Fiche d'entraînement : Angles, parallélisme et triangles\n\n### Exercice 1 : Somme des angles d'un triangle (5 points)\n1. Dans un triangle $ABC$, on donne $\\widehat{A} = 48^\\circ$ et $\\widehat{B} = 72^\\circ$. Calculer la mesure de $\\widehat{C}$.\n2. Un triangle peut-il avoir des angles de $65^\\circ$, $45^\\circ$ et $75^\\circ$ ? Justifier soigneusement.\n\n### Exercice 2 : Angles alternes-internes (5 points)\nDeux droites parallèles $(d_1)$ et $(d_2)$ sont coupées par une sécante $(d)$. Un des angles alternes-internes mesure $56^\\circ$.\n1. Quelle est la mesure de l'autre angle alterne-interne ?\n2. Énoncer la propriété du cours qui justifie votre réponse.\n",
      "solution": "## Corrigé détaillé\n\n### Exercice 1\n1. Dans un triangle, la somme des trois angles vaut $180^\\circ$ :\n$$\\widehat{C} = 180^\\circ - (48^\\circ + 72^\\circ) = 180^\\circ - 120^\\circ = 60^\\circ$$\n2. Somme des angles proposés : $65^\\circ + 45^\\circ + 75^\\circ = 185^\\circ \\neq 180^\\circ$. Ce triangle ne peut pas être construit.\n\n### Exercice 2\n1. L'autre angle alterne-interne mesure également $56^\\circ$.\n2. Propriété : Si deux droites parallèles sont coupées par une sécante, alors les angles alternes-internes qu'elles forment ont la même mesure."
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_COURSES, window.MATHS_COURSES_5E);
Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_5E);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_5E);
