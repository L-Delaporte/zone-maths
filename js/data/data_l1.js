/**
 * Données pédagogiques universitaires de Licence 1 de Mathématiques (S1 & S2)
 * Synthétisant les enseignements magistraux et travaux dirigés d'Algèbre et d'Analyse
 */

// Cours : un fichier par chapitre, js/data/cours/<id>.js

window.MATHS_EXERCISES_L1 = {
  "L1-LOG": [
    {
      "id": "L1-LOG-1",
      "tier": 1,
      "type": "mcq",
      "title": "Négation d'une assertion quantifiée",
      "skill": "Manipuler les quantificateurs universel et existentiel",
      "statement": "Quelle est la négation logique exacte de l'assertion : « $\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y > 0$ » ?",
      "options": [
        "$\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$",
        "$\\forall x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$",
        "$\\exists x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y \\le 0$",
        "$\\exists y \\in \\mathbb{R}, \\forall x \\in \\mathbb{R}, x + y \\le 0$"
      ],
      "correctIndex": 0,
      "answer": "$\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$",
      "hint1": "La négation échange $\\forall$ et $\\exists$ et inverse l'inégalité stricte en inégalité large.",
      "hint2": "$\\neg(\\forall x, P(x)) \\iff \\exists x, \\neg P(x)$.",
      "solution": "La négation de $\\forall x, \\exists y, P(x, y)$ est $\\exists x, \\forall y, \\neg P(x, y)$, soit ici $\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, x + y \\le 0$."
    },
    {
      "id": "L1-LOG-1b",
      "tier": 1,
      "type": "exact",
      "title": "Complémentaire d'une réunion",
      "skill": "Appliquer les lois de De Morgan sur un exemple fini",
      "statement": "Dans $E = \\{1, 2, 3, 4, 5, 6\\}$, on considère $A = \\{1, 2, 3, 4\\}$ et $B = \\{3, 4, 5\\}$. On note $\\overline{X}$ le complémentaire de $X$ dans $E$. L'ensemble $\\overline{A \\cup B}$ contient un seul élément. Lequel ?",
      "answer": "6",
      "acceptedAnswers": [
        "{6}"
      ],
      "placeholder": "Un nombre",
      "hint1": "Applique la loi de De Morgan : $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$, ou calcule d'abord $A \\cup B$.",
      "hint2": "On a $\\overline{A} = \\{5, 6\\}$ ; détermine $\\overline{B}$, puis l'intersection.",
      "solution": "$A \\cup B = \\{1, 2, 3, 4, 5\\}$, donc $\\overline{A \\cup B} = \\{6\\}$. On retrouve $\\overline{A} \\cap \\overline{B} = \\{5, 6\\} \\cap \\{1, 2, 6\\} = \\{6\\}$."
    },
    {
      "id": "L1-LOG-2",
      "tier": 2,
      "type": "mcq",
      "title": "Injectivité d'une fonction rationnelle",
      "skill": "Appliquer la définition de l'injectivité",
      "statement": "Soit $f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R}$ définie par $f(x) = \\frac{2x + 3}{x - 1}$. $f$ est-elle injective ?",
      "options": [
        "Oui, car $f(x) = f(x') \\implies x = x'$",
        "Non, car $f(0) = f(-1)$",
        "Non, car elle n'est pas définie en 1",
        "Oui, car elle est bornée"
      ],
      "correctIndex": 0,
      "answer": "Oui, car $f(x) = f(x') \\implies x = x'$",
      "hint1": "Pars de l'égalité $f(x) = f(x')$ et fais le produit en croix.",
      "hint2": "$(2x+3)(x'-1) = (2x'+3)(x-1) \\iff -2x + 3x' = -2x' + 3x \\iff 5x' = 5x$.",
      "solution": "On part de deux réels $x$ et $x'$ différents de $1$ tels que $f(x) = f(x')$, et on veut montrer que $x = x'$.\n$f(x) = f(x') \\iff (2x+3)(x'-1) = (2x'+3)(x-1)$. On développe et on simplifie : $-2x + 3x' = -2x' + 3x$, donc $5x' = 5x$ et $x = x'$.\nL'application $f$ est injective. (Elle n'est pas surjective : la valeur $2$ n'est jamais atteinte, car $2x + 3 = 2x - 2$ est impossible.)"
    },
    {
      "id": "L1-LOG-2b",
      "tier": 2,
      "type": "mcq",
      "title": "Non-injectivité et contre-exemple",
      "skill": "Démontrer la non-injectivité à l'aide d'un contre-exemple",
      "statement": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2 - 4x$. L'application $f$ est-elle injective ?",
      "options": [
        "Non, car $f(0) = f(4) = 0$ avec $0 \\neq 4$",
        "Oui, car sa courbe représentative est une parabole",
        "Oui, car son discriminant est strictement positif",
        "Non, car $f(1) = f(-1)$ avec $1 \\neq -1$"
      ],
      "correctIndex": 0,
      "answer": "Non, car $f(0) = f(4) = 0$ avec $0 \\neq 4$",
      "hint1": "Cherche deux réels distincts ayant la même image par $f$.",
      "hint2": "Résous l'équation $f(x) = 0 \\iff x(x - 4) = 0$.",
      "solution": "On a $f(0) = 0$ et $f(4) = 4^2 - 16 = 0$. Deux réels distincts $0$ et $4$ ont la même image $0$. L'application n'est donc pas injective. En revanche, $f(1) = -3$ et $f(-1) = 5$ sont différents : $1$ et $-1$ ne fournissent pas de contre-exemple."
    },
    {
      "id": "L1-LOG-2c",
      "tier": 2,
      "type": "mcq",
      "title": "Surjectivité et ensemble image",
      "skill": "Réfuter la surjectivité par l'absence d'antécédent",
      "statement": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = e^x$. L'application $f$ est-elle surjective ?",
      "options": [
        "Non, car aucun réel négatif ou nul (par ex. $-1$) n'a d'antécédent",
        "Oui, car tout $y > 0$ admet pour antécédent $\\ln(y)$",
        "Oui, car l'exponentielle est strictement croissante",
        "Non, car $f(0) = 1 \\neq 0$"
      ],
      "correctIndex": 0,
      "answer": "Non, car aucun réel négatif ou nul (par ex. $-1$) n'a d'antécédent",
      "hint1": "L'ensemble d'arrivée est $\\mathbb{R}$ tout entier.",
      "hint2": "Quel est le signe de $e^x$ pour tout réel $x$ ?",
      "solution": "Pour tout $x \\in \\mathbb{R}$, $e^x > 0$. Les réels négatifs ou nuls dans le codomaine $\\mathbb{R}$ (comme $-1$) n'ont aucun antécédent dans $\\mathbb{R}$. $f$ n'est donc pas surjective."
    },
    {
      "id": "L1-LOG-2d",
      "tier": 2,
      "type": "mcq",
      "title": "Surjectivité d'une fonction affine",
      "skill": "Prouver la surjectivité en calculant l'antécédent",
      "statement": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = 3x - 5$. L'application $f$ est-elle surjective ?",
      "options": [
        "Oui, car pour tout $y \\in \\mathbb{R}$, $x = \\frac{y+5}{3} \\in \\mathbb{R}$ est un antécédent",
        "Non, car elle ne s'annule qu'en un seul point",
        "Non, car la pente est non nulle",
        "Oui, mais uniquement pour les réels $y \\ge 0$"
      ],
      "correctIndex": 0,
      "answer": "Oui, car pour tout $y \\in \\mathbb{R}$, $x = \\frac{y+5}{3} \\in \\mathbb{R}$ est un antécédent",
      "hint1": "Soit $y \\in \\mathbb{R}$. Résous $y = 3x - 5$ d'inconnue $x$.",
      "hint2": "Isole $x$ : $3x = y + 5$. L'antécédent obtenu est-il un réel pour tout $y \\in \\mathbb{R}$ ?",
      "solution": "Pour tout $y \\in \\mathbb{R}$, l'équation $3x - 5 = y$ admet la solution $x = \\frac{y+5}{3}$, qui appartient bien à $\\mathbb{R}$. Tout élément du codomaine possède donc un antécédent : $f$ est surjective."
    },
    {
      "id": "L1-LOG-2e",
      "tier": 2,
      "type": "exact",
      "title": "Nombre de parties à p éléments",
      "skill": "Dénombrer des parties à l'aide des coefficients binomiaux",
      "statement": "Combien un ensemble à $7$ éléments possède-t-il de parties à $3$ éléments ?",
      "answer": "35",
      "placeholder": "Un nombre",
      "hint1": "Une partie n'est pas ordonnée : on compte des combinaisons $\\binom{n}{p}$.",
      "hint2": "Calcule $\\binom{7}{3} = \\dfrac{7 \\times 6 \\times 5}{3!}$.",
      "solution": "$\\binom{7}{3} = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = \\dfrac{210}{6} = 35$. L'ensemble a donc $35$ parties à $3$ éléments."
    },
    {
      "id": "L1-LOG-3",
      "tier": 3,
      "type": "exact",
      "title": "Relation d'équivalence et ensemble quotient",
      "skill": "Calculer le cardinal d'un ensemble quotient",
      "statement": "Sur $\\mathbb{Z}$, la relation $x \\mathcal{R} y \\iff x \\equiv y \\pmod 5$ est une relation d'équivalence. Combien y a-t-il d'éléments dans le quotient $\\mathbb{Z}/5\\mathbb{Z}$ ?",
      "answer": "5",
      "placeholder": "Un nombre",
      "hint1": "Chaque classe est déterminée par le reste de la division euclidienne par 5 : quels restes sont possibles ?",
      "hint2": "Deux entiers sont dans la même classe si et seulement s'ils ont le même reste ; compte les classes $\\bar{0}, \\bar{1}, \\dots$ distinctes.",
      "solution": "Chaque entier a un unique reste $r \\in \\{0, 1, 2, 3, 4\\}$ modulo 5. Il y a donc 5 classes d'équivalence disjointes, d'où $|\\mathbb{Z}/5\\mathbb{Z}| = 5$."
    },
    {
      "id": "L1-LOG-3b",
      "tier": 3,
      "type": "exact",
      "title": "Borne supérieure pour la divisibilité",
      "skill": "Déterminer une borne supérieure dans un ensemble ordonné",
      "statement": "On munit $\\mathbb{N}^{\\ast}$ de la relation d'ordre « divise ». Quelle est la borne supérieure de la partie $\\{4, 6\\}$ ?",
      "answer": "12",
      "placeholder": "Un nombre",
      "hint1": "Un majorant de $\\{4, 6\\}$ est un multiple commun de $4$ et $6$.",
      "hint2": "La borne supérieure est le plus petit majorant au sens de la divisibilité : parmi les multiples communs, cherche celui qui divise tous les autres.",
      "solution": "Les majorants de $\\{4, 6\\}$ sont les multiples communs de $4$ et $6$, c'est-à-dire les multiples de $\\operatorname{ppcm}(4, 6) = 12$. Le plus petit d'entre eux pour la divisibilité est $12$ : c'est la borne supérieure. (Le nombre $6$ n'est pas un majorant, car $4$ ne divise pas $6$.)"
    },
    {
      "id": "L1-LOG-3c",
      "tier": 3,
      "type": "mcq",
      "title": "Construction de Z : définir le produit",
      "skill": "Définir une opération sur un ensemble quotient à partir de représentants",
      "statement": "On construit $\\mathbb{Z}$ comme l'ensemble quotient $\\mathbb{N}^2/\\!\\sim$, où $(a, b) \\sim (a', b') \\iff a + b' = a' + b$, la classe de $(a, b)$ représentant l'entier « $a - b$ ». Quelle définition du produit $\\overline{(a, b)} \\times \\overline{(c, d)}$ convient ?",
      "options": [
        "$\\overline{(ac + bd,\\ ad + bc)}$",
        "$\\overline{(ac,\\ bd)}$",
        "$\\overline{(ad + bc,\\ ac + bd)}$",
        "$\\overline{(a + c,\\ b + d)}$"
      ],
      "correctIndex": 0,
      "answer": "$\\overline{(ac + bd,\\ ad + bc)}$",
      "hint1": "Développe formellement $(a - b)(c - d)$ et regroupe les termes positifs d'un côté, les termes négatifs de l'autre.",
      "hint2": "$(a - b)(c - d) = (ac + bd) - (\\dots)$ : complète, puis vérifie sur un exemple comme $(-1) \\times (-1)$, avec les représentants $(0, 1)$ et $(0, 1)$.",
      "solution": "On a $(a - b)(c - d) = (ac + bd) - (ad + bc)$, d'où la définition $\\overline{(a, b)} \\times \\overline{(c, d)} = \\overline{(ac + bd,\\ ad + bc)}$, dont on vérifie qu'elle ne dépend pas des représentants. Contrôle : $(-1) \\times (-1)$ donne $\\overline{(0 + 1,\\ 0 + 0)} = \\overline{(1, 0)} = 1$. La proposition $\\overline{(ad + bc,\\ ac + bd)}$ donne l'opposé du produit, $\\overline{(ac,\\ bd)}$ donnerait $\\overline{(0, 1)} = -1$ pour ce contrôle, et $\\overline{(a + c,\\ b + d)}$ est la somme."
    },
    {
      "id": "L1-LOG-4",
      "tier": 4,
      "type": "mcq",
      "title": "Image réciproque et intersection ensembliste",
      "skill": "Démontrer des identités ensemblistes formelles",
      "statement": "Soit $f : E \\to F$ une application, et $A, B \\subset F$. Que vaut l'image réciproque $f^{-1}(A \\cap B)$ ?",
      "options": [
        "$f^{-1}(A) \\cap f^{-1}(B)$",
        "$f^{-1}(A) \\cup f^{-1}(B)$",
        "$f^{-1}(A) \\setminus f^{-1}(B)$",
        "$\\emptyset$"
      ],
      "correctIndex": 0,
      "answer": "$f^{-1}(A) \\cap f^{-1}(B)$",
      "hint1": "$x \\in f^{-1}(A \\cap B) \\iff f(x) \\in A \\cap B$.",
      "hint2": "$f(x) \\in A \\text{ et } f(x) \\in B \\iff x \\in f^{-1}(A) \\text{ et } x \\in f^{-1}(B)$.",
      "solution": "On traduit l'appartenance, étape par étape :\n$x \\in f^{-1}(A \\cap B) \\iff f(x) \\in A \\cap B \\iff f(x) \\in A \\text{ et } f(x) \\in B \\iff x \\in f^{-1}(A) \\cap f^{-1}(B)$.\nDonc $f^{-1}(A \\cap B) = f^{-1}(A) \\cap f^{-1}(B)$ pour toute application $f$. Pour l'image **directe**, on a seulement $f(A \\cap B) \\subset f(A) \\cap f(B)$, avec égalité si $f$ est injective."
    },
    {
      "id": "L1-LOG-4b",
      "tier": 4,
      "type": "exact",
      "title": "Parties contenant un élément donné",
      "skill": "Construire une bijection pour dénombrer des parties",
      "statement": "Combien l'ensemble $\\{1, 2, \\dots, 10\\}$ possède-t-il de parties à $4$ éléments contenant l'élément $1$ ?",
      "answer": "84",
      "placeholder": "Un nombre",
      "hint1": "Une telle partie est déterminée par ses éléments autres que $1$.",
      "hint2": "Il reste $3$ éléments à choisir parmi les $9$ éléments de $\\{2, \\dots, 10\\}$.",
      "solution": "L'application $X \\mapsto X \\setminus \\{1\\}$ est une bijection des parties à $4$ éléments contenant $1$ vers les parties à $3$ éléments de $\\{2, \\dots, 10\\}$. Il y en a donc $\\binom{9}{3} = \\dfrac{9 \\times 8 \\times 7}{6} = 84$."
    }
  ],
  "L1-CMP": [
    {
      "id": "L1-CMP-1",
      "tier": 1,
      "type": "mcq",
      "title": "Racines 5-ièmes de l'unité",
      "skill": "Déterminer les racines n-ièmes de l'unité dans $\\mathbb{C}$",
      "statement": "Quelles sont les 5 racines 5-ièmes de l'unité dans $\\mathbb{C}$ (solutions de l'équation $z^5 = 1$) ?",
      "options": [
        "$\\left\\{ e^{i \\frac{2k\\pi}{5}} \\;\\middle|\\; k \\in \\{0, 1, 2, 3, 4\\} \\right\\}$",
        "$\\left\\{ e^{i \\frac{k\\pi}{5}} \\;\\middle|\\; k \\in \\{0, 1, 2, 3, 4\\} \\right\\}$",
        "$\\left\\{ e^{i \\frac{2k\\pi}{5}} \\;\\middle|\\; k \\in \\{1, 2, 3, 4, 5\\} \\right\\} \\cup \\{0\\}$",
        "$\\{1, -1, i, -i, 0\\}$"
      ],
      "correctIndex": 0,
      "answer": "$\\left\\{ e^{i \\frac{2k\\pi}{5}} \\;\\middle|\\; k \\in \\{0, 1, 2, 3, 4\\} \\right\\}$",
      "hint1": "Écris $z = re^{i\\theta}$ : l'équation $z^5 = 1$ impose $r^5 = 1$ et $5\\theta \\equiv 0 \\pmod{2\\pi}$.",
      "hint2": "On obtient $\\theta = \\frac{2k\\pi}{5}$ : pour quelles valeurs de $k$ obtient-on des racines deux à deux distinctes ?",
      "solution": "L'équation $z^5 = 1$ admet dans $\\mathbb{C}$ exactement 5 solutions distinctes données par $\\omega_k = e^{i \\frac{2k\\pi}{5}}$ pour $k \\in \\{0, 1, 2, 3, 4\\}$. Elles forment les éléments du groupe cyclique $\\mathbb{U}_5$."
    },
    {
      "id": "L1-CMP-1b",
      "tier": 1,
      "type": "mcq",
      "title": "Racines 4-ièmes de l'unité sous forme algébrique",
      "skill": "Calculer les éléments du groupe $\\mathbb{U}_4$",
      "statement": "Quel est l'ensemble $\\mathbb{U}_4$ des racines 4-ièmes de l'unité sous forme algébrique dans $\\mathbb{C}$ ?",
      "options": [
        "$\\{1, i, -1, -i\\}$",
        "$\\{1, -1\\}$",
        "$\\{1, i, -1\\}$",
        "$\\{1, i, -1, -i, 0\\}$"
      ],
      "correctIndex": 0,
      "answer": "$\\{1, i, -1, -i\\}$",
      "hint1": "Résous l'équation $z^4 = 1$ en factorisant $z^4 - 1 = (z^2 - 1)(z^2 + 1) = 0$.",
      "hint2": "Résous séparément $z^2 = 1$ et $z^2 = -1$ dans $\\mathbb{C}$.",
      "solution": "On a $z^4 - 1 = (z^2 - 1)(z^2 + 1) = (z - 1)(z + 1)(z - i)(z + i)$. Les 4 racines sont donc $1, i, -1, -i$."
    },
    {
      "id": "L1-CMP-1c",
      "tier": 1,
      "type": "exact",
      "title": "Somme des racines n-ièmes de l'unité",
      "skill": "Propriétés algébriques de $\\mathbb{U}_n$",
      "statement": "Pour tout entier $n \\ge 2$, que vaut la somme totale des $n$ racines $n$-ièmes de l'unité $S = \\sum_{k=0}^{n-1} e^{i \\frac{2k\\pi}{n}}$ ?",
      "answer": "0",
      "placeholder": "Un nombre",
      "hint1": "Somme des termes d'une suite géométrique de raison $\\omega = e^{i 2\\pi / n} \\ne 1$.",
      "hint2": "$\\sum_{k=0}^{n-1} \\omega^k = \\frac{1 - \\omega^n}{1 - \\omega}$. Que vaut $\\omega^n$ ?",
      "solution": "Posons $\\omega = e^{i \\frac{2\\pi}{n}}$. Comme $\\omega \\ne 1$ et $\\omega^n = 1$, la somme vaut $\\frac{1-\\omega^n}{1-\\omega} = \\frac{1-1}{1-\\omega} = 0$."
    },
    {
      "id": "L1-CMP-2",
      "tier": 2,
      "type": "exact",
      "title": "Polynôme du second degré à racine double",
      "skill": "Identifier une racine double et factoriser un carré parfait",
      "statement": "Factoriser complètement dans $\\mathbb{R}[X]$ le trinôme $P(X) = X^2 - 6X + 9$.",
      "answer": "(X-3)^2",
      "answerType": "factorisation",
      "placeholder": "Ex. : (X-1)(X+2)",
      "hint1": "Calcule le discriminant $\\Delta = b^2 - 4ac$ du trinôme.",
      "hint2": "Si $\\Delta = 0$, la racine $x_0 = -\\frac{b}{2a}$ est de multiplicité 2.",
      "solution": "Le discriminant est $\\Delta = (-6)^2 - 4(1)(9) = 36 - 36 = 0$. Il y a donc une unique racine réelle $x_0 = -\\frac{-6}{2} = 3$, de multiplicité 2 (racine double). D'où $P(X) = (X - 3)^2$."
    },
    {
      "id": "L1-CMP-2b",
      "tier": 2,
      "type": "exact",
      "title": "Polynôme de degré 3 avec racine double",
      "skill": "Détecter une racine double dans un polynôme de degré 3",
      "statement": "Factoriser complètement dans $\\mathbb{R}[X]$ le polynôme $P(X) = X^3 - 3X + 2$.",
      "answer": "(X-1)^2(X+2)",
      "answerType": "factorisation",
      "placeholder": "Ex. : (X-3)(X+1)^2",
      "hint1": "Vérifie si $1$ annule à la fois $P(X)$ et sa dérivée $P'(X) = 3X^2 - 3$.",
      "hint2": "Si $P(a) = 0$ et $P'(a) = 0$, alors $a$ est racine au moins double de $P$.",
      "solution": "On a $P(1) = 1 - 3 + 2 = 0$ et $P'(1) = 3(1)^2 - 3 = 0$. Donc $1$ est racine double de $P$. En effectuant la division euclidienne de $P(X)$ par $(X - 1)^2 = X^2 - 2X + 1$, on trouve le quotient $X + 2$. D'où $P(X) = (X - 1)^2 (X + 2)$."
    },
    {
      "id": "L1-CMP-2c",
      "tier": 2,
      "type": "mcq",
      "title": "Factorisation dans C[X] vs R[X]",
      "skill": "Factoriser un polynôme quadratique sans racine réelle",
      "statement": "Quelle est la décomposition en facteurs irréductibles de $P(X) = X^2 + 16$ dans $\\mathbb{C}[X]$ et dans $\\mathbb{R}[X]$ ?",
      "options": [
        "Dans $\\mathbb{C}[X]$ : $(X - 4i)(X + 4i)$ ; dans $\\mathbb{R}[X]$ : $X^2 + 16$ (irréductible)",
        "Dans $\\mathbb{C}[X]$ : $(X - 4)^2$ ; dans $\\mathbb{R}[X]$ : $(X - 4)(X + 4)$",
        "Dans $\\mathbb{C}[X]$ : $(X + 4i)^2$ ; dans $\\mathbb{R}[X]$ : $X^2 + 16$",
        "Irréductible à la fois dans $\\mathbb{C}[X]$ et dans $\\mathbb{R}[X]$"
      ],
      "correctIndex": 0,
      "answer": "Dans $\\mathbb{C}[X]$ : $(X - 4i)(X + 4i)$ ; dans $\\mathbb{R}[X]$ : $X^2 + 16$ (irréductible)",
      "hint1": "Dans $\\mathbb{R}$, le discriminant $\\Delta = -64 < 0$ : aucune racine réelle.",
      "hint2": "Dans $\\mathbb{C}$, écris $X^2 + 16 = X^2 - (4i)^2$.",
      "solution": "Dans $\\mathbb{R}[X]$, $X^2 + 16$ est irréductible car de degré 2 avec discriminant strictement négatif. Dans $\\mathbb{C}[X]$, il se scinde en facteurs de degré 1 : $X^2 - (4i)^2 = (X - 4i)(X + 4i)$."
    },
    {
      "id": "L1-CMP-3",
      "tier": 3,
      "type": "exact",
      "title": "Polynôme de degré 3 à racine double",
      "skill": "Détecter une racine double et factoriser un polynôme de degré 3",
      "statement": "Factoriser complètement dans $\\mathbb{R}[X]$ (produit de facteurs irréductibles) le polynôme $P(X) = X^3 - 5X^2 + 3X + 9$.",
      "answer": "(X-3)^2(X+1)",
      "answerType": "factorisation",
      "placeholder": "Ex. : (X-1)^2(X+2)",
      "hint1": "Calcule la dérivée $P'(X) = 3X^2 - 10X + 3$ et teste la racine candidate $X = 3$ dans $P$ et $P'$.",
      "hint2": "Comme $P(3) = 0$ et $P'(3) = 0$, $3$ est racine au moins double : effectue la division euclidienne de $P(X)$ par $(X - 3)^2 = X^2 - 6X + 9$.",
      "solution": "On teste $X = 3$ : $P(3) = 27 - 45 + 9 + 9 = 0$. Dérivée : $P'(X) = 3X^2 - 10X + 3 \\implies P'(3) = 27 - 30 + 3 = 0$. Donc $3$ est une racine au moins double. La division euclidienne de $P(X)$ par $(X - 3)^2 = X^2 - 6X + 9$ donne le quotient $X + 1$. D'où $P(X) = (X - 3)^2 (X + 1)$."
    },
    {
      "id": "L1-CMP-3b",
      "tier": 3,
      "type": "mcq",
      "title": "Factorisation de degré 4 dans $\\mathbb{R}[X]$ et $\\mathbb{C}[X]$",
      "skill": "Comparer la décomposition en irréductibles dans $\\mathbb{R}[X]$ et $\\mathbb{C}[X]$",
      "statement": "Quelle est la décomposition en facteurs irréductibles de $P(X) = X^4 - 16$ dans $\\mathbb{R}[X]$ et dans $\\mathbb{C}[X]$ ?",
      "options": [
        "Dans $\\mathbb{R}[X]$ : $(X - 2)(X + 2)(X^2 + 4)$ ; Dans $\\mathbb{C}[X]$ : $(X - 2)(X + 2)(X - 2i)(X + 2i)$",
        "Dans $\\mathbb{R}[X]$ : $(X - 2)^2 (X + 2)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 2)^4$",
        "Dans $\\mathbb{R}[X]$ : $(X^2 - 4)^2$ ; Dans $\\mathbb{C}[X]$ : $(X - 2)(X + 2)(X^2 + 4)$",
        "Dans $\\mathbb{R}[X]$ : $(X - 4)(X + 4)(X^2 + 4)$ ; Dans $\\mathbb{C}[X]$ : $(X - 4)(X + 4)(X - 4i)(X + 4i)$"
      ],
      "correctIndex": 0,
      "answer": "Dans $\\mathbb{R}[X]$ : $(X - 2)(X + 2)(X^2 + 4)$ ; Dans $\\mathbb{C}[X]$ : $(X - 2)(X + 2)(X - 2i)(X + 2i)$",
      "hint1": "Remarque que $X^4 - 16 = (X^2)^2 - 4^2$, puis applique la différence de deux carrés : $(X^2 - 4)(X^2 + 4)$.",
      "hint2": "Dans $\\mathbb{R}[X]$, factorise $X^2 - 4 = (X - 2)(X + 2)$ et conserve $X^2 + 4$ qui est irréductible ($\\Delta < 0$). Dans $\\mathbb{C}[X]$, factorise $X^2 + 4 = (X - 2i)(X + 2i)$.",
      "solution": "$X^4 - 16 = (X^2 - 4)(X^2 + 4) = (X - 2)(X + 2)(X^2 + 4)$. Le facteur $X^2 + 4$ n'a aucune racine réelle ($\\Delta = -16 < 0$), donc il est irréductible dans $\\mathbb{R}[X]$. Dans $\\mathbb{C}[X]$, il se factorise en $(X - 2i)(X + 2i)$."
    },
    {
      "id": "L1-CMP-3c",
      "tier": 3,
      "type": "exact",
      "title": "Polynôme de degré 4 à deux racines doubles",
      "skill": "Identifier deux racines doubles dans un polynôme de degré 4",
      "statement": "Factoriser complètement dans $\\mathbb{R}[X]$ le polynôme $P(X) = X^4 - 2X^2 + 1$.",
      "answer": "(X-1)^2(X+1)^2",
      "answerType": "factorisation",
      "placeholder": "Ex. : (X-3)^2(X+2)",
      "hint1": "Reconnais une identité remarquable $(X^2 - 1)^2$.",
      "hint2": "Puis factorise la différence de carrés à l'intérieur du carré.",
      "solution": "On reconnaît $X^4 - 2X^2 + 1 = (X^2 - 1)^2 = [(X - 1)(X + 1)]^2 = (X - 1)^2 (X + 1)^2$. Les racines $1$ et $-1$ sont donc toutes les deux des racines de multiplicité 2 (racines doubles)."
    },
    {
      "id": "L1-CMP-3d",
      "tier": 3,
      "type": "mcq",
      "title": "Factorisation d'un polynôme de degré 6 dans $\\mathbb{R}[X]$",
      "skill": "Factoriser un polynôme de degré 6 par changement de variable",
      "statement": "Quelle est la factorisation en produit de polynômes irréductibles dans $\\mathbb{R}[X]$ du polynôme $P(X) = X^6 - 9X^3 + 8$ ?",
      "options": [
        "$(X - 1)(X^2 + X + 1)(X - 2)(X^2 + 2X + 4)$",
        "$(X^3 - 1)(X^3 - 8)$",
        "$(X - 1)^3 (X - 2)^3$",
        "$(X - 1)(X + 1)(X - 2)(X + 2)(X^2 + 1)$"
      ],
      "correctIndex": 0,
      "answer": "$(X - 1)(X^2 + X + 1)(X - 2)(X^2 + 2X + 4)$",
      "hint1": "Effectue le changement de variable $Y = X^3$ pour factoriser le trinôme $Y^2 - 9Y + 8 = (Y - 1)(Y - 8)$.",
      "hint2": "Réinjecte $Y = X^3$, puis factorise $X^3 - 1$ et $X^3 - 8$ à l'aide de l'identité $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$.",
      "solution": "En posant $Y = X^3$, le polynôme devient $Y^2 - 9Y + 8 = (Y - 1)(Y - 8) = (X^3 - 1)(X^3 - 8)$. Or $X^3 - 1 = (X - 1)(X^2 + X + 1)$ et $X^3 - 8 = (X - 2)(X^2 + 2X + 4)$. Comme $\\Delta_1 = 1 - 4 = -3 < 0$ et $\\Delta_2 = 4 - 16 = -12 < 0$, les deux facteurs de degré 2 sont irréductibles dans $\\mathbb{R}[X]$."
    },
    {
      "id": "L1-CMP-3e",
      "tier": 3,
      "type": "mcq",
      "title": "Décomposition en éléments simples avec pôle double",
      "skill": "Identifier la forme générale d'une DES à pôle double",
      "statement": "Quelle est la forme générale théorique de la décomposition en éléments simples dans $\\mathbb{R}(X)$ de $F(X) = \\frac{1}{(X - 1)(X + 1)^2}$ ?",
      "options": [
        "$\\frac{a}{X - 1} + \\frac{b}{(X + 1)^2} + \\frac{c}{X + 1}$",
        "$\\frac{a}{X - 1} + \\frac{b}{(X + 1)^2}$",
        "$\\frac{a}{X - 1} + \\frac{bX + c}{(X + 1)^2}$",
        "$\\frac{a}{X - 1} + \\frac{b}{X + 1}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{a}{X - 1} + \\frac{b}{(X + 1)^2} + \\frac{c}{X + 1}$",
      "hint1": "Le pôle $-1$ est de multiplicité 2 (pôle double).",
      "hint2": "Chaque pôle multiple de multiplicité $m$ génère une somme de fractions $\\sum_{k=1}^m \\frac{\\alpha_k}{(X - a)^k}$.",
      "solution": "Le dénominateur admet le pôle simple $1$ et le pôle double $-1$. D'après le théorème fondamental de décomposition en éléments simples, le pôle double contribue par les deux termes $\\frac{b}{(X + 1)^2} + \\frac{c}{X + 1}$. D'où la forme $\\frac{a}{X - 1} + \\frac{b}{(X + 1)^2} + \\frac{c}{X + 1}$."
    },
    {
      "id": "L1-CMP-3f",
      "tier": 3,
      "type": "mcq",
      "title": "Degré 4 sans racine réelle : complétion du carré",
      "skill": "Factoriser par complétion du carré",
      "statement": "Quelle est la décomposition en facteurs irréductibles dans $\\mathbb{R}[X]$ du polynôme $Q(X) = X^4 + X^2 + 1$ ?",
      "options": [
        "$(X^2 - X + 1)(X^2 + X + 1)$",
        "$(X^2 + 1)^2$",
        "$(X^2 + X - 1)(X^2 - X - 1)$",
        "Irréductible dans $\\mathbb{R}[X]$"
      ],
      "correctIndex": 0,
      "answer": "$(X^2 - X + 1)(X^2 + X + 1)$",
      "hint1": "Complète le carré en écrivant : $X^4 + X^2 + 1 = (X^4 + 2X^2 + 1) - X^2 = (X^2 + 1)^2 - X^2$.",
      "hint2": "Applique ensuite l'identité remarquable $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 1$ et $B = X$, puis vérifie que les discriminants $\\Delta$ des deux trinômes sont strictement négatifs.",
      "solution": "On écrit $X^4 + X^2 + 1 = (X^2 + 1)^2 - X^2$. C'est une différence de carrés $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 1$ et $B = X$, soit $(X^2 + 1 - X)(X^2 + 1 + X) = (X^2 - X + 1)(X^2 + X + 1)$. Pour ces deux facteurs de degré 2, $\\Delta = 1 - 4 = -3 < 0$, ils sont donc irréductibles dans $\\mathbb{R}[X]$."
    },
    {
      "id": "L1-CMP-3g",
      "tier": 3,
      "type": "mcq",
      "title": "Degré 4 sans racine réelle : identité de Sophie Germain",
      "skill": "Appliquer l'identité de Sophie Germain",
      "statement": "Quelle est la factorisation en produit de polynômes irréductibles dans $\\mathbb{R}[X]$ du polynôme $Q(X) = X^4 + 4$ ?",
      "options": [
        "$(X^2 - 2X + 2)(X^2 + 2X + 2)$",
        "$(X^2 + 2)^2$",
        "$(X^2 - 2)(X^2 + 2)$",
        "Irréductible dans $\\mathbb{R}[X]$"
      ],
      "correctIndex": 0,
      "answer": "$(X^2 - 2X + 2)(X^2 + 2X + 2)$",
      "hint1": "Complète le carré en écrivant : $X^4 + 4 = (X^4 + 4X^2 + 4) - 4X^2 = (X^2 + 2)^2 - (2X)^2$.",
      "hint2": "Applique ensuite l'identité remarquable $A^2 - B^2 = (A - B)(A + B)$ avec $A = X^2 + 2$ et $B = 2X$, puis vérifie que les discriminants $\\Delta$ sont strictement négatifs.",
      "solution": "On applique l'identité de Sophie Germain : $X^4 + 4 = (X^2 + 2)^2 - (2X)^2 = (X^2 - 2X + 2)(X^2 + 2X + 2)$. Pour chaque trinôme, $\\Delta = 4 - 8 = -4 < 0$, donc ils sont tous deux irréductibles dans $\\mathbb{R}[X]$."
    },
    {
      "id": "L1-CMP-3h",
      "tier": 3,
      "type": "exact",
      "title": "Somme des carrés des racines d'un polynôme",
      "skill": "Utiliser les relations entre coefficients et racines",
      "statement": "Soient $a$, $b$, $c$ les trois racines complexes, comptées avec multiplicité, du polynôme $P(X) = X^3 - 2X^2 + 3X - 5$. Que vaut $a^2 + b^2 + c^2$ ?",
      "answer": "-2",
      "placeholder": "Un nombre",
      "hint1": "Lis sur les coefficients de $P$ les valeurs de $\\sigma_1 = a + b + c$ et $\\sigma_2 = ab + ac + bc$.",
      "hint2": "Développe $(a + b + c)^2$ pour exprimer $a^2 + b^2 + c^2$ à l'aide de $\\sigma_1$ et $\\sigma_2$.",
      "solution": "Les relations coefficients-racines donnent $\\sigma_1 = a + b + c = 2$ et $\\sigma_2 = ab + ac + bc = 3$. Comme $(a + b + c)^2 = a^2 + b^2 + c^2 + 2\\sigma_2$, on a $a^2 + b^2 + c^2 = \\sigma_1^2 - 2\\sigma_2 = 4 - 6 = -2$. Cette valeur est négative : les trois racines ne sont donc pas toutes réelles."
    },
    {
      "id": "L1-CMP-3i",
      "tier": 3,
      "type": "exact",
      "title": "Condition pour une racine double",
      "skill": "Traduire une divisibilité par $(X - \\alpha)^2$ avec la dérivée",
      "statement": "Les réels $a$ et $b$ sont choisis pour que $(X - 1)^2$ divise $P(X) = X^4 + aX + b$. Donner le couple $(a, b)$.\n\n*Écrire $(a ; b)$.*",
      "answer": "(-4 ; 3)",
      "placeholder": "(a ; b)",
      "hint1": "$(X - 1)^2$ divise $P$ si et seulement si $1$ est racine de $P$ et de $P'$.",
      "hint2": "Écris $P(1) = 0$ et calcule $P'(X)$ pour traduire $P'(1) = 0$.",
      "solution": "$(X - 1)^2$ divise $P$ si et seulement si $P(1) = P'(1) = 0$. Comme $P'(X) = 4X^3 + a$, on obtient $4 + a = 0$, soit $a = -4$, puis $P(1) = 1 + a + b = 0$ donne $b = 3$. Vérification : $X^4 - 4X + 3 = (X - 1)^2(X^2 + 2X + 3)$."
    },
    {
      "id": "L1-CMP-3j",
      "tier": 3,
      "type": "exact",
      "title": "Inverse modulo n par la relation de Bézout",
      "skill": "Calculer un inverse dans $\\mathbb{Z}/n\\mathbb{Z}$ avec l'algorithme d'Euclide",
      "statement": "Déterminer l'inverse de $\\bar{7}$ dans $\\mathbb{Z}/30\\mathbb{Z}$.\n\n*Écrire l'entier compris entre $0$ et $29$ qui représente cette classe.*",
      "answer": "13",
      "placeholder": "Un entier",
      "hint1": "$\\bar{7}$ est inversible car $\\mathrm{pgcd}(7, 30) = 1$ ; cherche une relation de Bézout $7u + 30v = 1$ par l'algorithme d'Euclide.",
      "hint2": "$30 = 4 \\times 7 + 2$ et $7 = 3 \\times 2 + 1$ : remonte ces égalités en partant de $1 = 7 - 3 \\times 2$.",
      "solution": "L'algorithme d'Euclide donne $30 = 4 \\times 7 + 2$ et $7 = 3 \\times 2 + 1$, donc $\\mathrm{pgcd}(7, 30) = 1$. En remontant : $1 = 7 - 3 \\times 2 = 7 - 3(30 - 4 \\times 7) = 13 \\times 7 - 3 \\times 30$. Ainsi $7 \\times 13 \\equiv 1 \\ [30]$ et l'inverse de $\\bar{7}$ est $\\overline{13}$. Contrôle : $7 \\times 13 = 91 = 3 \\times 30 + 1$."
    },
    {
      "id": "L1-CMP-4",
      "tier": 4,
      "type": "mcq",
      "title": "Polynôme de degré 6 admettant $i$ comme racine double",
      "skill": "Factoriser un polynôme réel connaissant une racine double complexe",
      "statement": "Soit le polynôme $P(X) = X^6 + X^5 + 3X^4 + 2X^3 + 3X^2 + X + 1 \\in \\mathbb{R}[X]$. Sachant que $i$ est racine double de $P$, quelle est sa factorisation en irréductibles dans $\\mathbb{R}[X]$ ?",
      "options": [
        "$(X^2 + 1)^2 (X^2 + X + 1)$",
        "$(X^2 + 1)(X^4 + X^3 + 2X^2 + X + 1)$",
        "$(X^2 + 1)^3$",
        "$(X^2 + 1)^2 (X - 1)(X + 1)$"
      ],
      "correctIndex": 0,
      "answer": "$(X^2 + 1)^2 (X^2 + X + 1)$",
      "hint1": "Comme $P$ est à coefficients réels, si $i$ est racine double, alors son conjugué $-i$ est également racine double.",
      "hint2": "Le produit $(X - i)^2 (X + i)^2 = [(X - i)(X + i)]^2 = (X^2 + 1)^2 = X^4 + 2X^2 + 1$ divise donc $P(X)$ dans $\\mathbb{R}[X]$. Effectue la division euclidienne.",
      "solution": "Comme $P \\in \\mathbb{R}[X]$, la conjugaison assure que $-i$ est également racine double de $P$. Ainsi, le polynôme $[(X - i)(X + i)]^2 = (X^2 + 1)^2 = X^4 + 2X^2 + 1$ divise $P(X)$. La division euclidienne de $P(X)$ par $X^4 + 2X^2 + 1$ donne pour quotient $X^2 + X + 1$. Ce trinôme ayant $\\Delta = 1 - 4 = -3 < 0$, il est irréductible dans $\\mathbb{R}[X]$. D'où $P(X) = (X^2 + 1)^2 (X^2 + X + 1)$."
    },
    {
      "id": "L1-CMP-4b",
      "tier": 4,
      "type": "mcq",
      "title": "Reste de division euclidienne par un carré $(X - 1)^2$",
      "skill": "Calculer le reste par dérivation ou formule de Taylor",
      "statement": "Pour tout entier $n \\ge 2$, quel est le reste de la division euclidienne de $A(X) = X^n$ par $B(X) = (X - 1)^2$ dans $\\mathbb{R}[X]$ ?",
      "options": [
        "$nX - (n - 1)$",
        "$nX + 1$",
        "$n(X - 1)^2$",
        "$X - n$"
      ],
      "correctIndex": 0,
      "answer": "$nX - (n - 1)$",
      "hint1": "Le diviseur $B(X) = (X - 1)^2$ étant de degré 2, le reste $R(X)$ est de degré inférieur ou égal à 1, donc de la forme $R(X) = aX + b$.",
      "hint2": "Écris l'égalité euclidienne $X^n = Q(X)(X - 1)^2 + aX + b$. Évalue cette égalité puis sa dérivée en $X = 1$ pour déterminer $a$ et $b$.",
      "solution": "Comme $\\deg((X - 1)^2) = 2$, le reste est de la forme $R(X) = aX + b$. On a $X^n = Q(X)(X - 1)^2 + aX + b$. En évaluant en $X = 1$ : $1 = a + b$. En dérivant : $n X^{n-1} = Q'(X)(X - 1)^2 + 2Q(X)(X - 1) + a$, d'où en $X = 1$ : $a = n$. On en déduit $b = 1 - n = -(n - 1)$, soit $R(X) = nX - (n - 1)$."
    },
    {
      "id": "L1-CMP-4c",
      "tier": 4,
      "type": "mcq",
      "title": "Détection des racines multiples par le PGCD(P, P')",
      "skill": "Relier les racines multiples au PGCD du polynôme et de sa dérivée",
      "statement": "Calculer $\\text{pgcd}(P, P')$ pour $P(X) = X^3 - 3X + 2$. Qu'en déduit-on rigoureusement sur les racines multiples de $P$ ?",
      "options": [
        "$\\text{pgcd}(P, P') = X - 1$ ; $1$ est racine double de $P$",
        "$\\text{pgcd}(P, P') = 1$ ; $P$ ne possède aucune racine multiple",
        "$\\text{pgcd}(P, P') = X + 1$ ; $-1$ est racine double de $P$",
        "$\\text{pgcd}(P, P') = (X - 1)^2$ ; $1$ est racine triple de $P$"
      ],
      "correctIndex": 0,
      "answer": "$\\text{pgcd}(P, P') = X - 1$ ; $1$ est racine double de $P$",
      "hint1": "Dérive $P$ : $P'(X) = 3X^2 - 3 = 3(X - 1)(X + 1)$.",
      "hint2": "Applique le théorème : les racines de $\\text{pgcd}(P, P')$ sont les racines multiples de $P$, avec multiplicité diminuée de 1.",
      "solution": "On a $P'(X) = 3(X^2 - 1) = 3(X - 1)(X + 1)$. Comme $P(1) = 1 - 3 + 2 = 0$ et $P(-1) = -1 + 3 + 2 = 4 \\neq 0$, le seul facteur commun unitaire est $\\text{pgcd}(P, P') = X - 1$. La racine $1$ est donc de multiplicité $1 + 1 = 2$ (racine double) pour $P$."
    },
    {
      "id": "L1-CMP-4d",
      "tier": 4,
      "type": "exact",
      "title": "DES avec partie entière et pôle double",
      "skill": "Déterminer la partie entière et le coefficient dominant d'un pôle double",
      "statement": "Soit $G(X) = \\frac{X^3 + 2}{(X - 1)^2 (X + 2)}$. Sa décomposition en éléments simples s'écrit $E + \\frac{\\alpha}{(X - 1)^2} + \\frac{\\beta}{X - 1} + \\frac{\\gamma}{X + 2}$, où $E$ est la partie entière, ici une constante.\n\nDonner le couple $(E, \\alpha)$.\n\n*Écrire $(E ; \\alpha)$, par exemple $(3 ; -2)$.*",
      "answer": "(1 ; 1)",
      "placeholder": "Ex. : (3 ; -2)",
      "hint1": "Compare le degré du numérateur et celui du dénominateur : ils sont égaux. Que vaut alors le quotient ?",
      "hint2": "Pour isoler $\\alpha$, multiplie $G(X)$ par $(X - 1)^2$ puis évalue l'expression restante en $X = 1$.",
      "solution": "**Partie entière.** On a $\\deg(X^3 + 2) = 3$ et $\\deg((X - 1)^2(X + 2)) = 3$. Le quotient des coefficients dominants vaut $1/1 = 1$, donc $E = 1$.\n**Coefficient $\\alpha$.** On multiplie par $(X - 1)^2$, puis on remplace $X$ par $1$ : $\\alpha = \\left[\\frac{X^3 + 2}{X + 2}\\right]_{X=1} = \\frac{1 + 2}{1 + 2} = 1$.\nDonc $E = 1$ et $\\alpha = 1$. Ce procédé donne aussi $\\gamma = \\left[\\frac{X^3 + 2}{(X - 1)^2}\\right]_{X=-2} = \\frac{-6}{9} = -\\frac{2}{3}$, mais pas $\\beta$ : il faut une autre valeur, par exemple $X = 0$."
    },
    {
      "id": "L1-CMP-4e",
      "tier": 4,
      "type": "exact",
      "title": "Reste d'une grande puissance par le petit théorème de Fermat",
      "skill": "Appliquer le petit théorème de Fermat pour réduire un exposant",
      "statement": "Quel est le reste de la division euclidienne de $3^{100}$ par $7$ ?",
      "answer": "4",
      "placeholder": "Un entier",
      "hint1": "$7$ est premier et ne divise pas $3$ : le petit théorème de Fermat donne $3^6 \\equiv 1 \\ [7]$.",
      "hint2": "Écris la division euclidienne $100 = 6 \\times 16 + 4$, puis $3^{100} = (3^6)^{16} \\times 3^4$.",
      "solution": "Comme $7$ est premier et ne divise pas $3$, le petit théorème de Fermat donne $3^6 \\equiv 1 \\ [7]$. Avec $100 = 6 \\times 16 + 4$, on obtient $3^{100} = (3^6)^{16} \\times 3^4 \\equiv 3^4 \\ [7]$. Or $3^4 = 81 = 11 \\times 7 + 4$. Le reste cherché est donc $4$."
    }
  ],
  "L1-MAT": [
    {
      "id": "L1-MAT-1",
      "tier": 1,
      "type": "exact",
      "title": "Condition d'inversibilité avec paramètre",
      "skill": "Condition d'inversibilité d'une matrice carrée",
      "statement": "Pour quelle valeur de $\\lambda \\in \\mathbb{R}$ la matrice $\\begin{pmatrix} \\lambda & 3 \\\\ 2 & 6 \\end{pmatrix}$ n'est-elle PAS inversible ?",
      "answer": "1",
      "placeholder": "λ = …",
      "hint1": "Une matrice carrée n'est pas inversible si et seulement si son déterminant est nul : $\\det(A) = 0$.",
      "hint2": "Calcule $\\det(A) = 6\\lambda - 3 \\times 2$, puis résous $\\det(A) = 0$.",
      "solution": "Le déterminant de la matrice est $\\det(A) = 6\\lambda - 3 \\times 2 = 6\\lambda - 6$. La matrice est non inversible si et seulement si $\\det(A) = 0 \\iff 6\\lambda = 6 \\iff \\lambda = 1$."
    },
    {
      "id": "L1-MAT-1b",
      "tier": 1,
      "type": "exact",
      "title": "Déterminant 2x2 et matrice inversible",
      "skill": "Calculer le déterminant d'une matrice 2x2 et tester son inversibilité",
      "statement": "Calculer le déterminant de la matrice $A = \\begin{pmatrix} 3 & 4 \\\\ 2 & 2 \\end{pmatrix}$.",
      "answer": "-2",
      "placeholder": "Un nombre",
      "hint1": "Formule du déterminant 2x2 : $\\det = ad - bc$.",
      "hint2": "Une matrice carrée est inversible si et seulement si son déterminant est non nul ($\\det(A) \\neq 0$).",
      "solution": "$\\det(A) = 3 \\times 2 - 4 \\times 2 = 6 - 8 = -2$. Comme $\\det(A) = -2 \\neq 0$, la matrice est inversible."
    },
    {
      "id": "L1-MAT-1c",
      "tier": 1,
      "type": "mcq",
      "title": "Déterminant 2x2 et matrice non inversible",
      "skill": "Identifier une matrice non inversible par son déterminant nul",
      "statement": "Calculer le déterminant de la matrice $A = \\begin{pmatrix} 2 & 6 \\\\ 1 & 3 \\end{pmatrix}$. $A$ est-elle inversible ?",
      "options": [
        "$\\det(A) = 0$, non inversible",
        "$\\det(A) = 0$, inversible",
        "$\\det(A) = 12$, inversible",
        "$\\det(A) = 6$, non inversible"
      ],
      "correctIndex": 0,
      "answer": "$\\det(A) = 0$, non inversible",
      "hint1": "Formule du déterminant 2x2 : $\\det(A) = ad - bc$.",
      "hint2": "Remarque que la première ligne est le double de la seconde ($L_1 = 2L_2$).",
      "solution": "$\\det(A) = 2 \\times 3 - 6 \\times 1 = 6 - 6 = 0$. Comme son déterminant est nul (les lignes sont liées), la matrice n'est pas inversible."
    },
    {
      "id": "L1-MAT-1d",
      "tier": 1,
      "type": "exact",
      "title": "Déterminant d'une matrice triangulaire",
      "skill": "Calculer le déterminant par produit des pivots",
      "statement": "Calculer le déterminant de la matrice triangulaire supérieure $T = \\begin{pmatrix} 3 & -2 & 1 \\\\ 0 & 2 & 5 \\\\ 0 & 0 & 0 \\end{pmatrix}$.",
      "answer": "0",
      "placeholder": "Un nombre",
      "hint1": "Pour toute matrice triangulaire, le déterminant est le produit de ses éléments diagonaux.",
      "hint2": "L'un des éléments diagonaux vaut 0 : que vaut le produit ?",
      "solution": "Pour une matrice triangulaire, le déterminant est le produit des coefficients de la diagonale : $\\det(T) = 3 \\times 2 \\times 0 = 0$. La matrice $T$ n'est donc pas inversible. On le voit aussi directement : sa dernière ligne est nulle."
    },
    {
      "id": "L1-MAT-2",
      "tier": 2,
      "type": "mcq",
      "title": "Produit matriciel",
      "skill": "Calculer le produit de deux matrices $2 \\times 2$",
      "statement": "Pour $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ et $B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, que vaut $AB$ ?",
      "options": [
        "$\\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
        "$\\begin{pmatrix} 1 & 2 \\\\ 1 & 0 \\end{pmatrix}$",
        "$\\begin{pmatrix} 0 & 2 \\\\ 1 & 1 \\end{pmatrix}$",
        "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
      "hint1": "Le coefficient $(i, j)$ de $AB$ est le produit de la ligne $i$ de $A$ par la colonne $j$ de $B$ : par exemple $(AB)_{11} = 1 \\times 0 + 2 \\times 1$.",
      "hint2": "Remarque : multiplier $A$ à droite par $B$ revient à échanger les deux colonnes de $A$.",
      "solution": "$AB = \\begin{pmatrix} 1 \\times 0 + 2 \\times 1 & 1 \\times 1 + 2 \\times 0 \\\\ 0 \\times 0 + 1 \\times 1 & 0 \\times 1 + 1 \\times 0 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 0 \\end{pmatrix}$."
    },
    {
      "id": "L1-MAT-5",
      "tier": 2,
      "type": "mcq",
      "title": "Format d'un produit matriciel et transposée",
      "skill": "Déterminer si un produit est défini et donner sa taille",
      "statement": "Soient $A$ et $B$ deux matrices de $\\mathcal{M}_{2,3}(\\mathbb{R})$. Laquelle des affirmations suivantes est vraie ?",
      "options": [
        "Le produit $\\,{}^t\\!A\\,B$ est défini et c'est une matrice carrée d'ordre $3$",
        "Le produit $AB$ est défini et c'est une matrice de $\\mathcal{M}_{2,3}(\\mathbb{R})$",
        "Le produit $A\\,{}^t\\!B$ est défini et c'est une matrice carrée d'ordre $3$",
        "Le produit $\\,{}^t\\!A\\,B$ n'est pas défini"
      ],
      "correctIndex": 0,
      "answer": "Le produit $\\,{}^t\\!A\\,B$ est défini et c'est une matrice carrée d'ordre $3$",
      "hint1": "Le produit $MN$ est défini si le nombre de colonnes de $M$ est égal au nombre de lignes de $N$ ; une matrice $n \\times p$ fois une matrice $p \\times q$ donne une matrice $n \\times q$.",
      "hint2": "$\\,{}^t\\!A$ est de taille $3 \\times 2$, et $B$ de taille $2 \\times 3$.",
      "solution": "$AB$ n'est pas défini : $A$ a $3$ colonnes et $B$ a $2$ lignes. $\\,{}^t\\!A \\in \\mathcal{M}_{3,2}(\\mathbb{R})$ et $B \\in \\mathcal{M}_{2,3}(\\mathbb{R})$, donc $\\,{}^t\\!A\\,B$ est défini, de taille $3 \\times 3$. Le produit $A\\,{}^t\\!B$ est aussi défini, mais de taille $2 \\times 2$."
    },
    {
      "id": "L1-MAT-3",
      "tier": 3,
      "type": "exact",
      "title": "Résolution d'un système par la méthode du pivot",
      "skill": "Échelonner puis résoudre un système linéaire $3 \\times 3$",
      "statement": "Le système $\\begin{cases} x + y + z = 6 \\\\ 2x + 3y + z = 11 \\\\ x - y + 2z = 5 \\end{cases}$ a une unique solution $(x, y, z)$. Donner le couple $(x, y)$.\n\n*Écrire $(x ; y)$.*",
      "answer": "(1 ; 2)",
      "placeholder": "(x ; y)",
      "hint1": "Utilise la première équation pour éliminer $x$ des deux autres : $L_2 \\leftarrow L_2 - 2L_1$ et $L_3 \\leftarrow L_3 - L_1$.",
      "hint2": "Tu obtiens $y - z = -1$ et $-2y + z = -1$ ; élimine $y$ de la dernière équation avec $L_3 \\leftarrow L_3 + 2L_2$.",
      "solution": "$L_2 \\leftarrow L_2 - 2L_1$ et $L_3 \\leftarrow L_3 - L_1$ donnent $y - z = -1$ et $-2y + z = -1$. Puis $L_3 \\leftarrow L_3 + 2L_2$ donne $-z = -3$. Le système échelonné $\\begin{cases} x + y + z = 6 \\\\ y - z = -1 \\\\ -z = -3 \\end{cases}$ a trois pivots : solution unique. En remontant : $z = 3$, $y = 2$, $x = 1$. Vérification dans la troisième équation : $1 - 2 + 6 = 5$."
    },
    {
      "id": "L1-MAT-4",
      "tier": 4,
      "type": "mcq",
      "title": "Inversion par élimination de Gauss-Jordan",
      "skill": "Calculer l'inverse d'une matrice $3 \\times 3$",
      "statement": "Quelle est la matrice inverse de $A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & 2 \\end{pmatrix}$ ?",
      "options": [
        "$\\begin{pmatrix} 3 & -2 & 1 \\\\ -2 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$",
        "$\\begin{pmatrix} 3 & 2 & 1 \\\\ 2 & 2 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}$",
        "$\\begin{pmatrix} -3 & 2 & -1 \\\\ 2 & -2 & 1 \\\\ -1 & 1 & -1 \\end{pmatrix}$",
        "$\\begin{pmatrix} 1 & -1 & 0 \\\\ -1 & 1 & -1 \\\\ 0 & -1 & 1 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\begin{pmatrix} 3 & -2 & 1 \\\\ -2 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$",
      "hint1": "Applique la méthode de Gauss-Jordan à $(A \\mid I_3)$ : commence par $L_2 \\leftarrow L_2 - L_1$.",
      "hint2": "Après $L_2 \\leftarrow L_2 - L_1$, la deuxième ligne devient $(0\\ \\ 1\\ \\ 1 \\mid -1\\ \\ 1\\ \\ 0)$ ; utilise-la pour éliminer le $1$ de la troisième ligne : $L_3 \\leftarrow L_3 - L_2$.",
      "solution": "Sur $(A \\mid I_3)$ : $L_2 \\leftarrow L_2 - L_1$ donne $(0\\ \\ 1\\ \\ 1 \\mid -1\\ \\ 1\\ \\ 0)$ ; $L_3 \\leftarrow L_3 - L_2$ donne $(0\\ \\ 0\\ \\ 1 \\mid 1\\ \\ -1\\ \\ 1)$ ; $L_2 \\leftarrow L_2 - L_3$ donne $(0\\ \\ 1\\ \\ 0 \\mid -2\\ \\ 2\\ \\ -1)$ ; enfin $L_1 \\leftarrow L_1 - L_2$ donne $(1\\ \\ 0\\ \\ 0 \\mid 3\\ \\ -2\\ \\ 1)$. Donc $A^{-1} = \\begin{pmatrix} 3 & -2 & 1 \\\\ -2 & 2 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$. Vérification : la deuxième ligne de $A$ fois la première colonne de $A^{-1}$ donne $3 - 4 + 1 = 0$, et de même $AA^{-1} = I_3$."
    }
  ],
  "L1-EV1": [
    {
      "id": "L1-EV1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Caractérisation d'un sous-espace vectoriel (SEV)",
      "skill": "Vérifier la condition $0_E \\in F$ et la stabilité par combinaison linéaire",
      "statement": "Lequel des ensembles suivants est un sous-espace vectoriel de $\\mathbb{R}^3$ ?",
      "options": [
        "$F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid 2x - 3y + z = 0\\}$",
        "$G = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x + y + z = 1\\}$",
        "$H = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x^2 + y^2 = z^2\\}$",
        "$K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid xy \\ge 0\\}$"
      ],
      "correctIndex": 0,
      "answer": "$F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid 2x - 3y + z = 0\\}$",
      "hint1": "Un s.e.v. doit contenir $(0,0,0)$ et être stable par combinaison linéaire.",
      "hint2": "Écarte $G$ (contient-il le vecteur nul ?), puis cherche pour $H$ et $K$ deux vecteurs dont la somme, ou un multiple, sort de l'ensemble.",
      "solution": "$F$ contient le vecteur nul $(0,0,0)$ et est défini par une équation linéaire homogène (forme linéaire). Pour $G$, $(0,0,0) \\notin G$. Pour $H$, la condition quadratique n'est pas stable par addition. Pour $K$, la multiplication par un scalaire ne pose pas de problème (car $(\\lambda x)(\\lambda y) = \\lambda^2 xy \\ge 0$), mais $K$ n'est pas stable par addition : $(1, 0, 0)$ et $(0, -1, 0)$ sont dans $K$, alors que leur somme $(1, -1, 0)$ vérifie $xy = -1 < 0$. Seul $F$ est un SEV (hyperplan vectoriel de dimension 2)."
    },
    {
      "id": "L1-EV1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Famille de vecteurs sans composante nulle dans $\\mathbb{R}^3$",
      "skill": "Tester l'indépendance linéaire de vecteurs sans coefficients nuls",
      "statement": "Dans $\\mathbb{R}^3$, la famille $\\mathcal{F} = (u, v, w)$, où $u = (1, 2, -1)$, $v = (2, -1, 3)$ et $w = (3, 1, 2)$, est-elle libre ou liée ?",
      "options": [
        "Liée, car $w = u + v$",
        "Libre, car aucun vecteur ne contient de coordonnée nulle",
        "Libre, car le déterminant de la famille vaut 1",
        "Génératrice sans être liée"
      ],
      "correctIndex": 0,
      "answer": "Liée, car $w = u + v$",
      "hint1": "Cherche une relation simple entre $u$, $v$ et $w$ : calcule par exemple $u + v$.",
      "hint2": "Une famille est liée dès qu'un vecteur s'exprime comme combinaison linéaire des autres.",
      "solution": "On a immédiatement $u + v = (1+2, \\, 2-1, \\, -1+3) = (3, 1, 2) = w$. La relation $u + v - w = 0_{\\mathbb{R}^3}$ fournit une combinaison linéaire non triviale à coefficients non nuls. La famille est donc liée (et son déterminant est nul)."
    },
    {
      "id": "L1-EV1-2b",
      "tier": 2,
      "type": "mcq",
      "title": "Base de $\\mathbb{R}^3$ sans coordonnée nulle",
      "skill": "Vérifier la liberté par calcul de déterminant non nul",
      "statement": "Dans $\\mathbb{R}^3$, la famille $\\mathcal{B} = (u, v, w)$, où $u = (1, 1, 2)$, $v = (2, -1, 1)$ et $w = (1, 3, 1)$, forme-t-elle une base de $\\mathbb{R}^3$ ?",
      "options": [
        "Oui, car c'est une famille libre (déterminant non nul égal à 9) de 3 vecteurs dans $\\mathbb{R}^3$",
        "Non, car 3 vecteurs sans composante nulle sont toujours liés",
        "Non, car le déterminant vaut 0",
        "Génératrice mais non libre"
      ],
      "correctIndex": 0,
      "answer": "Oui, car c'est une famille libre (déterminant non nul égal à 9) de 3 vecteurs dans $\\mathbb{R}^3$",
      "hint1": "Calcule le déterminant de la matrice formée par les trois vecteurs colonnes.",
      "hint2": "Dans un espace de dimension 3, 3 vecteurs libres forment automatiquement une base.",
      "solution": "Le déterminant de la matrice formée par ces vecteurs est $\\det(u, v, w) = 1((-1)(1) - (1)(3)) - 1((2)(1) - (1)(1)) + 2((2)(3) - (-1)(1)) = -4 - 1 + 14 = 9 \\neq 0$. La famille est donc libre. Comme $\\text{Card}(\\mathcal{B}) = 3 = \\dim(\\mathbb{R}^3)$, $\\mathcal{B}$ est une base de $\\mathbb{R}^3$."
    },
    {
      "id": "L1-EV1-5",
      "tier": 2,
      "type": "exact",
      "title": "Dimension d'un sous-espace défini par des équations",
      "skill": "Trouver une base d'un sous-espace de $\\mathbb{R}^4$",
      "statement": "Quelle est la dimension du sous-espace $F = \\{(x, y, z, t) \\in \\mathbb{R}^4 : x + y = 0 \\text{ et } z - t = 0\\}$ ?",
      "answer": "2",
      "placeholder": "Un entier",
      "hint1": "Exprime certaines coordonnées en fonction des autres, puis écris un vecteur quelconque de $F$ comme combinaison linéaire de vecteurs fixés.",
      "hint2": "$(x, y, z, t) \\in F \\iff y = -x$ et $t = z$ : écris $(x, -x, z, z)$ à l'aide de $x$ et de $z$.",
      "solution": "$(x, y, z, t) \\in F \\iff y = -x$ et $t = z$, donc $(x, y, z, t) = x(1, -1, 0, 0) + z(0, 0, 1, 1)$. La famille $\\big((1, -1, 0, 0), (0, 0, 1, 1)\\big)$ engendre $F$ et elle est libre (les vecteurs ne sont pas proportionnels) : c'est une base, et $\\dim F = 2$. On retrouve $4 - 2$ : deux équations indépendantes dans $\\mathbb{R}^4$."
    },
    {
      "id": "L1-EV1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Base et dimension d'un plan vectoriel de $\\mathbb{R}^3$",
      "skill": "Déterminer une base et la dimension d'un sous-espace cartésien",
      "statement": "Quelle est la dimension et une base du sous-espace $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x - 2y + z = 0\\}$ ?",
      "options": [
        "$\\dim(F) = 2$, de base $\\mathcal{B} = \\big((2, 1, 0), \\, (-1, 0, 1)\\big)$",
        "$\\dim(F) = 1$, de base $\\mathcal{B} = \\big((1, -2, 1)\\big)$",
        "$\\dim(F) = 3$, de base canonique de $\\mathbb{R}^3$",
        "$\\dim(F) = 2$, de base $\\mathcal{B} = \\big((1, 1, 1), \\, (0, 0, 0)\\big)$"
      ],
      "correctIndex": 0,
      "answer": "$\\dim(F) = 2$, de base $\\mathcal{B} = \\big((2, 1, 0), \\, (-1, 0, 1)\\big)$",
      "hint1": "Isole $x$ dans l'équation : $x = 2y - z$.",
      "hint2": "Décompose le vecteur $(x, y, z) = y(2, 1, 0) + z(-1, 0, 1)$.",
      "solution": "Un vecteur $(x, y, z)$ appartient à $F$ ssi $x = 2y - z$. Donc $(x, y, z) = (2y - z, y, z) = y(2, 1, 0) + z(-1, 0, 1)$. Les deux vecteurs $(2, 1, 0)$ et $(-1, 0, 1)$ ne sont pas colinéaires, ils sont libres et engendrent $F$. Ainsi, $\\dim(F) = 2$ et $\\big((2, 1, 0), (-1, 0, 1)\\big)$ est une base de $F$."
    },
    {
      "id": "L1-EV1-3b",
      "tier": 3,
      "type": "mcq",
      "title": "Sous-espaces supplémentaires et somme directe dans $\\mathbb{R}^3$",
      "skill": "Vérifier la condition de supplémentarité $F \\oplus D = \\mathbb{R}^3$",
      "statement": "Soit le plan vectoriel $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x + y + z = 0\\}$. Pour lequel des vecteurs suivants la droite $D = \\text{Vect}(u)$ vérifie-t-elle $F \\oplus D = \\mathbb{R}^3$ ?",
      "options": [
        "$u = (1, 1, 1)$",
        "$u = (1, -1, 0)$",
        "$u = (2, -1, -1)$",
        "Aucun de ces vecteurs"
      ],
      "correctIndex": 0,
      "answer": "$u = (1, 1, 1)$",
      "hint1": "$\\dim(F) + \\dim(D) = 2 + 1 = 3$. La somme est directe ssi $F \\cap D = \\{0\\}$.",
      "hint2": "La condition $F \\cap D = \\{0\\}$ équivaut au fait que le vecteur directeur $u$ n'appartient pas au plan $F$.",
      "solution": "Comme $\\dim(F) = 2$ et $\\dim(D) = 1$, la somme des dimensions vaut 3. Pour que la somme soit directe, il faut et suffit que le vecteur directeur $u$ n'appartienne pas à $F$. Pour $u = (1, 1, 1)$, $1+1+1 = 3 \\neq 0$, donc $u \\notin F$. Ainsi $F \\cap D = \\{0\\}$ et $F \\oplus D = \\mathbb{R}^3$."
    },
    {
      "id": "L1-EV1-4",
      "tier": 4,
      "type": "exact",
      "title": "Formule de Grassmann et intersection d'hyperplans dans $\\mathbb{R}^4$",
      "skill": "Calculer la dimension d'une intersection de sous-espaces",
      "statement": "Soient $F$ et $G$ deux sous-espaces vectoriels distincts de dimension 3 dans $\\mathbb{R}^4$. Que vaut la dimension de $F \\cap G$ ?",
      "answer": "2",
      "placeholder": "Un entier",
      "hint1": "Formule de Grassmann : $\\dim(F \\cap G) = \\dim F + \\dim G - \\dim(F+G)$.",
      "hint2": "Comme $F \\neq G$ et $\\dim F = 3$, l'espace somme $F + G$ est de dimension 4.",
      "solution": "Comme $F \\neq G$ et $F \\subset F + G \\subset \\mathbb{R}^4$, la dimension de $F+G$ est strictement supérieure à 3, donc $\\dim(F+G) = 4$. D'après la formule de Grassmann : $\\dim(F \\cap G) = \\dim(F) + \\dim(G) - \\dim(F + G) = 3 + 3 - 4 = 2$."
    },
    {
      "id": "L1-EV1-4b",
      "tier": 4,
      "type": "mcq",
      "title": "Somme directe des matrices symétriques et antisymétriques",
      "skill": "Maîtriser la décomposition $\\mathcal{M}_n(\\mathbb{R}) = \\mathcal{S}_n(\\mathbb{R}) \\oplus \\mathcal{A}_n(\\mathbb{R})$",
      "statement": "Dans l'espace $\\mathcal{M}_n(\\mathbb{R})$, quelles sont les dimensions respectives des sous-espaces $\\mathcal{S}_n(\\mathbb{R})$ (symétriques) et $\\mathcal{A}_n(\\mathbb{R})$ (antisymétriques) ?",
      "options": [
        "$\\dim \\mathcal{S}_n = \\frac{n(n+1)}{2}$ et $\\dim \\mathcal{A}_n = \\frac{n(n-1)}{2}$, avec $\\mathcal{S}_n \\oplus \\mathcal{A}_n = \\mathcal{M}_n(\\mathbb{R})$",
        "$\\dim \\mathcal{S}_n = n^2 - n$ et $\\dim \\mathcal{A}_n = n$",
        "$\\dim \\mathcal{S}_n = \\frac{n^2}{2}$ et $\\dim \\mathcal{A}_n = \\frac{n^2}{2}$",
        "$\\dim \\mathcal{S}_n = n$ et $\\dim \\mathcal{A}_n = n - 1$"
      ],
      "correctIndex": 0,
      "answer": "$\\dim \\mathcal{S}_n = \\frac{n(n+1)}{2}$ et $\\dim \\mathcal{A}_n = \\frac{n(n-1)}{2}$, avec $\\mathcal{S}_n \\oplus \\mathcal{A}_n = \\mathcal{M}_n(\\mathbb{R})$",
      "hint1": "Une matrice symétrique a $n$ termes diagonaux et $\\frac{n(n-1)}{2}$ termes au-dessus.",
      "hint2": "Pour une matrice antisymétrique, la diagonale est obligatoirement nulle.",
      "solution": "Pour une matrice symétrique, les coefficients sous la diagonale sont déterminés par ceux du dessus : il y a $n + \\frac{n(n-1)}{2} = \\frac{n(n+1)}{2}$ paramètres libres. Pour une matrice antisymétrique, la diagonale est nulle et il y a $\\frac{n(n-1)}{2}$ paramètres libres. La somme de leurs dimensions donne bien $\\frac{n(n+1)}{2} + \\frac{n(n-1)}{2} = n^2 = \\dim \\mathcal{M}_n(\\mathbb{R})$ et leur intersection est réduite à la matrice nulle."
    }
  ],
  "L1-APP": [
    {
      "id": "L1-APP-1",
      "tier": 1,
      "type": "exact",
      "title": "Calcul concret de l'image d'un vecteur par une application linéaire",
      "skill": "Évaluer une application linéaire définie sur $\\mathbb{R}^2$",
      "statement": "Soit $f : \\mathbb{R}^2 \\to \\mathbb{R}^2$ définie par $f(x, y) = (2x - 3y, \\, x + 4y)$. Quelle est l'image du vecteur $u = (1, -2)$ par $f$ ?\n\n*Écrire $(x ; y)$.*",
      "answer": "(8 ; -7)",
      "placeholder": "(x ; y)",
      "hint1": "Remplace $x$ par 1 et $y$ par -2 dans chaque composante de la formule.",
      "hint2": "Première composante : $2(1) - 3(-2)$ ; seconde composante : $1 + 4(-2)$. Attention aux signes.",
      "solution": "On applique la définition de l'application : $f(1, -2) = (2(1) - 3(-2), \\, 1 + 4(-2)) = (2 + 6, \\, 1 - 8) = (8, -7)$."
    },
    {
      "id": "L1-APP-1b",
      "tier": 1,
      "type": "exact",
      "title": "Dérivation linéaire concrète dans $\\mathbb{R}_2[X]$",
      "skill": "Appliquer un opérateur linéaire sur des polynômes",
      "statement": "Soit l'application linéaire de dérivation $D : \\mathbb{R}_2[X] \\to \\mathbb{R}_1[X]$ définie par $D(P) = P'$. Quelle est l'image de $P(X) = 3X^2 - 5X + 4$ ?",
      "answer": "6X-5",
      "answerType": "developpement",
      "placeholder": "Ex. : 2X+1",
      "hint1": "Dérive terme à terme par linéarité, sachant que $(X^2)' = 2X$ et $(X)' = 1$.",
      "hint2": "La constante disparaît lors de la dérivation.",
      "solution": "Par linéarité de la dérivation : $D(3X^2 - 5X + 4) = 3(X^2)' - 5(X)' + (4)' = 3(2X) - 5(1) + 0 = 6X - 5$."
    },
    {
      "id": "L1-APP-4b",
      "tier": 1,
      "type": "mcq",
      "title": "Équivalences fondamentales en dimension finie",
      "skill": "Maîtriser le théorème reliant injectivité, surjectivité et bijectivité",
      "statement": "Soit $E$ un espace vectoriel de dimension FINIE $n$, et $f \\in \\mathcal{L}(E)$ un endomorphisme. Laquelle des affirmations suivantes est TOUJOURS vraie ?",
      "options": [
        "$f \\text{ est injectif} \\iff f \\text{ est surjectif} \\iff f \\text{ est bijectif}$",
        "$f \\text{ injectif} \\implies f = \\text{Id}_E$",
        "L'équivalence entre injectivité et surjectivité reste vraie même en dimension infinie",
        "$f \\text{ surjectif} \\implies \\text{Ker}(f) = E$"
      ],
      "correctIndex": 0,
      "answer": "$f \\text{ est injectif} \\iff f \\text{ est surjectif} \\iff f \\text{ est bijectif}$",
      "hint1": "Utilise le théorème du rang : $\\dim(E) = \\dim(\\text{Ker} f) + \\text{rg}(f)$.",
      "hint2": "Comme l'espace de départ et d'arrivée ont la même dimension finie : $\\dim(\\text{Ker} f) = 0 \\iff \\text{rg}(f) = \\dim(E)$.",
      "solution": "D'après le Théorème du Rang : $\\dim(E) = \\dim(\\text{Ker} f) + \\text{rg}(f)$. Comme départ et arrivée ont la même dimension finie $n$ : $f$ injectif $\\iff \\text{Ker}(f) = \\{0\\} \\iff \\text{rg}(f) = n = \\dim(E) \\iff f$ surjectif. Attention : ceci est faux en dimension infinie (par exemple l'opérateur de dérivation sur $\\mathbb{R}[X]$ est surjectif mais non injectif)."
    },
    {
      "id": "L1-APP-2",
      "tier": 2,
      "type": "mcq",
      "title": "Noyau, image et surjectivité concrète : $\\mathbb{R}^3 \\to \\mathbb{R}^2$",
      "skill": "Déterminer explicitement le noyau et déduire rang et surjectivité",
      "statement": "Soit l'application linéaire $f : \\mathbb{R}^3 \\to \\mathbb{R}^2$ définie par $f(x, y, z) = (x + y, \\, y - z)$. Quel est son noyau $\\text{Ker}(f)$, et $f$ est-elle injective ou surjective ?",
      "options": [
        "$\\text{Ker}(f) = \\text{Vect}((-1, 1, 1))$ : $f$ n'est pas injective, mais elle est surjective (rang = 2)",
        "$\\text{Ker}(f) = \\{(0, 0, 0)\\}$ : $f$ est injective et surjective (isomorphisme)",
        "$\\text{Ker}(f) = \\text{Vect}((1, 1, 1))$ : $f$ est injective mais non surjective",
        "$\\text{Ker}(f) = \\mathbb{R}^3$ : $f$ est l'application nulle"
      ],
      "correctIndex": 0,
      "answer": "$\\text{Ker}(f) = \\text{Vect}((-1, 1, 1))$ : $f$ n'est pas injective, mais elle est surjective (rang = 2)",
      "hint1": "Résous $f(x, y, z) = (0, 0) \\iff x + y = 0$ et $y - z = 0$.",
      "hint2": "On obtient $x = -y$ et $z = y$ : écris $(x, y, z)$ en fonction de $y$ seul, puis applique le théorème du rang pour la surjectivité.",
      "solution": "On résout $f(x, y, z) = (0, 0)$ :\n$\\begin{cases} x + y = 0 \\\\ y - z = 0 \\end{cases} \\iff \\begin{cases} x = -y \\\\ z = y \\end{cases}$. Ainsi $(x, y, z) = (-y, y, y) = y(-1, 1, 1)$.\nLe noyau est la droite vectorielle $\\text{Ker}(f) = \\text{Vect}((-1, 1, 1))$, de dimension 1. Comme $\\text{Ker}(f) \\neq \\{0\\}$, $f$ n'est pas injective. Par le théorème du rang, $\\text{rg}(f) = \\dim(\\mathbb{R}^3) - \\dim(\\text{Ker} f) = 3 - 1 = 2 = \\dim(\\mathbb{R}^2)$, donc $f$ est surjective."
    },
    {
      "id": "L1-APP-2b",
      "tier": 2,
      "type": "mcq",
      "title": "Noyau, image et injectivité concrète : $\\mathbb{R}^2 \\to \\mathbb{R}^3$",
      "skill": "Prouver l'injectivité d'une application de rang 2",
      "statement": "Soit l'application linéaire $g : \\mathbb{R}^2 \\to \\mathbb{R}^3$ définie par $g(x, y) = (x, \\, y, \\, x + y)$. Quel est son noyau $\\text{Ker}(g)$, et $g$ est-elle injective ou surjective ?",
      "options": [
        "$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est injective mais n'est pas surjective (rang = 2 < 3)",
        "$\\text{Ker}(g) = \\text{Vect}((1, -1))$ : $g$ n'est pas injective mais est surjective",
        "$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est bijective (isomorphisme)",
        "$\\text{Ker}(g) = \\mathbb{R}^2$ : le rang vaut 0"
      ],
      "correctIndex": 0,
      "answer": "$\\text{Ker}(g) = \\{(0, 0)\\}$ : $g$ est injective mais n'est pas surjective (rang = 2 < 3)",
      "hint1": "Résous $g(x, y) = (0, 0, 0)$ : que t'apprennent les deux premières composantes ?",
      "hint2": "Applique le théorème du rang : $\\text{rg}(g) = \\dim(\\mathbb{R}^2) - \\dim \\text{Ker}(g)$, puis compare à $\\dim(\\mathbb{R}^3) = 3$.",
      "solution": "On a $g(x, y) = (0, 0, 0) \\iff x=0, y=0, x+y=0 \\iff (x, y) = (0, 0)$. Le noyau est réduit à l'origine : $\\text{Ker}(g) = \\{(0, 0)\\}$, donc $g$ est injective. Par le théorème du rang, $\\text{rg}(g) = 2 - 0 = 2$. Comme l'espace d'arrivée $\\mathbb{R}^3$ est de dimension 3, $\\text{rg}(g) < 3$, donc $g$ n'est pas surjective."
    },
    {
      "id": "L1-APP-3",
      "tier": 3,
      "type": "mcq",
      "title": "Matrice de dérivation dans une base de polynômes",
      "skill": "Représenter un opérateur linéaire dans une base",
      "statement": "Pour $D : \\mathbb{R}_2[X] \\to \\mathbb{R}_2[X], P \\mapsto P'$, quelle est la trace et la structure de sa matrice dans la base $(1, X, X^2)$ ?",
      "options": [
        "Trace nulle et matrice triangulaire supérieure stricte nilpotente",
        "Trace égale à 3 et matrice inversible",
        "Trace égale à 2 et matrice diagonale",
        "Trace nulle et matrice orthogonale"
      ],
      "correctIndex": 0,
      "answer": "Trace nulle et matrice triangulaire supérieure stricte nilpotente",
      "hint1": "$D(1) = 0$, $D(X) = 1$, $D(X^2) = 2X$.",
      "hint2": "La matrice est $\\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix}$. Que valent ses coefficients diagonaux ? Calcule $M^3$.",
      "solution": "Dans la base canonique $(1, X, X^2)$ :\n$D(1) = 0$, $D(X) = 1$, $D(X^2) = 2X$.\nLa matrice est donc $M = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix}$. C'est une matrice triangulaire supérieure stricte : sa diagonale est nulle, sa trace vaut 0, et elle est nilpotente d'indice 3 ($M^3 = 0$)."
    },
    {
      "id": "L1-APP-5",
      "tier": 3,
      "type": "mcq",
      "title": "Rang et noyau à partir d'une matrice",
      "skill": "Déterminer le rang et le noyau d'un endomorphisme de $\\mathbb{R}^3$",
      "statement": "Soit $f \\in \\mathcal{L}(\\mathbb{R}^3)$ de matrice $\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 0 & 1 \\end{pmatrix}$ dans la base canonique. Que valent le rang et le noyau de $f$ ?",
      "options": [
        "$\\operatorname{rg}(f) = 2$ et $\\operatorname{Ker}(f) = \\operatorname{Vect}\\big((1, 1, -1)\\big)$",
        "$\\operatorname{rg}(f) = 3$ et $\\operatorname{Ker}(f) = \\{(0, 0, 0)\\}$",
        "$\\operatorname{rg}(f) = 1$ et $\\dim \\operatorname{Ker}(f) = 2$",
        "$\\operatorname{rg}(f) = 2$ et $\\operatorname{Ker}(f) = \\operatorname{Vect}\\big((1, 2, 1)\\big)$"
      ],
      "correctIndex": 0,
      "answer": "$\\operatorname{rg}(f) = 2$ et $\\operatorname{Ker}(f) = \\operatorname{Vect}\\big((1, 1, -1)\\big)$",
      "hint1": "Le rang de $f$ est le rang de la famille des colonnes : cherche une relation linéaire entre elles, puis applique le théorème du rang.",
      "hint2": "La troisième colonne est la somme des deux premières, et les deux premières ne sont pas proportionnelles.",
      "solution": "Notons $C_1, C_2, C_3$ les colonnes : $C_3 = C_1 + C_2$, et $C_1 = (1, 2, 1)$, $C_2 = (2, 4, 0)$ ne sont pas proportionnelles. Donc $\\operatorname{rg}(f) = 2$ et, par le théorème du rang, $\\dim \\operatorname{Ker}(f) = 3 - 2 = 1$. La relation $C_1 + C_2 - C_3 = 0$ signifie $f(1, 1, -1) = (0, 0, 0)$ : $\\operatorname{Ker}(f) = \\operatorname{Vect}\\big((1, 1, -1)\\big)$. Le vecteur $(1, 2, 1)$ est la première colonne, c'est-à-dire $f(1, 0, 0)$ : il est dans l'image, pas dans le noyau."
    },
    {
      "id": "L1-APP-4",
      "tier": 4,
      "type": "mcq",
      "title": "Caractérisation algébrique des projecteurs",
      "skill": "Caractériser les projecteurs $p^2 = p$ et la décomposition de l'espace",
      "statement": "Soit $p \\in \\mathcal{L}(E)$. Quelle relation caractérise le fait que $p$ est un projecteur, et quelle est la décomposition associée de $E$ ?",
      "options": [
        "$p^2 = p$ et $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$",
        "$p^2 = \\text{Id}_E$ et $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$",
        "$p^2 = 0$ et $E = \\text{Ker}(p) + \\text{Im}(p)$",
        "$p^3 = p$ et $\\text{Ker}(p) = \\text{Im}(p)$"
      ],
      "correctIndex": 0,
      "answer": "$p^2 = p$ et $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$",
      "hint1": "Un projecteur vérifie $p \\circ p = p$ (idempotence).",
      "hint2": "Tout vecteur s'écrit de façon unique $x = (x - p(x)) + p(x)$.",
      "solution": "Un endomorphisme est un projecteur ssi $p^2 = p$. On a alors $E = \\text{Ker}(p) \\oplus \\text{Im}(p)$ : tout $x$ s'écrit $x = (x - p(x)) + p(x)$, avec $p(x - p(x)) = p(x) - p^2(x) = 0$, et si $y = p(z)$ vérifie $p(y) = 0$, alors $y = p(z) = p^2(z) = p(y) = 0$. La projection se fait sur $\\text{Im}(p)$ parallèlement à $\\text{Ker}(p)$. La relation $s^2 = \\text{Id}_E$ caractérise quant à elle les symétries vectorielles."
    },
    {
      "id": "L1-APP-6",
      "tier": 4,
      "type": "exact",
      "title": "Endomorphisme de carré nul",
      "skill": "Relier image et noyau pour majorer un rang",
      "statement": "Soit $f \\in \\mathcal{L}(\\mathbb{R}^3)$ tel que $f \\circ f = 0$ et $f \\neq 0$. Que vaut $\\operatorname{rg}(f)$ ?",
      "answer": "1",
      "placeholder": "Un entier",
      "hint1": "Traduis $f \\circ f = 0$ par une inclusion entre $\\operatorname{Im}(f)$ et $\\operatorname{Ker}(f)$, puis utilise le théorème du rang.",
      "hint2": "$f \\circ f = 0$ donne $\\operatorname{Im}(f) \\subset \\operatorname{Ker}(f)$, donc $\\operatorname{rg}(f) \\le \\dim \\operatorname{Ker}(f) = 3 - \\operatorname{rg}(f)$.",
      "solution": "Pour tout $x$, $f(f(x)) = 0$, donc $\\operatorname{Im}(f) \\subset \\operatorname{Ker}(f)$ et $\\operatorname{rg}(f) \\le \\dim \\operatorname{Ker}(f) = 3 - \\operatorname{rg}(f)$ (théorème du rang). Ainsi $2\\operatorname{rg}(f) \\le 3$, soit $\\operatorname{rg}(f) \\le 1$. Comme $f \\neq 0$, $\\operatorname{rg}(f) \\ge 1$ : $\\operatorname{rg}(f) = 1$. Exemple : $f(x, y, z) = (z, 0, 0)$."
    }
  ],
  "L1-REL": [
    {
      "id": "L1-REL-1a",
      "tier": 1,
      "type": "mcq",
      "title": "Borne supérieure et absence de maximum",
      "skill": "Déterminer la borne supérieure d'un ensemble de réels et vérifier l'existence du maximum",
      "statement": "Quelle est la borne supérieure dans $\\mathbb{R}$ de l'ensemble $A = \\left\\{ 1 - \\frac{1}{n} \\;\\middle|\\; n \\in \\mathbb{N}^* \\right\\}$, et $A$ admet-il un maximum ?",
      "options": [
        "$\\sup(A) = 1$ et $\\max(A)$ n'existe pas",
        "$\\sup(A) = 1$ et $\\max(A) = 1$",
        "$\\sup(A) = 0$ et $\\max(A) = 0$",
        "$\\sup(A) = +\\infty$"
      ],
      "correctIndex": 0,
      "answer": "$\\sup(A) = 1$ et $\\max(A)$ n'existe pas",
      "hint1": "Pour tout $n \\ge 1$, $1 - 1/n < 1$, donc 1 majore strictement $A$.",
      "hint2": "La suite converge vers 1, mais la valeur 1 n'est jamais atteinte pour un $n$ fini.",
      "solution": "1 est le plus petit des majorants de $A$, donc $\\sup(A) = 1$. Comme $1 \\notin A$ (l'équation $1 - 1/n = 1$ n'a pas de solution dans $\\mathbb{N}^*$), le plus grand élément $\\max(A)$ n'existe pas."
    },
    {
      "id": "L1-REL-1b",
      "tier": 1,
      "type": "mcq",
      "title": "Borne inférieure et minimum d'un intervalle",
      "skill": "Distinguer borne inférieure et minimum sur un intervalle semi-ouvert",
      "statement": "Soit l'intervalle $I = ]-2 ; 5]$. Quelles sont les bornes $\\inf(I)$, $\\sup(I)$ et les extrema $\\min(I)$, $\\max(I)$ ?",
      "options": [
        "$\\inf(I) = -2$ (pas de min), et $\\sup(I) = \\max(I) = 5$",
        "$\\inf(I) = \\min(I) = -2$, et $\\sup(I) = \\max(I) = 5$",
        "$\\inf(I) = -2$ (pas de min), et $\\sup(I) = 5$ (pas de max)",
        "$\\inf(I) = -1$ et $\\sup(I) = 4$"
      ],
      "correctIndex": 0,
      "answer": "$\\inf(I) = -2$ (pas de min), et $\\sup(I) = \\max(I) = 5$",
      "hint1": "Regarde si les bornes appartiennent à l'intervalle selon l'orientation des crochets.",
      "hint2": "Le crochet est ouvert en $-2$ (donc $-2 \\notin I$) et fermé en $5$ (donc $5 \\in I$).",
      "solution": "$-2$ est le plus grand minorant de $I$ : $\\inf(I) = -2$. Comme $-2 \\notin I$, $\\min(I)$ n'existe pas. En revanche, $5$ est un majorant et $5 \\in I$, donc $\\sup(I) = \\max(I) = 5$."
    },
    {
      "id": "L1-REL-1c",
      "tier": 1,
      "type": "mcq",
      "title": "Borne inférieure et absence de minimum",
      "skill": "Déterminer la borne inférieure d'une suite strictement positive tendant vers 0",
      "statement": "Soit la partie $A = \\left\\{ \\frac{1}{n} \\;\\middle|\\; n \\in \\mathbb{N}^* \\right\\}$. Quelles sont les bornes et extrema de $A$ ?",
      "options": [
        "$\\sup(A) = \\max(A) = 1$ et $\\inf(A) = 0$ (aucun minimum)",
        "$\\sup(A) = 1$ et $\\inf(A) = \\min(A) = 0$",
        "$\\sup(A) = +\\infty$ et $\\inf(A) = 0$",
        "$\\sup(A) = 1$ et $\\inf(A) = -\\infty$"
      ],
      "correctIndex": 0,
      "answer": "$\\sup(A) = \\max(A) = 1$ et $\\inf(A) = 0$ (aucun minimum)",
      "hint1": "Pour $n=1$, $1/1 = 1 \\in A$ et tous les autres termes sont plus petits.",
      "hint2": "Pour tout $n \\ge 1$, $1/n > 0$, donc 0 n'est jamais atteint.",
      "solution": "Pour tout $n \\ge 1$, $0 < 1/n \\le 1$. La valeur 1 est atteinte pour $n=1$, d'où $\\sup(A) = \\max(A) = 1$. La suite tend vers 0, d'où $\\inf(A) = 0$. Mais $0 \\notin A$, donc $A$ n'admet aucun minimum."
    },
    {
      "id": "L1-REL-1d",
      "tier": 1,
      "type": "mcq",
      "title": "Condition d'existence du maximum",
      "skill": "Comprendre le lien fondamental entre borne supérieure et plus grand élément",
      "statement": "Soit $A \\subset \\mathbb{R}$ une partie non vide et majorée. Sous quelle condition nécessaire et suffisante le plus grand élément $\\max(A)$ existe-t-il ?",
      "options": [
        "$\\sup(A) \\in A$",
        "$A$ est un intervalle fermé",
        "$A$ est un ensemble fini",
        "$\\sup(A) > 0$"
      ],
      "correctIndex": 0,
      "answer": "$\\sup(A) \\in A$",
      "hint1": "Par définition, le maximum doit appartenir à l'ensemble et être supérieur ou égal à tous ses éléments.",
      "hint2": "La borne supérieure $\\sup(A)$ est le plus petit des majorants.",
      "solution": "Par définition, $M = \\max(A) \\iff (M \\in A \\text{ et } \\forall x \\in A, x \\le M)$. Comme $\\sup(A)$ est un majorant de $A$, si $\\sup(A) \\in A$, c'est un élément de $A$ qui majore $A$, donc c'est le maximum $\\max(A)$. La condition est $\\sup(A) \\in A$."
    },
    {
      "id": "L1-REL-2a",
      "tier": 2,
      "type": "mcq",
      "title": "Caractérisation en epsilon de la borne supérieure",
      "skill": "Formaliser et manipuler la définition en $\\varepsilon$ de $\\sup(A)$",
      "statement": "Soit $A \\subset \\mathbb{R}$ une partie non vide et majorée. Quelle est la caractérisation en $\\varepsilon$ exacte de $M = \\sup(A)$ ?",
      "options": [
        "$(\\forall x \\in A, x \\le M) \\quad \\text{et} \\quad (\\forall \\varepsilon > 0, \\exists x \\in A, M - \\varepsilon < x \\le M)$",
        "$(\\forall x \\in A, x < M) \\quad \\text{et} \\quad (\\forall \\varepsilon > 0, \\exists x \\in A, M - \\varepsilon < x < M)$",
        "$\\forall \\varepsilon > 0, \\forall x \\in A, M - \\varepsilon < x \\le M$",
        "$(\\forall x \\in A, x \\le M) \\quad \\text{et} \\quad (\\exists \\varepsilon > 0, \\exists x \\in A, M - \\varepsilon < x)$"
      ],
      "correctIndex": 0,
      "answer": "$(\\forall x \\in A, x \\le M) \\quad \\text{et} \\quad (\\forall \\varepsilon > 0, \\exists x \\in A, M - \\varepsilon < x \\le M)$",
      "hint1": "1. $M$ doit être un majorant de $A$.",
      "hint2": "2. Aucun réel strictement inférieur à $M$ ne peut être un majorant de $A$.",
      "solution": "$M = \\sup(A)$ est le plus petit des majorants : $M$ majore $A$ ($\\forall x \\in A, x \\le M$), et dès qu'on soustrait un réel arbitraire $\\varepsilon > 0$, $M - \\varepsilon$ n'est plus un majorant, ce qui assure l'existence d'un $x \\in A$ tel que $M - \\varepsilon < x$."
    },
    {
      "id": "L1-REL-2b",
      "tier": 2,
      "type": "mcq",
      "title": "Densité de Q et D dans R",
      "skill": "Comprendre et appliquer la densité des rationnels et décimaux dans R",
      "statement": "On sait que, pour tous réels $x < y$, il existe un rationnel $r$ et un nombre décimal $d$ tels que $x < r < y$ et $x < d < y$. Quelle propriété de $\\mathbb{Q}$ et de $\\mathbb{D}$ cet énoncé exprime-t-il ?",
      "options": [
        "La densité de $\\mathbb{Q}$ et $\\mathbb{D}$ dans $\\mathbb{R}$",
        "La compacité du segment $[x ; y]$",
        "La dénombrabilité du corps $\\mathbb{R}$",
        "L'absence de borne supérieure"
      ],
      "correctIndex": 0,
      "answer": "La densité de $\\mathbb{Q}$ et $\\mathbb{D}$ dans $\\mathbb{R}$",
      "hint1": "Tout intervalle ouvert non vide $]x ; y[$ rencontre $\\mathbb{Q}$ et $\\mathbb{D}$.",
      "hint2": "Par la propriété d'Archimède, il existe $q \\in \\mathbb{N}^*$ tel que $q(y - x) > 1$, puis $p = \\lfloor qx \\rfloor + 1$ donne $x < p/q < y$.",
      "solution": "Une partie $A \\subset \\mathbb{R}$ est dense dans $\\mathbb{R}$ si tout intervalle ouvert non vide contient au moins un élément de $A$. C'est le cas pour $\\mathbb{Q}$ et pour l'ensemble des nombres décimaux $\\mathbb{D} = \\{p/10^q \\mid p \\in \\mathbb{Z}, q \\in \\mathbb{N}\\}$."
    },
    {
      "id": "L1-REL-2c",
      "tier": 2,
      "type": "mcq",
      "title": "Propriétés algébriques : Borne supérieure de la somme A + B",
      "skill": "Appliquer la relation $\\sup(A + B) = \\sup(A) + \\sup(B)$",
      "statement": "Soient $A$ et $B$ deux parties non vides et majorées de $\\mathbb{R}$. Que vaut la borne supérieure de $A + B = \\{a + b \\mid a \\in A, b \\in B\\}$ ?",
      "options": [
        "$\\sup(A + B) = \\sup(A) + \\sup(B)$",
        "$\\sup(A + B) = \\max(\\sup A, \\sup B)$",
        "$\\sup(A + B) \\le \\sup(A) + \\sup(B)$ avec inégalité stricte possible",
        "$\\sup(A + B) = \\sup(A) \\times \\sup(B)$"
      ],
      "correctIndex": 0,
      "answer": "$\\sup(A + B) = \\sup(A) + \\sup(B)$",
      "hint1": "Pour tout $a \\in A$ et $b \\in B$, $a + b \\le \\sup(A) + \\sup(B)$.",
      "hint2": "Pour tout $\\varepsilon > 0$, approche $\\sup(A)$ à $\\varepsilon/2$ près et $\\sup(B)$ à $\\varepsilon/2$ près.",
      "solution": "$\\sup(A) + \\sup(B)$ est un majorant de $A + B$. De plus, pour tout $\\varepsilon > 0$, il existe $a \\in A$ et $b \\in B$ tels que $a > \\sup(A) - \\varepsilon/2$ et $b > \\sup(B) - \\varepsilon/2$, d'où $a + b > \\sup(A) + \\sup(B) - \\varepsilon$. Ainsi $\\sup(A + B) = \\sup(A) + \\sup(B)$."
    },
    {
      "id": "L1-REL-3a",
      "tier": 3,
      "type": "mcq",
      "title": "Propriété d'Archimède dans R",
      "skill": "Formaliser et manipuler le caractère archimédien de R",
      "statement": "La propriété d'Archimède affirme : pour tout $a > 0$ et tout $x \\in \\mathbb{R}$, il existe $n \\in \\mathbb{N}$ tel que $n a > x$. Soit $\\varepsilon > 0$. Pour démontrer que $\\inf \\left\\{ \\frac{1}{n} \\mid n \\in \\mathbb{N}^* \\right\\} = 0$, on cherche un entier $n \\ge 1$ tel que $\\frac{1}{n} < \\varepsilon$. Quelle application de la propriété fournit directement cet entier ?",
      "options": [
        "$a = \\varepsilon$ et $x = 1$ : il existe $n$ tel que $n \\varepsilon > 1$",
        "$a = 1$ et $x = \\varepsilon$ : il existe $n$ tel que $n > \\varepsilon$",
        "$a = \\varepsilon$ et $x = 0$ : il existe $n$ tel que $n \\varepsilon > 0$",
        "$a = \\frac{1}{\\varepsilon}$ et $x = 1$ : il existe $n$ tel que $\\frac{n}{\\varepsilon} > 1$"
      ],
      "correctIndex": 0,
      "answer": "$a = \\varepsilon$ et $x = 1$ : il existe $n$ tel que $n \\varepsilon > 1$",
      "hint1": "Réécris l'objectif $\\frac{1}{n} < \\varepsilon$ sans fraction, sous la forme $n a > x$, puis identifie $a$ et $x$.",
      "hint2": "Comme $n > 0$, tu peux multiplier les deux membres de $\\frac{1}{n} < \\varepsilon$ par $n$ sans changer le sens de l'inégalité.",
      "solution": "La propriété appliquée à $a = \\varepsilon > 0$ et $x = 1$ fournit $n \\in \\mathbb{N}$ tel que $n \\varepsilon > 1$. On a $n \\ne 0$ (sinon $0 > 1$), donc $n \\ge 1$, et en divisant par $n > 0$ : $\\frac{1}{n} < \\varepsilon$. Les autres choix donnent $n > \\varepsilon$ ou seulement $n \\ge 1$, ce qui ne majore pas $\\frac{1}{n}$ par $\\varepsilon$. Comme $0$ minore l'ensemble et que $\\varepsilon$ ne le minore pour aucun $\\varepsilon > 0$, sa borne inférieure est $0$."
    },
    {
      "id": "L1-REL-3b",
      "tier": 3,
      "type": "exact",
      "title": "Ensemble à deux indices : Bornes de { 1/n - 1/m }",
      "skill": "Calculer la borne supérieure et inférieure d'un ensemble indexé par deux entiers",
      "statement": "Soit la partie $A = \\left\\{ \\frac{1}{n} - \\frac{1}{m} \\;\\middle|\\; n, m \\in \\mathbb{N}^* \\right\\}$. Donner sa borne inférieure et sa borne supérieure.\n\n*Écrire $(\\inf ; \\sup)$, par exemple $(0 ; 2)$.*",
      "answer": "(-1 ; 1)",
      "placeholder": "(inf ; sup)",
      "hint1": "Pour maximiser la différence, fais $n=1$ et fais tendre $m \\to +\\infty$.",
      "hint2": "Pour tous $n, m \\ge 1$, on a $0 < \\frac{1}{n} \\le 1$ et $0 < \\frac{1}{m} \\le 1$ : encadre la différence, puis cherche si l'on peut s'approcher des deux bornes autant que l'on veut.",
      "solution": "Pour tout $n, m \\ge 1$, $-1 \\le -1/m < 1/n - 1/m < 1/n \\le 1$. En fixant $n=1$ et en faisant tendre $m \\to +\\infty$, $1 - 1/m \\to 1$, donc $\\sup(A) = 1$. L'égalité $1/n - 1/m = 1$ exigerait $1/n > 1$, impossible, donc pas de max. De même pour $m=1, n \\to +\\infty$, $\\inf(A) = -1$ sans minimum."
    },
    {
      "id": "L1-REL-3c",
      "tier": 3,
      "type": "mcq",
      "title": "Densité des irrationnels dans R",
      "skill": "Prouver que l'ensemble des irrationnels est dense dans R",
      "statement": "Soient deux réels $x < y$. Comment prouve-t-on l'existence d'un nombre irrationnel dans l'intervalle $]x ; y[$ ?",
      "options": [
        "En prenant un rationnel non nul $r \\in \\left]\\frac{x}{\\sqrt{2}} ; \\frac{y}{\\sqrt{2}}\\right[$, puis $r\\sqrt{2} \\in ]x ; y[$ est irrationnel",
        "En constatant que le milieu $(x + y)/2$ est toujours un irrationnel",
        "Parce que tout intervalle de réels est un ensemble fini",
        "Cette propriété n'est vraie que pour des intervalles de longueur $> 1$"
      ],
      "correctIndex": 0,
      "answer": "En prenant un rationnel non nul $r \\in \\left]\\frac{x}{\\sqrt{2}} ; \\frac{y}{\\sqrt{2}}\\right[$, puis $r\\sqrt{2} \\in ]x ; y[$ est irrationnel",
      "hint1": "Pense à multiplier un rationnel par un irrationnel comme $\\sqrt{2}$.",
      "hint2": "Si $r \\in \\mathbb{Q}^*$, alors $r\\sqrt{2} \\notin \\mathbb{Q}$.",
      "solution": "Par densité de $\\mathbb{Q}$, l'intervalle $\\left]\\frac{x}{\\sqrt{2}} ; \\frac{y}{\\sqrt{2}}\\right[$ contient une infinité de rationnels, donc au moins un rationnel non nul $r$ : $\\frac{x}{\\sqrt{2}} < r < \\frac{y}{\\sqrt{2}}$. En multipliant par $\\sqrt{2} > 0$, $x < r\\sqrt{2} < y$. Comme $r \\in \\mathbb{Q}^*$ et $\\sqrt{2} \\notin \\mathbb{Q}$, le produit $r\\sqrt{2}$ est irrationnel."
    },
    {
      "id": "L1-REL-4a",
      "tier": 4,
      "type": "mcq",
      "title": "Complétude de Dedekind : Q vs R",
      "skill": "Prouver la valeur d'une borne supérieure et l'absence de maximum dans Q",
      "statement": "Soit la partie $A = \\{x \\in \\mathbb{Q} \\mid x < \\sqrt{2}\\}$. Que vaut $\\sup(A)$ dans $\\mathbb{R}$, et $A$ admet-il un plus grand élément ?",
      "options": [
        "$\\sup(A) = \\sqrt{2}$ et $A$ n'admet aucun plus grand élément",
        "$\\sup(A) = \\sqrt{2}$ et $\\max(A) = \\sqrt{2}$",
        "$\\sup(A) = 1{,}414$ et $\\max(A)$ n'existe pas",
        "$A$ n'est pas majorée dans $\\mathbb{R}$"
      ],
      "correctIndex": 0,
      "answer": "$\\sup(A) = \\sqrt{2}$ et $A$ n'admet aucun plus grand élément",
      "hint1": "Par définition, $\\sqrt{2}$ majore $A$.",
      "hint2": "Par densité de $\\mathbb{Q}$ dans $\\mathbb{R}$, pour tout $\\varepsilon > 0$, il existe un rationnel dans $]\\sqrt{2}-\\varepsilon ; \\sqrt{2}[$. Comme $\\sqrt{2} \\notin \\mathbb{Q}$, $\\sqrt{2} \\notin A$.",
      "solution": "L'ensemble $A$ est majoré par $\\sqrt{2}$. Par densité de $\\mathbb{Q}$ dans $\\mathbb{R}$, pour tout $\\varepsilon > 0$, il existe $r \\in \\mathbb{Q}$ tel que $\\sqrt{2} - \\varepsilon < r < \\sqrt{2}$. Comme $r < \\sqrt{2}$, $r \\in A$. Donc $\\sup(A) = \\sqrt{2}$. Comme $\\sqrt{2} \\notin \\mathbb{Q}$, $\\sqrt{2} \\notin A$, d'où $A$ n'admet pas de plus grand élément."
    },
    {
      "id": "L1-REL-4b",
      "tier": 4,
      "type": "mcq",
      "title": "Théorème des segments emboîtés de Cantor",
      "skill": "Démontrer l'existence d'un point d'intersection par les suites adjacentes et la complétude",
      "statement": "Soit $([a_n ; b_n])_{n \\in \\mathbb{N}}$ une suite décroissante pour l'inclusion de segments telle que $\\lim_{n \\to +\\infty} (b_n - a_n) = 0$. Que vaut l'intersection $\\bigcap_{n \\in \\mathbb{N}} [a_n ; b_n]$ ? (On admet ici le théorème des suites adjacentes, démontré au chapitre L1-SUI, partie 4.)",
      "options": [
        "C'est un singleton $\\{\\ell\\}$ où $\\ell = \\sup(a_n) = \\inf(b_n)$",
        "C'est l'ensemble vide $\\emptyset$",
        "C'est le segment $[a_0 ; b_0]$",
        "C'est un intervalle ouvert $]\\ell - \\varepsilon ; \\ell + \\varepsilon[$"
      ],
      "correctIndex": 0,
      "answer": "C'est un singleton $\\{\\ell\\}$ où $\\ell = \\sup(a_n) = \\inf(b_n)$",
      "hint1": "$(a_n)$ est croissante et majorée par $b_0$, $(b_n)$ est décroissante et minorée par $a_0$.",
      "hint2": "Comme $b_n - a_n \\to 0$, les deux suites sont adjacentes et convergent vers une même limite $\\ell$.",
      "solution": "Les suites $(a_n)$ et $(b_n)$ sont adjacentes ; d'après le théorème des suites adjacentes (chapitre L1-SUI, partie 4), $(a_n)$ croît vers $\\ell = \\sup(a_n)$ et $(b_n)$ décroît vers $\\ell = \\inf(b_n)$. Pour tout $n$, $\\ell \\in [a_n ; b_n]$, donc $\\ell \\in \\bigcap_n [a_n ; b_n]$. De plus, si $x, y$ appartenaient à l'intersection, $|x - y| \\le b_n - a_n \\to 0$, donc $x = y = \\ell$. L'intersection est le singleton $\\{\\ell\\}$."
    },
    {
      "id": "L1-REL-4c",
      "tier": 4,
      "type": "mcq",
      "title": "Sous-groupes additifs de R : Discrets vs Denses",
      "skill": "Classer les sous-groupes de $(\\mathbb{R}, +)$ et caractériser la densité",
      "statement": "D'après le théorème de classification des sous-groupes additifs de $(\\mathbb{R}, +)$, quelle alternative est TOUJOURS vraie pour tout sous-groupe $G \\subset \\mathbb{R}$ ?",
      "options": [
        "Soit $G = a\\mathbb{Z}$ avec $a \\ge 0$ (discret), soit $G$ est dense dans $\\mathbb{R}$",
        "Soit $G$ est fini, soit $G = \\mathbb{R}$",
        "$G$ est obligatoirement un sous-espace vectoriel de $\\mathbb{R}$",
        "Tout sous-groupe infini de $\\mathbb{R}$ est égal à $\\mathbb{R}$"
      ],
      "correctIndex": 0,
      "answer": "Soit $G = a\\mathbb{Z}$ avec $a \\ge 0$ (discret), soit $G$ est dense dans $\\mathbb{R}$",
      "hint1": "Traite à part le cas $G = \\{0\\}$ ; sinon, $G \\cap \\mathbb{R}_+^*$ est non vide et l'on pose $a = \\inf(G \\cap \\mathbb{R}_+^*)$.",
      "hint2": "Si $a > 0$, montre que $a \\in G$ et que tout élément de $G$ est un multiple entier de $a$ ; si $a = 0$, que dire des multiples d'un $g \\in G$ très petit ?",
      "solution": "Si $G = \\{0\\}$, alors $G = 0\\mathbb{Z}$, ce qui relève de la première alternative avec $a = 0$. Sinon, $G$ contient un réel $x \\neq 0$, donc aussi $|x|$ (car $-x \\in G$) : $G \\cap \\mathbb{R}_+^*$ est non vide et minorée par $0$, et l'on pose $a = \\inf(G \\cap \\mathbb{R}_+^*)$. Si $a > 0$, alors $a \\in G$ et $G = a\\mathbb{Z}$ (sous-groupe discret). Si $a = 0$, pour tout $\\varepsilon > 0$, il existe $g \\in G$ tel que $0 < g < \\varepsilon$. Comme les multiples entiers de $g$ parcourent la droite avec un pas $< \\varepsilon$, $G$ est dense dans $\\mathbb{R}$."
    }
  ],
  "L1-SUI": [
    {
      "id": "L1-SUI-1",
      "tier": 1,
      "type": "mcq",
      "title": "Complétude de $\\mathbb{R}$ et suites de Cauchy",
      "skill": "Connaître la propriété qui distingue $\\mathbb{R}$ de $\\mathbb{Q}$",
      "statement": "Dans $\\mathbb{R}$, toute suite de Cauchy converge ; dans $\\mathbb{Q}$, c'est faux. Comment appelle-t-on cette propriété de $\\mathbb{R}$ ?",
      "options": [
        "La complétude de $\\mathbb{R}$",
        "La propriété d'Archimède",
        "La densité de $\\mathbb{Q}$ dans $\\mathbb{R}$",
        "Le théorème des valeurs intermédiaires"
      ],
      "correctIndex": 0,
      "answer": "La complétude de $\\mathbb{R}$",
      "hint1": "Repère, parmi les propositions, celle qui parle de la convergence des suites de Cauchy (cours, partie 5).",
      "hint2": "La suite des approximations décimales par défaut de $\\sqrt{2}$ est de Cauchy dans $\\mathbb{Q}$ mais n'a pas de limite rationnelle : la propriété cherchée est celle qui manque à $\\mathbb{Q}$.",
      "solution": "Une suite réelle converge si et seulement si elle est de Cauchy : c'est la complétude de $\\mathbb{R}$ (cours, partie 5). Elle est fausse dans $\\mathbb{Q}$ : les approximations décimales par défaut de $\\sqrt{2}$ forment une suite de rationnels de Cauchy, dont la limite $\\sqrt{2}$ n'est pas rationnelle. La propriété d'Archimède et la densité de $\\mathbb{Q}$ dans $\\mathbb{R}$ ne parlent pas des suites de Cauchy ; le théorème des valeurs intermédiaires concerne les fonctions continues."
    },
    {
      "id": "L1-SUI-7",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème de la limite monotone",
      "skill": "Appliquer le théorème de la limite monotone",
      "statement": "Pour $n \\ge 1$, on pose $S_n = \\sum_{k=1}^{n} \\frac{1}{k^2}$. On admet que $S_n \\le 2 - \\frac{1}{n}$ pour tout $n \\ge 1$. Que peut-on en conclure ?",
      "options": [
        "$(S_n)$ converge vers une limite $\\ell \\le 2$",
        "$(S_n)$ converge vers $2$",
        "$(S_n)$ tend vers $+\\infty$",
        "On ne peut rien conclure sans calculer la limite"
      ],
      "correctIndex": 0,
      "answer": "$(S_n)$ converge vers une limite $\\ell \\le 2$",
      "hint1": "Étudie la monotonie de $(S_n)$, puis applique le théorème de la limite monotone (cours, partie 3).",
      "hint2": "$S_{n+1} - S_n = \\frac{1}{(n+1)^2} > 0$ et $S_n \\le 2$ : la suite est croissante et majorée.",
      "solution": "$S_{n+1} - S_n = \\frac{1}{(n+1)^2} > 0$, donc $(S_n)$ est croissante ; elle est majorée par $2$. Par le théorème de la limite monotone, elle converge vers une limite $\\ell$, et l'inégalité large $S_n \\le 2$ passe à la limite : $\\ell \\le 2$. Un majorant n'est pas forcément la limite : on montre (résultat admis ici) que $\\ell = \\frac{\\pi^2}{6} < 2$."
    },
    {
      "id": "L1-SUI-2",
      "tier": 2,
      "type": "exact",
      "title": "Point fixe d'une suite récurrente",
      "skill": "Calculer la limite d'une suite arithmético-géométrique",
      "statement": "Soit $u_0 = 4$ et $u_{n+1} = \\frac{1}{2}u_n + 3$. Quelle est la limite de $(u_n)$ ?",
      "answer": "6",
      "placeholder": "Un nombre",
      "hint1": "Résous l'équation du point fixe $\\ell = \\frac{1}{2}\\ell + 3$, puis étudie la suite $v_n = u_n - \\ell$.",
      "hint2": "Isole $\\ell$ : $\\ell - \\frac{1}{2}\\ell = 3$.",
      "solution": "Le point fixe vérifie $\\ell = \\frac{1}{2}\\ell + 3$, soit $\\ell = 6$. Posons $v_n = u_n - 6$ : $v_{n+1} = \\frac{1}{2}u_n + 3 - 6 = \\frac{1}{2}(u_n - 6) = \\frac{1}{2}v_n$. La suite $(v_n)$ est géométrique de raison $\\frac{1}{2}$, avec $v_0 = -2$, donc $v_n = -2 \\times \\left(\\frac{1}{2}\\right)^n \\to 0$ et $u_n = 6 - 2 \\times \\left(\\frac{1}{2}\\right)^n \\to 6$ (cours, partie 7)."
    },
    {
      "id": "L1-SUI-5",
      "tier": 2,
      "type": "mcq",
      "title": "Récurrence linéaire d'ordre 2 : deux racines distinctes",
      "skill": "Résoudre une récurrence linéaire d'ordre 2 par l'équation caractéristique",
      "statement": "On définit $(u_n)$ par $u_0 = 0$, $u_1 = 1$ et $u_{n+2} = 5u_{n+1} - 6u_n$ pour tout $n \\in \\mathbb{N}$. Que vaut $u_n$ ?",
      "options": [
        "$u_n = 3^n - 2^n$",
        "$u_n = 2^n - 3^n$",
        "$u_n = n\\,2^{n-1}$",
        "$u_n = 6^n - 5^n$"
      ],
      "correctIndex": 0,
      "answer": "$u_n = 3^n - 2^n$",
      "hint1": "Écris l'équation caractéristique $r^2 = 5r - 6$ : si elle a deux racines distinctes $r_1$ et $r_2$, alors $u_n = \\lambda r_1^n + \\mu r_2^n$ (cours, partie 7).",
      "hint2": "Les racines sont $2$ et $3$ ; les conditions initiales donnent $\\lambda + \\mu = 0$ et $2\\lambda + 3\\mu = 1$.",
      "solution": "L'équation $r^2 - 5r + 6 = 0$ a pour racines $2$ et $3$, donc $u_n = \\lambda 2^n + \\mu 3^n$. Avec $u_0 = 0$ et $u_1 = 1$ : $\\lambda + \\mu = 0$ et $2\\lambda + 3\\mu = 1$, d'où $\\mu = 1$ et $\\lambda = -1$. Ainsi $u_n = 3^n - 2^n$. Vérification : $u_2 = 5 \\times 1 - 6 \\times 0 = 5 = 9 - 4$. Les suites $n\\,2^{n-1}$ et $6^n - 5^n$ ont les bons premiers termes $0$ et $1$, mais ne vérifient pas la relation ($u_2$ vaudrait $4$ ou $11$)."
    },
    {
      "id": "L1-SUI-3",
      "tier": 3,
      "type": "mcq",
      "title": "Suites adjacentes : rôle de l'hypothèse $v_n - u_n \\to 0$",
      "skill": "Vérifier les hypothèses du théorème des suites adjacentes",
      "statement": "Pour $n \\ge 1$, on pose $u_n = -\\frac{1}{n}$ et $v_n = 1 + \\frac{1}{n}$. Les suites $(u_n)$ et $(v_n)$ sont-elles adjacentes ?",
      "options": [
        "Non : $(u_n)$ est croissante et $(v_n)$ décroissante, mais $v_n - u_n$ tend vers $1$ et non vers $0$",
        "Non, car $(u_n)$ n'est pas croissante",
        "Non, car $(v_n)$ n'est pas décroissante",
        "Oui, et elles convergent vers une même limite"
      ],
      "correctIndex": 0,
      "answer": "Non : $(u_n)$ est croissante et $(v_n)$ décroissante, mais $v_n - u_n$ tend vers $1$ et non vers $0$",
      "hint1": "Vérifie une à une les trois hypothèses : monotonie de $(u_n)$, monotonie de $(v_n)$, limite de $v_n - u_n$.",
      "hint2": "$u_{n+1} - u_n = \\frac{1}{n} - \\frac{1}{n+1} > 0$ : $(u_n)$ est croissante. Calcule maintenant $v_n - u_n$.",
      "solution": "$u_{n+1} - u_n = \\frac{1}{n} - \\frac{1}{n+1} > 0$, donc $(u_n)$ est croissante ; de même $(v_n)$ est décroissante. Mais $v_n - u_n = 1 + \\frac{2}{n} \\to 1 \\neq 0$ : les suites ne sont pas adjacentes. D'ailleurs $u_n \\to 0$ et $v_n \\to 1$ : elles convergent toutes deux, mais vers des limites différentes. Sans l'hypothèse $v_n - u_n \\to 0$, la conclusion « même limite » du théorème tombe."
    },
    {
      "id": "L1-SUI-3b",
      "tier": 3,
      "type": "mcq",
      "title": "Moyennes de Cesàro d'une suite divergente",
      "skill": "Appliquer le théorème de Cesàro et savoir que sa réciproque est fausse",
      "statement": "Pour $n \\ge 1$, on pose $u_n = (-1)^n$ et $v_n = \\dfrac{u_1 + u_2 + \\dots + u_n}{n}$. Que peut-on affirmer ?",
      "options": [
        "$(v_n)$ converge vers $0$, alors que $(u_n)$ diverge",
        "$(v_n)$ diverge, puisque $(u_n)$ diverge",
        "$(v_n)$ converge vers $-1$",
        "$(v_n)$ converge vers $\\frac{1}{2}$"
      ],
      "correctIndex": 0,
      "answer": "$(v_n)$ converge vers $0$, alors que $(u_n)$ diverge",
      "hint1": "Calcule la somme $u_1 + u_2 + \\dots + u_n$ selon la parité de $n$.",
      "hint2": "Les termes se compensent deux par deux : $u_1 + u_2 = -1 + 1 = 0$. La somme ne prend donc que deux valeurs.",
      "solution": "La somme $u_1 + \\dots + u_n$ vaut $0$ si $n$ est pair et $-1$ si $n$ est impair. Donc $|v_n| \\le \\frac{1}{n}$ et $v_n \\to 0$. Pourtant $(u_n)$ diverge, puisque $u_{2n} \\to 1$ et $u_{2n+1} \\to -1$. Le théorème de Cesàro affirme que si $u_n \\to \\ell$, alors $v_n \\to \\ell$ ; cet exemple montre que la réciproque est fausse."
    },
    {
      "id": "L1-SUI-6",
      "tier": 3,
      "type": "mcq",
      "title": "Récurrence linéaire d'ordre 2 : racine double",
      "skill": "Traiter le cas d'une racine double de l'équation caractéristique",
      "statement": "On définit $(u_n)$ par $u_0 = 1$, $u_1 = 4$ et $u_{n+2} = 4u_{n+1} - 4u_n$ pour tout $n \\in \\mathbb{N}$. Que vaut $u_n$ ?",
      "options": [
        "$u_n = (n + 1)\\,2^n$",
        "$u_n = 4^n$",
        "$u_n = 1 + 3n$",
        "$u_n = (2n + 1)\\,2^n$"
      ],
      "correctIndex": 0,
      "answer": "$u_n = (n + 1)\\,2^n$",
      "hint1": "Écris l'équation caractéristique $r^2 = 4r - 4$ ; si elle a une racine double $r_0$, alors $u_n = (\\lambda + \\mu n)\\,r_0^n$ (cours, partie 7).",
      "hint2": "La racine double est $r_0 = 2$ ; la condition $u_0 = 1$ donne $\\lambda = 1$. Utilise $u_1 = 4$ pour trouver $\\mu$.",
      "solution": "$r^2 - 4r + 4 = (r - 2)^2$ : racine double $2$, donc $u_n = (\\lambda + \\mu n)\\,2^n$. Alors $u_0 = \\lambda = 1$ et $u_1 = 2(1 + \\mu) = 4$, d'où $\\mu = 1$ et $u_n = (n + 1)\\,2^n$. Vérification : $u_2 = 4 \\times 4 - 4 \\times 1 = 12 = 3 \\times 4$. Les suites $4^n$ et $1 + 3n$ ont les bons premiers termes, mais donnent $u_2 = 16$ et $u_2 = 7$."
    },
    {
      "id": "L1-SUI-4",
      "tier": 4,
      "type": "mcq",
      "title": "Bolzano-Weierstrass : rôle de l'hypothèse « bornée »",
      "skill": "Utiliser le théorème de Bolzano-Weierstrass et sa contraposée",
      "statement": "Laquelle de ces suites, définies pour $n \\ge 1$, n'admet aucune suite extraite convergente ?",
      "options": [
        "$u_n = n(-1)^n$",
        "$u_n = (-1)^n$",
        "$u_n = \\sin n$",
        "$u_n = (-1)^n + \\frac{1}{n}$"
      ],
      "correctIndex": 0,
      "answer": "$u_n = n(-1)^n$",
      "hint1": "Une suite bornée admet toujours une suite extraite convergente (Bolzano-Weierstrass) : commence par écarter les suites bornées.",
      "hint2": "Trois des suites sont bornées par $2$. Pour celle qui ne l'est pas, compare $|u_{\\varphi(n)}|$ à $\\varphi(n)$, en utilisant $\\varphi(n) \\ge n$.",
      "solution": "Les suites $(-1)^n$, $\\sin n$ et $(-1)^n + \\frac{1}{n}$ sont bornées : par le théorème de Bolzano-Weierstrass, chacune admet une suite extraite convergente (par exemple $(-1)^{2n} \\to 1$). Pour $u_n = n(-1)^n$ et toute extraction $\\varphi$, $|u_{\\varphi(n)}| = \\varphi(n) \\ge n$, donc $|u_{\\varphi(n)}| \\to +\\infty$ : aucune suite extraite n'est bornée, donc aucune ne converge."
    },
    {
      "id": "L1-SUI-8",
      "tier": 4,
      "type": "exact",
      "title": "Suite récurrente d'ordre 2 périodique",
      "skill": "Exploiter une relation de récurrence pour établir une périodicité",
      "statement": "On définit $(u_n)$ par $u_0 = u_1 = 1$ et $u_{n+2} = u_{n+1} - u_n$ pour tout $n \\in \\mathbb{N}$. Que vaut $u_{2026}$ ?",
      "answer": "-1",
      "placeholder": "Un nombre",
      "hint1": "Calcule les premiers termes, puis cherche une relation entre $u_{n+3}$ et $u_n$.",
      "hint2": "Les premiers termes sont $1, 1, 0, -1, \\dots$ En écrivant $u_{n+3} = u_{n+2} - u_{n+1}$ et en remplaçant $u_{n+2}$, tu obtiens $u_{n+3} = -u_n$.",
      "solution": "$u_{n+3} = u_{n+2} - u_{n+1} = (u_{n+1} - u_n) - u_{n+1} = -u_n$, donc $u_{n+6} = -u_{n+3} = u_n$ : la suite est périodique de période $6$, de termes $1, 1, 0, -1, -1, 0$. Comme $2026 = 6 \\times 337 + 4$, on a $u_{2026} = u_4 = -1$. (L'équation caractéristique $r^2 = r - 1$ a pour racines $e^{\\pm i\\pi/3}$, d'où cette période $6$ : cours, partie 7.)"
    }
  ],
  "L1-CNT": [
    {
      "id": "L1-CNT-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème de Rolle",
      "skill": "Énoncer le théorème de Rolle",
      "statement": "Soit $f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$ avec $f(a) = f(b)$. Que garantit le théorème de Rolle ?",
      "options": [
        "$\\exists c \\in ]a ; b[, f'(c) = 0$",
        "$f$ est constante sur $[a ; b]$",
        "$f'(x) > 0$ partout",
        "$\\exists c \\in [a ; b], f(c) = 0$"
      ],
      "correctIndex": 0,
      "answer": "$\\exists c \\in ]a ; b[, f'(c) = 0$",
      "hint1": "Interprète graphiquement : la courbe part et arrive à la même hauteur.",
      "hint2": "$f$ atteint un extremum en un point $c$ de $]a ; b[$ (si elle n'est pas constante) : que vaut la pente de la tangente en ce point ?",
      "solution": "Le théorème de Rolle assure qu'il existe au moins un point $c \\in ]a ; b[$ tel que $f'(c) = 0$.\n**Pourquoi ?** Si $f$ est constante, tout point convient. Sinon, $f$ est continue sur le segment $[a ; b]$ : elle y atteint un maximum et un minimum, et l'un des deux est différent de $f(a) = f(b)$. Il est donc atteint en un point $c$ intérieur, où la dérivée est nulle.\nLe théorème ne dit pas que $f$ s'annule, ni que $c$ est unique."
    },
    {
      "id": "L1-CNT-1b",
      "tier": 1,
      "type": "mcq",
      "title": "Limite infinie en $+\\infty$",
      "skill": "Traduire une limite infinie avec des quantificateurs",
      "statement": "Soit $f : \\mathbb{R} \\to \\mathbb{R}$. Quelle assertion traduit $\\lim_{x \\to +\\infty} f(x) = +\\infty$ ?",
      "options": [
        "$\\forall M \\in \\mathbb{R},\\ \\exists A \\in \\mathbb{R},\\ \\forall x \\in \\mathbb{R},\\ x \\ge A \\implies f(x) \\ge M$",
        "$\\exists A \\in \\mathbb{R},\\ \\forall M \\in \\mathbb{R},\\ \\forall x \\in \\mathbb{R},\\ x \\ge A \\implies f(x) \\ge M$",
        "$\\forall M \\in \\mathbb{R},\\ \\exists A \\in \\mathbb{R},\\ \\forall x \\in \\mathbb{R},\\ f(x) \\ge M \\implies x \\ge A$",
        "$\\forall A \\in \\mathbb{R},\\ \\exists M \\in \\mathbb{R},\\ \\forall x \\in \\mathbb{R},\\ x \\ge A \\implies f(x) \\ge M$"
      ],
      "correctIndex": 0,
      "answer": "$\\forall M \\in \\mathbb{R},\\ \\exists A \\in \\mathbb{R},\\ \\forall x \\in \\mathbb{R},\\ x \\ge A \\implies f(x) \\ge M$",
      "hint1": "Dis-le d'abord en français : $f(x)$ dépasse n'importe quel seuil $M$ dès que $x$ est assez grand.",
      "hint2": "Le seuil $M$ est imposé, et le réel $A$ a le droit de dépendre de $M$ : regarde l'ordre des quantificateurs.",
      "solution": "$\\lim_{x \\to +\\infty} f(x) = +\\infty$ signifie : $\\forall M,\\ \\exists A,\\ \\forall x,\\ x \\ge A \\implies f(x) \\ge M$. Si l'on commence par « $\\exists A,\\ \\forall M$ », le même $A$ devrait convenir pour tous les $M$ : c'est toujours faux, car $f(A)$ devrait dépasser tout réel. Écrire « $f(x) \\ge M \\implies x \\ge A$ » inverse l'implication ; $x \\mapsto x^2$ tend vers $+\\infty$ en $+\\infty$ et ne vérifie pas cela, car $f(x) \\ge 1$ a lieu pour $x$ aussi négatif que l'on veut. Enfin « $\\forall A,\\ \\exists M$ » dit seulement que $f$ est minorée sur chaque $[A ; +\\infty[$ ; la fonction $\\sin$ le vérifie sans avoir de limite."
    },
    {
      "id": "L1-CNT-2",
      "tier": 2,
      "type": "mcq",
      "title": "Théorème des Valeurs Intermédiaires",
      "skill": "Localiser une racine d'une fonction continue",
      "statement": "L'équation $x^3 + 3x - 1 = 0$ admet-elle une solution sur $[0 ; 1]$ ?",
      "options": [
        "Oui, car $f$ est continue et $f(0)f(1) < 0$",
        "Non, car $f(0) \\ne 0$",
        "Non, car le discriminant est négatif",
        "Impossible à savoir"
      ],
      "correctIndex": 0,
      "answer": "Oui, car $f$ est continue et $f(0)f(1) < 0$",
      "hint1": "$f(0) = -1 < 0$ et $f(1) = 3 > 0$.",
      "hint2": "$f$ est-elle continue sur $[0 ; 1]$ ? Quel théorème relie un changement de signe à l'existence d'une solution ?",
      "solution": "Soit $f(x) = x^3 + 3x - 1$, fonction polynôme, donc continue sur $[0 ; 1]$. On calcule $f(0) = -1 < 0$ et $f(1) = 3 > 0$.\nD'après le théorème des valeurs intermédiaires, $f$ s'annule au moins une fois dans $]0 ; 1[$.\nDe plus, $f'(x) = 3x^2 + 3 > 0$ : $f$ est strictement croissante, donc cette solution est unique."
    },
    {
      "id": "L1-CNT-2b",
      "tier": 2,
      "type": "mcq",
      "title": "Limites à gauche et à droite",
      "skill": "Calculer des limites latérales et conclure sur la limite épointée",
      "statement": "Soit $f : \\mathbb{R}^* \\to \\mathbb{R}$ définie par $f(x) = \\frac{|x|}{x}$. Que peut-on dire de $f$ en $0$ ?",
      "options": [
        "$f$ a pour limite $1$ à droite, $-1$ à gauche, et n'a pas de limite épointée en $0$",
        "$f$ a pour limite $-1$ à droite, $1$ à gauche, et n'a pas de limite épointée en $0$",
        "$f$ a pour limite épointée $1$ en $0$",
        "$f$ a pour limite épointée $0$ en $0$"
      ],
      "correctIndex": 0,
      "answer": "$f$ a pour limite $1$ à droite, $-1$ à gauche, et n'a pas de limite épointée en $0$",
      "hint1": "Simplifie $f(x)$ selon le signe de $x$.",
      "hint2": "Pour $x > 0$, $|x| = x$ ; traite de même le cas $x < 0$, puis compare les deux limites.",
      "solution": "Si $x > 0$, $f(x) = \\frac{x}{x} = 1$, donc $\\lim_{x \\to 0^+} f(x) = 1$. Si $x < 0$, $f(x) = \\frac{-x}{x} = -1$, donc $\\lim_{x \\to 0^-} f(x) = -1$. Les limites à gauche et à droite existant sans être égales, $f$ n'a pas de limite épointée en $0$."
    },
    {
      "id": "L1-CNT-2f",
      "tier": 2,
      "type": "mcq",
      "title": "Reconnaître une fonction convexe",
      "skill": "Utiliser la caractérisation $f'' \\ge 0$ de la convexité",
      "statement": "Laquelle de ces fonctions est convexe sur $\\mathbb{R}$ ?",
      "options": [
        "$x \\mapsto x^4$",
        "$x \\mapsto x^3$",
        "$x \\mapsto -x^2$",
        "$x \\mapsto \\sin x$"
      ],
      "correctIndex": 0,
      "answer": "$x \\mapsto x^4$",
      "hint1": "Une fonction deux fois dérivable sur un intervalle est convexe si et seulement si sa dérivée seconde est positive ou nulle sur cet intervalle.",
      "hint2": "Calcule les dérivées secondes : $6x$ pour $x^3$, $-2$ pour $-x^2$, $-\\sin x$ pour $\\sin x$. Laquelle reste positive ou nulle sur tout $\\mathbb{R}$ ?",
      "solution": "Pour $f(x) = x^4$, $f''(x) = 12x^2 \\ge 0$ sur $\\mathbb{R}$, donc $f$ est convexe (la dérivée seconde s'annule en $0$, mais seule sa positivité compte). En revanche, $(x^3)'' = 6x$ est négative pour $x < 0$, $(-x^2)'' = -2 < 0$ (fonction concave), et $(\\sin x)'' = -\\sin x$ change de signe : aucune de ces trois fonctions n'est convexe sur $\\mathbb{R}$."
    },
    {
      "id": "L1-CNT-2c",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée de la fonction arc sinus",
      "skill": "Dériver une réciproque : domaine et dérivée de $\\arcsin$",
      "statement": "La fonction $\\arcsin$ est la réciproque de la restriction de $\\sin$ à $\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$. Sur quel ensemble est-elle dérivable, et quelle est sa dérivée ?",
      "options": [
        "Sur $]-1 ; 1[$, avec $\\arcsin'(x) = \\frac{1}{\\sqrt{1 - x^2}}$",
        "Sur $[-1 ; 1]$, avec $\\arcsin'(x) = \\frac{1}{\\sqrt{1 - x^2}}$",
        "Sur $]-1 ; 1[$, avec $\\arcsin'(x) = -\\frac{1}{\\sqrt{1 - x^2}}$",
        "Sur $\\mathbb{R}$, avec $\\arcsin'(x) = \\frac{1}{1 + x^2}$"
      ],
      "correctIndex": 0,
      "answer": "Sur $]-1 ; 1[$, avec $\\arcsin'(x) = \\frac{1}{\\sqrt{1 - x^2}}$",
      "hint1": "Applique la formule $(f^{-1})'(y) = \\frac{1}{f'(f^{-1}(y))}$ avec $f = \\sin$ restreinte à $\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$ : elle exige $f'(f^{-1}(y)) \\neq 0$.",
      "hint2": "Pose $\\theta = \\arcsin x$ : exprime $\\cos\\theta$ en fonction de $x$ à l'aide de $\\cos^2\\theta + \\sin^2\\theta = 1$, en tenant compte du signe de $\\cos$ sur $\\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$.",
      "solution": "Pour $x \\in [-1 ; 1]$, posons $\\theta = \\arcsin x \\in \\left[-\\frac{\\pi}{2} ; \\frac{\\pi}{2}\\right]$. On a $\\cos\\theta \\ge 0$, donc $\\cos\\theta = \\sqrt{1 - \\sin^2\\theta} = \\sqrt{1 - x^2}$. Ce nombre est non nul si et seulement si $x \\in\\, ]-1 ; 1[$ ; la formule de dérivation d'une réciproque donne alors $\\arcsin'(x) = \\frac{1}{\\cos(\\arcsin x)} = \\frac{1}{\\sqrt{1 - x^2}}$. En $\\pm 1$, le taux d'accroissement tend vers $+\\infty$ : la courbe a une tangente verticale et $\\arcsin$ n'y est pas dérivable. La dérivée $-\\frac{1}{\\sqrt{1 - x^2}}$ est celle de $\\arccos$, et $\\frac{1}{1 + x^2}$ celle de $\\arctan$."
    },
    {
      "id": "L1-CNT-3f",
      "tier": 3,
      "type": "mcq",
      "title": "Convexité et inégalité de tangente",
      "skill": "Déduire une inégalité de la position d'une courbe convexe par rapport à une tangente",
      "statement": "Soit $f : x \\mapsto x\\ln x$ sur $]0 ; +\\infty[$. Laquelle des affirmations suivantes est vraie ?",
      "options": [
        "$f$ est convexe et $x\\ln x \\ge x - 1$ pour tout $x > 0$",
        "$f$ est concave et $x\\ln x \\le x - 1$ pour tout $x > 0$",
        "$f$ est convexe et $x\\ln x \\le x - 1$ pour tout $x > 0$",
        "$f$ n'est ni convexe ni concave sur $]0 ; +\\infty[$"
      ],
      "correctIndex": 0,
      "answer": "$f$ est convexe et $x\\ln x \\ge x - 1$ pour tout $x > 0$",
      "hint1": "Calcule $f'$ et $f''$ ; une fonction convexe et dérivable a sa courbe au-dessus de chacune de ses tangentes.",
      "hint2": "$f'(x) = \\ln x + 1$ et $f''(x) = \\frac{1}{x}$. Écris l'équation de la tangente au point d'abscisse $1$.",
      "solution": "On a $f'(x) = \\ln x + 1$ et $f''(x) = \\frac{1}{x} > 0$ sur $]0 ; +\\infty[$, donc $f$ est convexe. Sa courbe est au-dessus de ses tangentes ; au point d'abscisse $1$, $f(1) = 0$ et $f'(1) = 1$, la tangente a pour équation $y = x - 1$. Donc $x\\ln x \\ge x - 1$ pour tout $x > 0$, avec égalité seulement en $x = 1$. L'inégalité inverse est fausse : pour $x = e$, $e\\ln e = e > e - 1$."
    },
    {
      "id": "L1-CNT-3",
      "tier": 3,
      "type": "exact",
      "title": "Règle de L'Hôpital",
      "skill": "Calculer une limite indéterminée 0/0",
      "statement": "Quelle est la limite quand $x \\to 0$ de $\\frac{e^{2x} - 1}{\\sin(3x)}$ ?",
      "answer": "2/3",
      "placeholder": "Ex. : 3/4",
      "hint1": "Forme indéterminée $\\frac{0}{0}$ : vérifie les hypothèses de la règle de L'Hôpital (voir le cours), puis étudie le quotient des dérivées.",
      "hint2": "Les dérivées du numérateur et du dénominateur sont $2e^{2x}$ et $3\\cos(3x)$ : évalue leur quotient en $x = 0$.",
      "solution": "Posons $f(x) = e^{2x} - 1$ et $g(x) = \\sin(3x)$. Ces fonctions sont dérivables, $f(0) = g(0) = 0$, et $g'(x) = 3\\cos(3x)$ ne s'annule pas au voisinage de $0$. Comme $\\frac{f'(x)}{g'(x)} = \\frac{2e^{2x}}{3\\cos(3x)} \\to \\frac{2}{3}$ quand $x \\to 0$, la règle de L'Hôpital donne $\\lim_{x \\to 0} \\frac{e^{2x}-1}{\\sin(3x)} = \\frac{2}{3}$."
    },
    {
      "id": "L1-CNT-3b",
      "tier": 3,
      "type": "exact",
      "title": "Une relation entre arc tangentes",
      "skill": "Montrer qu'une fonction est constante sur un intervalle par le calcul de sa dérivée",
      "statement": "Pour $x > 0$, que vaut $\\arctan x + \\arctan\\frac{1}{x}$ ?",
      "answer": "pi/2",
      "acceptedAnswers": [
        "π/2"
      ],
      "placeholder": "Ex. : 3pi/4",
      "hint1": "Pose $\\varphi(x) = \\arctan x + \\arctan\\frac{1}{x}$ et calcule $\\varphi'(x)$ sur $]0 ; +\\infty[$, avec $\\arctan'(u) = \\frac{1}{1 + u^2}$.",
      "hint2": "La dérivée de $x \\mapsto \\arctan\\frac{1}{x}$ est $-\\frac{1}{x^2} \\cdot \\frac{1}{1 + \\frac{1}{x^2}}$ : simplifie-la et compare-la à $\\frac{1}{1 + x^2}$. Que dire d'une fonction de dérivée nulle sur un intervalle ?",
      "solution": "Pour $x > 0$, $\\varphi'(x) = \\frac{1}{1 + x^2} - \\frac{1}{x^2} \\cdot \\frac{1}{1 + \\frac{1}{x^2}} = \\frac{1}{1 + x^2} - \\frac{1}{x^2 + 1} = 0$. Comme $]0 ; +\\infty[$ est un intervalle, $\\varphi$ y est constante (accroissements finis), égale à $\\varphi(1) = 2\\arctan 1 = 2 \\times \\frac{\\pi}{4} = \\frac{\\pi}{2}$. Remarque : sur $]-\\infty ; 0[$, l'imparité donne $\\varphi = -\\frac{\\pi}{2}$ ; l'égalité n'est donc pas vraie pour tout $x \\neq 0$, car $\\mathbb{R}^*$ n'est pas un intervalle."
    },
    {
      "id": "L1-CNT-4",
      "tier": 4,
      "type": "mcq",
      "title": "Théorème de Heine et continuité uniforme",
      "skill": "Distinguer continuité et continuité uniforme",
      "statement": "Laquelle de ces fonctions n'est pas uniformément continue sur l'intervalle indiqué ?",
      "options": [
        "$x \\mapsto x^3$ sur $[0 ; +\\infty[$",
        "$x \\mapsto x^3$ sur $[0 ; 5]$",
        "$x \\mapsto \\sqrt{x}$ sur $[0 ; +\\infty[$",
        "$x \\mapsto \\sin(2x)$ sur $\\mathbb{R}$"
      ],
      "correctIndex": 0,
      "answer": "$x \\mapsto x^3$ sur $[0 ; +\\infty[$",
      "hint1": "Écarte les fonctions continues sur un segment (théorème de Heine) et les fonctions lipschitziennes ; pour $\\sqrt{x}$, montre que $|\\sqrt{x} - \\sqrt{y}| \\le \\sqrt{|x - y|}$.",
      "hint2": "Pour la fonction restante, prends $x_n = n + \\frac{1}{n^2}$ et $y_n = n$ : compare $f(x_n) - f(y_n)$ à $3$.",
      "solution": "$x \\mapsto x^3$ est continue sur le segment $[0 ; 5]$, donc uniformément continue (théorème de Heine). $x \\mapsto \\sin(2x)$ est $2$-lipschitzienne (accroissements finis). Pour $0 \\le y \\le x$, $(\\sqrt{y} + \\sqrt{x - y})^2 \\ge x$, d'où $\\sqrt{x} - \\sqrt{y} \\le \\sqrt{x - y}$ : on prend $\\delta = \\varepsilon^2$. Enfin, avec $x_n = n + \\frac{1}{n^2}$ et $y_n = n$, on a $|x_n - y_n| \\to 0$ mais $x_n^3 - y_n^3 = 3 + \\frac{3}{n^3} + \\frac{1}{n^6} \\ge 3$ : $x \\mapsto x^3$ n'est pas uniformément continue sur $[0 ; +\\infty[$."
    },
    {
      "id": "L1-CNT-4b",
      "tier": 4,
      "type": "mcq",
      "title": "Réciproque du sinus hyperbolique",
      "skill": "Expliciter la réciproque d'une bijection en résolvant une équation",
      "statement": "La fonction $\\sinh : x \\mapsto \\frac{e^x - e^{-x}}{2}$ est une bijection de $\\mathbb{R}$ sur $\\mathbb{R}$. Pour $y \\in \\mathbb{R}$, quel est l'unique réel $x$ tel que $\\sinh x = y$ ?",
      "options": [
        "$x = \\ln\\left(y + \\sqrt{y^2 + 1}\\right)$",
        "$x = \\ln\\left(y + \\sqrt{y^2 - 1}\\right)$",
        "$x = \\ln\\left(\\sqrt{y^2 + 1} - y\\right)$",
        "$x = \\frac{1}{2}\\ln\\left(\\frac{1 + y}{1 - y}\\right)$"
      ],
      "correctIndex": 0,
      "answer": "$x = \\ln\\left(y + \\sqrt{y^2 + 1}\\right)$",
      "hint1": "Pose $X = e^x$, avec $X > 0$, et multiplie l'équation $\\frac{X - X^{-1}}{2} = y$ par $2X$.",
      "hint2": "Tu obtiens $X^2 - 2yX - 1 = 0$. Le produit des deux racines vaut $-1$ : une seule est strictement positive.",
      "solution": "Avec $X = e^x > 0$, l'équation $\\sinh x = y$ équivaut à $X^2 - 2yX - 1 = 0$, de discriminant $4(y^2 + 1) > 0$ et de racines $y \\pm \\sqrt{y^2 + 1}$. Leur produit vaut $-1$ ; comme $\\sqrt{y^2 + 1} > |y|$, seule $y + \\sqrt{y^2 + 1}$ est strictement positive. Donc $e^x = y + \\sqrt{y^2 + 1}$, soit $x = \\ln\\left(y + \\sqrt{y^2 + 1}\\right)$. L'expression $\\ln\\left(y + \\sqrt{y^2 - 1}\\right)$ n'est définie que pour $y \\ge 1$ (c'est la réciproque de $\\cosh$ sur $[0 ; +\\infty[$). L'expression $\\ln\\left(\\sqrt{y^2 + 1} - y\\right)$ vaut $-\\ln\\left(y + \\sqrt{y^2 + 1}\\right)$, soit l'opposé de la bonne réponse. Enfin $\\frac{1}{2}\\ln\\left(\\frac{1 + y}{1 - y}\\right)$ est la réciproque de $\\tanh$, définie sur $]-1 ; 1[$."
    }
  ],
  "L1-TAY": [
    {
      "id": "L1-TAY-1",
      "tier": 1,
      "type": "exact",
      "title": "Développement limité usuel de cosinus",
      "skill": "Connaître les DL usuels en 0",
      "statement": "Le développement limité à l'ordre $4$ en $0$ de la fonction cosinus s'écrit $\\cos(x) = P(x) + o(x^4)$, où $P$ est un polynôme de degré $4$.\n\nDonner $P(x)$.\n\n*Écrire seulement le polynôme, par exemple 1+x-x^3/6.*",
      "answer": "1-x^2/2+x^4/24",
      "answerType": "developpement",
      "placeholder": "Ex. : 1+x-x^3/6",
      "hint1": "La fonction cosinus est paire : son développement ne contient que des puissances paires.",
      "hint2": "Le coefficient de $x^{2k}$ est $\\frac{(-1)^k}{(2k)!}$, avec $2! = 2$ et $4! = 24$.",
      "solution": "Les dérivées successives de $\\cos$ en $0$ valent $1, 0, -1, 0, 1$. La formule de Taylor-Young donne\n$\\cos(x) = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} + o(x^4)$, donc $P(x) = 1 - \\frac{x^2}{2} + \\frac{x^4}{24}$.\nContrôle avec $x = 0{,}5$ : $P(0{,}5) = 1 - 0{,}125 + 0{,}0026\\ldots \\approx 0{,}8776$, et la calculatrice donne $\\cos(0{,}5) \\approx 0{,}8776$."
    },
    {
      "id": "L1-TAY-5",
      "tier": 1,
      "type": "mcq",
      "title": "Hypothèse de la formule de Taylor-Young",
      "skill": "Connaître les hypothèses de la formule de Taylor-Young",
      "statement": "Soit $f : I \\to \\mathbb{R}$, $a \\in I$ et $n \\ge 2$. Quelle hypothèse permet d'écrire la formule de Taylor-Young à l'ordre $n$ en $a$ : $f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x - a)^k + o\\big((x - a)^n\\big)$ ?",
      "options": [
        "$f$ est de classe $\\mathcal{C}^n$ sur $I$",
        "$f$ est continue sur $I$",
        "$f$ est dérivable en $a$",
        "$f$ est bornée sur $I$"
      ],
      "correctIndex": 0,
      "answer": "$f$ est de classe $\\mathcal{C}^n$ sur $I$",
      "hint1": "La formule fait intervenir $f^{(n)}(a)$ : quelle hypothèse garantit au moins l'existence de cette dérivée ?",
      "hint2": "Une fonction seulement dérivable en $a$ n'a pas forcément de dérivée seconde en $a$ : l'hypothèse doit porter sur les dérivées jusqu'à l'ordre $n$.",
      "solution": "La formule de Taylor-Young s'applique si $f$ est de classe $\\mathcal{C}^n$ sur $I$ (cours, partie 2 ; il suffit même que $f$ soit $n$ fois dérivable en $a$). La continuité, la dérivabilité en $a$ ou le caractère borné ne garantissent pas l'existence de $f^{(n)}(a)$ pour $n \\ge 2$."
    },
    {
      "id": "L1-TAY-2",
      "tier": 2,
      "type": "exact",
      "title": "Limite par développement limité",
      "skill": "Lever une indétermination à l'aide des DL",
      "statement": "Quelle est la limite quand $x \\to 0$ de $\\frac{\\ln(1 + x) - x}{x^2}$ ?",
      "answer": "-1/2",
      "placeholder": "Ex. : 3/4",
      "hint1": "$\\ln(1+x) = x - \\frac{x^2}{2} + o(x^2)$.",
      "hint2": "Le numérateur vaut alors $-\\frac{x^2}{2} + o(x^2)$ : divise par $x^2$.",
      "solution": "Le dénominateur est $x^2$ : on développe $\\ln(1 + x)$ à l'ordre $2$, soit $\\ln(1+x) = x - \\frac{x^2}{2} + o(x^2)$.\nLe terme $x$ se simplifie : $\\ln(1+x) - x = -\\frac{x^2}{2} + o(x^2)$. On divise par $x^2$ : $\\frac{\\ln(1+x) - x}{x^2} = -\\frac{1}{2} + o(1)$.\nLa limite est $-\\frac{1}{2}$. Avec l'équivalent $\\ln(1+x) \\sim x$ seul, on ne pourrait pas conclure, car on ne soustrait pas des équivalents."
    },
    {
      "id": "L1-TAY-6",
      "tier": 2,
      "type": "exact",
      "title": "Produit de développements limités",
      "skill": "Calculer le DL d'un produit",
      "statement": "Le développement limité à l'ordre $3$ en $0$ de $e^x \\sin x$ s'écrit $e^x \\sin x = P(x) + o(x^3)$, où $P$ est un polynôme de degré $3$.\n\nDonner $P(x)$.\n\n*Écrire seulement le polynôme, par exemple 1+x-x^3/6.*",
      "answer": "x+x^2+x^3/3",
      "answerType": "developpement",
      "placeholder": "Ex. : 1+x-x^3/6",
      "hint1": "Multiplie les DL de $e^x$ et de $\\sin x$, en ne gardant que les termes de degré au plus $3$.",
      "hint2": "$\\left(1 + x + \\frac{x^2}{2}\\right)\\left(x - \\frac{x^3}{6}\\right)$ : le terme en $x^3$ provient de $\\frac{x^2}{2} \\times x$ et de $1 \\times \\left(-\\frac{x^3}{6}\\right)$.",
      "solution": "$e^x = 1 + x + \\frac{x^2}{2} + o(x^2)$ et $\\sin x = x - \\frac{x^3}{6} + o(x^3)$ ; comme $\\sin x = O(x)$, l'ordre 2 suffit pour $e^x$. Le produit vaut $x + x^2 + \\frac{x^3}{2} - \\frac{x^3}{6} + o(x^3) = x + x^2 + \\frac{x^3}{3} + o(x^3)$."
    },
    {
      "id": "L1-TAY-3",
      "tier": 3,
      "type": "mcq",
      "title": "Reste de Taylor-Lagrange",
      "skill": "Estimer l'erreur dans la formule de Taylor",
      "statement": "Pour $f(x) = e^x$ sur $[0 ; 1]$ à l'ordre 1, l'erreur $e - 2$ s'écrit :",
      "options": [
        "$\\frac{e^c}{2}$ avec $c \\in ]0 ; 1[$",
        "$\\frac{e^c}{6}$ avec $c \\in ]0 ; 1[$",
        "$e^c$ avec $c \\in ]0 ; 1[$",
        "$\\frac{e}{2}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{e^c}{2}$ avec $c \\in ]0 ; 1[$",
      "hint1": "Le reste d'ordre 1 est $\\frac{f''(c)}{2!}(1-0)^2$.",
      "hint2": "Ici $f(1) - (f(0) + f'(0)) = e - 2$ : calcule $f''(t)$ et remplace dans la formule du reste.",
      "solution": "Par Taylor-Lagrange à l'ordre 1 : $e = 1 + 1 + \\frac{e^c}{2}$, donc $e - 2 = \\frac{e^c}{2}$ avec $c \\in ]0 ; 1[$. Le facteur $\\frac{1}{6} = \\frac{1}{3!}$ correspondrait au reste d'ordre 2, et $e^c$ oublie le $2!$. Enfin $\\frac{e}{2} > 1 > e - 2$ : le point $c$ est strictement entre $0$ et $1$, il n'est pas égal à $1$."
    },
    {
      "id": "L1-TAY-7",
      "tier": 3,
      "type": "mcq",
      "title": "Position par rapport à la tangente et point d'inflexion",
      "skill": "Utiliser un DL pour étudier la position d'une courbe par rapport à sa tangente",
      "statement": "Soit $f(x) = e^x \\cos x$. À l'aide d'un développement limité à l'ordre 3 en $0$, déterminer la position de la courbe de $f$ par rapport à sa tangente au point d'abscisse $0$.",
      "options": [
        "La courbe traverse sa tangente $y = 1 + x$ : au-dessus pour $x < 0$, en dessous pour $x > 0$",
        "La courbe traverse sa tangente $y = 1 + x$ : en dessous pour $x < 0$, au-dessus pour $x > 0$",
        "La courbe est au-dessus de sa tangente $y = 1 + x$ au voisinage de $0$",
        "La courbe est en dessous de sa tangente $y = 1 + x$ au voisinage de $0$"
      ],
      "correctIndex": 0,
      "answer": "La courbe traverse sa tangente $y = 1 + x$ : au-dessus pour $x < 0$, en dessous pour $x > 0$",
      "hint1": "Multiplie les DL de $e^x$ et de $\\cos x$ à l'ordre 3 ; le premier terme non nul après la partie affine donne la position.",
      "hint2": "Le terme en $x^2$ vaut $\\frac{1}{2} - \\frac{1}{2} = 0$ : calcule le terme en $x^3$.",
      "solution": "$e^x \\cos x = \\left(1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}\\right)\\left(1 - \\frac{x^2}{2}\\right) + o(x^3) = 1 + x + \\left(\\frac{1}{6} - \\frac{1}{2}\\right)x^3 + o(x^3) = 1 + x - \\frac{x^3}{3} + o(x^3)$. La tangente en $0$ est $y = 1 + x$ et $f(x) - (1 + x) \\sim -\\frac{x^3}{3}$, qui change de signe en $0$ : positif pour $x < 0$, négatif pour $x > 0$. La courbe traverse sa tangente : c'est un point d'inflexion."
    },
    {
      "id": "L1-TAY-4",
      "tier": 4,
      "type": "mcq",
      "title": "Asymptote oblique et position par DL",
      "skill": "Étudier la position d'une courbe par rapport à son asymptote à l'aide d'un DL",
      "statement": "Pour $x > 0$, on pose $f(x) = x\\,e^{1/x}$. Quelle est l'asymptote à la courbe de $f$ en $+\\infty$, et quelle est la position de la courbe par rapport à elle ?",
      "options": [
        "Asymptote $y = x + 1$, courbe au-dessus",
        "Asymptote $y = x + 1$, courbe en dessous",
        "Asymptote $y = x$, courbe au-dessus",
        "Asymptote $y = x + \\frac{1}{2}$, courbe au-dessus"
      ],
      "correctIndex": 0,
      "answer": "Asymptote $y = x + 1$, courbe au-dessus",
      "hint1": "Pose $h = \\frac{1}{x}$, qui tend vers $0$, et développe $e^h$ à l'ordre 2.",
      "hint2": "$x\\,e^{1/x} = x\\left(1 + \\frac{1}{x} + \\frac{1}{2x^2} + o\\left(\\frac{1}{x^2}\\right)\\right)$ : développe, puis étudie le signe de $f(x) - (x + 1)$.",
      "solution": "Avec $h = \\frac{1}{x} \\to 0$, $e^h = 1 + h + \\frac{h^2}{2} + o(h^2)$, donc $f(x) = x + 1 + \\frac{1}{2x} + o\\left(\\frac{1}{x}\\right)$. La droite $y = x + 1$ est asymptote en $+\\infty$, et $f(x) - (x + 1) \\sim \\frac{1}{2x} > 0$ : la courbe est au-dessus de l'asymptote pour $x$ assez grand."
    },
    {
      "id": "L1-TAY-8",
      "tier": 4,
      "type": "mcq",
      "title": "DL d'ordre 2 et dérivée seconde",
      "skill": "Savoir qu'un DL d'ordre 2 n'implique pas l'existence de $f''(a)$",
      "statement": "Soit $f$ définie sur $\\mathbb{R}$ par $f(0) = 0$ et $f(x) = x^3 \\sin\\left(\\frac{1}{x}\\right)$ pour $x \\neq 0$. Laquelle des affirmations suivantes est vraie ?",
      "options": [
        "$f(x) = o(x^2)$ en $0$, donc $f$ admet un DL d'ordre 2 en $0$, mais $f''(0)$ n'existe pas",
        "$f$ n'admet pas de DL d'ordre 2 en $0$, car $\\sin\\left(\\frac{1}{x}\\right)$ n'a pas de limite en $0$",
        "$f''(0)$ existe et vaut $0$, puisque $f$ admet un DL d'ordre 2 en $0$",
        "$f$ n'est pas dérivable en $0$"
      ],
      "correctIndex": 0,
      "answer": "$f(x) = o(x^2)$ en $0$, donc $f$ admet un DL d'ordre 2 en $0$, mais $f''(0)$ n'existe pas",
      "hint1": "Encadre $|f(x)|$ pour obtenir un DL ; pour $f''(0)$, calcule $f'$ puis étudie le taux d'accroissement $\\frac{f'(x) - f'(0)}{x}$.",
      "hint2": "Pour $x \\neq 0$, $f'(x) = 3x^2 \\sin\\left(\\frac{1}{x}\\right) - x\\cos\\left(\\frac{1}{x}\\right)$, et $f'(0) = \\lim_{x \\to 0} \\frac{f(x)}{x} = 0$.",
      "solution": "$|f(x)| \\le |x|^3$, donc $f(x) = o(x^2)$ : $f$ admet en $0$ le DL $f(x) = 0 + 0x + 0x^2 + o(x^2)$. Elle est dérivable en $0$ avec $f'(0) = \\lim \\frac{f(x)}{x} = 0$. Mais $\\frac{f'(x) - f'(0)}{x} = 3x\\sin\\left(\\frac{1}{x}\\right) - \\cos\\left(\\frac{1}{x}\\right)$ n'a pas de limite en $0$ (le premier terme tend vers $0$, le second n'a pas de limite) : $f''(0)$ n'existe pas. Un DL d'ordre $n \\ge 2$ ne garantit donc pas l'existence de $f^{(n)}(a)$ ; seul le DL d'ordre 1 équivaut à la dérivabilité."
    }
  ],
  "L1-INT": [
    {
      "id": "L1-INT-6",
      "tier": 1,
      "type": "mcq",
      "title": "Primitive usuelle",
      "skill": "Connaître les primitives usuelles",
      "statement": "Quelle est une primitive de $x \\mapsto \\frac{1}{1 + x^2}$ sur $\\mathbb{R}$ ?",
      "options": [
        "$x \\mapsto \\arctan x$",
        "$x \\mapsto \\ln(1 + x^2)$",
        "$x \\mapsto -\\frac{2x}{(1 + x^2)^2}$",
        "$x \\mapsto \\arcsin x$"
      ],
      "correctIndex": 0,
      "answer": "$x \\mapsto \\arctan x$",
      "hint1": "Dérive chacune des fonctions proposées et compare le résultat à $\\frac{1}{1 + x^2}$.",
      "hint2": "$(\\ln(1 + x^2))' = \\frac{2x}{1 + x^2}$ et $\\arcsin$ n'est définie que sur $[-1 ; 1]$.",
      "solution": "$\\arctan$ est dérivable sur $\\mathbb{R}$ et $\\arctan'(x) = \\frac{1}{1 + x^2}$ (cours, partie 4). En revanche $(\\ln(1 + x^2))' = \\frac{2x}{1 + x^2}$, $-\\frac{2x}{(1 + x^2)^2}$ est la dérivée de $\\frac{1}{1 + x^2}$ (et non une primitive), et $\\arcsin$ n'est définie que sur $[-1 ; 1]$, de dérivée $\\frac{1}{\\sqrt{1 - x^2}}$."
    },
    {
      "id": "L1-INT-7",
      "tier": 1,
      "type": "exact",
      "title": "Calcul d'une intégrale par primitive",
      "skill": "Calculer une intégrale avec le théorème fondamental",
      "statement": "Que vaut $\\int_0^2 (3x^2 - 2x)\\,dx$ ?",
      "answer": "4",
      "placeholder": "Un nombre",
      "hint1": "Cherche une primitive $F$ de $x \\mapsto 3x^2 - 2x$, puis calcule $F(2) - F(0)$.",
      "hint2": "Une primitive est $F(x) = x^3 - x^2$.",
      "solution": "Une primitive de $x \\mapsto 3x^2 - 2x$ est $F(x) = x^3 - x^2$, donc $\\int_0^2 (3x^2 - 2x)\\,dx = F(2) - F(0) = (8 - 4) - 0 = 4$."
    },
    {
      "id": "L1-INT-2",
      "tier": 2,
      "type": "exact",
      "title": "Intégration par parties",
      "skill": "Calculer $\\int_1^e x^2 \\ln x\\,dx$",
      "statement": "L'intégrale $\\int_1^e x^2 \\ln(x)\\,dx$ s'écrit $a\\,e^3 + b$, avec $a$ et $b$ rationnels. Donner le couple $(a, b)$.\n\n*Écrire $(a ; b)$, avec des fractions.*",
      "answer": "(2/9 ; 1/9)",
      "placeholder": "Ex. : (3/4 ; -1/2)",
      "hint1": "Intègre par parties en dérivant $\\ln x$ et en primitivant $x^2$.",
      "hint2": "On obtient $\\left[\\frac{x^3 \\ln x}{3}\\right]_1^e - \\int_1^e \\frac{x^2}{3}\\,dx$ : calcule chacun des deux termes.",
      "solution": "On pose $u = \\ln x$ et $v' = x^2$, donc $u' = \\frac{1}{x}$ et $v = \\frac{x^3}{3}$. Ces fonctions sont de classe $\\mathcal{C}^1$ sur $[1 ; e]$.\n$\\int_1^e x^2 \\ln x\\,dx = \\left[\\frac{x^3 \\ln x}{3}\\right]_1^e - \\int_1^e \\frac{x^2}{3}\\,dx = \\frac{e^3}{3} - \\frac{e^3 - 1}{9} = \\frac{2e^3 + 1}{9}$.\nDonc $a = \\frac{2}{9}$ et $b = \\frac{1}{9}$. Le terme $+\\frac{1}{9}$ vient de la borne $1$ : $-\\left(-\\frac{1}{9}\\right)$."
    },
    {
      "id": "L1-INT-5",
      "tier": 2,
      "type": "mcq",
      "title": "Intégrale nulle d'une fonction continue positive",
      "skill": "Exploiter la positivité et la continuité dans une intégrale",
      "statement": "Soit $f$ continue et positive sur $[0 ; 1]$ telle que $\\int_0^1 f(t)\\,dt = 0$. Que peut-on affirmer ?",
      "options": [
        "$f$ est nulle sur $[0 ; 1]$",
        "$f$ s'annule au moins une fois sur $[0 ; 1]$, sans être forcément nulle",
        "$f$ est constante non nulle",
        "Rien de plus : une fonction continue positive non nulle peut avoir une intégrale nulle"
      ],
      "correctIndex": 0,
      "answer": "$f$ est nulle sur $[0 ; 1]$",
      "hint1": "Raisonne par l'absurde : suppose que $f(x_0) > 0$ en un point $x_0$ et utilise la continuité de $f$ en $x_0$.",
      "hint2": "Par continuité, il existe un segment $[c ; d] \\subset [0 ; 1]$, avec $c < d$, contenant $x_0$, sur lequel $f \\ge \\frac{f(x_0)}{2}$ : minore l'intégrale à l'aide de ce segment.",
      "solution": "Supposons $f(x_0) > 0$. Par continuité, il existe $c < d$ dans $[0 ; 1]$ avec $x_0 \\in [c ; d]$ et $f \\ge \\frac{f(x_0)}{2}$ sur $[c ; d]$. Comme $f \\ge 0$, $\\int_0^1 f \\ge \\int_c^d f \\ge (d - c)\\frac{f(x_0)}{2} > 0$ : contradiction. Donc $f$ est nulle sur $[0 ; 1]$. L'hypothèse de continuité est indispensable : la fonction nulle sauf en un point, où elle vaut $1$, est positive, non nulle et d'intégrale nulle."
    },
    {
      "id": "L1-INT-1",
      "tier": 3,
      "type": "exact",
      "title": "Somme de Riemann élémentaire",
      "skill": "Calculer la limite d'une somme de Riemann",
      "statement": "Quelle est la limite quand $n \\to +\\infty$ de $S_n = \\sum_{k=1}^{n} \\frac{k^2}{n^3}$ ?",
      "answer": "1/3",
      "placeholder": "Ex. : 3/4",
      "hint1": "Fais apparaître une somme de Riemann $\\frac{1}{n}\\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right)$ : identifie la fonction $f$ et l'intervalle (cours, partie 8).",
      "hint2": "$\\frac{k^2}{n^3} = \\frac{1}{n}\\left(\\frac{k}{n}\\right)^2$ : la fonction est $x \\mapsto x^2$, continue sur $[0 ; 1]$.",
      "solution": "$S_n = \\frac{1}{n}\\sum_{k=1}^{n} \\left(\\frac{k}{n}\\right)^2$ est une somme de Riemann de $x \\mapsto x^2$, continue sur $[0 ; 1]$. Donc $S_n \\to \\int_0^1 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^1 = \\frac{1}{3}$. Chaque terme tend vers $0$, mais leur nombre augmente : la limite n'est pas $0$. Vérification : $\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$, d'où $S_n = \\frac{(n+1)(2n+1)}{6n^2} \\to \\frac{2}{6} = \\frac{1}{3}$."
    },
    {
      "id": "L1-INT-3",
      "tier": 3,
      "type": "exact",
      "title": "Changement de variable",
      "skill": "Calculer une intégrale trigonométrique par substitution",
      "statement": "Que vaut $\\int_0^{\\pi/2} \\cos(x) \\sin^3(x)\\,dx$ ?",
      "answer": "1/4",
      "placeholder": "Ex. : 3/5",
      "hint1": "Pose $u = \\sin(x)$, alors $du = \\cos(x)dx$.",
      "hint2": "Les bornes deviennent $\\sin(0) = 0$ et $\\sin(\\pi/2) = 1$ : l'intégrale devient $\\int_0^1 u^3\\,du$.",
      "solution": "On pose $u = \\sin(x)$, fonction de classe $\\mathcal{C}^1$ sur $\\left[0 ; \\frac{\\pi}{2}\\right]$, avec $du = \\cos(x)\\,dx$. Les bornes deviennent $\\sin(0) = 0$ et $\\sin\\left(\\frac{\\pi}{2}\\right) = 1$.\n$\\int_0^{\\pi/2} \\cos(x)\\sin^3(x)\\,dx = \\int_0^1 u^3\\,du = \\left[\\frac{u^4}{4}\\right]_0^1 = \\frac{1}{4}$.\nOn peut aussi reconnaître directement $u'u^3$, qui a pour primitive $\\frac{\\sin^4(x)}{4}$."
    },
    {
      "id": "L1-INT-4",
      "tier": 4,
      "type": "mcq",
      "title": "Dérivation d'une intégrale à borne variable",
      "skill": "Appliquer le théorème fondamental de l'analyse avec composition",
      "statement": "Pour $F(x) = \\int_0^{x^2} e^{-t^2} dt$, quelle est la dérivée $F'(x)$ ?",
      "options": [
        "$2x e^{-x^4}$",
        "$e^{-x^4}$",
        "$2x e^{-x^2}$",
        "$-2x^3 e^{-x^4}$"
      ],
      "correctIndex": 0,
      "answer": "$2x e^{-x^4}$",
      "hint1": "Si $G$ est une primitive de $t \\mapsto e^{-t^2}$, alors $F(x) = G(x^2) - G(0)$ : dérive cette composée avec $(G \\circ u)' = u' \\times (G' \\circ u)$.",
      "hint2": "$(x^2)' = 2x$ et $G'(t) = e^{-t^2}$.",
      "solution": "La fonction $t \\mapsto e^{-t^2}$ est continue sur $\\mathbb{R}$ : elle a une primitive $G$, et $F(x) = G(x^2) - G(0)$.\nOn dérive cette composée : $F'(x) = 2x \\times G'(x^2) = 2x\\,e^{-(x^2)^2} = 2x\\,e^{-x^4}$.\nLe facteur $2x$ est la dérivée de la borne $x^2$. On n'a pas besoin de connaître $G$, qui ne s'exprime pas avec les fonctions usuelles."
    },
    {
      "id": "L1-INT-8",
      "tier": 4,
      "type": "mcq",
      "title": "Limite d'une suite d'intégrales",
      "skill": "Encadrer une suite d'intégrales pour en trouver la limite",
      "statement": "Pour $n \\in \\mathbb{N}$, on pose $I_n = \\int_0^1 \\frac{x^n}{1 + x}\\,dx$. Que vaut $\\lim_{n \\to +\\infty} I_n$ ?",
      "options": [
        "$0$, car $0 \\le I_n \\le \\frac{1}{n + 1}$",
        "$\\ln 2$, car $\\int_0^1 \\frac{dx}{1 + x} = \\ln 2$",
        "$\\frac{1}{2}$, car $\\frac{x^n}{1 + x}$ vaut $\\frac{1}{2}$ en $x = 1$",
        "La suite $(I_n)$ n'a pas de limite"
      ],
      "correctIndex": 0,
      "answer": "$0$, car $0 \\le I_n \\le \\frac{1}{n + 1}$",
      "hint1": "Encadre la fonction intégrée sur $[0 ; 1]$ par deux fonctions simples, puis intègre l'encadrement (positivité de l'intégrale).",
      "hint2": "Pour $x \\in [0 ; 1]$, $1 \\le 1 + x$, donc $0 \\le \\frac{x^n}{1 + x} \\le x^n$.",
      "solution": "Pour $x \\in [0 ; 1]$, $0 \\le \\frac{x^n}{1 + x} \\le x^n$. Par croissance de l'intégrale, $0 \\le I_n \\le \\int_0^1 x^n\\,dx = \\frac{1}{n + 1}$, donc $I_n \\to 0$ par encadrement. La valeur $\\ln 2$ est celle de $I_0$ seulement, et la valeur en $x = 1$ ne suffit pas : $\\frac{x^n}{1 + x} \\to 0$ pour tout $x \\in [0 ; 1[$."
    }
  ],
  "L1-GEO": [
    {
      "id": "L1-GEO-1",
      "tier": 1,
      "type": "mcq",
      "title": "Produit scalaire et vecteur normal à une droite",
      "skill": "Déterminer un vecteur normal à partir de l'équation cartésienne dans R²",
      "statement": "Dans le plan muni d'un repère orthonormé, quel est un vecteur normal à la droite d'équation $3x - 4y + 7 = 0$ ?",
      "options": [
        "$\\vec{n}(3; -4)$",
        "$\\vec{n}(4; 3)$",
        "$\\vec{n}(-4; 3)$",
        "$\\vec{n}(3; 4)$"
      ],
      "correctIndex": 0,
      "answer": "$\\vec{n}(3; -4)$",
      "hint1": "Dans l'équation $ax + by + c = 0$, les coefficients $a$ et $b$ donnent un vecteur normal.",
      "hint2": "Identifie $a$ et $b$ dans $3x - 4y + 7 = 0$, en faisant attention au signe de $b$.",
      "solution": "Une droite d'équation cartésienne $ax + by + c = 0$ admet pour vecteur normal le vecteur $\\vec{n}(a; b)$. Ici, $a = 3$ et $b = -4$, donc $\\vec{n}(3; -4)$ est normal à la droite."
    },
    {
      "id": "L1-GEO-3",
      "tier": 1,
      "type": "mcq",
      "title": "Conique monofocale et excentricité",
      "skill": "Déterminer la nature d'une conique selon son excentricité",
      "statement": "Soit une conique propre de foyer $F$, de directrice $\\mathcal{D}$ et d'excentricité $e = 0{,}75$. Quelle est sa nature géométrique ?",
      "options": [
        "Une ellipse",
        "Une parabole",
        "Une hyperbole",
        "Un cercle"
      ],
      "correctIndex": 0,
      "answer": "Une ellipse",
      "hint1": "Comparer l'excentricité $e$ à 1.",
      "hint2": "Selon que $e < 1$, $e = 1$ ou $e > 1$, on obtient une ellipse, une parabole ou une hyperbole : dans quel cas se trouve $e = 0{,}75$ ?",
      "solution": "Par définition monofocale d'une conique propre, si $0 < e < 1$, la courbe est une ellipse (courbe fermée bornée). Pour $e = 1$ c'est une parabole, et pour $e > 1$ une hyperbole."
    },
    {
      "id": "L1-GEO-2",
      "tier": 2,
      "type": "mcq",
      "title": "Équation cartésienne et éléments d'un cercle",
      "skill": "Identifier le centre et le rayon d'un cercle dans le plan",
      "statement": "Quelle est la nature géométrique et les éléments caractéristiques de l'ensemble d'équation $x^2 + y^2 - 4x + 6y + 4 = 0$ ?",
      "options": [
        "Un cercle de centre $\\Omega(2; -3)$ et de rayon $R = 3$",
        "Un cercle de centre $\\Omega(-2; 3)$ et de rayon $R = 3$",
        "Un cercle de centre $\\Omega(2; -3)$ et de rayon $R = 9$",
        "L'ensemble vide $\\emptyset$"
      ],
      "correctIndex": 0,
      "answer": "Un cercle de centre $\\Omega(2; -3)$ et de rayon $R = 3$",
      "hint1": "Mettre sous forme canonique : $(x - 2)^2 - 4 + (y + 3)^2 - 9 + 4 = 0$.",
      "hint2": "Regroupe les constantes pour obtenir $(x - 2)^2 + (y + 3)^2 = R^2$, puis lis le centre et calcule $R$.",
      "solution": "En regroupant les termes : $(x - 2)^2 - 4 + (y + 3)^2 - 9 + 4 = 0 \\iff (x - 2)^2 + (y + 3)^2 = 9 = 3^2$. Il s'agit du cercle de centre $\\Omega(2; -3)$ et de rayon $R = 3$."
    },
    {
      "id": "L1-GEO-2b",
      "tier": 2,
      "type": "exact",
      "title": "Barycentre de deux points pondérés",
      "skill": "Calculer les coordonnées d'un barycentre",
      "statement": "Dans un repère, on considère $A(1 ; 2)$ et $B(7 ; -4)$. Quelles sont les coordonnées du barycentre $G$ de $(A, 2)$ et $(B, 1)$ ?\n\n*Écrire $(x ; y)$.*",
      "answer": "(3 ; 0)",
      "placeholder": "(x ; y)",
      "hint1": "On a $x_G = \\dfrac{a x_A + b x_B}{a + b}$, de même pour $y_G$.",
      "hint2": "Ici la somme des coefficients vaut $3$ : calcule d'abord $2 x_A + x_B$.",
      "solution": "La somme des coefficients vaut $3 \\neq 0$. $x_G = \\dfrac{2 \\times 1 + 7}{3} = 3$ et $y_G = \\dfrac{2 \\times 2 + (-4)}{3} = 0$, donc $G(3 ; 0)$."
    },
    {
      "id": "L1-GEO-5",
      "tier": 2,
      "type": "mcq",
      "title": "Écriture complexe d'une rotation",
      "skill": "Écrire une rotation sous la forme $z' = az + b$",
      "statement": "Dans le plan complexe, quelle est l'écriture complexe de la rotation de centre $\\Omega$ d'affixe $1 + i$ et d'angle $\\frac{\\pi}{2}$ ?",
      "options": [
        "$z' = iz + 2$",
        "$z' = iz + 1 + i$",
        "$z' = iz$",
        "$z' = -iz + 2i$"
      ],
      "correctIndex": 0,
      "answer": "$z' = iz + 2$",
      "hint1": "La rotation de centre $\\Omega(\\omega)$ et d'angle $\\theta$ s'écrit $z' - \\omega = e^{i\\theta}(z - \\omega)$ (cours, partie 8).",
      "hint2": "Ici $e^{i\\pi/2} = i$ : $z' = i(z - 1 - i) + 1 + i$ ; développe.",
      "solution": "$z' - (1 + i) = i\\big(z - (1 + i)\\big)$, donc $z' = iz - i - i^2 + 1 + i = iz + 2$. Vérification : $\\Omega$ est fixe, car $i(1 + i) + 2 = 1 + i$. L'écriture $z' = -iz + 2i$ fixe aussi $1 + i$, mais c'est la rotation d'angle $-\\frac{\\pi}{2}$."
    },
    {
      "id": "L1-GEO-4",
      "tier": 3,
      "type": "exact",
      "title": "Équation réduite d'une ellipse et distance focale",
      "skill": "Calculer la distance focale 2c et l'excentricité d'une ellipse",
      "statement": "Soit l'ellipse d'équation réduite $\\frac{x^2}{169} + \\frac{y^2}{144} = 1$. Que vaut sa distance focale $2c$ (distance entre ses deux foyers) ?",
      "answer": "10",
      "placeholder": "Un nombre",
      "hint1": "Identifie $a$ et $b$ ($a > b$), puis utilise la relation $c^2 = a^2 - b^2$ propre à l'ellipse.",
      "hint2": "$a^2 = 169$ et $b^2 = 144$, donc $c^2 = 169 - 144$.",
      "solution": "On a $a = 13$ et $b = 12$. La relation $c^2 = a^2 - b^2$ donne $c^2 = 169 - 144 = 25$, d'où $c = 5$. La distance focale est $2c = 10$ (foyers $F(-5 ; 0)$ et $F'(5 ; 0)$). La valeur $2\\sqrt{313}$ viendrait de $c^2 = a^2 + b^2$, qui est la relation de l'hyperbole ; $26 = 2a$ est la longueur du grand axe."
    },
    {
      "id": "L1-GEO-6",
      "tier": 3,
      "type": "mcq",
      "title": "Éléments d'une similitude directe",
      "skill": "Déterminer centre, rapport et angle de $z \\mapsto az + b$",
      "statement": "Quelle est la nature de la transformation du plan d'écriture complexe $z' = (1 + i)z + 2$ ?",
      "options": [
        "Similitude de centre $\\Omega(2i)$, de rapport $\\sqrt{2}$ et d'angle $\\frac{\\pi}{4}$",
        "Similitude de centre $\\Omega(-2i)$, de rapport $\\sqrt{2}$ et d'angle $\\frac{\\pi}{4}$",
        "Similitude de centre $\\Omega(2i)$, de rapport $2$ et d'angle $\\frac{\\pi}{4}$",
        "Rotation de centre $\\Omega(2i)$ et d'angle $\\frac{\\pi}{4}$"
      ],
      "correctIndex": 0,
      "answer": "Similitude de centre $\\Omega(2i)$, de rapport $\\sqrt{2}$ et d'angle $\\frac{\\pi}{4}$",
      "hint1": "Cherche le point fixe $\\omega$ en résolvant $\\omega = (1 + i)\\omega + 2$, puis écris $a = 1 + i$ sous forme exponentielle (cours, partie 8).",
      "hint2": "Le point fixe vérifie $-i\\omega = 2$ ; et $|1 + i| = \\sqrt{2}$.",
      "solution": "$\\omega = (1 + i)\\omega + 2 \\iff -i\\omega = 2 \\iff \\omega = \\frac{2}{-i} = 2i$. Alors $z' - 2i = (1 + i)(z - 2i)$, avec $1 + i = \\sqrt{2}\\,e^{i\\pi/4}$ : c'est la similitude de centre $\\Omega(2i)$, de rapport $\\sqrt{2}$ et d'angle $\\frac{\\pi}{4}$. Ce n'est pas une rotation, car $|1 + i| \\neq 1$."
    },
    {
      "id": "L1-GEO-7",
      "tier": 4,
      "type": "mcq",
      "title": "Nature d'un triangle par les complexes",
      "skill": "Utiliser le quotient $\\frac{c - a}{b - a}$ pour caractériser un triangle",
      "statement": "Les points $A$, $B$, $C$ ont pour affixes $a = 0$, $b = 2$ et $c = 1 + i\\sqrt{3}$. Que vaut $\\frac{c - a}{b - a}$, et quelle est la nature du triangle $ABC$ ?",
      "options": [
        "$\\frac{c - a}{b - a} = e^{i\\pi/3}$ : $ABC$ est équilatéral",
        "$\\frac{c - a}{b - a} = e^{i\\pi/3}$ : $ABC$ est rectangle en $A$",
        "$\\frac{c - a}{b - a} = e^{i\\pi/6}$ : $ABC$ est isocèle en $A$, non équilatéral",
        "$\\frac{c - a}{b - a} = i$ : $ABC$ est rectangle isocèle en $A$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{c - a}{b - a} = e^{i\\pi/3}$ : $ABC$ est équilatéral",
      "hint1": "Le module de $\\frac{c - a}{b - a}$ vaut $\\frac{AC}{AB}$ et son argument mesure l'angle $(\\overrightarrow{AB}, \\overrightarrow{AC})$ (cours, partie 8).",
      "hint2": "$\\frac{c - a}{b - a} = \\frac{1 + i\\sqrt{3}}{2} = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ : reconnais un nombre de module $1$ dont tu connais l'argument.",
      "solution": "$\\frac{c - a}{b - a} = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = e^{i\\pi/3}$. Donc $AC = AB$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\frac{\\pi}{3}$ : $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\\frac{\\pi}{3}$. Le triangle $ABC$ est isocèle en $A$ avec un angle de $\\frac{\\pi}{3}$ au sommet, donc ses deux autres angles mesurent aussi $\\frac{\\pi}{3}$ : il est équilatéral."
    },
    {
      "id": "L1-GEO-8",
      "tier": 4,
      "type": "mcq",
      "title": "Réduction d'une équation de conique",
      "skill": "Réduire une équation du second degré par complétion des carrés",
      "statement": "Quelle est la nature de l'ensemble d'équation $x^2 + 4y^2 - 2x - 16y + 13 = 0$ dans un repère orthonormé ?",
      "options": [
        "Une ellipse de centre $\\Omega(1 ; 2)$ et d'excentricité $\\frac{\\sqrt{3}}{2}$",
        "Une ellipse de centre $\\Omega(1 ; 2)$ et d'excentricité $\\frac{1}{2}$",
        "Une hyperbole de centre $\\Omega(1 ; 2)$ et d'excentricité $\\frac{\\sqrt{5}}{2}$",
        "Un cercle de centre $\\Omega(1 ; 2)$ et de rayon $2$"
      ],
      "correctIndex": 0,
      "answer": "Une ellipse de centre $\\Omega(1 ; 2)$ et d'excentricité $\\frac{\\sqrt{3}}{2}$",
      "hint1": "Complète les carrés en $x$ et en $y$, puis divise pour obtenir une équation réduite $\\frac{X^2}{a^2} \\pm \\frac{Y^2}{b^2} = 1$ (cours, partie 6).",
      "hint2": "$x^2 - 2x = (x - 1)^2 - 1$ et $4y^2 - 16y = 4(y - 2)^2 - 16$ : l'équation devient $(x - 1)^2 + 4(y - 2)^2 = 4$.",
      "solution": "On obtient $(x - 1)^2 + 4(y - 2)^2 = 1 + 16 - 13 = 4$, soit $\\frac{(x - 1)^2}{4} + \\frac{(y - 2)^2}{1} = 1$ : ellipse de centre $\\Omega(1 ; 2)$, avec $a = 2$ et $b = 1$. Alors $c = \\sqrt{a^2 - b^2} = \\sqrt{3}$ et $e = \\frac{c}{a} = \\frac{\\sqrt{3}}{2}$. Ce n'est pas un cercle, car les coefficients de $(x - 1)^2$ et de $(y - 2)^2$ diffèrent."
    }
  ]
};

window.MATHS_WORKSHEETS_L1 = {
  "L1-MAT": [
    {
      "id": "L1-MAT-fiche_td",
      "title": "Feuille de TD L1 : Systèmes linéaires et Pivot de Gauss",
      "filename": "TD_L1_Pivot_Gauss.md",
      "statement": `## Travaux Dirigés L1 : Systèmes Linéaires et Algorithme de Gauss

### Exercice 1 : Résolution par échelonnement (6 points)
Résoudre dans $\\mathbb{R}^3$ par la méthode du pivot de Gauss le système linéaire suivant :
$$\\begin{cases} x + 2y - z = 3 \\\\ 2x + 5y + z = 11 \\\\ -x + y + 4z = 2 \\end{cases}$$

### Exercice 2 : Inversion de matrice (4 points)
À l'aide de l'algorithme de Gauss-Jordan, inverser la matrice :
$$A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 2 & -1 & 3 \\\\ 4 & 1 & 8 \\end{pmatrix}$$`,
      "solution": `### Correction Exercice 1
1. Matrice augmentée :
$\\begin{pmatrix} 1 & 2 & -1 & \\mid & 3 \\\\ 2 & 5 & 1 & \\mid & 11 \\\\ -1 & 1 & 4 & \\mid & 2 \\end{pmatrix}$
2. Élimination : $L_2 \\leftarrow L_2 - 2L_1$ et $L_3 \\leftarrow L_3 + L_1$ :
$\\begin{pmatrix} 1 & 2 & -1 & \\mid & 3 \\\\ 0 & 1 & 3 & \\mid & 5 \\\\ 0 & 3 & 3 & \\mid & 5 \\end{pmatrix}$
3. Élimination : $L_3 \\leftarrow L_3 - 3L_2$ :
$\\begin{pmatrix} 1 & 2 & -1 & \\mid & 3 \\\\ 0 & 1 & 3 & \\mid & 5 \\\\ 0 & 0 & -6 & \\mid & -10 \\end{pmatrix}$
4. Remontée : $-6z = -10 \\implies z = \\frac{5}{3}$.
$y + 3(5/3) = 5 \\implies y = 0$.
$x + 2(0) - 5/3 = 3 \\implies x = 3 + 5/3 = \\frac{14}{3}$.
Conclusion : $S = \\left\\{\\left(\\frac{14}{3} ; 0 ; \\frac{5}{3}\\right)\\right\\}$.

### Correction Exercice 2
On écrit $A$ et $I_3$ côte à côte, puis on transforme $A$ en $I_3$ par des opérations sur les lignes.
1. Matrice augmentée :
$\\left(\\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\\\ 2 & -1 & 3 & 0 & 1 & 0 \\\\ 4 & 1 & 8 & 0 & 0 & 1 \\end{array}\\right)$
2. Première colonne : $L_2 \\leftarrow L_2 - 2L_1$ et $L_3 \\leftarrow L_3 - 4L_1$ :
$\\left(\\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\\\ 0 & -1 & -1 & -2 & 1 & 0 \\\\ 0 & 1 & 0 & -4 & 0 & 1 \\end{array}\\right)$
3. Deuxième colonne : $L_3 \\leftarrow L_3 + L_2$, puis $L_2 \\leftarrow -L_2$ :
$\\left(\\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 2 & -1 & 0 \\\\ 0 & 0 & -1 & -6 & 1 & 1 \\end{array}\\right)$
Il y a trois pivots : $A$ est inversible.
4. Troisième colonne : $L_3 \\leftarrow -L_3$, puis $L_1 \\leftarrow L_1 - 2L_3$ et $L_2 \\leftarrow L_2 - L_3$ :
$\\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & -11 & 2 & 2 \\\\ 0 & 1 & 0 & -4 & 0 & 1 \\\\ 0 & 0 & 1 & 6 & -1 & -1 \\end{array}\\right)$
Conclusion : $A^{-1} = \\begin{pmatrix} -11 & 2 & 2 \\\\ -4 & 0 & 1 \\\\ 6 & -1 & -1 \\end{pmatrix}$.
Contrôle : la première ligne de $A A^{-1}$ est $(-11 + 12 ; 2 - 2 ; 2 - 2) = (1 ; 0 ; 0)$.`
    }
  ],
  "L1-CMP": [
    {
      "id": "L1-CMP-fiche_td",
      "title": "Feuille de TD L1 : Polynômes et Décomposition en Éléments Simples (DES)",
      "filename": "TD_L1_Polynomes_DES.md",
      "statement": `## Travaux Dirigés L1 : Polynômes et Décomposition en Éléments Simples

### Exercice 1 : Factorisation de polynômes (5 points)
1. Factoriser $P(X) = X^4 - 16$ en produit de polynômes irréductibles dans $\\mathbb{C}[X]$, puis dans $\\mathbb{R}[X]$.
2. Factoriser complètement $Q(X) = X^4 + X^2 + 1$ dans $\\mathbb{R}[X]$ à l'aide de l'identité $X^4 + X^2 + 1 = (X^2 + 1)^2 - X^2$.

### Exercice 2 : DES à pôles simples réels (7 points)
Soit la fraction rationnelle $F(X) = \\frac{2X + 5}{(X - 1)(X + 2)(X + 3)}$.
1. Justifier que la partie entière de $F$ est nulle.
2. Donner la forme générale de la décomposition en éléments simples de $F$ dans $\\mathbb{R}(X)$.
3. Déterminer les trois coefficients réels par la méthode des pôles simples.

### Exercice 3 : Pôle multiple et partie entière (8 points)
On considère la fraction rationnelle $G(X) = \\frac{X^3 + 2}{(X - 1)^2 (X + 2)}$.
1. Déterminer la partie entière de $G$.
2. Donner la forme théorique de la décomposition en éléments simples de $G$ dans $\\mathbb{R}(X)$.
3. Calculer l'ensemble des coefficients associés et en déduire l'écriture finale de $G(X)$.`,
      "solution": `### Correction Exercice 1 : Factorisation (5 points)
1. $P(X) = X^4 - 16 = (X^2 - 4)(X^2 + 4) = (X - 2)(X + 2)(X^2 + 4)$.
• Dans $\\mathbb{R}[X]$ : $X^2 + 4$ a un discriminant négatif $\\Delta = -16 < 0$, donc la factorisation en irréductibles est $(X - 2)(X + 2)(X^2 + 4)$. *(1,5 pt)*
• Dans $\\mathbb{C}[X]$ : $X^2 + 4 = (X - 2i)(X + 2i)$, d'où $P(X) = (X - 2)(X + 2)(X - 2i)(X + 2i)$. *(1 pt)*
2. $Q(X) = (X^2 + 1)^2 - X^2 = (X^2 - X + 1)(X^2 + X + 1)$.
Pour ces deux trinômes, $\\Delta = 1 - 4 = -3 < 0$, ils sont donc irréductibles dans $\\mathbb{R}[X]$. *(2,5 pts)*

### Correction Exercice 2 : DES à pôles simples (7 points)
1. $\\deg(N) = 1$ et $\\deg(D) = 3$. Comme $\\deg(N) < \\deg(D)$, la division euclidienne donne un quotient nul : la partie entière est $E = 0$. *(1,5 pt)*
2. Les pôles du dénominateur sont $1, -2, -3$, tous réels et simples. La décomposition s'écrit :
$$F(X) = \\frac{a}{X - 1} + \\frac{b}{X + 2} + \\frac{c}{X + 3}$$ *(1,5 pt)*
3. Calcul des coefficients :
• $a = \\lim_{X \\to 1} (X - 1)F(X) = \\frac{2(1) + 5}{(1 + 2)(1 + 3)} = \\frac{7}{3 \\times 4} = \\frac{7}{12}$. *(1,5 pt)*
• $b = \\lim_{X \\to -2} (X + 2)F(X) = \\frac{2(-2) + 5}{(-2 - 1)(-2 + 3)} = \\frac{1}{(-3)(1)} = -\\frac{1}{3} = -\\frac{4}{12}$. *(1,5 pt)*
• $c = \\lim_{X \\to -3} (X + 3)F(X) = \\frac{2(-3) + 5}{(-3 - 1)(-3 + 2)} = \\frac{-1}{(-4)(-1)} = -\\frac{1}{4} = -\\frac{3}{12}$. *(1 pt)*
Conclusion : $F(X) = \\frac{7}{12(X - 1)} - \\frac{1}{3(X + 2)} - \\frac{1}{4(X + 3)}$.

### Correction Exercice 3 : Pôle multiple et partie entière (8 points)
1. $\\deg(X^3 + 2) = 3$ et $\\deg(D) = \\deg((X^2 - 2X + 1)(X + 2)) = \\deg(X^3 - 3X + 2) = 3$.
Le rapport des coefficients dominants est $1/1 = 1$, donc la partie entière est $E(X) = 1$. *(2 pts)*
2. Le pôle $1$ est double et le pôle $-2$ est simple :
$$G(X) = 1 + \\frac{\\alpha}{(X - 1)^2} + \\frac{\\beta}{X - 1} + \\frac{\\gamma}{X + 2}$$ *(2 pts)*
3. Calcul des coefficients :
• Multiplions par $(X - 1)^2$ et posons $X = 1$ :
$\\alpha = \\frac{1^3 + 2}{1 + 2} = \\frac{3}{3} = 1$. *(1,5 pt)*
• Multiplions par $X + 2$ et posons $X = -2$ :
$\\gamma = \\frac{(-2)^3 + 2}{(-2 - 1)^2} = \\frac{-8 + 2}{9} = -\\frac{6}{9} = -\\frac{2}{3}$. *(1,5 pt)*
• Pour obtenir $\\beta$, évaluons en $X = 0$ :
$G(0) = \\frac{2}{(-1)^2 \\times 2} = 1$.
Or $G(0) = 1 + \\frac{1}{1} - \\beta - \\frac{2/3}{2} = 2 - \\beta - \\frac{1}{3} = \\frac{5}{3} - \\beta$.
Donc $1 = \\frac{5}{3} - \\beta \\implies \\beta = \\frac{2}{3}$. *(1 pt)*
Conclusion finale : $G(X) = 1 + \\frac{1}{(X - 1)^2} + \\frac{2}{3(X - 1)} - \\frac{2}{3(X + 2)}$.`
    }
  ],
  "L1-REL": [
    {
      "id": "L1-REL-fiche_td",
      "title": "Feuille de TD L1 : Nombres Réels, Borne Supérieure et Densité",
      "filename": "TD_L1_Reels_Borne_Sup_Densite.md",
      "statement": `## Travaux Dirigés L1 : Propriétés des Nombres Réels et Topologie de R

### Exercice 1 : Caractérisation de la borne supérieure (6 points)
Soit la partie $A = \\left\\{ \\frac{2n - 1}{n + 1} \\;\\middle|\\; n \\in \\mathbb{N}^* \\right\\}$.
1. Montrer que $A$ est bornée.
2. Déterminer $\\inf(A)$ et préciser s'il s'agit d'un minimum.
3. À l'aide de la caractérisation par $\\varepsilon$, démontrer que $\\sup(A) = 2$.
4. Le nombre $2$ est-il un maximum de $A$ ? Justifier.

### Exercice 2 : Densité des nombres décimaux D dans R (8 points)
On note $\\mathbb{D} = \\left\\{ \\frac{p}{10^q} \\;\\middle|\\; p \\in \\mathbb{Z}, q \\in \\mathbb{N} \\right\\}$ l'ensemble des décimaux.
1. Soit $z \\in \\mathbb{R}$. Pour tout $n \\in \\mathbb{N}$, on pose $u_n = \\frac{\\lfloor 10^n z \\rfloor}{10^n}$.
   Démontrer que la suite $(u_n)_{n \\in \\mathbb{N}}$ est à valeurs dans $\\mathbb{D}$ et converge vers $z$.
2. Soient deux réels $x$ et $y$ tels que $x < y$. On pose $z = \\frac{x + y}{2}$ et $\\varepsilon = \\frac{y - x}{2} > 0$.
   En utilisant la question 1, prouver qu'il existe un entier $q \\in \\mathbb{N}$ tel que $x < u_q < y$.
3. En déduire que $\\mathbb{D}$ est dense dans $\\mathbb{R}$, puis que $\\mathbb{Q}$ est dense dans $\\mathbb{R}$.

### Exercice 3 : Borne supérieure sans maximum (6 points)
Soit la partie $B = \\{ x \\in \\mathbb{Q} \\mid x < \\sqrt{2} \\}$.
1. Justifier rigoureusement que $B$ admet une borne supérieure dans $\\mathbb{R}$, notée $M$.
2. Montrer que $M \\le \\sqrt{2}$.
3. Par un raisonnement par l'absurde et en exploitant la densité de $\\mathbb{Q}$ dans $\\mathbb{R}$, démontrer que $M = \\sqrt{2}$.
4. Pourquoi $B$ n'admet-il aucun plus grand élément ?`,
      "solution": `### Correction Exercice 1 : Borne supérieure (6 points)
1. Pour tout $n \\ge 1$, $\\frac{2n - 1}{n + 1} = \\frac{2(n + 1) - 3}{n + 1} = 2 - \\frac{3}{n + 1}$.
Comme $n \\ge 1$, on a $n + 1 \\ge 2$, donc $0 < \\frac{3}{n + 1} \\le \\frac{3}{2}$.
Ainsi : $2 - \\frac{3}{2} \\le \\frac{2n - 1}{n + 1} < 2 \\iff \\frac{1}{2} \\le \\frac{2n - 1}{n + 1} < 2$. La partie $A$ est minorée par $1/2$ et majorée par $2$, donc $A$ est bornée. *(1,5 pt)*
2. Pour $n = 1$, $\\frac{2(1) - 1}{1 + 1} = \\frac{1}{2} \\in A$. Comme $\\forall x \\in A, x \\ge 1/2$, on a $\\inf(A) = \\min(A) = \\frac{1}{2}$. *(1,5 pt)*
3. $2$ est un majorant de $A$. Soit $\\varepsilon > 0$. On cherche $n \\in \\mathbb{N}^*$ tel que $2 - \\varepsilon < 2 - \\frac{3}{n + 1} \\iff \\frac{3}{n + 1} < \\varepsilon \\iff n + 1 > \\frac{3}{\\varepsilon}$.
D'après la propriété d'Archimède, un tel entier $n$ existe toujours.
Par la caractérisation par $\\varepsilon$, $\\sup(A) = 2$. *(2 pts)*
4. Si $2 \\in A$, il existerait $n \\in \\mathbb{N}^*$ tel que $2 - \\frac{3}{n + 1} = 2 \\iff -\\frac{3}{n + 1} = 0$, impossible. Donc $2 \\notin A$, et $A$ n'admet pas de maximum. *(1 pt)*

### Correction Exercice 2 : Densité des décimaux (8 points)
1. Par définition de la partie entière, pour tout réel $t$, on a $t - 1 < \\lfloor t \\rfloor \\le t$.
En appliquant avec $t = 10^n z$ et en divisant par $10^n > 0$ :
$$z - \\frac{1}{10^n} < \\frac{\\lfloor 10^n z \\rfloor}{10^n} \\le z \\iff z - 10^{-n} < u_n \\le z$$
Comme $\\lim_{n \\to +\\infty} 10^{-n} = 0$, le théorème des gendarmes assure que $\\lim_{n \\to +\\infty} u_n = z$.
De plus, $p = \\lfloor 10^n z \\rfloor \\in \\mathbb{Z}$ et $10^n = 10^q$ avec $q = n \\in \\mathbb{N}$, donc $u_n \\in \\mathbb{D}$. *(3 pts)*
2. L'intervalle $]x ; y[$ est centré en $z = \\frac{x+y}{2}$ de rayon $\\varepsilon = \\frac{y-x}{2} > 0$, c'est-à-dire $]x ; y[ = ]z - \\varepsilon ; z + \\varepsilon[$.
Comme $u_n \\to z$, par définition de la limite pour $\\varepsilon > 0$, il existe un rang $q \\in \\mathbb{N}$ tel que pour tout $n \\ge q$, $|u_n - z| < \\varepsilon$.
En particulier pour $n = q$, $z - \\varepsilon < u_q < z + \\varepsilon$, ce qui équivaut exactement à $x < u_q < y$. *(3 pts)*
3. Pour tous réels $x < y$, il existe un décimal $d = u_q \\in \\mathbb{D}$ tel que $x < d < y$. Donc $\\mathbb{D}$ est dense dans $\\mathbb{R}$.
Comme tout décimal est un rationnel ($\\mathbb{D} \\subset \\mathbb{Q}$), on a également $x < d < y$ avec $d \\in \\mathbb{Q}$, ce qui prouve la densité de $\\mathbb{Q}$ dans $\\mathbb{R}$. *(2 pts)*

### Correction Exercice 3 : Borne supérieure sans max (6 points)
1. $B$ est non vide (par exemple $0 \\in B$) et $B$ est majoré par $\\sqrt{2}$ (car tout $x \\in B$ vérifie $x < \\sqrt{2}$).
Par l'axiome de la borne supérieure, toute partie non vide et majorée de $\\mathbb{R}$ admet une borne supérieure dans $\\mathbb{R}$. Donc $M = \\sup(B)$ existe. *(1,5 pt)*
2. Comme $\\sqrt{2}$ est un majorant de $B$ et que $M$ est le plus petit des majorants, on a $M \\le \\sqrt{2}$. *(1 pt)*
3. Supposons par l'absurde que $M < \\sqrt{2}$.
Par densité de $\\mathbb{Q}$ dans $\\mathbb{R}$, il existe un rationnel $r \\in \\mathbb{Q}$ tel que $M < r < \\sqrt{2}$.
Puisque $r \\in \\mathbb{Q}$ et $r < \\sqrt{2}$, par définition de $B$, on a $r \\in B$.
Mais alors $r \\in B$ et $r > M$, ce qui contredit le fait que $M$ majore $B$ !
Cette contradiction prouve que $M = \\sqrt{2}$. *(2,5 pts)*
4. Si $B$ admettait un plus grand élément, ce serait $\\max(B) = \\sup(B) = \\sqrt{2}$.
Or $\\sqrt{2} \\notin \\mathbb{Q}$, donc $\\sqrt{2} \\notin B$. Par conséquent, $B$ n'a pas de maximum. *(1 pt)*`
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_L1);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_L1);

