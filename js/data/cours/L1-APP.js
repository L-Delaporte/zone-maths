/**
 * Cours L1-APP : applications linéaires, noyau, image, théorème du rang, matrices, projections. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-APP'] = {
    title: r`L1-APP : Applications linéaires et Théorème du Rang`,
    domain: 'Algèbre Linéaire',
    intro: r`Une rotation, une projection, une dérivation : ces opérations n'ont pas l'air de se ressembler. Elles respectent pourtant toutes les deux mêmes règles : l'image d'une somme est la somme des images, et on peut sortir les nombres.

**La question du chapitre :** que perd-on et qu'atteint-on avec une telle application ? Le **noyau** mesure ce qui est perdu, l'**image** ce qui est atteint. Un seul théorème relie les deux : le théorème du rang. Pour calculer, on remplace l'application par une matrice.`,
    prerequis: [
      { id: 'L1-EV1', pour: 'bases, dimension, sommes directes' },
      { id: 'L1-MAT', pour: 'produit de matrices, rang, inverse' },
      { id: 'L1-LOG', pour: 'injection, surjection, bijection' }
    ],
    objectives: [
      r`Démontrer qu'une application est linéaire.`,
      r`Trouver une base du noyau et une base de l'image.`,
      r`Utiliser le noyau pour étudier l'injectivité, et le théorème du rang pour conclure vite.`,
      r`Écrire la matrice d'une application linéaire dans des bases données.`,
      r`Changer de base avec $X = PX'$ et $A' = P^{-1}AP$.`,
      r`Reconnaître un projecteur ou une symétrie et trouver ses éléments.`,
      r`Trouver l'équation d'un hyperplan.`
    ],
    keyPoints: [
      {
        title: r`1. Qu'est-ce qu'une application linéaire ?`,
        content: r`Dans tout le chapitre, $E$ et $F$ sont des espaces vectoriels sur $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.

:::definition
$f : E \to F$ est **linéaire** si, pour tous $u, v \in E$ et tous $\lambda, \mu \in \mathbb{K}$ :
$$f(\lambda u + \mu v) = \lambda f(u) + \mu f(v).$$
L'ensemble de ces applications se note $\mathcal{L}(E, F)$, ou $\mathcal{L}(E)$ si $E = F$.
:::

:::exemple
• $f : \mathbb{R}^2 \to \mathbb{R}^2$, $f(x, y) = (2x + y,\ x - y)$ est linéaire.
• $P \mapsto P'$ est linéaire sur $\mathbb{K}[X]$, car $(\lambda P + \mu Q)' = \lambda P' + \mu Q'$.
• $f \mapsto \int_0^1 f$ est linéaire sur l'espace des fonctions continues sur $[0 ; 1]$.
• Si $A \in \mathcal{M}_{n,p}(\mathbb{K})$, $X \mapsto AX$ est linéaire de $\mathbb{K}^p$ dans $\mathbb{K}^n$.
:::

:::contre-exemple
• $x \mapsto x + 1$ n'est pas linéaire. Une application linéaire vérifie toujours $f(0_E) = 0_F$ : c'est un test rapide.
• $x \mapsto x^2$ vérifie $f(0) = 0$, mais n'est pas linéaire : $f(2) = 4$, alors que $2f(1) = 2$.
:::

**Vocabulaire.** Un **endomorphisme** va de $E$ dans $E$. Un **isomorphisme** est une application linéaire bijective. Un **automorphisme** est les deux à la fois.

:::propriete
• La composée de deux applications linéaires est linéaire.
• La réciproque d'un isomorphisme est linéaire.
• $\mathcal{L}(E, F)$ est un espace vectoriel.
:::

:::theoreme Une base suffit
Soit $(e_1, \dots, e_n)$ une base de $E$, et $y_1, \dots, y_n$ des vecteurs **quelconques** de $F$. Il existe une unique application linéaire $f$ telle que $f(e_i) = y_i$ pour tout $i$.
:::

:::demonstration
1. **Une seule possibilité.** Si $x = \sum x_ie_i$, la linéarité impose $f(x) = \sum x_iy_i$.
2. **Elle convient.** L'application définie par cette formule est linéaire, et elle vérifie $f(e_i) = y_i$.
:::

:::exemple
Si $f(1, 0) = (2, 1)$ et $f(0, 1) = (1, -1)$, alors $f(x, y) = x(2, 1) + y(1, -1) = (2x + y,\ x - y)$.
:::`
      },
      {
        title: r`2. Noyau et image`,
        content: r`:::definition
Soit $f \in \mathcal{L}(E, F)$.
• Son **noyau** est $\text{Ker}(f) = \{x \in E \mid f(x) = 0_F\}$ : les vecteurs que $f$ écrase sur zéro.
• Son **image** est $\text{Im}(f) = \{f(x) \mid x \in E\}$ : les vecteurs que $f$ atteint.
• Son **rang** est $\text{rg}(f) = \dim \text{Im}(f)$, quand cette dimension est finie.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 215" width="420" height="215" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Schéma d’une application linéaire f de E dans F. Dans E, le noyau de f, qui contient le vecteur nul, est envoyé tout entier sur le vecteur nul de F. L’espace E tout entier est envoyé sur l’image de f, qui est une partie de F." xmlns="http://www.w3.org/2000/svg"><defs><marker id="appa-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker><marker id="appa-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker></defs><ellipse cx="95" cy="105" rx="80" ry="92" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><ellipse cx="90" cy="145" rx="40" ry="32" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.12" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><ellipse cx="325" cy="105" rx="80" ry="92" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><ellipse cx="320" cy="125" rx="50" ry="48" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="130" y1="145" x2="312" y2="145" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" marker-end="url(#appa-r)"/><line x1="118" y1="60" x2="292" y2="100" stroke="var(--fig-bleu, #2563eb)" stroke-width="2" marker-end="url(#appa-b)"/><circle cx="90" cy="157" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="320" cy="145" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="112" cy="58" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="300" cy="102" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="95" y="32" fill="var(--text-main, #0f172a)" text-anchor="middle">E</text><text x="325" y="32" fill="var(--text-main, #0f172a)" text-anchor="middle">F</text><text x="90" y="134" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">Ker(f)</text><text x="325" y="68" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">Im(f)</text><text x="102" y="164" fill="var(--fig-rouge, #dc2626)">0</text><text x="334" y="150" fill="var(--fig-rouge, #dc2626)">0</text><text x="210" y="72" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">f</text><text x="96" y="62" fill="var(--fig-bleu, #2563eb)">x</text><text x="311" y="107" fill="var(--fig-bleu, #2563eb)">f(x)</text></g></svg>

:::propriete
$\text{Ker}(f)$ est un sous-espace de $E$ (le départ). $\text{Im}(f)$ est un sous-espace de $F$ (l'arrivée).
:::

:::demonstration
1. $f(0_E) = 0_F$, donc $0_E \in \text{Ker}(f)$ et $0_F \in \text{Im}(f)$.
2. Si $f(u) = f(v) = 0_F$, alors $f(\lambda u + \mu v) = \lambda f(u) + \mu f(v) = 0_F$.
3. Si $y = f(u)$ et $z = f(v)$, alors $\lambda y + \mu z = f(\lambda u + \mu v)$ est dans l'image.
:::

De même, l'image et l'image réciproque d'un sous-espace par $f$ sont des sous-espaces.

:::propriete Calculer l'image
Si $(e_1, \dots, e_n)$ engendre $E$, alors $\text{Im}(f) = \text{Vect}\big(f(e_1), \dots, f(e_n)\big)$.
:::

:::exemple
Soit $f(x, y) = (x - y,\ 2x - 2y)$ sur $\mathbb{R}^2$.
• **Noyau** : $f(x, y) = (0, 0)$ équivaut à $x = y$. Donc $\text{Ker}(f) = \text{Vect}\big((1, 1)\big)$.
• **Image** : $f(1, 0) = (1, 2)$ et $f(0, 1) = (-1, -2)$ sont colinéaires. Donc $\text{Im}(f) = \text{Vect}\big((1, 2)\big)$ et $\text{rg}(f) = 1$.
:::

:::remarque
Trouver un noyau, c'est résoudre un système. Au passage, on a une façon rapide de prouver qu'un ensemble est un sous-espace : l'écrire comme le noyau d'une application linéaire.
:::`
      },
      {
        title: r`3. Injectivité et surjectivité se lisent sur le noyau et l'image`,
        content: r`:::theoreme
Soit $f \in \mathcal{L}(E, F)$.
• $f$ est **injective** si et seulement si $\text{Ker}(f) = \{0_E\}$.
• $f$ est **surjective** si et seulement si $\text{Im}(f) = F$.
:::

:::demonstration du premier point
1. Si $f$ est injective et si $f(x) = 0_F = f(0_E)$, alors $x = 0_E$. Le noyau est réduit à $\{0_E\}$.
2. Réciproquement, supposons $\text{Ker}(f) = \{0_E\}$ et $f(u) = f(v)$.
3. Alors $f(u - v) = 0_F$, donc $u - v = 0_E$ et $u = v$ : $f$ est injective.
:::

Pour une application quelconque, il faudrait comparer toutes les images deux à deux. Ici, il suffit de résoudre **une** équation : $f(x) = 0_F$.

:::exemple
$f(x, y) = (x + y,\ x - y)$ : le système $x + y = 0$, $x - y = 0$ n'a que la solution $(0, 0)$. Donc $f$ est injective.
:::

:::propriete Images d'une base
Soit $(e_1, \dots, e_n)$ une base de $E$. L'application $f$ est :
• injective si et seulement si $\big(f(e_1), \dots, f(e_n)\big)$ est libre ;
• surjective si et seulement si cette famille engendre $F$ ;
• un isomorphisme si et seulement si c'est une base de $F$.
:::

:::corollaire
Deux espaces de dimension finie sont isomorphes si et seulement s'ils ont la même dimension. Par exemple, $\mathbb{R}_2[X]$ et $\mathbb{R}^3$ sont isomorphes, par $a + bX + cX^2 \mapsto (a, b, c)$.
:::

:::question Une application linéaire $f : \mathbb{R}^3 \to \mathbb{R}^2$ peut-elle être injective ?
Non. Les images des trois vecteurs d'une base sont trois vecteurs de $\mathbb{R}^2$ : ils sont liés. Le théorème du rang donnera une réponse encore plus rapide.
:::`
      },
      {
        title: r`4. Le théorème du rang`,
        content: r`:::idee
Dimension de départ = dimension perdue (le noyau) + dimension conservée (l'image).
:::

:::theoreme Théorème du rang
Si $E$ est de dimension finie et $f \in \mathcal{L}(E, F)$, alors
$$\dim E = \dim \text{Ker}(f) + \text{rg}(f).$$
:::

:::demonstration
1. **Une base adaptée.** Soit $(u_1, \dots, u_k)$ une base de $\text{Ker}(f)$. On la complète en une base $(u_1, \dots, u_k, v_1, \dots, v_r)$ de $E$. Donc $\dim E = k + r$.
2. **Les $f(v_j)$ engendrent l'image.** Si $x = \sum a_iu_i + \sum b_jv_j$, alors $f(x) = \sum b_jf(v_j)$, car $f(u_i) = 0_F$.
3. **Les $f(v_j)$ sont libres.** Si $\sum b_jf(v_j) = 0_F$, alors $\sum b_jv_j$ est dans le noyau. Il s'écrit donc $\sum a_iu_i$.
4. On obtient $\sum a_iu_i - \sum b_jv_j = 0_E$. La base de $E$ est libre, donc tous les $b_j$ sont nuls.
5. $\big(f(v_1), \dots, f(v_r)\big)$ est une base de $\text{Im}(f)$. Donc $\text{rg}(f) = r = \dim E - k$.
:::

:::exemple
Soit $f : \mathbb{R}^3 \to \mathbb{R}^2$, $f(x, y, z) = (x - y,\ y - z)$. Le noyau est donné par $x = y = z$ : il est de dimension $1$. Donc $\text{rg}(f) = 3 - 1 = 2$, et $\text{Im}(f) = \mathbb{R}^2$ : $f$ est surjective.
:::

:::corollaire Très utile en pratique
Si $\dim E = \dim F$ est **finie** :
$$f \text{ injective} \iff f \text{ surjective} \iff f \text{ bijective}.$$
:::

:::demonstration
$f$ injective $\iff \dim \text{Ker}(f) = 0 \iff \text{rg}(f) = \dim E = \dim F \iff \text{Im}(f) = F$.
:::

:::attention
• C'est la dimension de l'espace de **départ** qui apparaît dans la formule.
• Le corollaire est faux en dimension infinie. Sur $\mathbb{K}[X]$, la dérivation est surjective, mais pas injective.
• Le théorème ne dit **pas** que $E = \text{Ker}(f) \oplus \text{Im}(f)$. Pour $f(x, y) = (y, 0)$, le noyau et l'image sont la même droite $\text{Vect}\big((1, 0)\big)$.
:::

:::question $f : \mathbb{R}^5 \to \mathbb{R}^3$ est linéaire. Quelles sont les dimensions possibles de son noyau ?
$\text{rg}(f)$ vaut $0$, $1$, $2$ ou $3$. Donc $\dim \text{Ker}(f) = 5 - \text{rg}(f)$ vaut $5$, $4$, $3$ ou $2$. Le noyau contient toujours au moins un plan.
:::`
      },
      {
        title: r`5. Représenter une application linéaire par une matrice`,
        content: r`Une application linéaire est déterminée par les images des vecteurs d'une base. On range ces images dans un tableau.

:::definition
Soient $\mathcal{B} = (e_1, \dots, e_p)$ une base de $E$ et $\mathcal{C}$ une base de $F$. La **matrice de $f$** dans ces bases, notée $\text{Mat}_{\mathcal{B}, \mathcal{C}}(f)$, a pour $j$-ième **colonne** les coordonnées de $f(e_j)$ dans $\mathcal{C}$.
:::

:::exemple La dérivation sur $\mathbb{R}_2[X]$
Dans la base $(1, X, X^2)$ : $D(1) = 0$, $D(X) = 1$ et $D(X^2) = 2X$. On écrit ces images en colonnes :
$$\text{Mat}(D) = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}.$$
Il y a deux pivots : $\text{rg}(D) = 2$. Le noyau est formé des constantes.
:::

:::propriete Calculer avec la matrice
On note $A$ la matrice de $f$, $X$ la colonne des coordonnées de $x$ et $Y$ celle de $f(x)$.
• $Y = AX$.
• $\text{Mat}(g \circ f) = \text{Mat}(g) \times \text{Mat}(f)$.
• $\text{rg}(f) = \text{rg}(A)$.
• $f$ est un isomorphisme si et seulement si $A$ est inversible, et alors $\text{Mat}(f^{-1}) = A^{-1}$.
:::

:::remarque Pourquoi $\text{rg}(f) = \text{rg}(A)$
Les colonnes de $A$ sont les coordonnées des $f(e_j)$, qui engendrent $\text{Im}(f)$. Les colonnes à pivot forment une base de l'espace engendré. Le nombre de pivots est donc $\dim \text{Im}(f)$.
:::

:::exemple Image d'un vecteur
Pour $P = 5 - X + 3X^2$ : $\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 5 \\ -1 \\ 3 \end{pmatrix} = \begin{pmatrix} -1 \\ 6 \\ 0 \end{pmatrix}$, soit $P' = -1 + 6X$.
:::

:::question $f : \mathbb{R}^4 \to \mathbb{R}^2$ est linéaire. Quelle est la taille de sa matrice ?
$2$ lignes et $4$ colonnes : une colonne par vecteur de la base de départ, une ligne par coordonnée à l'arrivée.
:::`
      },
      {
        title: r`6. Changer de base`,
        content: r`:::idee
Dans une base bien choisie, la matrice d'un endomorphisme peut devenir très simple. Il faut savoir passer d'une base à l'autre.
:::

:::definition Matrice de passage
Soient $\mathcal{B}$ (l'**ancienne** base) et $\mathcal{B}'$ (la **nouvelle**). La matrice de passage $P$ a pour colonnes les coordonnées des vecteurs de $\mathcal{B}'$ dans $\mathcal{B}$. Elle est inversible.
:::

:::theoreme Formules de changement de base
• **Vecteur** : $X = PX'$, où $X$ contient les anciennes coordonnées et $X'$ les nouvelles.
• **Endomorphisme** : $A' = P^{-1}AP$.
• **Application de $E$ dans $F$** : $A' = Q^{-1}AP$, avec $P$ la matrice de passage dans $E$ et $Q$ dans $F$.
:::

:::demonstration de la deuxième formule
1. $Y = AX$ s'écrit, avec les nouvelles coordonnées, $PY' = APX'$.
2. On multiplie à gauche par $P^{-1}$ : $Y' = (P^{-1}AP)X'$.
3. Cela est vrai pour tout $X'$, donc la nouvelle matrice est $P^{-1}AP$.
:::

:::exemple
Soit $f$ de matrice $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ dans la base canonique. On choisit $v_1 = (1, 1)$ et $v_2 = (1, -1)$.

$f(v_1) = (3, 3) = 3v_1$ et $f(v_2) = (1, -1) = v_2$. Dans la base $(v_1, v_2)$, la matrice est donc $A' = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$ : on l'a trouvée sans calculer $P^{-1}$.
:::

:::definition Matrices semblables
$A$ et $A'$ sont **semblables** s'il existe $P$ inversible telle que $A' = P^{-1}AP$. Elles représentent le même endomorphisme dans deux bases.
:::

:::propriete
Deux matrices semblables ont le même rang, la même trace et le même déterminant. Dans l'exemple : traces $4$ et $4$, déterminants $3$ et $3$.
:::

:::attention
$X = PX'$ donne les **anciennes** coordonnées en fonction des **nouvelles**. C'est souvent l'inverse de ce qu'on attend.
:::`
      },
      {
        title: r`7. Projections et symétries`,
        content: r`On suppose que $E = F \oplus G$. Tout $x$ s'écrit alors d'une seule façon $x = x_F + x_G$, avec $x_F \in F$ et $x_G \in G$.

:::definition
• La **projection** sur $F$ parallèlement à $G$ est $p : x \mapsto x_F$.
• La **symétrie** par rapport à $F$ parallèlement à $G$ est $s : x \mapsto x_F - x_G$.
• L'**homothétie** de rapport $\lambda$ est $x \mapsto \lambda x$.
:::

<svg class="geo-svg-figure" viewBox="0 0 340 250" width="340" height="250" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux droites F et G. Le vecteur x se projette en p(x) sur F, parallèlement à G. Son symétrique s(x) est de l’autre côté de F, à la même distance de p(x), sur la parallèle à G." xmlns="http://www.w3.org/2000/svg"><defs><marker id="appb-t" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-main, #0f172a)"/></marker><marker id="appb-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="appb-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><line x1="5.7" y1="159.1" x2="334.3" y2="159.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="11.3" y1="227.3" x2="116.2" y2="17" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><line x1="240.8" y1="85.2" x2="167.2" y2="233" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="45.3" y1="159.1" x2="240.8" y2="85.2" stroke="var(--text-main, #0f172a)" stroke-width="2.4" marker-end="url(#appb-t)"/><line x1="45.3" y1="159.1" x2="204" y2="159.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="3" marker-end="url(#appb-b)"/><line x1="45.3" y1="159.1" x2="167.2" y2="233" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" marker-end="url(#appb-r)"/><circle cx="45.3" cy="159.1" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="248.8" y="87.2" fill="var(--text-main, #0f172a)">x</text><text x="214" y="177.1" fill="var(--fig-bleu, #2563eb)">p(x)</text><text x="175.2" y="241" fill="var(--fig-rouge, #dc2626)">s(x)</text><text x="323" y="149.1" fill="var(--fig-bleu, #2563eb)">F</text><text x="121.3" y="19.9" fill="var(--fig-vert, #047857)">G</text></g></svg>

:::propriete
• $\text{Im}(p) = F$, $\ \text{Ker}(p) = G$ et $p \circ p = p$.
• $s = 2p - \text{Id}_E$ et $s \circ s = \text{Id}_E$.
:::

:::exemple
Sur $\mathbb{R}^2$, $p(x, y) = (x + y, 0)$ est la projection sur $F = \text{Vect}\big((1, 0)\big)$ parallèlement à $G = \text{Vect}\big((1, -1)\big)$. En effet, $(x, y) = (x + y, 0) + (-y, y)$. La symétrie associée est $s(x, y) = (x + 2y, -y)$.
:::

On sait maintenant reconnaître ces applications à une simple relation.

:::theoreme Reconnaître un projecteur ou une symétrie
Soit $f \in \mathcal{L}(E)$.
• Si $f \circ f = f$, alors $E = \text{Ker}(f) \oplus \text{Im}(f)$ et $f$ est la projection sur $\text{Im}(f)$ parallèlement à $\text{Ker}(f)$. On dit que $f$ est un **projecteur**.
• Si $f \circ f = \text{Id}_E$, alors $f$ est la symétrie par rapport à $\text{Ker}(f - \text{Id}_E)$ parallèlement à $\text{Ker}(f + \text{Id}_E)$.
:::

:::demonstration pour le projecteur
1. **Somme.** Pour $x \in E$, on écrit $x = f(x) + (x - f(x))$. Le premier terme est dans $\text{Im}(f)$. Le second est dans $\text{Ker}(f)$, car $f(x - f(x)) = f(x) - f(f(x)) = 0_E$.
2. **Somme directe.** Si $y \in \text{Ker}(f) \cap \text{Im}(f)$, alors $y = f(z)$. Donc $y = f(z) = f(f(z)) = f(y) = 0_E$.
3. **Conclusion.** La composante de $x$ sur $\text{Im}(f)$ est $f(x)$ : $f$ est bien la projection annoncée.
:::

:::demonstration pour la symétrie
1. On pose $p = \frac{1}{2}(f + \text{Id}_E)$. Alors $p^2 = \frac{1}{4}(f^2 + 2f + \text{Id}_E) = \frac{1}{2}(f + \text{Id}_E) = p$ : c'est un projecteur.
2. Donc $f = 2p - \text{Id}_E$ est la symétrie par rapport à $\text{Im}(p)$ parallèlement à $\text{Ker}(p)$.
3. $p(x) = 0_E$ équivaut à $f(x) = -x$, donc $\text{Ker}(p) = \text{Ker}(f + \text{Id}_E)$.
4. Pour un projecteur, $x \in \text{Im}(p)$ équivaut à $p(x) = x$, c'est-à-dire $f(x) = x$. Donc $\text{Im}(p) = \text{Ker}(f - \text{Id}_E)$.
:::

:::propriete Matrices dans une base adaptée
Dans une base formée d'une base de $F$ (de dimension $r$) suivie d'une base de $G$, $p$ et $s$ ont pour matrices
$$\begin{pmatrix} I_r & 0 \\ 0 & 0 \end{pmatrix} \quad \text{et} \quad \begin{pmatrix} I_r & 0 \\ 0 & -I_{n-r} \end{pmatrix}.$$
Donc $\text{tr}(p) = \text{rg}(p) = r$ et $\text{tr}(s) = 2r - n$. De plus, $\det(s) = (-1)^{n-r}$.
:::`
      },
      {
        title: r`8. Compléments : hyperplans et endomorphismes nilpotents`,
        content: r`:::definition
• Une **forme linéaire** est une application linéaire de $E$ dans $\mathbb{K}$.
• Un **hyperplan** est le noyau d'une forme linéaire non nulle.
:::

:::propriete
En dimension $n$, les hyperplans sont exactement les sous-espaces de dimension $n - 1$. Dans $\mathbb{K}^n$, ils ont une équation $a_1x_1 + \dots + a_nx_n = 0$, où les $a_i$ ne sont pas tous nuls.
:::

:::demonstration
1. Si $\varphi$ est une forme linéaire non nulle, son image est $\mathbb{K}$, donc $\text{rg}(\varphi) = 1$. Le théorème du rang donne $\dim \text{Ker}(\varphi) = n - 1$.
2. Réciproquement, soit $H$ de dimension $n - 1$. On complète une base de $H$ par un vecteur $e_n$. La forme qui à $x$ associe sa coordonnée sur $e_n$ a pour noyau $H$.
:::

:::exemple
Dans $\mathbb{R}^3$, les hyperplans sont les plans passant par l'origine. Dans $\mathbb{R}^2$, ce sont les droites passant par l'origine.
:::

:::definition Endomorphisme nilpotent
$u \in \mathcal{L}(E)$ est **nilpotent** s'il existe $p \ge 1$ tel que $u^p = u \circ \dots \circ u = 0$. En dimension finie, cela revient à dire que sa matrice est nilpotente.
:::

:::exemple
La dérivation $D$ sur $\mathbb{R}_2[X]$ est nilpotente : en dérivant trois fois un polynôme de degré au plus $2$, on obtient $0$. Donc $D^3 = 0$.
:::

:::propriete
On suppose $\dim E = n$, $u^n = 0$ et $u^{n-1}(x_0) \neq 0_E$. Alors $\big(x_0, u(x_0), \dots, u^{n-1}(x_0)\big)$ est une base de $E$.
:::

:::demonstration
1. Par l'absurde, supposons $\displaystyle\sum_{k=0}^{n-1} \lambda_ku^k(x_0) = 0_E$ avec des $\lambda_k$ non tous nuls. Soit $j$ le plus petit indice tel que $\lambda_j \neq 0$.
2. On applique $u^{n-1-j}$. Les termes d'indice $k > j$ disparaissent, car l'exposant $n - 1 - j + k$ est au moins égal à $n$.
3. Il reste $\lambda_ju^{n-1}(x_0) = 0_E$, donc $\lambda_j = 0$ : contradiction.
4. La famille est libre et compte $n = \dim E$ vecteurs : c'est une base.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer le noyau et l\'image',
        example: r`Soit $f$ l'endomorphisme de $\mathbb{R}^3$ de matrice $A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & 3 \\ 1 & 2 & 2 \end{pmatrix}$ dans la base canonique. Donner une base de $\text{Ker}(f)$ et une base de $\text{Im}(f)$.`,
        steps: [
          r`**Échelonner $A$.** $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - L_1$ donnent deux fois $(0,\ 0,\ 1)$. Puis $L_3 \leftarrow L_3 - L_2$ donne $\begin{pmatrix} 1 & 2 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$.`,
          r`**Noyau : résoudre $AX = 0$.** $z = 0$, puis $x = -2y$. Donc $\text{Ker}(f) = \text{Vect}\big((-2, 1, 0)\big)$, de dimension $1$ : $f$ n'est pas injective.`,
          r`**Image : garder les colonnes à pivot, dans la matrice de départ.** Les pivots sont dans les colonnes $1$ et $3$. Donc $\text{Im}(f) = \text{Vect}\big((1, 2, 1), (1, 3, 2)\big)$, de dimension $2$.`,
          r`**Contrôle.** Théorème du rang : $1 + 2 = 3 = \dim \mathbb{R}^3$.`
        ]
      },
      {
        title: 'Méthode : Calculer la matrice d\'un endomorphisme dans une nouvelle base',
        example: r`Soit $f$ de matrice $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ dans la base canonique. Calculer sa matrice dans la base $v_1 = (1, 1)$, $v_2 = (1, -1)$, puis $A^n$.`,
        steps: [
          r`**Matrice de passage.** On écrit $v_1$ et $v_2$ en colonnes : $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$, puis $P^{-1} = \dfrac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$.`,
          r`**Formule.** $AP = \begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix}$, puis $A' = P^{-1}AP = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$.`,
          r`**Interprétation.** Les colonnes de $A'$ disent que $f(v_1) = 3v_1$ et $f(v_2) = v_2$. On le vérifie directement.`,
          r`**Puissances.** $A = PA'P^{-1}$, donc $A^n = P\begin{pmatrix} 3^n & 0 \\ 0 & 1 \end{pmatrix}P^{-1} = \dfrac{1}{2}\begin{pmatrix} 3^n + 1 & 3^n - 1 \\ 3^n - 1 & 3^n + 1 \end{pmatrix}$.`,
          r`**Contrôle.** Pour $n = 1$, on retrouve $A$.`
        ]
      },
      {
        title: 'Méthode : Écrire la matrice d\'une projection ou d\'une symétrie',
        example: r`Dans $\mathbb{R}^3$, écrire la matrice de la projection $p$ sur $F : x + y + z = 0$ parallèlement à $G = \text{Vect}\big((1, 1, 1)\big)$, puis celle de la symétrie $s$ associée.`,
        steps: [
          r`**Décomposer un vecteur.** Pour $v = (x, y, z)$, on cherche $t$ tel que $v - t(1, 1, 1) \in F$ : $x + y + z - 3t = 0$, donc $t = \dfrac{x + y + z}{3}$.`,
          r`**Projeter.** $p(v) = v - t(1, 1, 1)$. La première coordonnée est $x - t = \dfrac{2x - y - z}{3}$, et de même pour les autres.`,
          r`**Matrice de $p$.** $\dfrac{1}{3}\begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}$.`,
          r`**Matrice de $s$.** $s = 2p - \text{Id}$ : $\dfrac{1}{3}\begin{pmatrix} 1 & -2 & -2 \\ -2 & 1 & -2 \\ -2 & -2 & 1 \end{pmatrix}$.`,
          r`**Contrôle.** $\text{tr}(p) = 2 = \dim F$. Et $s(1, 1, 1) = (-1, -1, -1)$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître un projecteur et ses éléments',
        example: r`Décrire l'endomorphisme $f$ de $\mathbb{R}^2$ de matrice $A = \begin{pmatrix} -1 & 2 \\ -1 & 2 \end{pmatrix}$.`,
        steps: [
          r`**Calculer $A^2$.** $A^2 = \begin{pmatrix} 1 - 2 & -2 + 4 \\ 1 - 2 & -2 + 4 \end{pmatrix} = A$. Donc $f$ est un projecteur. (Si l'on trouvait $A^2 = I_2$, ce serait une symétrie.)`,
          r`**Image.** Les deux colonnes sont colinéaires à $(1, 1)$ : $\text{Im}(f) = \text{Vect}\big((1, 1)\big)$.`,
          r`**Noyau.** $-x + 2y = 0$ : $\text{Ker}(f) = \text{Vect}\big((2, 1)\big)$.`,
          r`**Conclusion.** $f$ est la projection sur $\text{Vect}\big((1, 1)\big)$ parallèlement à $\text{Vect}\big((2, 1)\big)$. Contrôle : $\text{tr}(A) = 1 = \text{rg}(f)$.`
        ]
      },
      {
        title: 'Méthode : Trouver l\'équation d\'un hyperplan',
        example: r`Trouver une équation du plan $H = \text{Vect}\big((1, 1, 0), (0, 1, 1)\big)$ de $\mathbb{R}^3$.`,
        steps: [
          r`**Forme de l'équation.** On cherche $ax + by + cz = 0$, avec $a, b, c$ non tous nuls.`,
          r`**Écrire que les deux vecteurs la vérifient.** $a + b = 0$ et $b + c = 0$, donc $a = c = -b$.`,
          r`**Conclusion.** Avec $b = -1$ : $x - y + z = 0$. C'est un plan, donc de dimension $2$, qui contient $H$ : c'est $H$.`,
          r`**Contrôle.** $(1, 1, 0)$ : $1 - 1 + 0 = 0$. $(0, 1, 1)$ : $0 - 1 + 1 = 0$.`
        ]
      }
    ],
    traps: [
      r`Dans le théorème du rang, c'est la dimension de l'espace de **départ** qui apparaît, pas celle de l'arrivée.`,
      r`« Injective équivaut à surjective » exige que les deux dimensions soient finies et **égales**.`,
      r`Le théorème du rang ne dit pas que $\text{Ker}(f)$ et $\text{Im}(f)$ sont supplémentaires. C'est vrai pour un projecteur, faux en général.`,
      r`Pour l'image, on garde les colonnes à pivot de la matrice **de départ**, pas celles de la matrice échelonnée.`,
      r`La matrice de passage exprime la nouvelle base dans l'ancienne, et $X = PX'$ donne les anciennes coordonnées.`,
      r`Parler de « la matrice de $f$ » n'a de sens que si les bases sont précisées.`,
      r`Une projection dépend de $F$ **et** de $G$. Projeter sur le même axe dans deux directions donne deux applications différentes.`
    ],
    recap: [
      r`$f$ linéaire : $f(\lambda u + \mu v) = \lambda f(u) + \mu f(v)$. En particulier, $f(0_E) = 0_F$.`,
      r`$f$ injective $\iff \text{Ker}(f) = \{0_E\}$ ; $f$ surjective $\iff \text{Im}(f) = F$.`,
      r`$\text{Im}(f)$ est engendrée par les images des vecteurs d'une base.`,
      r`Théorème du rang : $\dim E = \dim \text{Ker}(f) + \text{rg}(f)$.`,
      r`Colonne $j$ de la matrice : coordonnées de $f(e_j)$. Composer, c'est multiplier les matrices.`,
      r`$X = PX'$ et $A' = P^{-1}AP$.`,
      r`$p \circ p = p$ : projection sur $\text{Im}(p)$ parallèlement à $\text{Ker}(p)$. $s \circ s = \text{Id}_E$ : symétrie, $s = 2p - \text{Id}_E$.`,
      r`Hyperplan : noyau d'une forme linéaire non nulle, de dimension $n - 1$.`
    ],
    flashcards: [
      { q: r`Définir $\text{Ker}(f)$ et $\text{Im}(f)$ pour $f \in \mathcal{L}(E, F)$.`, a: r`$\text{Ker}(f) = \{x \in E \mid f(x) = 0_F\}$, sous-espace de $E$, et $\text{Im}(f) = \{f(x) \mid x \in E\}$, sous-espace de $F$.` },
      { q: r`Énoncer le théorème du rang.`, a: r`Si $\dim E$ est finie et $f \in \mathcal{L}(E, F)$ : $\dim E = \dim \text{Ker}(f) + \text{rg}(f)$.` },
      { q: r`Quel critère d'injectivité est propre aux applications linéaires ?`, a: r`$f$ est injective si et seulement si $\text{Ker}(f) = \{0_E\}$.` },
      { q: r`Que contient la $j$-ième colonne de la matrice de $f$ ?`, a: r`Les coordonnées de $f(e_j)$ dans la base de l'espace d'arrivée.` },
      { q: r`Quelle est la formule de changement de base pour un endomorphisme ?`, a: r`$A' = P^{-1}AP$, où les colonnes de $P$ sont les nouveaux vecteurs en coordonnées anciennes.` },
      { q: r`Quels nombres sont communs à deux matrices semblables ?`, a: r`Le rang, la trace et le déterminant, entre autres.` },
      { q: r`Que peut-on dire d'un endomorphisme $p$ tel que $p \circ p = p$ ?`, a: r`C'est un projecteur : $E = \text{Ker}(p) \oplus \text{Im}(p)$, et $p$ projette sur $\text{Im}(p)$ parallèlement à $\text{Ker}(p)$.` },
      { q: r`Quel lien relie une symétrie $s$ et le projecteur $p$ associé ?`, a: r`$s = 2p - \text{Id}_E$, soit $p = \frac{1}{2}(s + \text{Id}_E)$.` },
      { q: r`Quelle est la dimension d'un hyperplan en dimension $n$ ?`, a: r`$n - 1$ : c'est le noyau d'une forme linéaire non nulle, de rang $1$.` }
    ]
  };
})();
