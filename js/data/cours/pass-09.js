/**
 * Cours pass-09 : dérivées, différentielles, incertitudes, dimensions. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-09'] = {
    title: 'PA-09 : Fonctions, dérivées, différentielles et incertitudes',
    domain: 'Fonctions & incertitudes',
    intro: r`On mesure la masse d'un patient à 1 kg près et sa taille à 1 cm près. On calcule son indice de masse corporelle. Avec quelle précision le connaît-on ?

**La question du chapitre :** comment une petite erreur sur une mesure se transmet-elle au résultat d'une formule ? L'outil est la dérivée : elle dit de combien le résultat bouge quand la donnée bouge un peu.`,
    prerequis: [{ id: 'sante-06', pour: 'dérivées usuelles et composées' }, { id: 'sante-05', pour: 'logarithme népérien et pH' }, { id: 'sante-01', pour: 'puissances de 10 et unités' }],
    objectives: [
      'Calculer des dérivées et des dérivées partielles.',
      'Écrire une différentielle totale et une différentielle logarithmique.',
      'Propager une incertitude, absolue ou relative.',
      'Distinguer erreur systématique et erreur aléatoire.',
      'Utiliser une approximation au voisinage de 0.',
      'Vérifier une formule par analyse dimensionnelle.',
      'Calculer un pH et son incertitude.'
    ],
    keyPoints: [
      {
        title: '1. Dériver : les formules utiles',
        content: r`| Fonction | Dérivée | Avec $u$ dérivable |
|:---:|:---:|:---:|
| $x^{n}$ | $nx^{n-1}$ | $(u^{n})' = nu'u^{n-1}$ |
| $e^{x}$ | $e^{x}$ | $(e^{u})' = u'e^{u}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $(\ln u)' = \dfrac{u'}{u}$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $(\sqrt{u})' = \dfrac{u'}{2\sqrt{u}}$ |

Pour $\ln$ et la racine carrée, la variable (ou $u$) doit être strictement positive.

:::exemple
$C(t) = C_0e^{-kt}$ : ici $u = -kt$ et $u' = -k$. Donc $C'(t) = -kC_0e^{-kt} = -kC(t)$. La vitesse d'élimination est proportionnelle à la concentration.
:::

:::propriete Approximation affine
Pour $h$ petit, $f(a + h) \approx f(a) + f'(a)\,h$. On remplace la courbe par sa tangente.
:::

:::exemple Estimer $\sqrt{4{,}1}$ sans calculatrice
Avec $f(x) = \sqrt{x}$ et $a = 4$ : $f(4) = 2$ et $f'(4) = \dfrac{1}{4}$. Donc $\sqrt{4{,}1} \approx 2 + \dfrac{0{,}1}{4} = 2{,}025$. La valeur exacte commence par $2{,}024\,8$.
:::`
      },
      {
        title: '2. Plusieurs variables : dérivées partielles et différentielle',
        content: r`:::definition Dérivée partielle
Pour $f(x, y)$, la dérivée partielle $\dfrac{\partial f}{\partial x}$ se calcule en dérivant par rapport à $x$, comme si $y$ était une constante. On fait de même pour $\dfrac{\partial f}{\partial y}$.
:::

:::exemple
$f(x, y) = x^{2}y$. En gardant $y$ constant, $\dfrac{\partial f}{\partial x} = 2xy$. En gardant $x$ constant, $\dfrac{\partial f}{\partial y} = x^{2}$.
:::

:::definition Différentielle totale
$$df = \frac{\partial f}{\partial x}\,dx + \frac{\partial f}{\partial y}\,dy.$$
Elle donne la petite variation de $f$ quand $x$ varie de $dx$ et $y$ de $dy$.
:::

:::exemple
Avec $f = x^{2}y$ en $x = 3$ et $y = 2$ : $df = 12\,dx + 9\,dy$. Si $x$ augmente de $0{,}01$ et $y$ de $0{,}02$, $f$ augmente d'environ $0{,}12 + 0{,}18 = 0{,}30$. Le calcul exact donne $0{,}302$.
:::

:::question Dans $C = \dfrac{D}{V}$, que vaut $\dfrac{\partial C}{\partial V}$ ?
$D$ est traitée comme une constante, et la dérivée de $\dfrac{1}{V}$ est $-\dfrac{1}{V^{2}}$. Donc $\dfrac{\partial C}{\partial V} = -\dfrac{D}{V^{2}}$ : si le volume augmente, la concentration baisse.
:::`
      },
      {
        title: '3. Propager une incertitude',
        content: r`Une mesure s'écrit $x \pm \Delta x$. Ici, $\Delta x$ est l'**écart maximal** possible : c'est l'incertitude absolue. L'**incertitude relative** est $\dfrac{\Delta x}{|x|}$, sans unité.

<svg class="geo-svg-figure" viewBox="0 0 440 270" width="440" height="270" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe croissante et sa tangente au point d'abscisse a. Un petit intervalle a plus ou moins delta x sur l'axe horizontal est transformé par la tangente en un intervalle vertical f(a) plus ou moins valeur absolue de f prime de a fois delta x, ici plus large." xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="230" x2="432" y2="230" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,230 L428.7,226.7 L428.7,233.3 Z" fill="var(--text-main, #0f172a)"/><line x1="40" y1="230" x2="40" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M40,8 L36.7,15.3 L43.3,15.3 Z" fill="var(--text-main, #0f172a)"/><text x="434" y="265" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">x</text><text x="50" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">f(x)</text><line x1="188.5" y1="230" x2="188.5" y2="193.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="40" y1="193.6" x2="188.5" y2="193.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="228.4" y1="230" x2="228.4" y2="167" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="40" y1="167" x2="228.4" y2="167" stroke="var(--text-main, #0f172a)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="268.2" y1="230" x2="268.2" y2="140.3" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="40" y1="140.3" x2="268.2" y2="140.3" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M40,230 L45.4,229.9 L50.9,229.8 L56.3,229.5 L61.7,229.2 L67.2,228.7 L72.6,228.1 L78,227.4 L83.5,226.6 L88.9,225.8 L94.3,224.8 L99.8,223.7 L105.2,222.4 L110.6,221.1 L116.1,219.7 L121.5,218.2 L126.9,216.6 L132.4,214.8 L137.8,213 L143.2,211.1 L148.7,209 L154.1,206.9 L159.5,204.6 L165,202.3 L170.4,199.8 L175.8,197.2 L181.3,194.5 L186.7,191.8 L192.2,188.9 L197.6,185.9 L203,182.8 L208.5,179.6 L213.9,176.3 L219.3,172.9 L224.8,169.4 L230.2,165.7 L235.6,162 L241.1,158.2 L246.5,154.3 L251.9,150.2 L257.4,146.1 L262.8,141.8 L268.2,137.5 L273.7,133 L279.1,128.4 L284.5,123.8 L290,119 L295.4,114.1 L300.8,109.1 L306.3,104.1 L311.7,98.9 L317.1,93.6 L322.6,88.2 L328,82.6 L333.4,77 L338.9,71.3 L344.3,65.5 L349.7,59.6 L355.2,53.5 L360.6,47.4 L366,41.2" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><path d="M148.7,220.3 L373.3,70" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2" stroke-linejoin="round"/><circle cx="228.4" cy="167" r="5" fill="var(--text-main, #0f172a)"/><line x1="188.5" y1="238" x2="268.2" y2="238" stroke="var(--fig-orange, #b45309)" stroke-width="4"/><text x="228.4" y="257" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="15" font-weight="700" font-family="system-ui, sans-serif">a ± Δx</text><line x1="32" y1="193.6" x2="32" y2="140.3" stroke="var(--fig-orange, #b45309)" stroke-width="4"/><text x="52" y="130.3" fill="var(--fig-orange, #b45309)" text-anchor="start" font-size="15" font-weight="700" font-family="system-ui, sans-serif">f(a) ± |f′(a)| Δx</text><text x="366" y="108.8" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">tangente</text><text x="333.4" y="53.6" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="16" font-weight="700" font-family="system-ui, sans-serif">f</text></svg>

:::propriete Une variable
$\Delta f = |f'(a)|\,\Delta x$. Plus la tangente est raide, plus l'erreur est amplifiée.
:::

:::propriete Plusieurs variables : incertitude maximale
$$\Delta f = \left|\frac{\partial f}{\partial x}\right|\Delta x + \left|\frac{\partial f}{\partial y}\right|\Delta y.$$
On prend les valeurs absolues : dans le pire des cas, les erreurs s'ajoutent.
:::

:::exemple Une différence
Une masse d'eau est $M_2 - M_1$, avec $M_1 = 50{,}0 \pm 0{,}1$ g et $M_2 = 52{,}0 \pm 0{,}1$ g. L'incertitude est $0{,}1 + 0{,}1 = 0{,}2$ g. On trouve $2{,}0 \pm 0{,}2$ g : $10$ % d'erreur relative, alors que chaque pesée est précise à $0{,}2$ %.
:::

:::attention
Pour une somme **ou une différence**, les incertitudes absolues s'**ajoutent**. Elles ne se retranchent jamais.
:::

:::question Pourquoi éviter de calculer une petite quantité comme différence de deux grandes ?
Les incertitudes absolues s'ajoutent, alors que le résultat devient petit. L'erreur relative peut alors être énorme, comme dans l'exemple.
:::`
      },
      {
        title: '4. Produits et quotients : la différentielle logarithmique',
        content: r`:::propriete
Si $f = k\,x^{a}y^{b}$, avec $k$, $x$ et $y$ strictement positifs, alors
$$\frac{df}{f} = a\,\frac{dx}{x} + b\,\frac{dy}{y}.$$
L'incertitude relative maximale est donc
$$\frac{\Delta f}{f} = |a|\,\frac{\Delta x}{x} + |b|\,\frac{\Delta y}{y}.$$
:::

:::demonstration
1. On prend le logarithme : $\ln f = \ln k + a\ln x + b\ln y$.
2. On différentie chaque terme, avec $d(\ln x) = \dfrac{dx}{x}$. La constante $\ln k$ disparaît.
3. Pour le pire des cas, on prend les valeurs absolues.
:::

:::exemple L'indice de masse corporelle
$IMC = \dfrac{m}{h^{2}} = m\,h^{-2}$. Donc $\dfrac{\Delta IMC}{IMC} = \dfrac{\Delta m}{m} + 2\,\dfrac{\Delta h}{h}$. L'exposant $-2$ devient un coefficient $2$.
:::

:::exemple Un exposant élevé : le débit sanguin
Dans un petit vaisseau, le débit est proportionnel à $R^{4}$, où $R$ est le rayon (loi de Poiseuille). Une erreur de $5$ % sur $R$ donne environ $4 \times 5 = 20$ % d'erreur sur le débit. C'est aussi pourquoi un faible rétrécissement réduit fortement le débit.
:::

:::attention
Cette méthode ne vaut que pour les produits, quotients et puissances. Pour une somme, on revient aux incertitudes absolues.
:::

:::question Pour un quotient $\dfrac{x}{y}$, les incertitudes relatives se retranchent-elles ?
Non, elles s'ajoutent : $\left|-1\right| = 1$. On ne connaît pas le signe des erreurs, donc on envisage le pire des cas.
:::`
      },
      {
        title: '5. Erreurs systématiques, erreurs aléatoires',
        content: r`:::definition
• **Erreur systématique** : toujours dans le même sens. Une balance mal réglée affiche toujours $0{,}5$ kg de trop. Répéter la mesure n'y change rien : il faut étalonner l'appareil.
• **Erreur aléatoire** : tantôt en plus, tantôt en moins. La moyenne de plusieurs mesures la réduit.
:::

:::exemple
Dix pesées répétées donnent des résultats très proches, mais tous $0{,}5$ kg au-dessus de la vraie masse. Les mesures sont **fidèles** (peu dispersées), mais pas **justes**.
:::

:::propriete Deux façons de combiner les incertitudes
• **Incertitude maximale** : on additionne les contributions. C'est le pire des cas, et la règle de ce chapitre.
• **Incertitude-type** : chaque mesure est décrite par un écart type. Si les mesures sont indépendantes, ce sont les **variances** qui s'additionnent.
:::

Pour une somme $S = x + y$, on obtient ainsi :
$$\Delta S = \Delta x + \Delta y \quad \text{ou} \quad \sigma_S = \sqrt{\sigma_x^{2} + \sigma_y^{2}}.$$

:::exemple
Deux contributions de $3$ et de $4$ (en mg).
• Si ce sont des écarts maximaux, le total est au plus $3 + 4 = 7$ mg.
• Si ce sont des écarts types de mesures indépendantes, l'écart type du total est $\sqrt{9 + 16} = 5$ mg.
:::

:::propriete Produit ou quotient de mesures indépendantes
Ce sont les écarts types **relatifs** qui se combinent par la racine de la somme des carrés. Pour $Q = xy$ ou $Q = \dfrac{x}{y}$, si les erreurs sont petites :
$$\frac{\sigma_Q}{|Q|} \approx \sqrt{\left(\frac{\sigma_x}{x}\right)^{2} + \left(\frac{\sigma_y}{y}\right)^{2}}.$$
:::

:::exemple
Une dose est connue à $3$ % près et un volume à $4$ % près, en écart type. La concentration $\dfrac{D}{V}$ est connue à $\sqrt{3^{2} + 4^{2}} = 5$ % près. L'incertitude maximale donnerait $3 + 4 = 7$ %.
:::

:::question Pourquoi la seconde valeur est-elle plus petite ?
Il est rare que deux erreurs indépendantes soient toutes les deux grandes et de même sens : elles se compensent en partie. L'incertitude maximale, elle, envisage ce cas extrême.
:::`
      },
      {
        title: '6. Approximations au voisinage de 0',
        content: r`:::propriete Développements limités usuels
Pour $x$ proche de $0$ :
• $e^{x} \approx 1 + x + \dfrac{x^{2}}{2}$ ;
• $\ln(1 + x) \approx x - \dfrac{x^{2}}{2}$ ;
• $(1 + x)^{\alpha} \approx 1 + \alpha x$, donc $\sqrt{1 + x} \approx 1 + \dfrac{x}{2}$ et $\dfrac{1}{1+x} \approx 1 - x$.
:::

:::exemple De petites variations en pourcentage
Une concentration baisse selon $e^{-0{,}03t}$, avec $t$ en heures. En une heure, elle est multipliée par $e^{-0{,}03} \approx 1 - 0{,}03 = 0{,}97$ : une baisse d'environ $3$ %. La valeur exacte est $2{,}96$ %.
:::

:::contre-exemple Quand $x$ n'est pas petit
$e^{-0{,}5} \approx 0{,}607$, alors que $1 - 0{,}5 = 0{,}5$. L'approximation à l'ordre $1$ est mauvaise. Avec le terme en $x^{2}$, on trouve $0{,}625$ : déjà mieux.
:::

:::question Le rayon d'une artère diminue de 1 %. De combien le débit, proportionnel à $R^{4}$, diminue-t-il ?
$(1 - 0{,}01)^{4} \approx 1 - 4 \times 0{,}01 = 0{,}96$ : une baisse d'environ $4$ %.
:::`
      },
      {
        title: '7. Analyse dimensionnelle : vérifier une formule',
        content: r`:::idee
On ne peut égaler ou additionner que des grandeurs de même nature. Une formule qui affirme « des mètres $=$ des secondes » est fausse, sans aucun calcul.
:::

:::definition Dimension
La dimension d'une grandeur s'écrit avec les grandeurs de base : longueur $L$, masse $M$, temps $T$. On la note entre crochets.

| Grandeur | Dimension | Unité |
|:---|:---:|:---:|
| Vitesse | $L\,T^{-1}$ | m/s |
| Débit | $L^{3}\,T^{-1}$ | m³/s |
| Force | $M\,L\,T^{-2}$ | N |
| Pression | $M\,L^{-1}\,T^{-2}$ | Pa |
:::

:::propriete Règles
• Les deux membres d'une égalité ont la même dimension.
• On n'additionne que des termes de même dimension.
• L'argument d'une exponentielle ou d'un logarithme est **sans dimension**.
:::

:::exemple Trouver l'unité de $k$
Dans $e^{-kt}$, le produit $kt$ est sans dimension. Si $t$ est en heures, $k$ est donc en h$^{-1}$ : « par heure ».
:::

:::exemple Repérer une formule fausse
Un étudiant écrit : clairance $= \dfrac{k}{V}$, avec $k$ en h$^{-1}$ et $V$ en L. Il obtiendrait des h$^{-1}$·L$^{-1}$. Or une clairance est en L/h. La bonne formule est $k \times V$.
:::

:::attention
L'analyse dimensionnelle ne voit pas les nombres sans unité. Elle ne distingue pas $\dfrac{1}{2}mv^{2}$ de $mv^{2}$.
:::

:::question Une aire peut-elle être donnée par $2\pi R$ ?
Non : $2\pi R$ est une longueur. Une aire est en $L^{2}$, comme $\pi R^{2}$.
:::`
      },
      {
        title: '8. Logarithme décimal et pH',
        content: r`:::definition
$\log x = \dfrac{\ln x}{\ln 10}$ pour $x > 0$, et $\log(10^{n}) = n$. Avec $[\text{H}_3\text{O}^{+}]$ en mol/L,
$$\text{pH} = -\log\,[\text{H}_3\text{O}^{+}].$$
:::

:::propriete Mélange d'un acide faible $\text{AH}$ et de sa base $\text{A}^{-}$
$$\text{pH} = \text{p}K_a + \log\frac{[\text{A}^{-}]}{[\text{AH}]}.$$
:::

:::exemple Le pH du sang
Pour le couple CO$_2$ dissous / hydrogénocarbonate, $\text{p}K_a \approx 6{,}1$. Il y a environ $20$ fois plus d'hydrogénocarbonate que de CO$_2$ dissous. Donc $\text{pH} \approx 6{,}1 + \log 20 \approx 6{,}1 + 1{,}3 = 7{,}4$.
:::

:::propriete Incertitude sur un pH
La dérivée de $\log c$ est $\dfrac{1}{c\ln 10}$. Donc
$$\Delta\text{pH} = \frac{1}{\ln 10} \times \frac{\Delta c}{c} \approx 0{,}43 \times \frac{\Delta c}{c}.$$
:::

:::exemple
Une erreur de $10$ % sur la concentration ne change le pH que d'environ $0{,}043$.
:::

:::question Deux pH valent 7,4 et 7,1. L'écart est-il négligeable ?
Non. $10^{0{,}3} \approx 2$ : la concentration en ions oxonium a doublé. Pour le sang, un pH de $7{,}1$ est une acidose grave.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Incertitude relative par la différentielle logarithmique',
        example: r`Le volume d'une sphère est $V = \dfrac{4}{3}\pi R^{3}$, avec $R = 2{,}0 \pm 0{,}1$ cm. Quelle est l'incertitude relative maximale sur $V$ ?`,
        steps: [
          r`**Prendre le logarithme.** $\ln V = \ln\dfrac{4\pi}{3} + 3\ln R$.`,
          r`**Différentier.** $\dfrac{dV}{V} = 3\,\dfrac{dR}{R}$.`,
          r`**Remplacer.** $\dfrac{\Delta V}{V} = 3 \times \dfrac{0{,}1}{2{,}0} = 0{,}15$, soit $15$ %.`,
          r`**Interpréter.** $5$ % d'erreur sur le rayon donnent $15$ % d'erreur sur le volume : l'exposant $3$ multiplie l'erreur.`
        ]
      },
      {
        title: 'Méthode : Donner un résultat avec son incertitude',
        example: r`$m = 70 \pm 1$ kg et $h = 1{,}75 \pm 0{,}01$ m. Calculer l'IMC et son incertitude maximale.`,
        steps: [
          r`**Calculer la valeur.** $IMC = \dfrac{70}{1{,}75^{2}} \approx 22{,}86$ kg/m².`,
          r`**Calculer l'incertitude relative.** $\dfrac{1}{70} + 2 \times \dfrac{0{,}01}{1{,}75} \approx 0{,}0143 + 0{,}0114 = 0{,}0257$.`,
          r`**Revenir à l'incertitude absolue.** $0{,}0257 \times 22{,}86 \approx 0{,}59$.`,
          r`**Arrondir et conclure.** $IMC = 22{,}9 \pm 0{,}6$ kg/m². Donner quatre décimales n'aurait aucun sens.`
        ]
      },
      {
        title: 'Méthode : Vérifier une formule par ses dimensions',
        example: r`La concentration au plateau d'une perfusion est $C = \dfrac{R_0}{Cl}$, avec un débit $R_0$ en mg/h et une clairance $Cl$ en L/h. Est-ce homogène ?`,
        steps: [
          r`**Écrire les unités du membre de droite.** $\dfrac{\text{mg/h}}{\text{L/h}}$.`,
          r`**Simplifier.** $\dfrac{\text{mg}}{\text{h}} \times \dfrac{\text{h}}{\text{L}} = \dfrac{\text{mg}}{\text{L}}$.`,
          r`**Comparer.** Une concentration s'exprime bien en mg/L : la formule est homogène.`,
          r`**Conclure prudemment.** Elle est possible. Une formule non homogène, elle, serait sûrement fausse.`
        ]
      },
      {
        title: 'Méthode : Calculer un pH',
        example: r`Une solution a $[\text{H}_3\text{O}^{+}] = 2 \times 10^{-4}$ mol/L. Calculer son pH, avec $\log 2 \approx 0{,}301$.`,
        steps: [
          r`**Décomposer le logarithme.** $\log(2 \times 10^{-4}) = \log 2 + \log(10^{-4}) \approx 0{,}301 - 4 = -3{,}699$.`,
          r`**Prendre l'opposé.** $\text{pH} \approx 3{,}70$.`,
          r`**Contrôler.** La concentration est entre $10^{-4}$ et $10^{-3}$ : le pH doit être entre $3$ et $4$.`
        ]
      }
    ],
    traps: [
      r`Retrancher les incertitudes pour une différence ou un quotient : elles s'ajoutent toujours.`,
      r`Oublier l'exposant : pour $R^{4}$, l'incertitude relative est multipliée par $4$.`,
      r`Appliquer la différentielle logarithmique à une somme.`,
      r`Confondre incertitude relative et absolue : on multiplie la relative par la valeur de $f$.`,
      r`Croire que répéter les mesures corrige une erreur systématique.`,
      r`Additionner des écarts types : ce sont les variances qui s'additionnent.`,
      r`Confondre $\ln$ et $\log$ dans un calcul de pH.`
    ],
    recap: [
      r`Approximation affine : $f(a + h) \approx f(a) + f'(a)h$.`,
      r`$df = \dfrac{\partial f}{\partial x}dx + \dfrac{\partial f}{\partial y}dy$. Incertitude maximale : mêmes coefficients, en valeur absolue.`,
      r`Somme ou différence : les incertitudes **absolues** s'ajoutent.`,
      r`Produit, quotient, puissance : les incertitudes **relatives** s'ajoutent, multipliées par $|$exposant$|$.`,
      r`Erreurs types de mesures indépendantes : $\sqrt{\sigma_x^{2} + \sigma_y^{2}}$.`,
      r`Dimensions : même dimension des deux côtés, et argument d'une exponentielle sans dimension.`,
      r`$\text{pH} = -\log\,[\text{H}_3\text{O}^{+}]$ : un écart de $1$ correspond à un facteur $10$.`
    ],
    flashcards: [
      { q: r`Différentielle logarithmique de $f = x^{a}y^{b}$ ?`, a: r`$\dfrac{df}{f} = a\dfrac{dx}{x} + b\dfrac{dy}{y}$.` },
      { q: r`Développement de $\ln(1 + x)$ à l'ordre $2$ ?`, a: r`$x - \dfrac{x^{2}}{2}$.` },
      { q: r`Incertitude relative maximale sur $\dfrac{m}{h^{2}}$ ?`, a: r`$\dfrac{\Delta m}{m} + 2\dfrac{\Delta h}{h}$.` },
      { q: r`Dérivée de $\ln u$ ?`, a: r`$\dfrac{u'}{u}$.` },
      { q: 'Quelle erreur la répétition des mesures réduit-elle ?', a: 'L\'erreur aléatoire, pas l\'erreur systématique.' },
      { q: r`Unité de $k$ dans $e^{-kt}$ si $t$ est en heures ?`, a: r`h$^{-1}$ (par heure), car $kt$ est sans dimension.` },
      { q: 'Dimension d\'une pression ?', a: r`$M\,L^{-1}\,T^{-2}$ : une force divisée par une surface.` }
    ]
  };
})();
