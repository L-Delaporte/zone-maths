/**
 * Flashcards complémentaires de 5e et de 4e — L'Établi des Maths
 * Chargé avec ces deux niveaux (index.html, level-bundles) ; les cartes sont ajoutées aux flashcards
 * des cours par MathsDataLoader.enrichCourses().
 */
window.MATHS_EXTRA_FLASHCARDS = window.MATHS_EXTRA_FLASHCARDS || {};
Object.assign(window.MATHS_EXTRA_FLASHCARDS, {
  // 5ème
  "5N1": [
    {
      q: "Dans une suite de calculs sans parenthèses avec additions et soustractions, comment procède-t-on ?",
      a: "On effectue les opérations **de gauche à droite**, dans l'ordre où elles se présentent."
    },
    {
      q: "Quelle est la règle de priorité absolue dans n'importe quel calcul mathématique ?",
      a: "Les calculs situés à l'intérieur des **parenthèses** les plus intérieures s'effectuent toujours en premier."
    }
  ],
  "5N2": [
    {
      q: "Que vaut la somme de deux nombres relatifs opposés (par exemple $-7$ et $+7$) ?",
      a: "La somme de deux nombres opposés est toujours égale à **$0$** : $$-7 + (+7) = 0$$"
    },
    {
      q: "Comment soustrait-on un nombre relatif ?",
      a: "Soustraire un nombre relatif revient à **ajouter son opposé** : $$a - b = a + (-b)$$"
    }
  ],
  "5N3": [
    {
      q: "Comment additionner ou soustraire deux fractions ayant le même dénominateur ?",
      a: "On additionne (ou soustrait) les numérateurs et on **conserve le dénominateur commun** : $$\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d}$$"
    },
    {
      q: "Comment simplifier une fraction ?",
      a: "On divise le numérateur et le dénominateur par un même **diviseur commun non nul**."
    }
  ],
  "5N4": [
    {
      q: "Que signifie le cube d'un nombre $a$, noté $a^3$ ?",
      a: "$$a^3 = a \\times a \\times a$$ (le produit de 3 facteurs tous égaux à $a$)."
    },
    {
      q: "Que vaut $10^3$ en écriture décimale ?",
      a: "$$10^3 = 10 \\times 10 \\times 10 = 1\\,000$$ (le chiffre $1$ suivi de **3 zéros**)."
    }
  ],
  "5N5": [
    {
      q: "Comment développe-t-on $k(a + b)$ par distributivité simple ?",
      a: "$$k(a + b) = k \\times a + k \\times b$$"
    },
    {
      q: "Peut-on simplifier $3x + 5$ en $8x$ ?",
      a: "**Non !** On ne peut pas additionner des termes en $x$ avec des constantes seules. $3x + 5$ reste tel quel."
    }
  ],
  "5G1": [
    {
      q: "Dans un repère du plan, dans quel ordre note-t-on les coordonnées d'un point $(x ; y)$ ?",
      a: "D'abord l'**abscisse $x$** (axe horizontal), puis l'**ordonnée $y$** (axe vertical)."
    },
    {
      q: "Quelles sont les coordonnées de l'origine $O$ du repère ?",
      a: "Le point $O$ a pour coordonnées $$(0 ; 0)$$"
    }
  ],
  "5G2": [
    {
      q: "Qu'est-ce qu'une symétrie centrale de centre $O$ ?",
      a: "C'est un **demi-tour ($180^\\circ$)** autour du centre $O$. Le centre $O$ est le **milieu** du segment formé par un point et son symétrique."
    },
    {
      q: "Quelles grandeurs sont conservées par une symétrie centrale ?",
      a: "Les **longueurs**, les **angles**, les **aires** et le **parallélisme** (la figure symétrique est parfaitement superposable)."
    }
  ],
  "5G3": [
    {
      q: "À quelle condition deux angles alternes-internes ont-ils la même mesure ?",
      a: "Lorsque les deux droites coupées par la sécante sont **parallèles**."
    },
    {
      q: "Que vaut la somme des deux angles aigus dans un triangle rectangle ?",
      a: "La somme des angles aigus vaut **$90^\\circ$** (ce qui reste de $180^\\circ$ une fois l'angle droit retiré) : on dit qu'ils sont complémentaires."
    }
  ],
  "5G4": [
    {
      q: "Comment savoir si trois longueurs permettent de construire un triangle ?",
      a: "On trace la plus grande longueur, puis deux arcs de cercle à ses extrémités : il faut que les arcs **se coupent**. Si les deux petites longueurs mises bout à bout sont trop courtes, c'est impossible."
    },
    {
      q: "Qu'est-ce que la médiatrice d'un segment ?",
      a: "C'est la droite **perpendiculaire** au segment passant par son **milieu**. Tout point de la médiatrice est équidistant des deux extrémités."
    }
  ],
  "5G5": [
    {
      q: "Quelle propriété caractérise les diagonales d'un parallélogramme ?",
      a: "Les diagonales d'un parallélogramme **se coupent en leur milieu**."
    },
    {
      q: "Quelles sont les propriétés particulières d'un rectangle ?",
      a: "Il possède **4 angles droits** et ses diagonales sont de **même longueur** et se coupent en leur milieu."
    }
  ],
  "5G7": [
    {
      q: "Comment passe-t-on d'une unité d'aire à l'unité voisine ?",
      a: "On **multiplie ou divise par 100** (et non par 10) : $1\\text{ m}^2 = 100\\text{ dm}^2$. Dans le tableau, chaque unité occupe **deux colonnes**."
    },
    {
      q: "Que valent un are et un hectare ?",
      a: "$1\\text{ a} = 100\\text{ m}^2$ (carré de $10\\text{ m}$ de côté) et $1\\text{ ha} = 10\\,000\\text{ m}^2$ (carré de $100\\text{ m}$ de côté)."
    }
  ],
  "5G6": [
    {
      q: "Quelle est la formule générale du volume d'un prisme droit ou d'un cylindre ?",
      a: "$$\\mathcal{V} = \\text{Aire de la base} \\times \\text{hauteur} = \\mathcal{B} \\times h$$"
    },
    {
      q: "Comment calcule-t-on le périmètre d'un cercle (circonférence de base) de rayon $R$ ?",
      a: "$$\\mathcal{P} = 2 \\times \\pi \\times R$$"
    }
  ],
  "5D1": [
    {
      q: "Comment calcule-t-on la fréquence d'une valeur en statistique ?",
      a: "$$\\text{Fréquence} = \\frac{\\text{Effectif de la valeur}}{\\text{Effectif total}}$$"
    },
    {
      q: "Que vaut la somme de toutes les fréquences d'une série statistique ?",
      a: "Elle est toujours égale à **$1$** (ou **$100\\%$**)."
    }
  ],
  "5D2": [
    {
      q: "Quelle est la formule de probabilité dans une situation d'équiprobabilité ?",
      a: "$$P = \\frac{\\text{Nombre d'issues favorables}}{\\text{Nombre total d'issues possibles}}$$"
    },
    {
      q: "Que vaut la probabilité d'un événement certain ?",
      a: "Elle vaut **$1$** (ou $100\\%$). La probabilité d'un événement impossible vaut $0$."
    }
  ],
  "5P1": [
    {
      q: "Comment calculer $t\\%$ d'une quantité $Q$ ?",
      a: "On multiplie par $\\frac{t}{100}$ : $$\\text{Résultat} = Q \\times \\frac{t}{100}$$"
    },
    {
      q: "À quoi reconnaît-on graphiquement une situation de proportionnalité ?",
      a: "Tous les points sont alignés sur une **droite qui passe par l'origine $(0 ; 0)$**."
    }
  ],
  "5P2": [
    {
      q: "Comment compléter un tableau de valeurs à partir d'une formule reliant $x$ et $y$ ?",
      a: "On remplace la lettre $x$ par la valeur donnée et on effectue les opérations prescrites par la formule."
    }
  ],
  "5A1": [
    {
      q: "Dans Scratch, à quoi sert l'instruction « répéter 10 fois » ?",
      a: "C'est une **boucle** qui permet de répéter 10 fois la même séquence de blocs sans duplication de code."
    },
    {
      q: "Dans Scratch, dans quel sens tourne l'instruction « tourner de 90 degrés » avec une flèche vers la droite ?",
      a: "Elle tourne dans le sens **horaire** (sens des aiguilles d'une montre)."
    }
  ],

  // 4ème
  "4N1": [
    {
      q: "Quel est le signe du produit de deux nombres relatifs de même signe ?",
      a: "Le produit de deux nombres de même signe est toujours **positif (+)** : $(-) \\times (-) = (+)$ et $(+) \\times (+) = (+)$."
    },
    {
      q: "Comment déterminer le signe d'un produit de plusieurs facteurs non nuls ?",
      a: "On compte les facteurs **négatifs** : s'ils sont en nombre pair, le produit est **positif** ; s'ils sont en nombre impair, il est **négatif**."
    }
  ],
  "4N2": [
    {
      q: "Comment multiplie-t-on deux fractions entre elles ?",
      a: "On multiplie les **numérateurs entre eux** et les **dénominateurs entre eux** : $$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$$"
    },
    {
      q: "Comment divise-t-on par une fraction $\\frac{c}{d}$ non nulle ?",
      a: "Diviser par une fraction revient à **multiplier par son inverse** : $$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$$"
    }
  ],
  "4N3": [
    {
      q: "Que vaut $10^{-n}$ pour un entier positif $n$ ?",
      a: "$$10^{-n} = \\frac{1}{10^n}$$ C'est l'**inverse** de $10^n$ : par exemple, $10^{-3} = 0{,}001$."
    },
    {
      q: "Que vaut $a^0$ pour n'importe quel nombre $a \\neq 0$ ?",
      a: "$$a^0 = 1$$"
    }
  ],
  "4N4": [
    {
      q: "Pour tout nombre positif $a \\ge 0$, que vaut $(\\sqrt{a})^2$ ?",
      a: "$$(\\sqrt{a})^2 = a$$ Le carré et la racine carrée s'annulent pour un nombre positif."
    },
    {
      q: "Un nombre strictement négatif, par exemple $-9$, a-t-il une racine carrée ?",
      a: "**Non !** Le carré d'un nombre n'est jamais négatif : un nombre strictement négatif n'a donc pas de racine carrée."
    }
  ],
  "4N5": [
    {
      q: "Pour aller plus loin : comment développe-t-on par double distributivité $(a + b)(c + d)$ ?",
      a: "$$(a + b)(c + d) = a \\times c + a \\times d + b \\times c + b \\times d$$"
    },
    {
      q: "Quelle règle applique-t-on pour résoudre l'équation $x + a = b$ ?",
      a: "On soustrait $a$ aux deux membres de l'égalité : $$x = b - a$$"
    },
    {
      q: "Comment savoir si une expression est une somme ou un produit ?",
      a: "On cherche la dernière opération à effectuer en respectant les priorités."
    },
    {
      q: "Qu'est-ce qu'un contre-exemple à une égalité ?",
      a: "Une valeur de la lettre pour laquelle les deux membres sont différents. Un seul suffit pour prouver que l'égalité n'est pas une identité."
    }
  ],
  "4G1": [
    {
      q: "Comment s'énonce l'égalité du théorème de Pythagore dans un triangle $ABC$ rectangle en $A$ ?",
      a: "$$BC^2 = AB^2 + AC^2$$ (Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés)."
    },
    {
      q: "À quoi sert la contraposée du théorème de Pythagore ?",
      a: "Elle sert à prouver qu'un triangle **n'est pas rectangle** lorsque le carré du plus grand côté est différent de la somme des carrés des deux autres."
    }
  ],
  "4G2": [
    {
      q: "Si un triangle est rectangle, où se situe le centre de son cercle circonscrit ?",
      a: "Au **milieu de son hypoténuse** (et le rayon vaut la moitié de l'hypoténuse)."
    },
    {
      q: "Comment s'énonce le théorème de la droite des milieux pour les longueurs ?",
      a: "Le segment joignant les milieux de deux côtés mesure la **moitié** du troisième côté : $$IJ = \\frac{1}{2} BC$$"
    }
  ],
  "4G3": [
    {
      q: "Comment se déplacent les points lors de la translation qui transforme $A$ en $B$ ?",
      a: "Tous de la même façon : même **direction** (celle de $(AB)$), même **sens** (de $A$ vers $B$) et même **longueur** ($AB$)."
    },
    {
      q: "Quelles grandeurs géométriques sont conservées par une translation ?",
      a: "Les **longueurs**, les **angles**, le **parallélisme** et les **aires**."
    }
  ],
  "4G4": [
    {
      q: "Quelle est la formule générale du volume d'une pyramide ou d'un cône de révolution ?",
      a: "$$\\mathcal{V} = \\frac{1}{3} \\times \\text{Aire de la base} \\times \\text{hauteur} = \\frac{\\mathcal{B} \\times h}{3}$$"
    },
    {
      q: "Quelle est la nature de la base d'un cône de révolution de rayon $R$ et quelle est son aire ?",
      a: "La base est un **disque** de rayon $R$, et son aire vaut $$\\mathcal{B} = \\pi \\times R^2$$"
    }
  ],
  "4D1": [
    {
      q: "Comment calcule-t-on la moyenne pondérée d'une série statistique ?",
      a: "$$\\text{Moyenne} = \\frac{\\text{Somme de (chaque valeur } \\times \\text{ effectif)}}{\\text{Effectif total}}$$"
    },
    {
      q: "(Pour aller plus loin) Qu'est-ce que l'étendue d'une série statistique ?",
      a: "$$\\text{Étendue} = \\text{Plus grande valeur} - \\text{Plus petite valeur}$$"
    }
  ],
  "4D2": [
    {
      q: "Si la probabilité d'un événement $A$ est $P(A)$, que vaut la probabilité de son événement contraire $\\bar{A}$ ?",
      a: "$$P(\\bar{A}) = 1 - P(A)$$"
    },
    {
      q: "(Pour aller plus loin) Dans un arbre de probabilités, que vaut la somme des probabilités issues d'un même nœud ?",
      a: "La somme des probabilités des branches issues d'un même nœud est toujours égale à **$1$**."
    }
  ],
  "4P1": [
    {
      q: "Que signifie partager une quantité selon le ratio $2 : 3$ ?",
      a: "On partage en $2 + 3 = 5$ parts égales : la 1ère partie vaut $\\frac{2}{5}$ et la 2ème vaut $\\frac{3}{5}$."
    },
    {
      q: "(Pour aller plus loin) Quel est le coefficient multiplicateur associé à une hausse de $20\\%$ ?",
      a: "$$1 + \\frac{20}{100} = 1{,}20$$ (Pour une baisse de $20\\%$, ce serait $1 - 0{,}20 = 0{,}80$)."
    }
  ],
  "4P2": [
    {
      q: "(Pour aller plus loin) Si $f(x) = 3x - 5$, que signifie calculer « l'image de $4$ » ?",
      a: "On remplace $x$ par $4$ : $$f(4) = 3 \\times 4 - 5 = 12 - 5 = 7$$ L'image de $4$ par $f$ est $7$."
    },
    {
      q: "Dans un tableau de valeurs, une colonne contient $x = 2$ et, en dessous, $y = 8$. Quelle est la valeur de départ ? la valeur obtenue ? Quel point du graphique correspond à cette colonne ?",
      a: "**$2$ est la valeur de départ** et **$8$ est la valeur obtenue**. Cette colonne correspond au point de coordonnées $(2 ; 8)$ : abscisse $2$, ordonnée $8$."
    }
  ],
  "4A1": [
    {
      q: "Dans Scratch, à quoi sert l'instruction conditionnelle « si ... alors ... sinon » ?",
      a: "Elle teste une **condition** : si elle est vraie, elle exécute le 1er bloc ; si elle est fausse, elle exécute le bloc sinon."
    },
    {
      q: "Dans Scratch, quelle est la différence entre une variable et un bloc d'instruction ?",
      a: "Une **variable** mémorise une valeur modifiable, tandis qu'une **instruction** ordonne une action."
    }
  ]
});
