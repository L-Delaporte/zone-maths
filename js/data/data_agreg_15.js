/**
 * Agrégation, chapitre 15 : calcul différentiel, extrema et sous-variétés.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-15';

  // Figure : contrainte (cercle) et lignes de niveau d'une forme linéaire, tangentes aux points d'extremum lié
  const FIG_LAGRANGE = `<svg viewBox="-110 -80 220 160" width="260" role="img" aria-label="Cercle de contrainte et droites de niveau parallèles : aux deux points où un extremum est atteint, la droite de niveau est tangente au cercle" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="0" cy="0" r="50"/><g stroke-width="0.8" stroke-dasharray="5 3"><line x1="-100" y1="50" x2="60" y2="-70"/><line x1="-80" y1="60" x2="80" y2="-60"/><line x1="-60" y1="70" x2="100" y2="-50"/></g><g stroke-width="1.5"><line x1="-23.3" y1="80" x2="110" y2="-20"/><line x1="-110" y1="20" x2="23.3" y2="-80"/></g><line x1="30" y1="40" x2="48" y2="64"/><polygon points="48,64 40.8,59.4 45.6,55.8" fill="currentColor"/><g fill="currentColor" stroke="none"><circle cx="30" cy="40" r="3.5"/><circle cx="-30" cy="-40" r="3.5"/></g></svg>`;

  const COURSE = {
    title: 'AG-15 : Calcul différentiel, extrema et sous-variétés',
    domain: 'Analyse',
    scope: 'both',
    objectives: [
      r`Calculer une différentielle par un développement limité, y compris pour des fonctions de matrices.`,
      r`Distinguer existence de dérivées partielles, différentiabilité et classe $\mathcal{C}^1$, avec des contre-exemples.`,
      r`Rechercher et caractériser les extrema d'une fonction de plusieurs variables.`,
      r`Énoncer et utiliser les théorèmes d'inversion locale et des fonctions implicites.`,
      r`Déterminer un espace tangent et résoudre un problème d'extrema liés (externe).`
    ],
    keyPoints: [
      {
        title: '1. Différentielle, dérivées partielles',
        content: r`Soit $U$ un ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}^p$ et $a \in U$. $f$ est **différentiable** en $a$ s'il existe une application linéaire $L : \mathbb{R}^n \to \mathbb{R}^p$ telle que
$$f(a + h) = f(a) + L(h) + o(\|h\|).$$
$L$ est unique, notée $\mathrm{d}f_a$. Sa matrice est la matrice **jacobienne** $\left(\frac{\partial f_i}{\partial x_j}(a)\right)$. La notion ne dépend pas du choix des normes.
Différentiable en $a$ $\implies$ continue en $a$, et $f$ admet en $a$ des dérivées selon tout vecteur : $D_vf(a) = \mathrm{d}f_a(v)$. Les réciproques sont fausses :
• $f(x, y) = \frac{xy}{x^2 + y^2}$, $f(0, 0) = 0$, a des dérivées partielles en $(0, 0)$ sans y être continue ;
• $f(x, y) = \frac{x^2y}{x^4 + y^2}$, $f(0, 0) = 0$, a une dérivée selon **tout** vecteur en $(0, 0)$, et vaut $\frac{1}{2}$ sur la parabole $y = x^2$ privée de l'origine : elle n'y est pas continue.
**Théorème.** $f$ est de classe $\mathcal{C}^1$ sur $U$ (c'est-à-dire différentiable, avec $a \mapsto \mathrm{d}f_a$ continue) si et seulement si toutes ses dérivées partielles existent et sont **continues** sur $U$. Une fonction peut être différentiable sans être de classe $\mathcal{C}^1$, déjà pour $n = 1$ : $x \mapsto x^2\sin\frac{1}{x}$.`
      },
      {
        title: '2. Calculs : composition, gradient, exemples matriciels',
        content: r`**Composition.** $\mathrm{d}(g \circ f)_a = \mathrm{d}g_{f(a)} \circ \mathrm{d}f_a$ : les jacobiennes se multiplient. En particulier, si $\varphi(t) = f(\gamma(t))$ avec $f$ à valeurs réelles, $\varphi'(t) = \langle \nabla f(\gamma(t)), \gamma'(t) \rangle$.
**Gradient.** Pour $f : U \to \mathbb{R}$ et un produit scalaire fixé, $\nabla f(a)$ est le vecteur tel que $\mathrm{d}f_a(h) = \langle \nabla f(a), h \rangle$. Il est orthogonal aux lignes de niveau et donne la direction de plus forte pente.
**Différentielles usuelles.**
• $f$ linéaire : $\mathrm{d}f_a = f$. $B$ bilinéaire : $\mathrm{d}B_{(a,b)}(h, k) = B(h, b) + B(a, k)$.
• $M \mapsto M^2$ : $H \mapsto MH + HM$. Attention, ce n'est $2MH$ que si $MH = HM$.
• $M \mapsto M^{-1}$ sur $GL_n(\mathbb{R})$ : $H \mapsto -M^{-1}HM^{-1}$.
• $\det$ : $\mathrm{d}(\det)_M(H) = \operatorname{tr}\big(\operatorname{com}(M)^{\mathsf T}H\big)$ ; en $I_n$, c'est la trace.
• $\exp$ sur $\mathcal{M}_n(\mathbb{R})$ : $\mathrm{d}(\exp)_0 = \mathrm{id}$ ; si $H$ commute avec $M$, $\mathrm{d}(\exp)_M(H) = e^MH$.
• $x \mapsto \langle Ax, x \rangle$ avec $A$ symétrique : gradient $2Ax$. La norme euclidienne est différentiable hors de $0$, de gradient $\frac{x}{\|x\|}$, et ne l'est pas en $0$.`
      },
      {
        title: '3. Inégalité des accroissements finis',
        content: r`Pour $f : U \to \mathbb{R}$ différentiable et $[a ; b] \subset U$, il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = \mathrm{d}f_c(b - a)$. Cette **égalité** est fausse pour une fonction à valeurs dans $\mathbb{R}^p$, $p \geq 2$ : penser à $t \mapsto (\cos t, \sin t)$ sur $[0 ; 2\pi]$.
**Théorème.** Si $f : U \to \mathbb{R}^p$ est différentiable, si $[a ; b] \subset U$ et si $\|\mathrm{d}f_x\| \leq k$ pour tout $x \in [a ; b]$, alors $\|f(b) - f(a)\| \leq k\|b - a\|$.
**Conséquences.**
• Sur un ouvert **convexe**, une différentielle bornée par $k$ donne une fonction $k$-lipschitzienne. La convexité (ou au moins la présence du segment) est indispensable.
• Sur un ouvert **connexe**, $f$ est constante si et seulement si $\mathrm{d}f = 0$.
• Passage à la limite : si $f_k \to f$ simplement et si $(\mathrm{d}f_k)$ converge uniformément sur tout compact vers $g$, alors $f$ est différentiable et $\mathrm{d}f = g$ (fonctions de classe $\mathcal{C}^1$ sur $U$).`
      },
      {
        title: r`4. Ordre supérieur : théorème de Schwarz et formules de Taylor`,
        content: r`**Théorème de Schwarz.** Si $f$ est de classe $\mathcal{C}^2$, alors $\frac{\partial^2f}{\partial x_i\partial x_j} = \frac{\partial^2f}{\partial x_j\partial x_i}$. L'hypothèse compte : pour $f(x, y) = xy\frac{x^2 - y^2}{x^2 + y^2}$, $f(0, 0) = 0$, les deux dérivées croisées existent en $(0, 0)$ et valent $1$ et $-1$.
La différentielle seconde $\mathrm{d}^2f_a$ est alors une forme bilinéaire symétrique. Pour $f$ à valeurs réelles, sa matrice est la **hessienne** $H_f(a) = \left(\frac{\partial^2f}{\partial x_i\partial x_j}(a)\right)$, et $h \mapsto \mathrm{d}^2f_a(h, h)$ est une forme quadratique.
**Taylor-Young** ($f$ de classe $\mathcal{C}^2$, résultat **local**) :
$$f(a + h) = f(a) + \mathrm{d}f_a(h) + \tfrac{1}{2}\mathrm{d}^2f_a(h, h) + o(\|h\|^2).$$
**Taylor avec reste intégral** ($f$ de classe $\mathcal{C}^2$, $[a, a + h] \subset U$, résultat **global**) :
$$f(a + h) = f(a) + \mathrm{d}f_a(h) + \int_0^1(1 - t)\,\mathrm{d}^2f_{a + th}(h, h)\,\mathrm{d}t.$$
Toutes deux s'obtiennent à partir de la fonction d'une variable $t \mapsto f(a + th)$.
**Surfaces.** Pour $z = f(x, y)$, le plan tangent en $a$ a pour équation $z = f(a) + \mathrm{d}f_a(m - a)$. Au voisinage de $a$, la surface est d'un seul côté de ce plan si $H_f(a)$ est définie ; elle le traverse si $H_f(a)$ est de signature $(1, 1)$.`
      },
      {
        title: '5. Extrema locaux',
        content: r`Soit $f : U \to \mathbb{R}$, avec $U$ **ouvert**, et $a \in U$.
• **Condition nécessaire d'ordre 1.** Si $f$ est différentiable en $a$ et y a un extremum local, alors $\mathrm{d}f_a = 0$ ($a$ est un point critique). Sur un domaine non ouvert, il faut étudier la frontière à part.
• **Condition nécessaire d'ordre 2** ($f$ de classe $\mathcal{C}^2$). Si $a$ est un minimum local, $H_f(a)$ est positive.
• **Condition suffisante d'ordre 2.** Si $a$ est un point critique et si $H_f(a)$ est définie positive (resp. négative), alors $a$ est un minimum (resp. maximum) local strict. Si $H_f(a)$ a deux valeurs propres de signes contraires, $a$ n'est pas un extremum (point col).
• Si $H_f(a)$ est positive mais dégénérée, on ne peut pas conclure : $x^2 + y^4$ a un minimum en $(0, 0)$, $x^2 + y^3$ n'en a pas.
**Deux variables** : avec $r = \frac{\partial^2f}{\partial x^2}(a)$, $s = \frac{\partial^2f}{\partial x\partial y}(a)$, $t = \frac{\partial^2f}{\partial y^2}(a)$, il y a un extremum si $rt - s^2 > 0$ (minimum si $r > 0$, maximum si $r < 0$), un col si $rt - s^2 < 0$.
**Extrema globaux.** L'existence vient d'ordinaire de la compacité, ou de la condition $f(x) \to +\infty$ quand $\|x\| \to +\infty$ (sur un fermé non borné). On compare ensuite les valeurs aux points critiques et sur la frontière.`
      },
      {
        title: r`6. Fonctions convexes de plusieurs variables`,
        scope: 'externe',
        content: r`Soit $\Omega$ un ouvert **convexe** de $\mathbb{R}^n$ et $f : \Omega \to \mathbb{R}$.
• Si $f$ est de classe $\mathcal{C}^1$, sont équivalents : $f$ convexe ; $f(y) \geq f(x) + \langle \nabla f(x), y - x \rangle$ pour tous $x, y$ (le graphe est au-dessus de ses hyperplans tangents) ; $\langle \nabla f(y) - \nabla f(x), y - x \rangle \geq 0$ pour tous $x, y$ (gradient monotone).
• Si $f$ est de classe $\mathcal{C}^2$ : $f$ est convexe si et seulement si $H_f(x)$ est positive pour tout $x$. Si $H_f(x)$ est définie positive partout, $f$ est strictement convexe ; la réciproque est fausse ($x^4$).
• **Tout point critique d'une fonction convexe est un minimum global.** Une fonction strictement convexe a au plus un minimum.
• Une fonction convexe sur un ouvert convexe de $\mathbb{R}^n$ est continue, et même localement lipschitzienne.
**Exemple fondamental.** Pour $A \in \mathcal{S}_n^{++}(\mathbb{R})$ et $b \in \mathbb{R}^n$, $J(x) = \frac{1}{2}\langle Ax, x \rangle - \langle b, x \rangle$ a pour unique minimum la solution de $Ax = b$. C'est la base de la méthode du gradient.`
      },
      {
        title: '7. Inversion locale et fonctions implicites',
        content: r`**Théorème d'inversion locale.** Soit $f : U \to \mathbb{R}^n$ de classe $\mathcal{C}^k$ ($k \geq 1$) sur un ouvert $U$ de $\mathbb{R}^n$, et $a \in U$ tel que $\mathrm{d}f_a$ soit inversible. Il existe un ouvert $V \ni a$ et un ouvert $W \ni f(a)$ tels que $f$ induise un $\mathcal{C}^k$-difféomorphisme de $V$ sur $W$, avec $\mathrm{d}(f^{-1})_{f(x)} = (\mathrm{d}f_x)^{-1}$.
**Version globale.** $f$ de classe $\mathcal{C}^k$ sur $U$ est un $\mathcal{C}^k$-difféomorphisme de $U$ sur l'ouvert $f(U)$ si et seulement si $f$ est **injective** et $\mathrm{d}f_x$ inversible pour tout $x \in U$. L'injectivité ne résulte pas de la seconde condition : $(x, y) \mapsto (e^x\cos y, e^x\sin y)$.
**Théorème des fonctions implicites.** Soit $F : U \subset \mathbb{R}^p \times \mathbb{R}^q \to \mathbb{R}^q$ de classe $\mathcal{C}^k$ et $(a, b) \in U$ tel que $F(a, b) = 0$ et $\partial_yF(a, b)$ soit **inversible**. Il existe des ouverts $A \ni a$, $B \ni b$ et une unique fonction $\varphi : A \to B$, de classe $\mathcal{C}^k$, tels que, pour $(x, y) \in A \times B$, $F(x, y) = 0 \iff y = \varphi(x)$. De plus
$$\mathrm{d}\varphi_x = -\big(\partial_yF(x, \varphi(x))\big)^{-1} \circ \partial_xF(x, \varphi(x)).$$
Pour $p = q = 1$ : $\varphi'(x) = -\frac{\partial_xF}{\partial_yF}(x, \varphi(x))$. À l'interne, ces deux théorèmes sont admis, mais leur énoncé et leur emploi sont au programme.`
      },
      {
        title: r`8. Sous-variétés de $\mathbb{R}^n$ et espace tangent`,
        scope: 'externe',
        content: r`Une partie non vide $M$ de $\mathbb{R}^n$ est une **sous-variété** de classe $\mathcal{C}^k$ et de dimension $d$ si, pour tout $a \in M$, il existe un ouvert $U \ni a$ de $\mathbb{R}^n$ vérifiant l'une des conditions équivalentes suivantes :
• **équation** : il existe $g : U \to \mathbb{R}^{n - d}$ de classe $\mathcal{C}^k$ telle que $M \cap U = g^{-1}(\{0\})$ et que $\mathrm{d}g_x$ soit surjective pour tout $x \in M \cap U$ ;
• **graphe** : à permutation près des coordonnées, $M \cap U$ est le graphe d'une fonction de classe $\mathcal{C}^k$ d'un ouvert de $\mathbb{R}^d$ dans $\mathbb{R}^{n-d}$ ;
• **paramétrisation** : il existe un ouvert $\omega$ de $\mathbb{R}^d$ et $\psi : \omega \to \mathbb{R}^n$ de classe $\mathcal{C}^k$, de différentielle partout injective, qui est un **homéomorphisme** de $\omega$ sur $M \cap U$ ;
• **redressement** : il existe un $\mathcal{C}^k$-difféomorphisme $\Phi$ de $U$ sur un ouvert de $\mathbb{R}^n$ tel que $\Phi(M \cap U) = \Phi(U) \cap (\mathbb{R}^d \times \{0\})$.
**Espace tangent** : $T_aM$ est l'ensemble des vecteurs $\gamma'(0)$, où $\gamma : \ ]-\varepsilon ; \varepsilon[\ \to \mathbb{R}^n$ est $\mathcal{C}^1$, à valeurs dans $M$, avec $\gamma(0) = a$. C'est un sous-espace vectoriel de dimension $d$ : $T_aM = \ker \mathrm{d}g_a = \operatorname{Im}\mathrm{d}\psi_{\psi^{-1}(a)}$.
**Exemples.** La sphère ($T_aS = a^{\perp}$) ; $SL_n(\mathbb{R})$, de dimension $n^2 - 1$, avec $T_I = \{\operatorname{tr} H = 0\}$ ; $O_n(\mathbb{R})$, de dimension $\frac{n(n-1)}{2}$, avec $T_I$ l'espace des matrices antisymétriques.
**Contre-exemples.** $\{xy = 0\}$ (croisement) et $\{y^2 = x^3\}$ (rebroussement) ne sont pas des sous-variétés de classe $\mathcal{C}^1$. Une courbe en forme de « 6 » a une paramétrisation injective et immersive, mais ce n'est pas un homéomorphisme sur son image.`
      },
      {
        title: '9. Extrema liés',
        scope: 'externe',
        content: r`**Théorème (multiplicateurs de Lagrange).** Soit $U$ un ouvert de $\mathbb{R}^n$, $f, g_1, \dots, g_p : U \to \mathbb{R}$ de classe $\mathcal{C}^1$ et $S = \{x \in U : g_1(x) = \dots = g_p(x) = 0\}$. Si la restriction de $f$ à $S$ a un extremum local en $a \in S$ et si les formes linéaires $\mathrm{d}(g_1)_a, \dots, \mathrm{d}(g_p)_a$ sont **linéairement indépendantes**, il existe des réels uniques $\lambda_1, \dots, \lambda_p$ tels que
$$\mathrm{d}f_a = \lambda_1\,\mathrm{d}(g_1)_a + \dots + \lambda_p\,\mathrm{d}(g_p)_a.$$

${FIG_LAGRANGE}

**Sens géométrique.** $\mathrm{d}f_a$ est nulle sur l'espace tangent $T_aS$ ; autrement dit, $\nabla f(a)$ est normal à $S$, et la ligne de niveau de $f$ passant par $a$ est tangente à $S$.
**Limites.**
• La condition est nécessaire, pas suffisante. L'existence d'un extremum se prouve à part (compacité de $S$, le plus souvent).
• L'indépendance ne peut pas être omise : sur $S = \{x^3 - y^2 = 0\}$, la fonction $f(x, y) = x$ a un minimum en $(0, 0)$, où $\mathrm{d}g = 0$ et $\mathrm{d}f \neq 0$.
**Applications** : théorème spectral (extrema de $\langle Ax, x \rangle$ sur la sphère), inégalités arithmético-géométrique, de Hölder et de Hadamard, distance d'un point à une sous-variété.`
      },
      {
        title: '10. Courbes planes',
        content: r`Soit $\gamma : I \to \mathbb{R}^2$ de classe $\mathcal{C}^k$. Un point est **régulier** si $\gamma'(t) \neq 0$, **birégulier** si $(\gamma'(t), \gamma''(t))$ est libre.
**Étude locale.** Soit $p$ le plus petit entier $\geq 1$ tel que $\gamma^{(p)}(t_0) \neq 0$ et $q > p$ le plus petit tel que $(\gamma^{(p)}(t_0), \gamma^{(q)}(t_0))$ soit libre. La tangente est dirigée par $\gamma^{(p)}(t_0)$, et :

| $p$ | $q$ | Nature du point |
| --- | --- | --- |
| impair | pair | ordinaire |
| impair | impair | inflexion |
| pair | impair | rebroussement de première espèce |
| pair | pair | rebroussement de seconde espèce |

**Longueur** d'un arc de classe $\mathcal{C}^1$ : $\int_a^b\|\gamma'(t)\|\,\mathrm{d}t$, invariante par changement de paramètre. L'**abscisse curviligne** est $s(t) = \int_{t_0}^t\|\gamma'(u)\|\,\mathrm{d}u$.
**Repère de Frenet** (arc régulier de classe $\mathcal{C}^2$, plan orienté) : $\vec T = \frac{\mathrm{d}\gamma}{\mathrm{d}s}$, $\vec N$ image de $\vec T$ par la rotation d'angle $\frac{\pi}{2}$, $\frac{\mathrm{d}\vec T}{\mathrm{d}s} = \kappa\vec N$, avec la **courbure**
$$\kappa = \frac{x'y'' - x''y'}{(x'^2 + y'^2)^{3/2}}.$$
Si $\kappa \neq 0$, le centre de courbure est $\gamma + \frac{1}{\kappa}\vec N$, centre du cercle osculateur. Pour un graphe $y = f(x)$, $\kappa = \frac{f''}{(1 + f'^2)^{3/2}}$.
**En polaires** $\rho = \rho(\theta)$ : $\mathrm{d}s = \sqrt{\rho^2 + \rho'^2}\,\mathrm{d}\theta$. Si la courbe passe par le pôle pour $\theta = \theta_0$ (et si $\rho$ ne s'annule pas ailleurs au voisinage), sa tangente en ce point est la droite d'angle polaire $\theta_0$.`
      }
    ],
    methods: [
      {
        title: 'Rechercher les extrema d\'une fonction de deux variables',
        example: r`$f(x, y) = x^3 + y^3 - 3xy$ sur $\mathbb{R}^2$, puis sur le carré $[0 ; 2]^2$.`,
        steps: [
          r`**1. Points critiques.** $\frac{\partial f}{\partial x} = 3(x^2 - y)$ et $\frac{\partial f}{\partial y} = 3(y^2 - x)$. On obtient $y = x^2$ et $x = x^4$, donc $(0, 0)$ et $(1, 1)$.`,
          r`**2. Hessienne.** $H_f(x, y) = \begin{pmatrix} 6x & -3 \\ -3 & 6y \end{pmatrix}$. En $(0, 0)$, le déterminant vaut $-9 < 0$ : point col. En $(1, 1)$, il vaut $27 > 0$ et $6 > 0$ : minimum local strict, de valeur $-1$.`,
          r`**3. Extrema globaux sur $\mathbb{R}^2$.** $f(x, 0) = x^3$ prend toutes les valeurs réelles : aucun extremum global. Un minimum local n'est pas forcément global.`,
          r`**4. Sur le carré.** Il est compact : les extrema existent. À l'intérieur, le seul candidat est $(1, 1)$, de valeur $-1$. Sur les bords : $f(x, 0) = x^3$ varie de $0$ à $8$ ; $f(x, 2) = x^3 - 6x + 8$ a pour minimum $8 - 4\sqrt 2 > 0$, en $x = \sqrt 2$, et pour maximum $8$, en $x = 0$. Les deux autres côtés s'en déduisent par symétrie. Donc $\min f = -1$ et $\max f = 8$.`,
          r`**5. Si la hessienne est dégénérée**, on revient à la définition : signe de $f(a + h) - f(a)$, restriction à des courbes bien choisies, ou développement à un ordre supérieur.`
        ]
      },
      {
        title: 'Appliquer le théorème des fonctions implicites et calculer un développement limité',
        example: r`L'équation $x^2 + xy + y^3 = 1$ au voisinage de $(0, 1)$.`,
        steps: [
          r`**1. Vérifier les hypothèses.** $F(x, y) = x^2 + xy + y^3 - 1$ est de classe $\mathcal{C}^{\infty}$, $F(0, 1) = 0$ et $\frac{\partial F}{\partial y}(0, 1) = 0 + 3 = 3 \neq 0$. Au voisinage de $(0, 1)$, l'équation équivaut à $y = \varphi(x)$, avec $\varphi$ de classe $\mathcal{C}^{\infty}$ et $\varphi(0) = 1$.`,
          r`**2. Dériver l'identité** $x^2 + x\varphi(x) + \varphi(x)^3 = 1$ : $2x + \varphi + x\varphi' + 3\varphi^2\varphi' = 0$. En $0$ : $1 + 3\varphi'(0) = 0$, donc $\varphi'(0) = -\frac{1}{3}$.`,
          r`**3. Dériver encore** : $2 + 2\varphi' + x\varphi'' + 6\varphi\varphi'^2 + 3\varphi^2\varphi'' = 0$. En $0$ : $2 - \frac{2}{3} + \frac{2}{3} + 3\varphi''(0) = 0$, donc $\varphi''(0) = -\frac{2}{3}$.`,
          r`**4. Conclure** par la formule de Taylor-Young : $\varphi(x) = 1 - \frac{x}{3} - \frac{x^2}{3} + o(x^2)$. On contrôle en reportant dans l'équation : les termes en $x$ et en $x^2$ s'annulent.`,
          r`**5. Bien choisir la variable.** On exprime $y$ en fonction de $x$ si $\frac{\partial F}{\partial y} \neq 0$, et $x$ en fonction de $y$ si $\frac{\partial F}{\partial x} \neq 0$. Si les deux sont nulles, le théorème ne dit rien.`
        ]
      },
      {
        title: 'Résoudre un problème d\'extrema liés (externe)',
        example: r`Extrema de $f(x, y, z) = xyz$ sur la sphère $S$ d'équation $x^2 + y^2 + z^2 = 3$.`,
        steps: [
          r`**1. Existence.** $S$ est compacte et $f$ continue : les extrema sont atteints.`,
          r`**2. Hypothèse d'indépendance.** Avec $g(x, y, z) = x^2 + y^2 + z^2 - 3$, $\nabla g = 2(x, y, z) \neq 0$ en tout point de $S$. Tout extremum vérifie donc $\nabla f = \lambda\nabla g$.`,
          r`**3. Système.** $yz = 2\lambda x$, $xz = 2\lambda y$, $xy = 2\lambda z$. En multipliant respectivement par $x$, $y$, $z$ : $xyz = 2\lambda x^2 = 2\lambda y^2 = 2\lambda z^2$.`,
          r`**4. Résolution.** Si $\lambda = 0$, alors $xyz = 0$ et $f$ vaut $0$. Sinon $x^2 = y^2 = z^2 = 1$ et $f = \pm 1$.`,
          r`**5. Conclusion.** $\max f = 1$ et $\min f = -1$. On retrouve l'inégalité $x^2y^2z^2 \leq \left(\frac{x^2 + y^2 + z^2}{3}\right)^3$, d'abord sur $S$, puis partout par homogénéité.`
        ]
      }
    ],
    developments: [
      {
        title: r`Théorème d'inversion locale et théorème des fonctions implicites`,
        scope: 'externe',
        lessons: agregLecons([205, 214, 215], []),
        statement: r`**Inversion locale.** Soit $U$ un ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}^n$ de classe $\mathcal{C}^1$ et $a \in U$ tel que $\mathrm{d}f_a$ soit inversible. Il existe un ouvert $V \subset U$ contenant $a$ et un ouvert $W$ contenant $f(a)$ tels que $f$ induise une bijection de $V$ sur $W$, dont la réciproque est de classe $\mathcal{C}^1$.
**Fonctions implicites.** Soit $F$ de classe $\mathcal{C}^1$ sur un ouvert de $\mathbb{R}^p \times \mathbb{R}^q$, à valeurs dans $\mathbb{R}^q$, telle que $F(a, b) = 0$ et que $\partial_yF(a, b)$ soit inversible. Il existe des ouverts $A \ni a$ et $B \ni b$ et une fonction $\varphi : A \to B$ de classe $\mathcal{C}^1$ tels que, pour $(x, y) \in A \times B$ : $F(x, y) = 0 \iff y = \varphi(x)$.`,
        proof: r`**Réduction.** Quitte à remplacer $f$ par $x \mapsto (\mathrm{d}f_a)^{-1}\big(f(a + x) - f(a)\big)$, obtenue en composant $f$ avec des bijections affines, on suppose $a = 0$, $f(0) = 0$ et $\mathrm{d}f_0 = \mathrm{id}$. On fixe une norme sur $\mathbb{R}^n$.

**Étape 1 : une contraction.** Posons $g(x) = x - f(x)$, de classe $\mathcal{C}^1$, avec $\mathrm{d}g_0 = 0$. Par continuité de $\mathrm{d}g$, il existe $\rho > 0$ tel que la boule fermée $\overline B(0, \rho)$ soit contenue dans $U$ et que $\|\mathrm{d}g_x\| \leq \frac{1}{2}$ pour tout $x \in \overline B(0, \rho)$. Cette boule est convexe : par l'inégalité des accroissements finis, $g$ y est $\frac{1}{2}$-lipschitzienne. De plus, pour $x \in \overline B(0, \rho)$, $\mathrm{d}f_x = \mathrm{id} - \mathrm{d}g_x$ est injective, donc inversible : si $\mathrm{d}f_x(h) = 0$, alors $\|h\| = \|\mathrm{d}g_x(h)\| \leq \frac{1}{2}\|h\|$, d'où $h = 0$.

**Étape 2 : bijectivité.** Soit $y \in W := B\left(0, \frac{\rho}{2}\right)$ (boule ouverte) et $h_y(x) = y + g(x)$. On a $f(x) = y \iff h_y(x) = x$. Pour $x \in \overline B(0, \rho)$,
$$\|h_y(x)\| \leq \|y\| + \|g(x) - g(0)\| < \frac{\rho}{2} + \frac{\rho}{2} = \rho.$$
Donc $h_y$ est une application $\frac{1}{2}$-contractante de $\overline B(0, \rho)$ dans elle-même. Cette boule fermée est un espace **complet** : par le théorème du point fixe, $h_y$ a un unique point fixe $x$, et l'inégalité stricte montre que $x \in B(0, \rho)$. Ainsi $f$ induit une bijection de $V := B(0, \rho) \cap f^{-1}(W)$ sur $W$. L'ensemble $V$ est ouvert, car $f$ est continue, et contient $0$.

**Étape 3 : la réciproque est continue.** Pour $x, x' \in V$, $x - x' = f(x) - f(x') + g(x) - g(x')$, donc $\|x - x'\| \leq \|f(x) - f(x')\| + \frac{1}{2}\|x - x'\|$, soit
$$\|x - x'\| \leq 2\|f(x) - f(x')\|.$$
Donc $f^{-1} : W \to V$ est $2$-lipschitzienne.

**Étape 4 : la réciproque est de classe $\mathcal{C}^1$.** Soit $y = f(x) \in W$ et $k$ tel que $y + k \in W$. Écrivons $y + k = f(x + h)$, avec $\|h\| \leq 2\|k\|$ d'après l'étape 3. Alors $k = f(x + h) - f(x) = \mathrm{d}f_x(h) + \|h\|\varepsilon(h)$, avec $\varepsilon(h) \to 0$ quand $h \to 0$. Donc
$$f^{-1}(y + k) - f^{-1}(y) = h = (\mathrm{d}f_x)^{-1}(k) - \|h\|(\mathrm{d}f_x)^{-1}(\varepsilon(h)),$$
et le dernier terme est un $o(\|k\|)$, car $\|h\| \leq 2\|k\|$. Ainsi $f^{-1}$ est différentiable en $y$, et $\mathrm{d}(f^{-1})_y = \big(\mathrm{d}f_{f^{-1}(y)}\big)^{-1}$. L'application $y \mapsto \mathrm{d}(f^{-1})_y$ est composée de $f^{-1}$, de $\mathrm{d}f$ et de l'inversion $L \mapsto L^{-1}$, toutes continues : $f^{-1}$ est de classe $\mathcal{C}^1$.

**Fonctions implicites.** Posons $\Phi(x, y) = (x, F(x, y))$, de classe $\mathcal{C}^1$. Sa jacobienne en $(a, b)$ est $\begin{pmatrix} I_p & 0 \\ \partial_xF & \partial_yF \end{pmatrix}$, inversible car $\partial_yF(a, b)$ l'est. Le théorème précédent donne un ouvert $V \ni (a, b)$ sur lequel $\Phi$ est un $\mathcal{C}^1$-difféomorphisme sur un ouvert $W \ni (a, 0)$. En restreignant $\Phi$, on peut supposer $V = A_0 \times B$, avec $A_0$ et $B$ ouverts. La réciproque est de la forme $\Psi(x, z) = (x, \psi(x, z))$. Soit $A = \{x \in \mathbb{R}^p : (x, 0) \in W\}$, ouvert contenant $a$, et $\varphi(x) = \psi(x, 0) \in B$ pour $x \in A$, de classe $\mathcal{C}^1$. Si $x \in A$, alors $\Psi(x, 0) \in V$, donc $x \in A_0$. Pour $(x, y) \in A \times B$, on a donc $(x, y) \in V$, et
$$F(x, y) = 0 \iff \Phi(x, y) = (x, 0) \iff (x, y) = \Psi(x, 0) \iff y = \varphi(x). \qquad \blacksquare$$`,
        tips: [
          r`Bien dire où sert la complétude : la boule **fermée** d'un espace de dimension finie est complète. Le théorème reste vrai dans un espace de Banach si $\mathrm{d}f_a$ est un isomorphisme bicontinu.`,
          r`Ne pas oublier de vérifier que $V$ et $W$ sont ouverts et que $V$ est contenu dans la boule ouverte.`,
          r`En quinze minutes, on peut se limiter à l'inversion locale et énoncer le théorème des fonctions implicites comme conséquence, en donnant seulement l'application $\Phi$.`
        ]
      },
      {
        title: r`Extrema liés et inégalité de Hadamard`,
        scope: 'externe',
        lessons: agregLecons([206, 214, 215, 219], []),
        statement: r`1. **(Extrema liés)** Soit $U$ un ouvert de $\mathbb{R}^n$, $f, g_1, \dots, g_p$ des fonctions de classe $\mathcal{C}^1$ de $U$ dans $\mathbb{R}$, et $S$ l'ensemble des zéros communs des $g_i$. Si $f_{|S}$ a un extremum local en $a$ et si les $\mathrm{d}(g_i)_a$ sont linéairement indépendantes, alors $\mathrm{d}f_a \in \operatorname{Vect}\big(\mathrm{d}(g_1)_a, \dots, \mathrm{d}(g_p)_a\big)$.
2. **(Hadamard)** Pour $v_1, \dots, v_n \in \mathbb{R}^n$ euclidien, $|\det(v_1, \dots, v_n)| \leq \|v_1\| \cdots \|v_n\|$. Si les $v_i$ sont non nuls, il y a égalité si et seulement si la famille est orthogonale.`,
        proof: r`**1. Étape 1 : vecteurs tangents.** Notons $g = (g_1, \dots, g_p) : U \to \mathbb{R}^p$. L'hypothèse dit que $\mathrm{d}g_a$ est de rang $p$, donc surjective. Soit $E = \ker \mathrm{d}g_a = \bigcap_i\ker \mathrm{d}(g_i)_a$, de dimension $n - p$. Montrons que tout $v \in E$ est la vitesse en $0$ d'une courbe de classe $\mathcal{C}^1$ tracée sur $S$ et passant par $a$.

Soit $N = E^{\perp}$, de dimension $p$. La restriction de $\mathrm{d}g_a$ à $N$ est injective (car $N \cap E = \{0\}$), donc c'est un isomorphisme de $N$ sur $\mathbb{R}^p$. Considérons
$$G(t, w) = g(a + tv + w), \qquad (t, w) \text{ voisin de } (0, 0) \text{ dans } \mathbb{R} \times N.$$
$G$ est de classe $\mathcal{C}^1$, $G(0, 0) = 0$, et sa différentielle partielle par rapport à $w$ en $(0, 0)$ est $\mathrm{d}g_{a|N}$, inversible. Par le théorème des fonctions implicites, il existe $\varepsilon > 0$ et $w : \ ]-\varepsilon ; \varepsilon[\ \to N$ de classe $\mathcal{C}^1$ telle que $w(0) = 0$ et $g(a + tv + w(t)) = 0$. En dérivant en $0$ : $\mathrm{d}g_a(v + w'(0)) = 0$, donc $\mathrm{d}g_a(w'(0)) = 0$, puisque $v \in E$. Or $w'(0) \in N$ et $\mathrm{d}g_a$ est injective sur $N$ : $w'(0) = 0$. La courbe $\gamma(t) = a + tv + w(t)$ est tracée sur $S$, avec $\gamma(0) = a$ et $\gamma'(0) = v$.

**Étape 2 : conclusion.** La fonction $f \circ \gamma$, définie sur un intervalle ouvert, a un extremum local en $0$. Donc $0 = (f \circ \gamma)'(0) = \mathrm{d}f_a(v)$. Ainsi $\mathrm{d}f_a$ est nulle sur $\bigcap_i\ker \mathrm{d}(g_i)_a$. Par dualité en dimension finie, une forme linéaire nulle sur l'intersection des noyaux de formes $\ell_1, \dots, \ell_p$ est combinaison linéaire de $\ell_1, \dots, \ell_p$, d'où le résultat. (Rappel : l'orthogonal dans le dual de $\bigcap_i\ker\ell_i$ est de dimension $n - (n - p) = p$ ; il contient les $\ell_i$, qui en forment donc une base.)

**2. Existence d'un maximum.** Par homogénéité, et l'inégalité étant claire si l'un des $v_i$ est nul, on se ramène à $\|v_i\| = 1$ pour tout $i$. Soit $K = \{(v_1, \dots, v_n) \in (\mathbb{R}^n)^n : \|v_i\| = 1\}$, compact. La fonction $\det$ y atteint son maximum $m$, et $m \geq 1$ (base canonique).

**Équations.** Soit $(v_1, \dots, v_n) \in K$ un point où $\det = m$. Les contraintes sont $g_i(v_1, \dots, v_n) = \|v_i\|^2 - 1$, de différentielles $(h_1, \dots, h_n) \mapsto 2\langle v_i, h_i \rangle$. Elles sont non nulles et portent sur des blocs de variables différents : elles sont indépendantes. D'après 1, il existe $\lambda_1, \dots, \lambda_n$ tels que, pour tout $(h_1, \dots, h_n)$,
$$\sum_{i=1}^n\det(v_1, \dots, h_i, \dots, v_n) = \sum_{i=1}^n2\lambda_i\langle v_i, h_i \rangle.$$
En ne gardant qu'un $h_i$ non nul : $\det(v_1, \dots, h_i, \dots, v_n) = 2\lambda_i\langle v_i, h_i \rangle$ pour tout $h_i \in \mathbb{R}^n$.
• Pour $h_i = v_i$ : $m = 2\lambda_i$.
• Pour $h_i = v_j$ avec $j \neq i$ : le déterminant a deux colonnes égales, donc $0 = m\langle v_i, v_j \rangle$. Comme $m \neq 0$, $\langle v_i, v_j \rangle = 0$.
La famille $(v_i)$ est orthonormée, donc $\det(v_1, \dots, v_n) = \pm 1$, et $m = 1$.

**Conclusion.** Pour des vecteurs unitaires, $\det \leq 1$ ; en changeant $v_1$ en $-v_1$, on obtient $|\det| \leq 1$. Si $|\det(v_1, \dots, v_n)| = 1$, alors $(v_1, v_2, \dots, v_n)$ ou $(-v_1, v_2, \dots, v_n)$ réalise le maximum, donc la famille est orthonormée ; la réciproque est claire. On revient au cas général en appliquant ceci aux $\frac{v_i}{\|v_i\|}$. $\blacksquare$`,
        tips: [
          r`Énoncer le résultat en termes d'espace tangent : « la différentielle de $f$ est nulle sur l'espace tangent à la contrainte ». C'est l'interprétation attendue.`,
          r`Autre preuve à connaître pour comparer : l'inégalité de Hadamard résulte aussi de la décomposition $QR$, car $|r_{ii}| \leq \|v_i\|$.`,
          r`Si le temps manque, énoncer le lemme de dualité sans le redémontrer, mais savoir le prouver.`
        ]
      },
      {
        title: r`Fonctions convexes de classe $\mathcal{C}^1$ et $\mathcal{C}^2$ : caractérisations et minimum`,
        scope: 'externe',
        lessons: agregLecons([215, 219, 253], []),
        statement: r`Soit $\Omega$ un ouvert convexe non vide de $\mathbb{R}^n$ euclidien et $f : \Omega \to \mathbb{R}$.
1. Si $f$ est de classe $\mathcal{C}^1$, les propriétés suivantes sont équivalentes :
(i) $f$ est convexe ; (ii) $\forall x, y \in \Omega$, $f(y) \geq f(x) + \langle \nabla f(x), y - x \rangle$ ; (iii) $\forall x, y \in \Omega$, $\langle \nabla f(y) - \nabla f(x), y - x \rangle \geq 0$.
2. Si $f$ est de classe $\mathcal{C}^2$, $f$ est convexe si et seulement si $H_f(x)$ est positive pour tout $x \in \Omega$.
3. Si $f$ est convexe de classe $\mathcal{C}^1$, tout point critique de $f$ est un minimum global.
4. Si $\Omega = \mathbb{R}^n$, si $f$ est de classe $\mathcal{C}^2$ et s'il existe $\alpha > 0$ tel que $\langle H_f(x)h, h \rangle \geq \alpha\|h\|^2$ pour tous $x, h$, alors $f$ atteint son minimum en un unique point.`,
        proof: r`Pour $x, y \in \Omega$ et $t \in [0 ; 1]$, posons $x_t = x + t(y - x) \in \Omega$ et $\varphi(t) = f(x_t)$. Alors $\varphi'(t) = \langle \nabla f(x_t), y - x \rangle$.

**1.** *(i) $\Rightarrow$ (ii).* Pour $t \in\ ]0 ; 1]$, la convexité donne $f(x_t) \leq (1 - t)f(x) + tf(y)$, donc $\frac{f(x_t) - f(x)}{t} \leq f(y) - f(x)$. Quand $t \to 0$, le premier membre tend vers $\varphi'(0) = \langle \nabla f(x), y - x \rangle$.

*(ii) $\Rightarrow$ (iii).* On écrit (ii) pour $(x, y)$ puis pour $(y, x)$, et on additionne :
$$0 \geq \langle \nabla f(x), y - x \rangle + \langle \nabla f(y), x - y \rangle = -\langle \nabla f(y) - \nabla f(x), y - x \rangle.$$

*(iii) $\Rightarrow$ (i).* Soit $0 \leq s < t \leq 1$. Comme $x_t - x_s = (t - s)(y - x)$,
$$\varphi'(t) - \varphi'(s) = \langle \nabla f(x_t) - \nabla f(x_s), y - x \rangle = \frac{1}{t - s}\langle \nabla f(x_t) - \nabla f(x_s), x_t - x_s \rangle \geq 0.$$
Donc $\varphi'$ est croissante et $\varphi$ est convexe sur $[0 ; 1]$. En particulier $\varphi(t) \leq (1 - t)\varphi(0) + t\varphi(1)$, c'est-à-dire $f(x_t) \leq (1 - t)f(x) + tf(y)$ : $f$ est convexe.

**2.** Supposons $H_f$ positive en tout point. Alors $\varphi''(t) = \langle H_f(x_t)(y - x), y - x \rangle \geq 0$, donc $\varphi$ est convexe, et on conclut comme ci-dessus.
Réciproquement, supposons $f$ convexe. Soit $x \in \Omega$ et $h \in \mathbb{R}^n$. Pour $\tau > 0$ assez petit, $x + \tau h \in \Omega$, et (iii) donne $\langle \nabla f(x + \tau h) - \nabla f(x), \tau h \rangle \geq 0$. En divisant par $\tau^2$ et en faisant tendre $\tau$ vers $0$, on obtient $\langle H_f(x)h, h \rangle \geq 0$, car $\frac{1}{\tau}\big(\nabla f(x + \tau h) - \nabla f(x)\big) \to H_f(x)h$.

**3.** Si $\nabla f(a) = 0$, la propriété (ii) en $x = a$ s'écrit $f(y) \geq f(a)$ pour tout $y \in \Omega$.

**4.** Posons $g(x) = f(x) - \frac{\alpha}{2}\|x\|^2$. Alors $H_g(x) = H_f(x) - \alpha I_n$ est positive : $g$ est convexe d'après 2. La propriété (ii) appliquée à $g$ entre $0$ et $x$ donne
$$f(x) = g(x) + \frac{\alpha}{2}\|x\|^2 \geq g(0) + \langle \nabla g(0), x \rangle + \frac{\alpha}{2}\|x\|^2 \geq g(0) - \|\nabla g(0)\|\,\|x\| + \frac{\alpha}{2}\|x\|^2,$$
donc $f(x) \to +\infty$ quand $\|x\| \to +\infty$.
*Existence.* Il existe $R > 0$ tel que $f(x) > f(0)$ dès que $\|x\| > R$. Sur la boule fermée de rayon $R$, compacte, la fonction continue $f$ atteint un minimum, au plus égal à $f(0)$ : c'est un minimum global.
*Unicité.* La fonction $\|\cdot\|^2$ est strictement convexe, car $\left\|\frac{x + y}{2}\right\|^2 = \frac{\|x\|^2 + \|y\|^2}{2} - \left\|\frac{x - y}{2}\right\|^2$. Si le minimum $m$ était atteint en $x \neq y$, on aurait $f\left(\frac{x + y}{2}\right) \leq \frac{f(x) + f(y)}{2} - \frac{\alpha}{2}\left\|\frac{x - y}{2}\right\|^2 < m$ : contradiction.

**Exemple.** Pour $A \in \mathcal{S}_n^{++}(\mathbb{R})$ de plus petite valeur propre $\alpha > 0$ et $J(x) = \frac{1}{2}\langle Ax, x \rangle - \langle b, x \rangle$, on a $H_J = A$ et $\nabla J(x) = Ax - b$ : l'unique minimum est la solution du système $Ax = b$. $\blacksquare$`,
        tips: [
          r`Tout ramener à la fonction d'une variable $t \mapsto f(x + t(y - x))$ : c'est l'idée unique de la preuve.`,
          r`Dans le point 4, une hessienne seulement définie positive ne suffit pas : $x \mapsto e^x$ n'a pas de minimum sur $\mathbb{R}$.`,
          r`Faire un dessin : une fonction convexe est au-dessus de ses plans tangents, et une fonction $\alpha$-convexe au-dessus de paraboloïdes.`
        ]
      },
      {
        title: r`Condition du second ordre et triangle d'aire maximale inscrit dans un cercle`,
        lessons: agregLecons([171, 215, 218, 219], [222, 223, 414, 415]),
        statement: r`1. Soit $U$ un ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}$ de classe $\mathcal{C}^2$, $a$ un point critique de $f$ et $q(h) = \mathrm{d}^2f_a(h, h)$ la forme quadratique hessienne.
a) Si $a$ est un minimum local, alors $q$ est positive.
b) Si $q$ est définie positive, alors $a$ est un minimum local strict.
c) Si $q$ prend des valeurs strictement positives et des valeurs strictement négatives, $a$ n'est pas un extremum local.
2. Parmi les triangles inscrits dans un cercle de rayon $1$, ceux d'aire maximale sont les triangles équilatéraux.`,
        proof: r`**1.** Comme $\mathrm{d}f_a = 0$, la formule de Taylor-Young s'écrit
$$f(a + h) - f(a) = \tfrac{1}{2}q(h) + \|h\|^2\varepsilon(h), \qquad \varepsilon(h) \xrightarrow[h \to 0]{} 0. \qquad (*)$$

**a)** Soit $h \neq 0$ fixé. Pour $t$ réel non nul assez petit, $f(a + th) - f(a) \geq 0$. En divisant $(*)$ (écrite pour $th$) par $t^2$ : $\frac{1}{2}q(h) + \|h\|^2\varepsilon(th) \geq 0$. On fait tendre $t$ vers $0$ : $q(h) \geq 0$.

**b)** La sphère unité de $\mathbb{R}^n$ est compacte et $q$ est continue et strictement positive sur cette sphère : elle y atteint un minimum $\alpha > 0$. Par homogénéité, $q(h) \geq \alpha\|h\|^2$ pour tout $h$. Il existe $\delta > 0$ tel que $B(a, \delta) \subset U$ et $|\varepsilon(h)| \leq \frac{\alpha}{4}$ dès que $\|h\| < \delta$. Alors, pour $0 < \|h\| < \delta$,
$$f(a + h) - f(a) \geq \left(\frac{\alpha}{2} - \frac{\alpha}{4}\right)\|h\|^2 > 0.$$

**c)** Si $a$ était un minimum local, $q$ serait positive d'après a). Si $a$ était un maximum local, $-q$ serait positive (on applique a) à $-f$). Les deux sont exclus.

*Cas de deux variables.* Avec $q(h, k) = rh^2 + 2shk + tk^2$ : si $rt - s^2 > 0$, alors $r \neq 0$ et $q(h, k) = r\left(h + \frac{s}{r}k\right)^2 + \frac{rt - s^2}{r}k^2$ est définie, du signe de $r$. Si $rt - s^2 < 0$, le déterminant de $q$ est strictement négatif : ses deux valeurs propres sont de signes contraires, et on est dans le cas c).

**2.** Une rotation ramène l'un des sommets au point d'affixe $1$. Les sommets, parcourus dans le sens direct, sont alors $1$, $e^{ix}$ et $e^{i(x + y)}$, avec $x > 0$, $y > 0$ et $x + y < 2\pi$ : les angles au centre sont $x$, $y$ et $2\pi - x - y$. L'aire (algébrique, positive dans ce sens de parcours) est
$$S(x, y) = \frac{1}{2}\big(\sin x + \sin y - \sin(x + y)\big).$$

*Existence.* Soit $T = \{(x, y) : x > 0,\ y > 0,\ x + y < 2\pi\}$. Son adhérence $\overline T$ est compacte et $S$, continue sur $\mathbb{R}^2$, y atteint un maximum. Sur la frontière, $S = 0$ : $S(0, y) = 0$, $S(x, 0) = 0$ et $S(x, 2\pi - x) = \frac{1}{2}(\sin x - \sin x - 0) = 0$. Comme $S\left(\frac{2\pi}{3}, \frac{2\pi}{3}\right) = \frac{3\sqrt 3}{4} > 0$, le maximum est atteint en un point de l'ouvert $T$, donc en un point critique.

*Points critiques.* $\frac{\partial S}{\partial x} = \frac{1}{2}(\cos x - \cos(x + y))$ et $\frac{\partial S}{\partial y} = \frac{1}{2}(\cos y - \cos(x + y))$. En un point critique, $\cos x = \cos y$ avec $x, y \in\ ]0 ; 2\pi[$ : soit $y = x$, soit $x + y = 2\pi$, ce qui est exclu dans $T$. Donc $y = x \in\ ]0 ; \pi[$ et $\cos x = \cos 2x$, soit $2\cos^2x - \cos x - 1 = (2\cos x + 1)(\cos x - 1) = 0$. Comme $x \in\ ]0 ; \pi[$, $\cos x = -\frac{1}{2}$ et $x = \frac{2\pi}{3}$.

*Conclusion.* Le seul point critique est $\left(\frac{2\pi}{3}, \frac{2\pi}{3}\right)$ : le maximum $\frac{3\sqrt 3}{4}$ est atteint en ce point seulement, c'est-à-dire pour les triangles équilatéraux.

*Contrôle par la hessienne.* En ce point, $r = t = \frac{1}{2}\left(-\sin\frac{2\pi}{3} + \sin\frac{4\pi}{3}\right) = -\frac{\sqrt 3}{2}$ et $s = \frac{1}{2}\sin\frac{4\pi}{3} = -\frac{\sqrt 3}{4}$. Donc $rt - s^2 = \frac{3}{4} - \frac{3}{16} = \frac{9}{16} > 0$ et $r < 0$ : c'est bien un maximum local strict. Mais seul l'argument de compacité prouve qu'il est **global**. $\blacksquare$`,
        tips: [
          r`Le passage de « $q(h) > 0$ » à « $q(h) \geq \alpha\|h\|^2$ » est le point délicat : il utilise la compacité de la sphère unité, donc la dimension finie.`,
          r`En dimension infinie, la condition $q(h) > 0$ pour $h \neq 0$ ne suffit plus : penser à cette question.`,
          r`Savoir donner un cas où la hessienne ne conclut pas : $x^2 + y^4$ et $x^2 + y^3$ ont la même hessienne en $(0, 0)$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $f : \mathbb{R}^2 \to \mathbb{R}$ admet des dérivées partielles en tout point, alors $f$ est continue.`, v: false, a: r`$f(x, y) = \frac{xy}{x^2 + y^2}$, prolongée par $0$ en $(0, 0)$, a des dérivées partielles partout, mais vaut $\frac{1}{2}$ sur la diagonale privée de l'origine. C'est vrai si les dérivées partielles sont bornées au voisinage de chaque point.` },
      { q: r`Si $f : \mathbb{R}^n \to \mathbb{R}^n$ est de classe $\mathcal{C}^1$ et si $\mathrm{d}f_x$ est inversible pour tout $x$, alors $f$ est injective.`, v: false, a: r`$f(x, y) = (e^x\cos y, e^x\sin y)$ a pour jacobien $e^{2x} \neq 0$, mais $f(x, y + 2\pi) = f(x, y)$. C'est vrai pour $n = 1$, où $f'$ garde un signe constant.` },
      { q: r`Si $f : \mathbb{R}^2 \to \mathbb{R}$ est de classe $\mathcal{C}^{\infty}$ et a un unique point critique, qui est un minimum local, alors ce minimum est global.`, v: false, a: r`Pour $f(x, y) = x^2 + (1 + x)^3y^2$, $\frac{\partial f}{\partial y} = 2(1 + x)^3y$ s'annule pour $y = 0$ ou $x = -1$. Avec $\frac{\partial f}{\partial x} = 2x + 3(1 + x)^2y^2$, le seul point critique est $(0, 0)$, de hessienne $2I_2$. Pourtant $f(-3, 2) = 9 - 32 < 0$. L'énoncé est vrai en dimension $1$.` },
      { q: r`Si $f$ est différentiable sur un ouvert connexe de $\mathbb{R}^n$ et si $\mathrm{d}f = 0$, alors $f$ est constante.`, v: true, a: r`Par l'inégalité des accroissements finis, $f$ est constante sur toute boule contenue dans l'ouvert. L'ensemble des points où $f$ vaut $f(a)$ est donc ouvert ; il est fermé par continuité, et non vide : c'est l'ouvert entier. Sans connexité, $f$ est seulement constante sur chaque composante connexe.` },
      { q: r`L'ensemble $\{(x, y) \in \mathbb{R}^2 : y^2 = x^3\}$ est une sous-variété de classe $\mathcal{C}^1$ de $\mathbb{R}^2$. (externe)`, v: false, a: r`Au voisinage de $(0, 0)$, ce serait le graphe d'une fonction $\mathcal{C}^1$ de $x$ ou de $y$. Ce n'est pas un graphe au-dessus de l'axe des $x$ (deux points pour $x > 0$, aucun pour $x < 0$). En fonction de $y$, on a $x = |y|^{2/3}$, qui n'est pas dérivable en $0$.` },
      { q: r`$O_n(\mathbb{R})$ est une sous-variété de $\mathcal{M}_n(\mathbb{R})$, de dimension $\frac{n(n-1)}{2}$. (externe)`, v: true, a: r`Soit $g : \mathcal{M}_n(\mathbb{R}) \to \mathcal{S}_n(\mathbb{R})$, $g(M) = M^{\mathsf T}M - I_n$. Pour $M \in O_n(\mathbb{R})$, $\mathrm{d}g_M(H) = M^{\mathsf T}H + H^{\mathsf T}M$ est surjective : $\mathrm{d}g_M\left(\frac{1}{2}MS\right) = S$ pour $S$ symétrique. La dimension est $n^2 - \frac{n(n+1)}{2} = \frac{n(n-1)}{2}$.` },
      { q: r`Si $a$ est un minimum local de $f$, de classe $\mathcal{C}^2$ sur un ouvert, alors la hessienne de $f$ en $a$ est définie positive.`, v: false, a: r`Elle est seulement positive : $f(x, y) = x^4 + y^4$ a un minimum strict en $(0, 0)$, où la hessienne est nulle. La condition nécessaire et la condition suffisante ne coïncident pas.` }
    ],
    traps: [
      r`Écrire « $f$ est différentiable car ses dérivées partielles existent » : il faut leur continuité, ou une vérification directe de $f(a + h) - f(a) - L(h) = o(\|h\|)$.`,
      r`Annuler le gradient pour trouver un extremum sur un domaine **fermé** sans étudier la frontière, ou sans avoir justifié qu'un extremum existe.`,
      r`Appliquer le théorème des fonctions implicites sans vérifier **laquelle** des dérivées partielles est non nulle, donc quelle variable s'exprime en fonction de l'autre.`,
      r`Utiliser les multiplicateurs de Lagrange sans mentionner l'indépendance des différentielles des contraintes, ou présenter la condition obtenue comme suffisante.`,
      r`Confondre $\mathrm{d}f_a$, application linéaire, avec $\mathrm{d}f$, application de $U$ dans $\mathcal{L}(\mathbb{R}^n, \mathbb{R}^p)$ ; et écrire la différentielle de $M \mapsto M^2$ comme $2MH$ en oubliant que les matrices ne commutent pas.`
    ],
    juryQuestions: [
      { q: r`Donner une fonction qui a une dérivée selon tout vecteur en un point, avec $v \mapsto D_vf(a)$ linéaire, mais qui n'est pas différentiable en ce point.`, a: r`La fonction égale à $1$ sur la parabole $y = x^2$ privée de l'origine, et à $0$ ailleurs. Chaque droite passant par $0$ rencontre cette parabole en au plus un point autre que $0$, donc $f$ est nulle au voisinage de $0$ sur chaque droite : $D_vf(0) = 0$ pour tout $v$. Pourtant $f$ n'est pas continue en $0$.` },
      { q: r`Déterminer la différentielle de $M \mapsto M^{-1}$ sans formule de cofacteurs.`, a: r`$(M + H)^{-1} = (I + M^{-1}H)^{-1}M^{-1}$ et, pour $H$ petit, $(I + X)^{-1} = I - X + O(\|X\|^2)$. Donc $(M + H)^{-1} = M^{-1} - M^{-1}HM^{-1} + O(\|H\|^2)$. On peut aussi dériver l'identité $M \cdot M^{-1} = I$, une fois la différentiabilité acquise.` },
      { q: r`Comment les racines simples d'un polynôme dépendent-elles de ses coefficients ?`, a: r`Soit $F(P, x) = P(x)$ sur $\mathbb{R}_n[X] \times \mathbb{R}$. En une racine simple, $\frac{\partial F}{\partial x} = P'(x_0) \neq 0$ : par le théorème des fonctions implicites, la racine est localement une fonction $\mathcal{C}^{\infty}$ des coefficients, de différentielle $Q \mapsto -\frac{Q(x_0)}{P_0'(x_0)}$. Pour une racine multiple, c'est faux : penser à $x^2 = t$.` },
      { q: r`Pourquoi la réciproque d'un difféomorphisme local de classe $\mathcal{C}^k$ est-elle encore de classe $\mathcal{C}^k$ ?`, a: r`Par récurrence, avec $\mathrm{d}(f^{-1})_y = (\mathrm{d}f_{f^{-1}(y)})^{-1}$ : si $f^{-1}$ est $\mathcal{C}^{k-1}$ et $\mathrm{d}f$ de classe $\mathcal{C}^{k-1}$, alors $\mathrm{d}(f^{-1})$ est composée d'applications de classe $\mathcal{C}^{k-1}$ (l'inversion des matrices est $\mathcal{C}^{\infty}$), donc $f^{-1}$ est $\mathcal{C}^k$.` },
      { q: r`Montrer l'existence d'une valeur propre réelle d'une matrice symétrique réelle par le calcul différentiel.`, a: r`$f(x) = \langle Ax, x \rangle$ atteint son maximum sur la sphère unité, compacte, en un point $x_0$. La fonction $x \mapsto \frac{\langle Ax, x \rangle}{\|x\|^2}$, définie sur $\mathbb{R}^n \setminus \{0\}$, y a donc un maximum global : son gradient $2(Ax_0 - f(x_0)x_0)$ est nul, donc $Ax_0 = f(x_0)x_0$. Cet argument évite même les extrema liés.` },
      { q: r`Quel est le lien entre la courbure d'une courbe plane et la position de la courbe par rapport à sa tangente ?`, a: r`En un point birégulier, dans le repère de Frenet, $\gamma(s_0 + h) = \gamma(s_0) + h\vec T + \frac{h^2}{2}\kappa\vec N + o(h^2)$. La courbe est, localement, du côté de $\kappa\vec N$, et d'autant plus écartée de sa tangente que $|\kappa|$ est grand.` }
    ],
    flashcards: [
      { q: 'Définition de la différentiabilité en un point ?', a: r`Il existe $L$ linéaire telle que $f(a + h) = f(a) + L(h) + o(\|h\|)$. Alors $L = \mathrm{d}f_a$ est unique.` },
      { q: r`Condition suffisante de classe $\mathcal{C}^1$ par les dérivées partielles ?`, a: r`Elles existent et sont continues sur l'ouvert : c'est même une condition nécessaire et suffisante.` },
      { q: r`Différentielle de $\det$ en $M$ ? En $I_n$ ?`, a: r`$H \mapsto \operatorname{tr}(\operatorname{com}(M)^{\mathsf T}H)$ ; en $I_n$, $H \mapsto \operatorname{tr}(H)$.` },
      { q: r`Différentielle de $M \mapsto M^{-1}$ ?`, a: r`$H \mapsto -M^{-1}HM^{-1}$.` },
      { q: 'Condition suffisante d\'extremum local à l\'ordre 2 ?', a: r`Point critique et hessienne définie positive : minimum local strict ; définie négative : maximum local strict.` },
      { q: r`Hypothèse clé du théorème des fonctions implicites pour écrire $y = \varphi(x)$ ?`, a: r`$F(a, b) = 0$ et $\partial_yF(a, b)$ **inversible**. Alors $\mathrm{d}\varphi_x = -(\partial_yF)^{-1} \circ \partial_xF$ au point $(x, \varphi(x))$.` },
      { q: r`Quand un $\mathcal{C}^1$-difféomorphisme local est-il global ?`, a: r`Quand il est injectif : $f$ de classe $\mathcal{C}^1$, injective, à différentielle partout inversible, est un difféomorphisme sur son image, qui est ouverte.` },
      { q: 'Énoncé des extrema liés ? (externe)', a: r`Si $f_{|\{g = 0\}}$ a un extremum local en $a$ et si les $\mathrm{d}(g_i)_a$ sont indépendantes, alors $\mathrm{d}f_a$ est combinaison linéaire des $\mathrm{d}(g_i)_a$.` },
      { q: r`Espace tangent à $\{g = 0\}$ en $a$ ? (externe)`, a: r`$\ker \mathrm{d}g_a$, lorsque $\mathrm{d}g_a$ est surjective.` },
      { q: 'Formule de la courbure d\'une courbe plane paramétrée ?', a: r`$\kappa = \dfrac{x'y'' - x''y'}{(x'^2 + y'^2)^{3/2}}$. Le rayon de courbure est $\frac{1}{|\kappa|}$.` }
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
    X(1, 1, 'Dériver le long d\'une courbe', 'Calculer une différentielle',
      r`Soit $f : \mathbb{R}^2 \to \mathbb{R}$ de classe $\mathcal{C}^1$ telle que $\frac{\partial f}{\partial x}(1, 3) = 2$ et $\frac{\partial f}{\partial y}(1, 3) = -5$. On pose $g(t) = f(t^2, 3t)$. Calculez $g'(1)$.`, '-11',
      r`Écrivez $g = f \circ \gamma$ avec $\gamma(t) = (t^2, 3t)$.`,
      r`$g'(t) = \frac{\partial f}{\partial x}(\gamma(t))\,x'(t) + \frac{\partial f}{\partial y}(\gamma(t))\,y'(t)$.`,
      r`$\gamma(1) = (1, 3)$ et $\gamma'(1) = (2, 3)$. Donc $g'(1) = 2 \times 2 + (-5) \times 3 =$ **-11**.`),
    Q(2, 1, 'Régularité à l\'origine', 'Étudier la différentiabilité',
      r`Soit $f(x, y) = \dfrac{xy^2}{x^2 + y^2}$ si $(x, y) \neq (0, 0)$, et $f(0, 0) = 0$. Que peut-on dire de $f$ en $(0, 0)$ ?`,
      [r`$f$ est continue et a une dérivée selon tout vecteur, mais n'est pas différentiable`, r`$f$ est différentiable, mais ses dérivées partielles ne sont pas continues`, r`$f$ a une dérivée selon tout vecteur, mais n'est pas continue`, r`$f$ est de classe $\mathcal{C}^1$ au voisinage de $(0, 0)$`], 0,
      r`Calculez $D_vf(0, 0)$ pour $v = (v_1, v_2)$ quelconque.`,
      r`Si $f$ était différentiable, l'application $v \mapsto D_vf(0, 0)$ serait linéaire.`,
      r`$|f(x, y)| \leq |x|$, donc $f$ est continue en $(0, 0)$. Pour $v \neq 0$, $f(tv) = t\,f(v)$, donc $D_vf(0, 0) = f(v) = \frac{v_1v_2^2}{v_1^2 + v_2^2}$. Cette expression n'est pas linéaire en $v$ : elle est nulle pour $(1, 0)$ et $(0, 1)$, et vaut $\frac{1}{2}$ pour $(1, 1)$. La fonction n'est donc pas différentiable.`),
    X(3, 1, 'Différentielle du déterminant en un point simple', 'Calculer une différentielle',
      r`Soit $f = \det : \mathcal{M}_3(\mathbb{R}) \to \mathbb{R}$ et $H$ une matrice de trace $5$. Calculez $\mathrm{d}f_{2I_3}(H)$.`, '20',
      r`Développez $\det(2I_3 + H)$ au premier ordre en $H$.`,
      r`$\det(2I_3 + H) = 8\det\left(I_3 + \frac{1}{2}H\right)$.`,
      r`$\det(2I_3 + H) = 8\det\left(I_3 + \frac{1}{2}H\right) = 8\left(1 + \frac{1}{2}\operatorname{tr}H + o(\|H\|)\right)$. Donc $\mathrm{d}f_{2I_3}(H) = 4\operatorname{tr}(H) =$ **20**. (La comatrice de $2I_3$ est bien $4I_3$.)`),
    X(4, 2, 'Longueur de l\'astroïde', 'Étudier une courbe paramétrée',
      r`Calculez la longueur totale de la courbe fermée $t \mapsto (\cos^3t, \sin^3t)$, $t \in [0 ; 2\pi]$.`, '6',
      r`Calculez $\|\gamma'(t)\|$ en factorisant.`,
      r`$\|\gamma'(t)\| = 3|\sin t\cos t|$ : attention à la valeur absolue.`,
      r`$\gamma'(t) = (-3\cos^2t\sin t, 3\sin^2t\cos t)$, donc $\|\gamma'(t)\| = 3|\cos t\sin t|\sqrt{\cos^2t + \sin^2t} = \frac{3}{2}|\sin 2t|$. Par symétrie, la longueur est $4\int_0^{\pi/2}\frac{3}{2}\sin 2t\,\mathrm{d}t = 4 \times \frac{3}{2} =$ **6**.`),
    X(5, 2, 'Déplacement d\'une racine', 'Appliquer le théorème des fonctions implicites',
      r`Pour $t$ réel, soit $P_t(x) = x^3 + tx^2 - 2x - 4$. Le réel $2$ est racine simple de $P_0$. Pour $t$ voisin de $0$, $P_t$ a une unique racine $\rho(t)$ voisine de $2$, et $\rho$ est de classe $\mathcal{C}^1$. Calculez $\rho'(0)$.`, '-2/5',
      r`Dérivez par rapport à $t$ l'identité $P_t(\rho(t)) = 0$.`,
      r`$\rho'(0) = -\dfrac{\partial_tP}{\partial_xP}$, calculé en $t = 0$ et $x = 2$.`,
      r`Avec $F(t, x) = x^3 + tx^2 - 2x - 4$ : $\frac{\partial F}{\partial t}(0, 2) = 4$ et $\frac{\partial F}{\partial x}(0, 2) = 3 \times 4 - 2 = 10 \neq 0$. Donc $\rho'(0) = -\frac{4}{10} =$ **-2/5**.`),
    Q(6, 2, 'Où la fonction implicite n\'existe pas', 'Appliquer le théorème des fonctions implicites',
      r`On considère la courbe d'équation $x^2 + xy + y^2 = 3$. Au voisinage d'un seul des points suivants, elle **n'est pas** le graphe d'une fonction de $x$. Lequel ?`,
      [r`$(2 ; -1)$`, r`$(1 ; 1)$`, r`$(1 ; -2)$`, r`$(\sqrt 3 ; 0)$`], 0,
      r`Calculez la dérivée partielle par rapport à $y$ en chacun de ces points.`,
      r`$\frac{\partial F}{\partial y} = x + 2y$ : si elle est non nulle, le théorème donne $y = \varphi(x)$.`,
      r`Avec $F(x, y) = x^2 + xy + y^2 - 3$, $\frac{\partial F}{\partial y} = x + 2y$ vaut $3$, $-3$ et $\sqrt 3$ en $(1, 1)$, $(1, -2)$ et $(\sqrt 3, 0)$ : le théorème s'applique. En $(2, -1)$, elle est nulle. L'équation $y^2 + xy + x^2 - 3 = 0$ a pour discriminant $12 - 3x^2$ : elle a deux solutions pour $x < 2$ voisin de $2$ et aucune pour $x > 2$. La courbe, une ellipse, a en ce point une tangente verticale.`),
    X(7, 3, 'Maximum d\'un produit sous contrainte', 'Résoudre un problème d\'extrema liés',
      r`Quel est le maximum de $xy^2z^3$ lorsque $x, y, z$ sont des réels positifs tels que $x + y + z = 6$ ?`, '108',
      r`Le maximum existe et n'est pas atteint sur le bord. Travaillez avec le logarithme de la fonction.`,
      r`En un point de maximum, $\frac{1}{x} = \frac{2}{y} = \frac{3}{z}$.`,
      r`Le domaine est compact et la fonction, continue, y est nulle sur le bord : le maximum est atteint en un point où $x, y, z > 0$. En posant $z = 6 - x - y$, ou par les extrema liés appliqués à $\ln x + 2\ln y + 3\ln z$, on obtient $\frac{1}{x} = \frac{2}{y} = \frac{3}{z} = \lambda$, d'où $x + y + z = \frac{6}{\lambda} = 6$ et $\lambda = 1$. Le seul candidat est $(1, 2, 3)$ : le maximum vaut $1 \times 4 \times 27 =$ **108**.`),
    X(8, 3, 'Rayon de courbure au sommet d\'une ellipse', 'Étudier une courbe paramétrée',
      r`Quel est le rayon de courbure de l'ellipse $t \mapsto (5\cos t, 3\sin t)$ au point $(5, 0)$ ?`, '9/5',
      r`Calculez $\gamma'(0)$ et $\gamma''(0)$.`,
      r`Le rayon de courbure est $\dfrac{(x'^2 + y'^2)^{3/2}}{|x'y'' - x''y'|}$.`,
      r`En $t = 0$ : $\gamma'(0) = (0, 3)$ et $\gamma''(0) = (-5, 0)$. Donc $x'y'' - x''y' = 15$ et $(x'^2 + y'^2)^{3/2} = 27$. Le rayon de courbure est $\frac{27}{15} =$ **9/5**. En général, il vaut $\frac{b^2}{a}$ aux sommets du grand axe : c'est aussi le paramètre $p$ de l'équation polaire.`),
    Q(9, 3, 'Inversion locale du carré matriciel', 'Appliquer le théorème d\'inversion locale',
      r`Soit $f : \mathcal{M}_2(\mathbb{R}) \to \mathcal{M}_2(\mathbb{R})$, $f(M) = M^2$. En laquelle de ces matrices la différentielle de $f$ est-elle inversible ?`,
      [r`$\begin{pmatrix} 1 & 5 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$`], 0,
      r`$\mathrm{d}f_M(H) = MH + HM$. Trigonalisez $M$ sur $\mathbb{C}$.`,
      r`Les valeurs propres de $H \mapsto MH + HM$ sont les sommes $\lambda_i + \lambda_j$ de deux valeurs propres de $M$.`,
      r`$\mathrm{d}f_M(H) = MH + HM$. Si $\lambda_1, \lambda_2$ sont les valeurs propres complexes de $M$, celles de $\mathrm{d}f_M$ sont $2\lambda_1$, $2\lambda_2$ et $\lambda_1 + \lambda_2$ (double). L'endomorphisme est inversible si et seulement si $\lambda_1$, $\lambda_2$ et $\lambda_1 + \lambda_2$ sont non nuls. C'est le cas pour les valeurs propres $1$ et $2$. Pour $1$ et $-1$, ou $i$ et $-i$, la somme est nulle ; pour la matrice nilpotente, tout est nul.`),
    X(10, 4, 'Dimension de l\'ensemble des matrices de rang deux (externe)', 'Étudier une sous-variété',
      r`L'ensemble des matrices de $\mathcal{M}_4(\mathbb{R})$ de rang exactement $2$ est une sous-variété de $\mathcal{M}_4(\mathbb{R})$. Quelle est sa dimension ?`, '12',
      r`Écrivez $M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$ avec $A$ de taille $2$ inversible. À quelle condition $M$ est-elle de rang $2$ ?`,
      r`Par opérations sur les lignes, $\operatorname{rg}M = 2 + \operatorname{rg}(D - CA^{-1}B)$.`,
      r`Quitte à permuter lignes et colonnes, on suppose $A$ inversible (c'est une condition ouverte). Alors $\operatorname{rg}M = 2 + \operatorname{rg}(D - CA^{-1}B)$, donc $\operatorname{rg}M = 2$ si et seulement si $D = CA^{-1}B$. L'ensemble est localement le graphe d'une fonction $\mathcal{C}^{\infty}$ de $(A, B, C)$ : sa dimension est $4 + 4 + 4 =$ **12**. En général, elle vaut $n^2 - (n - r)^2$.`),
    X(11, 4, 'Déterminant maximal sur une sphère de matrices', 'Résoudre un problème d\'extrema',
      r`On munit $\mathcal{M}_3(\mathbb{R})$ de la norme définie par $\|M\|^2 = \operatorname{tr}(M^{\mathsf T}M)$. Quel est le maximum de $\det M$ lorsque $\|M\|^2 = 12$ ?`, '8',
      r`$\|M\|^2$ est la somme des carrés des normes des colonnes.`,
      r`Combinez l'inégalité de Hadamard et l'inégalité arithmético-géométrique.`,
      r`Soit $C_1, C_2, C_3$ les colonnes de $M$ : $\|C_1\|^2 + \|C_2\|^2 + \|C_3\|^2 = 12$. Par l'inégalité de Hadamard, $|\det M|^2 \leq \|C_1\|^2\|C_2\|^2\|C_3\|^2 \leq \left(\frac{12}{3}\right)^3 = 64$. Il y a égalité pour $M = 2I_3$. Le maximum est **8**. Par les extrema liés, on trouve $\operatorname{com}(M) = 2\lambda M$ : $M$ est proportionnelle à une matrice orthogonale.`),
    X(12, 4, 'Compter les points critiques sur la sphère (externe)', 'Résoudre un problème d\'extrema liés',
      r`Soit $S$ la sphère unité de $\mathbb{R}^3$ et $f(x, y, z) = x^4 + y^4 + z^4$. En combien de points de $S$ la différentielle de $f$ est-elle nulle sur l'espace tangent à $S$ ?`, '26',
      r`En ces points, le gradient de $f$ est colinéaire à $(x, y, z)$.`,
      r`Chaque coordonnée est nulle ou de carré égal à une même constante.`,
      r`L'espace tangent en $(x, y, z)$ est l'orthogonal de $(x, y, z)$. La condition est donc $(4x^3, 4y^3, 4z^3) = 2\lambda(x, y, z)$ : pour chaque coordonnée $u$, $u = 0$ ou $u^2 = \frac{\lambda}{2}$. Si $k$ coordonnées sont non nulles, elles valent $\pm\frac{1}{\sqrt k}$. On choisit pour chaque coordonnée « nulle », « positive » ou « négative », sans les prendre toutes nulles : $3^3 - 1 =$ **26** points ($6$ maxima, $8$ minima et $12$ points cols).`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-15-ds-01', title: 'Vrai ou faux justifié : calcul différentiel', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $f : \mathbb{R}^n \to \mathbb{R}$ est de classe $\mathcal{C}^1$ et si $\|\nabla f(x)\| \leq 1$ pour tout $x$ (norme euclidienne), alors $f$ est $1$-lipschitzienne.
2. La différentielle de $\Phi : M \mapsto M^{-1}$ en $M \in GL_n(\mathbb{R})$ est $H \mapsto -M^{-2}H$, pour tout $n \geq 1$.
3. Si $f : \mathbb{R}^n \to \mathbb{R}^n$ est de classe $\mathcal{C}^1$ et si $\mathrm{d}f_x$ est inversible pour tout $x$, alors $f(\mathbb{R}^n)$ est un ouvert de $\mathbb{R}^n$.
4. Si $f : \mathbb{R}^2 \to \mathbb{R}$ est de classe $\mathcal{C}^2$ et vérifie $\frac{\partial^2f}{\partial x\partial y} = 0$, alors il existe $u, v : \mathbb{R} \to \mathbb{R}$ telles que $f(x, y) = u(x) + v(y)$ pour tous $x, y$.
5. Soit $f : \mathbb{R}^2 \to \mathbb{R}$ de classe $\mathcal{C}^{\infty}$. Si la restriction de $f$ à toute droite passant par $0$ a un minimum local strict en $0$, alors $f$ a un minimum local en $0$.
6. Si $f : \mathbb{R}^n \to \mathbb{R}$ est différentiable et si sa restriction à la boule unité fermée $\overline B$ atteint son maximum en $a \in \overline B$, alors $\nabla f(a) = 0$.`,
      solution: r`**1. Vrai.** Soit $x, y \in \mathbb{R}^n$ et $\varphi(t) = f(x + t(y - x))$. Par le théorème des accroissements finis, il existe $c \in\ ]0 ; 1[$ tel que $f(y) - f(x) = \varphi'(c) = \langle \nabla f(x + c(y - x)), y - x \rangle$. Par l'inégalité de Cauchy-Schwarz, $|f(y) - f(x)| \leq \|y - x\|$.

**2. Faux dès que $n \geq 2$.** On a $\mathrm{d}\Phi_M(H) = -M^{-1}HM^{-1}$ : en effet $(M + H)^{-1} = (I_n + M^{-1}H)^{-1}M^{-1} = M^{-1} - M^{-1}HM^{-1} + o(\|H\|)$. Pour $n = 2$, $M = \operatorname{diag}(1, 2)$ et $H = E_{12}$ : $M^{-1}HM^{-1} = \frac{1}{2}E_{12}$, alors que $M^{-2}H = E_{12}$. (La formule est vraie pour $n = 1$, ou si $H$ commute avec $M$.)

**3. Vrai.** Soit $y = f(x)$. Par le théorème d'inversion locale, il existe des ouverts $V \ni x$ et $W \ni y$ tels que $f(V) = W$. Donc $W \subset f(\mathbb{R}^n)$ : l'image est un voisinage de chacun de ses points.

**4. Vrai.** Posons $g = \frac{\partial f}{\partial x}$. Alors $\frac{\partial g}{\partial y} = 0$ d'après le théorème de Schwarz, donc $g(x, y) = g(x, 0)$ pour tous $x, y$. En intégrant par rapport à $x$, $f(x, y) - f(0, y) = \int_0^xg(\tau, y)\,\mathrm{d}\tau = \int_0^xg(\tau, 0)\,\mathrm{d}\tau$. On pose $u(x) = \int_0^xg(\tau, 0)\,\mathrm{d}\tau$ et $v(y) = f(0, y)$.

**5. Faux.** Soit $f(x, y) = (y - x^2)(y - 2x^2)$. Sur la droite $y = mx$ avec $m \neq 0$, $f(x, mx) = x^2(m - x)(m - 2x) > 0$ pour $x \neq 0$ assez petit. Sur $y = 0$, $f(x, 0) = 2x^4$ ; sur $x = 0$, $f(0, y) = y^2$. La restriction à chaque droite a donc un minimum local strict en $0$, où $f = 0$. Mais $f\left(x, \frac{3}{2}x^2\right) = \frac{x^2}{2} \times \left(-\frac{x^2}{2}\right) = -\frac{x^4}{4} < 0$ pour $x \neq 0$ : $f$ prend des valeurs strictement négatives aussi près de $0$ que l'on veut.

**6. Faux.** La fonction $f(x) = x_1$ atteint son maximum sur $\overline B$ en $e_1$, où son gradient vaut $e_1 \neq 0$. La condition du premier ordre ne vaut qu'en un point **intérieur**. Au bord, le gradient est normal à la sphère et dirigé vers l'extérieur (ou nul).`
    },
    {
      id: 'agreg-15-ds-02', title: 'Laplacien et principe du maximum', difficulty: 3, points: 8,
      statement: r`Soit $\Omega$ un ouvert borné non vide de $\mathbb{R}^n$, $\overline\Omega$ son adhérence et $\partial\Omega = \overline\Omega \setminus \Omega$ sa frontière. Pour $f$ de classe $\mathcal{C}^2$ sur $\Omega$, on pose $\Delta f = \displaystyle\sum_{i=1}^n\frac{\partial^2f}{\partial x_i^2}$. On considère des fonctions $f : \overline\Omega \to \mathbb{R}$ **continues sur $\overline\Omega$ et de classe $\mathcal{C}^2$ sur $\Omega$**.

1. Montrer que, si $f$ a un maximum local en un point $a \in \Omega$, alors $\Delta f(a) \leq 0$.
2. On suppose $\Delta f > 0$ sur $\Omega$. Montrer que $f$ atteint son maximum sur $\overline\Omega$, et seulement en des points de $\partial\Omega$.
3. On suppose seulement $\Delta f \geq 0$ sur $\Omega$. Montrer que $\max_{\overline\Omega}f = \max_{\partial\Omega}f$. On pourra considérer $f_\varepsilon(x) = f(x) + \varepsilon\|x\|^2$.
4. Soit $u$ et $v$ deux fonctions telles que $\Delta u = \Delta v$ sur $\Omega$. Montrer que $\max_{\overline\Omega}|u - v| = \max_{\partial\Omega}|u - v|$. Quelle conséquence en tire-t-on pour le problème $\Delta u = g$ sur $\Omega$, $u = \varphi$ sur $\partial\Omega$ ?
5. Soit $F : \ ]0 ; +\infty[\ \to \mathbb{R}$ de classe $\mathcal{C}^2$ et $f(x, y) = F(r)$ avec $r = \sqrt{x^2 + y^2}$, sur $\mathbb{R}^2 \setminus \{(0, 0)\}$. Montrer que $\Delta f = F''(r) + \frac{1}{r}F'(r)$, et déterminer les fonctions $f$ de ce type telles que $\Delta f = 0$.
6. Déterminer la fonction $u$, continue sur $\{1 \leq r \leq 2\}$ et vérifiant $\Delta u = 0$ sur $\{1 < r < 2\}$, qui vaut $0$ sur le cercle $r = 1$ et $1$ sur le cercle $r = 2$.
7. Le résultat de la question 3 reste-t-il vrai si $\Omega$ n'est pas borné ?`,
      solution: r`**1.** Pour chaque $i$, la fonction d'une variable $\psi_i(t) = f(a + te_i)$, définie au voisinage de $0$, a un maximum local en $0$. Donc $\psi_i'(0) = 0$ et $\psi_i''(0) \leq 0$ (sinon la formule de Taylor-Young donnerait $\psi_i(t) > \psi_i(0)$ pour $t \neq 0$ petit). Or $\psi_i''(0) = \frac{\partial^2f}{\partial x_i^2}(a)$. En sommant, $\Delta f(a) \leq 0$.

**2.** $\overline\Omega$ est fermé et borné, donc compact, et $f$ est continue : le maximum est atteint. S'il l'était en $a \in \Omega$, ce serait un maximum local et $\Delta f(a) \leq 0$ d'après 1 : contradiction.

**3.** On a $\Delta(\|x\|^2) = 2n$, donc $\Delta f_\varepsilon = \Delta f + 2n\varepsilon > 0$ sur $\Omega$ pour tout $\varepsilon > 0$. D'après 2, $\max_{\overline\Omega}f_\varepsilon = \max_{\partial\Omega}f_\varepsilon$. Soit $R$ tel que $\|x\| \leq R$ sur $\overline\Omega$. Alors
$$\max_{\overline\Omega}f \leq \max_{\overline\Omega}f_\varepsilon = \max_{\partial\Omega}f_\varepsilon \leq \max_{\partial\Omega}f + \varepsilon R^2.$$
En faisant tendre $\varepsilon$ vers $0$, $\max_{\overline\Omega}f \leq \max_{\partial\Omega}f$. L'autre inégalité est claire. (La frontière n'est pas vide : sinon $\Omega$ serait à la fois ouvert et fermé, donc égal à $\mathbb{R}^n$ par connexité, et non borné.)

**4.** Soit $w = u - v$ : $\Delta w = 0$ et $\Delta(-w) = 0$. La question 3 donne, pour tout $x \in \overline\Omega$, $w(x) \leq \max_{\partial\Omega}w \leq \max_{\partial\Omega}|w|$ et $-w(x) \leq \max_{\partial\Omega}(-w) \leq \max_{\partial\Omega}|w|$. Donc $\max_{\overline\Omega}|w| \leq \max_{\partial\Omega}|w|$, et l'égalité suit.
Conséquence : si $u$ et $v$ sont deux solutions du problème avec la même donnée $\varphi$ au bord, alors $u - v = 0$ sur $\partial\Omega$, donc $u = v$. Il y a **unicité** de la solution (si elle existe), et elle dépend continûment de la donnée au bord, pour la norme uniforme.

**5.** $\frac{\partial r}{\partial x} = \frac{x}{r}$, donc $\frac{\partial f}{\partial x} = F'(r)\frac{x}{r}$, puis
$$\frac{\partial^2f}{\partial x^2} = F''(r)\frac{x^2}{r^2} + F'(r)\left(\frac{1}{r} - \frac{x^2}{r^3}\right).$$
On ajoute l'expression analogue en $y$ : $\Delta f = F''(r) + F'(r)\left(\frac{2}{r} - \frac{r^2}{r^3}\right) = F''(r) + \frac{1}{r}F'(r)$.
L'équation $\Delta f = 0$ équivaut à $rF''(r) + F'(r) = (rF')'(r) = 0$, soit $rF'(r) = \alpha$, constante. Donc $F(r) = \alpha\ln r + \beta$, avec $\alpha, \beta \in \mathbb{R}$.

**6.** La fonction $u(x, y) = \frac{\ln r}{\ln 2}$ convient d'après la question 5 : elle vaut $0$ pour $r = 1$ et $1$ pour $r = 2$. L'ouvert $\{1 < r < 2\}$ est borné : c'est la seule solution d'après la question 4.

**7.** Non. Sur le demi-plan $\Omega = \{(x, y) : y > 0\}$, la fonction $f(x, y) = y$ vérifie $\Delta f = 0$. Elle est nulle sur la frontière, mais n'est pas majorée sur $\Omega$.`
    },
    {
      id: 'agreg-15-ds-03', title: 'Régularité des valeurs propres simples', difficulty: 4, points: 10,
      statement: r`On munit $\mathbb{R}^n$ du produit scalaire usuel, avec $n \geq 2$. On peut utiliser sans démonstration le théorème des fonctions implicites. Soit $A_0 \in \mathcal{S}_n(\mathbb{R})$, $\lambda_0$ une valeur propre **simple** de $A_0$ et $x_0$ un vecteur propre unitaire associé.

**Partie A : dépendance de classe $\mathcal{C}^{\infty}$**
On considère $F : \mathcal{S}_n(\mathbb{R}) \times (\mathbb{R}^n \times \mathbb{R}) \to \mathbb{R}^n \times \mathbb{R}$ définie par $F(A, (x, \lambda)) = \big(Ax - \lambda x,\ \|x\|^2 - 1\big)$.
1. Calculer la différentielle partielle $L$ de $F$ par rapport à $(x, \lambda)$ au point $(A_0, (x_0, \lambda_0))$, et montrer que $L$ est inversible.
2. En déduire qu'il existe un voisinage ouvert $\mathcal{U}$ de $A_0$ dans $\mathcal{S}_n(\mathbb{R})$ et des applications $\lambda : \mathcal{U} \to \mathbb{R}$ et $x : \mathcal{U} \to \mathbb{R}^n$ de classe $\mathcal{C}^{\infty}$ telles que $\lambda(A_0) = \lambda_0$, $x(A_0) = x_0$ et, pour tout $A \in \mathcal{U}$, $Ax(A) = \lambda(A)x(A)$ et $\|x(A)\| = 1$.

**Partie B : dérivées**
Soit $H \in \mathcal{S}_n(\mathbb{R})$. Pour $t$ réel assez petit, on pose $A_t = A_0 + tH$, $\ell(t) = \lambda(A_t)$ et $y(t) = x(A_t)$. On complète $x_0 = e_1$ en une base orthonormée $(e_1, \dots, e_n)$ de vecteurs propres de $A_0$, de valeurs propres $\mu_1 = \lambda_0, \mu_2, \dots, \mu_n$.
3. Montrer que $\ell'(t) = \langle Hy(t), y(t) \rangle$. En particulier, $\mathrm{d}\lambda_{A_0}(H) = \langle Hx_0, x_0 \rangle$.
4. Montrer que $y'(0) = \displaystyle\sum_{j=2}^n\frac{\langle He_1, e_j \rangle}{\lambda_0 - \mu_j}e_j$, puis que $\ell''(0) = 2\displaystyle\sum_{j=2}^n\frac{\langle He_1, e_j \rangle^2}{\lambda_0 - \mu_j}$.
5. Vérifier ces formules pour $A_0 = \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}$, $\lambda_0 = 3$ et $H = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, en calculant directement $\ell(t)$.

**Partie C : valeurs propres multiples**
6. Pour $(a, b) \in \mathbb{R}^2$, soit $M(a, b) = \begin{pmatrix} a & b \\ b & -a \end{pmatrix}$. Déterminer la plus grande valeur propre de $M(a, b)$ et montrer qu'elle n'est pas une fonction différentiable de $(a, b)$ en $(0, 0)$.
7. Pour $A \in \mathcal{S}_n(\mathbb{R})$, soit $\lambda_{\max}(A)$ la plus grande valeur propre de $A$. Montrer que $\lambda_{\max}$ est convexe et continue sur $\mathcal{S}_n(\mathbb{R})$. Retrouver, à l'aide de la question 4, le signe de $\ell''(0)$ lorsque $\lambda_0 = \lambda_{\max}(A_0)$ est simple.`,
      solution: r`**1.** $F$ est polynomiale, donc de classe $\mathcal{C}^{\infty}$. Pour $(h, \mu) \in \mathbb{R}^n \times \mathbb{R}$, les termes du premier ordre de $F(A_0, (x_0 + h, \lambda_0 + \mu))$ donnent
$$L(h, \mu) = \big(A_0h - \lambda_0h - \mu x_0,\ 2\langle x_0, h \rangle\big).$$
$L$ est un endomorphisme de $\mathbb{R}^n \times \mathbb{R}$ : il suffit de prouver son injectivité. Supposons $L(h, \mu) = 0$. En faisant le produit scalaire de $(A_0 - \lambda_0)h = \mu x_0$ avec $x_0$, et comme $A_0$ est symétrique, $\mu = \langle (A_0 - \lambda_0)h, x_0 \rangle = \langle h, (A_0 - \lambda_0)x_0 \rangle = 0$. Donc $h \in \ker(A_0 - \lambda_0I_n)$. La matrice $A_0$ étant diagonalisable, la valeur propre simple $\lambda_0$ a un sous-espace propre de dimension $1$ : $h = cx_0$. Enfin $\langle x_0, h \rangle = c = 0$. Ainsi $(h, \mu) = (0, 0)$.

**2.** $F(A_0, (x_0, \lambda_0)) = 0$ et $L$ est inversible. Le théorème des fonctions implicites, appliqué à $F$ de classe $\mathcal{C}^{\infty}$, donne un voisinage ouvert $\mathcal{U}$ de $A_0$ et une fonction $A \mapsto (x(A), \lambda(A))$ de classe $\mathcal{C}^{\infty}$ telle que $F(A, (x(A), \lambda(A))) = 0$ : ce sont les propriétés demandées.

**3.** Pour $t$ assez petit, $A_ty(t) = \ell(t)y(t)$. On dérive : $Hy + A_ty' = \ell'y + \ell y'$. En faisant le produit scalaire avec $y$, unitaire : $\langle Hy, y \rangle + \langle A_ty', y \rangle = \ell' + \ell\langle y', y \rangle$. Or $\langle A_ty', y \rangle = \langle y', A_ty \rangle = \ell\langle y', y \rangle$. Donc $\ell'(t) = \langle Hy(t), y(t) \rangle$. En $t = 0$, on obtient $\mathrm{d}\lambda_{A_0}(H) = \langle Hx_0, x_0 \rangle$.

**4.** En $t = 0$, l'identité dérivée s'écrit $(A_0 - \lambda_0)y'(0) = \ell'(0)e_1 - He_1$. En faisant le produit scalaire avec $e_j$, $j \geq 2$ : $(\mu_j - \lambda_0)\langle y'(0), e_j \rangle = -\langle He_1, e_j \rangle$, et $\mu_j \neq \lambda_0$ car $\lambda_0$ est simple. De plus, $\|y(t)\|^2 = 1$ donne $\langle y'(0), e_1 \rangle = 0$. D'où l'expression de $y'(0)$.
On dérive ensuite $\ell'(t) = \langle Hy(t), y(t) \rangle$ : comme $H$ est symétrique, $\ell''(0) = 2\langle He_1, y'(0) \rangle = 2\sum_{j=2}^n\frac{\langle He_1, e_j \rangle^2}{\lambda_0 - \mu_j}$.

**5.** $A_t = \begin{pmatrix} 1 & t \\ t & 3 \end{pmatrix}$ a pour polynôme caractéristique $X^2 - 4X + 3 - t^2$. La valeur propre voisine de $3$ est $\ell(t) = 2 + \sqrt{1 + t^2} = 3 + \frac{t^2}{2} + o(t^2)$. Donc $\ell'(0) = 0$ et $\ell''(0) = 1$. Par les formules : le vecteur propre associé à $\lambda_0 = 3$ est $\varepsilon_2 = (0, 1)$, et $\langle H\varepsilon_2, \varepsilon_2 \rangle = 0$ ; l'autre valeur propre est $1$, de vecteur propre $\varepsilon_1 = (1, 0)$, et $\langle H\varepsilon_2, \varepsilon_1 \rangle = 1$, donc $\ell''(0) = \frac{2 \times 1}{3 - 1} = 1$.

**6.** Le polynôme caractéristique de $M(a, b)$ est $X^2 - (a^2 + b^2)$ : la plus grande valeur propre est $\sqrt{a^2 + b^2}$. C'est la norme euclidienne, qui n'est pas différentiable en $(0, 0)$ : sa restriction à l'axe $b = 0$ est $a \mapsto |a|$. L'hypothèse de simplicité est donc indispensable, puisque $0$ est valeur propre double de $M(0, 0)$.

**7.** Par le théorème spectral, $\lambda_{\max}(A) = \max_{\|x\| = 1}\langle Ax, x \rangle$. Soit $A, B \in \mathcal{S}_n(\mathbb{R})$ et $t \in [0 ; 1]$. Pour tout $x$ unitaire,
$$\langle ((1 - t)A + tB)x, x \rangle = (1 - t)\langle Ax, x \rangle + t\langle Bx, x \rangle \leq (1 - t)\lambda_{\max}(A) + t\lambda_{\max}(B),$$
et l'on passe au maximum sur $x$ : $\lambda_{\max}$ est convexe. De plus, pour $x$ unitaire, $\langle Ax, x \rangle \leq \langle Bx, x \rangle + \|A - B\| \leq \lambda_{\max}(B) + \|A - B\|$ ; en échangeant les rôles, $|\lambda_{\max}(A) - \lambda_{\max}(B)| \leq \|A - B\|$ : la fonction est $1$-lipschitzienne, donc continue.
Si $\lambda_0 = \lambda_{\max}(A_0)$ est simple, alors $\lambda_0 - \mu_j > 0$ pour tout $j \geq 2$, donc $\ell''(0) \geq 0$. C'est cohérent : les valeurs propres, rangées dans l'ordre croissant, dépendent continûment de la matrice, donc $\ell(t) = \lambda_{\max}(A_t)$ pour $t$ petit, et $t \mapsto \lambda_{\max}(A_0 + tH)$ est convexe. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
