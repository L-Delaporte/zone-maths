/**
 * Cours veto-04 : fonctions d'une variable réelle. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-04'] = {
    title: 'VB-04 : Fonctions : limites, continuité, dérivation et développements limités',
    domain: 'Analyse',
    intro: r`La concentration d'un antibiotique dans le sang monte, atteint un maximum, puis redescend. À quel moment est-elle maximale ? Quand repasse-t-elle sous le seuil efficace ? Ces questions sont celles d'une étude de fonction.

**La question du chapitre :** comment décrire une fonction loin (limites), de près (dérivée, développement limité) et globalement (variations, bijection) ?

Ces outils reviennent partout ensuite : intégrales, équations différentielles, lois à densité.`,
    prerequis: [{ id: 'veto-03', pour: 'les limites, les croissances comparées et les équivalents de suites' }, { id: 'veto-02', pour: 'la trigonométrie' }],
    objectives: [
      'Utiliser les fonctions usuelles, leur parité, les puissances et le logarithme décimal.',
      'Lever une forme indéterminée par factorisation, croissances comparées ou équivalents.',
      'Utiliser le théorème des valeurs intermédiaires, le théorème de la bijection et la dichotomie.',
      'Dériver, étudier les variations et utiliser la fonction arctangente.',
      'Appliquer le théorème de Rolle et l\'égalité des accroissements finis, et rétablir une majoration.',
      'Calculer un développement limité et l\'utiliser pour une limite ou une étude locale.'
    ],
    keyPoints: [
      {
        title: '1. Les fonctions usuelles et leurs symétries',
        content: r`:::definition Fonction paire, fonction impaire
Soit $f$ définie sur une partie $D$ de $\mathbb{R}$ symétrique par rapport à $0$ (si $x \in D$, alors $-x \in D$).

• $f$ est **paire** si $f(-x) = f(x)$ pour tout $x \in D$. Sa courbe est symétrique par rapport à l'axe des ordonnées.
• $f$ est **impaire** si $f(-x) = -f(x)$ pour tout $x \in D$. Sa courbe est symétrique par rapport à l'origine.
:::

:::exemple
$x \mapsto x^2$, $\cos$ et $x \mapsto |x|$ sont paires. $x \mapsto x^3$, $\sin$ et $x \mapsto \dfrac{1}{x}$ sont impaires. L'exponentielle n'est ni paire ni impaire.
:::

Pour une fonction paire ou impaire, on fait l'étude sur les $x \ge 0$ et on complète la courbe par symétrie.

:::definition Puissance réelle
Pour $a > 0$ et $b$ réel, $a^b = e^{b\ln a}$.
:::

Les règles habituelles restent vraies : $a^{b+c} = a^ba^c$ et $(a^b)^c = a^{bc}$. Ainsi $x^\alpha$ est défini pour $x > 0$ même si $\alpha$ n'est pas entier.

:::attention
Pour dériver ou chercher la limite de $x^x$ ou de $\left(1 + \dfrac{1}{x}\right)^x$, écris d'abord $e^{\dots\ln\dots}$. Les formules sur $x^n$ ne s'appliquent pas quand l'exposant varie.
:::

:::definition Logarithme décimal
Pour $x > 0$, $\log x = \dfrac{\ln x}{\ln 10}$. Donc $\log(xy) = \log x + \log y$, $\log 10^n = n$, et $\log x = k \iff x = 10^k$.
:::

:::exemple Le pH
Le pH d'une solution vaut $-\log c$, où $c$ est la concentration en ions oxonium en mol/L. Diviser $c$ par $100$ ajoute $2$ au pH, car $-\log\dfrac{c}{100} = -\log c + 2$.
:::`
      },
      {
        title: '2. Calculer une limite quand la réponse ne se voit pas',
        content: r`Quatre formes sont **indéterminées** : $\infty - \infty$, $0 \times \infty$, $\dfrac{\infty}{\infty}$, $\dfrac{0}{0}$. On ne peut rien dire sans transformer l'expression.

:::theoreme Croissances comparées
Pour tous réels $\alpha > 0$ et $\beta > 0$ :
$$\lim_{x \to +\infty}\frac{(\ln x)^\alpha}{x^\beta} = 0 \qquad \lim_{x \to +\infty}\frac{x^\alpha}{e^{\beta x}} = 0$$
$$\lim_{x \to 0^+} x^\beta|\ln x|^\alpha = 0 \qquad \lim_{x \to -\infty}|x|^\alpha e^x = 0$$
:::

L'exponentielle l'emporte sur les puissances, qui l'emportent sur le logarithme.

:::propriete Trois limites en 0
$$\frac{e^x - 1}{x} \to 1 \qquad \frac{\ln(1+x)}{x} \to 1 \qquad \frac{\sin x}{x} \to 1$$
:::

:::demonstration
Ce sont des taux d'accroissement en $0$ : les limites sont les nombres dérivés de $e^x$, $\ln(1+x)$ et $\sin x$ en $0$, tous égaux à $1$.
:::

:::definition Fonctions équivalentes
Soit $g$ une fonction qui ne s'annule pas près de $a$ (sauf peut-être en $a$). On note $f \underset{a}{\sim} g$ si $\dfrac{f(x)}{g(x)} \to 1$ quand $x \to a$.
:::

On peut multiplier, diviser et élever à une puissance constante des équivalents. On ne peut pas les additionner, ni en prendre l'exponentielle.

:::exemple
En $0$ : $\dfrac{\sin(3x)}{e^{2x} - 1} \sim \dfrac{3x}{2x} = \dfrac{3}{2}$. La limite est $\dfrac{3}{2}$.
:::

:::contre-exemple Deux opérations interdites
• En $0$ : $x + x^2 \sim x$ et $-x \sim -x$. La somme des membres de gauche vaut $x^2$, celle des membres de droite vaut $0$.
• En $+\infty$ : $x^2 + x \sim x^2$, mais $\dfrac{e^{x^2 + x}}{e^{x^2}} = e^x$ ne tend pas vers $1$.
:::`
      },
      {
        title: '3. Continuité : prolonger, trouver une solution, inverser',
        content: r`:::definition
$f$ est continue en $a$ si $f(x) \to f(a)$ quand $x \to a$. Elle est continue sur un intervalle si elle l'est en chaque point : sa courbe se trace sans lever le crayon.
:::

:::propriete Prolongement par continuité
Si $f$ n'est pas définie en $a$ mais a une limite **finie** $\ell$ en $a$, on obtient une fonction continue en $a$ en posant $f(a) = \ell$.
:::

:::exemple
$f(x) = \dfrac{\sin x}{x}$ n'est pas définie en $0$. Comme sa limite vaut $1$, on la prolonge par $f(0) = 1$. En revanche, $\dfrac{1}{x}$ n'a pas de limite finie en $0$ : elle ne se prolonge pas.
:::

:::theoreme Valeurs intermédiaires
Si $f$ est continue sur un intervalle $I$ et si $a, b \in I$, tout réel compris entre $f(a)$ et $f(b)$ a **au moins un** antécédent entre $a$ et $b$.
:::

:::theoreme Fonction continue sur un segment
Une fonction continue sur $[a ; b]$ est bornée et atteint son maximum et son minimum.
:::

:::contre-exemple Sans continuité sur un intervalle
$x \mapsto \dfrac{1}{x}$ prend les valeurs $-1$ et $1$, sans jamais valoir $0$. L'ensemble $\mathbb{R}^*$ n'est pas un intervalle.
:::

:::theoreme de la bijection
Si $f$ est continue et **strictement monotone** sur un intervalle $I$, elle réalise une bijection de $I$ sur l'intervalle $J = f(I)$. Sa réciproque $f^{-1}$ est continue sur $J$ et varie dans le même sens que $f$.
:::

Le premier théorème donne l'existence ; la stricte monotonie ajoute l'unicité.

**Approcher la solution : la dichotomie.** Si $f$ est continue sur $[a ; b]$ et $f(a)f(b) \le 0$, on coupe l'intervalle en deux et on garde une moitié où le signe change.` + py(`def dichotomie(f, a, b, eps):
    while b - a > eps:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return a, b`) + r`Après $n$ tours, la longueur est $\dfrac{b - a}{2^n}$. Les deux valeurs renvoyées encadrent une solution avec un écart d'au plus $\varepsilon$ (la variable eps).

:::question En partant d'un intervalle de longueur 1, combien de tours pour une précision de 0,001 ?
Il faut $2^n \ge 1\,000$. Comme $2^9 = 512$ et $2^{10} = 1\,024$, dix tours suffisent.
:::`
      },
      {
        title: '4. Dériver pour connaître les variations',
        content: r`:::definition Nombre dérivé
$f$ est dérivable en $a$ si $\dfrac{f(a+h) - f(a)}{h}$ a une limite finie quand $h \to 0$. Cette limite se note $f'(a)$. La tangente a pour équation $y = f(a) + f'(a)(x - a)$.
:::

:::propriete Règles de calcul
$$(uv)' = u'v + uv' \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$
$$(g \circ f)' = f' \times (g' \circ f)$$
:::

| Fonction | Dérivée | Sur |
| --- | --- | --- |
| $x^n$, $n \in \mathbb{Z}$ | $nx^{n-1}$ | $\mathbb{R}$ ou $\mathbb{R}^*$ |
| $x^\alpha$, $\alpha$ réel | $\alpha x^{\alpha - 1}$ | $]0 ; +\infty[$ |
| $\sqrt x$ | $\dfrac{1}{2\sqrt x}$ | $]0 ; +\infty[$ |
| $e^x$ | $e^x$ | $\mathbb{R}$ |
| $a^x$, $a > 0$ | $a^x\ln a$ | $\mathbb{R}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $]0 ; +\infty[$ |
| $\cos x$ | $-\sin x$ | $\mathbb{R}$ |
| $\sin x$ | $\cos x$ | $\mathbb{R}$ |
| $\tan x$ | $1 + \tan^2 x = \dfrac{1}{\cos^2 x}$ | où $\cos x \neq 0$ |

:::theoreme Dérivée et variations
Soit $f$ dérivable sur un **intervalle** $I$.
• $f$ est croissante sur $I$ si et seulement si $f' \ge 0$ sur $I$.
• Si $f' > 0$ sauf peut-être en un nombre fini de points, $f$ est strictement croissante.
• $f$ est constante sur $I$ si et seulement si $f' = 0$ sur $I$.
:::

:::propriete Extremum
Si $f$ a un maximum ou un minimum local en un point **intérieur** à $I$, alors $f'$ s'annule en ce point. Réciproquement, si $f'$ s'annule **en changeant de signe**, il y a un extremum.
:::

:::exemple Concentration maximale
Après une injection, on modélise la concentration (en mg/L) par $C(t) = te^{-t}$, $t$ en heures. $C'(t) = (1 - t)e^{-t}$ est positive avant $t = 1$ et négative après. Le maximum est $C(1) = e^{-1} \approx 0{,}37$ mg/L, une heure après l'injection.
:::

:::contre-exemple
$f(x) = x^3$ vérifie $f'(0) = 0$, sans extremum en $0$ : la dérivée ne change pas de signe.
:::

:::remarque
Si $f$ est dérivable en $a$, elle est continue en $a$. La réciproque est fausse : $x \mapsto |x|$ est continue en $0$, mais ses dérivées à gauche et à droite valent $-1$ et $1$.
:::`
      },
      {
        title: '5. Dériver une réciproque : la fonction arctangente',
        content: r`:::theoreme Dérivée d'une réciproque
Soit $f$ continue et bijective de l'intervalle $I$ sur l'intervalle $J$, dérivable en $x_0 \in I$ avec $f'(x_0) \neq 0$. Alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et
$$(f^{-1})'(y_0) = \frac{1}{f'(x_0)}$$
:::

:::idee
Les courbes de $f$ et de $f^{-1}$ sont symétriques par rapport à la droite $y = x$. Une pente $2$ devient donc une pente $\dfrac{1}{2}$. Une tangente horizontale deviendrait verticale : c'est pourquoi $f'(x_0) \neq 0$ est nécessaire.
:::

Sur $\left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$, la tangente est continue et strictement croissante. Elle réalise une bijection de cet intervalle sur $\mathbb{R}$.

:::definition Fonction arctangente
$\arctan : \mathbb{R} \to \left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$ est la réciproque de cette restriction de la tangente. Donc $y = \arctan x$ signifie $\tan y = x$ **et** $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 432 218" width="432" height="218" style="width:100%; max-width:432px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction arctangente : croissante, impaire, comprise entre les droites horizontales d'ordonnées moins pi sur deux et pi sur deux, avec pour tangente à l'origine la droite y égale x." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v04-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="16" y1="109" x2="416" y2="109" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v04-g)"/><line x1="216" y1="204" x2="216" y2="14" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v04-g)"/><text x="414" y="127" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="middle">x</text><text x="204" y="24" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-muted, #64748b)" text-anchor="middle">y</text><line x1="16" y1="34.4" x2="416" y2="34.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="16" y1="183.6" x2="416" y2="183.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="159.3" y1="189.8" x2="272.7" y2="28.3" stroke="var(--fig-vert, #047857)" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="16,175.8 19.3,175.6 22.7,175.5 26,175.4 29.3,175.2 32.7,175.1 36,174.9 39.3,174.8 42.7,174.6 46,174.4 49.3,174.2 52.7,174.1 56,173.9 59.3,173.7 62.7,173.4 66,173.2 69.3,173 72.7,172.8 76,172.5 79.3,172.2 82.7,172 86,171.7 89.3,171.4 92.7,171.1 96,170.7 99.3,170.4 102.7,170 106,169.6 109.3,169.2 112.7,168.8 116,168.3 119.3,167.8 122.7,167.3 126,166.8 129.3,166.2 132.7,165.5 136,164.9 139.3,164.1 142.7,163.3 146,162.5 149.3,161.6 152.7,160.6 156,159.5 159.3,158.4 162.7,157.1 166,155.7 169.3,154.2 172.7,152.5 176,150.6 179.3,148.6 182.7,146.3 186,143.8 189.3,141.1 192.7,138 196,134.7 199.3,131 202.7,127.1 206,122.8 209.3,118.4 212.7,113.7 216,109 219.3,104.3 222.7,99.6 226,95.2 229.3,90.9 232.7,87 236,83.3 239.3,80 242.7,76.9 246,74.2 249.3,71.7 252.7,69.4 256,67.4 259.3,65.5 262.7,63.8 266,62.3 269.3,60.9 272.7,59.6 276,58.5 279.3,57.4 282.7,56.4 286,55.5 289.3,54.7 292.7,53.9 296,53.1 299.3,52.5 302.7,51.8 306,51.2 309.3,50.7 312.7,50.2 316,49.7 319.3,49.2 322.7,48.8 326,48.4 329.3,48 332.7,47.6 336,47.3 339.3,46.9 342.7,46.6 346,46.3 349.3,46 352.7,45.8 356,45.5 359.3,45.2 362.7,45 366,44.8 369.3,44.6 372.7,44.3 376,44.1 379.3,43.9 382.7,43.8 386,43.6 389.3,43.4 392.7,43.2 396,43.1 399.3,42.9 402.7,42.8 406,42.6 409.3,42.5 412.7,42.4 416,42.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><text x="192.7" y="52.4" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">π/2</text><text x="242.7" y="175.6" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">-π/2</text><text x="356" y="63.9" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">y = arctan x</text><text x="297.7" y="25.9" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">y = x</text></svg>

:::propriete
$\arctan$ est impaire, strictement croissante, dérivable sur $\mathbb{R}$, et
$$\arctan' x = \frac{1}{1 + x^2}$$
$$\lim_{x \to +\infty}\arctan x = \frac{\pi}{2} \qquad \lim_{x \to -\infty}\arctan x = -\frac{\pi}{2}$$
:::

:::demonstration de la dérivée
1. $\tan'(y) = 1 + \tan^2 y$ n'est jamais nulle : le théorème s'applique partout.
2. Avec $y = \arctan x$ : $\arctan'(x) = \dfrac{1}{1 + \tan^2 y} = \dfrac{1}{1 + x^2}$.
:::

:::exemple
$\arctan 1 = \dfrac{\pi}{4}$, $\arctan\sqrt 3 = \dfrac{\pi}{3}$, et la dérivée de $\arctan(2x)$ est $\dfrac{2}{1 + 4x^2}$.
:::

:::question Pourquoi arctan(tan(3π/4)) ne vaut-il pas 3π/4 ?
$\tan\dfrac{3\pi}{4} = -1$ et $\arctan(-1) = -\dfrac{\pi}{4}$. L'arctangente renvoie toujours l'angle situé entre $-\dfrac{\pi}{2}$ et $\dfrac{\pi}{2}$.
:::`
      },
      {
        title: '6. De la pente d\'une corde à une majoration : Rolle et accroissements finis',
        content: r`:::theoreme de Rolle
Soit $f$ continue sur $[a ; b]$ et dérivable sur $]a ; b[$, avec $a < b$. Si $f(a) = f(b)$, il existe $c \in \,]a ; b[$ tel que $f'(c) = 0$.
:::

:::theoreme Égalité des accroissements finis
Soit $f$ continue sur $[a ; b]$ et dérivable sur $]a ; b[$. Il existe $c \in \,]a ; b[$ tel que
$$f(b) - f(a) = f'(c)(b - a)$$
:::

<svg class="geo-svg-figure" viewBox="0 0 410 240" width="410" height="240" style="width:100%; max-width:410px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d'une fonction f entre a et b. La corde joint les points d'abscisses a et b. En un point d'abscisse c comprise entre a et b, la tangente est parallèle à la corde." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v04b-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="24" y1="212" x2="394" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v04b-g)"/><line x1="24" y1="212" x2="24" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v04b-g)"/><polyline points="27.7,166.7 32.1,156.7 36.5,149.5 40.9,143.6 45.3,138.6 49.7,134.1 54.1,130.1 58.5,126.5 62.9,123.1 67.2,120 71.6,117.1 76,114.4 80.4,111.8 84.8,109.4 89.2,107 93.6,104.8 98,102.7 102.4,100.7 106.8,98.7 111.2,96.9 115.6,95.1 120,93.3 124.4,91.7 128.8,90 133.2,88.5 137.5,87 141.9,85.5 146.3,84.1 150.7,82.7 155.1,81.4 159.5,80.1 163.9,78.8 168.3,77.6 172.7,76.4 177.1,75.2 181.5,74.1 185.9,73 190.3,71.9 194.7,70.9 199.1,69.9 203.5,68.9 207.8,67.9 212.2,67 216.6,66 221,65.1 225.4,64.2 229.8,63.4 234.2,62.5 238.6,61.7 243,60.9 247.4,60.1 251.8,59.3 256.2,58.6 260.6,57.8 265,57.1 269.4,56.4 273.8,55.7 278.1,55 282.5,54.4 286.9,53.7 291.3,53.1 295.7,52.4 300.1,51.8 304.5,51.2 308.9,50.6 313.3,50.1 317.7,49.5 322.1,48.9 326.5,48.4 330.9,47.9 335.3,47.4 339.7,46.8 344.1,46.3 348.4,45.9 352.8,45.4 357.2,44.9 361.6,44.4 366,44 370.4,43.6 374.8,43.1 379.2,42.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="61" y1="124.5" x2="320" y2="49.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><line x1="48.6" y1="112.3" x2="285.4" y2="43.5" stroke="var(--fig-vert, #047857)" stroke-width="2"/><line x1="61" y1="124.5" x2="61" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="61" cy="124.5" r="4.2" fill="var(--fig-rouge, #dc2626)"/><text x="61" y="232" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">a</text><line x1="320" y1="49.2" x2="320" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="320" cy="49.2" r="4.2" fill="var(--fig-rouge, #dc2626)"/><text x="320" y="232" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">b</text><line x1="159.6" y1="80.1" x2="159.6" y2="212" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><circle cx="159.6" cy="80.1" r="4.2" fill="var(--fig-vert, #047857)"/><text x="159.6" y="232" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">c</text><text x="238.6" y="93.4" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">corde</text><text x="196.6" y="47.3" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-vert, #047857)" text-anchor="middle">tangente</text></svg>

:::idee
Une voiture a roulé à $80$ km/h de moyenne. À un instant au moins, son compteur a affiché exactement $80$. En image : une tangente est parallèle à la corde.
:::

:::demonstration de l'égalité, à partir de Rolle
1. On retire la corde : $g(x) = f(x) - f(a) - \dfrac{f(b) - f(a)}{b - a}(x - a)$.
2. $g$ est continue sur $[a ; b]$, dérivable sur $]a ; b[$, et $g(a) = g(b) = 0$.
3. D'après Rolle, il existe $c$ avec $g'(c) = 0$, c'est-à-dire $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::

:::contre-exemple Il faut une fonction dérivable
$f(x) = |x|$ sur $[-1 ; 1]$ vérifie $f(-1) = f(1)$, mais sa dérivée vaut $-1$ ou $1$, jamais $0$. Elle n'est pas dérivable en $0$.
:::

:::attention L'inégalité se redémontre à chaque fois
L'**inégalité** des accroissements finis n'est pas au programme. Si $|f'| \le M$ sur $I$, on écrit l'égalité entre $x$ et $y$ : il existe $c$ entre eux tel que
$$|f(x) - f(y)| = |f'(c)|\,|x - y| \le M|x - y|$$
:::

:::exemple
$|\sin x - \sin y| \le |x - y|$ pour tous réels $x$ et $y$, car $|\cos c| \le 1$.
:::`
      },
      {
        title: '7. Les développements limités : remplacer une fonction par un polynôme',
        content: r`Près de $0$, $e^x$ ressemble à $1 + x$, et encore mieux à $1 + x + \dfrac{x^2}{2}$.

:::definition
La notation $o(x^n)$ désigne une fonction négligeable devant $x^n$ : son quotient par $x^n$ tend vers $0$ quand $x \to 0$.

$f$ a un **développement limité** (DL) d'ordre $n$ en $0$ si
$$f(x) = a_0 + a_1x + \dots + a_nx^n + o(x^n)$$
Les coefficients sont alors uniques.
:::

:::theoreme de Taylor-Young (admis)
Si $f$ est de classe $C^n$ près de $a$, alors
$$f(a + h) = \sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k + o(h^n)$$
:::

:::propriete Développements usuels en 0
$$e^x = 1 + x + \frac{x^2}{2} + \dots + \frac{x^n}{n!} + o(x^n)$$
$$\frac{1}{1-x} = 1 + x + x^2 + \dots + x^n + o(x^n)$$
$$\frac{1}{1+x} = 1 - x + x^2 - x^3 + o(x^3)$$
$$\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$$
$$(1+x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha-1)}{2}x^2 + o(x^2)$$
$$\sin x = x - \frac{x^3}{6} + o(x^3)$$
$$\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)$$
:::

**Opérations.** On additionne et on multiplie les DL comme des polynômes, en ne gardant que les puissances jusqu'à l'ordre voulu. On peut aussi **primitiver** un DL, sans oublier la valeur en $0$.

:::exemple Le DL de l'arctangente par primitivation
$\arctan' x = \dfrac{1}{1 + x^2} = 1 - x^2 + o(x^2)$ et $\arctan 0 = 0$, donc $\arctan x = x - \dfrac{x^3}{3} + o(x^3)$.
:::

:::exemple Un DL en un autre point
Pour $\ln$ près de $2$, on pose $x = 2 + h$ : $\ln(2 + h) = \ln 2 + \ln\left(1 + \dfrac{h}{2}\right) = \ln 2 + \dfrac{h}{2} - \dfrac{h^2}{8} + o(h^2)$.
:::

:::attention
Garder un terme en $x^3$ quand le reste est $o(x^2)$ n'a pas de sens : ce terme est déjà dans le reste. Tronque tout au même ordre.
:::`
      },
      {
        title: '8. À quoi sert un développement limité ?',
        content: r`**Trouver une limite ou un équivalent.** Le premier terme non nul du DL est un équivalent.

:::exemple
$1 - \cos x = \dfrac{x^2}{2} + o(x^2)$, donc $1 - \cos x \sim \dfrac{x^2}{2}$ et $\dfrac{1 - \cos x}{x^2} \to \dfrac{1}{2}$.
:::

**Prolonger et dériver.** Si $f(x) = a_0 + a_1x + o(x)$ près de $0$, alors $f$ se prolonge par $f(0) = a_0$, et le prolongement est dérivable en $0$ avec $f'(0) = a_1$.

:::exemple
$\dfrac{e^x - 1}{x} = 1 + \dfrac{x}{2} + o(x)$. Cette fonction se prolonge en $0$ par la valeur $1$, et sa dérivée en $0$ vaut $\dfrac{1}{2}$.
:::

**Placer la courbe par rapport à sa tangente.**

:::propriete
Soit $f(a + h) = c_0 + c_1h + c_kh^k + o(h^k)$, avec $k \ge 2$ et $c_k \neq 0$. La tangente en $a$ est $y = c_0 + c_1(x - a)$. Près de $a$, l'écart entre la courbe et la tangente a le signe de $c_kh^k$ :
• $c_kh^k > 0$ : la courbe est au-dessus ;
• $c_kh^k < 0$ : elle est au-dessous.
:::

Si $k$ est impair, le signe change en $a$ : la courbe traverse sa tangente. C'est le cas de $\sin x$ en $0$.

**Trouver une asymptote oblique.** On pose $h = \dfrac{1}{x}$ pour se ramener en $0$.

:::exemple
Pour $f(x) = xe^{1/x}$ et $x > 0$ :
$$f(x) = \frac{e^h}{h} = \frac{1 + h + o(h)}{h} = x + 1 + o(1)$$
La droite $y = x + 1$ est asymptote à la courbe en $+\infty$.
:::

:::question Que vaut la limite de (sin x − x)/x³ en 0 ?
$\sin x - x = -\dfrac{x^3}{6} + o(x^3)$ : la limite est $-\dfrac{1}{6}$. Avec l'équivalent $\sin x \sim x$ seul, on ne pourrait rien conclure.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : lever une indétermination par le terme dominant',
        example: r`Calculer $\lim_{x \to +\infty}\dfrac{e^x - x^3}{e^x + x\ln x}$.`,
        steps: [
          r`**Repérer le terme dominant.** $e^x$ l'emporte sur $x^3$ et sur $x\ln x$.`,
          r`**Factoriser en haut et en bas.** $\dfrac{e^x - x^3}{e^x + x\ln x} = \dfrac{1 - x^3e^{-x}}{1 + x\ln x\,e^{-x}}$.`,
          r`**Conclure.** $x^3e^{-x} \to 0$ et, pour $x \ge 1$, $0 \le x\ln x\,e^{-x} \le x^2e^{-x} \to 0$. La limite vaut $1$.`
        ]
      },
      {
        title: 'Méthode : montrer qu\'une équation a une unique solution',
        example: r`Montrer que $x^3 + x - 1 = 0$ a une unique solution réelle $\alpha$, et que $0 < \alpha < 1$.`,
        steps: [
          r`**Variations.** $f(x) = x^3 + x - 1$ est dérivable et $f'(x) = 3x^2 + 1 > 0$. Elle est continue et strictement croissante sur $\mathbb{R}$.`,
          r`**Bijection.** $f \to -\infty$ en $-\infty$ et $f \to +\infty$ en $+\infty$ : $f$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, donc $0$ a un unique antécédent $\alpha$.`,
          r`**Localiser.** $f(0) = -1 < 0 < 1 = f(1)$ et $f$ est strictement croissante, donc $0 < \alpha < 1$.`
        ]
      },
      {
        title: 'Méthode : rétablir une majoration avec l\'égalité des accroissements finis',
        example: r`Montrer que $|\ln x - \ln y| \le |x - y|$ pour tous réels $x \ge 1$ et $y \ge 1$.`,
        steps: [
          r`**Hypothèses.** Si $x = y$, l'inégalité est évidente. Sinon, $\ln$ est continue sur le segment d'extrémités $x$ et $y$, et dérivable à l'intérieur.`,
          r`**Égalité.** Il existe $c$ strictement compris entre $x$ et $y$ tel que $\ln x - \ln y = \dfrac{x - y}{c}$. Comme $x \ge 1$ et $y \ge 1$, on a $c \ge 1$.`,
          r`**Majorer.** $0 < \dfrac{1}{c} \le 1$, donc $|\ln x - \ln y| = \dfrac{|x - y|}{c} \le |x - y|$.`
        ]
      },
      {
        title: 'Méthode : calculer une limite avec un développement limité',
        example: r`Calculer $\lim_{x \to 0}\dfrac{e^x - 1 - x}{x^2}$ et $\lim_{x \to 0}\dfrac{\ln(1+x) - x}{x^2}$.`,
        steps: [
          r`**Choisir l'ordre.** Le dénominateur est $x^2$ : on développe les numérateurs à l'ordre $2$.`,
          r`**Développer.** $e^x - 1 - x = \frac{x^2}{2} + o(x^2)$ et $\ln(1+x) - x = -\frac{x^2}{2} + o(x^2)$.`,
          r`**Conclure.** En divisant par $x^2$, les limites valent $\frac{1}{2}$ et $-\frac{1}{2}$.`
        ]
      },
      {
        title: 'Méthode : trouver la tangente et la position de la courbe',
        example: r`Étudier près de $0$ la fonction $f(x) = e^x\ln(1+x)$.`,
        steps: [
          r`**Écrire les DL utiles.** $\ln(1+x) = x - \frac{x^2}{2} + o(x^2)$. Il commence par $x$, donc l'ordre $1$ suffit pour $e^x = 1 + x + o(x)$.`,
          r`**Multiplier en tronquant.** $f(x) = (1 + x)\left(x - \frac{x^2}{2}\right) + o(x^2) = x + \frac{x^2}{2} + o(x^2)$.`,
          r`**Interpréter.** La tangente en $0$ est $y = x$. L'écart $f(x) - x \sim \frac{x^2}{2}$ est positif : la courbe est au-dessus de sa tangente près de $0$.`
        ]
      }
    ],
    traps: [
      r`On n'additionne pas des équivalents, et on n'en prend pas l'exponentielle. Dans le doute, passe aux DL.`,
      r`Le théorème des valeurs intermédiaires donne **au moins** une solution. Pour l'unicité, il faut la stricte monotonie.`,
      r`$f' \ge 0$ donne $f$ croissante seulement sur un **intervalle** : $x \mapsto -\dfrac{1}{x}$ a une dérivée positive sur $\mathbb{R}^*$, sans y être croissante.`,
      r`$f'(a) = 0$ ne suffit pas pour un extremum : il faut un changement de signe.`,
      r`$\arctan$ n'est pas $\dfrac{1}{\tan}$ : c'est la fonction réciproque.`,
      r`Dans un produit de DL, tronque tous les termes au même ordre.`,
      r`$(x^x)' \neq x \cdot x^{x-1}$. Écris $x^x = e^{x\ln x}$, de dérivée $(\ln x + 1)x^x$.`
    ],
    recap: [
      r`Exponentielle, puis puissances, puis logarithme : c'est l'ordre des croissances comparées.`,
      r`Équivalents : produits, quotients, puissances constantes ; jamais de somme.`,
      r`Continue et strictement monotone sur un intervalle : bijection, donc solution unique.`,
      r`$\arctan' x = \dfrac{1}{1 + x^2}$ ; valeurs dans $\left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$ ; fonction impaire.`,
      r`Accroissements finis : $f(b) - f(a) = f'(c)(b - a)$. L'inégalité se refait à chaque usage.`,
      r`DL : le premier terme non nul donne l'équivalent.`,
      r`Tangente : les termes de degré $0$ et $1$. Position : signe du terme non nul suivant.`
    ],
    flashcards: [
      { q: r`Limite de $x\ln x$ en $0^+$ ?`, a: r`$0$ (croissances comparées).` },
      { q: r`Écrire $a^b$ avec l'exponentielle, pour $a > 0$ ?`, a: r`$a^b = e^{b\ln a}$.` },
      { q: r`Énoncé du théorème de Rolle ?`, a: r`$f$ continue sur $[a ; b]$, dérivable sur $]a ; b[$, $f(a) = f(b)$ : il existe $c \in \,]a ; b[$ tel que $f'(c) = 0$.` },
      { q: r`Que faut-il pour appliquer le théorème de la bijection ?`, a: r`Une fonction continue et strictement monotone sur un intervalle.` },
      { q: r`Dérivée de $\arctan$ ?`, a: r`$\dfrac{1}{1 + x^2}$, sur $\mathbb{R}$.` },
      { q: r`Limites de $\arctan$ en $\pm\infty$ ?`, a: r`$\dfrac{\pi}{2}$ en $+\infty$ et $-\dfrac{\pi}{2}$ en $-\infty$.` },
      { q: r`Dérivée de $f^{-1}$ en $y_0 = f(x_0)$ ?`, a: r`$\dfrac{1}{f'(x_0)}$, si $f'(x_0) \neq 0$.` },
      { q: r`DL à l'ordre 2 en $0$ de $\ln(1+x)$ ?`, a: r`$x - \frac{x^2}{2} + o(x^2)$.` },
      { q: r`DL à l'ordre 2 en $0$ de $\sqrt{1+x}$ ?`, a: r`$1 + \frac{x}{2} - \frac{x^2}{8} + o(x^2)$.` },
      { q: r`Équivalent de $1 - \cos x$ en $0$ ?`, a: r`$\dfrac{x^2}{2}$.` },
      { q: r`Qu'est-ce qu'une fonction impaire ?`, a: r`Une fonction définie sur une partie symétrique par rapport à $0$, avec $f(-x) = -f(x)$. Sa courbe est symétrique par rapport à l'origine.` },
      { q: r`Logarithme décimal de $x > 0$ ?`, a: r`$\log x = \dfrac{\ln x}{\ln 10}$ ; en particulier $\log 10^n = n$.` }
    ]
  };
})();
