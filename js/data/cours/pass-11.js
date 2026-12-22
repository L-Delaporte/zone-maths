/**
 * Cours pass-11 : corrélation et régression linéaire. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-11'] = {
    title: 'PA-11 : Corrélation et régression linéaire',
    domain: 'Statistique descriptive',
    intro: r`On donne cinq doses différentes d'un médicament et on mesure la baisse de pression obtenue. Les points s'alignent à peu près. Quelle droite les résume le mieux ? Et que peut-elle prédire ?

**La question du chapitre :** comment mesurer la force d'un lien entre deux grandeurs, et s'en servir sans aller trop loin ? Une droite se calcule en quelques lignes. La vraie difficulté est de savoir ce qu'elle ne prouve pas.`,
    prerequis: [{ id: 'pass-01', pour: 'moyenne, variance, écart type' }, { pour: 'équation d\'une droite y = ax + b' }],
    objectives: [
      'Représenter une série à deux variables et placer le point moyen.',
      r`Calculer une covariance et un coefficient de corrélation $r$.`,
      'Déterminer la droite des moindres carrés et faire une prédiction.',
      r`Interpréter $r$ et $r^{2}$.`,
      'Distinguer corrélation et causalité.'
    ],
    keyPoints: [
      {
        title: '1. Le nuage de points et le point moyen',
        content: r`:::definition
Une **série à deux variables** associe à chaque individu deux mesures $(x_i ; y_i)$. On la représente par un **nuage de points**. Le **point moyen** est $G(\bar{x} ; \bar{y})$.
:::

:::exemple Dose et baisse de pression
| Dose $x$ (mg) | $1$ | $2$ | $3$ | $4$ | $5$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| Baisse $y$ | $2$ | $4$ | $5$ | $4$ | $5$ |

La baisse $y$ est en mmHg. On a $\bar{x} = \dfrac{15}{5} = 3$ et $\bar{y} = \dfrac{20}{5} = 4$, donc $G(3 ; 4)$.
:::

Avant tout calcul, on **regarde** le nuage. Est-il allongé selon une droite ? Courbe ? Sans forme ? Y a-t-il un point très à l'écart ?

<svg class="geo-svg-figure" viewBox="0 0 440 178" width="440" height="178" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois nuages de points. À gauche, points presque alignés sur une droite montante : r proche de 1. Au milieu, points presque alignés sur une droite descendante : r proche de moins 1. À droite, points disposés en U : r égal 0 malgré un lien très net." xmlns="http://www.w3.org/2000/svg"><line x1="14" y1="130" x2="140" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="14" y1="130" x2="14" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><circle cx="22" cy="114" r="4" fill="var(--fig-vert, #047857)"/><circle cx="33" cy="108" r="4" fill="var(--fig-vert, #047857)"/><circle cx="44" cy="95" r="4" fill="var(--fig-vert, #047857)"/><circle cx="55" cy="92" r="4" fill="var(--fig-vert, #047857)"/><circle cx="66" cy="78" r="4" fill="var(--fig-vert, #047857)"/><circle cx="77" cy="74" r="4" fill="var(--fig-vert, #047857)"/><circle cx="88" cy="60" r="4" fill="var(--fig-vert, #047857)"/><circle cx="99" cy="58" r="4" fill="var(--fig-vert, #047857)"/><circle cx="110" cy="44" r="4" fill="var(--fig-vert, #047857)"/><circle cx="121" cy="38" r="4" fill="var(--fig-vert, #047857)"/><circle cx="132" cy="26" r="4" fill="var(--fig-vert, #047857)"/><text x="77" y="152" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">r proche de 1</text><line x1="158" y1="130" x2="284" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="158" y1="130" x2="158" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><circle cx="166" cy="26" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="177" cy="32" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="188" cy="45" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="199" cy="48" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="210" cy="62" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="221" cy="66" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="232" cy="80" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="243" cy="82" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="254" cy="96" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="265" cy="102" r="4" fill="var(--fig-orange, #b45309)"/><circle cx="276" cy="114" r="4" fill="var(--fig-orange, #b45309)"/><text x="221" y="152" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">r proche de −1</text><line x1="302" y1="130" x2="428" y2="130" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="302" y1="130" x2="302" y2="18" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><circle cx="310" cy="29" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="321" cy="59.6" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="332" cy="83.4" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="343" cy="100.4" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="354" cy="110.6" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="365" cy="114" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="376" cy="110.6" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="387" cy="100.4" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="398" cy="83.4" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="409" cy="59.6" r="4" fill="var(--fig-violet, #7c3aed)"/><circle cx="420" cy="29" r="4" fill="var(--fig-violet, #7c3aed)"/><text x="365" y="152" fill="var(--fig-violet, #7c3aed)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">r = 0, lien en U</text></svg>

:::question Pourquoi regarder le nuage alors qu'on va calculer ?
Parce que tous les outils de ce chapitre cherchent une **droite**. Si le lien est courbe, ils donneront une réponse trompeuse, sans prévenir.
:::`
      },
      {
        title: '2. Covariance et coefficient de corrélation',
        content: r`:::idee
Quand $x$ est au-dessus de sa moyenne, $y$ l'est-il aussi ? Le produit $(x_i - \bar{x})(y_i - \bar{y})$ est positif si les deux écarts sont de même sens, négatif sinon. La covariance est la moyenne de ces produits.
:::

:::definition Covariance
$$\text{cov}(x, y) = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y}).$$
Formule pratique : $\text{cov}(x, y) = \overline{xy} - \bar{x}\,\bar{y}$, « moyenne des produits, moins produit des moyennes ».
:::

:::exemple
Produits $x_iy_i$ : $2$ ; $8$ ; $15$ ; $16$ ; $25$, de moyenne $\dfrac{66}{5} = 13{,}2$. Donc $\text{cov}(x, y) = 13{,}2 - 3 \times 4 = 1{,}2$.
:::

La covariance dépend des unités : elle change si l'on passe des mg aux g. On la divise donc par les deux écarts types.

:::definition Coefficient de corrélation linéaire
$$r = \frac{\text{cov}(x, y)}{s_x\,s_y}.$$
$s_x$ et $s_y$ sont les écarts types, calculés avec le même diviseur que la covariance.
:::

:::propriete
• $r$ n'a pas d'unité, et $-1 \leq r \leq 1$.
• $r > 0$ : les deux grandeurs varient dans le même sens. $r < 0$ : en sens contraire.
• $|r| = 1$ seulement si tous les points sont exactement alignés.
• $r$ ne change pas quand on change d'unité.
:::

:::exemple Suite
$s_x^{2} = \dfrac{4 + 1 + 0 + 1 + 4}{5} = 2$ et $s_y^{2} = \dfrac{4 + 0 + 1 + 0 + 1}{5} = 1{,}2$. Donc $r = \dfrac{1{,}2}{\sqrt{2 \times 1{,}2}} \approx 0{,}77$.
:::

:::question $r = 0$ signifie-t-il « aucun lien » ?
Non : aucun lien **linéaire**. Dans le troisième nuage de la partie 1, $r = 0$, et pourtant le lien en U est très net. Une température trop basse ou trop haute peut par exemple augmenter le risque de la même façon.
:::`
      },
      {
        title: '3. La droite des moindres carrés',
        content: r`:::idee
On cherche la droite la plus proche des points. On mesure les écarts **verticaux** entre les points et la droite, on les élève au carré, et on rend leur somme la plus petite possible.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 250" width="440" height="250" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Nuage de cinq points : (1 ; 2), (2 ; 4), (3 ; 5), (4 ; 4) et (5 ; 5). La droite y égal 0,6 x plus 2,2 passe par le point moyen G(3 ; 4). Des pointillés verticaux montrent l'écart de chaque point à la droite." xmlns="http://www.w3.org/2000/svg"><line x1="44" y1="210" x2="432" y2="210" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M436,210 L428.7,206.7 L428.7,213.3 Z" fill="var(--text-main, #0f172a)"/><line x1="44" y1="210" x2="44" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M44,8 L40.7,15.3 L47.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="109.5" y1="210" x2="109.5" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="109.5" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="175" y1="210" x2="175" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="175" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="240.6" y1="210" x2="240.6" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="240.6" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="306.1" y1="210" x2="306.1" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="306.1" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="371.6" y1="210" x2="371.6" y2="215" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="371.6" y="229" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><line x1="39" y1="181.3" x2="44" y2="181.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="36" y="185.8" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="39" y1="152.5" x2="44" y2="152.5" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="36" y="157" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="39" y1="123.8" x2="44" y2="123.8" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="36" y="128.3" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">3</text><line x1="39" y1="95" x2="44" y2="95" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="36" y="99.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="39" y1="66.3" x2="44" y2="66.3" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="36" y="70.8" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">5</text><text x="434" y="245" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">dose x (mg)</text><text x="54" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">baisse y (mmHg)</text><line x1="109.5" y1="152.5" x2="109.5" y2="129.5" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="109.5" cy="152.5" r="5" fill="var(--fig-bleu, #2563eb)"/><line x1="175" y1="95" x2="175" y2="112.3" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="175" cy="95" r="5" fill="var(--fig-bleu, #2563eb)"/><line x1="240.6" y1="66.3" x2="240.6" y2="95" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="240.6" cy="66.3" r="5" fill="var(--fig-bleu, #2563eb)"/><line x1="306.1" y1="95" x2="306.1" y2="77.8" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="306.1" cy="95" r="5" fill="var(--fig-bleu, #2563eb)"/><line x1="371.6" y1="66.3" x2="371.6" y2="60.5" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="371.6" cy="66.3" r="5" fill="var(--fig-bleu, #2563eb)"/><line x1="70.2" y1="139.9" x2="404.3" y2="51.9" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.4"/><circle cx="240.6" cy="95" r="5.5" fill="var(--fig-vert, #047857)"/><text x="248.6" y="115" fill="var(--fig-vert, #047857)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">G(3 ; 4)</text><text x="273.3" y="50.4" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="15" font-weight="700" font-family="system-ui, sans-serif">y = 0,6x + 2,2</text></svg>

:::theoreme
La **droite de régression de $y$ en $x$** a pour équation $y = ax + b$, avec
$$a = \frac{\text{cov}(x, y)}{s_x^{2}} \quad \text{et} \quad b = \bar{y} - a\bar{x}.$$
Elle passe par le point moyen $G$.
:::

:::demonstration par une variable à la fois
1. Pour $a$ fixé, la somme des $(y_i - ax_i - b)^{2}$ est la plus petite quand $b$ est la moyenne des $y_i - ax_i$, soit $b = \bar{y} - a\bar{x}$.
2. En remplaçant $b$, la somme divisée par $n$ devient $s_y^{2} - 2a\,\text{cov}(x, y) + a^{2}s_x^{2}$.
3. C'est un trinôme en $a$, minimal pour $a = \dfrac{\text{cov}(x, y)}{s_x^{2}}$.
:::

:::exemple
$a = \dfrac{1{,}2}{2} = 0{,}6$ et $b = 4 - 0{,}6 \times 3 = 2{,}2$. La droite est $y = 0{,}6x + 2{,}2$ : en moyenne, chaque mg supplémentaire s'accompagne de $0{,}6$ mmHg de baisse en plus.
:::

:::propriete Pente et corrélation
$a = r\,\dfrac{s_y}{s_x}$ : la pente a le même signe que $r$. Elle a une unité (celle de $y$ par unité de $x$), alors que $r$ n'en a pas.
:::

:::attention
La droite de régression de $x$ en $y$ est en général **différente** : elle minimise les écarts horizontaux. Pour prédire $y$ à partir de $x$, on utilise celle de $y$ en $x$.
:::

:::question Une forte pente signifie-t-elle une forte corrélation ?
Non. La pente dépend des unités : en grammes, elle serait $1\,000$ fois plus grande, avec le même $r$.
:::`
      },
      {
        title: '4. Le coefficient de détermination et la prédiction',
        content: r`:::definition
Le **coefficient de détermination** $r^{2}$, entre $0$ et $1$, est la part de la variance de $y$ expliquée par la droite.
:::

:::exemple
Pour les doses, $r^{2} = \dfrac{1{,}2^{2}}{2 \times 1{,}2} = 0{,}6$ : $60$ % de la variance de la baisse de pression est expliquée par la dose. Le reste vient d'autres causes : le patient, la mesure…
:::

:::attention
$r = 0{,}5$ semble honorable, mais $r^{2} = 0{,}25$ : la droite n'explique que $25$ % de la variance.
:::

:::propriete Prédire
Pour une valeur $x_0$, on prédit $\hat{y} = ax_0 + b$. C'est une valeur **moyenne attendue**, pas une certitude. Elle n'est raisonnable que si $x_0$ est dans l'intervalle des $x$ observés.
:::

:::exemple Une extrapolation absurde
Chez des enfants de $2$ à $10$ ans, la taille suit à peu près $y = 6x + 77$ (en cm). À $6$ ans : $113$ cm, plausible. À $30$ ans : $257$ cm, absurde. Hors du domaine observé, rien ne garantit que le lien reste linéaire.
:::

:::question Avec la droite dose-réponse, peut-on prédire l'effet de 50 mg ?
Non. Les doses observées vont de $1$ à $5$ mg. À $50$ mg, l'effet peut atteindre un maximum, ou devenir toxique.
:::`
      },
      {
        title: '5. Corrélation n\'est pas causalité',
        content: r`Deux grandeurs peuvent être liées sans que l'une agisse sur l'autre.

:::propriete Quatre explications d'une corrélation
• $x$ agit sur $y$.
• $y$ agit sur $x$ : c'est la causalité **inverse**.
• Une troisième variable agit sur les deux : c'est un **facteur de confusion** (PA-08).
• Le hasard, surtout avec peu de données.
:::

:::exemple Facteur de confusion
Les ventes de glaces et les coups de chaleur augmentent ensemble. La glace n'y est pour rien : c'est la température qui agit sur les deux.
:::

:::exemple Causalité inverse
Les personnes qui prennent un somnifère dorment moins bien que les autres. C'est surtout parce qu'elles dorment mal qu'elles en prennent.
:::

L'essai randomisé donne la meilleure preuve d'un effet. Sans essai, il faut un ensemble d'arguments concordants.

:::propriete Tester $H_0$ : « pas de corrélation linéaire dans la population »
Pour $n$ couples de loi normale, on calcule
$$t = \frac{r\sqrt{n-2}}{\sqrt{1 - r^{2}}},$$
que l'on compare au seuil de Student à $n - 2$ degrés de liberté.
:::

:::exemple
Avec $n = 27$ et $r = 0{,}5$ : $t = \dfrac{0{,}5 \times 5}{\sqrt{0{,}75}} \approx 2{,}89$. Le seuil bilatéral à $5$ % pour $25$ degrés de liberté est $2{,}06$ : la corrélation est significative. Avec les cinq doses de l'exemple, $t \approx 2{,}12$ pour un seuil de $3{,}18$ : elle ne l'est pas.
:::

:::question Avec 10 000 patients, $r = 0{,}05$ est très significatif. Est-ce un lien important ?
Non. $r^{2} = 0{,}002\,5$ : la droite n'explique que $0{,}25$ % de la variance. Significatif veut dire « sans doute pas nul », pas « fort ».
:::`
      }
    ],
    methods: [
      {
        title: r`Méthode : Calculer $r$ et la droite des moindres carrés`,
        example: r`Dose $x$ (en mg) : $1$ ; $2$ ; $3$ ; $4$ ; $5$. Baisse de pression $y$ (en mmHg) : $2$ ; $4$ ; $5$ ; $4$ ; $5$.`,
        steps: [
          r`**Calculer le point moyen.** $\bar{x} = 3$ et $\bar{y} = 4$, donc $G(3 ; 4)$.`,
          r`**Écrire les écarts.** Pour $x$ : $-2$ ; $-1$ ; $0$ ; $1$ ; $2$. Pour $y$ : $-2$ ; $0$ ; $1$ ; $0$ ; $1$.`,
          r`**Calculer covariance et variances.** Somme des produits : $4 + 0 + 0 + 0 + 2 = 6$, donc $\text{cov} = \dfrac{6}{5} = 1{,}2$. De même, $s_x^{2} = \dfrac{10}{5} = 2$ et $s_y^{2} = \dfrac{6}{5} = 1{,}2$.`,
          r`**Écrire la droite.** $a = \dfrac{1{,}2}{2} = 0{,}6$ et $b = 4 - 0{,}6 \times 3 = 2{,}2$ : $y = 0{,}6x + 2{,}2$.`,
          r`**Calculer $r$.** $r^{2} = \dfrac{1{,}2^{2}}{2 \times 1{,}2} = 0{,}6$ et la covariance est positive, donc $r = \sqrt{0{,}6} \approx 0{,}77$.`,
          r`**Contrôler.** La droite passe par $G$ : $0{,}6 \times 3 + 2{,}2 = 4$.`
        ]
      },
      {
        title: 'Méthode : Prédire et critiquer une prédiction',
        example: r`Chez des enfants de $2$ à $10$ ans, la droite de régression de la taille $y$ (en cm) en fonction de l'âge $x$ (en années) est $y = 6x + 77$.`,
        steps: [
          r`**Vérifier le domaine.** $x_0 = 6$ ans est entre $2$ et $10$ ans : on peut prédire.`,
          r`**Calculer.** $\hat{y} = 6 \times 6 + 77 = 113$ cm.`,
          r`**Préciser le sens.** C'est la taille moyenne attendue à $6$ ans, pas celle d'un enfant donné.`,
          r`**Refuser l'extrapolation.** À $30$ ans, la formule donnerait $257$ cm : la croissance s'est arrêtée bien avant.`
        ]
      },
      {
        title: 'Méthode : Calculer à partir de résultats déjà résumés',
        example: r`Pour $50$ patients : âge moyen $60$ ans, pression moyenne $140$ mmHg, $s_x = 10$, $s_y = 15$ et $r = 0{,}6$. Écrire la droite de régression de la pression en fonction de l'âge.`,
        steps: [
          r`**Calculer la pente.** $a = r\,\dfrac{s_y}{s_x} = 0{,}6 \times \dfrac{15}{10} = 0{,}9$ mmHg par an.`,
          r`**Calculer $b$.** $b = \bar{y} - a\bar{x} = 140 - 0{,}9 \times 60 = 86$.`,
          r`**Conclure.** $y = 0{,}9x + 86$. À $70$ ans, on prédit $0{,}9 \times 70 + 86 = 149$ mmHg.`,
          r`**Situer la précision.** $r^{2} = 0{,}36$ : l'âge n'explique que $36$ % de la variance. La prédiction individuelle est donc peu précise.`
        ]
      }
    ],
    traps: [
      r`Diviser la covariance par $s_xs_y$ pour obtenir la pente : cela donne $r$. La pente est $\dfrac{\text{cov}(x, y)}{s_x^{2}}$.`,
      r`Croire que $r = 0$ exclut tout lien : un lien courbe reste possible.`,
      r`Confondre $r$ et $r^{2}$ : $r = 0{,}5$ n'explique que $25$ % de la variance.`,
      r`Oublier le signe de $r$ en prenant la racine de $r^{2}$ : c'est celui de la covariance.`,
      r`Prédire loin du domaine observé.`,
      r`Conclure à une cause à partir d'une corrélation, même très significative.`
    ],
    recap: [
      r`On regarde d'abord le nuage, et on place $G(\bar{x} ; \bar{y})$.`,
      r`$\text{cov}(x, y) = \overline{xy} - \bar{x}\,\bar{y}$ et $r = \dfrac{\text{cov}(x, y)}{s_xs_y}$, avec $-1 \leq r \leq 1$.`,
      r`Droite : $a = \dfrac{\text{cov}(x, y)}{s_x^{2}}$ et $b = \bar{y} - a\bar{x}$. Elle passe par $G$.`,
      r`$r^{2}$ : part de la variance de $y$ expliquée par la droite.`,
      r`On prédit seulement dans le domaine observé.`,
      r`Corrélation n'est pas causalité : confusion, causalité inverse ou hasard.`
    ],
    flashcards: [
      { q: 'Formule pratique de la covariance ?', a: r`$\text{cov}(x, y) = \overline{xy} - \bar{x}\,\bar{y}$.` },
      { q: 'Coefficient de corrélation linéaire ?', a: r`$r = \dfrac{\text{cov}(x, y)}{s_xs_y}$, compris entre $-1$ et $1$.` },
      { q: 'Pente et ordonnée à l\'origine de la droite des moindres carrés ?', a: r`$a = \dfrac{\text{cov}(x, y)}{s_x^{2}}$ et $b = \bar{y} - a\bar{x}$ : la droite passe par $G(\bar{x} ; \bar{y})$.` },
      { q: r`Que représente $r^{2}$ ?`, a: r`La part de la variance de $y$ expliquée par la régression linéaire sur $x$.` },
      { q: 'Pourquoi une corrélation ne prouve-t-elle pas une cause ?', a: 'Un facteur de confusion, le hasard ou une causalité inverse peuvent l\'expliquer.' },
      { q: 'Qu\'est-ce qu\'une extrapolation ?', a: r`Une prédiction hors du domaine des $x$ observés. Elle est risquée.` }
    ]
  };
})();
