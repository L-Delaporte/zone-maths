/**
 * Cours L1-CMP : nombres complexes, polynômes, fractions rationnelles, arithmétique des entiers. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-CMP'] = {
    title: r`L1-CMP : Nombres complexes et arithmétique des polynômes dans K[X]`,
    domain: 'Algèbre Fondamentale',
    intro: r`Le polynôme $X^2 + 1$ n'a aucune racine réelle. Avec les nombres complexes, il en a deux, et tout polynôme se factorise complètement.

**La question du chapitre :** comment factoriser un polynôme, puis découper une fraction en morceaux simples ? On utilise pour cela les nombres complexes, et une idée venue des entiers : diviser avec un reste. La dernière partie revient sur les entiers eux-mêmes.`,
    prerequis: [
      { id: 'L1-LOG', pour: 'récurrence, sommes, formule du binôme, relation d\'équivalence' },
      { pour: 'trigonométrie du lycée : cosinus et sinus des angles usuels' }
    ],
    objectives: [
      r`Passer de la forme algébrique à la forme exponentielle, et inversement.`,
      r`Linéariser une puissance de cosinus ou de sinus avec les formules d'Euler.`,
      r`Calculer les racines $n$-ièmes d'un nombre complexe.`,
      r`Effectuer une division euclidienne et un algorithme d'Euclide, pour des polynômes et pour des entiers.`,
      r`Trouver la multiplicité d'une racine avec les dérivées.`,
      r`Factoriser un polynôme dans $\mathbb{C}[X]$ et dans $\mathbb{R}[X]$.`,
      r`Décomposer une fraction rationnelle en éléments simples.`,
      r`Calculer avec des congruences et inverser un entier modulo $n$.`
    ],
    keyPoints: [
      {
        title: r`1. Deux façons d'écrire un nombre complexe`,
        content: r`:::definition Forme algébrique
Un nombre complexe s'écrit d'une seule façon $z = a + ib$, avec $a, b$ réels et $i^2 = -1$. On note $a = \text{Re}(z)$ et $b = \text{Im}(z)$.
• Son **conjugué** est $\overline{z} = a - ib$.
• Son **module** est $|z| = \sqrt{a^2 + b^2}$ : c'est la distance de $z$ à $0$ dans le plan.
:::

:::propriete
$$z\overline{z} = |z|^2, \qquad |zz'| = |z|\,|z'|, \qquad |z + z'| \le |z| + |z'|.$$
:::

:::exemple Diviser deux complexes
On multiplie en haut et en bas par le conjugué du dénominateur :
$$\frac{3 + i}{1 + 2i} = \frac{(3 + i)(1 - 2i)}{1^2 + 2^2} = \frac{5 - 5i}{5} = 1 - i.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 320 215" width="320" height="215" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan complexe : le point z = a + ib, sa partie réelle a sur l’axe horizontal, sa partie imaginaire b sur l’axe vertical, son module r (distance à l’origine) et son argument θ (angle avec l’axe horizontal). Le conjugué de z est son symétrique par rapport à l’axe horizontal." xmlns="http://www.w3.org/2000/svg"><defs><marker id="cmp-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="10" y1="113.1" x2="310" y2="113.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cmp-m)"/><line x1="48.9" y1="208" x2="48.9" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cmp-m)"/><line x1="215.6" y1="109.1" x2="215.6" y2="117.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="44.9" y1="32.2" x2="52.9" y2="32.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="44.9" y1="193.9" x2="52.9" y2="193.9" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="215.6" y1="113.1" x2="215.6" y2="32.2" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="48.9" y1="32.2" x2="215.6" y2="32.2" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="215.6" y1="113.1" x2="215.6" y2="193.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="48.9" y1="193.9" x2="215.6" y2="193.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="48.9" y1="113.1" x2="215.6" y2="32.2" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><line x1="48.9" y1="113.1" x2="215.6" y2="193.9" stroke="var(--text-muted, #64748b)" stroke-width="1.6"/><path d="M101.7,113.1 L101.6,111.5 L101.6,110 L101.5,108.5 L101.3,106.9 L101.1,105.4 L100.9,103.9 L100.6,102.4 L100.3,100.9 L99.9,99.4 L99.5,98 L99,96.5 L98.5,95.1 L98,93.6 L97.4,92.2 L96.8,90.8 L96.1,89.4 L95.4,88.1 L94.6,86.7 L93.9,85.4 L93,84.1" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><circle cx="215.6" cy="32.2" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="215.6" cy="193.9" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="215.6" y="131.1" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400"></text><text x="40.9" y="37.2" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">b</text><text x="40.9" y="198.9" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">−b</text><text x="223.6" y="130.1" fill="var(--text-main, #0f172a)" font-weight="400">a</text><text x="223.6" y="34.2" fill="var(--fig-bleu, #2563eb)">z = a + ib</text><text x="223.6" y="198.9" fill="var(--text-main, #0f172a)" font-weight="400">conjugué</text><text x="126.2" y="64.6" fill="var(--fig-bleu, #2563eb)">r</text><text x="112.8" y="102.7" fill="var(--fig-rouge, #dc2626)">θ</text></g></svg>

:::definition Forme exponentielle
On pose $e^{i\theta} = \cos\theta + i\sin\theta$. Tout $z \neq 0$ s'écrit
$$z = r\,e^{i\theta}, \qquad r = |z| > 0.$$
L'angle $\theta$ est un **argument** de $z$. Il est défini à un multiple de $2\pi$ près.
:::

:::exemple
Pour $z = 1 + i$ : $|z| = \sqrt{2}$, puis $\cos\theta = \sin\theta = \frac{1}{\sqrt{2}}$, donc $\theta = \frac{\pi}{4}$. Ainsi $1 + i = \sqrt{2}\,e^{i\pi/4}$.
:::

:::propriete Pourquoi cette forme est pratique
• $r e^{i\theta} \times r' e^{i\theta'} = rr'\, e^{i(\theta + \theta')}$ : on multiplie les modules, on ajoute les arguments.
• $\left(re^{i\theta}\right)^n = r^n e^{in\theta}$ pour tout $n \in \mathbb{Z}$.
:::

**Quelle forme choisir ?** La forme algébrique pour additionner, la forme exponentielle pour multiplier et élever à une puissance.

:::question Combien vaut $(1 + i)^8$ ?
$\left(\sqrt{2}\,e^{i\pi/4}\right)^8 = 2^4 e^{2i\pi} = 16$. Avec la forme algébrique, il faudrait développer une puissance huitième.
:::`
      },
      {
        title: r`2. Exponentielle complexe et trigonométrie`,
        content: r`Les nombres $e^{i\theta}$ transforment les calculs avec des cosinus et des sinus en calculs de puissances.

:::propriete Formules d'Euler et de Moivre
$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i},$$
$$(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta) \quad (n \in \mathbb{Z}).$$
:::

**Linéariser**, c'est transformer une puissance comme $\cos^3\theta$ en une somme de $\cos(k\theta)$. On en a besoin pour intégrer.

:::exemple Linéariser $\cos^3\theta$
On écrit la formule d'Euler, puis celle du binôme :
$$\cos^3\theta = \frac{1}{8}\left(e^{3i\theta} + 3e^{i\theta} + 3e^{-i\theta} + e^{-3i\theta}\right).$$
On regroupe les exponentielles conjuguées : $\cos^3\theta = \dfrac{\cos(3\theta) + 3\cos\theta}{4}$.

Contrôle pour $\theta = 0$ : $\frac{1 + 3}{4} = 1$.
:::

:::propriete Factoriser par l'angle moitié
$$e^{ia} + e^{ib} = 2\cos\left(\frac{a - b}{2}\right) e^{i\frac{a + b}{2}}.$$
:::

:::demonstration
1. On met $e^{i\frac{a+b}{2}}$ en facteur : $e^{ia} + e^{ib} = e^{i\frac{a+b}{2}}\left(e^{i\frac{a-b}{2}} + e^{-i\frac{a-b}{2}}\right)$.
2. La parenthèse vaut $2\cos\left(\frac{a-b}{2}\right)$ d'après la formule d'Euler.
:::

:::definition Exponentielle d'un nombre complexe
Pour $z = x + iy$ : $\ e^z = e^x e^{iy}$. Son module est $e^x$ et $y$ est un argument.
:::

:::exemple Résoudre $e^z = 1 + i$
On a $1 + i = \sqrt{2}\,e^{i\pi/4}$. On compare les modules : $e^x = \sqrt{2}$, donc $x = \frac{1}{2}\ln 2$. On compare les arguments : $y = \frac{\pi}{4} + 2k\pi$, $k \in \mathbb{Z}$.

Il y a une infinité de solutions.
:::`
      },
      {
        title: r`3. Racines n-ièmes d'un nombre complexe`,
        content: r`On cherche les nombres $z$ tels que $z^n = a$. On commence par $a = 1$.

:::theoreme Racines $n$-ièmes de l'unité
Pour $n \ge 1$, l'équation $z^n = 1$ a exactement $n$ solutions dans $\mathbb{C}$ :
$$\omega_k = e^{2ik\pi/n}, \qquad k \in \{0, 1, \dots, n - 1\}.$$
:::

:::demonstration
1. $z = 0$ n'est pas solution. On écrit donc $z = \rho e^{i\varphi}$ avec $\rho > 0$.
2. $z^n = 1$ équivaut à $\rho^n e^{in\varphi} = 1$, c'est-à-dire $\rho^n = 1$ et $n\varphi = 2k\pi$ avec $k \in \mathbb{Z}$.
3. Comme $\rho > 0$, on obtient $\rho = 1$ et $\varphi = \frac{2k\pi}{n}$.
4. Deux entiers $k$ et $k'$ donnent le même nombre si et seulement si $k - k'$ est un multiple de $n$. Il y a donc $n$ solutions, obtenues pour $k = 0, \dots, n - 1$.
:::

<svg class="geo-svg-figure" viewBox="0 0 300 265" width="300" height="265" style="width:100%; max-width:300px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Cercle trigonométrique et les six racines sixièmes de l’unité, sommets d’un hexagone régulier : 1, e puissance iπ/3, e puissance 2iπ/3, −1, e puissance 4iπ/3 et e puissance 5iπ/3." xmlns="http://www.w3.org/2000/svg"><defs><marker id="cmp2-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="10" y1="129.8" x2="298" y2="129.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cmp2-m)"/><line x1="154" y1="254.6" x2="154" y2="5" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cmp2-m)"/><path d="M250,129.8 L249.6,121.4 L248.5,113.1 L246.7,105 L244.2,97 L241,89.2 L237.1,81.8 L232.6,74.7 L227.5,68.1 L221.9,61.9 L215.7,56.3 L209.1,51.2 L202,46.7 L194.6,42.8 L186.8,39.6 L178.8,37.1 L170.7,35.3 L162.4,34.2 L154,33.8 L145.6,34.2 L137.3,35.3 L129.2,37.1 L121.2,39.6 L113.4,42.8 L106,46.7 L98.9,51.2 L92.3,56.3 L86.1,61.9 L80.5,68.1 L75.4,74.7 L70.9,81.8 L67,89.2 L63.8,97 L61.3,105 L59.5,113.1 L58.4,121.4 L58,129.8 L58.4,138.2 L59.5,146.5 L61.3,154.6 L63.8,162.6 L67,170.4 L70.9,177.8 L75.4,184.9 L80.5,191.5 L86.1,197.7 L92.3,203.3 L98.9,208.4 L106,212.9 L113.4,216.8 L121.2,220 L129.2,222.5 L137.3,224.3 L145.6,225.4 L154,225.8 L162.4,225.4 L170.7,224.3 L178.8,222.5 L186.8,220 L194.6,216.8 L202,212.9 L209.1,208.4 L215.7,203.3 L221.9,197.7 L227.5,191.5 L232.6,184.9 L237.1,177.8 L241,170.4 L244.2,162.6 L246.7,154.6 L248.5,146.5 L249.6,138.2 L250,129.8" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><path d="M250,129.8 L202,46.7 L106,46.7 L58,129.8 L106,212.9 L202,212.9 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="250" cy="129.8" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="202" cy="46.7" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="106" cy="46.7" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="58" cy="129.8" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="106" cy="212.9" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="202" cy="212.9" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="259" y="147.8" fill="var(--fig-rouge, #dc2626)">1</text><text x="210" y="42.7" fill="var(--fig-rouge, #dc2626)">e<tspan dy="-6" font-size="13">iπ/3</tspan></text><text x="98" y="42.7" fill="var(--fig-rouge, #dc2626)" text-anchor="end">e<tspan dy="-6" font-size="13">2iπ/3</tspan></text><text x="50" y="147.8" fill="var(--fig-rouge, #dc2626)" text-anchor="end">−1</text><text x="98" y="226.9" fill="var(--fig-rouge, #dc2626)" text-anchor="end">e<tspan dy="-6" font-size="13">4iπ/3</tspan></text><text x="210" y="226.9" fill="var(--fig-rouge, #dc2626)">e<tspan dy="-6" font-size="13">5iπ/3</tspan></text></g></svg>

Ces nombres sont les sommets d'un polygone régulier à $n$ côtés. Leur ensemble $\mathbb{U}_n$ est un groupe pour la multiplication.

:::propriete Somme des racines
Pour $n \ge 2$, la somme des racines $n$-ièmes de l'unité est nulle.
:::

:::demonstration
Ce sont les puissances de $\omega_1$, et $\omega_1 \neq 1$. La somme géométrique vaut $\dfrac{1 - \omega_1^n}{1 - \omega_1} = 0$, car $\omega_1^n = 1$.
:::

:::theoreme Cas général
Si $a = r e^{i\theta}$ avec $r > 0$, l'équation $z^n = a$ a exactement $n$ solutions :
$$z_k = \sqrt[n]{r}\; e^{i(\theta + 2k\pi)/n}, \qquad k \in \{0, \dots, n - 1\}.$$
:::

:::exemple Racines cubiques de $-1$
$-1 = e^{i\pi}$, donc les solutions de $z^3 = -1$ sont $e^{i\pi/3}$, $e^{i\pi} = -1$ et $e^{5i\pi/3}$.
:::

:::attention
On n'écrit pas $\sqrt{z}$ quand $z$ n'est pas un réel positif : un complexe non nul a **deux** racines carrées, opposées, et rien ne permet d'en préférer une.
:::

:::question Combien de solutions l'équation $z^4 = 16$ a-t-elle dans $\mathbb{C}$ ? Lesquelles sont réelles ?
Quatre : $2$, $2i$, $-2$ et $-2i$. Deux sont réelles, $2$ et $-2$.
:::`
      },
      {
        title: r`4. Polynômes : diviser avec un reste`,
        content: r`Dans la suite, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, et $\mathbb{K}[X]$ l'ensemble des polynômes à coefficients dans $\mathbb{K}$.

:::definition Degré
Le **degré** de $P$ est l'exposant de sa plus grande puissance de $X$ de coefficient non nul. Ce coefficient est le **coefficient dominant**. S'il vaut $1$, $P$ est **unitaire**. Par convention, $\deg 0 = -\infty$.
:::

:::propriete
$$\deg(PQ) = \deg P + \deg Q, \qquad \deg(P + Q) \le \max(\deg P, \deg Q).$$
Le degré d'une somme peut baisser : $(X^2 + 1) + (-X^2) = 1$.
:::

:::theoreme Division euclidienne
Soient $A, B \in \mathbb{K}[X]$ avec $B \neq 0$. Il existe un **unique** couple $(Q, R)$ de polynômes tel que
$$A = BQ + R \qquad \text{et} \qquad \deg R < \deg B.$$
:::

:::exemple Diviser $2X^3 + 3X^2 - X + 5$ par $X^2 + 1$
À chaque étape, on élimine le terme de plus haut degré.
1. $2X^3 = 2X \times X^2$. On retranche $2X(X^2 + 1)$ : il reste $3X^2 - 3X + 5$.
2. $3X^2 = 3 \times X^2$. On retranche $3(X^2 + 1)$ : il reste $-3X + 2$.
3. Ce reste est de degré $1 < 2$ : on s'arrête. $Q = 2X + 3$ et $R = -3X + 2$.
:::

:::demonstration de l'existence
On raisonne par récurrence forte sur $n = \deg A$. On note $m = \deg B$ et $b$ le coefficient dominant de $B$.
1. Si $n < m$, on prend $Q = 0$ et $R = A$.
2. Si $n \ge m$, on note $a$ le coefficient dominant de $A$ et on pose $A_1 = A - \frac{a}{b}X^{n-m}B$. Les termes de degré $n$ se compensent, donc $\deg A_1 < n$.
3. Par hypothèse de récurrence, $A_1 = BQ_1 + R_1$ avec $\deg R_1 < m$.
4. Donc $A = B\left(Q_1 + \frac{a}{b}X^{n-m}\right) + R_1$ : le couple cherché existe.
:::

:::demonstration de l'unicité
1. Supposons $BQ + R = BQ' + R'$. Alors $B(Q - Q') = R' - R$.
2. Si $Q \neq Q'$, le membre de gauche a un degré au moins égal à $\deg B$, et celui de droite un degré strictement plus petit : impossible.
3. Donc $Q = Q'$, puis $R = R'$.
:::`
      },
      {
        title: r`5. Racines d'un polynôme et multiplicité`,
        content: r`:::theoreme Racine et factorisation
$a$ est racine de $P$ (c'est-à-dire $P(a) = 0$) si et seulement si $X - a$ divise $P$.
:::

:::demonstration
1. On divise $P$ par $X - a$ : $P = (X - a)Q + c$, où le reste $c$ est une constante.
2. On remplace $X$ par $a$ : $P(a) = c$.
3. Donc $P(a) = 0$ si et seulement si le reste est nul.
:::

:::corollaire
Un polynôme **non nul** de degré $n$ a au plus $n$ racines. Un polynôme qui s'annule en une infinité de points est donc nul.
:::

:::definition Multiplicité
$a$ est racine de **multiplicité** $m$ de $P$ si $(X - a)^m$ divise $P$, mais pas $(X - a)^{m+1}$. On dit racine simple si $m = 1$, double si $m = 2$.
:::

Diviser plusieurs fois serait long. Les dérivées donnent la réponse plus vite.

:::theoreme Multiplicité et dérivées
$a$ est racine de multiplicité $m$ de $P$ si et seulement si
$$P(a) = P'(a) = \dots = P^{(m-1)}(a) = 0 \quad \text{et} \quad P^{(m)}(a) \neq 0.$$
:::

:::demonstration
1. On écrit $P = (X - a)^m S$ avec $S(a) \neq 0$ et $m \ge 1$.
2. On dérive : $P' = (X - a)^{m-1}\big(mS + (X - a)S'\big)$.
3. La parenthèse vaut $mS(a) \neq 0$ en $a$. Donc $a$ est racine de $P'$ de multiplicité exactement $m - 1$.
4. On recommence : la multiplicité baisse de $1$ à chaque dérivation. Elle devient nulle à la $m$-ième dérivée, qui est la première à ne pas s'annuler en $a$.
:::

:::exemple
$P = X^4 - 2X^3 + 2X - 1$. On calcule en $1$ :
• $P(1) = 1 - 2 + 2 - 1 = 0$ ;
• $P' = 4X^3 - 6X^2 + 2$, donc $P'(1) = 0$ ;
• $P'' = 12X^2 - 12X$, donc $P''(1) = 0$ ;
• $P''' = 24X - 12$, donc $P'''(1) = 12 \neq 0$.

$1$ est racine triple. En effet, $P = (X - 1)^3(X + 1)$.
:::

:::propriete Interpolation de Lagrange
Soient $x_1, \dots, x_n$ des nombres **distincts** et $y_1, \dots, y_n$ des nombres quelconques. Il existe un unique polynôme $P$ de degré au plus $n - 1$ tel que $P(x_i) = y_i$ pour tout $i$ :
$$P = \sum_{i=1}^{n} y_i L_i, \qquad L_i = \prod_{j \neq i} \frac{X - x_j}{x_i - x_j}.$$
:::

:::demonstration
1. **Existence.** $L_i(x_i) = 1$ et $L_i(x_j) = 0$ si $j \neq i$. Donc $P(x_i) = y_i$.
2. **Unicité.** Si $P$ et $Q$ conviennent, $P - Q$ a $n$ racines et un degré au plus $n - 1$. Il est donc nul.
:::

:::exemple Passer par $(0, 1)$, $(1, 3)$ et $(2, 11)$
$P = \dfrac{(X-1)(X-2)}{2} - 3X(X - 2) + 11\,\dfrac{X(X - 1)}{2} = 3X^2 - X + 1$. On vérifie : $P(2) = 12 - 2 + 1 = 11$.
:::`
      },
      {
        title: r`6. PGCD, Bézout et Gauss pour les polynômes`,
        content: r`:::definition PGCD
Le **PGCD** de deux polynômes $A$ et $B$ non tous deux nuls est leur diviseur commun unitaire de plus grand degré. Si $\text{PGCD}(A, B) = 1$, $A$ et $B$ sont **premiers entre eux**.
:::

:::methode Algorithme d'Euclide
Si $A = BQ + R$, alors $A, B$ et $B, R$ ont les mêmes diviseurs communs. On divise donc $A$ par $B$, puis $B$ par $R$, et ainsi de suite. Le PGCD est le **dernier reste non nul**, divisé par son coefficient dominant.
:::

:::exemple $\text{PGCD}(X^3 - 1,\ X^2 - 1)$
1. $X^3 - 1 = X(X^2 - 1) + (X - 1)$.
2. $X^2 - 1 = (X + 1)(X - 1) + 0$.

Le dernier reste non nul est $X - 1$ : c'est le PGCD.
:::

:::theoreme Bézout
Il existe $U, V \in \mathbb{K}[X]$ tels que $AU + BV = \text{PGCD}(A, B)$.

De plus, $A$ et $B$ sont premiers entre eux **si et seulement s'**il existe $U, V$ tels que $AU + BV = 1$.
:::

:::demonstration
1. Dans l'algorithme d'Euclide, le premier reste $R = A - BQ$ est de la forme $AU + BV$.
2. Chaque reste se calcule à partir des deux précédents. Par récurrence, tous sont donc de cette forme, en particulier le PGCD.
3. Réciproquement, si $AU + BV = 1$, tout diviseur commun de $A$ et $B$ divise $1$. C'est une constante, donc le PGCD est $1$.
:::

:::theoreme Gauss
Si $A$ divise $BC$ et si $A$ est premier avec $B$, alors $A$ divise $C$.
:::

:::demonstration
1. Par Bézout, $AU + BV = 1$.
2. On multiplie par $C$ : $C = A(CU) + (BC)V$.
3. $A$ divise les deux termes de droite, donc $A$ divise $C$.
:::

:::corollaire
Si $A$ et $B$ sont premiers entre eux et divisent tous les deux $C$, alors $AB$ divise $C$.
:::

:::propriete Repérer les racines multiples
Pour $P \in \mathbb{C}[X]$ non constant, les racines de $\text{PGCD}(P, P')$ sont exactement les racines **multiples** de $P$, avec une multiplicité diminuée de $1$. Donc $P$ n'a que des racines simples si et seulement si $\text{PGCD}(P, P') = 1$.
:::

:::exemple
Pour $P = X^4 - 2X^3 + 2X - 1$, $P' = 2(X - 1)^2(2X + 1)$. Comme $P\left(-\frac{1}{2}\right) \neq 0$, le PGCD est $(X - 1)^2$. On retrouve que $1$ est racine triple de $P$, et la seule racine multiple.
:::

:::question Peut-on trouver $U$ et $V$ tels que $(X - 1)U + (X^2 - 1)V = 1$ ?
Non. $X - 1$ divise les deux polynômes, donc il diviserait $1$. Les deux polynômes ne sont pas premiers entre eux.
:::`
      },
      {
        title: r`7. Factoriser dans ℂ[X] et dans ℝ[X]`,
        content: r`:::theoreme d'Alembert-Gauss (admis)
Tout polynôme non constant de $\mathbb{C}[X]$ a au moins une racine dans $\mathbb{C}$.
:::

:::corollaire
Tout $P \in \mathbb{C}[X]$ de degré $n \ge 1$ est **scindé** : c'est un produit de facteurs de degré $1$,
$$P = \lambda \prod_{j} (X - z_j)^{m_j}, \qquad \sum_j m_j = n.$$
:::

:::demonstration
Par récurrence sur le degré : $P$ a une racine $z_1$, donc $P = (X - z_1)Q$ avec $\deg Q = n - 1$, et on applique le résultat à $Q$.
:::

Avec des coefficients réels, les racines non réelles vont par deux.

:::propriete Racines conjuguées
Si $P \in \mathbb{R}[X]$ et si $z$ est racine de $P$, alors $\overline{z}$ est aussi racine de $P$, avec la même multiplicité.
:::

On regroupe alors les facteurs : $(X - z)(X - \overline{z}) = X^2 - 2\,\text{Re}(z)X + |z|^2$, qui est à coefficients réels.

:::theoreme Polynômes irréductibles
Un polynôme non constant est **irréductible** s'il ne s'écrit pas comme produit de deux polynômes non constants.
• Dans $\mathbb{C}[X]$ : ceux de degré $1$.
• Dans $\mathbb{R}[X]$ : ceux de degré $1$, et ceux de degré $2$ avec $\Delta < 0$.
:::

:::exemple Factoriser $X^4 + 1$ dans $\mathbb{R}[X]$
On fait apparaître une différence de deux carrés :
$$X^4 + 1 = (X^2 + 1)^2 - 2X^2 = (X^2 - \sqrt{2}X + 1)(X^2 + \sqrt{2}X + 1).$$
:::

:::attention
« Pas de racine réelle » ne veut pas dire « irréductible dans $\mathbb{R}[X]$ » : $X^4 + 1$ n'a aucune racine réelle, et pourtant il se factorise.
:::

:::remarque
La même astuce donne $a^4 + 4b^4 = (a^2 + 2b^2)^2 - (2ab)^2 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$.
:::

:::propriete Somme et produit des racines
Soit $P = a_nX^n + \dots + a_1X + a_0$ de racines $z_1, \dots, z_n$, comptées avec leur multiplicité. Alors
$$\sum_{k=1}^{n} z_k = -\frac{a_{n-1}}{a_n} \qquad \text{et} \qquad \prod_{k=1}^{n} z_k = (-1)^n\,\frac{a_0}{a_n}.$$
:::

:::exemple
• Degré $2$ : les racines de $X^2 - sX + p$ ont pour somme $s$ et pour produit $p$.
• Degré $3$ : pour $X^3 + bX^2 + cX + d$, la somme est $-b$, la somme des produits deux à deux est $c$, le produit est $-d$.
:::

:::remarque Cas général
Notons $\sigma_k$ la somme de tous les produits de $k$ racines. Alors $\sigma_k = (-1)^k\,\dfrac{a_{n-k}}{a_n}$.
:::`
      },
      {
        title: r`8. Découper une fraction : les éléments simples`,
        content: r`:::idee
On sait additionner des fractions en les réduisant au même dénominateur. On fait ici le chemin inverse : $\dfrac{1}{X(X + 1)} = \dfrac{1}{X} - \dfrac{1}{X + 1}$. C'est indispensable pour intégrer et pour télescoper.
:::

Soit $F = \dfrac{N}{D}$ une fraction **simplifiée** ($N$ et $D$ premiers entre eux). Les racines de $D$ sont les **pôles** de $F$.

:::theoreme Forme de la décomposition
$F$ s'écrit d'une seule façon comme la somme :
1. d'une **partie entière** $E$ : le quotient de la division de $N$ par $D$ (elle est nulle si $\deg N < \deg D$) ;
2. pour chaque pôle $a$ d'ordre $m$ : $\dfrac{\lambda_1}{X - a} + \dots + \dfrac{\lambda_m}{(X - a)^m}$ ;
3. dans $\mathbb{R}(X)$ seulement, pour chaque facteur irréductible $(X^2 + pX + q)^k$ de $D$ : des termes $\dfrac{\alpha_jX + \beta_j}{(X^2 + pX + q)^j}$, avec $1 \le j \le k$.
:::

**Trouver les coefficients :**

• **Pôle simple** $a$ : on multiplie $F$ par $X - a$, on simplifie, puis on remplace $X$ par $a$. On obtient $\lambda = \dfrac{N(a)}{D'(a)}$.
• **Pôle d'ordre $m$** : le même procédé avec $(X - a)^m$ donne $\lambda_m$, et lui seul.
• **Autres coefficients** : limite de $xF(x)$ en $+\infty$, valeur en un point, parité.

:::exemple Un pôle double : $F = \dfrac{1}{X^2(X - 1)}$
La forme est $\dfrac{a}{X} + \dfrac{b}{X^2} + \dfrac{c}{X - 1}$.
• On multiplie par $X^2$, puis $X = 0$ : $b = \dfrac{1}{-1} = -1$.
• On multiplie par $X - 1$, puis $X = 1$ : $c = 1$.
• $xF(x) \to 0$ en $+\infty$, et $xF(x) \to a + c$. Donc $a = -1$.
:::

:::exemple Un facteur de degré 2 : $F = \dfrac{1}{X(X^2 + 1)}$
La forme est $\dfrac{a}{X} + \dfrac{bX + c}{X^2 + 1}$.
• On multiplie par $X$, puis $X = 0$ : $a = 1$.
• $F$ est impaire, donc $c = 0$.
• $xF(x) \to 0 = a + b$, donc $b = -1$. Ainsi $F = \dfrac{1}{X} - \dfrac{X}{X^2 + 1}$.
:::

:::question Quelle est la première chose à faire pour décomposer $\dfrac{X^2}{X^2 - 1}$ ?
Calculer la partie entière, car $\deg N = \deg D$ : $X^2 = 1 \times (X^2 - 1) + 1$. Donc $\dfrac{X^2}{X^2 - 1} = 1 + \dfrac{1}{X^2 - 1}$, et il reste à décomposer $\dfrac{1}{(X-1)(X+1)}$.
:::`
      },
      {
        title: r`9. La même arithmétique avec les entiers`,
        content: r`Dans $\mathbb{Z}$, on a aussi une division avec reste. Les résultats de la partie 6 restent vrais, avec les mêmes démonstrations.

:::theoreme Division, Bézout, Gauss dans $\mathbb{Z}$
• Pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, il existe un unique couple d'entiers $(q, r)$ tel que $a = bq + r$ et $0 \le r < b$.
• Il existe $u, v \in \mathbb{Z}$ tels que $au + bv = \text{pgcd}(a, b)$. De plus, $\text{pgcd}(a, b) = 1$ si et seulement s'il existe $u, v$ tels que $au + bv = 1$.
• Si $a$ divise $bc$ et si $\text{pgcd}(a, b) = 1$, alors $a$ divise $c$.
:::

:::exemple Algorithme d'Euclide, puis remontée
$84 = 1 \times 60 + 24$, $\ 60 = 2 \times 24 + 12$, $\ 24 = 2 \times 12$. Donc $\text{pgcd}(84, 60) = 12$.

On remonte : $12 = 60 - 2 \times 24 = 60 - 2(84 - 60) = 3 \times 60 - 2 \times 84$.
:::

:::propriete Lemme d'Euclide
Si un nombre premier $p$ divise $bc$, alors $p$ divise $b$ ou $p$ divise $c$. On en déduit que la décomposition d'un entier $n \ge 2$ en produit de nombres premiers est unique, à l'ordre des facteurs près.
:::

:::definition Congruence
$a \equiv b\ [n]$ signifie que $n$ divise $a - b$. On peut additionner et multiplier des congruences membre à membre.
:::

:::exemple Reste de $2^{100}$ dans la division par $7$
$2^3 = 8 \equiv 1\ [7]$. Or $100 = 3 \times 33 + 1$, donc $2^{100} = (2^3)^{33} \times 2 \equiv 2\ [7]$. Le reste est $2$.
:::

:::propriete Inverse modulo $n$
$a$ a un inverse modulo $n$ si et seulement si $\text{pgcd}(a, n) = 1$. Si $au + nv = 1$, cet inverse est $u$. En particulier, si $p$ est premier, $\mathbb{Z}/p\mathbb{Z}$ est un corps.
:::

:::exemple Inverse de $5$ modulo $26$
$5 \times (-5) + 26 \times 1 = 1$, donc l'inverse de $5$ est $-5 \equiv 21\ [26]$. Contrôle : $5 \times 21 = 105 = 4 \times 26 + 1$.
:::

:::theoreme Petit théorème de Fermat
Si $p$ est un nombre premier qui ne divise pas $a$, alors $a^{p-1} \equiv 1\ [p]$.
:::

:::demonstration
1. On considère les $p - 1$ entiers $a, 2a, \dots, (p-1)a$. Aucun n'est divisible par $p$ (lemme d'Euclide).
2. Leurs restes sont tous différents : si $ia \equiv ja\ [p]$ avec $1 \le j \le i \le p - 1$, alors $p$ divise $(i - j)a$, donc $p$ divise $i - j$, donc $i = j$.
3. Ces restes sont donc $1, 2, \dots, p - 1$, dans un autre ordre.
4. On multiplie tout : $a^{p-1}(p-1)! \equiv (p-1)!\ [p]$.
5. $(p-1)!$ est premier avec $p$ : le théorème de Gauss permet de simplifier, et $a^{p-1} \equiv 1\ [p]$.
:::

:::theoreme Lemme chinois
Si $\text{pgcd}(m, n) = 1$, le système $x \equiv a\ [m]$, $x \equiv b\ [n]$ a des solutions. Elles forment une seule classe modulo $mn$. Si $mu + nv = 1$, l'entier $x_0 = bmu + anv$ convient.
:::

:::exemple $x \equiv 2\ [3]$ et $x \equiv 3\ [5]$
On a $3 \times 2 + 5 \times (-1) = 1$. Donc $x_0 = 3 \times 3 \times 2 + 2 \times 5 \times (-1) = 8$. Les solutions sont les entiers $x \equiv 8\ [15]$. Contrôle : $8 = 2 \times 3 + 2 = 5 + 3$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Résoudre une équation du second degré à coefficients complexes',
        example: r`Résoudre dans $\mathbb{C}$ l'équation $z^2 - (3 + 2i)z + 5 + i = 0$.`,
        steps: [
          r`**Discriminant.** $\Delta = (3 + 2i)^2 - 4(5 + i) = (5 + 12i) - (20 + 4i) = -15 + 8i$.`,
          r`**Racine carrée de $\Delta$.** On cherche $\delta = x + iy$ avec $\delta^2 = \Delta$. On compare les parties réelles, les modules et les parties imaginaires : $x^2 - y^2 = -15$, $x^2 + y^2 = \sqrt{225 + 64} = 17$ et $2xy = 8$.`,
          r`**Résolution.** En ajoutant et en retranchant : $x^2 = 1$ et $y^2 = 16$. Comme $xy > 0$, $\delta = 1 + 4i$ convient.`,
          r`**Solutions.** $z_1 = \dfrac{3 + 2i + 1 + 4i}{2} = 2 + 3i$ et $z_2 = \dfrac{3 + 2i - 1 - 4i}{2} = 1 - i$.`,
          r`**Contrôle.** $z_1 + z_2 = 3 + 2i$ et $z_1z_2 = 2 - 2i + 3i + 3 = 5 + i$.`
        ]
      },
      {
        title: 'Méthode : Calculer les racines n-ièmes d\'un complexe',
        example: r`Résoudre $z^3 = 8i$ dans $\mathbb{C}$.`,
        steps: [
          r`**Forme exponentielle.** $8i = 8e^{i\pi/2}$.`,
          r`**Module des solutions.** $\sqrt[3]{8} = 2$.`,
          r`**Arguments des solutions.** On divise par $3$, sans oublier $2k\pi$ : $\dfrac{\pi/2 + 2k\pi}{3} = \dfrac{\pi}{6} + \dfrac{2k\pi}{3}$, pour $k = 0, 1, 2$.`,
          r`**Solutions.** $2e^{i\pi/6} = \sqrt{3} + i$, $\ 2e^{5i\pi/6} = -\sqrt{3} + i$ et $2e^{3i\pi/2} = -2i$.`,
          r`**Contrôle.** Il y a bien $3$ solutions, de somme nulle. De plus, $(-2i)^3 = -8i^3 = 8i$.`
        ]
      },
      {
        title: 'Méthode : Linéariser une puissance de cosinus ou de sinus',
        example: r`Linéariser $\sin^4\theta$.`,
        steps: [
          r`**Formule d'Euler.** $\sin^4\theta = \left(\dfrac{e^{i\theta} - e^{-i\theta}}{2i}\right)^4$, et $(2i)^4 = 16$.`,
          r`**Binôme.** Le numérateur vaut $e^{4i\theta} - 4e^{2i\theta} + 6 - 4e^{-2i\theta} + e^{-4i\theta}$.`,
          r`**Regrouper les termes conjugués.** $\sin^4\theta = \dfrac{2\cos(4\theta) - 8\cos(2\theta) + 6}{16}$.`,
          r`**Conclusion.** $\sin^4\theta = \dfrac{\cos(4\theta) - 4\cos(2\theta) + 3}{8}$.`,
          r`**Contrôle.** Pour $\theta = \frac{\pi}{2}$ : $\dfrac{1 + 4 + 3}{8} = 1$.`
        ]
      },
      {
        title: 'Méthode : Factoriser un polynôme réel',
        example: r`Factoriser $P = X^4 - X^3 - X^2 - X - 2$ dans $\mathbb{R}[X]$, puis dans $\mathbb{C}[X]$.`,
        steps: [
          r`**Chercher une racine évidente** parmi $0$, $\pm 1$, $\pm 2$. $P(-1) = 1 + 1 - 1 + 1 - 2 = 0$ et $P(2) = 16 - 8 - 4 - 2 - 2 = 0$.`,
          r`**Diviser.** $(X + 1)(X - 2) = X^2 - X - 2$ divise $P$. La division donne $P = (X^2 - X - 2)(X^2 + 1)$.`,
          r`**Étudier le facteur restant.** $X^2 + 1$ a un discriminant $-4 < 0$ : il est irréductible dans $\mathbb{R}[X]$.`,
          r`**Conclusion.** Dans $\mathbb{R}[X]$ : $P = (X + 1)(X - 2)(X^2 + 1)$. Dans $\mathbb{C}[X]$ : $P = (X + 1)(X - 2)(X - i)(X + i)$.`,
          r`**Contrôle.** La somme des racines est $-1 + 2 + i - i = 1$, l'opposé du coefficient de $X^3$.`
        ]
      },
      {
        title: 'Méthode : Décomposer une fraction rationnelle en éléments simples',
        example: r`Décomposer dans $\mathbb{R}(X)$ la fraction $F = \dfrac{X^3 + 2}{X(X - 1)(X + 1)}$.`,
        steps: [
          r`**Partie entière.** Les degrés sont égaux, et $X^3 + 2 = 1 \times (X^3 - X) + (X + 2)$. Donc $E = 1$.`,
          r`**Forme.** Les pôles $0$, $1$ et $-1$ sont simples : $F = 1 + \dfrac{a}{X} + \dfrac{b}{X - 1} + \dfrac{c}{X + 1}$.`,
          r`**Coefficients.** On multiplie par chaque facteur et on évalue : $a = \dfrac{2}{(-1)(1)} = -2$, $\ b = \dfrac{1 + 2}{1 \times 2} = \dfrac{3}{2}$, $\ c = \dfrac{-1 + 2}{(-1)(-2)} = \dfrac{1}{2}$.`,
          r`**Conclusion.** $F = 1 - \dfrac{2}{X} + \dfrac{3}{2(X - 1)} + \dfrac{1}{2(X + 1)}$.`,
          r`**Contrôle.** $x\big(F(x) - 1\big) \to 0$ en $+\infty$, et on a bien $a + b + c = -2 + \frac{3}{2} + \frac{1}{2} = 0$.`
        ]
      },
      {
        title: 'Méthode : Résoudre ax + by = c dans les entiers',
        example: r`Trouver tous les couples d'entiers $(x, y)$ tels que $84x + 60y = 36$.`,
        steps: [
          r`**PGCD.** L'algorithme d'Euclide donne $\text{pgcd}(84, 60) = 12$. Il divise $36$, donc il y a des solutions. S'il ne divisait pas $c$, il n'y en aurait aucune.`,
          r`**Simplifier.** On divise par $12$ : $7x + 5y = 3$, avec $7$ et $5$ premiers entre eux.`,
          r`**Une solution particulière.** En remontant les calculs, $7 \times (-2) + 5 \times 3 = 1$. On multiplie par $3$ : $(x_0, y_0) = (-6, 9)$.`,
          r`**Toutes les solutions.** On soustrait : $7(x + 6) = 5(9 - y)$. Par le théorème de Gauss, $5$ divise $x + 6$, donc $x = -6 + 5k$, puis $y = 9 - 7k$.`,
          r`**Conclusion et contrôle.** Les solutions sont les couples $(-6 + 5k,\ 9 - 7k)$, $k \in \mathbb{Z}$. Pour $k = 1$ : $84 \times (-1) + 60 \times 2 = 36$.`
        ]
      }
    ],
    traps: [
      r`Oublier la partie entière quand $\deg N \ge \deg D$, ou lire les pôles avant d'avoir simplifié la fraction.`,
      r`Pour un pôle d'ordre $m$, il faut les $m$ termes $\frac{\lambda_1}{X - a}, \dots, \frac{\lambda_m}{(X - a)^m}$, pas seulement le dernier.`,
      r`$\sqrt{ab} = \sqrt{a}\sqrt{b}$ est réservé aux réels positifs. Sinon, on « démontre » que $1 = \sqrt{(-1)(-1)} = i \times i = -1$.`,
      r`Un polynôme réel sans racine réelle n'est pas forcément irréductible dans $\mathbb{R}[X]$ : $X^4 + 1$ se factorise.`,
      r`Dans $z^n = a$, oublier $2k\pi$ avant de diviser l'argument par $n$ : on ne trouve alors qu'une solution sur $n$.`,
      r`Une congruence ne se simplifie pas toujours : $2 \times 3 \equiv 2 \times 0\ [6]$, mais $3 \not\equiv 0\ [6]$. Il faut que le facteur soit premier avec $n$.`
    ],
    recap: [
      r`$z = re^{i\theta}$ avec $r = |z|$. Un produit multiplie les modules et ajoute les arguments.`,
      r`$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$.`,
      r`$z^n = 1$ a $n$ solutions : $e^{2ik\pi/n}$, sommets d'un polygone régulier.`,
      r`$A = BQ + R$ avec $\deg R < \deg B$. $P(a) = 0$ si et seulement si $X - a$ divise $P$.`,
      r`Multiplicité $m$ : $P(a) = \dots = P^{(m-1)}(a) = 0$ et $P^{(m)}(a) \neq 0$.`,
      r`Tout polynôme est scindé dans $\mathbb{C}[X]$. Dans $\mathbb{R}[X]$, il reste des facteurs de degré $2$ avec $\Delta < 0$.`,
      r`Éléments simples : partie entière, puis pôles, puis facteurs irréductibles de degré $2$.`,
      r`Bézout : $\text{pgcd}(a, b) = 1$ si et seulement s'il existe $u, v$ tels que $au + bv = 1$.`,
      r`Fermat : $a^{p-1} \equiv 1\ [p]$ si $p$ est premier et ne divise pas $a$.`
    ],
    flashcards: [
      { q: r`Quelles sont les racines $n$-ièmes de l'unité ?`, a: r`$\omega_k = e^{2ik\pi/n}$ pour $k \in \{0, 1, \dots, n-1\}$ ; leur somme est nulle si $n \ge 2$.` },
      { q: r`Énoncer le théorème de la division euclidienne dans $\mathbb{K}[X]$.`, a: r`Pour $B \neq 0$, il existe un unique couple $(Q, R)$ tel que $A = BQ + R$ et $\deg R < \deg B$.` },
      { q: r`Énoncer le théorème de Gauss pour les polynômes.`, a: r`Si $A$ divise $BC$ et si $A$ est premier avec $B$, alors $A$ divise $C$.` },
      { q: r`Caractériser une racine de multiplicité $m$ à l'aide des dérivées.`, a: r`$P(a) = P'(a) = \dots = P^{(m-1)}(a) = 0$ et $P^{(m)}(a) \neq 0$.` },
      { q: r`Que dit le théorème de d'Alembert-Gauss ?`, a: r`Tout polynôme non constant de $\mathbb{C}[X]$ a une racine complexe ; il est donc scindé sur $\mathbb{C}$.` },
      { q: r`Quel est le coefficient associé à un pôle simple $a$ de $F = N/D$ ?`, a: r`$\frac{N(a)}{D'(a)}$, c'est-à-dire la valeur en $a$ de $(X - a)F$.` },
      { q: r`Quels sont les polynômes irréductibles de $\mathbb{R}[X]$ ?`, a: r`Ceux de degré $1$ et ceux de degré $2$ à discriminant strictement négatif.` },
      { q: r`Somme et produit des racines de $a_nX^n + \dots + a_0$ ?`, a: r`Somme : $-\frac{a_{n-1}}{a_n}$. Produit : $(-1)^n\frac{a_0}{a_n}$.` },
      { q: r`Quand un entier $a$ a-t-il un inverse modulo $n$ ?`, a: r`Si et seulement si $\text{pgcd}(a, n) = 1$. L'inverse est le $u$ d'une relation $au + nv = 1$.` }
    ]
  };
})();
