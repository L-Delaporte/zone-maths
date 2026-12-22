/**
 * Cours L3-GRP2 : actions de groupes et théorèmes de Sylow. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-GRP2'] = {
    title: r`L3-GRP2 : Actions de groupes, orbites, stabilisateurs et théorèmes de Sylow`,
    domain: 'Théorie des Groupes',
    intro: r`Les rotations d'un carré déplacent ses sommets. Les permutations mélangent des nombres. Les matrices inversibles transforment des vecteurs. Dans chaque cas, un groupe **agit** sur un ensemble.

**La question du chapitre :** que gagne-t-on à faire agir un groupe ? Deux choses. On sait **compter** des objets à symétrie près. Et, en faisant agir le groupe sur lui-même, on découvre sa **structure** : c'est ainsi que l'on obtient les théorèmes de Sylow.`,
    prerequis: [
      { id: 'L3-GRP1', pour: 'théorème de Lagrange, sous-groupes distingués, quotients, permutations' },
      { pour: 'arithmétique : nombres premiers, congruences, théorème chinois' }
    ],
    objectives: [
      r`Reconnaître une action de groupe et l'écrire comme un morphisme vers un groupe de permutations.`,
      r`Déterminer une orbite et un stabilisateur, et utiliser la relation $|G| = |\mathcal{O}_x| \times |G_x|$.`,
      r`Décrire le groupe diédral $D_n$ et calculer dans ce groupe.`,
      r`Écrire l'équation aux classes et en déduire le centre d'un $p$-groupe.`,
      r`Compter des coloriages à symétrie près avec la formule de Burnside.`,
      r`Énoncer les théorèmes de Sylow et les utiliser pour montrer qu'un groupe n'est pas simple.`,
      r`Reconnaître un produit direct ou un produit semi-direct.`,
      r`Décrire les classes de conjugaison de $\mathfrak{S}_n$.`
    ],
    keyPoints: [
      {
        title: r`1. Faire agir un groupe sur un ensemble`,
        content: r`:::idee
Chaque élément $g$ du groupe déplace les points de l'ensemble $X$. Composer deux éléments du groupe revient à enchaîner les deux déplacements.
:::

:::definition Action de groupe
Une **action** de $G$ sur un ensemble $X$ est une application $(g, x) \mapsto g \cdot x$, de $G \times X$ dans $X$, telle que :
1. $e \cdot x = x$ pour tout $x \in X$ ;
2. $g \cdot (h \cdot x) = (gh) \cdot x$ pour tous $g, h \in G$ et $x \in X$.
:::

:::exemple Quatre actions à connaître
• $\mathfrak{S}_n$ agit sur $\{1, \dots, n\}$ par $\sigma \cdot k = \sigma(k)$.
• $\text{GL}_n(\mathbb{K})$ agit sur $\mathbb{K}^n$ par $A \cdot v = Av$.
• $G$ agit sur lui-même par **translation** : $g \cdot x = gx$. Il agit de même sur l'ensemble des classes $G/H$ par $g \cdot xH = gxH$.
• $G$ agit sur lui-même par **conjugaison** : $g \cdot x = gxg^{-1}$.
:::

Pour $g$ fixé, l'application $x \mapsto g \cdot x$ est une bijection de $X$. Sa réciproque est $x \mapsto g^{-1} \cdot x$.

:::propriete Une action est un morphisme
Se donner une action de $G$ sur $X$ revient à se donner un morphisme $\rho : G \to \mathfrak{S}(X)$, où $\mathfrak{S}(X)$ est le groupe des bijections de $X$. Le lien est $\rho(g)(x) = g \cdot x$.
:::

:::definition Vocabulaire
• L'action est **fidèle** si seul $e$ laisse fixes tous les points, c'est-à-dire si $\rho$ est injectif.
• Elle est **transitive** si l'on peut passer de n'importe quel point à n'importe quel autre.
• Elle est **libre** si $g \cdot x = x$ pour au moins un point $x$ entraîne $g = e$.
:::

:::theoreme Théorème de Cayley
Tout groupe fini d'ordre $n$ est isomorphe à un sous-groupe de $\mathfrak{S}_n$.
:::

:::demonstration
1. On fait agir $G$ sur lui-même par translation : $g \cdot x = gx$. On obtient un morphisme $\rho : G \to \mathfrak{S}(G)$.
2. Si $\rho(g)$ est l'identité, alors $gx = x$ pour tout $x$. Avec $x = e$, on trouve $g = e$. Donc $\rho$ est injectif.
3. $G$ est donc isomorphe à $\text{Im}(\rho)$, sous-groupe de $\mathfrak{S}(G)$. Comme $G$ a $n$ éléments, $\mathfrak{S}(G) \simeq \mathfrak{S}_n$.
:::

:::question L'action par conjugaison est-elle fidèle ?
Pas toujours. $gxg^{-1} = x$ pour tout $x$ signifie que $g$ est dans le centre $Z(G)$. L'action est donc fidèle si et seulement si $Z(G) = \{e\}$. Dans un groupe abélien, elle ne déplace aucun point.
:::`
      },
      {
        title: r`2. Orbites et stabilisateurs`,
        content: r`Deux questions se posent pour un point $x$ : où peut-on l'envoyer ? Qui le laisse en place ?

:::definition
• L'**orbite** de $x$ est l'ensemble des points atteints : $\mathcal{O}_x = \{g \cdot x \mid g \in G\}$.
• Le **stabilisateur** de $x$ est l'ensemble des éléments qui fixent $x$ : $G_x = \{g \in G \mid g \cdot x = x\}$. C'est un sous-groupe de $G$.
:::

Les orbites forment une **partition** de $X$ : ce sont les classes de la relation d'équivalence « on peut passer de $x$ à $y$ ».

:::theoreme Relation orbite-stabilisateur
Si $G$ est fini, alors pour tout $x \in X$ :
$$|G| = |\mathcal{O}_x| \times |G_x|.$$
En particulier, le cardinal d'une orbite divise l'ordre du groupe.
:::

:::demonstration
1. On compare deux éléments $g, h$ de $G$ : $g \cdot x = h \cdot x$ équivaut à $(h^{-1}g) \cdot x = x$, soit $h^{-1}g \in G_x$.
2. Cela signifie que $g$ et $h$ sont dans la même classe à gauche : $gG_x = hG_x$.
3. L'application $gG_x \mapsto g \cdot x$, de $G/G_x$ dans $\mathcal{O}_x$, est donc bien définie et injective. Elle est surjective par définition de l'orbite.
4. Donc $|\mathcal{O}_x| = [G : G_x] = \dfrac{|G|}{|G_x|}$, par le théorème de Lagrange.
:::

:::exemple Compter les isométries d'un cube
Le groupe $G$ des rotations de l'espace qui conservent un cube agit sur ses $6$ faces. On peut amener n'importe quelle face sur n'importe quelle autre : l'orbite d'une face a $6$ éléments. Les rotations qui conservent une face donnée sont les $4$ rotations autour de l'axe qui passe par son centre. Donc $|G| = 6 \times 4 = 24$.
:::

:::propriete Deux points d'une même orbite
Si $y = g \cdot x$, alors $G_y = g\,G_x\,g^{-1}$. Les deux stabilisateurs ont le même cardinal, mais ils sont différents en général.
:::

:::question Un groupe d'ordre $7$ agit sur un ensemble à $5$ éléments. Que peut-on dire ?
Le cardinal d'une orbite divise $7$ : c'est $1$ ou $7$. Une orbite à $7$ éléments est impossible ici. Toutes les orbites ont donc un seul élément : l'action ne déplace aucun point.
:::`
      },
      {
        title: r`3. Un exemple complet : le groupe diédral`,
        content: r`:::definition
Pour $n \ge 3$, le **groupe diédral** $D_n$ est le groupe des isométries du plan qui conservent un polygone régulier à $n$ côtés, de centre $O$ et de sommets $A_0, \dots, A_{n-1}$.
:::

On note $r$ la rotation de centre $O$ et d'angle $\frac{2\pi}{n}$, et $s$ la réflexion d'axe $(OA_0)$.

<svg class="geo-svg-figure" viewBox="0 0 340 224" width="340" height="224" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un carré de sommets A0, A1, A2, A3 et de centre O, avec ses quatre axes de symétrie : deux diagonales en bleu et deux droites joignant les milieux de côtés opposés en rouge." xmlns="http://www.w3.org/2000/svg"><line x1="82" y1="24" x2="258" y2="200" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="82" y1="200" x2="258" y2="24" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="70" y1="112" x2="270" y2="112" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="2 4"/><line x1="170" y1="17" x2="170" y2="207" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="2 4"/><polygon points="235,47 105,47 105,177 235,177" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><circle cx="235" cy="47" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="105" cy="47" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="105" cy="177" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="235" cy="177" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="170" cy="112" r="3.5" fill="var(--text-main, #0f172a)"/><g font-family="system-ui, sans-serif" font-size="16" font-weight="700"><text x="257" y="59" fill="var(--text-main, #0f172a)" text-anchor="middle">A₀</text><text x="83" y="59" fill="var(--text-main, #0f172a)" text-anchor="middle">A₁</text><text x="83" y="175" fill="var(--text-main, #0f172a)" text-anchor="middle">A₂</text><text x="257" y="175" fill="var(--text-main, #0f172a)" text-anchor="middle">A₃</text><text x="204" y="106" fill="var(--text-main, #0f172a)" text-anchor="middle">O</text></g></svg>

Pour le carré ($n = 4$), il y a $4$ axes de symétrie : deux passent par des sommets, deux par des milieux de côtés.

:::theoreme
$D_n$ a $2n$ éléments : les $n$ rotations $r^k$ et les $n$ réflexions $r^ks$, pour $0 \le k \le n - 1$. De plus :
$$r^n = s^2 = \text{Id} \quad \text{et} \quad srs = r^{-1}.$$
:::

:::demonstration
1. **Action.** $D_n$ agit sur les $n$ sommets. Toute isométrie de $D_n$ fixe $O$, qui est l'isobarycentre des sommets.
2. **Orbite de $A_0$.** Les rotations $r^k$ envoient $A_0$ sur tous les sommets : l'orbite a $n$ éléments.
3. **Stabilisateur de $A_0$.** Une isométrie du plan qui fixe $O$ et $A_0$ est l'identité ou la réflexion $s$. Le stabilisateur a $2$ éléments.
4. **Ordre.** Par la relation orbite-stabilisateur, $|D_n| = n \times 2 = 2n$.
5. **Liste.** Les $r^k$ sont $n$ rotations distinctes et les $r^ks$ sont $n$ réflexions distinctes. Cela fait $2n$ éléments : on les a tous.
6. **Relation.** $rs$ est une réflexion, donc $(rs)^2 = \text{Id}$, soit $rsrs = \text{Id}$. On en tire $srs = r^{-1}$.
:::

**À retenir pour calculer dans $D_n$ :**

• $r^k$ est d'ordre $\dfrac{n}{n \wedge k}$ ; une réflexion est d'ordre $2$ ;
• $\langle r \rangle$ est distingué, car il est d'indice $2$ ;
• $D_n$ n'est pas abélien : $sr = r^{-1}s \neq rs$ ;
• le centre est $\{\text{Id}\}$ si $n$ est impair, et $\{\text{Id}, r^{n/2}\}$ si $n$ est pair.

:::exemple
• $D_3 \simeq \mathfrak{S}_3$ : les isométries d'un triangle équilatéral réalisent les $6$ permutations de ses sommets.
• Dans $D_4$, le demi-tour $r^2$ et les $4$ réflexions sont d'ordre $2$ : il y a donc $5$ éléments d'ordre $2$.
:::

:::remarque Dans l'espace
Le groupe des isométries d'un tétraèdre régulier permute ses quatre sommets. Il est isomorphe à $\mathfrak{S}_4$.
:::

:::question Pourquoi un même groupe est-il parfois noté $D_4$ et parfois $D_8$ ?
Certains auteurs mettent en indice le nombre de côtés, d'autres le nombre d'éléments. Ici, $D_n$ est le groupe du polygone à $n$ côtés : il a $2n$ éléments.
:::`
      },
      {
        title: r`4. Équation aux classes et p-groupes`,
        content: r`On découpe $X$ en orbites, puis on additionne leurs cardinaux.

:::propriete Équation aux classes
Si $X$ est fini et si $x_1, \dots, x_r$ sont des représentants des orbites, alors
$$|X| = \sum_{i=1}^r \frac{|G|}{|G_{x_i}|}.$$
:::

Prenons maintenant $X = G$, avec l'action par conjugaison. L'orbite de $x$ s'appelle sa **classe de conjugaison**. Son stabilisateur est le **centralisateur** $C_G(x) = \{g \mid gx = xg\}$. Les orbites réduites à un point sont exactement les éléments du centre $Z(G)$.

:::theoreme Équation aux classes d'un groupe fini
$$|G| = |Z(G)| + \sum_{i=1}^k [G : C_G(x_i)],$$
où $x_1, \dots, x_k$ représentent les classes de conjugaison qui ont **au moins deux éléments**.
:::

:::exemple $\mathfrak{S}_3$
Les classes sont $\{\text{id}\}$, les $3$ transpositions et les $2$ cycles de longueur $3$. L'équation est $6 = 1 + 3 + 2$, et le centre est réduit à $\{\text{id}\}$.
:::

Cette équation est très efficace quand l'ordre du groupe est une puissance d'un nombre premier.

:::definition
Soit $p$ un nombre premier. Un **$p$-groupe** est un groupe d'ordre $p^n$.
:::

:::theoreme Centre d'un $p$-groupe
Si $|G| = p^n$ avec $n \ge 1$, alors $p$ divise $|Z(G)|$. En particulier, $Z(G) \neq \{e\}$.
:::

:::demonstration
1. Chaque indice $[G : C_G(x_i)]$ divise $|G| = p^n$. C'est donc une puissance de $p$.
2. Il est strictement supérieur à $1$, car la classe de $x_i$ a au moins deux éléments. Donc $p$ le divise.
3. $|Z(G)| = p^n - \sum [G : C_G(x_i)]$ est une différence de multiples de $p$ : c'est un multiple de $p$.
4. Comme $e \in Z(G)$, on a $|Z(G)| \ge 1$. Donc $|Z(G)| \ge p$.
:::

:::corollaire
Tout groupe d'ordre $p^2$ est abélien.
:::

:::demonstration
1. $|Z(G)|$ divise $p^2$ et est un multiple de $p$ : il vaut $p$ ou $p^2$. S'il vaut $p^2$, $G = Z(G)$ est abélien.
2. Supposons $|Z(G)| = p$. Alors $G/Z(G)$ est d'ordre $p$, donc cyclique, engendré par la classe d'un élément $a$.
3. Tout élément de $G$ s'écrit alors $a^kz$ avec $z \in Z(G)$. Deux éléments de cette forme commutent : $a^kz\,a^lz' = a^{k+l}zz' = a^lz'\,a^kz$.
4. $G$ serait donc abélien, et $Z(G) = G$ aurait $p^2$ éléments. C'est une contradiction.
:::

:::propriete Points fixes d'un $p$-groupe
Si un $p$-groupe agit sur un ensemble fini $X$ et si $X^G$ désigne l'ensemble des points fixes, alors $|X| \equiv |X^G| \pmod p$.
:::

La raison est la même : toute orbite qui a plus d'un élément a pour cardinal un multiple de $p$.

:::question Un groupe d'ordre $8$ est-il forcément abélien ?
Non : $D_4$ est d'ordre $8 = 2^3$ et n'est pas abélien. Son centre $\{\text{Id}, r^2\}$ n'est pas trivial, ce qui est conforme au théorème.
:::`
      },
      {
        title: r`5. Compter à symétrie près : la formule de Burnside`,
        content: r`On colorie un objet, et on considère que deux coloriages sont les mêmes si une symétrie transforme l'un en l'autre. Compter les coloriages « différents », c'est compter des **orbites**.

:::attention
Diviser le nombre total de coloriages par $|G|$ est faux en général. Certains coloriages sont fixés par plusieurs symétries, donc leurs orbites sont plus petites.
:::

:::theoreme Formule de Burnside
Pour $g \in G$, soit $\text{Fix}(g) = \{x \in X \mid g \cdot x = x\}$. Le nombre d'orbites est
$$N = \frac{1}{|G|} \sum_{g \in G} |\text{Fix}(g)|.$$
C'est la moyenne, sur les éléments du groupe, du nombre de points fixes.
:::

:::demonstration
1. On compte de deux façons les couples $(g, x)$ tels que $g \cdot x = x$. En classant selon $g$, on trouve $\sum_g |\text{Fix}(g)|$. En classant selon $x$, on trouve $\sum_x |G_x|$.
2. Par la relation orbite-stabilisateur, $|G_x| = \dfrac{|G|}{|\mathcal{O}_x|}$. Donc $\sum_g |\text{Fix}(g)| = |G| \sum_x \dfrac{1}{|\mathcal{O}_x|}$.
3. Dans une orbite à $m$ éléments, chaque point apporte $\frac{1}{m}$. L'orbite apporte donc $1$ au total.
4. La somme $\sum_x \frac{1}{|\mathcal{O}_x|}$ est égale au nombre d'orbites $N$.
:::

:::exemple Sommets d'un carré, deux couleurs, à rotation près
Le groupe a $4$ rotations. Elles agissent sur les $2^4 = 16$ coloriages.
• L'identité fixe les $16$ coloriages.
• Les deux quarts de tour ne fixent que les coloriages d'une seule couleur : $2$ chacun.
• Le demi-tour fixe les coloriages où les sommets opposés ont la même couleur : $2^2 = 4$.

Donc $N = \dfrac{16 + 2 + 4 + 2}{4} = 6$.
:::

Voici ces six coloriages :

<svg class="geo-svg-figure" viewBox="0 0 334 205" width="334" height="205" style="width:100%; max-width:334px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Six carrés dont les sommets sont coloriés en bleu ou en blanc : aucun sommet bleu, un sommet bleu, deux sommets bleus voisins, deux sommets bleus opposés, trois sommets bleus, quatre sommets bleus." xmlns="http://www.w3.org/2000/svg"><polygon points="82,20 22,20 22,80 82,80" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><circle cx="82" cy="20" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="22" cy="20" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="22" cy="80" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="82" cy="80" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polygon points="197,20 137,20 137,80 197,80" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><circle cx="197" cy="20" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="137" cy="20" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="137" cy="80" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="197" cy="80" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polygon points="312,20 252,20 252,80 312,80" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><circle cx="312" cy="20" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="252" cy="20" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="252" cy="80" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="312" cy="80" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polygon points="82,120 22,120 22,180 82,180" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><circle cx="82" cy="120" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="22" cy="120" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="22" cy="180" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="82" cy="180" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polygon points="197,120 137,120 137,180 197,180" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><circle cx="197" cy="120" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="137" cy="120" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="137" cy="180" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="197" cy="180" r="9" fill="var(--bg-card, #ffffff)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polygon points="312,120 252,120 252,180 312,180" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><circle cx="312" cy="120" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="252" cy="120" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="252" cy="180" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><circle cx="312" cy="180" r="9" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/></svg>

:::propriete Pour aller vite
Si $g$ permute les sommets avec $\ell$ cycles (points fixes compris), alors $g$ fixe $c^\ell$ coloriages à $c$ couleurs : tous les sommets d'un même cycle doivent avoir la même couleur.
:::`
      },
      {
        title: r`6. Les théorèmes de Sylow`,
        content: r`Lagrange donne les ordres **possibles** des sous-groupes. Les théorèmes de Sylow assurent que certains sous-groupes **existent**, et donnent des informations sur leur nombre.

:::definition
Soit $G$ un groupe d'ordre $p^\alpha m$, avec $p$ premier, $\alpha \ge 1$ et $p \nmid m$. Un **$p$-Sylow** de $G$ est un sous-groupe d'ordre $p^\alpha$ : la plus grande puissance de $p$ possible.
:::

:::theoreme Théorèmes de Sylow
1. **Existence.** $G$ possède au moins un $p$-Sylow.
2. **Conjugaison.** Deux $p$-Sylow $P$ et $Q$ sont conjugués : $Q = gPg^{-1}$ pour un $g \in G$. De plus, tout sous-groupe d'ordre une puissance de $p$ est contenu dans un $p$-Sylow.
3. **Nombre.** Le nombre $n_p$ de $p$-Sylow vérifie $n_p \equiv 1 \pmod p$ et $n_p \mid m$.
:::

Les démonstrations sont au chapitre L3-PRF.

:::exemple Groupe d'ordre $12 = 2^2 \times 3$
• Un $2$-Sylow est d'ordre $4$. $n_2$ est impair et divise $3$ : $n_2 \in \{1, 3\}$.
• Un $3$-Sylow est d'ordre $3$. $n_3 \equiv 1 \pmod 3$ et $n_3$ divise $4$ : $n_3 \in \{1, 4\}$.
:::

:::corollaire
• Un $p$-Sylow $P$ est distingué si et seulement si $n_p = 1$.
• **Théorème de Cauchy.** Si $p$ divise $|G|$, alors $G$ possède un élément d'ordre $p$.
:::

:::demonstration
1. Les $p$-Sylow sont les conjugués $gPg^{-1}$. Dire que $P$ est le seul signifie que $gPg^{-1} = P$ pour tout $g$, c'est-à-dire que $P$ est distingué.
2. Pour Cauchy, on prend $x \neq e$ dans un $p$-Sylow. Son ordre est $p^k$ avec $k \ge 1$. Alors $x^{p^{k-1}}$ est d'ordre $p$.
:::

:::definition Groupe simple
Un groupe $G \neq \{e\}$ est **simple** si ses seuls sous-groupes distingués sont $\{e\}$ et $G$.
:::

Pour montrer qu'un groupe n'est pas simple, on cherche donc un nombre premier $p$ tel que $n_p = 1$.

:::remarque
$n_p$ est aussi l'indice du normalisateur $N_G(P) = \{g \mid gPg^{-1} = P\}$. C'est la relation orbite-stabilisateur pour l'action de $G$ sur ses $p$-Sylow par conjugaison.
:::

:::question Les conditions sur $n_p$ laissent plusieurs valeurs. Toutes sont-elles atteintes ?
Pas forcément. Pour l'ordre $30$, elles autorisent $n_3 = 10$. Pourtant, aucun groupe d'ordre $30$ n'a $10$ sous-groupes d'ordre $3$. Les conditions de Sylow sont **nécessaires**, pas suffisantes.
:::`
      },
      {
        title: r`7. Reconstruire un groupe : produits direct et semi-direct`,
        content: r`Les Sylow donnent des morceaux du groupe. Peut-on retrouver le groupe entier à partir d'eux ?

:::propriete Reconnaître un produit direct
Soient $H$ et $K$ deux sous-groupes **distingués** de $G$ fini, avec $H \cap K = \{e\}$ et $|H| \times |K| = |G|$. Alors $G \simeq H \times K$.
:::

:::demonstration
1. Soient $h \in H$ et $k \in K$. L'élément $c = hkh^{-1}k^{-1}$ s'écrit $h\,(kh^{-1}k^{-1})$, donc $c \in H$ car $H$ est distingué.
2. Il s'écrit aussi $(hkh^{-1})\,k^{-1}$, donc $c \in K$. Ainsi $c \in H \cap K$, soit $c = e$ et $hk = kh$.
3. L'application $(h, k) \mapsto hk$, de $H \times K$ dans $G$, est donc un morphisme.
4. Si $hk = e$, alors $h = k^{-1} \in H \cap K$, donc $h = k = e$ : elle est injective. Les cardinaux sont égaux, donc elle est bijective.
:::

:::theoreme Groupes d'ordre $pq$
Soient $p < q$ deux nombres premiers tels que $p$ ne divise pas $q - 1$. Tout groupe d'ordre $pq$ est cyclique.
:::

Si $K$ n'est pas distingué, $h$ et $k$ ne commutent plus. On garde la trace de ce défaut.

:::definition Produit semi-direct
Soit $\varphi : K \to \text{Aut}(H)$, $k \mapsto \varphi_k$, un morphisme. Le **produit semi-direct** $H \rtimes_\varphi K$ est l'ensemble $H \times K$ muni de l'opération
$$(h, k)(h', k') = (h\,\varphi_k(h'), \; kk').$$
:::

:::propriete Reconnaître un produit semi-direct
Si $H \trianglelefteq G$, $K \le G$, $H \cap K = \{e\}$ et $|H| \times |K| = |G|$, alors $G \simeq H \rtimes_\varphi K$ avec $\varphi_k(h) = khk^{-1}$.
:::

:::exemple
$D_n \simeq \mathbb{Z}/n\mathbb{Z} \rtimes \mathbb{Z}/2\mathbb{Z}$, avec $H = \langle r \rangle$ et $K = \{\text{Id}, s\}$. L'action de $s$ sur les rotations est $srs^{-1} = r^{-1}$.
:::

:::theoreme Groupes abéliens finis (admis)
Tout groupe abélien fini non trivial est isomorphe à un produit $\mathbb{Z}/d_1\mathbb{Z} \times \dots \times \mathbb{Z}/d_r\mathbb{Z}$ avec $d_1 \ge 2$ et $d_1 \mid d_2 \mid \dots \mid d_r$. Les entiers $d_i$ sont uniques.
:::

:::exemple Ordre $8$
Les groupes abéliens d'ordre $8$ sont, à isomorphisme près, $\mathbb{Z}/8\mathbb{Z}$, $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$ et $(\mathbb{Z}/2\mathbb{Z})^3$.
:::

:::question $\mathfrak{S}_3$ est-il un produit direct ou semi-direct de $\mathfrak{A}_3$ et $K = \{\text{id}, (1\,2)\}$ ?
C'est un produit semi-direct, car $\mathfrak{A}_3$ est distingué, $\mathfrak{A}_3 \cap K = \{\text{id}\}$ et $3 \times 2 = 6$. Ce n'est pas un produit direct : $K$ n'est pas distingué. D'ailleurs, le produit direct $\mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ est abélien.
:::`
      },
      {
        title: r`8. Le groupe symétrique relu avec les actions`,
        content: r`:::propriete Cycles et orbites
Pour $\sigma \in \mathfrak{S}_n$, le sous-groupe $\langle \sigma \rangle$ agit sur $\{1, \dots, n\}$. Ses orbites sont les supports des cycles de $\sigma$, avec en plus un singleton pour chaque point fixe.
:::

:::theoreme Classes de conjugaison
Deux permutations de $\mathfrak{S}_n$ sont conjuguées si et seulement si elles ont le même **type**, c'est-à-dire les mêmes longueurs de cycles.
:::

La raison est la formule $\tau(a_1\,\dots\,a_k)\tau^{-1} = (\tau(a_1)\,\dots\,\tau(a_k))$ : conjuguer, c'est renommer les éléments.

:::exemple Les classes de $\mathfrak{S}_4$

| Type | Exemple | Nombre d'éléments |
|:---|:---:|:---:|
| identité | $\text{id}$ | $1$ |
| transposition | $(1\,2)$ | $6$ |
| double transposition | $(1\,2)(3\,4)$ | $3$ |
| cycle de longueur $3$ | $(1\,2\,3)$ | $8$ |
| cycle de longueur $4$ | $(1\,2\,3\,4)$ | $6$ |

Contrôle : $1 + 6 + 3 + 8 + 6 = 24$.
:::

:::propriete Nombre de cycles
$\mathfrak{S}_n$ contient $\dfrac{n!}{k\,(n - k)!}$ cycles de longueur $k$, pour $k \ge 2$. Le centralisateur d'un tel cycle a donc $k\,(n - k)!$ éléments.
:::

:::demonstration
On choisit les $k$ éléments dans l'ordre : il y a $\frac{n!}{(n - k)!}$ façons. Un même cycle s'écrit de $k$ façons, selon l'élément par lequel on commence. On divise donc par $k$. Le centralisateur s'obtient par la relation orbite-stabilisateur.
:::

:::propriete Le groupe alterné
• $\mathfrak{A}_n$ est engendré par les cycles de longueur $3$, pour $n \ge 3$.
• $\mathfrak{A}_n$ est simple pour $n \ge 5$ (admis).
• $\mathfrak{A}_4$ n'est pas simple : l'identité et les trois doubles transpositions forment un sous-groupe distingué, isomorphe à $(\mathbb{Z}/2\mathbb{Z})^2$.
:::

:::question Pourquoi un sous-groupe distingué est-il toujours une réunion de classes de conjugaison ?
S'il contient $x$, il contient tous les $gxg^{-1}$, donc toute la classe de $x$. Pour chercher les sous-groupes distingués de $\mathfrak{S}_4$, il suffit donc d'essayer les réunions de classes qui contiennent $\text{id}$ et dont le cardinal divise $24$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une orbite et un stabilisateur',
        example: r`Un groupe $G$ d'ordre $48$ agit sur $X$. L'orbite de $x$ a $6$ éléments. Quel est l'ordre de son stabilisateur ? L'orbite d'un autre point peut-elle avoir $5$ éléments ?`,
        steps: [
          r`**Écrire la relation.** $|G| = |\mathcal{O}_x| \times |G_x|$.`,
          r`**Remplacer.** $48 = 6 \times |G_x|$, donc $|G_x| = 8$.`,
          r`**Tester un cardinal.** Le cardinal d'une orbite divise $48$. Or $5$ ne divise pas $48$.`,
          r`**Conclusion.** Le stabilisateur est d'ordre $8$, et aucune orbite n'a $5$ éléments.`
        ]
      },
      {
        title: 'Méthode : Dénombrer des configurations à symétrie près avec Burnside',
        example: r`Combien y a-t-il de façons de colorier les sommets d'un pentagone régulier avec $3$ couleurs, à isométrie du pentagone près ?`,
        steps: [
          r`**Le groupe et l'ensemble.** $D_5$, d'ordre $10$, agit sur les $3^5 = 243$ coloriages.`,
          r`**Identité.** Elle fixe les $243$ coloriages.`,
          r`**Les $4$ autres rotations.** Chacune permute les $5$ sommets en un seul cycle. Elle ne fixe que les $3$ coloriages d'une seule couleur.`,
          r`**Les $5$ réflexions.** Chacune fixe un sommet et échange deux paires de sommets : cela fait $3$ cycles, donc $3^3 = 27$ coloriages fixes.`,
          r`**Moyenne.** $N = \dfrac{243 + 4 \times 3 + 5 \times 27}{10} = \dfrac{390}{10} = 39$.`,
          r`**Contrôle.** Le résultat est bien un entier. S'il ne l'était pas, il y aurait une erreur de comptage.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'un groupe d\'ordre donné n\'est pas simple',
        example: r`Montrer qu'un groupe $G$ d'ordre $12$ n'est pas simple.`,
        steps: [
          r`**Valeurs possibles.** $n_3 \equiv 1 \pmod 3$ et $n_3 \mid 4$, donc $n_3 \in \{1, 4\}$.`,
          r`**Cas $n_3 = 1$.** Le $3$-Sylow est distingué : $G$ n'est pas simple.`,
          r`**Cas $n_3 = 4$ : compter les éléments.** Deux sous-groupes distincts d'ordre $3$ n'ont que $e$ en commun. Il y a donc $4 \times 2 = 8$ éléments d'ordre $3$.`,
          r`**Place restante.** Il reste $12 - 8 = 4$ éléments. Un $2$-Sylow a $4$ éléments, et aucun n'est d'ordre $3$. Il occupe donc toute la place : il est unique.`,
          r`**Conclusion.** Dans les deux cas, un sous-groupe de Sylow est unique, donc distingué. $G$ n'est pas simple.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'un groupe d\'ordre 15 est cyclique',
        example: r`Soit $G$ un groupe d'ordre $15 = 3 \times 5$. Montrer que $G \simeq \mathbb{Z}/15\mathbb{Z}$.`,
        steps: [
          r`**$5$-Sylow.** $n_5 \equiv 1 \pmod 5$ et $n_5 \mid 3$, donc $n_5 = 1$. Le $5$-Sylow $P_5$ est distingué.`,
          r`**$3$-Sylow.** $n_3 \equiv 1 \pmod 3$ et $n_3 \mid 5$, donc $n_3 = 1$. Le $3$-Sylow $P_3$ est distingué.`,
          r`**Intersection.** L'ordre de $P_3 \cap P_5$ divise $3$ et $5$ : c'est $1$.`,
          r`**Produit direct.** $|P_3| \times |P_5| = 15$, donc $G \simeq P_3 \times P_5$ (partie 7).`,
          r`**Conclusion.** $G \simeq \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z} \simeq \mathbb{Z}/15\mathbb{Z}$, par le théorème chinois. Le même raisonnement vaut pour l'ordre $pq$ quand $p < q$ et $p \nmid q - 1$.`
        ]
      },
      {
        title: 'Méthode : Compter les permutations d\'un type donné',
        example: r`Combien $\mathfrak{S}_6$ contient-il de permutations formées de deux cycles disjoints de longueur $3$ ?`,
        steps: [
          r`**Premier cycle.** On choisit $3$ éléments parmi $6$ : $\binom{6}{3} = 20$ façons. Sur ces éléments, il y a $(3 - 1)! = 2$ cycles. Total : $40$.`,
          r`**Second cycle.** Les $3$ éléments restants donnent $2$ cycles.`,
          r`**Corriger l'ordre.** Les deux cycles jouent le même rôle : chaque permutation est comptée $2$ fois.`,
          r`**Conclusion.** Il y en a $\dfrac{40 \times 2}{2} = 40$.`,
          r`**Contrôle.** Le centralisateur aurait $\frac{720}{40} = 18$ éléments : c'est bien un entier.`
        ]
      }
    ],
    traps: [
      r`Dans le troisième théorème de Sylow, $n_p$ divise $m = \dfrac{|G|}{p^\alpha}$, et pas seulement $|G|$. Écrire seulement « $n_p$ divise $|G|$ » fait perdre de l'information.`,
      r`Les conditions $n_p \equiv 1 \pmod p$ et $n_p \mid m$ n'imposent pas $n_p = 1$ : dans $\mathfrak{S}_4$, d'ordre $24$, on a $n_3 = 4$.`,
      r`Compter les éléments d'ordre $p$ avec $n_p(p - 1)$ n'est valable que si les $p$-Sylow sont d'ordre $p$. Deux Sylow d'ordre $4$ peuvent avoir deux éléments en commun.`,
      r`Le nombre d'orbites n'est pas $\dfrac{|X|}{|G|}$ en général. Cette formule n'est vraie que pour une action libre.`,
      r`Les théorèmes de Sylow ne donnent des sous-groupes que pour des puissances de nombres premiers. $\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.`,
      r`$D_n$ a $2n$ éléments, et non $n$. De plus, une rotation de $D_n$ n'est pas toujours d'ordre $n$ : $r^k$ est d'ordre $\dfrac{n}{n \wedge k}$.`
    ],
    recap: [
      r`Une action de $G$ sur $X$ est un morphisme de $G$ dans le groupe des bijections de $X$.`,
      r`Relation orbite-stabilisateur : $|G| = |\mathcal{O}_x| \times |G_x|$.`,
      r`$D_n$ a $2n$ éléments, avec $r^n = s^2 = \text{Id}$ et $srs = r^{-1}$.`,
      r`Équation aux classes : $|G| = |Z(G)| + \sum [G : C_G(x_i)]$, sur les classes de plus d'un élément.`,
      r`Le centre d'un $p$-groupe non trivial n'est pas réduit à $\{e\}$. Un groupe d'ordre $p^2$ est abélien.`,
      r`Burnside : le nombre d'orbites est la moyenne des $|\text{Fix}(g)|$.`,
      r`Sylow : si $|G| = p^\alpha m$ avec $p \nmid m$, il existe un sous-groupe d'ordre $p^\alpha$ ; $n_p \equiv 1 \pmod p$ et $n_p \mid m$.`,
      r`$n_p = 1$ si et seulement si le $p$-Sylow est distingué.`,
      r`Dans $\mathfrak{S}_n$, deux permutations sont conjuguées si et seulement si elles ont les mêmes longueurs de cycles.`
    ],
    flashcards: [
      { q: r`Énoncer la relation orbite-stabilisateur.`, a: r`$|G| = |\mathcal{O}_x| \times |G_x|$. La bijection est $gG_x \mapsto g \cdot x$, de $G/G_x$ sur $\mathcal{O}_x$.` },
      { q: r`Écrire l'équation aux classes d'un groupe fini.`, a: r`$|G| = |Z(G)| + \sum_{i=1}^k [G : C_G(x_i)]$, où les $x_i$ représentent les classes de conjugaison non réduites à un élément.` },
      { q: r`Pourquoi le centre d'un $p$-groupe non trivial est-il non trivial ?`, a: r`Dans l'équation aux classes, chaque indice est un multiple de $p$, ainsi que $|G|$. Donc $p$ divise $|Z(G)|$, qui vaut au moins $1$.` },
      { q: r`Quelles conditions vérifie le nombre $n_p$ de $p$-Sylow d'un groupe d'ordre $p^\alpha m$, avec $p \nmid m$ ?`, a: r`$n_p \equiv 1 \pmod p$ et $n_p \mid m$. De plus, $n_p = 1$ si et seulement si le $p$-Sylow est distingué.` },
      { q: r`Énoncer la formule de Burnside.`, a: r`Le nombre d'orbites est $\dfrac{1}{|G|}\sum_{g \in G} |\text{Fix}(g)|$.` },
      { q: r`Un groupe d'ordre $p^2$ est-il abélien ?`, a: r`Oui. Sinon $|Z(G)| = p$ et $G/Z(G)$ serait cyclique, ce qui rendrait $G$ abélien : contradiction.` },
      { q: r`Quel est l'ordre de $D_n$, et quelles relations vérifient $r$ et $s$ ?`, a: r`$|D_n| = 2n$, avec $r^n = s^2 = \text{Id}$ et $srs = r^{-1}$.` },
      { q: r`Quel est le centre de $D_n$ pour $n \ge 3$ ?`, a: r`$\{\text{Id}\}$ si $n$ est impair, $\{\text{Id}, r^{n/2}\}$ si $n$ est pair.` },
      { q: r`Quand $G$ est-il le produit direct de deux sous-groupes $H$ et $K$ ?`, a: r`Quand $H$ et $K$ sont distingués, $H \cap K = \{e\}$ et $|H| \times |K| = |G|$. Si seul $H$ est distingué, c'est un produit semi-direct.` }
    ]
  };
})();
