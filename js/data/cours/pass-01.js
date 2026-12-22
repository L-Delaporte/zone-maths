/**
 * Cours pass-01 : statistique descriptive. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-01'] = {
    title: 'PA-01 : Statistique descriptive : paramètres de position et de dispersion',
    domain: 'Statistique descriptive',
    intro: r`On mesure la glycémie de 200 patients : 200 nombres, illisibles tels quels. Deux nombres bien choisis suffisent souvent à les résumer : où se situe le **centre**, et à quel point les valeurs sont **dispersées**.

**La question du chapitre :** quel résumé choisir selon la variable, et que devient-il quand on change d'unité ou qu'on réunit deux groupes ? Ces calculs servent dans toute la suite : intervalles de confiance, tests, corrélation.`,
    prerequis: [{ id: 'sante-10', pour: 'moyenne, écart type, médiane, quartiles' }, { pour: 'notation $\\sum$ : une somme de termes' }],
    objectives: [
      'Reconnaître le type d\'une variable.',
      'Calculer moyenne, médiane, mode, variance, écart type et coefficient de variation.',
      'Utiliser la formule de König-Huygens.',
      r`Choisir entre un diviseur $n$ et un diviseur $n - 1$.`,
      'Prévoir l\'effet d\'un changement d\'unité ou d\'une réunion de deux groupes.'
    ],
    keyPoints: [
      {
        title: '1. Reconnaître le type d\'une variable',
        content: r`:::idee
Avant de calculer, on regarde la nature des données. Une moyenne de groupes sanguins n'a aucun sens.
:::

:::definition
• **Qualitative nominale** : des catégories sans ordre (groupe sanguin).
• **Qualitative ordinale** : des catégories ordonnées (douleur faible, modérée, forte).
• **Quantitative discrète** : des valeurs isolées, souvent un comptage (nombre de consultations).
• **Quantitative continue** : une mesure qui peut prendre toute valeur d'un intervalle (glycémie, taille).
:::

:::exemple Que peut-on calculer ?
• Variable **nominale** : le mode seulement.
• Variable **ordinale** : le mode et la médiane.
• Variable **quantitative** : le mode, la médiane et la moyenne.
:::

:::question Le stade d'une tumeur est noté 1, 2, 3 ou 4. Est-ce une variable quantitative ?
Non : elle est qualitative ordinale. Le stade $4$ est plus grave que le stade $2$, mais pas « deux fois plus ». Coder par des nombres ne rend pas une variable quantitative.
:::`
      },
      {
        title: '2. Paramètres de position : où est le centre ?',
        content: r`:::definition
Pour une série $x_1, \dots, x_n$ :
• la **moyenne** est $\bar{x} = \dfrac{1}{n}\sum_{i=1}^{n} x_i$ ; si la valeur $x_k$ apparaît $n_k$ fois, $\bar{x} = \dfrac{1}{n}\sum_k n_kx_k$ ;
• la **médiane** partage la série rangée en deux moitiés ;
• le **mode** est la valeur la plus fréquente.
:::

:::definition Quartiles
$Q_1$ est la plus petite valeur de la série telle qu'au moins $25$ % des valeurs lui soient inférieures ou égales. Son rang est le premier entier supérieur ou égal à $\dfrac{n}{4}$. Pour $Q_3$, on prend $75$ % et $\dfrac{3n}{4}$.
:::

:::exemple Durées de séjour : 2, 3, 3, 4, 5, 6, 40 jours
• Mode : $3$. Médiane : 4e valeur, $4$ jours.
• Moyenne : $\dfrac{63}{7} = 9$ jours. Le séjour de $40$ jours la tire vers le haut.
• $\dfrac{7}{4} = 1{,}75$ : $Q_1$ est la 2e valeur, $3$. $\dfrac{21}{4} = 5{,}25$ : $Q_3$ est la 6e valeur, $6$.
:::

:::propriete Robustesse
La médiane est **robuste** : une valeur aberrante la change peu. La moyenne ne l'est pas. Une moyenne nettement supérieure à la médiane signale souvent une série étalée vers les grandes valeurs.
:::

:::remarque
D'autres conventions existent pour les quartiles (logiciels, calculatrices). On suit celle de l'énoncé.
:::

:::question Pour résumer des durées de séjour, moyenne ou médiane ?
La médiane décrit mieux le séjour d'un patient typique. La moyenne reste utile pour prévoir le nombre total de journées : moyenne $\times$ nombre de patients.
:::`
      },
      {
        title: '3. Variance, écart type et formule de König-Huygens',
        content: r`Ces deux séries ont la même moyenne, $5$. Il faut un second nombre pour les distinguer.

<svg class="geo-svg-figure" viewBox="0 0 440 178" width="440" height="178" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux séries de cinq points sur un axe de 0 à 10. Série A : 4 ; 4,5 ; 5 ; 5,5 ; 6, resserrée autour de la moyenne 5, écart type environ 0,71. Série B : 1 ; 3 ; 5 ; 7 ; 9, de même moyenne 5 mais beaucoup plus étalée, écart type environ 2,83." xmlns="http://www.w3.org/2000/svg"><line x1="60" y1="56" x2="420" y2="56" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="24" y="61" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-weight="700" font-family="system-ui, sans-serif">Série A</text><circle cx="204" cy="56" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="222" cy="56" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="240" cy="56" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="258" cy="56" r="6" fill="var(--fig-bleu, #2563eb)"/><circle cx="276" cy="56" r="6" fill="var(--fig-bleu, #2563eb)"/><line x1="60" y1="122" x2="420" y2="122" stroke="var(--text-muted, #64748b)" stroke-width="1.3"/><text x="24" y="127" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-weight="700" font-family="system-ui, sans-serif">Série B</text><circle cx="96" cy="122" r="6" fill="var(--fig-rouge, #dc2626)"/><circle cx="168" cy="122" r="6" fill="var(--fig-rouge, #dc2626)"/><circle cx="240" cy="122" r="6" fill="var(--fig-rouge, #dc2626)"/><circle cx="312" cy="122" r="6" fill="var(--fig-rouge, #dc2626)"/><circle cx="384" cy="122" r="6" fill="var(--fig-rouge, #dc2626)"/><line x1="240" y1="26" x2="240" y2="148" stroke="var(--fig-vert, #047857)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="240" y="18" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">moyenne 5</text><text x="369.6" y="44" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">σ ≈ 0,71</text><text x="348" y="108" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">σ ≈ 2,83</text><line x1="60" y1="150" x2="60" y2="155" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="60" y="170" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="132" y1="150" x2="132" y2="155" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="132" y="170" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="204" y1="150" x2="204" y2="155" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="204" y="170" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="276" y1="150" x2="276" y2="155" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="276" y="170" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="348" y1="150" x2="348" y2="155" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="348" y="170" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="420" y1="150" x2="420" y2="155" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/><text x="420" y="170" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><line x1="60" y1="150" x2="420" y2="150" stroke="var(--text-muted, #64748b)" stroke-width="1.2"/></svg>

:::definition
La **variance** est la moyenne des carrés des écarts à la moyenne. L'**écart type** est sa racine carrée :
$$V = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^{2}, \quad \sigma = \sqrt{V}.$$
:::

:::exemple Les séries de la figure
• Série A ($4$ ; $4{,}5$ ; $5$ ; $5{,}5$ ; $6$) : $V = \dfrac{1 + 0{,}25 + 0 + 0{,}25 + 1}{5} = 0{,}5$ et $\sigma \approx 0{,}71$.
• Série B ($1$ ; $3$ ; $5$ ; $7$ ; $9$) : $V = \dfrac{16 + 4 + 0 + 4 + 16}{5} = 8$ et $\sigma \approx 2{,}83$.
:::

:::theoreme Formule de König-Huygens
La variance est la moyenne des carrés, moins le carré de la moyenne :
$$V = \overline{x^{2}} - \bar{x}^{2}.$$
:::

:::demonstration
1. On développe : $(x_i - \bar{x})^{2} = x_i^{2} - 2\bar{x}\,x_i + \bar{x}^{2}$.
2. On prend la moyenne de chaque terme : $V = \overline{x^{2}} - 2\bar{x} \times \bar{x} + \bar{x}^{2}$.
3. Il reste $V = \overline{x^{2}} - \bar{x}^{2}$.
:::

:::question En quelle unité s'exprime la variance d'une série de tailles en cm ?
En cm². L'écart type, lui, est en cm : c'est lui qu'on compare aux données.
:::`
      },
      {
        title: r`4. Diviser par $n$ ou par $n - 1$ ?`,
        content: r`:::definition Variance estimée
Quand la série est un **échantillon** qui sert à estimer la variance d'une population, on calcule
$$s^{2} = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})^{2}.$$
:::

:::idee Pourquoi $n - 1$ ?
Les écarts sont calculés avec $\bar{x}$, qui est au plus près des données de l'échantillon. Ils sont donc un peu trop petits. Diviser par $n - 1$ corrige ce défaut : l'estimateur est dit **sans biais**.
:::

:::exemple
Pour $2$ ; $4$ ; $9$, la somme des carrés des écarts est $26$.
• Variance de la série : $\dfrac{26}{3} \approx 8{,}67$.
• Variance estimée de la population : $\dfrac{26}{2} = 13$.
:::

:::propriete Passer de l'une à l'autre
$$s^{2} = \frac{n}{n-1}\,V.$$
Pour un grand échantillon, les deux valeurs sont presque égales.
:::

:::attention
L'énoncé décide. « Variance de la série » : on divise par $n$. « Estimer la variance de la population » : on divise par $n - 1$.
:::`
      },
      {
        title: '5. Le coefficient de variation : comparer des grandeurs différentes',
        content: r`:::definition
Pour une grandeur positive de moyenne $\bar{x}$ :
$$CV = \frac{\sigma}{\bar{x}}.$$
Il n'a **pas d'unité** et s'exprime souvent en pourcentage.
:::

:::exemple
• Glycémie : moyenne $0{,}90$ g/L, écart type $0{,}09$ g/L. $CV = \dfrac{0{,}09}{0{,}90} = 10$ %.
• Taille : moyenne $170$ cm, écart type $8{,}5$ cm. $CV = \dfrac{8{,}5}{170} = 5$ %.

La glycémie est, en proportion, deux fois plus variable que la taille. Comparer directement $0{,}09$ et $8{,}5$ n'aurait pas de sens.
:::

:::question Un automate mesure dix fois le même tube : moyenne 5,0, écart type 0,1. Est-il précis ?
$CV = \dfrac{0{,}1}{5{,}0} = 2$ %. Ses mesures répétées varient d'environ $2$ % : c'est ainsi que les laboratoires expriment la répétabilité d'un dosage.
:::`
      },
      {
        title: '6. Changer d\'unité, réunir deux groupes',
        content: r`:::propriete Transformation affine
Si $y_i = ax_i + b$ pour tout $i$ :
$$\begin{aligned} \bar{y} &= a\bar{x} + b, \\ V(y) &= a^{2}\,V(x), \\ \sigma_y &= |a|\,\sigma_x. \end{aligned}$$
:::

:::exemple Des degrés Celsius aux degrés Fahrenheit
$y = 1{,}8x + 32$. L'écart type est multiplié par $1{,}8$. Le décalage de $32$ ne change pas la dispersion.
:::

:::propriete Réunion de deux groupes
Un groupe de $n_1$ sujets (moyenne $\bar{x}_1$, variance $V_1$) et un groupe de $n_2$ sujets (moyenne $\bar{x}_2$, variance $V_2$) sont réunis.
• **Moyenne** : on pondère, $\bar{x} = \dfrac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}$.
• **Variance** : moyenne pondérée des variances, **plus** variance des moyennes.
:::

:::exemple
Deux groupes de $10$ patients : moyennes $4$ et $8$, variance $1$ dans chaque groupe.
• Moyenne totale : $6$.
• Moyenne des variances : $1$. Variance des moyennes : $\dfrac{(4-6)^{2} + (8-6)^{2}}{2} = 4$.
• Variance totale : $1 + 4 = 5$.
:::

:::question Pourquoi la variance totale dépasse-t-elle celle de chaque groupe ?
Parce que les deux groupes sont éloignés l'un de l'autre. Cet écart entre les moyennes crée une dispersion supplémentaire. C'est l'idée de l'analyse de variance (PA-07).
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Variance par König-Huygens avec un tableau d\'effectifs',
        example: r`Nombre de séances de kinésithérapie : $1$ (effectif $4$), $2$ (effectif $10$), $3$ (effectif $6$). Calculer la variance.`,
        steps: [
          r`**Calculer la moyenne.** $n = 20$ et $\bar{x} = \dfrac{4 \times 1 + 10 \times 2 + 6 \times 3}{20} = \dfrac{42}{20} = 2{,}1$.`,
          r`**Calculer la moyenne des carrés.** $\overline{x^{2}} = \dfrac{4 \times 1 + 10 \times 4 + 6 \times 9}{20} = \dfrac{98}{20} = 4{,}9$.`,
          r`**Soustraire.** $V = 4{,}9 - 2{,}1^{2} = 4{,}9 - 4{,}41 = 0{,}49$.`,
          r`**Conclure.** $\sigma = \sqrt{0{,}49} = 0{,}7$ séance. Contrôle : $V$ est positive et $\sigma$ est plus petit que l'étendue, $2$.`
        ]
      },
      {
        title: 'Méthode : Changement d\'unité',
        example: r`Une concentration a pour moyenne $2{,}4$ mg/L et pour écart type $0{,}3$ mg/L. Exprimer ces paramètres en µg/L.`,
        steps: [
          r`**Repérer la transformation.** $1$ mg $= 1\,000$ µg, donc $y = 1\,000x$ : $a = 1\,000$ et $b = 0$.`,
          r`**L'appliquer.** Moyenne : $2\,400$ µg/L. Écart type : $300$ µg/L.`,
          r`**Penser à la variance.** Elle est multipliée par $1\,000^{2} = 10^{6}$.`,
          r`**Contrôler.** Le coefficient de variation, $\dfrac{0{,}3}{2{,}4} = \dfrac{300}{2\,400} = 12{,}5$ %, ne change pas.`
        ]
      },
      {
        title: 'Méthode : Estimer la variance d\'une population',
        example: r`Quatre patients tirés au sort ont une fréquence cardiaque de $68$, $72$, $74$ et $78$ battements par minute. Estimer l'écart type de la population.`,
        steps: [
          r`**Calculer la moyenne.** $\bar{x} = \dfrac{292}{4} = 73$.`,
          r`**Additionner les carrés des écarts.** $(-5)^{2} + (-1)^{2} + 1^{2} + 5^{2} = 52$.`,
          r`**Diviser par $n - 1$.** On estime une population à partir d'un échantillon : $s^{2} = \dfrac{52}{3} \approx 17{,}3$.`,
          r`**Conclure.** $s \approx 4{,}2$ battements par minute. En divisant par $4$, on aurait trouvé $3{,}6$ : une valeur trop petite en moyenne.`
        ]
      }
    ],
    traps: [
      r`Diviser par $n$ quand on estime la variance d'une population : il faut $n - 1$.`,
      r`Faire la moyenne de deux moyennes sans tenir compte des effectifs.`,
      r`Multiplier la variance par $|a|$ au lieu de $a^{2}$ lors d'un changement d'unité.`,
      r`Confondre l'écart type (dispersion des individus) et l'erreur standard (précision d'une moyenne, PA-06).`,
      r`Calculer la moyenne d'une variable qualitative codée par des nombres.`,
      r`Lire la médiane sur une série qui n'est pas rangée.`
    ],
    recap: [
      r`On identifie d'abord le type de variable : nominale, ordinale, discrète ou continue.`,
      r`$\bar{x} = \dfrac{1}{n}\sum n_kx_k$. La médiane résiste aux valeurs aberrantes.`,
      r`$V = \overline{x^{2}} - \bar{x}^{2}$ et $\sigma = \sqrt{V}$.`,
      r`Estimation d'une population : $s^{2} = \dfrac{1}{n-1}\sum(x_i - \bar{x})^{2}$.`,
      r`$CV = \dfrac{\sigma}{\bar{x}}$, sans unité.`,
      r`$y = ax + b$ : $\bar{y} = a\bar{x} + b$, $V(y) = a^{2}V(x)$ et $\sigma_y = |a|\,\sigma_x$.`,
      r`Variance totale $=$ moyenne des variances $+$ variance des moyennes.`
    ],
    flashcards: [
      { q: 'Formule de König-Huygens ?', a: r`$V = \overline{x^{2}} - \bar{x}^{2}$.` },
      { q: r`Effet de $Y = aX + b$ sur l'écart type ?`, a: r`$\sigma_Y = |a|\,\sigma_X$.` },
      { q: 'Définition du coefficient de variation ?', a: r`$CV = \dfrac{\sigma}{\bar{x}}$, sans unité.` },
      { q: 'Quel paramètre de position résiste aux valeurs aberrantes ?', a: 'La médiane.' },
      { q: r`Quand divise-t-on par $n - 1$ ?`, a: r`Quand on estime la variance d'une population à partir d'un échantillon.` },
      { q: 'Quel type de variable est un groupe sanguin ?', a: 'Qualitative nominale : des catégories sans ordre.' }
    ]
  };
})();
