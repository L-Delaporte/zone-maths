/**
 * Cours L1-CNT : limites, continuité, dérivation, Rolle, accroissements finis, Leibniz, réciproques, convexité. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-CNT'] = {
    title: r`L1-CNT : Continuité, limites et dérivabilité des fonctions d'une variable réelle`,
    domain: 'Analyse Réelle',
    intro: r`Une fonction continue, dit-on souvent, se trace « sans lever le crayon ». L'image est utile, mais elle ne permet pas de démontrer que l'équation $x^5 - 3x + 1 = 0$ a une solution entre $0$ et $1$.

**La question du chapitre :** que peut-on affirmer sur une fonction quand on sait seulement qu'elle est continue, ou dérivable ? Une fonction **continue** prend toutes les valeurs intermédiaires et atteint son maximum sur un segment. Pour une fonction **dérivable**, on contrôle les variations par la dérivée.`,
    prerequis: [
      { id: 'L1-REL', pour: 'borne supérieure, inégalités triangulaires' },
      { id: 'L1-SUI', pour: 'limite d\'une suite, théorème de Bolzano-Weierstrass' },
      { id: 'L1-LOG', pour: 'quantificateurs, bijection, formule du binôme' },
      { pour: 'dérivées usuelles, exponentielle, logarithme, sinus et cosinus' }
    ],
    objectives: [
      r`Écrire et utiliser les définitions en $\varepsilon$ et $\delta$ de la limite et de la continuité.`,
      r`Prouver l'existence et l'unicité d'une solution, puis l'approcher par dichotomie.`,
      r`Utiliser le théorème des bornes atteintes et la continuité uniforme.`,
      r`Appliquer les théorèmes de Rolle et des accroissements finis.`,
      r`Démontrer une inégalité par étude de fonction, accroissements finis ou convexité.`,
      r`Calculer une dérivée $n$-ième avec la formule de Leibniz.`,
      r`Travailler avec $\arcsin$, $\arccos$, $\arctan$, $\cosh$, $\sinh$ et $\tanh$.`
    ],
    keyPoints: [
      {
        title: r`1. Limite d'une fonction`,
        content: r`:::idee
$f(x)$ est aussi proche de $\ell$ que l'on veut, à condition de prendre $x$ assez proche de $x_0$.
:::

Dans ce chapitre, $f$ est définie sur un intervalle $I$, et $x_0$ est un point de $I$ ou une de ses bornes.

:::definition Limite finie en un point
$f(x) \to \ell$ quand $x \to x_0$ si
$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in I,\quad |x - x_0| \le \delta \implies |f(x) - \ell| \le \varepsilon.$$
La limite, si elle existe, est unique. Si $x_0 \in I$, elle est forcément égale à $f(x_0)$ : il suffit de prendre $x = x_0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 250" width="380" height="250" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d’une fonction f. Pour x entre x₀ − δ et x₀ + δ, la courbe reste dans la bande horizontale comprise entre ℓ − ε et ℓ + ε." xmlns="http://www.w3.org/2000/svg"><defs><marker id="cnta-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><path d="M73.6,128.9 L347.6,128.9 L347.6,75.4 L73.6,75.4 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.16" stroke="none"/><path d="M220.7,210.2 L272.6,210.2 L272.6,19.9 L220.7,19.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.16" stroke="none"/><line x1="52" y1="210.2" x2="362" y2="210.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cnta-m)"/><line x1="73.6" y1="228" x2="73.6" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cnta-m)"/><line x1="69.6" y1="102.1" x2="77.6" y2="102.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="69.6" y1="75.4" x2="77.6" y2="75.4" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="69.6" y1="128.9" x2="77.6" y2="128.9" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="73.6" y1="102.1" x2="246.7" y2="102.1" stroke="var(--fig-vert, #047857)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="246.7" y1="210.2" x2="246.7" y2="102.1" stroke="var(--fig-orange, #b45309)" stroke-width="1.2" stroke-dasharray="5 4"/><path d="M73.6,177.5 L77.9,177.4 L82.2,177.3 L86.4,177 L90.7,176.7 L95,176.3 L99.2,175.8 L103.5,175.2 L107.8,174.5 L112,173.8 L116.3,172.9 L120.5,171.9 L124.8,170.9 L129.1,169.7 L133.3,168.5 L137.6,167.2 L141.9,165.7 L146.1,164.2 L150.4,162.6 L154.7,160.9 L158.9,159.1 L163.2,157.3 L167.5,155.3 L171.7,153.2 L176,151.1 L180.3,148.8 L184.5,146.5 L188.8,144.1 L193.1,141.6 L197.3,138.9 L201.6,136.2 L205.9,133.5 L210.1,130.6 L214.4,127.6 L218.7,124.5 L222.9,121.4 L227.2,118.1 L231.5,114.8 L235.7,111.3 L240,107.8 L244.2,104.2 L248.5,100.5 L252.8,96.7 L257,92.8 L261.3,88.8 L265.6,84.7 L269.8,80.6 L274.1,76.3 L278.4,72 L282.6,67.5 L286.9,63 L291.2,58.4 L295.4,53.6 L299.7,48.8 L304,43.9 L308.2,38.9 L312.5,33.9 L316.8,28.7 L321,23.4 L325.3,18.1 L329.6,12.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><circle cx="246.7" cy="102.1" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="65.6" y="107.1" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">ℓ</text><text x="65.6" y="80.4" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">ℓ + ε</text><text x="65.6" y="133.9" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">ℓ − ε</text><text x="246.7" y="229.2" fill="var(--fig-orange, #b45309)" text-anchor="middle">x₀</text><text x="334.6" y="16.6" fill="var(--fig-bleu, #2563eb)">f</text><text x="264.6" y="229.2" fill="var(--fig-orange, #b45309)">x₀ + δ</text><text x="228.7" y="229.2" fill="var(--fig-orange, #b45309)" text-anchor="end">x₀ − δ</text></g></svg>

:::exemple
Pour $f(x) = 3x + 1$ en $x_0 = 2$ : $|f(x) - 7| = 3|x - 2|$. Il suffit de prendre $\delta = \dfrac{\varepsilon}{3}$.
:::

**Variantes.** On change la condition sur $x$ ou celle sur $f(x)$.

| Notation | Condition sur $x$ | Conclusion |
|:---|:---|:---|
| $x \to x_0$, $x \neq x_0$ | $0 < \lvert x - x_0\rvert \le \delta$ | $\lvert f(x) - \ell\rvert \le \varepsilon$ |
| $x \to x_0^+$ (à droite) | $x_0 < x \le x_0 + \delta$ | $\lvert f(x) - \ell\rvert \le \varepsilon$ |
| $x \to +\infty$ | $x \ge A$ | $\lvert f(x) - \ell\rvert \le \varepsilon$ |
| $f(x) \to +\infty$ | selon le cas | $f(x) \ge M$ |

La première ligne est la limite **épointée** : on ne regarde pas ce qui se passe en $x_0$. C'est elle qui sert pour $\dfrac{\sin x}{x}$ en $0$ et pour les taux d'accroissement. En un point intérieur, elle existe si et seulement si les limites à gauche et à droite existent et sont égales.

:::exemple
• $\lfloor x \rfloor$ tend vers $0$ à gauche de $1$ et vers $1$ à droite : pas de limite en $1$.
• $\dfrac{1}{x}$ tend vers $+\infty$ en $0^+$ et vers $-\infty$ en $0^-$.
:::

:::theoreme Caractérisation par les suites
$f(x) \to \ell$ quand $x \to x_0$ si et seulement si, pour **toute** suite $(x_n)$ de $I$ qui tend vers $x_0$, on a $f(x_n) \to \ell$. (Pour une limite épointée, on ne prend que des suites avec $x_n \neq x_0$.)
:::

:::demonstration
1. **Sens direct.** Soit $\varepsilon > 0$ et $\delta$ associé. À partir d'un certain rang, $|x_n - x_0| \le \delta$, donc $|f(x_n) - \ell| \le \varepsilon$.
2. **Réciproque, par contraposée.** Si $f(x)$ ne tend pas vers $\ell$, il existe $\varepsilon > 0$ pour lequel aucun $\delta$ ne convient. Pour $\delta = \frac{1}{n}$, on trouve $x_n \in I$ tel que $|x_n - x_0| \le \frac{1}{n}$ et $|f(x_n) - \ell| > \varepsilon$.
3. Alors $x_n \to x_0$, mais $f(x_n)$ ne tend pas vers $\ell$.
:::

Les opérations, l'encadrement et les formes indéterminées sont les mêmes que pour les suites. De plus, une fonction **monotone** sur $]a ; b[$ a toujours une limite, finie ou infinie, en $a$ et en $b$.`
      },
      {
        title: r`2. Continuité`,
        content: r`:::definition
$f$ est **continue en $x_0 \in I$** si $f(x) \to f(x_0)$ quand $x \to x_0$. Elle est **continue sur $I$** si elle l'est en tout point de $I$.
:::

:::propriete
• Avec des suites : $f$ est continue en $x_0$ si et seulement si $x_n \to x_0$ entraîne $f(x_n) \to f(x_0)$.
• Les sommes, produits, quotients (dénominateur non nul) et composées de fonctions continues sont continus.
• Les fonctions usuelles (polynômes, $\exp$, $\ln$, $\sin$, $\cos$, racine carrée, valeur absolue) sont continues là où elles sont définies.
:::

:::contre-exemple
$x \mapsto \lfloor x \rfloor$ est discontinue en chaque entier, et continue partout ailleurs.
:::

:::definition Prolongement par continuité
Si $f$ n'est pas définie en $x_0$, mais y a une limite **finie** $\ell$, on obtient une fonction continue en $x_0$ en posant $f(x_0) = \ell$.
:::

:::exemple
$\dfrac{\sin x}{x} \to 1$ quand $x \to 0$ : on prolonge par la valeur $1$ en $0$. En revanche, $\dfrac{1}{x}$ ne se prolonge pas en $0$.
:::

:::question $f(x) = \dfrac{x^2 - 1}{x - 1}$ se prolonge-t-elle par continuité en $1$ ?
Oui. Pour $x \neq 1$, $f(x) = x + 1$, qui tend vers $2$. On pose $f(1) = 2$.
:::`
      },
      {
        title: r`3. Valeurs intermédiaires et bijection`,
        content: r`:::theoreme Théorème des valeurs intermédiaires (TVI)
Si $f$ est continue sur $[a ; b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, il existe **au moins un** $c \in [a ; b]$ tel que $f(c) = k$.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 235" width="380" height="235" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d’une fonction continue entre a et b. La droite horizontale à la hauteur k, comprise entre f(a) et f(b), coupe la courbe en trois points : il existe au moins une solution c." xmlns="http://www.w3.org/2000/svg"><defs><marker id="cntb-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="50" y1="195.4" x2="365" y2="195.4" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cntb-m)"/><line x1="67.8" y1="213" x2="67.8" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cntb-m)"/><line x1="91.6" y1="191.4" x2="91.6" y2="199.4" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="329.3" y1="191.4" x2="329.3" y2="199.4" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="63.8" y1="136.6" x2="71.8" y2="136.6" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="63.8" y1="58.2" x2="71.8" y2="58.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="63.8" y1="92.9" x2="71.8" y2="92.9" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="67.8" y1="92.9" x2="353.1" y2="92.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="67.8" y1="136.6" x2="91.6" y2="136.6" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="91.6" y1="195.4" x2="91.6" y2="136.6" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="329.3" y1="195.4" x2="329.3" y2="58.2" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="67.8" y1="58.2" x2="329.3" y2="58.2" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><path d="M91.6,136.6 L95.6,130.9 L99.5,125.3 L103.5,119.9 L107.5,114.8 L111.4,109.9 L115.4,105.3 L119.3,101.1 L123.3,97.3 L127.3,93.8 L131.2,90.8 L135.2,88.3 L139.2,86.2 L143.1,84.5 L147.1,83.4 L151,82.7 L155,82.4 L159,82.6 L162.9,83.3 L166.9,84.3 L170.8,85.8 L174.8,87.5 L178.8,89.6 L182.7,92 L186.7,94.7 L190.7,97.5 L194.6,100.5 L198.6,103.6 L202.5,106.7 L206.5,109.9 L210.5,113 L214.4,116.1 L218.4,119 L222.4,121.7 L226.3,124.3 L230.3,126.5 L234.2,128.5 L238.2,130.1 L242.2,131.4 L246.1,132.2 L250.1,132.7 L254.1,132.7 L258,132.2 L262,131.3 L265.9,130 L269.9,128.1 L273.9,125.8 L277.8,123 L281.8,119.8 L285.8,116.2 L289.7,112.2 L293.7,107.8 L297.6,103.1 L301.6,98.1 L305.6,92.8 L309.5,87.3 L313.5,81.7 L317.5,75.9 L321.4,70 L325.4,64.1 L329.3,58.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><circle cx="128.4" cy="92.9" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="128.4" y1="195.4" x2="128.4" y2="92.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1" stroke-dasharray="2 3"/><circle cx="184.1" cy="92.9" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="184.1" y1="195.4" x2="184.1" y2="92.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1" stroke-dasharray="2 3"/><circle cx="305.4" cy="92.9" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="305.4" y1="195.4" x2="305.4" y2="92.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.1" stroke-dasharray="2 3"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="91.6" y="213.4" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">a</text><text x="329.3" y="213.4" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">b</text><text x="59.8" y="141.6" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">f(a)</text><text x="59.8" y="63.2" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">f(b)</text><text x="59.8" y="97.9" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">k</text><text x="128.4" y="214.4" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">c</text><text x="184.1" y="214.4" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">c</text><text x="305.4" y="214.4" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">c</text></g></svg>

:::demonstration
1. Quitte à remplacer $f$ par $-f$ et $k$ par $-k$, on suppose $f(a) \le k \le f(b)$. On pose $A = \{x \in [a ; b] \mid f(x) \le k\}$. Cet ensemble contient $a$ et est majoré par $b$. Soit $c = \sup A$.
2. **$f(c) \le k$.** Il existe une suite $(x_n)$ de $A$ qui tend vers $c$. Comme $f(x_n) \le k$, la continuité donne $f(c) \le k$.
3. **$f(c) \ge k$.** Si $c = b$, c'est l'hypothèse. Sinon, pour $x \in\ ]c ; b]$, $x \notin A$, donc $f(x) > k$. En faisant tendre $x$ vers $c$, on obtient $f(c) \ge k$.
4. Donc $f(c) = k$.
:::

Une autre démonstration, par dichotomie, est au chapitre L1-PRF. Elle donne en plus un moyen de calculer $c$.

:::exemple
$f(x) = x^5 - 3x + 1$ est continue, $f(0) = 1$ et $f(1) = -1$. Donc $f$ s'annule au moins une fois dans $]0 ; 1[$.
:::

:::attention
• $f$ doit être continue sur un **intervalle**. $\dfrac{1}{x}$ vaut $-1$ en $-1$ et $1$ en $1$, mais ne s'annule jamais : elle n'est pas définie en $0$.
• Le TVI donne l'existence, pas l'unicité.
:::

:::corollaire
L'image d'un intervalle par une fonction continue est un intervalle.
:::

:::theoreme Théorème de la bijection
Si $f$ est continue et **strictement monotone** sur un intervalle $I$, elle réalise une bijection de $I$ sur l'intervalle $f(I)$. Sa réciproque $f^{-1}$ est continue et a le même sens de variation.
:::

**Dichotomie.** On coupe l'intervalle en deux et on garde la moitié où $f$ change de signe. À chaque étape, l'intervalle est deux fois plus petit.` + py(r`def f(x):
    return x**5 - 3*x + 1

a, b = 0, 1          # f(a) > 0 et f(b) < 0
while b - a > 1e-6:
    m = (a + b) / 2
    if f(m) > 0:
        a = m
    else:
        b = m
print(a, b)          # environ 0.33473`)
      },
      {
        title: r`4. Fonctions continues sur un segment`,
        content: r`Un **segment** est un intervalle $[a ; b]$ fermé et borné. Les fonctions continues y ont deux propriétés de plus.

:::theoreme Théorème des bornes atteintes
Si $f$ est continue sur $[a ; b]$, elle est bornée et elle atteint son minimum $m$ et son maximum $M$. De plus, $f([a ; b]) = [m ; M]$.
:::

:::demonstration
1. **$f$ est bornée.** Sinon, pour tout $n$, il existe $x_n \in [a ; b]$ avec $|f(x_n)| > n$. D'après Bolzano-Weierstrass, une suite extraite $(x_{\varphi(n)})$ converge vers un réel $c$ de $[a ; b]$.
2. Par continuité, $f(x_{\varphi(n)}) \to f(c)$. C'est impossible, car $|f(x_{\varphi(n)})| > \varphi(n) \ge n$.
3. **Le maximum est atteint.** Soit $M = \sup f$. Pour tout $n \ge 1$, il existe $x_n$ tel que $M - \frac{1}{n} < f(x_n) \le M$.
4. On extrait $x_{\varphi(n)} \to c \in [a ; b]$. Par continuité, $f(c) = M$. On fait de même pour le minimum.
5. Le TVI donne toutes les valeurs entre $m$ et $M$.
:::

:::contre-exemple Le segment est indispensable
• $\dfrac{1}{x}$ est continue sur $]0 ; 1]$, mais pas bornée.
• $x \mapsto x$ sur $[0 ; 1[$ est bornée, mais n'atteint pas sa borne supérieure $1$.
:::

:::definition Continuité uniforme
$f$ est **uniformément continue** sur $I$ si le même $\delta$ convient partout :
$$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x, y \in I,\quad |x - y| \le \delta \implies |f(x) - f(y)| \le \varepsilon.$$
:::

:::exemple
Si $|f(x) - f(y)| \le K|x - y|$ sur $I$ avec $K > 0$ ($f$ est **$K$-lipschitzienne**), alors $\delta = \dfrac{\varepsilon}{K}$ convient : $f$ est uniformément continue.
:::

:::contre-exemple
$x^2$ n'est pas uniformément continue sur $\mathbb{R}$. Avec $x_n = n + \frac{1}{n}$ et $y_n = n$, l'écart $x_n - y_n$ tend vers $0$, mais $x_n^2 - y_n^2 = 2 + \frac{1}{n^2} \ge 2$.
:::

:::theoreme Théorème de Heine
Toute fonction continue sur un segment y est uniformément continue.
:::

:::demonstration
1. Par l'absurde, il existe $\varepsilon > 0$ et, pour tout $n \ge 1$, des points $x_n, y_n$ de $[a ; b]$ tels que $|x_n - y_n| \le \frac{1}{n}$ et $|f(x_n) - f(y_n)| > \varepsilon$.
2. On extrait $x_{\varphi(n)} \to c \in [a ; b]$. Comme $x_n - y_n \to 0$, on a aussi $y_{\varphi(n)} \to c$.
3. Par continuité en $c$, $f(x_{\varphi(n)}) - f(y_{\varphi(n)}) \to 0$ : contradiction.
:::`
      },
      {
        title: r`5. Dérivée : rappels et extremums`,
        content: r`:::definition
$f$ est **dérivable** en $x_0$ si $\dfrac{f(x) - f(x_0)}{x - x_0}$ a une limite **finie** quand $x \to x_0$, $x \neq x_0$. Cette limite se note $f'(x_0)$. Cela revient à écrire
$$f(x) = f(x_0) + f'(x_0)(x - x_0) + o(x - x_0).$$
Le symbole $o(x - x_0)$ désigne une quantité négligeable devant $x - x_0$ quand $x \to x_0$.
:::

:::propriete
Si $f$ est dérivable en $x_0$, elle est continue en $x_0$. La réciproque est fausse.
:::

:::contre-exemple
$x \mapsto |x|$ est continue en $0$, mais pas dérivable : son taux d'accroissement vaut $1$ à droite et $-1$ à gauche.
:::

:::propriete Opérations
$$(fg)' = f'g + fg', \qquad \left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}, \qquad (g \circ f)' = (g' \circ f) \times f'.$$
Si $f$ est une bijection continue, dérivable en $x$ avec $f'(x) \neq 0$, alors $f^{-1}$ est dérivable en $y = f(x)$ et
$$(f^{-1})'(y) = \frac{1}{f'\big(f^{-1}(y)\big)}.$$
:::

:::theoreme Condition d'extremum
Si $f$ a un maximum ou un minimum local en un point $c$ **intérieur** à $I$, et si $f$ est dérivable en $c$, alors $f'(c) = 0$.
:::

:::demonstration pour un maximum
1. Pour $x > c$ proche de $c$, $\dfrac{f(x) - f(c)}{x - c} \le 0$. À la limite, $f'(c) \le 0$.
2. Pour $x < c$ proche de $c$, le même quotient est positif ou nul. À la limite, $f'(c) \ge 0$.
3. Donc $f'(c) = 0$.
:::

:::attention
• La réciproque est fausse : pour $f(x) = x^3$, $f'(0) = 0$, mais il n'y a pas d'extremum en $0$.
• Aux bornes de l'intervalle, le résultat ne s'applique pas : sur $[0 ; 1]$, $f(x) = x$ a son maximum en $1$, où $f'(1) = 1$.
:::`
      },
      {
        title: r`6. Rolle et accroissements finis`,
        content: r`:::idee
Si une route part d'une altitude et arrive à la même altitude, il y a un endroit où elle est horizontale. Plus généralement, il y a un endroit où sa pente est égale à la pente moyenne.
:::

Dans ces deux théorèmes, $a < b$, $f$ est **continue sur $[a ; b]$** et **dérivable sur $]a ; b[$**.

:::theoreme Théorème de Rolle
Si $f(a) = f(b)$, il existe $c \in\ ]a ; b[$ tel que $f'(c) = 0$.
:::

:::demonstration
1. $f$ est continue sur le segment $[a ; b]$ : elle atteint son maximum $M$ et son minimum $m$.
2. Si $M = m$, $f$ est constante et $f' = 0$ partout.
3. Sinon, l'un des deux est différent de $f(a) = f(b)$. Il est atteint en un point $c$ **intérieur**. Donc $f'(c) = 0$.
:::

:::theoreme Théorème des accroissements finis (TAF)
Il existe $c \in\ ]a ; b[$ tel que
$$f(b) - f(a) = f'(c)(b - a).$$
:::

<svg class="geo-svg-figure" viewBox="0 0 380 250" width="380" height="250" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de f entre a et b. La corde joint les points d’abscisses a et b. Au point d’abscisse c, la tangente à la courbe est parallèle à cette corde." xmlns="http://www.w3.org/2000/svg"><defs><marker id="cntc-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="20" y1="212.8" x2="365" y2="212.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cntc-m)"/><line x1="39.2" y1="228" x2="39.2" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cntc-m)"/><line x1="64.7" y1="208.8" x2="64.7" y2="216.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="320.3" y1="208.8" x2="320.3" y2="216.8" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="64.7" y1="212.8" x2="64.7" y2="144.5" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="320.3" y1="212.8" x2="320.3" y2="38.9" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="158.2" y1="212.8" x2="158.2" y2="91.7" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="64.7" y1="144.5" x2="320.3" y2="38.9" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="62.4" y1="131.3" x2="266.8" y2="46.8" stroke="var(--fig-rouge, #dc2626)" stroke-width="2"/><path d="M46.8,165.1 L51.8,158.1 L56.7,152.3 L61.6,147.3 L66.6,142.9 L71.5,138.8 L76.4,135 L81.3,131.5 L86.3,128.2 L91.2,125 L96.1,122 L101.1,119.1 L106,116.4 L110.9,113.7 L115.9,111.1 L120.8,108.6 L125.7,106.2 L130.6,103.8 L135.6,101.5 L140.5,99.3 L145.4,97.1 L150.4,95 L155.3,92.9 L160.2,90.9 L165.2,88.9 L170.1,86.9 L175,85 L179.9,83.1 L184.9,81.2 L189.8,79.4 L194.7,77.6 L199.7,75.8 L204.6,74.1 L209.5,72.4 L214.5,70.7 L219.4,69 L224.3,67.4 L229.2,65.8 L234.2,64.2 L239.1,62.6 L244,61 L249,59.5 L253.9,57.9 L258.8,56.4 L263.8,54.9 L268.7,53.5 L273.6,52 L278.5,50.6 L283.5,49.1 L288.4,47.7 L293.3,46.3 L298.3,44.9 L303.2,43.6 L308.1,42.2 L313.1,40.8 L318,39.5 L322.9,38.2 L327.8,36.9 L332.8,35.6 L337.7,34.3 L342.6,33" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><circle cx="64.7" cy="144.5" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="320.3" cy="38.9" r="3.8" fill="var(--text-main, #0f172a)" stroke="var(--text-main, #0f172a)" stroke-width="0"/><circle cx="158.2" cy="91.7" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="64.7" y="230.8" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">a</text><text x="320.3" y="230.8" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">b</text><text x="158.2" y="231.8" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">c</text><text x="230.8" y="97.9" fill="var(--fig-orange, #b45309)">corde</text><text x="140.3" y="71.7" fill="var(--fig-rouge, #dc2626)" text-anchor="end">tangente</text></g></svg>

:::demonstration
1. On soustrait la corde : $g(x) = f(x) - f(a) - \dfrac{f(b) - f(a)}{b - a}(x - a)$.
2. $g$ est continue sur $[a ; b]$, dérivable sur $]a ; b[$, et $g(a) = g(b) = 0$.
3. D'après Rolle, il existe $c$ tel que $g'(c) = 0$, c'est-à-dire $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::

:::corollaire Ce que l'on en tire
• **Inégalité des accroissements finis** : si $|f'| \le M$ sur $]a ; b[$, alors $|f(b) - f(a)| \le M(b - a)$.
• **Variations** : sur un **intervalle**, $f' \ge 0$ si et seulement si $f$ est croissante ; $f' = 0$ si et seulement si $f$ est constante. Si $f' > 0$, $f$ est strictement croissante.
:::

:::exemple
Pour tous réels $x$ et $y$, $|\sin x - \sin y| \le |x - y|$, car $|\sin'| = |\cos| \le 1$.
:::

:::theoreme Règle de L'Hôpital
Soient $f$ et $g$ continues sur $I$, dérivables sur $I \setminus \{x_0\}$, avec $f(x_0) = g(x_0) = 0$ et $g'$ qui ne s'annule pas sur $I \setminus \{x_0\}$. Si $\dfrac{f'(x)}{g'(x)} \to \ell$ (fini ou infini) quand $x \to x_0$, $x \neq x_0$, alors $\dfrac{f(x)}{g(x)} \to \ell$.
:::

:::demonstration
1. Soit $x \neq x_0$. On a $g(x) \neq 0$ : sinon, d'après Rolle, $g'$ s'annulerait entre $x_0$ et $x$.
2. La fonction $h(t) = f(t)g(x) - g(t)f(x)$ s'annule en $x_0$ et en $x$. D'après Rolle, il existe $c_x$ entre $x_0$ et $x$ tel que $h'(c_x) = 0$, soit $\dfrac{f(x)}{g(x)} = \dfrac{f'(c_x)}{g'(c_x)}$.
3. Quand $x \to x_0$, $c_x \to x_0$ aussi. Le quotient tend donc vers $\ell$.
:::

:::exemple
Pour $\dfrac{\ln(1 + x) - x}{x^2}$ en $0$, le quotient des dérivées est $\dfrac{\frac{1}{1 + x} - 1}{2x} = \dfrac{-1}{2(1 + x)}$. La limite cherchée est $-\dfrac{1}{2}$.
:::

:::attention
Si $\dfrac{f'}{g'}$ n'a pas de limite, on ne peut rien conclure. Avec $f(x) = x^2\sin\frac{1}{x}$, $f(0) = 0$ et $g(x) = x$ : $\dfrac{f(x)}{g(x)} \to 0$, alors que $\dfrac{f'(x)}{g'(x)} = 2x\sin\frac{1}{x} - \cos\frac{1}{x}$ n'a pas de limite en $0$.
:::

:::question $f$ est dérivable sur $\mathbb{R}^*$ et $f' = 0$. $f$ est-elle constante ?
Pas forcément, car $\mathbb{R}^*$ n'est pas un intervalle. $f$ est constante sur $]-\infty ; 0[$ et sur $]0 ; +\infty[$, mais ces deux constantes peuvent être différentes.
:::`
      },
      {
        title: r`7. Dérivées successives et formule de Leibniz`,
        content: r`:::definition
On note $f^{(n)}$ la **dérivée $n$-ième** de $f$ : $f^{(0)} = f$ et $f^{(n+1)} = (f^{(n)})'$.
• $f$ est de **classe $C^n$** si elle est $n$ fois dérivable et si $f^{(n)}$ est continue.
• $f$ est de **classe $C^{\infty}$** si elle est dérivable autant de fois que l'on veut.
:::

:::exemple À connaître

| $f(x)$ | $f^{(n)}(x)$ |
|:---|:---|
| $e^{ax}$ | $a^ne^{ax}$ |
| $\sin x$ | $\sin\left(x + \frac{n\pi}{2}\right)$ |
| $\cos x$ | $\cos\left(x + \frac{n\pi}{2}\right)$ |
| $\dfrac{1}{x + a}$ | $\dfrac{(-1)^nn!}{(x + a)^{n+1}}$ |
:::

Ces formules se démontrent par récurrence sur $n$.

:::theoreme Formule de Leibniz
Si $f$ et $g$ sont $n$ fois dérivables, $fg$ aussi, et
$$(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)}g^{(n-k)}.$$
:::

C'est la même forme que la formule du binôme, avec des dérivées à la place des puissances. Pour $n = 2$ : $(fg)'' = f''g + 2f'g' + fg''$.

:::demonstration par récurrence sur $n$
1. Pour $n = 0$, la formule dit $fg = fg$.
2. On la suppose vraie au rang $n$ et on dérive. Chaque terme $f^{(k)}g^{(n-k)}$ donne $f^{(k+1)}g^{(n-k)} + f^{(k)}g^{(n+1-k)}$.
3. On regroupe les termes qui contiennent $f^{(k)}g^{(n+1-k)}$. Leur coefficient est $\binom{n}{k-1} + \binom{n}{k}$ pour $1 \le k \le n$, et $1$ pour $k = 0$ et $k = n + 1$.
4. D'après la relation de Pascal, ce coefficient est $\binom{n+1}{k}$ : la formule est vraie au rang $n + 1$.
:::

:::exemple
Pour $h(x) = x^2e^x$, les dérivées de $x^2$ sont $2x$, $2$, puis $0$. Il ne reste donc que trois termes :
$$h^{(n)}(x) = x^2e^x + n \times 2x\,e^x + \frac{n(n-1)}{2} \times 2\,e^x = \big(x^2 + 2nx + n(n - 1)\big)e^x.$$
:::

:::contre-exemple Dérivable, mais pas de classe $C^1$
$f(x) = x^2\sin\frac{1}{x}$ pour $x \neq 0$ et $f(0) = 0$. Le taux d'accroissement en $0$ est $x\sin\frac{1}{x}$, qui tend vers $0$ : $f'(0) = 0$. Mais $f'(x) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}$ n'a pas de limite en $0$ : $f'$ n'est pas continue.
:::`
      },
      {
        title: r`8. Nouvelles fonctions : $\arcsin$, $\arctan$, $\cosh$ et les autres`,
        content: r`Le sinus n'est pas une bijection de $\mathbb{R}$ sur $[-1 ; 1]$. On le restreint à un intervalle où il est strictement monotone, puis on applique le théorème de la bijection.

:::definition Fonctions trigonométriques réciproques

| | Départ | Arrivée | Dérivée |
|:---|:---|:---|:---|
| $\arcsin$ | $[-1 ; 1]$ | $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$ | $\frac{1}{\sqrt{1 - x^2}}$ |
| $\arccos$ | $[-1 ; 1]$ | $[0 ; \pi]$ | $\frac{-1}{\sqrt{1 - x^2}}$ |
| $\arctan$ | $\mathbb{R}$ | $\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$ | $\frac{1}{1 + x^2}$ |

$\arcsin$ et $\arccos$ sont dérivables seulement sur $]-1 ; 1[$.
:::

En clair, $\arcsin y$ est l'**angle** de $\left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$ dont le sinus vaut $y$.

<svg class="geo-svg-figure" viewBox="0 0 420 215" width="420" height="215" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de la fonction arc tangente, croissante, comprise entre les droites horizontales y = −π/2 et y = π/2, avec pour tangente à l’origine la droite y = x." xmlns="http://www.w3.org/2000/svg"><defs><marker id="cntd-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="10" y1="107.5" x2="410" y2="107.5" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cntd-m)"/><line x1="210" y1="209" x2="210" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cntd-m)"/><line x1="241.3" y1="103.5" x2="241.3" y2="111.5" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="206" y1="31.6" x2="214" y2="31.6" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="206" y1="183.4" x2="214" y2="183.4" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="16.3" y1="31.6" x2="403.8" y2="31.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="16.3" y1="183.4" x2="403.8" y2="183.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="167.8" y1="172.8" x2="252.2" y2="42.3" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="2 3"/><path d="M16.3,175.7 L22.7,175.4 L29.2,175.2 L35.6,174.9 L42.1,174.5 L48.5,174.2 L55,173.8 L61.5,173.4 L67.9,173 L74.4,172.5 L80.8,171.9 L87.3,171.4 L93.8,170.7 L100.2,170 L106.7,169.2 L113.1,168.3 L119.6,167.3 L126,166.2 L132.5,164.9 L139,163.4 L145.4,161.6 L151.9,159.6 L158.3,157.1 L164.8,154.2 L171.3,150.6 L177.7,146.3 L184.2,140.9 L190.6,134.3 L197.1,126.4 L203.5,117.4 L210,107.5 L216.5,97.6 L222.9,88.6 L229.4,80.7 L235.8,74.1 L242.3,68.7 L248.8,64.4 L255.2,60.8 L261.7,57.9 L268.1,55.4 L274.6,53.4 L281,51.6 L287.5,50.1 L294,48.8 L300.4,47.7 L306.9,46.7 L313.3,45.8 L319.8,45 L326.3,44.3 L332.7,43.6 L339.2,43.1 L345.6,42.5 L352.1,42 L358.5,41.6 L365,41.2 L371.5,40.8 L377.9,40.5 L384.4,40.1 L390.8,39.8 L397.3,39.6 L403.8,39.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="241.3" y="125.5" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">1</text><text x="202" y="36.6" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="202" y="188.4" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="202" y="25.6" fill="var(--fig-rouge, #dc2626)" text-anchor="end">π/2</text><text x="218" y="200.4" fill="var(--fig-rouge, #dc2626)">−π/2</text><text x="341.3" y="65.2" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">y = arctan x</text></g></svg>

:::demonstration des dérivées
1. **$\arcsin$.** Soit $y \in\ ]-1 ; 1[$ et $\theta = \arcsin y$. Alors $\arcsin'(y) = \dfrac{1}{\cos\theta}$.
2. Comme $\theta \in \left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$, $\cos\theta > 0$. Donc $\cos\theta = \sqrt{1 - \sin^2\theta} = \sqrt{1 - y^2}$.
3. **$\arccos$.** Le calcul est le même, avec $-\sin\theta = -\sqrt{1 - y^2}$ pour $\theta \in\ ]0 ; \pi[$.
4. **$\arctan$.** $\tan' = 1 + \tan^2$, donc $\arctan'(y) = \dfrac{1}{1 + \tan^2(\arctan y)} = \dfrac{1}{1 + y^2}$.
:::

:::exemple
$\arcsin\frac{1}{2} = \frac{\pi}{6}$, $\quad \arccos\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$, $\quad \arctan 1 = \frac{\pi}{4}$, $\quad \arctan\sqrt{3} = \frac{\pi}{3}$.
:::

:::propriete
• Pour $y \in [-1 ; 1]$ : $\arcsin y + \arccos y = \dfrac{\pi}{2}$.
• $\arcsin$ et $\arctan$ sont impaires. $\arctan$ tend vers $\dfrac{\pi}{2}$ en $+\infty$ et vers $-\dfrac{\pi}{2}$ en $-\infty$.
:::

:::attention
$\sin(\arcsin y) = y$ est toujours vrai sur $[-1 ; 1]$. Mais $\arcsin(\sin x) = x$ seulement si $x \in \left[-\frac{\pi}{2} ; \frac{\pi}{2}\right]$. Par exemple, $\arcsin\left(\sin\frac{5\pi}{6}\right) = \arcsin\frac{1}{2} = \frac{\pi}{6}$.
:::

:::definition Fonctions hyperboliques
$$\cosh x = \frac{e^x + e^{-x}}{2}, \qquad \sinh x = \frac{e^x - e^{-x}}{2}, \qquad \tanh x = \frac{\sinh x}{\cosh x}.$$
On les note aussi $\text{ch}$, $\text{sh}$ et $\text{th}$ : ces notations sont fréquentes dans les livres français.
:::

<svg class="geo-svg-figure" viewBox="0 0 340 290" width="340" height="290" style="width:100%; max-width:340px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbes de cosh, sinh et tanh. cosh est paire et a pour minimum 1 en 0. sinh est impaire et croissante. tanh est croissante et reste entre −1 et 1. À droite, les courbes de cosh et de sinh se rapprochent." xmlns="http://www.w3.org/2000/svg"><defs><marker id="cnte-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="10" y1="164.3" x2="330" y2="164.3" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cnte-m)"/><line x1="170" y1="284" x2="170" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#cnte-m)"/><line x1="229.3" y1="160.3" x2="229.3" y2="168.3" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="166" y1="125.7" x2="174" y2="125.7" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="166" y1="202.9" x2="174" y2="202.9" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="170" y1="125.7" x2="324.1" y2="125.7" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><line x1="15.9" y1="202.9" x2="170" y2="202.9" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="5 4"/><path d="M51.5,19 L55.4,28.1 L59.4,36.5 L63.3,44.3 L67.3,51.6 L71.2,58.4 L75.2,64.8 L79.1,70.7 L83.1,76.2 L87,81.3 L91,86 L94.9,90.4 L98.9,94.4 L102.8,98.1 L106.8,101.6 L110.7,104.7 L114.7,107.6 L118.6,110.3 L122.6,112.7 L126.5,114.8 L130.5,116.8 L134.4,118.5 L138.4,120.1 L142.3,121.4 L146.3,122.6 L150.2,123.5 L154.2,124.3 L158.1,124.9 L162.1,125.4 L166,125.6 L170,125.7 L174,125.6 L177.9,125.4 L181.9,124.9 L185.8,124.3 L189.8,123.5 L193.7,122.6 L197.7,121.4 L201.6,120.1 L205.6,118.5 L209.5,116.8 L213.5,114.8 L217.4,112.7 L221.4,110.3 L225.3,107.6 L229.3,104.7 L233.2,101.6 L237.2,98.1 L241.1,94.4 L245.1,90.4 L249,86 L253,81.3 L256.9,76.2 L260.9,70.7 L264.8,64.8 L268.8,58.4 L272.7,51.6 L276.7,44.3 L280.6,36.5 L284.6,28.1 L288.5,19" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><path d="M63.3,277.9 L67.1,270.5 L70.8,263.6 L74.6,257 L78.3,250.8 L82.1,245 L85.9,239.5 L89.6,234.3 L93.4,229.4 L97.1,224.7 L100.9,220.3 L104.6,216.1 L108.4,212.1 L112.1,208.3 L115.9,204.7 L119.6,201.2 L123.4,197.9 L127.1,194.7 L130.9,191.7 L134.6,188.7 L138.4,185.9 L142.1,183.1 L145.9,180.4 L149.7,177.8 L153.4,175.3 L157.2,172.7 L160.9,170.2 L164.7,167.8 L168.4,165.3 L172.2,162.9 L175.9,160.4 L179.7,158 L183.4,155.5 L187.2,153 L190.9,150.4 L194.7,147.7 L198.4,145.1 L202.2,142.3 L206,139.4 L209.7,136.5 L213.5,133.4 L217.2,130.2 L221,126.9 L224.7,123.4 L228.5,119.7 L232.2,115.9 L236,111.9 L239.7,107.6 L243.5,103.2 L247.2,98.5 L251,93.5 L254.7,88.3 L258.5,82.7 L262.2,76.8 L266,70.6 L269.8,64 L273.5,56.9 L277.3,49.5 L281,41.6 L284.8,33.2 L288.5,24.3" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5"/><path d="M15.9,202.5 L21.1,202.4 L26.2,202.3 L31.3,202.2 L36.5,202.1 L41.6,201.9 L46.7,201.7 L51.9,201.5 L57,201.2 L62.1,200.9 L67.3,200.6 L72.4,200.2 L77.6,199.7 L82.7,199.1 L87.8,198.4 L93,197.6 L98.1,196.6 L103.2,195.6 L108.4,194.3 L113.5,192.9 L118.6,191.3 L123.8,189.5 L128.9,187.5 L134,185.2 L139.2,182.8 L144.3,180.1 L149.5,177.2 L154.6,174.1 L159.7,170.9 L164.9,167.6 L170,164.3 L175.1,161 L180.3,157.7 L185.4,154.5 L190.5,151.4 L195.7,148.5 L200.8,145.9 L206,143.4 L211.1,141.1 L216.2,139.1 L221.4,137.3 L226.5,135.7 L231.6,134.3 L236.8,133 L241.9,132 L247,131 L252.2,130.2 L257.3,129.5 L262.4,129 L267.6,128.5 L272.7,128 L277.9,127.7 L283,127.4 L288.1,127.1 L293.3,126.9 L298.4,126.7 L303.5,126.5 L308.7,126.4 L313.8,126.3 L318.9,126.2 L324.1,126.1" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.5"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="229.3" y="182.3" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">1</text><text x="162" y="130.7" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="162" y="207.9" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400"></text><text x="163" y="142.7" fill="var(--text-muted, #64748b)" text-anchor="end">1</text><text x="178" y="207.9" fill="var(--text-muted, #64748b)">−1</text><text x="72.5" y="42.5" fill="var(--fig-bleu, #2563eb)">cosh</text><text x="87.2" y="265" fill="var(--fig-rouge, #dc2626)">sinh</text><text x="294.4" y="147.2" fill="var(--fig-vert, #047857)">tanh</text></g></svg>

:::propriete
• $\cosh^2x - \sinh^2x = 1$ et $\cosh x \ge 1$.
• $\cosh' = \sinh$, $\ \sinh' = \cosh$ et $\tanh' = 1 - \tanh^2 = \dfrac{1}{\cosh^2}$.
• $\cosh$ est paire, $\sinh$ et $\tanh$ sont impaires.
• $\sinh$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, et $\tanh$ une bijection de $\mathbb{R}$ sur $]-1 ; 1[$. Toutes deux sont strictement croissantes.
:::

:::exemple La réciproque de $\sinh$
On résout $\sinh x = y$. Avec $X = e^x > 0$, l'équation devient $X^2 - 2yX - 1 = 0$. Le produit des racines est $-1$ : une seule est positive, $X = y + \sqrt{y^2 + 1}$. Donc $x = \ln\left(y + \sqrt{y^2 + 1}\right)$. La dérivée de cette réciproque est $\dfrac{1}{\sqrt{y^2 + 1}}$.
:::`
      },
      {
        title: r`9. Fonctions convexes`,
        content: r`:::definition
$f$ est **convexe** sur $I$ si, pour tous $x, y \in I$ et tout $t \in [0 ; 1]$ :
$$f\big(tx + (1 - t)y\big) \le tf(x) + (1 - t)f(y).$$
Entre deux points, la courbe est **sous la corde**. $f$ est **concave** si $-f$ est convexe.
:::

<svg class="geo-svg-figure" viewBox="0 0 360 240" width="360" height="240" style="width:100%; max-width:360px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe d’une fonction convexe. La corde entre deux points est au-dessus de la courbe. La tangente en un point est en dessous." xmlns="http://www.w3.org/2000/svg"><path d="M16.4,114.1 L21.4,118.6 L26.5,122.9 L31.5,126.9 L36.5,130.7 L41.5,134.4 L46.6,137.8 L51.6,141 L56.6,144 L61.6,146.7 L66.7,149.3 L71.7,151.6 L76.7,153.8 L81.7,155.7 L86.8,157.4 L91.8,158.9 L96.8,160.2 L101.8,161.2 L106.9,162.1 L111.9,162.7 L116.9,163.2 L121.9,163.4 L127,163.4 L132,163.2 L137,162.8 L142,162.1 L147.1,161.3 L152.1,160.2 L157.1,159 L162.1,157.5 L167.2,155.8 L172.2,153.9 L177.2,151.7 L182.2,149.4 L187.3,146.8 L192.3,144.1 L197.3,141.1 L202.3,137.9 L207.4,134.5 L212.4,130.9 L217.4,127.1 L222.4,123 L227.5,118.8 L232.5,114.3 L237.5,109.6 L242.5,104.7 L247.6,99.6 L252.6,94.3 L257.6,88.8 L262.6,83 L267.7,77.1 L272.7,70.9 L277.7,64.5 L282.7,57.9 L287.8,51.1 L292.8,44.1 L297.8,36.9 L302.8,29.4 L307.9,21.8 L312.9,13.9 L317.9,5.8" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="35.7" y1="130.1" x2="298.7" y2="35.6" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="80.6" y1="211.5" x2="324.3" y2="64.6" stroke="var(--fig-vert, #047857)" stroke-width="2"/><circle cx="35.7" cy="130.1" r="3.8" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="0"/><circle cx="298.7" cy="35.6" r="3.8" fill="var(--fig-orange, #b45309)" stroke="var(--fig-orange, #b45309)" stroke-width="0"/><circle cx="196" cy="141.9" r="3.8" fill="var(--fig-vert, #047857)" stroke="var(--fig-vert, #047857)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="144.7" y="78.9" fill="var(--fig-orange, #b45309)" text-anchor="middle">corde</text><text x="298.7" y="122" fill="var(--fig-vert, #047857)" text-anchor="middle">tangente</text><text x="321.1" y="11.8" fill="var(--fig-bleu, #2563eb)">f</text></g></svg>

:::propriete Inégalité des pentes
$f$ est convexe si et seulement si, pour tous $x < y < z$ dans $I$ :
$$\frac{f(y) - f(x)}{y - x} \le \frac{f(z) - f(x)}{z - x} \le \frac{f(z) - f(y)}{z - y}.$$
Quand on se déplace vers la droite, la pente des cordes augmente.
:::

:::theoreme Reconnaître une fonction convexe
• Si $f$ est dérivable : $f$ est convexe si et seulement si $f'$ est **croissante**.
• Si $f$ est deux fois dérivable : $f$ est convexe si et seulement si $f'' \ge 0$.
:::

:::demonstration du premier point
1. **$f$ convexe ⟹ $f'$ croissante.** Soient $x < z$. Pour $x < y < z$, l'inégalité des pentes donne, quand $y \to x$ : $f'(x) \le \dfrac{f(z) - f(x)}{z - x}$. Quand $y \to z$ : $\dfrac{f(z) - f(x)}{z - x} \le f'(z)$.
2. **$f'$ croissante ⟹ $f$ convexe.** Soient $x < y < z$. D'après le TAF, les pentes sur $[x ; y]$ et $[y ; z]$ valent $f'(c_1)$ et $f'(c_2)$ avec $c_1 < y < c_2$. Donc $f'(c_1) \le f'(c_2)$.
3. La pente entre $x$ et $z$ est une moyenne de ces deux pentes : elle est comprise entre elles. C'est l'inégalité des pentes.
:::

:::theoreme Position par rapport aux tangentes
Si $f$ est convexe et dérivable, sa courbe est **au-dessus** de chacune de ses tangentes :
$$f(x) \ge f(a) + f'(a)(x - a).$$
:::

:::demonstration
1. D'après le TAF, $f(x) - f(a) = f'(c)(x - a)$ avec $c$ entre $a$ et $x$.
2. Si $x > a$, alors $c > a$, donc $f'(c) \ge f'(a)$, et on multiplie par $x - a > 0$.
3. Si $x < a$, alors $f'(c) \le f'(a)$, et on multiplie par $x - a < 0$. Dans les deux cas, $f'(c)(x - a) \ge f'(a)(x - a)$.
:::

:::exemple Trois inégalités à connaître
• $\exp$ est convexe : $e^x \ge 1 + x$ (tangente en $0$).
• $\ln$ est concave : $\ln(1 + x) \le x$ pour $x > -1$.
• $\sin$ est concave sur $\left[0 ; \frac{\pi}{2}\right]$ : $\sin x \ge \frac{2}{\pi}x$ (corde).
:::

:::theoreme Inégalité de Jensen
Si $f$ est convexe sur $I$, $x_1, \dots, x_n \in I$ et $\lambda_1, \dots, \lambda_n \ge 0$ avec $\lambda_1 + \dots + \lambda_n = 1$ :
$$f(\lambda_1x_1 + \dots + \lambda_nx_n) \le \lambda_1f(x_1) + \dots + \lambda_nf(x_n).$$
:::

:::demonstration par récurrence sur $n$
1. Pour $n = 2$, c'est la définition. On suppose le résultat vrai pour $n$ points.
2. Pour $n + 1$ points avec $\lambda_{n+1} \neq 1$, on pose $s = 1 - \lambda_{n+1}$ et $x = \displaystyle\sum_{k=1}^{n} \frac{\lambda_k}{s}x_k$. Le point cherché est $sx + \lambda_{n+1}x_{n+1}$.
3. La convexité donne $f(sx + \lambda_{n+1}x_{n+1}) \le sf(x) + \lambda_{n+1}f(x_{n+1})$. L'hypothèse de récurrence majore $sf(x)$ par $\displaystyle\sum_{k=1}^{n} \lambda_kf(x_k)$.
:::

:::exemple Moyenne géométrique et moyenne arithmétique
Pour $a_1, \dots, a_n > 0$, la concavité de $\ln$ donne $\ln\left(\dfrac{a_1 + \dots + a_n}{n}\right) \ge \dfrac{\ln a_1 + \dots + \ln a_n}{n}$. Donc $\sqrt[n]{a_1a_2 \cdots a_n} \le \dfrac{a_1 + \dots + a_n}{n}$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Prouver l\'existence et l\'unicité d\'une solution',
        example: r`Montrer que l'équation $x^5 - 3x + 1 = 0$ a exactement une solution dans $]0 ; 1[$.`,
        steps: [
          r`**Existence.** $f(x) = x^5 - 3x + 1$ est continue sur $[0 ; 1]$, $f(0) = 1 > 0$ et $f(1) = -1 < 0$. D'après le TVI, $f$ s'annule dans $]0 ; 1[$.`,
          r`**Variations.** $f'(x) = 5x^4 - 3$ s'annule en $x_1 = \left(\frac{3}{5}\right)^{1/4} \approx 0{,}88$. $f$ est strictement décroissante sur $[0 ; x_1]$, puis strictement croissante sur $[x_1 ; 1]$.`,
          r`**Unicité.** Sur $[x_1 ; 1]$, $f(x) \le f(1) < 0$ : pas de solution. Sur $[0 ; x_1]$, $f$ est strictement décroissante : au plus une solution.`,
          r`**Conclusion.** Il y a exactement une solution. La dichotomie donne $c \approx 0{,}335$.`
        ]
      },
      {
        title: 'Méthode : Montrer qu\'une limite n\'existe pas, ou prolonger par continuité',
        example: r`Montrer que $f(x) = \cos\frac{1}{x}$ n'a pas de limite en $0$, mais que $g(x) = x\cos\frac{1}{x}$ se prolonge par continuité en $0$.`,
        steps: [
          r`**Choisir deux suites.** $x_n = \dfrac{1}{2n\pi}$ et $y_n = \dfrac{1}{(2n + 1)\pi}$ tendent vers $0$.`,
          r`**Calculer les images.** $f(x_n) = \cos(2n\pi) = 1$ et $f(y_n) = \cos\big((2n + 1)\pi\big) = -1$.`,
          r`**Conclure pour $f$.** Si $f$ avait une limite en $0$, ces deux suites d'images auraient la même limite. Donc $f$ n'a pas de limite en $0$.`,
          r`**Conclure pour $g$.** $|g(x)| \le |x|$, donc $g(x) \to 0$ par encadrement. On pose $g(0) = 0$.`
        ]
      },
      {
        title: 'Méthode : Démontrer une inégalité',
        example: r`Montrer que, pour tout $x > 0$, $\dfrac{x}{1 + x} < \ln(1 + x) < x$.`,
        steps: [
          r`**Choisir l'outil.** L'expression $\ln(1 + x) = \ln(1 + x) - \ln 1$ est un accroissement : on utilise le TAF. (Autres pistes : étudier une différence, ou la convexité.)`,
          r`**Appliquer le TAF.** Avec $f(t) = \ln(1 + t)$ sur $[0 ; x]$, il existe $c \in\ ]0 ; x[$ tel que $\ln(1 + x) = \dfrac{x}{1 + c}$.`,
          r`**Encadrer.** $0 < c < x$, donc $\dfrac{1}{1 + x} < \dfrac{1}{1 + c} < 1$.`,
          r`**Conclure.** On multiplie par $x > 0$ : $\dfrac{x}{1 + x} < \ln(1 + x) < x$. Contrôle pour $x = 1$ : $0{,}5 < 0{,}693 < 1$.`
        ]
      },
      {
        title: 'Méthode : Calculer une dérivée n-ième',
        example: r`Calculer $h^{(n)}(x)$ pour $h(x) = (x^2 + 1)e^{2x}$, puis $g^{(n)}(x)$ pour $g(x) = \dfrac{1}{x^2 - 1}$.`,
        steps: [
          r`**Repérer un produit avec un polynôme.** Les dérivées de $x^2 + 1$ sont $2x$, $2$, puis $0$. Celles de $e^{2x}$ sont $2^ke^{2x}$.`,
          r`**Appliquer Leibniz.** $h^{(n)}(x) = (x^2 + 1)2^ne^{2x} + n \times 2x \times 2^{n-1}e^{2x} + \dfrac{n(n-1)}{2} \times 2 \times 2^{n-2}e^{2x}$.`,
          r`**Réduire.** $h^{(n)}(x) = 2^{n-2}\big(4x^2 + 4nx + n^2 - n + 4\big)e^{2x}$. Contrôle pour $n = 0$ : $\frac{1}{4}(4x^2 + 4)e^{2x} = h(x)$.`,
          r`**Pour une fraction : décomposer.** $g(x) = \dfrac{1}{2}\left(\dfrac{1}{x - 1} - \dfrac{1}{x + 1}\right)$.`,
          r`**Conclure pour $g$.** $g^{(n)}(x) = \dfrac{(-1)^nn!}{2}\left(\dfrac{1}{(x - 1)^{n+1}} - \dfrac{1}{(x + 1)^{n+1}}\right)$.`
        ]
      },
      {
        title: 'Méthode : Simplifier une expression avec arctan ou arcsin',
        example: r`Simplifier $\varphi(x) = \arctan x + \arctan\frac{1}{x}$ pour $x \neq 0$.`,
        steps: [
          r`**Dériver.** $\varphi'(x) = \dfrac{1}{1 + x^2} - \dfrac{1}{x^2} \times \dfrac{1}{1 + \frac{1}{x^2}} = \dfrac{1}{1 + x^2} - \dfrac{1}{x^2 + 1} = 0$.`,
          r`**Travailler sur chaque intervalle.** $\varphi$ est constante sur $]0 ; +\infty[$ et sur $]-\infty ; 0[$, séparément.`,
          r`**Calculer une valeur.** $\varphi(1) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$. Comme $\varphi$ est impaire, $\varphi(-1) = -\frac{\pi}{2}$.`,
          r`**Conclure.** $\varphi(x) = \frac{\pi}{2}$ si $x > 0$ et $\varphi(x) = -\frac{\pi}{2}$ si $x < 0$.`
        ]
      }
    ],
    traps: [
      r`Dérivable entraîne continue, mais pas l'inverse : $|x|$ en $0$.`,
      r`Le TVI et le lien entre signe de $f'$ et variations exigent un **intervalle**.`,
      r`Le théorème des bornes atteintes exige un **segment**. Continue ne veut pas dire uniformément continue.`,
      r`Une seule suite ne prouve pas une limite. Il faut toutes les suites, ou une majoration.`,
      r`$f'(c) = 0$ ne donne pas toujours un extremum, et un extremum au bord ne donne pas $f'(c) = 0$.`,
      r`$\arcsin(\sin x) = x$ et $\arctan(\tan x) = x$ seulement dans le bon intervalle : $\arctan\left(\tan\frac{3\pi}{4}\right) = -\frac{\pi}{4}$.`,
      r`$\sin^{-1}$ d'une calculatrice désigne $\arcsin$, et non $\frac{1}{\sin}$.`,
      r`Dans la règle de L'Hôpital, vérifier d'abord la forme $\frac{0}{0}$, puis que $\frac{f'}{g'}$ a une limite.`
    ],
    recap: [
      r`$f$ continue en $x_0$ : $f(x) \to f(x_0)$, ou encore $x_n \to x_0$ entraîne $f(x_n) \to f(x_0)$.`,
      r`TVI : une fonction continue sur un intervalle prend toutes les valeurs intermédiaires.`,
      r`Continue et strictement monotone sur un intervalle : bijection sur son image.`,
      r`Sur un segment, une fonction continue atteint ses bornes et est uniformément continue.`,
      r`Rolle : $f(a) = f(b)$ donne $f'(c) = 0$. TAF : $f(b) - f(a) = f'(c)(b - a)$.`,
      r`Leibniz : $(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k}f^{(k)}g^{(n-k)}$.`,
      r`$\arcsin' = \frac{1}{\sqrt{1 - x^2}}$, $\ \arctan' = \frac{1}{1 + x^2}$.`,
      r`$\cosh^2x - \sinh^2x = 1$, $\ \cosh' = \sinh$, $\ \sinh' = \cosh$.`,
      r`$f$ convexe $\iff f'$ croissante $\iff f'' \ge 0$ : courbe sous ses cordes, au-dessus de ses tangentes.`
    ],
    flashcards: [
      { q: r`Énoncer la caractérisation de la continuité en $x_0$ par les suites.`, a: r`Pour toute suite $(x_n)$ de $I$ qui tend vers $x_0$, $f(x_n) \to f(x_0)$.` },
      { q: r`Énoncer le théorème des valeurs intermédiaires.`, a: r`Si $f$ est continue sur $[a ; b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, il existe $c \in [a ; b]$ tel que $f(c) = k$.` },
      { q: r`Que dit le théorème des bornes atteintes ?`, a: r`Une fonction continue sur un segment est bornée et atteint son minimum et son maximum : $f([a ; b]) = [m ; M]$.` },
      { q: r`Définir la continuité uniforme sur $I$.`, a: r`$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x, y \in I,\ |x - y| \le \delta \implies |f(x) - f(y)| \le \varepsilon$.` },
      { q: r`Énoncer le théorème de Heine.`, a: r`Toute fonction continue sur un segment y est uniformément continue.` },
      { q: r`Énoncer le théorème de la bijection.`, a: r`Si $f$ est continue et strictement monotone sur un intervalle $I$, elle est bijective de $I$ sur l'intervalle $f(I)$, et $f^{-1}$ est continue, de même sens de variation.` },
      { q: r`Énoncer le théorème des accroissements finis.`, a: r`Si $f$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$, il existe $c \in\ ]a ; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.` },
      { q: r`Énoncer la formule de Leibniz.`, a: r`$(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k}f^{(k)}g^{(n-k)}$.` },
      { q: r`Écrire avec des quantificateurs $\lim_{x \to +\infty} f(x) = +\infty$.`, a: r`$\forall M \in \mathbb{R},\ \exists A \in \mathbb{R},\ \forall x \in I,\ x \ge A \implies f(x) \ge M$.` },
      { q: r`Donner la dérivée de $\arcsin$, $\arccos$ et $\arctan$.`, a: r`$\frac{1}{\sqrt{1 - x^2}}$ et $\frac{-1}{\sqrt{1 - x^2}}$ sur $]-1 ; 1[$ ; $\frac{1}{1 + x^2}$ sur $\mathbb{R}$.` },
      { q: r`Définir $\cosh$ et $\sinh$ et donner la relation qui les lie.`, a: r`$\cosh x = \frac{e^x + e^{-x}}{2}$, $\sinh x = \frac{e^x - e^{-x}}{2}$ et $\cosh^2x - \sinh^2x = 1$.` },
      { q: r`Où se trouve la courbe d'une fonction convexe et dérivable par rapport à ses cordes et à ses tangentes ?`, a: r`Sous ses cordes et au-dessus de ses tangentes.` }
    ]
  };
})();
