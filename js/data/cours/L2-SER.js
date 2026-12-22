/**
 * Cours L2-SER : séries numériques. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L2-SER'] = {
    title: r`L2-SER : Séries numériques réelles et complexes`,
    domain: 'Analyse Réelle & Complexe',
    intro: r`On ajoute $\frac{1}{2}$, puis $\frac{1}{4}$, puis $\frac{1}{8}$, et ainsi de suite : le total s'approche de $1$ sans jamais le dépasser. Avec $1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \dots$, au contraire, le total finit par dépasser n'importe quel nombre.

**La question du chapitre :** comment savoir si une somme infinie a une valeur finie, le plus souvent sans pouvoir la calculer ? Il existe pour cela quelques critères. Le plus important est de savoir **lequel choisir**.`,
    prerequis: [
      { id: 'L1-SUI', pour: 'suites monotones, suites adjacentes, limites' },
      { id: 'L1-CNT', pour: 'équivalents, notations $o$ et $O$' },
      { id: 'L1-TAY', pour: 'développements limités usuels' },
      { id: 'L1-INT', pour: 'intégrale sur un segment' }
    ],
    objectives: [
      r`Dire si une série converge, à partir de ses sommes partielles.`,
      r`Calculer la somme d'une série géométrique ou télescopique.`,
      r`Comparer une série à termes positifs à une série de Riemann ou à une intégrale.`,
      r`Appliquer la règle de d'Alembert et la règle de Cauchy, et savoir quand elles ne concluent pas.`,
      r`Utiliser la convergence absolue et le critère des séries alternées.`,
      r`Étudier une série de signe quelconque avec un développement asymptotique.`
    ],
    keyPoints: [
      {
        title: r`1. Que veut dire « une série converge » ?`,
        content: r`Dans tout le chapitre, $(u_n)$ est une suite de nombres réels ou complexes.

:::idee
On ne peut pas additionner une infinité de nombres d'un seul coup. On additionne donc les premiers termes, un de plus à chaque fois, et on regarde si le total a une limite.
:::

:::definition Série, sommes partielles
La **série** de terme général $u_n$, notée $\sum u_n$, est étudiée avec ses **sommes partielles**
$$S_n = \sum_{k=0}^{n} u_k = u_0 + u_1 + \dots + u_n.$$
• La série **converge** si la suite $(S_n)$ a une limite **finie** $S$. Cette limite est la **somme** de la série, notée $\sum_{n=0}^{+\infty} u_n$.
• Sinon, la série **diverge**.
:::

:::definition Reste
Si la série converge, son **reste** de rang $n$ est $R_n = S - S_n = \sum_{k=n+1}^{+\infty} u_k$. Il tend vers $0$ : c'est l'erreur commise quand on s'arrête à $S_n$.
:::

:::exemple
Pour $u_n = \frac{1}{2^n}$ : $S_0 = 1$, $S_1 = 1{,}5$, $S_2 = 1{,}75$, et plus généralement $S_n = 2 - \frac{1}{2^n}$. La série converge, sa somme est $2$ et son reste est $R_n = \frac{1}{2^n}$.
:::

:::propriete Condition nécessaire
Si $\sum u_n$ converge, alors $u_n \to 0$.
:::

:::demonstration
Pour $n \ge 1$, $u_n = S_n - S_{n-1}$. Les deux suites $(S_n)$ et $(S_{n-1})$ ont la même limite $S$, donc $u_n \to S - S = 0$.
:::

Si $u_n$ ne tend pas vers $0$, la série diverge : on dit qu'elle **diverge grossièrement**. C'est toujours la première chose à vérifier.

:::attention La réciproque est fausse
$\frac{1}{n} \to 0$, et pourtant la série $\sum \frac{1}{n}$ diverge (partie 4). Un terme général qui tend vers $0$ ne prouve **rien**.
:::

:::propriete Opérations
Si $\sum u_n$ et $\sum v_n$ convergent et si $\lambda$ est un scalaire, alors $\sum (u_n + \lambda v_n)$ converge et sa somme est $\sum u_n + \lambda \sum v_n$.

Conséquence : convergente $+$ divergente $=$ divergente.
:::

:::question Les premiers termes ont-ils une influence sur la convergence ? Et sur la somme ?
Changer les $1\,000$ premiers termes ajoute la même constante à toutes les sommes partielles suivantes. La **nature** de la série ne change donc pas, mais sa **somme** change.
:::`
      },
      {
        title: r`2. Deux familles dont on sait calculer la somme`,
        content: r`La plupart du temps, on ne sait pas calculer une somme infinie. Il y a deux exceptions à connaître.

:::theoreme Séries géométriques
Soit $q \in \mathbb{C}$. La série $\sum q^n$ converge si et seulement si $|q| < 1$. Dans ce cas,
$$\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q}, \quad \sum_{n=p}^{+\infty} q^n = \frac{q^p}{1 - q}.$$
:::

:::demonstration
1. Si $|q| \ge 1$, alors $|q^n| \ge 1$ : le terme général ne tend pas vers $0$, la série diverge grossièrement.
2. Si $|q| < 1$, alors $S_n = \frac{1 - q^{n+1}}{1 - q}$ et $q^{n+1} \to 0$, donc $S_n \to \frac{1}{1 - q}$.
3. Pour la seconde formule, on met $q^p$ en facteur.
:::

:::exemple Raison négative, puis complexe
• $\sum_{n=0}^{+\infty} \left(-\frac{1}{3}\right)^n = \frac{1}{1 + 1/3} = \frac{3}{4}$.
• Pour $q = \frac{1 + i}{2}$ : $|q| = \frac{\sqrt{2}}{2} < 1$, et la somme vaut $\frac{1}{1 - q} = \frac{2}{1 - i} = 1 + i$.
:::

La seconde famille repose sur une simplification en chaîne.

:::propriete Séries télescopiques
La série $\sum (a_{n+1} - a_n)$ converge si et seulement si la suite $(a_n)$ a une limite finie $\ell$. Sa somme à partir du rang $p$ est alors $\ell - a_p$.
:::

:::demonstration
Dans $(a_{p+1} - a_p) + (a_{p+2} - a_{p+1}) + \dots + (a_{n+1} - a_n)$, tous les termes intermédiaires s'annulent deux à deux. Il reste $a_{n+1} - a_p$.
:::

:::exemple
Pour $n \ge 1$, $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$. Donc
$$\sum_{n=1}^{N} \frac{1}{n(n+1)} = 1 - \frac{1}{N+1} \longrightarrow 1.$$
La série converge et sa somme est $1$.
:::

:::question La série $\sum \ln\left(1 + \frac{1}{n}\right)$ converge-t-elle ?
Non. $\ln\left(1 + \frac{1}{n}\right) = \ln(n + 1) - \ln n$ : la série est télescopique et $S_N = \ln(N + 1) \to +\infty$. Pourtant, son terme général tend vers $0$.
:::`
      },
      {
        title: r`3. Termes positifs : comparer à une série connue`,
        content: r`:::idee
Quand tous les termes sont positifs, les sommes partielles ne font qu'augmenter. Il n'y a que deux possibilités : elles se stabilisent, ou elles tendent vers $+\infty$.
:::

:::propriete
Si $u_n \ge 0$ pour tout $n$, alors $\sum u_n$ converge si et seulement si la suite $(S_n)$ est **majorée**.
:::

On n'a donc pas besoin de calculer la somme : il suffit de la majorer.

:::theoreme Trois façons de comparer
Soient $(u_n)$ et $(v_n)$ deux suites **positives** à partir d'un certain rang.
1. **Inégalité.** Si $u_n \le v_n$ à partir d'un certain rang et si $\sum v_n$ converge, alors $\sum u_n$ converge.
2. **Domination.** Si $u_n = O(v_n)$ et si $\sum v_n$ converge, alors $\sum u_n$ converge.
3. **Équivalent.** Si $u_n \sim v_n$, alors $\sum u_n$ et $\sum v_n$ sont de **même nature**.
:::

:::demonstration
1. À partir du rang $N$, $\sum_{k=N}^n u_k \le \sum_{k=N}^n v_k \le \sum_{k=N}^{+\infty} v_k$. Les sommes partielles de $\sum u_n$ sont majorées.
2. Il existe $M$ tel que $0 \le u_n \le M v_n$ à partir d'un certain rang. On applique le point 1 à la suite $(M v_n)$.
3. Comme $\frac{u_n}{v_n} \to 1$, on a $\frac{1}{2} v_n \le u_n \le 2 v_n$ à partir d'un certain rang. On applique le point 1 dans les deux sens.
:::

Dans le point 1, on lit aussi la contraposée : si $\sum u_n$ diverge, alors $\sum v_n$ diverge.

:::exemple
$u_n = \frac{n + 3}{2^n\,(n + 1)}$ est positif et équivalent à $\frac{1}{2^n}$. La série géométrique $\sum \frac{1}{2^n}$ converge, donc $\sum u_n$ converge.
:::

:::attention
Ces trois critères exigent des termes de **signe constant** à partir d'un certain rang. Si les termes sont tous négatifs, on les applique à $-u_n$. Si le signe change, ils sont faux : voir la partie 8.
:::

:::question On sait que $0 \le u_n \le v_n$ et que $\sum v_n$ diverge. Que peut-on dire de $\sum u_n$ ?
Rien. Avec $v_n = 1$, la suite $u_n = \frac{1}{2^n}$ donne une série convergente et $u_n = 1$ une série divergente. Majorer par une série divergente n'apporte aucune information.
:::`
      },
      {
        title: r`4. Comparer à une intégrale : les séries de Riemann`,
        content: r`Il nous faut une collection de séries de référence. Une intégrale, plus facile à calculer qu'une somme, va la fournir.

<svg class="geo-svg-figure" viewBox="0 0 410 216" width="410" height="216" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe décroissante de f(t) = 1/t. Sous la courbe, des rectangles de largeur 1 : entre 1 et 2 le rectangle a pour hauteur f(2), entre 2 et 3 il a pour hauteur f(3), et ainsi de suite. Leur aire totale est inférieure à l'aire sous la courbe." xmlns="http://www.w3.org/2000/svg"><rect x="88" y="115" width="58" height="75" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="146" y="140" width="58" height="50" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="204" y="152.5" width="58" height="37.5" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="262" y="160" width="58" height="30" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><rect x="320" y="165" width="58" height="25" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1"/><line x1="20" y1="190" x2="394.4" y2="190" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="400,190 392.7,193.3 392.7,186.7" fill="var(--text-muted, #64748b)"/><line x1="30" y1="200" x2="30" y2="17.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="30,12 33.3,19.3 26.7,19.3" fill="var(--text-muted, #64748b)"/><polyline points="82.2,23.3 89.2,42.9 96.1,58.4 103.1,71 110,81.3 117,90 124,97.4 130.9,103.8 137.9,109.4 144.8,114.2 151.8,118.6 158.8,122.4 165.7,125.9 172.7,129 179.6,131.9 186.6,134.4 193.6,136.8 200.5,139 207.5,141 214.4,142.8 221.4,144.5 228.4,146.1 235.3,147.6 242.3,149 249.2,150.3 256.2,151.5 263.2,152.7 270.1,153.8 277.1,154.8 284,155.8 291,156.7 298,157.5 304.9,158.4 311.9,159.1 318.8,159.9 325.8,160.6 332.8,161.3 339.7,161.9 346.7,162.5 353.6,163.1 360.6,163.7 367.6,164.2 374.5,164.7 381.5,165.2 388.4,165.7 395.4,166.2" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><line x1="88" y1="187" x2="88" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="88" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><line x1="146" y1="187" x2="146" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="146" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><line x1="204" y1="187" x2="204" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="204" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><line x1="262" y1="187" x2="262" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="262" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><line x1="320" y1="187" x2="320" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="320" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><line x1="378" y1="187" x2="378" y2="193" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="378" y="208" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">6</text><text x="117" y="160" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">f(2)</text><text x="175" y="172" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">f(3)</text><text x="233" y="178" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">f(4)</text><text x="131.5" y="73" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">y = f(t)</text></svg>

Le rectangle de base $[1 ; 2]$ et de hauteur $f(2)$ a pour aire $f(2)$ : il est sous la courbe. La somme $f(2) + f(3) + \dots$ est donc inférieure à l'aire sous la courbe.

:::theoreme Comparaison série-intégrale
Soit $f : [n_0 ; +\infty[ \to \mathbb{R}_+$ continue par morceaux, **positive** et **décroissante**. Pour $N > n_0$ :
$$\begin{aligned} \sum_{k=n_0+1}^{N} f(k) &\le \int_{n_0}^{N} f(t)\, dt, \\ \int_{n_0}^{N} f(t)\, dt &\le \sum_{k=n_0}^{N-1} f(k). \end{aligned}$$
En particulier, la série $\sum f(n)$ et l'intégrale $\int_{n_0}^{+\infty} f(t)\, dt$ sont de même nature.
:::

:::demonstration
1. Soit $k \ge n_0 + 1$. Pour $t \in [k-1 ; k]$, la décroissance donne $f(k) \le f(t) \le f(k-1)$.
2. On intègre sur $[k-1 ; k]$, de longueur $1$ : $f(k) \le \int_{k-1}^{k} f(t)\, dt \le f(k-1)$.
3. On additionne pour $k$ de $n_0 + 1$ à $N$ (relation de Chasles) : c'est l'encadrement annoncé.
4. Comme $f \ge 0$, les sommes partielles et les intégrales $\int_{n_0}^N f$ augmentent avec $N$. L'encadrement montre que les unes sont majorées si et seulement si les autres le sont.
:::

:::theoreme Séries de Riemann
La série $\sum_{n \ge 1} \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$.
:::

:::demonstration
1. Si $\alpha \le 0$, le terme général $n^{-\alpha}$ ne tend pas vers $0$ : la série diverge.
2. Si $\alpha > 0$, $f(t) = t^{-\alpha}$ est positive et décroissante sur $[1 ; +\infty[$. On calcule donc $\int_1^N t^{-\alpha}\, dt$.
3. Pour $\alpha = 1$, elle vaut $\ln N \to +\infty$ : divergence.
4. Pour $\alpha \neq 1$, elle vaut $\frac{N^{1 - \alpha} - 1}{1 - \alpha}$. Elle est majorée si $\alpha > 1$ et tend vers $+\infty$ si $\alpha < 1$.
:::

:::exemple
• $\sum \frac{1}{n^2}$ converge ($\alpha = 2$) ; $\sum \frac{1}{\sqrt{n}}$ diverge ($\alpha = \frac{1}{2}$) ; $\sum \frac{1}{n}$, la **série harmonique**, diverge ($\alpha = 1$).
• $\frac{n + 5}{n^3 + 2} \sim \frac{1}{n^2}$, terme positif : la série $\sum \frac{n + 5}{n^3 + 2}$ converge.
:::

La série harmonique diverge très lentement. L'encadrement donne $\ln(n + 1) \le \sum_{k=1}^n \frac{1}{k} \le 1 + \ln n$, donc $\sum_{k=1}^n \frac{1}{k} \sim \ln n$.

:::propriete Constante d'Euler
La suite $u_n = \sum_{k=1}^n \frac{1}{k} - \ln n$ converge vers un réel $\gamma \approx 0{,}577$, la **constante d'Euler**. Donc
$$\sum_{k=1}^n \frac{1}{k} = \ln n + \gamma + o(1).$$
:::

:::demonstration
La suite est décroissante : $u_n - u_{n+1} = \int_n^{n+1} \left(\frac{1}{t} - \frac{1}{n+1}\right) dt \ge 0$. Elle est minorée par $0$, car $\sum_{k=1}^n \frac{1}{k} \ge \ln(n+1) > \ln n$. Elle converge donc.
:::

:::propriete Additionner des équivalents
Soient $(u_n)$ et $(v_n)$ **positives** avec $u_n \sim v_n$.
• Si les deux séries convergent, leurs **restes** sont équivalents.
• Si elles divergent, leurs **sommes partielles** sont équivalentes.
:::

:::demonstration
Soit $\varepsilon > 0$. Il existe $N$ tel que $|u_k - v_k| \le \varepsilon v_k$ pour $k \ge N$.
1. **Convergence.** Pour $n \ge N$, on additionne sur $k > n$ : l'écart entre les deux restes est au plus $\varepsilon$ fois le reste de $\sum v_k$.
2. **Divergence.** L'écart entre les sommes partielles est au plus $C + \varepsilon V_n$, où $C$ est une constante et $V_n = \sum_{k \le n} v_k \to +\infty$. Pour $n$ assez grand, $C \le \varepsilon V_n$, et l'écart est au plus $2\varepsilon V_n$.
:::

:::exemple Équivalent d'un reste
$\frac{1}{k^2} \sim \frac{1}{k(k+1)}$, et le reste de la série télescopique $\sum \frac{1}{k(k+1)}$ est $\frac{1}{n+1}$. Donc $\sum_{k=n+1}^{+\infty} \frac{1}{k^2} \sim \frac{1}{n}$.
:::

:::remarque Séries de Bertrand
$\sum_{n \ge 2} \frac{1}{n^\alpha (\ln n)^\beta}$ converge si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$. Par exemple, $\int_2^X \frac{dt}{t \ln t} = \ln(\ln X) - \ln(\ln 2) \to +\infty$, donc $\sum \frac{1}{n \ln n}$ diverge.
:::

:::question La série $\sum \frac{1}{n^{1 + 1/n}}$ est-elle une série de Riemann convergente, puisque $1 + \frac{1}{n} > 1$ ?
Non : l'exposant doit être une **constante**. Ici, $n^{1/n} = e^{(\ln n)/n} \to 1$, donc $\frac{1}{n^{1 + 1/n}} \sim \frac{1}{n}$ et la série diverge.
:::`
      },
      {
        title: r`5. Comparer à une série géométrique : d'Alembert et Cauchy`,
        content: r`Certaines séries ressemblent à une série géométrique : on passe d'un terme au suivant en multipliant par un nombre presque constant. Il suffit alors de regarder ce nombre.

:::theoreme Règle de d'Alembert
Soit $u_n > 0$ tel que $\frac{u_{n+1}}{u_n} \to \ell \in [0 ; +\infty]$.
• Si $\ell < 1$, la série $\sum u_n$ converge.
• Si $\ell > 1$, elle diverge grossièrement.
• Si $\ell = 1$, on ne peut **pas conclure**.
:::

:::demonstration
1. **Cas $\ell < 1$.** On choisit $q$ avec $\ell < q < 1$. À partir d'un rang $N$, $u_{n+1} \le q\, u_n$, donc $u_n \le u_N\, q^{n - N}$. La série géométrique $\sum q^n$ converge, donc $\sum u_n$ aussi.
2. **Cas $\ell > 1$.** À partir d'un rang $N$, $u_{n+1} \ge u_n$. La suite est croissante et strictement positive : elle ne tend pas vers $0$.
:::

:::theoreme Règle de Cauchy
Soit $u_n \ge 0$ tel que $\sqrt[n]{u_n} \to \ell \in [0 ; +\infty]$. Les trois conclusions sont les mêmes.
:::

**Laquelle choisir ?** La règle de d'Alembert pour les factorielles et les produits. La règle de Cauchy quand tout est à la puissance $n$.

:::exemple Une de chaque
• $u_n = \frac{2^n}{n!}$ : $\frac{u_{n+1}}{u_n} = \frac{2}{n+1} \to 0 < 1$. La série converge.
• $u_n = \left(\frac{2n + 1}{3n}\right)^n$ : $\sqrt[n]{u_n} = \frac{2n+1}{3n} \to \frac{2}{3} < 1$. La série converge.
:::

:::contre-exemple Le cas $\ell = 1$
$\frac{1}{n}$ et $\frac{1}{n^2}$ donnent tous les deux un quotient de limite $1$. La première série diverge, la seconde converge. Les règles de d'Alembert et de Cauchy sont donc **inutiles** pour les séries de Riemann.
:::

La règle de d'Alembert donne une nouvelle série de référence.

:::propriete Série exponentielle
Pour tout $z \in \mathbb{C}$, la série $\sum \frac{z^n}{n!}$ converge absolument (partie 6), et $\sum_{n=0}^{+\infty} \frac{z^n}{n!} = e^z$.
:::

En effet, pour $z \neq 0$, le quotient des modules est $\frac{|z|}{n+1} \to 0$. Pour $z$ réel, la valeur de la somme vient de la formule de Taylor ; pour $z$ complexe, elle sert de définition à $e^z$.

:::question On sait seulement que $\frac{u_{n+1}}{u_n} < 1$ pour tout $n$. La série converge-t-elle ?
Pas forcément : pour $u_n = \frac{1}{n}$, ce quotient vaut $\frac{n}{n+1} < 1$, et la série diverge. C'est la **limite** du quotient qui doit être strictement inférieure à $1$.
:::`
      },
      {
        title: r`6. Signe quelconque : la convergence absolue`,
        content: r`Les critères des parties 3 à 5 demandent des termes positifs. Pour s'y ramener, on remplace $u_n$ par $|u_n|$ : valeur absolue pour un réel, module pour un complexe.

:::definition
$\sum u_n$ **converge absolument** si la série à termes positifs $\sum |u_n|$ converge.
:::

:::theoreme
Une série absolument convergente est convergente, et
$$\left|\sum_{n=0}^{+\infty} u_n\right| \le \sum_{n=0}^{+\infty} |u_n|.$$
:::

:::demonstration
1. **Cas réel.** On pose $u_n^+ = \max(u_n, 0)$ et $u_n^- = \max(-u_n, 0)$. Ces nombres sont compris entre $0$ et $|u_n|$, donc $\sum u_n^+$ et $\sum u_n^-$ convergent. Or $u_n = u_n^+ - u_n^-$, donc $\sum u_n$ converge.
2. **Cas complexe.** Les parties réelle et imaginaire de $u_n$ sont majorées en valeur absolue par $|u_n|$. Leurs séries convergent d'après le cas réel, donc $\sum u_n$ aussi.
3. **Inégalité.** On passe à la limite dans $|S_n| \le \sum_{k=0}^n |u_k|$.
:::

:::exemple
• $\sum \frac{\cos n}{n^2}$ : $\left|\frac{\cos n}{n^2}\right| \le \frac{1}{n^2}$, terme d'une série convergente. La série converge absolument, donc converge.
• $\sum \frac{e^{in}}{n^2 + 1}$ (termes complexes) : le module est $\frac{1}{n^2 + 1} \le \frac{1}{n^2}$. Même conclusion.
:::

:::definition Semi-convergence
Une série qui converge sans converger absolument est dite **semi-convergente**.
:::

La partie suivante en donne des exemples.

:::question Pour des termes positifs, quelle différence y a-t-il entre convergence et convergence absolue ?
Aucune, puisque $|u_n| = u_n$. La distinction n'a d'intérêt que si le signe change.
:::`
      },
      {
        title: r`7. Séries alternées`,
        content: r`Une **série alternée** a des termes dont le signe change à chaque fois : $\sum (-1)^n a_n$ avec $a_n \ge 0$. Les termes se compensent, ce qui aide à converger.

<svg class="geo-svg-figure" viewBox="0 0 410 230" width="410" height="230" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Sommes partielles de la série de terme (−1)^(n+1)/n pour n de 1 à 10. Les sommes de rang impair sont au-dessus de ln 2 et descendent, celles de rang pair sont au-dessous et montent. Elles encadrent ln 2, environ 0,69." xmlns="http://www.w3.org/2000/svg"><line x1="35" y1="205" x2="394.4" y2="205" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><polygon points="400,205 392.7,208.3 392.7,201.7" fill="var(--text-muted, #64748b)"/><line x1="45" y1="123.1" x2="385" y2="123.1" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="64,31 98,181 132,81 166,156 200,96 234,146 268,103.1 302,140.6 336,107.3 370,137.3" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><circle cx="64" cy="31" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="64" y1="202" x2="64" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="64" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><circle cx="98" cy="181" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="98" y1="202" x2="98" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="98" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">2</text><circle cx="132" cy="81" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="132" y1="202" x2="132" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="132" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">3</text><circle cx="166" cy="156" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="166" y1="202" x2="166" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="166" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">4</text><circle cx="200" cy="96" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="200" y1="202" x2="200" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="200" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">5</text><circle cx="234" cy="146" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="234" y1="202" x2="234" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="234" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">6</text><circle cx="268" cy="103.1" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="268" y1="202" x2="268" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="268" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">7</text><circle cx="302" cy="140.6" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="302" y1="202" x2="302" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="302" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">8</text><circle cx="336" cy="107.3" r="4" fill="var(--fig-rouge, #dc2626)"/><line x1="336" y1="202" x2="336" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="336" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">9</text><circle cx="370" cy="137.3" r="4" fill="var(--fig-bleu, #2563eb)"/><line x1="370" y1="202" x2="370" y2="208" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><text x="370" y="222" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">10</text><text x="74" y="36" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">S₁ = 1</text><text x="108" y="189" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">S₂ = 0,5</text><text x="140" y="75" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">S₃</text><text x="204" y="88" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-rouge, #dc2626)" text-anchor="start">S₅</text><text x="168" y="173" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-bleu, #2563eb)" text-anchor="start">S₄</text><text x="400" y="85.1" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="var(--fig-vert, #047857)" text-anchor="end">somme : ln 2</text><line x1="362" y1="90.1" x2="372" y2="120.1" stroke="var(--fig-vert, #047857)" stroke-width="1"/></svg>

Sur ce dessin, $u_n = \frac{(-1)^{n+1}}{n}$. Les sommes partielles passent d'un côté à l'autre de la somme, de plus en plus près.

:::theoreme Critère spécial des séries alternées
Si la suite $(a_n)$ est **décroissante** et **tend vers $0$**, alors $\sum (-1)^n a_n$ converge. De plus, pour tout $n$ :
• $|R_n| \le a_{n+1}$ : l'erreur est majorée par le premier terme négligé ;
• $R_n$ a le même signe que ce premier terme négligé, $(-1)^{n+1} a_{n+1}$.
:::

:::demonstration
1. $S_{2n+2} - S_{2n} = a_{2n+2} - a_{2n+1} \le 0$ : la suite $(S_{2n})$ décroît.
2. $S_{2n+3} - S_{2n+1} = a_{2n+2} - a_{2n+3} \ge 0$ : la suite $(S_{2n+1})$ croît.
3. $S_{2n} - S_{2n+1} = a_{2n+1} \to 0$ : les deux suites sont adjacentes. Elles ont la même limite $S$, donc $S_n \to S$.
4. On a $S_{2n+1} \le S \le S_{2n}$, donc $-a_{2n+1} \le R_{2n} \le 0$.
5. De même, $S_{2n+1} \le S \le S_{2n+2}$, donc $0 \le R_{2n+1} \le a_{2n+2}$.
:::

:::exemple La série harmonique alternée
$\frac{1}{n}$ décroît vers $0$, donc $\sum_{n \ge 1} \frac{(-1)^{n+1}}{n}$ converge ; sa somme vaut $\ln 2$. Comme $\sum \frac{1}{n}$ diverge, cette série est **semi-convergente**.
:::

Avec $100$ termes, l'erreur est au plus $\frac{1}{101}$. On le vérifie :` + py(`def somme(N):
    return sum((-1)**(n + 1) / n for n in range(1, N + 1))

print(somme(100))  # 0.68817...
print(somme(101))  # 0.69807...  ln(2) = 0.69314... est entre les deux`) + r`:::contre-exemple Sans la décroissance, c'est faux
Pour $n \ge 2$, $a_n = \frac{1}{\sqrt{n}} + \frac{(-1)^n}{n}$ est positif et tend vers $0$, mais n'est pas décroissant. Or $(-1)^n a_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}$ : la première partie donne une série convergente, la seconde une série divergente. La série $\sum (-1)^n a_n$ **diverge**.
:::

:::question Combien de termes de $\sum_{n \ge 1} \frac{(-1)^{n+1}}{n^2}$ suffisent pour connaître la somme à $10^{-4}$ près ?
Il suffit que le premier terme négligé soit au plus $10^{-4}$ : $\frac{1}{(N+1)^2} \le 10^{-4}$, soit $N \ge 99$. Il faut $99$ termes. Pour la même précision avec $\frac{(-1)^{n+1}}{n}$, il en faudrait $9\,999$.
:::`
      },
      {
        title: r`8. Quand rien ne s'applique directement : développer`,
        content: r`Le signe change, il n'y a pas de convergence absolue et le critère des séries alternées ne s'applique pas. On découpe alors le terme général en morceaux connus.

:::propriete Découper le terme général
On écrit $u_n = v_n + w_n + O\left(\frac{1}{n^\beta}\right)$ avec $\beta > 1$, où $\sum v_n$ converge par le critère des séries alternées et où $w_n$ est de signe constant. Alors $\sum u_n$ et $\sum w_n$ sont de **même nature**.
:::

En effet, $\sum v_n$ converge, et la série du $O\left(\frac{1}{n^\beta}\right)$ converge absolument par comparaison à une série de Riemann. Tout dépend donc de $\sum w_n$.

:::exemple
$u_n = \frac{(-1)^n}{\sqrt{n} + (-1)^n}$ pour $n \ge 2$. Avec $\frac{1}{1 + x} = 1 - x + O(x^2)$ et $x = \frac{(-1)^n}{\sqrt{n}}$ :
$$\begin{aligned} u_n &= \frac{(-1)^n}{\sqrt{n}} \times \frac{1}{1 + x} \\ &= \frac{(-1)^n}{\sqrt{n}} - \frac{1}{n} + O\left(\frac{1}{n^{3/2}}\right). \end{aligned}$$
Ici $w_n = -\frac{1}{n}$ et $\sum \frac{1}{n}$ diverge : la série $\sum u_n$ **diverge**.
:::

:::attention Le piège des équivalents
Dans cet exemple, $u_n \sim \frac{(-1)^n}{\sqrt{n}}$, et $\sum \frac{(-1)^n}{\sqrt{n}}$ converge. Pourtant $\sum u_n$ diverge. Avec un signe variable, un équivalent ne dit **rien** de la nature de la série.
:::

**Choisir son critère, dans l'ordre :**

| Ce qu'on observe | Ce qu'on fait |
|:---|:---|
| $u_n$ ne tend pas vers $0$ | La série diverge, c'est fini |
| $q^n$, ou une différence $a_{n+1} - a_n$ | Série géométrique ou télescopique : on calcule |
| Termes positifs, fractions, racines, $\ln$ | Équivalent, puis séries de Riemann |
| Factorielles, puissances $n$-ièmes | Règle de d'Alembert ou de Cauchy |
| Signe variable | On étudie d'abord $\sum \lvert u_n \rvert$ |
| Pas de convergence absolue, signe alterné | Critère des séries alternées |
| Aucun cas précédent | Développement asymptotique |

:::question Peut-on dire que $\sum \frac{(-1)^n}{n + \cos n}$ converge parce que $\frac{(-1)^n}{n + \cos n} \sim \frac{(-1)^n}{n}$ ?
Le raisonnement est faux, même si la conclusion est vraie. La bonne justification est
$$\frac{(-1)^n}{n + \cos n} = \frac{(-1)^n}{n} + O\left(\frac{1}{n^2}\right),$$
somme du terme d'une série alternée convergente et du terme d'une série absolument convergente.
:::`
      },
      {
        title: r`9. Changer l'ordre des termes : familles sommables et produit`,
        content: r`Dans une somme finie, l'ordre des termes ne compte pas. Dans une somme infinie, il peut compter !

:::contre-exemple Le même stock de nombres, une autre somme
$1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots = \ln 2$. On prend les mêmes termes dans un autre ordre, un positif puis deux négatifs :
$$\begin{aligned} &\left(1 - \tfrac{1}{2}\right) - \tfrac{1}{4} + \left(\tfrac{1}{3} - \tfrac{1}{6}\right) - \tfrac{1}{8} + \dots \\ &= \tfrac{1}{2} - \tfrac{1}{4} + \tfrac{1}{6} - \tfrac{1}{8} + \dots = \tfrac{1}{2} \ln 2. \end{aligned}$$
:::

Cela n'arrive que pour les séries **semi-convergentes**. La bonne hypothèse est la suivante.

:::definition Famille sommable
Soit $I$ un ensemble fini ou dénombrable (par exemple $\mathbb{N}$ ou $\mathbb{N}^2$).
• Si $u_i \ge 0$ pour tout $i$, la somme $\sum_{i \in I} u_i$ est la borne supérieure des sommes **finies** de termes $u_i$. Elle vaut éventuellement $+\infty$.
• Une famille $(u_i)_{i \in I}$ de nombres complexes est **sommable** si $\sum_{i \in I} |u_i| < +\infty$.
:::

Pour $I = \mathbb{N}$, « sommable » veut dire « série absolument convergente ».

:::theoreme Ce que permet la sommabilité (admis)
Si la famille est **positive**, ou si elle est **sommable** :
1. on peut additionner les termes dans **n'importe quel ordre** ;
2. on peut les regrouper **par paquets** : additionner dans chaque paquet, puis additionner les résultats ;
3. pour une famille à deux indices, on peut échanger les sommes :
$$\sum_{p} \sum_{q} u_{p,q} = \sum_{q} \sum_{p} u_{p,q}.$$
:::

Pour une famille positive, ces égalités ont un sens même si la somme vaut $+\infty$.

:::exemple Échanger deux sommes
On calcule $A = \sum_{k \ge 1} \frac{k}{2^k}$. On écrit $\frac{k}{2^k} = \sum_{n=1}^{k} \frac{1}{2^k}$, puis on échange (termes positifs, $1 \le n \le k$) :
$$A = \sum_{n=1}^{+\infty} \sum_{k=n}^{+\infty} \frac{1}{2^k} = \sum_{n=1}^{+\infty} \frac{1}{2^{n-1}} = 2.$$
:::

Le regroupement par paquets donne aussi la formule du produit de deux séries.

:::theoreme Produit de Cauchy
Si $\sum a_n$ et $\sum b_n$ convergent **absolument**, on pose $c_n = \sum_{k=0}^{n} a_k b_{n-k}$. Alors $\sum c_n$ converge absolument et
$$\sum_{n=0}^{+\infty} c_n = \left(\sum_{n=0}^{+\infty} a_n\right) \left(\sum_{n=0}^{+\infty} b_n\right).$$
:::

:::demonstration
1. La famille $(a_p b_q)$ indexée par $\mathbb{N}^2$ est sommable : $\sum_p \sum_q |a_p|\,|b_q| = \sum_p |a_p| \times \sum_q |b_q| < +\infty$.
2. En additionnant d'abord sur $q$, puis sur $p$, on trouve le produit des deux sommes.
3. En regroupant par paquets les couples tels que $p + q = n$, on trouve $\sum_n c_n$. Les deux résultats sont égaux.
4. De plus, $|c_n| \le \sum_{p + q = n} |a_p|\,|b_q|$, terme d'une série convergente : la convergence est absolue.
:::

:::exemple Série géométrique dérivée
Pour $|x| < 1$, on multiplie $\sum x^n$ par elle-même : $c_n = \sum_{k=0}^n x^k x^{n-k} = (n + 1) x^n$. Donc
$$\sum_{n=0}^{+\infty} (n + 1) x^n = \frac{1}{(1 - x)^2}.$$
On en déduit $\sum_{n \ge 1} n x^n = \frac{x}{(1 - x)^2}$, puis (admis) $\sum_{n \ge 1} n^2 x^n = \frac{x(1 + x)}{(1 - x)^3}$.
:::

Ces formules s'obtiennent aussi en dérivant $\sum x^n$ terme à terme : c'est justifié en L3-SER, avec les séries entières.

:::contre-exemple Sans convergence absolue
Le produit de Cauchy de $\sum \frac{(-1)^n}{\sqrt{n + 1}}$ par elle-même diverge grossièrement. Comme $\sqrt{(k+1)(n-k+1)} \le \frac{n+2}{2}$,
$$\begin{aligned} |c_n| &= \sum_{k=0}^{n} \frac{1}{\sqrt{(k+1)(n-k+1)}} \\ &\ge \frac{2(n+1)}{n+2} \ge 1. \end{aligned}$$
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Appliquer la règle de d\'Alembert',
        example: r`Déterminer la nature de $\sum_{n \ge 1} \frac{3^n}{n!}$.`,
        steps: [
          r`**Vérifier le signe.** $u_n = \frac{3^n}{n!} > 0$ pour tout $n$ : la règle s'applique.`,
          r`**Écrire le quotient et simplifier.** $\frac{u_{n+1}}{u_n} = \frac{3^{n+1}}{(n+1)!} \times \frac{n!}{3^n} = \frac{3}{n+1}$, car $(n+1)! = (n+1) \times n!$.`,
          r`**Passer à la limite.** $\frac{3}{n+1} \to 0$, et $0 < 1$.`,
          r`**Conclusion.** La série converge. Sa somme est ici connue : $e^3 - 1$, la série exponentielle privée de son terme de rang $0$.`
        ]
      },
      {
        title: 'Méthode : Étudier une série à termes positifs avec un équivalent',
        example: r`Déterminer la nature de $\sum_{n \ge 1} \left(1 - \cos\frac{1}{n}\right)$ et de $\sum_{n \ge 2} \frac{\sqrt{n + 1} - \sqrt{n}}{\ln n}$.`,
        steps: [
          r`**Signe.** Les deux termes généraux sont positifs : on peut utiliser un équivalent.`,
          r`**Première série.** $1 - \cos x \sim \frac{x^2}{2}$ en $0$, donc $1 - \cos\frac{1}{n} \sim \frac{1}{2n^2}$. La série de Riemann $\sum \frac{1}{n^2}$ converge : la série **converge**.`,
          r`**Seconde série, équivalent.** $\sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}} \sim \frac{1}{2\sqrt{n}}$, donc $u_n \sim \frac{1}{2\sqrt{n} \ln n}$.`,
          r`**Seconde série, comparaison.** $\frac{\sqrt{n}}{\ln n} \to +\infty$, donc $\frac{1}{\sqrt{n} \ln n} \ge \frac{1}{n}$ à partir d'un certain rang. Comme $\sum \frac{1}{n}$ diverge, la série **diverge**.`,
          r`**Rédaction.** On écrit toujours « termes positifs » avant d'utiliser un équivalent.`
        ]
      },
      {
        title: 'Méthode : Utiliser un développement asymptotique (signe non constant)',
        example: r`Déterminer la nature de $\sum_{n \ge 2} \ln\left(1 + \frac{(-1)^n}{\sqrt{n}}\right)$.`,
        steps: [
          r`**Développer.** $\ln(1 + x) = x - \frac{x^2}{2} + O(x^3)$ avec $x = \frac{(-1)^n}{\sqrt{n}} \to 0$ donne $u_n = \frac{(-1)^n}{\sqrt{n}} - \frac{1}{2n} + O\left(\frac{1}{n^{3/2}}\right)$.`,
          r`**Premier morceau.** $\sum \frac{(-1)^n}{\sqrt{n}}$ converge : série alternée, et $\frac{1}{\sqrt{n}}$ décroît vers $0$.`,
          r`**Dernier morceau.** $\sum O\left(\frac{1}{n^{3/2}}\right)$ converge absolument (Riemann, $\frac{3}{2} > 1$).`,
          r`**Morceau restant.** $\sum \frac{1}{2n}$ diverge (série harmonique).`,
          r`**Conclusion.** Deux séries convergentes et une divergente : $\sum u_n$ **diverge**, bien que $u_n \sim \frac{(-1)^n}{\sqrt{n}}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une somme télescopique',
        example: r`Justifier la convergence et calculer $\sum_{n=1}^{+\infty} \frac{1}{n(n+2)}$.`,
        steps: [
          r`**Convergence.** $\frac{1}{n(n+2)} \sim \frac{1}{n^2}$, termes positifs : la série converge.`,
          r`**Décomposer en éléments simples.** $\frac{1}{n(n+2)} = \frac{1}{2}\left(\frac{1}{n} - \frac{1}{n+2}\right)$. Contrôle : $\frac{(n+2) - n}{2n(n+2)} = \frac{1}{n(n+2)}$.`,
          r`**Additionner jusqu'à $N$.** Tout se simplifie, sauf les deux premiers et les deux derniers termes : $S_N = \frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{N+1} - \frac{1}{N+2}\right)$.`,
          r`**Passer à la limite.** $S = \frac{1}{2} \times \frac{3}{2} = \frac{3}{4}$.`,
          r`**Attention.** On ne coupe pas la somme infinie en deux : $\sum \frac{1}{n}$ et $\sum \frac{1}{n+2}$ divergent. On travaille avec la somme finie $S_N$.`
        ]
      },
      {
        title: 'Méthode : Encadrer un reste par une intégrale',
        example: r`Encadrer le reste $R_N = \sum_{n=N+1}^{+\infty} \frac{1}{n^2}$. Combien de termes suffisent pour une erreur d'au plus $10^{-2}$ ?`,
        steps: [
          r`**Fonction.** $f(t) = \frac{1}{t^2}$ est positive et décroissante sur $[1 ; +\infty[$.`,
          r`**Encadrer chaque terme.** Pour $n \ge 2$ : $\int_n^{n+1} \frac{dt}{t^2} \le \frac{1}{n^2} \le \int_{n-1}^{n} \frac{dt}{t^2}$.`,
          r`**Additionner pour $n \ge N + 1$.** $\int_{N+1}^{+\infty} \frac{dt}{t^2} \le R_N \le \int_N^{+\infty} \frac{dt}{t^2}$, c'est-à-dire $\frac{1}{N+1} \le R_N \le \frac{1}{N}$.`,
          r`**Conclusion.** $N = 100$ termes suffisent. L'encadrement donne aussi $R_N \sim \frac{1}{N}$ : on ne peut pas faire beaucoup mieux.`
        ]
      }
    ],
    traps: [
      r`Conclure que $\sum u_n$ converge parce que $u_n \to 0$. La série harmonique est le contre-exemple à retenir.`,
      r`Utiliser un équivalent quand le signe change : $\frac{(-1)^n}{\sqrt{n}} + \frac{1}{n} \sim \frac{(-1)^n}{\sqrt{n}}$, mais la première série diverge et la seconde converge.`,
      r`Conclure avec la règle de d'Alembert quand la limite du quotient vaut $1$ : $\sum \frac{1}{n}$ diverge, $\sum \frac{1}{n^2}$ converge.`,
      r`Oublier de vérifier la **décroissance** dans le critère des séries alternées (contre-exemple de la partie 7).`,
      r`Se tromper d'indice de départ : $\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q}$, mais $\sum_{n=1}^{+\infty} q^n = \frac{q}{1 - q}$.`,
      r`Confondre le terme général et la somme : « $u_n$ converge vers $0$ » et « $\sum u_n$ converge » sont deux affirmations très différentes.`,
      r`Écrire $\sum_{n=0}^{+\infty} u_n$ avant d'avoir prouvé la convergence : ce symbole désigne un nombre, qui n'existe que si la série converge.`
    ],
    recap: [
      r`$\sum u_n$ converge si ses sommes partielles $S_n$ ont une limite finie. Alors $u_n \to 0$, mais la réciproque est fausse.`,
      r`$\sum q^n$ converge si et seulement si $|q| < 1$, et $\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q}$.`,
      r`$\sum \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$.`,
      r`Termes **positifs** : si $u_n \sim v_n$, les deux séries sont de même nature.`,
      r`D'Alembert : si $\frac{u_{n+1}}{u_n} \to \ell$, convergence pour $\ell < 1$, divergence pour $\ell > 1$, rien pour $\ell = 1$.`,
      r`La convergence absolue entraîne la convergence.`,
      r`Série alternée : si $(a_n)$ décroît vers $0$, $\sum (-1)^n a_n$ converge et $|R_n| \le a_{n+1}$.`,
      r`On peut changer l'ordre des termes ou les regrouper si la série est à termes positifs ou absolument convergente.`,
      r`$\sum_{n=0}^{+\infty} \frac{z^n}{n!} = e^z$ pour tout $z \in \mathbb{C}$.`
    ],
    flashcards: [
      { q: r`Pour quels $\alpha$ la série de Riemann $\sum \frac{1}{n^\alpha}$ converge-t-elle ?`, a: r`Si et seulement si $\alpha > 1$.` },
      { q: r`Que dit la comparaison série-intégrale ?`, a: r`Si $f$ est positive, continue par morceaux et décroissante sur $[n_0 ; +\infty[$, alors $\sum f(n)$ et $\int_{n_0}^{+\infty} f$ sont de même nature.` },
      { q: r`Donner un équivalent de $H_n = \sum_{k=1}^n \frac{1}{k}$.`, a: r`$H_n \sim \ln n$, grâce à l'encadrement $\ln(n+1) \le H_n \le 1 + \ln n$. Plus précisément, $H_n = \ln n + \gamma + o(1)$.` },
      { q: r`Quelle majoration du reste donne le critère des séries alternées ?`, a: r`$|R_n| \le a_{n+1}$, et $R_n$ a le signe du premier terme négligé.` },
      { q: r`Une série absolument convergente est-elle convergente ? Et la réciproque ?`, a: r`Oui. La réciproque est fausse : $\sum \frac{(-1)^n}{n}$ converge sans converger absolument.` },
      { q: r`Que conclut la règle de d'Alembert quand la limite du quotient vaut $1$ ?`, a: r`Rien. Il faut une autre méthode : comparaison, équivalent ou développement.` },
      { q: r`Quelle condition faut-il vérifier avant d'utiliser un équivalent ?`, a: r`Que le terme général est de signe constant à partir d'un certain rang.` },
      { q: r`Quand peut-on changer l'ordre des termes d'une série sans changer sa somme ?`, a: r`Quand les termes sont positifs, ou quand la série converge absolument (famille sommable).` },
      { q: r`Que vaut $\sum_{n=1}^{+\infty} n x^{n-1}$ pour $|x| < 1$ ?`, a: r`$\frac{1}{(1 - x)^2}$, par exemple avec le produit de Cauchy de $\sum x^n$ par elle-même.` }
    ]
  };
})();
