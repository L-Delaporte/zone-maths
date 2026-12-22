/**
 * Cours L2-ING : intégrales généralisées. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-ING'] = {
    title: r`L2-ING : Intégrales généralisées sur un intervalle quelconque`,
    domain: 'Analyse Réelle',
    intro: r`La région située sous la courbe de $\frac{1}{t^2}$, à droite de $t = 1$, est infiniment longue. Pourtant, son aire vaut exactement $1$. Sous la courbe de $\frac{1}{t}$, l'aire est infinie.

**La question du chapitre :** comment donner un sens à $\int_a^b f$ quand l'intervalle est infini, ou quand $f$ explode à une borne ? Et comment savoir si le résultat est fini **sans calculer de primitive** ?`,
    prerequis: [
      { id: 'L1-INT', pour: 'primitives, intégration par parties, changement de variable' },
      { id: 'L1-CNT', pour: 'équivalents, $o$ et $O$, croissances comparées' },
      { id: 'L2-SER', pour: 'séries : les idées sont les mêmes' }
    ],
    objectives: [
      r`Repérer toutes les bornes où une intégrale est généralisée.`,
      r`Utiliser les intégrales de référence de Riemann en $0$ et en $+\infty$.`,
      r`Démontrer une convergence par comparaison, pour une fonction positive.`,
      r`Calculer une intégrale généralisée par parties ou par changement de variable.`,
      r`Distinguer convergence absolue et semi-convergence.`
    ],
    keyPoints: [
      {
        title: r`1. Qu'est-ce qu'une intégrale généralisée ?`,
        content: r`:::idee
On s'arrête juste avant la borne qui pose problème, on calcule l'intégrale sur un segment, puis on fait tendre l'extrémité vers cette borne.
:::

:::definition
Soit $f$ continue par morceaux sur $[a ; b[$, où $b$ est un réel ou $+\infty$. L'intégrale $\int_a^b f(t)\, dt$ **converge** si
$$\lim_{X \to b^-} \int_a^X f(t)\, dt$$
existe et est **finie**. On note alors $\int_a^b f(t)\, dt$ cette limite. Sinon, l'intégrale **diverge**.
:::

On procède de même sur $]a ; b]$ quand le problème est en $a$.

:::exemple
• **Borne infinie.** $\int_0^X e^{-t}\, dt = 1 - e^{-X} \to 1$. Donc $\int_0^{+\infty} e^{-t}\, dt$ converge et vaut $1$.
• **Fonction non bornée en $0$.** $\int_\varepsilon^1 \frac{dt}{\sqrt{t}} = 2 - 2\sqrt{\varepsilon} \to 2$. Donc $\int_0^1 \frac{dt}{\sqrt{t}}$ converge et vaut $2$.
:::

:::definition Deux bornes à problème
Si $f$ est continue par morceaux sur $]a ; b[$, on choisit un point $c$ entre $a$ et $b$. L'intégrale $\int_a^b f$ converge si $\int_a^c f$ **et** $\int_c^b f$ convergent **toutes les deux**. Le résultat ne dépend pas de $c$.
:::

:::attention Traiter chaque borne séparément
$\int_{-R}^{R} t\, dt = 0$ pour tout $R$. Pourtant, $\int_{-\infty}^{+\infty} t\, dt$ **diverge**, car $\int_0^{+\infty} t\, dt$ diverge. On ne fait jamais tendre les deux bornes vers l'infini en même temps.
:::

:::remarque Faux problème
Si $b$ est **fini** et si $f$ a une limite finie en $b$, l'intégrale converge : on prolonge $f$ par continuité. Par exemple, $\int_0^1 \frac{\sin t}{t}\, dt$ converge, car $\frac{\sin t}{t} \to 1$ en $0$.
:::

La linéarité, la relation de Chasles et la positivité restent vraies pour des intégrales **convergentes**.

:::question Quelles bornes faut-il étudier pour $\int_0^{+\infty} \frac{dt}{\sqrt{t}\,(1 + t)}$ ?
Les deux : la fonction n'est pas bornée en $0$, et l'intervalle est infini. On coupe par exemple en $1$ et on étudie $\int_0^1$ et $\int_1^{+\infty}$.
:::`
      },
      {
        title: r`2. Les intégrales de référence`,
        content: r`Comme pour les séries, on compare à une petite liste d'exemples connus.

:::theoreme Intégrales de Riemann
• En $+\infty$ : $\int_1^{+\infty} \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$. Elle vaut alors $\frac{1}{\alpha - 1}$.
• En $0$ : $\int_0^1 \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha < 1$. Elle vaut alors $\frac{1}{1 - \alpha}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 405 228" width="405" height="228" style="width:100%; max-width:405px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbes de 1 sur t puissance α pour α = 1/2, 1 et 2. Elles se croisent au point (1 ; 1). Après 1, la courbe α = 2 est la plus basse ; entre 0 et 1, c'est elle la plus haute." xmlns="http://www.w3.org/2000/svg"><line x1="25" y1="205" x2="389.4" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="395,205 387.7,208.3 387.7,201.7" fill="var(--text-muted, #64748b)"/><line x1="35" y1="215" x2="35" y2="13.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="35,8 38.3,15.3 31.7,15.3" fill="var(--text-muted, #64748b)"/><polyline points="41.9,19 42.5,26.9 43.2,34.5 43.9,41.7 44.7,48.7 45.6,55.3 46.6,61.7 47.6,67.8 48.8,73.6 50,79.2 51.4,84.6 52.9,89.7 54.5,94.6 56.3,99.3 58.2,103.8 60.3,108.1 62.6,112.2 65.1,116.2 67.8,119.9 70.8,123.5 74.1,127 77.6,130.3 81.5,133.5 85.7,136.5 90.3,139.5 95.3,142.2 100.8,144.9 106.8,147.5 113.3,149.9 120.4,152.3 128.2,154.5 136.6,156.7 145.9,158.7 155.9,160.7 166.9,162.6 178.9,164.4 192,166.1 206.2,167.7 221.8,169.3 238.7,170.8 257.2,172.3 277.4,173.7 299.4,175 323.4,176.3 349.6,177.5 378.2,178.7" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.3"/><polyline points="56.3,19 57.6,30.1 59.1,40.6 60.6,50.5 62.3,59.7 64,68.4 65.8,76.6 67.8,84.3 69.9,91.5 72.1,98.3 74.5,104.7 77,110.7 79.7,116.4 82.5,121.7 85.6,126.7 88.8,131.4 92.2,135.8 95.9,139.9 99.7,143.8 103.9,147.5 108.2,150.9 112.9,154.2 117.9,157.2 123.2,160.1 128.8,162.8 134.8,165.3 141.1,167.7 147.9,169.9 155.1,172 162.7,174 170.9,175.9 179.5,177.6 188.7,179.2 198.5,180.8 208.9,182.2 220,183.6 231.8,184.9 244.4,186.1 257.7,187.2 271.9,188.3 287,189.3 303.1,190.2 320.1,191.1 338.3,191.9 357.6,192.7 378.2,193.5" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.3"/><polyline points="72.5,19 74.4,36.4 76.4,52.2 78.4,66.6 80.6,79.5 82.9,91.3 85.4,101.9 87.9,111.6 90.6,120.4 93.4,128.3 96.3,135.5 99.4,142 102.7,147.9 106.1,153.3 109.7,158.1 113.4,162.5 117.4,166.5 121.5,170.1 125.9,173.4 130.5,176.3 135.3,179 140.4,181.5 145.7,183.7 151.2,185.7 157.1,187.5 163.3,189.1 169.7,190.6 176.5,192 183.7,193.2 191.2,194.3 199.1,195.3 207.3,196.2 216,197 225.2,197.8 234.7,198.4 244.8,199.1 255.4,199.6 266.5,200.1 278.2,200.6 290.5,201 303.3,201.4 316.9,201.7 331.1,202 346,202.3 361.7,202.6 378.2,202.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.3"/><circle cx="101" cy="145" r="3.5" fill="var(--text-main, #0f172a)"/><line x1="101" y1="202" x2="101" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="101" y="221" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="32" y1="145" x2="38" y2="145" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="26" y="150" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><line x1="250" y1="45" x2="280" y2="45" stroke="var(--fig-vert, #047857)" stroke-width="2.6"/><text x="290" y="50" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="start">α = 1/2</text><line x1="250" y1="69" x2="280" y2="69" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><text x="290" y="74" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">α = 1</text><line x1="250" y1="93" x2="280" y2="93" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><text x="290" y="98" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">α = 2</text></svg>

Plus $\alpha$ est grand, plus la courbe descend vite en $+\infty$, mais plus elle monte vite en $0$. C'est pourquoi les conditions sont **inversées**.

:::demonstration
1. **En $+\infty$, $\alpha \neq 1$.** $\int_1^X t^{-\alpha}\, dt = \frac{X^{1-\alpha} - 1}{1 - \alpha}$. Si $\alpha > 1$, $X^{1-\alpha} \to 0$ et la limite est $\frac{1}{\alpha - 1}$. Si $\alpha < 1$, $X^{1-\alpha} \to +\infty$ : divergence.
2. **En $+\infty$, $\alpha = 1$.** $\int_1^X \frac{dt}{t} = \ln X \to +\infty$ : divergence.
3. **En $0$, $\alpha \neq 1$.** $\int_\varepsilon^1 t^{-\alpha}\, dt = \frac{1 - \varepsilon^{1-\alpha}}{1 - \alpha}$. Si $\alpha < 1$, $\varepsilon^{1-\alpha} \to 0$ et la limite est $\frac{1}{1 - \alpha}$. Si $\alpha > 1$, $\varepsilon^{1-\alpha} \to +\infty$ : divergence.
4. **En $0$, $\alpha = 1$.** $\int_\varepsilon^1 \frac{dt}{t} = -\ln \varepsilon \to +\infty$ : divergence.
:::

:::propriete Deux autres références
• $\int_0^{+\infty} e^{-at}\, dt$ converge si et seulement si $a > 0$. Elle vaut alors $\frac{1}{a}$.
• $\int_0^1 \ln t\, dt$ converge et vaut $-1$.
:::

:::exemple
$\int_1^{+\infty} \frac{dt}{t^3} = \frac{1}{2}$ et $\int_0^1 \frac{dt}{t^{1/3}} = \frac{1}{1 - 1/3} = \frac{3}{2}$. En revanche, $\int_1^{+\infty} \frac{dt}{\sqrt{t}}$ et $\int_0^1 \frac{dt}{t^2}$ divergent.
:::

:::question Pour quelles valeurs de $\alpha$ l'intégrale $\int_0^{+\infty} \frac{dt}{t^\alpha}$ converge-t-elle ?
Aucune. Il faudrait $\alpha < 1$ pour la borne $0$ **et** $\alpha > 1$ pour la borne $+\infty$.
:::

:::remarque Autre borne finie
Si le problème est en un réel $b$, on compare à $\frac{1}{(b - t)^\alpha}$ : l'intégrale converge en $b$ si et seulement si $\alpha < 1$, comme en $0$.
:::`
      },
      {
        title: r`3. Fonctions positives : comparer`,
        content: r`:::idee
Si $f \ge 0$, l'aire $\int_a^X f$ ne fait qu'augmenter avec $X$. Soit elle est majorée et elle se stabilise, soit elle tend vers $+\infty$.
:::

:::propriete
Si $f \ge 0$ sur $[a ; b[$, l'intégrale $\int_a^b f$ converge si et seulement si $X \mapsto \int_a^X f$ est **majorée**.
:::

:::theoreme Trois façons de comparer
Soient $f$ et $g$ continues par morceaux et **positives** sur $[a ; b[$.
1. **Inégalité.** Si $f \le g$ près de $b$ et si $\int_a^b g$ converge, alors $\int_a^b f$ converge.
2. **Domination.** Si $f = O(g)$ en $b$ et si $\int_a^b g$ converge, alors $\int_a^b f$ converge.
3. **Équivalent.** Si $f \sim g$ en $b$, les deux intégrales sont de **même nature**.
:::

:::demonstration
1. Soit $c$ tel que $f \le g$ sur $[c ; b[$. Alors $\int_c^X f \le \int_c^X g \le \int_c^b g$ pour tout $X$ : les intégrales de $f$ sont majorées.
2. Il existe $M$ tel que $0 \le f \le M g$ près de $b$. On applique le point 1 à $M g$.
3. $\frac{f}{g} \to 1$, donc $\frac{1}{2} g \le f \le 2g$ près de $b$. On applique le point 1 dans les deux sens.
:::

:::exemple
• $\frac{t + 1}{t^3 + 2} \sim \frac{1}{t^2}$ en $+\infty$, fonctions positives : $\int_1^{+\infty} \frac{t + 1}{t^3 + 2}\, dt$ converge.
• $\frac{1}{e^t - 1} \sim \frac{1}{t}$ en $0$, fonctions positives : $\int_0^1 \frac{dt}{e^t - 1}$ diverge.
:::

:::attention
Ces trois critères sont faux si le signe de $f$ change. De plus, un équivalent en $0$ ne dit rien de ce qui se passe en $+\infty$ : on fait **une étude par borne**.
:::

:::question On sait que $\int_1^{+\infty} g$ diverge et que $0 \le f \le g$. Que peut-on dire de $\int_1^{+\infty} f$ ?
Rien. Être plus petit qu'une fonction d'intégrale infinie n'empêche ni la convergence ni la divergence.
:::`
      },
      {
        title: r`4. Avec des exponentielles et des logarithmes`,
        content: r`Quand on ne trouve pas d'équivalent simple, on multiplie $f$ par une puissance de $t$ et on regarde la limite.

:::propriete Comparer à une puissance en $+\infty$
Soit $f$ continue et positive sur $[1 ; +\infty[$.
• S'il existe $\gamma > 1$ tel que $t^\gamma f(t) \to 0$, alors $\int_1^{+\infty} f$ converge.
• Si $t f(t) \to +\infty$, alors $\int_1^{+\infty} f$ diverge.
:::

:::demonstration
Dans le premier cas, $f(t) \le \frac{1}{t^\gamma}$ pour $t$ assez grand, avec $\gamma > 1$. Dans le second, $f(t) \ge \frac{1}{t}$ pour $t$ assez grand. On conclut par comparaison à une intégrale de Riemann.
:::

:::exemple
Pour tout $n \in \mathbb{N}$, $\int_0^{+\infty} t^n e^{-t}\, dt$ converge. En effet, la fonction est continue en $0$, et $t^2 \times t^n e^{-t} \to 0$ en $+\infty$ par croissances comparées : on prend $\gamma = 2$.
:::

:::theoreme Intégrales de Bertrand
$\int_e^{+\infty} \frac{dt}{t^\alpha (\ln t)^\beta}$ converge si et seulement si $\alpha > 1$, ou bien $\alpha = 1$ et $\beta > 1$.
:::

:::demonstration
Soit $f(t) = \frac{1}{t^\alpha (\ln t)^\beta}$.
1. **$\alpha > 1$.** On choisit $\gamma$ avec $1 < \gamma < \alpha$. Alors $t^\gamma f(t) = \frac{1}{t^{\alpha - \gamma} (\ln t)^\beta} \to 0$ : convergence.
2. **$\alpha < 1$.** $t f(t) = \frac{t^{1-\alpha}}{(\ln t)^\beta} \to +\infty$ : divergence.
3. **$\alpha = 1$.** On pose $u = \ln t$ : $\int_e^X \frac{dt}{t (\ln t)^\beta} = \int_1^{\ln X} \frac{du}{u^\beta}$. C'est une intégrale de Riemann, convergente si et seulement si $\beta > 1$.
:::

Autrement dit, c'est la puissance de $t$ qui décide. Le logarithme n'intervient que dans le cas limite $\alpha = 1$.

:::exemple
$\int_e^{+\infty} \frac{\ln t}{t^2}\, dt$ converge ($\alpha = 2$), $\int_e^{+\infty} \frac{dt}{t \ln t}$ diverge ($\alpha = 1$, $\beta = 1$) et $\int_e^{+\infty} \frac{dt}{t (\ln t)^2}$ converge ($\alpha = 1$, $\beta = 2$).
:::

:::question Pourquoi $\int_0^1 \frac{\ln t}{\sqrt{t}}\, dt$ converge-t-elle ?
On étudie $\frac{|\ln t|}{\sqrt{t}}$, positive, en $0$. On a $t^{3/4} \times \frac{|\ln t|}{\sqrt{t}} = t^{1/4} |\ln t| \to 0$, donc la fonction est inférieure à $\frac{1}{t^{3/4}}$ près de $0$. Comme $\frac{3}{4} < 1$, l'intégrale converge. En $0$, on cherche un exposant **strictement inférieur** à $1$.
:::`
      },
      {
        title: r`5. Calculer : par parties et par changement de variable`,
        content: r`:::theoreme Intégration par parties
Soient $u$ et $v$ de classe $\mathcal{C}^1$ sur $[a ; b[$. Si le produit $uv$ a une limite **finie** $\ell$ en $b$, alors $\int_a^b u'v$ et $\int_a^b uv'$ sont de même nature. En cas de convergence,
$$\int_a^b u'v = \ell - u(a)v(a) - \int_a^b uv'.$$
L'énoncé est le même sur $]a ; b]$, avec la limite de $uv$ en $a$.
:::

:::demonstration
Sur le segment $[a ; X]$, l'intégration par parties usuelle donne $\int_a^X u'v = u(X)v(X) - u(a)v(a) - \int_a^X uv'$. Le crochet a une limite finie quand $X \to b$. Donc l'une des intégrales a une limite finie si et seulement si l'autre en a une.
:::

:::exemple
On retrouve $\int_0^1 \ln t\, dt$ avec $u(t) = t$ et $v(t) = \ln t$. Le produit $t \ln t$ tend vers $0$ en $0$ et vaut $0$ en $1$. Donc
$$\int_0^1 \ln t\, dt = -\int_0^1 t \times \tfrac{1}{t}\, dt = -1.$$
:::

:::attention
Si le crochet n'a pas de limite finie, la formule n'a pas de sens : on obtiendrait une différence de deux quantités infinies. En cas de doute, on calcule sur $[a ; X]$ et on passe à la limite à la fin.
:::

:::theoreme Changement de variable
Soit $f$ continue sur $]a ; b[$, et $\varphi : {]\alpha ; \beta[} \to {]a ; b[}$ une **bijection** de classe $\mathcal{C}^1$, **strictement monotone**. Alors les deux intégrales suivantes sont de même nature et, en cas de convergence,
$$\int_a^b f(x)\, dx = \int_\alpha^\beta f(\varphi(t)) |\varphi'(t)|\, dt.$$
:::

:::demonstration pour $\varphi$ croissante
Sur un segment $[c ; X]$ de $]\alpha ; \beta[$, $\int_c^X f(\varphi(t)) \varphi'(t)\, dt = \int_{\varphi(c)}^{\varphi(X)} f(x)\, dx$. Quand $X \to \beta$, $\varphi(X) \to b$, car $\varphi$ est une bijection croissante. Les deux membres ont donc une limite finie en même temps. On fait de même en $\alpha$.
:::

:::exemple
Pour $\int_0^{+\infty} t e^{-t^2}\, dt$, on pose $x = t^2$, bijection croissante de $]0 ; +\infty[$ sur lui-même, avec $dx = 2t\, dt$ :
$$\int_0^{+\infty} t e^{-t^2} dt = \frac{1}{2} \int_0^{+\infty} e^{-x} dx = \frac{1}{2}.$$
:::

:::question En posant $x = \frac{1}{t}$, que devient $\int_1^{+\infty} \frac{dt}{t^2}$ ?
$\varphi$ est décroissante et $|dx| = \frac{dt}{t^2}$. L'intervalle $[1 ; +\infty[$ devient $]0 ; 1]$, donc on obtient $\int_0^1 dx = 1$. Un changement de variable peut transformer une intégrale généralisée en une intégrale ordinaire.
:::`
      },
      {
        title: r`6. Signe quelconque : la convergence absolue`,
        content: r`Les critères de comparaison demandent une fonction positive. On étudie donc d'abord $|f|$.

:::definition
$\int_a^b f$ est **absolument convergente** si $\int_a^b |f|$ converge. On dit aussi que $f$ est **intégrable** sur l'intervalle.
:::

:::theoreme
Une intégrale absolument convergente est convergente, et $\left|\int_a^b f\right| \le \int_a^b |f|$.
:::

:::demonstration
1. **Cas réel.** On pose $f^+ = \max(f, 0)$ et $f^- = \max(-f, 0)$. On a $0 \le f^+ \le |f|$ et $0 \le f^- \le |f|$, donc leurs intégrales convergent par comparaison. Or $f = f^+ - f^-$.
2. **Cas complexe.** Les parties réelle et imaginaire de $f$ sont majorées en valeur absolue par $|f|$ : on applique le cas réel à chacune.
3. **Inégalité.** On passe à la limite dans $\left|\int_a^X f\right| \le \int_a^X |f|$.
:::

:::exemple
$\int_1^{+\infty} \frac{\cos(3t)}{t^2}\, dt$ : $\left|\frac{\cos(3t)}{t^2}\right| \le \frac{1}{t^2}$, d'intégrale convergente. L'intégrale converge absolument, donc converge.
:::

:::remarque Vocabulaire
Le mot « intégrable » veut toujours dire « d'intégrale **absolument** convergente ». C'est le vocabulaire du chapitre L2-PAR sur les intégrales à paramètre.
:::

:::question Pour une fonction positive, « l'intégrale converge » et « la fonction est intégrable » veulent-ils dire la même chose ?
Oui, puisque $|f| = f$. La différence n'apparaît que pour une fonction dont le signe change.
:::`
      },
      {
        title: r`7. Converger sans converger absolument`,
        content: r`:::definition
Une intégrale qui converge sans converger absolument est dite **semi-convergente**.
:::

L'exemple à connaître est celui de $\frac{\sin t}{t}$. Les aires positives et négatives se compensent.

<svg class="geo-svg-figure" viewBox="0 0 410 184" width="410" height="184" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de sin(t)/t pour t entre 0 et 6π. Les aires au-dessus de l'axe, comptées positivement, et au-dessous, comptées négativement, alternent et deviennent de plus en plus petites." xmlns="http://www.w3.org/2000/svg"><polygon points="25,140 25,25 28.7,25.7 32.5,27.9 36.2,31.5 39.9,36.5 43.7,42.6 47.4,49.8 51.1,57.9 54.8,66.8 58.6,76.2 62.3,85.9 66,95.7 69.8,105.5 73.5,115 77.2,124 81,132.4 84.7,140 84.7,140" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28"/><polygon points="84.7,140 84.7,140 88.4,146.7 92.2,152.5 95.9,157.1 99.6,160.7 103.3,163.2 107.1,164.6 110.8,165 114.5,164.4 118.3,163 122,160.8 125.7,158 129.5,154.8 133.2,151.2 136.9,147.5 140.6,143.7 144.4,140 144.4,140" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.28"/><polygon points="144.4,140 144.4,140 148.1,136.5 151.8,133.4 155.6,130.7 159.3,128.5 163,126.8 166.8,125.8 170.5,125.3 174.2,125.4 178,126 181.7,127.1 185.4,128.7 189.1,130.6 192.9,132.8 196.6,135.1 200.3,137.6 204.1,140 204.1,140" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28"/><polygon points="204.1,140 204.1,140 207.8,142.3 211.5,144.5 215.3,146.4 219,148 222.7,149.2 226.5,150 230.2,150.4 233.9,150.5 237.6,150.1 241.4,149.3 245.1,148.3 248.8,146.9 252.6,145.3 256.3,143.6 260,141.8 263.8,140 263.8,140" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.28"/><polygon points="263.8,140 263.8,140 267.5,138.2 271.2,136.6 275,135.1 278.7,133.9 282.4,132.9 286.1,132.3 289.9,131.9 293.6,131.9 297.3,132.1 301.1,132.7 304.8,133.5 308.5,134.6 312.3,135.8 316,137.1 319.7,138.6 323.5,140 323.5,140" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.28"/><polygon points="323.5,140 323.5,140 327.2,141.4 330.9,142.7 334.6,143.9 338.4,144.9 342.1,145.7 345.8,146.3 349.6,146.6 353.3,146.7 357,146.5 360.8,146 364.5,145.4 368.2,144.5 371.9,143.5 375.7,142.4 379.4,141.2 383.1,140 383.1,140" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.28"/><line x1="15" y1="140" x2="394.4" y2="140" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="400,140 392.7,143.3 392.7,136.7" fill="var(--text-muted, #64748b)"/><line x1="25" y1="175" x2="25" y2="13.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="25,8 28.3,15.3 21.7,15.3" fill="var(--text-muted, #64748b)"/><polyline points="25,25 29.1,25.9 33.1,28.5 37.2,32.7 41.2,38.5 45.3,45.6 49.3,53.9 53.4,63.2 57.4,73.2 61.5,83.7 65.5,94.4 69.6,105 73.6,115.3 77.7,125.1 81.7,134.1 85.8,142.1 89.9,149 93.9,154.8 98,159.3 102,162.4 106.1,164.3 110.1,165 114.2,164.5 118.2,163 122.3,160.6 126.3,157.5 130.4,153.9 134.4,150 138.5,145.9 142.5,141.8 146.6,137.9 150.7,134.4 154.7,131.3 158.8,128.8 162.8,126.9 166.9,125.7 170.9,125.3 175,125.4 179,126.3 183.1,127.7 187.1,129.5 191.2,131.8 195.2,134.2 199.3,136.9 203.3,139.5 207.4,142.1 211.5,144.4 215.5,146.5 219.6,148.2 223.6,149.4 227.7,150.2 231.7,150.5 235.8,150.3 239.8,149.7 243.9,148.6 247.9,147.3 252,145.6 256,143.7 260.1,141.8 264.1,139.8 268.2,137.9 272.3,136.2 276.3,134.7 280.4,133.4 284.4,132.5 288.5,132 292.5,131.8 296.6,132.1 300.6,132.6 304.7,133.5 308.7,134.6 312.8,136 316.8,137.4 320.9,139 324.9,140.6 329,142.1 333.1,143.4 337.1,144.6 341.2,145.5 345.2,146.2 349.3,146.6 353.3,146.7 357.4,146.4 361.4,145.9 365.5,145.1 369.5,144.2 373.6,143 377.6,141.8 381.7,140.5 385.7,139.2 389.8,137.9" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="47.8" y="99.8" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">+</text><text x="114.3" y="181.4" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">−</text><text x="175.1" y="120.5" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">+</text><text x="234" y="167.6" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">−</text><text x="292.9" y="126.2" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">+</text><text x="18" y="30" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="end">1</text><line x1="22" y1="25" x2="28" y2="25" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="87.7" y="134" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="start">π</text><text x="101" y="48" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--text-main, #0f172a)" text-anchor="start">y = sin(t)/t</text></svg>

:::theoreme Intégrale de Dirichlet
$\int_0^{+\infty} \frac{\sin t}{t}\, dt$ est semi-convergente.
:::

:::demonstration
1. **En $0$.** La fonction a pour limite $1$ : pas de problème. On étudie donc $\int_1^{+\infty}$.
2. **Convergence.** Par parties sur $[1 ; X]$ :
$$\int_1^X \frac{\sin t}{t}\, dt = \left[-\frac{\cos t}{t}\right]_1^X - \int_1^X \frac{\cos t}{t^2}\, dt.$$
3. $\frac{\cos X}{X} \to 0$, et $\left|\frac{\cos t}{t^2}\right| \le \frac{1}{t^2}$ : la dernière intégrale a une limite finie. L'intégrale converge.
4. **Pas de convergence absolue.** Comme $|\sin t| \le 1$, on a $|\sin t| \ge \sin^2 t = \frac{1 - \cos(2t)}{2}$, donc
$$\frac{|\sin t|}{t} \ge \frac{1}{2t} - \frac{\cos(2t)}{2t}.$$
5. $\int_1^{+\infty} \frac{dt}{2t}$ diverge, et $\int_1^{+\infty} \frac{\cos(2t)}{2t}\, dt$ converge (même intégration par parties). Donc $\int_1^X \frac{|\sin t|}{t}\, dt \to +\infty$.
:::

On démontre aussi que cette intégrale vaut $\frac{\pi}{2}$ ; c'est l'objet d'un devoir du chapitre.

:::contre-exemple Converger sans que $f$ tende vers $0$
Pour les séries, la convergence impose que le terme général tende vers $0$. Pour les intégrales, c'est **faux** : $\int_0^{+\infty} \sin(t^2)\, dt$ converge, alors que $\sin(t^2)$ n'a pas de limite. La fonction oscille de plus en plus vite, et les aires se compensent.
:::

En revanche, si $f$ **a** une limite $\ell$ en $+\infty$ et si $\ell \neq 0$, l'intégrale diverge.

**Mener une étude, dans l'ordre :**

| Étape | Question à se poser |
|:---|:---|
| 1. Bornes | Où est le problème ? On coupe s'il y en a plusieurs |
| 2. Signe | $f$ est-elle de signe constant près de la borne ? |
| 3. Signe constant | Équivalent, puis Riemann ou Bertrand ; sinon $t^\gamma f(t)$ |
| 4. Signe variable | On étudie $\lvert f \rvert$ : si son intégrale converge, c'est fini |
| 5. Sinon | Intégration par parties, pour faire apparaître une intégrale absolument convergente |

:::question En $+\infty$, $\frac{\sin t}{\sqrt{t}} + \frac{\sin^2 t}{t} \sim \frac{\sin t}{\sqrt{t}}$, et $\int_1^{+\infty} \frac{\sin t}{\sqrt{t}}\, dt$ converge. L'autre intégrale converge-t-elle ?
Non. $\int_1^{+\infty} \frac{\sin^2 t}{t}\, dt$ diverge (étapes 4 et 5 de la démonstration), donc la somme diverge. Le signe de $\sin t$ change : le critère des équivalents ne s'applique pas.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Établir la convergence par équivalents',
        example: r`Étudier la convergence de $I = \int_0^{+\infty} \frac{dx}{x^2 + \sqrt{x}}$.`,
        steps: [
          r`**Repérer les bornes.** La fonction est continue et positive sur $]0 ; +\infty[$. Il y a un problème en $0$ et un en $+\infty$ : on coupe en $1$.`,
          r`**En $0$.** C'est la plus **petite** puissance qui domine : $x^2 + \sqrt{x} \sim \sqrt{x}$, donc $f(x) \sim \frac{1}{x^{1/2}}$. L'intégrale $\int_0^1 \frac{dx}{x^{1/2}}$ converge, car $\frac{1}{2} < 1$.`,
          r`**En $+\infty$.** C'est la plus **grande** puissance qui domine : $f(x) \sim \frac{1}{x^2}$. L'intégrale $\int_1^{+\infty} \frac{dx}{x^2}$ converge, car $2 > 1$.`,
          r`**Conclusion.** Par comparaison de fonctions positives, les deux morceaux convergent, donc $I$ converge.`
        ]
      },
      {
        title: 'Méthode : Calculer une intégrale impropre par parties',
        example: r`Calculer $\int_0^{+\infty} t^2 e^{-t}\, dt$.`,
        steps: [
          r`**Convergence.** $t^2 \times t^2 e^{-t} \to 0$ en $+\infty$, et la fonction est continue en $0$ : l'intégrale converge.`,
          r`**Première intégration par parties, sur $[0 ; X]$.** $\int_0^X t^2 e^{-t}\, dt = \left[-t^2 e^{-t}\right]_0^X + 2\int_0^X t e^{-t}\, dt$.`,
          r`**Seconde intégration par parties.** $\int_0^X t e^{-t}\, dt = \left[-t e^{-t}\right]_0^X + \int_0^X e^{-t}\, dt = -X e^{-X} + 1 - e^{-X}$.`,
          r`**Passage à la limite.** $X^2 e^{-X} \to 0$, $X e^{-X} \to 0$ et $e^{-X} \to 0$. Il reste $2 \times 1 = 2$.`,
          r`**Contrôle.** Le résultat est positif, comme la fonction. Plus généralement, $\int_0^{+\infty} t^n e^{-t}\, dt = n!$ : ici $2! = 2$.`
        ]
      },
      {
        title: 'Méthode : Calculer par changement de variable',
        example: r`Calculer $J = \int_0^{+\infty} \frac{dt}{\sqrt{t}\,(1 + t)}$.`,
        steps: [
          r`**Convergence.** La fonction est positive. En $0$, elle est équivalente à $\frac{1}{t^{1/2}}$ ; en $+\infty$, à $\frac{1}{t^{3/2}}$. Les deux intégrales convergent, car $\frac{1}{2} < 1$ et $\frac{3}{2} > 1$.`,
          r`**Choisir la variable.** On veut supprimer la racine : on pose $u = \sqrt{t}$, soit $t = u^2$. C'est une bijection croissante de classe $\mathcal{C}^1$ de $]0 ; +\infty[$ sur $]0 ; +\infty[$.`,
          r`**Remplacer.** $dt = 2u\, du$, donc $J = \int_0^{+\infty} \frac{2u\, du}{u(1 + u^2)} = 2\int_0^{+\infty} \frac{du}{1 + u^2}$.`,
          r`**Conclusion.** $J = 2 \lim_{X \to +\infty} \arctan X = 2 \times \frac{\pi}{2} = \pi$.`
        ]
      },
      {
        title: 'Méthode : Étudier une intégrale qui dépend d\'un exposant',
        example: r`Pour quels réels $a$ l'intégrale $\int_0^{+\infty} \frac{t^{a-1}}{1 + t}\, dt$ converge-t-elle ?`,
        steps: [
          r`**Bornes et signe.** La fonction est continue et positive sur $]0 ; +\infty[$ ; on étudie $0$ et $+\infty$.`,
          r`**En $0$.** $f(t) \sim t^{a-1} = \frac{1}{t^{1-a}}$ : convergence si et seulement si $1 - a < 1$, c'est-à-dire $a > 0$.`,
          r`**En $+\infty$.** $f(t) \sim t^{a-2} = \frac{1}{t^{2-a}}$ : convergence si et seulement si $2 - a > 1$, c'est-à-dire $a < 1$.`,
          r`**Conclusion.** Il faut les deux conditions : l'intégrale converge si et seulement si $0 < a < 1$.`,
          r`**Contrôle.** Pour $a = \frac{1}{2}$, on retrouve l'intégrale $J$ de la méthode précédente, qui converge.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une intégrale est semi-convergente',
        example: r`Étudier $\int_1^{+\infty} \frac{\cos t}{\sqrt{t}}\, dt$.`,
        steps: [
          r`**Intégrer par parties sur $[1 ; X]$.** On intègre le cosinus et on dérive $\frac{1}{\sqrt{t}}$ : $\int_1^X \frac{\cos t}{\sqrt{t}}\, dt = \left[\frac{\sin t}{\sqrt{t}}\right]_1^X + \frac{1}{2}\int_1^X \frac{\sin t}{t^{3/2}}\, dt$.`,
          r`**Convergence.** Le crochet a une limite finie, et $\left|\frac{\sin t}{t^{3/2}}\right| \le \frac{1}{t^{3/2}}$ avec $\frac{3}{2} > 1$. L'intégrale converge.`,
          r`**Minorer $|f|$.** $|\cos t| \ge \cos^2 t = \frac{1 + \cos(2t)}{2}$, donc $\frac{|\cos t|}{\sqrt{t}} \ge \frac{1}{2\sqrt{t}} + \frac{\cos(2t)}{2\sqrt{t}}$.`,
          r`**Divergence de $\int |f|$.** $\int_1^{+\infty} \frac{dt}{2\sqrt{t}}$ diverge, et $\int_1^{+\infty} \frac{\cos(2t)}{2\sqrt{t}}\, dt$ converge (même calcul). La somme diverge.`,
          r`**Conclusion.** L'intégrale est semi-convergente.`
        ]
      }
    ],
    traps: [
      r`Calculer $\lim_{R \to +\infty} \int_{-R}^{R} f$ au lieu d'étudier les deux bornes séparément.`,
      r`Oublier une borne : pour $\int_0^{+\infty}$, regarder aussi ce qui se passe en $0$.`,
      r`Mélanger les conditions de Riemann : $\alpha > 1$ en $+\infty$, mais $\alpha < 1$ en $0$.`,
      r`Utiliser un équivalent pour une fonction dont le signe change.`,
      r`Croire que la convergence de $\int_a^{+\infty} f$ impose $f(t) \to 0$. Même pour $f$ continue et positive, c'est faux : des pics de hauteur $1$ et de largeur $\frac{1}{n^2}$ autour de chaque entier $n \ge 2$ ont une aire totale finie.`,
      r`Écrire une intégration par parties directement entre $a$ et $+\infty$ sans vérifier que le crochet a une limite finie.`,
      r`Oublier la valeur absolue de $\varphi'$, ou l'ordre des bornes, dans un changement de variable décroissant.`
    ],
    recap: [
      r`$\int_a^{+\infty} f$ converge si $\int_a^X f$ a une limite finie quand $X \to +\infty$. On étudie chaque borne séparément.`,
      r`$\int_1^{+\infty} \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$ ; $\int_0^1 \frac{dt}{t^\alpha}$ si et seulement si $\alpha < 1$.`,
      r`$\int_0^{+\infty} e^{-at}\, dt = \frac{1}{a}$ pour $a > 0$, et $\int_0^1 \ln t\, dt = -1$.`,
      r`Fonctions **positives** : si $f \sim g$ en $b$, les deux intégrales sont de même nature.`,
      r`Si $t^2 f(t) \to 0$ en $+\infty$, alors $\int^{+\infty} f$ converge.`,
      r`Bertrand : $\int_e^{+\infty} \frac{dt}{t^\alpha (\ln t)^\beta}$ converge si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$.`,
      r`« Intégrable » veut dire « d'intégrale absolument convergente », et cela entraîne la convergence.`,
      r`$\int_0^{+\infty} \frac{\sin t}{t}\, dt$ converge, mais pas absolument.`
    ],
    flashcards: [
      { q: r`À quelle condition $\int_1^{+\infty} \frac{dt}{t^\alpha}$ converge-t-elle ? Et $\int_0^1 \frac{dt}{t^\alpha}$ ?`, a: r`La première si et seulement si $\alpha > 1$, la seconde si et seulement si $\alpha < 1$.` },
      { q: r`Pourquoi suffit-il de majorer les intégrales $\int_a^X f$ quand $f \ge 0$ ?`, a: r`Car $X \mapsto \int_a^X f$ est croissante : elle a une limite finie si et seulement si elle est majorée.` },
      { q: r`Une intégrale absolument convergente est-elle convergente ?`, a: r`Oui, et $\left|\int f\right| \le \int |f|$. On le démontre avec $f = f^+ - f^-$.` },
      { q: r`Donner un exemple d'intégrale semi-convergente.`, a: r`$\int_1^{+\infty} \frac{\sin t}{t}\, dt$ : elle converge (intégration par parties), mais $\int_1^{+\infty} \frac{|\sin t|}{t}\, dt$ diverge.` },
      { q: r`Comment montrer rapidement que $\int_0^{+\infty} t^n e^{-t}\, dt$ converge ?`, a: r`$t^2 \times t^n e^{-t} \to 0$, donc $t^n e^{-t} \le \frac{1}{t^2}$ pour $t$ grand ; on compare à une intégrale de Riemann.` },
      { q: r`Quand $\int_e^{+\infty} \frac{dt}{t^\alpha(\ln t)^\beta}$ converge-t-elle ?`, a: r`Si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$.` },
      { q: r`Quelle hypothèse faut-il vérifier avant une intégration par parties sur $[a ; +\infty[$ ?`, a: r`Le crochet $u(t)v(t)$ a une limite finie en $+\infty$.` },
      { q: r`Si $\int_0^{+\infty} f$ converge, a-t-on $f(t) \to 0$ ?`, a: r`Pas forcément : $\int_0^{+\infty} \sin(t^2)\, dt$ converge et $\sin(t^2)$ n'a pas de limite.` }
    ]
  };
})();
