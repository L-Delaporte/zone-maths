/**
 * Cours sante-03 : pourcentages, évolutions et indices. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['sante-03'] = {
    title: 'PS-03 : Pourcentages, évolutions et indices',
    domain: 'Calculs et dosages',
    intro: r`Le nombre de cas d'une maladie augmente de 10 %, puis diminue de 10 %. Est-on revenu au point de départ ? Non : il manque 1 %.

**La question du chapitre :** comment calculer avec des pourcentages sans se faire piéger ? Une seule idée suffit presque partout : remplacer chaque évolution par une **multiplication**.`,
    prerequis: [{ pour: 'écrire un pourcentage sous forme décimale : 15 % = 0,15' }, { pour: 'multiplier et diviser des décimaux' }],
    objectives: [
      'Calculer une proportion et un pourcentage de pourcentage.',
      'Passer d\'un taux d\'évolution au coefficient multiplicateur, et inversement.',
      'Enchaîner plusieurs évolutions et retrouver une valeur de départ.',
      'Calculer un taux d\'évolution moyen et lire un indice.'
    ],
    keyPoints: [
      {
        title: '1. Proportion et pourcentage de pourcentage',
        content: r`:::definition
La **proportion** d'un groupe $A$ dans une population $E$ est
$$p = \frac{n_A}{n_E} = \frac{\text{effectif du groupe}}{\text{effectif total}}.$$
:::

:::exemple
Dans une ville de $42\,000$ habitants, $31\,500$ sont vaccinés : $p = \dfrac{31\,500}{42\,000} = 0{,}75$, soit $75$ %.
:::

Souvent, un pourcentage porte sur une partie seulement de la population.

:::propriete Proportion de proportion
Si $A$ représente une proportion $p$ de $E$, et $B$ une proportion $p'$ de $A$, alors $B$ représente la proportion $p \times p'$ de $E$.
:::

:::exemple
$40$ % des patients d'un service sont des femmes, et $15$ % **de ces femmes** sont diabétiques. Les femmes diabétiques représentent $0{,}4 \times 0{,}15 = 0{,}06$, soit $6$ % **des patients**.
:::

:::question Dans cet exemple, 6 % des patients sont-ils diabétiques ?
On ne peut pas le dire. Les $6$ % comptent seulement les **femmes** diabétiques : il manque les hommes. Un pourcentage n'a de sens que si on précise de quelle population il est pris.
:::`
      },
      {
        title: '2. Une évolution est une multiplication',
        content: r`:::definition
Une grandeur passe de $V_0$ à $V_1$, avec $V_0 \neq 0$.
• Son **taux d'évolution** est $t = \dfrac{V_1 - V_0}{V_0}$.
• Son **coefficient multiplicateur** est $CM = \dfrac{V_1}{V_0}$.
:::

:::propriete
$$CM = 1 + t \quad \text{et} \quad V_1 = CM \times V_0.$$
:::

:::exemple
| Évolution | Taux $t$ | Coefficient $CM$ |
|:---|:---:|:---:|
| Hausse de $20$ % | $0{,}2$ | $1{,}2$ |
| Hausse de $150$ % | $1{,}5$ | $2{,}5$ |
| Baisse de $35$ % | $-0{,}35$ | $0{,}65$ |
| Baisse de $4$ % | $-0{,}04$ | $0{,}96$ |
:::

Un coefficient supérieur à $1$ traduit une hausse ; un coefficient inférieur à $1$, une baisse.

:::attention Points et pourcentages
Quand un taux passe de $2$ % à $3$ %, il augmente de $1$ **point**. Mais en évolution relative, il augmente de $\dfrac{3 - 2}{2} = 0{,}5$, soit $50$ %.
:::

:::question Une charge virale est multipliée par 0,3. Quelle est l'évolution en pourcentage ?
$t = CM - 1 = 0{,}3 - 1 = -0{,}7$ : c'est une baisse de $70$ %, et non de $30$ %. Il **reste** $30$ %.
:::`
      },
      {
        title: '3. Enchaîner des évolutions',
        content: r`:::propriete Évolutions successives
Les coefficients multiplicateurs se **multiplient** :
$$CM = CM_1 \times CM_2 \times \dots \times CM_n.$$
:::

:::exemple Hausse de 10 %, puis baisse de 10 %
$CM = 1{,}1 \times 0{,}9 = 0{,}99$. L'évolution globale est une baisse de $1$ %.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 202" width="440" height="202" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois barres. Départ : 100. Après une hausse de 10 % : 110. Après une baisse de 10 % : 99, un peu au-dessous du niveau de départ." xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="176" x2="410" y2="176" stroke="var(--text-main, #0f172a)" stroke-width="1.6"/><rect x="60" y="46" width="60" height="130" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.25" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.5"/><text x="90" y="39" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">100</text><text x="90" y="194" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">départ</text><rect x="190" y="33" width="60" height="143" fill="var(--fig-vert, #047857)" fill-opacity="0.25" stroke="var(--fig-vert, #047857)" stroke-width="1.5"/><text x="220" y="26" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">110</text><text x="220" y="194" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">après + 10 %</text><rect x="320" y="47.3" width="60" height="128.7" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.25" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.5"/><text x="350" y="40.3" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">99</text><text x="350" y="194" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">après − 10 %</text><line x1="120" y1="46" x2="400" y2="46" stroke="var(--text-muted, #64748b)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="155" y="92" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">× 1,1</text><text x="285" y="92" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">× 0,9</text><line x1="130" y1="100" x2="178" y2="100" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M182,100 L174.7,96.7 L174.7,103.3 Z" fill="var(--text-main, #0f172a)"/><line x1="260" y1="100" x2="308" y2="100" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M312,100 L304.7,96.7 L304.7,103.3 Z" fill="var(--text-main, #0f172a)"/></svg>

La baisse de $10$ % se calcule sur $110$, et non sur $100$ : elle vaut $11$, pas $10$. Voilà pourquoi les taux ne s'additionnent pas.

:::question Trois hausses successives de 10 % font-elles une hausse de 30 % ?
Non. $1{,}1 \times 1{,}1 \times 1{,}1 = 1{,}331$ : la hausse est de $33{,}1$ %. Chaque hausse porte aussi sur les hausses précédentes.
:::`
      },
      {
        title: '4. Revenir en arrière',
        content: r`Pour défaire une multiplication, on divise.

:::propriete Évolution réciproque
Si une évolution a pour coefficient $CM$, l'évolution qui ramène à la valeur de départ a pour coefficient $\dfrac{1}{CM}$.
:::

:::exemple Après une hausse de 25 %
$\dfrac{1}{1{,}25} = 0{,}8 = 1 - 0{,}2$ : il faut une baisse de $20$ % pour revenir au point de départ, et non de $25$ %.
:::

:::exemple Retrouver une valeur initiale
Après une hausse de $8$ %, une concentration vaut $54$ mg/L. Avant, elle valait $\dfrac{54}{1{,}08} = 50$ mg/L.
:::

:::attention
Enlever $8$ % à $54$ donne $54 \times 0{,}92 = 49{,}68$ : ce n'est pas la valeur initiale. Les $8$ % avaient été calculés sur la valeur de départ, pas sur $54$.
:::`
      },
      {
        title: '5. Taux d\'évolution moyen',
        content: r`:::idee
Le taux moyen est le taux qui, répété à chaque période, donnerait la même évolution globale.
:::

:::propriete
Si $n$ évolutions ont pour coefficient global $CM$, le taux moyen $t_m$ vérifie
$$\begin{aligned} (1 + t_m)^{n} &= CM, \\ \text{donc} \quad t_m &= CM^{1/n} - 1. \end{aligned}$$
:::

$CM^{1/n}$ est le nombre positif qui, élevé à la puissance $n$, donne $CM$. Pour $n = 2$, c'est la racine carrée. À la calculatrice, on saisit CM^(1/n), avec les parenthèses.

:::exemple Hausse de 44 % en deux ans
$1 + t_m = \sqrt{1{,}44} = 1{,}2$, donc $t_m = 0{,}2$ : la hausse moyenne est de $20$ % par an. Contrôle : $1{,}2 \times 1{,}2 = 1{,}44$.
:::

:::question Pourquoi pas 44 ÷ 2 = 22 % ?
Deux hausses de $22$ % donnent $1{,}22^{2} = 1{,}488\,4$, soit $48{,}8$ % de hausse : c'est trop. Diviser le taux global par $n$ revient à additionner les taux.
:::`
      },
      {
        title: '6. Les indices',
        content: r`Un indice compare plusieurs dates à une date de référence, à laquelle on attribue la valeur $100$.

:::definition Indice de base 100
$$I = 100 \times \frac{V}{V_{\text{réf}}}.$$
:::

:::exemple
Les dépenses d'un hôpital ont pour indice $125$ en $2022$ et $150$ en $2024$ (base $100$ en $2020$).
• De $2020$ à $2022$ : hausse de $25$ %.
• De $2022$ à $2024$ : $\dfrac{150}{125} = 1{,}2$, soit une hausse de $20$ %.
:::

:::propriete
Le rapport de deux indices est le coefficient multiplicateur entre les deux dates. Leur différence est un nombre de **points**, pas un pourcentage, sauf si l'on part de la base $100$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une évolution globale',
        example: r`Le nombre de cas d'une infection augmente de $30$ %, puis baisse de $40$ %. Quelle est l'évolution globale ?`,
        steps: [
          r`**Traduire en coefficients.** Hausse de $30$ % : $1{,}3$. Baisse de $40$ % : $0{,}6$.`,
          r`**Multiplier.** $1{,}3 \times 0{,}6 = 0{,}78$.`,
          r`**Revenir au taux.** $0{,}78 - 1 = -0{,}22$ : le nombre de cas a baissé de $22$ %.`,
          r`**Contrôler.** Avec $100$ cas au départ : $130$, puis $130 \times 0{,}6 = 78$ cas.`
        ]
      },
      {
        title: 'Méthode : Retrouver une valeur initiale',
        example: r`Après une hausse de $8$ %, une concentration vaut $54$ mg/L. Quelle était sa valeur initiale ?`,
        steps: [
          r`**Écrire le coefficient.** $CM = 1{,}08$, donc $54 = 1{,}08 \times V_0$.`,
          r`**Diviser.** $V_0 = \dfrac{54}{1{,}08} = 50$.`,
          r`**Conclure et contrôler.** La valeur initiale était $50$ mg/L, et $50 \times 1{,}08 = 54$.`
        ]
      },
      {
        title: 'Méthode : Calculer un taux moyen',
        example: r`Le nombre de cas d'une maladie augmente de $72{,}8$ % en trois ans. Quel est le taux annuel moyen ?`,
        steps: [
          r`**Écrire le coefficient global.** $CM = 1{,}728$ pour $n = 3$ ans.`,
          r`**Prendre la puissance $\frac{1}{3}$.** $1 + t_m = 1{,}728^{1/3} = 1{,}2$.`,
          r`**Conclure.** $t_m = 0{,}2$, soit une hausse moyenne de $20$ % par an.`,
          r`**Contrôler.** $1{,}2^{3} = 1{,}728$.`
        ]
      }
    ],
    traps: [
      r`Additionner des taux successifs : ce sont les **coefficients** qui se multiplient.`,
      r`Croire qu'une baisse de $t$ % compense une hausse de $t$ %.`,
      r`Lire un coefficient $0{,}3$ comme une baisse de $30$ % : c'est une baisse de $70$ %.`,
      r`Confondre points et pourcentage : passer de $2$ % à $3$ %, c'est $+1$ point, mais $+50$ %.`,
      r`Diviser le taux global par le nombre de périodes pour obtenir un taux moyen.`,
      r`Oublier de préciser la population de référence d'un pourcentage.`
    ],
    recap: [
      r`Proportion : $p = \dfrac{n_A}{n_E}$. Proportion de proportion : on multiplie.`,
      r`$CM = 1 + t$ et $t = \dfrac{V_1 - V_0}{V_0} = CM - 1$.`,
      r`Évolutions successives : on multiplie les coefficients.`,
      r`Évolution réciproque : coefficient $\dfrac{1}{CM}$. Pour retrouver $V_0$, on divise $V_1$ par $CM$.`,
      r`Taux moyen sur $n$ périodes : $t_m = CM^{1/n} - 1$.`,
      r`Indice : $I = 100 \times \dfrac{V}{V_{\text{réf}}}$. Le rapport de deux indices est un coefficient multiplicateur.`
    ],
    flashcards: [
      { q: 'Coefficient multiplicateur d\'une baisse de 15 % ?', a: r`$1 - 0{,}15 = 0{,}85$.` },
      { q: 'Évolution réciproque d\'une hausse de 25 % ?', a: r`Une baisse de $20$ %, car $\dfrac{1}{1{,}25} = 0{,}8$.` },
      { q: 'Hausse de 10 % puis baisse de 10 % : évolution globale ?', a: r`Une baisse de $1$ %, car $1{,}1 \times 0{,}9 = 0{,}99$.` },
      { q: r`Taux moyen sur $n$ périodes, de coefficient global $CM$ ?`, a: r`$t_m = CM^{1/n} - 1$.` },
      { q: 'Un taux passe de 4 % à 5 %. Hausse en points ? En pourcentage ?', a: r`$1$ point, et $\dfrac{5 - 4}{4} = 25$ %.` },
      { q: 'Un indice passe de 125 à 150. Quelle évolution ?', a: r`$\dfrac{150}{125} = 1{,}2$ : une hausse de $20$ %.` }
    ]
  };
})();
