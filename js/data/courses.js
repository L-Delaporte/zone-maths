// Fiches de cours de référence, définitions, formules, méthodes et flashcards pour les 20 chapitres de 3ème
// Conforme aux programmes officiels de l'Éducation nationale
window.MATHS_COURSES = Object.assign(window.MATHS_COURSES || {}, {
  "N1": { // cours : js/data/cours/N1.js
    "flashcards": [
      {
        "q": "Quelle est la règle pour diviser par une fraction non nulle ?",
        "a": "Diviser par une fraction revient à **multiplier par son inverse** :\n$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$$"
      },
      {
        "q": "Qu'est-ce qu'un nombre irrationnel ?",
        "a": "Un nombre qui **ne peut pas** s'écrire sous la forme d'un quotient $\\frac{a}{b}$ avec $a$ et $b$ entiers. Par exemple, $\\pi$ et $\\sqrt{2}$ sont irrationnels."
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
  "G4": { // cours : js/data/cours/G4.js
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
  "G5": { // cours : js/data/cours/G5.js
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
  "G6": { // cours : js/data/cours/G6.js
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
  "G7": { // cours : js/data/cours/G7.js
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
  "3T1": { // cours : js/data/cours/3T1.js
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
  }});
