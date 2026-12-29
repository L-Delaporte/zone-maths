/**
 * Agrégation, chapitre 19 : séries de Fourier et transformation de Fourier.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-19';

  const COURSE = {
    title: 'AG-19 : Séries de Fourier et transformation de Fourier',
    domain: 'Analyse',
    scope: 'both',
    intro: r`Une fonction périodique se décompose en une somme de sinusoïdes, comme un son en harmoniques. La fonction est alors décrite par ses **coefficients**, et la question centrale est : en quel sens la série redonne-t-elle la fonction ?

**À retenir d'emblée :** la réponse dépend de la régularité de la fonction et du mode de convergence choisi. Le chapitre distingue trois théorèmes (Dirichlet, Fejér, Parseval), puis étend l'idée aux fonctions non périodiques avec la transformation de Fourier (externe).`,
    prerequis: [
      { id: 'L3-FOU', pour: r`premiers calculs de coefficients et de sommes` },
      { id: 'agreg-13', pour: r`projection orthogonale, bases hilbertiennes` },
      { id: 'agreg-14', pour: r`convergences uniforme et normale` },
      { id: 'agreg-17', pour: r`convergence dominée, Fubini, convolution (externe)` }
    ],
    objectives: [
      r`Calculer des coefficients de Fourier et relier leur décroissance à la régularité de la fonction.`,
      r`Énoncer sans les confondre les théorèmes de Dirichlet, de Fejér et de Parseval.`,
      r`Utiliser le point de vue hilbertien : projection, meilleure approximation, isométrie.`,
      r`Appliquer les séries de Fourier : sommes de séries, inégalités, équation de la chaleur.`,
      r`Manier la transformation de Fourier sur $L^1$, sur l'espace de Schwartz et sur $L^2$ (externe).`
    ],
    keyPoints: [
      {
        title: '1. Coefficients et série de Fourier',
        content: r`:::definition Coefficients de Fourier
Soit $f : \mathbb{R} \to \mathbb{C}$ une fonction $2\pi$-périodique, continue par morceaux (programme interne) ou intégrable sur $[-\pi ; \pi]$ (programme externe). On pose
$$c_n(f) = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(t)e^{-int}\,dt,$$
$$a_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\cos(nt)\,dt, \qquad b_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\sin(nt)\,dt.$$
:::

:::definition Sommes partielles
Elles sont **symétriques** :
$$S_N(f)(x) = \sum_{n=-N}^Nc_n(f)e^{inx} = \frac{a_0(f)}{2} + \sum_{n=1}^N\big(a_n(f)\cos(nx) + b_n(f)\sin(nx)\big).$$
:::

:::propriete Règles de calcul
• Pour $n \geq 1$ : $a_n = c_n + c_{-n}$ et $b_n = i(c_n - c_{-n})$.
• $f$ paire : $b_n = 0$. $f$ impaire : $a_n = 0$. $f$ réelle : $c_{-n} = \overline{c_n}$.
• **Translation** : si $g(x) = f(x + h)$, $c_n(g) = e^{inh}c_n(f)$.
• **Dérivation** : si $f$ est **continue** et de classe $\mathcal{C}^1$ par morceaux, $c_n(f') = in\,c_n(f)$.
• **Convolution** : avec $(f * g)(x) = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)g(t)\,dt$, on a $c_n(f * g) = c_n(f)c_n(g)$.
:::

:::exemple Le créneau
$f$ est impaire et vaut $1$ sur $]0 ; \pi[$. Alors $a_n = 0$ et $b_n = \displaystyle\frac{2}{\pi}\int_0^\pi\sin(nt)\,dt = \frac{2(1 - (-1)^n)}{n\pi}$. Donc $b_n = 0$ si $n$ est pair, et $b_n = \dfrac{4}{n\pi}$ si $n$ est impair.
:::

:::contre-exemple La règle de dérivation est fausse avec un saut
Pour le créneau, la dérivée est nulle en dehors des sauts, donc tous ses coefficients sont nuls. Pourtant $in\,c_n(f) = \frac{2}{\pi}$ pour $n$ impair.
:::

Pour une fonction $T$-périodique, on remplace $e^{int}$ par $e^{2i\pi nt/T}$, et la moyenne sur $[-\pi ; \pi]$ par la moyenne sur une période.`
      },
      {
        title: '2. Régularité de la fonction, décroissance des coefficients',
        content: r`:::theoreme Lemme de Riemann-Lebesgue
Pour toute $f$ intégrable sur une période, $c_n(f) \to 0$ quand $|n| \to +\infty$.
:::

:::propriete Régularité $\Rightarrow$ décroissance
Si $f$ est de classe $\mathcal{C}^k$, alors $c_n(f) = \dfrac{c_n(f^{(k)})}{(in)^k} = o\left(\dfrac{1}{|n|^k}\right)$. Si $f$ est de classe $\mathcal{C}^\infty$, ses coefficients décroissent plus vite que toute puissance de $\frac{1}{|n|}$.
:::

:::propriete Décroissance $\Rightarrow$ régularité
Si $f$ est continue et si $\displaystyle\sum_{n \in \mathbb{Z}}|n|^k|c_n(f)| < +\infty$, alors $f$ est de classe $\mathcal{C}^k$ et sa série de Fourier se dérive $k$ fois terme à terme. C'est le cas si $c_n(f) = O(|n|^{-k-1-\varepsilon})$ avec $\varepsilon > 0$.
:::

:::remarque
Ces deux énoncés ne sont pas exactement réciproques : on perd un peu plus d'une puissance de $n$.
:::

:::exemple Lire la régularité sur les coefficients
| Fonction sur $]-\pi ; \pi[$ | Raccord en $\pi$ | Coefficients |
|:---|:---|:---|
| $x$ | saut | $b_n = \frac{2(-1)^{n+1}}{n}$, en $\frac1n$ |
| $\lvert x\rvert$ | continue, point anguleux | $a_n = -\frac{4}{\pi n^2}$ ($n$ impair), en $\frac{1}{n^2}$ |
| $\cos x$ | $\mathcal{C}^\infty$ | un seul coefficient $a_n$ non nul |
:::

Une fonction $\mathcal{C}^1$ par morceaux, avec un saut, a des coefficients en $O\left(\frac{1}{|n|}\right)$, mais pas en $o\left(\frac{1}{|n|}\right)$.

:::attention
C'est la régularité **sur $\mathbb{R}$** qui compte. La fonction $2\pi$-périodique égale à $x$ sur $]-\pi ; \pi]$ n'est pas continue.
:::

:::question On a $c_n(f) = \frac{1}{1 + n^4}$ avec $f$ continue. Quelle régularité peut-on garantir pour $f$ ?
$\sum|n|^k|c_n(f)|$ converge pour $k - 4 < -1$, donc pour $k \leq 2$ : $f$ est au moins de classe $\mathcal{C}^2$.
:::`
      },
      {
        title: '3. Noyaux de Dirichlet et de Fejér',
        content: r`Les sommes partielles et leurs moyennes sont des convolutions. Leur comportement se lit sur les noyaux.

:::definition Les deux noyaux
• **Dirichlet** : $D_N(x) = \displaystyle\sum_{n=-N}^Ne^{inx} = \frac{\sin\left(\left(N + \frac{1}{2}\right)x\right)}{\sin\frac{x}{2}}$, et $S_N(f) = f * D_N$.
• **Fejér** : $K_N = \dfrac{D_0 + D_1 + \cdots + D_{N-1}}{N}$, c'est-à-dire
$$K_N(x) = \sum_{|n| < N}\left(1 - \frac{|n|}{N}\right)e^{inx} = \frac{1}{N}\left(\frac{\sin\frac{Nx}{2}}{\sin\frac{x}{2}}\right)^2.$$
:::

Les moyennes des sommes partielles sont alors $\sigma_N(f) = \dfrac{S_0(f) + \cdots + S_{N-1}(f)}{N} = f * K_N$.

<svg class="geo-svg-figure" viewBox="0 0 430 215" width="430" height="215" style="width:100%; max-width:430px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Noyau de Dirichlet D₅, en tirets, qui oscille et change de signe avec un maximum de 11, et noyau de Fejér K₆, en trait plein, positif avec un maximum de 6, sur l'intervalle de −π à π." xmlns="http://www.w3.org/2000/svg"><line x1="15" y1="160" x2="418" y2="160" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="215" y1="200" x2="215" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><path d="M20.2,172 L21.8,171.9 L23.5,171.5 L25.1,170.9 L26.7,170.1 L28.3,169 L30,167.8 L31.6,166.4 L33.2,164.9 L34.8,163.3 L36.5,161.6 L38.1,159.8 L39.7,158.1 L41.3,156.4 L42.9,154.7 L44.6,153.2 L46.2,151.8 L47.8,150.5 L49.4,149.5 L51.1,148.6 L52.7,148 L54.3,147.6 L55.9,147.5 L57.6,147.6 L59.2,148 L60.8,148.6 L62.4,149.5 L64,150.6 L65.7,151.9 L67.3,153.4 L68.9,155 L70.5,156.8 L72.2,158.6 L73.8,160.5 L75.4,162.4 L77,164.3 L78.7,166.1 L80.3,167.8 L81.9,169.4 L83.5,170.8 L85.1,172 L86.8,173 L88.4,173.7 L90,174.1 L91.6,174.3 L93.3,174.2 L94.9,173.7 L96.5,173 L98.1,172 L99.8,170.7 L101.4,169.2 L103,167.5 L104.6,165.5 L106.2,163.4 L107.9,161.2 L109.5,159 L111.1,156.6 L112.7,154.3 L114.4,152.1 L116,150 L117.6,148 L119.2,146.2 L120.9,144.7 L122.5,143.4 L124.1,142.5 L125.7,141.8 L127.3,141.6 L129,141.7 L130.6,142.2 L132.2,143.1 L133.8,144.4 L135.5,146 L137.1,148 L138.7,150.3 L140.3,152.9 L142,155.8 L143.6,158.8 L145.2,162.1 L146.8,165.4 L148.5,168.7 L150.1,172 L151.7,175.2 L153.3,178.2 L154.9,181 L156.6,183.6 L158.2,185.7 L159.8,187.4 L161.4,188.6 L163.1,189.3 L164.7,189.5 L166.3,189 L167.9,187.8 L169.6,186 L171.2,183.5 L172.8,180.4 L174.4,176.5 L176,172 L177.7,166.9 L179.3,161.1 L180.9,154.8 L182.5,148 L184.2,140.8 L185.8,133.1 L187.4,125.2 L189,117.1 L190.7,108.9 L192.3,100.6 L193.9,92.3 L195.5,84.2 L197.1,76.4 L198.8,68.9 L200.4,61.7 L202,55.1 L203.6,49.1 L205.3,43.7 L206.9,39 L208.5,35.1 L210.1,32 L211.8,29.8 L213.4,28.5 L215,28 L216.6,28.5 L218.2,29.8 L219.9,32 L221.5,35.1 L223.1,39 L224.7,43.7 L226.4,49.1 L228,55.1 L229.6,61.7 L231.2,68.9 L232.9,76.4 L234.5,84.2 L236.1,92.3 L237.7,100.6 L239.3,108.9 L241,117.1 L242.6,125.2 L244.2,133.1 L245.8,140.8 L247.5,148 L249.1,154.8 L250.7,161.1 L252.3,166.9 L254,172 L255.6,176.5 L257.2,180.4 L258.8,183.5 L260.4,186 L262.1,187.8 L263.7,189 L265.3,189.5 L266.9,189.3 L268.6,188.6 L270.2,187.4 L271.8,185.7 L273.4,183.6 L275.1,181 L276.7,178.2 L278.3,175.2 L279.9,172 L281.5,168.7 L283.2,165.4 L284.8,162.1 L286.4,158.8 L288,155.8 L289.7,152.9 L291.3,150.3 L292.9,148 L294.5,146 L296.2,144.4 L297.8,143.1 L299.4,142.2 L301,141.7 L302.7,141.6 L304.3,141.8 L305.9,142.5 L307.5,143.4 L309.1,144.7 L310.8,146.2 L312.4,148 L314,150 L315.6,152.1 L317.3,154.3 L318.9,156.6 L320.5,159 L322.1,161.2 L323.8,163.4 L325.4,165.5 L327,167.5 L328.6,169.2 L330.2,170.7 L331.9,172 L333.5,173 L335.1,173.7 L336.7,174.2 L338.4,174.3 L340,174.1 L341.6,173.7 L343.2,173 L344.9,172 L346.5,170.8 L348.1,169.4 L349.7,167.8 L351.3,166.1 L353,164.3 L354.6,162.4 L356.2,160.5 L357.8,158.6 L359.5,156.8 L361.1,155 L362.7,153.4 L364.3,151.9 L366,150.6 L367.6,149.5 L369.2,148.6 L370.8,148 L372.4,147.6 L374.1,147.5 L375.7,147.6 L377.3,148 L378.9,148.6 L380.6,149.5 L382.2,150.5 L383.8,151.8 L385.4,153.2 L387.1,154.7 L388.7,156.4 L390.3,158.1 L391.9,159.8 L393.5,161.6 L395.2,163.3 L396.8,164.9 L398.4,166.4 L400,167.8 L401.7,169 L403.3,170.1 L404.9,170.9 L406.5,171.5 L408.2,171.9 L409.8,172" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M20.2,160 L21.8,160 L23.5,160 L25.1,159.9 L26.7,159.8 L28.3,159.7 L30,159.6 L31.6,159.4 L33.2,159.3 L34.8,159.1 L36.5,159 L38.1,158.8 L39.7,158.7 L41.3,158.5 L42.9,158.4 L44.6,158.2 L46.2,158.1 L47.8,158 L49.4,157.9 L51.1,157.9 L52.7,157.9 L54.3,157.9 L55.9,157.9 L57.6,157.9 L59.2,158 L60.8,158.1 L62.4,158.2 L64,158.3 L65.7,158.5 L67.3,158.7 L68.9,158.8 L70.5,159 L72.2,159.2 L73.8,159.3 L75.4,159.5 L77,159.6 L78.7,159.8 L80.3,159.9 L81.9,159.9 L83.5,160 L85.1,160 L86.8,160 L88.4,159.9 L90,159.8 L91.6,159.7 L93.3,159.6 L94.9,159.4 L96.5,159.2 L98.1,158.9 L99.8,158.7 L101.4,158.4 L103,158.1 L104.6,157.8 L106.2,157.5 L107.9,157.3 L109.5,157 L111.1,156.7 L112.7,156.5 L114.4,156.3 L116,156.1 L117.6,156 L119.2,155.9 L120.9,155.9 L122.5,155.9 L124.1,156 L125.7,156.1 L127.3,156.2 L129,156.4 L130.6,156.7 L132.2,157 L133.8,157.3 L135.5,157.6 L137.1,158 L138.7,158.4 L140.3,158.7 L142,159.1 L143.6,159.4 L145.2,159.6 L146.8,159.8 L148.5,160 L150.1,160 L151.7,159.9 L153.3,159.8 L154.9,159.5 L156.6,159.1 L158.2,158.5 L159.8,157.8 L161.4,156.9 L163.1,155.8 L164.7,154.6 L166.3,153.2 L167.9,151.6 L169.6,149.8 L171.2,147.9 L172.8,145.8 L174.4,143.5 L176,141.1 L177.7,138.5 L179.3,135.8 L180.9,133 L182.5,130.1 L184.2,127.2 L185.8,124.2 L187.4,121.2 L189,118.2 L190.7,115.1 L192.3,112.2 L193.9,109.3 L195.5,106.5 L197.1,103.8 L198.8,101.3 L200.4,98.9 L202,96.8 L203.6,94.8 L205.3,93 L206.9,91.5 L208.5,90.3 L210.1,89.3 L211.8,88.6 L213.4,88.1 L215,88 L216.6,88.1 L218.2,88.6 L219.9,89.3 L221.5,90.3 L223.1,91.5 L224.7,93 L226.4,94.8 L228,96.8 L229.6,98.9 L231.2,101.3 L232.9,103.8 L234.5,106.5 L236.1,109.3 L237.7,112.2 L239.3,115.1 L241,118.2 L242.6,121.2 L244.2,124.2 L245.8,127.2 L247.5,130.1 L249.1,133 L250.7,135.8 L252.3,138.5 L254,141.1 L255.6,143.5 L257.2,145.8 L258.8,147.9 L260.4,149.8 L262.1,151.6 L263.7,153.2 L265.3,154.6 L266.9,155.8 L268.6,156.9 L270.2,157.8 L271.8,158.5 L273.4,159.1 L275.1,159.5 L276.7,159.8 L278.3,159.9 L279.9,160 L281.5,160 L283.2,159.8 L284.8,159.6 L286.4,159.4 L288,159.1 L289.7,158.7 L291.3,158.4 L292.9,158 L294.5,157.6 L296.2,157.3 L297.8,157 L299.4,156.7 L301,156.4 L302.7,156.2 L304.3,156.1 L305.9,156 L307.5,155.9 L309.1,155.9 L310.8,155.9 L312.4,156 L314,156.1 L315.6,156.3 L317.3,156.5 L318.9,156.7 L320.5,157 L322.1,157.3 L323.8,157.5 L325.4,157.8 L327,158.1 L328.6,158.4 L330.2,158.7 L331.9,158.9 L333.5,159.2 L335.1,159.4 L336.7,159.6 L338.4,159.7 L340,159.8 L341.6,159.9 L343.2,160 L344.9,160 L346.5,160 L348.1,159.9 L349.7,159.9 L351.3,159.8 L353,159.6 L354.6,159.5 L356.2,159.3 L357.8,159.2 L359.5,159 L361.1,158.8 L362.7,158.7 L364.3,158.5 L366,158.3 L367.6,158.2 L369.2,158.1 L370.8,158 L372.4,157.9 L374.1,157.9 L375.7,157.9 L377.3,157.9 L378.9,157.9 L380.6,157.9 L382.2,158 L383.8,158.1 L385.4,158.2 L387.1,158.4 L388.7,158.5 L390.3,158.7 L391.9,158.8 L393.5,159 L395.2,159.1 L396.8,159.3 L398.4,159.4 L400,159.6 L401.7,159.7 L403.3,159.8 L404.9,159.9 L406.5,160 L408.2,160 L409.8,160" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><text x="258" y="45" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">D₅ : signe variable</text><text x="258" y="100" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">K₆ : positif</text><text x="20.2" y="196" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−π</text><text x="409.8" y="196" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">π</text><text x="191" y="32" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">11</text><text x="199" y="85" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">6</text></svg>

| Propriété | $D_N$ | $K_N$ |
|:---|:---|:---|
| Moyenne sur une période | $1$ | $1$ |
| Signe | variable | positif |
| Masse hors de $[-\delta ; \delta]$ | ne tend pas vers $0$ en valeur absolue | tend vers $0$ |
| Norme $L^1$ (moyenne de la valeur absolue) | équivalente à $\frac{4}{\pi^2}\ln N$ | $1$ |

:::idee
$(K_N)$ est une **approximation de l'unité** : positive, de moyenne $1$, concentrée en $0$. $(D_N)$ n'en est pas une. C'est pourquoi les moyennes $\sigma_N(f)$ se comportent mieux que les sommes $S_N(f)$.
:::

:::contre-exemple Continuité ne suffit pas pour les sommes partielles
Comme $\|D_N\|_1$ n'est pas bornée, il existe des fonctions **continues** dont la série de Fourier diverge en un point. On le démontre par le théorème de Banach-Steinhaus (hors programme) ou par une construction explicite.
:::`
      },
      {
        title: '4. Théorème de Dirichlet et convergence normale',
        content: r`:::theoreme Théorème de Dirichlet
Soit $f$ une fonction $2\pi$-périodique de classe $\mathcal{C}^1$ **par morceaux**. Pour tout $x \in \mathbb{R}$,
$$S_N(f)(x) \xrightarrow[N \to +\infty]{} \frac{f(x^+) + f(x^-)}{2}.$$
En un point de continuité, la limite est $f(x)$.
:::

:::exemple
Pour le créneau en $x = \frac\pi2$ : $1 = \displaystyle\frac4\pi\sum_{k \geq 0}\frac{\sin\big((2k + 1)\frac\pi2\big)}{2k + 1}$, d'où $\displaystyle\sum_{k \geq 0}\frac{(-1)^k}{2k + 1} = \frac\pi4$. En $x = 0$, la somme vaut $0$, demi-somme de $-1$ et $1$.
:::

:::theoreme Convergence normale
Si $f$ est de plus **continue** sur $\mathbb{R}$, alors $\displaystyle\sum_{n \in \mathbb{Z}}|c_n(f)| < +\infty$ et la série de Fourier converge normalement vers $f$.
:::

:::demonstration de la convergence normale
1. Pour $n \neq 0$, $|c_n(f)| = \dfrac{|c_n(f')|}{|n|} \leq \dfrac{1}{2}\left(\dfrac{1}{n^2} + |c_n(f')|^2\right)$. La continuité de $f$ sert ici, pour la règle de dérivation.
2. $\sum|c_n(f')|^2$ converge (inégalité de Bessel), donc $\sum|c_n(f)|$ converge.
3. La somme de la série de Fourier est continue et a les mêmes coefficients que $f$ : elle est égale à $f$.
:::

:::propriete Critère utile
Si $f$ est continue et si $\sum|c_n(f)|$ converge, la série de Fourier de $f$ converge normalement vers $f$, sans autre hypothèse.
:::

:::contre-exemple Avec un saut : le phénomène de Gibbs
Au voisinage d'un saut, la convergence n'est pas uniforme : une limite uniforme de fonctions continues serait continue. Le dépassement des sommes partielles ne tend pas vers $0$, mais vers environ $9\,\%$ de la hauteur du saut.
:::

<svg class="geo-svg-figure" viewBox="0 0 400 230" width="400" height="230" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Créneau valant −1 sur ]−π ; 0[ et 1 sur ]0 ; π[, avec ses sommes partielles S₅ et S₂₅. Près de 0, le maximum des sommes partielles reste voisin de 1,18 et se rapproche du saut." xmlns="http://www.w3.org/2000/svg"><line x1="12" y1="115" x2="390" y2="115" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="200" y1="220" x2="200" y2="10" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><line x1="24.1" y1="185" x2="200" y2="185" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><line x1="200" y1="45" x2="375.9" y2="45" stroke="var(--text-main, #0f172a)" stroke-width="2.4"/><line x1="200" y1="32.5" x2="375.9" y2="32.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="5 4"/><path d="M24.1,115 L25,119.2 L25.8,123.4 L26.7,127.5 L27.6,131.7 L28.5,135.7 L29.3,139.8 L30.2,143.7 L31.1,147.6 L32,151.4 L32.9,155 L33.7,158.6 L34.6,162 L35.5,165.4 L36.4,168.5 L37.3,171.6 L38.1,174.5 L39,177.2 L39.9,179.8 L40.8,182.2 L41.7,184.4 L42.5,186.5 L43.4,188.4 L44.3,190.1 L45.2,191.6 L46.1,193 L46.9,194.2 L47.8,195.3 L48.7,196.1 L49.6,196.9 L50.5,197.4 L51.3,197.8 L52.2,198.1 L53.1,198.2 L54,198.2 L54.9,198 L55.7,197.7 L56.6,197.4 L57.5,196.9 L58.4,196.3 L59.3,195.6 L60.1,194.9 L61,194.1 L61.9,193.2 L62.8,192.3 L63.7,191.4 L64.5,190.4 L65.4,189.4 L66.3,188.4 L67.2,187.4 L68.1,186.4 L68.9,185.4 L69.8,184.5 L70.7,183.6 L71.6,182.7 L72.5,181.8 L73.3,181 L74.2,180.3 L75.1,179.6 L76,179 L76.8,178.5 L77.7,178 L78.6,177.6 L79.5,177.3 L80.4,177 L81.2,176.9 L82.1,176.8 L83,176.8 L83.9,176.8 L84.8,177 L85.6,177.2 L86.5,177.4 L87.4,177.8 L88.3,178.2 L89.2,178.6 L90,179.2 L90.9,179.7 L91.8,180.3 L92.7,180.9 L93.6,181.6 L94.4,182.3 L95.3,183 L96.2,183.7 L97.1,184.5 L98,185.2 L98.8,185.9 L99.7,186.6 L100.6,187.3 L101.5,187.9 L102.4,188.6 L103.2,189.2 L104.1,189.7 L105,190.2 L105.9,190.7 L106.8,191.1 L107.6,191.4 L108.5,191.7 L109.4,191.9 L110.3,192.1 L111.2,192.2 L112,192.2 L112.9,192.2 L113.8,192.1 L114.7,191.9 L115.6,191.7 L116.4,191.4 L117.3,191.1 L118.2,190.7 L119.1,190.2 L120,189.7 L120.8,189.2 L121.7,188.6 L122.6,187.9 L123.5,187.3 L124.4,186.6 L125.2,185.9 L126.1,185.2 L127,184.5 L127.9,183.7 L128.7,183 L129.6,182.3 L130.5,181.6 L131.4,180.9 L132.3,180.3 L133.1,179.7 L134,179.2 L134.9,178.6 L135.8,178.2 L136.7,177.8 L137.5,177.4 L138.4,177.2 L139.3,177 L140.2,176.8 L141.1,176.8 L141.9,176.8 L142.8,176.9 L143.7,177 L144.6,177.3 L145.5,177.6 L146.3,178 L147.2,178.5 L148.1,179 L149,179.6 L149.9,180.3 L150.7,181 L151.6,181.8 L152.5,182.7 L153.4,183.6 L154.3,184.5 L155.1,185.4 L156,186.4 L156.9,187.4 L157.8,188.4 L158.7,189.4 L159.5,190.4 L160.4,191.4 L161.3,192.3 L162.2,193.2 L163.1,194.1 L163.9,194.9 L164.8,195.6 L165.7,196.3 L166.6,196.9 L167.5,197.4 L168.3,197.7 L169.2,198 L170.1,198.2 L171,198.2 L171.9,198.1 L172.7,197.8 L173.6,197.4 L174.5,196.9 L175.4,196.1 L176.2,195.3 L177.1,194.2 L178,193 L178.9,191.6 L179.8,190.1 L180.6,188.4 L181.5,186.5 L182.4,184.4 L183.3,182.2 L184.2,179.8 L185,177.2 L185.9,174.5 L186.8,171.6 L187.7,168.5 L188.6,165.4 L189.4,162 L190.3,158.6 L191.2,155 L192.1,151.4 L193,147.6 L193.8,143.7 L194.7,139.8 L195.6,135.7 L196.5,131.7 L197.4,127.5 L198.2,123.4 L199.1,119.2 L200,115 L200.9,110.8 L201.8,106.6 L202.6,102.5 L203.5,98.3 L204.4,94.3 L205.3,90.2 L206.2,86.3 L207,82.4 L207.9,78.6 L208.8,75 L209.7,71.4 L210.6,68 L211.4,64.6 L212.3,61.5 L213.2,58.4 L214.1,55.5 L215,52.8 L215.8,50.2 L216.7,47.8 L217.6,45.6 L218.5,43.5 L219.4,41.6 L220.2,39.9 L221.1,38.4 L222,37 L222.9,35.8 L223.8,34.7 L224.6,33.9 L225.5,33.1 L226.4,32.6 L227.3,32.2 L228.1,31.9 L229,31.8 L229.9,31.8 L230.8,32 L231.7,32.3 L232.5,32.6 L233.4,33.1 L234.3,33.7 L235.2,34.4 L236.1,35.1 L236.9,35.9 L237.8,36.8 L238.7,37.7 L239.6,38.6 L240.5,39.6 L241.3,40.6 L242.2,41.6 L243.1,42.6 L244,43.6 L244.9,44.6 L245.7,45.5 L246.6,46.4 L247.5,47.3 L248.4,48.2 L249.3,49 L250.1,49.7 L251,50.4 L251.9,51 L252.8,51.5 L253.7,52 L254.5,52.4 L255.4,52.7 L256.3,53 L257.2,53.1 L258.1,53.2 L258.9,53.2 L259.8,53.2 L260.7,53 L261.6,52.8 L262.5,52.6 L263.3,52.2 L264.2,51.8 L265.1,51.4 L266,50.8 L266.9,50.3 L267.7,49.7 L268.6,49.1 L269.5,48.4 L270.4,47.7 L271.3,47 L272.1,46.3 L273,45.5 L273.9,44.8 L274.8,44.1 L275.6,43.4 L276.5,42.7 L277.4,42.1 L278.3,41.4 L279.2,40.8 L280,40.3 L280.9,39.8 L281.8,39.3 L282.7,38.9 L283.6,38.6 L284.4,38.3 L285.3,38.1 L286.2,37.9 L287.1,37.8 L288,37.8 L288.8,37.8 L289.7,37.9 L290.6,38.1 L291.5,38.3 L292.4,38.6 L293.2,38.9 L294.1,39.3 L295,39.8 L295.9,40.3 L296.8,40.8 L297.6,41.4 L298.5,42.1 L299.4,42.7 L300.3,43.4 L301.2,44.1 L302,44.8 L302.9,45.5 L303.8,46.3 L304.7,47 L305.6,47.7 L306.4,48.4 L307.3,49.1 L308.2,49.7 L309.1,50.3 L310,50.8 L310.8,51.4 L311.7,51.8 L312.6,52.2 L313.5,52.6 L314.4,52.8 L315.2,53 L316.1,53.2 L317,53.2 L317.9,53.2 L318.8,53.1 L319.6,53 L320.5,52.7 L321.4,52.4 L322.3,52 L323.2,51.5 L324,51 L324.9,50.4 L325.8,49.7 L326.7,49 L327.5,48.2 L328.4,47.3 L329.3,46.4 L330.2,45.5 L331.1,44.6 L331.9,43.6 L332.8,42.6 L333.7,41.6 L334.6,40.6 L335.5,39.6 L336.3,38.6 L337.2,37.7 L338.1,36.8 L339,35.9 L339.9,35.1 L340.7,34.4 L341.6,33.7 L342.5,33.1 L343.4,32.6 L344.3,32.3 L345.1,32 L346,31.8 L346.9,31.8 L347.8,31.9 L348.7,32.2 L349.5,32.6 L350.4,33.1 L351.3,33.9 L352.2,34.7 L353.1,35.8 L353.9,37 L354.8,38.4 L355.7,39.9 L356.6,41.6 L357.5,43.5 L358.3,45.6 L359.2,47.8 L360.1,50.2 L361,52.8 L361.9,55.5 L362.7,58.4 L363.6,61.5 L364.5,64.6 L365.4,68 L366.3,71.4 L367.1,75 L368,78.6 L368.9,82.4 L369.8,86.3 L370.7,90.2 L371.5,94.3 L372.4,98.3 L373.3,102.5 L374.2,106.6 L375,110.8 L375.9,115" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.6" stroke-linejoin="round"/><path d="M24.1,115 L25,133 L25.8,150.1 L26.7,165.3 L27.6,177.8 L28.5,187.4 L29.3,193.7 L30.2,197 L31.1,197.5 L32,195.8 L32.9,192.6 L33.7,188.8 L34.6,184.9 L35.5,181.6 L36.4,179.3 L37.3,178.2 L38.1,178.3 L39,179.5 L39.9,181.5 L40.8,183.8 L41.7,186.1 L42.5,188 L43.4,189.3 L44.3,189.7 L45.2,189.4 L46.1,188.4 L46.9,186.9 L47.8,185.2 L48.7,183.6 L49.6,182.3 L50.5,181.5 L51.3,181.4 L52.2,181.8 L53.1,182.7 L54,184 L54.9,185.3 L55.7,186.5 L56.6,187.5 L57.5,187.9 L58.4,187.9 L59.3,187.4 L60.1,186.6 L61,185.5 L61.9,184.4 L62.8,183.4 L63.7,182.7 L64.5,182.4 L65.4,182.6 L66.3,183.1 L67.2,183.9 L68.1,184.9 L68.9,185.9 L69.8,186.6 L70.7,187.1 L71.6,187.3 L72.5,187 L73.3,186.5 L74.2,185.7 L75.1,184.8 L76,184 L76.8,183.3 L77.7,183 L78.6,183 L79.5,183.3 L80.4,183.9 L81.2,184.6 L82.1,185.5 L83,186.2 L83.9,186.7 L84.8,186.9 L85.6,186.8 L86.5,186.5 L87.4,185.8 L88.3,185.1 L89.2,184.3 L90,183.7 L90.9,183.3 L91.8,183.2 L92.7,183.3 L93.6,183.8 L94.4,184.4 L95.3,185.1 L96.2,185.8 L97.1,186.4 L98,186.7 L98.8,186.7 L99.7,186.5 L100.6,186 L101.5,185.3 L102.4,184.6 L103.2,184 L104.1,183.5 L105,183.3 L105.9,183.3 L106.8,183.7 L107.6,184.2 L108.5,184.9 L109.4,185.6 L110.3,186.2 L111.2,186.6 L112,186.7 L112.9,186.6 L113.8,186.2 L114.7,185.6 L115.6,184.9 L116.4,184.2 L117.3,183.7 L118.2,183.3 L119.1,183.3 L120,183.5 L120.8,184 L121.7,184.6 L122.6,185.3 L123.5,186 L124.4,186.5 L125.2,186.7 L126.1,186.7 L127,186.4 L127.9,185.8 L128.7,185.1 L129.6,184.4 L130.5,183.8 L131.4,183.3 L132.3,183.2 L133.1,183.3 L134,183.7 L134.9,184.3 L135.8,185.1 L136.7,185.8 L137.5,186.5 L138.4,186.8 L139.3,186.9 L140.2,186.7 L141.1,186.2 L141.9,185.5 L142.8,184.6 L143.7,183.9 L144.6,183.3 L145.5,183 L146.3,183 L147.2,183.3 L148.1,184 L149,184.8 L149.9,185.7 L150.7,186.5 L151.6,187 L152.5,187.3 L153.4,187.1 L154.3,186.6 L155.1,185.9 L156,184.9 L156.9,183.9 L157.8,183.1 L158.7,182.6 L159.5,182.4 L160.4,182.7 L161.3,183.4 L162.2,184.4 L163.1,185.5 L163.9,186.6 L164.8,187.4 L165.7,187.9 L166.6,187.9 L167.5,187.5 L168.3,186.5 L169.2,185.3 L170.1,184 L171,182.7 L171.9,181.8 L172.7,181.4 L173.6,181.5 L174.5,182.3 L175.4,183.6 L176.2,185.2 L177.1,186.9 L178,188.4 L178.9,189.4 L179.8,189.7 L180.6,189.3 L181.5,188 L182.4,186.1 L183.3,183.8 L184.2,181.5 L185,179.5 L185.9,178.3 L186.8,178.2 L187.7,179.3 L188.6,181.6 L189.4,184.9 L190.3,188.8 L191.2,192.6 L192.1,195.8 L193,197.5 L193.8,197 L194.7,193.7 L195.6,187.4 L196.5,177.8 L197.4,165.3 L198.2,150.1 L199.1,133 L200,115 L200.9,97 L201.8,79.9 L202.6,64.7 L203.5,52.2 L204.4,42.6 L205.3,36.3 L206.2,33 L207,32.5 L207.9,34.2 L208.8,37.4 L209.7,41.2 L210.6,45.1 L211.4,48.4 L212.3,50.7 L213.2,51.8 L214.1,51.7 L215,50.5 L215.8,48.5 L216.7,46.2 L217.6,43.9 L218.5,42 L219.4,40.7 L220.2,40.3 L221.1,40.6 L222,41.6 L222.9,43.1 L223.8,44.8 L224.6,46.4 L225.5,47.7 L226.4,48.5 L227.3,48.6 L228.1,48.2 L229,47.3 L229.9,46 L230.8,44.7 L231.7,43.5 L232.5,42.5 L233.4,42.1 L234.3,42.1 L235.2,42.6 L236.1,43.4 L236.9,44.5 L237.8,45.6 L238.7,46.6 L239.6,47.3 L240.5,47.6 L241.3,47.4 L242.2,46.9 L243.1,46.1 L244,45.1 L244.9,44.1 L245.7,43.4 L246.6,42.9 L247.5,42.7 L248.4,43 L249.3,43.5 L250.1,44.3 L251,45.2 L251.9,46 L252.8,46.7 L253.7,47 L254.5,47 L255.4,46.7 L256.3,46.1 L257.2,45.4 L258.1,44.5 L258.9,43.8 L259.8,43.3 L260.7,43.1 L261.6,43.2 L262.5,43.5 L263.3,44.2 L264.2,44.9 L265.1,45.7 L266,46.3 L266.9,46.7 L267.7,46.8 L268.6,46.7 L269.5,46.2 L270.4,45.6 L271.3,44.9 L272.1,44.2 L273,43.6 L273.9,43.3 L274.8,43.3 L275.6,43.5 L276.5,44 L277.4,44.7 L278.3,45.4 L279.2,46 L280,46.5 L280.9,46.7 L281.8,46.7 L282.7,46.3 L283.6,45.8 L284.4,45.1 L285.3,44.4 L286.2,43.8 L287.1,43.4 L288,43.3 L288.8,43.4 L289.7,43.8 L290.6,44.4 L291.5,45.1 L292.4,45.8 L293.2,46.3 L294.1,46.7 L295,46.7 L295.9,46.5 L296.8,46 L297.6,45.4 L298.5,44.7 L299.4,44 L300.3,43.5 L301.2,43.3 L302,43.3 L302.9,43.6 L303.8,44.2 L304.7,44.9 L305.6,45.6 L306.4,46.2 L307.3,46.7 L308.2,46.8 L309.1,46.7 L310,46.3 L310.8,45.7 L311.7,44.9 L312.6,44.2 L313.5,43.5 L314.4,43.2 L315.2,43.1 L316.1,43.3 L317,43.8 L317.9,44.5 L318.8,45.4 L319.6,46.1 L320.5,46.7 L321.4,47 L322.3,47 L323.2,46.7 L324,46 L324.9,45.2 L325.8,44.3 L326.7,43.5 L327.5,43 L328.4,42.7 L329.3,42.9 L330.2,43.4 L331.1,44.1 L331.9,45.1 L332.8,46.1 L333.7,46.9 L334.6,47.4 L335.5,47.6 L336.3,47.3 L337.2,46.6 L338.1,45.6 L339,44.5 L339.9,43.4 L340.7,42.6 L341.6,42.1 L342.5,42.1 L343.4,42.5 L344.3,43.5 L345.1,44.7 L346,46 L346.9,47.3 L347.8,48.2 L348.7,48.6 L349.5,48.5 L350.4,47.7 L351.3,46.4 L352.2,44.8 L353.1,43.1 L353.9,41.6 L354.8,40.6 L355.7,40.3 L356.6,40.7 L357.5,42 L358.3,43.9 L359.2,46.2 L360.1,48.5 L361,50.5 L361.9,51.7 L362.7,51.8 L363.6,50.7 L364.5,48.4 L365.4,45.1 L366.3,41.2 L367.1,37.4 L368,34.2 L368.9,32.5 L369.8,33 L370.7,36.3 L371.5,42.6 L372.4,52.2 L373.3,64.7 L374.2,79.9 L375,97 L375.9,115" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.6" stroke-linejoin="round"/><text x="158" y="36.5" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-muted, #64748b)">1,18</text><text x="182" y="52" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="24.1" y="133" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">−π</text><text x="375.9" y="133" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">π</text><text x="60" y="48" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-orange, #b45309)">S₅</text><text x="60" y="68" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">S₂₅</text></svg>

Dirichlet est un résultat **ponctuel** : à lui seul, il ne dit rien sur la convergence uniforme.`
      },
      {
        title: '5. Théorème de Fejér et conséquences',
        content: r`:::theoreme Théorème de Fejér
• Si $f$ est **continue** et $2\pi$-périodique, $\sigma_N(f) \to f$ **uniformément** sur $\mathbb{R}$.
• Si $f$ est seulement continue par morceaux, $\sigma_N(f)(x) \to \frac{f(x^+) + f(x^-)}{2}$ en tout point.
• (Programme externe.) Si $f \in L^p$ avec $1 \leq p < +\infty$, alors $\|\sigma_N(f) - f\|_p \to 0$.
:::

La démonstration est le premier développement.

:::corollaire Trois conséquences
• **Weierstrass trigonométrique** : les polynômes trigonométriques sont denses dans l'espace des fonctions continues $2\pi$-périodiques, pour la norme uniforme.
• **Injectivité** : deux fonctions continues $2\pi$-périodiques qui ont les mêmes coefficients de Fourier sont égales.
• **Identification de la limite** : si $f$ est continue et si $S_N(f)(x_0)$ converge, sa limite est $f(x_0)$.
:::

:::demonstration de l'identification de la limite
1. Si $S_N(f)(x_0) \to \ell$, ses moyennes de Cesàro $\sigma_N(f)(x_0)$ tendent aussi vers $\ell$.
2. D'après le théorème de Fejér, elles tendent vers $f(x_0)$. Donc $\ell = f(x_0)$.
:::

:::exemple Pas de phénomène de Gibbs
$K_N$ est positif et de moyenne $1$. Pour $f$ réelle, $\sigma_N(f)(x)$ est donc une moyenne de valeurs de $f$ : $\inf f \leq \sigma_N(f) \leq \sup f$. Pour le créneau, les moyennes restent entre $-1$ et $1$.
:::

:::question $f$ est continue, $2\pi$-périodique et orthogonale à tous les $e^{int}$. Que vaut-elle ?
Tous ses coefficients sont nuls, donc $\sigma_N(f) = 0$ pour tout $N$. À la limite, $f = 0$.
:::`
      },
      {
        title: '6. Point de vue hilbertien : Bessel et Parseval',
        content: r`On munit l'espace des fonctions $2\pi$-périodiques de carré intégrable (ou des fonctions continues) du produit scalaire
$$\langle f, g\rangle = \frac{1}{2\pi}\int_{-\pi}^{\pi}\overline{f(t)}g(t)\,dt.$$
La famille $(e_n)_{n \in \mathbb{Z}}$, $e_n(t) = e^{int}$, est **orthonormée**, et $c_n(f) = \langle e_n, f\rangle$.

:::propriete Projection et inégalité de Bessel
• **Meilleure approximation** : $S_N(f)$ est la projection orthogonale de $f$ sur l'espace $\mathcal{T}_N$ des polynômes trigonométriques de degré au plus $N$. Pour tout $P \in \mathcal{T}_N$, $\|f - S_N(f)\|_2 \leq \|f - P\|_2$.
• **Bessel** : $\displaystyle\sum_{n=-N}^N|c_n(f)|^2 \leq \|f\|_2^2$.
:::

:::theoreme Théorème de Parseval
Pour $f$ de carré intégrable sur une période (à l'interne : continue par morceaux), $\|f - S_N(f)\|_2 \to 0$ et
$$\frac{1}{2\pi}\int_{-\pi}^{\pi}|f(t)|^2\,dt = \sum_{n \in \mathbb{Z}}|c_n(f)|^2 = \frac{|a_0(f)|^2}{4} + \frac{1}{2}\sum_{n \geq 1}\big(|a_n(f)|^2 + |b_n(f)|^2\big).$$
:::

:::demonstration pour une fonction continue
1. D'après le théorème de Fejér, $\sigma_N(f) \to f$ uniformément, donc $\|f - \sigma_N(f)\|_2 \to 0$.
2. $\sigma_N(f) \in \mathcal{T}_N$. Par meilleure approximation, $\|f - S_N(f)\|_2 \leq \|f - \sigma_N(f)\|_2 \to 0$.
3. Pythagore : $\|f\|_2^2 = \|S_N(f)\|_2^2 + \|f - S_N(f)\|_2^2$. On fait tendre $N$ vers $+\infty$.
4. Une fonction continue par morceaux, ou de carré intégrable, s'approche en norme $\|\cdot\|_2$ par des fonctions continues périodiques : le résultat s'étend par densité.
:::

:::exemple
Pour le créneau, $\frac{1}{2\pi}\int|f|^2 = 1 = \displaystyle\frac12\sum_{n\text{ impair}}\frac{16}{n^2\pi^2}$, d'où $\displaystyle\sum_{k \geq 0}\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}$.
:::

:::theoreme Structure (externe)
$(e_n)$ est une **base hilbertienne** de $L^2(\mathbb{T})$, et $f \mapsto (c_n(f))_{n \in \mathbb{Z}}$ est un **isomorphisme isométrique** de $L^2(\mathbb{T})$ sur $\ell^2(\mathbb{Z})$. La surjectivité (théorème de Riesz-Fischer) utilise la complétude de $L^2$.
:::

:::attention
La convergence en moyenne quadratique n'entraîne pas la convergence en un point donné.
:::`
      },
      {
        title: '7. Applications classiques des séries de Fourier',
        content: r`:::methode Sommes de séries
Développer $x$, $x^2$ ou $|x|$, puis appliquer le théorème de Dirichlet en un point bien choisi, ou l'égalité de Parseval. On obtient
$$\zeta(2) = \frac{\pi^2}{6}, \qquad \zeta(4) = \frac{\pi^4}{90}, \qquad \sum_{k \geq 0}\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}, \qquad \sum_{k \geq 0}\frac{(-1)^k}{2k+1} = \frac{\pi}{4}.$$
:::

:::theoreme Inégalité de Wirtinger
Si $f$ est $2\pi$-périodique, de classe $\mathcal{C}^1$ et de **moyenne nulle**, $\int_0^{2\pi}|f|^2 \leq \int_0^{2\pi}|f'|^2$, avec égalité si et seulement si $f(t) = \alpha\cos t + \beta\sin t$. Elle entraîne l'inégalité isopérimétrique (deuxième développement).
:::

:::exemple Équation différentielle avec second membre périodique
On cherche une solution $2\pi$-périodique de $x'' + \lambda x = f(t)$. Coefficient par coefficient, $(\lambda - n^2)c_n(x) = c_n(f)$. Pour $f$ continue, elle existe et est unique si $\lambda$ n'est pas le carré d'un entier.
:::

:::exemple Équation de la chaleur sur le cercle
$\partial_tu = \partial_x^2u$ avec $u(0, \cdot) = f$ donne $u(t, x) = \displaystyle\sum_nc_n(f)e^{-n^2t}e^{inx}$ (sujet 2). Les hautes fréquences s'amortissent très vite.
:::

:::theoreme Équirépartition (critère de Weyl)
Si $\alpha$ est irrationnel, $\displaystyle\frac{1}{N}\sum_{k=1}^Nf(2\pi k\alpha) \to \frac{1}{2\pi}\int_0^{2\pi}f$ pour toute $f$ continue $2\pi$-périodique.
:::

:::demonstration du critère
1. Pour $f = e_n$ avec $n \neq 0$, c'est une somme géométrique de raison $q = e^{2i\pi n\alpha} \neq 1$, car $\alpha$ est irrationnel. Elle est majorée par $\frac{2}{N|1 - q|}$, donc tend vers $0$. Pour $n = 0$, les deux membres valent $1$.
2. Par linéarité, le résultat est vrai pour les polynômes trigonométriques.
3. Pour $f$ continue et $\varepsilon > 0$, on choisit un polynôme trigonométrique $P$ avec $\|f - P\|_\infty \leq \varepsilon$ : chaque membre change d'au plus $\varepsilon$.
:::`
      },
      {
        title: '8. Un exemple d\'intégrale à paramètre : la transformée de la gaussienne',
        content: r`Pour $f$ continue par morceaux et intégrable sur $\mathbb{R}$, on pose $\hat f(\xi) = \displaystyle\int_{-\infty}^{+\infty}f(x)e^{-ix\xi}\,dx$.

:::propriete Continuité et dérivation
• $\hat f$ est continue et bornée par $\int_{\mathbb{R}}|f|$ (convergence dominée).
• Si $x \mapsto xf(x)$ est aussi intégrable, $\hat f$ est de classe $\mathcal{C}^1$, et $\hat f\,'(\xi) = -i\displaystyle\int_{-\infty}^{+\infty}xf(x)e^{-ix\xi}\,dx$.
:::

:::theoreme Transformée de la gaussienne
Pour $f(x) = e^{-x^2/2}$, $\hat f(\xi) = \sqrt{2\pi}\,e^{-\xi^2/2}$.

Pour $a > 0$, la transformée de $e^{-ax^2}$ est $\sqrt{\dfrac{\pi}{a}}\,e^{-\xi^2/(4a)}$.
:::

:::demonstration
1. On dérive sous le signe intégral, puis on intègre par parties :
$$\hat f\,'(\xi) = -i\int_{-\infty}^{+\infty}xe^{-x^2/2}e^{-ix\xi}\,dx = -\xi\hat f(\xi).$$
2. Cette équation différentielle donne $\hat f(\xi) = \hat f(0)e^{-\xi^2/2}$, avec $\hat f(0) = \sqrt{2\pi}$ (intégrale de Gauss).
3. Le changement de variable $x = \frac{u}{\sqrt{2a}}$ donne le cas général.
:::

Plus une gaussienne est étroite, plus sa transformée est étalée.

:::exemple Deux autres transformées
• $e^{-|x|}$ a pour transformée $\dfrac{2}{1 + \xi^2}$.
• La fonction indicatrice de $[-a ; a]$ a pour transformée $\dfrac{2\sin(a\xi)}{\xi}$, qui n'est **pas** intégrable.
:::

:::attention
La normalisation varie selon les usages : $e^{-ix\xi}$ (choisie ici), $e^{-2i\pi x\xi}$, ou un facteur $\frac{1}{\sqrt{2\pi}}$. L'annoncer d'emblée et s'y tenir.
:::`
      },
      {
        title: r`9. Transformation de Fourier sur $L^1(\mathbb{R})$`,
        scope: 'externe',
        content: r`:::definition Transformée de Fourier
Pour $f \in L^1(\mathbb{R})$, $\hat f(\xi) = \displaystyle\int_{\mathbb{R}}f(x)e^{-ix\xi}\,dx$. Sur $\mathbb{R}^d$, on remplace $x\xi$ par $\langle x, \xi\rangle$.
:::

:::propriete
• $\hat f$ est continue, $\|\hat f\|_\infty \leq \|f\|_1$, et $\hat f(\xi) \to 0$ à l'infini (**Riemann-Lebesgue**).
• **Formule de transfert** : pour $f, g \in L^1$, $\displaystyle\int_{\mathbb{R}}\hat fg = \int_{\mathbb{R}}f\hat g$ (Fubini).
:::

Règles de calcul :

| Fonction | Transformée |
|:---|:---|
| $f(x - a)$ | $e^{-ia\xi}\hat f(\xi)$ |
| $e^{iax}f(x)$ | $\hat f(\xi - a)$ |
| $f(\lambda x)$, $\lambda \neq 0$ | $\frac{1}{\lvert\lambda\rvert}\hat f\left(\frac{\xi}{\lambda}\right)$ |
| $f'(x)$ ($f$ de classe $\mathcal{C}^1$, $f, f' \in L^1$) | $i\xi\hat f(\xi)$ |
| $-ixf(x)$ ($xf \in L^1$) | $\hat f\,'(\xi)$ |
| $(f * g)(x) = \int f(x - y)g(y)\,dy$ | $\hat f(\xi)\hat g(\xi)$ |

:::theoreme Théorème d'inversion
Si $f \in L^1$ **et** $\hat f \in L^1$, alors, pour presque tout $x$,
$$f(x) = \frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{ix\xi}\,d\xi,$$
et l'égalité a lieu partout si $f$ est continue. En particulier, la transformation de Fourier est **injective** sur $L^1$.
:::

:::contre-exemple L'hypothèse sur $\hat f$ n'est pas automatique
Pour $f = \mathbf{1}_{[-1 ; 1]}$, $\hat f(\xi) = \frac{2\sin\xi}{\xi}$ n'est pas intégrable. C'était prévisible : si $\hat f$ était intégrable, $f$ serait presque partout égale à une fonction continue.
:::

La transformation de Fourier n'est pas surjective de $L^1$ sur l'espace des fonctions continues de limite nulle à l'infini.

:::remarque En probabilités
La fonction caractéristique de $X$ est $\varphi_X(\xi) = \mathbb{E}(e^{i\xi X})$. L'injectivité s'étend aux mesures de probabilité : $\varphi_X$ caractérise la loi. La règle de convolution traduit la somme de variables indépendantes.
:::`
      },
      {
        title: r`10. Espace de Schwartz, théorie $L^2$, applications`,
        scope: 'externe',
        content: r`:::definition Espace de Schwartz
$\mathcal{S}(\mathbb{R})$ est l'ensemble des fonctions $\mathcal{C}^\infty$ telles que $x^pf^{(q)}(x)$ soit bornée pour tous $p, q \in \mathbb{N}$.
:::

:::propriete
La transformation de Fourier est une **bijection** de $\mathcal{S}(\mathbb{R})$ sur lui-même. Elle échange dérivation et multiplication par la variable, donc régularité et décroissance.
:::

:::theoreme Théorème de Plancherel
Pour $f \in L^1 \cap L^2$, $\hat f \in L^2$ et $\displaystyle\int_{\mathbb{R}}|\hat f|^2 = 2\pi\int_{\mathbb{R}}|f|^2$.

Par densité, la transformation de Fourier se prolonge de façon unique en une application linéaire continue $\mathcal{F}$ de $L^2(\mathbb{R})$ dans lui-même, et $\frac{1}{\sqrt{2\pi}}\mathcal{F}$ est une **isométrie bijective**. Pour $f, g \in L^2$ : $\displaystyle\int\overline{\hat f}\hat g = 2\pi\int\bar fg$.
:::

:::exemple
Pour $f = \mathbf{1}_{[-1 ; 1]}$ : $\displaystyle\int_{\mathbb{R}}\frac{4\sin^2\xi}{\xi^2}\,d\xi = 2\pi \times 2$, donc $\displaystyle\int_{\mathbb{R}}\frac{\sin^2\xi}{\xi^2}\,d\xi = \pi$.
:::

:::attention
Pour $f \in L^2 \setminus L^1$, $\mathcal{F}f$ n'est pas donnée par l'intégrale, qui n'a pas de sens : c'est la limite dans $L^2$ de $\int_{-A}^Af(x)e^{-ix\xi}\,dx$ quand $A \to +\infty$.
:::

:::theoreme Formule de Poisson
Pour $f \in \mathcal{S}(\mathbb{R})$, $\displaystyle\sum_{n \in \mathbb{Z}}f(n) = \sum_{n \in \mathbb{Z}}\hat f(2\pi n)$.
:::

:::theoreme Échantillonnage (Shannon)
Si $f \in L^2(\mathbb{R})$ et si $\hat f$ est nulle hors de $[-\pi ; \pi]$, alors $f$ est presque partout égale à une fonction continue, encore notée $f$, et
$$f(x) = \sum_{n \in \mathbb{Z}}f(n)\frac{\sin(\pi(x - n))}{\pi(x - n)}, \qquad \int_{\mathbb{R}}|f|^2 = \sum_{n \in \mathbb{Z}}|f(n)|^2.$$
:::

On l'obtient en développant $\hat f$ en série de Fourier : c'est une isométrie entre un espace de fonctions et $\ell^2(\mathbb{Z})$.

:::exemple Équation de la chaleur sur $\mathbb{R}$
Pour $\partial_tu = \partial_x^2u$, $u(0, \cdot) = f$, on obtient $\hat u(t, \xi) = e^{-t\xi^2}\hat f(\xi)$, donc $u(t, \cdot) = f * \dfrac{1}{\sqrt{4\pi t}}e^{-x^2/(4t)}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une série de Fourier et en déduire des sommes',
        example: r`$f$ est $2\pi$-périodique et $f(x) = x^2$ sur $[-\pi ; \pi]$.`,
        steps: [
          r`**1. Parité et régularité.** $f$ est paire : $b_n = 0$. Comme $f(\pi) = f(-\pi)$, elle est continue sur $\mathbb{R}$, et de classe $\mathcal{C}^1$ par morceaux : la série convergera normalement vers $f$.`,
          r`**2. Coefficients.** $a_0 = \displaystyle\frac{2}{\pi}\int_0^\pi x^2\,dx = \frac{2\pi^2}{3}$. Pour $n \geq 1$, deux intégrations par parties donnent $a_n = \displaystyle\frac{2}{\pi}\int_0^\pi x^2\cos(nx)\,dx = \frac{4(-1)^n}{n^2}$. Ne pas oublier que le terme constant de la série est $\dfrac{a_0}{2}$.`,
          r`**3. Développement.** Pour $x \in [-\pi ; \pi]$, $x^2 = \dfrac{\pi^2}{3} + 4\displaystyle\sum_{n \geq 1}\frac{(-1)^n}{n^2}\cos(nx)$.`,
          r`**4. Valeurs particulières.** En $x = \pi$ : $\pi^2 = \frac{\pi^2}{3} + 4\zeta(2)$, d'où $\zeta(2) = \frac{\pi^2}{6}$. En $x = 0$ : $\displaystyle\sum_{n \geq 1}\frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}$.`,
          r`**5. Parseval.** $\displaystyle\frac{1}{2\pi}\int_{-\pi}^\pi x^4\,dx = \frac{\pi^4}{5} = \frac{\pi^4}{9} + \frac{1}{2}\sum_{n \geq 1}\frac{16}{n^4}$, d'où $\zeta(4) = \dfrac{1}{8}\left(\dfrac{\pi^4}{5} - \dfrac{\pi^4}{9}\right) = \dfrac{\pi^4}{90}$.`
        ]
      },
      {
        title: 'Méthode : Choisir le bon théorème de convergence',
        example: r`Le créneau (signe de $x$ sur $]-\pi ; \pi[$), la fonction $|x|$, une fonction seulement continue, une fonction de carré intégrable.`,
        steps: [
          r`**Créneau** : $\mathcal{C}^1$ par morceaux, avec sauts. Le théorème de Dirichlet donne la convergence en tout point, vers $0$ (demi-somme) aux points de $\pi\mathbb{Z}$. Pas de convergence uniforme.`,
          r`**$|x|$ sur $[-\pi ; \pi]$** : continue et $\mathcal{C}^1$ par morceaux. Convergence normale.`,
          r`**Fonction seulement continue** : on ne sait rien, en général, sur $S_N(f)$. Le théorème de Fejér assure la convergence uniforme des moyennes $\sigma_N(f)$. Si l'on sait par ailleurs que $\sum|c_n(f)|$ converge, la série de Fourier converge normalement vers $f$.`,
          r`**Fonction de carré intégrable** : convergence de $S_N(f)$ vers $f$ en moyenne quadratique, égalité de Parseval.`,
          ['**Observer le phénomène de Gibbs.**', '```python', 'import numpy as np', '', 'def S(N, x):', '    """Somme partielle de la série de Fourier du créneau."""', '    k = np.arange(1, N + 1, 2)', '    return (4 / np.pi) * (np.sin(np.outer(x, k)) / k).sum(axis=1)', '', 'x = np.linspace(1e-4, np.pi / 2, 20001)', 'for N in (11, 51, 201):', '    print(N, S(N, x).max())   # environ 1,18 : le maximum ne tend pas vers 1', '```'].join('\n')
        ]
      },
      {
        title: r`Méthode : Résoudre une équation par transformation de Fourier (externe)`,
        example: r`Trouver $u \in \mathcal{S}(\mathbb{R})$ telle que $-u'' + u = f$, avec $f \in \mathcal{S}(\mathbb{R})$ donnée.`,
        steps: [
          r`**1. Analyse.** Si $u$ convient, on applique la transformation de Fourier : $\widehat{u''}(\xi) = (i\xi)^2\hat u(\xi) = -\xi^2\hat u(\xi)$, donc $(1 + \xi^2)\hat u(\xi) = \hat f(\xi)$ et $\hat u(\xi) = \dfrac{\hat f(\xi)}{1 + \xi^2}$. L'injectivité donne l'unicité.`,
          r`**2. Reconnaître un produit de transformées.** $\dfrac{1}{1 + \xi^2}$ est la transformée de $E(x) = \dfrac{1}{2}e^{-|x|}$. Donc $\hat u = \hat E\hat f = \widehat{E * f}$ et $u(x) = \displaystyle\frac{1}{2}\int_{\mathbb{R}}e^{-|x - y|}f(y)\,dy$.`,
          r`**3. Synthèse.** $\xi \mapsto \frac{\hat f(\xi)}{1 + \xi^2}$ est dans $\mathcal{S}(\mathbb{R})$, car $\frac{1}{1 + \xi^2}$ est $\mathcal{C}^\infty$ et toutes ses dérivées sont bornées. C'est donc la transformée d'un unique $u \in \mathcal{S}(\mathbb{R})$, qui est bien solution.`,
          r`**4. Interprétation.** Les solutions de l'équation homogène, $\alpha e^x + \beta e^{-x}$, ne sont pas bornées sauf la solution nulle : imposer la décroissance suffit à sélectionner une unique solution. Contrôle : $u \geq 0$ si $f \geq 0$, et $\int u = \int f$ (valeur en $\xi = 0$).`
        ]
      }
    ],
    developments: [
      {
        title: 'Théorème de Fejér et théorèmes de Weierstrass',
        lessons: agregLecons([201, 209, 241, 246], [213, 411, 413, 434]),
        statement: r`Soit $f : \mathbb{R} \to \mathbb{C}$ continue et $2\pi$-périodique, et $\sigma_N(f) = \dfrac{1}{N}\displaystyle\sum_{n=0}^{N-1}S_n(f)$. Alors $\sigma_N(f) \to f$ uniformément sur $\mathbb{R}$.
**Conséquence.** Toute fonction continue sur un segment de $\mathbb{R}$ est limite uniforme sur ce segment d'une suite de polynômes.`,
        proof: r`:::idee
La moyenne $\sigma_N(f)(x)$ est une moyenne pondérée des valeurs de $f$ autour de $x$, avec un poids positif de plus en plus concentré en $x$. La continuité uniforme de $f$ permet de conclure. Pour les polynômes, on se ramène à une fonction paire de $\theta$ en posant $x = \cos\theta$.
:::

**Étape 1 : le noyau de Fejér.** On a
$$S_n(f)(x) = \sum_{k=-n}^n\frac{1}{2\pi}\int_{-\pi}^{\pi}f(u)e^{ik(x - u)}\,du = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)D_n(t)\,dt, \qquad D_n(t) = \sum_{k=-n}^ne^{ikt},$$
grâce au changement de variable $t = x - u$ et à la périodicité. Donc $\sigma_N(f)(x) = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)K_N(t)\,dt$ avec $K_N = \frac{1}{N}\sum_{n=0}^{N-1}D_n$.

Pour $t \notin 2\pi\mathbb{Z}$, une somme géométrique donne $D_n(t)\sin\frac{t}{2} = \sin\left(\left(n + \frac{1}{2}\right)t\right)$, puis
$$NK_N(t)\sin\frac{t}{2} = \operatorname{Im}\left(\sum_{n=0}^{N-1}e^{i(n + 1/2)t}\right) = \operatorname{Im}\left(\frac{e^{iNt} - 1}{e^{it/2} - e^{-it/2}}\right) = \frac{1 - \cos(Nt)}{2\sin\frac{t}{2}} = \frac{\sin^2\frac{Nt}{2}}{\sin\frac{t}{2}}.$$
Finalement
$$K_N(t) = \frac{1}{N}\left(\frac{\sin\frac{Nt}{2}}{\sin\frac{t}{2}}\right)^2.$$

**Étape 2 : trois propriétés.**
• **(a)** $K_N \geq 0$.
• **(b)** $\displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}K_N(t)\,dt = 1$, car chaque $D_n$ est de moyenne $1$ (seul le terme $k = 0$ contribue).
• **(c)** Pour $0 < \delta < \pi$ et $\delta \leq |t| \leq \pi$, $0 \leq K_N(t) \leq \dfrac{1}{N\sin^2\frac{\delta}{2}}$, qui tend vers $0$ quand $N \to +\infty$.

**Étape 3 : convergence uniforme.** Soit $\varepsilon > 0$. C'est ici que sert la **continuité** de $f$ : continue et périodique, elle est bornée et uniformément continue. Il existe donc $\delta \in ]0 ; \pi[$ tel que $|f(x - t) - f(x)| \leq \varepsilon$ pour tout $x$ et tout $|t| \leq \delta$. D'après (b), puis (a),
$$|\sigma_N(f)(x) - f(x)| = \left|\frac{1}{2\pi}\int_{-\pi}^{\pi}\big(f(x - t) - f(x)\big)K_N(t)\,dt\right| \leq \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x - t) - f(x)|\,K_N(t)\,dt.$$
On coupe l'intégrale. Sur $|t| \leq \delta$, la contribution est au plus $\varepsilon$, d'après (a) et (b). Sur $\delta \leq |t| \leq \pi$, elle est au plus $2\|f\|_\infty\dfrac{1}{N\sin^2\frac{\delta}{2}}$, d'après (c). Donc
$$\|\sigma_N(f) - f\|_\infty \leq \varepsilon + \frac{2\|f\|_\infty}{N\sin^2\frac{\delta}{2}} \leq 2\varepsilon$$
pour $N$ assez grand. C'est la convergence uniforme.

**Étape 4 : théorème de Weierstrass.** Par une bijection affine, on se ramène à une fonction $g$ continue sur $[-1 ; 1]$. La fonction $f : \theta \mapsto g(\cos\theta)$ est continue, $2\pi$-périodique et **paire**.

Ses coefficients $b_k$ sont nuls, donc $\sigma_N(f)(\theta)$ est une combinaison linéaire de $1, \cos\theta, \dots, \cos((N-1)\theta)$. Or, pour tout $k$, il existe un polynôme $T_k$ tel que $\cos(k\theta) = T_k(\cos\theta)$ (récurrence $T_{k+1} = 2XT_k - T_{k-1}$, avec $T_0 = 1$ et $T_1 = X$). Donc $\sigma_N(f)(\theta) = P_N(\cos\theta)$ avec $P_N$ polynôme, et
$$\sup_{x \in [-1 ; 1]}|P_N(x) - g(x)| = \sup_{\theta \in \mathbb{R}}|\sigma_N(f)(\theta) - f(\theta)| \to 0. \qquad \blacksquare$$

**Prolongement (programme externe).** Pour $f \in L^p(\mathbb{T})$, $1 \leq p < +\infty$, l'inégalité de Jensen pour la mesure de probabilité $K_N(t)\frac{dt}{2\pi}$ et le théorème de Fubini donnent $\|\sigma_N(f)\|_p \leq \|f\|_p$. On en déduit $\|\sigma_N(f) - f\|_p \to 0$ : on approche $f$ dans $L^p$ par $g$ continue, et $\|\sigma_N(f) - f\|_p \leq 2\|f - g\|_p + \|\sigma_N(g) - g\|_\infty$.`,
        tips: [
          r`Dire où sert la **positivité** : c'est elle qui permet de majorer par $K_N$ lui-même. Avec $D_N$, il faudrait $|D_N|$, dont l'intégrale tend vers $+\infty$.`,
          r`Question probable : peut-on remplacer $\sigma_N(f)$ par $S_N(f)$ ? Non pour une fonction seulement continue.`,
          r`Pour la leçon sur les espaces de fonctions, conclure par la densité des polynômes trigonométriques dans $L^2(\mathbb{T})$, qui donne la base hilbertienne $(e^{int})_{n \in \mathbb{Z}}$.`
        ]
      },
      {
        title: r`Inégalité isopérimétrique par les séries de Fourier`,
        lessons: agregLecons([219, 246], [213, 220, 411, 418]),
        statement: r`**1. (Wirtinger)** Soit $f : \mathbb{R} \to \mathbb{R}$ de classe $\mathcal{C}^1$, $2\pi$-périodique, telle que $\int_0^{2\pi}f = 0$. Alors $\displaystyle\int_0^{2\pi}f^2 \leq \int_0^{2\pi}f'^2$, avec égalité si et seulement si $f(t) = \alpha\cos t + \beta\sin t$.
**2.** Soit $\Gamma$ une courbe plane fermée simple, de classe $\mathcal{C}^1$ et régulière, de longueur $L$, et $\mathcal{A}$ l'aire du domaine qu'elle délimite. Alors
$$L^2 \geq 4\pi\mathcal{A},$$
avec égalité si et seulement si $\Gamma$ est un cercle.`,
        proof: r`:::idee
L'inégalité de Wirtinger se lit sur les coefficients de Fourier, car dériver multiplie $c_n$ par $in$. On exprime ensuite l'aire par une intégrale le long de la courbe, et on la majore en utilisant une vitesse de parcours constante.
:::

**Étape 1 : inégalité de Wirtinger (point 1).** Une intégration par parties donne $c_n(f') = in\,c_n(f)$ pour tout $n \in \mathbb{Z}$, car le terme de bord est nul par périodicité. Les fonctions $f$ et $f'$ sont continues : l'égalité de Parseval s'applique aux deux. Comme $c_0(f) = 0$,
$$\frac{1}{2\pi}\int_0^{2\pi}(f'^2 - f^2) = \sum_{n \in \mathbb{Z}}(n^2 - 1)|c_n(f)|^2 = \sum_{|n| \geq 2}(n^2 - 1)|c_n(f)|^2 \geq 0.$$
Il y a égalité si et seulement si $c_n(f) = 0$ pour $|n| \geq 2$. Dans ce cas, $f$ et $t \mapsto c_1(f)e^{it} + c_{-1}(f)e^{-it}$ sont continues et ont les mêmes coefficients de Fourier : elles sont égales. Comme $f$ est réelle, elle est de la forme $\alpha\cos t + \beta\sin t$. Réciproquement, ces fonctions donnent l'égalité.

**Étape 2 : choix d'un bon paramétrage.** La courbe est régulière : on peut la paramétrer proportionnellement à l'abscisse curviligne. On obtient $\gamma = (x, y) : \mathbb{R} \to \mathbb{R}^2$ de classe $\mathcal{C}^1$, $2\pi$-périodique, injective sur $[0 ; 2\pi[$, telle que
$$x'(t)^2 + y'(t)^2 = \left(\frac{L}{2\pi}\right)^2 \qquad (t \in \mathbb{R}).$$
Une translation ne change ni $L$ ni $\mathcal{A}$ : on peut supposer $\displaystyle\int_0^{2\pi}x(t)\,dt = 0$.

**Étape 3 : majoration de l'aire.** La formule de Green-Riemann donne $\mathcal{A} = \left|\displaystyle\int_0^{2\pi}x(t)y'(t)\,dt\right|$. Quitte à changer le sens de parcours, on suppose cette intégrale positive. Alors
$$2\mathcal{A} = \int_0^{2\pi}2xy'\,dt \leq \int_0^{2\pi}(x^2 + y'^2)\,dt \leq \int_0^{2\pi}(x'^2 + y'^2)\,dt = 2\pi\left(\frac{L}{2\pi}\right)^2 = \frac{L^2}{2\pi},$$
la première inégalité venant de $2xy' \leq x^2 + y'^2$, la seconde de l'inégalité de Wirtinger appliquée à $x$, de moyenne nulle. D'où $L^2 \geq 4\pi\mathcal{A}$.

**Étape 4 : cas d'égalité.** S'il y a égalité, les deux inégalités sont des égalités. La seconde donne $x(t) = \alpha\cos t + \beta\sin t$. La première donne $\int_0^{2\pi}(x - y')^2 = 0$, donc $y' = x$ par continuité, et $y(t) = \alpha\sin t - \beta\cos t + y_0$. Ainsi
$$x(t)^2 + (y(t) - y_0)^2 = \alpha^2 + \beta^2 :$$
$\Gamma$ est contenue dans un cercle de rayon $R = \sqrt{\alpha^2 + \beta^2}$, et $R > 0$ car $\gamma$ est injective sur $[0 ; 2\pi[$. En posant $\alpha = R\cos\varphi$ et $\beta = R\sin\varphi$, on a $\gamma(t) = (R\cos(t - \varphi), y_0 + R\sin(t - \varphi))$ : tout le cercle est décrit. Réciproquement, pour un cercle de rayon $R$, $L^2 = 4\pi^2R^2 = 4\pi\mathcal{A}$. $\blacksquare$`,
        tips: [
          r`Dire clairement ce qui est admis : la formule de Green-Riemann (absente du programme interne : l'énoncer avec ses hypothèses) et le fait qu'une courbe fermée simple délimite un domaine borné (théorème de Jordan).`,
          r`Le paramétrage est essentiel : sans vitesse constante, $\int(x'^2 + y'^2)$ ne s'exprime pas en fonction de $L$. L'inégalité de Cauchy-Schwarz donne alors seulement $\int_0^{2\pi}(x'^2 + y'^2) \geq \frac{L^2}{2\pi}$, dans le mauvais sens.`,
          r`Se préparer à une question sur la moyenne nulle : sans elle, l'inégalité de Wirtinger est fausse pour les constantes.`
        ]
      },
      {
        title: r`Inversion de Fourier dans $L^1(\mathbb{R})$ par les gaussiennes`,
        scope: 'externe',
        lessons: agregLecons([234, 236, 239, 250], []),
        statement: r`**1.** Pour tout $u \in \mathbb{R}$, $\displaystyle\int_{\mathbb{R}}e^{-s^2/2}e^{ius}\,ds = \sqrt{2\pi}\,e^{-u^2/2}$.
**2.** Soit $f \in L^1(\mathbb{R})$ telle que $\hat f \in L^1(\mathbb{R})$. Pour presque tout $x \in \mathbb{R}$,
$$f(x) = \frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{ix\xi}\,d\xi,$$
et l'égalité a lieu partout si $f$ est continue.
**Application.** $\displaystyle\int_{\mathbb{R}}\frac{e^{ixt}}{1 + t^2}\,dt = \pi e^{-|x|}$ pour tout $x \in \mathbb{R}$.`,
        proof: r`:::idee
On ne peut pas permuter directement les deux intégrales. On ajoute un facteur gaussien, qui rend l'intégrale double absolument convergente, et on reconnaît une convolution par une gaussienne très concentrée. Puis on fait disparaître ce facteur.
:::

**Étape 1 : transformée de la gaussienne (point 1).** Posons $G(u) = \displaystyle\int_{\mathbb{R}}e^{-s^2/2}e^{ius}\,ds$. La dérivée de l'intégrande par rapport à $u$ est majorée en module par $|s|e^{-s^2/2}$, intégrable et indépendante de $u$ : $G$ est de classe $\mathcal{C}^1$, et une intégration par parties donne
$$G'(u) = \int_{\mathbb{R}}ise^{-s^2/2}e^{ius}\,ds = \left[-ie^{-s^2/2}e^{ius}\right]_{-\infty}^{+\infty} + i\int_{\mathbb{R}}e^{-s^2/2} \cdot iue^{ius}\,ds = -uG(u).$$
Donc $G(u) = G(0)e^{-u^2/2}$. Enfin, $G(0) > 0$ et, par le théorème de Tonelli puis un passage en coordonnées polaires,
$$G(0)^2 = \iint_{\mathbb{R}^2}e^{-(s^2 + t^2)/2}\,ds\,dt = 2\pi\int_0^{+\infty}\rho e^{-\rho^2/2}\,d\rho = 2\pi.$$

**Étape 2 : régularisation (point 2).** On ne peut pas remplacer directement $\hat f$ par sa définition et permuter les intégrales : $(y, \xi) \mapsto f(y)e^{i(x - y)\xi}$ n'est pas intégrable sur $\mathbb{R}^2$. On introduit un facteur gaussien. Pour $\varepsilon > 0$, posons
$$J_\varepsilon(x) = \frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{-\varepsilon^2\xi^2/2}e^{ix\xi}\,d\xi.$$
Comme $(y, \xi) \mapsto |f(y)|e^{-\varepsilon^2\xi^2/2}$ est intégrable sur $\mathbb{R}^2$, le théorème de Fubini s'applique :
$$J_\varepsilon(x) = \int_{\mathbb{R}}f(y)\left(\frac{1}{2\pi}\int_{\mathbb{R}}e^{-\varepsilon^2\xi^2/2}e^{i(x - y)\xi}\,d\xi\right)dy = \int_{\mathbb{R}}f(y)\gamma_\varepsilon(x - y)\,dy,$$
où, d'après l'étape 1 et le changement de variable $s = \varepsilon\xi$, $\gamma_\varepsilon(v) = \dfrac{1}{\varepsilon\sqrt{2\pi}}e^{-v^2/(2\varepsilon^2)}$. Ainsi $J_\varepsilon = f * \gamma_\varepsilon$, et $\gamma_\varepsilon$ est positive, d'intégrale $1$.

**Étape 3 : limite ponctuelle.** Comme $\hat f \in L^1$, la convergence dominée (domination par $|\hat f|$) donne, pour **tout** $x$,
$$J_\varepsilon(x) \xrightarrow[\varepsilon \to 0]{} \frac{1}{2\pi}\int_{\mathbb{R}}\hat f(\xi)e^{ix\xi}\,d\xi =: g(x).$$

**Étape 4 : limite dans $L^1$.** Avec $y = x - \varepsilon v$, $J_\varepsilon(x) - f(x) = \displaystyle\int_{\mathbb{R}}\big(f(x - \varepsilon v) - f(x)\big)\gamma_1(v)\,dv$. Par le théorème de Tonelli,
$$\|J_\varepsilon - f\|_1 \leq \int_{\mathbb{R}}\omega(\varepsilon v)\gamma_1(v)\,dv, \qquad \omega(h) = \int_{\mathbb{R}}|f(x - h) - f(x)|\,dx.$$
Or $\omega \leq 2\|f\|_1$ et $\omega(h) \to 0$ quand $h \to 0$ : c'est la continuité des translations dans $L^1$, claire pour une fonction continue à support compact et étendue par densité. La convergence dominée donne $\|J_\varepsilon - f\|_1 \to 0$.

**Étape 5 : conclusion.** Il existe une suite $\varepsilon_k \to 0$ telle que $J_{\varepsilon_k} \to f$ presque partout. Avec l'étape 3, $f = g$ presque partout. La fonction $g$ est continue (convergence dominée) : si $f$ l'est aussi, l'ensemble $\{f \neq g\}$ est un ouvert de mesure nulle, donc vide.

**Application.** Pour $f(x) = e^{-|x|}$, continue et intégrable,
$$\hat f(\xi) = \int_0^{+\infty}e^{-x}(e^{-ix\xi} + e^{ix\xi})\,dx = \frac{1}{1 + i\xi} + \frac{1}{1 - i\xi} = \frac{2}{1 + \xi^2},$$
qui est intégrable. L'inversion donne $e^{-|x|} = \displaystyle\frac{1}{2\pi}\int_{\mathbb{R}}\frac{2}{1 + \xi^2}e^{ix\xi}\,d\xi$, d'où la formule annoncée. $\blacksquare$`,
        tips: [
          r`Expliquer le rôle de la gaussienne : elle rend l'intégrale double absolument convergente, et sa transformée est une approximation de l'unité.`,
          r`Corollaire à citer : si $f \in L^1$ et $\hat f = 0$, alors $f = 0$ presque partout.`,
          r`Prolongement naturel : pour $f \in \mathcal{S}(\mathbb{R})$, l'inversion et la formule de transfert donnent $\int|\hat f|^2 = 2\pi\int|f|^2$, puis le théorème de Plancherel par densité.`
        ]
      },
      {
        title: 'Formule sommatoire de Poisson et fonction thêta',
        scope: 'externe',
        lessons: agregLecons([246, 250], []),
        statement: r`Soit $f : \mathbb{R} \to \mathbb{C}$ de classe $\mathcal{C}^1$. On suppose qu'il existe $C > 0$ tel que $|f(x)| + |f'(x)| \leq \dfrac{C}{1 + x^2}$ pour tout $x$. Alors, pour tout $x \in \mathbb{R}$,
$$\sum_{n \in \mathbb{Z}}f(x + n) = \sum_{n \in \mathbb{Z}}\hat f(2\pi n)e^{2i\pi nx},$$
les deux séries convergeant absolument.
**Application.** La fonction $\theta(t) = \displaystyle\sum_{n \in \mathbb{Z}}e^{-\pi n^2t}$, définie pour $t > 0$, vérifie $\theta(t) = \dfrac{1}{\sqrt{t}}\,\theta\left(\dfrac{1}{t}\right)$. En particulier, $\theta(t) \sim \dfrac{1}{\sqrt{t}}$ quand $t \to 0^+$.`,
        proof: r`:::idee
On rend $f$ périodique en additionnant ses translatées, puis on développe la fonction obtenue en série de Fourier. Ses coefficients sont des valeurs de $\hat f$.
:::

**Étape 1 : la fonction périodisée.** Soit $A > 0$. Pour $|x| \leq A$ et $|n| \geq 2A$, $|x + n| \geq |n| - A \geq \frac{|n|}{2}$, donc
$$|f(x + n)| + |f'(x + n)| \leq \frac{C}{1 + n^2/4}.$$
C'est le terme général d'une série convergente. Les séries $\sum_nf(x + n)$ et $\sum_nf'(x + n)$ convergent donc normalement sur tout segment. Par conséquent, $F(x) = \displaystyle\sum_{n \in \mathbb{Z}}f(x + n)$ définit une fonction de classe $\mathcal{C}^1$ sur $\mathbb{R}$. En décalant l'indice, $F(x + 1) = F(x)$ : elle est $1$-périodique.

**Étape 2 : série de Fourier de $F$.** Une fonction de classe $\mathcal{C}^1$ et $1$-périodique est somme de sa série de Fourier, qui converge normalement :
$$F(x) = \sum_{k \in \mathbb{Z}}c_k(F)e^{2i\pi kx}, \qquad c_k(F) = \int_0^1F(x)e^{-2i\pi kx}\,dx.$$

**Étape 3 : calcul des coefficients.** La série qui définit $F$ converge normalement sur $[0 ; 1]$, donc
$$c_k(F) = \sum_{n \in \mathbb{Z}}\int_0^1f(x + n)e^{-2i\pi kx}\,dx = \sum_{n \in \mathbb{Z}}\int_n^{n+1}f(y)e^{-2i\pi ky}\,dy = \int_{\mathbb{R}}f(y)e^{-2i\pi ky}\,dy = \hat f(2\pi k).$$
On a posé $y = x + n$ et utilisé $e^{2i\pi kn} = 1$. La dernière égalité vient de l'intégrabilité de $f$. La formule de Poisson en résulte.

**Étape 4 : fonction thêta.** Fixons $t > 0$ et soit $f(x) = e^{-\pi tx^2}$. Elle vérifie les hypothèses, car $f$ et $f'$ sont négligeables devant $\frac{1}{1 + x^2}$ à l'infini. La transformée de $e^{-ax^2}$ est $\sqrt{\frac{\pi}{a}}e^{-\xi^2/(4a)}$. Avec $a = \pi t$ et $\xi = 2\pi n$,
$$\hat f(2\pi n) = \frac{1}{\sqrt{t}}\,e^{-4\pi^2n^2/(4\pi t)} = \frac{1}{\sqrt{t}}\,e^{-\pi n^2/t}.$$
La formule de Poisson en $x = 0$ s'écrit $\theta(t) = \frac{1}{\sqrt{t}}\theta\left(\frac{1}{t}\right)$.

**Étape 5 : équivalent en $0$.** Pour $s \geq 1$, comme $n^2 \geq n$ si $n \geq 1$,
$$0 \leq \theta(s) - 1 = 2\sum_{n \geq 1}e^{-\pi n^2s} \leq 2\sum_{n \geq 1}e^{-\pi ns} = \frac{2e^{-\pi s}}{1 - e^{-\pi s}} \xrightarrow[s \to +\infty]{} 0.$$
Avec $s = \frac{1}{t}$, on obtient $\sqrt{t}\,\theta(t) = \theta\left(\frac{1}{t}\right) \to 1$, et même $\sqrt{t}\,\theta(t) = 1 + O(e^{-\pi/t})$. $\blacksquare$`,
        tips: [
          r`Bien vérifier les deux interversions : la dérivation terme à terme (étape 1) et l'intégration terme à terme (étape 3).`,
          r`Intérêt numérique : pour $t = 0{,}01$, il faut une trentaine de termes pour calculer $\theta(t)$ à $10^{-12}$ près directement, et un seul avec la formule.`,
          r`Autre application : avec $f(x) = \frac{1}{x^2 + a^2}$, $a > 0$, on obtient $\displaystyle\sum_{n \in \mathbb{Z}}\frac{1}{n^2 + a^2} = \frac{\pi}{a}\cdot\frac{1 + e^{-2\pi a}}{1 - e^{-2\pi a}}$.`
        ]
      }
    ],
    trueFalse: [
      { q: r`La série de Fourier d'une fonction continue $2\pi$-périodique converge en tout point.`, v: false, a: r`Il existe des fonctions continues dont la série de Fourier diverge en $0$. Avec le théorème de Banach-Steinhaus (hors programme) : les formes linéaires $f \mapsto S_N(f)(0)$ ont pour norme $\|D_N\|_1$, qui tend vers $+\infty$ ; elles ne peuvent donc pas être bornées en tout $f$.` },
      { q: r`Une fonction continue $2\pi$-périodique dont tous les coefficients de Fourier sont nuls est nulle.`, v: true, a: r`Les moyennes $\sigma_N(f)$ sont toutes nulles et convergent uniformément vers $f$ (Fejér). On peut aussi utiliser Parseval : $\int|f|^2 = 0$ avec $f$ continue.` },
      { q: r`Si $f$ est continue, $2\pi$-périodique et si $c_n(f) = O\left(\frac{1}{n^2}\right)$, la série de Fourier de $f$ converge uniformément vers $f$.`, v: true, a: r`Elle converge normalement, vers une fonction continue $g$. En intégrant terme à terme, $c_n(g) = c_n(f)$ pour tout $n$, donc $g = f$ par injectivité.` },
      { q: r`La série $\sum_{n \geq 1}\frac{\sin(nx)}{\sqrt{n}}$, qui converge pour tout $x$, est la série de Fourier d'une fonction continue par morceaux.`, v: false, a: r`Les coefficients d'une telle fonction seraient de carré sommable (Bessel). Or $b_n^2 = \frac{1}{n}$, terme général d'une série divergente. La convergence en tout point s'obtient par une transformation d'Abel.` },
      { q: r`(Programme externe.) Si $f \in L^1(\mathbb{R})$, alors $\hat f \in L^1(\mathbb{R})$.`, v: false, a: r`Pour $f$ indicatrice de $[-1 ; 1]$, $\hat f(\xi) = \frac{2\sin\xi}{\xi}$ n'est pas intégrable. Autre argument : si $\hat f$ était intégrable, $f$ serait presque partout égale à une fonction continue.` },
      { q: r`Une fonction continue $2\pi$-périodique $f$ est de classe $\mathcal{C}^\infty$ si et seulement si $n^kc_n(f) \to 0$ pour tout $k \in \mathbb{N}$.`, v: true, a: r`Si $f$ est $\mathcal{C}^\infty$, $n^kc_n(f) = (-i)^kc_n(f^{(k)}) \to 0$. Réciproquement, $|c_n(f)| \leq \frac{C_k}{|n|^{k+2}}$ permet de dériver $k$ fois terme à terme la série de Fourier, qui converge normalement vers $f$.` },
      { q: r`Si $f$ est continue $2\pi$-périodique et si $S_N(f)(0)$ converge, sa limite est $f(0)$.`, v: true, a: r`Si $S_N(f)(0) \to \ell$, les moyennes de Cesàro $\sigma_N(f)(0)$ tendent vers $\ell$. Or elles tendent vers $f(0)$ d'après le théorème de Fejér.` }
    ],
    traps: [
      r`Confondre les hypothèses des théorèmes : « continue » ne suffit pas pour la convergence de la série de Fourier, et « $\mathcal{C}^1$ par morceaux » sans continuité ne donne pas la convergence uniforme.`,
      r`Tracer ou étudier $f$ sur $]-\pi ; \pi[$ sans vérifier le raccord aux bornes : une fonction très régulière sur l'intervalle peut avoir un saut en $\pi$ une fois prolongée par périodicité.`,
      r`Se tromper de constante : oublier le facteur $\frac{1}{2}$ dans $\frac{a_0}{2}$ ou dans l'égalité de Parseval écrite avec $a_n$ et $b_n$, ou mélanger deux conventions de la transformation de Fourier.`,
      r`Écrire $\hat f(\xi) = \int f(x)e^{-ix\xi}\,dx$ pour $f \in L^2$ quelconque : l'intégrale peut ne pas avoir de sens. La définition passe par la densité de $L^1 \cap L^2$.`,
      r`Dériver terme à terme une série de Fourier dès qu'elle converge : pour $\sum\frac{(-1)^{n+1}}{n}\sin(nx)$, la série dérivée diverge grossièrement.`
    ],
    juryQuestions: [
      { q: r`Pourquoi le noyau de Dirichlet se prête-t-il moins bien à l'approximation que celui de Fejér ?`, a: r`Tous deux sont de moyenne $1$, mais $D_N$ change de signe et $\frac{1}{2\pi}\int|D_N|$ tend vers $+\infty$ comme $\ln N$. Dans la preuve de Fejér, la majoration utilise la positivité. Avec $D_N$, on ne peut conclure qu'en exploitant des oscillations, donc une régularité de $f$.` },
      { q: r`Interprétez géométriquement l'égalité de Parseval.`, a: r`C'est le théorème de Pythagore en dimension infinie : $\|f\|^2$ est la somme des carrés des coordonnées de $f$ dans la base hilbertienne $(e_n)$. L'application $f \mapsto (c_n(f))$ est une isométrie de $L^2(\mathbb{T})$ sur $\ell^2(\mathbb{Z})$, et l'égalité équivaut à la densité des polynômes trigonométriques.` },
      { q: r`Une fonction développable en série trigonométrique partout convergente a-t-elle cette série pour série de Fourier ?`, a: r`Si la convergence est uniforme, oui : on intègre terme à terme. Si elle est seulement simple, pas toujours : $\sum_{n \geq 2}\frac{\sin(nx)}{\ln n}$ converge en tout point (transformation d'Abel), mais ses coefficients ne sont pas de carré sommable. Ce n'est donc la série de Fourier d'aucune fonction de carré intégrable, ni même, résultat plus fin, d'aucune fonction intégrable.` },
      { q: r`Que se passe-t-il pour la série de Fourier d'une fonction $\pi$-périodique vue comme fonction $2\pi$-périodique ?`, a: r`Seuls les coefficients d'indice pair peuvent être non nuls : $c_n(f) = e^{in\pi}c_n(f)$, donc $c_n(f) = 0$ si $n$ est impair. De même, si $f(x + \pi) = -f(x)$, seuls les coefficients d'indice impair subsistent.` },
      { q: r`(Externe.) Une fonction non nulle peut-elle être à support compact ainsi que sa transformée de Fourier ?`, a: r`Non. Si $f \in L^1$ est à support compact, $\hat f$ se prolonge en une fonction entière $z \mapsto \int f(x)e^{-ixz}\,dx$. Si $\hat f$ est nulle hors d'un compact de $\mathbb{R}$, elle est nulle sur un intervalle, donc partout par le principe des zéros isolés, et $f = 0$ par injectivité.` },
      { q: r`(Externe.) Trouvez une fonction qui soit vecteur propre de la transformation de Fourier.`, a: r`$e^{-x^2/2}$, pour la valeur propre $\sqrt{2\pi}$. Avec la normalisation unitaire, $\mathcal{F}^2f(x) = f(-x)$, donc $\mathcal{F}^4 = \mathrm{id}$ et les valeurs propres sont parmi $1, -1, i, -i$. Par exemple, $xe^{-x^2/2}$ est associée à $-i$.` }
    ],
    recap: [
      r`$c_n(f) = \frac{1}{2\pi}\int_{-\pi}^\pi f(t)e^{-int}\,dt$ ; $c_n(f') = in\,c_n(f)$ si $f$ est **continue** et $\mathcal{C}^1$ par morceaux.`,
      r`Dirichlet : $f$ de classe $\mathcal{C}^1$ par morceaux $\Rightarrow$ $S_N(f)(x) \to \frac{f(x^+) + f(x^-)}{2}$.`,
      r`Avec en plus la continuité sur $\mathbb{R}$ : convergence normale. Avec un saut : jamais de convergence uniforme (Gibbs).`,
      r`Fejér : $f$ continue $\Rightarrow$ $\sigma_N(f) \to f$ uniformément, car $K_N \geq 0$ est de moyenne $1$ et concentré en $0$.`,
      r`Parseval : $\frac{1}{2\pi}\int|f|^2 = \sum|c_n(f)|^2 = \frac{|a_0|^2}{4} + \frac12\sum(|a_n|^2 + |b_n|^2)$.`,
      r`Régularité de $f$ $\leftrightarrow$ décroissance des $c_n(f)$.`,
      r`Convention $e^{-ix\xi}$ : $e^{-ax^2}$ a pour transformée $\sqrt{\frac\pi a}\,e^{-\xi^2/(4a)}$, et $e^{-|x|}$ a pour transformée $\frac{2}{1 + \xi^2}$.`,
      r`Inversion (externe) : $f$ **et** $\hat f$ dans $L^1$, facteur $\frac{1}{2\pi}$. Plancherel : $\|\hat f\|_2^2 = 2\pi\|f\|_2^2$.`
    ],
    flashcards: [
      { q: r`Relation entre $c_n(f')$ et $c_n(f)$, et hypothèses ?`, a: r`$c_n(f') = in\,c_n(f)$ si $f$ est continue sur $\mathbb{R}$, $2\pi$-périodique et $\mathcal{C}^1$ par morceaux.` },
      { q: 'Énoncé du théorème de Dirichlet ?', a: r`Si $f$ est $2\pi$-périodique et $\mathcal{C}^1$ par morceaux, $S_N(f)(x) \to \frac{f(x^+) + f(x^-)}{2}$ pour tout $x$.` },
      { q: 'Quand la série de Fourier converge-t-elle normalement ?', a: r`Si $f$ est continue et $\mathcal{C}^1$ par morceaux ; plus généralement si $f$ est continue et $\sum|c_n(f)| < +\infty$.` },
      { q: 'Énoncé du théorème de Fejér ?', a: r`Si $f$ est continue et $2\pi$-périodique, les moyennes $\sigma_N(f)$ des sommes partielles convergent uniformément vers $f$.` },
      { q: r`Expression et propriétés du noyau de Fejér ?`, a: r`$K_N(x) = \frac{1}{N}\left(\frac{\sin(Nx/2)}{\sin(x/2)}\right)^2$ : positif, de moyenne $1$, uniformément petit hors de tout voisinage de $0$ (modulo $2\pi$).` },
      { q: r`Égalité de Parseval avec $a_n$ et $b_n$ ?`, a: r`$\displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}|f|^2 = \frac{|a_0|^2}{4} + \frac{1}{2}\sum_{n \geq 1}(|a_n|^2 + |b_n|^2)$.` },
      { q: 'Inégalité de Wirtinger ?', a: r`Si $f$ est $\mathcal{C}^1$, $2\pi$-périodique et de moyenne nulle : $\int_0^{2\pi}|f|^2 \leq \int_0^{2\pi}|f'|^2$.` },
      { q: r`Transformée de Fourier de $e^{-ax^2}$, $a > 0$ (convention $e^{-ix\xi}$) ?`, a: r`$\sqrt{\dfrac{\pi}{a}}\,e^{-\xi^2/(4a)}$.` },
      { q: r`Formule d'inversion et hypothèses (externe) ?`, a: r`Si $f$ et $\hat f$ sont dans $L^1(\mathbb{R})$ : $f(x) = \frac{1}{2\pi}\int\hat f(\xi)e^{ix\xi}\,d\xi$ presque partout.` },
      { q: 'Théorème de Plancherel (externe) ?', a: r`$\int|\hat f|^2 = 2\pi\int|f|^2$ sur $L^1 \cap L^2$, et prolongement en une bijection de $L^2(\mathbb{R})$, isométrique à un facteur $\sqrt{2\pi}$ près.` }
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
    X(1, 1, 'Coefficient de Fourier sans intégrale', 'Calculer un coefficient de Fourier',
      r`Soit $f(x) = 8\cos^3x$. Calculez $c_1(f) = \dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)e^{-ix}\,dx$.`, '3',
      r`Aucune intégrale n'est nécessaire : linéarisez.`,
      r`Remplacez $\cos x$ par $\frac{1}{2}(e^{ix} + e^{-ix})$ et développez le cube.`,
      r`$8\cos^3x = (e^{ix} + e^{-ix})^3 = e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}$. Par orthogonalité des $e^{inx}$, $c_1(f)$ est le coefficient de $e^{ix}$ : **3**.`),
    Q(2, 1, 'Somme de la série en un point de saut', 'Appliquer le théorème de Dirichlet',
      r`Soit $f$ la fonction $2\pi$-périodique telle que $f(x) = e^x$ sur $]-\pi ; \pi]$. Vers quoi converge sa série de Fourier au point $\pi$ ?`,
      [r`$\operatorname{ch}(\pi)$`, r`$e^\pi$`, r`$e^{-\pi}$`, r`Elle diverge`], 0,
      r`Quelles sont les limites à gauche et à droite de $f$ en $\pi$ ?`,
      r`La limite à droite en $\pi$ est, par périodicité, la limite à droite en $-\pi$.`,
      r`$f$ est $\mathcal{C}^1$ par morceaux. $f(\pi^-) = e^\pi$ et $f(\pi^+) = f((-\pi)^+) = e^{-\pi}$. Le théorème de Dirichlet donne la limite $\frac{e^\pi + e^{-\pi}}{2} = \operatorname{ch}(\pi)$, différente de $f(\pi) = e^\pi$.`),
    X(3, 1, 'Énergie d\'un polynôme trigonométrique', 'Appliquer l\'égalité de Parseval',
      r`Soit $f(x) = 1 + 2\cos x - 3\sin(2x)$. Calculez $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)^2\,dx$.`, '15/2',
      r`Ne développez pas le carré : les fonctions qui interviennent sont deux à deux orthogonales.`,
      r`La moyenne de $\cos^2(nx)$ ou de $\sin^2(nx)$ sur une période vaut $\frac{1}{2}$ pour $n \geq 1$.`,
      r`Par orthogonalité (Parseval), la moyenne de $f^2$ est $1^2 + \frac{2^2}{2} + \frac{(-3)^2}{2} = 1 + 2 + \frac{9}{2} =$ **15/2**.`),
    X(4, 2, 'Somme des inverses des carrés impairs', 'Déduire une somme d\'une série de Fourier',
      r`À l'aide de la fonction $2\pi$-périodique égale à $|x|$ sur $[-\pi ; \pi]$, on obtient $\displaystyle\sum_{k \geq 0}\frac{1}{(2k + 1)^2} = \lambda\pi^2$. Donnez $\lambda$.`, '1/8',
      r`Cette fonction est paire, continue et $\mathcal{C}^1$ par morceaux. Calculez ses coefficients $a_n$.`,
      r`$a_n = \dfrac{2((-1)^n - 1)}{\pi n^2}$ pour $n \geq 1$. En quel point évaluer la série ?`,
      r`$a_0 = \pi$ et $a_n = \frac{2((-1)^n - 1)}{\pi n^2}$, nul si $n$ est pair, égal à $-\frac{4}{\pi n^2}$ si $n$ est impair. Il y a convergence normale : $|x| = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k \geq 0}\frac{\cos((2k+1)x)}{(2k+1)^2}$. En $x = 0$, $\sum_{k \geq 0}\frac{1}{(2k+1)^2} = \frac{\pi^2}{8}$ : $\lambda =$ **1/8**.`),
    X(5, 2, 'Sinus redressé', 'Calculer un coefficient de Fourier',
      r`Soit $f(x) = |\sin x|$ et $a_2 = \dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi}f(x)\cos(2x)\,dx$. Calculez $\pi a_2$.`, '-4/3',
      r`Utilisez la parité pour vous ramener à $[0 ; \pi]$, où $|\sin x| = \sin x$.`,
      r`$\sin x\cos(2x) = \frac{1}{2}\big(\sin(3x) - \sin x\big)$.`,
      r`$\pi a_2 = 2\int_0^\pi\sin x\cos(2x)\,dx = \int_0^\pi\big(\sin(3x) - \sin x\big)\,dx = \frac{2}{3} - 2 =$ **-4/3**.`),
    Q(6, 2, 'Quelle conclusion est justifiée ?', 'Choisir un théorème de convergence',
      r`Soit $f$ la fonction $2\pi$-périodique telle que $f(x) = \sqrt{|x|}$ sur $[-\pi ; \pi]$. Laquelle de ces conclusions est correctement justifiée ?`,
      [r`Les moyennes $\sigma_N(f)$ convergent uniformément vers $f$, car $f$ est continue`, r`La série de Fourier converge normalement vers $f$, car toute fonction continue a cette propriété`, r`$S_N(f) \to f$ uniformément, car $f$ est de classe $\mathcal{C}^1$ par morceaux`, r`$c_n(f) = o\left(\frac{1}{n}\right)$, car $f$ est de classe $\mathcal{C}^1$`], 0,
      r`Étudiez la dérivée de $f$ au voisinage de $0$.`,
      r`« $\mathcal{C}^1$ par morceaux » exige que $f'$ ait des limites finies aux points de subdivision.`,
      r`$f$ est continue sur $\mathbb{R}$, mais $f'(x) = \frac{1}{2\sqrt{x}} \to +\infty$ quand $x \to 0^+$ : elle n'est ni $\mathcal{C}^1$, ni $\mathcal{C}^1$ par morceaux. Seul le théorème de Fejér s'applique directement. La continuité seule n'assure pas la convergence de la série de Fourier.`),
    X(7, 3, 'Meilleure approximation quadratique', 'Exploiter la projection orthogonale',
      r`Quelle est la plus petite valeur de $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}\big(8\cos^4x - \alpha - \beta\cos x - \gamma\sin x\big)^2\,dx$ quand $(\alpha, \beta, \gamma)$ décrit $\mathbb{R}^3$ ?`, '17/2',
      r`Il s'agit de la distance de $8\cos^4x$ à un sous-espace : quelle est la projection ?`,
      r`Linéarisez $8\cos^4x$, puis utilisez le théorème de Pythagore.`,
      r`$8\cos^4x = 2(1 + \cos 2x)^2 = 3 + 4\cos(2x) + \cos(4x)$. La projection orthogonale sur $\operatorname{Vect}(1, \cos, \sin)$ est la constante $3$. Le minimum est la moyenne de $\big(4\cos(2x) + \cos(4x)\big)^2$, soit $\frac{16}{2} + \frac{1}{2} =$ **17/2**.`),
    X(8, 3, 'Puissance quatrième du sinus cardinal (externe)', 'Appliquer le théorème de Plancherel',
      r`On écrit $\displaystyle\int_{\mathbb{R}}\left(\frac{\sin x}{x}\right)^4dx = k\pi$. Donnez $k$.`, '2/3',
      r`De quelle fonction $\left(\frac{\sin\xi}{\xi}\right)^2$ est-elle la transformée de Fourier, à une constante près ?`,
      r`La transformée de l'indicatrice $\chi$ de $[-1 ; 1]$ est $\frac{2\sin\xi}{\xi}$ ; calculez $\chi * \chi$.`,
      r`$(\chi * \chi)(x) = \max(2 - |x|, 0)$, de transformée $\frac{4\sin^2\xi}{\xi^2}$. Par Plancherel, $\int_{\mathbb{R}}\frac{16\sin^4\xi}{\xi^4}\,d\xi = 2\pi\int_{-2}^2(2 - |x|)^2\,dx = 2\pi \times \frac{16}{3} = \frac{32\pi}{3}$. Donc $\int_{\mathbb{R}}\left(\frac{\sin x}{x}\right)^4dx = \frac{2\pi}{3}$ : $k =$ **2/3**.`),
    X(9, 3, 'Une inégalité de type Wirtinger', 'Utiliser coefficients et dérivation',
      r`Quelle est la plus petite constante $C$ telle que $\displaystyle\int_0^{2\pi}|f|^2 \leq C\int_0^{2\pi}|f''|^2$ pour toute fonction $f$ de classe $\mathcal{C}^2$, $2\pi$-périodique, vérifiant $\displaystyle\int_0^{2\pi}f(t)\,dt = \int_0^{2\pi}f(t)\cos t\,dt = \int_0^{2\pi}f(t)\sin t\,dt = 0$ ?`, '1/16',
      r`Traduisez les trois conditions sur les coefficients $c_n(f)$.`,
      r`Exprimez les deux intégrales par l'égalité de Parseval, sachant que $c_n(f'') = -n^2c_n(f)$.`,
      r`Les conditions signifient $c_0(f) = c_1(f) = c_{-1}(f) = 0$. Donc $\int|f''|^2 = 2\pi\sum_{|n| \geq 2}n^4|c_n(f)|^2 \geq 16 \times 2\pi\sum_{|n| \geq 2}|c_n(f)|^2 = 16\int|f|^2$. L'égalité a lieu pour $f(t) = \cos(2t)$. La meilleure constante est **1/16**.`),
    X(10, 4, 'Équivalent d\'une somme de gaussiennes (externe)', 'Appliquer la formule de Poisson',
      r`Calculez $\displaystyle\lim_{t \to 0^+}\sqrt{t}\sum_{n \in \mathbb{Z}}e^{-\pi n^2t/9}$.`, '3',
      r`Une seule valeur de $n$ domine quand $t$ est grand, mais pas quand $t \to 0$ : quelle formule échange les deux régimes ?`,
      r`Avec $\theta(s) = \sum_ne^{-\pi n^2s}$, on a $\theta(s) = s^{-1/2}\theta(1/s)$.`,
      r`La somme est $\theta\left(\frac{t}{9}\right) = \sqrt{\frac{9}{t}}\,\theta\left(\frac{9}{t}\right)$. Quand $t \to 0^+$, $\frac{9}{t} \to +\infty$ et $\theta\left(\frac{9}{t}\right) \to 1$. Donc $\sqrt{t}\,\theta\left(\frac{t}{9}\right) \to$ **3**. (On retrouve ce résultat en comparant la somme à l'intégrale $\int_{\mathbb{R}}e^{-\pi tx^2/9}\,dx$.)`),
    Q(11, 4, 'Reconnaître une transformée de Fourier (externe)', 'Connaître les propriétés de la transformation de Fourier',
      r`Parmi ces fonctions de $\xi$, laquelle est la transformée de Fourier d'une fonction de $L^1(\mathbb{R})$ ?`,
      [r`$\dfrac{1}{1 + \xi^2}$`, r`$\dfrac{\xi^2}{1 + \xi^2}$`, r`L'indicatrice de $[-1 ; 1]$`, r`$\sin\xi$`], 0,
      r`Quelles propriétés a toujours la transformée d'une fonction intégrable ?`,
      r`Elle est continue et tend vers $0$ à l'infini. Éliminez trois fonctions.`,
      r`La transformée d'une fonction intégrable est continue et tend vers $0$ à l'infini. $\frac{\xi^2}{1 + \xi^2}$ tend vers $1$, l'indicatrice n'est pas continue (ni égale presque partout à une fonction continue), $\sin\xi$ n'a pas de limite. Et $\frac{1}{1 + \xi^2}$ est la transformée de $\frac{1}{2}e^{-|x|}$.`),
    X(12, 4, 'Intégrale par le noyau de Poisson', 'Appliquer l\'égalité de Parseval',
      r`Calculez $\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}\frac{9}{(5 - 4\cos x)^2}\,dx$.`, '5/3',
      r`Cherchez la série de Fourier de $\dfrac{3}{5 - 4\cos x}$ sans calculer d'intégrale.`,
      r`Calculez $\displaystyle\sum_{n \in \mathbb{Z}}\rho^{|n|}e^{inx}$ pour $0 < \rho < 1$, puis choisissez $\rho$.`,
      r`Pour $0 < \rho < 1$, $\sum_{n \in \mathbb{Z}}\rho^{|n|}e^{inx} = \frac{1 - \rho^2}{1 - 2\rho\cos x + \rho^2}$. Avec $\rho = \frac{1}{2}$, on trouve $\frac{3/4}{5/4 - \cos x} = \frac{3}{5 - 4\cos x}$. La convergence est normale, donc $c_n = 2^{-|n|}$. Par Parseval, l'intégrale vaut $\sum_{n \in \mathbb{Z}}4^{-|n|} = 1 + 2 \times \frac{1/4}{3/4} =$ **5/3**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-19-ds-01', title: 'Vrai ou faux justifié : séries de Fourier', difficulty: 2, points: 6,
      statement: r`Toutes les fonctions sont $2\pi$-périodiques, et $(f * g)(x) = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x - t)g(t)\,dt$. Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $f$ est continue, à valeurs réelles, et si tous ses coefficients $c_n(f)$ sont réels, alors $f$ est paire.
2. Si $f$ est continue et si $\displaystyle\sum_{n \in \mathbb{Z}}n^2|c_n(f)|^2 < +\infty$, alors $f$ est de classe $\mathcal{C}^1$.
3. Si $f$ est continue et si $\displaystyle\sum_{n \in \mathbb{Z}}n^2|c_n(f)|^2 < +\infty$, alors la série de Fourier de $f$ converge normalement vers $f$.
4. Toute suite $(c_n)_{n \in \mathbb{Z}}$ de limite nulle en $\pm\infty$ est la suite des coefficients de Fourier d'une fonction continue.
5. Si $f$ est continue et vérifie $f * f = f$, alors $f$ est un polynôme trigonométrique.`,
      solution: r`**1. Vrai.** Soit $g(x) = f(-x)$. Alors $c_n(g) = c_{-n}(f) = \overline{c_n(f)}$, car $f$ est réelle, et $\overline{c_n(f)} = c_n(f)$ par hypothèse. Les fonctions continues $f$ et $g$ ont les mêmes coefficients de Fourier : elles sont égales.

**2. Faux.** Soit $f$ égale à $|x|$ sur $[-\pi ; \pi]$. Ses coefficients sont $c_n(f) = \frac{(-1)^n - 1}{\pi n^2}$ pour $n \neq 0$, donc $n^2|c_n(f)|^2 \leq \frac{4}{\pi^2n^2}$, terme général d'une série convergente. Pourtant $f$ n'est pas dérivable en $0$.

**3. Vrai.** Pour $n \neq 0$, $|c_n(f)| = \frac{1}{|n|} \cdot |n||c_n(f)| \leq \frac{1}{2}\left(\frac{1}{n^2} + n^2|c_n(f)|^2\right)$. Donc $\sum|c_n(f)|$ converge, et la série de Fourier converge normalement vers une fonction continue $g$. En intégrant terme à terme, $c_n(g) = c_n(f)$ pour tout $n$, donc $g = f$.

**4. Faux.** Pour $f$ continue, l'inégalité de Bessel donne $\sum|c_n(f)|^2 < +\infty$. La suite définie par $c_0 = 0$ et $c_n = \frac{1}{\sqrt{|n|}}$ pour $n \neq 0$ tend vers $0$, mais $\sum\frac{1}{|n|}$ diverge.

**5. Vrai.** On a $c_n(f)^2 = c_n(f * f) = c_n(f)$, donc $c_n(f) \in \{0, 1\}$ pour tout $n$. Or $c_n(f) \to 0$ quand $|n| \to +\infty$ (Riemann-Lebesgue ou Bessel) : seul un nombre fini de coefficients valent $1$. La fonction $f$ et le polynôme trigonométrique $\displaystyle\sum_{c_n(f) = 1}e^{inx}$ sont continus et ont les mêmes coefficients : ils sont égaux.`
    },
    {
      id: 'agreg-19-ds-02', title: 'Équation de la chaleur sur un anneau', difficulty: 3, points: 8,
      statement: r`Soit $f : \mathbb{R} \to \mathbb{R}$ continue, $2\pi$-périodique et de classe $\mathcal{C}^1$ par morceaux. On cherche une fonction $u : [0 ; +\infty[ \times \mathbb{R} \to \mathbb{R}$, continue, $2\pi$-périodique en $x$, de classe $\mathcal{C}^2$ sur $]0 ; +\infty[ \times \mathbb{R}$, telle que
$$\frac{\partial u}{\partial t} = \frac{\partial^2u}{\partial x^2} \quad \text{pour } t > 0, \qquad u(0, x) = f(x).$$

1. Montrer que $u(t, x) = \displaystyle\sum_{n \in \mathbb{Z}}c_n(f)e^{-n^2t}e^{inx}$ définit une solution, et qu'elle est de classe $\mathcal{C}^\infty$ sur $]0 ; +\infty[ \times \mathbb{R}$.
2. Montrer que c'est la seule. On pourra étudier $N(t) = \displaystyle\int_0^{2\pi}v(t, x)^2\,dx$, où $v$ est la différence de deux solutions.
3. Montrer qu'il existe $K > 0$ tel que $|u(t, x) - c_0(f)| \leq Ke^{-t}$ pour tous $t \geq 0$ et $x \in \mathbb{R}$. Interpréter.
4. On prend $f(x) = |x|$ sur $[-\pi ; \pi]$. Écrire $u(t, x)$, puis montrer que
$$\left|u(t, 0) - \left(\frac{\pi}{2} - \frac{4}{\pi}e^{-t}\right)\right| \leq 0{,}3\,e^{-9t} \qquad (t \geq 0).$$
5. Soit $T > 0$. Montrer que la fonction $f$ de la question 4 ne peut pas être l'état à l'instant $T$ d'une solution issue d'une donnée initiale continue et $\mathcal{C}^1$ par morceaux.
6. On pose $E(t) = \displaystyle\frac{1}{2\pi}\int_0^{2\pi}u(t, x)^2\,dx$. Montrer que, pour $0 < t < T$, $E(t) \leq E(0)^{1 - t/T}E(T)^{t/T}$.`,
      solution: r`On note $c_n = c_n(f)$. Comme $f$ est continue et $\mathcal{C}^1$ par morceaux, $\sum|c_n| < +\infty$ et $f(x) = \sum c_ne^{inx}$.

**1.** *Continuité.* Pour $t \geq 0$, $|c_ne^{-n^2t}e^{inx}| \leq |c_n|$ : la série converge normalement sur $[0 ; +\infty[ \times \mathbb{R}$. Donc $u$ y est continue, $2\pi$-périodique en $x$, et $u(0, \cdot) = f$. Elle est réelle, car $c_{-n} = \overline{c_n}$.
*Régularité.* Soit $t_0 > 0$. Une dérivée partielle quelconque du terme général, $j$ fois en $t$ et $k$ fois en $x$, est majorée sur $[t_0 ; +\infty[ \times \mathbb{R}$ par $|c_n|\,|n|^{2j + k}e^{-n^2t_0}$, terme général d'une série convergente. On peut donc dériver terme à terme à tout ordre sur $]t_0 ; +\infty[ \times \mathbb{R}$, pour tout $t_0 > 0$ : $u$ est $\mathcal{C}^\infty$. Chaque terme vérifie l'équation ($\partial_t$ et $\partial_x^2$ le multiplient tous deux par $-n^2$), donc $u$ aussi.

**2.** Soit $v$ la différence de deux solutions : elle vérifie l'équation et $v(0, \cdot) = 0$. Pour $t > 0$, on dérive sous l'intégrale (fonction $\mathcal{C}^1$ sur un segment) puis on intègre par parties, les termes de bord s'annulant par périodicité :
$$N'(t) = 2\int_0^{2\pi}v\,\partial_tv\,dx = 2\int_0^{2\pi}v\,\partial_x^2v\,dx = -2\int_0^{2\pi}(\partial_xv)^2\,dx \leq 0.$$
De plus, $N$ est continue sur $[0 ; +\infty[$ et $N(0) = 0$. Comme $N \geq 0$ et $N$ décroît, $N = 0$. La fonction continue $v(t, \cdot)$ est donc nulle pour tout $t$.

**3.** $|u(t, x) - c_0| \leq \displaystyle\sum_{n \neq 0}|c_n|e^{-n^2t} \leq e^{-t}\sum_{n \neq 0}|c_n|$, car $n^2 \geq 1$. On prend $K = 1 + \sum_{n \neq 0}|c_n|$. La température tend uniformément, à vitesse exponentielle, vers la moyenne de la température initiale.

**4.** On a $|x| = \frac{\pi}{2} - \frac{4}{\pi}\displaystyle\sum_{k \geq 0}\frac{\cos((2k+1)x)}{(2k+1)^2}$ sur $[-\pi ; \pi]$, donc
$$u(t, x) = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k \geq 0}\frac{e^{-(2k+1)^2t}}{(2k+1)^2}\cos((2k+1)x).$$
L'écart demandé est $\displaystyle\frac{4}{\pi}\sum_{k \geq 1}\frac{e^{-(2k+1)^2t}}{(2k+1)^2} \leq \frac{4}{\pi}e^{-9t}\left(\frac{\pi^2}{8} - 1\right)$, et $\frac{4}{\pi}\left(\frac{\pi^2}{8} - 1\right) = \frac{\pi}{2} - \frac{4}{\pi} < 0{,}3$ (valeur approchée : $0{,}298$).

**5.** Si $f = w(T, \cdot)$, où $w$ est la solution issue de $g$, alors $f$ est de classe $\mathcal{C}^\infty$ d'après la question 1. Or $x \mapsto |x|$ n'est pas dérivable en $0$. (Plus précisément, on aurait $c_n(f) = c_n(g)e^{-n^2T}$, décroissance bien plus rapide que $\frac{1}{n^2}$.) On ne peut pas remonter le temps : l'équation régularise de façon irréversible.

**6.** Par Parseval, $E(t) = \displaystyle\sum_{n \in \mathbb{Z}}|c_n|^2e^{-2n^2t}$. Posons $\lambda = \frac{t}{T} \in ]0 ; 1[$. Alors
$$|c_n|^2e^{-2n^2t} = \big(|c_n|^2\big)^{1 - \lambda}\big(|c_n|^2e^{-2n^2T}\big)^\lambda.$$
L'inégalité de Hölder pour les séries, avec les exposants conjugués $\frac{1}{1 - \lambda}$ et $\frac{1}{\lambda}$, donne $E(t) \leq E(0)^{1 - \lambda}E(T)^\lambda$. (Autrement dit, $\ln E$ est convexe si $f \neq 0$.)`
    },
    {
      id: 'agreg-19-ds-03', title: 'Fonctions höldériennes et convergence absolue', difficulty: 4, points: 10,
      statement: r`Soit $0 < \alpha \leq 1$. On note $H^\alpha$ l'ensemble des fonctions $f : \mathbb{R} \to \mathbb{C}$, $2\pi$-périodiques, pour lesquelles il existe $K \geq 0$ tel que $|f(x) - f(y)| \leq K|x - y|^\alpha$ pour tous $x, y \in \mathbb{R}$. On note $\|f\|_2^2 = \displaystyle\frac{1}{2\pi}\int_{-\pi}^{\pi}|f|^2$.

**Partie A : un théorème de convergence absolue**
Soit $f \in H^\alpha$, avec la constante $K$.
1. Montrer que, pour $n \neq 0$, $c_n(f) = \displaystyle\frac{1}{4\pi}\int_{-\pi}^{\pi}\left(f(x) - f\left(x + \frac{\pi}{n}\right)\right)e^{-inx}\,dx$. En déduire que $|c_n(f)| \leq \dfrac{K}{2}\left(\dfrac{\pi}{|n|}\right)^\alpha$.
2. Pour $h > 0$, soit $g_h(x) = f(x + h) - f(x - h)$. Exprimer $c_n(g_h)$, puis montrer que
$$4\sum_{n \in \mathbb{Z}}\sin^2(nh)\,|c_n(f)|^2 \leq K^2(2h)^{2\alpha}.$$
3. Pour $p \in \mathbb{N}$, soit $B_p = \{n \in \mathbb{Z} : 2^p \leq |n| < 2^{p+1}\}$. En choisissant $h = \dfrac{\pi}{2^{p+2}}$, montrer que $\displaystyle\sum_{n \in B_p}|c_n(f)|^2 \leq \frac{K^2}{2}\left(\frac{\pi}{2^{p+1}}\right)^{2\alpha}$.
4. On suppose $\alpha > \dfrac{1}{2}$. Montrer que $\displaystyle\sum_{n \in \mathbb{Z}}|c_n(f)| < +\infty$. Que peut-on en déduire sur la série de Fourier de $f$ ?

**Partie B : un exemple**
Soit $0 < \alpha < 1$ et $w(x) = \displaystyle\sum_{k \geq 0}2^{-k\alpha}\cos(2^kx)$.
5. Montrer que $w$ est bien définie et continue, et calculer ses coefficients de Fourier.
6. Montrer que $w \in H^\alpha$. On pourra, pour $0 < |h| \leq 1$, couper la somme en $N$ tel que $2^{-N-1} < |h| \leq 2^{-N}$.
7. La majoration de la question 1 est-elle optimale ? La réciproque de la question 4 (« si $f \in H^\alpha$ et si $\sum|c_n(f)| < +\infty$, alors $\alpha > \frac{1}{2}$ ») est-elle vraie ?`,
      solution: r`**1.** Par périodicité, le changement de variable $x \to x + \frac{\pi}{n}$ donne
$$c_n(f) = \frac{1}{2\pi}\int_{-\pi}^{\pi}f\left(x + \frac{\pi}{n}\right)e^{-inx}e^{-i\pi}\,dx = -\frac{1}{2\pi}\int_{-\pi}^{\pi}f\left(x + \frac{\pi}{n}\right)e^{-inx}\,dx.$$
La demi-somme de cette expression et de la définition de $c_n(f)$ est la formule annoncée. L'intégrande est majorée par $K\left(\frac{\pi}{|n|}\right)^\alpha$, d'où $|c_n(f)| \leq \frac{2\pi}{4\pi}K\left(\frac{\pi}{|n|}\right)^\alpha$.

**2.** $c_n(g_h) = (e^{inh} - e^{-inh})c_n(f) = 2i\sin(nh)c_n(f)$. L'égalité de Parseval, appliquée à la fonction continue $g_h$, donne
$$4\sum_{n \in \mathbb{Z}}\sin^2(nh)|c_n(f)|^2 = \|g_h\|_2^2 \leq \|g_h\|_\infty^2 \leq \big(K(2h)^\alpha\big)^2.$$

**3.** Pour $n \in B_p$ et $h = \frac{\pi}{2^{p+2}}$, on a $\frac{\pi}{4} \leq |n|h < \frac{\pi}{2}$, donc $\sin^2(nh) \geq \frac{1}{2}$. Comme $2h = \frac{\pi}{2^{p+1}}$, la question 2 donne
$$2\sum_{n \in B_p}|c_n(f)|^2 \leq 4\sum_{n \in B_p}\sin^2(nh)|c_n(f)|^2 \leq K^2\left(\frac{\pi}{2^{p+1}}\right)^{2\alpha}.$$

**4.** L'ensemble $B_p$ a $2 \times 2^p = 2^{p+1}$ éléments. Par l'inégalité de Cauchy-Schwarz,
$$\sum_{n \in B_p}|c_n(f)| \leq \sqrt{2^{p+1}}\left(\sum_{n \in B_p}|c_n(f)|^2\right)^{1/2} \leq \frac{K\pi^\alpha}{\sqrt{2}}\,2^{(p+1)\left(\frac{1}{2} - \alpha\right)}.$$
Si $\alpha > \frac{1}{2}$, c'est le terme général d'une série géométrique convergente. Les $B_p$ forment une partition de $\mathbb{Z} \setminus \{0\}$ : en sommant sur $p$, $\sum_n|c_n(f)| < +\infty$. Comme $f$ est continue, sa série de Fourier converge **normalement vers $f$** : la somme est une fonction continue ayant les mêmes coefficients que $f$.

**5.** $|2^{-k\alpha}\cos(2^kx)| \leq 2^{-k\alpha}$, terme général d'une série géométrique convergente : la convergence est normale sur $\mathbb{R}$, et $w$ est continue et $2\pi$-périodique. On peut calculer les coefficients terme à terme : $c_n(w) = \frac{1}{2}2^{-k\alpha}$ si $|n| = 2^k$ avec $k \in \mathbb{N}$, et $c_n(w) = 0$ sinon.

**6.** Soit $0 < |h| \leq 1$ et $N \in \mathbb{N}$ tel que $2^{-N-1} < |h| \leq 2^{-N}$. On a $|\cos(2^k(x + h)) - \cos(2^kx)| \leq \min(2^k|h|, 2)$, donc
$$|w(x + h) - w(x)| \leq |h|\sum_{k=0}^N2^{k(1 - \alpha)} + 2\sum_{k > N}2^{-k\alpha}.$$
*Première somme.* Elle est géométrique de raison $2^{1-\alpha} > 1$ : elle est majorée par $C_1(2^N)^{1-\alpha} \leq C_1|h|^{\alpha - 1}$, car $2^N \leq \frac{1}{|h|}$. La contribution est au plus $C_1|h|^\alpha$.
*Seconde somme.* Sans le facteur $2$, elle vaut $\frac{2^{-(N+1)\alpha}}{1 - 2^{-\alpha}} \leq C_2|h|^\alpha$, car $2^{-(N+1)} < |h|$.
Pour $|h| > 1$, $|w(x + h) - w(x)| \leq 2\|w\|_\infty \leq 2\|w\|_\infty|h|^\alpha$. Donc $w \in H^\alpha$.

**7.** *Optimalité.* Oui, pour l'ordre de grandeur : pour $n = 2^k$, $|c_n(w)| = \frac{1}{2}n^{-\alpha}$. On ne peut donc pas remplacer $O(|n|^{-\alpha})$ par $o(|n|^{-\alpha})$ pour toutes les fonctions de $H^\alpha$ (cas $0 < \alpha < 1$).
*Réciproque.* Non. Pour tout $\alpha \in ]0 ; 1[$, même petit, $w \in H^\alpha$ et $\sum_n|c_n(w)| = \sum_k2^{-k\alpha} < +\infty$. La condition $\alpha > \frac{1}{2}$ est suffisante, et non nécessaire pour une fonction donnée. $\blacksquare$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`C'est la valeur de $f$ au point $\pi$, mais $f$ y est discontinue : que dit alors le théorème de Dirichlet ?`,
      r`C'est la limite à droite de $f$ en $\pi$. Quel rôle joue la limite à gauche ?`,
      r`$f$ est de classe $\mathcal{C}^1$ par morceaux : le théorème de Dirichlet assure la convergence en tout point.`
    ],
    6: [
      r`Il existe des fonctions continues dont la série de Fourier diverge en un point : la continuité seule ne suffit pas.`,
      r`Calculez $f'(x)$ pour $x > 0$ : a-t-elle une limite finie en $0^+$ ?`,
      r`$f$ est-elle dérivable en $0$ ? Regardez le quotient $\frac{\sqrt x}{x}$ quand $x \to 0^+$.`
    ],
    11: [
      r`Cette fonction tend vers $1$ à l'infini. Que dit le lemme de Riemann-Lebesgue ?`,
      r`La transformée de Fourier d'une fonction intégrable est continue. Est-ce le cas ici ?`,
      r`Cette fonction n'a pas de limite à l'infini. Que dit le lemme de Riemann-Lebesgue ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
