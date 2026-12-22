/**
 * Agrégation, chapitre 17 : intégration (théorèmes de convergence, intégrales à paramètre, espaces L^p).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-17';

  const COURSE = {
    title: r`AG-17 : Intégration, théorèmes de convergence, intégrales à paramètre et espaces $L^p$`,
    domain: 'Analyse',
    scope: 'both',
    objectives: [
      r`Justifier l'interversion d'une limite, d'une somme ou d'une dérivée avec une intégrale.`,
      r`Étudier une fonction définie par une intégrale : définition, continuité, dérivabilité, comportement aux bornes.`,
      r`Calculer une intégrale multiple par le théorème de Fubini ou par un changement de variables.`,
      r`Manier les espaces $L^p$ : inégalité de Hölder, complétude, parties denses.`,
      r`Régulariser une fonction par convolution et en tirer des résultats de densité.`
    ],
    keyPoints: [
      {
        title: '1. Tribus, mesures, fonctions mesurables',
        scope: 'externe',
        content: r`Une **tribu** sur $X$ est un ensemble de parties contenant $X$, stable par complémentaire et par réunion dénombrable. La tribu **borélienne** est engendrée par les ouverts. Une **mesure** positive est une application $\mu$ à valeurs dans $[0 ; +\infty]$, nulle en $\varnothing$ et additive sur les réunions **dénombrables** disjointes.
• Continuité : $\mu(\bigcup A_n) = \lim \mu(A_n)$ si $(A_n)$ est croissante ; $\mu(\bigcap A_n) = \lim \mu(A_n)$ si $(A_n)$ est décroissante **et** $\mu(A_0) < +\infty$. Contre-exemple sans cette hypothèse : $A_n = [n ; +\infty[$.
• **Mesure de Lebesgue** sur $\mathbb{R}^d$ : l'unique mesure borélienne invariante par translation qui donne la mesure $1$ au cube $[0 ; 1]^d$. Mesure de comptage sur $\mathbb{N}$ : l'intégrale est la somme d'une série.
• Une fonction est **mesurable** si l'image réciproque de tout borélien est mesurable. Une limite simple de fonctions mesurables est mesurable. Toute fonction mesurable positive est limite simple croissante de fonctions **étagées** positives.
• Un ensemble **négligeable** est contenu dans un ensemble de mesure nulle. Toute partie dénombrable de $\mathbb{R}$ est négligeable, mais il existe des parties négligeables non dénombrables, comme l'ensemble de Cantor.`
      },
      {
        title: '2. Intégrale de Lebesgue, convergence monotone, lemme de Fatou',
        scope: 'externe',
        content: r`L'intégrale est définie pour les fonctions étagées positives, puis pour $f \geq 0$ mesurable comme borne supérieure des intégrales des fonctions étagées $s$ telles que $0 \leq s \leq f$ (elle peut valoir $+\infty$), puis pour $f$ **intégrable**, c'est-à-dire mesurable avec $\int |f|\,d\mu < +\infty$.
**Convergence monotone (Beppo Levi).** Si $(f_n)$ est une suite **croissante** de fonctions mesurables **positives**, alors $\int \lim f_n\,d\mu = \lim \int f_n\,d\mu$. En particulier, pour $u_n \geq 0$ mesurables, $\int \sum u_n = \sum \int u_n$.
**Lemme de Fatou.** Si $f_n \geq 0$ sont mesurables, $\int \liminf f_n\,d\mu \leq \liminf \int f_n\,d\mu$. L'inégalité peut être stricte : $f_n = \mathbf{1}_{[n ; n+1]}$.
• Pour $f \geq 0$, $\int f\,d\mu = 0$ si et seulement si $f = 0$ presque partout ; si $\int f\,d\mu < +\infty$, alors $f < +\infty$ presque partout.
• **Markov :** $\mu(\{f \geq a\}) \leq \frac1a\int f\,d\mu$ pour $a > 0$ et $f \geq 0$.
• **Lien avec Riemann.** Une fonction Riemann-intégrable sur un segment est Lebesgue-intégrable (pour la tribu complétée), avec la même intégrale. La fonction $\mathbf{1}_{\mathbb{Q} \cap [0 ; 1]}$ est Lebesgue-intégrable, d'intégrale nulle, sans être Riemann-intégrable.`
      },
      {
        title: '3. Intégrales sur un intervalle quelconque',
        content: r`Soit $f$ continue par morceaux sur un intervalle $I$. Elle est **intégrable** sur $I$ si $\int_I |f| < +\infty$. L'intégrale $\int_a^{+\infty} f$ est **convergente** si $\int_a^x f$ a une limite finie quand $x \to +\infty$ ; toute fonction intégrable a une intégrale convergente, mais la réciproque est fausse : $\int_0^{+\infty}\frac{\sin t}{t}\,dt$ converge sans que $\frac{\sin t}{t}$ soit intégrable (intégrale **semi-convergente**).
**Références.** $t^{-a}$ est intégrable sur $[1 ; +\infty[$ si et seulement si $a > 1$, et sur $]0 ; 1]$ si et seulement si $a < 1$.
**Comparaison.** Si $f = O(g)$ en $+\infty$ avec $g \geq 0$ intégrable, alors $f$ est intégrable au voisinage de $+\infty$. Si $f \sim g$ avec $g$ de **signe constant**, les intégrales sont de même nature. Le signe est indispensable : $\frac{\sin t}{\sqrt t}$ et $\frac{\sin t}{\sqrt t} + \frac{\sin^2 t}{t}$ sont équivalentes en $+\infty$ (la seconde est la première multipliée par $1 + \frac{\sin t}{\sqrt t}$), mais l'intégrale de la première converge et celle de la seconde diverge.
**Piège.** Une fonction continue, positive et intégrable sur $[0 ; +\infty[$ ne tend pas forcément vers $0$, et peut même ne pas être bornée : des pics de hauteur $n$ et de largeur $\frac{1}{n^3}$ autour des entiers $n$ conviennent. En revanche, si $f$ est intégrable et uniformément continue, ou intégrable et décroissante, elle tend vers $0$.
**Outils.** Intégration par parties (en intégrant d'abord sur un segment), changement de variable $\mathcal{C}^1$ bijectif, critère de Cauchy.`
      },
      {
        title: '4. Convergence dominée et intégration terme à terme',
        content: r`**Théorème de convergence dominée.** Soit $(f_n)$ une suite de fonctions mesurables (à l'interne : continues par morceaux) sur $I$ telle que
• $f_n(t) \to f(t)$ pour presque tout $t \in I$ ($f$ étant continue par morceaux à l'interne) ;
• il existe $g$ **intégrable** sur $I$, **indépendante de $n$**, telle que $|f_n| \leq g$ pour tout $n$.
Alors les $f_n$ et $f$ sont intégrables, $\int_I |f_n - f| \to 0$ et $\int_I f_n \to \int_I f$.
**Intégration terme à terme.** Si $\sum \int_I |u_n| < +\infty$, alors $\sum u_n$ converge presque partout vers une fonction intégrable et $\int_I \sum u_n = \sum \int_I u_n$. (À l'interne, on suppose en outre la convergence simple de la série vers une fonction continue par morceaux.)
**Trois contre-exemples à connaître**, tous de limite simple nulle et d'intégrale $1$ : le pic $n\mathbf{1}_{]0 ; 1/n[}$, la bosse glissante $\mathbf{1}_{[n ; n+1]}$, l'étalement $\frac1n\mathbf{1}_{[0 ; n]}$. Dans le dernier, la convergence est même **uniforme** sur $\mathbb{R}$ : la convergence uniforme ne suffit que sur un intervalle borné.
**Domaine variable.** Si l'intervalle d'intégration dépend de $n$, on l'intègre dans la fonction par une indicatrice, par exemple $f_n(t) = \left(1 - \frac tn\right)^n\mathbf{1}_{[0 ; n]}(t) \leq e^{-t}$.
**Quand la domination échoue**, on dispose d'autres moyens : convergence monotone, encadrement, intégration par parties, étude directe du reste.`
      },
      {
        title: '5. Intégrales dépendant d\'un paramètre',
        content: r`Soit $F(x) = \int_I f(x, t)\,dt$, pour $x$ dans un intervalle $X$ (ou, pour la continuité, dans un espace métrique).
**Continuité.** Si $f(x, \cdot)$ est mesurable pour tout $x$, si $f(\cdot, t)$ est continue pour (presque) tout $t$, et s'il existe $g$ intégrable telle que $|f(x, t)| \leq g(t)$ pour tous $x, t$, alors $F$ est définie et continue sur $X$.
**Dérivation.** Si $f(x, \cdot)$ est intégrable pour tout $x \in X$, si $\frac{\partial f}{\partial x}$ existe sur $X \times I$ (continue en $x$ pour obtenir $F$ de classe $\mathcal{C}^1$) et si $\left|\frac{\partial f}{\partial x}(x, t)\right| \leq h(t)$ avec $h$ intégrable, alors $F$ est dérivable et $F'(x) = \int_I \frac{\partial f}{\partial x}(x, t)\,dt$.
• La domination porte sur la **dérivée**, uniformément en $x$. Comme la continuité et la dérivabilité sont locales, il suffit de l'établir **au voisinage de chaque point**, par exemple sur tout segment $[a ; b] \subset X$.
• Pour la classe $\mathcal{C}^k$, on domine localement les dérivées partielles jusqu'à l'ordre $k$.
• **Paramètre complexe** (hors programme interne) : si $f(\cdot, t)$ est holomorphe sur un ouvert et $|f(z, t)| \leq g(t)$ sur tout compact, $F$ est holomorphe. Aucune hypothèse sur la dérivée n'est nécessaire.
**Sans domination, tout peut arriver.** Pour $f(x, t) = |x|e^{-|x|t}$ sur $[0 ; +\infty[$, on a $F(0) = 0$ et $F(x) = 1$ pour $x \neq 0$.
**Plan d'étude.** Domaine de définition, continuité, dérivabilité, sens de variation, limites et équivalents aux bornes, éventuellement équation différentielle ou fonctionnelle.`
      },
      {
        title: '6. Fonction Gamma, transformée de Laplace',
        content: r`Pour $x > 0$, $\Gamma(x) = \int_0^{+\infty}t^{x-1}e^{-t}\,dt$. La fonction $\Gamma$ est de classe $\mathcal{C}^\infty$ sur $]0 ; +\infty[$, et $\Gamma^{(k)}(x) = \int_0^{+\infty}(\ln t)^k t^{x-1}e^{-t}\,dt$. Domination sur $[a ; b]$ : $t^{x-1} \leq t^{a-1} + t^{b-1}$.
• $\Gamma(x + 1) = x\Gamma(x)$, $\Gamma(n + 1) = n!$, $\Gamma\left(\frac12\right) = \sqrt\pi$, $\Gamma\left(n + \frac12\right) = \frac{(2n)!}{4^n n!}\sqrt\pi$.
• $\Gamma(x) \sim \frac1x$ en $0^+$ ; **Stirling** : $\Gamma(x + 1) \sim \sqrt{2\pi x}\left(\frac xe\right)^x$ en $+\infty$.
• $\ln\Gamma$ est convexe (Cauchy-Schwarz ou Hölder). La fonction $\Gamma$ est l'unique fonction $f : {]0 ; +\infty[} \to {]0 ; +\infty[}$ logarithmiquement convexe telle que $f(1) = 1$ et $f(x + 1) = xf(x)$.
• **Fonction bêta** : $\int_0^1 t^{x-1}(1 - t)^{y-1}\,dt = \frac{\Gamma(x)\Gamma(y)}{\Gamma(x + y)}$ pour $x, y > 0$.
**Transformée de Laplace.** Si $f$ est continue par morceaux sur $[0 ; +\infty[$ et $|f(t)| \leq Ce^{\sigma t}$, alors $\mathcal{L}f(x) = \int_0^{+\infty}f(t)e^{-xt}\,dt$ est de classe $\mathcal{C}^\infty$ sur $]\sigma ; +\infty[$ et tend vers $0$ en $+\infty$. Si $f$ est continue en $0$, $x\mathcal{L}f(x) \to f(0)$ quand $x \to +\infty$ (poser $s = xt$).`
      },
      {
        title: '7. Théorèmes de Fubini, changement de variables',
        content: r`**Tonelli.** Si $f \geq 0$ est mesurable (à l'interne : continue) sur $\mathbb{R}^p \times \mathbb{R}^q$, on peut toujours intégrer dans l'ordre que l'on veut (les valeurs peuvent être $+\infty$).
**Fubini.** Si $f$ est intégrable sur $\mathbb{R}^p \times \mathbb{R}^q$, l'intégrale double est égale aux deux intégrales itérées. En pratique, on applique d'abord Tonelli à $|f|$ pour prouver l'intégrabilité.
**Contre-exemple.** Sur $]0 ; 1[^2$, $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ a pour intégrales itérées $\frac\pi4$ et $-\frac\pi4$ : elle n'est pas intégrable.
**Changement de variables.** Si $\Phi : U \to V$ est un $\mathcal{C}^1$-**difféomorphisme** entre ouverts de $\mathbb{R}^d$, alors, pour $f$ positive ou intégrable,
$$\int_V f(y)\,dy = \int_U f(\Phi(x))\,|\det J_\Phi(x)|\,dx.$$
• **Polaires** : $dx\,dy = r\,dr\,d\theta$, de $]0 ; +\infty[ \times {]-\pi ; \pi[}$ sur le plan privé d'une demi-droite, négligeable.
• **Sphériques** : $dx\,dy\,dz = r^2\sin\varphi\,dr\,d\varphi\,d\theta$, avec $\varphi \in {]0 ; \pi[}$ l'angle avec l'axe $Oz$.
• **Linéaire** : $\operatorname{vol}(A(E)) = |\det A|\operatorname{vol}(E)$.
**Exemples.** $\left(\int_{\mathbb{R}}e^{-x^2}\,dx\right)^2 = \int_0^{2\pi}\int_0^{+\infty}e^{-r^2}r\,dr\,d\theta = \pi$. Volume de la boule de rayon $R$ de $\mathbb{R}^3$ : $\frac43\pi R^3$. Pour $S$ symétrique définie positive, $\int_{\mathbb{R}^d}e^{-\langle Sx, x\rangle}\,dx = \frac{\pi^{d/2}}{\sqrt{\det S}}$.`
      },
      {
        title: r`8. Espaces $L^p$`,
        scope: 'externe',
        content: r`Pour $1 \leq p < +\infty$, $L^p(\mu)$ est l'espace des fonctions mesurables telles que $\int |f|^p\,d\mu < +\infty$, modulo l'égalité presque partout, muni de $\|f\|_p = \left(\int |f|^p\,d\mu\right)^{1/p}$ ; $L^\infty(\mu)$ est celui des fonctions essentiellement bornées.
**Hölder.** Si $\frac1p + \frac1q = 1$, alors $\int |fg|\,d\mu \leq \|f\|_p\|g\|_q$. **Minkowski :** $\|f + g\|_p \leq \|f\|_p + \|g\|_p$.
**Riesz-Fischer.** $L^p(\mu)$ est complet pour $1 \leq p \leq +\infty$, et toute suite convergente dans $L^p$ a une **sous-suite** qui converge presque partout. $L^2(\mu)$ est un espace de Hilbert.
**Inclusions.** Si $\mu(X) < +\infty$ et $p \leq q$, alors $L^q \subset L^p$, avec $\|f\|_p \leq \mu(X)^{\frac1p - \frac1q}\|f\|_q$. Pour les suites, c'est l'inverse : $\ell^p \subset \ell^q$. Sur $\mathbb{R}$, aucune inclusion n'a lieu entre $L^1$ et $L^2$ : comparer $\frac{1}{1 + |x|}$ et $\frac{e^{-|x|}}{\sqrt{|x|}}$.
**Densité.** Pour $p < +\infty$, les fonctions étagées intégrables, les fonctions continues à support compact et les fonctions $\mathcal{C}^\infty$ à support compact sont denses dans $L^p(\mathbb{R}^d)$. C'est faux pour $p = +\infty$ : une limite uniforme de fonctions continues est continue.
**Modes de convergence.** La convergence dans $L^p$ n'entraîne pas la convergence presque partout de la suite entière (suite des indicatrices des intervalles $[\frac{j}{2^k} ; \frac{j+1}{2^k}]$, parcourus successivement).`
      },
      {
        title: '9. Convolution et régularisation',
        scope: 'externe',
        content: r`Lorsque cela a un sens, $(f * g)(x) = \int_{\mathbb{R}^d}f(x - y)g(y)\,dy$. Ce produit est commutatif et associatif.
• **$L^1 * L^p$.** Si $f \in L^1$ et $g \in L^p$ ($1 \leq p \leq +\infty$), $f * g$ est définie presque partout, appartient à $L^p$ et $\|f * g\|_p \leq \|f\|_1\|g\|_p$. Ainsi $L^1(\mathbb{R}^d)$ est une algèbre de Banach commutative.
• **$L^p * L^q$, exposants conjugués.** $f * g$ est définie partout, bornée par $\|f\|_p\|g\|_q$ et uniformément continue.
• **Support** : $\operatorname{supp}(f * g) \subset \overline{\operatorname{supp}f + \operatorname{supp}g}$.
• **Régularité** : si $f$ est localement intégrable et $\varphi \in \mathcal{C}_c^k$, alors $f * \varphi$ est de classe $\mathcal{C}^k$ et $\partial^\alpha(f * \varphi) = f * \partial^\alpha\varphi$ pour $|\alpha| \leq k$.
**Approximation de l'unité.** Une suite $(\rho_n)$ de fonctions positives, d'intégrale $1$, telle que $\int_{|x| \geq \delta}\rho_n \to 0$ pour tout $\delta > 0$. Alors $f * \rho_n \to f$ dans $L^p$ si $f \in L^p$, **$p < +\infty$**, et uniformément si $f$ est bornée et uniformément continue. Exemple : $\rho_n(x) = n^d\rho(nx)$.
**Pas d'élément neutre.** Si $e \in L^1(\mathbb{R}^d)$ vérifiait $e * f = f$ pour toute $f \in L^1$, on aurait $e * \rho = \rho$ pour des fonctions $\rho$ bornées non continues ; or $e * \rho$ est continue lorsque $e \in L^1$ et $\rho \in L^\infty$.`
      },
      {
        title: '10. Panorama des méthodes de calcul',
        content: r`| Méthode | Exemple type |
| --- | --- |
| Primitive, parties, changement de variable | $\int_0^{+\infty}t^n e^{-t}\,dt = n!$ |
| Développement en série, puis interversion | $\int_0^{+\infty}\frac{t}{e^t - 1}\,dt = \frac{\pi^2}{6}$ |
| Dérivation par rapport à un paramètre | $\int_0^1\frac{t^x - 1}{\ln t}\,dt = \ln(1 + x)$, $x > -1$ |
| Intégrale double et Fubini | $\int_0^{+\infty}\frac{e^{-at} - e^{-bt}}{t}\,dt = \ln\frac ba$, $a, b > 0$ |
| Coordonnées polaires | $\int_{\mathbb{R}}e^{-x^2}\,dx = \sqrt\pi$ |
| Équation différentielle vérifiée par $F$ | $\int_{\mathbb{R}}e^{-t^2/2}\cos(xt)\,dt = \sqrt{2\pi}\,e^{-x^2/2}$ |
| Sommes de Riemann | $\int_0^\pi\ln(1 - 2x\cos t + x^2)\,dt = 2\pi\ln x$, $x > 1$ |

À l'externe s'ajoutent le théorème des résidus et la formule de Plancherel. Quand aucune forme explicite n'est accessible, on se tourne vers le calcul approché (rectangles, trapèzes, Simpson, Gauss, Monte-Carlo), avec une majoration de l'erreur.
**Bon réflexe.** Contrôler chaque résultat : signe, ordre de grandeur, cas particulier du paramètre, comportement quand le paramètre tend vers une borne.`
      }
    ],
    methods: [
      {
        title: 'Justifier une interversion de limite et d\'intégrale',
        example: r`Limite de $I_n = \displaystyle\int_0^{\sqrt n}\left(1 - \frac{t^2}{n}\right)^n dt$.`,
        steps: [
          r`**1. Se ramener à un domaine fixe.** On pose $f_n(t) = \left(1 - \frac{t^2}{n}\right)^n$ si $0 \leq t \leq \sqrt n$ et $f_n(t) = 0$ si $t > \sqrt n$. Alors $I_n = \int_0^{+\infty}f_n(t)\,dt$, et $f_n$ est continue sur $[0 ; +\infty[$.`,
          r`**2. Convergence simple.** Soit $t \geq 0$ fixé. Pour $n > t^2$, $f_n(t) = \exp\left(n\ln\left(1 - \frac{t^2}{n}\right)\right) \to e^{-t^2}$, car $n\ln\left(1 - \frac{t^2}{n}\right) \sim -t^2$ si $t \neq 0$ (et $f_n(0) = 1$).`,
          r`**3. Domination.** Pour $0 \leq t < \sqrt n$, l'inégalité $\ln(1 + u) \leq u$, valable pour $u > -1$, donne $0 \leq f_n(t) \leq e^{-t^2}$. C'est vrai aussi pour $t \geq \sqrt n$. La fonction $t \mapsto e^{-t^2}$ est intégrable et ne dépend pas de $n$.`,
          r`**4. Conclusion.** Par convergence dominée, $I_n \to \int_0^{+\infty}e^{-t^2}\,dt = \frac{\sqrt\pi}{2}$.`,
          r`**5. Prolongement.** En posant $t = \sqrt n\cos\theta$, $I_n = \sqrt n\int_0^{\pi/2}\sin^{2n+1}\theta\,d\theta$ : on retrouve l'équivalent $\sqrt{\frac{\pi}{4n}}$ des intégrales de Wallis d'indice $2n + 1$.`
        ]
      },
      {
        title: 'Étudier une fonction définie par une intégrale',
        example: r`$F(x) = \displaystyle\int_0^{+\infty}\frac{e^{-xt^2}}{1 + t^2}\,dt$.`,
        steps: [
          r`**1. Définition et continuité.** Pour $x \geq 0$, $0 \leq \frac{e^{-xt^2}}{1 + t^2} \leq \frac{1}{1 + t^2}$, intégrable et indépendante de $x$ : $F$ est définie et continue sur $[0 ; +\infty[$, avec $F(0) = \frac\pi2$. Pour $x < 0$, l'intégrande tend vers $+\infty$ : l'intégrale diverge.`,
          r`**2. Dérivabilité sur $]0 ; +\infty[$.** La dérivée partielle en $x$ est $-\frac{t^2}{1 + t^2}e^{-xt^2}$. Sur $[a ; +\infty[$, avec $a > 0$, elle est dominée par $e^{-at^2}$. Donc $F$ est de classe $\mathcal{C}^1$ sur $[a ; +\infty[$ pour tout $a > 0$, donc sur $]0 ; +\infty[$.`,
          r`**3. Équation différentielle.** $F(x) - F'(x) = \int_0^{+\infty}e^{-xt^2}\,dt = \frac12\sqrt{\frac\pi x}$ pour $x > 0$.`,
          r`**4. Limite et équivalent en $+\infty$.** On pose $s = \sqrt x\,t$ : $\sqrt x\,F(x) = \int_0^{+\infty}\frac{e^{-s^2}}{1 + s^2/x}\,ds \to \frac{\sqrt\pi}{2}$ par convergence dominée (par $e^{-s^2}$). Donc $F(x) \sim \frac12\sqrt{\frac\pi x}$.`,
          r`**5. Comportement en $0$.** D'après 3, $F'(x) = F(x) - \frac12\sqrt{\frac\pi x} \to -\infty$ quand $x \to 0^+$ : $F$ n'est pas dérivable en $0$, et sa courbe y a une demi-tangente verticale. L'absence de domination de la dérivée près de $0$ n'était donc pas un défaut de méthode.`,
          r`**À noter.** On ne domine jamais « sur $]0 ; +\infty[$ » d'un seul coup quand c'est impossible : on se place sur $[a ; +\infty[$, puis on fait varier $a$.`
        ]
      },
      {
        title: 'Calculer une intégrale double par changement de variables',
        example: r`$J = \displaystyle\iint_D x^2y^2\,dx\,dy$, où $D = \{(x, y) : x > 0,\ y > 0,\ 1 < xy < 2,\ x < y < 3x\}$.`,
        steps: [
          r`**1. Choisir les variables d'après le domaine.** Les bornes portent sur $u = xy$ et $v = \frac yx$ : $D$ devient le rectangle $R = {]1 ; 2[} \times {]1 ; 3[}$.`,
          r`**2. Vérifier le difféomorphisme.** Pour $u, v > 0$, on trouve $x = \sqrt{\frac uv}$ et $y = \sqrt{uv}$ : l'application $(x, y) \mapsto (u, v)$ est une bijection de $D$ sur $R$, de classe $\mathcal{C}^1$ ainsi que sa réciproque.`,
          r`**3. Calculer le jacobien.** $\det\begin{pmatrix} y & x \\ -\frac{y}{x^2} & \frac1x \end{pmatrix} = \frac yx + \frac yx = 2v$. Donc $du\,dv = 2v\,dx\,dy$, soit $dx\,dy = \frac{du\,dv}{2v}$.`,
          r`**4. Intégrer.** $J = \int_1^2\int_1^3 u^2\,\frac{dv}{2v}\,du = \frac73 \times \frac{\ln 3}{2} = \frac{7\ln 3}{6} \approx 1{,}282$.`,
          [
            '**5. Contrôle numérique**, dans les coordonnées de départ.',
            '',
            '```python',
            'from math import log, sqrt',
            'from scipy.integrate import dblquad',
            '',
            '# dblquad intègre f(y, x), y entre deux fonctions de x',
            'J, err = dblquad(lambda y, x: (x * y)**2, 1 / sqrt(3), sqrt(2),',
            '                 lambda x: max(x, 1 / x), lambda x: min(3 * x, 2 / x))',
            'print(J, 7 * log(3) / 6)',
            '```'
          ].join('\n')
        ]
      }
    ],
    developments: [
      {
        title: r`Théorème de Riesz-Fischer : complétude des espaces $L^p$`,
        scope: 'externe',
        lessons: agregLecons([201, 205, 208, 234], []),
        statement: r`Soit $(X, \mathcal{A}, \mu)$ un espace mesuré et $p \in [1 ; +\infty]$. L'espace $L^p(\mu)$ est complet. De plus, si $f_n \to f$ dans $L^p(\mu)$, il existe une sous-suite de $(f_n)$ qui converge vers $f$ presque partout.`,
        proof: r`**Cas $1 \leq p < +\infty$.** Soit $(f_n)$ une suite de Cauchy de $L^p$.

*Étape 1 : une sous-suite rapide.* On choisit par récurrence des indices $n_1 < n_2 < \cdots$ tels que $\|f_n - f_m\|_p \leq 2^{-k}$ pour tous $n, m \geq n_k$. En particulier, $\|f_{n_{k+1}} - f_{n_k}\|_p \leq 2^{-k}$ pour tout $k \geq 1$. On fixe des représentants et on pose, à valeurs dans $[0 ; +\infty]$,
$$g_N = \sum_{k=1}^N |f_{n_{k+1}} - f_{n_k}|, \qquad g = \sum_{k=1}^{+\infty}|f_{n_{k+1}} - f_{n_k}|.$$

*Étape 2 : $g \in L^p$.* L'inégalité de Minkowski donne $\|g_N\|_p \leq \sum_{k=1}^N 2^{-k} \leq 1$. La suite $(g_N^p)$ est croissante, positive et converge vers $g^p$. Par convergence monotone, $\int g^p\,d\mu = \lim_N \int g_N^p\,d\mu \leq 1$. Donc $g < +\infty$ presque partout.

*Étape 3 : construction de la limite.* En tout point $x$ où $g(x) < +\infty$, la série de terme général $f_{n_{k+1}}(x) - f_{n_k}(x)$ converge absolument, donc la suite $(f_{n_k}(x))_k$ converge. On note $f(x)$ sa limite, et on pose $f(x) = 0$ aux autres points, qui forment un ensemble mesurable négligeable. La fonction $f$ est mesurable. Pour $k \geq 1$ et presque tout $x$,
$$|f(x) - f_{n_k}(x)| = \left|\sum_{j=k}^{+\infty}\big(f_{n_{j+1}}(x) - f_{n_j}(x)\big)\right| \leq g(x).$$
En particulier $|f| \leq |f_{n_1}| + g$, donc $f \in L^p$.

*Étape 4 : convergence dans $L^p$.* La suite $|f - f_{n_k}|^p$ converge vers $0$ presque partout et elle est dominée par $g^p$, intégrable : par convergence dominée, $\|f - f_{n_k}\|_p \to 0$. Ainsi, la suite de Cauchy $(f_n)$ a une valeur d'adhérence dans $L^p$ : elle converge vers $f$. Plus précisément, pour $n \geq n_k$, $\|f_n - f\|_p \leq \|f_n - f_{n_k}\|_p + \|f_{n_k} - f\|_p \leq 2^{-k} + \|f_{n_k} - f\|_p$.

**Cas $p = +\infty$.** Soit $(f_n)$ une suite de Cauchy de $L^\infty$. Pour tous $n, m$, l'ensemble $A_{n, m} = \{|f_n - f_m| > \|f_n - f_m\|_\infty\}$ est négligeable, ainsi que la réunion dénombrable $A$ des $A_{n, m}$ et des $\{|f_n| > \|f_n\|_\infty\}$. Sur $X \setminus A$, $(f_n)$ est uniformément de Cauchy : elle y converge uniformément vers une fonction $f$, bornée et mesurable, que l'on prolonge par $0$ sur $A$. Alors $\|f_n - f\|_\infty \leq \sup_{X \setminus A}|f_n - f| \to 0$, et la convergence a lieu presque partout.

**Sous-suite convergeant presque partout.** Supposons $f_n \to h$ dans $L^p$, $p < +\infty$. La suite $(f_n)$ est de Cauchy. L'étape 3 fournit une sous-suite qui converge presque partout vers une fonction $f$, qui est aussi la limite de $(f_n)$ dans $L^p$. Par unicité de la limite, $f = h$ presque partout. $\blacksquare$`,
        tips: [
          r`Le schéma « série normalement convergente, donc convergente » est exactement le critère de complétude par les séries absolument convergentes : le dire éclaire la preuve.`,
          r`Avoir un exemple où la suite entière ne converge en **aucun** point : les indicatrices des intervalles $[\frac{j}{2^k} ; \frac{j+1}{2^k}]$, $0 \leq j < 2^k$, parcourus successivement, dans $L^p([0 ; 1])$.`,
          r`Conséquence utile : si $f_n \to f$ dans $L^p$ et $f_n \to h$ presque partout, alors $f = h$ presque partout.`
        ]
      },
      {
        title: r`Régularisation par convolution et densité de $\mathcal{C}_c^\infty$ dans $L^p$`,
        scope: 'externe',
        lessons: agregLecons([201, 209, 234], []),
        statement: r`Soit $1 \leq p < +\infty$ et $\rho \in \mathcal{C}^\infty(\mathbb{R}^d)$, positive, d'intégrale $1$, nulle hors de la boule unité fermée. Pour $n \geq 1$, on pose $\rho_n(x) = n^d\rho(nx)$. Pour $f \in L^p(\mathbb{R}^d)$ et $y \in \mathbb{R}^d$, on note $\tau_yf(x) = f(x - y)$.
**1.** $\|\tau_yf - f\|_p \to 0$ quand $y \to 0$.
**2.** $f * \rho_n$ est de classe $\mathcal{C}^\infty$, appartient à $L^p(\mathbb{R}^d)$, et $\|f * \rho_n - f\|_p \to 0$.
**3.** L'espace $\mathcal{C}_c^\infty(\mathbb{R}^d)$ des fonctions de classe $\mathcal{C}^\infty$ à support compact est dense dans $L^p(\mathbb{R}^d)$.
**4.** Si $f \in L^p(\mathbb{R}^d)$ vérifie $\int f\varphi = 0$ pour toute $\varphi \in \mathcal{C}_c^\infty(\mathbb{R}^d)$, alors $f = 0$ presque partout.
On admet la densité dans $L^p(\mathbb{R}^d)$ de l'espace $\mathcal{C}_c(\mathbb{R}^d)$ des fonctions continues à support compact.`,
        proof: r`Une telle fonction $\rho$ existe : $\rho(x) = c\exp\left(-\frac{1}{1 - |x|^2}\right)$ si $|x| < 1$ et $\rho(x) = 0$ sinon, où $c > 0$ est choisi pour que $\int\rho = 1$. Le changement de variable $z = nx$ montre que $\int\rho_n = 1$ ; de plus, $\rho_n$ est nulle hors de $\overline{B}(0, \frac1n)$.

**1.** Soit $\varepsilon > 0$ et $g \in \mathcal{C}_c(\mathbb{R}^d)$ telle que $\|f - g\|_p \leq \varepsilon$. La mesure de Lebesgue est invariante par translation, donc $\|\tau_yf - \tau_yg\|_p = \|f - g\|_p$ et
$$\|\tau_yf - f\|_p \leq \|\tau_y(f - g)\|_p + \|\tau_yg - g\|_p + \|g - f\|_p \leq 2\varepsilon + \|\tau_yg - g\|_p.$$
Soit $R$ tel que $g$ soit nulle hors de $B(0, R)$. Pour $|y| \leq 1$, $\tau_yg - g$ est nulle hors de $B(0, R + 1)$, donc
$$\|\tau_yg - g\|_p \leq \operatorname{vol}(B(0, R + 1))^{1/p}\sup_x|g(x - y) - g(x)|.$$
La fonction $g$, continue à support compact, est uniformément continue (Heine) : cette borne supérieure tend vers $0$ quand $y \to 0$. Donc $\|\tau_yf - f\|_p \leq 3\varepsilon$ pour $|y|$ assez petit.

**2.** *Régularité.* Par l'inégalité de Hölder, $f$ est intégrable sur toute boule. Pour tout $x$, $(f * \rho_n)(x) = \int f(y)\rho_n(x - y)\,dy$ est donc bien définie. Soit $R > 0$. Pour $|x| < R$ et tout multi-indice $\alpha$, $|f(y)\,\partial^\alpha\rho_n(x - y)| \leq \|\partial^\alpha\rho_n\|_\infty|f(y)|\mathbf{1}_{|y| \leq R + 1}$, fonction intégrable de $y$ et indépendante de $x$. Le théorème de dérivation sous le signe intégral, appliqué de proche en proche, montre que $f * \rho_n$ est de classe $\mathcal{C}^\infty$ sur $B(0, R)$, pour tout $R$.

*Convergence.* Comme $\int\rho_n = 1$, $(f * \rho_n)(x) - f(x) = \int(f(x - y) - f(x))\rho_n(y)\,dy$. L'inégalité de Hölder pour la mesure de probabilité $\rho_n(y)\,dy$ donne
$$|(f * \rho_n)(x) - f(x)|^p \leq \int|f(x - y) - f(x)|^p\rho_n(y)\,dy.$$
On intègre en $x$ et on applique le théorème de Tonelli :
$$\|f * \rho_n - f\|_p^p \leq \int\rho_n(y)\,\|\tau_yf - f\|_p^p\,dy \leq \sup_{|y| \leq 1/n}\|\tau_yf - f\|_p^p,$$
qui tend vers $0$ d'après 1. En particulier, $f * \rho_n - f \in L^p$, donc $f * \rho_n \in L^p$.

**3.** Soit $f \in L^p$ et $\varepsilon > 0$. On choisit $g \in \mathcal{C}_c(\mathbb{R}^d)$ telle que $\|f - g\|_p \leq \varepsilon$. La fonction $g * \rho_n$ est de classe $\mathcal{C}^\infty$ ; si $g$ est nulle hors de $\overline{B}(0, R)$, alors $g * \rho_n$ est nulle hors de $\overline{B}(0, R + \frac1n)$ : son support est compact. D'après 2, $\|g * \rho_n - g\|_p \leq \varepsilon$ pour $n$ assez grand, donc $\|f - g * \rho_n\|_p \leq 2\varepsilon$.

**4.** Pour $x \in \mathbb{R}^d$ et $n \geq 1$, la fonction $\varphi : y \mapsto \rho_n(x - y)$ appartient à $\mathcal{C}_c^\infty(\mathbb{R}^d)$, donc $(f * \rho_n)(x) = \int f\varphi = 0$. Ainsi $f * \rho_n = 0$ pour tout $n$ et, d'après 2, $\|f\|_p = 0$. $\blacksquare$`,
        tips: [
          r`La fonction de départ n'a pas de support compact en général : ne pas affirmer que $f * \rho_n$ en a un. C'est pourquoi l'étape 3 passe par $g$.`,
          r`Savoir expliquer l'échec pour $p = +\infty$ : pour $f = \mathbf{1}_{[0 ; +\infty[}$, $\|\tau_yf - f\|_\infty = 1$ pour tout $y \neq 0$.`,
          r`Application rapide : le lemme de Riemann-Lebesgue. Pour $f \in \mathcal{C}_c^\infty(\mathbb{R})$, une intégration par parties donne $\int f(x)e^{-ix\xi}\,dx = O\left(\frac{1}{|\xi|}\right)$ ; la densité étend la limite nulle à $L^1(\mathbb{R})$.`
        ]
      },
      {
        title: 'Intégrale de Dirichlet par transformée de Laplace',
        lessons: agregLecons([235, 236, 239], [215, 216, 417, 420]),
        statement: r`Pour $x \geq 0$, on pose $F(x) = \displaystyle\int_0^{+\infty}e^{-xt}\,\frac{\sin t}{t}\,dt$. Alors $F$ est bien définie et continue sur $[0 ; +\infty[$, et $F(x) = \dfrac\pi2 - \arctan x$ pour tout $x \geq 0$. En particulier,
$$\int_0^{+\infty}\frac{\sin t}{t}\,dt = \frac\pi2.$$`,
        proof: r`On prolonge $s(t) = \frac{\sin t}{t}$ par $s(0) = 1$ : c'est une fonction continue sur $[0 ; +\infty[$ et $|s| \leq 1$.

**Étape 1 : définition.** Pour $x > 0$, $|e^{-xt}s(t)| \leq e^{-xt}$, intégrable. Pour $x = 0$, l'intégrale est convergente : pour $A \geq 1$, une intégration par parties donne
$$\int_1^A\frac{\sin t}{t}\,dt = \cos 1 - \frac{\cos A}{A} - \int_1^A\frac{\cos t}{t^2}\,dt,$$
et le membre de droite a une limite finie quand $A \to +\infty$, car $\frac{\cos t}{t^2}$ est intégrable sur $[1 ; +\infty[$.

**Étape 2 : calcul sur $]0 ; +\infty[$.** Soit $a > 0$. Pour $x \geq a$ et $t \geq 0$, la dérivée partielle par rapport à $x$ de $e^{-xt}s(t)$ est $-e^{-xt}\sin t$ ; elle est continue en $x$ et dominée par $e^{-at}$, intégrable et indépendante de $x$. Donc $F$ est de classe $\mathcal{C}^1$ sur $[a ; +\infty[$ pour tout $a > 0$, donc sur $]0 ; +\infty[$, et
$$F'(x) = -\int_0^{+\infty}e^{-xt}\sin t\,dt = -\operatorname{Im}\int_0^{+\infty}e^{-(x - i)t}\,dt = -\operatorname{Im}\frac{1}{x - i} = -\frac{1}{1 + x^2}.$$
Il existe donc une constante $c$ telle que $F(x) = c - \arctan x$ pour $x > 0$. Or $|F(x)| \leq \int_0^{+\infty}e^{-xt}\,dt = \frac1x \to 0$ quand $x \to +\infty$, donc $c = \frac\pi2$.

**Étape 3 : continuité en $0$.** C'est le point délicat : comme $s$ n'est pas intégrable, aucune domination n'est possible au voisinage de $0$. Pour $t \geq 0$, posons
$$G(t) = \int_t^{+\infty}s(u)\,du,$$
qui existe d'après l'étape 1. La fonction $G$ est de classe $\mathcal{C}^1$, $G' = -s$, $G(0) = F(0)$ et $G(t) \to 0$ en $+\infty$. Elle est continue et a une limite en $+\infty$, donc bornée : $|G| \leq M$. Soit $x > 0$. Une intégration par parties, dont le terme de bord en $+\infty$ est nul, donne
$$F(x) = \int_0^{+\infty}e^{-xt}(-G'(t))\,dt = \Big[-e^{-xt}G(t)\Big]_0^{+\infty} - x\int_0^{+\infty}e^{-xt}G(t)\,dt = F(0) - x\int_0^{+\infty}e^{-xt}G(t)\,dt.$$
Avec le changement de variable $u = xt$,
$$F(0) - F(x) = \int_0^{+\infty}e^{-u}\,G\!\left(\frac ux\right)du.$$
Quand $x \to 0^+$, pour tout $u > 0$ on a $\frac ux \to +\infty$, donc $e^{-u}G\left(\frac ux\right) \to 0$, avec la domination $\left|e^{-u}G\left(\frac ux\right)\right| \leq Me^{-u}$. Par convergence dominée, $F(x) \to F(0)$.

**Conclusion.** $F(0) = \lim_{x \to 0^+}\left(\frac\pi2 - \arctan x\right) = \frac\pi2$. $\blacksquare$`,
        tips: [
          r`Annoncer dès le début que la difficulté est la continuité en $0$, et dire pourquoi le théorème de continuité ne s'applique pas : c'est ce que le jury veut entendre.`,
          r`Savoir montrer que $\frac{\sin t}{t}$ n'est pas intégrable : $\int_{k\pi}^{(k+1)\pi}\frac{|\sin t|}{t}\,dt \geq \frac{2}{(k+1)\pi}$, terme général d'une série divergente.`,
          r`Le raisonnement de l'étape 3 est général : si $\int_0^{+\infty}f$ converge, alors $\int_0^{+\infty}e^{-xt}f(t)\,dt \to \int_0^{+\infty}f$ quand $x \to 0^+$. C'est l'analogue du théorème d'Abel radial pour les séries entières.`
        ]
      },
      {
        title: 'Fonction bêta et volume de la boule euclidienne',
        lessons: agregLecons([236, 239], [418, 420, 424]),
        statement: r`**1.** Pour tous $x, y > 0$, $\displaystyle\int_0^1 t^{x-1}(1 - t)^{y-1}\,dt = \frac{\Gamma(x)\Gamma(y)}{\Gamma(x + y)}$.
**2.** On a $\Gamma\left(\frac12\right) = \sqrt\pi$, donc $\displaystyle\int_{-\infty}^{+\infty}e^{-u^2}\,du = \sqrt\pi$.
**3.** Le volume de la boule unité de $\mathbb{R}^d$ euclidien, $d \geq 1$, est $V_d = \dfrac{\pi^{d/2}}{\Gamma\left(\frac d2 + 1\right)}$.`,
        proof: r`Notons $B(x, y)$ l'intégrale du 1. Elle converge : l'intégrande est positif, équivalent à $t^{x-1}$ en $0$ et à $(1 - t)^{y-1}$ en $1$, avec $x - 1 > -1$ et $y - 1 > -1$.

**1.** La fonction $(s, t) \mapsto s^{x-1}t^{y-1}e^{-s-t}$ est continue et **positive** sur $Q = {]0 ; +\infty[^2}$. Le théorème de Tonelli donne
$$\Gamma(x)\Gamma(y) = \iint_Q s^{x-1}t^{y-1}e^{-(s + t)}\,ds\,dt.$$
Posons $(s, t) = \Phi(u, v) = (uv, u(1 - v))$. L'application $\Phi$ est de classe $\mathcal{C}^1$ de l'ouvert $U = {]0 ; +\infty[} \times {]0 ; 1[}$ dans $Q$. Elle est bijective, de réciproque $(s, t) \mapsto \left(s + t, \frac{s}{s + t}\right)$, elle aussi de classe $\mathcal{C}^1$. Son jacobien est
$$\det\begin{pmatrix} v & u \\ 1 - v & -u \end{pmatrix} = -uv - u(1 - v) = -u,$$
de valeur absolue $u$. Le théorème de changement de variables, puis celui de Tonelli, donnent
$$\Gamma(x)\Gamma(y) = \iint(uv)^{x-1}\big(u(1 - v)\big)^{y-1}e^{-u}\,u\,du\,dv = \int_0^{+\infty}u^{x+y-1}e^{-u}\,du\int_0^1 v^{x-1}(1 - v)^{y-1}\,dv = \Gamma(x + y)B(x, y).$$

**2.** Avec $x = y = \frac12$ et $\Gamma(1) = 1$, puis $t = \sin^2\theta$ ($0 < \theta < \frac\pi2$),
$$\Gamma\left(\tfrac12\right)^2 = \int_0^1\frac{dt}{\sqrt{t(1 - t)}} = \int_0^{\pi/2}\frac{2\sin\theta\cos\theta}{\sin\theta\cos\theta}\,d\theta = \pi.$$
Comme $\Gamma > 0$, $\Gamma\left(\frac12\right) = \sqrt\pi$. Le changement de variable $t = u^2$ donne $\Gamma\left(\frac12\right) = \int_0^{+\infty}t^{-1/2}e^{-t}\,dt = 2\int_0^{+\infty}e^{-u^2}\,du = \int_{-\infty}^{+\infty}e^{-u^2}\,du$.

**3.** Par homothétie, la boule de rayon $R$ de $\mathbb{R}^k$ a pour volume $V_kR^k$. Soit $d \geq 2$. On découpe la boule unité de $\mathbb{R}^d$ suivant la dernière coordonnée $s \in [-1 ; 1]$ : la section est une boule de $\mathbb{R}^{d-1}$ de rayon $\sqrt{1 - s^2}$. Le théorème de Tonelli donne, puis le changement de variable $t = s^2$ sur $]0 ; 1[$,
$$V_d = \int_{-1}^1 V_{d-1}(1 - s^2)^{\frac{d-1}{2}}\,ds = 2V_{d-1}\int_0^1(1 - s^2)^{\frac{d-1}{2}}\,ds = V_{d-1}\int_0^1 t^{-\frac12}(1 - t)^{\frac{d-1}{2}}\,dt.$$
D'après 1 et 2, $V_d = V_{d-1}B\left(\frac12, \frac{d+1}{2}\right) = V_{d-1}\,\sqrt\pi\,\dfrac{\Gamma\left(\frac{d+1}{2}\right)}{\Gamma\left(\frac d2 + 1\right)}$.

On conclut par récurrence. Pour $d = 1$, $V_1 = 2$ et $\frac{\sqrt\pi}{\Gamma(3/2)} = \frac{\sqrt\pi}{\frac12\Gamma(1/2)} = 2$. Si $V_{d-1} = \frac{\pi^{(d-1)/2}}{\Gamma\left(\frac{d-1}{2} + 1\right)} = \frac{\pi^{(d-1)/2}}{\Gamma\left(\frac{d+1}{2}\right)}$, la relation précédente donne $V_d = \frac{\pi^{d/2}}{\Gamma\left(\frac d2 + 1\right)}$. $\blacksquare$`,
        tips: [
          r`Vérifier la formule sur les petits cas : $V_2 = \frac{\pi}{\Gamma(2)} = \pi$ et $V_3 = \frac{\pi^{3/2}}{\Gamma(5/2)} = \frac{\pi^{3/2}}{\frac34\sqrt\pi} = \frac43\pi$.`,
          r`La positivité de l'intégrande dispense de vérifier l'intégrabilité avant d'échanger l'ordre : le dire explicitement.`,
          r`Conséquence à commenter : $V_{2k} = \frac{\pi^k}{k!}$ et $V_{2k+1} \leq 2V_{2k}$ (découpage de la partie 3), donc $V_d \to 0$ quand $d \to +\infty$, alors que le cube $[-1 ; 1]^d$, qui contient la boule, a pour volume $2^d$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Une fonction continue, positive et intégrable sur $[0 ; +\infty[$ tend vers $0$ en $+\infty$.`, v: false, a: r`Soit $f$ nulle sauf sur les intervalles $[n - \frac{1}{n^3} ; n + \frac{1}{n^3}]$, $n \geq 2$, où sa courbe est un triangle de hauteur $n$. Alors $\int f = \sum_{n \geq 2}\frac{1}{n^2} < +\infty$, mais $f(n) = n$. Si $f$ a une limite, alors cette limite est nulle.` },
      { q: r`$L^2(\mathbb{R}) \subset L^1(\mathbb{R})$. (externe)`, v: false, a: r`La fonction $x \mapsto \frac{1}{1 + |x|}$ est de carré intégrable, mais pas intégrable. L'inclusion est vraie si la mesure de l'espace est **finie**.` },
      { q: r`$L^2([0 ; 1]) \subset L^1([0 ; 1])$. (externe)`, v: true, a: r`Par l'inégalité de Cauchy-Schwarz, $\int_0^1|f| = \int_0^1|f| \times 1 \leq \|f\|_2\|1\|_2 = \|f\|_2$. L'inclusion est stricte : $t \mapsto \frac{1}{\sqrt t}$.` },
      { q: r`Si $f_n \to f$ simplement sur $[0 ; 1]$ et si la suite $\left(\int_0^1|f_n|\right)$ est bornée, alors $\int_0^1 f_n \to \int_0^1 f$.`, v: false, a: r`Pour $f_n = n\mathbf{1}_{]0 ; 1/n[}$, $f_n \to 0$ simplement et $\int_0^1 f_n = 1$. Une borne sur les intégrales ne remplace pas une domination par une fonction intégrable.` },
      { q: r`Si $f_n \to f$ dans $L^1(\mathbb{R})$, il existe une sous-suite qui converge vers $f$ presque partout. (externe)`, v: true, a: r`On extrait $(f_{n_k})$ telle que $\|f_{n_k} - f\|_1 \leq 2^{-k}$. Par convergence monotone, $\int\sum_k|f_{n_k} - f| \leq \sum_k 2^{-k} < +\infty$, donc la série $\sum_k|f_{n_k}(x) - f(x)|$ converge pour presque tout $x$, et son terme général tend vers $0$.` },
      { q: r`Si $f : \mathbb{R}^2 \to \mathbb{R}$ est continue et si $F(x) = \int_{\mathbb{R}}f(x, t)\,dt$ est définie pour tout $x$ par une intégrale absolument convergente, alors $F$ est continue.`, v: false, a: r`Pour $f(x, t) = |x|e^{-|xt|}$, continue sur $\mathbb{R}^2$, on a $F(0) = 0$ et $F(x) = 2$ pour $x \neq 0$. Il manque une domination uniforme au voisinage de $x = 0$.` },
      { q: r`Si $f \in L^1(\mathbb{R})$ et $g \in L^\infty(\mathbb{R})$, alors $f * g$ est uniformément continue. (externe)`, v: true, a: r`$|(f * g)(x + h) - (f * g)(x)| \leq \int|f(x + h - y) - f(x - y)|\,|g(y)|\,dy \leq \|\tau_{-h}f - f\|_1\|g\|_\infty$, majorant indépendant de $x$ qui tend vers $0$ avec $h$ (continuité des translations dans $L^1$).` }
    ],
    traps: [
      r`Proposer une « domination » qui dépend encore de $n$ ou du paramètre, ou une fonction dominante dont on ne vérifie pas l'intégrabilité.`,
      r`Croire qu'une fonction qui tend vers $0$ à l'infini a une intégrale convergente, ou qu'une fonction non bornée près de $0$ a une intégrale divergente : $\frac1t$ et $\ln t$ donnent des contre-exemples.`,
      r`Utiliser un équivalent sans préciser que la fonction de référence est de signe constant et intégrable (ou non).`,
      r`Dériver sous le signe intégral en dominant la fonction au lieu de sa dérivée partielle, ou en dominant pour chaque $x$ fixé seulement.`,
      r`Échanger deux intégrales d'une fonction de signe variable sans avoir prouvé l'intégrabilité de sa valeur absolue.`
    ],
    juryQuestions: [
      { q: r`Donner un exemple où l'on peut intervertir limite et intégrale bien qu'aucune domination ne soit possible.`, a: r`Sur $[1 ; +\infty[$, $f_n = \frac1n\mathbf{1}_{[n ; n+1]}$. L'intégrale vaut $\frac1n \to 0$. Mais $\sup_n f_n(t) = \frac{1}{\lfloor t\rfloor}$ pour presque tout $t \geq 1$, qui n'est pas intégrable : la domination est suffisante, pas nécessaire.` },
      { q: r`Quelle différence y a-t-il entre $\int_0^{+\infty}\frac{\sin t}{t}\,dt$ et l'intégrale de Lebesgue de $\frac{\sin t}{t}$ ? (externe)`, a: r`La fonction n'est pas intégrable au sens de Lebesgue, car $\int\frac{|\sin t|}{t} = +\infty$. La notation désigne une limite d'intégrales sur $[0 ; A]$ quand $A \to +\infty$. Les théorèmes de convergence dominée et de Fubini ne s'y appliquent pas directement.` },
      { q: r`Comment montrer que $\Gamma$ est convexe, et même logarithmiquement convexe ?`, a: r`$\Gamma''(x) = \int_0^{+\infty}(\ln t)^2t^{x-1}e^{-t}\,dt > 0$. L'inégalité de Cauchy-Schwarz donne $\Gamma'(x)^2 \leq \Gamma(x)\Gamma''(x)$, ce qui signifie que $(\ln\Gamma)'' \geq 0$.` },
      { q: r`Pourquoi l'espace $\mathcal{C}([0 ; 1])$ n'est-il pas complet pour la norme $\|\cdot\|_1$, et quel est son complété ? (externe)`, a: r`Des fonctions continues affines par morceaux approchent l'indicatrice de $[\frac12 ; 1]$ dans $L^1$ : c'est une suite de Cauchy sans limite continue. Comme $\mathcal{C}([0 ; 1])$ est dense dans $L^1([0 ; 1])$, qui est complet, son complété est $L^1([0 ; 1])$.` },
      { q: r`Comment calculer $\int_{\mathbb{R}}e^{-ax^2 + bx}\,dx$ pour $a > 0$ et $b \in \mathbb{R}$ ?`, a: r`On met le trinôme sous forme canonique : $-ax^2 + bx = -a\left(x - \frac{b}{2a}\right)^2 + \frac{b^2}{4a}$. Par translation et changement d'échelle, l'intégrale vaut $\sqrt{\frac\pi a}\,e^{b^2/(4a)}$.` },
      { q: r`Quand une fonction définie par une intégrale à paramètre est-elle de classe $\mathcal{C}^\infty$ ? Donner un exemple où elle est continue sans être dérivable.`, a: r`Si l'intégrande est de classe $\mathcal{C}^\infty$ en $x$ et si, sur tout segment, chaque dérivée partielle est dominée par une fonction intégrable. Pour $F(x) = \int_{\mathbb{R}}\frac{\cos(xt)}{1 + t^2}\,dt = \pi e^{-|x|}$, $F$ est continue, mais pas dérivable en $0$ : la dérivée partielle $\frac{-t\sin(xt)}{1 + t^2}$ n'est pas dominée.` }
    ],
    flashcards: [
      { q: 'Hypothèses du théorème de convergence dominée ?', a: r`Convergence simple (presque partout) de $f_n$ vers $f$, et $|f_n| \leq g$ avec $g$ **intégrable et indépendante de $n$**. Conclusion : $\int|f_n - f| \to 0$.` },
      { q: 'Énoncé du lemme de Fatou ? (externe)', a: r`Pour $f_n \geq 0$ mesurables, $\int\liminf f_n \leq \liminf\int f_n$.` },
      { q: 'Que faut-il dominer pour dériver sous le signe intégral ?', a: r`La **dérivée partielle** par rapport au paramètre, par une fonction intégrable indépendante du paramètre, au moins localement.` },
      { q: 'Différence entre les théorèmes de Tonelli et de Fubini ?', a: r`Tonelli : fonction **positive**, aucune autre condition. Fubini : fonction **intégrable** sur le produit ; on le vérifie avec Tonelli appliqué à $|f|$.` },
      { q: r`Valeurs de $\Gamma(n+1)$ et de $\Gamma\left(\frac12\right)$ ?`, a: r`$\Gamma(n + 1) = n!$ et $\Gamma\left(\frac12\right) = \sqrt\pi$.` },
      { q: 'Formule de Stirling ?', a: r`$n! \sim \sqrt{2\pi n}\left(\frac ne\right)^n$, et $\Gamma(x + 1) \sim \sqrt{2\pi x}\left(\frac xe\right)^x$ en $+\infty$.` },
      { q: 'Inégalité de Hölder ? (externe)', a: r`$\int|fg| \leq \|f\|_p\|g\|_q$ avec $\frac1p + \frac1q = 1$.` },
      { q: r`Quelles inclusions entre espaces $L^p$ ? (externe)`, a: r`Mesure finie : $L^q \subset L^p$ si $p \leq q$. Suites : $\ell^p \subset \ell^q$ si $p \leq q$. Sur $\mathbb{R}$ : aucune en général.` },
      { q: r`Norme d'un produit de convolution $L^1 * L^p$ ? (externe)`, a: r`$\|f * g\|_p \leq \|f\|_1\|g\|_p$, pour $1 \leq p \leq +\infty$.` },
      { q: 'Volume de la boule unité euclidienne ?', a: r`$V_d = \frac{\pi^{d/2}}{\Gamma\left(\frac d2 + 1\right)}$ : $2$, $\pi$, $\frac43\pi$ pour $d = 1, 2, 3$.` }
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
    X(1, 1, 'Intégrale du maximum de deux variables', 'Calculer une intégrale multiple',
      r`Calculez $\displaystyle\iint_{[0 ; 1]^2}\max(x, y)\,dx\,dy$.`, '2/3',
      r`Découpez le carré suivant la diagonale $y = x$.`,
      r`Par symétrie, l'intégrale est le double de celle de $x$ sur le triangle $0 \leq y \leq x \leq 1$.`,
      r`Par symétrie, $\iint\max(x, y) = 2\int_0^1\left(\int_0^x x\,dy\right)dx = 2\int_0^1 x^2\,dx$, soit **2/3**.`),
    Q(2, 1, 'Reconnaître une fonction intégrable sur la demi-droite', 'Étudier une intégrabilité',
      r`Laquelle de ces fonctions est intégrable sur $]0 ; +\infty[$ ?`,
      [r`$t \mapsto \dfrac{\ln t}{1 + t^2}$`, r`$t \mapsto \dfrac{1}{t + \sqrt t}$`, r`$t \mapsto \dfrac{\sin t}{t}$`, r`$t \mapsto \dfrac{1}{\sqrt{t + t^2}}$`], 0,
      r`Étudiez séparément le voisinage de $0$ et celui de $+\infty$.`,
      r`En $+\infty$, comparez à $\frac1t$ et à $\frac{1}{t^{3/2}}$.`,
      r`$\frac{\ln t}{1 + t^2}$ est équivalente à $\ln t$ en $0$, intégrable sur $]0 ; 1]$, et négligeable devant $t^{-3/2}$ en $+\infty$ : elle est intégrable (son intégrale est nulle, par le changement de variable $t \mapsto \frac1t$). La deuxième et la quatrième sont équivalentes à $\frac1t$ en $+\infty$. La troisième a une intégrale convergente, mais n'est pas intégrable.`),
    X(3, 1, 'Polynôme contre une exponentielle', 'Calculer avec la fonction Gamma',
      r`Calculez $\displaystyle\int_0^{+\infty}t^3e^{-2t}\,dt$.`, '3/8',
      r`Un changement de variable linéaire ramène à $\Gamma$.`,
      r`Posez $s = 2t$ : l'intégrale vaut $\frac{1}{2^4}\int_0^{+\infty}s^3e^{-s}\,ds$.`,
      r`Avec $s = 2t$, $\int_0^{+\infty}t^3e^{-2t}\,dt = \frac{\Gamma(4)}{2^4} = \frac{6}{16}$, soit **3/8**.`),
    X(4, 2, 'Masse concentrée en une extrémité', 'Justifier une interversion de limite et d\'intégrale',
      r`Calculez $\displaystyle\lim_{n \to +\infty}n\int_0^1\frac{x^n}{1 + x}\,dx$.`, '1/2',
      r`La domination directe échoue : la masse de $nx^n$ se concentre en $1$. Changez de variable ou intégrez par parties.`,
      r`Posez $u = x^n$, c'est-à-dire $x = u^{1/n}$.`,
      r`Avec $u = x^n$, $nx^n\,dx = u \times \frac{x\,du}{u} = u^{1/n}\,du$. Donc $n\int_0^1\frac{x^n}{1 + x}\,dx = \int_0^1\frac{u^{1/n}}{1 + u^{1/n}}\,du$. Pour $u \in {]0 ; 1]}$, $u^{1/n} \to 1$ et l'intégrande est compris entre $0$ et $1$, intégrable sur $]0 ; 1]$. Par convergence dominée, la limite est $\int_0^1\frac12\,du$, soit **1/2**.`),
    X(5, 2, 'Développement en série sous l\'intégrale', 'Intégrer une série terme à terme',
      r`On rappelle que $\displaystyle\sum_{n=1}^{+\infty}\frac{1}{n^4} = \frac{\pi^4}{90}$. L'intégrale $\displaystyle\int_0^{+\infty}\frac{t^3}{e^t - 1}\,dt$ est égale à $\dfrac{\pi^4}{q}$. Donnez l'entier $q$.`, '15',
      r`Écrivez $\frac{1}{e^t - 1}$ comme somme d'une série géométrique pour $t > 0$.`,
      r`$\int_0^{+\infty}t^3e^{-nt}\,dt = \frac{6}{n^4}$ ; tous les termes sont positifs.`,
      r`Pour $t > 0$, $\frac{t^3}{e^t - 1} = \sum_{n=1}^{+\infty}t^3e^{-nt}$. Les termes sont positifs et $\sum_n\int_0^{+\infty}t^3e^{-nt}\,dt = \sum_n\frac{6}{n^4}$ converge : on peut intégrer terme à terme. L'intégrale vaut $6 \times \frac{\pi^4}{90} = \frac{\pi^4}{15}$, donc $q =$ **15**.`),
    Q(6, 2, 'Choisir une fonction dominante', 'Justifier une interversion de limite et d\'intégrale',
      r`Soit $I_n = \displaystyle\int_0^{+\infty}\frac{n\sin(t/n)}{t(1 + t^2)}\,dt$. Quelle fonction de $t$ permet d'appliquer le théorème de convergence dominée et d'obtenir $I_n \to \dfrac\pi2$ ?`,
      [r`$\dfrac{1}{1 + t^2}$`, r`$\dfrac{n}{t(1 + t^2)}$`, r`$\dfrac{1}{t(1 + t^2)}$`, r`$\dfrac1t$`], 0,
      r`Une fonction dominante ne dépend pas de $n$ et est intégrable sur $]0 ; +\infty[$.`,
      r`Utilisez $|\sin u| \leq |u|$ avec $u = \frac tn$.`,
      r`$|n\sin(t/n)| \leq t$, donc l'intégrande est majoré en valeur absolue par $\frac{1}{1 + t^2}$, intégrable et indépendante de $n$. Comme $n\sin(t/n) \to t$, l'intégrande tend vers $\frac{1}{1 + t^2}$ et $I_n \to \frac\pi2$. La deuxième fonction dépend de $n$ ; les deux dernières ne sont pas intégrables en $0$ (et la troisième ne majore même pas l'intégrande pour $t$ grand et $n$ grand).`),
    X(7, 3, 'Dérivée d\'une intégrale contenant un logarithme', 'Étudier une fonction définie par une intégrale',
      r`Pour $x > -1$, soit $F(x) = \displaystyle\int_0^1\frac{t^x - 1}{\ln t}\,dt$. Calculez $F'(4)$.`, '1/5',
      r`Dérivez $t^x = e^{x\ln t}$ par rapport à $x$.`,
      r`La dérivée partielle de l'intégrande est $t^x$. Sur $[a ; +\infty[$ avec $a > -1$, par quoi la dominer ?`,
      r`La dérivée partielle par rapport à $x$ est $\frac{(\ln t)t^x}{\ln t} = t^x$. Pour $x \geq a > -1$ et $t \in {]0 ; 1[}$, $0 < t^x \leq t^a$, intégrable. Donc $F$ est de classe $\mathcal{C}^1$ sur $]-1 ; +\infty[$ et $F'(x) = \int_0^1 t^x\,dt = \frac{1}{x + 1}$. Ainsi $F'(4) =$ **1/5** (et, comme $F(0) = 0$, $F(x) = \ln(1 + x)$).`),
    X(8, 3, 'Moment d\'inertie d\'une ellipse', 'Calculer une intégrale multiple',
      r`L'intégrale $\displaystyle\iint_E x^2\,dx\,dy$, où $E = \left\{(x, y) : \dfrac{x^2}{9} + \dfrac{y^2}{4} \leq 1\right\}$, est égale à $k\pi$. Donnez $k$.`, '27/2',
      r`Ramenez l'ellipse au disque unité par un changement de variables linéaire.`,
      r`Avec $x = 3r\cos\theta$ et $y = 2r\sin\theta$, on a $dx\,dy = 6r\,dr\,d\theta$.`,
      r`On pose $x = 3r\cos\theta$, $y = 2r\sin\theta$, de jacobien $6r$. Alors $\iint_E x^2\,dx\,dy = \int_0^{2\pi}\int_0^1 9r^2\cos^2\theta \times 6r\,dr\,d\theta = 54 \times \frac14 \times \pi = \frac{27\pi}{2}$. Donc $k =$ **27/2**.`),
    X(9, 3, 'Puissances demi-entières', 'Calculer avec la fonction Gamma',
      r`L'intégrale $\displaystyle\int_0^1 t^{5/2}(1 - t)^{3/2}\,dt$ est égale à $k\pi$. Donnez $k$.`, '3/256',
      r`Reconnaissez une fonction bêta, et exprimez-la avec $\Gamma$.`,
      r`$B\left(\frac72, \frac52\right) = \frac{\Gamma(7/2)\Gamma(5/2)}{\Gamma(6)}$, avec $\Gamma\left(\frac52\right) = \frac34\sqrt\pi$.`,
      r`$\Gamma\left(\frac52\right) = \frac32 \times \frac12\sqrt\pi = \frac34\sqrt\pi$ et $\Gamma\left(\frac72\right) = \frac52 \times \frac34\sqrt\pi = \frac{15}{8}\sqrt\pi$. L'intégrale vaut $\frac{1}{120} \times \frac{15}{8} \times \frac34\,\pi = \frac{45\pi}{3840}$, soit $k =$ **3/256**.`),
    X(10, 4, 'Cube du sinus cardinal', 'Calculer une intégrale semi-convergente',
      r`On rappelle que $\displaystyle\int_0^{+\infty}\frac{\sin t}{t}\,dt = \frac\pi2$. L'intégrale $\displaystyle\int_0^{+\infty}\left(\frac{\sin t}{t}\right)^3 dt$ est égale à $k\pi$. Donnez $k$.`, '3/8',
      r`Intégrez deux fois par parties pour faire apparaître $\frac1t$, en dérivant $\sin^3t$.`,
      r`$\sin^3t = \frac{3\sin t - \sin 3t}{4}$, et $\int_0^{+\infty}\frac{\sin(at)}{t}\,dt = \frac\pi2$ pour tout $a > 0$.`,
      r`Soit $h(t) = \sin^3t$ : $h(t) = O(t^3)$ et $h'(t) = O(t^2)$ en $0$, et $h$, $h'$ sont bornées. Deux intégrations par parties, à termes de bord nuls, donnent $\int_0^{+\infty}\frac{h(t)}{t^3}\,dt = \frac12\int_0^{+\infty}\frac{h'(t)}{t^2}\,dt = \frac12\int_0^{+\infty}\frac{h''(t)}{t}\,dt$. Or $h = \frac{3\sin t - \sin 3t}{4}$, donc $h''(t) = \frac{-3\sin t + 9\sin 3t}{4}$. L'intégrale vaut $\frac12 \times \frac{-3 + 9}{4} \times \frac\pi2 = \frac{3\pi}{8}$ : $k =$ **3/8**.`),
    Q(11, 4, 'Suite bornée dans L2 et convergente presque partout', 'Comparer des modes de convergence',
      r`Soit $(f_n)$ une suite bornée de $L^2([0 ; 1])$ qui converge presque partout vers une fonction $f$. Que peut-on affirmer ?`,
      [r`$f \in L^2$ et $f_n \to f$ dans $L^1$`, r`$f \in L^2$ et $f_n \to f$ dans $L^2$`, r`$f \in L^2$, mais $(f_n)$ peut ne pas converger dans $L^1$`, r`$f$ peut ne pas appartenir à $L^2$`], 0,
      r`Le lemme de Fatou règle la question de l'appartenance de $f$ à $L^2$.`,
      r`Découpez $\int|f_n - f|$ suivant que $|f_n - f|$ est inférieur ou supérieur à un seuil $M$.`,
      r`Fatou : $\int|f|^2 \leq \liminf\int|f_n|^2 < +\infty$. Soit $C$ un majorant de $\|f_n - f\|_2^2$ et $M > 0$. Alors $\int|f_n - f| \leq \int|f_n - f|\mathbf{1}_{|f_n - f| \leq M} + \frac1M\int|f_n - f|^2$. Le premier terme tend vers $0$ par convergence dominée (par $M$, sur un ensemble de mesure finie) ; le second est au plus $\frac CM$, aussi petit que l'on veut. Donc $f_n \to f$ dans $L^1$. La convergence dans $L^2$ est fausse en général : $f_n = \sqrt n\,\mathbf{1}_{]0 ; 1/n[}$ est de norme $1$ et tend vers $0$ presque partout.`),
    X(12, 4, 'Exposant imposé par changement d\'échelle', 'Manier la convolution et les espaces Lp',
      r`Supposons qu'il existe une constante $C$ et un exposant $s \in [1 ; +\infty[$ tels que $\|f * g\|_s \leq C\|f\|_{3/2}\|g\|_{6/5}$ pour toutes fonctions $f, g$ continues à support compact sur $\mathbb{R}$. Quelle est la seule valeur possible de $s$ ?`, '2',
      r`Remplacez $f$ et $g$ par $f_\lambda(x) = f(\lambda x)$ et $g_\lambda(x) = g(\lambda x)$, avec $\lambda > 0$.`,
      r`$\|f_\lambda\|_p = \lambda^{-1/p}\|f\|_p$ et $f_\lambda * g_\lambda = \frac1\lambda(f * g)_\lambda$.`,
      r`Un changement de variable donne $\|f_\lambda\|_p = \lambda^{-1/p}\|f\|_p$ et $(f_\lambda * g_\lambda)(x) = \frac1\lambda(f * g)(\lambda x)$. L'inégalité appliquée à $f_\lambda, g_\lambda$ devient $\lambda^{-1 - 1/s}\|f * g\|_s \leq C\lambda^{-2/3 - 5/6}\|f\|_{3/2}\|g\|_{6/5}$, pour tout $\lambda > 0$. Avec $f, g \geq 0$ non nulles, $f * g \neq 0$ : en faisant tendre $\lambda$ vers $0$ et vers $+\infty$, on voit que les exposants sont égaux, $1 + \frac1s = \frac23 + \frac56 = \frac32$. Donc $s =$ **2** (et l'inégalité est vraie : c'est un cas de l'inégalité de Young).`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-17-ds-01', title: 'Vrai ou faux justifié : intégrales et limites', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $f$ est continue sur $[0 ; +\infty[$ et si $\int_0^{+\infty}f(t)\,dt$ converge, alors $f$ est bornée.
2. Si $f$ est décroissante, positive et intégrable sur $[0 ; +\infty[$, alors $xf(x) \to 0$ quand $x \to +\infty$.
3. Si $f$ est de classe $\mathcal{C}^1$ sur $[0 ; +\infty[$ et si $f$ et $f'$ sont intégrables, alors $f(x) \to 0$ quand $x \to +\infty$.
4. Si une suite $(f_n)$ de fonctions intégrables sur $[0 ; +\infty[$ converge **uniformément** vers une fonction $f$ intégrable, alors $\int_0^{+\infty}f_n \to \int_0^{+\infty}f$.
5. La fonction $F : x \mapsto \displaystyle\int_0^{+\infty}\frac{e^{-xt}}{1 + t}\,dt$ est de classe $\mathcal{C}^\infty$ sur $]0 ; +\infty[$.
6. Soit $f : {]-1 ; 1[^2} \to \mathbb{R}$. Si les deux intégrales itérées de $f$ existent et sont égales, alors $f$ est intégrable sur $]-1 ; 1[^2$.`,
      solution: r`**1. Faux.** Soit $f$ nulle hors des intervalles $\left[n - \frac{1}{n^3} ; n + \frac{1}{n^3}\right]$, $n \geq 2$, et dont la courbe sur chacun d'eux est un triangle de hauteur $n$. Elle est continue, positive, et son intégrale est $\sum_{n \geq 2}\frac{1}{n^2} < +\infty$, mais $f(n) = n$.

**2. Vrai.** Pour $x > 0$, comme $f$ est décroissante et positive, $0 \leq \frac x2f(x) \leq \int_{x/2}^x f(t)\,dt \leq \int_{x/2}^{+\infty}f(t)\,dt$, qui tend vers $0$ comme reste d'une intégrale convergente.

**3. Vrai.** $f(x) = f(0) + \int_0^x f'(t)\,dt$ a une limite finie $\ell$ en $+\infty$, car $f'$ est intégrable. Si $\ell \neq 0$, alors $|f(t)| \geq \frac{|\ell|}{2}$ pour $t$ assez grand, et $f$ n'est pas intégrable. Donc $\ell = 0$.

**4. Faux.** $f_n = \frac1n\mathbf{1}_{[0 ; n]}$ converge uniformément vers $0$, car $\|f_n\|_\infty = \frac1n$, mais $\int_0^{+\infty}f_n = 1$. (Le résultat est vrai sur un intervalle borné.)

**5. Vrai.** Soit $a > 0$. Pour tout $k \geq 0$, $\frac{\partial^k}{\partial x^k}\left(\frac{e^{-xt}}{1 + t}\right) = \frac{(-t)^ke^{-xt}}{1 + t}$, majorée en valeur absolue, pour $x \geq a$, par $t^ke^{-at}$, intégrable. Par le théorème de dérivation appliqué successivement, $F$ est de classe $\mathcal{C}^k$ sur $[a ; +\infty[$ pour tout $k$ et tout $a > 0$.

**6. Faux.** Soit $f(x, y) = \frac{xy}{(x^2 + y^2)^2}$ si $(x, y) \neq (0, 0)$ et $f(0, 0) = 0$. Pour $y \neq 0$ fixé, $x \mapsto f(x, y)$ est continue et impaire sur $]-1 ; 1[$, donc d'intégrale nulle ; pour $y = 0$, elle est nulle. Les deux intégrales itérées valent donc $0$ (par symétrie des rôles de $x$ et $y$). Mais, en coordonnées polaires sur le disque unité ouvert, contenu dans le carré,
$$\iint_{x^2 + y^2 < 1}|f| = \int_0^{2\pi}|\cos\theta\sin\theta|\,d\theta\int_0^1\frac{r^2}{r^4}\,r\,dr = +\infty.$$`
    },
    {
      id: 'agreg-17-ds-02', title: 'Formule de Stirling par la méthode de Laplace', difficulty: 3, points: 9,
      statement: r`Pour $x > 0$, on rappelle que $\Gamma(x + 1) = \displaystyle\int_0^{+\infty}t^xe^{-t}\,dt$ et que $\displaystyle\int_{-\infty}^{+\infty}e^{-u^2/2}\,du = \sqrt{2\pi}$. Pour $v > -1$, $v \neq 0$, on pose $\varphi(v) = \dfrac{\ln(1 + v) - v}{v^2}$.

1. Montrer que $\varphi(v) = -\displaystyle\int_0^1\frac{s}{1 + sv}\,ds$ pour $v > -1$, $v \neq 0$. En déduire que $\varphi$ se prolonge en une fonction continue et croissante sur $]-1 ; +\infty[$, et préciser $\varphi(0)$.
2. À l'aide du changement de variable $t = x + u\sqrt x$, montrer que, pour $x > 0$,
$$\Gamma(x + 1) = \sqrt x\left(\frac xe\right)^x\int_{-\sqrt x}^{+\infty}\exp\left(u^2\varphi\left(\frac{u}{\sqrt x}\right)\right)du.$$
3. Pour $x \geq 1$, majorer l'intégrande par $e^{-u^2/2}$ si $u \leq 0$ et par $(1 + u)e^{-u}$ si $u \geq 0$. En déduire que $\Gamma(x + 1) \sim \sqrt{2\pi x}\left(\dfrac xe\right)^x$ quand $x \to +\infty$.
4. En déduire un équivalent de $\dbinom{2n}{n}$, puis de $W_n = \displaystyle\int_0^{\pi/2}\sin^{2n}\theta\,d\theta$. On rappelle que $W_n = \dfrac\pi2 \cdot \dfrac{1}{4^n}\dbinom{2n}{n}$.
5. Montrer que, pour $n \in \mathbb{N}^*$, $e^{-n}\displaystyle\sum_{k=0}^n\frac{n^k}{k!} = \frac{1}{n!}\int_n^{+\infty}t^ne^{-t}\,dt$.
6. En déduire la limite de $e^{-n}\displaystyle\sum_{k=0}^n\frac{n^k}{k!}$ quand $n \to +\infty$.`,
      solution: r`**1.** Pour $v > -1$, $\ln(1 + v) - v = \int_0^v\left(\frac{1}{1 + w} - 1\right)dw = -\int_0^v\frac{w}{1 + w}\,dw$. Avec $w = sv$, on obtient $-v^2\int_0^1\frac{s}{1 + sv}\,ds$, d'où la formule. Le membre de droite a un sens pour $v = 0$ et y vaut $-\frac12$. Pour $s \in [0 ; 1]$, $v \mapsto -\frac{s}{1 + sv}$ est croissante sur $]-1 ; +\infty[$, donc l'intégrale est croissante. Pour la continuité, soit $a \in {]-1 ; 0[}$ : pour $v \geq a$, $0 \leq \frac{s}{1 + sv} \leq \frac{1}{1 + a}$, constante intégrable sur $[0 ; 1]$ ; le théorème de continuité s'applique sur $[a ; +\infty[$ pour tout $a$. Donc $\varphi$ se prolonge par $\varphi(0) = -\frac12$.

**2.** L'application $u \mapsto x + u\sqrt x$ est une bijection affine de $]-\sqrt x ; +\infty[$ sur $]0 ; +\infty[$. Avec $v = \frac{u}{\sqrt x}$, on a $t = x(1 + v)$ et
$$t^xe^{-t} = x^xe^{-x}(1 + v)^xe^{-xv} = \left(\frac xe\right)^x\exp\big(x(\ln(1 + v) - v)\big) = \left(\frac xe\right)^x\exp\big(xv^2\varphi(v)\big),$$
et $xv^2 = u^2$. Comme $dt = \sqrt x\,du$, on obtient la formule.

**3.** Soit $x \geq 1$. Si $-\sqrt x < u \leq 0$, alors $\varphi\left(\frac{u}{\sqrt x}\right) \leq \varphi(0) = -\frac12$, donc l'intégrande est au plus $e^{-u^2/2}$. Si $u \geq 0$, alors $\frac{u}{\sqrt x} \leq u$, donc $\varphi\left(\frac{u}{\sqrt x}\right) \leq \varphi(u)$ et l'intégrande est au plus $\exp(u^2\varphi(u)) = \exp(\ln(1 + u) - u) = (1 + u)e^{-u}$. On prolonge l'intégrande par $0$ pour $u \leq -\sqrt x$. La fonction $G$ égale à $e^{-u^2/2}$ sur $]-\infty ; 0]$ et à $(1 + u)e^{-u}$ sur $]0 ; +\infty[$ est intégrable, indépendante de $x$, et domine l'intégrande.
Soit $(x_n)$ une suite de $[1 ; +\infty[$ qui tend vers $+\infty$. À $u$ fixé, $\frac{u}{\sqrt{x_n}} \to 0$ et, par continuité de $\varphi$, l'intégrande tend vers $e^{-u^2/2}$. Par convergence dominée, l'intégrale tend vers $\sqrt{2\pi}$. Ceci étant vrai pour toute suite $(x_n)$, on a la limite quand $x \to +\infty$, et l'équivalent annoncé.

**4.** Pour $x = n$ : $n! \sim \sqrt{2\pi n}\left(\frac ne\right)^n$. Donc
$$\binom{2n}{n} = \frac{(2n)!}{(n!)^2} \sim \frac{\sqrt{4\pi n}\,(2n/e)^{2n}}{2\pi n\,(n/e)^{2n}} = \frac{4^n}{\sqrt{\pi n}}, \qquad W_n \sim \frac\pi2 \cdot \frac{1}{\sqrt{\pi n}} = \frac12\sqrt{\frac\pi n}.$$

**5.** Posons $J_k = \frac{1}{k!}\int_n^{+\infty}t^ke^{-t}\,dt$. On a $J_0 = e^{-n}$ et, pour $k \geq 1$, une intégration par parties donne $J_k = \frac{1}{k!}\left(n^ke^{-n} + k\int_n^{+\infty}t^{k-1}e^{-t}\,dt\right) = \frac{n^k}{k!}e^{-n} + J_{k-1}$. En sommant de $1$ à $n$, $J_n = e^{-n}\sum_{k=0}^n\frac{n^k}{k!}$.

**6.** Le changement de variable de la question 2 transforme $]n ; +\infty[$ en $]0 ; +\infty[$ :
$$\int_n^{+\infty}t^ne^{-t}\,dt = \sqrt n\left(\frac ne\right)^n\int_0^{+\infty}\exp\left(u^2\varphi\left(\frac{u}{\sqrt n}\right)\right)du.$$
La domination de la question 3 vaut aussi sur $[0 ; +\infty[$, donc cette dernière intégrale tend vers $\int_0^{+\infty}e^{-u^2/2}\,du = \frac{\sqrt{2\pi}}{2}$. En divisant par $n! \sim \sqrt{2\pi n}\left(\frac ne\right)^n$, on trouve la limite **$\frac12$**. (C'est aussi une conséquence du théorème central limite, pour une somme de $n$ variables de Poisson de paramètre $1$.)`
    },
    {
      id: 'agreg-17-ds-03', title: 'Inégalité de Hardy', difficulty: 4, points: 10,
      statement: r`Soit $p \in {]1 ; +\infty[}$ et $q = \dfrac{p}{p - 1}$ son exposant conjugué. On note $L^p$ l'espace $L^p(]0 ; +\infty[)$ pour la mesure de Lebesgue. Pour $f \in L^p$ et $x > 0$, on pose
$$(Tf)(x) = \frac1x\int_0^x f(t)\,dt.$$
On admet que l'espace $\mathcal{C}_c(]0 ; +\infty[)$ des fonctions continues à support compact dans $]0 ; +\infty[$ est dense dans $L^p$.

1. Montrer que $Tf$ est bien définie et continue, et que $|(Tf)(x)| \leq x^{-1/p}\|f\|_p$ pour tout $x > 0$. Cette majoration suffit-elle à montrer que $Tf \in L^p$ ?
2. Soit $f \in \mathcal{C}_c(]0 ; +\infty[)$ **positive**. Montrer que $Tf \in L^p$ et que $\displaystyle\int_0^{+\infty}(Tf)^p = q\int_0^{+\infty}(Tf)^{p-1}f$. En déduire que $\|Tf\|_p \leq q\|f\|_p$.
3. Montrer que, pour tout $f \in L^p$, $Tf \in L^p$ et $\|Tf\|_p \leq q\|f\|_p$.
4. Pour $A > 1$, soit $f_A(x) = x^{-1/p}\mathbf{1}_{[1 ; A]}(x)$. Calculer $\|f_A\|_p$ et $(Tf_A)(x)$ pour $x \in [1 ; A]$. En déduire que la norme de l'opérateur $T$ de $L^p$ est exactement $q$.
5. Que se passe-t-il pour $p = 1$ ? Pour $p = +\infty$ ?
6. Soit $g \in L^q$, positive. On pose $(Sg)(x) = \displaystyle\int_x^{+\infty}\frac{g(t)}{t}\,dt$. Montrer que $\displaystyle\int_0^{+\infty}(Sg)f = \int_0^{+\infty}g\,(Tf)$ pour toute $f \in L^p$ positive. En déduire que $Sg \in L^q$ et $\|Sg\|_q \leq q\|g\|_q$.`,
      solution: r`**1.** Par l'inégalité de Hölder, $\int_0^x|f| \leq \left(\int_0^x|f|^p\right)^{1/p}x^{1/q} \leq x^{1/q}\|f\|_p$ : $f$ est intégrable sur $]0 ; x]$, et $|(Tf)(x)| \leq x^{\frac1q - 1}\|f\|_p = x^{-1/p}\|f\|_p$. La fonction $x \mapsto \int_0^x f$ est continue (par convergence dominée), donc $Tf$ l'est aussi. La majoration ne suffit pas : $\left(x^{-1/p}\right)^p = \frac1x$ n'est intégrable ni en $0$, ni en $+\infty$.

**2.** Soit $[a ; b] \subset {]0 ; +\infty[}$ un segment hors duquel $f$ est nulle, et $\Phi(x) = \int_0^x f$, de classe $\mathcal{C}^1$, positive, nulle sur $]0 ; a]$ et constante sur $[b ; +\infty[$. Alors $Tf = \frac\Phi x$ est continue, nulle sur $]0 ; a]$ et égale à $\frac{\Phi(b)}{x}$ sur $[b ; +\infty[$ : comme $p > 1$, $Tf \in L^p$. La fonction $\Phi^p$ est de classe $\mathcal{C}^1$, car $p > 1$, de dérivée $p\Phi^{p-1}f$. Une intégration par parties donne
$$\int_0^{+\infty}\Phi(x)^px^{-p}\,dx = \left[\Phi(x)^p\frac{x^{1-p}}{1 - p}\right]_0^{+\infty} + \frac{p}{p - 1}\int_0^{+\infty}\Phi(x)^{p-1}f(x)x^{1-p}\,dx.$$
Le terme de bord est nul : $\Phi = 0$ près de $0$, et $\Phi$ est bornée avec $x^{1-p} \to 0$ en $+\infty$. C'est l'égalité demandée. L'inégalité de Hölder, avec $(p - 1)q = p$, donne
$$\|Tf\|_p^p \leq q\left(\int_0^{+\infty}(Tf)^{(p-1)q}\right)^{1/q}\|f\|_p = q\|Tf\|_p^{p/q}\|f\|_p = q\|Tf\|_p^{p-1}\|f\|_p.$$
Comme $\|Tf\|_p$ est **finie**, on peut diviser par $\|Tf\|_p^{p-1}$ si elle n'est pas nulle : $\|Tf\|_p \leq q\|f\|_p$. C'est vrai aussi si $\|Tf\|_p = 0$.

**3.** Si $f \in \mathcal{C}_c(]0 ; +\infty[)$ est quelconque, $|Tf| \leq T|f|$ et $|f|$ relève de la question 2 : l'inégalité est vraie pour $f$. Soit $f \in L^p$ et $(f_n)$ une suite de $\mathcal{C}_c(]0 ; +\infty[)$ qui tend vers $f$ dans $L^p$. D'après 1, $|Tf_n(x) - Tf(x)| \leq x^{-1/p}\|f_n - f\|_p \to 0$ pour tout $x > 0$. Le lemme de Fatou donne
$$\int_0^{+\infty}|Tf|^p \leq \liminf_n\int_0^{+\infty}|Tf_n|^p \leq \liminf_n q^p\|f_n\|_p^p = q^p\|f\|_p^p.$$

**4.** $\|f_A\|_p^p = \int_1^A\frac{dx}{x} = \ln A$. Pour $1 \leq x \leq A$, $\int_1^x t^{-1/p}\,dt = q\left(x^{1/q} - 1\right)$, car $1 - \frac1p = \frac1q$, donc $(Tf_A)(x) = q\,x^{-1/p}\left(1 - x^{-1/q}\right)$. Alors
$$\|Tf_A\|_p^p \geq q^p\int_1^A\frac{\left(1 - x^{-1/q}\right)^p}{x}\,dx \sim q^p\ln A \quad (A \to +\infty),$$
par intégration des relations de comparaison : l'intégrande est équivalent à $\frac1x$, positif et d'intégrale divergente. Donc $\liminf_{A \to +\infty}\frac{\|Tf_A\|_p}{\|f_A\|_p} \geq q$, et la norme de $T$ est au moins $q$. Avec la question 3, elle vaut $q$.

**5.** Pour $p = 1$, $Tf$ est définie, mais n'est pas toujours intégrable : avec $f = \mathbf{1}_{]0 ; 1]}$, $(Tf)(x) = \frac1x$ pour $x \geq 1$. Aucune inégalité $\|Tf\|_1 \leq C\|f\|_1$ n'est possible. Pour $p = +\infty$, $|Tf(x)| \leq \|f\|_\infty$, avec égalité pour les constantes : $T$ est continu, de norme $1$, ce qui est cohérent avec $q = 1$.

**6.** Toutes les fonctions sont positives ; $Sg$ est mesurable, à valeurs dans $[0 ; +\infty]$. Par le théorème de Tonelli,
$$\int_0^{+\infty}(Sg)(x)f(x)\,dx = \iint_{0 < x < t}\frac{g(t)}{t}f(x)\,dx\,dt = \int_0^{+\infty}g(t)\left(\frac1t\int_0^t f(x)\,dx\right)dt = \int_0^{+\infty}g\,(Tf).$$
Par Hölder et la question 3, $\int(Sg)f \leq \|g\|_q\|Tf\|_p \leq q\|g\|_q\|f\|_p$. Pour $n \geq 1$, soit $h_n = \min(Sg, n)\mathbf{1}_{[1/n ; n]}$, bornée et à support compact, et $f_n = h_n^{q-1}$. Comme $(q - 1)p = q$, $f_n \in L^p$ et $\|f_n\|_p = \|h_n\|_q^{q/p}$. Comme $h_n \leq Sg$,
$$\|h_n\|_q^q = \int h_n f_n \leq \int(Sg)f_n \leq q\|g\|_q\|h_n\|_q^{q/p}.$$
La norme $\|h_n\|_q$ étant finie et $q - \frac qp = 1$, on obtient $\|h_n\|_q \leq q\|g\|_q$. La suite $(h_n)$ croît vers $Sg$ : par convergence monotone, $\|Sg\|_q \leq q\|g\|_q$. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
