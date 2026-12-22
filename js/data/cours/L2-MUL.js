/**
 * Cours L2-MUL : intégrales multiples. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-MUL'] = {
    title: r`L2-MUL : Intégrales multiples, théorème de Fubini et changements de variables`,
    domain: 'Calcul Intégral à Plusieurs Variables',
    intro: r`Une intégrale simple donne l'aire sous une courbe. Une intégrale double donne le **volume** sous une surface : on découpe le plan en petits carreaux, on dresse une colonne sur chacun et on additionne les volumes. Avec le même outil, on calcule une aire, une masse ou un centre de gravité.

**La question du chapitre :** comment ramener ce calcul à des intégrales d'une seule variable ? Il y a deux outils : le **théorème de Fubini**, qui intègre une variable après l'autre, et le **changement de variables**, qui adapte les coordonnées à la forme du domaine.`,
    prerequis: [
      { id: 'L1-INT', pour: 'primitives et changement de variable' },
      { id: 'L2-ING', pour: 'intégrales sur un intervalle non borné' },
      { id: 'L2-PAR', pour: 'continuité et dérivation sous l\'intégrale (démonstration de Fubini)' },
      { id: 'L2-CAL', pour: 'dérivées partielles, matrice jacobienne' },
      { id: 'L2-DET', pour: 'déterminant et aire' }
    ],
    objectives: [
      r`Calculer une intégrale double sur un rectangle ou un domaine élémentaire.`,
      r`Décrire un domaine de deux façons et intervertir l'ordre d'intégration.`,
      r`Calculer une aire, un volume ou un centre de gravité.`,
      r`Calculer un jacobien et faire un changement de variables.`,
      r`Utiliser les coordonnées polaires, cylindriques et sphériques.`,
      r`Justifier une interversion sur un domaine non borné.`,
      r`Démontrer que $\int_{-\infty}^{+\infty} e^{-x^2}\, dx = \sqrt{\pi}$.`
    ],
    keyPoints: [
      {
        title: r`1. Sur un rectangle : le théorème de Fubini`,
        content: r`:::idee
Pour connaître le volume d'un pain, on peut le couper en tranches fines, calculer l'aire de chaque tranche, puis additionner. On peut couper dans un sens ou dans l'autre : le volume est le même.
:::

:::theoreme Fubini sur un rectangle
Soit $f$ **continue** sur $R = [a ; b] \times [c ; d]$. Alors
$$\begin{aligned} &\int_a^b \left(\int_c^d f(x, y)\, dy\right) dx \\ &\quad = \int_c^d \left(\int_a^b f(x, y)\, dx\right) dy. \end{aligned}$$
Cette valeur commune est l'**intégrale double** de $f$ sur $R$, notée $\iint_R f(x, y)\, dx\, dy$.
:::

Dans l'intégrale intérieure, l'autre variable est traitée comme une constante. Si $f \ge 0$, le résultat est le volume situé entre le rectangle et la surface $z = f(x, y)$.

:::exemple
Pour $f(x, y) = x + 2y$ sur $[0 ; 1] \times [0 ; 2]$ :
• $\int_0^1 \left(\int_0^2 (x + 2y)\, dy\right) dx = \int_0^1 (2x + 4)\, dx = 5$ ;
• $\int_0^2 \left(\int_0^1 (x + 2y)\, dx\right) dy = \int_0^2 \left(\frac{1}{2} + 2y\right) dy = 1 + 4 = 5$.
:::

:::demonstration
Pour $u \in [a ; b]$, on remplace la borne $b$ par $u$ et on compare
$$\begin{aligned} G(u) &= \int_a^u \left(\int_c^d f(x, y)\, dy\right) dx, \\ H(u) &= \int_c^d \left(\int_a^u f(x, y)\, dx\right) dy. \end{aligned}$$
1. $\phi(x) = \int_c^d f(x, y)\, dy$ est continue sur $[a ; b]$ (continuité sous l'intégrale, sur un segment). D'après le théorème fondamental de l'analyse, $G'(u) = \phi(u)$.
2. $u \mapsto \int_a^u f(x, y)\, dx$ a pour dérivée $f(u, y)$, qui est continue sur $R$. On peut donc dériver $H$ sous l'intégrale : $H'(u) = \int_c^d f(u, y)\, dy = \phi(u)$.
3. $G' = H'$ et $G(a) = H(a) = 0$, donc $G = H$. En $u = b$, on obtient l'égalité.
:::

:::corollaire Variables séparées
$$\begin{aligned} &\iint_R g(x)\,h(y)\, dx\, dy \\ &\quad = \int_a^b g(x)\, dx \times \int_c^d h(y)\, dy. \end{aligned}$$
:::

:::question Peut-on écrire $\iint_R (x + y)\, dx\, dy = \int_a^b x\, dx \times \int_c^d y\, dy$ ?
Non. La formule est valable pour un **produit** $g(x)h(y)$ sur un **rectangle**. Pour une somme, on utilise la linéarité : $\iint_R x\, dx\, dy + \iint_R y\, dx\, dy = (d - c)\int_a^b x\, dx + (b - a)\int_c^d y\, dy$.
:::`
      },
      {
        title: r`2. Sur un domaine élémentaire`,
        content: r`Un domaine n'est pas toujours un rectangle. On le balaie alors par des segments verticaux ou horizontaux, dont la longueur varie.

:::definition Intégrale sur un domaine élémentaire
Soit $D = \{(x, y) : a \le x \le b,\ \varphi_1(x) \le y \le \varphi_2(x)\}$, avec $\varphi_1 \le \varphi_2$ continues, et $f$ continue sur $D$. On pose
$$\begin{aligned} &\iint_D f(x, y)\, dx\, dy \\ &\quad = \int_a^b \left(\int_{\varphi_1(x)}^{\varphi_2(x)} f(x, y)\, dy\right) dx. \end{aligned}$$
:::

:::theoreme Fubini sur un domaine élémentaire
Si $D$ s'écrit aussi $\{c \le y \le d,\ \psi_1(y) \le x \le \psi_2(y)\}$, avec $\psi_1 \le \psi_2$ continues, alors
$$\begin{aligned} &\iint_D f(x, y)\, dx\, dy \\ &\quad = \int_c^d \left(\int_{\psi_1(y)}^{\psi_2(y)} f(x, y)\, dx\right) dy. \end{aligned}$$
:::

On peut donc choisir l'ordre le plus commode. Voici le même triangle, balayé des deux façons.

<svg class="geo-svg-figure" viewBox="0 0 405 220" width="405" height="220" style="width:100%; max-width:405px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Le même triangle de sommets (0 ; 0), (0 ; 1) et (1 ; 1) décrit de deux façons. À gauche, x est fixé et un segment vertical va de y = x à y = 1. À droite, y est fixé et un segment horizontal va de x = 0 à x = y." xmlns="http://www.w3.org/2000/svg"><polygon points="28,170 28,40 158,40" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.16"/><polyline points="28,170 28,40 158,40 28,170" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="16" y1="170" x2="177.4" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="183,170 175.7,173.3 175.7,166.7" fill="var(--text-muted, #64748b)"/><line x1="28" y1="182" x2="28" y2="17.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="28,12 31.3,19.3 24.7,19.3" fill="var(--text-muted, #64748b)"/><line x1="80" y1="118" x2="80" y2="40" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><line x1="80" y1="118" x2="80" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="4 3"/><circle cx="80" cy="118" r="3.5" fill="var(--fig-rouge, #dc2626)"/><circle cx="80" cy="40" r="3.5" fill="var(--fig-rouge, #dc2626)"/><text x="80" y="188" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">x</text><text x="90" y="127.2" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="start">y = x</text><text x="82" y="32" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">y = 1</text><text x="158" y="188" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="158" y1="167" x2="158" y2="173" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="20" y="45" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><polygon points="240,170 240,40 370,40" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.16"/><polyline points="240,170 240,40 370,40 240,170" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><line x1="228" y1="170" x2="389.4" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="395,170 387.7,173.3 387.7,166.7" fill="var(--text-muted, #64748b)"/><line x1="240" y1="182" x2="240" y2="17.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="240,12 243.3,19.3 236.7,19.3" fill="var(--text-muted, #64748b)"/><line x1="240" y1="92" x2="318" y2="92" stroke="var(--fig-vert, #047857)" stroke-width="3"/><circle cx="240" cy="92" r="3.5" fill="var(--fig-vert, #047857)"/><circle cx="318" cy="92" r="3.5" fill="var(--fig-vert, #047857)"/><text x="230" y="97" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="end">y</text><text x="327" y="101" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)" text-anchor="start">x = y</text><text x="246" y="110" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-vert, #047857)" text-anchor="start">x = 0</text><text x="370" y="188" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="370" y1="167" x2="370" y2="173" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="232" y="45" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><text x="100" y="212" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">x fixé : y va de x à 1</text><text x="312" y="212" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">y fixé : x va de 0 à y</text></svg>

:::exemple
Soit $D$ le triangle $0 \le x \le y \le 1$ et $f(x, y) = x$.
• À $x$ fixé, $y$ va de $x$ à $1$ : $\int_0^1 x(1 - x)\, dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$.
• À $y$ fixé, $x$ va de $0$ à $y$ : $\int_0^1 \frac{y^2}{2}\, dy = \frac{1}{6}$.
:::

:::attention
Les bornes de l'intégrale **intérieure** dépendent de la variable extérieure. Les bornes de l'intégrale **extérieure** sont toujours des constantes. Si une lettre reste dans le résultat final, il y a une erreur dans les bornes.
:::

Comme en dimension 1, l'intégrale double est linéaire, positive (si $f \ge 0$, alors $\iint_D f \ge 0$) et additive : si on coupe $D$ en deux morceaux qui ne se touchent que par leur bord, les intégrales s'ajoutent.

:::question Comment décrire, à $y$ fixé, le domaine situé entre les courbes $y = x^2$ et $y = x$, pour $0 \le x \le 1$ ?
À $y$ fixé dans $[0 ; 1]$, on a $x^2 \le y$ et $y \le x$, donc $y \le x \le \sqrt{y}$. À $x$ fixé, c'était $x^2 \le y \le x$.
:::`
      },
      {
        title: r`3. Aires, masses et centres de gravité`,
        content: r`:::definition
Soit $D$ un domaine élémentaire.
• **Aire** : $\text{Aire}(D) = \iint_D 1\, dx\, dy$.
• **Masse** d'une plaque de densité $\rho(x, y)$ : $m = \iint_D \rho(x, y)\, dx\, dy$.
• **Centre de gravité** $G$ d'une plaque homogène :
$$\begin{aligned} x_G &= \frac{1}{\text{Aire}(D)} \iint_D x\, dx\, dy, \\ y_G &= \frac{1}{\text{Aire}(D)} \iint_D y\, dx\, dy. \end{aligned}$$
:::

Les coordonnées de $G$ sont donc les valeurs moyennes de $x$ et de $y$ sur $D$.

:::exemple Centre de gravité d'un triangle
Pour le triangle $0 \le x \le y \le 1$, d'aire $\frac{1}{2}$ :
• $\iint_D x\, dx\, dy = \frac{1}{6}$, donc $x_G = \frac{1}{6} \div \frac{1}{2} = \frac{1}{3}$ ;
• $\iint_D y\, dx\, dy = \int_0^1 y \times y\, dy = \frac{1}{3}$, donc $y_G = \frac{2}{3}$.

Les sommets sont $(0, 0)$, $(0, 1)$ et $(1, 1)$. La moyenne de leurs coordonnées est bien $\left(\frac{1}{3}, \frac{2}{3}\right)$ : pour un triangle, $G$ est le point de concours des médianes.
:::

:::definition Moment d'inertie
Le moment d'inertie d'une plaque homogène de densité $1$ par rapport à l'origine est $\iint_D (x^2 + y^2)\, dx\, dy$. Plus la matière est loin de l'origine, plus il est grand.
:::

:::question Un domaine est symétrique par rapport à l'axe $(Oy)$. Que vaut $\iint_D x\, dx\, dy$ ?
Elle vaut $0$ : les contributions de $(x, y)$ et de $(-x, y)$ se compensent. Une symétrie évite souvent un calcul.
:::`
      },
      {
        title: r`4. Changement de variables et jacobien`,
        content: r`:::idee
On repère les points du domaine avec de nouvelles coordonnées $(u, v)$. Un petit carreau d'aire $du\, dv$ est alors transformé en un petit morceau du plan dont l'aire est multipliée par un certain facteur. Ce facteur est la valeur absolue du **jacobien**.
:::

:::definition Jacobien
Soit $\Phi : (u, v) \mapsto (x, y)$ de classe $\mathcal{C}^1$. Sa **matrice jacobienne** est
$$J_\Phi(u, v) = \begin{pmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[6pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{pmatrix}.$$
Le **jacobien** est son déterminant $\det J_\Phi(u, v)$.
:::

:::theoreme Changement de variables (admis)
Soit $\Phi : \Delta \to D$ une bijection entre deux ouverts bornés de $\mathbb{R}^2$, de classe $\mathcal{C}^1$ ainsi que sa réciproque. Si $f$ est continue et bornée sur $D$,
$$\begin{aligned} &\iint_D f(x, y)\, dx\, dy \\ &\quad = \iint_\Delta f(\Phi(u, v))\,\lvert\det J_\Phi\rvert\, du\, dv. \end{aligned}$$
:::

On peut ajouter ou enlever des ensembles d'aire nulle, comme un segment ou un arc de courbe régulière : l'intégrale ne change pas. On applique donc aussi la formule à un disque ou à un carré, bord compris.

:::exemple Changement linéaire
Si $\begin{pmatrix} x \\ y \end{pmatrix} = M \begin{pmatrix} u \\ v \end{pmatrix}$, la jacobienne est $M$ en tout point. Donc $\text{Aire}(\Phi(\Delta)) = |\det M|\,\text{Aire}(\Delta)$ : le déterminant mesure un changement d'aire.

Avec $x = au$ et $y = bv$, le disque unité devient l'ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$. Son aire est donc $ab \times \pi = \pi ab$.
:::

:::propriete Jacobien de la réciproque
$\det J_\Phi(u, v) = \dfrac{1}{\det J_{\Phi^{-1}}(x, y)}$. Si on connaît plus facilement $u$ et $v$ en fonction de $x$ et $y$, on calcule ce jacobien-là, puis on prend l'inverse.
:::

:::question Pourquoi une valeur absolue, alors qu'il n'y en a pas dans la formule $\int f(\varphi(t))\varphi'(t)\, dt$ ?
En dimension 1, l'ordre des bornes garde la trace du sens de parcours : si $\varphi$ décroît, les bornes s'inversent. Ici, on intègre sur un **domaine**, sans orientation. Une aire doit rester positive.
:::`
      },
      {
        title: r`5. Coordonnées polaires`,
        content: r`Les coordonnées polaires conviennent quand le domaine est un disque, une couronne ou un secteur, ou quand la fonction dépend de $x^2 + y^2$.

:::theoreme Passage en polaires
On pose $x = r\cos\theta$ et $y = r\sin\theta$. Le jacobien vaut $r$, donc
$$dx\, dy = r\, dr\, d\theta.$$
:::

:::demonstration
$$\begin{vmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{vmatrix} = r,$$
car $r\cos^2\theta + r\sin^2\theta = r$.

L'application $(r, \theta) \mapsto (r\cos\theta, r\sin\theta)$ est bijective de $]0 ; +\infty[ \times ]-\pi ; \pi[$ sur le plan privé de la demi-droite des $x \le 0$, $y = 0$. Cette demi-droite est d'aire nulle, et le facteur $r$ est positif.
:::

<svg class="geo-svg-figure" viewBox="0 0 390 226" width="390" height="226" style="width:100%; max-width:390px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Élément d'aire en coordonnées polaires : petite région comprise entre les rayons r et r + dr et entre les angles θ et θ + dθ. C'est presque un rectangle de côtés dr et r dθ, donc d'aire r dr dθ." xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="205" x2="364.4" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="370,205 362.7,208.3 362.7,201.7" fill="var(--text-muted, #64748b)"/><line x1="40" y1="220" x2="40" y2="17.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="40,12 43.3,19.3 36.7,19.3" fill="var(--text-muted, #64748b)"/><line x1="40" y1="205" x2="291.7" y2="60.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="40" y1="205" x2="242" y2="-3" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><polygon points="213.6,105.6 211.5,102.2 209.5,98.8 207.3,95.4 205.1,92.1 202.8,88.8 200.4,85.6 198,82.4 195.5,79.2 193,76.2 190.4,73.1 187.7,70.1 185,67.2 182.2,64.3 179.3,61.5 222.5,17.1 226.3,20.7 229.9,24.5 233.5,28.3 237,32.2 240.4,36.2 243.7,40.3 247,44.4 250.1,48.5 253.2,52.8 256.2,57.1 259.2,61.4 262,65.8 264.7,70.3 267.4,74.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.3"/><polyline points="213.6,105.6 211.5,102.2 209.5,98.8 207.3,95.4 205.1,92.1 202.8,88.8 200.4,85.6 198,82.4 195.5,79.2 193,76.2 190.4,73.1 187.7,70.1 185,67.2 182.2,64.3 179.3,61.5 222.5,17.1 226.3,20.7 229.9,24.5 233.5,28.3 237,32.2 240.4,36.2 243.7,40.3 247,44.4 250.1,48.5 253.2,52.8 256.2,57.1 259.2,61.4 262,65.8 264.7,70.3 267.4,74.8 213.6,105.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><polyline points="100,205 100,202.8 99.8,200.5 99.6,198.3 99.3,196.1 99,193.9 98.5,191.7 98,189.6 97.4,187.4 96.7,185.3 95.9,183.2 95.1,181.2 94.1,179.1 93.1,177.1 92.1,175.2" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.6"/><polyline points="113.8,162.8 112.9,161.3 112,159.8 111.1,158.4 110.2,157 109.2,155.6 108.2,154.2 107.1,152.9 106.1,151.6 105,150.2 103.9,149 102.8,147.7 101.6,146.4 100.4,145.2 99.2,144" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.6"/><text x="108.8" y="192" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="start">θ</text><text x="133.6" y="138.1" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-orange, #b45309)" text-anchor="middle">dθ</text><text x="248.5" y="106.2" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="start">dr</text><text x="259.7" y="40.7" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="start">≈ r dθ</text><text x="170.2" y="147.5" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">r</text></svg>

Un petit morceau du plan a pour côtés $dr$ et $r\, d\theta$ (un arc de cercle de rayon $r$ et d'angle $d\theta$). Plus on s'éloigne du centre, plus il est grand.

:::exemple
• Aire du disque de rayon $R$ : $\int_0^{2\pi} \int_0^R r\, dr\, d\theta = 2\pi \times \frac{R^2}{2} = \pi R^2$.
• Moment d'inertie de ce disque par rapport à son centre : $\int_0^{2\pi} \int_0^R r^2 \times r\, dr\, d\theta = 2\pi \times \frac{R^4}{4} = \frac{\pi R^4}{2}$.
:::

:::exemple Un disque qui n'est pas centré en $O$
$D$ : $x^2 + y^2 \le 2x$ est le disque de centre $(1, 0)$ et de rayon $1$. En polaires, $r^2 \le 2r\cos\theta$, donc $0 \le r \le 2\cos\theta$. Il faut $\cos\theta \ge 0$, donc $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$.

On retrouve son aire : $\int_{-\pi/2}^{\pi/2} \frac{(2\cos\theta)^2}{2}\, d\theta = \int_{-\pi/2}^{\pi/2} (1 + \cos 2\theta)\, d\theta = \pi$.
:::

:::attention
Chaque point doit être compté une seule fois. L'angle $\theta$ décrit un intervalle de longueur **au plus** $2\pi$. Avec $[0 ; 4\pi]$, on compterait deux fois le disque.
:::

:::question Comment décrire en polaires le quart de couronne $1 \le x^2 + y^2 \le 4$, $x \ge 0$, $y \ge 0$ ?
$1 \le r \le 2$ (attention à la racine carrée : $r^2 \le 4$) et $0 \le \theta \le \frac{\pi}{2}$. Son aire est $\frac{\pi}{2} \times \frac{4 - 1}{2} = \frac{3\pi}{4}$.
:::`
      },
      {
        title: r`6. Intégrales triples et volumes`,
        content: r`En dimension 3, on intègre une variable, puis les deux autres. Il y a deux façons de découper.

:::theoreme Piles et tranches
Soit $f$ continue sur un domaine borné $D$ de $\mathbb{R}^3$, dont les bords sont réguliers.
• **Par piles.** Si $D = \{(x, y) \in \Delta,\ \varphi_1(x, y) \le z \le \varphi_2(x, y)\}$ :
$$\iiint_D f = \iint_\Delta \left(\int_{\varphi_1}^{\varphi_2} f\, dz\right) dx\, dy.$$
• **Par tranches.** Si $D_z$ est la section de $D$ à la hauteur $z \in [a ; b]$ :
$$\iiint_D f = \int_a^b \left(\iint_{D_z} f\, dx\, dy\right) dz.$$
:::

Avec $f = 1$, on obtient le **volume**. En particulier, $\text{Volume}(D) = \int_a^b \text{Aire}(D_z)\, dz$.

:::exemple Volume d'un cône
Un cône de hauteur $h$ et de rayon $R$, sommet en bas, a pour section à la hauteur $z$ un disque de rayon $\frac{Rz}{h}$. Donc
$$V = \int_0^h \pi \frac{R^2z^2}{h^2}\, dz = \frac{\pi R^2}{h^2} \times \frac{h^3}{3},$$
c'est-à-dire $V = \frac{1}{3}\pi R^2 h$.
:::

Le changement de variables fonctionne comme en dimension 2, avec un jacobien $3 \times 3$. Deux systèmes de coordonnées sont à connaître.

:::theoreme Coordonnées usuelles de l'espace
• **Cylindriques** : $x = r\cos\theta$, $y = r\sin\theta$, $z = z$, et $dx\, dy\, dz = r\, dr\, d\theta\, dz$.
• **Sphériques** : $x = r\sin\varphi\cos\theta$, $y = r\sin\varphi\sin\theta$, $z = r\cos\varphi$, et
$$dx\, dy\, dz = r^2\sin\varphi\, dr\, d\theta\, d\varphi,$$
avec $r \ge 0$, $\theta \in [0 ; 2\pi]$ et $\varphi \in [0 ; \pi]$ l'angle avec l'axe $(Oz)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 360 256" width="360" height="256" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Coordonnées sphériques d'un point M. La longueur OM vaut r. L'angle φ est mesuré depuis l'axe des z jusqu'à OM. L'angle θ est mesuré dans le plan horizontal, de l'axe des x jusqu'au projeté de M." xmlns="http://www.w3.org/2000/svg"><line x1="150" y1="170" x2="331.9" y2="170" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="337.5,170 330.2,173.3 330.2,166.7" fill="var(--text-muted, #64748b)"/><line x1="150" y1="170" x2="150" y2="21.1" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="150,15.5 153.3,22.8 146.7,22.8" fill="var(--text-muted, #64748b)"/><line x1="150" y1="170" x2="61.4" y2="238.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="57,242 60.8,234.9 64.8,240.1" fill="var(--text-muted, #64748b)"/><line x1="207.8" y1="73.8" x2="207.8" y2="188.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="150" y1="170" x2="207.8" y2="188.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="150" y1="170" x2="207.8" y2="73.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="207.8" cy="73.8" r="4.5" fill="var(--fig-bleu, #2563eb)"/><polyline points="150,107 151.9,107.7 153.7,108.5 155.5,109.6 157.4,110.7 159.2,112.1 161,113.5 162.7,115.2 164.4,116.9 166.1,118.9 167.8,120.9 169.3,123.1 170.9,125.4 172.4,127.8 173.8,130.4" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><polyline points="119,194 124.2,193.9 129.4,193.8 134.8,193.5 140.2,193.1 145.7,192.6 151.2,192 156.7,191.3 162.2,190.5 167.6,189.7 172.9,188.7 178.2,187.6 183.3,186.5 188.2,185.3 193,184" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2"/><text x="167.4" y="109.9" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">φ</text><text x="158.7" y="208.3" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="middle">θ</text><text x="192.9" y="133.9" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">r</text><text x="217.8" y="77.8" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">M</text><text x="47" y="244" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">x</text><text x="343.5" y="175" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="start">y</text><text x="160" y="23.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="start">z</text></svg>

Comme $\varphi \in [0 ; \pi]$, on a $\sin\varphi \ge 0$ : le facteur est bien positif.

:::exemple Volume de la boule de rayon $R$
Les variables se séparent, et le volume est le produit de trois intégrales :
$$\int_0^R r^2\, dr \times \int_0^{2\pi} d\theta \times \int_0^\pi \sin\varphi\, d\varphi.$$
Il vaut $\frac{R^3}{3} \times 2\pi \times 2 = \frac{4}{3}\pi R^3$.
:::

:::attention Notations
D'autres cours et la physique échangent parfois $\theta$ et $\varphi$, ou mesurent la latitude à partir de l'équateur (le facteur devient alors $r^2\cos\varphi$). Il faut toujours regarder quel angle est mesuré à partir de $(Oz)$.
:::

**Quelles coordonnées choisir ?**

| Forme du domaine ou de la fonction | Coordonnées | Facteur |
|:---|:---|:---:|
| Rectangle, triangle, zone entre deux courbes | $x$, $y$ | $1$ |
| Disque, couronne, fonction de $x^2 + y^2$ | polaires | $r$ |
| Cylindre, cône, révolution autour de $(Oz)$ | cylindriques | $r$ |
| Boule, fonction de $x^2 + y^2 + z^2$ | sphériques | $r^2\sin\varphi$ |
| Bords $u(x, y) = $ constante et $v(x, y) = $ constante | $u$, $v$ | à calculer |

:::question Que vaut, en sphériques, le facteur $r^2\sin\varphi$ sur l'axe $(Oz)$ ? Pourquoi ?
Il est nul, car $\varphi = 0$ ou $\varphi = \pi$. Sur cet axe, faire varier $\theta$ ne déplace pas le point : le petit morceau de volume est aplati.
:::`
      },
      {
        title: r`7. Domaines non bornés : Tonelli puis Fubini`,
        content: r`Sur un domaine non borné, ou quand la fonction n'est pas bornée, l'interversion n'est plus automatique. Tout dépend du **signe** de $f$.

Dans cette partie, $I$ et $J$ sont deux intervalles et $f$ est continue sur $I \times J$. On suppose que les intégrales intérieures existent et sont des fonctions continues par morceaux : c'est le cas dans tous les exemples de L2.

:::theoreme Fonctions positives : Tonelli (admis)
Si $f \ge 0$, alors
$$\int_I \left(\int_J f\, dy\right) dx = \int_J \left(\int_I f\, dx\right) dy.$$
Les deux membres sont finis en même temps, ou infinis en même temps.
:::

:::theoreme Signe quelconque : Fubini (admis)
Si l'une des deux intégrales itérées de $|f|$ est **finie**, on dit que $f$ est intégrable sur $I \times J$. Alors on peut intervertir l'ordre d'intégration pour $f$.
:::

En pratique, on applique d'abord Tonelli à $|f|$ pour vérifier l'hypothèse, puis Fubini à $f$.

:::exemple
Pour $f(x, y) = e^{-x}\sin(xy)$ sur $[0 ; +\infty[ \times [0 ; 1]$ : $|f(x, y)| \le e^{-x}$ et $\int_0^{+\infty} \left(\int_0^1 e^{-x}\, dy\right) dx = 1$. L'hypothèse est vérifiée : on peut intervertir.
:::

:::contre-exemple Deux ordres, deux résultats
Sur $]0 ; 1]^2$, soit $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$. Une primitive en $y$ est $\frac{y}{x^2 + y^2}$, donc
$\int_0^1 f\, dy = \frac{1}{x^2 + 1}$ et
$$\int_0^1 \left(\int_0^1 f\, dy\right) dx = \arctan 1 = \frac{\pi}{4}.$$
Comme $f(y, x) = -f(x, y)$, l'autre ordre donne $-\frac{\pi}{4}$. La fonction n'est pas intégrable près de $(0, 0)$.
:::

:::question Pour $f \ge 0$, on a trouvé $\int_I \left(\int_J f\, dy\right) dx = 5$. Que sait-on de l'autre intégrale ?
Elle existe et vaut $5$ : c'est le théorème de Tonelli. Aucune autre vérification n'est nécessaire pour une fonction positive.
:::`
      },
      {
        title: r`8. L'intégrale de Gauss`,
        content: r`La fonction $e^{-x^2}$ n'a pas de primitive simple. Pourtant, on sait calculer son intégrale sur $\mathbb{R}$, en passant par la dimension 2.

:::theoreme
$$\int_{-\infty}^{+\infty} e^{-x^2}\, dx = \sqrt{\pi}.$$
:::

:::idee
Le carré de l'intégrale est une intégrale double de $e^{-x^2}e^{-y^2} = e^{-(x^2 + y^2)}$. Cette fonction ne dépend que de la distance à l'origine : les coordonnées polaires font apparaître le facteur $r$, et $re^{-r^2}$ a une primitive.
:::

:::demonstration
1. Soit $I_R = \int_{-R}^{R} e^{-x^2}\, dx$ et $C_R = [-R ; R]^2$. La fonction $e^{-x^2}e^{-y^2}$ est à variables séparées, donc $\iint_{C_R} e^{-(x^2 + y^2)}\, dx\, dy = I_R^2$.
2. Sur le disque $D_\rho$ de centre $O$ et de rayon $\rho$, on passe en polaires :
$$\iint_{D_\rho} e^{-(x^2 + y^2)} dx\, dy = 2\pi \int_0^\rho r e^{-r^2} dr,$$
ce qui vaut $\pi\left(1 - e^{-\rho^2}\right)$.
3. On a $D_R \subset C_R \subset D_{R\sqrt{2}}$ et la fonction est positive, donc
$$\pi\left(1 - e^{-R^2}\right) \le I_R^2 \le \pi\left(1 - e^{-2R^2}\right).$$
4. Quand $R \to +\infty$, les deux bornes tendent vers $\pi$. Donc $I_R^2 \to \pi$, et $I_R \to \sqrt{\pi}$, car $I_R \ge 0$.
5. L'intégrale converge, car $e^{-x^2} \le e^{-|x|}$ pour $|x| \ge 1$. Elle vaut donc $\sqrt{\pi}$.
:::

:::exemple En probabilités
On pose $x = \frac{t}{\sqrt{2}}$ : $\int_{-\infty}^{+\infty} e^{-t^2/2}\, dt = \sqrt{2} \times \sqrt{\pi} = \sqrt{2\pi}$. C'est pourquoi la densité de la loi normale est $\frac{1}{\sqrt{2\pi}}\, e^{-t^2/2}$ : son intégrale vaut $1$.
:::

:::question Que vaut $\int_0^{+\infty} e^{-x^2}\, dx$ ?
$\frac{\sqrt{\pi}}{2}$, car la fonction est paire.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une intégrale double en coordonnées polaires',
        example: r`Calculer $I = \iint_D e^{-(x^2 + y^2)}\, dx\, dy$ sur le disque unité $D = \{x^2 + y^2 \le 1\}$.`,
        steps: [
          r`**Pourquoi les polaires ?** Le domaine est un disque et la fonction dépend de $x^2 + y^2 = r^2$.`,
          r`**Nouveau domaine.** $0 \le r \le 1$ et $0 \le \theta \le 2\pi$.`,
          r`**Remplacer, sans oublier le facteur $r$.** $I = \int_0^{2\pi} \int_0^1 e^{-r^2}\, r\, dr\, d\theta$.`,
          r`**Séparer les variables.** $I = 2\pi \left[-\frac{1}{2}e^{-r^2}\right]_0^1 = \pi\left(1 - e^{-1}\right)$.`,
          r`**Contrôle.** $I \approx 1{,}99$. Comme $0 < e^{-r^2} \le 1$, $I$ doit être compris entre $0$ et l'aire du disque, $\pi \approx 3{,}14$.`
        ]
      },
      {
        title: 'Méthode : Intervertir l\'ordre d\'intégration',
        example: r`Calculer $J = \int_0^1 \left(\int_x^1 e^{y^2}\, dy\right) dx$.`,
        steps: [
          r`**Obstacle.** $y \mapsto e^{y^2}$ n'a pas de primitive simple : on ne peut pas commencer par $y$.`,
          r`**Dessiner le domaine.** $0 \le x \le 1$ et $x \le y \le 1$ : c'est le triangle $0 \le x \le y \le 1$.`,
          r`**Le décrire dans l'autre sens.** $0 \le y \le 1$ et, à $y$ fixé, $0 \le x \le y$.`,
          r`**Intervertir.** La fonction est continue sur le domaine : $J = \int_0^1 \left(\int_0^y e^{y^2}\, dx\right) dy = \int_0^1 y\,e^{y^2}\, dy$.`,
          r`**Conclusion.** $J = \left[\frac{1}{2}e^{y^2}\right]_0^1 = \frac{e - 1}{2}$.`
        ]
      },
      {
        title: 'Méthode : Trouver un centre de gravité',
        example: r`Trouver le centre de gravité du domaine $D$ situé entre les courbes $y = x^2$ et $y = x$, pour $0 \le x \le 1$.`,
        steps: [
          r`**Décrire $D$.** Sur $[0 ; 1]$, $x^2 \le x$ : à $x$ fixé, $x^2 \le y \le x$.`,
          r`**Aire.** $\int_0^1 (x - x^2)\, dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$.`,
          r`**Abscisse.** $\iint_D x\, dx\, dy = \int_0^1 x(x - x^2)\, dx = \frac{1}{3} - \frac{1}{4} = \frac{1}{12}$, donc $x_G = \frac{1}{12} \times 6 = \frac{1}{2}$.`,
          r`**Ordonnée.** $\iint_D y\, dx\, dy = \int_0^1 \frac{x^2 - x^4}{2}\, dx = \frac{1}{2}\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{1}{15}$, donc $y_G = \frac{6}{15} = \frac{2}{5}$.`,
          r`**Contrôle.** $G$ doit être dans $D$, car $D$ est convexe : $x_G^2 = 0{,}25 \le 0{,}4 \le 0{,}5 = x_G$.`
        ]
      },
      {
        title: 'Méthode : Choisir et appliquer un changement de variables',
        example: r`Calculer $K = \iint_D (x + y)\, dx\, dy$ sur le parallélogramme $D$ défini par $0 \le 2x - y \le 2$ et $0 \le x + y \le 3$.`,
        steps: [
          r`**Choisir les variables.** Les bords de $D$ s'écrivent avec $u = 2x - y$ et $v = x + y$ : on prend ces deux quantités. Le domaine devient le rectangle $[0 ; 2] \times [0 ; 3]$.`,
          r`**Jacobien de $(x, y) \mapsto (u, v)$.** $\begin{vmatrix} 2 & -1 \\ 1 & 1 \end{vmatrix} = 3$, non nul : le changement est bijectif.`,
          r`**Prendre l'inverse.** On a besoin du jacobien de $(u, v) \mapsto (x, y)$ : il vaut $\frac{1}{3}$, donc $dx\, dy = \frac{1}{3}\, du\, dv$.`,
          r`**Calculer.** $K = \int_0^3 \left(\int_0^2 v \times \frac{1}{3}\, du\right) dv = \frac{2}{3}\int_0^3 v\, dv = \frac{2}{3} \times \frac{9}{2} = 3$.`,
          r`**Contrôle.** L'aire de $D$ est $\frac{1}{3} \times 6 = 2$ et la valeur moyenne de $v$ sur $[0 ; 3]$ est $\frac{3}{2}$ : on retrouve $2 \times \frac{3}{2} = 3$.`
        ]
      },
      {
        title: 'Méthode : Calculer un volume',
        example: r`Calculer le volume du solide situé au-dessus de la surface $z = x^2 + y^2$ et sous le plan $z = 4$.`,
        steps: [
          r`**Choisir les coordonnées.** Le solide est de révolution autour de $(Oz)$ : on prend les coordonnées cylindriques.`,
          r`**Décrire le solide.** Les deux surfaces se coupent quand $r^2 = 4$. Donc $0 \le r \le 2$, $0 \le \theta \le 2\pi$ et $r^2 \le z \le 4$.`,
          r`**Intégrer par piles.** $V = \int_0^{2\pi} \int_0^2 (4 - r^2)\, r\, dr\, d\theta = 2\pi\left[2r^2 - \frac{r^4}{4}\right]_0^2 = 2\pi \times 4 = 8\pi$.`,
          r`**Contrôle par tranches.** À la hauteur $z$, la section est un disque de rayon $\sqrt{z}$, d'aire $\pi z$. On retrouve $\int_0^4 \pi z\, dz = 8\pi$.`
        ]
      }
    ],
    traps: [
      r`Oublier le jacobien, ou sa valeur absolue : $r$ en polaires et en cylindriques, $r^2\sin\varphi$ en sphériques.`,
      r`Laisser une variable dans les bornes de l'intégrale extérieure : elles doivent être constantes.`,
      r`Échanger les symboles d'intégration sur un domaine non rectangulaire sans recalculer les bornes.`,
      r`Décrire $x^2 + y^2 \le 2x$ par $r \in [0 ; 1]$ et $\theta \in [0 ; 2\pi]$ : ce disque n'est pas centré en $O$. Il faut $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ et $0 \le r \le 2\cos\theta$.`,
      r`Compter des points deux fois : $\theta$ sur $[0 ; 4\pi]$ au lieu de $[0 ; 2\pi]$.`,
      r`Confondre le jacobien de $(u, v) \mapsto (x, y)$ et celui de $(x, y) \mapsto (u, v)$ : ils sont inverses l'un de l'autre.`,
      r`Intervertir sur un domaine non borné, ou pour une fonction non bornée, sans vérifier que $|f|$ est intégrable : on peut trouver $\frac{\pi}{4}$ dans un ordre et $-\frac{\pi}{4}$ dans l'autre.`
    ],
    recap: [
      r`$f$ continue sur un rectangle : on intègre dans l'ordre que l'on veut (Fubini).`,
      r`$\iint_D f = \int_a^b \left(\int_{\varphi_1(x)}^{\varphi_2(x)} f(x, y)\, dy\right) dx$. Pour changer d'ordre, on dessine $D$ et on le décrit à nouveau.`,
      r`$\text{Aire}(D) = \iint_D dx\, dy$, et $x_G$ est la valeur moyenne de $x$ sur $D$.`,
      r`Changement de variables : $dx\, dy = \lvert\det J_\Phi(u, v)\rvert\, du\, dv$.`,
      r`Polaires et cylindriques : facteur $r$. Sphériques : facteur $r^2\sin\varphi$, où $\varphi$ est l'angle avec $(Oz)$.`,
      r`Volume par tranches : $V = \int_a^b \text{Aire}(D_z)\, dz$.`,
      r`Domaine non borné : Tonelli si $f \ge 0$ ; sinon, on vérifie d'abord que l'intégrale de $|f|$ est finie.`,
      r`$\int_{-\infty}^{+\infty} e^{-x^2}\, dx = \sqrt{\pi}$.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de Fubini pour une fonction continue sur un rectangle.`, a: r`$\int_a^b \left(\int_c^d f(x, y)\, dy\right) dx = \int_c^d \left(\int_a^b f(x, y)\, dx\right) dy$ pour $f$ continue sur $[a ; b] \times [c ; d]$.` },
      { q: r`Quelle est l'idée de la démonstration de Fubini sur un rectangle ?`, a: r`Les fonctions $u \mapsto \int_a^u \int_c^d f$ et $u \mapsto \int_c^d \int_a^u f$ ont la même dérivée $\int_c^d f(u, y)\, dy$ et sont nulles en $a$.` },
      { q: r`Quel est l'élément d'aire en coordonnées polaires, et pourquoi ?`, a: r`$dx\, dy = r\, dr\, d\theta$, car le jacobien de $(r, \theta) \mapsto (r\cos\theta, r\sin\theta)$ vaut $r$.` },
      { q: r`Quel est l'élément de volume en coordonnées sphériques ?`, a: r`$dx\, dy\, dz = r^2\sin\varphi\, dr\, d\theta\, d\varphi$, où $\varphi \in [0 ; \pi]$ est l'angle avec l'axe $(Oz)$.` },
      { q: r`Quand peut-on intervertir les intégrales sur un domaine non borné ?`, a: r`Toujours si $f \ge 0$ (Tonelli). Sinon, si l'intégrale de $|f|$ est finie (Fubini).` },
      { q: r`Que vaut $\int_{-\infty}^{+\infty} e^{-x^2}\, dx$ ?`, a: r`$\sqrt{\pi}$.` },
      { q: r`Comment calcule-t-on un volume par tranches ?`, a: r`$V = \int_a^b \text{Aire}(D_z)\, dz$, où $D_z$ est la section du solide à la hauteur $z$.` },
      { q: r`Décrire en polaires le disque $x^2 + y^2 \le 2x$.`, a: r`$-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ et $0 \le r \le 2\cos\theta$.` }
    ]
  };
})();
