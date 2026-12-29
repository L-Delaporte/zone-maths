/**
 * Agrégation, chapitre 11 : fonctions d'une variable réelle (continuité, dérivation, Taylor, convexité, intégration).
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-11';

  const FIG_CONVEXE = '<svg class="geo-svg-figure" viewBox="0 0 320 210" width="320" height="210" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d\'une fonction convexe : la corde entre deux points A et B est au-dessus de l\'arc, la tangente au point C est au-dessous de la courbe." xmlns="http://www.w3.org/2000/svg" fill="none" stroke="var(--fig-bleu, #2563eb)"><path d="M20 103.9 Q160 258.2 300 52.4" stroke-width="2.5"/><line x1="60" y1="140.6" x2="260" y2="103.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="40" y1="153.5" x2="280" y2="197.6" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-dasharray="6 4"/><g fill="var(--text-main, #0f172a)" stroke="none" font-size="14" font-family="system-ui, sans-serif"><circle cx="60" cy="140.6" r="3.5"/><circle cx="260" cy="103.9" r="3.5"/><circle cx="120" cy="168.2" r="3.5"/><text x="62" y="129">A</text><text x="266" y="118">B</text><text x="114" y="188">C</text><text x="140" y="116">corde</text><text x="176" y="205">tangente</text></g></svg>';

  const FIG_NEWTON = '<svg class="geo-svg-figure" viewBox="0 0 320 185" width="320" height="185" style="width:100%; max-width:320px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Méthode de Newton pour une fonction croissante et convexe : les tangentes aux points d\'abscisses x0 puis x1 coupent l\'axe en x1 puis x2, qui décroissent vers le zéro l." xmlns="http://www.w3.org/2000/svg" fill="none" stroke="var(--text-main, #0f172a)"><line x1="10" y1="150" x2="312" y2="150" stroke-width="1"/><path d="M30 163.5 Q160 150.5 290 24.8" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><g stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"><line x1="280" y1="34.3" x2="156.1" y2="150"/><line x1="156.1" y1="124.4" x2="106.8" y2="150"/></g><g stroke-width="1" stroke-dasharray="4 4"><line x1="280" y1="34.3" x2="280" y2="150"/><line x1="156.1" y1="124.4" x2="156.1" y2="150"/></g><g fill="var(--text-main, #0f172a)" stroke="none" font-size="14" font-family="system-ui, sans-serif"><circle cx="280" cy="34.3" r="3.5"/><circle cx="156.1" cy="124.4" r="3.5"/><circle cx="94.9" cy="150" r="3.5"/><text x="272" y="170">x0</text><text x="149" y="170">x1</text><text x="106" y="170">x2</text><text x="88" y="142">l</text></g></svg>';

  const COURSE = {
    title: 'AG-11 : Fonctions d\'une variable réelle : dérivation, formules de Taylor, convexité, intégration',
    domain: 'Analyse',
    scope: 'both',
    intro: r`La fonction $x \mapsto x^2\sin\frac1x$, prolongée par $0$, est dérivable partout, et pourtant sa dérivée n'est pas continue en $0$. Une fonction convexe, au contraire, est automatiquement continue, et même dérivable sauf en un ensemble dénombrable de points, sans qu'on l'ait demandé.

**La question du chapitre :** que peut-on conclure d'une hypothèse de régularité, ni plus ni moins, et comment passer d'une information **locale** (une dérivée en un point) à une information **globale** (une inégalité sur un intervalle) ?`,
    prerequis: [
      { id: 'L1-CNT', pour: r`continuité, dérivation, théorème de Rolle` },
      { id: 'L1-TAY', pour: r`formules de Taylor, développements limités` },
      { id: 'L1-INT', pour: r`intégrale sur un segment` },
      { id: 'L2-ING', pour: r`intégrales généralisées` }
    ],
    objectives: [
      r`Exploiter la continuité et la dérivabilité sur un intervalle : valeurs intermédiaires, accroissements finis, théorème de Darboux.`,
      r`Choisir entre les trois formules de Taylor selon la question posée.`,
      r`Caractériser les fonctions convexes et en déduire des inégalités.`,
      r`Estimer une intégrale par une somme et contrôler l'erreur.`,
      r`Étudier une intégrale généralisée, y compris semi-convergente.`
    ],
    keyPoints: [
      {
        title: r`1. Continuité sur un intervalle`,
        content: r`:::theoreme Trois théorèmes globaux
• **Valeurs intermédiaires** : l'image d'un **intervalle** par une fonction réelle continue est un intervalle.
• **Segment** : l'image d'un **segment** par une fonction réelle continue est un segment ; la fonction est bornée et atteint ses bornes.
• **Heine** : une fonction continue sur un **segment** y est uniformément continue.
:::

:::contre-exemple Heine hors d'un segment
$x \mapsto x^2$ sur $\mathbb{R}$ et $x \mapsto \frac1x$ sur $]0 ; 1]$ sont continues, mais pas uniformément continues.
:::

:::exemple
Toute fonction continue $f : [0 ; 1] \to [0 ; 1]$ a un point fixe : $g(x) = f(x) - x$ vérifie $g(0) \geq 0 \geq g(1)$, donc $g$ s'annule.
:::

:::theoreme Injectivité et réciproque
Soit $f$ continue sur un intervalle $I$.
• Si $f$ est injective, elle est strictement monotone.
• Si $f$ est strictement monotone, elle réalise une bijection de $I$ sur l'intervalle $f(I)$, et $f^{-1}$ est continue, de même sens de variation.
• Si de plus $f$ est dérivable en $a$ avec $f'(a) \neq 0$, alors $f^{-1}$ est dérivable en $f(a)$ et $(f^{-1})'(f(a)) = \frac{1}{f'(a)}$.
:::

:::contre-exemple Valeurs intermédiaires sans continuité
La fonction égale à $\sin\frac1x$ pour $x \neq 0$ et à $0$ en $0$ a la propriété des valeurs intermédiaires sur tout intervalle, mais elle n'est pas continue en $0$.
:::

:::propriete Approximation
Sur un segment, une fonction continue est limite uniforme de fonctions en escalier, de fonctions continues affines par morceaux et de polynômes (théorème de Weierstrass, démontré au chapitre 14).
:::`
      },
      {
        title: r`2. Fonctions monotones`,
        scope: 'externe',
        content: r`Soit $f$ croissante sur un intervalle ouvert $I$.

:::theoreme Limites à gauche et à droite
En tout point $a$ de $I$, $f$ a une limite finie de chaque côté, et
$$f(a^-) = \sup_{x < a} f(x) \leq f(a) \leq \inf_{x > a} f(x) = f(a^+).$$
$f$ est continue sur $I$ si et seulement si $f(I)$ est un intervalle.
:::

:::theoreme Points de discontinuité
L'ensemble des points de discontinuité de $f$ est fini ou dénombrable.
:::

:::demonstration
1. Si $a$ est un point de discontinuité, l'intervalle $J_a = {]f(a^-) ; f(a^+)[}$ n'est pas vide.
2. Si $a < b$, $f(a^+) \leq f(b^-)$ : les intervalles $J_a$ et $J_b$ sont disjoints.
3. On choisit un rationnel dans chaque $J_a$ : on obtient une injection dans $\mathbb{Q}$.
:::

:::exemple Réciproquement
Toute partie dénombrable $\{r_1, r_2, \dots\}$ de $\mathbb{R}$ est l'ensemble des points de discontinuité d'une fonction croissante : $x \mapsto \displaystyle\sum_{r_n \leq x} 2^{-n}$.
:::

:::exemple Fonctions de répartition
Une fonction de répartition est croissante, continue à droite, de limites $0$ en $-\infty$ et $1$ en $+\infty$. Ses points de discontinuité sont les réels $x$ tels que $P(X = x) > 0$ : ils sont en quantité au plus dénombrable.
:::

:::theoreme Lebesgue (admis)
Une fonction monotone est dérivable presque partout.
:::

:::contre-exemple L'escalier de Cantor
Il est croissant, continu, non constant, et sa dérivée est nulle presque partout. On ne retrouve donc pas $f(b) - f(a)$ en intégrant $f'$.
:::`
      },
      {
        title: r`3. Dérivabilité et accroissements finis`,
        content: r`:::theoreme Rolle
Soit $a < b$ et $f : [a ; b] \to \mathbb{R}$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, avec $f(a) = f(b)$. Il existe $c \in {]a ; b[}$ tel que $f'(c) = 0$.
:::

:::theoreme Accroissements finis
• **Égalité** (fonctions réelles) : sans l'hypothèse $f(a) = f(b)$, il existe $c \in {]a ; b[}$ tel que $f(b) - f(a) = (b - a)f'(c)$.
• **Inégalité** (fonctions à valeurs réelles ou complexes) : si $|f'| \leq k$ sur $]a ; b[$, alors $|f(b) - f(a)| \leq k(b - a)$.
:::

:::contre-exemple Pas d'égalité dans $\mathbb{C}$
$t \mapsto e^{it}$ prend la même valeur en $0$ et en $2\pi$, et sa dérivée ne s'annule pas.
:::

**Conséquences sur un intervalle $I$.**

:::propriete Variations
$f$ dérivable est croissante si et seulement si $f' \geq 0$. Elle est strictement croissante si et seulement si, de plus, $f'$ n'est identiquement nulle sur aucun intervalle non réduit à un point.
:::

:::theoreme Limite de la dérivée
Si $f$ est **continue** sur $I$, dérivable sur $I \setminus \{a\}$ et si $f'(x) \to \ell \in \mathbb{R}$ quand $x \to a$, alors $f$ est dérivable en $a$ et $f'(a) = \ell$.
:::

:::contre-exemple La réciproque est fausse
$x^2\sin\frac1x$, prolongée par $0$, est dérivable en $0$, de dérivée nulle, mais sa dérivée $2x\sin\frac 1x - \cos\frac 1x$ n'a pas de limite en $0$.
:::

:::theoreme Darboux
Si $f$ est dérivable sur $I$, alors $f'(I)$ est un intervalle, **même si $f'$ n'est pas continue**. Une dérivée ne peut donc pas avoir de discontinuité par saut.
:::

:::demonstration
1. Soit $a < b$ dans $I$ et $m$ strictement compris entre $f'(a)$ et $f'(b)$, par exemple $f'(a) < m < f'(b)$. On pose $g(x) = f(x) - mx$.
2. $g$ est continue sur $[a ; b]$ : elle y atteint un minimum en un point $c$.
3. $g'(a) < 0$ : $g$ prend, près de $a$, des valeurs inférieures à $g(a)$, donc $c \neq a$. De même $g'(b) > 0$ donne $c \neq b$.
4. $c$ est un minimum intérieur : $g'(c) = 0$, soit $f'(c) = m$.
:::

:::question La fonction valant $0$ sur $]-\infty ; 0]$ et $1$ sur $]0 ; +\infty[$ a-t-elle une primitive sur $\mathbb{R}$ ?
Non. Ce serait une dérivée, donc elle aurait la propriété des valeurs intermédiaires (théorème de Darboux). Or elle ne prend que les valeurs $0$ et $1$.
:::`
      },
      {
        title: r`4. Les trois formules de Taylor`,
        content: r`:::theoreme Taylor-Young (locale)
Si $f$ est $n$ fois dérivable **en $a$** ($n \geq 1$), alors, quand $h \to 0$,
$$f(a + h) = \sum_{k=0}^n\frac{f^{(k)}(a)}{k!}h^k + o(h^n).$$
:::

:::theoreme Taylor-Lagrange (globale, fonctions réelles)
Si $f : [a ; b] \to \mathbb{R}$ est de classe $\mathcal{C}^n$ sur $[a ; b]$ et $n + 1$ fois dérivable sur $]a ; b[$, il existe $c \in {]a ; b[}$ tel que
$$f(b) = \sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(b - a)^k + \frac{f^{(n+1)}(c)}{(n+1)!}(b - a)^{n+1}.$$
:::

:::theoreme Taylor avec reste intégral (globale, à valeurs complexes ou vectorielles)
Si $f$ est de classe $\mathcal{C}^{n+1}$ sur $[a ; b]$, alors
$$f(b) = \sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(b - a)^k + \int_a^b\frac{(b - t)^n}{n!}f^{(n+1)}(t)\,dt.$$
Le reste est donc majoré en module par $\frac{(b-a)^{n+1}}{(n+1)!}\displaystyle\sup_{[a ; b]}|f^{(n+1)}|$ (**inégalité de Taylor-Lagrange**).
:::

:::methode Laquelle choisir ?
| Question posée | Formule |
|:---|:---|
| une limite, un équivalent, la position locale par rapport à une tangente | Taylor-Young |
| une inégalité sur tout un intervalle, une majoration d'erreur | Taylor-Lagrange |
| un reste à estimer finement, une fonction non réelle, une série entière, une régularité à transmettre | reste intégral |
:::

:::exemple
Pour tout $x \in \mathbb{R}$, $\left|\cos x - 1 + \frac{x^2}{2}\right| \leq \frac{x^4}{24}$ : c'est l'inégalité de Taylor-Lagrange à l'ordre $3$, car $\cos^{(4)} = \cos$ est bornée par $1$ et le terme de degré $3$ est nul.
:::`
      },
      {
        title: r`5. Développements limités et dérivabilité`,
        content: r`:::propriete
Un développement limité à l'ordre $n$ est unique. En avoir un à l'ordre $0$ équivaut à la continuité (après prolongement), à l'ordre $1$ à la dérivabilité.
:::

:::contre-exemple À partir de l'ordre $2$, l'équivalence cesse
$f(x) = x^3\sin\frac1x$, prolongée par $f(0) = 0$, vérifie $f(x) = o(x^2)$, mais elle n'est pas deux fois dérivable en $0$ : $\frac{f'(x)}{x} = 3x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$.
:::

:::propriete Intégrer, dériver
• **On peut intégrer.** Si $f$ est dérivable au voisinage de $a$ et si $f'$ a un développement limité à l'ordre $n$ en $a$, $f$ en a un à l'ordre $n + 1$, obtenu en intégrant terme à terme.
• **On ne dérive pas**, sauf si l'on sait que $f'$ a un développement limité, par exemple lorsque $f$ est de classe $\mathcal{C}^\infty$.
:::

:::contre-exemple Une fonction plate
La fonction égale à $e^{-1/x^2}$ pour $x \neq 0$ et à $0$ en $0$ est de classe $\mathcal{C}^\infty$, et toutes ses dérivées en $0$ sont nulles. Sa série de Taylor en $0$ converge partout, mais pas vers $f$.
:::

:::propriete Extremums
Soit $f$ une fonction $p$ fois dérivable en $a$, point intérieur, avec $p \geq 2$, $f'(a) = \dots = f^{(p-1)}(a) = 0$ et $f^{(p)}(a) \neq 0$. Alors $f$ a un extremum local en $a$ si et seulement si $p$ est **pair** ; c'est un minimum strict si $f^{(p)}(a) > 0$.
:::`
      },
      {
        title: r`6. Fonctions convexes : caractérisations`,
        content: r`:::definition
$f : I \to \mathbb{R}$ est **convexe** si, pour tous $x, y \in I$ et $t \in [0 ; 1]$, $f((1 - t)x + ty) \leq (1 - t)f(x) + tf(y)$.
:::

:::theoreme Deux reformulations, sans régularité
• L'**épigraphe** $\{(x, y) : x \in I,\ y \geq f(x)\}$ est une partie convexe du plan.
• Pour tout $a \in I$, la **pente** $x \mapsto \frac{f(x) - f(a)}{x - a}$ est croissante sur $I \setminus \{a\}$.
:::

:::propriete Inégalité des trois pentes
Pour $x < y < z$ dans $I$ :
$$\frac{f(y) - f(x)}{y - x} \leq \frac{f(z) - f(x)}{z - x} \leq \frac{f(z) - f(y)}{z - y}.$$
:::

${FIG_CONVEXE}

:::theoreme Fonctions régulières
• Si $f$ est dérivable sur $I$, sont équivalents : $f$ convexe ; $f'$ croissante ; la courbe de $f$ est au-dessus de chacune de ses tangentes.
• Si $f$ est deux fois dérivable, $f$ est convexe si et seulement si $f'' \geq 0$. Si $f'' > 0$, elle est strictement convexe.
:::

:::contre-exemple
$x \mapsto x^4$ est strictement convexe, alors que sa dérivée seconde s'annule en $0$.
:::

:::theoreme Minimum d'une fonction convexe
• Un minimum **local** est **global**.
• Si $f$ est dérivable, tout point critique est un minimum global.
• Si $f$ est strictement convexe, elle a au plus un point de minimum.
:::`
      },
      {
        title: r`7. Inégalités de convexité`,
        content: r`:::theoreme Jensen
Si $f$ est convexe sur $I$, $x_1, \dots, x_n \in I$, et si $\lambda_1, \dots, \lambda_n \geq 0$ ont pour somme $1$, alors $f\big(\sum\lambda_ix_i\big) \leq \sum\lambda_if(x_i)$.

**Version intégrale.** Si $g : [a ; b] \to I$ est continue et si $f$ est continue et convexe sur $I$, alors $f\Big(\frac{1}{b-a}\int_a^bg\Big) \leq \frac{1}{b-a}\int_a^bf \circ g$.
:::

:::exemple Moyennes
Pour $x_i > 0$, $\sqrt[n]{x_1\cdots x_n} \leq \frac{x_1 + \dots + x_n}{n}$, avec égalité si et seulement si les $x_i$ sont égaux. C'est l'inégalité de Jensen pour $-\ln$, strictement convexe.
:::

**Trois inégalités en chaîne.** On fixe $p, q > 1$ tels que $\frac1p + \frac1q = 1$.

:::theoreme
• **Young** : pour $a, b \geq 0$, $ab \leq \frac{a^p}{p} + \frac{b^q}{q}$.
• **Hölder** : $\sum|x_iy_i| \leq \big(\sum|x_i|^p\big)^{1/p}\big(\sum|y_i|^q\big)^{1/q}$. Pour $p = 2$, c'est l'inégalité de Cauchy-Schwarz.
• **Minkowski** : pour $p \geq 1$, $\|x + y\|_p \leq \|x\|_p + \|y\|_p$.
:::

:::demonstration
1. **Young.** Si $a, b > 0$, la concavité de $\ln$ donne $\ln\big(\frac{a^p}{p} + \frac{b^q}{q}\big) \geq \frac{1}{p}\ln a^p + \frac 1q\ln b^q = \ln(ab)$.
2. **Hölder.** On se ramène par homogénéité à $\|x\|_p = \|y\|_q = 1$, puis on somme $|x_iy_i| \leq \frac{|x_i|^p}{p} + \frac{|y_i|^q}{q}$ : le total est $\frac 1p + \frac 1q = 1$.
3. **Minkowski**, pour $p > 1$. On écrit $\sum|x_i + y_i|^p \leq \sum|x_i||x_i + y_i|^{p-1} + \sum|y_i||x_i + y_i|^{p-1}$, et on applique Hölder à chaque somme, avec $(p-1)q = p$.
:::

:::propriete Hermite-Hadamard
Si $f$ est continue et convexe sur $[a ; b]$, alors $f\big(\frac{a+b}{2}\big) \leq \frac{1}{b-a}\displaystyle\int_a^bf \leq \frac{f(a) + f(b)}{2}$.
:::

:::exemple Encadrements usuels
$e^x \geq 1 + x$ sur $\mathbb{R}$ ; $\ln x \leq x - 1$ sur $]0 ; +\infty[$ ; $\frac{2}{\pi}x \leq \sin x \leq x$ sur $[0 ; \frac\pi2]$. Les deux premiers comparent une courbe à une tangente, le troisième la compare à une corde et à une tangente.
:::`
      },
      {
        title: r`8. Régularité des fonctions convexes`,
        scope: 'externe',
        content: r`Aucune régularité n'est supposée dans la définition, mais elle en découle à l'intérieur de l'intervalle.

:::theoreme
Soit $f$ convexe sur un intervalle **ouvert** $I$.
• $f$ a en tout point une dérivée à gauche $f'_g$ et une dérivée à droite $f'_d$, finies. Pour $x < y$, $f'_g(x) \leq f'_d(x) \leq f'_g(y) \leq f'_d(y)$.
• $f$ est donc continue sur $I$, et lipschitzienne sur tout segment contenu dans $I$.
• L'ensemble des points où $f$ n'est pas dérivable est fini ou dénombrable.
:::

:::corollaire
• Si $f$ est dérivable sur $I$, elle est de classe $\mathcal{C}^1$ : sa dérivée est croissante et a la propriété des valeurs intermédiaires.
• $f$ est le maximum de ses minorantes affines : $f(x) = \max\{\varphi(x) : \varphi \text{ affine}, \varphi \leq f\}$.
:::

:::contre-exemple Au bord, tout peut arriver
La fonction nulle sur $]0 ; 1]$ et égale à $1$ en $0$ est convexe sur $[0 ; 1]$, mais n'y est pas continue.
:::

:::propriete Deux compléments
• Une fonction convexe et majorée sur $\mathbb{R}$ est constante.
• Si $f$ est **continue** et vérifie $f\big(\frac{x+y}{2}\big) \leq \frac{f(x) + f(y)}{2}$ pour tous $x, y$, alors $f$ est convexe. La continuité ne peut pas être supprimée.
:::`
      },
      {
        title: r`9. Intégrale sur un segment et sommes de Riemann`,
        content: r`:::theoreme Théorème fondamental
Si $f$ est **continue** sur l'intervalle $I$ et $a \in I$, alors $x \mapsto \int_a^xf$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$.
:::

:::theoreme Changement de variable
Si $\varphi : [\alpha ; \beta] \to I$ est de classe $\mathcal{C}^1$ et $f$ continue sur $I$, alors $\displaystyle\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,dx = \int_\alpha^\beta f(\varphi(t))\varphi'(t)\,dt$. On ne demande pas que $\varphi$ soit monotone.
:::

:::propriete Première formule de la moyenne
Si $f$ est continue et $g$ continue par morceaux et **positive** sur $[a ; b]$, il existe $c \in [a ; b]$ tel que $\int_a^bfg = f(c)\int_a^bg$.
:::

:::theoreme Sommes de Riemann
Si $f$ est continue par morceaux sur $[a ; b]$, alors $\displaystyle\frac{b-a}{n}\sum_{k=1}^nf\Big(a + k\frac{b-a}{n}\Big) \to \int_a^bf$.
:::

:::exemple
$\displaystyle\sum_{k=1}^n\frac{1}{n + k} = \frac 1n\sum_{k=1}^n\frac{1}{1 + \frac kn} \to \int_0^1\frac{dx}{1 + x} = \ln 2$.
:::

**Erreurs**, avec $n$ sous-intervalles et $M_j = \sup_{[a ; b]}|f^{(j)}|$, pour $f$ assez régulière :

| Méthode | Majoration de l'erreur | Exacte pour les polynômes de degré au plus |
| --- | --- | --- |
| Rectangles | $\frac{(b-a)^2}{2n}M_1$ | $0$ |
| Point milieu | $\frac{(b-a)^3}{24n^2}M_2$ | $1$ |
| Trapèzes | $\frac{(b-a)^3}{12n^2}M_2$ | $1$ |
| Simpson | $\frac{(b-a)^5}{2880n^4}M_4$ | $3$ |

Pour $f$ de classe $\mathcal{C}^1$ sur $[0 ; 1]$, l'erreur des rectangles à droite est équivalente à $\frac{f(1) - f(0)}{2n}$ dès que $f(1) \neq f(0)$.`
      },
      {
        title: r`10. Intégrales généralisées`,
        content: r`:::definition
Soit $f$ continue par morceaux sur $[a ; +\infty[$. L'intégrale $\int_a^{+\infty}f$ **converge** si $\int_a^xf$ a une limite finie quand $x \to +\infty$. Elle converge **absolument** si $\int_a^{+\infty}|f|$ converge, ce qui entraîne la convergence.
:::

:::propriete Références
$\int_1^{+\infty}\frac{dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$ ; $\int_0^1\frac{dt}{t^\alpha}$ converge si et seulement si $\alpha < 1$.
:::

:::theoreme Comparaison
Soit $g \geq 0$.
• Si $f = O(g)$, la convergence de $\int g$ entraîne la convergence absolue de $\int f$.
• Si $f \sim g$, les deux intégrales ont la même nature.
• Les relations $O$, $o$ et $\sim$ s'intègrent comme pour les séries : sur les restes en cas de convergence, sur les intégrales partielles en cas de divergence.
:::

:::theoreme Critère d'Abel
Si $f$ est de classe $\mathcal{C}^1$, décroît vers $0$, et si $g$ est continue avec $x \mapsto \int_a^xg$ bornée, alors $\int_a^{+\infty}fg$ converge (intégration par parties).
:::

:::exemple
$\int_1^{+\infty}\frac{\sin t}{t^\alpha}\,dt$ converge absolument pour $\alpha > 1$, est semi-convergente pour $0 < \alpha \leq 1$ et diverge pour $\alpha \leq 0$.
:::

:::contre-exemple Convergence de l'intégrale et limite en l'infini
$\int_a^{+\infty}f$ peut converger sans que $f(t) \to 0$, même si $f$ est continue et positive : il suffit de pics de hauteur $1$, centrés en chaque entier $n$, de largeur $2^{-n}$.
:::

:::propriete Quand peut-on conclure que $f(t) \to 0$ ?
Si $\int_a^{+\infty}f$ converge et si $f$ est uniformément continue, ou si l'on sait déjà que $f$ a une limite.
:::

:::question Si $f$ est positive, décroissante et si $\int_1^{+\infty}f$ converge, que peut-on dire de $xf(x)$ ?
Il tend vers $0$. Par décroissance, $\frac x2f(x) \leq \int_{x/2}^xf(t)\,dt$, et ce membre de droite tend vers $0$, comme différence de deux intégrales partielles.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Choisir la bonne formule de Taylor',
        example: r`Trois questions : une limite, une inégalité, une série.`,
        steps: [
          r`**1. Une limite : Taylor-Young.** $\displaystyle\lim_{x \to 0}\frac{\tan x - x}{x - \sin x}$. On a $\tan x - x \sim \frac{x^3}{3}$ et $x - \sin x \sim \frac{x^3}{6}$ : la limite vaut $2$. L'information utile est locale, un reste en $o(x^3)$ suffit.`,
          r`**2. Une inégalité globale : Taylor-Lagrange.** Pour $x \geq 0$, montrer que $x - \frac{x^3}{6} \leq \sin x \leq x - \frac{x^3}{6} + \frac{x^5}{120}$. À l'ordre $2$ : $\sin x = x - \frac{x^3}{6}\cos c$ avec $\cos c \leq 1$, d'où la minoration. À l'ordre $4$ : $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120}\cos c'$, d'où la majoration.`,
          r`**3. Une série : reste intégral.** Pour $x \in {]-1 ; 1[}$, montrer que $\ln(1 + x) = \sum_{k \geq 1}\frac{(-1)^{k-1}}{k}x^k$. Le reste à l'ordre $n$ est $R_n(x) = (-1)^n\displaystyle\int_0^x\frac{(x - t)^n}{(1 + t)^{n+1}}\,dt$.`,
          r`**4. Majorer ce reste.** Pour $t$ entre $0$ et $x$, on vérifie que $\left|\frac{x - t}{1 + t}\right| \leq |x|$. Si $x \leq t \leq 0$, cela équivaut à $t(1 + x) \leq 0$ ; si $0 \leq t \leq x$, c'est immédiat. Donc $|R_n(x)| \leq |x|^n\,|\ln(1 + x)| \to 0$.`,
          r`**5. Pourquoi pas Taylor-Lagrange ici ?** Le reste vaut alors $\frac{(-1)^nx^{n+1}}{(n+1)(1 + c)^{n+1}}$ avec $c$ inconnu entre $0$ et $x$. Pour $x$ proche de $-1$, la quantité $\frac{|x|}{1 + c}$ peut dépasser $1$ : on ne peut pas conclure.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité par convexité',
        example: r`Si $x_1, \dots, x_n > 0$ ont pour somme $1$, montrer que $\displaystyle\sum_{i=1}^n\Big(x_i + \frac{1}{x_i}\Big)^2 \geq \frac{(n^2 + 1)^2}{n}$.`,
        steps: [
          r`**1. Reconnaître la structure.** Le membre de gauche est une somme $\sum f(x_i)$, avec une contrainte sur $\sum x_i$ : c'est le cadre de l'inégalité de Jensen à poids égaux.`,
          r`**2. Étudier la convexité.** $f(x) = \big(x + \frac1x\big)^2 = x^2 + 2 + \frac{1}{x^2}$, donc $f''(x) = 2 + \frac{6}{x^4} > 0$ sur $]0 ; +\infty[$.`,
          r`**3. Appliquer Jensen.** $\frac1n\sum f(x_i) \geq f\big(\frac1n\sum x_i\big) = f\big(\frac1n\big) = \big(\frac1n + n\big)^2$. On multiplie par $n$ : $n \cdot \frac{(1 + n^2)^2}{n^2} = \frac{(n^2+1)^2}{n}$.`,
          r`**4. Cas d'égalité.** La stricte convexité donne l'égalité si et seulement si tous les $x_i$ valent $\frac1n$.`,
          r`**5. Si Jensen ne s'applique pas directement**, on peut chercher une tangente : $f(x) \geq f(a) + f'(a)(x - a)$, puis sommer. C'est la même idée, et elle ne demande l'inégalité que sur les valeurs utiles.`
        ]
      },
      {
        title: r`Méthode : Étudier une intégrale généralisée oscillante`,
        example: r`$\displaystyle\int_0^{+\infty}\frac{\sin t}{\sqrt t + \sin t}\,dt$`,
        steps: [
          r`**1. Domaine.** Pour $0 < t \leq 1$, $\sin t > 0$ ; pour $t > 1$, $\sqrt t > 1 \geq -\sin t$. Le dénominateur est strictement positif sur $]0 ; +\infty[$ et la fonction $f$ est continue. En $0$, $f(t) \sim \frac{t}{\sqrt t} = \sqrt t \to 0$ : pas de difficulté.`,
          r`**2. Le piège en $+\infty$.** $f(t) \sim \frac{\sin t}{\sqrt t}$, dont l'intégrale converge, mais ces fonctions changent de signe : l'équivalent ne permet pas de conclure.`,
          r`**3. Développer.** $f(t) = \dfrac{\sin t}{\sqrt t}\Big(1 + \dfrac{\sin t}{\sqrt t}\Big)^{-1} = \dfrac{\sin t}{\sqrt t} - \dfrac{\sin^2t}{t} + O\Big(\dfrac{1}{t^{3/2}}\Big)$.`,
          r`**4. Étudier chaque terme.** Le premier donne une intégrale convergente (critère d'Abel). Le troisième est intégrable. Pour le deuxième, $\frac{\sin^2t}{t} = \frac{1}{2t} - \frac{\cos 2t}{2t}$ : le terme $\frac{1}{2t}$ diverge et l'autre converge.`,
          r`**5. Conclusion.** L'intégrale **diverge** : $\int_1^xf(t)\,dt = -\frac12\ln x + C + o(1)$ pour une constante $C$, donc elle tend vers $-\infty$.`
        ]
      }
    ],
    developments: [
      {
        title: 'Régularité des fonctions convexes : dérivées à gauche et à droite, droites d\'appui',
        scope: 'externe',
        lessons: agregLecons([228, 229, 253], []),
        statement: r`Soit $I$ un intervalle ouvert non vide et $f : I \to \mathbb{R}$ une fonction convexe.
**1.** $f$ a en tout point de $I$ une dérivée à gauche et une dérivée à droite, finies ; pour $x < y$ dans $I$, $f'_g(x) \leq f'_d(x) \leq f'_g(y) \leq f'_d(y)$. En particulier, $f$ est continue.
**2.** L'ensemble des points où $f$ n'est pas dérivable est fini ou dénombrable.
**3.** Si $c \in I$ et $m \in [f'_g(c) ; f'_d(c)]$, alors $f(x) \geq f(c) + m(x - c)$ pour tout $x \in I$. En particulier, $c$ est un point de minimum de $f$ si et seulement si $f'_g(c) \leq 0 \leq f'_d(c)$.`,
        proof: r`:::idee
Toute la preuve tient dans l'inégalité des trois pentes. Une pente croissante a des limites à gauche et à droite : ce sont les dérivées cherchées.
:::

Pour $x \neq y$ dans $I$, notons $\tau(x, y) = \dfrac{f(y) - f(x)}{y - x} = \tau(y, x)$.

**Étape 1 : inégalité des pentes.** Soit $x < y < z$ dans $I$. On écrit $y = (1 - t)x + tz$ avec $t = \frac{y - x}{z - x} \in {]0 ; 1[}$. La convexité donne $f(y) - f(x) \leq t\,(f(z) - f(x))$, c'est-à-dire $\tau(x, y) \leq \tau(x, z)$.

Elle donne aussi $f(z) - f(y) \geq (1 - t)(f(z) - f(x))$, avec $1 - t = \frac{z - y}{z - x}$, c'est-à-dire $\tau(x, z) \leq \tau(y, z)$. Ainsi
$$\tau(x, y) \leq \tau(x, z) \leq \tau(y, z).$$
Ces inégalités, appliquées aux trois positions possibles de $c$, montrent que, pour $c \in I$ fixé, la fonction $x \mapsto \tau(c, x)$ est croissante sur $I \setminus \{c\}$.

**Étape 2 : dérivées à gauche et à droite (point 1).** Soit $c \in I$. **Comme $I$ est ouvert**, il existe $y_0 < c < z_0$ dans $I$. La fonction croissante $z \mapsto \tau(c, z)$ est minorée sur $I \cap {]c ; +\infty[}$ par $\tau(c, y_0)$ : elle a donc une limite finie en $c^+$, qui est
$$f'_d(c) = \inf_{z > c}\tau(c, z).$$
De même $f'_g(c) = \sup_{y < c}\tau(c, y)$ existe et est finie. Comme $\tau(c, y) \leq \tau(c, z)$ dès que $y < c < z$, on obtient $f'_g(c) \leq f'_d(c)$. Une fonction dérivable à gauche et à droite en $c$ y est continue à gauche et à droite, donc continue.
Soit enfin $x < y$ dans $I$. Par définition des bornes, $f'_d(x) \leq \tau(x, y) = \tau(y, x) \leq f'_g(y)$. D'où les inégalités annoncées.

**Étape 3 : points de non-dérivabilité (point 2).** Soit $D$ l'ensemble des points où $f$ n'est pas dérivable. D'après le premier point, $x \in D$ si et seulement si $f'_g(x) < f'_d(x)$, c'est-à-dire si l'intervalle ouvert $J_x = {]f'_g(x) ; f'_d(x)[}$ est non vide. Pour $x < y$ dans $D$, on a $f'_d(x) \leq f'_g(y)$, donc $J_x \cap J_y = \varnothing$.

Choisissons un rationnel $q_x$ dans chaque $J_x$ : l'application $x \mapsto q_x$ est injective de $D$ dans $\mathbb{Q}$. Donc $D$ est fini ou dénombrable.

**Étape 4 : droites d'appui (point 3).** Soit $m \in [f'_g(c) ; f'_d(c)]$ et $x \in I$. Si $x > c$, alors $\tau(c, x) \geq f'_d(c) \geq m$, donc $f(x) - f(c) \geq m(x - c)$. Si $x < c$, alors $\tau(c, x) \leq f'_g(c) \leq m$ et, en multipliant par $x - c < 0$, on obtient encore $f(x) - f(c) \geq m(x - c)$. Le cas $x = c$ est évident.
Si $f'_g(c) \leq 0 \leq f'_d(c)$, on prend $m = 0$ : $f(x) \geq f(c)$ pour tout $x$.

Réciproquement, si $c$ est un point de minimum, alors $\tau(c, z) \geq 0$ pour $z > c$ et $\tau(c, y) \leq 0$ pour $y < c$, d'où $f'_g(c) \leq 0 \leq f'_d(c)$ par passage à la limite. $\blacksquare$

**Application.** Le troisième point démontre l'inégalité de Jensen sans régularité. Si $X$ est une variable aléatoire intégrable à valeurs dans $I$ telle que $f(X)$ soit intégrable, alors $c = E(X) \in I$ et, en prenant l'espérance dans $f(X) \geq f(c) + m(X - c)$, on trouve $E(f(X)) \geq f(E(X))$.`,
        tips: [
          r`Faire un dessin des trois points et des trois pentes avant d'écrire la moindre inégalité.`,
          r`Avoir un exemple où $D$ est infini : si $(r_n)$ est une énumération des rationnels de $[0 ; 1]$, la fonction $f(x) = \sum_{n \geq 1}2^{-n}|x - r_n|$ est convexe et n'est pas dérivable exactement aux points $r_n$.`,
          r`Le jury peut demander ce qui change si $I$ est fermé : la continuité peut être perdue aux extrémités.`
        ]
      },
      {
        title: 'Méthode de Newton pour une fonction convexe',
        lessons: agregLecons([218, 226, 228, 229, 253], [201, 204, 208, 209, 219, 402, 407, 430]),
        statement: r`Soit $f : [a ; b] \to \mathbb{R}$ de classe $\mathcal{C}^2$ telle que $f(a) < 0 < f(b)$, avec $f' > 0$ et $f'' > 0$ sur $[a ; b]$. On pose $m = \min f'$, $M = \max f''$ et $K = \dfrac{M}{2m}$.
**1.** $f$ a un unique zéro $\ell \in {]a ; b[}$. Pour tout $x_0 \in [\ell ; b]$, la suite $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$ est bien définie, décroissante, et converge vers $\ell$.
**2.** Pour tout $n$, $0 \leq x_{n+1} - \ell \leq K(x_n - \ell)^2$, donc $K(x_n - \ell) \leq \big(K(x_0 - \ell)\big)^{2^n}$.
**3.** Si $x_0 > \ell$, alors $x_{n+1} - \ell \sim \dfrac{f''(\ell)}{2f'(\ell)}(x_n - \ell)^2$ : la convergence est exactement quadratique.`,
        proof: [FIG_NEWTON, r`**Étape 1 : préliminaire.** Les fonctions $f'$ et $f''$ sont continues sur un segment, donc $m > 0$ et $M$ est fini. La fonction $f$ est continue et strictement croissante, avec $f(a) < 0 < f(b)$ : elle a un unique zéro $\ell \in {]a ; b[}$. Posons $\varphi(x) = x - \dfrac{f(x)}{f'(x)}$ sur $[a ; b]$.

**Étape 2 : formule de l'erreur.** Soit $x \in [\ell ; b]$. La formule de Taylor-Lagrange à l'ordre $1$ entre $x$ et $\ell$ fournit $c_x \in [\ell ; x]$ tel que
$$0 = f(\ell) = f(x) + (\ell - x)f'(x) + \frac{(\ell - x)^2}{2}f''(c_x).$$
En divisant par $f'(x) > 0$, on obtient $\dfrac{f(x)}{f'(x)} = (x - \ell) - \dfrac{f''(c_x)}{2f'(x)}(x - \ell)^2$, donc
$$\varphi(x) - \ell = \frac{f''(c_x)}{2f'(x)}(x - \ell)^2. \qquad (\ast)$$

**Étape 3 : monotonie et convergence (point 1).** Soit $x \in [\ell ; b]$. **Comme $f'' > 0$**, la formule $(\ast)$ donne $\varphi(x) \geq \ell$.

Géométriquement, la tangente est sous la courbe, donc elle coupe l'axe à droite de $\ell$. Comme $f(x) \geq 0$ et $f'(x) > 0$, on a aussi $\varphi(x) \leq x$.

Ainsi $\ell \leq \varphi(x) \leq x \leq b$ : l'intervalle $[\ell ; b]$ est stable par $\varphi$, la suite est bien définie, décroissante et minorée par $\ell$. Elle converge vers un réel $\ell' \in [\ell ; b]$. La fonction $\varphi$ est continue, donc $\varphi(\ell') = \ell'$, c'est-à-dire $f(\ell') = 0$, et $\ell' = \ell$.

**Étape 4 : vitesse (point 2).** Dans $(\ast)$, on majore $f''(c_x)$ par $M$ et on minore $f'(x)$ par $m$ : $0 \leq x_{n+1} - \ell \leq K(x_n - \ell)^2$. Posons $\delta_n = K(x_n - \ell) \geq 0$. Alors $\delta_{n+1} \leq \delta_n^2$, et une récurrence immédiate donne $\delta_n \leq \delta_0^{2^n}$.

**Étape 5 : équivalent (point 3).** Si $x_0 > \ell$, la formule $(\ast)$ et l'hypothèse $f'' > 0$ montrent que $x_n > \ell$ pour tout $n$. On peut donc écrire
$$\frac{x_{n+1} - \ell}{(x_n - \ell)^2} = \frac{f''(c_n)}{2f'(x_n)}, \qquad c_n \in [\ell ; x_n].$$
Comme $x_n \to \ell$, on a aussi $c_n \to \ell$ et, par continuité de $f'$ et $f''$, le quotient tend vers $\dfrac{f''(\ell)}{2f'(\ell)} \neq 0$. $\blacksquare$

**Exemple.** Pour $f(x) = x^2 - 2$ sur $[1 ; 2]$, on a $m = 2$, $M = 2$ et $K = \frac12$. L'itération s'écrit $x_{n+1} = \frac12\big(x_n + \frac{2}{x_n}\big)$. Avec $x_0 = 2$, $K(x_0 - \sqrt2) \leq 0{,}3$, donc $0 \leq x_4 - \sqrt2 \leq 2 \times 0{,}3^{16} < 10^{-8}$. L'erreur réelle est voisine de $1{,}6 \times 10^{-12}$.`].join('\n\n'),
        tips: [
          r`Tracer la figure : une tangente sous la courbe explique à elle seule la monotonie.`,
          r`Si $x_0 \in [a ; \ell[$, la formule $(\ast)$ reste valable : le point suivant est à droite de $\ell$, mais il peut sortir de $[a ; b]$. Savoir le dire.`,
          r`L'estimation $K(x_n - \ell) \leq \delta_0^{2^n}$ n'est utile que si $\delta_0 < 1$. Sinon, on attend quelques étapes, ce que garantit la convergence.`
        ]
      },
      {
        title: r`Inégalités de Kolmogorov entre les dérivées successives`,
        lessons: agregLecons([218, 228], [209, 433]),
        statement: r`Soit $n \geq 2$ et $f : \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^n$, telle que $f$ et $f^{(n)}$ soient bornées. Alors toutes les dérivées $f^{(k)}$, $0 \leq k \leq n$, sont bornées et, en notant $M_k = \sup_{\mathbb{R}}|f^{(k)}|$,
$$M_k \leq 2^{k(n-k)/2}\,M_0^{1 - k/n}\,M_n^{k/n} \qquad (1 \leq k \leq n - 1).$$
Pour $n = 2$ : $M_1 \leq \sqrt{2M_0M_2}$.`,
        proof: r`:::idee
La formule de Taylor écrite au point $x_n$ donne une expression exacte de l'erreur suivante. Son signe donne la monotonie, sa taille donne la vitesse quadratique.
:::

**Étape 1 : les dérivées intermédiaires sont bornées.** Soit $x \in \mathbb{R}$ et $j \in \{1, \dots, n - 1\}$. La formule de Taylor-Lagrange entre $x$ et $x + j$ donne un réel $\xi_j$ tel que
$$\sum_{k=1}^{n-1}\frac{j^k}{k!}f^{(k)}(x) = f(x + j) - f(x) - \frac{j^n}{n!}f^{(n)}(\xi_j).$$
Le second membre est majoré en valeur absolue par $2M_0 + \frac{n^n}{n!}M_n$, indépendamment de $x$. Le premier membre est la $j$-ième coordonnée de $V\,\big(f'(x), \dots, f^{(n-1)}(x)\big)^{\mathsf T}$, où $V = \big(\frac{j^k}{k!}\big)_{1 \leq j, k \leq n-1}$. Cette matrice est inversible : à des facteurs non nuls près sur les lignes et les colonnes, c'est la matrice de Vandermonde des réels distincts $1, 2, \dots, n - 1$.

En multipliant par $V^{-1}$, qui ne dépend pas de $x$, on voit que $f', \dots, f^{(n-1)}$ sont bornées.

**Étape 2 : cas $n = 2$.** Soit $x \in \mathbb{R}$ et $h > 0$. La formule de Taylor-Lagrange à l'ordre $1$ donne
$$f(x + h) = f(x) + hf'(x) + \frac{h^2}{2}f''(\xi), \qquad f(x - h) = f(x) - hf'(x) + \frac{h^2}{2}f''(\eta).$$
Par différence, $2hf'(x) = f(x + h) - f(x - h) - \frac{h^2}{2}\big(f''(\xi) - f''(\eta)\big)$, donc
$$|f'(x)| \leq \frac{M_0}{h} + \frac{h}{2}M_2 \qquad \text{pour tout } h > 0.$$
Si $M_2 > 0$ et $M_0 > 0$, on choisit $h = \sqrt{2M_0/M_2}$, qui minimise le second membre : $|f'(x)| \leq \sqrt{2M_0M_2}$. Si $M_2 = 0$, on fait tendre $h$ vers $+\infty$ ; si $M_0 = 0$, $f$ est nulle. Dans tous les cas, $M_1^2 \leq 2M_0M_2$.

**Étape 3 : cas général.** Pour $1 \leq k \leq n - 1$, la fonction $f^{(k-1)}$ est de classe $\mathcal{C}^2$, bornée, à dérivée seconde bornée d'après l'étape 1 (ou l'hypothèse si $k = n - 1$). L'étape 2 donne
$$M_k^2 \leq 2M_{k-1}M_{k+1}. \qquad (\ast)$$

*Cas particulier.* Si l'un des $M_k$, $0 \leq k \leq n$, est nul, alors $f$ est une fonction polynomiale bornée, donc constante. Dans ce cas $M_k = 0$ pour $k \geq 1$, et l'inégalité est vraie.

*Sinon*, posons $b_k = \ln M_k + \dfrac{k^2}{2}\ln 2$. En prenant le logarithme de $(\ast)$ et puisque $(k-1)^2 + (k+1)^2 = 2k^2 + 2$,
$$2b_k = 2\ln M_k + k^2\ln 2 \leq \ln M_{k-1} + \ln M_{k+1} + (k^2 + 1)\ln 2 = b_{k-1} + b_{k+1}.$$
Autrement dit $b_k - b_{k-1} \leq b_{k+1} - b_k$ : les accroissements de $(b_k)_{0 \leq k \leq n}$ sont croissants. La moyenne des $k$ premiers est donc au plus égale à la moyenne de tous :
$$\frac{b_k - b_0}{k} \leq \frac{b_n - b_0}{n}, \qquad \text{soit} \qquad b_k \leq \Big(1 - \frac kn\Big)b_0 + \frac knb_n.$$
On remplace : $\ln M_k \leq \big(1 - \frac kn\big)\ln M_0 + \frac kn\ln M_n + \frac{1}{2}\big(\frac kn n^2 - k^2\big)\ln 2$. Comme $\frac kn n^2 - k^2 = k(n - k)$, on obtient l'inégalité annoncée en prenant l'exponentielle. $\blacksquare$`,
        tips: [
          r`Commencer par énoncer et démontrer le cas $n = 2$ : c'est le cœur de la preuve, et il se comprend seul.`,
          r`Expliquer le terme $\frac{k^2}{2}\ln 2$ : il absorbe la constante $2$ pour rendre la suite $(b_k)$ convexe.`,
          r`Question naturelle : que se passe-t-il sur $[0 ; +\infty[$ ? On n'a plus accès à $f(x - h)$ ; la même méthode donne $M_1 \leq 2\sqrt{M_0M_2}$.`
        ]
      },
      {
        title: 'Méthode de Laplace et application à une fonction de Bessel',
        lessons: agregLecons([218, 224, 235, 236, 239], [209, 414, 419, 420, 424]),
        statement: r`Soit $a < c < b$, $\varphi : [a ; b] \to \mathbb{R}$ de classe $\mathcal{C}^2$ telle que $\varphi(x) > \varphi(c)$ pour tout $x \neq c$ et $\varphi''(c) > 0$. Soit $g : [a ; b] \to \mathbb{R}$ continue avec $g(c) \neq 0$. Alors, quand $n \to +\infty$,
$$\int_a^bg(x)\,e^{-n\varphi(x)}\,dx \sim g(c)\sqrt{\frac{2\pi}{n\varphi''(c)}}\;e^{-n\varphi(c)}.$$
**Application.** $\displaystyle\sum_{k=0}^{+\infty}\frac{(n/2)^{2k}}{(k!)^2} = \frac{1}{2\pi}\int_{-\pi}^\pi e^{n\cos\theta}\,d\theta \sim \frac{e^n}{\sqrt{2\pi n}}$.`,
        proof: r`:::idee
On démontre d'abord le cas $n = 2$ en comparant $f(x + h)$ et $f(x - h)$, puis on choisit le meilleur $h$. Le cas général s'en déduit par un argument de convexité sur les logarithmes des $M_k$.
:::

En remplaçant $\varphi$ par $\varphi - \varphi(c)$, ce qui multiplie l'intégrale par $e^{n\varphi(c)}$, on se ramène au cas $\varphi(c) = 0$. Alors $\varphi(x) > 0$ pour $x \neq c$. Comme $c$ est un minimum intérieur, $\varphi'(c) = 0$.

**Étape 1 : une minoration quadratique.** Montrons qu'il existe $\mu > 0$ tel que $\varphi(x) \geq \mu(x - c)^2$ pour tout $x \in [a ; b]$. La fonction
$$\psi(x) = \frac{\varphi(x)}{(x - c)^2} \quad (x \neq c), \qquad \psi(c) = \frac{\varphi''(c)}{2}$$
est continue sur $[a ; b]$ : en $c$, c'est la formule de Taylor-Young à l'ordre $2$, $\varphi(x) = \frac{\varphi''(c)}{2}(x - c)^2 + o((x - c)^2)$. Elle est strictement positive en tout point. Sur le segment $[a ; b]$, elle atteint donc un minimum $\mu > 0$.

**Étape 2 : changement d'échelle.** L'intégrale se concentre autour de $c$ à l'échelle $\frac{1}{\sqrt n}$. On pose $x = c + \frac{t}{\sqrt n}$ :
$$\sqrt n\int_a^bg(x)e^{-n\varphi(x)}\,dx = \int_{\mathbb{R}}F_n(t)\,dt,$$
où $F_n(t) = g\big(c + \frac{t}{\sqrt n}\big)\exp\big(-n\varphi\big(c + \frac{t}{\sqrt n}\big)\big)$ si $c + \frac{t}{\sqrt n} \in [a ; b]$, et $F_n(t) = 0$ sinon. Chaque $F_n$ est continue par morceaux.

**Étape 3 : passage à la limite.** Soit $t \in \mathbb{R}$ fixé. Comme $a < c < b$, on a $c + \frac{t}{\sqrt n} \in [a ; b]$ pour $n$ assez grand, et
$$n\varphi\Big(c + \frac{t}{\sqrt n}\Big) = t^2\,\psi\Big(c + \frac{t}{\sqrt n}\Big) \xrightarrow[n \to +\infty]{} \frac{\varphi''(c)}{2}t^2.$$
Par continuité de $g$, $F_n(t) \to g(c)\,e^{-\varphi''(c)t^2/2}$, fonction continue de $t$. L'étape 1 donne la domination
$$|F_n(t)| \leq \|g\|_\infty\,e^{-\mu t^2} \qquad \text{pour tous } n \geq 1 \text{ et } t \in \mathbb{R},$$
et $t \mapsto e^{-\mu t^2}$ est intégrable sur $\mathbb{R}$, indépendante de $n$. D'après le théorème de convergence dominée,
$$\sqrt n\int_a^bg(x)e^{-n\varphi(x)}\,dx \to g(c)\int_{\mathbb{R}}e^{-\varphi''(c)t^2/2}\,dt = g(c)\sqrt{\frac{2\pi}{\varphi''(c)}},$$
en utilisant l'intégrale de Gauss $\int_{\mathbb{R}}e^{-s^2}\,ds = \sqrt\pi$. La limite est non nulle, d'où l'équivalent.

**Application.** On développe l'exponentielle. Pour $n$ fixé, la série $\sum_j\frac{n^j\cos^j\theta}{j!}$ converge normalement en $\theta$ sur $[-\pi ; \pi]$, donc
$$\frac{1}{2\pi}\int_{-\pi}^\pi e^{n\cos\theta}\,d\theta = \sum_{j=0}^{+\infty}\frac{n^j}{j!}\cdot\frac{1}{2\pi}\int_{-\pi}^\pi\cos^j\theta\,d\theta.$$
Avec $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$, l'intégrale moyenne de $\cos^j$ est nulle pour $j$ impair et vaut $\frac{1}{4^k}\binom{2k}{k}$ pour $j = 2k$.

Le terme d'indice $2k$ est donc $\frac{n^{2k}}{(2k)!}\cdot\frac{(2k)!}{4^k(k!)^2} = \frac{(n/2)^{2k}}{(k!)^2}$, d'où l'égalité.
La fonction $\varphi(\theta) = -\cos\theta$ a sur $[-\pi ; \pi]$ un unique minimum, atteint en $0$, avec $\varphi(0) = -1$ et $\varphi''(0) = 1$. Le théorème, avec $g = 1$, donne $\int_{-\pi}^\pi e^{n\cos\theta}\,d\theta \sim \sqrt{\frac{2\pi}{n}}\,e^n$, puis l'équivalent annoncé. $\blacksquare$`,
        tips: [
          r`La minoration $\varphi(x) \geq \mu(x - c)^2$ évite de découper l'intégrale : bien justifier la continuité de $\psi$ en $c$.`,
          r`Où sert l'unicité du minimum ? Dans la stricte positivité de $\psi$ : avec deux minimums, il faudrait ajouter deux contributions.`,
          r`Si $c$ est une extrémité de l'intervalle, avec $\varphi'(c) = 0$, on obtient la moitié de l'équivalent. Si $\varphi'(c) \neq 0$, l'ordre de grandeur devient $\frac1n$.`
        ]
      },
      {
        title: 'Injectivité, monotonie et fonction réciproque sur un intervalle',
        lessons: agregLecons([228, 229], [206, 210]),
        statement: r`Soit $I$ un intervalle non réduit à un point et $f : I \to \mathbb{R}$ une fonction continue et injective.

(a) La fonction $f$ est strictement monotone.

(b) L'ensemble $J = f(I)$ est un intervalle, et la réciproque $g : J \to I$ est continue.

(c) On suppose $f$ dérivable en $x_0 \in I$. Alors $g$ est dérivable en $y_0 = f(x_0)$ si et seulement si $f'(x_0) \neq 0$, et dans ce cas $g'(y_0) = \dfrac{1}{f'(x_0)}$.`,
        proof: r`:::idee
Quand $n$ est grand, l'exponentielle écrase tout sauf un voisinage de $c$, de largeur $\frac{1}{\sqrt n}$. On change d'échelle pour voir ce voisinage, et on reconnaît une intégrale de Gauss.
:::

**Étape 1 : monotonie (a).** Il s'agit de montrer que $f(b) - f(a)$ a le même signe pour tous les couples $a < b$ de $I$. Soit $a < b$ et $c < d$ dans $I$. Pour $t \in [0 ; 1]$, posons
$$a_t = (1 - t)a + tc, \qquad b_t = (1 - t)b + td, \qquad h(t) = f(b_t) - f(a_t).$$
Comme $I$ est un intervalle, $a_t$ et $b_t$ sont dans $I$. De plus $b_t - a_t = (1 - t)(b - a) + t(d - c) > 0$, donc $a_t \neq b_t$ et, par injectivité, $h(t) \neq 0$. La fonction $h$ est continue sur $[0 ; 1]$ et ne s'annule pas : d'après le théorème des valeurs intermédiaires, $h(0) = f(b) - f(a)$ et $h(1) = f(d) - f(c)$ sont de même signe.

**Étape 2 : continuité de la réciproque (b).** L'image d'un intervalle par une fonction continue est un intervalle, encore par le théorème des valeurs intermédiaires. Quitte à remplacer $f$ par $-f$, on suppose $f$ strictement croissante ; $g$ l'est aussi. Soit $y_0 = f(x_0) \in J$ et $\varepsilon > 0$. Montrons que $g$ est continue à droite en $y_0$.

• Si $x_0$ est le plus grand élément de $I$, alors $y_0$ est le plus grand élément de $J$ : il n'y a rien à montrer.
• Sinon, il existe $x_1 \in I$ tel que $x_0 < x_1 \leq x_0 + \varepsilon$. Posons $y_1 = f(x_1) > y_0$. Pour tout $y \in J \cap [y_0 ; y_1]$, la croissance de $g$ donne $x_0 \leq g(y) \leq x_1 \leq x_0 + \varepsilon$.

On raisonne de même à gauche : $g$ est continue en $y_0$.

**Étape 3 : dérivabilité de la réciproque (c).** Soit $y \in J$, $y \neq y_0$, et $x = g(y)$. Alors $x \neq x_0$, $f(x) \neq f(x_0)$ et
$$\frac{g(y) - g(y_0)}{y - y_0} = \frac{x - x_0}{f(x) - f(x_0)} = \left(\frac{f(x) - f(x_0)}{x - x_0}\right)^{-1}.$$
Quand $y$ tend vers $y_0$, $x = g(y)$ tend vers $x_0$ par continuité de $g$, donc le taux d'accroissement entre parenthèses tend vers $f'(x_0)$.

• Si $f'(x_0) \neq 0$, le quotient tend vers $\frac{1}{f'(x_0)}$ : $g$ est dérivable en $y_0$, de dérivée annoncée.
• Si $f'(x_0) = 0$, la valeur absolue du quotient tend vers $+\infty$ : $g$ n'est pas dérivable en $y_0$, et sa courbe a une tangente verticale. $\blacksquare$`,
        tips: [
          r`Montrer où sert l'hypothèse « intervalle ». Sur $[0 ; 1[ \,\cup\, [2 ; 3]$, la fonction égale à $x$ sur le premier morceau et à $x - 1$ sur le second est continue, strictement croissante, d'image $[0 ; 2]$, mais sa réciproque n'est pas continue en $1$.`,
          r`Applications à citer : racine $n$-ième, logarithme et exponentielle, $\arctan' (y) = \frac{1}{1 + \tan^2(\arctan y)} = \frac{1}{1 + y^2}$. La fonction $\arcsin$ n'est pas dérivable en $\pm 1$, car $\sin' = \cos$ s'annule en $\pm\frac{\pi}{2}$.`,
          r`L'étape (c) utilise la continuité de $g$ : sans le point (b), on ne peut pas affirmer que $x$ tend vers $x_0$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $f$ est dérivable sur $\mathbb{R}$ et si $f'(0) > 0$, alors $f$ est croissante au voisinage de $0$.`, v: false, a: r`On prend $f(x) = x + 2x^2\sin\frac1x$ et $f(0) = 0$. Alors $f'(0) = 1$, mais $f'(x) = 1 + 4x\sin\frac1x - 2\cos\frac1x$ prend des valeurs proches de $-1$ aussi près de $0$ que l'on veut, par exemple en $\frac{1}{2\pi n}$. C'est vrai si $f'$ est continue en $0$.` },
      { q: r`Si $f$ est dérivable sur $\mathbb{R}$, si $f$ a une limite finie en $+\infty$ et si $f'$ a une limite $\ell$ en $+\infty$, alors $\ell = 0$.`, v: true, a: r`D'après l'égalité des accroissements finis, $f(x + 1) - f(x) = f'(c_x)$ avec $c_x > x$. Le membre de gauche tend vers $0$ et celui de droite vers $\ell$. Il faut supposer que $f'$ a une limite : pour $f(x) = \frac{\sin(x^2)}{x}$, $x \geq 1$, $f \to 0$ mais $f'$ n'a pas de limite.` },
      { q: r`Une fonction convexe sur $[0 ; 1]$ est continue sur $[0 ; 1]$. (externe)`, v: false, a: r`Elle est continue sur $]0 ; 1[$, mais pas toujours aux bornes : la fonction qui vaut $1$ en $0$ et $0$ ailleurs est convexe sur $[0 ; 1]$ et discontinue en $0$.` },
      { q: r`Si $f$ est continue et positive sur $[0 ; +\infty[$ et si $\int_0^{+\infty}f$ converge, alors $f(t) \to 0$ en $+\infty$.`, v: false, a: r`On prend $f$ nulle, sauf des pics triangulaires de hauteur $1$ centrés aux entiers $n \geq 1$ et de base $2^{-n}$. L'intégrale vaut $\sum\frac12 2^{-n} = \frac12$, mais $f(n) = 1$.` },
      { q: r`Si $f(x) = o(x^2)$ en $0$ et si $f$ est dérivable au voisinage de $0$, alors $f''(0)$ existe et vaut $0$.`, v: false, a: r`Avec $f(x) = x^3\sin\frac1x$ et $f(0) = 0$, on a $f(x) = o(x^2)$ et $f'(0) = 0$, mais $\frac{f'(x)}{x} = 3x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$.` },
      { q: r`Si $f : I \to J$ est convexe et si $g : J \to \mathbb{R}$ est convexe et croissante ($J$ intervalle), alors $g \circ f$ est convexe.`, v: true, a: r`$f((1-t)x + ty) \leq (1-t)f(x) + tf(y)$ ; on applique $g$ croissante, puis sa convexité. Sans la croissance de $g$, c'est faux : $f(x) = x^2 - 1$ et $g(y) = y^2$ donnent $(x^2 - 1)^2$, qui n'est pas convexe.` },
      { q: r`Si $f$ est continue sur $\mathbb{R}$, dérivable sauf en un nombre fini de points, et si $f' = 0$ là où elle existe, alors $f$ est constante.`, v: true, a: r`$f$ est constante sur chacun des intervalles ouverts découpés par les points exceptionnels, d'après les accroissements finis, et la continuité recolle ces constantes. Sans la continuité, l'indicatrice de $[0 ; +\infty[$ est un contre-exemple.` }
    ],
    traps: [
      r`Appliquer l'égalité des accroissements finis ou la formule de Taylor-Lagrange à une fonction à valeurs complexes : seules les inégalités et le reste intégral subsistent.`,
      r`Utiliser la formule de Taylor-Young pour démontrer une inégalité sur tout un intervalle : le reste $o(h^n)$ ne dit rien loin du point.`,
      r`Croire que $f(t) \to 0$ en $+\infty$ assure la convergence de $\int^{+\infty}f$ (penser à $\frac1t$), ou que c'est une condition nécessaire.`,
      r`Remplacer la fonction intégrée par un équivalent sans vérifier que celui-ci est de signe constant.`,
      r`Affirmer qu'une fonction croissante et dérivable a une dérivée strictement positive, ou qu'une dérivée est toujours continue.`
    ],
    juryQuestions: [
      { q: r`Démontrer le théorème de Darboux.`, a: r`Soit $a < b$ dans $I$ et $y$ strictement compris entre $f'(a)$ et $f'(b)$, par exemple $f'(a) < y < f'(b)$. La fonction $g(x) = f(x) - yx$ est continue sur $[a ; b]$ : elle y atteint son minimum. Comme $g'(a) < 0$ et $g'(b) > 0$, ce minimum n'est atteint ni en $a$ ni en $b$. Il est donc atteint en un point intérieur $c$, où $g'(c) = 0$, soit $f'(c) = y$.` },
      { q: r`Une dérivée sur un segment est-elle bornée ?`, a: r`Pas nécessairement : $f(x) = x^2\sin\frac{1}{x^2}$, $f(0) = 0$, est dérivable sur $[-1 ; 1]$, et $f'(x) = 2x\sin\frac{1}{x^2} - \frac2x\cos\frac{1}{x^2}$ n'est pas bornée au voisinage de $0$.` },
      { q: r`Pourquoi $\int_0^{+\infty}\frac{\sin t}{t}\,dt$ converge-t-elle, et pourquoi pas absolument ?`, a: r`Par parties, $\int_1^x\frac{\sin t}{t}\,dt = \big[-\frac{\cos t}{t}\big]_1^x - \int_1^x\frac{\cos t}{t^2}\,dt$, et la dernière intégrale converge absolument. Par ailleurs $\int_{n\pi}^{(n+1)\pi}\frac{|\sin t|}{t}\,dt \geq \frac{2}{(n+1)\pi}$, terme général d'une série divergente.` },
      { q: r`Peut-on utiliser des sommes de Riemann pour une intégrale généralisée ?`, a: r`Pas en général. Mais si $f$ est continue et monotone sur $]0 ; 1]$ avec $\int_0^1f$ convergente, alors $\frac1n\sum_{k=1}^nf\big(\frac kn\big) \to \int_0^1f$, par encadrement. Pour $f = \ln$, on retrouve $\frac{\sqrt[n]{n!}}{n} \to \frac1e$.` },
      { q: r`Que dire d'une fonction convexe sur $\mathbb{R}$ dont la limite en $-\infty$ et en $+\infty$ est $0$ ? (externe)`, a: r`Elle est bornée au voisinage de $\pm\infty$ et continue, donc majorée sur $\mathbb{R}$ : elle est constante, donc nulle.` },
      { q: r`Comment montrer que $x \mapsto e^{-1/x^2}$, prolongée par $0$, est de classe $\mathcal{C}^\infty$ ?`, a: r`Par récurrence, pour $x \neq 0$, $f^{(n)}(x) = P_n\big(\frac1x\big)e^{-1/x^2}$ avec $P_n$ polynomiale. Par croissances comparées, cette expression tend vers $0$ en $0$. Le théorème de limite de la dérivée, appliqué successivement à $f, f', \dots$, montre que chaque $f^{(n)}(0)$ existe et vaut $0$.` }
    ],
    recap: [
      r`Valeurs intermédiaires : intervalle. Bornes atteintes et continuité uniforme : segment.`,
      r`L'égalité des accroissements finis est réservée aux fonctions **réelles** ; l'inégalité vaut dans $\mathbb{C}$.`,
      r`Une dérivée a la propriété des valeurs intermédiaires, même si elle n'est pas continue (Darboux).`,
      r`Local : Taylor-Young. Global et réel : Taylor-Lagrange. Estimation fine, valeurs complexes : reste intégral.`,
      r`Un développement limité s'intègre, il ne se dérive pas sans hypothèse.`,
      r`Convexe : cordes au-dessus, tangentes au-dessous, pentes croissantes ; un minimum local est global.`,
      r`Jensen, puis Young, Hölder, Minkowski.`,
      r`Erreur : $\frac 1n$ pour les rectangles, $\frac{1}{n^2}$ pour les trapèzes, $\frac{1}{n^4}$ pour Simpson.`,
      r`Une intégrale peut converger sans que la fonction tende vers $0$.`
    ],
    flashcards: [
      { q: r`Hypothèses de la formule de Taylor-Young à l'ordre $n$ en $a$ ?`, a: r`$f$ est $n$ fois dérivable **au point** $a$. C'est tout : aucune hypothèse sur la dérivée $n$-ième ailleurs.` },
      { q: r`Quelle formule de Taylor pour une fonction à valeurs complexes ?`, a: r`Le reste intégral (classe $\mathcal{C}^{n+1}$), ou l'inégalité de Taylor-Lagrange ; pas l'égalité de Taylor-Lagrange.` },
      { q: r`Énoncé du théorème de Darboux ?`, a: r`La dérivée d'une fonction dérivable sur un intervalle a la propriété des valeurs intermédiaires, même si elle n'est pas continue.` },
      { q: r`Trois caractérisations de la convexité pour $f$ dérivable ?`, a: r`$f'$ croissante ; courbe au-dessus de ses tangentes ; pentes $x \mapsto \frac{f(x) - f(a)}{x - a}$ croissantes pour tout $a$.` },
      { q: r`Inégalité de Young ?`, a: r`Si $\frac1p + \frac1q = 1$ avec $p, q > 1$, et $a, b \geq 0$ : $ab \leq \frac{a^p}{p} + \frac{b^q}{q}$.` },
      { q: r`Un développement limité à l'ordre $2$ entraîne-t-il la double dérivabilité ?`, a: r`Non : $x^3\sin\frac1x$ en $0$. Les ordres $0$ et $1$ équivalent à la continuité et à la dérivabilité, pas les suivants.` },
      { q: r`Erreur de la méthode des trapèzes ?`, a: r`$\dfrac{(b-a)^3}{12n^2}\sup|f''|$ pour $f$ de classe $\mathcal{C}^2$.` },
      { q: r`Nature de $\int_1^{+\infty}\frac{\sin t}{t^\alpha}\,dt$ ?`, a: r`Absolument convergente si $\alpha > 1$, semi-convergente si $0 < \alpha \leq 1$, divergente si $\alpha \leq 0$.` },
      { q: r`Méthode de Laplace : équivalent de $\int_a^bg\,e^{-n\varphi}$ ?`, a: r`$g(c)\sqrt{\dfrac{2\pi}{n\varphi''(c)}}\,e^{-n\varphi(c)}$, où $c$ est l'unique minimum de $\varphi$, intérieur, avec $\varphi''(c) > 0$ et $g(c) \neq 0$.` },
      { q: r`Une fonction convexe et majorée sur $\mathbb{R}$ ?`, a: r`Elle est constante : une pente non nulle ferait tendre $f$ vers $+\infty$ d'un côté.` }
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
    X(1, 1, 'Cosinus et gaussienne', 'Utiliser un développement limité',
      r`Calculez $\displaystyle\lim_{x \to 0}\frac{\cos x - e^{-x^2/2}}{x^4}$.`, '-1/12',
      r`Jusqu'à quel ordre faut-il développer chaque terme ?`,
      r`$\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)$ ; pour l'exponentielle, remplacez $u$ par $-\frac{x^2}{2}$ dans $e^u = 1 + u + \frac{u^2}{2} + o(u^2)$.`,
      r`$\cos x - e^{-x^2/2} = \Big(\frac{1}{24} - \frac18\Big)x^4 + o(x^4) = -\frac{1}{12}x^4 + o(x^4)$. La limite est **-1/12**.`),
    Q(2, 1, 'Hypothèse suffisante pour un développement', 'Connaître les formules de Taylor',
      r`Soit $n \geq 2$. Quelle est la plus faible de ces hypothèses qui permette d'écrire $f(a + h) = \displaystyle\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}h^k + o(h^n)$ ?`,
      [r`$f$ est $n$ fois dérivable en $a$`, r`$f$ est de classe $\mathcal{C}^n$ au voisinage de $a$`, r`$f$ est $n + 1$ fois dérivable au voisinage de $a$`, r`$f$ est de classe $\mathcal{C}^{n+1}$ au voisinage de $a$`], 0,
      r`De quelle formule de Taylor s'agit-il ? Son reste est-il local ou global ?`,
      r`Pour $n = 1$, la formule est la définition de la dérivabilité en $a$ : la continuité de $f'$ n'intervient pas.`,
      r`C'est la formule de Taylor-Young. Elle se démontre par récurrence à partir de la seule existence de $f^{(n)}(a)$, qui suppose $f$ dérivable $n - 1$ fois au voisinage de $a$. Les trois autres hypothèses sont suffisantes, mais plus fortes.`),
    X(3, 1, 'Reconnaître une somme de Riemann', 'Calculer une limite de somme',
      r`Calculez $\displaystyle\lim_{n \to +\infty}\frac{1}{n^3}\sum_{k=1}^n(n + k)^2$.`, '7/3',
      r`Mettez $n^2$ en facteur dans chaque terme.`,
      r`La somme s'écrit $\frac1n\sum_{k=1}^nf\big(\frac kn\big)$ avec $f(x) = (1 + x)^2$.`,
      r`$\frac{1}{n^3}\sum(n+k)^2 = \frac1n\sum_{k=1}^n\big(1 + \frac kn\big)^2 \to \int_0^1(1 + x)^2\,dx = \frac{8 - 1}{3} =$ **7/3**.`),
    X(4, 2, 'Dérivée d\'ordre élevé en zéro', 'Utiliser un développement en série entière',
      r`Soit $f(x) = \dfrac{1}{1 + x + x^2}$. Calculez $f^{(7)}(0)$.`, '-5040',
      r`Dériver sept fois est inutile : quel lien y a-t-il entre $f^{(7)}(0)$ et un développement limité ?`,
      r`Multipliez le numérateur et le dénominateur par $1 - x$.`,
      r`Pour $|x| < 1$, $f(x) = \frac{1 - x}{1 - x^3} = (1 - x)(1 + x^3 + x^6 + \cdots) = 1 - x + x^3 - x^4 + x^6 - x^7 + \cdots$ Le coefficient de $x^7$ est $-1$, donc $f^{(7)}(0) = -7! =$ **-5040**.`),
    X(5, 2, 'Minimum par une inégalité de moyennes', 'Utiliser une inégalité de convexité',
      r`Quel est le minimum de $f(x) = x^2 + \dfrac{16}{x}$ sur $]0 ; +\infty[$ ?`, '12',
      r`Découpez l'un des termes pour que le produit des termes ne dépende plus de $x$.`,
      r`Appliquez l'inégalité entre moyennes arithmétique et géométrique à $x^2$, $\frac8x$ et $\frac8x$.`,
      r`$x^2 + \frac8x + \frac8x \geq 3\sqrt[3]{x^2 \cdot \frac8x \cdot \frac8x} = 3\sqrt[3]{64} = 12$, avec égalité si $x^2 = \frac8x$, soit $x = 2$. Le minimum est **12**, atteint en $2$.`),
    Q(6, 2, 'Une intégrale oscillante', 'Étudier une intégrale généralisée',
      r`Que peut-on dire de $\displaystyle\int_0^{+\infty}\sin(t^2)\,dt$ ?`,
      [r`Elle converge, mais pas absolument`, r`Elle converge absolument`, r`Elle diverge, car $\sin(t^2)$ ne tend pas vers $0$`, r`Elle diverge vers $+\infty$`], 0,
      r`Le fait que la fonction ne tende pas vers $0$ suffit-il pour conclure ?`,
      r`Effectuez le changement de variable $s = t^2$.`,
      r`Sur $[1 ; x]$, avec $s = t^2$ : $\int_1^x\sin(t^2)\,dt = \int_1^{x^2}\frac{\sin s}{2\sqrt s}\,ds$, qui converge (critère d'Abel) mais pas absolument, puisque $\frac{|\sin s|}{\sqrt s} \geq \frac{\sin^2s}{\sqrt s} = \frac{1 - \cos 2s}{2\sqrt s}$. L'intégrale converge donc bien que la fonction ne tende pas vers $0$.`),
    X(7, 3, 'Compter les zéros par le théorème de Rolle', 'Appliquer le théorème de Rolle',
      r`Quel est le plus grand nombre de zéros réels que peut avoir une fonction **non nulle** de la forme $x \mapsto (ax^2 + bx + c)e^x + dx + e$, avec $a, b, c, d, e$ réels ?`, '4',
      r`Combien de dérivations faut-il pour faire disparaître $dx + e$ ?`,
      r`$f''(x)$ est le produit de $e^x$ par un polynôme de degré au plus $2$ ; si $f$ a $p$ zéros, $f''$ en a au moins $p - 2$.`,
      r`$f''(x) = (\alpha x^2 + \beta x + \gamma)e^x$. Si ce polynôme n'est pas nul, $f''$ a au plus $2$ zéros ; par le théorème de Rolle, $f'$ en a au plus $3$ et $f$ au plus $4$. S'il est nul, alors $a = b = c = 0$ et $f$ a au plus un zéro. La valeur $4$ est atteinte : ces fonctions forment un espace de dimension $5$, et s'annuler en quatre points donnés impose quatre conditions linéaires, donc il existe une fonction non nulle qui s'annule en ces points. Le maximum est **4**.`),
    Q(8, 3, 'Fonction convexe majorée', 'Exploiter la croissance des pentes',
      r`Soit $f : \mathbb{R} \to \mathbb{R}$ une fonction convexe et majorée. Que peut-on affirmer ?`,
      [r`$f$ est constante`, r`$f$ est affine, mais pas forcément constante`, r`$f$ est monotone, mais pas forcément constante`, r`$f$ a une limite finie en $+\infty$, qui peut différer de sa limite en $-\infty$`], 0,
      r`Fixez un point $a$ et étudiez $\frac{f(x) - f(a)}{x - a}$.`,
      r`Que devient cette pente quand $x \to +\infty$, si $f$ est majorée ? Et quand $x \to -\infty$ ?`,
      r`Soit $a \in \mathbb{R}$ et $M$ un majorant. La pente $p(x) = \frac{f(x) - f(a)}{x - a}$ est croissante. Pour $x > a$, $p(x) \leq \frac{M - f(a)}{x - a} \to 0$, donc $p(x) \leq \lim_{+\infty} p \leq 0$ pour tout $x$. Pour $x < a$, $p(x) \geq \frac{M - f(a)}{x - a} \to 0$, donc $p \geq 0$ partout. Ainsi $p = 0$ et $f$ est constante.`),
    X(9, 3, 'Développement d\'une somme d\'inverses', 'Estimer l\'erreur d\'une méthode d\'intégration',
      r`Soit $S_n = \displaystyle\sum_{k=1}^n\frac{1}{n + k}$. Calculez $\displaystyle\lim_{n \to +\infty}n(S_n - \ln 2)$.`, '-1/4',
      r`$S_n$ est une somme de Riemann : pour quelle fonction, sur quel segment ?`,
      r`Pour $f$ de classe $\mathcal{C}^1$ sur $[0 ; 1]$, $\frac1n\sum_{k=1}^nf\big(\frac kn\big) - \int_0^1f \sim \frac{f(1) - f(0)}{2n}$ si $f(1) \neq f(0)$.`,
      r`$S_n = \frac1n\sum_{k=1}^nf\big(\frac kn\big)$ avec $f(x) = \frac{1}{1+x}$, d'intégrale $\ln 2$ sur $[0 ; 1]$. L'erreur est équivalente à $\frac{f(1) - f(0)}{2n} = \frac{\frac12 - 1}{2n} = -\frac{1}{4n}$. La limite est **-1/4**.`),
    X(10, 4, 'Deuxième terme d\'une intégrale à paramètre entier', 'Obtenir un développement asymptotique',
      r`Soit $I_n = \displaystyle\int_0^1\frac{x^n}{1 + 2x}\,dx$. Calculez $\displaystyle\lim_{n \to +\infty}n\Big(nI_n - \frac13\Big)$.`, '-1/9',
      r`L'intégrale se concentre près de $x = 1$. Intégrez par parties en primitivant $x^n$.`,
      r`Avec $f(x) = \frac{1}{1 + 2x}$ : $I_n = \frac{f(1)}{n+1} - \frac{1}{n+1}\int_0^1x^{n+1}f'(x)\,dx$. Recommencez.`,
      r`Deux intégrations par parties donnent $I_n = \frac{f(1)}{n+1} - \frac{f'(1)}{(n+1)(n+2)} + O\big(\frac{1}{n^3}\big)$, avec $f(1) = \frac13$ et $f'(1) = -\frac29$. Donc $nI_n = \frac13\big(1 - \frac1n\big) + \frac{2}{9n} + O\big(\frac{1}{n^2}\big) = \frac13 - \frac{1}{9n} + O\big(\frac{1}{n^2}\big)$. La limite est **-1/9**.`),
    X(11, 4, 'Position du point intermédiaire', 'Analyser une formule de Taylor',
      r`Soit $f$ de classe $\mathcal{C}^5$ au voisinage de $0$ avec $f^{(5)}(0) \neq 0$. Pour $h > 0$ petit, la formule de Taylor-Lagrange donne $\theta_h \in {]0 ; 1[}$ tel que
$$f(h) = f(0) + hf'(0) + \frac{h^2}{2}f''(0) + \frac{h^3}{6}f^{(3)}(0) + \frac{h^4}{24}f^{(4)}(\theta_hh).$$
Déterminez $\displaystyle\lim_{h \to 0^+}\theta_h$.`, '1/5',
      r`Comparez cette égalité avec la formule de Taylor-Young à l'ordre $5$.`,
      r`Développez $f^{(4)}(\theta_hh) = f^{(4)}(0) + \theta_hh\,f^{(5)}(0) + o(h)$.`,
      r`Par Taylor-Young à l'ordre $5$, le dernier terme vaut $\frac{h^4}{24}f^{(4)}(0) + \frac{h^5}{120}f^{(5)}(0) + o(h^5)$. Avec $f^{(4)}(\theta_hh) = f^{(4)}(0) + \theta_hhf^{(5)}(0) + o(h)$, on obtient $\frac{\theta_h}{24}f^{(5)}(0) = \frac{1}{120}f^{(5)}(0) + o(1)$. Comme $f^{(5)}(0) \neq 0$, $\theta_h \to \frac{24}{120} =$ **1/5**.`),
    X(12, 4, 'Pics de plus en plus étroits', 'Étudier une intégrale généralisée',
      r`Quel est le plus petit entier $a$ tel que $\displaystyle\int_0^{+\infty}\frac{dt}{1 + t^a\sin^2t}$ converge ?`, '3',
      r`La fonction vaut $1$ en chaque multiple de $\pi$ : mesurez la largeur de ces pics.`,
      r`Comparez l'intégrale sur $[n\pi - \frac\pi2 ; n\pi + \frac\pi2]$ à $\int\frac{dt}{1 + Cn^at^2}$, qui est de l'ordre de $n^{-a/2}$.`,
      r`Pour $a \leq 0$, la fonction est minorée par $\frac12$ sur $[1 ; +\infty[$ : divergence. Pour $a > 0$ et $|s| \leq \frac\pi2$, on a $\frac{4}{\pi^2}s^2 \leq \sin^2s \leq s^2$. L'intégrale sur $[n\pi - \frac\pi2 ; n\pi + \frac\pi2]$ est donc encadrée par deux intégrales de la forme $\int_{-\pi/2}^{\pi/2}\frac{ds}{1 + Cn^as^2}$ ($C > 0$ constante), équivalentes à $\frac{\pi}{\sqrt C}n^{-a/2}$. La fonction étant positive, l'intégrale converge si et seulement si $\sum n^{-a/2}$ converge, soit $a > 2$. Le plus petit entier est **3**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-11-ds-01', title: 'Vrai ou faux justifié : fonctions d\'une variable réelle', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $f : \mathbb{R} \to \mathbb{R}$ est dérivable et si $f'$ est bornée, alors $f$ est uniformément continue.
2. Si $f : \mathbb{R} \to \mathbb{R}$ est dérivable et uniformément continue, alors $f'$ est bornée.
3. Si $f : [0 ; 1] \to \mathbb{R}$ a la propriété des valeurs intermédiaires, alors $f$ est continue.
4. Si $f$ est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ et si $f^{(n)}(0) = 0$ pour tout $n \in \mathbb{N}$, alors $f$ est nulle au voisinage de $0$.
5. Si $f$ est continue, positive et décroissante sur $[0 ; +\infty[$, et si $\int_0^{+\infty}f$ converge, alors $xf(x) \to 0$ quand $x \to +\infty$.`,
      solution: r`**1. Vrai.** Si $|f'| \leq k$, l'inégalité des accroissements finis donne $|f(x) - f(y)| \leq k|x - y|$ pour tous $x, y$ : $f$ est lipschitzienne, donc uniformément continue.

**2. Faux.** Soit $g(x) = \frac{\sin(x^4)}{1 + x^2}$. Elle est continue et tend vers $0$ en $\pm\infty$, donc elle est uniformément continue sur $\mathbb{R}$. En effet, pour $\varepsilon > 0$, on choisit $A$ tel que $|g| \leq \frac\varepsilon2$ hors de $[-A ; A]$ et on applique le théorème de Heine sur $[-A - 1 ; A + 1]$. Sa dérivée est $g'(x) = \frac{4x^3\cos(x^4)}{1 + x^2} - \frac{2x\sin(x^4)}{(1 + x^2)^2}$. Aux points $x_n = (2\pi n)^{1/4}$, on a $g'(x_n) = \frac{4x_n^3}{1 + x_n^2} \to +\infty$ : $g'$ n'est pas bornée.

**3. Faux.** Soit $f(x) = \sin\frac1x$ pour $x \in {]0 ; 1]}$ et $f(0) = 0$. Elle n'est pas continue en $0$. Soit $0 \leq a < b \leq 1$ et $y$ compris entre $f(a)$ et $f(b)$. Si $a > 0$, le théorème des valeurs intermédiaires s'applique sur $[a ; b]$. Si $a = 0$, $f$ prend sur $]0 ; b]$ toutes les valeurs de $[-1 ; 1]$, donc la valeur $y$.

**4. Faux.** La fonction égale à $e^{-1/x^2}$ pour $x \neq 0$ et à $0$ en $0$ est de classe $\mathcal{C}^\infty$, toutes ses dérivées en $0$ sont nulles, et elle ne s'annule qu'en $0$.

**5. Vrai.** Par décroissance, pour $x > 0$, $\frac x2f(x) \leq \int_{x/2}^xf(t)\,dt$. Le membre de droite tend vers $0$, comme différence de deux intégrales partielles de même limite. Donc $xf(x) \to 0$.`
    },
    {
      id: 'agreg-11-ds-02', title: 'Méthode des trapèzes : erreur, accélération, convexité', difficulty: 3, points: 9,
      statement: r`Soit $f : [a ; b] \to \mathbb{R}$ avec $a < b$. Pour $n \geq 1$, on pose $h = \frac{b-a}{n}$, $x_k = a + kh$, $I = \displaystyle\int_a^bf(t)\,dt$ et
$$T_n = h\Big(\frac{f(a) + f(b)}{2} + \sum_{k=1}^{n-1}f(x_k)\Big).$$

1. Soit $g$ de classe $\mathcal{C}^2$ sur $[0 ; 1]$. Montrer que $\displaystyle\int_0^1g(t)\,dt - \frac{g(0) + g(1)}{2} = -\frac12\int_0^1t(1 - t)g''(t)\,dt$.
2. On suppose $f$ de classe $\mathcal{C}^2$. Montrer que $|T_n - I| \leq \dfrac{(b-a)^3}{12n^2}\displaystyle\sup_{[a ; b]}|f''|$.
3. Montrer que $n^2(T_n - I) \to \dfrac{(b - a)^2}{12}\big(f'(b) - f'(a)\big)$.
4. En déduire une combinaison de $T_n$ et $T_{2n}$ dont l'écart à $I$ est $o\big(\frac{1}{n^2}\big)$. Quelle méthode classique reconnaît-on ?
5. On suppose $f$ de classe $\mathcal{C}^2$ et convexe. Montrer que $T_n \geq I$, puis que $T_{2n} \leq T_n$.
6. Application. En prenant $f = \ln$ sur $[1 ; n]$, avec $n - 1$ sous-intervalles, montrer que la suite $u_n = \ln(n!) - \big(n + \frac12\big)\ln n + n$ converge.`,
      solution: r`**1.** On intègre deux fois par parties, avec $p(t) = t(1 - t)$, $p'(t) = 1 - 2t$, $p''(t) = -2$ et $p(0) = p(1) = 0$ :
$$\int_0^1pg'' = \big[pg'\big]_0^1 - \int_0^1p'g' = -\big[p'g\big]_0^1 + \int_0^1p''g = g(1) + g(0) - 2\int_0^1g,$$
car $p'(1) = -1$ et $p'(0) = 1$. On multiplie par $-\frac12$.

**2.** Sur $[x_k ; x_{k+1}]$, on pose $g_k(t) = f(x_k + th)$ : $\int_{x_k}^{x_{k+1}}f = h\int_0^1g_k$ et $g_k''(t) = h^2f''(x_k + th)$. La question 1 donne
$$h\frac{f(x_k) + f(x_{k+1})}{2} - \int_{x_k}^{x_{k+1}}f = \frac{h^3}{2}\int_0^1t(1 - t)f''(x_k + th)\,dt. \qquad (\ast)$$
Comme $\int_0^1t(1 - t)\,dt = \frac16$, chaque terme est majoré en valeur absolue par $\frac{h^3}{12}\sup|f''|$. En sommant les $n$ termes : $|T_n - I| \leq \frac{nh^3}{12}\sup|f''| = \frac{(b-a)^3}{12n^2}\sup|f''|$.

**3.** En sommant $(\ast)$,
$$n^2(T_n - I) = \frac{(b-a)^2}{2}\int_0^1t(1 - t)\Big(h\sum_{k=0}^{n-1}f''(x_k + th)\Big)dt.$$
Pour chaque $t \in [0 ; 1]$, la quantité $h\sum_{k=0}^{n-1}f''(x_k + th)$ est une somme de Riemann de la fonction continue $f''$. Son écart à $\int_a^bf''$ est majoré, indépendamment de $t$, par $(b - a)\,\omega(h)$, où $\omega(h) = \sup_{|x - y| \leq h}|f''(x) - f''(y)|$, qui tend vers $0$ d'après le théorème de Heine. La convergence est donc uniforme en $t$, et
$$n^2(T_n - I) \to \frac{(b-a)^2}{2}\cdot\frac16\int_a^bf'' = \frac{(b-a)^2}{12}\big(f'(b) - f'(a)\big).$$

**4.** Posons $C = \frac{(b-a)^2}{12}(f'(b) - f'(a))$ : $T_n = I + \frac{C}{n^2} + o\big(\frac{1}{n^2}\big)$ et $T_{2n} = I + \frac{C}{4n^2} + o\big(\frac{1}{n^2}\big)$. Donc $S_n = \dfrac{4T_{2n} - T_n}{3} = I + o\Big(\dfrac{1}{n^2}\Big)$.
Sur un sous-intervalle de milieu $m_k$, la contribution est $\frac13\Big(4 \cdot \frac h4\big(f(x_k) + 2f(m_k) + f(x_{k+1})\big) - \frac h2\big(f(x_k) + f(x_{k+1})\big)\Big) = \frac h6\big(f(x_k) + 4f(m_k) + f(x_{k+1})\big)$ : c'est la **méthode de Simpson**.

**5.** Si $f$ est convexe, $f'' \geq 0$ et chaque terme $(\ast)$ est positif : $T_n \geq I$. Par ailleurs, $T_{2n}$ s'obtient en remplaçant, sur chaque sous-intervalle, $h\frac{f(x_k) + f(x_{k+1})}{2}$ par $\frac h4\big(f(x_k) + 2f(m_k) + f(x_{k+1})\big)$. La convexité donne $f(m_k) \leq \frac{f(x_k) + f(x_{k+1})}{2}$, donc chaque terme diminue : $T_{2n} \leq T_n$.

**6.** Ici $h = 1$. L'intégrale est $\int_1^n\ln t\,dt = n\ln n - n + 1$ et la méthode des trapèzes donne $\sum_{k=1}^n\ln k - \frac12\ln n = \ln(n!) - \frac12\ln n$. L'écart vaut donc $\ln(n!) - \big(n + \frac12\big)\ln n + n - 1 = u_n - 1$. D'après $(\ast)$, avec $f''(t) = -\frac{1}{t^2}$,
$$u_n - 1 = -\frac12\sum_{k=1}^{n-1}\int_0^1\frac{t(1 - t)}{(k + t)^2}\,dt.$$
Le terme général est positif et majoré par $\frac{1}{6k^2}$ : la série converge, donc $(u_n)$ converge. On obtient $n! \sim C\sqrt n\big(\frac ne\big)^n$, première étape de la formule de Stirling.`
    },
    {
      id: 'agreg-11-ds-03', title: 'Inégalités de Hardy et de Carleman', difficulty: 4, points: 10,
      statement: r`**Partie A : inégalité de Hardy**
Soit $f : [0 ; +\infty[ \to \mathbb{R}$ continue telle que $\int_0^{+\infty}f^2$ converge. On pose $F(0) = f(0)$ et $F(x) = \dfrac1x\displaystyle\int_0^xf(t)\,dt$ pour $x > 0$.
1. Montrer que $F$ est continue sur $[0 ; +\infty[$, de classe $\mathcal{C}^1$ sur $]0 ; +\infty[$, et que $xF'(x) = f(x) - F(x)$ pour $x > 0$.
2. En dérivant $x \mapsto xF(x)^2$, montrer que, pour tout $A > 0$, $\displaystyle\int_0^AF^2 = 2\int_0^AfF - A\,F(A)^2$.
3. En déduire que $\displaystyle\int_0^{+\infty}F^2$ converge et que $\displaystyle\int_0^{+\infty}F^2 \leq 4\int_0^{+\infty}f^2$.
4. En considérant $f_a(x) = (1 + x)^{-a}$ avec $a > \frac12$, montrer que la constante $4$ ne peut pas être améliorée.

**Partie B : inégalité de Carleman**
Soit $(a_n)_{n \geq 1}$ une suite de réels positifs telle que $\sum a_n$ converge.
5. Pour $k \geq 1$, on pose $c_k = \dfrac{(k+1)^k}{k^{k-1}}$. Calculer $c_1c_2\cdots c_n$.
6. À l'aide de l'inégalité entre moyennes arithmétique et géométrique, montrer que $(a_1\cdots a_n)^{1/n} \leq \dfrac{1}{n(n+1)}\displaystyle\sum_{k=1}^na_kc_k$.
7. En déduire que $\displaystyle\sum_{n=1}^{+\infty}(a_1\cdots a_n)^{1/n}$ converge et que $\displaystyle\sum_{n=1}^{+\infty}(a_1\cdots a_n)^{1/n} \leq e\sum_{n=1}^{+\infty}a_n$.
8. Avec $a_k = \frac1k$ pour $k \leq N$ et $a_k = 0$ ensuite, montrer que la constante $e$ est la meilleure possible.`,
      solution: r`**1.** La fonction $G(x) = \int_0^xf$ est de classe $\mathcal{C}^1$, de dérivée $f$, donc $F = \frac Gx$ est de classe $\mathcal{C}^1$ sur $]0 ; +\infty[$. En $0$, $F(x) = \frac{G(x) - G(0)}{x} \to G'(0) = f(0) = F(0)$ : $F$ est continue en $0$. En dérivant $xF(x) = G(x)$, on obtient $F(x) + xF'(x) = f(x)$.

**2.** Pour $x > 0$, $\big(xF^2\big)' = F^2 + 2F \cdot xF' = F^2 + 2F(f - F) = 2fF - F^2$. On intègre sur $[\varepsilon ; A]$ : $AF(A)^2 - \varepsilon F(\varepsilon)^2 = \int_\varepsilon^A(2fF - F^2)$. Quand $\varepsilon \to 0$, les fonctions étant continues sur $[0 ; A]$, on obtient $AF(A)^2 = 2\int_0^AfF - \int_0^AF^2$.

**3.** On en tire $\int_0^AF^2 \leq 2\int_0^AfF$, puis, par l'inégalité de Cauchy-Schwarz,
$$\int_0^AF^2 \leq 2\Big(\int_0^Af^2\Big)^{1/2}\Big(\int_0^AF^2\Big)^{1/2}.$$
Si $\int_0^AF^2 > 0$, on simplifie et on élève au carré : $\int_0^AF^2 \leq 4\int_0^Af^2 \leq 4\int_0^{+\infty}f^2$. C'est encore vrai si $\int_0^AF^2 = 0$. L'intégrale de la fonction positive $F^2$ est majorée indépendamment de $A$ : elle converge et l'inégalité passe à la limite.

**4.** On prend $\frac12 < a < 1$. Alors $\int_0^{+\infty}f_a^2 = \frac{1}{2a - 1}$ et $F_a(x) = \dfrac{(1 + x)^{1-a} - 1}{(1 - a)x} \geq \dfrac{(1 + x)^{1-a} - 1}{(1 - a)(1 + x)} \geq 0$. En élevant au carré et en minorant $(u - 1)^2$ par $u^2 - 2u$,
$$F_a(x)^2 \geq \frac{1}{(1-a)^2}\Big((1 + x)^{-2a} - 2(1 + x)^{-1-a}\Big), \qquad \int_0^{+\infty}F_a^2 \geq \frac{1}{(1-a)^2}\Big(\frac{1}{2a - 1} - \frac2a\Big).$$
Le quotient des intégrales est donc au moins $\dfrac{1}{(1-a)^2}\Big(1 - \dfrac{2(2a - 1)}{a}\Big)$, qui tend vers $4$ quand $a \to \frac12^+$. Aucune constante $C < 4$ ne convient.

**5.** $c_1\cdots c_n = \displaystyle\prod_{k=1}^n\frac{(k+1)^k}{k^{k-1}}$. C'est un produit télescopique : avec $p_k = (k+1)^k$, on a $p_{k-1} = k^{k-1}$ et $p_0 = 1$, donc $c_k = \frac{p_k}{p_{k-1}}$ et $c_1\cdots c_n = p_n = (n+1)^n$.

**6.** Les nombres $a_kc_k$ sont positifs, donc
$$(a_1\cdots a_n)^{1/n} = \frac{\big((a_1c_1)\cdots(a_nc_n)\big)^{1/n}}{(c_1\cdots c_n)^{1/n}} = \frac{\big((a_1c_1)\cdots(a_nc_n)\big)^{1/n}}{n + 1} \leq \frac{1}{n+1}\cdot\frac1n\sum_{k=1}^na_kc_k.$$

**7.** Soit $N \geq 1$. On somme de $1$ à $N$ et on échange les deux sommes finies :
$$\sum_{n=1}^N(a_1\cdots a_n)^{1/n} \leq \sum_{k=1}^Na_kc_k\sum_{n=k}^N\frac{1}{n(n+1)} \leq \sum_{k=1}^Na_kc_k\cdot\frac1k,$$
car $\sum_{n=k}^N\big(\frac1n - \frac{1}{n+1}\big) \leq \frac1k$. Or $\frac{c_k}{k} = \frac{(k+1)^k}{k^k} = \big(1 + \frac1k\big)^k \leq e$, puisque $\ln\big(1 + \frac1k\big) \leq \frac1k$. Les sommes partielles de la série à termes positifs sont majorées par $e\sum_{k \geq 1}a_k$ : la série converge et l'inégalité en résulte.

**8.** Le membre de droite est $eH_N$, avec $H_N = \sum_{k=1}^N\frac1k \to +\infty$. Le membre de gauche est $\sum_{n=1}^N(n!)^{-1/n}$. Or $\frac1n\ln(n!) - \ln n = \frac1n\sum_{k=1}^n\ln\frac kn \to \int_0^1\ln t\,dt = -1$ (somme de Riemann d'une fonction monotone d'intégrale convergente, ou formule de Stirling), donc $(n!)^{1/n} \sim \frac ne$ et $(n!)^{-1/n} \sim \frac en$. La série $\sum\frac en$ est à termes positifs et diverge : par sommation des équivalents, le membre de gauche est équivalent à $eH_N$. Le quotient du membre de gauche par $\sum a_n = H_N$ tend donc vers $e$ : la constante ne peut pas être améliorée. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Cette hypothèse suffit, mais on demande la plus faible : a-t-on besoin que $f^{(n)}$ soit continue ?`,
      r`Cette hypothèse suffit, mais la dérivée d'ordre $n + 1$ sert surtout pour le reste de Lagrange. Ici, le reste est seulement un $o(h^n)$.`,
      r`Cette hypothèse est celle de la formule avec reste intégral. Pour un reste en $o(h^n)$, on peut demander beaucoup moins.`
    ],
    6: [
      r`Posez $s = t^2$, puis minorez $|\sin s|$ par $\sin^2 s$ : que dire de $\int_1^{+\infty}\frac{|\sin s|}{\sqrt s}\,ds$ ?`,
      r`C'est un critère pour les séries. Une intégrale peut converger sans que la fonction tende vers $0$ : posez $s = t^2$.`,
      r`Les arches positives et négatives se succèdent et sont de plus en plus étroites : que devient leur aire ? Posez $s = t^2$.`
    ],
    8: [
      r`Une fonction affine non constante est-elle majorée sur $\mathbb{R}$ tout entier ?`,
      r`L'exponentielle est convexe et monotone, mais est-elle majorée sur $\mathbb{R}$ ? Regardez les pentes des cordes dans les deux directions.`,
      r`Les pentes d'une fonction convexe sont croissantes. Si elles sont négatives près de $+\infty$, que se passe-t-il en $-\infty$ ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
