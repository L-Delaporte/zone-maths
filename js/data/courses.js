// Fiches de cours de référence, définitions, formules, méthodes et flashcards pour les 20 chapitres de 3ème
// Conforme aux programmes officiels de l'Éducation nationale
window.MATHS_COURSES = Object.assign(window.MATHS_COURSES || {}, {
  "N1": {
    "title": "N1 : Ensemble de nombres et fractions",
    "domain": "Nombres et Calculs",
    "objectives": [
      "Distinguer les entiers, les décimaux, les rationnels et les irrationnels. Complément (utile en seconde) : notations $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$.",
      "Définir un nombre irrationnel comme un nombre ne pouvant s'écrire sous forme de quotient $\\frac{a}{b}$.",
      "Maîtriser les 4 opérations sur les fractions avec des nombres relatifs.",
      "Respecter scrupuleusement les priorités opératoires et rendre les fractions irréductibles.",
      "Démontrer une propriété des fractions à partir de la définition du quotient et du calcul littéral."
    ],
    "keyPoints": [
      {
        "title": "1. Complément (utile en seconde) : les ensembles de nombres emboîtés",
        "content": "• **Entiers naturels $\\mathbb{N}$** : entiers positifs ($0, 1, 2, 42...$).\n• **Entiers relatifs $\\mathbb{Z}$** : entiers positifs et négatifs ($-7, -1, 0, 3...$).\n• **Nombres décimaux $\\mathbb{D}$** : nombres ayant un nombre fini de chiffres après la virgule, pouvant s'écrire sous la forme $\\frac{a}{10^n}$ (ex: $0{,}25 = \\frac{1}{4}$, mais $\\frac{1}{3} \\approx 0{,}333... \\notin \\mathbb{D}$).\n• **Nombres rationnels $\\mathbb{Q}$** : nombres pouvant s'écrire sous la forme d'un quotient $\\frac{a}{b}$ où $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$ (ex: $\\frac{1}{3}, -\\frac{7}{11}$).\n• **Nombres réels $\\mathbb{R}$** : ensemble de tous les nombres (rationnels et irrationnels).\n$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$"
      },
      {
        "title": "2. Les nombres irrationnels",
        "content": "Définition du cours : Un **nombre irrationnel** est un nombre qui **ne peut pas** s'écrire sous la forme d'un quotient $\\frac{a}{b}$ avec $a$ et $b$ entiers ($b \\neq 0$).\n*Exemples majeurs* :\n• $\\pi \\approx 3{,}14159...$\n• $\\sqrt{2} \\approx 1{,}4142...$ (la diagonale d'un carré de côté 1)\n• $\\sqrt{3}, \\sqrt{5}, \\sqrt{7}$... (racines carrées d'entiers qui ne sont pas des carrés parfaits)."
      },
      {
        "title": "3. Les 4 opérations sur les fractions de relatifs",
        "content": "• **Addition / Soustraction** : on réduit d'abord les fractions au **même dénominateur** (de préférence le plus petit multiple commun des dénominateurs), puis on additionne ou on soustrait les numérateurs ; le dénominateur commun ne change pas :\n$$\\frac{a}{d} + \\frac{b}{d} = \\frac{a+b}{d} \\qquad \\text{exemple : } \\frac{5}{6} - \\frac{3}{4} = \\frac{10}{12} - \\frac{9}{12} = \\frac{1}{12}$$\n• **Multiplication** : on multiplie les numérateurs entre eux et les dénominateurs entre eux, en décomposant pour simplifier **avant** de calculer :\n$$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$$\n• **Division** : diviser par une fraction non nulle revient à **multiplier par son inverse** :\n$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} = \\frac{ad}{bc}$$\n• **Signe d'une fraction** : $\\frac{-a}{b} = \\frac{a}{-b} = -\\frac{a}{b}$ et $\\frac{-a}{-b} = \\frac{a}{b}$."
      },
      {
        "title": "4. Fractions irréductibles et division par zéro",
        "content": "• Une fraction est **irréductible** lorsque son numérateur et son dénominateur n'ont aucun diviseur commun autre que 1 (on dit qu'ils sont **premiers entre eux**).\n• La division par 0 est strictement **impossible** : une fraction dont le dénominateur est nul n'a aucun sens mathématique."
      },
      {
        "title": "À retenir pour le brevet",
        "content": "• $\\pi$ et $\\sqrt{2}$ sont des nombres irrationnels : ils ne s'écrivent pas sous la forme d'un quotient d'entiers.\n• Addition et soustraction : même dénominateur d'abord. Multiplication : numérateurs entre eux, dénominateurs entre eux. Division : on multiplie par l'inverse.\n• On simplifie avant de multiplier et on donne le résultat sous forme irréductible.\n• Priorités : parenthèses, puissances, multiplications et divisions, puis additions et soustractions.\n\n**Automatismes (questions flash)** :\n• $\\frac{2}{3} + \\frac{1}{6} = \\;?$ → $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$.\n• Inverse de $0{,}25$ ? → $4$, car $0{,}25 \\times 4 = 1$.\n• $\\frac{3}{4} \\div \\frac{1}{2} = \\;?$ → $\\frac{3}{4} \\times 2 = \\frac{3}{2}$."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Enchaînement d'opérations fractionnaires complexes",
        "example": "Calculer $A = \\frac{7}{5} - \\frac{3}{5} \\div \\frac{9}{10}$ sous forme irréductible.",
        "steps": [
          "**Étape 1 (Priorités)** : La division est prioritaire sur la soustraction.",
          "**Étape 2 (Multiplier par l'inverse)** : $\\frac{3}{5} \\div \\frac{9}{10} = \\frac{3}{5} \\times \\frac{10}{9}$.",
          "**Étape 3 (Simplification préalable)** : $\\frac{3 \\times (5 \\times 2)}{5 \\times (3 \\times 3)} = \\frac{2}{3}$.",
          "**Étape 4 (Mise au même dénominateur)** : $A = \\frac{7}{5} - \\frac{2}{3} = \\frac{21}{15} - \\frac{10}{15} = \\frac{11}{15}$ (fraction irréductible)."
        ]
      },
      {
        "title": "Méthode : Calculer avec des fractions de signes différents",
        "example": "Calculer $B = -\\frac{3}{4} + \\frac{5}{6} \\times \\frac{-9}{10}$ et donner le résultat sous forme irréductible.",
        "steps": [
          "**Étape 1 (Priorités)** : la multiplication est prioritaire sur l'addition.",
          "**Étape 2 (Signe puis simplification du produit)** : un seul facteur négatif, donc le produit est négatif :\n$\\frac{5}{6} \\times \\frac{-9}{10} = -\\frac{5 \\times 9}{6 \\times 10} = -\\frac{5 \\times 3 \\times 3}{2 \\times 3 \\times 2 \\times 5} = -\\frac{3}{4}$.",
          "**Étape 3 (Addition, même dénominateur)** : $B = -\\frac{3}{4} + \\left(-\\frac{3}{4}\\right) = -\\frac{6}{4}$.",
          "**Étape 4 (Forme irréductible)** : $B = -\\frac{6}{4} = -\\frac{3}{2}$ (soit $-1{,}5$)."
        ]
      },
      {
        "title": "Méthode : Savoir si une fraction est un nombre décimal",
        "example": "Les nombres $\\frac{7}{40}$ et $\\frac{5}{12}$ sont-ils des nombres décimaux ?",
        "steps": [
          "**Étape 1 (Fraction irréductible)** : $7$ et $40$ n'ont pas de diviseur commun autre que 1 ; $5$ et $12$ non plus.",
          "**Étape 2 (Cas de $\\frac{7}{40}$)** : $40 = 2^3 \\times 5$. En multipliant par $5^2 = 25$, on obtient une puissance de 10 au dénominateur :\n$\\frac{7}{40} = \\frac{7 \\times 25}{40 \\times 25} = \\frac{175}{1\\,000} = 0{,}175$. C'est un **nombre décimal**.",
          "**Étape 3 (Cas de $\\frac{5}{12}$)** : $12 = 2^2 \\times 3$ contient le facteur premier 3 : aucune multiplication ne donnera $10$, $100$, $1\\,000$… au dénominateur. La division ne s'arrête pas : $\\frac{5}{12} = 0{,}41666\\dots$",
          "**Conclusion** : $\\frac{7}{40}$ est un nombre décimal, alors que $\\frac{5}{12}$ est un nombre rationnel non décimal.\n*Règle utile* : une fraction irréductible est décimale si et seulement si son dénominateur n'a pas d'autres facteurs premiers que 2 et 5."
        ]
      },
      {
        "title": "Méthode : Démontrer une propriété des fractions par le calcul littéral",
        "example": "Soit $a$, $b$ et $c$ trois nombres, avec $c \\neq 0$. Démontrer que $\\frac{a}{c} + \\frac{b}{c} = \\frac{a + b}{c}$.",
        "steps": [
          "**Étape 1 (Définition du quotient)** : $\\frac{a}{c}$ est le nombre qui, multiplié par $c$, donne $a$. Donc $c \\times \\frac{a}{c} = a$ et, de même, $c \\times \\frac{b}{c} = b$.",
          "**Étape 2 (Distributivité)** : $c \\times \\left(\\frac{a}{c} + \\frac{b}{c}\\right) = c \\times \\frac{a}{c} + c \\times \\frac{b}{c} = a + b$.",
          "**Étape 3 (Conclusion)** : le nombre $\\frac{a}{c} + \\frac{b}{c}$, multiplié par $c$, donne $a + b$. Par définition du quotient, ce nombre est $\\frac{a + b}{c}$.\n*Conséquence* : pour additionner deux fractions de même dénominateur, on additionne les numérateurs et on garde le dénominateur."
        ]
      }
    ],
    "traps": [
      "⚠️ Ne jamais additionner les dénominateurs : $\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$ et NON $\\frac{2}{5}$ !",
      "⚠️ Ne pas confondre **opposé** ($-x$) et **inverse** ($\\frac{1}{x}$). L'inverse de $-\\frac{4}{7}$ est $-\\frac{7}{4}$.",
      "⚠️ Penser que $\\frac{1}{3}$ est un nombre décimal : $1 \\div 3 = 0{,}333...$, la division ne s'arrête jamais, donc $\\frac{1}{3}$ est un rationnel, mais pas un décimal.",
      "⚠️ Un nombre affiché avec beaucoup de décimales n'est pas forcément irrationnel : $\\frac{1}{7} = 0{,}142857142857\\dots$ est un rationnel (ses décimales se répètent)."
    ],
    "flashcards": [
      {
        "q": "Quelle est la règle pour diviser par une fraction non nulle ?",
        "a": "Diviser par une fraction revient à **multiplier par son inverse** :\n$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$$"
      },
      {
        "q": "Qu'est-ce qu'un nombre irrationnel ?",
        "a": "Un nombre qui **ne peut pas** s'écrire sous la forme d'un quotient $\\frac{a}{b}$ avec $a$ et $b$ entiers (ex: $\\pi, \\sqrt{2}$)."
      },
      {
        "q": "Un nombre décimal est-il toujours un nombre rationnel ?",
        "a": "Oui, car tout décimal peut s'écrire sous forme de fraction $\\frac{a}{10^n}$."
      },
      {
        "q": "Quel est l'inverse de $-\\frac{8}{3}$ ?",
        "a": "$-\\frac{3}{8}$ (l'inverse conserve le signe et échange numérateur et dénominateur)."
      },
      {
        "q": "Quelle est la condition obligatoire pour additionner deux fractions ?",
        "a": "Elles doivent impérativement être réduites au **même dénominateur** avant d'additionner les numérateurs."
      },
      {
        "q": "Calculer $\\frac{2}{3} + \\frac{1}{6}$.",
        "a": "$\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$ (on écrit $\\frac{2}{3}$ avec le dénominateur 6)."
      },
      {
        "q": "Le nombre $\\frac{3}{8}$ est-il décimal ?",
        "a": "Oui : $\\frac{3}{8} = \\frac{3 \\times 125}{8 \\times 125} = \\frac{375}{1\\,000} = 0{,}375$."
      }
    ]
  },
  "N2": { // cours : js/data/cours/N2.js
    "flashcards": [
      {
        "q": "Comment développer $(a + b)^2$ ?",
        "a": "On l'écrit comme un produit, puis on applique la double distributivité :\n$$(a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2$$\n*(Complément utile en seconde : la formule n'est pas à apprendre en 3e.)*"
      },
      {
        "q": "Quelle est la formule développée de $(a - b)(a + b)$ ?",
        "a": "$$(a - b)(a + b) = a^2 - b^2$$"
      },
      {
        "q": "Que donne le développement de $(2x - 3)^2$ ?",
        "a": "$$(2x - 3)(2x - 3) = 4x^2 - 6x - 6x + 9 = 4x^2 - 12x + 9$$"
      },
      {
        "q": "Que signifie « développer une expression » ?",
        "a": "C'est transformer un produit en une somme algébrique, par exemple $3(x + 2) = 3x + 6$."
      },
      {
        "q": "Que donne le développement de $(x - 5)^2$ ?",
        "a": "$$(x - 5)(x - 5) = x^2 - 5x - 5x + 25 = x^2 - 10x + 25$$"
      },
      {
        "q": "Développer $3x(2x - 5)$.",
        "a": "$3x \\times 2x - 3x \\times 5 = 6x^2 - 15x$."
      },
      {
        "q": "Calculer $49 \\times 51$ sans calculatrice.",
        "a": "$(50-1)(50+1) = 50^2 - 1^2 = 2\\,500 - 1 = 2\\,499$."
      }
    ]
  },
  "N2bis": { // cours : js/data/cours/N2bis.js
    "flashcards": [
      {
        "q": "Que signifie « factoriser une expression » ?",
        "a": "C'est transformer une somme ou une différence en un **produit de facteurs** (« faire réapparaître les parenthèses »)."
      },
      {
        "q": "Quelle est la formule de factorisation de $a^2 - b^2$ ?",
        "a": "$$a^2 - b^2 = (a - b)(a + b)$$"
      },
      {
        "q": "Comment factorise-t-on $9x^2 - 16$ ?",
        "a": "$$(3x - 4)(3x + 4) \\quad (\\text{car } (3x)^2 - 4^2)$$"
      },
      {
        "q": "Quelle est la factorisation de $15x^2 - 10x$ par son facteur commun maximal ?",
        "a": "$$5x(3x - 2)$$"
      },
      {
        "q": "Que vaut la factorisation de $4x + 4$ ?",
        "a": "$$4(x + 1)$$\n*(Attention à ne jamais oublier le $+1$ !)*"
      },
      {
        "q": "Factoriser $x^2 - 64$.",
        "a": "$x^2 - 8^2 = (x-8)(x+8)$."
      },
      {
        "q": "Résoudre $x^2 - 49 = 0$ en factorisant.",
        "a": "$(x-7)(x+7) = 0$, donc $x = 7$ ou $x = -7$."
      }
    ]
  },
  "N3": { // cours : js/data/cours/N3.js
    "flashcards": [
      {
        "q": "Que signifie $a^n$, pour $n$ entier supérieur ou égal à $2$ ?",
        "a": "$$a^n = a \\times a \\times \\dots \\times a$$\n*(C'est le produit de $n$ facteurs égaux à $a$.)*"
      },
      {
        "q": "Que vaut $a^{-n}$ pour $a \\neq 0$ ?",
        "a": "$$a^{-n} = \\frac{1}{a^n}$$\n*(C'est l'inverse de $a^n$)*."
      },
      {
        "q": "Quelle est la condition sur $a$ pour l'écriture scientifique $a \\times 10^n$ ?",
        "a": "$$1 \\le a < 10$$\n*(au signe près : un seul chiffre non nul avant la virgule)*."
      },
      {
        "q": "Simplifier $\\frac{10^7}{10^{-3}}$.",
        "a": "$$\\frac{10^7}{10^{-3}} = 10^7 \\times 10^3 = 10^{10}$$\n*(Diviser par $10^{-3}$, c'est multiplier par $10^3$.)*"
      },
      {
        "q": "Combien vaut $4^{-1}$ sous forme décimale ?",
        "a": "$\\frac{1}{4} = 0{,}25$."
      },
      {
        "q": "Écrire $-0{,}003\\,6$ en notation scientifique.",
        "a": "$-3{,}6 \\times 10^{-3}$ (le signe est conservé et $1 \\le 3{,}6 < 10$)."
      },
      {
        "q": "Combien y a-t-il de nanomètres dans 1 mm ?",
        "a": "$1 \\text{ mm} = 10^{-3}$ m et $1 \\text{ nm} = 10^{-9}$ m, donc $\\frac{10^{-3}}{10^{-9}} = 10^6$ : un million de nanomètres."
      }
    ]
  },
  "N4": { // cours : js/data/cours/N4.js
    "flashcards": [
      {
        "q": "Quelle est la propriété de l'équation produit-nul ?",
        "a": "Un produit de facteurs est nul si et seulement si **au moins l'un de ses facteurs est nul** :\n$$A \\times B = 0 \\iff A = 0 \\text{ ou } B = 0$$"
      },
      {
        "q": "Quelles sont les solutions de l'équation $x^2 = 49$ ?",
        "a": "Deux solutions : **$7$** et **$-7$** (car $7^2 = 49$ et $(-7)^2 = 49$)."
      },
      {
        "q": "Combien de solutions admet l'équation $x^2 = -9$ ?",
        "a": "**Aucune solution**, car le carré d'un nombre est toujours positif ou nul."
      },
      {
        "q": "Complément (utile en seconde) : que devient l'inégalité $-2x < 6$ quand on isole $x$ ?",
        "a": "$$x > -3$$\n*(On change le sens $<$ en $>$ car on divise par le nombre négatif $-2$)*."
      },
      {
        "q": "Quelles sont les solutions de $(x - 3)(2x + 8) = 0$ ?",
        "a": "$x = 3$ ou $x = -4$."
      },
      {
        "q": "Le nombre $2$ est-il solution de $3x - 1 = x + 3$ ?",
        "a": "Oui : à gauche $3 \\times 2 - 1 = 5$, à droite $2 + 3 = 5$."
      },
      {
        "q": "Résoudre $5x + 2 = 3x - 6$.",
        "a": "$5x - 3x = -6 - 2$, soit $2x = -8$, donc $x = -4$."
      }
    ]
  },
  "N5": { // cours : js/data/cours/N5.js
    "flashcards": [
      {
        "q": "Qu'est-ce qu'un nombre premier ?",
        "a": "Un nombre entier naturel qui possède **exactement deux diviseurs distincts** : 1 et lui-même."
      },
      {
        "q": "Pourquoi 1 n'est-il pas un nombre premier ?",
        "a": "Parce qu'il n'admet qu'**un seul diviseur** (lui-même), or la définition en exige exactement deux."
      },
      {
        "q": "Quel est le seul nombre premier pair ?",
        "a": "**2** (tous les autres nombres pairs sont divisibles par 2 donc ont au moins trois diviseurs)."
      },
      {
        "q": "Quelle est la décomposition en facteurs premiers de 60 ?",
        "a": "$$60 = 2^2 \\times 3 \\times 5$$"
      },
      {
        "q": "Comment sait-on qu'une fraction est irréductible ?",
        "a": "Lorsque son numérateur et son dénominateur sont **premiers entre eux** (aucun diviseur commun autre que 1)."
      },
      {
        "q": "À quoi sert le plus petit multiple commun de deux nombres ?",
        "a": "Il donne le premier moment où deux phénomènes répétitifs se retrouvent (bus, feux, engrenages)."
      },
      {
        "q": "Le nombre 91 est-il premier ?",
        "a": "Non : $91 = 7 \\times 13$ (il a 4 diviseurs : 1, 7, 13 et 91)."
      }
    ]
  },
  "G0": { // cours : js/data/cours/G0.js
    "flashcards": [
      {
        "q": "Quel est l'énoncé du théorème de Pythagore ?",
        "a": "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.\nSi le triangle $ABC$ est rectangle en $A$ :\n$$BC^2 = AB^2 + AC^2$$"
      },
      {
        "q": "À quoi sert la réciproque du théorème de Pythagore ?",
        "a": "Elle permet de **démontrer qu'un triangle est rectangle** en comparant le carré du plus grand côté à la somme des carrés des deux autres."
      },
      {
        "q": "Que conclut-on si $BC^2 \\neq AB^2 + AC^2$ ?",
        "a": "D'après la **contraposée du théorème de Pythagore**, le triangle $ABC$ **n'est pas rectangle en $A$**.\nSi $[BC]$ est le plus grand côté, il n'est rectangle en aucun sommet."
      },
      {
        "q": "Comment calcule-t-on la longueur d'un côté de l'angle droit ?",
        "a": "Dans un triangle $ABC$ rectangle en $A$ :\n$$AB = \\sqrt{BC^2 - AC^2}$$\n*(Du carré de l'hypoténuse, on retire le carré du côté connu.)*"
      },
      {
        "q": "Quelle est l'hypoténuse d'un triangle rectangle en F ?",
        "a": "Le côté opposé au sommet F, c'est-à-dire le segment $[DE]$ si le triangle s'appelle DEF."
      },
      {
        "q": "Valeur exacte de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 2 cm et 5 cm ?",
        "a": "$\\sqrt{2^2 + 5^2} = \\sqrt{29}$ cm (environ 5,4 cm)."
      }
    ]
  },
  "G1": { // cours : js/data/cours/G1.js
    "flashcards": [
      {
        "q": "Quelles sont les deux conditions indispensables pour appliquer le théorème de Thalès direct ?",
        "a": "Deux droites sécantes et deux droites **parallèles**."
      },
      {
        "q": "Quels sont les rapports de Thalès si $(MN) // (BC)$ avec sécantes en $A$ ?",
        "a": "$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$"
      },
      {
        "q": "Dans une configuration de Thalès, quel est le lien avec une homothétie ?",
        "a": "On passe d'un triangle à l'autre par une **homothétie de centre le sommet commun** : rapport positif si la configuration est emboîtée, négatif si c'est un papillon."
      },
      {
        "q": "À quoi sert la réciproque du théorème de Thalès ?",
        "a": "Elle sert à **démontrer que deux droites sont parallèles**."
      },
      {
        "q": "Quelle phrase clé est indispensable dans la rédaction de la réciproque de Thalès ?",
        "a": "« Les points $A, M, B$ d'une part et $A, N, C$ d'autre part sont **alignés dans le même ordre** »."
      },
      {
        "q": "Que conclut-on si $\\frac{AM}{AB} \\neq \\frac{AN}{AC}$ ?",
        "a": "D'après la **contraposée de Thalès**, les droites ne sont pas parallèles."
      },
      {
        "q": "Configuration papillon : $(MN) // (BC)$, $AM = 2$, $AB = 5$, $BC = 10$. Que vaut $MN$ ?",
        "a": "$MN = \\dfrac{2 \\times 10}{5} = 4$."
      },
      {
        "q": "Comment comparer $\\dfrac{7}{9}$ et $\\dfrac{9}{12}$ sans arrondir ?",
        "a": "Par produits en croix : $7 \\times 12 = 84$ et $9 \\times 9 = 81$, donc les rapports sont différents."
      }
    ]
  },
  "G2": { // cours : js/data/cours/G2.js
    "flashcards": [
      {
        "q": "Quel moyen mnémotechnique permet de mémoriser les formules trigonométriques ?",
        "a": "**SOH - CAH - TOA**\n(Sin = Opp/Hyp ; Cos = Adj/Hyp ; Tan = Opp/Adj)."
      },
      {
        "q": "Entre quelles valeurs le cosinus et le sinus d'un angle aigu sont-ils toujours compris ?",
        "a": "Strictement **entre 0 et 1** ($0 < \\cos < 1$ et $0 < \\sin < 1$)."
      },
      {
        "q": "Quelle touche de la calculatrice permet de trouver un angle connaissant son sinus ?",
        "a": "La touche **Arcsin** (ou **$\\sin^{-1}$**)."
      },
      {
        "q": "Quelle touche de la calculatrice permet de déterminer un angle connaissant son cosinus ?",
        "a": "La touche **Arccos** (ou **$\\cos^{-1}$**)."
      },
      {
        "q": "Peut-on appliquer les formules de trigonométrie dans un triangle qui n'est pas rectangle ?",
        "a": "**Non**, elles ne sont valables que dans un triangle rectangle."
      },
      {
        "q": "$ABC$ rectangle en $A$, $BC = 10$ cm et $\\widehat{B} = 30^\\circ$. Que vaut $AC$ ?",
        "a": "$AC = 10 \\times \\sin(30^\\circ) = 10 \\times 0{,}5 = 5$ cm ($[AC]$ est opposé à $\\widehat{B}$)."
      }
    ]
  },
  "G2bis": { // cours : js/data/cours/G2bis.js
    "flashcards": [
      {
        "q": "Triangle rectangle, deux côtés connus, on cherche le troisième. Quel outil ?",
        "a": "Le **théorème de Pythagore**."
      },
      {
        "q": "Triangle rectangle, un angle aigu et un côté connus, on cherche un autre côté. Quel outil ?",
        "a": "La **trigonométrie** : cosinus, sinus ou tangente selon les côtés en jeu."
      },
      {
        "q": "Triangle rectangle, deux côtés connus, on cherche un angle. Quel outil ?",
        "a": "La **trigonométrie**, avec Arccos, Arcsin ou Arctan à la calculatrice."
      },
      {
        "q": "On sait que $(MN) \\parallel (BC)$ et on cherche une longueur. Quel outil ?",
        "a": "Le **théorème de Thalès**."
      },
      {
        "q": "On connaît les trois côtés d'un triangle et on demande s'il est rectangle. Quel outil ?",
        "a": "La **réciproque** (ou la contraposée) **de Pythagore**."
      },
      {
        "q": "On demande si deux droites sont parallèles, avec des points alignés sur deux sécantes. Quel outil ?",
        "a": "La **réciproque** (ou la contraposée) **de Thalès**."
      },
      {
        "q": "Dans un problème, l'outil final a besoin d'une longueur inconnue. Que faire ?",
        "a": "Calculer **d'abord** cette longueur avec un autre outil, puis appliquer l'outil final."
      }
    ]
  },
  "G3": { // cours : js/data/cours/G3.js
    "flashcards": [
      {
        "q": "Par combien est multipliée l'aire d'une figure agrandie avec un rapport $k = 4$ ?",
        "a": "Par $k^2 = 4^2 = 16$ !"
      },
      {
        "q": "Par combien est multiplié le volume d'un solide réduit d'un facteur 1/2 ?",
        "a": "Par $(1/2)^3 = \\frac{1}{8}$ (il devient 8 fois plus petit)."
      },
      {
        "q": "À quelle transformation géométrique équivaut une homothétie de rapport $k = -1$ ?",
        "a": "À une **symétrie centrale** de centre $O$."
      },
      {
        "q": "Où se situe l'image $M'$ si le rapport d'homothétie est strictement négatif ($k < 0$) ?",
        "a": "De l'**autre côté du centre $O$** par rapport à $M$ ($O$ est entre $M$ et $M'$)."
      },
      {
        "q": "Si $A'$ et $B'$ sont les images de $A$ et $B$ par une homothétie de centre $O$, quelle configuration obtient-on ?",
        "a": "Une **configuration de Thalès** de sommet $O$ : $(A'B') // (AB)$ et $\\dfrac{OA'}{OA} = \\dfrac{OB'}{OB} = \\dfrac{A'B'}{AB} = |k|$."
      },
      {
        "q": "Une homothétie modifie-t-elle la mesure des angles d'un polygone ?",
        "a": "**Non**, l'homothétie conserve scrupuleusement la mesure des angles (les figures ont exactement la même forme)."
      },
      {
        "q": "Une homothétie de rapport $k = -3$ est-elle un agrandissement ?",
        "a": "Oui : $|k| = 3 > 1$ (avec en plus un demi-tour autour du centre)."
      }
    ]
  },
  "G4": {
    "title": "G4 : Sphère, Boule et Repérage terrestre",
    "domain": "Espace et Géométrie",
    "objectives": [
      "Distinguer rigoureusement la sphère (surface creuse) de la boule (solide plein).",
      "Calculer l'aire d'une sphère de rayon $R$ (complément) : la formule $\\mathcal{A} = 4\\pi R^2$ est rappelée dans l'énoncé.",
      "Calculer le volume d'une boule de rayon $R$ : $\\mathcal{V} = \\frac{4}{3}\\pi R^3$.",
      "Identifier la section plane d'une sphère par un plan comme étant un cercle, lorsque le plan coupe la sphère.",
      "Se repérer sur la sphère terrestre par latitude (Nord/Sud par rapport à l'équateur) et longitude (Est/Ouest par rapport à Greenwich).",
      "Se repérer dans un pavé droit : abscisse, ordonnée et altitude d'un point."
    ],
    "keyPoints": [
      {
        "title": "1. Sphère vs Boule : Creux vs Plein",
        "content": "• **Sphère de centre $O$ et rayon $R$** : ensemble des points de l'espace situés à une distance exactement égale à $R$ du centre $O$ ($OM = R$). Elle est **vide à l'intérieur** : c'est une surface, comme l'enveloppe d'une balle de ping-pong.\n• **Boule de centre $O$ et rayon $R$** : ensemble des points de l'espace dont la distance à $O$ est inférieure ou égale à $R$ ($OM \\le R$). Elle est **pleine à l'intérieur** : c'est un solide, comme une boule de pétanque."
      },
      {
        "title": "2. Volume de la boule et aire de la sphère",
        "content": "• **Volume d'une boule de rayon $R$** (à connaître) : $$\\mathcal{V} = \\frac{4}{3}\\pi R^3$$\n• **Aire d'une sphère de rayon $R$** (**complément** : la formule est rappelée dans l'énoncé quand elle est utile) : $$\\mathcal{A} = 4\\pi R^2$$"
      },
      {
        "title": "3. Section plane d'une sphère par un plan",
        "content": "Soit $d$ la distance du plan au centre d'une sphère de rayon $R$ :\n• Si $d < R$, le plan **coupe la sphère** : la section est un **cercle**, dont le rayon $r$ vérifie, d'après Pythagore : $$r = \\sqrt{R^2 - d^2}$$\n• Si le plan passe par le centre $O$ ($d = 0$), la section est un **grand cercle** de rayon $R$.\n• Si $d = R$, le plan est **tangent** à la sphère : la section est réduite à un point.\n• Si $d > R$, le plan **ne rencontre pas** la sphère : il n'y a pas de section.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 320 205\" width=\"320\" height=\"205\" style=\"max-width:300px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <circle cx=\"140\" cy=\"115\" r=\"65\" fill=\"rgba(59, 130, 246, 0.04)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n    <ellipse cx=\"140\" cy=\"115\" rx=\"65\" ry=\"16\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1\" stroke-dasharray=\"3,3\" />\n    <polygon points=\"35,88 225,88 260,65 70,65\" fill=\"rgba(16, 185, 129, 0.12)\" stroke=\"#10b981\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <ellipse cx=\"140\" cy=\"79\" rx=\"54\" ry=\"13\" fill=\"rgba(16, 185, 129, 0.35)\" stroke=\"#059669\" stroke-width=\"2.2\" />\n    <line x1=\"140\" y1=\"115\" x2=\"140\" y2=\"79\" stroke=\"#ef4444\" stroke-width=\"2\" />\n    <line x1=\"140\" y1=\"79\" x2=\"194\" y2=\"79\" stroke=\"#059669\" stroke-width=\"2\" />\n    <line x1=\"140\" y1=\"115\" x2=\"194\" y2=\"79\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2.2\" />\n    <path d=\"M 140 87 L 148 87 L 148 79\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"1.3\" />\n    <circle cx=\"140\" cy=\"115\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <circle cx=\"140\" cy=\"79\" r=\"3\" fill=\"#ef4444\" />\n    <circle cx=\"194\" cy=\"79\" r=\"3.5\" fill=\"var(--primary, #2563eb)\" />\n    <text x=\"126\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">O</text>\n    <text x=\"126\" y=\"77\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#ef4444\">H</text>\n    <text x=\"202\" y=\"78\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">M</text>\n    <text x=\"133\" y=\"100\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#ef4444\">d</text>\n    <text x=\"165\" y=\"73\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">r</text>\n    <text x=\"175\" y=\"107\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">R</text>\n    <g class=\"geo-pill\">\n      <rect x=\"175\" y=\"145\" width=\"135\" height=\"22\" rx=\"4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"#059669\" stroke-width=\"1.2\" />\n      <text x=\"242\" y=\"160\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#059669\">r = √(R² - d²)</text>\n    </g>\n  </svg>\n</div>"
      },
      {
        "title": "4. Repérage sur la sphère terrestre",
        "content": "• **L'Équateur** : grand cercle de référence séparant l'hémisphère Nord et l'hémisphère Sud.\n• **Latitude** : angle mesuré depuis l'équateur vers le Nord ($0^\\circ$ à $90^\\circ$ N) ou vers le Sud ($0^\\circ$ à $90^\\circ$ S).\n• **Le méridien de Greenwich** : demi-cercle origine joignant les pôles.\n• **Longitude** : angle mesuré depuis Greenwich vers l'Est ($0^\\circ$ à $180^\\circ$ E) ou vers l'Ouest ($0^\\circ$ à $180^\\circ$ O).\n• Un point est repéré par le couple (latitude ; longitude), par exemple $M(40^\\circ\\text{ N} ; 50^\\circ\\text{ E})$ : $M$ est sur le parallèle situé à $40^\\circ$ au nord de l'équateur et sur le méridien situé à $50^\\circ$ à l'est de celui de Greenwich.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n<svg class=\"geo-svg-figure\" viewBox=\"-10 0 270 220\" width=\"270\" height=\"220\" style=\"max-width:280px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sphère terrestre avec équateur, méridien de Greenwich et un point M repéré par sa latitude et sa longitude\">\n  <circle cx=\"120\" cy=\"110\" r=\"90\" fill=\"rgba(37, 99, 235, 0.06)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\" />\n  <ellipse cx=\"120\" cy=\"110\" rx=\"90\" ry=\"22\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n  <ellipse cx=\"120\" cy=\"110\" rx=\"34\" ry=\"90\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" />\n  <ellipse cx=\"120\" cy=\"62\" rx=\"76\" ry=\"17\" fill=\"none\" stroke=\"var(--text-muted, #64748b)\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" />\n  <circle cx=\"120\" cy=\"20\" r=\"3\" fill=\"var(--text-main, #0f172a)\" /><circle cx=\"120\" cy=\"200\" r=\"3\" fill=\"var(--text-main, #0f172a)\" />\n  <circle cx=\"171\" cy=\"77\" r=\"4\" fill=\"#dc2626\" />\n  <text x=\"120\" y=\"14\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Pôle Nord</text><text x=\"120\" y=\"216\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Pôle Sud</text>\n  <text x=\"176\" y=\"94\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">M</text>\n  <text x=\"212\" y=\"116\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">équateur</text>\n  <text x=\"54\" y=\"172\" text-anchor=\"end\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">méridien de</text><text x=\"54\" y=\"184\" text-anchor=\"end\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">Greenwich</text>\n  <text x=\"200\" y=\"52\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"var(--text-muted, #64748b)\">parallèle</text>\n</svg>\n</div>\n"
      },
      {
        "title": "5. Se repérer dans un pavé droit (rappel de 4e)",
        "content": "Sur la sphère, deux nombres suffisent ; dans un pavé droit, il en faut trois. On choisit un sommet comme **origine**, ici $A$, et les trois arêtes qui en partent comme axes :\n• l'axe des **abscisses** est porté par $(AB)$ ;\n• l'axe des **ordonnées** est porté par $(AD)$ ;\n• l'axe des **altitudes** est porté par $(AE)$.\n\nUn point est repéré par trois nombres, toujours dans cet ordre : $(\\text{abscisse} ; \\text{ordonnée} ; \\text{altitude})$.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 310 195\" width=\"310\" height=\"195\" style=\"max-width:310px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pavé droit ABCDEFGH en perspective cavalière, avec les axes portés par les arêtes issues de A\">\n    <polygon points=\"60,170 220,170 220,80 60,80\" fill=\"rgba(37, 99, 235, 0.08)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.6\" stroke-linejoin=\"round\" />\n    <polygon points=\"220,170 280,125 280,35 220,80\" fill=\"rgba(37, 99, 235, 0.05)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.6\" stroke-linejoin=\"round\" />\n    <polygon points=\"60,80 220,80 280,35 120,35\" fill=\"rgba(37, 99, 235, 0.05)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.6\" stroke-linejoin=\"round\" />\n    <line x1=\"120\" y1=\"125\" x2=\"280\" y2=\"125\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\" />\n    <line x1=\"120\" y1=\"125\" x2=\"120\" y2=\"35\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\" />\n    <line x1=\"60\" y1=\"170\" x2=\"220\" y2=\"170\" stroke=\"#2563eb\" stroke-width=\"2.6\" />\n    <polygon points=\"220,170 211,165.5 211,174.5\" fill=\"#2563eb\" />\n    <line x1=\"60\" y1=\"170\" x2=\"120\" y2=\"125\" stroke=\"#10b981\" stroke-width=\"2.6\" stroke-dasharray=\"5 4\" />\n    <polygon points=\"120,125 115.2,133.6 110.4,127.2\" fill=\"#10b981\" />\n    <line x1=\"60\" y1=\"170\" x2=\"60\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2.6\" />\n    <polygon points=\"60,80 55.5,89 64.5,89\" fill=\"#d97706\" />\n    <g font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">\n      <text x=\"49\" y=\"182\">A</text>\n      <text x=\"224\" y=\"184\">B</text>\n      <text x=\"286\" y=\"133\">C</text>\n      <text x=\"125\" y=\"139\">D</text>\n      <text x=\"47\" y=\"76\">E</text>\n      <text x=\"208\" y=\"75\">F</text>\n      <text x=\"285\" y=\"32\">G</text>\n      <text x=\"108\" y=\"30\">H</text>\n    </g>\n    <g font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"600\">\n      <text x=\"140\" y=\"186\" text-anchor=\"middle\" fill=\"#2563eb\">abscisses</text>\n      <text x=\"116\" y=\"117\" text-anchor=\"end\" fill=\"#10b981\">ordonnées</text>\n      <text x=\"54\" y=\"128\" text-anchor=\"end\" fill=\"#d97706\">altitudes</text>\n    </g>\n  </svg>\n</div>\n\nPour trouver les coordonnées d'un point, on part de $A$ et on regarde de combien il faut avancer le long de chaque axe.\n*(Exemple : si $AB = 5$, $AD = 3$ et $AE = 2$, alors $B(5 ; 0 ; 0)$, $D(0 ; 3 ; 0)$, $E(0 ; 0 ; 2)$, $C(5 ; 3 ; 0)$ et $G(5 ; 3 ; 2)$.)*"
      },
      {
        "title": "À retenir pour le brevet",
        "content": "• Boule (solide) : $\\mathcal{V} = \\dfrac{4}{3}\\pi R^3$, à connaître.\n• Sphère (surface) : $\\mathcal{A} = 4\\pi R^2$, en complément : la formule est rappelée dans l'énoncé quand elle est utile.\n• Section d'une sphère par un plan qui la coupe ($d < R$) : un cercle, de rayon $r = \\sqrt{R^2 - d^2}$ (Pythagore).\n• Latitude : nord/sud de l'équateur ($0^\\circ$ à $90^\\circ$) ; longitude : est/ouest de Greenwich ($0^\\circ$ à $180^\\circ$).\n• Dans un pavé droit d'origine $A$ : un point est repéré par (abscisse ; ordonnée ; altitude).\n• Valeur exacte avec $\\pi$, puis arrondi.\n\n**Automatismes** :\n• Volume d'une boule de rayon $3$ cm (valeur exacte) ? $\\to$ $36\\pi$ cm³.\n• Aire d'une sphère de diamètre $10$ cm, sachant que $\\mathcal{A} = 4\\pi R^2$ ? $\\to$ $4\\pi \\times 5^2 = 100\\pi$ cm².\n• Latitude de l'équateur ? $\\to$ $0^\\circ$ ; d'un pôle ? $\\to$ $90^\\circ$."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Calculer le volume d'une boule et l'aire d'une sphère",
        "example": "Calculer l'aire et le volume d'une boule de rayon R = 6 cm.",
        "steps": [
          "**Étape 1 (Aire)** : $\\mathcal{A} = 4\\pi R^2 = 4 \\times \\pi \\times 6^2 = 144\\pi \\approx 452{,}4 \\text{ cm}^2$.",
          "**Étape 2 (Volume)** : $\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3} \\times \\pi \\times 6^3 = \\frac{4}{3} \\times 216\\pi = 288\\pi \\approx 904{,}8 \\text{ cm}^3$."
        ]
      },
      {
        "title": "Modèle de rédaction (brevet) : Calculer le rayon de la section d'une sphère",
        "example": "Une sphère de centre $O$ et de rayon $R = 5\\text{ cm}$ est coupée par un plan situé à une distance $d = 3\\text{ cm}$ du centre $O$. Le point $H$ est le centre du cercle de section et $M$ est un point de ce cercle. Calculer le rayon $r$ du cercle de section.",
        "steps": [
          "**1. Identifier le triangle rectangle** :\nComme $d = 3 < R = 5$, le plan coupe la sphère : la section est un **cercle** de centre $H$ et de rayon $r = HM$.\nLe triangle $OHM$ est rectangle en $H$ avec $OH = d = 3\\text{ cm}$ et $OM = R = 5\\text{ cm}$ (rayon de la sphère).",
          "**2. Citer le théorème de Pythagore** :\nDans le triangle $OHM$ rectangle en $H$, d'après le théorème de Pythagore :\n$$OM^2 = OH^2 + HM^2$$",
          "**3. Remplacer par les valeurs numériques et isoler $r^2$** :\n$$5^2 = 3^2 + r^2$$\n$$25 = 9 + r^2$$\n$$r^2 = 25 - 9 = 16$$",
          "**4. Conclure par la racine carrée** :\n$$r = \\sqrt{16} = 4\\text{ cm}$$\nLe rayon du cercle de section mesure exactement **$4\\text{ cm}$**."
        ]
      }
    ],
    "traps": [
      "⚠️ Confondre rayon et diamètre : si l'énoncé donne un diamètre de 10 cm, le rayon vaut **$R = 5$ cm** !",
      "⚠️ Dans le volume de la boule, oublier la puissance 3 sur le rayon : c'est $R^3$ ($R \\times R \\times R$) et non $R^2$ !",
      "⚠️ Confondre latitude (Nord/Sud) et longitude (Est/Ouest)."
    ],
    "flashcards": [
      {
        "q": "Quelle est la formule de l'aire d'une sphère de rayon R ? (complément)",
        "a": "$$\\mathcal{A} = 4\\pi R^2$$ Elle est rappelée dans l'énoncé quand elle est utile."
      },
      {
        "q": "Quelle est la formule du volume d'une boule de rayon R ?",
        "a": "$$\\mathcal{V} = \\frac{4}{3}\\pi R^3$$"
      },
      {
        "q": "Quelle est la section d'une sphère par un plan ?",
        "a": "C'est un **cercle** lorsque le plan coupe la sphère ($d < R$), un point si le plan est tangent ($d = R$), et il n'y a pas de section si le plan ne la rencontre pas ($d > R$)."
      },
      {
        "q": "Quel est le parallèle d'origine pour la mesure des latitudes ?",
        "a": "L'**Équateur** (latitude $0^\\circ$)."
      },
      {
        "q": "Quel est le méridien d'origine pour la mesure des longitudes ?",
        "a": "Le **Méridien de Greenwich** (longitude $0^\\circ$)."
      },
      {
        "q": "Une sphère de rayon 13 cm est coupée par un plan à 5 cm du centre. Rayon de la section ?",
        "a": "$r = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$ cm."
      }
    ]
  },
  "G5": {
    "title": "G5 : Géométrie dans l'espace et Sections planes",
    "domain": "Espace et Géométrie",
    "objectives": [
      "Reconnaître et caractériser les solides usuels (pavé droit, prisme, cylindre, pyramide, cône).",
      "Déterminer la nature géométrique de la section plane d'un pavé droit par un plan.",
      "Déterminer la section plane d'un cylindre de révolution par un plan.",
      "Déterminer la section plane d'une pyramide ou d'un cône par un plan parallèle à la base.",
      "Calculer des volumes de solides composés et utiliser les patrons du cylindre et du cône.",
      "Décrire les vues de face, de dessus et de côté d'un solide."
    ],
    "keyPoints": [
      {
        "title": "1. Section plane d'un pavé droit (parallélépipède rectangle)",
        "content": "• Par un plan **parallèle à une face** : la section est un **rectangle** de mêmes dimensions que cette face (ou un carré si la face est carrée).\n• Par un plan **parallèle à une arête** : la section est un **rectangle**.\n\n<div class=\"geo-figure-wrapper\" style=\"display:flex; justify-content:center; gap:1.5rem; flex-wrap:wrap; margin:1rem 0;\">\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 250 185\" width=\"250\" height=\"185\" style=\"max-width:240px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"15,110 165,110 220,70 70,70\" fill=\"rgba(16, 185, 129, 0.12)\" stroke=\"#10b981\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"85\" y1=\"110\" x2=\"85\" y2=\"30\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"40\" y1=\"145\" x2=\"85\" y2=\"110\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"85\" y1=\"110\" x2=\"195\" y2=\"110\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <polygon points=\"40,105 150,105 195,70 85,70\" fill=\"rgba(16, 185, 129, 0.35)\" stroke=\"#059669\" stroke-width=\"2.2\" stroke-linejoin=\"round\" />\n      <polygon points=\"40,65 150,65 150,145 40,145\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"40\" y1=\"65\" x2=\"85\" y2=\"30\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"150\" y1=\"65\" x2=\"195\" y2=\"30\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"150\" y1=\"145\" x2=\"195\" y2=\"110\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"85\" y1=\"30\" x2=\"195\" y2=\"30\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"195\" y1=\"30\" x2=\"195\" y2=\"110\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <text x=\"117\" y=\"91\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">Section Rectangle</text>\n      <text x=\"125\" y=\"172\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#10b981\">Plan // à une face</text>\n    </svg>\n  </div>\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 250 185\" width=\"250\" height=\"185\" style=\"max-width:240px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"45,72 185,25 185,115 45,162\" fill=\"rgba(37, 99, 235, 0.12)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"85\" y1=\"110\" x2=\"85\" y2=\"30\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"40\" y1=\"145\" x2=\"85\" y2=\"110\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"85\" y1=\"110\" x2=\"195\" y2=\"110\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <polygon points=\"70,65 165,30 165,110 70,145\" fill=\"rgba(37, 99, 235, 0.35)\" stroke=\"#1d4ed8\" stroke-width=\"2.2\" stroke-linejoin=\"round\" />\n      <polygon points=\"40,65 150,65 150,145 40,145\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"40\" y1=\"65\" x2=\"85\" y2=\"30\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"150\" y1=\"65\" x2=\"195\" y2=\"30\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"150\" y1=\"145\" x2=\"195\" y2=\"110\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"85\" y1=\"30\" x2=\"195\" y2=\"30\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"195\" y1=\"30\" x2=\"195\" y2=\"110\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <text x=\"117\" y=\"93\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">Section Rectangle</text>\n      <text x=\"125\" y=\"172\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"var(--primary, #2563eb)\">Plan // à une arête</text>\n    </svg>\n  </div>\n</div>"
      },
      {
        "title": "2. Section plane d'un cylindre de révolution",
        "content": "• Par un plan **perpendiculaire à l'axe** (parallèle aux bases) : la section est un **disque** de même rayon que les bases.\n• Par un plan **parallèle à l'axe** : la section est un **rectangle**.\n\n<div class=\"geo-figure-wrapper\" style=\"display:flex; justify-content:center; gap:1.5rem; flex-wrap:wrap; margin:1rem 0;\">\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 250 190\" width=\"250\" height=\"190\" style=\"max-width:240px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"25,96 185,96 225,76 65,76\" fill=\"rgba(16, 185, 129, 0.12)\" stroke=\"#10b981\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"125\" y1=\"20\" x2=\"125\" y2=\"160\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" />\n      <path d=\"M 73 142 A 52 15 0 0 1 177 142\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <ellipse cx=\"125\" cy=\"88\" rx=\"52\" ry=\"15\" fill=\"rgba(16, 185, 129, 0.35)\" stroke=\"#059669\" stroke-width=\"2.2\" />\n      <line x1=\"125\" y1=\"88\" x2=\"177\" y2=\"88\" stroke=\"#059669\" stroke-width=\"1.8\" />\n      <circle cx=\"125\" cy=\"88\" r=\"3\" fill=\"#059669\" />\n      <circle cx=\"177\" cy=\"88\" r=\"3\" fill=\"#059669\" />\n      <text x=\"151\" y=\"82\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">r</text>\n      <path d=\"M 125 96 L 133 96 L 133 88\" fill=\"none\" stroke=\"#059669\" stroke-width=\"1.2\" />\n      <line x1=\"73\" y1=\"38\" x2=\"73\" y2=\"142\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"177\" y1=\"38\" x2=\"177\" y2=\"142\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <ellipse cx=\"125\" cy=\"38\" rx=\"52\" ry=\"15\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <path d=\"M 73 142 A 52 15 0 0 0 177 142\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <text x=\"125\" y=\"178\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#10b981\">Plan ⟂ à l'axe → Cercle (rayon r)</text>\n    </svg>\n  </div>\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 250 190\" width=\"250\" height=\"190\" style=\"max-width:240px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"76,28 174,28 174,152 76,152\" fill=\"rgba(37, 99, 235, 0.12)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"125\" y1=\"20\" x2=\"125\" y2=\"160\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" />\n      <path d=\"M 73 142 A 52 15 0 0 1 177 142\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <rect x=\"88\" y=\"38\" width=\"74\" height=\"104\" fill=\"rgba(37, 99, 235, 0.35)\" stroke=\"#1d4ed8\" stroke-width=\"2.2\" rx=\"1\" />\n      <line x1=\"73\" y1=\"38\" x2=\"73\" y2=\"142\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"177\" y1=\"38\" x2=\"177\" y2=\"142\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <ellipse cx=\"125\" cy=\"38\" rx=\"52\" ry=\"15\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <path d=\"M 73 142 A 52 15 0 0 0 177 142\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <text x=\"125\" y=\"94\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">Section Rectangle</text>\n      <text x=\"125\" y=\"178\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"var(--primary, #2563eb)\">Plan // à l'axe → Rectangle</text>\n    </svg>\n  </div>\n</div>"
      },
      {
        "title": "3. Section d'une pyramide ou d'un cône parallèle à la base",
        "content": "La section d'une pyramide (ou d'un cône) par un plan parallèle à sa base est une **réduction de la base** :\n• Le rapport de réduction est $k = \\frac{h'}{h} = \\frac{\\text{hauteur du petit solide}}{\\text{hauteur du grand solide}}$.\n• Le petit cône (ou petite pyramide) au sommet est une réduction du solide initial de rapport $k$ :\n  - Rayon de la section : $r' = k \\times r$\n  - Aire de la section : $\\mathcal{A}' = k^2 \\times \\mathcal{A}$\n  - Volume du petit solide : $\\mathcal{V}' = k^3 \\times \\mathcal{V}$.\n\n<div class=\"geo-figure-wrapper\" style=\"display:flex; justify-content:center; gap:1.5rem; flex-wrap:wrap; margin:1rem 0;\">\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 250 195\" width=\"250\" height=\"195\" style=\"max-width:240px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"50,96 185,96 215,78 80,78\" fill=\"rgba(16, 185, 129, 0.12)\" stroke=\"#10b981\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"125\" y1=\"25\" x2=\"125\" y2=\"155\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" />\n      <path d=\"M 70 155 A 55 15 0 0 1 180 155\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <ellipse cx=\"125\" cy=\"88\" rx=\"28\" ry=\"8\" fill=\"rgba(16, 185, 129, 0.35)\" stroke=\"#059669\" stroke-width=\"2\" />\n      <line x1=\"125\" y1=\"88\" x2=\"153\" y2=\"88\" stroke=\"#059669\" stroke-width=\"1.5\" />\n      <text x=\"140\" y=\"83\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">r'</text>\n      <path d=\"M 70 155 A 55 15 0 0 0 180 155\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"125\" y1=\"155\" x2=\"180\" y2=\"155\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.5\" />\n      <text x=\"155\" y=\"150\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">r</text>\n      <line x1=\"125\" y1=\"25\" x2=\"70\" y2=\"155\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"125\" y1=\"25\" x2=\"180\" y2=\"155\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <circle cx=\"125\" cy=\"25\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n      <text x=\"125\" y=\"18\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">S</text>\n      <text x=\"110\" y=\"58\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">h'</text>\n      <text x=\"110\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"var(--text-muted, #64748b)\">h</text>\n      <text x=\"125\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#10b981\">Cône : Cercle réduit (r' = k × r)</text>\n    </svg>\n  </div>\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 250 195\" width=\"250\" height=\"195\" style=\"max-width:240px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"50,90 190,90 220,72 80,72\" fill=\"rgba(37, 99, 235, 0.12)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"60\" y1=\"145\" x2=\"95\" y2=\"115\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"95\" y1=\"115\" x2=\"200\" y2=\"115\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <line x1=\"125\" y1=\"25\" x2=\"95\" y2=\"115\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n      <polygon points=\"92,85 147,85 162,70 107,70\" fill=\"rgba(37, 99, 235, 0.35)\" stroke=\"#1d4ed8\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n      <line x1=\"60\" y1=\"145\" x2=\"165\" y2=\"145\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"165\" y1=\"145\" x2=\"200\" y2=\"115\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"125\" y1=\"25\" x2=\"60\" y2=\"145\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"125\" y1=\"25\" x2=\"165\" y2=\"145\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <line x1=\"125\" y1=\"25\" x2=\"200\" y2=\"115\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n      <circle cx=\"125\" cy=\"25\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n      <text x=\"125\" y=\"18\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">S</text>\n      <text x=\"125\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"var(--primary, #2563eb)\">Pyramide : Polygone réduit (k²)</text>\n    </svg>\n  </div>\n</div>"
      },
      {
        "title": "4. Récapitulatif des formules de volumes usuelles",
        "content": "• Cube : $V = c^3$ | Pavé droit : $V = L \\times l \\times h$\n• Prisme et Cylindre : $V = \\mathcal{B} \\times h$ (Cylindre : $\\pi r^2 h$)\n• Pyramide et Cône : $V = \\frac{1}{3} \\times \\mathcal{B} \\times h$ (Cône : $\\frac{1}{3}\\pi r^2 h$)\n• Boule : $V = \\frac{4}{3}\\pi R^3$"
      },
      {
        "title": "5. Patrons et vues d'un solide",
        "content": "Un **patron** d'un solide est une figure plane qui, une fois pliée, permet de reconstituer ce solide sans superposition.\n• **Patron d'un cylindre de révolution** (rayon $r$, hauteur $h$) : un **rectangle** de côtés $h$ et $2\\pi r$, et **deux disques** de rayon $r$. Le côté de longueur $2\\pi r$ s'enroule autour de la base : c'est le périmètre du disque de base.\n• **Patron d'un cône de révolution** (rayon de base $r$) : un **disque** de rayon $r$ et un **secteur de disque** (une portion de disque) de rayon $g$. La **génératrice** $g$ est la longueur qui joint le sommet à un point du cercle de base ; dans le triangle rectangle formé avec la hauteur $h$ et le rayon $r$, on a $g^2 = h^2 + r^2$.\n• L'arc du secteur s'enroule autour de la base : sa longueur est $2\\pi r$. Cet arc représente la fraction $\\dfrac{2\\pi r}{2\\pi g} = \\dfrac{r}{g}$ du cercle de rayon $g$, donc l'angle du secteur vaut $\\dfrac{r}{g} \\times 360^\\circ$.\n\n<div class=\"geo-figure-wrapper\" style=\"display:flex; justify-content:center; gap:1.5rem; flex-wrap:wrap; margin:1rem 0;\">\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 230 222\" width=\"230\" height=\"222\" style=\"max-width:230px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Patron d'un cylindre : un rectangle de côtés h et 2 pi r, et deux disques de rayon r.\">\n      <rect x=\"35\" y=\"58\" width=\"160\" height=\"90\" fill=\"rgba(37, 99, 235, 0.15)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.8\" />\n      <circle cx=\"115\" cy=\"32.5\" r=\"25.5\" fill=\"rgba(16, 185, 129, 0.18)\" stroke=\"#059669\" stroke-width=\"1.8\" />\n      <circle cx=\"115\" cy=\"173.5\" r=\"25.5\" fill=\"rgba(16, 185, 129, 0.18)\" stroke=\"#059669\" stroke-width=\"1.8\" />\n      <line x1=\"115\" y1=\"32.5\" x2=\"140.5\" y2=\"32.5\" stroke=\"#059669\" stroke-width=\"1.6\" />\n      <circle cx=\"115\" cy=\"32.5\" r=\"2.5\" fill=\"#059669\" />\n      <text x=\"128\" y=\"27\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#059669\" font-style=\"italic\">r</text>\n      <text x=\"115\" y=\"100\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">longueur 2πr</text>\n      <text x=\"115\" y=\"116\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">(périmètre de la base)</text>\n      <text x=\"208\" y=\"107\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\" font-style=\"italic\">h</text>\n      <text x=\"115\" y=\"216\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Patron du cylindre</text>\n    </svg>\n  </div>\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 230 222\" width=\"230\" height=\"222\" style=\"max-width:230px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Patron d'un cône : un secteur de disque de rayon g dont l'arc mesure 2 pi r, et un disque de rayon r.\">\n      <path d=\"M 115 34 L 48.43 12.37 A 70 70 0 1 0 181.57 12.37 Z\" fill=\"rgba(37, 99, 235, 0.15)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.8\" stroke-linejoin=\"round\" />\n      <circle cx=\"115\" cy=\"146\" r=\"42\" fill=\"rgba(16, 185, 129, 0.18)\" stroke=\"#059669\" stroke-width=\"1.8\" />\n      <line x1=\"115\" y1=\"146\" x2=\"157\" y2=\"146\" stroke=\"#059669\" stroke-width=\"1.6\" />\n      <circle cx=\"115\" cy=\"146\" r=\"2.5\" fill=\"#059669\" />\n      <circle cx=\"115\" cy=\"34\" r=\"2.5\" fill=\"var(--primary, #2563eb)\" />\n      <text x=\"136\" y=\"141\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#059669\" font-style=\"italic\">r</text>\n      <text x=\"115\" y=\"27\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">S</text>\n      <text x=\"152\" y=\"18\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\" font-style=\"italic\">g</text>\n      <text x=\"115\" y=\"74\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">arc de longueur</text>\n      <text x=\"115\" y=\"90\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">2πr</text>\n      <text x=\"115\" y=\"216\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Patron du cône</text>\n    </svg>\n  </div>\n</div>\n\nUne **vue** d'un solide est le dessin de ce que l'on voit lorsqu'on le regarde bien en face, dans une direction donnée : **de face**, **de dessus** ou **de côté**.\n• Cylindre posé sur une base : de face, un **rectangle** de largeur $2r$ et de hauteur $h$ ; de dessus, un **disque** de rayon $r$.\n• Cône posé sur sa base : de face, un **triangle isocèle** de base $2r$ et de hauteur $h$ ; de dessus, un **disque** de rayon $r$ (son centre marque le sommet).\n• Pyramide régulière à base carrée posée sur sa base, regardée en face d'un côté de la base : un **triangle isocèle** ; de dessus, un **carré** avec ses deux diagonales (les arêtes latérales).\n• Pavé droit : un **rectangle** dans chaque direction. Boule : un **disque** de même rayon dans toutes les directions.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 320 130\" width=\"320\" height=\"130\" style=\"max-width:320px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un cône posé sur sa base, sa vue de face (un triangle isocèle) et sa vue de dessus (un disque avec son centre).\">\n    <path d=\"M 50 14 L 14 92 A 36 10 0 0 0 86 92 Z\" fill=\"rgba(37, 99, 235, 0.15)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.8\" stroke-linejoin=\"round\" />\n    <path d=\"M 14 92 A 36 10 0 0 1 86 92\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" />\n    <polygon points=\"125,92 197,92 161,14\" fill=\"rgba(37, 99, 235, 0.15)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.8\" stroke-linejoin=\"round\" />\n    <circle cx=\"272\" cy=\"56\" r=\"36\" fill=\"rgba(16, 185, 129, 0.18)\" stroke=\"#059669\" stroke-width=\"1.8\" />\n    <circle cx=\"272\" cy=\"56\" r=\"2.5\" fill=\"#059669\" />\n    <text x=\"50\" y=\"122\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Cône</text>\n    <text x=\"161\" y=\"122\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Vue de face</text>\n    <text x=\"272\" y=\"122\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Vue de dessus</text>\n  </svg>\n</div>"
      },
      {
        "title": "À retenir pour le brevet",
        "content": "• Pavé : section parallèle à une face $\\to$ rectangle identique à la face ; parallèle à une arête $\\to$ rectangle.\n• Cylindre : perpendiculaire à l'axe $\\to$ disque de même rayon ; parallèle à l'axe $\\to$ rectangle.\n• Pyramide, cône coupés parallèlement à la base : réduction de rapport $k = \\dfrac{h'}{h}$ (aires $\\times k^2$, volumes $\\times k^3$).\n• Volumes : prisme et cylindre $\\mathcal{B} \\times h$ ; pyramide et cône $\\dfrac{\\mathcal{B} \\times h}{3}$ ; boule $\\dfrac{4}{3}\\pi R^3$.\n• Patrons : cylindre $\\to$ rectangle de côtés $h$ et $2\\pi r$, et deux disques ; cône $\\to$ disque et secteur dont l'arc mesure $2\\pi r$.\n• Vues d'un cylindre posé sur une base : de face, un rectangle ; de dessus, un disque. Vues d'un cône posé sur sa base : de face, un triangle isocèle ; de dessus, un disque.\n\n**Automatismes** :\n• Vue de dessus d'un cône posé sur sa base ? $\\to$ un disque.\n• Longueur du rectangle du patron d'un cylindre de rayon $r$ ? $\\to$ $2\\pi r$.\n• Volume d'un cylindre de rayon $1$ et de hauteur $3$ ? $\\to$ $3\\pi$.\n• Cône coupé au tiers de sa hauteur depuis le sommet ($k = \\dfrac{1}{3}$) : volume du petit cône ? $\\to$ $\\dfrac{1}{27}$ du grand.\n• $1$ m³ $=$ ? L $\\to$ $1\\,000$ L."
      }
    ],
    "methods": [
      {
        "title": "Modèle de rédaction (brevet) : Calculer le volume d'un cône tronqué (tronc de cône)",
        "example": "Un cône de révolution de sommet $S$, de hauteur $h = 12\\text{ cm}$ et de rayon de base $R = 4\\text{ cm}$ est coupé à mi-hauteur ($h' = 6\\text{ cm}$) par un plan parallèle à la base. Calculer la valeur exacte puis arrondie au $\\text{cm}^3$ près du volume du tronc de cône restant.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 340 210\" width=\"340\" height=\"210\" style=\"max-width:300px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"45\" y1=\"25\" x2=\"45\" y2=\"165\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" />\n    <line x1=\"40\" y1=\"25\" x2=\"50\" y2=\"25\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" />\n    <line x1=\"40\" y1=\"95\" x2=\"50\" y2=\"95\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" />\n    <line x1=\"40\" y1=\"165\" x2=\"50\" y2=\"165\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" />\n    <text x=\"35\" y=\"63\" text-anchor=\"end\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">h' = 6 cm</text>\n    <text x=\"35\" y=\"135\" text-anchor=\"end\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">h = 12 cm</text>\n    <path d=\"M 125 95 L 95 165 A 60 15 0 0 0 215 165 L 185 95 A 30 8 0 0 1 125 95\" fill=\"rgba(16, 185, 129, 0.2)\" stroke=\"#10b981\" stroke-width=\"2\" />\n    <path d=\"M 95 165 A 60 15 0 0 1 215 165\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <path d=\"M 95 165 A 60 15 0 0 0 215 165\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n    <line x1=\"155\" y1=\"165\" x2=\"215\" y2=\"165\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.8\" />\n    <circle cx=\"155\" cy=\"165\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n    <circle cx=\"215\" cy=\"165\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n    <ellipse cx=\"155\" cy=\"95\" rx=\"30\" ry=\"8\" fill=\"rgba(37, 99, 235, 0.25)\" stroke=\"#2563eb\" stroke-width=\"2\" />\n    <line x1=\"155\" y1=\"95\" x2=\"185\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.8\" />\n    <circle cx=\"155\" cy=\"95\" r=\"2.5\" fill=\"#2563eb\" />\n    <circle cx=\"185\" cy=\"95\" r=\"2.5\" fill=\"#2563eb\" />\n    <line x1=\"155\" y1=\"25\" x2=\"125\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.8\" />\n    <line x1=\"155\" y1=\"25\" x2=\"185\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.8\" />\n    <circle cx=\"155\" cy=\"25\" r=\"3.5\" fill=\"var(--text-main, #334155)\" />\n    <text x=\"155\" y=\"18\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">S</text>\n    <g class=\"geo-pill\">\n      <rect x=\"198\" y=\"84\" width=\"68\" height=\"19\" rx=\"4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"#2563eb\" stroke-width=\"1.2\" />\n      <text x=\"232\" y=\"97\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#2563eb\">r' = 2 cm</text>\n    </g>\n    <g class=\"geo-pill\">\n      <rect x=\"226\" y=\"154\" width=\"72\" height=\"19\" rx=\"4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.2\" />\n      <text x=\"262\" y=\"167\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">R = 4 cm</text>\n    </g>\n    <g class=\"geo-pill\">\n      <rect x=\"190\" y=\"38\" width=\"135\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.2\" />\n      <text x=\"257\" y=\"52\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">V(petit) = 8π cm³</text>\n    </g>\n    <g class=\"geo-pill\">\n      <rect x=\"190\" y=\"120\" width=\"135\" height=\"20\" rx=\"4\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.2\" />\n      <text x=\"257\" y=\"134\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">V(tronc) = 56π cm³</text>\n    </g>\n  </svg>\n</div>",
        "steps": [
          "**1. Calculer le coefficient de réduction $k$** :\nLe plan coupe le cône parallèlement à la base, donc le petit cône est une réduction du grand cône de rapport :\n$$k = \\frac{h'}{h} = \\frac{6}{12} = 0{,}5 = \\frac{1}{2}$$",
          "**2. Calculer le volume du grand cône initial** :\n$$V_{\\text{grand}} = \\frac{1}{3} \\times \\pi \\times R^2 \\times h = \\frac{1}{3} \\times \\pi \\times 4^2 \\times 12 = 64\\pi \\approx 201{,}1\\text{ cm}^3$$",
          "**3. Calculer le volume du petit cône sommital** :\nDans un agrandissement/réduction de rapport $k$, les volumes sont multipliés par $k^3$ :\n$$V_{\\text{petit}} = k^3 \\times V_{\\text{grand}} = 0{,}5^3 \\times 64\\pi = \\frac{1}{8} \\times 64\\pi = 8\\pi \\approx 25{,}1\\text{ cm}^3$$",
          "**4. En déduire le volume du tronc de cône par soustraction** :\n$$V_{\\text{tronc}} = V_{\\text{grand}} - V_{\\text{petit}} = 64\\pi - 8\\pi = 56\\pi\\text{ cm}^3$$\nSoit environ **$176\\text{ cm}^3$** au $\\text{cm}^3$ près."
        ]
      },
      {
        "title": "Modèle de rédaction (brevet) : Volume d'un solide composé",
        "example": "Un silo est formé d'un cylindre de rayon $2$ m et de hauteur $5$ m, surmonté d'un cône de même base et de hauteur $1{,}5$ m. Calculer son volume (valeur exacte, puis arrondi au m³).",
        "steps": [
          "**1. Cylindre** : $V_1 = \\pi r^2 h = \\pi \\times 2^2 \\times 5 = 20\\pi$ m³.",
          "**2. Cône** : $V_2 = \\dfrac{\\pi r^2 h}{3} = \\dfrac{\\pi \\times 4 \\times 1{,}5}{3} = 2\\pi$ m³.",
          "**3. Total** : $V = 20\\pi + 2\\pi = 22\\pi$ m³ $\\approx 69$ m³.",
          "**4. Interprétation** : $1$ m³ $= 1\\,000$ L, le silo contient environ $69\\,000$ L."
        ]
      },
      {
        "title": "Méthode : Section d'un pavé droit et Pythagore",
        "example": "$ABCDEFGH$ est un pavé droit ($ABCD$ base, $E$ au-dessus de $A$, $G$ au-dessus de $C$) avec $AB = 4$ cm, $BC = 3$ cm et $AE = 10$ cm. On coupe le pavé par le plan passant par $A$, $C$, $G$ et $E$. Quelle est la nature de la section ? Calculer son aire.",
        "steps": [
          "**1. Nature** : le plan contient l'arête $[AE]$ et est parallèle à l'arête $[CG]$ : la section $ACGE$ est un **rectangle** (ses côtés $[AE]$ et $[CG]$ sont verticaux, $[AC]$ et $[EG]$ horizontaux).",
          "**2. Calcul de $AC$** : dans le triangle $ABC$ rectangle en $B$ (face du pavé), d'après le théorème de Pythagore, $AC^2 = 4^2 + 3^2 = 25$, donc $AC = 5$ cm.",
          "**3. Aire** : $\\mathcal{A} = AC \\times AE = 5 \\times 10 = 50$ cm²."
        ]
      },
      {
        "title": "Modèle de rédaction (brevet) : Patron d'un cône de révolution",
        "example": "Un cône de révolution a pour rayon de base $r = 3$ cm et pour hauteur $h = 4$ cm. Déterminer les éléments de son patron : la génératrice $g$, la longueur de l'arc du secteur et l'angle de ce secteur.",
        "steps": [
          "**1. Calculer la génératrice** : la hauteur, le rayon et la génératrice forment un triangle rectangle au centre de la base. D'après le théorème de Pythagore, $g^2 = h^2 + r^2 = 4^2 + 3^2 = 25$, donc $g = 5$ cm.",
          "**2. Calculer la longueur de l'arc** : l'arc s'enroule autour de la base, il mesure donc $2\\pi r = 2 \\times \\pi \\times 3 = 6\\pi \\approx 18{,}8$ cm.",
          "**3. Calculer l'angle du secteur** : le cercle de rayon $g = 5$ cm a pour périmètre $10\\pi$ cm. L'arc en représente $\\dfrac{6\\pi}{10\\pi} = \\dfrac{3}{5}$, donc l'angle vaut $\\dfrac{3}{5} \\times 360^\\circ = 216^\\circ$.",
          "**4. Conclure** : le patron est formé d'un disque de rayon $3$ cm et d'un secteur de disque de rayon $5$ cm et d'angle $216^\\circ$."
        ]
      },
      {
        "title": "Méthode : Décrire les vues d'un solide composé",
        "example": "Un silo est formé d'un cylindre de rayon $2$ m et de hauteur $5$ m, surmonté d'un cône de même base et de hauteur $1{,}5$ m. Décrire sa vue de face et sa vue de dessus, puis calculer l'aire de sa vue de face.",
        "steps": [
          "**1. Vue de face, solide par solide** : le cylindre donne un **rectangle** de largeur $2 \\times 2 = 4$ m et de hauteur $5$ m ; le cône donne un **triangle isocèle** de base $4$ m et de hauteur $1{,}5$ m, posé sur le rectangle.",
          "**2. Vue de dessus** : le cône et le cylindre ont la même base. On voit un **disque** de rayon $2$ m ; son centre marque le sommet du cône.",
          "**3. Aire de la vue de face** : $4 \\times 5 + \\dfrac{4 \\times 1{,}5}{2} = 20 + 3 = 23$ m²."
        ]
      }
    ],
    "traps": [
      "⚠️ Penser que la section d'un cylindre par un plan parallèle à l'axe est un disque : c'est un **rectangle** !",
      "⚠️ Dans le patron d'un cône, le rayon du secteur est la **génératrice** $g$, et non la hauteur $h$ du cône.",
      "⚠️ Dans un tronc de cône, ne pas diviser le volume par 2 sous prétexte que le plan est à mi-hauteur : à mi-hauteur ($k = 0{,}5$), le petit cône occupe $\\frac{1}{8}$ du volume total !",
      "⚠️ Oublier de convertir : $1$ dm³ $= 1$ L, mais $1$ m³ $= 1\\,000$ L et $1$ cm³ $= 1$ mL."
    ],
    "flashcards": [
      {
        "q": "Quelle est la section d'un pavé droit par un plan parallèle à une face ?",
        "a": "C'est un **rectangle** de mêmes dimensions que cette face."
      },
      {
        "q": "Quelle est la section d'un cylindre par un plan perpendiculaire à son axe ?",
        "a": "C'est un **disque** de même rayon que la base."
      },
      {
        "q": "Quelle est la section d'un cylindre par un plan parallèle à son axe ?",
        "a": "C'est un **rectangle**."
      },
      {
        "q": "Quelle est la nature de la section d'un cône par un plan parallèle à sa base ?",
        "a": "C'est un **disque**, réduction du disque de base."
      },
      {
        "q": "Si une pyramide est coupée à mi-hauteur par un plan parallèle à sa base, que vaut le volume de la petite pyramide ?",
        "a": "$\\frac{1}{8}$ du volume initial (car $k = 0{,}5$ et $k^3 = 0{,}125 = \\frac{1}{8}$)."
      },
      {
        "q": "Volume d'un prisme droit de base un triangle d'aire 6 cm² et de hauteur 10 cm ?",
        "a": "$V = \\mathcal{B} \\times h = 6 \\times 10 = 60$ cm³."
      },
      {
        "q": "De quoi est formé le patron d'un cylindre de révolution de rayon $r$ et de hauteur $h$ ?",
        "a": "D'un **rectangle** de côtés $h$ et $2\\pi r$, et de **deux disques** de rayon $r$."
      },
      {
        "q": "Dans le patron d'un cône de révolution, que vaut la longueur de l'arc du secteur ?",
        "a": "Le **périmètre de la base** : $2\\pi r$."
      },
      {
        "q": "Que voit-on quand on regarde de face un cône posé sur sa base ?",
        "a": "Un **triangle isocèle** de base $2r$ et de hauteur $h$."
      }
    ]
  },
  "G6": {
    "title": "G6 : Rotations et Transformations du plan",
    "domain": "Espace et Géométrie",
    "objectives": [
      "Construire l'image d'une figure par une rotation donnée par son centre $O$, son angle et son sens.",
      "Distinguer le sens anti-horaire (sens inverse des aiguilles d'une montre) du sens horaire (sens des aiguilles d'une montre).",
      "Reconnaître qu'une rotation de $180^\\circ$ est une symétrie centrale.",
      "Reconnaître l'effet d'une rotation sur une figure : elle tourne autour du centre, sans se déformer.",
      "Appliquer les propriétés de conservation : longueurs, angles, parallélisme et aires.",
      "Identifier une translation, une symétrie ou une rotation dans une frise, un pavage ou une rosace."
    ],
    "keyPoints": [
      {
        "title": "1. Construire l'image d'une figure par une rotation",
        "content": "Une rotation fait **tourner** une figure autour d'un point, le **centre** $O$, d'un **angle** $\\alpha$ et dans un **sens** donnés (horaire ou anti-horaire), sans la déformer. Pour construire l'image d'une figure, on construit l'image de chacun de ses sommets. Pour placer l'image $M'$ d'un point $M$ distinct de $O$ :\n• On trace $[OM]$, puis, au rapporteur et à partir de $[OM]$, on marque l'angle $\\widehat{MOM'} = \\alpha$ dans le sens demandé.\n• Au compas, on reporte la distance : $OM' = OM$.\n• Le centre $O$ ne bouge pas ; pour un angle strictement compris entre $0^\\circ$ et $360^\\circ$, c'est le seul point dans ce cas.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 300 170\" width=\"300\" height=\"170\" style=\"max-width:280px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M 180 120 A 110 110 0 0 0 125 25\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\" />\n    <path d=\"M 105 120 A 35 35 0 0 0 88 90\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <text x=\"108\" y=\"102\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#f59e0b\">α</text>\n    <line x1=\"70\" y1=\"120\" x2=\"180\" y2=\"120\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" />\n    <line x1=\"70\" y1=\"120\" x2=\"125\" y2=\"25\" stroke=\"#10b981\" stroke-width=\"2\" />\n    <polygon points=\"125,25 131,34 137,28\" fill=\"#10b981\" />\n    <line x1=\"123\" y1=\"116\" x2=\"123\" y2=\"124\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.8\" />\n    <line x1=\"127\" y1=\"116\" x2=\"127\" y2=\"124\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.8\" />\n    <line x1=\"94\" y1=\"71\" x2=\"101\" y2=\"75\" stroke=\"#10b981\" stroke-width=\"1.8\" />\n    <line x1=\"96\" y1=\"67\" x2=\"103\" y2=\"71\" stroke=\"#10b981\" stroke-width=\"1.8\" />\n    <circle cx=\"70\" cy=\"120\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <circle cx=\"180\" cy=\"120\" r=\"3.5\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"125\" cy=\"25\" r=\"3.5\" fill=\"#10b981\" />\n    <text x=\"56\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">O</text>\n    <text x=\"188\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">M</text>\n    <text x=\"125\" y=\"16\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#10b981\">M'</text>\n    <g class=\"geo-pill\">\n      <rect x=\"15\" y=\"45\" width=\"85\" height=\"20\" rx=\"4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" />\n      <text x=\"57\" y=\"59\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">OM' = OM</text>\n    </g>\n    <g class=\"geo-pill\">\n      <rect x=\"175\" y=\"55\" width=\"115\" height=\"20\" rx=\"4\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.2\" />\n      <text x=\"232\" y=\"69\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">Sens anti-horaire</text>\n    </g>\n  </svg>\n</div>"
      },
      {
        "title": "2. Conventions d'orientation",
        "content": "• **Sens anti-horaire** : sens inverse des aiguilles d'une montre.\n• **Sens horaire** : sens des aiguilles d'une montre.\nL'énoncé d'une rotation précise toujours le sens dans lequel on tourne.\n\n<div class=\"geo-figure-wrapper\" style=\"display:flex; justify-content:center; gap:1.5rem; flex-wrap:wrap; margin:1rem 0;\">\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 160 145\" width=\"160\" height=\"145\" style=\"max-width:150px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"80\" cy=\"65\" r=\"45\" fill=\"rgba(16, 185, 129, 0.08)\" stroke=\"#10b981\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\" />\n      <path d=\"M 125 65 A 45 45 0 1 0 80 110\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.5\" />\n      <polygon points=\"90,110 80,103 80,117\" fill=\"#10b981\" />\n      <text x=\"80\" y=\"63\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"24\" font-weight=\"700\" fill=\"#10b981\">+</text>\n      <text x=\"80\" y=\"134\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">Sens anti-horaire</text>\n    </svg>\n  </div>\n  <div style=\"text-align:center;\">\n    <svg class=\"geo-svg-figure\" viewBox=\"0 0 160 145\" width=\"160\" height=\"145\" style=\"max-width:150px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"80\" cy=\"65\" r=\"45\" fill=\"rgba(239, 68, 68, 0.08)\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\" />\n      <path d=\"M 35 65 A 45 45 0 1 1 80 110\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" />\n      <polygon points=\"70,110 80,103 80,117\" fill=\"#ef4444\" />\n      <text x=\"80\" y=\"63\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"26\" font-weight=\"700\" fill=\"#ef4444\">−</text>\n      <text x=\"80\" y=\"134\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">Sens horaire</text>\n    </svg>\n  </div>\n</div>"
      },
      {
        "title": "3. Lien fondamental avec la symétrie centrale",
        "content": "Une rotation d'angle **$180^\\circ$** est exactement une **symétrie centrale** de centre $O$ : $M$, $O$ et $M'$ sont alignés, et $O$ est le milieu de $[MM']$.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 340 160\" width=\"340\" height=\"160\" style=\"max-width:320px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M 60 75 A 110 65 0 0 1 280 115\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\" />\n    <polygon points=\"175,20 182,14 182,26\" fill=\"#f59e0b\" />\n    <text x=\"170\" y=\"38\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#f59e0b\">Demi-tour : 180°</text>\n    <line x1=\"60\" y1=\"45\" x2=\"280\" y2=\"115\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"90\" y1=\"75\" x2=\"250\" y2=\"85\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"40\" y1=\"75\" x2=\"300\" y2=\"85\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <polygon points=\"60,45 90,75 40,75\" fill=\"rgba(37, 99, 235, 0.15)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <circle cx=\"60\" cy=\"45\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"90\" cy=\"75\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"40\" cy=\"75\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <text x=\"58\" y=\"36\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">A</text>\n    <text x=\"96\" y=\"82\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">B</text>\n    <text x=\"28\" y=\"82\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">C</text>\n    <polygon points=\"280,115 250,85 300,85\" fill=\"rgba(16, 185, 129, 0.15)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <circle cx=\"280\" cy=\"115\" r=\"3\" fill=\"#10b981\" />\n    <circle cx=\"250\" cy=\"85\" r=\"3\" fill=\"#10b981\" />\n    <circle cx=\"300\" cy=\"85\" r=\"3\" fill=\"#10b981\" />\n    <text x=\"282\" y=\"130\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">A'</text>\n    <text x=\"238\" y=\"83\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">B'</text>\n    <text x=\"306\" y=\"83\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">C'</text>\n    <circle cx=\"170\" cy=\"80\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <text x=\"170\" y=\"98\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">O</text>\n    <text x=\"170\" y=\"152\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"var(--text-muted, #64748b)\">Rotation d'angle 180° = Symétrie centrale de centre O</text>\n  </svg>\n</div>"
      },
      {
        "title": "4. Propriétés de conservation",
        "content": "Une rotation déplace la figure sans la déformer. Elle conserve :\n• Les longueurs ($M'N' = MN$)\n• La mesure des angles géométriques\n• Les aires et périmètres (les figures sont superposables)\n• L'alignement et le parallélisme.\n\n**Pour aller plus loin : enchaîner deux rotations de même centre.** Appliquer deux rotations de même centre $O$ l'une après l'autre revient à appliquer une seule rotation de centre $O$. On compte positivement les angles dans le sens anti-horaire, négativement dans le sens horaire, et on les additionne ; un tour complet de $360^\\circ$ ramène au point de départ.\n*Exemple* : $100^\\circ$ dans le sens anti-horaire, puis $130^\\circ$ dans le sens horaire : $100 - 130 = -30$. Cela revient à une rotation de $30^\\circ$ dans le sens horaire, ou de $360^\\circ - 30^\\circ = 330^\\circ$ dans le sens anti-horaire."
      },
      {
        "title": "5. Frises, pavages et rosaces",
        "content": "Une **frise** est obtenue en répétant un motif le long d'une bande. Un **pavage** recouvre le plan avec une même pièce, sans trou ni chevauchement. Une **rosace** est obtenue en faisant tourner un motif autour d'un centre.\n\nPour **identifier une transformation**, on compare une figure et son image :\n• même orientation, figure simplement déplacée : **translation** ;\n• figure retournée, comme dans un miroir : **symétrie axiale** (l'axe est la médiatrice du segment qui joint deux points correspondants) ;\n• figure qui a tourné : **rotation** ; si elle est tête en bas, c'est un demi-tour, donc une symétrie centrale ;\n• figure agrandie ou réduite : **homothétie**.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 320 208\" style=\"max-width:340px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Trois frises obtenues par translation, par symétrie axiale et par demi-tour\">\n<text x=\"16\" y=\"16\" text-anchor=\"start\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Translation (motif glissé)</text><polygon points=\"23.2,56.4 28.6,56.4 28.6,40.2 46.6,34.8 23.2,27.6\" fill=\"rgba(37, 99, 235, 0.5)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"59.2,56.4 64.6,56.4 64.6,40.2 82.6,34.8 59.2,27.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"95.2,56.4 100.6,56.4 100.6,40.2 118.6,34.8 95.2,27.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"131.2,56.4 136.6,56.4 136.6,40.2 154.6,34.8 131.2,27.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"167.2,56.4 172.6,56.4 172.6,40.2 190.6,34.8 167.2,27.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"203.2,56.4 208.6,56.4 208.6,40.2 226.6,34.8 203.2,27.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"239.2,56.4 244.6,56.4 244.6,40.2 262.6,34.8 239.2,27.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"275.2,56.4 280.6,56.4 280.6,40.2 298.6,34.8 275.2,27.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><line x1=\"16\" y1=\"21\" x2=\"304\" y2=\"21\" stroke=\"#94a3b8\" stroke-width=\"1\" /><line x1=\"16\" y1=\"63\" x2=\"304\" y2=\"63\" stroke=\"#94a3b8\" stroke-width=\"1\" /><text x=\"16\" y=\"84\" text-anchor=\"start\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Symétrie axiale (motif retourné, un sur deux)</text><polygon points=\"23.2,124.4 28.6,124.4 28.6,108.2 46.6,102.8 23.2,95.6\" fill=\"rgba(37, 99, 235, 0.5)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"80.8,124.4 75.4,124.4 75.4,108.2 57.4,102.8 80.8,95.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"95.2,124.4 100.6,124.4 100.6,108.2 118.6,102.8 95.2,95.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"152.8,124.4 147.4,124.4 147.4,108.2 129.4,102.8 152.8,95.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"167.2,124.4 172.6,124.4 172.6,108.2 190.6,102.8 167.2,95.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"224.8,124.4 219.4,124.4 219.4,108.2 201.4,102.8 224.8,95.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"239.2,124.4 244.6,124.4 244.6,108.2 262.6,102.8 239.2,95.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"296.8,124.4 291.4,124.4 291.4,108.2 273.4,102.8 296.8,95.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><line x1=\"16\" y1=\"89\" x2=\"304\" y2=\"89\" stroke=\"#94a3b8\" stroke-width=\"1\" /><line x1=\"16\" y1=\"131\" x2=\"304\" y2=\"131\" stroke=\"#94a3b8\" stroke-width=\"1\" /><text x=\"16\" y=\"152\" text-anchor=\"start\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Demi-tour (motif tête en bas, un sur deux)</text><polygon points=\"23.2,192.4 28.6,192.4 28.6,176.2 46.6,170.8 23.2,163.6\" fill=\"rgba(37, 99, 235, 0.5)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"80.8,163.6 75.4,163.6 75.4,179.8 57.4,185.2 80.8,192.4\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"95.2,192.4 100.6,192.4 100.6,176.2 118.6,170.8 95.2,163.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"152.8,163.6 147.4,163.6 147.4,179.8 129.4,185.2 152.8,192.4\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"167.2,192.4 172.6,192.4 172.6,176.2 190.6,170.8 167.2,163.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"224.8,163.6 219.4,163.6 219.4,179.8 201.4,185.2 224.8,192.4\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"239.2,192.4 244.6,192.4 244.6,176.2 262.6,170.8 239.2,163.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"296.8,163.6 291.4,163.6 291.4,179.8 273.4,185.2 296.8,192.4\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><line x1=\"16\" y1=\"157\" x2=\"304\" y2=\"157\" stroke=\"#94a3b8\" stroke-width=\"1\" /><line x1=\"16\" y1=\"199\" x2=\"304\" y2=\"199\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n</svg>\n</div>\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 390 192\" style=\"max-width:420px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un pavage de carreaux et une rosace de huit motifs\">\n<polygon points=\"50,90 90,90 90,50 50,50\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"58,86 66,86 66,70 82,70 82,54 58,54\" fill=\"rgba(37, 99, 235, 0.5)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"50,90 50,50 10,50 10,90\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"46,82 46,74 30,74 30,58 14,58 14,82\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"50,90 10,90 10,130 50,130\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"42,94 34,94 34,110 18,110 18,126 42,126\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"50,90 50,130 90,130 90,90\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"54,98 54,106 70,106 70,122 86,122 86,98\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"130,90 170,90 170,50 130,50\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"138,86 146,86 146,70 162,70 162,54 138,54\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"130,90 130,50 90,50 90,90\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"126,82 126,74 110,74 110,58 94,58 94,82\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"130,90 90,90 90,130 130,130\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"122,94 114,94 114,110 98,110 98,126 122,126\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"130,90 130,130 170,130 170,90\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"134,98 134,106 150,106 150,122 166,122 166,98\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><text x=\"90\" y=\"34\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Pavage</text><text x=\"90\" y=\"156\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">sans trou ni chevauchement</text><polygon points=\"294.2,95 302,43 275.2,61.6 284.3,81\" fill=\"rgba(37, 99, 235, 0.5)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"281,97 249.7,54.7 243.9,86.9 264.1,94.1\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"273,107.8 221,100 239.6,126.8 259,117.7\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"275,121 232.7,152.3 264.9,158.1 272.1,137.9\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"285.8,129 278,181 304.8,162.4 295.7,143\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"299,127 330.3,169.3 336.1,137.1 315.9,129.9\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"307,116.2 359,124 340.4,97.2 321,106.3\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><polygon points=\"305,103 347.3,71.7 315.1,65.9 307.9,86.1\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"290\" cy=\"112\" r=\"3\" fill=\"#b91c1c\" /><text x=\"302\" y=\"116\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">O</text><text x=\"290\" y=\"20\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">Rosace de 8 motifs</text>\n</svg>\n</div>\n\nDans une rosace de $n$ motifs identiques régulièrement répartis, la rotation de centre $O$ qui envoie un motif sur le suivant a pour angle $\\dfrac{360^\\circ}{n}$."
      },
      {
        "title": "À retenir pour le brevet",
        "content": "• Pour placer l'image $M'$ de $M$ par la rotation de centre $O$ et d'angle $\\alpha$ (avec un sens) : au rapporteur $\\widehat{MOM'} = \\alpha$, au compas $OM' = OM$.\n• Sens anti-horaire = sens inverse des aiguilles d'une montre.\n• Rotation de $180^\\circ$ = symétrie centrale.\n• Conserve longueurs, angles, aires, alignement, parallélisme.\n• Polygone régulier à $n$ côtés : la rotation de centre le centre du polygone et d'angle $\\dfrac{360^\\circ}{n}$ envoie chaque sommet sur le suivant.\n• Dans une frise ou un pavage : même orientation = translation ; effet miroir = symétrie axiale ; figure qui a tourné = rotation.\n• Rosace de $n$ motifs identiques : la rotation qui envoie un motif sur le suivant a pour angle $\\dfrac{360^\\circ}{n}$.\n\n**Automatismes** :\n• Angle au centre d'un octogone régulier ? $\\to$ $45^\\circ$.\n• Image d'un point par une rotation de $360^\\circ$ ? $\\to$ le point lui-même.\n• Une rotation peut-elle changer la longueur d'un segment ? $\\to$ non.\n• Angle de la rotation qui envoie un motif sur le suivant dans une rosace de $10$ motifs ? $\\to$ $36^\\circ$."
      }
    ],
    "methods": [
      {
        "title": "Modèle de rédaction (brevet) : Construire l'image d'une figure par une rotation",
        "example": "Sur la figure ci-dessous, construire l'image $A'B'C'$ du triangle $ABC$ par la rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 340 215\" width=\"340\" height=\"215\" style=\"max-width:310px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <path d=\"M 180 160 A 70 70 0 0 0 110 90\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <path d=\"M 180 110 A 86 86 0 0 0 60 90\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <path d=\"M 210 120 A 108 108 0 0 0 70 60\" fill=\"none\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"110\" y1=\"160\" x2=\"180\" y2=\"160\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"110\" y1=\"160\" x2=\"110\" y2=\"90\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <path d=\"M 110 148 L 122 148 L 122 160\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.5\" />\n    <text x=\"130\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#f59e0b\">90°</text>\n    <polygon points=\"180,160 210,120 180,110\" fill=\"rgba(37, 99, 235, 0.15)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <circle cx=\"180\" cy=\"160\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"210\" cy=\"120\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"180\" cy=\"110\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <text x=\"190\" y=\"167\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">A</text>\n    <text x=\"218\" y=\"125\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">B</text>\n    <text x=\"180\" y=\"102\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">C</text>\n    <polygon points=\"110,90 70,60 60,90\" fill=\"rgba(16, 185, 129, 0.15)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <circle cx=\"110\" cy=\"90\" r=\"3\" fill=\"#10b981\" />\n    <circle cx=\"70\" cy=\"60\" r=\"3\" fill=\"#10b981\" />\n    <circle cx=\"60\" cy=\"90\" r=\"3\" fill=\"#10b981\" />\n    <text x=\"110\" y=\"82\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#10b981\">A'</text>\n    <text x=\"68\" y=\"52\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#10b981\">B'</text>\n    <text x=\"48\" y=\"97\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#10b981\">C'</text>\n    <circle cx=\"110\" cy=\"160\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <text x=\"96\" y=\"168\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">O</text>\n    <g class=\"geo-pill\">\n      <rect x=\"180\" y=\"40\" width=\"145\" height=\"20\" rx=\"4\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.2\" />\n      <text x=\"252\" y=\"54\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">Rotation (O ; 90° ; sens anti-horaire)</text>\n    </g>\n  </svg>\n</div>",
        "steps": [
          "**1. Construire l'image de chaque sommet indépendamment** :\nPour chaque sommet du triangle initial ($A$, $B$ et $C$), on applique la règle de rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire.",
          "**2. Tracer les demi-droites au rapporteur (ou à l'équerre pour 90°)** :\n• Aligner la base du rapporteur sur $[OA]$ et marquer un angle de $90^\\circ$ vers le haut (sens anti-horaire).\n• Répéter pour $[OB]$ et $[OC]$.",
          "**3. Reporter les longueurs au compas** :\nPiquer le compas en $O$, prendre l'écartement jusqu'à $A$ et tracer un arc de cercle pour placer $A'$ tel que $OA' = OA$.\nFaire de même pour $B'$ ($OB' = OB$) et $C'$ ($OC' = OC$).",
          "**4. Tracer la figure image** :\nRelier les points $A', B', C'$ à la règle. Le triangle $A'B'C'$ est exactement superposable au triangle $ABC$ (conservation des longueurs et des aires)."
        ]
      },
      {
        "title": "Modèle de rédaction (brevet) : Identifier une rotation dans un polygone régulier",
        "example": "On considère un hexagone régulier $ABCDEF$ de centre $O$ orienté dans le sens des aiguilles d'une montre ($A \\to B \\to C \\to D \\to E \\to F$). Déterminer l'image du triangle $OAB$ par la rotation de centre $O$, d'angle $120^\\circ$ dans le sens horaire.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 300 200\" width=\"300\" height=\"200\" style=\"max-width:280px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"140\" y1=\"100\" x2=\"140\" y2=\"30\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"140\" y1=\"100\" x2=\"201\" y2=\"65\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"140\" y1=\"100\" x2=\"201\" y2=\"135\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"140\" y1=\"100\" x2=\"140\" y2=\"170\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"140\" y1=\"100\" x2=\"79\" y2=\"135\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <line x1=\"140\" y1=\"100\" x2=\"79\" y2=\"65\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />\n    <polygon points=\"140,100 140,30 201,65\" fill=\"rgba(37, 99, 235, 0.2)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <polygon points=\"140,100 201,135 140,170\" fill=\"rgba(16, 185, 129, 0.25)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <polygon points=\"140,30 201,65 201,135 140,170 79,135 79,65\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <path d=\"M 140 55 A 45 45 0 0 1 179 122\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <polygon points=\"179,122 173,115 182,113\" fill=\"#f59e0b\" />\n    <text x=\"180\" y=\"90\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#f59e0b\">+120°</text>\n    <circle cx=\"140\" cy=\"30\" r=\"3.5\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"201\" cy=\"65\" r=\"3.5\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"201\" cy=\"135\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"140\" cy=\"170\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"79\" cy=\"135\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n    <circle cx=\"79\" cy=\"65\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n    <circle cx=\"140\" cy=\"100\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <text x=\"140\" y=\"20\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">A</text>\n    <text x=\"214\" y=\"68\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">B</text>\n    <text x=\"214\" y=\"142\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#10b981\">C</text>\n    <text x=\"140\" y=\"186\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#10b981\">D</text>\n    <text x=\"66\" y=\"142\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">E</text>\n    <text x=\"66\" y=\"68\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">F</text>\n    <text x=\"127\" y=\"105\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">O</text>\n  </svg>\n</div>",
        "steps": [
          "**1. Calculer l'angle au centre entre deux sommets consécutifs** :\nUn tour complet mesure $360^\\circ$. L'hexagone régulier comporte 6 côtés égaux, donc l'angle au centre entre deux sommets voisins vaut :\n$$\\alpha = \\frac{360^\\circ}{6} = 60^\\circ$$",
          "**2. Déterminer le nombre de crans de rotation** :\nL'angle de rotation est de $120^\\circ$, ce qui correspond à :\n$$\\frac{120^\\circ}{60^\\circ} = 2\\text{ crans de sommets}$$",
          "**3. Appliquer le sens de rotation (horaire)** :\nEn partant de $A$ et $B$ et en tournant de 2 crans dans le sens des aiguilles d'une montre (sens horaire) :\n• Le sommet $A$ a pour image $C$.\n• Le sommet $B$ a pour image $D$.\n• Le centre $O$ a pour image lui-même.",
          "**4. Conclure** :\nL'image du triangle $OAB$ par cette rotation est le triangle **$OCD$**."
        ]
      },
      {
        "title": "Modèle de rédaction (brevet) : Identifier les transformations dans une frise ou un pavage",
        "example": "Sur ce pavage, les carreaux $1$, $2$, $3$ et $4$ se touchent au point $O$. Quelle transformation permet de passer :\na) du carreau $1$ au carreau $2$ ?\nb) du carreau $1$ au carreau $3$ ?\nc) du carreau $1$ au carreau $5$ ?\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n<svg class=\"geo-svg-figure\" viewBox=\"0 0 228 124\" style=\"max-width:300px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pavage de huit carreaux numérotés ; les carreaux 1 à 4 entourent le point O\">\n<polygon points=\"62,62 114,62 114,10 62,10\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"72.4,56.8 82.8,56.8 82.8,36 103.6,36 103.6,15.2 72.4,15.2\" fill=\"rgba(37, 99, 235, 0.5)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"104.6\" cy=\"52.6\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"104.6\" y=\"56.6\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">1</text><polygon points=\"62,62 62,10 10,10 10,62\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"56.8,51.6 56.8,41.2 36,41.2 36,20.4 15.2,20.4 15.2,51.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"52.6\" cy=\"19.4\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"52.6\" y=\"23.4\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">2</text><polygon points=\"62,62 10,62 10,114 62,114\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"51.6,67.2 41.2,67.2 41.2,88 20.4,88 20.4,108.8 51.6,108.8\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"19.4\" cy=\"71.4\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"19.4\" y=\"75.4\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">3</text><polygon points=\"62,62 62,114 114,114 114,62\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"67.2,72.4 67.2,82.8 88,82.8 88,103.6 108.8,103.6 108.8,72.4\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"71.4\" cy=\"104.6\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"71.4\" y=\"108.6\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">4</text><polygon points=\"166,62 218,62 218,10 166,10\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"176.4,56.8 186.8,56.8 186.8,36 207.6,36 207.6,15.2 176.4,15.2\" fill=\"rgba(16, 185, 129, 0.55)\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"208.6\" cy=\"52.6\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"208.6\" y=\"56.6\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">5</text><polygon points=\"166,62 166,10 114,10 114,62\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"160.8,51.6 160.8,41.2 140,41.2 140,20.4 119.2,20.4 119.2,51.6\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"156.6\" cy=\"19.4\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"156.6\" y=\"23.4\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">6</text><polygon points=\"166,62 114,62 114,114 166,114\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"155.6,67.2 145.2,67.2 145.2,88 124.4,88 124.4,108.8 155.6,108.8\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"123.4\" cy=\"71.4\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"123.4\" y=\"75.4\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">7</text><polygon points=\"166,62 166,114 218,114 218,62\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-linejoin=\"round\" /><polygon points=\"171.2,72.4 171.2,82.8 192,82.8 192,103.6 212.8,103.6 212.8,72.4\" fill=\"rgba(100, 116, 139, 0.25)\" stroke=\"var(--text-main, #0f172a)\" stroke-width=\"1.4\" stroke-linejoin=\"round\" /><circle cx=\"175.4\" cy=\"104.6\" r=\"9\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1\" /><text x=\"175.4\" y=\"108.6\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">8</text><circle cx=\"62\" cy=\"62\" r=\"9\" fill=\"#ffffff\" stroke=\"#b91c1c\" stroke-width=\"1.4\" /><text x=\"62\" y=\"66.3\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">O</text>\n</svg>\n</div>",
        "steps": [
          "**1. Comparer l'orientation des deux carreaux** :\nOn regarde si le motif est simplement déplacé, s'il est retourné (effet miroir) ou s'il a tourné.",
          "**2. Du carreau 1 au carreau 2** :\nLe motif a tourné d'un quart de tour autour de $O$, sans effet miroir, dans le sens inverse des aiguilles d'une montre. C'est la rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire.",
          "**3. Du carreau 1 au carreau 3** :\nLe motif est tête en bas et $O$ est au milieu des deux carreaux. C'est la rotation de centre $O$ et d'angle $180^\\circ$, autrement dit la symétrie de centre $O$.",
          "**4. Du carreau 1 au carreau 5** :\nLe motif a la même orientation : il a simplement glissé de deux carreaux vers la droite. C'est une translation.",
          "**5. Rédiger** :\nOn nomme toujours la transformation et ses éléments : « Le carreau $2$ est l'image du carreau $1$ par la rotation de centre $O$ et d'angle $90^\\circ$ dans le sens anti-horaire. »"
        ]
      }
    ],
    "traps": [
      "⚠️ Tourner dans le mauvais sens : toujours vérifier s'il s'agit du sens horaire ou anti-horaire !",
      "⚠️ Oublier de reporter la distance au compas : $OM'$ doit impérativement être égal à $OM$.",
      "⚠️ Utiliser le rapporteur sans partir du centre : l'angle $\\widehat{MOM'}$ a pour sommet le centre $O$ de la rotation.",
      "⚠️ Dans une frise, confondre symétrie axiale et demi-tour : le motif retourné comme dans un miroir vient d'une symétrie axiale, le motif tête en bas sans effet miroir vient d'un demi-tour."
    ],
    "flashcards": [
      {
        "q": "Quels sont les trois éléments qui définissent une rotation ?",
        "a": "Un **centre**, un **angle** et un **sens de rotation** (horaire ou anti-horaire)."
      },
      {
        "q": "À quoi correspond une rotation d'angle 180° ?",
        "a": "À une **symétrie centrale**."
      },
      {
        "q": "Une rotation se fait « dans le sens anti-horaire ». Dans quel sens tourne-t-on ?",
        "a": "Dans le sens **inverse des aiguilles d'une montre** (le sens horaire est celui des aiguilles d'une montre)."
      },
      {
        "q": "Pour une rotation de centre $O$ et d'angle strictement compris entre $0^\\circ$ et $360^\\circ$, quel est le seul point invariable ?",
        "a": "Le **centre O** lui-même (son image est lui-même)."
      },
      {
        "q": "Une rotation modifie-t-elle l'aire d'une figure ?",
        "a": "**Non**, la rotation conserve rigoureusement les aires et les longueurs (la figure est simplement déplacée, sans être déformée)."
      },
      {
        "q": "Dans un pentagone régulier de centre $O$, quel est l'angle de la rotation de centre $O$ qui envoie chaque sommet sur le suivant ?",
        "a": "$\\dfrac{360^\\circ}{5} = 72^\\circ$."
      },
      {
        "q": "Dans une frise, deux motifs ont la même taille et la même orientation. Quelle transformation permet de passer de l'un à l'autre ?",
        "a": "Une **translation**."
      },
      {
        "q": "Comment reconnaître une symétrie axiale dans une frise ou un pavage ?",
        "a": "Le motif est **retourné**, comme dans un miroir. L'axe est la médiatrice du segment qui joint deux points correspondants."
      },
      {
        "q": "Une rosace compte $n$ motifs identiques régulièrement répartis. Quel est l'angle de la rotation qui envoie un motif sur le suivant ?",
        "a": "$\\dfrac{360^\\circ}{n}$."
      }
    ]
  },
  "G7": {
    "title": "G7 : Triangles semblables",
    "domain": "Espace et Géométrie",
    "objectives": [
      "Définir des triangles semblables comme ayant des angles deux à deux de même mesure.",
      "Connaître la propriété équivalente : longueurs des côtés deux à deux proportionnelles.",
      "Démontrer que deux triangles sont semblables à partir de deux paires d'angles égaux.",
      "Associer sommets homologues et côtés homologues pour écrire les égalités de rapports.",
      "Calculer des longueurs inconnues à l'aide du coefficient d'agrandissement ou de réduction."
    ],
    "keyPoints": [
      {
        "title": "1. Définition des triangles semblables",
        "content": "Deux triangles sont dits **semblables** s'ils ont des **angles deux à deux de même mesure**.\n*Propriété essentielle* : Comme la somme des angles d'un triangle vaut $180^\\circ$, il suffit que deux triangles aient **deux paires d'angles de même mesure** pour qu'ils soient semblables !\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 340 185\" width=\"340\" height=\"185\" style=\"max-width:320px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"35,140 105,140 84,82\" fill=\"rgba(37, 99, 235, 0.08)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <path d=\"M 53 140 A 18 18 0 0 0 46 126\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <text x=\"56\" y=\"133\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">50°</text>\n    <path d=\"M 89 140 A 16 16 0 0 1 100 125\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" />\n    <text x=\"82\" y=\"132\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">70°</text>\n    <path d=\"M 75 97 A 18 18 0 0 0 88 98\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" />\n    <text x=\"84\" y=\"112\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">60°</text>\n    <circle cx=\"35\" cy=\"140\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"105\" cy=\"140\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"84\" cy=\"82\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <text x=\"23\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">A</text>\n    <text x=\"112\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">B</text>\n    <text x=\"84\" y=\"73\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">C</text>\n    <polygon points=\"175,140 270,140 241,62\" fill=\"rgba(16, 185, 129, 0.08)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <path d=\"M 199 140 A 24 24 0 0 0 190 121\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <text x=\"203\" y=\"131\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#f59e0b\">50°</text>\n    <path d=\"M 248 140 A 22 22 0 0 1 263 120\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" />\n    <text x=\"240\" y=\"129\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">70°</text>\n    <path d=\"M 230 83 A 24 24 0 0 0 247 84\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" />\n    <text x=\"241\" y=\"103\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">60°</text>\n    <circle cx=\"175\" cy=\"140\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"270\" cy=\"140\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"241\" cy=\"62\" r=\"3.5\" fill=\"#10b981\" />\n    <text x=\"162\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">D</text>\n    <text x=\"278\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">E</text>\n    <text x=\"241\" y=\"52\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">F</text>\n    <text x=\"170\" y=\"174\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">Angles égaux deux à deux → Même forme (Semblables)</text>\n  </svg>\n</div>"
      },
      {
        "title": "2. Côtés homologues et proportionnalité",
        "content": "Deux triangles sont semblables si et seulement si les longueurs de leurs côtés sont **proportionnelles deux à deux** :\n$$\\frac{DE}{AB} = \\frac{EF}{BC} = \\frac{DF}{AC} = k$$\n• Les côtés opposés à des angles égaux sont appelés des **côtés homologues** (repérés par la même couleur ci-dessous).\n• $k$ est le **coefficient d'agrandissement ou de réduction** (agrandissement si $k > 1$, réduction si $k < 1$).\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 340 185\" width=\"340\" height=\"185\" style=\"max-width:320px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"35\" y1=\"135\" x2=\"105\" y2=\"135\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2.5\" />\n    <line x1=\"105\" y1=\"135\" x2=\"84\" y2=\"77\" stroke=\"#f59e0b\" stroke-width=\"2.5\" />\n    <line x1=\"35\" y1=\"135\" x2=\"84\" y2=\"77\" stroke=\"#10b981\" stroke-width=\"2.5\" />\n    <circle cx=\"35\" cy=\"135\" r=\"3\" fill=\"var(--text-main, #0f172a)\" />\n    <circle cx=\"105\" cy=\"135\" r=\"3\" fill=\"var(--text-main, #0f172a)\" />\n    <circle cx=\"84\" cy=\"77\" r=\"3\" fill=\"var(--text-main, #0f172a)\" />\n    <text x=\"24\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">A</text>\n    <text x=\"112\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">B</text>\n    <text x=\"84\" y=\"68\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">C</text>\n    <line x1=\"175\" y1=\"135\" x2=\"270\" y2=\"135\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"3\" />\n    <line x1=\"270\" y1=\"135\" x2=\"241\" y2=\"57\" stroke=\"#f59e0b\" stroke-width=\"3\" />\n    <line x1=\"175\" y1=\"135\" x2=\"241\" y2=\"57\" stroke=\"#10b981\" stroke-width=\"3\" />\n    <circle cx=\"175\" cy=\"135\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <circle cx=\"270\" cy=\"135\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <circle cx=\"241\" cy=\"57\" r=\"3.5\" fill=\"var(--text-main, #0f172a)\" />\n    <text x=\"162\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">D</text>\n    <text x=\"278\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">E</text>\n    <text x=\"241\" y=\"48\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">F</text>\n    <g class=\"geo-pill\">\n      <rect x=\"25\" y=\"152\" width=\"290\" height=\"22\" rx=\"4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"var(--border-color, #94a3b8)\" stroke-width=\"1.2\" />\n      <text x=\"170\" y=\"167\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">Côtés homologues face aux mêmes angles : DE/AB = EF/BC = DF/AC</text>\n    </g>\n  </svg>\n</div>"
      },
      {
        "title": "3. Lien avec la configuration de Thalès",
        "content": "Toute configuration de Thalès (triangles emboîtés ou papillon) est constituée de **deux triangles semblables** :\n• Les droites parallèles forment des angles correspondants (ou alternes-internes) de même mesure.\n• Les triangles ayant les mêmes angles, ils sont semblables et leurs côtés sont proportionnels d'après le théorème de Thalès.\n• Une **homothétie** transforme un triangle en un triangle **semblable** : même mesure des angles et longueurs multipliées par $|k|$. Dans une configuration de Thalès de sommet $A$, on passe du petit triangle au grand par l'homothétie de centre $A$.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 260 145\" width=\"260\" height=\"145\" style=\"max-width:240px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"120,20 40,115 200,115\" fill=\"none\" stroke=\"var(--text-main, #334155)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <polygon points=\"120,20 76,72 164,72\" fill=\"rgba(37, 99, 235, 0.12)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <line x1=\"60\" y1=\"72\" x2=\"180\" y2=\"72\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"1.8\" stroke-dasharray=\"2,2\" />\n    <path d=\"M 52 115 A 15 15 0 0 0 49 104\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" />\n    <path d=\"M 88 72 A 15 15 0 0 0 85 61\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" />\n    <path d=\"M 188 115 A 15 15 0 0 1 191 104\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <path d=\"M 152 72 A 15 15 0 0 1 155 61\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <path d=\"M 112 30 A 15 15 0 0 0 128 30\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" />\n    <circle cx=\"120\" cy=\"20\" r=\"3.5\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"76\" cy=\"72\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"164\" cy=\"72\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"40\" cy=\"115\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n    <circle cx=\"200\" cy=\"115\" r=\"3\" fill=\"var(--text-main, #334155)\" />\n    <text x=\"120\" y=\"14\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">A</text>\n    <text x=\"64\" y=\"68\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">M</text>\n    <text x=\"174\" y=\"68\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">N</text>\n    <text x=\"28\" y=\"122\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">B</text>\n    <text x=\"208\" y=\"122\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">C</text>\n    <text x=\"120\" y=\"138\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--text-muted, #64748b)\">(MN) // (BC) → 3 angles égaux → Semblables</text>\n  </svg>\n</div>"
      },
      {
        "title": "4. Impact sur les aires",
        "content": "Si deux triangles sont semblables et si l'on passe des longueurs de l'un à celles de l'autre en multipliant par $k$, alors l'aire du triangle obtenu vaut :\n$$\\text{Aire}' = k^2 \\times \\text{Aire}$$"
      },
      {
        "title": "À retenir pour le brevet",
        "content": "• Deux triangles sont semblables s'ils ont leurs angles deux à deux égaux : **deux paires** d'angles égaux suffisent.\n• Équivalent : leurs côtés sont deux à deux **proportionnels**.\n• Côtés homologues = côtés opposés aux angles égaux ; on les associe avant d'écrire les rapports.\n• Rapport $k$ : longueurs $\\times k$, aires $\\times k^2$.\n\n**Automatismes** :\n• Triangle de côtés $3$, $4$, $5$ et triangle de côtés $6$, $8$, $10$ : semblables ? $\\to$ oui, $k = 2$.\n• Deux triangles ont des angles de $40^\\circ$ et $80^\\circ$ : sont-ils semblables ? $\\to$ oui (le 3e angle vaut $60^\\circ$ dans les deux).\n• Rapport $k = 3$ et aire $4$ cm² : aire de l'agrandissement ? $\\to$ $36$ cm²."
      }
    ],
    "methods": [
      {
        "title": "Modèle de rédaction (brevet) : Démontrer que deux triangles sont semblables par les angles et calculer une longueur",
        "example": "Soit un triangle $ABC$ avec $\\widehat{A} = 50^\\circ$, $\\widehat{B} = 70^\\circ$, $AB = 6\\text{ cm}$ et $AC \\approx 6{,}5\\text{ cm}$ (arrondi au mm). Soit un triangle $DEF$ avec $\\widehat{D} = 50^\\circ$, $\\widehat{F} = 60^\\circ$ et $DE = 9\\text{ cm}$. Démontrer que ces triangles sont semblables, calculer le rapport d'agrandissement puis une valeur approchée de $DF$.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 340 195\" width=\"340\" height=\"195\" style=\"max-width:320px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"35,140 105,140 84,82\" fill=\"rgba(37, 99, 235, 0.08)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <path d=\"M 53 140 A 18 18 0 0 0 46 126\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <text x=\"56\" y=\"133\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#f59e0b\">50°</text>\n    <path d=\"M 89 140 A 16 16 0 0 1 100 125\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" />\n    <text x=\"82\" y=\"132\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#10b981\">70°</text>\n    <text x=\"70\" y=\"153\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">6 cm</text>\n    <text x=\"47\" y=\"105\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">≈ 6,5 cm</text>\n    <circle cx=\"35\" cy=\"140\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"105\" cy=\"140\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"84\" cy=\"82\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <text x=\"24\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">A</text>\n    <text x=\"112\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">B</text>\n    <text x=\"84\" y=\"73\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">C</text>\n    <polygon points=\"175,140 270,140 241,62\" fill=\"rgba(16, 185, 129, 0.08)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <path d=\"M 199 140 A 24 24 0 0 0 190 121\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n    <text x=\"203\" y=\"131\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#f59e0b\">50°</text>\n    <path d=\"M 230 83 A 24 24 0 0 0 247 84\" fill=\"none\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" />\n    <text x=\"241\" y=\"103\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">60°</text>\n    <text x=\"195\" y=\"95\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">DF = ?</text>\n    <g class=\"geo-pill\">\n      <rect x=\"192\" y=\"145\" width=\"70\" height=\"19\" rx=\"4\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.2\" />\n      <text x=\"227\" y=\"158\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">DE = 9 cm</text>\n    </g>\n    <circle cx=\"175\" cy=\"140\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"270\" cy=\"140\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"241\" cy=\"62\" r=\"3.5\" fill=\"#10b981\" />\n    <text x=\"162\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">D</text>\n    <text x=\"278\" y=\"146\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">E</text>\n    <text x=\"241\" y=\"52\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">F</text>\n  </svg>\n</div>",
        "steps": [
          "**1. Calculer la mesure du 3e angle** : dans le triangle $ABC$, la somme des angles vaut $180^\\circ$ :\n$$\\widehat{C} = 180^\\circ - (50^\\circ + 70^\\circ) = 60^\\circ$$",
          "**2. Démontrer que les triangles sont semblables** : $\\widehat{A} = \\widehat{D} = 50^\\circ$ et $\\widehat{C} = \\widehat{F} = 60^\\circ$. Les triangles $ABC$ et $DEF$ ont deux paires d'angles de même mesure : ils sont **semblables**. Les sommets homologues sont $A \\leftrightarrow D$, $C \\leftrightarrow F$, et donc $B \\leftrightarrow E$ (angles de $70^\\circ$).",
          "**3. Côtés homologues** : ce sont les côtés opposés aux angles égaux : $[AB]$ et $[DE]$ (opposés aux angles de $60^\\circ$), $[AC]$ et $[DF]$ (opposés aux angles de $70^\\circ$), $[BC]$ et $[EF]$. Donc :\n$$\\frac{DE}{AB} = \\frac{DF}{AC} = \\frac{EF}{BC}$$",
          "**4. Rapport d'agrandissement** : $k = \\dfrac{DE}{AB} = \\dfrac{9}{6} = 1{,}5$.",
          "**5. Calcul de $DF$** : $DF = k \\times AC \\approx 1{,}5 \\times 6{,}5 = 9{,}75$, soit $DF \\approx 9{,}8$ cm. *(Les aires sont multipliées par $k^2 = 2{,}25$.)*"
        ]
      },
      {
        "title": "Modèle de rédaction (brevet) : Démontrer que deux triangles sont semblables grâce aux côtés",
        "example": "Soit un triangle $ABC$ avec $AB = 4\\text{ cm}$, $BC = 6\\text{ cm}$ et $AC = 7\\text{ cm}$. Soit un triangle $RST$ avec $RS = 6\\text{ cm}$, $ST = 9\\text{ cm}$ et $RT = 10{,}5\\text{ cm}$. Démontrer que ces deux triangles sont semblables.\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:1rem 0;\">\n  <svg class=\"geo-svg-figure\" viewBox=\"0 0 340 185\" width=\"340\" height=\"185\" style=\"max-width:320px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"40,135 100,135 75,80\" fill=\"rgba(37, 99, 235, 0.08)\" stroke=\"var(--primary, #2563eb)\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <circle cx=\"40\" cy=\"135\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"100\" cy=\"135\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <circle cx=\"75\" cy=\"80\" r=\"3\" fill=\"var(--primary, #2563eb)\" />\n    <text x=\"28\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">A</text>\n    <text x=\"108\" y=\"140\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">B</text>\n    <text x=\"75\" y=\"70\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">C</text>\n    <text x=\"70\" y=\"148\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">4</text>\n    <text x=\"47\" y=\"103\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">7</text>\n    <text x=\"96\" y=\"103\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--primary, #2563eb)\">6</text>\n    <polygon points=\"175,140 265,140 227.5,57.5\" fill=\"rgba(16, 185, 129, 0.08)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n    <circle cx=\"175\" cy=\"140\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"265\" cy=\"140\" r=\"3.5\" fill=\"#10b981\" />\n    <circle cx=\"227.5\" cy=\"57.5\" r=\"3.5\" fill=\"#10b981\" />\n    <text x=\"162\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">R</text>\n    <text x=\"272\" y=\"145\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">S</text>\n    <text x=\"227.5\" y=\"48\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #0f172a)\">T</text>\n    <text x=\"220\" y=\"154\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">6</text>\n    <text x=\"189\" y=\"93\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">10,5</text>\n    <text x=\"259\" y=\"93\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#10b981\">9</text>\n    <g class=\"geo-pill\">\n      <rect x=\"40\" y=\"162\" width=\"260\" height=\"20\" rx=\"4\" fill=\"var(--bg-surface, #ffffff)\" stroke=\"#10b981\" stroke-width=\"1.2\" />\n      <text x=\"170\" y=\"176\" text-anchor=\"middle\" font-family=\"system-ui, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">Rapports : 6/4 = 9/6 = 10,5/7 = 1,5 (proportionnels)</text>\n    </g>\n  </svg>\n</div>",
        "steps": [
          "**1. Classer les longueurs de chaque triangle par ordre croissant** :\n• Dans le triangle $ABC$ : $AB = 4\\text{ cm} < BC = 6\\text{ cm} < AC = 7\\text{ cm}$.\n• Dans le triangle $RST$ : $RS = 6\\text{ cm} < ST = 9\\text{ cm} < RT = 10{,}5\\text{ cm}$.",
          "**2. Calculer séparément les trois rapports des côtés homologues** :\n• Plus petits côtés : $\\frac{RS}{AB} = \\frac{6}{4} = 1{,}5$.\n• Côtés intermédiaires : $\\frac{ST}{BC} = \\frac{9}{6} = 1{,}5$.\n• Plus grands côtés : $\\frac{RT}{AC} = \\frac{10{,}5}{7} = 1{,}5$.",
          "**3. Constater l'égalité des trois quotients** :\n$$\\frac{RS}{AB} = \\frac{ST}{BC} = \\frac{RT}{AC} = 1{,}5$$",
          "**4. Conclure** :\nLes longueurs des côtés sont proportionnelles deux à deux, donc les triangles $ABC$ et $RST$ sont **semblables** *(avec un coefficient d'agrandissement $k = 1{,}5$)*."
        ]
      }
    ],
    "traps": [
      "⚠️ Associer les mauvais côtés dans les rapports de proportionnalité : il faut impérativement repérer les côtés face aux **mêmes angles** !",
      "⚠️ Ne pas confondre triangles égaux (toutes longueurs égales) et triangles semblables (même forme, côtés proportionnels mais pas forcément égaux).",
      "⚠️ Ranger les côtés par ordre croissant ne marche que pour comparer des longueurs ; pour des angles connus, il faut associer chaque côté à l'angle qui lui fait face."
    ],
    "flashcards": [
      {
        "q": "Qu'est-ce que deux triangles semblables ?",
        "a": "Deux triangles qui ont des **angles deux à deux de même mesure**."
      },
      {
        "q": "Combien d'angles égaux suffisent pour prouver que deux triangles sont semblables ?",
        "a": "**Deux angles égaux** suffisent (car le troisième est automatiquement égal à $180^\\circ - \\text{somme des deux autres}$)."
      },
      {
        "q": "Quelle est la conséquence sur les côtés de deux triangles semblables ?",
        "a": "Les longueurs de leurs côtés sont **deux à deux proportionnelles**."
      },
      {
        "q": "Une homothétie transforme un triangle en un autre triangle : ces deux triangles sont-ils semblables ?",
        "a": "**Oui** : ils ont les mêmes angles et leurs longueurs sont multipliées par $|k|$."
      },
      {
        "q": "Deux triangles superposables (de mêmes dimensions) sont-ils semblables ?",
        "a": "**Oui**, ce sont des triangles semblables particuliers de rapport $k = 1$."
      },
      {
        "q": "Si un triangle est semblable à un autre avec un rapport k = 3, que devient son aire ?",
        "a": "Son aire est multipliée par $k^2 = 3^2 = 9$."
      },
      {
        "q": "$ABC$ et $DEF$ sont semblables avec $\\dfrac{DE}{AB} = 0{,}5$. L'aire de $ABC$ vaut 20 cm². Aire de $DEF$ ?",
        "a": "$0{,}5^2 \\times 20 = 0{,}25 \\times 20 = 5$ cm²."
      }
    ]
  },
  "Org1": { // cours : js/data/cours/Org1.js
    "flashcards": [
      {
        "q": "Si $f(5) = 12$, qui est l'image et qui est l'antécédent ?",
        "a": "$12$ est l'**image** de $5$, et $5$ est un **antécédent** de $12$."
      },
      {
        "q": "Sur quel axe d'un repère lit-on les antécédents d'une fonction ?",
        "a": "Sur l'**axe des abscisses** (axe horizontal)."
      },
      {
        "q": "Sur quel axe lit-on les images ?",
        "a": "Sur l'**axe des ordonnées** (axe vertical)."
      },
      {
        "q": "Un nombre peut-il avoir plusieurs images par une fonction ?",
        "a": "**Non** : pour un nombre de départ, une fonction donne un seul résultat."
      },
      {
        "q": "Quelle est l'image de 0 par la fonction $f$ définie par $f(x) = 3x^2 - 5x + 7$ ?",
        "a": "$f(0) = 7$."
      },
      {
        "q": "Le point $A(-1 ; 4)$ appartient à la courbe de $f$. Traduire par une égalité.",
        "a": "$f(-1) = 4$ : $4$ est l'image de $-1$ et $-1$ est un antécédent de $4$."
      },
      {
        "q": "Combien d'antécédents peut avoir un nombre par une fonction ?",
        "a": "Aucun, un ou plusieurs (contrairement à l'image, qui est unique)."
      },
      {
        "q": "Quelle fonction définit le programme « Choisir un nombre, le multiplier par $4$, retrancher $1$ » ?",
        "a": "La fonction $f : x \\longmapsto 4x - 1$."
      }
    ]
  },
  "Org2": { // cours : js/data/cours/Org2.js
    "flashcards": [
      {
        "q": "Qu'est-ce que la médiane d'une série statistique ordonnée ?",
        "a": "Une valeur placée au milieu : au moins la moitié des valeurs lui sont inférieures ou égales, et au moins la moitié lui sont supérieures ou égales."
      },
      {
        "q": "Comment calcule-t-on l'étendue d'une série statistique ?",
        "a": "$$\\text{Étendue} = \\text{Valeur maximale} - \\text{Valeur minimale}$$"
      },
      {
        "q": "Pour un effectif total de 25 valeurs, quel est le rang de la médiane ?",
        "a": "La 13e valeur (car $\\frac{25+1}{2} = 13$, il y a 12 valeurs avant et 12 valeurs après)."
      },
      {
        "q": "La médiane est-elle sensible aux valeurs extrêmes aberrantes ?",
        "a": "**Non** : elle ne dépend que des valeurs placées au milieu de la série rangée. La moyenne, elle, utilise toutes les valeurs : une seule valeur extrême peut beaucoup la changer."
      },
      {
        "q": "Que vaut la moyenne de la série : 10 (coeff 2) et 16 (coeff 1) ?",
        "a": "$$\\frac{10 \\times 2 + 16 \\times 1}{2 + 1} = \\frac{36}{3} = 12$$"
      },
      {
        "q": "Médiane de la série $1 ; 4 ; 6 ; 9 ; 10 ; 30$ ?",
        "a": "$\\dfrac{6 + 9}{2} = 7{,}5$."
      },
      {
        "q": "Que mesure l'étendue ?",
        "a": "La **dispersion** des valeurs : l'écart entre la plus grande et la plus petite."
      },
      {
        "q": "Comment calcule-t-on la fréquence d'une valeur ?",
        "a": "$$\\text{Fréquence} = \\frac{\\text{effectif de la valeur}}{\\text{effectif total}}$$"
      },
      {
        "q": "Quelle est l'amplitude de la classe $[150 ; 155[$ ?",
        "a": "$155 - 150 = 5$."
      },
      {
        "q": "La valeur $20$ est-elle dans la classe $[10 ; 20[$ ou dans la classe $[20 ; 30[$ ?",
        "a": "Dans $[20 ; 30[$ : la borne de gauche est incluse, la borne de droite est exclue."
      },
      {
        "q": "Dans un histogramme à classes de même amplitude, que représente la hauteur d'un rectangle ?",
        "a": "L'**effectif** de la classe (la hauteur lui est proportionnelle) ; les rectangles ont la même largeur et sont accolés."
      }
    ]
  },
  "Org3": { // cours : js/data/cours/Org3.js
    "flashcards": [
      {
        "q": "Quelle est l'expression générale d'une fonction affine ?",
        "a": "$$f(x) = ax + b$$\n*(où $a$ est le coefficient directeur et $b$ l'ordonnée à l'origine)*."
      },
      {
        "q": "Quelle est la particularité graphique d'une fonction linéaire, définie par $f(x) = ax$ ?",
        "a": "Sa représentation graphique est une **droite qui passe par l'origine $(0 ; 0)$**."
      },
      {
        "q": "Que représente graphiquement le nombre $b$ dans $f(x) = ax + b$ ?",
        "a": "L'**ordonnée à l'origine** : c'est l'ordonnée du point où la droite coupe l'axe vertical."
      },
      {
        "q": "Quelle fonction linéaire modélise une réduction de 20 % ?",
        "a": "$$f(x) = 0{,}80x \\quad (\\text{car } 1 - 0{,}20 = 0{,}80)$$"
      },
      {
        "q": "Qu'est-ce que le coefficient multiplicateur d'une évolution ?",
        "a": "C'est le nombre $k$ par lequel on multiplie la valeur initiale pour obtenir la valeur finale : $k = \\dfrac{V_f}{V_i}$. Pour une hausse de $t$ %, $k = 1 + \\dfrac{t}{100}$ ; pour une baisse de $t$ %, $k = 1 - \\dfrac{t}{100}$."
      },
      {
        "q": "Comment calcule-t-on le taux d'évolution d'une grandeur ?",
        "a": "On calcule $\\dfrac{V_f - V_i}{V_i}$ et on l'exprime en pourcentage (positif pour une hausse, négatif pour une baisse). Exemple : de $80$ € à $92$ €, on obtient $\\dfrac{12}{80} = 0{,}15$, soit $+15\\,\\%$."
      },
      {
        "q": "Si le coefficient directeur $a$ d'une droite est négatif ($a < 0$), comment est orientée la droite ?",
        "a": "La droite est **descendante** (la fonction est décroissante)."
      },
      {
        "q": "$f(x) = 4x - 3$ : coefficient directeur et ordonnée à l'origine ?",
        "a": "$a = 4$ et $b = -3$."
      },
      {
        "q": "$f$ est affine, $f(0) = 2$ et $f(1) = 5$. Expression de $f$ ?",
        "a": "$b = 2$ et $a = 5 - 2 = 3$, donc $f(x) = 3x + 2$."
      }
    ]
  },
  "Org4": { // cours : js/data/cours/Org4.js
    "flashcards": [
      {
        "q": "Quelles sont les deux conditions pour qu'une expérience soit aléatoire ?",
        "a": "1. On connaît **toutes les issues possibles**.\n2. Le résultat final **n'est pas prévisible** à l'avance."
      },
      {
        "q": "Que vaut toujours la somme des probabilités de toutes les issues d'une expérience aléatoire ?",
        "a": "Elle est **toujours égale à 1**."
      },
      {
        "q": "Quelle est la formule de la probabilité de l'événement contraire $\\bar{A}$ ?",
        "a": "$$P(\\bar{A}) = 1 - P(A)$$"
      },
      {
        "q": "Comment calcule-t-on une probabilité avec un tableau à double entrée ?",
        "a": "Chaque case est une issue. Si les cases sont équiprobables : $P(A) = \\dfrac{\\text{nombre de cases favorables}}{\\text{nombre total de cases}}$."
      },
      {
        "q": "(Pour aller plus loin, utile en seconde) Comment calcule-t-on la probabilité d'une issue au bout d'un chemin dans un arbre pondéré ?",
        "a": "On effectue le **produit des probabilités** portées par chacune des branches de ce chemin."
      },
      {
        "q": "Si $P(A) = 0{,}73$, quelle est la probabilité de son événement contraire ?",
        "a": "$$1 - 0{,}73 = 0{,}27$$"
      },
      {
        "q": "Sac de 3 rouges et 2 vertes, deux tirages sans remise : probabilité de deux rouges ?",
        "a": "Tableau de $5 \\times 5$ cases dont on barre la diagonale : il reste $20$ cases, dont $3 \\times 2 = 6$ pour deux rouges. $P = \\dfrac{6}{20} = \\dfrac{3}{10}$."
      },
      {
        "q": "Sur 1 000 naissances, on observe 512 garçons. Quelle estimation de la probabilité « garçon » ?",
        "a": "La fréquence $\\dfrac{512}{1000} = 0{,}512$."
      }
    ]
  },
  "Algo": { // cours : js/data/cours/Algo.js
    "flashcards": [
      {
        "q": "Si x vaut 4, que vaut x après l'instruction Scratch « ajouter 5 à x » ?",
        "a": "$x = 9$ (car $4 + 5 = 9$)."
      },
      {
        "q": "Quelle est la différence entre « mettre [x] à 3 » et « ajouter 3 à [x] » ?",
        "a": "« mettre » **remplace** la valeur de $x$ par $3$ ; « ajouter » **augmente** la valeur de $x$ de $3$."
      },
      {
        "q": "De quel angle le lutin Scratch doit-il tourner pour tracer un pentagone régulier (5 côtés) ?",
        "a": "$$360^\\circ \\div 5 = 72^\\circ$$"
      },
      {
        "q": "Quand s'arrête la boucle « répéter jusqu'à ce que $S > 20$ » ?",
        "a": "Dès que la condition $S > 20$ devient vraie (elle est testée avant chaque passage)."
      },
      {
        "q": "Que vaut « 17 modulo 5 » ? À quoi sert la condition « (n modulo 2) = 0 » ?",
        "a": "$17 = 3 \\times 5 + 2$ : « 17 modulo 5 » vaut $2$. La condition « (n modulo 2) = 0 » est vraie lorsque $n$ est **pair**."
      },
      {
        "q": "Vers où pointe le lutin après « s'orienter à 90 » ? Et après « s'orienter à 0 » ?",
        "a": "Vers la **droite** pour $90$, vers le **haut** pour $0$."
      },
      {
        "q": "Que fait le bloc « envoyer à tous [départ] » ?",
        "a": "Il fait démarrer tous les scripts qui commencent par « quand je reçois [départ] », y compris ceux des autres lutins."
      },
      {
        "q": "Deux scripts « quand drapeau cliqué » durent $8$ s et $3$ s. Combien de temps dure le programme ?",
        "a": "$8$ secondes : les deux scripts démarrent en même temps et s'exécutent **en parallèle** (et non $8 + 3 = 11$ s)."
      }
    ]
  },
  "3T1": {
    "title": "3T1 : Tableur : formules, recopie et problèmes type brevet",
    "domain": "Algorithmique et Outils",
    "objectives": [
      "Connaître le vocabulaire du tableur (cellule, référence, plage) et saisir une formule commençant par le signe égal.",
      "Calculer la valeur affichée par une formule en respectant les priorités opératoires.",
      "Prévoir l'effet d'une recopie vers le bas ou vers la droite, et utiliser une référence absolue (avec le symbole dollar) pour fixer une cellule.",
      "Utiliser les fonctions SOMME, MOYENNE, MAX, MIN et SI sur une plage de cellules.",
      "Exploiter une feuille de calcul pour une fonction (tableau de valeurs, équation) et pour des statistiques (effectif total, moyenne pondérée, fréquences).",
      "Résoudre un problème type brevet à l'aide d'un tableur : comparaison d'offres, pourcentages, calculs répétés."
    ],
    "keyPoints": [
      {
        "title": "1. Cellules, références et plages",
        "content": "• Une feuille de calcul est un tableau : les **colonnes** sont repérées par des **lettres** ($A, B, C, \\dots$) et les **lignes** par des **numéros** ($1, 2, 3, \\dots$).\n• Une **cellule** est l'intersection d'une colonne et d'une ligne. Sa **référence** (ou adresse) s'écrit **lettre de la colonne puis numéro de la ligne** : la cellule de la colonne B et de la ligne 4 est **B4**.\n• Une **plage** est un rectangle de cellules : on écrit la cellule en haut à gauche et la cellule en bas à droite, séparées par deux-points (qui se lit « jusqu'à »). La plage `B2:D5` contient $3$ colonnes ($B$, $C$, $D$) et $4$ lignes (de $2$ à $5$), soit $3 \\times 4 = 12$ cellules.\n• Une cellule contient du **texte**, un **nombre** ou une **formule**. Pour une formule, la cellule **affiche le résultat** ; la formule elle-même se lit dans la barre de formule."
      },
      {
        "title": "2. Formules : le signe = et les priorités",
        "content": "• **Règle d'or** : une formule commence **toujours par le signe égal `=`**. Sans lui, le tableur affiche la saisie comme du texte et ne calcule rien : `A1+B1` reste écrit tel quel, `=A1+B1` affiche la somme.\n\n| Opération | Symbole | Exemple | Écriture mathématique |\n|:---|:---:|:---|:---|\n| Addition | `+` | `=A1+B1` | $A_1 + B_1$ |\n| Soustraction | `-` | `=A1-B1` | $A_1 - B_1$ |\n| Multiplication | `*` | `=3*A1` | $3 \\times A_1$ |\n| Division | `/` | `=A1/B1` | $\\dfrac{A_1}{B_1}$ |\n| Puissance | `^` | `=A1^2` | $A_1^2$ |\n\n• Le tableur respecte les **priorités** : puissances, puis multiplications et divisions, puis additions et soustractions. Les **parenthèses** imposent un autre ordre. Avec $4$ en A1 et $6$ en B1 :\n  - `=A1+B1/2` affiche $4 + \\dfrac{6}{2} = 7$ ;\n  - `=(A1+B1)/2` affiche $\\dfrac{4 + 6}{2} = 5$ (la moyenne des deux nombres).\n• Le signe de multiplication est **obligatoire** : `=3*A1` et non `=3A1`.\n• Dans un tableur français, un nombre décimal s'écrit avec une virgule (`=B2*1,2`) ; on peut aussi écrire un pourcentage (`=B2*20%` calcule $20\\,\\%$ de B2).\n• On écrit les **références** des cellules plutôt que leurs valeurs : si une donnée change, tous les résultats se mettent à jour."
      },
      {
        "title": "3. Recopie vers le bas ou vers la droite : références relatives",
        "content": "On recopie une formule en tirant la **poignée de recopie** (le petit carré en bas à droite de la cellule). Les références s'adaptent : elles sont **relatives**, le tableur retient leur position par rapport à la cellule de la formule.\n• **Vers le bas** : les **numéros de ligne** augmentent, les lettres ne changent pas. `=3*A2+1` saisie en B2 devient `=3*A3+1` en B3, puis `=3*A4+1` en B4.\n• **Vers la droite** : les **lettres de colonne** avancent, les numéros ne changent pas. `=B1+10` saisie en B2 devient `=C1+10` en C2, puis `=D1+10` en D2.\n• Si l'on recopie de $k$ lignes vers le bas, chaque numéro de ligne augmente de $k$ : `=2*A1+5` saisie en B1 devient `=2*A3+5` en B3.\n• Une formule qui utilise la cellule du dessus (`=B2*1,03` en B3) donne, une fois recopiée, une **suite de calculs répétés** : chaque ligne est calculée à partir de la précédente."
      },
      {
        "title": "4. Référence absolue : fixer une cellule avec le symbole dollar",
        "content": "• Quand toutes les lignes doivent utiliser **la même cellule** (un taux, un prix unitaire, un total), on la **fige** en plaçant le symbole dollar devant la lettre et devant le numéro : `$E$1`. Une telle référence est dite **absolue** : elle ne change pas lors d'une recopie.\n• *Exemple* : le taux de TVA est en E1. On saisit en C2 `=B2*(1+$E$1)`. Recopiée en C3, la formule devient `=B3*(1+$E$1)` : B2 est devenu B3, mais `$E$1` est resté fixe.\n• *Sans le symbole dollar*, `=B2*(1+E1)` deviendrait `=B3*(1+E2)` en C3 : la cellule E2 est vide, comptée comme $0$, et le résultat est faux.\n• *Fréquences* : avec les effectifs en B2:B6 et l'effectif total en B7, on saisit en C2 `=B2/$B$7` et on recopie vers le bas."
      },
      {
        "title": "5. Fonctions SOMME, MOYENNE, MAX, MIN et SI",
        "content": "• `=SOMME(B2:B6)` additionne les $5$ cellules de B2 à B6 ; c'est la même chose que `=B2+B3+B4+B5+B6`.\n• `=MOYENNE(B2:B6)` calcule la moyenne de ces cellules. Une cellule **vide** n'est pas prise en compte, alors qu'une cellule contenant $0$ l'est.\n• `=MAX(B2:B6)` et `=MIN(B2:B6)` donnent la plus grande et la plus petite valeur ; l'étendue est `=MAX(B2:B6)-MIN(B2:B6)`.\n• **Deux-points ou point-virgule** : `B2:B6` désigne **toute la plage** de B2 à B6 ($5$ cellules), alors que `B2;B6` désigne **seulement les deux cellules** B2 et B6. Ainsi `=SOMME(B2;B6)` calcule B2 + B6.\n• **La fonction SI** choisit entre deux résultats selon une condition : `=SI(condition;valeur si vrai;valeur si faux)`. Le texte s'écrit entre guillemets.\n  - `=SI(B2>=10;\"Admis\";\"Refusé\")` affiche « Admis » si B2 vaut au moins $10$, « Refusé » sinon.\n  - `=SI(B2>=50;B2*0,9;B2)` applique une remise de $10\\,\\%$ à partir de $50$ €."
      },
      {
        "title": "6. Le tableur pour une fonction : tableau de valeurs",
        "content": "• On place les valeurs de $x$ sur la ligne 1 (en B1, C1, D1…) et on saisit en B2 la formule de $f(x)$ **avec la référence B1 à la place de $x$**, puis on recopie vers la droite.\n• *Exemple* : pour $f(x) = 3x^2 - 4x + 1$, on saisit en B2 `=3*B1^2-4*B1+1`. Pour $x = -2$ (en B1), la cellule B2 affiche $3 \\times 4 + 8 + 1 = 21$.\n• Pour résoudre $f(x) = g(x)$, on calcule $f(x)$ sur la ligne 2 et $g(x)$ sur la ligne 3 : une colonne où les deux lignes affichent le même nombre donne une solution. Si le signe de $f(x) - g(x)$ change entre deux colonnes, une solution se trouve entre les deux valeurs de $x$ : on peut affiner avec un pas plus petit.\n• **Attention au carré d'un nombre négatif** : dans un tableur, `=-B1^2` calcule le carré de $-B1$ (le signe moins est appliqué en premier) et donne un nombre positif. Pour calculer $-x^2$, on écrit `=-(B1^2)` ou `=0-B1^2`."
      },
      {
        "title": "7. Le tableur pour des statistiques",
        "content": "Avec les valeurs en A2:A6 et les effectifs en B2:B6 :\n• effectif total en B7 : `=SOMME(B2:B6)` ;\n• produits valeur × effectif en C2 : `=A2*B2`, recopiée jusqu'en C6, puis leur somme en C7 : `=SOMME(C2:C6)` ;\n• **moyenne pondérée** : `=C7/B7` (somme des produits divisée par l'effectif total) ;\n• **fréquences** en D2 : `=B2/$B$7`, recopiée vers le bas (au format pourcentage, ou `=B2/$B$7*100` pour un pourcentage) ; la somme des fréquences vaut $1$ ;\n• médiane d'une liste de valeurs : `=MEDIANE(A2:A30)`.\n• **Moyenne avec coefficients** : DS coefficient 2 en B2, DM coefficient 1 en C2, DS coefficient 3 en D2 : `=(2*B2+C2+3*D2)/6`, car $2 + 1 + 3 = 6$. Les parenthèses autour de la somme sont indispensables."
      },
      {
        "title": "À retenir pour le brevet",
        "content": "• Une formule commence par `=` ; la multiplication s'écrit `*`, la division `/` et la puissance `^`.\n• En recopiant vers le bas, les numéros de ligne avancent ; vers la droite, les lettres de colonne avancent.\n• Une cellule qui doit rester fixe s'écrit avec le symbole dollar : `$B$1`.\n• `B2:B6` (deux-points) est une plage de $5$ cellules ; `B2;B6` (point-virgule) ne désigne que deux cellules.\n• `=SI(condition;si vrai;si faux)` choisit entre deux résultats.\n• Au brevet, on demande souvent : la formule saisie dans une cellule avant recopie, la valeur affichée dans une cellule, ou l'exploitation du tableau pour conclure.\n\n**Automatismes (questions flash)** :\n• Formule à saisir en B2 pour calculer $3 \\times$ A2 $+ 1$ → `=3*A2+1`.\n• `=2*A1+5` en B1, recopiée jusqu'en B3 → `=2*A3+5`.\n• A1 contient $4$ et B1 contient $6$ : `=A1+B1/2` affiche → $7$.\n• Nombre de cellules de la plage `A1:C4` → $3 \\times 4 = 12$."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Écrire la formule de tableur pour calculer un prix TTC",
        "example": "En cellule A2 on a le prix HT (120 €) et en B2 le taux de TVA (20 %). Écrire la formule à saisir en C2 pour obtenir le prix TTC, puis l'adapter si le taux est saisi une seule fois en E1.",
        "steps": [
          "**Étape 1 (Début)** : la formule commence impérativement par `=`.",
          "**Étape 2 (Expression)** : le prix TTC est égal au prix HT plus le montant de la TVA :\n`=A2+A2*B2`\nou, plus court : `=A2*(1+B2)`. La cellule C2 affiche $120 \\times 1{,}2 = 144$.",
          "**Étape 3 (Recopie)** : en recopiant cette formule vers le bas, elle devient `=A3*(1+B3)` en C3 : chaque ligne utilise son propre taux.",
          "**Étape 4 (Taux unique)** : si le taux n'est saisi qu'en E1, on fige cette cellule : `=A2*(1+$E$1)`. Recopiée en C3, elle devient `=A3*(1+$E$1)`."
        ]
      },
      {
        "title": "Méthode : Prévoir le résultat d'une recopie et corriger une formule",
        "example": "Le prix d'un litre de carburant, $1{,}80$ €, est saisi en B1. Les volumes $10$, $20$, $30$ et $40$ litres sont en A3:A6. Un élève saisit en B3 la formule `=A3*B1` et la recopie jusqu'en B6. Quels nombres s'affichent ? Corriger la formule.",
        "steps": [
          "**Étape 1 (Écrire les formules recopiées)** : en descendant, **tous** les numéros de ligne augmentent : B4 contient `=A4*B2`, B5 contient `=A5*B3` et B6 contient `=A6*B4`.",
          "**Étape 2 (Calculer)** : B3 affiche $10 \\times 1{,}80 = 18$. B2 est vide (compté $0$), donc B4 affiche $20 \\times 0 = 0$. Puis B5 affiche $30 \\times 18 = 540$ et B6 affiche $40 \\times 0 = 0$ : les résultats sont absurdes.",
          "**Étape 3 (Corriger)** : le prix du litre doit rester en B1 sur toutes les lignes : on saisit en B3 `=A3*$B$1`. Après recopie, B6 contient `=A6*$B$1` et affiche $40 \\times 1{,}80 = 72$."
        ]
      },
      {
        "title": "Modèle de rédaction (brevet) : Comparer deux offres avec un tableur",
        "example": "Un cinéma propose deux formules. Formule A : $8$ € la séance. Formule B : une carte à $30$ € puis $4{,}50$ € la séance. Dans une feuille de calcul, la colonne A contient le nombre de séances (de $1$ à $12$ dans A2:A13), la colonne B le prix avec la formule A et la colonne C le prix avec la formule B. Quelles formules saisir en B2 et C2 ? À partir de combien de séances la formule B est-elle plus avantageuse ?",
        "steps": [
          "**1. Formules** : en B2, `=8*A2` ; en C2, `=30+4,5*A2`. On les recopie vers le bas jusqu'à la ligne 13.",
          "**2. Lecture du tableau** :\n\n| Séances | 7 | 8 | 9 | 10 |\n|:---:|:---:|:---:|:---:|:---:|\n| Formule A (€) | $56$ | $64$ | $72$ | $80$ |\n| Formule B (€) | $61{,}50$ | $66$ | $70{,}50$ | $75$ |",
          "**3. Justification par le calcul** : pour $n$ séances, la formule B est moins chère lorsque $30 + 4{,}5n < 8n$, soit $30 < 3{,}5n$, soit $n > \\dfrac{30}{3{,}5} \\approx 8{,}57$.",
          "**4. Conclusion** : la formule B est plus avantageuse **à partir de 9 séances**. On peut l'afficher dans la colonne D avec `=SI(C2<B2;\"B\";\"A\")`, recopiée vers le bas."
        ]
      },
      {
        "title": "Méthode : Calculer une moyenne et des fréquences avec un tableur",
        "example": "Les notes d'une classe sont regroupées dans la feuille suivante (notes en A2:A6, effectifs en B2:B6).\n\n|   | A | B | C | D |\n|:---:|:---:|:---:|:---:|:---:|\n| **1** | Note | Effectif | Note × effectif | Fréquence |\n| **2** | $8$ | $3$ | | |\n| **3** | $10$ | $5$ | | |\n| **4** | $12$ | $7$ | | |\n| **5** | $14$ | $4$ | | |\n| **6** | $16$ | $1$ | | |\n| **7** | Total | | | |\n\nQuelles formules saisir pour obtenir la moyenne de la classe et la fréquence de chaque note ?",
        "steps": [
          "**Étape 1 (Effectif total)** : en B7, `=SOMME(B2:B6)` affiche $3 + 5 + 7 + 4 + 1 = 20$.",
          "**Étape 2 (Produits)** : en C2, `=A2*B2`, recopiée jusqu'en C6 ($24$, $50$, $84$, $56$, $16$) ; en C7, `=SOMME(C2:C6)` affiche $230$.",
          "**Étape 3 (Moyenne)** : dans une autre cellule, `=C7/B7` affiche $\\dfrac{230}{20} = 11{,}5$. La moyenne de la classe est $11{,}5$.",
          "**Étape 4 (Fréquences)** : en D2, `=B2/$B$7`, recopiée jusqu'en D6. La fréquence de la note $12$ est $\\dfrac{7}{20} = 0{,}35$, soit $35\\,\\%$. *Contrôle* : la somme des fréquences vaut $1$."
        ]
      }
    ],
    "traps": [
      "⚠️ Oublier le signe `=` au début d'une formule : taper `SOMME(A1:A5)` au lieu de `=SOMME(A1:A5)` n'effectue aucun calcul !",
      "⚠️ Oublier le signe de multiplication : on tape `=3*A2`, et non `=3A2` ou `=3xA2`.",
      "⚠️ Recopier une formule qui utilise une cellule qui devait rester fixe : `=A3*B1` devient `=A4*B2` ! Il fallait écrire `=A3*$B$1`.",
      "⚠️ Confondre `=SOMME(B2:B6)` (les $5$ cellules de B2 à B6) et `=SOMME(B2;B6)` (seulement B2 et B6).",
      "⚠️ Oublier les parenthèses : `=A2+B2/2` ne calcule pas la moyenne de A2 et B2, il faut `=(A2+B2)/2`.",
      "⚠️ Écrire les valeurs au lieu des références (`=12*5` au lieu de `=A2*B2`) : si une donnée change, le résultat ne se met plus à jour."
    ],
    "flashcards": [
      {
        "q": "Par quel caractère commence obligatoirement toute formule dans un tableur ?",
        "a": "Par le signe égal **`=`**."
      },
      {
        "q": "Combien de cellules la plage `B2:D5` contient-elle ?",
        "a": "$3$ colonnes (B, C, D) et $4$ lignes (de 2 à 5) : $3 \\times 4 = 12$ cellules."
      },
      {
        "q": "Que fait la formule `=MOYENNE(B2:B10)` dans un tableur ?",
        "a": "Elle calcule la moyenne de toutes les valeurs situées entre les cellules B2 et B10 incluses."
      },
      {
        "q": "Si on recopie la formule `=A1*2` (saisie en B1) vers le bas en B2, que devient-elle ?",
        "a": "`=A2*2` (le numéro de ligne augmente de 1)."
      },
      {
        "q": "Si on recopie la formule `=B1+10` (saisie en B2) vers la droite en C2, que devient-elle ?",
        "a": "`=C1+10` (la lettre de colonne avance, le numéro de ligne ne change pas)."
      },
      {
        "q": "À quoi sert le symbole dollar dans `=B2*$E$1` ?",
        "a": "Il **fige** la cellule E1 : lors d'une recopie, B2 devient B3, B4… mais `$E$1` ne change pas (référence absolue)."
      },
      {
        "q": "Quelle différence entre `=SOMME(B2:B6)` et `=SOMME(B2;B6)` ?",
        "a": "La première additionne les $5$ cellules de B2 à B6 ; la seconde n'additionne que B2 et B6."
      },
      {
        "q": "A2 contient $8$. Qu'affiche `=SI(A2>=10;\"Admis\";\"Refusé\")` ?",
        "a": "« Refusé », car la condition $8 \\geqslant 10$ est fausse."
      },
      {
        "q": "A1 contient $4$ et B1 contient $6$. Qu'affichent `=A1+B1/2` et `=(A1+B1)/2` ?",
        "a": "$4 + 3 = 7$ pour la première (la division est prioritaire) et $\\dfrac{10}{2} = 5$ pour la seconde."
      },
      {
        "q": "Quelle formule saisir en B2 pour calculer le double de A2 diminué de 5 ?",
        "a": "`=2*A2-5`"
      }
    ]
  }
});
