/**
 * Cours L3-BAN : espaces de Banach et de Hilbert. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L3-BAN'] = {
    title: r`L3-BAN : Espaces vectoriels normés, complétude et espaces de Banach / Hilbert`,
    domain: 'Analyse Fonctionnelle',
    intro: r`Comment prouver qu'une équation différentielle a une solution quand on ne sait pas la calculer ? On construit une suite de fonctions qui s'en approche de mieux en mieux, puis on dit qu'elle converge. Ce dernier mot demande un espace **complet**.

**La question du chapitre :** quels espaces de fonctions sont complets, et que gagne-t-on à l'être ? On obtient des théorèmes d'existence : point fixe, projection, représentation des formes linéaires, solutions d'équations différentielles.`,
    prerequis: [
      { id: 'L3-MET', pour: 'suites de Cauchy, espaces complets, applications linéaires continues' },
      { id: 'L2-PRE', pour: 'produit scalaire, projection orthogonale en dimension finie' },
      { id: 'L2-EDO', pour: 'résolution d\'équations différentielles simples' }
    ],
    objectives: [
      r`Montrer qu'un espace normé est complet, ou qu'il ne l'est pas.`,
      r`Utiliser le critère des séries absolument convergentes.`,
      r`Démontrer que $\mathcal{L}_c(E, F)$ est complet dès que $F$ l'est.`,
      r`Prolonger une application uniformément continue définie sur une partie dense.`,
      r`Projeter un vecteur sur un convexe fermé ou un sous-espace fermé d'un espace de Hilbert.`,
      r`Énoncer et utiliser le théorème de représentation de Riesz.`,
      r`Appliquer le théorème du point fixe de Picard avec une estimation de l'erreur.`,
      r`Énoncer le théorème de Cauchy-Lipschitz et déterminer une solution maximale.`,
      r`Connaître le théorème de Baire et ses conséquences.`
    ],
    keyPoints: [
      {
        title: r`1. Espaces de Banach : exemples et contre-exemples`,
        content: r`On note $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.

:::definition
Un **espace de Banach** est un espace vectoriel normé **complet** : toute suite de Cauchy y converge.
:::

:::exemple Les espaces de Banach usuels
• Tout espace normé de dimension finie.
• $\mathcal{C}([a ; b], \mathbb{K})$ muni de $\|f\|_\infty = \sup |f|$.
• L'espace des fonctions bornées d'un ensemble $X$ dans un espace de Banach, muni de $\|\cdot\|_\infty$.
• Les espaces de suites $\ell^p$ et les espaces $L^p(\mu)$ pour $1 \le p \le \infty$. C'est le théorème de Riesz-Fischer, étudié au chapitre L3-MES.
:::

:::theoreme
$\mathcal{C}([a ; b], \mathbb{K})$ est complet pour $\|\cdot\|_\infty$.
:::

:::demonstration
1. **Candidat.** Soit $(f_n)$ de Cauchy. Pour chaque $t$, $|f_p(t) - f_q(t)| \le \|f_p - f_q\|_\infty$. La suite $(f_n(t))$ est donc de Cauchy dans $\mathbb{K}$ : elle converge vers un nombre noté $f(t)$.
2. **Convergence uniforme.** Soit $\varepsilon > 0$ et $N$ tel que $\|f_p - f_q\|_\infty \le \varepsilon$ pour $p, q \ge N$. On fixe $t$ et $p$, et $q$ tend vers $+\infty$ : $|f_p(t) - f(t)| \le \varepsilon$. Le rang $N$ ne dépend pas de $t$, donc $\|f_p - f\|_\infty \le \varepsilon$.
3. **La limite est dans l'espace.** Une limite uniforme de fonctions continues est continue. Donc $f \in \mathcal{C}([a ; b], \mathbb{K})$ et $f_n \to f$.
:::

Ces trois étapes reviennent dans presque toutes les preuves de complétude : trouver un candidat, montrer la convergence pour la norme, vérifier que la limite est dans l'espace.

:::contre-exemple La norme compte
$\mathcal{C}([0 ; 1], \mathbb{R})$ n'est **pas** complet pour $\|f\|_1 = \displaystyle\int_0^1 |f|$. On prend $f_n$ nulle sur $\left[0 ; \frac{1}{2}\right]$, égale à $1$ sur $\left[\frac{1}{2} + \frac{1}{n} ; 1\right]$ et affine entre les deux ($n \ge 2$).

La suite est de Cauchy, car $\|f_p - f_q\|_1 \le \frac{1}{\min(p, q)}$. Une limite continue devrait valoir $0$ sur $\left[0 ; \frac{1}{2}\right]$ et $1$ sur $\left]\frac{1}{2} ; 1\right]$ : c'est impossible.
:::

:::propriete Sous-espaces
Un sous-espace vectoriel d'un espace de Banach est complet si et seulement s'il est fermé.
:::

:::question Pourquoi $\mathcal{C}([0 ; 1], \mathbb{R})$ est-il complet pour une norme et pas pour l'autre ?
Ces deux normes ne sont pas équivalentes : elles n'ont pas les mêmes suites de Cauchy. Si deux normes sont équivalentes, l'espace est complet pour l'une si et seulement s'il l'est pour l'autre.
:::`
      },
      {
        title: r`2. Le critère des séries absolument convergentes`,
        content: r`Dans $\mathbb{R}$, une série absolument convergente converge. Dans un espace normé, cette propriété **équivaut** à la complétude.

:::definition
Une série $\sum x_n$ d'un espace normé est **absolument convergente** si $\sum \|x_n\| < +\infty$.
:::

:::theoreme
Un espace normé $E$ est complet si et seulement si toute série absolument convergente de $E$ converge dans $E$.
:::

:::demonstration Sens direct
1. Soit $S_n = \sum_{k=0}^n x_k$. Pour $p < q$, l'inégalité triangulaire donne $\|S_q - S_p\| \le \sum_{k=p+1}^q \|x_k\|$.
2. Cette somme est inférieure au reste $\sum_{k > p} \|x_k\|$, qui tend vers $0$. Donc $(S_n)$ est de Cauchy.
3. $E$ est complet, donc $(S_n)$ converge.
:::

:::demonstration Réciproque
1. Soit $(x_n)$ une suite de Cauchy. On choisit des rangs $\varphi(0) < \varphi(1) < \dots$ tels que $\|x_p - x_q\| \le 2^{-k}$ dès que $p, q \ge \varphi(k)$.
2. La série des différences $x_{\varphi(k+1)} - x_{\varphi(k)}$ est absolument convergente, car $\sum 2^{-k} < +\infty$. Par hypothèse, elle converge.
3. Ses sommes partielles sont $x_{\varphi(n)} - x_{\varphi(0)}$. La suite extraite $(x_{\varphi(n)})$ converge donc.
4. Une suite de Cauchy qui a une valeur d'adhérence converge. Donc $(x_n)$ converge.
:::

:::exemple Deux séries de matrices
On munit $\mathcal{M}_n(\mathbb{K})$ d'une norme subordonnée, qui vérifie $\|AB\| \le \|A\|\,\|B\|$.
• $\left\|\dfrac{A^k}{k!}\right\| \le \dfrac{\|A\|^k}{k!}$, donc $\exp(A) = \sum \dfrac{A^k}{k!}$ est bien définie pour toute matrice $A$.
• Si $\|A\| < 1$, la série $\sum A^k$ converge. Sa somme est l'inverse de $I - A$.
:::

:::question Pourquoi $\sum_{k \ge 0} A^k$ est-elle l'inverse de $I - A$ ?
On calcule $(I - A)(I + A + \dots + A^n) = I - A^{n+1}$. Comme $\|A^{n+1}\| \le \|A\|^{n+1} \to 0$, le membre de droite tend vers $I$. On passe à la limite.
:::`
      },
      {
        title: r`3. L'espace des applications linéaires continues`,
        content: r`:::theoreme
Soit $E$ un espace normé et $F$ un espace de **Banach**. Alors $\mathcal{L}_c(E, F)$, muni de la norme subordonnée, est un espace de Banach.
:::

C'est l'espace **d'arrivée** qui doit être complet. $E$ peut être quelconque.

:::demonstration
1. **Candidat.** Soit $(u_n)$ de Cauchy. Pour $x \in E$, $\|u_p(x) - u_q(x)\| \le \|u_p - u_q\|\,\|x\|$. Donc $(u_n(x))$ est de Cauchy dans $F$ et converge vers un vecteur $u(x)$.
2. **Linéarité.** On passe à la limite dans $u_n(\lambda x + y) = \lambda u_n(x) + u_n(y)$.
3. **Estimation.** Soit $\varepsilon > 0$ et $N$ tel que $\|u_p - u_q\| \le \varepsilon$ pour $p, q \ge N$. On fixe $x$ et $p$, et $q$ tend vers $+\infty$ : $\|u_p(x) - u(x)\| \le \varepsilon\|x\|$.
4. **Continuité de $u$.** L'étape 3 montre que $u_N - u$ est linéaire et continue. Donc $u = u_N - (u_N - u)$ l'est aussi.
5. **Conclusion.** Pour $p \ge N$, $\|u_p - u\| \le \varepsilon$. Donc $u_p \to u$.
:::

:::definition Dual topologique
Le **dual topologique** de $E$ est l'espace $E' = \mathcal{L}_c(E, \mathbb{K})$ des formes linéaires continues, muni de $\|\varphi\| = \sup_{\|x\| \le 1} |\varphi(x)|$.
:::

:::corollaire
Le dual $E'$ est toujours un espace de Banach, même si $E$ n'est pas complet.
:::

:::exemple
Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, l'évaluation $\delta_0 : f \mapsto f(0)$ est dans $E'$ : $|f(0)| \le \|f\|_\infty$, donc $\|\delta_0\| \le 1$, et $f = 1$ donne $\|\delta_0\| = 1$.
:::

:::question Et si on munit $E$ de $\|\cdot\|_1$, $\delta_0$ est-elle encore continue ?
Non. Avec $f_n(t) = (1 - t)^n$, on a $\|f_n\|_1 = \frac{1}{n + 1} \to 0$ mais $\delta_0(f_n) = 1$. Aucune constante $M$ ne vérifie $|\delta_0(f)| \le M\|f\|_1$.
:::`
      },
      {
        title: r`4. Prolonger une application uniformément continue`,
        content: r`On connaît une application sur une partie **dense** : les rationnels, les polynômes, les fonctions en escalier. Peut-on la prolonger à tout l'espace ? Oui, sous deux conditions.

:::theoreme Prolongement
Soient $E$ et $F$ deux espaces métriques, $A$ une partie **dense** de $E$ et $f : A \to F$ **uniformément continue**. Si $F$ est **complet**, il existe une unique application continue $g : E \to F$ qui prolonge $f$. De plus, $g$ est uniformément continue.
:::

:::demonstration
1. **$f$ conserve les suites de Cauchy.** Soit $\varepsilon > 0$ et $\eta$ donné par la continuité uniforme. Si $(a_n)$ est de Cauchy, alors $d(a_p, a_q) < \eta$ à partir d'un certain rang, donc $d(f(a_p), f(a_q)) < \varepsilon$.
2. **Définir $g$.** Soit $x \in E$ et $a_n \in A$ avec $a_n \to x$. La suite $(f(a_n))$ est de Cauchy dans $F$ complet, donc elle converge.
3. **La limite ne dépend pas de la suite.** Si $a_n \to x$ et $b_n \to x$, alors $d(a_n, b_n) \to 0$, donc $d(f(a_n), f(b_n)) \to 0$. On peut poser $g(x) = \lim f(a_n)$.
4. **$g$ prolonge $f$.** Si $x \in A$, on prend la suite constante $a_n = x$.
5. **$g$ est uniformément continue.** Soit $d(x, y) < \eta$, avec $a_n \to x$ et $b_n \to y$. À partir d'un certain rang, $d(a_n, b_n) < \eta$, donc $d(f(a_n), f(b_n)) < \varepsilon$. À la limite, $d(g(x), g(y)) \le \varepsilon$.
6. **Unicité.** Deux applications continues égales sur une partie dense sont égales.
:::

:::corollaire Cas linéaire
Soit $A$ un sous-espace vectoriel dense de $E$, et $F$ un espace de Banach. Toute application linéaire continue $u : A \to F$ se prolonge de façon unique en une application linéaire continue sur $E$, de même norme.
:::

En effet, une application linéaire continue est lipschitzienne, donc uniformément continue.

:::exemple Construire une intégrale
On sait calculer l'intégrale d'une fonction en escalier sur $[a ; b]$ : c'est une somme d'aires de rectangles. Cette application est linéaire et vérifie $\left|\int f\right| \le (b - a)\|f\|_\infty$. Toute fonction continue est limite uniforme de fonctions en escalier. Le théorème donne donc l'intégrale des fonctions continues.
:::

:::contre-exemple Les deux hypothèses servent
• $f(x) = \sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est continue, mais n'a pas de limite en $0$ : elle ne se prolonge pas à $[0 ; 1]$. Elle n'est pas uniformément continue.
• L'application $x \mapsto x$ de $\mathbb{Q}$ dans $\mathbb{Q}$ est uniformément continue. Elle n'a pas de prolongement continu de $\mathbb{R}$ dans $\mathbb{Q}$, car $\mathbb{Q}$ n'est pas complet.
:::

:::question $f : {]0 ; 1[} \to \mathbb{R}$ est uniformément continue. Est-elle bornée ?
Oui. Elle se prolonge en une fonction continue sur le segment $[0 ; 1]$, qui est bornée. Ainsi, $x \mapsto \frac{1}{x}$ n'est pas uniformément continue sur $]0 ; 1[$.
:::`
      },
      {
        title: r`5. Espaces de Hilbert et projection`,
        content: r`:::definition
Un **espace de Hilbert** est un espace vectoriel $H$ muni d'un produit scalaire $\langle \cdot, \cdot \rangle$, et complet pour la norme $\|x\| = \sqrt{\langle x, x \rangle}$. Dans le cas complexe, on choisit ici $\langle x, y \rangle$ linéaire par rapport à $x$.
:::

:::exemple
$\mathbb{K}^n$ ; $\ell^2$ avec $\langle x, y \rangle = \sum x_n\overline{y_n}$ ; $L^2(\mu)$ avec $\langle f, g \rangle = \displaystyle\int f\,\overline{g}\,d\mu$.
:::

:::propriete Identité du parallélogramme
$$\begin{aligned}&\|x + y\|^2 + \|x - y\|^2 \\ &\quad = 2\left(\|x\|^2 + \|y\|^2\right).\end{aligned}$$
Une norme provient d'un produit scalaire si et seulement si elle vérifie cette identité.
:::

:::contre-exemple
Sur $\mathbb{R}^2$, $\|\cdot\|_1$ ne provient pas d'un produit scalaire. Avec $x = (1 ; 0)$ et $y = (0 ; 1)$, le membre de gauche vaut $4 + 4 = 8$ et celui de droite $2(1 + 1) = 4$.
:::

Quel est le point d'un ensemble $C$ le plus proche de $x$ ? En dimension infinie, il n'existe pas toujours. La convexité et la complétude le garantissent.

:::theoreme Projection sur un convexe fermé
Soit $C$ une partie **convexe**, **fermée** et non vide d'un espace de Hilbert $H$. Pour tout $x \in H$, il existe un unique point $p(x) \in C$ tel que $\|x - p(x)\| = d(x, C)$. C'est l'unique point $p$ de $C$ tel que
$$\begin{aligned}&\text{Re}\,\langle x - p, \; y - p \rangle \le 0 \\ &\text{pour tout } y \in C.\end{aligned}$$
:::

<svg class="geo-svg-figure" viewBox="0 0 340 210" width="340" height="210" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Un convexe C, un point x extérieur et son projeté p(x) sur le bord de C. Pour un point y de C, l’angle en p(x) entre les directions de x et de y est obtus." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="17" ><ellipse cx="125" cy="125" rx="100" ry="68" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><line x1="266.6" y1="155.8" x2="163.1" y2="33.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="276.4" y1="36" x2="211.6" y2="91" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2"/><line x1="211.6" y1="91" x2="85" y2="140" stroke="var(--fig-vert, #047857)" stroke-width="2.2"/><circle cx="276.4" cy="36" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="211.6" cy="91" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="85" cy="140" r="3.5" fill="var(--text-main, #0f172a)"/><text x="290.4" y="41" fill="var(--text-main, #0f172a)" text-anchor="middle">x</text><text x="245.6" y="97" fill="var(--text-main, #0f172a)" text-anchor="middle">p(x)</text><text x="73" y="145" fill="var(--text-main, #0f172a)" text-anchor="middle">y</text><text x="110" y="95" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-weight="700">C</text></g></svg>

L'inégalité dit que l'angle en $p(x)$ est obtus ou droit.

:::demonstration Existence et unicité
1. Soit $\delta = d(x, C)$ et $(c_n)$ une suite de $C$ telle que $\|x - c_n\| \to \delta$.
2. L'identité du parallélogramme, appliquée à $x - c_p$ et $x - c_q$, donne
$$\begin{aligned}&\|c_p - c_q\|^2 \\ &= 2\|x - c_p\|^2 + 2\|x - c_q\|^2 \\ &\quad - 4\left\|x - \tfrac{c_p + c_q}{2}\right\|^2.\end{aligned}$$
3. Le milieu $\frac{c_p + c_q}{2}$ est dans $C$, car $C$ est convexe. Le dernier terme est donc au moins $4\delta^2$, et $\|c_p - c_q\|^2$ tend vers $2\delta^2 + 2\delta^2 - 4\delta^2 = 0$.
4. $(c_n)$ est de Cauchy. $H$ est complet et $C$ est fermé : elle converge vers un $p \in C$, avec $\|x - p\| = \delta$.
5. **Unicité.** Si $p$ et $p'$ conviennent, le même calcul donne $\|p - p'\|^2 \le 2\delta^2 + 2\delta^2 - 4\delta^2 = 0$.
:::

:::demonstration Caractérisation
1. Soit $p = p(x)$, $y \in C$ et $t \in {]0 ; 1]}$. Le point $p + t(y - p)$ est dans $C$, donc $\|x - p - t(y - p)\|^2 \ge \|x - p\|^2$.
2. On développe : $-2t\,\text{Re}\,\langle x - p, y - p \rangle + t^2\|y - p\|^2 \ge 0$. On divise par $t$, puis $t \to 0$ : l'inégalité est démontrée.
3. **Réciproque.** Si $p \in C$ vérifie l'inégalité, alors pour $y \in C$ :
$$\begin{aligned}\|x - y\|^2 = {} &\|x - p\|^2 + \|y - p\|^2 \\ &- 2\,\text{Re}\,\langle x - p, y - p \rangle \\ \ge {} &\|x - p\|^2.\end{aligned}$$
:::

:::theoreme Sous-espace fermé
Soit $F$ un sous-espace vectoriel **fermé** de $H$. Alors $p_F$ est linéaire, $x - p_F(x) \in F^\perp$ pour tout $x$, et $H = F \oplus F^\perp$. Si $F$ a une base orthonormée finie $(e_1, \dots, e_n)$, alors $p_F(x) = \sum_i \langle x, e_i \rangle\,e_i$.
:::

:::corollaire Critère de densité
Un sous-espace $F$ de $H$ est dense si et seulement si $F^\perp = \{0\}$.
:::

:::contre-exemple « Fermé » est indispensable
Dans $\ell^2$, soit $F$ le sous-espace des suites qui n'ont qu'un nombre fini de termes non nuls. Il est dense, donc $F^\perp = \{0\}$, et $F \oplus F^\perp = F \neq \ell^2$.
:::

:::question Dans $\mathbb{R}^2$ euclidien, quel est le projeté de $x = (3 ; 4)$ sur le disque unité fermé ?
C'est $p = \dfrac{x}{\|x\|} = \left(\dfrac{3}{5} ; \dfrac{4}{5}\right)$. La distance de $x$ au disque est $5 - 1 = 4$.
:::`
      },
      {
        title: r`6. Représentation de Riesz et bases hilbertiennes`,
        content: r`Dans $\mathbb{R}^n$, toute forme linéaire s'écrit $x \mapsto \langle x, y \rangle$ avec un vecteur $y$. C'est encore vrai dans un espace de Hilbert, à condition que la forme soit continue.

:::theoreme Théorème de représentation de Riesz
Soit $H$ un espace de Hilbert. Pour toute forme linéaire **continue** $\varphi$ sur $H$, il existe un unique $y \in H$ tel que
$$\varphi(x) = \langle x, y \rangle \quad \text{pour tout } x \in H.$$
De plus, $\|\varphi\| = \|y\|$.
:::

:::demonstration
1. **Cas simple.** Si $\varphi = 0$, on prend $y = 0$. Sinon, $\text{Ker}\,\varphi$ est un sous-espace fermé, car $\varphi$ est continue, et il est différent de $H$.
2. **Choisir un vecteur.** Comme $H = \text{Ker}\,\varphi \oplus (\text{Ker}\,\varphi)^\perp$, il existe $z \in (\text{Ker}\,\varphi)^\perp$ avec $\|z\| = 1$. On a $\varphi(z) \neq 0$.
3. **Décomposer $x$.** Le vecteur $x - \dfrac{\varphi(x)}{\varphi(z)}z$ est dans $\text{Ker}\,\varphi$. Il est donc orthogonal à $z$ : $\langle x, z \rangle = \dfrac{\varphi(x)}{\varphi(z)}$.
4. **Conclure.** $\varphi(x) = \varphi(z)\langle x, z \rangle = \langle x, y \rangle$ avec $y = \overline{\varphi(z)}\,z$.
5. **Unicité.** Si $\langle x, y \rangle = \langle x, y' \rangle$ pour tout $x$, on prend $x = y - y'$ : $\|y - y'\|^2 = 0$.
6. **Norme.** L'inégalité de Cauchy-Schwarz donne $\|\varphi\| \le \|y\|$. Et $\varphi(y) = \|y\|^2$ donne l'égalité.
:::

:::exemple
Sur $L^2([0 ; 1])$ à valeurs réelles, $\varphi(f) = \displaystyle\int_0^1 t\,f(t)\,dt$ est représentée par $y(t) = t$. Sa norme est $\|y\| = \sqrt{\int_0^1 t^2\,dt} = \dfrac{1}{\sqrt{3}}$.
:::

:::definition Base hilbertienne
Une **base hilbertienne** de $H$ est une famille orthonormée $(e_i)$ dont les combinaisons linéaires finies forment un sous-espace dense.
:::

:::propriete Formules
Si $(e_i)$ est une base hilbertienne, alors pour tout $x \in H$ :
$$\begin{aligned}x &= \sum_i \langle x, e_i \rangle\,e_i, \\ \|x\|^2 &= \sum_i |\langle x, e_i \rangle|^2 \; \text{(Parseval)}.\end{aligned}$$
:::

:::exemple
• Dans $\ell^2$, les suites $e_n$ qui valent $1$ au rang $n$ et $0$ ailleurs.
• Dans $L^2([0 ; 2\pi])$, les fonctions $t \mapsto \dfrac{1}{\sqrt{2\pi}}e^{int}$, pour $n \in \mathbb{Z}$. On retrouve les séries de Fourier.
:::

:::attention
Une base hilbertienne n'est pas une base au sens de l'algèbre linéaire en dimension infinie : on autorise des sommes **infinies**.
:::

:::question Pourquoi la suite $(e_n)$ de $\ell^2$ n'est-elle pas une base au sens algébrique ?
La suite $\left(\frac{1}{n + 1}\right)_{n \ge 0}$ est dans $\ell^2$, car $\sum \frac{1}{(n + 1)^2}$ converge. Elle a une infinité de termes non nuls. Elle n'est donc pas une combinaison linéaire **finie** des $e_n$.
:::`
      },
      {
        title: r`7. Le théorème du point fixe de Picard`,
        content: r`:::idee
On cherche $x$ tel que $f(x) = x$. On part de n'importe quel point et on applique $f$ encore et encore. Si $f$ **rapproche** les points d'un facteur fixe, la suite se stabilise.
:::

:::definition
Une application $f : X \to X$ est **contractante** s'il existe $k \in [0 ; 1[$ tel que $d(f(x), f(y)) \le k\,d(x, y)$ pour tous $x, y$.
:::

:::theoreme Théorème du point fixe de Picard
Soit $(X, d)$ un espace métrique **complet** non vide et $f : X \to X$ contractante, de rapport $k$. Alors $f$ a un **unique** point fixe $x^*$. Pour tout $x_0 \in X$, la suite $x_{n+1} = f(x_n)$ converge vers $x^*$, et
$$d(x_n, x^*) \le \frac{k^n}{1 - k}\,d(x_0, x_1).$$
:::

:::demonstration
1. **Les pas diminuent.** Par récurrence, $d(x_n, x_{n+1}) \le k^n\,d(x_0, x_1)$.
2. **La suite est de Cauchy.** Pour $p \ge 1$, on additionne les pas :
$$\begin{aligned}&d(x_n, x_{n+p}) \\ &\le (k^n + \dots + k^{n+p-1})\,d(x_0, x_1) \\ &\le \frac{k^n}{1 - k}\,d(x_0, x_1).\end{aligned}$$
3. **La limite est un point fixe.** $X$ est complet, donc $x_n \to x^*$. Comme $f$ est continue, $x_{n+1} = f(x_n)$ tend aussi vers $f(x^*)$. Donc $f(x^*) = x^*$.
4. **Unicité.** Si $a$ et $b$ sont fixes, $d(a, b) = d(f(a), f(b)) \le k\,d(a, b)$ avec $k < 1$. Donc $d(a, b) = 0$.
5. **Erreur.** On fait tendre $p$ vers $+\infty$ dans l'étape 2.
:::

:::exemple L'équation $x = \cos x$
Sur $X = [0 ; 1]$, qui est complet, $\cos$ est à valeurs dans $[\cos 1 ; 1] \subset [0 ; 1]$. De plus, $|\cos'(x)| = |\sin x| \le \sin 1 < 0{,}85$. Il y a donc un unique point fixe, environ $0{,}739$.
:::

<svg class="geo-svg-figure" viewBox="0 0 340 325" width="340" height="325" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Représentation des itérations x(n+1) = cos x(n) à partir de 0 : la ligne brisée rouge s’enroule autour du point d’intersection de la courbe du cosinus et de la droite y = x, d’abscisse environ 0,739." xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="15" ><defs><marker id="ban-ax" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="38" y1="295" x2="325" y2="295" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#ban-ax)"/><line x1="38" y1="295" x2="38" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#ban-ax)"/><line x1="38" y1="295" x2="313.6" y2="19.4" stroke="var(--fig-vert, #047857)" stroke-width="2"/><polyline points="38,30 43.3,30.1 48.6,30.2 53.9,30.5 59.2,30.8 64.5,31.3 69.8,31.9 75.1,32.6 80.4,33.4 85.7,34.3 91,35.3 96.3,36.4 101.6,37.6 106.9,38.9 112.2,40.3 117.5,41.8 122.8,43.5 128.1,45.2 133.4,47 138.7,48.9 144,50.9 149.3,53 154.6,55.2 159.9,57.5 165.2,59.9 170.5,62.4 175.8,65 181.1,67.7 186.4,70.5 191.7,73.3 197,76.3 202.3,79.3 207.6,82.4 212.9,85.7 218.2,88.9 223.5,92.3 228.8,95.8 234.1,99.3 239.4,102.9 244.7,106.6 250,110.4 255.3,114.2 260.6,118.1 265.9,122.1 271.2,126.2 276.5,130.3 281.8,134.5 287.1,138.7 292.4,143 297.7,147.4 303,151.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><polyline points="38,295 38,30 303,30 303,151.8 181.2,151.8 181.2,67.7 265.3,67.7 265.3,121.6 211.4,121.6 211.4,84.7 248.3,84.7 248.3,109.1 223.9,109.1 223.9,92.6 240.4,92.6 240.4,103.6 229.4,103.6 229.4,96.1 236.9,96.1" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6"/><line x1="233.9" y1="99.1" x2="233.9" y2="295" stroke="var(--text-muted, #64748b)" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="233.9" cy="99.1" r="4" fill="var(--text-main, #0f172a)"/><text x="38" y="314" fill="var(--text-main, #0f172a)" text-anchor="middle">x₀ = 0</text><text x="233.9" y="314" fill="var(--text-main, #0f172a)" text-anchor="middle">x* ≈ 0,739</text><text x="140.8" y="218.3" fill="var(--fig-vert, #047857)" text-anchor="start">y = x</text><text x="309" y="175.8" fill="var(--fig-bleu, #2563eb)" text-anchor="end">y = cos x</text></g></svg>

:::attention « Strictement plus proches » ne suffit pas
$f(x) = x + \frac{1}{x}$ envoie $[1 ; +\infty[$ dans lui-même et vérifie $|f(x) - f(y)| < |x - y|$ pour $x \neq y$. Pourtant, $f(x) > x$ : il n'y a pas de point fixe. Il faut un même $k < 1$ pour tous les couples de points.
:::

:::question Seule l'itérée $f \circ f$ est contractante. $f$ a-t-elle encore un unique point fixe ?
Oui. Soit $x^*$ l'unique point fixe de $f \circ f$. Alors $f(x^*)$ est aussi un point fixe de $f \circ f$, car $(f \circ f)(f(x^*)) = f((f \circ f)(x^*)) = f(x^*)$. Par unicité, $f(x^*) = x^*$. Et tout point fixe de $f$ est un point fixe de $f \circ f$.
:::`
      },
      {
        title: r`8. Le théorème de Cauchy-Lipschitz`,
        content: r`On étudie le **problème de Cauchy** $y' = f(t, y)$, $y(t_0) = y_0$, avec $f$ à valeurs dans $\mathbb{R}^n$. L'idée est d'en faire un problème de point fixe dans un espace de fonctions.

:::theoreme Version globale
Soit $f : [a ; b] \times \mathbb{R}^n \to \mathbb{R}^n$ continue. On suppose qu'il existe $k > 0$ tel que $\|f(t, y) - f(t, z)\| \le k\|y - z\|$ pour tous $t, y, z$. Alors, pour tous $t_0 \in [a ; b]$ et $y_0 \in \mathbb{R}^n$, le problème de Cauchy a une **unique** solution sur $[a ; b]$.
:::

:::demonstration
1. **Reformuler.** Soit $E = \mathcal{C}([a ; b], \mathbb{R}^n)$. Une fonction $y \in E$ est solution si et seulement si $y = \Phi(y)$, avec $\Phi(y)(t) = y_0 + \displaystyle\int_{t_0}^t f(s, y(s))\,ds$.
2. **Choisir une norme.** On pose $\|y\|_* = \sup_t e^{-2k|t - t_0|}\,\|y(t)\|$. Elle est équivalente à $\|\cdot\|_\infty$, donc $E$ est complet.
3. **Majorer.** Pour $t \ge t_0$ :
$$\begin{aligned}&\|\Phi(y)(t) - \Phi(z)(t)\| \\ &\le \int_{t_0}^t k\,\|y(s) - z(s)\|\,ds \\ &\le k\,\|y - z\|_* \int_{t_0}^t e^{2k(s - t_0)}\,ds.\end{aligned}$$
4. **Calculer.** La dernière intégrale est inférieure à $\frac{1}{2k}e^{2k(t - t_0)}$. Donc $e^{-2k(t - t_0)}\,\|\Phi(y)(t) - \Phi(z)(t)\| \le \frac{1}{2}\|y - z\|_*$. Le cas $t \le t_0$ est analogue.
5. **Conclure.** $\Phi$ est contractante de rapport $\frac{1}{2}$ : elle a un unique point fixe.
:::

:::exemple Les itérées de Picard
Pour $y' = y$, $y(0) = 1$, on part de $\varphi_0 = 1$ et on calcule $\varphi_{j+1}(t) = 1 + \displaystyle\int_0^t \varphi_j(s)\,ds$. On trouve $1 + t$, puis $1 + t + \frac{t^2}{2}$, etc. Ce sont les sommes partielles de $e^t$.
:::

:::propriete Équations linéaires
Pour $y' = A(t)y + B(t)$, avec $A$ et $B$ continues sur un intervalle $I$, l'hypothèse est vérifiée sur chaque segment de $I$. Les solutions sont donc définies sur $I$ **tout entier**.
:::

Pour les autres équations, l'hypothèse n'est souvent vraie que localement.

:::theoreme Version locale
Soit $U$ un ouvert de $\mathbb{R} \times \mathbb{R}^n$ et $f : U \to \mathbb{R}^n$ continue et localement lipschitzienne en $y$. C'est le cas si $f$ est de classe $\mathcal{C}^1$. Soit $(t_0, y_0) \in U$.
• Le problème de Cauchy a une solution sur un intervalle ouvert qui contient $t_0$.
• Deux solutions coïncident là où elles sont toutes les deux définies.
:::

La preuve applique Picard sur une boule fermée de $\mathcal{C}([t_0 - \tau ; t_0 + \tau], \mathbb{R}^n)$, avec $\tau$ assez petit.

:::definition Solution maximale
Une solution est **maximale** si on ne peut pas la prolonger à un intervalle plus grand. Sous les hypothèses de la version locale, chaque problème de Cauchy a une unique solution maximale. Elle est définie sur un intervalle ouvert, et toute autre solution en est une restriction.
:::

:::theoreme Explosion en temps fini (admis)
On suppose $U = I \times \mathbb{R}^n$ avec $I$ intervalle ouvert. Si la solution maximale est définie sur $]\alpha ; \beta[$ avec $\beta < \sup I$, alors $\|y(t)\| \to +\infty$ quand $t \to \beta^-$. De même en $\alpha$ si $\alpha > \inf I$.
:::

:::exemple
Pour $y' = y^2$, $y(0) = 1$, la solution maximale est $y(t) = \dfrac{1}{1 - t}$ sur $]-\infty ; 1[$. Elle explose en $1$, alors que l'équation a un sens pour tout $t$ réel.
:::

:::contre-exemple Sans l'hypothèse de Lipschitz
Le problème $y' = 2\sqrt{|y|}$, $y(0) = 0$ a au moins deux solutions : la fonction nulle, et la fonction égale à $t^2$ pour $t \ge 0$ et à $0$ pour $t \le 0$.
:::

:::question Une solution de $y' = y^2$ peut-elle s'annuler en un point sans être nulle partout ?
Non. La fonction nulle est solution. Si $y(t_1) = 0$, alors $y$ et la fonction nulle vérifient le même problème de Cauchy en $t_1$. Par unicité, $y$ est nulle.
:::`
      },
      {
        title: r`9. Le théorème de Baire et ses conséquences`,
        content: r`:::theoreme Théorème de Baire
Dans un espace métrique **complet** :
• toute intersection dénombrable d'ouverts denses est dense ;
• de façon équivalente, toute réunion dénombrable de fermés d'intérieur vide est d'intérieur vide.
:::

:::idee
Un fermé d'intérieur vide est « maigre ». Le théorème dit qu'un espace complet est trop gros pour être recouvert par une suite d'ensembles maigres. La démonstration est au chapitre L3-PRF.
:::

:::exemple $\mathbb{R}$ n'est pas dénombrable
Si $\mathbb{R} = \{x_0, x_1, x_2, \dots\}$, alors $\mathbb{R}$ serait la réunion dénombrable des $\{x_n\}$, qui sont fermés et d'intérieur vide. $\mathbb{R}$ serait d'intérieur vide dans lui-même : c'est absurde.
:::

Voici deux grandes conséquences pour les espaces de Banach.

:::theoreme Banach-Steinhaus
Soit $E$ un espace de **Banach**, $F$ un espace normé et $(T_i)$ une famille d'applications de $\mathcal{L}_c(E, F)$. Si $\sup_i \|T_i(x)\| < +\infty$ pour chaque $x \in E$, alors $\sup_i \|T_i\| < +\infty$.
:::

En mots : si la famille est bornée en chaque point, elle est bornée en norme. La démonstration est au chapitre L3-PRF.

:::theoreme Application ouverte (admis)
Soit $u : E \to F$ linéaire, continue et **surjective** entre deux espaces de Banach. Alors l'image de tout ouvert est un ouvert. En particulier, si $u$ est bijective, $u^{-1}$ est continue.
:::

:::contre-exemple Il faut deux espaces complets
L'application $f \mapsto f$ de $(\mathcal{C}([0 ; 1]), \|\cdot\|_\infty)$ dans $(\mathcal{C}([0 ; 1]), \|\cdot\|_1)$ est linéaire, continue et bijective. Sa réciproque n'est pas continue : $t \mapsto t^n$ tend vers $0$ pour $\|\cdot\|_1$, mais pas pour $\|\cdot\|_\infty$. L'espace d'arrivée n'est pas complet.
:::

:::question Un espace vectoriel est complet pour deux normes $N_1$ et $N_2$, avec $N_2 \le C\,N_1$. Sont-elles équivalentes ?
Oui. L'application $x \mapsto x$ de $(E, N_1)$ dans $(E, N_2)$ est linéaire, continue et bijective entre deux espaces de Banach. Sa réciproque est donc continue : il existe $C'$ tel que $N_1 \le C'\,N_2$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Montrer qu\'un espace normé est complet',
        example: r`Soit $\ell^\infty$ l'espace des suites réelles bornées, muni de $\|x\|_\infty = \sup_k |x(k)|$. Montrer qu'il est complet.`,
        steps: [
          r`**Partir d'une suite de Cauchy.** Soit $(x_n)$ de Cauchy dans $\ell^\infty$. Chaque $x_n$ est une suite, notée $(x_n(k))_k$.`,
          r`**Trouver un candidat.** Pour $k$ fixé, $|x_p(k) - x_q(k)| \le \|x_p - x_q\|_\infty$. Donc $(x_n(k))_n$ est de Cauchy dans $\mathbb{R}$ et converge vers un réel $x(k)$.`,
          r`**Passer à la limite dans l'inégalité.** Pour $p, q \ge N$, $|x_p(k) - x_q(k)| \le \varepsilon$. Quand $q \to +\infty$ : $|x_p(k) - x(k)| \le \varepsilon$ pour tout $k$, avec le même $N$.`,
          r`**Vérifier que la limite est dans l'espace.** $|x(k)| \le \varepsilon + \|x_N\|_\infty$ pour tout $k$, donc $x$ est bornée.`,
          r`**Conclusion.** $\|x_p - x\|_\infty \le \varepsilon$ pour $p \ge N$, donc $x_p \to x$ dans $\ell^\infty$. L'espace est complet.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'un espace normé n\'est pas complet',
        example: r`On munit $\mathbb{R}[X]$ de la norme $\|P\|$ égale au plus grand des modules des coefficients de $P$. Montrer que cet espace n'est pas complet.`,
        steps: [
          r`**Construire une suite de Cauchy** qui veut sortir de l'espace : $P_n = \displaystyle\sum_{k=0}^n \frac{X^k}{2^k}$.`,
          r`**Vérifier.** Pour $p < q$, $\|P_q - P_p\| = \dfrac{1}{2^{p+1}} \to 0$ : la suite est de Cauchy.`,
          r`**Supposer une limite.** Si $P_n \to P$ avec $P$ de degré inférieur ou égal à $d$, on regarde le coefficient de $X^{d+1}$.`,
          r`**Contradiction.** Pour $n \ge d + 1$, ce coefficient vaut $\dfrac{1}{2^{d+1}}$ dans $P_n$ et $0$ dans $P$. Donc $\|P_n - P\| \ge \dfrac{1}{2^{d+1}}$, qui ne tend pas vers $0$.`,
          r`**Conclusion.** $(P_n)$ est de Cauchy et ne converge pas : $\mathbb{R}[X]$ n'est pas complet pour cette norme.`
        ]
      },
      {
        title: 'Méthode : Calculer une projection orthogonale dans un espace de fonctions',
        example: r`Dans $H = L^2([-1 ; 1])$ avec $\langle f, g \rangle = \displaystyle\int_{-1}^1 fg$, projeter $f(t) = t^2$ sur $F = \text{Vect}(1, t)$ et calculer $d(f, F)$.`,
        steps: [
          r`**Base orthogonale.** $\displaystyle\int_{-1}^1 t\,dt = 0$, donc $(1, t)$ est une base orthogonale de $F$. $F$ est fermé, car il est de dimension finie.`,
          r`**Normes.** $\|1\|^2 = \displaystyle\int_{-1}^1 1\,dt = 2$ et $\|t\|^2 = \displaystyle\int_{-1}^1 t^2\,dt = \frac{2}{3}$.`,
          r`**Produits scalaires.** $\langle t^2, 1 \rangle = \dfrac{2}{3}$ et $\langle t^2, t \rangle = \displaystyle\int_{-1}^1 t^3\,dt = 0$.`,
          r`**Projeté.** $p_F(f) = \dfrac{2/3}{2} \times 1 + \dfrac{0}{2/3} \times t = \dfrac{1}{3}$.`,
          r`**Contrôle.** $t^2 - \frac{1}{3}$ est orthogonal à $1$, car $\frac{2}{3} - \frac{2}{3} = 0$, et à $t$, par imparité.`,
          r`**Distance.** $\left\|t^2 - \frac{1}{3}\right\|^2 = \displaystyle\int_{-1}^1 \left(t^4 - \frac{2}{3}t^2 + \frac{1}{9}\right)dt = \frac{2}{5} - \frac{4}{9} + \frac{2}{9} = \frac{8}{45}$. Donc $d(f, F) = \sqrt{\dfrac{8}{45}}$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation par le point fixe de Picard',
        example: r`Montrer que $x = \frac{1}{2}\cos x$ a une unique solution réelle, et l'approcher à $10^{-3}$ près.`,
        steps: [
          r`**Le cadre.** $X = \mathbb{R}$ est complet, et $f(x) = \frac{1}{2}\cos x$ envoie $\mathbb{R}$ dans $\mathbb{R}$.`,
          r`**Contraction.** $|f'(x)| = \frac{1}{2}|\sin x| \le \frac{1}{2}$. Par l'inégalité des accroissements finis, $f$ est contractante de rapport $k = \frac{1}{2}$. Il y a donc une unique solution $x^*$.`,
          r`**Itérer.** $x_0 = 0$, $x_1 = 0{,}5$, $x_2 \approx 0{,}4388$, $x_3 \approx 0{,}4526$, $x_4 \approx 0{,}4496$, $x_5 \approx 0{,}4503$, $x_6 \approx 0{,}4502$.`,
          r`**Erreur prévue d'avance.** $|x_n - x^*| \le \dfrac{k^n}{1 - k}|x_1 - x_0| = \left(\dfrac{1}{2}\right)^n$. Elle est inférieure à $10^{-3}$ dès que $n = 10$.`,
          r`**Erreur constatée.** On a aussi $|x_n - x^*| \le \dfrac{k}{1 - k}|x_n - x_{n-1}|$. Ici, $|x_6 - x_5| < 10^{-3}$ : on peut s'arrêter à $x_6$.`,
          r`**Conclusion.** $x^* \approx 0{,}450$ à $10^{-3}$ près.`
        ]
      },
      {
        title: 'Méthode : Résoudre une équation intégrale',
        example: r`Montrer qu'il existe une unique fonction continue $f$ sur $[0 ; 1]$ telle que $f(x) = 1 + \dfrac{1}{2}\displaystyle\int_0^1 x\,t\,f(t)\,dt$, puis la calculer.`,
        steps: [
          r`**Le cadre.** $E = \mathcal{C}([0 ; 1], \mathbb{R})$ est complet pour $\|\cdot\|_\infty$. On pose $\Phi(f)(x) = 1 + \frac{1}{2}\int_0^1 x\,t\,f(t)\,dt$, qui est bien une fonction continue de $x$.`,
          r`**Contraction.** $|\Phi(f)(x) - \Phi(g)(x)| \le \dfrac{1}{2}\displaystyle\int_0^1 t\,|f(t) - g(t)|\,dt \le \dfrac{1}{4}\|f - g\|_\infty$.`,
          r`**Existence et unicité.** $\Phi$ est contractante de rapport $\frac{1}{4}$ : le théorème de Picard s'applique.`,
          r`**Calculer.** La solution est de la forme $f(x) = 1 + cx$ avec $c = \dfrac{1}{2}\displaystyle\int_0^1 t(1 + ct)\,dt = \dfrac{1}{4} + \dfrac{c}{6}$. Donc $c = \dfrac{3}{10}$.`,
          r`**Conclusion.** $f(x) = 1 + \dfrac{3x}{10}$. Contrôle : $\frac{1}{2}\left(\frac{1}{2} + \frac{1}{10}\right) = \frac{3}{10}$.`
        ]
      },
      {
        title: 'Méthode : Déterminer une solution maximale',
        example: r`Déterminer la solution maximale de $y' = 2t\,y^2$, $y(0) = 1$.`,
        steps: [
          r`**Vérifier les hypothèses.** $f(t, y) = 2ty^2$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}^2$ : il y a une unique solution maximale.`,
          r`**Montrer que $y$ ne s'annule pas.** La fonction nulle est solution. Si $y$ s'annulait, elle serait nulle par unicité, ce qui contredit $y(0) = 1$.`,
          r`**Diviser.** $\dfrac{y'}{y^2} = 2t$, soit $\left(-\dfrac{1}{y}\right)' = 2t$. Donc $-\dfrac{1}{y(t)} = t^2 - 1$.`,
          r`**Conclusion.** $y(t) = \dfrac{1}{1 - t^2}$ sur $]-1 ; 1[$. L'intervalle doit contenir $0$ et éviter $-1$ et $1$.`,
          r`**Contrôle.** $y(t) \to +\infty$ quand $t \to 1$ et quand $t \to -1$ : on ne peut pas prolonger. De plus, $y'(t) = \dfrac{2t}{(1 - t^2)^2} = 2t\,y(t)^2$.`
        ]
      }
    ],
    traps: [
      r`La complétude dépend de la norme : $\mathcal{C}([0 ; 1])$ est complet pour $\|\cdot\|_\infty$, mais pas pour $\|\cdot\|_1$.`,
      r`Pour $\mathcal{L}_c(E, F)$, c'est $F$ qui doit être complet, pas $E$.`,
      r`La décomposition $H = F \oplus F^\perp$ demande un sous-espace $F$ **fermé**.`,
      r`Pour Picard, il faut une constante $k < 1$ valable partout. Il faut aussi vérifier que $f$ envoie $X$ **dans** $X$, et que $X$ est complet.`,
      r`Pour prolonger une application à partir d'une partie dense, la continuité ne suffit pas : il faut la continuité **uniforme**.`,
      r`Banach-Steinhaus suppose l'espace de **départ** complet. Sans cette hypothèse, une famille bornée en chaque point peut ne pas être bornée en norme.`,
      r`La version locale de Cauchy-Lipschitz ne dit pas que la solution est définie partout : pour $y' = y^2$, $y(0) = 1$, elle s'arrête en $t = 1$.`,
      r`Sans condition de Lipschitz, l'unicité peut être fausse : $y' = 2\sqrt{|y|}$, $y(0) = 0$ a plusieurs solutions.`
    ],
    recap: [
      r`Un espace de Banach est un espace normé complet. Il l'est si et seulement si toute série absolument convergente y converge.`,
      r`Si $F$ est un espace de Banach, $\mathcal{L}_c(E, F)$ aussi. En particulier, le dual $E'$ est toujours complet.`,
      r`Une application uniformément continue sur une partie dense, à valeurs dans un espace complet, se prolonge de façon unique.`,
      r`Dans un espace de Hilbert, tout point a un unique projeté $p$ sur un convexe fermé non vide, caractérisé par $\text{Re}\,\langle x - p, y - p \rangle \le 0$.`,
      r`Si $F$ est un sous-espace fermé d'un espace de Hilbert $H$, alors $H = F \oplus F^\perp$.`,
      r`Riesz : toute forme linéaire continue sur un espace de Hilbert s'écrit $x \mapsto \langle x, y \rangle$, avec $\|\varphi\| = \|y\|$.`,
      r`Picard : une contraction d'un espace complet non vide a un unique point fixe, et $d(x_n, x^*) \le \dfrac{k^n}{1 - k}\,d(x_0, x_1)$.`,
      r`Cauchy-Lipschitz : si $f$ est continue et localement lipschitzienne en $y$, chaque problème de Cauchy a une unique solution maximale.`,
      r`Baire : dans un espace complet, une intersection dénombrable d'ouverts denses est dense.`
    ],
    flashcards: [
      { q: r`Énoncer le critère de complétude par les séries.`, a: r`Un espace normé est complet si et seulement si toute série absolument convergente y converge.` },
      { q: r`Sous quelle hypothèse $\mathcal{L}_c(E, F)$ est-il un espace de Banach ?`, a: r`Il suffit que $F$ soit un espace de Banach, avec $E$ quelconque. En particulier, le dual $E'$ est toujours un espace de Banach.` },
      { q: r`Énoncer le théorème de prolongement des applications uniformément continues.`, a: r`Si $A$ est dense dans $E$, $F$ complet et $f : A \to F$ uniformément continue, alors $f$ a un unique prolongement continu à $E$, et il est uniformément continu.` },
      { q: r`Quelle identité caractérise les normes qui proviennent d'un produit scalaire ?`, a: r`L'identité du parallélogramme : $\|x + y\|^2 + \|x - y\|^2 = 2(\|x\|^2 + \|y\|^2)$.` },
      { q: r`Comment caractériser le projeté $p$ de $x$ sur un convexe fermé $C$ non vide ?`, a: r`$p$ est l'unique point de $C$ tel que $\text{Re}\,\langle x - p, y - p \rangle \le 0$ pour tout $y \in C$.` },
      { q: r`Énoncer le théorème de représentation de Riesz.`, a: r`Pour toute forme linéaire continue $\varphi$ sur un espace de Hilbert $H$, il existe un unique $y \in H$ tel que $\varphi(x) = \langle x, y \rangle$ pour tout $x$, et $\|\varphi\| = \|y\|$.` },
      { q: r`Énoncer le théorème du point fixe de Picard.`, a: r`Une application contractante d'un espace métrique complet non vide dans lui-même a un unique point fixe, limite de toute suite $x_{n+1} = f(x_n)$.` },
      { q: r`Énoncer la version locale du théorème de Cauchy-Lipschitz.`, a: r`Si $f$ est continue et localement lipschitzienne en $y$ sur un ouvert $U$, tout problème de Cauchy de données dans $U$ a une unique solution maximale, définie sur un intervalle ouvert.` },
      { q: r`Comment une solution maximale de $y' = f(t, y)$ sur $I \times \mathbb{R}^n$ peut-elle s'arrêter avant le bord de $I$ ?`, a: r`En explosant : si elle est définie sur $]\alpha ; \beta[$ avec $\beta < \sup I$, alors $\|y(t)\| \to +\infty$ quand $t \to \beta^-$.` },
      { q: r`Énoncer le théorème de Baire.`, a: r`Dans un espace métrique complet, toute intersection dénombrable d'ouverts denses est dense.` }
    ]
  };
})();
