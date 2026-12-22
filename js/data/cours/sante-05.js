/**
 * Cours sante-05 : logarithme népérien, demi-vie et pH. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-05'] = {
    title: 'PS-05 : Fonction logarithme népérien, demi-vie et pH',
    domain: 'Fonctions et suites',
    intro: r`La concentration d'un médicament est $20e^{-0{,}1t}$. Au bout de combien de temps sera-t-elle passée sous 5 mg/L ? L'inconnue est dans l'exposant : il faut un outil pour l'en faire descendre.

**La question du chapitre :** comment résoudre $e^{x} = a$ ? La réponse s'appelle le logarithme. Il sert aussi à calculer une demi-vie, et à mesurer l'acidité avec le pH.`,
    prerequis: [{ id: 'sante-04', pour: 'fonction exponentielle et modèles' }, { id: 'sante-01', pour: 'puissances de 10' }],
    objectives: [
      'Utiliser les propriétés du logarithme népérien.',
      r`Résoudre $e^{kt} = a$ et $q^{n} < a$.`,
      'Calculer une demi-vie ou un temps de doublement.',
      'Calculer un pH avec le logarithme décimal.'
    ],
    keyPoints: [
      {
        title: '1. Le logarithme défait l\'exponentielle',
        content: r`:::definition
Pour $x > 0$, le **logarithme népérien** de $x$, noté $\ln x$, est l'unique réel $y$ tel que $e^{y} = x$ :
$$y = \ln x \iff e^{y} = x.$$
:::

:::exemple
$\ln 1 = 0$, car $e^{0} = 1$. De même $\ln e = 1$ et $\ln(e^{3}) = 3$. À la calculatrice, $\ln 5 \approx 1{,}609$.
:::

:::propriete
• $e^{\ln x} = x$ pour tout $x > 0$, et $\ln(e^{y}) = y$ pour tout réel $y$.
• $\ln$ est **strictement croissante** sur $]0 ; +\infty[$.
• $\ln x < 0$ si $0 < x < 1$, et $\ln x > 0$ si $x > 1$.
:::

:::attention
$\ln x$ n'existe que pour $x > 0$ : une exponentielle ne donne jamais un nombre négatif ou nul.
:::

:::question Sans calculatrice, quel est le signe de $\ln 0{,}8$ ?
Négatif, car $0 < 0{,}8 < 1$. Ce signe sera important dans les inéquations.
:::`
      },
      {
        title: '2. Les règles de calcul',
        content: r`:::idee
L'exponentielle change les sommes en produits. Le logarithme fait l'inverse : il change les produits en sommes.
:::

:::theoreme
Pour $a > 0$, $b > 0$ et $n$ entier relatif :
• $\ln(ab) = \ln a + \ln b$ ;
• $\ln\dfrac{a}{b} = \ln a - \ln b$, et en particulier $\ln\dfrac{1}{b} = -\ln b$ ;
• $\ln(a^{n}) = n\ln a$.
:::

:::demonstration de la première règle
1. $e^{\ln a + \ln b} = e^{\ln a} \times e^{\ln b} = ab$.
2. Donc $\ln a + \ln b$ est le réel dont l'exponentielle vaut $ab$ : c'est $\ln(ab)$.
:::

:::exemple
$\ln 8 = \ln(2^{3}) = 3\ln 2$, et $\ln 0{,}25 = \ln\dfrac{1}{4} = -\ln 4 = -2\ln 2$.
:::

:::attention
Il n'y a pas de règle pour $\ln(a + b)$. Et $\ln(3x)$ vaut $\ln 3 + \ln x$, pas $3\ln x$.
:::`
      },
      {
        title: '3. Résoudre avec le logarithme',
        content: r`:::propriete Équation
Pour $a > 0$ : $\quad e^{x} = a \iff x = \ln a$.
:::

:::exemple
$4e^{0{,}5t} = 20 \iff e^{0{,}5t} = 5 \iff 0{,}5t = \ln 5 \iff t = 2\ln 5 \approx 3{,}22$.
:::

Quand l'inconnue est un nombre d'heures ou de prises, on rencontre $q^{n} < a$, avec $0 < q < 1$ : il reste une proportion $q$ à chaque étape.

:::propriete Inéquation $q^{n} < a$, avec $0 < q < 1$ et $a > 0$
$$\begin{aligned} q^{n} < a &\iff n\ln q < \ln a \\ &\iff n > \frac{\ln a}{\ln q}. \end{aligned}$$
Le sens change à la dernière étape, car $\ln q < 0$.
:::

:::exemple
$0{,}8^{n} < 0{,}05 \iff n > \dfrac{\ln 0{,}05}{\ln 0{,}8} \approx 13{,}4$. Le plus petit entier qui convient est $n = 14$.
:::

:::question Pourquoi arrondit-on 13,4 à 14, et pas à 13 ?
Il faut $n > 13{,}4$. Pour $n = 13$, $0{,}8^{13} \approx 0{,}055$ est encore trop grand. Pour $n = 14$, $0{,}8^{14} \approx 0{,}044$ convient.
:::`
      },
      {
        title: '4. Demi-vie et temps de doublement',
        content: r`:::definition
La **demi-vie** $T$ d'un médicament est la durée au bout de laquelle sa concentration est divisée par $2$.
:::

:::theoreme
Si $C(t) = C_0e^{-kt}$ avec $k > 0$, alors
$$T = \frac{\ln 2}{k}.$$
:::

:::demonstration
1. On cherche $T$ tel que $C_0e^{-kT} = \dfrac{C_0}{2}$. On divise par $C_0$ : $e^{-kT} = \dfrac{1}{2}$.
2. On prend le logarithme : $-kT = \ln\dfrac{1}{2} = -\ln 2$.
3. Donc $T = \dfrac{\ln 2}{k}$. Le nombre $C_0$ a disparu : la demi-vie ne dépend pas de la dose.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe décroissante de la quantité de médicament. Elle vaut 100 % au départ, 50 % après une demi-vie T, 25 % après 2T et 12,5 % après 3T." xmlns="http://www.w3.org/2000/svg"><line x1="48" y1="210" x2="432" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,210 L428.7,206.7 L428.7,213.3 Z" fill="var(--text-main, #0f172a)"/><line x1="48" y1="210" x2="48" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M48,8 L44.7,15.3 L51.3,15.3 Z" fill="var(--text-main, #0f172a)"/><text x="58" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">% de la dose</text><path d="M48,45.7 L54,53.5 L60,60.9 L65.9,68 L71.9,74.7 L77.9,81.1 L83.9,87.2 L89.9,93 L95.9,98.6 L101.8,103.8 L107.8,108.9 L113.8,113.7 L119.8,118.2 L125.8,122.6 L131.7,126.7 L137.7,130.7 L143.7,134.4 L149.7,138 L155.7,141.4 L161.7,144.7 L167.6,147.7 L173.6,150.7 L179.6,153.5 L185.6,156.2 L191.6,158.7 L197.5,161.2 L203.5,163.5 L209.5,165.7 L215.5,167.8 L221.5,169.8 L227.5,171.7 L233.4,173.5 L239.4,175.2 L245.4,176.9 L251.4,178.4 L257.4,179.9 L263.3,181.4 L269.3,182.7 L275.3,184 L281.3,185.2 L287.3,186.4 L293.3,187.5 L299.2,188.6 L305.2,189.6 L311.2,190.6 L317.2,191.5 L323.2,192.4 L329.1,193.2 L335.1,194 L341.1,194.8 L347.1,195.5 L353.1,196.2 L359.1,196.8 L365,197.4 L371,198 L377,198.6 L383,199.1 L389,199.7 L394.9,200.2 L400.9,200.6 L406.9,201.1" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="48" cy="45.7" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="40" y="50.2" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">100</text><text x="48" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0</text><line x1="48" y1="127.9" x2="133.5" y2="127.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="133.5" y1="127.9" x2="133.5" y2="210" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="133.5" cy="127.9" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="40" y="132.4" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">50</text><text x="133.5" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">T</text><line x1="48" y1="168.9" x2="218.9" y2="168.9" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="218.9" y1="168.9" x2="218.9" y2="210" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="218.9" cy="168.9" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="40" y="173.4" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">25</text><text x="218.9" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">2T</text><line x1="48" y1="189.5" x2="304.4" y2="189.5" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="304.4" y1="189.5" x2="304.4" y2="210" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="304.4" cy="189.5" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="40" y="194" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">12,5</text><text x="304.4" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">3T</text><text x="389.8" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">4T</text><text x="434" y="245" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">temps</text><text x="225" y="95" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">à chaque demi-vie T,</text><text x="225" y="111.4" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">la quantité est divisée par 2</text></svg>

:::propriete Après $n$ demi-vies
Il reste $\left(\dfrac{1}{2}\right)^{n}$ de la quantité de départ : la moitié, puis le quart, puis le huitième…
:::

:::exemple
Un médicament a une demi-vie de $6$ h. On en injecte $400$ mg. Au bout de $18$ h, soit $3$ demi-vies, il en reste $\dfrac{400}{2^{3}} = 50$ mg.
:::

:::remarque Temps de doublement
Pour une croissance $N(t) = N_0e^{kt}$, la population est multipliée par $2$ au bout de la même durée $\dfrac{\ln 2}{k}$.
:::

:::question On double la dose injectée. La durée pendant laquelle la concentration reste efficace double-t-elle ?
Non. Doubler $C_0$ ne fait gagner qu'**une** demi-vie : au bout d'une demi-vie, on se retrouve avec la concentration qu'aurait donnée la dose simple.
:::`
      },
      {
        title: '5. Logarithme décimal et pH',
        content: r`:::definition
Pour $x > 0$, le **logarithme décimal** est $\log x = \dfrac{\ln x}{\ln 10}$. Il vérifie $\log(10^{n}) = n$.
:::

Il suit les mêmes règles que $\ln$ : $\log(ab) = \log a + \log b$ et $\log\dfrac{a}{b} = \log a - \log b$.

:::definition pH
Pour une solution aqueuse, avec la concentration en ions oxonium $[\text{H}_3\text{O}^{+}]$ exprimée en mol/L :
$$\text{pH} = -\log\,[\text{H}_3\text{O}^{+}].$$
:::

:::exemple
• $[\text{H}_3\text{O}^{+}] = 10^{-2}$ mol/L : $\text{pH} = 2$ (suc gastrique).
• $[\text{H}_3\text{O}^{+}] = 4 \times 10^{-8}$ mol/L : $\text{pH} = -(\log 4 - 8) \approx 8 - 0{,}60 = 7{,}40$ (sang).
:::

:::propriete Lire une échelle logarithmique
Multiplier la concentration par $10$ fait **baisser** le pH de $1$. Plus une solution est acide, plus son pH est petit.
:::

:::question Le pH passe de 7 à 4. Par combien la concentration en ions oxonium est-elle multipliée ?
Par $10^{3} = 1\,000$, et non par $3$ : elle passe de $10^{-7}$ à $10^{-4}$ mol/L.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Déterminer une durée à partir d\'un modèle',
        example: r`Une concentration vaut $20$ mg/L à $t = 0$ et $15$ mg/L à $t = 2$ h, selon $C(t) = 20e^{-kt}$. Quand atteint-elle $5$ mg/L ?`,
        steps: [
          r`**Trouver $k$.** $20e^{-2k} = 15$, donc $e^{-2k} = 0{,}75$, puis $-2k = \ln 0{,}75$ et $k = -\dfrac{\ln 0{,}75}{2} \approx 0{,}144$.`,
          r`**Poser l'équation.** $20e^{-kt} = 5 \iff e^{-kt} = 0{,}25$.`,
          r`**Prendre le logarithme.** $-kt = \ln 0{,}25$, donc $t = \dfrac{\ln 4}{k}$.`,
          r`**Calculer.** $t \approx \dfrac{1{,}386}{0{,}144} \approx 9{,}6$ h.`,
          r`**Contrôler.** De $20$ à $5$, on divise par $4$ : il faut deux demi-vies, et $T = \dfrac{\ln 2}{k} \approx 4{,}8$ h. C'est cohérent.`
        ]
      },
      {
        title: 'Méthode : Trouver le plus petit entier vérifiant une condition',
        example: r`Il reste $100 \times 0{,}8^{n}$ % d'un produit après $n$ heures. À partir de quand en reste-t-il moins de $5$ % ?`,
        steps: [
          r`**Poser l'inéquation.** $100 \times 0{,}8^{n} < 5 \iff 0{,}8^{n} < 0{,}05$.`,
          r`**Prendre le logarithme.** $\ln$ est croissante : $n\ln 0{,}8 < \ln 0{,}05$.`,
          r`**Diviser par $\ln 0{,}8 < 0$.** Le sens change : $n > \dfrac{\ln 0{,}05}{\ln 0{,}8} \approx 13{,}4$.`,
          r`**Conclure et contrôler.** À partir de $14$ heures : $0{,}8^{13} \approx 0{,}055$ et $0{,}8^{14} \approx 0{,}044$.`
        ]
      },
      {
        title: 'Méthode : Calculer une quantité avec la demi-vie',
        example: r`Une demi-vie vaut $5$ h. Quelle proportion de la dose reste-t-il au bout de $12$ h ?`,
        steps: [
          r`**Compter les demi-vies.** $\dfrac{12}{5} = 2{,}4$ demi-vies.`,
          r`**Appliquer la formule.** Il reste $\left(\dfrac{1}{2}\right)^{2{,}4} = e^{-2{,}4\ln 2} \approx 0{,}19$.`,
          r`**Conclure.** Il reste environ $19$ % de la dose.`,
          r`**Contrôler.** Entre $2$ demi-vies ($25$ %) et $3$ demi-vies ($12{,}5$ %) : c'est cohérent.`
        ]
      }
    ],
    traps: [
      r`Écrire $\ln(a + b) = \ln a + \ln b$ : la règle porte sur un **produit**.`,
      r`Écrire $\ln(3x) = 3\ln x$ au lieu de $\ln 3 + \ln x$.`,
      r`Oublier de changer le sens de l'inéquation en divisant par $\ln q$, négatif si $0 < q < 1$.`,
      r`Calculer le logarithme d'un nombre négatif ou nul : il n'existe pas.`,
      r`Croire que la demi-vie dépend de la dose.`,
      r`Associer un pH élevé à une forte acidité : c'est l'inverse.`
    ],
    recap: [
      r`$y = \ln x \iff e^{y} = x$, pour $x > 0$. On a $\ln 1 = 0$ et $\ln e = 1$.`,
      r`$\ln(ab) = \ln a + \ln b$, $\ln\dfrac{a}{b} = \ln a - \ln b$ et $\ln(a^{n}) = n\ln a$.`,
      r`$e^{x} = a \iff x = \ln a$, pour $a > 0$.`,
      r`Si $0 < q < 1$ : $q^{n} < a \iff n > \dfrac{\ln a}{\ln q}$.`,
      r`Demi-vie : $T = \dfrac{\ln 2}{k}$. Après $n$ demi-vies, il reste $\dfrac{1}{2^{n}}$ de la quantité.`,
      r`$\text{pH} = -\log\,[\text{H}_3\text{O}^{+}]$. Un pH qui baisse de $1$ : concentration multipliée par $10$.`
    ],
    flashcards: [
      { q: r`Solution de $e^{x} = a$ pour $a > 0$ ?`, a: r`$x = \ln a$.` },
      { q: r`Demi-vie de $C_0e^{-kt}$ ?`, a: r`$T = \dfrac{\ln 2}{k}$ : elle ne dépend pas de $C_0$.` },
      { q: r`Simplifier $\ln(a^{n})$.`, a: r`$n\ln a$.` },
      { q: r`Signe de $\ln q$ pour $0 < q < 1$ ?`, a: r`Négatif.` },
      { q: 'Quelle part de la dose reste-t-il après 3 demi-vies ?', a: r`$\dfrac{1}{2^{3}} = \dfrac{1}{8}$, soit $12{,}5$ %.` },
      { q: 'Définition du pH ?', a: r`$\text{pH} = -\log\,[\text{H}_3\text{O}^{+}]$, avec la concentration en mol/L.` },
      { q: r`Que vaut $\log(10^{-5})$ ?`, a: r`$-5$.` }
    ]
  };
})();
