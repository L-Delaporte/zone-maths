/**
 * Cours L3-ANN : anneaux, idéaux, polynômes et corps. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-ANN'] = {
    title: r`L3-ANN : Anneaux, idéaux, anneaux principaux et factoriels, polynômes`,
    domain: 'Algèbre Commutative',
    intro: r`Les entiers et les polynômes se ressemblent : division euclidienne, PGCD, décomposition en facteurs « premiers ». Ce n'est pas un hasard. Ce sont deux exemples d'une même structure, celle d'**anneau principal**.

**Les deux questions du chapitre :** dans quels anneaux peut-on faire de l'arithmétique comme dans $\mathbb{Z}$ ? Et comment fabriquer de nouveaux corps, par exemple un corps à $4$ éléments, en prenant un quotient ?`,
    prerequis: [
      { id: 'L3-GRP1', pour: 'quotient d\'un groupe, théorème d\'isomorphisme' },
      { id: 'L1-CMP', pour: 'division euclidienne et racines des polynômes' },
      { id: 'L1-EV1', pour: 'base et dimension d\'un espace vectoriel' }
    ],
    objectives: [
      r`Reconnaître un idéal, calculer dans un quotient $A/I$ et l'identifier avec le théorème d'isomorphisme.`,
      r`Décider si un idéal est premier ou maximal à l'aide du quotient.`,
      r`Démontrer qu'un anneau euclidien est principal, et situer les anneaux factoriels.`,
      r`Appliquer le théorème des restes chinois.`,
      r`Montrer qu'un polynôme est irréductible : racines, critère d'Eisenstein, réduction modulo $p$.`,
      r`Calculer le degré d'une extension de corps et le polynôme minimal d'un nombre.`,
      r`Construire un corps fini et connaître la structure de $\mathbb{F}_q$.`
    ],
    keyPoints: [
      {
        title: r`1. Anneaux et morphismes`,
        content: r`Dans tout le chapitre, les anneaux sont **commutatifs** et **unitaires**.

:::definition Anneau
Un **anneau** $A$ est un ensemble muni d'une addition et d'une multiplication telles que :
• $(A, +)$ est un groupe abélien, de neutre $0$ ;
• la multiplication est associative, commutative, et a un neutre $1$ ;
• $a(b + c) = ab + ac$ pour tous $a, b, c$.
:::

Dans un anneau, on ne peut pas toujours diviser. Les éléments par lesquels on peut diviser ont un nom.

:::definition Trois mots à distinguer
• Un élément $a$ est **inversible** s'il existe $b$ tel que $ab = 1$. L'ensemble des inversibles est noté $A^{\times}$ ; c'est un groupe pour la multiplication.
• $A$ est **intègre** si $A \neq \{0\}$ et si $ab = 0$ entraîne $a = 0$ ou $b = 0$.
• $A$ est un **corps** si $A \neq \{0\}$ et si tout élément non nul est inversible.
:::

Un corps est toujours intègre : si $ab = 0$ et $a \neq 0$, on multiplie par $a^{-1}$ et on trouve $b = 0$.

:::exemple
• $\mathbb{Z}$ est intègre. Ses inversibles sont $1$ et $-1$ : ce n'est pas un corps.
• $\mathbb{Z}/6\mathbb{Z}$ n'est pas intègre : $\bar{2} \times \bar{3} = \bar{0}$.
• $\mathbb{K}[X]$ est intègre. Ses inversibles sont les constantes non nulles.
:::

:::propriete Inversibles de $\mathbb{Z}/n\mathbb{Z}$
$\bar{k}$ est inversible si et seulement si $k \wedge n = 1$. Il y a donc $\varphi(n)$ inversibles.
:::

La raison est le théorème de Bézout : $ku + nv = 1$ signifie $\bar{k}\bar{u} = \bar{1}$.

:::definition Morphisme d'anneaux
Une application $f : A \to B$ entre deux anneaux est un **morphisme d'anneaux** si, pour tous $a, b \in A$ :
• $f(a + b) = f(a) + f(b)$ ;
• $f(ab) = f(a)f(b)$ ;
• $f(1_A) = 1_B$.
:::

:::attention La condition $f(1_A) = 1_B$ est nécessaire
L'application nulle vérifie les deux premières conditions, mais ce n'est pas un morphisme d'anneaux dès que $B \neq \{0\}$.
:::

:::remarque Corps des fractions
Tout anneau intègre $A$ est contenu dans un plus petit corps, formé des fractions $\frac{a}{b}$ avec $b \neq 0$. C'est son **corps des fractions**. Celui de $\mathbb{Z}$ est $\mathbb{Q}$ ; celui de $\mathbb{K}[X]$ est le corps $\mathbb{K}(X)$ des fractions rationnelles.
:::`
      },
      {
        title: r`2. Idéaux et anneaux quotients`,
        content: r`Calculer modulo $n$, c'est décider que les multiples de $n$ comptent pour zéro. Un **idéal** est une partie que l'on peut ainsi « annuler » sans casser les calculs.

:::definition Idéal
Une partie $I$ de $A$ est un **idéal** si :
• $(I, +)$ est un sous-groupe de $(A, +)$ ;
• pour tout $a \in A$ et tout $x \in I$, on a $ax \in I$.

L'idéal **engendré** par $x$ est l'ensemble de ses multiples : $(x) = \{ax \mid a \in A\}$.
:::

:::exemple
• Les idéaux de $\mathbb{Z}$ sont les $n\mathbb{Z}$.
• Les polynômes de $\mathbb{R}[X]$ qui s'annulent en $2$ forment un idéal : c'est $(X - 2)$.
• Un idéal qui contient $1$, ou un élément inversible, est égal à $A$. Un corps n'a donc que deux idéaux : $\{0\}$ et lui-même.
:::

:::theoreme Anneau quotient
Soit $I$ un idéal de $A$. Les classes $\bar{x} = x + I$ forment un anneau $A/I$ pour les opérations
$$\bar{x} + \bar{y} = \overline{x + y} \quad \text{et} \quad \bar{x}\,\bar{y} = \overline{xy}.$$
:::

:::demonstration
L'addition est celle du groupe quotient. Pour la multiplication, il faut vérifier que le résultat ne dépend pas des représentants.
1. Soient $x' = x + i$ et $y' = y + j$ avec $i, j \in I$.
2. On développe : $x'y' = xy + xj + iy + ij$.
3. Les trois derniers termes sont dans $I$, car $I$ est stable par multiplication par un élément quelconque de $A$. Donc $\overline{x'y'} = \overline{xy}$.
:::

:::theoreme Théorème d'isomorphisme
Soit $f : A \to B$ un morphisme d'anneaux. Son noyau est un idéal de $A$, son image est un sous-anneau de $B$, et
$$A/\text{Ker}(f) \simeq \text{Im}(f).$$
:::

La démonstration est la même que pour les groupes : l'isomorphisme est $\bar{x} \mapsto f(x)$, et il respecte aussi les produits.

:::exemple Retrouver $\mathbb{C}$
L'application $P \mapsto P(i)$, de $\mathbb{R}[X]$ dans $\mathbb{C}$, est un morphisme. Il est surjectif : $a + bi$ est l'image de $a + bX$. Son noyau est l'idéal $(X^2 + 1)$. Donc $\mathbb{R}[X]/(X^2 + 1) \simeq \mathbb{C}$ : la classe de $X$ joue le rôle de $i$.
:::

:::question Dans $\mathbb{R}[X]/(X^2 + 1)$, on note $x$ la classe de $X$. Que vaut $(1 + x)^2$ ?
$x^2 + 1 = 0$, donc $x^2 = -1$. Alors $(1 + x)^2 = 1 + 2x + x^2 = 2x$. C'est bien l'égalité $(1 + i)^2 = 2i$.
:::`
      },
      {
        title: r`3. Idéaux premiers et idéaux maximaux`,
        content: r`Quand le quotient $A/I$ est-il intègre ? Quand est-il un corps ? La réponse se lit sur l'idéal.

:::definition
• Un idéal $P \neq A$ est **premier** si $ab \in P$ entraîne $a \in P$ ou $b \in P$.
• Un idéal $M \neq A$ est **maximal** si les seuls idéaux qui contiennent $M$ sont $M$ et $A$.
:::

:::theoreme Lire l'idéal sur le quotient
• $P$ est premier si et seulement si $A/P$ est **intègre**.
• $M$ est maximal si et seulement si $A/M$ est un **corps**.
:::

:::demonstration
1. **Premier.** Dans $A/P$, $\bar{a}\bar{b} = \bar{0}$ signifie $ab \in P$, et $\bar{a} = \bar{0}$ signifie $a \in P$. Les deux propriétés disent donc la même chose.
2. **Maximal entraîne corps.** Soit $x \notin M$. L'idéal $M + (x)$ contient strictement $M$, donc il est égal à $A$. On écrit $1 = m + ax$ avec $m \in M$. Dans le quotient, $\bar{a}\bar{x} = \bar{1}$ : $\bar{x}$ est inversible.
3. **Corps entraîne maximal.** Soit $I$ un idéal qui contient strictement $M$, et $x \in I \setminus M$. Comme $\bar{x} \neq \bar{0}$, il existe $a$ tel que $ax - 1 \in M \subset I$. Or $ax \in I$, donc $1 \in I$ et $I = A$.
:::

:::corollaire
Tout idéal maximal est premier, car un corps est intègre.
:::

:::exemple Dans $\mathbb{Z}$
$p\mathbb{Z}$ est maximal quand $p$ est un nombre premier. L'idéal $\{0\}$ est premier, car $\mathbb{Z}$ est intègre, mais il n'est pas maximal. Donc, pour $n \ge 2$, $\mathbb{Z}/n\mathbb{Z}$ est un corps si et seulement si $n$ est premier.
:::

:::contre-exemple Premier mais pas maximal
Dans $\mathbb{Z}[X]$, l'application $P \mapsto P(0)$ donne $\mathbb{Z}[X]/(X) \simeq \mathbb{Z}$. C'est un anneau intègre, mais pas un corps. Donc $(X)$ est premier sans être maximal. En effet, $(X) \subsetneq (2, X) \subsetneq \mathbb{Z}[X]$.
:::

:::question L'idéal $(X^2 - 1)$ de $\mathbb{R}[X]$ est-il premier ?
Non. $(X - 1)(X + 1)$ appartient à l'idéal, mais ni $X - 1$ ni $X + 1$ n'y est : leur degré est plus petit que $2$. Le quotient n'est pas intègre.
:::`
      },
      {
        title: r`4. Anneaux euclidiens et anneaux principaux`,
        content: r`:::definition
• Un anneau intègre est **principal** si tout idéal est engendré par un seul élément.
• Un anneau intègre est **euclidien** s'il existe une application $v : A \setminus \{0\} \to \mathbb{N}$ (un **stathme**) qui permet la division : pour tout $a$ et tout $b \neq 0$, il existe $q, s \in A$ tels que
$$\begin{aligned}&a = bq + s, \\ &\text{avec } s = 0 \text{ ou } v(s) < v(b).\end{aligned}$$
:::

:::exemple
• $\mathbb{Z}$, avec $v(n) = |n|$.
• $\mathbb{K}[X]$, avec $v(P) = \deg P$, quand $\mathbb{K}$ est un corps.
• $\mathbb{Z}[i]$, l'anneau des entiers de Gauss, avec $v(a + ib) = a^2 + b^2$.
:::

:::theoreme
Tout anneau euclidien est principal. En particulier, $\mathbb{Z}$ et $\mathbb{K}[X]$ sont principaux.
:::

:::demonstration
1. Soit $I$ un idéal. Si $I = \{0\}$, alors $I = (0)$.
2. Sinon, on choisit dans $I \setminus \{0\}$ un élément $b$ dont le stathme $v(b)$ est le plus petit possible. On a $(b) \subset I$.
3. Soit $a \in I$. On divise : $a = bq + s$. Alors $s = a - bq \in I$.
4. Si $s \neq 0$, alors $v(s) < v(b)$ avec $s \in I$ : cela contredit le choix de $b$. Donc $s = 0$ et $a = bq \in (b)$.
5. Ainsi $I = (b)$.
:::

La démonstration est la même que pour les sous-groupes de $\mathbb{Z}$. Elle fournit aussi une conséquence très utile.

:::corollaire PGCD et Bézout
Dans un anneau principal, l'idéal $(a) + (b)$ est engendré par un élément $d$, qui est un PGCD de $a$ et $b$. Il existe donc $u, v$ tels que $au + bv = d$.
:::

:::exemple
Dans $\mathbb{R}[X]$, $(X^2 - 1) + (X^2 - 3X + 2) = (X - 1)$, car $X^2 - 1 = (X - 1)(X + 1)$ et $X^2 - 3X + 2 = (X - 1)(X - 2)$.
:::

:::contre-exemple $\mathbb{Z}[X]$ n'est pas principal
Supposons $(2, X) = (D)$. Alors $D$ divise $2$ et $X$, donc $D = \pm 1$ et l'idéal serait $\mathbb{Z}[X]$ tout entier. Mais le coefficient constant de $2U + XV$ est toujours pair : $1 \notin (2, X)$. C'est une contradiction.
:::

:::question Où la démonstration échoue-t-elle pour $\mathbb{Z}[X]$ ?
À la division. Pour diviser par un polynôme, il faut diviser par son coefficient dominant. Dans $\mathbb{Z}$, seuls $1$ et $-1$ sont inversibles. On ne peut pas diviser $X$ par $2$.
:::`
      },
      {
        title: r`5. Irréductibles et anneaux factoriels`,
        content: r`On cherche l'équivalent des nombres premiers. Deux définitions sont possibles, et elles ne coïncident pas toujours.

:::definition
Soit $A$ intègre, et $p \in A$ non nul et non inversible.
• $p$ est **irréductible** si $p = ab$ entraîne que $a$ ou $b$ est inversible.
• $p$ est **premier** si $p \mid ab$ entraîne $p \mid a$ ou $p \mid b$.

Deux éléments $a$ et $b$ sont **associés** si $a = ub$ avec $u$ inversible.
:::

:::propriete
Dans un anneau intègre, tout élément premier est irréductible.
:::

:::demonstration
1. Soit $p$ premier et $p = ab$. Alors $p$ divise $ab$, donc par exemple $p \mid a$ : $a = pc$.
2. On remplace : $p = pcb$. Comme $A$ est intègre et $p \neq 0$, on simplifie : $1 = cb$. Donc $b$ est inversible.
:::

:::definition Anneau factoriel
Un anneau intègre est **factoriel** si tout élément non nul et non inversible est un produit d'irréductibles, de façon unique à l'ordre et aux inversibles près.
:::

Dans un anneau factoriel, « irréductible » et « premier » signifient la même chose, et les PGCD existent.

:::theoreme Hiérarchie (admis)
$$\begin{aligned}\text{euclidien} &\Rightarrow \text{principal} \\ &\Rightarrow \text{factoriel} \Rightarrow \text{intègre.}\end{aligned}$$
De plus, si $A$ est factoriel, alors $A[X]$ est factoriel (théorème de Gauss).
:::

<svg class="geo-svg-figure" viewBox="0 0 380 240" width="380" height="240" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre cadres emboîtés. Du plus grand au plus petit : anneaux intègres, avec l’exemple Z[i√5] ; anneaux factoriels, avec Z[X] et K[X,Y] ; anneaux principaux ; anneaux euclidiens, avec Z, K[X] et Z[i]." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><rect x="6" y="6" width="368" height="228" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2" rx="8"/><text x="20" y="30" fill="var(--fig-violet, #7c3aed)" text-anchor="start" font-size="15" font-weight="700">Anneaux intègres</text><text x="360" y="30" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="14">Z[i√5]</text><rect x="18" y="56" width="344" height="166" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2" rx="8"/><text x="32" y="80" fill="var(--fig-orange, #b45309)" text-anchor="start" font-size="15" font-weight="700">Anneaux factoriels</text><text x="348" y="80" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="14">Z[X], K[X,Y]</text><rect x="30" y="106" width="320" height="104" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" rx="8"/><text x="44" y="130" fill="var(--fig-vert, #047857)" text-anchor="start" font-size="15" font-weight="700">Anneaux principaux</text><rect x="42" y="156" width="296" height="42" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" rx="8"/><text x="56" y="180" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="15" font-weight="700">Anneaux euclidiens</text><text x="324" y="180" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="14">Z, K[X], Z[i]</text></g></svg>

Aucune réciproque n'est vraie. $\mathbb{Z}[X]$ est factoriel sans être principal. Il existe aussi des anneaux principaux non euclidiens, plus difficiles à exhiber.

:::contre-exemple $\mathbb{Z}[i\sqrt{5}]$ n'est pas factoriel
On a deux décompositions :
$$6 = 2 \times 3 = (1 + i\sqrt{5})(1 - i\sqrt{5}).$$
1. On utilise la norme $N(a + ib\sqrt{5}) = a^2 + 5b^2$, qui vérifie $N(zz') = N(z)N(z')$. Un élément est inversible si et seulement si sa norme vaut $1$.
2. Les normes de $2$, $3$ et $1 \pm i\sqrt{5}$ sont $4$, $9$ et $6$. Un facteur non trivial aurait pour norme $2$ ou $3$ : c'est impossible, car $a^2 + 5b^2$ ne prend jamais ces valeurs.
3. Les quatre facteurs sont donc irréductibles. Les inversibles sont $1$ et $-1$, donc $2$ n'est associé ni à $1 + i\sqrt{5}$ ni à $1 - i\sqrt{5}$ : la décomposition n'est pas unique.
:::

:::question Dans $\mathbb{Z}[i\sqrt{5}]$, l'élément $2$ est-il premier ?
Non. Il divise $6 = (1 + i\sqrt{5})(1 - i\sqrt{5})$, mais il ne divise aucun des deux facteurs. $2$ est donc irréductible sans être premier.
:::`
      },
      {
        title: r`6. Le théorème des restes chinois`,
        content: r`Un entier inconnu a pour reste $2$ modulo $7$ et $3$ modulo $11$. Peut-on le retrouver ? Oui, modulo $77$.

:::theoreme Dans $\mathbb{Z}$
Si $m \wedge n = 1$, l'application $\bar{x} \mapsto (x \bmod m, \; x \bmod n)$ est un isomorphisme d'anneaux :
$$\mathbb{Z}/mn\mathbb{Z} \simeq \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}.$$
:::

Le même énoncé vaut dans tout anneau. « Premiers entre eux » devient $I + J = A$ : on dit que $I$ et $J$ sont **comaximaux**. On note $IJ$ l'idéal engendré par les produits $xy$, avec $x \in I$ et $y \in J$.

:::theoreme Dans un anneau
Si $I + J = A$, alors $I \cap J = IJ$ et $A/(I \cap J) \simeq A/I \times A/J$.
:::

:::demonstration
1. On écrit $1 = u + v$ avec $u \in I$ et $v \in J$. Alors $v \equiv 1$ modulo $I$ et $v \equiv 0$ modulo $J$. De même, $u \equiv 0$ modulo $I$ et $u \equiv 1$ modulo $J$.
2. Soit $\psi : A \to A/I \times A/J$, $x \mapsto (\bar{x}, \bar{x})$. Son noyau est $I \cap J$.
3. $\psi$ est surjectif : $\psi(av + bu) = (\bar{a}, \bar{b})$. Le théorème d'isomorphisme donne le résultat.
4. On a toujours $IJ \subset I \cap J$. Réciproquement, si $x \in I \cap J$, alors $x = xu + xv$, et les deux termes sont dans $IJ$.
:::

:::corollaire
• Si $m \wedge n = 1$, alors $\varphi(mn) = \varphi(m)\varphi(n)$, car l'isomorphisme échange les inversibles.
• Si $P$ et $Q$ sont premiers entre eux dans $\mathbb{K}[X]$, alors $\mathbb{K}[X]/(PQ) \simeq \mathbb{K}[X]/(P) \times \mathbb{K}[X]/(Q)$. Avec des facteurs $X - a_i$ distincts, on retrouve l'interpolation de Lagrange.
:::

:::exemple
$\varphi(12) = \varphi(4)\varphi(3) = 2 \times 2 = 4$. Les inversibles de $\mathbb{Z}/12\mathbb{Z}$ sont bien $\bar{1}, \bar{5}, \bar{7}, \overline{11}$.
:::

:::question A-t-on $\mathbb{Z}/4\mathbb{Z} \simeq \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ ?
Non : $2$ et $2$ ne sont pas premiers entre eux. Dans le premier anneau, $\bar{1} + \bar{1} \neq \bar{0}$. Dans le second, $x + x = 0$ pour tout $x$.
:::`
      },
      {
        title: r`7. Comment montrer qu'un polynôme est irréductible ?`,
        content: r`Soit $\mathbb{K}$ un corps. Un polynôme de degré au moins $1$ est irréductible dans $\mathbb{K}[X]$ s'il n'est pas le produit de deux polynômes de degrés strictement plus petits.

:::attention Le corps compte
$X^2 - 2$ est irréductible dans $\mathbb{Q}[X]$, mais pas dans $\mathbb{R}[X]$ : $X^2 - 2 = (X - \sqrt{2})(X + \sqrt{2})$.
:::

:::propriete Premiers réflexes
• Tout polynôme de degré $1$ est irréductible.
• En degré $2$ ou $3$ : irréductible si et seulement s'il n'a pas de racine dans $\mathbb{K}$.
• Dans $\mathbb{C}[X]$, les irréductibles sont ceux de degré $1$. Dans $\mathbb{R}[X]$, il y a aussi ceux de degré $2$ à discriminant strictement négatif.
:::

Pour un polynôme à coefficients entiers, trois outils donnent l'irréductibilité **dans $\mathbb{Q}[X]$**. On note $P = a_nX^n + \dots + a_1X + a_0 \in \mathbb{Z}[X]$, avec $a_n \neq 0$.

:::propriete Racines rationnelles
Si la fraction irréductible $\frac{u}{v}$ est racine de $P$, alors $u$ divise $a_0$ et $v$ divise $a_n$.
:::

:::theoreme Critère d'Eisenstein
On suppose $n \ge 1$. S'il existe un nombre premier $p$ tel que :
• $p$ ne divise pas $a_n$ ;
• $p$ divise tous les autres coefficients $a_0, \dots, a_{n-1}$ ;
• $p^2$ ne divise pas $a_0$ ;

alors $P$ est irréductible dans $\mathbb{Q}[X]$.
:::

:::demonstration
1. Supposons $P = QR$ dans $\mathbb{Q}[X]$, avec $Q$ et $R$ de degrés $k, l \ge 1$. D'après le lemme de Gauss, on peut choisir $Q$ et $R$ dans $\mathbb{Z}[X]$.
2. On réduit modulo $p$ : $\bar{Q}\bar{R} = \bar{P} = \bar{a}_nX^n$, avec $\bar{a}_n \neq \bar{0}$. Donc $\bar{Q}$ et $\bar{R}$ sont des monômes, $\bar{Q} = \bar{c}X^k$ et $\bar{R} = \bar{d}X^l$.
3. Comme $k, l \ge 1$, les coefficients constants de $Q$ et de $R$ sont divisibles par $p$.
4. Leur produit $a_0$ est donc divisible par $p^2$ : c'est une contradiction.
:::

:::theoreme Réduction modulo $p$
Soit $p$ un nombre premier qui ne divise pas $a_n$. Si $\bar{P}$ est irréductible dans $\mathbb{F}_p[X]$, où $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$, alors $P$ est irréductible dans $\mathbb{Q}[X]$.
:::

:::exemple
• $X^5 - 6X + 3$ : Eisenstein avec $p = 3$, donc irréductible dans $\mathbb{Q}[X]$.
• $X^n - 2$ : Eisenstein avec $p = 2$. Il existe donc des irréductibles de $\mathbb{Q}[X]$ de tout degré $n \ge 1$.
• $X^3 + X + 1$ n'a pas de racine dans $\mathbb{F}_2$ : il y est irréductible, donc il l'est aussi dans $\mathbb{Q}[X]$.
:::

**Par où commencer ?**

| Situation | Outil |
|:---|:---|
| Degré $2$ ou $3$ | Chercher une racine |
| Un nombre premier divise tous les coefficients sauf le dominant | Eisenstein |
| Rien d'évident | Réduire modulo $2$, puis $3$, … |
| Eisenstein échoue de peu | Remplacer $X$ par $X + 1$, puis réessayer |

:::question $P = (X^2 + 1)^2$ n'a pas de racine réelle. Est-il irréductible dans $\mathbb{R}[X]$ ?
Non : il est écrit comme un produit. « Pas de racine » ne suffit qu'en degré $2$ ou $3$. En degré $4$, un polynôme peut être le produit de deux facteurs de degré $2$ sans racine.
:::`
      },
      {
        title: r`8. Extensions de corps et degré`,
        content: r`Pour résoudre $X^2 - 2 = 0$, on agrandit $\mathbb{Q}$ en lui ajoutant $\sqrt{2}$. On veut mesurer la taille de cet agrandissement.

:::definition Extension et degré
Si un corps $\mathbb{K}$ est contenu dans un corps $\mathbb{L}$, on dit que $\mathbb{L}$ est une **extension** de $\mathbb{K}$. Alors $\mathbb{L}$ est un $\mathbb{K}$-espace vectoriel. Sa dimension est le **degré** de l'extension, noté $[\mathbb{L} : \mathbb{K}]$.
:::

:::exemple
• $[\mathbb{C} : \mathbb{R}] = 2$, car $(1, i)$ est une base.
• $\mathbb{Q}(\sqrt{2}) = \{a + b\sqrt{2} \mid a, b \in \mathbb{Q}\}$ est de degré $2$ sur $\mathbb{Q}$, de base $(1, \sqrt{2})$.
:::

:::definition Nombre algébrique, polynôme minimal
Soit $\alpha \in \mathbb{L}$. S'il existe $P \in \mathbb{K}[X]$ non nul tel que $P(\alpha) = 0$, on dit que $\alpha$ est **algébrique** sur $\mathbb{K}$. Sinon, il est **transcendant**.

Si $\alpha$ est algébrique, son **polynôme minimal** $\mu_\alpha$ est le polynôme unitaire de plus petit degré qui s'annule en $\alpha$.
:::

On note $\mathbb{K}(\alpha)$ le plus petit corps qui contient $\mathbb{K}$ et $\alpha$.

:::theoreme
Soit $\alpha$ algébrique sur $\mathbb{K}$, et $n = \deg \mu_\alpha$. Alors $\mu_\alpha$ est irréductible, et
$$\mathbb{K}(\alpha) \simeq \mathbb{K}[X]/(\mu_\alpha).$$
De plus, $(1, \alpha, \dots, \alpha^{n-1})$ est une base de $\mathbb{K}(\alpha)$, donc $[\mathbb{K}(\alpha) : \mathbb{K}] = n$.
:::

:::demonstration
1. Le morphisme $P \mapsto P(\alpha)$, de $\mathbb{K}[X]$ dans $\mathbb{L}$, a pour noyau $(\mu_\alpha)$ : c'est un idéal non nul d'un anneau principal, engendré par un élément de plus petit degré.
2. Si $\mu_\alpha = QR$, alors $Q(\alpha)R(\alpha) = 0$. Donc $Q$ ou $R$ s'annule en $\alpha$, et a le même degré que $\mu_\alpha$ : $\mu_\alpha$ est irréductible.
3. Un idéal qui contient $(\mu_\alpha)$ s'écrit $(D)$ avec $D \mid \mu_\alpha$ : c'est $(\mu_\alpha)$ ou $\mathbb{K}[X]$. Donc $(\mu_\alpha)$ est maximal et le quotient est un corps.
4. L'image du morphisme est un corps qui contient $\mathbb{K}$ et $\alpha$, et qui est contenu dans $\mathbb{K}(\alpha)$ : c'est $\mathbb{K}(\alpha)$.
5. Par division euclidienne par $\mu_\alpha$, toute classe a un unique représentant de degré strictement inférieur à $n$. Cela donne la base.
:::

**Reconnaître un polynôme minimal :** un polynôme unitaire et **irréductible** qui s'annule en $\alpha$ est le polynôme minimal de $\alpha$. Ainsi, $\sqrt[3]{2}$ a pour polynôme minimal $X^3 - 2$ sur $\mathbb{Q}$, et $[\mathbb{Q}(\sqrt[3]{2}) : \mathbb{Q}] = 3$.

:::theoreme Multiplicativité des degrés
Si $\mathbb{K} \subset \mathbb{L} \subset \mathbb{M}$ sont des corps et si les degrés sont finis, alors
$$[\mathbb{M} : \mathbb{K}] = [\mathbb{M} : \mathbb{L}] \times [\mathbb{L} : \mathbb{K}].$$
:::

:::demonstration
Soit $(e_i)$ une base de $\mathbb{L}$ sur $\mathbb{K}$ et $(f_j)$ une base de $\mathbb{M}$ sur $\mathbb{L}$. Montrons que les produits $e_if_j$ forment une base de $\mathbb{M}$ sur $\mathbb{K}$.
1. **Génératrice.** Soit $x \in \mathbb{M}$. On écrit $x = \sum_j y_jf_j$ avec $y_j \in \mathbb{L}$, puis $y_j = \sum_i a_{ij}e_i$ avec $a_{ij} \in \mathbb{K}$. Donc $x = \sum_{i,j} a_{ij}e_if_j$.
2. **Libre.** Si $\sum_{i,j} a_{ij}e_if_j = 0$, on regroupe : $\sum_j \left(\sum_i a_{ij}e_i\right)f_j = 0$. Les $f_j$ sont libres sur $\mathbb{L}$, donc $\sum_i a_{ij}e_i = 0$ pour chaque $j$.
3. Les $e_i$ sont libres sur $\mathbb{K}$, donc tous les $a_{ij}$ sont nuls.
:::

<svg class="geo-svg-figure" viewBox="0 0 350 185" width="350" height="185" style="width:100%; max-width:350px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Tour de corps : Q en bas, Q(√2) au milieu, Q(√2, √3) en haut. Chaque étage est de degré 2 et l’extension totale est de degré 4." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><text x="110" y="28" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">Q(√2, √3)</text><text x="110" y="98" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">Q(√2)</text><text x="110" y="168" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="17" font-weight="700">Q</text><line x1="110" y1="38" x2="110" y2="78" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="110" y1="108" x2="110" y2="148" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><text x="124" y="63" fill="var(--fig-bleu, #2563eb)" text-anchor="start">degré 2</text><text x="124" y="133" fill="var(--fig-bleu, #2563eb)" text-anchor="start">degré 2</text><path d="M206,24 L220,24 L220,164 L206,164" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><text x="230" y="99" fill="var(--fig-rouge, #dc2626)" text-anchor="start">degré 2 × 2 = 4</text></g></svg>

:::exemple Un argument de divisibilité
$\sqrt{2}$ n'appartient pas à $\mathbb{Q}(\sqrt[3]{2})$. Sinon, on aurait $\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\sqrt[3]{2})$, et $2$ diviserait $3$.
:::

On peut aussi partir du polynôme et fabriquer le corps.

:::theoreme Corps de rupture
Soit $P \in \mathbb{K}[X]$ de degré $n \ge 1$. L'anneau $\mathbb{K}[X]/(P)$ est un corps si et seulement si $P$ est **irréductible**. C'est alors une extension de $\mathbb{K}$ de degré $n$, où la classe de $X$ est une racine de $P$.
:::

:::demonstration
1. $\mathbb{K}[X]$ est principal. Un idéal qui contient $(P)$ s'écrit $(D)$ avec $D \mid P$.
2. Si $P$ est irréductible, $D$ est constant ou associé à $P$ : il n'y a que $\mathbb{K}[X]$ et $(P)$. Donc $(P)$ est maximal et le quotient est un corps.
3. Si $P = QR$ avec des degrés plus petits, alors $\bar{Q}\bar{R} = \bar{0}$ avec $\bar{Q}, \bar{R} \neq \bar{0}$ : le quotient n'est pas intègre.
:::

:::definition Corps de décomposition
Un **corps de décomposition** de $P$ est une extension de $\mathbb{K}$ où $P$ est produit de facteurs de degré $1$, et qui est engendrée par ses racines. On en obtient un en itérant des corps de rupture. Il est unique à isomorphisme près (admis).
:::

:::question Le corps de rupture $\mathbb{Q}(\sqrt[3]{2})$ est-il un corps de décomposition de $X^3 - 2$ ?
Non. Il est contenu dans $\mathbb{R}$, alors que $X^3 - 2$ a deux racines complexes non réelles, $j\sqrt[3]{2}$ et $j^2\sqrt[3]{2}$. Il faut ajouter $j$, racine de $X^2 + X + 1$. Le corps de décomposition $\mathbb{Q}(\sqrt[3]{2}, j)$ est de degré $3 \times 2 = 6$.
:::`
      },
      {
        title: r`9. Corps finis`,
        content: r`Les $\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$ sont des corps finis. Y en a-t-il d'autres ?

:::theoreme Cardinal
Le cardinal d'un corps fini est de la forme $q = p^n$, avec $p$ premier et $n \ge 1$. Réciproquement, pour chaque $q$ de cette forme, il existe un corps à $q$ éléments, unique à isomorphisme près. On le note $\mathbb{F}_q$.
:::

:::demonstration Pourquoi une puissance d'un nombre premier
1. Soit $\mathbb{F}$ un corps fini. Le morphisme $k \mapsto k \cdot 1$, de $\mathbb{Z}$ dans $\mathbb{F}$, n'est pas injectif car $\mathbb{F}$ est fini.
2. Son noyau est $p\mathbb{Z}$ avec $p \ge 1$. Le quotient $\mathbb{Z}/p\mathbb{Z}$ est isomorphe à un sous-anneau de $\mathbb{F}$, donc il est intègre : $p$ est premier. C'est la **caractéristique** de $\mathbb{F}$.
3. $\mathbb{F}$ est un espace vectoriel sur $\mathbb{F}_p$, de dimension finie $n$. Il a donc $p^n$ éléments.
:::

Il n'existe donc pas de corps à $6$ ou à $10$ éléments.

:::methode Construire $\mathbb{F}_{p^n}$ en pratique
On choisit un polynôme $P$ irréductible de degré $n$ dans $\mathbb{F}_p[X]$. Alors $\mathbb{F}_p[X]/(P)$ est un corps à $p^n$ éléments.
:::

:::exemple Le corps à $4$ éléments
$X^2 + X + 1$ n'a pas de racine dans $\mathbb{F}_2$ : il est irréductible. Notons $\alpha$ la classe de $X$. Alors $\mathbb{F}_4 = \{0, 1, \alpha, \alpha + 1\}$, avec $\alpha^2 = \alpha + 1$ (car $-1 = 1$).

On calcule $\alpha(\alpha + 1) = \alpha^2 + \alpha = 1$ : l'inverse de $\alpha$ est $\alpha + 1$.
:::

:::propriete Morphisme de Frobenius
Dans un corps $\mathbb{F}$ de caractéristique $p$ : $(x + y)^p = x^p + y^p$. Si $\mathbb{F}$ est fini, $x \mapsto x^p$ est un automorphisme de $\mathbb{F}$. Ses points fixes sont les éléments de $\mathbb{F}_p$.
:::

:::demonstration
1. Pour $1 \le k \le p - 1$, $p$ divise $\binom{p}{k}$. Tous les termes du milieu de la formule du binôme sont donc nuls.
2. L'application est un morphisme de corps, donc injectif. Un ensemble fini injecté dans lui-même est atteint en entier : elle est bijective.
3. Tout $x \in \mathbb{F}_p$ vérifie $x^p = x$ (théorème de Fermat). Le polynôme $X^p - X$ a au plus $p$ racines : ce sont les seules.
:::

:::demonstration Existence et unicité de $\mathbb{F}_q$
1. **Existence.** Soit $\mathbb{L}$ un corps de décomposition de $X^q - X$ sur $\mathbb{F}_p$. L'ensemble de ses racines est un corps : ce sont les points fixes de l'itérée $n$-ième du morphisme de Frobenius.
2. La dérivée de $X^q - X$ est $-1$ : les racines sont simples. Il y en a donc $q$.
3. **Unicité.** Dans un corps à $q$ éléments, le groupe multiplicatif a $q - 1$ éléments. Donc $x^{q-1} = 1$ si $x \neq 0$, et $x^q = x$ pour tout $x$.
4. C'est donc un corps de décomposition de $X^q - X$, et celui-ci est unique à isomorphisme près.
:::

:::theoreme Groupe multiplicatif
Le groupe $\mathbb{F}_q^{\times}$ est **cyclique** d'ordre $q - 1$. Il a donc $\varphi(q - 1)$ générateurs.
:::

:::demonstration
1. Soit $N = q - 1$ et $d$ un diviseur de $N$. Notons $N_d$ le nombre d'éléments d'ordre $d$.
2. S'il existe un élément $x$ d'ordre $d$, les $d$ éléments de $\langle x \rangle$ sont racines de $X^d - 1$. Ce polynôme a au plus $d$ racines dans un corps : ce sont donc toutes ses racines.
3. Les éléments d'ordre $d$ sont alors les générateurs de $\langle x \rangle$. Il y en a $\varphi(d)$. Donc $N_d = 0$ ou $N_d = \varphi(d)$.
4. On additionne sur les diviseurs : $\sum_{d \mid N} N_d = N = \sum_{d \mid N} \varphi(d)$. Donc $N_d = \varphi(d)$ pour tout $d$.
5. En particulier, $N_N = \varphi(N) \ge 1$ : il existe un élément d'ordre $N$.
:::

:::exemple Dans $\mathbb{F}_5$
$\bar{2}^1 = \bar{2}$, $\bar{2}^2 = \bar{4}$, $\bar{2}^3 = \bar{3}$, $\bar{2}^4 = \bar{1}$ : $\bar{2}$ est un générateur. Il y en a $\varphi(4) = 2$ : $\bar{2}$ et $\bar{3}$.
:::

:::question $\mathbb{F}_8$ contient-il $\mathbb{F}_4$ ?
Non. Si $\mathbb{F}_4 \subset \mathbb{F}_8$, la multiplicativité des degrés donnerait $3 = [\mathbb{F}_8 : \mathbb{F}_4] \times 2$ : c'est impossible. En général, $\mathbb{F}_{p^d} \subset \mathbb{F}_{p^n}$ si et seulement si $d$ divise $n$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Identifier un quotient et en déduire la nature de l\'idéal',
        example: r`Dans $\mathbb{Z}[X]$, l'idéal $I = (3, X)$ est-il premier ? maximal ?`,
        steps: [
          r`**Chercher un morphisme** qui annule $3$ et $X$ : $f : \mathbb{Z}[X] \to \mathbb{F}_3$, $f(P) = \overline{P(0)}$.`,
          r`**Surjectivité.** Les constantes $0$, $1$, $2$ ont pour images les trois éléments de $\mathbb{F}_3$.`,
          r`**Noyau.** $f(P) = \bar{0}$ si et seulement si $P(0)$ est un multiple de $3$, donc si $P = XQ + 3k$. C'est exactement $I$.`,
          r`**Théorème d'isomorphisme.** $\mathbb{Z}[X]/I \simeq \mathbb{F}_3$.`,
          r`**Conclusion.** Le quotient est un corps : $I$ est maximal, donc premier.`
        ]
      },
      {
        title: 'Méthode : Résoudre un système de congruences avec le théorème chinois',
        example: r`Résoudre dans $\mathbb{Z}$ : $x \equiv 2 \pmod 7$ et $x \equiv 3 \pmod{11}$.`,
        steps: [
          r`**Hypothèse.** $7 \wedge 11 = 1$ : il y a une unique solution modulo $77$.`,
          r`**Relation de Bézout.** L'algorithme d'Euclide donne $2 \times 11 - 3 \times 7 = 1$.`,
          r`**Deux entiers utiles.** $e_1 = 22$ vérifie $e_1 \equiv 1 \pmod 7$ et $e_1 \equiv 0 \pmod{11}$. $e_2 = -21$ vérifie $e_2 \equiv 0 \pmod 7$ et $e_2 \equiv 1 \pmod{11}$.`,
          r`**Recoller.** $x_0 = 2e_1 + 3e_2 = 44 - 63 = -19$ est une solution.`,
          r`**Conclusion.** Les solutions sont les entiers $x \equiv 58 \pmod{77}$.`,
          r`**Contrôle.** $58 = 8 \times 7 + 2$ et $58 = 5 \times 11 + 3$.`
        ]
      },
      {
        title: 'Méthode : Montrer l\'irréductibilité de $\\Phi_p$ par Eisenstein',
        example: r`Montrer que $\Phi_p(X) = X^{p-1} + X^{p-2} + \dots + X + 1$ est irréductible dans $\mathbb{Q}[X]$ pour $p$ premier.`,
        steps: [
          r`**Translater.** $P(X) \mapsto P(X + 1)$ conserve les degrés et les produits. Il suffit donc de montrer que $Q(X) = \Phi_p(X + 1)$ est irréductible.`,
          r`**Calculer.** $\Phi_p(X) = \dfrac{X^p - 1}{X - 1}$, donc $Q(X) = \dfrac{(X + 1)^p - 1}{X}$.`,
          r`**Développer.** $Q(X) = X^{p-1} + \binom{p}{p-1}X^{p-2} + \dots + \binom{p}{2}X + p$.`,
          r`**Vérifier Eisenstein avec $p$.** Le coefficient dominant est $1$. Les autres sont des $\binom{p}{k}$ avec $1 \le k \le p - 1$, tous divisibles par $p$. Le coefficient constant est $p$, non divisible par $p^2$.`,
          r`**Conclusion.** $Q$ est irréductible, donc $\Phi_p$ aussi.`
        ]
      },
      {
        title: 'Méthode : Prouver l\'irréductibilité par réduction modulo $p$',
        example: r`Montrer que $P = X^3 + 5X^2 + 7X + 1$ est irréductible dans $\mathbb{Q}[X]$.`,
        steps: [
          r`**Essayer $p = 2$.** $\bar{P} = X^3 + X^2 + X + 1$ et $\bar{P}(1) = \bar{4} = \bar{0}$ : $\bar{P}$ est réductible. On ne peut **rien** conclure.`,
          r`**Essayer $p = 3$.** $\bar{P} = X^3 + 2X^2 + X + 1$. On calcule $\bar{P}(0) = \bar{1}$, $\bar{P}(1) = \bar{5} = \bar{2}$ et $\bar{P}(2) = \overline{19} = \bar{1}$.`,
          r`**Irréductible modulo $3$.** $\bar{P}$ est de degré $3$ et sans racine, donc irréductible dans $\mathbb{F}_3[X]$.`,
          r`**Conclusion.** Le coefficient dominant $1$ n'est pas divisible par $3$, donc $P$ est irréductible dans $\mathbb{Q}[X]$.`,
          r`**Contrôle.** Les racines rationnelles possibles sont $1$ et $-1$ : $P(1) = 14$ et $P(-1) = -2$. Aucune n'est racine.`
        ]
      },
      {
        title: 'Méthode : Construire un corps fini',
        example: r`Construire un corps à $8$ éléments. Peut-on utiliser $\mathbb{F}_2[X]/(X^3 + X^2 + X + 1)$ ?`,
        steps: [
          r`**Traduire.** $8 = 2^3$ : il faut un polynôme irréductible de degré $3$ dans $\mathbb{F}_2[X]$.`,
          r`**Tester le polynôme proposé.** $X^3 + X^2 + X + 1$ s'annule en $\bar{1}$. Il est égal à $(X + 1)(X^2 + 1)$ : le quotient n'est pas intègre, donc ce n'est pas un corps.`,
          r`**En chercher un autre.** $X^3 + X + 1$ vaut $\bar{1}$ en $\bar{0}$ et en $\bar{1}$. Il est de degré $3$ et sans racine, donc irréductible.`,
          r`**Conclusion.** $\mathbb{F}_8 = \mathbb{F}_2[X]/(X^3 + X + 1)$. Ses éléments sont les $a + b\alpha + c\alpha^2$ avec $a, b, c \in \mathbb{F}_2$, et $\alpha^3 = \alpha + 1$.`
        ]
      },
      {
        title: 'Méthode : Calculer le degré d\'une extension',
        example: r`Calculer $[\mathbb{Q}(\sqrt{2}, \sqrt{3}) : \mathbb{Q}]$.`,
        steps: [
          r`**Premier étage.** $X^2 - 2$ est irréductible dans $\mathbb{Q}[X]$, donc $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$.`,
          r`**Second étage.** $\sqrt{3}$ est racine de $X^2 - 3$. Ce polynôme est irréductible sur $\mathbb{Q}(\sqrt{2})$ si et seulement si $\sqrt{3} \notin \mathbb{Q}(\sqrt{2})$.`,
          r`**Vérifier.** Si $\sqrt{3} = a + b\sqrt{2}$, on élève au carré : $3 = a^2 + 2b^2 + 2ab\sqrt{2}$. Comme $\sqrt{2}$ est irrationnel, $ab = 0$. Alors $3 = 2b^2$ ou $3 = a^2$, ce qui est impossible dans $\mathbb{Q}$.`,
          r`**Conclusion.** Le degré vaut $2 \times 2 = 4$. Une base est $(1, \sqrt{2}, \sqrt{3}, \sqrt{6})$.`
        ]
      },
      {
        title: 'Méthode : Calculer un inverse dans un corps de rupture',
        example: r`Soit $\alpha = \sqrt[3]{2}$. Écrire $\dfrac{1}{1 + \alpha}$ sous la forme $a + b\alpha + c\alpha^2$ avec $a, b, c \in \mathbb{Q}$.`,
        steps: [
          r`**Polynôme minimal.** $\alpha$ est racine de $X^3 - 2$, irréductible par Eisenstein avec $p = 2$.`,
          r`**Division euclidienne** de $X^3 - 2$ par $X + 1$ : $X^3 - 2 = (X + 1)(X^2 - X + 1) - 3$.`,
          r`**Évaluer en $\alpha$.** $0 = (1 + \alpha)(\alpha^2 - \alpha + 1) - 3$.`,
          r`**Conclusion.** $\dfrac{1}{1 + \alpha} = \dfrac{1}{3} - \dfrac{1}{3}\alpha + \dfrac{1}{3}\alpha^2$.`,
          r`**Contrôle.** $(1 + \alpha)(1 - \alpha + \alpha^2) = 1 + \alpha^3 = 3$.`
        ]
      }
    ],
    traps: [
      r`« Pas de racine » ne donne « irréductible » qu'en degré $2$ ou $3$ : $(X^2 + 1)^2$ n'a pas de racine réelle, mais il est réductible.`,
      r`Un polynôme réductible modulo $p$ peut être irréductible dans $\mathbb{Q}[X]$. La réduction modulo $p$ ne prouve jamais la réductibilité.`,
      r`Eisenstein conclut dans $\mathbb{Q}[X]$, pas toujours dans $\mathbb{Z}[X]$ : $2X + 6$ vérifie le critère avec $p = 3$, mais $2X + 6 = 2(X + 3)$ et $2$ n'est pas inversible dans $\mathbb{Z}$.`,
      r`Irréductible n'entraîne pas premier dans tout anneau : c'est faux pour $2$ dans $\mathbb{Z}[i\sqrt{5}]$. C'est vrai dans un anneau factoriel.`,
      r`Premier n'entraîne pas maximal : $(X)$ dans $\mathbb{Z}[X]$. L'implication est vraie pour les idéaux **non nuls** d'un anneau principal.`,
      r`Le corps à $4$ éléments n'est pas $\mathbb{Z}/4\mathbb{Z}$, où $\bar{2} \times \bar{2} = \bar{0}$. On le construit comme $\mathbb{F}_2[X]/(X^2 + X + 1)$.`,
      r`Le degré de $\mathbb{K}(\alpha)$ est celui du polynôme **minimal**. Avoir trouvé un polynôme qui s'annule en $\alpha$ ne suffit pas : il faut prouver qu'il est irréductible.`
    ],
    recap: [
      r`$A/\text{Ker}(f) \simeq \text{Im}(f)$ pour tout morphisme d'anneaux $f$, avec $f(1) = 1$.`,
      r`$I$ premier si et seulement si $A/I$ est intègre ; $I$ maximal si et seulement si $A/I$ est un corps.`,
      r`Euclidien $\Rightarrow$ principal $\Rightarrow$ factoriel $\Rightarrow$ intègre. $\mathbb{Z}$ et $\mathbb{K}[X]$ sont euclidiens.`,
      r`Restes chinois : si $m \wedge n = 1$, alors $\mathbb{Z}/mn\mathbb{Z} \simeq \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$.`,
      r`Eisenstein : $p \nmid a_n$, $p \mid a_i$ pour $i < n$ et $p^2 \nmid a_0$ donnent $P$ irréductible dans $\mathbb{Q}[X]$.`,
      r`$\mathbb{K}[X]/(P)$ est un corps si et seulement si $P$ est irréductible ; son degré sur $\mathbb{K}$ est $\deg P$.`,
      r`$[\mathbb{K}(\alpha) : \mathbb{K}]$ est le degré du polynôme minimal de $\alpha$, et $[\mathbb{M} : \mathbb{K}] = [\mathbb{M} : \mathbb{L}] \times [\mathbb{L} : \mathbb{K}]$.`,
      r`Un corps fini a $q = p^n$ éléments, et $\mathbb{F}_q^{\times}$ est cyclique d'ordre $q - 1$.`
    ],
    flashcards: [
      { q: r`Quelles sont les trois conditions d'un morphisme d'anneaux ?`, a: r`$f(a + b) = f(a) + f(b)$, $f(ab) = f(a)f(b)$ et $f(1_A) = 1_B$.` },
      { q: r`Caractériser un idéal maximal, puis un idéal premier, par le quotient.`, a: r`$M$ est maximal si et seulement si $A/M$ est un corps. $P$ est premier si et seulement si $A/P$ est intègre.` },
      { q: r`Pourquoi un anneau euclidien est-il principal ?`, a: r`Un idéal $I$ non nul est engendré par un élément $b$ de stathme minimal : le reste de la division de $a \in I$ par $b$ est dans $I$, donc il est nul.` },
      { q: r`Donner un anneau factoriel qui n'est pas principal.`, a: r`$\mathbb{Z}[X]$ : l'idéal $(2, X)$ n'est pas principal. Ou $\mathbb{K}[X, Y]$, avec l'idéal $(X, Y)$.` },
      { q: r`Énoncer le théorème des restes chinois dans un anneau.`, a: r`Si $I + J = A$, alors $I \cap J = IJ$ et $A/(I \cap J) \simeq A/I \times A/J$.` },
      { q: r`Énoncer le critère d'Eisenstein.`, a: r`Si un nombre premier $p$ ne divise pas $a_n$, divise tous les $a_i$ avec $i < n$, et si $p^2$ ne divise pas $a_0$, alors $P$ est irréductible dans $\mathbb{Q}[X]$.` },
      { q: r`Quand $\mathbb{K}[X]/(P)$ est-il un corps ?`, a: r`Si et seulement si $P$ est irréductible dans $\mathbb{K}[X]$. Sa dimension sur $\mathbb{K}$ est $\deg P$.` },
      { q: r`Énoncer la multiplicativité des degrés.`, a: r`Si $\mathbb{K} \subset \mathbb{L} \subset \mathbb{M}$, alors $[\mathbb{M} : \mathbb{K}] = [\mathbb{M} : \mathbb{L}] \times [\mathbb{L} : \mathbb{K}]$.` },
      { q: r`Quels sont les cardinaux possibles d'un corps fini ?`, a: r`Les $p^n$, avec $p$ premier et $n \ge 1$. Pour chacun, il existe un seul corps à isomorphisme près.` },
      { q: r`Que sait-on du groupe $\mathbb{F}_q^{\times}$ ?`, a: r`Il est cyclique d'ordre $q - 1$, donc il a $\varphi(q - 1)$ générateurs.` }
    ]
  };
})();
