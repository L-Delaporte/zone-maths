/**
 * Cours L1-PRF : douze démonstrations à savoir refaire en L1. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-PRF'] = {
    title: r`L1-PRF : Démonstrations fondamentales de L1 (analyse et algèbre)`,
    level: 'L1',
    intro: r`Voici **douze démonstrations** à savoir refaire en L1. Pour chacune, tu trouveras l'idée, l'énoncé exact, la preuve en étapes, puis ce qui casse quand on enlève une hypothèse. Les plus courtes sont au début.

**Comment travailler ?** Lis l'idée, cache la suite et essaie d'écrire la preuve. Compare ensuite avec les étapes. Il ne faut pas apprendre un texte par cœur : retiens l'idée et l'ordre des étapes, le reste se retrouve.`,
    prerequis: [
      { id: 'L1-LOG', pour: 'raisonnements, quantificateurs, applications' },
      { id: 'L1-SUI', pour: 'limites, suites adjacentes, suites extraites' },
      { id: 'L1-CNT', pour: 'continuité et dérivation' },
      { id: 'L1-APP', pour: 'noyau, image et rang' }
    ],
    objectives: [
      r`Choisir un type de raisonnement : direct, par contraposée, par l'absurde, par récurrence.`,
      r`Rédiger les preuves courtes classiques : $\sqrt{2}$, nombres premiers, unicité de la limite.`,
      r`Démontrer le théorème des valeurs intermédiaires par dichotomie.`,
      r`Construire une suite extraite convergente (Bolzano-Weierstrass).`,
      r`Démontrer les théorèmes de Rolle et des accroissements finis.`,
      r`Démontrer le théorème du rang avec le théorème de la base incomplète.`,
      r`Repérer où sert chaque hypothèse et trouver un contre-exemple quand elle manque.`
    ],
    keyPoints: [
      {
        title: r`1. $\sqrt{2}$ est irrationnel`,
        content: r`:::idee
On suppose que $\sqrt{2}$ est une fraction simplifiée au maximum. On montre alors qu'on peut encore la simplifier par $2$ : c'est absurde.
:::

:::theoreme
Il n'existe pas d'entiers $p$ et $q \neq 0$ tels que $\sqrt{2} = \dfrac{p}{q}$.
:::

:::demonstration par l'absurde
1. **On suppose le contraire.** $\sqrt{2} = \dfrac{p}{q}$ avec $p, q \in \mathbb{N}^*$ et la fraction irréductible. Donc $p^2 = 2q^2$ est pair.
2. **Lemme : si $p^2$ est pair, $p$ est pair.** On prouve la contraposée. Si $p = 2k + 1$, alors $p^2 = 2(2k^2 + 2k) + 1$ est impair.
3. **$q$ est pair aussi.** On écrit $p = 2m$. Alors $4m^2 = 2q^2$, soit $q^2 = 2m^2$. D'après le lemme, $q$ est pair.
4. **Contradiction.** $p$ et $q$ sont tous les deux divisibles par $2$ : la fraction n'était pas irréductible.
:::

:::exemple La même preuve pour $\sqrt{3}$
On remplace « pair » par « multiple de $3$ ». Le lemme devient : si $3$ divise $p^2$, alors $3$ divise $p$. C'est vrai, car $(3k + 1)^2$ et $(3k + 2)^2$ ont pour reste $1$ dans la division par $3$.
:::

:::question Pourquoi la preuve échoue-t-elle pour $\sqrt{4}$ ?
Le lemme devient faux : $4$ divise $2^2$, mais $4$ ne divise pas $2$. Heureusement, car $\sqrt{4} = 2$ est rationnel.
:::`
      },
      {
        title: r`2. Il y a une infinité de nombres premiers`,
        content: r`:::idee
Si l'on croit avoir la liste complète, on fabrique un nombre qu'aucun nombre premier de la liste ne divise.
:::

:::theoreme
L'ensemble des nombres premiers est infini.
:::

:::demonstration par l'absurde
1. On suppose qu'il n'y a que $n$ nombres premiers : $p_1, p_2, \dots, p_n$.
2. On pose $N = p_1p_2 \cdots p_n + 1$. Comme $N \ge 2$, $N$ a au moins un diviseur premier $p$.
3. $p$ est dans la liste, donc $p$ divise le produit $p_1p_2 \cdots p_n$.
4. Alors $p$ divise la différence $N - p_1p_2 \cdots p_n = 1$ : impossible.
:::

:::attention
On ne dit **pas** que $N$ est premier. Par exemple, $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$. On dit seulement que ses diviseurs premiers ne sont pas dans la liste.
:::`
      },
      {
        title: r`3. La somme géométrique`,
        content: r`:::idee
En multipliant la somme par $q$, on décale tous les termes d'un cran. Quand on soustrait, presque tout se détruit.
:::

:::theoreme
Pour $q \neq 1$ (réel ou complexe) et $n \in \mathbb{N}$ : $\ 1 + q + q^2 + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.
:::

:::demonstration directe
1. On pose $S = 1 + q + \dots + q^n$. Alors $qS = q + q^2 + \dots + q^{n+1}$.
2. On soustrait : $S - qS = 1 - q^{n+1}$. Tous les termes de $q$ à $q^n$ se détruisent.
3. On divise par $1 - q$, qui n'est pas nul.
:::

:::exemple
$1 + 2 + 4 + \dots + 2^{10} = \dfrac{1 - 2^{11}}{1 - 2} = 2\,047$. Il y a $n + 1 = 11$ termes. Pour $q = 1$, la formule n'a pas de sens, et la somme vaut $n + 1$.
:::`
      },
      {
        title: r`4. L'inégalité triangulaire`,
        content: r`:::idee
Pour comparer deux nombres positifs, on compare leurs carrés : les valeurs absolues disparaissent.
:::

:::theoreme
Pour tous réels $x$ et $y$, $|x + y| \le |x| + |y|$. Il y a égalité si et seulement si $xy \ge 0$.
:::

:::demonstration
1. $(|x| + |y|)^2 - |x + y|^2 = x^2 + 2|xy| + y^2 - (x^2 + 2xy + y^2) = 2(|xy| - xy)$.
2. Un nombre est toujours inférieur ou égal à sa valeur absolue : $xy \le |xy|$. La différence est donc positive ou nulle.
3. $|x + y|$ et $|x| + |y|$ sont **positifs**, et la fonction carré est strictement croissante sur $[0 ; +\infty[$. L'ordre des carrés est donc l'ordre des nombres.
4. Il y a égalité si et seulement si $|xy| = xy$, c'est-à-dire $xy \ge 0$.
:::

:::attention
L'étape 3 est indispensable. De $a^2 \le b^2$, on ne tire pas $a \le b$ si $b$ peut être négatif : $1^2 \le (-2)^2$, mais $1 > -2$.
:::`
      },
      {
        title: r`5. Une composée injective`,
        content: r`:::idee
Si $f$ envoie deux points au même endroit, $g$ ne peut plus les séparer.
:::

:::theoreme
Soient $f : E \to F$ et $g : F \to G$. Si $g \circ f$ est injective, alors $f$ est injective.
:::

:::demonstration directe
1. Soient $x, x' \in E$ tels que $f(x) = f(x')$. Il faut montrer que $x = x'$.
2. On applique $g$ : $g(f(x)) = g(f(x'))$.
3. $g \circ f$ est injective, donc $x = x'$.
:::

:::contre-exemple $g$ n'est pas forcément injective
$f : [0 ; +\infty[\ \to \mathbb{R}$, $f(x) = x$ et $g : \mathbb{R} \to \mathbb{R}$, $g(y) = y^2$. La composée $x \mapsto x^2$ est injective sur $[0 ; +\infty[$, mais $g(-1) = g(1)$.
:::

:::question Que peut-on dire si $g \circ f$ est surjective ?
$g$ est surjective : tout $z \in G$ s'écrit $z = g(f(x))$, donc $z = g(y)$ avec $y = f(x)$. En revanche, $f$ ne l'est pas forcément.
:::`
      },
      {
        title: r`6. La récurrence, et une fausse preuve célèbre`,
        content: r`:::theoreme Principe de récurrence
Soit $P(n)$ une propriété. Si $P(n_0)$ est vraie, et si, pour **tout** $n \ge n_0$, $P(n)$ entraîne $P(n + 1)$, alors $P(n)$ est vraie pour tout $n \ge n_0$.
:::

:::demonstration
1. Par l'absurde, supposons que l'ensemble $A$ des entiers $n \ge n_0$ tels que $P(n)$ soit fausse n'est pas vide.
2. $A$ a un plus petit élément $m$. Comme $P(n_0)$ est vraie, $m > n_0$.
3. Donc $m - 1 \ge n_0$ et $m - 1 \notin A$ : $P(m - 1)$ est vraie. L'hérédité donne $P(m)$ vraie : contradiction.
:::

:::exemple Une fausse preuve : « tous les chevaux ont la même couleur »
On veut montrer $P(n)$ : dans un groupe de $n$ chevaux, tous ont la même couleur. $P(1)$ est vraie.

**Hérédité proposée.** Dans un groupe de $n + 1$ chevaux, les $n$ premiers ont la même couleur, et les $n$ derniers aussi. Les deux groupes ont des chevaux en commun, donc tous ont la même couleur.
:::

:::question Où est l'erreur ?
Pour passer de $n = 1$ à $n = 2$. Les « premiers » se réduisent au cheval 1, les « derniers » au cheval 2 : les deux groupes n'ont **aucun** cheval en commun. L'hérédité est vraie à partir de $n = 2$, mais $P(2)$ n'est jamais établie.
:::

:::attention
On vérifie toujours l'hérédité pour le **plus petit** rang.
:::`
      },
      {
        title: r`7. Unicité de la limite et limite monotone`,
        content: r`:::theoreme Unicité
Si $u_n \to \ell$ et $u_n \to \ell'$, alors $\ell = \ell'$.
:::

:::idee
À partir d'un certain rang, $u_n$ devrait être très près de $\ell$ et très près de $\ell'$. C'est impossible si ces deux nombres sont éloignés.
:::

:::demonstration par l'absurde
1. Supposons $\ell \neq \ell'$. On choisit $\varepsilon = \dfrac{|\ell - \ell'|}{3} > 0$.
2. Il existe $N_1$ et $N_2$ tels que $|u_n - \ell| \le \varepsilon$ pour $n \ge N_1$ et $|u_n - \ell'| \le \varepsilon$ pour $n \ge N_2$.
3. Pour $n = \max(N_1, N_2)$, l'inégalité triangulaire donne $|\ell - \ell'| \le |\ell - u_n| + |u_n - \ell'| \le 2\varepsilon$.
4. Donc $|\ell - \ell'| \le \dfrac{2}{3}|\ell - \ell'|$ : contradiction.
:::

:::remarque
Pourquoi diviser par $3$ ? Avec des inégalités larges, $\varepsilon = \dfrac{|\ell - \ell'|}{2}$ donnerait seulement $|\ell - \ell'| \le |\ell - \ell'|$ : aucune contradiction. Avec des inégalités strictes, diviser par $2$ suffit.
:::

:::theoreme Limite monotone
Une suite croissante et majorée converge vers $\ell = \sup\{u_n \mid n \in \mathbb{N}\}$.
:::

:::demonstration directe
1. L'ensemble des $u_n$ est non vide et majoré. D'après la propriété de la borne supérieure, $\ell$ existe.
2. Soit $\varepsilon > 0$. $\ell$ est le **plus petit** majorant, donc $\ell - \varepsilon$ n'en est pas un : il existe $N$ tel que $u_N > \ell - \varepsilon$.
3. Pour $n \ge N$, la suite est croissante : $\ell - \varepsilon < u_N \le u_n \le \ell$.
4. Donc $|u_n - \ell| \le \varepsilon$ pour tout $n \ge N$ : $u_n \to \ell$.
:::

:::contre-exemple Sans une des hypothèses
• Croissante, mais pas majorée : $u_n = n$ tend vers $+\infty$.
• Majorée, mais pas croissante : $u_n = (-1)^n$ diverge.
:::`
      },
      {
        title: r`8. Le théorème des valeurs intermédiaires, par dichotomie`,
        content: r`:::idee
$f$ change de signe entre $a$ et $b$. On coupe l'intervalle en deux et on garde une moitié où $f$ change encore de signe. En recommençant, on resserre l'étau sur un zéro.
:::

:::theoreme
Soit $f : [a ; b] \to \mathbb{R}$ **continue**, avec $a < b$ et $f(a)f(b) < 0$. Il existe $c \in\ ]a ; b[$ tel que $f(c) = 0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 290" width="420" height="290" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d’une fonction continue, négative en a et positive en b, qui coupe l’axe en c. Sous la courbe, trois segments de plus en plus courts, chacun moitié du précédent, contiennent tous le point c." xmlns="http://www.w3.org/2000/svg"><line x1="26.4" y1="101.8" x2="396.9" y2="101.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><path d="M42.8,177.9 L48.4,176.6 L54,175.3 L59.7,174 L65.3,172.7 L70.9,171.3 L76.6,170 L82.2,168.6 L87.8,167.3 L93.4,165.9 L99.1,164.5 L104.7,163 L110.3,161.6 L116,160.1 L121.6,158.6 L127.2,157 L132.8,155.4 L138.5,153.8 L144.1,152.2 L149.7,150.5 L155.4,148.7 L161,146.9 L166.6,145.1 L172.2,143.2 L177.9,141.2 L183.5,139.2 L189.1,137.2 L194.8,135.1 L200.4,132.9 L206,130.6 L211.6,128.3 L217.3,125.9 L222.9,123.5 L228.5,121 L234.2,118.4 L239.8,115.7 L245.4,112.9 L251,110.1 L256.7,107.2 L262.3,104.1 L267.9,101 L273.6,97.8 L279.2,94.5 L284.8,91.1 L290.4,87.6 L296.1,84.1 L301.7,80.4 L307.3,76.6 L313,72.6 L318.6,68.6 L324.2,64.5 L329.8,60.2 L335.5,55.9 L341.1,51.4 L346.7,46.8 L352.3,42 L358,37.2 L363.6,32.2 L369.2,27 L374.9,21.8 L380.5,16.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><circle cx="42.8" cy="177.9" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="370.7" cy="25.7" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><line x1="42.8" y1="101.8" x2="42.8" y2="177.9" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="370.7" y1="101.8" x2="370.7" y2="25.7" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="266.5" cy="101.8" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="266.5" y1="110" x2="266.5" y2="272" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="42.8" y1="212" x2="370.7" y2="212" stroke="var(--fig-vert, #047857)" stroke-width="4"/><line x1="42.8" y1="205" x2="42.8" y2="219" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="370.7" y1="205" x2="370.7" y2="219" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="206.7" y1="240" x2="370.7" y2="240" stroke="var(--fig-vert, #047857)" stroke-width="4"/><line x1="206.7" y1="233" x2="206.7" y2="247" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="370.7" y1="233" x2="370.7" y2="247" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="206.7" y1="268" x2="288.7" y2="268" stroke="var(--fig-vert, #047857)" stroke-width="4"/><line x1="206.7" y1="261" x2="206.7" y2="275" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="288.7" y1="261" x2="288.7" y2="275" stroke="var(--fig-vert, #047857)" stroke-width="2"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="42.8" y="93.8" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="370.7" y="120.8" fill="var(--text-main, #0f172a)" text-anchor="middle">b</text><text x="266.5" y="91.8" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">c</text><text x="50.8" y="203" fill="var(--text-main, #0f172a)" font-weight="400">étape 0</text><text x="196.7" y="245" fill="var(--text-main, #0f172a)" text-anchor="end" font-weight="400">étape 1</text><text x="196.7" y="273" fill="var(--text-main, #0f172a)" text-anchor="end" font-weight="400">étape 2</text></g></svg>

:::demonstration
1. **Réduction.** Quitte à remplacer $f$ par $-f$, qui a les mêmes zéros, on suppose $f(a) < 0 < f(b)$.
2. **Construction.** On pose $a_0 = a$ et $b_0 = b$. À l'étape $n$, soit $m = \dfrac{a_n + b_n}{2}$. Si $f(m) \le 0$, on pose $a_{n+1} = m$ et $b_{n+1} = b_n$. Sinon, $a_{n+1} = a_n$ et $b_{n+1} = m$.
3. **Ce qui est conservé.** Par récurrence, $f(a_n) \le 0 \le f(b_n)$ et $b_n - a_n = \dfrac{b - a}{2^n}$.
4. **Convergence.** $(a_n)$ est croissante, $(b_n)$ est décroissante et $b_n - a_n \to 0$. Les suites sont adjacentes : elles ont la même limite $c \in [a ; b]$.
5. **Passage à la limite.** $f$ est continue en $c$, donc $f(a_n) \to f(c)$ et $f(b_n) \to f(c)$. On en tire $f(c) \le 0$ et $f(c) \ge 0$, donc $f(c) = 0$.
6. **Position de $c$.** $f(a) \neq 0$ et $f(b) \neq 0$, donc $c \in\ ]a ; b[$.
:::

:::corollaire
En appliquant ce résultat à $f - k$, on voit que $f$ prend toute valeur $k$ comprise entre $f(a)$ et $f(b)$. L'image d'un intervalle par une fonction continue est donc un intervalle.
:::

:::contre-exemple Sans la continuité
$f(x) = -1$ sur $[0 ; 1[$ et $f(1) = 1$. On a $f(0)f(1) < 0$, mais $f$ ne s'annule pas. L'étape 5 échoue : $a_n \to 1$, $f(a_n) = -1$, mais $f(1) = 1$.
:::

:::question Peut-on écrire « $f(a_n) < 0$ pour tout $n$, donc $f(c) < 0$ » ?
Non. Une inégalité stricte devient **large** à la limite : $-\frac{1}{n} < 0$, mais la limite est $0$.
:::`
      },
      {
        title: r`9. Le théorème de Bolzano-Weierstrass`,
        content: r`:::idee
Une infinité de termes tient dans un segment. Si on le coupe en deux, l'une des moitiés contient encore une infinité de termes. On recommence, en choisissant un terme à chaque étape.
:::

:::theoreme
De toute suite réelle **bornée** $(u_n)$, on peut extraire une suite $(u_{\varphi(k)})$ convergente, avec $\varphi : \mathbb{N} \to \mathbb{N}$ strictement croissante.
:::

:::demonstration
1. **Départ.** Soit $[a_0 ; b_0]$ un segment qui contient tous les $u_n$.
2. **Segments.** Supposons que $[a_k ; b_k]$ contienne $u_n$ pour une infinité d'indices $n$. L'une de ses deux moitiés a la même propriété : sinon, il n'y aurait qu'un nombre fini d'indices en tout. On la note $[a_{k+1} ; b_{k+1}]$.
3. **Indices.** On pose $\varphi(0) = 0$. Une fois $\varphi(k)$ choisi, on prend un indice $\varphi(k + 1) > \varphi(k)$ tel que $u_{\varphi(k+1)} \in [a_{k+1} ; b_{k+1}]$. Il en existe, car il y a une infinité d'indices possibles.
4. **Convergence.** $(a_k)$ est croissante, $(b_k)$ est décroissante et $b_k - a_k = \dfrac{b_0 - a_0}{2^k} \to 0$. Ces suites adjacentes ont une limite commune $\ell$.
5. **Conclusion.** $a_k \le u_{\varphi(k)} \le b_k$, donc $u_{\varphi(k)} \to \ell$ par encadrement.
:::

:::exemple
Pour $u_n = (-1)^n$ sur $[-1 ; 1]$ : la moitié gauche $[-1 ; 0]$ contient tous les termes d'indice impair. On extrait donc une suite constante égale à $-1$ (à partir du deuxième terme).
:::

:::attention
Il faut imposer $\varphi(k + 1) > \varphi(k)$. Sinon, on pourrait reprendre toujours le même terme, et ce ne serait pas une suite extraite.
:::

:::contre-exemple
• Sans « bornée » : $u_n = n$ n'a aucune suite extraite convergente.
• Dans $\mathbb{Q}$, le théorème est faux. La suite $1$ ; $1{,}4$ ; $1{,}41$ ; $1{,}414$… des approximations de $\sqrt{2}$ est bornée, mais aucune suite extraite n'a de limite **rationnelle**. L'étape 4 utilise la propriété de la borne supérieure.
:::`
      },
      {
        title: r`10. Rolle, puis les accroissements finis`,
        content: r`:::idee
Au sommet d'une bosse, la tangente est horizontale. Rolle dit qu'il y a une bosse ou un creux dès que la courbe revient à la même hauteur. Pour les accroissements finis, on penche la figure pour se ramener à Rolle.
:::

:::theoreme Rolle
Soit $f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, avec $f(a) = f(b)$. Il existe $c \in\ ]a ; b[$ tel que $f'(c) = 0$.
:::

:::demonstration
1. **Existence des extremums.** $f$ est continue sur un segment : elle atteint son minimum $m$ et son maximum $M$.
2. **Cas constant.** Si $m = M$, $f$ est constante et tout $c$ convient.
3. **Un extremum intérieur.** Sinon, $m$ ou $M$ est différent de $f(a) = f(b)$. Il est donc atteint en un point $c \in\ ]a ; b[$. On suppose que c'est le maximum ; l'autre cas est identique.
4. **À droite de $c$**, $\dfrac{f(x) - f(c)}{x - c} \le 0$. À la limite, $f'(c) \le 0$.
5. **À gauche de $c$**, le quotient est positif ou nul. À la limite, $f'(c) \ge 0$. Donc $f'(c) = 0$.
:::

:::theoreme Accroissements finis
Soit $f$ continue sur $[a ; b]$ et dérivable sur $]a ; b[$. Il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.
:::

:::demonstration
1. On pose $\tau = \dfrac{f(b) - f(a)}{b - a}$ et $g(x) = f(x) - \tau(x - a)$.
2. $g$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$. De plus, $g(a) = f(a)$ et $g(b) = f(b) - \big(f(b) - f(a)\big) = f(a)$.
3. D'après Rolle, il existe $c$ tel que $g'(c) = 0$, soit $f'(c) = \tau$.
:::

:::corollaire
Sur un intervalle, si $f' \ge 0$, alors $f$ est croissante. Si $|f'| \le k$, alors $|f(x) - f(y)| \le k|x - y|$.
:::

:::contre-exemple Chaque hypothèse sert
• **Pas dérivable en un point** : $|x|$ sur $[-1 ; 1]$ vérifie $f(-1) = f(1)$, mais sa dérivée vaut $-1$ ou $1$.
• **Pas continue au bord** : $f(x) = x$ sur $[0 ; 1[$ et $f(1) = 0$. On a $f(0) = f(1)$, mais $f' = 1$ sur $]0 ; 1[$.
:::

:::question Pourquoi faut-il que $c$ soit un point **intérieur** ?
Pour pouvoir s'approcher de $c$ des deux côtés. Sur $[0 ; 1]$, $f(x) = x$ a son minimum en $0$, et pourtant sa dérivée y vaut $1$ : il n'y a pas de points à gauche de $0$.
:::`
      },
      {
        title: r`11. L'inégalité de Cauchy-Schwarz`,
        content: r`:::idee
$\|u + tv\|^2$ est un trinôme en $t$ qui n'est jamais négatif. Son discriminant ne peut donc pas être strictement positif.
:::

:::theoreme
Pour deux vecteurs $u$ et $v$ du plan ou de l'espace : $|\langle u, v \rangle| \le \|u\| \times \|v\|$, avec égalité si et seulement si $u$ et $v$ sont colinéaires.
:::

:::demonstration
1. **Cas $v = \vec{0}$.** Les deux membres sont nuls, et les vecteurs sont colinéaires.
2. **Le trinôme.** On suppose $v \neq \vec{0}$. Pour $t \in \mathbb{R}$, $P(t) = \|u + tv\|^2 = \|v\|^2t^2 + 2\langle u, v \rangle t + \|u\|^2$.
3. **Son signe.** $P(t) \ge 0$ pour tout $t$, et $\|v\|^2 \neq 0$ : c'est bien un trinôme du second degré. Donc $\Delta = 4\langle u, v \rangle^2 - 4\|u\|^2\|v\|^2 \le 0$. On obtient l'inégalité en prenant la racine carrée.
4. **Égalité.** Elle équivaut à $\Delta = 0$, donc à l'existence de $t_0$ tel que $P(t_0) = 0$, soit $u = -t_0v$.
:::

:::attention
Le cas $v = \vec{0}$ se traite à part : sans lui, $P$ n'est pas du second degré et le discriminant n'a pas de sens.
:::

:::remarque
Les conséquences dans le plan sont au chapitre L1-GEO. Le cas général d'un produit scalaire quelconque est au chapitre L2-PRF : la preuve est exactement la même.
:::`
      },
      {
        title: r`12. Le théorème du rang`,
        content: r`:::idee
On prend une base du noyau et on la complète. Les vecteurs du noyau sont écrasés sur $0$. Les images des vecteurs ajoutés forment une base de l'image.
:::

:::theoreme
Soit $E$ de dimension finie et $u : E \to F$ linéaire. Alors $\dim E = \dim \text{Ker}(u) + \text{rg}(u)$.
:::

:::demonstration
1. **Une base adaptée.** Soit $(e_1, \dots, e_k)$ une base de $\text{Ker}(u)$. Par le théorème de la base incomplète, on la complète en une base $(e_1, \dots, e_n)$ de $E$.
2. **Les vecteurs $u(e_{k+1}), \dots, u(e_n)$ engendrent $\text{Im}(u)$.** Si $x = \displaystyle\sum_{i=1}^{n} \lambda_ie_i$, alors $u(x) = \displaystyle\sum_{i=k+1}^{n} \lambda_iu(e_i)$, car $u(e_i) = 0$ pour $i \le k$.
3. **Ils sont libres.** Supposons $\displaystyle\sum_{i=k+1}^{n} \mu_iu(e_i) = 0$. Le vecteur $v = \displaystyle\sum_{i=k+1}^{n} \mu_ie_i$ vérifie $u(v) = 0$, donc $v \in \text{Ker}(u)$.
4. On écrit $v = \displaystyle\sum_{j=1}^{k} \nu_je_j$. Alors $\displaystyle\sum_{j=1}^{k} \nu_je_j - \sum_{i=k+1}^{n} \mu_ie_i = 0$. La base de $E$ est libre, donc tous les $\mu_i$ sont nuls.
5. **Conclusion.** Ces $n - k$ vecteurs forment une base de $\text{Im}(u)$ : $\text{rg}(u) = n - k$.
:::

:::exemple
$u(x, y, z) = (x - y,\ y - z)$. Le noyau est $\text{Vect}\big((1, 1, 1)\big)$, donc $k = 1$. On complète avec $e_2 = (0, 1, 0)$ et $e_3 = (0, 0, 1)$. Leurs images $(-1, 1)$ et $(0, -1)$ forment une base de $\text{Im}(u) = \mathbb{R}^2$, et $3 = 1 + 2$.
:::

:::corollaire
Si $\dim E = \dim F$ est finie, alors $u$ est injective si et seulement si elle est surjective.
:::

:::remarque Une version géométrique
Si $S$ est un supplémentaire de $\text{Ker}(u)$ dans $E$, alors $u$ réalise un isomorphisme de $S$ sur $\text{Im}(u)$.
:::

:::contre-exemple
• **Dimension infinie** : la dérivation $P \mapsto P'$ sur $\mathbb{R}[X]$ est surjective, mais pas injective.
• **Le noyau et l'image ne sont pas toujours supplémentaires** : pour $u(x, y) = (y, 0)$, les deux sont égaux à $\text{Vect}\big((1, 0)\big)$. La formule reste vraie : $2 = 1 + 1$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Choisir un raisonnement',
        example: r`Pour chaque énoncé, quel raisonnement essayer ? (a) $\sqrt{2} + \sqrt{3}$ est irrationnel. (b) Si $n^2$ est impair, alors $n$ est impair. (c) $2^n \ge n + 1$ pour tout $n \in \mathbb{N}$.`,
        steps: [
          r`**Écrire l'énoncé sous la forme « hypothèses ⟹ conclusion ».** Pour (b) : hypothèse « $n^2$ impair », conclusion « $n$ impair ».`,
          r`**La conclusion est négative (« irrationnel », « n'existe pas », « infini ») : l'absurde.** (a) Si $s = \sqrt{2} + \sqrt{3}$ était rationnel, $s^2 = 5 + 2\sqrt{6}$ le serait aussi, donc $\sqrt{6}$ aussi. On conclut comme pour $\sqrt{2}$.`,
          r`**La négation de la conclusion est plus facile à utiliser : la contraposée.** (b) Si $n = 2k$, alors $n^2 = 4k^2$ est pair.`,
          r`**L'énoncé dépend d'un entier $n$ : la récurrence.** (c) $2^0 = 1 \ge 1$. Si $2^n \ge n + 1$, alors $2^{n+1} \ge 2n + 2 \ge n + 2$.`,
          r`**Conclure en relisant.** Chaque hypothèse a-t-elle servi ? Si l'une d'elles ne sert jamais, il y a sans doute une erreur, ou un énoncé plus fort.`
        ]
      },
      {
        title: 'Méthode : Rédiger une preuve avec epsilon',
        example: r`Montrer que si $u_n \to 0$ et si $(v_n)$ est bornée, alors $u_nv_n \to 0$.`,
        steps: [
          r`**Traduire les hypothèses.** Il existe $M > 0$ tel que $|v_n| \le M$ pour tout $n$. Et pour tout $\varepsilon' > 0$, $|u_n| \le \varepsilon'$ à partir d'un certain rang.`,
          r`**Chercher au brouillon.** On veut $|u_nv_n| \le \varepsilon$. Or $|u_nv_n| \le M|u_n|$. Il suffit d'avoir $|u_n| \le \dfrac{\varepsilon}{M}$.`,
          r`**Rédiger dans l'ordre.** « Soit $\varepsilon > 0$. On applique la définition de $u_n \to 0$ avec $\varepsilon' = \dfrac{\varepsilon}{M} > 0$ : il existe $N$ tel que $|u_n| \le \dfrac{\varepsilon}{M}$ pour $n \ge N$. »`,
          r`**Conclure.** « Pour $n \ge N$, $|u_nv_n| \le M \times \dfrac{\varepsilon}{M} = \varepsilon$. Donc $u_nv_n \to 0$. »`,
          r`**Contrôler.** Le rang $N$ dépend de $\varepsilon$, mais jamais de $n$.`
        ]
      },
      {
        title: 'Méthode : Rédiger une preuve par dichotomie',
        example: r`Approcher le zéro de $f(x) = x^3 + x - 1$ sur $[0 ; 1]$ et écrire la preuve associée.`,
        steps: [
          r`**Fixer les notations.** $f$ est continue, $f(0) = -1 < 0$ et $f(1) = 1 > 0$. On pose $a_0 = 0$ et $b_0 = 1$.`,
          r`**Écrire ce qui est conservé.** $f(a_n) \le 0 \le f(b_n)$ et $b_n - a_n = \dfrac{1}{2^n}$. On le démontre par récurrence.`,
          r`**Faire quelques étapes.** $f(0{,}5) = -0{,}375$ donne $[0{,}5 ; 1]$. $f(0{,}75) \approx 0{,}172$ donne $[0{,}5 ; 0{,}75]$. $f(0{,}625) \approx -0{,}131$ donne $[0{,}625 ; 0{,}75]$.`,
          r`**Passer à la limite.** Les suites sont adjacentes, de limite $c$, et la continuité donne $f(c) = 0$.`,
          r`**Conclure.** Après $n$ étapes, l'erreur est au plus $\dfrac{1}{2^n}$. Ici, $c \approx 0{,}682$.`
        ]
      },
      {
        title: 'Méthode : Trouver l\'erreur dans une démonstration',
        example: r`« Soit $f$ continue sur $]0 ; 1]$. D'après le théorème des bornes atteintes, $f$ est majorée. » Que faut-il en penser ?`,
        steps: [
          r`**Lister les théorèmes cités, avec toutes leurs hypothèses.** Le théorème des bornes atteintes demande une fonction continue sur un **segment** $[a ; b]$.`,
          r`**Vérifier chaque hypothèse dans le contexte.** $]0 ; 1]$ n'est pas un segment : il manque la borne $0$.`,
          r`**Chercher un contre-exemple qui n'a que les hypothèses présentes.** $f(x) = \dfrac{1}{x}$ est continue sur $]0 ; 1]$ et tend vers $+\infty$ en $0$.`,
          r`**Conclure.** L'affirmation est fausse. Il fallait le segment, ou une limite finie en $0$.`
        ]
      }
    ],
    traps: [
      r`Écrire « $f(a_n) < 0$, donc $f(c) < 0$ » : une limite ne conserve que les inégalités **larges**, et il faut que $f$ soit continue en $c$.`,
      r`Dans Bolzano-Weierstrass, oublier $\varphi(k + 1) > \varphi(k)$.`,
      r`Dans Rolle, raisonner sur un extremum situé au bord : l'argument des deux côtés ne marche qu'à l'intérieur.`,
      r`Croire que le noyau et l'image sont toujours supplémentaires.`,
      r`Confondre contraposée et réciproque. La contraposée de « $A$ entraîne $B$ » est « non $B$ entraîne non $A$ ».`,
      r`Dans une récurrence, prouver l'hérédité seulement à partir d'un rang plus grand que l'initialisation.`,
      r`Vérifier un énoncé sur des exemples n'est pas une preuve. Un seul contre-exemple, en revanche, suffit à le réfuter.`
    ],
    recap: [
      r`$\sqrt{2}$ : absurde et parité. Nombres premiers : absurde et $N = p_1 \cdots p_n + 1$.`,
      r`Unicité de la limite : $\varepsilon = \frac{|\ell - \ell'|}{3}$ et inégalité triangulaire.`,
      r`Limite monotone : $\ell - \varepsilon$ n'est pas un majorant.`,
      r`TVI et Bolzano-Weierstrass : on coupe en deux, puis suites adjacentes.`,
      r`Rolle : bornes atteintes, puis signe du taux d'accroissement de chaque côté.`,
      r`Accroissements finis : Rolle appliqué à $f(x) - \frac{f(b) - f(a)}{b - a}(x - a)$.`,
      r`Cauchy-Schwarz : le trinôme $\|u + tv\|^2$ est positif, donc $\Delta \le 0$.`,
      r`Rang : une base du noyau complétée ; les images des vecteurs ajoutés forment une base de l'image.`
    ],
    flashcards: [
      { q: r`Pourquoi peut-on supposer $f(a) < 0 < f(b)$ dans la preuve du TVI ?`, a: r`Si $f(a) > 0 > f(b)$, on applique le résultat à $-f$, qui est continue et a les mêmes zéros que $f$.` },
      { q: r`Quelle est la longueur de $[a_n ; b_n]$ après $n$ étapes de dichotomie sur $[a ; b]$ ?`, a: r`$\frac{b - a}{2^n}$. Elle tend vers $0$ : les suites $(a_n)$ et $(b_n)$ sont adjacentes.` },
      { q: r`Pourquoi peut-on toujours choisir $\varphi(k + 1) > \varphi(k)$ dans la preuve de Bolzano-Weierstrass ?`, a: r`Le segment choisi contient $u_n$ pour une infinité d'indices $n$ : il y en a toujours un plus grand que $\varphi(k)$.` },
      { q: r`Quelle fonction auxiliaire permet de déduire les accroissements finis du théorème de Rolle ?`, a: r`$g(x) = f(x) - \frac{f(b) - f(a)}{b - a}(x - a)$, qui vérifie $g(a) = g(b)$.` },
      { q: r`Dans la preuve du théorème du rang, quelle famille est une base de $\text{Im}(u)$ ?`, a: r`Les images $u(e_{k+1}), \dots, u(e_n)$ des vecteurs ajoutés pour compléter une base $(e_1, \dots, e_k)$ du noyau en une base de $E$.` },
      { q: r`Dans la preuve sur les nombres premiers, $N = p_1 \cdots p_n + 1$ est-il premier ?`, a: r`Pas forcément. On utilise seulement le fait que ses diviseurs premiers ne sont pas dans la liste.` },
      { q: r`Si $g \circ f$ est injective, que peut-on dire de $f$ et de $g$ ?`, a: r`$f$ est injective. $g$ ne l'est pas forcément.` }
    ]
  };
})();
