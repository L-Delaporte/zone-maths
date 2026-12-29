/**
 * Agrégation, chapitre 10 : suites, séries numériques, développements asymptotiques, accélération de convergence.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-10';

  const CODE_AITKEN = ['```python',
    'from math import cos',
    '',
    'def aitken(u):',
    '    """Suite accélérée T_n = u_n - (delta u_n)^2 / (delta^2 u_n)."""',
    '    T = []',
    '    for a, b, c in zip(u, u[1:], u[2:]):',
    '        d = c - 2 * b + a',
    '        if d == 0:          # précision machine atteinte',
    '            break',
    '        T.append(a - (b - a) ** 2 / d)',
    '    return T',
    '',
    'u = [1.0]',
    'for _ in range(14):',
    '    u.append(cos(u[-1]))',
    'T = aitken(u)',
    'print(u[12], T[12])         # limite : 0.7390851332...',
    '```'].join('\n');

  const COURSE = {
    title: 'AG-10 : Suites, séries numériques et développements asymptotiques',
    domain: 'Analyse',
    scope: 'both',
    intro: r`Tapez un nombre sur une calculatrice, puis appuyez plusieurs fois sur la touche cosinus : l'affichage se stabilise vers $0{,}739\dots$ Avec la touche sinus, il se rapproche de $0$, mais si lentement qu'on ne le voit pas bouger.

**La question du chapitre :** une suite ou une série converge-t-elle, à quelle **vitesse**, et peut-on faire mieux avec les mêmes calculs ?`,
    prerequis: [
      { id: 'L1-REL', pour: r`nombres réels, borne supérieure` },
      { id: 'L1-SUI', pour: r`suites réelles, suites de Cauchy` },
      { id: 'L2-SER', pour: r`séries numériques` },
      { id: 'L1-TAY', pour: r`développements limités` }
    ],
    objectives: [
      r`Reconnaître un ensemble dénombrable, et démontrer que $\mathbb{R}$ ne l'est pas.`,
      r`Utiliser les valeurs d'adhérence pour établir une convergence.`,
      r`Étudier une suite $u_{n+1} = f(u_n)$ : convergence, vitesse, développement asymptotique.`,
      r`Déterminer la nature d'une série, puis estimer un reste ou une somme partielle.`,
      r`Comparer une somme à une intégrale, avec ou sans monotonie.`,
      r`Accélérer une convergence et justifier le gain obtenu.`
    ],
    keyPoints: [
      {
        title: r`1. Ensembles dénombrables`,
        content: r`Peut-on ranger tous les rationnels en une suite ? Et tous les réels ? La réponse est oui pour les premiers, non pour les seconds.

:::definition
Un ensemble est **dénombrable** s'il est en bijection avec $\mathbb{N}$. Il est **au plus dénombrable** s'il est fini ou dénombrable, c'est-à-dire s'il existe une injection de cet ensemble dans $\mathbb{N}$.
:::

:::propriete Opérations
• Toute partie d'un ensemble dénombrable est au plus dénombrable.
• L'image d'un ensemble dénombrable par une application est au plus dénombrable.
• Un produit **fini** d'ensembles dénombrables est dénombrable.
• Une réunion **dénombrable** d'ensembles au plus dénombrables est au plus dénombrable.
:::

:::demonstration
1. **Partie de $\mathbb{N}$.** Une partie infinie de $\mathbb{N}$ se range par ordre croissant : on obtient une bijection avec $\mathbb{N}$.
2. **Image.** Si $s : \mathbb{N} \to F$ est surjective, $y \mapsto \min s^{-1}(\{y\})$ est une injection de $F$ dans $\mathbb{N}$.
3. **Produit.** $(m, n) \mapsto 2^m(2n + 1) - 1$ est une bijection de $\mathbb{N}^2$ sur $\mathbb{N}$ : tout entier strictement positif s'écrit de façon unique comme produit d'une puissance de $2$ et d'un nombre impair.
4. **Réunion.** On choisit une surjection $s_m : \mathbb{N} \to E_m$ pour chaque $E_m$ non vide. Alors $(m, n) \mapsto s_m(n)$ est une surjection de $\mathbb{N}^2$ (ou d'une partie de $\mathbb{N}^2$) sur la réunion.
:::

:::exemple
$\mathbb{Z}$, $\mathbb{Q}$ (image de $\mathbb{Z} \times \mathbb{N}^*$ par $(a, b) \mapsto \frac ab$), $\mathbb{Q}[X]$ et l'ensemble des nombres algébriques sont dénombrables. Pour ce dernier, chaque polynôme non nul de $\mathbb{Q}[X]$ n'a qu'un nombre fini de racines.
:::

:::theoreme
$\mathbb{R}$ n'est pas dénombrable. Aucun intervalle non réduit à un point ne l'est.
:::

:::demonstration par les segments emboîtés
1. Il suffit de traiter un segment $I_0 = [a ; b]$ avec $a < b$. Soit $(x_n)_{n \geq 1}$ une suite quelconque de réels de $I_0$. On va trouver un réel de $I_0$ qui n'est pas dans la suite.
2. On partage $I_0$ en trois segments de même longueur. L'un d'eux au moins ne contient pas $x_1$ (un point appartient à deux d'entre eux au plus) : on le note $I_1$.
3. On recommence avec $I_1$ et $x_2$, etc. On obtient des segments emboîtés $I_n$, de longueur $\frac{b - a}{3^n}$, tels que $x_n \notin I_n$.
4. Leur intersection est un point $x$. Pour tout $n$, $x \in I_n$ et $x_n \notin I_n$, donc $x \neq x_n$.
:::

:::corollaire
L'ensemble des irrationnels et celui des nombres transcendants ne sont pas dénombrables. L'existence de nombres transcendants en résulte, sans en exhiber un seul.
:::

:::contre-exemple Produit infini
L'ensemble des suites à valeurs dans $\{0 ; 1\}$ n'est pas dénombrable (argument diagonal). Si $(s^{(n)})$ était une énumération, la suite $n \mapsto 1 - s^{(n)}_n$ différerait de chaque $s^{(n)}$ au rang $n$.
:::`
      },
      {
        title: r`2. Suites réelles et complexes, valeurs d'adhérence`,
        content: r`Tout repose sur la propriété fondamentale de $\mathbb{R}$ : une partie non vide et majorée a une borne supérieure.

:::theoreme Quatre conséquences
• **Limite monotone** : une suite réelle croissante et majorée converge vers sa borne supérieure ; si elle n'est pas majorée, elle tend vers $+\infty$.
• **Segments emboîtés** : une suite décroissante de segments dont la longueur tend vers $0$ a une intersection réduite à un point.
• **Bolzano-Weierstrass** : toute suite bornée de $\mathbb{R}$ ou de $\mathbb{C}$ a une sous-suite convergente.
• **Complétude** : toute suite de Cauchy de $\mathbb{R}$ ou de $\mathbb{C}$ converge.
:::

:::definition
$a$ est une **valeur d'adhérence** de $(u_n)$ s'il est limite d'une sous-suite. Cela équivaut à : pour tout $\varepsilon > 0$, l'ensemble $\{n : |u_n - a| \leq \varepsilon\}$ est infini.
:::

:::exemple
$u_n = (-1)^n + \frac 1n$ a deux valeurs d'adhérence, $1$ et $-1$.
:::

:::propriete
L'ensemble des valeurs d'adhérence est fermé, car il est égal à $\bigcap_{n} \overline{\{u_k : k \geq n\}}$.
:::

:::theoreme Critère de convergence
Une suite **bornée** converge si et seulement si elle a une seule valeur d'adhérence.
:::

:::demonstration
1. Si $(u_n)$ converge vers $\ell$, toute sous-suite converge vers $\ell$.
2. Réciproquement, supposons que $\ell$ est la seule valeur d'adhérence et que $u_n \not\to \ell$. Il existe $\varepsilon > 0$ et une sous-suite telle que $|u_{\varphi(n)} - \ell| \geq \varepsilon$ pour tout $n$.
3. Cette sous-suite est **bornée** : d'après Bolzano-Weierstrass, elle a une valeur d'adhérence $\ell'$, qui vérifie $|\ell' - \ell| \geq \varepsilon$. C'est une contradiction.
:::

:::contre-exemple « Bornée » est nécessaire
La suite valant $0$ aux rangs pairs et $n$ aux rangs impairs n'a que $0$ pour valeur d'adhérence, et elle diverge.
:::

**À retenir en pratique :** si $(u_{2n})$ et $(u_{2n+1})$ convergent vers la même limite, alors $(u_n)$ converge vers cette limite.`
      },
      {
        title: r`3. Limites supérieure et inférieure, sous-groupes de $\mathbb{R}$`,
        scope: 'externe',
        content: r`:::definition
Pour une suite réelle, on pose, dans $[-\infty ; +\infty]$,
$$\limsup u_n = \lim_{n \to +\infty} \Big(\sup_{k \geq n} u_k\Big), \qquad \liminf u_n = \lim_{n \to +\infty} \Big(\inf_{k \geq n} u_k\Big).$$
Ces limites existent toujours, car les suites entre parenthèses sont monotones.
:::

:::propriete
• $\limsup u_n$ et $\liminf u_n$ sont la plus grande et la plus petite valeur d'adhérence de $(u_n)$ dans $[-\infty ; +\infty]$.
• $(u_n)$ a une limite si et seulement si $\liminf u_n = \limsup u_n$.
• $\limsup (u_n + v_n) \leq \limsup u_n + \limsup v_n$ dès que le membre de droite a un sens.
:::

:::exemple L'inégalité peut être stricte
Pour $u_n = (-1)^n = -v_n$, le membre de gauche vaut $0$ et celui de droite $2$.
:::

:::lemme Lemme sous-additif
Si $u_{m+n} \leq u_m + u_n$ pour tous $m, n \geq 1$, alors $\dfrac{u_n}{n} \to \displaystyle\inf_{k \geq 1} \frac{u_k}{k}$, éventuellement égal à $-\infty$.
:::

:::theoreme Sous-groupes additifs de $\mathbb{R}$
Un tel sous-groupe est soit de la forme $a\mathbb{Z}$ avec $a \geq 0$, soit dense dans $\mathbb{R}$. En particulier, $\mathbb{Z} + \theta\mathbb{Z}$ est dense si et seulement si $\theta$ est irrationnel.
:::

:::exemple
L'ensemble des valeurs d'adhérence de $(\cos n)$ est $[-1 ; 1]$, car $\mathbb{Z} + 2\pi\mathbb{Z}$ est dense dans $\mathbb{R}$.
:::`
      },
      {
        title: r`4. Suites récurrentes $u_{n+1} = f(u_n)$`,
        content: r`Soit $I$ un intervalle fermé **stable** par une fonction **continue** $f$, et $u_0 \in I$.

:::propriete
• Si $(u_n)$ converge, sa limite est un point fixe de $f$ dans $I$.
• Si $f$ est croissante sur $I$, $(u_n)$ est monotone ; son sens de variation est donné par le signe de $u_1 - u_0$.
• Si $f$ est décroissante sur $I$, $f \circ f$ est croissante : $(u_{2n})$ et $(u_{2n+1})$ sont monotones, de sens contraires.
:::

:::theoreme Nature d'un point fixe $\ell$, avec $f$ de classe $\mathcal{C}^1$
• **Attractif** : si $|f'(\ell)| < 1$, il existe un voisinage de $\ell$ stable par $f$ sur lequel toutes les suites convergent vers $\ell$.
• **Répulsif** : si $|f'(\ell)| > 1$, une suite qui converge vers $\ell$ est égale à $\ell$ à partir d'un certain rang.
• Si $|f'(\ell)| = 1$, on ne peut pas conclure sans étude supplémentaire.
:::

:::exemple $u_{n+1} = \cos u_n$
Le point fixe est $\ell \approx 0{,}739$ et $f'(\ell) = -\sin\ell \approx -0{,}67$ : il est attractif. La dérivée est négative, donc la suite oscille autour de $\ell$.
:::

<svg class="geo-svg-figure" viewBox="0 0 290 260" width="290" height="260" style="width:100%; max-width:290px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction cosinus et droite d'équation y égale x. La ligne brisée partant de u0 tourne autour de leur point commun, d'abscisse l, et s'en rapproche." xmlns="http://www.w3.org/2000/svg"><g stroke="var(--text-muted, #64748b)" stroke-width="1.2"><line x1="20" y1="230" x2="280" y2="230"/><line x1="30" y1="10" x2="30" y2="240"/></g><line x1="30" y1="230" x2="250" y2="10" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><polyline points="30.0,30.0 40.0,30.2 50.0,31.0 60.0,32.2 70.0,34.0 80.0,36.2 90.0,38.9 100.0,42.1 110.0,45.8 120.0,49.9 130.0,54.5 140.0,59.5 150.0,64.9 160.0,70.8 170.0,77.0 180.0,83.7 190.0,90.7 200.0,98.0 210.0,105.7 220.0,113.7 230.0,121.9 240.0,130.5 250.0,139.3 260.0,148.3 270.0,157.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2"/><polyline points="50.0,230 50.0,31.0 229.0,31.0 229.0,121.1 138.9,121.1 138.9,58.9 201.1,58.9 201.1,98.8 161.2,98.8 161.2,71.5 188.5,71.5 188.5,89.6 170.4,89.6 170.4,77.3 182.7,77.3 182.7,85.5 174.5,85.5 174.5,80.0 180.0,80.0" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><line x1="177.8" y1="82.2" x2="177.8" y2="230" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="177.8" cy="82.2" r="3.5" fill="var(--text-main, #0f172a)"/><g font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)"><text x="44.0" y="248">u<tspan font-size="13" dy="3">0</tspan></text><text x="174.8" y="248" font-style="italic">ℓ</text><text x="246" y="36" fill="var(--fig-vert, #047857)">y = x</text><text x="238" y="168" fill="var(--fig-bleu, #2563eb)">cos</text></g></svg>

:::propriete Récurrence linéaire d'ordre $2$
Soit $u_{n+2} = au_{n+1} + bu_n$ avec $b \neq 0$.
• Si $X^2 - aX - b$ a deux racines distinctes $\rho_1, \rho_2$ dans $\mathbb{C}$, alors $u_n = \alpha\rho_1^n + \beta\rho_2^n$.
• S'il a une racine double $\rho$, alors $u_n = (\alpha + \beta n)\rho^n$.
:::

:::propriete Récurrence homographique
Soit $u_{n+1} = \frac{au_n + b}{cu_n + d}$ avec $c \neq 0$ et $ad - bc \neq 0$, lorsque la suite est définie à tout rang.
• Avec deux points fixes distincts $\alpha$ et $\beta$, et $u_0 \neq \beta$, la suite $\frac{u_n - \alpha}{u_n - \beta}$ est géométrique.
• Avec un seul point fixe $\alpha$, et $u_0 \neq \alpha$, la suite $\frac{1}{u_n - \alpha}$ est arithmétique.
:::

:::question Si $f$ est continue sur $\mathbb{R}$ et a un unique point fixe, toute suite $u_{n+1} = f(u_n)$ converge-t-elle ?
Non. Pour $f(x) = -x$, le seul point fixe est $0$, mais la suite alterne entre $u_0$ et $-u_0$. Avoir un point fixe est nécessaire à la convergence, pas suffisant.
:::`
      },
      {
        title: r`5. Vitesse de convergence et accélération`,
        content: r`Soit $u_n \to \ell$ avec $u_n \neq \ell$, et $q = \displaystyle\lim \left|\frac{u_{n+1} - \ell}{u_n - \ell}\right|$ si cette limite existe.

:::definition
| Cas | Vitesse | Conséquence pratique |
|:---|:---|:---|
| $q = 1$ | **lente**, par exemple $\frac{1}{n^\alpha}$ | une décimale de plus coûte de plus en plus cher |
| $0 < q < 1$ | **géométrique**, ou linéaire | on gagne environ $\log_{10}(1/q)$ décimale par étape |
| $\lvert u_{n+1} - \ell\rvert \sim C\lvert u_n - \ell\rvert^p$, $p > 1$, $C > 0$ | **d'ordre $p$** | le nombre de décimales exactes est à peu près multiplié par $p$ |
:::

La méthode de Newton est d'ordre $2$ en un zéro simple, si la dérivée seconde n'y est pas nulle.

:::methode Extrapolation de Richardson
Si $x_n = \ell + \frac{a}{n^p} + O\big(\frac{1}{n^q}\big)$ avec $q > p > 0$, alors
$$\frac{2^p x_{2n} - x_n}{2^p - 1} = \ell + O\Big(\frac{1}{n^q}\Big).$$
On élimine le premier terme de l'erreur sans connaître $a$. En itérant, on élimine les suivants : c'est le principe de la méthode de Romberg.
:::

:::methode Procédé $\Delta^2$ d'Aitken
Pour une convergence géométrique, on pose $\Delta u_n = u_{n+1} - u_n$ et
$$T_n = u_n - \frac{(\Delta u_n)^2}{\Delta u_{n+1} - \Delta u_n}.$$
Si $u_n = \ell + C\lambda^n$ exactement, alors $T_n = \ell$.
:::

:::exemple
Pour $u_{n+1} = \cos u_n$ et $u_0 = 1$, l'erreur au rang $12$ est $2{,}3 \times 10^{-3}$ sans accélération et $8 \times 10^{-7}$ avec.
:::

${CODE_AITKEN}`
      },
      {
        title: r`6. Séries à termes positifs`,
        content: r`Une série à termes positifs converge si et seulement si ses sommes partielles sont majorées. On compare son terme général à un terme de référence.

:::theoreme Séries de référence
• **Riemann** : $\sum \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$.
• **Bertrand** : $\sum \frac{1}{n^\alpha (\ln n)^\beta}$ converge si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$.
:::

:::theoreme Équivalents
Si $u_n \sim v_n$ avec $v_n \geq 0$ à partir d'un certain rang, alors $\sum u_n$ et $\sum v_n$ ont la même nature.
:::

:::theoreme D'Alembert et Cauchy
Soit $u_n > 0$. Si $\frac{u_{n+1}}{u_n} \to q$, ou si $\sqrt[n]{u_n} \to q$, la série converge pour $q < 1$ et diverge grossièrement pour $q > 1$. Pour $q = 1$, on ne peut pas conclure.
:::

La règle de Cauchy est la plus générale : si $\frac{u_{n+1}}{u_n} \to q$, alors $\sqrt[n]{u_n} \to q$.

:::theoreme Cas limite $q = 1$ : règle de Gauss
Si $u_n > 0$ et $\dfrac{u_{n+1}}{u_n} = 1 - \dfrac{\beta}{n} + O\Big(\dfrac{1}{n^2}\Big)$, alors il existe $C > 0$ tel que $u_n \sim \dfrac{C}{n^\beta}$. La série converge si et seulement si $\beta > 1$.
:::

En effet, la suite $w_n = \ln(n^\beta u_n)$ vérifie $w_{n+1} - w_n = O(1/n^2)$, donc elle converge.

:::exemple
Pour $u_n = \binom{2n}{n}4^{-n}$, $\frac{u_{n+1}}{u_n} = \frac{2n+1}{2n+2} = 1 - \frac{1}{2n} + O\big(\frac{1}{n^2}\big)$ : $\beta = \frac 12$, la série diverge.
:::

:::propriete Condensation
Si $(u_n)$ est positive et **décroissante**, $\sum u_n$ et $\sum 2^n u_{2^n}$ ont la même nature.
:::

:::question Si $\sum u_n$ converge, avec $u_n > 0$, a-t-on toujours $u_n = o\big(\frac 1n\big)$ ?
Non. Prenez $u_n = \frac 1n$ si $n$ est un carré parfait, et $u_n = \frac{1}{n^2}$ sinon : la série converge, mais $nu_n = 1$ pour une infinité de $n$. C'est vrai si $(u_n)$ est **décroissante**, car $nu_{2n} \leq u_{n+1} + \cdots + u_{2n} \to 0$.
:::`
      },
      {
        title: r`7. Sommation des relations de comparaison`,
        content: r`:::theoreme
Soit $(v_n)$ une suite réelle **positive** à partir d'un certain rang, et $(u_n)$ une suite réelle ou complexe.

| Hypothèse | $\sum v_n$ converge : restes | $\sum v_n$ diverge : sommes partielles |
| --- | --- | --- |
| $u_n = O(v_n)$ | $\sum_{k > n} u_k = O\big(\sum_{k > n} v_k\big)$ | $\sum_{k \leq n} u_k = O\big(\sum_{k \leq n} v_k\big)$ |
| $u_n = o(v_n)$ | $\sum_{k > n} u_k = o\big(\sum_{k > n} v_k\big)$ | $\sum_{k \leq n} u_k = o\big(\sum_{k \leq n} v_k\big)$ |
| $u_n \sim v_n$ | $\sum_{k > n} u_k \sim \sum_{k > n} v_k$ | $\sum_{k \leq n} u_k \sim \sum_{k \leq n} v_k$ |

Dans la première colonne, la convergence de $\sum u_n$ fait partie de la conclusion.
:::

:::contre-exemple L'hypothèse de signe est indispensable
Avec $v_n = \frac{(-1)^n}{\sqrt n}$ et $u_n = \frac{(-1)^n}{\sqrt n} + \frac{1}{n}$, on a $u_n \sim v_n$, mais $\sum v_n$ converge et $\sum u_n$ diverge.
:::

:::corollaire Théorème de Cesàro
Si $u_n \to \ell$, alors $\frac{1}{n}\sum_{k=1}^n u_k \to \ell$ (y compris pour $\ell = \pm\infty$ dans le cas réel). Pour $\ell$ fini, c'est le cas divergent, deuxième ligne, appliqué à $u_n - \ell$ et à $v_n = 1$.
:::

La réciproque est fausse, comme le montre $u_n = (-1)^n$.

:::methode Forme la plus utile
Si $u_{n+1} - u_n \to \ell \neq 0$, alors $u_n \sim n\ell$.
:::

:::exemple
Si $u_0 > 0$ et $u_{n+1} = u_n + \frac{1}{u_n}$, alors $u_n \to +\infty$ et $u_{n+1}^2 - u_n^2 = 2 + \frac{1}{u_n^2} \to 2$. Donc $u_n^2 \sim 2n$ et $u_n \sim \sqrt{2n}$.
:::`
      },
      {
        title: r`8. Comparaison d'une série et d'une intégrale`,
        content: r`:::theoreme Fonction monotone
Soit $f : [1 ; +\infty[ \to \mathbb{R}_+$ continue et décroissante. Pour $n \geq 2$,
$$\int_n^{n+1} f(t)\,dt \leq f(n) \leq \int_{n-1}^n f(t)\,dt.$$
La série $\sum f(n)$ et l'intégrale $\int_1^{+\infty} f$ ont la même nature. La suite $\sum_{k=1}^n f(k) - \int_1^n f$ converge dans tous les cas.
:::

:::exemple Équivalents à connaître
• Pour $\alpha > 1$ : $\displaystyle\sum_{k=n+1}^{+\infty} \frac{1}{k^\alpha} \sim \frac{1}{(\alpha - 1)n^{\alpha - 1}}$.
• Pour $\alpha < 1$ : $\displaystyle\sum_{k=1}^n \frac{1}{k^\alpha} \sim \frac{n^{1 - \alpha}}{1 - \alpha}$.
• $H_n = \displaystyle\sum_{k=1}^n \frac{1}{k} = \ln n + \gamma + \frac{1}{2n} - \frac{1}{12n^2} + O\Big(\frac{1}{n^3}\Big)$, où $\gamma = 0{,}5772\ldots$ est la constante d'Euler.
:::

:::theoreme Sans monotonie
Si $f$ est de classe $\mathcal{C}^1$ sur $[1 ; +\infty[$ et si $f'$ est **intégrable**, alors $\sum f(n)$ converge si et seulement si la suite $\int_1^n f$ converge.
:::

:::demonstration
1. Une intégration par parties donne $f(k) - \displaystyle\int_{k-1}^k f(t)\,dt = \int_{k-1}^k (t - k + 1)f'(t)\,dt$.
2. Le membre de droite est majoré, en valeur absolue, par $\int_{k-1}^k|f'|$, terme général d'une série convergente.
3. La série de terme général $f(k) - \int_{k-1}^k f$ converge donc absolument.
:::

:::exemple
$\sum \frac{\sin \sqrt n}{n}$ converge. La dérivée de $t \mapsto \frac{\sin\sqrt t}{t}$ est $O(t^{-3/2})$, et $\int_1^{x} \frac{\sin\sqrt t}{t}\,dt = 2\int_1^{\sqrt x} \frac{\sin s}{s}\,ds$ a une limite finie quand $x \to +\infty$.
:::`
      },
      {
        title: r`9. Séries à termes réels ou complexes`,
        content: r`:::theoreme Convergence absolue
Si $\sum |u_n|$ converge, alors $\sum u_n$ converge (complétude). Une série est **semi-convergente** si elle converge sans converger absolument.
:::

:::theoreme Séries alternées
Si $(a_n)$ **décroît** vers $0$, alors $\sum (-1)^n a_n$ converge. Le reste $R_n = \sum_{k > n} (-1)^k a_k$ a le signe de son premier terme, et $|R_n| \leq a_{n+1}$.
:::

:::contre-exemple La décroissance est nécessaire
$\displaystyle\sum_{n \geq 2}\frac{(-1)^n}{\sqrt n + (-1)^n}$ est alternée, de terme général tendant vers $0$, mais elle diverge (voir la méthode 3).
:::

:::theoreme Transformation d'Abel
Avec $B_n = \sum_{k=0}^n b_k$ et $B_{-1} = 0$, on a, pour $0 \leq p \leq n$,
$$\sum_{k=p}^n a_k b_k = a_n B_n - a_p B_{p-1} + \sum_{k=p}^{n-1} (a_k - a_{k+1})B_k.$$
Si $(a_n)$ est réelle et décroît vers $0$, et si $(B_n)$ est bornée, alors $\sum a_n b_n$ converge.
:::

:::exemple
$\sum \frac{e^{in\theta}}{n^\alpha}$ converge pour $\alpha > 0$ et $\theta \notin 2\pi\mathbb{Z}$, car $\left|\sum_{k=0}^n e^{ik\theta}\right| \leq \frac{1}{|\sin(\theta/2)|}$.
:::

:::theoreme Produit de Cauchy
Si $\sum a_n$ et $\sum b_n$ convergent **absolument**, la série de terme général $c_n = \sum_{k=0}^n a_k b_{n-k}$ converge absolument, et sa somme est le produit des sommes.
:::

:::contre-exemple Deux séries semi-convergentes
Avec $a_n = b_n = \frac{(-1)^n}{\sqrt{n+1}}$, on a $|c_n| = \displaystyle\sum_{k=0}^n\frac{1}{\sqrt{(k+1)(n-k+1)}} \geq 1$, car $\sqrt{(k+1)(n-k+1)} \leq n + 1$. La série $\sum c_n$ diverge.
:::

:::theoreme Ordre des termes
La somme d'une série absolument convergente ne dépend pas de l'ordre. Une série **réelle** semi-convergente peut au contraire être réordonnée de façon à converger vers n'importe quel réel fixé (théorème de Riemann).
:::

:::propriete Sommation par paquets
Regrouper des termes consécutifs conserve la convergence. La réciproque est vraie si le terme général tend vers $0$ et si la taille des paquets est bornée, ou encore si les termes d'un même paquet sont de même signe.
:::`
      },
      {
        title: r`10. Développements asymptotiques`,
        content: r`:::definition
C'est une écriture $u_n = c_1 g_1(n) + \dots + c_p g_p(n) + o(g_p(n))$, où $g_{i+1} = o(g_i)$. L'échelle $(g_i)$ étant fixée, les coefficients sont uniques.
:::

:::methode Démarche générale
On détermine un équivalent, on le soustrait, puis on cherche un équivalent de la différence. Trois situations reviennent sans cesse.
• **Suite implicite**, $f(x_n) = n$ ou $f_n(x_n) = 0$ : on localise $x_n$, puis on réinjecte chaque développement obtenu dans l'équation.
• **Suite récurrente** : on cherche une fonction $\varphi$ telle que $\varphi(u_{n+1}) - \varphi(u_n)$ ait une limite finie non nulle. L'analogie avec l'équation différentielle $y' = f(y) - y$ suggère $\varphi$.
• **Somme ou reste** : on compare à une intégrale ou à une somme télescopique, puis on somme les relations de comparaison.
:::

:::theoreme Formule de Stirling
$$n! = \sqrt{2\pi n}\left(\dfrac{n}{e}\right)^n\left(1 + \dfrac{1}{12n} + O\Big(\dfrac{1}{n^2}\Big)\right).$$
:::

:::exemple
Pour $n = 10$, $\sqrt{20\pi}\left(\frac{10}{e}\right)^{10} \approx 3\,598\,696$, et le facteur $1 + \frac{1}{120}$ donne environ $3\,628\,685$, alors que $10! = 3\,628\,800$.
:::

:::attention Ce qu'on n'a pas le droit de faire
• **Composer** des équivalents : $n + 1 \sim n$, mais $e^{n+1} \not\sim e^n$. On peut en revanche prendre le logarithme si $u_n \sim v_n$ avec $v_n > 0$ et $v_n \to +\infty$ : alors $\ln u_n \sim \ln v_n$.
• **Dériver** un développement asymptotique de fonction. On peut l'intégrer.
• **Additionner** des équivalents.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Développer une suite définie implicitement`,
        example: r`$x_n$ est l'unique solution dans $]0 ; +\infty[$ de $x + \ln x = n$ ($n \geq 1$).`,
        steps: [
          r`**1. Existence et premier ordre.** La fonction $x \mapsto x + \ln x$ est continue et strictement croissante de $]0 ; +\infty[$ sur $\mathbb{R}$ : $x_n$ existe et est unique. Elle vaut $1 \leq n$ en $1$, donc $x_n \geq 1$. Comme $\ln x \leq x$, on a $n \leq 2x_n$, donc $x_n \to +\infty$. Alors $\ln x_n = o(x_n)$, d'où $x_n \sim n$.`,
          r`**2. Deuxième terme.** De $x_n \sim n$ et $n \to +\infty$, on tire $\ln x_n = \ln n + \ln\frac{x_n}{n} = \ln n + o(1)$. En réinjectant dans $x_n = n - \ln x_n$ : $x_n = n - \ln n + o(1)$.`,
          r`**3. Troisième terme.** $\ln x_n = \ln n + \ln\Big(1 - \frac{\ln n}{n} + o\big(\frac{1}{n}\big)\Big) = \ln n - \frac{\ln n}{n} + o\Big(\frac{\ln n}{n}\Big)$.`,
          r`**4. Conclusion.** $x_n = n - \ln n + \dfrac{\ln n}{n} + o\Big(\dfrac{\ln n}{n}\Big)$. Chaque réinjection donne un terme de plus.`,
          r`**5. Contrôle numérique.** Pour $n = 10^3$, le quotient $\frac{n}{\ln n}(x_n - n + \ln n)$ vaut environ $1{,}002$.`
        ]
      },
      {
        title: r`Méthode : Développer un reste par une somme télescopique`,
        example: r`$R_n = \displaystyle\sum_{k=n+1}^{+\infty} \frac{1}{k^2}$`,
        steps: [
          r`**1. Choisir la somme télescopique.** On remarque que $\dfrac{1}{k - \frac12} - \dfrac{1}{k + \frac12} = \dfrac{1}{k^2 - \frac14}$, plus proche de $\frac{1}{k^2}$ que $\frac{1}{k - 1} - \frac{1}{k}$.`,
          r`**2. Développer l'écart.** $\dfrac{1}{k^2 - \frac14} = \dfrac{1}{k^2} + \dfrac{1}{4k^4} + O\Big(\dfrac{1}{k^6}\Big)$.`,
          r`**3. Sommer.** Les séries convergent et les termes de référence sont positifs : $\dfrac{1}{n + \frac12} = R_n + \dfrac14\displaystyle\sum_{k > n}\frac{1}{k^4} + O\Big(\dfrac{1}{n^5}\Big)$, avec $\displaystyle\sum_{k > n}\frac{1}{k^4} \sim \frac{1}{3n^3}$.`,
          r`**4. Développer.** $\dfrac{1}{n + \frac12} = \dfrac1n - \dfrac{1}{2n^2} + \dfrac{1}{4n^3} + O\Big(\dfrac{1}{n^4}\Big)$, et $\dfrac14 - \dfrac{1}{12} = \dfrac16$. Donc $R_n = \dfrac{1}{n} - \dfrac{1}{2n^2} + \dfrac{1}{6n^3} + o\Big(\dfrac{1}{n^3}\Big)$.`,
          r`**5. Application.** Avec $n = 10$ seulement, $\sum_{k=1}^{10}\frac{1}{k^2} + \frac{1}{10} - \frac{1}{200} + \frac{1}{6000}$ donne $\frac{\pi^2}{6}$ à $4 \times 10^{-7}$ près, alors que la somme partielle seule commet une erreur de $0{,}095$.`
        ]
      },
      {
        title: r`Méthode : Étudier une série dont le terme général n'est pas de signe constant`,
        example: r`$u_n = \dfrac{(-1)^n}{\sqrt n + (-1)^n}$ pour $n \geq 2$`,
        steps: [
          r`**1. Le piège.** On a $u_n \sim \frac{(-1)^n}{\sqrt n}$, terme général d'une série convergente. Mais $\frac{(-1)^n}{\sqrt n}$ n'est pas de signe constant : l'équivalent **ne permet pas** de conclure. Le critère des séries alternées ne s'applique pas non plus, car $|u_n|$ n'est pas décroissante : $|u_{2p}| < |u_{2p+1}|$.`,
          r`**2. Développer.** $u_n = \dfrac{(-1)^n}{\sqrt n} \cdot \dfrac{1}{1 + \frac{(-1)^n}{\sqrt n}} = \dfrac{(-1)^n}{\sqrt n} - \dfrac{1}{n} + O\Big(\dfrac{1}{n^{3/2}}\Big)$.`,
          r`**3. Conclure.** La première série converge (critère des séries alternées), la troisième converge absolument, la deuxième diverge : $\sum u_n$ **diverge**.`,
          r`**4. Aller plus loin.** Les sommes partielles vérifient $\sum_{k=2}^n u_k = -\ln n + C + o(1)$ pour une constante $C$ : on lit la vitesse de divergence sur le développement.`,
          r`**5. À retenir.** On pousse le développement jusqu'à un terme de série absolument convergente, puis on étudie chaque terme séparément.`
        ]
      }
    ],
    developments: [
      {
        title: r`Équivalent d'une suite récurrente à convergence lente, développement à deux termes pour $u_{n+1} = \ln(1 + u_n)$`,
        lessons: agregLecons([223, 224, 226, 230], [201, 204, 402, 405]),
        statement: r`Soit $c > 0$ et $f : [0 ; c] \to \mathbb{R}$ continue telle que $0 < f(x) < x$ pour tout $x \in {]0 ; c]}$. On suppose qu'il existe $a > 0$ et $p > 0$ tels que $f(x) = x - ax^{p+1} + o(x^{p+1})$ en $0$.
**1.** Pour tout $u_0 \in {]0 ; c]}$, la suite définie par $u_{n+1} = f(u_n)$ vérifie $u_n \sim \left(\dfrac{1}{apn}\right)^{1/p}$.
**2.** Si $u_0 > 0$ et $u_{n+1} = \ln(1 + u_n)$, alors $u_n = \dfrac{2}{n} + \dfrac{2\ln n}{3n^2} + o\left(\dfrac{\ln n}{n^2}\right)$.`,
        proof: r`:::idee
Quand la suite tend lentement vers $0$, on cherche une quantité $u_n^{-p}$ qui augmente à peu près de la même valeur à chaque étape. Le théorème de Cesàro donne alors son équivalent.
:::

**Étape 1 : convergence vers $0$.** Comme $0 < f(x) < x \leq c$ sur $]0 ; c]$, l'intervalle $]0 ; c]$ est stable, la suite est bien définie, strictement positive et strictement décroissante. Elle converge donc vers un réel $\ell \in [0 ; c]$. Par continuité de $f$, $f(\ell) = \ell$, ce qui impose $\ell = 0$.

**Étape 2 : choix de la suite auxiliaire.** L'équation différentielle analogue $y' = -ay^{p+1}$ s'écrit $(y^{-p})' = ap$. On étudie donc $v_n = u_n^{-p}$. On a
$$v_{n+1} - v_n = u_n^{-p}\Big[\big(1 - au_n^p + o(u_n^p)\big)^{-p} - 1\Big] = u_n^{-p}\big[apu_n^p + o(u_n^p)\big] \xrightarrow[n \to +\infty]{} ap.$$
D'après le théorème de Cesàro, $\dfrac{v_n - v_0}{n} = \dfrac1n\displaystyle\sum_{k=0}^{n-1}(v_{k+1} - v_k) \to ap$, donc $v_n \sim apn$.

Un équivalent se conserve par élévation à la puissance fixe $-\frac1p$ : $u_n \sim (apn)^{-1/p}$.

**Étape 3 : développement à deux termes (point 2).** Prenons $f(x) = \ln(1 + x)$. Pour $x > 0$, on a $0 < \ln(1 + x) < x$, et $f(x) = x - \frac{x^2}{2} + o(x^2)$. Le premier point, avec $c = u_0$, $a = \frac12$ et $p = 1$, donne $u_n \sim \frac{2}{n}$. Reste à préciser le développement de $v_n = \frac{1}{u_n}$.

Au voisinage de $0$, $\ln(1 + x) = x\big(1 - \frac{x}{2} + \frac{x^2}{3} + O(x^3)\big)$. Avec $\frac{1}{1 - h} = 1 + h + h^2 + O(h^3)$ et $h = \frac{x}{2} - \frac{x^2}{3} + O(x^3)$,
$$\frac{1}{\ln(1+x)} = \frac1x\Big(1 + \frac{x}{2} - \frac{x^2}{3} + \frac{x^2}{4} + O(x^3)\Big) = \frac1x + \frac12 - \frac{x}{12} + O(x^2).$$
Donc $v_{n+1} - v_n = \dfrac12 - \dfrac{u_n}{12} + O(u_n^2)$.

Or $u_n \sim \frac2n$ : la série $\sum u_n^2$ converge, et $\sum u_n$ diverge. Comme $\frac{2}{n} > 0$, la sommation des équivalents (cas divergent) donne $\sum_{k=1}^{n-1} u_k \sim 2\sum_{k=1}^{n-1} \frac1k \sim 2\ln n$. En sommant de $1$ à $n - 1$,
$$v_n = v_1 + \frac{n-1}{2} - \frac{1}{12}\sum_{k=1}^{n-1}u_k + O(1) = \frac n2 - \frac{\ln n}{6} + o(\ln n).$$

On en déduit
$$u_n = \frac{1}{v_n} = \frac2n\Big(1 - \frac{\ln n}{3n} + o\Big(\frac{\ln n}{n}\Big)\Big)^{-1} = \frac2n + \frac{2\ln n}{3n^2} + o\Big(\frac{\ln n}{n^2}\Big). \qquad \blacksquare$$

**Remarque.** Le résultat ne dépend pas de $u_0$. En injectant $u_k = \frac2k + O\big(\frac{\ln k}{k^2}\big)$ dans la somme, on obtient $v_n = \frac n2 - \frac{\ln n}{6} + C + o(1)$ : la condition initiale n'apparaît que dans la constante $C$.`,
        tips: [
          r`Présenter l'analogie avec l'équation différentielle avant d'introduire $v_n$ : elle justifie le choix de l'exposant.`,
          r`Savoir adapter le résultat à $\sin$ ($a = \frac16$, $p = 2$, donc $u_n \sim \sqrt{3/n}$) et à $\arctan$ ($a = \frac13$, $p = 2$, donc $u_n \sim \sqrt{3/(2n)}$).`,
          r`Question fréquente : pourquoi peut-on sommer les équivalents ? Répondre par le signe du terme de référence **et** la divergence de la série.`
        ]
      },
      {
        title: r`Formule de Stirling avec son premier terme correctif`,
        lessons: agregLecons([224, 230], [202, 405, 414]),
        statement: r`Quand $n \to +\infty$,
$$n! = \sqrt{2\pi n}\left(\frac{n}{e}\right)^n\left(1 + \frac{1}{12n} + O\Big(\frac{1}{n^2}\Big)\right).$$`,
        proof: r`:::idee
On montre que $\ln(n!)$ moins son terme principal converge, avec une vitesse précise. Il reste une constante inconnue, que les intégrales de Wallis identifient.
:::

Pour $n \geq 1$, posons $u_n = \ln(n!) - \big(n + \frac12\big)\ln n + n$.

**Étape 1 : la suite $(u_n)$ converge, et on estime sa vitesse.** Soit $d_n = u_{n+1} - u_n$. On a
$$d_n = \ln(n+1) - \Big(n + \frac32\Big)\ln(n+1) + \Big(n + \frac12\Big)\ln n + 1 = 1 - \Big(n + \frac12\Big)\ln\Big(1 + \frac1n\Big).$$
Avec $\ln\big(1 + \frac1n\big) = \frac1n - \frac{1}{2n^2} + \frac{1}{3n^3} - \frac{1}{4n^4} + O\big(\frac{1}{n^5}\big)$,
$$\Big(n + \frac12\Big)\ln\Big(1 + \frac1n\Big) = 1 + \Big(\frac13 - \frac14\Big)\frac{1}{n^2} + \Big(\frac16 - \frac14\Big)\frac{1}{n^3} + O\Big(\frac{1}{n^4}\Big),$$
donc $d_n = -\dfrac{1}{12}\Big(\dfrac{1}{n^2} - \dfrac{1}{n^3}\Big) + O\Big(\dfrac{1}{n^4}\Big)$. Or $\dfrac{1}{n(n+1)} = \dfrac{1}{n^2} - \dfrac{1}{n^3} + O\Big(\dfrac{1}{n^4}\Big)$. Ainsi
$$d_n = -\frac{1}{12}\Big(\frac1n - \frac{1}{n+1}\Big) + O\Big(\frac{1}{n^4}\Big).$$
La série $\sum d_n$ converge, donc $(u_n)$ converge vers un réel $L$. En sommant de $n$ à $+\infty$, et puisque $\sum_{k \geq n}\frac{1}{k^4} = O\big(\frac{1}{n^3}\big)$,
$$L - u_n = \sum_{k=n}^{+\infty} d_k = -\frac{1}{12n} + O\Big(\frac{1}{n^3}\Big).$$
Par conséquent
$$n! = e^{u_n}\sqrt n\Big(\frac ne\Big)^n = e^L\sqrt n\Big(\frac ne\Big)^n\exp\Big(\frac{1}{12n} + O\Big(\frac{1}{n^3}\Big)\Big) = e^L\sqrt n\Big(\frac ne\Big)^n\Big(1 + \frac{1}{12n} + O\Big(\frac{1}{n^2}\Big)\Big).$$

**Étape 2 : intégrales de Wallis.** Posons $W_n = \int_0^{\pi/2}\sin^n t\,dt > 0$. Une intégration par parties donne, pour $n \geq 2$, $W_n = (n-1)(W_{n-2} - W_n)$, soit $nW_n = (n-1)W_{n-2}$. Deux conséquences :
• $nW_nW_{n-1} = (n-1)W_{n-1}W_{n-2}$ : la quantité $nW_nW_{n-1}$ est constante, égale à $W_1W_0 = \frac\pi2$ ;
• $W_{2n} = \dfrac{(2n-1)(2n-3)\cdots 1}{2n(2n-2)\cdots 2}\cdot\dfrac\pi2 = \dfrac{(2n)!}{4^n(n!)^2}\cdot\dfrac\pi2$.

De plus $0 \leq \sin t \leq 1$ sur l'intervalle, donc $(W_n)$ décroît et $\frac{n-1}{n} = \frac{W_n}{W_{n-2}} \leq \frac{W_n}{W_{n-1}} \leq 1$. Donc $W_{n-1} \sim W_n$, puis $nW_n^2 \to \frac\pi2$, c'est-à-dire $W_n \sim \sqrt{\dfrac{\pi}{2n}}$.

**Étape 3 : calcul de $L$.** D'après l'étape 1, $n! \sim e^L\sqrt n\big(\frac ne\big)^n$, donc
$$W_{2n} \sim \frac\pi2\cdot\frac{e^L\sqrt{2n}\,\big(\frac{2n}{e}\big)^{2n}}{4^n e^{2L}n\big(\frac ne\big)^{2n}} = \frac{\pi}{e^L\sqrt{2n}}.$$
Or $W_{2n} \sim \sqrt{\frac{\pi}{4n}} = \frac{\sqrt\pi}{2\sqrt n}$. Par comparaison, $e^L = \dfrac{\pi}{\sqrt2}\cdot\dfrac{2}{\sqrt\pi} = \sqrt{2\pi}$. $\blacksquare$

**Application.** $\displaystyle\binom{2n}{n} \sim \frac{4^n}{\sqrt{\pi n}}$ : la série $\sum \binom{2n}{n}4^{-n}$ diverge.`,
        tips: [
          r`L'écriture de $d_n$ à l'aide de $\frac1n - \frac{1}{n+1}$ évite un équivalent de reste et donne directement une erreur en $\frac{1}{n^3}$ dans l'exponentielle.`,
          r`Avec cette précision, on lit aussi le terme suivant : $1 + \frac{1}{12n} + \frac{1}{288n^2} + O\big(\frac{1}{n^3}\big)$.`,
          r`Autre voie pour la constante : la méthode de Laplace appliquée à $n! = \int_0^{+\infty} t^n e^{-t}\,dt$.`
        ]
      },
      {
        title: r`Vitesse de convergence d'une suite récurrente et accélération d'Aitken`,
        lessons: agregLecons([223, 226], [201, 204, 402, 406]),
        statement: r`Soit $f$ une fonction de classe $\mathcal{C}^2$ au voisinage d'un point fixe $\ell$, avec $\lambda = f'(\ell)$ et $0 < |\lambda| < 1$. Soit $(u_n)$ une suite vérifiant $u_{n+1} = f(u_n)$, qui converge vers $\ell$ sans jamais prendre la valeur $\ell$.
**1.** Il existe $C \neq 0$ tel que $u_n = \ell + C\lambda^n + O(\lambda^{2n})$.
**2.** Pour $n$ assez grand, $T_n = u_n - \dfrac{(u_{n+1} - u_n)^2}{u_{n+2} - 2u_{n+1} + u_n}$ est bien défini, et $T_n - \ell = O(\lambda^{2n})$. En particulier $T_n - \ell = o(u_n - \ell)$.`,
        proof: r`:::idee
Près d'un point fixe attractif, l'erreur se comporte comme $C\lambda^n$. La formule d'Aitken élimine $C$ et $\lambda$ entre trois termes consécutifs : il ne reste que l'erreur d'ordre suivant, $\lambda^{2n}$.
:::

Posons $e_n = u_n - \ell$ : $e_n \to 0$ et $e_n \neq 0$ pour tout $n$.

**Étape 1 : majoration géométrique.** La formule de Taylor à l'ordre $2$ en $\ell$ donne $e_{n+1} = f(\ell + e_n) - f(\ell) = \lambda e_n + O(e_n^2)$, soit
$$e_{n+1} = \lambda e_n(1 + \varepsilon_n), \qquad \varepsilon_n = O(e_n).$$
Soit $q$ tel que $|\lambda| < q < 1$. Comme $\varepsilon_n \to 0$, il existe un rang $N$ à partir duquel $|\varepsilon_n| \leq \frac12$ et $|e_{n+1}| \leq q|e_n|$. Donc $e_n = O(q^n)$, et $\sum|\varepsilon_n|$ converge.

**Étape 2 : équivalent.** Posons $w_n = \dfrac{e_n}{\lambda^n} \neq 0$. Alors $w_{n+1} = w_n(1 + \varepsilon_n)$ et, pour $n \geq N$,
$$w_n = w_N\exp\Big(\sum_{k=N}^{n-1}\ln(1 + \varepsilon_k)\Big).$$
Comme $\ln(1 + \varepsilon_k) = O(\varepsilon_k)$, la série $\sum\ln(1 + \varepsilon_k)$ converge absolument. Donc $w_n$ tend vers un réel $C$, qui est **non nul** puisque $w_N \neq 0$ et qu'une exponentielle ne s'annule pas.

**Étape 3 : reste.** On sait maintenant que $e_n \sim C\lambda^n$, donc $\varepsilon_n = O(\lambda^n)$. Par sommation des restes, $\sum_{k \geq n}\ln(1 + \varepsilon_k) = O(\lambda^n)$, d'où
$$w_n = C\exp\Big(-\sum_{k \geq n}\ln(1 + \varepsilon_k)\Big) = C\big(1 + O(\lambda^n)\big), \qquad e_n = C\lambda^n + O(\lambda^{2n}).$$

**Étape 4 : accélération (point 2).** Notons $\Delta e_n = e_{n+1} - e_n = u_{n+1} - u_n$ et $\Delta^2 e_n = e_{n+2} - 2e_{n+1} + e_n$. D'après le premier point,
$$\Delta e_n = C(\lambda - 1)\lambda^n\big(1 + O(\lambda^n)\big), \qquad \Delta^2 e_n = C(\lambda - 1)^2\lambda^n\big(1 + O(\lambda^n)\big),$$
car $\lambda^{n+2} - 2\lambda^{n+1} + \lambda^n = (\lambda - 1)^2\lambda^n$ et $C(\lambda - 1)^2 \neq 0$. Ainsi $\Delta^2 e_n \neq 0$ pour $n$ assez grand, donc $T_n$ est défini, et
$$\frac{(\Delta e_n)^2}{\Delta^2 e_n} = \frac{C^2(\lambda - 1)^2\lambda^{2n}\big(1 + O(\lambda^n)\big)}{C(\lambda - 1)^2\lambda^n\big(1 + O(\lambda^n)\big)} = C\lambda^n + O(\lambda^{2n}).$$
Finalement $T_n - \ell = e_n - \dfrac{(\Delta e_n)^2}{\Delta^2 e_n} = C\lambda^n - C\lambda^n + O(\lambda^{2n}) = O(\lambda^{2n})$. Comme $e_n \sim C\lambda^n$ avec $C \neq 0$, on a bien $T_n - \ell = o(e_n)$. $\blacksquare$

**Exemple.** Pour $u_0 = 1$ et $u_{n+1} = \cos u_n$, la limite est $\ell = 0{,}7390851\ldots$ et $\lambda = -\sin\ell \approx -0{,}674$. Au rang $12$, l'erreur passe de $2{,}3 \times 10^{-3}$ à $8{,}2 \times 10^{-7}$ en valeur absolue.`,
        tips: [
          r`Bien montrer que $C \neq 0$ : c'est là que sert l'hypothèse $u_n \neq \ell$, et c'est ce qui rend le dénominateur non nul.`,
          r`Pourquoi la formule d'Aitken ? Si $e_n = C\lambda^n$ exactement, on élimine $C$ et $\lambda$ entre $u_n$, $u_{n+1}$ et $u_{n+2}$.`,
          r`Si $\lambda = 0$, la convergence est au moins quadratique et l'accélération n'a plus d'intérêt : c'est le cas de la méthode de Newton.`
        ]
      },
      {
        title: r`Suites dont les pas tendent vers $0$ : critère de convergence des itérées sur un segment`,
        lessons: agregLecons([203, 223, 226], [201, 221, 227, 402]),
        statement: r`**1.** Soit $(u_n)$ une suite réelle bornée telle que $u_{n+1} - u_n \to 0$. L'ensemble de ses valeurs d'adhérence est un segment.
**2.** Soit $f : [a ; b] \to [a ; b]$ continue, $u_0 \in [a ; b]$ et $u_{n+1} = f(u_n)$. La suite $(u_n)$ converge si et seulement si $u_{n+1} - u_n \to 0$.`,
        proof: r`:::idee
Une suite dont les pas deviennent petits ne peut pas sauter par-dessus un intervalle. Ses valeurs d'adhérence n'ont donc pas de trou, et la relation de récurrence interdit qu'il y en ait plus d'une.
:::

**Étape 1 : les valeurs d'adhérence forment un segment (point 1).** Soit $A$ l'ensemble des valeurs d'adhérence de $(u_n)$. Il est non vide d'après le théorème de Bolzano-Weierstrass, borné, et fermé. Un intervalle non vide, fermé et borné est un segment : il suffit de montrer que $A$ est un intervalle.

Soit $\alpha < \beta$ deux éléments de $A$ et $\gamma \in {]\alpha ; \beta[}$. Supposons, par l'absurde, que $\gamma \notin A$. Il existe alors $\varepsilon > 0$ et un rang $N_1$ tels que $|u_n - \gamma| \geq \varepsilon$ pour tout $n \geq N_1$ ; on peut diminuer $\varepsilon$ de sorte que $\varepsilon < \min(\gamma - \alpha, \beta - \gamma)$. Il existe aussi $N_2$ tel que $|u_{n+1} - u_n| < \varepsilon$ pour tout $n \geq N_2$. Soit $N = \max(N_1, N_2)$.

Pour $n \geq N$, chaque $u_n$ est dans $]-\infty ; \gamma - \varepsilon]$ ou dans $[\gamma + \varepsilon ; +\infty[$. Ces deux intervalles sont distants de $2\varepsilon$ et le pas est inférieur à $\varepsilon$ : la suite ne peut pas passer de l'un à l'autre.

Elle reste donc d'un seul côté à partir du rang $N$. Si c'est le premier, toutes ses valeurs d'adhérence sont au plus $\gamma - \varepsilon < \beta$, ce qui contredit $\beta \in A$. Si c'est le second, elles sont au moins $\gamma + \varepsilon > \alpha$, ce qui contredit $\alpha \in A$. Donc $\gamma \in A$, et $A$ est un intervalle.

**Étape 2 : critère de convergence (point 2).** Si $(u_n)$ converge, alors $u_{n+1} - u_n \to 0$.

Réciproquement, supposons $u_{n+1} - u_n \to 0$. La suite est à valeurs dans le segment $[a ; b]$ ; soit $A \subset [a ; b]$ le segment de ses valeurs d'adhérence.

*Toute valeur d'adhérence est un point fixe.* Si $u_{\varphi(n)} \to x$, alors $x \in [a ; b]$ et, par continuité, $u_{\varphi(n)+1} = f(u_{\varphi(n)}) \to f(x)$. Or $u_{\varphi(n)+1} - u_{\varphi(n)} \to 0$, donc $f(x) = x$.

*$A$ est réduit à un point.* Sinon, $A = [\alpha ; \beta]$ avec $\alpha < \beta$. Le milieu $\gamma$ de $A$ est une valeur d'adhérence et $]\alpha ; \beta[$ en est un voisinage : il existe un rang $N$ tel que $u_N \in {]\alpha ; \beta[}$. Alors $u_N \in A$, donc $u_N$ est un point fixe de $f$, et la suite est constante à partir du rang $N$. Elle converge et n'a qu'une valeur d'adhérence : contradiction.

La suite $(u_n)$ est bornée avec une seule valeur d'adhérence : elle converge. $\blacksquare$

**Les hypothèses sont nécessaires.** Pour le premier point, la suite $u_n = \sin(\ln n)$ est bornée, ses pas tendent vers $0$ (inégalité des accroissements finis), et ses valeurs d'adhérence forment le segment $[-1 ; 1]$ : elle ne converge pas. Le deuxième point utilise donc vraiment la récurrence. Hors d'un segment, $u_{n+1} = \sqrt{1 + u_n^2}$ avec $u_0 = 0$ donne $u_n = \sqrt n$, dont les pas tendent vers $0$ alors que la suite diverge.`,
        tips: [
          r`Faire un dessin de la droite réelle avec la zone interdite $]\gamma - \varepsilon ; \gamma + \varepsilon[$ : la suite ne peut pas la franchir d'un saut.`,
          r`Le premier point se généralise : dans un espace métrique compact, l'ensemble des valeurs d'adhérence d'une suite dont les pas tendent vers $0$ est connexe. Cette version est un développement du chapitre sur les espaces métriques : ne présentez que l'une des deux.`,
          r`Le deuxième point ne se généralise pas à une partie compacte du plan : l'argument utilise que l'intérieur d'un segment non réduit à un point est non vide.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si $\sum u_n$ converge et si $v_n \sim u_n$, alors $\sum v_n$ converge.`, v: false, a: r`Il manque une hypothèse de signe. Avec $u_n = \frac{(-1)^n}{\sqrt n}$ et $v_n = u_n + \frac1n$, on a $v_n \sim u_n$, mais $\sum v_n$ diverge.` },
      { q: r`Si $(u_n)$ est positive et décroissante et si $\sum u_n$ converge, alors $nu_n \to 0$.`, v: true, a: r`Par décroissance, $nu_{2n} \leq \sum_{k=n+1}^{2n} u_k$, et cette tranche tend vers $0$ (critère de Cauchy). Donc $2nu_{2n} \to 0$, puis $(2n+1)u_{2n+1} \leq (2n+1)u_{2n} \to 0$. Sans la monotonie, c'est faux.` },
      { q: r`Une suite réelle qui n'a qu'une seule valeur d'adhérence réelle converge.`, v: false, a: r`Il faut supposer la suite bornée. La suite définie par $u_{2n} = 0$ et $u_{2n+1} = 2n + 1$ a pour seule valeur d'adhérence réelle $0$, et elle diverge.` },
      { q: r`Si $u_{n+1} - u_n \to 0$ et si $(u_n)$ est bornée, alors $(u_n)$ converge.`, v: false, a: r`La suite $u_n = \sin(\ln n)$ est bornée et $|u_{n+1} - u_n| \leq \ln\frac{n+1}{n} \to 0$. Mais elle a pour valeurs d'adhérence tous les réels de $[-1 ; 1]$.` },
      { q: r`Si $\sum u_n$ converge, alors $\sum u_n^2$ converge.`, v: false, a: r`Pour $u_n = \frac{(-1)^n}{\sqrt n}$, la série $\sum u_n$ converge et $\sum u_n^2 = \sum\frac1n$ diverge. C'est vrai si $u_n \geq 0$ : alors $u_n \to 0$, donc $u_n^2 \leq u_n$ à partir d'un certain rang.` },
      { q: r`Si $(u_n)$ est monotone et si $\frac1n\sum_{k=1}^n u_k$ converge vers un réel $\ell$, alors $u_n \to \ell$.`, v: true, a: r`Une suite monotone a une limite $L$ dans $[-\infty ; +\infty]$. D'après le théorème de Cesàro, valable aussi pour une limite infinie, les moyennes tendent vers $L$. Donc $L = \ell$.` },
      { q: r`Si $u_n \sim v_n$, alors $e^{u_n} \sim e^{v_n}$.`, v: false, a: r`Avec $u_n = n + 1$ et $v_n = n$, le quotient $e^{u_n - v_n}$ vaut $e$. La bonne condition est $u_n - v_n \to 0$.` }
    ],
    traps: [
      r`Confondre la série $\sum u_n$, ses sommes partielles et sa somme. Écrire $\sum_{n=0}^{+\infty} u_n$ avant d'avoir établi la convergence n'a pas de sens.`,
      r`Utiliser un équivalent pour une série sans vérifier que le terme général garde un signe constant.`,
      r`Appliquer le critère des séries alternées sans vérifier la **décroissance** de la valeur absolue du terme général.`,
      r`Additionner des équivalents, ou conclure à partir d'une écriture $u_n \sim 0$, qui signifie que la suite est nulle à partir d'un certain rang.`,
      r`Pour $u_{n+1} = f(u_n)$, affirmer que la suite converge parce que $f$ a un point fixe, ou oublier de vérifier que l'intervalle d'étude est stable par $f$.`,
      r`Croire qu'un produit dénombrable d'ensembles finis est dénombrable : l'ensemble des suites de $0$ et de $1$ ne l'est pas. C'est vrai pour les **réunions** dénombrables et les produits **finis**.`
    ],
    juryQuestions: [
      { q: r`Démontrer le théorème de Cesàro.`, a: r`Quitte à remplacer $u_n$ par $u_n - \ell$, on suppose $\ell = 0$. Soit $\varepsilon > 0$ et $N$ tel que $|u_k| \leq \varepsilon$ pour $k > N$. Pour $n > N$, $\big|\frac1n\sum_{k=1}^n u_k\big| \leq \frac1n\sum_{k=1}^N|u_k| + \varepsilon$. Le premier terme tend vers $0$ quand $n \to +\infty$, à $N$ fixé : il est inférieur à $\varepsilon$ pour $n$ assez grand.` },
      { q: r`Existe-t-il une suite dont l'ensemble des valeurs d'adhérence est $[0 ; 1]$ ? Et $]0 ; 1[$ ?`, a: r`Oui pour $[0 ; 1]$ : une énumération des rationnels de $[0 ; 1]$ convient, puisque tout intervalle ouvert rencontrant $[0 ; 1]$ en contient une infinité. Non pour $]0 ; 1[$, qui n'est pas fermé.` },
      { q: r`Y a-t-il une série convergente à termes positifs qui converge « plus lentement » que toutes les autres ?`, a: r`Non. Soit $\sum u_n$ convergente à termes strictement positifs, $R_n = \sum_{k > n} u_k$ et $v_n = \frac{u_n}{\sqrt{R_{n-1}}}$. Alors $u_n = o(v_n)$ et $v_n = \frac{R_{n-1} - R_n}{\sqrt{R_{n-1}}} \leq 2\big(\sqrt{R_{n-1}} - \sqrt{R_n}\big)$, terme général d'une série télescopique convergente.` },
      { q: r`Quelle est la nature de $\sum\frac{\sin n}{n}$ ? La convergence est-elle absolue ?`, a: r`Elle converge par transformation d'Abel, car $\big|\sum_{k=1}^n e^{ik}\big| \leq \frac{1}{\sin(1/2)}$. Elle ne converge pas absolument : $|\sin n| \geq \sin^2 n = \frac{1 - \cos 2n}{2}$, $\sum\frac{\cos 2n}{n}$ converge pour la même raison et $\sum\frac{1}{2n}$ diverge.` },
      { q: r`Combien de termes faut-il pour obtenir $\sum\frac{1}{n^2}$ à $10^{-6}$ près ? Comment faire mieux ?`, a: r`Le reste est équivalent à $\frac1n$ : il faut environ un million de termes. En ajoutant $\frac1n - \frac{1}{2n^2} + \frac{1}{6n^3}$ à la somme partielle, dix termes suffisent. L'extrapolation de Richardson donne un gain comparable sans calcul préalable du développement.` },
      { q: r`La règle de d'Alembert ne conclut pas si le quotient tend vers $1$. Que fait-on ?`, a: r`On développe le quotient : s'il vaut $1 - \frac\beta n + O\big(\frac{1}{n^2}\big)$, alors $u_n \sim \frac{C}{n^\beta}$ avec $C > 0$. Exemple : $u_n = \binom{2n}{n}4^{-n}$ donne $\frac{u_{n+1}}{u_n} = \frac{2n+1}{2n+2} = 1 - \frac{1}{2n} + O\big(\frac{1}{n^2}\big)$, donc la série diverge.` },
      { q: r`L'ensemble des points de discontinuité d'une fonction monotone de $\mathbb{R}$ dans $\mathbb{R}$ peut-il être non dénombrable ?`, a: r`Non. En chaque point de discontinuité $a$, les limites à gauche et à droite sont distinctes : elles bornent un intervalle ouvert non vide, qui contient un rationnel $r_a$. Par monotonie, ces intervalles sont deux à deux disjoints, donc $a \mapsto r_a$ est injective à valeurs dans $\mathbb{Q}$.` }
    ],
    recap: [
      r`$\mathbb{Q}$ est dénombrable, $\mathbb{R}$ ne l'est pas ; une réunion dénombrable d'ensembles dénombrables est dénombrable.`,
      r`Une suite **bornée** converge si et seulement si elle a une seule valeur d'adhérence.`,
      r`Point fixe : attractif si $|f'(\ell)| < 1$, répulsif si $|f'(\ell)| > 1$, étude particulière si $|f'(\ell)| = 1$.`,
      r`On somme les équivalents seulement avec un terme de référence **de signe constant** : restes si la série converge, sommes partielles si elle diverge.`,
      r`Si $u_{n+1} - u_n \to \ell \neq 0$, alors $u_n \sim n\ell$ (Cesàro).`,
      r`$\sum f(n)$ et $\int f$ ont la même nature si $f$ est positive et décroissante, ou se comparent si $f'$ est intégrable.`,
      r`Signe variable : convergence absolue, séries alternées, transformation d'Abel, ou développement du terme général.`,
      r`$H_n = \ln n + \gamma + \frac{1}{2n} + O\big(\frac{1}{n^2}\big)$ et $n! \sim \sqrt{2\pi n}\left(\frac ne\right)^n$.`
    ],
    flashcards: [
      { q: r`Caractérisation de la convergence d'une suite bornée par les valeurs d'adhérence ?`, a: r`Une suite **bornée** de $\mathbb{R}$ ou $\mathbb{C}$ converge si et seulement si elle a une unique valeur d'adhérence.` },
      { q: r`Quand peut-on sommer un équivalent $u_n \sim v_n$ ?`, a: r`Si $v_n \geq 0$ à partir d'un certain rang. Si $\sum v_n$ converge, les **restes** sont équivalents ; si elle diverge, ce sont les **sommes partielles**.` },
      { q: r`Développement de $H_n$ ?`, a: r`$H_n = \ln n + \gamma + \frac{1}{2n} - \frac{1}{12n^2} + O\big(\frac{1}{n^3}\big)$.` },
      { q: r`Formule de Stirling ?`, a: r`$n! \sim \sqrt{2\pi n}\left(\frac ne\right)^n$, et le facteur correctif est $1 + \frac{1}{12n} + O\big(\frac{1}{n^2}\big)$.` },
      { q: r`Équivalent du reste $\sum_{k > n}\frac{1}{k^\alpha}$, $\alpha > 1$ ?`, a: r`$\dfrac{1}{(\alpha - 1)n^{\alpha - 1}}$, par comparaison à une intégrale.` },
      { q: r`Si $f(x) = x - ax^{p+1} + o(x^{p+1})$, $a, p > 0$, équivalent de $u_{n+1} = f(u_n) \to 0^+$ ?`, a: r`$u_n \sim (apn)^{-1/p}$, en étudiant $u_n^{-p}$ et en appliquant le théorème de Cesàro.` },
      { q: r`Énoncé du critère d'Abel ?`, a: r`Si $(a_n)$ décroît vers $0$ et si les sommes partielles de $\sum b_n$ sont bornées, alors $\sum a_nb_n$ converge.` },
      { q: r`Principe de l'extrapolation de Richardson ?`, a: r`Si l'erreur est $\frac{a}{n^p}$ au premier ordre, la combinaison $\frac{2^px_{2n} - x_n}{2^p - 1}$ élimine ce terme sans connaître $a$.` },
      { q: r`Formule d'Aitken ?`, a: r`$T_n = u_n - \dfrac{(\Delta u_n)^2}{\Delta^2u_n}$ : elle est exacte si $u_n = \ell + C\lambda^n$ et accélère toute convergence géométrique régulière.` },
      { q: r`Théorème de Riemann sur les séries semi-convergentes ?`, a: r`Une série réelle semi-convergente peut être réordonnée de façon à converger vers n'importe quel réel, ou à diverger vers $\pm\infty$.` },
      { q: r`Comment démontrer que $\mathbb{R}$ n'est pas dénombrable ?`, a: r`Étant donné une suite $(x_n)$, on construit des segments emboîtés $I_n$ tels que $x_n \notin I_n$. Leur intersection contient un réel différent de tous les $x_n$.` }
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
    X(1, 1, 'Compter des valeurs d\'adhérence', 'Déterminer des valeurs d\'adhérence',
      r`Combien la suite $u_n = \cos\left(\dfrac{n\pi}{3}\right) + \dfrac{1}{n}$ ($n \geq 1$) a-t-elle de valeurs d'adhérence ?`, '4',
      r`Le terme $\frac1n$ tend vers $0$ : quelle suite plus simple a les mêmes valeurs d'adhérence ?`,
      r`La suite $\cos\frac{n\pi}{3}$ est périodique de période $6$ : comptez ses valeurs distinctes.`,
      r`Ajouter une suite de limite nulle ne change pas les valeurs d'adhérence. La suite $\cos\frac{n\pi}{3}$ est périodique ; ses valeurs sont $1, \frac12, -\frac12, -1, -\frac12, \frac12$. Une suite périodique a pour valeurs d'adhérence ses valeurs : il y en a **4**.`),
    Q(2, 1, 'Reconnaître une série semi-convergente', 'Déterminer la nature d\'une série',
      r`Laquelle de ces séries est semi-convergente ?`,
      [r`$\displaystyle\sum_{n \geq 2}\frac{(-1)^n}{\ln n}$`, r`$\displaystyle\sum_{n \geq 2}\frac{(-1)^n}{n^2}$`, r`$\displaystyle\sum_{n \geq 2}\frac{(-1)^nn}{n+1}$`, r`$\displaystyle\sum_{n \geq 2}\frac{(-1)^n}{\sqrt n + (-1)^n}$`], 0,
      r`Pour chaque série, posez deux questions : converge-t-elle ? Converge-t-elle absolument ?`,
      r`Le critère des séries alternées demande que la valeur absolue décroisse vers $0$ : vérifiez-le à chaque fois.`,
      r`• $\sum\frac{(-1)^n}{\ln n}$ est **semi-convergente** : $\frac{1}{\ln n}$ décroît vers $0$, donc elle converge, mais $\frac{1}{\ln n} \geq \frac1n$, donc elle ne converge pas absolument.
• $\sum\frac{(-1)^n}{n^2}$ converge absolument.
• Le terme $\frac{(-1)^nn}{n+1}$ ne tend pas vers $0$ : la série associée diverge.
• $\frac{(-1)^n}{\sqrt n + (-1)^n} = \frac{(-1)^n}{\sqrt n} - \frac1n + O(n^{-3/2})$ : la série associée diverge.`),
    X(3, 1, 'Somme télescopique de pas deux', 'Calculer la somme d\'une série',
      r`Calculez $\displaystyle\sum_{n=1}^{+\infty}\frac{1}{n(n+2)}$.`, '3/4',
      r`Décomposez le terme général en éléments simples.`,
      r`$\frac{1}{n(n+2)} = \frac12\big(\frac1n - \frac{1}{n+2}\big)$ : quels termes subsistent dans la somme partielle ?`,
      r`$\displaystyle\sum_{n=1}^N\frac{1}{n(n+2)} = \frac12\Big(1 + \frac12 - \frac{1}{N+1} - \frac{1}{N+2}\Big) \to \frac12 \times \frac32 =$ **3/4**.`),
    X(4, 2, 'Itérer la fonction arc tangente', 'Étudier une suite récurrente',
      r`Soit $u_0 > 0$ et $u_{n+1} = \arctan(u_n)$. Déterminez $\displaystyle\lim_{n \to +\infty} n\,u_n^2$.`, '3/2',
      r`La suite décroît vers $0$. Quelle suite auxiliaire a des accroissements de limite finie non nulle ?`,
      r`Étudiez $\frac{1}{u_{n+1}^2} - \frac{1}{u_n^2}$ avec $\arctan x = x - \frac{x^3}{3} + o(x^3)$.`,
      r`La suite est positive, décroissante, et tend vers le seul point fixe $0$. On a $\frac{1}{u_{n+1}^2} = \frac{1}{u_n^2}\big(1 - \frac{u_n^2}{3} + o(u_n^2)\big)^{-2} = \frac{1}{u_n^2} + \frac23 + o(1)$. Par le théorème de Cesàro, $\frac{1}{u_n^2} \sim \frac{2n}{3}$, donc $nu_n^2 \to$ **3/2**.`),
    X(5, 2, 'Deuxième terme d\'un reste', 'Développer un reste de série',
      r`On écrit $\displaystyle\sum_{k=n+1}^{+\infty}\frac{1}{k^3} = \frac{1}{2n^2} + \frac{c}{n^3} + o\Big(\frac{1}{n^3}\Big)$. Donnez $c$.`, '-1/2',
      r`Comparez $\frac{1}{k^3}$ à une différence télescopique bien centrée.`,
      r`$\frac12\Big(\frac{1}{(k - 1/2)^2} - \frac{1}{(k + 1/2)^2}\Big) = \frac{1}{k^3} + O\Big(\frac{1}{k^5}\Big)$.`,
      r`On a $\frac{1}{(k-1/2)^2} - \frac{1}{(k+1/2)^2} = \frac{2k}{(k^2 - 1/4)^2} = \frac{2}{k^3} + O\big(\frac{1}{k^5}\big)$. En sommant, le reste vaut $\frac{1}{2(n + 1/2)^2} + O\big(\frac{1}{n^4}\big) = \frac{1}{2n^2}\big(1 - \frac1n\big) + O\big(\frac{1}{n^4}\big)$. Donc $c =$ **-1/2**.`),
    X(6, 2, 'Paramètre rendant une série convergente', 'Développer le terme général',
      r`Pour quelle valeur du réel $c \geq -5$ la série $\displaystyle\sum_{n \geq 1}\Big(\sqrt{n^2 + 4n + c} - \sqrt[3]{n^3 + 6n^2}\Big)$ converge-t-elle ?`, '-4',
      r`Développez chaque racine jusqu'au terme en $\frac1n$ inclus.`,
      r`$\sqrt[3]{n^3 + 6n^2} = n + 2 - \frac4n + O\big(\frac{1}{n^2}\big)$.`,
      r`$\sqrt{n^2 + 4n + c} = \sqrt{(n+2)^2 + c - 4} = n + 2 + \frac{c - 4}{2n} + O\big(\frac{1}{n^2}\big)$ et $n\big(1 + \frac6n\big)^{1/3} = n + 2 - \frac4n + O\big(\frac{1}{n^2}\big)$. Le terme général vaut $\frac{c + 4}{2n} + O\big(\frac{1}{n^2}\big)$ : la série converge si et seulement si $c =$ **-4**.`),
    X(7, 3, 'Racine d\'une équation qui dépend de n', 'Étudier une suite implicite',
      r`Pour $n \geq 1$, soit $x_n$ l'unique solution dans $]0 ; 1[$ de $x^n + x = 1$. Déterminez $\displaystyle\lim_{n \to +\infty}\frac{n(1 - x_n)}{\ln n}$.`, '1',
      r`Posez $y_n = 1 - x_n$ et montrez d'abord que $y_n \to 0$.`,
      r`L'équation devient $n\ln(1 - y_n) = \ln y_n$, d'où $ny_n \sim -\ln y_n$. Prenez de nouveau le logarithme.`,
      r`Pour $a \in {]0 ; 1[}$ fixé, $a^n + a - 1 \to a - 1 < 0$, donc $x_n > a$ pour $n$ assez grand : $x_n \to 1$ et $y_n = 1 - x_n \to 0^+$. De $(1 - y_n)^n = y_n$, on tire $ny_n \sim -\ln y_n$, donc $\ln n + \ln y_n = \ln(-\ln y_n) + o(1) = o(\ln y_n)$. Ainsi $-\ln y_n \sim \ln n$, puis $ny_n \sim \ln n$. La limite est **1**.`),
    X(8, 3, 'Somme alternée divergente', 'Estimer une somme partielle',
      r`Soit $S_n = \displaystyle\sum_{k=1}^n(-1)^k\sqrt k$. Déterminez $\displaystyle\lim_{n \to +\infty}\frac{(-1)^nS_n}{\sqrt n}$.`, '1/2',
      r`Regroupez les termes deux par deux.`,
      r`$S_{2n} = \sum_{p=1}^n\big(\sqrt{2p} - \sqrt{2p-1}\big)$, et $\sqrt{2p} - \sqrt{2p - 1} \sim \frac{1}{2\sqrt{2p}}$.`,
      r`La série de terme général $\frac{1}{2\sqrt{2p}} > 0$ diverge, donc $S_{2n} \sim \sum_{p=1}^n\frac{1}{2\sqrt{2p}} \sim \frac{2\sqrt n}{2\sqrt2} = \frac{\sqrt{2n}}{2}$. Puis $S_{2n+1} = S_{2n} - \sqrt{2n+1} \sim -\frac{\sqrt{2n+1}}{2}$. Dans les deux cas, le quotient tend vers **1/2**.`),
    Q(9, 3, 'Série à signes par paquets', 'Grouper les termes d\'une série',
      r`On note $\lfloor x\rfloor$ la partie entière de $x$. Quelle est la nature de $\displaystyle\sum_{n \geq 1}\frac{(-1)^{\lfloor\sqrt n\rfloor}}{n}$ ?`,
      [r`Elle converge, mais pas absolument`, r`Elle converge absolument`, r`Elle diverge : ses paquets ne tendent pas vers $0$`, r`Elle diverge vers $-\infty$`], 0,
      r`Le signe est constant pour $n$ compris entre deux carrés consécutifs.`,
      r`Posez $A_m = \sum_{k=0}^{2m}\frac{1}{m^2 + k}$ et encadrez $A_m$ : la suite $(A_m)$ est-elle décroissante ?`,
      r`Pour $m^2 \leq n < (m+1)^2$, le signe est $(-1)^m$. On écrit $A_m = \sum_{k=0}^{m-1}\frac{1}{m^2+k} + \sum_{k=m}^{2m}\frac{1}{m^2+k}$ : la première somme est entre $\frac{m}{m^2+m} = \frac{1}{m+1}$ et $\frac1m$, la seconde aussi, car ses $m+1$ termes sont compris entre $\frac{1}{m^2+2m+1}$ et $\frac{1}{m^2+m}$. Donc $\frac{2}{m+1} \leq A_m \leq \frac2m$ : $(A_m)$ décroît vers $0$ et $\sum(-1)^mA_m$ converge. Dans chaque paquet les signes sont constants, donc les sommes partielles sont encadrées par celles des paquets : la série converge. Elle ne converge pas absolument, car $\sum\frac1n$ diverge.`),
    Q(10, 4, 'Ordre d\'une méthode itérative', 'Mesurer une vitesse de convergence',
      r`Soit $a > 0$, $x_0 > 0$ et $x_{n+1} = \dfrac{x_n(x_n^2 + 3a)}{3x_n^2 + a}$. On suppose $x_0 \neq \sqrt a$. Comment $(x_n)$ converge-t-elle vers $\sqrt a$ ?`,
      [r`Avec un ordre égal à $3$`, r`Avec un ordre égal à $2$`, r`Géométriquement, de raison $\frac13$`, r`Géométriquement, de raison $\frac1a$`], 0,
      r`Calculez $x_{n+1} - \sqrt a$ et réduisez au même dénominateur.`,
      r`Reconnaissez le développement de $(x_n - \sqrt a)^3$ au numérateur.`,
      r`$x_{n+1} - \sqrt a = \dfrac{x_n^3 - 3\sqrt a\,x_n^2 + 3ax_n - a\sqrt a}{3x_n^2 + a} = \dfrac{(x_n - \sqrt a)^3}{3x_n^2 + a}$. De même $x_{n+1} + \sqrt a = \frac{(x_n + \sqrt a)^3}{3x_n^2 + a}$, donc $\frac{x_n - \sqrt a}{x_n + \sqrt a} = \Big(\frac{x_0 - \sqrt a}{x_0 + \sqrt a}\Big)^{3^n} \to 0$ : la suite converge vers $\sqrt a$ et $|x_{n+1} - \sqrt a| \sim \frac{1}{4a}|x_n - \sqrt a|^3$. L'ordre est $3$.`),
    X(11, 4, 'Terme logarithmique d\'une suite divergente', 'Obtenir un développement asymptotique',
      r`Soit $u_0 > 0$ et $u_{n+1} = u_n + \dfrac{1}{u_n}$. Déterminez $\displaystyle\lim_{n \to +\infty}\frac{u_n^2 - 2n}{\ln n}$.`, '1/2',
      r`Élevez la relation de récurrence au carré.`,
      r`$u_{n+1}^2 - u_n^2 = 2 + \frac{1}{u_n^2}$ : trouvez d'abord un équivalent de $u_n^2$.`,
      r`La suite est croissante ; une limite finie $\ell$ vérifierait $\frac1\ell = 0$ : elle tend vers $+\infty$. Alors $u_{n+1}^2 - u_n^2 = 2 + \frac{1}{u_n^2} \to 2$, donc $u_n^2 \sim 2n$. On réinjecte : $u_{n+1}^2 - u_n^2 - 2 = \frac{1}{u_n^2} \sim \frac{1}{2n}$, et la sommation des équivalents (cas divergent) donne $u_n^2 - 2n \sim \frac12\ln n$. La limite est **1/2**.`),
    X(12, 4, 'Changer l\'ordre des termes', 'Étudier une série semi-convergente',
      r`On réordonne la série harmonique alternée en prenant alternativement deux termes positifs et un terme négatif : $1 + \frac13 - \frac12 + \frac15 + \frac17 - \frac14 + \cdots$ La somme obtenue est de la forme $c\ln 2$. Donnez $c$.`, '3/2',
      r`Exprimez la somme des $3N$ premiers termes avec les nombres $H_n = \sum_{k=1}^n\frac1k$.`,
      r`La somme des inverses des $2N$ premiers nombres impairs vaut $H_{4N} - \frac12H_{2N}$.`,
      r`La somme des $3N$ premiers termes est $\big(H_{4N} - \frac12H_{2N}\big) - \frac12H_N$. Avec $H_n = \ln n + \gamma + o(1)$, elle tend vers $\ln 4 - \frac12\ln 2 = \frac32\ln 2$ (les termes en $\ln N$ et $\gamma$ se compensent). Le terme général tend vers $0$ et les paquets ont trois termes : la série réordonnée converge vers cette valeur. Donc $c =$ **3/2**.`),
    Q(13, 2, 'Reconnaître un ensemble dénombrable', 'Utiliser la dénombrabilité',
      r`Lequel de ces ensembles est dénombrable ?`,
      [r`L'ensemble des parties **finies** de $\mathbb{N}$`, r`L'ensemble de toutes les parties de $\mathbb{N}$`, r`L'ensemble des nombres irrationnels de $[0 ; 1]$`, r`L'ensemble des suites à valeurs dans $\{0 ; 1\}$`], 0,
      r`Cherchez à écrire l'ensemble comme réunion dénombrable d'ensembles finis.`,
      r`Combien y a-t-il de parties de $\{0, \dots, n\}$ ? Que donne leur réunion quand $n$ varie ?`,
      r`L'ensemble des parties finies de $\mathbb{N}$ est la réunion, pour $n \in \mathbb{N}$, des ensembles **finis** de parties de $\{0, \dots, n\}$ : il est dénombrable. Une partie quelconque de $\mathbb{N}$ correspond à une suite de $0$ et de $1$ (sa fonction indicatrice), et l'ensemble de ces suites n'est pas dénombrable, par l'argument diagonal. Enfin, si les irrationnels de $[0 ; 1]$ formaient un ensemble dénombrable, $[0 ; 1]$ serait dénombrable, comme réunion avec les rationnels de $[0 ; 1]$.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-10-ds-01', title: 'Vrai ou faux justifié : suites et séries', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $\sum u_n$ est une série convergente à termes positifs, alors $u_n = o\big(\frac1n\big)$.
2. Si les suites $(u_{2n})$, $(u_{2n+1})$ et $(u_{3n})$ convergent, alors $(u_n)$ converge.
3. Toute suite réelle a une sous-suite monotone.
4. Si $\sum u_n$ et $\sum v_n$ convergent, alors $\sum u_nv_n$ converge.
5. Si $u_n > 0$ et $\frac{u_{n+1}}{u_n} \to \ell > 0$, alors $\sqrt[n]{u_n} \to \ell$. La réciproque est vraie.`,
      solution: r`**1. Faux.** Posons, pour $n \geq 1$, $u_n = \frac1n$ si $n$ est un carré parfait et $u_n = 0$ sinon. Les sommes partielles sont majorées par $\sum_{m \geq 1}\frac{1}{m^2}$, donc la série converge. Mais $nu_n = 1$ pour une infinité d'indices. (L'affirmation est vraie si $(u_n)$ est décroissante.)

**2. Vrai.** Soit $a, b, c$ les limites respectives. La suite $(u_{6n})$ est extraite de $(u_{2n})$ et de $(u_{3n})$, donc $a = c$. La suite $(u_{6n+3})$ est extraite de $(u_{2n+1})$ et de $(u_{3n})$, donc $b = c$. Ainsi $a = b$, et les suites des termes de rang pair et de rang impair ont la même limite : $(u_n)$ converge.

**3. Vrai.** Disons que $n$ est un *sommet* si $u_n > u_m$ pour tout $m > n$. S'il y a une infinité de sommets $n_1 < n_2 < \cdots$, la suite $(u_{n_k})$ est strictement décroissante. Sinon, il existe un rang $n_1$ après lequel il n'y a aucun sommet, $n_1$ compris. Comme $n_1$ n'est pas un sommet, il existe $n_2 > n_1$ tel que $u_{n_2} \geq u_{n_1}$ ; $n_2$ n'est pas un sommet, et on continue par récurrence : la suite $(u_{n_k})$ est croissante.

**4. Faux.** Avec $u_n = v_n = \frac{(-1)^n}{\sqrt n}$ pour $n \geq 1$, les deux séries convergent (critère des séries alternées), mais $u_nv_n = \frac1n$. (L'affirmation est vraie si l'une des séries converge absolument, car l'autre a un terme général borné.)

**5. Le sens direct est vrai, la réciproque est fausse.** Posons $v_n = \ln u_n$. Alors $v_{n+1} - v_n \to \ln\ell$ et le théorème de Cesàro donne $\frac{v_n}{n} \to \ln\ell$, c'est-à-dire $\sqrt[n]{u_n} \to \ell$. Réciproquement, avec $u_n = 2 + (-1)^n$, on a $1 \leq \sqrt[n]{u_n} \leq \sqrt[n]3$, donc $\sqrt[n]{u_n} \to 1$, mais $\frac{u_{n+1}}{u_n}$ vaut alternativement $\frac13$ et $3$. L'affirmation complète est donc fausse.`
    },
    {
      id: 'agreg-10-ds-02', title: 'Constante d\'Euler : développement et accélération', difficulty: 3, points: 9,
      statement: r`Pour $n \geq 1$, on pose $H_n = \displaystyle\sum_{k=1}^n\frac1k$ et $x_n = H_n - \ln n$.

1. Montrer que $(x_n)$ est décroissante et converge vers un réel $\gamma \in [0 ; 1]$.
2. En étudiant la série de terme général $x_{k+1} - x_k$, montrer que $x_n = \gamma + \dfrac{1}{2n} - \dfrac{1}{12n^2} + O\Big(\dfrac{1}{n^3}\Big)$. On pourra comparer $x_{k+1} - x_k$ aux accroissements des suites $\big(\frac1k\big)$ et $\big(\frac{1}{k^2}\big)$.
3. On pose $y_n = 2x_{2n} - x_n$. Montrer que $y_n - \gamma \sim \dfrac{1}{24n^2}$.
4. Proposer une combinaison $z_n$ de $y_n$ et $y_{2n}$ telle que $z_n - \gamma = O\Big(\dfrac{1}{n^3}\Big)$. Quels termes de la suite $(H_n)$ faut-il calculer pour obtenir $z_4$ ?
5. On pose $w_n = H_n - \ln\big(n + \frac12\big)$. Comparer la vitesse de convergence de $(w_n)$ à celle de $(x_n)$ et de $(y_n)$.
6. Application. Montrer que $\displaystyle\sum_{k=1}^{2n}\frac{(-1)^{k-1}}{k} = H_{2n} - H_n$, puis que cette somme vaut $\ln 2 - \dfrac{1}{4n} + \dfrac{1}{16n^2} + O\Big(\dfrac{1}{n^3}\Big)$.`,
      solution: r`**1.** $x_{n+1} - x_n = \frac{1}{n+1} - \ln\big(1 + \frac1n\big) = \frac{1}{n+1} - \int_n^{n+1}\frac{dt}{t} \leq 0$, car $\frac1t \geq \frac{1}{n+1}$ sur $[n ; n+1]$. La suite décroît. De plus $\ln n = \int_1^n\frac{dt}{t} \leq \sum_{k=1}^{n-1}\frac1k \leq H_n$, donc $x_n \geq 0$. La suite converge vers $\gamma \in [0 ; x_1] = [0 ; 1]$.

**2.** Quand $k \to +\infty$,
$$x_{k+1} - x_k = \frac1k\cdot\frac{1}{1 + \frac1k} - \ln\Big(1 + \frac1k\Big) = \Big(\frac1k - \frac{1}{k^2} + \frac{1}{k^3}\Big) - \Big(\frac1k - \frac{1}{2k^2} + \frac{1}{3k^3}\Big) + O\Big(\frac{1}{k^4}\Big) = -\frac{1}{2k^2} + \frac{2}{3k^3} + O\Big(\frac{1}{k^4}\Big).$$
Par ailleurs $\frac1{k+1} - \frac1k = -\frac{1}{k^2} + \frac{1}{k^3} + O\big(\frac{1}{k^4}\big)$ et $\frac{1}{(k+1)^2} - \frac{1}{k^2} = -\frac{2}{k^3} + O\big(\frac{1}{k^4}\big)$. On cherche $\alpha, \beta$ tels que $\alpha\big(-\frac{1}{k^2} + \frac{1}{k^3}\big) + \beta\big(-\frac{2}{k^3}\big) = -\frac{1}{2k^2} + \frac{2}{3k^3}$ : $\alpha = \frac12$, puis $\frac12 - 2\beta = \frac23$, donc $\beta = -\frac{1}{12}$.
La suite $t_k = x_k - \frac{1}{2k} + \frac{1}{12k^2}$ vérifie donc $t_{k+1} - t_k = O\big(\frac{1}{k^4}\big)$, et $t_k \to \gamma$. En sommant, $\gamma - t_n = \sum_{k \geq n}(t_{k+1} - t_k) = O\big(\frac{1}{n^3}\big)$, d'où le résultat.

**3.** $y_n = 2\Big(\gamma + \frac{1}{4n} - \frac{1}{48n^2}\Big) - \Big(\gamma + \frac{1}{2n} - \frac{1}{12n^2}\Big) + O\Big(\frac{1}{n^3}\Big) = \gamma + \Big(\frac{1}{12} - \frac{1}{24}\Big)\frac{1}{n^2} + O\Big(\frac{1}{n^3}\Big) = \gamma + \frac{1}{24n^2} + O\Big(\frac{1}{n^3}\Big)$.

**4.** L'erreur principale de $y_{2n}$ est le quart de celle de $y_n$. On prend $z_n = \dfrac{4y_{2n} - y_n}{3}$ : $z_n - \gamma = \frac13\Big(\frac{4}{96n^2} - \frac{1}{24n^2}\Big) + O\big(\frac{1}{n^3}\big) = O\big(\frac{1}{n^3}\big)$.
Pour $z_4$, il faut $y_4$ et $y_8$, donc $x_4$, $x_8$ et $x_{16}$ : il suffit de calculer $H_{16}$ en conservant $H_4$ et $H_8$. On obtient $z_4 \approx 0{,}577223$, alors que $\gamma \approx 0{,}577216$ et $x_{16} \approx 0{,}608140$.

**5.** $\ln\big(n + \frac12\big) = \ln n + \ln\big(1 + \frac{1}{2n}\big) = \ln n + \frac{1}{2n} - \frac{1}{8n^2} + O\big(\frac{1}{n^3}\big)$. Donc $w_n = x_n - \frac{1}{2n} + \frac{1}{8n^2} + O\big(\frac{1}{n^3}\big) = \gamma + \big(\frac18 - \frac{1}{12}\big)\frac{1}{n^2} + O\big(\frac{1}{n^3}\big) = \gamma + \frac{1}{24n^2} + O\big(\frac{1}{n^3}\big)$.
L'erreur est d'ordre $\frac{1}{n^2}$, bien meilleure que celle de $(x_n)$, et équivalente à celle de $(y_n)$, avec deux fois moins de termes à sommer.

**6.** $\displaystyle\sum_{k=1}^{2n}\frac{(-1)^{k-1}}{k} = \sum_{k=1}^{2n}\frac1k - 2\sum_{j=1}^n\frac{1}{2j} = H_{2n} - H_n$. Avec la question 2,
$$H_{2n} - H_n = \ln 2 + \Big(\frac{1}{4n} - \frac{1}{2n}\Big) + \Big(-\frac{1}{48} + \frac{1}{12}\Big)\frac{1}{n^2} + O\Big(\frac{1}{n^3}\Big) = \ln 2 - \frac{1}{4n} + \frac{1}{16n^2} + O\Big(\frac{1}{n^3}\Big).$$`
    },
    {
      id: 'agreg-10-ds-03', title: 'Réarrangements de séries', difficulty: 4, points: 10,
      statement: r`Un **réarrangement** d'une série $\sum_{n \geq 1} u_n$ est une série $\sum_{n \geq 1} u_{\sigma(n)}$, où $\sigma$ est une bijection de $\mathbb{N}^*$ sur lui-même.

**Partie A : un exemple**
On admet que $H_n = \sum_{k=1}^n\frac1k = \ln n + \gamma + o(1)$. Soit $p, q \geq 1$ deux entiers. On réordonne la série $\sum_{n \geq 1}\frac{(-1)^{n-1}}{n}$ en prenant alternativement $p$ termes positifs et $q$ termes négatifs, dans leur ordre naturel.
1. Exprimer la somme des $N(p + q)$ premiers termes à l'aide de $H_{2pN}$, $H_{pN}$ et $H_{qN}$.
2. En déduire que la série réordonnée converge vers $\ln 2 + \frac12\ln\frac pq$.
3. Trouver un réarrangement de somme nulle.

**Partie B : séries absolument convergentes**
4. Soit $\sum u_n$ une série absolument convergente de réels ou de complexes, et $\sigma$ une bijection de $\mathbb{N}^*$. Montrer que $\sum u_{\sigma(n)}$ converge et a la même somme.

**Partie C : théorème de Riemann**
Soit $\sum u_n$ une série réelle semi-convergente.
5. Montrer qu'il y a une infinité de termes positifs ou nuls et une infinité de termes strictement négatifs, et que la série des termes positifs ou nuls ainsi que celle des termes strictement négatifs divergent.
6. Soit $\ell \in \mathbb{R}$. Décrire un réarrangement de $\sum u_n$ qui converge vers $\ell$, et le démontrer.
7. Montrer qu'il existe un réarrangement dont les sommes partielles tendent vers $+\infty$.
8. Déduire des parties précédentes une caractérisation des séries réelles dont tous les réarrangements convergent.`,
      solution: r`**1.** Après $N$ paquets, on a pris les $pN$ premiers termes positifs, $\frac{1}{2k-1}$ pour $1 \leq k \leq pN$, et les $qN$ premiers termes négatifs, $-\frac{1}{2k}$ pour $1 \leq k \leq qN$. Or $\sum_{k=1}^m\frac{1}{2k-1} = H_{2m} - \frac12H_m$. Donc
$$S_{N(p+q)} = H_{2pN} - \frac12H_{pN} - \frac12H_{qN}.$$

**2.** En remplaçant, les termes en $\gamma$ se compensent, ainsi que les termes en $\ln N$ :
$$S_{N(p+q)} = \ln(2pN) - \frac12\ln(pN) - \frac12\ln(qN) + o(1) = \ln 2 + \frac12\ln\frac pq + o(1).$$
Pour $n$ quelconque, soit $N$ le quotient de $n$ par $p + q$. La différence $S_n - S_{N(p+q)}$ comporte moins de $p + q$ termes, qui tendent vers $0$ quand $n \to +\infty$ : la suite $(S_n)$ a la même limite.

**3.** On veut $\ln 2 + \frac12\ln\frac pq = 0$, soit $\frac pq = \frac14$ : un terme positif suivi de quatre termes négatifs.

**4.** Soit $S = \sum_{n \geq 1} u_n$ et $\varepsilon > 0$. Il existe $N$ tel que $\sum_{n > N}|u_n| \leq \varepsilon$. Soit $M = \max\{\sigma^{-1}(1), \dots, \sigma^{-1}(N)\}$. Pour $m \geq M$, l'ensemble $\{\sigma(1), \dots, \sigma(m)\}$ contient $\{1, \dots, N\}$. Donc $\sum_{n=1}^m u_{\sigma(n)} - \sum_{n=1}^N u_n$ est une somme de termes $u_k$ d'indices distincts strictement supérieurs à $N$ : son module est au plus $\varepsilon$. Comme $\big|S - \sum_{n=1}^N u_n\big| \leq \varepsilon$, on obtient $\big|\sum_{n=1}^m u_{\sigma(n)} - S\big| \leq 2\varepsilon$ pour tout $m \geq M$.

**5.** Posons $u_n^+ = \max(u_n, 0)$ et $u_n^- = \max(-u_n, 0)$, de sorte que $u_n = u_n^+ - u_n^-$ et $|u_n| = u_n^+ + u_n^-$. Si l'une des séries $\sum u_n^+$, $\sum u_n^-$ convergeait, l'autre convergerait aussi, puisque $\sum u_n$ converge ; alors $\sum|u_n|$ convergerait, ce qui est exclu. Les deux séries divergent donc. En particulier, il y a une infinité de termes strictement positifs et une infinité de termes strictement négatifs, et les deux séries extraites divergent, vers $+\infty$ et $-\infty$ respectivement.

**6.** Notons $(a_k)_{k \geq 1}$ la suite des termes positifs ou nuls et $(b_k)_{k \geq 1}$ celle des termes strictement négatifs, dans leur ordre d'apparition.
*Construction.* On part de la somme vide, égale à $0$. À chaque étape, si la somme partielle courante est inférieure ou égale à $\ell$, on ajoute le premier terme non utilisé de $(a_k)$ ; sinon, on ajoute le premier terme non utilisé de $(b_k)$.
*C'est un réarrangement.* Chaque terme est utilisé au plus une fois. Si l'on n'utilisait qu'un nombre fini de termes $b_k$, on n'ajouterait à partir d'un certain rang que des termes $a_k$, tout en gardant des sommes au plus égales à $\ell$ : c'est impossible, car $\sum a_k$ diverge vers $+\infty$. De même, on utilise une infinité de termes $a_k$. Comme on les prend dans l'ordre, tous les termes sont utilisés.
*Convergence.* Soit $\varepsilon > 0$. Comme $u_n \to 0$, il existe un rang $m_0$ après lequel tous les termes ajoutés ont une valeur absolue inférieure à $\varepsilon$. Soit $S_m$ les sommes partielles. Il existe $m_1 \geq m_0$ tel que $S_{m_1} \leq \ell < S_{m_1 + 1}$, puisque les sommes franchissent $\ell$ une infinité de fois. Alors $|S_{m_1} - \ell| < \varepsilon$. Montrons par récurrence que $|S_m - \ell| < \varepsilon$ pour $m \geq m_1$. Si $\ell - \varepsilon < S_m \leq \ell$, on ajoute un terme de $[0 ; \varepsilon[$, donc $S_{m+1} \in {]\ell - \varepsilon ; \ell + \varepsilon[}$. Si $\ell < S_m < \ell + \varepsilon$, on ajoute un terme de $]-\varepsilon ; 0[$, et la conclusion est la même. Donc $S_m \to \ell$.

**7.** Comme $\sum a_k$ diverge vers $+\infty$, on peut ajouter des termes $a_k$ jusqu'à ce que la somme partielle dépasse $1$, puis un terme $b_1$, puis des termes $a_k$ jusqu'à ce que la somme dépasse $2$, puis $b_2$, et ainsi de suite, en ajoutant au moins un terme $a_k$ à chaque étape. Tous les termes sont utilisés. Soit $M$ un majorant des $|b_k|$ (la suite $(u_n)$ tend vers $0$, donc est bornée). Après l'étape $j$, les sommes partielles restent supérieures à $j - M$ : elles tendent vers $+\infty$.

**8.** Une série réelle dont tous les réarrangements convergent est elle-même convergente (prendre $\sigma = \mathrm{id}$). Si elle n'était pas absolument convergente, elle serait semi-convergente et la question 7 donnerait un réarrangement divergent. Avec la question 4, on conclut : **tous les réarrangements d'une série réelle convergent si et seulement si elle converge absolument**. Ils ont alors tous la même somme. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`Cette série converge absolument, car $\sum\frac{1}{n^2}$ converge : elle n'est donc pas semi-convergente.`,
      r`Le terme général de cette série tend-il vers $0$ ?`,
      r`Le critère des séries alternées ne s'applique pas : la valeur absolue du terme général n'est pas décroissante. Un développement limité fait apparaître $-\frac1n$.`
    ],
    9: [
      r`La valeur absolue du terme général est $\frac1n$ : que dire de $\sum\frac1n$ ?`,
      r`Pour $m^2 \leq n < (m + 1)^2$, le paquet contient $2m + 1$ termes, chacun au plus égal à $\frac{1}{m^2}$ en valeur absolue : vers quoi tend sa somme ?`,
      r`Les paquets successifs sont de signes contraires : comparez les tailles de deux paquets consécutifs avant de conclure à une limite infinie.`
    ],
    10: [
      r`C'est l'ordre de la méthode de Héron. Ici, factorisez $x_{n+1} - \sqrt a$ : quelle puissance de $x_n - \sqrt a$ apparaît ?`,
      r`Une telle convergence demande que $\frac{x_{n+1} - \sqrt a}{x_n - \sqrt a}$ tende vers $\frac13$. Calculez la limite de ce quotient.`,
      r`Si $a < 1$, cette raison dépasserait $1$ et la suite ne convergerait pas. Calculez plutôt la limite de $\frac{x_{n+1} - \sqrt a}{x_n - \sqrt a}$.`
    ],
    13: [
      r`D'après l'argument de Cantor, il n'existe pas de surjection de $\mathbb{N}$ sur l'ensemble de toutes ses parties.`,
      r`Avec les rationnels, qui sont dénombrables, ces nombres forment $[0 ; 1]$ tout entier. Si les irrationnels étaient dénombrables, que dirait-on de $[0 ; 1]$ ?`,
      r`Prenez une liste de telles suites et changez le $n$-ième terme de la $n$-ième : la suite obtenue est-elle dans la liste ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
