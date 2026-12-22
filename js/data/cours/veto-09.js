/**
 * Cours veto-09 : espaces vectoriels, applications linéaires et diagonalisation. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-09'] = {
    title: 'VB-09 : Espaces vectoriels, applications linéaires et diagonalisation',
    domain: 'Algèbre linéaire et géométrie',
    intro: r`Une population de jeunes et d'adultes évolue avec une matrice $M$. Que devient-elle dans vingt ans ? Il faudrait calculer $M^{20}$. Dans un bon système de coordonnées, ce calcul devient presque immédiat.

**La question du chapitre :** comment trouver ce bon système de coordonnées, où une matrice compliquée devient diagonale ?

Il faut d'abord comprendre ce qu'est une base, puis ce que fait une application linéaire. La diagonalisation arrive à la fin : c'est le but du voyage.`,
    prerequis: [{ id: 'veto-08', pour: 'le pivot de Gauss, le rang, l\'inverse et les puissances' }, { id: 'veto-02', pour: 'le degré et les racines des polynômes' }],
    objectives: [
      r`Montrer qu'un ensemble est un sous-espace vectoriel et en donner une base.`,
      'Dire si une famille est libre, génératrice, ou une base.',
      'Déterminer le noyau, l\'image et le rang d\'une application linéaire.',
      'Écrire la matrice d\'une application linéaire dans des bases, et changer de base.',
      'Calculer des valeurs propres et des vecteurs propres.',
      'Reconnaître une matrice diagonalisable, la diagonaliser et calculer ses puissances.'
    ],
    keyPoints: [
      {
        title: '1. Des ensembles où l\'on peut additionner et multiplier par un nombre',
        content: r`:::definition Espace vectoriel
Un espace vectoriel sur $\mathbb{K}$ ($\mathbb{R}$ ou $\mathbb{C}$) est un ensemble muni d'une addition et d'une multiplication par les nombres de $\mathbb{K}$, avec les règles de calcul habituelles. Ses éléments s'appellent des vecteurs.
:::

Un vecteur n'est donc pas toujours une flèche. Voici les espaces du programme :

| Espace | Éléments |
| --- | --- |
| $\mathbb{K}^n$ | les $n$-uplets de nombres |
| $\mathcal{M}_{n,p}(\mathbb{K})$ | les matrices à $n$ lignes et $p$ colonnes |
| $\mathbb{K}[X]$, $\mathbb{K}_n[X]$ | les polynômes, ceux de degré **au plus** $n$ |
| $\mathcal{F}(I, \mathbb{K})$ | les fonctions d'un intervalle $I$ dans $\mathbb{K}$ |

:::definition Sous-espace vectoriel
Une partie $F$ d'un espace vectoriel $E$ est un sous-espace vectoriel si :
1. $0 \in F$ ;
2. pour tous $u, v \in F$ et tous $\lambda, \mu \in \mathbb{K}$, $\lambda u + \mu v \in F$.
:::

En clair : on ne sort pas de $F$ en faisant des combinaisons linéaires. $F$ est alors lui-même un espace vectoriel.

:::exemple
• L'ensemble des solutions d'un système linéaire **homogène** à $n$ inconnues, dans $\mathbb{K}^n$.
• Les matrices symétriques, dans $\mathcal{M}_n(\mathbb{K})$.
• Les fonctions de classe $C^1$ sur $I$, dans $\mathcal{F}(I, \mathbb{K})$.
:::

:::definition Sous-espace engendré
$\text{Vect}(u_1, \dots, u_p)$ est l'ensemble des combinaisons linéaires $\lambda_1u_1 + \dots + \lambda_pu_p$. C'est le plus petit sous-espace vectoriel contenant $u_1, \dots, u_p$.
:::

:::contre-exemple Intersection oui, réunion non
L'intersection de deux sous-espaces est un sous-espace. Leur réunion ne l'est pas en général : dans $\mathbb{R}^2$, $(1, 0) + (0, 1) = (1, 1)$ n'est sur aucun des deux axes.
:::

:::question Les solutions de x + y + z = 1 forment-elles un sous-espace de ℝ³ ?
Non : $(0, 0, 0)$ n'est pas solution. Le contrôle de $0$ est le premier réflexe.
:::`
      },
      {
        title: '2. Familles libres, familles génératrices, bases',
        content: r`:::definition
Soit $(u_1, \dots, u_p)$ une famille de vecteurs de $F$.
• Elle est **libre** si $\lambda_1u_1 + \dots + \lambda_pu_p = 0$ entraîne $\lambda_1 = \dots = \lambda_p = 0$. Sinon, elle est **liée** : l'un des vecteurs est combinaison des autres.
• Elle est **génératrice** de $F$ si $F = \text{Vect}(u_1, \dots, u_p)$.
• C'est une **base** de $F$ si elle est libre et génératrice.
:::

:::idee
Génératrice : il y a assez de vecteurs pour tout atteindre. Libre : aucun vecteur n'est en trop. Une base est un système de coordonnées sans manque ni gaspillage.
:::

:::propriete Coordonnées
Dans une base, tout vecteur s'écrit de façon **unique** comme combinaison linéaire. Les coefficients sont ses coordonnées.
:::

:::exemple Même vecteur, coordonnées différentes
Dans la base canonique de $\mathbb{R}^2$, $(3, 1)$ a pour coordonnées $3$ et $1$. Dans la base formée de $(1, 1)$ et $(1, -1)$, on écrit $(3, 1) = 2(1, 1) + 1(1, -1)$ : ses coordonnées sont $2$ et $1$.
:::

:::theoreme Polynômes de degrés distincts
Une famille finie de polynômes non nuls, de degrés deux à deux distincts, est libre.
:::

:::demonstration
On suppose qu'une combinaison est nulle avec des coefficients non tous nuls. Parmi les polynômes dont le coefficient est non nul, un seul a le plus grand degré. Son terme dominant ne peut être annulé par aucun autre : la combinaison n'est pas nulle. Contradiction.
:::

:::exemple
$(1,\ X - 1,\ (X-1)^2)$ est libre : les degrés sont $0$, $1$ et $2$.
:::

:::question Deux vecteurs non nuls de ℝ² forment-ils toujours une base ?
Non : $(1, 2)$ et $(2, 4)$ sont colinéaires, donc liés. Pour deux vecteurs, libre signifie non colinéaires.
:::`
      },
      {
        title: '3. La dimension : combien de vecteurs faut-il ?',
        content: r`:::theoreme Dimension
Si un espace $F \neq \{0\}$ a une famille génératrice finie, il a une base, et toutes ses bases ont le même nombre d'éléments. Ce nombre est la **dimension** de $F$. Par convention, $\dim\{0\} = 0$.
:::

| Espace | Base canonique | Dimension |
| --- | --- | --- |
| $\mathbb{K}^n$ | $(e_1, \dots, e_n)$ | $n$ |
| $\mathbb{K}_n[X]$ | $(1, X, \dots, X^n)$ | $n + 1$ |
| $\mathcal{M}_{n,p}(\mathbb{K})$ | les matrices $E_{i,j}$ | $np$ |

La matrice $E_{i,j}$ a un seul coefficient non nul, égal à $1$, ligne $i$ et colonne $j$. Les espaces $\mathbb{K}[X]$ et $\mathcal{F}(I, \mathbb{K})$ ne sont pas de dimension finie.

:::theoreme Utiliser la dimension
Soit $F$ de dimension $d \ge 1$.
• Une famille libre a au plus $d$ vecteurs ; une famille génératrice en a au moins $d$.
• Une famille libre de $d$ vecteurs de $F$ est une base. Une famille génératrice de $d$ vecteurs aussi.
• **Base incomplète** : toute famille libre peut être complétée en une base. De toute famille génératrice, on peut extraire une base.
• Si $G$ est un sous-espace de $F$, $\dim G \le d$. Si de plus $\dim G = \dim F$, alors $G = F$.
:::

Si tu connais déjà la dimension, tu gagnes donc la moitié du travail : il suffit de prouver la liberté.

:::definition Rang d'une famille
C'est la dimension de l'espace qu'elle engendre. On le calcule en échelonnant la matrice des coordonnées.
:::

:::exemple Trouver une base d'un ensemble de solutions
Dans $\mathbb{R}^3$, $F : x + y - 2z = 0$. On écrit $x = -y + 2z$ :
$$(x, y, z) = y(-1, 1, 0) + z(2, 0, 1)$$
Donc $F = \text{Vect}((-1, 1, 0),\ (2, 0, 1))$. Ces deux vecteurs ne sont pas colinéaires : c'est une base, et $\dim F = 2$.
:::

:::question Peut-on trouver 4 vecteurs libres dans l'espace des polynômes de degré au plus 2 ?
Non : sa dimension est $3$. Une famille libre a donc au plus $3$ vecteurs.
:::`
      },
      {
        title: '4. Applications linéaires : noyau, image, théorème du rang',
        content: r`:::definition
$f : E \to F$ est **linéaire** si, pour tous $u, v \in E$ et $\lambda, \mu \in \mathbb{K}$, $f(\lambda u + \mu v) = \lambda f(u) + \mu f(v)$.
• Si $E = F$, $f$ est un **endomorphisme**.
• Si $f$ est linéaire et bijective, c'est un **isomorphisme**.
:::

:::definition Noyau et image
$$\text{Ker} f = \{u \in E : f(u) = 0\}$$
$$\text{Im} f = \{f(u) : u \in E\}$$
Ce sont des sous-espaces vectoriels, de $E$ et de $F$. Si $(e_1, \dots, e_p)$ est une base de $E$, alors $\text{Im} f = \text{Vect}(f(e_1), \dots, f(e_p))$. Le **rang** de $f$ est la dimension de $\text{Im} f$.
:::

:::theoreme Noyau et injectivité
$f$ linéaire est injective si et seulement si $\text{Ker} f = \{0\}$.
:::

:::demonstration
1. Si $f$ est injective et $f(u) = 0 = f(0)$, alors $u = 0$.
2. Réciproquement, supposons $\text{Ker} f = \{0\}$. Si $f(u) = f(v)$, alors $f(u - v) = 0$, donc $u - v = 0$ et $u = v$.
:::

:::theoreme du rang
Si $E$ est de dimension finie : $\dim\text{Ker} f + \text{rg} f = \dim E$.
:::

Ce que $f$ écrase (le noyau) et ce qu'elle garde (l'image) se partagent la dimension de départ.

:::corollaire
Si $\dim E = \dim F$, il est équivalent de dire : $f$ est injective ; $f$ est surjective ; $f$ est bijective.
:::

:::exemple La dérivation
$P \mapsto P'$ est un endomorphisme de $\mathbb{K}_n[X]$ ($n \ge 1$). Son noyau est l'ensemble des polynômes constants, de dimension $1$. Son image est $\mathbb{K}_{n-1}[X]$, de dimension $n$. Et $1 + n = \dim\mathbb{K}_n[X]$.
:::

:::exemple Deux isomorphismes
• La transposition $M \mapsto M^{T}$ sur $\mathcal{M}_n(\mathbb{K})$ : elle est sa propre réciproque.
• $a_0 + a_1X + \dots + a_nX^n \mapsto (a_0, \dots, a_n)$, de $\mathbb{K}_n[X]$ sur $\mathbb{K}^{n+1}$.
:::

:::question Une application linéaire de ℝ³ dans ℝ² peut-elle être injective ?
Non : son rang est au plus $2$, donc son noyau est de dimension au moins $1$.
:::`
      },
      {
        title: '5. La matrice d\'une application linéaire',
        content: r`Une application linéaire est connue dès qu'on connaît les images des vecteurs d'une base. On les range dans un tableau.

:::definition
Soit $\mathcal{B} = (e_1, \dots, e_p)$ une base de $E$ et $\mathcal{C}$ une base de $F$. La matrice de $f$ dans ces bases a pour **colonne $j$** les coordonnées de $f(e_j)$ dans $\mathcal{C}$.
:::

Si $X$ est la colonne des coordonnées de $u$ et $Y$ celle de $f(u)$, alors $Y = AX$.

:::exemple
Sur $\mathbb{R}_2[X]$, la dérivation envoie $1$ sur $0$, $X$ sur $1$ et $X^2$ sur $2X$. Dans la base $(1, X, X^2)$ :
$$A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$$
Pour $P = 3 + 5X + X^2$, $A\begin{pmatrix} 3 \\ 5 \\ 1 \end{pmatrix} = \begin{pmatrix} 5 \\ 2 \\ 0 \end{pmatrix}$, et $P' = 5 + 2X$.
:::

:::theoreme Opérations
Soit $A$ et $B$ les matrices de $f$ et de $g$ (dans des bases compatibles).
• $\lambda f + \mu g$ a pour matrice $\lambda A + \mu B$.
• $g \circ f$ a pour matrice $BA$ : même ordre que la composition.
• $f$ est bijective si et seulement si $A$ est inversible, et $f^{-1}$ a pour matrice $A^{-1}$.
:::

On parle aussi du noyau et de l'image d'une matrice $A$ : $\text{Ker} A$ est l'ensemble des colonnes $X$ telles que $AX = 0$, et $\text{Im} A$ est engendrée par les colonnes de $A$.

:::attention
Les images vont en **colonnes**, pas en lignes. Pour vérifier, contrôle que $AX$ redonne bien $f(e_1)$ quand $X$ est la première colonne de l'identité.
:::`
      },
      {
        title: '6. Changer de base',
        content: r`:::definition Matrice de passage
Soit $\mathcal{B}$ l'ancienne base et $\mathcal{B}'$ la nouvelle. La matrice de passage $P$ de $\mathcal{B}$ à $\mathcal{B}'$ a pour colonnes les coordonnées des **nouveaux** vecteurs dans l'**ancienne** base. Elle est inversible.
:::

:::theoreme Formules de changement de base
Pour un vecteur de coordonnées $X$ dans $\mathcal{B}$ et $X'$ dans $\mathcal{B}'$ : $X = PX'$.

Pour un endomorphisme de matrice $A$ dans $\mathcal{B}$ et $A'$ dans $\mathcal{B}'$ :
$$A' = P^{-1}AP$$
Deux matrices liées ainsi sont dites **semblables**.
:::

:::demonstration de la seconde formule
1. Dans l'ancienne base, $Y = AX$, avec $X = PX'$ et $Y = PY'$.
2. Donc $PY' = APX'$, puis $Y' = (P^{-1}AP)X'$.
3. Cette égalité vaut pour tout $X'$ : la matrice dans $\mathcal{B}'$ est $P^{-1}AP$.
:::

:::exemple
Soit $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ et la nouvelle base $(1, 1)$, $(1, -1)$. On calcule $A(1, 1) = 3(1, 1)$ et $A(1, -1) = 1(1, -1)$. Dans cette base, la matrice est donc
$$A' = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$$
:::

La même application, vue dans une base bien choisie, devient diagonale. Reste à savoir comment trouver ces bons vecteurs.

:::remarque
Deux matrices semblables représentent le même endomorphisme. Elles ont donc le même rang et les mêmes valeurs propres.
:::

:::question La matrice de passage exprime-t-elle les nouveaux vecteurs ou les anciens ?
Les **nouveaux** vecteurs dans l'**ancienne** base. C'est ce qui donne $X = PX'$ : les anciennes coordonnées en fonction des nouvelles, à l'envers de ce qu'on attend.
:::`
      },
      {
        title: '7. Valeurs propres : les directions que la matrice ne change pas',
        content: r`:::definition
Soit $A \in \mathcal{M}_n(\mathbb{K})$. Le nombre $\lambda$ est une **valeur propre** de $A$ s'il existe une colonne $X \neq 0$ telle que $AX = \lambda X$. On dit que $X$ est un **vecteur propre** associé à $\lambda$.

Le **spectre** de $A$ est l'ensemble de ses valeurs propres.
:::

<svg class="geo-svg-figure" viewBox="0 0 410 246" width="410" height="246" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux vecteurs et leurs images par la matrice A. Le vecteur (1 ; 1) a pour image (3 ; 3), sur la même droite : c'est un vecteur propre pour la valeur propre 3. Le vecteur (1 ; 0) a pour image (2 ; 1), dans une autre direction : ce n'est pas un vecteur propre." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v09-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker><marker id="v09-b" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-bleu, #2563eb)"/></marker><marker id="v09-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><line x1="14" y1="177" x2="394" y2="177" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v09-g)"/><line x1="94.6" y1="232" x2="94.6" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v09-g)"/><line x1="42.8" y1="218.3" x2="296.1" y2="16.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="94.6" y1="177" x2="267.3" y2="39.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" marker-end="url(#v09-r)"/><line x1="94.6" y1="177" x2="152.2" y2="131.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.8" marker-end="url(#v09-b)"/><line x1="94.6" y1="177" x2="209.8" y2="131.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" marker-end="url(#v09-r)"/><line x1="94.6" y1="177" x2="152.2" y2="177" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.8" marker-end="url(#v09-b)"/><text x="136.1" y="121.1" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">u</text><text x="281.1" y="52.4" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="start">Au = 3u</text><text x="152.2" y="197" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">e</text><text x="217.8" y="137.2" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="start">Ae : autre direction</text></svg>

Sur la figure, $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. Le vecteur $(1, 1)$ garde sa direction : il est multiplié par $3$. Le vecteur $(1, 0)$ change de direction : il n'est pas propre.

:::theoreme Trouver les valeurs propres
Il est équivalent de dire :
1. $\lambda$ est valeur propre de $A$ ;
2. $A - \lambda I_n$ n'est pas inversible ;
3. $\text{rg}(A - \lambda I_n) < n$.

En taille $2$, on résout donc $(a - \lambda)(d - \lambda) - bc = 0$. Les valeurs propres d'une matrice **triangulaire** sont ses coefficients diagonaux.
:::

:::definition Sous-espace propre
$E_\lambda = \text{Ker}(A - \lambda I_n)$ contient les vecteurs propres associés à $\lambda$ et le vecteur nul. Sa dimension est au moins $1$.
:::

:::exemple Une matrice de taille 3, sans déterminant
$J = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ est de rang $1$ : elle n'est pas inversible, donc $0$ est valeur propre et $\dim E_0 = 3 - 1 = 2$. De plus, $J(1, 1, 1) = 3(1, 1, 1)$ : $3$ est aussi valeur propre.
:::

:::theoreme Liberté
Des vecteurs propres associés à des valeurs propres **distinctes** forment une famille libre. Plus généralement, en juxtaposant des bases de sous-espaces propres associés à des valeurs propres distinctes, on obtient une famille libre.
:::

:::demonstration pour deux vecteurs propres
1. Soit $AX = \alpha X$ et $AY = \beta Y$, avec $\alpha \neq \beta$, et $sX + tY = 0$.
2. On multiplie par $A$ : $s\alpha X + t\beta Y = 0$. On multiplie l'égalité de départ par $\beta$ : $s\beta X + t\beta Y = 0$.
3. On soustrait : $s(\alpha - \beta)X = 0$. Comme $X \neq 0$, $s = 0$, puis $t = 0$.

Le cas de $p$ vecteurs se démontre par récurrence, avec le même calcul.
:::

Donc une matrice de taille $n$ a **au plus $n$** valeurs propres, et la somme des dimensions des sous-espaces propres est au plus $n$.

Pour un endomorphisme $f$ : $\lambda$ est valeur propre s'il existe $u \neq 0$ tel que $f(u) = \lambda u$. Ce sont les valeurs propres de sa matrice dans n'importe quelle base.`
      },
      {
        title: '8. Quand une matrice est-elle diagonalisable, et à quoi ça sert ?',
        content: r`:::definition
$A$ est **diagonalisable** s'il existe une base formée de vecteurs propres de $A$. Autrement dit, $A = PDP^{-1}$, où les colonnes de $P$ sont ces vecteurs propres et où $D$ est diagonale, avec les valeurs propres **dans le même ordre**.
:::

:::theoreme Critère
$A \in \mathcal{M}_n(\mathbb{K})$ est diagonalisable si et seulement si la somme des dimensions de ses sous-espaces propres est égale à $n$.
:::

| Ce que tu constates | Conclusion |
| --- | --- |
| $n$ valeurs propres distinctes | diagonalisable |
| somme des $\dim E_\lambda$ égale à $n$ | diagonalisable |
| somme des $\dim E_\lambda$ inférieure à $n$ | non diagonalisable |
| symétrique à coefficients réels | diagonalisable (chapitre VB-10) |

:::exemple
La matrice $J$ de la partie 7 a deux valeurs propres seulement, mais $\dim E_0 + \dim E_3 = 2 + 1 = 3$ : elle est diagonalisable.
:::

:::contre-exemple
$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a pour seule valeur propre $1$, et $E_1 = \text{Vect}((1, 0))$ est de dimension $1 < 2$ : elle n'est pas diagonalisable.
:::

:::propriete Puissances
Si $A = PDP^{-1}$, alors $A^k = PD^kP^{-1}$ pour tout $k \in \mathbb{N}$.
:::

:::demonstration
$A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}$, car $P^{-1}P = I_n$. On continue par récurrence.
:::

**Application aux évolutions.** Si $U_{n+1} = AU_n$, on décompose $U_0$ sur des vecteurs propres : $U_0 = aX_1 + bX_2$. Alors $U_n = a\lambda_1^nX_1 + b\lambda_2^nX_2$. Pas besoin d'inverser $P$.

:::exemple Sains et malades
Au chapitre VB-08, $M = \begin{pmatrix} 0{,}9 & 0{,}4 \\ 0{,}1 & 0{,}6 \end{pmatrix}$. Ses valeurs propres sont $1$, avec $(0{,}8 ; 0{,}2)$, et $0{,}5$, avec $(1 ; -1)$. En partant de $U_0 = (1 ; 0) = (0{,}8 ; 0{,}2) + 0{,}2(1 ; -1)$ :
$$U_n = \begin{pmatrix} 0{,}8 \\ 0{,}2 \end{pmatrix} + 0{,}2 \times 0{,}5^n\begin{pmatrix} 1 \\ -1 \end{pmatrix}$$
La valeur propre $1$ donne l'état stable, et $0{,}5$ la vitesse à laquelle on s'en rapproche.
:::

:::question Une matrice qui a une seule valeur propre λ peut-elle être diagonalisable ?
Seulement si $A = \lambda I_n$. En effet, on aurait $A = P(\lambda I_n)P^{-1} = \lambda I_n$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : montrer qu\'une famille est une base',
        example: r`Montrer que $u_1 = (1, 1, 0)$, $u_2 = (0, 1, 1)$, $u_3 = (1, 0, 1)$ forment une base de $\mathbb{R}^3$.`,
        steps: [
          r`**Écrire la liberté.** $au_1 + bu_2 + cu_3 = 0$ donne $a + c = 0$, $a + b = 0$, $b + c = 0$.`,
          r`**Résoudre.** $c = -a$ et $b = -a$, puis $b + c = -2a = 0$. Donc $a = b = c = 0$ : la famille est libre.`,
          r`**Conclure avec la dimension.** Trois vecteurs libres dans $\mathbb{R}^3$, de dimension $3$ : c'est une base.`
        ]
      },
      {
        title: 'Méthode : déterminer noyau, image et rang',
        example: r`Soit $f(x, y, z) = (x + y,\ y + z,\ x - z)$, de $\mathbb{R}^3$ dans $\mathbb{R}^3$. Déterminer $\text{Ker} f$, $\text{rg} f$ et une équation de $\text{Im} f$.`,
        steps: [
          r`**Noyau.** $x + y = 0$, $y + z = 0$, $x - z = 0$ donne $x = z = -y$. Donc $\text{Ker} f = \text{Vect}((1, -1, 1))$, de dimension $1$.`,
          r`**Rang.** D'après le théorème du rang, $\text{rg} f = 3 - 1 = 2$.`,
          r`**Image.** $f(e_1) = (1, 0, 1)$ et $f(e_2) = (1, 1, 0)$ ne sont pas colinéaires : ils forment une base de $\text{Im} f$.`,
          r`**Équation.** $a(1, 0, 1) + b(1, 1, 0) = (a + b,\ b,\ a)$ : l'image a pour équation $x = y + z$.`
        ]
      },
      {
        title: 'Méthode : étudier une application linéaire sur des polynômes',
        example: r`Montrer que $\varphi : P \mapsto P - P'$ est un isomorphisme de $\mathbb{R}_2[X]$ sur lui-même et donner sa matrice dans la base $(1, X, X^2)$.`,
        steps: [
          r`**Endomorphisme.** $\varphi(\lambda P + \mu Q) = \lambda\varphi(P) + \mu\varphi(Q)$ car la dérivation est linéaire. Si $P$ est de degré au plus $2$, $P - P'$ aussi.`,
          r`**Images de la base.** $\varphi(1) = 1$, $\varphi(X) = X - 1$, $\varphi(X^2) = X^2 - 2X$.`,
          r`**Matrice, en colonnes.** $\begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}$.`,
          r`**Isomorphisme.** Cette matrice est triangulaire, sans zéro sur la diagonale : elle est inversible, donc $\varphi$ est bijective.`,
          r`**Autre argument.** Si $P \neq 0$, $P'$ est de degré strictement plus petit que $P$, donc $P - P' \neq 0$ : le noyau est $\{0\}$. En dimension finie, cela suffit.`
        ]
      },
      {
        title: 'Méthode : diagonaliser une matrice et calculer ses puissances',
        example: r`Diagonaliser $A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}$ et en déduire $A^n$.`,
        steps: [
          r`**Valeurs propres.** $(4 - \lambda)(1 - \lambda) + 2 = \lambda^2 - 5\lambda + 6 = 0$ donne $\lambda = 2$ ou $\lambda = 3$. Deux valeurs distinctes en taille $2$ : $A$ est diagonalisable.`,
          r`**Vecteurs propres.** $E_2$ : $2x - 2y = 0$, donc $E_2 = \text{Vect}((1, 1))$. $E_3$ : $x - 2y = 0$, donc $E_3 = \text{Vect}((2, 1))$.`,
          r`**Écrire $P$ et $D$ dans le même ordre.** $P = \begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix}$, $D = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ et $P^{-1} = \begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix}$.`,
          r`**Puissances.** $A^n = PD^nP^{-1} = \begin{pmatrix} 2 \times 3^n - 2^n & 2^{n+1} - 2 \times 3^n \\ 3^n - 2^n & 2^{n+1} - 3^n \end{pmatrix}$.`,
          r`**Contrôler.** Pour $n = 0$, on trouve $I_2$ ; pour $n = 1$, on retrouve $A$.`
        ]
      }
    ],
    traps: [
      r`La réunion de deux sous-espaces n'est pas un sous-espace en général.`,
      r`$\mathbb{K}_n[X]$ est de dimension $n + 1$, pas $n$ : il ne faut pas oublier les constantes.`,
      r`Un vecteur propre est **non nul** par définition. Une valeur propre, elle, peut être nulle.`,
      r`Dans $A = PDP^{-1}$, l'ordre des colonnes de $P$ est celui des valeurs propres dans $D$.`,
      r`Avoir moins de $n$ valeurs propres ne prouve pas que $A$ n'est pas diagonalisable : compare la **somme des dimensions** à $n$.`,
      r`Une famille où les vecteurs sont deux à deux non colinéaires peut être liée : $(1, 0)$, $(0, 1)$, $(1, 1)$.`,
      r`Échelonner $A$ ne conserve pas ses valeurs propres. On échelonne $A - \lambda I_n$, avec $\lambda$ fixé.`
    ],
    recap: [
      r`Sous-espace : contient $0$ et stable par combinaison linéaire.`,
      r`Libre et le bon nombre de vecteurs : c'est une base.`,
      r`$\dim\text{Ker} f + \text{rg} f = \dim E$ ; $f$ injective $\iff \text{Ker} f = \{0\}$.`,
      r`Matrice de $f$ : images des vecteurs de la base, en colonnes. Composition : produit $BA$.`,
      r`Changement de base : $X = PX'$ et $A' = P^{-1}AP$.`,
      r`$\lambda$ valeur propre $\iff A - \lambda I_n$ non inversible.`,
      r`Diagonalisable $\iff$ somme des $\dim E_\lambda$ égale à $n$.`,
      r`$A^k = PD^kP^{-1}$ : c'est l'intérêt de la diagonalisation.`
    ],
    flashcards: [
      { q: r`Que dit le théorème du rang pour $f : \mathbb{K}^p \to \mathbb{K}^n$ ?`, a: r`$\dim\text{Ker} f + \text{rg} f = p$.` },
      { q: r`Dimensions de $\mathbb{K}_n[X]$ et de $\mathcal{M}_{n,p}(\mathbb{K})$ ?`, a: r`$n + 1$ et $np$.` },
      { q: r`Pourquoi des polynômes non nuls de degrés distincts forment-ils une famille libre ?`, a: r`Dans une combinaison, le terme de plus haut degré ne peut pas être compensé.` },
      { q: r`Qu'est-ce qu'un isomorphisme ?`, a: r`Une application linéaire bijective.` },
      { q: r`Matrice de $g \circ f$ ?`, a: r`Le produit $BA$, avec $A$ matrice de $f$ et $B$ matrice de $g$.` },
      { q: r`Que contiennent les colonnes de la matrice de passage $P$ ?`, a: r`Les coordonnées des nouveaux vecteurs dans l'ancienne base.` },
      { q: r`Formule de changement de base pour un endomorphisme ?`, a: r`$A' = P^{-1}AP$.` },
      { q: r`Comment reconnaît-on les valeurs propres de $A$ ?`, a: r`$\lambda$ est valeur propre $\iff A - \lambda I_n$ n'est pas inversible.` },
      { q: r`Condition suffisante, simple, de diagonalisabilité en taille $n$ ?`, a: r`Avoir $n$ valeurs propres distinctes.` },
      { q: r`Puissances d'une matrice diagonalisable $A = PDP^{-1}$ ?`, a: r`$A^k = PD^kP^{-1}$.` },
      { q: r`Valeurs propres d'une matrice triangulaire ?`, a: r`Ses coefficients diagonaux.` }
    ]
  };
})();
