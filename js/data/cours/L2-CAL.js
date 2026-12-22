/**
 * Cours L2-CAL : calcul différentiel à plusieurs variables. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-CAL'] = {
    title: r`L2-CAL : Calcul différentiel à plusieurs variables, gradient et extremums`,
    domain: 'Calcul Différentiel',
    intro: r`L'altitude d'un point d'une montagne dépend de deux nombres : sa longitude et sa latitude. En ce point, la pente n'est pas la même selon la direction où l'on marche. Il n'y a plus **une** dérivée, mais une par direction.

**La question du chapitre :** comment décrire toutes ces pentes d'un seul coup, et comment trouver les sommets, les fonds de vallée et les cols ? Un seul vecteur suffit à les résumer : le **gradient**.`,
    prerequis: [
      { id: 'L1-CNT', pour: 'limites, continuité et dérivée d\'une fonction d\'une variable' },
      { id: 'L1-TAY', pour: 'formule de Taylor-Young, notation $o$' },
      { id: 'L1-MAT', pour: 'produit de matrices' },
      { id: 'L2-SYM', pour: 'valeurs propres d\'une matrice symétrique réelle (classification des extremums)' }
    ],
    objectives: [
      r`Reconnaître un ouvert, un fermé, un bord.`,
      r`Montrer qu'une fonction de deux variables est continue, ou qu'elle n'a pas de limite.`,
      r`Calculer un gradient et une matrice jacobienne, et dire si une fonction est différentiable.`,
      r`Dériver une fonction composée avec la règle de la chaîne.`,
      r`Écrire un plan tangent et la tangente à une ligne de niveau.`,
      r`Trouver les points critiques et les classer avec la hessienne.`,
      r`Chercher un maximum ou un minimum sur un compact ou sous une contrainte.`
    ],
    keyPoints: [
      {
        title: r`1. Ouverts, fermés, bord`,
        content: r`On mesure la distance entre deux points de $\mathbb{R}^n$ avec la norme euclidienne $\|x\| = \sqrt{x_1^2 + \dots + x_n^2}$.

:::idee
Pour dériver en un point, il faut pouvoir bouger un peu dans **toutes** les directions sans sortir du domaine. C'est exactement ce que permet un ouvert.
:::

:::definition
• **Boule ouverte** de centre $a$ et de rayon $r > 0$ : $B(a, r) = \{x \in \mathbb{R}^n : \|x - a\| < r\}$.
• $U$ est **ouvert** si, pour tout $a \in U$, il existe $r > 0$ tel que $B(a, r) \subset U$.
• $F$ est **fermé** si son complémentaire est ouvert.
• L'**intérieur** $\mathring{K}$ est l'ensemble des points $a$ tels que $B(a, r) \subset K$ pour un certain $r > 0$.
• Le **bord** $\partial K$ est l'ensemble des points dont toute boule rencontre à la fois $K$ et son complémentaire.
:::

Si $K$ est fermé, il contient son bord : $K = \mathring{K} \cup \partial K$. De façon équivalente (admis), $F$ est fermé si toute suite de points de $F$ qui converge a sa limite dans $F$.

:::exemple Le disque
$K = \{(x, y) : x^2 + y^2 \le 1\}$ est fermé. Son intérieur est le disque sans le cercle, $\{x^2 + y^2 < 1\}$, et son bord est le cercle $\{x^2 + y^2 = 1\}$.
:::

:::propriete Reconnaître un ouvert ou un fermé (admis)
Si $f$ est continue sur $\mathbb{R}^n$, l'ensemble $\{f < c\}$ est ouvert ; les ensembles $\{f \le c\}$ et $\{f = c\}$ sont fermés.
:::

En pratique : inégalités strictes, ensemble ouvert ; inégalités larges ou égalités, ensemble fermé.

:::question L'ensemble $\{(x, y) : 0 < x \le 1\}$ est-il ouvert ? fermé ?
Ni l'un ni l'autre. Il contient le point de bord $(1, 0)$, autour duquel aucune boule ne reste dans l'ensemble : il n'est pas ouvert. La suite $\left(\frac{1}{n}, 0\right)$ est dans l'ensemble, mais sa limite $(0, 0)$ n'y est pas : il n'est pas fermé.
:::`
      },
      {
        title: r`2. Limites et continuité`,
        content: r`:::definition
Soit $U$ un ouvert de $\mathbb{R}^n$ et $a \in U$. La fonction $f : U \to \mathbb{R}$ est **continue** en $a$ si, pour tout $\varepsilon > 0$, il existe $\delta > 0$ tel que
$$\|x - a\| < \delta \Rightarrow |f(x) - f(a)| < \varepsilon.$$
On définit $\lim_{x \to a} f(x) = \ell$ de la même façon, avec $\ell$ à la place de $f(a)$ et $x \neq a$.
:::

La définition est la même qu'en dimension $1$. Mais $x$ peut maintenant s'approcher de $a$ par **une infinité de chemins**, et la limite doit être la même pour tous.

:::propriete
Les sommes, produits, quotients (à dénominateur non nul) et composées de fonctions continues sont continus. Les polynômes en $x_1, \dots, x_n$ sont donc continus.
:::

Le calcul direct ne pose de difficulté qu'aux points où la formule n'a pas de sens, comme $\frac{0}{0}$.

:::contre-exemple Pas de limite
Soit $f(x, y) = \frac{xy}{x^2 + y^2}$. Près de $(0, 0)$ :
• sur l'axe des abscisses, $f(t, 0) = 0$ ;
• sur la droite $y = x$, $f(t, t) = \frac{t^2}{2t^2} = \frac{1}{2}$.

Deux chemins donnent deux valeurs différentes : $f$ n'a pas de limite en $(0, 0)$.
:::

:::exemple Une limite prouvée par majoration
Soit $f(x, y) = \frac{x^2y}{x^2 + y^2}$. Comme $x^2 \le x^2 + y^2$, on a $|f(x, y)| \le |y|$, qui tend vers $0$. Donc $f(x, y) \to 0$ en $(0, 0)$, quel que soit le chemin.
:::

:::attention
Essayer des droites peut **réfuter** une limite, jamais la **prouver**. Pour $f(x, y) = \frac{x^2y}{x^4 + y^2}$, toutes les droites passant par l'origine donnent $0$, mais la parabole $y = x^2$ donne $\frac{x^4}{2x^4} = \frac{1}{2}$.
:::

:::question Comment utiliser les coordonnées polaires pour étudier une limite en $(0, 0)$ ?
On écrit $x = \rho\cos\theta$, $y = \rho\sin\theta$ et on cherche une majoration $|f| \le g(\rho)$ avec $g(\rho) \to 0$, **sans $\theta$**. Pour $\frac{x^2y}{x^2 + y^2}$, on trouve $\rho\cos^2\theta\sin\theta$, dont la valeur absolue est au plus $\rho$.
:::`
      },
      {
        title: r`3. Dérivées partielles, différentielle et gradient`,
        content: r`On fixe toutes les variables sauf une, et on dérive comme d'habitude.

:::definition Dérivées partielles
Soit $U$ un ouvert de $\mathbb{R}^2$ et $a = (x_0, y_0) \in U$. La dérivée partielle de $f$ par rapport à $x$ en $a$ est la dérivée en $x_0$ de $x \mapsto f(x, y_0)$. On la note $\frac{\partial f}{\partial x}(a)$. On définit $\frac{\partial f}{\partial y}(a)$ de même.

Le **gradient** est le vecteur $\nabla f(a) = \left(\frac{\partial f}{\partial x}(a), \frac{\partial f}{\partial y}(a)\right)$.
:::

:::exemple
$f(x, y) = x^2 + xy$. En dérivant par rapport à $x$, $y$ est une constante : $\frac{\partial f}{\partial x} = 2x + y$. De même, $\frac{\partial f}{\partial y} = x$. En $(1, 2)$, $\nabla f(1, 2) = (4, 1)$.
:::

Les dérivées partielles ne regardent que deux directions. On veut une approximation valable dans **toutes** les directions.

:::definition Fonction différentiable
$f : U \to \mathbb{R}$ est **différentiable** en $a$ s'il existe une application linéaire $df_a : \mathbb{R}^n \to \mathbb{R}$ telle que
$$f(a + h) = f(a) + df_a(h) + o(\|h\|).$$
:::

Près de $a$, une fonction différentiable ressemble donc à une fonction affine.

:::theoreme
Si $f$ est différentiable en $a$, alors $f$ est continue en $a$, ses dérivées partielles existent et
$$df_a(h) = \langle \nabla f(a), h \rangle = \sum_{i=1}^{n} h_i\, \frac{\partial f}{\partial x_i}(a).$$
:::

:::exemple Retour sur $f(x, y) = x^2 + xy$
$f(1 + h, 2 + k) = (1 + h)^2 + (1 + h)(2 + k) = 3 + (4h + k) + (h^2 + hk)$. La partie linéaire $4h + k$ est bien $\langle (4, 1), (h, k) \rangle$, et $h^2 + hk$ est négligeable devant $\|(h, k)\|$.
:::

:::theoreme Le critère pratique
Si les dérivées partielles de $f$ existent et sont **continues** sur $U$, on dit que $f$ est de **classe $\mathcal{C}^1$**. Elle est alors différentiable en tout point de $U$.
:::

:::demonstration en dimension $2$
1. On va de $(x_0, y_0)$ à $(x_0 + h, y_0 + k)$ en deux étapes : une variable après l'autre.
2. Le théorème des accroissements finis, appliqué à chaque étape, donne $\theta$ et $\theta'$ dans $]0 ; 1[$ tels que $f(x_0 + h, y_0 + k) - f(x_0, y_0)$ soit égal à
$$\begin{aligned} &h\,\frac{\partial f}{\partial x}(x_0 + \theta h, y_0 + k) \\ &\quad + k\,\frac{\partial f}{\partial y}(x_0, y_0 + \theta' k). \end{aligned}$$
3. Les dérivées partielles sont continues : ces deux valeurs tendent vers $\frac{\partial f}{\partial x}(a)$ et $\frac{\partial f}{\partial y}(a)$.
4. L'erreur commise en les remplaçant est donc $h\,\varepsilon_1 + k\,\varepsilon_2$ avec $\varepsilon_1, \varepsilon_2 \to 0$ : c'est un $o(\|(h, k)\|)$.
:::

:::contre-exemple Des dérivées partielles, mais pas de continuité
Soit $f(x, y) = \frac{xy}{x^2 + y^2}$ et $f(0, 0) = 0$. Comme $f(x, 0) = 0$ et $f(0, y) = 0$, les deux dérivées partielles en $(0, 0)$ existent et sont nulles. Pourtant, $f$ n'est même pas continue en $(0, 0)$ (partie 2).
:::

On a donc, dans cet ordre et sans réciproque : classe $\mathcal{C}^1$, puis différentiable, puis continue et dérivable partiellement.

:::definition Matrice jacobienne
Si $f = (f_1, \dots, f_p)$ va de $U \subset \mathbb{R}^n$ dans $\mathbb{R}^p$, la matrice de sa différentielle est
$$J_f(a) = \left(\frac{\partial f_i}{\partial x_j}(a)\right)_{1 \le i \le p,\ 1 \le j \le n}.$$
Il y a une ligne par composante et une colonne par variable.
:::

:::question Quelle est la matrice jacobienne de $f(x, y) = (xy, x + y^2)$ ?
$J_f(x, y) = \begin{pmatrix} y & x \\ 1 & 2y \end{pmatrix}$. La première ligne est le gradient de $xy$, la seconde celui de $x + y^2$.
:::`
      },
      {
        title: r`4. Composer : la règle de la chaîne`,
        content: r`:::theoreme Différentielle d'une composée
Si $f$ est différentiable en $a$ et $g$ différentiable en $f(a)$, alors $g \circ f$ est différentiable en $a$ et
$$d(g \circ f)_a = dg_{f(a)} \circ df_a.$$
Avec les matrices : $J_{g \circ f}(a) = J_g(f(a)) \times J_f(a)$.
:::

:::corollaire Les deux formes utiles
• **Le long d'une courbe** $\gamma(t) = (x(t), y(t))$ :
$$\frac{d}{dt} f(\gamma(t)) = \langle \nabla f(\gamma(t)), \gamma'(t) \rangle.$$
• **Changement de variables** : si $g(u, v) = f(x(u, v), y(u, v))$,
$$\frac{\partial g}{\partial u} = \frac{\partial f}{\partial x}\,\frac{\partial x}{\partial u} + \frac{\partial f}{\partial y}\,\frac{\partial y}{\partial u}.$$
:::

On additionne sur tous les chemins qui relient $u$ à $f$ : un par $x$, un par $y$.

:::exemple En polaires
Pour $g(r, \theta) = f(r\cos\theta, r\sin\theta)$ :
$$\begin{aligned} \frac{\partial g}{\partial r} &= \cos\theta\,\frac{\partial f}{\partial x} + \sin\theta\,\frac{\partial f}{\partial y}, \\ \frac{\partial g}{\partial \theta} &= -r\sin\theta\,\frac{\partial f}{\partial x} + r\cos\theta\,\frac{\partial f}{\partial y}. \end{aligned}$$
Contrôle avec $f(x, y) = x^2 + y^2$, donc $g(r, \theta) = r^2$ : la première ligne donne $2r\cos^2\theta + 2r\sin^2\theta = 2r$, et la seconde $0$.
:::

Avec la courbe $\gamma(t) = a + tv$, on obtient la pente dans n'importe quelle direction.

:::definition Dérivée selon un vecteur
La dérivée de $f$ en $a$ selon le vecteur $v$ est $D_vf(a) = \lim_{t \to 0} \frac{f(a + tv) - f(a)}{t}$. Si $f$ est différentiable en $a$, elle vaut $\langle \nabla f(a), v \rangle$.
:::

:::propriete Sens du gradient
Si $\nabla f(a) \neq 0$, le gradient indique la direction de **plus forte croissance** de $f$ en $a$. Dans cette direction, la pente vaut $\|\nabla f(a)\|$.
:::

:::demonstration
Pour $\|v\| = 1$, l'inégalité de Cauchy-Schwarz donne $D_vf(a) = \langle \nabla f(a), v \rangle \le \|\nabla f(a)\|$. Il y a égalité quand $v = \frac{\nabla f(a)}{\|\nabla f(a)\|}$.
:::

:::question Quelle est la pente de $f(x, y) = x^2 + xy$ en $(1, 2)$ dans la direction du vecteur unitaire $\left(\frac{3}{5}, -\frac{4}{5}\right)$ ?
$\nabla f(1, 2) = (4, 1)$, donc la pente est $4 \times \frac{3}{5} - 1 \times \frac{4}{5} = \frac{8}{5}$. La pente maximale en ce point est $\sqrt{4^2 + 1^2} = \sqrt{17} \approx 4{,}1$.
:::`
      },
      {
        title: r`5. Plan tangent et lignes de niveau`,
        content: r`Une fonction de deux variables se représente de deux façons : par une **surface** dans l'espace ou, comme sur une carte, par des **lignes de niveau** dans le plan.

Dans cette partie, $f$ est de classe $\mathcal{C}^1$ sur un ouvert $U$ de $\mathbb{R}^2$ et $a = (x_0, y_0) \in U$.

:::definition Plan tangent
Le **plan tangent** à la surface $z = f(x, y)$ au-dessus de $a$ est le graphe de l'approximation affine de $f$ en $a$ :
$$\begin{aligned} z = f(a) &+ \frac{\partial f}{\partial x}(a)\,(x - x_0) \\ &+ \frac{\partial f}{\partial y}(a)\,(y - y_0). \end{aligned}$$
:::

:::definition Ligne de niveau
La **ligne de niveau** $c$ est l'ensemble des points $(x, y)$ de $U$ où $f(x, y) = c$.
:::

<svg class="geo-svg-figure" viewBox="0 0 405 250" width="405" height="250" style="width:100%; max-width:405px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Lignes de niveau de f(x, y) = x² + 2y² : trois ellipses emboîtées. Au point a = (2 ; 1) de la ligne de niveau 6, le gradient est perpendiculaire à la tangente et dirigé vers l'extérieur, où f est plus grande." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="125" x2="359.4" y2="125" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="365,125 357.7,128.3 357.7,121.7" fill="var(--text-muted, #64748b)"/><line x1="185" y1="245" x2="185" y2="13.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="185,8 188.3,15.3 181.7,15.3" fill="var(--text-muted, #64748b)"/><ellipse cx="185" cy="125" rx="52" ry="36.8" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><ellipse cx="185" cy="125" rx="90.1" ry="63.7" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><ellipse cx="185" cy="125" rx="127.4" ry="90.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.3"/><line x1="229.2" y1="13.2" x2="356.6" y2="140.6" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="289" y1="73" x2="336.1" y2="25.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><polygon points="341,21 337.4,30.3 331.7,24.6" fill="var(--fig-rouge, #dc2626)"/><circle cx="289" cy="73" r="4" fill="var(--text-main, #0f172a)"/><text x="283" y="91" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="347" y="23" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">∇f(a)</text><text x="352.6" y="157.6" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="middle">tangente</text><text x="51.6" y="84.8" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="end">f = 6</text></svg>

:::theoreme Gradient et ligne de niveau
Si $\nabla f(a) \neq 0$, le gradient est **orthogonal** à la ligne de niveau passant par $a$. La tangente à cette ligne en $a$ a pour équation
$$\frac{\partial f}{\partial x}(a)(x - x_0) + \frac{\partial f}{\partial y}(a)(y - y_0) = 0.$$
:::

:::demonstration
On admet que la ligne de niveau est, près de $a$, une courbe régulière $\gamma$, avec $\gamma(t_0) = a$.
1. Pour tout $t$, $f(\gamma(t)) = c$ : cette fonction est constante.
2. On dérive avec la règle de la chaîne : $\langle \nabla f(a), \gamma'(t_0) \rangle = 0$.
3. Le vecteur $\gamma'(t_0)$ dirige la tangente : elle est donc orthogonale à $\nabla f(a)$.
:::

:::exemple
$f(x, y) = x^2 + y^2$ en $a = (3, 4)$ : $f(a) = 25$ et $\nabla f(a) = (6, 8)$.
• **Plan tangent** : $z = 25 + 6(x - 3) + 8(y - 4)$, soit $z = 6x + 8y - 25$.
• **Ligne de niveau** $25$ : c'est le cercle de centre $O$ et de rayon $5$. Sa tangente en $a$ est $6(x - 3) + 8(y - 4) = 0$, soit $3x + 4y = 25$.
:::

:::attention
Le plan tangent est un objet de l'**espace** (trois variables $x$, $y$, $z$). La tangente à une ligne de niveau est une droite du **plan** (deux variables).
:::

:::question Sur une carte de randonnée, les lignes de niveau sont très serrées à un endroit. Que peut-on dire du gradient de l'altitude ?
Sa norme est grande : l'altitude change beaucoup sur une courte distance, donc la pente est forte. Pour monter le plus vite, on marche perpendiculairement aux lignes de niveau.
:::`
      },
      {
        title: r`6. Dérivées secondes et formule de Taylor`,
        content: r`En dérivant deux fois, on obtient quatre dérivées secondes : $\frac{\partial^2 f}{\partial x^2}$, $\frac{\partial^2 f}{\partial y^2}$ et les deux dérivées **croisées**. L'ordre de dérivation compte-t-il ?

:::theoreme Théorème de Schwarz (admis)
Si $f$ est de **classe $\mathcal{C}^2$** sur l'ouvert $U$ (dérivées secondes continues), alors sur $U$, pour tous $i$ et $j$,
$$\frac{\partial^2 f}{\partial x_i\, \partial x_j} = \frac{\partial^2 f}{\partial x_j\, \partial x_i}.$$
:::

:::exemple
$f(x, y) = x^3y^2$. On dérive en $x$ puis en $y$ : $3x^2y^2$, puis $6x^2y$. On dérive en $y$ puis en $x$ : $2x^3y$, puis $6x^2y$. Les résultats sont égaux.
:::

:::contre-exemple Sans la classe $\mathcal{C}^2$
Soit $f(x, y) = \frac{xy(x^2 - y^2)}{x^2 + y^2}$ et $f(0, 0) = 0$. On calcule $\frac{\partial f}{\partial x}(0, y) = -y$ et $\frac{\partial f}{\partial y}(x, 0) = x$. En $(0, 0)$, les dérivées croisées valent donc $-1$ et $1$.
:::

:::definition Matrice hessienne
Si $f$ est de classe $\mathcal{C}^2$, sa **hessienne** en $a$ est la matrice $H_f(a) = \left(\frac{\partial^2 f}{\partial x_i\, \partial x_j}(a)\right)_{i,j}$. D'après le théorème de Schwarz, elle est **symétrique**.
:::

:::theoreme Taylor-Young à l'ordre 2 (admis)
Si $f$ est de classe $\mathcal{C}^2$ sur $U$ et $a \in U$, alors, quand $h \to 0$,
$$\begin{aligned} f(a + h) &= f(a) + \langle \nabla f(a), h \rangle \\ &\quad + \frac{1}{2}\, h^\top H_f(a)\, h + o(\|h\|^2). \end{aligned}$$
:::

C'est la formule de la dimension $1$ : le gradient remplace $f'$, et la hessienne remplace $f''$. En dimension $2$, avec $h = (h_1, h_2)$ et $H_f(a) = \begin{pmatrix} r & s \\ s & t \end{pmatrix}$, on a $h^\top H_f(a)\, h = r h_1^2 + 2s h_1h_2 + t h_2^2$.

:::question Quelle est la hessienne de $f(x, y) = x^2 + 3xy - y^2$ ?
$\begin{pmatrix} 2 & 3 \\ 3 & -2 \end{pmatrix}$ en tout point. Le coefficient $3$ apparaît deux fois, et le terme $x^2$ donne $2$, pas $1$.
:::`
      },
      {
        title: r`7. Extremums locaux : trouver et classer les points critiques`,
        content: r`:::definition
$f$ a un **minimum local** en $a$ s'il existe $\rho > 0$ tel que $f(x) \ge f(a)$ pour tout $x \in U$ avec $\|x - a\| < \rho$. Il est **strict** si $f(x) > f(a)$ pour $x \neq a$. On définit de même un maximum local. Un **extremum** est un minimum ou un maximum.
:::

:::theoreme Condition nécessaire
Soit $U$ un **ouvert** et $f : U \to \mathbb{R}$ différentiable en $a$. Si $f$ a un extremum local en $a$, alors $\nabla f(a) = 0$. On dit que $a$ est un **point critique**.
:::

:::demonstration
On suppose que $a$ est un maximum local (sinon, on remplace $f$ par $-f$). On note $e_i$ le $i$-ième vecteur de la base canonique.
1. Comme $U$ est ouvert, $g_i(t) = f(a + te_i)$ est définie pour $|t|$ petit, et $g_i(t) \le g_i(0)$.
2. $g_i$ est dérivable en $0$, avec $g_i'(0) = \frac{\partial f}{\partial x_i}(a)$.
3. Le quotient $\frac{g_i(t) - g_i(0)}{t}$ est négatif ou nul pour $t > 0$, donc $g_i'(0) \le 0$. Il est positif ou nul pour $t < 0$, donc $g_i'(0) \ge 0$.
4. Ainsi, $\frac{\partial f}{\partial x_i}(a) = 0$ pour tout $i$.
:::

La réciproque est fausse : le point critique peut être un **col**, où $f$ monte dans une direction et descend dans une autre.

<svg class="geo-svg-figure" viewBox="0 0 410 170" width="410" height="170" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Lignes de niveau et gradients autour d'un point critique. Minimum : les gradients s'éloignent du point. Maximum : ils pointent vers lui. Col : f augmente dans une direction et diminue dans l'autre, les lignes de niveau sont des hyperboles." xmlns="http://www.w3.org/2000/svg"><circle cx="68" cy="80" r="16" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><circle cx="68" cy="80" r="32" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><circle cx="68" cy="80" r="48" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><circle cx="205" cy="80" r="16" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><circle cx="205" cy="80" r="32" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><circle cx="205" cy="80" r="48" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="83.6" y1="95.6" x2="102.2" y2="114.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="106.2,118.2 98.7,115.3 103.3,110.7" fill="var(--fig-rouge, #dc2626)"/><line x1="52.4" y1="95.6" x2="33.8" y2="114.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="29.8,118.2 32.7,110.7 37.3,115.3" fill="var(--fig-rouge, #dc2626)"/><line x1="52.4" y1="64.4" x2="33.8" y2="45.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="29.8,41.8 37.3,44.7 32.7,49.3" fill="var(--fig-rouge, #dc2626)"/><line x1="83.6" y1="64.4" x2="102.2" y2="45.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="106.2,41.8 103.3,49.3 98.7,44.7" fill="var(--fig-rouge, #dc2626)"/><line x1="243.2" y1="118.2" x2="224.5" y2="99.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="220.6,95.6 228,98.4 223.4,103" fill="var(--fig-rouge, #dc2626)"/><line x1="166.8" y1="118.2" x2="185.5" y2="99.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="189.4,95.6 186.6,103 182,98.4" fill="var(--fig-rouge, #dc2626)"/><line x1="166.8" y1="41.8" x2="185.5" y2="60.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="189.4,64.4 182,61.6 186.6,57" fill="var(--fig-rouge, #dc2626)"/><line x1="243.2" y1="41.8" x2="224.5" y2="60.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="220.6,64.4 223.4,57 228,61.6" fill="var(--fig-rouge, #dc2626)"/><polyline points="379.9,113 375.9,108.2 372.4,104 369.5,100.1 367,96.6 365,93.4 363.4,90.5 362.2,87.7 361.4,85 360.9,82.5 360.7,80 360.9,77.5 361.4,75 362.2,72.3 363.4,69.5 365,66.6 367,63.4 369.5,59.9 372.4,56 375.9,51.8 379.9,47" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><polyline points="304.1,113 308.1,108.2 311.6,104 314.5,100.1 317,96.6 319,93.4 320.6,90.5 321.8,87.7 322.6,85 323.1,82.5 323.3,80 323.1,77.5 322.6,75 321.8,72.3 320.6,69.5 319,66.6 317,63.4 314.5,59.9 311.6,56 308.1,51.8 304.1,47" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><polyline points="309,42.1 313.8,46.1 318,49.6 321.9,52.5 325.4,55 328.6,57 331.5,58.6 334.3,59.8 337,60.6 339.5,61.1 342,61.3 344.5,61.1 347,60.6 349.7,59.8 352.5,58.6 355.4,57 358.6,55 362.1,52.5 366,49.6 370.2,46.1 375,42.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><polyline points="309,117.9 313.8,113.9 318,110.4 321.9,107.5 325.4,105 328.6,103 331.5,101.4 334.3,100.2 337,99.4 339.5,98.9 342,98.7 344.5,98.9 347,99.4 349.7,100.2 352.5,101.4 355.4,103 358.6,105 362.1,107.5 366,110.4 370.2,113.9 375,117.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><polyline points="385.1,105.1 382.1,99.6 379.8,94.4 378.2,89.4 377.3,84.7 377,80 377.3,75.3 378.2,70.6 379.8,65.6 382.1,60.4 385.1,54.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><polyline points="298.9,105.1 301.9,99.6 304.2,94.4 305.8,89.4 306.7,84.7 307,80 306.7,75.3 305.8,70.6 304.2,65.6 301.9,60.4 298.9,54.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><polyline points="316.9,36.9 322.4,39.9 327.6,42.2 332.6,43.8 337.3,44.7 342,45 346.7,44.7 351.4,43.8 356.4,42.2 361.6,39.9 367.1,36.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><polyline points="316.9,123.1 322.4,120.1 327.6,117.8 332.6,116.2 337.3,115.3 342,115 346.7,115.3 351.4,116.2 356.4,117.8 361.6,120.1 367.1,123.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6"/><line x1="305" y1="43" x2="379" y2="117" stroke="var(--text-muted, #64748b)" stroke-width="1.1"/><line x1="305" y1="117" x2="379" y2="43" stroke="var(--text-muted, #64748b)" stroke-width="1.1"/><line x1="346" y1="80" x2="390.4" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="396,80 388.7,83.3 388.7,76.7" fill="var(--fig-rouge, #dc2626)"/><line x1="338" y1="80" x2="293.6" y2="80" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="288,80 295.3,76.7 295.3,83.3" fill="var(--fig-rouge, #dc2626)"/><line x1="342" y1="26" x2="342" y2="70.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="342,76 338.7,68.7 345.3,68.7" fill="var(--fig-rouge, #dc2626)"/><line x1="342" y1="134" x2="342" y2="89.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><polygon points="342,84 345.3,91.3 338.7,91.3" fill="var(--fig-rouge, #dc2626)"/><circle cx="68" cy="80" r="4" fill="var(--text-main, #0f172a)"/><circle cx="205" cy="80" r="4" fill="var(--text-main, #0f172a)"/><circle cx="342" cy="80" r="4" fill="var(--text-main, #0f172a)"/><text x="68" y="160" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Minimum</text><text x="205" y="160" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Maximum</text><text x="342" y="160" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">Col</text></svg>

:::theoreme Classer avec les valeurs propres
Soit $f$ de classe $\mathcal{C}^2$ sur l'ouvert $U$, et $a$ un point critique. On regarde les valeurs propres de $H_f(a)$, qui sont réelles.
• Toutes $> 0$ : **minimum** local strict.
• Toutes $< 0$ : **maximum** local strict.
• Une $> 0$ et une $< 0$ : **point col**, pas d'extremum.
• Sinon (une valeur propre nulle, sans signes opposés) : on ne peut pas conclure.
:::

:::demonstration
**Minimum.** Soit $\lambda > 0$ la plus petite valeur propre de $H_f(a)$.
1. D'après le théorème spectral, $h^\top H_f(a)\, h \ge \lambda\|h\|^2$ pour tout $h$.
2. Comme $\nabla f(a) = 0$, la formule de Taylor-Young donne $f(a + h) - f(a) = \frac{1}{2}\, h^\top H_f(a)\, h + \|h\|^2\varepsilon(h)$, avec $\varepsilon(h) \to 0$.
3. Pour $\|h\|$ assez petit, $|\varepsilon(h)| \le \frac{\lambda}{4}$. Alors $f(a + h) - f(a) \ge \frac{\lambda}{4}\|h\|^2 > 0$ si $h \neq 0$.

**Maximum.** On remplace $f$ par $-f$.

**Col.** Si $v$ est un vecteur propre pour la valeur propre $\mu$, alors $f(a + tv) - f(a) = t^2\left(\frac{\mu}{2}\|v\|^2 + o(1)\right)$ a le signe de $\mu$ pour $t$ petit. Deux signes opposés donnent des valeurs plus grandes et des valeurs plus petites que $f(a)$.
:::

En dimension $2$, on n'a pas besoin de calculer les valeurs propres. On note $r = \frac{\partial^2 f}{\partial x^2}(a)$, $s = \frac{\partial^2 f}{\partial x \partial y}(a)$ et $t = \frac{\partial^2 f}{\partial y^2}(a)$. Le produit des valeurs propres est $rt - s^2$, et leur somme est $r + t$.

| Signe de $rt - s^2$ | Signe de $r$ | Nature du point critique |
|:---:|:---:|:---|
| $> 0$ | $> 0$ | minimum local strict |
| $> 0$ | $< 0$ | maximum local strict |
| $< 0$ | peu importe | point col |
| $0$ | peu importe | on ne peut pas conclure |

:::exemple Quand la hessienne ne suffit pas
$x^4 + y^4$, $-x^4 - y^4$ et $x^4 - y^4$ ont toutes une hessienne nulle en $(0, 0)$. La première y a un minimum, la deuxième un maximum et la troisième un col. Il faut alors étudier directement le signe de $f(x, y) - f(0, 0)$.
:::

:::question Quelle est la nature du point critique $(0, 0)$ de $f(x, y) = x^2 + 3xy + y^2$ ?
$r = 2$, $s = 3$, $t = 2$, donc $rt - s^2 = 4 - 9 = -5 < 0$ : c'est un col. On le vérifie : $f(x, 0) = x^2 > 0$ et $f(x, -x) = -x^2 < 0$. Pourtant, $r$ et $t$ sont positifs tous les deux.
:::`
      },
      {
        title: r`8. Extremums globaux sur un compact`,
        content: r`Un minimum local n'est pas toujours le plus petit de tous. Pour trouver la plus petite et la plus grande valeur, il faut d'abord savoir qu'elles existent.

:::theoreme Bornes atteintes (admis)
Une partie de $\mathbb{R}^n$ **fermée et bornée** est dite **compacte**. Une fonction **continue** sur un compact non vide $K$ est bornée et atteint ses bornes : elle a un minimum et un maximum sur $K$.
:::

:::contre-exemple Si $K$ n'est pas compact
Sur l'ouvert $x^2 + y^2 < 1$, $f(x, y) = x$ n'a ni maximum ni minimum : elle s'approche de $1$ sans jamais l'atteindre.
:::

:::methode Chercher sur $K = \mathring{K} \cup \partial K$
1. **Existence** : $f$ est continue et $K$ est compact.
2. **À l'intérieur** : un extremum est forcément un point critique. On les cherche tous.
3. **Sur le bord** : on paramètre le bord et on étudie une fonction d'une seule variable.
4. **On compare** toutes les valeurs trouvées. Inutile de calculer une hessienne.
:::

:::exemple
$f(x, y) = x + y$ sur le carré $[0 ; 1]^2$. Le gradient $(1, 1)$ ne s'annule jamais : les extremums sont sur le bord. Le minimum est $0$, atteint en $(0, 0)$, et le maximum est $2$, atteint en $(1, 1)$. Le gradient n'est pas nul en ces points.
:::

:::question Pourquoi un maximum atteint sur le bord peut-il avoir un gradient non nul ?
La démonstration de $\nabla f(a) = 0$ demande de pouvoir bouger des **deux** côtés de $a$. Au bord, certaines directions sortent du domaine. Le gradient peut donc pointer vers l'extérieur sans contradiction.
:::`
      },
      {
        title: r`9. Extremums sous contrainte : les multiplicateurs de Lagrange`,
        content: r`On cherche maintenant le minimum ou le maximum de $f$ seulement aux points qui vérifient une équation $g(x, y) = c$.

:::theoreme Condition de Lagrange (admis)
Soient $f$ et $g$ de classe $\mathcal{C}^1$ sur un ouvert $U$ de $\mathbb{R}^2$, et $\Gamma$ la courbe $g(x, y) = c$. Si $f$, restreinte à $\Gamma$, a un extremum local en $a$ et si $\nabla g(a) \neq 0$, alors il existe un réel $\lambda$ tel que
$$\nabla f(a) = \lambda\,\nabla g(a).$$
Ce réel est appelé **multiplicateur de Lagrange**.
:::

:::idee
On marche sur $\Gamma$. Tant que le chemin **traverse** les lignes de niveau de $f$, la valeur de $f$ augmente ou diminue. À un extremum, le chemin est tangent à une ligne de niveau. Les deux gradients sont alors orthogonaux à la même droite, donc colinéaires.
:::

<svg class="geo-svg-figure" viewBox="0 0 410 228" width="410" height="228" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercles de niveau de f(x, y) = x² + y² et droite de contrainte x + 2y = 5. Le cercle de niveau 5 est tangent à la droite au point (1 ; 2) : c'est le plus petit cercle qui touche la droite." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="205" x2="379.4" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="385,205 377.7,208.3 377.7,201.7" fill="var(--text-muted, #64748b)"/><line x1="60" y1="222" x2="60" y2="13.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="60,8 63.3,15.3 56.7,15.3" fill="var(--text-muted, #64748b)"/><polyline points="141.4,214.8 141.8,211.1 142,207.4 142,203.7 141.9,200 141.6,196.3 141.1,192.6 140.4,189 139.6,185.3 138.7,181.7 137.5,178.2 136.2,174.7 134.8,171.3 133.2,168 131.4,164.7 129.5,161.5 127.5,158.4 125.3,155.4 123,152.5 120.6,149.7 118,147 115.3,144.4 112.5,142 109.6,139.7 106.6,137.5 103.5,135.5 100.3,133.6 97,131.8 93.7,130.2 90.3,128.8 86.8,127.5 83.3,126.3 79.7,125.4 76,124.6 72.4,123.9 68.7,123.4 65,123.1 61.3,123 57.6,123 53.9,123.2 50.2,123.6" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><polyline points="188.8,220.5 189.3,214.7 189.6,208.8 189.7,202.9 189.5,197.1 189,191.2 188.2,185.4 187.2,179.6 185.9,173.9 184.4,168.2 182.6,162.6 180.5,157.1 178.2,151.7 175.7,146.4 172.9,141.3 169.9,136.2 166.7,131.3 163.3,126.6 159.6,122 155.8,117.5 151.7,113.3 147.5,109.2 143,105.4 138.4,101.7 133.7,98.3 128.8,95.1 123.7,92.1 118.6,89.3 113.3,86.8 107.9,84.5 102.4,82.4 96.8,80.6 91.1,79.1 85.4,77.8 79.6,76.8 73.8,76 67.9,75.5 62.1,75.3 56.2,75.4 50.3,75.7 44.5,76.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.3"/><polyline points="227.9,225.2 228.6,217.6 229,210 229.1,202.3 228.8,194.7 228.1,187.1 227.2,179.5 225.8,171.9 224.2,164.5 222.2,157.1 219.8,149.8 217.2,142.6 214.2,135.5 210.9,128.6 207.3,121.9 203.4,115.3 199.1,108.9 194.7,102.7 189.9,96.7 184.9,91 179.6,85.4 174,80.1 168.3,75.1 162.3,70.3 156.1,65.9 149.7,61.6 143.1,57.7 136.4,54.1 129.5,50.8 122.4,47.8 115.2,45.2 107.9,42.8 100.5,40.8 93.1,39.2 85.5,37.8 77.9,36.9 70.3,36.2 62.7,35.9 55,36 47.4,36.4 39.8,37.1" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><line x1="31" y1="45.5" x2="361.6" y2="210.8" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><line x1="118" y1="89" x2="143.9" y2="37.3" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><polygon points="147,31 146.6,41 139.3,37.3" fill="var(--fig-rouge, #dc2626)"/><circle cx="118" cy="89" r="4" fill="var(--text-main, #0f172a)"/><text x="107" y="114" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">(1 ; 2)</text><text x="155" y="37" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">∇f et ∇g colinéaires</text><text x="292" y="167" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="start">x + 2y = 5</text><text x="159.8" y="190.5" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">f = 5</text></svg>

:::exemple Un maximum sur un cercle
On cherche les extremums de $f(x, y) = x + y$ sur le cercle $x^2 + y^2 = 2$.
1. **Existence** : le cercle est compact et $f$ est continue. De plus, $\nabla g = (2x, 2y)$ ne s'annule pas sur le cercle.
2. **Condition** : $(1, 1) = \lambda(2x, 2y)$ impose $x = y$.
3. **Contrainte** : $2x^2 = 2$, donc $(1, 1)$ ou $(-1, -1)$.
4. **Comparaison** : $f(1, 1) = 2$ est le maximum et $f(-1, -1) = -2$ le minimum.
:::

:::attention
La condition est **nécessaire**, pas suffisante. Elle donne des candidats. Il faut ensuite justifier que l'extremum existe (par un compact ou par le comportement à l'infini), puis comparer les valeurs. Il faut aussi examiner à part les points de $\Gamma$ où $\nabla g = 0$.
:::

La démonstration générale, avec plusieurs contraintes, est faite en L3.

**Où chercher un extremum ? Selon le domaine :**

| Domaine | Méthode |
|:---|:---|
| Ouvert | Points critiques, puis hessienne ; résultat **local** |
| Compact | Points critiques intérieurs, puis bord ; on compare |
| Courbe $g(x, y) = c$ | On exprime une variable, ou on utilise Lagrange |

:::question On cherche le maximum de $xy$ sur la droite $x + y = 10$. Peut-on éviter Lagrange ?
Oui : la contrainte donne $y = 10 - x$, et on étudie $x(10 - x)$, maximal pour $x = 5$. Le maximum est $25$. Lagrange donne la même chose : $(y, x) = \lambda(1, 1)$, donc $x = y = 5$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier la différentiabilité en un point',
        example: r`Soit $f(x, y) = \frac{x^2y}{x^2 + y^2}$ si $(x, y) \neq (0, 0)$ et $f(0, 0) = 0$. Est-elle continue en $(0, 0)$ ? différentiable en $(0, 0)$ ?`,
        steps: [
          r`**Continuité.** $|f(x, y)| \le |y| \to 0 = f(0, 0)$, donc $f$ est continue en $(0, 0)$.`,
          r`**Dérivées partielles.** $f(x, 0) = 0$ et $f(0, y) = 0$, donc les deux dérivées partielles en $(0, 0)$ sont nulles.`,
          r`**Le seul candidat.** Si $f$ est différentiable, alors sa différentielle en $(0, 0)$ est nulle. Il faut donc savoir si $\frac{f(h, k)}{\|(h, k)\|}$ tend vers $0$.`,
          r`**Tester une droite.** Pour $h = k = t > 0$, $f(t, t) = \frac{t}{2}$ et $\|(t, t)\| = t\sqrt{2}$. Le quotient vaut $\frac{1}{2\sqrt{2}}$ : il ne tend pas vers $0$.`,
          r`**Conclusion.** $f$ est continue et a des dérivées partielles en $(0, 0)$, mais elle n'y est **pas** différentiable. Partout ailleurs, elle est de classe $\mathcal{C}^1$, donc différentiable.`
        ]
      },
      {
        title: 'Méthode : Plan tangent et tangente à une ligne de niveau',
        example: r`Soit $f(x, y) = x^2 + xy - y^2$. Donner le plan tangent à la surface au-dessus de $a = (1, 2)$, et la tangente en $a$ à la ligne de niveau passant par $a$.`,
        steps: [
          r`**Valeur et gradient.** $f(1, 2) = 1 + 2 - 4 = -1$. $\frac{\partial f}{\partial x} = 2x + y$ et $\frac{\partial f}{\partial y} = x - 2y$, donc $\nabla f(1, 2) = (4, -3)$.`,
          r`**Plan tangent.** $z = -1 + 4(x - 1) - 3(y - 2)$, soit $z = 4x - 3y + 1$.`,
          r`**Tangente à la ligne de niveau.** Elle est orthogonale au gradient : $4(x - 1) - 3(y - 2) = 0$, soit $4x - 3y + 2 = 0$.`,
          r`**Contrôle.** Au point $a$, le plan donne $z = 4 - 6 + 1 = -1 = f(a)$, et la droite donne $4 - 6 + 2 = 0$.`
        ]
      },
      {
        title: 'Méthode : Trouver et classer les points critiques en dimension 2',
        example: r`Classer les points critiques de $f(x, y) = x^3 + y^3 - 3xy$ sur $\mathbb{R}^2$.`,
        steps: [
          r`**Annuler le gradient.** $3x^2 - 3y = 0$ et $3y^2 - 3x = 0$, c'est-à-dire $y = x^2$ et $x = y^2$. Donc $x = x^4$, soit $x(x^3 - 1) = 0$.`,
          r`**Points critiques.** $x = 0$ donne $(0, 0)$ et $x = 1$ donne $(1, 1)$.`,
          r`**Dérivées secondes.** $r = 6x$, $s = -3$, $t = 6y$, donc $rt - s^2 = 36xy - 9$.`,
          r`**En $(0, 0)$.** $rt - s^2 = -9 < 0$ : c'est un point col.`,
          r`**En $(1, 1)$.** $rt - s^2 = 27 > 0$ et $r = 6 > 0$ : c'est un minimum local strict, de valeur $f(1, 1) = -1$.`,
          r`**Minimum global ?** Non : $f(x, 0) = x^3 \to -\infty$ quand $x \to -\infty$. Un seul minimum local n'est pas forcément un minimum global.`
        ]
      },
      {
        title: 'Méthode : Extremums d\'une fonction continue sur un disque fermé',
        example: r`Trouver le minimum et le maximum de $f(x, y) = x^2 + 2y^2 - x$ sur le disque $D = \{x^2 + y^2 \le 1\}$.`,
        steps: [
          r`**Existence.** $f$ est continue et $D$ est compact (fermé et borné) : le minimum et le maximum existent.`,
          r`**À l'intérieur.** $\nabla f = (2x - 1, 4y) = (0, 0)$ donne le seul point critique $\left(\frac{1}{2}, 0\right)$, qui est dans $D$. Sa valeur est $-\frac{1}{4}$.`,
          r`**Sur le bord.** On pose $x = \cos\theta$, $y = \sin\theta$ et $c = \cos\theta \in [-1 ; 1]$. Alors $f = c^2 + 2(1 - c^2) - c = 2 - c^2 - c$.`,
          r`**Étudier cette fonction.** Sa dérivée $-2c - 1$ s'annule en $c = -\frac{1}{2}$ : maximum $\frac{9}{4}$. Aux extrémités, on trouve $2$ pour $c = -1$ et $0$ pour $c = 1$.`,
          r`**Comparer.** Le minimum est $-\frac{1}{4}$, atteint en $\left(\frac{1}{2}, 0\right)$. Le maximum est $\frac{9}{4}$, atteint en $\left(-\frac{1}{2}, \pm\frac{\sqrt{3}}{2}\right)$, sur le bord, où le gradient $(-2, \pm 2\sqrt{3})$ n'est pas nul.`
        ]
      },
      {
        title: 'Méthode : Minimum sous contrainte par Lagrange et par substitution',
        example: r`Trouver le minimum de $f(x, y) = x^2 + y^2$ sous la contrainte $x + 2y = 5$.`,
        steps: [
          r`**Condition de Lagrange.** Avec $g(x, y) = x + 2y$, $\nabla g = (1, 2) \neq 0$. La condition $(2x, 2y) = \lambda(1, 2)$ donne $y = 2x$.`,
          r`**Utiliser la contrainte.** $x + 4x = 5$, donc $(x, y) = (1, 2)$ : c'est le seul candidat, et $f(1, 2) = 5$.`,
          r`**Existence.** $x^2 + y^2 \to +\infty$ quand on s'éloigne sur la droite. Le minimum est donc atteint, forcément au seul candidat. Il vaut $5$.`,
          r`**Contrôle par substitution.** $x = 5 - 2y$ donne $(5 - 2y)^2 + y^2 = 5y^2 - 20y + 25$, minimal en $y = 2$, de valeur $5$.`,
          r`**Interprétation.** $\sqrt{5}$ est la distance de l'origine à la droite, atteinte au pied de la perpendiculaire.`
        ]
      }
    ],
    traps: [
      r`Croire que l'existence des dérivées partielles entraîne la continuité : c'est faux pour $\frac{xy}{x^2 + y^2}$ en $(0, 0)$. La classe $\mathcal{C}^1$ suffit.`,
      r`Conclure qu'une limite existe après avoir testé seulement les droites : il faut une majoration valable pour tous les chemins.`,
      r`Croire que $\nabla f(a) = 0$ suffit pour avoir un extremum : $x^2 - y^2$ a un col en $(0, 0)$.`,
      r`Oublier le bord : sur un domaine fermé, un extremum peut être atteint au bord avec un gradient non nul.`,
      r`Conclure quand $rt - s^2 = 0$ : le test ne dit rien, et il faut étudier le signe de $f(x) - f(a)$.`,
      r`Confondre minimum local et minimum global, même quand il n'y a qu'un seul minimum local.`,
      r`Confondre le plan tangent à la surface (dans l'espace) et la tangente à une ligne de niveau (dans le plan).`,
      r`S'arrêter à la condition de Lagrange : elle est seulement nécessaire, et elle suppose $\nabla g(a) \neq 0$.`
    ],
    recap: [
      r`$\nabla f(a) = \left(\frac{\partial f}{\partial x}(a), \frac{\partial f}{\partial y}(a)\right)$ et $f(a + h) = f(a) + \langle \nabla f(a), h \rangle + o(\|h\|)$ si $f$ est différentiable en $a$.`,
      r`Classe $\mathcal{C}^1$ $\Rightarrow$ différentiable $\Rightarrow$ continue, sans réciproque.`,
      r`Règle de la chaîne : $J_{g \circ f}(a) = J_g(f(a))\, J_f(a)$, et $\frac{d}{dt}f(\gamma(t)) = \langle \nabla f(\gamma(t)), \gamma'(t) \rangle$.`,
      r`Le gradient est orthogonal aux lignes de niveau et indique la plus forte croissance.`,
      r`Plan tangent : $z = f(a) + \frac{\partial f}{\partial x}(a)(x - x_0) + \frac{\partial f}{\partial y}(a)(y - y_0)$.`,
      r`Classe $\mathcal{C}^2$ : les dérivées croisées sont égales, et la hessienne est symétrique.`,
      r`Extremum local sur un ouvert : $\nabla f(a) = 0$. Puis $rt - s^2 > 0$ : minimum si $r > 0$, maximum si $r < 0$ ; $rt - s^2 < 0$ : col.`,
      r`Fonction continue sur un compact : minimum et maximum existent. On cherche à l'intérieur, puis sur le bord.`,
      r`Sous la contrainte $g = c$ : $\nabla f(a) = \lambda\,\nabla g(a)$.`
    ],
    flashcards: [
      { q: r`Que dit le théorème de Schwarz, et sous quelle hypothèse ?`, a: r`Si $f$ est de classe $\mathcal{C}^2$ sur un ouvert, alors $\frac{\partial^2 f}{\partial x_i \partial x_j} = \frac{\partial^2 f}{\partial x_j \partial x_i}$.` },
      { q: r`Quelle condition nécessaire vérifie un extremum local d'une fonction différentiable sur un ouvert ?`, a: r`Le gradient s'annule : $\nabla f(a) = 0$ (point critique).` },
      { q: r`Comment démontre-t-on la condition $\nabla f(a) = 0$ ?`, a: r`Chaque fonction $t \mapsto f(a + te_i)$ a un extremum local en $0$, intérieur à son intervalle de définition, donc sa dérivée $\frac{\partial f}{\partial x_i}(a)$ y est nulle.` },
      { q: r`Comment classer un point critique avec $rt - s^2$ en dimension 2 ?`, a: r`$rt - s^2 > 0$ : extremum (minimum si $r > 0$, maximum si $r < 0$) ; $rt - s^2 < 0$ : point col ; $rt - s^2 = 0$ : on ne peut pas conclure.` },
      { q: r`Énoncer la règle de la chaîne avec les matrices jacobiennes.`, a: r`$J_{g \circ f}(a) = J_g(f(a))\, J_f(a)$.` },
      { q: r`Une fonction de classe $\mathcal{C}^1$ sur un ouvert est-elle différentiable ?`, a: r`Oui, en tout point de l'ouvert ; la réciproque est fausse.` },
      { q: r`Quand dit-on qu'une partie $U$ de $\mathbb{R}^n$ est ouverte ?`, a: r`Si, pour tout $a \in U$, il existe $r > 0$ tel que la boule ouverte $B(a, r)$ soit contenue dans $U$.` },
      { q: r`Quelle est l'équation du plan tangent à la surface $z = f(x, y)$ au-dessus de $a = (x_0, y_0)$ ?`, a: r`$z = f(a) + \frac{\partial f}{\partial x}(a)(x - x_0) + \frac{\partial f}{\partial y}(a)(y - y_0)$.` },
      { q: r`Quelle est la position du gradient par rapport à une ligne de niveau ?`, a: r`Si $\nabla f(a) \neq 0$, il est orthogonal à la tangente en $a$ à la ligne de niveau passant par $a$.` },
      { q: r`Que dit la condition de Lagrange ?`, a: r`Si $f$ restreinte à $\{g = c\}$ a un extremum local en $a$ et si $\nabla g(a) \neq 0$, alors $\nabla f(a) = \lambda\,\nabla g(a)$ pour un réel $\lambda$.` }
    ]
  };
})();
