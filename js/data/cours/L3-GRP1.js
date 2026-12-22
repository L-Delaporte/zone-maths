/**
 * Cours L3-GRP1 : morphismes, sous-groupes distingués et quotients. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-GRP1'] = {
    title: r`L3-GRP1 : Théorie des Groupes I : Morphismes, sous-groupes distingués et quotients`,
    domain: 'Théorie des Groupes',
    intro: r`Les entiers relatifs avec l'addition, les matrices inversibles avec le produit, les permutations avec la composition : ces ensembles très différents obéissent aux mêmes règles de calcul. Un **groupe** est un ensemble muni d'une telle opération.

**La question du chapitre :** comment comprendre un gros groupe à partir de plus petits ? On utilise ses sous-groupes, puis on « simplifie » le groupe en regroupant ses éléments par paquets : c'est l'idée de **quotient**.`,
    prerequis: [
      { id: 'L1-LOG', pour: 'applications, relations d\'équivalence' },
      { id: 'L1-MAT', pour: 'exemples de groupes de matrices' },
      { pour: 'arithmétique : division euclidienne, PGCD, lemme de Gauss' }
    ],
    objectives: [
      r`Reconnaître un groupe, un sous-groupe et un morphisme.`,
      r`Calculer l'ordre d'un élément et décrire les sous-groupes d'un groupe cyclique.`,
      r`Démontrer et utiliser le théorème de Lagrange.`,
      r`Montrer qu'un sous-groupe est distingué et calculer dans le quotient $G/H$.`,
      r`Identifier un quotient avec le premier théorème d'isomorphisme.`,
      r`Déterminer le centre et le groupe dérivé d'un petit groupe.`,
      r`Décomposer une permutation en cycles, puis en déduire son ordre et sa signature.`
    ],
    keyPoints: [
      {
        title: r`1. Groupes et sous-groupes`,
        content: r`:::idee
Dans un groupe, on peut toujours « composer » deux éléments et « défaire » ce qu'on a fait.
:::

:::definition Groupe
Un ensemble $G$ muni d'une opération $(x, y) \mapsto xy$, à valeurs dans $G$, est un **groupe** si :
1. l'opération est **associative** : $(xy)z = x(yz)$ pour tous $x, y, z$ ;
2. il existe un **neutre** $e$ : $ex = xe = x$ pour tout $x$ ;
3. tout $x$ a un **inverse** $x^{-1}$ : $xx^{-1} = x^{-1}x = e$.

Le groupe est **abélien** si $xy = yx$ pour tous $x, y$. L'**ordre** de $G$, noté $|G|$, est son nombre d'éléments.
:::

:::exemple
• $(\mathbb{Z}, +)$ et $(\mathbb{Z}/n\mathbb{Z}, +)$ sont abéliens. L'opération y est notée $+$, le neutre $0$ et l'inverse $-x$.
• $\mathbb{U}_n$, l'ensemble des racines $n$-ièmes de l'unité, est un groupe pour le produit.
• $\text{GL}_n(\mathbb{K})$, l'ensemble des matrices inversibles, est un groupe pour le produit. Il n'est pas abélien dès que $n \ge 2$.
• $\mathfrak{S}_n$, l'ensemble des permutations de $\{1, \dots, n\}$, est un groupe d'ordre $n!$ pour la composition.
:::

Un sous-groupe est une partie qui est elle-même un groupe pour la même opération.

:::propriete Reconnaître un sous-groupe
Une partie $H$ de $G$ est un **sous-groupe** de $G$ (noté $H \le G$) si et seulement si :
• $H$ n'est pas vide ;
• pour tous $x, y \in H$, on a $xy^{-1} \in H$.
:::

:::demonstration
Si $H$ est un sous-groupe, les deux conditions sont vraies. Réciproquement :
1. **Neutre.** $H$ contient un élément $x$. Avec $y = x$, on obtient $e = xx^{-1} \in H$.
2. **Inverse.** Soit $y \in H$. Comme $e \in H$, on a $y^{-1} = ey^{-1} \in H$.
3. **Produit.** Soient $x, y \in H$. D'après l'étape 2, $y^{-1} \in H$. Donc $xy = x(y^{-1})^{-1} \in H$.
:::

:::exemple
$\text{SL}_n(\mathbb{K})$, l'ensemble des matrices de déterminant $1$, est un sous-groupe de $\text{GL}_n(\mathbb{K})$. En effet, il contient $I_n$, et si $\det A = \det B = 1$, alors $\det(AB^{-1}) = \dfrac{1}{1} = 1$.
:::

:::definition Sous-groupe engendré
Soit $S$ une partie de $G$. Le sous-groupe **engendré** par $S$, noté $\langle S \rangle$, est le plus petit sous-groupe qui contient $S$. C'est l'ensemble des produits finis d'éléments de $S$ et de leurs inverses.
:::

:::question $\mathbb{N}$ est-il un sous-groupe de $(\mathbb{Z}, +)$ ?
Non. $\mathbb{N}$ contient $0$ et il est stable par somme, mais $-1 \notin \mathbb{N}$ : l'opposé de $1$ manque. Être stable par l'opération ne suffit pas.
:::`
      },
      {
        title: r`2. Morphismes : les applications qui respectent l'opération`,
        content: r`Pour comparer deux groupes, on utilise des applications compatibles avec les deux opérations.

:::definition Morphisme
Soient $G$ et $G'$ deux groupes. Une application $f : G \to G'$ est un **morphisme de groupes** si, pour tous $x, y \in G$ :
$$f(xy) = f(x)f(y).$$
Un **isomorphisme** est un morphisme bijectif. On note alors $G \simeq G'$ : les deux groupes ont la même structure.
:::

Un morphisme conserve automatiquement le neutre et les inverses : $f(e_G) = e_{G'}$ et $f(x^{-1}) = f(x)^{-1}$.

:::definition Noyau et image
• Le **noyau** de $f$ est $\text{Ker}(f) = \{x \in G \mid f(x) = e_{G'}\}$. C'est un sous-groupe de $G$.
• L'**image** de $f$ est $\text{Im}(f) = \{f(x) \mid x \in G\}$. C'est un sous-groupe de $G'$.
:::

:::propriete Injectivité
$f$ est injectif si et seulement si $\text{Ker}(f) = \{e_G\}$.
:::

:::demonstration
1. Pour $x, y \in G$, on multiplie l'égalité $f(x) = f(y)$ à gauche par $f(x)^{-1}$. Elle équivaut à $f(x^{-1}y) = e_{G'}$, c'est-à-dire $x^{-1}y \in \text{Ker}(f)$.
2. Si $\text{Ker}(f) = \{e_G\}$, alors $f(x) = f(y)$ entraîne $x^{-1}y = e_G$, donc $x = y$ : $f$ est injectif.
3. Réciproquement, si $f$ est injectif et si $f(x) = e_{G'} = f(e_G)$, alors $x = e_G$.
:::

:::exemple
• $\det : \text{GL}_n(\mathbb{K}) \to \mathbb{K}^{\ast}$ est un morphisme, car $\det(AB) = \det(A)\det(B)$. Son noyau est $\text{SL}_n(\mathbb{K})$.
• $\exp : (\mathbb{C}, +) \to (\mathbb{C}^{\ast}, \times)$ est un morphisme surjectif, car $e^{z + z'} = e^z e^{z'}$. Son noyau est $2i\pi\mathbb{Z}$.
:::

:::remarque
L'image directe et l'image réciproque d'un sous-groupe par un morphisme sont encore des sous-groupes.
:::`
      },
      {
        title: r`3. Ordre d'un élément et groupes cycliques`,
        content: r`On part d'un élément $g$ et on calcule ses puissances $g, g^2, g^3, \dots$ Dans un groupe fini, on finit par retomber sur $e$.

:::definition Ordre d'un élément
L'**ordre** de $g$ est le plus petit entier $k \ge 1$ tel que $g^k = e$. S'il n'en existe pas, $g$ est d'ordre infini.
:::

:::propriete
Si $g$ est d'ordre $m$, alors :
• $g^k = e$ si et seulement si $m$ divise $k$ ;
• $\langle g \rangle = \{e, g, \dots, g^{m-1}\}$, et ces $m$ éléments sont distincts.
:::

:::demonstration
1. On divise $k$ par $m$ : $k = mq + s$ avec $0 \le s < m$. Alors $g^k = (g^m)^q g^s = g^s$.
2. Comme $s < m$ et que $m$ est minimal, $g^s = e$ si et seulement si $s = 0$, c'est-à-dire si $m$ divise $k$.
3. L'égalité $g^k = g^s$ montre que toute puissance de $g$ est dans la liste.
4. Si $g^i = g^j$ avec $0 \le i \le j < m$, alors $g^{j-i} = e$, donc $m$ divise $j - i$ et $i = j$.
:::

:::definition Groupe cyclique
Un groupe **monogène** est engendré par un seul élément. S'il est de plus fini, il est **cyclique**.
:::

:::theoreme Classification
• Un groupe monogène infini est isomorphe à $\mathbb{Z}$.
• Un groupe cyclique d'ordre $n$ est isomorphe à $\mathbb{Z}/n\mathbb{Z}$, par l'application $\bar{k} \mapsto g^k$ où $g$ est un générateur.
:::

Il suffit donc de savoir calculer dans $\mathbb{Z}$ et dans $\mathbb{Z}/n\mathbb{Z}$.

:::propriete Sous-groupes de $\mathbb{Z}$
Les sous-groupes de $\mathbb{Z}$ sont exactement les $n\mathbb{Z}$, avec $n \in \mathbb{N}$.
:::

:::demonstration
1. Soit $H \neq \{0\}$ un sous-groupe. Il contient un entier strictement positif. Notons $n$ le plus petit.
2. $n \in H$, donc tous ses multiples aussi : $n\mathbb{Z} \subset H$.
3. Soit $x \in H$. On écrit $x = nq + s$ avec $0 \le s < n$. Alors $s = x - nq \in H$.
4. Comme $n$ est le plus petit entier strictement positif de $H$, on a $s = 0$. Donc $x \in n\mathbb{Z}$.
:::

:::propriete Calculer dans $\mathbb{Z}/n\mathbb{Z}$
• L'ordre de $\bar{k}$ est $\dfrac{n}{k \wedge n}$, où $k \wedge n$ est le PGCD.
• $\bar{k}$ engendre $\mathbb{Z}/n\mathbb{Z}$ si et seulement si $k \wedge n = 1$. Il y a donc $\varphi(n)$ générateurs, où $\varphi$ est l'indicatrice d'Euler.
• Pour chaque diviseur $d$ de $n$, il existe **un unique** sous-groupe d'ordre $d$. Il est cyclique, engendré par $\overline{n/d}$.
:::

:::demonstration
1. **Ordre.** Notons $\delta = k \wedge n$. Alors $m\bar{k} = \bar{0}$ équivaut à $n \mid mk$, soit $\frac{n}{\delta} \mid m\frac{k}{\delta}$.
2. Les entiers $\frac{n}{\delta}$ et $\frac{k}{\delta}$ sont premiers entre eux. Par le lemme de Gauss, la condition devient $\frac{n}{\delta} \mid m$. L'ordre est donc $\frac{n}{\delta}$.
3. **Générateurs.** $\bar{k}$ engendre le groupe si et seulement si son ordre est $n$, c'est-à-dire $\delta = 1$.
4. **Existence.** $\overline{n/d}$ est d'ordre $d$ : il engendre un sous-groupe d'ordre $d$.
5. **Unicité.** Soit $H$ un sous-groupe d'ordre $d$. Les entiers $x$ tels que $\bar{x} \in H$ forment un sous-groupe de $\mathbb{Z}$ qui contient $n$. Il s'écrit $a\mathbb{Z}$, avec $a \mid n$. Donc $H = \langle \bar{a} \rangle$ est d'ordre $\frac{n}{a}$. Ainsi $\frac{n}{a} = d$ et $a = \frac{n}{d}$.
:::

:::exemple Dans $\mathbb{Z}/12\mathbb{Z}$
• $8 \wedge 12 = 4$, donc $\bar{8}$ est d'ordre $\frac{12}{4} = 3$. On vérifie : $\bar{8}$, $\overline{16} = \bar{4}$, $\overline{24} = \bar{0}$.
• Les générateurs sont $\bar{1}$, $\bar{5}$, $\bar{7}$ et $\overline{11}$ : il y en a $\varphi(12) = 4$.
• Il y a $6$ sous-groupes, un pour chaque diviseur : $1, 2, 3, 4, 6, 12$.
:::

:::question Un groupe d'ordre $4$ est-il toujours cyclique ?
Non. Dans $(\mathbb{Z}/2\mathbb{Z})^2$, tout élément vérifie $2x = 0$. Aucun élément n'est donc d'ordre $4$, et le groupe n'est pas cyclique. On l'appelle le **groupe de Klein**.
:::`
      },
      {
        title: r`4. Le groupe symétrique`,
        content: r`:::definition Cycle
Le **cycle** $(a_1\,a_2\,\dots\,a_k)$ envoie $a_1$ sur $a_2$, $a_2$ sur $a_3$, …, $a_k$ sur $a_1$, et fixe les autres éléments. Son **support** est $\{a_1, \dots, a_k\}$ et sa longueur est $k$. Un cycle de longueur $2$ est une **transposition**.
:::

On lit un produit de droite à gauche, comme une composition.

:::theoreme Décomposition en cycles
Toute permutation est un produit de cycles à supports deux à deux disjoints. Cette écriture est unique à l'ordre près des facteurs, et ces cycles commutent.
:::

:::propriete Ordre
L'ordre d'une permutation est le PPCM des longueurs de ses cycles **à supports disjoints**.
:::

:::exemple
Dans $\mathfrak{S}_5$, soit $\sigma$ telle que $1 \mapsto 4$, $2 \mapsto 5$, $3 \mapsto 1$, $4 \mapsto 3$, $5 \mapsto 2$. On suit les images : $1 \to 4 \to 3 \to 1$ et $2 \to 5 \to 2$. Donc $\sigma = (1\,4\,3)(2\,5)$, d'ordre $\text{ppcm}(3, 2) = 6$.
:::

:::definition Signature
Pour $n \ge 2$, il existe un unique morphisme $\varepsilon : \mathfrak{S}_n \to \{-1, 1\}$ qui vaut $-1$ sur les transpositions. C'est la **signature**.
:::

Un cycle de longueur $k$ est un produit de $k - 1$ transpositions :
$$\begin{aligned} &(a_1\,a_2\,\dots\,a_k) \\ &\quad = (a_1\,a_2)(a_2\,a_3)\cdots(a_{k-1}\,a_k). \end{aligned}$$
Sa signature est donc $(-1)^{k-1}$. Les transpositions engendrent ainsi tout $\mathfrak{S}_n$.

:::definition Groupe alterné
$\mathfrak{A}_n = \text{Ker}(\varepsilon)$ est l'ensemble des permutations de signature $1$. Son ordre est $\dfrac{n!}{2}$ pour $n \ge 2$, car $\sigma \mapsto (1\,2)\sigma$ échange les permutations de signature $1$ et celles de signature $-1$.
:::

:::propriete Conjugaison
Pour $\tau \in \mathfrak{S}_n$ : $\quad \tau\,(a_1\,\dots\,a_k)\,\tau^{-1} = (\tau(a_1)\,\dots\,\tau(a_k))$.

Deux permutations sont conjuguées dans $\mathfrak{S}_n$ si et seulement si elles ont les mêmes longueurs de cycles.
:::

:::question Quels sont l'ordre et la signature d'un cycle de longueur $4$ ?
Son ordre est $4$ et sa signature est $(-1)^3 = -1$. Attention : un cycle de longueur **paire** a pour signature $-1$, et un cycle de longueur **impaire** a pour signature $1$.
:::`
      },
      {
        title: r`5. Découper un groupe en classes : le théorème de Lagrange`,
        content: r`:::idee
Un sous-groupe $H$ découpe le groupe $G$ en paquets qui ont tous la même taille que $H$. Le nombre d'éléments de $G$ est donc un multiple de $|H|$.
:::

:::definition Classes à gauche et indice
Soit $H \le G$. La **classe à gauche** de $g$ est $gH = \{gh \mid h \in H\}$. L'ensemble des classes à gauche est noté $G/H$. Leur nombre est l'**indice** de $H$, noté $[G : H]$.
:::

:::exemple $H = \{\bar{0}, \bar{4}, \bar{8}\}$ dans $\mathbb{Z}/12\mathbb{Z}$
L'opération est l'addition : une classe s'écrit $\bar{x} + H$. Il y a $4$ classes de $3$ éléments, et $12 = 3 \times 4$.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 175" width="380" height="175" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Les douze éléments de Z/12Z rangés en quatre colonnes de trois : H contient 0, 4, 8 ; 1 + H contient 1, 5, 9 ; 2 + H contient 2, 6, 10 ; 3 + H contient 3, 7, 11." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><rect x="12" y="12" width="80" height="128" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" rx="8"/><text x="52" y="46" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">0</text><text x="52" y="84" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">4</text><text x="52" y="122" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">8</text><text x="52" y="162" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="15" font-weight="700">H</text><rect x="104" y="12" width="80" height="128" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" rx="8"/><text x="144" y="46" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">1</text><text x="144" y="84" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">5</text><text x="144" y="122" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">9</text><text x="144" y="162" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="15" font-weight="700">1 + H</text><rect x="196" y="12" width="80" height="128" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" rx="8"/><text x="236" y="46" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">2</text><text x="236" y="84" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">6</text><text x="236" y="122" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">10</text><text x="236" y="162" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="15" font-weight="700">2 + H</text><rect x="288" y="12" width="80" height="128" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2" rx="8"/><text x="328" y="46" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">3</text><text x="328" y="84" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">7</text><text x="328" y="122" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="18">11</text><text x="328" y="162" fill="var(--fig-violet, #7c3aed)" text-anchor="middle" font-size="15" font-weight="700">3 + H</text></g></svg>

:::theoreme Théorème de Lagrange
Soit $G$ un groupe fini et $H$ un sous-groupe de $G$. Alors
$$|G| = |H| \times [G : H].$$
En particulier, $|H|$ divise $|G|$.
:::

:::demonstration
1. **Une relation.** On pose $x \sim y$ si $x^{-1}y \in H$. Montrons que c'est une relation d'équivalence.
2. **Réflexive** : $x^{-1}x = e \in H$. **Symétrique** : si $x^{-1}y \in H$, alors $y^{-1}x = (x^{-1}y)^{-1} \in H$.
3. **Transitive** : si $x^{-1}y \in H$ et $y^{-1}z \in H$, alors $x^{-1}z = (x^{-1}y)(y^{-1}z) \in H$.
4. **Les classes sont les $xH$.** En effet, $x^{-1}y \in H$ équivaut à $y = xh$ avec $h \in H$, c'est-à-dire à $y \in xH$. Les classes à gauche forment donc une partition de $G$.
5. **Chaque classe a $|H|$ éléments.** L'application $h \mapsto xh$, de $H$ dans $xH$, est surjective par définition. Elle est injective : si $xh = xh'$, on multiplie à gauche par $x^{-1}$ et on obtient $h = h'$.
6. **Conclusion.** $G$ est réunion disjointe de $[G : H]$ classes de $|H|$ éléments chacune.
:::

:::remarque Classes à droite
La même démonstration vaut avec les classes à droite $Hx$. L'application $xH \mapsto Hx^{-1}$ est une bijection entre les classes à gauche et les classes à droite : l'indice est le même des deux côtés.
:::

:::propriete Multiplicativité des indices
Si $K \le H \le G$ avec $G$ fini, alors $[G : K] = [G : H] \times [H : K]$.
:::`
      },
      {
        title: r`6. Ce que Lagrange permet de conclure`,
        content: r`:::corollaire
Soit $G$ un groupe fini.
• L'ordre de tout élément $g$ divise $|G|$. Donc $g^{|G|} = e$.
• Si $|G| = p$ est un nombre premier, $G$ est cyclique, donc $G \simeq \mathbb{Z}/p\mathbb{Z}$.
:::

:::demonstration
1. Le sous-groupe $\langle g \rangle$ a pour cardinal l'ordre $m$ de $g$. Par Lagrange, $m$ divise $|G|$. On écrit $|G| = mq$, et $g^{|G|} = (g^m)^q = e$.
2. Si $|G| = p$ est premier, on choisit $g \neq e$. Son ordre divise $p$ et n'est pas $1$ : c'est $p$. Donc $\langle g \rangle = G$.
:::

Appliqué au groupe des inversibles de $\mathbb{Z}/n\mathbb{Z}$, qui a $\varphi(n)$ éléments, ce résultat donne un théorème d'arithmétique.

:::theoreme Euler et Fermat
• Si $a \wedge n = 1$, alors $a^{\varphi(n)} \equiv 1 \pmod n$.
• En particulier, si $p$ est premier et ne divise pas $a$, alors $a^{p-1} \equiv 1 \pmod p$.
:::

:::exemple Reste de $3^{100}$ dans la division par $7$
$7$ est premier et ne divise pas $3$, donc $3^6 \equiv 1 \pmod 7$. Or $100 = 6 \times 16 + 4$. Donc $3^{100} \equiv 3^4 = 81 \equiv 4 \pmod 7$.
:::

:::attention La réciproque de Lagrange est fausse
$\mathfrak{A}_4$ est un groupe d'ordre $12$ (voir la partie 4). Le nombre $6$ divise $12$, et pourtant $\mathfrak{A}_4$ n'a aucun sous-groupe d'ordre $6$.
:::

:::question $H$ et $K$ sont deux sous-groupes de $G$, d'ordres $8$ et $15$. Que vaut $H \cap K$ ?
$H \cap K$ est un sous-groupe de $H$ et de $K$. Son ordre divise donc $8$ et $15$, qui sont premiers entre eux. Il vaut $1$ : $H \cap K = \{e\}$.
:::`
      },
      {
        title: r`7. Sous-groupes distingués : quand peut-on calculer avec les classes ?`,
        content: r`On aimerait multiplier deux classes par la formule $(xH)(yH) = xyH$. Encore faut-il que le résultat ne dépende pas des représentants $x$ et $y$ choisis.

:::definition Sous-groupe distingué
$H \le G$ est **distingué** dans $G$, noté $H \trianglelefteq G$, si pour tout $g \in G$ et tout $h \in H$ :
$$ghg^{-1} \in H.$$
Il revient au même de demander $gH = Hg$ pour tout $g \in G$.
:::

:::exemple Sous-groupes toujours distingués
• Tout sous-groupe d'un groupe abélien : $ghg^{-1} = h$.
• Le noyau de tout morphisme $f$ : si $h \in \text{Ker}(f)$, alors $f(ghg^{-1}) = f(g)\,e\,f(g)^{-1} = e$.
• Tout sous-groupe d'indice $2$ (voir les méthodes). C'est le cas de $\mathfrak{A}_n$ dans $\mathfrak{S}_n$.
:::

:::contre-exemple
Dans $\mathfrak{S}_3$, $H = \{\text{id}, (1\,2)\}$ n'est pas distingué : $(1\,3)(1\,2)(1\,3)^{-1} = (2\,3) \notin H$.
:::

:::theoreme Groupe quotient
Si $H \trianglelefteq G$, la formule $(xH)(yH) = xyH$ définit une opération sur $G/H$, et $G/H$ est un groupe. L'application $\pi : G \to G/H$, $x \mapsto xH$, est un morphisme surjectif de noyau $H$.
:::

:::demonstration
1. **L'opération est bien définie.** Soient $x' = xh$ et $y' = yk$ d'autres représentants, avec $h, k \in H$. Alors
$$x'y' = xhyk = xy\,(y^{-1}hy)\,k.$$
2. Comme $H$ est distingué, $y^{-1}hy \in H$. Donc $x'y' \in xyH$ : les deux calculs donnent la même classe.
3. **C'est un groupe.** L'associativité vient de celle de $G$. Le neutre est $H = eH$. L'inverse de $xH$ est $x^{-1}H$.
4. **Le morphisme $\pi$.** Par définition, $\pi(xy) = \pi(x)\pi(y)$. De plus, $\pi(x) = H$ si et seulement si $x \in H$.
:::

:::exemple
$n\mathbb{Z}$ est distingué dans $\mathbb{Z}$, qui est abélien. Le quotient est $\mathbb{Z}/n\mathbb{Z}$ : on calcule sur les restes de la division par $n$, en ignorant les multiples de $n$.
:::

:::question Que se passe-t-il si $H$ n'est pas distingué ?
L'opération n'a plus de sens. Dans $\mathfrak{S}_3$, prenons $H = \{\text{id}, (1\,2)\}$. Les éléments $\text{id}$ et $(1\,2)$ sont dans la même classe. En les multipliant à droite par $(1\,3)$, on obtient $(1\,3)$ et $(1\,2)(1\,3)$. Or $(1\,3)^{-1}(1\,2)(1\,3) = (2\,3) \notin H$ : les deux résultats sont dans deux classes différentes.
:::`
      },
      {
        title: r`8. Le premier théorème d'isomorphisme identifie les quotients`,
        content: r`Un quotient est abstrait. Pour le reconnaître, on cherche un morphisme dont le noyau est exactement $H$.

:::theoreme Premier théorème d'isomorphisme
Pour tout morphisme de groupes $f : G \to G'$ :
$$G/\text{Ker}(f) \simeq \text{Im}(f).$$
L'isomorphisme est $x\,\text{Ker}(f) \mapsto f(x)$.
:::

:::demonstration
1. Notons $N = \text{Ker}(f)$, qui est distingué, et $\bar{f}(xN) = f(x)$.
2. **Bien définie et injective.** $xN = yN$ équivaut à $x^{-1}y \in N$, donc à $f(x) = f(y)$. Le sens direct montre que $\bar{f}$ ne dépend pas du représentant ; le sens réciproque, qu'elle est injective.
3. **Morphisme.** $\bar{f}(xN \cdot yN) = f(xy) = f(x)f(y) = \bar{f}(xN)\bar{f}(yN)$.
4. **Surjective sur $\text{Im}(f)$** : tout élément de l'image s'écrit $f(x) = \bar{f}(xN)$.
:::

:::exemple Trois quotients classiques
• Avec $\det$ : $\text{GL}_n(\mathbb{K})/\text{SL}_n(\mathbb{K}) \simeq \mathbb{K}^{\ast}$.
• Avec $k \mapsto e^{2ik\pi/n}$, de $\mathbb{Z}$ dans $\mathbb{C}^{\ast}$ : $\mathbb{Z}/n\mathbb{Z} \simeq \mathbb{U}_n$.
• Avec $\bar{x} \mapsto \overline{3x}$ dans $\mathbb{Z}/12\mathbb{Z}$ : le noyau est $\{\bar{0}, \bar{4}, \bar{8}\}$, l'image est $\{\bar{0}, \bar{3}, \bar{6}, \bar{9}\}$. Le quotient est donc cyclique d'ordre $4$.
:::

:::corollaire
Si $G$ est fini, $|G| = |\text{Ker}(f)| \times |\text{Im}(f)|$.
:::

:::remarque Deux autres théorèmes d'isomorphisme
Si $K \subset H$ sont deux sous-groupes distingués de $G$, alors $(G/K)/(H/K) \simeq G/H$. Si $H \le G$ et $N \trianglelefteq G$, alors $H/(H \cap N) \simeq HN/N$. Ils se démontrent avec le premier : c'est l'objet du devoir « Deuxième et troisième théorèmes d'isomorphisme ».
:::

:::question Existe-t-il un morphisme injectif de $\mathbb{Z}/6\mathbb{Z}$ dans $\mathbb{Z}/8\mathbb{Z}$ ?
Non. L'image d'un morphisme injectif aurait $6$ éléments. Ce serait un sous-groupe de $\mathbb{Z}/8\mathbb{Z}$, donc $6$ diviserait $8$ : c'est impossible.
:::`
      },
      {
        title: r`9. Centre et groupe dérivé : mesurer la commutativité`,
        content: r`Deux sous-groupes distingués indiquent si un groupe est « presque » abélien.

:::definition Centre
Le **centre** de $G$ est l'ensemble des éléments qui commutent avec tous les autres :
$$Z(G) = \{z \in G \mid \forall g \in G, \; zg = gz\}.$$
:::

$Z(G)$ est un sous-groupe distingué de $G$. Il est égal à $G$ si et seulement si $G$ est abélien.

:::definition Groupe dérivé
Le **commutateur** de $x$ et $y$ est $[x, y] = xyx^{-1}y^{-1}$. Il vaut $e$ si et seulement si $xy = yx$. Le **groupe dérivé** $D(G)$ est le sous-groupe engendré par tous les commutateurs.
:::

:::theoreme
• $D(G)$ est distingué dans $G$ et $G/D(G)$ est abélien.
• Si $N \trianglelefteq G$, alors $G/N$ est abélien si et seulement si $D(G) \subset N$.
:::

:::demonstration
1. **$D(G)$ est distingué.** Pour $g \in G$, on a $g[x, y]g^{-1} = [gxg^{-1}, gyg^{-1}]$. L'image d'un commutateur est un commutateur, et l'image d'un produit est le produit des images.
2. **Second point.** $G/N$ est abélien si et seulement si, pour tous $x, y$, la classe de $[x, y]$ dans $G/N$ est le neutre.
3. Cela revient à dire que $[x, y] \in N$ pour tous $x, y$, c'est-à-dire $D(G) \subset N$.
4. Avec $N = D(G)$, on obtient que $G/D(G)$ est abélien.
:::

$G/D(G)$ est donc le plus grand quotient abélien de $G$. On l'appelle l'**abélianisé** de $G$.

:::exemple Dans $\mathfrak{S}_3$
La signature d'un commutateur vaut $1$, donc $D(\mathfrak{S}_3) \subset \mathfrak{A}_3$. De plus, $[(1\,2), (1\,3)] = (1\,2\,3)$ n'est pas l'identité. Comme $\mathfrak{A}_3$ est d'ordre $3$, premier, $D(\mathfrak{S}_3) = \mathfrak{A}_3$.

Le centre de $\mathfrak{S}_3$ est réduit à $\{\text{id}\}$.
:::

:::question Que vaut $D(G)$ quand $G$ est abélien ?
Tous les commutateurs valent $e$, donc $D(G) = \{e\}$. Plus $D(G)$ est gros, plus $G$ est éloigné d'être abélien.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Montrer qu\'une partie est un sous-groupe distingué',
        example: r`Soit $G$ un groupe. Montrer que son centre $Z(G) = \{z \in G \mid \forall g \in G, \; zg = gz\}$ est un sous-groupe distingué.`,
        steps: [
          r`**Non vide.** Pour tout $g$, $eg = g = ge$, donc $e \in Z(G)$.`,
          r`**Stable par inverse.** Soit $z \in Z(G)$. On multiplie $zg = gz$ à gauche et à droite par $z^{-1}$ : $gz^{-1} = z^{-1}g$. Donc $z^{-1} \in Z(G)$.`,
          r`**Stable par produit.** Soient $z, z' \in Z(G)$. Alors $(zz')g = z(gz') = (zg)z' = g(zz')$. Donc $zz' \in Z(G)$.`,
          r`**Distingué.** Pour $z \in Z(G)$ et $g \in G$ : $gzg^{-1} = zgg^{-1} = z \in Z(G)$.`,
          r`**Conclusion.** $Z(G) \trianglelefteq G$. Autre voie possible : écrire la partie comme le noyau d'un morphisme.`
        ]
      },
      {
        title: 'Méthode : Prouver qu\'un sous-groupe d\'indice 2 est toujours distingué',
        example: r`Soit $H \le G$ avec $[G : H] = 2$. Montrer que $H \trianglelefteq G$.`,
        steps: [
          r`**Classes à gauche.** Il y en a deux, et elles forment une partition de $G$. L'une est $H$, l'autre est donc $G \setminus H$.`,
          r`**Classes à droite.** Il y en a aussi deux. Ce sont $H$ et $G \setminus H$.`,
          r`**Cas $g \in H$.** On a $gH = H = Hg$.`,
          r`**Cas $g \notin H$.** Les classes $gH$ et $Hg$ contiennent $g$ et ne sont pas $H$. Donc $gH = G \setminus H = Hg$.`,
          r`**Conclusion.** $gH = Hg$ pour tout $g \in G$ : $H$ est distingué. Exemple : $\mathfrak{A}_n \trianglelefteq \mathfrak{S}_n$, sans calcul.`
        ]
      },
      {
        title: 'Méthode : Identifier un quotient avec le premier théorème d\'isomorphisme',
        example: r`Montrer que $\mathbb{R}/\mathbb{Z} \simeq \mathbb{U}$, où $\mathbb{U}$ est le groupe des nombres complexes de module $1$.`,
        steps: [
          r`**Choisir un morphisme** de noyau $\mathbb{Z}$ : $f : (\mathbb{R}, +) \to (\mathbb{C}^{\ast}, \times)$, $f(t) = e^{2i\pi t}$.`,
          r`**Vérifier que c'est un morphisme.** $f(s + t) = e^{2i\pi s}e^{2i\pi t} = f(s)f(t)$.`,
          r`**Noyau.** $e^{2i\pi t} = 1$ équivaut à $2\pi t \in 2\pi\mathbb{Z}$, soit $t \in \mathbb{Z}$. Donc $\text{Ker}(f) = \mathbb{Z}$.`,
          r`**Image.** $|f(t)| = 1$, et tout nombre de module $1$ s'écrit $e^{i\theta} = f\left(\frac{\theta}{2\pi}\right)$. Donc $\text{Im}(f) = \mathbb{U}$.`,
          r`**Conclusion.** Le théorème donne $\mathbb{R}/\mathbb{Z} \simeq \mathbb{U}$.`
        ]
      },
      {
        title: 'Méthode : Compter les morphismes entre deux groupes cycliques',
        example: r`Combien y a-t-il de morphismes de $\mathbb{Z}/12\mathbb{Z}$ dans $\mathbb{Z}/18\mathbb{Z}$ ?`,
        steps: [
          r`**Tout dépend de l'image de $\bar{1}$.** Si $f(\bar{1}) = y$, alors $f(\bar{k}) = ky$.`,
          r`**Condition sur $y$.** $f$ est bien défini si et seulement si $12y = 0$ dans $\mathbb{Z}/18\mathbb{Z}$.`,
          r`**Résoudre.** $18 \mid 12y$ équivaut à $3 \mid 2y$, donc à $3 \mid y$ (lemme de Gauss).`,
          r`**Conclusion.** $y \in \{\bar{0}, \bar{3}, \bar{6}, \bar{9}, \overline{12}, \overline{15}\}$ : il y a $6$ morphismes.`,
          r`**Contrôle.** On trouve bien $12 \wedge 18 = 6$. En général, il y a $m \wedge n$ morphismes de $\mathbb{Z}/m\mathbb{Z}$ dans $\mathbb{Z}/n\mathbb{Z}$.`
        ]
      },
      {
        title: 'Méthode : Calculer l\'ordre et la signature d\'une permutation',
        example: r`Dans $\mathfrak{S}_9$, déterminer l'ordre et la signature de $\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 \\ 3 & 4 & 5 & 2 & 1 & 7 & 8 & 9 & 6 \end{pmatrix}$.`,
        steps: [
          r`**Décomposer en cycles disjoints.** On suit les images : $1 \to 3 \to 5 \to 1$, puis $2 \to 4 \to 2$, puis $6 \to 7 \to 8 \to 9 \to 6$. Donc $\sigma = (1\,3\,5)(2\,4)(6\,7\,8\,9)$.`,
          r`**Ordre.** Les cycles sont disjoints, donc l'ordre est $\text{ppcm}(3, 2, 4) = 12$.`,
          r`**Signature.** $\varepsilon(\sigma) = (-1)^{3-1} \times (-1)^{2-1} \times (-1)^{4-1} = 1 \times (-1) \times (-1) = 1$.`,
          r`**Contrôle.** $\sigma \in \mathfrak{A}_9$, et $12$ divise bien $9!$, comme l'exige Lagrange.`
        ]
      }
    ],
    traps: [
      r`« Distingué dans » n'est pas transitif. Dans $\mathfrak{S}_4$, le groupe $V_4$ formé de l'identité et des trois doubles transpositions est distingué. Son sous-groupe $K = \{\text{id}, (1\,2)(3\,4)\}$ est distingué dans $V_4$, qui est abélien. Mais $K$ n'est pas distingué dans $\mathfrak{S}_4$ : en conjuguant $(1\,2)(3\,4)$ par $(1\,3)$, on obtient $(1\,4)(2\,3) \notin K$.`,
      r`La réciproque de Lagrange est fausse : $\mathfrak{A}_4$, d'ordre $12$, n'a aucun sous-groupe d'ordre $6$.`,
      r`L'ordre d'un produit n'est pas toujours le PPCM des ordres. Dans $\mathfrak{S}_3$, $(1\,2)$ et $(2\,3)$ sont d'ordre $2$, mais $(1\,2)(2\,3) = (1\,2\,3)$ est d'ordre $3$. La règle du PPCM demande des cycles à supports disjoints.`,
      r`$G/H$ existe toujours comme **ensemble** de classes. Ce n'est un **groupe** que si $H$ est distingué.`,
      r`$gH = Hg$ est une égalité d'ensembles. Elle ne dit pas que $gh = hg$ pour chaque $h \in H$.`,
      r`Un groupe d'ordre $4$ n'est pas toujours cyclique : le groupe de Klein $(\mathbb{Z}/2\mathbb{Z})^2$ n'a que des éléments d'ordre $1$ ou $2$.`
    ],
    recap: [
      r`$H \le G$ si et seulement si $H \neq \varnothing$ et $xy^{-1} \in H$ pour tous $x, y \in H$.`,
      r`$f$ est injectif si et seulement si $\text{Ker}(f) = \{e\}$.`,
      r`Dans $\mathbb{Z}/n\mathbb{Z}$, $\bar{k}$ est d'ordre $\dfrac{n}{k \wedge n}$, et il y a un unique sous-groupe d'ordre $d$ pour chaque $d$ diviseur de $n$.`,
      r`Lagrange : $|G| = |H| \times [G : H]$. L'ordre d'un sous-groupe et celui d'un élément divisent $|G|$.`,
      r`$H$ est distingué si $ghg^{-1} \in H$ pour tous $g \in G$, $h \in H$. Alors $G/H$ est un groupe.`,
      r`Premier théorème d'isomorphisme : $G/\text{Ker}(f) \simeq \text{Im}(f)$.`,
      r`$D(G)$ est engendré par les $xyx^{-1}y^{-1}$ ; $G/N$ est abélien si et seulement si $D(G) \subset N$.`,
      r`Pour une permutation en cycles disjoints : l'ordre est le PPCM des longueurs, et un cycle de longueur $k$ a pour signature $(-1)^{k-1}$.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de Lagrange.`, a: r`Si $G$ est fini et $H \le G$, alors $|G| = |H| \times [G : H]$. En particulier, $|H|$ divise $|G|$.` },
      { q: r`Quelle est l'idée de la démonstration de Lagrange ?`, a: r`Les classes à gauche $xH$ forment une partition de $G$, et chacune est en bijection avec $H$ par $h \mapsto xh$.` },
      { q: r`Énoncer le premier théorème d'isomorphisme.`, a: r`Pour tout morphisme $f : G \to G'$, $G/\text{Ker}(f) \simeq \text{Im}(f)$ par $x\,\text{Ker}(f) \mapsto f(x)$.` },
      { q: r`Quand un sous-groupe $H$ est-il distingué dans $G$ ?`, a: r`Quand $ghg^{-1} \in H$ pour tout $g \in G$ et tout $h \in H$, ce qui équivaut à $gH = Hg$ pour tout $g$.` },
      { q: r`Combien $\mathbb{Z}/n\mathbb{Z}$ a-t-il de générateurs, et lesquels ?`, a: r`Les classes $\bar{k}$ avec $k \wedge n = 1$. Il y en a $\varphi(n)$.` },
      { q: r`Comment calcule-t-on l'ordre d'une permutation ?`, a: r`On la décompose en cycles à supports disjoints. L'ordre est le PPCM des longueurs.` },
      { q: r`Pourquoi un groupe d'ordre premier $p$ est-il cyclique ?`, a: r`Si $g \neq e$, l'ordre de $g$ divise $p$ et n'est pas $1$. C'est donc $p$, et $\langle g \rangle = G$.` },
      { q: r`Qu'est-ce que le groupe dérivé $D(G)$, et à quoi sert-il ?`, a: r`Le sous-groupe engendré par les commutateurs $xyx^{-1}y^{-1}$. Le quotient $G/N$ est abélien si et seulement si $D(G) \subset N$.` }
    ]
  };
})();
