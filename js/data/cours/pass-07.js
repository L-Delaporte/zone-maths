/**
 * Cours pass-07 : tests statistiques. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-07'] = {
    title: 'PA-07 : Tests statistiques : principe, risques et tests usuels',
    domain: 'Tests d\'hypothèses',
    intro: r`Dans une étude, 10 % des vaccinés tombent malades, contre 30 % des non-vaccinés. L'écart est-il réel, ou le hasard du recrutement suffit-il à l'expliquer ?

**La question du chapitre :** à partir de quel écart cesse-t-on de croire au hasard ? Un test statistique fixe une règle, avec un risque d'erreur connu à l'avance. Il répond à une question précise, et à rien d'autre.`,
    prerequis: [{ id: 'pass-05', pour: 'loi normale et valeur 1,96' }, { id: 'pass-06', pour: 'erreur standard' }],
    objectives: [
      r`Formuler $H_0$ et $H_1$, choisir un test unilatéral ou bilatéral.`,
      r`Interpréter les risques $\alpha$ et $\beta$, la puissance et la valeur $p$.`,
      'Comparer une moyenne ou une proportion à une référence.',
      'Comparer deux moyennes ou deux proportions.',
      'Réaliser un test du khi-deux.',
      'Éviter les contresens sur un résultat significatif ou non significatif.'
    ],
    keyPoints: [
      {
        title: '1. La démarche d\'un test',
        content: r`:::idee
On fait comme au tribunal. On suppose d'abord l'innocence : « il n'y a pas de différence ». On ne l'abandonne que si les données la rendent très peu crédible.
:::

:::definition
• **Hypothèse nulle** $H_0$ : pas de différence, pas d'effet.
• **Hypothèse alternative** $H_1$ : il y a une différence. Elle est **bilatérale** ($\mu \neq \mu_0$) ou **unilatérale** ($\mu > \mu_0$, ou $\mu < \mu_0$).
:::

:::methode Les quatre étapes
1. Poser $H_0$ et $H_1$, et choisir le risque $\alpha$ **avant** de voir les données (souvent $5$ %).
2. Vérifier les conditions du test.
3. Calculer la statistique de test, en supposant $H_0$ vraie.
4. La comparer au seuil : on rejette $H_0$, ou on ne la rejette pas.
:::

:::exemple
Un écart de $4$ erreurs standards se produit moins d'une fois sur $10\,000$ si $H_0$ est vraie. On rejette alors $H_0$. Un écart de $0{,}5$ erreur standard est banal : on ne la rejette pas.
:::

:::question « On ne rejette pas $H_0$ » veut-il dire « $H_0$ est vraie » ?
Non. Cela veut dire que les données ne suffisent pas à la rejeter. Un accusé acquitté faute de preuves n'est pas forcément innocent.
:::`
      },
      {
        title: '2. Deux façons de se tromper, et la puissance',
        content: r`| | $H_0$ vraie | $H_1$ vraie |
|:---|:---:|:---:|
| On rejette $H_0$ | erreur, $\alpha$ | $1 - \beta$ |
| On ne rejette pas | $1 - \alpha$ | erreur, $\beta$ |

:::definition
• **Risque de première espèce** $\alpha$ : probabilité de rejeter $H_0$ alors qu'elle est vraie. On conclut à tort à une différence.
• **Risque de deuxième espèce** $\beta$ : probabilité de ne pas rejeter $H_0$ alors que $H_1$ est vraie. On manque une vraie différence.
• **Puissance** $1 - \beta$ : probabilité de détecter une différence qui existe.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 226" width="440" height="226" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes en cloche pour la statistique Z : centrée sur 0 si H0 est vraie, centrée sur 2,8 si H1 est vraie. Les seuils moins 1,96 et 1,96 délimitent les zones de rejet, qui valent alpha sur 2 chacune sous H0. Sous H1, la partie à gauche du seuil 1,96 est le risque bêta et la partie à droite est la puissance." xmlns="http://www.w3.org/2000/svg"><path d="M241.9,176 L241.9,83.5 L244.8,78.3 L247.7,73.3 L250.6,68.6 L253.5,64.1 L256.4,60 L259.3,56.3 L262.1,53 L265,50.2 L267.9,47.9 L270.8,46.2 L273.7,45 L276.6,44.4 L279.5,44.4 L282.4,45 L285.3,46.2 L288.2,48 L291.1,50.3 L294,53.2 L296.9,56.5 L299.8,60.2 L302.7,64.3 L305.6,68.8 L308.5,73.6 L311.4,78.6 L314.3,83.7 L317.2,89 L320.1,94.4 L322.9,99.8 L325.8,105.1 L328.7,110.4 L331.6,115.5 L334.5,120.5 L337.4,125.3 L340.3,129.9 L343.2,134.3 L346.1,138.5 L349,142.3 L351.9,145.9 L354.8,149.3 L357.7,152.4 L360.6,155.2 L363.5,157.8 L366.4,160.1 L369.3,162.2 L372.2,164 L375.1,165.7 L378,167.2 L380.9,168.5 L383.8,169.6 L386.6,170.6 L389.5,171.4 L392.4,172.2 L395.3,172.8 L398.2,173.4 L401.1,173.8 L404,174.2 L406.9,174.5 L409.8,174.8 L412.7,175 L415.6,175.2 L415.6,176 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.2"/><path d="M140.4,176 L140.4,175.2 L142.1,175.1 L143.8,175 L145.5,174.9 L147.2,174.7 L148.9,174.6 L150.5,174.4 L152.2,174.2 L153.9,174 L155.6,173.7 L157.3,173.4 L159,173.1 L160.7,172.8 L162.4,172.5 L164.1,172.1 L165.8,171.6 L167.5,171.2 L169.2,170.7 L170.8,170.1 L172.5,169.5 L174.2,168.8 L175.9,168.1 L177.6,167.4 L179.3,166.6 L181,165.7 L182.7,164.7 L184.4,163.7 L186.1,162.6 L187.8,161.4 L189.4,160.2 L191.1,158.9 L192.8,157.5 L194.5,156 L196.2,154.4 L197.9,152.8 L199.6,151 L201.3,149.2 L203,147.3 L204.7,145.2 L206.4,143.1 L208.1,140.9 L209.7,138.6 L211.4,136.3 L213.1,133.8 L214.8,131.3 L216.5,128.6 L218.2,125.9 L219.9,123.2 L221.6,120.3 L223.3,117.4 L225,114.5 L226.7,111.5 L228.3,108.4 L230,105.3 L231.7,102.2 L233.4,99.1 L235.1,95.9 L236.8,92.8 L238.5,89.7 L240.2,86.6 L241.9,83.5 L241.9,176 Z" fill="var(--fig-orange, #b45309)" fill-opacity="0.35"/><path d="M241.9,176 L241.9,156.7 L244.8,159.1 L247.6,161.3 L250.5,163.3 L253.4,165 L256.3,166.5 L259.2,167.9 L262,169.1 L264.9,170.2 L267.8,171.1 L270.7,171.9 L273.6,172.5 L276.5,173.1 L279.3,173.6 L282.2,174 L285.1,174.4 L288,174.7 L290.9,174.9 L293.7,175.1 L296.6,175.3 L299.5,175.4 L299.5,176 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.75"/><path d="M20,176 L20,175.2 L22.7,175 L25.3,174.8 L28,174.6 L30.7,174.3 L33.3,174 L36,173.6 L38.7,173.1 L41.3,172.6 L44,172 L46.7,171.3 L49.3,170.5 L52,169.5 L54.7,168.5 L57.3,167.3 L60,166 L62.7,164.5 L65.3,162.8 L68,161 L70.7,159 L73.3,156.7 L73.3,176 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.75"/><line x1="10" y1="176" x2="430" y2="176" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><path d="M20,175.2 L23.5,175 L27,174.7 L30.5,174.3 L34,173.9 L37.5,173.3 L41,172.7 L44.5,171.9 L47.9,170.9 L51.4,169.7 L54.9,168.4 L58.4,166.8 L61.9,164.9 L65.4,162.8 L68.9,160.3 L72.4,157.5 L75.9,154.3 L79.4,150.8 L82.9,146.9 L86.4,142.6 L89.9,137.9 L93.4,132.9 L96.9,127.5 L100.4,121.7 L103.9,115.7 L107.3,109.5 L110.8,103.1 L114.3,96.6 L117.8,90.2 L121.3,83.8 L124.8,77.6 L128.3,71.6 L131.8,66 L135.3,60.9 L138.8,56.4 L142.3,52.4 L145.8,49.2 L149.3,46.8 L152.8,45.2 L156.3,44.4 L159.8,44.5 L163.2,45.5 L166.7,47.3 L170.2,49.9 L173.7,53.3 L177.2,57.4 L180.7,62.1 L184.2,67.3 L187.7,73 L191.2,79 L194.7,85.2 L198.2,91.7 L201.7,98.1 L205.2,104.6 L208.7,111 L212.2,117.1 L215.7,123.1 L219.1,128.7 L222.6,134.1 L226.1,139 L229.6,143.6 L233.1,147.8 L236.6,151.7 L240.1,155.1 L243.6,158.2 L247.1,160.9 L250.6,163.3 L254.1,165.4 L257.6,167.2 L261.1,168.7 L264.6,170 L268.1,171.1 L271.5,172.1 L275,172.8 L278.5,173.5 L282,174 L285.5,174.4 L289,174.8 L292.5,175 L296,175.3 L299.5,175.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><path d="M136.1,175.4 L139.6,175.3 L143.1,175 L146.6,174.8 L150.1,174.4 L153.6,174 L157.1,173.5 L160.6,172.8 L164.1,172.1 L167.5,171.1 L171,170 L174.5,168.7 L178,167.2 L181.5,165.4 L185,163.3 L188.5,160.9 L192,158.2 L195.5,155.1 L199,151.7 L202.5,147.8 L206,143.6 L209.5,139 L213,134.1 L216.5,128.7 L220,123.1 L223.4,117.1 L226.9,111 L230.4,104.6 L233.9,98.1 L237.4,91.7 L240.9,85.2 L244.4,79 L247.9,73 L251.4,67.3 L254.9,62.1 L258.4,57.4 L261.9,53.3 L265.4,49.9 L268.9,47.3 L272.4,45.5 L275.9,44.5 L279.3,44.4 L282.8,45.2 L286.3,46.8 L289.8,49.2 L293.3,52.4 L296.8,56.4 L300.3,60.9 L303.8,66 L307.3,71.6 L310.8,77.6 L314.3,83.8 L317.8,90.2 L321.3,96.6 L324.8,103.1 L328.3,109.5 L331.8,115.7 L335.2,121.7 L338.7,127.5 L342.2,132.9 L345.7,137.9 L349.2,142.6 L352.7,146.9 L356.2,150.8 L359.7,154.3 L363.2,157.5 L366.7,160.3 L370.2,162.8 L373.7,164.9 L377.2,166.8 L380.7,168.4 L384.2,169.7 L387.7,170.9 L391.1,171.9 L394.6,172.7 L398.1,173.3 L401.6,173.9 L405.1,174.3 L408.6,174.7 L412.1,175 L415.6,175.2" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="2.5" stroke-linejoin="round"/><line x1="241.9" y1="28" x2="241.9" y2="182" stroke="var(--text-main, #0f172a)" stroke-width="1.8" stroke-dasharray="5 4"/><line x1="73.3" y1="130" x2="73.3" y2="182" stroke="var(--text-main, #0f172a)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="157.6" y="36" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">si H₀ est vraie</text><text x="301.7" y="36" fill="var(--fig-vert, #047857)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">si H₁ est vraie</text><text x="290.9" y="130" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">puissance</text><text x="290.9" y="147" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">1 − β</text><text x="217.8" y="168" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="16" font-weight="700" font-family="system-ui, sans-serif">β</text><text x="241.9" y="199" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">1,96</text><text x="73.3" y="199" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">−1,96</text><text x="157.6" y="199" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">0</text><text x="73.3" y="219" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">rejet : α/2</text><text x="249.9" y="219" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">rejet de H₀ à droite : α/2 si H₀ vraie</text></svg>

:::propriete La puissance augmente
• quand le nombre de sujets augmente ;
• quand la vraie différence est grande ;
• quand la variabilité diminue ;
• quand on accepte un risque $\alpha$ plus élevé.
:::

:::exemple
Un essai de puissance $80$ % manque une fois sur cinq une différence qui existe vraiment. C'est la raison pour laquelle on calcule le nombre de sujets **avant** l'étude.
:::

:::question On passe de $\alpha = 5$ % à $\alpha = 1$ %, sans changer le reste. Que devient $\beta$ ?
Il augmente. On exige des preuves plus fortes, donc on manque plus souvent une vraie différence. Pour réduire les deux risques à la fois, il faut plus de sujets.
:::`
      },
      {
        title: r`3. La valeur $p$ : ce qu'elle dit, ce qu'elle ne dit pas`,
        content: r`:::definition
La **valeur $p$** (ou degré de signification) est la probabilité, **si $H_0$ est vraie**, d'observer un écart au moins aussi grand que celui obtenu. On rejette $H_0$ quand $p \leq \alpha$.
:::

:::exemple
Un test bilatéral donne $Z = 2{,}2$. Alors $p = P(|Z| \geq 2{,}2) \approx 0{,}028$. Au risque $5$ %, on rejette $H_0$. Au risque $1$ %, on ne la rejette pas.
:::

:::attention Trois contresens
• « $p = 0{,}03$ » ne veut pas dire « $H_0$ a $3$ % de chances d'être vraie ».
• « $p = 0{,}20$ » ne prouve pas l'absence d'effet : l'étude manquait peut-être de puissance.
• « $p = 0{,}001$ » ne veut pas dire que l'effet est grand.
:::

:::exemple Significatif n'est pas important
Avec $100\,000$ patients par groupe, une baisse de $0{,}5$ mmHg de la pression peut être très significative. Pour un patient, elle n'a pas d'intérêt. On regarde donc toujours la **taille** de l'effet et son intervalle de confiance.
:::`
      },
      {
        title: '4. Comparer une moyenne ou une proportion à une référence',
        content: r`Dans tous ces tests, la statistique a la même forme : **écart observé divisé par erreur standard**.

:::propriete Moyenne (grand échantillon, $n \geq 30$)
$$Z = \frac{\bar{x} - \mu_0}{s/\sqrt{n}}.$$
:::

:::propriete Proportion
Si $np_0 \geq 5$ et $n(1-p_0) \geq 5$ :
$$Z = \frac{f - p_0}{\sqrt{p_0(1-p_0)/n}}.$$
On utilise $p_0$ dans l'erreur standard, car on calcule en supposant $H_0$ vraie.
:::

:::propriete Règle de décision au risque $5$ %
• Bilatéral : on rejette $H_0$ si $|Z| > 1{,}96$.
• Unilatéral « supérieur » : on rejette $H_0$ si $Z > 1{,}645$.
:::

:::exemple Une proportion
Un traitement de référence guérit $50$ % des patients. Un nouveau en guérit $60$ sur $100$. Alors $Z = \dfrac{0{,}60 - 0{,}50}{\sqrt{0{,}25/100}} = \dfrac{0{,}10}{0{,}05} = 2$. En bilatéral, $2 > 1{,}96$ : la différence est significative, de justesse.
:::

:::remarque Petit échantillon et données appariées
• Petit échantillon de loi normale : même formule, mais seuil de **Student** à $n - 1$ degrés de liberté.
• Mêmes sujets mesurés avant et après : on calcule la différence pour chacun, puis on compare la moyenne des différences à $0$. C'est le **test apparié**.
:::

:::question Peut-on choisir un test unilatéral après avoir vu dans quel sens va l'écart ?
Non. Le seuil deviendrait $1{,}645$ dans les deux sens, et le vrai risque d'erreur serait de $10$ %, pas de $5$ %. Le sens se justifie avant l'étude.
:::`
      },
      {
        title: '5. Comparer deux groupes indépendants',
        content: r`:::propriete Deux moyennes, grands échantillons ($n_1 \geq 30$ et $n_2 \geq 30$)
Sous $H_0 : \mu_1 = \mu_2$, on compare $Z$ à $1{,}96$ :
$$Z = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^{2}}{n_1} + \dfrac{s_2^{2}}{n_2}}}.$$
Les **variances** des deux moyennes s'additionnent.
:::

:::propriete Deux moyennes, petits échantillons
On suppose des lois normales et des variances égales. On calcule d'abord la **variance commune** :
$$s^{2} = \frac{(n_1 - 1)s_1^{2} + (n_2 - 1)s_2^{2}}{n_1 + n_2 - 2}.$$
Puis on compare à la loi de Student à $n_1 + n_2 - 2$ degrés de liberté :
$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{s^{2}\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}.$$
:::

:::propriete Deux proportions
On calcule la proportion commune $f$, tous sujets réunis, puis
$$Z = \frac{f_1 - f_2}{\sqrt{f(1-f)\left(\dfrac{1}{n_1} + \dfrac{1}{n_2}\right)}}.$$
:::

:::exemple L'étude de l'introduction
$10$ malades sur $100$ vaccinés, $30$ sur $100$ non-vaccinés. Proportion commune : $f = \dfrac{40}{200} = 0{,}2$. Erreur standard : $\sqrt{0{,}16 \times 0{,}02} \approx 0{,}0566$. Donc $Z \approx \dfrac{-0{,}20}{0{,}0566} \approx -3{,}54$ : la différence est significative.
:::

:::attention
Mêmes sujets mesurés deux fois : les groupes ne sont **pas** indépendants. On fait un test apparié.
:::`
      },
      {
        title: '6. Le test du khi-deux : comparer des effectifs',
        content: r`:::idee
On compare les effectifs **observés** $O$ à ceux qu'on attendrait si $H_0$ était vraie, notés $E$ (effectifs théoriques). Plus ils s'éloignent, moins $H_0$ est crédible.
:::

:::definition
$$\chi^{2} = \sum \frac{(O - E)^{2}}{E}.$$
La somme porte sur toutes les cases. Condition : tous les effectifs **théoriques** sont au moins égaux à $5$.
:::

:::propriete Indépendance de deux variables
Pour un tableau à $l$ lignes et $c$ colonnes :
$$E = \frac{\text{total ligne} \times \text{total colonne}}{\text{total général}},$$
avec $(l-1)(c-1)$ degrés de liberté. Pour $1$ degré de liberté, le seuil à $5$ % est $3{,}84$.
:::

:::exemple Encore la vaccination
Il y a $40$ malades sur $200$. Sans lien, chaque groupe de $100$ compterait $20$ malades et $80$ non-malades.
$$\chi^{2} = \frac{10^{2}}{20} + \frac{10^{2}}{20} + \frac{10^{2}}{80} + \frac{10^{2}}{80}.$$
On trouve $5 + 5 + 1{,}25 + 1{,}25 = 12{,}5$, plus grand que $3{,}84$ : le lien est significatif. C'est le carré du $Z$ précédent, car $3{,}54^{2} \approx 12{,}5$.
:::

:::propriete Ajustement à une loi
Pour comparer $k$ classes à une loi théorique, il y a $k - 1$ degrés de liberté. Si l'on a estimé $r$ paramètres de cette loi **à partir des données**, il en reste $k - 1 - r$.
:::

:::exemple Degrés de liberté
• Les groupes A, B, AB, O suivent-ils les proportions nationales ? $k = 4$ classes, rien d'estimé : $3$ degrés de liberté.
• Un nombre d'appels par nuit suit-il une loi de Poisson ? Avec $4$ classes et $\lambda$ estimé par la moyenne observée : $4 - 1 - 1 = 2$ degrés de liberté, et un seuil de $5{,}99$.
:::

:::question Peut-on faire un khi-deux sur des pourcentages ?
Non. $10$ % sur $20$ sujets et $10$ % sur $2\,000$ sujets n'ont pas le même poids. On calcule toujours avec les **effectifs**.
:::`
      },
      {
        title: '7. Pour aller plus loin : rangs et analyse de variance',
        content: r`Cette partie n'est pas au programme partout.

:::definition Tests non paramétriques
Quand les effectifs sont petits et la distribution loin d'une loi normale, on remplace les valeurs par leurs **rangs**.
• **Mann-Whitney** (ou Wilcoxon sur la somme des rangs) : deux groupes indépendants.
• **Wilcoxon des rangs signés** : données appariées.
:::

:::definition Analyse de variance (ANOVA)
Elle compare **plus de deux moyennes** en un seul test. $H_0$ : toutes les moyennes sont égales. On calcule le rapport $F$ entre la dispersion **entre** les groupes et la dispersion **à l'intérieur** des groupes.
:::

Pour $k$ groupes et $N$ sujets, avec des lois normales de même variance, $F$ suit sous $H_0$ une loi de Fisher à $k - 1$ et $N - k$ degrés de liberté.

:::exemple Pourquoi ne pas comparer les groupes deux à deux ?
Avec $4$ groupes, il y a $6$ comparaisons. Si elles étaient indépendantes, le risque d'au moins une conclusion fausse serait $1 - 0{,}95^{6} \approx 0{,}26$, au lieu de $0{,}05$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Comparer une moyenne à une valeur de référence',
        example: r`Chez $49$ sportifs, la fréquence cardiaque de repos moyenne est $58$ battements par minute, avec $s = 7$. La référence est $62$. La différence est-elle significative au risque $5$ % ?`,
        steps: [
          r`**Poser les hypothèses.** $H_0 : \mu = 62$ et $H_1 : \mu \neq 62$ (bilatéral).`,
          r`**Vérifier la condition.** $n = 49 \geq 30$ : on utilise la loi normale.`,
          r`**Calculer.** $ES = \dfrac{7}{\sqrt{49}} = 1$, donc $Z = \dfrac{58 - 62}{1} = -4$.`,
          r`**Décider.** $|Z| = 4 > 1{,}96$ : on rejette $H_0$.`,
          r`**Conclure en français.** La fréquence cardiaque moyenne de ces sportifs est significativement plus basse que la référence.`
        ]
      },
      {
        title: 'Méthode : Comparer deux moyennes sur de grands échantillons',
        example: r`La fréquence cardiaque de repos vaut en moyenne $78$ ($s_1 = 6$) chez $100$ patients non traités, et $74{,}5$ ($s_2 = 6{,}4$) chez $64$ patients traités.`,
        steps: [
          r`**Poser les hypothèses.** $H_0 : \mu_1 = \mu_2$ et $H_1 : \mu_1 \neq \mu_2$. Les groupes sont indépendants et ont plus de $30$ sujets.`,
          r`**Additionner les variances des moyennes.** $\dfrac{36}{100} + \dfrac{40{,}96}{64} = 0{,}36 + 0{,}64 = 1$, donc $ES = \sqrt{1} = 1$.`,
          r`**Calculer $Z$.** $\dfrac{78 - 74{,}5}{1} = 3{,}5$.`,
          r`**Conclure.** $3{,}5 > 1{,}96$ : la différence est significative au risque $5$ %. Elle est d'environ $3{,}5$ battements par minute.`
        ]
      },
      {
        title: 'Méthode : Test de Student à variance commune',
        example: r`Deux groupes indépendants de $13$ patients ont pour moyennes $21$ et $18$, et pour variances $s_1^{2} = 5$ et $s_2^{2} = 8$ (lois normales, variances supposées égales).`,
        steps: [
          r`**Calculer la variance commune.** $s^{2} = \dfrac{12 \times 5 + 12 \times 8}{24} = \dfrac{156}{24} = 6{,}5$.`,
          r`**Calculer l'erreur standard.** $\sqrt{6{,}5 \times \left(\dfrac{1}{13} + \dfrac{1}{13}\right)} = \sqrt{6{,}5 \times \dfrac{2}{13}} = \sqrt{1} = 1$.`,
          r`**Calculer $t$.** $\dfrac{21 - 18}{1} = 3$.`,
          r`**Lire le seuil.** $13 + 13 - 2 = 24$ degrés de liberté : seuil bilatéral à $5$ % d'environ $2{,}06$.`,
          r`**Conclure.** $3 > 2{,}06$ : la différence est significative.`
        ]
      },
      {
        title: r`Méthode : Khi-deux d'indépendance sur un tableau $2 \times 2$`,
        example: r`Sur $200$ patients, $100$ sont vaccinés ($10$ malades) et $100$ ne le sont pas ($30$ malades).`,
        steps: [
          r`**Poser $H_0$.** La vaccination et la maladie sont indépendantes.`,
          r`**Calculer les effectifs théoriques.** $40$ malades en tout. Dans chaque groupe : $E = \dfrac{100 \times 40}{200} = 20$ malades, et $80$ non-malades. Tous sont supérieurs à $5$.`,
          r`**Calculer la statistique.** $\chi^{2} = \dfrac{10^{2}}{20} + \dfrac{10^{2}}{20} + \dfrac{10^{2}}{80} + \dfrac{10^{2}}{80} = 12{,}5$.`,
          r`**Conclure.** $1$ degré de liberté : $12{,}5 > 3{,}84$. Le lien entre vaccination et maladie est significatif au risque $5$ %.`
        ]
      }
    ],
    traps: [
      r`Dire que $p$ est la probabilité que $H_0$ soit vraie.`,
      r`Conclure à l'absence d'effet parce que le résultat n'est pas significatif.`,
      r`Confondre significatif et cliniquement important.`,
      r`Choisir le sens d'un test unilatéral après avoir vu les données.`,
      r`Additionner les erreurs standards de deux moyennes : ce sont leurs **carrés** qui s'additionnent.`,
      r`Faire un test pour groupes indépendants sur des données appariées.`,
      r`Calculer un khi-deux sur des pourcentages, ou vérifier la condition « $\geq 5$ » sur les effectifs observés au lieu des théoriques.`,
      r`Oublier de retirer un degré de liberté par paramètre estimé dans un khi-deux d'ajustement.`
    ],
    recap: [
      r`On suppose $H_0$ vraie, et on la rejette si l'écart observé est trop improbable.`,
      r`$\alpha$ : conclure à tort à une différence. $\beta$ : manquer une vraie différence. Puissance : $1 - \beta$.`,
      r`$p$ : probabilité, sous $H_0$, d'un écart au moins aussi grand que celui observé.`,
      r`Statistique $=$ écart observé divisé par erreur standard. Seuils à $5$ % : $1{,}96$ (bilatéral), $1{,}645$ (unilatéral).`,
      r`Deux moyennes : $ES = \sqrt{\dfrac{s_1^{2}}{n_1} + \dfrac{s_2^{2}}{n_2}}$.`,
      r`$\chi^{2} = \sum\dfrac{(O - E)^{2}}{E}$, avec $(l-1)(c-1)$ degrés de liberté pour un tableau.`,
      r`Ajustement à $k$ classes : $k - 1 - r$ degrés de liberté, si $r$ paramètres sont estimés.`
    ],
    flashcards: [
      { q: r`Définition du risque $\alpha$ ?`, a: r`Probabilité de rejeter $H_0$ alors qu'elle est vraie.` },
      { q: 'Définition de la puissance ?', a: r`$1 - \beta$ : probabilité de rejeter $H_0$ quand $H_1$ est vraie.` },
      { q: r`Degrés de liberté d'un khi-deux d'indépendance à $l$ lignes et $c$ colonnes ?`, a: r`$(l - 1)(c - 1)$.` },
      { q: r`Seuil bilatéral de $Z$ au risque $5$ % ?`, a: r`$1{,}96$.` },
      { q: 'Statistique de comparaison de deux moyennes indépendantes (grands échantillons) ?', a: r`$Z = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_1^{2}/n_1 + s_2^{2}/n_2}}$.` },
      { q: 'Degrés de liberté du test de Student à variance commune ?', a: r`$n_1 + n_2 - 2$.` },
      { q: r`Que signifie $p = 0{,}03$ ?`, a: r`Si $H_0$ est vraie, un écart au moins aussi grand se produit $3$ fois sur $100$.` },
      { q: 'Degrés de liberté d\'un ajustement à une loi de Poisson dont le paramètre est estimé, avec 5 classes ?', a: r`$5 - 1 - 1 = 3$.` }
    ]
  };
})();
