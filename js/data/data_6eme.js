/**
 * Données pédagogiques de la classe de 6ème (cycle 3, dernière année)
 * Conformes au programme de mathématiques du cycle 3 (arrêté du 10 avril 2025,
 * BO n° 16 du 17 avril 2025), applicable en 6e depuis la rentrée 2025.
 * Contenus originaux : cours, exercices par paliers (Palier 4 : « Défi ») et fiches.
 */

window.MATHS_COURSES_6E = {
  "6N1": { // cours : js/data/cours/6N1.js
    "flashcards": [
      { "q": "Combien de dixièmes y a-t-il dans une unité ?", "a": "$1 = 10$ dixièmes ($1 = \\frac{10}{10}$)." },
      { "q": "Écrire $\\frac{9}{1\\,000}$ sous forme décimale.", "a": "$0{,}009$ (neuf millièmes)." },
      { "q": "Que signifie $30\\,\\%$ ?", "a": "$30\\,\\% = \\frac{30}{100} = 0{,}3$." },
      { "q": "Quel est le chiffre des centièmes de $12{,}468$ ?", "a": "C'est $6$ (premier rang après la virgule : dixièmes, deuxième : centièmes)." },
      { "q": "Combien y a-t-il de millions dans un milliard ?", "a": "$1\\text{ milliard} = 1\\,000 \\text{ millions} = 1\\,000\\,000\\,000$." }
    ]
  },
  "6N2": { // cours : js/data/cours/6N2.js
    "flashcards": [
      { "q": "Quel est le plus grand : $3{,}7$ ou $3{,}65$ ?", "a": "$3{,}7 = 3{,}70 > 3{,}65$ (7 dixièmes > 6 dixièmes)." },
      { "q": "Arrondir $12{,}458$ au centième.", "a": "$12{,}46$ (le chiffre des millièmes est $8$ : on prend la borne du haut)." },
      { "q": "Encadrer $6{,}83$ entre deux entiers consécutifs.", "a": "$6 < 6{,}83 < 7$." },
      { "q": "Donner un nombre compris entre $1{,}2$ et $1{,}3$.", "a": "Par exemple $1{,}25$ (ou $1{,}21$, $1{,}299$…)." },
      { "q": "Que signifie « ordre décroissant » ?", "a": "Du plus grand au plus petit, avec le symbole $>$." }
    ]
  },
  "6N3": { // cours : js/data/cours/6N3.js
    "flashcards": [
      { "q": "Comment s'appelle le résultat d'une addition ?", "a": "Une **somme**." },
      { "q": "Calculer $0{,}6 + 0{,}8$.", "a": "$1{,}4$ (6 dixièmes + 8 dixièmes = 14 dixièmes)." },
      { "q": "Calculer $10 - 2{,}75$.", "a": "$7{,}25$." },
      { "q": "Donner un ordre de grandeur de $198{,}7 + 51{,}2$.", "a": "$200 + 50 = 250$." },
      { "q": "Quelle est la règle d'or pour poser une addition de décimaux ?", "a": "Aligner les **virgules** (donc les chiffres de même rang)." }
    ]
  },
  "6N4": { // cours : js/data/cours/6N4.js
    "flashcards": [
      { "q": "Calculer $7{,}82 \\times 100$.", "a": "$782$." },
      { "q": "Calculer $35 \\times 0{,}01$.", "a": "$0{,}35$ (multiplier par $0{,}01$ revient à diviser par $100$)." },
      { "q": "Calculer $0{,}3 \\times 0{,}2$.", "a": "$0{,}06$ ($3 \\times 2 = 6$ et 2 décimales au total)." },
      { "q": "Combien de décimales a le produit $1{,}25 \\times 3{,}4$ (avant simplification) ?", "a": "$2 + 1 = 3$ décimales : $4{,}250 = 4{,}25$." },
      { "q": "Multiplier par $0{,}5$, c'est…", "a": "Prendre la moitié : $18 \\times 0{,}5 = 9$." },
      { "q": "Pourquoi $0{,}1 \\times 0{,}1 = 0{,}01$ ?", "a": "Un carré de $0{,}1\\text{ dm}$ de côté est un carré de $1\\text{ cm}$ de côté : son aire est $1\\text{ cm}^2$, soit $0{,}01\\text{ dm}^2$." },
      { "q": "Calculer $0{,}4 \\times 0{,}3$ en décomposant.", "a": "$(4 \\times 3) \\times (0{,}1 \\times 0{,}1) = 12 \\times 0{,}01 = 0{,}12$." }
    ]
  },
  "6N5": { // cours : js/data/cours/6N5.js
    "flashcards": [
      { "q": "Écrire l'égalité de la division euclidienne de $47$ par $5$.", "a": "$47 = 5 \\times 9 + 2$ (quotient $9$, reste $2$)." },
      { "q": "$135$ est-il divisible par $5$ ? par $2$ ?", "a": "Oui par $5$ (son chiffre des unités est $5$) et non par $2$ (son chiffre des unités est impair)." },
      { "q": "Citer tous les diviseurs de $12$.", "a": "$1, 2, 3, 4, 6, 12$." },
      { "q": "Calculer $8{,}4 \\div 4$.", "a": "$2{,}1$." },
      { "q": "Quelle condition doit vérifier le reste $r$ dans une division par $b$ ?", "a": "$r < b$ (le reste est strictement inférieur au diviseur)." }
    ]
  },
  "6N6": { // cours : js/data/cours/6N6.js
    "flashcards": [
      { "q": "Que signifie $\\frac{5}{8}$ comme quotient ?", "a": "C'est le nombre qui, multiplié par $8$, donne $5$ : $8 \\times \\frac{5}{8} = 5$. On a aussi $\\frac{5}{8} = 5 \\div 8 = 0{,}625$." },
      { "q": "Quel nombre manque : $9 \\times \\ldots = 4$ ?", "a": "$\\frac{4}{9}$, car $9 \\times \\frac{4}{9} = 4$." },
      { "q": "Simplifier $\\frac{15}{25}$.", "a": "$\\frac{15}{25} = \\frac{15 \\div 5}{25 \\div 5} = \\frac{3}{5}$." },
      { "q": "Écrire $\\frac{11}{4}$ sous forme de nombre mixte.", "a": "$11 = 2 \\times 4 + 3$, donc $\\frac{11}{4} = 2 + \\frac{3}{4}$." },
      { "q": "Quel est le plus grand : $\\frac{1}{6}$ ou $\\frac{1}{4}$ ?", "a": "$\\frac{1}{4}$ : avec le même numérateur, le plus petit dénominateur donne la plus grande fraction." },
      { "q": "$\\frac{1}{3}$ est-il un nombre décimal ?", "a": "Non : $1 \\div 3 = 0{,}333\\ldots$ ne s'arrête jamais. $\\frac{1}{3}$ n'est pas un nombre décimal." },
      { "q": "Donner l'arrondi de $\\frac{1}{3}$ au centième.", "a": "$\\frac{1}{3} = 0{,}333\\ldots$ : le chiffre des millièmes est $3$, on garde la valeur inférieure. Donc $\\frac{1}{3} \\approx 0{,}33$." }
    ]
  },
  "6N7": { // cours : js/data/cours/6N7.js
    "flashcards": [
      { "q": "Calculer $\\frac{4}{11} + \\frac{5}{11}$.", "a": "$\\frac{9}{11}$ : on additionne les numérateurs et on garde le dénominateur." },
      { "q": "Calculer $\\frac{1}{2} + \\frac{1}{4}$.", "a": "$\\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}$." },
      { "q": "Calculer $\\frac{1}{3} + \\frac{1}{2}$.", "a": "Un multiple commun de $3$ et $2$ est $6$ : $\\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}$." },
      { "q": "Calculer $4 \\times \\frac{2}{9}$.", "a": "$\\frac{8}{9}$ (on multiplie seulement le numérateur)." },
      { "q": "Combien valent les $\\frac{2}{3}$ de $30$ ?", "a": "$30 \\div 3 = 10$, puis $10 \\times 2 = 20$." },
      { "q": "Calculer $1 - \\frac{3}{8}$.", "a": "$1 = \\frac{8}{8}$, donc $\\frac{8}{8} - \\frac{3}{8} = \\frac{5}{8}$." }
    ]
  },
  "6N8": { // cours : js/data/cours/6N8.js
    "flashcards": [
      { "q": "Compléter : $\\ldots + 45 = 100$.", "a": "$100 - 45 = 55$." },
      { "q": "Compléter : $6 \\times \\ldots = 42$.", "a": "$42 \\div 6 = 7$." },
      { "q": "Programme : $\\times 2$ puis $+ 3$. Quel résultat pour le nombre $8$ ?", "a": "$8 \\times 2 + 3 = 16 + 3 = 19$." },
      { "q": "Programme : $\\times 2$ puis $+ 3$. Le résultat est $25$ : quel est le nombre de départ ?", "a": "On remonte : $25 - 3 = 22$, puis $22 \\div 2 = 11$." },
      { "q": "Un motif a 2 jetons à l'étape 1 et en gagne 2 à chaque étape. Combien à l'étape 6 ?", "a": "$2 + 5 \\times 2 = 12$ jetons (c'est le double du numéro de l'étape)." }
    ]
  },
  "6P1": { // cours : js/data/cours/6P1.js
    "flashcards": [
      { "q": "Qu'est-ce que le coefficient de proportionnalité ?", "a": "C'est le nombre par lequel on multiplie toujours les valeurs d'une grandeur pour obtenir celles de l'autre." },
      { "q": "$4$ croissants coûtent $3{,}20$ €. Combien coûtent $8$ croissants ?", "a": "Deux fois plus de croissants : $2 \\times 3{,}20 = 6{,}40$ €." },
      { "q": "Combien font $10\\,\\%$ de $250$ ?", "a": "Le dixième de $250$ : $25$." },
      { "q": "Combien font $25\\,\\%$ de $36$ ?", "a": "Le quart de $36$ : $9$." },
      { "q": "Sur $25$ élèves, $9$ viennent à pied. Quel pourcentage cela représente-t-il ?", "a": "$\\frac{9}{25} = \\frac{9 \\times 4}{25 \\times 4} = \\frac{36}{100}$, soit $36\\,\\%$." },
      { "q": "Comment noter autrement qu'avec un tableau que $3$ cahiers coûtent $4{,}50$ € ?", "a": "Avec une flèche : $3$ cahiers $\\longrightarrow$ $4{,}50$ €, ou avec des parenthèses : ($3$ cahiers ; $4{,}50$ €)." },
      { "q": "Sur un plan, $1\\text{ cm}$ représente $2\\text{ m}$. Que représentent $3\\text{ cm}$ sur ce plan ?", "a": "$3 \\times 2 = 6$ : $3\\text{ cm}$ représentent $6\\text{ m}$ en réalité." }
    ]
  },
  "6D1": { // cours : js/data/cours/6D1.js
    "flashcards": [
      { "q": "Qu'est-ce que l'effectif d'une réponse dans une enquête ?", "a": "C'est le nombre de personnes qui ont donné cette réponse." },
      { "q": "Comment calcule-t-on l'effectif total ?", "a": "On additionne les effectifs de toutes les catégories." },
      { "q": "Que signifie « filtrer » un tableau ?", "a": "Ne garder que les lignes qui vérifient un critère donné." },
      { "q": "Dans un diagramme en barres, que représente la hauteur d'une barre ?", "a": "L'effectif de la catégorie (la hauteur est proportionnelle à l'effectif)." },
      { "q": "À quoi sert la case « Total » d'un tableau à double entrée ?", "a": "À regrouper les effectifs d'une ligne ou d'une colonne et à vérifier les calculs." },
      { "q": "Que faut-il décider avant de lancer une enquête ?", "a": "La question précise, les personnes à interroger et la façon de noter les réponses." },
      { "q": "Que signifie « consigner » une mesure ?", "a": "La noter aussitôt, avec son unité, par exemple dans un tableau." },
      { "q": "Que représente le disque entier d'un diagramme circulaire ?", "a": "L'effectif total : un demi-disque en représente la moitié, un quart de disque le quart." },
      { "q": "À quoi sert une courbe ?", "a": "À montrer l'évolution d'une grandeur, souvent au fil du temps : chaque point se lit sur les deux axes." }
    ]
  },
  "6D2": { // cours : js/data/cours/6D2.js
    "flashcards": [
      { "q": "Comment écrire « $3$ chances sur $10$ » avec une fraction ?", "a": "$\\frac{3}{10}$ : le nombre de chances au numérateur, le nombre total de cas au dénominateur." },
      { "q": "Qu'est-ce qu'un événement impossible ? Quelle est sa probabilité ?", "a": "Un événement qui ne peut jamais se produire ; sa probabilité vaut $0$." },
      { "q": "Quelle est la probabilité d'un événement certain ?", "a": "$1$." },
      { "q": "Probabilité d'obtenir $5$ avec un dé équilibré à six faces ?", "a": "$\\frac{1}{6}$." },
      { "q": "Un sac contient $2$ billes vertes et $6$ jaunes. Probabilité de tirer une verte ?", "a": "$\\frac{2}{8} = \\frac{1}{4}$." },
      { "q": "Que se passe-t-il pour la fréquence quand on répète une expérience un très grand nombre de fois ?", "a": "Elle se rapproche de la probabilité de l'événement." }
    ]
  },
  "6A1": { // cours : js/data/cours/6A1.js
    "flashcards": [
      { "q": "Qu'est-ce qu'une séquence d'instructions ?", "a": "Une suite d'instructions exécutées les unes après les autres, dans l'ordre." },
      { "q": "À quoi sert une boucle « répéter » ?", "a": "À exécuter plusieurs fois la même séquence d'instructions sans la réécrire." },
      { "q": "Quel angle utiliser dans « répéter 4 fois [avancer de 50 ; tourner de … degrés] » pour tracer un carré ?", "a": "$90$ degrés." },
      { "q": "Un script répète $5$ fois « avancer de $20$ pas ». Quelle distance parcourt le lutin ?", "a": "$5 \\times 20 = 100$ pas." },
      { "q": "Quel bloc démarre souvent un script Scratch ?", "a": "« Quand le drapeau vert est cliqué »." },
      { "q": "Qu'appelle-t-on l'entrée et la sortie d'un programme ?", "a": "L'entrée est ce que le programme reçoit au départ ; la sortie est ce qu'il produit à la fin." }
    ]
  },
  "6M1": { // cours : js/data/cours/6M1.js
    "flashcards": [
      { "q": "Combien de mètres dans $1\\text{ km}$ ?", "a": "$1\\text{ km} = 1\\,000\\text{ m}$." },
      { "q": "Convertir $58\\text{ mm}$ en $\\text{cm}$.", "a": "$1\\text{ cm} = 10\\text{ mm}$, donc $58\\text{ mm} = 58 \\div 10\\text{ cm} = 5{,}8\\text{ cm}$." },
      { "q": "Quelle est la formule du périmètre d’un rectangle ?", "a": "$P = 2 \\times (L + \\ell)$, avec $L$ la longueur et $\\ell$ la largeur." },
      { "q": "Quelle est la formule du périmètre d’un disque ?", "a": "$P = \\pi \\times d$ (ou $2 \\times \\pi \\times r$), avec $\\pi \\approx 3{,}14$." },
      { "q": "Que vaut environ le quotient du périmètre d’un disque par son diamètre ?", "a": "Environ $3{,}14$, quel que soit le disque : c'est le nombre $\\pi$. Le périmètre vaut un peu plus de $3$ fois le diamètre." },
      { "q": "Quel est le périmètre d'un carré de côté $2{,}5\\text{ cm}$ ?", "a": "$P = 4 \\times 2{,}5 = 10\\text{ cm}$." }
    ]
  },
  "6M2": { // cours : js/data/cours/6M2.js
    "flashcards": [
      { "q": "Quelle est la formule de l’aire d’un rectangle ?", "a": "$\\mathcal{A} = L \\times \\ell$ (longueur fois largeur)." },
      { "q": "Combien de $\\text{cm}^2$ dans $1\\text{ dm}^2$ ?", "a": "$1\\text{ dm}^2 = 100\\text{ cm}^2$ (un carré de 10 cm sur 10 cm)." },
      { "q": "Aire d'un carré de côté $7\\text{ cm}$ ?", "a": "$7 \\times 7 = 49\\text{ cm}^2$." },
      { "q": "Deux figures de même aire ont-elles forcément le même périmètre ?", "a": "**Non.** Exemple : un rectangle $4 \\times 1$ et un carré $2 \\times 2$ ont la même aire ($4$) mais des périmètres différents ($10$ et $8$)." },
      { "q": "On découpe une figure et on recolle les morceaux, sans trou ni chevauchement. Que devient son aire ?", "a": "Elle ne change pas. Le périmètre, lui, peut changer." },
      { "q": "Qu'est-ce que $1\\text{ km}^2$ ?", "a": "C'est l'aire d'un carré de $1\\text{ km}$ de côté." },
      { "q": "(Pour aller plus loin) Aire d'un triangle rectangle dont les côtés de l'angle droit mesurent $6\\text{ cm}$ et $4\\text{ cm}$ ?", "a": "C'est la moitié d'un rectangle de $6\\text{ cm}$ sur $4\\text{ cm}$ : $6 \\times 4 = 24$, puis $24 \\div 2 = 12\\text{ cm}^2$." }
    ]
  },
  "6M3": { // cours : js/data/cours/6M3.js
    "flashcards": [
      { "q": "Comment compter rapidement les cubes d'un pavé ?", "a": "On compte les cubes d'une couche, puis on multiplie par le nombre de couches." },
      { "q": "Grand cube formé de 4 petits cubes de $1\\text{ cm}^3$ par arête : quel est son volume ?", "a": "$4 \\times 4 = 16$ cubes par couche et $4$ couches : $16 \\times 4 = 64\\text{ cm}^3$." },
      { "q": "(Pour aller plus loin) Quelle est la formule du volume d’un pavé droit ?", "a": "$\\mathcal{V} = L \\times \\ell \\times h$." },
      { "q": "(Pour aller plus loin) Combien de $\\text{cm}^3$ dans $1\\text{ L}$ ?", "a": "$1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$." },
      { "q": "(Pour aller plus loin) À quoi correspond $1\\text{ cm}^3$ en contenance ?", "a": "$1\\text{ cm}^3 = 1\\text{ mL}$." },
      { "q": "Qu’est-ce qu’un centimètre cube ?", "a": "Le volume d'un cube de $1\\text{ cm}$ d'arête." }
    ]
  },
  "6M4": { // cours : js/data/cours/6M4.js
    "flashcards": [
      { "q": "Combien de secondes dans une heure ?", "a": "$1\\text{ h} = 60 \\times 60 = 3\\,600\\text{ s}$." },
      { "q": "Que vaut un quart d’heure en minutes ?", "a": "$15\\text{ min}$ (car $60 \\div 4 = 15$)." },
      { "q": "Convertir $2{,}5\\text{ h}$ en heures et minutes.", "a": "$2{,}5\\text{ h} = 2\\text{ h } 30\\text{ min}$." },
      { "q": "Quelle durée s’écoule entre 10 h 45 et 12 h 10 ?", "a": "15 min (jusqu’à 11 h) + 1 h + 10 min = 1 h 25 min." },
      { "q": "Combien d’heures dans 3 jours ?", "a": "$3 \\times 24 = 72\\text{ h}$." },
      { "q": "Que vaut $0{,}1\\text{ h}$ en minutes ?", "a": "$0{,}1 \\times 60 = 6\\text{ min}$." },
      { "q": "Combien de jours compte une année bissextile ?", "a": "$366$ jours : février a alors $29$ jours." },
      { "q": "Combien d’années dans un siècle ? Dans un millénaire ?", "a": "$100$ ans dans un siècle, $1\\,000$ ans dans un millénaire." }
    ]
  },
  "6G1": { // cours : js/data/cours/6G1.js
    "flashcards": [
      { "q": "Que désigne la notation $[AB)$ ?", "a": "La demi-droite d'origine $A$ passant par $B$." },
      { "q": "Quelle est la définition du milieu d’un segment ?", "a": "C'est le point du segment situé à égale distance des deux extrémités." },
      { "q": "Un cercle a un diamètre de $11\\text{ cm}$. Quel est son rayon ?", "a": "$11 \\div 2 = 5{,}5\\text{ cm}$." },
      { "q": "Qu’est-ce qu’une corde d’un cercle ?", "a": "Un segment dont les deux extrémités sont des points du cercle." },
      { "q": "Quelle est la plus grande corde d'un cercle ?", "a": "Un diamètre : aucune corde n'est plus longue." },
      { "q": "Deux droites perpendiculaires à une même droite sont…", "a": "… parallèles entre elles." },
      { "q": "Qu'est-ce qu'un losange ?", "a": "Un quadrilatère qui a quatre côtés de même longueur." }
    ]
  },
  "6G2": { // cours : js/data/cours/6G2.js
    "flashcards": [
      { "q": "Définition de la médiatrice d’un segment ?", "a": "La droite perpendiculaire au segment qui passe par son milieu." },
      { "q": "$M$ est sur la médiatrice de $[AB]$. Que peut-on dire de $MA$ et $MB$ ?", "a": "$MA = MB$." },
      { "q": "Que conserve la symétrie axiale ?", "a": "Les longueurs, les angles, l’alignement, les aires et les périmètres." },
      { "q": "Quel est le symétrique d'un cercle de centre $O$ et de rayon $r$ ?", "a": "Le cercle de centre $O'$, symétrique de $O$, et de même rayon $r$." },
      { "q": "Combien d’axes de symétrie possède un carré ?", "a": "4 : les deux diagonales et les deux médiatrices des côtés." },
      { "q": "Combien d’axes de symétrie possède un triangle équilatéral ?", "a": "3 (les médiatrices de ses côtés)." }
    ]
  },
  "6G3": { // cours : js/data/cours/6G3.js
    "flashcards": [
      { "q": "Qu’est-ce qu’un angle obtus ?", "a": "Un angle dont la mesure est comprise entre $90^\\circ$ et $180^\\circ$." },
      { "q": "Que vaut un angle plat ?", "a": "$180^\\circ$." },
      { "q": "Deux angles opposés par le sommet ont…", "a": "… la même mesure." },
      { "q": "Quel est le supplémentaire d'un angle de $72^\\circ$ ?", "a": "$180^\\circ - 72^\\circ = 108^\\circ$." },
      { "q": "Définition de la bissectrice d’un angle ?", "a": "La droite qui partage l’angle en deux angles adjacents de même mesure (on en trace souvent la demi-droite issue du sommet)." },
      { "q": "Comment construire au rapporteur la bissectrice d’un angle de $130^\\circ$ ?", "a": "On calcule la moitié, $65^\\circ$, puis on reporte cette mesure à partir d’un côté, le centre du rapporteur étant sur le sommet." }
    ]
  },
  "6G4": { // cours : js/data/cours/6G4.js
    "flashcards": [
      { "q": "Quelle est la somme des angles d’un triangle ?", "a": "$180^\\circ$." },
      { "q": "Combien mesure chaque angle d’un triangle équilatéral, et pourquoi ?", "a": "$60^\\circ$ : ses trois angles ont la même mesure et leur somme vaut $180^\\circ$, donc chacun mesure $180^\\circ \\div 3 = 60^\\circ$." },
      { "q": "Un triangle a deux angles de $60^\\circ$. Quelle est sa nature ?", "a": "Le troisième angle mesure $180^\\circ - 2 \\times 60^\\circ = 60^\\circ$ : les trois angles ont la même mesure, le triangle est **équilatéral**." },
      { "q": "Que sait-on des angles à la base d’un triangle isocèle ?", "a": "Ils ont la même mesure." },
      { "q": "Peut-on construire un triangle de côtés $2\\text{ cm}$, $3\\text{ cm}$ et $6\\text{ cm}$ ?", "a": "Non, car $2 + 3 = 5 < 6$." },
      { "q": "Quel est le centre du cercle circonscrit à un triangle ?", "a": "Le point de concours des trois médiatrices de ses côtés." },
      { "q": "Pourquoi les trois médiatrices d’un triangle $ABC$ passent-elles par un même point ?", "a": "Le point $O$ commun aux médiatrices de $[AB]$ et de $[BC]$ vérifie $OA = OB$ et $OB = OC$, donc $OA = OC$ : il est aussi sur la médiatrice de $[AC]$." }
    ]
  },
  "6G5": { // cours : js/data/cours/6G5.js
    "flashcards": [
      { "q": "Combien un cube a-t-il de faces, d’arêtes et de sommets ?", "a": "6 faces, 12 arêtes, 8 sommets." },
      { "q": "Comment dessine-t-on les arêtes cachées en perspective cavalière ?", "a": "En pointillés." },
      { "q": "Sur un pavé droit dessiné en perspective cavalière, combien d’arêtes sont cachées ?", "a": "$3$ arêtes, en pointillés ; les $9$ autres sont en traits pleins." },
      { "q": "Quelles sont les quatre vues d’un assemblage de cubes ?", "a": "De dessus, de face, de gauche et de droite." },
      { "q": "Quel lien y a-t-il entre la vue de gauche et la vue de droite ?", "a": "Elles sont symétriques l’une de l’autre : la rangée de devant change de côté." },
      { "q": "Combien de petits cubes forment un grand cube de 4 cubes d’arête ?", "a": "$4 \\times 4 \\times 4 = 64$." },
      { "q": "Quelle est la forme des faces d’un pavé droit ?", "a": "Des rectangles (des carrés dans le cas du cube)." },
      { "q": "Qu’est-ce qu’un patron d’un solide ?", "a": "Une figure plane qui, une fois pliée, permet de fabriquer le solide." },
      { "q": "Quelle est la différence entre un prisme droit et une pyramide ?", "a": "Un prisme a **deux** bases et des faces latérales rectangulaires ; une pyramide a **une** base et des faces latérales triangulaires qui se rejoignent au sommet." }
    ]
  }};

