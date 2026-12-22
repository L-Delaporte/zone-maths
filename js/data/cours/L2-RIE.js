/**
 * Cours L2-RIE : intégrale des fonctions réglées. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-RIE'] = {
    title: r`L2-RIE : Intégrale de Riemann approfondie et fonctions réglées`,
    domain: 'Analyse Réelle',
    intro: r`Tu sais calculer $\int_0^1 x^2\, dx$ avec une primitive. Mais qu'est-ce qu'une intégrale quand on ne connaît pas de primitive, ou quand la fonction fait des sauts ? Et peut-on écrire $\lim \int f_n = \int \lim f_n$ ?

**La question du chapitre :** comment construire l'intégrale à partir de simples aires de rectangles, et quand peut-on échanger une limite et une intégrale ? La réponse tient dans une seule idée : la **convergence uniforme**.`,
    prerequis: [
      { id: 'L1-INT', pour: 'intégrale d\'une fonction continue, primitives, intégration par parties' },
      { id: 'L1-CNT', pour: 'continuité, uniforme continuité (théorème de Heine)' },
      { id: 'L1-SUI', pour: 'suites de Cauchy, passage à la limite' },
      { id: 'L2-SER', pour: 'séries, convergence absolue' }
    ],
    objectives: [
      r`Distinguer convergence simple et convergence uniforme d'une suite de fonctions.`,
      r`Reconnaître une fonction réglée, et montrer qu'une fonction ne l'est pas.`,
      r`Construire l'intégrale d'une fonction réglée et démontrer ses propriétés.`,
      r`Dériver une fonction définie par une intégrale.`,
      r`Reconnaître une somme de Riemann et calculer sa limite.`,
      r`Justifier l'échange d'une limite, ou d'une somme de série, avec une intégrale sur un segment.`
    ],
    keyPoints: [
      {
        title: r`1. Approcher une fonction : la convergence uniforme`,
        content: r`Dans tout le chapitre, $[a ; b]$ est un segment avec $a < b$, et les fonctions sont à valeurs réelles.

:::definition Norme uniforme
Soit $g$ une fonction bornée sur $[a ; b]$. Sa **norme uniforme** est le plus grand écart à zéro :
$$\|g\|_\infty = \sup_{x \in [a ; b]} |g(x)|.$$
:::

Le nombre $\|f - \varphi\|_\infty$ mesure donc le plus grand écart entre $f$ et $\varphi$. S'il est inférieur ou égal à $\varepsilon$, la courbe de $\varphi$ reste **partout** dans une bande autour de celle de $f$.

<svg class="geo-svg-figure" viewBox="0 0 410 214" width="410" height="214" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d'une fonction f sur le segment [a ; b], entourée d'une bande de demi-largeur ε entre f − ε et f + ε. Une fonction en escalier φ, formée de dix paliers, reste entièrement dans la bande." xmlns="http://www.w3.org/2000/svg"><polygon points="30,78 36.9,71.5 43.8,65.3 50.6,59.5 57.5,54.1 64.4,49.2 71.3,44.8 78.1,41 85,37.8 91.9,35.4 98.8,33.5 105.6,32.4 112.5,32 119.4,32.3 126.3,33.3 133.1,34.9 140,37.1 146.9,39.8 153.8,43.1 160.6,46.9 167.5,51 174.4,55.4 181.3,60.1 188.1,64.9 195,69.8 201.9,74.7 208.8,79.5 215.6,84.2 222.5,88.6 229.4,92.7 236.3,96.3 243.1,99.6 250,102.2 256.9,104.4 263.8,105.9 270.6,106.7 277.5,106.9 284.4,106.4 291.3,105.2 298.1,103.3 305,100.7 311.9,97.5 318.8,93.6 325.6,89.1 332.5,84.1 339.4,78.7 346.3,72.8 353.1,66.5 360,60 360,93.5 353.1,100 346.3,106.3 339.4,112.1 332.5,117.6 325.6,122.6 318.8,127.1 311.9,130.9 305,134.2 298.1,136.8 291.3,138.7 284.4,139.9 277.5,140.4 270.6,140.2 263.8,139.4 256.9,137.8 250,135.7 243.1,133 236.3,129.8 229.4,126.1 222.5,122.1 215.6,117.7 208.8,113 201.9,108.2 195,103.3 188.1,98.4 181.3,93.6 174.4,88.9 167.5,84.5 160.6,80.3 153.8,76.6 146.9,73.3 140,70.5 133.1,68.3 126.3,66.7 119.4,65.8 112.5,65.5 105.6,65.9 98.8,67 91.9,68.8 85,71.3 78.1,74.5 71.3,78.3 64.4,82.6 57.5,87.6 50.6,93 43.8,98.8 36.9,105 30,111.5" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.13"/><polyline points="30,78 36.9,71.5 43.8,65.3 50.6,59.5 57.5,54.1 64.4,49.2 71.3,44.8 78.1,41 85,37.8 91.9,35.4 98.8,33.5 105.6,32.4 112.5,32 119.4,32.3 126.3,33.3 133.1,34.9 140,37.1 146.9,39.8 153.8,43.1 160.6,46.9 167.5,51 174.4,55.4 181.3,60.1 188.1,64.9 195,69.8 201.9,74.7 208.8,79.5 215.6,84.2 222.5,88.6 229.4,92.7 236.3,96.3 243.1,99.6 250,102.2 256.9,104.4 263.8,105.9 270.6,106.7 277.5,106.9 284.4,106.4 291.3,105.2 298.1,103.3 305,100.7 311.9,97.5 318.8,93.6 325.6,89.1 332.5,84.1 339.4,78.7 346.3,72.8 353.1,66.5 360,60" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="5 4"/><polyline points="30,111.5 36.9,105 43.8,98.8 50.6,93 57.5,87.6 64.4,82.6 71.3,78.3 78.1,74.5 85,71.3 91.9,68.8 98.8,67 105.6,65.9 112.5,65.5 119.4,65.8 126.3,66.7 133.1,68.3 140,70.5 146.9,73.3 153.8,76.6 160.6,80.3 167.5,84.5 174.4,88.9 181.3,93.6 188.1,98.4 195,103.3 201.9,108.2 208.8,113 215.6,117.7 222.5,122.1 229.4,126.1 236.3,129.8 243.1,133 250,135.7 256.9,137.8 263.8,139.4 270.6,140.2 277.5,140.4 284.4,139.9 291.3,138.7 298.1,136.8 305,134.2 311.9,130.9 318.8,127.1 325.6,122.6 332.5,117.6 339.4,112.1 346.3,106.3 353.1,100 360,93.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2" stroke-dasharray="5 4"/><polyline points="30,94.7 36.9,88.3 43.8,82.1 50.6,76.2 57.5,70.8 64.4,65.9 71.3,61.5 78.1,57.7 85,54.6 91.9,52.1 98.8,50.3 105.6,49.2 112.5,48.8 119.4,49 126.3,50 133.1,51.6 140,53.8 146.9,56.6 153.8,59.9 160.6,63.6 167.5,67.7 174.4,72.1 181.3,76.8 188.1,81.7 195,86.6 201.9,91.5 208.8,96.3 215.6,100.9 222.5,105.3 229.4,109.4 236.3,113.1 243.1,116.3 250,119 256.9,121.1 263.8,122.6 270.6,123.5 277.5,123.7 284.4,123.1 291.3,121.9 298.1,120 305,117.5 311.9,114.2 318.8,110.3 325.6,105.9 332.5,100.9 339.4,95.4 346.3,89.5 353.1,83.3 360,76.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="30" y1="80.8" x2="63" y2="80.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="63" y1="58.9" x2="96" y2="58.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="96" y1="49.8" x2="129" y2="49.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="129" y1="57.5" x2="162" y2="57.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="162" y1="75.5" x2="195" y2="75.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="195" y1="97.6" x2="228" y2="97.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="228" y1="115.4" x2="261" y2="115.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="261" y1="122.5" x2="294" y2="122.5" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="294" y1="113.1" x2="327" y2="113.1" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="327" y1="90.8" x2="360" y2="90.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="20" y1="190" x2="386.4" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="392,190 384.7,193.3 384.7,186.7" fill="var(--text-muted, #64748b)"/><line x1="30" y1="200" x2="30" y2="13.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="30,8 33.3,15.3 26.7,15.3" fill="var(--text-muted, #64748b)"/><line x1="30" y1="187" x2="30" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="360" y1="187" x2="360" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="360" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">b</text><text x="24" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="368" y="81.8" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">f</text><text x="368" y="59" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="start">f + ε</text><text x="368" y="105.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="start">f − ε</text><text x="266.5" y="162.1" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">φ, en escalier</text></svg>

:::definition Deux façons de converger
Soit $(f_n)$ une suite de fonctions sur $[a ; b]$.
• $(f_n)$ converge **simplement** vers $f$ si, pour chaque $x$ fixé, $f_n(x) \to f(x)$.
• $(f_n)$ converge **uniformément** vers $f$ si $\|f_n - f\|_\infty \to 0$.
:::

La convergence uniforme entraîne la convergence simple, puisque $|f_n(x) - f(x)| \le \|f_n - f\|_\infty$ pour tout $x$.

:::exemple Convergence uniforme
Sur $[0 ; 1]$, $f_n(x) = \frac{x}{n}$ converge simplement vers $f = 0$. Le plus grand écart est $\|f_n - f\|_\infty = \frac{1}{n} \to 0$ : la convergence est uniforme.
:::

:::contre-exemple Convergence simple, mais pas uniforme
Sur $[0 ; 1]$, $f_n(x) = x^n$ tend vers $0$ si $x < 1$, et vers $1$ si $x = 1$. Pour $x < 1$ très proche de $1$, $x^n$ est encore proche de $1$ : l'écart $\|f_n - f\|_\infty$ vaut $1$ pour tout $n$. La convergence n'est pas uniforme.
:::

Ce chapitre utilise seulement ces définitions. L'étude complète des suites et des séries de fonctions est faite en L3-SDF ; beaucoup d'universités la traitent dès la L2.

:::question Comment montre-t-on en pratique qu'une convergence est uniforme ?
On fixe $n$, et on majore $|f_n(x) - f(x)|$ par un nombre $\varepsilon_n$ qui **ne dépend pas de $x$**. Si $\varepsilon_n \to 0$, la convergence est uniforme.
:::`
      },
      {
        title: r`2. Fonctions en escalier et fonctions réglées`,
        content: r`:::idee
L'aire d'un rectangle est connue. On sait donc intégrer une fonction constante par morceaux. On va étendre l'intégrale à toutes les fonctions que l'on peut approcher **uniformément** par de telles fonctions.
:::

:::definition Fonction en escalier
$\varphi : [a ; b] \to \mathbb{R}$ est **en escalier** s'il existe des points $a = x_0 < x_1 < \dots < x_n = b$ tels que $\varphi$ soit constante sur chaque intervalle ouvert $]x_{i-1} ; x_i[$. On dit que la subdivision $(x_i)$ est **adaptée** à $\varphi$.
:::

Les valeurs de $\varphi$ aux points $x_i$ sont quelconques.

:::definition Fonction réglée
$f : [a ; b] \to \mathbb{R}$ est **réglée** si, pour tout $\varepsilon > 0$, il existe une fonction en escalier $\varphi$ telle que $\|f - \varphi\|_\infty \le \varepsilon$.

Autrement dit, $f$ est limite uniforme d'une suite de fonctions en escalier.
:::

:::theoreme Reconnaître une fonction réglée
$f$ est réglée si et seulement si elle a une limite **finie** à droite en tout point de $[a ; b[$ et une limite **finie** à gauche en tout point de $]a ; b]$.
:::

Ce critère est le plus utile en pratique. Sa démonstration est guidée dans un devoir du chapitre. Voici le cas le plus important.

:::propriete
Toute fonction **continue** sur $[a ; b]$ est réglée.
:::

:::demonstration
Soit $\varepsilon > 0$.
1. D'après le théorème de Heine, $f$ est uniformément continue : il existe $\eta > 0$ tel que $|x - y| \le \eta$ entraîne $|f(x) - f(y)| \le \varepsilon$.
2. On choisit une subdivision dont tous les pas sont inférieurs ou égaux à $\eta$.
3. On pose $\varphi(x) = f(x_{i-1})$ pour $x \in [x_{i-1} ; x_i[$, et $\varphi(b) = f(b)$.
4. $\varphi$ est en escalier, et $|f(x) - \varphi(x)| \le \varepsilon$ pour tout $x$.
:::

:::exemple Des fonctions réglées
• Les fonctions continues, et les fonctions continues par morceaux.
• Les fonctions monotones : une fonction monotone bornée a une limite de chaque côté en tout point.
• Les sommes, les produits et les valeurs absolues de fonctions réglées.
:::

:::contre-exemple Des fonctions non réglées
• La fonction qui vaut $1$ sur les rationnels de $[0 ; 1]$ et $0$ ailleurs : elle n'a de limite à droite en aucun point.
• $f(x) = \sin\frac{1}{x}$ pour $x \in {]0 ; 1]}$ et $f(0) = 0$ : elle oscille sans limite à droite en $0$.
:::

:::remarque Vocabulaire
Dans l'espace des fonctions bornées muni de $\|\cdot\|_\infty$, l'ensemble des fonctions réglées est l'**adhérence** de l'ensemble des fonctions en escalier : c'est l'ensemble de toutes les limites uniformes de fonctions en escalier.
:::

:::question Une fonction réglée peut-elle être non bornée ?
Non. Avec $\varepsilon = 1$, il existe $\varphi$ en escalier telle que $|f| \le |\varphi| + 1$. Or $\varphi$ ne prend qu'un nombre fini de valeurs, elle est donc bornée. Ainsi, $x \mapsto \frac{1}{x}$ (avec la valeur $0$ en $0$) n'est pas réglée sur $[0 ; 1]$.
:::`
      },
      {
        title: r`3. Construire l'intégrale`,
        content: r`On commence par les fonctions en escalier, puis on passe à la limite.

:::definition Intégrale d'une fonction en escalier
Si $\varphi$ vaut $c_i$ sur $]x_{i-1} ; x_i[$, on pose
$$\int_a^b \varphi = \sum_{i=1}^{n} c_i\,(x_i - x_{i-1}).$$
:::

C'est une somme d'aires de rectangles, comptées négativement si $c_i < 0$. Elle ne dépend ni de la subdivision adaptée choisie, ni des valeurs de $\varphi$ aux points $x_i$.

:::propriete
Pour des fonctions en escalier, $\varphi \mapsto \int_a^b \varphi$ est linéaire, et $\left|\int_a^b \varphi\right| \le (b - a)\,\|\varphi\|_\infty$.
:::

:::theoreme Intégrale d'une fonction réglée
Soit $f$ réglée et $(\varphi_n)$ une suite de fonctions en escalier qui converge uniformément vers $f$. Alors la suite $\left(\int_a^b \varphi_n\right)$ converge, et sa limite ne dépend pas de la suite $(\varphi_n)$ choisie. On la note $\int_a^b f$ ou $\int_a^b f(t)\, dt$.
:::

:::demonstration
1. Pour tous $n$ et $p$ :
$$\left|\int_a^b (\varphi_n - \varphi_p)\right| \le (b - a)\|\varphi_n - \varphi_p\|_\infty.$$
2. Or $\|\varphi_n - \varphi_p\|_\infty \le \|\varphi_n - f\|_\infty + \|f - \varphi_p\|_\infty$, qui est petit dès que $n$ et $p$ sont grands. La suite des intégrales est donc **de Cauchy** : elle converge.
3. **Indépendance.** Soit $(\psi_n)$ une autre suite de fonctions en escalier qui converge uniformément vers $f$. Alors $\left|\int_a^b \varphi_n - \int_a^b \psi_n\right| \le (b - a)\,\|\varphi_n - \psi_n\|_\infty \to 0$. Les deux limites sont égales.
:::

Par passage à la limite, l'intégrale des fonctions réglées est encore linéaire et vérifie
$$\left|\int_a^b f\right| \le (b - a)\,\|f\|_\infty.$$

:::exemple Retrouver $\int_0^1 x\, dx = \frac{1}{2}$ sans primitive
On pose $\varphi_n(x) = \frac{k}{n}$ si $\frac{k}{n} \le x < \frac{k+1}{n}$. L'écart avec $f(x) = x$ est au plus $\frac{1}{n}$ : la convergence est uniforme. Et
$$\int_0^1 \varphi_n = \sum_{k=0}^{n-1} \frac{k}{n} \times \frac{1}{n} = \frac{n(n-1)}{2n^2},$$
c'est-à-dire $\frac{n-1}{2n}$, qui tend vers $\frac{1}{2}$.
:::

On convient enfin que $\int_a^a f = 0$ et $\int_b^a f = -\int_a^b f$.

:::question On change la valeur de $f$ en un seul point. Son intégrale change-t-elle ?
Non. La différence entre les deux fonctions est nulle sauf en un point : c'est une fonction en escalier d'intégrale nulle. Par linéarité, les deux intégrales sont égales.
:::`
      },
      {
        title: r`4. Signe, découpage, encadrement`,
        content: r`:::theoreme
Soient $f$ et $g$ réglées sur $[a ; b]$.
1. **Positivité.** Si $f \ge 0$, alors $\int_a^b f \ge 0$. Donc si $f \le g$, alors $\int_a^b f \le \int_a^b g$.
2. **Relation de Chasles.** Pour $c \in {]a ; b[}$ : $\int_a^b f = \int_a^c f + \int_c^b f$.
3. **Valeur absolue.** $\left|\int_a^b f\right| \le \int_a^b |f|$.
:::

:::demonstration
**Fonctions en escalier.** Si $\varphi \ge 0$, tous les $c_i$ sont positifs, donc $\int_a^b \varphi \ge 0$. Pour Chasles, on ajoute $c$ à la subdivision, puis on coupe la somme en deux.

**Positivité, cas général.** Soit $(\varphi_n)$ en escalier avec $\varepsilon_n = \|f - \varphi_n\|_\infty \to 0$.
1. On pose $\psi_n = \varphi_n + \varepsilon_n$. Elle est en escalier et $\psi_n \ge f \ge 0$, donc $\int_a^b \psi_n \ge 0$.
2. $(\psi_n)$ converge uniformément vers $f$. À la limite, $\int_a^b f \ge 0$.
3. Si $f \le g$, on applique ce résultat à $g - f$.

**Chasles, cas général.** Les restrictions de $\varphi_n$ à $[a ; c]$ et à $[c ; b]$ convergent uniformément vers celles de $f$. On passe à la limite dans $\int_a^b \varphi_n = \int_a^c \varphi_n + \int_c^b \varphi_n$.

**Valeur absolue.** $-|f| \le f \le |f|$, donc $-\int_a^b |f| \le \int_a^b f \le \int_a^b |f|$.
:::

:::propriete Intégrale nulle
Si $f$ est **continue**, **positive** et si $\int_a^b f = 0$, alors $f$ est nulle sur $[a ; b]$.
:::

:::demonstration
Supposons $f(x_0) > 0$. Par continuité, $f \ge \frac{f(x_0)}{2}$ sur un segment $[c ; d]$ de longueur non nulle contenant $x_0$. Alors $\int_a^b f \ge \int_c^d f \ge (d - c)\frac{f(x_0)}{2} > 0$ : c'est absurde.
:::

:::contre-exemple Sans la continuité
Sur $[0 ; 1]$, la fonction qui vaut $1$ en $0$ et $0$ ailleurs est réglée, positive et d'intégrale nulle. Elle n'est pourtant pas la fonction nulle.
:::

:::theoreme Première formule de la moyenne
Soient $f$ **continue** et $g$ réglée et **positive** sur $[a ; b]$. Il existe $c \in [a ; b]$ tel que
$$\int_a^b f(t)\, g(t)\, dt = f(c) \int_a^b g(t)\, dt.$$
:::

:::demonstration
1. Soient $m$ et $M$ le minimum et le maximum de $f$. Comme $g \ge 0$, $m g \le f g \le M g$, donc $m \int_a^b g \le \int_a^b fg \le M \int_a^b g$.
2. Si $\int_a^b g = 0$, alors $\int_a^b fg = 0$ et tout $c$ convient.
3. Sinon, le quotient $\frac{\int_a^b fg}{\int_a^b g}$ est compris entre $m$ et $M$. D'après le théorème des valeurs intermédiaires, il s'écrit $f(c)$.
:::

Avec $g = 1$, on obtient $\int_a^b f = (b - a) f(c)$ : le nombre $\frac{1}{b - a} \int_a^b f$ est la **valeur moyenne** de $f$.

:::exemple Encadrer sans calculer
Pour $t \in [0 ; 1]$, $\frac{1}{2} \le \frac{1}{1 + t^3} \le 1$. Donc, pour tout $n$,
$$\frac{1}{2(n+1)} \le \int_0^1 \frac{t^n\, dt}{1 + t^3} \le \frac{1}{n+1}.$$
Cette intégrale tend vers $0$ quand $n \to +\infty$.
:::

:::question L'intégrale de $f$ sur $[a ; b]$ est positive. La fonction $f$ est-elle positive ?
Pas forcément : $\int_{-1}^{2} x\, dx = \frac{4 - 1}{2} = \frac{3}{2} > 0$, alors que $x < 0$ sur $[-1 ; 0[$. La positivité de $f$ entraîne celle de l'intégrale, pas l'inverse.
:::`
      },
      {
        title: r`5. Intégrale et primitive`,
        content: r`On fait varier la borne supérieure. On obtient une nouvelle fonction, plus régulière que celle de départ.

:::propriete
Soit $f$ réglée sur $[a ; b]$ et $F(x) = \int_a^x f(t)\, dt$. Alors $|F(x) - F(y)| \le \|f\|_\infty\, |x - y|$. En particulier, $F$ est **continue**, même si $f$ ne l'est pas.
:::

:::theoreme Théorème fondamental de l'analyse
Soit $f$ **continue** sur un intervalle $I$ et $a \in I$. La fonction $F(x) = \int_a^x f(t)\, dt$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$.
:::

:::demonstration
Soit $x \in I$ et $h \neq 0$ tel que $x + h \in I$.
1. Par la relation de Chasles, $F(x + h) - F(x) = \int_x^{x+h} f(t)\, dt$. De plus, $h f(x) = \int_x^{x+h} f(x)\, dt$.
2. Soit $M_h$ la borne supérieure de $|f(t) - f(x)|$ pour $t$ entre $x$ et $x + h$. On soustrait et on divise par $h$ :
$$\left|\frac{F(x+h) - F(x)}{h} - f(x)\right| \le M_h.$$
3. $M_h$ tend vers $0$ quand $h \to 0$, car $f$ est continue en $x$. Donc $F'(x) = f(x)$.
4. **Unicité.** Deux primitives de $f$ sur un intervalle diffèrent d'une constante. Si elles s'annulent toutes deux en $a$, elles sont égales.
:::

:::corollaire
• Si $f$ est continue et si $G$ est une primitive de $f$, alors $\int_a^b f = G(b) - G(a)$.
• **Intégration par parties.** Si $u$ et $v$ sont de classe $\mathcal{C}^1$ sur $[a ; b]$, $\int_a^b u'v = [uv]_a^b - \int_a^b uv'$.
• **Changement de variable.** Si $\varphi$ est de classe $\mathcal{C}^1$ et $f$ continue, $\int_{\alpha}^{\beta} f(\varphi(t))\, \varphi'(t)\, dt = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\, dx$.
:::

:::contre-exemple Si $f$ n'est pas continue
Sur $[0 ; 1]$, soit $f$ nulle avant $\frac{1}{2}$ et égale à $1$ à partir de $\frac{1}{2}$. Alors $F(x) = 0$ si $x \le \frac{1}{2}$ et $F(x) = x - \frac{1}{2}$ sinon. $F$ est continue, mais pas dérivable en $\frac{1}{2}$.
:::

:::propriete Bornes variables
Si $f$ est continue sur $I$ et si $u$, $v$ sont dérivables à valeurs dans $I$, alors $H(x) = \int_{u(x)}^{v(x)} f(t)\, dt$ est dérivable et
$$H' = v' \times (f \circ v) - u' \times (f \circ u).$$
:::

En effet, $H(x) = F(v(x)) - F(u(x))$, où $F$ est une primitive de $f$.

:::exemple
$H(x) = \int_0^{x^2} e^{-t^2}\, dt$ : $H'(x) = 2x\, e^{-x^4}$. On n'a pas besoin de connaître une primitive de $e^{-t^2}$.
:::

:::question Que vaut la dérivée de $x \mapsto \int_x^1 \cos(t^2)\, dt$ ?
$-\cos(x^2)$. Ici $u(x) = x$ et $v(x) = 1$, donc $H'(x) = 0 - 1 \times \cos(x^2)$. Quand la variable est la borne du **bas**, un signe moins apparaît.
:::`
      },
      {
        title: r`6. Sommes de Riemann : une somme devient une intégrale`,
        content: r`On découpe $[a ; b]$ en $n$ parties égales. Sur chacune, on remplace $f$ par sa valeur à gauche.

<svg class="geo-svg-figure" viewBox="0 0 390 216" width="390" height="216" style="width:100%; max-width:390px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d'une fonction croissante f sur [a ; b], découpé en six parties égales. Sur chaque partie, un rectangle a pour hauteur la valeur de f à gauche. La somme des aires des rectangles approche l'aire sous la courbe." xmlns="http://www.w3.org/2000/svg"><rect x="40" y="150" width="50" height="40" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="90" y="146.4" width="50" height="43.6" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="140" y="135.8" width="50" height="54.2" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="190" y="118" width="50" height="72" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="240" y="93.1" width="50" height="96.9" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="290" y="61.1" width="50" height="128.9" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><line x1="25" y1="190" x2="374.4" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="380,190 372.7,193.3 372.7,186.7" fill="var(--text-muted, #64748b)"/><line x1="40" y1="200" x2="40" y2="15.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="40,10 43.3,17.3 36.7,17.3" fill="var(--text-muted, #64748b)"/><polyline points="40,150 47.5,149.9 55,149.7 62.5,149.3 70,148.7 77.5,148 85,147.1 92.5,146.1 100,144.9 107.5,143.5 115,142 122.5,140.3 130,138.5 137.5,136.5 145,134.3 152.5,132 160,129.5 167.5,126.9 175,124.1 182.5,121.1 190,118 197.5,114.7 205,111.3 212.5,107.7 220,103.9 227.5,100 235,95.9 242.5,91.7 250,87.3 257.5,82.7 265,78 272.5,73.1 280,68.1 287.5,62.9 295,57.5 302.5,52 310,46.3 317.5,40.5 325,34.5 332.5,28.3 340,22" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><text x="40" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="340" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">b</text><line x1="340" y1="190" x2="340" y2="22" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="4 3"/><line x1="90" y1="187" x2="90" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="140" y1="187" x2="140" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="90" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">x₁</text><text x="140" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">x₂</text><text x="256" y="50" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="end">y = f(t)</text></svg>

:::theoreme Sommes de Riemann
Soit $f$ réglée sur $[a ; b]$ (en particulier continue). On pose $x_k = a + k\,\frac{b - a}{n}$. Quand $n \to +\infty$,
$$\frac{b - a}{n} \sum_{k=0}^{n-1} f(x_k) \longrightarrow \int_a^b f(t)\, dt.$$
Le résultat est le même avec les valeurs à droite, c'est-à-dire pour $k$ de $1$ à $n$.
:::

Le cas le plus fréquent est celui du segment $[0 ; 1]$ :
$$\frac{1}{n} \sum_{k=1}^{n} f\left(\frac{k}{n}\right) \longrightarrow \int_0^1 f(t)\, dt.$$

:::demonstration pour $f$ continue
On note $h = \frac{b - a}{n}$, de sorte que $x_k = a + kh$. Soit $\varepsilon > 0$.
1. $f$ est uniformément continue : si $h$ est assez petit, $|f(t) - f(x_k)| \le \varepsilon$ pour tout $t \in [x_k ; x_{k+1}]$.
2. On intègre : $\left|\int_{x_k}^{x_{k+1}} f(t)\, dt - h f(x_k)\right| \le h\varepsilon$.
3. On additionne les $n$ inégalités : l'écart total est au plus $nh\varepsilon = (b - a)\varepsilon$.

Pour $f$ réglée, on se ramène à une fonction en escalier proche de $f$, pour laquelle le résultat est direct.
:::

:::propriete Erreur
Si $|f(x) - f(y)| \le K|x - y|$ pour tous $x$, $y$ (par exemple si $|f'| \le K$), l'écart entre la somme et l'intégrale est au plus $\frac{K(b - a)^2}{2n}$.
:::

:::demonstration
Sur $[x_k ; x_{k+1}]$, l'erreur est au plus $\int_{x_k}^{x_{k+1}} K(t - x_k)\, dt = \frac{K h^2}{2}$. On additionne $n$ fois : $\frac{nKh^2}{2} = \frac{K(b-a)^2}{2n}$.
:::

:::exemple
$$\sum_{k=1}^{n} \frac{1}{n + k} = \frac{1}{n} \sum_{k=1}^{n} \frac{1}{1 + \frac{k}{n}}.$$
C'est une somme de Riemann pour $f(x) = \frac{1}{1 + x}$ sur $[0 ; 1]$. Sa limite est $\int_0^1 \frac{dx}{1 + x} = \ln 2$.
:::

:::question La somme $\sum_{k=1}^{n} \frac{1}{n^2 + k}$ est-elle une somme de Riemann ?
Non : $\frac{1}{n^2 + k} = \frac{1}{n^2} \times \frac{1}{1 + k/n^2}$ ne s'écrit pas $\frac{1}{n} f\left(\frac{k}{n}\right)$. Un encadrement suffit : chaque terme est au plus $\frac{1}{n^2}$, donc la somme est au plus $\frac{1}{n}$ et tend vers $0$.
:::`
      },
      {
        title: r`7. Échanger limite et intégrale sur un segment`,
        content: r`:::idee
Si la courbe de $f_n$ est partout très proche de celle de $f$, les aires sous les deux courbes sont proches aussi.
:::

:::theoreme Interversion limite-intégrale
Soit $(f_n)$ une suite de fonctions réglées qui converge **uniformément** vers $f$ sur le **segment** $[a ; b]$. Alors $f$ est réglée et
$$\int_a^b f_n(t)\, dt \longrightarrow \int_a^b f(t)\, dt.$$
:::

:::demonstration
1. **$f$ est réglée.** Pour chaque $n \ge 1$, on choisit $\varphi_n$ en escalier telle que $\|f_n - \varphi_n\|_\infty \le \frac{1}{n}$. Alors $\|f - \varphi_n\|_\infty \le \|f - f_n\|_\infty + \frac{1}{n} \to 0$.
2. **Limite.** $\left|\int_a^b f_n - \int_a^b f\right| \le \int_a^b |f_n - f| \le (b - a)\,\|f_n - f\|_\infty \to 0$.
:::

:::contre-exemple La convergence simple ne suffit pas
Sur $[0 ; 1]$, soit $f_n(x) = n^2 x (1 - x)^n$. Pour chaque $x$ fixé, $f_n(x) \to 0$. Pourtant,
$$\int_0^1 f_n = \frac{n^2}{(n+1)(n+2)} \to 1.$$
La limite des intégrales est $1$, alors que l'intégrale de la limite est $0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 395 224" width="395" height="224" style="width:100%; max-width:395px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbes de f_n pour n = 2, 5 et 12 sur [0 ; 1]. Quand n augmente, la bosse devient plus haute, plus étroite et se rapproche de 0. L'aire sous la courbe ne tend pas vers 0." xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="200" x2="379.4" y2="200" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="385,200 377.7,203.3 377.7,196.7" fill="var(--text-muted, #64748b)"/><line x1="35" y1="210" x2="35" y2="13.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="35,8 38.3,15.3 31.7,15.3" fill="var(--text-muted, #64748b)"/><polyline points="35,200 39.6,197.7 44.1,195.5 48.7,193.4 53.3,191.5 57.9,189.7 62.4,188 67,186.4 71.6,184.9 76.1,183.6 80.7,182.4 85.3,181.2 89.9,180.2 94.4,179.3 99,178.5 103.6,177.8 108.1,177.1 112.7,176.6 117.3,176.2 121.9,175.8 126.4,175.5 131,175.3 135.6,175.2 140.1,175.1 144.7,175.1 149.3,175.2 153.9,175.3 158.4,175.5 163,175.8 167.6,176.1 172.1,176.5 176.7,176.9 181.3,177.4 185.9,177.9 190.4,178.4 195,179 199.6,179.6 204.1,180.3 208.7,180.9 213.3,181.6 217.9,182.4 222.4,183.1 227,183.9 231.6,184.6 236.1,185.4 240.7,186.2 245.3,187 249.9,187.8 254.4,188.6 259,189.4 263.6,190.2 268.1,191 272.7,191.7 277.3,192.5 281.9,193.2 286.4,193.9 291,194.6 295.6,195.3 300.1,195.9 304.7,196.5 309.3,197.1 313.9,197.6 318.4,198.1 323,198.5 327.6,198.9 332.1,199.2 336.7,199.5 341.3,199.7 345.9,199.9 350.4,200 355,200" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><text x="195" y="168.5" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="start">n = 2</text><polyline points="35,200 39.6,186 44.1,174 48.7,163.9 53.3,155.3 57.9,148.2 62.4,142.5 67,138 71.6,134.6 76.1,132.2 80.7,130.6 85.3,129.8 89.9,129.7 94.4,130.2 99,131.2 103.6,132.6 108.1,134.4 112.7,136.6 117.3,138.9 121.9,141.5 126.4,144.2 131,147.1 135.6,150 140.1,152.9 144.7,155.9 149.3,158.8 153.9,161.7 158.4,164.6 163,167.3 167.6,170 172.1,172.6 176.7,175 181.3,177.4 185.9,179.6 190.4,181.7 195,183.6 199.6,185.4 204.1,187.1 208.7,188.6 213.3,190 217.9,191.3 222.4,192.5 227,193.5 231.6,194.5 236.1,195.3 240.7,196.1 245.3,196.7 249.9,197.3 254.4,197.8 259,198.2 263.6,198.6 268.1,198.9 272.7,199.1 277.3,199.3 281.9,199.5 286.4,199.6 291,199.7 295.6,199.8 300.1,199.9 304.7,199.9 309.3,199.9 313.9,200 318.4,200 323,200 327.6,200 332.1,200 336.7,200 341.3,200 345.9,200 350.4,200 355,200" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><text x="121.4" y="126.5" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">n = 5</text><polyline points="35,200 39.6,127.3 44.1,78 48.7,46.8 53.3,29.4 57.9,22.5 62.4,23.1 67,29.2 71.6,38.9 76.1,50.9 80.7,64.1 85.3,77.8 89.9,91.4 94.4,104.5 99,116.9 103.6,128.3 108.1,138.6 112.7,147.9 117.3,156.1 121.9,163.3 126.4,169.5 131,174.9 135.6,179.5 140.1,183.3 144.7,186.6 149.3,189.2 153.9,191.5 158.4,193.3 163,194.7 167.6,195.9 172.1,196.9 176.7,197.6 181.3,198.2 185.9,198.6 190.4,199 195,199.3 199.6,199.5 204.1,199.6 208.7,199.7 213.3,199.8 217.9,199.9 222.4,199.9 227,199.9 231.6,200 236.1,200 240.7,200 245.3,200 249.9,200 254.4,200 259,200 263.6,200 268.1,200 272.7,200 277.3,200 281.9,200 286.4,200 291,200 295.6,200 300.1,200 304.7,200 309.3,200 313.9,200 318.4,200 323,200 327.6,200 332.1,200 336.7,200 341.3,200 345.9,200 350.4,200 355,200" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><text x="75" y="32" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">n = 12</text><line x1="355" y1="197" x2="355" y2="203" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="355" y="217" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="28" y="217" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text></svg>

La bosse se déplace vers $0$ et devient de plus en plus haute. En chaque point, elle finit par passer ; son aire, elle, ne disparaît pas.

:::attention Seulement sur un segment
Sur $[0 ; +\infty[$, soit $f_n$ égale à $\frac{1}{n}$ sur $[0 ; n]$ et à $0$ ailleurs. Alors $\|f_n\|_\infty = \frac{1}{n} \to 0$, mais $\int_0^{+\infty} f_n = 1$ pour tout $n$. Sur un intervalle non borné, on utilise un autre théorème : la convergence dominée (L2-PAR).
:::

On applique maintenant le théorème aux sommes partielles d'une série de fonctions.

:::theoreme Intégrer une série terme à terme
Soit $(f_n)$ une suite de fonctions réglées sur $[a ; b]$ telle que la série $\sum \|f_n\|_\infty$ converge (on parle de **convergence normale**). Alors
$$\int_a^b \sum_{n=0}^{+\infty} f_n(t)\, dt = \sum_{n=0}^{+\infty} \int_a^b f_n(t)\, dt.$$
:::

:::demonstration
1. Pour chaque $t$, $|f_n(t)| \le \|f_n\|_\infty$ : la série $\sum f_n(t)$ converge absolument. On note $S(t)$ sa somme et $S_n(t)$ ses sommes partielles.
2. $|S(t) - S_n(t)| \le \sum_{k=n+1}^{+\infty} \|f_k\|_\infty$. Ce majorant ne dépend pas de $t$ et tend vers $0$ : $(S_n)$ converge uniformément vers $S$.
3. On applique le théorème précédent à $(S_n)$, et la linéarité de l'intégrale.
:::

:::exemple Une série pour $\ln 2$
Sur $\left[0 ; \frac{1}{2}\right]$, $|x^n| \le \frac{1}{2^n}$, terme d'une série convergente. Donc
$$\begin{aligned} \ln 2 &= \int_0^{1/2} \frac{dx}{1 - x} \\ &= \sum_{n=0}^{+\infty} \int_0^{1/2} x^n\, dx = \sum_{n=1}^{+\infty} \frac{1}{n\,2^n}. \end{aligned}$$
:::

:::question Sur $[0 ; 1]$, $x^n$ ne converge pas uniformément. Pourtant $\int_0^1 x^n\, dx = \frac{1}{n+1} \to 0$, l'intégrale de la limite. Y a-t-il une contradiction ?
Non. La convergence uniforme est une condition **suffisante**. Sans elle, l'échange peut être vrai (comme ici) ou faux (comme pour la bosse). Il faut alors justifier autrement.
:::`
      },
      {
        title: r`8. Le lien avec les sommes de Darboux`,
        content: r`En L1, on a pu définir l'intégrale en encadrant l'aire entre des rectangles trop petits et des rectangles trop grands. Les deux constructions donnent le même nombre.

:::definition Sommes de Darboux
Soit $f$ bornée sur $[a ; b]$ et $\sigma = (x_0, \dots, x_n)$ une subdivision. On note $m_i$ et $M_i$ les bornes inférieure et supérieure de $f$ sur $[x_{i-1} ; x_i]$, puis
$$\begin{aligned} s(f, \sigma) &= \sum_{i=1}^n m_i\,(x_i - x_{i-1}), \\ S(f, \sigma) &= \sum_{i=1}^n M_i\,(x_i - x_{i-1}). \end{aligned}$$
:::

:::theoreme Critère de Darboux
Une fonction bornée $f$ est **intégrable au sens de Riemann** si et seulement si, pour tout $\varepsilon > 0$, il existe une subdivision $\sigma$ telle que $S(f, \sigma) - s(f, \sigma) < \varepsilon$.

Toute fonction réglée vérifie ce critère, et son intégrale au sens de Riemann est celle de la partie 3.
:::

:::exemple
Pour $f(x) = x$ sur $[0 ; 1]$ et la subdivision de pas $\frac{1}{n}$ : $M_i - m_i = \frac{1}{n}$, donc $S - s = n \times \frac{1}{n} \times \frac{1}{n} = \frac{1}{n}$, aussi petit que l'on veut.
:::

:::remarque Réglée ou intégrable au sens de Riemann ?
La fonction $x \mapsto \sin\frac{1}{x}$, prolongée par $0$ en $0$, n'est pas réglée sur $[0 ; 1]$. Elle est pourtant intégrable au sens de Riemann : le petit intervalle $[0 ; \varepsilon]$ contribue pour au plus $2\varepsilon$ à l'écart $S - s$, et la fonction est continue sur $[\varepsilon ; 1]$.
:::

:::question Que valent les sommes de Darboux de la fonction qui vaut $1$ sur les rationnels de $[0 ; 1]$ et $0$ ailleurs ?
Tout intervalle de longueur non nulle contient des rationnels et des irrationnels. Donc $m_i = 0$ et $M_i = 1$ : $s = 0$ et $S = 1$ pour toute subdivision. Cette fonction n'est pas intégrable au sens de Riemann.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Justifier l\'interversion limite-intégrale sur un segment',
        example: r`Calculer $\lim_{n \to +\infty} \int_0^1 \frac{n e^{-x}}{n + x}\, dx$.`,
        steps: [
          r`**Limite simple.** Pour $x \in [0 ; 1]$ fixé, $f_n(x) = \frac{e^{-x}}{1 + x/n} \to e^{-x}$. On pose $f(x) = e^{-x}$.`,
          r`**Écart.** $|f_n(x) - f(x)| = e^{-x}\left(1 - \frac{n}{n + x}\right) = e^{-x}\,\frac{x}{n + x}$.`,
          r`**Majorant sans $x$.** Pour $x \in [0 ; 1]$ : $e^{-x} \le 1$, $x \le 1$ et $n + x \ge n$, donc $\|f_n - f\|_\infty \le \frac{1}{n} \to 0$. La convergence est uniforme.`,
          r`**Conclusion.** Sur le segment $[0 ; 1]$, on peut échanger : la limite est $\int_0^1 e^{-x}\, dx = 1 - e^{-1}$.`
        ]
      },
      {
        title: 'Méthode : Reconnaître une somme de Riemann',
        example: r`Calculer $\lim_{n \to +\infty} \sum_{k=1}^{n} \frac{n}{n^2 + k^2}$.`,
        steps: [
          r`**Faire apparaître $\frac{k}{n}$.** On met $n^2$ en facteur au dénominateur : $\frac{n}{n^2 + k^2} = \frac{n}{n^2} \times \frac{1}{1 + (k/n)^2}$.`,
          r`**Faire apparaître $\frac{1}{n}$ devant la somme.** On obtient $\frac{1}{n} \sum_{k=1}^{n} f\left(\frac{k}{n}\right)$ avec $f(x) = \frac{1}{1 + x^2}$.`,
          r`**Vérifier l'hypothèse.** $f$ est continue sur $[0 ; 1]$.`,
          r`**Conclusion.** La limite est $\int_0^1 \frac{dx}{1 + x^2} = \arctan 1 = \frac{\pi}{4}$.`
        ]
      },
      {
        title: 'Méthode : Dire si une fonction est réglée',
        example: r`Sur $[0 ; 1]$, on pose $f(x) = x \left\lfloor \frac{1}{x} \right\rfloor$ et $g(x) = \cos\frac{1}{x}$ pour $x > 0$, avec $f(0) = g(0) = 0$. Ces fonctions sont-elles réglées ?`,
        steps: [
          r`**Repérer les points difficiles.** $f$ est continue sauf en $0$ et aux points $\frac{1}{n}$ ; $g$ est continue sauf en $0$.`,
          r`**$f$ aux points $\frac{1}{n}$.** De chaque côté, $\left\lfloor \frac{1}{x} \right\rfloor$ est constante : les limites à gauche et à droite existent et sont finies.`,
          r`**$f$ en $0$.** $\frac{1}{x} - 1 < \left\lfloor \frac{1}{x} \right\rfloor \le \frac{1}{x}$ donne $1 - x < f(x) \le 1$ : la limite à droite est $1$. Donc $f$ **est réglée**, même si $f(0) \neq 1$.`,
          r`**$g$ en $0$.** $g\left(\frac{1}{2k\pi}\right) = 1$ et $g\left(\frac{1}{(2k+1)\pi}\right) = -1$, alors que ces deux suites tendent vers $0$. Il n'y a pas de limite à droite : $g$ **n'est pas réglée**.`,
          r`**À retenir.** Pour réfuter, on trouve deux suites qui donnent deux limites différentes.`
        ]
      },
      {
        title: 'Méthode : Étudier une fonction définie par une intégrale',
        example: r`Étudier les variations et la limite en $+\infty$ de $H(x) = \int_x^{2x} \frac{dt}{\sqrt{1 + t^4}}$ sur $[0 ; +\infty[$.`,
        steps: [
          r`**Dériver.** $f(t) = \frac{1}{\sqrt{1 + t^4}}$ est continue, donc $H'(x) = 2f(2x) - f(x) = \frac{2}{\sqrt{1 + 16x^4}} - \frac{1}{\sqrt{1 + x^4}}$.`,
          r`**Signe.** $H'(x) \ge 0$ équivaut à $4(1 + x^4) \ge 1 + 16x^4$, soit $x^4 \le \frac{1}{4}$, donc $x \le \frac{1}{\sqrt{2}}$.`,
          r`**Variations.** $H$ croît sur $\left[0 ; \frac{1}{\sqrt{2}}\right]$, puis décroît.`,
          r`**Limite.** Pour $x > 0$, $0 \le f(t) \le \frac{1}{t^2}$, donc $0 \le H(x) \le \int_x^{2x} \frac{dt}{t^2} = \frac{1}{2x} \to 0$.`,
          r`**Contrôle.** $H(0) = 0$ et $H(x) > 0$ pour $x > 0$ : c'est cohérent avec une fonction qui monte, puis redescend vers $0$.`
        ]
      },
      {
        title: 'Méthode : Majorer l\'erreur de la méthode des rectangles',
        example: r`Combien de rectangles suffisent pour calculer $\int_0^1 e^{-x^2}\, dx$ à $10^{-2}$ près ?`,
        steps: [
          r`**Majorer la dérivée.** $f'(x) = -2x e^{-x^2}$. Sa valeur absolue $2x e^{-x^2}$ est maximale pour $x = \frac{1}{\sqrt{2}}$ et vaut alors $\sqrt{2}\, e^{-1/2} \approx 0{,}86$. On prend $K = 1$.`,
          r`**Utiliser la formule.** L'erreur est au plus $\frac{K(b - a)^2}{2n} = \frac{1}{2n}$.`,
          r`**Résoudre.** $\frac{1}{2n} \le 10^{-2}$ équivaut à $n \ge 50$.`,
          r`**Conclusion.** $50$ rectangles suffisent. C'est une garantie : l'erreur réelle peut être plus petite.`
        ]
      }
    ],
    traps: [
      r`Échanger limite et intégrale avec la seule convergence simple : pour $f_n(x) = n^2 x(1 - x)^n$, la limite des intégrales est $1$, et l'intégrale de la limite est $0$.`,
      r`Utiliser le théorème de convergence uniforme sur un intervalle non borné : il est réservé aux **segments**.`,
      r`Majorer $|f_n(x) - f(x)|$ par un nombre qui dépend encore de $x$ : cela ne prouve que la convergence simple.`,
      r`Conclure qu'une fonction positive d'intégrale nulle est nulle, sans vérifier qu'elle est **continue**.`,
      r`Croire que $F(x) = \int_a^x f$ est toujours dérivable : c'est vrai aux points où $f$ est continue.`,
      r`Oublier $v'(x)$ dans la dérivée de $\int_a^{v(x)} f(t)\, dt$, ou le signe moins quand la variable est la borne du bas.`,
      r`Dans une somme de Riemann, oublier le facteur $\frac{b - a}{n}$, c'est-à-dire la largeur des rectangles.`
    ],
    recap: [
      r`Convergence uniforme : $\|f_n - f\|_\infty \to 0$. Le majorant de $|f_n(x) - f(x)|$ ne dépend pas de $x$.`,
      r`Une fonction est réglée si elle est limite uniforme de fonctions en escalier, ou encore si elle a des limites finies à gauche et à droite en tout point.`,
      r`Les fonctions continues, continues par morceaux et monotones sur un segment sont réglées.`,
      r`$\left|\int_a^b f\right| \le \int_a^b |f| \le (b - a)\,\|f\|_\infty$.`,
      r`Si $f$ est continue, $x \mapsto \int_a^x f(t)\, dt$ est la primitive de $f$ qui s'annule en $a$.`,
      r`$\frac{1}{n} \sum_{k=1}^{n} f\left(\frac{k}{n}\right) \to \int_0^1 f$ si $f$ est réglée sur $[0 ; 1]$.`,
      r`Convergence uniforme sur un segment : $\lim \int_a^b f_n = \int_a^b \lim f_n$.`,
      r`Convergence normale sur un segment : on peut intégrer la série terme à terme.`
    ],
    flashcards: [
      { q: r`Qu'est-ce qu'une fonction réglée sur $[a ; b]$ ?`, a: r`Une limite uniforme de fonctions en escalier. De façon équivalente : une fonction qui a des limites finies à droite et à gauche en tout point (à droite en $a$, à gauche en $b$).` },
      { q: r`Quelle est la différence entre convergence simple et convergence uniforme ?`, a: r`Simple : pour chaque $x$ fixé, $f_n(x) \to f(x)$. Uniforme : le plus grand écart $\|f_n - f\|_\infty$ tend vers $0$.` },
      { q: r`Comment montre-t-on que l'intégrale d'une fonction réglée $f \ge 0$ est positive ?`, a: r`On approche $f$ par $\psi_n = \varphi_n + \|f - \varphi_n\|_\infty$, en escalier et supérieure à $f$, puis on passe à la limite dans $\int \psi_n \ge 0$.` },
      { q: r`Énoncer le théorème fondamental de l'analyse.`, a: r`Si $f$ est continue sur $I$ et $a \in I$, $x \mapsto \int_a^x f$ est l'unique primitive de $f$ sur $I$ nulle en $a$.` },
      { q: r`Quelle est la limite de $\frac{b - a}{n}\sum_{k=0}^{n-1} f\left(a + k\frac{b-a}{n}\right)$ ?`, a: r`$\int_a^b f$, pour toute fonction réglée $f$, en particulier continue.` },
      { q: r`Quelle hypothèse permet d'écrire $\lim \int_a^b f_n = \int_a^b \lim f_n$ sur un segment ?`, a: r`La convergence uniforme de $(f_n)$ sur $[a ; b]$.` },
      { q: r`Une fonction continue, positive et d'intégrale nulle sur $[a ; b]$ est-elle nulle ?`, a: r`Oui. L'hypothèse de continuité est indispensable.` },
      { q: r`Quelle est la dérivée de $x \mapsto \int_{u(x)}^{v(x)} f(t)\, dt$, pour $f$ continue ?`, a: r`$v'(x)\, f(v(x)) - u'(x)\, f(u(x))$.` },
      { q: r`Que veut dire « $\sum f_n$ converge normalement sur $[a ; b]$ » ?`, a: r`La série de nombres $\sum \|f_n\|_\infty$ converge. On peut alors intégrer $\sum f_n$ terme à terme sur $[a ; b]$.` }
    ]
  };
})();
