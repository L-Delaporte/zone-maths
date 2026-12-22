/**
 * Cours L2-CRB : arcs paramétrés, courbes polaires, repère de Frenet, courbure. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-CRB'] = {
    title: r`L2-CRB : Courbes paramétrées, repère de Frenet et courbure`,
    domain: 'Géométrie Différentielle',
    intro: r`Un point se déplace dans le plan : à chaque instant $t$, il est en $M(t) = (x(t), y(t))$. Sa trajectoire peut se recouper, avoir une pointe ou s'enrouler. Aucune fonction $y = f(x)$ ne peut faire cela.

**Trois questions guident ce chapitre.** Comment tracer la trajectoire sans calculer des centaines de points ? Quelle est sa longueur ? Et comment mesurer si elle tourne beaucoup ou peu, comme une route dans un virage ?`,
    prerequis: [
      { id: 'L2-DET', pour: 'déterminant de deux vecteurs du plan' },
      { id: 'L1-TAY', pour: 'formule de Taylor-Young' },
      { id: 'L1-INT', pour: 'intégrale sur un segment, changement de variable' },
      { id: 'L2-PRE', pour: 'norme et bases orthonormées' }
    ],
    objectives: [
      r`Trouver la tangente en un point et calculer la longueur d'un arc.`,
      r`Réduire l'intervalle d'étude et dresser un tableau de variations conjointes.`,
      r`Déterminer l'allure d'une courbe en un point stationnaire.`,
      r`Étudier les branches infinies.`,
      r`Étudier une courbe donnée en coordonnées polaires.`,
      r`Construire le repère de Frenet et démontrer la formule de la courbure.`,
      r`Trouver le rayon et le centre de courbure.`
    ],
    keyPoints: [
      {
        title: r`1. Trajectoire, tangente et longueur`,
        content: r`:::definition
Un **arc paramétré** est une application $\gamma : I \to \mathbb{R}^2$, $t \mapsto M(t) = (x(t), y(t))$, de classe $\mathcal{C}^k$ avec $k \ge 1$, sur un intervalle $I$.

Le vecteur $\gamma'(t) = (x'(t), y'(t))$ est le **vecteur vitesse**.
• Si $\gamma'(t_0) \neq \vec{0}$, le point est **régulier**.
• Si $\gamma'(t_0) = \vec{0}$, il est **stationnaire** (ou singulier).

L'arc est régulier si tous ses points le sont.
:::

:::propriete Tangente
En un point régulier, la tangente passe par $M(t_0)$ et est dirigée par $\gamma'(t_0)$.
:::

En effet, la direction de la corde de $M(t_0)$ à $M(t_0 + h)$ est celle de $\dfrac{M(t_0 + h) - M(t_0)}{h}$, qui tend vers $\gamma'(t_0)$.

:::definition Longueur
La longueur de l'arc entre $t = a$ et $t = b$ est $L = \displaystyle\int_a^b \|\gamma'(t)\|\,dt = \int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt$.
:::

:::idee
Pendant un temps très court $dt$, le point avance à la vitesse $\|\gamma'(t)\|$ : il parcourt la distance $\|\gamma'(t)\|\,dt$. La longueur est la somme de ces petites distances.
:::

:::exemple
Pour le cercle $(R\cos t, R\sin t)$ avec $t \in [0 ; 2\pi]$ : $\|\gamma'(t)\| = R$, donc $L = 2\pi R$.
:::

La **cycloïde** est la trajectoire d'un point d'une roue qui avance sans glisser. Pour une roue de rayon $1$ : $M(t) = (t - \sin t,\ 1 - \cos t)$. Ses points stationnaires, en rouge, sont ceux où elle touche le sol.

<svg class="geo-svg-figure" viewBox="0 0 420 122" width="420" height="122" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La cycloïde : courbe décrite par un point M(t) d'un cercle de rayon 1 qui roule sur l'axe des abscisses. Elle est formée d'arches de hauteur 2. Aux instants t = 0, 2 pi et 4 pi, le point touche l'axe et la courbe présente une pointe." xmlns="http://www.w3.org/2000/svg"><defs><marker id="crb1-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="8.8" y1="90" x2="409.2" y2="90" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#crb1-g)"/><path d="M40,90 L40,89.9 L40,89.6 L40.1,89.1 L40.2,88.3 L40.4,87.4 L40.7,86.3 L41.1,85 L41.6,83.6 L42.2,82 L43,80.2 L44,78.3 L45.1,76.3 L46.4,74.2 L47.9,72 L49.7,69.8 L51.6,67.5 L53.7,65.2 L56,62.8 L58.6,60.5 L61.3,58.2 L64.3,56 L67.4,53.8 L70.8,51.7 L74.3,49.7 L78,47.8 L81.9,46 L85.9,44.4 L90.1,43 L94.3,41.7 L98.7,40.6 L103.2,39.7 L107.8,38.9 L112.4,38.4 L117,38.1 L121.7,38 L126.3,38.1 L131,38.4 L135.6,38.9 L140.2,39.7 L144.6,40.6 L149,41.7 L153.3,43 L157.5,44.4 L161.5,46 L165.3,47.8 L169.1,49.7 L172.6,51.7 L175.9,53.8 L179.1,56 L182,58.2 L184.8,60.5 L187.3,62.8 L189.7,65.2 L191.8,67.5 L193.7,69.8 L195.4,72 L196.9,74.2 L198.3,76.3 L199.4,78.3 L200.4,80.2 L201.2,82 L201.8,83.6 L202.3,85 L202.7,86.3 L203,87.4 L203.2,88.3 L203.3,89.1 L203.3,89.6 L203.4,89.9 L203.4,90 L203.4,89.9 L203.4,89.6 L203.4,89.1 L203.6,88.3 L203.8,87.4 L204,86.3 L204.4,85 L204.9,83.6 L205.6,82 L206.4,80.2 L207.3,78.3 L208.5,76.3 L209.8,74.2 L211.3,72 L213,69.8 L214.9,67.5 L217.1,65.2 L219.4,62.8 L221.9,60.5 L224.7,58.2 L227.6,56 L230.8,53.8 L234.1,51.7 L237.7,49.7 L241.4,47.8 L245.2,46 L249.3,44.4 L253.4,43 L257.7,41.7 L262.1,40.6 L266.6,39.7 L271.1,38.9 L275.7,38.4 L280.4,38.1 L285,38 L289.7,38.1 L294.4,38.4 L299,38.9 L303.5,39.7 L308,40.6 L312.4,41.7 L316.7,43 L320.8,44.4 L324.8,46 L328.7,47.8 L332.4,49.7 L335.9,51.7 L339.3,53.8 L342.4,56 L345.4,58.2 L348.1,60.5 L350.7,62.8 L353,65.2 L355.2,67.5 L357.1,69.8 L358.8,72 L360.3,74.2 L361.6,76.3 L362.8,78.3 L363.7,80.2 L364.5,82 L365.2,83.6 L365.7,85 L366.1,86.3 L366.3,87.4 L366.5,88.3 L366.6,89.1 L366.7,89.6 L366.7,89.9 L366.7,90" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="97.2" cy="64" r="26" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="97.2" y1="64" x2="76.2" y2="48.7" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><circle cx="76.2" cy="48.7" r="4.2" fill="var(--fig-rouge, #dc2626)"/><text x="67.2" y="41.7" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">M(t)</text><circle cx="40" cy="90" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="40" y="112" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">t = 0</text><circle cx="203.4" cy="90" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="203.4" y="112" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">t = 2π</text><circle cx="366.7" cy="90" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="366.7" y="112" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">t = 4π</text></svg>

:::question On change de paramétrage : on parcourt le même arc deux fois plus vite. La longueur change-t-elle ?
Non. La vitesse double, mais l'intervalle de temps est divisé par deux : c'est un changement de variable dans l'intégrale. La longueur ne dépend pas du paramétrage, à condition de parcourir l'arc une seule fois.
:::`
      },
      {
        title: r`2. Tracer une courbe : réduire, dériver, compléter`,
        content: r`:::methode Le plan d'étude
1. **Réduire l'intervalle** avec les périodes et les symétries.
2. **Dériver** $x$ et $y$, puis réunir leurs variations dans **un seul tableau**.
3. **Chercher les tangentes particulières**, les points stationnaires et les branches infinies.
4. **Tracer**, puis compléter par les symétries.
:::

Pour les symétries, on compare $M(-t)$ à $M(t)$ :

| $M(-t)$ | Symétrie |
|:---:|:---|
| $(x(t), -y(t))$ | axe $(Ox)$ |
| $(-x(t), y(t))$ | axe $(Oy)$ |
| $(-x(t), -y(t))$ | centre $O$ |
| $(y(t), x(t))$ | axe $y = x$ |
| $(x(t), y(t))$ | aucune : la courbe est parcourue deux fois |

On peut aussi comparer $M(\pi - t)$ ou $M(a - t)$ à $M(t)$ : on étudie alors une moitié d'intervalle de part et d'autre de $\frac{a}{2}$.

:::propriete Tangentes horizontales et verticales
• Si $y'(t_0) = 0$ et $x'(t_0) \neq 0$, la tangente est **horizontale**.
• Si $x'(t_0) = 0$ et $y'(t_0) \neq 0$, la tangente est **verticale**.
:::

:::exemple La courbe $M(t) = (\cos t, \sin 2t)$
**Réduire.** La période est $2\pi$. $M(-t) = (\cos t, -\sin 2t)$ : symétrie d'axe $(Ox)$, on étudie $[0 ; \pi]$. Puis $M(\pi - t) = (-\cos t, -\sin 2t)$ : symétrie de centre $O$, on étudie $\left[0 ; \frac{\pi}{2}\right]$.

**Dériver.** $x'(t) = -\sin t$ et $y'(t) = 2\cos 2t$.

| $t$ | $0$ | | $\frac{\pi}{4}$ | | $\frac{\pi}{2}$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $x$ | $1$ | décroît | $\frac{\sqrt{2}}{2}$ | décroît | $0$ |
| $y$ | $0$ | croît | $1$ | décroît | $0$ |

**Tangentes.** Verticale en $t = 0$, horizontale en $t = \frac{\pi}{4}$. En $t = \frac{\pi}{2}$, elle est dirigée par $(-1, -2)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 210" width="420" height="210" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de paramétrage x = cos t, y = sin 2t, en forme de huit couché. L'arc parcouru pour t entre 0 et pi/2 est en rouge épais : il part du point (1, 0), où la tangente est verticale, passe par un sommet à t = pi/4, où la tangente est horizontale, et arrive à l'origine. Le reste s'obtient par les symétries." xmlns="http://www.w3.org/2000/svg"><defs><marker id="crb2-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="50" y1="105" x2="355" y2="105" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#crb2-g)"/><line x1="200" y1="200" x2="200" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#crb2-g)"/><path d="M200,105 L194.3,112.5 L188.7,120 L183.1,127.3 L177.5,134.4 L172,141.3 L166.5,147.9 L161.1,154 L155.8,159.8 L150.6,165 L145.5,169.7 L140.5,173.9 L135.7,177.4 L131,180.3 L126.5,182.5 L122.1,184 L117.9,184.8 L113.8,185 L110,184.4 L106.3,183.1 L102.9,181.1 L99.7,178.4 L96.7,175.1 L93.9,171.2 L91.4,166.6 L89.1,161.6 L87.1,156 L85.3,150 L83.8,143.5 L82.5,136.8 L81.5,129.7 L80.7,122.5 L80.2,115 L80,107.5 L80.1,100 L80.4,92.5 L80.9,85.1 L81.8,77.9 L82.9,70.9 L84.3,64.3 L85.9,58 L87.7,52.1 L89.9,46.7 L92.2,41.8 L94.8,37.5 L97.7,33.7 L100.8,30.6 L104,28.2 L107.5,26.4 L111.2,25.4 L115.1,25 L119.2,25.4 L123.5,26.4 L127.9,28.2 L132.5,30.6 L137.3,33.7 L142.2,37.5 L147.2,41.8 L152.3,46.7 L157.6,52.1 L162.9,58 L168.3,64.3 L173.8,70.9 L179.4,77.9 L185,85.1 L190.6,92.5 L196.2,100 L201.9,107.5 L207.5,115 L213.2,122.5 L218.8,129.7 L224.3,136.8 L229.8,143.5 L235.3,150 L240.6,156 L245.9,161.6 L251.1,166.6 L256.2,171.2 L261.1,175.1 L265.9,178.4 L270.5,181.1 L275,183.1 L279.4,184.4 L283.5,185 L287.5,184.8 L291.2,184 L294.8,182.5 L298.2,180.3 L301.3,177.4 L304.2,173.9 L306.9,169.7 L309.4,165 L311.6,159.8 L313.5,154 L315.2,147.9 L316.7,141.3 L317.9,134.4 L318.8,127.3 L319.5,120 L319.9,112.5 L320,105" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9" stroke-linejoin="round"/><path d="M320,105 L319.9,98.7 L319.6,92.5 L319.2,86.3 L318.5,80.3 L317.7,74.4 L316.7,68.7 L315.5,63.2 L314.1,58 L312.6,53 L310.9,48.4 L309,44.2 L306.9,40.3 L304.7,36.8 L302.3,33.7 L299.8,31.1 L297.1,28.9 L294.2,27.2 L291.2,26 L288.1,25.2 L284.9,25 L281.5,25.2 L277.9,26 L274.3,27.2 L270.5,28.9 L266.7,31.1 L262.7,33.7 L258.6,36.8 L254.5,40.3 L250.2,44.2 L245.9,48.4 L241.5,53 L237.1,58 L232.6,63.2 L228,68.7 L223.4,74.4 L218.8,80.3 L214.1,86.3 L209.4,92.5 L204.7,98.7 L200,105" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="3.4" stroke-linejoin="round"/><line x1="250.9" y1="25" x2="318.9" y2="25" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="320" y1="75" x2="320" y2="135" stroke="var(--fig-vert, #047857)" stroke-width="2"/><circle cx="320" cy="105" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="284.9" cy="25" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="200" cy="105" r="3.5" fill="var(--text-main, #0f172a)"/><text x="330" y="125" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="start">t = 0</text><text x="324.9" y="30" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="start">t = π/4</text><text x="172" y="98" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="end">t = π/2</text></svg>

La partie rouge est celle qu'on a étudiée. Le reste vient des symétries.

:::definition Point multiple
Un point est **multiple** s'il est atteint pour deux paramètres $t_1 \neq t_2$ de l'intervalle d'étude complet. Ici, $O$ est atteint pour $t = \frac{\pi}{2}$ et $t = \frac{3\pi}{2}$.
:::`
      },
      {
        title: r`3. Que se passe-t-il quand la vitesse est nulle ?`,
        content: r`En un point stationnaire, $\gamma'(t_0) = \vec{0}$ ne donne plus la direction de la tangente. On regarde les dérivées suivantes.

:::definition Les entiers $p$ et $q$
• $p$ est le plus petit entier $\ge 1$ tel que $\gamma^{(p)}(t_0) \neq \vec{0}$.
• $q$ est le plus petit entier $> p$ tel que $\gamma^{(q)}(t_0)$ **ne soit pas colinéaire** à $\gamma^{(p)}(t_0)$.
:::

:::theoreme
La tangente en $M(t_0)$ est dirigée par $\gamma^{(p)}(t_0)$. L'allure de la courbe dépend des **parités** de $p$ et $q$ :

| $p$ | $q$ | Allure |
|:---:|:---:|:---|
| impair | pair | point **ordinaire** : la courbe reste d'un côté de sa tangente |
| impair | impair | point d'**inflexion** : elle traverse sa tangente |
| pair | impair | rebroussement de **première espèce** : une branche de chaque côté |
| pair | pair | rebroussement de **seconde espèce** : deux branches du même côté |
:::

:::demonstration
1. On applique la formule de Taylor-Young à l'ordre $q$. Les dérivées d'ordre $p, p + 1, \dots, q - 1$ sont toutes colinéaires à $\gamma^{(p)}(t_0)$.
2. Dans le repère d'origine $M(t_0)$ et de vecteurs $\gamma^{(p)}(t_0)$, $\gamma^{(q)}(t_0)$, les coordonnées de $M(t_0 + h)$ sont donc
$$\begin{aligned} X(h) & = \frac{h^p}{p!}(1 + o(1)), \\[4pt] Y(h) & = \frac{h^q}{q!}(1 + o(1)). \end{aligned}$$
3. Le rapport $\frac{Y}{X}$ tend vers $0$ : la tangente est dirigée par le premier vecteur.
4. Quand $h$ change de signe, $X$ change de signe seulement si $p$ est impair, et $Y$ seulement si $q$ est impair. On lit les quatre cas.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 325" width="420" height="325" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Quatre allures locales d'une courbe par rapport à sa tangente, en pointillés ; l'arc avant le point est en bleu, l'arc après en rouge. p impair et q pair : point ordinaire, la courbe reste d'un même côté. p impair et q impair : inflexion, la courbe traverse sa tangente. p pair et q impair : rebroussement de première espèce, une pointe dont les deux branches sont de part et d'autre de la tangente. p pair et q pair : rebroussement de seconde espèce, une pointe dont les deux branches sont du même côté." xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="85" x2="185" y2="85" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M35,35 L36.8,37.5 L38.5,39.9 L40.3,42.2 L42,44.5 L43.8,46.7 L45.5,48.9 L47.3,51 L49,53 L50.8,55 L52.5,56.9 L54.3,58.7 L56,60.5 L57.8,62.2 L59.5,63.9 L61.3,65.5 L63,67 L64.8,68.5 L66.5,69.9 L68.3,71.2 L70,72.5 L71.8,73.7 L73.5,74.9 L75.3,76 L77,77 L78.8,78 L80.5,78.9 L82.3,79.7 L84,80.5 L85.8,81.2 L87.5,81.9 L89.3,82.5 L91,83 L92.8,83.5 L94.5,83.9 L96.3,84.2 L98,84.5 L99.8,84.7 L101.5,84.9 L103.3,85 L105,85" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><path d="M105,85 L106.8,85 L108.5,84.9 L110.3,84.7 L112,84.5 L113.8,84.2 L115.5,83.9 L117.3,83.5 L119,83 L120.8,82.5 L122.5,81.9 L124.3,81.2 L126,80.5 L127.8,79.7 L129.5,78.9 L131.3,78 L133,77 L134.8,76 L136.5,74.9 L138.3,73.7 L140,72.5 L141.8,71.2 L143.5,69.9 L145.3,68.5 L147,67 L148.8,65.5 L150.5,63.9 L152.3,62.2 L154,60.5 L155.8,58.7 L157.5,56.9 L159.3,55 L161,53 L162.8,51 L164.5,48.9 L166.3,46.7 L168,44.5 L169.8,42.2 L171.5,39.9 L173.3,37.5 L175,35" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="105" cy="85" r="4" fill="var(--text-main, #0f172a)"/><text x="105" y="150" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">p impair, q pair</text><text x="105" y="22" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">ordinaire</text><line x1="235" y1="85" x2="395" y2="85" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M245,130 L246.8,126.7 L248.5,123.6 L250.3,120.6 L252,117.8 L253.8,115.1 L255.5,112.6 L257.3,110.3 L259,108 L260.8,105.9 L262.5,104 L264.3,102.1 L266,100.4 L267.8,98.8 L269.5,97.4 L271.3,96 L273,94.7 L274.8,93.6 L276.5,92.5 L278.3,91.5 L280,90.6 L281.8,89.8 L283.5,89.1 L285.3,88.5 L287,87.9 L288.8,87.4 L290.5,86.9 L292.3,86.5 L294,86.2 L295.8,85.9 L297.5,85.7 L299.3,85.5 L301,85.4 L302.8,85.2 L304.5,85.2 L306.3,85.1 L308,85 L309.8,85 L311.5,85 L313.3,85 L315,85" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><path d="M315,85 L316.8,85 L318.5,85 L320.3,85 L322,85 L323.8,84.9 L325.5,84.8 L327.3,84.8 L329,84.6 L330.8,84.5 L332.5,84.3 L334.3,84.1 L336,83.8 L337.8,83.5 L339.5,83.1 L341.3,82.6 L343,82.1 L344.8,81.5 L346.5,80.9 L348.3,80.2 L350,79.4 L351.8,78.5 L353.5,77.5 L355.3,76.4 L357,75.3 L358.8,74 L360.5,72.6 L362.3,71.2 L364,69.6 L365.8,67.9 L367.5,66 L369.3,64.1 L371,62 L372.8,59.7 L374.5,57.4 L376.3,54.9 L378,52.2 L379.8,49.4 L381.5,46.4 L383.3,43.3 L385,40" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="315" cy="85" r="4" fill="var(--text-main, #0f172a)"/><text x="315" y="150" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">p impair, q impair</text><text x="315" y="22" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">inflexion</text><line x1="25" y1="250" x2="185" y2="250" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M165,295 L159.8,291.7 L154.8,288.6 L149.8,285.6 L145.1,282.8 L140.4,280.1 L135.9,277.6 L131.5,275.3 L127.2,273 L123.1,270.9 L119.1,269 L115.2,267.1 L111.5,265.4 L107.8,263.8 L104.4,262.4 L101,261 L97.8,259.7 L94.7,258.6 L91.8,257.5 L88.9,256.5 L86.3,255.6 L83.7,254.8 L81.3,254.1 L79,253.5 L76.8,252.9 L74.8,252.4 L72.9,251.9 L71.1,251.5 L69.5,251.2 L67.9,250.9 L66.6,250.7 L65.3,250.5 L64.2,250.4 L63.2,250.2 L62.4,250.2 L61.6,250.1 L61.1,250 L60.6,250 L60.3,250 L60.1,250 L60,250" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><path d="M60,250 L60.1,250 L60.3,250 L60.6,250 L61.1,250 L61.6,249.9 L62.4,249.8 L63.2,249.8 L64.2,249.6 L65.3,249.5 L66.6,249.3 L67.9,249.1 L69.5,248.8 L71.1,248.5 L72.9,248.1 L74.8,247.6 L76.8,247.1 L79,246.5 L81.3,245.9 L83.7,245.2 L86.3,244.4 L88.9,243.5 L91.8,242.5 L94.7,241.4 L97.8,240.3 L101,239 L104.4,237.6 L107.8,236.2 L111.5,234.6 L115.2,232.9 L119.1,231 L123.1,229.1 L127.2,227 L131.5,224.7 L135.9,222.4 L140.4,219.9 L145.1,217.2 L149.8,214.4 L154.8,211.4 L159.8,208.3 L165,205" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="60" cy="250" r="4" fill="var(--text-main, #0f172a)"/><text x="105" y="316" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">p pair, q impair</text><text x="105" y="190" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">1re espèce</text><line x1="235" y1="250" x2="395" y2="250" stroke="var(--fig-vert, #047857)" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M375,238.8 L369.8,239.2 L364.8,239.8 L359.8,240.3 L355.1,240.9 L350.4,241.5 L345.9,242.1 L341.5,242.7 L337.2,243.2 L333.1,243.8 L329.1,244.4 L325.2,244.9 L321.5,245.4 L317.8,245.9 L314.4,246.4 L311,246.8 L307.8,247.2 L304.7,247.6 L301.8,247.9 L298.9,248.2 L296.3,248.5 L293.7,248.7 L291.3,248.9 L289,249.1 L286.8,249.3 L284.8,249.5 L282.9,249.6 L281.1,249.7 L279.5,249.8 L277.9,249.8 L276.6,249.9 L275.3,249.9 L274.2,249.9 L273.2,250 L272.4,250 L271.6,250 L271.1,250 L270.6,250 L270.3,250 L270.1,250 L270,250" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><path d="M270,250 L270.1,250 L270.3,250 L270.6,250 L271.1,250 L271.6,250 L272.4,250 L273.2,250 L274.2,249.9 L275.3,249.9 L276.6,249.8 L277.9,249.7 L279.5,249.6 L281.1,249.5 L282.9,249.3 L284.8,249.1 L286.8,248.8 L289,248.4 L291.3,248 L293.7,247.5 L296.3,246.8 L298.9,246.1 L301.8,245.2 L304.7,244.3 L307.8,243.1 L311,241.8 L314.4,240.3 L317.8,238.5 L321.5,236.6 L325.2,234.4 L329.1,231.9 L333.1,229.1 L337.2,226 L341.5,222.6 L345.9,218.8 L350.4,214.6 L355.1,209.9 L359.8,204.8 L364.8,199.1 L369.8,193 L375,186.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="270" cy="250" r="4" fill="var(--text-main, #0f172a)"/><text x="315" y="316" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">p pair, q pair</text><text x="315" y="190" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">2e espèce</text></svg>

:::exemple Le sol de la cycloïde
En $t = 0$, pour $M(t) = (t - \sin t, 1 - \cos t)$ : $\gamma'(0) = (0, 0)$, $\gamma''(0) = (0, 1)$ et $\gamma'''(0) = (1, 0)$.

Donc $p = 2$ et $q = 3$ : c'est un rebroussement de première espèce, de tangente verticale.
:::

:::question En un point régulier, à quelle condition peut-il y avoir une inflexion ?
On a $p = 1$. Si $\gamma'$ et $\gamma''$ ne sont pas colinéaires, alors $q = 2$ et le point est ordinaire. Une inflexion demande donc $\det(\gamma'(t_0), \gamma''(t_0)) = 0$. Ce n'est pas suffisant : il faut encore que $q$ soit impair.
:::`
      },
      {
        title: r`4. Quand la courbe part à l'infini`,
        content: r`:::definition
Il y a une **branche infinie** quand $t \to t_0$ (fini ou infini) si $\|M(t)\| \to +\infty$.
:::

:::methode Arbre de décision
1. **$x$ a une limite finie $\ell$ et $|y| \to +\infty$ :** la droite $x = \ell$ est asymptote **verticale**.
2. **$y$ a une limite finie $\ell$ et $|x| \to +\infty$ :** la droite $y = \ell$ est asymptote **horizontale**.
3. **$|x|$ et $|y|$ tendent vers $+\infty$ :** on cherche la limite de $\frac{y}{x}$.
• limite $0$ : branche parabolique de direction $(Ox)$ ;
• limite infinie : branche parabolique de direction $(Oy)$ ;
• limite $\alpha \neq 0$ : on cherche la limite de $y - \alpha x$.
4. **$y - \alpha x$ a une limite finie $\beta$ :** la droite $y = \alpha x + \beta$ est **asymptote**. Si $|y - \alpha x| \to +\infty$ : branche parabolique de direction $y = \alpha x$.
:::

Le signe de $y - \alpha x - \beta$ dit si la courbe est au-dessus ou au-dessous de l'asymptote.

:::exemple
$x(t) = \dfrac{1}{t}$ et $y(t) = \dfrac{1}{t} + t$ quand $t \to 0$. On a $\dfrac{y}{x} = 1 + t^2 \to 1$, puis $y - x = t \to 0$. La droite $y = x$ est asymptote. La courbe est au-dessus pour $t > 0$ et au-dessous pour $t < 0$.
:::

:::contre-exemple La limite de $\frac{y}{x}$ ne suffit pas
Pour $x(t) = t^2$ et $y(t) = t^2 + t$ quand $t \to +\infty$ : $\frac{y}{x} \to 1$, mais $y - x = t \to +\infty$. Il n'y a pas d'asymptote, seulement une branche parabolique de direction $y = x$.
:::

Si $\frac{y}{x}$ n'a pas de limite, cette méthode ne permet pas de conclure.`
      },
      {
        title: r`5. Les courbes en coordonnées polaires`,
        content: r`On repère un point par un angle $\theta$ et une distance algébrique $r(\theta)$ à l'origine $O$, appelée **pôle**.

:::definition
On pose $\vec{u}(\theta) = (\cos\theta, \sin\theta)$ et $\vec{v}(\theta) = (-\sin\theta, \cos\theta)$. La courbe d'équation polaire $r = r(\theta)$ est l'arc
$$M(\theta) = r(\theta)\,\vec{u}(\theta).$$
Si $r(\theta) < 0$, le point est du côté opposé à $\vec{u}(\theta)$.
:::

:::propriete Vitesse et longueur
$M'(\theta) = r'(\theta)\,\vec{u}(\theta) + r(\theta)\,\vec{v}(\theta)$. Donc
$$L = \int_\alpha^\beta \sqrt{r(\theta)^2 + r'(\theta)^2}\,d\theta.$$
:::

:::demonstration
On dérive le produit $r\,\vec{u}$, avec $\vec{u}\,'(\theta) = \vec{v}(\theta)$. Comme $(\vec{u}, \vec{v})$ est orthonormée, le carré de la norme est $r'^2 + r^2$.
:::

:::propriete Tangente
• Si $r(\theta) \neq 0$, l'angle $V$ entre $\vec{u}(\theta)$ et la tangente vérifie $\tan V = \dfrac{r}{r'}$ quand $r' \neq 0$, et $V = \dfrac{\pi}{2}$ quand $r' = 0$.
• Si $r(\theta_0) = 0$ et si $r$ ne s'annule pas ailleurs près de $\theta_0$, la tangente au pôle est la droite d'**angle polaire $\theta_0$**.
:::

Pour réduire l'intervalle d'étude :

| Relation | Symétrie |
|:---:|:---|
| $r(-\theta) = r(\theta)$ | axe $(Ox)$ |
| $r(-\theta) = -r(\theta)$ | axe $(Oy)$ |
| $r(\theta + \pi) = r(\theta)$ | centre $O$ |

:::exemple La cardioïde $r(\theta) = 1 + \cos\theta$
$r$ est $2\pi$-périodique et paire : on étudie $[0 ; \pi]$, puis on complète par la symétrie d'axe $(Ox)$. Sur $[0 ; \pi]$, $r$ décroît de $2$ à $0$. La courbe arrive au pôle pour $\theta = \pi$, avec une tangente horizontale.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 245" width="420" height="245" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La cardioïde d'équation polaire r = 1 + cos(theta), en forme de cœur couché. La moitié supérieure, en rouge, est décrite pour theta entre 0 et pi ; elle part du point (2, 0), passe par (0, 1) et arrive à l'origine O, où la courbe présente une pointe. La moitié inférieure est son symétrique par rapport à l'axe des abscisses." xmlns="http://www.w3.org/2000/svg"><defs><marker id="crb4-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="60" y1="120" x2="335" y2="120" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#crb4-g)"/><line x1="130" y1="235" x2="130" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#crb4-g)"/><path d="M130,120 L129.9,120 L129.8,120 L129.4,120.1 L129,120.2 L128.5,120.3 L127.9,120.5 L127.1,120.8 L126.3,121.2 L125.4,121.7 L124.4,122.3 L123.3,123.1 L122.2,124 L121.1,125 L119.9,126.2 L118.8,127.5 L117.6,129 L116.5,130.6 L115.4,132.4 L114.4,134.4 L113.4,136.6 L112.6,138.9 L111.8,141.3 L111.1,143.9 L110.6,146.7 L110.2,149.6 L110,152.6 L110,155.7 L110.2,158.9 L110.5,162.2 L111.1,165.6 L111.9,169.1 L112.9,172.6 L114.2,176.1 L115.7,179.6 L117.4,183.2 L119.4,186.7 L121.7,190.1 L124.2,193.5 L127,196.8 L130,200 L133.3,203.1 L136.8,206 L140.5,208.8 L144.5,211.4 L148.7,213.8 L153,215.9 L157.6,217.9 L162.4,219.6 L167.3,221 L172.3,222.2 L177.5,223.1 L182.8,223.6 L188.2,223.9 L193.6,223.9 L199.1,223.5 L204.7,222.8 L210.2,221.7 L215.7,220.3 L221.2,218.6 L226.6,216.6 L231.9,214.2 L237.1,211.5 L242.2,208.4 L247.1,205.1 L251.8,201.4 L256.4,197.4 L260.7,193.2 L264.8,188.7 L268.6,183.9 L272.2,178.9 L275.5,173.7 L278.4,168.2 L281.1,162.6 L283.4,156.8 L285.4,150.9 L287.1,144.9 L288.3,138.7 L289.3,132.5 L289.8,126.3 L290,120" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.9" stroke-linejoin="round"/><path d="M290,120 L289.8,113.7 L289.3,107.5 L288.3,101.3 L287.1,95.1 L285.4,89.1 L283.4,83.2 L281.1,77.4 L278.4,71.8 L275.5,66.3 L272.2,61.1 L268.6,56.1 L264.8,51.3 L260.7,46.8 L256.4,42.6 L251.8,38.6 L247.1,34.9 L242.2,31.6 L237.1,28.5 L231.9,25.8 L226.6,23.4 L221.2,21.4 L215.7,19.7 L210.2,18.3 L204.7,17.2 L199.1,16.5 L193.6,16.1 L188.2,16.1 L182.8,16.4 L177.5,16.9 L172.3,17.8 L167.3,19 L162.4,20.4 L157.6,22.1 L153,24.1 L148.7,26.2 L144.5,28.6 L140.5,31.2 L136.8,34 L133.3,36.9 L130,40 L127,43.2 L124.2,46.5 L121.7,49.9 L119.4,53.3 L117.4,56.8 L115.7,60.4 L114.2,63.9 L112.9,67.4 L111.9,70.9 L111.1,74.4 L110.5,77.8 L110.2,81.1 L110,84.3 L110,87.4 L110.2,90.4 L110.6,93.3 L111.1,96.1 L111.8,98.7 L112.6,101.1 L113.4,103.4 L114.4,105.6 L115.4,107.6 L116.5,109.4 L117.6,111 L118.8,112.5 L119.9,113.8 L121.1,115 L122.2,116 L123.3,116.9 L124.4,117.7 L125.4,118.3 L126.3,118.8 L127.1,119.2 L127.9,119.5 L128.5,119.7 L129,119.8 L129.4,119.9 L129.8,120 L129.9,120 L130,120" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="3" stroke-linejoin="round"/><line x1="130" y1="120" x2="190" y2="16.1" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><circle cx="190" cy="16.1" r="4" fill="var(--text-main, #0f172a)"/><circle cx="130" cy="120" r="4" fill="var(--text-main, #0f172a)"/><circle cx="290" cy="120" r="4" fill="var(--text-main, #0f172a)"/><circle cx="130" cy="40" r="4" fill="var(--text-main, #0f172a)"/><path d="M160,120 A30,30 0 0 0 145,94" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="170" y="106" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">θ</text><text x="200" y="10.1" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="start">M(θ)</text><text x="188" y="78" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">r(θ)</text><text x="298" y="140" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><text x="120" y="34" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="144" y="140" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">O</text></svg>

:::question Quelle est la courbe $r(\theta) = 2\cos\theta$, et quelle est sa longueur sur $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$ ?
On multiplie par $r$ : $r^2 = 2r\cos\theta$, soit $x^2 + y^2 = 2x$. C'est le cercle de centre $(1, 0)$ et de rayon $1$. De plus $r^2 + r'^2 = 4$, donc $L = 2 \times \pi = 2\pi$ : on retrouve le périmètre.
:::`
      },
      {
        title: r`6. Mesurer la distance parcourue : le repère de Frenet`,
        content: r`Pour décrire la **forme** d'une courbe, la vitesse du point ne doit pas compter. On repère donc les points par la distance parcourue, comme les bornes d'une route.

:::definition Abscisse curviligne
Soit $\gamma$ un arc **régulier** de classe $\mathcal{C}^2$ et $t_0 \in I$. L'abscisse curviligne est
$$s(t) = \int_{t_0}^t \|\gamma'(u)\|\,du.$$
:::

Comme $s'(t) = \|\gamma'(t)\| > 0$, la fonction $s$ est strictement croissante. C'est donc un nouveau paramètre de la courbe. Avec lui, la vitesse est toujours $1$ :
$$\left\|\frac{dM}{ds}\right\| = 1.$$

:::propriete Règle pratique
Pour dériver par rapport à $s$ sans calculer $s$ : $\quad \dfrac{d}{ds} = \dfrac{1}{\|\gamma'(t)\|}\,\dfrac{d}{dt}$.
:::

:::definition Repère de Frenet
• $\vec{T} = \dfrac{dM}{ds} = \dfrac{\gamma'(t)}{\|\gamma'(t)\|}$ est le vecteur **tangent unitaire**.
• $\vec{N}$ est l'image de $\vec{T}$ par la rotation d'angle $+\frac{\pi}{2}$ : si $\vec{T} = (a, b)$, alors $\vec{N} = (-b, a)$.
:::

:::theoreme Formules de Frenet
Il existe un nombre $\kappa$, la **courbure algébrique**, tel que
$$\frac{d\vec{T}}{ds} = \kappa\,\vec{N} \quad \text{et} \quad \frac{d\vec{N}}{ds} = -\kappa\,\vec{T}.$$
:::

:::demonstration
1. On dérive $\|\vec{T}\|^2 = 1$ : $2\left\langle \dfrac{d\vec{T}}{ds}, \vec{T} \right\rangle = 0$. La dérivée de $\vec{T}$ est donc orthogonale à $\vec{T}$ : elle est colinéaire à $\vec{N}$. On note $\kappa$ le coefficient.
2. La rotation d'angle $\frac{\pi}{2}$ est linéaire. On l'applique à la première formule : elle change $\vec{T}$ en $\vec{N}$ et $\vec{N}$ en $-\vec{T}$. On obtient la seconde formule.
:::

:::propriete Ce que mesure la courbure
Si $\alpha$ est l'angle que fait $\vec{T}$ avec l'axe $(Ox)$, choisi de classe $\mathcal{C}^1$, alors $\kappa = \dfrac{d\alpha}{ds}$. La courbure est la vitesse à laquelle la direction tourne, **par unité de longueur**.
:::

En effet, on dérive $\vec{T} = (\cos\alpha, \sin\alpha)$ : $\dfrac{d\vec{T}}{ds} = \dfrac{d\alpha}{ds}(-\sin\alpha, \cos\alpha) = \dfrac{d\alpha}{ds}\,\vec{N}$.

:::exemple
Sur le cercle de rayon $R$ parcouru dans le sens direct, on tourne de $2\pi$ sur une longueur $2\pi R$, de façon régulière. Donc $\kappa = \dfrac{2\pi}{2\pi R} = \dfrac{1}{R}$. Plus le cercle est petit, plus il tourne vite.
:::`
      },
      {
        title: r`7. La formule de la courbure`,
        content: r`:::theoreme
Pour un arc régulier de classe $\mathcal{C}^2$ et un paramètre $t$ **quelconque** :
$$\kappa = \frac{\det(\gamma', \gamma'')}{\|\gamma'\|^3} = \frac{x'y'' - y'x''}{(x'^2 + y'^2)^{3/2}}.$$
:::

:::demonstration
On note $v(t) = \|\gamma'(t)\| = s'(t)$.
1. Par définition, $\gamma' = v\,\vec{T}$.
2. D'après la règle pratique, $\dfrac{d\vec{T}}{dt} = v\,\dfrac{d\vec{T}}{ds} = v\kappa\,\vec{N}$. En dérivant $v\,\vec{T}$ :
$$\gamma'' = v'\,\vec{T} + v^2\kappa\,\vec{N}.$$
3. On calcule le déterminant. Le terme avec deux fois $\vec{T}$ est nul, et $\det(\vec{T}, \vec{N}) = 1$ :
$$\det(\gamma', \gamma'') = \det(v\vec{T}, v^2\kappa\vec{N}) = v^3\kappa.$$
4. On divise par $v^3$, qui n'est pas nul.
:::

:::remarque Accélération dans un virage
L'étape 2 décompose l'accélération. La partie tangente $v'$ change la vitesse. La partie normale $v^2\kappa$ change la direction : à courbure égale, rouler deux fois plus vite la multiplie par quatre.
:::

:::corollaire Pour un graphe $y = f(x)$
Avec $x(t) = t$ : $\quad \kappa = \dfrac{f''(x)}{\left(1 + f'(x)^2\right)^{3/2}}$.
:::

:::exemple
Pour $y = x^2$ : $\kappa = \dfrac{2}{(1 + 4x^2)^{3/2}}$. La courbure est maximale au sommet, où elle vaut $2$. Elle tend vers $0$ quand on s'éloigne : la parabole devient presque droite.
:::

:::question On parcourt la même courbe dans l'autre sens. Que devient $\kappa$ ?
Elle change de signe. $\vec{T}$ est remplacé par $-\vec{T}$ et $\vec{N}$ par $-\vec{N}$, tandis que $\frac{d\vec{T}}{ds}$ ne change pas. Le signe de $\kappa$ dit si l'on tourne à gauche ($+$) ou à droite ($-$).
:::`
      },
      {
        title: r`8. Le cercle qui colle le mieux à la courbe`,
        content: r`:::definition
On suppose $\kappa \neq 0$ au point $M$.
• Le **rayon de courbure** est $R = \dfrac{1}{|\kappa|}$.
• Le **centre de courbure** est $C = M + \dfrac{1}{\kappa}\,\vec{N}$.
• Le **cercle osculateur** est le cercle de centre $C$ et de rayon $R$.
• La **développée** est la courbe décrite par $C$ quand $M$ se déplace.
:::

La condition $\kappa \neq 0$ signifie que $\gamma'$ et $\gamma''$ ne sont pas colinéaires : on dit que le point est **birégulier**.

:::propriete
Le cercle osculateur a, au point $M$, la même tangente et la même courbure que la courbe. C'est le cercle qui l'approche le mieux près de $M$.
:::

:::exemple Au sommet de la parabole
Pour $y = x^2$ en $O$ : $\kappa = 2$, $\vec{T} = (1, 0)$ et $\vec{N} = (0, 1)$. Donc $R = \frac{1}{2}$ et $C = \left(0, \frac{1}{2}\right)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 225" width="420" height="225" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La parabole d'équation y = x² et son cercle osculateur au sommet O : centre C = (0 ; 0,5), rayon 0,5. Près de O, le cercle et la parabole sont presque confondus. Le vecteur T est la tangente unitaire horizontale." xmlns="http://www.w3.org/2000/svg"><defs><marker id="crb5-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker><marker id="crb5-v" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--fig-vert, #047857)"/></marker></defs><line x1="25" y1="195" x2="330" y2="195" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#crb5-g)"/><line x1="170" y1="222" x2="170" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.2" marker-end="url(#crb5-g)"/><path d="M53,19.5 L56.9,31 L60.8,42.1 L64.7,52.8 L68.6,63.2 L72.5,73.1 L76.4,82.7 L80.3,91.8 L84.2,100.6 L88.1,109 L92,117 L95.9,124.6 L99.8,131.8 L103.7,138.6 L107.6,145.1 L111.5,151.1 L115.4,156.8 L119.3,162 L123.2,166.9 L127.1,171.4 L131,175.5 L134.9,179.2 L138.8,182.5 L142.7,185.4 L146.6,188 L150.5,190.1 L154.4,191.9 L158.3,193.2 L162.2,194.2 L166.1,194.8 L170,195 L173.9,194.8 L177.8,194.2 L181.7,193.2 L185.6,191.9 L189.5,190.1 L193.4,188 L197.3,185.4 L201.2,182.5 L205.1,179.2 L209,175.5 L212.9,171.4 L216.8,166.9 L220.7,162 L224.6,156.8 L228.5,151.1 L232.4,145.1 L236.3,138.6 L240.2,131.8 L244.1,124.6 L248,117 L251.9,109 L255.8,100.6 L259.7,91.8 L263.6,82.7 L267.5,73.1 L271.4,63.2 L275.3,52.8 L279.2,42.1 L283.1,31 L287,19.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="170" cy="156" r="39" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><circle cx="170" cy="156" r="4" fill="var(--fig-rouge, #dc2626)"/><text x="180" y="161" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">C</text><line x1="170" y1="195" x2="248" y2="195" stroke="var(--fig-vert, #047857)" stroke-width="2.8" marker-end="url(#crb5-v)"/><text x="248" y="214" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="middle">T</text><text x="156" y="212" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="middle">O</text><text x="295" y="40" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">y = x²</text><text x="262" y="150" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">cercle osculateur</text></svg>

:::demonstration Vérification avec un développement limité
Le bas du cercle a pour équation $y = \frac{1}{2} - \sqrt{\frac{1}{4} - x^2} = x^2 + x^4 + o(x^4)$. Il coïncide avec la parabole jusqu'à l'ordre $3$. Un cercle d'un autre rayon donnerait déjà un autre coefficient de $x^2$.
:::

:::exemple Droite et cercle
Une droite a une courbure nulle : elle n'a pas de centre de courbure. Un cercle est son propre cercle osculateur en chacun de ses points.
:::`
      },
      {
        title: r`9. Dans l'espace : courbure et torsion`,
        content: r`Dans l'espace, une courbe peut tourner, mais aussi **sortir de son plan**. Il faut deux nombres.

:::definition
Soit $\gamma$ un arc de $\mathbb{R}^3$ de classe $\mathcal{C}^3$, avec $\gamma'$ et $\gamma''$ jamais colinéaires.
• **Courbure**, toujours positive : $\kappa = \dfrac{\|\gamma' \wedge \gamma''\|}{\|\gamma'\|^3}$.
• **Normale principale** $\vec{N}$ : vecteur unitaire tel que $\dfrac{d\vec{T}}{ds} = \kappa\,\vec{N}$.
• **Binormale** : $\vec{B} = \vec{T} \wedge \vec{N}$.
• **Torsion** : $\tau = \dfrac{\det(\gamma', \gamma'', \gamma''')}{\|\gamma' \wedge \gamma''\|^2}$.
:::

:::theoreme Formules de Frenet dans l'espace
$$\begin{aligned} \frac{d\vec{T}}{ds} & = \kappa\vec{N}, \\[4pt] \frac{d\vec{N}}{ds} & = -\kappa\vec{T} + \tau\vec{B}, \\[4pt] \frac{d\vec{B}}{ds} & = -\tau\vec{N}. \end{aligned}$$
:::

:::demonstration
1. La première formule est la définition de $\vec{N}$.
2. On dérive $\vec{B} = \vec{T} \wedge \vec{N}$ : $\dfrac{d\vec{B}}{ds} = \kappa\vec{N} \wedge \vec{N} + \vec{T} \wedge \dfrac{d\vec{N}}{ds} = \vec{T} \wedge \dfrac{d\vec{N}}{ds}$. C'est un vecteur orthogonal à $\vec{T}$, et aussi à $\vec{B}$ car $\|\vec{B}\| = 1$. Il est donc colinéaire à $\vec{N}$ : on note $-\tau$ le coefficient.
3. $\dfrac{d\vec{N}}{ds}$ est orthogonal à $\vec{N}$. On dérive $\langle \vec{N}, \vec{T} \rangle = 0$ et $\langle \vec{N}, \vec{B} \rangle = 0$ : ses coordonnées sur $\vec{T}$ et $\vec{B}$ sont $-\kappa$ et $\tau$.
4. La formule de $\tau$ s'obtient en dérivant $\gamma'' = v'\vec{T} + v^2\kappa\vec{N}$ : la coordonnée de $\gamma'''$ sur $\vec{B}$ est $v^3\kappa\tau$. Donc $\det(\gamma', \gamma'', \gamma''') = v \times v^2\kappa \times v^3\kappa\tau = \|\gamma' \wedge \gamma''\|^2\,\tau$.
:::

:::propriete
La torsion est nulle partout si et seulement si la courbe est contenue dans un plan.
:::

:::demonstration
Si $\tau = 0$, alors $\vec{B}$ est constant. La dérivée de $\langle M(s), \vec{B} \rangle$ est $\langle \vec{T}, \vec{B} \rangle = 0$. Donc $\langle M, \vec{B} \rangle$ est constant : c'est l'équation d'un plan. Réciproquement, si la courbe est dans un plan, les trois vecteurs dérivés sont dans la direction de ce plan et le déterminant est nul.
:::

:::exemple L'hélice
Pour $\gamma(t) = (a\cos t, a\sin t, bt)$ avec $a > 0$ : $\gamma' \wedge \gamma'' = (ab\sin t, -ab\cos t, a^2)$, de norme $a\sqrt{a^2 + b^2}$. On trouve
$$\kappa = \frac{a}{a^2 + b^2} \quad \text{et} \quad \tau = \frac{b}{a^2 + b^2}.$$
Les deux sont constantes. Pour $b = 0$, on retrouve le cercle de rayon $a$ : courbure $\frac{1}{a}$, torsion nulle.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier et tracer un arc paramétré',
        example: r`Étudier la courbe $x(t) = t^3 - 3t$, $y(t) = t^2$, pour $t \in \mathbb{R}$.`,
        steps: [
          r`**Réduire.** $M(-t) = (-x(t), y(t))$ : symétrie d'axe $(Oy)$. On étudie $[0 ; +\infty[$.`,
          r`**Dériver.** $x'(t) = 3(t^2 - 1)$ et $y'(t) = 2t$. Elles ne s'annulent jamais en même temps : l'arc est régulier.`,
          r`**Variations.** Sur $[0 ; 1]$, $x$ décroît de $0$ à $-2$ et $y$ croît de $0$ à $1$. Sur $[1 ; +\infty[$, $x$ et $y$ croissent jusqu'à $+\infty$.`,
          r`**Tangentes.** Horizontale en $t = 0$, au point $(0, 0)$. Verticale en $t = 1$, au point $(-2, 1)$.`,
          r`**Point double.** La courbe recoupe l'axe de symétrie quand $x(t) = 0$ avec $t > 0$ : $t = \sqrt{3}$. Le point $(0, 3)$ est atteint pour $t = \sqrt{3}$ et $t = -\sqrt{3}$.`,
          r`**Branche infinie.** $\dfrac{y}{x} \to 0$ en $+\infty$ : branche parabolique de direction $(Ox)$. On trace la partie $t \ge 0$, puis on complète par symétrie : la courbe forme une boucle.`
        ]
      },
      {
        title: 'Méthode : Déterminer la nature d\'un point stationnaire',
        example: r`Étudier $\gamma(t) = (t^2 + t^3,\ t^2 - t^3)$ en $t = 0$.`,
        steps: [
          r`**Dérivées en $0$.** On les lit sur les coefficients : $\gamma'(0) = \vec{0}$, $\gamma''(0) = (2, 2)$ et $\gamma'''(0) = (6, -6)$.`,
          r`**Entier $p$.** $\gamma''(0) \neq \vec{0}$, donc $p = 2$. La tangente est dirigée par $(1, 1)$.`,
          r`**Entier $q$.** $\det(\gamma''(0), \gamma'''(0)) = -12 - 12 = -24 \neq 0$, donc $q = 3$.`,
          r`**Conclure.** $p$ est pair et $q$ impair : rebroussement de première espèce.`,
          r`**Contrôle.** La tangente est $y = x$. On a $x + y = 2t^2 \ge 0$ et $x - y = 2t^3$, qui change de signe : les branches sont bien de part et d'autre.`
        ]
      },
      {
        title: 'Méthode : Étudier les branches infinies d\'un arc',
        example: r`Étudier les branches infinies de $x(t) = t + \dfrac{1}{t}$, $y(t) = t + \dfrac{2}{t^2}$, pour $t \neq 0$.`,
        steps: [
          r`**Trouver où elles sont.** $\|M(t)\| \to +\infty$ quand $t \to \pm\infty$ et quand $t \to 0$.`,
          r`**Quand $t \to \pm\infty$.** $\dfrac{y}{x} \to 1$, puis $y - x = \dfrac{2}{t^2} - \dfrac{1}{t} \to 0$. La droite $y = x$ est asymptote.`,
          r`**Position.** $y - x = \dfrac{2 - t}{t^2}$ : négatif quand $t \to +\infty$ (courbe au-dessous), positif quand $t \to -\infty$ (courbe au-dessus).`,
          r`**Quand $t \to 0$.** $|x| \to +\infty$, $y \to +\infty$ et $\dfrac{y}{x} = \dfrac{t^3 + 2}{t^3 + t}$ tend vers l'infini : branche parabolique de direction $(Oy)$.`,
          r`**Contrôle.** Près de $0$, $x$ se comporte comme $\dfrac{1}{t}$ et $y$ comme $\dfrac{2}{t^2}$, donc $y$ ressemble à $2x^2$ : c'est bien l'allure d'une parabole verticale.`
        ]
      },
      {
        title: 'Méthode : Étudier et tracer une courbe polaire',
        example: r`Étudier la courbe $r(\theta) = \sin 2\theta$.`,
        steps: [
          r`**Réduire avec les périodes.** $r(\theta + \pi) = r(\theta)$ : symétrie de centre $O$. On étudie un intervalle de longueur $\pi$ : $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$.`,
          r`**Réduire avec la parité.** $r(-\theta) = -r(\theta)$ : symétrie d'axe $(Oy)$. On étudie $\left[0 ; \frac{\pi}{2}\right]$.`,
          r`**Réduire encore.** $r\left(\frac{\pi}{2} - \theta\right) = r(\theta)$ : symétrie d'axe $y = x$. On étudie $\left[0 ; \frac{\pi}{4}\right]$.`,
          r`**Variations.** $r$ croît de $0$ à $1$ sur $\left[0 ; \frac{\pi}{4}\right]$.`,
          r`**Tangentes.** Au pôle, pour $\theta = 0$ : l'axe $(Ox)$. En $\theta = \frac{\pi}{4}$, $r' = 0$ : la tangente est perpendiculaire au rayon.`,
          r`**Tracer.** On obtient un demi-pétale dans le premier quadrant, puis un pétale par symétrie d'axe $y = x$, et enfin quatre pétales avec les autres symétries.`
        ]
      },
      {
        title: 'Méthode : Calculer la longueur d\'un arc',
        example: r`Calculer la longueur d'une arche de cycloïde $x = R(t - \sin t)$, $y = R(1 - \cos t)$, pour $t \in [0 ; 2\pi]$.`,
        steps: [
          r`**Carré de la vitesse.** $x' = R(1 - \cos t)$ et $y' = R\sin t$, donc $\|\gamma'(t)\|^2 = R^2(2 - 2\cos t)$.`,
          r`**Faire apparaître un carré.** $1 - \cos t = 2\sin^2\dfrac{t}{2}$, donc $\|\gamma'(t)\|^2 = 4R^2\sin^2\dfrac{t}{2}$.`,
          r`**Prendre la racine avec le bon signe.** Sur $[0 ; 2\pi]$, $\sin\dfrac{t}{2} \ge 0$ : $\|\gamma'(t)\| = 2R\sin\dfrac{t}{2}$.`,
          r`**Intégrer.** $L = \left[-4R\cos\dfrac{t}{2}\right]_0^{2\pi} = 4R + 4R = 8R$.`,
          r`**Contrôle.** L'arche est plus longue que sa base, qui mesure $2\pi R$ : c'est cohérent. Les points stationnaires des extrémités ne gênent pas le calcul.`
        ]
      },
      {
        title: 'Méthode : Calculer la longueur d\'une courbe polaire',
        example: r`Calculer la longueur de la courbe $r(\theta) = \sin^3\dfrac{\theta}{3}$, pour $\theta \in [0 ; 3\pi]$.`,
        steps: [
          r`**Dériver.** $r'(\theta) = \sin^2\dfrac{\theta}{3}\cos\dfrac{\theta}{3}$.`,
          r`**Calculer $r^2 + r'^2$.** On met $\sin^4\dfrac{\theta}{3}$ en facteur : $r^2 + r'^2 = \sin^4\dfrac{\theta}{3}\left(\sin^2\dfrac{\theta}{3} + \cos^2\dfrac{\theta}{3}\right) = \sin^4\dfrac{\theta}{3}$.`,
          r`**Intégrer.** $L = \displaystyle\int_0^{3\pi} \sin^2\dfrac{\theta}{3}\,d\theta$. Avec $u = \dfrac{\theta}{3}$ : $L = 3\displaystyle\int_0^{\pi} \sin^2u\,du = \dfrac{3\pi}{2}$.`,
          r`**Contrôle.** L'intégrande est comprise entre $0$ et $1$, donc $L \le 3\pi$ : c'est cohérent.`
        ]
      },
      {
        title: 'Méthode : Calculer la courbure et le centre de courbure',
        example: r`Trouver la courbure et le centre de courbure de l'ellipse $x = 2\cos t$, $y = \sin t$ au point $A = (2, 0)$.`,
        steps: [
          r`**Paramètre.** Le point $A$ correspond à $t = 0$.`,
          r`**Dérivées en $0$.** $\gamma'(0) = (0, 1)$ et $\gamma''(0) = (-2, 0)$.`,
          r`**Courbure.** $\det(\gamma', \gamma'') = 0 \times 0 - 1 \times (-2) = 2$ et $\|\gamma'\| = 1$. Donc $\kappa = 2$ et $R = \dfrac{1}{2}$.`,
          r`**Repère de Frenet.** $\vec{T} = (0, 1)$, donc $\vec{N} = (-1, 0)$.`,
          r`**Centre.** $C = A + \dfrac{1}{2}\vec{N} = \left(\dfrac{3}{2}, 0\right)$.`,
          r`**Contrôle.** Le centre est du côté intérieur de l'ellipse, vers lequel la courbe tourne.`
        ]
      }
    ],
    traps: [
      r`$\dfrac{d\vec{T}}{ds} = \kappa\vec{N}$ demande de dériver par rapport à $s$. Avec un paramètre $t$ : $\dfrac{d\vec{T}}{dt} = \|\gamma'(t)\|\,\kappa\,\vec{N}$.`,
      r`Dans le plan, le signe de $\kappa$ dépend du sens de parcours. Le rayon de courbure, lui, est toujours positif : $R = \dfrac{1}{|\kappa|}$.`,
      r`La formule de la courbure ne s'applique pas en un point stationnaire : le dénominateur est nul.`,
      r`La longueur compte les passages multiples : $(\cos 2t, \sin 2t)$ sur $[0 ; 2\pi]$ fait deux tours et donne $4\pi$.`,
      r`$\sqrt{\sin^2 t} = |\sin t|$ : ne pas oublier la valeur absolue avant d'intégrer.`,
      r`$q$ n'est pas « $p + 1$ » : c'est le premier rang où la dérivée n'est **pas colinéaire** à $\gamma^{(p)}(t_0)$.`,
      r`$\dfrac{y}{x} \to \alpha$ ne suffit pas pour avoir une asymptote : il faut que $y - \alpha x$ ait une limite finie.`,
      r`Dans l'espace, on utilise le produit vectoriel. Le déterminant de deux vecteurs n'a de sens que dans le plan.`
    ],
    recap: [
      r`En un point régulier, la tangente est dirigée par $\gamma'(t_0)$ ; sinon, par la première dérivée non nulle.`,
      r`Longueur : $L = \displaystyle\int_a^b \|\gamma'(t)\|\,dt$ ; en polaires, $\displaystyle\int_\alpha^\beta \sqrt{r^2 + r'^2}\,d\theta$.`,
      r`Parités de $(p, q)$ : impair-pair ordinaire, impair-impair inflexion, pair-impair rebroussement de 1re espèce, pair-pair de 2de espèce.`,
      r`Asymptote $y = \alpha x + \beta$ : $\dfrac{y}{x} \to \alpha$ **et** $y - \alpha x \to \beta$.`,
      r`Polaires : au pôle, la tangente est la droite d'angle $\theta_0$.`,
      r`Frenet : $\dfrac{d\vec{T}}{ds} = \kappa\vec{N}$ et $\dfrac{d\vec{N}}{ds} = -\kappa\vec{T}$.`,
      r`Courbure : $\kappa = \dfrac{x'y'' - y'x''}{(x'^2 + y'^2)^{3/2}}$.`,
      r`Rayon $R = \dfrac{1}{|\kappa|}$, centre $C = M + \dfrac{1}{\kappa}\vec{N}$.`
    ],
    flashcards: [
      { q: r`Énoncer les formules de Frenet dans le plan.`, a: r`$\frac{d\vec{T}}{ds} = \kappa\vec{N}$ et $\frac{d\vec{N}}{ds} = -\kappa\vec{T}$.` },
      { q: r`Quelle est la formule de la courbure pour un paramètre quelconque ?`, a: r`$\kappa = \frac{\det(\gamma', \gamma'')}{\|\gamma'\|^3} = \frac{x'y'' - y'x''}{(x'^2 + y'^2)^{3/2}}$.` },
      { q: r`Quelle décomposition de l'accélération sert à démontrer la formule de la courbure ?`, a: r`$\gamma'' = v'\vec{T} + v^2\kappa\vec{N}$ avec $v = \|\gamma'\|$. Donc $\det(\gamma', \gamma'') = v^3\kappa$.` },
      { q: r`Quelle est la courbure d'un cercle de rayon $R$ ?`, a: r`$\frac{1}{R}$ dans le sens direct, $-\frac{1}{R}$ dans l'autre sens.` },
      { q: r`Où se trouve le centre de courbure ?`, a: r`En $C = M + \frac{1}{\kappa}\vec{N}$, sur la normale, à la distance $R = \frac{1}{|\kappa|}$.` },
      { q: r`Que vaut la longueur d'une arche de cycloïde, pour une roue de rayon $R$ ?`, a: r`$8R$.` },
      { q: r`Comment lit-on la nature d'un point sur les parités de $(p, q)$ ?`, a: r`Impair-pair : ordinaire. Impair-impair : inflexion. Pair-impair : rebroussement de première espèce. Pair-pair : rebroussement de seconde espèce.` },
      { q: r`Comment trouve-t-on une asymptote oblique ?`, a: r`Si $|x|, |y| \to +\infty$, $\frac{y}{x} \to \alpha \neq 0$ et $y - \alpha x \to \beta$ fini, alors $y = \alpha x + \beta$ est asymptote.` },
      { q: r`Quelle est la vitesse d'une courbe polaire dans la base $(\vec{u}, \vec{v})$ ?`, a: r`$M'(\theta) = r'(\theta)\,\vec{u} + r(\theta)\,\vec{v}$, de norme $\sqrt{r^2 + r'^2}$.` }
    ]
  };
})();