window.MATHS_EXERCISES_6E = {
  "6N1": [
    {
      "id": "6N1-1", "chapterId": "6N1", "tier": 1,
      "title": "Chiffre des centièmes",
      "statement": "Quel est le chiffre des centièmes dans le nombre $604{,}185$ ?",
      "type": "exact", "answer": "8",
      "hint1": "Après la virgule : 1er rang = dixièmes, 2e rang = centièmes, 3e rang = millièmes.",
      "hint2": "Les chiffres après la virgule sont $1$, $8$ et $5$.",
      "solution": "Dans $604{,}185$ : $1$ dixième, $8$ centièmes, $5$ millièmes. Le chiffre des centièmes est **8**.",
      "skill": "Chercher"
    },
    {
      "id": "6N1-2", "chapterId": "6N1", "tier": 1,
      "title": "Fraction décimale vers écriture à virgule",
      "statement": "Écrire sous forme décimale :\n$$\\frac{347}{100}$$",
      "type": "exact", "answer": "3,47",
      "hint1": "Diviser par $100$ fait reculer chaque chiffre de deux rangs.",
      "hint2": "Le chiffre des unités $7$ devient le chiffre des centièmes.",
      "solution": "$$\\frac{347}{100} = 3{,}47$$",
      "skill": "Représenter"
    },
    {
      "id": "6N1-3", "chapterId": "6N1", "tier": 2,
      "title": "Nombre de dizaines",
      "statement": "Combien y a-t-il de dizaines dans le nombre $58\\,326{,}9$ ?",
      "type": "exact", "answer": "5832",
      "hint1": "Attention : on demande le **nombre** de dizaines, pas le **chiffre** des dizaines.",
      "hint2": "On lit tous les chiffres jusqu'au rang des dizaines.",
      "solution": "$58\\,326{,}9 = 5\\,832 \\text{ dizaines} + 6{,}9$. Il y a donc **5 832** dizaines.",
      "skill": "Chercher"
    },
    {
      "id": "6N1-4", "chapterId": "6N1", "tier": 3,
      "title": "Pourcentage et écriture décimale",
      "statement": "Parmi les écritures suivantes, laquelle n'est **pas** égale à $0{,}4$ ?",
      "type": "mcq",
      "options": ["$\\frac{4}{100}$", "$40\\,\\%$", "$\\frac{40}{100}$", "$\\frac{2}{5}$"],
      "correctIndex": 0, "answer": "$\\frac{4}{100}$",
      "hint1": "$0{,}4$ = 4 dixièmes = 40 centièmes.",
      "hint2": "Convertis chaque écriture en nombre décimal ; par exemple $\\frac{2}{5} = \\frac{4}{10}$.",
      "solution": "$0{,}4 = \\frac{4}{10} = \\frac{40}{100} = 40\\,\\% = \\frac{2}{5}$. En revanche $\\frac{4}{100} = 0{,}04$ : c'est l'intrus.",
      "skill": "Représenter"
    },
    {
      "id": "6N1-5", "chapterId": "6N1", "tier": 4,
      "title": "Défi : Nombre mystère",
      "statement": "Je suis un nombre décimal. Mon chiffre des dizaines est $4$, mon chiffre des millièmes est $7$, mon chiffre des unités est le double de celui des dizaines, je n'ai ni dixièmes ni centièmes et je suis compris entre $40$ et $50$.\n**Qui suis-je ?**",
      "type": "exact", "answer": "48,007",
      "hint1": "Le chiffre des unités vaut $2 \\times 4$.",
      "hint2": "Pense aux zéros aux rangs des dixièmes et des centièmes.",
      "solution": "Dizaines : $4$ ; unités : $8$ ; dixièmes : $0$ ; centièmes : $0$ ; millièmes : $7$. Le nombre est **48,007**, bien compris entre $40$ et $50$.",
      "skill": "Raisonner"
    }
  ],
  "6N2": [
    {
      "id": "6N2-1", "chapterId": "6N2", "tier": 1,
      "title": "Comparer deux décimaux",
      "statement": "Choisir le bon symbole :\n$$7{,}08 \\dots 7{,}8$$",
      "type": "mcq",
      "options": ["$<$", "$>$", "$=$"],
      "correctIndex": 0, "answer": "$<$",
      "hint1": "Les parties entières sont égales : compare les chiffres des dixièmes.",
      "hint2": "$7{,}08$ a $0$ dixième, $7{,}8$ a $8$ dixièmes.",
      "solution": "Les parties entières sont égales. On compare les dixièmes : $7{,}08$ a $0$ dixième et $7{,}8$ en a $8$, donc $7{,}08 < 7{,}8$.",
      "skill": "Raisonner"
    },
    {
      "id": "6N2-2", "chapterId": "6N2", "tier": 1,
      "title": "Arrondir au dixième",
      "statement": "Donner l'arrondi au dixième de $15{,}362$.",
      "type": "exact", "answer": "15,4",
      "hint1": "Encadre $15{,}362$ entre deux nombres consécutifs ayant un seul chiffre après la virgule.",
      "hint2": "Regarde le chiffre des centièmes : $6$.",
      "solution": "Le chiffre des centièmes est $6$, donc on prend la borne du haut : $15{,}362 \\approx 15{,}4$.",
      "skill": "Calculer"
    },
    {
      "id": "6N2-3", "chapterId": "6N2", "tier": 2,
      "title": "Lire une abscisse",
      "statement": "Sur une demi-droite graduée, l'unité est partagée en $4$ parts égales. Le point $P$ est placé sur la $3^e$ graduation après le repère $5$.\n**Quelle est l'abscisse de $P$ ?**",
      "type": "exact", "answer": "5,75",
      "hint1": "Une graduation vaut $1 \\div 4 = 0{,}25$.",
      "hint2": "$3$ graduations valent $3 \\times 0{,}25 = 0{,}75$.",
      "solution": "Une graduation vaut $0{,}25$. Donc $P$ a pour abscisse $5 + 3 \\times 0{,}25 = 5 + 0{,}75 = 5{,}75$.",
      "skill": "Représenter"
    },
    {
      "id": "6N2-4", "chapterId": "6N2", "tier": 3,
      "title": "Le plus petit d'une liste",
      "statement": "Quel est le plus petit nombre de la liste :\n$$3{,}45 \\quad ; \\quad 3{,}405 \\quad ; \\quad 3{,}5 \\quad ; \\quad 3{,}054$$",
      "type": "mcq",
      "options": ["$3{,}054$", "$3{,}405$", "$3{,}45$", "$3{,}5$"],
      "correctIndex": 0, "answer": "$3{,}054$",
      "hint1": "Écris tous les nombres avec trois décimales.",
      "hint2": "$3{,}450$ ; $3{,}405$ ; $3{,}500$ ; $3{,}054$.",
      "solution": "Avec trois décimales : $3{,}054 < 3{,}405 < 3{,}450 < 3{,}500$. Le plus petit est **3,054**.",
      "skill": "Raisonner"
    },
    {
      "id": "6N2-5", "chapterId": "6N2", "tier": 4,
      "title": "Défi : Chiffre manquant",
      "statement": "On cherche le chiffre $c$ tel que $2{,}c7 > 2{,}86$ et $2{,}c7$ arrondi au dixième soit égal à $3$.\n**Quelle est la valeur de $c$ ?**",
      "type": "exact", "answer": "9",
      "hint1": "Quels chiffres rendent vraie l'inégalité $2{,}c7 > 2{,}86$ ? Compare d'abord les dixièmes.",
      "hint2": "Teste $c = 8$ : $2{,}87$ arrondi au dixième donne $2{,}9$.",
      "solution": "$c = 8$ donne $2{,}87 \\approx 2{,}9$ ; $c = 9$ donne $2{,}97 \\approx 3{,}0 = 3$. Donc $c = $ **9**.",
      "skill": "Raisonner"
    }
  ],
  "6N3": [
    {
      "id": "6N3-1", "chapterId": "6N3", "tier": 1,
      "title": "Somme de deux décimaux",
      "statement": "Calculer :\n$$A = 12{,}7 + 5{,}48$$",
      "type": "exact", "answer": "18,18",
      "hint1": "Aligne les virgules : $12{,}70 + 5{,}48$.",
      "hint2": "$70$ centièmes $+ 48$ centièmes $= 118$ centièmes.",
      "solution": "$$A = 12{,}70 + 5{,}48 = 18{,}18$$",
      "skill": "Calculer"
    },
    {
      "id": "6N3-2", "chapterId": "6N3", "tier": 2,
      "title": "Différence avec des zéros",
      "statement": "Calculer :\n$$B = 20 - 7{,}35$$",
      "type": "exact", "answer": "12,65",
      "hint1": "Écris $20 = 20{,}00$.",
      "hint2": "Tu peux passer par $7{,}35 + \\dots = 20$.",
      "solution": "$$B = 20{,}00 - 7{,}35 = 12{,}65$$\nVérification : $7{,}35 + 12{,}65 = 20$.",
      "skill": "Calculer"
    },
    {
      "id": "6N3-3", "chapterId": "6N3", "tier": 2,
      "title": "Calcul astucieux",
      "statement": "Calculer astucieusement :\n$$C = 4{,}6 + 9{,}75 + 5{,}4 + 0{,}25$$",
      "type": "exact", "answer": "20",
      "hint1": "Regroupe les termes qui donnent des nombres entiers.",
      "hint2": "$4{,}6 + 5{,}4 = 10$ et $9{,}75 + 0{,}25 = 10$.",
      "solution": "$$C = (4{,}6 + 5{,}4) + (9{,}75 + 0{,}25) = 10 + 10 = 20$$",
      "skill": "Calculer"
    },
    {
      "id": "6N3-4", "chapterId": "6N3", "tier": 3,
      "title": "Rendu de monnaie",
      "statement": "Léna achète un livre à $8{,}90$ € et un carnet à $3{,}45$ €. Elle paie avec un billet de $20$ €.\n**Combien la caissière lui rend-elle (en euros) ?**",
      "type": "exact", "answer": "7,65",
      "hint1": "Calcule d'abord le prix total des achats.",
      "hint2": "$8{,}90 + 3{,}45 = 12{,}35$.",
      "solution": "Total : $8{,}90 + 3{,}45 = 12{,}35$ €. Monnaie : $20 - 12{,}35 = 7{,}65$ €.",
      "skill": "Modéliser"
    },
    {
      "id": "6N3-5", "chapterId": "6N3", "tier": 4,
      "title": "Défi : Carré magique",
      "statement": "Dans un carré magique, les trois nombres de chaque ligne, de chaque colonne et de chaque diagonale ont la même somme. Voici un carré magique incomplet :\n\n| $2$ | case A | $1{,}5$ |\n|:---:|:---:|:---:|\n|  | $2{,}25$ | $2{,}75$ |\n|  | case B | $2{,}5$ |\n\n**Quel nombre faut-il écrire dans la case B ?**",
      "type": "exact", "answer": "1,25",
      "hint1": "Cherche d'abord une ligne, une colonne ou une diagonale déjà complète : elle donne la somme commune.",
      "hint2": "La diagonale $2$ ; $2{,}25$ ; $2{,}5$ donne la somme commune. Trouve ensuite le nombre de la case A grâce à la première ligne.",
      "solution": "**Étape 1 :** la diagonale complète donne la somme commune : $2 + 2{,}25 + 2{,}5 = 6{,}75$.\n**Étape 2 :** première ligne : $2 + 1{,}5 = 3{,}5$, donc la case A contient $6{,}75 - 3{,}5 = 3{,}25$.\n**Étape 3 :** deuxième colonne : $3{,}25 + 2{,}25 = 5{,}5$, donc la case B contient $6{,}75 - 5{,}5 = 1{,}25$.\nRéponse : **1,25**.",
      "skill": "Chercher"
    }
  ],
  "6N4": [
    {
      "id": "6N4-1", "chapterId": "6N4", "tier": 1,
      "title": "Multiplier par 100",
      "statement": "Calculer :\n$$4{,}073 \\times 100$$",
      "type": "exact", "answer": "407,3",
      "hint1": "Multiplier par $100$ fait avancer chaque chiffre de deux rangs.",
      "hint2": "Le chiffre des centièmes $7$ devient le chiffre des unités.",
      "solution": "$$4{,}073 \\times 100 = 407{,}3$$",
      "skill": "Calculer"
    },
    {
      "id": "6N4-2", "chapterId": "6N4", "tier": 1,
      "title": "Multiplier par 0,01",
      "statement": "Calculer :\n$$56 \\times 0{,}01$$",
      "type": "exact", "answer": "0,56",
      "hint1": "Multiplier par $0{,}01$ revient à diviser par $100$.",
      "hint2": "$56 \\div 100$.",
      "solution": "$$56 \\times 0{,}01 = 56 \\div 100 = 0{,}56$$",
      "skill": "Calculer"
    },
    {
      "id": "6N4-3", "chapterId": "6N4", "tier": 2,
      "title": "Produit de deux décimaux",
      "statement": "Calculer :\n$$2{,}4 \\times 1{,}5$$",
      "type": "exact", "answer": "3,6",
      "hint1": "Calcule d'abord $24 \\times 15$ sans virgule.",
      "hint2": "$24 \\times 15 = 360$ ; il faut $1 + 1 = 2$ décimales.",
      "solution": "$24 \\times 15 = 360$, donc $2{,}4 \\times 1{,}5 = 3{,}60 = 3{,}6$.",
      "skill": "Calculer"
    },
    {
      "id": "6N4-6", "chapterId": "6N4", "tier": 2,
      "title": "Un produit de décimaux avec une aire",
      "statement": "Un rectangle mesure $4{,}3\\text{ dm}$ de long et $1{,}6\\text{ dm}$ de large.\nEn passant par les centimètres, **calculer son aire en $\\text{dm}^2$.**",
      "type": "exact", "answer": "6,88",
      "hint1": "Convertis les deux longueurs en centimètres, puis calcule l'aire en $\\text{cm}^2$.",
      "hint2": "L'aire vaut $43 \\times 16 = 688\\text{ cm}^2$, et $1\\text{ dm}^2 = 100\\text{ cm}^2$.",
      "solution": "En centimètres, le rectangle mesure $43\\text{ cm}$ sur $16\\text{ cm}$ : son aire est $43 \\times 16 = 688\\text{ cm}^2$. Comme $1\\text{ dm}^2 = 100\\text{ cm}^2$, l'aire est $6{,}88\\text{ dm}^2$. On retrouve ainsi $4{,}3 \\times 1{,}6 = 6{,}88$.",
      "skill": "Modéliser"
    },
    {
      "id": "6N4-4", "chapterId": "6N4", "tier": 3,
      "title": "Ordre de grandeur",
      "statement": "Sans poser l'opération, quel est l'ordre de grandeur le plus adapté pour $49{,}7 \\times 2{,}1$ ?",
      "type": "mcq",
      "options": ["$100$", "$10$", "$1\\,000$", "$50$"],
      "correctIndex": 0, "answer": "$100$",
      "hint1": "Arrondis chaque facteur à une valeur simple.",
      "hint2": "$49{,}7 \\approx 50$ et $2{,}1 \\approx 2$.",
      "solution": "$49{,}7 \\times 2{,}1 \\approx 50 \\times 2 = 100$. (Valeur exacte : $104{,}37$.)",
      "skill": "Raisonner"
    },
    {
      "id": "6N4-5", "chapterId": "6N4", "tier": 4,
      "title": "Défi : Prix au kilogramme",
      "statement": "Des pommes coûtent $2{,}35$ € le kilogramme. Hugo en achète $3{,}2$ kg et paie avec un billet de $10$ €.\n**Combien lui rend-on (en euros) ?**",
      "type": "exact", "answer": "2,48",
      "hint1": "Calcule le prix payé : $2{,}35 \\times 3{,}2$.",
      "hint2": "$235 \\times 32 = 7\\,520$, avec $3$ décimales : $7{,}52$.",
      "solution": "Prix : $2{,}35 \\times 3{,}2 = 7{,}52$ €. Monnaie rendue : $10 - 7{,}52 = 2{,}48$ €.",
      "skill": "Modéliser"
    }
  ],
  "6N5": [
    {
      "id": "6N5-1", "chapterId": "6N5", "tier": 1,
      "title": "Quotient d'une division euclidienne",
      "statement": "Dans la division euclidienne de $93$ par $7$, quel est le **quotient** ?",
      "type": "exact", "answer": "13",
      "hint1": "Cherche le plus grand multiple de $7$ inférieur ou égal à $93$.",
      "hint2": "$7 \\times 13 = 91$ et $7 \\times 14 = 98$.",
      "solution": "$93 = 7 \\times 13 + 2$ avec $2 < 7$ : le quotient est **13** (et le reste $2$).",
      "skill": "Calculer"
    },
    {
      "id": "6N5-2", "chapterId": "6N5", "tier": 1,
      "title": "Critère de divisibilité",
      "statement": "Lequel de ces nombres est divisible par $5$ ?",
      "type": "mcq",
      "options": ["$2\\,455$", "$1\\,052$", "$3\\,504$", "$5\\,331$"],
      "correctIndex": 0, "answer": "$2\\,455$",
      "hint1": "Un nombre est divisible par $5$ si son chiffre des unités est $0$ ou $5$.",
      "hint2": "Regarde uniquement le dernier chiffre de chaque nombre : pour $1\\,052$, c'est $2$.",
      "solution": "Chiffres des unités : $5$ ; $2$ ; $4$ ; $1$. Seul le premier est $0$ ou $5$ : **2 455** est divisible par $5$ ($2\\,455 = 5 \\times 491$).",
      "skill": "Raisonner"
    },
    {
      "id": "6N5-3", "chapterId": "6N5", "tier": 2,
      "title": "Problème de groupement",
      "statement": "Un car transporte au maximum $54$ passagers. Combien de cars faut-il au minimum pour transporter $400$ personnes ?",
      "type": "exact", "answer": "8",
      "hint1": "Effectue la division euclidienne de $400$ par $54$.",
      "hint2": "$400 = 54 \\times 7 + 22$ : que faire des $22$ personnes restantes ?",
      "solution": "$400 = 54 \\times 7 + 22$. Sept cars ne suffisent pas ($22$ personnes restent) : il faut **8** cars.",
      "skill": "Modéliser"
    },
    {
      "id": "6N5-4", "chapterId": "6N5", "tier": 3,
      "title": "Division décimale",
      "statement": "Quatre amis se partagent équitablement une addition de $58{,}6$ €.\n**Combien chacun paie-t-il (en euros) ?**",
      "type": "exact", "answer": "14,65",
      "hint1": "Calcule $58{,}6 \\div 4$ en continuant la division après la virgule.",
      "hint2": "$4 \\times 14 = 56$, il reste $2{,}6$ ; $2{,}6 \\div 4 = 0{,}65$.",
      "solution": "$$58{,}6 \\div 4 = 14{,}65$$\nVérification : $4 \\times 14{,}65 = 58{,}6$.",
      "skill": "Calculer"
    },
    {
      "id": "6N5-5", "chapterId": "6N5", "tier": 4,
      "title": "Défi : Nombre de billes",
      "statement": "Un nombre de billes est compris entre $50$ et $70$. Si on les range par $6$, il en reste $1$. Si on les range par $5$, il n'en reste aucune.\n**Combien y a-t-il de billes ?**",
      "type": "exact", "answer": "55",
      "hint1": "Liste les multiples de $5$ entre $50$ et $70$.",
      "hint2": "Parmi $50, 55, 60, 65, 70$, lequel donne un reste de $1$ dans la division par $6$ ?",
      "solution": "Multiples de $5$ : $50, 55, 60, 65, 70$. Divisions par $6$ : $50 = 6 \\times 8 + 2$, $55 = 6 \\times 9 + 1$, $60 = 6 \\times 10$, $65 = 6 \\times 10 + 5$, $70 = 6 \\times 11 + 4$. Il y a **55** billes.",
      "skill": "Raisonner"
    }
  ],
  "6N6": [
    {
      "id": "6N6-1",
      "chapterId": "6N6",
      "tier": 1,
      "title": "La fraction, un quotient",
      "statement": "Quel nombre faut-il écrire à la place des pointillés ?\n$$7 \\times \\ldots = 3$$\n*Donne ta réponse sous forme de fraction (exemple : 2/9).*",
      "type": "exact",
      "answer": "3/7",
      "hint1": "Par définition, $\\frac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$.",
      "hint2": "Par exemple, $5 \\times \\frac{2}{5} = 2$.",
      "solution": "Le nombre qui, multiplié par $7$, donne $3$ est le quotient de $3$ par $7$ :\n$$7 \\times \\frac{3}{7} = 3$$\nLa réponse est $\\frac{3}{7}$.",
      "skill": "Chercher"
    },
    {
      "id": "6N6-2",
      "chapterId": "6N6",
      "tier": 1,
      "title": "Lire une abscisse fractionnaire",
      "statement": "Sur une demi-droite graduée, l'unité (de $0$ à $1$) est partagée en $5$ parts égales. Le point $A$ est placé sur la $7^{\\text{e}}$ graduation après l'origine.\n**Quelle est l'abscisse du point $A$ ?**",
      "type": "mcq",
      "options": [
        "$\\frac{7}{5}$",
        "$\\frac{5}{7}$",
        "$7{,}5$",
        "$\\frac{1}{7}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{7}{5}$",
      "hint1": "Chaque graduation représente un cinquième de l'unité.",
      "hint2": "$A$ est au-delà de la $5^{\\text{e}}$ graduation, donc après $1$ : son abscisse est supérieure à $1$.",
      "solution": "Chaque petite graduation vaut $\\frac{1}{5}$. Le point $A$ est à $7$ graduations de l'origine, donc son abscisse est $\\frac{7}{5}$ (soit $1 + \\frac{2}{5}$, entre $1$ et $2$).",
      "skill": "Représenter"
    },
    {
      "id": "6N6-3",
      "chapterId": "6N6",
      "tier": 2,
      "title": "Compléter une égalité de fractions",
      "statement": "Compléter l'égalité :\n$$\\frac{3}{4} = \\frac{\\ldots}{20}$$",
      "type": "exact",
      "answer": "15",
      "hint1": "Par quel nombre faut-il multiplier $4$ pour obtenir $20$ ?",
      "hint2": "$4 \\times 5 = 20$ : multiplie aussi le numérateur par $5$.",
      "solution": "$$\\frac{3}{4} = \\frac{3 \\times 5}{4 \\times 5} = \\frac{15}{20}$$\nLe nombre manquant est $15$.",
      "skill": "Calculer"
    },
    {
      "id": "6N6-4",
      "chapterId": "6N6",
      "tier": 3,
      "title": "Comparer deux fractions",
      "statement": "Choisir le symbole qui convient :\n$$\\frac{5}{8} \\ \\ldots \\ \\frac{3}{4}$$",
      "type": "mcq",
      "options": [
        "$<$",
        "$>$",
        "$=$"
      ],
      "correctIndex": 0,
      "answer": "$<$",
      "hint1": "$8$ est un multiple de $4$ : écris $\\frac{3}{4}$ avec le dénominateur $8$.",
      "hint2": "$\\frac{3}{4} = \\frac{6}{8}$ : il reste à comparer les numérateurs.",
      "solution": "$\\frac{3}{4} = \\frac{3 \\times 2}{4 \\times 2} = \\frac{6}{8}$. Comme $5 < 6$, on a $\\frac{5}{8} < \\frac{6}{8}$, donc :\n$$\\frac{5}{8} < \\frac{3}{4}$$",
      "skill": "Raisonner"
    },
    {
      "id": "6N6-5",
      "chapterId": "6N6",
      "tier": 4,
      "title": "Défi : Le plus grand nombre",
      "statement": "Parmi les nombres suivants, lequel est **le plus grand** ?\n$$\\frac{7}{3} \\qquad 2 + \\frac{1}{6} \\qquad \\frac{5}{2} \\qquad \\frac{11}{6}$$",
      "type": "mcq",
      "options": [
        "$\\frac{5}{2}$",
        "$\\frac{7}{3}$",
        "$2 + \\frac{1}{6}$",
        "$\\frac{11}{6}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{5}{2}$",
      "hint1": "Écris tous les nombres avec le dénominateur $6$.",
      "hint2": "$\\frac{7}{3} = \\frac{14}{6}$, $2 + \\frac{1}{6} = \\frac{13}{6}$, $\\frac{5}{2} = \\frac{15}{6}$.",
      "solution": "Avec le dénominateur commun $6$ :\n$$\\frac{7}{3} = \\frac{14}{6} \\qquad 2 + \\frac{1}{6} = \\frac{12}{6} + \\frac{1}{6} = \\frac{13}{6} \\qquad \\frac{5}{2} = \\frac{15}{6} \\qquad \\frac{11}{6}$$\nOn range : $\\frac{11}{6} < \\frac{13}{6} < \\frac{14}{6} < \\frac{15}{6}$. Le plus grand est $\\frac{5}{2}$.",
      "skill": "Raisonner"
    }
  ],
  "6N7": [
    {
      "id": "6N7-1",
      "chapterId": "6N7",
      "tier": 1,
      "title": "Addition de fractions de même dénominateur",
      "statement": "Calculer et donner le résultat sous forme de fraction :\n$$A = \\frac{2}{9} + \\frac{5}{9}$$",
      "type": "exact",
      "answer": "7/9",
      "hint1": "Les dénominateurs sont égaux : on additionne les numérateurs.",
      "hint2": "$2 + 5 = 7$ et on garde le dénominateur $9$.",
      "solution": "$$A = \\frac{2 + 5}{9} = \\frac{7}{9}$$",
      "skill": "Calculer"
    },
    {
      "id": "6N7-2",
      "chapterId": "6N7",
      "tier": 1,
      "title": "Fraction d'une quantité",
      "statement": "Calculer les $\\frac{2}{5}$ de $35$.",
      "type": "exact",
      "answer": "14",
      "hint1": "Divise d'abord $35$ par $5$.",
      "hint2": "$35 \\div 5 = 7$, puis multiplie par $2$.",
      "solution": "$$\\frac{2}{5} \\times 35 = (35 \\div 5) \\times 2 = 7 \\times 2 = 14$$",
      "skill": "Calculer"
    },
    {
      "id": "6N7-3",
      "chapterId": "6N7",
      "tier": 2,
      "title": "Multiplier une fraction par un entier",
      "statement": "Calculer et donner le résultat sous forme de fraction **simplifiée** :\n$$B = 4 \\times \\frac{3}{10}$$",
      "type": "exact",
      "answer": "6/5",
      "hint1": "On multiplie seulement le numérateur par l'entier.",
      "hint2": "$4 \\times \\frac{3}{10} = \\frac{12}{10}$, puis simplifie par $2$.",
      "solution": "$$B = \\frac{4 \\times 3}{10} = \\frac{12}{10} = \\frac{12 \\div 2}{10 \\div 2} = \\frac{6}{5}$$",
      "skill": "Calculer"
    },
    {
      "id": "6N7-4",
      "chapterId": "6N7",
      "tier": 3,
      "title": "Addition avec dénominateurs multiples",
      "statement": "Calculer et donner le résultat sous forme de fraction :\n$$C = \\frac{3}{4} + \\frac{5}{8}$$",
      "type": "exact",
      "answer": "11/8",
      "hint1": "$8$ est un multiple de $4$ : écris $\\frac{3}{4}$ en huitièmes.",
      "hint2": "$\\frac{3}{4} = \\frac{6}{8}$ : il reste à additionner les numérateurs.",
      "solution": "$$C = \\frac{3 \\times 2}{4 \\times 2} + \\frac{5}{8} = \\frac{6}{8} + \\frac{5}{8} = \\frac{11}{8}$$",
      "skill": "Calculer"
    },
    {
      "id": "6N7-5",
      "chapterId": "6N7",
      "tier": 4,
      "title": "Défi : Ce qu'il reste",
      "statement": "Léa dépense $\\frac{1}{2}$ de son argent de poche pour un livre et $\\frac{1}{6}$ pour une place de cinéma.\n**Quelle fraction de son argent de poche lui reste-t-il ?** (fraction simplifiée)",
      "type": "exact",
      "answer": "1/3",
      "hint1": "L'argent de poche entier correspond à $1 = \\frac{6}{6}$.",
      "hint2": "Elle a dépensé $\\frac{3}{6} + \\frac{1}{6} = \\frac{4}{6}$.",
      "solution": "Dépenses : $\\frac{1}{2} + \\frac{1}{6} = \\frac{3}{6} + \\frac{1}{6} = \\frac{4}{6}$.\nReste : $$\\frac{6}{6} - \\frac{4}{6} = \\frac{2}{6} = \\frac{1}{3}$$\nIl lui reste le tiers de son argent de poche.",
      "skill": "Modéliser"
    },
    {
      "id": "6N7-6",
      "chapterId": "6N7",
      "tier": 3,
      "title": "Fractions de dénominateurs quelconques",
      "statement": "Calculer $\\frac{3}{5} + \\frac{1}{2}$.\nDonner le résultat sous forme de fraction simplifiée au maximum.",
      "type": "exact",
      "answer": "11/10",
      "hint1": "$5$ et $2$ ne sont pas multiples l'un de l'autre : cherche d'abord un multiple commun à ces deux nombres.",
      "hint2": "$10$ est un multiple commun : écris chaque fraction avec le dénominateur $10$.",
      "solution": "$$\\frac{3}{5} + \\frac{1}{2} = \\frac{3 \\times 2}{5 \\times 2} + \\frac{1 \\times 5}{2 \\times 5} = \\frac{6}{10} + \\frac{5}{10} = \\frac{11}{10}$$\n$11$ et $10$ n'ont pas de diviseur commun autre que $1$ : la fraction $\\frac{11}{10}$ ne peut plus être simplifiée.",
      "skill": "Calculer"
    }
  ],
  "6N8": [
    {
      "id": "6N8-1",
      "chapterId": "6N8",
      "tier": 1,
      "title": "Égalité à trou (addition)",
      "statement": "Quel nombre faut-il écrire à la place des pointillés ?\n$$\\ldots + 38 = 105$$",
      "type": "exact",
      "answer": "67",
      "hint1": "On cherche le nombre auquel on ajoute 38 pour obtenir 105 : fais une soustraction.",
      "hint2": "Calcule $105 - 38$.",
      "solution": "$105 - 38 = 67$. Vérification : $67 + 38 = 105$.",
      "skill": "Calculer"
    },
    {
      "id": "6N8-2",
      "chapterId": "6N8",
      "tier": 1,
      "title": "Égalité à trou (multiplication)",
      "statement": "Quel nombre faut-il écrire à la place des pointillés ?\n$$7 \\times \\ldots = 84$$",
      "type": "exact",
      "answer": "12",
      "hint1": "On retrouve un facteur manquant par une division.",
      "hint2": "Calcule $84 \\div 7$.",
      "solution": "$84 \\div 7 = 12$. Vérification : $7 \\times 12 = 84$.",
      "skill": "Calculer"
    },
    {
      "id": "6N8-3",
      "chapterId": "6N8",
      "tier": 2,
      "title": "Appliquer un programme de calcul",
      "statement": "Voici un programme de calcul :\n• Choisir un nombre.\n• Le multiplier par $4$.\n• Soustraire $6$ au résultat.\n**Quel résultat obtient-on en choisissant $9$ ?**",
      "type": "exact",
      "answer": "30",
      "hint1": "Applique les instructions dans l'ordre.",
      "hint2": "$9 \\times 4 = 36$.",
      "solution": "$$9 \\times 4 = 36 \\qquad 36 - 6 = 30$$\nOn obtient $30$.",
      "skill": "Calculer"
    },
    {
      "id": "6N8-4",
      "chapterId": "6N8",
      "tier": 3,
      "title": "Schéma en barres",
      "statement": "Un stylo et une gomme coûtent ensemble $3{,}60$ €. Le stylo coûte **deux fois plus cher** que la gomme.\n**Quel est le prix de la gomme, en euros ?**",
      "type": "exact",
      "answer": "1,2",
      "hint1": "Fais un schéma : la gomme correspond à une barre, le stylo à deux barres identiques.",
      "hint2": "Il y a $3$ barres égales pour $3{,}60$ €.",
      "solution": "Schéma : gomme = $1$ part, stylo = $2$ parts, soit $3$ parts égales pour $3{,}60$ €.\n$$3{,}60 \\div 3 = 1{,}20$$\nLa gomme coûte $1{,}20$ € (et le stylo $2{,}40$ €).",
      "skill": "Modéliser"
    },
    {
      "id": "6N8-5",
      "chapterId": "6N8",
      "tier": 4,
      "title": "Défi : Motif évolutif",
      "statement": "On construit un motif avec des carreaux : à l'étape $1$, il y a $5$ carreaux, puis on ajoute $4$ carreaux à chaque nouvelle étape ($5$, $9$, $13$, …).\n**Combien de carreaux y aura-t-il à l'étape $25$ ?**",
      "type": "exact",
      "answer": "101",
      "hint1": "De l'étape $1$ à l'étape $25$, combien de fois ajoute-t-on $4$ carreaux ?",
      "hint2": "On ajoute $24$ fois $4$ carreaux.",
      "solution": "De l'étape $1$ à l'étape $25$, on ajoute $24$ fois $4$ carreaux :\n$$5 + 24 \\times 4 = 5 + 96 = 101$$\nAutre écriture de la règle : $4 \\times 25 + 1 = 101$.",
      "skill": "Chercher"
    }
  ],
  "6P1": [
    {
      "id": "6P1-1",
      "chapterId": "6P1",
      "tier": 1,
      "title": "Linéarité multiplicative",
      "statement": "$4$ croissants coûtent $3{,}20$ €.\n**Combien coûtent $8$ croissants, en euros ?** (même prix unitaire)",
      "type": "exact",
      "answer": "6,4",
      "hint1": "$8$ croissants, c'est deux fois plus que $4$ croissants.",
      "hint2": "Calcule $2 \\times 3{,}20$.",
      "solution": "$8 = 2 \\times 4$, donc le prix est deux fois plus grand :\n$$2 \\times 3{,}20 = 6{,}40$$\n$8$ croissants coûtent $6{,}40$ €.",
      "skill": "Calculer"
    },
    {
      "id": "6P1-2",
      "chapterId": "6P1",
      "tier": 1,
      "title": "Reconnaître la proportionnalité",
      "statement": "Parmi les situations suivantes, laquelle est une **situation de proportionnalité** ?",
      "type": "mcq",
      "options": [
        "Le prix payé et la masse de pommes achetées à 2,50 € le kilogramme",
        "La taille d'un enfant et son âge",
        "La pointure de chaussures d'une personne et son âge",
        "Le prix d'une course de taxi (prise en charge fixe de 4 €, puis 1 € par km) et la distance parcourue"
      ],
      "correctIndex": 0,
      "answer": "Le prix payé et la masse de pommes achetées à 2,50 € le kilogramme",
      "hint1": "Cherche la situation où l'on multiplie toujours par le même nombre.",
      "hint2": "Pour le taxi, que paie-t-on pour 0 km ?",
      "solution": "Le prix des pommes s'obtient toujours en multipliant la masse par $2{,}50$ : c'est une situation de proportionnalité. Le taxi n'est pas proportionnel à cause des $4$ € de prise en charge ; la taille ou la pointure ne sont pas proportionnelles à l'âge.",
      "skill": "Raisonner"
    },
    {
      "id": "6P1-3",
      "chapterId": "6P1",
      "tier": 2,
      "title": "Retour à l'unité",
      "statement": "$5\\text{ kg}$ de pommes coûtent $12$ €.\n**Combien coûtent $3\\text{ kg}$ de ces pommes, en euros ?**",
      "type": "exact",
      "answer": "7,2",
      "hint1": "Calcule d'abord le prix d'un kilogramme.",
      "hint2": "$12 \\div 5 = 2{,}40$ €.",
      "solution": "Prix d'un kilogramme : $12 \\div 5 = 2{,}40$ €.\nPrix de $3\\text{ kg}$ : $3 \\times 2{,}40 = 7{,}20$ €.",
      "skill": "Calculer"
    },
    {
      "id": "6P1-4",
      "chapterId": "6P1",
      "tier": 3,
      "title": "Appliquer un pourcentage",
      "statement": "Dans un collège, $30\\,\\%$ des $70$ élèves d'un club pratiquent la natation.\n**Combien d'élèves du club pratiquent la natation ?**",
      "type": "exact",
      "answer": "21",
      "hint1": "$30\\,\\%$ de $70$, c'est $\\frac{30}{100} \\times 70$.",
      "hint2": "$10\\,\\%$ de $70$ vaut $7$ ; donc $30\\,\\%$ vaut trois fois plus.",
      "solution": "$10\\,\\%$ de $70$ $= 7$, donc $30\\,\\%$ de $70$ $= 3 \\times 7 = 21$.\n$$\\frac{30}{100} \\times 70 = \\frac{2\\,100}{100} = 21$$",
      "skill": "Calculer"
    },
    {
      "id": "6P1-5",
      "chapterId": "6P1",
      "tier": 4,
      "title": "Défi : Lire une carte",
      "statement": "Sur une carte de randonnée, l'échelle graphique indique que $2\\text{ cm}$ représentent $500\\text{ m}$ en réalité. Un sentier mesure $6\\text{ cm}$ sur la carte. Un randonneur le parcourt à l'aller puis au retour.\n**Quelle distance réelle parcourt-il en tout, en kilomètres ?**",
      "type": "exact",
      "answer": "3",
      "hint1": "Compare la longueur du sentier sur la carte avec $2\\text{ cm}$ : combien de fois est-elle plus grande ?",
      "hint2": "$6\\text{ cm}$, c'est $3$ fois $2\\text{ cm}$ : calcule la longueur réelle du sentier en mètres. Pense ensuite à l'aller-retour et à la conversion en kilomètres.",
      "solution": "**Étape 1 :** $6\\text{ cm} = 3 \\times 2\\text{ cm}$, donc le sentier mesure $3 \\times 500 = 1\\,500\\text{ m}$ en réalité.\n**Étape 2 :** aller et retour : $2 \\times 1\\,500 = 3\\,000\\text{ m}$.\n**Étape 3 :** $3\\,000\\text{ m} = 3\\text{ km}$. Le randonneur parcourt $3\\text{ km}$.",
      "skill": "Modéliser"
    },
    {
      "id": "6P1-6",
      "chapterId": "6P1",
      "tier": 2,
      "title": "Exprimer une proportion en pourcentage",
      "statement": "Un club compte $50$ adhérents, dont $32$ pratiquent la natation.\n**Quel pourcentage des adhérents pratique la natation ?** (donner le nombre seul, sans le symbole %)",
      "type": "exact",
      "answer": "64",
      "hint1": "Écris la proportion sous forme de fraction : $32$ adhérents sur $50$.",
      "hint2": "Cherche une fraction égale de dénominateur $100$ : par quel nombre faut-il multiplier $50$ pour obtenir $100$ ?",
      "solution": "$$\\frac{32}{50} = \\frac{32 \\times 2}{50 \\times 2} = \\frac{64}{100}$$\nDonc $64\\,\\%$ des adhérents pratiquent la natation.",
      "skill": "Calculer"
    }
  ],
  "6D1": [
    {
      "id": "6D1-1",
      "chapterId": "6D1",
      "tier": 1,
      "title": "Effectif total d'une enquête",
      "statement": "On a demandé aux élèves d'une classe leur sport préféré :\n| Sport | Football | Basket | Natation | Danse |\n|:---:|:---:|:---:|:---:|:---:|\n| Effectif | 9 | 6 | 4 | 7 |\n**Combien d'élèves ont répondu à l'enquête ?**",
      "type": "exact",
      "answer": "26",
      "hint1": "L'effectif total est la somme de tous les effectifs.",
      "hint2": "Calcule $9 + 6 + 4 + 7$.",
      "solution": "$$9 + 6 + 4 + 7 = 26$$\n$26$ élèves ont répondu.",
      "skill": "Calculer"
    },
    {
      "id": "6D1-2",
      "chapterId": "6D1",
      "tier": 2,
      "title": "Tableau à double entrée",
      "statement": "Voici la répartition des élèves de deux classes :\n| | Demi-pensionnaires | Externes |\n|:---|:---:|:---:|\n| 6e A | 18 | 7 |\n| 6e B | 15 | 11 |\n**Combien y a-t-il d'élèves externes en tout dans les deux classes ?**",
      "type": "exact",
      "answer": "18",
      "hint1": "Utilise uniquement la colonne « Externes ».",
      "hint2": "Calcule $7 + 11$.",
      "solution": "Colonne « Externes » : $7 + 11 = 18$ élèves externes.",
      "skill": "Représenter"
    },
    {
      "id": "6D1-3",
      "chapterId": "6D1",
      "tier": 2,
      "title": "Filtrer selon un critère",
      "statement": "Voici les temps (en secondes) obtenus au $50\\text{ m}$ :\n| Élève | Ana | Bilal | Chloé | Dylan | Emma | Farid |\n|:---:|:---:|:---:|:---:|:---:|:---:|:---:|\n| Temps (s) | 8,4 | 7,9 | 9,1 | 8,0 | 7,6 | 8,7 |\n**Combien d'élèves ont couru en moins de $8{,}5$ secondes ?**",
      "type": "exact",
      "answer": "4",
      "hint1": "Compare chaque temps à $8{,}5$.",
      "hint2": "Chloé ($9{,}1$) et Farid ($8{,}7$) ne vérifient pas le critère.",
      "solution": "Temps inférieurs à $8{,}5$ s : Ana ($8{,}4$), Bilal ($7{,}9$), Dylan ($8{,}0$) et Emma ($7{,}6$).\n$4$ élèves vérifient le critère.",
      "skill": "Chercher"
    },
    {
      "id": "6D1-6",
      "chapterId": "6D1",
      "tier": 2,
      "title": "Lire une courbe de températures",
      "statement": "La courbe ci-dessous donne la température de l'eau d'un lac, relevée à midi le 1er de six mois d'une même année.\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:0.85rem auto;\"><svg class=\"geo-svg-figure\" viewBox=\"0 0 360 212\" width=\"360\" height=\"212\" style=\"max-width:360px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Courbe de la température de l'eau d'un lac, en degrés Celsius. Axe vertical gradué de 5 en 5. Février : 5 ; avril : 10 ; juin : 20 ; août : 25 ; octobre : 15 ; décembre : 5.\"><g stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"><line x1=\"40\" y1=\"157.5\" x2=\"350\" y2=\"157.5\"/><line x1=\"40\" y1=\"130\" x2=\"350\" y2=\"130\"/><line x1=\"40\" y1=\"102.5\" x2=\"350\" y2=\"102.5\"/><line x1=\"40\" y1=\"75\" x2=\"350\" y2=\"75\"/><line x1=\"40\" y1=\"47.5\" x2=\"350\" y2=\"47.5\"/><line x1=\"40\" y1=\"20\" x2=\"350\" y2=\"20\"/></g><g font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\" text-anchor=\"end\"><text x=\"34\" y=\"189\">0</text><text x=\"34\" y=\"161.5\">5</text><text x=\"34\" y=\"134\">10</text><text x=\"34\" y=\"106.5\">15</text><text x=\"34\" y=\"79\">20</text><text x=\"34\" y=\"51.5\">25</text><text x=\"34\" y=\"24\">30</text></g><g font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\" text-anchor=\"middle\"><text x=\"65\" y=\"203\">févr.</text><text x=\"115\" y=\"203\">avr.</text><text x=\"165\" y=\"203\">juin</text><text x=\"215\" y=\"203\">août</text><text x=\"265\" y=\"203\">oct.</text><text x=\"315\" y=\"203\">déc.</text></g><line x1=\"40\" y1=\"185\" x2=\"350\" y2=\"185\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\"/><line x1=\"40\" y1=\"185\" x2=\"40\" y2=\"10\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\"/><polyline points=\"65,157.5 115,130 165,75 215,47.5 265,102.5 315,157.5\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><g fill=\"#dc2626\"><circle cx=\"65\" cy=\"157.5\" r=\"3.5\"/><circle cx=\"115\" cy=\"130\" r=\"3.5\"/><circle cx=\"165\" cy=\"75\" r=\"3.5\"/><circle cx=\"215\" cy=\"47.5\" r=\"3.5\"/><circle cx=\"265\" cy=\"102.5\" r=\"3.5\"/><circle cx=\"315\" cy=\"157.5\" r=\"3.5\"/></g><text x=\"46\" y=\"14\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Température (°C)</text></svg></div>\n**De combien de degrés la température de l'eau a-t-elle augmenté entre avril et août ?** (donne seulement le nombre)",
      "type": "exact",
      "answer": "15",
      "hint1": "L'axe vertical est gradué de $5$ en $5$. Lis la hauteur du point d'avril, puis celle du point d'août.",
      "hint2": "En avril, la température est de $10$ °C. Lis celle d'août, puis calcule la différence.",
      "solution": "L'axe vertical est gradué de $5$ en $5$.\nEn avril : $10$ °C. En août : $25$ °C.\n$$25 - 10 = 15$$\nLa température de l'eau a augmenté de $15$ °C.",
      "skill": "Représenter"
    },
    {
      "id": "6D1-4",
      "chapterId": "6D1",
      "tier": 3,
      "title": "Lire un diagramme en barres",
      "statement": "Le diagramme ci-dessous indique le nombre de livres empruntés au CDI chaque jour d'une semaine.\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:0.85rem auto;\"><svg class=\"geo-svg-figure\" viewBox=\"0 0 320 215\" width=\"320\" height=\"215\" style=\"max-width:320px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagramme en barres, livres empruntés. Axe vertical gradué de 3 en 3. Lundi : 12 ; mardi : 18 ; mercredi : 6 ; jeudi : 15 ; vendredi : 9.\"><line x1=\"40\" y1=\"190\" x2=\"310\" y2=\"190\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"194\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">0</text><line x1=\"40\" y1=\"166\" x2=\"310\" y2=\"166\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"170\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">3</text><line x1=\"40\" y1=\"142\" x2=\"310\" y2=\"142\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"146\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">6</text><line x1=\"40\" y1=\"118\" x2=\"310\" y2=\"118\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"122\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">9</text><line x1=\"40\" y1=\"94\" x2=\"310\" y2=\"94\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"98\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">12</text><line x1=\"40\" y1=\"70\" x2=\"310\" y2=\"70\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"74\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">15</text><line x1=\"40\" y1=\"46\" x2=\"310\" y2=\"46\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"50\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">18</text><line x1=\"40\" y1=\"22\" x2=\"310\" y2=\"22\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><text x=\"34\" y=\"26\" text-anchor=\"end\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">21</text><rect x=\"58\" y=\"94\" width=\"34\" height=\"96\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1\"/><text x=\"75\" y=\"207\" text-anchor=\"middle\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">Lun.</text><rect x=\"110\" y=\"46\" width=\"34\" height=\"144\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1\"/><text x=\"127\" y=\"207\" text-anchor=\"middle\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">Mar.</text><rect x=\"162\" y=\"142\" width=\"34\" height=\"48\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1\"/><text x=\"179\" y=\"207\" text-anchor=\"middle\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">Mer.</text><rect x=\"214\" y=\"70\" width=\"34\" height=\"120\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1\"/><text x=\"231\" y=\"207\" text-anchor=\"middle\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">Jeu.</text><rect x=\"266\" y=\"118\" width=\"34\" height=\"72\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1\"/><text x=\"283\" y=\"207\" text-anchor=\"middle\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"11\" fill=\"var(--text-main, #0f172a)\">Ven.</text><line x1=\"40\" y1=\"190\" x2=\"310\" y2=\"190\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\"/><line x1=\"40\" y1=\"190\" x2=\"40\" y2=\"12\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\"/></svg></div>\n**Combien de livres de plus ont été empruntés le mardi que le mercredi ?**",
      "type": "exact",
      "answer": "12",
      "hint1": "L'axe vertical est gradué de $3$ en $3$. Lis la hauteur des barres « Mar. » et « Mer. ».",
      "hint2": "Mardi : $18$ livres ; mercredi : $6$ livres.",
      "solution": "Lecture : mardi $18$ livres, mercredi $6$ livres.\n$$18 - 6 = 12$$\nOn a emprunté $12$ livres de plus le mardi.",
      "skill": "Représenter"
    },
    {
      "id": "6D1-5",
      "chapterId": "6D1",
      "tier": 4,
      "title": "Défi : Deux classes réunies",
      "statement": "Dans une classe A de $30$ élèves, $40\\,\\%$ des élèves viennent au collège en bus. Dans une classe B de $20$ élèves, $25\\,\\%$ des élèves viennent en bus.\n**Quel pourcentage des élèves des deux classes réunies vient en bus ?** (donne seulement le nombre)",
      "type": "exact",
      "answer": "34",
      "hint1": "Attention : les deux classes n'ont pas le même effectif. Calcule d'abord le nombre d'élèves venant en bus dans chaque classe.",
      "hint2": "Classe A : $\\frac{40}{100} \\times 30 = 12$ élèves. Fais de même pour la classe B, puis écris la proportion sur l'effectif total avec le dénominateur $100$.",
      "solution": "**Étape 1 :** classe A : $\\frac{40}{100} \\times 30 = 12$ élèves ; classe B : $\\frac{25}{100} \\times 20 = 5$ élèves.\n**Étape 2 :** en tout, $12 + 5 = 17$ élèves sur $30 + 20 = 50$ viennent en bus.\n**Étape 3 :**\n$$\\frac{17}{50} = \\frac{17 \\times 2}{50 \\times 2} = \\frac{34}{100} = 34\\,\\%$$",
      "skill": "Calculer"
    }
  ],
  "6D2": [
    {
      "id": "6D2-1",
      "chapterId": "6D2",
      "tier": 1,
      "title": "Vocabulaire du hasard",
      "statement": "On lance un dé équilibré dont les faces sont numérotées de $1$ à $6$.\n**Comment qualifier l'événement « obtenir $7$ » ?**",
      "type": "mcq",
      "options": [
        "Impossible",
        "Certain",
        "Une chance sur deux",
        "Peu probable mais possible"
      ],
      "correctIndex": 0,
      "answer": "Impossible",
      "hint1": "Le nombre $7$ figure-t-il sur une face du dé ?",
      "hint2": "Un événement est « impossible » s'il ne peut jamais se produire, « certain » s'il se produit toujours.",
      "solution": "Aucune face ne porte le nombre $7$ : l'événement ne peut pas se produire, il est **impossible** (sa probabilité vaut $0$).",
      "skill": "Communiquer"
    },
    {
      "id": "6D2-2",
      "chapterId": "6D2",
      "tier": 1,
      "title": "Probabilité avec un dé",
      "statement": "On lance un dé équilibré à six faces numérotées de $1$ à $6$.\n**Quelle est la probabilité d'obtenir $4$ ?** (sous forme de fraction)",
      "type": "exact",
      "answer": "1/6",
      "hint1": "Combien y a-t-il d'issues possibles ? Combien sont favorables ?",
      "hint2": "$6$ issues possibles, $1$ favorable.",
      "solution": "Le dé est équilibré : $6$ issues équiprobables, dont $1$ seule favorable.\n$$\\text{probabilité d'obtenir } 4 = \\frac{1}{6}$$",
      "skill": "Calculer"
    },
    {
      "id": "6D2-6",
      "chapterId": "6D2",
      "tier": 1,
      "title": "Des chances au pourcentage",
      "statement": "Un sac contient $7$ jetons verts et $3$ jetons rouges. On tire un jeton au hasard : on a donc $3$ chances sur $10$ de tirer un jeton rouge.\n**Écris cette probabilité en pourcentage.** (réponse sans le symbole %)",
      "type": "exact",
      "answer": "30",
      "hint1": "Écris d'abord la fraction : le nombre de chances au numérateur, le nombre total de cas au dénominateur.",
      "hint2": "Un pourcentage est une fraction de dénominateur $100$ : cherche la fraction égale à $\\frac{3}{10}$ ayant ce dénominateur.",
      "solution": "« $3$ chances sur $10$ » s'écrit $\\frac{3}{10}$.\n$$\\frac{3}{10} = \\frac{3 \\times 10}{10 \\times 10} = \\frac{30}{100}$$\nLa probabilité est de **$30\\,\\%$**.",
      "skill": "Calculer"
    },
    {
      "id": "6D2-3",
      "chapterId": "6D2",
      "tier": 2,
      "title": "Tirage dans un sac",
      "statement": "Un sac contient $3$ billes rouges, $5$ billes bleues et $2$ billes vertes, indiscernables au toucher. On tire une bille au hasard.\n**Quelle est la probabilité de tirer une bille bleue ?** (fraction simplifiée)",
      "type": "exact",
      "answer": "1/2",
      "hint1": "Nombre total de billes : $3 + 5 + 2$.",
      "hint2": "$5$ billes bleues sur $10$ billes.",
      "solution": "Il y a $3 + 5 + 2 = 10$ billes, dont $5$ bleues :\n$$P(\\text{bleue}) = \\frac{5}{10} = \\frac{1}{2}$$",
      "skill": "Calculer"
    },
    {
      "id": "6D2-4",
      "chapterId": "6D2",
      "tier": 3,
      "title": "Roue de loterie",
      "statement": "Une roue équilibrée est partagée en $8$ secteurs identiques numérotés de $1$ à $8$. On la fait tourner.\n**Quelle est la probabilité d'obtenir un nombre pair strictement supérieur à $3$ ?** (fraction simplifiée)",
      "type": "exact",
      "answer": "3/8",
      "hint1": "Liste les nombres pairs entre $1$ et $8$, puis garde ceux supérieurs à $3$.",
      "hint2": "Issues favorables : $4$, $6$, $8$.",
      "solution": "Nombres pairs : $2$, $4$, $6$, $8$. Ceux strictement supérieurs à $3$ : $4$, $6$, $8$, soit $3$ issues favorables sur $8$.\n$$P = \\frac{3}{8}$$",
      "skill": "Raisonner"
    },
    {
      "id": "6D2-5",
      "chapterId": "6D2",
      "tier": 4,
      "title": "Défi : Regrouper deux séries",
      "statement": "Inès lance une pièce de monnaie $150$ fois et obtient « pile » $69$ fois. Malo lance la même pièce $100$ fois et obtient « pile » $61$ fois.\n**Quelle est la fréquence d'apparition de « pile » sur l'ensemble de leurs lancers ?** (écriture décimale)",
      "type": "exact",
      "answer": "0,52",
      "hint1": "Attention : ils n'ont pas fait le même nombre de lancers. Regroupe tous les lancers en une seule série.",
      "hint2": "Cherche le nombre total de « pile », puis le nombre total de lancers, et écris la fréquence sous forme de fraction.",
      "solution": "**Étape 1 :** nombre total de « pile » : $69 + 61 = 130$.\n**Étape 2 :** nombre total de lancers : $150 + 100 = 250$.\n**Étape 3 :**\n$$\\frac{130}{250} = \\frac{52}{100} = 0{,}52$$\nOn ne fait pas la moyenne de $0{,}46$ et $0{,}61$ (cela donnerait $0{,}535$), car les deux séries n'ont pas le même nombre de lancers.",
      "skill": "Calculer"
    }
  ],
  "6A1": [
    {
      "id": "6A1-1",
      "chapterId": "6A1",
      "tier": 1,
      "title": "Déplacement sur un quadrillage",
      "statement": "Un robot se déplace d'une case à chaque flèche. Il exécute le programme :\n$$\\rightarrow \\ \\rightarrow \\ \\rightarrow \\ \\uparrow \\ \\uparrow \\ \\leftarrow$$\n**À la fin, de combien de cases se trouve-t-il à droite de sa case de départ ?**",
      "type": "exact",
      "answer": "2",
      "hint1": "Ne regarde que les flèches horizontales.",
      "hint2": "$3$ cases vers la droite puis $1$ vers la gauche.",
      "solution": "Flèches horizontales : $3$ vers la droite, $1$ vers la gauche : $3 - 1 = 2$.\nLe robot est $2$ cases à droite (et $2$ cases au-dessus) de son départ.",
      "skill": "Représenter"
    },
    {
      "id": "6A1-2",
      "chapterId": "6A1",
      "tier": 1,
      "title": "Reconnaître une boucle",
      "statement": "Dans Scratch, quel bloc permet de **répéter** une séquence d'instructions plusieurs fois ?",
      "type": "mcq",
      "options": [
        "répéter 4 fois",
        "avancer de 10 pas",
        "dire Bonjour !",
        "quand le drapeau vert est cliqué"
      ],
      "correctIndex": 0,
      "answer": "répéter 4 fois",
      "hint1": "On cherche un bloc de la catégorie « Contrôle ».",
      "hint2": "Élimine les blocs de mouvement, d'apparence et d'événement.",
      "solution": "Le bloc « répéter 4 fois » est une **boucle** : les instructions placées à l'intérieur sont exécutées 4 fois.",
      "skill": "Communiquer"
    },
    {
      "id": "6A1-3",
      "chapterId": "6A1",
      "tier": 2,
      "title": "Distance parcourue avec une boucle",
      "statement": "Un lutin exécute le script suivant :\n```scratch\nquand le drapeau vert est cliqué\nrépéter 5 fois\n    avancer de 30 pas\n```\n**Combien de pas le lutin a-t-il parcourus au total ?**",
      "type": "exact",
      "answer": "150",
      "hint1": "L'instruction « avancer de $30$ pas » est exécutée $5$ fois.",
      "hint2": "Calcule $5 \\times 30$.",
      "solution": "$$5 \\times 30 = 150$$\nLe lutin a parcouru $150$ pas.",
      "skill": "Calculer"
    },
    {
      "id": "6A1-6",
      "chapterId": "6A1",
      "tier": 2,
      "title": "Entrée et sortie d'un programme de calcul",
      "statement": "Un programme de calcul s'écrit avec deux cartes, à appliquer dans l'ordre :\n\n1. carte « multiplier par $3$ »\n2. carte « ajouter $4$ »\n\nOn donne le nombre $5$ en **entrée**. **Quel nombre obtient-on en sortie ?**",
      "type": "exact",
      "answer": "19",
      "hint1": "Applique les cartes dans l'ordre : chaque carte part du nombre donné par la carte précédente.",
      "hint2": "Commence par calculer $5 \\times 3$.",
      "solution": "L'entrée est $5$.\nCarte 1 : $5 \\times 3 = 15$.\nCarte 2 : $15 + 4 = 19$.\nLa sortie est **$19$**.",
      "skill": "Calculer"
    },
    {
      "id": "6A1-4",
      "chapterId": "6A1",
      "tier": 3,
      "title": "Tracer un rectangle",
      "statement": "Un lutin (stylo en position d'écriture) exécute le script suivant :\n```scratch\nquand drapeau cliqué\nrépéter 2 fois\n    avancer de 80 pas\n    tourner de 90 degrés\n    avancer de 30 pas\n    tourner de 90 degrés\n```\n**Quelle est la longueur totale du trait tracé, en pas ?**",
      "type": "exact",
      "answer": "220",
      "hint1": "Pendant un passage dans la boucle, le lutin avance de $80 + 30$ pas.",
      "hint2": "La boucle est exécutée $2$ fois.",
      "solution": "Un passage dans la boucle : $80 + 30 = 110$ pas. Deux passages :\n$$2 \\times 110 = 220$$\nLe lutin trace un rectangle de périmètre $220$ pas.",
      "skill": "Modéliser"
    },
    {
      "id": "6A1-5",
      "chapterId": "6A1",
      "tier": 4,
      "title": "Défi : Une variable qui double",
      "statement": "**Pour aller plus loin** (au-delà du programme de 6e) : une **variable** garde un nombre en mémoire, et ce nombre peut changer pendant le programme.\nOn exécute le script suivant :\n```scratch\nquand drapeau cliqué\nmettre [N] à 2\nrépéter 4 fois\n    mettre [N] à (N × 2)\ndire (N)\n```\n**Quel nombre le lutin dit-il à la fin ?**",
      "type": "exact",
      "answer": "32",
      "hint1": "Au départ $N = 2$ ; à chaque passage dans la boucle, $N$ est multiplié par $2$.",
      "hint2": "$2 \\rightarrow 4 \\rightarrow 8 \\rightarrow \\ldots$",
      "solution": "Valeurs successives de $N$ : $2$, puis $4$, $8$, $16$, $32$ après les $4$ passages.\nLe lutin dit $32$.",
      "skill": "Raisonner"
    }
  ],
  "6M1": [
    {
      "id": "6M1-1",
      "chapterId": "6M1",
      "tier": 1,
      "title": "Conversion de longueurs",
      "statement": "Convertir en centimètres :\n$$3{,}6\\text{ m} = \\dots\\text{ cm}$$",
      "type": "exact",
      "answer": "360",
      "hint1": "$1\\text{ m} = 100\\text{ cm}$ : on multiplie par 100.",
      "hint2": "$3{,}6 \\times 100 = 360$.",
      "solution": "On passe à une unité plus petite, on multiplie par 100 :\n$$3{,}6\\text{ m} = 3{,}6 \\times 100\\text{ cm} = 360\\text{ cm}$$",
      "skill": "Calculer"
    },
    {
      "id": "6M1-2",
      "chapterId": "6M1",
      "tier": 1,
      "title": "Périmètre d’un rectangle",
      "statement": "Un rectangle mesure $8{,}5\\text{ cm}$ de longueur et $4\\text{ cm}$ de largeur.\n**Calculer son périmètre en cm.**",
      "type": "exact",
      "answer": "25",
      "hint1": "$P = 2 \\times (L + \\ell)$.",
      "hint2": "$8{,}5 + 4 = 12{,}5$, puis on double.",
      "solution": "$$P = 2 \\times (8{,}5 + 4) = 2 \\times 12{,}5 = 25\\text{ cm}$$",
      "skill": "Calculer"
    },
    {
      "id": "6M1-3",
      "chapterId": "6M1",
      "tier": 2,
      "title": "Périmètre d’un polygone en unités mélangées",
      "statement": "Un triangle a des côtés de $45\\text{ mm}$, $6{,}2\\text{ cm}$ et $0{,}5\\text{ dm}$.\n**Calculer son périmètre en cm.**",
      "type": "exact",
      "answer": "15,7",
      "hint1": "Convertis toutes les longueurs en cm avant d’additionner.",
      "hint2": "$45\\text{ mm} = 4{,}5\\text{ cm}$ et $0{,}5\\text{ dm} = 5\\text{ cm}$.",
      "solution": "$$P = 4{,}5 + 6{,}2 + 5 = 15{,}7\\text{ cm}$$",
      "skill": "Calculer"
    },
    {
      "id": "6M1-4",
      "chapterId": "6M1",
      "tier": 3,
      "title": "Périmètre d’un disque",
      "statement": "Une roue de vélo a un rayon de $35\\text{ cm}$. On prend $\\pi \\approx 3{,}14$.\n**Quelle distance (en cm) parcourt la roue en faisant un tour complet ?**",
      "type": "exact",
      "answer": "219,8",
      "hint1": "La distance parcourue en un tour est le périmètre de la roue : $P = \\pi \\times d$.",
      "hint2": "Le diamètre vaut $2 \\times 35 = 70\\text{ cm}$.",
      "solution": "$d = 70\\text{ cm}$, donc :\n$$P \\approx 3{,}14 \\times 70 = 219{,}8\\text{ cm}$$",
      "skill": "Modéliser"
    },
    {
      "id": "6M1-5",
      "chapterId": "6M1",
      "tier": 4,
      "title": "Défi : Périmètre d’un stade",
      "statement": "Une piste est formée d'un rectangle de $80\\text{ m}$ sur $60\\text{ m}$ dont les deux largeurs sont remplacées par deux demi-cercles de diamètre $60\\text{ m}$. On prend $\\pi \\approx 3{,}14$.\n**Quelle est la longueur d'un tour de piste, en m ?**",
      "type": "exact",
      "answer": "348,4",
      "hint1": "Le contour est formé des deux longueurs de $80\\text{ m}$ et de deux demi-cercles, soit un cercle complet de diamètre $60\\text{ m}$.",
      "hint2": "Cercle complet : $\\pi \\times 60 \\approx 3{,}14 \\times 60 = 188{,}4\\text{ m}$.",
      "solution": "• Deux lignes droites : $2 \\times 80 = 160\\text{ m}$.\n• Deux demi-cercles = un cercle de diamètre $60\\text{ m}$ : $\\pi \\times 60 \\approx 3{,}14 \\times 60 = 188{,}4\\text{ m}$.\n$$P \\approx 160 + 188{,}4 = 348{,}4\\text{ m}$$",
      "skill": "Chercher"
    }
  ],
  "6M2": [
    {
      "id": "6M2-1",
      "chapterId": "6M2",
      "tier": 1,
      "title": "Aire d’un rectangle",
      "statement": "Calculer l'aire, en $\\text{cm}^2$, d'un rectangle de $9\\text{ cm}$ sur $6\\text{ cm}$.",
      "type": "exact",
      "answer": "54",
      "hint1": "$\\mathcal{A} = L \\times \\ell$.",
      "hint2": "$9 \\times 6$.",
      "solution": "$$\\mathcal{A} = 9 \\times 6 = 54\\text{ cm}^2$$",
      "skill": "Calculer"
    },
    {
      "id": "6M2-2",
      "chapterId": "6M2",
      "tier": 2,
      "title": "Aire ou périmètre ?",
      "statement": "Un carré a pour côté $5\\text{ cm}$. Parmi les affirmations suivantes, laquelle est vraie ?",
      "type": "mcq",
      "options": [
        "Son aire vaut $25\\text{ cm}^2$ et son périmètre $20\\text{ cm}$.",
        "Son aire vaut $20\\text{ cm}^2$ et son périmètre $25\\text{ cm}$.",
        "Son aire et son périmètre valent tous les deux $20$.",
        "Son aire vaut $10\\text{ cm}^2$ et son périmètre $20\\text{ cm}$."
      ],
      "correctIndex": 0,
      "answer": "Son aire vaut $25\\text{ cm}^2$ et son périmètre $20\\text{ cm}$.",
      "hint1": "Aire du carré : $c \\times c$ ; périmètre : $4 \\times c$.",
      "hint2": "Calcule $5 \\times 5$ et $4 \\times 5$, puis vérifie aussi les unités ($\\text{cm}^2$ pour l'aire, $\\text{cm}$ pour le périmètre).",
      "solution": "Aire : $5 \\times 5 = 25\\text{ cm}^2$. Périmètre : $4 \\times 5 = 20\\text{ cm}$.",
      "skill": "Raisonner"
    },
    {
      "id": "6M2-3",
      "chapterId": "6M2",
      "tier": 2,
      "title": "Conversion d’aire",
      "statement": "Convertir :\n$$3{,}5\\text{ m}^2 = \\dots\\text{ dm}^2$$",
      "type": "exact",
      "answer": "350",
      "hint1": "$1\\text{ m}^2 = 100\\text{ dm}^2$.",
      "hint2": "On multiplie par 100.",
      "solution": "$$3{,}5\\text{ m}^2 = 3{,}5 \\times 100 = 350\\text{ dm}^2$$",
      "skill": "Calculer"
    },
    {
      "id": "6M2-4",
      "chapterId": "6M2",
      "tier": 3,
      "title": "Figure en L",
      "statement": "Un jardin a la forme d'un rectangle de $12\\text{ m}$ sur $8\\text{ m}$ dont on a retiré un coin carré de $3\\text{ m}$ de côté.\n**Quelle est l'aire du jardin, en $\\text{m}^2$ ?**",
      "type": "exact",
      "answer": "87",
      "hint1": "Calcule l’aire du grand rectangle puis retire celle du carré.",
      "hint2": "$12 \\times 8 = 96$ et $3 \\times 3 = 9$.",
      "solution": "$$\\mathcal{A} = 12 \\times 8 - 3 \\times 3 = 96 - 9 = 87\\text{ m}^2$$",
      "skill": "Modéliser"
    },
    {
      "id": "6M2-5",
      "chapterId": "6M2",
      "tier": 4,
      "title": "Défi : Carrelage",
      "statement": "On veut carreler le sol d'une pièce rectangulaire de $4{,}2\\text{ m}$ sur $3\\text{ m}$ avec des carreaux carrés de $30\\text{ cm}$ de côté.\n**Combien de carreaux faut-il (sans découpe) ?**",
      "type": "exact",
      "answer": "140",
      "hint1": "Combien de carreaux tiennent dans la longueur ($420\\text{ cm}$) ? dans la largeur ($300\\text{ cm}$) ?",
      "hint2": "$420 \\div 30 = 14$ et $300 \\div 30 = 10$.",
      "solution": "Dans la longueur : $420 \\div 30 = 14$ carreaux ; dans la largeur : $300 \\div 30 = 10$ carreaux.\n$$14 \\times 10 = 140 \\text{ carreaux}$$\n(Vérification : la pièce a pour aire $420 \\times 300 = 126\\,000\\text{ cm}^2$ et un carreau $30 \\times 30 = 900\\text{ cm}^2$ ; $126\\,000 \\div 900 = 140$.)",
      "skill": "Chercher"
    }
  ],
  "6M3": [
    {
      "id": "6M3-1",
      "chapterId": "6M3",
      "tier": 1,
      "title": "Compter des cubes",
      "statement": "Un pavé est construit avec des cubes de $1\\text{ cm}^3$ : 5 cubes en longueur, 3 en largeur et 2 étages.\n**Quel est son volume, en $\\text{cm}^3$ ?**",
      "type": "exact",
      "answer": "30",
      "hint1": "Compte les cubes d’un étage puis multiplie par le nombre d’étages.",
      "hint2": "$5 \\times 3 = 15$ cubes par étage.",
      "solution": "Un étage contient $5 \\times 3 = 15$ cubes. Il y a 2 étages :\n$$15 \\times 2 = 30\\text{ cubes, soit } 30\\text{ cm}^3$$",
      "skill": "Calculer"
    },
    {
      "id": "6M3-2",
      "chapterId": "6M3",
      "tier": 2,
      "title": "Volume d’un grand cube",
      "statement": "Un grand cube est formé de petits cubes de $1\\text{ cm}^3$, avec 6 petits cubes le long de chaque arête.\n**Quel est son volume, en $\\text{cm}^3$ ?**",
      "type": "exact",
      "answer": "216",
      "hint1": "Compte les cubes d’une couche, puis multiplie par le nombre de couches.",
      "hint2": "$6 \\times 6 = 36$ cubes par couche, et il y a 6 couches.",
      "solution": "Une couche contient $6 \\times 6 = 36$ cubes. Il y a 6 couches :\n$$36 \\times 6 = 216\\text{ cubes, soit } 216\\text{ cm}^3$$",
      "skill": "Calculer"
    },
    {
      "id": "6M3-3",
      "chapterId": "6M3",
      "tier": 2,
      "title": "Le piège du cube",
      "statement": "Un élève affirme : « Un grand cube formé de 3 petits cubes de $1\\text{ cm}^3$ par arête a un volume de $9\\text{ cm}^3$. » A-t-il raison ?",
      "type": "mcq",
      "options": [
        "Non, le volume est $27\\text{ cm}^3$.",
        "Oui, car $3 \\times 3 = 9$.",
        "Non, le volume est $12\\text{ cm}^3$.",
        "Non, le volume est $18\\text{ cm}^3$."
      ],
      "correctIndex": 0,
      "answer": "Non, le volume est $27\\text{ cm}^3$.",
      "hint1": "Compte les cubes d’une couche, puis le nombre de couches.",
      "hint2": "$3 \\times 3 = 9$ cubes dans une seule couche.",
      "solution": "$3 \\times 3 = 9$ est le nombre de cubes d'une seule couche. Il y a 3 couches, donc $9 \\times 3 = 27$ cubes : le volume vaut $27\\text{ cm}^3$.",
      "skill": "Raisonner"
    },
    {
      "id": "6M3-4",
      "chapterId": "6M3",
      "tier": 3,
      "title": "Pour aller plus loin : contenance d’une boîte",
      "statement": "On admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$. Une brique de jus de fruits a la forme d'un pavé droit de $10\\text{ cm}$ sur $6\\text{ cm}$ et de $25\\text{ cm}$ de haut.\n**Quelle est sa contenance en litres ?**",
      "type": "exact",
      "answer": "1,5",
      "hint1": "Calcule le volume en $\\text{cm}^3$, puis rappelle-toi que $1\\text{ L} = 1\\,000\\text{ cm}^3$.",
      "hint2": "$10 \\times 6 \\times 25 = 1\\,500\\text{ cm}^3$.",
      "solution": "$$\\mathcal{V} = 10 \\times 6 \\times 25 = 1\\,500\\text{ cm}^3 = 1{,}5\\text{ L}$$",
      "skill": "Modéliser"
    },
    {
      "id": "6M3-6",
      "chapterId": "6M3",
      "tier": 3,
      "title": "L’escalier de cubes",
      "statement": "Un escalier de 5 marches est formé de cubes de $1\\text{ cm}^3$. La marche la plus haute a une hauteur de 5 cubes, la suivante de 4 cubes, et ainsi de suite jusqu’à la dernière, haute de 1 cube. L’escalier a une largeur de 3 cubes.\n**Quel est son volume, en $\\text{cm}^3$ ?**",
      "type": "exact",
      "answer": "45",
      "hint1": "Découpe l’escalier en tranches d’un cube de large : compte les cubes d’une tranche, puis multiplie par le nombre de tranches.",
      "hint2": "Une tranche contient $5 + 4 + 3 + 2 + 1$ cubes.",
      "solution": "Une tranche contient $5 + 4 + 3 + 2 + 1 = 15$ cubes. Il y a 3 tranches :\n$$15 \\times 3 = 45\\text{ cubes, soit } 45\\text{ cm}^3$$",
      "skill": "Raisonner"
    },
    {
      "id": "6M3-5",
      "chapterId": "6M3",
      "tier": 4,
      "title": "Défi : Remplir un bac",
      "statement": "**Pour aller plus loin** : on admet que $1\\text{ L} = 1\\,000\\text{ cm}^3$.\nUn bac a la forme d'un pavé de $40\\text{ cm}$ sur $25\\text{ cm}$ et de $30\\text{ cm}$ de haut. On le remplit avec un seau de $5\\text{ L}$.\n**Combien de seaux pleins faut-il pour remplir entièrement le bac ?**",
      "type": "exact",
      "answer": "6",
      "hint1": "Volume du bac en $\\text{cm}^3$, puis conversion en litres.",
      "hint2": "$40 \\times 25 \\times 30 = 30\\,000\\text{ cm}^3 = 30\\text{ L}$.",
      "solution": "$\\mathcal{V} = 40 \\times 25 \\times 30 = 30\\,000\\text{ cm}^3 = 30\\text{ L}$.\n$$30 \\div 5 = 6 \\text{ seaux}$$",
      "skill": "Chercher"
    }
  ],
  "6M4": [
    {
      "id": "6M4-1",
      "chapterId": "6M4",
      "tier": 1,
      "title": "Convertir en minutes",
      "statement": "Convertir 2 h 15 min en minutes.",
      "type": "exact",
      "answer": "135",
      "hint1": "$1\\text{ h} = 60\\text{ min}$.",
      "hint2": "$2 \\times 60 = 120$, puis ajoute 15.",
      "solution": "$$2 \\times 60 + 15 = 120 + 15 = 135\\text{ min}$$",
      "skill": "Calculer"
    },
    {
      "id": "6M4-2",
      "chapterId": "6M4",
      "tier": 2,
      "title": "Durée d’un film",
      "statement": "Un film commence à 20 h 45 et se termine à 22 h 30.\n**Combien de minutes dure-t-il ?**",
      "type": "exact",
      "answer": "105",
      "hint1": "Compte de 20 h 45 à 21 h, puis de 21 h à 22 h 30.",
      "hint2": "15 min + 1 h 30 min.",
      "solution": "De 20 h 45 à 21 h : 15 min ; de 21 h à 22 h 30 : 1 h 30 min = 90 min.\n$$15 + 90 = 105\\text{ min}$$",
      "skill": "Calculer"
    },
    {
      "id": "6M4-3",
      "chapterId": "6M4",
      "tier": 2,
      "title": "Écriture décimale d’une durée",
      "statement": "À quelle durée correspond $1{,}75\\text{ h}$ ?",
      "type": "mcq",
      "options": [
        "1 h 45 min",
        "1 h 75 min",
        "1 h 7 min 30 s",
        "2 h 15 min"
      ],
      "correctIndex": 0,
      "answer": "1 h 45 min",
      "hint1": "$0{,}75\\text{ h}$, c'est les trois quarts d'une heure.",
      "hint2": "$0{,}75 \\times 60 = 45$.",
      "solution": "$0{,}75\\text{ h} = 0{,}75 \\times 60\\text{ min} = 45\\text{ min}$, donc $1{,}75\\text{ h}$ = 1 h 45 min.",
      "skill": "Raisonner"
    },
    {
      "id": "6M4-4",
      "chapterId": "6M4",
      "tier": 3,
      "title": "Heure d’arrivée",
      "statement": "Un car part à 13 h 50. Le trajet dure 2 h 25 min.\n**À quelle heure arrive-t-il ?**",
      "type": "mcq",
      "options": ["16 h 15", "15 h 75", "15 h 15", "16 h 25"],
      "correctIndex": 0,
      "answer": "16 h 15",
      "hint1": "Ajoute séparément les heures et les minutes.",
      "hint2": "$50 + 25 = 75\\text{ min} = 1\\text{ h } 15\\text{ min}$.",
      "solution": "$13\\text{ h} + 2\\text{ h} = 15\\text{ h}$ et $50 + 25 = 75\\text{ min} = 1\\text{ h } 15\\text{ min}$.\nArrivée : **16 h 15**.",
      "skill": "Modéliser"
    },
    {
      "id": "6M4-5",
      "chapterId": "6M4",
      "tier": 4,
      "title": "Défi : Course de relais",
      "statement": "Trois coureurs se relaient : le premier court 12 min 48 s, le deuxième 13 min 35 s et le troisième 11 min 57 s.\n**Quel est le temps total de l’équipe, en secondes ?**",
      "type": "exact",
      "answer": "2300",
      "hint1": "Additionne les minutes entre elles et les secondes entre elles, puis convertis.",
      "hint2": "$12 + 13 + 11 = 36$ min et $48 + 35 + 57 = 140$ s.",
      "solution": "Minutes : $36\\text{ min} = 2\\,160\\text{ s}$. Secondes : $140\\text{ s}$.\n$$2\\,160 + 140 = 2\\,300\\text{ s}$$\n(soit 38 min 20 s).",
      "skill": "Chercher"
    }
  ],
  "6G1": [
    {
      "id": "6G1-1",
      "chapterId": "6G1",
      "tier": 1,
      "title": "Notations",
      "statement": "Que désigne la notation $[AB]$ ?",
      "type": "mcq",
      "options": [
        "Le segment d'extrémités $A$ et $B$",
        "La droite passant par $A$ et $B$",
        "La demi-droite d'origine $A$ passant par $B$",
        "La longueur entre $A$ et $B$"
      ],
      "correctIndex": 0,
      "answer": "Le segment d'extrémités $A$ et $B$",
      "hint1": "Les crochets fermés des deux côtés indiquent que la ligne s’arrête en A et en B.",
      "hint2": "$(AB)$ est une droite, $[AB)$ une demi-droite, $AB$ une longueur.",
      "solution": "$[AB]$ est le **segment** d'extrémités $A$ et $B$.",
      "skill": "Communiquer"
    },
    {
      "id": "6G1-2",
      "chapterId": "6G1",
      "tier": 1,
      "title": "Rayon et diamètre",
      "statement": "Un cercle a pour diamètre $13\\text{ cm}$. **Quel est son rayon, en cm ?**",
      "type": "exact",
      "answer": "6,5",
      "hint1": "Le diamètre est le double du rayon.",
      "hint2": "$13 \\div 2$.",
      "solution": "$$r = 13 \\div 2 = 6{,}5\\text{ cm}$$",
      "skill": "Calculer"
    },
    {
      "id": "6G1-3",
      "chapterId": "6G1",
      "tier": 2,
      "title": "Milieu d’un segment",
      "statement": "$I$ est le milieu du segment $[RS]$ et $RI = 4{,}8\\text{ cm}$. **Calculer $RS$ en cm.**",
      "type": "exact",
      "answer": "9,6",
      "hint1": "Le milieu partage le segment en deux longueurs égales.",
      "hint2": "$RS = 2 \\times RI$.",
      "solution": "$IS = RI = 4{,}8\\text{ cm}$, donc $RS = 2 \\times 4{,}8 = 9{,}6\\text{ cm}$.",
      "skill": "Raisonner"
    },
    {
      "id": "6G1-4",
      "chapterId": "6G1",
      "tier": 3,
      "title": "Point sur un cercle ?",
      "statement": "Le cercle $\\mathcal{C}$ a pour centre $O$ et pour diamètre $10\\text{ cm}$. On donne $OR = 5\\text{ cm}$, $OS = 10\\text{ cm}$ et $OT = 4\\text{ cm}$.\n**Parmi les points $R$, $S$ et $T$, lesquels appartiennent au cercle ?**",
      "type": "mcq",
      "options": [
        "Seulement $R$",
        "Seulement $S$",
        "$R$ et $S$",
        "$R$ et $T$"
      ],
      "correctIndex": 0,
      "answer": "Seulement $R$",
      "hint1": "Un point est sur le cercle si sa distance au centre est égale au rayon.",
      "hint2": "Le rayon vaut $10 \\div 2 = 5\\text{ cm}$.",
      "solution": "Le rayon est $5\\text{ cm}$. Seul $R$ vérifie $OR = 5\\text{ cm}$. $S$ est à l'extérieur, $T$ à l'intérieur.",
      "skill": "Raisonner"
    },
    {
      "id": "6G1-5",
      "chapterId": "6G1",
      "tier": 4,
      "title": "Défi : Deux cercles",
      "statement": "Deux cercles de centres $A$ et $B$ ont pour rayons respectifs $3{,}5\\text{ cm}$ et $2{,}5\\text{ cm}$. Ils se touchent en un seul point $M$ situé sur le segment $[AB]$.\n**Calculer $AB$ en cm.**",
      "type": "exact",
      "answer": "6",
      "hint1": "$M$ est sur les deux cercles : $AM$ est un rayon du premier, $BM$ un rayon du second.",
      "hint2": "$AB = AM + MB$.",
      "solution": "$AM = 3{,}5\\text{ cm}$ et $MB = 2{,}5\\text{ cm}$, et $M \\in [AB]$ :\n$$AB = 3{,}5 + 2{,}5 = 6\\text{ cm}$$",
      "skill": "Chercher"
    }
  ],
  "6G2": [
    {
      "id": "6G2-1",
      "chapterId": "6G2",
      "tier": 1,
      "title": "Définition de la médiatrice",
      "statement": "Quelle est la définition de la médiatrice d'un segment $[AB]$ ?",
      "type": "mcq",
      "options": [
        "La droite perpendiculaire à $[AB]$ passant par son milieu",
        "Toute droite passant par le milieu de $[AB]$",
        "Toute droite perpendiculaire à $[AB]$",
        "La droite $(AB)$"
      ],
      "correctIndex": 0,
      "answer": "La droite perpendiculaire à $[AB]$ passant par son milieu",
      "hint1": "Deux conditions sont nécessaires.",
      "hint2": "Une condition porte sur l'angle formé avec $[AB]$, l'autre sur un point particulier de $[AB]$.",
      "solution": "La médiatrice de $[AB]$ est la droite **perpendiculaire** à $[AB]$ qui passe par son **milieu**.",
      "skill": "Communiquer"
    },
    {
      "id": "6G2-2",
      "chapterId": "6G2",
      "tier": 2,
      "title": "Propriété caractéristique",
      "statement": "Le point $M$ appartient à la médiatrice de $[AB]$ et $MA = 7{,}2\\text{ cm}$. **Que vaut $MB$, en cm ?**",
      "type": "exact",
      "answer": "7,2",
      "hint1": "Tout point de la médiatrice est à égale distance des extrémités.",
      "hint2": "$MB = MA$.",
      "solution": "$M$ est sur la médiatrice de $[AB]$, donc $MA = MB$ : $MB = 7{,}2\\text{ cm}$.",
      "skill": "Raisonner"
    },
    {
      "id": "6G2-3",
      "chapterId": "6G2",
      "tier": 2,
      "title": "Axes de symétrie",
      "statement": "Combien d’axes de symétrie possède un rectangle qui n’est pas un carré ?",
      "type": "exact",
      "answer": "2",
      "hint1": "Pense au pliage du rectangle.",
      "hint2": "Les diagonales ne sont pas des axes de symétrie du rectangle.",
      "solution": "Un rectangle non carré possède **2** axes de symétrie : les médiatrices de ses côtés.",
      "skill": "Raisonner"
    },
    {
      "id": "6G2-4",
      "chapterId": "6G2",
      "tier": 3,
      "title": "Conservation par symétrie",
      "statement": "La figure $\\mathcal{F}'$ est le symétrique d'un triangle $\\mathcal{F}$ de périmètre $17{,}4\\text{ cm}$ et d'aire $12\\text{ cm}^2$ par rapport à une droite $(d)$.\n**Quel est le périmètre de $\\mathcal{F}'$, en cm ?**",
      "type": "exact",
      "answer": "17,4",
      "hint1": "La symétrie axiale conserve les longueurs.",
      "hint2": "Donc elle conserve aussi les périmètres.",
      "solution": "La symétrie axiale conserve les longueurs, donc le périmètre : $17{,}4\\text{ cm}$.",
      "skill": "Raisonner"
    },
    {
      "id": "6G2-5",
      "chapterId": "6G2",
      "tier": 4,
      "title": "Défi : Point équidistant",
      "statement": "Les points $A$ et $B$ sont tels que $AB = 8\\text{ cm}$. Le point $P$ vérifie $PA = PB = 5\\text{ cm}$. On note $I$ le milieu de $[AB]$.\n**Quelle est la mesure, en degrés, de l'angle $\\widehat{PIA}$ ?**",
      "type": "exact",
      "answer": "90",
      "hint1": "$PA = PB$ : que peut-on dire de $P$ par rapport au segment $[AB]$ ?",
      "hint2": "P est sur la médiatrice de [AB], qui passe par I et est perpendiculaire à [AB].",
      "solution": "Comme $PA = PB$, $P$ appartient à la médiatrice de $[AB]$. Cette médiatrice passe par le milieu $I$ et est perpendiculaire à $(AB)$. Donc $(PI) \\perp (AB)$ et $\\widehat{PIA} = 90^\\circ$.",
      "skill": "Raisonner"
    }
  ],
  "6G3": [
    {
      "id": "6G3-1",
      "chapterId": "6G3",
      "tier": 1,
      "title": "Nature d’un angle",
      "statement": "Un angle mesure $127^\\circ$. Comment le qualifie-t-on ?",
      "type": "mcq",
      "options": [
        "Obtus",
        "Aigu",
        "Droit",
        "Plat"
      ],
      "correctIndex": 0,
      "answer": "Obtus",
      "hint1": "Compare $127^\\circ$ à $90^\\circ$ et à $180^\\circ$.",
      "hint2": "$90 < 127 < 180$.",
      "solution": "$90^\\circ < 127^\\circ < 180^\\circ$ : l'angle est **obtus**.",
      "skill": "Communiquer"
    },
    {
      "id": "6G3-2",
      "chapterId": "6G3",
      "tier": 2,
      "title": "Angles supplémentaires",
      "statement": "Les points $A$, $O$, $C$ sont alignés et $\\widehat{AOB} = 53^\\circ$, les angles $\\widehat{AOB}$ et $\\widehat{BOC}$ étant adjacents.\n**Calculer $\\widehat{BOC}$ en degrés.**",
      "type": "exact",
      "answer": "127",
      "hint1": "$\\widehat{AOC}$ est un angle plat.",
      "hint2": "$180 - 53$.",
      "solution": "$$\\widehat{BOC} = 180^\\circ - 53^\\circ = 127^\\circ$$",
      "skill": "Calculer"
    },
    {
      "id": "6G3-3",
      "chapterId": "6G3",
      "tier": 2,
      "title": "Bissectrice",
      "statement": "La demi-droite $[Oz)$ est la bissectrice de l'angle $\\widehat{xOy}$ qui mesure $76^\\circ$.\n**Quelle est la mesure de $\\widehat{xOz}$, en degrés ?**",
      "type": "exact",
      "answer": "38",
      "hint1": "La bissectrice partage l’angle en deux angles de même mesure.",
      "hint2": "$76 \\div 2$.",
      "solution": "$$\\widehat{xOz} = 76^\\circ \\div 2 = 38^\\circ$$",
      "skill": "Calculer"
    },
    {
      "id": "6G3-4",
      "chapterId": "6G3",
      "tier": 3,
      "title": "Droites sécantes",
      "statement": "Deux droites sécantes en $O$ forment quatre angles. L'un d'eux mesure $41^\\circ$.\n**Quelles sont les mesures des trois autres angles ?**",
      "type": "mcq",
      "options": [
        "$41^\\circ$, $139^\\circ$ et $139^\\circ$",
        "$41^\\circ$, $49^\\circ$ et $49^\\circ$",
        "$139^\\circ$, $139^\\circ$ et $139^\\circ$",
        "$41^\\circ$, $41^\\circ$ et $41^\\circ$"
      ],
      "correctIndex": 0,
      "answer": "$41^\\circ$, $139^\\circ$ et $139^\\circ$",
      "hint1": "L’angle opposé par le sommet a la même mesure.",
      "hint2": "Les angles adjacents sont supplémentaires : $180 - 41$.",
      "solution": "L'angle opposé par le sommet mesure $41^\\circ$. Les deux angles adjacents mesurent $180^\\circ - 41^\\circ = 139^\\circ$.",
      "skill": "Raisonner"
    },
    {
      "id": "6G3-5",
      "chapterId": "6G3",
      "tier": 4,
      "title": "Défi : Bissectrices d’angles supplémentaires",
      "statement": "Les points $A$, $O$, $C$ sont alignés et $B$ est un point hors de la droite $(AC)$. On trace la bissectrice $[Ox)$ de $\\widehat{AOB}$ et la bissectrice $[Oy)$ de $\\widehat{BOC}$. On sait que $\\widehat{AOB} = 64^\\circ$.\n**Quelle est la mesure de $\\widehat{xOy}$, en degrés ?**",
      "type": "exact",
      "answer": "90",
      "hint1": "Calcule d'abord $\\widehat{BOC}$, puis les moitiés de chaque angle.",
      "hint2": "$\\widehat{BOC} = 116^\\circ$ ; $\\widehat{xOB} = 32^\\circ$ et $\\widehat{BOy} = 58^\\circ$.",
      "solution": "$\\widehat{BOC} = 180^\\circ - 64^\\circ = 116^\\circ$.\n$\\widehat{xOB} = 64^\\circ \\div 2 = 32^\\circ$ et $\\widehat{BOy} = 116^\\circ \\div 2 = 58^\\circ$.\n$$\\widehat{xOy} = 32^\\circ + 58^\\circ = 90^\\circ$$\nRemarque : on trouve toujours $90^\\circ$, car c'est la moitié de $180^\\circ$.",
      "skill": "Chercher"
    }
  ],
  "6G4": [
    {
      "id": "6G4-1",
      "chapterId": "6G4",
      "tier": 1,
      "title": "Troisième angle",
      "statement": "Dans un triangle $ABC$, $\\widehat{A} = 65^\\circ$ et $\\widehat{B} = 45^\\circ$.\n**Calculer $\\widehat{C}$ en degrés.**",
      "type": "exact",
      "answer": "70",
      "hint1": "La somme des angles d'un triangle vaut $180^\\circ$.",
      "hint2": "$180 - (65 + 45)$.",
      "solution": "$$\\widehat{C} = 180^\\circ - (65^\\circ + 45^\\circ) = 180^\\circ - 110^\\circ = 70^\\circ$$",
      "skill": "Calculer"
    },
    {
      "id": "6G4-2",
      "chapterId": "6G4",
      "tier": 2,
      "title": "Triangle rectangle",
      "statement": "$EFG$ est un triangle rectangle en $E$ et $\\widehat{F} = 37^\\circ$.\n**Calculer $\\widehat{G}$ en degrés.**",
      "type": "exact",
      "answer": "53",
      "hint1": "$\\widehat{E} = 90^\\circ$.",
      "hint2": "$180 - 90 - 37$.",
      "solution": "$$\\widehat{G} = 180^\\circ - 90^\\circ - 37^\\circ = 53^\\circ$$",
      "skill": "Calculer"
    },
    {
      "id": "6G4-3",
      "chapterId": "6G4",
      "tier": 2,
      "title": "Triangle constructible ?",
      "statement": "Avec quelles longueurs peut-on construire un triangle ?",
      "type": "mcq",
      "options": [
        "$4\\text{ cm}$, $5\\text{ cm}$ et $7\\text{ cm}$",
        "$2\\text{ cm}$, $3\\text{ cm}$ et $6\\text{ cm}$",
        "$3\\text{ cm}$, $4\\text{ cm}$ et $7\\text{ cm}$",
        "$1\\text{ cm}$, $5\\text{ cm}$ et $8\\text{ cm}$"
      ],
      "correctIndex": 0,
      "answer": "$4\\text{ cm}$, $5\\text{ cm}$ et $7\\text{ cm}$",
      "hint1": "La plus grande longueur doit être strictement inférieure à la somme des deux autres.",
      "hint2": "Pour chaque proposition, compare la somme des deux plus petites longueurs à la plus grande ; attention au cas d'égalité.",
      "solution": "$4 + 5 = 9 > 7$ : constructible. Pour les autres : $2 + 3 = 5 < 6$, $3 + 4 = 7$ (points alignés), $1 + 5 = 6 < 8$.",
      "skill": "Raisonner"
    },
    {
      "id": "6G4-4",
      "chapterId": "6G4",
      "tier": 3,
      "title": "Triangle isocèle",
      "statement": "$RST$ est isocèle en $R$ et $\\widehat{RST} = 72^\\circ$.\n**Calculer l'angle au sommet principal $\\widehat{SRT}$ en degrés.**",
      "type": "exact",
      "answer": "36",
      "hint1": "Les angles à la base $\\widehat{RST}$ et $\\widehat{RTS}$ sont égaux.",
      "hint2": "$180 - 2 \\times 72$.",
      "solution": "$\\widehat{RTS} = \\widehat{RST} = 72^\\circ$, donc :\n$$\\widehat{SRT} = 180^\\circ - 2 \\times 72^\\circ = 180^\\circ - 144^\\circ = 36^\\circ$$",
      "skill": "Raisonner"
    },
    {
      "id": "6G4-5",
      "chapterId": "6G4",
      "tier": 4,
      "title": "Défi : Triangle isocèle et équilatéral accolés",
      "statement": "$ABC$ est un triangle équilatéral. À l'extérieur, on construit le triangle $BCD$ isocèle en $C$ avec $\\widehat{BCD} = 100^\\circ$.\n**Calculer $\\widehat{ABD}$ en degrés.**",
      "type": "exact",
      "answer": "100",
      "hint1": "Dans $BCD$ isocèle en $C$, calcule les angles à la base $\\widehat{CBD}$ et $\\widehat{CDB}$.",
      "hint2": "$\\widehat{CBD} = (180 - 100) \\div 2 = 40^\\circ$ et $\\widehat{ABC} = 60^\\circ$.",
      "solution": "Dans $BCD$ isocèle en $C$ : $\\widehat{CBD} = (180^\\circ - 100^\\circ) \\div 2 = 40^\\circ$.\n$ABC$ équilatéral : $\\widehat{ABC} = 60^\\circ$. Les angles sont adjacents :\n$$\\widehat{ABD} = 60^\\circ + 40^\\circ = 100^\\circ$$",
      "skill": "Chercher"
    }
  ],
  "6G5": [
    {
      "id": "6G5-1",
      "chapterId": "6G5",
      "tier": 1,
      "title": "Éléments du cube",
      "statement": "Combien d’arêtes possède un cube ?",
      "type": "exact",
      "answer": "12",
      "hint1": "Compte les arêtes de la face du dessus, du dessous, puis les arêtes verticales.",
      "hint2": "$4 + 4 + 4$.",
      "solution": "4 arêtes en haut, 4 en bas et 4 verticales : $4 + 4 + 4 = 12$ arêtes.",
      "skill": "Représenter"
    },
    {
      "id": "6G5-2",
      "chapterId": "6G5",
      "tier": 2,
      "title": "Compter par colonnes",
      "statement": "La vue de dessus d’un assemblage indique le nombre de cubes empilés dans chaque colonne : 3, 1, 2, 2, 4 et 1.\n**Combien de cubes compte l’assemblage ?**",
      "type": "exact",
      "answer": "13",
      "hint1": "Additionne les hauteurs de toutes les colonnes.",
      "hint2": "$3 + 1 + 2 + 2 + 4 + 1$.",
      "solution": "$$3 + 1 + 2 + 2 + 4 + 1 = 13 \\text{ cubes}$$",
      "skill": "Représenter"
    },
    {
      "id": "6G5-3",
      "chapterId": "6G5",
      "tier": 2,
      "title": "Patron de cube",
      "statement": "Parmi ces assemblages de 6 carrés, lequel est un patron de cube ?",
      "type": "mcq",
      "options": [
        "Une croix : une rangée de 4 carrés avec un carré au-dessus et un carré au-dessous du deuxième",
        "Une rangée de 6 carrés alignés",
        "Un rectangle de 2 rangées de 3 carrés",
        "Une rangée de 5 carrés avec un carré au-dessus du premier"
      ],
      "correctIndex": 0,
      "answer": "Une croix : une rangée de 4 carrés avec un carré au-dessus et un carré au-dessous du deuxième",
      "hint1": "Imagine le pliage : la rangée de 4 forme le tour du cube.",
      "hint2": "Les deux carrés restants doivent fermer le dessus et le dessous.",
      "solution": "La croix convient : la rangée de 4 carrés fait le tour du cube, les deux autres ferment le dessus et le dessous. Une rangée de 6 ou de 5 carrés se superposerait, et le rectangle 2 × 3 ne se ferme pas.",
      "skill": "Représenter"
    },
    {
      "id": "6G5-4",
      "chapterId": "6G5",
      "tier": 3,
      "title": "Pavé de cubes",
      "statement": "Un pavé est formé de petits cubes identiques : 4 en longueur, 3 en largeur et 5 étages.\n**Combien de petits cubes ne sont pas visibles de l’extérieur (ni sur les côtés, ni dessus, ni dessous) ?**",
      "type": "exact",
      "answer": "6",
      "hint1": "Les cubes cachés forment un pavé intérieur : on retire une couche de chaque côté.",
      "hint2": "Pavé intérieur : $(4 - 2) \\times (3 - 2) \\times (5 - 2)$.",
      "solution": "Les cubes invisibles forment un pavé de $2 \\times 1 \\times 3$ cubes :\n$$2 \\times 1 \\times 3 = 6 \\text{ cubes}$$",
      "skill": "Chercher"
    },
    {
      "id": "6G5-5",
      "chapterId": "6G5",
      "tier": 4,
      "title": "Défi : Compléter en grand cube",
      "statement": "Un assemblage est un pavé de 3 cubes en longueur, 2 en largeur et 2 étages.\n**Combien de petits cubes faut-il ajouter, au minimum, pour obtenir un grand cube plein ?**",
      "type": "exact",
      "answer": "15",
      "hint1": "Le plus petit grand cube contenant ce pavé a une arête de 3 cubes.",
      "hint2": "$3 \\times 3 \\times 3 = 27$ et le pavé contient $3 \\times 2 \\times 2 = 12$ cubes.",
      "solution": "Le plus petit cube plein qui contient le pavé a 3 cubes d'arête : $27$ cubes. Le pavé en contient $3 \\times 2 \\times 2 = 12$.\n$$27 - 12 = 15 \\text{ cubes à ajouter}$$",
      "skill": "Chercher"
    }
  ]
};

window.MATHS_WORKSHEETS_6E = {
  "6N4": [
    {
        "id": "6N4-devoir_decimaux",
        "filename": "Fiche_6e_Calculs_Decimaux.md",
        "type": "devoir_entrainement",
        "title": "Fiche 6ème : Calculer avec les nombres décimaux",
        "statement": `# Classe de 6ème — Mathématiques
## Fiche d'entraînement : Additions, soustractions et multiplications de décimaux

### Exercice 1 : Calcul mental (4 points)
Calculer sans poser l'opération :
1. $A = 3{,}6 + 0{,}4$
2. $B = 10 - 2{,}3$
3. $C = 7{,}25 \\times 100$
4. $D = 48 \\times 0{,}1$

### Exercice 2 : Calculs posés (4 points)
1. $E = 27{,}5 + 8{,}76$
2. $F = 45 - 17{,}38$
3. $G = 3{,}4 \\times 2{,}5$

### Exercice 3 : Problème (2 points)
Un rouleau de ruban mesure $5$ m. Inès en coupe $3$ morceaux de $1{,}35$ m chacun.
1. Quelle longueur de ruban a-t-elle utilisée ?
2. Quelle longueur reste-t-il sur le rouleau ?
`,
        "solution": `## Corrigé détaillé

### Exercice 1
1. $A = 4$.
2. $B = 7{,}7$.
3. $C = 725$ (chaque chiffre avance de deux rangs).
4. $D = 4{,}8$ (multiplier par $0{,}1$ revient à diviser par $10$).

### Exercice 2
1. $E = 27{,}50 + 8{,}76 = 36{,}26$.
2. $F = 45{,}00 - 17{,}38 = 27{,}62$.
3. $34 \\times 25 = 850$ et il faut $2$ décimales : $G = 8{,}50 = 8{,}5$.

### Exercice 3
1. $3 \\times 1{,}35 = 4{,}05$ m.
2. $5 - 4{,}05 = 0{,}95$ m.`
    }
  ],
  "6N7": [
    {
        "id": "6N7-devoir_fractions",
        "filename": "Fiche_6e_Fractions.md",
        "type": "devoir_entrainement",
        "title": "Fiche 6ème : Fractions, quotients et calculs",
        "statement": `# Classe de 6ème — Mathématiques
## Fiche d'entraînement : Fractions

### Exercice 1 : Fractions égales et comparaison (4 points)
1. Compléter : $\\frac{3}{4} = \\frac{\\dots}{12}$ et $\\frac{18}{24} = \\frac{3}{\\dots}$.
2. Comparer $\\frac{5}{6}$ et $\\frac{7}{12}$.
3. Écrire $\\frac{17}{5}$ sous la forme d'un nombre mixte, puis sous forme décimale.

### Exercice 2 : Calculs (4 points)
Calculer et donner le résultat sous forme d'une fraction simplifiée :
1. $A = \\frac{2}{9} + \\frac{5}{9}$
2. $B = \\frac{3}{4} - \\frac{1}{8}$
3. $C = 5 \\times \\frac{2}{15}$

### Exercice 3 : Problème (2 points)
Une classe compte $28$ élèves. Les $\\frac{3}{7}$ des élèves pratiquent un sport dans un club.
Combien d'élèves pratiquent un sport en club ?
`,
        "solution": `## Corrigé détaillé

### Exercice 1
1. $\\frac{3}{4} = \\frac{3 \\times 3}{4 \\times 3} = \\frac{9}{12}$ et $\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$.
2. $\\frac{5}{6} = \\frac{10}{12}$ et $\\frac{10}{12} > \\frac{7}{12}$, donc $\\frac{5}{6} > \\frac{7}{12}$.
3. $17 = 5 \\times 3 + 2$, donc $\\frac{17}{5} = 3 + \\frac{2}{5} = 3{,}4$.

### Exercice 2
1. $A = \\frac{7}{9}$.
2. $B = \\frac{6}{8} - \\frac{1}{8} = \\frac{5}{8}$.
3. $C = \\frac{10}{15} = \\frac{2}{3}$.

### Exercice 3
$\\frac{3}{7} \\times 28 = (28 \\div 7) \\times 3 = 4 \\times 3 = 12$ élèves.`
    }
  ],
  "6M2": [
    {
        "id": "6M2-devoir_perimetres_aires",
        "filename": "Fiche_6e_Perimetres_Aires.md",
        "type": "devoir_entrainement",
        "title": "Fiche 6ème : Périmètres et aires",
        "statement": `# Classe de 6ème — Mathématiques
## Fiche d'entraînement : Périmètres, aires et conversions

### Exercice 1 : Conversions (3 points)
1. $4{,}5 \\text{ m} = \\dots \\text{ cm}$
2. $320 \\text{ mm} = \\dots \\text{ dm}$
3. $3 \\text{ m}^2 = \\dots \\text{ dm}^2$

### Exercice 2 : Rectangle et carré (4 points)
1. Calculer le périmètre et l'aire d'un rectangle de longueur $9$ cm et de largeur $4$ cm.
2. Un carré a le même périmètre que ce rectangle. Quelle est la longueur de son côté ? Quelle est son aire ?

### Exercice 3 : Périmètre d'un disque (3 points)
Une roue de vélo a un diamètre de $70$ cm.
1. Donner la valeur exacte de son périmètre.
2. En prenant $\\pi \\approx 3{,}14$, donner une valeur approchée de ce périmètre en cm.
`,
        "solution": `## Corrigé détaillé

### Exercice 1
1. $4{,}5 \\text{ m} = 450 \\text{ cm}$.
2. $320 \\text{ mm} = 3{,}2 \\text{ dm}$.
3. $3 \\text{ m}^2 = 300 \\text{ dm}^2$ (on multiplie par $100$ pour les aires).

### Exercice 2
1. Périmètre : $2 \\times (9 + 4) = 26$ cm. Aire : $9 \\times 4 = 36 \\text{ cm}^2$.
2. Côté du carré : $26 \\div 4 = 6{,}5$ cm. Aire : $6{,}5 \\times 6{,}5 = 42{,}25 \\text{ cm}^2$. Deux figures de même périmètre n'ont pas forcément la même aire !

### Exercice 3
1. Périmètre de la roue : $P = \\pi \\times d = 70\\pi$ cm.
2. $P \\approx 70 \\times 3{,}14 = 219{,}8$ cm.`
    }
  ],
  "6G4": [
    {
        "id": "6G4-devoir_angles_triangles",
        "filename": "Fiche_6e_Angles_Triangles.md",
        "type": "devoir_entrainement",
        "title": "Fiche 6ème : Angles et triangles",
        "statement": `# Classe de 6ème — Mathématiques
## Fiche d'entraînement : Angles, triangles particuliers et somme des angles

### Exercice 1 : Vocabulaire des angles (3 points)
Donner la nature (aigu, droit, obtus, plat) des angles mesurant : $35^\\circ$ ; $90^\\circ$ ; $128^\\circ$ ; $180^\\circ$.

### Exercice 2 : Somme des angles d'un triangle (4 points)
1. Dans un triangle $RST$, $\\widehat{R} = 52^\\circ$ et $\\widehat{S} = 71^\\circ$. Calculer $\\widehat{T}$.
2. Le triangle $ABC$ est isocèle en $A$ et $\\widehat{BAC} = 40^\\circ$. Calculer $\\widehat{ABC}$.

### Exercice 3 : Construction (3 points)
1. Peut-on construire un triangle dont les côtés mesurent $3$ cm, $4$ cm et $8$ cm ? Justifier.
2. Que peut-on dire des trois médiatrices d'un triangle ?
`,
        "solution": `## Corrigé détaillé

### Exercice 1
$35^\\circ$ : aigu ; $90^\\circ$ : droit ; $128^\\circ$ : obtus ; $180^\\circ$ : plat.

### Exercice 2
1. $\\widehat{T} = 180^\\circ - (52^\\circ + 71^\\circ) = 180^\\circ - 123^\\circ = 57^\\circ$.
2. Les angles à la base d'un triangle isocèle sont égaux : $\\widehat{ABC} = (180^\\circ - 40^\\circ) \\div 2 = 70^\\circ$.

### Exercice 3
1. Non : $3 + 4 = 7$ est inférieur à $8$, les deux petits côtés ne peuvent pas se rejoindre.
2. Elles sont concourantes : elles se coupent en un même point, centre du cercle circonscrit au triangle.`
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_COURSES, window.MATHS_COURSES_6E);
Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_6E);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_6E);
