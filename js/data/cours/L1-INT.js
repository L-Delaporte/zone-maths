/**
 * Cours L1-INT : intégrale de Riemann, primitives, parties, changement de variable, fractions, sommes de Riemann. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-INT'] = {
    title: r`L1-INT : Intégrale de Riemann sur un segment et techniques de primitivation`,
    domain: 'Analyse Réelle',
    intro: r`On sait calculer l'aire d'un rectangle. Mais comment mesurer l'aire sous une courbe ? On la remplit de rectangles de plus en plus fins, par en dessous et par au-dessus, jusqu'à ce que les deux aires se rejoignent.

**La question du chapitre :** comment calculer cette aire sans refaire ce travail à chaque fois ? Un théorème relie l'aire à la dérivation : il suffit de trouver une **primitive**. Le reste du chapitre donne les techniques pour y arriver, et un tableau pour choisir la bonne.`,
    prerequis: [
      { id: 'L1-CNT', pour: 'continuité, théorème de Heine, dérivées usuelles, arctan et arcsin' },
      { id: 'L1-SUI', pour: 'limite d\'une suite, encadrement' },
      { id: 'L1-CMP', pour: 'décomposition d\'une fraction en éléments simples' }
    ],
    objectives: [
      r`Comprendre comment l'intégrale est construite.`,
      r`Utiliser la linéarité, la relation de Chasles et la croissance pour encadrer une intégrale.`,
      r`Dériver une fonction définie par une intégrale.`,
      r`Choisir et appliquer une technique : primitive directe, parties, changement de variable, éléments simples.`,
      r`Reconnaître une somme de Riemann.`,
      r`Étudier une suite d'intégrales.`
    ],
    keyPoints: [
      {
        title: r`1. Construire l'intégrale avec des rectangles`,
        content: r`:::definition Fonctions en escalier
$\varphi$ est **en escalier** sur $[a ; b]$ s'il existe des points $a = x_0 < x_1 < \dots < x_n = b$ tels que $\varphi$ soit constante, égale à $c_k$, sur chaque intervalle $]x_k ; x_{k+1}[$. On pose
$$\int_a^b \varphi = \sum_{k=0}^{n-1} c_k(x_{k+1} - x_k).$$
:::

C'est une somme d'aires de rectangles, comptées négativement quand $c_k < 0$.

:::idee
Pour une fonction quelconque, on la coince entre deux fonctions en escalier : une en dessous, une au-dessus.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 245" width="420" height="245" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de f entre a et b. Des rectangles sous la courbe dessinent la fonction en escalier φ, des rectangles qui dépassent la courbe dessinent la fonction en escalier ψ. L’écart entre les deux est la réunion de petits rectangles colorés." xmlns="http://www.w3.org/2000/svg"><defs><marker id="inta-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="12" y1="202.1" x2="408" y2="202.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#inta-m)"/><line x1="33.4" y1="218" x2="33.4" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#inta-m)"/><line x1="76.2" y1="198.1" x2="76.2" y2="206.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="365.2" y1="198.1" x2="365.2" y2="206.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><path d="M76.2,202.1 L124.4,202.1 L124.4,123.3 L76.2,123.3 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.3"/><path d="M76.2,123.3 L124.4,123.3 L124.4,103.4 L76.2,103.4 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3"/><path d="M124.4,202.1 L172.5,202.1 L172.5,103.4 L124.4,103.4 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.3"/><path d="M124.4,103.4 L172.5,103.4 L172.5,100.9 L124.4,100.9 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3"/><path d="M172.5,202.1 L220.7,202.1 L220.7,108 L172.5,108 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.3"/><path d="M172.5,108 L220.7,108 L220.7,102.1 L172.5,102.1 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3"/><path d="M220.7,202.1 L268.9,202.1 L268.9,108.8 L220.7,108.8 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.3"/><path d="M220.7,108.8 L268.9,108.8 L268.9,105.6 L220.7,105.6 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3"/><path d="M268.9,202.1 L317,202.1 L317,105.6 L268.9,105.6 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.3"/><path d="M268.9,105.6 L317,105.6 L317,89.2 L268.9,89.2 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3"/><path d="M317,202.1 L365.2,202.1 L365.2,89.2 L317,89.2 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.14" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.3"/><path d="M317,89.2 L365.2,89.2 L365.2,68 L317,68 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.2" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3"/><path d="M60.2,134 L65.5,130.2 L70.9,126.7 L76.2,123.3 L81.6,120.1 L86.9,117.2 L92.3,114.5 L97.6,112 L103,109.8 L108.3,107.8 L113.7,106.1 L119,104.6 L124.4,103.4 L129.7,102.5 L135.1,101.7 L140.4,101.2 L145.8,101 L151.1,100.9 L156.5,101 L161.8,101.2 L167.2,101.6 L172.5,102.1 L177.9,102.7 L183.2,103.4 L188.6,104.1 L193.9,104.9 L199.3,105.6 L204.6,106.3 L210,107 L215.4,107.5 L220.7,108 L226.1,108.4 L231.4,108.7 L236.8,108.8 L242.1,108.7 L247.5,108.5 L252.8,108 L258.2,107.4 L263.5,106.6 L268.9,105.6 L274.2,104.5 L279.6,103.1 L284.9,101.5 L290.3,99.8 L295.6,98 L301,95.9 L306.3,93.8 L311.7,91.5 L317,89.2 L322.4,86.8 L327.7,84.4 L333.1,81.9 L338.4,79.4 L343.8,77 L349.1,74.6 L354.5,72.3 L359.8,70.1 L365.2,68 L370.5,66.1 L375.9,64.3 L381.2,62.7" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2.6"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="76.2" y="220.1" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">a</text><text x="365.2" y="220.1" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">b</text><text x="385.9" y="67.7" fill="var(--text-main, #0f172a)">f</text><text x="196.6" y="157.1" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="17">φ</text><text x="100.3" y="90.8" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="17">ψ</text></g></svg>

:::definition Fonction intégrable
Une fonction $f$ **bornée** sur $[a ; b]$ est **intégrable** si, pour tout $\varepsilon > 0$, il existe deux fonctions en escalier $\varphi$ et $\psi$ telles que
$$\varphi \le f \le \psi \quad \text{et} \quad \int_a^b (\psi - \varphi) \le \varepsilon.$$
Son intégrale $\displaystyle\int_a^b f$ est alors le seul réel compris entre toutes les intégrales $\displaystyle\int_a^b \varphi$ et toutes les intégrales $\displaystyle\int_a^b \psi$.
:::

:::theoreme
Les fonctions **continues**, continues par morceaux, ou **monotones** sur $[a ; b]$ sont intégrables.
:::

:::demonstration pour $f$ croissante
1. On coupe $[a ; b]$ en $n$ morceaux égaux : $x_k = a + k\dfrac{b - a}{n}$.
2. Sur $[x_k ; x_{k+1}[$, on prend $\varphi = f(x_k)$ et $\psi = f(x_{k+1})$. Comme $f$ est croissante, $\varphi \le f \le \psi$.
3. L'écart est $\dfrac{b - a}{n}\displaystyle\sum_{k=0}^{n-1} \big(f(x_{k+1}) - f(x_k)\big) = \frac{(b - a)(f(b) - f(a))}{n}$.
4. Il tend vers $0$ quand $n \to +\infty$ : $f$ est intégrable.
:::

:::demonstration pour $f$ continue
1. Soit $\varepsilon > 0$. D'après le théorème de Heine, il existe $\delta > 0$ tel que $|f(x) - f(y)| \le \varepsilon$ dès que $|x - y| \le \delta$.
2. On coupe $[a ; b]$ en morceaux de longueur au plus $\delta$. Sur chaque morceau, on prend pour $\varphi$ le minimum de $f$ et pour $\psi$ son maximum.
3. Alors $\psi - \varphi \le \varepsilon$ partout, donc $\displaystyle\int_a^b (\psi - \varphi) \le \varepsilon(b - a)$, qui est aussi petit que l'on veut.
:::

:::contre-exemple
La fonction qui vaut $1$ sur les rationnels et $0$ sur les irrationnels n'est pas intégrable sur $[0 ; 1]$. Tout intervalle contient des rationnels et des irrationnels, donc $\varphi \le 0$ et $\psi \ge 1$ (sauf peut-être en un nombre fini de points) : l'écart ne descend jamais sous $1$.
:::`
      },
      {
        title: r`2. Les propriétés de l'intégrale`,
        content: r`Dans cette partie, $f$ et $g$ sont intégrables sur $[a ; b]$.

:::theoreme
• **Linéarité** : $\displaystyle\int_a^b (\lambda f + \mu g) = \lambda\int_a^b f + \mu\int_a^b g$.
• **Chasles** : $\displaystyle\int_a^c f = \int_a^b f + \int_b^c f$.
• **Croissance** (si $a \le b$) : si $f \le g$, alors $\displaystyle\int_a^b f \le \int_a^b g$. En particulier, si $f \ge 0$, son intégrale est positive ou nulle.
• **Valeur absolue** (si $a \le b$) : $\left|\displaystyle\int_a^b f\right| \le \int_a^b |f|$.

On convient que $\displaystyle\int_b^a f = -\int_a^b f$ et $\displaystyle\int_a^a f = 0$.
:::

:::demonstration de la linéarité et de la croissance
1. **Escaliers.** Pour des fonctions en escalier, on prend des points de coupure communs. Les propriétés sont alors celles des sommes finies.
2. **Somme.** Soit $\varepsilon > 0$, $\varphi_1 \le f \le \psi_1$ et $\varphi_2 \le g \le \psi_2$ avec des écarts d'au plus $\varepsilon$. Alors $\varphi_1 + \varphi_2 \le f + g \le \psi_1 + \psi_2$, avec un écart d'au plus $2\varepsilon$ : $f + g$ est intégrable.
3. $\int (f + g)$ et $\int f + \int g$ sont tous deux compris entre $\int (\varphi_1 + \varphi_2)$ et $\int (\psi_1 + \psi_2)$. Leur différence est au plus $2\varepsilon$, pour tout $\varepsilon$ : ils sont égaux.
4. **Produit par $\lambda$.** On multiplie l'encadrement par $\lambda$ ; si $\lambda < 0$, $\varphi$ et $\psi$ échangent leurs rôles.
5. **Croissance.** Si $h \ge 0$, la fonction nulle est en escalier et reste sous $h$. Donc $\int_a^b h \ge 0$. On applique cela à $h = g - f$.
:::

:::exemple Encadrer sans calculer
Pour $x \in [0 ; 1]$, $\dfrac{1}{2} \le \dfrac{1}{1 + x^4} \le 1$. Donc $\dfrac{1}{2} \le \displaystyle\int_0^1 \frac{dx}{1 + x^4} \le 1$.
:::

:::theoreme Stricte positivité
Si $a < b$, $f$ **continue**, $f \ge 0$ sur $[a ; b]$ et $\displaystyle\int_a^b f = 0$, alors $f = 0$ sur $[a ; b]$.
:::

:::demonstration
1. Par contraposée, supposons $f(c) > 0$ pour un $c \in [a ; b]$.
2. Par continuité, $f(x) \ge \dfrac{f(c)}{2}$ sur un segment contenant $c$, de longueur $\eta > 0$.
3. Donc $\displaystyle\int_a^b f \ge \eta \times \frac{f(c)}{2} > 0$.
:::

:::attention
Il faut les deux hypothèses. $\displaystyle\int_0^{2\pi} \sin t\,dt = 0$, mais $\sin$ change de signe. Une fonction nulle sauf en un point a une intégrale nulle, mais n'est pas continue.
:::

:::definition Valeur moyenne
Si $a < b$, la **valeur moyenne** de $f$ sur $[a ; b]$ est $\dfrac{1}{b - a}\displaystyle\int_a^b f$.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 245" width="380" height="245" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de f entre a et b et rectangle de même base, dont la hauteur est la valeur moyenne de f. Les deux ont la même aire. La courbe coupe le haut du rectangle au point d’abscisse c." xmlns="http://www.w3.org/2000/svg"><defs><marker id="intb-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><path d="M105.3,204.2 L105.3,167.5 L110.9,166.2 L116.5,164.8 L122.2,163.3 L127.8,161.6 L133.4,159.8 L139.1,157.9 L144.7,155.9 L150.3,153.7 L156,151.5 L161.6,149 L167.2,146.5 L172.8,143.8 L178.5,141.1 L184.1,138.2 L189.7,135.1 L195.4,132 L201,128.7 L206.6,125.3 L212.3,121.7 L217.9,118.1 L223.5,114.3 L229.2,110.4 L234.8,106.3 L240.4,102.2 L246,97.9 L251.7,93.5 L257.3,88.9 L262.9,84.3 L268.6,79.5 L274.2,74.6 L279.8,69.5 L285.5,64.4 L291.1,59.1 L296.7,53.7 L302.4,48.1 L308,42.5 L313.6,36.7 L319.2,30.8 L324.9,24.7 L330.5,18.5 L330.5,204.2 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.16" stroke="none"/><path d="M105.3,204.2 L330.5,204.2 L330.5,109.7 L105.3,109.7 Z" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="2"/><line x1="46" y1="204.2" x2="372" y2="204.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#intb-m)"/><line x1="69.7" y1="220" x2="69.7" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#intb-m)"/><line x1="105.3" y1="200.2" x2="105.3" y2="208.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="330.5" y1="200.2" x2="330.5" y2="208.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="65.7" y1="109.7" x2="73.7" y2="109.7" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="69.7" y1="109.7" x2="105.3" y2="109.7" stroke="var(--fig-orange, #b45309)" stroke-width="1" stroke-dasharray="5 4"/><line x1="230.1" y1="204.2" x2="230.1" y2="109.7" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.3" stroke-dasharray="5 4"/><path d="M87.5,170.7 L91.8,170.1 L96.1,169.3 L100.4,168.5 L104.7,167.6 L109,166.7 L113.3,165.6 L117.6,164.5 L121.9,163.4 L126.2,162.1 L130.5,160.8 L134.8,159.4 L139.1,157.9 L143.4,156.4 L147.7,154.8 L152,153.1 L156.2,151.3 L160.5,149.5 L164.8,147.6 L169.1,145.6 L173.4,143.6 L177.7,141.4 L182,139.2 L186.3,137 L190.6,134.6 L194.9,132.2 L199.2,129.7 L203.5,127.2 L207.8,124.5 L212.1,121.8 L216.4,119 L220.7,116.2 L225,113.3 L229.3,110.3 L233.6,107.2 L237.9,104 L242.2,100.8 L246.5,97.5 L250.8,94.2 L255.1,90.7 L259.4,87.2 L263.7,83.6 L268,80 L272.3,76.3 L276.6,72.5 L280.9,68.6 L285.2,64.6 L289.5,60.6 L293.8,56.5 L298.1,52.4 L302.4,48.1 L306.7,43.8 L310.9,39.4 L315.2,35 L319.5,30.4 L323.8,25.8 L328.1,21.2 L332.4,16.4 L336.7,11.6 L341,6.7 L345.3,1.7" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><circle cx="230.1" cy="109.7" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="105.3" y="222.2" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">a</text><text x="330.5" y="222.2" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">b</text><text x="61.7" y="114.7" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">f(c)</text><text x="230.1" y="223.2" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">c</text><text x="348.3" y="7.7" fill="var(--fig-bleu, #2563eb)">f</text></g></svg>

:::theoreme Formule de la moyenne
Si $f$ est continue sur $[a ; b]$ avec $a < b$, il existe $c \in [a ; b]$ tel que $\dfrac{1}{b - a}\displaystyle\int_a^b f = f(c)$.
:::

:::demonstration
Soient $m$ et $M$ le minimum et le maximum de $f$. On intègre $m \le f \le M$, puis on divise par $b - a$ : la valeur moyenne est entre $m$ et $M$. D'après le théorème des valeurs intermédiaires, $f$ prend cette valeur.
:::`
      },
      {
        title: r`3. Le lien entre intégrale et primitive`,
        content: r`:::definition
$F$ est une **primitive** de $f$ sur un intervalle $I$ si $F' = f$ sur $I$. Deux primitives de $f$ sur $I$ diffèrent d'une constante.
:::

:::theoreme Théorème fondamental de l'analyse
Soit $f$ **continue** sur un intervalle $I$ et $a \in I$.
1. La fonction $F(x) = \displaystyle\int_a^x f(t)\,dt$ est la primitive de $f$ qui s'annule en $a$. En particulier, $F' = f$.
2. Pour toute primitive $G$ de $f$ : $\displaystyle\int_a^b f(t)\,dt = \big[G(t)\big]_a^b = G(b) - G(a)$.
:::

:::demonstration
1. Soit $x \in I$ et $h \neq 0$. Par Chasles, $\dfrac{F(x + h) - F(x)}{h} - f(x) = \dfrac{1}{h}\displaystyle\int_x^{x+h} \big(f(t) - f(x)\big)\,dt$.
2. Soit $\varepsilon > 0$. Comme $f$ est continue en $x$, $|f(t) - f(x)| \le \varepsilon$ dès que $t$ est assez proche de $x$.
3. Pour $h$ assez petit, le membre de droite est donc au plus $\varepsilon$ en valeur absolue. Ainsi $F'(x) = f(x)$.
4. Si $G$ est une autre primitive, $G - F$ est constante sur $I$. Donc $G(b) - G(a) = F(b) - F(a) = \displaystyle\int_a^b f$.
:::

:::exemple
$\displaystyle\int_1^3 x^2\,dx = \left[\frac{x^3}{3}\right]_1^3 = 9 - \frac{1}{3} = \frac{26}{3}$.
:::

:::attention La continuité est indispensable
Écrire $\displaystyle\int_{-1}^{1} \frac{dx}{x^2} = \left[-\frac{1}{x}\right]_{-1}^{1} = -2$ est faux : une fonction positive aurait une intégrale négative. La fonction n'est pas définie en $0$, ni bornée.
:::

:::propriete Quand les bornes dépendent de $x$
Si $f$ est continue et si $u$ et $v$ sont dérivables, la fonction $H(x) = \displaystyle\int_{u(x)}^{v(x)} f(t)\,dt$ est dérivable et
$$H'(x) = v'(x)f\big(v(x)\big) - u'(x)f\big(u(x)\big).$$
:::

:::demonstration
Si $F$ est une primitive de $f$, alors $H = F \circ v - F \circ u$. On dérive ces composées.
:::

:::exemple
$H(x) = \displaystyle\int_x^{2x} \frac{dt}{1 + t^4}$. On ne sait pas calculer simplement cette intégrale, mais $H'(x) = \dfrac{2}{1 + 16x^4} - \dfrac{1}{1 + x^4}$.
:::

:::question Quelle est la dérivée de $x \mapsto \displaystyle\int_0^{x^2} \cos(t^2)\,dt$ ?
$2x\cos(x^4)$ : on remplace $t$ par $x^2$ et on multiplie par la dérivée de $x^2$.
:::`
      },
      {
        title: r`4. Primitives usuelles : que faire devant une intégrale ?`,
        content: r`:::propriete Primitives à connaître
$C$ est une constante réelle. Chaque formule est valable sur un **intervalle**.

| Fonction | Primitives | Intervalle |
|:---|:---|:---|
| $x^{\alpha}$, $\alpha \neq -1$ | $\frac{x^{\alpha+1}}{\alpha + 1} + C$ | $]0 ; +\infty[$ |
| $\frac{1}{x}$ | $\ln\lvert x\rvert + C$ | $]-\infty ; 0[$ ou $]0 ; +\infty[$ |
| $e^{ax}$, $a \neq 0$ | $\frac{1}{a}e^{ax} + C$ | $\mathbb{R}$ |
| $\cos x$ | $\sin x + C$ | $\mathbb{R}$ |
| $\sin x$ | $-\cos x + C$ | $\mathbb{R}$ |
| $\frac{1}{\cos^2x}$ | $\tan x + C$ | $\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$ |
| $\frac{1}{1 + x^2}$ | $\arctan x + C$ | $\mathbb{R}$ |
| $\frac{1}{\sqrt{1 - x^2}}$ | $\arcsin x + C$ | $]-1 ; 1[$ |
| $\cosh x$ | $\sinh x + C$ | $\mathbb{R}$ |
| $\sinh x$ | $\cosh x + C$ | $\mathbb{R}$ |
:::

Si $\alpha$ est un entier positif, la première formule est valable sur $\mathbb{R}$.

:::propriete Reconnaître une fonction composée

| Forme | Primitives |
|:---|:---|
| $u'e^u$ | $e^u + C$ |
| $\frac{u'}{u}$, $u$ ne s'annule pas | $\ln\lvert u\rvert + C$ |
| $u'u^{\alpha}$, $\alpha \neq -1$ | $\frac{u^{\alpha+1}}{\alpha + 1} + C$ |
| $\frac{u'}{1 + u^2}$ | $\arctan u + C$ |
:::

:::exemple
• $\dfrac{x}{x^2 + 1} = \dfrac{1}{2} \times \dfrac{2x}{x^2 + 1}$ : primitives $\dfrac{1}{2}\ln(x^2 + 1) + C$.
• $\tan x = -\dfrac{-\sin x}{\cos x}$ : primitives $-\ln|\cos x| + C$ sur $\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$.
:::

:::methode Choisir une technique

| Ce que l'on voit | À essayer |
|:---|:---|
| $u'$ à côté d'une fonction de $u$ | forme composée |
| polynôme fois $e^x$, $\sin$, $\cos$, $\ln$, $\arctan$ | intégration par parties |
| quotient de deux polynômes | éléments simples |
| une expression de $e^x$ | $t = e^x$ |
| $\sqrt{1 - x^2}$ | $x = \sin t$ |
| $\cos^p x\sin^q x$, avec $p$ ou $q$ impair | $t = \sin x$ ou $t = \cos x$ |
| $\cos^p x\sin^q x$, avec $p$ et $q$ pairs | linéarisation |
:::

:::exemple Linéarisation
$\cos^2x = \dfrac{1 + \cos 2x}{2}$, donc $\displaystyle\int_0^{\pi/2} \cos^2x\,dx = \left[\frac{x}{2} + \frac{\sin 2x}{4}\right]_0^{\pi/2} = \frac{\pi}{4}$.
:::`
      },
      {
        title: r`5. Intégration par parties`,
        content: r`:::idee
On fait passer la dérivée d'un facteur sur l'autre, dans l'espoir d'obtenir une intégrale plus simple.
:::

:::theoreme
Si $u$ et $v$ sont de classe $C^1$ sur $[a ; b]$ :
$$\int_a^b u'(t)v(t)\,dt = \big[u(t)v(t)\big]_a^b - \int_a^b u(t)v'(t)\,dt.$$
:::

:::demonstration
$(uv)' = u'v + uv'$ est continue. On l'intègre entre $a$ et $b$ : $\big[uv\big]_a^b = \displaystyle\int_a^b u'v + \int_a^b uv'$.
:::

:::exemple
$\displaystyle\int_0^1 xe^x\,dx = \big[xe^x\big]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1$. On a dérivé $x$, qui disparaît, et primitivé $e^x$.
:::

**Que dériver ?** On dérive en priorité ce qui devient plus simple : d'abord $\ln$ et $\arctan$, puis les polynômes. On primitive l'exponentielle, le sinus et le cosinus.

:::exemple Un facteur caché
Pour $\ln x$, on écrit $\ln x = 1 \times \ln x$, on primitive $1$ et on dérive $\ln$. Sur $]0 ; +\infty[$ :
$$\int \ln x\,dx = x\ln x - \int x \times \frac{1}{x}\,dx = x\ln x - x + C.$$
:::

:::question Comment calculer $\displaystyle\int_0^{\pi} e^x\sin x\,dx$ ?
On intègre deux fois par parties, toujours en primitivant $e^x$. On retombe sur l'intégrale $I$ de départ : $I = \big[e^x\sin x - e^x\cos x\big]_0^{\pi} - I$. Donc $2I = e^{\pi} + 1$ et $I = \dfrac{e^{\pi} + 1}{2}$.
:::`
      },
      {
        title: r`6. Changement de variable`,
        content: r`:::theoreme
Si $\varphi$ est de classe $C^1$ sur $[\alpha ; \beta]$ et si $f$ est continue sur un intervalle qui contient toutes les valeurs de $\varphi$ :
$$\int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,dx = \int_{\alpha}^{\beta} f\big(\varphi(t)\big)\varphi'(t)\,dt.$$
:::

En pratique, on pose $x = \varphi(t)$ et on change **trois** choses : la fonction, l'élément $dx = \varphi'(t)\,dt$ et les bornes.

:::demonstration
Soit $F$ une primitive de $f$. Alors $(F \circ \varphi)' = (f \circ \varphi)\varphi'$. Les deux membres valent donc $F\big(\varphi(\beta)\big) - F\big(\varphi(\alpha)\big)$.
:::

:::exemple L'aire d'un quart de disque
Dans $\displaystyle\int_0^1 \sqrt{1 - x^2}\,dx$, on pose $x = \sin t$ avec $t \in \left[0 ; \frac{\pi}{2}\right]$. Alors $dx = \cos t\,dt$ et $\sqrt{1 - \sin^2t} = \cos t$, car $\cos t \ge 0$. On obtient $\displaystyle\int_0^{\pi/2} \cos^2t\,dt = \frac{\pi}{4}$.
:::

:::corollaire Parité et périodicité
Soit $f$ continue.
• Si $f$ est **paire** : $\displaystyle\int_{-a}^{a} f = 2\int_0^a f$. Si $f$ est **impaire** : $\displaystyle\int_{-a}^{a} f = 0$.
• Si $f$ est de période $T$, $\displaystyle\int_a^{a+T} f$ ne dépend pas de $a$.
:::

:::demonstration
1. **Parité.** On pose $x = -t$ : $\displaystyle\int_{-a}^{0} f(x)\,dx = \int_0^a f(-t)\,dt$. C'est $\displaystyle\int_0^a f$ si $f$ est paire, et l'opposé si $f$ est impaire.
2. **Période.** La dérivée de $a \mapsto \displaystyle\int_a^{a+T} f$ est $f(a + T) - f(a) = 0$ : la fonction est constante.
:::

:::exemple
$\displaystyle\int_{-1}^{1} x^3\cos x\,dx = 0$ : la fonction est impaire. Aucun calcul n'est nécessaire.
:::`
      },
      {
        title: r`7. Primitives des fractions rationnelles`,
        content: r`On sait primitiver n'importe quelle fraction de polynômes : on la décompose en **éléments simples** (chapitre L1-CMP), puis on traite chaque morceau.

:::propriete Les morceaux

| Morceau | Primitives sur un intervalle |
|:---|:---|
| $\frac{1}{x - a}$ | $\ln\lvert x - a\rvert + C$ |
| $\frac{1}{(x - a)^n}$, $n \ge 2$ | $\frac{-1}{(n - 1)(x - a)^{n-1}} + C$ |
| $\frac{1}{(x - p)^2 + q^2}$, $q > 0$ | $\frac{1}{q}\arctan\left(\frac{x - p}{q}\right) + C$ |
:::

:::exemple Deux racines réelles
$\dfrac{1}{x^2 - 1} = \dfrac{1}{2}\left(\dfrac{1}{x - 1} - \dfrac{1}{x + 1}\right)$. Les primitives sont $\dfrac{1}{2}\ln\left|\dfrac{x - 1}{x + 1}\right| + C$, sur chacun des intervalles $]-\infty ; -1[$, $]-1 ; 1[$ et $]1 ; +\infty[$.
:::

:::exemple Pas de racine réelle
On écrit la forme canonique : $x^2 + 2x + 5 = (x + 1)^2 + 4$. Sur $\mathbb{R}$, les primitives de $\dfrac{1}{x^2 + 2x + 5}$ sont donc $\dfrac{1}{2}\arctan\left(\dfrac{x + 1}{2}\right) + C$.
:::

:::question Quelle est la première chose à faire devant $\dfrac{x^3}{x^2 - 1}$ ?
Une division euclidienne, car le degré du numérateur est trop grand : $\dfrac{x^3}{x^2 - 1} = x + \dfrac{x}{x^2 - 1}$. Le second terme est de la forme $\dfrac{1}{2} \times \dfrac{u'}{u}$.
:::`
      },
      {
        title: r`8. Sommes de Riemann et valeurs approchées`,
        content: r`:::theoreme
Si $f$ est continue sur $[a ; b]$, alors, quand $n \to +\infty$ :
$$\frac{b - a}{n}\sum_{k=0}^{n-1} f\left(a + k\frac{b - a}{n}\right) \longrightarrow \int_a^b f.$$
Le résultat est le même avec $k$ allant de $1$ à $n$. Sur $[0 ; 1]$, la somme s'écrit $\dfrac{1}{n}\displaystyle\sum_{k=1}^{n} f\left(\frac{k}{n}\right)$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 230" width="420" height="230" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux dessins de la même courbe décroissante, recouverte par des rectangles dont le coin en haut à gauche est sur la courbe. Avec 4 rectangles, l’excès d’aire est visible. Avec 12 rectangles, il est beaucoup plus petit." xmlns="http://www.w3.org/2000/svg"><defs><marker id="intc-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><path d="M23.6,179.9 L64,179.9 L64,29.5 L23.6,29.5 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M64,179.9 L104.4,179.9 L104.4,55.6 L64,55.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M104.4,179.9 L144.8,179.9 L144.8,98.2 L104.4,98.2 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M144.8,179.9 L185.2,179.9 L185.2,127.9 L144.8,127.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><line x1="8" y1="179.9" x2="206" y2="179.9" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#intc-m)"/><line x1="23.6" y1="194" x2="23.6" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#intc-m)"/><path d="M23.6,29.5 L26.5,29.7 L29.4,30.1 L32.2,30.9 L35.1,32 L38,33.4 L40.8,35 L43.7,36.9 L46.6,39 L49.4,41.4 L52.3,43.9 L55.2,46.6 L58,49.4 L60.9,52.3 L63.8,55.3 L66.6,58.4 L69.5,61.6 L72.4,64.7 L75.2,67.9 L78.1,71.1 L80.9,74.2 L83.8,77.4 L86.7,80.5 L89.5,83.5 L92.4,86.5 L95.3,89.4 L98.1,92.2 L101,95 L103.9,97.7 L106.7,100.3 L109.6,102.9 L112.5,105.4 L115.3,107.7 L118.2,110 L121.1,112.3 L123.9,114.4 L126.8,116.5 L129.7,118.5 L132.5,120.4 L135.4,122.3 L138.3,124.1 L141.1,125.8 L144,127.5 L146.9,129 L149.7,130.6 L152.6,132.1 L155.5,133.5 L158.3,134.9 L161.2,136.2 L164.1,137.4 L166.9,138.7 L169.8,139.8 L172.7,141 L175.5,142.1 L178.4,143.1 L181.3,144.1 L184.1,145.1 L187,146 L189.8,146.9 L192.7,147.8 L195.6,148.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><path d="M229.6,179.9 L243.1,179.9 L243.1,29.5 L229.6,29.5 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M243.1,179.9 L256.6,179.9 L256.6,32.9 L243.1,32.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M256.6,179.9 L270,179.9 L270,42.4 L256.6,42.4 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M270,179.9 L283.5,179.9 L283.5,55.6 L270,55.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M283.5,179.9 L296.9,179.9 L296.9,70.4 L283.5,70.4 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M296.9,179.9 L310.4,179.9 L310.4,84.9 L296.9,84.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M310.4,179.9 L323.9,179.9 L323.9,98.2 L310.4,98.2 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M323.9,179.9 L337.3,179.9 L337.3,109.8 L323.9,109.8 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M337.3,179.9 L350.8,179.9 L350.8,119.6 L337.3,119.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M350.8,179.9 L364.2,179.9 L364.2,127.9 L350.8,127.9 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M364.2,179.9 L377.7,179.9 L377.7,134.8 L364.2,134.8 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><path d="M377.7,179.9 L391.2,179.9 L391.2,140.6 L377.7,140.6 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.18" stroke="var(--fig-orange, #b45309)" stroke-width="1.1"/><line x1="214" y1="179.9" x2="412" y2="179.9" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#intc-m)"/><line x1="229.6" y1="194" x2="229.6" y2="6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#intc-m)"/><path d="M229.6,29.5 L232.5,29.7 L235.4,30.1 L238.2,30.9 L241.1,32 L244,33.4 L246.8,35 L249.7,36.9 L252.6,39 L255.4,41.4 L258.3,43.9 L261.2,46.6 L264,49.4 L266.9,52.3 L269.8,55.3 L272.6,58.4 L275.5,61.6 L278.4,64.7 L281.2,67.9 L284.1,71.1 L286.9,74.2 L289.8,77.4 L292.7,80.5 L295.5,83.5 L298.4,86.5 L301.3,89.4 L304.1,92.2 L307,95 L309.9,97.7 L312.7,100.3 L315.6,102.9 L318.5,105.4 L321.3,107.7 L324.2,110 L327.1,112.3 L329.9,114.4 L332.8,116.5 L335.7,118.5 L338.5,120.4 L341.4,122.3 L344.3,124.1 L347.1,125.8 L350,127.5 L352.9,129 L355.7,130.6 L358.6,132.1 L361.5,133.5 L364.3,134.9 L367.2,136.2 L370.1,137.4 L372.9,138.7 L375.8,139.8 L378.7,141 L381.5,142.1 L384.4,143.1 L387.3,144.1 L390.1,145.1 L393,146 L395.8,146.9 L398.7,147.8 L401.6,148.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="107" y="205.9" fill="var(--text-main, #0f172a)" text-anchor="middle">n = 4</text><text x="313" y="205.9" fill="var(--text-main, #0f172a)" text-anchor="middle">n = 12</text></g></svg>

:::demonstration
1. On pose $h = \dfrac{b - a}{n}$ et $x_k = a + kh$. L'erreur sur un morceau est $\displaystyle\int_{x_k}^{x_{k+1}} \big(f(t) - f(x_k)\big)\,dt$.
2. Soit $\varepsilon > 0$. D'après le théorème de Heine, pour $n$ assez grand, $|f(t) - f(x_k)| \le \varepsilon$ sur chaque morceau.
3. L'erreur totale est donc au plus $nh\varepsilon = (b - a)\varepsilon$, aussi petite que l'on veut.
:::

:::propriete Taille de l'erreur
Si $|f'| \le K$ sur $[a ; b]$, l'erreur est au plus $\dfrac{K(b - a)^2}{2n}$.
:::

:::demonstration
Sur un morceau, $|f(t) - f(x_k)| \le K(t - x_k)$. L'erreur y est au plus $\displaystyle\int_{x_k}^{x_{k+1}} K(t - x_k)\,dt = \frac{Kh^2}{2}$. On additionne les $n$ morceaux : $\dfrac{nKh^2}{2} = \dfrac{K(b - a)^2}{2n}$.
:::

On fait mieux avec des **trapèzes** : on remplace la hauteur $f(x_k)$ par la moyenne $\dfrac{f(x_k) + f(x_{k+1})}{2}$. Si $f$ est de classe $C^2$, l'erreur est alors de l'ordre de $\dfrac{1}{n^2}$.

:::exemple
Pour $\displaystyle\int_0^1 \frac{dx}{1 + x^2} = \frac{\pi}{4} \approx 0{,}785398$, avec $n = 100$, les rectangles donnent $0{,}787894$ et les trapèzes $0{,}785394$.
:::` + py(r`def f(x):
    return 1 / (1 + x**2)

def rectangles(f, a, b, n):
    h = (b - a) / n
    return h * sum(f(a + k*h) for k in range(n))

def trapezes(f, a, b, n):
    h = (b - a) / n
    return rectangles(f, a, b, n) + h * (f(b) - f(a)) / 2

print(rectangles(f, 0, 1, 100), trapezes(f, 0, 1, 100))`)
      },
      {
        title: r`9. Suites d'intégrales`,
        content: r`On rencontre souvent des intégrales qui dépendent d'un entier $n$. Il y a deux questions classiques : trouver une relation de récurrence, et trouver la limite.

:::exemple Intégrales de Wallis
On pose $W_n = \displaystyle\int_0^{\pi/2} \sin^nt\,dt$. Alors $W_0 = \dfrac{\pi}{2}$, $W_1 = 1$ et
$$W_{n+2} = \frac{n + 1}{n + 2}W_n.$$
Par exemple, $W_2 = \dfrac{1}{2} \times \dfrac{\pi}{2} = \dfrac{\pi}{4}$ et $W_3 = \dfrac{2}{3}$.
:::

:::demonstration de la relation
1. On écrit $\sin^{n+2}t = \sin t \times \sin^{n+1}t$. On primitive $\sin t$ et on dérive $\sin^{n+1}t$.
2. Le crochet $\big[-\cos t\sin^{n+1}t\big]_0^{\pi/2}$ est nul. Il reste $W_{n+2} = (n + 1)\displaystyle\int_0^{\pi/2} \cos^2t\sin^nt\,dt$.
3. Avec $\cos^2t = 1 - \sin^2t$, on obtient $W_{n+2} = (n + 1)(W_n - W_{n+2})$.
4. Donc $(n + 2)W_{n+2} = (n + 1)W_n$.
:::

:::attention
En général, la limite de l'intégrale n'est **pas** l'intégrale de la limite. On passe par un encadrement. Contre-exemple : sur $[0 ; 1]$, $f_n(x) = nx^{n-1}$ tend vers $0$ pour chaque $x < 1$, mais $\displaystyle\int_0^1 f_n = 1$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Intégration par parties',
        example: r`Calculer $I = \displaystyle\int_1^e x\ln x\,dx$.`,
        steps: [
          r`**Choisir.** On dérive le logarithme : $v(x) = \ln x$, $v'(x) = \dfrac{1}{x}$. On primitive $x$ : $u'(x) = x$, $u(x) = \dfrac{x^2}{2}$. Les fonctions $u$ et $v$ sont de classe $C^1$ sur $[1 ; e]$.`,
          r`**Appliquer la formule.** $I = \left[\dfrac{x^2}{2}\ln x\right]_1^e - \displaystyle\int_1^e \frac{x^2}{2} \times \frac{1}{x}\,dx = \frac{e^2}{2} - \int_1^e \frac{x}{2}\,dx$.`,
          r`**Terminer.** $\displaystyle\int_1^e \frac{x}{2}\,dx = \frac{e^2 - 1}{4}$, donc $I = \dfrac{e^2 + 1}{4}$.`,
          r`**Contrôler.** $I \approx 2{,}10$. C'est plausible : la fonction croît de $0$ à $e \approx 2{,}72$ sur un intervalle de longueur $1{,}72$.`
        ]
      },
      {
        title: 'Méthode : Changement de variable',
        example: r`Calculer $J = \displaystyle\int_0^1 \frac{dx}{e^x + 1}$ en posant $t = e^x$.`,
        steps: [
          r`**Exprimer $x$ et $dx$.** $x = \ln t$, de classe $C^1$ sur $[1 ; e]$, et $dx = \dfrac{dt}{t}$.`,
          r`**Changer les bornes.** $x = 0$ donne $t = 1$ ; $x = 1$ donne $t = e$.`,
          r`**Réécrire et décomposer.** $J = \displaystyle\int_1^e \frac{dt}{t(t + 1)} = \int_1^e \left(\frac{1}{t} - \frac{1}{t + 1}\right)dt$.`,
          r`**Conclure.** $J = \big[\ln t - \ln(t + 1)\big]_1^e = 1 - \ln(e + 1) + \ln 2 \approx 0{,}380$.`,
          r`**Contrôler.** Sur $[0 ; 1]$, la fonction décroît de $0{,}5$ à $0{,}27$ : $0{,}38$ est plausible.`
        ]
      },
      {
        title: 'Méthode : Primitiver une fraction rationnelle',
        example: r`Trouver les primitives sur $\mathbb{R}$ de $f(x) = \dfrac{x + 3}{x^2 + 2x + 5}$.`,
        steps: [
          r`**Étudier le dénominateur.** $\Delta = 4 - 20 < 0$ : pas de racine réelle. Forme canonique : $(x + 1)^2 + 4$.`,
          r`**Faire apparaître $\frac{u'}{u}$.** $u' = 2x + 2$ et $x + 3 = \dfrac{1}{2}(2x + 2) + 2$.`,
          r`**Couper en deux.** $f(x) = \dfrac{1}{2} \times \dfrac{2x + 2}{x^2 + 2x + 5} + \dfrac{2}{(x + 1)^2 + 2^2}$.`,
          r`**Conclure.** $F(x) = \dfrac{1}{2}\ln(x^2 + 2x + 5) + \arctan\left(\dfrac{x + 1}{2}\right) + C$.`,
          r`**Contrôler en dérivant.** La dérivée de $\arctan\left(\frac{x+1}{2}\right)$ est $\dfrac{1/2}{1 + \frac{(x+1)^2}{4}} = \dfrac{2}{(x + 1)^2 + 4}$.`
        ]
      },
      {
        title: 'Méthode : Calculer une limite à l\'aide d\'une somme de Riemann',
        example: r`Calculer $\displaystyle\lim_{n \to +\infty} \sum_{k=1}^{n} \frac{n}{n^2 + k^2}$.`,
        steps: [
          r`**Faire apparaître $\frac{1}{n}$ et $\frac{k}{n}$.** $\dfrac{n}{n^2 + k^2} = \dfrac{1}{n} \times \dfrac{1}{1 + \left(\frac{k}{n}\right)^2}$.`,
          r`**Identifier $f$.** La somme est $\dfrac{1}{n}\displaystyle\sum_{k=1}^{n} f\left(\frac{k}{n}\right)$ avec $f(x) = \dfrac{1}{1 + x^2}$, continue sur $[0 ; 1]$.`,
          r`**Calculer l'intégrale.** $\displaystyle\int_0^1 \frac{dx}{1 + x^2} = \arctan 1 - \arctan 0 = \frac{\pi}{4}$.`,
          r`**Conclure.** La limite est $\dfrac{\pi}{4}$. Contrôle : pour $n = 10$, la somme vaut environ $0{,}76$.`
        ]
      },
      {
        title: 'Méthode : Étudier une suite d\'intégrales',
        example: r`Soit $I_n = \displaystyle\int_0^1 \frac{x^n}{1 + x}\,dx$. Trouver sa limite, puis un équivalent.`,
        steps: [
          r`**Encadrer la fonction.** Pour $x \in [0 ; 1]$, $0 \le \dfrac{x^n}{1 + x} \le x^n$.`,
          r`**Intégrer l'encadrement.** $0 \le I_n \le \dfrac{1}{n + 1}$, donc $I_n \to 0$.`,
          r`**Trouver une relation.** $I_n + I_{n+1} = \displaystyle\int_0^1 \frac{x^n(1 + x)}{1 + x}\,dx = \frac{1}{n + 1}$.`,
          r`**Utiliser la monotonie.** Pour $x \in [0 ; 1]$, $x^{n+1} \le x^n$, donc $I_{n+1} \le I_n$. Ainsi $2I_{n+1} \le \dfrac{1}{n + 1} \le 2I_n$.`,
          r`**Conclure.** On en tire $\dfrac{1}{2(n + 1)} \le I_n \le \dfrac{1}{2n}$ pour $n \ge 1$. Donc $I_n \sim \dfrac{1}{2n}$.`
        ]
      }
    ],
    traps: [
      r`Dans un changement de variable, on change la fonction, le $dx$ **et** les bornes.`,
      r`La croissance de l'intégrale suppose $a \le b$.`,
      r`Avant d'écrire $G(b) - G(a)$, vérifier que la fonction est continue sur tout le segment.`,
      r`$\displaystyle\int_a^b fg \neq \int_a^b f \times \int_a^b g$ en général.`,
      r`Une intégrale nulle n'entraîne $f = 0$ que si $f$ est continue **et** de signe constant.`,
      r`$\ln|x|$ n'est pas une primitive de $\frac{1}{x}$ « sur $\mathbb{R}^*$ » : on travaille sur un seul des deux intervalles à la fois.`,
      r`$\sqrt{\cos^2t} = |\cos t|$ : vérifier le signe après un changement de variable.`
    ],
    recap: [
      r`L'intégrale est coincée entre des sommes d'aires de rectangles, en dessous et au-dessus.`,
      r`Linéarité, Chasles, croissance (si $a \le b$), $\left|\int_a^b f\right| \le \int_a^b |f|$.`,
      r`$f$ continue : $x \mapsto \int_a^x f(t)\,dt$ est la primitive de $f$ qui s'annule en $a$.`,
      r`$\int_a^b f = G(b) - G(a)$ pour toute primitive $G$ de $f$.`,
      r`Parties : $\int_a^b u'v = [uv]_a^b - \int_a^b uv'$. On dérive $\ln$, $\arctan$ ou le polynôme.`,
      r`Changement de variable : $x = \varphi(t)$, $dx = \varphi'(t)\,dt$, et de nouvelles bornes.`,
      r`Fraction rationnelle : éléments simples, puis $\ln$ et $\arctan$.`,
      r`$\frac{1}{n}\sum_{k=1}^{n} f\left(\frac{k}{n}\right) \to \int_0^1 f$ si $f$ est continue.`
    ],
    flashcards: [
      { q: r`Quelle est la dérivée de $F(x) = \int_a^x f(t)\,dt$ pour $f$ continue ?`, a: r`$F' = f$ : $F$ est la primitive de $f$ qui s'annule en $a$.` },
      { q: r`Énoncer la formule d'intégration par parties.`, a: r`Pour $u, v$ de classe $C^1$ sur $[a ; b]$ : $\int_a^b u'v = [uv]_a^b - \int_a^b uv'$.` },
      { q: r`Énoncer la formule de changement de variable.`, a: r`Pour $\varphi$ de classe $C^1$ et $f$ continue : $\int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,dx = \int_{\alpha}^{\beta} f(\varphi(t))\varphi'(t)\,dt$.` },
      { q: r`Quelle est la limite de $\frac{1}{n}\sum_{k=1}^{n} f\left(\frac{k}{n}\right)$ pour $f$ continue sur $[0 ; 1]$ ?`, a: r`$\int_0^1 f(x)\,dx$.` },
      { q: r`$f$ est continue et positive sur $[a ; b]$ ($a < b$), et son intégrale est nulle. Que dire de $f$ ?`, a: r`$f$ est nulle sur $[a ; b]$.` },
      { q: r`Primitives de $\frac{1}{x^2 + a^2}$ pour $a > 0$ ?`, a: r`$\frac{1}{a}\arctan\left(\frac{x}{a}\right) + C$, sur $\mathbb{R}$.` },
      { q: r`Primitives de $\ln x$ sur $]0 ; +\infty[$ ?`, a: r`$x\ln x - x + C$.` },
      { q: r`Quelle est la dérivée de $x \mapsto \int_{u(x)}^{v(x)} f(t)\,dt$ ?`, a: r`$v'(x)f(v(x)) - u'(x)f(u(x))$, si $f$ est continue et $u$, $v$ dérivables.` }
    ]
  };
})();
