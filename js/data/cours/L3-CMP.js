/**
 * Cours L3-CMP : compacité et connexité. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-CMP'] = {
    title: r`L3-CMP : Compacité, Connexité et Théorème de Heine`,
    domain: 'Topologie',
    intro: r`Une fonction continue sur un segment $[a ; b]$ est bornée, atteint son maximum et prend toutes les valeurs intermédiaires. Quelles propriétés du segment expliquent ces résultats ?

**Il y en a deux.** La **compacité** : de toute suite, on peut extraire une suite qui converge. Elle donne les maximums et la continuité uniforme. La **connexité** : l'ensemble est d'un seul morceau. Elle donne les valeurs intermédiaires.`,
    prerequis: [
      { id: 'L3-MET', pour: 'ouverts, fermés, adhérence, suites extraites, espaces complets' },
      { id: 'L1-SUI', pour: 'théorème de Bolzano-Weierstrass dans $\\mathbb{R}$' },
      { id: 'L1-CNT', pour: 'théorème des valeurs intermédiaires' }
    ],
    objectives: [
      r`Connaître les deux définitions équivalentes de la compacité.`,
      r`Reconnaître les compacts de $\mathbb{R}^n$ et savoir pourquoi le critère est faux en dimension infinie.`,
      r`Démontrer que l'image continue d'un compact est compacte, et en déduire l'existence d'un maximum.`,
      r`Démontrer et utiliser le théorème de Heine.`,
      r`Démontrer l'équivalence des normes en dimension finie.`,
      r`Montrer qu'une partie est connexe, ou connexe par arcs.`,
      r`Déterminer des composantes connexes et s'en servir pour distinguer deux espaces.`
    ],
    keyPoints: [
      {
        title: r`1. Qu'est-ce qu'un espace compact ?`,
        content: r`:::idee
Dans un espace compact, une suite ne peut pas « s'échapper » : elle s'accumule quelque part, et ce quelque part est dans l'espace.
:::

:::definition Compacité par les suites (Bolzano-Weierstrass)
Un espace métrique $K$ est **compact** si toute suite d'éléments de $K$ a une suite extraite qui converge **dans $K$**.
:::

:::exemple
• $[a ; b]$ est compact : c'est le théorème de Bolzano-Weierstrass dans $\mathbb{R}$.
• $\mathbb{R}$ n'est pas compact : la suite $(n)$ n'a aucune suite extraite convergente.
• $]0 ; 1]$ n'est pas compact : toutes les suites extraites de $\left(\frac{1}{n}\right)$ tendent vers $0$, qui n'est pas dans $]0 ; 1]$.
:::

Il existe une autre façon de définir la compacité, avec des ouverts.

:::theoreme Compacité par les recouvrements (Borel-Lebesgue)
Un espace métrique $K$ est compact si et seulement si, de tout recouvrement de $K$ par des ouverts, on peut extraire un recouvrement **fini**.
:::

:::contre-exemple
Les ouverts $\left]\frac{1}{n} ; 1\right]$ de $]0 ; 1]$, pour $n \ge 2$, recouvrent $]0 ; 1]$. Un nombre fini d'entre eux ne recouvre que $\left]\frac{1}{N} ; 1\right]$, où $N$ est le plus grand des indices choisis.
:::

:::demonstration Des recouvrements aux suites
1. Soit $(x_n)$ une suite de $K$ sans valeur d'adhérence. Chaque $x \in K$ est alors le centre d'une boule $B_x$ qui ne contient $x_n$ que pour un nombre fini d'indices $n$.
2. Les boules $B_x$ recouvrent $K$. On en garde un nombre fini qui recouvrent encore $K$.
3. Il n'y aurait alors qu'un nombre fini d'indices $n$ au total : c'est absurde.
:::

:::demonstration Des suites aux recouvrements
Soit $(U_i)$ un recouvrement ouvert de $K$.
1. **Un rayon commun.** Montrons qu'il existe $\rho > 0$ tel que toute boule $B(x, \rho)$ soit contenue dans l'un des $U_i$.
2. Sinon, pour chaque $n \ge 1$, il existe $x_n$ tel que $B\left(x_n, \frac{1}{n}\right)$ ne soit contenue dans aucun $U_i$. On extrait une suite qui converge vers $x \in K$. Un des $U_i$ contient une boule $B(x, r)$. Pour $n$ grand dans la suite extraite, $B\left(x_n, \frac{1}{n}\right) \subset B(x, r) \subset U_i$ : contradiction.
3. **Un nombre fini de boules.** Montrons que $K$ est recouvert par un nombre fini de boules de rayon $\rho$. Sinon, on choisit $x_0$, puis chaque $x_n$ hors des boules de rayon $\rho$ centrées aux points précédents.
4. On a alors $d(x_p, x_q) \ge \rho$ pour $p \neq q$ : aucune suite extraite n'est de Cauchy, ce qui est une contradiction.
5. **Conclusion.** Chacune de ces boules est dans un $U_i$. Un nombre fini de $U_i$ recouvre donc $K$.
:::

:::question Un ensemble fini est-il compact ?
Oui. Une suite à valeurs dans un ensemble fini prend au moins une valeur une infinité de fois. On extrait la suite constante égale à cette valeur.
:::`
      },
      {
        title: r`2. Premières propriétés des compacts`,
        content: r`:::propriete Compact, donc fermé et borné
Une partie compacte d'un espace métrique est **fermée** et **bornée**. De plus, elle est complète.
:::

:::demonstration
1. **Fermée.** Soit $x_n \in K$ avec $x_n \to \ell$. Une suite extraite converge dans $K$. Sa limite est $\ell$, donc $\ell \in K$.
2. **Bornée.** Sinon, on fixe $a \in K$ et on choisit $x_n \in K$ avec $d(a, x_n) \ge n$. Aucune suite extraite n'est bornée, donc aucune ne converge.
3. **Complète.** Une suite de Cauchy de $K$ a une valeur d'adhérence dans $K$, donc elle converge vers elle.
:::

:::propriete Fabriquer de nouveaux compacts
• Une partie **fermée** d'un compact est compacte.
• Un **produit** fini de compacts est compact.
• Une réunion **finie** de compacts est compacte.
:::

:::demonstration
1. **Fermé dans un compact.** Une suite de $F \subset K$ a une suite extraite qui converge dans $K$. Comme $F$ est fermé, la limite est dans $F$.
2. **Produit.** Soit $(x_n, y_n)$ une suite de $K \times L$. On extrait une première fois pour que $(x_n)$ converge, puis une seconde fois, dans la suite obtenue, pour que $(y_n)$ converge aussi.
3. **Réunion finie.** L'un des compacts contient une infinité de termes de la suite : on extrait dans celui-là.
:::

:::exemple
$A = \{0\} \cup \left\{\frac{1}{n} \mid n \ge 1\right\}$ est compact : c'est une partie fermée du compact $[0 ; 1]$. Si on retire $0$, ce n'est plus vrai.
:::

:::propriete Un critère de convergence
Dans un espace compact, une suite qui a une **unique** valeur d'adhérence $\ell$ converge vers $\ell$.
:::

:::demonstration
1. Si $(x_n)$ ne converge pas vers $\ell$, il existe $\varepsilon > 0$ et une suite extraite dont tous les termes sont à distance au moins $\varepsilon$ de $\ell$.
2. Par compacité, on en extrait une suite qui converge vers un $\ell'$, avec $d(\ell', \ell) \ge \varepsilon$.
3. $\ell'$ est une seconde valeur d'adhérence : contradiction.
:::

:::question La propriété précédente est-elle vraie dans $\mathbb{R}$ ?
Non, car $\mathbb{R}$ n'est pas compact. La suite qui vaut $0$ si $n$ est pair et $n$ si $n$ est impair a pour unique valeur d'adhérence $0$, mais elle ne converge pas.
:::`
      },
      {
        title: r`3. Les compacts de $\mathbb{R}^n$`,
        content: r`En dimension finie, la compacité se reconnaît d'un coup d'œil.

:::theoreme Théorème de Heine-Borel
Une partie de $\mathbb{R}^n$ est compacte si et seulement si elle est **fermée et bornée**.
:::

:::demonstration
1. On sait déjà qu'un compact est fermé et borné.
2. Réciproquement, soit $A$ fermée et bornée. Elle est contenue dans un pavé $[-R ; R]^n$.
3. Ce pavé est un produit de segments, donc il est compact.
4. $A$ est une partie fermée d'un compact : elle est compacte.
:::

:::exemple
• La sphère $\{x \in \mathbb{R}^n \mid \|x\|_2 = 1\}$ est compacte.
• Le groupe orthogonal $\text{O}_n(\mathbb{R}) = \{A \mid {}^t\!A\,A = I_n\}$ est compact. Il est fermé, car $A \mapsto {}^t\!A\,A$ est continue. Il est borné, car les colonnes de $A$ sont de norme $1$.
:::

:::contre-exemple
• $\{(x ; y) \mid xy = 1\}$ est fermée, mais n'est pas bornée.
• $\text{GL}_n(\mathbb{R})$ n'est ni fermé ni borné dans $\mathcal{M}_n(\mathbb{R})$ : $\frac{1}{k}I_n \to 0$ quand $k \to +\infty$.
:::

:::attention Seulement en dimension finie
Dans $\ell^2$, soit $e_n$ la suite qui vaut $1$ au rang $n$ et $0$ ailleurs. Tous les $e_n$ sont dans la boule unité fermée. Mais $\|e_p - e_q\| = \sqrt{2}$ pour $p \neq q$ : aucune suite extraite n'est de Cauchy. La boule unité fermée de $\ell^2$ est fermée et bornée, et elle n'est **pas** compacte.
:::

:::question L'ensemble des $(x ; y)$ tels que $x^4 + y^4 = x^2 + y^2$ est-il compact ?
Oui. Il est fermé : c'est l'image réciproque de $\{0\}$ par une fonction continue. Il est borné : l'égalité s'écrit $\left(x^2 - \frac{1}{2}\right)^2 + \left(y^2 - \frac{1}{2}\right)^2 = \frac{1}{2}$, donc $x^2$ et $y^2$ sont inférieurs à $\frac{1}{2} + \frac{1}{\sqrt{2}} < 2$.
:::`
      },
      {
        title: r`4. Fonctions continues sur un compact`,
        content: r`:::theoreme Image d'un compact
Si $K$ est compact et si $f : K \to F$ est continue, alors $f(K)$ est compact.
:::

:::demonstration
1. Soit $(y_n)$ une suite de $f(K)$. On écrit $y_n = f(x_n)$ avec $x_n \in K$.
2. $K$ est compact : il existe une suite extraite $x_{\varphi(n)} \to x \in K$.
3. $f$ est continue en $x$ : $y_{\varphi(n)} = f(x_{\varphi(n)}) \to f(x)$, et $f(x) \in f(K)$.
4. Toute suite de $f(K)$ a donc une suite extraite qui converge dans $f(K)$.
:::

:::theoreme Bornes atteintes
Une fonction continue $f : K \to \mathbb{R}$ sur un compact **non vide** est bornée et atteint son minimum et son maximum.
:::

:::demonstration
1. $f(K)$ est un compact non vide de $\mathbb{R}$ : il est borné. Soit $m$ sa borne supérieure.
2. $m$ est limite d'une suite de $f(K)$. Comme $f(K)$ est fermé, $m \in f(K)$.
3. Il existe donc $b \in K$ tel que $f(b) = m$. On raisonne de même pour le minimum.
:::

:::contre-exemple La compacité est nécessaire
• Sur $]0 ; 1]$, $x \mapsto \frac{1}{x}$ est continue mais non majorée.
• Sur $]0 ; 1[$, $x \mapsto x$ est bornée mais n'a pas de maximum.
:::

:::corollaire Distance à un compact
Si $K$ est compact non vide, alors pour tout $x$ il existe $y \in K$ tel que $d(x, K) = d(x, y)$. On applique le théorème à la fonction continue $y \mapsto d(x, y)$ sur $K$.
:::

:::corollaire Bijections continues
Si $K$ est compact et si $f : K \to F$ est continue et **bijective**, alors $f^{-1}$ est continue.
:::

:::demonstration
Il suffit de montrer que l'image réciproque par $f^{-1}$ de tout fermé $C$ de $K$ est fermée. Cette image réciproque est $f(C)$. Or $C$ est fermé dans un compact, donc compact. Alors $f(C)$ est compact, donc fermé.
:::

:::question $f$ est continue sur un compact $K$ et $f(x) > 0$ pour tout $x \in K$. Existe-t-il $\alpha > 0$ tel que $f(x) \ge \alpha$ partout ?
Oui, si $K$ n'est pas vide : $\alpha$ est le minimum de $f$. Il est atteint en un point, donc il est strictement positif. Sur $\mathbb{R}$, c'est faux : $e^x > 0$, mais $e^x$ prend des valeurs aussi petites que l'on veut.
:::`
      },
      {
        title: r`5. Le théorème de Heine`,
        content: r`:::idee
Continuité : pour chaque point, il y a un $\delta$ qui convient. Continuité **uniforme** : le même $\delta$ convient pour tous les points à la fois.
:::

:::definition
$f : E \to F$ est **uniformément continue** si, pour tout $\varepsilon > 0$, il existe $\delta > 0$ tel que, pour tous $x, y \in E$ :
$$d(x, y) < \delta \implies d(f(x), f(y)) < \varepsilon.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 325 242" width="325" height="242" style="width:100%; max-width:325px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Parabole y = x². Deux intervalles de même largeur 0,3 en abscisse : de 0,4 à 0,7, les images varient de 0,33 ; de 2 à 2,3, elles varient de 1,29." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" ><defs><marker id="cmp-ax2" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="40" y1="215" x2="310" y2="215" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#cmp-ax2)"/><line x1="40" y1="215" x2="40" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#cmp-ax2)"/><polyline points="40,215 44,214.9 48,214.8 52,214.5 56,214.2 60,213.7 64,213.2 68,212.5 72,211.7 76,210.9 80,209.9 84,208.8 88,207.6 92,206.3 96,205 100,203.5 104,201.9 108,200.2 112,198.4 116,196.5 120,194.5 124,192.4 128,190.2 132,187.9 136,185.5 140,183 144,180.4 148,177.7 152,174.9 156,171.9 160,168.9 164,165.8 168,162.6 172,159.2 176,155.8 180,152.3 184,148.6 188,144.9 192,141.1 196,137.1 200,133.1 204,128.9 208,124.7 212,120.3 216,115.9 220,111.3 224,106.7 228,101.9 232,97 236,92.1 240,87 244,81.8 248,76.6 252,71.2 256,65.7 260,60.1 264,54.4 268,48.7 272,42.8 276,36.8 280,30.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><polyline points="80,215 80,209.9 40,209.9" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.3" stroke-dasharray="4 3"/><polyline points="110,215 110,199.3 40,199.3" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="80" y1="215" x2="110" y2="215" stroke="var(--fig-vert, #047857)" stroke-width="4.5"/><line x1="40" y1="209.9" x2="40" y2="199.3" stroke="var(--fig-vert, #047857)" stroke-width="4.5"/><polyline points="240,215 240,87 40,87" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="4 3"/><polyline points="270,215 270,45.7 40,45.7" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="240" y1="215" x2="270" y2="215" stroke="var(--fig-rouge, #dc2626)" stroke-width="4.5"/><line x1="40" y1="87" x2="40" y2="45.7" stroke="var(--fig-rouge, #dc2626)" stroke-width="4.5"/><text x="95" y="234" fill="var(--fig-vert, #047857)" text-anchor="middle">0,3</text><text x="255" y="234" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">0,3</text><text x="33" y="208.8" fill="var(--fig-vert, #047857)" text-anchor="end">0,33</text><text x="33" y="70.2" fill="var(--fig-rouge, #dc2626)" text-anchor="end">1,29</text></g></svg>

Pour $x \mapsto x^2$, un même écart en abscisse donne un écart de plus en plus grand en ordonnée quand on s'éloigne de $0$.

:::contre-exemple $x \mapsto x^2$ sur $\mathbb{R}$
Avec $x_n = n$ et $y_n = n + \frac{1}{n}$ : $y_n - x_n \to 0$, mais $y_n^2 - x_n^2 = 2 + \frac{1}{n^2} \to 2$. La fonction n'est pas uniformément continue sur $\mathbb{R}$.
:::

Sur un compact, ce phénomène ne peut pas se produire.

:::theoreme Théorème de Heine
Si $K$ est compact et si $f : K \to F$ est continue, alors $f$ est **uniformément continue**.
:::

:::demonstration
1. **Par l'absurde.** Si c'est faux, il existe $\varepsilon > 0$ pour lequel aucun $\delta$ ne convient. En prenant $\delta = \frac{1}{n + 1}$, on obtient $x_n, y_n \in K$ avec
$$\begin{aligned}&d(x_n, y_n) < \frac{1}{n + 1} \\ &\text{et } d(f(x_n), f(y_n)) \ge \varepsilon.\end{aligned}$$
2. **Extraire.** $K$ est compact : $x_{\varphi(n)} \to x \in K$.
3. **La seconde suite suit.** $d(y_{\varphi(n)}, x) \le d(y_{\varphi(n)}, x_{\varphi(n)}) + d(x_{\varphi(n)}, x) \to 0$, donc $y_{\varphi(n)} \to x$.
4. **Contradiction.** $f$ est continue en $x$ : $f(x_{\varphi(n)})$ et $f(y_{\varphi(n)})$ tendent vers $f(x)$. Leur distance tend vers $0$, alors qu'elle est toujours au moins $\varepsilon$.
:::

:::exemple
$x \mapsto x^2$ est uniformément continue sur $[0 ; 10]$. De même, $x \mapsto \sqrt{x}$ l'est sur $[0 ; 1]$, alors qu'elle n'y est pas lipschitzienne : sa dérivée n'est pas bornée près de $0$.
:::

:::question Le théorème de Heine sert à construire l'intégrale. Pourquoi ?
Il donne un même $\delta$ sur tout le segment $[a ; b]$. Si on découpe le segment en intervalles de longueur inférieure à $\delta$, $f$ varie de moins de $\varepsilon$ sur chacun. On approche donc $f$ à $\varepsilon$ près par une fonction en escalier.
:::`
      },
      {
        title: r`6. Conséquences : normes en dimension finie`,
        content: r`:::theoreme Équivalence des normes
Sur un $\mathbb{K}$-espace vectoriel $E$ de dimension finie $n$, toutes les normes sont équivalentes.
:::

:::demonstration
On fixe une base $(e_1, \dots, e_n)$ et on pose $\|x\|_\infty = \max |x_i|$ pour $x = \sum x_ie_i$. Il suffit de comparer toute norme $N$ à celle-ci.
1. **Majoration.** $N(x) \le \sum |x_i|\,N(e_i) \le \beta\|x\|_\infty$ avec $\beta = \sum N(e_i)$.
2. **$N$ est continue** pour $\|\cdot\|_\infty$, car $|N(x) - N(y)| \le N(x - y) \le \beta\|x - y\|_\infty$.
3. **Un compact.** La sphère $S = \{x \mid \|x\|_\infty = 1\}$ correspond à une partie fermée et bornée de $\mathbb{K}^n$, donc de $\mathbb{R}^n$ ou de $\mathbb{R}^{2n}$ : elle est compacte.
4. **Un minimum.** $N$ atteint son minimum $\alpha$ sur $S$ en un point $x_0 \neq 0$. Donc $\alpha = N(x_0) > 0$.
5. **Minoration.** Pour $x \neq 0$, $\dfrac{x}{\|x\|_\infty} \in S$, donc $N(x) \ge \alpha\|x\|_\infty$.
6. **Conclusion.** $\alpha\|x\|_\infty \le N(x) \le \beta\|x\|_\infty$ pour tout $x$.
:::

:::corollaire
Dans tout espace normé de dimension finie, les compacts sont les parties fermées et bornées. Un tel espace est complet, et tout sous-espace de dimension finie d'un espace normé est fermé.
:::

La dimension finie sert à l'étape 3. En dimension infinie, la sphère n'est jamais compacte.

:::theoreme Théorème de Riesz
Un espace vectoriel normé est de dimension finie si et seulement si sa boule unité fermée est compacte.
:::

:::demonstration
1. En dimension finie, la boule unité fermée est fermée et bornée, donc compacte.
2. Supposons $E$ de dimension infinie. Nous allons construire des vecteurs $x_n$ de norme $1$, deux à deux à distance au moins $\frac{1}{2}$.
3. Si $x_0, \dots, x_{n-1}$ sont construits, soit $F$ le sous-espace qu'ils engendrent, et $z \notin F$. $F$ est fermé, car il est de dimension finie. Donc $\delta = d(z, F) > 0$.
4. On choisit $y_0 \in F$ avec $\|z - y_0\| \le 2\delta$, et on pose $x_n = \dfrac{z - y_0}{\|z - y_0\|}$.
5. Pour $y \in F$, $y_0 + \|z - y_0\|\,y$ est dans $F$. Donc
$$\begin{aligned}\|x_n - y\| &= \frac{\big\|z - (y_0 + \|z - y_0\|\,y)\big\|}{\|z - y_0\|} \\ &\ge \frac{\delta}{2\delta} = \frac{1}{2}.\end{aligned}$$
6. La suite $(x_n)$ n'a pas de suite extraite de Cauchy : la boule unité fermée n'est pas compacte.
:::

:::exemple
Dans $\mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, la boule unité fermée n'est pas compacte. La suite $f_n(x) = x^n$ n'y a aucune suite extraite convergente : voir la première méthode.
:::

:::question $N(P) = \sup_{[0 ; 1]} |P|$ et $N'(P) = |P(0)| + |P(1)| + |P(2)|$ sont-elles équivalentes sur $\mathbb{R}_2[X]$ ?
Oui, à condition que ce soient des normes, car $\mathbb{R}_2[X]$ est de dimension $3$. $N'$ en est une : un polynôme de degré au plus $2$ qui a trois racines est nul. Sur $\mathbb{R}_3[X]$, $N'$ n'est plus une norme : elle s'annule en $X(X - 1)(X - 2)$.
:::`
      },
      {
        title: r`7. Espaces connexes`,
        content: r`:::idee
Un espace est connexe s'il est d'un seul morceau : on ne peut pas le couper en deux parties « bien séparées ».
:::

:::definition Connexité
Un espace métrique $E$ est **connexe** s'il n'est pas la réunion de deux ouverts disjoints non vides.
:::

:::propriete Deux reformulations
Les affirmations suivantes sont équivalentes :
1. $E$ est connexe ;
2. les seules parties de $E$ à la fois ouvertes et fermées sont $\varnothing$ et $E$ ;
3. toute fonction continue $E \to \{0, 1\}$ est constante.
:::

La troisième est la plus pratique dans les démonstrations. Si $E = U \cup V$ est une coupure en deux ouverts, la fonction qui vaut $0$ sur $U$ et $1$ sur $V$ est continue et non constante.

:::theoreme Connexes de $\mathbb{R}$
Les parties connexes de $\mathbb{R}$ sont exactement les **intervalles**.
:::

:::demonstration
1. **Un intervalle $I$ est connexe.** Soit $f : I \to \{0, 1\}$ continue. Si elle prenait les valeurs $0$ et $1$, elle prendrait la valeur $\frac{1}{2}$, par le théorème des valeurs intermédiaires. C'est impossible, donc $f$ est constante.
2. **Une partie $A$ qui n'est pas un intervalle n'est pas connexe.** Il existe $a < c < b$ avec $a, b \in A$ et $c \notin A$. Alors $A$ est la réunion de $A \cap {]-\infty ; c[}$ et de $A \cap {]c ; +\infty[}$, deux ouverts de $A$, disjoints et non vides.
:::

:::theoreme Image d'un connexe
Si $E$ est connexe et si $f : E \to F$ est continue, alors $f(E)$ est connexe.
:::

:::demonstration
Soit $g : f(E) \to \{0, 1\}$ continue. Alors $g \circ f : E \to \{0, 1\}$ est continue, donc constante. Donc $g$ est constante sur $f(E)$.
:::

:::corollaire Valeurs intermédiaires
Si $E$ est connexe et si $f : E \to \mathbb{R}$ est continue, alors $f(E)$ est un **intervalle**.
:::

:::exemple Une matrice inversible peut-elle changer le signe du déterminant ?
$\det$ est continu sur $\text{GL}_n(\mathbb{R})$ et prend des valeurs positives et négatives, mais jamais $0$. Son image $\mathbb{R}^*$ n'est pas un intervalle. Donc $\text{GL}_n(\mathbb{R})$ n'est pas connexe.
:::

:::propriete Réunion
Une réunion de parties connexes qui ont toutes un point commun est connexe.
:::

:::demonstration
Une fonction continue à valeurs dans $\{0, 1\}$ est constante sur chaque partie. Elle y prend la même valeur qu'au point commun. Elle est donc constante sur la réunion.
:::

:::question Une réunion de deux connexes est-elle toujours connexe ?
Non : $[0 ; 1] \cup [2 ; 3]$ n'est pas un intervalle. Une intersection de deux connexes peut aussi ne pas être connexe : dans le plan, une droite et un cercle sécants ont deux points communs.
:::`
      },
      {
        title: r`8. Connexité par arcs`,
        content: r`:::definition
$E$ est **connexe par arcs** si, pour tous $x, y \in E$, il existe un chemin continu $\gamma : [0 ; 1] \to E$ tel que $\gamma(0) = x$ et $\gamma(1) = y$.
:::

:::exemple
• Toute partie **convexe** d'un espace normé : le chemin $\gamma(t) = (1 - t)x + ty$ convient.
• Toute partie **étoilée** : on passe par le centre.
• $\mathbb{R}^2 \setminus \{0\}$ : on contourne l'origine si besoin.
:::

:::theoreme
Connexe par arcs $\implies$ connexe.
:::

:::demonstration
Soit $f : E \to \{0, 1\}$ continue, $x, y \in E$ et $\gamma$ un chemin de $x$ à $y$. La fonction $f \circ \gamma$ est continue sur $[0 ; 1]$, qui est connexe. Elle est donc constante, et $f(x) = f(y)$.
:::

La réciproque est fausse en général, mais elle est vraie dans un cas fréquent.

:::theoreme Ouverts d'un espace normé
Un **ouvert** connexe d'un espace normé est connexe par arcs.
:::

:::demonstration
1. Soit $U$ un ouvert connexe non vide, $x \in U$ et $A$ l'ensemble des points de $U$ que l'on peut joindre à $x$ dans $U$. $A$ contient $x$.
2. **$A$ est ouvert.** Si $a \in A$, une boule $B(a, \rho) \subset U$ existe. On joint $x$ à $a$, puis $a$ à tout point de la boule par un segment.
3. **$A$ est fermé dans $U$.** Si $b \in U \setminus A$, une boule $B(b, \rho) \subset U$ ne rencontre pas $A$ : sinon, on pourrait joindre $x$ à $b$.
4. $U$ est connexe et $A$ est non vide, ouvert et fermé dans $U$. Donc $A = U$.
:::

:::contre-exemple Connexe, mais pas connexe par arcs
Soit $G$ le graphe de $x \mapsto \sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$. Son adhérence est $\overline{G} = G \cup (\{0\} \times [-1 ; 1])$.
:::

<svg class="geo-svg-figure" viewBox="0 0 365 205" width="365" height="205" style="width:100%; max-width:365px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Graphe de la fonction x ↦ sin(1/x) pour x entre 0 et 1 : la courbe oscille de plus en plus vite entre −1 et 1 quand x s’approche de 0. L’adhérence du graphe ajoute le segment vertical d’abscisse 0 compris entre −1 et 1." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><defs><marker id="cmp-ax" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="40" y1="95" x2="352" y2="95" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#cmp-ax)"/><line x1="40" y1="190" x2="40" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#cmp-ax)"/><polyline points="330,36.1 308.5,33.3 290,30.8 273.9,28.8 259.7,27.2 247.1,26 235.9,25.3 225.9,25 216.8,25.2 208.6,25.8 201.1,26.8 194.3,28.3 188,30.2 182.2,32.6 176.8,35.3 171.8,38.4 167.2,41.9 162.9,45.7 158.9,49.8 155.1,54.2 151.5,58.9 148.2,63.8 145.1,68.9 142.1,74.2 139.3,79.6 136.7,85.1 134.2,90.7 131.8,96.3 129.5,101.9 127.3,107.4 125.3,112.9 123.3,118.2 121.5,123.4 119.7,128.5 118,133.3 116.3,137.8 114.7,142.1 113.2,146.1 111.8,149.8 110.4,153.1 109,156 107.8,158.6 106.5,160.7 105.3,162.4 104.2,163.7 103,164.6 102,165 100.9,164.9 99.9,164.4 98.9,163.5 98,162.1 97.1,160.3 96.2,158.1 95.3,155.5 94.5,152.5 93.7,149.1 92.9,145.4 92.2,141.3 91.4,137 90.7,132.4 90,127.5 89.3,122.5 88.7,117.2 88,111.9 87.4,106.4 86.8,100.8 86.2,95.2 85.6,89.6 85,84.1 84.5,78.6 83.9,73.2 83.4,67.9 82.9,62.9 82.4,58 81.9,53.4 81.4,49 81,44.9 80.5,41.2 80.1,37.8 79.6,34.7 79.2,32.1 78.8,29.8 78.4,28 78,26.6 77.6,25.6 77.2,25.1 76.8,25 76.4,25.4 76.1,26.2 75.4,29.1 74.7,33.8 74,40 73.4,47.6 72.8,56.4 72.2,66.2 71.7,76.7 71.1,87.7 70.6,98.9 70.1,109.9 69.6,120.7 69.1,130.7 68.7,139.8 68.2,147.8 67.8,154.5 67.4,159.6 67,163.1 66.6,164.8 66.2,164.8 65.8,162.9 65.4,159.4 65.1,154.1 64.7,147.4 64.4,139.4 64.1,130.2 63.8,120.1 63.5,109.3 63.2,98.2 62.9,87.1 62.6,76.1 62.3,65.6 62,55.8 61.8,47.1 61.5,39.6 61.3,33.5 61,28.9 60.8,26.1 60.5,25 60.3,25.7 60.1,28.2 59.9,32.4 59.6,38.1 59.4,45.4 59.2,53.9 59,63.4 58.8,73.8 58.6,84.7 58.4,95.8 58.3,107 58.1,117.8 57.9,128.1 57.7,137.5 57.6,145.8 57.4,152.8 57.2,158.4 57.1,162.3 56.9,164.5 56.7,164.9 56.6,163.6 56.4,160.5 56.3,155.7 56.1,149.4 56,141.7 55.9,132.7 55.7,122.9 55.6,112.3 55.5,101.3 55.3,90.1 55.2,79 55.1,68.4 54.9,58.4 54.8,49.3 54.7,41.5 54.6,35 54.5,30 54.4,26.7 54.2,25.1 54.1,25.3 54,27.3 53.9,31.1 53.8,36.4 53.7,43.3 53.6,51.5 53.5,60.8 53.4,70.9 53.3,81.7 53.2,92.8 53.1,104 53,114.9 52.9,125.4 52.8,135 52.7,143.7 52.7,151.1 52.6,157 52.5,161.4 52.4,164.1 52.3,165 52.2,164.1 52.1,161.5 52.1,157.2 52,151.2 51.9,143.9 51.8,135.3 51.8,125.6 51.7,115.2 51.6,104.3 51.5,93.1 51.5,82 51.4,71.2 51.3,61 51.2,51.7 51.2,43.5 51.1,36.6 51,31.2 51,27.4 50.9,25.4 50.8,25.1 50.8,26.6 50.7,29.9 50.6,34.8 50.6,41.3 50.5,49.1 50.5,58.2 50.4,68.1 50.3,78.7 50.3,89.8 50.2,101 50.2,112 50.1,122.6 50.1,132.5 50,141.5 49.9,149.2 49.9,155.6 49.8,160.4 49.8,163.5 49.7,164.9 49.7,164.5 49.6,162.4 49.6,158.5 49.5,153 49.5,146 49.4,137.7 49.4,128.3 49.3,118.1 49.3,107.3 49.2,96.1 49.2,84.9 49.1,74 49.1,63.7 49.1,54.1 49,45.6 49,38.3 48.9,32.5 48.9,28.3 48.8,25.8 48.8,25 48.7,26 48.7,28.9 48.7,33.3 48.6,39.4 48.6,46.9 48.5,55.6 48.5,65.3 48.5,75.8 48.4,86.8 48.4,98 48.3,109.1 48.3,119.8 48.3,129.9 48.2,139.2 48.2,147.2 48.2,154 48.1,159.2 48.1,162.9 48,164.7 48,164.8 48,163.1 47.9,159.7 47.9,154.6 47.9,148 47.8,140 47.8,130.9 47.8,120.9 47.7,110.2 47.7,99.1 47.7,87.9 47.6,76.9 47.6,66.4 47.6,56.6 47.5,47.8 47.5,40.1 47.5,33.9 47.5,29.2 47.4,26.3 47.4,25 47.4,25.6 47.3,27.9 47.3,32 47.3,37.6 47.2,44.8 47.2,53.2 47.2,62.6 47.2,72.9 47.1,83.8 47.1,95 47.1,106.1 47,117 47,127.3 47,136.8 47,145.2 46.9,152.3 46.9,158 46.9,162 46.9,164.4 46.8,165 46.8,163.8 46.8,160.8 46.8,156.1 46.7,149.9 46.7,142.3 46.7,133.5 46.7,123.7 46.6,113.2 46.6,102.1 46.6,91 46.6,79.9 46.5,69.2 46.5,59.1 46.5,50 46.5,42.1 46.4,35.4 46.4,30.3 46.4,26.9 46.4,25.2 46.4,25.3 46.3,27.1 46.3,30.7 46.3,36 46.3,42.7 46.2,50.8 46.2,60 46.2,70.1 46.2,80.8 46.2,91.9 46.1,103.1 46.1,114.1 46.1,124.6 46.1,134.3 46.1,143 46,150.5 46,156.6 46,161.1 46,163.9 46,165 45.9,164.3 45.9,161.8 45.9,157.6 45.9,151.8 45.9,144.5 45.8,136 45.8,126.4 45.8,116.1 45.8,105.1 45.8,94 45.7,82.8 45.7,72 45.7,61.8 45.7,52.4 45.7,44.1 45.7,37.1 45.6,31.6 45.6,27.7 45.6,25.5 45.6,25.1 45.6,26.4 45.6,29.6 45.5,34.4 45.5,40.7 45.5,48.5 45.5,57.4 45.5,67.3 45.5,77.9 45.4,88.9 45.4,100.1 45.4,111.2 45.4,121.8 45.4,131.8 45.4,140.8 45.3,148.6 45.3,155.1 45.3,160.1 45.3,163.3 45.3,164.9 45.3,164.6 45.2,162.6 45.2,158.9 45.2,153.5 45.2,146.6 45.2,138.4 45.2,129.1 45.2,118.9 45.1,108.1 45.1,97 45.1,85.8 45.1,74.9 45.1,64.5 45.1,54.8 45.1,46.2 45,38.8 45,32.9 45,28.5 45,25.9 45,25 45,25.9 45,28.6 44.9,32.9 44.9,38.9 44.9,46.3 44.9,54.9 44.9,64.5 44.9,75 44.9,85.9 44.9,97.1 44.8,108.2 44.8,119 44.8,129.2 44.8,138.5 44.8,146.6 44.8,153.5 44.8,158.9 44.8,162.6 44.7,164.6 44.7,164.9 44.7,163.3 44.7,160 44.7,155.1 44.7,148.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><line x1="40" y1="25" x2="40" y2="165" stroke="var(--fig-rouge, #dc2626)" stroke-width="4.5"/><text x="30" y="30" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><text x="30" y="170" fill="var(--text-main, #0f172a)" text-anchor="end">−1</text><text x="30" y="100" fill="var(--text-main, #0f172a)" text-anchor="end">0</text><text x="330" y="113" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="330" y1="91" x2="330" y2="99" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="255" y="175" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">y = sin(1/x)</text><text x="50" y="196" fill="var(--fig-rouge, #dc2626)" text-anchor="start">segment ajouté</text></g></svg>

$G$ est connexe, car c'est l'image de $]0 ; 1]$ par une application continue. On verra dans la partie 9 que $\overline{G}$ l'est aussi. Pourtant, aucun chemin continu dans $\overline{G}$ ne joint $(0 ; 0)$ à un point de $G$.

:::demonstration Pourquoi aucun chemin n'existe
1. Soit $\gamma = (u, v)$ un tel chemin, et $t_0$ le dernier instant où $u(t) = 0$. Après $t_0$, $u(t) > 0$ et $v(t) = \sin\left(\frac{1}{u(t)}\right)$.
2. Juste après $t_0$, la fonction continue $u$ prend toutes les petites valeurs positives. Donc $v$ prend les valeurs $1$ et $-1$ aussi près de $t_0$ que l'on veut.
3. $v$ n'a donc pas de limite à droite en $t_0$ : elle n'est pas continue. C'est une contradiction.
:::

:::question $\mathbb{R}$ et $\mathbb{R}^2$ sont-ils homéomorphes ?
Non. Si $h : \mathbb{R}^2 \to \mathbb{R}$ était un homéomorphisme, on retirerait un point $a$. $\mathbb{R}^2 \setminus \{a\}$ est connexe par arcs, donc son image $\mathbb{R} \setminus \{h(a)\}$ serait connexe. Mais ce n'est pas un intervalle.
:::`
      },
      {
        title: r`9. Adhérence d'un connexe et composantes connexes`,
        content: r`:::lemme Adhérence d'un connexe
Soit $A$ une partie connexe de $E$ et $B$ telle que $A \subset B \subset \overline{A}$. Alors $B$ est connexe. En particulier, $\overline{A}$ est connexe.
:::

:::demonstration
1. Soit $f : B \to \{0, 1\}$ continue. Elle est constante sur $A$, égale à $c$.
2. Soit $b \in B$. Comme $b \in \overline{A}$, il existe $a_n \in A$ avec $a_n \to b$.
3. $f$ est continue en $b$, donc $f(b) = \lim f(a_n) = c$. Ainsi $f$ est constante sur $B$.
:::

Quand un espace n'est pas connexe, on le découpe en morceaux connexes les plus grands possible.

:::definition Composantes connexes
Pour $x \in E$, la **composante connexe** $C(x)$ est la réunion de toutes les parties connexes qui contiennent $x$. C'est le plus grand connexe qui contient $x$.
:::

:::propriete
Les composantes connexes forment une **partition** de $E$. Ce sont les classes de la relation « $x$ et $y$ sont dans une même partie connexe ».
:::

:::demonstration
1. La relation est **réflexive**, car $\{x\}$ est connexe. Elle est **symétrique** par définition.
2. Elle est **transitive** : si $C$ connexe contient $x, y$ et $C'$ connexe contient $y, z$, alors $C \cup C'$ est connexe, car $y$ est un point commun.
:::

:::exemple
• $\mathbb{R}^*$ a deux composantes : $]-\infty ; 0[$ et $]0 ; +\infty[$.
• $\text{GL}_n(\mathbb{R})$ en a deux, selon le signe du déterminant (admis).
• Les composantes d'une partie de $\mathbb{R}$ sont ses plus grands intervalles.
:::

:::propriete Ouvertes ou fermées ?
• Une composante connexe est toujours **fermée** dans $E$ : $\overline{C(x)}$ est connexe et contient $x$, donc $\overline{C(x)} \subset C(x)$.
• Dans un **ouvert** $U$ d'un espace normé, les composantes sont aussi **ouvertes** : une boule de centre $x$ contenue dans $U$ est connexe, donc contenue dans $C(x)$.
:::

:::contre-exemple Des composantes qui ne sont pas ouvertes
Dans $\mathbb{Q}$, chaque composante connexe est réduite à un point : entre deux rationnels, il y a toujours un irrationnel qui sépare. Or $\{x\}$ n'est pas ouvert dans $\mathbb{Q}$.
:::

:::corollaire Ouverts de $\mathbb{R}$
Tout ouvert de $\mathbb{R}$ est une réunion au plus dénombrable d'intervalles ouverts disjoints. En effet, ses composantes sont des intervalles ouverts, et chacune contient un rationnel différent.
:::

:::propriete Compter pour distinguer
Un homéomorphisme envoie les composantes connexes sur les composantes connexes. Deux espaces homéomorphes en ont donc le même nombre.
:::

:::question Combien $\mathbb{R}^2$ privé d'un cercle a-t-il de composantes connexes ?
Deux : l'intérieur, qui est convexe, et l'extérieur, qui est connexe par arcs. On ne passe pas de l'un à l'autre, car la distance au centre devrait prendre la valeur du rayon.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Démontrer qu\'une partie n\'est pas compacte',
        example: r`Montrer que $A = \{f \in \mathcal{C}([0 ; 1], \mathbb{R}) \mid \|f\|_\infty \le 1\}$ n'est pas compacte pour $\|\cdot\|_\infty$.`,
        steps: [
          r`**Choisir une suite de $A$.** $f_n(x) = x^n$. Chaque $f_n$ est continue et $\|f_n\|_\infty = 1$.`,
          r`**Limite point par point.** $f_n(x) \to 0$ si $x < 1$, et $f_n(1) = 1$. La limite simple $g$ n'est pas continue.`,
          r`**Supposer une suite extraite convergente.** Si $f_{\varphi(n)} \to h$ uniformément avec $h$ continue, alors la limite simple est $h$. Donc $h = g$.`,
          r`**Contradiction.** $g$ n'est pas continue.`,
          r`**Conclusion.** Aucune suite extraite de $(f_n)$ ne converge dans $A$ : $A$ est fermée et bornée, mais pas compacte. Dans $\mathbb{R}^n$, il suffirait de montrer que la partie n'est pas fermée ou pas bornée.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'un minimum existe sur un espace non compact',
        example: r`Soit $f : \mathbb{R}^n \to \mathbb{R}$ continue telle que $f(x) \to +\infty$ quand $\|x\| \to +\infty$. Montrer que $f$ a un minimum.`,
        steps: [
          r`**Se ramener à un compact.** Il existe $R > 0$ tel que $f(x) > f(0)$ dès que $\|x\| > R$.`,
          r`**Appliquer le théorème.** La boule fermée $B_f(0, R)$ est compacte et non vide : $f$ y atteint un minimum en un point $x_0$.`,
          r`**Comparer dehors.** Si $\|x\| > R$, alors $f(x) > f(0) \ge f(x_0)$, car $0$ est dans la boule.`,
          r`**Conclusion.** $f(x_0) \le f(x)$ pour tout $x \in \mathbb{R}^n$ : le minimum est atteint.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une fonction n\'est pas uniformément continue',
        example: r`Montrer que $f(x) = \sin(x^2)$ n'est pas uniformément continue sur $\mathbb{R}$.`,
        steps: [
          r`**Traduire.** Il suffit de trouver deux suites avec $x_n - y_n \to 0$, et $f(x_n) - f(y_n)$ qui ne tend pas vers $0$.`,
          r`**Choisir.** $x_n = \sqrt{2\pi n + \frac{\pi}{2}}$ et $y_n = \sqrt{2\pi n}$. Alors $f(x_n) = 1$ et $f(y_n) = 0$.`,
          r`**Vérifier l'écart.** $x_n - y_n = \dfrac{\pi/2}{x_n + y_n} \to 0$.`,
          r`**Conclusion.** $f$ n'est pas uniformément continue, bien qu'elle soit continue et bornée.`
        ]
      },
      {
        title: 'Méthode : Prouver la continuité uniforme sur un intervalle non compact',
        example: r`Soit $f : \mathbb{R} \to \mathbb{R}$ continue, de limites finies $\ell$ en $+\infty$ et $\ell'$ en $-\infty$. Montrer que $f$ est uniformément continue.`,
        steps: [
          r`**Contrôler loin de $0$.** Soit $\varepsilon > 0$. Il existe $A > 0$ tel que $|f(x) - \ell| < \frac{\varepsilon}{2}$ pour $x \ge A$ et $|f(x) - \ell'| < \frac{\varepsilon}{2}$ pour $x \le -A$.`,
          r`**Appliquer Heine sur un compact un peu plus grand.** Sur $[-A - 1 ; A + 1]$, il existe $\delta_0$ associé à $\varepsilon$. On pose $\delta = \min(\delta_0, 1)$.`,
          r`**Premier cas.** $|x - y| < \delta$ et les deux points sont dans $[-A - 1 ; A + 1]$ : Heine conclut.`,
          r`**Second cas.** Par exemple $x > A + 1$. Alors $y > A$ et $|f(x) - f(y)| \le |f(x) - \ell| + |\ell - f(y)| < \varepsilon$. Le cas $x < -A - 1$ est symétrique.`,
          r`**Conclusion.** $f$ est uniformément continue sur $\mathbb{R}$. C'est le cas de $\arctan$.`
        ]
      },
      {
        title: 'Méthode : Compter les composantes connexes d\'une partie',
        example: r`Déterminer les composantes connexes de $A = \{(x ; y) \in \mathbb{R}^2 \mid x^2 \neq 1\}$.`,
        steps: [
          r`**Séparer avec une fonction continue.** Sur $A$, la fonction $(x ; y) \mapsto x$ ne prend jamais les valeurs $-1$ et $1$.`,
          r`**En déduire une contrainte.** L'image d'une partie connexe de $A$ est un intervalle qui évite $-1$ et $1$. Cette partie est donc contenue dans l'une des bandes $x < -1$, $-1 < x < 1$ ou $x > 1$.`,
          r`**Montrer que chaque morceau est connexe.** Chaque bande est convexe, donc connexe par arcs.`,
          r`**Conclusion.** Les trois bandes sont les plus grands connexes de $A$ : il y a $3$ composantes connexes.`
        ]
      },
      {
        title: 'Méthode : Montrer que deux espaces ne sont pas homéomorphes',
        example: r`Montrer que le segment $[0 ; 1]$ et le cercle $\mathcal{C}$ ne sont pas homéomorphes.`,
        steps: [
          r`**Chercher une propriété conservée** par homéomorphisme : compacité, connexité, nombre de composantes. Ici, les deux espaces sont compacts et connexes : cela ne suffit pas.`,
          r`**Retirer un point.** Si $h : [0 ; 1] \to \mathcal{C}$ est un homéomorphisme, alors $[0 ; 1] \setminus \left\{\frac{1}{2}\right\}$ est homéomorphe à $\mathcal{C} \setminus \left\{h\left(\frac{1}{2}\right)\right\}$.`,
          r`**Comparer.** Le premier a deux composantes connexes. Le second est un cercle privé d'un point : il est connexe par arcs.`,
          r`**Conclusion.** C'est une contradiction : les deux espaces ne sont pas homéomorphes.`
        ]
      }
    ],
    traps: [
      r`En dimension infinie, « fermé et borné » n'entraîne pas « compact » : c'est faux pour la boule unité fermée de $\ell^2$.`,
      r`Un compact est fermé, mais un fermé n'est pas toujours compact : $\mathbb{R}$ est fermé dans $\mathbb{R}$.`,
      r`Pour la compacité, la suite extraite doit converger **dans** l'ensemble. $\left(\frac{1}{n}\right)$ converge dans $\mathbb{R}$, mais pas dans $]0 ; 1]$.`,
      r`Le théorème des bornes atteintes demande la compacité : $x \mapsto \frac{1}{x}$ n'est pas majorée sur $]0 ; 1]$.`,
      r`Continue et bornée n'entraîne pas uniformément continue : $x \mapsto \sin(x^2)$ sur $\mathbb{R}$.`,
      r`Connexe n'entraîne pas connexe par arcs : l'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ est un contre-exemple.`,
      r`Une composante connexe est toujours fermée, mais pas toujours ouverte : voir $\mathbb{Q}$.`,
      r`Ne pas confondre les noms : Borel-Lebesgue parle de recouvrements finis, Heine-Borel des fermés bornés de $\mathbb{R}^n$, et Heine de continuité uniforme.`
    ],
    recap: [
      r`$K$ est compact si toute suite de $K$ a une suite extraite qui converge dans $K$. C'est équivalent à l'existence de recouvrements ouverts finis.`,
      r`Dans $\mathbb{R}^n$, et dans tout espace normé de dimension finie, les compacts sont les parties fermées et bornées.`,
      r`Riesz : la boule unité fermée est compacte si et seulement si la dimension est finie.`,
      r`L'image continue d'un compact est compacte. Une fonction réelle continue sur un compact non vide atteint son minimum et son maximum.`,
      r`Heine : une fonction continue sur un compact est uniformément continue.`,
      r`$E$ est connexe si et seulement si toute fonction continue de $E$ dans $\{0, 1\}$ est constante.`,
      r`Les connexes de $\mathbb{R}$ sont les intervalles. L'image continue d'un connexe est connexe.`,
      r`Connexe par arcs entraîne connexe. La réciproque est vraie pour les ouverts d'un espace normé.`,
      r`Les composantes connexes forment une partition en parties connexes et fermées.`
    ],
    flashcards: [
      { q: r`Donner les deux définitions équivalentes d'un espace métrique compact.`, a: r`Toute suite a une suite extraite qui converge dans l'espace. Ou : de tout recouvrement ouvert, on peut extraire un recouvrement fini.` },
      { q: r`Quels sont les compacts de $\mathbb{R}^n$ ?`, a: r`Les parties fermées et bornées : c'est le théorème de Heine-Borel.` },
      { q: r`Énoncer le théorème de Riesz sur les espaces normés.`, a: r`Un espace vectoriel normé est de dimension finie si et seulement si sa boule unité fermée est compacte.` },
      { q: r`Pourquoi l'image continue d'un compact est-elle compacte ?`, a: r`On écrit $y_n = f(x_n)$, on extrait $x_{\varphi(n)} \to x$, et par continuité $f(x_{\varphi(n)}) \to f(x)$.` },
      { q: r`Énoncer le théorème de Heine.`, a: r`Toute application continue sur un espace métrique compact est uniformément continue.` },
      { q: r`Où la compacité sert-elle dans la preuve de l'équivalence des normes ?`, a: r`Pour minorer : la norme $N$ est continue sur la sphère compacte de $\|\cdot\|_\infty$, donc elle y atteint un minimum $\alpha > 0$.` },
      { q: r`Quelles sont les parties connexes de $\mathbb{R}$ ?`, a: r`Les intervalles.` },
      { q: r`Comment montrer qu'un espace est connexe avec des fonctions ?`, a: r`On montre que toute fonction continue à valeurs dans $\{0, 1\}$ est constante.` },
      { q: r`Qu'est-ce que la composante connexe de $x$ ?`, a: r`Le plus grand connexe qui contient $x$, c'est-à-dire la réunion de tous les connexes qui contiennent $x$.` },
      { q: r`Pourquoi une composante connexe est-elle fermée ?`, a: r`L'adhérence d'un connexe est connexe. Donc $\overline{C(x)}$ est un connexe qui contient $x$, et il est contenu dans $C(x)$.` }
    ]
  };
})();
