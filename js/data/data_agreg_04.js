/**
 * Agrégation, chapitre 04 : groupes et géométrie (isométries, polygones et polyèdres réguliers).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-04';

  /** Cube et ses trois sortes d'axes de rotation */
  const FIG_CUBE = '<svg class="geo-svg-figure" viewBox="0 0 262 214" width="314" height="257" style="width:100%; max-width:314px; height:auto; display:block; margin:0.6rem auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cube et trois axes de rotation : un axe passant par les centres de deux faces opposées (ordre 4), un axe passant par deux sommets opposés (ordre 3) et un axe passant par les milieux de deux arêtes opposées (ordre 2)" fill="none" stroke="currentColor" stroke-width="1.5">'
    + '<path d="M40 70 H140 V170 H40 Z M40 70 L80 30 H180 L140 70 M180 30 V130 L140 170"/>'
    + '<path d="M80 30 V130 H180 M80 130 L40 170" stroke-dasharray="4 4" stroke-width="1"/>'
    + '<path d="M110 8 V196" stroke="var(--fig-bleu, #2563eb)"/><path d="M20 190 L200 10" stroke="var(--fig-rouge, #dc2626)"/><path d="M50 10 L170 190" stroke="var(--fig-vert, #047857)"/>'
    + '<g stroke="none" fill="currentColor" font-size="13" font-family="system-ui, sans-serif"><text x="116" y="17">face, 4</text><text x="2" y="207">sommet, 3</text><text x="174" y="200">arête, 2</text></g></svg>';

  /** Pentagone régulier et hexagone régulier avec leurs axes */
  const FIG_POLY = (() => {
    const poly = (n, cx, cy, R) => {
      const P = (k, rho) => [cx + rho * Math.sin((2 * Math.PI * k) / n), cy - rho * Math.cos((2 * Math.PI * k) / n)].map((x) => x.toFixed(1)).join(' ');
      let axes = '';
      for (let k = 0; k < n; k++) axes += `M${P(k / 2, R + 10)} L${P(k / 2 + n / 2, R + 10)} `;
      let side = '';
      for (let k = 0; k < n; k++) side += `${k ? 'L' : 'M'}${P(k, R)} `;
      return `<path d="${axes}" stroke-dasharray="4 3" stroke-width="1"/><path d="${side}Z" stroke-width="2"/>`;
    };
    return '<svg class="geo-svg-figure" viewBox="0 0 280 150" width="340" height="182" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pentagone régulier et ses cinq axes de symétrie, tous du même type ; hexagone régulier et ses six axes, de deux types" fill="none" stroke="currentColor">'
      + poly(5, 70, 75, 52) + poly(6, 210, 75, 52) + '</svg>';
  })();

  const COURSE = {
    title: 'AG-04 : Groupes et géométrie : isométries, polygones et polyèdres réguliers',
    domain: 'Algèbre et géométrie',
    scope: 'both',
    intro: r`Combien de façons a-t-on de poser un cube dans sa boîte ? Vingt-quatre, et ces vingt-quatre mouvements forment un groupe qui n'est autre que $\mathfrak{S}_4$.

**La question du chapitre :** comment classer les isométries, et que dit le groupe des isométries d'une figure sur cette figure ? L'algèbre (déterminant, valeurs propres, actions) et la géométrie (axes, plans, points fixes) s'éclairent l'une l'autre.`,
    prerequis: [
      { id: 'L2-SYM', pour: r`groupe orthogonal, endomorphismes symétriques` },
      { id: 'agreg-03', pour: r`actions de groupes, groupe symétrique, formule de Burnside` },
      { id: 'agreg-01', pour: r`déterminant et orientation` }
    ],
    objectives: [
      r`Classer les isométries vectorielles et affines en dimensions 2 et 3, et reconnaître une rotation à sa matrice.`,
      r`Calculer avec le produit vectoriel et le produit mixte.`,
      r`Décomposer une isométrie en réflexions, et connaître les générateurs de $O(E)$ et de $SO(E)$.`,
      r`Utiliser les nombres complexes et les similitudes, dans le plan et dans l'espace vectoriel de dimension 3.`,
      r`Déterminer le groupe des isométries d'un polygone ou d'un polyèdre régulier, et l'exploiter pour dénombrer.`
    ],
    keyPoints: [
      {
        title: r`1. Isométries vectorielles`,
        content: r`Soit $E$ un espace euclidien de dimension $n \geq 1$.

:::theoreme Caractérisations
Pour $u \in \mathcal{L}(E)$, il est équivalent de dire :
1. $u$ conserve la norme ;
2. $u$ conserve le produit scalaire ;
3. $u$ transforme une (toute) base orthonormée en base orthonormée ;
4. la matrice $A$ de $u$ dans une base orthonormée vérifie $A^{\mathsf T}A = I_n$.
:::

:::definition
Ces endomorphismes forment le **groupe orthogonal** $O(E)$, qui est compact. $SO(E) = O(E) \cap SL(E)$ en est un sous-groupe distingué d'indice $2$.
:::

:::propriete
Soit $u \in O(E)$.
• Si $F$ est stable par $u$, alors $F^\perp$ aussi.
• Les valeurs propres réelles de $u$ sont dans $\{-1, 1\}$. Ses valeurs propres complexes sont de module $1$.
:::

:::propriete La linéarité est automatique
Une application $f : E \to E$, **non supposée linéaire**, qui conserve le produit scalaire est linéaire.
:::

:::demonstration
On développe $\|f(x + \lambda y) - f(x) - \lambda f(y)\|^2$ : on obtient une somme de produits scalaires entre images. Chacun est égal au produit scalaire correspondant sans $f$. La somme vaut donc $\|(x + \lambda y) - x - \lambda y\|^2 = 0$.
:::

:::definition Réflexions et retournements
• La **réflexion** d'hyperplan $a^\perp$ est $s_a(x) = x - 2\dfrac{\langle x, a \rangle}{\|a\|^2}a$.
• Un **retournement** (ou demi-tour) est une symétrie orthogonale par rapport à un sous-espace de dimension $n - 2$.
:::

:::propriete Deux outils constants
• Si $\|x\| = \|y\|$ avec $x \neq y$, il existe une **unique** réflexion qui échange $x$ et $y$ : celle d'hyperplan $(x - y)^\perp$.
• Pour $g \in O(E)$, $g\,s_a\,g^{-1} = s_{g(a)}$.
:::

:::exemple
Dans $\mathbb{R}^2$, $x = (5, 0)$ et $y = (3, 4)$ ont la norme $5$. On a $x - y = (2, -4)$ : la réflexion qui les échange a pour axe la droite orthogonale à $(1, -2)$, dirigée par $(2, 1)$.
:::`
      },
      {
        title: r`2. Dimension 2 : rotations, réflexions et angles`,
        content: r`:::theoreme Description de $O_2(\mathbb{R})$
• Les éléments de $SO_2(\mathbb{R})$ sont les rotations $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$.
• Les autres éléments de $O_2(\mathbb{R})$ sont les réflexions $S_\theta = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$, d'axe dirigé par $\big(\cos\frac{\theta}{2}, \sin\frac{\theta}{2}\big)$.
:::

:::propriete Règles de composition
• $SO_2(\mathbb{R})$ est commutatif, isomorphe au groupe $\mathbb{U}$ des complexes de module $1$ par $R_\theta \mapsto e^{i\theta}$, donc à $\mathbb{R}/2\pi\mathbb{Z}$. C'est ce qui permet de définir l'angle orienté de deux vecteurs.
• $S_\theta S_{\theta'} = R_{\theta - \theta'}$ : la composée $s_D \circ s_{D'}$ de deux réflexions est la rotation d'angle $2(\widehat{D', D})$.
• Si $s$ est une réflexion et $\rho$ une rotation, $s\rho s^{-1} = \rho^{-1}$. Le groupe $O_2(\mathbb{R})$ n'est donc pas commutatif.
:::

:::exemple
Les réflexions d'axes $D' : y = 0$ et $D : y = x$ sont $S_0$ et $S_{\pi/2}$. Leur composée $S_{\pi/2}S_0 = R_{\pi/2}$ est le quart de tour direct : le double de l'angle $\frac{\pi}{4}$ de $D'$ vers $D$.
:::

:::theoreme Sous-groupes finis
• Un sous-groupe fini d'ordre $n$ de $SO_2(\mathbb{R})$ est cyclique, engendré par la rotation d'angle $\frac{2\pi}{n}$.
• Un sous-groupe fini de $O_2(\mathbb{R})$ non contenu dans $SO_2(\mathbb{R})$ est un groupe diédral $D_n$, d'ordre $2n$, avec $n \geq 1$.
:::`
      },
      {
        title: r`3. Dimension 3 : axe, trace et signe de l'angle`,
        content: r`Soit $u \in O(E)$ avec $\dim E = 3$ et $u \neq \pm\mathrm{id}$.

:::theoreme Classification
• **Si $\det u = 1$** : $1$ est valeur propre, et $u$ est une **rotation** d'axe $\Delta = \ker(u - \mathrm{id})$. Son angle vérifie $\operatorname{tr} u = 1 + 2\cos\theta$.
• **Si $\det u = -1$** : $-1$ est valeur propre, et $-u$ est une rotation. Alors $u$ est la composée, dans un ordre quelconque, d'une rotation d'axe $\Delta$ et de la réflexion de plan $\Delta^\perp$, où $\Delta \subset \ker(u + \mathrm{id})$. On a $\operatorname{tr} u = -1 + 2\cos\theta$.
:::

Quand $\det u = -1$, $u$ est une réflexion si et seulement si $\operatorname{tr} u = 1$.

:::attention La trace ne donne pas le signe de l'angle
Elle ne donne que $\cos\theta$. On oriente l'axe par un vecteur $a$. Pour $x \notin \Delta$, $\sin\theta$ est du signe de $\det(x, u(x), a)$. Changer $a$ en $-a$ change $\theta$ en $-\theta$.
:::

:::exemple
La permutation circulaire $e_1 \mapsto e_2 \mapsto e_3 \mapsto e_1$ a pour matrice $A = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$, de déterminant $1$ et de trace $0$. C'est une rotation d'axe dirigé par $a = (1, 1, 1)$, avec $\cos\theta = -\frac{1}{2}$. Comme $\det(e_1, e_2, a) = 1 > 0$, $\theta = \frac{2\pi}{3}$.
:::

:::propriete Conjugaison et commutation
• Soit $\rho$ la rotation d'axe orienté par $a$ et d'angle $\theta$, et $g \in O(E)$. Alors $g\rho g^{-1}$ est la rotation d'axe orienté par $g(a)$, d'angle $\theta$ si $\det g = 1$, d'angle $-\theta$ si $\det g = -1$.
• Deux rotations sont conjuguées dans $SO(3)$ si et seulement si elles ont le même angle non orienté.
• Deux rotations différentes de l'identité commutent si et seulement si elles ont le même axe, ou si ce sont deux demi-tours d'axes orthogonaux.
:::

$SO(3)$ est un groupe **simple** et connexe par arcs (développement 4).

:::question Une matrice orthogonale $3 \times 3$ de déterminant $1$ a pour trace $-1$. Que fait-elle ?
$1 + 2\cos\theta = -1$ donne $\cos\theta = -1$ : c'est un demi-tour. L'angle $\pi$ est le seul, avec $0$, pour lequel il n'y a pas de signe à déterminer.
:::`
      },
      {
        title: r`4. Produit mixte et produit vectoriel`,
        content: r`Ici, $E$ est un espace euclidien **orienté** de dimension $3$.

:::idee
On cherche un vecteur orthogonal à deux vecteurs donnés, dont la longueur mesure l'aire qu'ils forment. Le déterminant le fournit sans aucun choix de base.
:::

:::definition
• Le **produit mixte** $[u, v, w]$ est le déterminant de $(u, v, w)$ dans une base orthonormée directe quelconque.
• À $u$ et $v$ fixés, $w \mapsto [u, v, w]$ est une forme linéaire. Le **produit vectoriel** $u \wedge v$ est l'unique vecteur tel que $[u, v, w] = \langle u \wedge v, w \rangle$ pour tout $w$.
:::

:::propriete Calcul et géométrie
Dans une base orthonormée directe,
$$\begin{pmatrix} x \\ y \\ z \end{pmatrix} \wedge \begin{pmatrix} x' \\ y' \\ z' \end{pmatrix} = \begin{pmatrix} yz' - zy' \\ zx' - xz' \\ xy' - yx' \end{pmatrix}.$$
• L'application $(u, v) \mapsto u \wedge v$ est bilinéaire et antisymétrique.
• $u \wedge v$ est orthogonal à $u$ et à $v$. Il est nul si et seulement si $(u, v)$ est liée. Sinon, $(u, v, u \wedge v)$ est une base directe.
• $\|u \wedge v\| = \|u\|\,\|v\|\,|\sin(\widehat{u, v})|$ est l'aire du parallélogramme construit sur $u$ et $v$.
• $|[u, v, w]|$ est le volume du parallélépipède construit sur $u$, $v$ et $w$.
:::

:::exemple
Pour $u = (1, 2, 0)$ et $v = (0, 1, 1)$ : $u \wedge v = (2, -1, 1)$. Contrôle : $\langle u \wedge v, u \rangle = 2 - 2 = 0$ et $\langle u \wedge v, v \rangle = -1 + 1 = 0$. L'aire du parallélogramme est $\sqrt{6}$.
:::

:::propriete Deux identités
• **Double produit vectoriel** : $u \wedge (v \wedge w) = \langle u, w \rangle v - \langle u, v \rangle w$.
• **Identité de Lagrange** : $\|u \wedge v\|^2 + \langle u, v \rangle^2 = \|u\|^2\|v\|^2$.
:::

:::contre-exemple Le produit vectoriel n'est pas associatif
$(e_1 \wedge e_1) \wedge e_2 = 0$, alors que $e_1 \wedge (e_1 \wedge e_2) = e_1 \wedge e_3 = -e_2$.
:::

**À quoi cela sert.**

• **Isométries.** Pour $g \in O(E)$, $g(u) \wedge g(v) = \det(g)\,g(u \wedge v)$.
• **Rotations.** La rotation d'axe orienté par le vecteur unitaire $a$ et d'angle $\theta$ est
$$x \mapsto \cos\theta\,x + (1 - \cos\theta)\langle x, a \rangle a + \sin\theta\,a \wedge x.$$
• **Endomorphismes antisymétriques.** Ce sont exactement les applications $x \mapsto a \wedge x$, avec $a \in E$.
• **Distance.** Du point $M$ à la droite passant par $A$ et dirigée par $u$ : $d = \dfrac{\|\overrightarrow{AM} \wedge u\|}{\|u\|}$.`
      },
      {
        title: r`5. Réduction et générateurs du groupe orthogonal`,
        content: r`:::theoreme Réduction
Pour tout $u \in O(E)$, il existe une base orthonormée dans laquelle la matrice de $u$ est diagonale par blocs, de blocs $I_p$, $-I_q$ et $R_{\theta_1}, \dots, R_{\theta_s}$, avec $\theta_i \notin \pi\mathbb{Z}$.
:::

:::theoreme Générateurs
• Tout $u \in O(E)$ est composé de $\operatorname{rg}(u - \mathrm{id})$ réflexions, et ce nombre est **minimal**.
• Pour $n \geq 3$, les **retournements** engendrent $SO(E)$.
:::

:::demonstration de la minimalité
Si $u = s_{a_1} \cdots s_{a_k}$, tout vecteur de $\bigcap_i a_i^\perp$ est fixe. Cette intersection est de dimension au moins $n - k$. Donc $\dim \ker(u - \mathrm{id}) \geq n - k$, c'est-à-dire $k \geq \operatorname{rg}(u - \mathrm{id})$.
:::

En particulier, $n$ réflexions suffisent toujours, et $-\mathrm{id}$ en exige exactement $n$.

:::exemple
Dans l'espace, une rotation d'angle non nul vérifie $\operatorname{rg}(u - \mathrm{id}) = 2$ : elle est composée de deux réflexions, dont les plans contiennent l'axe.
:::

:::contre-exemple Pour $n = 2$
Le seul retournement du plan est $-\mathrm{id}$ : il n'engendre pas $SO_2(\mathbb{R})$.
:::

:::corollaire Topologie
$SO(E)$ est connexe par arcs : on groupe les $-1$, en nombre pair, en blocs $R_\pi$, puis on ramène continûment tous les angles à $0$. $O(E)$ a deux composantes connexes.
:::`
      },
      {
        title: r`6. Isométries affines`,
        content: r`Soit $\mathcal{E}$ un espace affine euclidien de direction $E$, de dimension $n$.

:::definition
Une **isométrie** est une application $f : \mathcal{E} \to \mathcal{E}$ qui conserve les distances. Elle est **automatiquement** affine et bijective (développement 1), et sa partie linéaire $\vec f$ appartient à $O(E)$.

C'est un **déplacement** si $\det \vec f = 1$, un **antidéplacement** sinon.
:::

:::propriete
$f \mapsto \vec f$ est un morphisme surjectif de $\operatorname{Is}(\mathcal{E})$ sur $O(E)$. Son noyau est le groupe des translations, qui est donc distingué : $f \circ t_v \circ f^{-1} = t_{\vec f(v)}$.
:::

:::propriete Points fixes
• Si $1$ n'est pas valeur propre de $\vec f$, $f$ a un unique point fixe.
• En général, l'ensemble des points fixes est vide, ou est un sous-espace affine de direction $\ker(\vec f - \mathrm{id})$.
• Un groupe fini d'isométries a un point fixe commun : l'isobarycentre d'une orbite. Il s'identifie donc à un sous-groupe fini de $O(E)$.
:::

:::theoreme Décomposition canonique
Il existe un unique couple $(g, v)$ tel que $f = t_v \circ g$, où $g$ est une isométrie ayant au moins un point fixe et $v \in \ker(\vec f - \mathrm{id})$. De plus, $t_v$ et $g$ commutent.
:::

:::methode Trouver $v$
Elle repose sur la somme directe orthogonale $E = \ker(\vec f - \mathrm{id}) \oplus \operatorname{Im}(\vec f - \mathrm{id})$. Le vecteur $v$ est le projeté orthogonal de $\overrightarrow{Mf(M)}$ sur $\ker(\vec f - \mathrm{id})$, pour n'importe quel point $M$.
:::

:::exemple
Dans le plan, $f(x, y) = (x + 3, -y + 2)$. Ici $\ker(\vec f - \mathrm{id})$ est l'axe des abscisses. Avec $M = (0, 0)$, $\overrightarrow{Mf(M)} = (3, 2)$, donc $v = (3, 0)$. Et $g(x, y) = (x, 2 - y)$ est la réflexion d'axe $y = 1$ : $f$ est une symétrie glissée.
:::`
      },
      {
        title: r`7. Classification dans le plan et dans l'espace`,
        content: r`**Dans le plan** (dernière colonne : nombre minimal de réflexions) :

| Isométrie | Type | Points fixes | Réflexions |
| --- | --- | --- | --- |
| Identité | déplacement | le plan | $0$ |
| Rotation d'angle non nul | déplacement | un point | $2$ |
| Translation de vecteur non nul | déplacement | aucun | $2$ |
| Réflexion | antidéplacement | une droite | $1$ |
| Symétrie glissée de vecteur non nul | antidéplacement | aucun | $3$ |

**Dans l'espace**, avec le nombre minimal de réflexions entre parenthèses :

| Partie linéaire | Avec point fixe | Sans point fixe |
| --- | --- | --- |
| identité | identité ($0$) | translation ($2$) |
| rotation d'angle non nul | rotation ($2$) | vissage ($4$) |
| réflexion | réflexion ($1$) | réflexion glissée ($3$) |
| $-\rho$, sauf réflexion | antirotation ($3$) | impossible |

Le vecteur d'un vissage est non nul et dirige l'axe. Celui d'une réflexion glissée est non nul et parallèle au plan.

:::question Pourquoi une antirotation a-t-elle toujours un point fixe ?
Sa partie linéaire est $-\rho$, où $\rho$ est une rotation. Elle n'admet la valeur propre $1$ que si $\rho$ admet $-1$, c'est-à-dire si $\rho$ est un demi-tour. Or, dans ce cas, $-\rho$ est une réflexion. Hors de ce cas, $1$ n'est pas valeur propre, et il y a un unique point fixe.
:::

:::propriete Composées utiles
• Deux réflexions d'hyperplans parallèles donnent une translation, de vecteur double de celui qui mène du premier hyperplan au second.
• Dans l'espace, deux demi-tours d'axes $D$ puis $D'$ non coplanaires donnent un vissage. Son axe est la perpendiculaire commune, et son vecteur est le double de celui qui mène de $D$ à $D'$ le long de cette perpendiculaire.
• Les demi-tours engendrent les déplacements de l'espace.
:::

:::exemple
Les réflexions d'axes $x = 0$, puis $x = 3$, envoient $x$ sur $-x$, puis sur $6 - (-x) = x + 6$ : c'est la translation de vecteur $(6, 0)$.
:::`
      },
      {
        title: r`8. Similitudes vectorielles et similitudes du plan`,
        content: r`:::definition Similitude vectorielle
Un endomorphisme $u$ d'un espace euclidien $E$ est une **similitude** de rapport $k > 0$ si $\|u(x)\| = k\|x\|$ pour tout $x$. Cela revient à dire que $u = k\,r$ avec $r \in O(E)$ : c'est la composée d'une homothétie et d'une isométrie, qui commutent.
:::

:::propriete Reconnaître une similitude
Un endomorphisme $u$ non nul est une similitude si et seulement s'il conserve l'orthogonalité. En base orthonormée, cela s'écrit $A^{\mathsf T}A = k^2I_n$.
:::

:::propriete En dimension 3
Si $u$ est de rapport $k$, alors $\det u = \pm k^3$.
• Si $\det u > 0$ (similitude **directe**), $u$ est la composée de l'homothétie de rapport $k$ et d'une rotation.
• Si $\det u < 0$, $-u$ est directe : $u$ est la composée de l'homothétie de rapport $-k$ et d'une rotation.
:::

:::exemple
$A = \begin{pmatrix} 2 & -1 & 2 \\ 2 & 2 & -1 \\ -1 & 2 & 2 \end{pmatrix}$ vérifie $A^{\mathsf T}A = 9I_3$ et $\det A = 27$. C'est la composée de l'homothétie de rapport $3$ et de la rotation d'angle $\frac{\pi}{3}$ autour de l'axe orienté par $(1, 1, 1)$ (première méthode).
:::

**Dans le plan**, on identifie le plan orienté à $\mathbb{C}$, avec $a \in \mathbb{C}^*$.

| Similitude | Écriture | Rapport | Centre |
|:---|:---:|:---:|:---|
| directe | $z \mapsto az + b$ | $\lvert a \rvert$, angle $\arg a$ | si $a \neq 1$ : $\dfrac{b}{1 - a}$ |
| indirecte | $z \mapsto a\bar z + b$ | $\lvert a \rvert$ | si $\lvert a \rvert \neq 1$ : $\dfrac{a\bar b + b}{1 - \lvert a \rvert^2}$ |

Si $|a| = 1$, une similitude indirecte est une réflexion lorsque $a\bar b + b = 0$. Sinon, c'est une symétrie glissée de vecteur $\frac{1}{2}(a\bar b + b)$.

:::propriete Groupe des similitudes
• Les similitudes directes forment un sous-groupe distingué d'indice $2$.
• Toute similitude de rapport $k \neq 1$ est composée d'une homothétie de rapport $k$ et d'une isométrie de même centre, qui commutent.
• Pour $A \neq B$ et $A' \neq B'$, il existe une unique similitude directe envoyant $A$ sur $A'$ et $B$ sur $B'$.
:::

:::propriete Traduire une propriété géométrique
• Avec $j = e^{2i\pi/3}$, un triangle $ABC$ d'affixes $a, b, c$ est équilatéral direct (ou réduit à un point) si et seulement si $a + jb + j^2c = 0$.
• Quatre points distincts sont alignés ou cocycliques si et seulement si leur birapport $\dfrac{(c - a)(d - b)}{(c - b)(d - a)}$ est réel.
:::`
      },
      {
        title: r`9. Polygones réguliers et groupes diédraux`,
        content: r`Soit $n \geq 3$ et $P_n$ un polygone régulier convexe à $n$ sommets, de centre $O$.

:::definition
Le **groupe diédral** $D_n$ est le groupe des isométries de $P_n$. Il est d'ordre $2n$ : $n$ rotations de centre $O$ et $n$ réflexions. Certains auteurs le notent $D_{2n}$ : précisez votre convention.
:::

${FIG_POLY}

:::propriete Générateurs et relations
Soit $\rho$ la rotation d'angle $\frac{2\pi}{n}$ et $s$ une des réflexions. Alors
$$D_n = \{\rho^k, \rho^ks : 0 \leq k < n\}, \qquad \rho^n = s^2 = \mathrm{id}, \qquad s\rho s^{-1} = \rho^{-1}.$$
$D_n$ est aussi engendré par deux réflexions d'axes voisins.
:::

**La parité de $n$ change la structure.**

| | $n$ impair | $n$ pair |
|:---|:---|:---|
| Axes | chacun passe par un sommet et un milieu de côté | par deux sommets, ou par deux milieux |
| Réflexions | toutes conjuguées | deux classes |
| Centre | $\{\mathrm{id}\}$ | $\{\mathrm{id}, -\mathrm{id}\}$ |
| Nombre de classes de conjugaison | $\frac{n+3}{2}$ | $\frac{n}{2} + 3$ |

:::exemple Petits cas
$D_3 \simeq \mathfrak{S}_3$, par l'action sur les sommets. $D_6 \simeq \mathfrak{S}_3 \times \mathbb{Z}/2\mathbb{Z}$ est d'ordre $12$, comme $\mathfrak{A}_4$, mais ne lui est pas isomorphe : il a un élément d'ordre $6$.
:::`
      },
      {
        title: r`10. Tétraèdre régulier et cube`,
        content: r`:::idee
Pour identifier le groupe d'un polyèdre, on le fait agir sur un petit ensemble qui le détermine : les quatre sommets du tétraèdre, les quatre grandes diagonales du cube.
:::

:::theoreme
• **Tétraèdre régulier $T$** : $\operatorname{Is}(T) \simeq \mathfrak{S}_4$ et $\operatorname{Is}^+(T) \simeq \mathfrak{A}_4$.
• **Cube $C$** : $\operatorname{Is}^+(C) \simeq \mathfrak{S}_4$ et $\operatorname{Is}(C) \simeq \mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z}$, d'ordre $48$.
:::

La démonstration est le développement 2.

:::exemple Les 12 rotations du tétraèdre
L'identité, $8$ rotations d'angle $\pm\frac{2\pi}{3}$ autour d'une hauteur, et $3$ demi-tours dont l'axe joint les milieux de deux arêtes opposées.
:::

Les trois sortes d'axes du cube, avec l'ordre de la plus petite rotation autour de chacun :

${FIG_CUBE}

| Rotations du cube | Nombre | Type sur les diagonales | Cycles sur les faces |
| --- | --- | --- | --- |
| identité | $1$ | identité | $6$ |
| axe de faces, $\pm 90^\circ$ | $6$ | $4$-cycle | $3$ |
| axe de faces, $180^\circ$ | $3$ | double transposition | $4$ |
| axe d'arêtes, $180^\circ$ | $6$ | transposition | $3$ |
| axe de sommets, $\pm 120^\circ$ | $8$ | $3$-cycle | $2$ |

:::remarque
• Dans un repère porté par les axes du cube, $\operatorname{Is}(C)$ est le groupe des matrices de permutation signées.
• L'octaèdre régulier, dont les sommets sont les centres des faces du cube, a le même groupe d'isométries.
• Les sommets du cube se répartissent en deux tétraèdres réguliers, que $\operatorname{Is}^+(C)$ conserve ou échange : on retrouve l'inclusion $\mathfrak{A}_4 \subset \mathfrak{S}_4$ et la signature.
:::`
      },
      {
        title: r`11. Sous-groupes finis de $SO(3)$ et polyèdres réguliers`,
        content: r`:::theoreme
Un sous-groupe fini de $SO(3)$ est isomorphe à l'un des groupes suivants : $\mathbb{Z}/n\mathbb{Z}$ ($n \geq 1$), $D_n$ ($n \geq 2$), $\mathfrak{A}_4$, $\mathfrak{S}_4$ ou $\mathfrak{A}_5$.

Deux sous-groupes finis isomorphes de $SO(3)$ y sont conjugués (admis).
:::

Ici, $D_n$ est réalisé par des rotations : les réflexions du plan deviennent des demi-tours d'axes contenus dans ce plan. $D_2$ est formé de l'identité et de trois demi-tours d'axes deux à deux orthogonaux.

:::theoreme Il y a au plus cinq types de polyèdres réguliers
Un polyèdre régulier convexe a des faces à $p$ côtés, et $q$ faces en chaque sommet. Alors $(p - 2)(q - 2) < 4$.
:::

:::demonstration
1. L'angle d'une face régulière à $p$ côtés est $\pi\big(1 - \frac{2}{p}\big)$.
2. En un sommet d'un polyèdre convexe, la somme des angles des faces est strictement inférieure à $2\pi$. Donc $q\big(1 - \frac{2}{p}\big) < 2$.
3. En multipliant par $p$ : $pq - 2q - 2p < 0$, c'est-à-dire $(p - 2)(q - 2) < 4$.
4. Avec $p, q \geq 3$, il reste cinq couples. Tous sont réalisés.
:::

| Polyèdre | $(p, q)$ | Sommets | Arêtes | Faces | Rotations |
| --- | --- | --- | --- | --- | --- |
| Tétraèdre | $(3, 3)$ | $4$ | $6$ | $4$ | $\mathfrak{A}_4$ |
| Cube | $(4, 3)$ | $8$ | $12$ | $6$ | $\mathfrak{S}_4$ |
| Octaèdre | $(3, 4)$ | $6$ | $12$ | $8$ | $\mathfrak{S}_4$ |
| Dodécaèdre | $(5, 3)$ | $20$ | $30$ | $12$ | $\mathfrak{A}_5$ |
| Icosaèdre | $(3, 5)$ | $12$ | $30$ | $20$ | $\mathfrak{A}_5$ |

:::exemple Un contrôle rapide
L'ordre du groupe des rotations est le double du nombre d'arêtes, car il agit simplement transitivement sur les arêtes orientées : $2 \times 12 = 24$ pour le cube, $2 \times 30 = 60$ pour l'icosaèdre.
:::

:::remarque Programme
L'interne ne cite que le tétraèdre, le cube et l'octaèdre réguliers.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Reconnaître une isométrie de l'espace donnée par sa matrice`,
        example: r`$A = \dfrac{1}{3}\begin{pmatrix} 2 & -1 & 2 \\ 2 & 2 & -1 \\ -1 & 2 & 2 \end{pmatrix}$ dans une base orthonormée directe.`,
        steps: [
          r`**1. Vérifier que $A$ est orthogonale.** Les colonnes de $3A$ ont pour norme $\sqrt{4 + 4 + 1} = 3$ et sont deux à deux orthogonales : $-2 + 4 - 2 = 0$, $4 - 2 - 2 = 0$, $-2 - 2 + 4 = 0$.`,
          r`**2. Déterminant.** Il vaut $\pm 1$ : un seul cofacteur suffit pour conclure. Si $\det A = 1$, $A = \operatorname{com}(A)$. Ici, le cofacteur $(1, 1)$ est $\frac{1}{9}(4 + 2) = \frac{2}{3} = a_{11} \neq 0$ : $\det A = 1$, et $A$ est une rotation.`,
          r`**3. Axe.** On résout $AX = X$ : la droite dirigée par $a = (1, 1, 1)$ (la somme de chaque ligne de $A$ vaut $1$).`,
          r`**4. Angle.** $\operatorname{tr} A = 2 = 1 + 2\cos\theta$, donc $\cos\theta = \frac{1}{2}$ et $\theta = \pm\frac{\pi}{3}$.`,
          r`**5. Signe.** Avec $x = e_1$, $\det(e_1, Ae_1, a) = \begin{vmatrix} 1 & \frac{2}{3} & 1 \\ 0 & \frac{2}{3} & 1 \\ 0 & -\frac{1}{3} & 1 \end{vmatrix} = \frac{2}{3} + \frac{1}{3} = 1 > 0$. Conclusion : rotation d'angle $+\frac{\pi}{3}$ autour de l'axe orienté par $(1, 1, 1)$.`
        ]
      },
      {
        title: r`Méthode : Étudier une isométrie affine sans point fixe`,
        example: r`Dans le plan complexe, $f : z \mapsto i\bar z + 2$.`,
        steps: [
          r`**1. Partie linéaire.** $z \mapsto i\bar z$ avec $|i| = 1$ : c'est une réflexion vectorielle, donc $f$ est un antidéplacement. Il reste à distinguer réflexion et symétrie glissée.`,
          r`**2. Composer $f$ avec elle-même.** $f(f(z)) = i\,\overline{(i\bar z + 2)} + 2 = i(-iz + 2) + 2 = z + 2 + 2i$. C'est une translation de vecteur non nul : $f$ n'est pas une réflexion.`,
          r`**3. Vecteur.** Si $f = t_v \circ s$ avec $t_v$ et $s$ qui commutent, alors $f \circ f = t_{2v}$. Donc $v$ a pour affixe $1 + i$.`,
          r`**4. Axe.** C'est l'ensemble des points tels que $f(z) = z + 1 + i$. Avec $z = x + iy$, $f(z) = (y + 2) + ix$, d'où $y + 2 = x + 1$ et $x = y + 1$ : la droite d'équation $y = x - 1$.`,
          r`**5. Contrôler.** Le vecteur $(1, 1)$ dirige bien cet axe. La même démarche fonctionne dans l'espace : on projette $\overrightarrow{Mf(M)}$ sur $\ker(\vec f - \mathrm{id})$.`
        ]
      },
      {
        title: r`Méthode : Composer deux rotations à l'aide de réflexions`,
        example: r`Dans le plan, $\rho_A$ et $\rho_B$ sont les rotations d'angle $\frac{\pi}{2}$ de centres $A(0)$ et $B(1)$. Déterminer $\rho_B \circ \rho_A$.`,
        steps: [
          r`**1. Faire apparaître la droite commune $(AB)$.** On écrit $\rho_A = s_{(AB)} \circ s_D$ et $\rho_B = s_{D'} \circ s_{(AB)}$, où $D$ passe par $A$ et $D'$ par $B$.`,
          r`**2. Déterminer $D$ et $D'$.** La composée $s_{\Delta'} \circ s_\Delta$ est la rotation d'angle double de $(\widehat{\Delta, \Delta'})$. Donc $(\widehat{D, (AB)}) = \frac{\pi}{4}$ et $(\widehat{(AB), D'}) = \frac{\pi}{4}$ : $D$ a pour équation $y = -x$ et $D'$ a pour équation $y = x - 1$.`,
          r`**3. Simplifier.** $\rho_B \circ \rho_A = s_{D'} \circ s_{(AB)} \circ s_{(AB)} \circ s_D = s_{D'} \circ s_D$.`,
          r`**4. Conclure.** $D$ et $D'$ sont perpendiculaires et se coupent au point d'affixe $\frac{1 - i}{2}$ : la composée est la symétrie centrale de ce centre.`,
          r`**5. Contrôler avec les complexes.** $\rho_A(z) = iz$ et $\rho_B(z) = i(z - 1) + 1$, donc $\rho_B(\rho_A(z)) = -z + 1 - i$, de point fixe $\frac{1 - i}{2}$. Si la somme des angles est un multiple de $2\pi$, on obtient une **translation**, éventuellement l'identité.`
        ]
      }
    ],
    developments: [
      {
        title: r`Toute isométrie d'un espace affine euclidien est composée d'au plus $n + 1$ réflexions`,
        lessons: agregLecons([108, 161, 191], [125, 129, 132, 326, 328]),
        statement: r`Soit $\mathcal{E}$ un espace affine euclidien de dimension $n \geq 1$ et $f : \mathcal{E} \to \mathcal{E}$ une application qui conserve les distances.
**1.** $f$ est la composée d'au plus $n + 1$ réflexions. En particulier, $f$ est affine et bijective.
**2.** Si $f$ a un point fixe, $n$ réflexions suffisent.
**3.** Application au plan : un déplacement est une translation ou une rotation ; un antidéplacement qui a un point fixe est une réflexion.`,
        proof: r`:::idee
Une réflexion bien choisie remet un point à sa place sans déranger ceux qui y sont déjà. On corrige ainsi, un par un, les $n + 1$ points d'un repère ; ensuite, il ne reste plus rien à bouger.
:::

**Étape 1 : préparation.** Si $M \neq M'$, l'ensemble des points équidistants de $M$ et de $M'$ est l'hyperplan médiateur $H$ de $[MM']$. La réflexion d'hyperplan $H$ est une application affine qui conserve les distances et échange $M$ et $M'$. Fixons un repère affine $(A_0, \dots, A_n)$ de $\mathcal{E}$, c'est-à-dire $n + 1$ points qui n'appartiennent pas à un même hyperplan.

**Lemme.** *Si une application $h : \mathcal{E} \to \mathcal{E}$ conserve les distances et fixe $A_0, \dots, A_n$, alors $h = \mathrm{id}$.*
Soit $M \in \mathcal{E}$ et $M' = h(M)$. Pour tout $i$, $A_iM' = h(A_i)h(M) = A_iM$. Si $M' \neq M$, tous les points $A_i$ appartiennent à l'hyperplan médiateur de $[MM']$, ce qui contredit le choix du repère. Donc $h(M) = M$.

**Étape 2 : corriger les points un par un (point 1).** Construisons par récurrence des applications $h_0, h_1, \dots, h_{n+1}$ telles que $h_k$ fixe $A_0, \dots, A_{k-1}$, conserve les distances et soit de la forme $h_k = \sigma_k \circ f$, où $\sigma_k$ est une composée d'au plus $k$ réflexions.
• On pose $h_0 = f$.
• Supposons $h_k$ construite, avec $k \leq n$. Si $h_k(A_k) = A_k$, on pose $h_{k+1} = h_k$. Sinon, soit $H$ l'hyperplan médiateur du segment d'extrémités $A_k$ et $h_k(A_k)$, et $s$ la réflexion d'hyperplan $H$. Pour $i < k$, $h_k(A_i) = A_i$, donc
$$A_iA_k = h_k(A_i)h_k(A_k) = A_ih_k(A_k),$$
et $A_i \in H$. Posons $h_{k+1} = s \circ h_k$. Pour $i < k$, $h_{k+1}(A_i) = s(A_i) = A_i$, et $h_{k+1}(A_k) = s(h_k(A_k)) = A_k$.

L'application $h_{n+1}$ conserve les distances et fixe $A_0, \dots, A_n$ : d'après le lemme, $h_{n+1} = \mathrm{id}$. Ainsi $s_m \circ \dots \circ s_1 \circ f = \mathrm{id}$, avec $m \leq n + 1$ réflexions. Comme $s_i^{-1} = s_i$, $f = s_1 \circ \dots \circ s_m$. Une composée d'applications affines bijectives est affine et bijective.

**Étape 3 : s'il y a un point fixe (point 2).** Soit $\Omega$ un point fixe de $f$. On choisit un repère affine tel que $A_0 = \Omega$. La première étape n'utilise alors aucune réflexion, et $m \leq n$.

**Étape 4 : le plan (point 3).** Pour $n = 2$, $f$ est composée de $m \leq 3$ réflexions, et $\det \vec f = (-1)^m$.

*Déplacements.* $m \in \{0, 2\}$. Si $m = 0$, $f = \mathrm{id}$. Sinon, $f = s_{D'} \circ s_D$.
• Si $D$ et $D'$ sont parallèles, soit $v$ le vecteur orthogonal à leur direction qui envoie $D$ sur $D'$. On vérifie que $s_{D'} = t_{2v} \circ s_D$, en comparant les images d'un point de $D$ et les parties linéaires. Donc $f = t_{2v}$ est une translation.
• Si $D$ et $D'$ se coupent en $\Omega$, $f$ fixe $\Omega$ et sa partie linéaire est dans $SO(2)$ : $f$ est une rotation de centre $\Omega$.

*Antidéplacements avec point fixe.* $m$ est impair et, d'après le point 2, on peut choisir $m \leq 2$. Donc $m = 1$ : $f$ est une réflexion. $\blacksquare$`,
        tips: [
          r`L'énoncé ne suppose pas $f$ affine : c'est l'un des intérêts de cette preuve. Le dire clairement.`,
          r`La borne $n + 1$ est atteinte : dans le plan, une symétrie glissée de vecteur non nul exige trois réflexions (deux donneraient un déplacement, une seule aurait des points fixes).`,
          r`Savoir donner le nombre minimal : $\operatorname{rg}(\vec f - \mathrm{id})$ s'il y a un point fixe, $\operatorname{rg}(\vec f - \mathrm{id}) + 2$ sinon.`
        ]
      },
      {
        title: r`Groupes d'isométries du tétraèdre régulier et du cube`,
        lessons: agregLecons([101, 104, 105, 161, 191], [102, 132, 133, 303, 329]),
        statement: r`Soit $T$ un tétraèdre régulier et $C$ un cube d'un espace affine euclidien de dimension $3$. On note $\operatorname{Is}(X)$ le groupe des isométries $f$ telles que $f(X) = X$ et $\operatorname{Is}^+(X)$ le sous-groupe des déplacements.
**1.** $\operatorname{Is}(T) \simeq \mathfrak{S}_4$ et $\operatorname{Is}^+(T) \simeq \mathfrak{A}_4$.
**2.** $\operatorname{Is}^+(C) \simeq \mathfrak{S}_4$ et $\operatorname{Is}(C) \simeq \mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z}$.
**3.** À rotation près, il y a $\frac{1}{24}(k^6 + 3k^4 + 12k^3 + 8k^2)$ coloriages des faces d'un cube avec $k$ couleurs.`,
        proof: r`:::idee
On fait agir le groupe sur un petit ensemble qui détermine toute l'isométrie : quatre sommets pour le tétraèdre, quatre grandes diagonales pour le cube. Il reste à vérifier que toutes les permutations sont obtenues.
:::

Une isométrie est affine : si elle conserve un polyèdre convexe, elle permute ses points extrémaux, c'est-à-dire ses sommets, et fixe leur isobarycentre.

**Étape 1 : le tétraèdre (point 1).** Soit $S = \{A_1, A_2, A_3, A_4\}$ l'ensemble des sommets de $T$. La restriction à $S$ donne un morphisme $\varphi : \operatorname{Is}(T) \to \mathfrak{S}(S) \simeq \mathfrak{S}_4$.

*Injectivité.* Les quatre sommets forment un repère affine : une application affine qui les fixe est l'identité.

*Surjectivité.* Soit $i \neq j$ et $s$ la réflexion par rapport au plan médiateur de $[A_iA_j]$. Elle échange $A_i$ et $A_j$. Les deux autres sommets sont équidistants de $A_i$ et $A_j$, donc appartiennent à ce plan et sont fixes. Donc $s \in \operatorname{Is}(T)$ et $\varphi(s) = (A_i\;A_j)$. Les transpositions engendrent $\mathfrak{S}(S)$ : $\varphi$ est surjectif.

*Déplacements.* Les morphismes $f \mapsto \det \vec f$ et $f \mapsto \varepsilon(\varphi(f))$ valent tous deux $-1$ sur les réflexions précédentes. Celles-ci engendrent $\operatorname{Is}(T)$, puisque leurs images engendrent $\mathfrak{S}(S)$ et que $\varphi$ est un isomorphisme. Les deux morphismes sont donc égaux, et $\varphi(\operatorname{Is}^+(T)) = \ker \varepsilon = \mathfrak{A}_4$.

**Étape 2 : le cube (point 2).** Prenons pour origine le centre $O$ de $C$ : les éléments de $\operatorname{Is}(C)$ deviennent des isométries vectorielles. Dans un repère orthonormé adapté (en prenant pour unité la demi-arête), les sommets de $C$ sont les points $(\pm 1, \pm 1, \pm 1)$, c'est-à-dire les $\pm v_i$ avec
$$v_1 = (1, 1, 1), \quad v_2 = (1, -1, -1), \quad v_3 = (-1, 1, -1), \quad v_4 = (-1, -1, 1).$$
On a $v_1 + v_2 + v_3 + v_4 = 0$ et $\langle v_i, v_j \rangle = -1$ pour $i \neq j$. Trois quelconques des $v_i$ sont linéairement indépendants, donc toute relation $\sum_i \lambda_iv_i = 0$ a tous ses coefficients égaux.

Un élément $g \in \operatorname{Is}^+(C)$ permute les sommets et conserve les paires de sommets opposés. Il permute donc les quatre grandes diagonales $\Delta_i = \mathbb{R}v_i$, d'où un morphisme $\psi : \operatorname{Is}^+(C) \to \mathfrak{S}_4$.

*Injectivité.* Soit $g \in \ker \psi$ : pour chaque $i$, $g(v_i) = \varepsilon_iv_i$ avec $\varepsilon_i = \pm 1$. En appliquant $g$ à $\sum_i v_i = 0$, on obtient $\sum_i \varepsilon_iv_i = 0$, donc les $\varepsilon_i$ sont tous égaux et $g = \pm\mathrm{id}$. **Comme $\det g = 1$** et que la dimension $3$ est impaire, $g = \mathrm{id}$.

*Surjectivité.* Soit $i \neq j$ et $s$ la réflexion de plan $(v_i - v_j)^\perp$. Comme $\|v_i\| = \|v_j\|$, elle échange $v_i$ et $v_j$. Si $l \notin \{i, j\}$, $\langle v_l, v_i - v_j \rangle = -1 + 1 = 0$, donc $s(v_l) = v_l$. Posons $h = -s$. Alors $\det h = (-1)^3 \times (-1) = 1$, et $h$ conserve l'ensemble $\{\pm v_1, \dots, \pm v_4\}$ des sommets, donc $C$. Ainsi $h \in \operatorname{Is}^+(C)$ et $\psi(h)$ est la transposition $(i\;j)$. Donc $\psi$ est surjectif.

*Groupe complet.* $-\mathrm{id}$ appartient à $\operatorname{Is}(C)$, commute avec tout élément et a pour déterminant $-1$. Tout $g \in \operatorname{Is}(C)$ s'écrit de façon unique $\pm g^+$ avec $g^+ \in \operatorname{Is}^+(C)$. Donc $\operatorname{Is}(C) \simeq \operatorname{Is}^+(C) \times \{\pm\mathrm{id}\} \simeq \mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z}$.

**Étape 3 : les coloriages (point 3).** D'après la formule de Burnside, le nombre cherché est $\frac{1}{24}\sum_g k^{c(g)}$, où $c(g)$ est le nombre de cycles de $g$ sur les six faces. Les $24$ rotations sont :
• l'identité : $c = 6$ ;
• $6$ rotations d'angle $\pm\frac{\pi}{2}$ autour d'un axe joignant les centres de deux faces opposées : $c = 1 + 1 + 1 = 3$ ;
• $3$ demi-tours de même axe : $c = 1 + 1 + 2 = 4$ ;
• $6$ demi-tours autour d'un axe joignant les milieux de deux arêtes opposées : aucune face fixe, $c = 3$ ;
• $8$ rotations d'angle $\pm\frac{2\pi}{3}$ autour d'une grande diagonale : $c = 2$.
On a bien $1 + 6 + 3 + 6 + 8 = 24$, et la somme vaut $k^6 + 3k^4 + 12k^3 + 8k^2$. $\blacksquare$`,
        tips: [
          r`Pour une leçon sur les groupes, détailler les points 1 et 2. Pour une leçon sur les actions, abréger le tétraèdre et garder le dénombrement.`,
          r`Relier types de permutations et rotations : les $h = -s$ de la preuve sont les $6$ demi-tours d'axe joignant les milieux de deux arêtes opposées.`,
          r`Vérifier la formule : $k = 1$ donne $1$, $k = 2$ donne $10$, $k = 3$ donne $57$.`
        ]
      },
      {
        title: r`Sous-groupes finis de $SO(3)$`,
        lessons: agregLecons([101, 104, 161, 191], [128, 132, 133, 303, 327]),
        statement: r`Soit $G$ un sous-groupe fini de $SO(3)$, d'ordre $N \geq 2$. Alors $G$ est cyclique, ou diédral, ou d'ordre $12$, $24$ ou $60$. De plus, si $N = 12$ dans ce dernier cas, $G \simeq \mathfrak{A}_4$ ; si $N = 24$, $G \simeq \mathfrak{S}_4$. (On admet que, si $N = 60$, $G \simeq \mathfrak{A}_5$.)`,
        proof: r`:::idee
Chaque rotation du groupe fixe deux points de la sphère. En comptant ces pôles de deux façons, on obtient une équation entre entiers qui n'a que très peu de solutions. On identifie ensuite chaque groupe par une action.
:::

Un **pôle** de $G$ est un vecteur unitaire fixé par au moins un élément de $G$ autre que l'identité. Soit $X$ l'ensemble des pôles. Chaque $g \in G \setminus \{\mathrm{id}\}$ fixe exactement deux vecteurs unitaires (opposés, sur son axe), donc $X$ est fini. Si $x$ est fixé par $g$, alors $h(x)$ est fixé par $hgh^{-1}$ : $G$ agit sur $X$.

**Étape 1 : équation des pôles.** Soit $x_1, \dots, x_k$ des représentants des orbites, et $m_i = |G_{x_i}| \geq 2$. Comptons les couples $(g, x)$ avec $g \in G \setminus \{\mathrm{id}\}$, $x \in X$ et $g(x) = x$. Il y en a $2(N-1)$.

Par ailleurs, l'orbite de $x_i$ a $\frac{N}{m_i}$ éléments, tous de stabilisateur d'ordre $m_i$. Donc $2(N-1) = \sum_i \frac{N}{m_i}(m_i - 1)$, soit
$$2 - \frac{2}{N} = \sum_{i=1}^k \Big(1 - \frac{1}{m_i}\Big). \qquad (*)$$
Le membre de gauche est dans $[1 ; 2[$, et chaque terme de droite est dans $\big[\frac{1}{2} ; 1\big[$. Donc $k = 2$ ou $k = 3$.

**Étape 2 : $k = 2$.** On obtient $\frac{1}{m_1} + \frac{1}{m_2} = \frac{2}{N}$ avec $m_i \leq N$, donc $m_1 = m_2 = N$. Les orbites sont réduites à un point : tout élément de $G$ fixe le même axe. $G$ s'identifie à un sous-groupe fini du groupe des rotations du plan orthogonal : il est cyclique.

**Étape 3 : $k = 3$.** On a $\frac{1}{m_1} + \frac{1}{m_2} + \frac{1}{m_3} = 1 + \frac{2}{N} > 1$. Rangeons $m_1 \leq m_2 \leq m_3$. Si $m_1 \geq 3$, la somme est au plus $1$ : donc $m_1 = 2$. Si $m_2 \geq 4$, elle est au plus $\frac{1}{2} + \frac{1}{4} + \frac{1}{4} = 1$ : donc $m_2 \in \{2, 3\}$.
• Si $m_2 = 2$, alors $m_3 = \frac{N}{2}$.
• Si $m_2 = 3$, alors $\frac{1}{m_3} = \frac{1}{6} + \frac{2}{N} > \frac{1}{6}$, donc $m_3 \in \{3, 4, 5\}$ et $N = 12$, $24$ ou $60$ respectivement.

**Étape 4 : type $(2, 2, n)$, avec $N = 2n$.**
*Si $n = 2$*, tous les stabilisateurs sont d'ordre $2$. Tout élément différent de l'identité est dans l'un d'eux, donc est d'ordre $2$ : $G \simeq (\mathbb{Z}/2\mathbb{Z})^2 = D_2$.
*Si $n \geq 3$*, soit $x$ un pôle de stabilisateur $H$ d'ordre $n$. $H$ est formé de rotations de même axe : il est cyclique, engendré par une rotation $\rho$. Le pôle $-x$ a le même stabilisateur, donc est dans l'orbite de $x$, seule orbite de type $n \neq 2$ ; cette orbite a $\frac{2n}{n} = 2$ éléments : c'est $\{x, -x\}$.

Soit $s \in G \setminus H$. Alors $s(x) = -x$ : $s$ est une rotation admettant la valeur propre $-1$, donc un demi-tour d'axe orthogonal à $x$, et $s\rho s^{-1} = \rho^{-1}$. Donc $G = H \cup Hs$ est le groupe diédral d'ordre $2n$.

**Étape 5 : type $(2, 3, 3)$, $N = 12$.** Soit $\Omega$ une orbite à $\frac{12}{3} = 4$ éléments. Un élément de $G$ autre que l'identité ne fixe que deux pôles : l'action de $G$ sur $\Omega$ est fidèle, et $G$ est isomorphe à un sous-groupe d'ordre $12$ de $\mathfrak{S}_4$. Un tel sous-groupe est d'indice $2$, donc distingué, et contient tous les carrés, en particulier tous les $3$-cycles ($c = (c^2)^2$). Ceux-ci engendrent $\mathfrak{A}_4$ : $G \simeq \mathfrak{A}_4$.

**Étape 6 : type $(2, 3, 4)$, $N = 24$.** L'orbite $\Omega$ des pôles de stabilisateur d'ordre $3$ a $8$ éléments. Si $x \in \Omega$, $-x$ a le même stabilisateur, donc $-x \in \Omega$. $G$ agit donc sur les quatre droites $\Delta_1, \dots, \Delta_4$ portées par $\Omega$, d'où un morphisme $G \to \mathfrak{S}_4$. Montrons qu'il est injectif ; l'égalité des ordres donnera $G \simeq \mathfrak{S}_4$.
Soit $g \neq \mathrm{id}$ laissant stables les quatre droites. Au plus une des $\Delta_i$ est l'axe de $g$. Sur chacune des autres, au nombre d'au moins trois, $g$ agit par $-1$. Donc $g$ est un demi-tour, et ces droites sont dans le plan $P$ orthogonal à son axe.

Soit $\Delta_1$ l'une d'elles et $\rho \in G$ une rotation d'ordre $3$ d'axe $\Delta_1$. Elle permute les trois autres $\Delta_i$ et n'en laisse stable aucune : une rotation d'ordre $3$ ne laisse stable que la droite qui est son axe. Elle les permute donc circulairement.

Soit $\Delta_2 \subset P$, $\Delta_2 \neq \Delta_1$. Les plans $\rho(P)$ et $\rho^2(P)$ contiennent $\Delta_1$ et sont différents de $P$, donc ils ne rencontrent $P$ que selon $\Delta_1$. Ainsi $\rho(\Delta_2)$ et $\rho^2(\Delta_2)$ ne sont pas dans $P$, et $P$ ne contient que deux des $\Delta_i$ : contradiction. $\blacksquare$`,
        tips: [
          r`En 15 minutes, on peut annoncer l'étape 6 et ne la rédiger qu'en réponse à une question. Les étapes 1 à 5 doivent être parfaitement fluides.`,
          r`Bien séparer deux résultats : la liste des **types numériques** (étape 3) et l'**identification** des groupes (étapes 4 à 6).`,
          r`Réciproque à connaître : chaque cas est réalisé, par une pyramide régulière, un prisme régulier, un tétraèdre, un cube et un icosaèdre.`
        ]
      },
      {
        title: r`Simplicité de $SO(3)$`,
        lessons: agregLecons([103, 106, 108, 161, 204], [123, 128, 327]),
        statement: r`**1.** Les demi-tours engendrent $SO(3)$ et sont tous conjugués dans $SO(3)$.
**2.** Le groupe $SO(3)$ est simple : ses seuls sous-groupes distingués sont $\{\mathrm{id}\}$ et $SO(3)$.`,
        proof: r`:::idee
Un sous-groupe distingué qui contient un demi-tour contient tout. Pour en trouver un, on forme des commutateurs : leur angle varie continûment à partir de $0$, donc prend une valeur $\frac{\pi}{m}$.
:::

Soit $E$ un espace euclidien orienté de dimension $3$. Pour une droite $D$ de $E$, on note $r_D$ le demi-tour d'axe $D$, et $s_P$ la réflexion par rapport à un plan $P$. On a $r_D = -s_{D^\perp}$.

**Étape 1 : les demi-tours engendrent $SO(E)$ (point 1).** Soit $u \in SO(E)$, $u \neq \mathrm{id}$, d'axe $\Delta$. Dans le plan $\Delta^\perp$, $u$ induit une rotation, qui est la composée de deux réflexions de ce plan. En prolongeant chacune par l'identité sur $\Delta$, on obtient $u = s_P \circ s_{P'}$, où $P$ et $P'$ sont deux plans contenant $\Delta$. Donc
$$u = (-s_P) \circ (-s_{P'}) = r_{P^\perp} \circ r_{P'^\perp}.$$
De plus, $\mathrm{id} = r_D \circ r_D$.

**Étape 2 : ils sont tous conjugués.** Pour $g \in SO(E)$, $g\,r_D\,g^{-1} = r_{g(D)}$ : c'est un élément d'ordre $2$ de $SO(E)$ qui fixe les points de $g(D)$. Comme $SO(E)$ agit transitivement sur l'ensemble des droites (on complète un vecteur unitaire de chacune en une base orthonormée directe), deux demi-tours sont conjugués.

**Conséquence : un sous-groupe distingué de $SO(E)$ qui contient un demi-tour est égal à $SO(E)$.**

**Étape 3 : fabriquer des éléments de $N$ (point 2).** Soit $N \neq \{\mathrm{id}\}$ un sous-groupe distingué de $SO(E)$ et $u \in N$, $u \neq \mathrm{id}$. Il suffit de trouver un demi-tour dans $N$. Pour $g \in SO(E)$, posons
$$c(g) = g\,u\,g^{-1}u^{-1}, \qquad \phi(g) = \operatorname{tr} c(g).$$
Comme $N$ est distingué, $gug^{-1} \in N$, donc $c(g) \in N$.

**Étape 4 : l'image de $\phi$ est un intervalle.** La fonction $\phi$ est continue sur $SO(E)$, car $g^{-1}$ est l'adjoint de $g$.

Or $SO(E)$ est connexe par arcs : dans une base orthonormée adaptée, une rotation $g$ d'angle $\theta$ s'écrit $\begin{pmatrix} 1 & 0 \\ 0 & R_\theta \end{pmatrix}$, et $t \mapsto \begin{pmatrix} 1 & 0 \\ 0 & R_{t\theta} \end{pmatrix}$ est un chemin continu de $\mathrm{id}$ à $g$. Donc $\phi(SO(E))$ est un intervalle, et il contient $\phi(\mathrm{id}) = 3$.

**Étape 5 : cet intervalle n'est pas réduit à $\{3\}$.** Une rotation d'angle $\alpha$ a pour trace $1 + 2\cos\alpha \leq 3$, avec égalité seulement pour l'identité.

Si $\phi$ était constante égale à $3$, on aurait $c(g) = \mathrm{id}$ pour tout $g$, et $u$ commuterait avec tous les demi-tours. Pour toute droite $D$, on aurait $r_{u(D)} = u\,r_D\,u^{-1} = r_D$, donc $u(D) = D$. Alors $u$ laisserait stables toutes les droites : ce serait une homothétie, donc $\pm\mathrm{id}$, et $u = \mathrm{id}$ puisque $\det u = 1$. C'est exclu.

**Étape 6 : conclusion.** Il existe donc $\alpha_0 \in\, ]0 ; \pi]$ tel que $\phi(SO(E))$ contienne $[1 + 2\cos\alpha_0 ; 3]$.

Soit $m \geq 1$ un entier tel que $\frac{\pi}{m} \leq \alpha_0$. Comme le cosinus est décroissant sur $[0 ; \pi]$, $1 + 2\cos\frac{\pi}{m}$ appartient à cet intervalle : il existe $g$ tel que $\operatorname{tr} c(g) = 1 + 2\cos\frac{\pi}{m}$. L'élément $h = c(g)$ de $N$ est une rotation d'angle $\pm\frac{\pi}{m}$, donc $h^m$ est une rotation d'angle $\pm\pi$ : un demi-tour, qui appartient à $N$. D'après la conséquence du point 1, $N = SO(E)$. $\blacksquare$`,
        tips: [
          r`L'idée à faire passer : les commutateurs d'un élément de $N$ sont dans $N$ et leur angle varie continûment à partir de $0$.`,
          r`Conséquence : tout morphisme de $SO(3)$ dans un groupe est injectif ou constant. En particulier, tout morphisme de $SO(3)$ dans un groupe abélien est constant.`,
          r`Ne pas généraliser trop vite : $SO(4)$ n'est pas simple, car $-\mathrm{id}$ appartient à son centre ; $SO(2)$ est abélien et a beaucoup de sous-groupes distingués.`
        ]
      }
    ],
    trueFalse: [
      { q: r`La composée de deux rotations du plan affine est une rotation.`, v: false, a: r`Si la somme des angles est un multiple de $2\pi$, la composée est une translation. Exemple : $z \mapsto -z$ suivie de $z \mapsto -z + 2$ donne $z \mapsto z + 2$. Dans les autres cas, c'est bien une rotation.` },
      { q: r`Si $A \in O_3(\mathbb{R})$ vérifie $\det A = -1$ et $\operatorname{tr} A = 1$, alors $A$ est la matrice d'une réflexion.`, v: true, a: r`$-A$ est une rotation de trace $-1 = 1 + 2\cos\theta$, donc $\cos\theta = -1$ : $-A$ est un demi-tour d'axe $\Delta$, et $A$ est la réflexion de plan $\Delta^\perp$.` },
      { q: r`Le groupe des isométries d'un rectangle non carré est isomorphe à $\mathbb{Z}/4\mathbb{Z}$.`, v: false, a: r`Il est formé de l'identité et de trois éléments d'ordre $2$, la symétrie centrale et deux réflexions : il est isomorphe à $(\mathbb{Z}/2\mathbb{Z})^2$.` },
      { q: r`Tout groupe fini d'isométries d'un espace affine euclidien fixe au moins un point.`, v: true, a: r`Les éléments du groupe permutent les points d'une orbite, qui est finie. Une isométrie est affine et conserve donc l'isobarycentre de cette orbite.` },
      { q: r`$D_6$ et $\mathfrak{A}_4$, tous deux d'ordre $12$, sont isomorphes.`, v: false, a: r`$D_6$ contient une rotation d'ordre $6$, alors que les éléments de $\mathfrak{A}_4$ sont d'ordre $1$, $2$ ou $3$. Autre argument : le centre de $D_6$ a deux éléments, celui de $\mathfrak{A}_4$ un seul.` },
      { q: r`Une application $f : \mathbb{R}^n \to \mathbb{R}^n$ qui conserve les distances et vérifie $f(0) = 0$ est linéaire.`, v: true, a: r`Elle conserve la norme, puis le produit scalaire, car $2\langle x, y \rangle = \|x\|^2 + \|y\|^2 - \|x - y\|^2$. En développant $\|f(x + \lambda y) - f(x) - \lambda f(y)\|^2$, on retrouve $\|(x + \lambda y) - x - \lambda y\|^2 = 0$.` },
      { q: r`Deux rotations vectorielles de l'espace, différentes de l'identité, commutent seulement si elles ont le même axe.`, v: false, a: r`Les demi-tours d'axes orthogonaux commutent : $\operatorname{diag}(1, -1, -1)$ et $\operatorname{diag}(-1, 1, -1)$ sont diagonales. C'est la seule exception.` }
    ],
    traps: [
      r`Conclure sur l'angle d'une rotation à partir de la seule trace : elle donne $\cos\theta$, pas le signe de $\theta$, et ce signe n'a de sens qu'après avoir orienté l'axe.`,
      r`Prendre $-\mathrm{id}$ pour une réflexion en dimension $3$, ou pour un antidéplacement en dimension $2$ : $\det(-\mathrm{id}) = (-1)^n$.`,
      r`Oublier les vissages et les réflexions glissées dans la classification des isométries de l'espace.`,
      r`Affirmer qu'une isométrie qui conserve une figure est déterminée par son action sur les sommets, sans dire que ceux-ci contiennent un repère affine.`,
      r`Confondre $\operatorname{Is}$ et $\operatorname{Is}^+$ : pour le cube, $48$ et $24$ éléments ; pour le tétraèdre, $24$ et $12$.`,
      r`Changer l'ordre dans un produit vectoriel : $v \wedge u = -(u \wedge v)$. Le produit vectoriel n'est pas non plus associatif.`
    ],
    juryQuestions: [
      { q: r`Pourquoi un sous-groupe fini de $SO(2)$ est-il cyclique ?`, a: r`Il est isomorphe à un sous-groupe fini $\Gamma$ de $\mathbb{C}^*$. Si $|\Gamma| = n$, tout élément vérifie $z^n = 1$, donc $\Gamma \subset \mathbb{U}_n$, et l'égalité des cardinaux donne $\Gamma = \mathbb{U}_n$.` },
      { q: r`Montrer que les demi-tours engendrent les déplacements de l'espace.`, a: r`Un déplacement est composé d'une translation et d'une rotation. Une rotation d'axe $\Delta$ est la composée de deux demi-tours d'axes orthogonaux à $\Delta$ et sécants sur $\Delta$. Une translation de vecteur $v$ est la composée de deux demi-tours d'axes parallèles, orthogonaux à $v$, translatés l'un de l'autre de $\frac{v}{2}$.` },
      { q: r`Comment une similitude permet-elle de simplifier l'étude d'un triangle $ABC$ ?`, a: r`Par transport. Si $g$ est une similitude et si un point $\Omega$ (centre de gravité, centre du cercle circonscrit, orthocentre) est défini à partir de $A, B, C$ par des conditions que $g$ conserve (équidistance, orthogonalité, barycentre), alors $g(\Omega)$ est défini de la même façon à partir de $g(A), g(B), g(C)$. On peut donc se ramener à une position commode, par exemple $A(0)$ et $B(1)$.` },
      { q: r`Pourquoi n'y a-t-il que cinq types de polyèdres réguliers convexes ?`, a: r`Avec des faces à $p$ côtés et $q$ faces par sommet, la somme des $q$ angles $\pi - \frac{2\pi}{p}$ est strictement inférieure à $2\pi$. D'où $(p-2)(q-2) < 4$ avec $p, q \geq 3$ : $(3,3)$, $(3,4)$, $(4,3)$, $(3,5)$, $(5,3)$. Cela borne le nombre de types ; l'existence demande des constructions.` },
      { q: r`Les groupes $\operatorname{Is}(T)$ et $\operatorname{Is}^+(C)$ sont tous deux isomorphes à $\mathfrak{S}_4$. Sont-ils conjugués dans le groupe des isométries ?`, a: r`Non. Après avoir choisi le même centre, $\operatorname{Is}(T)$ contient des réflexions, de déterminant $-1$, alors que $\operatorname{Is}^+(C)$ est contenu dans $SO(3)$ ; or la conjugaison conserve le déterminant. Un même groupe abstrait peut donc agir de deux façons différentes.` },
      { q: r`Que peut-on dire de la composée de deux vissages ?`, a: r`C'est un déplacement : sa partie linéaire est la composée de deux rotations vectorielles, donc une rotation ou l'identité. On obtient un vissage, une rotation, une translation ou l'identité. Pour préciser, on calcule la partie linéaire, puis on projette $\overrightarrow{Mf(M)}$ sur l'axe.` },
      { q: r`Comment une isométrie agit-elle sur un produit vectoriel ?`, a: r`Pour $g \in O(E)$, $g(u) \wedge g(v) = \det(g)\,g(u \wedge v)$. En effet, $\langle g(u) \wedge g(v), g(w) \rangle = [g(u), g(v), g(w)] = \det(g)[u, v, w] = \det(g)\langle g(u \wedge v), g(w) \rangle$ pour tout $w$, et $g$ est surjective.` }
    ],
    recap: [
      r`En dimension 3, $\det u = 1$ : rotation, avec $\operatorname{tr} u = 1 + 2\cos\theta$ ; $\sin\theta$ est du signe de $\det(x, u(x), a)$.`,
      r`$s_D \circ s_{D'}$ est la rotation d'angle $2(\widehat{D', D})$ ; $s\rho s^{-1} = \rho^{-1}$.`,
      r`$\langle u \wedge v, w \rangle = [u, v, w]$, et $\|u \wedge v\|$ est l'aire du parallélogramme construit sur $u$ et $v$.`,
      r`$u \in O(E)$ est composé de $\operatorname{rg}(u - \mathrm{id})$ réflexions, et pas de moins.`,
      r`Toute isométrie affine s'écrit $f = t_v \circ g$ avec $g$ à point fixe et $v \in \ker(\vec f - \mathrm{id})$, de façon unique.`,
      r`$D_n$ est d'ordre $2n$ ; ses réflexions sont toutes conjuguées si et seulement si $n$ est impair.`,
      r`$\operatorname{Is}^+(T) \simeq \mathfrak{A}_4$, $\operatorname{Is}^+(C) \simeq \mathfrak{S}_4$ : actions sur les sommets, sur les grandes diagonales.`,
      r`Sous-groupes finis de $SO(3)$ : cycliques, diédraux, $\mathfrak{A}_4$, $\mathfrak{S}_4$, $\mathfrak{A}_5$.`
    ],
    flashcards: [
      { q: r`Lien entre trace et angle d'une rotation de l'espace ?`, a: r`$\operatorname{tr} u = 1 + 2\cos\theta$.` },
      { q: r`Nombre minimal de réflexions pour écrire $u \in O(E)$ ?`, a: r`$\operatorname{rg}(u - \mathrm{id})$, donc au plus $\dim E$.` },
      { q: r`Composée $s_{D'} \circ s_D$ de deux réflexions du plan ?`, a: r`Droites sécantes : rotation d'angle $2(\widehat{D, D'})$ autour du point commun. Droites parallèles : translation de vecteur double de celui qui mène de $D$ à $D'$.` },
      { q: r`Décomposition canonique d'une isométrie affine ?`, a: r`$f = t_v \circ g = g \circ t_v$, où $g$ a un point fixe et $v \in \ker(\vec f - \mathrm{id})$ ; elle est unique.` },
      { q: r`Relation caractéristique du groupe diédral ?`, a: r`$s\rho s^{-1} = \rho^{-1}$, avec $\rho^n = s^2 = \mathrm{id}$. Le groupe $D_n$ est d'ordre $2n$.` },
      { q: r`Groupes d'isométries du tétraèdre régulier ?`, a: r`$\operatorname{Is}(T) \simeq \mathfrak{S}_4$ et $\operatorname{Is}^+(T) \simeq \mathfrak{A}_4$.` },
      { q: r`Groupes d'isométries du cube ?`, a: r`$\operatorname{Is}^+(C) \simeq \mathfrak{S}_4$ (action sur les grandes diagonales) et $\operatorname{Is}(C) \simeq \mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z}$.` },
      { q: r`Sous-groupes finis de $SO(3)$ ?`, a: r`Cycliques, diédraux, $\mathfrak{A}_4$, $\mathfrak{S}_4$ et $\mathfrak{A}_5$.` },
      { q: r`Centre de la similitude $z \mapsto az + b$, $a \neq 1$ ?`, a: r`Le point d'affixe $\dfrac{b}{1 - a}$.` },
      { q: r`Triangle équilatéral direct en complexes ?`, a: r`$a + jb + j^2c = 0$, avec $j = e^{2i\pi/3}$.` },
      { q: r`Définition du produit vectoriel ?`, a: r`$u \wedge v$ est l'unique vecteur tel que $\langle u \wedge v, w \rangle = [u, v, w]$ pour tout $w$, dans un espace euclidien orienté de dimension $3$.` },
      { q: r`Formule du double produit vectoriel ?`, a: r`$u \wedge (v \wedge w) = \langle u, w \rangle v - \langle u, v \rangle w$.` }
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
    X(1, 1, 'Angle et trace', 'Déterminer les éléments d\'une rotation',
      r`Soit $u$ une rotation vectorielle de l'espace, de trace $0$. Donnez la mesure en degrés de son angle non orienté, comprise entre $0$ et $180$ (saisir le nombre seul).`, '120',
      r`Écrivez la matrice de $u$ dans une base orthonormée dont le premier vecteur dirige l'axe.`,
      r`$\operatorname{tr} u = 1 + 2\cos\theta$.`,
      r`$1 + 2\cos\theta = 0$ donne $\cos\theta = -\frac{1}{2}$. L'angle compris entre $0$ et $180$ degrés est **120** degrés. C'est le cas de la permutation circulaire des vecteurs d'une base orthonormée.`),
    Q(2, 1, 'Une transformation complexe', 'Reconnaître une isométrie du plan',
      r`Dans le plan complexe, quelle est la nature de $f : z \mapsto -\bar z + 2$ ?`,
      [r`La réflexion d'axe la droite d'équation $\operatorname{Re}(z) = 1$`, r`La symétrie centrale de centre $1$`, r`Une symétrie glissée de vecteur non nul`, r`La translation de vecteur $2$`], 0,
      r`La présence de $\bar z$ indique un antidéplacement.`,
      r`Cherchez les points fixes : posez $z = x + iy$.`,
      r`Avec $z = x + iy$, $f(z) = -x + iy + 2$. Un point est fixe si et seulement si $x = 1$. L'application $f$ est un antidéplacement ayant une droite de points fixes : c'est la réflexion d'axe $\operatorname{Re}(z) = 1$.`),
    X(3, 1, 'Involutions de l\'hexagone', 'Déterminer le groupe des isométries d\'une figure',
      r`Combien d'isométries d'ordre $2$ laissent stable un hexagone régulier ?`, '7',
      r`Comptez séparément les réflexions et les rotations.`,
      r`Parmi les rotations d'angle $\frac{2k\pi}{6}$, laquelle est d'ordre $2$ ?`,
      r`Le groupe est $D_6$. Ses $6$ réflexions sont d'ordre $2$. Parmi les rotations, seule celle d'angle $\pi$ est d'ordre $2$. Total : $6 + 1 =$ **7**.`),
    X(4, 2, 'Centre d\'une similitude', 'Étudier une similitude directe',
      r`Dans le plan complexe, on considère la similitude directe $f : z \mapsto (1 + i)z + 3 - 2i$. Donnez les coordonnées de son centre, sous la forme (x;y).`, '(2;3)',
      r`Le centre est l'unique point fixe de $f$.`,
      r`Résolvez $z = (1 + i)z + 3 - 2i$, puis multipliez par $i$.`,
      r`$z = (1 + i)z + 3 - 2i$ équivaut à $-iz = 3 - 2i$, donc $z = i(3 - 2i) = 2 + 3i$. Le centre a pour coordonnées **(2;3)**.`),
    X(5, 2, 'Composer un minimum de réflexions', 'Écrire une isométrie comme composée de réflexions',
      r`Dans $\mathbb{R}^6$ euclidien, $u$ a pour matrice dans une base orthonormée la matrice diagonale par blocs de blocs $1$, $1$, $-1$, $-1$ et une rotation plane d'angle $\frac{\pi}{5}$. Quel est le nombre minimal de réflexions dont $u$ est la composée ?`, '4',
      r`Ce nombre se lit sur le sous-espace des vecteurs fixes.`,
      r`Le minimum est $\operatorname{rg}(u - \mathrm{id})$.`,
      r`Le sous-espace des vecteurs fixes est de dimension $2$, donc $\operatorname{rg}(u - \mathrm{id}) = 6 - 2 = 4$. Chaque $-1$ demande une réflexion et la rotation plane deux : $1 + 1 + 2 =$ **4**, et l'on ne peut pas faire mieux.`),
    Q(6, 2, 'Une isométrie de l\'espace', 'Classer une isométrie affine',
      r`Dans l'espace euclidien $\mathbb{R}^3$, quelle est la nature de $f : (x, y, z) \mapsto (y, z, x + 3)$ ?`,
      [r`Un vissage`, r`Une rotation`, r`Une translation`, r`Une réflexion glissée`], 0,
      r`Commencez par la partie linéaire : déterminant et vecteurs fixes.`,
      r`Projetez $\overrightarrow{Of(O)} = (0, 0, 3)$ sur l'axe de la partie linéaire.`,
      r`La partie linéaire $(x, y, z) \mapsto (y, z, x)$ est une permutation circulaire des coordonnées : une rotation d'ordre $3$ d'axe dirigé par $a = (1, 1, 1)$. On a $\langle (0, 0, 3), a \rangle = 3 \neq 0$ : le vecteur de la décomposition canonique, projeté de $(0, 0, 3)$ sur l'axe, vaut $(1, 1, 1) \neq 0$. C'est un **vissage**.`),
    X(7, 3, 'Isométries involutives du cube', 'Exploiter la structure du groupe du cube',
      r`Combien le groupe de **toutes** les isométries d'un cube contient-il d'éléments d'ordre $2$ ?`, '19',
      r`Ce groupe est isomorphe à $\mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z}$.`,
      r`Comptez les couples $(\sigma, \eta)$ dont le carré est l'élément neutre, puis retirez l'élément neutre.`,
      r`Dans $\mathfrak{S}_4$, les solutions de $\sigma^2 = \mathrm{id}$ sont l'identité, $6$ transpositions et $3$ doubles transpositions, soit $10$. Dans le produit, il y a $10 \times 2 = 20$ éléments de carré neutre, dont l'élément neutre : **19** éléments d'ordre $2$. Géométriquement : $9$ demi-tours, $9$ réflexions et la symétrie centrale.`),
    X(8, 3, 'Numéroter un dé', 'Dénombrer à rotation près',
      r`On numérote les six faces d'un cube de $1$ à $6$, chaque nombre étant utilisé une fois. Combien de dés différents obtient-on, à rotation près ?`, '30',
      r`Le groupe des rotations du cube agit sur les numérotations.`,
      r`Une rotation autre que l'identité peut-elle laisser une numérotation inchangée ?`,
      r`Il y a $6! = 720$ numérotations. Le groupe des rotations, d'ordre $24$, agit librement, car une rotation qui laisse chaque face en place est l'identité. Chaque orbite a donc $24$ éléments : $\frac{720}{24} =$ **30** dés.`),
    Q(9, 3, 'Groupes de rotations d\'ordre 8', 'Utiliser la classification des sous-groupes finis de SO(3)',
      r`Soit $G$ un sous-groupe de $SO(3)$ d'ordre $8$. À quel groupe peut-il être isomorphe ?`,
      [r`$\mathbb{Z}/8\mathbb{Z}$ ou $D_4$, et ces deux cas existent`, r`$\mathbb{Z}/8\mathbb{Z}$ uniquement`, r`$\mathbb{Z}/8\mathbb{Z}$, $D_4$ ou $(\mathbb{Z}/2\mathbb{Z})^3$`, r`N'importe quel groupe d'ordre $8$`], 0,
      r`Quels sont les ordres possibles des sous-groupes finis qui ne sont ni cycliques, ni diédraux ?`,
      r`Combien de rotations d'ordre $2$ peuvent commuter deux à deux ?`,
      r`Les sous-groupes finis de $SO(3)$ sont cycliques, diédraux, ou d'ordre $12$, $24$ ou $60$. À l'ordre $8$, il reste $\mathbb{Z}/8\mathbb{Z}$ (rotations de même axe) et $D_4$ (rotations d'un prisme droit à base carrée qui n'est pas un cube). Le groupe $(\mathbb{Z}/2\mathbb{Z})^3$ est exclu : il faudrait sept demi-tours d'axes deux à deux orthogonaux.`),
    X(10, 4, 'Composée de deux demi-tours', 'Composer des isométries de l\'espace',
      r`Dans l'espace euclidien $\mathbb{R}^3$, soit $D$ la droite passant par $(1, 0, 0)$ et dirigée par $(1, 1, 0)$, et $D'$ la droite passant par $(0, 1, 5)$ et dirigée par $(0, 1, 1)$. La composée des demi-tours d'axes $D$ et $D'$ est un vissage. Quel est le **carré** de la norme de son vecteur ?`, '12',
      r`L'axe du vissage est la perpendiculaire commune à $D$ et $D'$.`,
      r`La norme cherchée est le double de la distance entre les deux droites.`,
      r`Un vecteur directeur de la perpendiculaire commune est $n = (1, 1, 0) \wedge (0, 1, 1) = (1, -1, 1)$. Avec $A(1, 0, 0)$ et $A'(0, 1, 5)$, $\overrightarrow{AA'} = (-1, 1, 5)$ et $\langle \overrightarrow{AA'}, n \rangle = -1 - 1 + 5 = 3$. La distance entre les droites est $\frac{3}{\sqrt{3}} = \sqrt{3}$. Le vecteur du vissage a pour norme $2\sqrt{3}$, de carré **12**.`),
    X(11, 4, 'Sommets noirs et blancs', 'Appliquer la formule de Burnside en géométrie',
      r`On colorie chaque sommet d'un cube en noir ou en blanc. Combien y a-t-il de coloriages différents à rotation près ?`, '23',
      r`Comptez les cycles de chaque type de rotation sur les $8$ **sommets**, et non sur les faces.`,
      r`Rotation de $\pm 120^\circ$ autour d'une grande diagonale : deux sommets fixes et deux cycles de longueur $3$, soit $4$ cycles.`,
      r`Nombre de cycles sur les sommets : identité $8$ ; axe de faces, $\pm 90^\circ$ : $2$ ; axe de faces, $180^\circ$ : $4$ ; axe d'arêtes : $4$ ; axe de sommets : $4$. La somme vaut $2^8 + 6 \times 2^2 + 3 \times 2^4 + 6 \times 2^4 + 8 \times 2^4 = 256 + 24 + 48 + 96 + 128 = 552$, et $\frac{552}{24} =$ **23**.`),
    X(12, 4, 'Rotations de l\'icosaèdre', 'Relier géométrie et ordre des éléments',
      r`(Programme de l'externe.) Combien le groupe des rotations d'un icosaèdre régulier contient-il d'éléments d'ordre $5$ ?`, '24',
      r`Autour de quels axes ces rotations s'effectuent-elles ?`,
      r`Un icosaèdre a $12$ sommets, et cinq faces se rejoignent en chacun d'eux.`,
      r`Les axes des rotations d'ordre $5$ joignent deux sommets opposés : il y en a $\frac{12}{2} = 6$. Autour de chacun, il y a $4$ rotations d'ordre $5$. Total : $6 \times 4 =$ **24**. C'est aussi le nombre de $5$-cycles de $\mathfrak{A}_5$.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-04-ds-01', title: 'Vrai ou faux justifié : isométries et groupes', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. La composée de trois réflexions du plan dont les axes sont concourants est une réflexion.
2. Une isométrie de l'espace sans point fixe est une translation ou un vissage.
3. Si $f$ est une application affine de $\mathbb{R}^n$ dans lui-même telle que $f \circ f \circ f = \mathrm{id}$, alors $f$ a un point fixe.
4. Deux matrices de $O_2(\mathbb{R})$ ayant la même trace et le même déterminant sont conjuguées dans $O_2(\mathbb{R})$.
5. Le groupe des isométries d'un cube est isomorphe au groupe $D_{24}$ des isométries d'un polygone régulier à $24$ côtés.
6. Si $u \in O(E)$ laisse stable un sous-espace $F$, alors $u$ laisse stable $F^\perp$.`,
      solution: r`**1. Vrai.** Prenons le point commun $\Omega$ pour origine. La composée $f$ fixe $\Omega$, et sa partie linéaire est un élément de $O(2)$ de déterminant $(-1)^3 = -1$ : c'est une réflexion.

**2. Faux.** La réflexion glissée $(x, y, z) \mapsto (x + 1, y, -z)$ n'a pas de point fixe (la première coordonnée change). Sa partie linéaire est de déterminant $-1$ : ce n'est ni une translation, ni un vissage.

**3. Vrai.** Soit $M$ un point quelconque et $G$ l'isobarycentre de $M$, $f(M)$ et $f(f(M))$. Comme $f$ est affine, $f(G)$ est l'isobarycentre de $f(M)$, $f(f(M))$ et $f(f(f(M))) = M$. Donc $f(G) = G$.

**4. Vrai.** Si le déterminant vaut $1$, ce sont deux rotations $R_\theta$ et $R_{\theta'}$ telles que $\cos\theta = \cos\theta'$, donc $\theta' \equiv \pm\theta \pmod{2\pi}$. Or $SR_\theta S^{-1} = R_{-\theta}$ pour toute réflexion $S$ : elles sont conjuguées. Si le déterminant vaut $-1$, ce sont deux réflexions d'axes $D$ et $D'$. Soit $g$ une rotation telle que $g(D) = D'$ ; alors $gs_Dg^{-1} = s_{D'}$.

**5. Faux.** Les deux groupes sont d'ordre $48$, mais $D_{24}$ contient une rotation d'ordre $24$. Le groupe du cube est isomorphe à $\mathfrak{S}_4 \times \mathbb{Z}/2\mathbb{Z}$, dont les éléments sont d'ordre au plus $6$.

**6. Vrai.** Comme $u$ est injectif et $\dim F$ finie, $u(F) = F$. Soit $x \in F^\perp$ et $y \in F$. Il existe $y' \in F$ tel que $y = u(y')$, et $\langle u(x), y \rangle = \langle u(x), u(y') \rangle = \langle x, y' \rangle = 0$. Donc $u(x) \in F^\perp$.`
    },
    {
      id: 'agreg-04-ds-02', title: 'Triangles équilatéraux et théorème de Napoléon', difficulty: 3, points: 8,
      statement: r`On identifie le plan euclidien orienté à $\mathbb{C}$ et on pose $j = e^{2i\pi/3}$. Un triangle est dit **direct** si ses sommets, pris dans l'ordre donné, tournent dans le sens direct. On convient qu'un triangle dont les trois sommets sont confondus est équilatéral.

**Partie A**
1. Montrer que $1 + j + j^2 = 0$ et que $e^{i\pi/3} = -j^2$.
2. Soit $A, B, C$ trois points d'affixes $a, b, c$. Montrer que $ABC$ est équilatéral direct (ou réduit à un point) si et seulement si $a + jb + j^2c = 0$.

**Partie B**

Soit $ABC$ un triangle direct. On construit à l'extérieur de $ABC$ les triangles équilatéraux directs $CBA'$, $ACB'$ et $BAC'$. On note $P$, $Q$, $R$ leurs centres respectifs.

3. Montrer que l'affixe de $P$ est $p = \frac{1}{3}\big((1 - j)c + (1 - j^2)b\big)$, et donner de même celles de $Q$ et de $R$.
4. En déduire que le triangle $PQR$ est équilatéral direct ou réduit à un point.
5. Montrer que $PQR$ et $ABC$ ont le même centre de gravité.

**Partie C : une preuve par les groupes**

Pour un point $\Omega$, on note $\rho_\Omega$ la rotation de centre $\Omega$ et d'angle $\frac{2\pi}{3}$.

6. Sans calcul, déterminer $\rho_P(C)$, $\rho_R(B)$ et $\rho_Q(A)$. En déduire que $\rho_Q \circ \rho_R \circ \rho_P = \mathrm{id}$.
7. Soit $P, Q, R$ trois points quelconques du plan. Montrer que $\rho_Q \circ \rho_R \circ \rho_P = \mathrm{id}$ si et seulement si $PQR$ est équilatéral direct (ou réduit à un point). Conclure.`,
      solution: r`**1.** $j \neq 1$ et $j^3 = 1$, donc $1 + j + j^2 = \frac{j^3 - 1}{j - 1} = 0$. De plus $-j^2 = e^{i\pi}e^{4i\pi/3} = e^{7i\pi/3} = e^{i\pi/3}$.

**2.** $ABC$ est équilatéral direct (ou réduit à un point) si et seulement si $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\frac{\pi}{3}$, c'est-à-dire $c - a = -j^2(b - a)$, soit $c + j^2b - (1 + j^2)a = 0$. Comme $1 + j^2 = -j$, cela s'écrit $ja + j^2b + c = 0$, et en multipliant par $j^2$ : $a + jb + j^2c = 0$.

**3.** La question 2 appliquée au triangle direct $CBA'$ donne $c + jb + j^2a' = 0$. En multipliant par $j$ : $a' = -jc - j^2b$. Donc $p = \frac{1}{3}(c + b + a') = \frac{1}{3}\big((1-j)c + (1-j^2)b\big)$. De même, avec les triangles $ACB'$ et $BAC'$,
$$q = \tfrac{1}{3}\big((1-j)a + (1-j^2)c\big), \qquad r = \tfrac{1}{3}\big((1-j)b + (1-j^2)a\big).$$

**4.** Calculons $3(p + jq + j^2r)$.
• Coefficient de $a$ : $j(1-j) + j^2(1-j^2) = j - j^2 + j^2 - j^4 = 0$, car $j^4 = j$.
• Coefficient de $b$ : $(1 - j^2) + j^2(1 - j) = 1 - j^3 = 0$.
• Coefficient de $c$ : $(1 - j) + j(1 - j^2) = 1 - j^3 = 0$.
Donc $p + jq + j^2r = 0$, et la question 2 conclut.

**5.** Dans $p + q + r$, chacun des affixes $a$, $b$, $c$ a pour coefficient $\frac{1}{3}\big((1 - j) + (1 - j^2)\big) = \frac{1}{3}(2 + 1) = 1$. Donc $\frac{p + q + r}{3} = \frac{a + b + c}{3}$.

**6.** $\rho_P$ permute circulairement les sommets du triangle équilatéral direct $CBA'$ de centre $P$ : $\rho_P(C) = B$. De même, $\rho_R(B) = A$ (triangle $BAC'$) et $\rho_Q(A) = C$ (triangle $ACB'$). La composée $f = \rho_Q \circ \rho_R \circ \rho_P$ est un déplacement d'angle $3 \times \frac{2\pi}{3} = 2\pi$ : c'est une translation. Or $f(C) = \rho_Q(\rho_R(B)) = \rho_Q(A) = C$ : une translation qui a un point fixe est l'identité.

**7.** $\rho_\Omega(z) = jz + (1 - j)\omega$, où $\omega$ est l'affixe de $\Omega$. Donc
$$\rho_Q(\rho_R(\rho_P(z))) = j^3z + (1 - j)\big(j^2p + jr + q\big) = z + (1 - j)\big(j^2p + jr + q\big).$$
La composée est l'identité si et seulement si $j^2p + jr + q = 0$, soit, en multipliant par $j$, $p + jq + j^2r = 0$ : c'est la condition de la question 2 pour $PQR$. Avec la question 6, on retrouve que le triangle $PQR$ est équilatéral direct (ou réduit à un point).`
    },
    {
      id: 'agreg-04-ds-03', title: 'Réseaux du plan et groupes finis de matrices entières', difficulty: 4, points: 10,
      statement: r`Un **réseau** d'un plan vectoriel euclidien $E$ est une partie de la forme $\Lambda = \mathbb{Z}e_1 + \mathbb{Z}e_2$, où $(e_1, e_2)$ est une base de $E$. On note $GL_n(\mathbb{Z})$ le groupe des matrices inversibles de $\mathcal{M}_n(\mathbb{Z})$ dont l'inverse est à coefficients entiers.

**Partie A : rotations et polygones**
1. Soit $\rho$ une rotation vectorielle d'angle $\theta$ telle que $\rho(\Lambda) = \Lambda$. Montrer que $2\cos\theta \in \mathbb{Z}$. En déduire que l'ordre de $\rho$ est $1$, $2$, $3$, $4$ ou $6$.
2. Pour chacun de ces ordres, donner un réseau et une rotation qui conviennent.
3. Montrer qu'il existe $\delta > 0$ tel que tout élément non nul de $\Lambda$ soit de norme supérieure ou égale à $\delta$.
4. Soit $n \geq 3$ et $M_1, \dots, M_n$ les sommets consécutifs d'un polygone régulier, tous dans $\Lambda$. On pose $w_k = \overrightarrow{M_kM_{k+1}}$ (indices modulo $n$) et $\lambda = 2\cos\frac{2\pi}{n}$. Montrer que $\lambda w_k = w_{k-1} + w_{k+1}$. En déduire que $n \in \{3, 4, 6\}$.

**Partie B : sous-groupes finis de $GL_2(\mathbb{Z})$**

Soit $G$ un sous-groupe fini de $GL_2(\mathbb{Z})$.

5. Montrer qu'il existe un produit scalaire sur $\mathbb{R}^2$ invariant par tous les éléments de $G$, puis que $G$ est isomorphe à un sous-groupe fini de $O_2(\mathbb{R})$.
6. Montrer que $G$ est cyclique d'ordre $1$, $2$, $3$, $4$ ou $6$, ou diédral d'ordre $2$, $4$, $6$, $8$ ou $12$.
7. Donner un sous-groupe d'ordre $12$ de $GL_2(\mathbb{Z})$.

**Partie C : dimension 3**

8. Montrer qu'un élément d'ordre fini de $GL_3(\mathbb{Z})$ est d'ordre $1$, $2$, $3$, $4$ ou $6$.`,
      solution: r`**1.** Comme $\rho(e_1)$ et $\rho(e_2)$ sont dans $\Lambda$, la matrice de $\rho$ dans la base $(e_1, e_2)$ est à coefficients entiers. Sa trace ne dépend pas de la base et vaut $2\cos\theta$ : c'est un entier de $[-2 ; 2]$. Donc $\cos\theta \in \{-1, -\frac{1}{2}, 0, \frac{1}{2}, 1\}$ et, modulo $2\pi$, $\theta \in \{\pi, \pm\frac{2\pi}{3}, \pm\frac{\pi}{2}, \pm\frac{\pi}{3}, 0\}$. Les ordres respectifs sont $2, 3, 4, 6, 1$.

**2.** Dans $E = \mathbb{C}$, le réseau $\mathbb{Z} + i\mathbb{Z}$ est stable par la multiplication par $i$ (ordre $4$), par $-1$ (ordre $2$) et par $1$. Le réseau $\mathbb{Z} + j\mathbb{Z}$ est stable par la multiplication par $j$ (ordre $3$), car $j^2 = -1 - j$, et par $-j$ (ordre $6$). Dans chaque cas, l'inverse de la rotation est l'une de ses puissances, donc $\Lambda$ est conservé et pas seulement envoyé dans lui-même.

**3.** L'application $N : (x, y) \mapsto \|xe_1 + ye_2\|$ est une norme sur $\mathbb{R}^2$, donc équivalente à la norme $\|\cdot\|_\infty$ : il existe $\delta > 0$ tel que $N(x, y) \geq \delta\max(|x|, |y|)$. Si $x$ et $y$ sont entiers et non tous deux nuls, $\max(|x|, |y|) \geq 1$, d'où le résultat.

**4.** Soit $\rho$ la rotation vectorielle d'angle $\pm\frac{2\pi}{n}$, partie linéaire de la rotation qui envoie $M_k$ sur $M_{k+1}$ pour tout $k$ : on a $w_{k+1} = \rho(w_k)$. Le théorème de Cayley-Hamilton donne $\rho^2 - \lambda\rho + \mathrm{id} = 0$, donc $\rho + \rho^{-1} = \lambda\,\mathrm{id}$. En appliquant cette égalité à $w_k$, $w_{k+1} + w_{k-1} = \lambda w_k$.
Soit $\Gamma$ l'ensemble des combinaisons linéaires à coefficients entiers des $w_k$. C'est un sous-groupe de $\Lambda$, non réduit à $\{0\}$, et $\lambda\Gamma \subset \Gamma$. Pour tout entier $m$, on a donc aussi $(\lambda - m)\Gamma \subset \Gamma$.
Supposons qu'il existe un entier $m$ tel que $\mu = \lambda - m \in\, ]0 ; 1[$. Alors, pour tout $l \in \mathbb{N}$, $\mu^lw_1$ est un élément non nul de $\Gamma \subset \Lambda$, et sa norme tend vers $0$ : cela contredit la question 3.
Or, pour $n = 5$, $\lambda = 2\cos\frac{2\pi}{5}$ appartient à $]0 ; 1[$, car $\frac{\pi}{3} < \frac{2\pi}{5} < \frac{\pi}{2}$. Pour $n \geq 7$, $0 < \frac{2\pi}{n} < \frac{\pi}{3}$, donc $\lambda \in\, ]1 ; 2[$ et $m = 1$ convient. Ces cas sont exclus : $n \in \{3, 4, 6\}$. (Ces trois cas se produisent, dans $\mathbb{Z} + i\mathbb{Z}$ pour $n = 4$, dans $\mathbb{Z} + j\mathbb{Z}$ pour $n = 3$ et $n = 6$.)

**5.** Notons $\langle \cdot, \cdot \rangle$ le produit scalaire usuel et posons $b(x, y) = \sum_{g \in G} \langle gx, gy \rangle$. C'est une forme bilinéaire symétrique, définie positive car $b(x, x) \geq \langle x, x \rangle$. Pour $h \in G$, $b(hx, hy) = \sum_{g} \langle ghx, ghy \rangle = b(x, y)$, car $g \mapsto gh$ est une bijection de $G$. Soit $Q$ la matrice de passage de la base canonique à une base orthonormée pour $b$. Pour $g \in G$, $Q^{-1}gQ$ est la matrice d'une isométrie de $(\mathbb{R}^2, b)$ dans une base orthonormée : elle est orthogonale. L'application $g \mapsto Q^{-1}gQ$ est un isomorphisme de $G$ sur un sous-groupe fini de $O_2(\mathbb{R})$.

**6.** Soit $G' = Q^{-1}GQ$. Le groupe $G' \cap SO_2(\mathbb{R})$ est fini, donc cyclique, engendré par une rotation d'ordre $m$ et d'angle $\frac{2\pi}{m}$. Sa trace $2\cos\frac{2\pi}{m}$ est celle d'un élément de $G$, donc un entier : comme à la question 1, $m \in \{1, 2, 3, 4, 6\}$. Si $G' \subset SO_2(\mathbb{R})$, $G$ est cyclique d'ordre $m$. Sinon, $G'$ contient une réflexion $s$, $G' \cap SO_2(\mathbb{R})$ est d'indice $2$ et $s\rho s^{-1} = \rho^{-1}$ pour toute rotation $\rho$ : $G$ est diédral d'ordre $2m \in \{2, 4, 6, 8, 12\}$.

**7.** Soit $R = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$ et $S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. On a $\chi_R = X^2 - X + 1$, qui divise $X^6 - 1$. Donc $R^6 = I_2$ ; de plus $R^2 = R - I_2 \neq I_2$ et $R^3 = -I_2 \neq I_2$ : $R$ est d'ordre $6$. Par ailleurs, $S^2 = I_2$ et $SRS^{-1} = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix} = R^{-1}$. Enfin $S \notin \langle R \rangle$, car $\det S = -1$ et $\det R = 1$. Le groupe $\{R^k, R^kS : 0 \leq k < 6\}$ est d'ordre $12$.

**8.** Soit $A \in GL_3(\mathbb{Z})$ d'ordre fini. En raisonnant comme à la question 5 avec le groupe $\langle A \rangle$, $A$ est semblable à une matrice de $O_3(\mathbb{R})$, donc à $\eta B$, où $\eta = \pm 1$ et $B$ est une rotation d'angle $\theta$. Alors $\operatorname{tr} A = \eta(1 + 2\cos\theta) \in \mathbb{Z}$, donc $2\cos\theta \in \mathbb{Z}$ et l'ordre $m$ de $B$ est $1$, $2$, $3$, $4$ ou $6$. Si $\eta = 1$, $A$ est d'ordre $m$. Si $\eta = -1$, $(\eta B)^k = (-1)^kB^k$ est l'identité si et seulement si $k$ est pair et $m$ divise $k$ : pour $k$ impair, $B^k = -I_3$ est impossible, car $\det B^k = 1$. L'ordre de $A$ est donc $\operatorname{ppcm}(2, m) \in \{2, 6, 4\}$. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Cette symétrie centrale s'écrit $z \mapsto -z + 2$. Que change la conjugaison ?`,
      r`Une symétrie glissée de vecteur non nul n'a aucun point fixe. Avec $z = x + iy$, l'équation $f(z) = z$ a-t-elle des solutions ?`,
      r`Une translation s'écrit $z \mapsto z + b$. Ici, $z$ est remplacé par $-\bar z$ avant l'ajout de $2$.`
    ],
    6: [
      r`La partie linéaire est bien une rotation, mais $f$ a-t-elle un point fixe ? Résolvez $x = y$, $y = z$ et $z = x + 3$.`,
      r`La partie linéaire $(x, y, z) \mapsto (y, z, x)$ n'est pas l'identité : $f$ n'est pas une translation.`,
      r`La partie linéaire est une permutation circulaire des coordonnées : son déterminant vaut $1$, donc $f$ conserve l'orientation.`
    ],
    9: [
      r`Cherchez les rotations qui conservent un prisme droit à base carrée : elles forment un groupe d'ordre $8$, si le prisme n'est pas un cube. Est-il cyclique ?`,
      r`Dans $(\mathbb{Z}/2\mathbb{Z})^3$, il y aurait sept demi-tours qui commutent, donc d'axes deux à deux orthogonaux. Est-ce possible dans l'espace ?`,
      r`Il y a cinq groupes d'ordre $8$ à isomorphisme près. Or un sous-groupe fini de $SO(3)$ est cyclique, diédral, ou d'ordre $12$, $24$ ou $60$.`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
