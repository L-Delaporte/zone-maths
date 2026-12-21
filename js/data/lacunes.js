/**
 * Destructeur de lacunes : carte des compétences de la 6e à la 3e et de leurs prérequis.
 * Suite dans js/data/lacunes_lycee.js et js/data/lacunes_licence.js, qui complètent cette carte.
 * Chargée avec js/lacunesEngine.js, à la première ouverture de l'outil ; contrôlée par scripts/tests/test_lacunes.js.
 *
 * Une compétence :
 *   id       : définitif, il figure dans la progression des élèves : ne jamais le renommer
 *   level    : classe où elle s'apprend
 *   requires : compétences que l'exercice fait RÉELLEMENT utiliser. Réussir la compétence suffit à en déduire
 *              que ses prérequis sont acquis : un simple ordre d'apprentissage n'a pas sa place ici.
 *   uses     : (facultatif) compétences utiles sans être prouvées par une réussite, de la plus importante à la moins
 *              importante ; n'entrent dans aucune déduction, proposées quand une réparation bloque
 *   sources  : [chapitre, palier, ...titres d'exercices générés] ; réponses à saisir, chapitre de la même classe
 *              que la compétence ou d'avant
 *   method   : [chapitre, début du titre de la méthode du cours], montrée au début d'une réparation
 *   reminder : { example, steps }, au format des méthodes ; écrit ici quand le cours n'a pas de méthode dédiée
 *   guess    : true si la réponse peut se deviner parmi quelques nombres (deux réussites exigées)
 *   calc     : true si la calculatrice est permise (calcul lourd, qui n'est pas ce qu'on évalue)
 *   typed    : consigne de saisie ; les exercices à choix de ces titres sont posés avec une réponse à écrire
 *
 * Un domaine : label, icon, cycle (college, lycee ou superieur) ; only : classes à qui il est proposé (option), à défaut toutes.
 */
