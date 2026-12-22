/**
 * Cours L2-PAR : convergence dominée, intégrales à paramètre, fonction Gamma. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-PAR'] = {
    title: r`L2-PAR : Intégrales dépendant d'un paramètre et convergence dominée`,
    domain: 'Analyse Réelle',
    intro: r`On rencontre souvent des fonctions définies par une intégrale, comme $F(x) = \displaystyle\int_0^{+\infty} e^{-t^2}\cos(xt)\,dt$. On ne sait pas calculer cette intégrale directement. Peut-on quand même dire si $F$ est continue ? Peut-on la dériver ?

**L'idée du chapitre** tient en un mot : **dominer**. Si toutes les fonctions restent sous une même fonction intégrable, on a le droit d'échanger la limite, ou la dérivée, avec l'intégrale. Et dériver permet parfois de calculer $F$.`,
    prerequis: [
      { id: 'L2-ING', pour: 'intégrales sur un intervalle quelconque, comparaison' },
      { id: 'L2-SER', pour: 'convergence des séries numériques' },
      { id: 'L2-EDO', pour: 'équation différentielle linéaire d\'ordre 1' }
    ],
    objectives: [
      r`Énoncer le théorème de convergence dominée et l'utiliser pour calculer une limite d'intégrales.`,
      r`Trouver une fonction qui domine, sur tout l'intervalle ou sur chaque segment.`,
      r`Démontrer qu'une intégrale à paramètre est continue.`,
      r`Dériver une intégrale à paramètre et en déduire son expression.`,
      r`Connaître la fonction Gamma et ses propriétés.`,
      r`Intégrer une série de fonctions terme à terme.`
    ],
    keyPoints: [
      {
        title: r`1. Peut-on échanger une limite et une intégrale ?`,
        content: r`Dans ce chapitre, $I$ est un intervalle quelconque, et les fonctions sont à valeurs dans $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. « $\varphi$ est intégrable sur $I$ » signifie que $\int_I |\varphi|$ converge.

:::definition Convergence simple
Une suite de fonctions $(f_n)$ converge **simplement** vers $f$ sur $I$ si, pour chaque $t \in I$ **fixé**, $f_n(t) \to f(t)$. D'autres modes de convergence sont étudiés en L3-SDF.
:::

On voudrait écrire $\displaystyle\lim \int_I f_n = \int_I \lim f_n$. Mais c'est parfois faux.

:::contre-exemple La bosse qui s'en va
Soit $f_n$ la fonction qui vaut $1$ sur $[n ; n + 1]$ et $0$ ailleurs. Pour $t$ fixé, $f_n(t) = 0$ dès que $n > t$. Donc $f_n \to 0$. Pourtant, $\int_0^{+\infty} f_n = 1$ pour tout $n$ : l'aire ne disparaît pas, elle part à l'infini.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 138" width="420" height="138" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois fonctions de la suite égale à 1 sur l'intervalle de n à n + 1 et à 0 ailleurs, pour n = 1, 2 et 4. Chaque rectangle a une aire égale à 1 et se déplace vers la droite quand n augmente." xmlns="http://www.w3.org/2000/svg"><defs><marker id="par1-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="25" y1="110" x2="400" y2="110" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#par1-g)"/><line x1="40" y1="122" x2="40" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#par1-g)"/><rect x="102" y="48" width="62" height="62" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><text x="133" y="76" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">aire 1</text><text x="133" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">n = 1</text><rect x="164" y="48" width="62" height="62" fill="var(--fig-vert, #047857)" fill-opacity="0.14" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><text x="195" y="76" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="middle">aire 1</text><text x="195" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="middle">n = 2</text><rect x="288" y="48" width="62" height="62" fill="var(--fig-orange, #b45309)" fill-opacity="0.14" stroke="var(--fig-orange, #b45309)" stroke-width="2.2"/><text x="319" y="76" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-orange, #b45309)" text-anchor="middle">aire 1</text><text x="319" y="40" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-orange, #b45309)" text-anchor="middle">n = 4</text><text x="102" y="128" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="164" y="128" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><text x="226" y="128" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><text x="288" y="128" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><text x="350" y="128" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><line x1="36" y1="48" x2="44" y2="48" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="26" y="53" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text></svg>

Pour empêcher l'aire de s'échapper, on demande que toutes les fonctions restent sous un même « toit » d'aire finie.

:::theoreme Convergence dominée
Soit $(f_n)$ une suite de fonctions continues par morceaux sur $I$. On suppose :
1. **Convergence simple :** $f_n(t) \to f(t)$ pour tout $t \in I$, avec $f$ continue par morceaux.
2. **Domination :** il existe une fonction $\varphi$ intégrable sur $I$ telle que $|f_n(t)| \le \varphi(t)$ pour **tout** $t \in I$ et **tout** $n$.

Alors les $f_n$ et $f$ sont intégrables, et $\quad \displaystyle\lim_{n \to +\infty} \int_I f_n = \int_I f$.
:::

Ce théorème est admis en L2. Sa démonstration vient de la théorie de Lebesgue (L3-MES).

:::exemple
Limite de $\displaystyle\int_0^{+\infty} \frac{e^{-t}}{1 + t/n}\,dt$. Pour $t$ fixé, $\dfrac{e^{-t}}{1 + t/n} \to e^{-t}$. De plus $0 \le \dfrac{e^{-t}}{1 + t/n} \le e^{-t}$, qui est intégrable et ne dépend pas de $n$. La limite est donc $\displaystyle\int_0^{+\infty} e^{-t}\,dt = 1$.
:::

:::question Pour la bosse, quel est le plus petit toit possible ? Pourquoi le théorème ne s'applique-t-il pas ?
Un toit doit valoir au moins $1$ sur chaque $[n ; n + 1]$, donc sur tout $[0 ; +\infty[$ (si $n$ part de $0$). Une telle fonction n'est pas intégrable : il n'y a pas de domination.
:::`
      },
      {
        title: r`2. Trouver une domination`,
        content: r`C'est l'étape qui demande de la réflexion. La fonction $\varphi$ doit remplir **deux** conditions : ne dépendre **que de $t$**, et être **intégrable**.

:::methode Les majorations qui servent le plus
| On rencontre | On majore avec |
|:---|:---|
| $\cos$ ou $\sin$ d'une quantité réelle | $\lvert\cos u\rvert \le 1$ et $\lvert\sin u\rvert \le 1$ |
| $\sin(xt)$ divisé par $t$ | $\lvert\sin u\rvert \le \lvert u\rvert$ |
| $e^{-xt}$ avec $x \ge a > 0$ et $t \ge 0$ | $e^{-at}$ |
| $t^{x-1}$ avec $a \le x \le b$ et $t > 0$ | $t^{a-1} + t^{b-1}$ |
| $\left(1 - \frac{t}{n}\right)^n$ avec $0 \le t \le n$ | $e^{-t}$, car $\ln(1 - u) \le -u$ |
| $\dfrac{1}{x^2 + t^2}$ avec $x \ge a > 0$ | $\dfrac{1}{a^2 + t^2}$ |
:::

:::propriete Dominer sur chaque segment
Si une seule fonction $\varphi$ ne convient pas pour tous les $x$, on se limite à un segment $[a ; b]$ quelconque, avec une fonction $\varphi$ qui peut dépendre de $a$ et $b$. Cela suffit pour la continuité et la dérivation, car ce sont des propriétés **locales**.
:::

:::exemple Global ou local ?
Pour $f(x, t) = e^{-xt}$ avec $t \ge 0$ et $x > 0$ :
• sur $]0 ; +\infty[$ tout entier, la borne supérieure en $x$ est $1$, qui n'est pas intégrable sur $[0 ; +\infty[$ ;
• pour $x \ge a > 0$, on a $e^{-xt} \le e^{-at}$, qui est intégrable.

On démontre donc la continuité sur chaque $[a ; +\infty[$ avec $a > 0$, ce qui donne la continuité sur $]0 ; +\infty[$.
:::

:::attention
La phrase « $|f(x, t)| \le e^{-xt}$, intégrable » n'est pas une domination : la majoration dépend encore de $x$.
:::

:::question Pour $f(x, t) = \dfrac{\cos(xt)}{1 + t^2}$ sur $\mathbb{R} \times [0 ; +\infty[$, quelle domination peut-on prendre ?
$|f(x, t)| \le \dfrac{1}{1 + t^2}$. Elle ne dépend pas de $x$ et elle est intégrable, d'intégrale $\dfrac{\pi}{2}$. Elle convient pour tous les $x$ à la fois.
:::`
      },
      {
        title: r`3. Une intégrale à paramètre est-elle continue ?`,
        content: r`On pose $F(x) = \displaystyle\int_I f(x, t)\,dt$. La variable d'intégration est $t$. Le **paramètre** est $x$ : il reste fixé pendant qu'on intègre.

:::theoreme Continuité sous le signe intégrale
Soit $A$ une partie de $\mathbb{R}$ et $f : A \times I \to \mathbb{K}$. On suppose :
1. pour tout $x \in A$, $t \mapsto f(x, t)$ est **continue par morceaux** sur $I$ ;
2. pour tout $t \in I$, $x \mapsto f(x, t)$ est **continue** sur $A$ ;
3. **domination :** il existe $\varphi$ intégrable sur $I$ telle que $|f(x, t)| \le \varphi(t)$ pour tous $x \in A$ et $t \in I$.

Alors $F$ est définie et continue sur $A$.
:::

:::demonstration
1. Pour tout $x$, $|f(x, t)| \le \varphi(t)$ avec $\varphi$ intégrable. Donc $F(x)$ existe.
2. Soit $x_0 \in A$ et $(x_n)$ une suite de $A$ qui tend vers $x_0$. On pose $g_n(t) = f(x_n, t)$.
3. D'après l'hypothèse 2, $g_n(t) \to f(x_0, t)$ pour tout $t$. C'est une convergence simple.
4. D'après l'hypothèse 3, $|g_n(t)| \le \varphi(t)$, et $\varphi$ ne dépend pas de $n$.
5. La convergence dominée donne $F(x_n) = \displaystyle\int_I g_n \to \int_I f(x_0, t)\,dt = F(x_0)$.
6. C'est vrai pour toute suite qui tend vers $x_0$ : $F$ est continue en $x_0$.
:::

:::exemple
$F(x) = \displaystyle\int_0^{+\infty} \frac{\cos(xt)}{1 + t^2}\,dt$ est définie et continue sur $\mathbb{R}$, grâce à la domination par $\dfrac{1}{1 + t^2}$.
:::

:::contre-exemple Sans domination
Pour $f(x, t) = xe^{-xt}$ avec $x \ge 0$ et $t \ge 0$ : si $x > 0$, $F(x) = \left[-e^{-xt}\right]_0^{+\infty} = 1$, et $F(0) = 0$. Donc $F$ n'est pas continue en $0$.

En effet, pour $t$ fixé, la plus grande valeur de $xe^{-xt}$ est $\dfrac{1}{et}$, atteinte en $x = \frac{1}{t}$. Cette fonction n'est pas intégrable sur $]0 ; +\infty[$.
:::

:::question Sur quel ensemble ce contre-exemple est-il malgré tout continu ?
Sur $]0 ; +\infty[$, où $F$ est constante. On le retrouve avec une domination sur chaque segment : si $0 < a \le x \le b$, alors $xe^{-xt} \le be^{-at}$, qui est intégrable.
:::`
      },
      {
        title: r`4. Dériver sous le signe intégrale`,
        content: r`:::theoreme Dérivation sous le signe intégrale
Soit $J$ un intervalle et $f : J \times I \to \mathbb{K}$. On suppose :
1. pour tout $x \in J$, $t \mapsto f(x, t)$ est continue par morceaux et **intégrable** sur $I$ ;
2. la dérivée partielle $\dfrac{\partial f}{\partial x}$ existe sur $J \times I$ ; elle est continue par rapport à $x$ et continue par morceaux par rapport à $t$ ;
3. **domination de la dérivée :** il existe $\psi$ intégrable sur $I$ telle que $\left|\dfrac{\partial f}{\partial x}(x, t)\right| \le \psi(t)$ pour tous $x \in J$ et $t \in I$.

Alors $F$ est de classe $\mathcal{C}^1$ sur $J$ et
$$F'(x) = \int_I \frac{\partial f}{\partial x}(x, t)\,dt.$$
:::

Il suffit d'avoir l'hypothèse 3 sur chaque segment de $J$.

:::demonstration
1. Soit $x \in J$ et $(x_n)$ une suite de $J$ qui tend vers $x$, avec $x_n \neq x$. On pose
$$\begin{aligned} g_n(t) & = \frac{f(x_n, t) - f(x, t)}{x_n - x}, \ \text{ donc} \\[4pt] \int_I g_n & = \frac{F(x_n) - F(x)}{x_n - x}. \end{aligned}$$
2. Pour $t$ fixé, $g_n(t) \to \dfrac{\partial f}{\partial x}(x, t)$, par définition de la dérivée.
3. L'inégalité des accroissements finis donne $|f(x_n, t) - f(x, t)| \le \psi(t)\,|x_n - x|$. Donc $|g_n(t)| \le \psi(t)$ : c'est la domination.
4. Par convergence dominée, $\dfrac{F(x_n) - F(x)}{x_n - x} \to \displaystyle\int_I \dfrac{\partial f}{\partial x}(x, t)\,dt$. Donc $F$ est dérivable en $x$, avec la formule annoncée.
5. $\dfrac{\partial f}{\partial x}$ vérifie les hypothèses du théorème de continuité, avec la domination $\psi$. Donc $F'$ est continue.
:::

:::exemple
$F(x) = \displaystyle\int_0^{+\infty} \frac{\sin(xt)}{t}\,e^{-t}\,dt$. La dérivée partielle est $\cos(xt)\,e^{-t}$, dominée par $e^{-t}$. Donc $F$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$ et
$$\begin{aligned} F'(x) & = \int_0^{+\infty} \cos(xt)\,e^{-t}\,dt \\[4pt] & = \frac{1}{1 + x^2}. \end{aligned}$$
Comme $F(0) = 0$, on obtient $F(x) = \arctan x$. Le détail est dans les méthodes.
:::

:::corollaire Dérivées d'ordre supérieur
Pour montrer que $F$ est de classe $\mathcal{C}^k$, on vérifie que les dérivées partielles d'ordre $0$ à $k - 1$ sont intégrables et on domine celle d'ordre $k$, sur chaque segment. Dans la pratique, on domine souvent toutes les dérivées. On a alors $F^{(k)}(x) = \displaystyle\int_I \dfrac{\partial^k f}{\partial x^k}(x, t)\,dt$.
:::

:::question Faut-il dominer $f$ ou sa dérivée partielle ?
Il faut dominer la **dérivée partielle** $\dfrac{\partial f}{\partial x}$. Pour $f$ elle-même, il suffit que $t \mapsto f(x, t)$ soit intégrable pour chaque $x$.
:::`
      },
      {
        title: r`5. Le cas simple : intégrer sur un segment`,
        content: r`Quand on intègre sur un segment $[c ; d]$ une fonction continue des deux variables, la domination est automatique.

:::theoreme
Soit $f$ **continue** sur $J \times [c ; d]$, où $J$ est un intervalle.
• $F(x) = \displaystyle\int_c^d f(x, t)\,dt$ est continue sur $J$.
• Si $\dfrac{\partial f}{\partial x}$ existe et est continue sur $J \times [c ; d]$, alors $F$ est de classe $\mathcal{C}^1$ et $F'(x) = \displaystyle\int_c^d \dfrac{\partial f}{\partial x}(x, t)\,dt$.
:::

:::demonstration
Soit $[a ; b]$ un segment de $J$. Une fonction continue sur le rectangle $[a ; b] \times [c ; d]$ est bornée : $|f| \le M$. La constante $M$ est intégrable sur $[c ; d]$. C'est une domination. On fait de même avec la dérivée partielle.
:::

:::exemple
Soit $F(x) = \displaystyle\int_0^1 \frac{dt}{x + t}$ pour $x > 0$. On sait que $F(x) = \ln(x + 1) - \ln x$. Le théorème donne
$$\begin{aligned} F'(x) & = \int_0^1 \frac{-1}{(x + t)^2}\,dt = \left[\frac{1}{x + t}\right]_0^1 \\[4pt] & = \frac{1}{x + 1} - \frac{1}{x}. \end{aligned}$$
C'est bien la dérivée de $\ln(x + 1) - \ln x$.
:::

:::attention Si les bornes dépendent aussi de $x$
Le théorème ne suffit plus. Pour $G(x) = \displaystyle\int_0^x f(x, t)\,dt$, on peut poser $t = xu$ pour retrouver des bornes fixes : $G(x) = x\displaystyle\int_0^1 f(x, xu)\,du$.
:::

Ces énoncés servent aussi à démontrer le théorème de Fubini sur un rectangle (L2-MUL).`
      },
      {
        title: r`6. La fonction Gamma d'Euler`,
        content: r`Peut-on prolonger la factorielle à des nombres qui ne sont pas entiers ? Oui, avec une intégrale à paramètre.

:::definition
$$\Gamma(x) = \int_0^{+\infty} t^{x-1}e^{-t}\,dt \qquad (x > 0).$$
:::

:::demonstration Pourquoi $x > 0$ ?
**En $0$ :** $t^{x-1}e^{-t} \sim t^{x-1} = \dfrac{1}{t^{1-x}}$. C'est intégrable si et seulement si $1 - x < 1$, soit $x > 0$.

**En $+\infty$ :** $t^{x-1}e^{-t} = o\left(\dfrac{1}{t^2}\right)$. C'est toujours intégrable.
:::

:::theoreme Relation fonctionnelle
Pour tout $x > 0$ : $\quad \Gamma(x + 1) = x\,\Gamma(x)$.

Comme $\Gamma(1) = 1$, on a $\Gamma(n + 1) = n!$ pour tout entier $n \ge 0$.
:::

:::demonstration
On intègre par parties sur $[\varepsilon ; X]$, en dérivant $t^x$ et en intégrant $e^{-t}$ :
$$\begin{aligned} \int_\varepsilon^X t^xe^{-t}\,dt = {} & \left[-t^xe^{-t}\right]_\varepsilon^X \\[4pt] & + x\int_\varepsilon^X t^{x-1}e^{-t}\,dt. \end{aligned}$$
Le crochet tend vers $0$ quand $\varepsilon \to 0$ et $X \to +\infty$, car $x > 0$. À la limite, on obtient la relation. Puis $\Gamma(n + 1) = n\,\Gamma(n) = \dots = n!\;\Gamma(1)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 232" width="420" height="232" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction Gamma sur l'intervalle ouvert de 0 à plus l'infini. Elle tend vers plus l'infini en 0, décroît jusqu'à un minimum situé entre 1 et 2, puis croît très vite. Elle passe par les points (1, 1), (2, 1), (3, 2) et (4, 6)." xmlns="http://www.w3.org/2000/svg"><defs><marker id="par2-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="35" y1="205" x2="395" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#par2-g)"/><line x1="55" y1="222" x2="55" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.3" marker-end="url(#par2-g)"/><path d="M67.2,37.9 L69.7,68.2 L72.3,89.5 L74.8,105.1 L77.3,117.1 L79.9,126.5 L82.4,134.1 L85,140.3 L87.5,145.5 L90.1,149.8 L92.6,153.6 L95.2,156.8 L97.7,159.5 L100.2,162 L102.8,164.1 L105.3,166 L107.9,167.6 L110.4,169.1 L113,170.4 L115.5,171.6 L118.1,172.7 L120.6,173.6 L123.1,174.5 L125.7,175.2 L128.2,175.9 L130.8,176.5 L133.3,177.1 L135.9,177.6 L138.4,178 L140.9,178.4 L143.5,178.7 L146,179 L148.6,179.3 L151.1,179.5 L153.7,179.7 L156.2,179.9 L158.8,180 L161.3,180.1 L163.8,180.1 L166.4,180.2 L168.9,180.2 L171.5,180.2 L174,180.2 L176.6,180.1 L179.1,180 L181.7,179.9 L184.2,179.8 L186.7,179.6 L189.3,179.4 L191.8,179.2 L194.4,179 L196.9,178.8 L199.5,178.5 L202,178.2 L204.5,177.9 L207.1,177.6 L209.6,177.2 L212.2,176.8 L214.7,176.4 L217.3,176 L219.8,175.5 L222.4,175 L224.9,174.5 L227.4,174 L230,173.4 L232.5,172.8 L235.1,172.2 L237.6,171.5 L240.2,170.8 L242.7,170.1 L245.3,169.3 L247.8,168.5 L250.3,167.7 L252.9,166.8 L255.4,165.9 L258,164.9 L260.5,163.9 L263.1,162.8 L265.6,161.7 L268.2,160.6 L270.7,159.4 L273.2,158.1 L275.8,156.8 L278.3,155.5 L280.9,154 L283.4,152.5 L286,151 L288.5,149.3 L291,147.6 L293.6,145.8 L296.1,144 L298.7,142 L301.2,140 L303.8,137.8 L306.3,135.6 L308.9,133.3 L311.4,130.9 L313.9,128.3 L316.5,125.6 L319,122.8 L321.6,119.9 L324.1,116.9 L326.7,113.7 L329.2,110.3 L331.8,106.8 L334.3,103.2 L336.8,99.3 L339.4,95.3 L341.9,91.1 L344.5,86.7 L347,82.1 L349.6,77.2 L352.1,72.1 L354.7,66.8 L357.2,61.2 L359.7,55.4 L362.3,49.2 L364.8,42.8 L367.4,36 L369.9,28.9 L372.5,21.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6" stroke-linejoin="round"/><line x1="133" y1="177" x2="133" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="133" cy="177" r="4.2" fill="var(--fig-rouge, #dc2626)"/><text x="133" y="222" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="211" y1="177" x2="211" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="211" cy="177" r="4.2" fill="var(--fig-rouge, #dc2626)"/><text x="211" y="222" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="289" y1="149" x2="289" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="289" cy="149" r="4.2" fill="var(--fig-rouge, #dc2626)"/><text x="289" y="222" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="367" y1="37" x2="367" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.1" stroke-dasharray="5 4"/><circle cx="367" cy="37" r="4.2" fill="var(--fig-rouge, #dc2626)"/><text x="367" y="222" font-family="system-ui, sans-serif" font-size="13" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><text x="141" y="166" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">Γ(1) = 1</text><text x="225" y="163" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">Γ(2) = 1</text><text x="281" y="141" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">Γ(3) = 2</text><text x="357" y="41" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">Γ(4) = 6</text></svg>

:::theoreme Régularité
$\Gamma$ est de classe $\mathcal{C}^{\infty}$ sur $]0 ; +\infty[$ et
$$\Gamma^{(k)}(x) = \int_0^{+\infty} (\ln t)^k\,t^{x-1}e^{-t}\,dt.$$
:::

:::demonstration
1. On écrit $t^{x-1} = e^{(x-1)\ln t}$. Dériver $k$ fois par rapport à $x$ fait apparaître $(\ln t)^k$.
2. Soit $[a ; b]$ un segment de $]0 ; +\infty[$. Si $t \ge 1$, $t^{x-1} \le t^{b-1}$. Si $t \le 1$, $t^{x-1} \le t^{a-1}$. Dans tous les cas :
$$\begin{aligned} & \left|(\ln t)^k\,t^{x-1}e^{-t}\right| \\ & \quad \le |\ln t|^k\,(t^{a-1} + t^{b-1})\,e^{-t}. \end{aligned}$$
3. Le membre de droite ne dépend pas de $x$ et il est intégrable sur $]0 ; +\infty[$, car les puissances de $\ln t$ sont négligeables devant $t^{-a/2}$ en $0$ et devant $e^{t/2}$ en $+\infty$.
4. On applique le théorème de dérivation autant de fois qu'on veut.
:::

:::exemple Une valeur à connaître
Avec le changement de variable $t = u^2$ :
$$\begin{aligned} \Gamma\left(\frac{1}{2}\right) & = \int_0^{+\infty} \frac{e^{-t}}{\sqrt{t}}\,dt \\[4pt] & = 2\int_0^{+\infty} e^{-u^2}\,du = \sqrt{\pi}. \end{aligned}$$
On utilise l'intégrale de Gauss : $\displaystyle\int_0^{+\infty} e^{-u^2}\,du = \dfrac{\sqrt{\pi}}{2}$.
:::

:::question Calculer $\Gamma\left(\frac{3}{2}\right)$ et $\displaystyle\int_0^{+\infty} t^4e^{-t}\,dt$.
$\Gamma\left(\frac{3}{2}\right) = \frac{1}{2}\,\Gamma\left(\frac{1}{2}\right) = \dfrac{\sqrt{\pi}}{2}$. La seconde intégrale est $\Gamma(5) = 4! = 24$.
:::`
      },
      {
        title: r`7. Intégrer une série terme à terme`,
        content: r`On écrit parfois une fonction comme une somme infinie de fonctions simples. Peut-on intégrer chaque terme, puis additionner ?

:::theoreme Intégration terme à terme (admis)
On suppose que :
1. les $f_n$ sont continues par morceaux et **intégrables** sur $I$ ;
2. $\sum f_n$ converge simplement sur $I$ vers une fonction continue par morceaux ;
3. la série numérique $\displaystyle\sum \int_I |f_n|$ **converge**.

Alors la somme est intégrable sur $I$ et $\quad \displaystyle\int_I \sum_{n=0}^{+\infty} f_n = \sum_{n=0}^{+\infty} \int_I f_n$.
:::

:::attention
Il faut les **valeurs absolues** dans l'hypothèse 3. Vérifier que $\sum \int_I f_n$ converge ne suffit pas.
:::

:::exemple Une intégrale égale à $\frac{\pi^2}{6}$
Pour $t > 0$, on a $\dfrac{1}{e^t - 1} = \dfrac{e^{-t}}{1 - e^{-t}} = \displaystyle\sum_{n=1}^{+\infty} e^{-nt}$ : c'est une série géométrique. Donc
$$\frac{t}{e^t - 1} = \sum_{n=1}^{+\infty} te^{-nt}.$$
Les fonctions $f_n(t) = te^{-nt}$ sont positives et $\displaystyle\int_0^{+\infty} te^{-nt}\,dt = \dfrac{1}{n^2}$. La série $\sum \frac{1}{n^2}$ converge. On peut donc échanger :
$$\int_0^{+\infty} \frac{t}{e^t - 1}\,dt = \sum_{n=1}^{+\infty} \frac{1}{n^2} = \frac{\pi^2}{6}.$$
:::

:::remarque Quel théorème choisir ?
| Question | Théorème |
|:---|:---|
| limite d'une suite d'intégrales $\int_I f_n$ | convergence dominée (partie 1) |
| $F(x) = \int_I f(x, t)\,dt$ est-elle continue ? | domination de $f$ (partie 3) |
| $F$ est-elle dérivable ? | domination de $\frac{\partial f}{\partial x}$ (partie 4) |
| intégrale d'une somme infinie | convergence de $\sum \int_I \lvert f_n\rvert$ (partie 7) |
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une limite d\'intégrales par convergence dominée',
        example: r`Calculer $\displaystyle\lim_{n \to +\infty} \int_0^n \left(1 - \frac{t}{n}\right)^n dt$.`,
        steps: [
          r`**Fixer l'intervalle.** On pose $f_n(t) = \left(1 - \dfrac{t}{n}\right)^n$ si $t \le n$, et $f_n(t) = 0$ si $t > n$. L'intégrale est alors $\displaystyle\int_0^{+\infty} f_n$.`,
          r`**Limite simple.** On fixe $t$. Pour $n > t$ : $f_n(t) = e^{n\ln(1 - t/n)}$ et $n\ln\left(1 - \dfrac{t}{n}\right) \to -t$. Donc $f_n(t) \to e^{-t}$.`,
          r`**Domination.** Comme $\ln(1 - u) \le -u$ pour $u \in [0 ; 1[$, on a $0 \le f_n(t) \le e^{-t}$ pour tous $t$ et $n$. La fonction $t \mapsto e^{-t}$ est intégrable et ne dépend pas de $n$.`,
          r`**Conclure.** La limite est $\displaystyle\int_0^{+\infty} e^{-t}\,dt = 1$.`,
          r`**Contrôle.** Un calcul direct donne $\displaystyle\int_0^n \left(1 - \frac{t}{n}\right)^n dt = \dfrac{n}{n + 1}$, qui tend bien vers $1$.`
        ]
      },
      {
        title: 'Méthode : Dériver une intégrale à paramètre pour la calculer',
        example: r`Calculer $F(x) = \displaystyle\int_0^{+\infty} \frac{\sin(xt)}{t}\,e^{-t}\,dt$ pour $x \in \mathbb{R}$.`,
        steps: [
          r`**La fonction est définie.** Comme $|\sin u| \le |u|$, on a $\left|\dfrac{\sin(xt)}{t}e^{-t}\right| \le |x|e^{-t}$, intégrable pour chaque $x$.`,
          r`**Dériver par rapport à $x$**, avec $t$ fixé : $\dfrac{\partial f}{\partial x}(x, t) = \cos(xt)\,e^{-t}$, continue en $x$ et en $t$.`,
          r`**Dominer la dérivée.** $|\cos(xt)\,e^{-t}| \le e^{-t}$ : cette fonction ne dépend pas de $x$ et elle est intégrable.`,
          r`**Appliquer le théorème.** $F$ est de classe $\mathcal{C}^1$ et $F'(x) = \displaystyle\int_0^{+\infty} \cos(xt)\,e^{-t}\,dt = \text{Re}\left(\int_0^{+\infty} e^{(ix - 1)t}\,dt\right) = \text{Re}\left(\dfrac{1}{1 - ix}\right) = \dfrac{1}{1 + x^2}$.`,
          r`**Remonter à $F$ avec une valeur connue.** $F(0) = 0$, donc $F(x) = \arctan x$.`,
          r`**Contrôle.** $F$ est impaire et bornée, comme $\arctan$.`
        ]
      },
      {
        title: 'Méthode : Dominer sur chaque segment',
        example: r`Montrer que $F(x) = \displaystyle\int_0^{+\infty} \frac{e^{-xt}}{1 + t}\,dt$ est définie et de classe $\mathcal{C}^1$ sur $]0 ; +\infty[$.`,
        steps: [
          r`**Intégrabilité.** Pour $x > 0$ : $0 \le \dfrac{e^{-xt}}{1 + t} \le e^{-xt}$, intégrable sur $[0 ; +\infty[$.`,
          r`**Dérivée partielle.** $\dfrac{\partial f}{\partial x}(x, t) = \dfrac{-t\,e^{-xt}}{1 + t}$, continue en $x$ et en $t$.`,
          r`**Voir pourquoi une domination globale échoue.** Quand $x$ s'approche de $0$, cette dérivée s'approche de $\dfrac{-t}{1 + t}$, qui n'est pas intégrable.`,
          r`**Se limiter à $x \ge a$, avec $a > 0$ fixé.** Alors $\left|\dfrac{\partial f}{\partial x}(x, t)\right| \le e^{-at}$, qui ne dépend pas de $x$ et qui est intégrable.`,
          r`**Conclure.** $F$ est de classe $\mathcal{C}^1$ sur $[a ; +\infty[$ pour **tout** $a > 0$, donc sur $]0 ; +\infty[$, et $F'(x) = -\displaystyle\int_0^{+\infty} \dfrac{t\,e^{-xt}}{1 + t}\,dt$.`,
          r`**Contrôle.** $F' < 0$ : c'est cohérent, car $e^{-xt}$ diminue quand $x$ augmente.`
        ]
      },
      {
        title: 'Méthode : Trouver une équation différentielle vérifiée par F',
        example: r`Calculer $F(x) = \displaystyle\int_0^{+\infty} e^{-t^2}\cos(xt)\,dt$.`,
        steps: [
          r`**Dériver.** La dérivée partielle est $-t\sin(xt)\,e^{-t^2}$, dominée par $te^{-t^2}$, intégrable et indépendante de $x$. Donc $F'(x) = -\displaystyle\int_0^{+\infty} te^{-t^2}\sin(xt)\,dt$.`,
          r`**Intégrer par parties** pour retrouver $F$. Une primitive de $-te^{-t^2}$ est $\dfrac{1}{2}e^{-t^2}$ : $F'(x) = \left[\dfrac{1}{2}e^{-t^2}\sin(xt)\right]_0^{+\infty} - \dfrac{x}{2}\displaystyle\int_0^{+\infty} e^{-t^2}\cos(xt)\,dt$.`,
          r`**Écrire l'équation.** Le crochet est nul : $F'(x) = -\dfrac{x}{2}\,F(x)$.`,
          r`**Résoudre.** $F(x) = F(0)\,e^{-x^2/4}$, et $F(0) = \displaystyle\int_0^{+\infty} e^{-t^2}\,dt = \dfrac{\sqrt{\pi}}{2}$.`,
          r`**Conclure.** $F(x) = \dfrac{\sqrt{\pi}}{2}\,e^{-x^2/4}$. Contrôle : $F$ est paire et sa valeur maximale est en $0$, là où $\cos(xt)$ vaut toujours $1$.`
        ]
      }
    ],
    traps: [
      r`La fonction qui domine ne doit dépendre **ni de $n$, ni de $x$**. C'est l'erreur la plus fréquente.`,
      r`La convergence simple ne suffit pas pour échanger limite et intégrale : penser à la bosse qui part à l'infini.`,
      r`Pour dériver, on domine la **dérivée partielle** $\dfrac{\partial f}{\partial x}$, pas la fonction $f$.`,
      r`Si aucune domination globale ne marche, on domine sur chaque segment $[a ; b]$. Il faut alors le dire clairement.`,
      r`Dans $\displaystyle\int_0^n f_n$, la borne dépend de $n$. On prolonge $f_n$ par $0$ avant d'appliquer le théorème.`,
      r`$\Gamma(n + 1) = n!$, et non $\Gamma(n) = n!$. Par exemple $\Gamma(4) = 6$.`,
      r`Pour intégrer terme à terme, c'est la série des intégrales des **valeurs absolues** qui doit converger.`
    ],
    recap: [
      r`Convergence dominée : si $f_n \to f$ simplement et $|f_n| \le \varphi$ avec $\varphi$ intégrable, alors $\int_I f_n \to \int_I f$.`,
      r`Continuité de $F$ : $f$ continue en $x$ et $|f(x, t)| \le \varphi(t)$ avec $\varphi$ intégrable.`,
      r`Dérivation : $\left|\dfrac{\partial f}{\partial x}(x, t)\right| \le \psi(t)$ avec $\psi$ intégrable. Alors $F'(x) = \displaystyle\int_I \dfrac{\partial f}{\partial x}(x, t)\,dt$.`,
      r`Une domination sur chaque segment suffit pour la continuité et la dérivation.`,
      r`Sur un segment $[c ; d]$, si $f$ est continue des deux variables, la domination est automatique.`,
      r`$\Gamma(x) = \displaystyle\int_0^{+\infty} t^{x-1}e^{-t}\,dt$ pour $x > 0$ ; $\Gamma(x + 1) = x\Gamma(x)$, $\ \Gamma(n + 1) = n!$, $\ \Gamma\left(\tfrac{1}{2}\right) = \sqrt{\pi}$.`,
      r`Terme à terme : on peut échanger $\sum$ et $\int$ si $\sum \int_I |f_n|$ converge.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de convergence dominée.`, a: r`Si $f_n \to f$ simplement sur $I$ (fonctions continues par morceaux) et si $|f_n| \le \varphi$ avec $\varphi$ intégrable et indépendante de $n$, alors $f$ est intégrable et $\int_I f_n \to \int_I f$.` },
      { q: r`Comment démontre-t-on la continuité de $F(x) = \int_I f(x, t)\,dt$ ?`, a: r`On prend une suite $x_n \to x_0$ et on applique la convergence dominée à $g_n(t) = f(x_n, t)$, dominée par $\varphi$.` },
      { q: r`Quelle hypothèse permet de dériver sous le signe intégrale ?`, a: r`Une domination $\left|\frac{\partial f}{\partial x}(x, t)\right| \le \psi(t)$, avec $\psi$ intégrable et indépendante de $x$, au moins sur chaque segment.` },
      { q: r`Dans la preuve de la dérivation, qu'est-ce qui domine les taux d'accroissement ?`, a: r`La même fonction $\psi$, grâce à l'inégalité des accroissements finis.` },
      { q: r`Où la fonction $\Gamma$ est-elle définie, et quelle relation vérifie-t-elle ?`, a: r`Sur $]0 ; +\infty[$, avec $\Gamma(x + 1) = x\Gamma(x)$. Donc $\Gamma(n + 1) = n!$.` },
      { q: r`Que vaut $\Gamma\left(\frac{1}{2}\right)$ ?`, a: r`$\sqrt{\pi}$.` },
      { q: r`Quelle condition permet d'intégrer une série de fonctions terme à terme ?`, a: r`La convergence de $\sum \int_I |f_n|$, avec une convergence simple vers une fonction continue par morceaux.` },
      { q: r`Donner une suite de fonctions qui tend vers $0$ alors que son intégrale ne tend pas vers $0$.`, a: r`$f_n = 1$ sur $[n ; n + 1]$ et $0$ ailleurs : chaque intégrale vaut $1$.` }
    ]
  };
})();
