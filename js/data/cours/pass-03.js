/**
 * Cours pass-03 : tests diagnostiques, valeurs prédictives, courbe ROC. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-03'] = {
    title: 'PA-03 : Tests diagnostiques : sensibilité, spécificité et valeurs prédictives',
    domain: 'Tests diagnostiques',
    intro: r`Un test détecte 90 % des malades et se trompe peu chez les autres. Une personne est positive. Quelle est la probabilité qu'elle soit malade ? Selon la population testée, la réponse peut être 27 % ou plus de 90 %.

**La question du chapitre :** comment juger la qualité d'un test, et que signifie son résultat pour un patient précis ? Ce sont deux questions différentes, avec deux familles d'indicateurs.`,
    prerequis: [{ id: 'pass-02', pour: 'probabilités conditionnelles et formule de Bayes' }],
    objectives: [
      'Construire et lire le tableau d\'un test diagnostique.',
      'Calculer sensibilité, spécificité et rapports de vraisemblance.',
      'Calculer les valeurs prédictives selon la prévalence.',
      'Lire une courbe ROC et choisir un seuil.',
      'Interpréter un résultat de test dans son contexte.'
    ],
    keyPoints: [
      {
        title: '1. Le tableau d\'un test : quatre situations',
        content: r`On croise l'état réel de la personne (malade $M$ ou non malade $\bar{M}$) et le résultat du test (positif $T^{+}$ ou négatif $T^{-}$).

:::definition
| | Malades | Non-malades |
|:---|:---:|:---:|
| Test $+$ | VP | FP |
| Test $-$ | FN | VN |

• **VP** : vrais positifs. **FN** : faux négatifs, des malades que le test a manqués.
• **VN** : vrais négatifs. **FP** : faux positifs, des non-malades déclarés positifs.
• La **prévalence** est la proportion de malades : $p = P(M)$.
:::

:::exemple
Un test est essayé sur $1\,000$ personnes, dont $100$ malades. Résultats : $VP = 90$, $FN = 10$, $FP = 45$, $VN = 855$. La prévalence est $\dfrac{100}{1\,000} = 10$ %.
:::

Dans tout le chapitre, on reprendra ce tableau.`
      },
      {
        title: '2. Sensibilité et spécificité : la qualité du test',
        content: r`:::definition
• **Sensibilité** : probabilité d'un test positif chez un **malade**,
$$Se = P(T^{+} \mid M) = \frac{VP}{VP + FN}.$$
• **Spécificité** : probabilité d'un test négatif chez un **non-malade**,
$$Sp = P(T^{-} \mid \bar{M}) = \frac{VN}{VN + FP}.$$
:::

:::exemple
Dans le tableau précédent : $Se = \dfrac{90}{100} = 0{,}90$ et $Sp = \dfrac{855}{900} = 0{,}95$. Parmi les non-malades, $1 - Sp = 5$ % ont un résultat faussement positif.
:::

:::propriete
$Se$ et $Sp$ se calculent chacune à l'intérieur d'un seul groupe. Elles ne dépendent donc pas de la prévalence. Elles se transposent à une autre population **si les malades y présentent des formes comparables** de la maladie.
:::

:::attention Biais de spectre
Un test évalué sur des cas très avancés paraît plus sensible qu'il ne le sera sur des formes débutantes. Avant de réutiliser $Se$ et $Sp$, on regarde qui a été inclus dans l'étude.
:::

:::question Un test est très sensible, et le résultat est négatif. Que peut-on en penser ?
Un test très sensible manque peu de malades : un résultat négatif aide donc à **écarter** la maladie. À l'inverse, un test très spécifique, s'il est positif, aide à la **confirmer**.
:::`
      },
      {
        title: '3. Valeurs prédictives : la réponse pour le patient',
        content: r`Le patient ne demande pas « votre test est-il sensible ? », mais « je suis positif : suis-je malade ? ».

:::definition
• **Valeur prédictive positive** : $VPP = P(M \mid T^{+}) = \dfrac{VP}{VP + FP}$.
• **Valeur prédictive négative** : $VPN = P(\bar{M} \mid T^{-}) = \dfrac{VN}{VN + FN}$.
:::

:::exemple
$VPP = \dfrac{90}{90 + 45} \approx 0{,}67$ et $VPN = \dfrac{855}{855 + 10} \approx 0{,}99$. Un tiers des positifs ne sont pas malades.
:::

:::theoreme Avec la prévalence $p$
$$VPP = \frac{Se \times p}{Se \times p + (1 - Sp)(1 - p)}$$
$$VPN = \frac{Sp\,(1 - p)}{Sp\,(1 - p) + (1 - Se)\,p}$$
:::

:::demonstration
C'est la formule de Bayes.
1. Les vrais positifs ont pour probabilité $P(M)\,P(T^{+} \mid M) = p \times Se$.
2. Les faux positifs ont pour probabilité $P(\bar{M})\,P(T^{+} \mid \bar{M}) = (1 - p)(1 - Sp)$.
3. La $VPP$ est la part des vrais positifs dans l'ensemble des positifs. On raisonne de même pour la $VPN$.
:::

:::exemple Le même test dans trois populations ($Se = 0{,}90$ et $Sp = 0{,}95$)
| Prévalence | $VPP$ | $VPN$ |
|:---:|:---:|:---:|
| $2$ % | $27$ % | $99{,}8$ % |
| $10$ % | $67$ % | $98{,}8$ % |
| $50$ % | $95$ % | $90{,}5$ % |
:::

:::propriete
Quand la prévalence **augmente**, la $VPP$ augmente et la $VPN$ diminue.
:::

:::question Pourquoi la VPP est-elle si faible quand la maladie est rare ?
Il y a très peu de malades, et énormément de non-malades. Même une petite proportion de faux positifs, prise sur ce grand groupe, dépasse le nombre de vrais positifs.
:::`
      },
      {
        title: '4. Rapports de vraisemblance : mettre à jour une probabilité',
        content: r`:::definition
$$RV^{+} = \frac{Se}{1 - Sp}, \quad RV^{-} = \frac{1 - Se}{Sp}.$$
$RV^{+}$ dit combien de fois un résultat positif est plus probable chez un malade que chez un non-malade.
:::

:::definition Cote
La **cote** d'un événement de probabilité $p$ est $\dfrac{p}{1-p}$. Inversement, $p = \dfrac{\text{cote}}{1 + \text{cote}}$.
:::

:::exemple
Une probabilité de $0{,}75$ correspond à une cote de $\dfrac{0{,}75}{0{,}25} = 3$ : « trois chances contre une ».
:::

:::theoreme
La cote après le test est la cote avant le test, multipliée par le rapport de vraisemblance du résultat obtenu :
$$\text{cote après} = \text{cote avant} \times RV.$$
:::

:::exemple Avec le tableau de la partie 1
$RV^{+} = \dfrac{0{,}90}{0{,}05} = 18$. Cote avant le test : $\dfrac{0{,}1}{0{,}9} = \dfrac{1}{9}$. Cote après un test positif : $\dfrac{18}{9} = 2$, donc une probabilité de $\dfrac{2}{3} \approx 0{,}67$. On retrouve la $VPP$.
:::

:::propriete Repères
• $RV^{+} > 10$ ou $RV^{-} < 0{,}1$ : le résultat change fortement la probabilité.
• $RV$ proche de $1$ : le résultat n'apprend presque rien.
:::`
      },
      {
        title: '5. Choisir un seuil : la courbe ROC',
        content: r`Beaucoup de tests donnent un **nombre** (un dosage). On fixe un seuil : au-dessus, le test est dit positif. Où le placer ?

<svg class="geo-svg-figure" viewBox="0 0 440 220" width="440" height="220" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes en cloche : valeurs du marqueur chez les non-malades, centrées sur 50, et chez les malades, centrées sur 70. Le seuil 60 les coupe. À gauche du seuil, une petite partie des malades sont des faux négatifs ; à droite, une petite partie des non-malades sont des faux positifs." xmlns="http://www.w3.org/2000/svg"><path d="M215.3,170 L215.3,90.1 L218.8,96.1 L222.3,102 L225.8,107.8 L229.3,113.4 L232.7,118.8 L236.2,124 L239.7,128.8 L243.2,133.4 L246.7,137.6 L250.2,141.5 L253.7,145.1 L257.2,148.3 L260.6,151.3 L264.1,153.9 L267.6,156.2 L271.1,158.3 L274.6,160.1 L278.1,161.7 L281.6,163 L285.1,164.2 L288.5,165.2 L292,166.1 L295.5,166.8 L299,167.4 L302.5,167.9 L306,168.3 L309.5,168.6 L313,168.9 L316.4,169.1 L319.9,169.3 L323.4,169.5 L326.9,169.6 L330.4,169.7 L333.9,169.8 L337.4,169.8 L340.9,169.9 L344.3,169.9 L347.8,169.9 L351.3,169.9 L354.8,170 L354.8,170 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.35"/><path d="M99.1,170 L99.1,169.7 L102,169.6 L104.9,169.6 L107.8,169.5 L110.7,169.3 L113.6,169.2 L116.5,169 L119.4,168.8 L122.3,168.5 L125.2,168.2 L128.1,167.9 L131,167.5 L133.9,167 L136.8,166.4 L139.7,165.8 L142.6,165.1 L145.6,164.2 L148.5,163.3 L151.4,162.2 L154.3,160.9 L157.2,159.5 L160.1,158 L163,156.2 L165.9,154.3 L168.8,152.2 L171.7,149.9 L174.6,147.3 L177.5,144.5 L180.4,141.5 L183.3,138.3 L186.2,134.8 L189.1,131.2 L192.1,127.3 L195,123.2 L197.9,118.8 L200.8,114.4 L203.7,109.7 L206.6,105 L209.5,100.1 L212.4,95.1 L215.3,90.1 L215.3,170 Z" fill="var(--fig-rouge, #dc2626)" fill-opacity="0.35"/><line x1="12" y1="170" x2="432" y2="170" stroke="var(--text-main, #0f172a)" stroke-width="1.4"/><path d="M20,169.2 L24.2,169 L28.4,168.6 L32.6,168.2 L36.7,167.7 L40.9,167 L45.1,166.2 L49.3,165.2 L53.5,163.9 L57.7,162.4 L61.9,160.7 L66,158.5 L70.2,156.1 L74.4,153.2 L78.6,149.9 L82.8,146.2 L87,142 L91.1,137.4 L95.3,132.2 L99.5,126.6 L103.7,120.6 L107.9,114.2 L112.1,107.5 L116.3,100.5 L120.4,93.3 L124.6,86.2 L128.8,79 L133,72.1 L137.2,65.5 L141.4,59.4 L145.6,53.8 L149.7,49 L153.9,44.9 L158.1,41.8 L162.3,39.6 L166.5,38.5 L170.7,38.5 L174.8,39.5 L179,41.5 L183.2,44.5 L187.4,48.5 L191.6,53.2 L195.8,58.7 L200,64.8 L204.1,71.4 L208.3,78.3 L212.5,85.4 L216.7,92.5 L220.9,99.7 L225.1,106.7 L229.3,113.4 L233.4,119.9 L237.6,126 L241.8,131.6 L246,136.8 L250.2,141.5 L254.4,145.8 L258.5,149.6 L262.7,152.9 L266.9,155.8 L271.1,158.3 L275.3,160.4 L279.5,162.2 L283.7,163.8 L287.8,165 L292,166.1 L296.2,166.9 L300.4,167.6 L304.6,168.1 L308.8,168.6 L313,168.9 L317.1,169.2 L321.3,169.4 L325.5,169.5 L329.7,169.7 L333.9,169.8 L338.1,169.8 L342.2,169.9 L346.4,169.9 L350.6,169.9 L354.8,170" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><path d="M85.1,169.9 L89.4,169.9 L93.7,169.8 L98,169.7 L102.3,169.6 L106.6,169.5 L110.9,169.3 L115.2,169.1 L119.5,168.8 L123.8,168.4 L128.1,167.9 L132.4,167.3 L136.7,166.5 L141,165.5 L145.3,164.3 L149.6,162.8 L153.9,161.1 L158.2,159 L162.5,156.5 L166.8,153.6 L171.1,150.3 L175.4,146.5 L179.7,142.3 L184,137.5 L188.3,132.2 L192.6,126.5 L196.9,120.2 L201.2,113.6 L205.5,106.7 L209.8,99.5 L214.1,92.1 L218.4,84.8 L222.7,77.5 L227,70.4 L231.3,63.8 L235.6,57.6 L239.9,52.1 L244.2,47.4 L248.5,43.6 L252.8,40.8 L257.2,39 L261.5,38.4 L265.8,38.8 L270.1,40.4 L274.4,43.1 L278.7,46.7 L283,51.3 L287.3,56.7 L291.6,62.7 L295.9,69.3 L300.2,76.3 L304.5,83.6 L308.8,90.9 L313.1,98.3 L317.4,105.5 L321.7,112.5 L326,119.2 L330.3,125.5 L334.6,131.3 L338.9,136.7 L343.2,141.5 L347.5,145.9 L351.8,149.8 L356.1,153.1 L360.4,156.1 L364.7,158.6 L369,160.8 L373.3,162.6 L377.6,164.1 L381.9,165.3 L386.2,166.3 L390.5,167.1 L394.8,167.8 L399.1,168.3 L403.4,168.7 L407.7,169 L412,169.3 L416.3,169.5 L420.6,169.6 L424.9,169.7 L429.2,169.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.5" stroke-linejoin="round"/><line x1="215.3" y1="22" x2="215.3" y2="176" stroke="var(--text-main, #0f172a)" stroke-width="1.8" stroke-dasharray="5 4"/><text x="215.3" y="15" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">seuil 60</text><text x="127" y="36" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">non-malades</text><text x="308.3" y="36" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">malades</text><text x="122.3" y="190" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">40</text><text x="168.8" y="190" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">50</text><text x="215.3" y="190" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">60</text><text x="261.8" y="190" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">70</text><text x="308.3" y="190" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">80</text><text x="214" y="212" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">faux négatifs (rouge, à gauche)</text><text x="226" y="212" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">faux positifs (bleu, à droite)</text></svg>

:::idee
Baisser le seuil détecte plus de malades ($Se$ augmente), mais crée plus de faux positifs ($Sp$ diminue). On ne gagne pas sur les deux tableaux.
:::

:::exemple Un marqueur sanguin fictif
| Seuil | $Se$ | $Sp$ | $1 - Sp$ |
|:---:|:---:|:---:|:---:|
| $50$ | $0{,}98$ | $0{,}50$ | $0{,}50$ |
| $55$ | $0{,}93$ | $0{,}69$ | $0{,}31$ |
| $60$ | $0{,}84$ | $0{,}84$ | $0{,}16$ |
| $65$ | $0{,}69$ | $0{,}93$ | $0{,}07$ |
| $70$ | $0{,}50$ | $0{,}98$ | $0{,}02$ |
:::

:::definition Courbe ROC
Pour chaque seuil, on place le point d'abscisse $1 - Sp$ (faux positifs) et d'ordonnée $Se$ (vrais positifs). La courbe qui passe par ces points est la **courbe ROC**.
:::

<svg class="geo-svg-figure" viewBox="0 0 380 340" width="380" height="340" style="width:100%; max-width:380px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Courbe ROC du marqueur : sensibilité en fonction de 1 moins spécificité. La courbe monte vite près du coin supérieur gauche et passe par les points des seuils 70, 65, 60, 55 et 50. La diagonale en pointillés représente un test inutile. L'aire sous la courbe vaut environ 0,92." xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="294" x2="372" y2="294" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M376,294 L368.7,290.7 L368.7,297.3 Z" fill="var(--text-main, #0f172a)"/><line x1="52" y1="294" x2="52" y2="12" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><path d="M52,8 L48.7,15.3 L55.3,15.3 Z" fill="var(--text-main, #0f172a)"/><line x1="112.8" y1="294" x2="112.8" y2="299" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="112.8" y="313" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,2</text><line x1="173.6" y1="294" x2="173.6" y2="299" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="173.6" y="313" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,4</text><line x1="234.4" y1="294" x2="234.4" y2="299" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="234.4" y="313" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,6</text><line x1="295.2" y1="294" x2="295.2" y2="299" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="295.2" y="313" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0,8</text><line x1="356" y1="294" x2="356" y2="299" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="356" y="313" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="47" y1="241.2" x2="52" y2="241.2" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="245.7" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,2</text><line x1="47" y1="188.4" x2="52" y2="188.4" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="192.9" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,4</text><line x1="47" y1="135.6" x2="52" y2="135.6" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="140.1" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,6</text><line x1="47" y1="82.8" x2="52" y2="82.8" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="87.3" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,8</text><line x1="47" y1="30" x2="52" y2="30" stroke="var(--text-main, #0f172a)" stroke-width="1.2"/><text x="44" y="34.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><text x="374" y="335" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1 − Sp (faux positifs)</text><text x="62" y="17" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Se (vrais positifs)</text><path d="M52,294 L52,294 L52,294 L52,294 L52,294 L52,294 L52,293.9 L52,293.9 L52,293.9 L52,293.8 L52,293.7 L52,293.6 L52,293.5 L52,293.3 L52,293.1 L52,292.8 L52,292.4 L52,291.8 L52,291.2 L52,290.3 L52,289.3 L52,288 L52,286.4 L52,284.5 L52,282.2 L52,279.5 L52.1,276.4 L52.1,272.7 L52.1,268.4 L52.2,263.6 L52.3,258.2 L52.4,252.1 L52.6,245.4 L52.8,238.1 L53.1,230.1 L53.4,221.6 L53.9,212.5 L54.5,203 L55.3,193.1 L56.2,182.9 L57.4,172.5 L58.9,162 L60.7,151.5 L62.9,141.1 L65.5,130.9 L68.7,121 L72.3,111.5 L76.6,102.4 L81.4,93.9 L87,85.9 L93.2,78.6 L100.2,71.9 L108,65.8 L116.4,60.4 L125.6,55.6 L135.4,51.3 L145.8,47.6 L156.8,44.5 L168.2,41.8 L179.9,39.5 L191.9,37.6 L204,36 L216.1,34.7 L228.1,33.7 L239.8,32.8 L251.2,32.2 L262.2,31.6 L272.6,31.2 L282.4,30.9 L291.6,30.7 L300,30.5 L307.8,30.4 L314.8,30.3 L321,30.2 L326.6,30.1 L331.4,30.1 L335.7,30.1 L339.3,30 L342.5,30 L345.1,30 L347.3,30 L349.1,30 L350.6,30 L351.8,30 L352.7,30 L353.5,30 L354.1,30 L354.6,30 L354.9,30 L355.2,30 L355.4,30 L355.6,30 L355.7,30 L355.8,30 L355.9,30 L355.9,30 L355.9,30 L356,30 L356,30 L356,30 L356,30 L356,30 L356,294 Z" fill="var(--fig-bleu, #2563eb)" fill-opacity="0.1"/><line x1="52" y1="294" x2="356" y2="30" stroke="var(--text-muted, #64748b)" stroke-width="1.6" stroke-dasharray="6 5"/><path d="M52,294 L52,294 L52,294 L52,294 L52,294 L52,293.9 L52,293.9 L52,293.9 L52,293.8 L52,293.7 L52,293.6 L52,293.5 L52,293.3 L52,293.1 L52,292.8 L52,292.4 L52,291.8 L52,291.2 L52,290.3 L52,289.3 L52,288 L52,286.4 L52,284.5 L52,282.2 L52,279.5 L52.1,276.4 L52.1,272.7 L52.1,268.4 L52.2,263.6 L52.3,258.2 L52.4,252.1 L52.6,245.4 L52.8,238.1 L53.1,230.1 L53.4,221.6 L53.9,212.5 L54.5,203 L55.3,193.1 L56.2,182.9 L57.4,172.5 L58.9,162 L60.7,151.5 L62.9,141.1 L65.5,130.9 L68.7,121 L72.3,111.5 L76.6,102.4 L81.4,93.9 L87,85.9 L93.2,78.6 L100.2,71.9 L108,65.8 L116.4,60.4 L125.6,55.6 L135.4,51.3 L145.8,47.6 L156.8,44.5 L168.2,41.8 L179.9,39.5 L191.9,37.6 L204,36 L216.1,34.7 L228.1,33.7 L239.8,32.8 L251.2,32.2 L262.2,31.6 L272.6,31.2 L282.4,30.9 L291.6,30.7 L300,30.5 L307.8,30.4 L314.8,30.3 L321,30.2 L326.6,30.1 L331.4,30.1 L335.7,30.1 L339.3,30 L342.5,30 L345.1,30 L347.3,30 L349.1,30 L350.6,30 L351.8,30 L352.7,30 L353.5,30 L354.1,30 L354.6,30 L354.9,30 L355.2,30 L355.4,30 L355.6,30 L355.7,30 L355.8,30 L355.9,30 L355.9,30 L355.9,30 L356,30 L356,30 L356,30 L356,30 L356,30" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="204" cy="36" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="218" y="56" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-weight="700" font-family="system-ui, sans-serif">seuil 50</text><circle cx="145.8" cy="47.6" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="159.8" y="63.6" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-weight="700" font-family="system-ui, sans-serif">55</text><circle cx="100.2" cy="71.9" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="114.2" y="85.9" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-weight="700" font-family="system-ui, sans-serif">60</text><circle cx="72.3" cy="111.5" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="86.3" y="123.5" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-weight="700" font-family="system-ui, sans-serif">65</text><circle cx="58.9" cy="162" r="4.5" fill="var(--fig-rouge, #dc2626)"/><text x="72.9" y="172" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-weight="700" font-family="system-ui, sans-serif">70</text><text x="270.9" y="162" fill="var(--text-muted, #64748b)" text-anchor="start" font-size="14" font-family="system-ui, sans-serif">test inutile</text><text x="204" y="220.1" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="15" font-weight="700" font-family="system-ui, sans-serif">AUC ≈ 0,92</text></svg>

:::propriete Lecture
• Le coin en haut à gauche est le test parfait : $Se = Sp = 1$.
• La diagonale correspond à un test qui ne vaut pas mieux qu'un tirage au sort.
• L'**aire sous la courbe** (AUC) résume la qualité du test, de $0{,}5$ (inutile) à $1$ (parfait). C'est la probabilité qu'un malade pris au hasard ait une valeur plus élevée qu'un non-malade pris au hasard.
:::

:::exemple Estimer l'AUC par des trapèzes
On relie les points du tableau, avec $(0 ; 0)$ et $(1 ; 1)$ aux extrémités. Entre deux points voisins, l'aire est celle d'un trapèze : largeur $\times$ moyenne des deux hauteurs.
• De $0$ à $0{,}02$ : $0{,}02 \times \dfrac{0 + 0{,}50}{2} = 0{,}005$.
• De $0{,}02$ à $0{,}07$ : $0{,}05 \times \dfrac{0{,}50 + 0{,}69}{2} \approx 0{,}030$.

Les quatre autres trapèzes valent environ $0{,}069$, $0{,}133$, $0{,}181$ et $0{,}495$. Au total, $AUC \approx 0{,}91$. C'est un peu moins que l'aire exacte, $0{,}92$ : les segments passent sous la courbe.
:::

:::definition Indice de Youden
$J = Se + Sp - 1$. Le seuil qui rend $J$ maximal est un compromis souvent proposé.
:::

:::exemple
Au seuil $60$ : $J = 0{,}84 + 0{,}84 - 1 = 0{,}68$. Au seuil $50$ : $J = 0{,}48$. Le seuil $60$ donne le plus grand $J$ du tableau.
:::

:::question Pour dépister une maladie grave et curable, faut-il toujours prendre le seuil de Youden ?
Non. Manquer un malade a des conséquences graves : on choisit un seuil plus bas, pour une meilleure sensibilité. Les positifs passeront ensuite un second examen, plus spécifique.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Calculer une VPP à partir de Se, Sp et de la prévalence',
        example: r`$Se = 0{,}9$, $Sp = 0{,}95$ et prévalence $2$ %. Calculer la $VPP$.`,
        steps: [
          r`**Imaginer $10\,000$ personnes.** Malades : $0{,}02 \times 10\,000 = 200$. Non-malades : $9\,800$.`,
          r`**Compter les positifs.** $VP = 0{,}9 \times 200 = 180$ et $FP = 0{,}05 \times 9\,800 = 490$.`,
          r`**Diviser.** $VPP = \dfrac{180}{180 + 490} = \dfrac{180}{670} \approx 0{,}27$.`,
          r`**Interpréter.** Environ $27$ % seulement des positifs sont malades. Il faut un examen de confirmation.`
        ]
      },
      {
        title: 'Méthode : Utiliser un rapport de vraisemblance',
        example: r`La probabilité de la maladie est estimée à $0{,}1$ avant le test. Le test est positif, avec $RV^{+} = 9$. Quelle est la probabilité après le test ?`,
        steps: [
          r`**Passer à la cote.** $\dfrac{0{,}1}{1 - 0{,}1} = \dfrac{0{,}1}{0{,}9} = \dfrac{1}{9}$.`,
          r`**Multiplier par $RV^{+}$.** $\dfrac{1}{9} \times 9 = 1$.`,
          r`**Revenir à une probabilité.** $\dfrac{1}{1 + 1} = 0{,}5$.`,
          r`**Contrôler.** $RV^{+} > 1$ : la probabilité devait augmenter. Elle passe de $0{,}1$ à $0{,}5$.`
        ]
      },
      {
        title: 'Méthode : Choisir un seuil sur une courbe ROC',
        example: r`Trois seuils d'un dosage donnent ($Se$ ; $Sp$) : A ($0{,}95$ ; $0{,}60$), B ($0{,}85$ ; $0{,}85$), C ($0{,}60$ ; $0{,}97$). Lequel choisir ?`,
        steps: [
          r`**Calculer l'indice de Youden.** A : $0{,}55$. B : $0{,}70$. C : $0{,}57$.`,
          r`**Repérer le compromis.** B a le plus grand indice : c'est le meilleur équilibre si les deux erreurs ont la même gravité.`,
          r`**Tenir compte du but.** Pour un dépistage, on veut manquer peu de malades : A est préférable. Avant un traitement lourd, on veut peu de faux positifs : C est préférable.`,
          r`**Conclure.** Le choix du seuil est une décision médicale. Le calcul l'éclaire, il ne la remplace pas.`
        ]
      }
    ],
    traps: [
      r`Calculer la sensibilité sur l'ensemble des **positifs** : c'est la $VPP$. La sensibilité se calcule sur les **malades**.`,
      r`Croire que la $VPP$ est une propriété du test : elle dépend de la prévalence.`,
      r`Appliquer à un dépistage en population générale une $VPP$ mesurée à l'hôpital.`,
      r`Calculer $VPP$ et $VPN$ sur une étude où l'on a choisi le nombre de malades : la prévalence y est artificielle.`,
      r`Lire $1 - Sp$ comme la part de faux positifs parmi les positifs : c'est la part parmi les **non-malades**.`,
      r`Confondre cote et probabilité : une cote de $1$ correspond à une probabilité de $0{,}5$.`
    ],
    recap: [
      r`$Se = \dfrac{VP}{VP + FN}$ : parmi les malades. $Sp = \dfrac{VN}{VN + FP}$ : parmi les non-malades.`,
      r`$VPP = \dfrac{VP}{VP + FP}$ : parmi les positifs. $VPN = \dfrac{VN}{VN + FN}$ : parmi les négatifs.`,
      r`Prévalence en hausse : la $VPP$ augmente, la $VPN$ diminue.`,
      r`$RV^{+} = \dfrac{Se}{1 - Sp}$, $RV^{-} = \dfrac{1 - Se}{Sp}$ et cote après $=$ cote avant $\times RV$.`,
      r`Courbe ROC : $Se$ en fonction de $1 - Sp$, quand le seuil varie. AUC entre $0{,}5$ et $1$.`,
      r`Indice de Youden : $J = Se + Sp - 1$.`
    ],
    flashcards: [
      { q: 'Définition de la sensibilité ?', a: r`$Se = P(T^{+} \mid M) = \dfrac{VP}{VP + FN}$.` },
      { q: 'Effet d\'une hausse de la prévalence sur la VPP et la VPN ?', a: r`La $VPP$ augmente, la $VPN$ diminue.` },
      { q: r`Formule de $RV^{+}$ ?`, a: r`$RV^{+} = \dfrac{Se}{1 - Sp}$.` },
      { q: 'Quels indicateurs ne dépendent pas de la prévalence ?', a: r`Sensibilité, spécificité et rapports de vraisemblance (à formes de maladie comparables).` },
      { q: 'Que représentent les axes d\'une courbe ROC ?', a: r`En abscisse $1 - Sp$, en ordonnée $Se$. Chaque point correspond à un seuil.` },
      { q: 'Que vaut l\'aire sous la courbe ROC d\'un test inutile ? D\'un test parfait ?', a: r`$0{,}5$ et $1$.` },
      { q: 'Indice de Youden ?', a: r`$J = Se + Sp - 1$.` }
    ]
  };
})();
