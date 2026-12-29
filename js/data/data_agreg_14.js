/**
 * Agrégation, chapitre 14 : suites et séries de fonctions, séries entières, séries génératrices.
 * Cours, développements rédigés, exercices et sujets d'entraînement (métadonnées : js/data/chapters_agreg.js).
 * Textes en String.raw : les commandes LaTeX s'écrivent avec une seule barre oblique inverse.
 * Contenu original.
 */
(function () {
  const r = String.raw;
  const id = 'agreg-14';

  const COURSE = {
    title: 'AG-14 : Suites et séries de fonctions, séries entières',
    domain: 'Analyse',
    scope: 'both',
    intro: r`Peut-on dériver une somme infinie terme à terme ? Échanger une limite et une intégrale ? En général, non : une suite de fonctions continues peut avoir une limite discontinue.

**La question du chapitre :** quel mode de convergence faut-il pour que la limite garde les propriétés des fonctions de la suite ? Les **séries entières** sont le cas favorable : à l'intérieur de leur disque de convergence, toutes les opérations sont permises. Le bord du disque, lui, réserve des surprises.`,
    prerequis: [
      { id: 'L3-SDF', pour: r`convergences simple, uniforme et normale` },
      { id: 'L3-SER', pour: r`premières propriétés des séries entières` },
      { id: 'agreg-10', pour: r`séries numériques, comparaison, transformation d'Abel` }
    ],
    objectives: [
      r`Distinguer convergence simple, uniforme, uniforme sur tout compact et normale, contre-exemples à l'appui.`,
      r`Vérifier les hypothèses des théorèmes d'interversion avant de les utiliser.`,
      r`Déterminer un rayon de convergence, une somme, un développement en série entière.`,
      r`Étudier une série entière au bord de son disque : théorème d'Abel, théorème de Tauber.`,
      r`Traduire un problème de dénombrement par une série génératrice.`
    ],
    keyPoints: [
      {
        title: '1. Quatre modes de convergence à distinguer',
        content: r`Soit $(f_n)$ une suite de fonctions de $X$ dans $\mathbb{R}$ ou $\mathbb{C}$ (ou dans un espace de Banach). On note $\|g\|_\infty = \sup_X|g|$.

:::definition Suites de fonctions
• Convergence **simple** : $f_n(x) \to f(x)$ pour chaque $x \in X$.
• Convergence **uniforme** : $\|f_n - f\|_\infty \to 0$. Le rang ne dépend plus de $x$.
• Convergence **uniforme sur tout compact** : uniforme sur chaque compact contenu dans $X$. C'est le mode adapté aux propriétés locales (continuité, dérivabilité).
:::

:::exemple La suite $x^n$ sur $[0 ; 1[$
Elle converge simplement vers $0$. Prenons $x_n = 1 - \frac1n$ : $f_n(x_n) = \big(1 - \frac1n\big)^n \to \frac1e$. La convergence n'est donc pas uniforme sur $[0 ; 1[$. Elle l'est sur $[0 ; a]$ pour tout $a < 1$, car $\sup_{[0 ; a]}|f_n| = a^n \to 0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 235" width="420" height="235" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbes des fonctions x puissance n sur l'intervalle de 0 à 1, pour n égal à 1, 3, 10 et 40. Plus n est grand, plus la courbe reste près de 0, puis remonte brusquement jusqu'au point (1 ; 1)." xmlns="http://www.w3.org/2000/svg"><line x1="50" y1="210" x2="375" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="50" y1="210" x2="50" y2="15" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M50,210 L53.8,207.8 L57.5,205.5 L61.3,203.3 L65,201 L68.8,198.8 L72.5,196.5 L76.3,194.3 L80,192 L83.8,189.8 L87.5,187.5 L91.3,185.3 L95,183 L98.8,180.8 L102.5,178.5 L106.3,176.3 L110,174 L113.8,171.8 L117.5,169.5 L121.3,167.3 L125,165 L128.8,162.8 L132.5,160.5 L136.3,158.3 L140,156 L143.8,153.8 L147.5,151.5 L151.3,149.3 L155,147 L158.8,144.8 L162.5,142.5 L166.3,140.3 L170,138 L173.8,135.8 L177.5,133.5 L181.3,131.3 L185,129 L188.8,126.8 L192.5,124.5 L196.3,122.3 L200,120 L203.8,117.8 L207.5,115.5 L211.3,113.3 L215,111 L218.8,108.8 L222.5,106.5 L226.3,104.3 L230,102 L233.8,99.7 L237.5,97.5 L241.3,95.3 L245,93 L248.8,90.8 L252.5,88.5 L256.3,86.3 L260,84 L263.8,81.8 L267.5,79.5 L271.3,77.3 L275,75 L278.8,72.8 L282.5,70.5 L286.3,68.3 L290,66 L293.8,63.8 L297.5,61.5 L301.3,59.3 L305,57 L308.8,54.8 L312.5,52.5 L316.3,50.3 L320,48 L323.8,45.8 L327.5,43.5 L331.3,41.3 L335,39 L338.8,36.8 L342.5,34.5 L346.3,32.3 L350,30" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><path d="M50,210 L53.8,210 L57.5,210 L61.3,210 L65,210 L68.8,210 L72.5,209.9 L76.3,209.9 L80,209.8 L83.8,209.7 L87.5,209.6 L91.3,209.5 L95,209.4 L98.8,209.2 L102.5,209 L106.3,208.8 L110,208.6 L113.8,208.3 L117.5,207.9 L121.3,207.6 L125,207.2 L128.8,206.7 L132.5,206.3 L136.3,205.7 L140,205.1 L143.8,204.5 L147.5,203.8 L151.3,203.1 L155,202.3 L158.8,201.4 L162.5,200.5 L166.3,199.5 L170,198.5 L173.8,197.4 L177.5,196.2 L181.3,194.9 L185,193.6 L188.8,192.2 L192.5,190.7 L196.3,189.1 L200,187.5 L203.8,185.8 L207.5,184 L211.3,182 L215,180.1 L218.8,178 L222.5,175.8 L226.3,173.5 L230,171.1 L233.8,168.6 L237.5,166.1 L241.3,163.4 L245,160.6 L248.8,157.7 L252.5,154.6 L256.3,151.5 L260,148.3 L263.8,144.9 L267.5,141.4 L271.3,137.8 L275,134.1 L278.8,130.2 L282.5,126.2 L286.3,122.1 L290,117.8 L293.8,113.5 L297.5,108.9 L301.3,104.3 L305,99.5 L308.8,94.5 L312.5,89.4 L316.3,84.2 L320,78.8 L323.8,73.2 L327.5,67.5 L331.3,61.7 L335,55.7 L338.8,49.5 L342.5,43.2 L346.3,36.7 L350,30" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.2" stroke-linejoin="round"/><path d="M50,210 L53.8,210 L57.5,210 L61.3,210 L65,210 L68.8,210 L72.5,210 L76.3,210 L80,210 L83.8,210 L87.5,210 L91.3,210 L95,210 L98.8,210 L102.5,210 L106.3,210 L110,210 L113.8,210 L117.5,210 L121.3,210 L125,210 L128.8,210 L132.5,210 L136.3,210 L140,210 L143.8,210 L147.5,210 L151.3,210 L155,210 L158.8,210 L162.5,210 L166.3,210 L170,210 L173.8,210 L177.5,210 L181.3,210 L185,209.9 L188.8,209.9 L192.5,209.9 L196.3,209.9 L200,209.8 L203.8,209.8 L207.5,209.7 L211.3,209.6 L215,209.5 L218.8,209.4 L222.5,209.3 L226.3,209.1 L230,208.9 L233.8,208.7 L237.5,208.4 L241.3,208 L245,207.6 L248.8,207.1 L252.5,206.5 L256.3,205.8 L260,204.9 L263.8,203.9 L267.5,202.8 L271.3,201.4 L275,199.9 L278.8,198 L282.5,195.9 L286.3,193.5 L290,190.7 L293.8,187.4 L297.5,183.7 L301.3,179.4 L305,174.6 L308.8,169 L312.5,162.6 L316.3,155.4 L320,147.2 L323.8,138 L327.5,127.5 L331.3,115.6 L335,102.2 L338.8,87.2 L342.5,70.3 L346.3,51.3 L350,30" fill="none" stroke="var(--fig-violet, #7c3aed)" stroke-width="2.2" stroke-linejoin="round"/><path d="M50,210 L53.8,210 L57.5,210 L61.3,210 L65,210 L68.8,210 L72.5,210 L76.3,210 L80,210 L83.8,210 L87.5,210 L91.3,210 L95,210 L98.8,210 L102.5,210 L106.3,210 L110,210 L113.8,210 L117.5,210 L121.3,210 L125,210 L128.8,210 L132.5,210 L136.3,210 L140,210 L143.8,210 L147.5,210 L151.3,210 L155,210 L158.8,210 L162.5,210 L166.3,210 L170,210 L173.8,210 L177.5,210 L181.3,210 L185,210 L188.8,210 L192.5,210 L196.3,210 L200,210 L203.8,210 L207.5,210 L211.3,210 L215,210 L218.8,210 L222.5,210 L226.3,210 L230,210 L233.8,210 L237.5,210 L241.3,210 L245,210 L248.8,210 L252.5,210 L256.3,210 L260,210 L263.8,210 L267.5,210 L271.3,210 L275,210 L278.8,210 L282.5,210 L286.3,210 L290,210 L293.8,210 L297.5,209.9 L301.3,209.9 L305,209.7 L308.8,209.5 L312.5,209.1 L316.3,208.5 L320,207.3 L323.8,205.4 L327.5,202 L331.3,196.4 L335,186.9 L338.8,171 L342.5,144.6 L346.3,101.2 L350,30" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="350" cy="30" r="4" fill="var(--text-main, #0f172a)"/><text x="350" y="228" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="34" y="35" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1</text><text x="42" y="226" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><line x1="350" y1="210" x2="350" y2="30" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><text x="158" y="120" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)">n = 1</text><text x="185" y="161.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">n = 3</text><text x="262" y="188.4" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-violet, #7c3aed)">10</text><text x="358" y="120" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)">n = 40</text></svg>

**Réfuter une convergence uniforme**, c'est toujours faire ce qu'on vient de faire : trouver une suite $(x_n)$ telle que $f_n(x_n) - f(x_n)$ ne tende pas vers $0$.

:::definition Séries de fonctions
$\sum u_n$ converge **normalement** si la série numérique $\sum\|u_n\|_\infty$ converge. En pratique : il existe une série convergente $\sum a_n$ telle que $|u_n(x)| \leq a_n$ pour **tous** $x$ et $n$.
:::

:::propriete Liens entre ces modes
• La convergence normale entraîne la convergence uniforme et, en tout point, la convergence absolue.
• Une série converge uniformément si et seulement si elle converge simplement et si son reste vérifie $\|R_n\|_\infty \to 0$.
• **Critère de Cauchy uniforme** : $(f_n)$ converge uniformément si et seulement si, pour tout $\varepsilon > 0$, il existe $N$ tel que $\|f_p - f_q\|_\infty \leq \varepsilon$ pour tous $p, q \geq N$.
:::

:::contre-exemple Uniforme n'entraîne pas normale
Sur $[0 ; +\infty[$, $\sum_{n \geq 1}\frac{(-1)^n}{n + x}$ converge uniformément : le critère des séries alternées donne $|R_n(x)| \leq \frac{1}{n + 1}$. Mais la norme uniforme du terme général est $\frac1n$, et $\sum\frac1n$ diverge.
:::

:::question Que vaut l'ordre des quantificateurs dans les deux premières définitions ?
Simple : « pour tout $x$, pour tout $\varepsilon$, il existe $N$ » : $N$ dépend de $x$ et de $\varepsilon$. Uniforme : « pour tout $\varepsilon$, il existe $N$, pour tout $x$ » : le même $N$ sert à tous les points.
:::`
      },
      {
        title: r`2. Ce que la convergence uniforme conserve`,
        content: r`:::theoreme Continuité et double limite
• Si les $f_n$ sont continues en $a$ et convergent uniformément vers $f$ au voisinage de $a$, alors $f$ est continue en $a$.
• Si $f_n \to f$ uniformément sur $X$, si $a$ est adhérent à $X$ et si $\ell_n = \lim_{x \to a}f_n(x)$ existe pour tout $n$, alors $(\ell_n)$ converge et $\lim_{x \to a}f(x) = \lim_n\ell_n$.
:::

:::demonstration de la continuité
1. Soit $\varepsilon > 0$. On choisit $n$ tel que $|f_n - f| \leq \varepsilon$ sur un voisinage $V$ de $a$ : c'est ici que sert l'uniformité.
2. Cet entier $n$ étant fixé, $f_n$ est continue en $a$ : $|f_n(x) - f_n(a)| \leq \varepsilon$ pour $x$ assez proche de $a$.
3. Pour ces $x$, $|f(x) - f(a)| \leq |f(x) - f_n(x)| + |f_n(x) - f_n(a)| + |f_n(a) - f(a)| \leq 3\varepsilon$.
:::

:::theoreme Intégration sur un segment
Si les $f_n$ sont continues et convergent uniformément vers $f$ sur le **segment** $[a ; b]$, alors $\int_a^bf_n \to \int_a^bf$.
:::

:::contre-exemple Deux hypothèses à ne pas oublier
• *Convergence seulement simple.* $f_n(x) = n^2x(1 - x)^n$ tend simplement vers $0$ sur $[0 ; 1]$, mais $\int_0^1f_n = \frac{n^2}{(n+1)(n+2)} \to 1$.
• *Intervalle non borné.* $f_n = \frac1n\mathbf{1}_{[0 ; n]}$ tend uniformément vers $0$ sur $[0 ; +\infty[$, mais $\int f_n = 1$ pour tout $n$.
:::

:::theoreme Dérivation
On suppose que les $f_n$ sont de classe $\mathcal{C}^1$ sur l'intervalle $I$ et que :
• $(f_n)$ converge **simplement** vers $f$ ;
• $(f_n')$ converge **uniformément sur tout segment** vers $g$.

Alors $f$ est de classe $\mathcal{C}^1$, $f' = g$, et $(f_n)$ converge uniformément sur tout segment.
:::

Pour la classe $\mathcal{C}^p$, on demande la convergence simple des dérivées d'ordre $0$ à $p - 1$ et la convergence uniforme sur tout segment de la dérivée d'ordre $p$.

:::contre-exemple La convergence uniforme des $f_n$ ne suffit pas
• $\sqrt{x^2 + \frac1n}$ converge uniformément sur $\mathbb{R}$ vers $|x|$, qui n'est pas dérivable en $0$.
• $f_n(x) = \frac{\sin(nx)}{\sqrt n}$ converge uniformément vers $0$, mais $f_n'(0) = \sqrt n \to +\infty$.
:::`
      },
      {
        title: r`3. Passer de la convergence simple à la convergence uniforme`,
        content: r`:::idee
Une limite simple continue ne suffit pas : $nx(1 - x)^n$ tend simplement vers $0$ sur $[0 ; 1]$, mais pas uniformément. Il faut une information de plus : la monotonie, ou un contrôle commun des variations.
:::

Ces résultats se démontrent en quelques lignes. Il faut savoir le faire si on les cite.

:::theoreme Théorème de Dini
Soit $K$ un espace métrique **compact** et $(f_n)$ une suite **croissante** (en $n$) de fonctions réelles continues sur $K$, qui converge simplement vers une fonction **continue** $f$. Alors la convergence est uniforme.
:::

:::demonstration
1. Soit $\varepsilon > 0$. Posons $K_n = \{x \in K : f(x) - f_n(x) \geq \varepsilon\}$. Comme $f - f_n$ est continue, $K_n$ est un fermé de $K$, donc un compact.
2. La suite $(f_n)$ est croissante, donc les $K_n$ décroissent.
3. En tout point $x$, $f_n(x) \to f(x)$ : l'intersection des $K_n$ est vide.
4. Une suite décroissante de compacts non vides a une intersection non vide. L'un des $K_n$ est donc vide, et les suivants aussi : $0 \leq f - f_n < \varepsilon$ sur $K$ à partir de ce rang.
:::

:::theoreme Deux variantes sur un segment $[a ; b]$
• Si les $f_n$ sont **croissantes en $x$** (pas forcément continues) et convergent simplement vers une fonction **continue**, alors la convergence est uniforme.
• Si les $f_n$ sont toutes $k$-lipschitziennes, avec le **même** $k$, et convergent simplement, alors la convergence est uniforme.
:::

:::exemple Une application de Dini
Sur $[0 ; 1]$, la suite $p_0 = 0$, $p_{n+1}(x) = p_n(x) + \frac12\big(x - p_n(x)^2\big)$ est formée de polynômes. On vérifie par récurrence que $0 \leq p_n(x) \leq p_{n+1}(x) \leq \sqrt x$. Elle converge simplement vers $\sqrt x$, qui est continue : la convergence est uniforme. On a approché $\sqrt x$ par des polynômes.
:::

:::propriete Transformation d'Abel uniforme
Soit $(a_n(x))_n$ réelle, décroissante, qui converge **uniformément** vers $0$. Si les sommes partielles de $\sum b_n(x)$ sont bornées indépendamment de $n$ et de $x$, alors $\sum a_nb_n$ converge uniformément.
:::

:::exemple
$\sum\frac{\sin(nx)}{n}$ converge uniformément sur $[\delta ; 2\pi - \delta]$ pour $0 < \delta < \pi$, car $\big|\sum_{k=1}^n\sin(kx)\big| \leq \frac{1}{\sin(\delta/2)}$ sur cet intervalle. Elle ne converge pas uniformément sur $[0 ; 2\pi]$ : sa somme $\frac{\pi - x}{2}$ sur $]0 ; 2\pi[$, nulle en $0$, n'est pas continue.
:::`
      },
      {
        title: r`4. Approcher une fonction continue par des polynômes`,
        content: r`:::theoreme Théorèmes de Weierstrass
• **Version polynomiale.** Toute fonction continue sur un segment $[a ; b]$, à valeurs réelles ou complexes, est limite uniforme de fonctions polynomiales.
• **Version trigonométrique.** Toute fonction continue et $2\pi$-périodique sur $\mathbb{R}$ est limite uniforme de polynômes trigonométriques $\sum_{|k| \leq N}c_ke^{ikx}$.
:::

Une preuve donne ces polynômes explicitement (premier développement).

:::definition Polynômes de Bernstein
Pour $f$ continue sur $[0 ; 1]$ et $n \geq 1$,
$$B_n(f)(x) = \sum_{k=0}^n\binom nkf\Big(\frac kn\Big)x^k(1 - x)^{n-k}.$$
:::

<svg class="geo-svg-figure" viewBox="0 0 400 230" width="400" height="230" style="width:100%; max-width:400px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="La fonction f(x) = |x − 1/2| sur [0 ; 1] et ses polynômes de Bernstein de degrés 4 et 20. Ils passent au-dessus de la courbe de f et s'en rapprochent lentement, surtout près de 1/2." xmlns="http://www.w3.org/2000/svg"><line x1="50" y1="200" x2="375" y2="200" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="50" y1="200" x2="50" y2="15" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M50,30 L200,200 L350,30" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.2" stroke-linejoin="round"/><path d="M50,30 L53.8,34.2 L57.5,38.5 L61.3,42.7 L65,46.9 L68.8,51.1 L72.5,55.2 L76.3,59.3 L80,63.4 L83.8,67.3 L87.5,71.3 L91.3,75.1 L95,78.9 L98.8,82.6 L102.5,86.2 L106.3,89.7 L110,93.1 L113.8,96.4 L117.5,99.6 L121.3,102.7 L125,105.7 L128.8,108.6 L132.5,111.3 L136.3,113.9 L140,116.4 L143.8,118.7 L147.5,121 L151.3,123 L155,124.9 L158.8,126.7 L162.5,128.4 L166.3,129.8 L170,131.2 L173.8,132.4 L177.5,133.4 L181.3,134.3 L185,135 L188.8,135.5 L192.5,135.9 L196.3,136.2 L200,136.3 L203.8,136.2 L207.5,135.9 L211.3,135.5 L215,135 L218.8,134.3 L222.5,133.4 L226.3,132.4 L230,131.2 L233.8,129.8 L237.5,128.4 L241.3,126.7 L245,124.9 L248.8,123 L252.5,121 L256.3,118.7 L260,116.4 L263.8,113.9 L267.5,111.3 L271.3,108.6 L275,105.7 L278.8,102.7 L282.5,99.6 L286.3,96.4 L290,93.1 L293.8,89.7 L297.5,86.2 L301.3,82.6 L305,78.9 L308.8,75.1 L312.5,71.3 L316.3,67.3 L320,63.4 L323.8,59.3 L327.5,55.2 L331.3,51.1 L335,46.9 L338.8,42.7 L342.5,38.5 L346.3,34.2 L350,30" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.2" stroke-linejoin="round"/><path d="M50,30 L53.8,34.2 L57.5,38.5 L61.3,42.7 L65,47 L68.8,51.2 L72.5,55.5 L76.3,59.7 L80,64 L83.8,68.2 L87.5,72.5 L91.3,76.7 L95,81 L98.8,85.2 L102.5,89.5 L106.3,93.7 L110,98 L113.8,102.2 L117.5,106.4 L121.3,110.6 L125,114.8 L128.8,119 L132.5,123.1 L136.3,127.2 L140,131.2 L143.8,135.1 L147.5,139 L151.3,142.7 L155,146.3 L158.8,149.7 L162.5,152.9 L166.3,155.9 L170,158.7 L173.8,161.3 L177.5,163.5 L181.3,165.5 L185,167.1 L188.8,168.4 L192.5,169.3 L196.3,169.9 L200,170 L203.8,169.9 L207.5,169.3 L211.3,168.4 L215,167.1 L218.8,165.5 L222.5,163.5 L226.3,161.3 L230,158.7 L233.8,155.9 L237.5,152.9 L241.3,149.7 L245,146.3 L248.8,142.7 L252.5,139 L256.3,135.1 L260,131.2 L263.8,127.2 L267.5,123.1 L271.3,119 L275,114.8 L278.8,110.6 L282.5,106.4 L286.3,102.2 L290,98 L293.8,93.7 L297.5,89.5 L301.3,85.2 L305,81 L308.8,76.7 L312.5,72.5 L316.3,68.2 L320,64 L323.8,59.7 L327.5,55.5 L331.3,51.2 L335,47 L338.8,42.7 L342.5,38.5 L346.3,34.2 L350,30" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.2" stroke-linejoin="round"/><text x="200" y="218" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1/2</text><text x="350" y="218" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="42" y="216" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)" text-anchor="middle">0</text><text x="16" y="35" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">1/2</text><text x="200" y="126.3" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">n = 4</text><text x="200" y="162" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">n = 20</text><text x="274" y="49.2" font-family="system-ui, sans-serif" font-size="16" fill="var(--text-main, #0f172a)">f</text></svg>

Les polynômes $B_n(f)$ conservent le signe, la monotonie et la convexité de $f$. En contrepartie, la convergence est lente.

:::exemple La lenteur se lit sur $x^2$
Pour $f(x) = x^2$ et $S_n$ de loi binomiale de paramètres $n$ et $x$, $B_n(f)(x) = E\big(\frac{S_n^2}{n^2}\big) = \frac{V(S_n) + E(S_n)^2}{n^2} = x^2 + \frac{x(1 - x)}{n}$. L'erreur est de l'ordre de $\frac1n$, même pour un polynôme de degré $2$.
:::

:::corollaire Trois conséquences
• Si $f$ est continue sur $[a ; b]$ et si $\int_a^bf(t)t^n\,dt = 0$ pour tout $n \in \mathbb{N}$, alors $f = 0$.
• L'espace $\mathcal{C}([a ; b])$, muni de $\|\cdot\|_\infty$, est séparable : les polynômes à coefficients rationnels y sont denses.
• Une fonction de classe $\mathcal{C}^p$ sur un segment est approchée uniformément, ainsi que ses $p$ premières dérivées, par un même polynôme. On approche $f^{(p)}$, puis on intègre $p$ fois.
:::

:::question Le théorème est-il vrai sur $\mathbb{R}$ ?
Non. Une limite uniforme sur $\mathbb{R}$ de polynômes est un polynôme : à partir d'un certain rang, $P_n - P_N$ est un polynôme borné sur $\mathbb{R}$, donc une constante. L'exponentielle n'est donc pas limite uniforme de polynômes sur $\mathbb{R}$.
:::`
      },
      {
        title: '5. Rayon de convergence d\'une série entière',
        content: r`:::lemme Lemme d'Abel
Si la suite $(a_nz_0^n)$ est **bornée** et si $|z| < |z_0|$, alors $\sum a_nz^n$ converge absolument.
:::

:::demonstration
Soit $M$ un majorant de $|a_nz_0^n|$. Alors $|a_nz^n| = |a_nz_0^n|\,\Big|\dfrac{z}{z_0}\Big|^n \leq M\Big|\dfrac{z}{z_0}\Big|^n$, terme général d'une série géométrique convergente.
:::

:::definition Rayon de convergence
$R = \sup\{\rho \geq 0 : (a_n\rho^n) \text{ est bornée}\} \in [0 ; +\infty]$.
:::

:::theoreme Ce que dit le rayon
• Si $|z| < R$, la série converge absolument.
• Si $|z| > R$, elle diverge grossièrement.
• Si $|z| = R$, tout est possible (partie 7).
• La convergence est **normale sur tout disque fermé $|z| \leq \rho$ avec $\rho < R$**, donc sur tout compact du disque ouvert.
:::

:::contre-exemple Pas de convergence uniforme sur le disque ouvert
$\sum z^n$ a pour rayon $1$. Son reste $\frac{z^{n+1}}{1 - z}$ n'est pas borné sur $|z| < 1$ : la convergence n'y est pas uniforme.
:::

**Calculer $R$ : quel outil choisir ?**

| Situation | Outil |
|:---|:---|
| $a_n \neq 0$ et $\big\lvert\frac{a_{n+1}}{a_n}\big\rvert \to \lambda$ | Règle de d'Alembert : $R = \frac1\lambda$ (avec $\frac10 = +\infty$ et $\frac{1}{+\infty} = 0$) |
| $a_n = O(b_n)$ | $R_a \geq R_b$ ; égalité si $\lvert a_n\rvert \sim \lvert b_n\rvert$ |
| Facteur $n$ en trop ou en moins | $\sum a_nz^n$ et $\sum na_nz^n$ ont le même rayon |
| Série lacunaire $\sum a_nz^{2n}$ | On pose $w = z^2$ : le rayon est $\sqrt R$ |
| Cas général (externe) | Formule de Hadamard : $\frac1R = \limsup\sqrt[n]{\lvert a_n\rvert}$ |

:::exemple
$\sum\frac{n^2 3^n}{n + 1}z^{2n}$ : avec $w = z^2$, le coefficient est équivalent à $n3^n$, donc le rayon en $w$ est $\frac13$. Le rayon cherché est $\frac{1}{\sqrt3}$.
:::

:::propriete Opérations
Pour la somme et le produit de Cauchy de deux séries de rayons $R_a$ et $R_b$, le rayon est au moins $\min(R_a, R_b)$. Pour la somme, il y a égalité si $R_a \neq R_b$.
:::

:::question Le rayon de la somme peut-il être strictement plus grand que les deux autres ?
Oui, si $R_a = R_b$ : $\sum z^n$ et $\sum(2^{-n} - 1)z^n$ ont pour rayon $1$, mais leur somme $\sum 2^{-n}z^n$ a pour rayon $2$.
:::`
      },
      {
        title: '6. Propriétés de la somme dans le disque ouvert',
        content: r`Soit $f(z) = \sum_{n \geq 0}a_nz^n$, de rayon $R > 0$.

:::theoreme Dérivation terme à terme
$f$ est dérivable au sens complexe sur le disque ouvert, et $f'(z) = \sum_{n \geq 1}na_nz^{n-1}$, série de même rayon.

On peut recommencer : $f$ est indéfiniment dérivable et $a_n = \dfrac{f^{(n)}(0)}{n!}$. De même, $\sum\frac{a_n}{n+1}z^{n+1}$ a le même rayon et pour dérivée $f$.
:::

:::exemple
Pour $|z| < 1$, dériver $\sum z^n = \frac{1}{1 - z}$ donne $\sum_{n \geq 1}nz^{n-1} = \frac{1}{(1 - z)^2}$. En $z = \frac12$ : $\sum_{n \geq 1}\frac{n}{2^{n-1}} = 4$.
:::

:::theoreme Unicité des coefficients
Si deux séries entières de rayon non nul ont la même somme sur un intervalle $]-r ; r[$, ou seulement sur une suite de points non nuls qui tend vers $0$, elles ont les mêmes coefficients.
:::

:::demonstration
1. Par différence, il suffit de montrer que si $f(z_k) = 0$ avec $z_k \to 0$ et $z_k \neq 0$, alors tous les $a_n$ sont nuls.
2. Sinon, soit $p$ le plus petit indice tel que $a_p \neq 0$. On écrit $f(z) = z^pg(z)$, où $g$ est la somme d'une série entière de même rayon et $g(0) = a_p$.
3. Comme $z_k \neq 0$, $g(z_k) = 0$. Par continuité de $g$ en $0$, $a_p = \lim g(z_k) = 0$ : contradiction.
:::

:::propriete Formules intégrales
Pour $0 < \rho < R$ et $n \in \mathbb{N}$, par convergence normale en $\theta$,
$$a_n\rho^n = \frac{1}{2\pi}\int_0^{2\pi}f(\rho e^{i\theta})e^{-in\theta}\,d\theta,$$
$$\sum_{n=0}^{+\infty}|a_n|^2\rho^{2n} = \frac{1}{2\pi}\int_0^{2\pi}|f(\rho e^{i\theta})|^2\,d\theta.$$
:::

:::corollaire
On a $|a_n|\rho^n \leq \sup_{|z| = \rho}|f(z)|$. Donc, si $R = +\infty$ et si $f$ est bornée sur $\mathbb{C}$, alors $f$ est constante : pour $n \geq 1$, $|a_n| \leq \frac{M}{\rho^n} \to 0$ quand $\rho \to +\infty$.
:::

:::exemple L'exponentielle
$e^z = \sum\frac{z^n}{n!}$ a un rayon infini. Le produit de Cauchy et la formule du binôme donnent $e^{z + z'} = e^ze^{z'}$.
:::`
      },
      {
        title: '7. Au bord du disque de convergence',
        content: r`:::exemple Trois séries de rayon $1$, trois comportements sur le cercle $|z| = 1$
• $\sum z^n$ diverge en tout point.
• $\sum\frac{z^n}{n}$ converge partout, sauf en $1$ (transformation d'Abel).
• $\sum\frac{z^n}{n^2}$ converge normalement sur le disque fermé.
:::

:::theoreme Théorème d'Abel radial
Si $\sum a_n$ **converge**, alors $\displaystyle\lim_{x \to 1^-}\sum_{n=0}^{+\infty}a_nx^n = \sum_{n=0}^{+\infty}a_n$.
:::

C'est un résultat de **continuité** de la somme en un point du bord où la série converge déjà. Il ne prolonge pas la somme au-delà du disque.

:::contre-exemple La réciproque est fausse
$\sum(-1)^nx^n = \frac{1}{1 + x} \to \frac12$ quand $x \to 1^-$, alors que $\sum(-1)^n$ diverge.
:::

:::theoreme Théorèmes taubériens
On suppose que $\sum a_nx^n \to S \in \mathbb{C}$ quand $x \to 1^-$. Alors $\sum a_n$ converge vers $S$ dès que l'une de ces hypothèses est vérifiée :
• $a_n \geq 0$ pour tout $n$ ;
• $na_n \to 0$ (Tauber, deuxième développement) ;
• $(na_n)$ est bornée (Littlewood, plus difficile).
:::

:::propriete Équivalents au bord
Si $a_n \sim b_n$ avec $b_n > 0$, si $\sum b_nx^n$ est de rayon $1$ et si $\sum b_n$ **diverge**, alors $\sum a_nx^n \sim \sum b_nx^n$ quand $x \to 1^-$.
:::

:::exemple
Si $a_n \sim n$, alors $\sum a_nx^n \sim \sum nx^n = \frac{x}{(1 - x)^2} \sim \frac{1}{(1 - x)^2}$ quand $x \to 1^-$.
:::

:::question Comment calculer $\sum_{n \geq 1}\frac{(-1)^{n-1}}{n}$ avec ce qui précède ?
La série converge (critère des séries alternées). D'après le théorème d'Abel, sa somme est la limite en $1^-$ de $\sum_{n \geq 1}\frac{(-1)^{n-1}}{n}x^n = \ln(1 + x)$, soit $\ln 2$.
:::`
      },
      {
        title: '8. Reconnaître une fonction développable en série entière',
        content: r`:::definition
$f$ est **développable en série entière** en $0$ s'il existe $r > 0$ et une série entière dont la somme est égale à $f$ sur $]-r ; r[$. Alors $f$ est de classe $\mathcal{C}^\infty$ sur $]-r ; r[$, et cette série est sa série de Taylor.
:::

:::contre-exemple De classe $\mathcal{C}^\infty$, mais pas développable
La fonction $x \mapsto e^{-1/x^2}$, prolongée par $0$ en $0$, est de classe $\mathcal{C}^\infty$. Toutes ses dérivées en $0$ sont nulles, donc sa série de Taylor est nulle. Pourtant elle est strictement positive hors de $0$.
:::

:::propriete Quatre façons de montrer qu'une fonction est développable
• **Majorer les dérivées.** S'il existe $M, \rho > 0$ tels que $|f^{(n)}(x)| \leq M\frac{n!}{\rho^n}$ pour tout $n$ et tout $x \in {]-r ; r[}$, alors $f$ est égale à sa série de Taylor sur $]-r_0 ; r_0[$, avec $r_0 = \min(r, \rho)$.
• **Utiliser la positivité des dérivées** : théorème de Bernstein (troisième sujet d'entraînement).
• **Opérer** : sommes, produits, primitives, décomposition en éléments simples.
• **Passer par une équation différentielle.** On cherche une solution série entière, on calcule son rayon, puis on conclut par **unicité** de la solution d'un problème de Cauchy.
:::

:::exemple Par une équation différentielle
Soit $\alpha \in \mathbb{R}$ et $f(x) = (1 + x)^\alpha$ : $f$ est la solution de $(1 + x)y' = \alpha y$, $y(0) = 1$. Une série entière $\sum a_nx^n$ est solution si et seulement si $a_0 = 1$ et $(n + 1)a_{n+1} = (\alpha - n)a_n$. Son rayon est au moins $1$ (d'Alembert, ou somme finie si $\alpha \in \mathbb{N}$). Par unicité, elle est égale à $f$ sur $]-1 ; 1[$.
:::

**Développements usuels.**

| Fonction | Développement | Domaine |
|:---|:---|:---|
| $e^z$ | $\sum\frac{z^n}{n!}$ | $\mathbb{C}$ |
| $\cos z$ | $\sum\frac{(-1)^nz^{2n}}{(2n)!}$ | $\mathbb{C}$ |
| $\sin z$ | $\sum\frac{(-1)^nz^{2n+1}}{(2n+1)!}$ | $\mathbb{C}$ |
| $\frac{1}{(1 - z)^{p+1}}$ | $\sum\binom{n+p}{p}z^n$ | $\lvert z\rvert < 1$ |
| $\ln(1 + x)$ | $\sum_{n \geq 1}\frac{(-1)^{n-1}}{n}x^n$ | $]-1 ; 1]$ |
| $\arctan x$ | $\sum\frac{(-1)^n}{2n+1}x^{2n+1}$ | $[-1 ; 1]$ |
| $(1 + x)^\alpha$ | $\sum\frac{\alpha(\alpha-1)\cdots(\alpha - n + 1)}{n!}x^n$ | $]-1 ; 1[$ |

Pour $\ln(1 + x)$ et $\arctan x$, l'égalité au bord vient du théorème d'Abel.`
      },
      {
        title: r`9. Le regard complexe : lire un rayon sans calcul`,
        scope: 'externe',
        content: r`:::theoreme Holomorphe équivaut à analytique
Une fonction est holomorphe sur un ouvert de $\mathbb{C}$ si et seulement si elle est développable en série entière au voisinage de chaque point.

De plus, si $f$ est holomorphe sur le disque ouvert $D(a, r)$, sa série de Taylor en $a$ converge vers $f$ **sur tout ce disque**.
:::

:::corollaire Lire un rayon
Le rayon du développement de $f$ en $a$ est le plus grand $r$ tel que $f$ se prolonge en une fonction holomorphe sur $D(a, r)$.
:::

:::exemple $\frac{1}{1 + x^2}$
Elle est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$, mais son développement en $0$ a pour rayon $1$ : les obstacles sont les pôles $\pm i$. En $a \in \mathbb{R}$, le rayon est la distance de $a$ à $\pm i$, soit $\sqrt{1 + a^2}$. Pour $a = 1$, il vaut $\sqrt2$.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 250" width="380" height="250" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Plan complexe. Les pôles i et −i sont marqués. Le disque de centre 0 et de rayon 1 passe par ces deux pôles. Le cercle de centre 1 et de rayon racine de 2 passe aussi par eux." xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="125" x2="330" y2="125" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><line x1="170" y1="10" x2="170" y2="240" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><circle cx="170" cy="125" r="80" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.12" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="250" cy="125" r="113.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="170" cy="125" r="3.5" fill="var(--text-main, #0f172a)"/><circle cx="250" cy="125" r="3.5" fill="var(--fig-vert, #047857)"/><circle cx="170" cy="45" r="5" fill="var(--fig-rouge, #dc2626)"/><circle cx="170" cy="205" r="5" fill="var(--fig-rouge, #dc2626)"/><text x="155" y="33" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-rouge, #dc2626)">i</text><text x="144" y="227" font-family="system-ui, sans-serif" font-size="16" fill="var(--fig-rouge, #dc2626)">−i</text><text x="154" y="143" font-family="system-ui, sans-serif" font-size="14" fill="var(--text-main, #0f172a)">0</text><text x="256" y="143" font-family="system-ui, sans-serif" font-size="14" fill="var(--fig-vert, #047857)">1</text><line x1="170" y1="45" x2="250" y2="125" stroke="var(--fig-vert, #047857)" stroke-width="1.2" stroke-dasharray="5 4"/><text x="32" y="91" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-bleu, #2563eb)">rayon 1</text><text x="244" y="81" font-family="system-ui, sans-serif" font-size="13" fill="var(--fig-vert, #047857)">rayon √2</text></svg>

:::exemple Deux autres rayons
• $\frac{z}{e^z - 1}$, prolongée par $1$ en $0$ : rayon $2\pi$ en $0$, à cause des pôles $\pm2i\pi$.
• $\frac{1}{\cos z}$ : rayon $\frac\pi2$ en $0$, à cause des pôles $\pm\frac\pi2$.
:::

:::theoreme Zéros isolés
Si $f$, holomorphe sur un ouvert **connexe**, n'est pas identiquement nulle, ses zéros sont isolés.
:::

On en déduit le prolongement des identités : $\cos^2z + \sin^2z = 1$ sur $\mathbb{C}$, puisque c'est vrai sur $\mathbb{R}$.

:::theoreme Limites de fonctions holomorphes
Une limite uniforme sur tout compact de fonctions holomorphes est holomorphe, et les dérivées convergent aussi, uniformément sur tout compact.
:::

Le contraste avec le cas réel mérite d'être signalé : $\sqrt{x^2 + \frac1n}$ converge uniformément vers $|x|$, qui n'est pas dérivable.`
      },
      {
        title: '10. Compter avec une série génératrice',
        content: r`:::idee
On range une suite de nombres dans les coefficients d'une série. Une relation de récurrence devient une équation sur la somme, et un découpage en deux objets devient un produit.
:::

:::definition
À une suite $(a_n)$ on associe sa série **ordinaire** $\sum a_nx^n$, ou sa série **exponentielle** $\sum a_n\frac{x^n}{n!}$, adaptée aux objets étiquetés comme les permutations.
:::

:::propriete Sens des produits
• **Ordinaire** : $c_n = \sum_ka_kb_{n-k}$ compte les couples d'objets de taille totale $n$.
• **Exponentiel** : $c_n = \sum_k\binom nka_kb_{n-k}$ compte les façons de partager $\{1, \dots, n\}$ en deux parties et de munir l'une d'une structure $a$, l'autre d'une structure $b$.
:::

:::exemple Monnaie
Le nombre de solutions dans $\mathbb{N}^k$ de $p_1x_1 + \dots + p_kx_k = n$ est le coefficient de $x^n$ dans $\prod_{i=1}^k\frac{1}{1 - x^{p_i}}$.
:::

:::exemple Nombres de Catalan
Les relations $C_0 = 1$ et $C_{n+1} = \sum_{k=0}^nC_kC_{n-k}$ donnent $C(x) = 1 + xC(x)^2$. Donc
$$C(x) = \frac{1 - \sqrt{1 - 4x}}{2x} \quad \text{et} \quad C_n = \frac{1}{n+1}\binom{2n}{n}.$$
:::

**Trois séries exponentielles à connaître.** Dérangements : $\frac{e^{-x}}{1 - x}$. Involutions : $e^{x + x^2/2}$. Partitions d'un ensemble : $e^{e^x - 1}$.

:::theoreme Asymptotique par les pôles
• Une suite vérifie à partir d'un certain rang une récurrence linéaire à coefficients constants si et seulement si sa série génératrice est une fraction rationnelle.
• Si cette fraction $F$ a un **unique** pôle $\rho$ de module minimal, d'ordre $m$, avec $F(x) \sim \frac{c}{(1 - x/\rho)^m}$ en $\rho$, alors $a_n \sim c\,\frac{n^{m-1}}{(m-1)!}\,\rho^{-n}$.
:::

:::exemple Suite de Fibonacci
$F(x) = \sum F_nx^n = \frac{x}{1 - x - x^2}$. Le pôle de plus petit module est $\rho = \frac{\sqrt5 - 1}{2} = \frac1\varphi$, avec $\varphi = \frac{1 + \sqrt5}{2}$. Il est simple, et $F(x) \sim \frac{1/\sqrt5}{1 - \varphi x}$ : $F_n \sim \frac{\varphi^n}{\sqrt5}$.
:::

:::attention Rigueur
Vérifier que le rayon est non nul (par exemple $0 \leq a_n \leq n!$ pour une série exponentielle), ou annoncer que l'on travaille avec des séries formelles.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Étudier complètement une suite de fonctions',
        example: r`$f_n(x) = n^\alpha x(1 - x)^n$ sur $[0 ; 1]$, avec $\alpha \in \mathbb{R}$`,
        steps: [
          r`**1. Convergence simple.** $f_n(0) = f_n(1) = 0$ et, pour $0 < x < 1$, $n^\alpha(1 - x)^n \to 0$ : la suite converge simplement vers $0$, quel que soit $\alpha$.`,
          r`**2. Norme uniforme.** $f_n'(x) = n^\alpha(1 - x)^{n-1}\big(1 - (n+1)x\big)$ : le maximum est atteint en $\frac{1}{n+1}$ et $\|f_n\|_\infty = \frac{n^\alpha}{n+1}\Big(1 - \frac{1}{n+1}\Big)^n \sim \frac{n^{\alpha - 1}}{e}$.`,
          r`**3. Conclusion sur $[0 ; 1]$.** La convergence est uniforme si et seulement si $\alpha < 1$. Sur $[\delta ; 1]$ avec $\delta > 0$, elle l'est toujours, car $|f_n| \leq n^\alpha(1 - \delta)^n$.`,
          r`**4. Intégrales.** $\int_0^1f_n = \frac{n^\alpha}{(n+1)(n+2)}$, qui tend vers $0$ si et seulement si $\alpha < 2$. Pour $1 \leq \alpha < 2$, on peut donc intervertir limite et intégrale **sans** convergence uniforme : cette condition est suffisante, pas nécessaire.`,
          r`**5. Série.** Pour $\alpha = 0$, la série $\sum_{n \geq 0}x(1 - x)^n$ a pour somme $1$ si $0 < x \leq 1$ et $0$ si $x = 0$ : la somme n'est pas continue, donc la convergence n'est pas uniforme sur $[0 ; 1]$.`
        ]
      },
      {
        title: 'Méthode : Calculer un rayon et une somme, y compris au bord',
        example: r`$\displaystyle\sum_{n \geq 0}\frac{n^2 + n + 1}{n!}x^n$, puis $\displaystyle\sum_{n \geq 1}\frac{x^n}{n(n+1)}$`,
        steps: [
          r`**1. Première série.** Le rayon est infini (règle de d'Alembert). On décompose le numérateur sur la base $1, n, n(n-1)$, adaptée à la dérivation : $n^2 + n + 1 = n(n - 1) + 2n + 1$.`,
          r`**2. Somme.** Comme $\sum\frac{n(n-1)}{n!}x^n = x^2e^x$ et $\sum\frac{n}{n!}x^n = xe^x$, la somme vaut $(x^2 + 2x + 1)e^x = (x + 1)^2e^x$.`,
          r`**3. Deuxième série, à l'intérieur.** Le rayon est $1$. Avec $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$, pour $0 < |x| < 1$ : $S(x) = -\ln(1 - x) - \frac1x\big(-\ln(1 - x) - x\big) = 1 + \frac{(1 - x)\ln(1 - x)}{x}$.`,
          r`**4. Au bord.** Comme $\big|\frac{x^n}{n(n+1)}\big| \leq \frac{1}{n^2}$ sur $[-1 ; 1]$, la convergence y est normale et $S$ est continue sur $[-1 ; 1]$. Donc $S(1) = \lim_{x \to 1^-}S(x) = 1$ et $S(-1) = 1 - 2\ln 2$.`,
          r`**5. Contrôle.** $S(1)$ est aussi la somme télescopique $\sum\big(\frac1n - \frac{1}{n+1}\big) = 1$.`
        ]
      },
      {
        title: r`Méthode : Dénombrer avec une série génératrice`,
        example: r`Nombre $a_n$ de solutions $(x, y, z) \in \mathbb{N}^3$ de $x + 2y + 3z = n$`,
        steps: [
          r`**1. Traduire.** Le produit de trois séries géométriques donne $\displaystyle\sum_{n \geq 0}a_nt^n = \frac{1}{(1 - t)(1 - t^2)(1 - t^3)}$ pour $|t| < 1$.`,
          r`**2. Repérer les pôles.** $1$ est un pôle triple ; $-1$, $j = e^{2i\pi/3}$ et $\bar j$ sont des pôles simples. Tous sont de module $1$, mais seul $1$ est multiple : il donne la partie principale.`,
          r`**3. Asymptotique.** En $1$ : $(1 - t)(1 - t^2)(1 - t^3) \sim 6(1 - t)^3$. Donc $a_n \sim \frac16\cdot\frac{n^2}{2} = \frac{n^2}{12}$.`,
          r`**4. Formule exacte.** La décomposition en éléments simples donne $a_n = \frac{(n+3)^2}{12} - \frac{7}{72} + \frac{(-1)^n}{8} + \frac29\cos\frac{2n\pi}{3}$. Les trois derniers termes ont une somme de valeur absolue au plus $\frac{7 + 9 + 16}{72} = \frac49 < \frac12$ : $a_n$ est l'entier **le plus proche** de $\frac{(n+3)^2}{12}$.`,
          r`**5. Contrôle.** Pour $n = 4$, $\frac{49}{12} \approx 4{,}08$ donne $a_4 = 4$, ce que confirme la liste $(4, 0, 0)$, $(2, 1, 0)$, $(0, 2, 0)$, $(1, 0, 1)$.`
        ]
      }
    ],
    developments: [
      {
        title: 'Théorème de Weierstrass par les polynômes de Bernstein, avec vitesse',
        lessons: agregLecons([201, 209, 228, 241, 264], [231, 408, 413, 433, 434]),
        statement: r`Soit $f : [0 ; 1] \to \mathbb{C}$ continue, et $\omega(\delta) = \sup\{|f(u) - f(v)| : u, v \in [0 ; 1],\ |u - v| \leq \delta\}$ son module de continuité. Pour $n \geq 1$, on pose $B_n(f)(x) = \displaystyle\sum_{k=0}^n\binom nkf\Big(\frac kn\Big)x^k(1 - x)^{n-k}$. Alors
$$\|f - B_n(f)\|_\infty \leq \frac32\,\omega\Big(\frac{1}{\sqrt n}\Big).$$
En particulier, $B_n(f) \to f$ uniformément sur $[0 ; 1]$, et toute fonction continue sur un segment est limite uniforme de polynômes.`,
        proof: r`:::idee
$B_n(f)(x)$ est l'espérance de $f\big(\frac{S_n}{n}\big)$, où $S_n$ compte les succès de $n$ épreuves de probabilité $x$. Or $\frac{S_n}{n}$ est proche de $x$, à $\frac{1}{\sqrt n}$ près en moyenne : le module de continuité transforme cette information en vitesse.
:::

**Étape 1 : deux propriétés de $\omega$.** C'est ici que servent la continuité de $f$ et la compacité de $[0 ; 1]$.
• D'après le théorème de Heine, $f$ est uniformément continue sur $[0 ; 1]$, donc $\omega(\delta) \to 0$ quand $\delta \to 0^+$.
• Pour $\delta > 0$ et $u, v \in [0 ; 1]$, on a
$$|f(u) - f(v)| \leq \Big(1 + \frac{|u - v|}{\delta}\Big)\omega(\delta). \qquad (\ast)$$
En effet, soit $p$ la partie entière de $\frac{|u - v|}{\delta}$. On découpe le segment d'extrémités $u$ et $v$ en $p + 1$ segments de même longueur $\frac{|u - v|}{p + 1} < \delta$. L'inégalité triangulaire donne $|f(u) - f(v)| \leq (p + 1)\,\omega(\delta)$, et $p \leq \frac{|u-v|}{\delta}$.

**Étape 2 : interprétation probabiliste.** Soit $x \in [0 ; 1]$ et $S_n$ une variable aléatoire de loi binomiale de paramètres $n$ et $x$. D'après la formule de transfert,
$$B_n(f)(x) = E\Big(f\Big(\frac{S_n}{n}\Big)\Big).$$
On rappelle que $E(S_n) = nx$ et $V(S_n) = nx(1 - x)$, donc $E\Big(\Big(\frac{S_n}{n} - x\Big)^2\Big) = \frac{x(1-x)}{n} \leq \frac{1}{4n}$. L'inégalité de Cauchy-Schwarz donne alors
$$E\Big(\Big|\frac{S_n}{n} - x\Big|\Big) \leq \sqrt{E\Big(\Big(\frac{S_n}{n} - x\Big)^2\Big)} \leq \frac{1}{2\sqrt n}.$$

**Étape 3 : majoration.** On applique $(\ast)$ avec $\delta = \frac{1}{\sqrt n}$, $u = \frac{S_n}{n}$ et $v = x$, puis on prend l'espérance :
$$|B_n(f)(x) - f(x)| \leq E\Big(\Big|f\Big(\frac{S_n}{n}\Big) - f(x)\Big|\Big) \leq \Big(1 + \sqrt n\,E\Big(\Big|\frac{S_n}{n} - x\Big|\Big)\Big)\omega\Big(\frac{1}{\sqrt n}\Big) \leq \frac32\,\omega\Big(\frac{1}{\sqrt n}\Big).$$
Le majorant ne dépend pas de $x$ : c'est l'inégalité annoncée. Comme $\omega\big(\frac{1}{\sqrt n}\big) \to 0$, la convergence est uniforme.

**Étape 4 : segment quelconque.** Si $g$ est continue sur $[a ; b]$ avec $a < b$, on applique ce qui précède à $f(t) = g(a + t(b - a))$. Si $P_n \to f$ uniformément sur $[0 ; 1]$, les polynômes $x \mapsto P_n\big(\frac{x - a}{b - a}\big)$ convergent uniformément vers $g$ sur $[a ; b]$. $\blacksquare$

**Application (moments).** Soit $f$ continue sur $[0 ; 1]$, à valeurs réelles, telle que $\int_0^1f(t)t^n\,dt = 0$ pour tout $n \in \mathbb{N}$. Par linéarité, $\int_0^1fP = 0$ pour tout polynôme $P$. En choisissant $P_n \to f$ uniformément, on obtient $\int_0^1f^2 = \lim\int_0^1fP_n = 0$. Comme $f^2$ est continue et positive, $f = 0$.`,
        tips: [
          r`Si l'on ne veut pas de probabilités, on calcule directement $\sum_k\binom nk(k - nx)^2x^k(1 - x)^{n-k} = nx(1 - x)$ : préparer ce calcul.`,
          r`La vitesse est optimale en général : pour $f(x) = \big|x - \frac12\big|$, l'écart en $\frac12$ est de l'ordre de $\frac{1}{\sqrt n}$.`,
          r`Pour une fonction $k$-lipschitzienne, on obtient l'estimation simple $\frac{3k}{2\sqrt n}$, et même $\frac{k}{2\sqrt n}$ directement.`
        ]
      },
      {
        title: r`Théorème d'Abel radial et théorème de Tauber`,
        lessons: agregLecons([230, 235, 241, 243], [203, 211, 212, 403, 409, 410]),
        statement: r`Soit $\sum a_nx^n$ une série entière à coefficients complexes, qui converge pour tout $x \in {]-1 ; 1[}$, et $f$ sa somme.
**1. (Abel)** Si $\sum a_n$ converge et a pour somme $S$, alors $f(x) \to S$ quand $x \to 1^-$.
**2. (Tauber)** Réciproquement, si $f(x) \to S \in \mathbb{C}$ quand $x \to 1^-$ et si $na_n \to 0$, alors $\sum a_n$ converge et a pour somme $S$.`,
        proof: r`:::idee
Abel : écrire $f(x)$ comme une moyenne pondérée des sommes partielles $S_n$. Quand $x \to 1^-$, le poids se déplace vers les grands indices, où $S_n$ est proche de $S$. Tauber : comparer $S_N$ à $f(x)$ pour $x = 1 - \frac1N$.
:::

**Étape 1 : théorème d'Abel, faire apparaître les sommes partielles.** Notons $S_n = \sum_{k=0}^na_k$, avec $S_{-1} = 0$. Par hypothèse, $\sum a_n$ converge : la suite $(S_n)$ converge, donc elle est bornée et $\sum S_nx^n$ converge absolument pour $|x| < 1$. Comme $a_n = S_n - S_{n-1}$,
$$f(x) = \sum_{n=0}^{+\infty}S_nx^n - \sum_{n=1}^{+\infty}S_{n-1}x^n = (1 - x)\sum_{n=0}^{+\infty}S_nx^n.$$
Or $(1 - x)\sum_{n \geq 0}x^n = 1$, donc
$$f(x) - S = (1 - x)\sum_{n=0}^{+\infty}(S_n - S)x^n.$$

**Étape 2 : couper la somme.** Soit $\varepsilon > 0$ et $N$ tel que $|S_n - S| \leq \varepsilon$ pour tout $n > N$. Pour $x \in [0 ; 1[$,
$$|f(x) - S| \leq (1 - x)\sum_{n=0}^N|S_n - S| + \varepsilon(1 - x)\sum_{n > N}x^n \leq (1 - x)\sum_{n=0}^N|S_n - S| + \varepsilon.$$
L'entier $N$ étant fixé, le premier terme tend vers $0$ quand $x \to 1^-$ : il est inférieur à $\varepsilon$ pour $x$ assez proche de $1$. Alors $|f(x) - S| \leq 2\varepsilon$.

**Étape 3 : théorème de Tauber, comparer $S_N$ et $f(x)$.** Pour $N \geq 1$ et $x \in {]0 ; 1[}$, on écrit
$$S_N - f(x) = \sum_{n=1}^Na_n(1 - x^n) - \sum_{n=N+1}^{+\infty}a_nx^n.$$

*Première somme.* On a $1 - x^n = (1 - x)(1 + x + \dots + x^{n-1}) \leq n(1 - x)$, donc elle est majorée en module par $(1 - x)\sum_{n=1}^Nn|a_n|$.

*Deuxième somme.* C'est ici que sert l'hypothèse $na_n \to 0$. Soit $\eta_N = \sup_{n > N}n|a_n|$, qui tend vers $0$ quand $N \to +\infty$ par hypothèse. Pour $n > N$, $|a_n| \leq \frac{\eta_N}{n} \leq \frac{\eta_N}{N}$, donc la deuxième somme est majorée en module par $\frac{\eta_N}{N}\sum_{n > N}x^n \leq \frac{\eta_N}{N(1 - x)}$.

**Étape 4 : relier $x$ à $N$.** On choisit $x_N = 1 - \frac1N$, pour $N \geq 2$, de sorte que $N(1 - x_N) = 1$ :
$$|S_N - f(x_N)| \leq \frac1N\sum_{n=1}^Nn|a_n| + \eta_N.$$
Le premier terme tend vers $0$ d'après le théorème de Cesàro, puisque $n|a_n| \to 0$ ; le second aussi. Or $x_N \to 1^-$, donc $f(x_N) \to S$. Ainsi $S_N \to S$. $\blacksquare$

**Applications du théorème d'Abel.**
• Pour $|x| < 1$, $\ln(1 + x) = \sum_{n \geq 1}\frac{(-1)^{n-1}}{n}x^n$. La série converge en $x = 1$ (critère des séries alternées), donc $\sum_{n \geq 1}\frac{(-1)^{n-1}}{n} = \ln 2$. De même, avec $\arctan$, $\sum_{n \geq 0}\frac{(-1)^n}{2n + 1} = \frac\pi4$.
• **Produit de Cauchy.** Si $\sum a_n$, $\sum b_n$ et leur produit de Cauchy $\sum c_n$ convergent, de sommes $A$, $B$, $C$, alors $C = AB$. En effet, pour $|x| < 1$ les séries convergent absolument et $\sum c_nx^n = \big(\sum a_nx^n\big)\big(\sum b_nx^n\big)$ ; on fait tendre $x$ vers $1$.`,
        tips: [
          r`Présenter le théorème d'Abel comme un résultat de continuité en un point du bord où la série converge déjà, jamais comme un prolongement.`,
          r`Montrer que la réciproque du premier point est fausse : $a_n = (-1)^n$. L'hypothèse $na_n \to 0$ n'est pas décorative.`,
          r`Prolongement possible : la même preuve donne la limite quand $z \to 1$ dans un secteur $|1 - z| \leq C(1 - |z|)$ (convergence non tangentielle).`
        ]
      },
      {
        title: r`Nombres de Bell : série génératrice et formule de Dobinski`,
        lessons: agregLecons([190, 243], [212, 310, 404, 410]),
        statement: r`Pour $n \geq 1$, soit $B_n$ le nombre de partitions de l'ensemble $\{1, \dots, n\}$ (en parties non vides, sans ordre), et $B_0 = 1$.
**1.** Pour tout $n \in \mathbb{N}$, $B_{n+1} = \displaystyle\sum_{k=0}^n\binom nkB_k$.
**2.** Pour tout $x \in {]-1 ; 1[}$, $\displaystyle\sum_{n=0}^{+\infty}B_n\frac{x^n}{n!} = e^{e^x - 1}$.
**3. (Dobinski)** Pour tout $n \in \mathbb{N}$, $B_n = \dfrac1e\displaystyle\sum_{k=0}^{+\infty}\frac{k^n}{k!}$, avec la convention $0^0 = 1$.
**4.** Le rayon de convergence de la série du point 2 est infini.`,
        proof: r`:::idee
On retire la partie qui contient le dernier élément : cela donne une récurrence. La récurrence devient une équation différentielle sur la série génératrice, que l'on sait résoudre.
:::

**Étape 1 : la récurrence (point 1).** Une partition de $\{1, \dots, n+1\}$ est déterminée par la partie $P$ qui contient $n + 1$, et par la partition induite sur le complémentaire $Q$ de $P$. L'ensemble $Q$ est une partie quelconque de $\{1, \dots, n\}$. S'il a $k$ éléments, il y a $\binom nk$ façons de le choisir, puis $B_k$ façons de le partitionner (une seule si $Q = \varnothing$, d'où $B_0 = 1$). On somme sur $k$.

**Étape 2 : la série génératrice (point 2).** *Rayon non nul.* Il faut le vérifier avant de dériver terme à terme. Montrons par récurrence que $B_n \leq n!$. C'est vrai pour $n = 0$. Si c'est vrai jusqu'au rang $n$, alors
$$B_{n+1} \leq \sum_{k=0}^n\binom nkk! = \sum_{k=0}^n\frac{n!}{(n-k)!} \leq (n + 1)\,n! = (n + 1)!.$$
Donc $0 \leq \frac{B_n}{n!} \leq 1$ et la série $S(x) = \sum\frac{B_n}{n!}x^n$ a un rayon au moins égal à $1$.

*Équation différentielle.* Sur $]-1 ; 1[$, on dérive terme à terme et on utilise la relation de récurrence :
$$S'(x) = \sum_{n=0}^{+\infty}\frac{B_{n+1}}{n!}x^n = \sum_{n=0}^{+\infty}\Big(\sum_{k=0}^n\frac{B_k}{k!}\cdot\frac{1}{(n-k)!}\Big)x^n = S(x)\,e^x,$$
car on reconnaît le produit de Cauchy de deux séries absolument convergentes. Ainsi la dérivée de $x \mapsto S(x)e^{-e^x}$ est nulle sur l'intervalle $]-1 ; 1[$. Cette fonction est constante, égale à sa valeur en $0$ : $S(0)e^{-1} = e^{-1}$. Donc $S(x) = e^{e^x - 1}$.

**Étape 3 : la formule de Dobinski (point 3).** On montre que la somme annoncée vérifie la même récurrence que $B_n$. Posons $A_n = \dfrac1e\displaystyle\sum_{k=0}^{+\infty}\frac{k^n}{k!}$, série convergente d'après la règle de d'Alembert. On a $A_0 = \frac1e\cdot e = 1 = B_0$. Pour $n \geq 0$, le terme $k = 0$ de $A_{n+1}$ est nul et
$$A_{n+1} = \frac1e\sum_{k=1}^{+\infty}\frac{k^n}{(k-1)!} = \frac1e\sum_{m=0}^{+\infty}\frac{(m+1)^n}{m!} = \frac1e\sum_{m=0}^{+\infty}\frac{1}{m!}\sum_{j=0}^n\binom njm^j = \sum_{j=0}^n\binom njA_j,$$
par linéarité de la somme de séries convergentes (il n'y a qu'un nombre fini d'indices $j$). Les suites $(A_n)$ et $(B_n)$ ont le même premier terme et vérifient la même relation de récurrence : elles sont égales.

**Étape 4 : le rayon (point 4).** Soit $\rho > 0$. Tous les termes étant positifs, on peut échanger les deux sommes :
$$\sum_{n=0}^{+\infty}\frac{B_n}{n!}\rho^n = \frac1e\sum_{n=0}^{+\infty}\sum_{k=0}^{+\infty}\frac{(k\rho)^n}{n!\,k!} = \frac1e\sum_{k=0}^{+\infty}\frac{e^{k\rho}}{k!} = \frac1ee^{e^\rho} < +\infty.$$
La série converge pour tout $\rho > 0$ : son rayon est infini, et l'égalité du point 2 est alors vraie pour tout réel $x$, par le même calcul. $\blacksquare$

**Contrôle.** La récurrence donne $1, 1, 2, 5, 15, 52, 203$ pour $B_0, \dots, B_6$. La formule de Dobinski donne par exemple $\sum_{k \geq 0}\frac{k^3}{k!} = 5e$.`,
        tips: [
          r`Lister les $5$ partitions de $\{1, 2, 3\}$ au tableau : cela fixe les conventions et teste la récurrence.`,
          r`Interprétation probabiliste : si $X$ suit la loi de Poisson de paramètre $1$, alors $E(X^n) = B_n$, et $e^{e^x - 1}$ est la fonction génératrice des moments de $X$.`,
          r`Si le temps manque, énoncer le point 4 sans le détailler : il n'est utilisé dans aucun des trois autres.`
        ]
      },
      {
        title: r`Une fonction continue sur $\mathbb{R}$ et nulle part dérivable`,
        lessons: agregLecons([228, 241], [211, 409]),
        statement: r`Pour $x \in \mathbb{R}$, soit $\varphi(x)$ la distance de $x$ à l'entier le plus proche. La fonction
$$T(x) = \sum_{m=0}^{+\infty}\frac{\varphi(2^mx)}{2^m}$$
est continue sur $\mathbb{R}$ et n'est dérivable en aucun point.`,
        proof: r`:::idee
On regarde le taux d'accroissement de $T$ entre deux points dyadiques voisins, de part et d'autre de $x$. C'est une somme de $n$ termes égaux à $1$ ou $-1$ : sa parité change avec $n$, donc elle ne peut pas converger.
:::

**Étape 1 : continuité.** La fonction $\varphi$ est continue (elle est même $1$-lipschitzienne), $1$-périodique, et $0 \leq \varphi \leq \frac12$. Donc $\big|2^{-m}\varphi(2^mx)\big| \leq 2^{-m-1}$ pour tout $x$ : la série de fonctions continues converge normalement sur $\mathbb{R}$, et sa somme $T$ est continue.

**Étape 2 : un lemme sur la dérivée.** *Soit $g : \mathbb{R} \to \mathbb{R}$ dérivable en $x$, et $(u_n)$, $(v_n)$ deux suites qui tendent vers $x$, avec $u_n \leq x < v_n$ pour tout $n$. Alors $\dfrac{g(v_n) - g(u_n)}{v_n - u_n} \to g'(x)$.*
On écrit $g(y) = g(x) + (y - x)g'(x) + (y - x)\varepsilon(y)$, avec $\varepsilon(y) \to 0$ quand $y \to x$ et $\varepsilon(x) = 0$. Alors
$$\left|\frac{g(v_n) - g(u_n)}{v_n - u_n} - g'(x)\right| = \left|\frac{(v_n - x)\varepsilon(v_n) + (x - u_n)\varepsilon(u_n)}{v_n - u_n}\right| \leq \max\big(|\varepsilon(u_n)|, |\varepsilon(v_n)|\big) \to 0,$$
car $\frac{v_n - x}{v_n - u_n}$ et $\frac{x - u_n}{v_n - u_n}$ sont positifs, de somme $1$.

**Étape 3 : le taux d'accroissement est un entier.** Soit $x \in \mathbb{R}$. Pour $n \in \mathbb{N}$, soit $k_n$ la partie entière de $2^nx$, et
$$u_n = \frac{k_n}{2^n} \leq x < v_n = \frac{k_n + 1}{2^n}.$$
Alors $v_n - u_n = 2^{-n}$, et ces deux suites tendent vers $x$. Étudions le taux
$$\tau_n = \frac{T(v_n) - T(u_n)}{v_n - u_n} = \sum_{m=0}^{+\infty}\frac{\varphi(2^mv_n) - \varphi(2^mu_n)}{2^m(v_n - u_n)}.$$

• *Si $m \geq n$*, les nombres $2^mu_n$ et $2^mv_n$ sont entiers, donc $\varphi$ s'y annule : le terme d'indice $m$ est nul.

• *Si $m < n$*, posons $q = n - m \geq 1$. On a $2^mu_n = \frac{k_n}{2^q}$ et $2^mv_n = \frac{k_n + 1}{2^q}$. L'intervalle ouvert délimité par ces deux nombres ne contient aucun multiple de $\frac12$, car $\frac12 = \frac{2^{q-1}}{2^q}$ est un multiple entier de $\frac{1}{2^q}$. Or $\varphi$ est affine, de pente $1$ ou $-1$, sur chaque intervalle $\big[\frac j2 ; \frac{j+1}{2}\big]$ avec $j \in \mathbb{Z}$. Donc $\varphi(2^mv_n) - \varphi(2^mu_n) = \pm2^m(v_n - u_n)$, et le terme d'indice $m$ vaut $1$ ou $-1$.

**Étape 4 : conclusion.** Ainsi $\tau_n$ est une somme de $n$ termes égaux à $\pm1$ : c'est un **entier de même parité que $n$**. Si $(\tau_n)$ convergeait, cette suite d'entiers serait constante à partir d'un certain rang, alors que sa parité change à chaque étape : c'est impossible. D'après le lemme, $T$ n'est pas dérivable en $x$. $\blacksquare$`,
        tips: [
          r`Dessiner $\varphi$, puis les deux ou trois premières sommes partielles : on voit les pentes $\pm1$ s'ajouter.`,
          r`Attention au lemme : l'encadrement $u_n \leq x < v_n$ est indispensable. Avec deux suites du même côté de $x$, le taux peut ne pas tendre vers $g'(x)$.`,
          r`Remarque utile : la série des $\varphi(2^mx)2^{-m}$ converge normalement, mais celle des dérivées (là où elles existent) a un terme général $\pm1$. On voit pourquoi le théorème de dérivation ne s'applique pas.`
        ]
      }
    ],
    trueFalse: [
      { q: r`Si une suite de fonctions continues converge simplement sur $[0 ; 1]$ vers une fonction continue, alors la convergence est uniforme.`, v: false, a: r`$f_n(x) = nx(1 - x)^n$ converge simplement vers $0$, mais $f_n\big(\frac1n\big) = \big(1 - \frac1n\big)^n \to \frac1e$. Il manque une hypothèse, par exemple la monotonie en $n$ (Dini).` },
      { q: r`Une limite uniforme sur $\mathbb{R}$ d'une suite de fonctions polynomiales est polynomiale.`, v: true, a: r`D'après le critère de Cauchy uniforme, il existe $N$ tel que $P_n - P_N$ soit bornée sur $\mathbb{R}$ pour $n \geq N$ : ce polynôme est donc une constante $c_n$. La suite $(c_n)$ converge vers un nombre $c$, et la limite est $P_N + c$.` },
      { q: r`Si une série de fonctions converge uniformément et si elle converge absolument en tout point, alors elle converge normalement.`, v: false, a: r`Sur $\mathbb{R}$, soit $u_n = \frac1n\mathbf{1}_{[n ; n+1[}$, $n \geq 1$. En chaque point, un seul terme au plus est non nul, et $\|R_n\|_\infty = \frac{1}{n+1}$ : la convergence est uniforme et absolue. Mais $\sum\|u_n\|_\infty = \sum\frac1n$ diverge.` },
      { q: r`Si $\sum a_nz^n$ et $\sum b_nz^n$ ont des rayons finis non nuls $R_a$ et $R_b$, alors le rayon de $\sum a_nb_nz^n$ est au moins $R_aR_b$.`, v: true, a: r`Si $0 < \rho < R_a$ et $0 < \sigma < R_b$, les suites $(a_n\rho^n)$ et $(b_n\sigma^n)$ sont bornées, donc $(a_nb_n(\rho\sigma)^n)$ aussi. L'inégalité peut être stricte : $a_n = 1 + (-1)^n$ et $b_n = 1 - (-1)^n$ ont pour produit $0$.` },
      { q: r`Si $f$ est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ et si sa série de Taylor en $0$ a un rayon infini, alors $f$ est égale à la somme de cette série.`, v: false, a: r`Pour $f(x) = e^{-1/x^2}$, $f(0) = 0$, la série de Taylor en $0$ est nulle, mais $f(x) > 0$ pour $x \neq 0$. Il faut montrer que le reste tend vers $0$.` },
      { q: r`Si $\sum a_nz^n$ est de rayon $1$ et si $\sum a_n$ converge absolument, alors la somme est continue sur le disque fermé $|z| \leq 1$.`, v: true, a: r`On a $|a_nz^n| \leq |a_n|$ pour $|z| \leq 1$ : la convergence est normale sur le disque fermé, et chaque terme est continu.` },
      { q: r`Une limite uniforme de fonctions dérivables sur $\mathbb{R}$ est dérivable.`, v: false, a: r`$\sqrt{x^2 + \frac1n}$ converge uniformément vers $|x|$, car $0 \leq \sqrt{x^2 + \frac1n} - |x| \leq \frac{1}{\sqrt n}$. C'est la convergence uniforme des **dérivées** qui compte.` }
    ],
    traps: [
      r`Affirmer qu'une série entière converge normalement, ou uniformément, sur son disque **ouvert** de convergence : c'est vrai sur les compacts de ce disque, faux en général sur le disque entier.`,
      r`Confondre la convergence simple et la convergence uniforme en écrivant « pour tout $x$, pour tout $\varepsilon$, il existe $N$ » : l'ordre des quantificateurs dit de quoi $N$ dépend.`,
      r`Énoncer le théorème de dérivation avec la convergence uniforme de $(f_n)$ au lieu de celle de $(f_n')$.`,
      r`Présenter le théorème d'Abel radial comme un moyen de prolonger la somme, ou l'utiliser sans avoir vérifié la convergence de $\sum a_n$.`,
      r`Écrire $R = \lim\left|\frac{a_n}{a_{n+1}}\right|$ quand certains coefficients sont nuls ou quand la limite n'existe pas.`
    ],
    juryQuestions: [
      { q: r`Pourquoi le développement en série entière de $\frac{1}{1 + x^2}$ a-t-il pour rayon $1$, alors que la fonction est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$ ?`, a: r`Les coefficients $1, 0, -1, 0, \dots$ forment une suite bornée qui ne tend pas vers $0$, donc $R = 1$. L'explication est dans le plan complexe : si $R$ dépassait $1$, la somme serait bornée au voisinage de $i$, alors que $\frac{1}{1 + z^2}$ ne l'est pas.` },
      { q: r`Donner une série de fonctions qui converge uniformément sans converger absolument en aucun point.`, a: r`$\sum_{n \geq 1}\frac{(-1)^n}{n + x^2}$ sur $\mathbb{R}$. Le critère des séries alternées donne $|R_n(x)| \leq \frac{1}{n + 1 + x^2} \leq \frac{1}{n+1}$, d'où la convergence uniforme. En tout point, $\frac{1}{n + x^2} \sim \frac1n$.` },
      { q: r`Le théorème de Weierstrass est-il vrai sur $\mathbb{R}$ ? Et si l'on se limite aux polynômes de degré au plus $d$ sur un segment ?`, a: r`Non dans les deux cas. Sur $\mathbb{R}$, une limite uniforme de polynômes est un polynôme. Sur un segment, les polynômes de degré au plus $d$ forment un sous-espace de dimension finie, donc fermé : une fonction qui n'en fait pas partie n'en est pas limite uniforme.` },
      { q: r`Comment calculer $\sum_{n \geq 0}\frac{(-1)^n}{3n + 1}$ ?`, a: r`La série converge (critère des séries alternées). D'après le théorème d'Abel, sa somme est la limite en $1^-$ de $\sum\frac{(-1)^nx^{3n+1}}{3n+1} = \int_0^x\frac{dt}{1 + t^3}$, donc elle vaut $\int_0^1\frac{dt}{1 + t^3} = \frac13\Big(\ln 2 + \frac{\pi}{\sqrt3}\Big)$.` },
      { q: r`La somme d'une série entière peut-elle être bornée sur $]-1 ; 1[$ alors que la série diverge en $1$ et en $-1$ ?`, a: r`Oui : $\sum(-1)^nx^{2n} = \frac{1}{1 + x^2}$ est bornée sur $]-1 ; 1[$, et la série diverge aux deux extrémités.` },
      { q: r`Que donne la formule $C(x) = 1 + xC(x)^2$ pour les nombres de Catalan ? Pourquoi choisir le signe moins dans la solution ?`, a: r`Pour $0 < |x| < \frac14$, $xC^2 - C + 1 = 0$ a deux racines $\frac{1 \pm \sqrt{1 - 4x}}{2x}$. La somme $C$ est continue en $0$ avec $C(0) = 1$, alors que la racine avec le signe plus n'est pas bornée près de $0$. Comme $1 - 4x$ ne s'annule pas pour $|x| < \frac14$, le signe ne change pas sur chaque demi-intervalle.` }
    ],
    recap: [
      r`Uniforme : $\|f_n - f\|_\infty \to 0$. Normale : $\sum\|u_n\|_\infty$ converge. Normale $\Rightarrow$ uniforme $\Rightarrow$ simple, sans réciproque.`,
      r`Pour dériver une limite : $f_n \to f$ simplement et $f_n' \to g$ **uniformément sur tout segment**.`,
      r`Dini : sur un compact, suite monotone de fonctions continues, limite simple **continue** $\Rightarrow$ convergence uniforme.`,
      r`Weierstrass : sur un segment, toute fonction continue est limite uniforme de polynômes.`,
      r`$R = \sup\{\rho \geq 0 : (a_n\rho^n) \text{ bornée}\}$ ; convergence normale sur tout compact du disque **ouvert**.`,
      r`Dans le disque ouvert, on dérive et on intègre terme à terme, et $a_n = \frac{f^{(n)}(0)}{n!}$.`,
      r`Abel : si $\sum a_n$ converge, $\sum a_nx^n \to \sum a_n$ en $1^-$. Réciproque avec $na_n \to 0$ (Tauber).`,
      r`Catalan : $C(x) = 1 + xC(x)^2$ et $C_n = \frac{1}{n+1}\binom{2n}{n}$.`
    ],
    flashcards: [
      { q: r`Hypothèses du théorème de dérivation d'une suite de fonctions ?`, a: r`$f_n$ de classe $\mathcal{C}^1$, $(f_n)$ converge **simplement**, $(f_n')$ converge **uniformément sur tout segment**. Alors $f' = \lim f_n'$.` },
      { q: r`Où une série entière converge-t-elle normalement ?`, a: r`Sur tout compact du disque **ouvert** de convergence ; pas en général sur le disque ouvert entier.` },
      { q: r`Énoncé du théorème de Dini ?`, a: r`Sur un compact, une suite **monotone** de fonctions réelles continues qui converge simplement vers une fonction **continue** converge uniformément.` },
      { q: r`Énoncé du théorème d'Abel radial ?`, a: r`Si $\sum a_n$ converge, alors $\sum a_nx^n \to \sum a_n$ quand $x \to 1^-$.` },
      { q: r`Énoncé du théorème de Tauber ?`, a: r`Si $\sum a_nx^n \to S$ quand $x \to 1^-$ et si $na_n \to 0$, alors $\sum a_n$ converge et vaut $S$.` },
      { q: r`Formule de Hadamard ? (externe)`, a: r`$\dfrac1R = \limsup\sqrt[n]{|a_n|}$.` },
      { q: r`Polynôme de Bernstein de $f$ ?`, a: r`$B_n(f)(x) = \sum_{k=0}^n\binom nkf\big(\frac kn\big)x^k(1-x)^{n-k} = E\big(f\big(\frac{S_n}{n}\big)\big)$, où $S_n$ suit la loi binomiale de paramètres $n$ et $x$.` },
      { q: r`Nombres de Catalan : formule et série génératrice ?`, a: r`$C_n = \frac{1}{n+1}\binom{2n}{n}$ et $\sum C_nx^n = \frac{1 - \sqrt{1 - 4x}}{2x}$, de rayon $\frac14$.` },
      { q: r`Série génératrice exponentielle des dérangements ?`, a: r`$\displaystyle\sum_{n \geq 0}D_n\frac{x^n}{n!} = \frac{e^{-x}}{1 - x}$, d'où $D_n = n!\sum_{k=0}^n\frac{(-1)^k}{k!}$.` },
      { q: r`Fonction de classe $\mathcal{C}^\infty$ non développable en série entière ?`, a: r`$x \mapsto e^{-1/x^2}$ prolongée par $0$ : toutes ses dérivées en $0$ sont nulles, mais elle n'est nulle qu'en $0$.` }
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
    X(1, 1, 'Rayon et coefficients binomiaux centraux', 'Calculer un rayon de convergence',
      r`Quel est le rayon de convergence de $\displaystyle\sum_{n \geq 0}\binom{2n}{n}z^n$ ?`, '1/4',
      r`Les coefficients sont strictement positifs : quelle règle essayer en premier ?`,
      r`Simplifiez $\binom{2n+2}{n+1}\Big/\binom{2n}{n} = \frac{(2n+2)(2n+1)}{(n+1)^2}$.`,
      r`Le quotient de deux coefficients consécutifs vaut $\frac{(2n+2)(2n+1)}{(n+1)^2} = \frac{2(2n+1)}{n+1} \to 4$. D'après la règle de d'Alembert, $R =$ **1/4**.`),
    Q(2, 1, 'Limite uniforme et dérivées', 'Distinguer les modes de convergence',
      r`Pour $n \geq 1$, soit $f_n(x) = \dfrac{x}{1 + nx^2}$ sur $\mathbb{R}$. Que peut-on affirmer ?`,
      [r`$(f_n)$ converge uniformément vers $0$, mais $(f_n'(0))$ ne tend pas vers $0$`, r`$(f_n)$ converge uniformément vers $0$, et $(f_n')$ converge simplement vers $0$ sur $\mathbb{R}$`, r`$(f_n)$ converge simplement vers $0$, mais pas uniformément`, r`$(f_n)$ converge uniformément vers une fonction non nulle`], 0,
      r`Calculez le maximum de $|f_n|$ sur $\mathbb{R}$.`,
      r`L'inégalité $1 + nx^2 \geq 2\sqrt n\,|x|$ donne $|f_n(x)| \leq \frac{1}{2\sqrt n}$. Calculez ensuite $f_n'(0)$.`,
      r`$|f_n(x)| \leq \frac{1}{2\sqrt n}$ : la convergence vers $0$ est uniforme sur $\mathbb{R}$. Mais $f_n'(x) = \frac{1 - nx^2}{(1 + nx^2)^2}$, donc $f_n'(0) = 1$ pour tout $n$, alors que $f_n'(x) \to 0$ si $x \neq 0$. La limite des dérivées n'est pas la dérivée de la limite.`),
    X(3, 1, 'Une somme de carrés pondérés', 'Calculer la somme d\'une série',
      r`Calculez $\displaystyle\sum_{n=1}^{+\infty}\frac{n^2}{2^n}$.`, '6',
      r`Reconnaissez la valeur en $x = \frac12$ de la somme d'une série entière.`,
      r`Pour $|x| < 1$, dérivez deux fois $\frac{1}{1-x}$ et utilisez $n^2 = n(n-1) + n$.`,
      r`Pour $|x| < 1$, $\sum n(n-1)x^n = \frac{2x^2}{(1-x)^3}$ et $\sum nx^n = \frac{x}{(1-x)^2}$, donc $\sum n^2x^n = \frac{x(1 + x)}{(1-x)^3}$. En $x = \frac12$ : $\frac{\frac12\cdot\frac32}{\frac18} =$ **6**.`),
    X(4, 2, 'Reconnaître une dérivée seconde', 'Calculer la somme d\'une série',
      r`Calculez $\displaystyle\sum_{n=0}^{+\infty}\frac{(n+1)(n+2)}{3^n}$.`, '27/4',
      r`De quelle fonction $\sum(n+1)(n+2)x^n$ est-elle la dérivée seconde ?`,
      r`$\sum_{n \geq 0}(n+2)(n+1)x^n$ est la dérivée seconde de $\sum_{m \geq 0}x^m$.`,
      r`Pour $|x| < 1$, $\sum_{n \geq 0}(n+1)(n+2)x^n = \Big(\frac{1}{1-x}\Big)'' = \frac{2}{(1-x)^3}$. En $x = \frac13$ : $\frac{2}{(2/3)^3} = 2 \times \frac{27}{8} =$ **27/4**.`),
    X(5, 2, 'Limite des intégrales, intégrale de la limite', 'Intervertir limite et intégrale',
      r`Pour $n \geq 1$ et $x \in [0 ; 1]$, soit $f_n(x) = n^2x(1 - x)^n$. Calculez $\displaystyle\lim_{n \to +\infty}\int_0^1f_n(x)\,dx$.`, '1',
      r`La suite converge simplement vers $0$, mais on ne peut pas en déduire la limite des intégrales : calculez-les.`,
      r`Effectuez le changement de variable $t = 1 - x$.`,
      r`$\int_0^1x(1-x)^n\,dx = \int_0^1(1 - t)t^n\,dt = \frac{1}{n+1} - \frac{1}{n+2} = \frac{1}{(n+1)(n+2)}$. Donc $\int_0^1f_n = \frac{n^2}{(n+1)(n+2)} \to$ **1**. L'intégrale de la limite simple vaut $0$ : la convergence n'est ni uniforme, ni dominée.`),
    Q(6, 2, 'Une série alternée de fonctions', 'Distinguer les modes de convergence',
      r`Que peut-on dire de la série de fonctions $\displaystyle\sum_{n \geq 1}\frac{(-1)^n}{n + x}$ sur $[0 ; +\infty[$ ?`,
      [r`Elle converge uniformément, mais pas normalement`, r`Elle converge normalement`, r`Elle converge simplement, mais pas uniformément`, r`Elle converge uniformément sur tout segment, mais pas sur $[0 ; +\infty[$`], 0,
      r`Calculez la norme uniforme du terme général, puis majorez le reste.`,
      r`Le critère des séries alternées majore le reste par la valeur absolue de son premier terme, pour chaque $x$.`,
      r`$\sup_{x \geq 0}\frac{1}{n + x} = \frac1n$ : la convergence n'est pas normale. Pour chaque $x \geq 0$, la suite $\frac{1}{n + x}$ décroît vers $0$, donc $|R_n(x)| \leq \frac{1}{n + 1 + x} \leq \frac{1}{n+1}$ : la convergence est uniforme sur $[0 ; +\infty[$.`),
    X(7, 3, 'Permutations égales à leur inverse', 'Dénombrer avec une série génératrice',
      r`Combien le groupe symétrique $S_7$ contient-il de permutations $\sigma$ telles que $\sigma^2 = \mathrm{id}$ (identité comprise) ?`, '232',
      r`Notez $a_n$ ce nombre dans $S_n$ et distinguez selon l'image de $n$.`,
      r`Si $\sigma(n) = n$, il reste $a_{n-1}$ choix ; sinon, $n$ est échangé avec l'un des $n - 1$ autres éléments : $a_n = a_{n-1} + (n-1)a_{n-2}$.`,
      r`Avec $a_0 = a_1 = 1$ et $a_n = a_{n-1} + (n-1)a_{n-2}$, on obtient $a_2 = 2$, $a_3 = 4$, $a_4 = 10$, $a_5 = 26$, $a_6 = 76$ et $a_7 = 76 + 6 \times 26 =$ **232**. La série génératrice exponentielle est $e^{x + x^2/2}$.`),
    X(8, 3, 'Solutions entières d\'une équation', 'Dénombrer avec une série génératrice',
      r`Combien y a-t-il de triplets $(x, y, z) \in \mathbb{N}^3$ tels que $x + 2y + 3z = 20$ ?`, '44',
      r`À $z$ fixé, combien y a-t-il de couples $(x, y)$ ?`,
      r`Pour $x + 2y = m$, il y a $\lfloor m/2\rfloor + 1$ solutions. On peut aussi développer $\frac{1}{(1-t)(1-t^2)(1-t^3)}$.`,
      r`Pour $z = 0, 1, \dots, 6$, on a $m = 20, 17, 14, 11, 8, 5, 2$ et $\lfloor m/2\rfloor + 1 = 11, 9, 8, 6, 5, 3, 2$. La somme vaut **44**. C'est bien l'entier le plus proche de $\frac{23^2}{12} \approx 44{,}08$.`),
    Q(9, 3, 'Réciproque du théorème d\'Abel', 'Étudier une série entière au bord',
      r`Soit $f(x) = \displaystyle\sum_{n \geq 0}a_nx^n$, série entière à coefficients réels de rayon $1$, telle que $f(x)$ ait une limite finie quand $x \to 1^-$. Quelle hypothèse supplémentaire suffit pour conclure que $\sum a_n$ converge ?`,
      [r`$a_n \geq 0$ pour tout $n$`, r`$a_n \to 0$`, r`la suite $(a_n)$ est bornée`, r`$f$ est bornée sur $]-1 ; 1[$`], 0,
      r`Testez chaque hypothèse sur $a_n = (-1)^n$.`,
      r`Si $a_n \geq 0$, comparez $\sum_{n=0}^Na_nx^n$ à $f(x)$, puis faites tendre $x$ vers $1$ à $N$ fixé.`,
      r`Si $a_n \geq 0$, $f$ est croissante sur $[0 ; 1[$, de limite $S$. Pour tout $N$, $\sum_{n=0}^Na_nx^n \leq f(x) \leq S$ ; quand $x \to 1^-$, $\sum_{n=0}^Na_n \leq S$. Les sommes partielles sont majorées : la série converge. La suite $a_n = (-1)^n$, pour laquelle $f(x) \to \frac12$, montre qu'il ne suffit pas que $(a_n)$ soit bornée. Pour $f$ bornée sur $]-1 ; 1[$, on prend $a_{2n} = (-1)^n$ et $a_{2n+1} = 0$. L'hypothèse $a_n \to 0$ ne suffit pas non plus : $a_n = \frac{\cos\sqrt n}{\sqrt n}$ ($n \geq 1$) est un contre-exemple, car ses sommes partielles se comportent comme $2\sin\sqrt n$, à une suite convergente près. Le théorème de Tauber demande $na_n \to 0$.`),
    X(10, 4, 'Ordre de grandeur d\'un dénombrement', 'Exploiter les pôles d\'une série génératrice',
      r`Soit $a_n$ le nombre de solutions $(x, y, z) \in \mathbb{N}^3$ de $2x + 3y + 5z = n$. Calculez $\displaystyle\lim_{n \to +\infty}\frac{a_n}{n^2}$.`, '1/60',
      r`Écrivez la série génératrice et cherchez l'ordre de chacun de ses pôles.`,
      r`Les nombres $2$, $3$ et $5$ sont premiers entre eux deux à deux : seul $1$ est un pôle triple, les autres sont simples.`,
      r`$\sum a_nt^n = \frac{1}{(1-t^2)(1-t^3)(1-t^5)}$. Près de $1$, le dénominateur est équivalent à $30(1-t)^3$. Une racine de l'unité différente de $1$ ne peut annuler deux des facteurs, car $2$, $3$ et $5$ sont deux à deux premiers entre eux : les autres pôles sont simples et contribuent de façon bornée. Donc $a_n \sim \frac{1}{30}\cdot\frac{n^2}{2}$ et la limite est **1/60**.`),
    X(11, 4, 'Équivalent au bord du disque', 'Étudier une série entière au bord',
      r`On note $\lfloor x\rfloor$ la partie entière de $x$, et $f(x) = \displaystyle\sum_{n \geq 0}n\Big\lfloor\frac n3\Big\rfloor x^n$ pour $|x| < 1$. Calculez $\displaystyle\lim_{x \to 1^-}(1 - x)^3f(x)$.`, '2/3',
      r`Trouvez un équivalent simple du coefficient $n\lfloor n/3\rfloor$.`,
      r`Si $a_n \sim b_n$, avec $b_n > 0$ et $\sum b_n$ divergente, alors $\sum a_nx^n \sim \sum b_nx^n$ quand $x \to 1^-$.`,
      r`$n\lfloor n/3\rfloor \sim \frac{n^2}{3} \sim \frac{(n+1)(n+2)}{3}$. Or $\sum(n+1)(n+2)x^n = \frac{2}{(1-x)^3}$, et $\sum(n+1)(n+2)$ diverge. Donc $f(x) \sim \frac{2}{3(1-x)^3}$ et la limite est **2/3**.`),
    X(12, 4, 'Triangulations d\'un octogone', 'Reconnaître les nombres de Catalan',
      r`De combien de façons peut-on découper un octogone convexe en triangles à l'aide de diagonales qui ne se coupent pas à l'intérieur ? (Les sommets sont distingués.)`, '132',
      r`Fixez un côté de l'octogone et choisissez le troisième sommet du triangle qui le contient.`,
      r`Si $t_n$ est le nombre de triangulations d'un polygone à $n + 2$ côtés, alors $t_{n+1} = \sum_{k=0}^nt_kt_{n-k}$ avec $t_0 = 1$.`,
      r`Un triangle s'appuie sur le côté fixé ; son troisième sommet partage le polygone à $n + 3$ côtés en deux polygones à $k + 2$ et $n - k + 2$ côtés ($0 \leq k \leq n$, un polygone à deux côtés étant réduit à un segment). D'où $t_{n+1} = \sum_{k=0}^nt_kt_{n-k}$ : ce sont les nombres de Catalan. L'octogone correspond à $n = 6$ : $C_6 = \frac17\binom{12}{6} = \frac{924}{7} =$ **132**.`)
  ];

  // ----- Sujets d'entraînement (type écrit) -----
  const DS = [
    {
      id: 'agreg-14-ds-01', title: 'Vrai ou faux justifié : suites et séries de fonctions', difficulty: 2, points: 6,
      statement: r`Pour chaque affirmation, dire si elle est vraie ou fausse, en donnant une démonstration ou un contre-exemple.

1. Si $(f_n)$ et $(g_n)$ convergent uniformément sur $\mathbb{R}$ vers $f$ et $g$, alors $(f_ng_n)$ converge uniformément vers $fg$.
2. Si $(f_n)$ est une suite de fonctions croissantes sur $[0 ; 1]$ qui converge simplement vers une fonction continue $f$, alors la convergence est uniforme.
3. Si $\sum a_nz^n$ a pour rayon de convergence $1$, alors $\sum a_n^2z^n$ a pour rayon de convergence $1$.
4. Si $\sum a_nx^n$ a pour rayon $1$ et si sa somme est bornée sur $]-1 ; 1[$, alors $\sum a_n$ converge.
5. Si les fonctions $f_n$ sont continues sur $[0 ; 1]$ et si $\sum f_n$ converge uniformément sur $[0 ; 1[$, alors $\sum f_n(1)$ converge.`,
      solution: r`**1. Faux.** Soit $f_n(x) = g_n(x) = x + \frac1n$, qui converge uniformément vers $x$ sur $\mathbb{R}$. Alors $f_n(x)g_n(x) - x^2 = \frac{2x}{n} + \frac{1}{n^2}$ n'est pas bornée sur $\mathbb{R}$. (L'affirmation est vraie si $f$ et $g$ sont bornées.)

**2. Vrai.** Soit $\varepsilon > 0$. La fonction $f$, continue sur un segment, est uniformément continue : il existe une subdivision $0 = x_0 < x_1 < \dots < x_p = 1$ telle que $f(x_{i+1}) - f(x_i) \leq \varepsilon$ pour tout $i$ ($f$ est croissante, comme limite simple de fonctions croissantes). Comme il n'y a qu'un nombre fini de points $x_i$, il existe $N$ tel que $|f_n(x_i) - f(x_i)| \leq \varepsilon$ pour tout $n \geq N$ et tout $i$. Soit $x \in [x_i ; x_{i+1}]$ et $n \geq N$. Alors
$$f_n(x) \leq f_n(x_{i+1}) \leq f(x_{i+1}) + \varepsilon \leq f(x_i) + 2\varepsilon \leq f(x) + 2\varepsilon,$$
et de même $f_n(x) \geq f_n(x_i) \geq f(x_i) - \varepsilon \geq f(x_{i+1}) - 2\varepsilon \geq f(x) - 2\varepsilon$. Donc $\|f_n - f\|_\infty \leq 2\varepsilon$.

**3. Vrai.** Pour $\rho > 0$, la suite $(a_n^2\rho^n)$ est bornée si et seulement si $(|a_n|\sqrt\rho^{\,n})$ l'est. Si $\sqrt\rho < 1$, elle est bornée ; si $\sqrt\rho > 1$, elle ne l'est pas. Le rayon de $\sum a_n^2z^n$ est donc $1$. (En général, c'est $R^2$.)

**4. Faux.** $\sum(-1)^nx^{2n} = \frac{1}{1 + x^2}$ a pour rayon $1$ et sa somme est comprise entre $\frac12$ et $1$ sur $]-1 ; 1[$, mais son terme général en $x = 1$ ne tend pas vers $0$.

**5. Vrai.** Soit $\varepsilon > 0$. D'après le critère de Cauchy uniforme, il existe $N$ tel que, pour $q \geq p \geq N$ et tout $x \in [0 ; 1[$, $\big|\sum_{n=p}^qf_n(x)\big| \leq \varepsilon$. Les entiers $p$ et $q$ étant fixés, cette somme finie est continue sur $[0 ; 1]$ : on fait tendre $x$ vers $1$ et on obtient $\big|\sum_{n=p}^qf_n(1)\big| \leq \varepsilon$. La série $\sum f_n(1)$ vérifie le critère de Cauchy, donc elle converge.`
    },
    {
      id: 'agreg-14-ds-02', title: 'Dérangements et involutions', difficulty: 3, points: 9,
      statement: r`On note $S_n$ le groupe des permutations de $\{1, \dots, n\}$, et par convention $S_0$ a un seul élément.

**Partie A : dérangements**
Un dérangement est une permutation sans point fixe. On note $D_n$ le nombre de dérangements de $S_n$, avec $D_0 = 1$.
1. Montrer que $\displaystyle\sum_{k=0}^n\binom nkD_k = n!$ pour tout $n \in \mathbb{N}$.
2. Montrer que $D(x) = \displaystyle\sum_{n \geq 0}D_n\frac{x^n}{n!}$ a un rayon de convergence au moins égal à $1$, et que $D(x) = \dfrac{e^{-x}}{1 - x}$ sur $]-1 ; 1[$. Quel est exactement ce rayon ?
3. En déduire que $D_n = n!\displaystyle\sum_{k=0}^n\frac{(-1)^k}{k!}$, puis que, pour $n \geq 1$, $D_n$ est l'entier le plus proche de $\dfrac{n!}{e}$.
4. Soit $k \in \mathbb{N}$ fixé. On choisit une permutation de $S_n$ au hasard, avec équiprobabilité. Déterminer la limite, quand $n \to +\infty$, de la probabilité qu'elle ait exactement $k$ points fixes. Quelle loi reconnaît-on ?

**Partie B : involutions**
On note $I_n$ le nombre de $\sigma \in S_n$ telles que $\sigma^2 = \mathrm{id}$, avec $I_0 = 1$.
5. Montrer que $I_{n+1} = I_n + nI_{n-1}$ pour $n \geq 1$.
6. Déterminer la somme $I(x)$ de la série entière $\displaystyle\sum_{n \geq 0}I_n\frac{x^n}{n!}$ sur $]-1 ; 1[$.
7. En déduire une expression de $I_n$ sous forme de somme finie, et calculer $I_6$. Quel est le rayon de convergence de la série ?
8. Montrer que $I_n \geq \sqrt{n!}$ pour tout $n$.`,
      solution: r`**1.** On classe les permutations de $S_n$ selon l'ensemble $F$ de leurs points fixes. Si $F$ a $n - k$ éléments, la permutation induit un dérangement des $k$ autres éléments. Il y a $\binom{n}{n-k} = \binom nk$ choix pour $F$, puis $D_k$ dérangements. En sommant, on obtient $n!$.

**2.** Comme $0 \leq D_n \leq n!$, on a $0 \leq \frac{D_n}{n!} \leq 1$ : le rayon est au moins $1$. Pour $|x| < 1$, le produit de Cauchy de deux séries absolument convergentes donne
$$e^xD(x) = \sum_{n=0}^{+\infty}\Big(\sum_{k=0}^n\frac{D_k}{k!}\cdot\frac{1}{(n-k)!}\Big)x^n = \sum_{n=0}^{+\infty}\frac{1}{n!}\Big(\sum_{k=0}^n\binom nkD_k\Big)x^n = \sum_{n=0}^{+\infty}x^n = \frac{1}{1-x}.$$
D'où $D(x) = \frac{e^{-x}}{1-x}$. Quand $x \to 1^-$, $D(x) \to +\infty$ ; si le rayon était strictement supérieur à $1$, $D$ serait bornée au voisinage de $1$. Le rayon est donc exactement $1$.

**3.** Le produit de Cauchy de $e^{-x} = \sum\frac{(-1)^k}{k!}x^k$ et de $\frac{1}{1-x} = \sum x^n$ donne $\frac{D_n}{n!} = \sum_{k=0}^n\frac{(-1)^k}{k!}$, par unicité des coefficients. Pour $n \geq 1$, la valeur absolue du reste d'une série alternée dont le terme général décroît strictement en valeur absolue est strictement inférieure à celle du premier terme négligé :
$$\Big|\frac{n!}{e} - D_n\Big| = n!\,\Big|\sum_{k=n+1}^{+\infty}\frac{(-1)^k}{k!}\Big| < \frac{n!}{(n+1)!} = \frac{1}{n+1} \leq \frac12.$$
L'entier $D_n$ est donc le plus proche de $\frac{n!}{e}$.

**4.** Pour $n \geq k$, il y a $\binom nkD_{n-k}$ permutations ayant exactement $k$ points fixes. La probabilité vaut $\frac{1}{n!}\binom nkD_{n-k} = \frac{1}{k!}\cdot\frac{D_{n-k}}{(n-k)!}$, qui tend vers $\frac{e^{-1}}{k!}$. On reconnaît la loi de **Poisson de paramètre $1$**.

**5.** Soit $\sigma \in S_{n+1}$ telle que $\sigma^2 = \mathrm{id}$. Si $\sigma(n+1) = n+1$, $\sigma$ induit une involution (ou l'identité) de $\{1, \dots, n\}$ : $I_n$ possibilités. Sinon, $\sigma(n+1) = j \leq n$ et $\sigma(j) = n+1$ : il y a $n$ choix pour $j$, puis $I_{n-1}$ choix sur les $n - 1$ éléments restants.

**6.** Comme $0 \leq I_n \leq n!$, le rayon est au moins $1$. Sur $]-1 ; 1[$, la relation de la question 5 (qui s'écrit $I_1 = I_0$ pour $n = 0$) donne
$$I'(x) = \sum_{n=0}^{+\infty}I_{n+1}\frac{x^n}{n!} = \sum_{n=0}^{+\infty}I_n\frac{x^n}{n!} + \sum_{n=1}^{+\infty}I_{n-1}\frac{x^n}{(n-1)!} = I(x) + xI(x).$$
Avec $I(0) = 1$, l'équation $y' = (1 + x)y$ a pour unique solution $I(x) = e^{x + x^2/2}$.

**7.** On a $e^xe^{x^2/2} = \sum_i\frac{x^i}{i!}\sum_k\frac{x^{2k}}{2^kk!}$, produit de deux séries entières de rayon infini. En identifiant le coefficient de $x^n$,
$$I_n = \sum_{0 \leq 2k \leq n}\frac{n!}{2^kk!(n-2k)!}.$$
Le rayon du produit est infini, et, par unicité, c'est celui de $\sum I_n\frac{x^n}{n!}$. Pour $n = 6$ : $1 + \frac{720}{2 \cdot 24} + \frac{720}{4 \cdot 2 \cdot 2} + \frac{720}{8 \cdot 6} = 1 + 15 + 45 + 15 =$ **76**.

**8.** Par récurrence. C'est vrai pour $n = 0$ et $n = 1$. Soit $n \geq 1$ ; on suppose l'inégalité vraie aux rangs $n - 1$ et $n$. Alors
$$I_{n+1} \geq \sqrt{n!} + n\sqrt{(n-1)!} = \sqrt{n!}\,\big(1 + \sqrt n\big) \geq \sqrt{n!}\,\sqrt{n+1} = \sqrt{(n+1)!},$$
car $(1 + \sqrt n)^2 = 1 + 2\sqrt n + n \geq n + 1$.`
    },
    {
      id: 'agreg-14-ds-03', title: 'Théorème de Bernstein et permutations alternantes', difficulty: 4, points: 10,
      statement: r`**Partie A : un théorème de Bernstein**
Soit $a > 0$ et $f : [0 ; a[ \to \mathbb{R}$ une fonction de classe $\mathcal{C}^\infty$ telle que $f^{(n)}(x) \geq 0$ pour tout $n \in \mathbb{N}$ et tout $x \in [0 ; a[$. On note $R_n(x) = f(x) - \displaystyle\sum_{k=0}^n\frac{f^{(k)}(0)}{k!}x^k$.
1. Montrer que $R_n(x) = \dfrac{x^{n+1}}{n!}\displaystyle\int_0^1(1 - u)^nf^{(n+1)}(xu)\,du$.
2. Montrer que, pour $0 < x < y < a$, $0 \leq R_n(x) \leq \Big(\dfrac xy\Big)^{n+1}f(y)$.
3. En déduire que $f(x) = \displaystyle\sum_{n=0}^{+\infty}\frac{f^{(n)}(0)}{n!}x^n$ pour tout $x \in [0 ; a[$.

**Partie B : permutations alternantes**
Pour $n \geq 2$, on dit qu'une suite de $n$ nombres distincts $(w_1, \dots, w_n)$ est **alternante** si $w_1 < w_2 > w_3 < \cdots$ ou si $w_1 > w_2 < w_3 > \cdots$ On note $E_n$ le nombre de permutations $(\sigma(1), \dots, \sigma(n))$ de $\{1, \dots, n\}$ du premier type, et $E_0 = E_1 = 1$.
4. Montrer qu'il y a autant de permutations de chaque type, puis que, pour $n \geq 1$, $2E_{n+1} = \displaystyle\sum_{k=0}^n\binom nkE_kE_{n-k}$. On pourra raisonner sur la position du plus grand élément.
5. Calculer $E_2, \dots, E_6$.
6. Soit $S(x) = \displaystyle\sum_{n \geq 0}E_n\frac{x^n}{n!}$. Montrer que son rayon $R$ est au moins $1$ et que $2S' = 1 + S^2$ sur $]-1 ; 1[$.
7. En déduire que $S(x) = \tan\Big(\dfrac x2 + \dfrac\pi4\Big) = \dfrac{1}{\cos x} + \tan x$ sur $]-1 ; 1[$.

**Partie C : rayon de convergence**
8. À l'aide de la partie A, montrer que $R \geq \dfrac\pi2$, puis que $R = \dfrac\pi2$.
9. En déduire que, pour $0 < \rho < \dfrac\pi2$, $E_n = O\Big(\dfrac{n!}{\rho^n}\Big)$, et que c'est faux pour $\rho > \dfrac\pi2$. Exprimer $\tan x$ comme somme d'une série entière dont les coefficients sont donnés par les nombres $E_n$.`,
      solution: r`**1.** La formule de Taylor avec reste intégral donne $R_n(x) = \int_0^x\frac{(x - t)^n}{n!}f^{(n+1)}(t)\,dt$. On pose $t = xu$.

**2.** L'intégrande est positif, donc $R_n(x) \geq 0$. La fonction $f^{(n+1)}$ est croissante, car $f^{(n+2)} \geq 0$. Pour $u \in [0 ; 1]$, $f^{(n+1)}(xu) \leq f^{(n+1)}(yu)$, donc
$$\frac{R_n(x)}{x^{n+1}} \leq \frac{1}{n!}\int_0^1(1-u)^nf^{(n+1)}(yu)\,du = \frac{R_n(y)}{y^{n+1}}.$$
Enfin $R_n(y) = f(y) - \sum_{k=0}^n\frac{f^{(k)}(0)}{k!}y^k \leq f(y)$, puisque les termes soustraits sont positifs.

**3.** Pour $x = 0$, c'est clair. Pour $0 < x < a$, on choisit $y$ tel que $x < y < a$. Comme $\frac xy < 1$, $\big(\frac xy\big)^{n+1}f(y) \to 0$, donc $R_n(x) \to 0$.

**4.** L'application $(w_1, \dots, w_n) \mapsto (n + 1 - w_1, \dots, n + 1 - w_n)$ échange les deux types : ils sont en même nombre. Pour $n \geq 1$, il y a donc $2E_{n+1}$ permutations alternantes de $\{1, \dots, n+1\}$.
Plaçons le plus grand élément $n + 1$ en position $k + 1$, avec $0 \leq k \leq n$. Il est suivi de $n - k$ éléments et précédé de $k$ éléments ; on choisit l'ensemble de ces derniers de $\binom nk$ façons. La suite complète est alternante si et seulement si les deux conditions suivantes sont réalisées :
• la suite de droite, lue de gauche à droite, est alternante et commence par une montée (si $n - k \geq 2$), puisque l'on vient de descendre depuis $n + 1$ ;
• la suite de gauche, lue de droite à gauche, est alternante et commence par une montée (si $k \geq 2$), pour la même raison.
Seul l'ordre relatif des éléments compte : il y a $E_{n-k}$ suites possibles à droite et $E_k$ à gauche, y compris pour les longueurs $0$ et $1$. En sommant sur $k$, on obtient la relation.

**5.** $2E_2 = 2E_0E_1 = 2$, donc $E_2 = 1$. $2E_3 = 2E_0E_2 + 2E_1^2 = 4$, donc $E_3 = 2$. $2E_4 = 2E_0E_3 + 6E_1E_2 = 10$, donc $E_4 = 5$. $2E_5 = 2E_0E_4 + 8E_1E_3 + 6E_2^2 = 32$, donc $E_5 = 16$. $2E_6 = 2(E_0E_5 + 5E_1E_4 + 10E_2E_3) = 2(16 + 25 + 20)$, donc $E_6 = 61$.

**6.** On a $0 \leq E_n \leq n!$, donc $R \geq 1$. Sur $]-1 ; 1[$, $S(x)^2 = \sum_{n \geq 0}\Big(\sum_{k=0}^n\binom nkE_kE_{n-k}\Big)\frac{x^n}{n!}$ (produit de Cauchy). Le terme constant vaut $1$ et, pour $n \geq 1$, le coefficient de $\frac{x^n}{n!}$ est $2E_{n+1}$. Par ailleurs $2S'(x) = \sum_{n \geq 0}2E_{n+1}\frac{x^n}{n!}$ a pour terme constant $2E_1 = 2$. Donc $2S' = 2 + (S^2 - 1) = 1 + S^2$.

**7.** La fonction $\arctan \circ S$ a pour dérivée $\frac{S'}{1 + S^2} = \frac12$, et $S(0) = 1$. Donc $\arctan S(x) = \frac x2 + \frac\pi4$ et $S(x) = \tan\big(\frac x2 + \frac\pi4\big)$ sur $]-1 ; 1[$. Avec $\theta = \frac x2 + \frac\pi4$, $\sin 2\theta = \cos x$ et $\cos 2\theta = -\sin x$, donc $\tan\theta = \frac{1 - \cos 2\theta}{\sin 2\theta} = \frac{1 + \sin x}{\cos x}$.

**8.** Posons $f(x) = \tan\big(\frac x2 + \frac\pi4\big)$ sur $[0 ; \frac\pi2[$ : elle est de classe $\mathcal{C}^\infty$ et vérifie $2f' = 1 + f^2$. Montrons par récurrence que $f^{(n)} \geq 0$ pour tout $n$. On a $f \geq 1$ et $f' = \frac{1 + f^2}{2} \geq 0$. Si $f, \dots, f^{(n)}$ sont positives, avec $n \geq 1$, la formule de Leibniz donne $2f^{(n+1)} = (f^2)^{(n)} = \sum_{k=0}^n\binom nkf^{(k)}f^{(n-k)} \geq 0$.
D'après la partie A, la série de Taylor de $f$ en $0$ converge vers $f$ sur $[0 ; \frac\pi2[$. Or $f$ et $S$ coïncident sur $[0 ; 1[$, donc elles ont les mêmes dérivées à droite en $0$ : cette série de Taylor est $\sum E_n\frac{x^n}{n!}$. Elle converge sur $[0 ; \frac\pi2[$, donc $R \geq \frac\pi2$, et $S = f$ sur $[0 ; \frac\pi2[$. Si $R$ était strictement supérieur à $\frac\pi2$, $S$ serait bornée au voisinage de $\frac\pi2$, alors que $f(x) \to +\infty$ quand $x \to \frac\pi2^-$. Donc $R = \frac\pi2$.

**9.** Par définition du rayon, la suite $\Big(\frac{E_n}{n!}\rho^n\Big)$ est bornée si $\rho < \frac\pi2$ et ne l'est pas si $\rho > \frac\pi2$. C'est exactement l'énoncé.
Sur $]-\frac\pi2 ; \frac\pi2[$, les fonctions $S$ et $x \mapsto \frac{1}{\cos x} + \tan x$ sont égales : elles sont solutions du même problème de Cauchy $2y' = 1 + y^2$, $y(0) = 1$ (pour $S$, le calcul de la question 6 vaut sur tout l'intervalle $]-R ; R[$). La fonction $\tan$ est la partie impaire de cette somme : pour $|x| < \frac\pi2$,
$$\tan x = \sum_{p=0}^{+\infty}E_{2p+1}\frac{x^{2p+1}}{(2p+1)!} = x + \frac{2x^3}{3!} + \frac{16x^5}{5!} + \cdots \qquad \blacksquare$$`
    }
  ];

  (window.MATHS_COURSES = window.MATHS_COURSES || {})[id] = COURSE;
  // ----- Explication de chaque choix faux, dans l'ordre des options (la première est la bonne) -----
  const POURQUOI = {
    2: [
      r`La limite uniforme est exacte, mais calculez $f_n'(0)$ : que devient-il quand $n \to +\infty$ ?`,
      r`Le maximum de $|f_n|$ est atteint en $\frac{1}{\sqrt n}$ : calculez-le. Tend-il vers $0$ ?`,
      r`À $x \neq 0$ fixé, le dénominateur $1 + nx^2$ tend vers $+\infty$ : que devient $f_n(x)$ ?`
    ],
    6: [
      r`Sur $[0 ; +\infty[$, le maximum de $\frac{1}{n + x}$ vaut $\frac1n$ : la série de ces maximums converge-t-elle ?`,
      r`À $x$ fixé, la série est alternée : majorez son reste par la valeur absolue du premier terme négligé. Peut-on se débarrasser de $x$ dans cette majoration ?`,
      r`Majorez le reste par $\frac{1}{n + 1 + x}$ : cette quantité devient-elle grande quand $x$ augmente ? A-t-on besoin de se limiter à un segment ?`
    ],
    9: [
      r`Cette condition est trop faible : $a_n = \frac{\cos\sqrt n}{\sqrt n}$ est un contre-exemple. Le théorème de Tauber demande $na_n \to 0$.`,
      r`Essayez $a_n = (-1)^n$ : $f(x) = \frac{1}{1 + x}$ a une limite finie en $1$, mais que dire de $\sum a_n$ ?`,
      r`Essayez $f(x) = \frac{1}{1 + x^2}$, qui est bornée sur $]-1 ; 1[$ : la série $\sum a_n$ converge-t-elle ?`
    ]
  };
  EXERCISES.forEach((e) => {
    const m = POURQUOI[+e.id.slice(id.length + 1)];
    if (m) e.explanations = ['', ...m];
  });

  (window.MATHS_EXERCISES = window.MATHS_EXERCISES || {})[id] = EXERCISES;
  (window.MATHS_DS_BANK = window.MATHS_DS_BANK || {})[id] = DS;
})();
