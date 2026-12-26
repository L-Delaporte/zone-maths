/**
 * Cours pass-12 : analyse de survie et essais cliniques. Format : README, « Cours du supérieur ». Contenu original.
 * Toutes les données sont fictives. Les tableaux de survie, le log-rank et les réductions de risque ont été recalculés par script.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['pass-12'] = {
    title: 'PA-12 : Analyse de survie et essais cliniques',
    domain: 'Estimation et tests',
    intro: r`Un essai s'arrête au bout de deux ans. Certains patients sont décédés, d'autres vont bien, d'autres encore ont déménagé et ne donnent plus de nouvelles. Peut-on quand même dire si le traitement prolonge la vie ?

**La question du chapitre :** comment utiliser des suivis incomplets, comparer deux groupes, puis juger si la conclusion est solide ? Le chapitre PA-08 a présenté ces outils. Ici, on apprend à s'en servir pas à pas, puis à lire un essai avec un œil critique.

Toutes les données du chapitre sont fictives.`,
    prerequis: [{ id: 'pass-02', pour: 'probabilités conditionnelles' }, { id: 'pass-06', pour: 'intervalle de confiance' }, { id: 'pass-07', pour: 'valeur p, puissance, khi-deux' }, { id: 'pass-08', pour: 'risque relatif, NNT, première courbe de survie' }],
    objectives: [
      'Repérer les données censurées et dire à quelle condition on peut les utiliser.',
      'Construire un tableau de Kaplan-Meier et tracer la courbe de survie.',
      'Lire une survie à un an et une médiane de survie.',
      'Calculer les effectifs attendus d\'un test du log-rank et conclure.',
      'Interpréter un hazard ratio sans le confondre avec un risque relatif.',
      'Expliquer le rôle du tirage au sort, du double aveugle et du critère principal unique.',
      'Distinguer analyse en intention de traiter et analyse per protocole.',
      'Calculer les mesures d\'effet d\'un traitement et juger la conclusion d\'un essai.'
    ],
    keyPoints: [
      {
        title: '1. Pourquoi ne pas calculer une simple moyenne ?',
        content: r`On veut savoir combien de temps des patients vivent après un diagnostic. La première idée est de faire la moyenne des durées. Elle ne marche pas.

:::exemple Cinq patients
Deux patients sont décédés, après $4$ et $6$ mois. Les trois autres étaient en vie à leurs dernières nouvelles, après $10$, $14$ et $24$ mois.

• Moyenne des seuls décès : $\dfrac{4+6}{2} = 5$ mois. On oublie ceux qui vont bien : c'est beaucoup trop court.
• Moyenne des cinq durées : $\dfrac{4+6+10+14+24}{5} = 11{,}6$ mois. C'est encore trop court : trois patients ont vécu plus longtemps que leur durée de suivi.
:::

:::idee
On ne sait pas **quand** l'événement arrivera à ces trois patients, mais on sait quelque chose : ils ont vécu **au moins** $10$, $14$ et $24$ mois. L'analyse de survie utilise exactement cette information, sans rien inventer.
:::

:::definition La fonction de survie
On note $T$ le délai entre le début du suivi et l'événement étudié. La **fonction de survie** est
$$S(t) = P(T > t).$$
C'est la probabilité de ne pas encore avoir eu l'événement au temps $t$.
:::

Au départ, $S(0) = 1$. Ensuite $S$ ne peut que diminuer ou rester stable : un événement arrivé ne s'efface pas.

:::remarque Le mot « survie »
L'événement n'est pas toujours un décès. On étudie aussi le délai avant une rechute, une guérison, la panne d'une prothèse. On parle quand même de « survie », ou de « survie sans rechute ».
:::

:::question Dans l'exemple, peut-on dire que 40 % des patients sont morts et 60 % survivent ?
Pas sans préciser à quelle date. Un patient suivi $10$ mois et un patient suivi $24$ mois n'ont pas été exposés au risque aussi longtemps. Une survie se donne toujours **à un temps donné** : à $6$ mois, à un an.
:::`
      },
      {
        title: '2. Début du suivi, événement et données censurées',
        content: r`Avant tout calcul, il faut fixer trois éléments, les mêmes pour tous les patients.

:::definition Trois éléments à fixer
• La **date d'origine** : le moment où le chronomètre démarre pour chaque patient. Exemples : diagnostic, opération, tirage au sort.
• L'**événement** : un fait précis et daté. Exemples : décès, rechute confirmée.
• La **date de point** : la date à laquelle on arrête de recueillir les nouvelles, la même pour toute l'étude.
:::

:::definition Donnée censurée
Un patient est **censuré à droite** au temps $c$ si l'on sait seulement que son événement ne s'est pas produit avant $c$. On note souvent sa durée avec un signe plus : $10^{+}$ se lit « au moins $10$ mois ».
Pourquoi « à droite » ? Sur l'axe du temps, la partie inconnue est celle qui suit $c$.
:::

On rencontre surtout deux cas :

• l'**exclu-vivant** : il n'a pas eu l'événement à la date de point ;
• le **perdu de vue** : on a perdu sa trace avant la date de point.

<svg class="geo-svg-figure" viewBox="0 0 440 290" width="440" height="290" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Suivi de cinq patients. Le patient 1 est inclus au mois 0 et meurt au mois 4. Le patient 2 est inclus au mois 3 et meurt au mois 9. Le patient 3 est inclus au mois 5 et perdu de vue au mois 15. Le patient 4 est inclus au mois 10 et le patient 5 au mois 0 : tous deux sont vivants à la date de point, au mois 24. Les patients 3, 4 et 5 sont censurés." xmlns="http://www.w3.org/2000/svg"><line x1="392" y1="24" x2="392" y2="212" stroke="var(--fig-orange, #b45309)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="434" y="16" fill="var(--fig-orange, #b45309)" text-anchor="end" font-size="13" font-weight="700" font-family="system-ui, sans-serif">date de point : mois 24</text><text x="8" y="50.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Patient 1</text><line x1="92" y1="46" x2="142" y2="46" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="92" y1="39" x2="92" y2="53" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="136" y1="40" x2="148" y2="52" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="136" y1="52" x2="148" y2="40" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><text x="8" y="84.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Patient 2</text><line x1="129.5" y1="80" x2="204.5" y2="80" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="129.5" y1="73" x2="129.5" y2="87" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><line x1="198.5" y1="74" x2="210.5" y2="86" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="198.5" y1="86" x2="210.5" y2="74" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><text x="8" y="118.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Patient 3</text><line x1="154.5" y1="114" x2="274" y2="114" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="154.5" y1="107" x2="154.5" y2="121" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="279.5" cy="114" r="5.5" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2"/><text x="8" y="152.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Patient 4</text><line x1="217" y1="148" x2="386.5" y2="148" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="217" y1="141" x2="217" y2="155" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="392" cy="148" r="5.5" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2"/><text x="8" y="186.5" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Patient 5</text><line x1="92" y1="182" x2="386.5" y2="182" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="92" y1="175" x2="92" y2="189" stroke="var(--fig-bleu, #2563eb)" stroke-width="2"/><circle cx="392" cy="182" r="5.5" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2"/><line x1="92" y1="212" x2="392" y2="212" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="92" y1="212" x2="92" y2="217" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="92" y="232" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="167" y1="212" x2="167" y2="217" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="167" y="232" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="242" y1="212" x2="242" y2="217" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="242" y="232" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><line x1="317" y1="212" x2="317" y2="217" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="317" y="232" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">18</text><line x1="392" y1="212" x2="392" y2="217" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="392" y="232" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">24</text><text x="392" y="250" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">mois écoulés depuis le début de l'étude</text><line x1="12" y1="268" x2="24" y2="280" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="12" y1="280" x2="24" y2="268" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><text x="32" y="279" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">décès (événement)</text><circle cx="216" cy="274" r="5.5" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="2"/><text x="230" y="279" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">donnée censurée</text></svg>

:::exemple Du calendrier aux durées
Le patient 3 entre au mois $5$ et disparaît au mois $15$ : sa durée est $15 - 5 = 10$ mois, notée $10^{+}$. Le patient 4 entre au mois $10$ et va bien au mois $24$ : $14^{+}$. Les cinq durées sont $4$ ; $6$ ; $10^{+}$ ; $14^{+}$ ; $24^{+}$.
:::

:::propriete L'hypothèse indispensable : censure non informative
Un patient censuré au temps $c$ doit avoir, pour la suite, **le même risque** que les patients encore suivis au temps $c$. Le fait d'être censuré n'apprend alors rien sur son avenir.
:::

:::contre-exemple Une censure informative
Des patients très affaiblis ne viennent plus aux consultations, et on les perd de vue. Ceux qui restent sont les plus solides. La courbe calculée est alors **trop optimiste**, et aucun calcul ne le signale.
:::

:::question Un patient est encore en vie à la date de point. Sa censure est-elle informative ?
En général, non. C'est le calendrier de l'étude qui arrête son suivi, pas son état de santé. Le vrai danger vient des perdus de vue : on en cherche toujours la raison.
:::`
      },
      {
        title: '3. La méthode de Kaplan-Meier, pas à pas',
        content: r`:::idee
Pour être en vie à un an, il faut passer la première date de décès, **puis** la deuxième, **puis** la troisième… On estime la probabilité de franchir chaque étape avec les patients encore suivis à ce moment-là. Puis on multiplie.
:::

:::definition Sujets à risque
Les **sujets à risque** à la date $t$ sont les patients encore suivis et sans événement **juste avant** $t$. On note $n$ leur nombre, et $d$ le nombre d'événements à la date $t$.
:::

:::propriete La formule
À chaque date où survient au moins un événement :
$$S(t) = S(\text{date précédente}) \times \left(1 - \frac{d}{n}\right).$$
Le facteur $1 - \dfrac{d}{n}$ est la probabilité **conditionnelle** de passer cette date, sachant qu'on était à risque juste avant.
:::

:::exemple Groupe témoin : dix patients, durées en mois
$3$ ; $3$ ; $6$ ; $6$ ; $8^{+}$ ; $12$ ; $15$ ; $18^{+}$ ; $24^{+}$ ; $24^{+}$.

| $t$ | $n$ à risque | $d$ | $1 - d/n$ | $S(t)$ |
|:---:|:---:|:---:|:---:|:---:|
| $3$ | $10$ | $2$ | $0{,}8$ | $0{,}8$ |
| $6$ | $8$ | $2$ | $0{,}75$ | $0{,}6$ |
| $12$ | $5$ | $1$ | $0{,}8$ | $0{,}48$ |
| $15$ | $4$ | $1$ | $0{,}75$ | $0{,}36$ |

À $12$ mois, il reste $10 - 2 - 2 - 1 = 5$ patients à risque : on retire les quatre événements **et** le patient censuré à $8$ mois. Puis $0{,}6 \times 0{,}8 = 0{,}48$.
:::

:::attention Les censures n'ont pas de ligne
À $8$ mois, aucun événement : $S$ ne change pas. La censure agit plus tard, en diminuant le nombre de sujets à risque. Si une censure et un événement ont la même date, le patient censuré compte **encore** parmi les sujets à risque.
:::

:::demonstration Pourquoi multiplier ?
1. Notons $A$ : « passer la date $t_1$ » et $B$ : « passer la date $t_2$ », avec $t_1 < t_2$.
2. Passer $t_2$ suppose d'avoir passé $t_1$. Donc $B = A \cap B$.
3. Par définition d'une probabilité conditionnelle, $P(A \cap B) = P(A) \times P_A(B)$.
4. Donc $S(t_2) = S(t_1) \times P_A(B)$.
5. On estime $P_A(B)$ par $1 - \dfrac{d}{n}$, avec les seuls patients à risque juste avant $t_2$. On recommence à la date suivante.
:::

:::question Et s'il n'y avait aucune censure ?
On retrouverait une simple proportion. Avec $10$ patients et $4$ décès : $\dfrac{8}{10} \times \dfrac{6}{8} = \dfrac{6}{10}$. Les effectifs se simplifient : il reste le nombre de survivants divisé par le nombre de départ.
:::`
      },
      {
        title: '4. Lire une courbe de survie',
        content: r`Dans un essai, on trace une courbe par groupe. Voici le groupe témoin précédent et un groupe traité de dix patients, de durées $6$ ; $12$ ; $14^{+}$ ; $15^{+}$ ; $16^{+}$ ; $18$ ; $20^{+}$ ; $24^{+}$ ; $24^{+}$ ; $24^{+}$.

<svg class="geo-svg-figure" viewBox="0 0 440 332" width="440" height="332" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux courbes de survie de Kaplan-Meier en escalier. Groupe témoin : survie 1 au départ, 0,8 à 3 mois, 0,6 à 6 mois, 0,48 à 12 mois, 0,36 à 15 mois ; sa médiane se lit à 12 mois. Groupe traité : survie 1 au départ, 0,9 à 6 mois, 0,8 à 12 mois, 0,64 à 18 mois ; elle ne descend pas à 0,5. Sous l'axe, les sujets encore suivis à 0, 6, 12, 18 et 24 mois : 10, 10, 9, 5 et 3 dans le groupe traité ; 10, 8, 5, 3 et 2 dans le groupe témoin." xmlns="http://www.w3.org/2000/svg"><line x1="50" y1="222" x2="422" y2="222" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="226.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="50" y1="184" x2="422" y2="184" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="188.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,2</text><line x1="50" y1="146" x2="422" y2="146" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="150.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,4</text><line x1="50" y1="108" x2="422" y2="108" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="112.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,6</text><line x1="50" y1="70" x2="422" y2="70" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="74.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">0,8</text><line x1="50" y1="32" x2="422" y2="32" stroke="var(--text-muted, #64748b)" stroke-width="0.5"/><text x="44" y="36.5" fill="var(--text-muted, #64748b)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">1</text><line x1="50" y1="222" x2="50" y2="227" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="50" y="241" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="143" y1="222" x2="143" y2="227" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="143" y="241" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="236" y1="222" x2="236" y2="227" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="236" y="241" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">12</text><line x1="329" y1="222" x2="329" y2="227" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="329" y="241" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">18</text><line x1="422" y1="222" x2="422" y2="227" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="422" y="241" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">24</text><line x1="50" y1="222" x2="422" y2="222" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="50" y1="222" x2="50" y2="32" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="8" y="16" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">survie estimée S(t)</text><text x="422" y="260" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">temps depuis le tirage au sort (mois)</text><line x1="50" y1="127" x2="236" y2="127" stroke="var(--text-main, #0f172a)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="236" y1="127" x2="236" y2="222" stroke="var(--text-main, #0f172a)" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M50,32 L96.5,32 L96.5,70 L143,70 L143,108 L236,108 L236,130.8 L282.5,130.8 L282.5,153.6 L422,153.6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="2.6"/><line x1="174" y1="101" x2="174" y2="115" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="329" y1="146.6" x2="329" y2="160.6" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="422" y1="146.6" x2="422" y2="160.6" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M50,32 L143,32 L143,51 L236,51 L236,70 L329,70 L329,100.4 L422,100.4" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.6"/><line x1="267" y1="63" x2="267" y2="77" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="282.5" y1="63" x2="282.5" y2="77" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="298" y1="63" x2="298" y2="77" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="360" y1="93.4" x2="360" y2="107.4" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><line x1="422" y1="93.4" x2="422" y2="107.4" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="422" y="87.4" fill="var(--fig-bleu, #2563eb)" text-anchor="end" font-size="14" font-weight="700" font-family="system-ui, sans-serif">groupe traité</text><text x="422" y="177.6" fill="var(--fig-rouge, #dc2626)" text-anchor="end" font-size="14" font-weight="700" font-family="system-ui, sans-serif">groupe témoin</text><text x="54" y="122" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">médiane : 12 mois</text><text x="8" y="284" fill="var(--text-main, #0f172a)" text-anchor="start" font-size="13" font-weight="700" font-family="system-ui, sans-serif">Sujets encore suivis</text><text x="60" y="304" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="60" y="323" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="143" y="304" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">10</text><text x="143" y="323" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><text x="236" y="304" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">9</text><text x="236" y="323" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><text x="329" y="304" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">5</text><text x="329" y="323" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><text x="422" y="304" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">3</text><text x="422" y="323" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><text x="4" y="304" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Traité</text><text x="4" y="323" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="13" font-family="system-ui, sans-serif">Témoin</text></svg>

:::propriete Construire la courbe
• Elle part de $1$ et reste horizontale entre deux dates d'événement.
• Elle descend d'une marche à chaque date d'événement. Au pied de la marche, on lit la nouvelle valeur de $S(t)$.
• Un petit trait vertical marque chaque censure. La courbe ne descend pas à cet endroit.
:::

:::exemple Lire la survie à un an
On part de $12$ mois et on monte jusqu'à la courbe. Une marche se trouve juste à $12$ mois : on lit la valeur **après** la descente. Groupe traité : $S(12) = 0{,}80$. Groupe témoin : $S(12) = 0{,}48$. L'écart est de $32$ points.
:::

:::definition Médiane de survie
C'est le premier temps où $S(t) \leq 0{,}5$. Selon l'estimation, au moins la moitié des patients ont eu l'événement à ce moment-là.
:::

:::exemple
Groupe témoin : $S$ passe de $0{,}6$ à $0{,}48$ à $12$ mois. La médiane est $12$ mois. Groupe traité : la courbe s'arrête à $0{,}64$, au-dessus de $0{,}5$. La médiane **n'est pas atteinte** : on l'écrit ainsi, sans donner de nombre.
:::

:::attention La fin de la courbe est fragile
On regarde toujours le nombre de sujets encore suivis, écrit sous l'axe. À $24$ mois, il en reste $3$ et $2$. Un seul événement ferait chuter la courbe. L'intervalle de confiance de $S(t)$ s'élargit quand cet effectif diminue. On ne prolonge jamais la courbe au-delà du plus long suivi.
:::

:::question Une courbe se termine par un long plateau à 0,36. Est-ce que 36 % des patients sont guéris ?
On ne peut pas le conclure. Le plateau dit seulement qu'aucun événement n'a été observé dans cette période, chez très peu de patients. Il faut un suivi plus long, avec plus de monde.
:::`
      },
      {
        title: '5. Comparer deux courbes : le test du log-rank',
        content: r`Les courbes sont écartées. Est-ce l'effet du traitement, ou le hasard ? Comparer les survies à une seule date ne suffit pas : le choix de la date pourrait changer la conclusion. Le test du **log-rank** (ou logrank) compare les courbes **entières**.

:::idee
Si le traitement ne changeait rien, les événements se répartiraient entre les groupes **en proportion des sujets à risque**. On calcule cette répartition attendue, puis on la compare à la réalité.
:::

:::propriete Hypothèses et effectifs attendus
• $H_0$ : les deux fonctions de survie sont identiques dans la population.
• À une date donnée, $d$ événements ont lieu parmi $n$ sujets à risque : $n_0$ dans le groupe témoin et $n_1$ dans le groupe traité. Les effectifs attendus sont
$$e_0 = d \times \frac{n_0}{n} \quad \text{et} \quad e_1 = d \times \frac{n_1}{n}.$$
On les additionne sur toutes les dates : on obtient $E_0$ et $E_1$, à comparer aux nombres d'événements **observés** $O_0$ et $O_1$.

À chaque date, $e_0 + e_1 = d$. Donc $E_0 + E_1$ est le nombre total d'événements : il suffit de calculer $E_0$, on trouve $E_1$ par différence.
:::

:::exemple Nos deux groupes de dix patients
Pour chaque date : $n_0$ sujets à risque dans le groupe témoin, $n$ au total, $d$ événements en tout.

| $t$ | $n_0$ | $n$ | $d$ | $e_0 = d\,n_0/n$ |
|:---:|:---:|:---:|:---:|:---:|
| $3$ | $10$ | $20$ | $2$ | $1$ |
| $6$ | $8$ | $18$ | $3$ | $1{,}333$ |
| $12$ | $5$ | $14$ | $2$ | $0{,}714$ |
| $15$ | $4$ | $11$ | $1$ | $0{,}364$ |
| $18$ | $3$ | $8$ | $1$ | $0{,}375$ |

Total attendu dans le groupe témoin : $E_0 \approx 3{,}79$. On en a observé $O_0 = 6$.
Groupe traité : $O_1 = 3$ observés, et $E_1 = 9 - 3{,}79 = 5{,}21$ attendus.
:::

:::propriete La statistique
On la calcule comme un khi-deux :
$$\chi^{2} = \frac{(O_0 - E_0)^{2}}{E_0} + \frac{(O_1 - E_1)^{2}}{E_1}.$$
Pour deux groupes, il y a $1$ degré de liberté : au risque $5$ %, on rejette $H_0$ si $\chi^{2} > 3{,}84$.
:::

:::exemple Conclusion
$\chi^{2} \approx \dfrac{2{,}21^{2}}{3{,}79} + \dfrac{2{,}21^{2}}{5{,}21} \approx 2{,}23$. Or $2{,}23 < 3{,}84$ : la différence n'est **pas** significative. L'écart de $32$ points à un an paraissait net, mais vingt patients ne suffisent pas pour écarter le hasard.
:::

:::remarque Le résultat d'un logiciel
Les logiciels utilisent une variance un peu plus précise. Ici, ils donnent $2{,}43$ au lieu de $2{,}23$. La formule du cours est légèrement prudente.
:::

:::question Le test n'est pas significatif. A-t-on prouvé que le traitement est inutile ?
Non. Avec $9$ événements seulement, l'étude a très peu de puissance. On écrit : « cette étude n'a pas mis en évidence de différence ».
:::`
      },
      {
        title: '6. Risque instantané et hazard ratio',
        content: r`Le log-rank dit s'il y a une différence. Il ne dit pas **de combien**. Pour cela, on compare les risques instantanés.

:::definition Risque instantané
Le **risque instantané** $h(t)$ (en anglais *hazard*) mesure la fréquence des événements juste après $t$, **parmi les patients encore sans événement** à ce moment. C'est une vitesse : il s'exprime par mois ou par an.
:::

:::definition Hazard ratio
Le **hazard ratio** (ou rapport des risques instantanés) est
$$HR = \frac{h_1(t)}{h_0(t)},$$
où $h_1$ concerne le groupe traité et $h_0$ le groupe témoin. S'il garde la même valeur pendant tout le suivi, les risques sont dits **proportionnels**.
:::

:::exemple Un mois de suivi
Au début du septième mois, $40$ témoins et $50$ patients traités sont encore en vie. Pendant ce mois, $4$ témoins et $3$ patients traités meurent. On estime le risque instantané par la proportion de décès dans le mois :

• témoins : $\dfrac{4}{40} = 0{,}10$ par mois ;
• traités : $\dfrac{3}{50} = 0{,}06$ par mois.

Leur rapport donne une estimation du $HR$ : $\dfrac{0{,}06}{0{,}10} = 0{,}6$. On divise par les patients **encore en vie** au début du mois, jamais par l'effectif de départ.
:::

:::exemple Lire $HR = 0{,}6$
À chaque instant, parmi les patients encore sans événement, le risque instantané est réduit de $1 - 0{,}6 = 40$ % dans le groupe traité.

| $HR$ | Lecture |
|:---|:---|
| $HR < 1$ | l'événement survient à un rythme plus faible chez les traités |
| $HR = 1$ | aucun effet |
| $HR > 1$ | l'événement survient à un rythme plus élevé chez les traités |

Si l'événement est un décès ou une rechute, $HR < 1$ est donc favorable au traitement. Si l'événement est une guérison, c'est l'inverse.
:::

:::propriete Est-ce significatif ?
Comme pour un $RR$, la valeur « aucun effet » est $1$. Si l'intervalle de confiance à $95$ % du $HR$ ne contient pas $1$, l'effet est significatif au risque $5$ %.
:::

:::propriete Lien entre les deux courbes
Si les risques sont proportionnels :
$$S_1(t) = \big(S_0(t)\big)^{HR}.$$
:::

:::demonstration D'où vient cette formule ?
1. Le risque instantané est la vitesse de baisse de $S$, rapportée aux survivants : $h = -\dfrac{S'}{S}$.
2. Or $\dfrac{S'}{S}$ est la dérivée de $\ln S$. Comme $\ln S(0) = 0$, on a $\ln S(t) = -\displaystyle\int_0^t h(u)\,du$.
3. Si $h_1 = HR \times h_0$ à tout instant, alors $\ln S_1(t) = HR \times \ln S_0(t)$.
4. On prend l'exponentielle : $S_1(t) = \big(S_0(t)\big)^{HR}$.
:::

:::exemple Un $HR$ n'est pas un risque relatif
Avec $HR = 0{,}5$, on calcule $S_1 = \sqrt{S_0}$, puis le rapport des risques cumulés.

| $S_0(t)$ | $S_1(t)$ | $RR = \dfrac{1 - S_1}{1 - S_0}$ |
|:---:|:---:|:---:|
| $0{,}90$ | $0{,}949$ | $0{,}51$ |
| $0{,}50$ | $0{,}707$ | $0{,}59$ |
| $0{,}10$ | $0{,}316$ | $0{,}76$ |

Le $HR$ ne change pas. Le risque relatif, lui, dépend de la date. Les deux sont proches seulement tant que l'événement reste rare.
:::

:::attention Deux phrases à ne pas écrire
Avec $HR = 0{,}5$ :

• « les patients traités vivent deux fois plus longtemps » : un $HR$ n'est pas un rapport de médianes (la phrase serait juste, en moyenne, si le risque instantané était constant dans chaque groupe) ;
• « deux fois moins de patients traités mourront » : un $HR$ n'est pas un rapport de risques cumulés.
:::

:::question Les deux courbes se croisent nettement au milieu du suivi. Peut-on résumer l'effet par un seul $HR$ ?
Non. L'effet s'inverse : un groupe va mieux au début, l'autre ensuite. Les risques ne sont pas proportionnels, un $HR$ unique n'a pas de sens clair, et le log-rank peut passer à côté de la différence.
:::

:::remarque Le modèle de Cox
En pratique, le $HR$ est estimé par le **modèle de Cox**. Il suppose des risques proportionnels et permet aussi d'ajuster sur d'autres facteurs, comme l'âge.
:::`
      },
      {
        title: '7. L\'essai contrôlé randomisé : rendre la comparaison juste',
        content: r`Un beau calcul ne répare pas une comparaison faussée. L'**essai contrôlé randomisé** est construit pour qu'une seule chose diffère entre les groupes : le traitement.

<svg class="geo-svg-figure" viewBox="0 0 440 358" width="440" height="358" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Schéma d'un essai contrôlé randomisé. Des patients éligibles, qui ont donné leur accord, sont tirés au sort. Ils forment deux groupes : le groupe traité, qui reçoit le traitement étudié, et le groupe témoin, qui reçoit un placebo ou le traitement de référence. Les deux groupes ont le même suivi, en double aveugle. On les compare à la fin en intention de traiter, sur un seul critère principal choisi avant l'essai." xmlns="http://www.w3.org/2000/svg"><rect x="90" y="8" width="260" height="44" rx="6" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="220" y="26" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Patients éligibles</text><text x="220" y="44" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">qui ont donné leur accord</text><line x1="220" y1="54" x2="220" y2="70" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M220,76 L224,68 L216,68 Z" fill="var(--text-main, #0f172a)"/><rect x="130" y="78" width="180" height="34" rx="6" fill="none" stroke="var(--fig-orange, #b45309)" stroke-width="1.8"/><text x="220" y="100" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Tirage au sort</text><line x1="180" y1="114" x2="115.5" y2="141.6" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M110,144 L118.9,144.5 L115.8,137.2 Z" fill="var(--text-main, #0f172a)"/><line x1="260" y1="114" x2="324.5" y2="141.6" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M330,144 L324.2,137.2 L321.1,144.5 Z" fill="var(--text-main, #0f172a)"/><rect x="10" y="146" width="200" height="46" rx="6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="1.8"/><text x="110" y="165" fill="var(--fig-bleu, #2563eb)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Groupe traité</text><text x="110" y="183" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">traitement étudié</text><rect x="230" y="146" width="200" height="46" rx="6" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><text x="330" y="165" fill="var(--fig-rouge, #dc2626)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Groupe témoin</text><text x="330" y="183" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">placebo ou référence</text><line x1="110" y1="194" x2="110" y2="216" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M110,222 L114,214 L106,214 Z" fill="var(--text-main, #0f172a)"/><line x1="330" y1="194" x2="330" y2="216" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M330,222 L334,214 L326,214 Z" fill="var(--text-main, #0f172a)"/><rect x="10" y="224" width="420" height="46" rx="6" fill="none" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="220" y="243" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Même suivi, en double aveugle</text><text x="220" y="261" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">perdus de vue et arrêts notés dans chaque groupe</text><line x1="110" y1="272" x2="179.4" y2="299.8" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M185,302 L179.1,295.3 L176.1,302.7 Z" fill="var(--text-main, #0f172a)"/><line x1="330" y1="272" x2="260.6" y2="299.8" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><path d="M255,302 L263.9,302.7 L260.9,295.3 Z" fill="var(--text-main, #0f172a)"/><rect x="50" y="304" width="340" height="46" rx="6" fill="none" stroke="var(--fig-vert, #047857)" stroke-width="1.8"/><text x="220" y="323" fill="var(--fig-vert, #047857)" text-anchor="middle" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Comparaison en intention de traiter</text><text x="220" y="341" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="14" font-family="system-ui, sans-serif">un seul critère principal, choisi avant</text></svg>

| Précaution | Ce qu'elle évite |
|:---|:---|
| **Groupe témoin** | attribuer au traitement une amélioration spontanée |
| **Tirage au sort** | des groupes différents dès le départ, même sur des facteurs inconnus |
| **Placebo** | confondre l'effet du produit et l'effet d'être soigné |
| **Double aveugle** | un suivi ou un jugement différent selon le groupe |
| **Critère principal unique** | choisir après coup le résultat qui arrange |

:::definition Placebo et double aveugle
• Un **placebo** a la même apparence que le traitement, sans substance active. S'il existe déjà un traitement efficace, le groupe témoin reçoit en général ce **traitement de référence**.
• En **double aveugle**, ni le patient ni l'équipe qui le suit et l'évalue ne savent quel traitement il reçoit.
:::

:::attention Le tirage au sort et l'aveugle ne font pas le même travail
Le tirage au sort rend les groupes comparables **au départ**. L'aveugle les garde comparables **pendant** l'essai. L'un ne remplace pas l'autre.
:::

:::propriete Combien de patients ? Ce qui fait varier le nombre
La formule est dans le chapitre PA-08. Il faut **plus** de sujets quand :

• la différence qu'on veut détecter est petite (deux fois plus petite : environ quatre fois plus de sujets) ;
• on exige un risque $\alpha$ plus faible ;
• on veut une puissance $1 - \beta$ plus grande ;
• les mesures sont très variables ;
• on attend des perdus de vue.
:::

:::exemple Prévoir les perdus de vue
Il faut $360$ patients analysables, et on prévoit $10$ % de perdus de vue. On cherche $N$ tel que $0{,}90 \times N = 360$, donc $N = \dfrac{360}{0{,}90} = 400$. Ajouter $10$ % de $360$ donnerait $396$ : ce n'est pas assez.
:::

:::remarque En analyse de survie
La puissance dépend surtout du **nombre d'événements** observés, pas du nombre de patients inscrits. Mille patients suivis un mois peuvent apprendre moins que cent patients suivis trois ans.
:::

:::definition Les quatre phases du développement d'un médicament

| Phase | Participants | Question |
|:---:|:---|:---|
| I | quelques dizaines, souvent volontaires sains | Est-il toléré ? À quelles doses ? |
| II | quelques dizaines à quelques centaines de malades | Quelle dose retenir ? Y a-t-il des signes d'efficacité ? |
| III | plusieurs centaines à plusieurs milliers de malades | Fait-il mieux que le placebo ou la référence ? |
| IV | patients traités après la mise sur le marché | Quels effets rares ou tardifs ? |
:::

:::question L'essai randomisé qui compare le traitement au groupe témoin est surtout celui de quelle phase ?
De la phase III. C'est elle qui apporte la preuve principale avant une autorisation de mise sur le marché. La phase IV surveille ensuite l'usage réel.
:::`
      },
      {
        title: '8. Analyser les résultats et mesurer l\'effet',
        content: r`Dans un essai réel, des patients arrêtent leur traitement ou changent d'avis. Dans quel groupe faut-il les compter ?

:::definition Deux analyses
• **Intention de traiter** : on analyse **tous** les patients tirés au sort, dans le groupe que le tirage leur a donné.
• **Per protocole** : on garde seulement les patients qui ont suivi le protocole jusqu'au bout.
:::

:::exemple Le même essai, deux résultats
Chaque groupe compte $200$ patients. Groupe témoin : $40$ événements, soit $20$ %. Dans le groupe traité, $40$ patients ont arrêté le traitement.

| Groupe traité | Patients | Événements | Risque |
|:---|:---:|:---:|:---:|
| Ont suivi le protocole | $160$ | $16$ | $10$ % |
| Ont arrêté | $40$ | $14$ | $35$ % |
| Tous (intention de traiter) | $200$ | $30$ | $15$ % |

L'analyse per protocole annonce $10$ % contre $20$ %. L'intention de traiter donne $15$ % contre $20$ %. Les patients qui arrêtent vont souvent moins bien : les retirer embellit le résultat.
:::

:::propriete Pourquoi préférer l'intention de traiter ?
Elle garde les groupes formés par le tirage au sort, donc comparables. Elle mesure aussi l'effet dans la vraie vie, où certains arrêtent leur traitement. C'est l'analyse principale d'un essai de supériorité.
:::

:::definition Mesurer l'effet
On note $R_0$ le risque dans le groupe témoin et $R_1$ dans le groupe traité, à la même date.

| Mesure | Formule |
|:---|:---|
| Risque relatif | $RR = \dfrac{R_1}{R_0}$ |
| Réduction absolue du risque | $RAR = R_0 - R_1$ |
| Réduction relative du risque | $RRR = \dfrac{R_0 - R_1}{R_0} = 1 - RR$ |
| Nombre de sujets à traiter | $NNT = \dfrac{1}{RAR}$ |
:::

:::exemple À partir de deux courbes de survie
À deux ans, la survie est $S_0 = 0{,}70$ et $S_1 = 0{,}78$. Le risque est $1 - S$ : $R_0 = 0{,}30$ et $R_1 = 0{,}22$.

• $RAR = 0{,}08$, soit $8$ points. C'est aussi $S_1 - S_0$.
• $RRR = \dfrac{0{,}08}{0{,}30} \approx 27$ %.
• $NNT = \dfrac{1}{0{,}08} = 12{,}5$, donc $13$ patients à traiter pendant deux ans pour éviter un événement.
:::

:::attention Un NNT a toujours une durée
À un an, dans le même essai, $S_0 = 0{,}88$ et $S_1 = 0{,}91$ : $RAR = 0{,}03$ et $NNT \approx 33{,}3$, donc $34$. Le traitement n'a pas changé, seule la date a changé.
:::

:::question Une publicité annonce « risque réduit de 50 % ». Que faut-il demander ?
« De quel risque de départ ? » De $20$ % à $10$ %, le $NNT$ est $10$. De $0{,}2$ % à $0{,}1$ %, il est $1\,000$. La réduction relative est la même.
:::`
      },
      {
        title: '9. Juger la conclusion d\'un essai',
        content: r`Un résultat « significatif » n'est ni forcément vrai, ni forcément utile. Trois questions aident à juger.

**Première question : l'effet compte-t-il pour le patient ?**

:::definition Signification statistique, pertinence clinique
• **Statistiquement significatif** : le hasard seul explique mal la différence.
• **Cliniquement pertinent** : la différence est assez grande, sur un critère important pour le patient, pour justifier le traitement et ses effets indésirables.
:::

:::exemple
Avec $20\,000$ patients par groupe, un traitement gagne en moyenne $3$ jours sur une durée de maladie de deux ans, avec $p = 0{,}001$. C'est significatif, mais sans intérêt pour le patient. À l'inverse, un petit essai peut manquer un effet important.
:::

**Deuxième question : combien de comparaisons a-t-on faites ?**

:::propriete Le piège des comparaisons multiples
On fait $k$ tests indépendants au risque $5$ %, alors qu'aucun effet n'existe. La probabilité d'obtenir au moins un résultat significatif par hasard est
$$1 - 0{,}95^{k}.$$
:::

:::exemple
Avec $k = 10$ tests, $1 - 0{,}95^{10} \approx 0{,}40$ : quatre chances sur dix de crier victoire à tort. Une correction simple, dite de Bonferroni, exige $p \leq \dfrac{0{,}05}{10} = 0{,}005$ pour chaque test.
:::

C'est pourquoi l'essai se juge sur son **critère principal**. Les critères secondaires et les sous-groupes servent à proposer des pistes, à confirmer par un autre essai.

**Troisième question : que voulait-on montrer ?**

:::definition Supériorité et non-infériorité
• Essai de **supériorité** : montrer que le nouveau traitement fait **mieux**.
• Essai de **non-infériorité** : montrer qu'il n'est **pas nettement moins bon** que la référence. C'est utile s'il est plus simple, mieux toléré ou moins cher. La perte maximale acceptée, la **marge**, est fixée avant l'essai.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 246" width="440" height="246" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Trois intervalles de confiance à 95 % de la différence de risque de complication, nouveau traitement moins référence, en points, avec une marge de non-infériorité de 4 points. Essai 1 : de −5 à −1, entièrement sous 0. Essai 2 : de −2 à 3, contient 0 mais reste sous la marge. Essai 3 : de −1 à 6, dépasse la marge." xmlns="http://www.w3.org/2000/svg"><line x1="103" y1="196" x2="428.5" y2="196" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><line x1="124" y1="196" x2="124" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="124" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−6</text><line x1="166" y1="196" x2="166" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="166" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−4</text><line x1="208" y1="196" x2="208" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="208" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">−2</text><line x1="250" y1="196" x2="250" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="250" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">0</text><line x1="292" y1="196" x2="292" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="292" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">2</text><line x1="334" y1="196" x2="334" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="334" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">4</text><line x1="376" y1="196" x2="376" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="376" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">6</text><line x1="418" y1="196" x2="418" y2="201" stroke="var(--text-main, #0f172a)" stroke-width="1.5"/><text x="418" y="216" fill="var(--text-muted, #64748b)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">8</text><line x1="250" y1="30" x2="250" y2="196" stroke="var(--text-main, #0f172a)" stroke-width="1.8"/><text x="250" y="20" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-family="system-ui, sans-serif">aucun écart</text><line x1="334" y1="30" x2="334" y2="196" stroke="var(--fig-orange, #b45309)" stroke-width="2" stroke-dasharray="6 4"/><text x="336" y="20" fill="var(--fig-orange, #b45309)" text-anchor="middle" font-size="13" font-weight="700" font-family="system-ui, sans-serif">marge : 4</text><text x="8" y="67" fill="var(--fig-vert, #047857)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Essai 1</text><line x1="145" y1="62" x2="229" y2="62" stroke="var(--fig-vert, #047857)" stroke-width="3"/><line x1="145" y1="55" x2="145" y2="69" stroke="var(--fig-vert, #047857)" stroke-width="3"/><line x1="229" y1="55" x2="229" y2="69" stroke="var(--fig-vert, #047857)" stroke-width="3"/><circle cx="187" cy="62" r="5" fill="var(--fig-vert, #047857)"/><text x="8" y="115" fill="var(--fig-bleu, #2563eb)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Essai 2</text><line x1="208" y1="110" x2="313" y2="110" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="208" y1="103" x2="208" y2="117" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><line x1="313" y1="103" x2="313" y2="117" stroke="var(--fig-bleu, #2563eb)" stroke-width="3"/><circle cx="260.5" cy="110" r="5" fill="var(--fig-bleu, #2563eb)"/><text x="8" y="163" fill="var(--fig-rouge, #dc2626)" text-anchor="start" font-size="14" font-weight="700" font-family="system-ui, sans-serif">Essai 3</text><line x1="229" y1="158" x2="376" y2="158" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><line x1="229" y1="151" x2="229" y2="165" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><line x1="376" y1="151" x2="376" y2="165" stroke="var(--fig-rouge, #dc2626)" stroke-width="3"/><circle cx="302.5" cy="158" r="5" fill="var(--fig-rouge, #dc2626)"/><text x="432" y="238" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-family="system-ui, sans-serif">écart de risque de complication (points) : nouveau − référence</text></svg>

:::exemple Lire la figure
On regarde l'intervalle de confiance de la différence $R_1 - R_0$ (nouveau moins référence), avec une marge de $4$ points.

• Essai 1 : tout l'intervalle est sous $0$. Le nouveau traitement est **supérieur**.
• Essai 2 : l'intervalle contient $0$, mais reste sous $4$. Il est **non inférieur**.
• Essai 3 : l'intervalle dépasse $4$. On ne peut **rien conclure**.
:::

:::attention
Une différence non significative dans un essai de supériorité ne prouve **pas** la non-infériorité. L'essai 3 n'est pas significatif, et pourtant une perte de $6$ points reste possible.
:::

:::propriete Niveaux de preuve, du plus fort au plus faible
1. Grands essais randomisés bien menés, et méta-analyses de ces essais (synthèse chiffrée de plusieurs études).
2. Petits essais randomisés, cohortes.
3. Études cas-témoins.
4. Études avec biais importants, séries de cas.
:::

Ce classement parle du **type** d'étude. Un essai randomisé mal conduit peut valoir moins qu'une bonne cohorte.

:::question Pourquoi analyse-t-on un essai de non-infériorité à la fois en intention de traiter et per protocole ?
Quand des patients arrêtent leur traitement, les deux groupes finissent par se ressembler. En intention de traiter, la différence se réduit, ce qui pousse à tort vers la non-infériorité. On demande donc que les deux analyses donnent la même conclusion.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Construire un tableau de Kaplan-Meier et lire la médiane',
        example: r`Huit patients, durées en mois avant une rechute : $2$ ; $5$ ; $5^{+}$ ; $7$ ; $9^{+}$ ; $11$ ; $14^{+}$ ; $14^{+}$. Donner $S(10)$ et la médiane.`,
        steps: [
          r`**Garder les dates d'événement.** $2$ ; $5$ ; $7$ ; $11$. Les durées avec un signe plus n'ont pas de ligne.`,
          r`**Compter les sujets à risque.** Ce sont les patients dont la durée est au moins égale à $t$ : $8$ ; $7$ ; $5$ ; $3$. À $5$ mois, le patient $5^{+}$ compte encore.`,
          r`**Calculer les probabilités conditionnelles.** $\dfrac{7}{8}$ ; $\dfrac{6}{7}$ ; $\dfrac{4}{5}$ ; $\dfrac{2}{3}$.`,
          r`**Multiplier de proche en proche.** $S(2) = 0{,}875$ ; $S(5) = 0{,}75$ ; $S(7) = 0{,}6$ ; $S(11) = 0{,}4$.`,
          r`**Lire.** À $10$ mois, la dernière marche est celle de $7$ mois : $S(10) = 0{,}6$. La médiane est $11$ mois, première date où $S(t) \leq 0{,}5$.`,
          r`**Contrôler.** $S$ ne remonte jamais. Chaque $n$ se retrouve en retirant du précédent les événements et les censures.`
        ]
      },
      {
        title: 'Méthode : Réaliser un test du log-rank',
        example: r`Deux groupes de $20$ patients. Mois $1$ : $20$ témoins et $20$ traités à risque, $6$ événements dont $5$ chez les témoins. Mois $2$ : $12$ et $18$ à risque, $5$ événements dont $4$. Mois $3$ : $8$ et $12$ à risque, $5$ événements dont $3$.`,
        steps: [
          r`**Poser $H_0$.** Les deux fonctions de survie sont identiques dans la population.`,
          r`**Calculer l'effectif attendu chez les témoins, date par date.** $6 \times \dfrac{20}{40} = 3$ ; $5 \times \dfrac{12}{30} = 2$ ; $5 \times \dfrac{8}{20} = 2$.`,
          r`**Additionner.** Témoins : $E_0 = 3 + 2 + 2 = 7$ et $O_0 = 5 + 4 + 3 = 12$. Il y a $16$ événements en tout, donc $E_1 = 16 - 7 = 9$ et $O_1 = 16 - 12 = 4$.`,
          r`**Calculer la statistique.** $\chi^{2} = \dfrac{(12-7)^{2}}{7} + \dfrac{(4-9)^{2}}{9} \approx 3{,}57 + 2{,}78 = 6{,}35$.`,
          r`**Conclure.** $6{,}35 > 3{,}84$ : au risque $5$ %, les courbes diffèrent. Il y a moins d'événements que prévu chez les traités, donc la différence est en leur faveur.`
        ]
      },
      {
        title: 'Méthode : Interpréter un hazard ratio',
        example: r`Essai fictif, critère principal : décès. $HR = 0{,}70$, intervalle de confiance à $95$ % : $[0{,}55 ; 0{,}89]$. Médianes : $14$ mois (témoin) et $18$ mois (traité).`,
        steps: [
          r`**Repérer le sens.** Le $HR$ est calculé « traité sur témoin ». $0{,}70 < 1$ : il est en faveur du traitement.`,
          r`**Regarder l'intervalle.** Il ne contient pas $1$ : l'effet est significatif au risque $5$ %.`,
          r`**Écrire la bonne phrase.** À chaque instant du suivi, le risque instantané de décès est réduit de $30$ % chez les patients traités encore en vie. L'intervalle va de $11$ % à $45$ % de réduction.`,
          r`**Vérifier l'hypothèse.** Les courbes ne doivent pas se croiser nettement : le $HR$ suppose des risques proportionnels.`,
          r`**Compléter par du concret.** La médiane passe de $14$ à $18$ mois, soit $4$ mois de plus. On n'essaie pas de déduire ces $4$ mois du $HR$.`
        ]
      },
      {
        title: 'Méthode : Mesurer l\'effet d\'un traitement en intention de traiter',
        example: r`$500$ patients par groupe. Groupe traité : $450$ ont suivi le protocole ($36$ événements) et $50$ ont arrêté ($14$ événements). Groupe témoin : $75$ événements.`,
        steps: [
          r`**Reprendre tous les patients tirés au sort.** Groupe traité : $36 + 14 = 50$ événements sur $500$.`,
          r`**Calculer les risques.** $R_1 = \dfrac{50}{500} = 10$ % et $R_0 = \dfrac{75}{500} = 15$ %.`,
          r`**Calculer les réductions.** $RAR = 5$ points et $RRR = \dfrac{5}{15} \approx 33$ %.`,
          r`**Calculer le nombre de sujets à traiter.** $NNT = \dfrac{1}{0{,}05} = 20$.`,
          r`**Comparer au per protocole.** On aurait trouvé $\dfrac{36}{450} = 8$ % et un $NNT$ de $\dfrac{1}{0{,}07} \approx 14{,}3$, donc $15$ : une image trop flatteuse.`
        ]
      },
      {
        title: 'Méthode : Tester la solidité face aux perdus de vue',
        example: r`$200$ patients par groupe. Traité : $20$ événements et $10$ perdus de vue. Témoin : $32$ événements et $10$ perdus de vue. Les perdus de vue ont été comptés sans événement.`,
        steps: [
          r`**Calculer le résultat annoncé.** $R_1 = \dfrac{20}{200} = 10$ % et $R_0 = \dfrac{32}{200} = 16$ % : $6$ points d'écart.`,
          r`**Imaginer le pire pour le traitement.** Tous les perdus de vue du groupe traité ont eu l'événement, aucun dans le groupe témoin.`,
          r`**Recalculer.** $R_1 = \dfrac{20 + 10}{200} = 15$ % et $R_0 = 16$ % : il ne reste qu'un point.`,
          r`**Conclure.** Le résultat dépend de ce que sont devenus les perdus de vue : il est fragile. S'il avait résisté à ce scénario, il serait solide.`
        ]
      },
      {
        title: 'Méthode : Lire un essai avec un œil critique',
        example: r`Un résumé annonce : « Le traitement est efficace, $p = 0{,}03$. » Que faut-il chercher dans l'article ?`,
        steps: [
          r`**La comparaison.** Y a-t-il un groupe témoin, un tirage au sort, un double aveugle ?`,
          r`**Le critère.** La valeur $p = 0{,}03$ porte-t-elle sur le critère principal, choisi avant l'essai ?`,
          r`**La population analysée.** Est-ce une analyse en intention de traiter ? Combien de perdus de vue dans chaque groupe ?`,
          r`**La taille de l'effet.** Quels sont les risques dans chaque groupe, la réduction absolue, le $NNT$, l'intervalle de confiance ?`,
          r`**La balance.** Le bénéfice est-il plus grand que les effets indésirables ? Les patients de l'essai ressemblent-ils à ceux qu'on soigne ?`
        ]
      }
    ],
    traps: [
      r`Calculer une durée moyenne avec des patients censurés, ou les supprimer de l'analyse.`,
      r`Ajouter une marche à la date d'une censure : seul un événement fait descendre la courbe.`,
      r`Diviser par le nombre de patients du départ au lieu du nombre de sujets à risque.`,
      r`Donner une médiane quand la courbe reste au-dessus de $0{,}5$ : elle n'est pas atteinte.`,
      r`Lire $HR = 0{,}5$ comme « deux fois plus de temps de vie » ou « deux fois moins de décès ».`,
      r`Additionner les effectifs attendus du log-rank sans refaire le compte des sujets à risque à chaque date.`,
      r`Croire que « non significatif » prouve que deux traitements se valent.`,
      r`Annoncer une réduction relative sans le risque de départ, ou un $NNT$ sans sa durée.`,
      r`Se fier à un sous-groupe ou à un critère secondaire quand le critère principal n'est pas significatif.`,
      r`Croire que le tirage au sort rend l'aveugle inutile.`
    ],
    recap: [
      r`Donnée censurée : l'événement n'a pas eu lieu avant la fin du suivi. On l'utilise si la censure est non informative.`,
      r`Kaplan-Meier : à chaque date d'événement, on multiplie $S$ par $1 - \dfrac{d}{n}$, avec $n$ sujets à risque juste avant.`,
      r`Médiane de survie : premier temps où $S(t) \leq 0{,}5$. Une censure ne fait pas descendre la courbe.`,
      r`Log-rank : effectif attendu $d \times \dfrac{n_1}{n}$ à chaque date, puis $\chi^{2} = \sum\dfrac{(O-E)^{2}}{E}$, comparé à $3{,}84$.`,
      r`$HR$ : rapport des risques instantanés parmi les patients encore sans événement. Aucun effet : $HR = 1$.`,
      r`Essai randomisé : groupe témoin, tirage au sort, double aveugle, un seul critère principal, effectif calculé avant.`,
      r`Intention de traiter : tous les patients tirés au sort, chacun dans son groupe de départ.`,
      r`$RAR = R_0 - R_1$ ; $RRR = \dfrac{RAR}{R_0}$ ; $NNT = \dfrac{1}{RAR}$, pour une durée donnée.`,
      r`Non-infériorité : tout l'intervalle de confiance reste sous la marge fixée avant l'essai.`
    ],
    flashcards: [
      { q: 'Qu\'est-ce qu\'une censure non informative ?', a: 'Le patient censuré a, pour la suite, le même risque que les patients encore suivis à cette date.' },
      { q: r`Définition de la fonction de survie $S(t)$ ?`, a: r`$S(t) = P(T > t)$ : probabilité de ne pas encore avoir eu l'événement au temps $t$.` },
      { q: 'Qui sont les sujets à risque à une date donnée ?', a: 'Les patients encore suivis et sans événement juste avant cette date.' },
      { q: r`Par quoi multiplie-t-on $S$ à une date où $d$ événements ont lieu parmi $n$ sujets à risque ?`, a: r`Par $1 - \dfrac{d}{n}$.` },
      { q: 'Comment lit-on une médiane de survie ?', a: r`C'est le premier temps où $S(t) \leq 0{,}5$. Si la courbe reste au-dessus, la médiane n'est pas atteinte.` },
      { q: 'Effectif attendu dans le groupe traité à une date, dans le test du log-rank ?', a: r`$d \times \dfrac{n_1}{n}$ : les $d$ événements de cette date sont répartis en proportion des sujets à risque, $n_1$ traités parmi $n$.` },
      { q: r`Que signifie $HR = 0{,}7$ ?`, a: r`À chaque instant, le risque instantané est réduit de $30$ % parmi les patients traités encore sans événement.` },
      { q: 'Quelle hypothèse faut-il pour résumer l\'effet par un seul HR ?', a: 'Les risques proportionnels : le rapport des risques instantanés reste constant pendant le suivi.' },
      { q: 'Différence entre intention de traiter et per protocole ?', a: 'Intention de traiter : tous les patients, dans leur groupe de tirage au sort. Per protocole : seulement ceux qui ont suivi le protocole.' },
      { q: r`Probabilité d'au moins un faux positif avec $k$ tests indépendants à $5$ %, sans aucun effet réel ?`, a: r`$1 - 0{,}95^{k}$, soit environ $40$ % pour $10$ tests.` },
      { q: 'Comment conclut-on à la non-infériorité ?', a: 'La borne la plus défavorable de l\'intervalle de confiance reste en deçà de la marge fixée avant l\'essai.' },
      { q: 'But de la phase III ?', a: 'Comparer le traitement à un placebo ou à la référence, sur un grand nombre de malades.' }
    ]
  };
})();
