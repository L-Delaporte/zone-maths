// Métadonnées des chapitres et domaines du collège : 6ème (cycle 3) puis 5ème, 4ème, 3ème (cycle 4)
// Conformes aux programmes officiels publiés au Bulletin officiel de l'Éducation nationale
// (6ème : programme du cycle 3, arrêté du 10 avril 2025, BO n° 16 du 17 avril 2025).
// Appartenance d'un chapitre à un niveau : son niveau principal (champ level, '3eme' par défaut)
// et, s'il est partagé entre plusieurs voies, les niveaux du champ optionnel levels: [...].
// Un chapitre partagé garde un seul identifiant : mêmes progrès quelle que soit la voie.
// Fonction unique utilisée partout (MathsApp.chapterInLevel y délègue).
window.MathsChapterLevels = {
  of(c) {
    if (!c) return [];
    const main = c.level || '3eme';
    return Array.isArray(c.levels) && c.levels.length ? Array.from(new Set([main].concat(c.levels))) : [main];
  },
  has(c, level) {
    return this.of(c).includes(level);
  }
};

window.MATHS_CHAPTERS = [
  {
    "id": "6N1",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N1_Entiers_et_decimaux",
    "num": "6N1",
    "title": "Nombres entiers et décimaux : écritures et valeur des chiffres",
    "shortTitle": "Entiers & décimaux",
    "icon": "hash",
    "badge": "Maître des Rangs",
    "color": "#2563eb",
    "description": "Valeur des chiffres selon leur rang (jusqu'au millième), grands nombres jusqu'au milliard, fractions décimales, nombres mixtes et pourcentages : passer d'une écriture à une autre.",
    "skills": [
      "Donner la valeur d'un chiffre selon son rang",
      "Lire et écrire des grands nombres et des décimaux",
      "Passer d'une écriture décimale à une fraction décimale ou un pourcentage"
    ]
  },
  {
    "id": "6N2",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N2_Comparer_ranger_arrondir",
    "num": "6N2",
    "title": "Comparer, ranger, encadrer et arrondir des nombres décimaux",
    "shortTitle": "Comparer & arrondir",
    "icon": "ruler",
    "badge": "Rangeur Décimal",
    "color": "#3b82f6",
    "description": "Repérer des décimaux sur une demi-droite graduée, comparer et ranger des nombres décimaux, intercaler, encadrer et arrondir à l'unité, au dixième ou au centième.",
    "skills": [
      "Lire et placer un décimal sur une demi-droite graduée",
      "Comparer et ranger des nombres décimaux",
      "Encadrer, intercaler et arrondir un décimal"
    ]
  },
  {
    "id": "6N3",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N3_Addition_soustraction",
    "num": "6N3",
    "title": "Addition et soustraction de nombres décimaux",
    "shortTitle": "Additions & soustractions",
    "icon": "plus",
    "badge": "Calculateur Agile",
    "color": "#1d4ed8",
    "description": "Poser et effectuer additions et soustractions de décimaux, calcul mental, ordre de grandeur pour contrôler un résultat et problèmes additifs.",
    "skills": [
      "Additionner et soustraire des décimaux",
      "Calculer mentalement avec des décimaux",
      "Contrôler un résultat par un ordre de grandeur"
    ]
  },
  {
    "id": "6N4",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N4_Multiplication_decimaux",
    "num": "6N4",
    "title": "Multiplication de nombres décimaux",
    "shortTitle": "Multiplication",
    "icon": "x",
    "badge": "Multiplicateur Expert",
    "color": "#1e40af",
    "description": "Multiplier par 10, 100, 1 000 et par 0,1 ; 0,01 ; 0,001, multiplier deux décimaux, estimer un produit par un ordre de grandeur et résoudre des problèmes.",
    "skills": [
      "Multiplier et diviser par 10, 100, 1 000",
      "Multiplier par 0,1 ; 0,01 ; 0,001",
      "Calculer le produit de deux décimaux"
    ]
  },
  {
    "id": "6N5",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N5_Division_multiples_diviseurs",
    "num": "6N5",
    "title": "Division euclidienne, division décimale, multiples et diviseurs",
    "shortTitle": "Divisions",
    "icon": "divide",
    "badge": "As de la Division",
    "color": "#2563eb",
    "description": "Division euclidienne (quotient et reste), multiples et diviseurs, critères de divisibilité, division d'un décimal par un entier inférieur à 10 et problèmes de partage.",
    "skills": [
      "Effectuer une division euclidienne",
      "Reconnaître multiples et diviseurs",
      "Diviser un décimal par un entier"
    ]
  },
  {
    "id": "6N6",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N6_Fractions_sens",
    "num": "6N6",
    "title": "Fractions : quotient, repérage, égalité et comparaison",
    "shortTitle": "Fractions (sens)",
    "icon": "fraction",
    "badge": "Partageur Équitable",
    "color": "#3b82f6",
    "description": "La fraction comme quotient, placer une fraction sur une demi-droite graduée, fractions égales, simplification, nombres mixtes, comparer et encadrer des fractions.",
    "skills": [
      "Interpréter une fraction comme un quotient",
      "Placer une fraction sur une demi-droite graduée",
      "Reconnaître des fractions égales et comparer des fractions"
    ]
  },
  {
    "id": "6N7",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N7_Fractions_calculs",
    "num": "6N7",
    "title": "Calculs avec les fractions",
    "shortTitle": "Calculs de fractions",
    "icon": "pie-chart",
    "badge": "Chef des Fractions",
    "color": "#1d4ed8",
    "description": "Additionner et soustraire des fractions (dénominateurs égaux ou multiples), multiplier une fraction par un entier, prendre une fraction d'une quantité et résoudre des problèmes.",
    "skills": [
      "Additionner et soustraire des fractions",
      "Multiplier une fraction par un entier",
      "Calculer une fraction d'une quantité"
    ]
  },
  {
    "id": "6N8",
    "level": "6eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "6N8_Pensee_algebrique",
    "num": "6N8",
    "title": "Pensée algébrique : nombres inconnus, égalités à trou et motifs",
    "shortTitle": "Pensée algébrique",
    "icon": "variable",
    "badge": "Détective des Inconnues",
    "color": "#1e40af",
    "description": "Résoudre des problèmes à nombre inconnu, compléter des égalités à trou, programmes de calcul, modéliser avec des schémas en barres et trouver la régularité d'un motif évolutif.",
    "skills": [
      "Trouver un nombre inconnu dans une égalité",
      "Utiliser un programme de calcul",
      "Repérer la régularité d'un motif évolutif"
    ]
  },
  {
    "id": "6P1",
    "level": "6eme",
    "domain": "fonctions",
    "domainName": "Proportionnalité",
    "folder": "6P1_Proportionnalite",
    "num": "6P1",
    "title": "Proportionnalité : linéarité, retour à l'unité et échelles",
    "shortTitle": "Proportionnalité",
    "icon": "percent",
    "badge": "Maître des Proportions",
    "color": "#c2410c",
    "description": "Reconnaître une situation de proportionnalité, compléter un tableau par linéarité ou retour à l'unité, appliquer un pourcentage simple et utiliser une échelle.",
    "skills": [
      "Reconnaître une situation de proportionnalité",
      "Calculer une valeur manquante dans une situation de proportionnalité",
      "Utiliser une échelle ou un pourcentage simple"
    ]
  },
  {
    "id": "6M1",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Grandeurs et Mesures",
    "folder": "6M1_Longueurs_perimetres",
    "num": "6M1",
    "title": "Longueurs et périmètres (polygones et cercle)",
    "shortTitle": "Longueurs & périmètres",
    "icon": "ruler",
    "badge": "Arpenteur",
    "color": "#059669",
    "description": "Conversions d'unités de longueur, périmètre d'un polygone, formules du carré et du rectangle, périmètre du disque et de figures composées.",
    "skills": [
      "Convertir des longueurs",
      "Calculer le périmètre d'un polygone",
      "Calculer le périmètre d'un disque"
    ]
  },
  {
    "id": "6M2",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Grandeurs et Mesures",
    "folder": "6M2_Aires",
    "num": "6M2",
    "title": "Aires : unités, carré, rectangle et figures composées",
    "shortTitle": "Aires",
    "icon": "square",
    "badge": "Géomètre des Surfaces",
    "color": "#10b981",
    "description": "Comparer des aires, distinguer aire et périmètre, convertir entre m², dm² et cm², calculer l'aire d'un carré, d'un rectangle et de figures composées par découpage.",
    "skills": [
      "Comparer des aires et les distinguer du périmètre",
      "Calculer l'aire d'un carré et d'un rectangle",
      "Convertir des unités d'aire"
    ]
  },
  {
    "id": "6M3",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Grandeurs et Mesures",
    "folder": "6M3_Volumes",
    "num": "6M3",
    "title": "Volumes : centimètre cube, pavés et cubes",
    "shortTitle": "Volumes",
    "icon": "box",
    "badge": "Bâtisseur de Cubes",
    "color": "#047857",
    "description": "Mesurer un volume en comptant des cubes unités, connaître le centimètre cube, dénombrer un assemblage de cubes couche par couche et comparer des volumes.",
    "skills": [
      "Compter des cubes unités",
      "Dénombrer un assemblage couche par couche",
      "Comparer des volumes"
    ]
  },
  {
    "id": "6M4",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Grandeurs et Mesures",
    "folder": "6M4_Durees",
    "num": "6M4",
    "title": "Repérage dans le temps et durées",
    "shortTitle": "Durées",
    "icon": "clock",
    "badge": "Maître du Temps",
    "color": "#065f46",
    "description": "Lire et calculer des horaires, convertir des durées (h, min, s), calculer une durée, un horaire de début ou de fin, et résoudre des problèmes de temps.",
    "skills": [
      "Convertir des durées",
      "Calculer une durée entre deux horaires",
      "Résoudre un problème d'horaires"
    ]
  },
  {
    "id": "6G1",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "6G1_Droites_segments_cercles",
    "num": "6G1",
    "title": "Droites, segments, distances, milieu et cercle",
    "shortTitle": "Droites & cercle",
    "icon": "compass",
    "badge": "Traceur Précis",
    "color": "#0f766e",
    "description": "Notations (droite, demi-droite, segment), distance entre deux points, milieu d'un segment, droites perpendiculaires et parallèles, cercle : centre, rayon, diamètre, corde.",
    "skills": [
      "Utiliser les notations de géométrie",
      "Utiliser milieu et distance",
      "Utiliser le vocabulaire du cercle"
    ]
  },
  {
    "id": "6G2",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "6G2_Mediatrice_symetrie",
    "num": "6G2",
    "title": "Médiatrice et symétrie axiale",
    "shortTitle": "Médiatrice & symétrie",
    "icon": "flip-horizontal",
    "badge": "Gardien du Miroir",
    "color": "#115e59",
    "description": "Définition et propriété caractéristique de la médiatrice, symétrique d'un point par rapport à une droite, propriétés de conservation de la symétrie axiale, axes de symétrie.",
    "skills": [
      "Connaître et utiliser la médiatrice",
      "Construire le symétrique d'une figure",
      "Utiliser les propriétés de la symétrie axiale"
    ]
  },
  {
    "id": "6G3",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "6G3_Angles",
    "num": "6G3",
    "title": "Angles : vocabulaire, mesure et bissectrice",
    "shortTitle": "Angles",
    "icon": "angle",
    "badge": "Rapporteur d'Or",
    "color": "#059669",
    "description": "Vocabulaire des angles (aigu, droit, obtus, plat, nul, plein, adjacents, opposés par le sommet, supplémentaires), mesure au rapporteur, construction et bissectrice.",
    "skills": [
      "Nommer et classer un angle",
      "Mesurer et construire un angle",
      "Utiliser angles supplémentaires, opposés et bissectrice"
    ]
  },
  {
    "id": "6G4",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "6G4_Triangles",
    "num": "6G4",
    "title": "Triangles : constructions, triangles particuliers et somme des angles",
    "shortTitle": "Triangles",
    "icon": "triangle",
    "badge": "Architecte des Triangles",
    "color": "#10b981",
    "description": "Construire des triangles, triangles rectangles, isocèles et équilatéraux, somme des angles d'un triangle (180°), médiatrices et cercle circonscrit.",
    "skills": [
      "Construire un triangle",
      "Utiliser les propriétés des triangles particuliers",
      "Utiliser la somme des angles d'un triangle"
    ]
  },
  {
    "id": "6G5",
    "level": "6eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "6G5_Vision_espace",
    "num": "6G5",
    "title": "Vision dans l'espace : assemblages de cubes et solides",
    "shortTitle": "Vision dans l'espace",
    "icon": "cube",
    "badge": "Explorateur 3D",
    "color": "#047857",
    "description": "Décrire et dénombrer des assemblages de cubes, vues de dessus, de face, de gauche et de droite, perspective cavalière, reconnaître cube et pavé droit (faces, arêtes, sommets) et leurs patrons.",
    "skills": [
      "Dénombrer les cubes d'un assemblage",
      "Associer un assemblage à ses vues",
      "Décrire cube et pavé droit"
    ]
  },
  {
    "id": "6D1",
    "level": "6eme",
    "domain": "fonctions",
    "domainName": "Organisation et Gestion de Données",
    "folder": "6D1_Gestion_donnees",
    "num": "6D1",
    "title": "Organisation et gestion de données : tableaux et diagrammes",
    "shortTitle": "Tableaux & données",
    "icon": "bar-chart",
    "badge": "Analyste en Herbe",
    "color": "#d97706",
    "description": "Recueillir et organiser des données, lire et construire un tableau, filtrer des données selon un critère, lire des diagrammes en barres et des graphiques.",
    "skills": [
      "Lire et compléter un tableau",
      "Filtrer des données selon un critère",
      "Lire un diagramme en barres"
    ]
  },
  {
    "id": "6D2",
    "level": "6eme",
    "domain": "fonctions",
    "domainName": "Organisation et Gestion de Données",
    "folder": "6D2_Probabilites",
    "num": "6D2",
    "title": "Probabilités : hasard et premières probabilités",
    "shortTitle": "Probabilités",
    "icon": "dices",
    "badge": "Apprenti du Hasard",
    "color": "#b45309",
    "description": "Vocabulaire du hasard (certain, impossible, probable), une probabilité est un nombre entre 0 et 1, calcul en situation d'équiprobabilité, comparaison avec des fréquences observées.",
    "skills": [
      "Comprendre le vocabulaire du hasard",
      "Calculer une probabilité simple",
      "Comparer fréquence observée et probabilité"
    ]
  },
  {
    "id": "6A1",
    "level": "6eme",
    "domain": "algo",
    "domainName": "Pensée Informatique",
    "folder": "6A1_Pensee_informatique",
    "num": "6A1",
    "title": "Initiation à la pensée informatique : instructions, séquences et boucles",
    "shortTitle": "Pensée informatique",
    "icon": "terminal",
    "badge": "Codeur Débutant",
    "color": "#7c3aed",
    "description": "Identifier une instruction, produire et exécuter une séquence d'instructions, répéter une séquence (boucle), programmer un déplacement simple sur un quadrillage et dans Scratch.",
    "skills": [
      "Exécuter une séquence d'instructions",
      "Utiliser une boucle « répéter »",
      "Programmer un déplacement sur quadrillage"
    ]
  },
  {
    "id": "5N1",
    "level": "5eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "5N1_Operations_et_priorites",
    "num": "5N1",
    "title": "Organisation d'un calcul et priorités opératoires",
    "shortTitle": "Priorités opératoires",
    "icon": "divide",
    "badge": "As du Calcul",
    "color": "#2563eb",
    "description": "Priorités opératoires (+, -, ×, ÷), calculs avec parenthèses, vocabulaire (somme, produit, différence, quotient), distributivité simple et division euclidienne.",
    "skills": [
      "Appliquer les priorités opératoires",
      "Calculer avec des parenthèses",
      "Traduire un problème en une seule expression"
    ]
  },
  {
    "id": "5N2",
    "level": "5eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "5N2_Nombres_relatifs",
    "num": "5N2",
    "title": "Nombres relatifs : repérage, comparaison et calculs",
    "shortTitle": "Nombres relatifs",
    "icon": "plus-minus",
    "badge": "Explorateur des Négatifs",
    "color": "#3b82f6",
    "description": "Définition, opposé, valeur absolue, repérage sur droite graduée et dans le plan, comparaison puis additions et soustractions de relatifs.",
    "skills": [
      "Repérer et comparer des nombres relatifs",
      "Lire et placer des coordonnées dans le plan",
      "Additionner et soustraire des relatifs"
    ]
  },
  {
    "id": "5N3",
    "level": "5eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "5N3_Fractions_et_rationnels",
    "num": "5N3",
    "title": "Fractions : quotients, comparaison et calculs",
    "shortTitle": "Fractions",
    "icon": "fraction",
    "badge": "Partageur Équitable",
    "color": "#1d4ed8",
    "description": "Fraction comme quotient, fractions égales, comparer et encadrer des fractions, additions et soustractions à dénominateurs quelconques, écritures d'un même nombre (fraction, décimal, pourcentage).",
    "skills": [
      "Reconnaître et produire des fractions égales",
      "Comparer et encadrer des fractions",
      "Additionner et soustraire des fractions de dénominateurs quelconques",
      "Passer d'une écriture à une autre (fraction, décimal, pourcentage)"
    ]
  },
  {
    "id": "5N4",
    "level": "5eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "5N4_Puissances_simples",
    "num": "5N4",
    "title": "Puissances : carrés de 1 à 12 et puissances de 2 et 3",
    "shortTitle": "Puissances & Carrés",
    "icon": "superscript",
    "badge": "Maître du Carré",
    "color": "#1e40af",
    "description": "Définir le carré et le cube d'un nombre, connaître de tête les carrés de 0 à 12 et le cube de 10, écrire un nombre comme un carré ou un cube et calculer des expressions.",
    "skills": [
      "Connaître par cœur les carrés de 0 à 12 et le cube de 10",
      "Calculer le carré et le cube d'un nombre décimal positif",
      "Écrire un nombre comme un carré ou un cube",
      "Calculer des expressions avec des carrés et des cubes"
    ]
  },
  {
    "id": "5N5",
    "level": "5eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "5N5_Calcul_litteral_initiation",
    "num": "5N5",
    "title": "Calcul littéral et équations",
    "shortTitle": "Calcul littéral & Équations",
    "icon": "variable",
    "badge": "Apprenti Algébriste",
    "color": "#2563eb",
    "description": "Rôle de la lettre, calcul de valeur d'une expression, tester une égalité, réduire, développer et factoriser avec k(a + b), reconnaître une somme ou un produit, trouver une inconnue et prouver une propriété à l'aide du calcul littéral.",
    "skills": [
      "Substituer une valeur dans une expression",
      "Tester si une égalité est vraie",
      "Développer et factoriser avec k(a + b)",
      "Trouver une inconnue dans x + b = c et ax = c",
      "Prouver ou réfuter une affirmation avec le calcul littéral"
    ]
  },
  {
    "id": "5G1",
    "level": "5eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "5G1_Reperage_droite_plan",
    "num": "5G1",
    "title": "Repérage sur une droite et dans le plan",
    "shortTitle": "Repérage droite & plan",
    "icon": "compass",
    "badge": "Navigateur Cartésien",
    "color": "#059669",
    "description": "Abscisse d'un point sur une droite graduée, repère orthogonal du plan (abscisse et ordonnée positives et négatives).",
    "skills": [
      "Lire et placer des abscisses sur une droite",
      "Lire les coordonnées d'un point dans le plan",
      "Placer un point de coordonnées données"
    ]
  },
  {
    "id": "5G2",
    "level": "5eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "5G2_Symetrie_centrale",
    "num": "5G2",
    "title": "Symétrie centrale : constructions et propriétés",
    "shortTitle": "Symétrie centrale",
    "icon": "rotate",
    "badge": "Maître du Demi-Tour",
    "color": "#10b981",
    "description": "Rappel symétrie axiale, définition du centre de symétrie, constructions de symétriques et propriétés de conservation (longueurs, angles, parallélisme, aires).",
    "skills": [
      "Construire le symétrique d'un point et d'une figure",
      "Utiliser les propriétés de conservation",
      "Identifier un centre de symétrie"
    ]
  },
  {
    "id": "5G3",
    "level": "5eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "5G3_Angles_et_parallelisme",
    "num": "5G3",
    "title": "Angles et parallélisme (alternes-internes et somme 180°)",
    "shortTitle": "Angles & Parallélisme",
    "icon": "angle",
    "badge": "Géomètre des Angles",
    "color": "#047857",
    "description": "Angles alternes-internes, angles correspondants, parallélisme, somme des angles d'un triangle égale à 180°, triangles isocèles et équilatéraux.",
    "skills": [
      "Identifier angles alternes-internes et correspondants",
      "Démontrer le parallélisme de deux droites",
      "Calculer un angle dans un triangle (somme = 180°)"
    ]
  },
  {
    "id": "5G4",
    "level": "5eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "5G4_Triangles_constructions_aires",
    "num": "5G4",
    "title": "Triangles : constructions, droites remarquables et aires",
    "shortTitle": "Triangles & Droites",
    "icon": "triangle",
    "badge": "Bâtisseur de Triangles",
    "color": "#065f46",
    "description": "Constructions de triangles, médiatrices, hauteurs, médianes, points de concours (cercle circonscrit), unités d'aires et calculs d'aires.",
    "skills": [
      "Construire des triangles et constater que trois longueurs ne suffisent pas toujours",
      "Construire médiatrices, hauteurs et médianes",
      "Calculer l'aire d'un triangle et de figures composées"
    ]
  },
  {
    "id": "5G5",
    "level": "5eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "5G5_Parallelogrammes",
    "num": "5G5",
    "title": "Parallélogrammes et quadrilatères particuliers",
    "shortTitle": "Parallélogrammes",
    "icon": "square",
    "badge": "Expert des Parallèles",
    "color": "#0f766e",
    "description": "Propriétés du parallélogramme, constructions, aire, et parallélogrammes particuliers (rectangle, losange, carré).",
    "skills": [
      "Utiliser les propriétés du parallélogramme",
      "Calculer l'aire d'un parallélogramme",
      "Reconnaître et caractériser rectangle, losange et carré"
    ]
  },
  {
    "id": "5M1",
    "level": "5eme",
    "domain": "geometrie",
    "domainName": "Grandeurs et Mesures",
    "folder": "5M1_Aires_conversions",
    "num": "5M1",
    "title": "Aires et conversions d'unités d'aire",
    "shortTitle": "Aires & conversions",
    "icon": "square",
    "badge": "Arpenteur des Surfaces",
    "color": "#0e7490",
    "description": "Choisir une unité d'aire adaptée, convertir du mm² au km² ainsi qu'en ares et en hectares, calculer l'aire d'un triangle, d'un parallélogramme, d'un disque et de figures composées, et résoudre des problèmes concrets.",
    "skills": [
      "Convertir des unités d'aire (mm² à km², are, hectare)",
      "Calculer l'aire d'un triangle, d'un parallélogramme et d'un disque",
      "Calculer l'aire d'une figure composée et résoudre un problème"
    ]
  },
  {
    "id": "5G6",
    "level": "5eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "5G6_Espace_prismes_cylindres",
    "num": "5G6",
    "title": "Prismes droits, cylindres de révolution et volumes",
    "shortTitle": "Prismes & Cylindres",
    "icon": "box",
    "badge": "Architecte 3D",
    "color": "#115e59",
    "description": "Reconnaître les solides, perspective cavalière, patrons, calcul des volumes (cube, pavé, prisme, cylindre) et conversions d'unités de volume et capacité.",
    "skills": [
      "Caractériser prismes et cylindres (perspective et patrons)",
      "Calculer le volume d'un pavé, prisme et cylindre",
      "Convertir des unités de volume et capacité"
    ]
  },
  {
    "id": "5D1",
    "level": "5eme",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "5D1_Statistiques",
    "num": "5D1",
    "title": "Statistiques : effectifs, fréquences et diagrammes",
    "shortTitle": "Statistiques 5e",
    "icon": "bar-chart",
    "badge": "Analyste de Données",
    "color": "#d97706",
    "description": "Tableaux d'effectifs, fréquences sous forme décimale, fractionnaire et en pourcentage, diagrammes en barres et circulaires, graphiques cartésiens, choix d'une représentation, tableur, moyenne simple.",
    "skills": [
      "Calculer des fréquences et des pourcentages",
      "Lire et construire des diagrammes et des graphiques cartésiens",
      "Choisir une représentation adaptée et utiliser un tableur",
      "Calculer la moyenne simple d'une série"
    ]
  },
  {
    "id": "5D2",
    "level": "5eme",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "5D2_Probabilites",
    "num": "5D2",
    "title": "Probabilités : découverte du hasard et événements",
    "shortTitle": "Probabilités 5e",
    "icon": "dices",
    "badge": "Initié du Hasard",
    "color": "#b45309",
    "description": "Vocabulaire des probabilités (expérience aléatoire, issue, événement), échelle de probabilité, probabilités simples dans des cas d'équiprobabilité.",
    "skills": [
      "Placer des événements sur l'échelle de probabilité",
      "Calculer une probabilité simple",
      "Identifier des issues et événements"
    ]
  },
  {
    "id": "5P1",
    "level": "5eme",
    "domain": "fonctions",
    "domainName": "Proportionnalité",
    "folder": "5P1_Proportionnalite_pourcentages",
    "num": "5P1",
    "title": "Proportionnalité : tableaux, pourcentages et graphiques",
    "shortTitle": "Proportionnalité",
    "icon": "percent",
    "badge": "Maître du Ratio",
    "color": "#c2410c",
    "description": "Reconnaître la proportionnalité (calculs de quotients), tableaux, linéarité, passage à l'unité, coefficient, pourcentages, échelles et représentations graphiques.",
    "skills": [
      "Reconnaître la proportionnalité par calculs de quotients",
      "Compléter un tableau de proportionnalité",
      "Appliquer et calculer un pourcentage",
      "Utiliser une échelle et lire un graphique"
    ]
  },
  {
    "id": "5P2",
    "level": "5eme",
    "domain": "fonctions",
    "domainName": "Fonctions",
    "folder": "5P2_Dependance_grandeurs",
    "num": "5P2",
    "title": "Dépendance entre grandeurs et tableaux de valeurs",
    "shortTitle": "Grandeurs dépendantes",
    "icon": "trending-up",
    "badge": "Observateur des Courbes",
    "color": "#9a3412",
    "description": "Notion de grandeur dépendante d'une autre (« en fonction de »), élaboration et lecture d'un tableau de valeurs, tracé de courbes point par point.",
    "skills": [
      "Comprendre l'expression 'en fonction de'",
      "Lire et compléter un tableau de valeurs",
      "Placer des points pour tracer une courbe"
    ]
  },
  {
    "id": "5A1",
    "level": "5eme",
    "domain": "algo",
    "domainName": "Pensée Informatique",
    "folder": "5A1_Algorithmique_Scratch",
    "num": "5A1",
    "title": "Algorithmique et pensée informatique avec Scratch",
    "shortTitle": "Algorithmique 5e",
    "icon": "terminal",
    "badge": "Codeur Scratch",
    "color": "#7c3aed",
    "description": "Instructions séquentielles de déplacement et dessin, boucles inconditionnelles de répétition, lecture d'un nombre saisi (bloc « réponse ») et calculs en blocs imbriqués.",
    "skills": [
      "Ordonner une suite d'instructions Scratch",
      "Utiliser une boucle de répétition simple",
      "Prévoir le résultat d'un script de dessin"
    ]
  },
  {
    "id": "4N1",
    "level": "4eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "4N1_Operations_relatifs",
    "num": "4N1",
    "title": "Opérations sur les nombres relatifs (règle des signes)",
    "shortTitle": "Relatifs : × et ÷",
    "icon": "plus-minus",
    "badge": "Maître des Signes",
    "color": "#2563eb",
    "description": "Multiplication et division de deux nombres relatifs, règle des signes, enchaînements d'opérations et respect des priorités opératoires.",
    "skills": [
      "Multiplier deux nombres relatifs",
      "Diviser deux nombres relatifs",
      "Calculer un enchaînement d'opérations avec relatifs"
    ]
  },
  {
    "id": "4N2",
    "level": "4eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "4N2_Fractions_et_rationnels",
    "num": "4N2",
    "title": "Fractions et nombres rationnels : 4 opérations",
    "shortTitle": "Fractions & Quotients 4e",
    "icon": "fraction",
    "badge": "Virtuose des Quotients",
    "color": "#3b82f6",
    "description": "Nombres rationnels relatifs, multiplication de fractions, définition de l'inverse d'un nombre non nul, division de fractions, simplification.",
    "skills": [
      "Calculer le produit de fractions de relatifs",
      "Déterminer l'inverse d'une fraction",
      "Diviser des fractions et enchaîner les calculs"
    ]
  },
  {
    "id": "4N3",
    "level": "4eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "4N3_Puissances",
    "num": "4N3",
    "title": "Puissances d'un nombre et puissances de 10",
    "shortTitle": "Puissances 4e",
    "icon": "superscript",
    "badge": "Dompteur d'Exposants",
    "color": "#1d4ed8",
    "description": "Définition de a^n pour un exposant entier positif, produits de puissances d'un même nombre par écriture développée, puissances de 10 et notation scientifique.",
    "skills": [
      "Calculer avec des exposants positifs",
      "Simplifier un produit de puissances en comptant les facteurs",
      "Manipuler les puissances de 10"
    ]
  },
  {
    "id": "4N4",
    "level": "4eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "4N4_Racines_carrees",
    "num": "4N4",
    "title": "Racines carrées et carrés parfaits",
    "shortTitle": "Racines carrées 4e",
    "icon": "square-root",
    "badge": "Initié du Radical",
    "color": "#1e40af",
    "description": "Définition de la racine carrée d'un nombre positif, carrés parfaits des entiers de 0 à 12, encadrement d'une racine carrée par deux entiers consécutifs.",
    "skills": [
      "Connaître la définition de la racine carrée",
      "Identifier les carrés parfaits de 0 à 144",
      "Encadrer une racine carrée entre deux entiers"
    ]
  },
  {
    "id": "4N5",
    "level": "4eme",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "4N5_Calcul_litteral_equations",
    "num": "4N5",
    "title": "Calcul littéral et résolution d'équations du premier degré",
    "shortTitle": "Calcul littéral & Équations",
    "icon": "variable",
    "badge": "Résolveur d'Équations",
    "color": "#1e3a8a",
    "description": "Développer avec distributivité simple, réduire des expressions, résoudre des équations ax+b=c et ax+b=cx+d, mise en équation d'un problème.",
    "skills": [
      "Développer et réduire une expression littérale",
      "Résoudre une équation du 1er degré",
      "Mettre en équation un problème et conclure"
    ]
  },
  {
    "id": "4G1",
    "level": "4eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "4G1_Theoreme_de_Pythagore",
    "num": "4G1",
    "title": "Théorème de Pythagore, réciproque et contraposée",
    "shortTitle": "Théorème de Pythagore",
    "icon": "triangle-right",
    "badge": "Disciple de Pythagore",
    "color": "#059669",
    "description": "Calcul de l'hypoténuse ou d'un côté de l'angle droit, réciproque pour prouver qu'un triangle est rectangle, contraposée pour prouver qu'il ne l'est pas.",
    "skills": [
      "Calculer une longueur avec Pythagore",
      "Démontrer qu'un triangle est rectangle (réciproque)",
      "Démontrer qu'un triangle n'est pas rectangle (contraposée)"
    ]
  },
  {
    "id": "4G2",
    "level": "4eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "4G2_Cercle_circonscrit_et_milieux",
    "num": "4G2",
    "title": "Triangle rectangle, cercle circonscrit et droite des milieux",
    "shortTitle": "Cercle circonscrit & Milieux",
    "icon": "circle",
    "badge": "Théoricien du Cercle",
    "color": "#10b981",
    "description": "Caractérisation du triangle rectangle inscrit dans un demi-cercle, théorèmes de la droite des milieux dans un triangle quelconque, théorème de Thalès et sa réciproque dans les triangles emboîtés.",
    "skills": [
      "Utiliser le cercle circonscrit à un triangle rectangle",
      "Appliquer les théorèmes de la droite des milieux",
      "Utiliser le théorème de Thalès et sa réciproque (triangles emboîtés)",
      "Démontrer un parallélisme ou calculer une longueur"
    ]
  },
  {
    "id": "4G3",
    "level": "4eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "4G3_Translations",
    "num": "4G3",
    "title": "Translations et propriétés de conservation",
    "shortTitle": "Translations",
    "icon": "move",
    "badge": "Maître du Glissement",
    "color": "#047857",
    "description": "La translation comme glissement, lien avec le parallélogramme, propriétés de conservation des longueurs, angles et aires, frises et pavages.",
    "skills": [
      "Construire l'image d'une figure par translation",
      "Associer translation et parallélogramme",
      "Utiliser les conservations de la translation",
      "Reconnaître et construire des frises et des pavages"
    ]
  },
  {
    "id": "4G4",
    "level": "4eme",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "4G4_Espace_pyramides_cones",
    "num": "4G4",
    "title": "Espace : pyramides, cônes de révolution et volumes",
    "shortTitle": "Pyramides & Cônes",
    "icon": "pyramid",
    "badge": "Géomètre de l'Espace",
    "color": "#065f46",
    "description": "Pyramides régulières et cônes de révolution, représentations en perspective cavalière, patrons, calcul du volume V = (1/3) × Base × h.",
    "skills": [
      "Reconnaître et tracer les patrons de solides",
      "Calculer le volume d'une pyramide",
      "Calculer le volume d'un cône de révolution"
    ]
  },
  {
    "id": "4D1",
    "level": "4eme",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "4D1_Statistiques",
    "num": "4D1",
    "title": "Statistiques : moyenne pondérée, médiane et étendue",
    "shortTitle": "Statistiques 4e",
    "icon": "bar-chart-2",
    "badge": "Statisticien Averti",
    "color": "#d97706",
    "description": "Calcul et interprétation de la moyenne pondérée, détermination de la médiane d'une série statistique discrète (données brutes, tableau, diagramme en bâtons), diagrammes circulaires ; pour aller plus loin : étendue.",
    "skills": [
      "Calculer une moyenne pondérée",
      "Déterminer et interpréter la médiane",
      "Lire et construire un diagramme circulaire",
      "Pour aller plus loin : calculer l'étendue et comparer deux séries"
    ]
  },
  {
    "id": "4D2",
    "level": "4eme",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "4D2_Probabilites",
    "num": "4D2",
    "title": "Probabilités : événements contraires et expériences à deux épreuves",
    "shortTitle": "Probabilités 4e",
    "icon": "dices",
    "badge": "Stratège des Chances",
    "color": "#b45309",
    "description": "Vocabulaire des probabilités, événement contraire et calcul de P(non A) = 1 - P(A), situations non équiprobables (roues à secteurs inégaux, cibles par aires, osselets) ; pour aller plus loin, expériences à deux épreuves.",
    "skills": [
      "Calculer la probabilité de l'événement contraire",
      "Calculer une probabilité dans une situation non équiprobable (roue, cible, osselet)",
      "Pour aller plus loin : représenter une expérience à deux épreuves et calculer des probabilités"
    ]
  },
  {
    "id": "4P1",
    "level": "4eme",
    "domain": "fonctions",
    "domainName": "Proportionnalité",
    "folder": "4P1_Proportionnalite_ratios",
    "num": "4P1",
    "title": "Proportionnalité, ratios et pourcentages (coefficients)",
    "shortTitle": "Ratios & Pourcentages",
    "icon": "scale",
    "badge": "Expert des Proportions",
    "color": "#c2410c",
    "description": "Reconnaître et exploiter la proportionnalité (tableau, graphique), quatrième proportionnelle, partage selon un ratio a:b, pourcentages, grandeurs quotients et produits, conversions composées. Pour aller plus loin : coefficient multiplicateur.",
    "skills": [
      "Reconnaître une situation de proportionnalité (tableau, graphique)",
      "Partager une quantité selon un ratio donné",
      "Appliquer un pourcentage",
      "Manipuler des grandeurs quotients et produits",
      "Pour aller plus loin : coefficient multiplicateur d'une évolution"
    ]
  },
  {
    "id": "4P2",
    "level": "4eme",
    "domain": "fonctions",
    "domainName": "Fonctions",
    "folder": "4P2_Fonctions_programmes_calcul",
    "num": "4P2",
    "title": "Notion de fonction et programmes de calcul",
    "shortTitle": "Fonctions & Programmes",
    "icon": "trending-up",
    "badge": "Modélisateur de Fonctions",
    "color": "#9a3412",
    "description": "Programmes de calcul avec une variable x, expression littérale traduisant la dépendance, valeur obtenue et valeur de départ, tableau et représentation graphique.",
    "skills": [
      "Traduire un programme de calcul par une formule littérale",
      "Calculer la valeur obtenue à partir d'une valeur de départ, et inversement",
      "Représenter graphiquement la dépendance de deux grandeurs"
    ]
  },
  {
    "id": "4A1",
    "level": "4eme",
    "domain": "algo",
    "domainName": "Pensée Informatique",
    "folder": "4A1_Algorithmique_Scratch",
    "num": "4A1",
    "title": "Algorithmique : instructions conditionnelles et variables Scratch",
    "shortTitle": "Algorithmique 4e",
    "icon": "code",
    "badge": "Développeur Scratch",
    "color": "#7c3aed",
    "description": "Structures conditionnelles « si alors sinon », création et modification de variables numériques dans Scratch, résolution de défis géométriques.",
    "skills": [
      "Utiliser une instruction conditionnelle 'si alors sinon'",
      "Créer et manipuler des variables dans Scratch",
      "Déboguer un algorithme interactif"
    ]
  },
  {
    "id": "N1",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "N1_Nombres_et_fractions",
    "num": "N1",
    "title": "Ensemble de nombres et fractions",
    "shortTitle": "Nombres & Fractions",
    "icon": "divide",
    "badge": "Calculateur d'élite",
    "color": "#2563eb",
    "description": "Ensembles de nombres (N, Z, D, Q, R), 4 opérations sur les fractions et priorités opératoires.",
    "skills": [
      "Calculer avec les relatifs et fractions",
      "Identifier la nature d'un nombre",
      "Rendre une fraction irréductible"
    ],
    "level": "3eme"
  },
  {
    "id": "N2",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "N2_Calcul_litteral",
    "num": "N2",
    "title": "Calcul littéral et développement",
    "shortTitle": "Développement",
    "icon": "variable",
    "badge": "Al-Khwarizmi",
    "color": "#3b82f6",
    "description": "Distributivité simple et double, développement d'un carré et du produit (a − b)(a + b), suppressions de parenthèses et réductions.",
    "skills": [
      "Développer par distributivité simple et double",
      "Développer un carré et le produit (a − b)(a + b)",
      "Supprimer les parenthèses et réduire"
    ],
    "level": "3eme"
  },
  {
    "id": "N2bis",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "N2bis_Factorisation",
    "num": "N2 bis",
    "title": "Calcul littéral et factorisation",
    "shortTitle": "Factorisation",
    "icon": "puzzle",
    "badge": "Maître de la Factorisation",
    "color": "#2563eb",
    "description": "Recherche de facteur commun évident, facteur commun parenthèse, factorisation par identité remarquable a² - b².",
    "skills": [
      "Identifier et extraire un facteur commun évident",
      "Factoriser à l'aide de l'identité remarquable a² - b²",
      "Factoriser avec un facteur commun parenthèse"
    ],
    "level": "3eme"
  },
  {
    "id": "N3",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "N3_Puissances",
    "num": "N3",
    "title": "Puissances et Notation scientifique",
    "shortTitle": "Puissances & Ordres",
    "icon": "superscript",
    "badge": "Maître de l'infiniment grand",
    "color": "#1d4ed8",
    "description": "Puissances d'un nombre, puissances de 10, calculs en comptant les facteurs, écriture scientifique normalisée et ordres de grandeur.",
    "skills": [
      "Calculer avec des puissances",
      "Écrire en notation scientifique",
      "Utiliser les préfixes métriques"
    ],
    "level": "3eme"
  },
  {
    "id": "N4",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "N4_Equations",
    "num": "N4",
    "title": "Équations et Résolution de problèmes",
    "shortTitle": "Équations",
    "icon": "equal",
    "badge": "Solveur d'équations",
    "color": "#1e40af",
    "description": "Équations du 1er degré, équations produit-nul, équations x² = a et inéquations.",
    "skills": [
      "Résoudre ax+b = cx+d",
      "Résoudre (ax+b)(cx+d) = 0",
      "Résoudre x² = a",
      "Modéliser un problème"
    ],
    "level": "3eme"
  },
  {
    "id": "N5",
    "domain": "nombres",
    "domainName": "Nombres et Calculs",
    "folder": "N5_Arithmetique",
    "num": "N5",
    "title": "Arithmétique et Nombres premiers",
    "shortTitle": "Arithmétique",
    "icon": "hash",
    "badge": "Décrypteur d'Euclide",
    "color": "#172554",
    "description": "Divisibilité, nombres premiers, décomposition en produit de facteurs premiers et simplification.",
    "skills": [
      "Critères de divisibilité",
      "Décomposition en facteurs premiers",
      "Rendre irréductible",
      "Problèmes de partage"
    ],
    "level": "3eme"
  },
  {
    "id": "G0",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G0_Pythagore",
    "num": "G0",
    "title": "Théorème de Pythagore et Propriétés",
    "shortTitle": "Pythagore",
    "icon": "triangle",
    "badge": "Disciple de Samos",
    "color": "#059669",
    "description": "Théorème direct pour calculer une longueur, réciproque et contraposée pour prouver l'orthogonalité.",
    "skills": [
      "Calculer l'hypoténuse",
      "Calculer un côté de l'angle droit",
      "Démontrer qu'un triangle est rectangle ou non"
    ],
    "level": "3eme"
  },
  {
    "id": "G1",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G1_Thales",
    "num": "G1",
    "title": "Théorème de Thalès et Réciproque",
    "shortTitle": "Thalès",
    "icon": "git-fork",
    "badge": "Géomètre de Milet",
    "color": "#10b981",
    "description": "Configurations en triangles emboîtés et papillon, calcul de longueurs, réciproque et alignement ordonné.",
    "skills": [
      "Écrire les rapports égaux",
      "Calculer une longueur inconnue",
      "Démontrer que deux droites sont parallèles"
    ],
    "level": "3eme"
  },
  {
    "id": "G2",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G2_Trigonometrie",
    "num": "G2",
    "title": "Trigonométrie dans le triangle rectangle",
    "shortTitle": "Trigonométrie",
    "icon": "compass",
    "badge": "Navigateur Trigonométrique",
    "color": "#047857",
    "description": "Cosinus, sinus et tangente (CAH-SOH-TOA), calcul de longueurs et détermination d'angles au degré près.",
    "skills": [
      "Identifier adjacent, opposé, hypoténuse",
      "Calculer une longueur avec cos/sin/tan",
      "Déterminer un angle avec Arccos/Arcsin/Arctan"
    ],
    "level": "3eme"
  },
  {
    "id": "G2bis",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G2bis_Synthese",
    "num": "G2 bis",
    "title": "Synthèse : Pythagore, Thalès ou trigonométrie ?",
    "shortTitle": "Choisir l'outil",
    "icon": "compass",
    "badge": "Stratège du Triangle",
    "color": "#0f766e",
    "description": "Reconnaître la bonne configuration pour choisir entre Pythagore, Thalès, leurs réciproques et la trigonométrie, puis enchaîner les outils dans un problème.",
    "skills": [
      "Reconnaître l'outil adapté à une figure",
      "Choisir seul l'outil pour calculer une longueur ou un angle",
      "Enchaîner plusieurs outils dans un problème"
    ],
    "level": "3eme"
  },
  {
    "id": "G3",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G3_Homotheties",
    "num": "G3",
    "title": "Homothéties et Effets d'échelle",
    "shortTitle": "Homothéties",
    "icon": "maximize-2",
    "badge": "Architecte de l'Échelle",
    "color": "#065f46",
    "description": "Centre et rapport d'homothétie (positif ou négatif), multiplication des longueurs (|k|), aires (k²) et volumes (|k|³).",
    "skills": [
      "Construire l'image par homothétie",
      "Comprendre le rapport négatif",
      "Calculer l'impact sur longueurs, aires et volumes"
    ],
    "level": "3eme"
  },
  {
    "id": "G4",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G4_Sphere_et_boule",
    "num": "G4",
    "title": "Sphère, Boule et Repérage terrestre",
    "shortTitle": "Sphère & Boule",
    "icon": "globe",
    "badge": "Cartographe Planétaire",
    "color": "#064e3b",
    "description": "Aire de la sphère (4πR²), volume de la boule (4/3 πR³), section plane et repérage par latitude et longitude.",
    "skills": [
      "Calculer l'aire et le volume",
      "Section d'une sphère par un plan",
      "Repérer un point sur Terre (latitude, longitude)"
    ],
    "level": "3eme"
  },
  {
    "id": "G5",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G5_Geometrie_espace_sections",
    "num": "G5",
    "title": "Géométrie dans l'espace et Sections planes",
    "shortTitle": "Espace & Sections",
    "icon": "box",
    "badge": "Maître de la 3D",
    "color": "#0f766e",
    "description": "Solides usuels (pavé, prisme, cylindre, pyramide, cône), volumes et sections par un plan parallèle à une face/base.",
    "skills": [
      "Identifier la nature d'une section",
      "Calculer des volumes de solides",
      "Patrons et repérage dans un pavé droit"
    ],
    "level": "3eme"
  },
  {
    "id": "G6",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G6_Rotations",
    "num": "G6",
    "title": "Rotations et Transformations du plan",
    "shortTitle": "Rotations",
    "icon": "rotate-cw",
    "badge": "Maître du Mouvement",
    "color": "#0d9488",
    "description": "Centre, angle et sens de rotation (horaire/anti-horaire), frises, pavages et conservation des longueurs et angles.",
    "skills": [
      "Construire l'image par rotation",
      "Identifier une transformation",
      "Propriétés d'invariance"
    ],
    "level": "3eme"
  },
  {
    "id": "G7",
    "domain": "geometrie",
    "domainName": "Espace et Géométrie",
    "folder": "G7_Triangles_semblables",
    "num": "G7",
    "title": "Triangles semblables",
    "shortTitle": "Triangles semblables",
    "icon": "shapes",
    "badge": "Expert des Proportions",
    "color": "#14b8a6",
    "description": "Définition, angles homologues deux à deux égaux, côtés proportionnels et coefficient d'agrandissement/réduction.",
    "skills": [
      "Démontrer que deux triangles sont semblables",
      "Associer sommets et côtés homologues",
      "Calculer des longueurs"
    ],
    "level": "3eme"
  },
  {
    "id": "Org1",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "Org1_Fonctions",
    "num": "Org1",
    "title": "Notion de fonction",
    "shortTitle": "Notion de fonction",
    "icon": "trending-up",
    "badge": "Analyste Graphique",
    "color": "#d97706",
    "description": "Vocabulaire (image, antécédent), tableau de valeurs, formule f(x) et courbe représentative dans un repère.",
    "skills": [
      "Calculer une image par une formule",
      "Lire une image et un antécédent sur un graphique",
      "Interpréter un tableau de valeurs"
    ],
    "level": "3eme"
  },
  {
    "id": "Org2",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "Org2_Statistiques",
    "num": "Org2",
    "title": "Statistiques et Analyse de données",
    "shortTitle": "Statistiques",
    "icon": "bar-chart-2",
    "badge": "Data Scientist du Collège",
    "color": "#b45309",
    "description": "Moyenne simple et pondérée, médiane, étendue, effectifs cumulés et fréquences.",
    "skills": [
      "Calculer une moyenne pondérée",
      "Déterminer la médiane d'une série",
      "Calculer l'étendue",
      "Interpréter des données"
    ],
    "level": "3eme"
  },
  {
    "id": "Org3",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "Org3_Fonctions_lineaires_affines",
    "num": "Org3",
    "title": "Fonctions linéaires et affines",
    "shortTitle": "Fonctions affines",
    "icon": "activity",
    "badge": "Pionnier des Droites",
    "color": "#92400e",
    "description": "Fonction linéaire f(x)=ax et proportionnalité, fonction affine f(x)=ax+b, coefficient directeur et ordonnée à l'origine.",
    "skills": [
      "Tracer une droite représentative",
      "Lire le coefficient directeur et l'ordonnée à l'origine",
      "Déterminer l'expression d'une fonction"
    ],
    "level": "3eme"
  },
  {
    "id": "Org4",
    "domain": "fonctions",
    "domainName": "Organisation et Fonctions",
    "folder": "Org4_Probabilites",
    "num": "Org4",
    "title": "Probabilités et Expériences aléatoires",
    "shortTitle": "Probabilités",
    "icon": "dices",
    "badge": "Stratège Aléatoire",
    "color": "#78350f",
    "description": "Événements élémentaires, équiprobabilité, événement contraire P(non A)=1-P(A), expériences à deux épreuves et tableau à double entrée.",
    "skills": [
      "Calculer la probabilité d'un événement",
      "Construire et utiliser un tableau à double entrée",
      "Compter les issues favorables d'une expérience à deux épreuves"
    ],
    "level": "3eme"
  },
  {
    "id": "Algo",
    "domain": "algo",
    "domainName": "Algorithmique et Outils",
    "folder": "Algo_Tableur_et_Scratch",
    "num": "Algo",
    "title": "Algorithmique et programmation avec Scratch",
    "shortTitle": "Algorithmique 3e",
    "icon": "terminal",
    "badge": "Hacker Algorithmique",
    "color": "#7c3aed",
    "description": "Variables, boucles « répéter » et « répéter jusqu'à ce que », instructions conditionnelles, programmes de calcul et tracés en Scratch, problèmes type brevet.",
    "skills": [
      "Comprendre un script Scratch avec variables",
      "Exécuter une boucle et une instruction conditionnelle",
      "Retrouver le nombre de départ d'un programme de calcul",
      "Résoudre un problème Scratch type brevet"
    ],
    "level": "3eme"
  },
  {
    "id": "3T1",
    "domain": "algo",
    "domainName": "Algorithmique et Outils",
    "folder": "3T1_Tableur",
    "num": "3T1",
    "title": "Tableur : formules, recopie et problèmes type brevet",
    "shortTitle": "Tableur",
    "icon": "grid",
    "badge": "As du Tableur",
    "color": "#15803d",
    "description": "Formules et références de cellules, recopie vers le bas ou vers la droite, références absolues avec $, fonctions SOMME, MOYENNE et SI, tableur au service des fonctions et des statistiques, comparaison d'offres type brevet.",
    "skills": [
      "Calculer la valeur affichée par une formule",
      "Prévoir l'effet d'une recopie et utiliser une référence absolue",
      "Écrire une formule avec SOMME, MOYENNE ou SI",
      "Exploiter une feuille de calcul pour résoudre un problème"
    ],
    "level": "3eme"
  }
];
