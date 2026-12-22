/**
 * Cours L1-EV1 : espaces vectoriels, sous-espaces, bases, dimension, sommes directes. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-EV1'] = {
    title: r`L1-EV1 : Espaces vectoriels, sous-espaces et bases en dimension finie`,
    domain: 'Algèbre Linéaire',
    intro: r`Au lycée, on ajoute des vecteurs du plan et on les multiplie par un nombre. On peut faire exactement la même chose avec des suites, des polynômes, des matrices ou des fonctions.

**La question du chapitre :** que peut-on dire de tous ces objets à la fois ? On étudie ici les ensembles où l'on sait additionner et multiplier par un nombre. L'idée centrale est la **base** : quelques vecteurs suffisent pour décrire tous les autres, et leur nombre s'appelle la **dimension**.`,
    prerequis: [
      { id: 'L1-MAT', pour: 'pivot de Gauss, rang d\'une matrice' },
      { id: 'L1-LOG', pour: 'groupe commutatif, récurrence, raisonnement par l\'absurde' }
    ],
    objectives: [
      r`Reconnaître les espaces vectoriels usuels.`,
      r`Démontrer qu'une partie est, ou n'est pas, un sous-espace vectoriel.`,
      r`Passer d'une description par équations à une famille génératrice, et inversement.`,
      r`Démontrer qu'une famille est libre, génératrice, ou que c'est une base ; calculer des coordonnées.`,
      r`Utiliser la dimension pour raccourcir une démonstration.`,
      r`Démontrer que deux sous-espaces sont supplémentaires et décomposer un vecteur.`
    ],
    keyPoints: [
      {
        title: r`1. Qu'est-ce qu'un espace vectoriel ?`,
        content: r`:::idee
Un espace vectoriel est un ensemble où l'on peut ajouter deux éléments et les multiplier par un nombre, avec les règles de calcul habituelles.
:::

Dans tout le chapitre, $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. Les nombres de $\mathbb{K}$ s'appellent des **scalaires**.

:::definition
Un **$\mathbb{K}$-espace vectoriel** est un ensemble $E$ muni d'une addition et d'une multiplication par les scalaires, telles que :
1. $(E, +)$ est un groupe commutatif, de neutre $0_E$ (le **vecteur nul**) ;
2. pour tous $\lambda, \mu \in \mathbb{K}$ et $u, v \in E$ :

• $\lambda(u + v) = \lambda u + \lambda v$ et $(\lambda + \mu)u = \lambda u + \mu u$ ;
• $(\lambda\mu)u = \lambda(\mu u)$ et $1 \cdot u = u$.
:::

Les éléments de $E$ s'appellent des **vecteurs**, même si ce sont des polynômes ou des fonctions.

| Espace | Ses vecteurs | Vecteur nul |
|:---|:---|:---|
| $\mathbb{K}^n$ | les $n$-uplets $(x_1, \dots, x_n)$ | $(0, \dots, 0)$ |
| $\mathbb{K}[X]$ | les polynômes | le polynôme nul |
| $\mathcal{M}_{n,p}(\mathbb{K})$ | les matrices $n \times p$ | la matrice nulle |
| $\mathbb{R}^{\mathbb{R}}$ | les fonctions de $\mathbb{R}$ dans $\mathbb{R}$ | la fonction nulle |
| $\mathbb{R}^{\mathbb{N}}$ | les suites réelles | la suite nulle |

:::exemple
Dans l'espace des fonctions, $u = \sin$ et $v = \cos$ sont deux vecteurs. Le vecteur $2u - 3v$ est la fonction $x \mapsto 2\sin x - 3\cos x$.
:::

:::propriete Calculer avec le zéro
• $0 \cdot u = 0_E$, $\ \lambda \cdot 0_E = 0_E$ et $(-1)u = -u$.
• $\lambda u = 0_E$ si et seulement si $\lambda = 0$ ou $u = 0_E$.
:::`
      },
      {
        title: r`2. Sous-espaces vectoriels`,
        content: r`Vérifier toutes les règles à chaque fois serait long. En pratique, on montre que l'ensemble étudié est un morceau d'un espace connu, dont on ne sort pas en calculant.

:::definition
Une partie $F$ de $E$ est un **sous-espace vectoriel** de $E$ si :
1. $0_E \in F$ ;
2. pour tous $u, v \in F$ et tous $\lambda, \mu \in \mathbb{K}$ : $\ \lambda u + \mu v \in F$.

$F$ est alors lui-même un espace vectoriel.
:::

:::exemple
Dans $\mathbb{R}^2$, la droite $F = \{(x, y) \mid y = 3x\}$ est un sous-espace :
• $0 = 3 \times 0$, donc $(0, 0) \in F$ ;
• si $y_1 = 3x_1$ et $y_2 = 3x_2$, alors $\lambda y_1 + \mu y_2 = 3(\lambda x_1 + \mu x_2)$.
:::

:::contre-exemple
• $\{(x, y) \mid y = 3x + 1\}$ n'est pas un sous-espace : il ne contient pas $(0, 0)$.
• $\{(x, y) \mid x \ge 0\}$ non plus : il contient $(1, 0)$, mais pas $-1 \cdot (1, 0)$.
:::

:::propriete Intersection
L'intersection de sous-espaces de $E$ est un sous-espace de $E$.
:::

:::exemple
Dans $\mathbb{R}^3$, l'ensemble des $(x, y, z)$ tels que $x + y + z = 0$ et $x - z = 0$ est l'intersection de deux plans : c'est un sous-espace.
:::

La réunion, elle, se comporte mal.

<svg class="geo-svg-figure" viewBox="0 0 300 210" width="300" height="210" style="width:100%; max-width:300px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux droites F et G passant par l’origine. Un vecteur u sur F, un vecteur v sur G, et leur somme u + v, diagonale du parallélogramme, qui n’est ni sur F ni sur G." xmlns="http://www.w3.org/2000/svg"><defs><marker id="ev1a-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="ev1a-v" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-vert, #047857)"/></marker><marker id="ev1a-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><line x1="5" y1="175" x2="290" y2="80" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="27.5" y1="205" x2="125" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="200" y1="110" x2="250" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="100" y1="60" x2="250" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="50" y1="160" x2="200" y2="110" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#ev1a-b)"/><line x1="50" y1="160" x2="100" y2="60" stroke="var(--fig-vert, #047857)" stroke-width="2.5" marker-end="url(#ev1a-v)"/><line x1="50" y1="160" x2="250" y2="10" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#ev1a-r)"/><circle cx="50" cy="160" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="165" y="141.5" fill="var(--fig-bleu, #2563eb)">u</text><text x="57" y="110" fill="var(--fig-vert, #047857)">v</text><text x="256" y="14" fill="var(--fig-rouge, #dc2626)">u + v</text><text x="277.5" y="105" fill="var(--text-main, #0f172a)">F</text><text x="100" y="16.5" fill="var(--text-main, #0f172a)">G</text></g></svg>

:::theoreme Réunion
$F \cup G$ est un sous-espace si et seulement si $F \subset G$ ou $G \subset F$.
:::

:::demonstration
1. Si $F \subset G$, alors $F \cup G = G$ est un sous-espace. De même si $G \subset F$.
2. Sinon, il existe $u \in F$ avec $u \notin G$, et $v \in G$ avec $v \notin F$.
3. Si $u + v$ était dans $F$, alors $v = (u + v) - u$ serait dans $F$ : exclu.
4. Si $u + v$ était dans $G$, alors $u = (u + v) - v$ serait dans $G$ : exclu.
5. Donc $u + v \notin F \cup G$, et $F \cup G$ n'est pas un sous-espace.
:::

:::question L'ensemble des polynômes de degré exactement $2$ est-il un sous-espace de $\mathbb{R}[X]$ ?
Non. Il ne contient pas le polynôme nul. De plus, $(X^2 + X) + (-X^2) = X$ n'est pas de degré $2$. C'est l'ensemble $\mathbb{R}_2[X]$ des polynômes de degré **au plus** $2$ qui est un sous-espace.
:::`
      },
      {
        title: r`3. Combinaisons linéaires et sous-espace engendré`,
        content: r`:::definition
Une **combinaison linéaire** de $v_1, \dots, v_p$ est un vecteur de la forme $\lambda_1v_1 + \dots + \lambda_pv_p$, où les $\lambda_i$ sont des scalaires.

L'ensemble de toutes ces combinaisons se note $\text{Vect}(v_1, \dots, v_p)$. C'est le **sous-espace engendré** par $v_1, \dots, v_p$.
:::

:::propriete
$\text{Vect}(v_1, \dots, v_p)$ est le plus petit sous-espace de $E$ qui contient $v_1, \dots, v_p$.
:::

:::demonstration
1. C'est un sous-espace : il contient $0_E$ (tous les $\lambda_i$ nuls), et une combinaison de combinaisons est encore une combinaison.
2. Si un sous-espace contient $v_1, \dots, v_p$, il contient toutes leurs combinaisons linéaires. Il contient donc $\text{Vect}(v_1, \dots, v_p)$.
:::

:::exemple Dans $\mathbb{R}^3$
• $\text{Vect}\big((1, 2, 0)\big)$ est la droite des vecteurs $(t, 2t, 0)$.
• $\text{Vect}\big((1, 0, 0), (0, 1, 0)\big)$ est le plan $z = 0$.
• $\text{Vect}\big((1, 0, 0), (2, 0, 0)\big)$ n'est qu'une droite : le second vecteur n'apporte rien.
:::

**Deux descriptions d'un même sous-espace.** On peut le décrire par des **équations** (pour tester si un vecteur est dedans) ou par une **famille génératrice** (pour fabriquer ses éléments).

:::exemple Des équations vers Vect
$F = \{(x, y, z) \mid 2x - y + 3z = 0\}$. On exprime une inconnue : $y = 2x + 3z$. Alors
$$(x,\ 2x + 3z,\ z) = x(1, 2, 0) + z(0, 3, 1),$$
donc $F = \text{Vect}\big((1, 2, 0), (0, 3, 1)\big)$. On vient de montrer, au passage, que $F$ est un sous-espace.
:::`
      },
      {
        title: r`4. Familles libres, génératrices, bases`,
        content: r`On cherche une famille de vecteurs qui décrit tout l'espace, sans vecteur inutile.

:::definition
Soit $(e_1, \dots, e_p)$ une famille de vecteurs de $E$.
• Elle est **génératrice** de $E$ si tout vecteur de $E$ est combinaison linéaire des $e_i$.
• Elle est **libre** si la seule combinaison nulle est celle dont tous les coefficients sont nuls :
$$\lambda_1e_1 + \dots + \lambda_pe_p = 0_E \implies \lambda_1 = \dots = \lambda_p = 0.$$
• Sinon, elle est **liée** : l'un des vecteurs est combinaison linéaire des autres.
• C'est une **base** si elle est libre **et** génératrice.
:::

En résumé : génératrice veut dire « assez de vecteurs », libre veut dire « aucun vecteur en trop ».

:::exemple Dans $\mathbb{R}^2$
• $\big((1, 0)\big)$ est libre, mais pas génératrice.
• $\big((1, 0), (0, 1), (1, 1)\big)$ est génératrice, mais liée : le troisième vecteur est la somme des deux autres.
• $\big((1, 0), (1, 1)\big)$ est une base.
:::

:::theoreme Coordonnées
Si $\mathcal{B} = (e_1, \dots, e_n)$ est une base de $E$, tout $x \in E$ s'écrit d'une **seule** façon
$$x = x_1e_1 + \dots + x_ne_n.$$
Les nombres $x_1, \dots, x_n$ sont les **coordonnées** de $x$ dans la base $\mathcal{B}$.
:::

:::demonstration
1. **Existence** : la famille est génératrice.
2. **Unicité** : si $\sum x_ie_i = \sum x'_ie_i$, alors $\sum (x_i - x'_i)e_i = 0_E$. La famille est libre, donc $x_i = x'_i$ pour tout $i$.
:::

:::exemple Bases canoniques
• $\mathbb{K}^n$ : $e_i$ a un $1$ à la place $i$ et des $0$ ailleurs.
• $\mathbb{K}_n[X]$ : $(1, X, \dots, X^n)$.
• $\mathcal{M}_{n,p}(\mathbb{K})$ : les matrices $E_{ij}$, avec un $1$ à la place $(i, j)$ et des $0$ ailleurs.
:::

:::exemple Les coordonnées dépendent de la base
Le vecteur $(3, 2)$ a pour coordonnées $3$ et $2$ dans la base canonique. Dans la base $\big((1, 0), (1, 1)\big)$, ses coordonnées sont $1$ et $2$, car $(3, 2) = 1(1, 0) + 2(1, 1)$.
:::

:::attention
Des vecteurs deux à deux non colinéaires ne forment pas forcément une famille libre : c'est le cas de $(1, 0)$, $(0, 1)$ et $(1, 1)$. Pour **deux** vecteurs, en revanche, libre équivaut à non colinéaires.
:::

:::question Une famille qui contient le vecteur nul peut-elle être libre ?
Non. On prend le coefficient $1$ devant $0_E$ et $0$ devant les autres : la combinaison est nulle sans que tous les coefficients le soient.
:::`
      },
      {
        title: r`5. La dimension`,
        content: r`Toutes les bases d'un même espace ont le même nombre de vecteurs. C'est ce qui permet de définir la dimension. Tout repose sur le résultat suivant.

:::lemme Lemme fondamental
Si $E$ est engendré par $n$ vecteurs, toute famille de $n + 1$ vecteurs de $E$ est liée.
:::

:::demonstration par récurrence sur $n$
1. **Initialisation.** Pour $n = 0$, $E = \{0_E\}$ et une famille d'un vecteur, forcément nul, est liée.
2. **Notations.** On suppose le résultat vrai au rang $n - 1$. Soient $E = \text{Vect}(e_1, \dots, e_n)$, $H = \text{Vect}(e_1, \dots, e_{n-1})$ et $u_1, \dots, u_{n+1} \in E$. On écrit $u_j = w_j + a_je_n$ avec $w_j \in H$.
3. **Tous les $a_j$ sont nuls.** Alors $u_1, \dots, u_n$ sont $n$ vecteurs de $H$. Par hypothèse de récurrence, ils sont liés.
4. **L'un des $a_j$ est non nul**, par exemple $a_{n+1}$. Pour $1 \le j \le n$, les vecteurs $v_j = u_j - \frac{a_j}{a_{n+1}}u_{n+1}$ n'ont plus de composante sur $e_n$ : ils sont dans $H$.
5. Ces $n$ vecteurs $v_j$ sont donc liés : $\sum \lambda_jv_j = 0_E$ avec des $\lambda_j$ non tous nuls.
6. En remplaçant $v_j$, on obtient une combinaison nulle des $u_j$ dont les coefficients ne sont pas tous nuls. La famille est liée.
:::

:::theoreme Théorème de la base incomplète
Soit $E$ un espace engendré par une famille finie $\mathcal{G}$, et $\mathcal{L}$ une famille libre de $E$. On peut compléter $\mathcal{L}$ avec des vecteurs de $\mathcal{G}$ pour obtenir une base de $E$.
:::

:::demonstration
1. On considère les familles **libres** obtenues en ajoutant à $\mathcal{L}$ des vecteurs de $\mathcal{G}$. D'après le lemme, leur nombre de vecteurs ne dépasse pas celui de $\mathcal{G}$.
2. On choisit une de ces familles, $\mathcal{B}$, avec le plus de vecteurs possible.
3. Soit $g \in \mathcal{G}$. Si $g$ n'était pas combinaison linéaire de $\mathcal{B}$, on pourrait ajouter $g$ à $\mathcal{B}$ et garder une famille libre : impossible, car $\mathcal{B}$ est maximale.
4. Donc $\mathcal{B}$ engendre tous les vecteurs de $\mathcal{G}$, et par suite tout $E$. C'est une base.
:::

En partant de $\mathcal{L}$ vide, on obtient : **de toute famille génératrice finie, on peut extraire une base.**

:::theoreme Dimension
Si $E$ est engendré par une famille finie, toutes ses bases ont le même nombre de vecteurs. Ce nombre est la **dimension** de $E$, notée $\dim E$.
:::

:::demonstration
Soient $\mathcal{B}$ et $\mathcal{B}'$ deux bases, à $n$ et $n'$ vecteurs. $\mathcal{B}$ est génératrice et $\mathcal{B}'$ est libre, donc $n' \le n$ d'après le lemme. En échangeant les rôles, $n \le n'$. Donc $n = n'$.
:::

:::exemple
$\dim \mathbb{K}^n = n$, $\quad \dim \mathbb{K}_n[X] = n + 1$, $\quad \dim \mathcal{M}_{n,p}(\mathbb{K}) = np$. L'espace $\mathbb{K}[X]$ n'est pas de dimension finie.
:::

:::propriete Ce que la dimension fait gagner
On suppose $\dim E = n$.
• Une famille **libre** a au plus $n$ vecteurs. Si elle en a exactement $n$, c'est une base.
• Une famille **génératrice** a au moins $n$ vecteurs. Si elle en a exactement $n$, c'est une base.
• Si $F$ est un sous-espace de $E$, alors $\dim F \le n$. Si de plus $\dim F = n$, alors $F = E$.
:::

:::question Quatre vecteurs de $\mathbb{R}^3$ peuvent-ils former une famille libre ?
Non, jamais : $\mathbb{R}^3$ est engendré par $3$ vecteurs, donc $4$ vecteurs sont toujours liés. Il est inutile de faire le calcul.
:::`
      },
      {
        title: r`6. Somme et sous-espaces supplémentaires`,
        content: r`La réunion de deux sous-espaces n'est en général pas un sous-espace. Le bon objet est leur somme.

:::definition
Soient $F$ et $G$ deux sous-espaces de $E$.
• Leur **somme** est $F + G = \{f + g \mid f \in F,\ g \in G\}$. C'est le plus petit sous-espace qui contient $F$ et $G$.
• La somme est **directe**, notée $F \oplus G$, si chaque vecteur de $F + G$ s'écrit $f + g$ d'une **seule** façon.
• $F$ et $G$ sont **supplémentaires** dans $E$ si $E = F \oplus G$ : tout $x \in E$ s'écrit d'une seule façon $x = f + g$.
:::

<svg class="geo-svg-figure" viewBox="0 0 360 240" width="360" height="240" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un plan F dessiné en perspective et une droite G qui le traverse à l’origine. Un vecteur x se décompose en x = f + g, avec f dans le plan F et g sur la droite G." xmlns="http://www.w3.org/2000/svg"><defs><marker id="ev1b-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="ev1b-v" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-vert, #047857)"/></marker><marker id="ev1b-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><path d="M20,200 L250,200 L330,115 L100,115 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.4"/><line x1="165" y1="160" x2="205" y2="20" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="165" y1="160" x2="153.6" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="153.6" y1="200" x2="145" y2="230" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="255" y1="170" x2="283" y2="72" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="193" y1="62" x2="283" y2="72" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="165" y1="160" x2="255" y2="170" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" marker-end="url(#ev1b-b)"/><line x1="165" y1="160" x2="193" y2="62" stroke="var(--fig-vert, #047857)" stroke-width="2.5" marker-end="url(#ev1b-v)"/><line x1="165" y1="160" x2="283" y2="72" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" marker-end="url(#ev1b-r)"/><circle cx="165" cy="160" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="218" y="184" fill="var(--fig-bleu, #2563eb)">f</text><text x="168" y="92" fill="var(--fig-vert, #047857)">g</text><text x="290" y="72" fill="var(--fig-rouge, #dc2626)">x = f + g</text><text x="48" y="193" fill="var(--fig-bleu, #2563eb)">F</text><text x="212" y="26" fill="var(--text-main, #0f172a)">G</text><text x="146" y="153" fill="var(--text-main, #0f172a)">0</text></g></svg>

:::theoreme
La somme $F + G$ est directe si et seulement si $F \cap G = \{0_E\}$.
:::

:::demonstration
1. On suppose la somme directe. Si $x \in F \cap G$, alors $x = x + 0_E = 0_E + x$ sont deux décompositions de $x$. Elles sont égales, donc $x = 0_E$.
2. Réciproquement, on suppose $F \cap G = \{0_E\}$. Si $f + g = f' + g'$, alors $f - f' = g' - g$.
3. Ce vecteur est à la fois dans $F$ et dans $G$ : il est nul. Donc $f = f'$ et $g = g'$.
:::

:::exemple Dans $\mathbb{R}^3$
Soient le plan $P : x + y + z = 0$ et la droite $D = \text{Vect}\big((1, 1, 1)\big)$.

Un vecteur de $D$ s'écrit $(t, t, t)$. Il est dans $P$ si $3t = 0$, donc si $t = 0$. Ainsi $P \cap D = \{0\}$. On verra dans la partie 7 que $2 + 1 = 3$ permet de conclure : $\mathbb{R}^3 = P \oplus D$.
:::

:::exemple Dans l'espace des fonctions
Les fonctions paires et les fonctions impaires sont supplémentaires :
$$f(x) = \frac{f(x) + f(-x)}{2} + \frac{f(x) - f(-x)}{2}.$$
:::

:::propriete
En dimension finie, tout sous-espace $F$ de $E$ a un supplémentaire : on complète une base de $F$ en une base de $E$, et les vecteurs ajoutés engendrent un supplémentaire.
:::

:::attention
• Un supplémentaire **n'est pas unique** : dans $\mathbb{R}^3$, toute droite qui n'est pas contenue dans $P$ est un supplémentaire de $P$.
• Ce n'est pas le complémentaire : le complémentaire de $F$ ne contient pas $0_E$.
:::`
      },
      {
        title: r`7. Dimension d'une somme : la formule de Grassmann`,
        content: r`:::idee
C'est la même formule que pour le cardinal d'une réunion : en ajoutant $\dim F$ et $\dim G$, on compte deux fois la partie commune.
:::

:::theoreme Formule de Grassmann
Si $F$ et $G$ sont de dimension finie :
$$\dim(F + G) = \dim F + \dim G - \dim(F \cap G).$$
:::

:::demonstration
1. Soit $(e_1, \dots, e_r)$ une base de $F \cap G$. On la complète en une base $(e_1, \dots, e_r, f_1, \dots, f_s)$ de $F$, et en une base $(e_1, \dots, e_r, g_1, \dots, g_t)$ de $G$.
2. **La famille $\mathcal{B}$ formée des $e_i$, des $f_j$ et des $g_k$ engendre $F + G$**, car tout $f + g$ est combinaison de ces vecteurs.
3. **Elle est libre.** Supposons $\sum a_ie_i + \sum b_jf_j + \sum c_kg_k = 0_E$. Alors $\sum c_kg_k = -\sum a_ie_i - \sum b_jf_j$ est à la fois dans $G$ et dans $F$.
4. Ce vecteur de $F \cap G$ s'écrit donc $\sum d_ie_i$. Comme la base de $G$ est libre, tous les $c_k$ sont nuls.
5. Il reste $\sum a_ie_i + \sum b_jf_j = 0_E$. Comme la base de $F$ est libre, tous les $a_i$ et les $b_j$ sont nuls.
6. $\mathcal{B}$ est une base de $F + G$, et $r + s + t = (r + s) + (r + t) - r$.
:::

:::exemple Deux plans de $\mathbb{R}^3$
Soient $F$ et $G$ deux plans différents de $\mathbb{R}^3$, passant par l'origine. Alors $F + G$ contient strictement $F$, donc $\dim(F + G) = 3$. On en déduit $\dim(F \cap G) = 2 + 2 - 3 = 1$ : c'est une droite.
:::

:::corollaire Reconnaître deux supplémentaires
Si $E$ est de dimension finie, $E = F \oplus G$ si et seulement si
$$F \cap G = \{0_E\} \quad \text{et} \quad \dim F + \dim G = \dim E.$$
:::

:::question Dans un espace de dimension $5$, deux sous-espaces de dimension $3$ peuvent-ils avoir une intersection réduite à $0_E$ ?
Non. $\dim(F \cap G) = 3 + 3 - \dim(F + G) \ge 6 - 5 = 1$.
:::`
      },
      {
        title: r`8. Somme de plusieurs sous-espaces`,
        content: r`On étend les définitions à $p$ sous-espaces $F_1, \dots, F_p$. Ce sera utile pour les sous-espaces propres, en L2.

:::definition
$F_1 + \dots + F_p$ est l'ensemble des vecteurs $x_1 + \dots + x_p$ avec $x_i \in F_i$. La somme est **directe** si chaque vecteur s'écrit ainsi d'une seule façon.
:::

:::theoreme Critère
La somme est directe si et seulement si, pour $x_i \in F_i$ :
$$x_1 + \dots + x_p = 0_E \implies x_1 = \dots = x_p = 0_E.$$
:::

:::demonstration
1. Si la somme est directe, $0_E$ n'a qu'une décomposition : $0_E + \dots + 0_E$.
2. Réciproquement, si $\sum x_i = \sum x'_i$, alors $\sum (x_i - x'_i) = 0_E$ avec $x_i - x'_i \in F_i$. Donc $x_i = x'_i$ pour tout $i$.
:::

:::propriete En dimension finie
$\dim(F_1 + \dots + F_p) \le \dim F_1 + \dots + \dim F_p$, avec égalité **si et seulement si** la somme est directe. On obtient alors une base de la somme en mettant bout à bout des bases des $F_i$.
:::

:::contre-exemple Les intersections deux à deux ne suffisent pas
Dans $\mathbb{R}^2$, soient trois droites différentes passant par l'origine. Deux à deux, elles n'ont que $0$ en commun. Pourtant, leur somme n'est pas directe : $1 + 1 + 1 = 3 > 2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Démontrer qu\'une partie est un sous-espace vectoriel',
        example: r`Soit $F = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 3z = 0\}$. Montrer que $F$ est un sous-espace et en donner une base. Et $G = \{(x, y, z) \mid 2x - y + 3z = 4\}$ ?`,
        steps: [
          r`**Vecteur nul.** $2 \times 0 - 0 + 3 \times 0 = 0$, donc $(0, 0, 0) \in F$.`,
          r`**Stabilité.** Soient $u = (x_1, y_1, z_1)$ et $v = (x_2, y_2, z_2)$ dans $F$. Pour $\lambda u + \mu v$, le membre de gauche vaut $\lambda(2x_1 - y_1 + 3z_1) + \mu(2x_2 - y_2 + 3z_2) = 0$. Donc $\lambda u + \mu v \in F$.`,
          r`**Base.** $y = 2x + 3z$, donc $F = \text{Vect}\big((1, 2, 0), (0, 3, 1)\big)$. Ces deux vecteurs ne sont pas colinéaires : ils forment une base et $\dim F = 2$.`,
          r`**Conclusion pour $G$.** $(0, 0, 0) \notin G$, car $0 \neq 4$. $G$ n'est pas un sous-espace.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une famille est une base et calculer des coordonnées',
        example: r`Dans $\mathbb{R}^3$, soient $u_1 = (1, 1, 0)$, $u_2 = (0, 1, 1)$, $u_3 = (1, 0, 1)$. Montrer que c'est une base et calculer les coordonnées de $w = (2, 3, 1)$.`,
        steps: [
          r`**Liberté.** Si $au_1 + bu_2 + cu_3 = 0$, alors $a + c = 0$, $a + b = 0$ et $b + c = 0$. En ajoutant, $a + b + c = 0$, donc $a = b = c = 0$. La famille est libre.`,
          r`**Base.** C'est une famille libre de $3$ vecteurs et $\dim \mathbb{R}^3 = 3$ : c'est une base. Il est inutile de vérifier qu'elle est génératrice.`,
          r`**Coordonnées.** On résout $a + c = 2$, $a + b = 3$, $b + c = 1$. En ajoutant, $a + b + c = 3$. Donc $b = 1$, $c = 0$ et $a = 2$.`,
          r`**Contrôle.** $2(1, 1, 0) + (0, 1, 1) = (2, 3, 1)$.`
        ]
      },
      {
        title: 'Méthode : Extraire une base, puis la compléter',
        example: r`Soient $u_1 = (1, 0, 1)$, $u_2 = (0, 1, 1)$, $u_3 = (1, 1, 2)$, $u_4 = (1, -1, 0)$ et $F = \text{Vect}(u_1, u_2, u_3, u_4)$. Donner une base de $F$, puis la compléter en une base de $\mathbb{R}^3$.`,
        steps: [
          r`**Matrice.** On écrit les vecteurs **en colonnes** : $\begin{pmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & -1 \\ 1 & 1 & 2 & 0 \end{pmatrix}$.`,
          r`**Échelonner.** $L_3 \leftarrow L_3 - L_1$, puis $L_3 \leftarrow L_3 - L_2$ : la dernière ligne devient nulle. Les pivots sont dans les colonnes $1$ et $2$.`,
          r`**Base de $F$.** On garde les vecteurs des colonnes à pivot : $(u_1, u_2)$, donc $\dim F = 2$. On vérifie que $u_3 = u_1 + u_2$ et $u_4 = u_1 - u_2$.`,
          r`**Compléter.** On essaie un vecteur de la base canonique. Avec $e_3 = (0, 0, 1)$, on obtient $\begin{vmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 1 & 1 \end{vmatrix} = 1 \neq 0$.`,
          r`**Conclusion.** $(u_1, u_2, e_3)$ est une base de $\mathbb{R}^3$.`
        ]
      },
      {
        title: 'Méthode : Passer d\'un Vect à des équations',
        example: r`Décrire $F = \text{Vect}\big((1, 2, 0), (0, 3, 1)\big)$ par une équation.`,
        steps: [
          r`**Traduire l'appartenance.** $(x, y, z) \in F$ s'il existe $a, b$ tels que $x = a$, $y = 2a + 3b$ et $z = b$.`,
          r`**Éliminer $a$ et $b$.** On remplace $a = x$ et $b = z$ dans la deuxième égalité : $y = 2x + 3z$.`,
          r`**Conclusion.** $F$ a pour équation $2x - y + 3z = 0$.`,
          r`**Contrôle.** $(1, 2, 0)$ donne $2 - 2 + 0 = 0$ et $(0, 3, 1)$ donne $0 - 3 + 3 = 0$.`
        ]
      },
      {
        title: 'Méthode : Montrer que deux sous-espaces sont supplémentaires et décomposer un vecteur',
        example: r`Dans $\mathbb{R}^3$, soient $P : x + y + z = 0$ et $D = \text{Vect}\big((1, 1, 1)\big)$. Montrer que $\mathbb{R}^3 = P \oplus D$ et décomposer $v = (3, 1, 2)$.`,
        steps: [
          r`**Dimensions.** $\dim P = 2$ (une équation dans $\mathbb{R}^3$) et $\dim D = 1$. Leur somme vaut $3$.`,
          r`**Intersection.** $(t, t, t) \in P$ équivaut à $3t = 0$, donc $P \cap D = \{0\}$. Ainsi $\mathbb{R}^3 = P \oplus D$.`,
          r`**Décomposer.** On cherche $t$ tel que $v - t(1, 1, 1) \in P$ : $(3 - t) + (1 - t) + (2 - t) = 0$, donc $t = 2$.`,
          r`**Conclusion.** $v = (1, -1, 0) + (2, 2, 2)$.`,
          r`**Contrôle.** $1 - 1 + 0 = 0$ : le premier vecteur est bien dans $P$.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une famille de fonctions est libre',
        example: r`Montrer que les fonctions $\sin$, $\cos$ et $x \mapsto x$ forment une famille libre.`,
        steps: [
          r`**Écrire une combinaison nulle.** On suppose que $a\sin x + b\cos x + cx = 0$ **pour tout** $x \in \mathbb{R}$.`,
          r`**Choisir des valeurs de $x$ simples.** $x = 0$ donne $b = 0$. $x = \pi$ donne $c\pi = 0$, donc $c = 0$. $x = \frac{\pi}{2}$ donne $a = 0$.`,
          r`**Conclusion.** Tous les coefficients sont nuls : la famille est libre. On peut aussi utiliser des dérivées ou des limites.`
        ]
      }
    ],
    traps: [
      r`Une famille qui contient le vecteur nul, ou deux fois le même vecteur, est toujours liée.`,
      r`Des vecteurs deux à deux non colinéaires peuvent former une famille liée.`,
      r`$F \cup G$ n'est en général pas un sous-espace. C'est $F + G$ qu'il faut utiliser.`,
      r`Pour trois sous-espaces, des intersections deux à deux réduites à $\{0_E\}$ ne donnent pas une somme directe.`,
      r`Un supplémentaire n'est ni unique, ni égal au complémentaire.`,
      r`Montrer la liberté, c'est partir de $\sum \lambda_ie_i = 0_E$ et **démontrer** que les $\lambda_i$ sont nuls. Dire « avec tous les $\lambda_i$ nuls, la somme est nulle » ne prouve rien.`
    ],
    recap: [
      r`Sous-espace : contient $0_E$ et toute combinaison $\lambda u + \mu v$ de ses éléments.`,
      r`$\text{Vect}(v_1, \dots, v_p)$ : toutes les combinaisons linéaires des $v_i$.`,
      r`Base = libre et génératrice. Tout vecteur a alors des coordonnées uniques.`,
      r`En dimension $n$, une famille libre (ou génératrice) de $n$ vecteurs est une base.`,
      r`Base incomplète : une famille libre se complète en une base.`,
      r`$F + G$ est directe si et seulement si $F \cap G = \{0_E\}$.`,
      r`$\dim(F + G) = \dim F + \dim G - \dim(F \cap G)$.`,
      r`$E = F \oplus G$ si et seulement si $F \cap G = \{0_E\}$ et $\dim F + \dim G = \dim E$.`
    ],
    flashcards: [
      { q: r`Quelle est la caractérisation d'un sous-espace vectoriel $F$ de $E$ ?`, a: r`$0_E \in F$ et, pour tous $u, v \in F$ et $\lambda, \mu \in \mathbb{K}$, $\lambda u + \mu v \in F$.` },
      { q: r`Énoncer le théorème de la base incomplète.`, a: r`Si $E$ est engendré par une famille finie $\mathcal{G}$, toute famille libre de $E$ peut être complétée par des vecteurs de $\mathcal{G}$ en une base de $E$.` },
      { q: r`Que valent $\dim \mathbb{K}_n[X]$ et $\dim \mathcal{M}_{n,p}(\mathbb{K})$ ?`, a: r`$n + 1$ et $np$.` },
      { q: r`Caractériser une somme directe de deux sous-espaces.`, a: r`$F + G$ est directe si et seulement si $F \cap G = \{0_E\}$.` },
      { q: r`Énoncer la formule de Grassmann.`, a: r`$\dim(F + G) = \dim F + \dim G - \dim(F \cap G)$ pour $F$, $G$ de dimension finie.` },
      { q: r`En dimension $n$, quand une famille de $n$ vecteurs est-elle une base ?`, a: r`Dès qu'elle est libre, ou dès qu'elle est génératrice : une seule des deux propriétés suffit.` },
      { q: r`Comment vérifier en dimension finie que $F_1 + \dots + F_p$ est directe ?`, a: r`On vérifie que $\dim(F_1 + \dots + F_p) = \dim F_1 + \dots + \dim F_p$. Les intersections deux à deux nulles ne suffisent pas dès $p = 3$.` },
      { q: r`Que signifie « $(e_1, \dots, e_p)$ est libre » ?`, a: r`$\lambda_1e_1 + \dots + \lambda_pe_p = 0_E$ entraîne $\lambda_1 = \dots = \lambda_p = 0$.` }
    ]
  };
})();
