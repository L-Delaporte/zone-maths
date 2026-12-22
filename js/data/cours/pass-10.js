/**
 * Cours pass-10 : équations différentielles et pharmacocinétique. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-10'] = {
    title: 'PA-10 : Équations différentielles et modèles pharmacocinétiques',
    domain: 'Équations différentielles',
    intro: r`On installe une perfusion à débit constant. La concentration monte, puis se stabilise. À quelle valeur ? Au bout de combien de temps ? Et si l'on double le débit, est-ce deux fois plus rapide ?

**La question du chapitre :** comment prévoir une concentration quand on connaît seulement la façon dont elle **varie** ? Une équation différentielle relie la vitesse $C'(t)$ à la valeur $C(t)$. La résoudre, c'est retrouver $C(t)$.`,
    prerequis: [{ id: 'sante-04', pour: 'fonctions exponentielles' }, { id: 'sante-05', pour: 'logarithme et demi-vie' }, { id: 'sante-11', pour: 'primitives et aire sous la courbe' }],
    objectives: [
      r`Résoudre $y' = ay + b$ avec une condition initiale.`,
      'Modéliser l\'élimination d\'un médicament et relier demi-vie, clairance et volume de distribution.',
      'Calculer une aire sous la courbe et une biodisponibilité.',
      'Calculer le plateau d\'une perfusion et d\'une administration répétée.',
      'Modéliser une décroissance radioactive.'
    ],
    keyPoints: [
      {
        title: r`1. Résoudre $y' = ay$ et $y' = ay + b$`,
        content: r`:::idee
$y' = ay$ se lit : « la vitesse est proportionnelle à la quantité ». C'est ce que font les exponentielles.
:::

:::theoreme
• Les solutions de $y' = ay$ sur $\mathbb{R}$ sont les fonctions $y(t) = Ke^{at}$, avec $K$ réel.
• Pour $a \neq 0$, les solutions de $y' = ay + b$ sont les fonctions
$$y(t) = Ke^{at} - \frac{b}{a}.$$
:::

:::demonstration
1. Pour $y' = ay$, on pose $z(t) = y(t)e^{-at}$. Alors $z' = (y' - ay)e^{-at} = 0$, donc $z$ est constante : $y = Ke^{at}$.
2. Pour $y' = ay + b$, la constante $y^{*} = -\dfrac{b}{a}$ est solution, car $0 = ay^{*} + b$.
3. La différence $w = y - y^{*}$ vérifie $w' = aw$. Donc $w = Ke^{at}$, et $y = Ke^{at} + y^{*}$.
:::

:::propriete Condition initiale et équilibre
Connaître $y(0)$ donne $K$ : il y a **une seule** solution. Si $a < 0$, elle tend vers l'équilibre $-\dfrac{b}{a}$.
:::

:::exemple
$y' = -0{,}5y + 2$ avec $y(0) = 1$. Équilibre : $-\dfrac{2}{-0{,}5} = 4$. Puis $y(0) = K + 4 = 1$, donc $K = -3$ et $y(t) = 4 - 3e^{-0{,}5t}$. La solution part de $1$ et monte vers $4$.
:::

:::question Sans résoudre, comment trouver l'équilibre de $y' = -2y + 6$ ?
À l'équilibre, plus rien ne varie : $y' = 0$. Donc $-2y + 6 = 0$, et $y = 3$.
:::`
      },
      {
        title: '2. Second membre variable',
        content: r`:::propriete
Pour $y' = f(t)$, les solutions sont les primitives de $f$. Pour $y' = ay + g(t)$, si $y_p$ est **une** solution connue, toutes les solutions sont
$$y(t) = Ke^{at} + y_p(t).$$
:::

L'énoncé indique en général la forme de $y_p$. On remplace dans l'équation, puis on identifie les coefficients.

:::exemple
$y' = -y + 2t$. On cherche $y_p(t) = \alpha t + \beta$.
• On remplace : $\alpha = -(\alpha t + \beta) + 2t = (2 - \alpha)t - \beta$.
• On identifie : $2 - \alpha = 0$ et $\alpha = -\beta$. Donc $\alpha = 2$ et $\beta = -2$.
• Les solutions sont $y(t) = Ke^{-t} + 2t - 2$.
:::

:::remarque Primitives utiles
• $e^{kt}$ a pour primitive $\dfrac{1}{k}e^{kt}$, si $k \neq 0$.
• $t^{n}$ a pour primitive $\dfrac{t^{n+1}}{n+1}$, pour $n$ entier positif.
• $u'e^{u}$ a pour primitive $e^{u}$, et $\dfrac{u'}{u}$ a pour primitive $\ln u$ si $u > 0$.
:::

:::question Comment vérifier une solution particulière en quelques secondes ?
On dérive et on remplace. Ici, $y_p' = 2$ et $-y_p + 2t = -(2t - 2) + 2t = 2$. Les deux membres sont égaux.
:::`
      },
      {
        title: '3. L\'élimination d\'un médicament',
        content: r`On représente l'organisme par **un compartiment** : un réservoir où le médicament se répartit, puis s'élimine.

:::definition
On injecte une dose $D$ en une fois, dans un **volume de distribution** $V$. La concentration vérifie
$$C'(t) = -kC(t) \quad \text{et} \quad C(0) = \frac{D}{V}.$$
On note $C_0$ cette concentration initiale.
Le nombre $k > 0$ est la **constante d'élimination**, en h$^{-1}$.
:::

:::propriete
$$C(t) = C_0e^{-kt} \quad \text{et} \quad t_{1/2} = \frac{\ln 2}{k}.$$
Après $n$ demi-vies, $C = \dfrac{C_0}{2^{n}}$. La demi-vie $t_{1/2}$ ne dépend pas de la dose.
:::

:::exemple
Dose $D = 400$ mg, $V = 40$ L et $k = 0{,}1$ h$^{-1}$. Alors $C_0 = 10$ mg/L et $t_{1/2} \approx \dfrac{0{,}693}{0{,}1} \approx 6{,}9$ h. Après deux demi-vies, soit $13{,}9$ h, il reste $2{,}5$ mg/L.
:::

:::propriete Trouver $k$ avec deux dosages
Si la concentration passe de $C_1$ à $C_2$ en une durée $\Delta t$ :
$$k = \frac{\ln(C_1/C_2)}{\Delta t}.$$
:::

:::propriete Lire un graphique à axe logarithmique
On place souvent $C$ sur un axe où **multiplier par $10$** correspond toujours à la même distance. Comme $\ln C(t) = \ln C_0 - kt$, la courbe devient une **droite descendante**.
• Une même distance vers le bas correspond à une même division : la demi-vie se lit n'importe où sur la droite.
• Les graduations ne sont pas régulières : le milieu entre $1$ et $10$ est $\sqrt{10} \approx 3{,}2$, et non $5{,}5$.
• La valeur $0$ n'y figure jamais.
:::

:::attention
$V$ est un volume **apparent**. Un médicament qui se fixe dans les tissus laisse peu de concentration dans le sang : son $V$ peut dépasser largement le volume du corps.
:::

:::question Après 3 demi-vies, reste-t-il un sixième de la dose ?
Non, un **huitième** : on divise par $2$ trois fois de suite, donc par $2^{3} = 8$.
:::`
      },
      {
        title: '4. Clairance, aire sous la courbe et biodisponibilité',
        content: r`:::definition Clairance
C'est le volume de sang totalement débarrassé du médicament par unité de temps :
$$Cl = kV.$$
Elle s'exprime en L/h. On la note aussi $CL$.
:::

:::propriete Aire sous la courbe
Après une injection intraveineuse, l'aire sous la courbe de $C$, de $0$ à l'infini, vaut $\text{AUC} = \dfrac{C_0}{k}$. On en déduit
$$Cl = \frac{D}{\text{AUC}}.$$
:::

:::demonstration
1. $\displaystyle\int_0^{T} C_0e^{-kt}\,dt = \frac{C_0}{k}\left(1 - e^{-kT}\right)$, qui tend vers $\dfrac{C_0}{k}$.
2. Comme $C_0 = \dfrac{D}{V}$, on a $\text{AUC} = \dfrac{D}{kV} = \dfrac{D}{Cl}$.
:::

:::exemple
Avec les données précédentes : $Cl = 0{,}1 \times 40 = 4$ L/h et $\text{AUC} = \dfrac{10}{0{,}1} = 100$ mg·h/L. On vérifie : $\dfrac{400}{100} = 4$ L/h.
:::

:::definition Biodisponibilité
Par voie orale, seule une fraction $F$ de la dose atteint la circulation générale ($0 < F \leq 1$). À **dose égale** :
$$F = \frac{\text{AUC orale}}{\text{AUC intraveineuse}}.$$
Dans les formules, on remplace alors $D$ par $F \times D$.
:::

:::exemple
$400$ mg par voie orale donnent une AUC de $60$ mg·h/L, contre $100$ par voie intraveineuse. Donc $F = 0{,}6$. Pour la même exposition, il faut $\dfrac{400}{0{,}6} \approx 667$ mg par voie orale.
:::

:::question Un patient insuffisant rénal a une clairance divisée par deux. Que devient l'exposition, à dose égale ?
$\text{AUC} = \dfrac{D}{Cl}$ : elle **double**. C'est pourquoi on diminue la dose, ou on espace les prises.
:::`
      },
      {
        title: '5. La perfusion à débit constant',
        content: r`:::idee
La quantité de médicament varie de « ce qui entre moins ce qui sort ». Au début, il sort peu : la concentration monte. À l'équilibre, il sort autant qu'il entre.
:::

:::propriete
Avec un débit $R_0$ (en mg/h) et $C(0) = 0$ :
$$C'(t) = \frac{R_0}{V} - kC(t).$$
La solution est $C(t) = C_{ss}\left(1 - e^{-kt}\right)$, avec le **plateau**
$$C_{ss} = \frac{R_0}{kV} = \frac{R_0}{Cl}.$$
:::

:::demonstration
1. L'équation est $y' = ay + b$, avec $a = -k$ et $b = \dfrac{R_0}{V}$.
2. L'équilibre est $-\dfrac{b}{a} = \dfrac{R_0}{kV}$, noté $C_{ss}$.
3. $C(0) = K + C_{ss} = 0$ donne $K = -C_{ss}$.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Montée de la concentration pendant une perfusion à débit constant. La courbe atteint 50 % du plateau après une demi-vie, 75 % après deux, 87,5 % après trois et environ 97 % après cinq." xmlns="http://www.w3.org/2000/svg"><line x1="60" y1="210" x2="432" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,210 L428.7,206.7 L428.7,213.3 Z" fill="var(--text-main, #0f172a)"/><line x1="60" y1="210" x2="60" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M60,8 L56.7,15.3 L63.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="116" y1="210" x2="116" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="116" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="172" y1="210" x2="172" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="172" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="228" y1="210" x2="228" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="228" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="284" y1="210" x2="284" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="284" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="340" y1="210" x2="340" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="340" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="396" y1="210" x2="396" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="396" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="55" y1="129.3" x2="60" y2="129.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="52" y="133.8" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,5</text><line x1="55" y1="88.9" x2="60" y2="88.9" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="52" y="93.4" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,75</text><line x1="55" y1="48.6" x2="60" y2="48.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="52" y="53.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="434" y="245" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">nombre de demi-vies</text><text x="70" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">part du plateau</text><line x1="60" y1="48.6" x2="412.8" y2="48.6" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M60,210 L65.9,198.7 L71.8,188.1 L77.6,178.3 L83.5,169.2 L89.4,160.8 L95.3,152.9 L101.2,145.6 L107,138.8 L112.9,132.4 L118.8,126.5 L124.7,121.1 L130.6,116 L136.4,111.3 L142.3,106.9 L148.2,102.8 L154.1,99 L160,95.4 L165.8,92.1 L171.7,89.1 L177.6,86.2 L183.5,83.6 L189.4,81.1 L195.2,78.9 L201.1,76.7 L207,74.8 L212.9,72.9 L218.8,71.2 L224.6,69.6 L230.5,68.2 L236.4,66.8 L242.3,65.5 L248.2,64.3 L254,63.2 L259.9,62.2 L265.8,61.2 L271.7,60.3 L277.6,59.5 L283.4,58.8 L289.3,58 L295.2,57.4 L301.1,56.8 L307,56.2 L312.8,55.7 L318.7,55.2 L324.6,54.7 L330.5,54.3 L336.4,53.9 L342.2,53.5 L348.1,53.2 L354,52.8 L359.9,52.5 L365.8,52.3 L371.6,52 L377.5,51.8 L383.4,51.5 L389.3,51.3 L395.2,51.1 L401,51 L406.9,50.8 L412.8,50.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><line x1="116" y1="210" x2="116" y2="129.3" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="116" cy="129.3" r="4.5" fill="var(--fig-bleu, #2563eb)"/><text x="124" y="148.3" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">50 %</text><line x1="172" y1="210" x2="172" y2="88.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="172" cy="88.9" r="4.5" fill="var(--fig-bleu, #2563eb)"/><text x="180" y="107.9" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">75 %</text><line x1="228" y1="210" x2="228" y2="68.8" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="228" cy="68.8" r="4.5" fill="var(--fig-bleu, #2563eb)"/><text x="236" y="87.8" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">87,5 %</text><line x1="340" y1="210" x2="340" y2="53.6" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="340" cy="53.6" r="4.5" fill="var(--fig-bleu, #2563eb)"/><text x="348" y="72.6" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">97 %</text><text x="65.6" y="40.6" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">plateau</text></svg>

:::exemple
$R_0 = 30$ mg/h et $Cl = 5$ L/h : le plateau est $\dfrac{30}{5} = 6$ mg/L. Avec une demi-vie de $7$ h, on atteint environ $97$ % du plateau après $5 \times 7 = 35$ h.
:::

:::propriete Dose de charge
Pour atteindre tout de suite une concentration $C$, on injecte $D = C \times V$, puis on entretient avec la perfusion.
:::

:::question On double le débit. Le plateau est-il atteint plus vite ?
Non. Le plateau est deux fois plus **haut**, mais il faut toujours environ $5$ demi-vies : la vitesse ne dépend que de $k$.
:::`
      },
      {
        title: '6. Les prises répétées',
        content: r`On administre la même dose toutes les $\tau$ heures. Entre deux prises, la concentration est multipliée par $e^{-k\tau}$.

:::propriete Régime d'équilibre
Pour des injections intraveineuses de dose $D$, la concentration juste après chaque prise tend vers
$$C_{\max} = \frac{D/V}{1 - e^{-k\tau}}.$$
Juste avant la prise suivante, elle vaut $C_{\min} = C_{\max}\,e^{-k\tau}$.
:::

:::demonstration
1. Si $C_n$ est la concentration juste après la prise numéro $n$, alors $C_{n+1} = C_n\,e^{-k\tau} + \dfrac{D}{V}$.
2. C'est une suite arithmético-géométrique, de raison $e^{-k\tau}$ comprise entre $0$ et $1$.
3. Elle tend vers son équilibre $\ell = \ell e^{-k\tau} + \dfrac{D}{V}$, soit $\ell = \dfrac{D/V}{1 - e^{-k\tau}}$.
:::

:::exemple Une prise à chaque demi-vie
Alors $e^{-k\tau} = \dfrac{1}{2}$. Si chaque dose apporte $10$ mg/L, le maximum tend vers $\dfrac{10}{1 - 0{,}5} = 20$ mg/L et le minimum vers $10$ mg/L.
:::

:::propriete Concentration moyenne à l'équilibre
$$C_{\text{moy}} = \frac{F \times D}{Cl \times \tau}.$$
C'est la formule du plateau d'une perfusion : $\dfrac{F \times D}{\tau}$ est le débit moyen de médicament.
:::

:::question Mieux vaut 200 mg toutes les 24 h, ou 100 mg toutes les 12 h ?
La concentration moyenne est la même, car $\dfrac{D}{\tau}$ ne change pas. Mais avec des prises plus rapprochées, l'écart entre maximum et minimum est plus petit : moins de risques de surdosage ou d'inefficacité.
:::`
      },
      {
        title: '7. La décroissance radioactive',
        content: r`:::propriete
Le nombre $N$ de noyaux radioactifs vérifie $N'(t) = -\lambda N(t)$. Donc
$$N(t) = N_0e^{-\lambda t} \quad \text{et} \quad T_{1/2} = \frac{\ln 2}{\lambda}.$$
:::

:::definition Activité
L'**activité** $A(t) = \lambda N(t)$ est le nombre de désintégrations par seconde, en **becquerels** (Bq). Elle décroît de la même façon :
$$A(t) = A_0e^{-\lambda t} = \frac{A_0}{2^{\,t/T_{1/2}}}.$$
:::

:::exemple
Le technétium $99$m, utilisé en scintigraphie, a une période de $6$ h. Une activité de $800$ MBq devient, après $24$ h (soit $4$ périodes), $\dfrac{800}{2^{4}} = 50$ MBq.
:::

:::remarque Lien avec les probabilités
La durée de vie d'un noyau suit une loi exponentielle de paramètre $\lambda$ (PA-05). À l'échelle d'un grand nombre de noyaux, cela donne la courbe $N_0e^{-\lambda t}$.
:::

:::question Un médicament radioactif est aussi éliminé par l'organisme. Les deux phénomènes s'ajoutent-ils ?
Oui, par leurs constantes : $k_{\text{total}} = \lambda + k$. L'activité dans le corps diminue plus vite que par la seule radioactivité.
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Résoudre $y' = ay + b$ avec une condition initiale`,
        example: r`Résoudre $y' = -0{,}5y + 2$ avec $y(0) = 1$.`,
        steps: [
          r`**Trouver l'équilibre.** $-0{,}5y + 2 = 0$ donne $y^{*} = 4$.`,
          r`**Écrire la forme générale.** $y(t) = Ke^{-0{,}5t} + 4$.`,
          r`**Utiliser la condition initiale.** $y(0) = K + 4 = 1$, donc $K = -3$.`,
          r`**Conclure et contrôler.** $y(t) = 4 - 3e^{-0{,}5t}$. On a $y(0) = 1$ et $y'(0) = 1{,}5$, comme $-0{,}5 \times 1 + 2$.`
        ]
      },
      {
        title: 'Méthode : Calculer le plateau d\'une perfusion',
        example: r`Perfusion à $R_0 = 30$ mg/h, $V = 50$ L et $t_{1/2} = 7$ h (on prend $\ln 2 \approx 0{,}7$).`,
        steps: [
          r`**Calculer la constante d'élimination.** $k = \dfrac{\ln 2}{t_{1/2}} \approx \dfrac{0{,}7}{7} = 0{,}1$ h$^{-1}$.`,
          r`**Calculer la clairance.** $Cl = kV = 0{,}1 \times 50 = 5$ L/h.`,
          r`**Calculer le plateau.** $C_{ss} = \dfrac{R_0}{Cl} = \dfrac{30}{5} = 6$ mg/L.`,
          r`**Donner un délai.** Environ $97$ % du plateau après $5$ demi-vies, soit $35$ h.`,
          r`**Contrôler les unités.** Des mg/h divisés par des L/h donnent des mg/L.`
        ]
      },
      {
        title: 'Méthode : Déterminer k, V et la clairance à partir de dosages',
        example: r`Après l'injection de $500$ mg, la concentration vaut $8$ mg/L à $2$ h et $2$ mg/L à $10$ h.`,
        steps: [
          r`**Calculer $k$.** $k = \dfrac{\ln(8/2)}{10 - 2} = \dfrac{\ln 4}{8} \approx 0{,}173$ h$^{-1}$. La demi-vie est $4$ h, car la concentration est divisée par $4$ en $8$ h.`,
          r`**Remonter à $C_0$.** $C(2) = C_0e^{-2k} = 8$, donc $C_0 = 8 \times e^{0{,}173 \times 2} \approx 8 \times 1{,}414 \approx 11{,}3$ mg/L.`,
          r`**Calculer $V$.** $V = \dfrac{D}{C_0} \approx \dfrac{500}{11{,}3} \approx 44{,}2$ L.`,
          r`**Calculer la clairance.** $Cl = kV \approx 0{,}173 \times 44{,}2 \approx 7{,}7$ L/h.`,
          r`**Contrôler.** $C(2) = 11{,}3 \times e^{-0{,}347} \approx 8$ : on retrouve le premier dosage.`
        ]
      }
    ],
    traps: [
      r`Écrire $t_{1/2} = k\ln 2$ : c'est $\dfrac{\ln 2}{k}$. Une grande constante $k$ donne une petite demi-vie.`,
      r`Croire qu'un débit plus élevé fait atteindre le plateau plus vite.`,
      r`Croire que la demi-vie double quand on double la dose.`,
      r`Mélanger les unités : $k$ en h$^{-1}$ exige un temps en heures.`,
      r`Confondre volume de distribution et volume sanguin.`,
      r`Déterminer $K$ avant d'avoir ajouté la solution d'équilibre.`,
      r`Comparer deux AUC pour trouver $F$ alors que les doses sont différentes.`
    ],
    recap: [
      r`$y' = ay + b$ : $y(t) = Ke^{at} - \dfrac{b}{a}$, et $K$ se calcule avec $y(0)$.`,
      r`Injection : $C(t) = C_0e^{-kt}$, $C_0 = \dfrac{D}{V}$ et $t_{1/2} = \dfrac{\ln 2}{k}$.`,
      r`$Cl = kV = \dfrac{D}{\text{AUC}}$ et $\text{AUC} = \dfrac{C_0}{k}$.`,
      r`Voie orale : $F = \dfrac{\text{AUC orale}}{\text{AUC intraveineuse}}$ à dose égale.`,
      r`Perfusion : plateau $C_{ss} = \dfrac{R_0}{Cl}$, atteint à $97$ % en $5$ demi-vies.`,
      r`Prises répétées : $C_{\text{moy}} = \dfrac{F \times D}{Cl \times \tau}$.`,
      r`Radioactivité : $A(t) = \dfrac{A_0}{2^{\,t/T_{1/2}}}$.`
    ],
    flashcards: [
      { q: r`Demi-vie en fonction de $k$ ?`, a: r`$t_{1/2} = \dfrac{\ln 2}{k}$.` },
      { q: 'Concentration au plateau d\'une perfusion ?', a: r`$C_{ss} = \dfrac{R_0}{kV} = \dfrac{R_0}{Cl}$.` },
      { q: r`Solutions de $y' = ay + b$, avec $a \neq 0$ ?`, a: r`$y(t) = Ke^{at} - \dfrac{b}{a}$.` },
      { q: 'Fraction du plateau atteinte après 5 demi-vies ?', a: r`Environ $97$ %, car $1 - 2^{-5} \approx 0{,}97$.` },
      { q: r`Biodisponibilité $F$ par voie orale ?`, a: r`La fraction de la dose qui atteint la circulation générale : $F = \dfrac{\text{AUC orale}}{\text{AUC intraveineuse}}$, à dose égale.` },
      { q: r`Solutions de $y' = ay + g(t)$, connaissant une solution particulière $y_p$ ?`, a: r`$y(t) = Ke^{at} + y_p(t)$, avec $K$ réel.` },
      { q: r`Lien entre clairance, $k$ et $V$ ?`, a: r`$Cl = kV$.` }
    ]
  };
})();
