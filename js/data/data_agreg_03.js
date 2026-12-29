/**
 * Agrégation, chapitre 03 : groupes, quotients, actions, groupes finis et groupe symétrique.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-03';

  const COURSE = {
    title: 'AG-03 : Groupes : quotients, actions, groupes finis et groupe symétrique',
    domain: 'Algèbre et géométrie',
    scope: 'both',
    intro: r`Un groupe se comprend rarement en regardant sa table. On le comprend en le **quotientant**, pour oublier une partie de l'information, ou en le faisant **agir** sur un ensemble, pour lire sa structure sur les orbites et les points fixes.

**La question du chapitre :** que révèlent les quotients et les actions sur un groupe fini ? Le groupe symétrique sert de terrain d'essai tout au long du chapitre.`,
    prerequis: [
      { id: 'L3-GRP1', pour: r`sous-groupes, morphismes, quotients` },
      { id: 'L3-GRP2', pour: r`actions de groupes, permutations` },
      { id: 'L1-LOG', pour: r`relations, applications, partitions d'un ensemble` }
    ],
    objectives: [
      r`Reconnaître un sous-groupe distingué, construire un quotient et l'identifier par le théorème d'isomorphisme.`,
      r`Faire agir un groupe pour classer, dénombrer ou démontrer une propriété du groupe.`,
      r`Utiliser la formule des classes et la formule de Burnside.`,
      r`Décomposer une permutation, calculer sa signature, décrire ses conjuguées et son centralisateur.`,
      r`Connaître les groupes de petit ordre, la structure des groupes abéliens finis et la simplicité de $\mathfrak{A}_n$.`
    ],
    keyPoints: [
      {
        title: r`1. Relations d'équivalence, relations d'ordre et ensemble quotient`,
        content: r`:::idee
Une relation d'équivalence range les éléments d'un ensemble dans des boîtes : deux éléments sont dans la même boîte quand on décide de ne pas les distinguer. L'ensemble des boîtes est le quotient.
:::

:::definition Relation d'équivalence
Une relation $\sim$ sur un ensemble $X$ est une **relation d'équivalence** si elle est :
• **réflexive** : $x \sim x$ ;
• **symétrique** : si $x \sim y$, alors $y \sim x$ ;
• **transitive** : si $x \sim y$ et $y \sim z$, alors $x \sim z$.

La **classe** de $x$ est $\bar x = \{y \in X : y \sim x\}$. L'ensemble des classes est l'**ensemble quotient** $X/{\sim}$.
:::

:::propriete
• Les classes forment une **partition** de $X$. Réciproquement, toute partition définit une relation d'équivalence.
• **Passage au quotient.** Une application $f : X \to Y$ définit une application $\bar f : X/{\sim}\; \to Y$, $\bar x \mapsto f(x)$, si et seulement si $f$ est constante sur chaque classe. On dit alors que $\bar f$ est **bien définie**.
:::

:::exemple
Sur $\mathbb{Z}$, « $x - y$ est multiple de $n$ » est une relation d'équivalence, et le quotient est $\mathbb{Z}/n\mathbb{Z}$. L'application $\bar x \mapsto x^2 \bmod 4$ est bien définie sur $\mathbb{Z}/2\mathbb{Z}$, car $(x + 2k)^2 = x^2 + 4(kx + k^2)$.
:::

:::definition Relation d'ordre
Une relation $\preceq$ est une **relation d'ordre** si elle est réflexive, transitive et **antisymétrique** : si $x \preceq y$ et $y \preceq x$, alors $x = y$. L'ordre est **total** si deux éléments sont toujours comparables, **partiel** sinon.
:::

:::exemple
Sur $\mathbb{N}^*$, la divisibilité est un ordre partiel : $2$ et $3$ ne sont pas comparables. Sur $\mathbb{Z}$, ce n'est plus un ordre : $2 \mid -2$ et $-2 \mid 2$, mais $2 \neq -2$.
:::

:::question L'application $\bar x \mapsto x \bmod 3$ est-elle bien définie sur $\mathbb{Z}/2\mathbb{Z}$ ?
Non. Les entiers $0$ et $2$ sont dans la même classe modulo $2$, mais n'ont pas le même reste modulo $3$. Chaque fois que l'on définit une application sur un quotient, il faut vérifier que le résultat ne dépend pas du représentant.
:::`
      },
      {
        title: r`2. Ordre d'un élément et théorème de Lagrange`,
        content: r`Soit $G$ un groupe d'élément neutre $e$.

:::definition
• Le **sous-groupe engendré** par une partie $S$ est le plus petit sous-groupe contenant $S$ : c'est l'ensemble des produits $s_1^{\pm 1} \cdots s_k^{\pm 1}$, avec $k \geq 0$ et $s_i \in S$.
• L'**ordre** de $g$ est le cardinal de $\langle g \rangle$.
:::

:::propriete
Si $g$ est d'ordre fini $n$, alors $g^k = e$ si et seulement si $n$ divise $k$. De plus, $g^k$ est d'ordre $\dfrac{n}{n \wedge k}$.
:::

:::theoreme Lagrange
Si $H$ est un sous-groupe d'un groupe fini $G$, alors $|G| = |H|\,[G : H]$, où l'**indice** $[G : H]$ est le nombre de classes à gauche $gH$.
:::

:::demonstration
1. La relation « $g^{-1}g' \in H$ » est une relation d'équivalence. La classe de $g$ est $gH$ : les classes à gauche partitionnent $G$.
2. L'application $h \mapsto gh$ est une bijection de $H$ sur $gH$ : toutes les classes ont $|H|$ éléments.
3. On compte : $|G| = [G : H] \times |H|$.
:::

:::corollaire
• $|H|$ divise $|G|$, l'ordre de tout élément divise $|G|$, et $g^{|G|} = e$.
• Un groupe d'ordre premier est cyclique, engendré par n'importe lequel de ses éléments autres que $e$.
:::

:::contre-exemple La réciproque est fausse
$\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$. La réciproque est vraie pour les diviseurs premiers : c'est le théorème de Cauchy (partie 7).
:::

:::propriete Ordre d'un produit
Si $g$ et $h$ **commutent** et ont des ordres $a$ et $b$ **premiers entre eux**, alors $gh$ est d'ordre $ab$.
:::

:::contre-exemple Sans la commutation
Dans $\mathfrak{S}_3$, $(1\;2)(1\;2\;3) = (2\;3)$ : le produit d'un élément d'ordre $2$ et d'un élément d'ordre $3$ est ici d'ordre $2$.
:::`
      },
      {
        title: r`3. Groupes cycliques et racines de l'unité`,
        content: r`:::definition
Un groupe engendré par un seul élément est **monogène**. Il est isomorphe à $\mathbb{Z}$ s'il est infini, à $\mathbb{Z}/n\mathbb{Z}$ s'il est fini d'ordre $n$. Dans ce second cas, il est dit **cyclique**.
:::

:::theoreme Structure de $\mathbb{Z}/n\mathbb{Z}$
• Ses générateurs sont les classes $\bar k$ avec $k \wedge n = 1$ : il y en a $\varphi(n)$.
• Pour chaque diviseur $d$ de $n$, il a **un unique** sous-groupe d'ordre $d$, qui est cyclique, et $\varphi(d)$ éléments d'ordre $d$.
• En comptant les éléments selon leur ordre, $\displaystyle\sum_{d \mid n}\varphi(d) = n$.
:::

:::exemple
Dans $\mathbb{Z}/12\mathbb{Z}$, l'unique sous-groupe d'ordre $4$ est $\{0, 3, 6, 9\}$. Les éléments d'ordre $4$ sont $3$ et $9$ : il y en a $\varphi(4) = 2$.
:::

:::propriete Produits et morphismes
• $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ est cyclique si et seulement si $m \wedge n = 1$.
• Il y a $m \wedge n$ morphismes de $\mathbb{Z}/m\mathbb{Z}$ dans $\mathbb{Z}/n\mathbb{Z}$.
• $\operatorname{Aut}(\mathbb{Z}/n\mathbb{Z}) \simeq (\mathbb{Z}/n\mathbb{Z})^\times$.
:::

:::propriete Racines de l'unité
$\mathbb{U}_n = \{z \in \mathbb{C} : z^n = 1\}$ est l'unique sous-groupe d'ordre $n$ de $\mathbb{C}^*$. On a $\mathbb{U}_m \subset \mathbb{U}_n$ si et seulement si $m$ divise $n$.
:::

:::theoreme
Tout sous-groupe fini du groupe multiplicatif d'un corps commutatif est cyclique.
:::

:::demonstration
1. Soit $\Gamma$ un tel groupe, d'ordre $n$, et $x \in \Gamma$ d'ordre $d$. Les $d$ éléments de $\langle x \rangle$ sont racines de $X^d - 1$, qui a au plus $d$ racines dans un corps : ce sont **toutes** les racines.
2. Les éléments d'ordre $d$ de $\Gamma$ sont donc les générateurs de $\langle x \rangle$. Il y en a $0$ ou $\varphi(d)$.
3. En comptant les éléments par ordre, $n \leq \sum_{d \mid n}\varphi(d) = n$. L'égalité impose qu'il y ait $\varphi(d)$ éléments d'ordre $d$ pour tout $d$, en particulier pour $d = n$.
:::`
      },
      {
        title: r`4. Sous-groupes distingués et quotients`,
        content: r`À quelle condition peut-on multiplier des classes en multipliant leurs représentants ?

:::definition
Un sous-groupe $H$ de $G$ est **distingué** (ou normal) si $gHg^{-1} = H$ pour tout $g \in G$. C'est exactement la condition pour que $gH \cdot g'H = gg'H$ définisse une loi de groupe sur $G/H$.
:::

Les sous-groupes distingués de $G$ sont les noyaux de morphismes partant de $G$.

:::theoreme Théorème d'isomorphisme
Un morphisme $f : G \to G'$ se factorise par $G/H$ si et seulement si $H \subset \ker f$. En particulier, $G/\ker f \simeq \operatorname{Im} f$.
:::

:::exemple Quotients à connaître

| Groupe | Sous-groupe distingué | Quotient |
|:---|:---|:---|
| $\mathbb{R}$ | $\mathbb{Z}$ | $\mathbb{U}$, par $t \mapsto e^{2i\pi t}$ |
| $GL_n(K)$ | $SL_n(K)$ | $K^*$ |
| $O_n(\mathbb{R})$ | $SO_n(\mathbb{R})$ | $\{\pm 1\}$ |
| $\mathfrak{S}_n$, $n \geq 2$ | $\mathfrak{A}_n$ | $\{\pm 1\}$ |
| $\mathfrak{S}_4$ | $V_4$ | $\mathfrak{S}_3$ |
| groupe affine de $E$ | translations | $GL(E)$ |
:::

:::propriete Correspondance
Les sous-groupes de $G/H$ sont les $K/H$, où $K$ est un sous-groupe de $G$ contenant $H$. De plus, $K/H$ est distingué dans $G/H$ si et seulement si $K$ l'est dans $G$.
:::

:::propriete Deux critères utiles
• Un sous-groupe d'**indice $2$** est distingué et contient tous les carrés.
• **Produit direct interne.** Si $H$ et $K$ sont distingués, $H \cap K = \{e\}$ et $HK = G$, alors $(h, k) \mapsto hk$ est un isomorphisme de $H \times K$ sur $G$.
:::

:::contre-exemple « Être distingué » n'est pas transitif
Dans $\mathfrak{S}_4$, $\{\mathrm{id}, (1\;2)(3\;4)\}$ est distingué dans $V_4$, qui l'est dans $\mathfrak{S}_4$. Mais il n'est pas distingué dans $\mathfrak{S}_4$ : la conjugaison par $(2\;3)$ envoie $(1\;2)(3\;4)$ sur $(1\;3)(2\;4)$.
:::`
      },
      {
        title: r`5. Conjugaison, centre et groupe dérivé`,
        content: r`:::idee Principe de transport
$gxg^{-1}$ a la même nature que $x$, « vue à travers $g$ ». Il a le même ordre. Si $x$ est une permutation, il a le même type. Si $x$ est une rotation d'axe $\Delta$, c'est une rotation d'axe $g(\Delta)$.
:::

:::definition
• Le **centre** $Z(G)$ est l'ensemble des éléments qui commutent avec tous les autres.
• Le **groupe dérivé** $D(G)$ est engendré par les commutateurs $ghg^{-1}h^{-1}$.
• Un groupe est **simple** s'il a exactement deux sous-groupes distingués, $\{e\}$ et lui-même.
:::

:::propriete
• Les **automorphismes intérieurs** $i_g : x \mapsto gxg^{-1}$ forment un sous-groupe distingué de $\operatorname{Aut}(G)$, isomorphe à $G/Z(G)$.
• Un sous-groupe est distingué si et seulement s'il est réunion de classes de conjugaison.
• $D(G)$ est distingué et $G/D(G)$ est abélien. Tout morphisme de $G$ dans un groupe abélien se factorise par $G/D(G)$.
• Les groupes abéliens simples sont les groupes d'ordre premier.
:::

:::propriete
Si $G/Z(G)$ est cyclique, alors $G$ est abélien.
:::

:::demonstration
1. Soit $gZ(G)$ un générateur du quotient. Tout élément de $G$ s'écrit $g^kz$ avec $z \in Z(G)$.
2. Alors $g^kz \cdot g^lz' = g^{k+l}zz' = g^lz' \cdot g^kz$ : deux éléments quelconques commutent.
:::

:::exemple
Dans $\mathfrak{S}_3$ : le centre est $\{\mathrm{id}\}$, le groupe dérivé est $\mathfrak{A}_3$, d'ordre $3$, et le quotient $\mathfrak{S}_3/\mathfrak{A}_3$ est d'ordre $2$, donc abélien.
:::`
      },
      {
        title: r`6. Actions de groupes : orbites et stabilisateurs`,
        content: r`:::definition
Une **action** de $G$ sur un ensemble $X$ est un morphisme $G \to \mathfrak{S}(X)$, noté $(g, x) \mapsto g \cdot x$.
• L'**orbite** de $x$ est $G \cdot x = \{g \cdot x : g \in G\}$. Les orbites forment une partition de $X$.
• Le **stabilisateur** de $x$ est le sous-groupe $G_x = \{g \in G : g \cdot x = x\}$.
:::

:::theoreme Orbite et stabilisateur
L'application $gG_x \mapsto g \cdot x$ est une bijection de $G/G_x$ sur $G \cdot x$. Si $G$ est fini,
$$|G \cdot x| = \frac{|G|}{|G_x|}.$$
De plus, les stabilisateurs de deux points d'une même orbite sont conjugués : $G_{g \cdot x} = gG_xg^{-1}$.
:::

:::exemple Compter les rotations d'un cube
Le groupe des rotations du cube agit sur les $6$ faces. Il y a une seule orbite, et le stabilisateur d'une face est formé des $4$ rotations autour de son axe. Le groupe a donc $6 \times 4 = 24$ éléments.
:::

:::definition Vocabulaire
L'action est **transitive** s'il n'y a qu'une orbite, **fidèle** si le morphisme $G \to \mathfrak{S}(X)$ est injectif, **libre** si tous les stabilisateurs sont réduits à $\{e\}$.
:::

**Trois actions d'un groupe sur lui-même ou sur ses classes.**

| Action | Propriétés | Ce qu'elle donne |
|:---|:---|:---|
| Translation à gauche sur $G$ | libre et transitive | **Cayley** : tout groupe d'ordre $n$ est isomorphe à un sous-groupe de $\mathfrak{S}_n$ |
| Conjugaison sur $G$ | orbites : classes de conjugaison ; stabilisateur de $x$ : son **centralisateur** | formule des classes |
| Translation sur $G/H$ | transitive, de noyau $\bigcap_g gHg^{-1}$ | le plus grand sous-groupe distingué contenu dans $H$ |

:::remarque Classer, c'est décrire des orbites
Le rang classe les matrices à équivalence près, la réduction de Jordan à similitude près, la signature classe les matrices symétriques réelles à congruence près.
:::`
      },
      {
        title: r`7. Formule des classes et groupes d'ordre $p^k$`,
        content: r`:::theoreme Formule des classes
Si $G$ et $X$ sont finis et si $x_1, \dots, x_k$ représentent les orbites, alors $|X| = \displaystyle\sum_{i=1}^k [G : G_{x_i}]$.

Pour la conjugaison, $|G| = |Z(G)| + \sum_i [G : C(x_i)]$, où $C(x)$ est le centralisateur de $x$ et où l'on somme sur les classes ayant au moins deux éléments.
:::

Soit $p$ un nombre premier. Un **$p$-groupe** est un groupe d'ordre $p^k$ avec $k \geq 1$.

:::propriete $p$-groupes
Soit $G$ un $p$-groupe.
• Si $G$ agit sur un ensemble fini $X$, alors $|X| \equiv |X^G| \pmod p$, où $X^G$ est l'ensemble des points fixes.
• Le centre de $G$ n'est pas réduit à $\{e\}$.
• Si $|G| = p^2$, alors $G$ est abélien.
:::

:::demonstration
1. Une orbite non réduite à un point a pour cardinal un diviseur de $p^k$ autre que $1$, donc un multiple de $p$. D'où la congruence.
2. On l'applique à la conjugaison de $G$ sur lui-même. Les points fixes sont les éléments du centre : $|Z(G)| \equiv |G| \equiv 0 \pmod p$. Comme $e \in Z(G)$, le centre a au moins $p$ éléments.
3. Si $|G| = p^2$, $G/Z(G)$ est d'ordre $1$ ou $p$, donc cyclique. Alors $G$ est abélien (partie 5).
:::

:::theoreme Cauchy
Si un nombre premier $p$ divise $|G|$, alors $G$ a un élément d'ordre $p$.
:::

:::demonstration
1. $\mathbb{Z}/p\mathbb{Z}$ agit par permutation circulaire sur $X = \{(g_1, \dots, g_p) \in G^p : g_1 \cdots g_p = e\}$, de cardinal $|G|^{p-1}$.
2. Les points fixes sont les $(g, \dots, g)$ avec $g^p = e$. Leur nombre est congru à $|X|$ modulo $p$, donc divisible par $p$.
3. Il n'est pas nul, car $(e, \dots, e)$ est un point fixe. Il existe donc $g \neq e$ tel que $g^p = e$.
:::

:::exemple
Un groupe d'ordre $15$ a un élément d'ordre $3$ et un élément d'ordre $5$.
:::

:::question Un groupe d'ordre $p^3$ est-il toujours abélien ?
Non. Le groupe diédral $D_4$, d'ordre $8 = 2^3$, ne l'est pas. L'argument précédent échoue : $G/Z(G)$ peut être d'ordre $p^2$ sans être cyclique.
:::`
      },
      {
        title: r`8. Dénombrer à symétrie près : formule de Burnside`,
        content: r`:::theoreme Formule de Burnside
Soit $G$ un groupe fini agissant sur un ensemble fini $X$. Le nombre d'orbites est la **moyenne** du nombre de points fixes :
$$|X/G| = \frac{1}{|G|}\sum_{g \in G}|\operatorname{Fix}(g)|.$$
:::

:::methode Appliquer la formule à des coloriages
$G$ agit sur un ensemble fini $S$ d'emplacements, donc sur les coloriages $S \to \{1, \dots, k\}$.
1. Un coloriage est fixé par $g$ si et seulement s'il est constant sur chaque cycle de la permutation de $S$ associée à $g$.
2. Donc $|\operatorname{Fix}(g)| = k^{c(g)}$, où $c(g)$ est le nombre de cycles, **points fixes compris**.
3. On regroupe les éléments par classes de conjugaison : un représentant de chaque classe suffit.
:::

:::exemple Sommets d'un carré, deux couleurs
On trouve $\frac{1}{8}(2^4 + 2 \times 2^3 + 3 \times 2^2 + 2 \times 2) = \frac{48}{8} = 6$ coloriages à isométrie près. Les voici.
:::

<svg class="geo-svg-figure" viewBox="0 0 320 190" width="320" height="190" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Les six coloriages des sommets d'un carré en bleu et blanc, à isométrie près : aucun sommet bleu, un seul, deux voisins, deux opposés, trois, quatre." xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="var(--text-muted, #64748b)" stroke-width="2"><rect x="25" y="25" width="50" height="50"/><rect x="135" y="25" width="50" height="50"/><rect x="245" y="25" width="50" height="50"/><rect x="25" y="120" width="50" height="50"/><rect x="135" y="120" width="50" height="50"/><rect x="245" y="120" width="50" height="50"/></g><g stroke="var(--text-main, #0f172a)" stroke-width="2"><circle cx="25" cy="25" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="75" cy="25" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="75" cy="75" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="25" cy="75" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="135" cy="25" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="185" cy="25" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="185" cy="75" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="135" cy="75" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="245" cy="25" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="295" cy="25" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="295" cy="75" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="245" cy="75" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="25" cy="120" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="75" cy="120" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="75" cy="170" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="25" cy="170" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="135" cy="120" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="185" cy="120" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="185" cy="170" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="135" cy="170" r="9" fill="var(--bg-card, #ffffff)"/><circle cx="245" cy="120" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="295" cy="120" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="295" cy="170" r="9" fill="var(--fig-bleu, #2563eb)"/><circle cx="245" cy="170" r="9" fill="var(--fig-bleu, #2563eb)"/></g></svg>

:::corollaire Jordan
Si $G$ agit transitivement sur $X$ avec $|X| \geq 2$, il existe $g \in G$ sans point fixe. En effet, la moyenne vaut $1$, et l'élément neutre a $|X| \geq 2$ points fixes.
:::`
      },
      {
        title: r`9. Groupe symétrique : cycles et conjugaison`,
        content: r`Les permutations se composent de droite à gauche.

:::theoreme Décomposition en cycles
Toute $\sigma \in \mathfrak{S}_n$ est un produit de cycles à supports disjoints, de manière unique à l'ordre près. Ces cycles correspondent aux orbites de $\langle \sigma \rangle$ agissant sur $\{1, \dots, n\}$.

L'ordre de $\sigma$ est le **ppcm** des longueurs de ses cycles.
:::

:::theoreme Classes de conjugaison
On a $\sigma(a_1\;a_2\;\dots\;a_k)\sigma^{-1} = (\sigma(a_1)\;\sigma(a_2)\;\dots\;\sigma(a_k))$.

Deux permutations sont donc conjuguées dans $\mathfrak{S}_n$ si et seulement si elles ont le même **type**, c'est-à-dire les mêmes longueurs de cycles. Il y a autant de classes que de partitions de l'entier $n$.
:::

:::propriete Cardinaux
Si $\sigma$ a $m_k$ cycles de longueur $k$ pour chaque $k \geq 1$ (points fixes compris), son centralisateur a $\prod_k k^{m_k}m_k!$ éléments, et sa classe en a $\dfrac{n!}{\prod_k k^{m_k}m_k!}$.
:::

:::exemple
Dans $\mathfrak{S}_4$, les doubles transpositions ont $m_2 = 2$ : le centralisateur a $2^2 \times 2! = 8$ éléments, et la classe $\frac{24}{8} = 3$.
:::

:::propriete Générateurs et centre
• $\mathfrak{S}_n$ est engendré par les transpositions ; par les $(1\;i)$ ; par les $(i\;i+1)$ ; ou encore par $(1\;2)$ et $(1\;2\;\dots\;n)$.
• Pour $n \geq 3$, son centre est réduit à l'identité.
:::`
      },
      {
        title: r`10. Signature et groupe alterné`,
        content: r`:::theoreme Signature
Pour $n \geq 2$, il existe un unique morphisme **surjectif** $\varepsilon : \mathfrak{S}_n \to \{\pm 1\}$. Il vaut $-1$ sur les transpositions, et
$$\varepsilon(\sigma) = (-1)^{I(\sigma)} = (-1)^{n - c(\sigma)},$$
où $I(\sigma)$ est le nombre d'inversions et $c(\sigma)$ le nombre d'orbites.
:::

En particulier, un cycle de longueur $k$ est de signature $(-1)^{k-1}$.

:::definition
Le **groupe alterné** est $\mathfrak{A}_n = \ker \varepsilon$. Il est d'ordre $\frac{n!}{2}$ pour $n \geq 2$.
:::

:::theoreme
• Pour $n \geq 3$, $\mathfrak{A}_n$ est engendré par les $3$-cycles, et $D(\mathfrak{S}_n) = \mathfrak{A}_n$.
• $\mathfrak{A}_n$ est **simple** pour $n = 3$ et pour $n \geq 5$ (développement 1).
• Pour $n \geq 5$, les seuls sous-groupes distingués de $\mathfrak{S}_n$ sont $\{\mathrm{id}\}$, $\mathfrak{A}_n$ et $\mathfrak{S}_n$.
:::

:::contre-exemple Le cas $n = 4$
$V_4 = \{\mathrm{id}, (1\;2)(3\;4), (1\;3)(2\;4), (1\;4)(2\;3)\}$ est distingué dans $\mathfrak{S}_4$ : c'est la réunion de deux classes de conjugaison. Donc $\mathfrak{A}_4$ n'est pas simple.
:::

:::attention Conjugaison dans $\mathfrak{A}_n$
Une classe de $\mathfrak{S}_n$ formée de permutations paires se coupe en deux classes de $\mathfrak{A}_n$ si et seulement si les longueurs des cycles, points fixes compris, sont impaires et deux à deux distinctes. Ainsi, $\mathfrak{A}_5$ a cinq classes, de cardinaux $1, 15, 20, 12, 12$.
:::`
      },
      {
        title: r`11. Groupes abéliens finis et groupes de petit ordre`,
        scope: 'externe',
        content: r`:::theoreme Théorème de structure
Tout groupe abélien fini non réduit à un élément est isomorphe à un produit $\mathbb{Z}/d_1\mathbb{Z} \times \dots \times \mathbb{Z}/d_s\mathbb{Z}$ avec $d_1 \geq 2$ et $d_1 \mid d_2 \mid \dots \mid d_s$.

La suite $(d_1, \dots, d_s)$ est **unique** : ce sont les **facteurs invariants**.
:::

L'unicité porte sur la suite, pas sur les sous-groupes de la décomposition. L'entier $d_s$ est l'**exposant** du groupe, c'est-à-dire le ppcm des ordres de ses éléments.

:::exemple Trouver les facteurs invariants
$\mathbb{Z}/12\mathbb{Z} \times \mathbb{Z}/18\mathbb{Z}$ : on sépare $12 = 4 \times 3$ et $18 = 2 \times 9$. On regroupe les plus grandes puissances, $4 \times 9 = 36$, puis les suivantes, $2 \times 3 = 6$. Le groupe est isomorphe à $\mathbb{Z}/6\mathbb{Z} \times \mathbb{Z}/36\mathbb{Z}$.
:::

:::corollaire
Le nombre de groupes abéliens d'ordre $p_1^{a_1} \cdots p_k^{a_k}$ est $P(a_1) \cdots P(a_k)$, où $P(a)$ est le nombre de partitions de l'entier $a$.
:::

**Groupes d'ordre au plus $8$, à isomorphisme près.**

| Ordre | Groupes |
|:---:|:---|
| $1, 2, 3, 5, 7$ | le groupe cyclique |
| $4$ | $\mathbb{Z}/4\mathbb{Z}$, $(\mathbb{Z}/2\mathbb{Z})^2$ |
| $6$ | $\mathbb{Z}/6\mathbb{Z}$, $\mathfrak{S}_3$ |
| $8$ | $\mathbb{Z}/8\mathbb{Z}$, $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$, $(\mathbb{Z}/2\mathbb{Z})^3$, $D_4$, $\mathbb{H}_8$ |

Ici, $D_4$ est le groupe des isométries du carré, et $\mathbb{H}_8 = \{\pm 1, \pm i, \pm j, \pm k\}$ celui des quaternions. Ils se distinguent par leurs éléments d'ordre $2$ : cinq pour $D_4$, un seul pour $\mathbb{H}_8$.`
      }
    ],
    methods: [
      {
        title: r`Méthode : Identifier un groupe quotient`,
        example: r`$V_4 = \{\mathrm{id}, (1\;2)(3\;4), (1\;3)(2\;4), (1\;4)(2\;3)\}$ est distingué dans $\mathfrak{S}_4$. Quel est le quotient ?`,
        steps: [
          r`**1. Chercher un morphisme surjectif de noyau donné**, plutôt que de manipuler des classes. Ici, on cherche un ensemble à trois éléments sur lequel $\mathfrak{S}_4$ agit.`,
          r`**2. Construire l'action.** $\mathfrak{S}_4$ agit sur l'ensemble $X$ des trois partages de $\{1, 2, 3, 4\}$ en deux paires : $x_1 = \{\{1, 2\}, \{3, 4\}\}$, $x_2 = \{\{1, 3\}, \{2, 4\}\}$, $x_3 = \{\{1, 4\}, \{2, 3\}\}$. On obtient un morphisme $f : \mathfrak{S}_4 \to \mathfrak{S}(X) \simeq \mathfrak{S}_3$.`,
          r`**3. Surjectivité.** $(1\;2)$ fixe $x_1$ et échange $x_2$ et $x_3$. De même, $(1\;3)$ fixe $x_2$ et échange $x_1$ et $x_3$. L'image contient deux transpositions distinctes, donc c'est $\mathfrak{S}(X)$.`,
          r`**4. Noyau.** Les éléments de $V_4$ fixent chaque partage : $V_4 \subset \ker f$. Or $|\ker f| = \frac{24}{6} = 4$, donc $\ker f = V_4$. On retrouve que $V_4$ est distingué.`,
          r`**5. Conclure.** $\mathfrak{S}_4/V_4 \simeq \mathfrak{S}_3$. Attention : ce quotient d'ordre $6$ n'est pas cyclique ; compter ne suffit pas à identifier.`
        ]
      },
      {
        title: r`Méthode : Dénombrer à symétrie près avec la formule de Burnside`,
        example: r`Nombre de coloriages des sommets d'un carré avec $k$ couleurs, à isométrie du carré près.`,
        steps: [
          r`**1. Préciser le groupe et l'ensemble.** $G = D_4$, d'ordre $8$, agit sur les $k^4$ coloriages des sommets $1, 2, 3, 4$ (numérotés en tournant).`,
          r`**2. Compter les cycles de chaque isométrie sur les sommets.** Identité : $4$ cycles. Rotations d'un quart de tour ($2$ éléments) : $1$ cycle. Demi-tour : $2$ cycles. Réflexions d'axe une diagonale ($2$ éléments) : $3$ cycles. Réflexions d'axe une médiatrice ($2$ éléments) : $2$ cycles.`,
          r`**3. Appliquer la formule.** Le nombre cherché est $\frac{1}{8}\big(k^4 + 2k^3 + 3k^2 + 2k\big)$.`,
          r`**4. Contrôler.** Pour $k = 1$ : $\frac{8}{8} = 1$. Pour $k = 2$ : $\frac{16 + 16 + 12 + 4}{8} = 6$, ce que l'on vérifie à la main : selon le nombre de sommets noirs, $1 + 1 + 2 + 1 + 1$. Pour $k = 3$ : $\frac{81 + 54 + 27 + 6}{8} = 21$.`,
          r`**5. Se demander si l'on autorise les réflexions.** Avec les seules rotations, on obtiendrait $\frac{1}{4}(k^4 + k^2 + 2k)$, soit $24$ pour $k = 3$ : ce n'est pas la même question.`
        ]
      },
      {
        title: r`Méthode : Étudier une permutation`,
        example: r`$\sigma \in \mathfrak{S}_9$, d'images successives $\sigma(1), \dots, \sigma(9)$ : $4, 9, 5, 7, 8, 3, 1, 6, 2$.`,
        steps: [
          r`**1. Décomposer.** On suit les images : $1 \to 4 \to 7 \to 1$, puis $2 \to 9 \to 2$, puis $3 \to 5 \to 8 \to 6 \to 3$. Donc $\sigma = (1\;4\;7)(2\;9)(3\;5\;8\;6)$.`,
          r`**2. Ordre et signature.** L'ordre est $\operatorname{ppcm}(3, 2, 4) = 12$. La signature est $(-1)^{9 - 3} = 1$, ou encore $(+1)(-1)(-1) = 1$.`,
          r`**3. Puissances.** $2026 = 12 \times 168 + 10$, donc $\sigma^{2026} = \sigma^{10}$. Les cycles commutent : $(1\;4\;7)^{10} = (1\;4\;7)$, $(2\;9)^{10} = \mathrm{id}$ et $(3\;5\;8\;6)^{10} = (3\;5\;8\;6)^2 = (3\;8)(5\;6)$. Ainsi $\sigma^{2026} = (1\;4\;7)(3\;8)(5\;6)$.`,
          r`**4. Centralisateur.** Un cycle de chaque longueur $3$, $2$, $4$ : le centralisateur est de cardinal $3 \times 2 \times 4 = 24$, et la classe de conjugaison a $\frac{9!}{24} = 15\,120$ éléments.`,
          r`**5. Trouver un élément qui conjugue.** Pour écrire $\tau = g\sigma g^{-1}$ avec $\tau$ de même type, on écrit les cycles de $\sigma$ et ceux de $\tau$ l'un sous l'autre, longueurs alignées : $g$ envoie chaque élément sur celui écrit au-dessous.`
        ]
      }
    ],
    developments: [
      {
        title: r`Simplicité du groupe alterné $\mathfrak{A}_n$ pour $n \geq 5$`,
        lessons: agregLecons([103, 104, 105, 108], [102, 301, 302]),
        statement: r`Pour $n \geq 5$, le groupe $\mathfrak{A}_n$ est simple : ses seuls sous-groupes distingués sont $\{\mathrm{id}\}$ et $\mathfrak{A}_n$.
**Conséquence.** Pour $n \geq 5$, les seuls sous-groupes distingués de $\mathfrak{S}_n$ sont $\{\mathrm{id}\}$, $\mathfrak{A}_n$ et $\mathfrak{S}_n$.`,
        proof: r`:::idee
Un sous-groupe distingué qui contient un seul $3$-cycle les contient tous. On part donc d'un élément quelconque et on fabrique, par un commutateur, un élément de support si petit qu'on peut le traiter à la main.
:::

On compose les permutations de droite à gauche. Le groupe $\mathfrak{A}_n$ n'est pas réduit à l'identité.

**Étape 1 : les $3$-cycles engendrent $\mathfrak{A}_n$.** Une permutation paire est un produit d'un nombre pair de transpositions, donc un produit d'éléments de la forme $tt'$, où $t$ et $t'$ sont des transpositions. Si $t = t'$, $tt' = \mathrm{id}$. Si leurs supports ont un seul élément commun, $(a\;b)(b\;c) = (a\;b\;c)$. S'ils sont disjoints, $(a\;b)(c\;d) = (a\;b)(b\;c)\,(b\;c)(c\;d) = (a\;b\;c)(b\;c\;d)$.

**Étape 2 : les $3$-cycles sont conjugués dans $\mathfrak{A}_n$.** Soit $(a\;b\;c)$ et $(a'\;b'\;c')$ deux $3$-cycles et $g \in \mathfrak{S}_n$ telle que $g(a) = a'$, $g(b) = b'$, $g(c) = c'$. Alors $g(a\;b\;c)g^{-1} = (a'\;b'\;c')$. Si $g$ est impaire, on choisit deux éléments distincts $d, e \notin \{a, b, c\}$, ce qui est possible **car $n \geq 5$**. La permutation $g(d\;e)$ est paire et convient aussi.

Par conséquent, **un sous-groupe distingué de $\mathfrak{A}_n$ qui contient un $3$-cycle les contient tous, donc est égal à $\mathfrak{A}_n$**.

**Étape 3 : construire un élément de petit support.** Soit $N \neq \{\mathrm{id}\}$ un sous-groupe distingué de $\mathfrak{A}_n$ et $\sigma \in N$, $\sigma \neq \mathrm{id}$. Soit $a$ tel que $b := \sigma(a) \neq a$. Choisissons $c \notin \{a, b, \sigma(b)\}$ et posons $\tau = (a\;c\;b)$, c'est-à-dire $a \mapsto c \mapsto b \mapsto a$. Considérons
$$\rho = \tau\sigma\tau^{-1}\sigma^{-1} = (\tau\sigma\tau^{-1})\,\sigma^{-1} = \tau\,(\sigma\tau^{-1}\sigma^{-1}).$$
• La première écriture montre que $\rho \in N$.
• La seconde montre que $\rho$ est le produit de $\tau$, de support $\{a, b, c\}$, et d'un $3$-cycle de support $\{\sigma(a), \sigma(b), \sigma(c)\} = \{b, \sigma(b), \sigma(c)\}$. Donc $\rho$ fixe tout point hors de $\{a, b, c, \sigma(b), \sigma(c)\}$ : son support a **au plus cinq éléments**.
• $\rho \neq \mathrm{id}$ : en effet, $\rho(b) = \tau\sigma\tau^{-1}(a) = \tau\sigma(b)$, et $\tau(\sigma(b)) = b$ équivaudrait à $\sigma(b) = \tau^{-1}(b) = c$, ce qui est exclu.

**Étape 4 : en déduire un $3$-cycle.** La permutation $\rho$ est paire, différente de l'identité et de support de cardinal au plus $5$. Elle est donc d'un des trois types suivants.

*Cas 1 : $\rho$ est un $3$-cycle.* C'est terminé.

*Cas 2 : $\rho = (x\;y)(z\;t)$.* **Comme $n \geq 5$**, il existe $u \notin \{x, y, z, t\}$. Soit $\kappa = (x\;y\;u) \in \mathfrak{A}_n$. Alors $\kappa\rho\kappa^{-1} = (y\;u)(z\;t) \in N$ et
$$\kappa\rho\kappa^{-1}\rho^{-1} = (y\;u)(z\;t)(z\;t)(x\;y) = (y\;u)(x\;y) = (x\;u\;y) \in N.$$

*Cas 3 : $\rho = (x\;y\;z\;t\;u)$.* Soit $\kappa = (x\;y\;z) \in \mathfrak{A}_n$. Alors $\kappa\rho\kappa^{-1} = (y\;z\;x\;t\;u) \in N$, et un calcul direct donne
$$\kappa\rho\kappa^{-1}\rho^{-1} = (y\;z\;x\;t\;u)(x\;u\;t\;z\;y) = (x\;y\;t) \in N.$$
En effet, $x \mapsto u \mapsto y$, $y \mapsto x \mapsto t$, $t \mapsto z \mapsto x$, $z \mapsto y \mapsto z$ et $u \mapsto t \mapsto u$.

Dans tous les cas, $N$ contient un $3$-cycle, donc $N = \mathfrak{A}_n$ d'après l'étape 2.

**Étape 5 : la conséquence sur $\mathfrak{S}_n$.** Soit $M$ un sous-groupe distingué de $\mathfrak{S}_n$. Alors $M \cap \mathfrak{A}_n$ est distingué dans $\mathfrak{A}_n$.

S'il est égal à $\mathfrak{A}_n$, alors $\mathfrak{A}_n \subset M$, et $M$ vaut $\mathfrak{A}_n$ ou $\mathfrak{S}_n$ puisque $\mathfrak{A}_n$ est d'indice $2$. Sinon, $M \cap \mathfrak{A}_n = \{\mathrm{id}\}$ et la signature est injective sur $M$, donc $|M| \leq 2$. Si $M = \{\mathrm{id}, m\}$ avec $m \neq \mathrm{id}$, alors $gmg^{-1} = m$ pour tout $g \in \mathfrak{S}_n$, et $m$ est dans le centre de $\mathfrak{S}_n$, réduit à l'identité pour $n \geq 3$ : c'est absurde. Donc $M = \{\mathrm{id}\}$. $\blacksquare$`,
        tips: [
          r`Repérer les deux endroits où sert $n \geq 5$ : la conjugaison des $3$-cycles et le cas d'une double transposition. Pour $n = 4$, $V_4$ met la preuve en défaut.`,
          r`Avoir en tête l'idée de l'étape 3 : un commutateur de $\sigma$ avec un élément de petit support a lui-même un petit support.`,
          r`Savoir traiter $\mathfrak{A}_5$ par les cardinaux des classes : $1, 15, 20, 12, 12$. Aucune somme partielle contenant $1$, autre que $1$ et $60$, ne divise $60$.`
        ]
      },
      {
        title: r`Formule de Burnside et dénombrement des colliers`,
        lessons: agregLecons([101, 104, 190], [133, 301, 310]),
        statement: r`**1.** Soit $G$ un groupe fini agissant sur un ensemble fini $X$. Le nombre d'orbites est $\displaystyle\frac{1}{|G|}\sum_{g \in G}|\operatorname{Fix}(g)|$.
**2.** Soit $n, k \geq 1$. Le nombre de colliers de $n$ perles de $k$ couleurs, à rotation près, est
$$N(n, k) = \frac{1}{n}\sum_{d \mid n} \varphi(d)\,k^{n/d}.$$
**3.** Si $G$ agit transitivement sur $X$ et si $|X| \geq 2$, il existe un élément de $G$ sans point fixe.`,
        proof: r`:::idee
On compte de deux façons les couples (élément du groupe, point fixé). La relation entre orbite et stabilisateur transforme l'un des comptages en nombre d'orbites.
:::

**Étape 1 : la formule de Burnside (point 1).** Comptons de deux façons les éléments de $\mathcal{I} = \{(g, x) \in G \times X : g \cdot x = x\}$. En sommant d'abord sur $g$, $|\mathcal{I}| = \sum_{g \in G} |\operatorname{Fix}(g)|$. En sommant d'abord sur $x$, $|\mathcal{I}| = \sum_{x \in X} |G_x|$. Or l'application $gG_x \mapsto g \cdot x$ est une bijection de $G/G_x$ sur l'orbite de $x$, donc $|G_x| = \dfrac{|G|}{|G \cdot x|}$.

En regroupant les éléments $x$ par orbites,
$$|\mathcal{I}| = |G|\sum_{x \in X}\frac{1}{|G \cdot x|} = |G|\sum_{\Omega \text{ orbite}}\ \sum_{x \in \Omega}\frac{1}{|\Omega|} = |G| \times (\text{nombre d'orbites}),$$
car chaque somme intérieure vaut $1$. On divise par $|G|$.

**Étape 2 : les colliers (point 2).** Numérotons les positions des perles par les éléments de $\mathbb{Z}/n\mathbb{Z}$. Un coloriage est une application $c : \mathbb{Z}/n\mathbb{Z} \to \{1, \dots, k\}$. Le groupe $G = \mathbb{Z}/n\mathbb{Z}$ agit sur l'ensemble $X$ des $k^n$ coloriages par $(m \cdot c)(i) = c(i - m)$, et un collier est une orbite.

Soit $m \in \mathbb{Z}/n\mathbb{Z}$, d'ordre $d$. Un coloriage $c$ est fixé par $m$ si et seulement si $c(i) = c(i - m)$ pour tout $i$, c'est-à-dire si $c$ est constant sur chaque classe modulo le sous-groupe $\langle m \rangle$. Ces classes sont au nombre de $\frac{n}{d}$, et l'on choisit librement une couleur pour chacune : $|\operatorname{Fix}(m)| = k^{n/d}$.

Pour chaque diviseur $d$ de $n$, le groupe $\mathbb{Z}/n\mathbb{Z}$ possède exactement $\varphi(d)$ éléments d'ordre $d$. En effet, ces éléments appartiennent à l'unique sous-groupe d'ordre $d$, qui est cyclique, et en sont les générateurs. La formule de Burnside donne donc
$$N(n, k) = \frac{1}{n}\sum_{m \in \mathbb{Z}/n\mathbb{Z}} |\operatorname{Fix}(m)| = \frac{1}{n}\sum_{d \mid n}\varphi(d)\,k^{n/d}.$$

*Exemple.* Pour $n = 6$ et $k = 2$ : $\frac{1}{6}\big(\varphi(1)2^6 + \varphi(2)2^3 + \varphi(3)2^2 + \varphi(6)2\big) = \frac{64 + 8 + 8 + 4}{6} = 14$.

*Application arithmétique.* Pour $n = p$ premier, $N(p, k) = \frac{1}{p}\big(k^p + (p-1)k\big)$ est un entier. Donc $p$ divise $k^p - k + pk$, et $k^p \equiv k \pmod p$ : c'est le petit théorème de Fermat.

**Étape 3 : un élément sans point fixe (point 3).** L'action étant transitive, il y a une seule orbite, donc $\frac{1}{|G|}\sum_{g \in G}|\operatorname{Fix}(g)| = 1$. L'élément neutre a $|X| \geq 2$ points fixes, soit strictement plus que la moyenne. Il existe donc $g \in G$ tel que $|\operatorname{Fix}(g)| < 1$, c'est-à-dire sans point fixe. $\blacksquare$`,
        tips: [
          r`Être prêt à passer aux colliers que l'on peut aussi retourner : le groupe devient $D_n$, et le résultat dépend de la parité de $n$. Pour $n = 6$ et $k = 2$, on trouve $13$.`,
          r`Reformulation du point 3 à connaître : si $H$ est un sous-groupe strict d'un groupe fini $G$, les conjugués de $H$ ne recouvrent pas $G$ (faire agir $G$ sur $G/H$).`,
          r`Cette reformulation est fausse pour un groupe infini : pour $n \geq 2$, $GL_n(\mathbb{C})$ est la réunion des conjugués du sous-groupe des matrices triangulaires.`
        ]
      },
      {
        title: r`Théorème de Frobenius-Zolotarev`,
        lessons: agregLecons([105, 106, 108, 149], [102, 123, 302, 307]),
        statement: r`Soit $p$ un nombre premier impair et $n \geq 1$. Tout $A \in GL_n(\mathbb{F}_p)$ est une permutation de l'ensemble fini $\mathbb{F}_p^n$ ; on note $\varepsilon(A)$ sa signature. Alors
$$\varepsilon(A) = \left(\frac{\det A}{p}\right),$$
où $\left(\frac{a}{p}\right)$ vaut $1$ si $a \in \mathbb{F}_p^*$ est un carré, et $-1$ sinon.
**Application.** $\left(\dfrac{2}{p}\right) = (-1)^{(p^2 - 1)/8}$.`,
        proof: r`:::idee
La signature et le symbole de Legendre du déterminant sont deux morphismes de $GL_n(\mathbb{F}_p)$ dans $\{\pm 1\}$. Le pivot de Gauss ramène leur comparaison à la dimension $1$, où tout se lit sur un générateur de $\mathbb{F}_p^*$.
:::

L'application $\varepsilon : GL_n(\mathbb{F}_p) \to \{\pm 1\}$ est un morphisme de groupes, composé de l'injection $GL_n(\mathbb{F}_p) \to \mathfrak{S}(\mathbb{F}_p^n)$ et de la signature.

**Étape 1 : réduction au déterminant.** D'après l'algorithme du pivot, $A = T\,D(\delta)\,T'$, où $\delta = \det A$, $D(\delta) = \operatorname{diag}(1, \dots, 1, \delta)$ et $T, T'$ sont des produits de transvections $T_{ij}(\lambda) = I_n + \lambda E_{ij}$. Or $T_{ij}(\lambda)^p = T_{ij}(p\lambda) = I_n$, donc $\varepsilon(T_{ij}(\lambda))^p = 1$. **Comme $p$ est impair**, $\varepsilon(T_{ij}(\lambda)) = 1$. Ainsi
$$\varepsilon(A) = \varepsilon(D(\delta)).$$

**Étape 2 : réduction à la dimension $1$.** La permutation $D(\delta)$ laisse stable chacune des $p^{n-1}$ droites affines $\{(x_1, \dots, x_{n-1})\} \times \mathbb{F}_p$, et agit sur chacune comme $m_\delta : x \mapsto \delta x$ sur $\mathbb{F}_p$. Elle est donc le produit de $p^{n-1}$ permutations à supports disjoints, toutes de signature $\varepsilon(m_\delta)$. Comme $p^{n-1}$ est impair,
$$\varepsilon(A) = \varepsilon(m_\delta)^{p^{n-1}} = \varepsilon(m_\delta).$$

**Étape 3 : la dimension $1$.** L'application $\chi : \mathbb{F}_p^* \to \{\pm 1\}$, $\delta \mapsto \varepsilon(m_\delta)$, est un morphisme de groupes. Le groupe $\mathbb{F}_p^*$ est cyclique ; soit $g$ un générateur. La permutation $m_g$ fixe $0$ et permute circulairement les $p - 1$ éléments $1, g, g^2, \dots, g^{p-2}$ : c'est un cycle de longueur $p - 1$, qui est paire. Donc $\chi(g) = -1$, et $\chi$ est surjectif : son noyau est d'indice $2$.

Pour tout $a \in \mathbb{F}_p^*$, $\chi(a^2) = \chi(a)^2 = 1$ : le noyau contient le sous-groupe $C$ des carrés. Or $C$ est l'image du morphisme $x \mapsto x^2$ de $\mathbb{F}_p^*$, de noyau $\{\pm 1\}$ à deux éléments (car $p \neq 2$), donc $C$ est aussi d'indice $2$. Par conséquent $\ker \chi = C$, et $\chi(\delta) = \left(\frac{\delta}{p}\right)$. Ceci démontre le théorème.

**Étape 4 : l'application à $2$.** D'après le théorème avec $n = 1$, $\left(\frac{2}{p}\right)$ est la signature de $x \mapsto 2x$ sur $\mathbb{F}_p$. Identifions $\mathbb{F}_p$ à $\{0, 1, \dots, p - 1\}$ et posons $m = \frac{p-1}{2}$.

Les images de $0, 1, \dots, m$ sont $0, 2, \dots, 2m = p - 1$ ; celles de $m + 1, \dots, p - 1$ sont $1, 3, \dots, p - 2$. Chacune de ces deux listes est croissante. Les inversions proviennent donc des couples formés d'un nombre pair $2k$ de la première liste et d'un nombre impair de la seconde, plus petit que $2k$ : il y en a $k$. Le nombre d'inversions est
$$\sum_{k=0}^{m} k = \frac{m(m+1)}{2} = \frac{p^2 - 1}{8}. \qquad \blacksquare$$`,
        tips: [
          r`Bien distinguer les deux rôles de $A$ : application linéaire et permutation d'un ensemble à $p^n$ éléments.`,
          r`Justifier que $\mathbb{F}_p^*$ est cyclique si le jury le demande : c'est un sous-groupe fini du groupe multiplicatif d'un corps.`,
          r`Le résultat s'étend à $\mathbb{F}_q$ avec $q$ impair. Pour $q$ pair, la signature vaut toujours $1$, sauf pour $n = q = 2$ : $GL_2(\mathbb{F}_2) \simeq \mathfrak{S}_3$ contient des transpositions.`
        ]
      },
      {
        title: r`Structure des groupes abéliens finis, par prolongement des caractères`,
        scope: 'externe',
        lessons: agregLecons([102, 104], []),
        statement: r`Soit $G$ un groupe abélien fini non réduit à un élément. Il existe une unique suite d'entiers $2 \leq d_1 \mid d_2 \mid \dots \mid d_s$ telle que
$$G \simeq \mathbb{Z}/d_1\mathbb{Z} \times \dots \times \mathbb{Z}/d_s\mathbb{Z}.$$`,
        proof: r`:::idee
On isole un facteur cyclique d'ordre maximal. Un caractère bien choisi, prolongé à tout le groupe, fournit le supplémentaire : son noyau. On recommence avec ce noyau, plus petit.
:::

Un **caractère** de $G$ est un morphisme $\chi : G \to \mathbb{C}^*$. Comme $G$ est fini, ses valeurs sont des racines de l'unité.

**Étape 1 : lemme 1 (prolongement).** *Soit $H$ un sous-groupe de $G$. Tout caractère $\chi$ de $H$ se prolonge en un caractère de $G$.*

Si $H \neq G$, soit $x \in G \setminus H$ et $m \geq 1$ le plus petit entier tel que $x^m \in H$ ; les entiers $k$ tels que $x^k \in H$ sont les multiples de $m$. Soit $z \in \mathbb{C}^*$ tel que $z^m = \chi(x^m)$. Sur le sous-groupe $H' = \{hx^k : h \in H, k \in \mathbb{Z}\}$, posons $\chi'(hx^k) = \chi(h)z^k$.
Cette définition est cohérente : si $hx^k = h'x^{k'}$, alors $x^{k - k'} \in H$, donc $k - k' = mq$ et $h' = hx^{mq}$. D'où $\chi(h')z^{k'} = \chi(h)\chi(x^m)^q z^{k'} = \chi(h)z^{mq + k'} = \chi(h)z^k$.
**Comme $G$ est abélien**, $\chi'$ est un morphisme ; il prolonge $\chi$ à $H'$, strictement plus grand que $H$. Comme $G$ est fini, on conclut en un nombre fini d'étapes.

**Étape 2 : lemme 2 (exposant).** *Soit $N$ le ppcm des ordres des éléments de $G$. Il existe un élément de $G$ d'ordre $N$.*
Soit $N = \prod_i p_i^{\alpha_i}$ la décomposition en facteurs premiers. Pour chaque $i$, il existe un élément dont l'ordre est de la forme $p_i^{\alpha_i}q_i$ ; sa puissance $q_i$-ième, notée $y_i$, est d'ordre $p_i^{\alpha_i}$. Les $y_i$ commutent et ont des ordres deux à deux premiers entre eux : leur produit est d'ordre $\prod_i p_i^{\alpha_i} = N$.

**Étape 3 : existence.** On raisonne par récurrence sur $|G|$. Soit $x$ un élément d'ordre $N$, avec $N \geq 2$ l'exposant de $G$, et $H = \langle x \rangle$. Le caractère $\chi$ de $H$ défini par $\chi(x) = e^{2i\pi/N}$ est un isomorphisme de $H$ sur $\mathbb{U}_N$. Par le lemme 1, il se prolonge en un caractère $\tilde\chi$ de $G$.

Comme $g^N = e$ pour tout $g \in G$, $\tilde\chi$ est à valeurs dans $\mathbb{U}_N$. Soit $K = \ker \tilde\chi$.
• $H \cap K = \{e\}$, car $\tilde\chi$ est injectif sur $H$.
• $HK = G$ : pour $g \in G$, il existe $h \in H$ tel que $\chi(h) = \tilde\chi(g)$, et alors $h^{-1}g \in K$.

Comme $G$ est abélien, $G \simeq K \times H \simeq K \times \mathbb{Z}/N\mathbb{Z}$, et $|K| < |G|$. Si $K = \{e\}$, on a terminé avec $s = 1$ et $d_1 = N$. Sinon, par hypothèse de récurrence, $K \simeq \mathbb{Z}/d_1\mathbb{Z} \times \dots \times \mathbb{Z}/d_{s-1}\mathbb{Z}$ avec $2 \leq d_1 \mid \dots \mid d_{s-1}$. Le groupe $K$ contient un élément d'ordre $d_{s-1}$, donc $d_{s-1}$ divise l'exposant $N$ de $G$. On pose $d_s = N$.

**Étape 4 : unicité.** Pour $m \geq 1$, l'équation $mx = 0$ a $m \wedge d$ solutions dans $\mathbb{Z}/d\mathbb{Z}$. Le nombre d'éléments $g$ de $G$ tels que $g^m = e$ est donc $\prod_i (m \wedge d_i)$.

Supposons que deux suites $(d_i)$ et $(e_i)$ conviennent. Quitte à compléter la plus courte **au début** par des $1$, on suppose qu'elles ont la même longueur $s$ ; les relations de divisibilité subsistent. Pour tout $m \geq 1$,
$$\prod_{i=1}^s (m \wedge d_i) = \prod_{i=1}^s (m \wedge e_i).$$
Montrons par récurrence sur $j$ que $d_j = e_j$. Supposons $d_i = e_i$ pour $i < j$ et prenons $m = d_j$. Les facteurs d'indice $i < j$ sont égaux deux à deux et non nuls : on simplifie. Pour $i \geq j$, $d_j \wedge d_i = d_j$. Il reste
$$d_j^{\,s - j + 1} = \prod_{i=j}^s (d_j \wedge e_i).$$
Chaque facteur de droite est au plus égal à $d_j$ : ils sont tous égaux à $d_j$. En particulier $d_j$ divise $e_j$. En échangeant les rôles, $e_j$ divise $d_j$, donc $d_j = e_j$. Les deux suites complétées sont égales, donc les suites de départ, formées des termes au moins égaux à $2$, le sont aussi. $\blacksquare$`,
        tips: [
          r`Le point délicat du lemme 1 est la cohérence de la définition : l'écrire en détail.`,
          r`Pour une leçon sur les nombres complexes de module $1$, insister sur le rôle de $\mathbb{U}_N$ et sur l'existence de racines $m$-ièmes dans $\mathbb{C}^*$.`,
          r`Savoir appliquer le théorème : facteurs invariants de $\mathbb{Z}/12\mathbb{Z} \times \mathbb{Z}/18\mathbb{Z}$, liste des groupes abéliens d'ordre $72$ (il y en a $6$).`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $H$ est distingué dans $K$ et $K$ distingué dans $G$, alors $H$ est distingué dans $G$.`, v: false, a: r`Dans $\mathfrak{S}_4$ : $H = \{\mathrm{id}, (1\;2)(3\;4)\}$ est distingué dans le groupe abélien $V_4$, et $V_4$ est distingué dans $\mathfrak{S}_4$. Mais la conjugaison par $(2\;3)$ envoie $(1\;2)(3\;4)$ sur $(1\;3)(2\;4) \notin H$.` },
      { q: r`Si $G/Z(G)$ est cyclique, alors $G$ est abélien.`, v: true, a: r`Soit $gZ(G)$ un générateur du quotient. Tout élément de $G$ s'écrit $g^kz$ avec $z \in Z(G)$. Alors $g^kz \cdot g^lz' = g^{k+l}zz' = g^lz' \cdot g^kz$.` },
      { q: r`Si $d$ divise l'ordre d'un groupe fini $G$, alors $G$ a un sous-groupe d'ordre $d$.`, v: false, a: r`$\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$. Un tel sous-groupe serait d'indice $2$, donc contiendrait tous les carrés. Or tout $3$-cycle est un carré ($c = (c^2)^2$), et il y en a $8$ : c'est trop.` },
      { q: r`Un groupe fini dont tous les éléments vérifient $g^2 = e$ est abélien, et son ordre est une puissance de $2$.`, v: true, a: r`$gh = (gh)^{-1} = h^{-1}g^{-1} = hg$. Le groupe est alors un espace vectoriel sur $\mathbb{F}_2$, de dimension finie $n$, donc de cardinal $2^n$.` },
      { q: r`Deux permutations de même ordre sont conjuguées dans $\mathfrak{S}_n$.`, v: false, a: r`$(1\;2)$ et $(1\;2)(3\;4)$ sont d'ordre $2$ dans $\mathfrak{S}_4$, mais n'ont ni le même type, ni la même signature. C'est le **type** qui caractérise la classe.` },
      { q: r`Si $G$ fini agit transitivement sur un ensemble à au moins deux éléments, un élément de $G$ n'a aucun point fixe.`, v: true, a: r`D'après la formule de Burnside, le nombre moyen de points fixes est $1$. L'élément neutre en a au moins $2$, donc un autre élément en a $0$.` },
      { q: r`Deux éléments de $\mathfrak{A}_n$ conjugués dans $\mathfrak{S}_n$ le sont dans $\mathfrak{A}_n$.`, v: false, a: r`Dans $\mathfrak{A}_4$, $(1\;2\;3)$ et $(1\;3\;2)$ ne sont pas conjugués. Les permutations $g$ telles que $g(1\;2\;3)g^{-1} = (1\;3\;2)$ sont $(2\;3)$, $(1\;3)$ et $(1\;2)$, toutes impaires.` }
    ],
    traps: [
      r`Écrire $G/H$ comme un groupe sans avoir vérifié que $H$ est distingué. Sans cela, $G/H$ est seulement un ensemble sur lequel $G$ agit.`,
      r`Confondre égalité des cardinaux et isomorphisme : $\mathbb{Z}/6\mathbb{Z}$ et $\mathfrak{S}_3$ ont le même ordre, pas la même structure.`,
      r`Oublier les points fixes en comptant les cycles d'une permutation, dans $\varepsilon(\sigma) = (-1)^{n - c(\sigma)}$ comme dans $k^{c(g)}$.`,
      r`Appliquer la formule « ordre d'un produit $=$ ppcm des ordres » à des éléments qui ne commutent pas, ou à des cycles de supports non disjoints.`,
      r`Énoncer l'unicité dans le théorème de structure sans préciser la condition $d_1 \mid \dots \mid d_s$, ou croire que les sous-groupes de la décomposition sont eux-mêmes uniques.`,
      r`Définir une application sur un quotient sans vérifier que le résultat ne dépend pas du représentant choisi.`
    ],
    juryQuestions: [
      { q: r`Pourquoi un sous-groupe d'indice $2$ est-il distingué ?`, a: r`Si $g \notin H$, les classes à gauche sont $H$ et $gH$, les classes à droite $H$ et $Hg$. Donc $gH = G \setminus H = Hg$. Pour $g \in H$, c'est immédiat.` },
      { q: r`Comment démontrer que la signature est bien un morphisme ?`, a: r`On pose $\varepsilon(\sigma) = \prod_{i<j} \frac{\sigma(j) - \sigma(i)}{j - i}$. Le facteur ne dépend que de la paire $\{i, j\}$. On écrit $\varepsilon(\sigma\tau) = \prod \frac{\sigma(\tau(j)) - \sigma(\tau(i))}{\tau(j) - \tau(i)} \prod \frac{\tau(j) - \tau(i)}{j - i}$, et on réindexe le premier produit par la paire $\{\tau(i), \tau(j)\}$. On vérifie enfin que $\varepsilon((1\;2)) = -1$.` },
      { q: r`Quels sont les groupes d'ordre $6$ ?`, a: r`Par Cauchy, il existe $r$ d'ordre $3$ et $s$ d'ordre $2$. Le sous-groupe $\langle r \rangle$ est d'indice $2$, donc distingué, et $srs^{-1} \in \{r, r^{-1}\}$. Dans le premier cas, $rs$ est d'ordre $6$ et $G$ est cyclique. Dans le second, $G$ a la table de $\mathfrak{S}_3$.` },
      { q: r`Quels sont les morphismes de $\mathfrak{S}_n$ dans $\mathbb{C}^*$ ?`, a: r`Le morphisme constant et la signature (pour $n \geq 2$). Les transpositions sont conjuguées, donc ont la même image, car $\mathbb{C}^*$ est abélien. Cette image est de carré $1$ : c'est $1$ ou $-1$. Les transpositions engendrent $\mathfrak{S}_n$, donc elle détermine le morphisme.` },
      { q: r`Donner une application de l'action de $G$ sur $G/H$.`, a: r`Si $H$ est d'indice $n$, on obtient un morphisme $G \to \mathfrak{S}_n$ dont le noyau est contenu dans $H$. Donc $G$ a un sous-groupe distingué contenu dans $H$ dont l'indice divise $n!$. Par exemple, $\mathfrak{A}_n$ ($n \geq 5$) n'a pas de sous-groupe d'indice $m$ avec $1 < m < n$ : il s'injecterait dans $\mathfrak{S}_m$, alors que $\frac{n!}{2} > m!$.` },
      { q: r`Comment plonger un groupe fini dans un groupe symétrique, et quelle est la signature obtenue ?`, a: r`$G$ agit sur lui-même par translation à gauche. L'élément $g$, d'ordre $d$, devient un produit de $\frac{|G|}{d}$ cycles de longueur $d$, de signature $(-1)^{(d-1)|G|/d}$. Elle vaut $-1$ si et seulement si $d$ est pair et $\frac{|G|}{d}$ impair. Conséquence : un groupe d'ordre $2m$ avec $m$ impair a un sous-groupe d'indice $2$.` }
    ],
    recap: [
      r`Une application est bien définie sur un quotient si et seulement si elle est constante sur chaque classe.`,
      r`Lagrange : $|G| = |H|\,[G : H]$. La réciproque est fausse, sauf pour les diviseurs premiers (Cauchy).`,
      r`$\mathbb{Z}/n\mathbb{Z}$ a un unique sous-groupe d'ordre $d$ pour chaque $d \mid n$ ; $\sum_{d \mid n}\varphi(d) = n$.`,
      r`$H$ est distingué si et seulement si c'est le noyau d'un morphisme ; $G/\ker f \simeq \operatorname{Im} f$.`,
      r`$|G \cdot x| = \dfrac{|G|}{|G_x|}$, et pour un $p$-groupe $|X| \equiv |X^G| \pmod p$.`,
      r`Burnside : le nombre d'orbites est $\dfrac{1}{|G|}\sum_g |\operatorname{Fix}(g)|$ ; pour des coloriages, $|\operatorname{Fix}(g)| = k^{c(g)}$.`,
      r`Deux permutations sont conjuguées dans $\mathfrak{S}_n$ si et seulement si elles ont le même type.`,
      r`$\varepsilon(\sigma) = (-1)^{n - c(\sigma)}$ ; $\mathfrak{A}_n$ est engendré par les $3$-cycles, et simple pour $n \geq 5$.`
    ],
    flashcards: [
      { q: r`Ordre de $g^k$ si $g$ est d'ordre $n$ ?`, a: r`$\dfrac{n}{n \wedge k}$.` },
      { q: r`Relation entre orbite et stabilisateur ?`, a: r`$gG_x \mapsto g \cdot x$ est une bijection de $G/G_x$ sur $G \cdot x$ ; si $G$ est fini, $|G \cdot x| = |G|/|G_x|$.` },
      { q: r`Formule de Burnside ?`, a: r`Nombre d'orbites $= \displaystyle\frac{1}{|G|}\sum_{g \in G}|\operatorname{Fix}(g)|$.` },
      { q: r`Points fixes d'un $p$-groupe agissant sur $X$ fini ?`, a: r`$|X| \equiv |X^G| \pmod p$.` },
      { q: r`Cardinal du centralisateur d'une permutation ayant $m_k$ cycles de longueur $k$ ?`, a: r`$\prod_k k^{m_k}\,m_k!$ (points fixes compris).` },
      { q: r`Signature en fonction du nombre d'orbites ?`, a: r`$\varepsilon(\sigma) = (-1)^{n - c(\sigma)}$.` },
      { q: r`Pour quels $n$ le groupe $\mathfrak{A}_n$ est-il simple ?`, a: r`Pour $n = 3$ et $n \geq 5$. $\mathfrak{A}_4$ contient $V_4$, distingué ; $\mathfrak{A}_1$ et $\mathfrak{A}_2$ sont réduits à un élément.` },
      { q: r`Quand $\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$ est-il cyclique ?`, a: r`Si et seulement si $m$ et $n$ sont premiers entre eux.` },
      { q: r`Quotient $\mathfrak{S}_4/V_4$ ?`, a: r`$\mathfrak{S}_3$, par l'action sur les trois partages de $\{1, 2, 3, 4\}$ en deux paires.` },
      { q: r`Énoncé du théorème de Cauchy ?`, a: r`Si un nombre premier $p$ divise $|G|$, alors $G$ possède un élément d'ordre $p$.` },
      { q: r`À quelle condition une application passe-t-elle au quotient ?`, a: r`Si et seulement si elle est constante sur chaque classe d'équivalence.` }
    ]
  };

  // ----- Exercices rédigés : X = réponse à saisir, Q = choix parmi quatre -----
  const X = (n, tier, title, skill, statement, answer, hint1, hint2, solution, extra) => Object.assign({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'exact', answer, placeholder: 'Votre réponse', hint1, hint2, solution, skill
  }, extra || {});
  const Q = (n, tier, title, skill, statement, options, correctIndex, hint1, hint2, solution) => ({
    id: `${id}-${n}`, chapterId: id, tier, title, statement, type: 'mcq', options, correctIndex, answer: options[correctIndex], hint1, hint2, solution, skill
  });

  const EXERCISES = [
    X(1, 1, 'Ordre dans un groupe cyclique', 'Calculer un ordre',
      r`Quel est l'ordre de la classe de $42$ dans le groupe additif $\mathbb{Z}/60\mathbb{Z}$ ?`, '10',
      r`Cherchez le plus petit entier $k \geq 1$ tel que $42k$ soit un multiple de $60$.`,
      r`L'ordre de $\bar k$ dans $\mathbb{Z}/n\mathbb{Z}$ est $\frac{n}{n \wedge k}$.`,
      r`$42 \wedge 60 = 6$, donc l'ordre est $\frac{60}{6} =$ **10**.`),
    X(2, 1, 'Doubles transpositions', 'Décrire une classe de conjugaison',
      r`Combien $\mathfrak{S}_5$ contient-il d'éléments conjugués à $(1\;2)(3\;4)$ ?`, '15',
      r`Deux permutations sont conjuguées si et seulement si elles ont le même type.`,
      r`Choisissez d'abord le point fixe, puis un partage des quatre autres points en deux paires.`,
      r`Il y a $5$ choix pour le point fixe et $3$ façons de partager les quatre autres points en deux paires : $5 \times 3 =$ **15**. La formule donne aussi $\frac{5!}{1 \times 2^2 \times 2!} = 15$.`),
    Q(3, 1, 'Un sous-groupe qui n\'est pas distingué', 'Reconnaître un sous-groupe distingué',
      r`Lequel de ces sous-groupes de $\mathfrak{S}_4$ **n'est pas** distingué ?`,
      [r`$\langle (1\;2\;3\;4) \rangle$`, r`$\{\mathrm{id}, (1\;2)(3\;4), (1\;3)(2\;4), (1\;4)(2\;3)\}$`, r`$\mathfrak{A}_4$`, r`$\{\mathrm{id}\}$`], 0,
      r`Un sous-groupe distingué est une réunion de classes de conjugaison.`,
      r`Combien y a-t-il de $4$-cycles dans $\mathfrak{S}_4$ ? Combien dans chacun de ces sous-groupes ?`,
      r`Le sous-groupe $\langle (1\;2\;3\;4) \rangle$ contient deux $4$-cycles, alors que la classe des $4$-cycles en compte $6$ : il n'est pas distingué. $\mathfrak{A}_4$ est le noyau de la signature. L'ensemble $V_4$ est formé de l'identité et de toutes les doubles transpositions : c'est un sous-groupe réunion de deux classes, donc distingué.`),
    X(4, 2, 'Produits de groupes cycliques', 'Calculer des ordres dans un produit',
      r`Combien le groupe $\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/6\mathbb{Z}$ a-t-il d'éléments d'ordre $12$ ?`, '8',
      r`L'ordre de $(x, y)$ est le ppcm des ordres de $x$ et de $y$.`,
      r`Il faut que $x$ soit d'ordre $4$ : quels sont alors les ordres possibles pour $y$ ?`,
      r`$\operatorname{ppcm}(a, b) = 12$ avec $a \mid 4$ et $b \mid 6$ impose $a = 4$ et $b \in \{3, 6\}$. Il y a $\varphi(4) = 2$ éléments d'ordre $4$ dans $\mathbb{Z}/4\mathbb{Z}$, et $\varphi(3) + \varphi(6) = 2 + 2 = 4$ éléments d'ordre $3$ ou $6$ dans $\mathbb{Z}/6\mathbb{Z}$. Le total est $2 \times 4 =$ **8**.`),
    X(5, 2, 'Permutations qui commutent', 'Déterminer un centralisateur',
      r`Combien d'éléments de $\mathfrak{S}_7$ commutent avec $\sigma = (1\;2\;3)(4\;5)(6\;7)$ ?`, '24',
      r`Le centralisateur est le stabilisateur de $\sigma$ pour l'action par conjugaison.`,
      r`Une permutation qui commute avec $\sigma$ envoie chaque cycle de $\sigma$ sur un cycle de même longueur ; pour chacun, elle est déterminée par l'image d'un point.`,
      r`$\sigma$ a un cycle de longueur $3$ et deux cycles de longueur $2$. Le centralisateur est de cardinal $3^1 \times 1! \times 2^2 \times 2! = 3 \times 8 =$ **24**.`),
    Q(6, 2, 'Un quotient d\'ordre 6', 'Identifier un groupe quotient',
      r`Soit $V_4$ le sous-groupe de $\mathfrak{S}_4$ formé de l'identité et des doubles transpositions. À quel groupe $\mathfrak{S}_4/V_4$ est-il isomorphe ?`,
      [r`$\mathfrak{S}_3$`, r`$\mathbb{Z}/6\mathbb{Z}$`, r`$\mathfrak{A}_3$`, r`$(\mathbb{Z}/2\mathbb{Z})^2$`], 0,
      r`Commencez par l'ordre du quotient, puis demandez-vous s'il est abélien.`,
      r`$\mathfrak{S}_4$ agit sur les trois partages de $\{1, 2, 3, 4\}$ en deux paires.`,
      r`Le quotient est d'ordre $\frac{24}{4} = 6$. L'action sur les trois partages en deux paires donne un morphisme surjectif $\mathfrak{S}_4 \to \mathfrak{S}_3$ de noyau $V_4$ : le quotient est $\mathfrak{S}_3$. Il n'est pas cyclique : un élément d'ordre $6$ du quotient proviendrait d'un élément de $\mathfrak{S}_4$ d'ordre multiple de $6$, et il n'y en a pas.`),
    X(7, 3, 'Orbites sans point fixe', 'Utiliser la formule des classes',
      r`Un groupe d'ordre $15$ agit sur un ensemble à $11$ éléments sans fixer aucun point. Combien y a-t-il d'orbites ?`, '3',
      r`Le cardinal d'une orbite divise $15$.`,
      r`Résolvez $3a + 5b = 11$ en entiers naturels.`,
      r`Les cardinaux possibles sont $1$, $3$, $5$ et $15$ ; $1$ est exclu (pas de point fixe) et $15 > 11$. S'il y a $a$ orbites de $3$ éléments et $b$ de $5$ éléments, $3a + 5b = 11$. La seule solution est $a = 2$, $b = 1$ : il y a **3** orbites.`),
    X(8, 3, 'Sous-groupes d\'ordre 5', 'Dénombrer des sous-groupes',
      r`Combien $\mathfrak{S}_5$ a-t-il de sous-groupes d'ordre $5$ ?`, '6',
      r`Un groupe d'ordre premier est cyclique : comptez d'abord les éléments d'ordre $5$.`,
      r`Deux sous-groupes distincts d'ordre $5$ n'ont que l'identité en commun.`,
      r`Les éléments d'ordre $5$ de $\mathfrak{S}_5$ sont les $5$-cycles : il y en a $4! = 24$. Chaque sous-groupe d'ordre $5$ en contient exactement $4$, et deux sous-groupes distincts d'ordre $5$ ont une intersection réduite à $\{\mathrm{id}\}$. Il y a donc $\frac{24}{4} =$ **6** sous-groupes.`),
    Q(9, 3, 'Indice égal au plus petit facteur premier', 'Faire agir un groupe sur un quotient',
      r`Soit $G$ un groupe fini, $p$ le plus petit nombre premier divisant $|G|$ et $H$ un sous-groupe d'indice $p$. Que peut-on affirmer dans tous les cas ?`,
      [r`$H$ est distingué dans $G$`, r`$H$ est contenu dans le centre de $G$`, r`$H$ est cyclique`, r`$H$ est abélien, mais pas toujours distingué`], 0,
      r`Pour $p = 2$, on connaît déjà le résultat. Comment le généraliser ?`,
      r`Étudiez le noyau $N$ de l'action de $G$ sur $G/H$ : l'indice $[G : N]$ divise à la fois $p!$ et $|G|$.`,
      r`$G$ agit sur les $p$ classes de $G/H$, d'où un morphisme $G \to \mathfrak{S}_p$ de noyau $N \subset H$. L'indice $[G : N]$ divise $p!$ et $|G|$. Un facteur premier de $[G : N]$ est au plus $p$ (il divise $p!$) et au moins $p$ (il divise $|G|$). Comme $p^2$ ne divise pas $p!$, $[G : N] = p = [G : H]$, donc $N = H$ : $H$ est un noyau. Les autres propositions sont fausses, par exemple pour $\mathfrak{A}_5 \subset \mathfrak{S}_5$.`),
    X(10, 4, 'Morphismes entre groupes symétriques', 'Exploiter les sous-groupes distingués',
      r`Combien y a-t-il de morphismes de groupes de $\mathfrak{S}_4$ dans $\mathfrak{S}_3$ ?`, '10',
      r`Le noyau est un sous-groupe distingué de $\mathfrak{S}_4$. Quels sont ces sous-groupes ?`,
      r`Pour chaque noyau possible $N$, comptez les morphismes injectifs de $\mathfrak{S}_4/N$ dans $\mathfrak{S}_3$.`,
      r`Les sous-groupes distingués de $\mathfrak{S}_4$ sont $\{\mathrm{id}\}$, $V_4$, $\mathfrak{A}_4$ et $\mathfrak{S}_4$. Le noyau $\{\mathrm{id}\}$ est exclu, car $24 > 6$. Noyau $\mathfrak{S}_4$ : $1$ morphisme. Noyau $\mathfrak{A}_4$ : un morphisme par élément d'ordre $2$ de $\mathfrak{S}_3$, soit $3$. Noyau $V_4$ : $\mathfrak{S}_4/V_4 \simeq \mathfrak{S}_3$, et l'on compte les automorphismes de $\mathfrak{S}_3$ ; il y en a $6$, tous intérieurs. Total : $1 + 3 + 6 =$ **10**.`),
    X(11, 4, 'Graphes à quatre sommets', 'Appliquer la formule de Burnside',
      r`Un graphe simple sur les sommets $1, 2, 3, 4$ est donné par l'ensemble de ses arêtes, choisies parmi les $6$ paires de sommets. Deux graphes sont dits isomorphes si une permutation des sommets transforme l'un en l'autre. Combien y a-t-il de graphes simples à $4$ sommets, à isomorphisme près ?`, '11',
      r`$\mathfrak{S}_4$ agit sur les $2^6$ ensembles d'arêtes. Pour chaque type de permutation, comptez les cycles qu'elle a sur les $6$ **paires** de sommets, et non sur les sommets.`,
      r`Exemple : $(1\;2)$ fixe les paires $\{1, 2\}$ et $\{3, 4\}$, échange $\{1, 3\}$ et $\{2, 3\}$, puis $\{1, 4\}$ et $\{2, 4\}$ : elle a $4$ cycles.`,
      r`Un graphe est un coloriage des $6$ paires en deux couleurs (arête présente ou absente). Il est fixé par $\sigma$ si et seulement s'il est constant sur les cycles de $\sigma$ agissant sur les paires.

• Identité ($1$ élément) : $6$ cycles, donc $64$ graphes fixes.
• Transpositions ($6$) : $4$ cycles, donc $16$ chacune, soit $96$.
• Doubles transpositions ($3$) : $(1\;2)(3\;4)$ fixe $\{1, 2\}$ et $\{3, 4\}$, et échange les quatre autres deux à deux : $4$ cycles, soit $3 \times 16 = 48$.
• $3$-cycles ($8$) : $2$ cycles de longueur $3$, soit $8 \times 4 = 32$.
• $4$-cycles ($6$) : un cycle de longueur $4$ (les côtés) et un de longueur $2$ (les diagonales), soit $6 \times 4 = 24$.

Le nombre cherché est $\frac{64 + 96 + 48 + 32 + 24}{24} = \frac{264}{24} =$ **11**.`),
    X(12, 4, 'Classes de conjugaison d\'un groupe alterné', 'Étudier la conjugaison dans le groupe alterné',
      r`Combien le groupe $\mathfrak{A}_5$ a-t-il de classes de conjugaison ?`, '5',
      r`Partez des types de permutations paires de $\mathfrak{S}_5$, puis demandez-vous si chaque classe reste entière dans $\mathfrak{A}_5$.`,
      r`Le cardinal d'une classe divise l'ordre du groupe : que dire des $24$ cycles de longueur $5$ ?`,
      r`Les permutations paires de $\mathfrak{S}_5$ sont l'identité, les $20$ cycles de longueur $3$, les $15$ doubles transpositions et les $24$ cycles de longueur $5$. Le centralisateur d'un $3$-cycle contient une transposition (impaire), celui d'une double transposition $(a\;b)(c\;d)$ contient $(a\;b)$ : ces classes restent entières. En revanche, $24$ ne divise pas $60$ : les $5$-cycles se répartissent en deux classes de $12$. Total : $1 + 1 + 1 + 2 =$ **5**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-03-ds-01', title: 'Vrai ou faux justifié : groupes et permutations', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Soit $H$ et $K$ deux sous-groupes d'un groupe $G$. Si $H \cup K$ est un sous-groupe, alors $H \subset K$ ou $K \subset H$.
2. Un groupe $G$ est abélien si et seulement si $g \mapsto g^{-1}$ est un morphisme de groupes.
3. Un groupe dont tous les éléments sont d'ordre fini est fini.
4. Si $H$ est un sous-groupe distingué de $G$ et si $H$ et $G/H$ sont abéliens, alors $G$ est abélien.
5. Le groupe $\mathfrak{S}_5$ contient un élément d'ordre $6$.
6. Si $f : G \to G'$ est un morphisme surjectif et si $H$ est distingué dans $G$, alors $f(H)$ est distingué dans $G'$.`,
      solution: r`**1. Vrai.** Supposons qu'il existe $h \in H \setminus K$ et $k \in K \setminus H$. Alors $hk \in H \cup K$. Si $hk \in H$, alors $k = h^{-1}(hk) \in H$ : contradiction. Si $hk \in K$, alors $h = (hk)k^{-1} \in K$ : contradiction.

**2. Vrai.** Pour tous $g, h$, $(gh)^{-1} = h^{-1}g^{-1}$. L'application est un morphisme si et seulement si $h^{-1}g^{-1} = g^{-1}h^{-1}$ pour tous $g, h$, c'est-à-dire si deux éléments quelconques commutent (tout élément est un inverse).

**3. Faux.** Le groupe $\bigcup_{n \geq 1} \mathbb{U}_n$ des racines de l'unité dans $\mathbb{C}^*$ est infini, et chacun de ses éléments est d'ordre fini. Autre exemple : $(\mathbb{Z}/2\mathbb{Z})^{\mathbb{N}}$.

**4. Faux.** $G = \mathfrak{S}_3$ et $H = \mathfrak{A}_3$ : $H$ est cyclique d'ordre $3$, $G/H$ est d'ordre $2$, mais $G$ n'est pas abélien.

**5. Vrai.** $(1\;2\;3)(4\;5)$ est d'ordre $\operatorname{ppcm}(3, 2) = 6$.

**6. Vrai.** Soit $g' \in G'$. Par surjectivité, $g' = f(g)$. Alors $g'f(H)g'^{-1} = f(gHg^{-1}) = f(H)$. Sans la surjectivité, l'énoncé est faux : l'image de l'inclusion de $\{\mathrm{id}, (1\;2)\}$ dans $\mathfrak{S}_3$ n'est pas distinguée.`
    },
    {
      id: 'agreg-03-ds-02', title: 'Groupes d\'ordre une puissance d\'un nombre premier et théorème de Cauchy', difficulty: 3, points: 8,
      statement: r`Soit $p$ un nombre premier. Un $p$-groupe est un groupe fini d'ordre $p^n$, avec $n \geq 1$. Pour une action d'un groupe $G$ sur un ensemble $X$, on note $X^G$ l'ensemble des points fixes par tous les éléments de $G$.

1. Soit $G$ un $p$-groupe agissant sur un ensemble fini $X$. Montrer que $|X| \equiv |X^G| \pmod p$.
2. En déduire que le centre d'un $p$-groupe n'est pas réduit à l'élément neutre.
3. Montrer qu'un groupe d'ordre $p^2$ est abélien, puis qu'il est isomorphe à $\mathbb{Z}/p^2\mathbb{Z}$ ou à $(\mathbb{Z}/p\mathbb{Z})^2$.
4. Soit $G$ un groupe fini dont l'ordre est divisible par $p$. En faisant agir $\mathbb{Z}/p\mathbb{Z}$ sur $X = \{(g_1, \dots, g_p) \in G^p : g_1g_2 \cdots g_p = e\}$, montrer que $G$ possède un élément d'ordre $p$.
5. On suppose $p$ impair. Montrer qu'un groupe d'ordre $2p$ est soit cyclique, soit engendré par deux éléments $r$ et $s$ tels que $r^p = s^2 = e$ et $srs^{-1} = r^{-1}$.
6. Montrer qu'un groupe d'ordre $p^n$ possède un sous-groupe d'ordre $p^k$ pour tout $k \in \{0, \dots, n\}$.`,
      solution: r`**1.** Les orbites forment une partition de $X$, et leurs cardinaux divisent $|G| = p^n$ : ce sont des puissances de $p$. Les orbites réduites à un point sont exactement celles des points fixes. Les autres ont un cardinal divisible par $p$. Donc $|X| \equiv |X^G| \pmod p$.

**2.** $G$ agit sur lui-même par conjugaison, et $x$ est un point fixe si et seulement si $x \in Z(G)$. D'après la question 1, $|Z(G)| \equiv |G| \equiv 0 \pmod p$. Comme $e \in Z(G)$, $|Z(G)| \geq 1$, donc $|Z(G)| \geq p$.

**3.** D'après la question 2 et le théorème de Lagrange, $|Z(G)| \in \{p, p^2\}$. Si $|Z(G)| = p$, le quotient $G/Z(G)$ est d'ordre $p$, donc cyclique, engendré par la classe d'un élément $g$. Tout élément s'écrit $g^kz$ avec $z$ central, et deux tels éléments commutent : $G$ est abélien, donc $Z(G) = G$, ce qui contredit $|Z(G)| = p$. Donc $Z(G) = G$ et $G$ est abélien.
Si $G$ a un élément d'ordre $p^2$, il est cyclique, isomorphe à $\mathbb{Z}/p^2\mathbb{Z}$. Sinon, tout élément autre que $e$ est d'ordre $p$. Soit $x \neq e$ et $y \notin \langle x \rangle$. Alors $\langle x \rangle \cap \langle y \rangle$ est un sous-groupe strict de $\langle y \rangle$, d'ordre premier, donc est réduit à $\{e\}$. Le morphisme $(\bar a, \bar b) \mapsto x^ay^b$ de $(\mathbb{Z}/p\mathbb{Z})^2$ dans $G$, bien défini car $G$ est abélien, est injectif, donc bijectif par égalité des cardinaux.

**4.** On choisit librement $g_1, \dots, g_{p-1}$, et $g_p = (g_1 \cdots g_{p-1})^{-1}$ : $|X| = |G|^{p-1}$, divisible par $p$ car $p - 1 \geq 1$. Le groupe $\mathbb{Z}/p\mathbb{Z}$ agit sur $G^p$ par décalage circulaire des indices. $X$ est stable : si $g_1 \cdots g_p = e$, alors $g_2 \cdots g_pg_1 = g_1^{-1}(g_1 \cdots g_p)g_1 = e$. Les points fixes sont les $(g, \dots, g)$ avec $g^p = e$. D'après la question 1, leur nombre est congru à $|X|$, donc à $0$, modulo $p$. Il est non nul, car $(e, \dots, e)$ convient : il y en a au moins $p \geq 2$. Il existe donc $g \neq e$ tel que $g^p = e$ ; comme $p$ est premier, $g$ est d'ordre $p$.

**5.** D'après la question 4, il existe $r$ d'ordre $p$ et $s$ d'ordre $2$. Le sous-groupe $\langle r \rangle$ est d'indice $2$, donc distingué : $srs^{-1} = r^k$ pour un entier $k$. Comme $s^2 = e$, $r = s^2rs^{-2} = r^{k^2}$, donc $p$ divise $k^2 - 1 = (k-1)(k+1)$, et $k \equiv \pm 1 \pmod p$. De plus $s \notin \langle r \rangle$ (son ordre ne divise pas $p$), donc $r$ et $s$ engendrent un sous-groupe d'ordre strictement supérieur à $p$ et divisant $2p$ : c'est $G$.
Si $k \equiv 1$, $r$ et $s$ commutent et ont des ordres premiers entre eux : $rs$ est d'ordre $2p$, et $G$ est cyclique. Si $k \equiv -1$, on obtient la relation $srs^{-1} = r^{-1}$ : $G$ est diédral.

**6.** On raisonne par récurrence sur $n$. Pour $n = 1$, les sous-groupes $\{e\}$ et $G$ conviennent. Supposons $n \geq 2$ et le résultat vrai au rang $n - 1$. Pour $k = 0$, on prend $\{e\}$. Soit $k \geq 1$. Le centre de $G$ est un $p$-groupe non réduit à $\{e\}$, donc contient un élément $z$ d'ordre $p$ (question 4). Le sous-groupe $\langle z \rangle$ est central, donc distingué, et $G/\langle z \rangle$ est d'ordre $p^{n-1}$. Par hypothèse de récurrence, il possède un sous-groupe $L$ d'ordre $p^{k-1}$. L'image réciproque de $L$ par la projection canonique est un sous-groupe de $G$ d'ordre $p \times p^{k-1} = p^k$.`
    },
    {
      id: 'agreg-03-ds-03', title: 'Automorphismes du groupe symétrique', difficulty: 4, points: 10,
      statement: r`Soit $n \geq 3$. On étudie le groupe $\operatorname{Aut}(\mathfrak{S}_n)$ des automorphismes de $\mathfrak{S}_n$. Pour $1 \leq k \leq \frac{n}{2}$, on note $T_k$ l'ensemble des produits de $k$ transpositions à supports deux à deux disjoints ; $T_1$ est donc l'ensemble des transpositions.

**Partie A : préliminaires**
1. Montrer que le centre de $\mathfrak{S}_n$ est réduit à l'identité. En déduire que le groupe des automorphismes intérieurs de $\mathfrak{S}_n$ est isomorphe à $\mathfrak{S}_n$.
2. Montrer que les éléments d'ordre $2$ de $\mathfrak{S}_n$ sont les éléments des $T_k$, que chaque $T_k$ est une classe de conjugaison, et que $|T_k| = \dfrac{n!}{2^k\,k!\,(n - 2k)!}$.

**Partie B : automorphismes conservant les transpositions**

Soit $\varphi \in \operatorname{Aut}(\mathfrak{S}_n)$ tel que $\varphi(T_1) = T_1$. Pour $2 \leq i \leq n$, on pose $\tau_i = \varphi((1\;i))$.

3. Montrer que, pour $i \neq j$, les supports de $\tau_i$ et $\tau_j$ ont exactement un élément commun.
4. Montrer qu'il existe un élément $a$ commun aux supports de tous les $\tau_i$.
5. En déduire que $\varphi$ est un automorphisme intérieur.

**Partie C : cas général**

6. Soit $\varphi \in \operatorname{Aut}(\mathfrak{S}_n)$. Montrer qu'il existe $k$ tel que $\varphi(T_1) = T_k$.
7. Montrer que $|T_1| = |T_k|$ avec $k \geq 2$ entraîne $n = 6$ et $k = 3$.
8. Conclure : pour $n \geq 3$ et $n \neq 6$, $\operatorname{Aut}(\mathfrak{S}_n) \simeq \mathfrak{S}_n$.`,
      solution: r`**1.** Soit $\sigma \neq \mathrm{id}$ et $a$ tel que $b = \sigma(a) \neq a$. Comme $n \geq 3$, il existe $c \notin \{a, b\}$. Alors $\sigma(a\;c)\sigma^{-1} = (b\;\sigma(c))$ contient $b$ dans son support, donc est différent de $(a\;c)$ : $\sigma$ n'est pas central. Le morphisme $g \mapsto i_g$ de $\mathfrak{S}_n$ dans $\operatorname{Aut}(\mathfrak{S}_n)$ a pour noyau le centre : il est injectif, et son image est le groupe des automorphismes intérieurs.

**2.** L'ordre d'une permutation est le ppcm des longueurs de ses cycles : il vaut $2$ si et seulement si tous ses cycles non réduits à un point sont des transpositions, et s'il y en a au moins une. Deux permutations sont conjuguées si et seulement si elles ont le même type : chaque $T_k$ est une classe. Pour compter, on écrit une suite des $n$ éléments, de $n!$ façons, dont les $2k$ premiers donnent les $k$ transpositions ; chaque élément de $T_k$ est obtenu $2^k\,k!\,(n - 2k)!$ fois (ordre dans chaque paire, ordre des paires, ordre des points fixes).

**3.** $\tau_i$ et $\tau_j$ sont deux transpositions distinctes, car $\varphi$ est injectif. Si leurs supports étaient disjoints, elles commuteraient, donc $(1\;i)$ et $(1\;j)$ aussi. Or $(1\;i)(1\;j)$ envoie $j$ sur $i$, tandis que $(1\;j)(1\;i)$ envoie $j$ sur $1$. Les supports ont donc un élément commun, et un seul puisque les transpositions sont distinctes.

**4.** Écrivons $\tau_2 = (a\;b)$ et $\tau_3 = (a\;c)$ avec $a, b, c$ distincts. Pour $n = 3$, c'est terminé. Soit $i \geq 4$ et supposons que $a$ n'est pas dans le support de $\tau_i$. Ce support rencontre $\{a, b\}$ et $\{a, c\}$, donc contient $b$ et $c$ : $\tau_i = (b\;c)$. Or $(b\;c) = (a\;b)(a\;c)(a\;b) = \tau_2\tau_3\tau_2 = \varphi\big((1\;2)(1\;3)(1\;2)\big) = \varphi((2\;3))$. Par injectivité, $(1\;i) = (2\;3)$, ce qui est absurde. Donc $a$ est dans le support de tous les $\tau_i$.

**5.** On peut écrire $\tau_i = (a\;a_i)$ pour $2 \leq i \leq n$, et les $a_i$ sont deux à deux distincts et différents de $a$. Soit $g \in \mathfrak{S}_n$ définie par $g(1) = a$ et $g(i) = a_i$. Alors $g(1\;i)g^{-1} = (a\;a_i) = \varphi((1\;i))$ pour tout $i$. Les automorphismes $\varphi$ et $i_g$ coïncident sur les $(1\;i)$, qui engendrent $\mathfrak{S}_n$ : en effet $(i\;j) = (1\;i)(1\;j)(1\;i)$, et les transpositions engendrent $\mathfrak{S}_n$. Donc $\varphi = i_g$.

**6.** Un automorphisme conserve l'ordre et envoie une classe de conjugaison **sur** une classe de conjugaison : $\varphi(gxg^{-1}) = \varphi(g)\varphi(x)\varphi(g)^{-1}$, et $\varphi$ est surjectif. L'image de $T_1$ est donc une classe formée d'éléments d'ordre $2$ : c'est l'un des $T_k$.

**7.** Soit $k \geq 2$ avec $2k \leq n$. L'égalité $|T_1| = |T_k|$ s'écrit $\dfrac{n!}{2(n-2)!} = \dfrac{n!}{2^k\,k!\,(n-2k)!}$, soit
$$\frac{(n-2)!}{(n - 2k)!} = 2^{k-1}\,k!. \qquad (*)$$
• Pour $k = 2$ : $(n-2)(n-3) = 4$. Le produit de deux entiers consécutifs n'est jamais égal à $4$ : pas de solution.
• Pour $k = 3$ : $(n-2)(n-3)(n-4)(n-5) = 24$ avec $n \geq 6$. Le membre de gauche est strictement croissant en $n$ et vaut $24$ pour $n = 6$ : c'est la seule solution.
• Pour $k \geq 4$ : comme $n \geq 2k$, le membre de gauche, produit de $2k - 2$ entiers consécutifs dont le plus petit est $n - 2k + 1 \geq 1$, est au moins égal à $(2k-2)!$. Montrons par récurrence que $(2k-2)! > 2^{k-1}\,k!$ pour $k \geq 4$. Pour $k = 4$ : $720 > 192$. Si c'est vrai au rang $k$, alors $(2k)! = 2k(2k-1)(2k-2)! > 2k(2k-1)\,2^{k-1}\,k! \geq 2(k+1)\,2^{k-1}\,k! = 2^k(k+1)!$, car $k(2k-1) \geq k + 1$. Donc $(*)$ n'a pas de solution.

**8.** Soit $n \geq 3$, $n \neq 6$, et $\varphi \in \operatorname{Aut}(\mathfrak{S}_n)$. D'après la question 6, $\varphi(T_1) = T_k$, et $|T_1| = |T_k|$ puisque $\varphi$ est bijectif. La question 7 impose $k = 1$. La partie B montre alors que $\varphi$ est intérieur. Avec la question 1, $\operatorname{Aut}(\mathfrak{S}_n) \simeq \mathfrak{S}_n$. (Pour $n = 6$, on peut montrer qu'il existe des automorphismes non intérieurs, qui échangent $T_1$ et $T_3$.) $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    3: [
      r`Ce sous-groupe est formé de l'identité et de toutes les doubles transpositions : il est réunion de classes de conjugaison, donc distingué.`,
      r`C'est le noyau de la signature, et le noyau d'un morphisme est toujours distingué.`,
      r`Le sous-groupe réduit à l'élément neutre est distingué dans tout groupe.`
    ],
    6: [
      r`L'ordre convient, mais un élément d'ordre $6$ du quotient proviendrait d'un élément de $\mathfrak{S}_4$ d'ordre multiple de $6$. Y en a-t-il ?`,
      r`$\mathfrak{A}_3$ a $3$ éléments. Combien le quotient en a-t-il ?`,
      r`Ce groupe a $4$ éléments : c'est l'ordre de $V_4$, pas celui du quotient.`
    ],
    9: [
      r`Dans $\mathfrak{S}_3$, le sous-groupe $\mathfrak{A}_3$ est d'indice $2$, mais le centre est réduit à l'identité.`,
      r`Le sous-groupe $\mathfrak{A}_4$ est d'indice $2$ dans $\mathfrak{S}_4$ : est-il cyclique ?`,
      r`Le sous-groupe $\mathfrak{A}_4$, d'indice $2$ dans $\mathfrak{S}_4$, n'est pas abélien. Étudiez plutôt l'action de $G$ sur l'ensemble des classes $G/H$.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
