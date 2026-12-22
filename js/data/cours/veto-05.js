/**
 * Cours veto-05 : primitives, intégrales et intégrales généralisées. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['veto-05'] = {
    title: 'VB-05 : Primitives, intégrales et intégrales généralisées',
    domain: 'Analyse',
    intro: r`En pharmacologie, l'exposition d'un animal à un médicament se mesure par l'**aire sous la courbe** de concentration, de l'injection jusqu'à l'élimination complète. C'est une intégrale, et elle va jusqu'à l'infini.

**La question du chapitre :** comment calculer une aire quand on connaît une primitive, quand on n'en connaît pas, et quand le domaine n'a pas de fin ?

Les intégrales généralisées serviront surtout aux variables aléatoires à densité.`,
    prerequis: [{ id: 'veto-04', pour: 'dériver, et calculer des limites avec les croissances comparées' }, { id: 'veto-03', pour: 'la notion de limite et l\'idée de comparaison' }],
    objectives: [
      'Reconnaître une primitive usuelle et calculer une intégrale sur un segment.',
      'Utiliser la linéarité, la relation de Chasles et la positivité pour encadrer une intégrale.',
      'Dériver une fonction définie par une intégrale.',
      'Intégrer par parties et effectuer un changement de variable.',
      'Programmer un calcul approché d\'intégrale.',
      'Étudier la convergence d\'une intégrale généralisée et calculer sa valeur.'
    ],
    keyPoints: [
      {
        title: '1. Trouver une primitive : lire le tableau des dérivées à l\'envers',
        content: r`:::definition
$F$ est une **primitive** de $f$ sur un intervalle $I$ si $F' = f$ sur $I$. Deux primitives de $f$ sur un même **intervalle** diffèrent d'une constante.
:::

| Fonction | Une primitive |
| --- | --- |
| $x^\alpha$, $\alpha \neq -1$ | $\dfrac{x^{\alpha+1}}{\alpha+1}$ |
| $\dfrac{1}{x}$ | $\ln\lvert x\rvert$ |
| $e^{ax}$, $a \neq 0$ | $\dfrac{e^{ax}}{a}$ |
| $\cos x$ | $\sin x$ |
| $\sin x$ | $-\cos x$ |
| $\dfrac{1}{1+x^2}$ | $\arctan x$ |
| $\ln x$ | $x\ln x - x$ |

Les formes composées se reconnaissent à la présence de $u'$ :

| Forme | Une primitive |
| --- | --- |
| $u'u^\alpha$, $\alpha \neq -1$ | $\dfrac{u^{\alpha+1}}{\alpha+1}$ |
| $\dfrac{u'}{u}$ | $\ln\lvert u\rvert$ |
| $\dfrac{u'}{\sqrt u}$ | $2\sqrt u$ |
| $u'e^u$ | $e^u$ |
| $u'\cos u$ | $\sin u$ |
| $u'\sin u$ | $-\cos u$ |

:::exemple Ajuster une constante
$\dfrac{x}{x^2 + 1} = \dfrac{1}{2} \times \dfrac{2x}{x^2 + 1}$ est de la forme $\dfrac{1}{2} \times \dfrac{u'}{u}$. Une primitive est $\dfrac{1}{2}\ln(x^2 + 1)$. On vérifie en dérivant.
:::

:::contre-exemple Il manque un facteur qui n'est pas constant
$e^{-x^2}$ n'est pas de la forme $u'e^u$ : il faudrait $-2x$ devant. On ne peut pas « ajuster » avec un $x$. Aucune formule usuelle ne donne sa primitive.
:::

:::question Pourquoi écrire « sur un intervalle » ?
Sur $\mathbb{R}^*$, la fonction $\ln|x|$ augmentée de $1$ seulement pour $x < 0$ a aussi pour dérivée $\dfrac{1}{x}$. L'écart entre les deux n'est pas constant : $\mathbb{R}^*$ est en deux morceaux.
:::`
      },
      {
        title: '2. L\'intégrale sur un segment et ses propriétés',
        content: r`Pour $f$ continue et positive sur $[a ; b]$, $\int_a^b f(t)\,dt$ est l'aire sous la courbe. Quand $f$ est négative, l'aire est comptée négativement. Si $a > b$, on pose $\int_a^b f = -\int_b^a f$.

:::propriete
Soit $f$ et $g$ continues sur un intervalle contenant $a$, $b$ et $c$.
• **Linéarité** : $\int_a^b(\lambda f + \mu g) = \lambda\int_a^b f + \mu\int_a^b g$.
• **Relation de Chasles** : $\int_a^b f = \int_a^c f + \int_c^b f$.

Si de plus $a \le b$ :
• **Positivité** : $f \ge 0$ entraîne $\int_a^b f \ge 0$.
• **Croissance** : $f \le g$ entraîne $\int_a^b f \le \int_a^b g$.
• **Valeur absolue** : $\left|\int_a^b f\right| \le \int_a^b |f|$.
:::

:::exemple Encadrer sans calculer
Pour $0 \le t \le 1$ : $\dfrac{1}{e} \le e^{-t^2} \le 1$. En intégrant, $\dfrac{1}{e} \le \int_0^1 e^{-t^2}\,dt \le 1$.
:::

:::propriete Intégrale nulle
Si $f$ est **continue**, **positive** et d'intégrale nulle sur $[a ; b]$ avec $a < b$, alors $f$ est nulle sur $[a ; b]$.
:::

:::contre-exemple
Sans la positivité, c'est faux : $\int_{-1}^{1} t\,dt = 0$ alors que $t$ n'est pas la fonction nulle.
:::

:::definition Valeur moyenne
La valeur moyenne de $f$ sur $[a ; b]$ est $\mu = \dfrac{1}{b - a}\int_a^b f(t)\,dt$. C'est la hauteur du rectangle de même aire. Si $f$ est continue, elle prend cette valeur au moins une fois.
:::

:::propriete Fonctions paires et impaires
Sur un segment $[-a ; a]$ : si $f$ est paire, $\int_{-a}^{a} f = 2\int_0^a f$. Si $f$ est impaire, $\int_{-a}^{a} f = 0$.
:::`
      },
      {
        title: '3. Le théorème fondamental : l\'aire est une primitive',
        content: r`:::theoreme fondamental de l'analyse
Soit $f$ continue sur un intervalle $I$ et $a \in I$. La fonction $F : x \mapsto \int_a^x f(t)\,dt$ est l'unique primitive de $f$ sur $I$ qui s'annule en $a$.

Pour toute primitive $G$ de $f$ sur $I$ :
$$\int_a^b f(t)\,dt = \left[G(t)\right]_a^b = G(b) - G(a)$$
:::

:::demonstration de F' = f
1. Pour $h > 0$, la relation de Chasles donne $\dfrac{F(x+h) - F(x)}{h} = \dfrac{1}{h}\int_x^{x+h} f(t)\,dt$.
2. C'est la valeur moyenne de $f$ sur $[x ; x+h]$ : elle est égale à $f(c_h)$, avec $c_h$ entre $x$ et $x + h$.
3. Quand $h \to 0$, $c_h \to x$, et $f$ est continue : le quotient tend vers $f(x)$. Même raisonnement pour $h < 0$.
:::

:::idee
Quand on avance de $h$, l'aire augmente d'une bande presque rectangulaire de largeur $h$ et de hauteur $f(x)$. La vitesse à laquelle l'aire grandit est donc la hauteur de la courbe.
:::

:::exemple
$\int_1^2\left(3t^2 + \dfrac{1}{t}\right)dt = \left[t^3 + \ln t\right]_1^2 = 8 + \ln 2 - 1 = 7 + \ln 2$.
:::

:::propriete Bornes variables
Si $f$ est continue sur $I$ et si $u$ et $v$ sont dérivables à valeurs dans $I$, la fonction $x \mapsto \int_{u(x)}^{v(x)} f(t)\,dt$ a pour dérivée
$$v'(x)f(v(x)) - u'(x)f(u(x))$$
:::

On le retrouve en écrivant $F(v(x)) - F(u(x))$, puis en dérivant ces composées.

:::exemple
$\varphi(x) = \int_0^{x^2} e^{-t^2}\,dt$ a pour dérivée $\varphi'(x) = 2xe^{-x^4}$, alors qu'on ne sait pas calculer $\varphi(x)$.
:::`
      },
      {
        title: '4. Transformer une intégrale : parties et changement de variable',
        content: r`:::theoreme Intégration par parties
Si $u$ et $v$ sont de classe $C^1$ sur $[a ; b]$ :
$$\int_a^b u'(t)v(t)\,dt = \left[u(t)v(t)\right]_a^b - \int_a^b u(t)v'(t)\,dt$$
:::

:::demonstration
$(uv)' = u'v + uv'$. On intègre cette égalité entre $a$ et $b$ : $\left[uv\right]_a^b = \int_a^b u'v + \int_a^b uv'$.
:::

:::methode Que dériver ?
• Polynôme fois exponentielle, cosinus ou sinus : on dérive le **polynôme**.
• Polynôme fois logarithme ou arctangente : on dérive le **logarithme** ou l'**arctangente**.
:::

:::exemple
$\int_1^e \ln t\,dt = \left[t\ln t\right]_1^e - \int_1^e t \times \dfrac{1}{t}\,dt = e - (e - 1) = 1$.
:::

:::theoreme Changement de variable
Si $\varphi$ est de classe $C^1$ sur $[\alpha ; \beta]$ et si $f$ est continue sur un intervalle contenant $\varphi([\alpha ; \beta])$ :
$$\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,dt = \int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,dx$$
:::

En posant $x = \varphi(t)$, on change **trois** choses : la fonction, l'élément $dx = \varphi'(t)\,dt$, et les bornes.

:::exemple
$\int_0^1\dfrac{e^t}{1 + e^{2t}}\,dt$. On pose $x = e^t$, donc $dx = e^t\,dt$, et $x$ va de $1$ à $e$ :
$$\int_1^e\frac{dx}{1 + x^2} = \arctan e - \frac{\pi}{4}$$
:::

:::remarque
Au concours, sauf cas simple, l'énoncé donne le changement de variable et signale l'intégration par parties. À toi de l'appliquer sans erreur.
:::`
      },
      {
        title: '5. Et si on ne connaît pas de primitive ? Le calcul approché',
        content: r`On découpe $[a ; b]$ en $n$ morceaux de largeur $h = \dfrac{b - a}{n}$, et on remplace l'aire par celle de $n$ rectangles.

<svg class="geo-svg-figure" viewBox="0 0 390 222" width="390" height="222" style="width:100%; max-width:390px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Méthode des rectangles à gauche : l'aire sous une courbe croissante entre a et b est approchée par cinq rectangles de même largeur, dont la hauteur est la valeur de la fonction au bord gauche." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v05-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><rect x="28" y="156" width="59.1" height="36" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="87.1" y="150.2" width="59.1" height="41.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="146.3" y="133" width="59.1" height="59" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="205.4" y="104.2" width="59.1" height="87.8" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><rect x="264.5" y="63.8" width="59.1" height="128.2" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.18" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.2"/><line x1="28" y1="192" x2="368" y2="192" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v05-g)"/><line x1="28" y1="192" x2="28" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v05-g)"/><polyline points="28,156 31.8,156 35.6,155.9 39.4,155.8 43.2,155.6 46.9,155.4 50.7,155.1 54.5,154.8 58.3,154.5 62.1,154.1 65.9,153.6 69.7,153.1 73.5,152.6 77.2,152 81,151.4 84.8,150.7 88.6,149.9 92.4,149.2 96.2,148.3 100,147.5 103.8,146.5 107.5,145.6 111.3,144.6 115.1,143.5 118.9,142.4 122.7,141.2 126.5,140 130.3,138.8 134.1,137.5 137.9,136.1 141.6,134.7 145.4,133.3 149.2,131.8 153,130.3 156.8,128.7 160.6,127 164.4,125.4 168.2,123.6 171.9,121.9 175.7,120 179.5,118.2 183.3,116.3 187.1,114.3 190.9,112.3 194.7,110.2 198.5,108.1 202.3,106 206,103.8 209.8,101.5 213.6,99.2 217.4,96.9 221.2,94.5 225,92.1 228.8,89.6 232.6,87.1 236.3,84.5 240.1,81.9 243.9,79.2 247.7,76.5 251.5,73.7 255.3,70.9 259.1,68 262.9,65.1 266.6,62.2 270.4,59.2 274.2,56.1 278,53 281.8,49.9 285.6,46.7 289.4,43.5 293.2,40.2 297,36.8 300.7,33.5 304.5,30 308.3,26.6 312.1,23 315.9,19.5 319.7,15.8 323.5,12.2 327.3,8.5 331,4.7" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4" stroke-linejoin="round"/><text x="28" y="211" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">a</text><text x="323.7" y="211" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">b</text><text x="175.8" y="211" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">pas h</text><text x="249.7" y="44.4" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">y = f(x)</text></svg>

:::theoreme Sommes de Riemann
Si $f$ est continue sur $[a ; b]$ :
$$\frac{b-a}{n}\sum_{k=0}^{n-1} f\left(a + k\frac{b-a}{n}\right) \xrightarrow[n \to +\infty]{} \int_a^b f(t)\,dt$$
La limite est la même avec $\sum_{k=1}^{n}$. Si $f$ est de classe $C^1$ avec $|f'| \le M$, l'erreur est au plus $\dfrac{M(b-a)^2}{2n}$.
:::

:::exemple Une limite de somme
$\dfrac{1}{n}\sum_{k=1}^{n}\dfrac{1}{1 + k/n}$ est une somme de Riemann de $f(t) = \dfrac{1}{1+t}$ sur $[0 ; 1]$. Sa limite est $\int_0^1\dfrac{dt}{1+t} = \ln 2$.
:::

La méthode des **rectangles** et celle des **trapèzes** se programment presque de la même façon :` + py(`def rectangles(f, a, b, n):
    h = (b - a) / n
    s = 0
    for k in range(n):
        s = s + f(a + k * h)
    return h * s

def trapezes(f, a, b, n):
    h = (b - a) / n
    s = (f(a) + f(b)) / 2
    for k in range(1, n):
        s = s + f(a + k * h)
    return h * s`) + r`Un trapèze suit mieux la courbe : à $n$ égal, la seconde méthode est en général bien plus précise.

:::exemple
Pour $\int_0^1 t^2\,dt = \dfrac{1}{3}$ et $n = 10$ : les rectangles donnent $0{,}285$, les trapèzes $0{,}335$.
:::

:::question Pour une fonction croissante, les rectangles à gauche donnent-ils trop ou pas assez ?
Pas assez : sur chaque morceau, la hauteur choisie est la plus petite valeur de $f$. La figure le montre.
:::`
      },
      {
        title: '6. Une aire infinie en longueur peut-elle être finie ?',
        content: r`:::definition Intégrale généralisée
Soit $f$ continue sur $[a ; +\infty[$. L'intégrale $\int_a^{+\infty} f(t)\,dt$ **converge** si $\int_a^x f(t)\,dt$ a une limite **finie** quand $x \to +\infty$. Sa valeur est cette limite. Sinon, elle diverge.
:::

La définition est la même en $-\infty$, ou en une borne finie où $f$ n'est pas définie.

<svg class="geo-svg-figure" viewBox="0 0 430 214" width="430" height="214" style="width:100%; max-width:430px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe de un sur t au carré. L'aire sous la courbe entre 1 et x est colorée ; quand x s'éloigne vers la droite, l'aire ajoutée devient négligeable et l'aire totale reste inférieure à 1." xmlns="http://www.w3.org/2000/svg"><defs><marker id="v05b-g" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><polygon points="87.4,182 87.4,40.3 89.6,50.4 91.8,59.4 94.1,67.5 96.3,74.9 98.5,81.5 100.7,87.6 103,93.1 105.2,98.2 107.4,102.8 109.6,107.1 111.9,111 114.1,114.6 116.3,118 118.5,121.1 120.8,124 123,126.7 125.2,129.2 127.5,131.5 129.7,133.7 131.9,135.7 134.1,137.7 136.4,139.5 138.6,141.2 140.8,142.8 143,144.3 145.3,145.7 147.5,147 149.7,148.3 151.9,149.5 154.2,150.6 156.4,151.7 158.6,152.7 160.9,153.7 163.1,154.6 165.3,155.5 167.5,156.3 169.8,157.1 172,157.9 174.2,158.6 176.4,159.3 178.7,160 180.9,160.6 183.1,161.2 185.3,161.8 187.6,162.4 189.8,162.9 192,163.4 194.2,163.9 196.5,164.4 198.7,164.9 200.9,165.3 203.2,165.7 205.4,166.1 207.6,166.5 209.8,166.9 212.1,167.3 214.3,167.6 216.5,167.9 218.7,168.3 221,168.6 223.2,168.9 225.4,169.2 227.6,169.5 229.9,169.7 232.1,170 234.3,170.3 236.6,170.5 238.8,170.8 241,171 243.2,171.2 245.5,171.4 247.7,171.7 249.9,171.9 252.1,172.1 254.4,172.3 256.6,172.4 258.8,172.6 261,172.8 263.3,173 265.5,173.1 265.5,182" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.22" stroke="none"/><line x1="28" y1="182" x2="408" y2="182" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v05b-g)"/><line x1="28" y1="182" x2="28" y2="12" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#v05b-g)"/><polyline points="82.6,14.6 85.2,29.6 87.9,42.6 90.5,54 93.1,64.1 95.7,73 98.3,80.9 100.9,88.1 103.5,94.4 106.1,100.2 108.8,105.4 111.4,110.1 114,114.4 116.6,118.4 119.2,122 121.8,125.3 124.4,128.3 127,131.1 129.7,133.7 132.3,136.1 134.9,138.3 137.5,140.3 140.1,142.3 142.7,144 145.3,145.7 147.9,147.3 150.6,148.7 153.2,150.1 155.8,151.4 158.4,152.6 161,153.8 163.6,154.8 166.2,155.9 168.8,156.8 171.5,157.7 174.1,158.6 176.7,159.4 179.3,160.2 181.9,160.9 184.5,161.6 187.1,162.3 189.7,162.9 192.4,163.5 195,164.1 197.6,164.6 200.2,165.2 202.8,165.7 205.4,166.1 208,166.6 210.6,167 213.3,167.4 215.9,167.8 218.5,168.2 221.1,168.6 223.7,169 226.3,169.3 228.9,169.6 231.5,169.9 234.2,170.2 236.8,170.5 239.4,170.8 242,171.1 244.6,171.4 247.2,171.6 249.8,171.9 252.4,172.1 255.1,172.3 257.7,172.5 260.3,172.7 262.9,172.9 265.5,173.1 268.1,173.3 270.7,173.5 273.3,173.7 276,173.9 278.6,174 281.2,174.2 283.8,174.4 286.4,174.5 289,174.7 291.6,174.8 294.2,175 296.9,175.1 299.5,175.2 302.1,175.4 304.7,175.5 307.3,175.6 309.9,175.7 312.5,175.8 315.1,175.9 317.8,176.1 320.4,176.2 323,176.3 325.6,176.4 328.2,176.5 330.8,176.6 333.4,176.6 336,176.7 338.7,176.8 341.3,176.9 343.9,177 346.5,177.1 349.1,177.2 351.7,177.2 354.3,177.3 356.9,177.4 359.6,177.5 362.2,177.5 364.8,177.6 367.4,177.7 370,177.7 372.6,177.8 375.2,177.9 377.8,177.9 380.5,178 383.1,178 385.7,178.1 388.3,178.2 390.9,178.2 393.5,178.3 396.1,178.3" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4" stroke-linejoin="round"/><line x1="265.5" y1="182" x2="265.5" y2="132.4" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="87.4" y="201" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--text-main, #0f172a)" text-anchor="middle">1</text><text x="265.5" y="201" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">x</text><text x="182.4" y="122.5" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="var(--fig-bleu, #2563eb)" text-anchor="middle">aire = 1 - 1/x</text><line x1="277.4" y1="146.6" x2="324.9" y2="146.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.6" marker-end="url(#v05b-g)"/></svg>

:::exemple Deux courbes proches, deux réponses
Pour $x > 1$ :
• $\int_1^x\dfrac{dt}{t^2} = 1 - \dfrac{1}{x} \to 1$ : l'intégrale converge ;
• $\int_1^x\dfrac{dt}{t} = \ln x \to +\infty$ : l'intégrale diverge.
:::

:::exemple Exposition à un médicament
Après une injection, $C(t) = C_0e^{-kt}$ avec $k > 0$. L'aire sous la courbe vaut
$$\int_0^x C_0e^{-kt}\,dt = \frac{C_0}{k}\left(1 - e^{-kx}\right) \to \frac{C_0}{k}$$
Une élimination deux fois plus lente double l'exposition.
:::

:::attention Sur ]−∞ ; +∞[, deux études séparées
On coupe en un point et on exige la convergence des **deux** morceaux. $\int_{-x}^{x} t\,dt = 0$ pour tout $x$, et pourtant $\int_{-\infty}^{+\infty} t\,dt$ diverge, car $\int_0^x t\,dt \to +\infty$.
:::

:::exemple Problème en une borne finie
$\dfrac{1}{\sqrt t}$ n'est pas définie en $0$. Pour $0 < x < 1$, $\int_x^1\dfrac{dt}{\sqrt t} = 2 - 2\sqrt x \to 2$ : l'intégrale $\int_0^1\dfrac{dt}{\sqrt t}$ converge et vaut $2$.
:::

Si $f$ a une limite finie en cette borne, elle se prolonge par continuité et l'intégrale converge. C'est le cas de $\int_0^1\dfrac{\sin t}{t}\,dt$.

:::remarque
La nature de $\int_1^{+\infty}\dfrac{dt}{t^\alpha}$ n'est pas un résultat à citer. Au concours, tu la redémontres avec une primitive.
:::`
      },
      {
        title: '7. Prouver une convergence sans calculer',
        content: r`:::theoreme Fonctions positives
Soit $f$ et $g$ continues et **positives** sur $[a ; +\infty[$.
• **Comparaison.** Si $f \le g$ et si $\int_a^{+\infty} g$ converge, alors $\int_a^{+\infty} f$ converge. Si $\int_a^{+\infty} f$ diverge, alors $\int_a^{+\infty} g$ diverge.
• **Équivalence.** Si $f \sim g$ en $+\infty$, les deux intégrales sont de même nature.
:::

:::theoreme Convergence absolue
Si $\int_a^{+\infty}|f|$ converge, alors $\int_a^{+\infty} f$ converge.
:::

Ces critères ont le même énoncé pour une borne finie. Ce sont les mêmes idées que pour les séries.

:::exemple
$\left|\dfrac{\cos t}{t^2}\right| \le \dfrac{1}{t^2}$ sur $[1 ; +\infty[$, et $\int_1^{+\infty}\dfrac{dt}{t^2}$ converge. Donc $\int_1^{+\infty}\dfrac{\cos t}{t^2}\,dt$ converge absolument, donc converge.
:::

**Transformer une intégrale généralisée.** On intègre par parties sur un segment $[a ; x]$, puis on fait tendre $x$ vers l'infini. Pour un changement de variable de classe $C^1$ et **strictement monotone**, les deux intégrales sont de même nature, et égales en cas de convergence.

:::exemple Par parties, puis limite
$\int_0^x te^{-t}\,dt = -xe^{-x} + 1 - e^{-x} \to 1$, donc $\int_0^{+\infty} te^{-t}\,dt = 1$.
:::

:::theoreme Intégrale de Gauss (valeur admise)
$$\int_{-\infty}^{+\infty} e^{-x^2/2}\,dx = \sqrt{2\pi}$$
:::

:::exemple
En posant $x = t\sqrt 2$, strictement croissante : $\int_{-\infty}^{+\infty} e^{-t^2}\,dt = \dfrac{\sqrt{2\pi}}{\sqrt 2} = \sqrt\pi$. Par parité, $\int_0^{+\infty} e^{-t^2}\,dt = \dfrac{\sqrt\pi}{2}$.
:::

:::question Une fonction qui tend vers 0 en +∞ a-t-elle une intégrale convergente ?
Pas forcément : $\dfrac{1}{t} \to 0$ et son intégrale diverge. Comme pour les séries, tendre vers $0$ ne suffit pas.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : intégrer par parties',
        example: r`Calculer $I = \int_0^1 te^t\,dt$.`,
        steps: [
          r`**Choisir.** On dérive le polynôme et on intègre l'exponentielle : $v(t) = t$, $v'(t) = 1$, $u'(t) = e^t$, $u(t) = e^t$. Ces fonctions sont de classe $C^1$.`,
          r`**Appliquer la formule.** $I = \left[te^t\right]_0^1 - \int_0^1 e^t\,dt = e - (e - 1) = 1$.`,
          r`**Contrôler.** Une primitive est $(t - 1)e^t$ : sa dérivée est $te^t$, et $0 - (-1) = 1$.`
        ]
      },
      {
        title: 'Méthode : effectuer un changement de variable',
        example: r`Calculer $J = \int_0^1 e^{\sqrt x}\,dx$ en posant $x = t^2$.`,
        steps: [
          r`**Justifier.** $\varphi(t) = t^2$ est de classe $C^1$ sur $[0 ; 1]$, $\varphi(0) = 0$ et $\varphi(1) = 1$.`,
          r`**Changer les trois choses.** $dx = 2t\,dt$, $\sqrt{t^2} = t$ car $t \ge 0$, les bornes restent $0$ et $1$ : $J = 2\int_0^1 te^t\,dt$.`,
          r`**Conclure.** D'après la méthode précédente, $J = 2$. C'est cohérent : $e^{\sqrt x}$ varie entre $1$ et $e$.`
        ]
      },
      {
        title: 'Méthode : étudier puis calculer une intégrale généralisée',
        example: r`Montrer que $K = \int_1^{+\infty}\dfrac{\ln t}{t^2}\,dt$ converge et la calculer.`,
        steps: [
          r`**Repérer la borne qui pose problème.** $\frac{\ln t}{t^2}$ est continue sur $[1 ; +\infty[$ : seul $+\infty$ est à étudier.`,
          r`**Calculer sur un segment.** Par parties, $\int_1^x\frac{\ln t}{t^2}\,dt = \left[-\frac{\ln t}{t}\right]_1^x + \int_1^x\frac{dt}{t^2} = -\frac{\ln x}{x} + 1 - \frac{1}{x}$.`,
          r`**Passer à la limite.** Par croissances comparées, $\frac{\ln x}{x} \to 0$. La limite est finie : $K$ converge et $K = 1$.`
        ]
      },
      {
        title: 'Méthode : conclure par comparaison',
        example: r`Montrer que $L = \int_1^{+\infty}\dfrac{\sqrt t}{t^3 + 1}\,dt$ converge.`,
        steps: [
          r`**Majorer.** La fonction est continue et positive. Comme $t^3 + 1 \ge t^3$, on a $0 \le \frac{\sqrt t}{t^3 + 1} \le t^{-5/2}$.`,
          r`**Démontrer la nature de la majorante.** $\int_1^x t^{-5/2}\,dt = \frac{2}{3}\left(1 - x^{-3/2}\right) \to \frac{2}{3}$ : son intégrale converge.`,
          r`**Comparer.** Par comparaison de fonctions positives, $L$ converge. Le critère donne la nature, pas la valeur : on sait seulement que $0 \le L \le \frac{2}{3}$.`
        ]
      }
    ],
    traps: [
      r`$\ln|x|$ est une primitive de $\dfrac{1}{x}$ sur $]0 ; +\infty[$ et sur $]-\infty ; 0[$ séparément. On n'intègre jamais $\dfrac{1}{x}$ « à travers » $0$.`,
      r`$\int_{-1}^{1}\dfrac{dt}{t^2}$ n'est pas égale à $\left[-\dfrac{1}{t}\right]_{-1}^{1} = -2$ : la fonction n'est pas définie en $0$, et l'intégrale diverge.`,
      r`Pas de $\int_{-\infty}^{+\infty}$ calculée comme limite de $\int_{-x}^{x}$ : il faut deux bornes indépendantes.`,
      r`Ne découpe pas une intégrale convergente en deux morceaux divergents : $\infty - \infty$ n'a pas de sens.`,
      r`Dans un changement de variable, on oublie souvent les bornes ou le facteur $\varphi'(t)$.`,
      r`La primitive de $e^{ax}$ est $\dfrac{e^{ax}}{a}$, pas $ae^{ax}$.`
    ],
    recap: [
      r`$\int_a^b f = G(b) - G(a)$, et $x \mapsto \int_a^x f$ a pour dérivée $f$.`,
      r`Encadrer $f$, puis intégrer, donne un encadrement de l'intégrale.`,
      r`Par parties : dériver le polynôme, sauf en présence de $\ln$ ou $\arctan$.`,
      r`Changement de variable : la fonction, $dx$ et les bornes.`,
      r`Rectangles et trapèzes donnent une valeur approchée, avec une boucle.`,
      r`Intégrale généralisée : calcul sur un segment, puis limite.`,
      r`Sans primitive : comparaison, équivalent ou convergence absolue.`,
      r`$\int_0^{+\infty} e^{-\lambda t}\,dt = \dfrac{1}{\lambda}$ et $\int_{-\infty}^{+\infty} e^{-x^2/2}\,dx = \sqrt{2\pi}$.`
    ],
    flashcards: [
      { q: r`Primitive de $\dfrac{u'}{u}$ ?`, a: r`$\ln|u|$, sur un intervalle où $u$ ne s'annule pas.` },
      { q: r`Primitive de $\dfrac{1}{1+x^2}$ ?`, a: r`$\arctan x$.` },
      { q: r`Formule d'intégration par parties ?`, a: r`$\int_a^b u'v = \left[uv\right]_a^b - \int_a^b uv'$, avec $u$ et $v$ de classe $C^1$.` },
      { q: r`Dérivée de $x \mapsto \int_a^x f(t)\,dt$ pour $f$ continue ?`, a: r`$f(x)$.` },
      { q: r`Que change-t-on dans un changement de variable ?`, a: r`La fonction, l'élément $dx = \varphi'(t)\,dt$ et les bornes.` },
      { q: r`Valeur de $\int_{-a}^{a} f$ pour $f$ impaire et continue ?`, a: r`$0$.` },
      { q: r`Valeur moyenne de $f$ sur $[a ; b]$ ?`, a: r`$\dfrac{1}{b-a}\int_a^b f(t)\,dt$.` },
      { q: r`Quand dit-on que $\int_a^{+\infty} f$ converge ?`, a: r`Quand $\int_a^x f(t)\,dt$ a une limite finie pour $x \to +\infty$.` },
      { q: r`Nature de $\int_0^1\frac{dt}{\sqrt t}$, à démontrer ?`, a: r`Pour $0 < x < 1$, $\int_x^1\frac{dt}{\sqrt t} = 2 - 2\sqrt x \to 2$ : elle converge et vaut $2$.` },
      { q: r`Valeur de $\int_0^{+\infty} e^{-\lambda t}\,dt$ pour $\lambda > 0$ ?`, a: r`$\dfrac{1}{\lambda}$.` },
      { q: r`Valeur de $\int_{-\infty}^{+\infty} e^{-x^2/2}\,dx$ ?`, a: r`$\sqrt{2\pi}$ (admis).` }
    ]
  };
})();
