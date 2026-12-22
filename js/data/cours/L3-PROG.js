/**
 * Cours L3-PROG : programmation linéaire. Format : README, « Cours du supérieur ». Contenu original.
 * Un seul exemple sert de fil rouge : max 3x1 + 2x2 sous x1 + 2x2 <= 4 et 2x1 + x2 <= 5.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-PROG'] = {
    title: 'Programmation linéaire, algorithme du Simplexe et dualité',
    domain: 'Optimisation',
    intro: r`Une usine a des machines disponibles un certain nombre d'heures. Que doit-elle fabriquer pour gagner le plus possible ? Un avion transporte plusieurs types de marchandises. Comment le remplir ? **Programmer**, ici, veut dire *planifier*.

Quand le gain et les contraintes s'écrivent avec des expressions du premier degré, on parle de **programmation linéaire**. L'idée géométrique est simple : la meilleure solution se trouve dans un **coin** du domaine. L'algorithme du simplexe va de coin en coin, en améliorant le résultat à chaque étape.`,
    prerequis: [
      { id: 'L1-MAT', pour: 'systèmes linéaires et produits de matrices' },
      { id: 'L1-EV1', pour: 'familles libres et bases' },
      { id: 'L1-CNT', pour: 'fonctions convexes (dernière partie)' },
      { id: 'L2-CAL', pour: 'gradient (dernière partie)' }
    ],
    objectives: [
      r`Modéliser un problème concret par un programme linéaire et le résoudre graphiquement.`,
      r`Écrire un programme sous forme standard et reconnaître une solution de base admissible.`,
      r`Énoncer le théorème fondamental : s'il existe un optimum, un sommet est optimal.`,
      r`Dérouler l'algorithme du simplexe et détecter un problème non borné.`,
      r`Écrire le dual d'un programme linéaire et démontrer la dualité faible.`,
      r`Prouver qu'une solution est optimale avec les écarts complémentaires.`,
      r`Énoncer et utiliser les conditions de Karush-Kuhn-Tucker.`
    ],
    keyPoints: [
      {
        title: r`1. Un problème concret, résolu sur un dessin`,
        content: r`Un atelier fabrique deux produits. Le premier rapporte $3$ (en milliers d'euros) par lot, le second rapporte $2$. Chaque lot occupe deux machines.

| | Produit 1 | Produit 2 | Heures disponibles |
|:---|:---|:---|:---|
| Machine A | $1$ h | $2$ h | $4$ h |
| Machine B | $2$ h | $1$ h | $5$ h |

On note $x_1$ et $x_2$ les nombres de lots fabriqués, qui peuvent être fractionnaires.

:::exemple Le programme linéaire correspondant
On cherche à maximiser $Z = 3x_1 + 2x_2$ sous les contraintes
$$\begin{cases} x_1 + 2x_2 \le 4 \\ 2x_1 + x_2 \le 5 \\ x_1 \ge 0, \; x_2 \ge 0 \end{cases}$$
:::

:::definition Vocabulaire
• La fonction $Z$ à optimiser est la **fonction objectif**.
• Un point qui vérifie toutes les contraintes est **admissible**. L'ensemble de ces points est le **domaine admissible**.
• Un point admissible qui donne la meilleure valeur de $Z$ est une **solution optimale**.
:::

Dans le plan, le domaine est un polygone. Les points où $Z$ a une valeur donnée forment une droite, appelée **droite de niveau**. Quand $Z$ change, ces droites restent parallèles.

<svg class="geo-svg-figure" viewBox="0 0 420 250" width="420" height="250" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Domaine admissible : polygone de sommets (0 ; 0), (2,5 ; 0), (2 ; 1) et (0 ; 2). Les droites de niveau de Z = 3 x1 + 2 x2 sont parallèles. La dernière qui touche le polygone correspond à Z = 8 et passe par le sommet (2 ; 1)." xmlns="http://www.w3.org/2000/svg"><path d="M48.6 202.4 L217.6 202.4 L183.8 134.9 L48.6 67.4 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.13" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="25" y1="202.4" x2="400" y2="202.4" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="48.6" y1="226" x2="48.6" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="396" y="194.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">x</text><text x="397" y="198.4" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)">1</text><text x="26.6" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">x</text><text x="34.6" y="24" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)">2</text><line x1="183.8" y1="134.9" x2="318.9" y2="202.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-dasharray="3 4"/><line x1="183.8" y1="134.9" x2="123" y2="13.4" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.1" stroke-dasharray="3 4"/><line x1="48.6" y1="101.1" x2="116.2" y2="202.4" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="59.9" y1="16.8" x2="183.8" y2="202.4" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="105" y1="16.8" x2="228.8" y2="202.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="172.5" y1="16.8" x2="296.4" y2="202.4" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="6 4"/><circle cx="183.8" cy="134.9" r="5.5" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="194.8" y="130.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">(2 ; 1)</text><text x="110.2" y="220.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle">Z = 3</text><text x="179.8" y="220.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)" text-anchor="middle">Z = 6</text><text x="231.1" y="220.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-weight="700">Z = 8</text><text x="298.6" y="220.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="middle">Z = 11</text><text x="134.5" y="183.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">domaine</text></svg>

On fait glisser la droite de niveau dans le sens où $Z$ augmente. La **dernière** position qui touche le domaine donne l'optimum : ici, le sommet $(2 ; 1)$, avec $Z = 8$.

:::idee
Le dernier contact se fait toujours en un **sommet**, ou le long d'un côté entier, qui contient lui-même des sommets. Il suffit donc de comparer les sommets.
:::

:::attention Trois cas particuliers
• Le domaine peut être **vide** : le problème est **irréalisable**.
• $Z$ peut augmenter sans limite sur le domaine : le problème est **non borné**.
• Il peut y avoir **plusieurs** solutions optimales, si un côté est parallèle aux droites de niveau.
:::

:::question Avec les mêmes contraintes, on veut maximiser $Z = 2x_1 + 4x_2$. Quelles sont les solutions optimales ?
Aux sommets $(0 ; 0)$, $(2{,}5 ; 0)$, $(2 ; 1)$ et $(0 ; 2)$, $Z$ vaut $0$, $5$, $8$ et $8$. Les droites de niveau sont parallèles au côté $x_1 + 2x_2 = 4$ : **tous** les points du segment joignant $(2 ; 1)$ et $(0 ; 2)$ sont optimaux.
:::`
      },
      {
        title: r`2. La forme standard : transformer les inégalités en égalités`,
        content: r`Un dessin suffit pour deux variables. Pour en traiter des centaines, on passe au calcul matriciel. On note $\,{}^tM$ la transposée d'une matrice $M$. Une inégalité entre vecteurs s'entend **coordonnée par coordonnée**.

:::definition Forme standard
$$\max \;{}^tc\,x \quad \text{sous} \quad Ax = b, \;\; x \ge 0,$$
où $A \in \mathcal{M}_{m,n}(\mathbb{R})$ est de rang $m$.
:::

:::methode Passer en forme standard
• **Contrainte $\le$** : on ajoute une **variable d'écart** $s \ge 0$. Elle mesure ce qui reste disponible.
• **Contrainte $\ge$** : on retranche une variable d'écart $s \ge 0$.
• **Variable $x_j$ de signe quelconque** : on écrit $x_j = x_j^+ - x_j^-$ avec $x_j^+ \ge 0$ et $x_j^- \ge 0$.
• **Minimiser** $\,{}^tc\,x$ : on maximise $-\,{}^tc\,x$, puis on change le signe du résultat.
:::

:::exemple L'atelier
$$\begin{cases} x_1 + 2x_2 + s_1 = 4 \\ 2x_1 + x_2 + s_2 = 5 \end{cases} \quad x_1, x_2, s_1, s_2 \ge 0.$$
Ici $s_1$ est le nombre d'heures libres sur la machine A, et $s_2$ sur la machine B. Au point $(1 ; 1)$ : $s_1 = 1$ et $s_2 = 2$.
:::

:::question Mettre sous forme standard : minimiser $x_1 - x_2$ sous $x_1 + x_2 \ge 3$, avec $x_1 \ge 0$ et $x_2$ de signe quelconque.
On écrit $x_2 = u - v$ avec $u, v \ge 0$. On maximise $-x_1 + u - v$ sous $x_1 + u - v - s = 3$ et $x_1, u, v, s \ge 0$.
:::`
      },
      {
        title: r`3. Les sommets, vus par le calcul`,
        content: r`:::definition Polyèdre et sommet
Un **polyèdre** est l'ensemble des solutions d'un nombre fini d'inégalités linéaires larges. Il est convexe et fermé.

Un point $x$ d'un polyèdre $P$ est un **sommet** s'il n'est le milieu d'aucun segment $[y ; z]$ contenu dans $P$ avec $y \neq z$.
:::

:::idee
Dans l'exemple, chaque sommet est obtenu en annulant **deux** des quatre variables $x_1, x_2, s_1, s_2$. Les deux autres se calculent alors avec les deux équations.
:::

:::definition Solution de base
On choisit $m$ colonnes de $A$ qui forment une matrice **inversible** $A_B$. L'ensemble $B$ de leurs indices est une **base**, et $N$ désigne les autres indices.

La **solution de base** associée est $x_N = 0$, $x_B = A_B^{-1}b$. Elle est **admissible** si $x_B \ge 0$. On écrit SBA pour « solution de base admissible ».
:::

:::exemple Toutes les bases de l'atelier

| Variables annulées | Solution de base $(x_1 ; x_2 ; s_1 ; s_2)$ | Admissible ? |
|:---|:---|:---|
| $x_1, x_2$ | $(0 ; 0 ; 4 ; 5)$ | oui |
| $x_2, s_2$ | $(2{,}5 ; 0 ; 1{,}5 ; 0)$ | oui |
| $s_1, s_2$ | $(2 ; 1 ; 0 ; 0)$ | oui |
| $x_1, s_1$ | $(0 ; 2 ; 0 ; 3)$ | oui |
| $x_2, s_1$ | $(4 ; 0 ; 0 ; -3)$ | non |
| $x_1, s_2$ | $(0 ; 5 ; -6 ; 0)$ | non |

Les quatre SBA sont exactement les quatre sommets du polygone.
:::

:::theoreme Sommets et bases
Les sommets de $\{x \mid Ax = b, \; x \ge 0\}$ sont exactement les solutions de base admissibles. Il y en a au plus $\binom{n}{m}$.
:::

:::demonstration
1. **Une SBA est un sommet.** Soit $x$ une SBA, milieu de $y$ et $z$ admissibles. Pour $j \in N$, $0 = x_j = \frac{y_j + z_j}{2}$ avec $y_j, z_j \ge 0$, donc $y_j = z_j = 0$. Alors $A_By_B = b = A_Bz_B$, donc $y_B = z_B$ et $y = z$.
2. **Un sommet est une SBA.** Soit $x$ un sommet et $J = \{j \mid x_j > 0\}$. Supposons les colonnes de $A$ d'indices dans $J$ liées : il existe $d \neq 0$, nul hors de $J$, tel que $Ad = 0$.
3. Pour $\varepsilon > 0$ assez petit, $x + \varepsilon d$ et $x - \varepsilon d$ sont admissibles, et $x$ est leur milieu : c'est impossible.
4. Ces colonnes sont donc libres. On les complète en une base $B$ de $m$ colonnes, car $A$ est de rang $m$. Alors $x$ est la solution de base associée.
:::

:::theoreme Théorème fondamental de la programmation linéaire
Pour un programme sous forme standard :
• si le domaine est non vide, il a au moins un sommet ;
• si une solution optimale existe, alors **un sommet est optimal** ;
• si le domaine est non vide et si l'objectif est majoré sur ce domaine, une solution optimale existe.
:::

:::demonstration du deuxième point
1. Parmi les solutions optimales, on en choisit une, $x$, qui a le moins possible de coordonnées non nulles. On garde les notations $J$ et $d$ de la preuve précédente.
2. Si les colonnes d'indices dans $J$ étaient liées, $x \pm \varepsilon d$ seraient admissibles pour $\varepsilon$ petit. Comme $x$ est optimale, $\,{}^tc\,d = 0$ : l'objectif ne change pas dans la direction $d$.
3. On avance dans la direction $d$ ou $-d$ jusqu'à annuler une coordonnée de plus. On obtient une solution optimale avec moins de coordonnées non nulles : c'est exclu.
4. Les colonnes sont donc libres, et $x$ est une SBA.
:::

Le premier point se démontre de la même façon. Le troisième est une conséquence du simplexe (partie 5).

:::question Pourquoi ne pas calculer simplement tous les sommets ?
Il y en a trop. Pour $n = 60$ et $m = 30$, le nombre de bases possibles est $\binom{60}{30} \approx 1{,}2 \times 10^{17}$. Le simplexe n'en visite en général qu'une petite partie.
:::`
      },
      {
        title: r`4. L'algorithme du simplexe : de sommet en sommet`,
        content: r`:::idee
On part d'un sommet. Si une arête permet d'augmenter $Z$, on la suit jusqu'au sommet suivant. Sinon, on est à l'optimum.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 250" width="420" height="250" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Le même polygone. Le simplexe part du sommet (0 ; 0) où Z = 0, suit une arête jusqu'au sommet (2,5 ; 0) où Z = 7,5, puis une autre arête jusqu'au sommet (2 ; 1) où Z = 8 : c'est l'optimum." xmlns="http://www.w3.org/2000/svg"><defs><marker id="prog-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><path d="M48.6 202.4 L217.6 202.4 L183.8 134.9 L48.6 67.4 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.13" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" stroke-linejoin="round"/><line x1="25" y1="202.4" x2="400" y2="202.4" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="48.6" y1="226" x2="48.6" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="396" y="194.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)" text-anchor="end">x</text><text x="397" y="198.4" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)">1</text><text x="26.6" y="20" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">x</text><text x="34.6" y="24" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-muted, #64748b)">2</text><line x1="56.6" y1="202.4" x2="209.6" y2="202.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="3" marker-end="url(#prog-r)"/><line x1="214" y1="195.2" x2="187.4" y2="142" stroke="var(--fig-rouge, #dc2626)" stroke-width="3" marker-end="url(#prog-r)"/><circle cx="48.6" cy="202.4" r="5" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><circle cx="217.6" cy="202.4" r="5" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><circle cx="183.8" cy="134.9" r="6" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><circle cx="48.6" cy="67.4" r="4" fill="var(--text-muted, #64748b)" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="54.6" y="221.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">départ : Z = 0</text><text x="225.6" y="221.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">Z = 7,5</text><text x="194.8" y="130.9" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">Z = 8 : optimum</text><text x="57.6" y="59.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">Z = 4</text></svg>

**Le principe du calcul.** À chaque étape, on exprime $Z$ et les variables de base en fonction des variables hors base (celles qui sont nulles).

:::definition Coûts réduits
Les coefficients $\overline{c}_j$ des variables hors base dans cette expression de $Z$ s'appellent les **coûts réduits**. En matrices :
$$\,{}^t\overline{c}_N = {}^tc_N - {}^tc_B\,A_B^{-1}A_N.$$
:::

:::methode Une étape du simplexe (maximisation)
1. **Tester l'optimalité.** Si tous les coûts réduits sont négatifs ou nuls, la solution actuelle est optimale : on s'arrête.
2. **Variable entrante.** On choisit une variable de coût réduit strictement positif, par exemple le plus grand (règle de Dantzig).
3. **Variable sortante.** On calcule les rapports $\frac{\text{second membre}}{\text{coefficient de l'entrante}}$ sur les seules lignes où ce coefficient est **strictement positif**. Le plus petit rapport désigne la variable qui sort.
4. **Pivot.** On exprime la variable entrante avec la ligne choisie, et on remplace partout.
:::

Le test des rapports sert à rester dans le domaine : il indique la première variable qui s'annule quand on avance.

:::theoreme Pourquoi le critère d'arrêt est correct
Si tous les coûts réduits sont négatifs ou nuls, la SBA actuelle est optimale.
:::

:::demonstration
Pour **tout** point admissible, $Z = Z_0 + \sum\limits_{j \in N} \overline{c}_jx_j$, où $Z_0$ est la valeur actuelle. Comme $\overline{c}_j \le 0$ et $x_j \ge 0$, on a $Z \le Z_0$.
:::

:::exemple Première étape pour l'atelier
Au départ, $s_1 = 4 - x_1 - 2x_2$, $s_2 = 5 - 2x_1 - x_2$ et $Z = 3x_1 + 2x_2$.
• $x_1$ entre, car son coût réduit $3$ est le plus grand.
• Rapports : $\frac{4}{1} = 4$ et $\frac{5}{2} = 2{,}5$. Le plus petit est sur la ligne de $s_2$ : $s_2$ sort.
• On tire $x_1 = 2{,}5 - 0{,}5x_2 - 0{,}5s_2$, d'où $Z = 7{,}5 + 0{,}5x_2 - 1{,}5s_2$.

Le coût réduit de $x_2$ est positif : il faut continuer (voir les méthodes).
:::

:::propriete Problème non borné
Si, pour la variable entrante, **aucun** coefficient n'est strictement positif, on peut l'augmenter indéfiniment sans quitter le domaine. Le problème est non borné.
:::

:::exemple
Maximiser $2x_1 + 3x_2$ sous $x_1 - x_2 \le 4$ et $x_1 - 2x_2 \le 3$, avec $x_1, x_2 \ge 0$. Les coefficients de $x_2$ sont $-1$ et $-2$. Tous les points $(0 ; t)$ avec $t \ge 0$ sont admissibles, et $Z = 3t \to +\infty$.
:::

:::question À une étape, on trouve $Z = 12 - 2x_3 + 0 \times s_1$, où $x_3$ et $s_1$ sont hors base. La solution est-elle optimale ? Est-elle unique ?
Elle est optimale : aucun coût réduit n'est strictement positif. Mais elle n'est peut-être pas unique. Si l'on peut faire entrer $s_1$ avec une valeur strictement positive, $Z$ ne change pas et on obtient un autre optimum.
:::`
      },
      {
        title: r`5. Démarrer, terminer et programmer le simplexe`,
        content: r`**Terminer.** Il y a un nombre fini de bases. Si $Z$ augmente strictement à chaque étape, on ne revient jamais à la même base : l'algorithme s'arrête.

:::definition Dégénérescence
Une SBA est **dégénérée** si une variable de base est nulle. Le pivot peut alors changer la base sans changer de sommet, et $Z$ n'augmente pas. L'algorithme peut même tourner en rond : on dit qu'il **cycle**.
:::

:::theoreme Règle de Bland (admis)
Si, à chaque étape, on choisit la variable entrante de **plus petit indice** parmi les candidates, puis la variable sortante de plus petit indice en cas d'égalité des rapports, alors le simplexe s'arrête toujours.
:::

**Démarrer.** Avec des contraintes $\le$ et des seconds membres positifs, la base des variables d'écart convient : on part de $x = 0$. Sinon, il faut chercher une première SBA.

:::methode La phase I
On se ramène à des seconds membres positifs, puis on ajoute à chaque équation une **variable artificielle** positive. On **minimise la somme** de ces variables avec le simplexe.
• Si le minimum est $0$, on a trouvé un point admissible, donc une SBA de départ.
• Si le minimum est strictement positif, le problème de départ est irréalisable.
:::

:::exemple Un problème irréalisable
Contraintes : $x_1 + x_2 \le 1$, $x_1 + x_2 \ge 2$ et $x \ge 0$. Avec des écarts et une variable artificielle $a$ : $x_1 + x_2 + s_1 = 1$ et $x_1 + x_2 - s_2 + a = 2$. Par différence, $a = 1 + s_1 + s_2 \ge 1$ : le minimum de $a$ est $1$, il n'est pas nul.
:::

**Programmer.** Voici un simplexe complet pour $\max\,{}^tc\,x$ sous $Ax \le b$, $x \ge 0$, avec $b \ge 0$. Il utilise la règle de Bland et des fractions exactes.
` + py(`from fractions import Fraction as F

def simplexe(A, b, c):
    m, n = len(A), len(c)
    # tableau : A, variables d'écart, second membre
    T = [[F(v) for v in A[i]]
         + [F(int(i == j)) for j in range(m)]
         + [F(b[i])] for i in range(m)]
    Z = [F(v) for v in c] + [F(0)] * (m + 1)
    base = [n + i for i in range(m)]
    while max(Z[:-1]) > 0:
        # variable entrante, puis lignes possibles
        e = [j for j in range(n + m) if Z[j] > 0][0]
        lignes = [i for i in range(m) if T[i][e] > 0]
        if lignes == []:
            return "non borné"
        p = min(lignes, key=lambda i:
                (T[i][-1] / T[i][e], base[i]))
        # pivot sur la ligne p
        T[p] = [v / T[p][e] for v in T[p]]
        for i in range(m):
            if i != p:
                k = T[i][e]
                T[i] = [u - k * v
                        for u, v in zip(T[i], T[p])]
        k = Z[e]
        Z = [u - k * v for u, v in zip(Z, T[p])]
        base[p] = e
    x = [F(0)] * (n + m)
    for i in range(m):
        x[base[i]] = T[i][-1]
    return [str(v) for v in x[:n]], str(-Z[-1])

print(simplexe([[1, 2], [2, 1]], [4, 5], [3, 2]))
# (['2', '1'], '8')
print(simplexe([[1, -1], [1, -2]], [4, 3], [2, 3]))
# non borné`) + r`
La liste $Z$ contient les coûts réduits. Son dernier élément est l'opposé de la valeur de l'objectif.

:::question Dans le programme, pourquoi la clé du minimum contient-elle aussi l'indice de base ?
En cas d'égalité entre deux rapports, Python compare le second élément du couple : il choisit la variable de plus petit indice. C'est exactement la règle de Bland pour la variable sortante.
:::`
      },
      {
        title: r`6. Le problème dual : majorer sans résoudre`,
        content: r`:::exemple Une majoration obtenue sans simplexe
Dans l'atelier, on additionne les contraintes $x_1 + 2x_2 \le 4$ et $2x_1 + x_2 \le 5$ :
$$3x_1 + 3x_2 \le 9.$$
Or $3x_1 + 2x_2 \le 3x_1 + 3x_2$, car $x_2 \ge 0$. Donc $Z \le 9$ pour **tout** point admissible.
:::

:::idee
On multiplie chaque contrainte par un nombre $y_i \ge 0$, puis on additionne. Si les coefficients obtenus dépassent ceux de $Z$, on a une majoration. Chercher **la meilleure** majoration, c'est résoudre un autre programme linéaire : le **dual**.
:::

:::definition Primal et dual
$$\begin{aligned} (P) &: \; \max\,{}^tc\,x \;\text{ sous }\; Ax \le b, \; x \ge 0 \\ (D) &: \; \min\,{}^tb\,y \;\text{ sous }\; {}^tA\,y \ge c, \; y \ge 0 \end{aligned}$$
Il y a une variable duale par contrainte du primal, et une contrainte duale par variable du primal. Le dual du dual est le primal.
:::

:::exemple Le dual de l'atelier
Minimiser $4y_1 + 5y_2$ sous
$$\begin{cases} y_1 + 2y_2 \ge 3 \\ 2y_1 + y_2 \ge 2 \\ y_1 \ge 0, \; y_2 \ge 0 \end{cases}$$
La majoration ci-dessus correspond à $y = (1, 1)$, admissible, de valeur $9$.
:::

**Autres formes de contraintes.** Pour un primal de **maximisation** :

| Dans le primal (max) | Dans le dual (min) |
|:---|:---|
| contrainte $\le$ | variable $y_i \ge 0$ |
| contrainte $\ge$ | variable $y_i \le 0$ |
| contrainte $=$ | variable $y_i$ de signe quelconque |
| variable $x_j \ge 0$ | contrainte $\ge$ |
| variable $x_j$ de signe quelconque | contrainte $=$ |

:::theoreme Dualité faible
Si $x$ est admissible pour $(P)$ et $y$ admissible pour $(D)$, alors
$$\,{}^tc\,x \le {}^tb\,y.$$
:::

:::demonstration
1. $x \ge 0$ et $\,{}^tA\,y \ge c$, donc $\,{}^tc\,x \le {}^t({}^tA\,y)\,x = {}^ty\,Ax$.
2. $y \ge 0$ et $Ax \le b$, donc $\,{}^ty\,Ax \le {}^ty\,b = {}^tb\,y$.
3. En combinant : $\,{}^tc\,x \le {}^ty\,Ax \le {}^tb\,y$.
:::

:::corollaire
• **Certificat d'optimalité.** Si $x$ et $y$ sont admissibles et si $\,{}^tc\,x = {}^tb\,y$, alors les deux sont **optimaux**.
• Si $(P)$ est non borné, $(D)$ est irréalisable. Si $(D)$ est non borné, $(P)$ est irréalisable.
:::

:::attention
Si $(P)$ est irréalisable, $(D)$ n'est pas forcément non borné : les deux peuvent être irréalisables.
:::

:::question Pour l'atelier, $y = \left(\frac{1}{3}, \frac{4}{3}\right)$ est-il admissible pour le dual ? Que peut-on conclure ?
$\frac{1}{3} + \frac{8}{3} = 3$ et $\frac{2}{3} + \frac{4}{3} = 2$ : il est admissible. Sa valeur est $\frac{4}{3} + \frac{20}{3} = 8$, égale à $Z(2 ; 1)$. Donc $(2 ; 1)$ est optimal, et $y$ aussi.
:::`
      },
      {
        title: r`7. Dualité forte et écarts complémentaires`,
        content: r`La meilleure majoration est-elle toujours atteinte ? Oui.

:::theoreme Dualité forte
Si l'un des problèmes $(P)$ et $(D)$ a une solution optimale, l'autre aussi, et
$$\max\,(P) = \min\,(D).$$
:::

:::demonstration avec le simplexe
Comme le dual du dual est le primal, on peut supposer que $(P)$ a une solution optimale.
1. Le simplexe avec la règle de Bland s'arrête sur une base $B$ du problème standard, de coûts réduits tous négatifs ou nuls. On pose $\,{}^ty = {}^tc_B\,A_B^{-1}$, où les variables d'écart ont un coût nul.
2. Pour la variable $x_j$, le coût réduit est $c_j - ({}^tA\,y)_j \le 0$. Donc $\,{}^tA\,y \ge c$.
3. Pour la variable d'écart $s_i$, le coût réduit est $0 - y_i \le 0$. Donc $y \ge 0$ : $y$ est admissible pour $(D)$.
4. Sa valeur est $\,{}^tb\,y = {}^tc_B\,A_B^{-1}b = {}^tc\,x$, où $x$ est la solution trouvée. Par le certificat d'optimalité, $x$ et $y$ sont optimaux.
:::

:::corollaire Lire la solution duale dans le simplexe
À l'optimum, $y_i^{\ast}$ est l'**opposé du coût réduit** de la variable d'écart $s_i$.
:::

:::exemple
Pour l'atelier, la dernière expression est $Z = 8 - \frac{1}{3}s_1 - \frac{4}{3}s_2$. Donc $y^{\ast} = \left(\frac{1}{3}, \frac{4}{3}\right)$.
:::

:::remarque Une interprétation économique
$y_i^{\ast}$ s'appelle le **prix marginal** de la ressource $i$. Une heure de plus sur la machine B rapporterait $\frac{4}{3}$ millier d'euros. Une heure de plus sur la machine A n'en rapporterait que $\frac{1}{3}$. C'est vrai pour de petites variations.
:::

:::theoreme Écarts complémentaires
Soit $x$ admissible pour $(P)$ et $y$ admissible pour $(D)$. Ils sont tous les deux optimaux si et seulement si
• pour tout $j$ : $x_j\,({}^tA\,y - c)_j = 0$ ;
• pour tout $i$ : $y_i\,(b - Ax)_i = 0$.
:::

En clair : si une variable est strictement positive, la contrainte associée de l'autre problème est **saturée** (c'est une égalité). Si une contrainte n'est pas saturée, la variable associée est nulle.

:::demonstration
Par dualité forte, $x$ et $y$ sont optimaux si et seulement si $\,{}^tc\,x = {}^tb\,y$, donc si les deux inégalités de la dualité faible sont des égalités :
$$\begin{gathered} \textstyle\sum_j ({}^tA\,y - c)_jx_j = 0, \\ \textstyle\sum_i y_i(b - Ax)_i = 0. \end{gathered}$$
Ce sont des sommes de termes positifs : elles sont nulles si et seulement si chaque terme est nul.
:::

:::lemme Lemme de Farkas
Le système $Ax = b$, $x \ge 0$ a une solution si et seulement s'il **n'existe pas** de vecteur $y$ tel que $\,{}^tA\,y \ge 0$ et $\,{}^tb\,y < 0$.
:::

Un tel $y$ est donc une **preuve** que le système n'a pas de solution. Le lien avec la dualité est détaillé dans le devoir « Lemme de Farkas par la dualité et certificats d'infaisabilité ».

:::exemple
$x_1 + x_2 = -1$ avec $x \ge 0$ n'a pas de solution. Le nombre $y = 1$ le prouve : $\,{}^tA\,y = (1, 1) \ge 0$ et $\,{}^tb\,y = -1 < 0$.
:::

:::question À l'optimum, il reste du temps libre sur une machine. Quel est le prix marginal d'une heure de plus ?
Il est nul. La contrainte n'est pas saturée, donc $y_i^{\ast} = 0$ : une heure de plus ne sert à rien.
:::`
      },
      {
        title: r`8. Au-delà du linéaire : les conditions de Karush-Kuhn-Tucker`,
        content: r`On cherche maintenant à minimiser $f(x)$ sous les contraintes $g_i(x) \le 0$ pour $1 \le i \le p$. Les fonctions $f$ et $g_i$ sont de classe $\mathcal{C}^1$ sur $\mathbb{R}^n$.

:::idee
Au minimum, on aimerait encore descendre, mais une contrainte l'interdit. Le gradient de $f$ est donc « compensé » par les gradients des contraintes **actives**, c'est-à-dire celles pour lesquelles $g_i(x^{\ast}) = 0$.
:::

:::definition Conditions KKT
Un point admissible $x^{\ast}$ vérifie les conditions de **Karush-Kuhn-Tucker** s'il existe des nombres $\mu_1, \dots, \mu_p$, appelés multiplicateurs, tels que
$$\nabla f(x^{\ast}) + \sum_{i=1}^p \mu_i\nabla g_i(x^{\ast}) = 0,$$
avec, pour tout $i$, $\mu_i \ge 0$ et $\mu_i\,g_i(x^{\ast}) = 0$.
:::

La dernière égalité signifie que le multiplicateur d'une contrainte non active est nul.

:::exemple
Minimiser $f(x, y) = x^2 + y^2$ sous $g(x, y) = 2 - x - y \le 0$. Au point $(1 ; 1)$ : $\nabla f = (2, 2)$, $\nabla g = (-1, -1)$ et $g = 0$. Les conditions sont vérifiées avec $\mu = 2$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 262" width="420" height="262" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Minimiser x au carré plus y au carré sous la contrainte x + y supérieur ou égal à 2. Le cercle de niveau de rayon racine de 2 touche la droite x + y = 2 au point (1 ; 1). En ce point, le gradient de f et celui de g ont la même direction et des sens opposés." xmlns="http://www.w3.org/2000/svg"><defs><marker id="prog-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="prog-r2" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><path d="M82.8 38.8 L281.2 237.2 L405.2 237.2 L405.2 10.9 L82.8 10.9 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.1" stroke="none" stroke-width="0"/><line x1="20" y1="200" x2="405" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="120" y1="12" x2="120" y2="255" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="120" cy="200" r="43.4" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="120" cy="200" r="87.7" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="82.8" y1="38.8" x2="281.2" y2="237.2" stroke="var(--fig-vert, #047857)" stroke-width="2.4"/><line x1="182" y1="138" x2="240" y2="80" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" marker-end="url(#prog-b)"/><line x1="182" y1="138" x2="150" y2="170" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" marker-end="url(#prog-r2)"/><circle cx="182" cy="138" r="5" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="246" y="82" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">gradient de f : (2 ; 2)</text><text x="194" y="144" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" font-weight="700">(1 ; 1)</text><text x="20" y="82" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">gradient</text><text x="20" y="99" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" font-weight="700">de g</text><text x="262" y="178" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="start">domaine admissible</text></svg>

:::theoreme Condition suffisante, cas convexe
Si $f$ et les $g_i$ sont **convexes**, tout point admissible qui vérifie les conditions KKT est un **minimum global**.
:::

:::demonstration
Une fonction convexe et $\mathcal{C}^1$ est au-dessus de ses plans tangents : $h(x) \ge h(x^{\ast}) + \langle \nabla h(x^{\ast}), x - x^{\ast} \rangle$.
1. Soit $x$ admissible. Pour une contrainte active, $0 \ge g_i(x) \ge 0 + \langle \nabla g_i(x^{\ast}), x - x^{\ast} \rangle$.
2. Pour une contrainte non active, $\mu_i = 0$. Donc, dans tous les cas, $\mu_i\langle \nabla g_i(x^{\ast}), x - x^{\ast} \rangle \le 0$.
3. Alors $f(x) - f(x^{\ast}) \ge \langle \nabla f(x^{\ast}), x - x^{\ast} \rangle = -\sum_i \mu_i\langle \nabla g_i(x^{\ast}), x - x^{\ast} \rangle \ge 0$.
:::

:::theoreme Condition nécessaire (admis)
Si $x^{\ast}$ est un minimum local et si les contraintes sont **qualifiées** en $x^{\ast}$, alors les conditions KKT sont vérifiées.
:::

Les contraintes sont qualifiées dans chacun de ces cas :

• toutes les $g_i$ sont affines ;
• les gradients des contraintes actives sont linéairement indépendants ;
• les $g_i$ sont convexes et il existe un point $\tilde{x}$ tel que $g_i(\tilde{x}) < 0$ pour tout $i$ (condition de **Slater**).

:::contre-exemple Sans qualification
Minimiser $f(x) = x$ sous $g(x) = x^2 \le 0$. Le seul point admissible est $0$ : c'est le minimum. Mais $f'(0) = 1$ et $g'(0) = 0$ : il est impossible d'avoir $1 + \mu \times 0 = 0$.
:::

:::remarque Lien avec la programmation linéaire
Pour un programme linéaire, les multiplicateurs forment une solution du dual, et $\mu_i\,g_i(x^{\ast}) = 0$ est exactement la condition des écarts complémentaires.
:::

:::question On minimise $x^2 + y^2$ sous $g(x, y) = -x - 1 \le 0$, c'est-à-dire $x \ge -1$. Que valent le minimum et le multiplicateur ?
Le minimum sans contrainte, $(0 ; 0)$, est admissible. La contrainte n'y est pas active : $g(0, 0) = -1 < 0$. Donc $\mu = 0$, et la condition devient $\nabla f = 0$. Elle est vérifiée, et le minimum vaut $0$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Modéliser un problème et le résoudre graphiquement',
        example: r`Un menuisier fabrique des tables ($40$ € de bénéfice, $1$ h de découpe, $2$ h d'assemblage) et des bancs ($30$ € de bénéfice, $1$ h de découpe, $1$ h d'assemblage). Il dispose de $8$ h de découpe et de $12$ h d'assemblage. Que doit-il fabriquer ?`,
        steps: [
          r`**Choisir les variables.** $x$ est le nombre de tables et $y$ le nombre de bancs, avec $x, y \ge 0$.`,
          r`**Écrire l'objectif et les contraintes.** Maximiser $Z = 40x + 30y$ sous $x + y \le 8$ (découpe) et $2x + y \le 12$ (assemblage).`,
          r`**Trouver les sommets du domaine.** $(0 ; 0)$, $(6 ; 0)$ et $(0 ; 8)$. Les deux droites se coupent en $(4 ; 4)$.`,
          r`**Calculer $Z$ en chaque sommet.** $0$, $240$, $240$ et $40 \times 4 + 30 \times 4 = 280$.`,
          r`**Conclusion.** Il faut fabriquer $4$ tables et $4$ bancs, pour un bénéfice de $280$ €. Le domaine est borné, donc l'optimum est bien atteint en un sommet. Les valeurs trouvées sont entières : elles ont un sens concret.`
        ]
      },
      {
        title: 'Méthode : Dérouler l\'algorithme du simplexe',
        example: r`Résoudre par le simplexe : $\max\, Z = 3x_1 + 2x_2$ sous $x_1 + 2x_2 \le 4$, $2x_1 + x_2 \le 5$, $x_1, x_2 \ge 0$.`,
        steps: [
          r`**Forme standard.** $x_1 + 2x_2 + s_1 = 4$ et $2x_1 + x_2 + s_2 = 5$. Base de départ $(s_1, s_2)$ : $x = (0, 0)$, $s = (4, 5)$, $Z = 0$.`,
          r`**Première étape : choisir le pivot.** $x_1$ entre (coût réduit $3$). Rapports : $\frac{4}{1} = 4$ et $\frac{5}{2} = 2{,}5$. Donc $s_2$ sort.`,
          r`**Pivoter.** $x_1 = 2{,}5 - 0{,}5x_2 - 0{,}5s_2$. L'autre ligne devient $s_1 = 1{,}5 - 1{,}5x_2 + 0{,}5s_2$, et $Z = 7{,}5 + 0{,}5x_2 - 1{,}5s_2$.`,
          r`**Seconde étape.** $x_2$ entre (coût réduit $0{,}5$). Rapports : $\frac{1{,}5}{1{,}5} = 1$ et $\frac{2{,}5}{0{,}5} = 5$. Donc $s_1$ sort.`,
          r`**Pivoter.** $x_2 = 1 - \frac{2}{3}s_1 + \frac{1}{3}s_2$, $x_1 = 2 + \frac{1}{3}s_1 - \frac{2}{3}s_2$ et $Z = 8 - \frac{1}{3}s_1 - \frac{4}{3}s_2$.`,
          r`**Conclusion.** Tous les coûts réduits sont négatifs : l'optimum est $(2 ; 1)$, avec $Z^{\ast} = 8$. Contrôle : $3 \times 2 + 2 \times 1 = 8$, et les deux contraintes sont saturées.`
        ]
      },
      {
        title: 'Méthode : Écrire le dual d\'un programme linéaire',
        example: r`Écrire le dual de : $\max\, 2x_1 + 3x_2 + 4x_3$ sous $x_1 + x_2 + x_3 = 6$ et $x_1 - x_2 \ge 1$, avec $x_1, x_2 \ge 0$ et $x_3$ de signe quelconque.`,
        steps: [
          r`**Une variable duale par contrainte.** $y_1$ pour l'égalité, donc de signe quelconque. $y_2$ pour la contrainte $\ge$, donc $y_2 \le 0$ (primal de maximisation).`,
          r`**L'objectif dual utilise les seconds membres.** On minimise $6y_1 + y_2$.`,
          r`**Une contrainte duale par variable, en lisant les colonnes.** $x_1 \ge 0$ donne $y_1 + y_2 \ge 2$. $x_2 \ge 0$ donne $y_1 - y_2 \ge 3$. $x_3$ de signe quelconque donne l'égalité $y_1 = 4$.`,
          r`**Résoudre, si c'est simple.** Avec $y_1 = 4$ : $y_2 \ge -2$ et $y_2 \le 0$. Le minimum de $24 + y_2$ est $22$, pour $y_2 = -2$.`,
          r`**Contrôle.** Dans le primal, le point $x = (1, 0, 5)$ est admissible et donne $2 + 20 = 22$. Les deux valeurs sont égales : elles sont optimales.`
        ]
      },
      {
        title: 'Méthode : Prouver qu\'une solution est optimale avec les écarts complémentaires',
        example: r`Montrer que $x^{\ast} = (4, 0)$ est optimal pour $\max\, 3x_1 + 2x_2$ sous $x_1 + x_2 \le 4$, $x_1 + 3x_2 \le 6$, $x \ge 0$.`,
        steps: [
          r`**Vérifier que $x^{\ast}$ est admissible.** $4 \le 4$ (saturée) et $4 \le 6$ (non saturée).`,
          r`**Écrire le dual.** Minimiser $4y_1 + 6y_2$ sous $y_1 + y_2 \ge 3$, $y_1 + 3y_2 \ge 2$, $y \ge 0$.`,
          r`**Utiliser les écarts complémentaires.** La seconde contrainte n'est pas saturée, donc $y_2 = 0$. Comme $x_1^{\ast} > 0$, la première contrainte duale est saturée : $y_1 + y_2 = 3$.`,
          r`**Résoudre et vérifier l'admissibilité.** $y^{\ast} = (3, 0)$ : $y^{\ast} \ge 0$ et $y_1 + 3y_2 = 3 \ge 2$.`,
          r`**Conclusion.** Les valeurs sont égales : $3 \times 4 = 12$ et $4 \times 3 = 12$. Donc $x^{\ast}$ et $y^{\ast}$ sont optimaux. Si $y^{\ast}$ n'avait pas été admissible, $x^{\ast}$ n'aurait pas été optimal.`
        ]
      },
      {
        title: 'Méthode : Résoudre un problème convexe avec les conditions KKT',
        example: r`Minimiser $f(x, y) = (x - 3)^2 + (y - 2)^2$ sous $x + y \le 3$.`,
        steps: [
          r`**Vérifier les hypothèses.** $f$ est convexe et $g(x, y) = x + y - 3$ est affine. Les conditions KKT sont donc suffisantes.`,
          r`**Écrire les conditions.** $2(x - 3) + \mu = 0$, $2(y - 2) + \mu = 0$, $\mu \ge 0$ et $\mu(x + y - 3) = 0$.`,
          r`**Cas $\mu = 0$.** On trouve $(3 ; 2)$, mais $3 + 2 = 5 > 3$ : ce point n'est pas admissible.`,
          r`**Cas $x + y = 3$.** Les deux premières équations donnent $x - 3 = y - 2$, donc $x = y + 1$. Alors $y = 1$, $x = 2$ et $\mu = 2 \ge 0$.`,
          r`**Conclusion.** Le minimum est atteint en $(2 ; 1)$ et vaut $(-1)^2 + (-1)^2 = 2$. C'est le point du domaine le plus proche de $(3 ; 2)$.`
        ]
      }
    ],
    traps: [
      r`Dans le test des rapports, on n'utilise que les coefficients **strictement positifs** de la variable entrante. S'il n'y en a aucun, le problème est non borné.`,
      r`Dual d'un primal $\max$ avec des contraintes $\le$ et $x \ge 0$ : c'est un $\min$ avec des contraintes $\ge$ et $y \ge 0$. Une égalité donne une variable duale de signe quelconque.`,
      r`Dans le dual, on lit les coefficients **en colonnes** : c'est la matrice $\,{}^tA$ qui apparaît, pas $A$.`,
      r`Un optimum atteint en un sommet n'est pas forcément unique : pour $\max\, x_1 + x_2$ sous $x_1 + x_2 \le 1$, $x \ge 0$, tout un segment est optimal.`,
      r`La dégénérescence peut faire cycler le simplexe. La règle de Bland garantit qu'il s'arrête.`,
      r`Si le primal est irréalisable, le dual n'est pas forcément non borné : les deux peuvent être irréalisables.`,
      r`Les conditions KKT ne sont suffisantes que dans le cas convexe. Elles ne sont nécessaires que si les contraintes sont qualifiées.`
    ],
    recap: [
      r`Une contrainte $\le$ devient une égalité avec une variable d'écart $s \ge 0$.`,
      r`Les solutions de base admissibles sont les sommets. S'il existe une solution optimale, un sommet est optimal.`,
      r`Simplexe (max) : une variable de coût réduit positif entre ; le plus petit rapport, sur les coefficients positifs, désigne celle qui sort.`,
      r`Tous les coûts réduits négatifs ou nuls : c'est l'optimum. Aucun coefficient positif dans la colonne entrante : problème non borné.`,
      r`Primal : $\max\,{}^tc\,x$ sous $Ax \le b$, $x \ge 0$. Dual : $\min\,{}^tb\,y$ sous $\,{}^tA\,y \ge c$, $y \ge 0$.`,
      r`Dualité faible : $\,{}^tc\,x \le {}^tb\,y$. Dualité forte : égalité à l'optimum.`,
      r`Écarts complémentaires : $x_j({}^tA\,y - c)_j = 0$ et $y_i(b - Ax)_i = 0$.`,
      r`KKT : $\nabla f + \sum \mu_i\nabla g_i = 0$, $\mu_i \ge 0$, $\mu_i g_i = 0$. Conditions suffisantes si tout est convexe.`
    ],
    flashcards: [
      { q: r`Énoncer la dualité faible et la justifier en une ligne.`, a: r`$\,{}^tc\,x \le {}^ty\,Ax \le {}^tb\,y$ pour $x, y$ admissibles : on utilise $x \ge 0$ et $\,{}^tA\,y \ge c$, puis $y \ge 0$ et $Ax \le b$.` },
      { q: r`Énoncer la dualité forte en programmation linéaire.`, a: r`Si le primal ou le dual a une solution optimale, les deux en ont une et $\max\,{}^tc\,x = \min\,{}^tb\,y$.` },
      { q: r`Que sont géométriquement les solutions de base admissibles ?`, a: r`Ce sont exactement les sommets du polyèdre admissible.` },
      { q: r`Quand le simplexe s'arrête-t-il, en maximisation ?`, a: r`Quand tous les coûts réduits sont négatifs ou nuls : la solution actuelle est optimale. Ou quand la colonne entrante n'a aucun coefficient strictement positif : le problème est non borné.` },
      { q: r`Énoncer les conditions des écarts complémentaires.`, a: r`$x_j({}^tA\,y - c)_j = 0$ pour tout $j$ et $y_i(b - Ax)_i = 0$ pour tout $i$. Avec l'admissibilité, elles caractérisent l'optimalité de $x$ et $y$.` },
      { q: r`Quand les conditions KKT sont-elles suffisantes ?`, a: r`Quand l'objectif et les contraintes $g_i$ sont convexes : un point admissible vérifiant KKT est alors un minimum global.` },
      { q: r`À quoi sert la règle de Bland ?`, a: r`À éviter que le simplexe tourne en rond en cas de dégénérescence : on choisit toujours les variables candidates de plus petit indice.` },
      { q: r`Comment lire la solution duale à la fin du simplexe ?`, a: r`$y_i^{\ast}$ est l'opposé du coût réduit de la variable d'écart $s_i$.` }
    ]
  };
})();
