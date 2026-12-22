/**
 * Cours L1-REL : nombres réels, borne supérieure, partie entière, densité, topologie de R. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-REL'] = {
    title: r`L1-REL : Corps des nombres réels, propriété de la borne supérieure et topologie de R`,
    domain: 'Analyse Réelle',
    intro: r`Entre deux fractions, il y a toujours une autre fraction. On pourrait croire qu'elles remplissent toute la droite. Pourtant, il reste des trous : aucune fraction n'a pour carré $2$.

**La question du chapitre :** qu'est-ce que $\mathbb{R}$ a de plus que $\mathbb{Q}$ ? Une seule propriété, celle de la **borne supérieure**. Tous les grands théorèmes d'analyse (limites, valeurs intermédiaires, maximum) s'appuient sur elle.`,
    prerequis: [
      { id: 'L1-LOG', pour: 'quantificateurs, raisonnement par l\'absurde' },
      { pour: 'inégalités, puissances et racine carrée' },
      { id: 'L1-SUI', pour: 'limite d\'une suite, pour les caractérisations par les suites (tu peux y revenir ensuite)' }
    ],
    objectives: [
      r`Travailler avec une valeur absolue et les inégalités triangulaires.`,
      r`Trouver et justifier une borne supérieure, une borne inférieure, un maximum.`,
      r`Utiliser la propriété d'Archimède et la partie entière.`,
      r`Démontrer que $\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$ sont denses dans $\mathbb{R}$.`,
      r`Reconnaître un ouvert, un fermé ; déterminer une adhérence et un intérieur.`,
      r`Classer les sous-groupes de $(\mathbb{R}, +)$.`
    ],
    keyPoints: [
      {
        title: r`1. Ordre, valeur absolue et intervalles`,
        content: r`On peut additionner, multiplier et comparer les réels. On dit que $\mathbb{R}$ est un **corps totalement ordonné**. Les règles de base sont :
• si $x \le y$, alors $x + z \le y + z$ ;
• si $x \le y$ et $z \ge 0$, alors $xz \le yz$.

:::definition Valeur absolue
$|x| = \max(x, -x)$. C'est la distance de $x$ à $0$. Plus généralement, $|x - a|$ est la distance entre $x$ et $a$.
:::

:::propriete
• $|xy| = |x| \times |y|$.
• Pour $\rho \ge 0$ : $\ |x - a| \le \rho \iff a - \rho \le x \le a + \rho$.
:::

:::exemple
$|x - 3| \le 2$ signifie que $x$ est à une distance au plus $2$ de $3$, donc $1 \le x \le 5$.
:::

:::theoreme Inégalités triangulaires
Pour tous réels $x$ et $y$ :
$$|x + y| \le |x| + |y| \quad \text{et} \quad \big||x| - |y|\big| \le |x - y|.$$
:::

:::demonstration
1. On ajoute $-|x| \le x \le |x|$ et $-|y| \le y \le |y|$. On obtient $-(|x| + |y|) \le x + y \le |x| + |y|$ : c'est la première inégalité.
2. On l'applique à $x = (x - y) + y$ : $|x| \le |x - y| + |y|$, donc $|x| - |y| \le |x - y|$.
3. En échangeant $x$ et $y$, on obtient aussi $|y| - |x| \le |x - y|$. D'où la seconde.
:::

:::exemple Majorer une expression
Si $|x| \le 2$, alors $|x^2 - 3x| \le |x|^2 + 3|x| \le 4 + 6 = 10$.
:::

:::definition Intervalle
Une partie $I$ de $\mathbb{R}$ est un **intervalle** si elle contient tous les réels situés entre deux de ses éléments. Ce sont les ensembles $[a ; b]$, $]a ; b[$, $[a ; b[$, $]a ; +\infty[$, etc.
:::

:::contre-exemple
$\mathbb{R}^* = \mathbb{R} \setminus \{0\}$ n'est pas un intervalle : il contient $-1$ et $1$, mais pas $0$.
:::`
      },
      {
        title: r`2. La borne supérieure : le plus petit des majorants`,
        content: r`:::idee
$[0 ; 1[$ n'a pas de plus grand élément. Pourtant, le nombre $1$ marque bien son bord droit : c'est sa borne supérieure.
:::

:::definition
Soit $A$ une partie non vide de $\mathbb{R}$.
• $M$ est un **majorant** de $A$ si $x \le M$ pour tout $x \in A$.
• $M$ est le **maximum** de $A$ si c'est un majorant **et** si $M \in A$.
• La **borne supérieure** de $A$, notée $\sup A$, est le plus petit de ses majorants, s'il existe.

De même, la **borne inférieure** $\inf A$ est le plus grand des minorants.
:::

:::theoreme Propriété de la borne supérieure (admise)
Toute partie de $\mathbb{R}$ **non vide et majorée** admet une borne supérieure dans $\mathbb{R}$.

De même, toute partie non vide et minorée admet une borne inférieure.
:::

:::exemple

| $A$ | $\sup A$ | $\max A$ | $\inf A$ | $\min A$ |
|:---|:---|:---|:---|:---|
| $[0 ; 1]$ | $1$ | $1$ | $0$ | $0$ |
| $[0 ; 1[$ | $1$ | non | $0$ | $0$ |
| $]0 ; +\infty[$ | non | non | $0$ | non |
:::

En pratique, on démontre une borne supérieure avec le critère suivant.

:::theoreme Caractérisation avec $\varepsilon$
$M = \sup A$ si et seulement si :
1. $M$ majore $A$ : pour tout $x \in A$, $x \le M$ ;
2. rien de plus petit ne majore $A$ : pour tout $\varepsilon > 0$, il existe $x \in A$ tel que $x > M - \varepsilon$.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 120" width="440" height="120" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Droite graduée. Des points de A se rapprochent de M par la gauche, sans l’atteindre. Le nombre M − ε est placé un peu avant M : il y a des points de A entre M − ε et M. Les majorants de A sont tous les nombres à partir de M." xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="432" y2="60" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="320" y1="60" x2="432" y2="60" stroke="var(--fig-vert, #047857)" stroke-width="5" opacity="0.55"/><circle cx="20" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="170" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="220" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="245" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="260" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="270" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="277.1" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="282.5" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="286.7" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="290" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="292.7" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="295" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="296.9" cy="60" r="4" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><line x1="278" y1="48" x2="278" y2="72" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="320" y1="46" x2="320" y2="74" stroke="var(--fig-vert, #047857)" stroke-width="2.5"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="272" y="94" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">M − ε</text><text x="322" y="94" fill="var(--fig-vert, #047857)" text-anchor="middle">M</text><text x="110" y="38" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">points de A</text><text x="380" y="38" fill="var(--fig-vert, #047857)" text-anchor="middle">majorants</text></g></svg>

:::demonstration
La phrase 2 dit que $M - \varepsilon$ n'est pas un majorant, quel que soit $\varepsilon > 0$. Avec la phrase 1, cela signifie exactement que $M$ est le plus petit des majorants.
:::

:::propriete Avec des suites
$M = \sup A$ si et seulement si $M$ majore $A$ et s'il existe une suite d'éléments de $A$ qui converge vers $M$.
:::

:::exemple
Pour $A = \left\{1 - \frac{1}{n} \mid n \in \mathbb{N}^*\right\}$, $1$ majore $A$ et la suite $1 - \frac{1}{n}$ converge vers $1$. Donc $\sup A = 1$. Comme $1 \notin A$, il n'y a pas de maximum.
:::

:::question Si $x < 5$ pour tout $x \in A$, a-t-on $\sup A < 5$ ?
Non, on a seulement $\sup A \le 5$. Avec $A = [0 ; 5[$, la borne supérieure vaut exactement $5$. Une inégalité stricte devient large quand on passe à la borne supérieure.
:::`
      },
      {
        title: r`3. Pourquoi les fractions ne suffisent pas`,
        content: r`:::theoreme
$\sqrt{2}$ n'est pas un nombre rationnel.
:::

:::demonstration par l'absurde
1. Supposons $\sqrt{2} = \dfrac{p}{q}$, avec $p, q \in \mathbb{N}^*$ et une fraction irréductible. Alors $p^2 = 2q^2$ : $p^2$ est pair.
2. Le carré d'un entier impair est impair, car $(2k + 1)^2 = 2(2k^2 + 2k) + 1$. Donc $p$ est pair : $p = 2m$.
3. Alors $4m^2 = 2q^2$, soit $q^2 = 2m^2$. Donc $q^2$ est pair, et $q$ aussi.
4. $p$ et $q$ sont tous les deux pairs : la fraction n'était pas irréductible. Contradiction.
:::

:::exemple Le trou en $\sqrt{2}$
L'ensemble $A = \{x \in \mathbb{Q} \mid x \ge 0 \text{ et } x^2 < 2\}$ est non vide et majoré par $2$. Dans $\mathbb{R}$, sa borne supérieure est $\sqrt{2}$. Dans $\mathbb{Q}$, il n'a **pas** de borne supérieure : on peut toujours trouver un majorant rationnel plus petit.
:::

La propriété de la borne supérieure est donc exactement ce qui distingue $\mathbb{R}$ de $\mathbb{Q}$.

:::propriete Rationnels et irrationnels
• La somme et le produit de deux rationnels sont rationnels.
• Si $a$ est rationnel et $x$ irrationnel, $a + x$ est irrationnel. Si de plus $a \neq 0$, $ax$ est irrationnel.
:::

:::demonstration du second point
Si $a + x$ était rationnel, $x = (a + x) - a$ le serait aussi. De même, si $ax$ était rationnel avec $a \neq 0$, $x = \dfrac{ax}{a}$ le serait.
:::

:::contre-exemple
La somme ou le produit de deux **irrationnels** peut être rationnel : $\sqrt{2} + (-\sqrt{2}) = 0$ et $\sqrt{2} \times \sqrt{2} = 2$.
:::`
      },
      {
        title: r`4. Propriété d'Archimède et partie entière`,
        content: r`:::idee
En additionnant assez de fois un petit pas, on finit par dépasser n'importe quelle distance.
:::

:::theoreme Propriété d'Archimède
Pour tout $a > 0$ et tout $x \in \mathbb{R}$, il existe $n \in \mathbb{N}$ tel que $na > x$. En particulier ($a = 1$), il existe un entier plus grand que $x$.
:::

:::demonstration
1. On montre d'abord le cas $a = 1$, par l'absurde. Si aucun entier ne dépasse $x$, alors $\mathbb{N}$ est majoré. Il est non vide, donc il a une borne supérieure $s$.
2. $s - 1$ ne majore pas $\mathbb{N}$ : il existe $n \in \mathbb{N}$ tel que $n > s - 1$.
3. Alors $n + 1 > s$ et $n + 1 \in \mathbb{N}$ : contradiction.
4. Pour $a > 0$ quelconque, on applique ce résultat à $\dfrac{x}{a}$ : il existe $n > \dfrac{x}{a}$, donc $na > x$.
:::

:::exemple
Pour tout $\varepsilon > 0$, il existe $n \in \mathbb{N}^*$ tel que $\dfrac{1}{n} < \varepsilon$. Pour $\varepsilon = 0{,}003$, $n = 334$ convient, car $334 \times 0{,}003 = 1{,}002 > 1$.
:::

:::theoreme Partie entière
Pour tout réel $x$, il existe un unique entier $n \in \mathbb{Z}$ tel que $n \le x < n + 1$. On le note $\lfloor x \rfloor$.
:::

:::demonstration
1. **Unicité.** Si $n \le x < n + 1$ et $m \le x < m + 1$, alors $-1 < n - m < 1$. Or $n - m$ est entier, donc $n = m$.
2. **Existence.** Soit $A$ l'ensemble des entiers relatifs $k \le x$. Il est majoré par $x$. Il est non vide : par Archimède, il existe $k > -x$, et alors $-k \in A$.
3. Une partie de $\mathbb{Z}$ non vide et majorée a un plus grand élément $n$. On a $n \le x$. Comme $n + 1 \notin A$, on a aussi $x < n + 1$.
:::

:::exemple
$\lfloor 2{,}7 \rfloor = 2$, mais $\lfloor -2{,}5 \rfloor = -3$ : la partie entière est toujours **à gauche** de $x$.
:::

:::propriete Approximations décimales
Le nombre $d_n = \dfrac{\lfloor 10^nx \rfloor}{10^n}$ est décimal et vérifie $d_n \le x < d_n + \dfrac{1}{10^n}$.
:::

:::exemple
Pour $x = \sqrt{2}$ : $d_0 = 1$, $d_1 = 1{,}4$, $d_2 = 1{,}41$, $d_3 = 1{,}414$.
:::

:::question A-t-on toujours $\lfloor x + y \rfloor = \lfloor x \rfloor + \lfloor y \rfloor$ ?
Non. Avec $x = y = 0{,}5$, le membre de gauche vaut $1$ et celui de droite $0$. En revanche, $\lfloor x + k \rfloor = \lfloor x \rfloor + k$ si $k$ est un entier.
:::`
      },
      {
        title: r`5. Densité : des rationnels et des irrationnels partout`,
        content: r`:::definition
Une partie $D$ de $\mathbb{R}$ est **dense** dans $\mathbb{R}$ si tout intervalle $]a ; b[$, avec $a < b$, contient au moins un élément de $D$.
:::

:::theoreme
$\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$ sont denses dans $\mathbb{R}$.
:::

:::idee
Pour trouver une fraction entre $a$ et $b$, on avance par pas de $\frac{1}{q}$. Si le pas est plus petit que $b - a$, on ne peut pas sauter par-dessus l'intervalle.
:::

:::demonstration pour les rationnels
1. Soient $a < b$. Par Archimède, il existe $q \in \mathbb{N}^*$ tel que $q(b - a) > 1$, c'est-à-dire $\frac{1}{q} < b - a$.
2. On pose $p = \lfloor qa \rfloor + 1$. Par définition de la partie entière, $qa < p \le qa + 1$.
3. Or $qa + 1 < qb$. Donc $qa < p < qb$, soit $a < \dfrac{p}{q} < b$.
:::

:::demonstration pour les irrationnels
1. D'après ce qui précède, l'intervalle $]a - \sqrt{2}\ ;\ b - \sqrt{2}[$ contient un rationnel $\rho$.
2. Alors $a < \rho + \sqrt{2} < b$.
3. Ce nombre est irrationnel : c'est la somme d'un rationnel et d'un irrationnel.
:::

:::exemple
Entre $a = 3{,}14$ et $b = 3{,}15$ : $b - a = 0{,}01$. On prend $q = 101$. Alors $qa = 317{,}14$, donc $p = 318$, et $\dfrac{318}{101} \approx 3{,}1485$ est bien entre $a$ et $b$.
:::

:::corollaire
Tout réel est la limite d'une suite de rationnels (par exemple ses approximations décimales) et aussi la limite d'une suite d'irrationnels.
:::

:::attention
Dense ne veut pas dire « tout l'ensemble ». $\mathbb{Q}$ est dense dans $\mathbb{R}$, et pourtant il lui manque une infinité de réels dans chaque intervalle.
:::`
      },
      {
        title: r`6. Ouverts, fermés, adhérence, intérieur`,
        content: r`:::idee
Dans un ouvert, chaque point a un peu de place autour de lui. Un fermé contient toutes les limites de ses suites.
:::

:::definition
• Un **voisinage** de $a$ est une partie qui contient un intervalle $]a - \rho\ ;\ a + \rho[$, avec $\rho > 0$.
• $U$ est **ouvert** si, pour tout $x \in U$, il existe $\rho > 0$ tel que $]x - \rho\ ;\ x + \rho[$ soit contenu dans $U$.
• $F$ est **fermé** si son complémentaire $\mathbb{R} \setminus F$ est ouvert.
:::

:::exemple
• $]a ; b[$, $\mathbb{R}$ et $\emptyset$ sont ouverts. Toute réunion d'ouverts est ouverte.
• $[a ; b]$ et $\mathbb{Z}$ sont fermés. Toute intersection de fermés est fermée.
• $[0 ; 1[$ n'est **ni l'un ni l'autre** : $0$ n'a pas de place à sa gauche, et $1$, limite de $1 - \frac{1}{n}$, manque.
:::

:::theoreme Fermé et suites
$F$ est fermé si et seulement si la limite de toute suite convergente d'éléments de $F$ appartient à $F$.
:::

:::demonstration
1. Soit $F$ fermé, et $(x_n)$ une suite de $F$ qui converge vers $\ell$. Si $\ell \notin F$, il existe $\rho > 0$ tel que $]\ell - \rho\ ;\ \ell + \rho[$ soit hors de $F$. Mais $x_n$ finit par entrer dans cet intervalle : contradiction.
2. Si $F$ n'est pas fermé, son complémentaire n'est pas ouvert. Il existe $\ell \notin F$ tel que chaque intervalle $\left]\ell - \frac{1}{n}\ ;\ \ell + \frac{1}{n}\right[$ contienne un point $x_n$ de $F$.
3. La suite $(x_n)$ d'éléments de $F$ converge vers $\ell \notin F$ : la propriété est fausse.
:::

:::definition Adhérence, intérieur, frontière
• $a$ est **adhérent** à $A$ si tout intervalle $]a - \rho\ ;\ a + \rho[$ rencontre $A$, c'est-à-dire si $a$ est la limite d'une suite de $A$. L'ensemble de ces points est l'**adhérence** $\overline{A}$ : c'est le plus petit fermé qui contient $A$.
• $a$ est **intérieur** à $A$ si un intervalle $]a - \rho\ ;\ a + \rho[$ est contenu dans $A$. L'ensemble de ces points est l'**intérieur** $\mathring{A}$ : c'est le plus grand ouvert contenu dans $A$.
• La **frontière** de $A$ est $\overline{A} \setminus \mathring{A}$.
:::

:::exemple

| $A$ | $\overline{A}$ | $\mathring{A}$ | frontière |
|:---|:---|:---|:---|
| $[0 ; 1[$ | $[0 ; 1]$ | $]0 ; 1[$ | $\{0, 1\}$ |
| $[0 ; 1] \cup \{2\}$ | $[0 ; 1] \cup \{2\}$ | $]0 ; 1[$ | $\{0, 1, 2\}$ |
| $\mathbb{Z}$ | $\mathbb{Z}$ | $\emptyset$ | $\mathbb{Z}$ |
| $\mathbb{Q}$ | $\mathbb{R}$ | $\emptyset$ | $\mathbb{R}$ |
:::

:::propriete
$A$ est fermé si et seulement si $\overline{A} = A$, ouvert si et seulement si $\mathring{A} = A$, et dense dans $\mathbb{R}$ si et seulement si $\overline{A} = \mathbb{R}$.
:::

:::remarque
Un segment $[a ; b]$ est fermé et borné. De toute suite d'éléments de $[a ; b]$, on peut extraire une suite qui converge dans $[a ; b]$ : c'est le théorème de Bolzano-Weierstrass (chapitre L1-SUI). Ne pas confondre l'adhérence d'un **ensemble** avec une valeur d'adhérence d'une **suite**.
:::

:::question Une partie qui n'est pas ouverte est-elle fermée ?
Non : $[0 ; 1[$ n'est ni ouverte ni fermée. Et $\mathbb{R}$ est à la fois ouvert et fermé.
:::`
      },
      {
        title: r`7. Les sous-groupes de $\mathbb{R}$ : réguliers ou denses`,
        content: r`:::definition
Un **sous-groupe** de $(\mathbb{R}, +)$ est une partie $G$ non vide telle que $x - y \in G$ pour tous $x, y \in G$. Il contient alors $0$, ainsi que les opposés et les sommes de ses éléments.
:::

:::exemple
$\{0\}$, $\mathbb{Q}$, $3\mathbb{Z} = \{\dots, -3, 0, 3, 6, \dots\}$ et $\mathbb{Z} + \sqrt{2}\,\mathbb{Z} = \{p + q\sqrt{2} \mid p, q \in \mathbb{Z}\}$ sont des sous-groupes.
:::

:::theoreme
Un sous-groupe $G$ de $(\mathbb{R}, +)$ est :
• soit de la forme $a\mathbb{Z}$, avec $a \ge 0$ : ses éléments sont régulièrement espacés ;
• soit dense dans $\mathbb{R}$.
:::

:::idee
On regarde le plus petit pas possible dans $G$ : $a = \inf\{g \in G \mid g > 0\}$. S'il est strictement positif, il donne tout $G$. S'il est nul, on peut avancer par pas aussi petits que l'on veut.
:::

:::demonstration
1. **Mise en place.** Si $G = \{0\}$, alors $G = 0\mathbb{Z}$. Sinon, $G$ contient un réel non nul et son opposé, donc un réel strictement positif. Le nombre $a$ existe, et $a \ge 0$.
2. **Si $a > 0$, alors $a \in G$.** Sinon, il existe $g_1 \in G$ avec $a < g_1 < 2a$, puis $g_2 \in G$ avec $a < g_2 < g_1$. Alors $g_1 - g_2 \in G$ et $0 < g_1 - g_2 < a$ : impossible. Donc $a\mathbb{Z} \subset G$.
3. **Si $a > 0$, alors $G = a\mathbb{Z}$.** Soit $g \in G$ et $k = \left\lfloor \frac{g}{a} \right\rfloor$. Le reste $\rho = g - ka$ est dans $G$ et $0 \le \rho < a$. Par définition de $a$, $\rho = 0$. Donc $g = ka$.
4. **Si $a = 0$, alors $G$ est dense.** Soient $x < y$. Il existe $g \in G$ avec $0 < g < y - x$. On pose $k = \left\lfloor \frac{x}{g} \right\rfloor + 1$. Alors $x < kg \le x + g < y$, et $kg \in G$.
:::

:::exemple $\mathbb{Z} + \sqrt{2}\,\mathbb{Z}$ est dense
Sinon, il serait égal à $a\mathbb{Z}$ avec $a > 0$. Il contient $1$ et $\sqrt{2}$, donc $1 = pa$ et $\sqrt{2} = qa$ avec $p, q$ entiers et $p \neq 0$. On aurait $\sqrt{2} = \dfrac{q}{p}$, rationnel : absurde.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer une borne supérieure ou inférieure',
        example: r`Déterminer, s'ils existent, $\sup A$, $\inf A$, $\max A$ et $\min A$ pour $A = \left\{\dfrac{2n - 1}{n + 1} \mid n \in \mathbb{N}\right\}$.`,
        steps: [
          r`**Réécrire.** $\dfrac{2n - 1}{n + 1} = \dfrac{2(n + 1) - 3}{n + 1} = 2 - \dfrac{3}{n + 1}$. L'expression augmente quand $n$ augmente et s'approche de $2$.`,
          r`**Majorant.** $\dfrac{3}{n + 1} > 0$, donc $2$ majore $A$.`,
          r`**Caractérisation.** Soit $\varepsilon > 0$. On veut $2 - \dfrac{3}{n + 1} > 2 - \varepsilon$, soit $n + 1 > \dfrac{3}{\varepsilon}$. Un tel $n$ existe par Archimède. Donc $\sup A = 2$.`,
          r`**Maximum.** $2 \notin A$, car $\dfrac{3}{n + 1} \neq 0$ : pas de maximum.`,
          r`**Conclusion pour l'autre bord.** $\dfrac{3}{n + 1} \le 3$, avec égalité pour $n = 0$. Donc $\min A = \inf A = -1$.`
        ]
      },
      {
        title: 'Méthode : Raisonner avec la partie entière',
        example: r`Montrer que $\left\lfloor \dfrac{\lfloor nx \rfloor}{n} \right\rfloor = \lfloor x \rfloor$ pour tout $x \in \mathbb{R}$ et tout $n \in \mathbb{N}^*$.`,
        steps: [
          r`**Nommer et encadrer.** On pose $m = \lfloor x \rfloor$. Alors $m \le x < m + 1$, donc $nm \le nx < nm + n$.`,
          r`**Passer à la partie entière.** $nm$ est un entier inférieur ou égal à $nx$, donc $nm \le \lfloor nx \rfloor$. De plus, $\lfloor nx \rfloor \le nx < nm + n$.`,
          r`**Diviser par $n > 0$.** $m \le \dfrac{\lfloor nx \rfloor}{n} < m + 1$, avec $m$ entier.`,
          r`**Conclure par unicité.** $m$ est la partie entière de $\dfrac{\lfloor nx \rfloor}{n}$. Contrôle avec $x = 2{,}7$ et $n = 3$ : $\lfloor 8{,}1 \rfloor = 8$ et $\left\lfloor \frac{8}{3} \right\rfloor = 2$.`
        ]
      },
      {
        title: 'Méthode : Démontrer qu\'une partie est dense',
        example: r`Montrer que $D = \left\{\dfrac{p}{2^n} \mid p \in \mathbb{Z},\ n \in \mathbb{N}\right\}$ est dense dans $\mathbb{R}$.`,
        steps: [
          r`**Partir d'un intervalle quelconque.** Soient $a < b$. On cherche un élément de $D$ dans $]a ; b[$.`,
          r`**Choisir un pas assez petit.** Comme $2^n \ge n$, il existe $n$ tel que $2^n > \dfrac{1}{b - a}$ (Archimède). Alors $\dfrac{1}{2^n} < b - a$.`,
          r`**Prendre le premier pas après $a$.** On pose $p = \lfloor 2^na \rfloor + 1$. Alors $2^na < p \le 2^na + 1 < 2^nb$.`,
          r`**Conclure.** $a < \dfrac{p}{2^n} < b$ et $\dfrac{p}{2^n} \in D$ : $D$ est dense dans $\mathbb{R}$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une égalité entre deux bornes',
        example: r`Soient $A$ et $B$ deux parties non vides et majorées. On note $A + B = \{a + b \mid a \in A,\ b \in B\}$. Montrer que $\sup(A + B) = \sup A + \sup B$.`,
        steps: [
          r`**Première inégalité.** Pour $a \in A$ et $b \in B$, $a + b \le \sup A + \sup B$. Donc $\sup A + \sup B$ majore $A + B$, et $\sup(A + B) \le \sup A + \sup B$.`,
          r`**Seconde inégalité.** On fixe $b \in B$. Pour tout $a \in A$, $a \le \sup(A + B) - b$. Donc $\sup A \le \sup(A + B) - b$.`,
          r`**Recommencer avec $b$.** Pour tout $b \in B$, $b \le \sup(A + B) - \sup A$. Donc $\sup B \le \sup(A + B) - \sup A$.`,
          r`**Conclure.** Les deux inégalités donnent l'égalité. Contrôle avec $A = [0 ; 1[$ et $B = [0 ; 2]$ : $A + B = [0 ; 3[$, et $1 + 2 = 3$.`
        ]
      }
    ],
    traps: [
      r`Borne supérieure et maximum sont différents : $\max A$ n'existe que si $\sup A \in A$.`,
      r`Une inégalité stricte devient large à la borne : de $x < M$ pour tout $x \in A$, on ne tire que $\sup A \le M$.`,
      r`Avant d'écrire $\sup A$, vérifier que $A$ est non vide **et** majorée.`,
      r`$\lfloor -2{,}5 \rfloor = -3$, et non $-2$. En général, $\lfloor -x \rfloor \neq -\lfloor x \rfloor$.`,
      r`La somme ou le produit de deux irrationnels peut être rationnel. Et $ax$ est irrationnel seulement si le rationnel $a$ est **non nul**.`,
      r`« Non ouvert » ne veut pas dire « fermé ».`
    ],
    recap: [
      r`Toute partie de $\mathbb{R}$ non vide et majorée a une borne supérieure. C'est faux dans $\mathbb{Q}$.`,
      r`$M = \sup A$ : $M$ majore $A$, et pour tout $\varepsilon > 0$, un élément de $A$ dépasse $M - \varepsilon$.`,
      r`Inégalités triangulaires : $|x + y| \le |x| + |y|$ et $\big||x| - |y|\big| \le |x - y|$.`,
      r`Archimède : pour $a > 0$ et $x \in \mathbb{R}$, il existe $n$ tel que $na > x$.`,
      r`$\lfloor x \rfloor$ est l'entier $n$ tel que $n \le x < n + 1$.`,
      r`$\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$ sont denses : tout intervalle $]a ; b[$ en contient.`,
      r`$F$ fermé : la limite de toute suite convergente de $F$ est dans $F$.`,
      r`Un sous-groupe de $\mathbb{R}$ est de la forme $a\mathbb{Z}$, ou bien dense.`
    ],
    flashcards: [
      { q: r`Énoncer la caractérisation en $\varepsilon$ de $M = \sup A$.`, a: r`Pour tout $x \in A$, $x \le M$ ; et pour tout $\varepsilon > 0$, il existe $x \in A$ tel que $x > M - \varepsilon$.` },
      { q: r`Quelle propriété distingue $\mathbb{R}$ de $\mathbb{Q}$ ?`, a: r`La propriété de la borne supérieure : toute partie non vide et majorée de $\mathbb{R}$ admet une borne supérieure dans $\mathbb{R}$.` },
      { q: r`Définir la partie entière $\lfloor x \rfloor$.`, a: r`L'unique entier $n \in \mathbb{Z}$ tel que $n \le x < n + 1$.` },
      { q: r`Énoncer la propriété d'Archimède.`, a: r`Pour tout $a > 0$ et tout $x \in \mathbb{R}$, il existe $n \in \mathbb{N}$ tel que $na > x$.` },
      { q: r`Quelle est l'idée de la preuve de la densité de $\mathbb{Q}$ ?`, a: r`Choisir un pas $\frac{1}{q}$ plus petit que $b - a$, puis $p = \lfloor qa \rfloor + 1$ : alors $a < \frac{p}{q} < b$.` },
      { q: r`Comment caractériser une partie fermée de $\mathbb{R}$ avec des suites ?`, a: r`Toute suite d'éléments de $F$ qui converge a sa limite dans $F$.` },
      { q: r`Donner l'adhérence et l'intérieur de $[0 ; 1[$ et de $\mathbb{Q}$.`, a: r`$[0 ; 1]$ et $]0 ; 1[$ ; $\mathbb{R}$ et $\emptyset$.` }
    ]
  };
})();
