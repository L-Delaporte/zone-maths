/**
 * Cours L1-TAY : formules de Taylor, développements limités, applications. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-TAY'] = {
    title: r`L1-TAY : Formules de Taylor, développements limités et étude locale`,
    domain: 'Analyse Réelle',
    intro: r`Comment une calculatrice trouve-t-elle $\sin(0{,}1)$ ? Elle ne sait faire que des additions et des multiplications. L'idée est de remplacer le sinus par un **polynôme** qui lui ressemble beaucoup près de $0$.

**La question du chapitre :** quel est le meilleur polynôme pour imiter une fonction près d'un point, et quelle erreur fait-on ? La réponse tient dans les formules de Taylor. Elles donnent aussi un outil très puissant pour calculer des limites et placer une courbe par rapport à sa tangente.`,
    prerequis: [
      { id: 'L1-CNT', pour: 'dérivées successives, théorèmes de Rolle et des accroissements finis' },
      { id: 'L1-SUI', pour: 'notations o et équivalents' },
      { pour: 'intégrale d\'une fonction continue et intégration par parties (terminale), reprises au chapitre L1-INT' }
    ],
    objectives: [
      r`Utiliser les accroissements finis et le théorème de la limite de la dérivée.`,
      r`Écrire et démontrer les formules de Taylor.`,
      r`Majorer l'erreur commise quand on remplace une fonction par un polynôme.`,
      r`Connaître les développements limités usuels et savoir les combiner.`,
      r`Calculer une limite ou un équivalent avec un développement limité.`,
      r`Placer une courbe par rapport à sa tangente ou à son asymptote.`
    ],
    keyPoints: [
      {
        title: r`1. Point de départ : les accroissements finis`,
        content: r`Deux théorèmes du chapitre L1-CNT servent de base. On suppose $a < b$, $f$ continue sur $[a ; b]$ et dérivable sur $]a ; b[$.

:::theoreme Rappels
• **Rolle** : si $f(a) = f(b)$, il existe $c \in\ ]a ; b[$ tel que $f'(c) = 0$.
• **Accroissements finis (TAF)** : il existe $c \in\ ]a ; b[$ tel que $f(b) = f(a) + f'(c)(b - a)$.
• **Inégalité** : si $|f'| \le M$, alors $|f(b) - f(a)| \le M|b - a|$.
:::

Le TAF dit que $f(b)$ est proche de $f(a)$, et mesure l'écart avec $f'$. Les formules de Taylor vont faire la même chose, plus précisément, avec $f''$, $f'''$, etc.

:::exemple
Pour $x, y \ge 1$, $|\ln x - \ln y| \le |x - y|$, car $\frac{1}{t} \le 1$ quand $t \ge 1$.
:::

:::theoreme Limite de la dérivée
Soit $f$ **continue** sur un intervalle $I$, dérivable sur $I \setminus \{a\}$. Si $f'(x) \to \ell$ (réel) quand $x \to a$, $x \neq a$, alors $f$ est dérivable en $a$ et $f'(a) = \ell$.
:::

:::demonstration
1. Soit $x \in I$, $x \neq a$. D'après le TAF, il existe $c_x$ entre $a$ et $x$ tel que $\dfrac{f(x) - f(a)}{x - a} = f'(c_x)$.
2. Quand $x \to a$, $c_x \to a$ avec $c_x \neq a$. Donc $f'(c_x) \to \ell$.
3. Le taux d'accroissement tend vers $\ell$ : $f$ est dérivable en $a$ et $f'(a) = \ell$.
:::

:::exemple
$f(x) = e^{-1/x}$ pour $x > 0$ et $f(x) = 0$ pour $x \le 0$. $f$ est continue en $0$. Pour $x > 0$, $f'(x) = \dfrac{1}{x^2}e^{-1/x} \to 0$ (poser $t = \frac{1}{x}$). Pour $x < 0$, $f'(x) = 0$. Donc $f$ est dérivable en $0$ et $f'(0) = 0$.
:::

:::attention
Si $f'$ n'a pas de limite en $a$, on ne peut pas conclure : $f$ peut quand même être dérivable en $a$, comme $x^2\sin\frac{1}{x}$ en $0$.
:::`
      },
      {
        title: r`2. Imiter une fonction par un polynôme`,
        content: r`:::idee
La tangente a la même valeur et la même pente que la courbe. On fait mieux avec un polynôme qui a aussi la même dérivée seconde, la même dérivée troisième, etc.
:::

:::definition Polynôme de Taylor
Si $f$ est $n$ fois dérivable en $a$, son **polynôme de Taylor** d'ordre $n$ en $a$ est
$$P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k.$$
C'est le seul polynôme de degré au plus $n$ qui a les mêmes dérivées que $f$ en $a$, de l'ordre $0$ à l'ordre $n$.
:::

:::exemple Le sinus en $0$
Les dérivées de $\sin$ en $0$ valent $0, 1, 0, -1, 0, 1, \dots$ Donc
$$P_1(x) = x, \qquad P_3(x) = x - \frac{x^3}{6}, \qquad P_5(x) = x - \frac{x^3}{6} + \frac{x^5}{120}.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de sinus et de ses polynômes de Taylor en 0 d’ordres 1, 3 et 5. Plus l’ordre est grand, plus le polynôme reste longtemps près de la courbe." xmlns="http://www.w3.org/2000/svg"><defs><marker id="taya-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="8" y1="125" x2="432" y2="125" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#taya-m)"/><line x1="220" y1="244" x2="220" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#taya-m)"/><line x1="364.8" y1="121" x2="364.8" y2="129" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="75.2" y1="121" x2="75.2" y2="129" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="216" y1="79.2" x2="224" y2="79.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="216" y1="170.8" x2="224" y2="170.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="109.4" y1="234.8" x2="330.6" y2="15.2" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><path d="M70.7,13.8 L75.7,34 L80.6,52.5 L85.6,69.3 L90.6,84.6 L95.6,98.4 L100.5,110.8 L105.5,121.8 L110.5,131.4 L115.5,139.8 L120.5,147 L125.4,153 L130.4,157.9 L135.4,161.8 L140.4,164.7 L145.3,166.7 L150.3,167.8 L155.3,168.1 L160.3,167.7 L165.2,166.6 L170.2,164.8 L175.2,162.5 L180.2,159.6 L185.2,156.3 L190.1,152.6 L195.1,148.5 L200.1,144.2 L205.1,139.6 L210,134.8 L215,129.9 L220,125 L225,120.1 L230,115.2 L234.9,110.4 L239.9,105.8 L244.9,101.5 L249.9,97.4 L254.8,93.7 L259.8,90.4 L264.8,87.5 L269.8,85.2 L274.8,83.4 L279.7,82.3 L284.7,81.9 L289.7,82.2 L294.7,83.3 L299.6,85.3 L304.6,88.2 L309.6,92.1 L314.6,97 L319.5,103 L324.5,110.2 L329.5,118.6 L334.5,128.2 L339.5,139.2 L344.4,151.6 L349.4,165.4 L354.4,180.7 L359.4,197.5 L364.3,216 L369.3,236.2" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><path d="M29.7,235 L36,209.2 L42.4,189.1 L48.7,174 L55,163.1 L61.4,155.7 L67.7,151.3 L74.1,149.2 L80.4,148.9 L86.8,150 L93.1,152.1 L99.5,154.9 L105.8,158 L112.1,161.1 L118.5,164.1 L124.8,166.7 L131.2,168.7 L137.5,170.2 L143.9,170.9 L150.2,170.9 L156.6,170 L162.9,168.3 L169.2,165.8 L175.6,162.6 L181.9,158.7 L188.3,154.1 L194.6,148.9 L201,143.4 L207.3,137.4 L213.7,131.3 L220,125 L226.3,118.7 L232.7,112.6 L239,106.6 L245.4,101.1 L251.7,95.9 L258.1,91.3 L264.4,87.4 L270.8,84.2 L277.1,81.7 L283.4,80 L289.8,79.1 L296.1,79.1 L302.5,79.8 L308.8,81.3 L315.2,83.3 L321.5,85.9 L327.9,88.9 L334.2,92 L340.5,95.1 L346.9,97.9 L353.2,100 L359.6,101.1 L365.9,100.8 L372.3,98.7 L378.6,94.3 L385,86.9 L391.3,76 L397.6,60.9 L404,40.8 L410.3,15" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><path d="M17.2,81.4 L24,84 L30.7,87.4 L37.5,91.6 L44.3,96.5 L51,102.1 L57.8,108.1 L64.5,114.5 L71.3,121.1 L78.1,127.8 L84.8,134.5 L91.6,140.9 L98.3,147 L105.1,152.6 L111.8,157.7 L118.6,162 L125.4,165.5 L132.1,168.2 L138.9,170 L145.6,170.7 L152.4,170.5 L159.2,169.3 L165.9,167.2 L172.7,164.2 L179.4,160.3 L186.2,155.6 L193,150.3 L199.7,144.5 L206.5,138.2 L213.2,131.7 L220,125 L226.8,118.3 L233.5,111.8 L240.3,105.5 L247,99.7 L253.8,94.4 L260.6,89.7 L267.3,85.8 L274.1,82.8 L280.8,80.7 L287.6,79.5 L294.4,79.3 L301.1,80 L307.9,81.8 L314.6,84.5 L321.4,88 L328.2,92.3 L334.9,97.4 L341.7,103 L348.4,109.1 L355.2,115.5 L361.9,122.2 L368.7,128.9 L375.5,135.5 L382.2,141.9 L389,147.9 L395.7,153.5 L402.5,158.4 L409.3,162.6 L416,166 L422.8,168.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.8"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="364.8" y="143" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">π</text><text x="75.2" y="143" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">−π</text><text x="212" y="84.2" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="212" y="175.8" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="336.6" y="23.2" fill="var(--fig-orange, #b45309)">P₁</text><text x="361.3" y="234.8" fill="var(--fig-vert, #047857)" text-anchor="end">P₃</text><text x="402.3" y="23" fill="var(--fig-rouge, #dc2626)" text-anchor="end">P₅</text><text x="418.2" y="152.9" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">sin</text></g></svg>

Plus l'ordre est grand, plus la courbe du polynôme reste longtemps près de celle de la fonction. La formule suivante le dit précisément, tout près de $a$.

:::theoreme Formule de Taylor-Young
Si $f$ est $n$ fois dérivable en $a$ ($n \ge 1$), alors, quand $x \to a$ :
$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k + o\big((x - a)^n\big).$$
:::

Le terme $o\big((x - a)^n\big)$ est l'erreur : elle est négligeable devant $(x - a)^n$.

:::demonstration par récurrence sur $n$
1. **$n = 1$.** C'est la définition de la dérivée.
2. **On passe de $n - 1$ à $n$.** On pose $h = f - P_n$. Il faut montrer que $h(x) = o\big((x - a)^n\big)$.
3. $h'$ est l'erreur commise pour $f'$ à l'ordre $n - 1$. Par hypothèse de récurrence, $h'(x) = o\big((x - a)^{n-1}\big)$.
4. Soit $\varepsilon > 0$. Pour $x$ assez proche de $a$, $|h'(t)| \le \varepsilon|t - a|^{n-1} \le \varepsilon|x - a|^{n-1}$ pour tout $t$ entre $a$ et $x$.
5. Comme $h(a) = 0$, l'inégalité des accroissements finis donne $|h(x)| \le \varepsilon|x - a|^n$. C'est ce qu'il fallait.
:::

:::attention
Taylor-Young ne parle que de ce qui se passe **près de** $a$. Elle ne donne aucune majoration de l'erreur pour un $x$ fixé, par exemple $x = 0{,}1$.
:::`
      },
      {
        title: r`3. L'erreur exacte : le reste intégral`,
        content: r`:::theoreme Formule de Taylor avec reste intégral
Si $f$ est de classe $C^{n+1}$ sur un intervalle $I$ et si $a, x \in I$ :
$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k + \int_a^x \frac{(x - t)^n}{n!}f^{(n+1)}(t)\,dt.$$
:::

:::exemple Pour $n = 0$ et $n = 1$
• $f(x) = f(a) + \displaystyle\int_a^x f'(t)\,dt$ : c'est le lien habituel entre intégrale et primitive.
• $f(x) = f(a) + f'(a)(x - a) + \displaystyle\int_a^x (x - t)f''(t)\,dt$.
:::

:::demonstration par récurrence sur $n$
1. **Rang $0$.** C'est la première formule de l'exemple.
2. **Hérédité.** On suppose la formule vraie au rang $n - 1$. Son reste est $R_{n-1} = \displaystyle\int_a^x \frac{(x - t)^{n-1}}{(n-1)!}f^{(n)}(t)\,dt$.
3. On intègre par parties : on primitive $\dfrac{(x - t)^{n-1}}{(n-1)!}$ en $-\dfrac{(x - t)^n}{n!}$, et on dérive $f^{(n)}$.
4. Le terme entre crochets vaut $\left[-\dfrac{(x - t)^n}{n!}f^{(n)}(t)\right]_a^x = \dfrac{f^{(n)}(a)}{n!}(x - a)^n$.
5. Donc $R_{n-1} = \dfrac{f^{(n)}(a)}{n!}(x - a)^n + \displaystyle\int_a^x \frac{(x - t)^n}{n!}f^{(n+1)}(t)\,dt$. C'est la formule au rang $n$.
:::`
      },
      {
        title: r`4. Majorer l'erreur : Taylor-Lagrange`,
        content: r`:::theoreme Inégalité de Taylor-Lagrange
Si $f$ est de classe $C^{n+1}$ et si $|f^{(n+1)}| \le M$ entre $a$ et $x$ :
$$|f(x) - P_n(x)| \le \frac{M|x - a|^{n+1}}{(n + 1)!}.$$
:::

:::demonstration
On majore le reste intégral. Pour $x > a$ : $\left|\displaystyle\int_a^x \frac{(x - t)^n}{n!}f^{(n+1)}(t)\,dt\right| \le M\int_a^x \frac{(x - t)^n}{n!}\,dt = \frac{M(x - a)^{n+1}}{(n + 1)!}$. Le cas $x < a$ se traite de la même façon.
:::

:::exemple Calculer $\sin(0{,}1)$ à la main
On prend $n = 4$ : $P_4(x) = x - \dfrac{x^3}{6}$, car le terme en $x^4$ est nul. Toutes les dérivées de $\sin$ sont majorées par $1$. L'erreur est donc au plus $\dfrac{0{,}1^5}{120} < 10^{-7}$.

$0{,}1 - \dfrac{0{,}001}{6} \approx 0{,}0998333$ : c'est $\sin(0{,}1)$ à $10^{-7}$ près.
:::

:::exemple Une formule pour l'exponentielle
Pour tout réel $x$ fixé, $\left|e^x - \displaystyle\sum_{k=0}^{n} \frac{x^k}{k!}\right| \le \frac{e^{|x|}|x|^{n+1}}{(n + 1)!}$, qui tend vers $0$ quand $n \to +\infty$. Donc
$$e^x = \lim_{n \to +\infty} \sum_{k=0}^{n} \frac{x^k}{k!}, \quad \text{noté } \sum_{k=0}^{+\infty} \frac{x^k}{k!}.$$
:::` + py(r`from math import e

somme, terme = 0, 1
for k in range(11):
    somme = somme + terme
    terme = terme / (k + 1)
print(somme, e - somme)   # erreur d'environ 2.7e-08`) + r`:::theoreme Égalité de Taylor-Lagrange
Si $f$ est $n + 1$ fois dérivable sur $I$ et $x \neq a$, il existe $c$ strictement entre $a$ et $x$ tel que
$$f(x) = P_n(x) + \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1}.$$
Pour $n = 0$, c'est le théorème des accroissements finis.
:::

:::demonstration
1. $x$ est fixé. Pour $t$ entre $a$ et $x$, on pose $g(t) = f(x) - \displaystyle\sum_{k=0}^{n} \frac{f^{(k)}(t)}{k!}(x - t)^k - K\frac{(x - t)^{n+1}}{(n + 1)!}$. On choisit le réel $K$ pour que $g(a) = 0$.
2. On a aussi $g(x) = 0$. D'après Rolle, il existe $c$ strictement entre $a$ et $x$ tel que $g'(c) = 0$.
3. On dérive la somme : les termes se détruisent deux à deux et il reste $g'(t) = \dfrac{(x - t)^n}{n!}\big(K - f^{(n+1)}(t)\big)$.
4. Comme $c \neq x$, on obtient $K = f^{(n+1)}(c)$. L'égalité $g(a) = 0$ est alors la formule cherchée.
:::

**Quelle formule choisir ?**

| But | Formule |
|:---|:---|
| une limite, un équivalent, une position locale | Taylor-Young |
| majorer une erreur, prouver une inégalité | Taylor-Lagrange |
| une valeur exacte du reste | reste intégral |

:::question Pour approcher $\cos(0{,}2)$ à $10^{-4}$ près, $1 - \frac{x^2}{2}$ suffit-il ?
Oui. On prend $n = 3$, car le terme en $x^3$ est nul. L'erreur est au plus $\dfrac{0{,}2^4}{24} \approx 0{,}00007 < 10^{-4}$.
:::`
      },
      {
        title: r`5. Les développements limités à connaître`,
        content: r`:::definition
$f$ a un **développement limité** (DL) à l'ordre $n$ en $0$ s'il existe des réels $a_0, \dots, a_n$ tels que, quand $x \to 0$ :
$$f(x) = a_0 + a_1x + \dots + a_nx^n + o(x^n).$$
Le polynôme s'appelle la **partie régulière** du DL.
:::

:::propriete
• La partie régulière est **unique**.
• Si $f$ est paire, elle n'a que des puissances paires ; si $f$ est impaire, que des puissances impaires.
:::

:::demonstration
1. **Unicité.** Si deux parties régulières étaient différentes, leur différence serait un polynôme $a_px^p + \dots$ avec $a_p \neq 0$ et $p \le n$, et ce serait un $o(x^n)$. En divisant par $x^p$ et en faisant tendre $x$ vers $0$, on obtiendrait $a_p = 0$ : contradiction.
2. **Parité.** Si $f$ est paire, $f(-x) = f(x)$. En remplaçant $x$ par $-x$ dans le DL, on obtient un autre DL de $f$. Par unicité, $a_k = (-1)^ka_k$, donc $a_k = 0$ si $k$ est impair. Le cas impair est identique.
:::

:::propriete DL usuels en $0$

| $f(x)$ | Développement limité |
|:---|:---|
| $e^x$ | $1 + x + \frac{x^2}{2} + \dots + \frac{x^n}{n!} + o(x^n)$ |
| $\cos x$ | $1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^5)$ |
| $\sin x$ | $x - \frac{x^3}{6} + \frac{x^5}{120} + o(x^6)$ |
| $\frac{1}{1 - x}$ | $1 + x + x^2 + \dots + x^n + o(x^n)$ |
| $\ln(1 + x)$ | $x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + o(x^4)$ |
| $(1 + x)^{\alpha}$ | $1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}x^2 + o(x^2)$ |
| $\arctan x$ | $x - \frac{x^3}{3} + \frac{x^5}{5} + o(x^6)$ |
| $\tan x$ | $x + \frac{x^3}{3} + o(x^4)$ |
:::

**Termes généraux** :
• $\cos x$ : $(-1)^p\dfrac{x^{2p}}{(2p)!}$ ;
• $\sin x$ : $(-1)^p\dfrac{x^{2p+1}}{(2p + 1)!}$ ;
• $\arctan x$ : $(-1)^p\dfrac{x^{2p+1}}{2p + 1}$ ;
• $\ln(1 + x)$ : $(-1)^{n-1}\dfrac{x^n}{n}$ ;
• $(1 + x)^{\alpha}$ : $\dfrac{\alpha(\alpha - 1) \cdots (\alpha - n + 1)}{n!}x^n$.

:::exemple Avec $\alpha = \frac{1}{2}$ et $\alpha = -\frac{1}{2}$
$$\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + o(x^2), \qquad \frac{1}{\sqrt{1 + x}} = 1 - \frac{x}{2} + \frac{3x^2}{8} + o(x^2).$$
:::

:::remarque
Avoir un DL à l'ordre $1$ en $0$ équivaut à être dérivable en $0$ (après prolongement par $a_0$). Mais un DL à l'ordre $2$ n'entraîne pas que $f''(0)$ existe.
:::`
      },
      {
        title: r`6. Combiner des développements limités`,
        content: r`En pratique, on ne dérive presque jamais $f$ plusieurs fois : on combine les DL usuels.

:::propriete Somme et produit
On additionne ou on multiplie les parties régulières, puis on **supprime** tous les termes de degré supérieur à $n$.
:::

:::exemple Produit, à l'ordre $3$
$$e^x\cos x = \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6}\right)\left(1 - \frac{x^2}{2}\right) + o(x^3) = 1 + x - \frac{x^3}{3} + o(x^3).$$
Terme en $x^2$ : $\frac{1}{2} - \frac{1}{2} = 0$. Terme en $x^3$ : $\frac{1}{6} - \frac{1}{2} = -\frac{1}{3}$.
:::

:::propriete Composition
Si $u(x) \to 0$ quand $x \to 0$, on remplace la variable par $u(x)$ dans le DL en $0$ de la fonction extérieure, puis on supprime les termes de degré trop grand.
:::

:::exemple Composition, à l'ordre $4$
$\ln(\cos x) = \ln(1 + u)$ avec $u = -\dfrac{x^2}{2} + \dfrac{x^4}{24} + o(x^4) \to 0$. Comme $u^2 = \dfrac{x^4}{4} + o(x^4)$ :
$$\ln(\cos x) = u - \frac{u^2}{2} + o(x^4) = -\frac{x^2}{2} - \frac{x^4}{12} + o(x^4).$$
:::

:::propriete Quotient
On met le terme constant du dénominateur en facteur, puis on utilise $\dfrac{1}{1 - u} = 1 + u + u^2 + \dots$ avec $u \to 0$.
:::

:::exemple Quotient, à l'ordre $4$
$\dfrac{1}{\cos x} = \dfrac{1}{1 - u}$ avec $u = \dfrac{x^2}{2} - \dfrac{x^4}{24} + o(x^4)$. Donc
$$\frac{1}{\cos x} = 1 + u + u^2 + o(x^4) = 1 + \frac{x^2}{2} + \frac{5x^4}{24} + o(x^4).$$
En multipliant par $\sin x$, on retrouve $\tan x = x + \dfrac{x^3}{3} + o(x^4)$.
:::

:::propriete Intégrer un DL
Si $f$ est continue près de $0$ et $f(x) = a_0 + a_1x + \dots + a_nx^n + o(x^n)$, alors toute primitive $F$ vérifie
$$F(x) = F(0) + a_0x + a_1\frac{x^2}{2} + \dots + a_n\frac{x^{n+1}}{n + 1} + o(x^{n+1}).$$
:::

:::exemple
$\dfrac{1}{1 + x^2} = 1 - x^2 + x^4 + o(x^4)$. On intègre, avec $\arctan 0 = 0$ : $\arctan x = x - \dfrac{x^3}{3} + \dfrac{x^5}{5} + o(x^5)$.
:::

:::attention
• **On ne dérive pas un DL** sans précaution. $f(x) = x^3\sin\frac{1}{x}$ vérifie $f(x) = o(x^2)$, mais $f'$ n'a pas de DL à l'ordre $1$ en $0$.
• Pour $e^{\cos x}$, la fonction intérieure tend vers $1$, pas vers $0$. On écrit $e^{\cos x} = e \times e^{\cos x - 1}$.
:::

:::question Quel est le DL à l'ordre $3$ de $\sin(x) \times \ln(1 + x)$ ?
$\left(x + o(x^2)\right)\left(x - \dfrac{x^2}{2} + o(x^2)\right) = x^2 - \dfrac{x^3}{2} + o(x^3)$. Comme chaque facteur commence par $x$, un DL à l'ordre $2$ de chacun suffit.
:::`
      },
      {
        title: r`7. Calculer des limites et des équivalents`,
        content: r`:::idee
Dans un DL, le premier terme non nul commande tout. Il donne l'équivalent, le signe et la limite.
:::

:::propriete
Si $f(x) = a_px^p + o(x^p)$ avec $a_p \neq 0$, alors $f(x) \sim a_px^p$ quand $x \to 0$. En particulier, $f(x)$ a le signe de $a_px^p$ près de $0$.
:::

:::exemple
$\sin x - x = -\dfrac{x^3}{6} + o(x^3)$, donc $\sin x - x \sim -\dfrac{x^3}{6}$.
:::

**Jusqu'à quel ordre aller ?** On développe jusqu'à ce qu'un terme non nul apparaisse. Si tout se simplifie, on recommence un ordre plus loin.

:::exemple Un ordre trop petit
Pour $\dfrac{e^x - 1 - x}{x^2}$, le DL $e^x = 1 + x + o(x)$ donne $\dfrac{o(x)}{x^2}$ : on ne peut rien en dire. À l'ordre $2$, $e^x - 1 - x = \dfrac{x^2}{2} + o(x^2)$ et la limite est $\dfrac{1}{2}$.
:::

:::propriete DL ailleurs qu'en $0$
• En $a$ : on pose $x = a + h$ avec $h \to 0$.
• En $+\infty$ : on pose $h = \dfrac{1}{x}$, qui tend vers $0$.
:::

:::exemple En $a = 2$
$\ln(2 + h) = \ln 2 + \ln\left(1 + \dfrac{h}{2}\right) = \ln 2 + \dfrac{h}{2} - \dfrac{h^2}{8} + o(h^2)$.
:::`
      },
      {
        title: r`8. Tangentes et asymptotes`,
        content: r`:::theoreme Position par rapport à la tangente
On suppose que, près de $a$, $f(x) = a_0 + a_1(x - a) + a_p(x - a)^p + o\big((x - a)^p\big)$, avec $p \ge 2$ et $a_p \neq 0$.
• La **tangente** en $a$ est $y = a_0 + a_1(x - a)$.
• Le signe de $a_p(x - a)^p$ donne la **position** de la courbe près de $a$.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 210" width="440" height="210" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux dessins. À gauche, p pair : la courbe reste au-dessus de sa tangente. À droite, p impair : la courbe traverse sa tangente au point d’abscisse a, qui est un point d’inflexion." xmlns="http://www.w3.org/2000/svg"><path d="M11,6 L209,6 L209,158 L11,158 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="18.6" y1="115.4" x2="201.4" y2="61.3" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><path d="M28.9,82.5 L31.6,83.7 L34.3,84.8 L37,85.8 L39.7,86.7 L42.4,87.6 L45.1,88.5 L47.8,89.2 L50.5,89.9 L53.2,90.5 L55.9,91.1 L58.6,91.6 L61.3,92 L64,92.4 L66.7,92.7 L69.4,92.9 L72.1,93.1 L74.8,93.1 L77.5,93.2 L80.2,93.1 L83,93 L85.7,92.9 L88.4,92.6 L91.1,92.3 L93.8,92 L96.5,91.5 L99.2,91 L101.9,90.4 L104.6,89.8 L107.3,89.1 L110,88.3 L112.7,87.5 L115.4,86.6 L118.1,85.6 L120.8,84.6 L123.5,83.5 L126.2,82.3 L128.9,81.1 L131.6,79.8 L134.3,78.5 L137,77 L139.8,75.5 L142.5,74 L145.2,72.3 L147.9,70.6 L150.6,68.9 L153.3,67 L156,65.1 L158.7,63.2 L161.4,61.2 L164.1,59.1 L166.8,56.9 L169.5,54.7 L172.2,52.4 L174.9,50 L177.6,47.6 L180.3,45.1 L183,42.6 L185.7,39.9 L188.4,37.2 L191.1,34.5" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><circle cx="110" cy="88.3" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><path d="M231,6 L429,6 L429,158 L231,158 Z" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1"/><line x1="238.6" y1="115.4" x2="421.4" y2="61.3" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><path d="M248.9,151.1 L251.6,146.6 L254.3,142.3 L257,138.2 L259.7,134.4 L262.4,130.8 L265.1,127.4 L267.8,124.2 L270.5,121.2 L273.2,118.4 L275.9,115.8 L278.6,113.4 L281.3,111.1 L284,109 L286.7,107 L289.4,105.2 L292.1,103.5 L294.8,101.9 L297.5,100.4 L300.2,99.1 L303,97.8 L305.7,96.6 L308.4,95.5 L311.1,94.4 L313.8,93.5 L316.5,92.5 L319.2,91.6 L321.9,90.8 L324.6,90 L327.3,89.1 L330,88.3 L332.7,87.5 L335.4,86.7 L338.1,85.9 L340.8,85 L343.5,84.2 L346.2,83.2 L348.9,82.2 L351.6,81.2 L354.3,80.1 L357,78.9 L359.8,77.6 L362.5,76.3 L365.2,74.8 L367.9,73.2 L370.6,71.5 L373.3,69.7 L376,67.7 L378.7,65.6 L381.4,63.3 L384.1,60.9 L386.8,58.2 L389.5,55.4 L392.2,52.5 L394.9,49.3 L397.6,45.9 L400.3,42.3 L403,38.5 L405.7,34.4 L408.4,30.1 L411.1,25.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><circle cx="330" cy="88.3" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="110" y="108.3" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="110" y="179" fill="var(--text-main, #0f172a)" text-anchor="middle">p pair</text><text x="110" y="197" fill="var(--text-muted, #64748b)" text-anchor="middle" font-weight="400">même côté</text><text x="330" y="108.3" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="330" y="179" fill="var(--text-main, #0f172a)" text-anchor="middle">p impair</text><text x="330" y="197" fill="var(--text-muted, #64748b)" text-anchor="middle" font-weight="400">inflexion</text></g></svg>

Si $p$ est pair, la courbe reste du même côté. Si $p$ est impair, elle traverse sa tangente : $a$ est un **point d'inflexion**.

:::exemple
$\ln(1 + x) = x - \dfrac{x^2}{2} + o(x^2)$. La tangente en $0$ est $y = x$. Comme $-\dfrac{x^2}{2} \le 0$, la courbe est en dessous.
:::

:::theoreme Asymptote oblique
On suppose que, quand $x \to +\infty$, $f(x) = \alpha x + \beta + \dfrac{\gamma}{x^p} + o\left(\dfrac{1}{x^p}\right)$, avec $p \ge 1$ et $\gamma \neq 0$.
• La droite $y = \alpha x + \beta$ est **asymptote** à la courbe en $+\infty$.
• Pour $x$ assez grand, la courbe est au-dessus si $\gamma > 0$, en dessous si $\gamma < 0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 360 245" width="360" height="245" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de f(x) = racine carrée de x² + x + 1 et droite y = x + 1/2. Quand x augmente, la courbe se rapproche de la droite en restant au-dessus." xmlns="http://www.w3.org/2000/svg"><defs><marker id="tayc-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="8" y1="195" x2="352" y2="195" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#tayc-m)"/><line x1="106.3" y1="238" x2="106.3" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#tayc-m)"/><line x1="167.7" y1="191" x2="167.7" y2="199" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="102.3" y1="152.1" x2="110.3" y2="152.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="20.3" y1="233.7" x2="333.6" y2="14.6" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><path d="M14.1,138.2 L19.4,140.9 L24.7,143.6 L30,146 L35.2,148.3 L40.5,150.5 L45.8,152.4 L51.1,154.1 L56.3,155.5 L61.6,156.6 L66.9,157.3 L72.1,157.8 L77.4,157.8 L82.7,157.5 L88,156.8 L93.2,155.8 L98.5,154.5 L103.8,152.9 L109.1,151.1 L114.3,149 L119.6,146.7 L124.9,144.3 L130.1,141.7 L135.4,139 L140.7,136.2 L146,133.3 L151.2,130.3 L156.5,127.3 L161.8,124.2 L167,121 L172.3,117.8 L177.6,114.6 L182.9,111.3 L188.1,108 L193.4,104.6 L198.7,101.2 L204,97.8 L209.2,94.4 L214.5,91 L219.8,87.5 L225,84.1 L230.3,80.6 L235.6,77.1 L240.9,73.6 L246.1,70.1 L251.4,66.6 L256.7,63 L262,59.5 L267.2,55.9 L272.5,52.4 L277.8,48.8 L283,45.2 L288.3,41.7 L293.6,38.1 L298.9,34.5 L304.1,30.9 L309.4,27.3 L314.7,23.7 L320,20.1 L325.2,16.5 L330.5,12.9" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="167.7" y="213" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">1</text><text x="98.3" y="157.1" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="278" y="83.9" fill="var(--fig-orange, #b45309)">y = x + 1/2</text><text x="196.6" y="89.4" fill="var(--fig-bleu, #2563eb)" text-anchor="end">y = f(x)</text></g></svg>

:::question La courbe de $\sin$ traverse-t-elle sa tangente en $0$ ?
Oui. $\sin x = x - \dfrac{x^3}{6} + o(x^3)$. L'écart $-\dfrac{x^3}{6}$ change de signe en $0$ : la courbe est au-dessus à gauche et en dessous à droite. $0$ est un point d'inflexion.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer un développement limité',
        example: r`Calculer le DL à l'ordre $3$ en $0$ de $f(x) = e^{\sin x}$ et le DL à l'ordre $2$ de $g(x) = \dfrac{\ln(1 + x)}{\sin x}$.`,
        steps: [
          r`**Vérifier la fonction intérieure.** $u = \sin x = x - \dfrac{x^3}{6} + o(x^3)$ tend vers $0$ : on peut composer.`,
          r`**Calculer les puissances de $u$, en coupant à l'ordre $3$.** $u^2 = x^2 + o(x^3)$ et $u^3 = x^3 + o(x^3)$.`,
          r`**Remplacer.** $e^u = 1 + u + \dfrac{u^2}{2} + \dfrac{u^3}{6} + o(u^3)$, donc $f(x) = 1 + x + \dfrac{x^2}{2} + o(x^3)$ : les termes en $x^3$ se détruisent.`,
          r`**Pour $g$ : simplifier par $x$.** Il faut donc partir de l'ordre $3$ : $g(x) = \dfrac{1 - \frac{x}{2} + \frac{x^2}{3} + o(x^2)}{1 - \frac{x^2}{6} + o(x^2)}$.`,
          r`**Conclure.** $\dfrac{1}{1 - \frac{x^2}{6}} = 1 + \dfrac{x^2}{6} + o(x^2)$, donc $g(x) = 1 - \dfrac{x}{2} + \dfrac{x^2}{2} + o(x^2)$.`,
          r`**Contrôle.** $f(0{,}1) \approx 1{,}10499$ et le DL donne $1{,}105$.`
        ]
      },
      {
        title: 'Méthode : Calculer une limite par développements limités',
        example: r`Calculer $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{\ln(1 + x^3)}$.`,
        steps: [
          r`**Commencer par le plus simple.** $\ln(1 + u) = u + o(u)$ avec $u = x^3 \to 0$. Le dénominateur est donc $x^3 + o(x^3)$.`,
          r`**En déduire l'ordre.** Il faut le numérateur à l'ordre $3$ : $\sin x - x = -\dfrac{x^3}{6} + o(x^3)$.`,
          r`**Simplifier par $x^3$.** Le quotient vaut $\dfrac{-\frac{1}{6} + o(1)}{1 + o(1)}$.`,
          r`**Conclure.** La limite est $-\dfrac{1}{6}$.`
        ]
      },
      {
        title: 'Méthode : Majorer une erreur avec Taylor-Lagrange',
        example: r`Montrer que $\left|\sqrt{1 + x} - 1 - \dfrac{x}{2}\right| \le \dfrac{x^2}{8}$ pour $x \ge 0$. En déduire une valeur approchée de $\sqrt{1{,}02}$.`,
        steps: [
          r`**Choisir $n$.** Le polynôme $1 + \frac{x}{2}$ est de degré $1$ : on prend $n = 1$ et il faut majorer $f''$, avec $f(t) = \sqrt{1 + t}$.`,
          r`**Dériver et majorer.** $f''(t) = -\dfrac{1}{4(1 + t)^{3/2}}$. Pour $t \ge 0$, $|f''(t)| \le \dfrac{1}{4}$.`,
          r`**Appliquer l'inégalité.** L'erreur est au plus $\dfrac{1}{4} \times \dfrac{x^2}{2} = \dfrac{x^2}{8}$.`,
          r`**Conclure.** Pour $x = 0{,}02$ : $\sqrt{1{,}02} \approx 1{,}01$, avec une erreur d'au plus $0{,}00005$. Contrôle : $1{,}01^2 = 1{,}0201$.`
        ]
      },
      {
        title: 'Méthode : Déterminer une asymptote et la position de la courbe',
        example: r`Étudier $f(x) = \sqrt{x^2 + x + 1}$ au voisinage de $+\infty$.`,
        steps: [
          r`**Factoriser le terme dominant.** Pour $x > 0$, $f(x) = x\sqrt{1 + h}$ avec $h = \dfrac{1}{x} + \dfrac{1}{x^2} \to 0$.`,
          r`**Développer.** $\sqrt{1 + h} = 1 + \dfrac{h}{2} - \dfrac{h^2}{8} + o(h^2)$, et $h^2 = \dfrac{1}{x^2} + o\left(\dfrac{1}{x^2}\right)$.`,
          r`**Remplacer.** $\sqrt{1 + h} = 1 + \dfrac{1}{2x} + \dfrac{1}{x^2}\left(\dfrac{1}{2} - \dfrac{1}{8}\right) + o\left(\dfrac{1}{x^2}\right)$.`,
          r`**Multiplier par $x$.** $f(x) = x + \dfrac{1}{2} + \dfrac{3}{8x} + o\left(\dfrac{1}{x}\right)$.`,
          r`**Conclure.** La droite $y = x + \dfrac{1}{2}$ est asymptote en $+\infty$. Comme $\dfrac{3}{8x} > 0$, la courbe est au-dessus. Contrôle : $f(1000) \approx 1000{,}500375$.`
        ]
      },
      {
        title: 'Méthode : Placer une courbe par rapport à sa tangente',
        example: r`Étudier la courbe de $f(x) = \dfrac{x}{e^x - 1}$, prolongée par $f(0) = 1$, près de $0$.`,
        steps: [
          r`**Choisir l'ordre.** On veut le terme qui suit la tangente : un DL à l'ordre $2$. On divise par $x$, donc on part de $e^x - 1 = x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + o(x^3)$.`,
          r`**Quotient.** $f(x) = \dfrac{1}{1 + u}$ avec $u = \dfrac{x}{2} + \dfrac{x^2}{6} + o(x^2)$.`,
          r`**Développer.** $f(x) = 1 - u + u^2 + o(x^2) = 1 - \dfrac{x}{2} + x^2\left(-\dfrac{1}{6} + \dfrac{1}{4}\right) + o(x^2) = 1 - \dfrac{x}{2} + \dfrac{x^2}{12} + o(x^2)$.`,
          r`**Conclure.** La tangente en $0$ est $y = 1 - \dfrac{x}{2}$. Comme $\dfrac{x^2}{12} \ge 0$, la courbe est au-dessus près de $0$.`
        ]
      }
    ],
    traps: [
      r`Pour composer des DL en $0$, la fonction intérieure doit tendre vers $0$. Sinon, on met d'abord sa limite à part.`,
      r`Dans une division par $x^p$, on perd $p$ ordres : il faut développer plus loin au départ.`,
      r`$o(x^3) - o(x^3) = o(x^3)$, et non $0$.`,
      r`Un terme de degré supérieur à $n$ ne doit pas rester dans un DL à l'ordre $n$ : il est contenu dans le $o(x^n)$.`,
      r`On peut intégrer un DL, mais pas le dériver sans justification.`,
      r`Dans Taylor-Lagrange, $c$ dépend de $x$ : ce n'est pas une constante.`,
      r`Rolle et le TAF sont faux si $f$ n'est pas dérivable en un point ($|x|$ sur $[-1 ; 1]$), ou si $f$ est à valeurs complexes ($e^{it}$ sur $[0 ; 2\pi]$).`
    ],
    recap: [
      r`Polynôme de Taylor : $P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k$.`,
      r`Taylor-Young : $f(x) = P_n(x) + o\big((x - a)^n\big)$, pour les limites.`,
      r`Taylor-Lagrange : $|f(x) - P_n(x)| \le \frac{M|x - a|^{n+1}}{(n+1)!}$, pour majorer une erreur.`,
      r`Reste intégral : $\int_a^x \frac{(x - t)^n}{n!}f^{(n+1)}(t)\,dt$.`,
      r`À connaître : $e^x$, $\cos$, $\sin$, $\frac{1}{1 - x}$, $\ln(1 + x)$, $(1 + x)^{\alpha}$, $\arctan$.`,
      r`Composer : seulement si la fonction intérieure tend vers $0$.`,
      r`Le premier terme non nul d'un DL donne un équivalent et le signe.`,
      r`Le premier terme après la tangente (ou l'asymptote) donne la position de la courbe.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème des accroissements finis.`, a: r`Si $f$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$, il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.` },
      { q: r`Écrire la formule de Taylor avec reste intégral à l'ordre $n$.`, a: r`Pour $f$ de classe $C^{n+1}$ : $f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k + \int_a^x \frac{(x - t)^n}{n!}f^{(n+1)}(t)\,dt$.` },
      { q: r`Énoncer la formule de Taylor-Young en $a$.`, a: r`Si $f$ est $n$ fois dérivable en $a$ : $f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k + o\big((x - a)^n\big)$.` },
      { q: r`Énoncer l'inégalité de Taylor-Lagrange.`, a: r`Si $|f^{(n+1)}| \le M$ entre $a$ et $x$, l'erreur est au plus $\frac{M|x - a|^{n+1}}{(n+1)!}$.` },
      { q: r`DL de $\ln(1 + x)$ à l'ordre $3$ en $0$ ?`, a: r`$x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$.` },
      { q: r`DL de $(1 + x)^{\alpha}$ à l'ordre $2$ en $0$ ?`, a: r`$1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}x^2 + o(x^2)$.` },
      { q: r`À quelle condition peut-on remplacer $x$ par $u(x)$ dans le DL en $0$ de $g$ ?`, a: r`Il faut que $u(x) \to 0$. On supprime ensuite les termes de degré trop grand.` },
      { q: r`Énoncer le théorème de la limite de la dérivée.`, a: r`Si $f$ est continue en $a$, dérivable autour de $a$ (sauf en $a$) et si $f'(x) \to \ell$ réel quand $x \to a$, alors $f$ est dérivable en $a$ et $f'(a) = \ell$.` }
    ]
  };
})();
