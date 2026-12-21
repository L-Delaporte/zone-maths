/**
 * Destructeur de lacunes : compétences du lycée (2de, 1re, Terminale), ajoutées à la carte de js/data/lacunes.js (même format).
 */
// Les trois fichiers de la carte arrivent dans n'importe quel ordre : chacun ajoute sa part
window.MATHS_LACUNES = window.MATHS_LACUNES || { domains: {}, skills: [] };
Object.assign(window.MATHS_LACUNES.domains, {
  algebre: { label: 'Calcul algébrique et équations', icon: '✏️', cycle: 'lycee' },
  evolutions: { label: 'Pourcentages et évolutions', icon: '💹', cycle: 'lycee' },
  fonctions: { label: 'Fonctions', icon: '🎢', cycle: 'lycee' },
  derivation: { label: 'Dérivation', icon: '🏔️', cycle: 'lycee' },
  exponentielle: { label: 'Exponentielle et logarithme', icon: '🚀', cycle: 'lycee' },
  suites: { label: 'Suites', icon: '🪜', cycle: 'lycee' },
  integrales: { label: 'Limites, primitives et intégrales', icon: '🌊', cycle: 'lycee' },
  vecteurs: { label: 'Repères, vecteurs et droites', icon: '🏹', cycle: 'lycee' },
  scalaire: { label: 'Produit scalaire et espace', icon: '🧊', cycle: 'lycee' },
  trigonometrie: { label: 'Trigonométrie', icon: '🎡', cycle: 'lycee' },
  stochastique: { label: 'Probabilités et dénombrement', icon: '🎲', cycle: 'lycee' },
  python: { label: 'Algorithmique et Python', icon: '🐍', cycle: 'lycee' },
  expertes: { label: 'Maths expertes (option)', icon: '🎓', cycle: 'lycee', only: ['L1', 'L2', 'L3', 'capes'] }
});
window.MATHS_LACUNES.skills.push(
  // ------------------------------------------------------------------ Calcul algébrique et équations
  { id: 'alg-puissances', domain: 'algebre', level: '2nde', label: 'Calculer avec des puissances', requires: ['rel-addition', 'rel-produit-puissances'],
    uses: ['rel-soustraction', 'rel-carres'],
    sources: [['2N1', 2, 'Calcul sur les puissances']],
    reminder: {
      example: 'Écrire $\\dfrac{2^3 \\times 2^{-5}}{2^4}$ sous la forme $2^n$.',
      steps: [
        '**Produit** : on additionne les exposants. $2^3 \\times 2^{-5} = 2^{3 + (-5)} = 2^{-2}$.',
        '**Quotient** : on soustrait l\'exposant du bas. $\\dfrac{2^{-2}}{2^4} = 2^{-2 - 4} = 2^{-6}$.',
        '**Puissance d\'une puissance** : on multiplie les exposants. $(2^3)^4 = 2^{12}$. Les deux premières règles demandent le même nombre, ici $2$, sous les exposants.'
      ]
    } },
  { id: 'alg-radicaux', domain: 'algebre', level: '2nde', label: 'Simplifier une racine carrée', requires: ['rel-racine'],
    uses: ['dec-diviseurs', 'rel-carres', 'lit-reduire'],
    sources: [['2N1', 2, 'Simplification de radicaux', 'Somme de radicaux']],
    method: ['2N1', 'Réduire une somme de racines carrées'] },
  { id: 'alg-identites', domain: 'algebre', level: '2nde', label: 'Développer le carré d\'une somme ou d\'une différence', requires: [],
    uses: ['lit-double', 'lit-reduire', 'rel-carres'],
    sources: [['2N2', 1, 'Développement : carré d\'une somme', 'Développement : carré d\'une différence']],
    reminder: {
      example: 'Développer $(3x - 5)^2$.',
      steps: [
        '**Identités** : $(a + b)^2 = a^2 + 2ab + b^2$ et $(a - b)^2 = a^2 - 2ab + b^2$.',
        '**Repérer** : ici $a = 3x$ et $b = 5$. Alors $a^2 = 9x^2$, $2ab = 2 \\times 3x \\times 5 = 30x$ et $b^2 = 25$.',
        '**Conclure** : $(3x - 5)^2 = 9x^2 - 30x + 25$. Penser au terme du milieu, $2ab$.'
      ]
    } },
  { id: 'alg-factoriser', domain: 'algebre', level: '2nde', label: 'Factoriser par un facteur contenant x', requires: ['lit-factoriser'],
    uses: ['lit-developper', 'dec-diviseurs', 'rel-carres'],
    sources: [['2N2', 2, 'Factoriser $ax^2 + bx$']],
    reminder: {
      example: 'Factoriser au maximum $12x^2 - 8x$.',
      steps: [
        '**Facteur numérique** : le plus grand nombre qui divise $12$ et $8$ est $4$.',
        '**Facteur littéral** : $x$ est dans les deux termes. Le facteur commun est donc $4x$.',
        '**Conclure** : $12x^2 = 4x \\times 3x$ et $8x = 4x \\times 2$, donc $12x^2 - 8x = 4x(3x - 2)$. On vérifie en développant.'
      ]
    } },
  { id: 'alg-equation', domain: 'algebre', level: '2nde', label: 'Résoudre une équation du premier degré', requires: ['lit-equation-double'],
    uses: ['lit-reduire-signes', 'fra-egales', 'rel-produit'],
    sources: [['2N4', 1, 'Équation du premier degré']],
    reminder: {
      example: 'Résoudre $5x + 4 = 2x - 3$.',
      steps: [
        '**Regrouper les $x$** : on soustrait $2x$ des deux côtés : $3x + 4 = -3$.',
        '**Isoler** : on soustrait $4$ des deux côtés : $3x = -7$.',
        '**Diviser** : $x = -\\dfrac{7}{3}$. On garde la fraction : une valeur arrondie ne serait pas exacte.'
      ]
    } },
  { id: 'alg-produit-nul', domain: 'algebre', level: '2nde', label: 'Résoudre un produit nul avec des fractions', requires: ['lit-produit-nul'],
    uses: ['lit-equation', 'fra-egales', 'alg-equation'],
    sources: [['2N4', 1, 'Équation produit nul']],
    method: ['2N4', 'Se ramener à une équation produit nul'] },
  { id: 'alg-carre', domain: 'algebre', level: '2nde', label: 'Résoudre l\'équation x² = a', requires: ['rel-racine'],
    uses: ['rel-carres', 'lit-carres'],
    sources: [['2N4', 1, 'Équation $x^2 = a$'], ['2A3', 2, 'Équation $x^2 = k$']],
    reminder: {
      example: 'Résoudre $x^2 = 49$.',
      steps: [
        '**Compter les solutions** : si $a > 0$, l\'équation $x^2 = a$ a deux solutions, $-\\sqrt{a}$ et $\\sqrt{a}$.',
        '**Calculer** : $\\sqrt{49} = 7$, donc les solutions sont $-7$ et $7$. On vérifie : $(-7)^2 = 49$ et $7^2 = 49$.',
        '**Autres cas** : $x^2 = 0$ n\'a que $0$ pour solution, et $x^2 = -4$ n\'en a aucune, car un carré n\'est jamais négatif.'
      ]
    } },
  { id: 'alg-quotient', domain: 'algebre', level: '2nde', label: 'Résoudre une équation avec un quotient', requires: ['alg-equation'],
    uses: ['lit-developper', 'fra-egales'],
    sources: [['2N4', 2, 'Équation quotient']],
    reminder: {
      example: 'Résoudre $\\dfrac{3x - 1}{x + 2} = 5$.',
      steps: [
        '**Valeur interdite** : le dénominateur ne doit pas être nul, donc $x \\neq -2$.',
        '**Supprimer le quotient** : $3x - 1 = 5(x + 2)$, soit $3x - 1 = 5x + 10$.',
        '**Résoudre** : $-2x = 11$, donc $x = -\\dfrac{11}{2}$. Ce nombre n\'est pas la valeur interdite : il convient.'
      ]
    } },
  { id: 'alg-inequation', domain: 'algebre', level: '2nde', label: 'Résoudre une inéquation du premier degré', requires: ['lit-equation-double'],
    uses: ['lit-reduire-signes', 'rel-reperer', 'rel-produit'],
    sources: [['2N4', 2, 'Entier solution d\'une inéquation']],
    reminder: {
      example: 'Résoudre $2x - 7 > 5x + 2$, puis trouver le plus grand entier solution.',
      steps: [
        '**Regrouper** : comme pour une équation, $2x - 5x > 2 + 7$, soit $-3x > 9$.',
        '**Diviser** : quand on divise par un nombre négatif, le sens change : $x < -3$.',
        '**Conclure** : les solutions sont les nombres strictement inférieurs à $-3$. Le plus grand entier solution est $-4$, car $-3$ est exclu.'
      ]
    } },
  { id: 'alg-isoler', domain: 'algebre', level: '2nde', label: 'Isoler une lettre dans une formule', requires: [],
    uses: ['lit-equation', 'lit-valeur'],
    sources: [['2N4', 2, 'Isoler une variable', 'Isoler une variable dans une formule']],
    method: ['2N4', 'Isoler une variable dans une formule'] },
  { id: 'alg-valeur-absolue', domain: 'algebre', level: '2nde', label: 'Résoudre une équation avec une valeur absolue', requires: ['rel-addition'],
    uses: ['rel-reperer', 'rel-soustraction', 'lit-equation'],
    sources: [['2N3', 2, 'Équation avec valeur absolue']],
    reminder: {
      example: 'Résoudre $|x - 3| = 5$.',
      steps: [
        '**Interpréter** : $|x - 3|$ est la distance entre $x$ et $3$. On cherche les nombres situés à la distance $5$ de $3$.',
        '**Deux solutions** : $3 - 5 = -2$ et $3 + 5 = 8$.',
        '**Avec un signe $+$** : $|x + 4| = |x - (-4)|$ est la distance entre $x$ et $-4$.'
      ]
    } },
  { id: 'alg-discriminant', domain: 'algebre', level: '1ere', label: 'Calculer un discriminant', requires: ['rel-priorites'],
    uses: ['rel-carres', 'lit-valeur'],
    sources: [['1A1', 1, 'Calcul du discriminant']],
    reminder: {
      example: 'Calculer le discriminant de $2x^2 - 3x - 4$.',
      steps: [
        '**Lire les coefficients avec leur signe** : $a = 2$, $b = -3$ et $c = -4$.',
        '**Formule** : $\\Delta = b^2 - 4ac$.',
        '**Calculer** : $\\Delta = (-3)^2 - 4 \\times 2 \\times (-4) = 9 + 32 = 41$. Le carré de $b$ n\'est jamais négatif.'
      ]
    } },
  { id: 'alg-second-degre', domain: 'algebre', level: '1ere', label: 'Résoudre une équation du second degré', requires: ['alg-discriminant'],
    uses: ['rel-racine', 'fra-egales', 'rel-priorites', 'alg-carre'],
    sources: [['1A1', 2, 'Résolution d\'une équation du second degré']],
    reminder: {
      example: 'Résoudre $2x^2 - 5x - 3 = 0$.',
      steps: [
        '**Discriminant** : $\\Delta = (-5)^2 - 4 \\times 2 \\times (-3) = 25 + 24 = 49$.',
        '**Nombre de solutions** : $\\Delta > 0$, donc il y en a deux : $\\dfrac{-b - \\sqrt{\\Delta}}{2a}$ et $\\dfrac{-b + \\sqrt{\\Delta}}{2a}$.',
        '**Calculer** : $x_1 = \\dfrac{5 - 7}{4} = -\\dfrac{1}{2}$ et $x_2 = \\dfrac{5 + 7}{4} = 3$.'
      ]
    } },
  { id: 'alg-trinome', domain: 'algebre', level: '1ere', label: 'Factoriser un trinôme avec ses racines', requires: ['alg-second-degre'],
    uses: ['lit-double', 'alg-factoriser'],
    sources: [['1A1', 2, 'Factoriser un trinôme']],
    reminder: {
      example: 'Factoriser $3x^2 - 3x - 6$.',
      steps: [
        '**Trouver les racines** : $\\Delta = 9 + 72 = 81$, donc les racines sont $\\dfrac{3 - 9}{6} = -1$ et $\\dfrac{3 + 9}{6} = 2$.',
        '**Formule** : $ax^2 + bx + c = a(x - x_1)(x - x_2)$.',
        '**Conclure** : $3x^2 - 3x - 6 = 3(x + 1)(x - 2)$. Penser au coefficient $a = 3$ devant.'
      ]
    } },
  // ------------------------------------------------------------------ Pourcentages et évolutions
  { id: 'evo-proportion', domain: 'evolutions', level: '2nde', label: 'Calculer une proportion en pourcentage', requires: [],
    uses: ['sta-frequence', 'pro-pourcentage', 'dec-division'],
    sources: [['2N5', 1, 'Calcul d\'une proportion']],
    reminder: {
      example: 'Dans un lycée de $1\\,200$ élèves, $300$ sont internes. Quel est le pourcentage d\'internes ?',
      steps: [
        '**Diviser la partie par le total** : $\\dfrac{300}{1\\,200} = 0{,}25$.',
        '**Passer en pourcentage** : on multiplie par $100$, ce qui donne $25\\,\\%$.',
        '**Vérifier** : la partie est plus petite que le total, donc la proportion est comprise entre $0$ et $1$.'
      ]
    } },
  { id: 'evo-coefficient', domain: 'evolutions', level: '2nde', label: 'Passer d\'un pourcentage à un coefficient multiplicateur', requires: [],
    uses: ['pro-evolution', 'pro-pourcentage', 'dec-dix'],
    sources: [['2N5', 1, 'Coefficient multiplicateur', 'Taux à partir du coefficient']],
    reminder: {
      example: 'Quel coefficient correspond à une baisse de $15\\,\\%$ ? Et quelle évolution correspond au coefficient $1{,}08$ ?',
      steps: [
        '**Du taux au coefficient** : on ajoute le taux à $1$. Une baisse de $15\\,\\%$ donne $1 - 0{,}15 = 0{,}85$.',
        '**Du coefficient au taux** : on enlève $1$. $1{,}08 - 1 = 0{,}08$, donc une hausse de $8\\,\\%$.',
        '**Vérifier** : un coefficient supérieur à $1$ est une hausse, un coefficient inférieur à $1$ est une baisse.'
      ]
    } },
  { id: 'evo-appliquer', domain: 'evolutions', level: '2nde', label: 'Calculer une valeur après une évolution', requires: ['pro-evolution'], calc: true,
    uses: ['evo-coefficient', 'dec-produit'],
    sources: [['2N5', 2, 'Valeur après évolution']],
    reminder: {
      example: 'Un loyer de $600$ € augmente de $3\\,\\%$. Quel est le nouveau loyer ?',
      steps: [
        '**Coefficient** : une hausse de $3\\,\\%$ revient à multiplier par $1 + 0{,}03 = 1{,}03$.',
        '**Calculer** : $600 \\times 1{,}03 = 618$. Le nouveau loyer est $618$ €.',
        '**Vérifier** : après une hausse, la valeur est plus grande ; après une baisse, elle est plus petite.'
      ]
    } },
  { id: 'evo-taux', domain: 'evolutions', level: '2nde', label: 'Calculer un taux d\'évolution', requires: [], calc: true,
    uses: ['evo-proportion', 'rel-soustraction', 'dec-division'],
    sources: [['2N5', 2, 'Taux d\'évolution']],
    method: ['2N5', 'Calculer un taux d\'évolution'] },
  { id: 'evo-retrouver', domain: 'evolutions', level: '2nde', label: 'Retrouver la valeur de départ', requires: ['evo-coefficient'], calc: true,
    uses: ['dec-par-decimal', 'evo-appliquer', 'lit-equation'],
    sources: [['2N5', 2, 'Valeur avant évolution']],
    reminder: {
      example: 'Après une baisse de $20\\,\\%$, un article coûte $48$ €. Quel était son prix ?',
      steps: [
        '**Coefficient** : baisser de $20\\,\\%$, c\'est multiplier par $0{,}80$.',
        '**Revenir en arrière** : on divise par ce coefficient : $48 \\div 0{,}80 = 60$. L\'ancien prix était $60$ €.',
        '**Vérifier** : $60 \\times 0{,}80 = 48$. Les $20\\,\\%$ portent sur l\'ancien prix, pas sur le nouveau.'
      ]
    } },
  // ------------------------------------------------------------------ Fonctions
  { id: 'fct-image', domain: 'fonctions', level: '2nde', label: 'Calculer une image avec des carrés', requires: ['fon-image'],
    uses: ['rel-carres', 'rel-priorites', 'lit-valeur'],
    sources: [['2A1', 1, 'Calcul d\'image']],
    reminder: {
      example: 'Soit $f(x) = 3x^2 - 2x + 1$. Calculer $f(-2)$.',
      steps: [
        '**Remplacer** chaque $x$ par $(-2)$, avec des parenthèses : $f(-2) = 3 \\times (-2)^2 - 2 \\times (-2) + 1$.',
        '**Les carrés d\'abord** : $(-2)^2 = 4$, donc $3 \\times 4 = 12$.',
        '**Conclure** : $f(-2) = 12 + 4 + 1 = 17$.'
      ]
    } },
  { id: 'fct-antecedent', domain: 'fonctions', level: '2nde', label: 'Trouver un antécédent par le calcul', requires: ['fon-antecedent'],
    uses: ['lit-equation', 'fct-image', 'fra-egales'],
    sources: [['2A1', 2, 'Recherche d\'antécédent']],
    reminder: {
      example: 'Soit $f(x) = 4x - 1$. Trouver l\'antécédent de $5$.',
      steps: [
        '**Traduire** : on cherche $x$ tel que $f(x) = 5$, c\'est-à-dire $4x - 1 = 5$.',
        '**Résoudre** : $4x = 6$, donc $x = \\dfrac{6}{4} = \\dfrac{3}{2}$.',
        '**Vérifier** : $f\\left(\\dfrac{3}{2}\\right) = 6 - 1 = 5$. Pour un antécédent, on résout une équation ; pour une image, on remplace $x$.'
      ]
    } },
  { id: 'fct-lire', domain: 'fonctions', level: '2nde', label: 'Lire une image ou un antécédent sur une courbe', requires: ['fon-lire'],
    uses: ['geo-coordonnees', 'rel-reperer'],
    sources: [['2A1', 1, 'Lire une image sur une courbe', 'Lire un antécédent sur une courbe']],
    reminder: {
      example: 'Sur la courbe d\'une fonction $f$, comment lire $f(2)$, puis les antécédents de $3$ ?',
      steps: [
        '**Image de $2$** : on part de $2$ sur l\'axe horizontal, on rejoint la courbe, puis on lit la hauteur sur l\'axe vertical.',
        '**Antécédents de $3$** : on part de $3$ sur l\'axe vertical, on suit l\'horizontale et on repère tous les points de la courbe. On lit leurs abscisses.',
        '**À retenir** : un nombre a au plus une image, mais il peut avoir plusieurs antécédents, ou aucun.'
      ]
    } },
  { id: 'fct-extremum', domain: 'fonctions', level: '2nde', label: 'Trouver un maximum ou un minimum', requires: [],
    uses: ['fon-lire', 'fct-lire', 'rel-reperer'],
    sources: [['2A2', 1, 'Extremum à partir des variations', 'Lire un extremum sur une courbe']],
    method: ['2A2', 'Exploiter un tableau de variations'] },
  { id: 'fct-reference', domain: 'fonctions', level: '2nde', label: 'Calculer avec les fonctions de référence', requires: [],
    uses: ['rel-carres', 'fra-produit', 'fra-quotient', 'fon-image'],
    sources: [['2A3', 1, 'Image par la fonction carré', 'Image par la fonction inverse', 'Image par la fonction cube']],
    reminder: {
      example: 'Calculer l\'image de $\\dfrac{2}{3}$ par les fonctions carré, inverse et cube.',
      steps: [
        '**Carré** : $\\left(\\dfrac{2}{3}\\right)^2 = \\dfrac{4}{9}$. On élève au carré le haut et le bas.',
        '**Inverse** : $1 \\div \\dfrac{2}{3} = \\dfrac{3}{2}$. On échange le haut et le bas ; le signe ne change pas.',
        '**Cube** : $\\left(\\dfrac{2}{3}\\right)^3 = \\dfrac{8}{27}$. Le cube d\'un nombre négatif est négatif : $(-2)^3 = -8$.'
      ]
    } },
  { id: 'fct-inequation', domain: 'fonctions', level: '2nde', label: 'Résoudre une inéquation sur un graphique', requires: ['fon-lire'],
    uses: ['fct-lire', 'geo-coordonnees'],
    sources: [['2A3', 2, 'Résoudre graphiquement une inéquation $f(x) \\le k$']],
    reminder: {
      example: 'On a tracé la courbe de $f$ sur $[-4 ; 4]$ et la droite d\'équation $y = 2$. Résoudre $f(x) \\le 2$.',
      steps: [
        '**Repérer** les points de la courbe situés sur la droite ou en dessous d\'elle.',
        '**Lire les abscisses** : on projette cette partie de la courbe sur l\'axe horizontal. On obtient un intervalle ou une réunion d\'intervalles.',
        '**Choisir les crochets** : avec $\\le$, les points d\'intersection comptent, donc les crochets y sont fermés ; avec $<$, ils y sont ouverts.'
      ]
    } },
  { id: 'fct-parabole', domain: 'fonctions', level: '1ere', label: 'Lire le sommet et les racines d\'une parabole', requires: [],
    uses: ['geo-coordonnees', 'fct-lire', 'fct-extremum'],
    sources: [['1A1', 1, 'Lire le sommet d\'une parabole', 'Lire les racines sur une parabole']],
    reminder: {
      example: 'Une parabole coupe l\'axe des abscisses en $-1$ et $3$. Que peut-on lire ?',
      steps: [
        '**Racines** : ce sont les abscisses des points où la courbe coupe l\'axe horizontal, ici $-1$ et $3$.',
        '**Sommet** : c\'est le point le plus haut ou le plus bas. On donne ses deux coordonnées, l\'abscisse d\'abord.',
        '**Symétrie** : l\'abscisse du sommet est au milieu des racines : $\\dfrac{-1 + 3}{2} = 1$.'
      ]
    } },
  // ------------------------------------------------------------------ Dérivation
  { id: 'der-taux', domain: 'derivation', level: '1ere', label: 'Calculer un taux de variation', requires: ['fct-image'],
    uses: ['vec-pente', 'rel-priorites', 'fra-egales'],
    sources: [['1A2', 1, 'Taux de variation entre deux valeurs']],
    reminder: {
      example: 'Calculer le taux de variation de $f(x) = x^2 + 3x$ entre $1$ et $4$.',
      steps: [
        '**Formule** : $\\dfrac{f(b) - f(a)}{b - a}$, ici avec $a = 1$ et $b = 4$.',
        '**Images** : $f(1) = 1 + 3 = 4$ et $f(4) = 16 + 12 = 28$.',
        '**Calculer** : $\\dfrac{28 - 4}{4 - 1} = \\dfrac{24}{3} = 8$. C\'est la pente de la droite qui joint les deux points de la courbe.'
      ]
    } },
  { id: 'der-lire', domain: 'derivation', level: '1ere', label: 'Lire un nombre dérivé sur une tangente', requires: ['vec-lire-pente'],
    uses: ['fct-lire', 'fra-egales'],
    sources: [['1A2', 1, 'Nombre dérivé lu sur une tangente tracée']],
    method: ['1A2', 'Lire graphiquement un nombre dérivé'] },
  { id: 'der-polynome', domain: 'derivation', level: '1ere', label: 'Dériver un polynôme', requires: ['rel-produit'],
    uses: ['lit-reduire', 'alg-puissances'],
    sources: [['1A3', 1, 'Dérivée d\'une fonction polynôme']],
    reminder: {
      example: 'Dériver $f(x) = 2x^3 - 5x^2 + 7x - 4$.',
      steps: [
        '**Règle** : la dérivée de $x^n$ est $nx^{n-1}$. Ainsi $x^3$ donne $3x^2$, $x^2$ donne $2x$ et $x$ donne $1$.',
        '**Garder les coefficients** : $2 \\times 3x^2 = 6x^2$ et $-5 \\times 2x = -10x$.',
        '**Conclure** : $f\'(x) = 6x^2 - 10x + 7$. La dérivée d\'une constante, ici $-4$, est $0$.'
      ]
    } },
  { id: 'der-produit', domain: 'derivation', level: '1ere', label: 'Dériver un produit', requires: [],
    uses: ['der-polynome', 'lit-double', 'lit-reduire-signes'],
    sources: [['1A3', 2, 'Dérivée d\'un produit']],
    reminder: {
      example: 'Dériver $f(x) = (3x - 1)(x + 4)$.',
      steps: [
        '**Formule** : $(uv)\' = u\'v + uv\'$. Ici $u = 3x - 1$ et $v = x + 4$, donc $u\' = 3$ et $v\' = 1$.',
        '**Remplacer** : $f\'(x) = 3(x + 4) + (3x - 1) \\times 1$.',
        '**Réduire** : $f\'(x) = 3x + 12 + 3x - 1 = 6x + 11$. On peut vérifier en développant $f(x)$ avant de dériver.'
      ]
    } },
  { id: 'der-quotient', domain: 'derivation', level: '1ere', label: 'Dériver un quotient', requires: [],
    uses: ['der-polynome', 'lit-developper', 'lit-reduire-signes', 'fct-reference'],
    sources: [['1A3', 2, 'Dérivée d\'un quotient']],
    reminder: {
      example: 'Dériver $f(x) = \\dfrac{2x + 1}{x - 3}$ sur son ensemble de définition.',
      steps: [
        '**Formule** : $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$. Ici $u\' = 2$ et $v\' = 1$.',
        '**Numérateur** : $2(x - 3) - (2x + 1) \\times 1 = 2x - 6 - 2x - 1 = -7$. Les parenthèses sont indispensables après le signe $-$.',
        '**Conclure** : $f\'(x) = \\dfrac{-7}{(x - 3)^2}$. On ne développe pas le dénominateur.'
      ]
    } },
  { id: 'der-tangente', domain: 'derivation', level: '1ere', label: 'Trouver l\'équation d\'une tangente', requires: ['der-lire'],
    uses: ['vec-droite', 'fct-lire'],
    sources: [['1A2', 2, 'Équation d\'une tangente lue sur un graphique']],
    method: ['1A2', 'Déterminer l\'équation de la tangente en un point'] },
  { id: 'der-affine', domain: 'derivation', level: 'tale', label: 'Dériver une fonction de ax + b', requires: [],
    uses: ['der-polynome', 'exp-derivee', 'exp-logarithme'],
    sources: [['TA8', 1, 'Dérivée de $(ax + b)^n$', 'Dérivée de $\\ln(ax + b)$', 'Dérivée de $e^{ax + b}$']],
    reminder: {
      example: 'Dériver $f(x) = (3x - 2)^4$, $g(x) = e^{3x - 2}$ et $h(x) = \\ln(3x - 2)$.',
      steps: [
        '**Idée commune** : on dérive la fonction extérieure, puis on multiplie par la dérivée de $3x - 2$, qui vaut $3$.',
        '**Puissance** : $f\'(x) = 4 \\times 3 \\times (3x - 2)^3 = 12(3x - 2)^3$.',
        '**Exponentielle et logarithme** : $g\'(x) = 3e^{3x - 2}$ et $h\'(x) = \\dfrac{3}{3x - 2}$.'
      ]
    } },
  { id: 'der-composee', domain: 'derivation', level: 'tale', label: 'Dériver une fonction composée', requires: ['der-affine', 'der-polynome'],
    uses: ['lit-developper', 'der-produit'],
    sources: [['TA8', 2, 'Dérivée de $e^{u}$', 'Dérivée de $u^n$', 'Dérivée de $\\ln(u)$']],
    method: ['TA8', 'Dériver une fonction composée'] },
  { id: 'der-seconde', domain: 'derivation', level: 'tale', label: 'Calculer une dérivée seconde', requires: ['der-polynome'],
    uses: ['lit-reduire'],
    sources: [['TA4', 1, 'Calcul d\'une dérivée seconde']],
    method: ['TA8', 'Calculer et exploiter une dérivée seconde'] },
  { id: 'der-inflexion', domain: 'derivation', level: 'tale', label: 'Trouver un point d\'inflexion', requires: ['der-seconde', 'lit-equation'],
    uses: ['fra-egales'],
    sources: [['TA4', 2, 'Point d\'inflexion d\'une cubique']],
    method: ['TA4', 'Trouver les points d\'inflexion'] },
  // ------------------------------------------------------------------ Exponentielle et logarithme
  { id: 'exp-proprietes', domain: 'exponentielle', level: '1ere', label: 'Calculer avec des exponentielles', requires: ['rel-addition'],
    uses: ['alg-puissances', 'rel-soustraction', 'lit-reduire'],
    sources: [['1A4', 1, 'Propriétés algébriques de l\'exponentielle', 'Puissance d\'une exponentielle', 'Calcul avec des puissances de $e$']],
    reminder: {
      example: 'Simplifier $\\dfrac{e^{5x} \\times e^{-2x}}{e^{x}}$ et $(e^{3x})^2$.',
      steps: [
        '**Produit** : $e^a \\times e^b = e^{a + b}$, donc $e^{5x} \\times e^{-2x} = e^{3x}$.',
        '**Quotient** : $\\dfrac{e^a}{e^b} = e^{a - b}$, donc $\\dfrac{e^{3x}}{e^{x}} = e^{2x}$.',
        '**Puissance** : $(e^a)^n = e^{na}$, donc $(e^{3x})^2 = e^{6x}$. Ce sont les règles des puissances.'
      ]
    } },
  { id: 'exp-derivee', domain: 'exponentielle', level: '1ere', label: 'Dériver une exponentielle', requires: ['rel-produit'],
    uses: ['der-polynome', 'exp-proprietes'],
    sources: [['1A4', 2, 'Nombre dérivé en $0$ avec $e^{kx}$']],
    reminder: {
      example: 'Soit $f(x) = 5e^{-3x}$. Calculer $f\'(0)$.',
      steps: [
        '**Règle** : la dérivée de $e^{kx}$ est $ke^{kx}$.',
        '**Dériver** : $f\'(x) = 5 \\times (-3)e^{-3x} = -15e^{-3x}$.',
        '**Remplacer** : $e^0 = 1$, donc $f\'(0) = -15$.'
      ]
    } },
  { id: 'exp-produit', domain: 'exponentielle', level: '1ere', label: 'Dériver un produit avec une exponentielle', requires: ['der-produit'],
    uses: ['der-polynome', 'exp-derivee', 'lit-factoriser'],
    sources: [['1A4', 2, 'Dérivée d\'un produit avec $e^x$']],
    method: ['1A4', 'Dériver un produit contenant'] },
  { id: 'exp-logarithme', domain: 'exponentielle', level: 'tale', label: 'Calculer avec des logarithmes', requires: [],
    uses: ['exp-proprietes', 'alg-puissances', 'rel-priorites'],
    sources: [['TA5', 1, 'Propriétés algébriques du logarithme', 'Logarithme et exponentielle']],
    reminder: {
      example: 'Écrire $\\ln(8) + \\ln(4) - \\ln(2)$ sous la forme $k\\ln(2)$.',
      steps: [
        '**Règles** : $\\ln(ab) = \\ln(a) + \\ln(b)$, $\\ln\\left(\\dfrac{a}{b}\\right) = \\ln(a) - \\ln(b)$ et $\\ln(a^n) = n\\ln(a)$.',
        '**Puissances de 2** : $8 = 2^3$ et $4 = 2^2$, donc l\'expression vaut $3\\ln(2) + 2\\ln(2) - \\ln(2) = 4\\ln(2)$.',
        '**Avec l\'exponentielle** : $\\ln(e^x) = x$, et $e^{\\ln(x)} = x$ pour $x > 0$. Ainsi $e^{2\\ln(3)} = e^{\\ln(9)} = 9$.'
      ]
    } },
  { id: 'exp-equation', domain: 'exponentielle', level: 'tale', label: 'Résoudre une équation avec un logarithme', requires: ['exp-logarithme'],
    uses: ['alg-equation', 'alg-puissances'],
    sources: [['TA5', 2, 'Équation $\\ln(x) = \\ln(c)$']],
    method: ['TA5', 'Résoudre une équation avec des logarithmes'] },
  { id: 'exp-definition', domain: 'exponentielle', level: 'tale', label: 'Trouver où un logarithme est défini', requires: ['alg-inequation'],
    uses: ['fct-image', 'fra-egales'],
    sources: [['TA5', 1, 'Ensemble de définition avec le logarithme']],
    reminder: {
      example: 'Sur quel intervalle la fonction $x \\mapsto \\ln(2x - 6)$ est-elle définie ?',
      steps: [
        '**Condition** : le logarithme n\'existe que pour un nombre strictement positif. Il faut donc $2x - 6 > 0$.',
        '**Résoudre** : $2x > 6$, soit $x > 3$.',
        '**Conclure** : la fonction est définie sur $]3 ; +\\infty[$. Le nombre $3$ est exclu, car $\\ln(0)$ n\'existe pas.'
      ]
    } },
  { id: 'exp-inequation', domain: 'exponentielle', level: 'tale', label: 'Résoudre une inéquation avec un logarithme', requires: ['exp-definition'],
    uses: ['exp-logarithme', 'alg-inequation'],
    sources: [['TA5', 2, 'Inéquation avec logarithmes']],
    reminder: {
      example: 'Résoudre $\\ln(2x - 1) < \\ln(7)$.',
      steps: [
        '**Ensemble de définition** : il faut $2x - 1 > 0$, soit $x > \\dfrac{1}{2}$.',
        '**Enlever les logarithmes** : la fonction $\\ln$ est croissante, donc $2x - 1 < 7$, soit $x < 4$.',
        '**Réunir les deux conditions** : les solutions forment l\'intervalle $\\left]\\dfrac{1}{2} ; 4\\right[$.'
      ]
    } },
  // ------------------------------------------------------------------ Suites
  { id: 'sui-explicite', domain: 'suites', level: '1ere', label: 'Calculer un terme d\'une suite explicite', requires: ['lit-valeur'],
    uses: ['fct-image', 'rel-priorites', 'rel-carres'],
    sources: [['1A5', 1, 'Calcul d\'un terme d\'une suite explicite']],
    reminder: {
      example: 'Soit $u_n = 3 \\times 2^n - 5$. Calculer $u_4$.',
      steps: [
        '**Remplacer** $n$ par $4$ : $u_4 = 3 \\times 2^4 - 5$.',
        '**Puissance d\'abord** : $2^4 = 16$, puis $3 \\times 16 = 48$.',
        '**Conclure** : $u_4 = 48 - 5 = 43$. On obtient directement le terme, sans calculer les précédents.'
      ]
    } },
  { id: 'sui-recurrence', domain: 'suites', level: '1ere', label: 'Calculer les termes d\'une suite récurrente', requires: ['rel-priorites'],
    uses: ['lit-valeur', 'sui-explicite'],
    sources: [['1A5', 2, 'Suite définie par récurrence']],
    reminder: {
      example: 'Soit $u_0 = 2$ et $u_{n+1} = 3u_n - 1$. Calculer $u_3$.',
      steps: [
        '**Lire la règle** : chaque terme s\'obtient en multipliant le précédent par $3$, puis en soustrayant $1$.',
        '**Avancer pas à pas** : $u_1 = 3 \\times 2 - 1 = 5$, puis $u_2 = 3 \\times 5 - 1 = 14$.',
        '**Conclure** : $u_3 = 3 \\times 14 - 1 = 41$. Écrire le rang à chaque ligne évite de s\'arrêter trop tôt.'
      ]
    } },
  { id: 'sui-arithmetique', domain: 'suites', level: '1ere', label: 'Calculer un terme d\'une suite arithmétique', requires: ['rel-priorites'],
    uses: ['sui-recurrence', 'lit-valeur'],
    sources: [['1A6', 1, 'Terme d\'une suite arithmétique']],
    reminder: {
      example: '$(u_n)$ est arithmétique, $u_1 = 7$ et sa raison est $4$. Calculer $u_{10}$.',
      steps: [
        '**Formule** : $u_n = u_p + (n - p)r$, où $p$ est le rang du terme connu.',
        '**Compter les pas** : de $u_1$ à $u_{10}$, il y a $10 - 1 = 9$ pas.',
        '**Calculer** : $u_{10} = 7 + 9 \\times 4 = 43$. À partir de $u_0$, il y aurait $10$ pas.'
      ]
    } },
  { id: 'sui-geometrique', domain: 'suites', level: '1ere', label: 'Calculer un terme d\'une suite géométrique', requires: [],
    uses: ['sui-recurrence', 'rel-carres', 'alg-puissances', 'rel-produit'],
    sources: [['1A6', 1, 'Terme d\'une suite géométrique']],
    reminder: {
      example: '$(v_n)$ est géométrique, $v_0 = 5$ et sa raison est $2$. Calculer $v_6$.',
      steps: [
        '**Formule** : $v_n = v_p \\times q^{n - p}$, où $p$ est le rang du terme connu.',
        '**Compter les pas** : de $v_0$ à $v_6$, on multiplie $6$ fois par $2$.',
        '**Calculer** : $v_6 = 5 \\times 2^6 = 5 \\times 64 = 320$. La puissance se calcule avant le produit.'
      ]
    } },
  { id: 'sui-raison', domain: 'suites', level: '1ere', label: 'Retrouver la raison d\'une suite arithmétique', requires: ['sui-arithmetique'],
    uses: ['lit-equation', 'rel-soustraction'],
    sources: [['1A6', 2, 'Raison d\'une suite arithmétique']],
    reminder: {
      example: '$(u_n)$ est arithmétique, $u_3 = 11$ et $u_8 = 26$. Trouver sa raison et $u_0$.',
      steps: [
        '**Compter les pas** : de $u_3$ à $u_8$, il y a $5$ pas, et le terme augmente de $26 - 11 = 15$.',
        '**Raison** : $r = \\dfrac{15}{5} = 3$.',
        '**Premier terme** : on recule de $3$ pas depuis $u_3$ : $u_0 = 11 - 3 \\times 3 = 2$.'
      ]
    } },
  { id: 'sui-limite', domain: 'suites', level: 'tale', label: 'Calculer la limite d\'un quotient en n', requires: [],
    uses: ['sui-explicite', 'alg-factoriser', 'fra-egales'],
    sources: [['TA2', 1, 'Limite d\'un quotient de polynômes en $n$']],
    method: ['TA2', 'Factoriser par le terme prépondérant'] },
  { id: 'sui-limite-geometrique', domain: 'suites', level: 'tale', label: 'Connaître la limite d\'une suite géométrique', requires: [],
    uses: ['sui-geometrique', 'fra-comparer'],
    sources: [['TA2', 1, 'Limite d\'une suite géométrique']],
    reminder: {
      example: 'Déterminer la limite de $u_n = 4 \\times \\left(\\dfrac{2}{3}\\right)^n + 1$.',
      steps: [
        '**Regarder la raison** : si $-1 < q < 1$, alors $q^n$ tend vers $0$. Si $q > 1$, alors $q^n$ tend vers $+\\infty$.',
        '**Ici** $q = \\dfrac{2}{3}$ est entre $-1$ et $1$, donc $\\left(\\dfrac{2}{3}\\right)^n$ tend vers $0$.',
        '**Conclure** : $4 \\times 0 + 1 = 1$, la suite tend vers $1$.'
      ]
    } },
  { id: 'sui-gendarmes', domain: 'suites', level: 'tale', label: 'Utiliser le théorème des gendarmes', requires: [],
    uses: ['sui-limite', 'alg-inequation', 'tri-valeurs'],
    sources: [['TA2', 2, 'Théorème des gendarmes']],
    method: ['TA2', 'Utiliser le théorème des gendarmes'] },
  // ------------------------------------------------------------------ Limites, primitives et intégrales
  { id: 'int-limite', domain: 'integrales', level: 'tale', label: 'Calculer la limite d\'un quotient à l\'infini', requires: [], guess: true,
    uses: ['sui-limite', 'alg-factoriser', 'fra-egales'],
    sources: [['TA3', 1, 'Limite d\'une fonction rationnelle à l\'infini']],
    reminder: {
      example: 'Déterminer la limite de $f(x) = \\dfrac{6x^2 - x}{2x^2 + 5}$ en $+\\infty$.',
      steps: [
        '**Forme indéterminée** : le haut et le bas tendent vers l\'infini. On factorise chacun par son terme de plus haut degré.',
        '**Factoriser** : $f(x) = \\dfrac{x^2\\left(6 - \\frac{1}{x}\\right)}{x^2\\left(2 + \\frac{5}{x^2}\\right)} = \\dfrac{6 - \\frac{1}{x}}{2 + \\frac{5}{x^2}}$.',
        '**Conclure** : $\\dfrac{1}{x}$ et $\\dfrac{5}{x^2}$ tendent vers $0$, donc la limite est $\\dfrac{6}{2} = 3$. Si le degré du bas est plus grand, la limite est $0$.'
      ]
    } },
  { id: 'int-asymptotes', domain: 'integrales', level: 'tale', label: 'Trouver les asymptotes d\'une fonction', requires: [],
    uses: ['int-limite', 'lit-equation', 'vec-droite'],
    sources: [['TA3', 2, 'Asymptotes d\'une fonction homographique']],
    method: ['TA3', 'Étudier une limite en un point'] },
  { id: 'int-primitive', domain: 'integrales', level: 'tale', label: 'Trouver une primitive d\'un polynôme', requires: [],
    uses: ['der-polynome', 'fra-produit', 'rel-produit'],
    sources: [['TA6', 1, 'Primitive d\'une fonction polynôme']],
    reminder: {
      example: 'Trouver la primitive $F$ de $f(x) = 6x^2 - 4x + 5$ qui vérifie $F(0) = 0$.',
      steps: [
        '**Règle** : une primitive de $x^n$ est $\\dfrac{x^{n+1}}{n + 1}$. Ainsi $x^2$ donne $\\dfrac{x^3}{3}$ et $x$ donne $\\dfrac{x^2}{2}$.',
        '**Calculer** : $F(x) = 6 \\times \\dfrac{x^3}{3} - 4 \\times \\dfrac{x^2}{2} + 5x = 2x^3 - 2x^2 + 5x$, et on a bien $F(0) = 0$.',
        '**Vérifier** : on dérive $F$ et on doit retrouver $f$ : $F\'(x) = 6x^2 - 4x + 5$.'
      ]
    } },
  { id: 'int-exponentielle', domain: 'integrales', level: 'tale', label: 'Trouver une primitive d\'une exponentielle', requires: ['rel-produit'],
    uses: ['exp-derivee', 'fra-egales'],
    sources: [['TA6', 1, 'Primitive de $e^{kx}$']],
    reminder: {
      example: 'Trouver une primitive de $f(x) = 6e^{2x}$.',
      steps: [
        '**Règle** : une primitive de $e^{kx}$ est $\\dfrac{1}{k}e^{kx}$.',
        '**Calculer** : $F(x) = 6 \\times \\dfrac{1}{2}e^{2x} = 3e^{2x}$.',
        '**Vérifier** : $F\'(x) = 3 \\times 2e^{2x} = 6e^{2x}$. On divise par $k$ pour une primitive, on multiplie par $k$ pour une dérivée.'
      ]
    } },
  { id: 'int-calcul', domain: 'integrales', level: 'tale', label: 'Calculer une intégrale', requires: ['int-primitive'],
    uses: ['fct-image', 'rel-priorites', 'fra-enchainer'],
    sources: [['TA7', 1, 'Calcul d\'une intégrale par primitive']],
    reminder: {
      example: 'Calculer $\\displaystyle\\int_1^3 (4x - 1)\\,\\mathrm{d}x$.',
      steps: [
        '**Primitive** : $F(x) = 2x^2 - x$.',
        '**Formule** : l\'intégrale vaut $F(3) - F(1)$, la borne du haut d\'abord.',
        '**Calculer** : $F(3) = 18 - 3 = 15$ et $F(1) = 2 - 1 = 1$, donc l\'intégrale vaut $15 - 1 = 14$.'
      ]
    } },
  { id: 'int-moyenne', domain: 'integrales', level: 'tale', label: 'Calculer la valeur moyenne d\'une fonction', requires: ['int-calcul'],
    uses: ['fra-produit'],
    sources: [['TA7', 2, 'Valeur moyenne d\'une fonction']],
    method: ['TA7', 'Calculer et interpréter une valeur moyenne'] },
  { id: 'int-equadiff', domain: 'integrales', level: 'tale', label: 'Résoudre l\'équation différentielle y\' = ay', requires: [],
    uses: ['exp-derivee', 'exp-proprietes'],
    sources: [['TA6', 2, 'Équation $y\' = ay$ avec condition initiale']],
    reminder: {
      example: 'Résoudre $y\' = 3y$ avec $y(0) = 4$.',
      steps: [
        '**Solutions** : les solutions de $y\' = ay$ sont les fonctions $x \\mapsto Ce^{ax}$. Ici, $y(x) = Ce^{3x}$.',
        '**Condition initiale** : $y(0) = Ce^0 = C$, donc $C = 4$.',
        '**Conclure** : $y(x) = 4e^{3x}$. On vérifie : $y\'(x) = 12e^{3x} = 3y(x)$.'
      ]
    } },
  // ------------------------------------------------------------------ Repères, vecteurs et droites
  { id: 'vec-milieu', domain: 'vecteurs', level: '2nde', label: 'Calculer les coordonnées d\'un milieu', requires: ['rel-addition'],
    uses: ['geo-coordonnees', 'sta-moyenne', 'fra-egales'],
    sources: [['2G1', 1, 'Coordonnées du milieu']],
    reminder: {
      example: 'On donne $A(3 ; -1)$ et $B(7 ; 4)$. Calculer les coordonnées du milieu de $[AB]$.',
      steps: [
        '**Principe** : les coordonnées du milieu sont les moyennes des coordonnées des extrémités.',
        '**Calculer** : l\'abscisse est $\\dfrac{3 + 7}{2} = 5$ et l\'ordonnée est $\\dfrac{-1 + 4}{2} = 1{,}5$.',
        '**Conclure** : le milieu est le point $(5 ; 1{,}5)$. Il est bien situé entre $A$ et $B$.'
      ]
    } },
  { id: 'vec-distance', domain: 'vecteurs', level: '2nde', label: 'Calculer une distance dans un repère', requires: ['rel-racine'],
    uses: ['geo-pythagore', 'rel-soustraction', 'rel-carres', 'geo-coordonnees'],
    sources: [['2G1', 2, 'Distance entière entre deux points']],
    reminder: {
      example: 'Dans un repère orthonormé, on donne $A(1 ; 2)$ et $B(7 ; 10)$. Calculer $AB$.',
      steps: [
        '**Formule** : $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$. C\'est le théorème de Pythagore.',
        '**Écarts** : $7 - 1 = 6$ et $10 - 2 = 8$.',
        '**Calculer** : $AB = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.'
      ]
    } },
  { id: 'vec-coordonnees', domain: 'vecteurs', level: '2nde', label: 'Calculer les coordonnées d\'un vecteur', requires: ['rel-soustraction'],
    uses: ['geo-coordonnees'],
    sources: [['2G2', 1, 'Coordonnées d\'un vecteur']],
    reminder: {
      example: 'On donne $A(5 ; -2)$ et $B(1 ; 3)$. Calculer les coordonnées de $\\overrightarrow{AB}$.',
      steps: [
        '**Formule** : arrivée moins départ, $(x_B - x_A ; y_B - y_A)$.',
        '**Calculer** : $1 - 5 = -4$ et $3 - (-2) = 3 + 2 = 5$.',
        '**Conclure** : $\\overrightarrow{AB}$ a pour coordonnées $(-4 ; 5)$. Dans l\'autre sens, $\\overrightarrow{BA}$ a pour coordonnées $(4 ; -5)$.'
      ]
    } },
  { id: 'vec-combinaison', domain: 'vecteurs', level: '2nde', label: 'Calculer avec des coordonnées de vecteurs', requires: ['rel-priorites'],
    uses: ['vec-coordonnees', 'rel-produit'],
    sources: [['2G2', 2, 'Combinaison linéaire de vecteurs']],
    reminder: {
      example: 'On donne $\\vec{u}(2 ; -1)$ et $\\vec{v}(3 ; 4)$. Calculer les coordonnées de $2\\vec{u} - 3\\vec{v}$.',
      steps: [
        '**Multiplier** chaque coordonnée : $2\\vec{u}$ a pour coordonnées $(4 ; -2)$ et $3\\vec{v}$ a pour coordonnées $(9 ; 12)$.',
        '**Soustraire** : $4 - 9 = -5$ pour l\'abscisse et $-2 - 12 = -14$ pour l\'ordonnée.',
        '**Conclure** : $2\\vec{u} - 3\\vec{v}$ a pour coordonnées $(-5 ; -14)$. On calcule toujours les abscisses entre elles et les ordonnées entre elles.'
      ]
    } },
  { id: 'vec-determinant', domain: 'vecteurs', level: '2nde', label: 'Calculer un déterminant', requires: ['rel-priorites'],
    uses: ['vec-coordonnees', 'rel-produit'],
    sources: [['2G2', 2, 'Calcul d\'un déterminant']],
    reminder: {
      example: 'Calculer le déterminant de $\\vec{u}(3 ; -2)$ et $\\vec{v}(5 ; 4)$.',
      steps: [
        '**Formule** : pour $\\vec{u}(x ; y)$ et $\\vec{v}(x\' ; y\')$, le déterminant vaut $xy\' - yx\'$.',
        '**Calculer** : $3 \\times 4 - (-2) \\times 5 = 12 + 10 = 22$.',
        '**Interpréter** : le déterminant n\'est pas nul, donc les vecteurs ne sont pas colinéaires. S\'il valait $0$, ils le seraient.'
      ]
    } },
  { id: 'vec-lire-pente', domain: 'vecteurs', level: '2nde', label: 'Lire le coefficient directeur d\'une droite', requires: [],
    uses: ['fon-affine', 'geo-coordonnees', 'fra-egales'],
    sources: [['2G3', 1, 'Lire le coefficient directeur d\'une droite tracée']],
    reminder: {
      example: 'Une droite passe par $(0 ; 1)$ et $(2 ; 7)$. Quel est son coefficient directeur ?',
      steps: [
        '**Choisir deux points** bien placés sur le quadrillage.',
        '**Compter** : de l\'un à l\'autre, on avance de $2$ et on monte de $6$.',
        '**Diviser** : $\\dfrac{6}{2} = 3$. Si la droite descend de gauche à droite, le coefficient est négatif.'
      ]
    } },
  { id: 'vec-pente', domain: 'vecteurs', level: '2nde', label: 'Calculer un coefficient directeur', requires: ['rel-soustraction'],
    uses: ['vec-lire-pente', 'geo-coordonnees', 'fra-egales'],
    sources: [['2G3', 1, 'Coefficient directeur']],
    reminder: {
      example: 'Calculer le coefficient directeur de la droite $(AB)$ avec $A(-1 ; 5)$ et $B(3 ; -2)$.',
      steps: [
        '**Formule** : $m = \\dfrac{y_B - y_A}{x_B - x_A}$, les ordonnées en haut.',
        '**Calculer** : $y_B - y_A = -2 - 5 = -7$ et $x_B - x_A = 3 - (-1) = 4$.',
        '**Conclure** : $m = -\\dfrac{7}{4}$. On garde le même ordre, $B$ puis $A$, en haut et en bas.'
      ]
    } },
  { id: 'vec-droite', domain: 'vecteurs', level: '2nde', label: 'Trouver l\'équation réduite d\'une droite', requires: ['vec-pente'],
    uses: ['lit-equation', 'lit-valeur', 'fon-affine'],
    sources: [['2G3', 1, 'Équation réduite d\'une droite']],
    method: ['2G3', 'Trouver l\'équation réduite d\'une droite'] },
  // ------------------------------------------------------------------ Produit scalaire et espace
  { id: 'sca-coordonnees', domain: 'scalaire', level: '1ere', label: 'Calculer un produit scalaire avec des coordonnées', requires: ['rel-produit', 'rel-addition'],
    uses: ['vec-coordonnees', 'rel-priorites'],
    sources: [['1G2', 1, 'Produit scalaire en repère orthonormé']],
    reminder: {
      example: 'Dans un repère orthonormé, $\\vec{u}(3 ; -2)$ et $\\vec{v}(4 ; 5)$. Calculer $\\vec{u} \\cdot \\vec{v}$.',
      steps: [
        '**Formule** : $\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$.',
        '**Calculer** : $3 \\times 4 + (-2) \\times 5 = 12 - 10 = 2$.',
        '**À retenir** : le résultat est un nombre, pas un vecteur. S\'il vaut $0$, les vecteurs sont orthogonaux.'
      ]
    } },
  { id: 'sca-points', domain: 'scalaire', level: '1ere', label: 'Calculer un produit scalaire avec des points', requires: ['sca-coordonnees', 'vec-coordonnees'],
    uses: ['rel-priorites', 'geo-coordonnees'],
    sources: [['1G2', 1, 'Produit scalaire à partir de points']],
    reminder: {
      example: 'Dans un repère orthonormé, $A(1 ; 2)$, $B(4 ; 3)$ et $C(-1 ; 6)$. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.',
      steps: [
        '**Premier vecteur** : $\\overrightarrow{AB}$ a pour coordonnées $(4 - 1 ; 3 - 2)$, soit $(3 ; 1)$.',
        '**Second vecteur** : $\\overrightarrow{AC}$ a pour coordonnées $(-1 - 1 ; 6 - 2)$, soit $(-2 ; 4)$.',
        '**Produit scalaire** : $3 \\times (-2) + 1 \\times 4 = -6 + 4 = -2$.'
      ]
    } },
  { id: 'sca-angle', domain: 'scalaire', level: '1ere', label: 'Calculer un produit scalaire avec un angle', requires: ['tri-valeurs'],
    uses: ['fra-produit', 'geo-trigo'],
    sources: [['1G2', 2, 'Produit scalaire avec normes et angle']],
    reminder: {
      example: 'On donne $\\|\\vec{u}\\| = 4$, $\\|\\vec{v}\\| = 5$ et un angle de $\\dfrac{\\pi}{3}$ entre les deux vecteurs. Calculer $\\vec{u} \\cdot \\vec{v}$.',
      steps: [
        '**Formule** : $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(\\vec{u}, \\vec{v})$.',
        '**Valeur du cosinus** : $\\cos\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$.',
        '**Calculer** : $4 \\times 5 \\times \\dfrac{1}{2} = 10$. Si l\'angle est obtus, le cosinus et le produit scalaire sont négatifs.'
      ]
    } },
  { id: 'sca-orthogonal', domain: 'scalaire', level: '1ere', label: 'Utiliser l\'orthogonalité de deux vecteurs', requires: ['sca-coordonnees', 'lit-equation'],
    uses: ['fra-egales'],
    sources: [['1G2', 2, 'Orthogonalité et paramètre']],
    reminder: {
      example: 'Pour quelle valeur de $m$ les vecteurs $\\vec{u}(m ; 3)$ et $\\vec{v}(2 ; -4)$ sont-ils orthogonaux ?',
      steps: [
        '**Condition** : deux vecteurs sont orthogonaux quand leur produit scalaire est nul.',
        '**Écrire** : $\\vec{u} \\cdot \\vec{v} = 2m + 3 \\times (-4) = 2m - 12$.',
        '**Résoudre** : $2m - 12 = 0$, donc $m = 6$.'
      ]
    } },
  { id: 'sca-alkashi', domain: 'scalaire', level: '1ere', label: 'Calculer une longueur avec Al-Kashi', requires: [],
    uses: ['sca-angle', 'geo-pythagore', 'rel-priorites', 'tri-valeurs'],
    sources: [['1G3', 1, 'Formule d\'Al-Kashi : calcul d\'une longueur']],
    method: ['1G3', 'Calculer une longueur avec Al-Kashi'] },
  { id: 'sca-normal', domain: 'scalaire', level: '1ere', label: 'Trouver une droite avec un vecteur normal', requires: [],
    uses: ['sca-orthogonal', 'sca-coordonnees', 'vec-droite', 'lit-valeur'],
    sources: [['1G3', 2, 'Équation d\'une droite de vecteur normal donné']],
    method: ['1G3', 'Trouver l\'équation d\'une droite connaissant un point et un vecteur normal'] },
  { id: 'sca-espace', domain: 'scalaire', level: 'tale', label: 'Calculer un vecteur de l\'espace', requires: ['vec-coordonnees'],
    uses: ['geo-coordonnees', 'rel-soustraction'],
    sources: [['TG1', 1, 'Coordonnées d\'un vecteur de l\'espace']],
    reminder: {
      example: 'On donne $A(1 ; 4 ; -2)$ et $B(3 ; 0 ; 5)$. Calculer les coordonnées de $\\overrightarrow{AB}$.',
      steps: [
        '**Principe** : comme dans le plan, arrivée moins départ, avec une troisième coordonnée.',
        '**Calculer** : $3 - 1 = 2$, $0 - 4 = -4$ et $5 - (-2) = 7$.',
        '**Conclure** : $\\overrightarrow{AB}$ a pour coordonnées $(2 ; -4 ; 7)$.'
      ]
    } },
  { id: 'sca-espace-produit', domain: 'scalaire', level: 'tale', label: 'Calculer un produit scalaire dans l\'espace', requires: ['sca-coordonnees'],
    uses: ['sca-espace', 'rel-priorites'],
    sources: [['TG2', 2, 'Produit scalaire dans un repère orthonormé']],
    reminder: {
      example: 'Dans un repère orthonormé, $\\vec{u}(1 ; -3 ; 2)$ et $\\vec{v}(4 ; 2 ; 5)$. Calculer $\\vec{u} \\cdot \\vec{v}$.',
      steps: [
        '**Formule** : $\\vec{u} \\cdot \\vec{v} = xx\' + yy\' + zz\'$.',
        '**Calculer** : $1 \\times 4 + (-3) \\times 2 + 2 \\times 5 = 4 - 6 + 10 = 8$.',
        '**Interpréter** : le résultat n\'est pas nul, donc les vecteurs ne sont pas orthogonaux.'
      ]
    } },
  { id: 'sca-droite-espace', domain: 'scalaire', level: 'tale', label: 'Utiliser une représentation paramétrique', requires: [],
    uses: ['sca-espace', 'lit-valeur', 'rel-priorites'],
    sources: [['TG1', 1, 'Point d\'une droite de paramètre donné']],
    reminder: {
      example: 'Une droite a pour représentation paramétrique $x = 1 + 2t$, $y = 3 - t$ et $z = 4t$. Quel est son point de paramètre $t = -2$ ?',
      steps: [
        '**Principe** : chaque valeur de $t$ donne un point de la droite. On remplace $t$ dans les trois lignes.',
        '**Calculer** : $x = 1 + 2 \\times (-2) = -3$, $y = 3 - (-2) = 5$ et $z = 4 \\times (-2) = -8$.',
        '**Conclure** : le point est $(-3 ; 5 ; -8)$. Les nombres devant $t$, $(2 ; -1 ; 4)$, donnent un vecteur directeur.'
      ]
    } },
  { id: 'sca-plan', domain: 'scalaire', level: 'tale', label: 'Utiliser l\'équation d\'un plan', requires: [],
    uses: ['sca-normal', 'sca-espace', 'lit-equation', 'lit-valeur'],
    sources: [['TG2', 1, 'Coordonnée manquante d\'un point d\'un plan']],
    reminder: {
      example: 'Le point $M(2 ; m ; -1)$ appartient au plan d\'équation $3x + 2y - z + 1 = 0$. Trouver $m$.',
      steps: [
        '**Principe** : un point appartient au plan quand ses coordonnées vérifient l\'équation.',
        '**Remplacer** : $3 \\times 2 + 2m - (-1) + 1 = 0$, soit $2m + 8 = 0$.',
        '**Résoudre** : $m = -4$. Les nombres devant $x$, $y$ et $z$ donnent un vecteur normal, ici $(3 ; 2 ; -1)$.'
      ]
    } },
  // ------------------------------------------------------------------ Trigonométrie
  { id: 'tri-radian', domain: 'trigonometrie', level: '1ere', label: 'Convertir des degrés en radians', requires: ['fra-egales'],
    uses: ['pro-quatrieme', 'fra-produit'],
    sources: [['1G1', 2, 'Conversion degrés-radians']],
    reminder: {
      example: 'Convertir $150^\\circ$ en radians.',
      steps: [
        '**À connaître** : $180^\\circ$ correspondent à $\\pi$ radians.',
        '**Proportionnalité** : $150^\\circ$ correspondent à $\\dfrac{150}{180}\\pi$ radians.',
        '**Simplifier** : $\\dfrac{150}{180} = \\dfrac{5}{6}$, donc $150^\\circ$ correspondent à $\\dfrac{5\\pi}{6}$ radians.'
      ]
    } },
  { id: 'tri-valeurs', domain: 'trigonometrie', level: '1ere', label: 'Connaître les valeurs remarquables', requires: [], guess: true,
    typed: 'Saisir la valeur exacte. Pour une racine, écrire par exemple 5√7/3 (touche √ ou « sqrt »).',
    uses: ['geo-trigo', 'geo-coordonnees', 'tri-radian', 'rel-reperer'],
    sources: [['1G1', 1, 'Valeurs remarquables du cercle trigonométrique']],
    reminder: {
      example: 'Calculer $\\cos\\left(\\dfrac{2\\pi}{3}\\right)$ et $\\sin\\left(-\\dfrac{\\pi}{4}\\right)$.',
      steps: [
        '**Trois valeurs à savoir** : $\\cos\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2}$, $\\cos\\left(\\dfrac{\\pi}{4}\\right) = \\dfrac{\\sqrt{2}}{2}$ et $\\cos\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$. Pour le sinus, l\'ordre est inversé.',
        '**Placer l\'angle** : $\\dfrac{2\\pi}{3}$ est le symétrique de $\\dfrac{\\pi}{3}$ par rapport à l\'axe vertical, donc son cosinus est $-\\dfrac{1}{2}$.',
        '**Angle négatif** : $\\sin(-x) = -\\sin(x)$, donc $\\sin\\left(-\\dfrac{\\pi}{4}\\right) = -\\dfrac{\\sqrt{2}}{2}$. En revanche, $\\cos(-x) = \\cos(x)$.'
      ]
    } },
  { id: 'tri-relation', domain: 'trigonometrie', level: '1ere', label: 'Passer du cosinus au sinus', requires: [],
    uses: ['tri-valeurs', 'rel-carres', 'rel-racine', 'fra-enchainer'],
    sources: [['1G1', 2, 'Relation $\\cos^2 x + \\sin^2 x = 1$']],
    method: ['1G1', 'Calculer un cosinus connaissant le sinus'] },
  { id: 'tri-derivee', domain: 'trigonometrie', level: 'tale', label: 'Dériver un cosinus ou un sinus', requires: [],
    uses: ['der-affine', 'der-polynome', 'tri-valeurs'],
    sources: [['TA9', 1, 'Dérivée de $\\cos(ax + b)$', 'Dérivée de $\\sin(ax + b)$']],
    reminder: {
      example: 'Dériver $f(x) = 3\\cos(2x + 1)$ et $g(x) = \\sin(5x)$.',
      steps: [
        '**Dérivées de base** : celle de $\\sin$ est $\\cos$ ; celle de $\\cos$ est $-\\sin$.',
        '**Multiplier par $a$** : la dérivée de $\\cos(ax + b)$ est $-a\\sin(ax + b)$ et celle de $\\sin(ax + b)$ est $a\\cos(ax + b)$.',
        '**Conclure** : $f\'(x) = 3 \\times (-2)\\sin(2x + 1) = -6\\sin(2x + 1)$ et $g\'(x) = 5\\cos(5x)$.'
      ]
    } },
  { id: 'tri-equation', domain: 'trigonometrie', level: 'tale', label: 'Résoudre une équation avec un cosinus ou un sinus', requires: ['tri-valeurs'],
    uses: ['tri-radian', 'fra-enchainer'],
    sources: [['TA9', 2, 'Équation $\\cos(x) = a$ sur $[0 ; 2\\pi[$', 'Équation $\\sin(x) = a$ sur $[0 ; 2\\pi[$']],
    reminder: {
      example: 'Résoudre $\\cos(x) = \\dfrac{1}{2}$, puis $\\sin(x) = \\dfrac{1}{2}$, sur $[0 ; 2\\pi[$.',
      steps: [
        '**Cosinus** : $\\cos\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$. L\'autre point du cercle de même abscisse correspond à $2\\pi - \\dfrac{\\pi}{3} = \\dfrac{5\\pi}{3}$.',
        '**Sinus** : $\\sin\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{1}{2}$. L\'autre point de même ordonnée correspond à $\\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$.',
        '**Vérifier** que les solutions sont bien dans l\'intervalle demandé, ici entre $0$ et $2\\pi$.'
      ]
    } },
  // ------------------------------------------------------------------ Probabilités, statistiques et dénombrement
  { id: 'sto-moyenne', domain: 'stochastique', level: '2nde', label: 'Calculer une moyenne pondérée', requires: ['sta-moyenne'], calc: true,
    uses: ['dec-produit', 'dec-priorites', 'dec-arrondir'],
    sources: [['2S1', 1, 'Moyenne pondérée']],
    reminder: {
      example: 'Dans une classe, $4$ élèves ont eu $10$, $6$ ont eu $13$ et $2$ ont eu $18$. Calculer la moyenne.',
      steps: [
        '**Multiplier** chaque note par son effectif : $4 \\times 10 + 6 \\times 13 + 2 \\times 18 = 40 + 78 + 36 = 154$.',
        '**Diviser par l\'effectif total** : $4 + 6 + 2 = 12$, donc $154 \\div 12 \\approx 12{,}83$.',
        '**Vérifier** : la moyenne est entre la plus petite et la plus grande note.'
      ]
    } },
  { id: 'sto-reunion', domain: 'stochastique', level: '2nde', label: 'Calculer une probabilité de réunion ou d\'intersection', requires: [],
    uses: ['pbb-simple', 'pbb-contraire', 'dec-addition', 'lit-equation'],
    sources: [['2S2', 2, 'Probabilité d\'une réunion', 'Probabilité d\'une intersection']],
    reminder: {
      example: 'On donne $P(A) = 0{,}5$, $P(B) = 0{,}3$ et $P(A \\cap B) = 0{,}1$. Calculer $P(A \\cup B)$.',
      steps: [
        '**Formule** : $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
        '**Calculer** : $0{,}5 + 0{,}3 - 0{,}1 = 0{,}7$. On enlève l\'intersection, qui a été comptée deux fois.',
        '**Dans l\'autre sens** : $P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$.'
      ]
    } },
  { id: 'sto-tableau', domain: 'stochastique', level: '2nde', label: 'Lire une probabilité dans un tableau croisé', requires: ['pbb-simple'], calc: true,
    uses: ['sta-frequence', 'fra-egales'],
    sources: [['2S2', 2, 'Tableau croisé et probabilité conditionnelle']],
    reminder: {
      example: 'Parmi $80$ élèves, $50$ sont des filles et $20$ filles sont internes. On choisit un élève au hasard. On note $F$ : « fille » et $I$ : « interne ». Calculer $P(F \\cap I)$ et $P_F(I)$.',
      steps: [
        '**Fille et interne** : on choisit parmi tous les élèves, donc on divise par le total $80$. $P(F \\cap I) = \\dfrac{20}{80} = \\dfrac{1}{4}$.',
        '**Interne, sachant que c\'est une fille** : on ne regarde plus que les filles, donc on divise par $50$. $P_F(I) = \\dfrac{20}{50} = \\dfrac{2}{5}$.',
        '**Choisir le bon total** : c\'est la même case du tableau, ici $20$. Seul le groupe de départ change : tout le monde, ou seulement la ligne ou la colonne déjà connue.'
      ]
    } },
  { id: 'sto-conditionnelle', domain: 'stochastique', level: '1ere', label: 'Calculer une probabilité conditionnelle', requires: [],
    uses: ['sto-tableau', 'sto-reunion', 'dec-par-decimal', 'fra-quotient'],
    sources: [['1S1', 1, 'Calcul d\'une probabilité conditionnelle']],
    reminder: {
      example: 'On donne $P(A) = 0{,}5$ et $P(A \\cap B) = 0{,}2$. Calculer $P_A(B)$.',
      steps: [
        '**Sens** : $P_A(B)$ est la probabilité de $B$ quand on sait que $A$ est réalisé.',
        '**Formule** : $P_A(B) = \\dfrac{P(A \\cap B)}{P(A)}$.',
        '**Calculer** : $\\dfrac{0{,}2}{0{,}5} = 0{,}4$. On divise par la probabilité de l\'événement déjà connu.'
      ]
    } },
  { id: 'sto-arbre', domain: 'stochastique', level: '1ere', label: 'Multiplier les probabilités d\'un chemin', requires: [],
    uses: ['sto-conditionnelle', 'pbb-contraire', 'dec-produit', 'fra-produit'],
    sources: [['1S1', 1, 'Probabilité d\'une intersection']],
    reminder: {
      example: 'On donne $P(A) = 0{,}6$ et $P_A(B) = 0{,}3$. Calculer $P(A \\cap B)$.',
      steps: [
        '**Sur un arbre** : le chemin qui passe par $A$ puis par $B$ porte les nombres $0{,}6$ et $0{,}3$.',
        '**Multiplier le long du chemin** : $P(A \\cap B) = P(A) \\times P_A(B) = 0{,}6 \\times 0{,}3 = 0{,}18$.',
        '**Vérifier** : le résultat ne dépasse pas $P(A)$, car $A \\cap B$ est contenu dans $A$.'
      ]
    } },
  { id: 'sto-totales', domain: 'stochastique', level: '1ere', label: 'Utiliser les probabilités totales', requires: ['sto-arbre'],
    uses: ['pbb-contraire', 'sto-reunion', 'dec-addition'],
    sources: [['1S1', 2, 'Formule des probabilités totales']],
    reminder: {
      example: 'On donne $P(A) = 0{,}4$, $P_A(B) = 0{,}5$ et $P_{\\overline{A}}(B) = 0{,}2$. Calculer $P(B)$.',
      steps: [
        '**Deux chemins mènent à $B$** : en passant par $A$, ou en passant par $\\overline{A}$, dont la probabilité est $1 - 0{,}4 = 0{,}6$.',
        '**Chaque chemin** : $0{,}4 \\times 0{,}5 = 0{,}2$ et $0{,}6 \\times 0{,}2 = 0{,}12$.',
        '**Additionner** : $P(B) = 0{,}2 + 0{,}12 = 0{,}32$.'
      ]
    } },
  { id: 'sto-esperance', domain: 'stochastique', level: '1ere', label: 'Calculer une espérance', requires: ['rel-priorites'],
    uses: ['sto-moyenne', 'pbb-simple', 'dec-produit'],
    sources: [['1S2', 2, 'Calcul de l\'espérance']],
    reminder: {
      example: '$X$ vaut $-2$, $1$ ou $10$ avec les probabilités $0{,}5$, $0{,}3$ et $0{,}2$. Calculer $E(X)$.',
      steps: [
        '**Principe** : l\'espérance est la moyenne des valeurs, pondérée par leurs probabilités.',
        '**Multiplier puis additionner** : $-2 \\times 0{,}5 + 1 \\times 0{,}3 + 10 \\times 0{,}2 = -1 + 0{,}3 + 2$.',
        '**Conclure** : $E(X) = 1{,}3$. Si $X$ est un gain, on gagne en moyenne $1{,}3$ par partie sur un grand nombre de parties.'
      ]
    } },
  { id: 'sto-affine', domain: 'stochastique', level: 'tale', label: 'Utiliser E(aX + b)', requires: ['rel-priorites'],
    uses: ['sto-esperance', 'lit-valeur'],
    sources: [['TS2', 1, 'Linéarité de l\'espérance']],
    reminder: {
      example: 'On donne $E(X) = 3$. Calculer $E(5X - 2)$.',
      steps: [
        '**Formule** : $E(aX + b) = aE(X) + b$.',
        '**Calculer** : $5 \\times 3 - 2 = 13$.',
        '**Comparer avec la variance** : $V(aX + b) = a^2V(X)$. Le nombre $b$ décale les valeurs, sans changer leur dispersion.'
      ]
    } },
  { id: 'sto-variance', domain: 'stochastique', level: 'tale', label: 'Utiliser V(aX + b)', requires: ['rel-carres'],
    uses: ['sto-esperance', 'sto-affine', 'rel-produit'],
    sources: [['TS2', 2, 'Variance d\'une transformation affine']],
    reminder: {
      example: 'On donne $V(X) = 4$. Calculer $V(-3X + 7)$.',
      steps: [
        '**Formule** : $V(aX + b) = a^2V(X)$.',
        '**Calculer** : $(-3)^2 \\times 4 = 9 \\times 4 = 36$. Le nombre $7$ n\'intervient pas.',
        '**Vérifier** : une variance n\'est jamais négative, même si $a$ l\'est. L\'écart type, lui, est $\\sqrt{36} = 6$.'
      ]
    } },
  { id: 'sto-combinaisons', domain: 'stochastique', level: 'tale', label: 'Calculer un coefficient binomial', requires: [], calc: true,
    uses: ['sto-listes', 'fra-egales', 'dec-euclide'],
    sources: [['TS1', 1, 'Coefficients binomiaux'], ['TS3', 1, 'Combinaisons']],
    reminder: {
      example: 'De combien de façons peut-on choisir $3$ élèves parmi $7$ ?',
      steps: [
        '**Reconnaître** : l\'ordre ne compte pas et il n\'y a pas de répétition. Le nombre cherché est $\\dbinom{7}{3}$.',
        '**Calculer** : $\\dbinom{7}{3} = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = \\dfrac{210}{6} = 35$.',
        '**Autre lecture** : c\'est aussi le nombre de chemins menant à $3$ succès dans un arbre de $7$ épreuves.'
      ]
    } },
  { id: 'sto-binomiale', domain: 'stochastique', level: 'tale', label: 'Calculer une probabilité binomiale', requires: ['sto-combinaisons'], calc: true,
    uses: ['sto-arbre', 'alg-puissances', 'dec-produit', 'dec-arrondir'],
    sources: [['TS1', 2, 'Probabilité avec la loi binomiale']],
    reminder: {
      example: '$X$ suit la loi $\\mathcal{B}(4 ; 0{,}5)$. Calculer $P(X = 3)$.',
      steps: [
        '**Formule** : $P(X = k) = \\dbinom{n}{k}p^k(1 - p)^{n - k}$.',
        '**Remplacer** : $\\dbinom{4}{3} = 4$, $0{,}5^3 = 0{,}125$ et $(1 - 0{,}5)^1 = 0{,}5$.',
        '**Calculer** : $P(X = 3) = 4 \\times 0{,}125 \\times 0{,}5 = 0{,}25$. Les exposants $3$ et $1$ ont pour somme $n = 4$.'
      ]
    } },
  { id: 'sto-listes', domain: 'stochastique', level: 'tale', label: 'Compter des listes ordonnées', requires: [], calc: true,
    uses: ['rel-carres', 'dec-priorites', 'pbb-simple'],
    sources: [['TS3', 1, 'Listes avec répétition (k-uplets)', 'Arrangements']],
    reminder: {
      example: 'Combien de codes de $3$ chiffres existe-t-il ? Et combien avec des chiffres tous différents ?',
      steps: [
        '**L\'ordre compte** : on multiplie le nombre de choix à chaque étape.',
        '**Avec répétition** : $10$ choix à chaque fois, donc $10^3 = 1\\,000$ codes.',
        '**Sans répétition** : un choix de moins à chaque étape, donc $10 \\times 9 \\times 8 = 720$ codes.'
      ]
    } },
  // ------------------------------------------------------------------ Algorithmique et Python
  { id: 'pyt-affectation', domain: 'python', level: '2nde', label: 'Suivre des affectations', requires: [],
    uses: ['lit-valeur', 'lit-programme', 'rel-priorites'],
    sources: [['2S4', 1, 'Suite d\'affectations']],
    method: ['2S4', 'Faire tourner un programme à la main'] },
  { id: 'pyt-condition', domain: 'python', level: '2nde', label: 'Suivre une instruction conditionnelle', requires: [],
    uses: ['pyt-affectation', 'dec-euclide', 'lit-valeur'],
    sources: [['2S4', 1, 'Instruction conditionnelle']],
    reminder: {
      example: 'On part de `x = 14`. Si `x % 4 == 0`, alors `y = x`, sinon `y = x + 1`. Que vaut `y` ?',
      steps: [
        '**Lire le test** : `x % 4` est le reste de la division de $14$ par $4$, c\'est-à-dire $2$. De même, `x // 4` est le quotient entier, ici $3$.',
        '**Décider** : `2 == 0` est faux, donc on saute la première instruction et on exécute celle du `else`.',
        '**Conclure** : `y` vaut $14 + 1 = 15$. Une seule des deux branches est exécutée.'
      ]
    } },
  { id: 'pyt-boucle', domain: 'python', level: '2nde', label: 'Suivre une boucle for', requires: ['pyt-affectation'],
    uses: ['lit-valeur', 'dec-priorites'],
    sources: [['2S4', 2, 'Somme avec une boucle for']],
    reminder: {
      example: 'On part de `s = 0`. Pour `i` dans `range(2, 6)`, on exécute `s = s + i`. Que vaut `s` à la fin ?',
      steps: [
        '**Valeurs de `i`** : `range(2, 6)` donne $2$, $3$, $4$ et $5$. La dernière borne est exclue.',
        '**Faire tourner** : `s` vaut successivement $2$, $5$, $9$, puis $14$.',
        '**Avec un pas** : `range(2, 10, 3)` donne $2$, $5$ et $8$.'
      ]
    } },
  { id: 'pyt-liste', domain: 'python', level: '1ere', label: 'Prévoir le contenu d\'une liste', requires: [],
    uses: ['pyt-boucle', 'pyt-affectation'],
    sources: [['1S3', 1, 'Indices et longueur d\'une liste', 'Liste en compréhension']],
    method: ['1S3', 'Prévoir le contenu d\'une liste'] },
  { id: 'pyt-suite', domain: 'python', level: '1ere', label: 'Calculer un terme de suite avec une boucle', requires: ['pyt-boucle'],
    uses: ['sui-recurrence', 'rel-priorites'],
    sources: [['1S3', 2, 'Calculer un terme d\'une suite']],
    reminder: {
      example: 'On part de `u = 1`. Pour `k` dans `range(3)`, on exécute `u = 2 * u + 3`. Que vaut `u` à la fin ?',
      steps: [
        '**Nombre de tours** : `range(3)` donne $0$, $1$ et $2$ : il y a trois tours.',
        '**Faire tourner** : `u` vaut $5$ après le premier tour, $13$ après le deuxième et $29$ après le troisième.',
        '**Interpréter** : le programme calcule $u_3$ pour la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 3$.'
      ]
    } },
  { id: 'pyt-seuil', domain: 'python', level: 'tale', label: 'Suivre une boucle while', requires: ['pyt-affectation'],
    uses: ['pyt-condition', 'pyt-boucle', 'sui-recurrence'],
    sources: [['TS4', 2, 'Fonction de seuil']],
    method: ['1S3', 'Programmer un algorithme de seuil'] },
  // ------------------------------------------------------------------ Maths expertes
  { id: 'exr-produit', domain: 'expertes', level: 'tale', label: 'Multiplier deux nombres complexes', requires: ['lit-double', 'rel-priorites'],
    uses: ['lit-reduire'],
    sources: [['TX1', 2, 'Produit de deux nombres complexes']],
    reminder: {
      example: 'Écrire $(2 + 3i)(1 - 4i)$ sous forme algébrique.',
      steps: [
        '**Développer** comme en calcul littéral : $2 - 8i + 3i - 12i^2$.',
        '**Utiliser $i^2 = -1$** : $-12i^2 = 12$.',
        '**Regrouper** : $2 + 12 + (-8 + 3)i = 14 - 5i$.'
      ]
    } },
  { id: 'exr-module', domain: 'expertes', level: 'tale', label: 'Calculer un module', requires: ['rel-carres'],
    uses: ['geo-pythagore', 'rel-racine', 'alg-radicaux'],
    sources: [['TX2', 1, 'Module d\'un nombre complexe']],
    reminder: {
      example: 'Calculer le module de $z = 2 - 4i$.',
      steps: [
        '**Formule** : $|a + ib| = \\sqrt{a^2 + b^2}$.',
        '**Calculer** : $|z| = \\sqrt{2^2 + (-4)^2} = \\sqrt{4 + 16} = \\sqrt{20}$. On prend $b = -4$, sans le $i$.',
        '**Simplifier** : $\\sqrt{20} = \\sqrt{4 \\times 5} = 2\\sqrt{5}$.'
      ]
    } },
  { id: 'exr-exponentielle', domain: 'expertes', level: 'tale', label: 'Écrire un complexe sous forme exponentielle', requires: ['exr-module', 'tri-valeurs'],
    uses: ['tri-radian', 'vec-distance', 'fra-egales'],
    sources: [['TX2', 2, 'Forme exponentielle d\'un nombre complexe']],
    method: ['TX2', 'Écrire sous forme exponentielle'] },
  { id: 'exr-congruence', domain: 'expertes', level: 'tale', label: 'Calculer avec des congruences', requires: [],
    uses: ['dec-euclide', 'alg-puissances'],
    sources: [['TX3', 2, 'Puissance et congruence']],
    method: ['TX3', 'Trouver le reste d\'une puissance'] },
  { id: 'exr-pgcd', domain: 'expertes', level: 'tale', label: 'Calculer un PGCD avec l\'algorithme d\'Euclide', requires: [],
    uses: ['dec-euclide', 'dec-premiers', 'dec-diviseurs'],
    sources: [['TX4', 1, 'PGCD par l\'algorithme d\'Euclide']],
    reminder: {
      example: 'Calculer le PGCD de $252$ et $90$.',
      steps: [
        '**Diviser** le plus grand par le plus petit : $252 = 90 \\times 2 + 72$.',
        '**Recommencer** avec le diviseur et le reste : $90 = 72 \\times 1 + 18$, puis $72 = 18 \\times 4 + 0$.',
        '**Conclure** : le PGCD est le dernier reste non nul, ici $18$.'
      ]
    } },
  { id: 'exr-matrices', domain: 'expertes', level: 'tale', label: 'Multiplier deux matrices carrées', requires: ['rel-priorites'],
    uses: ['sca-coordonnees', 'vec-combinaison'],
    sources: [['TX5', 1, 'Produit de deux matrices carrées d\'ordre 2']],
    reminder: {
      example: 'Calculer $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 1 & -2 \\end{pmatrix}$.',
      steps: [
        '**Principe** : chaque coefficient vient d\'une ligne de la première matrice et d\'une colonne de la seconde.',
        '**Première ligne** : $1 \\times 5 + 2 \\times 1 = 7$ et $1 \\times 0 + 2 \\times (-2) = -4$.',
        '**Seconde ligne** : $3 \\times 5 + 4 \\times 1 = 19$ et $3 \\times 0 + 4 \\times (-2) = -8$. Le produit est $\\begin{pmatrix} 7 & -4 \\\\ 19 & -8 \\end{pmatrix}$.'
      ]
    } }
);
