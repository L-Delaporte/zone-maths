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
  const FIG_LAGRANGE = `<svg class="geo-svg-figure" viewBox="-110 -80 220 160" width="260" height="189" style="width:100%; max-width:260px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercle de contrainte et droites de niveau parallèles : aux deux points où un extremum est atteint, la droite de niveau est tangente au cercle" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="0" cy="0" r="50"/><g stroke-width="0.8" stroke-dasharray="5 3"><line x1="-100" y1="50" x2="60" y2="-70"/><line x1="-80" y1="60" x2="80" y2="-60"/><line x1="-60" y1="70" x2="100" y2="-50"/></g><g stroke-width="1.5"><line x1="-23.3" y1="80" x2="110" y2="-20"/><line x1="-110" y1="20" x2="23.3" y2="-80"/></g><line x1="30" y1="40" x2="48" y2="64"/><polygon points="48,64 40.8,59.4 45.6,55.8" fill="currentColor"/><g fill="currentColor" stroke="none"><circle cx="30" cy="40" r="3.5"/><circle cx="-30" cy="-40" r="3.5"/></g></svg>`;

  const COURSE = {
    title: 'AG-15 : Calcul différentiel, extrema et sous-variétés',
    domain: 'Analyse',
    scope: 'both',
    intro: r`Près d'un point, une fonction de plusieurs variables ressemble à une application linéaire : sa **différentielle**. Tout le chapitre exploite cette idée. On calcule sur l'application linéaire, puis on revient à la fonction.

**Les questions du chapitre :** où une fonction atteint-elle ses extrema, avec ou sans contrainte ? Quand peut-on résoudre $F(x, y) = 0$ en $y$ ? Que dit la dérivée d'une courbe sur sa forme ?`,
    prerequis: [
      { id: 'L2-CAL', pour: r`dérivées partielles, gradient, points critiques` },
      { id: 'L2-CRB', pour: r`courbes paramétrées planes` },
      { id: 'agreg-08', pour: r`formes quadratiques et signature, pour la hessienne` },
      { id: 'agreg-12', pour: r`compacité et théorème du point fixe` }
    ],
    objectives: [
      r`Calculer une différentielle par un développement limité, y compris pour des fonctions de matrices.`,
      r`Distinguer existence de dérivées partielles, différentiabilité et classe $\mathcal{C}^1$, avec des contre-exemples.`,
      r`Rechercher et caractériser les extrema d'une fonction de plusieurs variables.`,
      r`Énoncer et utiliser les théorèmes d'inversion locale et des fonctions implicites.`,
      r`Étudier une courbe du plan ou de l'espace : point singulier, longueur, courbure, plan osculateur.`,
      r`Calculer une intégrale curviligne et construire une courbe de Bézier.`,
      r`Déterminer un espace tangent et résoudre un problème d'extrema liés (externe).`
    ],
    keyPoints: [
      {
        title: '1. Différentielle et dérivées partielles',
        content: r`Soit $U$ un ouvert de $\mathbb{R}^n$, $f : U \to \mathbb{R}^p$ et $a \in U$.

:::definition Différentielle
$f$ est **différentiable** en $a$ s'il existe une application linéaire $L : \mathbb{R}^n \to \mathbb{R}^p$ telle que
$$f(a + h) = f(a) + L(h) + o(\|h\|).$$
$L$ est unique : on la note $\mathrm{d}f_a$. Sa matrice est la matrice **jacobienne** $\left(\frac{\partial f_i}{\partial x_j}(a)\right)$. La notion ne dépend pas du choix des normes.
:::

:::exemple
Pour $f(x, y) = x^2y$ en $a = (1, 2)$ : $(1 + h)^2(2 + k) = 2 + 4h + k + (2h^2 + 2hk + h^2k)$. La parenthèse est un $o(\|(h, k)\|)$, donc $\mathrm{d}f_a(h, k) = 4h + k$.
:::

:::propriete
Si $f$ est différentiable en $a$, alors $f$ est continue en $a$ et admet en $a$ une dérivée selon tout vecteur $v$ : $D_vf(a) = \mathrm{d}f_a(v)$.
:::

:::contre-exemple Les réciproques sont fausses
On pose $f(0, 0) = 0$ dans les deux cas.
• $f(x, y) = \frac{xy}{x^2 + y^2}$ a des dérivées partielles en $(0, 0)$ sans y être continue.
• $f(x, y) = \frac{x^2y}{x^4 + y^2}$ a une dérivée selon **tout** vecteur en $(0, 0)$. Mais elle vaut $\frac12$ sur la parabole $y = x^2$ privée de l'origine : elle n'est pas continue en $(0, 0)$.
:::

:::theoreme Classe $\mathcal{C}^1$
$f$ est de classe $\mathcal{C}^1$ sur $U$ (différentiable, avec $a \mapsto \mathrm{d}f_a$ continue) si et seulement si toutes ses dérivées partielles existent et sont **continues** sur $U$.
:::

:::question Une fonction différentiable est-elle de classe $\mathcal{C}^1$ ?
Non, déjà pour $n = 1$ : $x \mapsto x^2\sin\frac1x$, prolongée par $0$, est dérivable sur $\mathbb{R}$. Mais sa dérivée $2x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$.
:::`
      },
      {
        title: '2. Calculer une différentielle',
        content: r`:::methode Le réflexe
Développer $f(a + h)$ et isoler la partie **linéaire en $h$**. C'est plus sûr que les dérivées partielles dès que la variable est une matrice.
:::

:::theoreme Composition
$\mathrm{d}(g \circ f)_a = \mathrm{d}g_{f(a)} \circ \mathrm{d}f_a$ : les jacobiennes se multiplient. En particulier, si $\varphi(t) = f(\gamma(t))$ avec $f$ à valeurs réelles, $\varphi'(t) = \langle \nabla f(\gamma(t)), \gamma'(t) \rangle$.
:::

:::definition Gradient
Pour $f : U \to \mathbb{R}$ et un produit scalaire fixé, $\nabla f(a)$ est le vecteur tel que $\mathrm{d}f_a(h) = \langle \nabla f(a), h \rangle$ pour tout $h$. Il est orthogonal aux lignes de niveau et donne la direction de plus forte pente.
:::

:::exemple Carré et inverse d'une matrice
• $(M + H)^2 = M^2 + (MH + HM) + H^2$ : la différentielle de $M \mapsto M^2$ est $H \mapsto MH + HM$. Ce n'est $2MH$ que si $MH = HM$.
• Pour $M$ inversible, $(M + H)^{-1} = (I + M^{-1}H)^{-1}M^{-1} = M^{-1} - M^{-1}HM^{-1} + o(\|H\|)$ : la différentielle de l'inversion est $H \mapsto -M^{-1}HM^{-1}$.
:::

**Différentielles à connaître.**

| Application | Différentielle |
|:---|:---|
| $f$ linéaire | $\mathrm{d}f_a = f$ |
| $B$ bilinéaire | $\mathrm{d}B_{(a,b)}(h, k) = B(h, b) + B(a, k)$ |
| $\det$ | $\mathrm{d}(\det)_M(H) = \operatorname{tr}\big(\operatorname{com}(M)^{\mathsf T}H\big)$ ; en $I_n$, c'est la trace |
| $\exp$ sur $\mathcal{M}_n(\mathbb{R})$ | $\mathrm{d}(\exp)_0 = \mathrm{id}$ ; si $HM = MH$, $\mathrm{d}(\exp)_M(H) = e^MH$ |
| $x \mapsto \langle Ax, x \rangle$, $A$ symétrique | gradient $2Ax$ |
| Norme euclidienne, en $x \neq 0$ | gradient $\frac{x}{\lVert x\rVert}$ |

:::attention
Une norme n'est jamais différentiable en $0$ : sur une droite passant par $0$, elle se comporte comme $t \mapsto |t|$.
:::`
      },
      {
        title: '3. Inégalité des accroissements finis',
        content: r`:::propriete Fonctions à valeurs réelles
Si $f : U \to \mathbb{R}$ est différentiable et si $[a ; b] \subset U$, il existe $c \in {]a ; b[}$ tel que $f(b) - f(a) = \mathrm{d}f_c(b - a)$.
:::

:::contre-exemple Cette égalité est fausse à valeurs dans $\mathbb{R}^2$
Pour $f(t) = (\cos t, \sin t)$, $f(2\pi) - f(0) = 0$, mais $f'(c)$ n'est jamais nul : sa norme vaut $1$.
:::

Pour des valeurs vectorielles, il reste une inégalité, et elle suffit en pratique.

:::theoreme Inégalité des accroissements finis
Si $f : U \to \mathbb{R}^p$ est différentiable, si $[a ; b] \subset U$ et si $\|\mathrm{d}f_x\| \leq k$ pour tout $x \in [a ; b]$, alors $\|f(b) - f(a)\| \leq k\|b - a\|$.
:::

:::demonstration pour $f$ de classe $\mathcal{C}^1$
1. Posons $\varphi(t) = f(a + t(b - a))$ sur $[0 ; 1]$. Alors $\varphi'(t) = \mathrm{d}f_{a + t(b-a)}(b - a)$, donc $\|\varphi'(t)\| \leq k\|b - a\|$.
2. Comme $\varphi$ est de classe $\mathcal{C}^1$, $f(b) - f(a) = \int_0^1\varphi'(t)\,\mathrm{d}t$.
3. On majore la norme de l'intégrale par l'intégrale de la norme.
:::

:::corollaire
• Sur un ouvert **convexe**, une différentielle bornée par $k$ donne une fonction $k$-lipschitzienne.
• Sur un ouvert **connexe**, $f$ est constante si et seulement si $\mathrm{d}f = 0$.
• Soit $(f_k)$ de classe $\mathcal{C}^1$ sur $U$. Si $f_k \to f$ simplement et si $(\mathrm{d}f_k)$ converge uniformément sur tout compact vers $g$, alors $f$ est différentiable et $\mathrm{d}f = g$.
:::

:::question Que se passe-t-il si l'ouvert n'est pas connexe ?
Sur $]0 ; 1[ \cup {]2 ; 3[}$, la fonction égale à $0$ sur le premier intervalle et à $1$ sur le second a une dérivée nulle, sans être constante. L'inégalité demande que le **segment** $[a ; b]$ soit dans l'ouvert.
:::`
      },
      {
        title: r`4. Ordre deux : théorème de Schwarz et formules de Taylor`,
        content: r`:::theoreme Théorème de Schwarz
Si $f$ est de classe $\mathcal{C}^2$, alors $\frac{\partial^2f}{\partial x_i\partial x_j} = \frac{\partial^2f}{\partial x_j\partial x_i}$.
:::

:::contre-exemple L'hypothèse compte
Pour $f(x, y) = xy\frac{x^2 - y^2}{x^2 + y^2}$, $f(0, 0) = 0$, les deux dérivées croisées existent en $(0, 0)$ et valent $1$ et $-1$.
:::

:::definition Hessienne
Pour $f$ de classe $\mathcal{C}^2$ à valeurs réelles, la différentielle seconde $\mathrm{d}^2f_a$ est une forme bilinéaire symétrique. Sa matrice est la **hessienne** $H_f(a) = \left(\frac{\partial^2f}{\partial x_i\partial x_j}(a)\right)$.
:::

:::theoreme Deux formules de Taylor à l'ordre $2$ ($f$ de classe $\mathcal{C}^2$)
• **Taylor-Young**, résultat **local** :
$$f(a + h) = f(a) + \mathrm{d}f_a(h) + \tfrac{1}{2}\mathrm{d}^2f_a(h, h) + o(\|h\|^2).$$
• **Reste intégral**, résultat **global**, si $[a, a + h] \subset U$ :
$$f(a + h) = f(a) + \mathrm{d}f_a(h) + \int_0^1(1 - t)\,\mathrm{d}^2f_{a + th}(h, h)\,\mathrm{d}t.$$
:::

Toutes deux s'obtiennent à partir de la fonction d'une variable $t \mapsto f(a + th)$.

:::exemple Position d'une surface par rapport à son plan tangent
Pour la surface $z = f(x, y)$, le plan tangent en $a$ a pour équation $z = f(a) + \mathrm{d}f_a(m - a)$. L'écart entre la surface et ce plan est $\frac12\mathrm{d}^2f_a(h, h) + o(\|h\|^2)$.

Si $H_f(a)$ est définie, la surface reste d'un seul côté du plan près de $a$. Si $H_f(a)$ est de signature $(1, 1)$, elle le traverse : c'est le cas de $z = x^2 - y^2$ en $(0, 0)$.
:::`
      },
      {
        title: '5. Chercher un extremum : le point critique, puis la hessienne',
        content: r`Soit $f : U \to \mathbb{R}$, avec $U$ **ouvert**, et $a \in U$.

:::theoreme Conditions nécessaires
• **Ordre 1.** Si $f$ est différentiable en $a$ et y a un extremum local, alors $\mathrm{d}f_a = 0$ : $a$ est un **point critique**.
• **Ordre 2.** Si $f$ est de classe $\mathcal{C}^2$ et si $a$ est un minimum local, alors $H_f(a)$ est positive.
:::

:::theoreme Condition suffisante d'ordre 2
Soit $a$ un point critique d'une fonction de classe $\mathcal{C}^2$.
• Si $H_f(a)$ est définie positive (resp. négative), $a$ est un minimum (resp. maximum) local strict.
• Si $H_f(a)$ a deux valeurs propres de signes contraires, $a$ n'est pas un extremum : c'est un **point col**.
:::

La démonstration est dans le quatrième développement.

<svg class="geo-svg-figure" viewBox="0 0 420 232" width="420" height="232" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Lignes de niveau au voisinage d'un point critique. À gauche, un minimum : ellipses emboîtées, avec un gradient orthogonal à une ellipse et dirigé vers l'extérieur. À droite, un point col : hyperboles et leurs deux asymptotes." xmlns="http://www.w3.org/2000/svg"><defs><marker id="a15-r" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-rouge, #dc2626)"/></marker></defs><path d="M124.3,110 L124.1,108.6 L123.8,107.2 L123.3,105.8 L122.6,104.5 L121.7,103.2 L120.6,102 L119.3,100.9 L117.9,99.9 L116.3,99 L114.6,98.2 L112.8,97.6 L110.9,97.1 L109,96.7 L107,96.5 L105,96.4 L103,96.5 L101,96.7 L99.1,97.1 L97.2,97.6 L95.4,98.2 L93.7,99 L92.1,99.9 L90.7,100.9 L89.4,102 L88.3,103.2 L87.4,104.5 L86.7,105.8 L86.2,107.2 L85.9,108.6 L85.8,110 L85.9,111.4 L86.2,112.8 L86.7,114.2 L87.4,115.5 L88.3,116.8 L89.4,118 L90.7,119.1 L92.1,120.1 L93.7,121 L95.4,121.8 L97.2,122.4 L99.1,122.9 L101,123.3 L103,123.5 L105,123.6 L107,123.5 L109,123.3 L110.9,122.9 L112.8,122.4 L114.6,121.8 L116.3,121 L117.9,120.1 L119.3,119.1 L120.6,118 L121.7,116.8 L122.6,115.5 L123.3,114.2 L123.8,112.8 L124.1,111.4 L124.3,110" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><path d="M143.5,110 L143.3,107.2 L142.7,104.3 L141.6,101.6 L140.2,98.9 L138.3,96.4 L136.1,94 L133.6,91.8 L130.8,89.8 L127.6,88 L124.3,86.4 L120.7,85.1 L116.9,84.1 L113,83.4 L109,82.9 L105,82.8 L101,82.9 L97,83.4 L93.1,84.1 L89.3,85.1 L85.8,86.4 L82.4,88 L79.2,89.8 L76.4,91.8 L73.9,94 L71.7,96.4 L69.8,98.9 L68.4,101.6 L67.3,104.3 L66.7,107.2 L66.5,110 L66.7,112.8 L67.3,115.7 L68.4,118.4 L69.8,121.1 L71.7,123.6 L73.9,126 L76.4,128.2 L79.2,130.2 L82.4,132 L85.7,133.6 L89.3,134.9 L93.1,135.9 L97,136.6 L101,137.1 L105,137.2 L109,137.1 L113,136.6 L116.9,135.9 L120.7,134.9 L124.3,133.6 L127.6,132 L130.8,130.2 L133.6,128.2 L136.1,126 L138.3,123.6 L140.2,121.1 L141.6,118.4 L142.7,115.7 L143.3,112.8 L143.5,110" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><path d="M162.8,110 L162.4,105.7 L161.5,101.5 L159.9,97.4 L157.8,93.4 L155,89.6 L151.7,86 L147.9,82.7 L143.6,79.7 L138.9,77 L133.9,74.6 L128.5,72.7 L122.8,71.2 L117,70.1 L111,69.4 L105,69.2 L99,69.4 L93,70.1 L87.2,71.2 L81.5,72.7 L76.1,74.6 L71.1,77 L66.4,79.7 L62.1,82.7 L58.3,86 L55,89.6 L52.2,93.4 L50.1,97.4 L48.5,101.5 L47.6,105.7 L47.3,110 L47.6,114.3 L48.5,118.5 L50.1,122.6 L52.2,126.6 L55,130.4 L58.3,134 L62.1,137.3 L66.4,140.3 L71.1,143 L76.1,145.4 L81.5,147.3 L87.2,148.8 L93,149.9 L99,150.6 L105,150.8 L111,150.6 L117,149.9 L122.8,148.8 L128.5,147.3 L133.9,145.4 L138.9,143 L143.6,140.3 L147.9,137.3 L151.7,134 L155,130.4 L157.8,126.6 L159.9,122.6 L161.5,118.5 L162.4,114.3 L162.8,110" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><path d="M182,110 L181.6,104.3 L180.3,98.7 L178.2,93.2 L175.3,87.9 L171.7,82.8 L167.3,78 L162.2,73.6 L156.5,69.5 L150.3,66 L143.5,62.8 L136.3,60.3 L128.8,58.2 L121,56.7 L113,55.9 L105,55.6 L97,55.9 L89,56.7 L81.2,58.2 L73.7,60.3 L66.5,62.8 L59.7,66 L53.5,69.5 L47.8,73.6 L42.7,78 L38.3,82.8 L34.7,87.9 L31.8,93.2 L29.7,98.7 L28.4,104.3 L28,110 L28.4,115.7 L29.7,121.3 L31.8,126.8 L34.7,132.1 L38.3,137.2 L42.7,142 L47.8,146.4 L53.5,150.5 L59.7,154 L66.5,157.2 L73.7,159.7 L81.2,161.8 L89,163.3 L97,164.1 L105,164.4 L113,164.1 L121,163.3 L128.8,161.8 L136.3,159.7 L143.5,157.2 L150.3,154 L156.5,150.5 L162.2,146.4 L167.3,142 L171.7,137.2 L175.3,132.1 L178.2,126.8 L180.3,121.3 L181.6,115.7 L182,110" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><circle cx="105" cy="110" r="3.5" fill="var(--text-main, #0f172a)"/><line x1="128.9" y1="88.7" x2="147.5" y2="55.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" marker-end="url(#a15-r)"/><path d="M398.9,187.3 L394.9,182.9 L391.1,178.8 L387.5,174.8 L384.2,171 L381,167.4 L378,164 L375.2,160.7 L372.6,157.6 L370.2,154.6 L367.9,151.7 L365.7,148.9 L363.7,146.3 L361.9,143.7 L360.1,141.3 L358.5,138.9 L357,136.6 L355.7,134.4 L354.4,132.3 L353.3,130.2 L352.3,128.2 L351.4,126.2 L350.5,124.3 L349.8,122.4 L349.2,120.6 L348.7,118.8 L348.3,117 L348,115.2 L347.7,113.5 L347.6,111.7 L347.5,110 L347.6,108.3 L347.7,106.5 L348,104.8 L348.3,103 L348.7,101.2 L349.2,99.4 L349.8,97.6 L350.5,95.7 L351.4,93.8 L352.3,91.8 L353.3,89.8 L354.4,87.7 L355.7,85.6 L357,83.4 L358.5,81.1 L360.1,78.7 L361.9,76.3 L363.7,73.7 L365.7,71.1 L367.9,68.3 L370.2,65.4 L372.6,62.4 L375.2,59.3 L378,56 L381,52.6 L384.2,49 L387.5,45.2 L391.1,41.2 L394.9,37.1 L398.9,32.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><path d="M237.7,26.1 L242.1,30.1 L246.2,33.9 L250.2,37.5 L254,40.8 L257.6,44 L261,47 L264.3,49.8 L267.4,52.4 L270.4,54.8 L273.3,57.1 L276.1,59.3 L278.7,61.3 L281.3,63.1 L283.7,64.9 L286.1,66.5 L288.4,68 L290.6,69.3 L292.7,70.6 L294.8,71.7 L296.8,72.7 L298.8,73.6 L300.7,74.5 L302.6,75.2 L304.4,75.8 L306.2,76.3 L308,76.7 L309.8,77 L311.5,77.3 L313.3,77.4 L315,77.5 L316.7,77.4 L318.5,77.3 L320.2,77 L322,76.7 L323.8,76.3 L325.6,75.8 L327.4,75.2 L329.3,74.5 L331.2,73.6 L333.2,72.7 L335.2,71.7 L337.3,70.6 L339.4,69.3 L341.6,68 L343.9,66.5 L346.3,64.9 L348.7,63.1 L351.3,61.3 L353.9,59.3 L356.7,57.1 L359.6,54.8 L362.6,52.4 L365.7,49.8 L369,47 L372.4,44 L376,40.8 L379.8,37.5 L383.8,33.9 L387.9,30.1 L392.3,26.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-linejoin="round"/><path d="M231.1,187.3 L235.1,182.9 L238.9,178.8 L242.5,174.8 L245.8,171 L249,167.4 L252,164 L254.8,160.7 L257.4,157.6 L259.8,154.6 L262.1,151.7 L264.3,148.9 L266.3,146.3 L268.1,143.7 L269.9,141.3 L271.5,138.9 L273,136.6 L274.3,134.4 L275.6,132.3 L276.7,130.2 L277.7,128.2 L278.6,126.2 L279.5,124.3 L280.2,122.4 L280.8,120.6 L281.3,118.8 L281.7,117 L282,115.2 L282.3,113.5 L282.4,111.7 L282.5,110 L282.4,108.3 L282.3,106.5 L282,104.8 L281.7,103 L281.3,101.2 L280.8,99.4 L280.2,97.6 L279.5,95.7 L278.6,93.8 L277.7,91.8 L276.7,89.8 L275.6,87.7 L274.3,85.6 L273,83.4 L271.5,81.1 L269.9,78.7 L268.1,76.3 L266.3,73.7 L264.3,71.1 L262.1,68.3 L259.8,65.4 L257.4,62.4 L254.8,59.3 L252,56 L249,52.6 L245.8,49 L242.5,45.2 L238.9,41.2 L235.1,37.1 L231.1,32.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><path d="M237.7,193.9 L242.1,189.9 L246.2,186.1 L250.2,182.5 L254,179.2 L257.6,176 L261,173 L264.3,170.2 L267.4,167.6 L270.4,165.2 L273.3,162.9 L276.1,160.7 L278.7,158.7 L281.3,156.9 L283.7,155.1 L286.1,153.5 L288.4,152 L290.6,150.7 L292.7,149.4 L294.8,148.3 L296.8,147.3 L298.8,146.4 L300.7,145.5 L302.6,144.8 L304.4,144.2 L306.2,143.7 L308,143.3 L309.8,143 L311.5,142.7 L313.3,142.6 L315,142.5 L316.7,142.6 L318.5,142.7 L320.2,143 L322,143.3 L323.8,143.7 L325.6,144.2 L327.4,144.8 L329.3,145.5 L331.2,146.4 L333.2,147.3 L335.2,148.3 L337.3,149.4 L339.4,150.7 L341.6,152 L343.9,153.5 L346.3,155.1 L348.7,156.9 L351.3,158.7 L353.9,160.7 L356.7,162.9 L359.6,165.2 L362.6,167.6 L365.7,170.2 L369,173 L372.4,176 L376,179.2 L379.8,182.5 L383.8,186.1 L387.9,189.9 L392.3,193.9" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-linejoin="round"/><path d="M398.4,177.4 L394.9,173 L391.7,168.8 L388.7,164.8 L385.8,161 L383.2,157.3 L380.8,153.7 L378.6,150.2 L376.5,146.9 L374.6,143.7 L372.9,140.5 L371.4,137.5 L370,134.5 L368.7,131.6 L367.7,128.8 L366.7,126 L366,123.3 L365.3,120.6 L364.8,117.9 L364.5,115.3 L364.3,112.6 L364.2,110 L364.3,107.4 L364.5,104.7 L364.8,102.1 L365.3,99.4 L366,96.7 L366.7,94 L367.7,91.2 L368.7,88.4 L370,85.5 L371.4,82.5 L372.9,79.5 L374.6,76.3 L376.5,73.1 L378.6,69.8 L380.8,66.3 L383.2,62.7 L385.8,59 L388.7,55.2 L391.7,51.2 L394.9,47 L398.4,42.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><path d="M247.6,26.6 L252,30.1 L256.2,33.3 L260.2,36.3 L264,39.2 L267.7,41.8 L271.3,44.2 L274.8,46.4 L278.1,48.5 L281.3,50.4 L284.5,52.1 L287.5,53.6 L290.5,55 L293.4,56.3 L296.2,57.3 L299,58.3 L301.7,59 L304.4,59.7 L307.1,60.2 L309.7,60.5 L312.4,60.7 L315,60.8 L317.6,60.7 L320.3,60.5 L322.9,60.2 L325.6,59.7 L328.3,59 L331,58.3 L333.8,57.3 L336.6,56.3 L339.5,55 L342.5,53.6 L345.5,52.1 L348.7,50.4 L351.9,48.5 L355.2,46.4 L358.7,44.2 L362.3,41.8 L366,39.2 L369.8,36.3 L373.8,33.3 L378,30.1 L382.4,26.6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-linejoin="round"/><path d="M231.6,177.4 L235.1,173 L238.3,168.8 L241.3,164.8 L244.2,161 L246.8,157.3 L249.2,153.7 L251.4,150.2 L253.5,146.9 L255.4,143.7 L257.1,140.5 L258.6,137.5 L260,134.5 L261.3,131.6 L262.3,128.8 L263.3,126 L264,123.3 L264.7,120.6 L265.2,117.9 L265.5,115.3 L265.7,112.6 L265.8,110 L265.7,107.4 L265.5,104.7 L265.2,102.1 L264.7,99.4 L264,96.7 L263.3,94 L262.3,91.2 L261.3,88.4 L260,85.5 L258.6,82.5 L257.1,79.5 L255.4,76.3 L253.5,73.1 L251.4,69.8 L249.2,66.3 L246.8,62.7 L244.2,59 L241.3,55.2 L238.3,51.2 L235.1,47 L231.6,42.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><path d="M247.6,193.4 L252,189.9 L256.2,186.7 L260.2,183.7 L264,180.8 L267.7,178.2 L271.3,175.8 L274.8,173.6 L278.1,171.5 L281.3,169.6 L284.5,167.9 L287.5,166.4 L290.5,165 L293.4,163.7 L296.2,162.7 L299,161.7 L301.7,161 L304.4,160.3 L307.1,159.8 L309.7,159.5 L312.4,159.3 L315,159.2 L317.6,159.3 L320.3,159.5 L322.9,159.8 L325.6,160.3 L328.3,161 L331,161.7 L333.8,162.7 L336.6,163.7 L339.5,165 L342.5,166.4 L345.5,167.9 L348.7,169.6 L351.9,171.5 L355.2,173.6 L358.7,175.8 L362.3,178.2 L366,180.8 L369.8,183.7 L373.8,186.7 L378,189.9 L382.4,193.4" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-linejoin="round"/><line x1="230" y1="25" x2="400" y2="195" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="230" y1="195" x2="400" y2="25" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><circle cx="315" cy="110" r="3.5" fill="var(--text-main, #0f172a)"/><text x="105" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">minimum : ellipses</text><text x="315" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">col : hyperboles</text></svg>

**Deux variables.** On pose $r = \frac{\partial^2f}{\partial x^2}(a)$, $s = \frac{\partial^2f}{\partial x\partial y}(a)$ et $t = \frac{\partial^2f}{\partial y^2}(a)$.

| Signe de $rt - s^2$ | Conclusion en un point critique |
|:---|:---|
| $rt - s^2 > 0$ | minimum local strict si $r > 0$, maximum local strict si $r < 0$ |
| $rt - s^2 < 0$ | point col |
| $rt - s^2 = 0$ | on ne peut pas conclure |

:::contre-exemple Hessienne dégénérée
$x^2 + y^4$ et $x^2 + y^3$ ont la même hessienne en $(0, 0)$. La première a un minimum en ce point, la seconde non.
:::

:::attention Extrema globaux
Le calcul des points critiques ne prouve jamais l'**existence**. Elle vient d'ordinaire de la compacité, ou de la condition $f(x) \to +\infty$ quand $\|x\| \to +\infty$ sur un fermé non borné. On compare ensuite les valeurs aux points critiques et sur la frontière.
:::

:::question $f$ a un seul point critique sur $\mathbb{R}^2$, et c'est un minimum local strict. Est-ce un minimum global ?
Pas forcément, contrairement au cas d'une variable. Exemple : $f(x, y) = x^2 + y^2(1 + x)^3$. Son seul point critique est $(0, 0)$, de hessienne $2I_2$. Pourtant $f(-3, y) = 9 - 8y^2 \to -\infty$.
:::`
      },
      {
        title: r`6. Fonctions convexes de plusieurs variables`,
        scope: 'externe',
        content: r`Soit $\Omega$ un ouvert **convexe** de $\mathbb{R}^n$ et $f : \Omega \to \mathbb{R}$.

:::theoreme Caractérisations d'ordre 1
Si $f$ est de classe $\mathcal{C}^1$, les propriétés suivantes sont équivalentes :
• $f$ est convexe ;
• $f(y) \geq f(x) + \langle \nabla f(x), y - x \rangle$ pour tous $x, y$ : le graphe est au-dessus de ses hyperplans tangents ;
• $\langle \nabla f(y) - \nabla f(x), y - x \rangle \geq 0$ pour tous $x, y$ : le gradient est monotone.
:::

:::theoreme Caractérisation d'ordre 2
Si $f$ est de classe $\mathcal{C}^2$, $f$ est convexe si et seulement si $H_f(x)$ est positive pour tout $x$. Si $H_f(x)$ est définie positive partout, $f$ est strictement convexe. La réciproque est fausse : $x \mapsto x^4$.
:::

:::corollaire Ce que la convexité apporte à l'optimisation
• **Tout point critique d'une fonction convexe est un minimum global.**
• Une fonction strictement convexe a au plus un minimum.
:::

:::exemple L'exemple fondamental
Soit $A \in \mathcal{S}_n^{++}(\mathbb{R})$, $b \in \mathbb{R}^n$ et $J(x) = \frac{1}{2}\langle Ax, x \rangle - \langle b, x \rangle$. Alors $\nabla J(x) = Ax - b$ et $H_J = A$. L'unique minimum de $J$ est la solution de $Ax = b$ : c'est la base de la méthode du gradient.
:::

:::contre-exemple Strictement convexe n'assure pas l'existence
$x \mapsto e^x$ est strictement convexe sur $\mathbb{R}$ et n'a pas de minimum.
:::

:::remarque
Une fonction convexe sur un ouvert convexe de $\mathbb{R}^n$ est toujours continue, et même localement lipschitzienne.
:::`
      },
      {
        title: '7. Inverser localement, résoudre une équation implicite',
        content: r`:::idee
Si la différentielle est inversible, l'équation linéaire approchée a une solution unique. Ces deux théorèmes disent que l'équation de départ aussi, **localement**.
:::

:::theoreme Inversion locale
Soit $f : U \to \mathbb{R}^n$ de classe $\mathcal{C}^k$ ($k \geq 1$) sur un ouvert $U$ de $\mathbb{R}^n$, et $a \in U$ tel que $\mathrm{d}f_a$ soit **inversible**.

Il existe un ouvert $V \ni a$ et un ouvert $W \ni f(a)$ tels que $f$ induise un $\mathcal{C}^k$-difféomorphisme de $V$ sur $W$. De plus, $\mathrm{d}(f^{-1})_{f(x)} = (\mathrm{d}f_x)^{-1}$.
:::

:::corollaire Version globale
$f$ de classe $\mathcal{C}^k$ sur $U$ est un $\mathcal{C}^k$-difféomorphisme de $U$ sur l'ouvert $f(U)$ si et seulement si $f$ est **injective** et $\mathrm{d}f_x$ inversible pour tout $x \in U$.
:::

:::contre-exemple L'injectivité ne vient pas gratuitement
$f(x, y) = (e^x\cos y, e^x\sin y)$ a un jacobien $e^{2x} \neq 0$ partout. Pourtant $f(x, y + 2\pi) = f(x, y)$.
:::

:::theoreme Fonctions implicites
Soit $F : U \subset \mathbb{R}^p \times \mathbb{R}^q \to \mathbb{R}^q$ de classe $\mathcal{C}^k$ et $(a, b) \in U$ tel que $F(a, b) = 0$ et que $\partial_yF(a, b)$ soit **inversible**.

Il existe des ouverts $A \ni a$, $B \ni b$ et une unique fonction $\varphi : A \to B$, de classe $\mathcal{C}^k$, tels que, pour $(x, y) \in A \times B$ : $F(x, y) = 0 \iff y = \varphi(x)$. De plus
$$\mathrm{d}\varphi_x = -\big(\partial_yF(x, \varphi(x))\big)^{-1} \circ \partial_xF(x, \varphi(x)).$$
:::

:::exemple Le cercle
$F(x, y) = x^2 + y^2 - 1$. En $(0, 1)$, $\partial_yF = 2 \neq 0$ : on résout en $y = \sqrt{1 - x^2}$, et $\varphi'(x) = -\frac{\partial_xF}{\partial_yF} = -\frac{x}{y}$. En $(1, 0)$, $\partial_yF = 0$ : le cercle n'est pas un graphe en $y$ près de ce point, mais on peut exprimer $x$ en fonction de $y$.
:::

:::remarque
À l'interne, ces deux théorèmes sont admis, mais leur énoncé et leur emploi sont au programme.
:::`
      },
      {
        title: r`8. Sous-variétés de $\mathbb{R}^n$ et espace tangent`,
        scope: 'externe',
        content: r`:::definition Sous-variété
Une partie non vide $M$ de $\mathbb{R}^n$ est une **sous-variété** de classe $\mathcal{C}^k$ et de dimension $d$ si, pour tout $a \in M$, il existe un ouvert $U \ni a$ vérifiant l'une des conditions équivalentes suivantes.
• **Équation** : il existe $g : U \to \mathbb{R}^{n - d}$ de classe $\mathcal{C}^k$ telle que $M \cap U = g^{-1}(\{0\})$, avec $\mathrm{d}g_x$ surjective pour tout $x \in M \cap U$.
• **Graphe** : à permutation près des coordonnées, $M \cap U$ est le graphe d'une fonction de classe $\mathcal{C}^k$ d'un ouvert de $\mathbb{R}^d$ dans $\mathbb{R}^{n-d}$.
• **Paramétrisation** : il existe un ouvert $\omega$ de $\mathbb{R}^d$ et $\psi : \omega \to \mathbb{R}^n$ de classe $\mathcal{C}^k$, de différentielle partout injective, qui est un **homéomorphisme** de $\omega$ sur $M \cap U$.
• **Redressement** : il existe un $\mathcal{C}^k$-difféomorphisme $\Phi$ de $U$ sur un ouvert de $\mathbb{R}^n$ tel que $\Phi(M \cap U) = \Phi(U) \cap (\mathbb{R}^d \times \{0\})$.
:::

:::definition Espace tangent
$T_aM$ est l'ensemble des vecteurs $\gamma'(0)$, où $\gamma : {]-\varepsilon ; \varepsilon[} \to \mathbb{R}^n$ est de classe $\mathcal{C}^1$, à valeurs dans $M$, avec $\gamma(0) = a$. C'est un sous-espace vectoriel de dimension $d$ :
$$T_aM = \ker \mathrm{d}g_a = \operatorname{Im}\mathrm{d}\psi_{\psi^{-1}(a)}.$$
:::

:::exemple Trois sous-variétés à connaître

| Sous-variété | Dimension | Espace tangent |
|:---|:---|:---|
| Sphère $S^{n-1}$ | $n - 1$ | en $a$ : $a^{\perp}$ |
| $SL_n(\mathbb{R})$ | $n^2 - 1$ | en $I_n$ : matrices de trace nulle |
| $O_n(\mathbb{R})$ | $\frac{n(n-1)}{2}$ | en $I_n$ : matrices antisymétriques |

Pour $O_n(\mathbb{R})$, on prend $g(M) = M^{\mathsf T}M - I_n$, à valeurs dans l'espace des matrices **symétriques** : c'est le choix qui rend $\mathrm{d}g_M$ surjective.
:::

:::contre-exemple
• $\{xy = 0\}$ (croisement) et $\{y^2 = x^3\}$ (rebroussement) ne sont pas des sous-variétés de classe $\mathcal{C}^1$.
• Une courbe en forme de « 6 » a une paramétrisation injective, de dérivée jamais nulle. Mais ce n'est pas un homéomorphisme sur son image.
:::`
      },
      {
        title: '9. Extrema liés : les multiplicateurs de Lagrange',
        scope: 'externe',
        content: r`Soit $U$ un ouvert de $\mathbb{R}^n$, $f, g_1, \dots, g_p : U \to \mathbb{R}$ de classe $\mathcal{C}^1$ et $S = \{x \in U : g_1(x) = \dots = g_p(x) = 0\}$.

:::theoreme Extrema liés
Si la restriction de $f$ à $S$ a un extremum local en $a \in S$ et si les formes linéaires $\mathrm{d}(g_1)_a, \dots, \mathrm{d}(g_p)_a$ sont **linéairement indépendantes**, il existe des réels uniques $\lambda_1, \dots, \lambda_p$ tels que
$$\mathrm{d}f_a = \lambda_1\,\mathrm{d}(g_1)_a + \dots + \lambda_p\,\mathrm{d}(g_p)_a.$$
:::

${FIG_LAGRANGE}

:::idee Sens géométrique
$\mathrm{d}f_a$ est nulle sur l'espace tangent $T_aS$. Autrement dit, $\nabla f(a)$ est normal à $S$, et la ligne de niveau de $f$ qui passe par $a$ est tangente à $S$.
:::

:::exemple
Extrema de $f(x, y) = x + y$ sur le cercle $x^2 + y^2 = 1$. La condition $(1, 1) = 2\lambda(x, y)$ donne $x = y = \pm\frac{1}{\sqrt2}$. Le cercle est compact, donc les extrema existent : ce sont $\sqrt2$ et $-\sqrt2$.
:::

:::contre-exemple L'indépendance ne peut pas être omise
Sur $S = \{x^3 - y^2 = 0\}$, on a $x \geq 0$ : la fonction $f(x, y) = x$ a un minimum en $(0, 0)$. En ce point, $\mathrm{d}g = 0$ et $\mathrm{d}f \neq 0$ : aucun $\lambda$ ne convient.
:::

:::attention
La condition est nécessaire, pas suffisante. L'existence d'un extremum se prouve à part, le plus souvent par la compacité de $S$.
:::

**Applications** : théorème spectral (extrema de $\langle Ax, x \rangle$ sur la sphère), inégalités arithmético-géométrique, de Hölder et de Hadamard, distance d'un point à une sous-variété.`
      },
      {
        title: '10. Courbes planes : forme locale, longueur, courbure',
        content: r`Soit $\gamma : I \to \mathbb{R}^2$ de classe $\mathcal{C}^k$. Un point est **régulier** si $\gamma'(t) \neq 0$, **birégulier** si $(\gamma'(t), \gamma''(t))$ est libre.

:::propriete Étude locale
Soit $p \geq 1$ le plus petit entier tel que $\gamma^{(p)}(t_0) \neq 0$, et $q > p$ le plus petit tel que $(\gamma^{(p)}(t_0), \gamma^{(q)}(t_0))$ soit libre. La tangente est dirigée par $\gamma^{(p)}(t_0)$, et les parités de $p$ et $q$ donnent la forme de la courbe.
:::

| $p$ | $q$ | Nature du point |
|:---|:---|:---|
| impair | pair | ordinaire |
| impair | impair | inflexion |
| pair | impair | rebroussement de première espèce |
| pair | pair | rebroussement de seconde espèce |

<svg class="geo-svg-figure" viewBox="0 0 420 314" width="420" height="314" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre arcs près d'un point, avec leur tangente horizontale en pointillés. Ordinaire : l'arc reste d'un côté de la tangente. Inflexion : il la traverse. Rebroussement de première espèce : deux branches de part et d'autre de la tangente. Rebroussement de seconde espèce : deux branches du même côté." xmlns="http://www.w3.org/2000/svg"><line x1="35" y1="75" x2="180" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><path d="M45,27 L47,30.1 L49,33.2 L51,36.1 L53,38.9 L55,41.7 L57,44.3 L59,46.8 L61,49.2 L63,51.5 L65,53.7 L67,55.7 L69,57.7 L71,59.6 L73,61.3 L75,63 L77,64.5 L79,66 L81,67.3 L83,68.5 L85,69.7 L87,70.7 L89,71.6 L91,72.4 L93,73.1 L95,73.7 L97,74.1 L99,74.5 L101,74.8 L103,74.9 L105,75 L107,74.9 L109,74.8 L111,74.5 L113,74.1 L115,73.7 L117,73.1 L119,72.4 L121,71.6 L123,70.7 L125,69.7 L127,68.5 L129,67.3 L131,66 L133,64.5 L135,63 L137,61.3 L139,59.6 L141,57.7 L143,55.7 L145,53.7 L147,51.5 L149,49.2 L151,46.8 L153,44.3 L155,41.7 L157,38.9 L159,36.1 L161,33.2 L163,30.1 L165,27" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="105" cy="75" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="245" y1="75" x2="390" y2="75" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><path d="M255,125 L257,120.2 L259,115.7 L261,111.5 L263,107.5 L265,103.9 L267,100.6 L269,97.5 L271,94.7 L273,92.1 L275,89.8 L277,87.7 L279,85.8 L281,84.1 L283,82.6 L285,81.3 L287,80.1 L289,79.1 L291,78.2 L293,77.5 L295,76.9 L297,76.4 L299,75.9 L301,75.6 L303,75.4 L305,75.2 L307,75.1 L309,75.1 L311,75 L313,75 L315,75 L317,75 L319,75 L321,75 L323,74.9 L325,74.8 L327,74.6 L329,74.4 L331,74.1 L333,73.7 L335,73.1 L337,72.5 L339,71.8 L341,70.9 L343,69.9 L345,68.8 L347,67.4 L349,65.9 L351,64.2 L353,62.3 L355,60.2 L357,57.9 L359,55.3 L361,52.5 L363,49.4 L365,46.1 L367,42.5 L369,38.6 L371,34.3 L373,29.8 L375,25" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="315" cy="75" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="35" y1="215" x2="180" y2="215" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><path d="M165,265 L161.1,260.2 L157.3,255.7 L153.6,251.5 L150.1,247.5 L146.7,243.9 L143.4,240.6 L140.3,237.5 L137.3,234.7 L134.4,232.2 L131.7,229.8 L129.1,227.7 L126.6,225.8 L124.3,224.1 L122.1,222.6 L120,221.3 L118.1,220.1 L116.3,219.1 L114.6,218.2 L113.1,217.5 L111.7,216.9 L110.4,216.4 L109.3,215.9 L108.3,215.6 L107.4,215.4 L106.7,215.2 L106.1,215.1 L105.6,215.1 L105.3,215 L105.1,215 L105,215 L105.1,215 L105.3,215 L105.6,215 L106.1,214.9 L106.7,214.8 L107.4,214.6 L108.3,214.4 L109.3,214.1 L110.4,213.7 L111.7,213.1 L113.1,212.5 L114.6,211.8 L116.3,210.9 L118.1,209.9 L120,208.8 L122.1,207.4 L124.3,205.9 L126.6,204.2 L129.1,202.3 L131.7,200.2 L134.4,197.9 L137.3,195.3 L140.3,192.5 L143.4,189.4 L146.7,186.1 L150.1,182.5 L153.6,178.6 L157.3,174.3 L161.1,169.8 L165,165" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="105" cy="215" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="245" y1="215" x2="390" y2="215" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><path d="M375,199 L371.1,200.3 L367.3,201.6 L363.6,202.9 L360.1,204.2 L356.7,205.4 L353.4,206.5 L350.3,207.5 L347.3,208.5 L344.4,209.4 L341.7,210.3 L339.1,211 L336.6,211.7 L334.3,212.3 L332.1,212.8 L330,213.3 L328.1,213.6 L326.3,214 L324.6,214.2 L323.1,214.4 L321.7,214.6 L320.4,214.7 L319.3,214.8 L318.3,214.9 L317.4,214.9 L316.7,215 L316.1,215 L315.6,215 L315.3,215 L315.1,215 L315,215 L315.1,215 L315.3,215 L315.6,215 L316.1,215 L316.7,215 L317.4,214.9 L318.3,214.9 L319.3,214.8 L320.4,214.6 L321.7,214.4 L323.1,214.1 L324.6,213.7 L326.3,213.2 L328.1,212.6 L330,211.8 L332.1,210.7 L334.3,209.5 L336.6,207.9 L339.1,206.1 L341.7,203.9 L344.4,201.4 L347.3,198.3 L350.3,194.8 L353.4,190.8 L356.7,186.1 L360.1,180.7 L363.6,174.6 L367.3,167.6 L371.1,159.8 L375,151" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><circle cx="315" cy="215" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="105" y="99" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">ordinaire (1, 2)</text><text x="315" y="142" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">inflexion (1, 3)</text><text x="105" y="286" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">rebroussement</text><text x="105" y="304" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1re espèce (2, 3)</text><text x="315" y="286" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">rebroussement</text><text x="315" y="304" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">2de espèce (2, 4)</text></svg>

:::definition Longueur et abscisse curviligne
La longueur d'un arc de classe $\mathcal{C}^1$ est $\int_a^b\|\gamma'(t)\|\,\mathrm{d}t$ ; elle ne dépend pas du paramétrage. L'**abscisse curviligne** est $s(t) = \int_{t_0}^t\|\gamma'(u)\|\,\mathrm{d}u$.
:::

:::definition Repère de Frenet et courbure
Pour un arc régulier de classe $\mathcal{C}^2$ du plan orienté, $\vec T = \frac{\mathrm{d}\gamma}{\mathrm{d}s}$ et $\vec N$ est l'image de $\vec T$ par la rotation d'angle $\frac\pi2$. La **courbure** $\kappa$ est définie par $\frac{\mathrm{d}\vec T}{\mathrm{d}s} = \kappa\vec N$ :
$$\kappa = \frac{x'y'' - x''y'}{(x'^2 + y'^2)^{3/2}}.$$
Si $\kappa \neq 0$, le centre de courbure est $\gamma + \frac{1}{\kappa}\vec N$ : c'est le centre du cercle osculateur.
:::

:::exemple
Pour un graphe $y = f(x)$, $\kappa = \frac{f''}{(1 + f'^2)^{3/2}}$. La parabole $y = x^2$ a pour courbure $2$ en $0$ : son cercle osculateur au sommet a pour rayon $\frac12$ et pour centre $\big(0, \frac12\big)$.
:::

:::remarque En coordonnées polaires
Pour $\rho = \rho(\theta)$, $\mathrm{d}s = \sqrt{\rho^2 + \rho'^2}\,\mathrm{d}\theta$. Si la courbe passe par le pôle pour $\theta = \theta_0$ (et si $\rho$ ne s'annule pas ailleurs au voisinage), sa tangente en ce point est la droite d'angle polaire $\theta_0$.
:::`
      },
      {
        title: r`11. Courbes de l'espace et intégrales curvilignes`,
        content: r`:::idee
Dans le plan, une courbe régulière peut seulement tourner. Dans l'espace, elle peut aussi quitter le plan où elle tourne : la **torsion** mesure ce second mouvement.
:::

:::definition Plan osculateur, repère de Frenet
Soit $\gamma$ un arc **birégulier** de classe $\mathcal{C}^3$ de l'espace euclidien orienté. Le **plan osculateur** au point $\gamma(t)$ est le plan passant par ce point et dirigé par $\gamma'(t)$ et $\gamma''(t)$.

Le repère de Frenet est formé de la tangente $\vec T = \frac{\gamma'}{\|\gamma'\|}$, de la normale $\vec N = \frac{\mathrm{d}\vec T/\mathrm{d}s}{\|\mathrm{d}\vec T/\mathrm{d}s\|}$ et de la binormale $\vec B = \vec T \wedge \vec N$, orthogonale au plan osculateur.
:::

:::theoreme Formules de Frenet
Il existe des fonctions $\kappa > 0$ (courbure) et $\tau$ (torsion) telles que
$$\frac{\mathrm{d}\vec T}{\mathrm{d}s} = \kappa\vec N, \qquad \frac{\mathrm{d}\vec N}{\mathrm{d}s} = -\kappa\vec T + \tau\vec B, \qquad \frac{\mathrm{d}\vec B}{\mathrm{d}s} = -\tau\vec N.$$
On les calcule par $\kappa = \dfrac{\|\gamma' \wedge \gamma''\|}{\|\gamma'\|^3}$ et $\tau = \dfrac{\det(\gamma', \gamma'', \gamma''')}{\|\gamma' \wedge \gamma''\|^2}$.
:::

La torsion est nulle partout si et seulement si la courbe est plane : $\vec B$ est alors constant. (Certains ouvrages prennent le signe opposé pour $\tau$.)

:::exemple L'hélice $\gamma(t) = (\cos t, \sin t, t)$
$\gamma' = (-\sin t, \cos t, 1)$, de norme $\sqrt2$, et $\gamma'' = (-\cos t, -\sin t, 0)$. Donc $\gamma' \wedge \gamma'' = (\sin t, -\cos t, 1)$, de norme $\sqrt2$. Avec $\gamma''' = (\sin t, -\cos t, 0)$, le déterminant vaut $1$. On obtient $\kappa = \frac12$ et $\tau = \frac12$, constantes.
:::

:::definition Intégrale curviligne
Soit $\vec F = (P, Q)$ un champ de vecteurs continu sur un ouvert $\Omega$ du plan, et $\gamma = (x, y) : [a ; b] \to \Omega$ de classe $\mathcal{C}^1$. L'intégrale de la forme différentielle $\omega = P\,\mathrm{d}x + Q\,\mathrm{d}y$ le long de $\gamma$ est
$$\int_\gamma P\,\mathrm{d}x + Q\,\mathrm{d}y = \int_a^b\big\langle\vec F(\gamma(t)), \gamma'(t)\big\rangle\,\mathrm{d}t.$$
C'est le **travail** de la force $\vec F$ le long de $\gamma$. Il change de signe quand on inverse le sens de parcours. La définition est la même dans l'espace, avec trois composantes.
:::

:::theoreme Champ de gradient
Si $\vec F = \nabla f$ avec $f$ de classe $\mathcal{C}^1$, alors $\int_\gamma\omega = f(\gamma(b)) - f(\gamma(a))$ : le travail ne dépend que des extrémités.

Si $P$ et $Q$ sont de classe $\mathcal{C}^1$, il faut pour cela $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ (Schwarz). Cette condition suffit si $\Omega$ est **étoilé** (Poincaré).
:::

:::exemple Deux travaux sur le cercle unité, parcouru une fois
• $\vec F = (y, x)$ est le gradient de $xy$ : le travail sur tout le cercle est nul.
• $\vec F = (-y, x)$ : $\int_0^{2\pi}(\sin^2t + \cos^2t)\,\mathrm{d}t = 2\pi$. Ce champ n'est pas un gradient, et en effet $\frac{\partial Q}{\partial x} = 1 \neq -1 = \frac{\partial P}{\partial y}$.
:::

:::question Sur $\mathbb{R}^2 \setminus \{(0, 0)\}$, $\vec F = \frac{1}{x^2 + y^2}(-y, x)$ vérifie la condition croisée. Est-ce un gradient ?
Non : son travail sur le cercle unité vaut $2\pi \neq 0$. L'ouvert n'est pas étoilé, à cause du trou en $(0, 0)$. Sur le demi-plan $x > 0$, qui est étoilé, c'est bien un gradient : celui de $\arctan\frac yx$.
:::`
      },
      {
        title: '12. Courbes de Bézier',
        content: r`:::idee
On veut dessiner une courbe lisse en déplaçant quelques points. Les polynômes de Bernstein fournissent des poids positifs, de somme $1$ : la courbe est un barycentre mobile de ces points.
:::

:::definition
Soit $P_0, \dots, P_n$ des points du plan ou de l'espace, appelés **points de contrôle**. La courbe de Bézier associée est
$$B(t) = \sum_{k=0}^n\binom nkt^k(1 - t)^{n-k}P_k, \qquad t \in [0 ; 1].$$
C'est un barycentre : $\sum_k\binom nkt^k(1 - t)^{n-k} = 1$ et tous les poids sont positifs.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 220" width="400" height="220" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de Bézier cubique de points de contrôle P0, P1, P2 et P3. Elle part de P0 et arrive en P3, tangente au premier et au dernier segment du polygone. Le point de paramètre 1/2 s'obtient en prenant trois fois de suite des milieux." xmlns="http://www.w3.org/2000/svg"><path d="M40,190 L90,40 L260,30 L350,180" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M65,115 L175,35 L305,105" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-linejoin="round"/><path d="M120,75 L240,70" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8" stroke-linejoin="round"/><path d="M40,190 L42.6,182.6 L45.4,175.5 L48.4,168.6 L51.5,161.9 L54.9,155.4 L58.4,149.2 L62.1,143.2 L65.9,137.5 L69.9,132 L74.1,126.8 L78.4,121.7 L82.8,117 L87.4,112.4 L92.1,108.1 L96.9,104.1 L101.8,100.2 L106.9,96.7 L112,93.3 L117.2,90.3 L122.6,87.4 L128,84.8 L133.5,82.5 L139.1,80.3 L144.8,78.5 L150.5,76.9 L156.3,75.5 L162.2,74.4 L168.1,73.5 L174,72.9 L180,72.5 L186,72.4 L192.1,72.5 L198.1,72.9 L204.2,73.5 L210.3,74.4 L216.4,75.5 L222.5,76.9 L228.6,78.5 L234.7,80.4 L240.7,82.6 L246.8,85 L252.8,87.7 L258.8,90.6 L264.7,93.8 L270.6,97.2 L276.5,100.9 L282.3,104.8 L288,109 L293.7,113.5 L299.3,118.2 L304.8,123.2 L310.2,128.5 L315.6,134 L320.8,139.8 L325.9,145.8 L331,152.1 L335.9,158.7 L340.7,165.5 L345.4,172.6 L350,180" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.8" stroke-linejoin="round"/><circle cx="40" cy="190" r="4" fill="var(--text-main, #0f172a)"/><circle cx="90" cy="40" r="4" fill="var(--text-main, #0f172a)"/><circle cx="260" cy="30" r="4" fill="var(--text-main, #0f172a)"/><circle cx="350" cy="180" r="4" fill="var(--text-main, #0f172a)"/><circle cx="65" cy="115" r="3.5" fill="var(--fig-vert, #047857)"/><circle cx="175" cy="35" r="3.5" fill="var(--fig-vert, #047857)"/><circle cx="305" cy="105" r="3.5" fill="var(--fig-vert, #047857)"/><circle cx="120" cy="75" r="3.5" fill="var(--fig-orange, #b45309)"/><circle cx="240" cy="70" r="3.5" fill="var(--fig-orange, #b45309)"/><circle cx="180" cy="72.5" r="5" fill="var(--fig-rouge, #dc2626)"/><text x="22" y="212" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">P₀</text><text x="72" y="32" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">P₁</text><text x="266" y="24" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">P₂</text><text x="352" y="202" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">P₃</text><text x="180" y="96.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">B(1/2)</text></svg>

:::propriete
• **Extrémités.** $B(0) = P_0$ et $B(1) = P_n$. En général, la courbe ne passe pas par les autres points.
• **Tangentes.** $B'(0) = n\overrightarrow{P_0P_1}$ et $B'(1) = n\overrightarrow{P_{n-1}P_n}$ : la courbe est tangente au premier et au dernier côté du polygone, s'ils ne sont pas réduits à un point.
• **Enveloppe convexe.** La courbe reste dans l'enveloppe convexe des points de contrôle.
• **Invariance affine.** L'image de la courbe par une application affine est la courbe de Bézier des points images.
:::

:::demonstration des tangentes
1. En dérivant, $B'(t) = n\sum_{k=0}^{n-1}\binom{n-1}{k}t^k(1 - t)^{n-1-k}\,\overrightarrow{P_kP_{k+1}}$. On utilise pour cela $k\binom nk = n\binom{n-1}{k-1}$ et $(n - k)\binom nk = n\binom{n-1}{k}$.
2. En $t = 0$, seul le terme $k = 0$ est non nul ; en $t = 1$, seul le terme $k = n - 1$.
:::

:::exemple Un arc de parabole
Avec $P_0(0 ; 0)$, $P_1(1 ; 2)$ et $P_2(2 ; 0)$ : $x = 2t(1 - t) + 2t^2 = 2t$ et $y = 4t(1 - t)$. Donc $y = x(2 - x)$, avec $x \in [0 ; 2]$. Le sommet $(1 ; 1)$ est le milieu du segment qui joint $P_1$ au milieu de $[P_0P_2]$.
:::

:::methode Algorithme de De Casteljau
Pour construire $B(t)$, on remplace chaque couple de points consécutifs $(P_k, P_{k+1})$ par $(1 - t)P_k + tP_{k+1}$. On obtient $n$ points, puis $n - 1$, etc. Le dernier point est $B(t)$. Sur la figure, $t = \frac12$ : on prend trois fois de suite des milieux.
:::

La justification est la formule de Pascal : si $B_{0..n}$ désigne la courbe des points $P_0, \dots, P_n$, alors $B_{0..n}(t) = (1 - t)B_{0..n-1}(t) + tB_{1..n}(t)$.`
      }
    ],
    methods: [
      {
        title: 'Méthode : Rechercher les extrema d\'une fonction de deux variables',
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
        title: 'Méthode : Appliquer le théorème des fonctions implicites et calculer un développement limité',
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
        title: 'Méthode : Résoudre un problème d\'extrema liés (externe)',
        example: r`Extrema de $f(x, y, z) = xyz$ sur la sphère $S$ d'équation $x^2 + y^2 + z^2 = 3$.`,
        steps: [
          r`**1. Existence.** $S$ est compacte et $f$ continue : les extrema sont atteints.`,
          r`**2. Hypothèse d'indépendance.** Avec $g(x, y, z) = x^2 + y^2 + z^2 - 3$, $\nabla g = 2(x, y, z) \neq 0$ en tout point de $S$. Tout extremum vérifie donc $\nabla f = \lambda\nabla g$.`,
          r`**3. Système.** $yz = 2\lambda x$, $xz = 2\lambda y$, $xy = 2\lambda z$. En multipliant respectivement par $x$, $y$, $z$ : $xyz = 2\lambda x^2 = 2\lambda y^2 = 2\lambda z^2$.`,
          r`**4. Résolution.** Si $\lambda = 0$, alors $xyz = 0$ et $f$ vaut $0$. Sinon $x^2 = y^2 = z^2 = 1$ et $f = \pm 1$.`,
          r`**5. Conclusion.** $\max f = 1$ et $\min f = -1$. On retrouve l'inégalité $x^2y^2z^2 \leq \left(\frac{x^2 + y^2 + z^2}{3}\right)^3$, d'abord sur $S$, puis partout par homogénéité.`
        ]
      },
      {
        title: r`Méthode : Étudier un point singulier d'une courbe paramétrée`,
        example: r`$x(t) = t^2$, $y(t) = t^2 + t^3$, au point de paramètre $0$.`,
        steps: [
          r`**1. Repérer le point singulier.** $\gamma'(t) = (2t, 2t + 3t^2)$ s'annule pour $t = 0$ : le point $(0, 0)$ n'est pas régulier.`,
          r`**2. Trouver $p$.** $\gamma''(0) = (2, 2) \neq 0$, donc $p = 2$ : la tangente est dirigée par $(1, 1)$.`,
          r`**3. Trouver $q$.** $\gamma'''(0) = (0, 6)$ n'est pas colinéaire à $(2, 2)$, donc $q = 3$.`,
          r`**4. Conclure.** $p$ est pair et $q$ impair : c'est un rebroussement de première espèce, la courbe est de part et d'autre de sa tangente $y = x$.`,
          r`**5. Contrôler.** $y - x = t^3$ change de signe avec $t$, et $x = t^2 \geq 0$ : les deux branches sont bien de part et d'autre de la droite, du même côté de l'origine.`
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
        proof: r`:::idee
Résoudre $f(x) = y$, c'est trouver un point fixe de $x \mapsto y + x - f(x)$. Si $\mathrm{d}f_a$ est l'identité, cette application est une contraction près de $a$ : le théorème du point fixe donne la solution.
:::

**Réduction.** Quitte à remplacer $f$ par $x \mapsto (\mathrm{d}f_a)^{-1}\big(f(a + x) - f(a)\big)$, obtenue en composant $f$ avec des bijections affines, on suppose $a = 0$, $f(0) = 0$ et $\mathrm{d}f_0 = \mathrm{id}$. On fixe une norme sur $\mathbb{R}^n$.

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

**Étape 5 : fonctions implicites.** On applique l'inversion locale à une application bien choisie. Posons $\Phi(x, y) = (x, F(x, y))$, de classe $\mathcal{C}^1$. Sa jacobienne en $(a, b)$ est $\begin{pmatrix} I_p & 0 \\ \partial_xF & \partial_yF \end{pmatrix}$, inversible car $\partial_yF(a, b)$ l'est. Le théorème précédent donne un ouvert $V \ni (a, b)$ sur lequel $\Phi$ est un $\mathcal{C}^1$-difféomorphisme sur un ouvert $W \ni (a, 0)$. En restreignant $\Phi$, on peut supposer $V = A_0 \times B$, avec $A_0$ et $B$ ouverts. La réciproque est de la forme $\Psi(x, z) = (x, \psi(x, z))$. Soit $A = \{x \in \mathbb{R}^p : (x, 0) \in W\}$, ouvert contenant $a$, et $\varphi(x) = \psi(x, 0) \in B$ pour $x \in A$, de classe $\mathcal{C}^1$. Si $x \in A$, alors $\Psi(x, 0) \in V$, donc $x \in A_0$. Pour $(x, y) \in A \times B$, on a donc $(x, y) \in V$, et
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
        proof: r`:::idee
Si $f$ a un extremum en $a$ sur $S$, sa dérivée est nulle le long de toute courbe tracée sur $S$. Il faut donc construire assez de courbes : le théorème des fonctions implicites les fournit. Hadamard s'en déduit en maximisant $\det$ sur un produit de sphères.
:::

**Étape 1 (point 1) : toute direction de $\bigcap_i\ker\mathrm{d}(g_i)_a$ est tangente à $S$.** Notons $g = (g_1, \dots, g_p) : U \to \mathbb{R}^p$. L'hypothèse dit que $\mathrm{d}g_a$ est de rang $p$, donc surjective. Soit $E = \ker \mathrm{d}g_a = \bigcap_i\ker \mathrm{d}(g_i)_a$, de dimension $n - p$. Montrons que tout $v \in E$ est la vitesse en $0$ d'une courbe de classe $\mathcal{C}^1$ tracée sur $S$ et passant par $a$.

Soit $N = E^{\perp}$, de dimension $p$. La restriction de $\mathrm{d}g_a$ à $N$ est injective (car $N \cap E = \{0\}$), donc c'est un isomorphisme de $N$ sur $\mathbb{R}^p$. Considérons
$$G(t, w) = g(a + tv + w), \qquad (t, w) \text{ voisin de } (0, 0) \text{ dans } \mathbb{R} \times N.$$
$G$ est de classe $\mathcal{C}^1$, $G(0, 0) = 0$, et sa différentielle partielle par rapport à $w$ en $(0, 0)$ est $\mathrm{d}g_{a|N}$, inversible. Par le théorème des fonctions implicites, il existe $\varepsilon > 0$ et $w : \ ]-\varepsilon ; \varepsilon[\ \to N$ de classe $\mathcal{C}^1$ telle que $w(0) = 0$ et $g(a + tv + w(t)) = 0$. En dérivant en $0$ : $\mathrm{d}g_a(v + w'(0)) = 0$, donc $\mathrm{d}g_a(w'(0)) = 0$, puisque $v \in E$. Or $w'(0) \in N$ et $\mathrm{d}g_a$ est injective sur $N$ : $w'(0) = 0$. La courbe $\gamma(t) = a + tv + w(t)$ est tracée sur $S$, avec $\gamma(0) = a$ et $\gamma'(0) = v$.

**Étape 2 : conclusion du point 1.** La fonction $f \circ \gamma$, définie sur un intervalle ouvert, a un extremum local en $0$. Donc $0 = (f \circ \gamma)'(0) = \mathrm{d}f_a(v)$. Ainsi $\mathrm{d}f_a$ est nulle sur $\bigcap_i\ker \mathrm{d}(g_i)_a$. Par dualité en dimension finie, une forme linéaire nulle sur l'intersection des noyaux de formes $\ell_1, \dots, \ell_p$ est combinaison linéaire de $\ell_1, \dots, \ell_p$, d'où le résultat. (Rappel : l'orthogonal dans le dual de $\bigcap_i\ker\ell_i$ est de dimension $n - (n - p) = p$ ; il contient les $\ell_i$, qui en forment donc une base.)

**Étape 3 (point 2) : le maximum existe.** Par homogénéité, et l'inégalité étant claire si l'un des $v_i$ est nul, on se ramène à $\|v_i\| = 1$ pour tout $i$. Soit $K = \{(v_1, \dots, v_n) \in (\mathbb{R}^n)^n : \|v_i\| = 1\}$, compact. La fonction $\det$ y atteint son maximum $m$, et $m \geq 1$ (base canonique).

**Étape 4 : écrire la condition de Lagrange.** Soit $(v_1, \dots, v_n) \in K$ un point où $\det = m$. Les contraintes sont $g_i(v_1, \dots, v_n) = \|v_i\|^2 - 1$, de différentielles $(h_1, \dots, h_n) \mapsto 2\langle v_i, h_i \rangle$. Elles sont non nulles et portent sur des blocs de variables différents : elles sont indépendantes. D'après 1, il existe $\lambda_1, \dots, \lambda_n$ tels que, pour tout $(h_1, \dots, h_n)$,
$$\sum_{i=1}^n\det(v_1, \dots, h_i, \dots, v_n) = \sum_{i=1}^n2\lambda_i\langle v_i, h_i \rangle.$$
En ne gardant qu'un $h_i$ non nul : $\det(v_1, \dots, h_i, \dots, v_n) = 2\lambda_i\langle v_i, h_i \rangle$ pour tout $h_i \in \mathbb{R}^n$.
• Pour $h_i = v_i$ : $m = 2\lambda_i$.
• Pour $h_i = v_j$ avec $j \neq i$ : le déterminant a deux colonnes égales, donc $0 = m\langle v_i, v_j \rangle$. Comme $m \neq 0$, $\langle v_i, v_j \rangle = 0$.
La famille $(v_i)$ est orthonormée, donc $\det(v_1, \dots, v_n) = \pm 1$, et $m = 1$.

**Étape 5 : conclusion.** Pour des vecteurs unitaires, $\det \leq 1$ ; en changeant $v_1$ en $-v_1$, on obtient $|\det| \leq 1$. Si $|\det(v_1, \dots, v_n)| = 1$, alors $(v_1, v_2, \dots, v_n)$ ou $(-v_1, v_2, \dots, v_n)$ réalise le maximum, donc la famille est orthonormée ; la réciproque est claire. On revient au cas général en appliquant ceci aux $\frac{v_i}{\|v_i\|}$. $\blacksquare$`,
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
        proof: r`:::idee
Une fonction est convexe si et seulement si elle l'est sur chaque segment. On se ramène donc à la fonction d'une variable $t \mapsto f(x + t(y - x))$.
:::

**Notation.** Pour $x, y \in \Omega$ et $t \in [0 ; 1]$, posons $x_t = x + t(y - x) \in \Omega$ et $\varphi(t) = f(x_t)$. Alors $\varphi'(t) = \langle \nabla f(x_t), y - x \rangle$.

**Étape 1 : les trois propriétés sont équivalentes (point 1).** *(i) $\Rightarrow$ (ii).* Pour $t \in\ ]0 ; 1]$, la convexité donne $f(x_t) \leq (1 - t)f(x) + tf(y)$, donc $\frac{f(x_t) - f(x)}{t} \leq f(y) - f(x)$. Quand $t \to 0$, le premier membre tend vers $\varphi'(0) = \langle \nabla f(x), y - x \rangle$.

*(ii) $\Rightarrow$ (iii).* On écrit (ii) pour $(x, y)$ puis pour $(y, x)$, et on additionne :
$$0 \geq \langle \nabla f(x), y - x \rangle + \langle \nabla f(y), x - y \rangle = -\langle \nabla f(y) - \nabla f(x), y - x \rangle.$$

*(iii) $\Rightarrow$ (i).* Soit $0 \leq s < t \leq 1$. Comme $x_t - x_s = (t - s)(y - x)$,
$$\varphi'(t) - \varphi'(s) = \langle \nabla f(x_t) - \nabla f(x_s), y - x \rangle = \frac{1}{t - s}\langle \nabla f(x_t) - \nabla f(x_s), x_t - x_s \rangle \geq 0.$$
Donc $\varphi'$ est croissante et $\varphi$ est convexe sur $[0 ; 1]$. En particulier $\varphi(t) \leq (1 - t)\varphi(0) + t\varphi(1)$, c'est-à-dire $f(x_t) \leq (1 - t)f(x) + tf(y)$ : $f$ est convexe.

**Étape 2 : la hessienne (point 2).** Supposons $H_f$ positive en tout point. Alors $\varphi''(t) = \langle H_f(x_t)(y - x), y - x \rangle \geq 0$, donc $\varphi$ est convexe, et on conclut comme ci-dessus.
Réciproquement, supposons $f$ convexe. Soit $x \in \Omega$ et $h \in \mathbb{R}^n$. Pour $\tau > 0$ assez petit, $x + \tau h \in \Omega$, et (iii) donne $\langle \nabla f(x + \tau h) - \nabla f(x), \tau h \rangle \geq 0$. En divisant par $\tau^2$ et en faisant tendre $\tau$ vers $0$, on obtient $\langle H_f(x)h, h \rangle \geq 0$, car $\frac{1}{\tau}\big(\nabla f(x + \tau h) - \nabla f(x)\big) \to H_f(x)h$.

**Étape 3 : les points critiques (point 3).** Si $\nabla f(a) = 0$, la propriété (ii) en $x = a$ s'écrit $f(y) \geq f(a)$ pour tout $y \in \Omega$.

**Étape 4 : existence et unicité du minimum (point 4).** L'hypothèse uniforme $\alpha > 0$ sert ici. Posons $g(x) = f(x) - \frac{\alpha}{2}\|x\|^2$. Alors $H_g(x) = H_f(x) - \alpha I_n$ est positive : $g$ est convexe d'après 2. La propriété (ii) appliquée à $g$ entre $0$ et $x$ donne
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
        proof: r`:::idee
En un point critique, le terme d'ordre $1$ disparaît : le signe de $f(a + h) - f(a)$ est dicté par la forme quadratique hessienne. Pour le triangle, on prouve d'abord que le maximum existe, puis on cherche les points critiques.
:::

**Étape 1 : la condition du second ordre.** Comme $\mathrm{d}f_a = 0$, la formule de Taylor-Young s'écrit
$$f(a + h) - f(a) = \tfrac{1}{2}q(h) + \|h\|^2\varepsilon(h), \qquad \varepsilon(h) \xrightarrow[h \to 0]{} 0. \qquad (*)$$

**a)** Soit $h \neq 0$ fixé. Pour $t$ réel non nul assez petit, $f(a + th) - f(a) \geq 0$. En divisant $(*)$ (écrite pour $th$) par $t^2$ : $\frac{1}{2}q(h) + \|h\|^2\varepsilon(th) \geq 0$. On fait tendre $t$ vers $0$ : $q(h) \geq 0$.

**b)** La sphère unité de $\mathbb{R}^n$ est compacte et $q$ est continue et strictement positive sur cette sphère : elle y atteint un minimum $\alpha > 0$. Par homogénéité, $q(h) \geq \alpha\|h\|^2$ pour tout $h$. Il existe $\delta > 0$ tel que $B(a, \delta) \subset U$ et $|\varepsilon(h)| \leq \frac{\alpha}{4}$ dès que $\|h\| < \delta$. Alors, pour $0 < \|h\| < \delta$,
$$f(a + h) - f(a) \geq \left(\frac{\alpha}{2} - \frac{\alpha}{4}\right)\|h\|^2 > 0.$$

**c)** Si $a$ était un minimum local, $q$ serait positive d'après a). Si $a$ était un maximum local, $-q$ serait positive (on applique a) à $-f$). Les deux sont exclus.

*Cas de deux variables.* Avec $q(h, k) = rh^2 + 2shk + tk^2$ : si $rt - s^2 > 0$, alors $r \neq 0$ et $q(h, k) = r\left(h + \frac{s}{r}k\right)^2 + \frac{rt - s^2}{r}k^2$ est définie, du signe de $r$. Si $rt - s^2 < 0$, le déterminant de $q$ est strictement négatif : ses deux valeurs propres sont de signes contraires, et on est dans le cas c).

**Étape 2 : paramétrer les triangles.** Une rotation ramène l'un des sommets au point d'affixe $1$. Les sommets, parcourus dans le sens direct, sont alors $1$, $e^{ix}$ et $e^{i(x + y)}$, avec $x > 0$, $y > 0$ et $x + y < 2\pi$ : les angles au centre sont $x$, $y$ et $2\pi - x - y$. L'aire (algébrique, positive dans ce sens de parcours) est
$$S(x, y) = \frac{1}{2}\big(\sin x + \sin y - \sin(x + y)\big).$$

**Étape 3 : le maximum existe, par compacité.** Soit $T = \{(x, y) : x > 0,\ y > 0,\ x + y < 2\pi\}$. Son adhérence $\overline T$ est compacte et $S$, continue sur $\mathbb{R}^2$, y atteint un maximum. Sur la frontière, $S = 0$ : $S(0, y) = 0$, $S(x, 0) = 0$ et $S(x, 2\pi - x) = \frac{1}{2}(\sin x - \sin x - 0) = 0$. Comme $S\left(\frac{2\pi}{3}, \frac{2\pi}{3}\right) = \frac{3\sqrt 3}{4} > 0$, le maximum est atteint en un point de l'ouvert $T$, donc en un point critique.

**Étape 4 : points critiques.** $\frac{\partial S}{\partial x} = \frac{1}{2}(\cos x - \cos(x + y))$ et $\frac{\partial S}{\partial y} = \frac{1}{2}(\cos y - \cos(x + y))$. En un point critique, $\cos x = \cos y$ avec $x, y \in\ ]0 ; 2\pi[$ : soit $y = x$, soit $x + y = 2\pi$, ce qui est exclu dans $T$. Donc $y = x \in\ ]0 ; \pi[$ et $\cos x = \cos 2x$, soit $2\cos^2x - \cos x - 1 = (2\cos x + 1)(\cos x - 1) = 0$. Comme $x \in\ ]0 ; \pi[$, $\cos x = -\frac{1}{2}$ et $x = \frac{2\pi}{3}$.

*Conclusion.* Le seul point critique est $\left(\frac{2\pi}{3}, \frac{2\pi}{3}\right)$ : le maximum $\frac{3\sqrt 3}{4}$ est atteint en ce point seulement, c'est-à-dire pour les triangles équilatéraux.

*Contrôle par la hessienne.* En ce point, $r = t = \frac{1}{2}\left(-\sin\frac{2\pi}{3} + \sin\frac{4\pi}{3}\right) = -\frac{\sqrt 3}{2}$ et $s = \frac{1}{2}\sin\frac{4\pi}{3} = -\frac{\sqrt 3}{4}$. Donc $rt - s^2 = \frac{3}{4} - \frac{3}{16} = \frac{9}{16} > 0$ et $r < 0$ : c'est bien un maximum local strict. Mais seul l'argument de compacité prouve qu'il est **global**. $\blacksquare$`,
        tips: [
          r`Le passage de « $q(h) > 0$ » à « $q(h) \geq \alpha\|h\|^2$ » est le point délicat : il utilise la compacité de la sphère unité, donc la dimension finie.`,
          r`En dimension infinie, la condition $q(h) > 0$ pour $h \neq 0$ ne suffit plus : penser à cette question.`,
          r`Savoir donner un cas où la hessienne ne conclut pas : $x^2 + y^4$ et $x^2 + y^3$ ont la même hessienne en $(0, 0)$.`
        ]
      }
      ,{
        title: r`Une courbe plane est déterminée par sa courbure, à un déplacement près`,
        lessons: agregLecons([], [220]),
        statement: r`Soit $I$ un intervalle contenant $0$ et $\kappa : I \to \mathbb{R}$ une fonction continue. On considère des arcs $\gamma : I \to \mathbb{R}^2$ de classe $\mathcal{C}^2$ paramétrés par l'abscisse curviligne, c'est-à-dire tels que $\|\gamma'\| = 1$.
1. Il existe un tel arc de courbure $\kappa$.
2. Deux tels arcs de même courbure $\kappa$ se déduisent l'un de l'autre par un unique déplacement du plan.
3. Les arcs de courbure constante sont des arcs de droites et de cercles.`,
        proof: r`:::idee
La courbure est la vitesse à laquelle la tangente tourne. En l'intégrant une fois, on obtient l'angle de la tangente ; en intégrant une seconde fois, la courbe. Les deux constantes d'intégration, une direction et un point, correspondent au déplacement.
:::

On identifie $\mathbb{R}^2$ à $\mathbb{C}$. Pour un arc $\gamma$ de l'énoncé, on note $z = \gamma'$ : c'est le vecteur $\vec T$, et $\vec N = iz$. La définition de la courbure, $\vec T\,' = \kappa\vec N$, s'écrit donc
$$z' = i\kappa z. \qquad (1)$$

**Étape 1 : la forme des solutions.** L'équation (1) est linéaire, homogène, à coefficient continu. Posons $\theta(s) = \int_0^s\kappa(u)\,\mathrm{d}u$. Ses solutions sont $z(s) = z(0)e^{i\theta(s)}$. En intégrant,
$$\gamma(s) = a + bF(s), \quad F(s) = \int_0^se^{i\theta(u)}\,\mathrm{d}u, \quad a = \gamma(0),\ b = z(0),\ |b| = 1. \qquad (2)$$
La fonction $F$ ne dépend que de $\kappa$.

**Étape 2 : existence (point 1).** L'arc $\gamma = F$ convient. En effet $F' = e^{i\theta}$ est de classe $\mathcal{C}^1$, car $\theta$ l'est ; $|F'| = 1$ ; et $F'' = i\kappa F'$, donc la courbure de $F$ est $\kappa$.

**Étape 3 : unicité (point 2).** Soit $\gamma_1 = a_1 + b_1F$ et $\gamma_2 = a_2 + b_2F$ deux arcs de courbure $\kappa$. L'application
$$D : w \mapsto a_2 + \frac{b_2}{b_1}(w - a_1)$$
est de la forme $w \mapsto cw + d$ avec $|c| = 1$ : c'est un déplacement, et $D \circ \gamma_1 = \gamma_2$.
Un déplacement $w \mapsto cw + d$ qui envoie $\gamma_1$ sur $\gamma_2$ vérifie $c\gamma_1'(0) = \gamma_2'(0)$ et $c\gamma_1(0) + d = \gamma_2(0)$. Ces égalités déterminent $c$, puis $d$ : il est unique (on suppose bien sûr $I$ non réduit à un point).

**Étape 4 : courbure constante (point 3).** Si $\kappa = 0$, $F(s) = s$ : l'arc est porté par une droite. Si $\kappa$ est constante et non nulle, $\theta(s) = \kappa s$ et
$$F(s) = \frac{e^{i\kappa s} - 1}{i\kappa} = \frac{i}{\kappa} + \frac{e^{i\kappa s}}{i\kappa}, \qquad \text{donc} \qquad \Big|F(s) - \frac{i}{\kappa}\Big| = \frac{1}{|\kappa|}.$$
L'arc est porté par un cercle de rayon $\frac{1}{|\kappa|}$. D'après (2), c'est vrai de tout arc de courbure $\kappa$. $\blacksquare$

**Prolongement : la clothoïde.** Pour $\kappa(s) = s$, on obtient $F(s) = \int_0^se^{iu^2/2}\,\mathrm{d}u$. Sa courbure augmente régulièrement : une voiture qui la suit à vitesse constante tourne le volant progressivement. C'est pourquoi on raccorde ainsi une ligne droite et un virage circulaire.

<svg class="geo-svg-figure" viewBox="0 0 400 280" width="400" height="280" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Clothoïde : la courbe passe à l'origine, où sa courbure est nulle, puis s'enroule de plus en plus serrée autour de deux points symétriques." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="140" x2="380" y2="140" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="200" y1="12" x2="200" y2="268" stroke="var(--text-muted, #64748b)" stroke-width="1"/><path d="M200,140 L202.3,140 L204.7,140 L207,140 L209.3,140 L211.7,140 L214,140 L216.3,139.9 L218.7,139.9 L221,139.8 L223.3,139.8 L225.7,139.7 L228,139.6 L230.3,139.5 L232.7,139.4 L235,139.3 L237.3,139.1 L239.6,139 L242,138.8 L244.3,138.5 L246.6,138.3 L248.9,138 L251.2,137.7 L253.6,137.4 L255.9,137.1 L258.2,136.7 L260.5,136.3 L262.8,135.8 L265,135.4 L267.3,134.9 L269.6,134.3 L271.8,133.7 L274.1,133.1 L276.3,132.4 L278.6,131.7 L280.8,131 L283,130.2 L285.1,129.4 L287.3,128.5 L289.5,127.6 L291.6,126.6 L293.7,125.6 L295.8,124.6 L297.8,123.5 L299.9,122.3 L301.9,121.1 L303.8,119.9 L305.8,118.6 L307.7,117.2 L309.5,115.8 L311.4,114.4 L313.2,112.9 L314.9,111.4 L316.6,109.8 L318.3,108.1 L319.9,106.4 L321.5,104.7 L323,102.9 L324.4,101.1 L325.8,99.2 L327.1,97.3 L328.4,95.4 L329.6,93.4 L330.7,91.3 L331.8,89.2 L332.8,87.1 L333.7,85 L334.5,82.8 L335.3,80.6 L336,78.4 L336.6,76.1 L337.1,73.8 L337.5,71.5 L337.8,69.2 L338,66.9 L338.2,64.6 L338.2,62.2 L338.2,59.9 L338,57.6 L337.8,55.3 L337.4,52.9 L337,50.7 L336.4,48.4 L335.8,46.1 L335,43.9 L334.2,41.8 L333.2,39.6 L332.2,37.5 L331,35.5 L329.8,33.5 L328.5,31.6 L327,29.8 L325.5,28 L323.9,26.3 L322.2,24.7 L320.5,23.2 L318.6,21.8 L316.7,20.4 L314.7,19.2 L312.7,18.1 L310.6,17.1 L308.4,16.2 L306.2,15.4 L304,14.8 L301.7,14.2 L299.4,13.8 L297.1,13.6 L294.7,13.5 L292.4,13.5 L290.1,13.6 L287.8,13.9 L285.5,14.3 L283.2,14.9 L281,15.6 L278.8,16.4 L276.7,17.4 L274.6,18.5 L272.6,19.7 L270.7,21.1 L268.9,22.5 L267.2,24.1 L265.6,25.8 L264.1,27.6 L262.7,29.5 L261.5,31.5 L260.4,33.5 L259.4,35.6 L258.6,37.8 L258,40.1 L257.5,42.3 L257.1,44.7 L256.9,47 L256.9,49.3 L257.1,51.6 L257.4,53.9 L257.9,56.2 L258.5,58.5 L259.4,60.7 L260.4,62.8 L261.5,64.8 L262.8,66.7 L264.2,68.6 L265.8,70.3 L267.5,71.9 L269.3,73.4 L271.2,74.7 L273.2,75.9 L275.4,76.8 L277.5,77.7 L279.8,78.3 L282.1,78.8 L284.4,79 L286.7,79.1 L289,79 L291.4,78.7 L293.6,78.2 L295.9,77.5 L298,76.7 L300.1,75.6 L302.1,74.4 L304,73 L305.7,71.4 L307.3,69.7 L308.7,67.9 L310,65.9 L311.1,63.9 L312,61.7 L312.7,59.5 L313.2,57.2 L313.5,54.9 L313.6,52.6 L313.4,50.2 L313.1,47.9 L312.5,45.7 L311.7,43.5 L310.8,41.4 L309.6,39.3 L308.2,37.5 L306.7,35.7 L305,34.1 L303.1,32.7 L301.1,31.5 L299,30.4 L296.8,29.6 L294.6,29 L292.3,28.7 L290,28.5 L287.6,28.6 L285.3,29 L283.1,29.5 L280.9,30.3 L278.8,31.4 L276.8,32.6 L275,34 L273.3,35.7 L271.8,37.4 L270.5,39.4 L269.4,41.4 L268.5,43.6 L267.9,45.9 L267.5,48.2 L267.4,50.5 L267.6,52.8 L267.9,55.1 L268.6,57.4 L269.5,59.5 L270.6,61.6 L271.9,63.5 L273.5,65.2 L275.2,66.8 L277.1,68.1 L279.2,69.3 L281.3,70.1 L283.6,70.8 L285.9,71.1 L288.2,71.2 L290.5,71.1 L292.8,70.6 L295,69.9 L297.1,68.9 L299.1,67.7 L301,66.3 L302.6,64.6 L304,62.8 L305.2,60.8 L306.2,58.6 L306.8,56.4 L307.2,54.1 L307.4,51.8 L307.2,49.4 L306.7,47.2 L306,44.9 L305,42.9 L303.7,40.9 L302.2,39.1 L300.4,37.6 L298.5,36.2 L296.5,35.1 L294.3,34.3 L292,33.8 L289.7,33.6 L287.4,33.7 L285.1,34.1 L282.8,34.8 L280.7,35.7 L278.7,37 L277,38.5 L275.4,40.2 L274.1,42.1 L273,44.2 L272.2,46.4 L271.8,48.7 L271.7,51 L271.8,53.4 L272.3,55.6 L273.1,57.8 L274.2,59.9 L275.6,61.8 L277.2,63.4 L279.1,64.9 L281.1,66 L283.3,66.9 L285.5,67.4 L287.9,67.6 L290.2,67.5 L292.5,67.1 L294.7,66.3 L296.7,65.2 L298.6,63.8 L300.3,62.2 L301.7,60.3 L302.8,58.3 L303.6,56.1 L304.1,53.8 L304.2,51.5 L304,49.2 L303.5,46.9 L302.6,44.8 L301.4,42.8 L299.9,41 L298.1,39.4 L296.2,38.2 L294.1,37.2 L291.8,36.6 L289.5,36.3 L287.2,36.4 L284.9,36.9 L282.7,37.7 L280.7,38.8 L278.8,40.3 L277.2,42 L275.9,43.9 L275,46 L274.3,48.3 L274.1,50.6 L274.2,52.9 L274.7,55.2 L275.5,57.4 L276.7,59.4 L278.2,61.2 L280,62.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><path d="M200,140 L197.7,140 L195.3,140 L193,140 L190.7,140 L188.3,140 L186,140 L183.7,140.1 L181.3,140.1 L179,140.2 L176.7,140.2 L174.3,140.3 L172,140.4 L169.7,140.5 L167.3,140.6 L165,140.7 L162.7,140.9 L160.4,141 L158,141.2 L155.7,141.5 L153.4,141.7 L151.1,142 L148.8,142.3 L146.4,142.6 L144.1,142.9 L141.8,143.3 L139.5,143.7 L137.2,144.2 L135,144.6 L132.7,145.1 L130.4,145.7 L128.2,146.3 L125.9,146.9 L123.7,147.6 L121.4,148.3 L119.2,149 L117,149.8 L114.9,150.6 L112.7,151.5 L110.5,152.4 L108.4,153.4 L106.3,154.4 L104.2,155.4 L102.2,156.5 L100.1,157.7 L98.1,158.9 L96.2,160.1 L94.2,161.4 L92.3,162.8 L90.5,164.2 L88.6,165.6 L86.8,167.1 L85.1,168.6 L83.4,170.2 L81.7,171.9 L80.1,173.6 L78.5,175.3 L77,177.1 L75.6,178.9 L74.2,180.8 L72.9,182.7 L71.6,184.6 L70.4,186.6 L69.3,188.7 L68.2,190.8 L67.2,192.9 L66.3,195 L65.5,197.2 L64.7,199.4 L64,201.6 L63.4,203.9 L62.9,206.2 L62.5,208.5 L62.2,210.8 L62,213.1 L61.8,215.4 L61.8,217.8 L61.8,220.1 L62,222.4 L62.2,224.7 L62.6,227.1 L63,229.3 L63.6,231.6 L64.2,233.9 L65,236.1 L65.8,238.2 L66.8,240.4 L67.8,242.5 L69,244.5 L70.2,246.5 L71.5,248.4 L73,250.2 L74.5,252 L76.1,253.7 L77.8,255.3 L79.5,256.8 L81.4,258.2 L83.3,259.6 L85.3,260.8 L87.3,261.9 L89.4,262.9 L91.6,263.8 L93.8,264.6 L96,265.2 L98.3,265.8 L100.6,266.2 L102.9,266.4 L105.3,266.5 L107.6,266.5 L109.9,266.4 L112.2,266.1 L114.5,265.7 L116.8,265.1 L119,264.4 L121.2,263.6 L123.3,262.6 L125.4,261.5 L127.4,260.3 L129.3,258.9 L131.1,257.5 L132.8,255.9 L134.4,254.2 L135.9,252.4 L137.3,250.5 L138.5,248.5 L139.6,246.5 L140.6,244.4 L141.4,242.2 L142,239.9 L142.5,237.7 L142.9,235.3 L143.1,233 L143.1,230.7 L142.9,228.4 L142.6,226.1 L142.1,223.8 L141.5,221.5 L140.6,219.3 L139.6,217.2 L138.5,215.2 L137.2,213.3 L135.8,211.4 L134.2,209.7 L132.5,208.1 L130.7,206.6 L128.8,205.3 L126.8,204.1 L124.6,203.2 L122.5,202.3 L120.2,201.7 L117.9,201.2 L115.6,201 L113.3,200.9 L111,201 L108.6,201.3 L106.4,201.8 L104.1,202.5 L102,203.3 L99.9,204.4 L97.9,205.6 L96,207 L94.3,208.6 L92.7,210.3 L91.3,212.1 L90,214.1 L88.9,216.1 L88,218.3 L87.3,220.5 L86.8,222.8 L86.5,225.1 L86.4,227.4 L86.6,229.8 L86.9,232.1 L87.5,234.3 L88.3,236.5 L89.2,238.6 L90.4,240.7 L91.8,242.5 L93.3,244.3 L95,245.9 L96.9,247.3 L98.9,248.5 L101,249.6 L103.2,250.4 L105.4,251 L107.7,251.3 L110,251.5 L112.4,251.4 L114.7,251 L116.9,250.5 L119.1,249.7 L121.2,248.6 L123.2,247.4 L125,246 L126.7,244.3 L128.2,242.6 L129.5,240.6 L130.6,238.6 L131.5,236.4 L132.1,234.1 L132.5,231.8 L132.6,229.5 L132.4,227.2 L132.1,224.9 L131.4,222.6 L130.5,220.5 L129.4,218.4 L128.1,216.5 L126.5,214.8 L124.8,213.2 L122.9,211.9 L120.8,210.7 L118.7,209.9 L116.4,209.2 L114.1,208.9 L111.8,208.8 L109.5,208.9 L107.2,209.4 L105,210.1 L102.9,211.1 L100.9,212.3 L99,213.7 L97.4,215.4 L96,217.2 L94.8,219.2 L93.8,221.4 L93.2,223.6 L92.8,225.9 L92.6,228.2 L92.8,230.6 L93.3,232.8 L94,235.1 L95,237.1 L96.3,239.1 L97.8,240.9 L99.6,242.4 L101.5,243.8 L103.5,244.9 L105.7,245.7 L108,246.2 L110.3,246.4 L112.6,246.3 L114.9,245.9 L117.2,245.2 L119.3,244.3 L121.3,243 L123,241.5 L124.6,239.8 L125.9,237.9 L127,235.8 L127.8,233.6 L128.2,231.3 L128.3,229 L128.2,226.6 L127.7,224.4 L126.9,222.2 L125.8,220.1 L124.4,218.2 L122.8,216.6 L120.9,215.1 L118.9,214 L116.7,213.1 L114.5,212.6 L112.1,212.4 L109.8,212.5 L107.5,212.9 L105.3,213.7 L103.3,214.8 L101.4,216.2 L99.7,217.8 L98.3,219.7 L97.2,221.7 L96.4,223.9 L95.9,226.2 L95.8,228.5 L96,230.8 L96.5,233.1 L97.4,235.2 L98.6,237.2 L100.1,239 L101.9,240.6 L103.8,241.8 L105.9,242.8 L108.2,243.4 L110.5,243.7 L112.8,243.6 L115.1,243.1 L117.3,242.3 L119.3,241.2 L121.2,239.7 L122.8,238 L124.1,236.1 L125,234 L125.7,231.7 L125.9,229.4 L125.8,227.1 L125.3,224.8 L124.5,222.6 L123.3,220.6 L121.8,218.8 L120,217.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="288.6" cy="51.4" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="111.4" cy="228.6" r="3" fill="var(--fig-rouge, #dc2626)"/><circle cx="200" cy="140" r="4" fill="var(--text-main, #0f172a)"/><text x="208" y="160" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">s = 0</text></svg>`,
        tips: [
          r`L'écriture complexe raccourcit tout : le repère de Frenet devient l'équation $z' = i\kappa z$. Savoir la traduire en coordonnées : $x' = \cos\theta$, $y' = \sin\theta$, $\theta' = \kappa$.`,
          r`Dire où sert l'orientation : une réflexion change $\kappa$ en $-\kappa$. Deux arcs de courbures opposées se déduisent l'un de l'autre par un antidéplacement.`,
          r`Question probable : pourquoi la clothoïde s'enroule-t-elle autour d'un point ? L'intégrale $\int_0^{+\infty}e^{iu^2/2}\,\mathrm{d}u$ converge (intégration par parties) ; elle vaut $\frac{\sqrt\pi}{2}(1 + i)$.`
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
    recap: [
      r`$f(a + h) = f(a) + \mathrm{d}f_a(h) + o(\|h\|)$. Dérivées partielles **continues** $\Rightarrow$ $\mathcal{C}^1$ $\Rightarrow$ différentiable $\Rightarrow$ continue.`,
      r`$\mathrm{d}(g \circ f)_a = \mathrm{d}g_{f(a)} \circ \mathrm{d}f_a$ ; $\mathrm{d}(\det)_{I_n} = \operatorname{tr}$ ; $\mathrm{d}(M^2)(H) = MH + HM$.`,
      r`Accroissements finis : $\|f(b) - f(a)\| \leq k\|b - a\|$ si $\|\mathrm{d}f\| \leq k$ sur le **segment** $[a ; b]$.`,
      r`Extremum sur un ouvert $\Rightarrow$ point critique. Hessienne définie : extremum. Deux signes : col. Dégénérée : on ne conclut pas.`,
      r`Inversion locale : $\mathrm{d}f_a$ inversible. Fonctions implicites : $\partial_yF(a, b)$ inversible, et $\varphi' = -\frac{\partial_xF}{\partial_yF}$ en dimension $1$.`,
      r`Extrema liés (externe) : $\nabla f(a) \in \operatorname{Vect}(\nabla g_i(a))$ si les $\nabla g_i(a)$ sont indépendants.`,
      r`$\kappa = \frac{x'y'' - x''y'}{(x'^2 + y'^2)^{3/2}}$ dans le plan ; $\kappa = \frac{\|\gamma' \wedge \gamma''\|}{\|\gamma'\|^3}$ dans l'espace.`,
      r`Le travail d'un gradient ne dépend que des extrémités. Une courbe de Bézier est tangente à $P_0P_1$ et à $P_{n-1}P_n$.`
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
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Si $f$ était différentiable en ce point, sa dérivée selon $v$ dépendrait linéairement de $v$. Comparez les vecteurs $(1, 0)$, $(0, 1)$ et $(1, 1)$.`,
      r`Comme $\frac{y^2}{x^2 + y^2} \leq 1$, on a $|f(x, y)| \leq |x|$ : que peut-on en déduire en $(0, 0)$ ?`,
      r`Une fonction de classe $\mathcal{C}^1$ est différentiable : ici, la dérivée selon $v$ dépend-elle linéairement de $v$ ?`
    ],
    6: [
      r`En ce point, $\frac{\partial F}{\partial y} = x + 2y$ vaut $3$ : que dit alors le théorème des fonctions implicites ?`,
      r`En ce point, $\frac{\partial F}{\partial y} = x + 2y$ vaut $-3$ : que dit alors le théorème des fonctions implicites ?`,
      r`En ce point, $\frac{\partial F}{\partial y} = x + 2y$ vaut $\sqrt 3$ : que dit alors le théorème des fonctions implicites ?`
    ],
    9: [
      r`La différentielle est $H \mapsto MH + HM$. Ici, les valeurs propres de $M$ sont $1$ et $-1$ : que vaut leur somme ?`,
      r`La différentielle est $H \mapsto MH + HM$. Ici, les valeurs propres complexes de $M$ sont $i$ et $-i$ : que vaut leur somme ?`,
      r`La différentielle est $H \mapsto MH + HM$. Ici, $M^2 = 0$ : quelle est l'image de $H = M$ ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
