/**
 * Destructeur de lacunes : compétences de la licence (L1, L2), ajoutées à la carte de js/data/lacunes.js (même format).
 */
// Les trois fichiers de la carte arrivent dans n'importe quel ordre : chacun ajoute sa part
window.MATHS_LACUNES = window.MATHS_LACUNES || { domains: {}, skills: [] };
Object.assign(window.MATHS_LACUNES.domains, {
  lineaire: { label: 'Algèbre linéaire', icon: '🧮', cycle: 'superieur' },
  analyse: { label: 'Dérivation et développements limités', icon: '🔍', cycle: 'superieur' },
  calcul: { label: 'Intégrales, séries, équations différentielles', icon: '🌀', cycle: 'superieur' },
  polynomes: { label: 'Complexes et polynômes', icon: '🧬', cycle: 'superieur' },
  euclidien: { label: 'Géométrie et espaces euclidiens', icon: '⭕', cycle: 'superieur' },
  denombrement: { label: 'Dénombrement et lois', icon: '🎰', cycle: 'superieur' }
});
window.MATHS_LACUNES.skills.push(
  // ------------------------------------------------------------------ Algèbre linéaire
  { id: 'lin-produit', domain: 'lineaire', level: 'L1', label: 'Multiplier des matrices', requires: ['rel-priorites'],
    uses: ['exr-matrices', 'sca-coordonnees'],
    sources: [['L1-MAT', 2, 'Produit de matrices carrées 3x3', 'Produit matrice-vecteur (format rectangulaire)']],
    reminder: {
      example: 'Calculer $AX$ avec $A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & 3 & 4 \\end{pmatrix}$ et $X = \\begin{pmatrix} 2 \\\\ 1 \\\\ 5 \\end{pmatrix}$.',
      steps: [
        '**Formats** : $A$ a $3$ colonnes et $X$ a $3$ lignes, le produit existe. Le résultat a $2$ lignes et $1$ colonne.',
        '**Ligne par colonne** : $1 \\times 2 + 2 \\times 1 + (-1) \\times 5 = -1$, puis $0 \\times 2 + 3 \\times 1 + 4 \\times 5 = 23$.',
        '**Conclure** : $AX = \\begin{pmatrix} -1 \\\\ 23 \\end{pmatrix}$. Pour un produit $AB$, on recommence avec chaque colonne de $B$.'
      ]
    } },
  { id: 'lin-inverse', domain: 'lineaire', level: 'L1', label: 'Inverser une matrice 2 × 2', requires: ['vec-determinant'],
    uses: ['lin-produit', 'fra-egales'],
    sources: [['L1-MAT', 1, 'Calcul de l\'inverse d\'une matrice 2x2']],
    reminder: {
      example: 'Inverser $A = \\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$.',
      steps: [
        '**Déterminant** : $ad - bc = 3 \\times 2 - 1 \\times 5 = 1$. Il n\'est pas nul, donc $A$ est inversible.',
        '**Formule** : $A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. On échange $a$ et $d$, et on change le signe de $b$ et $c$.',
        '**Conclure** : $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$. On vérifie que $AA^{-1} = I_2$.'
      ]
    } },
  { id: 'lin-systeme', domain: 'lineaire', level: 'L1', label: 'Résoudre un système linéaire échelonné', requires: ['lit-equation'],
    uses: ['lit-valeur', 'alg-equation', 'fra-enchainer'],
    sources: [['L1-MAT', 2, 'Résolution d\'un système échelonné (remontée)']],
    method: ['L1-MAT', 'Résoudre un système linéaire par le pivot de Gauss'] },
  { id: 'lin-base', domain: 'lineaire', level: 'L1', label: 'Calculer des coordonnées dans une base', requires: ['lit-equation'],
    uses: ['vec-combinaison', 'lin-systeme'],
    sources: [['L1-EV1', 2, 'Coordonnées d\'un vecteur dans une base']],
    reminder: {
      example: 'Dans $\\mathbb{R}^2$, $u = (1 ; 2)$ et $v = (1 ; -1)$ forment une base. Trouver les coordonnées de $w = (5 ; 4)$.',
      steps: [
        '**Traduire** : on cherche $a$ et $b$ tels que $w = au + bv$.',
        '**Écrire le système** : $a + b = 5$ et $2a - b = 4$.',
        '**Résoudre** : en additionnant, $3a = 9$, donc $a = 3$ et $b = 2$. Les coordonnées de $w$ sont $(3 ; 2)$.'
      ]
    } },
  { id: 'lin-liee', domain: 'lineaire', level: 'L1', label: 'Reconnaître une famille liée', requires: ['lit-equation'],
    uses: ['vec-determinant', 'lin-base', 'lin-systeme'],
    sources: [['L1-EV1', 2, 'Paramètre rendant une famille liée']],
    reminder: {
      example: 'Pour quelle valeur de $m$ les vecteurs $u = (1 ; 0 ; 2)$, $v = (0 ; 1 ; -1)$ et $w = (2 ; 3 ; m)$ forment-ils une famille liée ?',
      steps: [
        '**Principe** : $u$ et $v$ ne sont pas colinéaires, donc la famille est liée quand $w = au + bv$.',
        '**Deux premières coordonnées** : $a = 2$ et $b = 3$.',
        '**Troisième coordonnée** : $m = 2a - b = 4 - 3 = 1$. On peut aussi écrire que le déterminant des trois vecteurs est nul.'
      ]
    } },
  { id: 'lin-rang', domain: 'lineaire', level: 'L1', label: 'Appliquer le théorème du rang', requires: [], guess: true,
    uses: ['lin-liee', 'lin-base'],
    sources: [['L1-APP', 1, 'Théorème du rang appliqué à un exemple concret']],
    reminder: {
      example: 'Soit $f : \\mathbb{R}^5 \\to \\mathbb{R}^3$ linéaire avec $\\dim(\\operatorname{Ker} f) = 3$. Calculer le rang de $f$.',
      steps: [
        '**Théorème** : $\\dim(\\text{espace de départ}) = \\dim(\\operatorname{Ker} f) + \\operatorname{rg}(f)$.',
        '**Choisir la bonne dimension** : c\'est celle de l\'espace de départ, ici $5$, et non celle de l\'espace d\'arrivée.',
        '**Calculer** : $\\operatorname{rg}(f) = 5 - 3 = 2$.'
      ]
    } },
  { id: 'lin-noyau', domain: 'lineaire', level: 'L1', label: 'Déterminer les dimensions du noyau et de l\'image', requires: ['lin-rang'], guess: true,
    uses: ['lin-systeme', 'lin-liee', 'lin-produit'],
    sources: [['L1-APP', 2, 'Dimensions du noyau et de l\'image']],
    method: ['L1-APP', 'Déterminer le noyau et l\'image'] },
  { id: 'lin-determinant', domain: 'lineaire', level: 'L2', label: 'Calculer un déterminant 3 × 3', requires: [],
    uses: ['vec-determinant', 'rel-priorites', 'lin-inverse'],
    sources: [['L2-DET', 2, 'Déterminant 3x3']],
    method: ['L2-DET', 'Calculer un déterminant 3x3'] },
  { id: 'lin-caracteristique', domain: 'lineaire', level: 'L2', label: 'Trouver un polynôme caractéristique', requires: ['vec-determinant'],
    uses: ['lit-double', 'lin-determinant', 'lin-produit'],
    sources: [['L2-RED1', 1, 'Polynôme caractéristique d\'une matrice 2x2']],
    reminder: {
      example: 'Trouver le polynôme caractéristique de $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.',
      steps: [
        '**Formule en dimension 2** : $\\chi_A(X) = X^2 - \\operatorname{tr}(A)X + \\det(A)$.',
        '**Calculer** : la trace est $4 + 3 = 7$ et le déterminant est $4 \\times 3 - 1 \\times 2 = 10$.',
        '**Conclure** : $\\chi_A(X) = X^2 - 7X + 10 = (X - 2)(X - 5)$. Les valeurs propres sont $2$ et $5$.'
      ]
    } },
  { id: 'lin-propre', domain: 'lineaire', level: 'L2', label: 'Trouver la valeur propre d\'un vecteur propre', requires: ['rel-priorites'],
    uses: ['lin-produit', 'lin-caracteristique'],
    sources: [['L2-RED1', 2, 'Valeur propre associée à un vecteur propre']],
    reminder: {
      example: 'Soit $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ et $v = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$. Montrer que $v$ est un vecteur propre et trouver sa valeur propre.',
      steps: [
        '**Calculer $Av$** : $Av = \\begin{pmatrix} 4 + 1 \\\\ 2 + 3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 5 \\end{pmatrix}$.',
        '**Comparer à $v$** : $Av = 5v$.',
        '**Conclure** : $v$ n\'est pas nul et $Av = 5v$, donc la valeur propre est $5$. Une seule coordonnée non nulle de $v$ suffit pour la lire.'
      ]
    } },
  { id: 'lin-cayley', domain: 'lineaire', level: 'L2', label: 'Utiliser le théorème de Cayley-Hamilton', requires: ['lin-caracteristique'],
    uses: ['lin-produit', 'pol-division'],
    sources: [['L2-RED2', 2, 'Puissance par Cayley-Hamilton']],
    method: ['L2-RED2', 'Calculer $A^k$ par division euclidienne'] },
  // ------------------------------------------------------------------ Limites, dérivation et développements limités
  { id: 'ana-bornes', domain: 'analyse', level: 'L1', label: 'Déterminer une borne supérieure ou inférieure', requires: ['alg-second-degre'],
    uses: ['alg-inequation', 'alg-trinome', 'fct-inequation'],
    sources: [['L1-REL', 1, 'Bornes d\'un ensemble défini par une inéquation']],
    reminder: {
      example: 'Déterminer les bornes de $A = \\{x \\in \\mathbb{R} \\mid x^2 - 3x - 4 < 0\\}$.',
      steps: [
        '**Racines** : $x^2 - 3x - 4 = (x + 1)(x - 4)$, donc les racines sont $-1$ et $4$.',
        '**Signe** : le trinôme est négatif entre ses racines, donc $A = ]-1 ; 4[$.',
        '**Conclure** : $\\inf A = -1$ et $\\sup A = 4$. Une borne peut ne pas appartenir à l\'ensemble : ici, $A$ n\'a ni minimum ni maximum.'
      ]
    } },
  { id: 'ana-limite-suite', domain: 'analyse', level: 'L1', label: 'Calculer la limite d\'une suite rationnelle', requires: ['sui-limite'],
    uses: ['alg-factoriser', 'fra-egales'],
    sources: [['L1-SUI', 1, 'Limite d\'une suite rationnelle']],
    reminder: {
      example: 'Déterminer la limite de $u_n = \\dfrac{3n^2 - n}{5n^2 + 2}$.',
      steps: [
        '**Factoriser** le haut et le bas par $n^2$ : $u_n = \\dfrac{3 - \\frac{1}{n}}{5 + \\frac{2}{n^2}}$.',
        '**Passer à la limite** : $\\dfrac{1}{n}$ et $\\dfrac{2}{n^2}$ tendent vers $0$.',
        '**Conclure** : la limite est $\\dfrac{3}{5}$, le quotient des coefficients dominants quand les degrés sont égaux.'
      ]
    } },
  { id: 'ana-conjuguee', domain: 'analyse', level: 'L1', label: 'Lever une forme indéterminée avec une racine', requires: [],
    uses: ['alg-identites', 'lit-carres', 'alg-radicaux', 'sui-limite', 'ana-limite-suite'],
    sources: [['L1-SUI', 2, 'Forme indéterminée et quantité conjuguée']],
    reminder: {
      example: 'Déterminer la limite de $u_n = \\sqrt{n^2 + 4n} - n$.',
      steps: [
        '**Quantité conjuguée** : on multiplie en haut et en bas par $\\sqrt{n^2 + 4n} + n$, ce qui donne $u_n = \\dfrac{(n^2 + 4n) - n^2}{\\sqrt{n^2 + 4n} + n} = \\dfrac{4n}{\\sqrt{n^2 + 4n} + n}$.',
        '**Factoriser par $n$** : $u_n = \\dfrac{4}{\\sqrt{1 + \\frac{4}{n}} + 1}$.',
        '**Conclure** : la limite est $\\dfrac{4}{1 + 1} = 2$.'
      ]
    } },
  { id: 'ana-accroissements', domain: 'analyse', level: 'L1', label: 'Appliquer le théorème des accroissements finis', requires: ['der-polynome'],
    uses: ['der-taux', 'fct-image', 'alg-equation'],
    sources: [['L1-CNT', 2, 'Théorème des accroissements finis']],
    reminder: {
      example: 'Soit $f(x) = x^2 - 4x$ sur $[1 ; 5]$. Trouver le réel $c$ du théorème des accroissements finis.',
      steps: [
        '**Théorème** : il existe $c$ dans $]1 ; 5[$ tel que $f\'(c) = \\dfrac{f(5) - f(1)}{5 - 1}$.',
        '**Pente** : $f(5) = 5$ et $f(1) = -3$, donc la pente est $\\dfrac{8}{4} = 2$.',
        '**Résoudre** : $f\'(c) = 2c - 4 = 2$, donc $c = 3$, qui est bien dans $]1 ; 5[$.'
      ]
    } },
  { id: 'ana-reciproques', domain: 'analyse', level: 'L1', label: 'Calculer avec arcsin, arccos et arctan', requires: ['tri-valeurs'], guess: true,
    typed: 'Saisir la valeur exacte. Avec π, écrire par exemple 2π/7 (touche π ou « pi »).',
    uses: ['tri-radian', 'tri-equation'],
    sources: [['L1-CNT', 2, 'Valeurs exactes des fonctions trigonométriques réciproques']],
    reminder: {
      example: 'Calculer $\\arcsin\\left(\\dfrac{1}{2}\\right)$ et $\\arccos\\left(-\\dfrac{1}{2}\\right)$.',
      steps: [
        '**Traduire** : $\\arcsin(a)$ est l\'angle de $\\left[-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$ dont le sinus est $a$. Pour $\\arccos$, l\'angle est dans $[0 ; \\pi]$.',
        '**Calculer** : $\\sin\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{1}{2}$, donc $\\arcsin\\left(\\dfrac{1}{2}\\right) = \\dfrac{\\pi}{6}$. De même, $\\arccos\\left(-\\dfrac{1}{2}\\right) = \\dfrac{2\\pi}{3}$.',
        '**Pour $\\arctan$** : l\'angle est dans $\\left]-\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right[$. Par exemple, $\\arctan(1) = \\dfrac{\\pi}{4}$.'
      ]
    } },
  { id: 'ana-usuels', domain: 'analyse', level: 'L1', label: 'Connaître les développements limités usuels', requires: [],
    uses: ['der-polynome', 'der-seconde', 'fra-produit', 'exp-derivee', 'tri-derivee'],
    sources: [['L1-TAY', 1, 'Développement limité usuel en 0']],
    reminder: {
      example: 'Donner le développement limité à l\'ordre $3$ en $0$ de $e^x$, $\\ln(1 + x)$ et $\\dfrac{1}{1 - x}$.',
      steps: [
        '**Exponentielle** : $e^x = 1 + x + \\dfrac{x^2}{2} + \\dfrac{x^3}{6} + o(x^3)$, avec des factorielles en bas.',
        '**Logarithme** : $\\ln(1 + x) = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} + o(x^3)$, avec des signes alternés. Géométrique : $\\dfrac{1}{1 - x} = 1 + x + x^2 + x^3 + o(x^3)$.',
        '**Sinus et cosinus** : $\\sin x = x - \\dfrac{x^3}{6} + o(x^3)$ est impair, $\\cos x = 1 - \\dfrac{x^2}{2} + o(x^3)$ est pair.'
      ]
    } },
  { id: 'ana-produit', domain: 'analyse', level: 'L1', label: 'Multiplier des développements limités', requires: [],
    uses: ['ana-usuels', 'lit-double', 'fra-enchainer'],
    sources: [['L1-TAY', 2, 'Produit de développements limités']],
    reminder: {
      example: 'Donner le développement limité à l\'ordre $2$ en $0$ de $(1 + 2x)e^{x}$.',
      steps: [
        '**Développer chaque facteur** à l\'ordre $2$ : $e^x = 1 + x + \\dfrac{x^2}{2} + o(x^2)$.',
        '**Multiplier** en ne gardant que les termes de degré au plus $2$ : $1 + x + \\dfrac{x^2}{2} + 2x + 2x^2$.',
        '**Conclure** : $(1 + 2x)e^x = 1 + 3x + \\dfrac{5}{2}x^2 + o(x^2)$.'
      ]
    } },
  { id: 'ana-partielle', domain: 'analyse', level: 'L2', label: 'Calculer des dérivées partielles', requires: ['der-polynome'],
    uses: ['fct-image', 'lit-valeur', 'der-seconde'],
    sources: [['L2-CAL', 1, 'Dérivée partielle croisée']],
    reminder: {
      example: 'Soit $f(x, y) = x^2y^3 + 4xy$. Calculer $\\dfrac{\\partial^2 f}{\\partial x \\partial y}(1, 2)$.',
      steps: [
        '**Dériver par rapport à $y$** en traitant $x$ comme une constante : $\\dfrac{\\partial f}{\\partial y} = 3x^2y^2 + 4x$.',
        '**Dériver le résultat par rapport à $x$** : $\\dfrac{\\partial^2 f}{\\partial x \\partial y} = 6xy^2 + 4$.',
        '**Remplacer** : $6 \\times 1 \\times 4 + 4 = 28$. L\'ordre des deux dérivations ne change pas le résultat ici (théorème de Schwarz).'
      ]
    } },
  { id: 'ana-jacobienne', domain: 'analyse', level: 'L2', label: 'Écrire une matrice jacobienne', requires: ['der-polynome'],
    uses: ['ana-partielle', 'lin-produit'],
    sources: [['L2-CAL', 1, 'Matrice jacobienne']],
    reminder: {
      example: 'Soit $F(x, y) = (x^2 + y, \\ 3xy)$. Écrire sa matrice jacobienne au point $(1, 2)$.',
      steps: [
        '**Disposition** : une ligne par composante de $F$, une colonne par variable.',
        '**Dériver** : $J_F(x, y) = \\begin{pmatrix} 2x & 1 \\\\ 3y & 3x \\end{pmatrix}$.',
        '**Remplacer** : $J_F(1, 2) = \\begin{pmatrix} 2 & 1 \\\\ 6 & 3 \\end{pmatrix}$.'
      ]
    } },
  // ------------------------------------------------------------------ Intégrales, séries et équations différentielles
  { id: 'cal-polynome', domain: 'calcul', level: 'L1', label: 'Calculer l\'intégrale d\'un polynôme', requires: ['int-calcul'],
    uses: ['fra-enchainer', 'rel-priorites'],
    sources: [['L1-INT', 1, 'Intégrale d\'un polynôme']],
    reminder: {
      example: 'Calculer $\\displaystyle\\int_{-1}^{2} (3x^2 - 2)\\,\\mathrm{d}x$.',
      steps: [
        '**Primitive** : $F(x) = x^3 - 2x$.',
        '**Bornes** : $F(2) = 8 - 4 = 4$ et $F(-1) = -1 + 2 = 1$.',
        '**Conclure** : l\'intégrale vaut $F(2) - F(-1) = 4 - 1 = 3$.'
      ]
    } },
  { id: 'cal-parties', domain: 'calcul', level: 'L1', label: 'Intégrer par parties', requires: [],
    uses: ['int-primitive', 'int-exponentielle', 'der-produit', 'tri-derivee'],
    sources: [['L1-INT', 2, 'Intégration par parties']],
    method: ['L1-INT', 'Intégration par parties'] },
  { id: 'cal-chasles', domain: 'calcul', level: 'L1', label: 'Intégrer une valeur absolue', requires: ['int-calcul'],
    uses: ['alg-valeur-absolue', 'int-primitive'],
    sources: [['L1-INT', 2, 'Intégrale d\'une valeur absolue (Chasles)']],
    reminder: {
      example: 'Calculer $\\displaystyle\\int_{0}^{5} |x - 2|\\,\\mathrm{d}x$.',
      steps: [
        '**Repérer le changement de signe** : $x - 2$ s\'annule en $2$. On a $|x - 2| = 2 - x$ avant $2$ et $|x - 2| = x - 2$ après.',
        '**Relation de Chasles** : on coupe l\'intégrale en $2$. La première partie vaut $\\displaystyle\\int_0^2 (2 - x)\\,\\mathrm{d}x = 2$.',
        '**Additionner** : la seconde partie vaut $\\displaystyle\\int_2^5 (x - 2)\\,\\mathrm{d}x = \\dfrac{9}{2}$, donc le total est $\\dfrac{13}{2}$.'
      ]
    } },
  { id: 'cal-geometrique', domain: 'calcul', level: 'L2', label: 'Calculer la somme d\'une série géométrique', requires: [],
    uses: ['sui-geometrique', 'sui-limite-geometrique', 'fra-quotient'],
    sources: [['L2-SER', 1, 'Somme d\'une série géométrique']],
    reminder: {
      example: 'Calculer $\\displaystyle\\sum_{n=2}^{+\\infty} \\left(\\dfrac{1}{3}\\right)^n$.',
      steps: [
        '**Convergence** : la raison $q = \\dfrac{1}{3}$ vérifie $|q| < 1$.',
        '**Formule** : $\\displaystyle\\sum_{n=p}^{+\\infty} q^n = \\dfrac{q^p}{1 - q}$, c\'est-à-dire le premier terme divisé par $1 - q$.',
        '**Calculer** : $\\dfrac{1/9}{2/3} = \\dfrac{1}{9} \\times \\dfrac{3}{2} = \\dfrac{1}{6}$. Attention au premier rang, qui n\'est pas toujours $0$.'
      ]
    } },
  { id: 'cal-alembert', domain: 'calcul', level: 'L2', label: 'Appliquer la règle de d\'Alembert', requires: [], guess: true,
    uses: ['ana-limite-suite', 'alg-puissances', 'sui-geometrique', 'fra-quotient'],
    sources: [['L2-SER', 1, 'Règle de d\'Alembert']],
    method: ['L2-SER', 'Appliquer la règle de d\'Alembert'] },
  { id: 'cal-impropre', domain: 'calcul', level: 'L2', label: 'Calculer une intégrale impropre', requires: [],
    uses: ['int-calcul', 'int-limite', 'int-primitive'],
    sources: [['L2-ING', 1, 'Intégrale impropre d\'une puissance']],
    reminder: {
      example: 'Calculer $\\displaystyle\\int_{0}^{+\\infty} \\dfrac{\\mathrm{d}x}{(x + 3)^2}$.',
      steps: [
        '**Borne finie d\'abord** : on intègre de $0$ à $A$. Une primitive est $-\\dfrac{1}{x + 3}$.',
        '**Calculer** : l\'intégrale de $0$ à $A$ vaut $-\\dfrac{1}{A + 3} + \\dfrac{1}{3}$.',
        '**Passer à la limite** : quand $A$ tend vers $+\\infty$, on obtient $\\dfrac{1}{3}$. La limite est finie, donc l\'intégrale converge.'
      ]
    } },
  { id: 'cal-equadiff', domain: 'calcul', level: 'L2', label: 'Résoudre une équation différentielle d\'ordre 1', requires: ['int-equadiff'],
    uses: ['int-exponentielle', 'lit-equation'],
    sources: [['L2-EDO', 1, 'Problème de Cauchy d\'ordre 1 à second membre constant']],
    reminder: {
      example: 'Résoudre $y\' + 3y = 6$ avec $y(0) = 5$.',
      steps: [
        '**Solution particulière constante** : $3D = 6$, donc $D = 2$.',
        '**Solution générale** : $y(t) = Ce^{-3t} + 2$.',
        '**Condition initiale** : $y(0) = C + 2 = 5$, donc $C = 3$ et $y(t) = 3e^{-3t} + 2$.'
      ]
    } },
  { id: 'cal-ordre-deux', domain: 'calcul', level: 'L2', label: 'Résoudre une équation différentielle d\'ordre 2', requires: ['alg-second-degre'],
    uses: ['cal-equadiff', 'lin-systeme', 'exp-derivee'],
    sources: [['L2-EDO', 2, 'Problème de Cauchy d\'ordre 2']],
    reminder: {
      example: 'Résoudre $y\'\' - 5y\' + 6y = 0$ avec $y(0) = 1$ et $y\'(0) = 4$.',
      steps: [
        '**Équation caractéristique** : $r^2 - 5r + 6 = 0$ a pour racines $2$ et $3$.',
        '**Solution générale** : $y(t) = C_1e^{2t} + C_2e^{3t}$, d\'où $y\'(t) = 2C_1e^{2t} + 3C_2e^{3t}$.',
        '**Conditions initiales** : $C_1 + C_2 = 1$ et $2C_1 + 3C_2 = 4$, donc $C_2 = 2$ et $C_1 = -1$.'
      ]
    } },
  { id: 'cal-double', domain: 'calcul', level: 'L2', label: 'Calculer une intégrale double', requires: ['int-calcul'],
    uses: ['cal-polynome', 'ana-partielle', 'fra-produit'],
    sources: [['L2-MUL', 1, 'Théorème de Fubini sur un rectangle']],
    reminder: {
      example: 'Calculer $\\displaystyle\\iint_{[0 ; 2] \\times [0 ; 3]} x^2\\,\\mathrm{d}x\\,\\mathrm{d}y$.',
      steps: [
        '**Fubini** : sur un rectangle, on intègre par rapport à une variable, puis par rapport à l\'autre.',
        '**Par rapport à $x$** : $\\displaystyle\\int_0^2 x^2\\,\\mathrm{d}x = \\dfrac{8}{3}$.',
        '**Par rapport à $y$** : $\\dfrac{8}{3}$ ne dépend pas de $y$, donc l\'intégrale vaut $3 \\times \\dfrac{8}{3} = 8$.'
      ]
    } },
  // ------------------------------------------------------------------ Complexes et polynômes
  { id: 'pol-puissance', domain: 'polynomes', level: 'L1', label: 'Calculer une puissance d\'un complexe', requires: ['lit-double'],
    uses: ['exr-produit', 'exr-exponentielle', 'alg-identites'],
    sources: [['L1-CMP', 1, 'Forme algébrique d\'une puissance']],
    reminder: {
      example: 'Donner la forme algébrique de $(1 + i)^4$.',
      steps: [
        '**Commencer par le carré** : $(1 + i)^2 = 1 + 2i + i^2 = 2i$.',
        '**Élever au carré** : $(1 + i)^4 = (2i)^2 = 4i^2 = -4$.',
        '**Autre méthode** : pour un grand exposant, on passe par la forme exponentielle : $1 + i = \\sqrt{2}e^{i\\pi/4}$, donc $(1 + i)^4 = 4e^{i\\pi} = -4$.'
      ]
    } },
  { id: 'pol-racines', domain: 'polynomes', level: 'L1', label: 'Trouver les racines carrées d\'un complexe', requires: [],
    uses: ['exr-module', 'lin-systeme', 'alg-carre', 'rel-racine'],
    sources: [['L1-CMP', 1, 'Racines carrées d\'un nombre complexe']],
    reminder: {
      example: 'Trouver les racines carrées de $Z = 3 + 4i$.',
      steps: [
        '**Poser** $z = a + ib$ avec $z^2 = Z$. Alors $a^2 - b^2 = 3$, $2ab = 4$ et $a^2 + b^2 = |Z| = 5$.',
        '**Additionner** la première et la troisième égalité : $2a^2 = 8$, donc $a = \\pm 2$. De même, $2b^2 = 2$, donc $b = \\pm 1$.',
        '**Choisir les signes** : $2ab = 4 > 0$, donc $a$ et $b$ ont le même signe. Les racines sont $2 + i$ et $-2 - i$.'
      ]
    } },
  { id: 'pol-division', domain: 'polynomes', level: 'L1', label: 'Diviser deux polynômes', requires: [],
    uses: ['lit-double', 'lit-reduire-signes', 'dec-euclide'],
    sources: [['L1-CMP', 2, 'Division euclidienne de polynômes']],
    reminder: {
      example: 'Diviser $A = X^3 + 2X^2 - 1$ par $B = X^2 + 1$.',
      steps: [
        '**Premier terme** : $X^3 \\div X^2 = X$. On calcule $A - X(X^2 + 1) = 2X^2 - X - 1$.',
        '**Terme suivant** : $2X^2 \\div X^2 = 2$. On calcule $2X^2 - X - 1 - 2(X^2 + 1) = -X - 3$.',
        '**S\'arrêter** quand le degré du reste est plus petit que celui de $B$ : le quotient est $X + 2$ et le reste est $-X - 3$.'
      ]
    } },
  { id: 'pol-factoriser', domain: 'polynomes', level: 'L1', label: 'Factoriser un polynôme de degré 3', requires: ['alg-second-degre'],
    uses: ['pol-division', 'alg-trinome'],
    sources: [['L1-CMP', 2, 'Factorisation d\'un polynôme de degré 3 scindé']],
    reminder: {
      example: 'Factoriser $P(X) = X^3 - 2X^2 - 5X + 6$ sachant que $1$ est racine.',
      steps: [
        '**Utiliser la racine** : $P(1) = 0$, donc $P(X) = (X - 1)(X^2 + bX + c)$.',
        '**Identifier** : le terme constant donne $-c = 6$, donc $c = -6$ ; le terme en $X^2$ donne $b - 1 = -2$, donc $b = -1$.',
        '**Finir** : $X^2 - X - 6 = (X - 3)(X + 2)$, donc $P(X) = (X - 1)(X - 3)(X + 2)$.'
      ]
    } },
  // ------------------------------------------------------------------ Géométrie et espaces euclidiens
  { id: 'euc-distance', domain: 'euclidien', level: 'L1', label: 'Calculer la distance d\'un point à une droite', requires: ['rel-priorites'],
    uses: ['vec-droite', 'vec-distance', 'rel-racine', 'sca-normal'],
    sources: [['L1-GEO', 1, 'Distance d\'un point à une droite']],
    reminder: {
      example: 'Calculer la distance du point $M(1 ; 2)$ à la droite d\'équation $3x + 4y - 1 = 0$.',
      steps: [
        '**Formule** : $d = \\dfrac{|ax_M + by_M + c|}{\\sqrt{a^2 + b^2}}$.',
        '**Numérateur** : $|3 + 8 - 1| = 10$. **Dénominateur** : $\\sqrt{9 + 16} = 5$.',
        '**Conclure** : la distance est $\\dfrac{10}{5} = 2$. La valeur absolue garantit un résultat positif ou nul.'
      ]
    } },
  { id: 'euc-cercle', domain: 'euclidien', level: 'L1', label: 'Trouver le centre et le rayon d\'un cercle', requires: ['alg-identites'],
    uses: ['vec-distance', 'rel-racine', 'alg-trinome'],
    sources: [['L1-GEO', 2, 'Cercle donné par une équation cartésienne']],
    reminder: {
      example: 'Trouver le centre et le rayon du cercle d\'équation $x^2 + y^2 - 6x + 2y - 6 = 0$.',
      steps: [
        '**Compléter les carrés** : $x^2 - 6x = (x - 3)^2 - 9$ et $y^2 + 2y = (y + 1)^2 - 1$.',
        '**Réécrire** : $(x - 3)^2 + (y + 1)^2 = 6 + 9 + 1 = 16$.',
        '**Lire** : le centre est $(3 ; -1)$ et le rayon est $\\sqrt{16} = 4$. Les signes du centre sont opposés à ceux des parenthèses.'
      ]
    } },
  { id: 'euc-barycentre', domain: 'euclidien', level: 'L1', label: 'Calculer les coordonnées d\'un barycentre', requires: [],
    uses: ['vec-milieu', 'sto-moyenne', 'vec-combinaison', 'fra-enchainer'],
    sources: [['L1-GEO', 2, 'Barycentre de deux points pondérés']],
    reminder: {
      example: 'Calculer les coordonnées du barycentre de $(A, 1)$ et $(B, 3)$ avec $A(2 ; 5)$ et $B(6 ; -3)$.',
      steps: [
        '**Condition** : la somme des coefficients, $1 + 3 = 4$, n\'est pas nulle.',
        '**Moyenne pondérée** : $x = \\dfrac{1 \\times 2 + 3 \\times 6}{4} = 5$ et $y = \\dfrac{1 \\times 5 + 3 \\times (-3)}{4} = -1$.',
        '**Conclure** : le barycentre est $(5 ; -1)$. Il est plus proche de $B$, qui a le plus grand coefficient.'
      ]
    } },
  { id: 'euc-projection', domain: 'euclidien', level: 'L2', label: 'Projeter orthogonalement sur une droite', requires: ['sca-espace-produit'],
    uses: ['vec-combinaison', 'fra-egales', 'lin-base'],
    sources: [['L2-PRE', 2, 'Projection orthogonale sur une droite']],
    reminder: {
      example: 'Projeter $x = (3, 1, 2)$ sur la droite dirigée par $u = (1, 1, 0)$.',
      steps: [
        '**Formule** : $p(x) = \\dfrac{\\langle x, u \\rangle}{\\|u\\|^2}u$.',
        '**Calculer** : $\\langle x, u \\rangle = 3 + 1 + 0 = 4$ et $\\|u\\|^2 = 1 + 1 = 2$.',
        '**Conclure** : $p(x) = 2u = (2, 2, 0)$. On vérifie que $x - p(x) = (1, -1, 2)$ est orthogonal à $u$.'
      ]
    } },
  { id: 'euc-quadratique', domain: 'euclidien', level: 'L2', label: 'Écrire la matrice d\'une forme quadratique', requires: [],
    uses: ['lin-produit', 'lit-double', 'alg-identites'],
    sources: [['L2-SYM', 1, 'Matrice d\'une forme quadratique']],
    reminder: {
      example: 'Écrire la matrice symétrique de $q(x, y) = 3x^2 + 8xy - y^2$.',
      steps: [
        '**Diagonale** : les coefficients des carrés, $3$ et $-1$.',
        '**Hors diagonale** : la moitié du coefficient de $xy$, soit $4$, écrite deux fois.',
        '**Conclure** : $S = \\begin{pmatrix} 3 & 4 \\\\ 4 & -1 \\end{pmatrix}$. En développant, les deux $4$ redonnent bien $8xy$.'
      ]
    } },
  { id: 'euc-gauss', domain: 'euclidien', level: 'L2', label: 'Réduire une forme quadratique', requires: [],
    uses: ['alg-identites', 'alg-factoriser', 'fra-enchainer', 'euc-quadratique'],
    sources: [['L2-SYM', 2, 'Réduction de Gauss d\'une forme quadratique']],
    method: ['L2-SYM', 'Réduire une forme quadratique par la méthode de Gauss'] },
  // ------------------------------------------------------------------ Dénombrement et probabilités
  { id: 'prb-parties', domain: 'denombrement', level: 'L1', label: 'Compter des parties d\'un ensemble', requires: ['sto-combinaisons'], calc: true,
    uses: ['prb-listes', 'fra-egales'],
    sources: [['L1-LOG', 2, 'Choix d\'un comité (combinaisons)', 'Nombre de parties à p éléments']],
    reminder: {
      example: 'Combien un ensemble à $8$ éléments a-t-il de parties à $3$ éléments ?',
      steps: [
        '**Reconnaître** : dans une partie, l\'ordre ne compte pas et il n\'y a pas de répétition.',
        '**Formule** : $\\dbinom{n}{p} = \\dfrac{n!}{p!(n - p)!}$.',
        '**Calculer** : $\\dbinom{8}{3} = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$. En tout, l\'ensemble a $2^8 = 256$ parties.'
      ]
    } },
  { id: 'prb-listes', domain: 'denombrement', level: 'L1', label: 'Compter des listes et des applications', requires: [], calc: true,
    uses: ['sto-listes', 'alg-puissances'],
    sources: [['L1-LOG', 2, 'Nombre de listes avec répétitions', 'Nombre d\'applications entre ensembles finis']],
    reminder: {
      example: 'Combien existe-t-il d\'applications d\'un ensemble $E$ à $3$ éléments dans un ensemble $F$ à $4$ éléments ?',
      steps: [
        '**Traduire** : chaque élément de $E$ choisit son image parmi les $4$ éléments de $F$, sans contrainte.',
        '**Multiplier** : $4 \\times 4 \\times 4 = 4^3 = 64$.',
        '**À retenir** : c\'est $|F|^{|E|}$, comme pour les listes avec répétition. Le nombre de choix est en bas, le nombre d\'étapes en exposant.'
      ]
    } },
  { id: 'prb-arrangements', domain: 'denombrement', level: 'L1', label: 'Compter des arrangements et des injections', requires: [], calc: true,
    uses: ['sto-listes', 'sto-combinaisons', 'prb-listes'],
    sources: [['L1-LOG', 2, 'Listes sans répétition (arrangements)', 'Nombre d\'injections entre ensembles finis']],
    reminder: {
      example: 'Combien de mots de $3$ lettres distinctes peut-on former avec $6$ lettres ?',
      steps: [
        '**Reconnaître** : l\'ordre compte et les répétitions sont interdites.',
        '**Un choix de moins à chaque étape** : $6 \\times 5 \\times 4 = 120$.',
        '**À retenir** : il y a $\\dfrac{n!}{(n - p)!}$ arrangements de $p$ éléments parmi $n$. Une injection est aussi un choix ordonné d\'images distinctes.'
      ]
    } },
  { id: 'prb-geometrique', domain: 'denombrement', level: 'L2', label: 'Utiliser une loi géométrique', requires: [], calc: true,
    uses: ['sto-binomiale', 'sto-arbre', 'fra-produit', 'alg-puissances'],
    sources: [['L2-PRB', 1, 'Probabilité pour une loi géométrique']],
    reminder: {
      example: 'On lance un dé jusqu\'au premier $6$. Quelle est la probabilité de l\'obtenir au troisième lancer ?',
      steps: [
        '**Formule** : $P(X = k) = (1 - p)^{k - 1}p$, soit $k - 1$ échecs puis un succès.',
        '**Ici** $p = \\dfrac{1}{6}$ et $k = 3$.',
        '**Calculer** : $\\left(\\dfrac{5}{6}\\right)^2 \\times \\dfrac{1}{6} = \\dfrac{25}{216}$.'
      ]
    } },
  { id: 'prb-binomiale', domain: 'denombrement', level: 'L2', label: 'Calculer l\'espérance ou la variance d\'une loi binomiale', requires: [], calc: true,
    uses: ['sto-binomiale', 'sto-esperance', 'sto-variance', 'dec-produit'],
    sources: [['L2-PRB', 2, 'Loi binomiale : espérance et variance']],
    reminder: {
      example: '$X$ suit la loi binomiale $\\mathcal{B}(50, 0{,}4)$. Calculer $E(X)$ et $V(X)$.',
      steps: [
        '**Espérance** : $E(X) = np = 50 \\times 0{,}4 = 20$.',
        '**Variance** : $V(X) = np(1 - p) = 50 \\times 0{,}4 \\times 0{,}6 = 12$.',
        '**Vérifier** : la variance est toujours inférieure ou égale à l\'espérance pour cette loi.'
      ]
    } },
  { id: 'prb-poisson', domain: 'denombrement', level: 'L2', label: 'Calculer la variance d\'une combinaison', requires: [],
    uses: ['sto-variance', 'sto-affine', 'rel-carres'],
    sources: [['L2-PRB', 2, 'Variance d\'une combinaison de variables de Poisson']],
    reminder: {
      example: '$X$ et $Y$ sont indépendantes et suivent les lois de Poisson de paramètres $2$ et $5$. Calculer $V(3X - Y + 1)$.',
      steps: [
        '**Loi de Poisson** : la variance est égale au paramètre, donc $V(X) = 2$ et $V(Y) = 5$.',
        '**Indépendance** : $V(aX + bY + c) = a^2V(X) + b^2V(Y)$. Les coefficients sont au carré, donc on additionne toujours.',
        '**Calculer** : $9 \\times 2 + 1 \\times 5 = 23$.'
      ]
    } }
);