// Les trois fichiers de la carte arrivent dans n'importe quel ordre : chacun ajoute sa part
window.MATHS_LACUNES = window.MATHS_LACUNES || { domains: {}, skills: [] };
Object.assign(window.MATHS_LACUNES.domains, {
  decimaux: { label: 'Décimaux et opérations', icon: '🔢', cycle: 'college' },
  fractions: { label: 'Fractions', icon: '🍰', cycle: 'college' },
  relatifs: { label: 'Relatifs et puissances', icon: '🌡️', cycle: 'college' },
  litteral: { label: 'Calcul littéral et équations', icon: '🧩', cycle: 'college' },
  proportion: { label: 'Proportionnalité et pourcentages', icon: '⚖️', cycle: 'college' },
  donnees: { label: 'Fonctions, statistiques et probabilités', icon: '📈', cycle: 'college' },
  mesures: { label: 'Grandeurs et mesures', icon: '📏', cycle: 'college' },
  geometrie: { label: 'Géométrie', icon: '📐', cycle: 'college' }
});
window.MATHS_LACUNES.skills.push(
  // ------------------------------------------------------------------ Décimaux et opérations
  { id: 'dec-valeur', domain: 'decimaux', level: '6eme', label: 'Connaître la valeur des chiffres d\'un décimal', requires: [],
    sources: [['6N1', 1, 'Valeur d\'un chiffre dans un nombre', 'Valeur d\'un chiffre selon son rang', 'Fraction décimale et écriture à virgule']],
    method: ['6N1', 'Trouver la valeur d\'un chiffre'] },
  { id: 'dec-arrondir', domain: 'decimaux', level: '6eme', label: 'Arrondir un décimal', requires: ['dec-valeur'],
    sources: [['6N2', 1, 'Arrondir à l\'unité'], ['6N2', 2, 'Arrondir au dixième', 'Arrondir au centième']],
    method: ['6N2', 'Encadrer et arrondir'] },
  { id: 'dec-addition', domain: 'decimaux', level: '6eme', label: 'Additionner et soustraire des décimaux', requires: ['dec-valeur'],
    sources: [['6N3', 1, 'Additionner deux décimaux', 'Soustraire deux décimaux'], ['6N3', 2, 'Soustraire un décimal à un entier']],
    method: ['6N3', 'Calculer une différence de décimaux'] },
  { id: 'dec-dix', domain: 'decimaux', level: '6eme', label: 'Multiplier et diviser par 10, 100 ou 1 000', requires: ['dec-valeur'],
    sources: [['6N4', 1, 'Multiplier par 10, 100 ou 1 000', 'Diviser par 10, 100 ou 1 000']],
    reminder: {
      example: 'Calculer $3{,}45 \\times 100$ et $27{,}8 \\div 10$.',
      steps: [
        '**Multiplier par 100** : chaque chiffre prend une valeur $100$ fois plus grande. Les $3$ unités deviennent $3$ centaines : $3{,}45 \\times 100 = 345$.',
        '**Diviser par 10** : chaque chiffre prend une valeur $10$ fois plus petite. Les $2$ dizaines deviennent $2$ unités : $27{,}8 \\div 10 = 2{,}78$.',
        '**Vérifier** : quand on multiplie par $10$, $100$ ou $1\\,000$, le résultat est plus grand ; quand on divise, il est plus petit. On écrit des zéros si des rangs sont vides : $4{,}5 \\times 1\\,000 = 4\\,500$.'
      ]
    } },
  { id: 'dec-produit', domain: 'decimaux', level: '6eme', label: 'Multiplier deux décimaux', requires: ['dec-valeur'],
    uses: ['dec-dix'],
    sources: [['6N4', 2, 'Produit de deux décimaux'], ['6N4', 3, 'Produit de deux décimaux']],
    method: ['6N4', 'Calculer un produit de décimaux'] },
  { id: 'dec-euclide', domain: 'decimaux', level: '6eme', label: 'Poser une division euclidienne', requires: [],
    sources: [['6N5', 1, 'Division euclidienne'], ['6N5', 2, 'Division euclidienne par un nombre à deux chiffres']],
    method: ['6N5', 'Résoudre un problème de division euclidienne'] },
  { id: 'dec-division', domain: 'decimaux', level: '6eme', label: 'Diviser un décimal par un entier', requires: ['dec-valeur', 'dec-euclide'],
    uses: ['dec-dix'],
    sources: [['6N5', 2, 'Diviser un décimal par un entier']],
    method: ['6N5', 'Diviser un nombre décimal'] },
  { id: 'dec-diviseurs', domain: 'decimaux', level: '6eme', label: 'Trouver les diviseurs d\'un nombre', requires: [],
    uses: ['dec-euclide'],
    sources: [['6N5', 3, 'Liste des diviseurs']],
    method: ['6N5', 'Tester la divisibilité'] },
  { id: 'dec-priorites', domain: 'decimaux', level: '5eme', label: 'Respecter les priorités de calcul', requires: [],
    sources: [['5N1', 1, 'Priorité opératoire : $a - b \\times c$', 'Priorité de la multiplication : $a + b \\times c$', 'Priorité de la division : $a + b \\div c$', 'Priorité de la division : $a - b \\div c$']],
    method: ['5N1', 'Respecter les priorités'] },
  { id: 'dec-par-decimal', domain: 'decimaux', level: '5eme', label: 'Diviser par un nombre décimal', requires: [],
    uses: ['dec-dix', 'dec-division'],
    sources: [['5N1', 1, 'Diviser par un nombre décimal'], ['5N1', 2, 'Diviser par un nombre décimal']],
    method: ['5N1', 'Diviser par un nombre décimal'] },
  { id: 'dec-premiers', domain: 'decimaux', level: '3eme', label: 'Décomposer en facteurs premiers', requires: [],
    uses: ['dec-diviseurs', 'dec-euclide', 'rel-carres'],
    sources: [['N5', 2, 'Exposant dans une décomposition en facteurs premiers', 'Plus petit diviseur premier']],
    reminder: {
      example: 'Décomposer $60$ en produit de facteurs premiers.',
      steps: [
        '**Étape 1** : on essaie les nombres premiers dans l\'ordre : $2$, $3$, $5$, $7$, $11$… Le plus petit qui divise $60$ est $2$ : $60 = 2 \\times 30$.',
        '**Étape 2** : on continue avec le quotient : $30 = 2 \\times 15$, puis $15 = 3 \\times 5$, et $5$ est premier.',
        '**Étape 3** : $60 = 2 \\times 2 \\times 3 \\times 5 = 2^2 \\times 3 \\times 5$. L\'exposant de $2$ est $2$, car on a divisé deux fois par $2$.'
      ]
    } },

  // ------------------------------------------------------------------ Fractions
  { id: 'fra-sens', domain: 'fractions', level: '6eme', label: 'Comprendre une fraction comme une part', requires: [],
    sources: [['6N6', 1, 'Fraction d\'une figure coloriée']],
    reminder: {
      example: 'Une tarte est coupée en $8$ parts égales. On en colorie $3$. Quelle fraction est coloriée ?',
      steps: [
        '**En bas (dénominateur)** : le nombre total de parts égales, ici $8$.',
        '**En haut (numérateur)** : le nombre de parts coloriées, ici $3$.',
        'La fraction coloriée est $\\frac{3}{8}$. On compte bien **toutes** les parts en bas, coloriées ou non.'
      ]
    } },
  { id: 'fra-decimal', domain: 'fractions', level: '6eme', label: 'Écrire une fraction en nombre décimal', requires: [],
    uses: ['fra-sens', 'dec-division', 'dec-dix'],
    sources: [['6N6', 1, 'Écriture décimale d\'une fraction']],
    reminder: {
      example: 'Écrire $\\frac{7}{4}$ en nombre décimal.',
      steps: [
        '**Étape 1** : une fraction est un quotient : $\\frac{7}{4} = 7 \\div 4$.',
        '**Étape 2** : on pose la division. Dans $7$, il y a $1$ fois $4$ et il reste $3$ unités, soit $30$ dixièmes ; $30 \\div 4$ donne $7$ dixièmes et il reste $2$ dixièmes, soit $20$ centièmes ; $20 \\div 4 = 5$ centièmes.',
        '**Étape 3** : $\\frac{7}{4} = 1{,}75$. À connaître par cœur : $\\frac{1}{2} = 0{,}5$ ; $\\frac{1}{4} = 0{,}25$ ; $\\frac{3}{4} = 0{,}75$ ; $\\frac{1}{5} = 0{,}2$.'
      ]
    } },
  { id: 'fra-egales', domain: 'fractions', level: '6eme', label: 'Trouver et simplifier des fractions égales', requires: [],
    uses: ['fra-sens', 'dec-diviseurs'],
    sources: [['6N6', 2, 'Fractions égales', 'Simplifier une fraction']],
    reminder: {
      example: 'Compléter $\\frac{3}{5} = \\frac{\\square}{20}$, puis simplifier $\\frac{12}{18}$.',
      steps: [
        '**Règle** : on ne change pas une fraction quand on multiplie (ou divise) le numérateur **et** le dénominateur par un même nombre non nul.',
        '**Compléter** : de $5$ à $20$, on multiplie par $4$. On fait pareil en haut : $\\frac{3}{5} = \\frac{3 \\times 4}{5 \\times 4} = \\frac{12}{20}$.',
        '**Simplifier** : $12$ et $18$ sont tous les deux divisibles par $6$ : $\\frac{12}{18} = \\frac{12 \\div 6}{18 \\div 6} = \\frac{2}{3}$. On s\'arrête quand aucun nombre, à part $1$, ne divise le haut et le bas.'
      ]
    } },
  { id: 'fra-quantite', domain: 'fractions', level: '6eme', label: 'Calculer une fraction d\'une quantité', requires: ['fra-sens'],
    uses: ['dec-division'],
    sources: [['6N7', 1, 'Prendre une fraction d\'une quantité'], ['6N7', 2, 'Problème : fraction d\'une quantité']],
    method: ['6N7', 'Calculer une fraction d\'une quantité'] },
  { id: 'fra-meme', domain: 'fractions', level: '6eme', label: 'Additionner des fractions de même dénominateur', requires: [],
    uses: ['fra-sens'],
    sources: [['6N7', 1, 'Additionner des fractions de même dénominateur', 'Soustraire des fractions de même dénominateur']],
    reminder: {
      example: 'Calculer $\\frac{5}{6} + \\frac{3}{6}$.',
      steps: [
        '**Étape 1** : les deux fractions ont le même dénominateur. On ajoute des sixièmes : $5$ sixièmes et $3$ sixièmes font $8$ sixièmes.',
        '**Étape 2** : on garde donc le dénominateur et on additionne les numérateurs : $\\frac{5}{6} + \\frac{3}{6} = \\frac{5 + 3}{6} = \\frac{8}{6}$.',
        '**Étape 3** : on simplifie : $\\frac{8}{6} = \\frac{8 \\div 2}{6 \\div 2} = \\frac{4}{3}$. Pour une soustraction, on soustrait les numérateurs.'
      ]
    } },
  { id: 'fra-multiples', domain: 'fractions', level: '6eme', label: 'Additionner quand un dénominateur est multiple de l\'autre', requires: ['fra-egales', 'fra-meme'],
    uses: ['dec-diviseurs'],
    sources: [['6N7', 2, 'Fractions de dénominateurs multiples']],
    method: ['6N7', 'Additionner deux fractions de dénominateurs multiples'] },
  { id: 'fra-comparer', domain: 'fractions', level: '5eme', label: 'Comparer des fractions', requires: ['fra-egales'], guess: true,
    uses: ['fra-multiples', 'fra-decimal'],
    sources: [['5N3', 3, 'La plus grande de trois fractions', 'La plus grande de deux fractions']],
    method: ['5N3', 'Comparer deux fractions'] },
  { id: 'fra-quelconques', domain: 'fractions', level: '5eme', label: 'Additionner des fractions de dénominateurs quelconques', requires: ['fra-multiples'],
    uses: ['dec-diviseurs'],
    sources: [['5N3', 3, 'Addition de fractions (dénominateurs quelconques)', 'Soustraction de fractions (dénominateurs quelconques)']],
    method: ['5N3', 'Additionner des fractions de dénominateurs quelconques'] },
  { id: 'fra-produit', domain: 'fractions', level: '4eme', label: 'Multiplier des fractions', requires: [],
    uses: ['fra-egales', 'fra-quantite'],
    sources: [['4N2', 1, 'Produit de deux fractions', 'Multiplication de fractions avec simplification croisée', 'Produit d\'un entier et d\'une fraction']],
    reminder: {
      example: 'Calculer $P = \\frac{4}{9} \\times \\frac{3}{10}$.',
      steps: [
        '**Étape 1** : on multiplie les numérateurs entre eux et les dénominateurs entre eux : $P = \\frac{4 \\times 3}{9 \\times 10}$. Pas besoin du même dénominateur.',
        '**Étape 2** : avant de calculer, on cherche des facteurs communs au haut et au bas : $P = \\frac{2 \\times 2 \\times 3}{3 \\times 3 \\times 2 \\times 5}$.',
        '**Étape 3** : on simplifie par $2$ et par $3$ : $P = \\frac{2}{3 \\times 5} = \\frac{2}{15}$.',
        '**Avec un entier** : $5 \\times \\frac{2}{7} = \\frac{5 \\times 2}{7} = \\frac{10}{7}$. Seul le numérateur est multiplié.'
      ]
    } },
  { id: 'fra-quotient', domain: 'fractions', level: '4eme', label: 'Diviser par une fraction', requires: ['fra-produit'],
    uses: ['fra-egales'],
    sources: [['4N2', 2, 'Division de fractions (Multiplier par l\'inverse)', 'Division d\'un entier par une fraction']],
    method: ['4N2', 'Calculer un quotient de fractions'] },
  { id: 'fra-enchainer', domain: 'fractions', level: '4eme', label: 'Enchaîner des calculs de fractions', requires: ['fra-multiples', 'fra-produit', 'dec-priorites'],
    uses: ['fra-quelconques'],
    sources: [['4N2', 3, 'Opérations combinées : soustraction et produit', 'Opérations combinées : addition et produit']],
    method: ['4N2', 'Enchaînement d\'opérations'] },

  // ------------------------------------------------------------------ Relatifs et puissances
  { id: 'rel-reperer', domain: 'relatifs', level: '5eme', label: 'Repérer un nombre relatif', requires: [],
    uses: ['dec-valeur'],
    sources: [['5N2', 1, 'Lire l\'abscisse d\'un point'], ['5N2', 2, 'Lire une abscisse (trouver le pas)']],
    method: ['5N2', 'Ranger des nombres relatifs'] },
  { id: 'rel-addition', domain: 'relatifs', level: '5eme', label: 'Additionner des relatifs', requires: ['rel-reperer'],
    uses: ['dec-addition'],
    sources: [['5N2', 1, 'Addition d\'un nombre positif et d\'un nombre négatif', 'Addition de deux nombres relatifs négatifs'],
      ['5N2', 2, 'Addition de signes contraires (résultat positif)', 'Addition de signes contraires (résultat négatif)']],
    method: ['5N2', 'Calculer une suite d\'additions'] },
  { id: 'rel-soustraction', domain: 'relatifs', level: '5eme', label: 'Soustraire des relatifs', requires: ['rel-addition'],
    uses: ['dec-addition'],
    sources: [['5N2', 3, 'Soustraction de deux nombres négatifs : $(-a) - (-b)$', 'Soustraction d\'un nombre positif à un négatif : $(-a) - b$', 'Soustraction d\'un nombre négatif : $a - (-b)$']],
    method: ['5N2', 'Transformer une soustraction'] },
  { id: 'rel-carres', domain: 'relatifs', level: '5eme', label: 'Calculer un carré et un cube', requires: [],
    uses: ['dec-produit'],
    sources: [['5N4', 1, 'Calculer un carré', 'Calculer un cube']],
    method: ['5N4', 'Calculer avec des carrés'] },
  { id: 'rel-produit', domain: 'relatifs', level: '4eme', label: 'Multiplier et diviser des relatifs', requires: [],
    uses: ['dec-produit', 'dec-division'],
    sources: [['4N1', 1, 'Produit de deux nombres de signes contraires', 'Produit de deux nombres négatifs', 'Quotient de deux nombres relatifs'], ['4N1', 2, 'Produit de trois nombres relatifs']],
    method: ['4N1', 'Prévoir le signe'] },
  { id: 'rel-priorites', domain: 'relatifs', level: '4eme', label: 'Enchaîner des calculs de relatifs', requires: ['rel-addition', 'rel-produit', 'dec-priorites'],
    uses: ['rel-soustraction'],
    sources: [['4N1', 3, 'Priorités opératoires : addition et produit relatif', 'Priorités opératoires : différence de deux produits']],
    method: ['4N1', 'Calculer une expression combinée'] },
  { id: 'rel-puissances-dix', domain: 'relatifs', level: '4eme', label: 'Lire une puissance de 10', requires: [],
    uses: ['dec-dix', 'rel-carres'],
    sources: [['4N3', 1, 'Écriture décimale d\'une puissance de 10', 'Nombre de zéros d\'une puissance de 10']],
    reminder: {
      example: 'Écrire $10^3$ et $10^{-3}$ sous forme décimale.',
      steps: [
        '**Exposant positif** : $10^3 = 10 \\times 10 \\times 10 = 1\\,000$. C\'est un $1$ suivi de $3$ zéros.',
        '**Exposant négatif** : $10^{-3} = \\frac{1}{10^3} = \\frac{1}{1\\,000} = 0{,}001$. Le $1$ est au troisième rang après la virgule.',
        '**Attention** : l\'exposant négatif donne un nombre petit, pas un nombre négatif.'
      ]
    } },
  { id: 'rel-produit-puissances', domain: 'relatifs', level: '4eme', label: 'Multiplier et diviser des puissances de 10', requires: [],
    uses: ['rel-puissances-dix', 'rel-addition', 'rel-soustraction'],
    sources: [['4N3', 2, 'Produit de puissances de 10', 'Quotient de puissances de 10']],
    method: ['4N3', 'Calculer avec des puissances de 10'] },
  { id: 'rel-scientifique', domain: 'relatifs', level: '4eme', label: 'Écrire en notation scientifique', requires: ['rel-puissances-dix'],
    uses: ['dec-dix', 'dec-valeur'],
    sources: [['4N3', 3, 'Notation scientifique d\'un petit nombre décimal', 'Notation scientifique d\'un grand nombre']],
    method: ['4N3', 'Écrire un nombre en notation scientifique'] },
  { id: 'rel-racine', domain: 'relatifs', level: '4eme', label: 'Calculer une racine carrée', requires: ['rel-carres'],
    sources: [['4N4', 2, 'Racine carrée exacte']],
    reminder: {
      example: 'Calculer $\\sqrt{81}$.',
      steps: [
        '**Définition** : $\\sqrt{81}$ est le nombre **positif** dont le carré est $81$.',
        '**Étape 1** : on cherche parmi les carrés connus : $7^2 = 49$, $8^2 = 64$, $9^2 = 81$.',
        '**Étape 2** : $9 \\times 9 = 81$, donc $\\sqrt{81} = 9$. À connaître : $11^2 = 121$, $12^2 = 144$, $13^2 = 169$, $14^2 = 196$, $15^2 = 225$.'
      ]
    } },

  // ------------------------------------------------------------------ Calcul littéral et équations
  { id: 'lit-inconnu', domain: 'litteral', level: '6eme', label: 'Trouver un nombre inconnu', requires: [],
    uses: ['dec-addition', 'dec-division'],
    sources: [['6N8', 1, 'Égalité à trou', 'Je pense à un nombre'], ['6N8', 2, 'Égalité à trou en deux étapes']],
    method: ['6N8', 'Retrouver le nombre de départ'] },
  { id: 'lit-valeur', domain: 'litteral', level: '5eme', label: 'Calculer une expression pour une valeur de x', requires: ['dec-priorites'],
    sources: [['5N5', 2, 'Valeur d\'une expression littérale (b - ax)', 'Valeur d\'une expression littérale (ax + b)', 'Valeur d\'une expression littérale (ax - b)']],
    method: ['5N5', 'Calculer la valeur d\'une expression'] },
  { id: 'lit-reduire', domain: 'litteral', level: '5eme', label: 'Réduire une somme de termes en x', requires: [],
    uses: ['lit-valeur'],
    sources: [['5N5', 1, 'Réduction d\'une somme de termes en x', 'Réduction d\'une différence de termes en x', 'Réduction de trois termes en x', 'Réduction avec le terme x seul']],
    method: ['5N5', 'Réduire une expression'] },
  { id: 'lit-developper', domain: 'litteral', level: '4eme', label: 'Développer un produit k(a + b)', requires: [],
    uses: ['lit-reduire', 'lit-valeur', 'rel-produit'],
    sources: [['4N5', 1, 'Développement par simple distributivité', 'Développer un produit par un nombre']],
    reminder: {
      example: 'Développer $A = 4(3x - 5)$.',
      steps: [
        '**Règle** : le nombre placé devant la parenthèse multiplie **chaque** terme : $k(a + b) = k \\times a + k \\times b$ et $k(a - b) = k \\times a - k \\times b$.',
        '**Étape 1** : $A = 4 \\times 3x - 4 \\times 5$.',
        '**Étape 2** : $A = 12x - 20$. On ne peut pas réduire davantage : $12x$ et $20$ ne sont pas des termes de même nature.'
      ]
    } },
  { id: 'lit-reduire-signes', domain: 'litteral', level: '4eme', label: 'Réduire une expression avec des signes −', requires: ['lit-reduire', 'rel-addition'],
    uses: ['rel-soustraction'],
    sources: [['4N5', 1, 'Réduire une expression littérale']],
    reminder: {
      example: 'Réduire $B = 5x - 8 - 7x + 3$.',
      steps: [
        '**Étape 1** : on repère les termes en $x$ et les nombres, chacun avec le signe qui le précède : $5x$ et $-7x$ ; $-8$ et $+3$.',
        '**Étape 2** : les termes en $x$ : $5x - 7x = (5 - 7)x = -2x$.',
        '**Étape 3** : les nombres : $-8 + 3 = -5$. Donc $B = -2x - 5$.'
      ]
    } },
  { id: 'lit-factoriser', domain: 'litteral', level: '4eme', label: 'Factoriser par un nombre', requires: ['lit-developper'],
    uses: ['dec-diviseurs'],
    sources: [['4N5', 1, 'Factorisation par un facteur commun simple']],
    reminder: {
      example: 'Factoriser $6x + 18$ par $6$.',
      steps: [
        '**Étape 1** : on fait apparaître $6$ dans chaque terme : $6x = 6 \\times x$ et $18 = 6 \\times 3$.',
        '**Étape 2** : on écrit $6$ une seule fois, devant une parenthèse : $6x + 18 = 6 \\times x + 6 \\times 3 = 6(x + 3)$.',
        '**Vérifier** : en développant, $6(x + 3) = 6x + 18$. On retrouve l\'expression de départ.'
      ]
    } },
  { id: 'lit-programme', domain: 'litteral', level: '4eme', label: 'Traduire un programme de calcul par une formule', requires: ['lit-developper'],
    uses: ['lit-valeur', 'lit-reduire'],
    sources: [['4P2', 2, 'Traduire un programme de calcul par une formule']],
    reminder: {
      example: 'Programme : choisir un nombre ; ajouter $5$ ; multiplier le résultat par $2$. Donner la formule, $x$ étant le nombre choisi.',
      steps: [
        '**Étape 1** : on écrit chaque ligne du programme. Nombre choisi : $x$. On ajoute $5$ : $x + 5$.',
        '**Étape 2** : on multiplie **tout le résultat** par $2$, d\'où les parenthèses : $2(x + 5)$.',
        '**Étape 3** : on développe : $2(x + 5) = 2x + 10$.',
        '**Vérifier** avec un nombre simple, par exemple $1$ : le programme donne $(1 + 5) \\times 2 = 12$, et la formule $2 \\times 1 + 10 = 12$.'
      ]
    } },
  { id: 'lit-equation', domain: 'litteral', level: '4eme', label: 'Résoudre une équation ax + b = c', requires: ['lit-inconnu'],
    uses: ['rel-addition', 'rel-soustraction', 'rel-produit', 'fra-egales'],
    sources: [['4N5', 2, 'Résolution d\'équation $ax + b = c$', 'Résolution d\'équation $ax - b = c$']],
    method: ['5N5', 'Pour aller plus loin — Méthode : Résoudre $ax + b = c$'] },
  { id: 'lit-equation-double', domain: 'litteral', level: '4eme', label: 'Résoudre une équation ax + b = cx + d', requires: ['lit-equation', 'lit-reduire'],
    uses: ['lit-reduire-signes', 'rel-soustraction', 'rel-produit'],
    sources: [['4N5', 3, 'Équation avec l\'inconnue des deux côtés', 'Équation avec inconnue des deux côtés (terme en x négatif)']],
    method: ['4N5', 'Résoudre une équation du type'] },
  { id: 'lit-probleme', domain: 'litteral', level: '3eme', label: 'Mettre un problème en équation', requires: ['lit-equation'],
    uses: ['lit-programme', 'lit-equation-double', 'lit-reduire', 'mes-perimetre'],
    sources: [['N4', 2, 'Mettre en équation : âges', 'Mettre en équation : périmètre d\'un rectangle']],
    method: ['N4', 'Mettre un problème en équation'] },
  { id: 'lit-double', domain: 'litteral', level: '3eme', label: 'Développer un produit (a + b)(c + d)', requires: ['lit-developper', 'lit-reduire-signes', 'rel-produit'],
    uses: ['rel-carres'],
    sources: [['N2', 2, 'Double distributivité $(x + a)(x + b)$'], ['N2', 3, 'Double distributivité']],
    method: ['4N5', 'Pour aller plus loin — Méthode : Développer et réduire'] },
  { id: 'lit-carres', domain: 'litteral', level: '3eme', label: 'Factoriser une différence de deux carrés', requires: ['rel-racine'],
    uses: ['lit-double', 'lit-factoriser'],
    sources: [['N2bis', 2, 'Identité remarquable : différence de deux carrés $x^2 - b^2$', 'Différence de deux carrés avec coefficient $(ax)^2 - b^2$', 'Factoriser une différence de deux carrés']],
    reminder: {
      example: 'Factoriser $C = 9x^2 - 16$.',
      steps: [
        '**Formule** : $a^2 - b^2 = (a - b)(a + b)$.',
        '**Étape 1** : on écrit chaque terme comme un carré : $9x^2 = (3x)^2$ et $16 = 4^2$. Donc $a = 3x$ et $b = 4$.',
        '**Étape 2** : $C = (3x)^2 - 4^2 = (3x - 4)(3x + 4)$.',
        '**Vérifier** en développant : $9x^2 + 12x - 12x - 16 = 9x^2 - 16$.'
      ]
    } },
  { id: 'lit-produit-nul', domain: 'litteral', level: '3eme', label: 'Résoudre une équation produit nul', requires: ['lit-inconnu'],
    uses: ['lit-equation', 'rel-produit'],
    sources: [['N4', 2, 'Équation produit nul (niveau 1)']],
    method: ['N4', 'Résoudre une équation produit-nul'] },

  // ------------------------------------------------------------------ Proportionnalité et pourcentages
  { id: 'pro-tableau', domain: 'proportion', level: '6eme', label: 'Compléter un tableau de proportionnalité', requires: [],
    uses: ['dec-produit', 'dec-division'],
    sources: [['6P1', 1, 'Compléter un tableau de proportionnalité', 'Linéarité multiplicative']],
    reminder: {
      example: '$4$ cahiers coûtent $10$ €. Le prix est proportionnel au nombre de cahiers. Combien coûtent $12$ cahiers ?',
      steps: [
        '**Première façon** : on compare les quantités. $12$, c\'est $3$ fois $4$, donc le prix est $3$ fois plus grand : $3 \\times 10 = 30$ €.',
        '**Seconde façon** : on cherche le coefficient qui fait passer des cahiers au prix : $10 \\div 4 = 2{,}5$. Alors $12 \\times 2{,}5 = 30$ €.',
        '**Attention** : on multiplie, on n\'ajoute pas. Passer de $4$ à $12$ en ajoutant $8$ ne permet pas d\'ajouter $8$ € au prix.'
      ]
    } },
  { id: 'pro-unite', domain: 'proportion', level: '6eme', label: 'Passer par l\'unité', requires: [], calc: true,
    uses: ['dec-division', 'dec-produit', 'pro-tableau'],
    sources: [['6P1', 2, 'Passage à l\'unité']],
    method: ['6P1', 'Le retour à l\'unité'] },
  { id: 'pro-pourcentage', domain: 'proportion', level: '6eme', label: 'Prendre un pourcentage d\'une quantité', requires: [],
    uses: ['fra-quantite', 'dec-dix'],
    sources: [['6P1', 1, 'Pourcentage simple'], ['6P1', 2, 'Appliquer un pourcentage']],
    reminder: {
      example: 'Calculer $30\\,\\%$ de $240$.',
      steps: [
        '**Étape 1** : on calcule d\'abord $10\\,\\%$, en divisant par $10$ : $240 \\div 10 = 24$.',
        '**Étape 2** : $30\\,\\%$, c\'est $3$ fois $10\\,\\%$ : $3 \\times 24 = 72$.',
        '**À connaître** : $50\\,\\%$, c\'est la moitié ; $25\\,\\%$, c\'est le quart ; $1\\,\\%$, c\'est le centième.',
        '**Dans tous les cas** : $30\\,\\%$ de $240 = \\frac{30}{100} \\times 240 = 72$.'
      ]
    } },
  { id: 'pro-quatrieme', domain: 'proportion', level: '5eme', label: 'Calculer une quatrième proportionnelle', requires: ['pro-tableau'],
    uses: ['pro-unite', 'dec-division', 'dec-produit'],
    sources: [['5P1', 2, 'Quatrième proportionnelle dans un tableau', 'Compléter un tableau de proportionnalité']],
    method: ['5P1', 'Calculer une quatrième proportionnelle'] },
  { id: 'pro-evolution', domain: 'proportion', level: '5eme', label: 'Augmenter ou réduire d\'un pourcentage', requires: ['pro-pourcentage'],
    uses: ['dec-addition', 'dec-produit'],
    sources: [['5P1', 3, 'Calcul après une hausse en pourcentage', 'Prix soldé après une réduction en pourcentage']],
    method: ['5P1', 'Appliquer et calculer un pourcentage'] },
  { id: 'pro-vitesse', domain: 'proportion', level: '5eme', label: 'Calculer avec une vitesse', requires: [],
    uses: ['pro-quatrieme', 'pro-unite', 'mes-duree'],
    sources: [['5P2', 1, 'Calcul de vitesse moyenne (5ème)', 'Calcul de distance (5ème)', 'Calcul de durée de trajet (5ème)']],
    method: ['5P2', 'Utiliser la relation distance-vitesse-temps'] },
  { id: 'pro-ratio', domain: 'proportion', level: '4eme', label: 'Partager selon un ratio', requires: [],
    uses: ['pro-unite', 'fra-quantite', 'pro-tableau'],
    sources: [['4P1', 1, 'Partage selon un ratio'], ['4P1', 2, 'Ratio à trois termes']],
    method: ['4P1', 'Partager une somme'] },

  // ------------------------------------------------------------------ Fonctions, statistiques et probabilités
  { id: 'sta-moyenne', domain: 'donnees', level: '5eme', label: 'Calculer une moyenne', requires: [], calc: true,
    uses: ['dec-addition', 'dec-division'],
    sources: [['5D1', 2, 'Calculer une moyenne']],
    method: ['5D1', 'Calculer une moyenne simple'] },
  { id: 'sta-frequence', domain: 'donnees', level: '5eme', label: 'Calculer une fréquence', requires: [],
    uses: ['fra-sens', 'fra-decimal', 'fra-egales'],
    sources: [['5D1', 2, 'Fréquence sous forme de fraction', 'Fréquence sous forme d\'écriture décimale']],
    method: ['5D1', 'Calculer une fréquence'] },
  { id: 'pbb-simple', domain: 'donnees', level: '5eme', label: 'Calculer une probabilité', requires: ['fra-sens'],
    uses: ['fra-egales'],
    sources: [['5D2', 1, 'Probabilité dans une urne'], ['5D2', 2, 'Probabilité : lettres d\'un mot']],
    method: ['5D2', 'Calculer une probabilité'] },
  { id: 'fon-lire', domain: 'donnees', level: '5eme', label: 'Lire un graphique', requires: [],
    uses: ['geo-coordonnees', 'dec-valeur'],
    sources: [['5D1', 1, 'Lire un graphique cartésien'], ['5P2', 2, 'Lire la température pour une durée donnée']],
    method: ['5D1', 'Lire un graphique cartésien'] },
  { id: 'sta-mediane', domain: 'donnees', level: '4eme', label: 'Trouver une médiane', requires: [],
    uses: ['dec-valeur', 'sta-moyenne'],
    sources: [['4D1', 1, 'Médiane d\'une série d\'effectif impair'], ['4D1', 2, 'Médiane d\'une série d\'effectif pair']],
    method: ['4D1', 'Déterminer la médiane'] },
  { id: 'pbb-contraire', domain: 'donnees', level: '4eme', label: 'Utiliser l\'événement contraire', requires: [],
    uses: ['pbb-simple', 'fra-meme', 'dec-addition', 'pro-pourcentage'],
    sources: [['4D2', 1, 'Événement contraire sous forme de fraction', 'Calcul de l\'événement contraire'], ['4D2', 2, 'Événement contraire en pourcentage']],
    method: ['4D2', 'Calculer la probabilité d\'un événement avec'] },
  { id: 'fon-image', domain: 'donnees', level: '3eme', label: 'Calculer une image', requires: ['lit-valeur'],
    uses: ['rel-priorites', 'rel-produit', 'lit-programme'],
    sources: [['Org1', 1, 'Calcul d\'image par une fonction affine', 'Image d\'un nombre négatif']],
    method: ['Org1', 'Calculer une image'] },
  { id: 'fon-antecedent', domain: 'donnees', level: '3eme', label: 'Calculer un antécédent', requires: ['lit-equation'],
    uses: ['fon-image', 'rel-soustraction', 'rel-produit'],
    sources: [['Org1', 2, 'Calcul d\'antécédent par une fonction affine', 'Antécédent de 0 (Racine)']],
    method: ['Org1', 'Calculer une image'] },
  { id: 'fon-affine', domain: 'donnees', level: '3eme', label: 'Lire une fonction affine sur sa droite', requires: ['fon-lire'],
    uses: ['geo-coordonnees', 'fon-image', 'rel-soustraction'],
    sources: [['Org3', 1, 'Lire l\'ordonnée à l\'origine sur un graphique'], ['Org3', 2, 'Lire le coefficient directeur sur un graphique']],
    method: ['Org3', 'Lire le coefficient directeur'] },

  // ------------------------------------------------------------------ Grandeurs et mesures
  { id: 'mes-convertir', domain: 'mesures', level: '6eme', label: 'Convertir des longueurs', requires: ['dec-dix'],
    sources: [['6M1', 1, 'Conversion de longueurs'], ['6M1', 2, 'Conversion de longueurs (nombres décimaux)']],
    method: ['6M1', 'Convertir une longueur'] },
  { id: 'mes-perimetre', domain: 'mesures', level: '6eme', label: 'Calculer un périmètre', requires: [],
    uses: ['dec-addition', 'mes-convertir'],
    sources: [['6M1', 1, 'Périmètre d\'un rectangle', 'Périmètre d\'un polygone à côtés égaux']],
    reminder: {
      example: 'Un rectangle a une longueur de $7$ cm et une largeur de $4$ cm. Calculer son périmètre.',
      steps: [
        '**Définition** : le périmètre est la longueur du tour de la figure.',
        '**Rectangle** : on additionne les quatre côtés : $7 + 4 + 7 + 4 = 22$ cm, ou bien $2 \\times (7 + 4) = 22$ cm.',
        '**Côtés tous égaux** : on multiplie la longueur d\'un côté par le nombre de côtés. Un carré de côté $6$ cm a pour périmètre $4 \\times 6 = 24$ cm.'
      ]
    } },
  { id: 'mes-aire', domain: 'mesures', level: '6eme', label: 'Calculer l\'aire d\'un rectangle', requires: [],
    uses: ['dec-produit'],
    sources: [['6M2', 1, 'Aire d\'un carré', 'Aire d\'un rectangle']],
    method: ['6M2', 'Calculer l’aire d’un rectangle'] },
  { id: 'mes-convertir-aires', domain: 'mesures', level: '6eme', label: 'Convertir des aires', requires: ['dec-dix'],
    uses: ['mes-convertir', 'mes-aire'],
    sources: [['6M2', 1, 'Conversion d\'aires'], ['6M2', 2, 'Conversion d\'aires (nombres décimaux)']],
    method: ['6M2', 'Convertir une aire'] },
  { id: 'mes-duree', domain: 'mesures', level: '6eme', label: 'Calculer une durée', requires: [],
    uses: ['dec-euclide'],
    sources: [['6M4', 2, 'Calculer une durée en minutes', 'Durée totale de plusieurs activités']],
    method: ['6M4', 'Convertir une durée'] },
  { id: 'mes-triangle', domain: 'mesures', level: '5eme', label: 'Calculer l\'aire d\'un triangle', requires: ['mes-aire'],
    uses: ['dec-produit', 'dec-division'],
    sources: [['5G7', 1, 'Aire d\'un triangle']],
    method: ['5G4', 'Calculer l\'aire d\'un triangle'] },
  { id: 'mes-disque', domain: 'mesures', level: '5eme', label: 'Calculer l\'aire d\'un disque', requires: ['dec-arrondir', 'rel-carres'], calc: true,
    uses: ['dec-produit', 'mes-aire'],
    sources: [['5G7', 1, 'Aire d\'un disque (valeur arrondie)']],
    method: ['5G6', 'Calculer l\'aire d\'un disque'] },
  { id: 'mes-prisme', domain: 'mesures', level: '5eme', label: 'Calculer le volume d\'un prisme', requires: [],
    uses: ['mes-aire', 'mes-triangle', 'mes-convertir'],
    sources: [['5G6', 1, 'Volume d\'un pavé droit'], ['5G6', 2, 'Volume d\'un prisme droit : V = B × h', 'Volume d\'un prisme à base triangulaire']],
    method: ['5G6', 'Calculer le volume d\'un prisme'] },
  { id: 'mes-pyramide', domain: 'mesures', level: '4eme', label: 'Calculer le volume d\'une pyramide ou d\'un cône', requires: [],
    uses: ['mes-prisme', 'mes-disque', 'mes-aire', 'fra-quantite'],
    sources: [['4G4', 2, 'Volume d\'une pyramide à base rectangulaire', 'Volume d\'un cône connaissant le diamètre']],
    method: ['4G4', 'Calculer le volume d\'une pyramide'] },

  // ------------------------------------------------------------------ Géométrie
  { id: 'geo-somme', domain: 'geometrie', level: '6eme', label: 'Utiliser la somme des angles d\'un triangle', requires: [],
    uses: ['lit-inconnu'],
    sources: [['6G4', 1, 'Somme des angles d’un triangle'], ['6G4', 2, 'Angles d’un triangle rectangle']],
    reminder: {
      example: 'Dans un triangle $ABC$, $\\widehat{A} = 50^\\circ$ et $\\widehat{B} = 70^\\circ$. Calculer $\\widehat{C}$.',
      steps: [
        '**Propriété** : la somme des trois angles d\'un triangle est égale à $180^\\circ$.',
        '**Étape 1** : on additionne les deux angles connus : $50 + 70 = 120$.',
        '**Étape 2** : on calcule ce qu\'il manque : $180 - 120 = 60$. Donc $\\widehat{C} = 60^\\circ$.',
        '**Triangle rectangle** : un angle mesure déjà $90^\\circ$ ; les deux autres font ensemble $90^\\circ$.'
      ]
    } },
  { id: 'geo-angle', domain: 'geometrie', level: '6eme', label: 'Mesurer un angle au rapporteur', requires: [],
    sources: [['6G3', 1, 'Lire la mesure d’un angle au rapporteur'], ['6G3', 2, 'Lire un angle sur la double graduation']],
    method: ['6G3', 'Mesurer un angle'] },
  { id: 'geo-paralleles', domain: 'geometrie', level: '5eme', label: 'Calculer un angle avec des parallèles', requires: [],
    uses: ['geo-somme', 'geo-angle'],
    sources: [['5G3', 2, 'Parallèles et angle supplémentaire', 'Angles et droites parallèles']],
    method: ['5G3', 'Calculer un angle grâce à des parallèles'] },
  { id: 'geo-coordonnees', domain: 'geometrie', level: '5eme', label: 'Lire les coordonnées d\'un point', requires: ['rel-reperer'],
    sources: [['5G1', 2, 'Lire des coordonnées (relatifs)']],
    method: ['5G1', 'Lire les coordonnées'] },
  { id: 'geo-parallelogramme', domain: 'geometrie', level: '5eme', label: 'Utiliser les propriétés du parallélogramme', requires: [],
    uses: ['geo-paralleles', 'geo-somme'],
    sources: [['5G5', 1, 'Angles consécutifs d\'un parallélogramme', 'Diagonales du parallélogramme (moitié)']],
    method: ['5G5', 'Calculer des longueurs'] },
  { id: 'geo-pythagore', domain: 'geometrie', level: '4eme', label: 'Utiliser le théorème de Pythagore', requires: [], calc: true,
    uses: ['rel-racine', 'lit-inconnu', 'dec-addition'],
    sources: [['4G1', 2, 'Calcul de l\'hypoténuse', 'Côté de l\'angle droit connaissant l\'hypoténuse']],
    method: ['4G1', 'Modèle de rédaction : Calculer l\'hypoténuse'] },
  { id: 'geo-thales', domain: 'geometrie', level: '4eme', label: 'Utiliser le théorème de Thalès', requires: ['pro-quatrieme'],
    uses: ['pro-unite', 'lit-inconnu'],
    sources: [['4G2', 1, 'Théorème de Thalès : longueur du segment parallèle'], ['4G2', 2, 'Théorème de Thalès : produit en croix']],
    method: ['4G2', 'Calculer des longueurs avec le théorème'] },
  { id: 'geo-trigo', domain: 'geometrie', level: '3eme', label: 'Calculer une longueur avec cos, sin ou tan', requires: ['dec-arrondir'], calc: true,
    uses: ['pro-quatrieme', 'lit-inconnu'],
    sources: [['G2', 2, 'Calcul d\'une longueur avec cos, sin ou tan']],
    method: ['G2', 'Modèle de rédaction (brevet) : Calculer une longueur'] },
  { id: 'geo-trigo-angle', domain: 'geometrie', level: '3eme', label: 'Calculer un angle avec cos, sin ou tan', requires: ['dec-arrondir'], calc: true,
    uses: ['fra-decimal', 'geo-somme'],
    sources: [['G2', 2, 'Calcul d\'un angle avec Arccos, Arcsin ou Arctan']],
    method: ['G2', 'Modèle de rédaction (brevet) : Calculer un angle'] },
  { id: 'geo-semblables', domain: 'geometrie', level: '3eme', label: 'Utiliser des triangles semblables', requires: ['pro-quatrieme'],
    uses: ['geo-thales', 'geo-somme', 'pro-unite'],
    sources: [['G7', 2, 'Calculer une longueur dans des triangles semblables']],
    method: ['G7', 'Modèle de rédaction (brevet) : Démontrer que deux triangles sont semblables par les angles'] }
);
